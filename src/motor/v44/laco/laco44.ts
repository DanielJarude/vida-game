/**
 * VIDA 45 · O LAÇO (manual, seção 9, modelo 7): uma relação que vive no tempo — com o par, a mãe, o pai, os irmãos, o
 * melhor amigo e os filhos adultos.
 *
 *   FASES      não são degraus: a relação vai e volta (namoro → casamento → rotina → crise → reconciliação). A fase é
 *              lida do que existe (romance, conflito, distância, idade, saúde) e registrada quando muda.
 *   VONTADES   a outra pessoa quer coisas (um filho, casar, um empréstimo, que você seja padrinho). Atender, negar,
 *              adiar. Adiar duas vezes é responder com o silêncio.
 *   DATAS      o aniversário, o dia em que começaram, as bodas, o Dia das Mães e dos Pais: lembrar ou esquecer pesa.
 *   ÁLBUM      a memória compartilhada (os marcos de peso, as datas lembradas, as vontades atendidas) e as feridas
 *              (a briga sem fim, a vontade negada, a data esquecida).
 *
 * Sem nota: "como estamos" é dito em palavras.
 */
import type { Pessoa, Vida, Vinculo } from '../../tipos';
import { rngDe } from '../../rng';
import { escrever, filhos, idade, idadePessoa, irmaos, lembrarCom, pais, parceiro, seusFilhos71 } from '../../nucleo';
import { flex } from '../../texto';
import { mesDe } from '../../tempo';
import { moraJunto } from '../../sistemas/vinculos';
import { estadoDaRelacao, melhorAmigoId } from '../../sistemas/lacos';
import { paisDaVida } from '../../mundo/vida';
import { anoTemporada42, mudar } from '../../v42/comum42';
import { sm44, vp44De } from '../criacao/criacao44';
import type { Data44, Laco44, TipoLaco44, Vontade44 } from '../tipos44';
import { ESPERA_MIN53, sortear53 } from '../../v53/vistos53';

/* ------------------------------------------------------------------ quem tem laço */

const o = (p: Pessoa, m: string, f: string) => flex(p.genero, m, f, m);
const ele = (p: Pessoa) => o(p, 'ele', 'ela');
const dele = (p: Pessoa) => o(p, 'dele', 'dela');

/** O tipo de laço desta pessoa com você (ou nenhum: o laço é para quem pesa na vida). */
export function tipoDoLaco44(v: Vida, p: Pessoa): TipoLaco44 | undefined {
  const vin = v.vinculos[p.id];
  if (!vin || !p.vivo || p.especie || !p.nome) return undefined;
  if (parceiro(v)?.p.id === p.id) return 'par';
  if (idade(v) < 16) return undefined;
  if (vin.parentesco === 'mae') return 'mae';
  if (vin.parentesco === 'pai') return 'pai';
  if (vin.parentesco === 'irmao' || vin.parentesco === 'meio_irmao') return idadePessoa(v, p) >= 14 ? 'irmao' : undefined;
  // VIDA 65: a criação também é laço — o filho (ou enteado) entra na aba a partir dos 6 anos, com situações da idade dele.
  if ((vin.parentesco === 'filho' || vin.parentesco === 'enteado') && idadePessoa(v, p) >= 6) return 'filho';
  if (melhorAmigoId(v) === p.id) return 'amigo';
  return undefined;
}

/** As pessoas com laço agora, na ordem em que a vida pesa: o par, os pais, os filhos adultos, os irmãos, o amigo. */
export function comLaco44(v: Vida): { p: Pessoa; vin: Vinculo; tipo: TipoLaco44 }[] {
  const ordem: TipoLaco44[] = ['par', 'mae', 'pai', 'filho', 'irmao', 'amigo'];
  const cand = [parceiro(v)?.p, ...pais(v), ...filhos(v), ...irmaos(v), ...(melhorAmigoId(v) ? [v.pessoas[melhorAmigoId(v)!]] : [])].filter(Boolean) as Pessoa[];
  const vistos = new Set<string>();
  const out: { p: Pessoa; vin: Vinculo; tipo: TipoLaco44 }[] = [];
  for (const p of cand) {
    if (vistos.has(p.id)) continue;
    vistos.add(p.id);
    const tipo = tipoDoLaco44(v, p);
    if (tipo) out.push({ p, vin: v.vinculos[p.id], tipo });
  }
  return out.sort((a, b) => ordem.indexOf(a.tipo) - ordem.indexOf(b.tipo));
}

/** VIDA 65: o filho que ainda é criança ou adolescente (as situações dele são as da criação; id começa com `k65_`). */
export const menorNoLaco65 = (v: Vida, p: Pessoa) => idadePessoa(v, p) < 18;

export const NOME_LACO44: Record<TipoLaco44, string> = { par: 'o par', mae: 'a mãe', pai: 'o pai', irmao: 'o irmão', amigo: 'o melhor amigo', filho: 'o filho' };

/* ------------------------------------------------------------------ as fases */

export interface Fase44Laco { id: string; nome: string; sobre: string }

const longe = (v: Vida, p: Pessoa) => p.municipioId !== v.moradia.municipioId;

/** A fase do laço agora, lida do que existe. Não é escada: volta e repete. */
export function faseDoLaco44(v: Vida, p: Pessoa, vin: Vinculo, tipo: TipoLaco44): Fase44Laco {
  const est = estadoDaRelacao(v, vin);
  const ip = idadePessoa(v, p);
  if (est === 'rompido') return { id: 'rompidos', nome: 'Rompidos', sobre: 'O laço está cortado. Ainda dá para estender a mão.' };
  if (tipo === 'par') {
    const rom = vin.romance!;
    if (est === 'conflito' || est === 'tensao' || vin.tensao >= 45) return { id: 'crise', nome: 'Crise', sobre: 'Os dois sentem. O que se faz agora decide se é fase ou fim.' };
    if (est === 'reconciliacao') return { id: 'reconciliacao', nome: 'Reconciliação', sobre: 'Voltaram a se escolher. Ainda frágil.' };
    const anos = Math.floor((v.t - (rom.tEstagio ?? vin.tInicio)) / 12);
    if (rom.estagio === 'casamento') return anos >= 7 ? { id: 'rotina', nome: 'Rotina', sobre: 'Anos de casa. O amor agora mora nos detalhes — ou some neles.' } : { id: 'casamento', nome: 'Casamento', sobre: 'A vida dividida no papel e na casa.' };
    if (rom.estagio === 'morando_junto') return { id: 'morar', nome: 'Morar junto', sobre: 'A mesma casa, as mesmas contas, as manias do outro.' };
    if (rom.noivado) return { id: 'noivado', nome: 'Noivado', sobre: 'Já disseram sim. Falta o resto.' };
    return v.t - (rom.tInicio ?? vin.tInicio) < 12 ? { id: 'conhecer', nome: 'Conhecer', sobre: 'Ainda descobrindo quem é a outra pessoa.' } : { id: 'namoro', nome: 'Namoro', sobre: 'Juntos, cada um na sua casa.' };
  }
  if (est === 'conflito' || est === 'tensao') return { id: 'brigados', nome: tipo === 'amigo' ? 'Brigados' : 'Em atrito', sobre: 'Tem uma conversa pendente.' };
  if (est === 'reconciliacao') return { id: 'reaproximacao', nome: 'Reaproximação', sobre: 'Voltando a se falar, com cuidado.' };
  if ((tipo === 'mae' || tipo === 'pai') && (ip >= 75 || p.saude < 45)) return { id: 'cuidado', nome: 'O cuidado', sobre: `Os papéis começam a se inverter: agora é você quem cuida.` };
  if (tipo === 'amigo') {
    if (longe(v, p)) return { id: 'longe', nome: 'De longe', sobre: 'A amizade passou a caber no celular.' };
    return v.t - vin.tInicio >= 120 ? { id: 'anos', nome: 'De anos', sobre: 'Uma amizade que já atravessou muita coisa.' } : { id: 'dia', nome: 'De todo dia', sobre: 'Perto, presente, no meio da rotina.' };
  }
  if (moraJunto(vin)) return { id: 'casa', nome: 'Na mesma casa', sobre: 'Dividem o teto e o dia a dia.' };
  if (longe(v, p)) return { id: 'longe', nome: 'De longe', sobre: 'Outra cidade. O laço vive de ligações e visitas.' };
  return { id: 'cada', nome: 'Cada um na sua casa', sobre: 'Perto, mas cada um com a sua vida.' };
}

/* ------------------------------------------------------------------ as vontades */

export interface Resposta44 {
  id: string;
  rotulo: string;
  sobre: string;
  sim: boolean;
  custo?: number;
  ef: { prox?: number; conf?: number; tensao?: number };
  /** O que a resposta muda de verdade (o plano de filhos, o noivado, a casa). */
  efeito?: (v: Vida, p: Pessoa, vin: Vinculo) => void;
  /** Vira ferida no álbum (a recusa que ficou). */
  ferida?: boolean;
}

export interface ModeloVontade44 {
  tipo: string;
  para: TipoLaco44[];
  quando?: (v: Vida, p: Pessoa, vin: Vinculo) => boolean;
  /** Pode voltar depois de N anos (padrão: 4; VIDA 53: nunca menos de seis). */
  volta?: number;
  /** VIDA 53: uma vez na vida do laço. */
  unica?: boolean;
  /** VIDA 53: o peso no sorteio (o que a fase pede pesa mais). */
  peso?: (v: Vida, p: Pessoa, vin: Vinculo) => number;
  titulo: (p: Pessoa) => string;
  intro: (v: Vida, p: Pessoa) => string;
  respostas: (v: Vida, p: Pessoa, vin: Vinculo) => Resposta44[];
}

const rom = (vin: Vinculo) => vin.romance!;
const temFilhosComigo = (v: Vida) => seusFilhos71(v).length > 0;

export const VONTADES44: ModeloVontade44[] = [
  /* --- o par --- */
  { tipo: 'filho', para: ['par'], volta: 3,
    quando: (v, p, vin) => rom(vin).planoFilhos !== 'tentando' && p.querFilhos !== 'nao' && idadePessoa(v, p) >= 22 && idadePessoa(v, p) <= 42 && idade(v) >= 20 && (rom(vin).estagio !== 'namoro' || v.t - vin.tInicio >= 36) && v.fatos[`recusou_filhos_${p.id}`] === undefined,
    titulo: () => 'Um filho', intro: (v, p) => `${p.nome} tocou no assunto de novo, meio rindo, meio sério: "e se a gente tivesse um filho?"${temFilhosComigo(v) ? ' Outro.' : ''}`,
    respostas: (_v, p) => [
      { id: 'sim', rotulo: 'Vamos tentar', sobre: 'A vida muda de tamanho.', sim: true, ef: { prox: 6, conf: 4 }, efeito: (_v2, _p, vin) => { rom(vin).planoFilhos = 'tentando'; } },
      { id: 'depois', rotulo: 'Ainda não — daqui a um tempo', sobre: `${p.nome} aceita esperar. Por enquanto.`, sim: false, ef: { tensao: 6 } },
      { id: 'nao', rotulo: 'Eu não quero ter filhos', sobre: 'Uma resposta que muda a relação.', sim: false, ferida: true, ef: { tensao: 18, prox: -4 }, efeito: (v2, p2) => { v2.fatos[`recusou_filhos_${p2.id}`] = v2.t; } }
    ] },
  { tipo: 'casar', para: ['par'], volta: 3,
    quando: (v, p, vin) => (rom(vin).estagio === 'namoro' || rom(vin).estagio === 'morando_junto') && !rom(vin).noivado && v.t - vin.tInicio >= 30 && idade(v) >= 20 && idadePessoa(v, p) >= 20,
    titulo: () => 'Casar', intro: (_v, p) => `Num casamento de amigos, ${p.nome} apertou a sua mão na hora do sim. Depois, no carro: "e a gente?"`,
    respostas: (_v, p) => [
      { id: 'sim', rotulo: 'Vamos casar', sobre: 'Vira noivado. O resto se planeja.', sim: true, ef: { prox: 8, conf: 6 }, efeito: (v2, _p, vin) => { rom(vin).noivado = { t: v2.t }; } },
      { id: 'depois', rotulo: 'Ainda é cedo', sobre: 'Sem pressa — mas a pergunta fica.', sim: false, ef: { tensao: 5 } },
      { id: 'nao', rotulo: 'Casamento não é para mim', sobre: `${p.nome} vai ter que decidir se isso basta.`, sim: false, ferida: true, ef: { tensao: 14, prox: -5 } }
    ] },
  { tipo: 'tempo', para: ['par'], volta: 2,
    quando: (_v, _p, vin) => vin.proximidade < 85,
    titulo: () => 'Mais tempo juntos', intro: (_v, p) => `"A gente só se vê cansado." ${p.nome} quer de volta o tempo de vocês dois.`,
    respostas: (v, p) => [
      { id: 'viagem', rotulo: 'Uma viagem, só os dois', sobre: 'Alguns dias longe de tudo.', sim: true, custo: sm44(v, 2), ef: { prox: 9, tensao: -8 } },
      { id: 'noite', rotulo: 'Uma noite por semana, sagrada', sobre: 'Sem celular, sem desculpa.', sim: true, ef: { prox: 6, tensao: -5, conf: 2 } },
      { id: 'nao', rotulo: 'Agora não dá', sobre: `${p.nome} entende. Ou diz que entende.`, sim: false, ef: { tensao: 8, prox: -3 } }
    ] },
  { tipo: 'carreira', para: ['par'], volta: 5,
    quando: (v, p) => idadePessoa(v, p) >= 22 && idadePessoa(v, p) <= 50,
    titulo: p => `O sonho ${dele(p)}`, intro: (_v, p) => `${p.nome} quer voltar a estudar — ou mudar de área. Vai sobrar menos tempo e menos dinheiro em casa por um tempo.`,
    respostas: (_v, p) => [
      { id: 'apoiar', rotulo: 'Apoiar: a gente dá um jeito', sobre: 'Você segura mais a casa por um tempo.', sim: true, ef: { prox: 6, conf: 8 }, efeito: (_v2, p2) => { p2.renda = Math.round(p2.renda * 0.8); } },
      { id: 'esperar', rotulo: 'Pedir para esperar um ano', sobre: 'Faz sentido nas contas. No coração, nem tanto.', sim: false, ef: { tensao: 6 } },
      { id: 'contra', rotulo: 'Dizer que é loucura', sobre: `${p.nome} vai lembrar disso.`, sim: false, ferida: true, ef: { conf: -10, tensao: 12 } }
    ] },
  { tipo: 'casa', para: ['par'], volta: 5,
    quando: (v, _p, vin) => moraJunto(vin) && v.moradia.tipo === 'aluguel' && v.financas.conta >= sm44(v, 15),
    titulo: () => 'A casa própria', intro: () => `"Até quando a gente vai pagar aluguel?" A conversa da casa própria chegou.`,
    respostas: (v, p) => [
      { id: 'entrada', rotulo: 'Juntar para a entrada', sobre: 'Guardar de verdade: o dinheiro sai da conta agora.', sim: true, custo: sm44(v, 10), ef: { prox: 5, conf: 6 } },
      { id: 'depois', rotulo: 'Não é a hora', sobre: `${p.nome} anota. Vai perguntar de novo.`, sim: false, ef: { tensao: 4 } }
    ] },
  /* --- os pais --- */
  { tipo: 'visitas', para: ['mae', 'pai'], volta: 2,
    quando: (_v, _p, vin) => !moraJunto(vin) && vin.proximidade < 80,
    titulo: () => 'Mais visitas', intro: (_v, p) => `${o(p, 'Seu pai', 'Sua mãe')} disse no telefone, como quem não quer nada: "faz tempo que você não aparece".`,
    respostas: (_v, p) => [
      { id: 'domingo', rotulo: 'Combinar um domingo por mês', sobre: 'Um almoço fixo.', sim: true, ef: { prox: 8, tensao: -6 } },
      { id: 'ligar', rotulo: 'Ligar mais, pelo menos', sobre: 'É menos, mas é alguma coisa.', sim: true, ef: { prox: 3 } },
      { id: 'nao', rotulo: '"A vida está corrida"', sobre: `${p.nome} já ouviu isso antes.`, sim: false, ef: { tensao: 6, prox: -3 } }
    ] },
  { tipo: 'dinheiro', para: ['mae', 'pai'], volta: 4,
    quando: (v, p) => idadePessoa(v, p) >= 55 && p.renda < sm44(v, 2) && v.financas.conta >= sm44(v, 4),
    titulo: () => 'Uma ajuda com as contas', intro: (_v, p) => `${p.nome} não pediu direto. Disse que o remédio subiu e a aposentadoria não.`,
    respostas: (v, p) => [
      { id: 'mensal', rotulo: 'Uma ajuda todo mês', sobre: `Você paga uma parte das contas ${dele(p)} (já sai agora o ano).`, sim: true, custo: sm44(v, 3), ef: { prox: 6, conf: 6 } },
      { id: 'uma', rotulo: 'Ajudar desta vez', sobre: 'Resolve o aperto de agora.', sim: true, custo: sm44(v, 1), ef: { prox: 4 } },
      { id: 'nao', rotulo: 'Dizer que não dá', sobre: 'Às vezes não dá mesmo.', sim: false, ef: { tensao: 5, prox: -2 } }
    ] },
  { tipo: 'netos', para: ['mae', 'pai'], volta: 4,
    quando: (v, p) => !temFilhosComigo(v) && idade(v) >= 27 && idade(v) <= 42 && idadePessoa(v, p) >= 50,
    titulo: () => 'A cobrança dos netos', intro: (_v, p) => `No almoço de família, ${p.nome} soltou: "e os meus netos, quando vêm?"`,
    respostas: (_v, p) => [
      { id: 'rir', rotulo: 'Rir e mudar de assunto', sobre: 'Funciona. Até o próximo almoço.', sim: false, ef: {} },
      { id: 'limite', rotulo: 'Pedir para parar com isso', sobre: 'A decisão é sua.', sim: false, ef: { tensao: 6, conf: 2 } },
      { id: 'contar', rotulo: 'Contar o que você pensa de verdade', sobre: `${p.nome} ouve. Pode não gostar.`, sim: true, ef: { conf: 6, prox: 2 } }
    ] },
  { tipo: 'cuidado', para: ['mae', 'pai'], volta: 3,
    quando: (v, p) => idadePessoa(v, p) >= 72 || p.saude < 45,
    titulo: p => `Quem cuida ${o(p, 'do pai', 'da mãe')}`, intro: (_v, p) => `${p.nome} caiu em casa. Não foi nada grave — dessa vez. Alguém vai ter que estar mais perto.`,
    respostas: (v, p) => [
      { id: 'morar', rotulo: `Trazer ${ele(p)} para morar com você`, sobre: 'A casa muda. A rotina também.', sim: true, ef: { prox: 10, conf: 8, tensao: 4 }, efeito: (_v2, _p, vin) => { if (!vin.convivio.includes('casa')) vin.convivio.push('casa'); } },
      { id: 'cuidadora', rotulo: 'Pagar alguém para cuidar', sobre: 'Perto, com ajuda de fora.', sim: true, custo: sm44(v, 6), ef: { prox: 4, conf: 4 } },
      { id: 'irmaos', rotulo: 'Dividir com os irmãos', sobre: irmaos(v).length ? 'Cada um um pouco — se todos fizerem a parte.' : 'Não há com quem dividir.', sim: true, ef: { prox: 2 } },
      { id: 'longe', rotulo: 'Não dá para você agora', sobre: 'Alguém vai cuidar. Não você.', sim: false, ferida: true, ef: { prox: -6, conf: -8 } }
    ] },
  /* --- os irmãos --- */
  { tipo: 'emprestimo', para: ['irmao'], volta: 4,
    quando: (v, p) => idadePessoa(v, p) >= 20 && v.financas.conta >= sm44(v, 5),
    titulo: () => 'Um empréstimo', intro: (_v, p) => `${p.nome} apertou. Pede dinheiro emprestado, "só até o mês que vem".`,
    respostas: (v, p) => [
      { id: 'emprestar', rotulo: 'Emprestar', sobre: 'Pode voltar. Pode não voltar.', sim: true, custo: sm44(v, 3), ef: { prox: 5, conf: 4 }, efeito: (v2, p2) => { if (rngDe(v2.id, 'laco44_emp', p2.id, v2.t).chance(0.55)) v2.financas.conta += sm44(v2, 3); } },
      { id: 'dar', rotulo: 'Dar, sem cobrar', sobre: 'Entre irmãos, às vezes é assim.', sim: true, custo: sm44(v, 2), ef: { prox: 7, conf: 5 } },
      { id: 'nao', rotulo: 'Não emprestar', sobre: `${p.nome} vai se virar. E lembrar.`, sim: false, ferida: true, ef: { tensao: 10, prox: -4 } }
    ] },
  { tipo: 'padrinho', para: ['irmao', 'amigo'], volta: 8,
    quando: (v, p) => idadePessoa(v, p) >= 22 && idadePessoa(v, p) <= 45 && idade(v) >= 18,
    titulo: () => 'O convite para batizar', intro: (v, p) => `${p.nome} vai ter um filho — e quer você como ${flex(v.eu.genero, 'padrinho', 'madrinha', 'padrinho')}. "Não tem outra pessoa."`,
    respostas: (_v, p) => [
      { id: 'sim', rotulo: 'Aceitar', sobre: 'Um laço a mais, para a vida inteira.', sim: true, ef: { prox: 10, conf: 8 } },
      { id: 'nao', rotulo: 'Dizer que não leva jeito', sobre: `${p.nome} disfarça a decepção.`, sim: false, ferida: true, ef: { prox: -6, tensao: 6 } }
    ] },
  /* --- o melhor amigo --- */
  { tipo: 'mudanca', para: ['amigo'], volta: 6,
    quando: (v, p) => idadePessoa(v, p) >= 20 && !longe(v, p),
    titulo: () => 'A mudança', intro: (_v, p) => `${p.nome} vai se mudar de cidade e pede ajuda com a mudança — e com a despedida.`,
    respostas: (_v, p) => [
      { id: 'ajudar', rotulo: 'Ajudar a encaixotar a vida', sobre: 'Um sábado inteiro de caixas e conversa.', sim: true, ef: { prox: 8, conf: 6 } },
      { id: 'nao', rotulo: 'Não conseguir ir', sobre: `${p.nome} faz a mudança sem você.`, sim: false, ef: { prox: -5 } }
    ] },
  { tipo: 'ouvir', para: ['amigo', 'irmao'], volta: 2,
    titulo: () => 'Precisa conversar', intro: (v, p) => `Uma mensagem de ${p.nome}, tarde da noite: "tá ${flex(v.eu.genero, 'acordado', 'acordada', 'acordade')}? Preciso falar com alguém."`,
    respostas: (_v, p) => [
      { id: 'ir', rotulo: 'Ir até lá', sobre: 'Ouvir até de madrugada.', sim: true, ef: { prox: 8, conf: 8 } },
      { id: 'ligar', rotulo: 'Ligar', sobre: 'Uma hora no telefone.', sim: true, ef: { prox: 5, conf: 5 } },
      { id: 'amanha', rotulo: '"Amanhã a gente fala"', sobre: `${p.nome} responde "tá bom". E não fala mais nisso.`, sim: false, ef: { conf: -6 } }
    ] },
  /* --- o filho adulto --- */
  { tipo: 'apartamento', para: ['filho'], volta: 6,
    quando: (v, p) => idadePessoa(v, p) >= 23 && idadePessoa(v, p) <= 38 && v.financas.conta >= sm44(v, 20),
    titulo: () => 'A entrada do apartamento', intro: (_v, p) => `${p.nome} achou um apartamento. Falta a entrada — e pergunta, sem jeito, se você ajuda.`,
    respostas: (v, p) => [
      { id: 'dar', rotulo: 'Dar a entrada', sobre: 'Um começo que você não teve (ou teve).', sim: true, custo: sm44(v, 15), ef: { prox: 8, conf: 6 } },
      { id: 'parte', rotulo: 'Ajudar com uma parte', sobre: 'O resto é com ' + ele(p) + '.', sim: true, custo: sm44(v, 6), ef: { prox: 5, conf: 4 } },
      { id: 'nao', rotulo: 'Dizer que é hora de se virar', sobre: 'Pode ser lição. Pode ser mágoa.', sim: false, ef: { tensao: 6, prox: -3 } }
    ] },
  { tipo: 'neto', para: ['filho'], volta: 3,
    quando: (v, p) => idadePessoa(v, p) >= 22 && Object.values(v.vinculos).some(x => x.parentesco === 'neto'),
    titulo: () => 'Cuidar do neto', intro: (_v, p) => `${p.nome} precisa de alguém com as crianças duas vezes por semana. Pensou em você primeiro.`,
    respostas: (_v, p) => [
      { id: 'sim', rotulo: 'Ficar com as crianças', sobre: 'Cansa. Vale.', sim: true, ef: { prox: 9, conf: 6 } },
      { id: 'as_vezes', rotulo: 'De vez em quando', sobre: 'Ajuda quando dá.', sim: true, ef: { prox: 4 } },
      { id: 'nao', rotulo: 'Não dá para assumir', sobre: `${p.nome} arruma outra solução.`, sim: false, ef: { prox: -4, tensao: 4 } }
    ] },
  { tipo: 'voltar', para: ['filho'], volta: 6,
    quando: (v, p, vin) => idadePessoa(v, p) >= 20 && idadePessoa(v, p) <= 35 && !moraJunto(vin),
    titulo: () => 'Voltar para casa', intro: (_v, p) => `O emprego acabou, o aluguel não. ${p.nome} pergunta se pode voltar para casa "por uns meses".`,
    respostas: (_v, p) => [
      { id: 'sim', rotulo: 'A porta está aberta', sobre: 'Seu quarto continua lá.', sim: true, ef: { prox: 8, conf: 6, tensao: 3 }, efeito: (_v2, _p, vin) => { if (!vin.convivio.includes('casa')) vin.convivio.push('casa'); } },
      { id: 'prazo', rotulo: 'Sim, com prazo combinado', sobre: 'Seis meses, e regras da casa.', sim: true, ef: { prox: 4, conf: 4 }, efeito: (_v2, _p, vin) => { if (!vin.convivio.includes('casa')) vin.convivio.push('casa'); } },
      { id: 'nao', rotulo: 'Não: ajudar de outro jeito', sobre: `${p.nome} entende — ou tenta.`, sim: false, ef: { tensao: 6, prox: -3 } }
    ] }
];

export function respostasDaVontade44(v: Vida, p: Pessoa, w: Vontade44): Resposta44[] {
  const vin = v.vinculos[p.id];
  const m = VONTADES44.find(x => x.tipo === w.tipo);
  return m && vin ? m.respostas(v, p, vin) : [];
}
/** VIDA 66 · "DE NOVO?" POR PESSOA: o mesmo pedido, da mesma pessoa, já respondido antes (a resposta guardada em `vontades`). */
export const respondidaAntes66 = (l: Laco44 | undefined, w: Vontade44): Vontade44 | undefined => [...(l?.vontades ?? [])].reverse().find(x => x.tipo === w.tipo && x.id !== w.id && x.feito);
function lembrancaDaVontade66(v: Vida, p: Pessoa, w: Vontade44): string {
  const a = respondidaAntes66(v.vp44?.laco?.[p.id], w);
  if (!a) return '';
  if (a.feito!.resposta === 'silencio') return ` Em ${a.ano}, ${p.nome} trouxe o mesmo assunto e você não respondeu. Outra recusa pesa mais.`;
  return a.feito!.sim ? ` Não é a primeira vez: em ${a.ano}, você disse sim, e ${p.nome} lembra disso.` : ` ${p.nome} já tinha pedido isso em ${a.ano}, e você disse não. Uma segunda recusa pesa mais.`;
}
export const introDaVontade44 = (v: Vida, p: Pessoa, w: Vontade44) => `${VONTADES44.find(x => x.tipo === w.tipo)?.intro(v, p) ?? ''}${lembrancaDaVontade66(v, p, w)}`;

/* ------------------------------------------------------------------ as datas */

const brasil = (v: Vida) => paisDaVida(v) === 'BR';

function datasDoAno44(v: Vida, p: Pessoa, vin: Vinculo, tipo: TipoLaco44, ano: number): Data44[] {
  const out: Data44[] = [];
  out.push({ id: `${p.id}_aniv_${ano}`, tipo: 'aniversario', mes: mesDe(p.tNasc) + 1, titulo: `O aniversário ${o(p, 'do', 'da')} ${p.nome}`, ...(idadePessoa(v, p) % 10 === 9 ? { grande: true } : {}) });
  if (tipo === 'par') {
    const r = rom(vin);
    const casado = r.estagio === 'casamento';
    const t0 = casado ? r.tEstagio : (r.tInicio ?? vin.tInicio);
    const anos = ano - Math.floor(t0 / 12);
    if (anos >= 1) out.push({ id: `${p.id}_${casado ? 'bodas' : 'namoro'}_${ano}`, tipo: casado ? 'bodas' : 'namoro', mes: mesDe(t0) + 1, titulo: casado ? `${anos} ${anos === 1 ? 'ano' : 'anos'} de casados` : `${anos} ${anos === 1 ? 'ano' : 'anos'} juntos`, ...([1, 5, 10, 15, 20, 25, 30, 40, 50].includes(anos) ? { grande: true } : {}) });
  }
  if (tipo === 'mae' && (!brasil(v) || ano >= 1932)) out.push({ id: `${p.id}_maes_${ano}`, tipo: 'maes', mes: 5, titulo: 'Dia das Mães' });
  if (tipo === 'pai' && (!brasil(v) || ano >= 1953)) out.push({ id: `${p.id}_pais_${ano}`, tipo: 'pais', mes: 8, titulo: 'Dia dos Pais' });
  return out.sort((a, b) => a.mes - b.mes);
}

export interface Gesto44 { id: string; rotulo: string; sobre: string; custo?: number; peso: number }

export function gestosDaData44(v: Vida, p: Pessoa, d: Data44): Gesto44[] {
  const vin = v.vinculos[p.id];
  const junto = !!vin && moraJunto(vin);
  const perto = junto || !longe(v, p);
  const k = d.grande ? 2 : 1;
  const doPar = d.tipo === 'bodas' || d.tipo === 'namoro' || parceiro(v)?.p.id === p.id;
  const out: Gesto44[] = [
    { id: 'presente', rotulo: doPar ? 'Um presente pensado' : 'Um presente', sobre: 'Algo que mostra que você presta atenção.', custo: sm44(v, 0.4 * k), peso: 3 },
    perto
      ? { id: 'programa', rotulo: doPar ? 'Um jantar a dois' : junto ? 'Um almoço em casa, com bolo' : 'Ir até lá, almoçar junto', sobre: 'Presença vale mais que coisa.', custo: sm44(v, 0.15 * k), peso: 3 }
      : { id: 'viajar', rotulo: 'Viajar para estar junto', sobre: 'Outra cidade, mas você vai.', custo: sm44(v, 0.6 * k), peso: 4 },
    { id: 'ligar', rotulo: 'Ligar', sobre: 'Simples. Lembrar já conta.', peso: 1 }
  ];
  // VIDA 53 · 5.1: o gesto que é DESSA pessoa (o que ela gosta) e o que a fase pede; com folga no bolso, o gesto grande.
  if (vin) {
    const g = gostoDe53(v, p);
    out.splice(1, 0, { id: 'gosto', rotulo: g.rotulo, sobre: g.sobre, custo: sm44(v, g.custo * k), peso: 4 });
    const tipo = tipoDoLaco44(v, p);
    const f = tipo ? faseDoLaco44(v, p, vin, tipo).id : '';
    if (f === 'crise' || f === 'brigados') out.push({ id: 'bilhete', rotulo: 'Um bilhete escrito à mão, pedindo desculpas', sobre: 'Na data, a briga pesa. Reconhecer ajuda mais que presente.', peso: 4 });
    else if (f === 'rotina' || f === 'anos') out.push({ id: 'lembranca', rotulo: doPar ? 'Refazer o primeiro encontro' : 'Um álbum com as fotos de vocês', sobre: 'Lembrar de onde vieram.', custo: sm44(v, 0.2 * k), peso: 4 });
    else if (f === 'cuidado') out.push({ id: 'dia_inteiro', rotulo: 'Passar o dia inteiro junto, sem pressa', sobre: 'O presente agora é tempo.', peso: 4 });
    if (d.grande && v.financas.conta >= sm44(v, 30)) out.push({ id: 'grande', rotulo: doPar ? 'Uma viagem surpresa' : 'Uma festa com a família toda', sobre: 'Uma data redonda pede um gesto do tamanho dela.', custo: sm44(v, 3), peso: 6 });
  }
  return out;
}

/** O que essa pessoa gosta (fixo por pessoa; a época decide o que existe). */
function gostoDe53(v: Vida, p: Pessoa): { rotulo: string; sobre: string; custo: number } {
  let h = 0;
  for (const ch of p.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const ano = Math.floor(v.t / 12);
  const ip = idadePessoa(v, p);
  const xs = [
    { rotulo: `Ingressos para o show de que ${p.nome} gosta`, sobre: 'Você lembrou da banda. Isso conta mais que o show.', custo: 0.5 },
    { rotulo: 'Um livro com dedicatória', sobre: 'Escolhido a dedo, com uma frase na primeira página.', custo: 0.15 },
    { rotulo: 'Cozinhar o prato preferido', sobre: 'A receita que dá trabalho — e por isso vale.', custo: 0.1 },
    { rotulo: 'Uma planta para a varanda', sobre: `${p.nome} cuida de plantas como de gente.`, custo: 0.1 },
    { rotulo: 'Uma camisa do time', sobre: 'Com o nome nas costas.', custo: 0.3 },
    ip >= 60 ? { rotulo: 'Fotos antigas restauradas e emolduradas', sobre: 'Os rostos de quem já se foi, de volta na parede.', custo: 0.3 } : { rotulo: 'Um dia num lugar que ' + flex(p.genero, 'ele', 'ela', 'ele') + ' quer conhecer', sobre: 'Sai do roteiro de sempre.', custo: 0.4 },
    ano >= 2000 ? { rotulo: 'Um vídeo com recados dos amigos', sobre: 'Gente de longe dizendo o que ninguém diz em voz alta.', custo: 0 } : { rotulo: 'Uma carta longa, escrita à mão', sobre: 'Três páginas que vão ficar guardadas numa gaveta.', custo: 0 }
  ];
  return xs[h % xs.length];
}

/* ------------------------------------------------------------------ o laço de cada pessoa, no ano */

export function lacoDe44(v: Vida, p: Pessoa): Laco44 | undefined {
  return v.vp44?.laco?.[p.id];
}

/** O laço da pessoa no ano de agora: registra a fase, monta as datas e (às vezes) a vontade dela. */
export function laco44De(v: Vida, p: Pessoa): Laco44 | undefined {
  const tipo = tipoDoLaco44(v, p);
  if (!tipo) return lacoDe44(v, p);
  const vin = v.vinculos[p.id];
  const vp = vp44De(v);
  const lacos = (vp.laco ??= {});
  const ano = anoTemporada42(v);
  let l = lacos[p.id];
  if (!l) l = lacos[p.id] = { pessoaId: p.id, tipo, ano: -1, fases: [], vontades: [], datas: [], album: [], vistos: {} };
  l.tipo = tipo;
  const f = faseDoLaco44(v, p, vin, tipo);
  if (l.fases[l.fases.length - 1]?.fase !== f.id) { l.fases.push({ fase: f.id, ano }); if (l.fases.length > 16) l.fases.splice(0, l.fases.length - 16); }
  if (l.ano !== ano) {
    l.ano = ano;
    l.datas = datasDoAno44(v, p, vin, tipo, ano);
    if (!l.vontade) {
      const r = rngDe(v.id, 'laco44', p.id, ano);
      // VIDA 53: o mesmo pedido não volta antes de seis anos (era dois a oito); o que já veio pesa menos.
      const cabe = VONTADES44.filter(m => m.para.includes(tipo) && (tipo !== 'filho' || menorNoLaco65(v, p) === m.tipo.startsWith('k65_')) && (l!.vistos[m.tipo] ?? -99) <= ano - Math.max(ESPERA_MIN53, m.volta ?? 4) && (!m.unica || l!.vistos[m.tipo] === undefined) && (!m.quando || m.quando(v, p, vin)));
      const m = cabe.length && r.chance(tipo === 'par' ? 0.6 : 0.35) ? sortear53(v, `laco44_${tipo}`, cabe, m => m.tipo, r, ano, { peso: m => m.peso?.(v, p, vin) ?? 1, regra: { espera: 0 } }) : undefined;
      if (m) {
        l.vontade = { id: `${p.id}_${m.tipo}_${ano}`, tipo: m.tipo, ano, titulo: m.titulo(p) };
        l.vistos[m.tipo] = ano;
      }
    }
  }
  return l;
}

/* ------------------------------------------------------------------ responder */

function aplicar(vin: Vinculo, ef: Resposta44['ef'], fator = 1) {
  if (ef.prox) vin.proximidade = mudar(vin.proximidade, ef.prox * fator);
  if (ef.conf) vin.confianca = mudar(vin.confianca, ef.conf * fator);
  if (ef.tensao) vin.tensao = mudar(vin.tensao, ef.tensao * fator);
}

function guardar(l: Laco44, ano: number, texto: string, ferida?: boolean) {
  l.album.push({ ano, texto, ...(ferida ? { ferida: true } : {}) });
  if (l.album.length > 30) l.album.splice(0, l.album.length - 30);
}

export function responderVontade44(v: Vida, pessoaId: string, resposta: string, simulado = false): string {
  const p = v.pessoas[pessoaId];
  const vin = v.vinculos[pessoaId];
  const l = v.vp44?.laco?.[pessoaId];
  const w = l?.vontade;
  if (!p || !vin || !l || !w) return 'Isso já passou.';
  const rs = respostasDaVontade44(v, p, w);
  const e = rs.find(x => x.id === resposta);
  let texto: string;
  // VIDA 66: a segunda recusa do mesmo pedido pesa mais, como a tela avisa.
  const antes66 = respondidaAntes66(l, w);
  if (antes66 && !antes66.feito!.sim && !e?.sim) vin.tensao = mudar(vin.tensao, 4);
  if (!e) {
    // O silêncio: a vontade ficou sem resposta por dois anos. Também é resposta.
    vin.tensao = mudar(vin.tensao, 8);
    vin.confianca = mudar(vin.confianca, -4);
    texto = `${w.titulo}: você nunca respondeu. ${p.nome} entendeu o silêncio como um não.`;
    w.feito = { resposta: 'silencio', texto, sim: false, simulado: true };
    guardar(l, w.ano, texto, true);
  } else {
    aplicar(vin, e.ef);
    if (e.custo && !simulado) v.financas.conta -= e.custo;
    e.efeito?.(v, p, vin);
    texto = `${w.titulo}: ${e.rotulo.charAt(0).toLowerCase() + e.rotulo.slice(1)}. ${e.sobre}`;
    w.feito = { resposta: e.id, texto, sim: e.sim, ...(simulado ? { simulado: true } : {}) };
    if (e.sim || e.ferida) guardar(l, anoTemporada42(v), texto, !e.sim && !!e.ferida);
    if (e.sim) lembrarCom(v, p.id, texto, 'antigo', 2);
    else if (e.ferida) lembrarCom(v, p.id, texto, 'conflito', 2);
    if (e.ferida || (w.tipo === 'casar' && e.sim) || (w.tipo === 'filho' && e.sim)) escrever(v, { texto, relevancia: 'biografia', tema: l.tipo === 'par' ? 'amor' : l.tipo === 'amigo' ? 'amizade' : 'familia', pessoas: [p.id], chave: `laco44_${w.id}` });
  }
  l.vontades.push(w);
  if (l.vontades.length > 12) l.vontades.splice(0, l.vontades.length - 12);
  l.vontade = undefined;
  return texto;
}

export function gestoNaData44(v: Vida, pessoaId: string, id: string, gesto: string, simulado = false): string {
  const p = v.pessoas[pessoaId];
  const vin = v.vinculos[pessoaId];
  const l = v.vp44?.laco?.[pessoaId];
  const d = l?.datas.find(x => x.id === id);
  if (!p || !vin || !l || !d || d.feito) return 'Essa data já passou.';
  const g = gestosDaData44(v, p, d).find(x => x.id === gesto);
  const k = d.grande ? 1.6 : 1;
  let texto: string;
  if (!g) {
    // Esquecida: pesa mais nas datas do par e nas redondas.
    const peso = (l.tipo === 'par' ? 6 : 3) * k;
    vin.proximidade = mudar(vin.proximidade, -peso / 2);
    vin.tensao = mudar(vin.tensao, peso);
    texto = `${d.titulo}: passou em branco.${l.tipo === 'par' || d.grande ? ` ${p.nome} reparou.` : ''}`;
    d.feito = { gesto: 'esqueceu', texto, simulado: true };
    if (l.tipo === 'par' || d.grande) guardar(l, anoTemporada42(v), texto, true);
    return texto;
  }
  if (g.custo && !simulado) v.financas.conta -= g.custo;
  vin.proximidade = mudar(vin.proximidade, g.peso * k);
  if (g.peso >= 3) vin.tensao = mudar(vin.tensao, -3 * k);
  texto = `${d.titulo}: ${g.rotulo.charAt(0).toLowerCase() + g.rotulo.slice(1)}.`;
  d.feito = { gesto: g.id, texto, ...(simulado ? { simulado: true } : {}) };
  if (d.grande || g.peso >= 3) { guardar(l, anoTemporada42(v), texto); if (d.grande && !simulado) lembrarCom(v, p.id, texto, 'antigo', 2); }
  return texto;
}

/* ------------------------------------------------------------------ o ano que fecha */

/** Antes do ano contar: as datas sem gesto (quem mora junto ou está perto liga; senão passa em branco) e as vontades paradas. */
export function fecharAnoLaco44(v: Vida, ano: number): void {
  for (const l of Object.values(v.vp44?.laco ?? {})) {
    const p = v.pessoas[l.pessoaId];
    const vin = v.vinculos[l.pessoaId];
    if (!p || !vin || !p.vivo) continue;
    // Quem deixou de ter laço (o ex, o amigo que a vida afastou): o pedido some sem castigo, e as datas passam.
    if (!tipoDoLaco44(v, p)) { l.vontade = undefined; continue; }
    if (l.ano === ano) {
      for (const d of l.datas) {
        if (d.feito) continue;
        const ligaria = moraJunto(vin) || vin.proximidade >= 55;
        gestoNaData44(v, p.id, d.id, ligaria ? 'ligar' : '', true);
      }
    }
    const w = l.vontade;
    if (w && w.ano <= ano) {
      w.adiada = (w.adiada ?? 0) + 1;
      if (w.adiada >= 2) responderVontade44(v, p.id, '', true);
    }
  }
}

/* ------------------------------------------------------------------ como estamos, em palavras */

export function comoEstamos44(v: Vida, p: Pessoa, vin: Vinculo, l: Laco44): string[] {
  const out: string[] = [];
  const est = estadoDaRelacao(v, vin);
  out.push(vin.proximidade >= 75 ? `Vocês são muito próximos.` : vin.proximidade >= 50 ? 'Há carinho — e espaço para mais.' : vin.proximidade >= 25 ? 'A distância cresceu entre vocês.' : 'Quase estranhos, apesar de tudo.');
  out.push(vin.confianca >= 70 ? `${p.nome} confia em você.` : vin.confianca >= 40 ? 'A confiança existe, com reservas.' : `${p.nome} não conta mais com você como antes.`);
  if (est === 'esfriando') out.push('Este ano, esfriou.');
  else if (est === 'aproximando') out.push('Este ano, vocês se aproximaram.');
  if (vin.magoa && vin.magoa.ressentimento >= 20) out.push(vin.magoa.quem === 'eu' ? `Há uma mágoa ${dele(p)} com você: ${vin.magoa.motivo}.` : `Você ainda guarda uma mágoa: ${vin.magoa.motivo}.`);
  const recusas = l.vontades.filter(w => w.feito && !w.feito.sim).length;
  const atendidas = l.vontades.filter(w => w.feito?.sim).length;
  if (atendidas + recusas >= 2) out.push(atendidas > recusas ? `Quando ${p.nome} pediu, você costuma estar lá.` : `Do que ${p.nome} pediu, quase nada você atendeu.`);
  return out;
}

/** O álbum: os marcos de peso da história e o que entrou por aqui; as feridas abertas à parte. */
export function album44(v: Vida, vin: Vinculo, l: Laco44): { lembrancas: { ano: number; texto: string }[]; feridas: { ano: number; texto: string }[] } {
  const daHistoria = vin.historia.filter(m => (m.peso ?? 1) >= 2).map(m => ({ ano: Math.floor(m.t / 12), texto: m.texto, ferida: m.tipo === 'conflito' }));
  const todos = [...daHistoria, ...l.album];
  const visto = new Set<string>();
  const unicos = todos.filter(x => (visto.has(x.texto) ? false : (visto.add(x.texto), true))).sort((a, b) => a.ano - b.ano);
  const feridas = unicos.filter(x => x.ferida);
  if (vin.conflito && v.t - vin.conflito.t < 36) feridas.push({ ano: Math.floor(vin.conflito.t / 12), texto: `A briga sobre ${vin.conflito.assunto}, que não terminou.`, ferida: true });
  return { lembrancas: unicos.filter(x => !x.ferida).slice(-12).map(({ ano, texto }) => ({ ano, texto })), feridas: feridas.slice(-6).map(({ ano, texto }) => ({ ano, texto })) };
}

export const NOME_FASE_LACO44: Record<string, string> = {
  conhecer: 'Conhecer', namoro: 'Namoro', noivado: 'Noivado', morar: 'Morar junto', casamento: 'Casamento', rotina: 'Rotina', crise: 'Crise', reconciliacao: 'Reconciliação',
  rompidos: 'Rompidos', casa: 'Na mesma casa', cada: 'Cada um na sua casa', longe: 'De longe', cuidado: 'O cuidado', reaproximacao: 'Reaproximação', brigados: 'Em atrito', dia: 'De todo dia', anos: 'De anos'
};

/** O que pede atenção (para o hub de Pessoas): vontades sem resposta e datas do mês que vem. */
export function pendentesDoLaco44(v: Vida): { p: Pessoa; texto: string }[] {
  const out: { p: Pessoa; texto: string }[] = [];
  const ano = anoTemporada42(v);
  for (const l of Object.values(v.vp44?.laco ?? {})) {
    const p = v.pessoas[l.pessoaId];
    if (!p?.vivo || l.ano !== ano) continue;
    if (l.vontade && !l.vontade.feito) out.push({ p, texto: `${p.nome} quer: ${l.vontade.titulo.toLowerCase()}` });
    for (const d of l.datas) if (!d.feito && (d.grande || l.tipo === 'par')) out.push({ p, texto: d.titulo });
  }
  return out;
}
