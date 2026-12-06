// @vitest-environment jsdom
/** VIDA 41 · a tela da política além do voto: fundar, as abas, o mapa, o plenário, a Mesa, o STF, as pesquisas. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar40';
import '../../motor/sistemas/extrasCarregar41';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { Politica41 } from '../v41/Politica41';
import { adulto } from '../../motor/__tests__/cenarios';
import { executar, type Acao } from '../../motor/acoes';
import { carregarMundo } from '../../motor/mundo/carregar';
import { definirPaisCorrente } from '../../motor/mundo/moeda';
import { entrarNaPolitica } from '../../motor/sistemas/politica';
import type { CargoEletivo, Vida } from '../../motor/tipos';

beforeAll(async () => { await carregarMundo(); });
afterEach(() => cleanup());

function politico(ano: number, cargo?: CargoEletivo): Vida {
  definirPaisCorrente('BR');
  const v = structuredClone(adulto(45, { semente: 41, municipioId: 'sao-paulo-sp' }));
  const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i;
  v.caminhos.politica = undefined; v.anoAtual = { acoes: [] };
  v.financas.conta = 5e6;
  const p = entrarNaPolitica(v, 'comunidade');
  p.partido = 'MDB'; p.tFiliacao = v.t - 60; p.partidos = [{ sigla: 'MDB', tInicio: p.tFiliacao }];
  p.fase = cargo ? 'mandato' : 'filiado'; p.reputacao = 60; p.apoio = 50;
  if (cargo) p.mandato = { cargo, tInicio: v.t, tFim: v.t + 48, aprovacao: 50, feito: 0 };
  return v;
}
function palco(v: Vida) {
  function Palco() { const [x, setX] = useState(v); return <Politica41 vida={x} agir={(a: Acao) => { const r = executar(x, a); setX(r.vida); return r.vida !== x; }} />; }
  render(<Palco />);
}

describe('VIDA 41 · a tela da política', () => {
  it('na ditadura, fundar mostra o risco; o partido clandestino aparece com a exposição', async () => {
    palco(politico(1970));
    expect(screen.getByText(/Bipartidarismo/)).toBeTruthy();
    expect(screen.getByRole('note').textContent).toMatch(/Lei de Segurança Nacional/);
    await act(async () => { fireEvent.change(screen.getByLabelText('Sigla'), { target: { value: 'PNV' } }); });
    await act(async () => { fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Partido Nova Voz' } }); });
    await act(async () => { fireEvent.click(screen.getByText('Fundar na clandestinidade')); });
    expect(screen.getByText(/Exposição à polícia/)).toBeTruthy();
    expect(screen.getByRole('tab', { name: /O PNV/ })).toBeTruthy();
  });

  it('o deputado: o mandato por dentro, a Mesa com o plenário, as pesquisas; o STF com as onze cadeiras', async () => {
    palco(politico(2019, 'deputado_federal'));
    await act(async () => { fireEvent.click(screen.getByRole('tab', { name: 'O mandato' })); });
    expect(screen.getByText('Apresentar um projeto')).toBeTruthy();
    await act(async () => { fireEvent.click(screen.getByRole('tab', { name: 'A Mesa' })); });
    await act(async () => { fireEvent.click(screen.getByText('Lançar candidatura à presidência da casa')); });
    expect(screen.getByRole('img', { name: /necessários/ })).toBeTruthy();
    await act(async () => { fireEvent.click(screen.getByRole('tab', { name: 'O Supremo' })); });
    expect(screen.getByRole('img', { name: /onze cadeiras/ })).toBeTruthy();
    await act(async () => { fireEvent.click(screen.getByRole('tab', { name: 'Pesquisas' })); });
    await act(async () => { fireEvent.click(screen.getByText(/Encomendar uma pesquisa/)); });
    expect(screen.getByRole('img', { name: /Pesquisas:/ })).toBeTruthy();
  });
});
