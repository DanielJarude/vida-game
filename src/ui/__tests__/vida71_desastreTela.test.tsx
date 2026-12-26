// @vitest-environment jsdom
/** VIDA 71 · a tela do desastre: abre em cada vida, joga pelos botões até o fim, e tem porta na Casa e no Hoje. */
import { act, cleanup, render } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { executar } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { DESASTRE71 } from '../../motor/sistemas/perigos71';
import { base, VIDAS } from '../../motor/__tests__/vidas71desastre';
import { Desastre71 } from '../v71/Desastre71';
import { filaAgora64 } from '../v64/fila64';
import { resolverDestino } from '../navegacao';
import { precarregar } from '../App';

beforeAll(async () => { await precarregar(); }, 120000);
afterEach(cleanup);
let atual: Vida;
function Palco({ v }: { v: Vida }) { const [vida, set] = useState(v); atual = vida; return <Desastre71 vida={vida} agir={a => { const r = executar(vida, a); set({ ...r.vida, momento: null }); return true; }} />; }
const livres = () => [...document.querySelectorAll<HTMLButtonElement>('.desastre71 .acao button')].filter(b => !b.disabled);
const limpo = () => { expect(document.body.textContent).not.toMatch(/undefined|NaN|\[object|\.\./); for (const b of document.querySelectorAll('button')) expect((b.textContent ?? '').trim()).not.toBe(''); };

beforeAll(() => { window.scrollTo = () => undefined; });
describe('a tela do desastre', () => {
  for (const nome of Object.keys(VIDAS)) it(`${nome}: do primeiro botão até "Passou"`, () => {
    const { v, perigo } = VIDAS[nome](); v.momento = null; DESASTRE71.abrir!(v, perigo, {});
    render(<Palco v={v} />); let n = 0;
    while (atual.desastre71?.atual) { expect(++n).toBeLessThan(150); limpo(); const l = livres(); expect(l.length).toBeGreaterThan(0); act(() => { l[(n * 7) % l.length].click(); }); }
    limpo(); expect(document.body.textContent).toContain('Passou');
  });
  it('o Hoje leva até ela, e sem desastre a casa mostra o seguro e o preparo', () => {
    const { v, perigo } = VIDAS.terreo(); DESASTRE71.abrir!(v, perigo, {});
    const x = filaAgora64(v).find(k => k.id.startsWith('desastre71'))!; expect(x.destino).toMatchObject({ tipo: 'ir', aba: 'casa_desastre' });
    expect(resolverDestino('casa_desastre')).toMatchObject({ area: 'vida', secao: 'casa', sub: 'desastre' });
    const c = base(35, { dono: true }); render(<Palco v={c} />); limpo(); expect(document.body.textContent).toMatch(/O seguro da casa[\s\S]*Preparar a casa/);
  });
});
