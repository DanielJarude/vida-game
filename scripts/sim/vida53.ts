/**
 * VIDA 53 · o termômetro da repetição. Vive N vidas adultas por várias décadas, com todas as camadas carregadas, e mede:
 *   - por pool da memória única (`vistos53`): quantas situações diferentes apareceram e quantas voltaram na mesma vida;
 *   - na Linha da Vida: quantos textos idênticos se repetem (o "parece sempre a mesma coisa" que o jogador sente).
 * As frentes com meta própria (fama, futebol, empresas) têm a sua simulação ao lado (`vida53_*.ts`).
 *
 *   npx esbuild scripts/sim/vida53.ts --bundle --platform=node --outfile=<scratch>/v53.cjs && N=40 node <scratch>/v53.cjs
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import '../../src/motor/sistemas/extrasCarregar53';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import type { Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 20);
const ANOS = Number(process.env.ANOS ?? 40);

const pools: Record<string, { vistas: number; voltas: number; vidas: number }> = {};
const repetidos: number[] = [];
const exemplos: Record<string, number> = {};
let quedas = 0;

for (let s = 1; s <= N; s++) {
  let v: Vida = adulto(22, { semente: 5300 + s * 13 });
  try {
    for (let k = 0; k < ANOS && !v.morte; k++) { v = viver(v, 1); v.momento = null; }
  } catch (err) { quedas++; console.log('QUEDA', (err as Error).stack?.split('\n').slice(0, 3).join(' | ')); continue; }
  for (const [pool, ids] of Object.entries(v.vistos53 ?? {})) {
    const p = (pools[pool] ??= { vistas: 0, voltas: 0, vidas: 0 });
    p.vidas++;
    for (const [, [, vezes]] of Object.entries(ids)) { p.vistas++; p.voltas += Math.max(0, vezes - 1); }
  }
  const cont = new Map<string, number>();
  for (const e of v.biografia) if (e.relevancia !== 'tecnico' && e.texto.length > 30) cont.set(e.texto, (cont.get(e.texto) ?? 0) + 1);
  let rep = 0;
  for (const [t, n] of cont) if (n > 1) { rep += n - 1; exemplos[t] = (exemplos[t] ?? 0) + n - 1; }
  repetidos.push(rep);
}

const med = (xs: number[]) => { const o = [...xs].sort((a, b) => a - b); return o.length ? o[Math.floor(o.length / 2)] : NaN; };
console.log(`== ${N} vidas × ${ANOS} anos · quedas ${quedas}`);
console.log(`Textos idênticos repetidos na Linha da Vida, por vida: mediana ${med(repetidos)} · máx ${Math.max(...repetidos)}`);
console.log('Pools da memória única (situações vistas / que voltaram na mesma vida / vidas em que apareceu):');
for (const [pool, p] of Object.entries(pools).sort((a, b) => b[1].vistas - a[1].vistas)) console.log(`  ${pool.padEnd(28)} ${String(p.vistas).padStart(5)} / ${String(p.voltas).padStart(4)} / ${p.vidas}`);
console.log('Os textos que mais se repetem:');
for (const [t, n] of Object.entries(exemplos).sort((a, b) => b[1] - a[1]).slice(0, 25)) console.log(`  ${String(n).padStart(4)}× ${t.slice(0, 120)}`);
