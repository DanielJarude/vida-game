// @vitest-environment jsdom
/** VIDA 64 · o clube por dentro na tela: o conselheiro vê as contas; o torcedor, só o campeonato e as copas. */
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '../../motor/sistemas/extrasCarregar38';
import { criarVida } from '../../motor/criacao';
import { ClubePorDentro64 } from '../v64/ClubePorDentro64';

const vida = () => criarVida({ nome: 'Bia', sobrenome: 'Teste', genero: 'feminino', municipioId: 'sao-paulo-sp', semente: 6404 });

describe('VIDA 64 · o clube por dentro', () => {
  afterEach(cleanup);
  it('o conselheiro abre nas contas e vê receita, resultado e dívida; as outras abas existem', () => {
    render(<ClubePorDentro64 vida={vida()} clube="Flamengo" pais="BR" comContas />);
    expect(screen.getByRole('tab', { name: 'As contas', selected: true })).toBeTruthy();
    const contas = screen.getByRole('list', { name: /Contas da temporada/ });
    expect(contas.textContent).toMatch(/Receita/);
    expect(contas.textContent).toMatch(/Resultado/);
    expect(contas.textContent).toMatch(/Dívida/);
    fireEvent.click(screen.getByRole('tab', { name: 'Copas e vagas' }));
    expect(screen.getByRole('status').textContent).toMatch(/na |fora da /);
  });

  it('o torcedor não vê as contas: abre no campeonato', () => {
    render(<ClubePorDentro64 vida={vida()} clube="Flamengo" pais="BR" comContas={false} />);
    expect(screen.queryByRole('tab', { name: 'As contas' })).toBeNull();
    expect(screen.getByRole('tab', { name: 'O campeonato', selected: true })).toBeTruthy();
  });
});
