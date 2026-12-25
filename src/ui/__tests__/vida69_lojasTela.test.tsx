// @vitest-environment jsdom
/** VIDA 69 — as lojas na tela: os três passos, o bolso, o look, os desejos, a coleção e "voltar para onde eu estava". */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { useState } from 'react';
import '../../motor/sistemas/extrasCarregar69';
import { adulto } from '../../motor/__tests__/cenarios';
import { executar, type Acao } from '../../motor/acoes';
import { transacao } from '../../motor/nucleo';
import type { Vida } from '../../motor/tipos';
import { LojaDaVida } from '../jogo/material/Lojas';
import { Compras } from '../jogo/Compras';
import { limparCompras } from '../jogo/memoriaDeCompras';
import { Colecao69 } from '../v69/loja/Colecao69';
import { VoltarAoPonto69 } from '../v69/VoltarAoPonto69';
import { abrirProduto69, abrirSecao69, cartoes69, voltar69 } from './lojas69';
import { LOJAS_DE_COLECAO, type LojaDeColecao } from '../../motor/dados/colecionaveis';
import { ofertasDeColecao } from '../../motor/sistemas/colecao';

const VIDA: Vida = transacao(adulto(30, { semente: 9, municipioId: 'sao-paulo-sp', genero: 'feminino' }), x => { x.financas.conta = 5_000; x.momento = null; }).vida;
let agora: Vida;
function Com({ v0, tela }: { v0: Vida; tela: (v: Vida, agir: (a: Acao) => boolean) => React.ReactNode }) {
  const [v, setV] = useState(v0); agora = v;
  return <>{tela(v, a => { const r = executar(v, a); if (r.vida === v) return false; setV(r.vida); return true; })}</>;
}
const loja = (id: string, v0 = VIDA) => render(<Com v0={v0} tela={(v, agir) => <LojaDaVida vida={v} agir={agir} lojaId={id} />} />).container;
beforeEach(() => { limparCompras(); localStorage.clear(); });
afterEach(() => { cleanup(); });

describe('VIDA 69 · a loja em três passos', () => {
  it('seções → lista → produto → volta à mesma seção; reabrir continua ali', () => {
    let c = loja('roupas');
    expect(c.querySelector('[data-vista69="secoes"]')).toBeTruthy();
    abrirSecao69(c, 'Calças');
    const ids = cartoes69(c).map(x => x.dataset.produto);
    abrirProduto69(c, ids[1]!);
    voltar69(c);
    expect(cartoes69(c).map(x => x.dataset.produto)).toEqual(ids);
    cleanup(); c = loja('roupas');
    expect(within(c).getByRole('heading', { name: 'Calças' })).toBeTruthy();
  });
  it('com a opção do Menu desligada, a loja reabre nas seções', () => {
    const m = render(<VoltarAoPonto69 />);
    fireEvent.click(m.getByLabelText('Voltar para onde eu estava'));
    cleanup();
    abrirSecao69(loja('roupas'), 'Calças'); cleanup();
    expect(loja('roupas').querySelector('[data-vista69="secoes"]')).toBeTruthy();
  });
  it('"Cabe no meu bolso" mostra só o que dá para pagar, com o preço que cabe', () => {
    const c = loja('roupas', transacao(VIDA, x => { x.financas.conta = 200; x.financas.investimentos = []; }).vida);
    abrirSecao69(c);
    const todos = within(c).getByRole('status').textContent;
    fireEvent.click(within(c).getByRole('button', { name: 'Cabe no meu bolso' }));
    expect(within(c).getByRole('status').textContent).not.toBe(todos);
    for (const p of c.querySelectorAll('.cartao69__preco')) expect(Number(p.textContent!.replace(/\D/g, ''))).toBeLessThanOrEqual(200);
  });
  it('comprar o look leva todas as peças de uma vez, numa conta só', () => {
    const c = loja('roupas');
    for (const s of ['Calças', 'Casacos e jaquetas']) { abrirSecao69(c, s); fireEvent.click(cartoes69(c)[0].querySelector('.cartao69__provar')!); }
    const b = within(c.querySelector('.provador') as HTMLElement).getByRole('button', { name: /^Comprar o look/ });
    const antes = agora; fireEvent.click(b);
    expect(agora.eu.estilo!.itens.length - (antes.eu.estilo?.itens.length ?? 0)).toBe(2);
    expect(agora.financas.conta).toBeLessThan(antes.financas.conta);
    expect(c.querySelector('.provador')).toBeNull();
  });
});

describe('VIDA 69 · desejos e coleção', () => {
  it('o coração guarda; a aba Desejos mostra o que falta, dá a dica e tira', () => {
    const c = loja('roupas'); abrirSecao69(c);
    fireEvent.click(cartoes69(c)[0].querySelector('.coracao69')!);
    expect(cartoes69(c)[0].querySelector('.coracao69')!.getAttribute('aria-pressed')).toBe('true');
    const v = agora; cleanup();
    let aberta = '';
    render(<Com v0={v} tela={(x, agir) => <Compras vida={x} agir={agir} abrir={l => { aberta = l; }} />} />);
    fireEvent.click(within(document.querySelector('.compras__segmentos') as HTMLElement).getByRole('button', { name: 'Desejos' }));
    expect(within(document.querySelector('.compras__segmentos') as HTMLElement).getByRole('button', { name: 'Desejos' }).getAttribute('aria-current')).toBe('page');
    fireEvent.click(screen.getByRole('button', { name: 'Dar a dica à família' }));
    expect(agora.desejos69![0].dica).toBe(agora.t);
    expect(screen.getByText('A dica já foi dada este ano.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Ver na loja' }));
    expect(aberta).toBe('loja:roupas');
    fireEvent.click(screen.getByRole('button', { name: /^Tirar da lista/ }));
    expect(agora.desejos69).toBeUndefined();
    cleanup();
    expect(loja('roupas').querySelector('[data-vista69="produto"]')).toBeTruthy();
  });
  it('todas as lojas de coleção abrem, listam tudo o que há e mostram a peça com a compra', () => {
    const v = transacao(VIDA, x => { x.financas.conta = 3_000_000; }).vida;
    let com = 0;
    for (const id of Object.keys(LOJAS_DE_COLECAO) as LojaDeColecao[]) {
      const n = ofertasDeColecao(v, id).length;
      const { container: c } = render(<Colecao69 vida={v} agir={() => true} loja={id} />);
      if (n) { com++; abrirSecao69(c); expect(within(c).getByRole('status').textContent).toMatch(new RegExp(`^${n} `)); expect(within(abrirProduto69(c, cartoes69(c)[0].dataset.produto!)).getByRole('button', { name: /Comprar|Dar o lance/ })).toBeTruthy(); }
      cleanup();
    }
    expect(com).toBeGreaterThan(3);
  });
});
