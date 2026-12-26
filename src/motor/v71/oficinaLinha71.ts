/**
 * VIDA 71 · A GENTE DA LINHA. O motorista de ônibus tem a linha e a escala (`v59/onibus59`), que dizem quem sobe. Aqui
 * estão os passageiros que ele conhece, um capítulo por ano, e a viagem do ano, com o relógio.
 */
import type { Vida } from '../tipos';
import { rngDe } from '../rng';
import { anoDe } from '../tempo';
import { viva70 } from '../v70/efeitos70';
import { gente70, type Gente70 } from '../v70/dados/molde70';
import type { Escala59, Linha59 } from '../v59/onibus59';
import { sortear71 } from './retrato71';
import type { Ef71 } from './oficinaBase71';
import { ctx71, fala71, vista71, type Oficina71, type Passo71 } from './oficinaComum71';
import { CAMINHO71, PASSAGEIROS71 } from './dados/oficinaLinha71';

export interface Conhecido71 { id: string; g: Gente70; cap: number; /** O ano em que o capítulo da vez foi respondido. */ feito?: number; q?: string }
/** gente: quem anda na linha hoje · hoje: o que há no caminho · min: minutos de atraso. */
export interface Bus71 { gente: Conhecido71[]; hoje: string[]; ditos: number[]; min: number; ano: number }
export const FOLGA71 = 5;
/** A linha e a escala do ano; sem escolha, a garagem põe no bairro, de dia. */
export function linhaDe71(v: Vida): { linha: Linha59; escala: Escala59 } { const x = v.onibus59, u = x?.livro[x.livro.length - 1]; return { linha: x?.linha ?? u?.linha ?? 'bairro', escala: x?.escala ?? u?.escala ?? 'dia' }; }
const passageiro = (id: string) => PASSAGEIROS71.find(x => x.id === id);
const cabe = (x: { linha?: Linha59[]; escala?: Escala59[]; desde?: number; ate?: number }, l: ReturnType<typeof linhaDe71>, ano: number) => (!x.linha || x.linha.includes(l.linha)) && (!x.escala || x.escala.includes(l.escala)) && ano >= (x.desde ?? 0) && ano <= (x.ate ?? 9999);

/** O ano da linha: quem já tinha respondido avança; quem ficou sem resposta espera; quem a linha perdeu some do banco, sem drama. */
export function anoDaLinha71(v: Vida, o: Oficina71): void {
  const l = linhaDe71(v), c = ctx71(v, o), r = rngDe(v.id, 'linha71', v.t), b: Bus71 = (o.bus ??= { gente: [], hoje: [], ditos: [], min: 0, ano: c.ano });
  b.gente = b.gente.map(g => ({ ...g, g: { ...g.g, idade: g.g.idade + 1 }, ...(g.feito !== undefined ? { cap: g.cap + 1, feito: undefined, q: undefined } : {}) })).filter(g => { const d = passageiro(g.id); return !!d && g.cap < d.caps.length && cabe(d, l, c.ano); });
  while (b.gente.length < (r.chance(0.35) ? 2 : 1)) {
    const k = sortear71(v, 'passageiro', PASSAGEIROS71.filter(x => cabe(x, l, c.ano) && !b.gente.some(g => g.id === x.id)).map(x => ({ id: x.id, regra: { unica: true } })), c, r), d = k && passageiro(k.id); if (!d) break;
    b.gente.push({ id: d.id, cap: 0, g: gente70(r, c.pais, c.ano, r.int(d.quem[0], d.quem[1]), new Set([v.eu.nome, o.m.nome, o.p.nome, ...b.gente.map(g => g.g.nome), ...o.livro.map(x => x.g)]), d.quem[2]) });
  }
  for (const g of b.gente) if (passageiro(g.id)!.caps[g.cap].q) g.q = (c.amor ?? c.filho)?.id;
  b.hoje = []; b.ditos = []; b.min = 0; b.ano = c.ano;
  for (let n = r.chance(0.25) ? 0 : 1; n < 2; n++) { const k = sortear71(v, 'caminho', CAMINHO71.filter(x => cabe(x, l, c.ano) && !b.hoje.includes(x.id)).map(x => ({ id: x.id, regra: { espera: 15 } })), c, r); if (k) b.hoje.push(k.id); }
}
/** Os passageiros com capítulo aberto neste ano. */
export const conhecidos71 = (v: Vida, o: Oficina71): (Passo71 & { quem: string; n: number })[] => (o.bus?.gente ?? []).map((g, n) => ({ g, n })).filter(({ g }) => g.feito === undefined).map(({ g, n }) => {
  const d = passageiro(g.id)!, k = d.caps[g.cap]; return { chave: `${g.id}:${g.cap}`, titulo: `${g.g.nome}, ${d.quemE}`, quem: d.quemE, n, texto: fala71(v, o, k.t, g.g, g.q), ops: vista71(v, o, k.ops, g.g, g.q), g: g.g, q: viva70(v, g.q) };
});
export function caminho71(v: Vida, o: Oficina71): (Passo71 & { k: number }) | undefined {
  const b = o.bus, k = b?.ditos.length ?? 0, d = b && CAMINHO71.find(x => x.id === b.hoje[k]); if (!b || !d) return undefined;
  return { chave: `${d.id}`, k, titulo: k === 0 ? 'No começo da viagem' : 'Mais adiante', texto: fala71(v, o, d.t), ops: vista71(v, o, d.ops, undefined, undefined, [' min', '']) };
}
export function respondeLinha71(v: Vida, o: Oficina71, g: number | 'via', n: number, efeito: (e: Ef71, q?: string) => void): string {
  const b = o.bus!;
  if (g === 'via') {
    const op = CAMINHO71.find(x => x.id === b.hoje[b.ditos.length])!.ops[n], res = fala71(v, o, op[2]);
    efeito(op[1]); b.min = Math.max(0, b.min + (op[1].h ?? 0)); b.ditos.push(n);
    if (b.ditos.length < b.hoje.length) return res;
    efeito({ n: b.min <= FOLGA71 ? 2 : -1 }); return `${res} ${b.min <= FOLGA71 ? 'Você fechou a viagem dentro do horário.' : `Você chegou ${b.min} minutos depois do horário, e a garagem anotou.`}`;
  }
  const x = b.gente[g], d = passageiro(x.id)!, op = d.caps[x.cap].ops[n], res = fala71(v, o, op[2], x.g, x.q);
  efeito(op[1], x.q); x.feito = anoDe(v.t);
  if (x.cap === d.caps.length - 1) { o.n += 1; o.bons += 1; o.livro.push({ id: x.id, t: v.t, g: x.g.nome, ok: true }); if (o.livro.length > 30) o.livro.shift(); }
  return res;
}
export const quemE71 = (id: string): string | undefined => passageiro(id)?.quemE;
