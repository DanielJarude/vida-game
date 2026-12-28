/**
 * Situações disparadas pelo estado da vida.
 *
 * Nada aqui é sorteado do nada: um pedido de namoro só existe se há alguém
 * com quem se está saindo há meses; a pergunta sobre o nome do bebê só
 * existe porque um bebê nasceu.
 */

import { ondeDaRotina } from '../sistemas/rotinasSociais';
import { casamentoImpedidoHoje, regrasDaVida } from '../mundo/regras';
import { CORPO57 } from '../sistemas/ganchos57';
import { opcoesDoAborto15 } from '../v15/saude/aborto15';
import { marcoAfetivo } from '../sistemas/convivio';
import { perfilDaVida } from '../mundo/vida';
import { capitalizar } from '../texto';
import { educacaoDaVida, paisDaVida } from '../mundo/vida';
import { redeDeSaude } from '../sistemas/saude';
import { encerrarMatricula129 } from '../sistemas/estudos129';
import { cotidiano, previdencia, registroCivil } from './local';
import { dinheiro as moeda } from '../texto';
import { disponivel as guardado } from '../sistemas/dinheiro';
import { cabeFesta as cabeFestaDe, cabeLuxo, casar as casarCom, faltaDaFesta, PRAZO_DA_FESTA } from '../sistemas/casamento';
import type { Conteudo, Ctx } from './base';
import type { Pessoa, Vida } from '../tipos';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { nomeOcupacao } from '../sistemas/trabalho';

/**
 * REWORK 10.6 · EVT-09: a carreira que a pessoa já tem quando o médio acaba (o atleta profissional, a base de um clube, o
 * emprego de verdade, a arte que paga) — com as palavras do evento. Aprendiz, estágio e bico não são carreira: quem só
 * tem isso continua recebendo a pergunta de quem está começando.
 */
export function carreiraNoFimDoMedio(v: Vida): { agora: string; a: string; pergunta: string; priorizar: string; formacao: string; renda: boolean } | undefined {
  const es = v.caminhos.esporte;
  if (es?.fase === 'profissional') return { agora: 'você já é atleta profissional', a: 'ao esporte', pergunta: 'Treino de manhã e de tarde, jogo no fim de semana: o que fazer com os estudos?', priorizar: 'Priorizar a carreira no esporte', formacao: 'Uma formação ligada ao esporte (educação física, gestão esportiva)', renda: true };
  if (es?.fase === 'base') return { agora: 'você treina na base de um clube', a: 'à base, ao sonho do esporte', pergunta: 'Os colegas falam de faculdade e emprego; a base pede tudo. O que fazer com os estudos?', priorizar: 'Seguir com tudo na base', formacao: 'Uma formação ligada ao esporte (educação física, gestão esportiva)', renda: false };
  const e = v.trabalho.atual;
  const oc = e ? ocupacaoOuNula(e.ocupacaoId) : undefined;
  if (!e || !oc || ['aprendiz', 'estagio'].includes(e.contrato) || e.carga === 'parcial' || e.contrato === 'informal') return undefined;
  const nome = nomeOcupacao(v, oc);
  return { agora: `você já trabalha como ${nome}`, a: `ao trabalho de ${nome}`, pergunta: 'O que fazer com os estudos, junto com o trabalho?', priorizar: `Seguir no trabalho de ${nome}`, formacao: `Um curso na área (técnico ou superior), que some ao trabalho de ${nome}`, renda: true };
}
import * as P from './papeis';
import { iniciarPausa, podeReduzir } from '../sistemas/pausa';
import { dinheiro, envolvimento, estresse, fato, feliz, prox, tensao, custa, local } from './efeitos';
import { idade, idadePessoa, temFato } from '../nucleo';
import { deslocamento } from '../sistemas/transporte';
import { desfazerNoivado, estaNoivo, ficarNoivos, iniciarCaso, mudarEstagio, terminar } from '../sistemas/romance';
import { morarJuntos } from '../sistemas/moradia';
import { registrarGemeos70, registrarNascimento } from '../sistemas/familia';
import { emOrdem70, gemeoDe70, minutos70, quaisSao70 } from '../sistemas/gemeos70base';
import { flex } from '../texto';
import { fazerEnem, largarEscola, podeFazerEnem, temEscolaridade } from '../sistemas/escola';
import { aposentar, podeAposentar } from '../sistemas/trabalho';
import { criarRng } from '../rng';
import { sortearNome } from '../dados/nomes';
import { anoDe } from '../tempo';
import { descricaoOrigem } from '../sistemas/social';
import { ROTINAS } from '../sistemas/rotinas';
import { economiaLocal, existeMunicipio, municipio, paisDaCidade } from '../dados/lugares';
import { curso } from '../dados/cursos';
import { apertoDeVerdade, condicaoEconomica, saldoMensal } from '../sistemas/dinheiro';
import { recursosDaFamilia } from '../sistemas/origem';
import { custoDoEstudo, regimeDaMatricula } from '../sistemas/custoDoEstudo';
import { moraComFamiliaDeOrigem } from '../sistemas/domicilio';
import { totalAplicado } from '../sistemas/investimentos';

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/** Nomes sugeridos para o bebê — estáveis para o mesmo bebê (não mudam ao recarregar). */
export const nomesParaBebe = (c: Ctx): string[] => nomesDoBebe(c, c.p.bebe);
/** VIDA 70: os dois bebês sem nome, na ordem em que nasceram (ou nada, quando é um só). */
function duplaSemNome70(c: Ctx): [Pessoa, Pessoa] | undefined {
  const b = c.p.bebe, o = b ? gemeoDe70(c.v, b) : undefined;
  return o && o.vivo && o.nome === '' ? emOrdem70(b, o) : undefined;
}
/** Os três pares de nomes para os gêmeos (nunca o mesmo nome dos dois lados). */
export function paresDeNomes70(v: Vida, [a, b]: [Pessoa, Pessoa]): [string, string][] {
  const xs = nomesDoBebe({ v }, a), ys = nomesDoBebe({ v }, b, xs);
  return [0, 1, 2].map(i => [xs[i] ?? 'Maria', ys[i] ?? (b.genero === 'feminino' ? 'Clara' : 'Davi')]);
}
function nomesDoBebe(c: { v: Vida }, b: Pessoa, fora: string[] = []): string[] {
  const r = criarRng(hash(b.id + c.v.id));
  const g = b.genero === 'feminino' ? 'feminino' : 'masculino';
  // Não sugerir o nome de alguém que já está na vida (nem o do próprio jogador).
  const usados = new Set([c.v.eu.nome, ...fora, ...Object.values(c.v.vinculos).filter(x => c.v.pessoas[x.pessoaId]?.vivo).map(x => c.v.pessoas[x.pessoaId].nome)]);
  // Os nomes do país onde o bebê nasce (e do grupo do sobrenome da família): no Japão, nomes japoneses.
  const natal = existeMunicipio(b.municipioId) ? municipio(b.municipioId) : undefined;
  const pais = natal ? paisDaCidade(natal.id) : paisDaVida(c.v);
  const nomes: string[] = [];
  // REWORK 4: a família de tradição de fora (a japonesa em São Paulo, a indiana em Londres) também pensa num nome
  // de lá — uma das três sugestões vem da tradição da família; as outras, do lugar onde o bebê nasce.
  const tradicao = b.tradicao && b.tradicao !== pais ? b.tradicao : undefined;
  if (tradicao) for (let k = 0; k < 20 && nomes.length < 1; k++) { const n = sortearNome(r, g, anoDe(b.tNasc), tradicao, undefined, b.sobrenome); if (!usados.has(n)) nomes.push(n); }
  for (let k = 0; k < 60 && nomes.length < 3; k++) {
    const n = sortearNome(r, g, anoDe(b.tNasc), pais, natal?.uf, b.sobrenome);
    if (!nomes.includes(n) && !usados.has(n)) nomes.push(n);
  }
  return nomes;
}

const nomeCurso = (c: Ctx) => curso(c.v.educacao.matricula!.cursoId).nome;

/** O que está apertando quem faz faculdade (ou nada). */
function motivoDeAperto(c: Ctx): 'dinheiro' | 'custos' | 'trabalho' | 'bebe' | 'notas' | null {
  const m = c.v.educacao.matricula;
  if (!m || m.trancado || c.v.t - m.tInicio < 10) return null;
  const nivel = curso(m.cursoId).nivel;
  if (nivel !== 'superior' && nivel !== 'tecnico') return null;
  const s = saldoMensal(c.v);
  // REWORK 4: o REGIME da matrícula decide o que pode apertar. Mensalidade só existe se o estudante paga uma
  // (`custoDoEstudo`); na pública gratuita, na bolsa e no crédito, o que aperta é o resto (passagem, comida, material).
  const ce = custoDoEstudo(c.v, m);
  // 12.7: o fluxo negativo do mês só aperta quem não tem de onde tirar (o milionário não fica sem a mensalidade no dia 3).
  if (s.renda - s.despesa < 0 && apertoDeVerdade(c.v, ce?.doEstudante ?? 0)) {
    if (ce && ce.doEstudante > 0) return 'dinheiro';
    if (ce && ce.regime !== 'paga' && m.modalidade === 'presencial' && !moraComFamiliaDeOrigem(c.v)) return 'custos';
  }
  if (P.filho(0, 0)(c.v).length > 0) return 'bebe';
  if (c.v.trabalho.atual?.carga === 'integral' && m.modalidade === 'presencial' && m.desempenho < 50) return 'trabalho';
  if (m.desempenho < 38) return 'notas';
  return null;
}

const mesesNoEstagio = (c: Ctx, papel: string) => c.v.t - (c.v.vinculos[c.p[papel].id].romance?.tEstagio ?? c.v.t);
const envolv = (c: Ctx, papel: string) => c.v.vinculos[c.p[papel].id].romance?.envolvimento ?? 0;

export const SISTEMICOS: Conteudo[] = [
  /* ============================================================= ROMANCE */
  {
    id: 'rom_alguem_especial', tipo: 'decisao', idade: [13, 90], tema: 'amor', prioritario: true, repetir: 0,
    papeis: { pessoa: P.interesse },
    quando: c => c.v.vinculos[c.p.pessoa.id].romance?.tEstagio === c.v.t,
    titulo: 'Alguém especial',
    texto: c => {
      const onde = descricaoOrigem(c.v, c.v.vinculos[c.p.pessoa.id]);
      const ja = P.parceiro(c.v)[0];
      // VIDA 58: a frase lê o estado da relação (antes, "Você namora" mesmo depois de 53 anos de casamento).
      const estagioJa = ja ? c.v.vinculos[ja.id]?.romance?.estagio : undefined;
      const comQuem = estagioJa === 'casamento' ? `Você é casad${c.g('o', 'a', 'e')} com` : estagioJa === 'morando_junto' ? 'Você mora com' : 'Você namora';
      return ja
        ? `${comQuem} ${ja.nome}. Mesmo assim, ${c.p.pessoa.nome}, que você conhece ${onde}, não sai da sua cabeça há semanas.`
        : `${c.p.pessoa.nome}, que você conhece ${onde}, tem ocupado seus pensamentos mais do que deveria. Quando ${c.p.pessoa.genero === 'feminino' ? 'ela' : c.p.pessoa.genero === 'masculino' ? 'ele' : 'elu'} ri, você repara.`;
    },
    opcoes: [
      {
        id: 'chamar', texto: c => (c.idade < 18 ? `Chamar ${c.p.pessoa.nome} para sair depois da aula` : `Chamar ${c.p.pessoa.nome} para sair`),
        disponivel: c => (P.parceiro(c.v).length > 0 ? false : true),
        comportamento: { coragem: 1 },
        resolver: c => {
          if (!c.v.eu.atracao) c.v.eu.atracao = c.p.pessoa.genero === 'masculino' ? 'homens' : c.p.pessoa.genero === 'feminino' ? 'mulheres' : 'ambos';
          const vin = c.v.vinculos[c.p.pessoa.id];
          const topou = envolv(c, 'pessoa') + (c.r.next() - 0.5) * 30 >= 42;
          if (!topou) {
            vin.romance = undefined;
            return { texto: `${c.p.pessoa.nome} sorriu sem graça e disse que gostava de você "como amig${c.g('o', 'a', 'e')}".`, memoria: `Chamou ${c.p.pessoa.nome} para sair e levou um não educado.`, tom: 'ruim', efeito: () => feliz(c, -4) };
          }
          mudarEstagio(c.v, vin, 'saindo');
          return { texto: `${c.p.pessoa.nome} topou. ${c.idade < 18 ? 'Foram ao shopping e dividiram uma batata frita.' : 'O primeiro encontro terminou tarde.'}`, memoria: `Começou a sair com ${c.p.pessoa.nome}.`, tom: 'bom', efeito: () => feliz(c, 6), lembrar: ['pessoa', 'Começaram a sair.'] };
        }
      },
      {
        id: 'trair', texto: c => `Arriscar algo com ${c.p.pessoa.nome}, escondido`,
        // REWORK 11: caso escondido só entre adultos (antes, um namoro de 17 anos abria um caso aqui).
        disponivel: c => P.parceiro(c.v).length > 0 && c.idade >= 18 && idadePessoa(c.v, c.p.pessoa) >= 18,
        resolver: c => {
          // O caso começa escondido. Pode durar, acabar ou aparecer — o sistema de romance cuida.
          const atual = P.parceiro(c.v)[0];
          return { texto: `Aconteceu. ${atual.nome} não sabe.`, memoria: null, efeito: () => { iniciarCaso(c.v, c.p.pessoa, c.v.vinculos[c.p.pessoa.id]); estresse(c, 6); } };
        }
      },
      {
        id: 'afastar', texto: c => `Se afastar de ${c.p.pessoa.nome}`,
        disponivel: c => (P.parceiro(c.v).length > 0 ? true : false),
        comportamento: { familia: 1 },
        resolver: c => {
          c.v.vinculos[c.p.pessoa.id].romance = undefined;
          return { texto: `Você passou a evitar ficar a sós com ${c.p.pessoa.nome}. Deu trabalho. Passou.`, memoria: null, efeito: () => prox(c, 'pessoa', -12) };
        }
      },
      {
        id: 'guardar', texto: 'Guardar isso para si', resolver: c => {
          c.v.vinculos[c.p.pessoa.id].romance = undefined;
          return { texto: 'O que você sente ficou só com você. Com o tempo, passou.', memoria: null };
        }
      }
    ]
  },
  {
    id: 'rom_pedido_namoro', tipo: 'decisao', idade: [14, 90], tema: 'amor', prioritario: true, repetir: 1,
    papeis: { pessoa: P.saindoCom },
    quando: c => mesesNoEstagio(c, 'pessoa') >= 6 && envolv(c, 'pessoa') >= 55 && P.parceiro(c.v).length === 0,
    titulo: 'É sério?',
    texto: c => `Faz meses que você e ${c.p.pessoa.nome} saem juntos. Hoje, meio sem jeito, ${c.p.pessoa.genero === 'feminino' ? 'ela' : 'ele'} perguntou se vocês estão namorando.`,
    opcoes: [
      { id: 'sim', texto: 'Dizer que sim', resolver: c => ({ texto: `Agora é oficial. ${c.p.pessoa.nome} mudou o status no mesmo dia.`, memoria: `Começou a namorar ${c.p.pessoa.nome}.`, relevancia: 'marco', tom: 'bom', efeito: () => { mudarEstagio(c.v, c.v.vinculos[c.p.pessoa.id], 'namoro'); envolvimento(c, 'pessoa', 8); feliz(c, 8); }, lembrar: ['pessoa', 'Começaram a namorar.'] }) },
      { id: 'calma', texto: 'Pedir mais tempo', resolver: c => ({ texto: `${c.p.pessoa.nome} disse que entendia. Pareceu entender menos do que disse.`, memoria: null, efeito: () => envolvimento(c, 'pessoa', -10) }) },
      { id: 'terminar', texto: 'Admitir que não quer nada sério', comportamento: { independencia: 1 },
        resolver: c => ({ texto: `Vocês pararam de se ver. ${c.p.pessoa.nome} apagou as fotos.`, memoria: `Terminou com ${c.p.pessoa.nome} quando a coisa começou a ficar séria.`, efeito: () => { mudarEstagio(c.v, c.v.vinculos[c.p.pessoa.id], 'ex'); } }) }
    ]
  },
  {
    id: 'rom_morar_junto', tipo: 'decisao', idade: [19, 90], tema: 'amor', prioritario: true, repetir: 2,
    papeis: { pessoa: P.namorado },
    quando: c => mesesNoEstagio(c, 'pessoa') >= 18 && envolv(c, 'pessoa') >= 62 && idadePessoa(c.v, c.p.pessoa) >= 19 && !regrasDaVida(c.v).semMorarJunto,
    titulo: 'Uma casa só',
    texto: c => `${c.p.pessoa.nome} fez as contas no guardanapo: juntos, o aluguel pesa menos e o fim de semana dura mais. Quer morar com você.`,
    opcoes: [
      { id: 'sim', texto: 'Morar junto', comportamento: { familia: 1 },
        resolver: c => ({ texto: `A mudança coube numa tarde. A primeira noite foi num colchão no chão da casa nova.`, memoria: `Foi morar junto com ${c.p.pessoa.nome}.`, relevancia: 'marco', tom: 'bom', efeito: () => { mudarEstagio(c.v, c.v.vinculos[c.p.pessoa.id], 'morando_junto'); morarJuntos(c.v, c.p.pessoa); envolvimento(c, 'pessoa', 8); }, lembrar: ['pessoa', 'Foram morar juntos.'] }) },
      { id: 'ainda_nao', texto: 'Ainda não', comportamento: { independencia: 1 },
        resolver: c => ({ texto: `${c.p.pessoa.nome} guardou o guardanapo. Não tocou mais no assunto.`, memoria: null, efeito: () => envolvimento(c, 'pessoa', -8) }) }
    ]
  },
  {
    id: 'rom_pedido_casamento', tipo: 'decisao', idade: [20, 90], tema: 'amor', prioritario: true, repetir: 3,
    papeis: { pessoa: P.parceiro },
    quando: c => {
      const rom = c.v.vinculos[c.p.pessoa.id].romance!;
      return rom.estagio !== 'casamento' && !casamentoImpedidoHoje(c.v, c.v.eu.genero, c.p.pessoa.genero) && c.v.t - c.v.vinculos[c.p.pessoa.id].tInicio >= 30 && rom.envolvimento >= 70 && !estaNoivo(c.v, c.v.vinculos[c.p.pessoa.id]) && !(c.v.fatos[`pedido_adiado_${c.p.pessoa.id}`] !== undefined && c.v.t - c.v.fatos[`pedido_adiado_${c.p.pessoa.id}`] < 12);
    },
    titulo: 'O pedido',
    texto: c => `No meio de um jantar comum, ${c.p.pessoa.nome} ficou em silêncio, tirou uma caixinha do bolso e perguntou se você quer casar.`,
    opcoes: [
      { id: 'sim', texto: 'Sim', comportamento: { familia: 1 },
        resolver: c => ({ texto: 'Sim. O resto da noite foi ligação para a família.', memoria: `Ficou noiv${c.g('o', 'a', 'e')} de ${c.p.pessoa.nome}.`, relevancia: 'marco', tom: 'bom', efeito: () => { ficarNoivos(c.v, c.v.vinculos[c.p.pessoa.id]); envolvimento(c, 'pessoa', 10); feliz(c, 10); marcoAfetivo(c.v, c.p.pessoa, c.v.vinculos[c.p.pessoa.id], 'noivado'); } }) },
      { id: 'pensar', texto: 'Pedir um tempo para pensar', resolver: c => ({ texto: `${c.p.pessoa.nome} disse que espera. Guardou a caixinha na gaveta, não no lixo.`, memoria: null, efeito: () => { c.v.fatos[`pedido_adiado_${c.p.pessoa.id}`] = c.v.t; envolvimento(c, 'pessoa', -5); } }) },
      { id: 'nao_agora', texto: 'Dizer que ainda não é a hora', resolver: c => ({ texto: `${c.p.pessoa.nome} guardou a caixinha. A noite acabou cedo.`, memoria: `Recusou o pedido de casamento de ${c.p.pessoa.nome}.`, tom: 'ruim', efeito: () => { envolvimento(c, 'pessoa', -18); tensao(c, 'pessoa', 20); } }) }
    ]
  },
  {
    id: 'rom_casamento', tipo: 'decisao', idade: [18, 95], tema: 'amor', prioritario: true, prioridade: 5, repetir: 0,
    papeis: { pessoa: P.parceiro },
    // REWORK 11 · REL-16: quem está planejando o casamento (Pessoas) não é atropelado pela decisão rápida.
    // REWORK 12.3 · G1: o noivado não vira casamento sozinho. Quem adiou espera um ano inteiro antes de a pergunta voltar; e
    // a pergunta tem a porta de adiar e a de desfazer (antes, todas as opções casavam).
    quando: c => estaNoivo(c.v, c.v.vinculos[c.p.pessoa.id]) && !(c.v.vinculos[c.p.pessoa.id].romance?.noivado?.plano && c.v.t - (c.v.vinculos[c.p.pessoa.id].romance!.noivado!.plano!.t ?? c.v.t) < 12) && c.v.t - (c.v.fatos[`noivado_${c.p.pessoa.id}`] ?? c.v.t) >= 12
      && !(c.v.fatos[`casamento_adiado_${c.p.pessoa.id}`] !== undefined && c.v.t - c.v.fatos[`casamento_adiado_${c.p.pessoa.id}`] < 12),
    titulo: 'Como vai ser o casamento',
    // VIDA 55 · item 108: quem combinou um plano e não casou também é perguntado um ano depois (o plano ficava treze anos na gaveta).
    texto: c => c.v.vinculos[c.p.pessoa.id].romance?.noivado?.plano ? `O casamento está combinado há mais de um ano, e o dia não chega. ${c.p.pessoa.nome} perguntou se é para guardar o papel ou usar. Dá para casar como combinado (na ficha de ${c.p.pessoa.nome}, em Pessoas) ou resolver agora, de outro jeito.` : `A data está marcada. Falta decidir o tamanho da festa — e de onde vem o dinheiro. Você tem ${c.v.financas.conta > 0 ? `${moeda(c.v.financas.conta)} na conta` : 'pouco dinheiro na conta'}${totalAplicado(c.v) > 1000 ? ` e ${moeda(totalAplicado(c.v))} aplicados` : ''}.`,
    opcoes: [
      { id: 'cartorio', texto: c => `Só ${registroCivil(c.v)} e um almoço com os mais próximos`, comportamento: { disciplina: 1 },
        resolver: c => ({ texto: cotidiano(c.v).registroCivil ? `Assinaram n${registroCivil(c.v)} de manhã. O almoço foi na casa de um parente, com churrasco.` : `Assinaram n${registroCivil(c.v)} de manhã. O almoço foi na casa de um parente.`, memoria: `Casou-se com ${c.p.pessoa.nome} n${registroCivil(c.v)}, com almoço para os mais próximos.`, relevancia: 'marco', tom: 'bom', efeito: () => casar(c, 2500) }) },
      { id: 'festa', texto: 'Festa num salão, para uns cem convidados', disponivel: c => cabeFesta(c, 28000), resolver: c => ({ texto: 'Teve DJ, bolo de três andares e tio dançando até o fim.', memoria: `Casou-se com ${c.p.pessoa.nome} numa festa para cem convidados.`, relevancia: 'marco', tom: 'bom', efeito: () => casar(c, Math.round(28000 * economiaLocal(c.v.moradia.municipioId).custo)) }) },
      // REWORK 11 · REL-16: "parcelado" só quando falta dinheiro — e o texto diz o prazo da dívida que é criada (24 meses).
      { id: 'festao', texto: c => (faltaDaFesta(c.v, c.p.pessoa, 75000) > 0 ? `O casamento dos sonhos, parcelado em ${PRAZO_DA_FESTA} vezes` : 'O casamento dos sonhos: trezentos convidados'), comportamento: { impulsividade: 1 }, disponivel: c => cabeFesta(c, 75000),
        resolver: c => { const parc = faltaDaFesta(c.v, c.p.pessoa, 75000) > 0; return { texto: `${ondeDaRotina(c.v, 'igreja') === 'na igreja' ? 'Igreja cheia' : 'Salão cheio'}, trezentos convidados, fotos lindas${parc ? ` — e ${PRAZO_DA_FESTA} parcelas para pagar` : ''}.`, memoria: `Casou-se com ${c.p.pessoa.nome} numa festa de trezentos convidados.`, relevancia: 'marco', tom: 'bom', efeito: () => casar(c, Math.round(75000 * economiaLocal(c.v.moradia.municipioId).custo)) }; } },
      { id: 'luxo', texto: 'Uma festa de três dias, num lugar escolhido a dedo', comportamento: { impulsividade: 1 }, disponivel: c => cabeLuxo(c.v, c.p.pessoa, 400000),
        resolver: c => ({ texto: 'Três dias de festa, convidados vindos de longe, nada faltou — e nada ficou para pagar depois.', memoria: `Casou-se com ${c.p.pessoa.nome} numa festa de três dias.`, relevancia: 'marco', tom: 'bom', efeito: () => casar(c, Math.round(400000 * economiaLocal(c.v.moradia.municipioId).custo)) }) },
      { id: 'adiar', texto: 'Adiar: ainda não é a hora de casar', consequencia: c => `Continuam noivos. A conversa volta daqui a um ano${(c.v.fatos[`casamento_adiado_${c.p.pessoa.id}`] ?? -1) >= 0 ? ' — e adiar de novo pesa mais' : ''}.`,
        resolver: c => {
          const vezes = (c.v.fatos[`casamento_adiamentos_${c.p.pessoa.id}`] ?? 0) + 1;
          return { texto: vezes === 1 ? `${c.p.pessoa.nome} respirou fundo e disse que espera. O anel continua no dedo.` : `${c.p.pessoa.nome} aceitou esperar mais uma vez, mas perguntou, baixo, se você quer mesmo casar.`, memoria: null,
            efeito: () => { c.v.fatos[`casamento_adiado_${c.p.pessoa.id}`] = c.v.t; c.v.fatos[`casamento_adiamentos_${c.p.pessoa.id}`] = vezes; envolvimento(c, 'pessoa', vezes === 1 ? -4 : -10); if (vezes > 1) tensao(c, 'pessoa', 8); } };
        } },
      { id: 'desfazer', texto: 'Desfazer o noivado (continuar juntos, sem casar)', comportamento: { independencia: 1 }, consequencia: c => `O namoro continua — se ${c.p.pessoa.nome} aceitar a conversa. Dói.`,
        resolver: c => ({ texto: `${c.p.pessoa.nome} devolveu o anel em silêncio. Continuam juntos, por enquanto — mas alguma coisa mudou de lugar.`, memoria: `Desfez o noivado com ${c.p.pessoa.nome}.`, relevancia: 'biografia', tom: 'ruim',
          efeito: () => { desfazerNoivado(c.v, c.v.vinculos[c.p.pessoa.id]); delete c.v.fatos[`casamento_adiado_${c.p.pessoa.id}`]; c.v.fatos[`pedido_adiado_${c.p.pessoa.id}`] = c.v.t; envolvimento(c, 'pessoa', -15); tensao(c, 'pessoa', 18); } }) }
    ]
  },
  {
    id: 'rom_crise', tipo: 'decisao', idade: [16, 90], tema: 'amor', prioritario: true, repetir: 3,
    papeis: { pessoa: P.parceiro },
    quando: c => c.v.vinculos[c.p.pessoa.id].tensao >= 45 || envolv(c, 'pessoa') < 35,
    titulo: 'A conversa',
    texto: c => `As brigas com ${c.p.pessoa.nome} viraram rotina${c.v.financas.negativado ? ', quase sempre sobre dinheiro' : ''}. Hoje ${c.p.pessoa.genero === 'feminino' ? 'ela' : 'ele'} disse que não aguenta mais do jeito que está.`,
    opcoes: [
      { id: 'terapia', texto: 'Propor terapia de casal', disponivel: c => custa(c, local(c, 2400), 'Sem dinheiro para terapia de casal agora.'), comportamento: { empatia: 1, familia: 1 },
        resolver: c => ({ texto: 'Foram meses de sessões difíceis. Algumas coisas melhoraram.', memoria: `Fez terapia de casal com ${c.p.pessoa.nome}.`, efeito: () => { dinheiro(c, -local(c, 2400)); tensao(c, 'pessoa', -35); envolvimento(c, 'pessoa', 12); } }) },
      { id: 'ouvir', texto: 'Ouvir, sem se defender', comportamento: { empatia: 2 },
        resolver: c => ({ texto: `Você ouviu tudo. ${c.p.pessoa.nome} chorou, e depois vocês conversaram até de madrugada.`, memoria: null, efeito: () => { tensao(c, 'pessoa', -20); envolvimento(c, 'pessoa', 8); } }) },
      { id: 'rebater', texto: 'Rebater cada acusação', comportamento: { impulsividade: 1, empatia: -1 },
        resolver: c => ({ texto: 'A briga acabou com uma porta batida.', memoria: null, efeito: () => { tensao(c, 'pessoa', 20); envolvimento(c, 'pessoa', -10); } }) },
      { id: 'terminar', texto: 'Terminar', comportamento: { independencia: 1 },
        resolver: c => ({ texto: `Acabou. ${c.p.pessoa.nome} não tentou convencer ninguém do contrário.`, memoria: null, efeito: () => terminar(c.v, c.p.pessoa, c.v.vinculos[c.p.pessoa.id], 'jogador') }) }
    ]
  },

  /* ============================================================== FILHOS */
  {
    id: 'fam_nome_bebe', tipo: 'decisao', idade: [12, 70], tema: 'filhos', prioritario: true, prioridade: 10, biografica: true, repetir: 0,
    papeis: { bebe: P.bebeSemNome },
    titulo: c => { const d = duplaSemNome70(c); return d ? quaisSao70(...d).replace(/^./, x => x.toUpperCase()) : c.p.bebe.genero === 'feminino' ? 'Uma menina' : 'Um menino'; },
    texto: c => {
      const outro = P.parceiro(c.v)[0];
      const d = duplaSemNome70(c);
      if (d) {
        const [a, b] = d;
        return `${flex(a.genero, 'O primeiro', 'A primeira')} chorou alto. ${minutos70(b.minutos70 ?? 5).replace(/^./, x => x.toUpperCase())} depois, ${flex(b.genero, 'o segundo', 'a segunda')} respondeu.${a.identico70 ? ' A enfermeira amarrou uma fita num dos tornozelos, porque os rostos são iguais.' : ''}${outro ? ` Um bebê no colo de ${outro.nome}, outro no seu.` : ''} Como vão se chamar?`;
      }
      return `${c.p.bebe.genero === 'feminino' ? 'Ela' : 'Ele'} nasceu com ${c.r.int(46, 52)} centímetros e um choro que encheu o corredor da maternidade.${outro ? ` ${outro.nome} tem uma lista de nomes; você tem outra.` : ''} Como vai se chamar?`;
    },
    opcoes: [0, 1, 2].map(i => ({
      id: `nome${i}`,
      texto: (c: Ctx) => { const d = duplaSemNome70(c); return d ? paresDeNomes70(c.v, d)[i].join(' e ') : nomesParaBebe(c)[i] ?? 'Maria'; },
      resolver: (c: Ctx) => {
        // VIDA 70: uma decisão só para os dois nomes.
        const d = duplaSemNome70(c);
        if (d) {
          const [na, nb] = c.v.momento?.nomes73?.length === 2 ? c.v.momento.nomes73 : paresDeNomes70(c.v, d)[i];
          return { texto: `${na} e ${nb}.`, memoria: null, efeito: () => registrarGemeos70(c.v, d[0], d[1], na, nb) };
        }
        const nome = c.v.momento?.nomes73?.[0] ?? nomesParaBebe(c)[i] ?? 'Maria';
        return { texto: `${nome}.`, memoria: null, efeito: () => registrarNascimento(c.v, c.p.bebe, nome) };
      }
    }))
  },
  {
    id: 'fam_gravidez_surpresa', tipo: 'decisao', idade: [14, 50], tema: 'filhos', prioritario: true, prioridade: 6, repetir: 1,
    quando: c => c.v.processos.some(p => p.tipo === 'gestacao' && p.descoberta && !p.planejada && c.v.fatos[`gravidez_descoberta_${p.id}`] === c.v.t),
    titulo: 'Fora dos planos',
    texto: c => c.idade < 20
      ? `Você tem ${c.idade} anos e um teste de farmácia com dois tracinhos na mão${c.v.corpo.podeGestar ? '' : ' — de outra pessoa'}. Ninguém em casa sabe ainda.`
      : 'O teste deu positivo. As contas do mês, o espaço da casa, o trabalho — tudo mudou de tamanho numa tarde.',
    opcoes: [
      { id: 'contar', texto: c => (c.idade < 20 ? 'Contar para a família de uma vez' : 'Sentar e refazer os planos juntos'), comportamento: { coragem: 1, familia: 1 },
        resolver: c => ({ texto: c.idade < 20 ? 'Teve choro, sermão e silêncio. Depois, alguém começou a separar roupas de bebê que estavam guardadas.' : 'Vocês passaram a noite fazendo contas. De manhã, riram de nervoso.', memoria: c.idade < 20 ? 'Contou para a família da gravidez inesperada.' : null, efeito: () => { estresse(c, 8); for (const p of P.genitor(c.v)) { const vin = c.v.vinculos[p.id]; vin.tensao = Math.min(100, vin.tensao + 15); } } }) },
      { id: 'esconder', texto: 'Esconder enquanto der', comportamento: { impulsividade: 1 },
        resolver: c => ({ texto: 'Deu para esconder três meses. Quando a barriga apareceu, a conversa foi pior.', memoria: null, efeito: () => { estresse(c, 14); for (const p of P.genitor(c.v)) tensaoPessoa(c, p.id, 25); } }) },
      // VIDA 15: interromper, pela lei de onde se vive (`v15/saude/aborto15`).
      ...opcoesDoAborto15
    ]
  },
  {
    id: 'fam_filho_adolescente', tipo: 'decisao', idade: [30, 75], tema: 'filhos', repetir: 3,
    papeis: { filho: P.filhoEmCasa(13, 17) },
    titulo: c => `${c.p.filho.nome}, ${idadePessoa(c.v, c.p.filho)} anos`,
    texto: c => `${c.p.filho.nome} chegou em casa às três da manhã, sem avisar, com o celular desligado. Você passou a noite acordad${c.g('o', 'a', 'e')}.`,
    opcoes: [
      { id: 'castigo', texto: 'Castigo: sem celular e sem sair por um mês', comportamento: { disciplina: 1 },
        resolver: c => ({ texto: `${c.p.filho.nome} cumpriu o castigo em silêncio absoluto.`, memoria: null, efeito: () => { prox(c, 'filho', -5); tensao(c, 'filho', 15); fato(c, `fil_problema_${c.p.filho.id}`); } }) },
      { id: 'conversar', texto: 'Esperar a raiva passar e conversar', comportamento: { empatia: 1 },
        resolver: c => ({ texto: `No dia seguinte, ${c.p.filho.nome} contou que tinha brigado com ${c.p.filho.genero === 'feminino' ? 'a' : 'o'} melhor amig${c.p.filho.genero === 'feminino' ? 'a' : 'o'} e não queria voltar para casa.`, memoria: null, efeito: () => { prox(c, 'filho', 6); tensao(c, 'filho', -10); } }) },
      { id: 'gritar', texto: 'Gritar na porta', comportamento: { impulsividade: 1 },
        resolver: c => ({ texto: 'Os vizinhos ouviram. ${nome} bateu a porta do quarto.'.replace('${nome}', c.p.filho.nome), memoria: null, efeito: () => { prox(c, 'filho', -8); tensao(c, 'filho', 25); } }) }
    ]
  },
  {
    id: 'fam_filhos_escola', tipo: 'decisao', idade: [20, 70], tema: 'filhos',
    papeis: { filho: P.filhoEmCasa(2, 5) },
    quando: c => !temFato(c.v, 'filhos_escola_decidida'),
    titulo: 'Escola',
    texto: c => `${c.p.filho.nome} vai começar na escola. ${capitalizar(educacaoDaVida(c.v).etapas.publica.fundamental)} é de graça; a particular mais próxima custa perto de ${moeda(1300 * economiaLocal(c.v.moradia.municipioId).custo)} por mês, por filho.`,
    opcoes: [
      { id: 'publica', texto: 'Escola pública', resolver: c => ({ texto: `${c.p.filho.nome} foi para ${educacaoDaVida(c.v).etapas.publica.fundamental}.`, memoria: null, efeito: () => fato(c, 'filhos_escola_decidida') }) },
      { id: 'privada', texto: 'Escola particular', resolver: c => ({ texto: `${c.p.filho.nome} foi para uma escola particular.`, memoria: `Colocou ${c.p.filho.nome} numa escola particular.`, efeito: () => { fato(c, 'filhos_escola_decidida'); fato(c, 'filhos_escola_privada'); } }) }
    ]
  },

  /* ======================================================= ESCOLA E FUTURO */
  {
    id: 'esc_fim_do_medio', tipo: 'decisao', idade: [16, 20], tema: 'estudo', garantido: true, biografica: true,
    // REWORK 10.6 · EVT-09: só para quem ainda não tem uma carreira (quem tem recebe `esc_fim_do_medio_carreira`).
    quando: c => temFato(c.v, 'concluiu_medio') && c.v.fatos['concluiu_medio'] === c.v.t && !carreiraNoFimDoMedio(c.v),
    titulo: 'E agora?',
    texto: c => `${capitalizar(educacaoDaVida(c.v).medio.o)} acabou. ${P.genitor(c.v)[0] ? `${P.genitor(c.v)[0].nome} quer saber o que você vai fazer. ` : ''}Os colegas se dividem entre ${educacaoDaVida(c.v).nome}, emprego e não saber.`,
    opcoes: [
      { id: 'enem', texto: c => (educacaoDaVida(c.v).aberto ? 'Fazer a matrícula na universidade' : `Fazer ${educacaoDaVida(c.v).o} e tentar uma faculdade`), resolver: c => {
        const pode = podeFazerEnem(c.v).grau === 'permitido';
        return { texto: pode ? (educacaoDaVida(c.v).prova ? 'A inscrição foi feita. A prova é no fim do ano.' : 'As notas do último ano foram para a candidatura.') : 'Você se prepara para tentar uma faculdade.', memoria: null, efeito: () => { fato(c, 'plano_faculdade'); if (pode) fazerEnem(c.v, c.r); } };
      } },
      { id: 'cursinho', texto: 'Um ano de cursinho antes de tentar', resolver: c => ({ texto: 'Um ano de cursinho: manhã de aula, tarde de exercício.', memoria: `Decidiu passar um ano no cursinho antes de tentar ${educacaoDaVida(c.v).o}.`, efeito: () => { fato(c, 'plano_faculdade'); if (!c.v.rotinas.some(r => r.id === 'cursinho')) c.v.rotinas.push({ id: 'cursinho', tInicio: c.v.t }); } }) },
      { id: 'trabalhar', texto: 'Arrumar um emprego', resolver: c => ({ texto: 'Você começou a mandar currículo.', memoria: 'Terminou o médio decidid' + c.g('o', 'a', 'e') + ' a trabalhar.', efeito: () => fato(c, 'plano_trabalho') }) },
      { id: 'tecnico', texto: 'Fazer um curso técnico ou aprender um ofício', resolver: c => ({ texto: 'Você foi pesquisar os cursos técnicos e de qualificação da cidade.', memoria: null, efeito: () => fato(c, 'plano_tecnico') }) },
      { id: 'concurso', texto: 'Estudar para concurso', disponivel: c => (idade(c.v) >= 17 && perfilDaVida(c.v).trabalho.concurso ? true : false),
        resolver: c => ({ texto: 'Apostila na mesa da cozinha, videoaula no celular. O próximo edital é o alvo.', memoria: 'Terminou o médio decidid' + c.g('o', 'a', 'e') + ' a estudar para concurso.', efeito: () => { fato(c, 'plano_concurso'); if (!c.v.rotinas.some(r => r.id === 'estudar_concurso')) c.v.rotinas.push({ id: 'estudar_concurso', tInicio: c.v.t, nivel: 2 }); } }) }
    ]
  },
  {
    // REWORK 10.6 · EVT-09 — o fim do médio de quem JÁ tem uma carreira. Antes, o jogador profissional de futebol, com
    // salário alto, ouvia "Os colegas se dividem entre faculdade, emprego e não saber" e a opção "Arrumar um emprego". A
    // pergunta continua (o que fazer com os estudos?), mas a partir da vida que existe: priorizar a carreira, estudar de
    // um jeito que caiba nela, uma formação ligada ao que já se faz, cuidar do dinheiro, deixar para depois — e mudar de
    // rumo continua possível (ninguém é obrigado a seguir no que tem).
    id: 'esc_fim_do_medio_carreira', tipo: 'decisao', idade: [16, 22], tema: 'estudo', garantido: true, biografica: true,
    quando: c => temFato(c.v, 'concluiu_medio') && c.v.fatos['concluiu_medio'] === c.v.t && !!carreiraNoFimDoMedio(c.v),
    titulo: 'E os estudos, agora?',
    texto: c => {
      const k = carreiraNoFimDoMedio(c.v)!;
      return `${capitalizar(educacaoDaVida(c.v).medio.o)} acabou — e a vida já tem um rumo: ${k.agora}. ${P.genitor(c.v)[0] ? `${P.genitor(c.v)[0].nome} pergunta se você vai parar de estudar. ` : ''}${k.pergunta}`;
    },
    opcoes: [
      { id: 'carreira', texto: c => carreiraNoFimDoMedio(c.v)!.priorizar, resolver: c => ({ texto: 'A carreira fica em primeiro lugar. Os estudos esperam — a porta não fecha.', memoria: `Terminou o médio com a vida dedicada ${carreiraNoFimDoMedio(c.v)!.a}.`, efeito: () => fato(c, 'plano_carreira') }) },
      { id: 'faculdade', texto: c => (educacaoDaVida(c.v).aberto ? 'Fazer a matrícula numa faculdade que caiba na rotina (noite ou a distância)' : `Fazer ${educacaoDaVida(c.v).o} e tentar uma faculdade à noite ou a distância`), resolver: c => {
        const pode = podeFazerEnem(c.v).grau === 'permitido';
        return { texto: `${pode ? (educacaoDaVida(c.v).prova ? 'A inscrição foi feita. ' : 'As notas do último ano foram para a candidatura. ') : ''}O curso vai ter de caber nos horários que você já tem: noite ou a distância (Carreira · Estudos · Entrar na faculdade).`, memoria: null, efeito: () => { fato(c, 'plano_faculdade'); if (pode) fazerEnem(c.v, c.r); } };
      } },
      { id: 'formacao', texto: c => carreiraNoFimDoMedio(c.v)!.formacao, resolver: c => ({ texto: 'Você separou os cursos ligados ao que já faz. A matrícula é feita em Carreira · Estudos (curso livre, técnico ou faculdade), num horário que caiba na rotina — por enquanto, é um plano.', memoria: null, efeito: () => fato(c, 'plano_formacao_da_area') }) },
      { id: 'dinheiro', texto: 'Planejar o futuro do dinheiro (a carreira não dura para sempre)', disponivel: c => (carreiraNoFimDoMedio(c.v)!.renda ? true : false), resolver: c => ({ texto: 'Uma conversa sobre guardar parte do que entra e não gastar como se fosse durar sempre. A cabeça ficou mais leve.', memoria: 'Terminou o médio pensando no dinheiro de depois da carreira.', efeito: () => { fato(c, 'plano_financeiro'); estresse(c, -3); } }) },
      { id: 'outro', texto: 'Procurar outro trabalho, outro rumo', resolver: c => ({ texto: 'Você começou a olhar outras possibilidades: as vagas estão em Carreira · Trabalho.', memoria: null, efeito: () => fato(c, 'plano_trabalho') }) },
      { id: 'depois', texto: 'Decidir depois', resolver: () => ({ texto: 'Nada precisa ser decidido agora.', memoria: null }) }
    ]
  },
  {
    id: 'esc_largar', tipo: 'decisao', idade: [15, 17], tema: 'escola', repetir: 1, prioritario: true,
    quando: c => !!c.v.educacao.basica && c.v.educacao.basica.etapa !== 'fundamental1' && (c.v.educacao.basica.reprovacoes >= 2 || (['vulneravel', 'trabalhadora'].includes(c.v.origem.classe) && recursosDaFamilia(c.v).folga <= 1 && c.v.educacao.basica.desempenho < 42) || (!!c.v.trabalho.atual && c.v.trabalho.atual.carga === 'integral')),
    titulo: 'A escola ou o resto',
    texto: c => c.v.trabalho.atual
      ? 'O trabalho ocupa o dia; a escola, a noite. Você chega na aula dormindo, e a matéria não entra.'
      : c.v.educacao.basica!.reprovacoes >= 2
        ? 'Você é o mais velho da sala. Os professores já não esperam muito, e você também não.'.replace('o mais velho', c.g('o mais velho', 'a mais velha', 'e mais velhe'))
        : 'Em casa falta dinheiro, e um conhecido ofereceu trabalho o dia inteiro numa loja. Seria preciso largar a escola.',
    opcoes: [
      { id: 'ficar', texto: 'Continuar na escola', comportamento: { disciplina: 2 },
        resolver: c => ({ texto: 'Você continuou. Não ficou mais fácil, mas você continuou.', memoria: null, efeito: () => estresse(c, 5) }) },
      { id: 'largar', texto: 'Largar a escola', comportamento: { impulsividade: 1, independencia: 1 },
        resolver: c => ({ texto: 'Você parou de ir. A escola mandou uma carta; ninguém respondeu.', memoria: null, tom: 'ruim', efeito: () => largarEscola(c.v) }) }
    ]
  },

  {
    // A evasão é o grande filtro do ensino superior brasileiro. O mundo aperta;
    // quem decide se fica, tranca ou larga é o jogador.
    id: 'esc_faculdade_aperto', tipo: 'decisao', idade: [17, 85], tema: 'estudo', repetir: 2, prioritario: true,
    quando: c => !!motivoDeAperto(c),
    titulo: 'O curso pesa',
    texto: c => ({
      dinheiro: condicaoEconomica(c.v).iliquida
        ? `O patrimônio está quase todo em bens, e o dinheiro de mexer acabou: a mensalidade de ${nomeCurso(c)} vence dia 10, e pagar vai pedir vender ou reorganizar alguma coisa.`
        : `A mensalidade de ${nomeCurso(c)} vence todo dia 10, e o dinheiro do mês já acabou no dia 3.`,
      custos: `${regimeDaMatricula(c.v.educacao.matricula!) === 'gratuita' ? `${nomeCurso(c)} não cobra nada` : regimeDaMatricula(c.v.educacao.matricula!) === 'credito' ? `A mensalidade de ${nomeCurso(c)} vai para o crédito, para pagar depois` : `A bolsa cobre ${nomeCurso(c)} inteiro`} — mas o aluguel do quarto, a passagem, as cópias e o almoço não. O mês acabou antes.`,
      trabalho: `O expediente termina às seis; a aula começa às sete. ${deslocamento(c.v)?.modo === 'publico' ? 'Você dorme no ônibus e acorda na prova.' : 'Você janta no caminho e chega à prova com a cabeça no trabalho.'}`,
      bebe: 'O bebê acorda de duas em duas horas. O trabalho de grupo é para sexta.',
      notas: `As notas em ${nomeCurso(c)} desceram, e a coordenação mandou um e-mail sobre risco de reprovação.`
    })[motivoDeAperto(c)!],
    opcoes: [
      { id: 'ficar', texto: 'Seguir no curso, mesmo apertado', comportamento: { disciplina: 2 },
        resolver: c => ({ texto: 'Você seguiu. Sem folga, sem fim de semana, mas seguiu.', memoria: null, efeito: () => { estresse(c, 8); feliz(c, -2); } }) },
      { id: 'trancar', texto: 'Trancar e voltar quando der',
        resolver: c => ({ texto: 'Você trancou a matrícula. A instituição guarda a vaga por quatro anos.', memoria: `Trancou ${nomeCurso(c)}.`, relevancia: 'biografia', efeito: () => { const m = c.v.educacao.matricula!; m.trancado = true; m.tTrancou = c.v.t; estresse(c, -6); } }) },
      { id: 'largar', texto: 'Largar o curso de vez', comportamento: { impulsividade: 1 },
        resolver: c => ({ texto: 'Você cancelou a matrícula. O alívio veio antes do arrependimento.', memoria: `Largou ${nomeCurso(c)} no meio.`, relevancia: 'marco', tom: 'ruim', efeito: () => { encerrarMatricula129(c.v); estresse(c, -8); } }) }
    ]
  },

  /* ============================================================ TRABALHO */
  {
    id: 'trab_aposentar', tipo: 'decisao', idade: [60, 90], tema: 'trabalho', prioritario: true,
    // VIDA 59: a carta chega quando o requisito fecha, com ou sem emprego (antes, só para quem estava empregado: quem
    // vivia por conta ou estava parado nunca via a aposentadoria chegar).
    quando: c => podeAposentar(c.v).grau === 'permitido',
    titulo: c => `A carta ${previdencia(c.v).do}`,
    texto: c => `${previdencia(c.v).O} confirmou: você já pode se aposentar. Seguir trabalhando é possível — ${c.v.trabalho.atual ? 'o trabalho continua lá' : 'se houver trabalho'}.`,
    opcoes: [
      { id: 'aposentar', texto: 'Aposentar', consequencia: () => 'O benefício começa a cair todo mês; o emprego, se houver, acaba. A rotina de quem se aposenta abre em Semana.', resolver: c => ({ texto: c.v.trabalho.atual ? 'Na última sexta-feira, teve bolo na firma e discurso curto.' : 'Você levou os papéis, esperou a senha e saiu com o benefício concedido.', memoria: null, efeito: () => aposentar(c.v) }) },
      { id: 'seguir', texto: c => (c.v.trabalho.atual ? 'Continuar trabalhando mais um tempo' : 'Deixar o pedido para depois'), consequencia: () => 'Nada muda agora. A carta volta no ano que vem.', comportamento: { disciplina: 1 }, resolver: c => ({ texto: c.v.trabalho.atual ? 'Você pediu o benefício para depois. Segunda-feira, trabalho como sempre.' : 'Você guardou a carta na gaveta. O pedido fica para depois.', memoria: null }) }
    ]
  },

  /* ============================================================== FAMÍLIA */
  {
    id: 'fam_pais_idosos', tipo: 'decisao', idade: [30, 80], tema: 'familia', prioritario: true, repetir: 8,
    papeis: { pai: P.genitor },
    quando: c => idadePessoa(c.v, c.p.pai) >= 72 && c.p.pai.saude < 45 && !c.p.pai.parceiroId && !c.v.vinculos[c.p.pai.id].convivio.includes('casa'),
    titulo: c => `${c.p.pai.nome}`,
    texto: c => `${c.p.pai.nome} caiu em casa e passou a noite no chão até alguém chegar. O médico foi claro: não dá mais para morar sozinh${c.p.pai.genero === 'feminino' ? 'a' : 'o'}.`,
    opcoes: [
      { id: 'trazer', texto: 'Trazer para morar com você', disponivel: c => (c.v.moradia.tipo === 'pais' ? false : c.v.moradia.tipo === 'republica' || c.v.moradia.tipo === 'cedida' || c.v.moradia.padrao <= 2 ? 'Onde você mora não cabe mais ninguém.' : true), comportamento: { familia: 2, generosidade: 1 },
        resolver: c => ({ texto: `${c.p.pai.nome} veio com duas malas e uma caixa de fotografias.`, memoria: `Levou ${c.p.pai.nome} para morar junto na velhice.`, relevancia: 'marco', efeito: () => { const vin = c.v.vinculos[c.p.pai.id]; if (!vin.convivio.includes('casa')) vin.convivio.push('casa'); c.p.pai.municipioId = c.v.moradia.municipioId; prox(c, 'pai', 12); estresse(c, 10); for (const par of P.conjuge(c.v)) tensaoPessoa(c, par.id, 15); } }) },
      // Reduzir quando dá; parar quando não dá — e o texto diz qual dos dois. Farda e mandato não param assim.
      { id: 'parar', texto: c => (podeReduzir(c.v) === true ? 'Reduzir o trabalho e cuidar de perto' : c.v.trabalho.atual ? 'Parar de trabalhar e cuidar de perto' : 'Cuidar de perto'), comportamento: { familia: 2, empatia: 1 },
        disponivel: c => { const e = c.v.trabalho.atual; if (c.v.trabalho.pausa) return false; if (c.v.moradia.tipo === 'republica' || c.v.moradia.tipo === 'cedida' || c.v.moradia.padrao <= 1) return 'Onde você mora não cabe mais ninguém.'; if (e && (e.contrato === 'militar' || e.contrato === 'eletivo')) return e.contrato === 'militar' ? 'A farda não para para cuidar: só deixando a Força.' : 'Com mandato, não dá para parar.'; return true; },
        consequencia: c => (podeReduzir(c.v) === true ? 'A jornada diminui, e o salário junto.' : c.v.trabalho.atual ? 'O trabalho acaba: a renda também.' : undefined),
        resolver: c => ({ texto: `${c.p.pai.nome} veio morar com você. ${podeReduzir(c.v) === true ? 'O trabalho ficou menor para caber.' : c.v.trabalho.atual ? 'O trabalho ficou para trás.' : 'Os dias passaram a girar em torno do cuidado.'}`, memoria: `Levou ${c.p.pai.nome} para morar junto, para cuidar de perto.`, relevancia: 'marco', efeito: () => { const vin = c.v.vinculos[c.p.pai.id]; if (!vin.convivio.includes('casa')) vin.convivio.push('casa'); c.p.pai.municipioId = c.v.moradia.municipioId; prox(c, 'pai', 14); iniciarPausa(c.v, 'pais', podeReduzir(c.v) === true ? 'parcial' : 'total', c.p.pai.id); } }) },
      { id: 'cuidadora', texto: 'Pagar uma cuidadora', comportamento: { familia: 1 },
        resolver: c => ({ texto: 'Uma cuidadora passou a dormir lá. O custo entrou no orçamento de todo mês.', memoria: `Contratou uma cuidadora para ${c.p.pai.nome}.`, efeito: () => { fato(c, `paga_cuidadora_${c.p.pai.id}`); prox(c, 'pai', 4); } }) },
      { id: 'irmaos', texto: 'Dividir a responsabilidade com os irmãos', disponivel: c => (P.irmao(c.v).length > 0 ? true : 'Você não tem irmãos para dividir.'),
        resolver: c => ({ texto: 'Fizeram uma escala. Nem sempre ela foi cumprida.', memoria: null, efeito: () => { for (const i of P.irmao(c.v)) tensaoPessoa(c, i.id, 10); } }) },
      { id: 'asilo', texto: 'Procurar uma casa de repouso', comportamento: { familia: -1 },
        resolver: c => ({ texto: `${c.p.pai.nome} não disse nada no dia da mudança.`, memoria: `Levou ${c.p.pai.nome} para uma casa de repouso.`, efeito: () => { prox(c, 'pai', -10); fato(c, `casa_repouso_${c.p.pai.id}`); } }) }
    ]
  },

  /* ============================================================== SAÚDE */
  {
    id: 'sau_tratamento', tipo: 'decisao', idade: [12, 100], tema: 'saude', prioritario: true, repetir: 3,
    // Só o que já tem nome pede tratamento (o que ainda é sinal pede ir ao médico: `sistemas/saude`).
    quando: c => c.idade >= 18 && c.v.corpo.condicoes.some(x => x.cronica && !x.tratando && x.diagnosticada !== false) && !c.v.processos.some(p => p.tipo === 'tratamento'),
    titulo: 'O tratamento',
    texto: c => {
      const cond = c.v.corpo.condicoes.find(x => x.cronica && !x.tratando && x.diagnosticada !== false)!;
      const rede = redeDeSaude(c.v);
      const quem = `O ${cond.nome === 'câncer' ? 'oncologista' : 'médico do posto'} explicou: ${cond.nome} tem tratamento`;
      // Onde a saúde depende de seguro, a rede pública é para quem tem pouca renda; onde é universal, a fila anda.
      if (rede.sistema === 'seguro') return `${quem}. Sem plano, é do bolso — e caro: ${rede.o} só cobre quem tem pouca renda.`;
      return `${quem}, mas ${rede.pelo} há fila de ${rede.sistema === 'universal' ? 'algumas semanas' : 'meses'} para o especialista. Particular, é para já — e caro.`;
    },
    opcoes: [
      { id: 'sus', texto: c => (redeDeSaude(c.v).sistema === 'seguro' ? `Pedir a cobertura ${redeDeSaude(c.v).do}` : `Entrar na fila ${redeDeSaude(c.v).do}`),
        disponivel: c => (redeDeSaude(c.v).sistema !== 'seguro' || guardado(c.v) < custoParticular(c) ? true : `Com o dinheiro que há, ${redeDeSaude(c.v).o} não cobre: é para quem tem pouca renda.`),
        resolver: c => {
        const cond = c.v.corpo.condicoes.find(x => x.cronica && !x.tratando && x.diagnosticada !== false)!;
        const rede = redeDeSaude(c.v);
        // VIDA 57 · fase 11: a mesma espera que a tela diz em meses (e o dobro para quem o instituto não atende).
        const espera = CORPO57.fila?.(c.v, cond.id).meses ?? Math.round((cond.id === 'cancer' ? 4 : 10) * rede.fatorEspera);
        return { texto: 'Você saiu do posto com um papel de encaminhamento e uma estimativa vaga.', memoria: `Entrou na fila ${rede.do} para tratar ${cond.nome}.`, relevancia: 'cotidiano', efeito: () => c.v.processos.push({ tipo: 'tratamento', id: `trat${c.v.seq++}`, condicaoId: cond.id, tFim: c.v.t + espera, rede: 'sus' }) };
      } },
      { id: 'particular', texto: 'Pagar particular', disponivel: c => custa(c, 6000 * redeDeSaude(c.v).fatorParticular, 'Não há dinheiro para pagar particular.'),
        resolver: c => {
          const cond = c.v.corpo.condicoes.find(x => x.cronica && !x.tratando && x.diagnosticada !== false)!;
          const custo = custoParticular(c);
          return { texto: 'Consulta na mesma semana, exames no mesmo mês.', memoria: `Pagou do bolso o tratamento de ${cond.nome}.`, efeito: () => { cond.tratando = true; dinheiro(c, -custo); } };
        } },
      { id: 'depois', texto: 'Deixar para depois', comportamento: { impulsividade: 1 }, resolver: () => ({ texto: 'Você guardou o papel numa gaveta.', memoria: null }) }
    ]
  }
];

/** O tratamento particular da condição que espera: onde a saúde depende de seguro, sem plano, o preço de verdade. */
function custoParticular(c: Ctx): number {
  const cond = c.v.corpo.condicoes.find(x => x.cronica && !x.tratando && x.diagnosticada !== false);
  return (cond?.id === 'cancer' ? 45000 : 6000) * redeDeSaude(c.v).fatorParticular;
}

/** A festa cabe? (`sistemas/casamento`: o que faltar vira parcela, e a parcela precisa caber na renda do casal.) */
const cabeFesta = (c: Ctx, base: number) => cabeFestaDe(c.v, c.p.pessoa, base);
/** A cerimônia (`sistemas/casamento.casar`): estágio, casa, quem paga, a parcela só se faltar, a lua de mel possível. */
function casar(c: Ctx, custo: number): void {
  casarCom(c.v, c.p.pessoa, custo);
}

function tensaoPessoa(c: Ctx, id: string, n: number): void {
  const vin = c.v.vinculos[id];
  if (vin) vin.tensao = Math.min(100, vin.tensao + n);
}

void temEscolaridade; void ROTINAS;
