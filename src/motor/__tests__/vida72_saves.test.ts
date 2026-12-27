/** VIDA 72 · a partida de antes abre e ganha o que é novo; a de agora volta igual do save (e, com VIDA72_SAVE, sai para a conferência de tela). */
import { writeFileSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasTodos71';
import { avancarAno } from '../ano';
import { executar } from '../acoes';
import { interpretar, salvar } from '../save';
import type { Vida } from '../tipos';
import { vinculosVivos } from '../nucleo';
import { assuntos72, opcoes72, visitas72 } from '../v72/gente72';

const texto = (v: Vida): string => { let t = ''; salvar(v, { setItem: (k: string, x: string) => { if (/SAVE/.test(k) && x.length > t.length) t = x; }, getItem: () => null, removeItem: () => undefined } as never); return t; };
const ler = (t: string): Vida => { const r = interpretar(t) as { vida?: Vida }; expect(r.vida, JSON.stringify(r).slice(0, 300)).toBeDefined(); return r.vida!; };
const abre = (n: string): Vida => ler(readFileSync(`src/motor/__tests__/fixtures/${n}.json`, 'utf8'));
describe('o save', () => {
  it.each(['save-v16-adulto-familia', 'save-v9-adolescente-pet'])('%s: abre, vive três anos, conversa e volta igual', n => {
    let v = abre(n);
    const responder = () => { for (let n = 0; v.momento && n < 40; n++) { let andou = false; for (const o of v.momento.opcoes) { const r = executar(v, { tipo: 'decidir', opcaoId: o.id } as never).vida; if (r !== v) { v = r; andou = true; break; } } if (!andou) break; } };
    for (let k = 0; k < 3; k++) { responder(); v = avancarAno(v).vida; }
    responder(); expect(v.momento ?? null).toBeNull();
    expect(v.pessoas72).toBeDefined();
    const x = vinculosVivos(v).find(q => assuntos72(v, q.p.id).length); expect(x).toBeDefined();
    const op = (o: object) => { v = executar(v, { tipo: 'personalizar', op: { o: 'gente72', ...o } } as never).vida; };
    op({ a: 'conversar', p: x!.p.id, r: assuntos72(v, x!.p.id)[0].id }); while (!v.pessoas72!.ab!.fim) op({ a: 'dizer', k: Math.max(0, opcoes72(v, v.pessoas72!.ab!).findIndex(r => r.guarda)) }); op({ a: 'sair' });
    const t = texto(v), w = ler(t); expect(w.pessoas72).toEqual(JSON.parse(JSON.stringify(v.pessoas72)));
    expect(visitas72(w).length).toBe(visitas72(v).length); expect(JSON.stringify(v.pessoas72).length).toBeLessThan(8000);
    if (process.env.VIDA72_SAVE) writeFileSync(`${process.env.VIDA72_SAVE}/${n}.json`, t);
  }, 60000);
});
