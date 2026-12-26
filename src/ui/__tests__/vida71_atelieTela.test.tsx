// @vitest-environment jsdom
/** VIDA 71 · a tela do ateliê: aceitar, decidir, virar o ano, entregar; os clientes, o rumo e a cadeira. */
import { useState } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { executar } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { adulto } from '../../motor/__tests__/cenarios';
import { emprego, limpa, umAno } from '../../motor/__tests__/palco71';
import { OFICIOS_A71 } from '../../motor/v71/dados/atelie71';
import { Atelie71 } from '../v71/Atelie71';
import { precarregar } from '../App';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); }, 400000);
let ultima: Vida;
function Palco({ v0 }: { v0: Vida }) {
  const [v, setV] = useState(v0); ultima = v;
  return <Atelie71 vida={v} agir={a => { const r = executar(v, a); if (r.vida !== v) setV(r.vida); return r.vida !== v; }} />;
}
const limpo = (c: HTMLElement) => expect(c.textContent).not.toMatch(/undefined|NaN|[{}]|\[object/);
const mesa = (c: HTMLElement, l: string) => c.querySelector<HTMLElement>(`section[aria-label="${l}"]`);
describe('VIDA 71 · a tela do ateliê', () => {
  for (const of of OFICIOS_A71) it(`${of.id}: do pedido à entrega, e as três partes`, () => {
    let v = limpa(adulto(30, { semente: 51 })); emprego(v, of.ocs[0]); v.financas.conta = 50000;
    for (let k = 0; k < 2; k++) {
      const { container, unmount } = render(<Palco v0={v} />); limpo(container);
      if (k === 0) fireEvent.click(container.querySelector<HTMLButtonElement>('.pedido71 button')!);
      for (let n = 0; n < 2 && ultima.atelie71!.obra; n++) {
        const m = mesa(container, 'A encomenda na mesa')!; limpo(container);
        fireEvent.click([...m.querySelectorAll<HTMLButtonElement>('.opcoes68 button')].find(b => !b.disabled && b.getAttribute('aria-disabled') !== 'true')!);
      }
      limpo(container);
      if (k === 1) {
        expect(mesa(container, 'O último trabalho')).toBeTruthy();
        for (const nome of ['Clientes', 'O rumo', 'Encomendas']) { fireEvent.click([...container.querySelectorAll<HTMLElement>('[role=tab], button')].find(b => b.textContent!.startsWith(nome))!); limpo(container); }
        expect(ultima.atelie71!.n).toBe(1);
      }
      v = structuredClone(ultima); unmount(); if (k === 0) umAno(v);
    }
  }, 400000);
});
