/**
 * VIDA 77 · QUANDO O ESPAÇO ACABA, a vida encolhe em vez de se perder. O save continua em texto puro enquanto cabe (abre em
 * qualquer versão); só quando o aparelho recusa a gravação ele é apertado (umas sete vezes menor) e gravado de novo.
 * O aperto é um LZ77 simples sobre UTF-8, posto em texto de 15 bits por letra (nunca forma meia letra, que o localStorage
 * de alguns aparelhos estraga). Tem conferência no fim: um texto estragado não abre como se estivesse bom.
 */
const MARCA = '\u0001VIDA77:';

const conferir = (b: Uint8Array): number => { let a = 1, c = 0; for (let i = 0; i < b.length; i++) { a = (a + b[i]) % 65521; c = (c + a) % 65521; } return ((c << 16) | a) >>> 0; };

export function apertar77(texto: string): string {
  const e = new TextEncoder().encode(texto), n = e.length, s = new Uint8Array(n + (n >> 7) + 32), tab = new Int32Array(1 << 16).fill(-1);
  let o = 0, i = 0, solto = 0;
  const num = (x: number) => { while (x >= 128) { s[o++] = (x & 127) | 128; x >>>= 7; } s[o++] = x; };
  const soltar = (ate: number) => { num(ate - solto); s.set(e.subarray(solto, ate), o); o += ate - solto; };
  while (i + 4 <= n) {
    const h = (Math.imul(e[i] | (e[i + 1] << 8) | (e[i + 2] << 16) | (e[i + 3] << 24), 2654435761) >>> 16) & 0xffff, p = tab[h];
    tab[h] = i;
    let t = 0;
    if (p >= 0) while (i + t < n && e[p + t] === e[i + t]) t++;
    // Só vale a pena quando a repetição é maior que o que se gasta para apontá-la.
    if (t >= 8) { soltar(i); num(t); num(i - p); for (let j = i + 1; j < i + t - 4; j += 3) tab[(Math.imul(e[j] | (e[j + 1] << 8) | (e[j + 2] << 16) | (e[j + 3] << 24), 2654435761) >>> 16) & 0xffff] = j; i += t; solto = i; } else i++;
  }
  soltar(n);
  const partes: string[] = [], bloco: number[] = [];
  let ac = 0, bits = 0;
  const letra = (c: number) => { bloco.push(c + 32); if (bloco.length === 8192) { partes.push(String.fromCharCode(...bloco)); bloco.length = 0; } };
  for (let k = 0; k < o; k++) { ac = (ac << 8) | s[k]; bits += 8; if (bits >= 15) { bits -= 15; letra((ac >>> bits) & 0x7fff); ac &= (1 << bits) - 1; } }
  if (bits) letra((ac << (15 - bits)) & 0x7fff);
  partes.push(String.fromCharCode(...bloco));
  return `${MARCA}${n}:${o}:${conferir(e)}:${partes.join('')}`;
}

/** O texto de volta. O que não foi apertado passa como está; o que se estragou volta como veio (e o motor diz que não abre). */
export function soltar77(guardado: string): string {
  if (!guardado.startsWith(MARCA)) return guardado;
  try {
    const m = /^(\d+):(\d+):(\d+):/.exec(guardado.slice(MARCA.length, MARCA.length + 48))!, n = +m[1], o = +m[2];
    const s = new Uint8Array(o);
    let ac = 0, bits = 0, k = 0;
    for (let q = MARCA.length + m[0].length; q < guardado.length && k < o; q++) { ac = (ac << 15) | (guardado.charCodeAt(q) - 32); bits += 15; while (bits >= 8 && k < o) { bits -= 8; s[k++] = (ac >>> bits) & 255; } ac &= (1 << bits) - 1; }
    const e = new Uint8Array(n);
    let i = 0, w = 0;
    const num = () => { let x = 0, d = 0, b: number; do { b = s[i++]; x |= (b & 127) << d; d += 7; } while (b & 128); return x; };
    while (i < o) {
      const solto = num();
      e.set(s.subarray(i, i + solto), w); i += solto; w += solto;
      if (i >= o) break;
      const t = num(), volta = num();
      if (volta < 1 || volta > w || w + t > n) return guardado;
      for (let j = 0; j < t; j++) { e[w] = e[w - volta]; w++; }
    }
    return w === n && conferir(e) === +m[3] ? new TextDecoder().decode(e) : guardado;
  } catch { return guardado; }
}
export const soltarOuNada77 = (x: string | null): string | null => (x === null ? null : soltar77(x));
