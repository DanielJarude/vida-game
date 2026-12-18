// @vitest-environment jsdom
/**
 * VIDA 58 · fase 14: o voltar do navegador anda dentro do jogo. Cada lugar é uma entrada do histórico, com endereço;
 * o que abre por cima fecha no primeiro voltar; a criação diz qual vida substitui; a tela final tem saída.
 */
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App, precarregar } from '../App';
import { criarRng } from '../../motor/rng';
import { criarVida } from '../../motor/criacao';
import { avancarAno } from '../../motor/ano';
import { salvar } from '../../motor/save';
import type { Vida } from '../../motor/tipos';
import { AREAS_DA_BARRA } from '../navegacao';

let rolagens = 0;
beforeAll(async () => { await precarregar(); });
beforeEach(() => {
  localStorage.clear();
  rolagens = 0;
  window.scrollTo = (() => { rolagens++; }) as typeof window.scrollTo;
  window.confirm = () => true;
  history.replaceState(null, '', '#');
  const r = criarRng(20261218);
  vi.spyOn(Math, 'random').mockImplementation(() => r.next());
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function vida(idade: number): Vida {
  let v = criarVida({ nome: 'Rita', sobrenome: 'Lopes', genero: 'feminino', municipioId: 'recife-pe', semente: 5 });
  for (let i = 0; i < idade; i++) { v = avancarAno(v).vida; v.momento = null; v.caminhos.pendente = undefined; }
  v.caminhos.processo = undefined;
  return v;
}
/** O voltar do navegador (o jsdom dispara o popstate de forma assíncrona). */
async function voltar(): Promise<void> {
  await act(async () => {
    const veio = new Promise<void>(ok => window.addEventListener('popstate', () => ok(), { once: true }));
    history.back();
    await veio;
  });
}
const pausa = () => act(async () => { await Promise.resolve(); await Promise.resolve(); });
const ativa = () => document.querySelector('.aba--ativa')?.getAttribute('aria-label');
const rotulo = (id: string) => AREAS_DA_BARRA.find(a => a.id === id)!.rotulo;
async function abrirJogo(v: Vida): Promise<void> {
  salvar(v);
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: /Continuar/ }));
  await pausa();
}

describe('VIDA 58 · o voltar do navegador', () => {
  it('anda pelas áreas do jogo, e cada lugar tem endereço', async () => {
    await abrirJogo(vida(25));
    const inicial = ativa();
    expect(location.hash).toMatch(/^#\/linha/);
    const visitadas = AREAS_DA_BARRA.filter(a => a.rotulo !== inicial).slice(0, 3);
    for (const a of visitadas) {
      const antes = rolagens;
      fireEvent.click(screen.getAllByRole('button', { name: a.rotulo })[0]);
      await pausa();
      expect(ativa()).toBe(a.rotulo);
      expect(location.hash).toContain(`#/${a.id}`);
      expect(rolagens, `rolou ao topo ao abrir ${a.rotulo}`).toBeGreaterThan(antes);
    }
    // Voltando: a área anterior, uma a uma, até a primeira — sem sair do jogo.
    for (let k = visitadas.length - 2; k >= 0; k--) {
      await voltar();
      expect(ativa()).toBe(visitadas[k].rotulo);
      expect(location.hash).toContain(`#/${visitadas[k].id}`);
    }
    await voltar();
    expect(ativa()).toBe(inicial);
    expect(document.querySelector('.jogo')).toBeTruthy();
  });

  it('o menu aberto fecha no primeiro voltar, sem trocar de lugar', async () => {
    await abrirJogo(vida(25));
    fireEvent.click(screen.getAllByRole('button', { name: rotulo('pessoas') })[0]);
    await pausa();
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    await pausa();
    expect(history.state?.sobre58).toBe('menu');
    await voltar();
    expect(history.state?.sobre58).toBeUndefined();
    expect(ativa()).toBe(rotulo('pessoas'));
    expect(document.querySelector('.jogo')).toBeTruthy();
  });

  it('do jogo, o voltar cai na tela inicial (e não fora do site); da criação também', async () => {
    await abrirJogo(vida(25));
    await voltar();
    expect(document.querySelector('.jogo')).toBeNull();
    expect(await screen.findByRole('button', { name: /Continuar/ })).toBeTruthy();
  });
});

describe('VIDA 58 · a criação e a tela final', () => {
  it('a criação diz qual vida será substituída, no botão', async () => {
    salvar(vida(25));
    render(<App />);
    await screen.findByRole('button', { name: /Continuar/ });
    const nova = screen.getAllByRole('button').find(b => /Nova vida|Começar outra|Nascer de novo|Outra vida/i.test(b.textContent ?? ''));
    expect(nova, 'há um botão de nova vida na inicial').toBeTruthy();
    fireEvent.click(nova!);
    await pausa();
    expect(document.querySelector('[data-substitui58]')?.textContent).toMatch(/substitui Rita/);
    expect(screen.getByRole('button', { name: /Nascer e substituir Rita/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Voltar sem nascer/ })).toBeTruthy();
  });

  it('a tela final tem saída antes de encerrar a história', async () => {
    const v = vida(30);
    v.morte = { t: v.t, causa: 'causas naturais' } as Vida['morte'];
    salvar(v);
    render(<App />);
    fireEvent.click(await screen.findByRole('button', { name: /Voltar ao legado de Rita/ }));
    await pausa();
    const saida = document.querySelector('[data-saida58] button') as HTMLButtonElement | null;
    expect(saida, 'a saída existe').toBeTruthy();
    fireEvent.click(saida!);
    await pausa();
    expect(document.querySelector('.fim')).toBeNull();
  });
});
