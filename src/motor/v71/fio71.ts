/**
 * VIDA 71 · O FIO DO OFÍCIO: um trabalho com começo, decisões e fim, preso a uma pessoa com nome. O motor comum de quem
 * ensina (`turma71`) e de quem vive da cozinha (`forno71`); as histórias, os rumos e o jogo do ano são de cada ofício.
 *
 *   p   o quanto andou (a meta, a peça, o prato, a festa)         0 a 100
 *   q   a vontade ou a confiança de quem está do outro lado       0 a 100 (acaba, a pessoa vai embora)
 *
 * O dinheiro é parte do salário do mês, com teto por ano; a freguesia e o desempenho são os do emprego de sempre.
 */
import type { Emprego, Genero, Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idadePessoa } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt, listaNatural } from '../texto';
import { paisDaVida } from '../mundo/vida';
import { cap70, gastar70, humor70, laco70 } from '../v70/efeitos70';
import { dizer70, gente70, type Gente70 } from '../v70/dados/molde70';
import { marcarVisto53 } from '../v53/vistos53';
import { sortear71 } from './retrato71';
import { fatos71, type Fatos71 } from './dados/contexto71';

export interface Ef71 { p?: number; q?: number; /** Parte do salário de um mês: entra (+) ou sai (−). */ d?: number; /** A freguesia (por conta) ou o desempenho (empregado). */ rep?: number; f?: number; e?: number }
export interface Op71 { r: string; m: Ef71; t: string; ch?: number; m2?: Ef71; t2?: string }
export interface Passo71 { m: number; x: string; ops: Op71[] }
export interface Ctx71 { v: Vida; f: Fatos71; ano: number; i: number; br: boolean; pais: string; rumo?: string; hab: number; anos: number; conta: boolean }
export interface FioD71 {
  id: string; t: string; /** O que a pessoa quer, em poucas palavras. */ de: string;
  quem: [number, number, ('f' | 'm')?]; /** A segunda pessoa da história (idade). */ par?: [number, number, ('f' | 'm')?];
  p0: number; q0?: number; passos: Passo71[]; /** Chegou lá, ficou no meio, não deu. */ fins: [string, string, string]; /** Quando a pessoa vai embora antes. */ larga: string;
  /** Anos depois, uma notícia. */ depois: string; rumo?: string; quando?: (c: Ctx71) => boolean; peso?: number;
  /** Alguém de verdade da vida. */ vida?: (c: Ctx71) => Pessoa[];
  /** O corpo não aguenta carga pesada. */ fragil?: true; /** Pode passar de quem ensina. */ passa?: true; /** Uma história de muitos anos: corre por fora dos lugares. */ longo?: true; /** Na música: o instrumento. */ inst?: string;
}
export interface Fio71 { id: string; g: Gente70; b?: Gente70; pid?: string; t0: number; k: number; tp: number; p: number; q: number; c?: number; dito?: string }
export interface Passado71 { id: string; g: Gente70; pid?: string; t: number; n: 0 | 1 | 2 | 3 }
export interface Lida71 { desde: number; mun: string; onde: string; anos: number; rumo?: string; tRumo?: number; fios: Fio71[]; antes: Passado71[]; ganho: number; subiu: number; novas: string[] }
export interface Rumo71 { id: string; t: string; x: string }
export interface Cfg71 { id: string; meta: string; vontade: string; lugares: number; fios: readonly FioD71[]; rumos: readonly Rumo71[]; hab: (v: Vida) => number; /** O que o ofício soma a cada passo, além da escolha. */ base?: (x: Fio71, d: FioD71, r: Rng) => { p: number; q: number; t?: string }; pagamento: string }

export const lim71 = (x: number, a = 0, b = 100): number => Math.max(a, Math.min(b, Math.round(x)));
export const CHEGOU71 = 76, MEIO71 = 46;
const TETO_GANHO = 1.6, TETO_SUBIU = 7;

export function ctxFio71(v: Vida, h: Lida71 | undefined, cfg: Cfg71): Ctx71 {
  const f = fatos71(v), pais = paisDaVida(v);
  return { v, f, ano: f.ano, i: f.i, br: pais === 'BR', pais, rumo: h?.rumo, hab: cfg.hab(v), anos: h?.anos ?? 0, conta: v.trabalho.atual?.clientela !== undefined };
}
export const fioD71 = (cfg: Cfg71, id: string): FioD71 | undefined => cfg.fios.find(x => x.id === id);
export const idadeFio71 = (v: Vida, x: { g: Gente70; pid?: string }, t0: number): number => { const p = x.pid ? v.pessoas[x.pid] : undefined; return p ? idadePessoa(v, p) : x.g.idade + Math.floor((v.t - t0) / 12); };
export const dizFio71 = (v: Vida, x: { g: Gente70; b?: Gente70 }, t: string): string => dizer70(t, { gente: { a: x.g, ...(x.b ? { b: x.b } : {}) }, nomes: { cidade: fatosCidade(v) }, ano: anoDe(v.t) });
const fatosCidade = (v: Vida): string => fatos71(v).cidade;
const g2 = (x?: 'f' | 'm'): Genero | undefined => (x === 'f' ? 'feminino' : x === 'm' ? 'masculino' : undefined);

/** Quem entra agora: cabe nesta vida, neste rumo, e ainda não veio. */
export function entraFio71(v: Vida, h: Lida71, cfg: Cfg71, chave: string): Fio71 | undefined {
  const c = ctxFio71(v, h, cfg), r = rngDe(v.id, 'fio71', cfg.id, chave, v.t, h.fios.length);
  const temLongo = h.fios.some(x => fioD71(cfg, x.id)?.longo);
  const usadosId = new Set([...h.fios.map(x => x.id)]), emUso = new Set([...h.fios, ...h.antes].map(x => x.pid).filter(Boolean));
  // Sem rumo escolhido, bate à porta gente de todo tipo. Depois, primeiro quem combina com o rumo; se a fila secar, gente de outro rumo; por fim, uma história parecida com outra pessoa.
  const cand = (outro: boolean, espera: number) => cfg.fios.filter(d => !usadosId.has(d.id) && !(d.longo && temLongo) && (!d.rumo || !h.rumo || d.rumo === h.rumo || outro) && (!d.quando || d.quando(c))).flatMap(d => {
    const ps = d.vida?.(c).filter(p => p.vivo && !p.especie && !emUso.has(p.id));
    return d.vida && !ps!.length ? [] : [{ id: d.id, d, q: ps?.[0], peso: (d.peso ?? 1) * (d.rumo && h.rumo ? 2.4 : 1) * (d.vida ? 1.8 : 1), regra: d.vida ? { unica: true } : { espera } }];
  });
  const s = sortear71(v, `fio${cfg.id}`, cand(false, 16), c, r) ?? sortear71(v, `fio${cfg.id}`, cand(true, 16), c, r) ?? sortear71(v, `fio${cfg.id}`, cand(true, 7), c, r);
  if (!s) return undefined;
  const d = s.d, us = new Set([v.eu.nome, ...h.fios.map(x => x.g.nome), ...h.antes.map(x => x.g.nome)]), pais = c.pais;
  const g: Gente70 = s.q ? { nome: s.q.nome, sobrenome: s.q.sobrenome, genero: s.q.genero, idade: idadePessoa(v, s.q) } : gente70(r, pais, c.ano, r.int(d.quem[0], d.quem[1]), us, g2(d.quem[2]));
  const b = d.par ? gente70(r, pais, c.ano, r.int(d.par[0], d.par[1]), us, g2(d.par[2]), g.sobrenome) : undefined;
  return { id: d.id, g, ...(b ? { b } : {}), ...(s.q ? { pid: s.q.id } : {}), t0: v.t, k: 0, tp: v.t, p: d.p0, q: d.q0 ?? 60 };
}
export function encheFios71(v: Vida, h: Lida71, cfg: Cfg71): void {
  for (let k = 0; h.fios.filter(x => !fioD71(cfg, x.id)?.longo).length < cfg.lugares && k <= cfg.lugares; k++) { const x = entraFio71(v, h, cfg, `${k}`); if (!x) return; h.fios.push(x); }
}
export function novaLida71(v: Vida, onde: string): Lida71 { return { desde: v.t, mun: v.moradia.municipioId, onde, anos: 0, fios: [], antes: [], ganho: 0, subiu: 0, novas: [] }; }

/* ------------------------------------------------------------------ o que a escolha faz, e o que o botão diz */

const passo = (x: number, a: string, b: string) => (x > 0 ? a : b);
export function dizEf71(v: Vida, cfg: Cfg71, m: Ef71, h?: Lida71): string {
  const o: string[] = [], conta = v.trabalho.atual?.clientela !== undefined;
  if (m.p) o.push(`${cfg.meta} ${m.p >= 20 ? 'anda bastante' : m.p >= 10 ? 'anda' : m.p > 0 ? 'anda um pouco' : m.p > -10 ? 'volta um pouco' : 'volta bastante'}`);
  if (m.q) o.push(`${cfg.vontade} ${passo(m.q, 'sobe', 'cai')}${Math.abs(m.q) >= 15 ? ' muito' : ''}`);
  const d = m.d && m.d > 0 && h ? Math.min(m.d, Math.max(0, TETO_GANHO - h.ganho)) : m.d;
  if (d) o.push(`${d > 0 ? 'entram' : 'custa'} ${fmt(valor71(v, d))}`);
  if (m.rep && !(m.rep > 0 && h && h.subiu >= TETO_SUBIU)) o.push(conta ? passo(m.rep, 'mais gente procura você', 'menos gente procura você') : passo(m.rep, 'a chefia gosta', 'a chefia não gosta'));
  if (m.f) o.push(`o ânimo ${passo(m.f, 'sobe', 'cai')}`);
  if (m.e) o.push(`o estresse ${passo(m.e, 'sobe', 'cai')}`);
  return o.length ? listaNatural(o) : 'nada muda';
}
/** A parte do salário, em número redondo. */
export function valor71(v: Vida, d: number): number { const x = Math.abs(d) * Math.max(300, v.trabalho.atual?.salario ?? 0), p = x >= 1000 ? 50 : 10; return Math.max(p, Math.round(x / p) * p); }
export const chance71 = (c: Ctx71, d: { rumo?: string }, o: Op71): number => (o.ch === undefined ? 1 : clamp(o.ch + (c.hab - 60) / 320 + (d.rumo && d.rumo === c.rumo ? 0.04 : 0), 0.12, 0.93));
export function efeitoOp71(v: Vida, cfg: Cfg71, c: Ctx71, d: { rumo?: string }, o: Op71, h?: Lida71): string {
  if (o.ch === undefined) return `${cap70(dizEf71(v, cfg, o.m, h))}.`;
  return `${Math.round(chance71(c, d, o) * 100)}% de chance: ${dizEf71(v, cfg, o.m, h)}. Senão, ${dizEf71(v, cfg, o.m2 ?? {}, h)}.`;
}
/** Aplica dinheiro, freguesia e ânimo, com o teto do ano. O que passa do teto não entra (e o aviso sai do texto do botão: ninguém promete o que não paga). */
export function aplicaEf71(v: Vida, h: Lida71, cfg: Cfg71, m: Ef71, pid?: string): void {
  const e = v.trabalho.atual as Emprego | undefined;
  if (m.d && m.d > 0) { const d = Math.min(m.d, Math.max(0, TETO_GANHO - h.ganho)); if (d > 0) { h.ganho += d; gastar70(v, cfg.pagamento, -valor71(v, d)); } }
  if (m.d && m.d < 0) gastar70(v, `Gastos do ofício`, valor71(v, m.d));
  if (m.rep && e) {
    const n = m.rep > 0 ? Math.min(m.rep, Math.max(0, TETO_SUBIU - h.subiu)) : m.rep;
    h.subiu += Math.max(0, n);
    if (e.clientela !== undefined) e.clientela = clamp(e.clientela + n); else e.desempenho = clamp(e.desempenho + n);
  }
  humor70(v, { feliz: m.f, estresse: m.e });
  if (pid) laco70(v, pid, m.q ? Math.sign(m.q) * Math.min(6, Math.ceil(Math.abs(m.q) / 3)) : 2);
}

/* ------------------------------------------------------------------ responder, e o fim de cada história */

export const aberto71 = (v: Vida, cfg: Cfg71, x: Fio71): Passo71 | undefined => (v.t >= x.tp ? fioD71(cfg, x.id)?.passos[x.k] : undefined);
export const pendentes71 = (v: Vida, h: Lida71 | undefined, cfg: Cfg71): Fio71[] => (h?.fios ?? []).filter(x => !!aberto71(v, cfg, x));

function acaba(v: Vida, h: Lida71, cfg: Cfg71, x: Fio71, largou: boolean): string {
  const d = fioD71(cfg, x.id)!, n: Passado71['n'] = largou ? 3 : x.p >= CHEGOU71 ? 0 : x.p >= MEIO71 ? 1 : 2;
  h.fios = h.fios.filter(y => y !== x);
  h.antes = [{ id: x.id, g: x.g, ...(x.pid ? { pid: x.pid } : {}), t: v.t, n }, ...h.antes].slice(0, 12);
  const t = dizFio71(v, x, largou ? d.larga : d.fins[n as 0 | 1 | 2]);
  aplicaEf71(v, h, cfg, n === 0 ? { rep: 4, f: 5, d: 0.25 } : n === 1 ? { rep: 1, f: 1 } : { rep: -2, f: -2 }, x.pid);
  if (n === 0) escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
  return t;
}
export function responde71(v: Vida, h: Lida71, cfg: Cfg71, i: number, k: number): string {
  const x = h.fios[i], d = fioD71(cfg, x.id)!, s = d.passos[x.k], o = s.ops[k], c = ctxFio71(v, h, cfg), r = rngDe(v.id, 'respfio71', cfg.id, x.id, x.t0, x.k, k);
  const bem = o.ch === undefined || r.chance(chance71(c, d, o)), m = bem ? o.m : o.m2 ?? {}, b = cfg.base?.(x, d, r) ?? { p: 3, q: 0 };
  x.p = lim71(x.p + (m.p ?? 0) + b.p); x.q = lim71(x.q + (m.q ?? 0) + b.q);
  aplicaEf71(v, h, cfg, m, x.pid);
  let t = dizFio71(v, x, bem ? o.t : o.t2 ?? o.t);
  if (b.t) t += ` ${dizFio71(v, x, b.t)}`;
  x.dito = t; x.k++;
  if (x.q <= 0) return `${t} ${acaba(v, h, cfg, x, true)}`;
  if (x.k >= d.passos.length) return `${t} ${acaba(v, h, cfg, x, false)}`;
  x.tp = v.t + d.passos[x.k].m;
  return t;
}
export interface TelaFio71 { i: number; x: Fio71; d: FioD71; id: string; nome: string; anos: number; texto?: string; ops: { op: number; r: string; ef: string }[] }
export function telaFios71(v: Vida, h: Lida71, cfg: Cfg71): TelaFio71[] {
  const c = ctxFio71(v, h, cfg);
  return h.fios.flatMap((x, i) => {
    const d = fioD71(cfg, x.id);
    if (!d) return [];
    const s = aberto71(v, cfg, x);
    return [{ i, x, d, id: `${x.id}-${x.t0}`, nome: x.g.nome, anos: idadeFio71(v, x, x.t0), ...(s ? { texto: dizFio71(v, x, s.x) } : {}), ops: s ? s.ops.map((o, op) => ({ op, r: dizFio71(v, x, o.r), ef: efeitoOp71(v, cfg, c, d, o, h) })) : [] }];
  });
}

/* ------------------------------------------------------------------ o ano */

/** O ano que passou sem resposta: a pessoa seguiu com o que tinha. Anda pouco, a vontade cai um pouco, e nada acaba mal por isso. */
export function anoDosFios71(v: Vida, h: Lida71, cfg: Cfg71): void {
  h.novas = []; h.ganho = 0; h.subiu = 0; h.anos++;
  for (const x of [...h.fios]) {
    const d = fioD71(cfg, x.id), p = x.pid ? v.pessoas[x.pid] : undefined;
    if (!d || (x.pid && !p?.vivo)) { h.fios = h.fios.filter(y => y !== x); continue; }
    // O passo que abriu no meio do ano espera o ano seguinte: quem joga ano a ano ainda não o viu.
    if (v.t < x.tp || v.t - x.tp < 12) continue;
    x.p = lim71(x.p + 8); x.q = lim71(x.q - 6, 5); x.k++;
    if (x.k >= d.passos.length) h.novas.push(acaba(v, h, cfg, x, false));
    else x.tp = v.t;
  }
}
/** Mudou de cidade ou largou o ofício no meio. */
export function despede71(v: Vida, h: Lida71, frase: (nomes: string, um: Fio71) => string): void {
  const l = h.fios.filter(x => !x.pid);
  if (l.length) escrever(v, { texto: frase(listaNatural(l.map(x => x.g.nome)), l[0]), relevancia: 'biografia', tema: 'trabalho' });
  h.fios = [];
}
export function escolheRumo71(v: Vida, h: Lida71, cfg: Cfg71, id: string): string {
  const r = cfg.rumos.find(x => x.id === id)!, troca = !!h.rumo;
  h.rumo = id; h.tRumo = v.t;
  if (troca) aplicaEf71(v, h, cfg, { rep: -4 });
  marcarVisto53(v, `71rumo${cfg.id}`, id, anoDe(v.t));
  return troca ? `Você mudou de rumo: ${r.t.toLowerCase()}. Uma parte de quem vinha antes ficou pelo caminho.` : `${r.t}: é por aí que você vai.`;
}
export const podeRumo71 = (v: Vida, h: Lida71): boolean => h.tRumo === undefined || v.t - h.tRumo >= 36;
