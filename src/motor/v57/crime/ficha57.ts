/**
 * VIDA 57 · fase 17 · CRIME COM CONSEQUÊNCIA LONGA. Modelo: Travessia (a volta).
 *
 * O que já existia fica: os antecedentes e a prisão (`sistemas/justica`), a reabilitação pedida ao juiz depois dos anos
 * que a lei do país pede (`sistemas/tribunal`), o peso da ficha em cada contratação (`penaDeAntecedentes`) e o crime na
 * tela final (`v55/legado`). Aqui entra o que faltava para a volta ser jogada:
 *
 *   a ficha visível     o que consta, a pena de cada condenação com início e fim, e quando pode sair de circulação.
 *   a pena com número   a que se cumpre agora: quanto é, quando começou, quando termina, quanto falta (item 119).
 *   a condicional       depois da cela, um período vigiado (com tornozeleira, onde e quando ela existe): horário,
 *                       lugar proibido, sem viagem. Descumprir pode devolver à cela.
 *   os portões          o que a ficha fecha (o cargo público, o visto, a guarda, a vaga com carteira), com a data em
 *                       que reabre. A reabilitação reabre o cargo público (antes, não reabria nunca).
 *   quem dá uma chance  a comunidade de fé, o parente, a cooperativa: um emprego para quem tem ficha.
 *   a tela final        a ficha entra nas trajetórias da vida, mesmo de quem nunca fez carreira no crime.
 *
 * Estado: `v.crime57` (opcional).
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade, vinculosVivos } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { ocupacao } from '../../dados/ocupacoes';
import { paisDaVida } from '../../mundo/vida';
import { NOME_CATEGORIA, penaDeAntecedentes, prender } from '../../sistemas/justica';
import { perfilDaVida as perfilPenalDaVida } from '../../sistemas/tribunal';
import { contratar } from '../../sistemas/trabalho';
import { lancar } from '../../sistemas/extrato';
import type { TrajetoriaDaVida } from '../../sistemas/legado';
import { FICHA57 } from '../../sistemas/ganchos57';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { frequenta57 } from '../fe/fe57';
import type { OpCrime57 } from '../ops57';

export type CasoDaCondicional57 = 'festa' | 'bico' | 'gente';
export type Chance57 = 'comunidade' | 'parente' | 'cooperativa';
export interface Crime57 {
  /** A saída da prisão que já abriu a condicional (o instante). */
  saidaVista?: number;
  condicional?: { desde: number; ate: number; faltas: number; caso?: { tipo: CasoDaCondicional57; t: number }; vistos?: CasoDaCondicional57[] };
  /** As condicionais que já acabaram (cumpridas ou quebradas). */
  passadas?: { de: number; ate: number; como: 'cumprida' | 'quebrada' }[];
  chances?: { ano: number; quem: Chance57; deu: boolean }[];
}
const st = (v: Vida): Crime57 => (v.crime57 ??= {});
const mesAno = (t: number) => `${String((((t % 12) + 12) % 12) + 1).padStart(2, '0')}/${anoDe(t)}`;
const anosEMeses = (m: number) => { const a = Math.floor(m / 12), r = Math.round(m % 12); return [a ? `${a} ${a === 1 ? 'ano' : 'anos'}` : '', r ? `${r} ${r === 1 ? 'mês' : 'meses'}` : ''].filter(Boolean).join(' e ') || 'menos de um mês'; };

/* ------------------------------------------------------------------ a ficha */

const condenacoes = (v: Vida) => (v.justica?.antecedentes ?? []).filter(a => a.desfecho === 'prisao' || a.desfecho === 'alternativa');
/** A ficha pesa: há condenação que ainda não saiu de circulação. */
export const fichaAtiva57 = (v: Vida): boolean => condenacoes(v).some(a => a.reabilitado === undefined);
/** O fim da última pena (a saída, ou a data da condenação). */
function fimDaUltimaPena(v: Vida): number | undefined {
  const c = condenacoes(v).filter(a => a.reabilitado === undefined);
  return c.length ? Math.max(...c.map(a => a.t), v.justica?.tSaida ?? 0) : undefined;
}
/** O ano a partir do qual a reabilitação pode ser pedida (com a pena terminada), ou nada. */
export function anoDaReabilitacao57(v: Vida): number | undefined {
  const fim = fimDaUltimaPena(v);
  if (fim === undefined) return undefined;
  const base = v.justica?.prisao ? v.justica.prisao.tFim : v.justica?.alternativa ? v.justica.alternativa.tFim : fim;
  return anoDe(base + perfilPenalDaVida(v).reabilitacaoAnos * 12);
}
const DESFECHO: Record<string, string> = { socioeducativa: 'medida socioeducativa', alternativa: 'pena alternativa', prisao: 'prisão', absolvicao: 'absolvição', acordo: 'acordo, sem condenação' };
export interface LinhaDaFicha57 { ano: number; crime: string; desfecho: string; pena?: string; situacao: string; pesa: boolean }
/** O que consta, linha a linha: o crime, o desfecho, a pena e se ainda pesa (e até quando). */
export function fichaVisivel57(v: Vida): LinhaDaFicha57[] {
  const pode = anoDaReabilitacao57(v);
  return (v.justica?.antecedentes ?? []).map(a => {
    const condenou = a.desfecho === 'prisao' || a.desfecho === 'alternativa';
    const situacao = !condenou ? (a.desfecho === 'absolvicao' ? 'Não pesa: foi absolvição.' : a.desfecho === 'acordo' ? 'Consta, mas não pesa como condenação.' : 'Não pesa na vida adulta.')
      : a.reabilitado !== undefined ? `Saiu de circulação em ${anoDe(a.reabilitado)} (reabilitação).`
        : `Pesa. A reabilitação pode ser pedida a partir de ${pode}.`;
    return { ano: anoDe(a.t), crime: NOME_CATEGORIA[a.categoria] ?? String(a.categoria), desfecho: DESFECHO[a.desfecho] ?? a.desfecho, ...(a.anos ? { pena: `${a.anos} ${a.anos === 1 ? 'ano' : 'anos'}` } : {}), situacao, pesa: condenou && a.reabilitado === undefined };
  });
}

/* ------------------------------------------------------------------ a pena com número */

export interface Pena57 { tipo: 'prisao' | 'alternativa'; regime?: string; inicio: number; fim: number; total: number; cumpridos: number; faltam: number; remidos: number; texto: string }
/** A pena que se cumpre agora, em números: nunca "—" (item 119). */
export function penaEmNumeros57(v: Vida): Pena57 | undefined {
  const j = v.justica;
  if (j?.prisao) {
    const p = j.prisao;
    const total = Math.max(1, p.penaMeses ?? p.tFim - p.tInicio);
    const cumpridos = Math.max(0, v.t - p.tInicio), faltam = Math.max(0, p.tFim - v.t), remidos = p.remidos ?? 0;
    const regime = p.regime === 'fechado' ? 'regime fechado' : 'regime semiaberto';
    return { tipo: 'prisao', regime, inicio: p.tInicio, fim: p.tFim, total, cumpridos, faltam, remidos,
      texto: `Pena de ${anosEMeses(total)}, em ${regime}. Começou em ${mesAno(p.tInicio)} e, pela conta de hoje, termina em ${mesAno(p.tFim)}. Cumpridos: ${anosEMeses(cumpridos)}. Faltam: ${anosEMeses(faltam)}.${remidos ? ` Já descontados pelo trabalho e pelo estudo: ${anosEMeses(remidos)}.` : ''}` };
  }
  if (j?.alternativa) {
    const faltam = Math.max(0, j.alternativa.tFim - v.t);
    const ult = condenacoes(v).filter(a => a.desfecho === 'alternativa').sort((a, b) => b.t - a.t)[0];
    const inicio = ult?.t ?? v.t;
    return { tipo: 'alternativa', inicio, fim: j.alternativa.tFim, total: Math.max(1, j.alternativa.tFim - inicio), cumpridos: Math.max(0, v.t - inicio), faltam, remidos: 0,
      texto: `Pena alternativa (prestação de serviços) até ${mesAno(j.alternativa.tFim)}. Faltam: ${anosEMeses(faltam)}.` };
  }
  return undefined;
}

/* ------------------------------------------------------------------ a condicional */

/** A tornozeleira eletrônica existe no Brasil desde 2010 (Lei 12.258); fora, o jogo a usa de 2000 em diante. */
export const temTornozeleira57 = (v: Vida, ano = anoDe(v.t)): boolean => ano >= (paisDaVida(v) === 'BR' ? 2010 : 2000);
export const naCondicional57 = (v: Vida): boolean => !!v.crime57?.condicional && !v.justica?.prisao && v.t < v.crime57.condicional.ate;
export const nomeDaCondicional57 = (v: Vida) => (temTornozeleira57(v) ? 'a condicional com tornozeleira' : 'o livramento condicional');
/** A chance de ser pego ao descumprir: com a tornozeleira, quase sempre. */
export const chanceDeSerPego57 = (v: Vida): number => (temTornozeleira57(v) ? 0.6 : 0.3);
export const REGRAS_DA_CONDICIONAL57 = ['Em casa das 22h às 6h.', 'Apresentação mensal no fórum.', 'Sem sair da comarca: nenhuma viagem.', 'Longe de quem responde a processo.'];

export interface Saida57 { id: string; texto: string; efeito: string }
export function casoDaCondicional57(v: Vida): { tipo: CasoDaCondicional57; titulo: string; texto: string; saidas: Saida57[] } | undefined {
  const c = v.crime57?.condicional?.caso;
  if (!c || !naCondicional57(v)) return undefined;
  const pego = Math.round(chanceDeSerPego57(v) * 100);
  const risco = `${pego} em cada 100 vezes o fórum fica sabendo, e são seis meses de volta à cela`;
  if (c.tipo === 'festa') return { tipo: c.tipo, titulo: 'O aniversário fora do horário', texto: 'O aniversário de um amigo de infância é sábado à noite, do outro lado da cidade. Acaba depois das dez.', saidas: [
    { id: 'cumprir', texto: 'Ir cedo e voltar antes das dez', efeito: 'Cumpre a regra. Humor +1.' },
    { id: 'descumprir', texto: 'Ficar até o fim', efeito: `Humor +5. ${risco.charAt(0).toUpperCase()}${risco.slice(1)}.` }
  ] };
  if (c.tipo === 'bico') return { tipo: c.tipo, titulo: 'O serviço em outra cidade', texto: 'Apareceu um serviço de duas semanas numa cidade vizinha: paga bem, e é fora da comarca.', saidas: [
    { id: 'cumprir', texto: 'Recusar', efeito: 'Cumpre a regra. Fica sem o dinheiro.' },
    { id: 'descumprir', texto: 'Ir sem avisar', efeito: `${dinheiro(2400)} na conta. ${risco.charAt(0).toUpperCase()}${risco.slice(1)}.` }
  ] };
  return { tipo: c.tipo, titulo: 'A gente de antes', texto: 'Um conhecido de antes mandou recado: quer encontrar você, "só para conversar". Ele responde a processo.', saidas: [
    { id: 'cumprir', texto: 'Não responder', efeito: 'Cumpre a regra. Estresse +2.' },
    { id: 'descumprir', texto: 'Ir encontrar', efeito: `Humor +2. ${risco.charAt(0).toUpperCase()}${risco.slice(1)}.` }
  ] };
}

/* ------------------------------------------------------------------ os portões */

export interface PortaoDaFicha57 { o: string; estado: 'fechado' | 'pesa'; texto: string; ate?: string }
/** O que a ficha fecha ou dificulta agora, com a data em que cada coisa reabre. */
export function portoesDaFicha57(v: Vida): PortaoDaFicha57[] {
  const out: PortaoDaFicha57[] = [];
  const c = v.crime57?.condicional;
  if (naCondicional57(v) && c) out.push({ o: 'Viajar', estado: 'fechado', texto: 'Na condicional não se sai da comarca.', ate: mesAno(c.ate) });
  if (!fichaAtiva57(v)) return out;
  const pode = anoDaReabilitacao57(v);
  out.push({ o: 'Cargo público e carreira de farda', estado: 'fechado', texto: 'A investigação social pede ficha limpa.', ate: `a reabilitação, que pode ser pedida a partir de ${pode}` });
  const peso = Math.round(penaDeAntecedentes(v) * 100);
  const fim = fimDaUltimaPena(v) ?? v.t;
  if (peso > 0) out.push({ o: 'Vaga com carteira', estado: 'pesa', texto: `A entrevista pergunta, e a ficha tira ${peso} pontos da chance de cada contratação.`, ate: v.t - fim < 36 ? `pesa menos a partir de ${anoDe(fim + 36)}, e menos ainda a partir de ${anoDe(fim + 96)}` : v.t - fim < 96 ? `pesa menos ainda a partir de ${anoDe(fim + 96)}` : 'a reabilitação' });
  out.push({ o: 'Visto para viajar', estado: 'pesa', texto: 'O consulado vê a condenação: 25 pontos a menos na chance do visto.', ate: 'a reabilitação' });
  out.push({ o: 'Guarda dos filhos', estado: 'pesa', texto: 'O juiz da família lê a ficha: 15 pontos a menos na chance de ganhar a guarda.', ate: 'a reabilitação' });
  return out;
}

/* ------------------------------------------------------------------ quem dá uma chance */

export interface ChanceAberta57 { quem: Chance57; nome: string; ocupacaoId: string; chance: number; veredito: Veredito }
const PARENTES = ['pai', 'mae', 'irmao', 'filho', 'tio', 'avo', 'primo'];
export function chances57(v: Vida): ChanceAberta57[] {
  if (!fichaAtiva57(v) || v.justica?.prisao || v.trabalho.atual || idade(v) < 18) return [];
  const ano = anoDe(v.t);
  const ja = (q: Chance57) => v.crime57?.chances?.some(c => c.quem === q && c.ano === ano);
  const parente = vinculosVivos(v).filter(x => PARENTES.includes(x.vin.parentesco ?? '') && x.vin.proximidade >= 55 && !x.vin.ruptura && v.t - x.p.tNasc >= 25 * 12 && x.p.renda > 0).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0];
  const tentou = (q: Chance57): Veredito => (ja(q) ? bloqueio('requisito', 'Você já pediu este ano. No ano que vem dá para pedir de novo.') : PERMITIDO);
  return [
    { quem: 'comunidade', nome: 'A comunidade de fé', ocupacaoId: 'operador_producao', chance: 0.8, veredito: !frequenta57(v) || (v.fe57?.anos ?? 0) < 1 ? bloqueio('requisito', `Pede um ano de frequência na comunidade; você tem ${frequenta57(v) ? v.fe57?.anos ?? 0 : 0}.`) : tentou('comunidade') },
    { quem: 'parente', nome: parente ? `${parente.p.nome}, da família` : 'Alguém da família', ocupacaoId: 'ajudante_obras', chance: 0.9, veredito: !parente ? bloqueio('requisito', 'Pede um parente adulto, com trabalho e proximidade de 55 ou mais.') : tentou('parente') },
    { quem: 'cooperativa', nome: 'A cooperativa de reciclagem', ocupacaoId: 'catador', chance: 0.6, veredito: tentou('cooperativa') }
  ];
}

/* ------------------------------------------------------------------ as ações */

export function dispCrime57(v: Vida, op: OpCrime57): Veredito {
  if (op.acao === 'condicional') {
    const m = casoDaCondicional57(v);
    if (!m) return bloqueio('impossivel', 'Não há nada da condicional para decidir.');
    return m.saidas.some(s => s.id === op.saida) ? PERMITIDO : bloqueio('impossivel', 'Essa saída não existe.');
  }
  const c = chances57(v).find(q => q.quem === op.quem);
  if (!c) return bloqueio('impossivel', v.trabalho.atual ? 'Você já tem trabalho.' : 'Isto é para quem tem ficha e procura trabalho.');
  return c.veredito;
}

export function fazerCrime57(v: Vida, op: OpCrime57): string {
  const x = st(v);
  if (op.acao === 'chance') {
    const c = chances57(v).find(q => q.quem === op.quem)!;
    const r = rngDe(v.id, `crime57:chance:${op.quem}`, v.t);
    const deu = r.chance(c.chance);
    (x.chances ??= []).push({ ano: anoDe(v.t), quem: op.quem, deu });
    if (!deu) return op.quem === 'cooperativa' ? 'A cooperativa não tinha vaga este mês. Pediram para voltar no ano que vem.' : 'Desta vez não deu: a vaga que havia já tinha dono.';
    const oc = ocupacao(c.ocupacaoId);
    contratar(v, r, oc, 'indicacao');
    const quem = op.quem === 'comunidade' ? 'Alguém da comunidade falou por você na fábrica' : op.quem === 'parente' ? `${c.nome.replace(', da família', '')} pôs você para trabalhar junto` : 'A cooperativa abriu lugar para você';
    escrever(v, { texto: `${quem}: com a ficha que você tem, foi quem deu uma chance.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: true });
    return `${quem}. Ninguém perguntou dos antecedentes: já sabiam.`;
  }
  const cond = x.condicional!;
  const tipo = cond.caso!.tipo;
  delete cond.caso;
  if (op.saida === 'cumprir') {
    if (tipo === 'festa') v.mente.felicidade = clamp(v.mente.felicidade + 1);
    if (tipo === 'gente') v.mente.estresse = clamp(v.mente.estresse + 2);
    return tipo === 'festa' ? 'Às dez em ponto você estava em casa.' : tipo === 'bico' ? 'Você disse que não podia sair da cidade. O serviço foi para outro.' : 'Você não respondeu. O recado não voltou.';
  }
  if (tipo === 'festa') v.mente.felicidade = clamp(v.mente.felicidade + 5);
  if (tipo === 'bico') { v.financas.conta += 2400; lancar(v, 'Serviço em outra cidade', 'renda', 2400); }
  if (tipo === 'gente') v.mente.felicidade = clamp(v.mente.felicidade + 2);
  cond.faltas++;
  if (!rngDe(v.id, `crime57:pego:${tipo}`, v.t).chance(chanceDeSerPego57(v))) return 'Ninguém ficou sabendo. Desta vez.';
  (x.passadas ??= []).push({ de: anoDe(cond.desde), ate: anoDe(v.t), como: 'quebrada' });
  delete x.condicional;
  prender(v, v.t + 6, 'fechado', 'pena');
  escrever(v, { texto: `Descumpriu ${nomeDaCondicional57(v)} e voltou para a cela por seis meses.`, relevancia: 'marco', tema: 'escolha', tom: 'ruim', escolha: true });
  return `${temTornozeleira57(v) ? 'A tornozeleira registrou' : 'Alguém contou no fórum'}. Seis meses de volta à cela, até ${mesAno(v.t + 6)}.`;
}

/* ------------------------------------------------------------------ o ano */

const ORDEM: CasoDaCondicional57[] = ['festa', 'bico', 'gente'];
export function viradaDoCrime57(v: Vida): void {
  const j = v.justica;
  if (!j || v.morte) return;
  const x0 = v.crime57;
  // A saída da cela abre a condicional: um terço da pena, entre dois e quatro anos (a virada do ano pode vir até doze meses
  // depois da saída: com menos de dois anos, havia quem não vivesse condicional nenhuma).
  if (j.tSaida !== undefined && !j.prisao && x0?.saidaVista !== j.tSaida && condenacoes(v).some(a => a.desfecho === 'prisao')) {
    const x = st(v);
    const preso = Math.max(12, (condenacoes(v).filter(a => a.desfecho === 'prisao').sort((a, b) => b.t - a.t)[0]?.anos ?? 1) * 12);
    const dura = clamp(Math.round(preso / 3), 24, 48);
    x.saidaVista = j.tSaida;
    if (v.t < j.tSaida + dura) {
      x.condicional = { desde: j.tSaida, ate: j.tSaida + dura, faltas: 0 };
      escrever(v, { texto: `Saiu da cela para ${nomeDaCondicional57(v)}, até ${mesAno(j.tSaida + dura)}: em casa às dez, apresentação todo mês, nenhuma viagem.`, relevancia: 'biografia', tema: 'escolha', chave: `crime57:condicional:${j.tSaida}` });
    }
  }
  const x = v.crime57;
  const c = x?.condicional;
  if (!x || !c) return;
  if (j.prisao) { delete x.condicional; return; }
  if (v.t >= c.ate) {
    (x.passadas ??= []).push({ de: anoDe(c.desde), ate: anoDe(c.ate), como: 'cumprida' });
    delete x.condicional;
    escrever(v, { texto: `A condicional acabou${c.faltas ? '' : ', sem uma falta'}. ${temTornozeleira57(v) ? 'Tiraram a tornozeleira.' : 'Não há mais apresentação no fórum.'}`, relevancia: 'marco', tema: 'escolha', tom: 'bom' });
    return;
  }
  // Um caso por ano, sem repetir enquanto houver outro por ver. O que ficou sem resposta conta como regra cumprida.
  const vistos = (c.vistos ??= []);
  const falta = ORDEM.filter(t => !vistos.includes(t) && (t !== 'gente' || !!v.caminhos.envolvimento || condenacoes(v).length > 0));
  const tipo = falta[0] ?? ORDEM[vistos.length % ORDEM.length];
  c.caso = { tipo, t: v.t };
  vistos.push(tipo);
}

/* ------------------------------------------------------------------ a tela final */

/** A ficha entre as trajetórias da vida: quem foi condenado tem isso dito no fim, com ou sem carreira no crime. */
export function trajetoriaDaFicha57(v: Vida): TrajetoriaDaVida | undefined {
  const c = condenacoes(v);
  if (!c.length) return undefined;
  const presos = c.filter(a => a.desfecho === 'prisao');
  const anosPreso = presos.reduce((s, a) => s + (a.anos ?? 1), 0);
  const de = anoDe(Math.min(...c.map(a => a.t)));
  const reab = c.every(a => a.reabilitado !== undefined) ? anoDe(Math.max(...c.map(a => a.reabilitado!))) : undefined;
  const crimes = [...new Set(c.map(a => (NOME_CATEGORIA[a.categoria] ?? String(a.categoria)).toLowerCase()))];
  const marcas = [
    `${c.length} ${c.length === 1 ? 'condenação' : 'condenações'}: ${crimes.join(', ')}.`,
    ...(presos.length ? [`${anosPreso} ${anosPreso === 1 ? 'ano' : 'anos'} de pena de prisão.`] : []),
    ...(v.crime57?.passadas ?? []).map(p => (p.como === 'cumprida' ? `Cumpriu a condicional (${p.de} a ${p.ate}).` : `Quebrou a condicional em ${p.ate} e voltou para a cela.`)),
    ...(v.crime57?.chances?.some(q => q.deu) ? ['Recomeçou num emprego que alguém arrumou, sabendo da ficha.'] : []),
    ...(reab !== undefined ? [`Reabilitação criminal em ${reab}.`] : [])
  ];
  return {
    id: 'ficha57', area: 'crime', titulo: 'A ficha', de, ...(reab !== undefined ? { ate: reab } : {}), ativa: reab === undefined,
    periodo: reab !== undefined ? `${de}–${reab}` : `desde ${de}`,
    resumo: `Condenad${v.eu.genero === 'feminino' ? 'a' : 'o'} por ${crimes.join(' e ')}${presos.length ? `, com ${anosPreso} ${anosPreso === 1 ? 'ano' : 'anos'} de prisão` : ''}${reab !== undefined ? `; reabilitad${v.eu.genero === 'feminino' ? 'a' : 'o'} em ${reab}` : '; a ficha nunca saiu de circulação'}.`,
    realizacoes: marcas, reconhecimento: [], detalhe: [], peso: 2
  } as TrajetoriaDaVida;
}

FICHA57.ativa = fichaAtiva57;
FICHA57.reabre = v => anoDaReabilitacao57(v);
FICHA57.trajetoria = trajetoriaDaFicha57;
FICHA57.semViajarAte = v => (naCondicional57(v) ? v.crime57!.condicional!.ate : undefined);
registrarExtra38(['crime57'], dispCrime57 as never, fazerCrime57 as never);
registrarGanchoDoAno39(v => viradaDoCrime57(v));
