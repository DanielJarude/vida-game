// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { criarVida } from '../../motor/criacao';
import type { Acao } from '../../motor/acoes';
import { ResultadoNoLugar68, type NoLugar68 } from '../v68/contexto68';
import { Decisoes68 } from '../v68/Decisoes68';

afterEach(cleanup);
const vida = criarVida({ nome: 'Rita', sobrenome: 'Lopes', genero: 'feminino', municipioId: 'recife-pe', semente: 5 });
vida.t += 30 * 12;

/** Na berlinda do reality, responder troca a tela inteira: o cartão da pergunta some junto com a resposta. */
function Tela({ lugar, some }: { lugar: NoLugar68; some: boolean }) {
  const [foi, setFoi] = useState(false);
  return <ResultadoNoLugar68.Provider value={lugar}>
    {!(foi && some) && <Decisoes68 vida={vida} agir={() => { setFoi(true); return true; }} itens={[{ id: 'a', titulo: 'Caso a', opcoes: [{ id: 'x', rotulo: 'Resolver', acao: { tipo: 'estilo', valor: 'apertado' } as Acao }] }]} />}
  </ResultadoNoLugar68.Provider>;
}
const novo = (): NoLugar68 => ({ capturar: vi.fn(), soltar: vi.fn(), largar: vi.fn(), saida: { texto: 'Deu certo.' } });

it('o cartão que some com a resposta devolve a resposta à folha', () => {
  const lugar = novo(); render(<Tela lugar={lugar} some />);
  fireEvent.click(screen.getByRole('button', { name: /Resolver/ }));
  expect(lugar.capturar).toHaveBeenCalledTimes(1); expect(lugar.largar).toHaveBeenCalledTimes(1); expect(lugar.soltar).not.toHaveBeenCalled();
});
it('o cartão que fica mostra a resposta nele, e sair depois não abre folha nenhuma', () => {
  const lugar = novo(), { unmount } = render(<Tela lugar={lugar} some={false} />);
  fireEvent.click(screen.getByRole('button', { name: /Resolver/ }));
  expect(screen.getByRole('status').textContent).toMatch(/Deu certo/); expect(lugar.soltar).toHaveBeenCalledTimes(1);
  unmount(); expect(lugar.largar).not.toHaveBeenCalled();
});
