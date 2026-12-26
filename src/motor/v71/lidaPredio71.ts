/**
 * VIDA 71 · O PRÉDIO DOS OUTROS (`v.lida71.predio`): a portaria, a ronda e a limpeza de antes do dia.
 *
 *   dois chamados   ano sim, ano não, duas pessoas conhecidas precisam de você na mesma hora. Escolhe-se uma; a outra se vira
 *   três vezes      cada pessoa chama três vezes na vida; quem foi atendido duas ou mais acaba bem e dá notícia depois
 *   só com você     nos outros anos, uma coisa que se decide sozinho, sem ninguém para perguntar
 *   o rumo          o turno: de noite chamam uns, de dia chamam outros, e o corpo sente a diferença
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { lidaDePredio71 } from '../sistemas/portas71';
import type { Gente70 } from '../v70/dados/molde70';
import { gentil71 } from './inquerito71';
import { sortear71 } from './retrato71';
import { ctxLida71, dizLida71, falaLida71, sentirLida71, sitDaLida71, sortearSit71, type EfLida71 } from './lidaBase71';
import { CONHECIDOS71, SO_COM_VOCE71, type Chama71, type Conhecido71, type OfPredio71 } from './dados/predios71';

export interface Morador71 { id: string; t: number; cap: number; g: Gente70; laco: number; foi: number }
export interface LidaPredio71 {
  of: OfPredio71; desde: number; t: number; mun: string; n: number; turno: 'dia' | 'noite'; tTurno: number; c: Gente70; cConf: number; p: Gente70;
  gente: Morador71[]; /** Quem chama agora; `foi` é quem você atendeu. */ chama?: { ids: string[]; foi?: string; fim?: string; sem?: string }; sit?: { id: string; fim?: string };
  feitos: { id: string; t: number; g: Gente70; bom: boolean; voltou?: boolean }[]; ult: string[]; hist: { t: number; texto: string }[];
}
export type OpLidaPredio71 = { o: 'lida71'; de: 'predio' } & ({ acao: 'abrir' } | { acao: 'atender'; id: string; op: number } | { acao: 'sit'; op: number } | { acao: 'turno' });

const L = (v: Vida) => v.lida71?.predio;
export const conhecido71 = (id?: string): Conhecido71 | undefined => CONHECIDOS71.find(c => c.id === id);
export const falaPredio71 = (v: Vida, t: string, a?: Gente70): string => { const l = L(v)!; return falaLida71(v, t, { c: l.c, p: l.p, ...(a ? { a } : {}) }); };
export const dizPredio71 = (v: Vida, e: EfLida71, a?: Gente70): string => dizLida71(v, e, { c: L(v)!.c.nome, p: a?.nome });
export const sitPredio71 = (v: Vida) => sitDaLida71(SO_COM_VOCE71, L(v)?.sit?.id);
/** Os dois chamados desta vez, com quem chama. */
export function chamados71l(v: Vida): { m: Morador71; d: Conhecido71; k: Chama71 }[] {
  const l = L(v); return (l?.chama?.ids ?? []).flatMap(id => { const m = l!.gente.find(x => x.id === id), d = conhecido71(id), k = d?.caps[m?.cap ?? 0]; return m && d && k ? [{ m, d, k }] : []; });
}

const nota = (l: LidaPredio71, t: number, texto: string) => { l.hist = [{ t, texto }, ...l.hist].slice(0, 24); };
function efeito(v: Vida, e: EfLida71, rotulo: string, m?: Morador71): void { const l = L(v)!; sentirLida71(v, e, rotulo); l.cConf = clamp(l.cConf + (e.c ?? 0)); if (m) m.laco = clamp(m.laco + (e.p ?? 0)); }
function chegar(v: Vida): void {
  const l = L(v)!, r = rngDe(v.id, 'chega-lida71', v.t), c = ctxLida71(v), us = new Set([v.eu.nome, l.c.nome, l.p.nome, ...l.gente.map(m => m.g.nome)]);
  while (l.gente.length < 3) {
    const d = sortear71(v, 'predio', CONHECIDOS71.filter(x => x.of === l.of && (!x.desde || c.ano >= x.desde) && !l.gente.some(m => m.id === x.id)).map(x => ({ id: x.id, peso: x.turno === l.turno ? 4 : 1, regra: { espera: 26 } })), c, r);
    if (!d) return; const [, , i, gen] = conhecido71(d.id)!.quem; l.gente.push({ id: d.id, t: v.t, cap: 0, g: gentil71(v, r, i, us, gen), laco: 40, foi: 0 });
  }
}
function preparar(v: Vida): void {
  const l = L(v)!, r = rngDe(v.id, 'chama-lida71', v.t); chegar(v); l.chama = undefined; l.sit = undefined;
  const s = l.n % 2 === 1 || l.gente.length < 2 ? sortearSit71(v, l.of, SO_COM_VOCE71, ctxLida71(v, { noite: l.turno === 'noite' }), r) : undefined;
  if (s) { l.sit = { id: s.id }; return; }
  // Chamam os que esperam há mais tempo: ninguém some da história.
  const f = [...l.gente].sort((a, b) => a.cap - b.cap || a.t - b.t); if (f.length) l.chama = { ids: f.slice(0, 2).map(m => m.id) };
}
function abrir(v: Vida): string {
  const of = lidaDePredio71(v)!, r = rngDe(v.id, 'predio-lida71', v.t), us = new Set([v.eu.nome]);
  v.lida71 = { ...v.lida71, predio: { of, desde: v.t, t: v.t, mun: v.moradia.municipioId, n: 0, turno: 'noite', tTurno: v.t - 24, c: gentil71(v, r, 51, us), cConf: 50, p: gentil71(v, r, r.int(28, 50), us), gente: [], feitos: [], ult: [], hist: [] } };
  preparar(v); return falaPredio71(v, { por: '{p}, do turno do dia, entregou as chaves, o caderno e um aviso: "Aqui chamam sempre dois ao mesmo tempo."', vig: '{p} mostrou a ronda, a lanterna e a cadeira que não range. "Quando chamam, chamam em dupla."', lim: '{p} mostrou o carrinho, os andares e a tomada que dá choque. "Todo mundo precisa de você às cinco e meia."' }[of]);
}
/** A pessoa seguiu a vida: o que ficou das três vezes em que chamou. */
function fechar(v: Vida, m: Morador71): string {
  const l = L(v)!, d = conhecido71(m.id)!, bom = m.foi >= 2, s = falaPredio71(v, bom ? d.bom : d.mau, m.g);
  l.gente = l.gente.filter(x => x !== m); l.feitos = [...l.feitos, { id: m.id, t: v.t, g: m.g, bom }].slice(-12); if (bom) sentirLida71(v, { fel: 4, des: 2 }, d.nome);
  escrever(v, { texto: `${d.nome}. ${s}`, relevancia: bom ? 'biografia' : 'cotidiano', tema: 'trabalho', tom: bom ? 'bom' : 'neutro' }); return s;
}

export function dispLidaPredio71(v: Vida, op: OpLidaPredio71): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const of = lidaDePredio71(v), l = L(v); if (!of) return bloqueio('requisito', 'É trabalho de portaria, de vigilância ou de limpeza.');
  if (op.acao === 'abrir') return l ? bloqueio('impossivel', 'As chaves já estão com você.') : PERMITIDO;
  if (!l || l.of !== of) return bloqueio('requisito', 'Primeiro, receba as chaves.');
  if (op.acao === 'atender') return !l.chama?.foi && chamados71l(v).find(x => x.m.id === op.id)?.k.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Esse chamado já passou.');
  if (op.acao === 'sit') return !l.sit?.fim && sitPredio71(v)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Isso já passou.');
  return v.t - l.tTurno < 24 ? bloqueio('incompativel', 'Dois anos no turno antes de pedir a troca.') : PERMITIDO;
}
export function fazerLidaPredio71(v: Vida, op: OpLidaPredio71): string {
  if (!podeTentar(dispLidaPredio71(v, op))) return '';
  if (op.acao === 'abrir') return abrir(v);
  const l = L(v)!;
  if (op.acao === 'turno') { l.turno = l.turno === 'noite' ? 'dia' : 'noite'; l.tTurno = v.t; sentirLida71(v, l.turno === 'dia' ? { est: -4 } : { est: 3 }, ''); return falaPredio71(v, l.turno === 'dia' ? 'Você passou para o dia. {p} ficou com as noites e com a cadeira.' : 'Você passou para a noite. {p} ficou com o sol e com as encomendas.'); }
  if (op.acao === 'sit') { const d = sitPredio71(v)!, o = d.ops[op.op], s = falaPredio71(v, o[2]); efeito(v, o[1], d.t); l.sit!.fim = s; nota(l, v.t, `${d.t}: ${s}`); return s; }
  const cs = chamados71l(v), x = cs.find(y => y.m.id === op.id)!, y = cs.find(z => z !== x), o = x.k.ops[op.op], s = falaPredio71(v, o[2], x.m.g), k = l.chama!;
  efeito(v, o[1], x.d.nome, x.m); x.m.foi += 1; x.m.cap += 1; k.foi = op.id; k.fim = s; nota(l, v.t, `${x.d.nome}: ${s}`);
  if (y) { k.sem = falaPredio71(v, y.k.sem, y.m.g); y.m.cap += 1; y.m.laco = clamp(y.m.laco - 5); nota(l, v.t, `${y.d.nome}: ${k.sem}`); }
  return s;
}

registrarGanchoAntesDoAno43(v => {
  const l = L(v); if (!l) return; const of = lidaDePredio71(v);
  if (of !== l.of) {
    if (v.justica?.prisao) return;
    escrever(v, { texto: falaPredio71(v, `Devolveu as chaves. {p} disse que o lugar não ia ser o mesmo${l.gente[0] ? `, e ${l.gente[0].g.nome} perguntou por você na semana seguinte` : ''}.`), relevancia: 'biografia', tema: 'trabalho' });
    v.lida71 = { ...v.lida71, predio: undefined }; return;
  }
  if (l.mun !== v.moradia.municipioId) { const p = l.p.nome, f = l.feitos, h = l.hist, d = l.desde, t = l.turno; abrir(v); const n = L(v)!; Object.assign(n, { feitos: f, hist: h, desde: d, turno: t }); n.ult = [`Cidade nova, outro molho de chaves. ${p} mandou o caderno antigo pelo correio.`]; return; }
  const u: string[] = [];
  if (l.chama && !l.chama.foi) for (const x of chamados71l(v)) { u.push(falaPredio71(v, x.k.sem, x.m.g)); x.m.cap += 1; }
  if (l.sit && !l.sit.fim) u.push(falaPredio71(v, `${sitPredio71(v)?.t}: {p} resolveu e contou a história do jeito de sempre, com aumentos.`));
  for (const m of [...l.gente]) { m.g.idade += 1; if (m.cap >= 3) u.push(fechar(v, m)); }
  for (const f of l.feitos) if (f.bom && !f.voltou && v.t - f.t >= 48 && !u.some(x => x.startsWith('Notícia'))) { f.voltou = true; f.g.idade += Math.round((v.t - f.t) / 12); u.push(`Notícia de quem passou por aqui. ${falaPredio71(v, conhecido71(f.id)!.volta, f.g)}`); sentirLida71(v, { fel: 4 }, ''); }
  const novo = (i: number) => gentil71(v, rngDe(v.id, 'troca-lida71', v.t, i), i, new Set([v.eu.nome, l.p.nome, l.c.nome]));
  l.p.idade += 1; l.c.idade += 1;
  if (l.p.idade >= 63) { const n = l.p.nome; l.p = novo(29); u.push(`${n} se aposentou. Quem divide as chaves com você agora é ${l.p.nome}.`); }
  if (l.c.idade >= 66) { l.c = novo(47); l.cConf = 50; u.push(`Quem manda agora é ${l.c.nome}.`); }
  l.n += 1; l.t = v.t; preparar(v); l.ult = u; for (const x of u) nota(l, v.t, x);
});
ESPERAS58.push(v => { const l = L(v); if (!l || lidaDePredio71(v) !== l.of || !l.chama || l.chama.foi) return undefined; const c = chamados71l(v); return c.length ? { id: `lida71:${c[0].d.id}:${l.n}`, titulo: c.length > 1 ? `Dois chamados: ${c[0].d.onde} e ${c[1].d.onde}` : c[0].d.nome, onde: 'Trabalho › O turno' } : undefined; });
