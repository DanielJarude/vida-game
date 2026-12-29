// @vitest-environment jsdom
/** VIDA 76 · as conquistas na tela, no controle da vida e na cópia entre aparelhos. */
import { act, cleanup, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nova } from '../../motor/__tests__/ajuda';
import { CONQUISTAS76, GRUPOS76 } from '../../motor/dados76/conquistas76';
import { lerEstatisticas, registrarVidaPassada, salvar } from '../../motor/save';
import { juntarEstatisticas71 } from '../persistencia/copia71';
import { useVida, type ControleVida } from '../useVida';
import { textoDoAviso76 } from '../v76/AvisoConquista76';
import { Conquistas76 } from '../v76/Conquistas76';

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const est = (x: object = {}) => ({ vidasJogadas: 0, totalAnosVividos: 0, maiorIdade: 0, maiorPatrimonio: 0, historico: [], ...x });
const controle = (conquistas76?: object) => ({ estatisticas: est({ conquistas76 }), setTela: vi.fn(), vida: null }) as unknown as ControleVida;

describe('VIDA 76 · a tela das conquistas', () => {
  it('mostra as cinquenta com o desenho do prêmio, e esconde as escondidas até acontecerem', () => {
    render(<Conquistas76 c={controle({ dezoito: { quem: 'Ana', idade: 18 }, reerguer: {} })} />);
    expect(document.body.textContent).toContain('2 de 50');
    let vistas = 0;
    for (const g of GRUPOS76) {
      fireEvent.click(screen.getAllByRole('button').find(b => b.querySelector('b')?.textContent === g.nome)!);
      const li = [...document.querySelectorAll('[data-conquista76]')]; vistas += li.length;
      for (const x of li) expect(!!x.querySelector('svg'), x.getAttribute('data-conquista76')!).toBe(g.id !== 'escondidas' || x.getAttribute('data-feita76') === '1');
      if (g.id === 'idade') expect(document.body.textContent).toContain('Com Ana, aos 18 anos');
    }
    expect(vistas).toBe(50);
    expect(document.body.textContent).toContain('Colado com ouro');
    expect(document.body.textContent).not.toContain('Nenhum ficou de fora');
  });
  it('várias de uma vez viram um aviso só', () => {
    expect(textoDoAviso76(['dezoito'])).toEqual({ titulo: 'Conquista: De maior', texto: 'Chegue aos 18 anos. Libera: Jaqueta da Maioridade.' });
    expect(textoDoAviso76(CONQUISTAS76.slice(0, 5).map(x => x.id)).texto).toContain('e mais 2');
  });
});

describe('VIDA 76 · no controle da vida', () => {
  it('nascer dá a primeira conquista, avisa e libera a peça na vida', async () => {
    const { result } = renderHook(() => useVida());
    await waitFor(() => expect(result.current.pronto).toBe(true), { timeout: 60000 });
    act(() => result.current.nascer({ nome: 'Ana', sobrenome: 'Lima', genero: 'feminino', municipioId: 'recife-pe', semente: 5 }));
    expect(result.current.conquistas76).toEqual(['primeira_vida']);
    expect(result.current.vida!.exclusivos70).toContain('cq76_primeira_vida');
    expect(lerEstatisticas(localStorage).conquistas76).toEqual({ primeira_vida: { quem: 'Ana', idade: 0 } });
  }, 90000);
  it('quem já jogava encontra marcado o que as vidas passadas provam, e a vida aberta é conferida ao continuar', async () => {
    registrarVidaPassada({ id: 'a', nome: 'Rita Lima', idadeMorte: 81, lugar: 'Recife', profissao: '—', patrimonio: 0, causa: 'x', ano: 2090, pais: 'BR' }, localStorage);
    salvar(nova({ semente: 9 }), localStorage);
    const { result } = renderHook(() => useVida());
    await waitFor(() => expect(result.current.pronto).toBe(true), { timeout: 60000 });
    expect(Object.keys(result.current.estatisticas!.conquistas76!).sort()).toEqual(['dezoito', 'oitenta', 'primeira_morte', 'primeira_vida', 'sessenta']);
    expect(result.current.conquistas76).toEqual([]);
    act(() => result.current.continuar());
    expect(result.current.conquistas76).toEqual(['segunda_vida']);
    expect(result.current.vida!.exclusivos70).toEqual(expect.arrayContaining(['cq76_oitenta', 'cq76_segunda_vida']));
  }, 90000);
});

it('a cópia junta as conquistas dos dois aparelhos, e a daqui fica como está', () => {
  const j = juntarEstatisticas71(est({ conquistas76: { casar: { quem: 'Ana' } } }), est({ conquistas76: { casar: { quem: 'Bia' }, filho: {} } }), { pecas: true, livros: false });
  expect(j.conquistas76).toEqual({ casar: { quem: 'Ana' }, filho: {} });
});
