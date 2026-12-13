/**
 * VIDA 53 · 0.3 — CALENDÁRIOS COM VAGAS VARIÁVEIS. O ano do atleta, do artista, do técnico e da empresa deixa de ser o
 * mesmo todo ano: o que é estrutural fica fixo (a estreia, a decisão); as vagas do meio saem de um banco de datas, com
 * memória (o que veio no ano passado espera alguns anos para voltar).
 *
 * O calendário é montado de novo a cada vez que se olha para ele no mesmo ano, então o sorteio é do ano (o mesmo
 * resultado em todas as chamadas): o que foi marcado NESTE ano conta como ainda livre, e o peso da novidade desconta a
 * marca deste ano. Com poucas opções, quando não há livres que bastem, completa com as vistas há mais tempo.
 */
import { rngDe } from '../rng';
import type { Vida } from '../tipos';
import { marcarVisto53, ultimoVisto53, vezesVisto53 } from './vistos53';

export function vagas53<T>(v: Vida, pool: string, cands: readonly T[], idDe: (x: T) => string, ano: number, n: number, espera = 3): T[] {
  if (n <= 0 || !cands.length) return [];
  const r = rngDe(v.id, 'vagas53', pool, ano);
  const ult = (x: T) => ultimoVisto53(v, pool, idDe(x));
  const livre = (x: T) => { const u = ult(x); return u === undefined || u === ano || ano - u >= espera; };
  const peso = (x: T) => { const k = vezesVisto53(v, pool, idDe(x)) - (ult(x) === ano ? 1 : 0); return k <= 0 ? 1 : k === 1 ? 0.5 : k === 2 ? 0.3 : 0.15; };
  let resto = cands.filter(livre);
  const out: T[] = [];
  while (out.length < n && resto.length) {
    const ps = resto.map(peso);
    let x = r.next() * ps.reduce((s, p) => s + p, 0);
    let k = 0;
    while (k < resto.length - 1 && x >= ps[k]) { x -= ps[k]; k++; }
    out.push(resto[k]);
    resto = resto.filter((_, i) => i !== k);
  }
  // Faltou: completa com as que estão há mais tempo sem vir (a ordem é fixa: o mesmo resultado em todo o ano).
  if (out.length < n) {
    const velhas = cands.filter(x => !out.includes(x)).sort((a, b) => (ult(a) ?? -1e9) - (ult(b) ?? -1e9));
    out.push(...velhas.slice(0, n - out.length));
  }
  for (const x of out) if (ult(x) !== ano) marcarVisto53(v, pool, idDe(x), ano);
  return out;
}
