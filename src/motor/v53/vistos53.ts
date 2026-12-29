/**
 * VIDA 53 · A MEMÓRIA ÚNICA DAS SITUAÇÕES.
 *
 * O catálogo antigo (`conteudo/motor.ts`) lembra de tudo: o que já aconteceu não volta na mesma vida (salvo `repetir`) e
 * o que as vidas anteriores viram pesa menos. Os sistemas que vieram depois (as mesas, o laço, a torcida, o campo, o
 * poder, o ofício, a velhice, as crises do mandato) sorteavam cada um com a sua memória curta — um a quatro anos, ou
 * nenhuma —, de listas de cinco a oito: o mesmo assunto voltava com o mesmo texto. Este serviço é a memória de todos.
 *
 * Regras:
 *  - nada volta antes de `espera` anos (o mínimo do jogo é ESPERA_MIN53; o pool pode pedir mais, nunca menos);
 *  - o que é `unica` acontece uma vez na vida;
 *  - o que já veio pesa menos a cada vez (a novidade ganha a vez), e o que as últimas vidas viram também;
 *  - o que esta vida viu entra na memória entre vidas (`vistosDaVida`), como `pool:id`.
 *
 * O sorteio gasta um só número do gerador, como o sorteio ponderado que substitui.
 */

import { rngDe, type Rng } from '../rng';
import type { Vida } from '../tipos';
import { lidoEmOutraVida76, marcarLido76 } from '../v76/lido76';

/** O mínimo, em anos, para um assunto voltar em qualquer sistema. */
export const ESPERA_MIN53 = 6;

type Registro53 = [ultimoAno: number, vezes: number];

function memoria(v: Vida): Record<string, Record<string, Registro53>> {
  return (v.vistos53 ??= {});
}

const chave53 = (pool: string, id: string) => `${pool}:${id}`;

export function ultimoVisto53(v: Vida, pool: string, id: string): number | undefined {
  return v.vistos53?.[pool]?.[id]?.[0];
}

export function vezesVisto53(v: Vida, pool: string, id: string): number {
  return v.vistos53?.[pool]?.[id]?.[1] ?? 0;
}

export interface Regra53 {
  /** Anos até poder voltar. Abaixo do mínimo do jogo, vale o mínimo. */
  espera?: number;
  /** Uma vez na vida. */
  unica?: boolean;
}

/** Pode aparecer de novo neste ano? */
export function podeVoltar53(v: Vida, pool: string, id: string, ano: number, regra: Regra53 = {}): boolean {
  const ult = ultimoVisto53(v, pool, id);
  if (ult === undefined) return true;
  if (regra.unica) return false;
  return ano - ult >= Math.max(ESPERA_MIN53, regra.espera ?? 0);
}

export function marcarVisto53(v: Vida, pool: string, id: string, ano: number): void {
  const m = (memoria(v)[pool] ??= {});
  const r = m[id];
  m[id] = [ano, (r?.[1] ?? 0) + 1];
}

/** A novidade: o que nunca veio pesa 1; o que já veio, menos a cada vez; o que as últimas vidas viram, a metade. */
export function pesoDaNovidade53(v: Vida, pool: string, id: string): number {
  const n = vezesVisto53(v, pool, id);
  const nestaVida = n === 0 ? 1 : n === 1 ? 0.45 : n === 2 ? 0.25 : 0.12;
  const outras = v.memoriaContagem52?.[chave53(pool, id)] ?? (v.memoriaDeVidas?.includes(chave53(pool, id)) ? 1 : 0);
  // VIDA 65: entre vidas pesa de verdade (era 0,55/0,35): quem joga três vidas parecidas não vê o mesmo assunto três vezes.
  return nestaVida * (outras === 0 ? 1 : outras === 1 ? 0.3 : outras === 2 ? 0.12 : 0.05);
}

/**
 * Sorteio ponderado com a memória: filtra o que ainda não pode voltar, pesa pela novidade, gasta um número do gerador e
 * marca o escolhido. `regra` pode ser uma por candidato.
 */
export function sortear53<T>(
  v: Vida,
  pool: string,
  cands: readonly T[],
  idDe: (x: T) => string,
  r: Rng,
  ano: number,
  opts: { peso?: (x: T) => number; regra?: Regra53 | ((x: T) => Regra53); marcar?: boolean } = {}
): T | undefined {
  const regraDe = (x: T): Regra53 => (typeof opts.regra === 'function' ? opts.regra(x) : opts.regra ?? {});
  const livres = cands.filter(x => podeVoltar53(v, pool, idDe(x), ano, regraDe(x)));
  const u = r.next();
  if (!livres.length) return undefined;
  const pesos = livres.map(x => Math.max(0, opts.peso ? opts.peso(x) : 1) * pesoDaNovidade53(v, pool, idDe(x)));
  const total = pesos.reduce((s, p) => s + p, 0);
  let k = 0;
  if (total > 0) {
    let x = u * total;
    while (k < livres.length - 1 && x >= pesos[k]) { x -= pesos[k]; k++; }
  } else k = Math.min(livres.length - 1, Math.floor(u * livres.length));
  const esc = livres[k];
  if (opts.marcar !== false) marcarVisto53(v, pool, idDe(esc), ano);
  return esc;
}

/** Vários de uma vez, sem repetir dentro do mesmo sorteio. */
export function sortearVarios53<T>(
  v: Vida,
  pool: string,
  cands: readonly T[],
  idDe: (x: T) => string,
  r: Rng,
  ano: number,
  n: number,
  opts: { peso?: (x: T) => number; regra?: Regra53 | ((x: T) => Regra53) } = {}
): T[] {
  const out: T[] = [];
  let resto = cands.slice();
  for (let i = 0; i < n; i++) {
    const e = sortear53(v, pool, resto, idDe, r, ano, opts);
    if (e === undefined) break;
    out.push(e);
    resto = resto.filter(x => x !== e);
  }
  return out;
}

/** Para a memória entre vidas: os `pool:id` que esta vida viu, os mais recentes primeiro. */
export function vistosEntreVidas53(v: Vida, limite = 220): string[] {
  const xs: { k: string; ano: number }[] = [];
  for (const [pool, m] of Object.entries(v.vistos53 ?? {})) if (!pool.startsWith('_')) for (const [id, r] of Object.entries(m)) xs.push({ k: chave53(pool, id), ano: r[0] });
  return xs.sort((a, b) => b.ano - a.ano).slice(0, limite).map(x => x.k);
}

/**
 * VIDA 53 · o rodízio de textos: o que volta por natureza (o Natal, a Copa, a crise da cidade, o presente dos avós)
 * volta contado de outro jeito. Percorre as versões numa ordem embaralhada por vida, sem repetir até passar por todas,
 * e sem gastar o gerador do ano.
 */
export function rodizio53<T>(v: Vida, chave: string, xs: readonly T[]): T {
  if (xs.length <= 1) return xs[0];
  const m = (memoria(v)._rodizio ??= {});
  const n = m[chave]?.[1] ?? 0;
  const ordem = xs.map((_, k) => k);
  const r = rngDe(v.id, 'rodizio53', chave, Math.floor(n / xs.length));
  for (let k = ordem.length - 1; k > 0; k--) { const j = Math.floor(r.next() * (k + 1)); [ordem[k], ordem[j]] = [ordem[j], ordem[k]]; }
  m[chave] = [0, n + 1];
  // VIDA 76: as versões que outra vida já contou vão para o fim da fila desta.
  const deFora = (k: number) => (lidoEmOutraVida76(v, `r:${chave}#${k}`) ? 1 : 0);
  const k = [...ordem].sort((a, b) => deFora(a) - deFora(b))[n % xs.length];
  marcarLido76(v, `r:${chave}#${k}`);
  return xs[k];
}
