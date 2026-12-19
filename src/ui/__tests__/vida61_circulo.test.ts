/** VIDA 61 · o círculo de Pessoas: ninguém fica por cima de outro nem de quem está no centro, e todos ficam no quadro. */
import { describe, expect, it } from 'vitest';
import { afastarPontos61 } from '../v17/areas/Capas17';

const W = 360, H = 230, C = { x: 180, y: 115 };
describe('VIDA 61 · afastar os pontos do círculo', () => {
  it('separa dois retratos que caíram no mesmo lugar, e é sempre o mesmo resultado', () => {
    const a = afastarPontos61([{ x: 250, y: 60 }, { x: 255, y: 62 }, { x: 80, y: 180 }], W, H, C);
    const b = afastarPontos61([{ x: 250, y: 60 }, { x: 255, y: 62 }, { x: 80, y: 180 }], W, H, C);
    expect(a).toEqual(b);
    expect(Math.abs(a[0].x - a[1].x) >= 46 || Math.abs(a[0].y - a[1].y) >= 40).toBe(true);
  });
  it('tira quem está em cima do centro e deixa dentro do quadro quem estava fora', () => {
    const r = afastarPontos61([{ x: 182, y: 118 }, { x: -20, y: 400 }], W, H, C);
    expect(Math.abs(r[0].x - C.x) >= 46 || Math.abs(r[0].y - C.y) >= 40).toBe(true);
    for (const q of r) { expect(q.x).toBeGreaterThanOrEqual(24); expect(q.x).toBeLessThanOrEqual(W - 24); expect(q.y).toBeGreaterThanOrEqual(18); expect(q.y).toBeLessThanOrEqual(H - 30); }
  });
  it('com 16 pessoas juntas no mesmo anel, quase todas ficam sem sobreposição', () => {
    const ps = Array.from({ length: 16 }, (_, k) => ({ x: C.x + Math.cos(k) * 60, y: C.y + Math.sin(k) * 40 }));
    const r = afastarPontos61(ps, W, H, C);
    let batidas = 0;
    for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) if (Math.abs(r[i].x - r[j].x) < 46 && Math.abs(r[i].y - r[j].y) < 40) batidas++;
    expect(batidas).toBeLessThanOrEqual(6);
  });
});
