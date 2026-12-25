// @vitest-environment jsdom
/** VIDA 70 · a tela do reality show: a porta, a semana jogada pelos botões e o que vem depois. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import { executar } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { adulto } from '../../motor/__tests__/cenarios';
import { emCurso70, ultima70 } from '../../motor/v70/reality70';
import { Reality70 } from '../v70/Reality70';
import { precarregar } from '../App';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); });
const base = () => { const v = adulto(27, { semente: 9, municipioId: 'sao-paulo-sp' }); v.momento = null; delete v.fila; v.financas.conta = 20_000; v.corpo.saude = 80; v.trabalho.atual = undefined; return v; };
let ultima: Vida;
function Palco({ v0 }: { v0: Vida }) {
  const [v, setV] = useState(v0); ultima = v;
  return <Reality70 vida={v} agir={a => { setV(executar(v, a).vida); return true; }} />;
}
const botao = (n: RegExp) => screen.getAllByRole('button', { name: n })[0];

describe('VIDA 70 · a tela do reality', () => {
  it('quem ninguém conhece se inscreve, e a tela diz que a resposta demora', () => {
    render(<Palco v0={base()} />);
    fireEvent.click(botao(/Um vídeo simples e sincero/));
    expect(ultima.reality70!.inscricao).toBeTruthy(); expect(screen.getByText(/A resposta chega no ano que vem/)).toBeTruthy();
  });
  it('do convite ao fim: prova, situação, gesto, voto, e a fama depois', () => {
    const v = base(); v.reality70 = { passado: [], propostas: [], convite: { t: v.t, formato: 'casa', famoso: false } };
    const { container } = render(<Palco v0={v} />);
    fireEvent.click(botao(/Entrar no "Porta Trancada"/));
    expect(emCurso70(ultima)!.fase).toBe('prova'); expect(screen.getByText('Semana 1')).toBeTruthy();
    fireEvent.click(botao(/Ir com calma/)); expect(emCurso70(ultima)!.fase).toBe('casa');
    expect(screen.getByText('Aconteceu hoje')).toBeTruthy();
    fireEvent.click(botao(/^Conversar/)); expect(emCurso70(ultima)!.energia).toBe(2); expect(screen.getByText(/Energia: 2 de 3/)).toBeTruthy();
    expect(container.textContent).not.toMatch(/undefined|NaN|[{}]/);
    fireEvent.click(botao(/^(Votar em|Indicar)/)); expect(emCurso70(ultima)?.semana === 1 && emCurso70(ultima)?.fase === 'casa').toBe(false);
    if (emCurso70(ultima)) fireEvent.click(botao(/Ver como termina/));
    expect(ultima70(ultima)).toBeTruthy(); expect(screen.getByRole('status').textContent!.length).toBeGreaterThan(20); expect(screen.getByText('O que mudou')).toBeTruthy();
    expect(container.textContent).not.toMatch(/undefined|NaN|[{}]/);
  });
});
