// @vitest-environment jsdom
/**
 * VIDA 56 · fase 9, os três espaços na tela inicial: a vida que já existia aparece na Vida 1; nascer na Vida 2 não toca
 * na Vida 1; ao voltar, cada espaço mostra a vida dele, e dá para continuar qualquer uma.
 */
import { beforeAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App, precarregar } from '../App';
import { criarRng } from '../../motor/rng';
import { criarVida } from '../../motor/criacao';
import { avancarAno } from '../../motor/ano';
import { CHAVE_SAVE, salvar } from '../../motor/save';
import { chaveLocalDoEspaco } from '../persistencia/armazens';
import type { Vida } from '../../motor/tipos';

beforeAll(async () => { await precarregar(); });
beforeEach(() => {
  localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');
  window.scrollTo = () => {};
  window.confirm = () => true;
  const r = criarRng(20261217);
  vi.spyOn(Math, 'random').mockImplementation(() => r.next());
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

const espaco = (n: number) => document.querySelector(`[data-espaco56="${n}"]`) as HTMLButtonElement;
const nomeNo = (chave: string) => { const b = localStorage.getItem(chave); return b ? (JSON.parse(b) as Vida).eu.nome : null; };

describe('VIDA 56 · os três espaços na tela inicial', () => {
  it('a vida de antes está na Vida 1; nascer na Vida 2 não mexe nela; as duas continuam de onde pararam', () => {
    localStorage.clear();
    localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');
    let v = criarVida({ nome: 'Rita', sobrenome: 'Lopes', genero: 'feminino', municipioId: 'recife-pe', semente: 5 });
    for (let i = 0; i < 9; i++) { v = avancarAno(v).vida; v.momento = null; }
    salvar(v);

    render(<App />);
    expect(espaco(1).getAttribute('aria-pressed')).toBe('true');
    expect(espaco(1).textContent).toContain('Rita, 9 anos');
    expect(espaco(2).textContent).toContain('Espaço vazio');
    expect(espaco(3).getAttribute('data-cheio56')).toBe('0');
    expect(screen.getByRole('button', { name: /Continuar a vida de Rita/ })).toBeTruthy();
    // O aviso antes de nascer por cima: há espaço vazio para guardar as duas.
    expect(document.querySelector('[data-substitui56]')!.textContent).toContain('substitui Rita');

    // Passa para a Vida 2 (vazia) e nasce nela.
    fireEvent.click(espaco(2));
    expect(espaco(2).getAttribute('aria-pressed')).toBe('true');
    expect(screen.queryByRole('button', { name: /Continuar a vida de Rita/ })).toBeNull();
    expect(document.querySelector('[data-substitui56]')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Nascer de novo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nascer' }));
    expect(screen.getAllByText(/Nasceu em/).length).toBeGreaterThan(0);
    const nova = nomeNo(chaveLocalDoEspaco('principal', 2));
    expect(nova).toBeTruthy();
    expect(nomeNo(CHAVE_SAVE)).toBe('Rita');
    expect(localStorage.getItem(chaveLocalDoEspaco('principal', 3))).toBeNull();

    // Fecha e abre o jogo: volta na Vida 2, e a Vida 1 continua lá.
    cleanup();
    render(<App />);
    expect(espaco(2).getAttribute('aria-pressed')).toBe('true');
    expect(espaco(2).textContent).toContain(nova!);
    expect(espaco(1).textContent).toContain('Rita, 9 anos');
    fireEvent.click(espaco(1));
    fireEvent.click(screen.getByRole('button', { name: /Continuar a vida de Rita/ }));
    expect(screen.getByRole('button', { name: /Viver mais um ano/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Viver mais um ano/ }));
    // A Vida 2 não mudou com o ano vivido na Vida 1.
    expect(nomeNo(chaveLocalDoEspaco('principal', 2))).toBe(nova);
    expect((JSON.parse(localStorage.getItem(CHAVE_SAVE)!) as Vida).eu.nome).toBe('Rita');
  });
});
