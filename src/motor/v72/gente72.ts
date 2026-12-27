/**
 * VIDA 72 · A RELAÇÃO COM AS PESSOAS. A ficha abre com o que a pessoa vive e com o que só cabe agora; as conversas têm
 * assunto, tom e resposta, e voltam anos depois; o laço existe com todo mundo; eles procuram você; e se entendem (ou não)
 * entre si. Os textos moram em `dados/`; a leitura deles, em `roteiro72`.
 *
 * O que não se repete: uma conversa, um momento ou uma visita só acontece uma vez com cada pessoa, e o que foi vivido há
 * pouco com alguém não aparece logo com outra pessoa (`rec`).
 * Estado: `v.pessoas72` (opcional). Guarda ids e índices, nunca o texto.
 */
import type { Pessoa, Vida, Vinculo } from '../tipos';
import { FUNDO_TODOS72 } from './dados/fundo72';
import { FUNDO_IRMAOS72, FUNDO_PAR72 } from './dados/fundoCasa72';
import { FUNDO_AMIGOS72, FUNDO_FILHOS72, FUNDO_PAIS72 } from './dados/fundoPerto72';
import { LONGOS_FILHOS72, LONGOS_IRMAOS72, LONGOS_PAR72, LONGOS_TODOS72 } from './dados/longos72';
import { clamp, hashMisturado, rngDe } from '../rng';
import { escrever, idade, idadePessoa, lembrarCom, parceiro, vinculosVivos } from '../nucleo';
import { flex, ge } from '../texto';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { montandoDesafio72, registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { mesmaCidade, moraJunto, papelDe } from '../sistemas/vinculos';
import { tem } from '../sistemas/jeito';
import { atraiGenero } from '../sistemas/romance';
import { livreParaRomance } from '../sistemas/estadoConjugal';
import { marcarPorque72, subirDeTrabalho72 } from '../sistemas/parentes72';
import { abrirNegocio72, garantirNpc19 } from '../v19/npcs/vidas19';
import { dupla70, gastar70, podePagar70, preco70 } from '../v70/efeitos70';
import { abertura72, cabe72, lerRoteiros72, ramoEm72, respostaDo72, texto72, type Fala72, type Ramo72, type Roteiro72, type Tom72 } from './roteiro72';
import { AVOS72 } from './dados/avos72';
import { PAIS72 } from './dados/pais72';
import { IRMAOS72, PRIMOS72 } from './dados/irmaos72';
import { AMIGOS72 } from './dados/amigos72';
import { EX72, PAR72, SOGROS72 } from './dados/par72';
import { FILHOS72, RIVAL72, TRABALHO72 } from './dados/filhos72';
import { TODOS72 } from './dados/todos72';
import { MOMENTOS72 } from './dados/momentos72';
import { VISITAS72 } from './dados/visitas72';
import { ENTRE72 } from './dados/entre72';
import { COSTUMES72, PES72, type Costume72, type Pe72, type Tipo72 } from './dados/laco72';

export interface Pessoas72 {
  /** As conversas que já houve com cada pessoa. */
  conv?: Record<string, string[]>;
  /** O que já se viu em outras vidas neste aparelho, do mais antigo ao mais novo: aqui, só depois do inédito. */
  antes?: string[];
  /** Os últimos textos vistos com qualquer pessoa (no máximo 200). */
  rec?: string[];
  /** A conversa aberta: o caminho escolhido; `fim` quando acabou e ainda está na tela. */
  ab?: { p: string; r: string; c: number[]; fim?: true; veio?: true };
  /** O que a pessoa guarda de você; `e`: quando voltou. */
  mem?: Record<string, { r: string; c: number[]; t: number; e?: number }[]>;
  /** O que você fez na vida dela; `d`: quando se soube no que deu; `n`: o que não deu certo. */
  fez?: Record<string, { r: string; k: number; t: number; d?: number; n?: true }[]>;
  vis?: { p: string; r: string; t: number }[];
  /** Quanto eles procuram você: 0 pouco, 1 na medida (ausente), 2 bastante. */
  ritmo?: 0 | 1 | 2;
  ent?: { r: string; a: string; b: string; t: number; k?: number; d?: number }[];
  cost?: Record<string, { c: string; t: number; l?: number }>;
  porque?: Record<string, { k: import('../sistemas/parentes72').Porque72; t: number }>;
  /** O que já se fez com cada pessoa neste ano: conversas e momentos. */
  ano?: { a: number; n: Record<string, [number, number]> };
}
const est = (v: Vida): Pessoas72 => (v.pessoas72 ??= {});
export const CONVERSAS_POR_ANO72 = 2;
export const MOMENTOS_POR_ANO72 = 2;

/* ------------------------------------------------------------------ os roteiros */

const GRUPOS: Record<string, Roteiro72[]> = {};
const PACOTES: [string, string][] = [['avo', AVOS72], ['pais', PAIS72 + FUNDO_PAIS72], ['irmao', IRMAOS72 + LONGOS_IRMAOS72 + FUNDO_IRMAOS72], ['primo', PRIMOS72], ['amigo', AMIGOS72 + FUNDO_AMIGOS72], ['par', PAR72 + LONGOS_PAR72 + FUNDO_PAR72], ['ex', EX72], ['sogro', SOGROS72], ['filho', FILHOS72 + LONGOS_FILHOS72 + FUNDO_FILHOS72], ['trab', TRABALHO72], ['rival', RIVAL72], ['todos', TODOS72 + LONGOS_TODOS72 + FUNDO_TODOS72], ['m', MOMENTOS72], ['v', VISITAS72]];
const POR_ID = new Map<string, Roteiro72>();
for (const [g, t] of PACOTES) { GRUPOS[g] = lerRoteiros72(g, t); for (const r of GRUPOS[g]) { if (POR_ID.has(r.id)) throw new Error(`roteiro repetido: ${r.id}`); POR_ID.set(r.id, r); } }
export const roteiro72 = (id: string): Roteiro72 | undefined => POR_ID.get(id);
export const todosOsRoteiros72 = (): Roteiro72[] => [...POR_ID.values()];

/** Que relação é esta, para as conversas e para o laço. */
export function tipo72(v: Vida, p: Pessoa, vin: Vinculo): Tipo72 | undefined {
  if (p.especie || !p.nome) return undefined;
  switch (papelDe(p, vin)) {
    case 'parceiro': case 'caso': case 'saindo': return 'par';
    case 'filho': return 'filho';
    case 'neto': case 'bisneto': return 'neto';
    case 'genitor': return 'pais';
    case 'irmao': return 'irmao';
    case 'avo': return 'avo';
    case 'sogro': case 'genro': return 'sogro';
    case 'parente': return 'parente';
    case 'ex': return 'ex';
    case 'rival': return 'rival';
    case 'colega': return 'colega';
    case 'amigo': case 'amigo_proximo': return vin.tInicio - v.eu.tNasc < 14 * 12 ? 'infancia' : 'amigo';
  }
  return undefined;
}
const GRUPO_DO_TIPO: Record<Tipo72, string[]> = {
  avo: ['avo'], pais: ['pais'], irmao: ['irmao'], neto: ['filho'], filho: ['filho'], parente: ['primo'], sogro: ['sogro'], infancia: ['amigo'], amigo: ['amigo'], colega: ['trab'], rival: ['rival'], ex: ['ex'], par: ['par']
};
const presente = (v: Vida, id: string): { p: Pessoa; vin: Vinculo } | undefined => {
  const p = v.pessoas[id], vin = v.vinculos[id];
  return p?.vivo && vin && !p.especie && p.nome ? { p, vin } : undefined;
};
const conta = (v: Vida, id: string): [number, number] => (v.pessoas72?.ano?.a === anoDe(v.t) ? v.pessoas72.ano.n[id] ?? [0, 0] : [0, 0]);
function contar(v: Vida, id: string, k: 0 | 1): void {
  const e = est(v), a = anoDe(v.t);
  if (e.ano?.a !== a) e.ano = { a, n: {} };
  const x = (e.ano.n[id] ??= [0, 0]); x[k]++;
}
const recente = (v: Vida, r: string): void => { const e = est(v); e.rec = [...(e.rec ?? []).filter(x => x !== r), r].slice(-200); };
/** A ordem do ano: primeiro o que nunca se viu; depois o desta vida com outra pessoa; por fim o de outras vidas, do mais antigo ao mais novo. */
function ordem(v: Vida, p: Pessoa, l: Roteiro72[], chave: string): Roteiro72[] {
  const rec = v.pessoas72?.rec ?? [], antes = new Map((v.pessoas72?.antes ?? []).map((id, k, a) => [id, 4 + k / a.length]));
  const peso = (r: Roteiro72) => {
    const k = rec.lastIndexOf(r.id);
    const doMomento = r.cond.filter(c => !/^!?(p|e|ano|dif|prox)[+-]/.test(c)).length;
    return hashMisturado(`${v.id}:${chave}:${p.id}:${anoDe(v.t)}:${r.id}`) + (r.grupo === 'todos' ? 0 : 0.35) + Math.min(0.5, doMomento * 0.2) - (k < 0 ? 0 : 2 + k / rec.length) - (antes.get(r.id) ?? 0);
  };
  return l.map(r => ({ r, w: peso(r) })).sort((a, b) => b.w - a.w || (a.r.id < b.r.id ? -1 : 1)).map(x => x.r);
}

/* ------------------------------------------------------------------ as conversas */

/** Todas as conversas que ainda não houve e que cabem com esta pessoa agora. */
export function conversasPossiveis72(v: Vida, id: string): Roteiro72[] {
  const x = presente(v, id); if (!x) return [];
  const { p, vin } = x, t = tipo72(v, p, vin);
  if (!t || idade(v) < 5 || idadePessoa(v, p) < 3) return [];
  const ja = v.pessoas72?.conv?.[id] ?? [];
  const l = [...GRUPO_DO_TIPO[t].flatMap(g => GRUPOS[g]), ...GRUPOS.todos];
  return l.filter(r => !ja.includes(r.id) && cabe72(v, p, vin, r));
}
export function assuntos72(v: Vida, id: string): Roteiro72[] {
  const p = v.pessoas[id];
  if (!p || impedeConversa72(v, id)) return [];
  return ordem(v, p, conversasPossiveis72(v, id), 'conv').slice(0, 3);
}
export function impedeConversa72(v: Vida, id: string): string | undefined {
  const x = presente(v, id);
  if (!x || v.morte) return 'Não dá para conversar agora.';
  if (x.vin.ruptura && !x.vin.reconciliacao) return `${x.p.nome} não quer falar com você. Primeiro, alguém precisa dar o primeiro passo.`;
  if (v.pessoas72?.ab && !v.pessoas72.ab.fim && v.pessoas72.ab.p !== id) return 'Você está no meio de outra conversa.';
  return conta(v, id)[0] >= CONVERSAS_POR_ANO72 ? 'Neste ano, vocês já conversaram com calma. No ano que vem tem mais assunto.' : undefined;
}

const TOM: Record<Tom72, [prox: number, conf: number, tensao: number]> = {
  ouvir: [2, 2, 0], abrir: [2, 3, 0], brincar: [2, 1, -2], franco: [0, 3, 1], apoiar: [3, 2, -2], limite: [-1, 2, 2], cobrar: [-2, 0, 6], desviar: [-2, -1, 0], perdoar: [2, 2, -10], agradecer: [2, 1, -2]
};
/** O que o tom faz com ESTA pessoa: o de pavio curto não perdoa cobrança; o tímido se abre com quem escuta. */
export function efeitoDoTom72(p: Pessoa, tom: Tom72): [number, number, number] {
  const [a, c, t] = TOM[tom];
  const af = p.temperamento.afabilidade;
  return [
    a + (tom === 'ouvir' && tem(p, 'timido') ? 1 : 0) + (tom === 'brincar' && p.temperamento.extroversao < -0.3 ? -1 : 0),
    c + (tom === 'franco' && tem(p, 'leal') ? 1 : 0) + (tom === 'abrir' && tem(p, 'reservado') ? -1 : 0),
    t + (tom === 'cobrar' && tem(p, 'temperamental') ? 4 : 0) + (tom === 'limite' && af < -0.2 ? 2 : 0) + (tom === 'franco' && tem(p, 'temperamental') ? 2 : 0)
  ];
}
function mexer(v: Vida, vin: Vinculo, d: [number, number, number]): void {
  vin.proximidade = clamp(vin.proximidade + d[0]); vin.confianca = clamp(vin.confianca + d[1]); vin.tensao = clamp(vin.tensao + d[2]); vin.tUltimoContato = v.t;
}
function guardar(v: Vida, p: Pessoa, vin: Vinculo, r: Roteiro72, c: number[], ramo: Ramo72): void {
  if (!ramo.guarda) return;
  const m = (est(v).mem ??= {}), l = (m[p.id] ??= []);
  l.push({ r: r.id, c: [...c], t: v.t });
  if (l.length > 16) l.splice(l.findIndex(x => x.e !== undefined) >= 0 ? l.findIndex(x => x.e !== undefined) : 0, 1);
  lembrarCom(v, p.id, texto72(v, p, vin, ramo.guarda), 'descoberta', 2);
}

/** O que já foi dito na conversa aberta, para a tela. */
export function falas72(v: Vida, ab: NonNullable<Pessoas72['ab']>): Fala72[] {
  const x = presente(v, ab.p), r = roteiro72(ab.r);
  if (!x || !r) return [];
  const out = abertura72(v, x.p, x.vin, r);
  for (let k = 1; k <= ab.c.length; k++) {
    const ramo = ramoEm72(r, ab.c.slice(0, k)); if (!ramo) break;
    out.push({ q: 'eu', t: texto72(v, x.p, x.vin, ramo.diz) }, ...respostaDo72(v, x.p, x.vin, r, ramo));
  }
  return out;
}
export function opcoes72(_v: Vida, ab: NonNullable<Pessoas72['ab']>): Ramo72[] {
  const r = roteiro72(ab.r); if (!r || ab.fim) return [];
  return ab.c.length ? ramoEm72(r, ab.c)?.filhos ?? [] : r.ramos;
}

/* ------------------------------------------------------------------ os momentos */

const SO_CONVERSA = new Set<Tipo72>(['rival', 'colega', 'ex']);
/** O que a pessoa vive agora e que dá para entrar: no máximo um de cada vez. */
export function momento72(v: Vida, id: string): Roteiro72 | undefined {
  const x = presente(v, id); if (!x || v.morte || v.justica?.prisao) return undefined;
  const { p, vin } = x, t = tipo72(v, p, vin);
  if (!t || SO_CONVERSA.has(t) || idade(v) < 10 || vin.ruptura && !vin.reconciliacao || conta(v, id)[1] >= MOMENTOS_POR_ANO72) return undefined;
  const ja = new Set((v.pessoas72?.fez?.[id] ?? []).map(f => f.r));
  const l = GRUPOS.m.filter(r => !ja.has(r.id) && (vin.proximidade >= 25 || vin.parentesco || r.id === 'm_amigosumiu') && cabe72(v, p, vin, r));
  return ordem(v, p, l, 'mom')[0];
}
export const custoDoRamo72 = (v: Vida, r: Ramo72): number => (r.custo ? preco70(v, r.custo) : 0);
/** Quem é orgulhoso, e não é tão próximo, não aceita dinheiro. */
export const recusaria72 = (p: Pessoa, vin: Vinculo): boolean => (tem(p, 'reservado') || tem(p, 'rancoroso')) && vin.proximidade < 55;

/** O que muda de verdade na vida da pessoa. Devolve falso quando não deu. */
function efeito(v: Vida, p: Pessoa, vin: Vinculo, ramo: Ramo72, valor: number): boolean {
  switch (ramo.efeito) {
    case 'paga': { const n = garantirNpc19(v, p); n.divida = 0; if (p.aperto?.tipo === 'dinheiro') p.aperto.resolvido ??= v.t; return true; }
    case 'mesada': { const n = garantirNpc19(v, p); n.reserva += valor; if (p.aperto?.tipo === 'dinheiro') p.aperto.resolvido ??= v.t; return true; }
    case 'emprego': { const ok = subirDeTrabalho72(v, p, 'media_baixa', 'm72') || subirDeTrabalho72(v, p, 'trabalhadora', 'm72'); if (ok) { marcarPorque72(v, p.id, 'indicado'); if (p.aperto?.tipo === 'desemprego') p.aperto.resolvido ??= v.t; } return ok; }
    case 'negocio': return abrirNegocio72(v, p, valor);
    case 'saude': p.saude = clamp(p.saude + 8); return true;
    case 'visita': mexer(v, vin, [3, 1, -2]); return true;
    case 'rompe': mexer(v, vin, [-4, -2, 6]); return true;
    case 'paz': vin.tensao = Math.round(vin.tensao / 3); if (vin.conflito && vin.conflito.gravidade < 3) vin.conflito = undefined; return true;
    default: return true;
  }
}
/** O que só dá resultado com o tempo (o curso). */
function efeitoDepois(v: Vida, p: Pessoa, ramo: Ramo72): boolean {
  if (ramo.efeito === 'curso') {
    if (p.vida && (p.vida.escolaridade === 'fundamental' || p.vida.escolaridade === 'medio')) p.vida.escolaridade = 'tecnico';
    const ok = subirDeTrabalho72(v, p, 'media', 'curso72') || subirDeTrabalho72(v, p, 'media_baixa', 'curso72');
    if (ok) marcarPorque72(v, p.id, 'ajuda');
    return ok;
  }
  return ramo.efeito === 'negocio' ? !!p.npc19?.negocio : true;
}

/* ------------------------------------------------------------------ eles vêm até você */

const EM_CASA = new Set(['v_opiniaodura', 'v_boanoticia', 'v_presenteestranho', 'v_jogo', 'v_crianca', 'v_criancaadote', 'v_historiafalta', 'v_conselhopedido', 'v_sonhovisita', 'v_torcida', 'v_coisaantiga']);
export const VISITAS_DO_RITMO72 = [1, 2, 3] as const;
export function visitas72(v: Vida): { p: Pessoa; vin: Vinculo; r: Roteiro72; t: number }[] {
  return (v.pessoas72?.vis ?? []).flatMap(x => { const g = presente(v, x.p), r = roteiro72(x.r); return g && r ? [{ ...g, r, t: x.t }] : []; });
}
function chamar(v: Vida): void {
  if (idade(v) < 5 || v.justica?.prisao || v.morte) return;
  const e = est(v), n = VISITAS_DO_RITMO72[e.ritmo ?? 1], r = rngDe(v.id, 'visitas72', v.t);
  const gente = vinculosVivos(v).filter(({ p, vin }) => {
    const t = tipo72(v, p, vin);
    return t && idadePessoa(v, p) >= 3 && !(vin.ruptura && !vin.reconciliacao) && (vin.proximidade >= 35 || !!vin.parentesco && vin.proximidade >= 20 || t === 'rival' || t === 'ex' && vin.proximidade >= 30);
  });
  e.vis = [];
  while (e.vis.length < n && gente.length) {
    const x = r.weighted(gente, g => 0.4 + g.vin.proximidade / 60 + Math.max(0, g.p.temperamento.extroversao) * 0.8)!;
    gente.splice(gente.indexOf(x), 1);
    const { p, vin } = x, ja = e.conv?.[p.id] ?? [], casa = moraJunto(vin);
    const vs = GRUPOS.v.filter(q => !ja.includes(q.id) && !(casa && !EM_CASA.has(q.id)) && cabe72(v, p, vin, q));
    const cs = conversasPossiveis72(v, p.id);
    const l = vs.length && (!cs.length || r.chance(0.55)) ? vs : cs;
    // O que já se viu há pouco com outra pessoa espera: melhor menos visita do que a mesma cena.
    const novo = ordem(v, p, l, 'vis').find(q => !(e.rec ?? []).slice(-45).includes(q.id));
    if (novo) { e.vis.push({ p: p.id, r: novo.id, t: v.t }); recente(v, novo.id); }
  }
}

/* ------------------------------------------------------------------ entre eles */

interface Lado { rotulo: string; detalhe: string; a: number; b: number; custo?: number; namoro?: boolean; hora: string; depois: string }
export interface Entre72 { id: string; titulo: string; papeis: [string, string]; cond: string[]; sit: string; lados: Lado[]; nada: string }
export const ENTRES72: Entre72[] = (() => {
  const out: Entre72[] = [];
  for (const l of ENTRE72.split('\n').map(x => x.trim()).filter(Boolean)) {
    if (l.startsWith('## ')) {
      const [id, titulo, c, sit] = l.slice(3).split(' | '), [pp, ...cond] = c.split(' ');
      out.push({ id, titulo, papeis: pp.split(':') as [string, string], cond, sit, lados: [], nada: '' });
    } else if (l.startsWith('1 ')) {
      const [rotulo, detalhe, ef, hora, depois] = l.slice(2).split(' | ');
      const m = /^a([+-]\d+) b([+-]\d+)(?: \$(\d+))?(?: @(namoro))?$/.exec(ef); if (!m || !depois) throw new Error(`entre72: ${l}`);
      out[out.length - 1].lados.push({ rotulo, detalhe, a: +m[1], b: +m[2], ...(m[3] ? { custo: +m[3] } : {}), ...(m[4] ? { namoro: true } : {}), hora, depois });
    } else if (l.startsWith('0 ')) out[out.length - 1].nada = l.slice(2);
    else throw new Error(`entre72: ${l}`);
  }
  return out;
})();
const DO_PAPEL: Record<string, string> = { parceiro: 'par', amigo_proximo: 'amigo', bisneto: 'neto' };
export function textoEntre72(v: Vida, a: Pessoa, b: Pessoa, t: string): string {
  return dupla70(t.replace(/\{a\}/g, a.nome).replace(/\{b\}/g, b.nome).replace(/\[([^\]|]*)\|([^\]]*)\]/g, (_, m: string, f: string) => flex(a.genero, m, f)).replace(/<([^>|]*)\|([^>]*)>/g, (_, m: string, f: string) => flex(ge(v), m, f)), a, b);
}
export function entreAberto72(v: Vida): { x: NonNullable<Pessoas72['ent']>[number]; e: Entre72; a: Pessoa; b: Pessoa }[] {
  return (v.pessoas72?.ent ?? []).filter(x => x.k === undefined && x.d === undefined).flatMap(x => { const e = ENTRES72.find(q => q.id === x.r), a = presente(v, x.a), b = presente(v, x.b); return e && a && b ? [{ x, e, a: a.p, b: b.p }] : []; });
}
/** O que houve entre os seus nos últimos anos, para a tela. */
export function entreFeitos72(v: Vida): { t: number; titulo: string; texto: string }[] {
  return (v.pessoas72?.ent ?? []).filter(x => x.d !== undefined || x.k !== undefined).slice(-4).reverse().flatMap(x => {
    const e = ENTRES72.find(q => q.id === x.r), a = v.pessoas[x.a], b = v.pessoas[x.b]; if (!e || !a || !b) return [];
    const l = x.k === undefined ? undefined : e.lados[x.k];
    return [{ t: x.d ?? x.t, titulo: textoEntre72(v, a, b, e.titulo), texto: textoEntre72(v, a, b, !l ? e.nada : x.d !== undefined ? l.depois : l.hora) }];
  });
}
const atraem = (a: Pessoa, b: Pessoa): boolean => {
  const gosta = (x: Pessoa, y: Pessoa) => atraiGenero(x.atracao ?? (x.genero === 'masculino' ? 'mulheres' : 'homens'), y.genero);
  return gosta(a, b) && gosta(b, a);
};
function encontroEntreEles(v: Vida): void {
  const e = est(v), r = rngDe(v.id, 'entre72', v.t);
  if (idade(v) < 14 || v.justica?.prisao || v.morte || !r.chance(0.4)) return;
  const gente = vinculosVivos(v).filter(({ p, vin }) => tipo72(v, p, vin) && vin.proximidade >= 30 && (moraJunto(vin) || mesmaCidade(v, p))).map(g => ({ ...g, papel: DO_PAPEL[papelDe(g.p, g.vin)] ?? papelDe(g.p, g.vin) }));
  const op: { q: Entre72; a: Pessoa; b: Pessoa }[] = [];
  for (const q of ENTRES72) {
    if ((e.ent ?? []).some(x => x.r === q.id && v.t - x.t < 300)) continue;
    for (const a of gente) for (const b of gente) {
      if (a.p.id === b.p.id || a.papel !== q.papeis[0] || b.papel !== q.papeis[1] || a.papel === b.papel && a.p.id > b.p.id && q.id !== 'filhos') continue;
      const ia = idadePessoa(v, a.p), ib = idadePessoa(v, b.p);
      if (q.cond.includes('p-17') ? ib < 5 || ib > 17 || a.papel === 'filho' && (ia < 5 || ia > 17 || !moraJunto(a.vin)) : ia < 16 || ib < 16 && q.id !== 'avofilho' || q.id === 'avofilho' && (ib < 3 || ib > 12)) continue;
      if (q.cond.includes('livres') && !(ia >= 18 && ib >= 18 && Math.abs(ia - ib) <= 12 && livreParaRomance(v, a.p) && livreParaRomance(v, b.p) && atraem(a.p, b.p))) continue;
      if (q.id === 'paixmae' && a.p.parceiroId !== b.p.id || q.id === 'sogroxpai' && !parceiro(v)) continue;
      if (idade(v) < 18 && ['irmaos', 'sogroxpai', 'genroxpar', 'colegaxamigo', 'netoxfilho'].includes(q.id)) continue;
      op.push({ q, a: a.p, b: b.p });
    }
  }
  if (!op.length) return;
  const q = r.pick([...new Set(op.map(x => x.q))]), x = r.pick(op.filter(y => y.q === q));
  (e.ent ??= []).push({ r: q.id, a: x.a.id, b: x.b.id, t: v.t });
  if (e.ent.length > 14) e.ent.splice(0, e.ent.length - 14);
}

/* ------------------------------------------------------------------ o laço de todos */

export function pe72(v: Vida, vin: Vinculo): Pe72 {
  if (vin.ruptura && !vin.reconciliacao) return 'rompido';
  if (vin.tensao >= 45 || (vin.conflito?.gravidade ?? 0) >= 2) return 'tenso';
  if (vin.proximidade < 30) return 'longe';
  if (vin.proximidade < 52) return 'morno';
  return vin.proximidade >= 75 && vin.confianca >= 60 && v.t - vin.tInicio >= 60 ? 'raiz' : 'perto';
}
export interface Laco72 { tipo: Tipo72; pe: Pe72; titulo: string; texto: string; guardados: { t: number; texto: string; volta?: string }[]; costume?: { c: Costume72; desde: number; linha?: string }; opcoes: Costume72[] }
const cabeCostume = (v: Vida, p: Pessoa, vin: Vinculo, t: Tipo72, c: Costume72) => c.de.includes(t) && (!c.quando || c.quando({ v, p, vin, e: idade(v), ip: idadePessoa(v, p), perto: moraJunto(vin) || mesmaCidade(v, p), ano: anoDe(v.t) }));
export function lacoDeTodos72(v: Vida, id: string): Laco72 | undefined {
  const x = presente(v, id); if (!x) return undefined;
  const { p, vin } = x, t = tipo72(v, p, vin); if (!t || t === 'par') return undefined;
  const pe = pe72(v, vin), [titulo, texto] = PES72[t][pe], co = v.pessoas72?.cost?.[id], c = co && COSTUMES72.find(q => q.id === co.c);
  return {
    tipo: t, pe, titulo, texto: texto72(v, p, vin, texto), guardados: guardados72(v, id),
    ...(co && c ? { costume: { c, desde: co.t, ...(co.l !== undefined ? { linha: texto72(v, p, vin, c.anos[co.l]) } : {}) } } : {}),
    opcoes: pe === 'rompido' ? [] : COSTUMES72.filter(q => q.id !== co?.c && cabeCostume(v, p, vin, t, q)).sort((a, b) => hashMisturado(p.id + a.id) - hashMisturado(p.id + b.id)).slice(0, 3)
  };
}
export const MAX_COSTUMES72 = 5;
/** O que a pessoa guarda de você, do mais novo ao mais velho, e como voltou. */
export function guardados72(v: Vida, id: string): { t: number; texto: string; volta?: string }[] {
  const p = v.pessoas[id], vin = v.vinculos[id]; if (!p || !vin) return [];
  return [...(v.pessoas72?.mem?.[id] ?? [])].reverse().flatMap(m => {
    const ramo = ramoDaMemoria(m); if (!ramo?.guarda) return [];
    return [{ t: m.t, texto: texto72(v, p, vin, ramo.guarda), ...(m.e !== undefined && ramo.eco ? { volta: texto72(v, p, vin, ramo.eco) } : {}) }];
  });
}
const ramoDaMemoria = (m: { r: string; c: number[] }): Ramo72 | undefined => { const r = roteiro72(m.r); return r && ramoEm72(r, m.c); };
/** O que voltou neste ano, na boca ou no gesto da pessoa. */
export function eco72(v: Vida, id: string): string | undefined {
  const p = v.pessoas[id], vin = v.vinculos[id], m = (v.pessoas72?.mem?.[id] ?? []).find(x => x.e !== undefined && v.t - x.e < 12);
  const ramo = m && ramoDaMemoria(m);
  return p && vin && ramo?.eco ? texto72(v, p, vin, ramo.eco) : undefined;
}
/** No que deu o que você fez no ano passado. */
export function depois72(v: Vida, id: string): { titulo: string; texto: string }[] {
  const p = v.pessoas[id], vin = v.vinculos[id]; if (!p || !vin) return [];
  return (v.pessoas72?.fez?.[id] ?? []).filter(f => f.d !== undefined && !f.n && v.t - f.d < 12).flatMap(f => {
    const r = roteiro72(f.r), ramo = r?.ramos[f.k];
    return r && ramo?.depois ? [{ titulo: texto72(v, p, vin, ramo.diz), texto: texto72(v, p, vin, ramo.depois) }] : [];
  });
}

/* ------------------------------------------------------------------ as ações */

export type OpGente72 = { o: 'gente72' } & (
  | { a: 'conversar'; p: string; r: string } | { a: 'dizer'; k: number } | { a: 'sair' }
  | { a: 'fazer'; p: string; r: string; k: number } | { a: 'receber'; p: string }
  | { a: 'entre'; i: string; k: number } | { a: 'costume'; p: string; c?: string } | { a: 'ritmo'; n: 0 | 1 | 2 });

export function dispGente72(v: Vida, op: OpGente72): Veredito {
  const nao = (m: string) => bloqueio('incompativel', m);
  if (v.morte) return bloqueio('impossivel', 'A vida acabou.');
  const ab = v.pessoas72?.ab;
  switch (op.a) {
    case 'conversar': { const m = impedeConversa72(v, op.p); return m ? nao(m) : assuntos72(v, op.p).some(r => r.id === op.r) ? PERMITIDO : nao('Esse assunto já passou.'); }
    case 'dizer': return ab && !ab.fim && opcoes72(v, ab)[op.k] ? PERMITIDO : nao('A conversa já acabou.');
    case 'sair': return ab ? PERMITIDO : nao('Não há conversa aberta.');
    case 'fazer': {
      const r = momento72(v, op.p), ramo = r?.id === op.r ? r.ramos[op.k] : undefined;
      return ramo ? podePagar70(v, custoDoRamo72(v, ramo)) : nao('Esse momento já passou.');
    }
    case 'receber': return v.pessoas72?.vis?.some(x => x.p === op.p) && presente(v, op.p) ? (ab && !ab.fim ? nao('Você está no meio de outra conversa.') : PERMITIDO) : nao('Ninguém está esperando.');
    case 'entre': { const x = entreAberto72(v).find(q => q.e.id === op.i), l = x?.e.lados[op.k]; return l ? podePagar70(v, l.custo ? preco70(v, l.custo) : 0) : nao('Isso já se resolveu.'); }
    case 'costume': {
      if (!op.c) return v.pessoas72?.cost?.[op.p] ? PERMITIDO : nao('Vocês não têm um costume.');
      const x = presente(v, op.p), c = COSTUMES72.find(q => q.id === op.c), t = x && tipo72(v, x.p, x.vin);
      if (!x || !c || !t || !cabeCostume(v, x.p, x.vin, t, c)) return nao('Esse costume não cabe entre vocês agora.');
      if (pe72(v, x.vin) === 'tenso') return nao('Do jeito que estão as coisas, melhor uma conversa antes.');
      return !v.pessoas72?.cost?.[op.p] && Object.keys(v.pessoas72?.cost ?? {}).length >= MAX_COSTUMES72 ? nao(`Você já mantém ${MAX_COSTUMES72} costumes com outras pessoas. Não há semana que chegue.`) : PERMITIDO;
    }
    case 'ritmo': return (v.pessoas72?.ritmo ?? 1) === op.n ? nao('Já está assim.') : PERMITIDO;
  }
}

export function fazerGente72(v: Vida, op: OpGente72): string {
  const e = est(v);
  switch (op.a) {
    case 'conversar': case 'receber': {
      const { p, vin } = presente(v, op.p)!;
      const veio = op.a === 'receber', r = roteiro72(op.a === 'receber' ? e.vis!.find(x => x.p === op.p)!.r : op.r)!;
      if (veio) e.vis = e.vis!.filter(x => x.p !== op.p); else contar(v, p.id, 0);
      ((e.conv ??= {})[p.id] ??= []).push(r.id); recente(v, r.id);
      e.ab = { p: p.id, r: r.id, c: [], ...(veio ? { veio: true as const } : {}) };
      vin.tUltimoContato = v.t;
      return texto72(v, p, vin, r.sobre);
    }
    case 'dizer': {
      const ab = e.ab!, r = roteiro72(ab.r)!, x = presente(v, ab.p)!, ramo = opcoes72(v, ab)[op.k];
      const custo = custoDoRamo72(v, ramo);
      if (custo > 0) gastar70(v, `Para ${x.p.nome}`, custo);
      mexer(v, x.vin, efeitoDoTom72(x.p, ramo.tom)); efeito(v, x.p, x.vin, ramo, custo);
      e.ab = { ...ab, c: [...ab.c, op.k] };
      guardar(v, x.p, x.vin, r, e.ab.c, ramo);
      if (!ramo.filhos.length) { e.ab.fim = true; if (!['cobrar', 'desviar', 'limite'].includes(ramo.tom)) v.mente.felicidade = clamp(v.mente.felicidade + 1); }
      return respostaDo72(v, x.p, x.vin, r, ramo).map(f => f.t).join(' ') || 'A conversa parou aí.';
    }
    case 'sair': {
      const ab = e.ab!, x = presente(v, ab.p); e.ab = undefined;
      if (ab.fim || !x) return 'A conversa terminou.';
      mexer(v, x.vin, efeitoDoTom72(x.p, 'desviar'));
      return `Você mudou de assunto. ${x.p.nome} percebeu.`;
    }
    case 'fazer': {
      const { p, vin } = presente(v, op.p)!, r = roteiro72(op.r)!, ramo = r.ramos[op.k], valor = custoDoRamo72(v, ramo);
      contar(v, p.id, 1); recente(v, r.id);
      const reg = { r: r.id, k: op.k, t: v.t } as NonNullable<Pessoas72['fez']>[string][number];
      ((e.fez ??= {})[p.id] ??= []).push(reg);
      if (valor >= preco70(v, 1000) && recusaria72(p, vin)) {
        reg.n = true; reg.d = v.t; marcarPorque72(v, p.id, 'recusou'); mexer(v, vin, [0, 1, 2]);
        return `${p.nome} ouviu até o fim e devolveu o dinheiro. "Não. Eu prefiro me virar."`;
      }
      if (valor > 0) gastar70(v, `Para ${p.nome}`, valor);
      mexer(v, vin, efeitoDoTom72(p, ramo.tom));
      if (!efeito(v, p, vin, ramo, valor)) { reg.n = true; reg.d = v.t; return `Você tentou. Por enquanto, não apareceu nada melhor do que ${p.nome} já tem. ${flex(p.genero, 'Ele', 'Ela', 'Elu')} agradeceu assim mesmo.`; }
      guardar(v, p, vin, r, [op.k], ramo);
      return respostaDo72(v, p, vin, r, ramo).map(f => (f.q === 'pessoa' ? `"${f.t}"` : f.t)).join(' ') || texto72(v, p, vin, ramo.diz) + '.';
    }
    case 'entre': {
      const { x, e: q, a, b } = entreAberto72(v).find(y => y.e.id === op.i)!, l = q.lados[op.k];
      if (l.custo) gastar70(v, `Entre ${a.nome} e ${b.nome}`, preco70(v, l.custo));
      x.k = op.k;
      const lado = (id: string, n: number) => { const vin = v.vinculos[id]; vin.proximidade = clamp(vin.proximidade + n); vin.tensao = clamp(vin.tensao - n); vin.tUltimoContato = v.t; };
      lado(a.id, l.a); lado(b.id, l.b);
      return textoEntre72(v, a, b, l.hora);
    }
    case 'costume': {
      const { p, vin } = presente(v, op.p)!;
      if (!op.c) { delete e.cost![op.p]; return `Vocês deixaram o costume de lado. Não teve briga: só pararam.`; }
      const c = COSTUMES72.find(q => q.id === op.c)!, antes = !!e.cost?.[op.p];
      (e.cost ??= {})[op.p] = { c: c.id, t: v.t };
      if (!antes) mexer(v, vin, [2, 1, 0]);
      lembrarCom(v, p.id, `Um costume de vocês: ${c.nome.charAt(0).toLowerCase()}${c.nome.slice(1)}.`, 'ritual', 2);
      return `Combinado com ${p.nome}: ${c.nome.charAt(0).toLowerCase()}${c.nome.slice(1)}.`;
    }
    case 'ritmo': e.ritmo = op.n === 1 ? undefined : op.n; return ['Eles vão procurar você só quando for importante.', 'Eles procuram você na medida.', 'A sua porta vai bater mais.'][op.n];
  }
}

/* ------------------------------------------------------------------ o ano */

export function anoDeGente72(v: Vida): void {
  const e = est(v), r = rngDe(v.id, 'gente72', v.t);
  e.ab = undefined;
  // Quem se foi não ocupa mais o caderno.
  for (const m of [e.conv, e.mem, e.fez, e.cost, e.porque] as (Record<string, unknown> | undefined)[]) if (m) for (const id of Object.keys(m)) if (!presente(v, id)) delete m[id];
  if (v.morte) return;
  // Quem ficou esperando na porta.
  for (const x of e.vis ?? []) { const g = presente(v, x.p); if (g) { g.vin.tensao = clamp(g.vin.tensao + 2); g.vin.proximidade = clamp(g.vin.proximidade - 1); ((e.conv ??= {})[x.p] ??= []).push(x.r); } }
  // No que deu o que você fez.
  let ditos = 0;
  for (const [id, l] of Object.entries(e.fez ?? {})) {
    const { p, vin } = presente(v, id)!;
    for (const f of l) {
      if (f.d !== undefined || v.t - f.t < 12) continue;
      const ramo = roteiro72(f.r)?.ramos[f.k];
      f.d = v.t;
      if (!ramo || !efeitoDepois(v, p, ramo)) { f.n = true; continue; }
      if (ramo.depois && ditos++ < 2) escrever(v, { texto: texto72(v, p, vin, ramo.depois), relevancia: 'cotidiano', tema: 'familia', pessoas: [id] });
    }
  }
  // O que volta, anos depois: uma lembrança por pessoa, três no ano.
  let ecos = 0;
  for (const [id, l] of Object.entries(e.mem ?? {})) {
    if (ecos >= 3) break;
    const { p, vin } = presente(v, id)!;
    const m = l.find(x => x.e === undefined && v.t - x.t >= 24 && ecoCabe(v, p, vin, x));
    if (!m || !r.chance(0.35)) continue;
    m.e = v.t; ecos++; vin.confianca = clamp(vin.confianca + 1);
    if (ecos === 1) escrever(v, { texto: `${p.nome} não esqueceu. ${texto72(v, p, vin, ramoDaMemoria(m)!.eco!)}`, relevancia: 'cotidiano', tema: 'familia', tom: 'bom', pessoas: [id] });
  }
  // Os costumes seguram o laço; a distância e a briga os interrompem.
  for (const [id, co] of Object.entries(e.cost ?? {})) {
    const { p, vin } = presente(v, id)!, c = COSTUMES72.find(q => q.id === co.c), t = tipo72(v, p, vin);
    if (!c || !t || !cabeCostume(v, p, vin, t, c) || ['tenso', 'rompido'].includes(pe72(v, vin)) || v.justica?.prisao) {
      delete e.cost![id]; lembrarCom(v, id, `O costume de vocês parou: ${c ? c.nome.toLowerCase() : 'a vida mudou'}.`, 'distancia', 1); continue;
    }
    vin.proximidade = clamp(vin.proximidade + 2); vin.tUltimoContato = v.t;
    co.l = co.l === undefined ? Math.floor(hashMisturado(id + co.c) * c.anos.length) % c.anos.length : (co.l + 1) % c.anos.length;
  }
  // Entre eles: o resultado do que você escolheu (ou deixou passar).
  for (const x of e.ent ?? []) {
    if (x.d !== undefined || v.t - x.t < 12) continue;
    const q = ENTRES72.find(y => y.id === x.r), a = presente(v, x.a), b = presente(v, x.b);
    x.d = v.t; if (!q || !a || !b) continue;
    const l = x.k === undefined ? undefined : q.lados[x.k];
    if (l?.namoro && livreParaRomance(v, a.p) && livreParaRomance(v, b.p)) {
      a.p.parceiroId = b.p.id; b.p.parceiroId = a.p.id;
      garantirNpc19(v, a.p).uniao = { com: b.p.id, tipo: 'namoro', t: v.t }; garantirNpc19(v, b.p).uniao = { com: a.p.id, tipo: 'namoro', t: v.t };
    } else if (l?.namoro) { x.k = undefined; continue; }
    escrever(v, { texto: textoEntre72(v, a.p, b.p, l ? l.depois : q.nada), relevancia: 'cotidiano', tema: 'familia', pessoas: [x.a, x.b] });
  }
  encontroEntreEles(v);
  chamar(v);
}
/** O eco só volta quando os fatos que ele cita ainda existem. */
function ecoCabe(v: Vida, p: Pessoa, vin: Vinculo, m: { r: string; c: number[] }): boolean {
  const r = roteiro72(m.r), eco = ramoDaMemoria(m)?.eco;
  return !!r && !!eco && cabe72(v, p, vin, { ...r, cond: [], crus: [eco] });
}

registrarExtra38(['gente72'], dispGente72 as never, fazerGente72 as never);
registrarGanchoDoAno39(v => { if (!montandoDesafio72()) anoDeGente72(v); });
