// @vitest-environment jsdom
/**
 * VIDA 40 — os projetos de tatuagem se escolhem vendo (cartões) e se montam (um desenho por região, fundo e cor).
 */
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { executar, type Acao } from '../../motor/acoes';
import { EstudioDeTatuagem } from '../jogo/Tatuagens';
import { MODELOS_DE_COMPOSICAO } from '../../motor/dados/tatuagens';
import type { Vida } from '../../motor/tipos';

afterEach(cleanup);
const rica = (): Vida => transacao(adulto(30, { semente: 4040, municipioId: 'sao-paulo-sp' }), x => { x.financas.conta = 900_000; x.momento = null; }).vida;

describe('VIDA 40 · projetos de tatuagem', () => {
  it('os projetos do estúdio aparecem como cartões, com filtro por tipo', () => {
    render(<EstudioDeTatuagem vida={rica()} agir={() => true} />);
    fireEvent.click(screen.getByRole('tab', { name: 'Projetos' }));
    const grade = screen.getByRole('radiogroup', { name: 'Projeto' });
    expect(within(grade).getAllByRole('radio')).toHaveLength(MODELOS_DE_COMPOSICAO.length);
    fireEvent.click(screen.getByRole('button', { name: /^Costas/ }));
    const costas = within(screen.getByRole('radiogroup', { name: 'Projeto' })).getAllByRole('radio');
    expect(costas.length).toBe(MODELOS_DE_COMPOSICAO.filter(m => m.tipo === 'costas').length);
    fireEvent.click(costas[0]);
    expect(costas[0].getAttribute('aria-checked')).toBe('true');
  });

  it('montar o seu: escolher desenhos por região e fazer cria a composição com o nome dado', () => {
    let v = rica();
    const agir = (a: Acao) => { v = executar(v, a).vida; rerender(<EstudioDeTatuagem vida={v} agir={agir} />); return true; };
    const { rerender } = render(<EstudioDeTatuagem vida={v} agir={agir} />);
    fireEvent.click(screen.getByRole('tab', { name: 'Projetos' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Montar o seu' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Meia manga' }));
    const regioes = within(screen.getByRole('radiogroup', { name: 'Região do projeto' })).getAllByRole('radio');
    for (const r of regioes.slice(0, 2)) {
      fireEvent.click(r);
      const cat = screen.getByRole('radiogroup', { name: /^Desenhos para/ });
      fireEvent.click(within(cat).getAllByRole('radio')[0]);
    }
    fireEvent.change(screen.getByRole('textbox', { name: /Nome do projeto/ }), { target: { value: 'Meu braço' } });
    fireEvent.click(screen.getByRole('button', { name: /Fazer o projeto/ }));
    expect(v.eu.composicoes).toHaveLength(1);
    expect((v.eu.tatuagens ?? []).length).toBeGreaterThanOrEqual(2);
  });
});
