// @vitest-environment jsdom
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import { adulto } from '../../motor/__tests__/cenarios';
import { livroDaVida70, CAPITULOS_NO_MAXIMO70 } from '../../motor/sistemas/livroDaVida70';
import { conquistasDaVida70 } from '../../motor/sistemas/conquistas70';
import { lerEstatisticas, registrarDesbloqueio70, registrarVidaPassada } from '../../motor/save';
import { guardarLivro70, lerEstante70, LIVROS_NA_ESTANTE70 } from '../persistencia/estante70';
import { Desafios70 } from '../v70/Desafios70';
import { LivroDaVida70 } from '../v70/LivroDaVida70';
import { ROSTOS70 } from '../v70/rostosDesafio70';
import { DESAFIOS70 } from '../../motor/dados/desafios70';
import { montarDesafio70 } from '../../motor/v70/desafios70';
import { Vidas } from '../telas/Vidas';
import { carregarMotor } from '../motor';
import { useVida, type ControleVida } from '../useVida';

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const vida = () => adulto(40, { semente: 7070 });
const controle = (x: object = {}) => ({ estatisticas: { vidasJogadas: 0, totalAnosVividos: 0, maiorIdade: 0, maiorPatrimonio: 0, historico: [] }, salva: null, espaco: 1, espacos: [null, null, null], escolherEspaco: vi.fn(), pronto: true, setTela: vi.fn(), comecarDesafio70: vi.fn(async () => true), ...x }) as unknown as ControleVida;

describe('VIDA 70 · desbloqueios', () => {
  it('a peça liberada fica guardada, uma vez só, e sobrevive ao registro de outra vida', () => {
    registrarDesbloqueio70('ex70_cometa', localStorage); registrarDesbloqueio70('ex70_cometa', localStorage); registrarDesbloqueio70('inventada', localStorage);
    expect(lerEstatisticas(localStorage).desbloqueios).toEqual(['ex70_cometa']);
    registrarVidaPassada({ id: 'a', nome: 'Rita Lima', idadeMorte: 80, lugar: 'Recife', profissao: '—', patrimonio: 0, causa: 'infarto', ano: 2090 }, localStorage);
    expect(lerEstatisticas(localStorage).desbloqueios).toEqual(['ex70_cometa']);
    expect(lerEstatisticas(localStorage).vidasJogadas).toBe(1);
  });
});
describe('VIDA 70 · a tela das Vidas Desafio', () => {
  it('mostra as primeiras, abre uma e começa', () => {
    const c = controle(); render(<Desafios70 c={c} />);
    fireEvent.click(screen.getByRole('tab', { name: 'As primeiras' }));
    const b = screen.getAllByRole('button').filter(x => x.closest('.desafios70__lista'));
    expect(b).toHaveLength(8);
    fireEvent.click(b[0]);
    fireEvent.click(screen.getByRole('button', { name: 'Viver esta vida' }));
    expect(c.comecarDesafio70).toHaveBeenCalledTimes(1);
  });
  it('avisa quando a vida do espaço vai ser substituída', () => {
    render(<Desafios70 c={controle({ salva: { nome: 'Rita', idade: 30, morta: false }, espacos: [null, { nome: 'Bia', idade: 9 }, { nome: 'Léo', idade: 40 }] })} />);
    fireEvent.click(screen.getAllByRole('button').filter(x => x.closest('.desafios70__lista'))[0]);
    fireEvent.click(screen.getByRole('button', { name: 'Viver esta vida' }));
    expect(document.body.textContent).toContain('Começar na Vida 1 apaga a vida que está lá.'); expect(document.body.textContent).toContain('Rita');
  });
});
describe('VIDA 70 · os rostos dos desafios', () => {
  // VIDA 71: com o motor inteiro, como na tela (os sistemas extras e os países mudam a vida que se monta).
  beforeAll(async () => { await carregarMotor(); });
  it('a lista mostra o rosto de quem se vai jogar', () => {
    // O começo da vida veste o rosto da ficha (`useVida`), igual em todo aparelho; a pele continua a da família que se montou.
    expect(Object.keys(ROSTOS70).sort()).toEqual(DESAFIOS70.map(d => d.id).sort());
    for (const d of DESAFIOS70) expect(ROSTOS70[d.id].visual.pele, d.id).toBe(montarDesafio70(d.id).eu.visual.pele);
  });
  it('quem começa um desafio nasce com o rosto da ficha', async () => {
    const h = renderHook(() => useVida()); await waitFor(() => expect(h.result.current.pronto).toBe(true));
    await act(async () => { expect(await h.result.current.comecarDesafio70('parque', () => undefined)).toBe(true); });
    expect(h.result.current.vida!.eu.visual).toEqual(ROSTOS70.parque.visual);
  });
});
describe('VIDA 70 · o livro e a estante', () => {
  it('o livro tem capítulos em ordem, sem frase repetida, e é pequeno', () => {
    const l = livroDaVida70(vida());
    expect(l.capitulos.length).toBeGreaterThan(1); expect(l.capitulos.length).toBeLessThanOrEqual(CAPITULOS_NO_MAXIMO70);
    const ts = l.capitulos.flatMap(c => c.textos);
    expect(new Set(ts).size).toBe(ts.length);
    expect(JSON.stringify(l)).not.toMatch(/undefined|NaN/);
    expect(JSON.stringify(l).length).toBeLessThan(16000);
  });
  it('as conquistas vêm em ordem e sem repetir', () => {
    const cs = conquistasDaVida70(vida());
    expect(cs.map(c => c.t)).toEqual([...cs.map(c => c.t)].sort((a, b) => a - b));
    expect(new Set(cs.map(c => c.texto + c.ano)).size).toBe(cs.length);
  });
  it('vira as páginas até o fim', () => {
    const l = livroDaVida70(vida()); render(<LivroDaVida70 livro={l} />);
    for (let k = 0; k < l.capitulos.length + 1; k++) fireEvent.click(screen.getByRole('button', { name: 'Virar a página' }));
    expect((screen.getByRole('button', { name: 'Virar a página' }) as HTMLButtonElement).disabled).toBe(true);
    expect(document.body.textContent).toContain(l.fim);
  });
  it('a estante guarda até o limite, o mais novo primeiro, e aguenta lixo', () => {
    const l = livroDaVida70(vida());
    for (let k = 0; k < 27; k++) guardarLivro70({ ...l, id: `x${k}`, nome: `Vida ${k}` });
    expect(lerEstante70()).toHaveLength(LIVROS_NA_ESTANTE70); expect(lerEstante70()[0].nome).toBe('Vida 26');
    render(<Vidas c={controle()} />);
    fireEvent.click(screen.getByRole('button', { name: /Vida 26/ }));
    expect(screen.getByRole('button', { name: 'Virar a página' })).toBeTruthy();
    localStorage.setItem('VIDA_ESTANTE_V1', '{quebrado'); expect(lerEstante70()).toEqual([]);
  });
});
