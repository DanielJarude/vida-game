// @vitest-environment jsdom
/** VIDA 71 · a tela do humor: a porta, a ordem, a noite do começo ao fim, a casa e a carreira. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { executar } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { adulto, comParceiro } from '../../motor/__tests__/cenarios';
import { Humor71 } from '../v71/Humor71';
import { precarregar } from '../App';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); });
let ultima: Vida;
function Palco({ v0 }: { v0: Vida }) {
  const [v, setV] = useState(v0); ultima = v;
  return <Humor71 vida={v} agir={a => { const r = executar(v, a); if (r.vida !== v) setV(r.vida); return r.vida !== v; }} />;
}
const limpo = (c: HTMLElement) => expect(c.textContent).not.toMatch(/undefined|NaN|[{}]|\[object/);
describe('VIDA 71 · a tela do humor', () => {
  it('começa, monta a ordem, faz a noite e abre as três partes', () => {
    const v = adulto(30, { semente: 41 }); comParceiro(v, { idade: 31, estagio: 'morando_junto', anos: 3 }); v.momento = null; delete v.fila;
    const { container } = render(<Palco v0={v} />);
    fireEvent.click(screen.getByRole('button', { name: /Pôr o nome na lista/ }));
    expect(ultima.humor71).toBeTruthy(); limpo(container);
    for (let k = 0; k < 7; k++) { const b = container.querySelector<HTMLButtonElement>('.caderno71 > button[aria-pressed="false"]:not(:disabled)'); if (b) fireEvent.click(b); }
    fireEvent.click(screen.getByRole('button', { name: 'Subir no palco' })); expect(ultima.humor71!.show).toBeTruthy();
    for (let k = 0; k < 30 && ultima.humor71!.show; k++) { limpo(container); const b = screen.queryByRole('button', { name: 'Contar' }) ?? screen.queryByRole('button', { name: /Boa noite, gente/ }) ?? container.querySelector<HTMLButtonElement>('.opcoes68 button')!; fireEvent.click(b); }
    expect(ultima.humor71!.show).toBeUndefined(); expect(ultima.humor71!.noites.length).toBe(1); limpo(container);
    for (const nome of [/^Em casa/, /^Carreira/, /^As noites/]) { fireEvent.click([...screen.queryAllByRole('tab', { name: nome }), ...screen.queryAllByRole('button', { name: nome })][0]); limpo(container); }
  });
});
