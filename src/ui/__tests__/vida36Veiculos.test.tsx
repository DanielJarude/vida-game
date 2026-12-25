// @vitest-environment jsdom
/** VIDA 36 (na forma da VIDA 69) · a loja de veículos: marca, comparação até três, negociação e troca. */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, within } from '@testing-library/react';
import { useState } from 'react';
import '../../motor/sistemas/extrasCarregar69';
import { Veiculos69 } from '../v69/loja/Veiculos69';
import { limparCompras } from '../jogo/memoriaDeCompras';
import { nova, viverAte } from '../../motor/__tests__/ajuda';
import { executar } from '../../motor/acoes';
import { ofertaDeVeiculo } from '../../motor/sistemas/mercado';
import type { Vida } from '../../motor/tipos';
import { abrirFiltro69, abrirProduto69, abrirSecao69, cartoes69 } from './lojas69';

const VIDA = viverAte(nova({ semente: 36, municipioId: 'recife-pe' }), 30);
VIDA.momento = null; VIDA.financas.conta = 900_000; if (!VIDA.trabalho.licencas.includes('cnh')) VIDA.trabalho.licencas.push('cnh');
let agora: Vida;
function Tela() {
  const [v, setV] = useState(VIDA); agora = v;
  return <Veiculos69 vida={v} agir={a => { const r = executar(v, a); if (r.vida === v) return false; setV(r.vida); return true; }} lugar="concessionaria" />;
}
beforeEach(() => limparCompras());
afterEach(() => cleanup());

describe('VIDA 36 · vitrine de veículos na tela', () => {
  it('abre só com os novos, à vista e removível; a marca é um filtro', () => {
    const { container } = render(<Tela />);
    abrirSecao69(container);
    const novos = cartoes69(container).length;
    expect(cartoes69(container).every(c => /zero km/.test(c.textContent!))).toBe(true);
    abrirFiltro69(container);
    expect((within(container).getByLabelText('Marca', { selector: 'select' }) as HTMLSelectElement).options.length).toBeGreaterThan(2);
    fireEvent.click(within(container).getByRole('button', { name: 'Tirar o filtro Novos' }));
    expect(cartoes69(container).length).toBeGreaterThanOrEqual(novos);
  });

  it('comparar até três mostra a tabela; o quarto fica bloqueado', () => {
    const { container, getAllByRole, queryByLabelText } = render(<Tela />);
    abrirSecao69(container); abrirFiltro69(container);
    fireEvent.click(within(container).getByLabelText(/Comparar modelos/));
    const caixas = () => [...container.querySelectorAll<HTMLInputElement>('.cartao69 input[type="checkbox"]')];
    expect(queryByLabelText('Comparação de veículos')).toBeNull();
    fireEvent.click(caixas()[0]); fireEvent.click(caixas()[1]);
    expect(queryByLabelText('Comparação de veículos')).not.toBeNull();
    fireEvent.click(caixas()[2]);
    expect(caixas().filter(c => c.checked).length).toBe(3);
    expect(caixas()[3].disabled).toBe(true);
    expect(getAllByRole('table')[0].querySelectorAll('thead th').length).toBe(4);
  });

  it('pedir desconto muda o preço na página, na lista e na compra; o coração guarda o modelo', () => {
    const { container } = render(<Tela />);
    abrirSecao69(container);
    const id = cartoes69(container)[0].dataset.produto!;
    const antes = ofertaDeVeiculo(agora, id)!.preco;
    const p = abrirProduto69(container, id);
    fireEvent.click(within(p).getByRole('button', { name: /Guardar nos desejos/ }));
    expect(agora.desejos69?.length).toBe(1);
    fireEvent.click(within(container).getByRole('button', { name: 'Pedir 3% a menos' }));
    const novo = ofertaDeVeiculo(agora, id)!.preco;
    expect(novo).toBeLessThan(antes);
    expect(container.querySelector('.produto69__preco s')).toBeTruthy();
    expect(within(container).getByText(/Conversa encerrada/)).toBeTruthy();
    const conta = agora.financas.conta;
    fireEvent.click(within(container).getByRole('button', { name: 'Comprar' }));
    expect(conta - agora.financas.conta).toBe(novo);
  });
});
