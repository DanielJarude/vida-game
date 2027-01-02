/** VIDA 77 · quando o espaço do aparelho acaba, a vida é apertada e gravada; nada se perde, e volta igual. */
import { describe, expect, it } from 'vitest';
import { armazemLocal } from '../persistencia/armazens';
import { apertar77, soltar77 } from '../persistencia/aperto77';

const vida = (n: number, semente: number) => JSON.stringify({ nome: 'Ção 👵🏽', linhas: Array.from({ length: n }, (_, k) => ({ id: `p${k * semente}`, t: k * 12, texto: `No ano ${k}, a família jantou junta. Ninguém falou do dinheiro.`, valor: (k * 7919 * semente) % 100003 })) });

class Cheio implements Storage {
  m = new Map<string, string>();
  constructor(private max: number) {}
  get length() { return this.m.size; }
  clear() { this.m.clear(); }
  key(i: number) { return [...this.m.keys()][i] ?? null; }
  getItem(k: string) { return this.m.get(k) ?? null; }
  removeItem(k: string) { this.m.delete(k); }
  setItem(k: string, v: string) { let t = v.length; for (const [c, x] of this.m) if (c !== k) t += x.length; if (t > this.max) throw new DOMException('cheio', 'QuotaExceededError'); this.m.set(k, v); }
}

describe('77 · o espaço do save', () => {
  it('apertado volta igual: vazio, curto, com acento e emoji, longo e sem repetição', () => {
    let r = 7; const ruido = Array.from({ length: 50000 }, () => String.fromCharCode(33 + (r = (r * 48271) % 2147483647) % 900)).join('');
    for (const x of ['', 'a', '{"a":1}', 'ação 👵🏽 ção', 'a'.repeat(70000), vida(4000, 3), ruido]) expect(soltar77(apertar77(x)) === x).toBe(true);
    const t = vida(4000, 3);
    expect(apertar77(t).length).toBeLessThan(t.length / 4);
  });
  it('o texto puro de antes abre como sempre, e um texto estragado não passa por bom', () => {
    expect(soltar77('{"a":1}')).toBe('{"a":1}');
    const a = apertar77(vida(300, 3)), ruim = a.slice(0, -20) + 'x'.repeat(20);
    expect(soltar77(ruim)).toBe(ruim);
  });
  it('três vidas grandes cabem num aparelho cheio, com o ano de antes de cada uma', async () => {
    const umas = [1, 2, 3].map(n => vida(5000, n + 1)), outras = [1, 2, 3].map(n => vida(5050, n + 1));
    const s = new Cheio(umas[0].length * 2.5), a = armazemLocal(s)!;
    for (const volta of [umas, outras]) for (let n = 1; n <= 3; n++) { a.definirEspaco(n); await a.gravarSave(volta[n - 1]); }
    for (let n = 1; n <= 3; n++) {
      expect((await a.lerDoEspaco('principal', n)) === outras[n - 1]).toBe(true);
      expect((await a.lerDoEspaco('anterior', n)) === umas[n - 1]).toBe(true);
    }
  });
  it('enquanto cabe, o save continua em texto puro', async () => {
    const s = new Cheio(1e7), a = armazemLocal(s)!;
    await a.gravarSave(vida(100, 2));
    expect([...s.m.values()][0].startsWith('{')).toBe(true);
  });
});
