// @vitest-environment jsdom
/** VIDA 70 · a tela do detetive: aceitar o caso, ir atrás de pistas, e as três partes. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import { executar } from '../../motor/acoes';
import { rngDe } from '../../motor/rng';
import { ocupacao } from '../../motor/dados/ocupacoes';
import { contratar } from '../../motor/sistemas/trabalho';
import type { Vida } from '../../motor/tipos';
import { adulto } from '../../motor/__tests__/cenarios';
import { Detetive70 } from '../v70/Detetive70';
import { precarregar } from '../App';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); });
let ultima: Vida;
function Palco({ v0 }: { v0: Vida }) {
  const [v, setV] = useState(v0); ultima = v;
  return <Detetive70 vida={v} agir={a => { setV(executar(v, a).vida); return true; }} />;
}
describe('VIDA 70 · a tela do detetive', () => {
  it('aceita o caso, gasta um dia, e as três partes abrem sem texto quebrado', () => {
    const v = adulto(30, { semente: 4, municipioId: 'sao-paulo-sp' }); v.momento = null; delete v.fila; v.financas.conta = 20_000;
    contratar(v, rngDe('a', 'b'), ocupacao('detetive_particular'), 'proposta');
    const { container } = render(<Palco v0={v} />);
    fireEvent.click(screen.getAllByRole('button', { name: /Aceitar|Pegar/ })[0]);
    const c = ultima.detetive70!.caso!; expect(c.dias).toBe(5);
    fireEvent.click(container.querySelector<HTMLButtonElement>('.lugares70 button:not(:disabled)')!);
    expect(ultima.detetive70!.caso!.dias).toBe(4);
    for (const nome of [/^Escritório/, /^Carreira/, /^Casos/]) {
      fireEvent.click([...screen.queryAllByRole('tab', { name: nome }), ...screen.queryAllByRole('button', { name: nome })][0]);
      expect(container.textContent).not.toMatch(/undefined|NaN|[{}]/);
    }
  });
});
