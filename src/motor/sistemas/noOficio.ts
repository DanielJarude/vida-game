/**
 * No dia a dia do trabalho (FIX pós-REWORK 4): "tenho uma profissão → consigo agir dentro dela".
 *
 * As decisões grandes da carreira (ritmo, promoção, aumento, transferência,
 * pendurar as chuteiras) já existem (`profissao.acoesDoTrabalho`). O que
 * faltava era o MIÚDO que faz uma carreira por dentro: pegar o projeto difícil,
 * almoçar com a chefia, ajudar o colega enrolado, fazer a capacitação; para
 * quem atende por conta, divulgar e caprichar; para o atleta, o treino
 * específico, o vídeo dos adversários, a fisioterapia extra, a torcida.
 *
 * Arquitetura reutilizável: CARREIRA → VERBOS DO CONTEXTO (`verbosDoOficio`)
 * → RESULTADO (com sorte e com o que a pessoa sabe) → HISTÓRICO (a marca da
 * trajetória, a Linha da Vida quando é biografia) → CONSEQUÊNCIA (desempenho,
 * clima, freguesia, relação com o colega, prática, corpo, estresse). Uma vez
 * por ano cada verbo (o ano do jogo é longo: é a fase, não o clique).
 */

import type { Rng } from '../rng';
import { clamp } from '../rng';
import type { Dominio, Pessoa, Vida } from '../tipos';
import { PERMITIDO, bloqueio, type Veredito } from '../plausibilidade';
import { escrever, idade, lembrarCom, vinculosVivos } from '../nucleo';
import { flex } from '../texto';
import { economiaLocal } from '../dados/lugares';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { modoDoTrabalho, type ModoTrabalho } from './profissao';
import { pagar, vereditoDePagar } from './dinheiro';
import { praticar, habilidade } from './frentes';
import { marcar } from './marcas';
import { lesaoAtiva } from './lesoes';
import { contaAtiva } from './redesBase';
import { posicaoDe } from './esporte';
import { temChefia, temEmpresa, temOrgao } from './situacaoProfissional';
import { treinarAtributos } from './atributosEsportivos';
import { funcaoBasquete } from './modalidades';

export type OqueOficio =
  | 'projeto' | 'chefia' | 'colega' | 'capacitacao'
  | 'divulgar' | 'caprichar'
  /** REWORK 11 · MUS-10: o miúdo de quem vive de arte — ensaiar (a música, o papel, a coreografia, o capítulo). */
  | 'ensaio'
  | 'treino_finalizacao' | 'treino_fisico' | 'treino_tatico' | 'video' | 'fisio' | 'torcida';

export interface VerboDoOficio { oque: OqueOficio; rotulo: string; porque: string }

const COM_CHEFIA = new Set<ModoTrabalho>(['empregado', 'servidor', 'docente', 'saude', 'seguranca', 'militar', 'estagio', 'aprendiz']);
const POR_CONTA = new Set<ModoTrabalho>(['autonomo', 'informal', 'plataforma', 'artista']);
/** REWORK 11 · MUS-10: o verbo do ofício de cada arte (o ensaio de cada uma, dito com as palavras dela). */
const ARTE_DO_VERBO: Record<string, { d: Dominio; ensaio: string; porque: string; bom: string; fraco: string }> = {
  musica: { d: 'musica', ensaio: 'Ensaiar o repertório novo', porque: 'Técnica e show mais redondo; cansa.', bom: 'Três semanas de ensaio puxado: as músicas novas entraram no show sem tropeço.', fraco: 'O ensaio patinou: a música nova ainda não está pronta para o palco.' },
  orquestra: { d: 'musica', ensaio: 'Estudar a parte da próxima temporada', porque: 'A estante sente quem chega preparado.', bom: 'Chegou ao primeiro ensaio da temporada com a parte limpa; o spalla notou.', fraco: 'A passagem difícil ainda escapa; vai ser estudo em casa até a estreia.' },
  cena: { d: 'teatro', ensaio: 'Trabalhar o papel com um preparador', porque: 'A cena fica mais firme; custa horas.', bom: 'O preparador destravou a personagem: a cena difícil saiu inteira no ensaio.', fraco: 'Horas de preparação, e a personagem ainda não veio.' },
  danca: { d: 'danca', ensaio: 'Ensaiar a coreografia nova além do horário', porque: 'O corpo aprende; o corpo cansa.', bom: 'A sequência mais difícil da coreografia passou a sair limpa.', fraco: 'O corpo não respondeu esta semana; a sequência ainda falha.' },
  literatura: { d: 'escrita', ensaio: 'Fechar-se para escrever (dias sem interrupção)', porque: 'O livro anda; a vida em volta espera.', bom: 'Uma semana de escrita sem interrupção: um capítulo inteiro de pé.', fraco: 'Dias diante da página; quase tudo foi para o lixo.' }
};

const chave = (v: Vida, oque: OqueOficio) => `oficio:${oque}:${Math.floor(v.t / 12)}`;
const feito = (v: Vida, oque: OqueOficio) => v.fatos[chave(v, oque)] !== undefined;
const preco = (v: Vida, x: number) => Math.round(x * economiaLocal(v.moradia.municipioId).custo / 10) * 10;
const TREINOS: OqueOficio[] = ['treino_finalizacao', 'treino_fisico', 'treino_tatico'];

/** O colega de trabalho mais perto de você (gente de verdade, do convívio do trabalho). */
function colegaDeTrabalho(v: Vida): Pessoa | undefined {
  return vinculosVivos(v).filter(x => !x.p.especie && !x.vin.parentesco && !x.vin.romance && x.vin.convivio.includes('trabalho')).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0]?.p;
}

/** A frente que o trabalho pratica (a do esporte, a da ocupação), quando há. */
function frenteDoTrabalho(v: Vida): Dominio | undefined {
  const es = v.caminhos.esporte;
  if (es?.fase === 'profissional') return es.modalidade;
  return undefined;
}

/** Os verbos que fazem sentido AGORA, com o porquê (nenhum impossível entra; o já feito no ano sai). */
export function verbosDoOficio(v: Vida): VerboDoOficio[] {
  const e = v.trabalho.atual;
  if (!e || idade(v) < 14) return [];
  const modo = modoDoTrabalho(v);
  const out: VerboDoOficio[] = [];
  const add = (x: VerboDoOficio) => { if (!feito(v, x.oque)) out.push(x); };
  // REWORK 11 · Fase B: o modo não basta — o sócio de advocacia, o escritor, o árbitro e o professor particular caem
  // em 'empregado'/'docente' sem ter chefia. Os verbos de chefia pedem chefia de verdade (`temChefia`), e o curso é "da
  // empresa" só onde há empresa (`temEmpresa`); no serviço público, do órgão; na farda, da corporação.
  if (COM_CHEFIA.has(modo) && temChefia(e)) {
    add({ oque: 'projeto', rotulo: modo === 'docente' ? 'Assumir a turma mais difícil da escola' : modo === 'saude' ? 'Pegar os casos mais difíceis do plantão' : 'Assumir um projeto difícil', porque: 'Se der certo, o desempenho e o nome sobem; se der errado, cobra. E pesa no estresse.' });
    add({ oque: 'chefia', rotulo: 'Almoçar com a chefia', porque: 'Ser lembrado quando a vaga de cima abrir.' });
    const col = colegaDeTrabalho(v);
    if (col) add({ oque: 'colega', rotulo: `Ajudar ${col.nome}, que anda enrolad${flex(col.genero, 'o', 'a', 'e')}`, porque: 'O clima da equipe e uma amizade de trabalho.' });
    add({ oque: 'capacitacao', rotulo: temEmpresa(e) ? 'Fazer uma capacitação (curso da empresa)' : temOrgao(e) ? (e.contrato === 'militar' ? 'Fazer um curso de capacitação da corporação' : 'Fazer uma capacitação (curso do órgão)') : 'Fazer uma capacitação na área', porque: 'O desempenho sobe devagar — e o próximo passo pede.' });
  }
  // REWORK 10.5 · CAR-13: quem atua não "divulga no bairro" nem atende "o cliente exigente" (o vocabulário da freguesia).
  // REWORK 11 · MUS-10: nem quem toca, dança ou escreve "divulga no bairro" ou atende "o cliente exigente".
  const arte = modo === 'artista' ? ARTE_DO_VERBO[ocupacaoOuNula(e.ocupacaoId)?.trilha ?? ''] : undefined;
  if (POR_CONTA.has(modo) && e.clientela !== undefined && !['cena', 'comedia', 'circo'].includes(ocupacaoOuNula(e.ocupacaoId)?.trilha ?? '') && !arte) {
    add({ oque: 'divulgar', rotulo: contaAtiva(v, 'instagram') ? 'Divulgar o trabalho (no boca a boca e no Instagram)' : 'Divulgar o trabalho no bairro', porque: `Uns ${preco(v, 250)} em material; cliente novo vem de quem ouviu falar.` });
    add({ oque: 'caprichar', rotulo: 'Caprichar num trabalho difícil (o cliente exigente)', porque: 'Cliente exigente satisfeito indica outros. Cansa.' });
  }
  if (arte) {
    add({ oque: 'ensaio', rotulo: arte.ensaio, porque: arte.porque });
    if (arte.d === 'musica' && e.clientela !== undefined) add({ oque: 'divulgar', rotulo: contaAtiva(v, 'instagram') ? 'Divulgar o próximo show nas redes' : 'Divulgar o próximo show (cartaz, rádio da cidade)', porque: `Uns ${preco(v, 250)} em material; o público novo vem de quem ficou sabendo.` });
  }
  if (modo === 'atleta' && v.caminhos.esporte?.fase === 'profissional') {
    if (!TREINOS.some(t => feito(v, t))) {
      // REWORK 10.6 · FUT-05: o treino técnico é o da FUNÇÃO (antes, o goleiro recebia "finalização"). O efeito é dito e
      // é real: a técnica sobe e a temporada sente — nas defesas de quem defende, nos gols e passes de quem ataca.
      const t = treinoTecnico(v);
      add({ oque: 'treino_finalizacao', rotulo: t.rotulo, porque: t.porque });
      add({ oque: 'treino_fisico', rotulo: 'Treino extra: físico', porque: 'O condicionamento sobe (a nota da temporada sente) — e o risco de lesão do ano sobe um pouco.' });
      add({ oque: 'treino_tatico', rotulo: 'Treino extra: tático, com a comissão', porque: 'Entender o jogo: a nota da temporada e o nome com o treinador sobem um pouco.' });
    }
    add({ oque: 'video', rotulo: 'Estudar os adversários em vídeo', porque: 'Chega ao jogo sabendo o que vem.' });
    const l = lesaoAtiva(v);
    if (l && l.lesao.cuidado && l.lesao.cuidado !== 'sacrificio') add({ oque: 'fisio', rotulo: `Fisioterapia extra, por fora (${l.lesao.parte})`, porque: `Uns ${preco(v, 1200)}; volta antes.` });
    if ((v.notoriedade?.valor ?? 0) >= 10) add({ oque: 'torcida', rotulo: 'Atender a torcida na saída do treino', porque: 'Foto, autógrafo, conversa: o nome agradece.' });
  }
  return out;
}

/** O treino técnico extra da função: o goleiro, a defesa, o meio, o ataque (no futebol); a técnica, nos outros esportes. */
export function treinoTecnico(v: Vida): { rotulo: string; porque: string; feito: string } {
  const es = v.caminhos.esporte;
  if (!es || es.modalidade !== 'futebol') return { rotulo: 'Treino extra: técnica', porque: 'Depois do treino, sozinho: a técnica sobe, e a temporada sente.', feito: 'Uma hora a mais repetindo o gesto até sair sem pensar.' };
  const pos = posicaoDe(v, es);
  if (pos === 'goleiro') return { rotulo: 'Treino extra de goleiro: reflexos, saídas e um contra um', porque: 'Com o preparador de goleiros, depois do treino: a técnica sobe e as defesas da temporada sentem.', feito: 'Cem bolas no ângulo, saídas do gol, reposição com a mão e com o pé. No fim, nem as de perto passavam.' };
  if (pos === 'zagueiro' || pos === 'lateral' || pos === 'volante') return { rotulo: 'Treino extra: marcação, antecipação e jogo aéreo', porque: 'Depois do treino: a técnica sobe e os desarmes da temporada sentem.', feito: 'Bola alçada na área, um contra um no corredor, antecipação. O cabeceio saiu firme no fim.' };
  if (pos === 'meia') return { rotulo: 'Treino extra: passe e visão de jogo', porque: 'Depois do treino: a técnica sobe e as assistências da temporada sentem.', feito: 'Passe de primeira, inversão, a bola enfiada no espaço. O último saiu na medida.' };
  return { rotulo: 'Treino extra: finalização', porque: 'Depois do treino, sozinho: a técnica sobe e os gols da temporada sentem.', feito: 'Duzentos chutes depois que todo mundo foi embora. Os últimos entraram todos.' };
}

export function disponibilidadeOficio(v: Vida, oque: OqueOficio): Veredito {
  if (!v.trabalho.atual) return bloqueio('impossivel', 'Sem trabalho agora.');
  if (feito(v, oque) || (TREINOS.includes(oque) && TREINOS.some(t => feito(v, t)))) return bloqueio('incompativel', 'Isso já foi feito neste ano.');
  if (!verbosDoOficio(v).some(x => x.oque === oque)) return bloqueio('impossivel', 'Isso não faz sentido no seu trabalho agora.');
  if (oque === 'divulgar') return vereditoDePagar(v, preco(v, 250), 'O material custa uns');
  if (oque === 'fisio') return vereditoDePagar(v, preco(v, 1200), 'A fisioterapia custa uns');
  return PERMITIDO;
}

/** Faz: o resultado tem sorte e mérito; a consequência vai para os sistemas de sempre. Devolve o que aconteceu. */
export function executarOficio(v: Vida, r: Rng, oque: OqueOficio): string {
  const e = v.trabalho.atual!;
  v.fatos[chave(v, oque)] = v.t;
  const oc = ocupacaoOuNula(e.ocupacaoId);
  const nome = oc ? oc.nome[v.eu.genero === 'feminino' ? 1 : 0] : 'trabalho';
  const estresse = (n: number) => { v.mente.estresse = clamp(v.mente.estresse + n); };
  const desempenho = (n: number) => { e.desempenho = clamp(Math.round(e.desempenho + n)); };
  const clima = (n: number) => { e.clima = clamp(Math.round((e.clima ?? 50) + n)); };
  switch (oque) {
    case 'projeto': {
      const chance = 0.35 + e.desempenho / 250 - Math.max(0, v.mente.estresse - 60) / 200 + (v.personalidade.tracos.disciplina ?? 0) / 400;
      estresse(6);
      if (r.chance(chance)) {
        desempenho(9); clima(3);
        const texto = `Assumiu um projeto difícil como ${nome} — e entregou.`;
        marcar(v, 'conquista', texto, 2, { ocupacaoId: e.ocupacaoId });
        escrever(v, { texto, relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true });
        return 'Noites longas, uma semana ruim no meio — e no fim deu certo. A chefia citou o seu nome na reunião.';
      }
      desempenho(-4); estresse(4);
      escrever(v, { texto: `Assumiu um projeto difícil como ${nome}, e ele não saiu como devia.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim', escolha: true });
      return 'Não deu. O prazo estourou, a culpa se espalhou — e uma parte ficou com você.';
    }
    case 'chefia': {
      const bom = r.chance(0.55 + (v.personalidade.tracos.sociabilidade ?? 0) / 250);
      clima(bom ? 5 : 1);
      if (bom) v.fatos['oficio:lembrado'] = v.t;
      return bom ? 'O almoço foi bom: falaram de trabalho e de futebol, e a chefia perguntou o que você queria fazer daqui a uns anos.' : 'Um almoço protocolar. A chefia olhou o celular metade do tempo.';
    }
    case 'colega': {
      const col = colegaDeTrabalho(v)!;
      const vin = v.vinculos[col.id];
      vin.proximidade = clamp(vin.proximidade + 7); vin.confianca = clamp(vin.confianca + 5); vin.aproximacao = v.t; vin.tUltimoContato = v.t;
      clima(2); estresse(2);
      lembrarCom(v, col.id, `Você ajudou ${col.nome} quando o trabalho apertou.`, 'apoio', 2);
      return `Você ficou até mais tarde ajudando ${col.nome}. No dia seguinte, tinha café na sua mesa.`;
    }
    case 'capacitacao': {
      desempenho(4); estresse(2);
      const d = frenteDoTrabalho(v);
      if (d) praticar(v, r, d, 0.2, 1);
      return 'Quarenta horas de curso, um certificado — e uma ou outra coisa que você usou já na semana seguinte.';
    }
    case 'ensaio': {
      const a = ARTE_DO_VERBO[oc?.trilha ?? ''];
      const d = a?.d ?? 'musica';
      estresse(2);
      praticar(v, r, d, 0.3, 1.1);
      // O ensaio que rende fica marcado: a próxima estreia/temporada sai mais preparada (o currículo e o público sentem).
      const rendeu = r.chance(0.55 + (v.personalidade.tracos.disciplina ?? 0) / 300);
      if (rendeu && e.clientela !== undefined) e.clientela = clamp(e.clientela + 2);
      if (rendeu && v.caminhos.arte?.ativo) v.caminhos.arte.publico = clamp(v.caminhos.arte.publico + 1);
      return rendeu ? a?.bom ?? 'O ensaio rendeu.' : a?.fraco ?? 'O ensaio não rendeu como devia.';
    }
    case 'divulgar': {
      pagar(v, preco(v, 250));
      const insta = contaAtiva(v, 'instagram');
      const ganho = Math.round((3 + r.next() * 5) * (insta ? 1.4 : 1));
      e.clientela = clamp((e.clientela ?? 30) + ganho);
      if (modoDoTrabalho(v) === 'artista') return insta ? `O post do show circulou: ${ganho >= 6 ? 'casa cheia na data seguinte' : 'gente nova apareceu'}.` : `Cartaz na casa, nota na rádio da cidade: ${ganho >= 6 ? 'casa cheia na data seguinte' : 'gente nova apareceu'}.`;
      return insta ? `Panfleto na padaria e post no Instagram: ${ganho >= 6 ? 'a agenda encheu nas semanas seguintes' : 'apareceram uns clientes novos'}.` : `Panfleto na padaria, cartão no mercado: ${ganho >= 6 ? 'o telefone tocou mais do que o normal' : 'apareceram uns clientes novos'}.`;
    }
    case 'caprichar': {
      estresse(4);
      const deu = r.chance(0.6 + (habilidade(v, frenteDoTrabalho(v) ?? 'manual') / 300));
      if (deu) { e.clientela = clamp((e.clientela ?? 30) + 4); return 'O cliente mais chato da sua vida saiu satisfeito — e mandou dois amigos.'; }
      e.clientela = clamp((e.clientela ?? 30) - 2);
      return 'Não teve jeito: o cliente reclamou de tudo e falou mal para quem quis ouvir.';
    }
    case 'treino_finalizacao': case 'treino_tatico': case 'treino_fisico': {
      const es = v.caminhos.esporte!;
      estresse(3);
      // O treino do ano fica marcado: a temporada lê (`esporte.fecharTemporada`, `riscoDoTreinoExtra`).
      if (oque === 'treino_fisico') { v.corpo.forma = clamp(v.corpo.forma + 4); praticar(v, r, es.modalidade, 0.1, 1); v.fatos['oficio:fisico'] = v.t; }
      else { praticar(v, r, es.modalidade, oque === 'treino_finalizacao' ? 0.35 : 0.25, 1.1); v.fatos[oque === 'treino_finalizacao' ? 'oficio:tecnico' : 'oficio:tatico'] = v.t; }
      if (oque === 'treino_tatico') es.reputacao = clamp((es.reputacao ?? 40) + 1);
      // REWORK 11 · ESP-11.2: o que o treino treina é o que sobe — os atributos da posição (o reflexo e a saída do goleiro,
      // a finalização do atacante, o passe do meia), que a temporada lê na nota e na produção.
      treinarAtributos(es, es.modalidade === 'futebol' ? posicaoDe(v, es) : undefined, es.modalidade === 'basquete' ? funcaoBasquete(v) : undefined, oque === 'treino_fisico' ? 'fisico' : oque === 'treino_tatico' ? 'tatico' : 'tecnico', v);
      return oque === 'treino_fisico' ? 'Academia antes do treino, tiro de cem metros depois. O corpo reclamou — e respondeu.' : oque === 'treino_tatico' ? 'Uma hora a mais com a comissão, prancheta na mão. O treinador passou a te chamar para explicar o posicionamento.' : treinoTecnico(v).feito;
    }
    case 'video': {
      const es = v.caminhos.esporte!;
      praticar(v, r, es.modalidade, 0.15, 1);
      es.reputacao = clamp((es.reputacao ?? 40) + 1);
      return 'Três jogos do adversário, pausando a cada lance. No domingo, você sabia para onde o lateral ia antes dele.';
    }
    case 'fisio': {
      pagar(v, preco(v, 1200));
      const l = lesaoAtiva(v)!;
      l.lesao.tFim = Math.max(v.t, l.lesao.tFim - 2);
      return 'Duas sessões por dia, gelo, elástico, paciência. A volta ficou dois meses mais perto.';
    }
    case 'torcida': {
      if (v.notoriedade) v.notoriedade.valor = clamp(v.notoriedade.valor + 1);
      v.fatos['vis_boa'] = v.t;
      return 'Meia hora de fotos e autógrafos. Um menino com a sua camisa não acreditou que era você.';
    }
  }
}
