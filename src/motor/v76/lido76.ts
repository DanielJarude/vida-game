/**
 * VIDA 76 · O QUE JÁ FOI LIDO. Cada lista de frases do jogo tinha a sua memória, e quase todas acabavam com a vida: a
 * vida seguinte recebia as mesmas mensagens. Aqui fica uma memória só, que passa de uma vida para a outra no aparelho.
 *
 * A ordem de escolha é sempre a mesma: o que nunca foi lido; depois, o que só outra vida leu (o mais antigo primeiro);
 * por último, o que esta vida já leu (o mais antigo primeiro). Guarda chaves curtas, nunca o texto. O sorteio é derivado:
 * não gasta o gerador do ano.
 */
import { rngDe } from '../rng';
import type { Vida } from '../tipos';

export interface Lidos76 { /** De outras vidas, do mais antigo ao mais novo. */ antes?: string[]; /** Desta vida, na mesma ordem. */ aqui: string[] }

export const LIMITE_LIDOS76 = 3000;
const LIMITE_AQUI76 = 1500;

const INDICES = new WeakMap<string[], Map<string, number>>();
function ordemEm(xs: string[], k: string): number {
  let m = INDICES.get(xs);
  if (!m) { m = new Map(xs.map((x, i) => [x, i])); INDICES.set(xs, m); }
  return m.get(k) ?? -1;
}

/** 0: inédito. De 1 a 2: só outra vida leu. De 2 a 3: esta vida já leu. Quanto maior, mais recente. */
export function quandoLido76(v: Vida, chave: string): number {
  const l = v.lidos76;
  if (!l) return 0;
  const aqui = l.aqui.lastIndexOf(chave);
  if (aqui >= 0) return 2 + aqui / l.aqui.length;
  const antes = l.antes ? ordemEm(l.antes, chave) : -1;
  return antes >= 0 ? 1 + antes / l.antes!.length : 0;
}
export const lidoEmOutraVida76 = (v: Vida, chave: string): boolean => !!v.lidos76?.antes && ordemEm(v.lidos76.antes, chave) >= 0;

export function marcarLido76(v: Vida, chave: string): void {
  const l = (v.lidos76 ??= { aqui: [] });
  const i = l.aqui.lastIndexOf(chave);
  if (i >= 0) l.aqui.splice(i, 1);
  l.aqui.push(chave);
  if (l.aqui.length > LIMITE_AQUI76) l.aqui.splice(0, l.aqui.length - LIMITE_AQUI76);
}

/** Escolhe a frase mais nova para quem joga e a marca como lida. `chaveDe`: quando a chave não é a posição na lista. */
export function escolher76<T>(v: Vida, grupo: string, xs: readonly T[], chaveDe: (x: T, k: number) => string = (_x, k) => `${grupo}#${k}`): T {
  const com = xs.map((x, k) => { const chave = chaveDe(x, k); return { x, chave, q: quandoLido76(v, chave) }; });
  const novas = com.filter(c => c.q === 0);
  const e = novas.length
    ? novas[Math.floor(rngDe(v.id, 'lido76', grupo, v.t, v.lidos76?.aqui.length ?? 0).next() * novas.length)]
    : com.reduce((a, b) => (b.q < a.q ? b : a));
  marcarLido76(v, e.chave);
  return e.x;
}

/** O que a próxima vida recebe: o de antes e o desta, sem repetir, do mais antigo ao mais novo. */
export function lidosParaAProxima76(v: Vida, antes: string[] = v.lidos76?.antes ?? []): string[] {
  const aqui = [...new Set([...(v.lidos76?.aqui ?? []), ...v.ocorrencias.map(o => `s:${o.id}`)])], ja = new Set(aqui);
  return [...antes.filter(x => !ja.has(x)), ...aqui].slice(-LIMITE_LIDOS76);
}

/**
 * Quanto pesa uma situação que já veio: em outras vidas (`outras`, quantas) e nesta (`vezes`). O peso nunca chega a zero:
 * se só sobrar o conhecido, ele ainda pode voltar.
 */
export function fatorDaNovidade76(v: Vida, id: string, vezes: number): number {
  const contadas = v.memoriaContagem52 ? v.memoriaContagem52[id] ?? 0 : v.memoriaDeVidas?.includes(id) ? 1 : 0;
  const outras = Math.max(contadas, lidoEmOutraVida76(v, `s:${id}`) ? 1 : 0);
  return (outras === 0 ? 1 : outras === 1 ? 0.12 : outras === 2 ? 0.05 : 0.02) * (vezes === 0 ? 1 : vezes === 1 ? 0.35 : vezes === 2 ? 0.18 : 0.08);
}
