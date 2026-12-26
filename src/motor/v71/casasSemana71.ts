/** VIDA 71 · a semana em sete letras: contar trocas, noites seguidas e achar a semana que melhor cabe. Puro. */
export const DIAS71 = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
export const DIAL71 = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];
/** Na boca da criança: "Na terça", "No sábado". */
export const DIA71 = ['Na segunda', 'Na terça', 'Na quarta', 'Na quinta', 'Na sexta', 'No sábado', 'No domingo'];

export const noitesCa71 = (s: string): number => [...s].filter(x => x === 'c').length;
export const trocas71 = (s: string): number => [...s].filter((x, k) => x !== s[(k + 6) % 7]).length;
export function seguidas71(s: string, h: 'c' | 'l'): number {
  let m = 0, n = 0;
  for (const x of s + s) { n = x === h ? n + 1 : 0; m = Math.max(m, n); }
  return Math.min(7, m);
}
const TODAS = Array.from({ length: 128 }, (_, k) => Array.from({ length: 7 }, (_x, d) => ((k >> d) & 1 ? 'l' : 'c')).join(''));

/**
 * A semana que melhor cabe com `la` noites lá: longe das noites de trabalho de cada um, com poucas trocas, com o fim de
 * semana e a semana de escola inteiros, parecida com a proposta.
 */
export function melhorSemana71(la: number, o: { plantao?: readonly number[]; plantaoEx?: readonly number[]; perto?: string }): string {
  const n = Math.max(0, Math.min(7, Math.round(la)));
  let melhor = '', nota = -Infinity;
  for (const s of TODAS) {
    if (7 - noitesCa71(s) !== n) continue;
    let x = -4 * Math.max(0, trocas71(s) - 2);
    for (const d of o.plantaoEx ?? []) if (s[d] === 'l') x -= 5;
    for (const d of o.plantao ?? []) if (s[d] === 'c') x -= 3;
    if (s[5] === 'l') x += 1.5;
    if (s[4] === s[5]) x += 1;
    if (o.perto) for (let d = 0; d < 7; d++) if (o.perto[d] === s[d]) x += 0.8;
    if (x > nota) { nota = x; melhor = s; }
  }
  return melhor;
}
