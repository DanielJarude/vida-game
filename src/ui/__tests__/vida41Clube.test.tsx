// @vitest-environment jsdom
/** VIDA 41 · a tela do clube: finanças e controle, o mercado com parcelado/livres/emprestados, o calendário, o sócio. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar40';
import '../../motor/sistemas/extrasCarregar41';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { Clube20 } from '../v20/clubes/Clube20';
import { adulto } from '../../motor/__tests__/cenarios';
import { executar, type Acao } from '../../motor/acoes';
import { carregarMundo } from '../../motor/mundo/carregar';
import type { Vida } from '../../motor/tipos';
import { montarClube20 } from '../../motor/v20/clubes/clubes20';

beforeAll(async () => { await carregarMundo(); });
afterEach(() => cleanup());

const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 5; v.eu.tNasc = v.t - i; return v; };
function palco(v: Vida) {
  function Palco() { const [x, setX] = useState(v); return <Clube20 vida={x} agir={(a: Acao) => { const r = executar(x, a); setX(r.vida); return r.vida !== x; }} />; }
  render(<Palco />);
}

describe('VIDA 41 · a tela do clube', () => {
  it('a aba Finanças e controle mostra o regime da época, a barra do custo do elenco e a renegociação', async () => {
    let v = noAno(structuredClone(adulto(40, { semente: 9, municipioId: 'recife-pe' })), 2030);
    v.financas.conta = 400_000_000; v.financas.negativado = false;
    v = executar(v, { tipo: 'clube20', oque: { op: 'comprar', nome: 'Náutico', pais: 'BR' } } as Acao).vida;
    palco(v);
    expect(document.querySelector('.cal41')).toBeTruthy();
    await act(async () => { fireEvent.click(screen.getByRole('tab', { name: 'Finanças e controle' })); });
    expect(screen.getByRole('img', { name: /Custo do elenco/ })).toBeTruthy();
    expect(screen.getByText(/Renegociar por/)).toBeTruthy();
  });

  it('o mercado tem compra parcelada, jogadores livres e emprestados', async () => {
    let v = noAno(structuredClone(adulto(40, { semente: 9, municipioId: 'recife-pe' })), 2015);
    v.financas.conta = 400_000_000; v.financas.negativado = false;
    v = executar(v, { tipo: 'clube20', oque: { op: 'comprar', nome: 'Náutico', pais: 'BR' } } as Acao).vida;
    palco(v);
    await act(async () => { fireEvent.click(screen.getByRole('tab', { name: 'Mercado' })); });
    expect(screen.getAllByText(/Parcelado · 40% agora/).length).toBeGreaterThan(0);
    expect(screen.getByText('Sem clube (só luvas)')).toBeTruthy();
    expect(screen.getAllByText(/Assinar · luvas/).length).toBeGreaterThan(0);
  });

  it('sem clube: as duas portas (comprar ou virar sócio); o presidente eleito tem a aba do conselho', async () => {
    const v = noAno(structuredClone(adulto(40, { semente: 9, municipioId: 'recife-pe' })), 2015);
    v.financas.conta = 1_000_000;
    palco(v);
    expect(screen.getByText(/o caminho do sócio até a presidência/)).toBeTruthy();
    cleanup();
    let w = executar(v, { tipo: 'personalizar', op: { o: 'socio41', acao: 'associar', clube: 'Náutico', pais: 'BR' } } as Acao).vida;
    expect(w.socio41).toBeTruthy();
    w = structuredClone(w);
    w.socio41!.cargo = 4; w.socio41!.mandato = { inicio: 2015, fim: 2017, numero: 1 };
    montarClube20(w, 'Náutico', 'BR', 0, 'presidente');
    palco(w);
    expect(screen.getByText(/você é o presidente eleito/)).toBeTruthy();
    await act(async () => { fireEvent.click(screen.getByRole('tab', { name: 'Sócios e conselho' })); });
    expect(screen.getByRole('img', { name: /O conselho deliberativo/ })).toBeTruthy();
    expect(screen.queryByText(/Aportar/)).toBeNull();
  });
});

import { Torcida40 } from '../v40/Torcida40';
describe('VIDA 41 · a tela da torcida', () => {
  it('a arquibancada desenhada, as abas, os jogos com clássico, a caravana em etapas', async () => {
    let v = noAno(structuredClone(adulto(28, { semente: 5, municipioId: 'sao-paulo-sp' })), 2016);
    v.financas.conta = 500000;
    v = executar(v, { tipo: 'personalizar', op: { o: 'torcida40', acao: 'entrar', clube: 'Corinthians' } } as Acao).vida;
    function Palco() { const [x, setX] = useState(v); return <Torcida40 vida={x} agir={(a: Acao) => { const r = executar(x, a); setX(r.vida); return r.vida !== x; }} />; }
    render(<Palco />);
    expect(screen.getByRole('img', { name: /A arquibancada da/ })).toBeTruthy();
    // VIDA 51: a primeira aba é "O ano da torcida"; os jogos (com o clássico) e a caravana ficam em "Jogos e caravanas".
    await act(async () => { fireEvent.click(screen.getByRole('tab', { name: /^Jogos e caravanas/ })); });
    expect(screen.getAllByText(/Clássico: /).length).toBeGreaterThan(0);
    await act(async () => { fireEvent.click(screen.getAllByText('Ir na caravana')[0]); });
    expect(screen.getByText(/Caravana para/)).toBeTruthy();
    await act(async () => { fireEvent.click(screen.getByRole('tab', { name: 'Alas e rivais' })); });
    expect(screen.getByText(/Mancha Verde/)).toBeTruthy();
    await act(async () => { fireEvent.click(screen.getByRole('tab', { name: /A lei e as marcas/ })); });
    expect(screen.getByText(/Lei 12.299/)).toBeTruthy();
  });
});
