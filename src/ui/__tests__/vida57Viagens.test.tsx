// @vitest-environment jsdom
/** VIDA 57 · fase 7: a aba de viagens nunca fica vazia (o item 134: apareceu vazia aos 34 anos, no celular). */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { Viagens57, resumoDasViagens57 } from '../v57/Viagens57';
import type { Vida } from '../../motor/tipos';

const agir = () => true;
beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const aos = (anos: number, ano = 2024, conta = 500000): Vida => transacao(adulto(Math.max(18, anos), { semente: 741, municipioId: 'campinas-sp' }), x => { x.t = ano * 12; x.eu.tNasc = x.t - anos * 12; x.financas.conta = conta; }).vida;

describe('VIDA 57 · a aba de viagens', () => {
  it('aos 34 anos, em 390 px, a aba abre com uma região já escolhida e destinos na lista', () => {
    Object.defineProperty(window, 'innerWidth', { value: 390, configurable: true });
    const { container } = render(<Viagens57 vida={aos(34)} agir={agir} />);
    const aba = container.querySelector('[data-viagens57="aberta"]')!;
    expect(aba).toBeTruthy();
    expect(Number(aba.getAttribute('data-abertos57'))).toBeGreaterThanOrEqual(100);
    expect(container.querySelector('[role="tab"][aria-selected="true"]')!.textContent).toBe('Brasil · litoral');
    expect(container.querySelectorAll('[data-destino57]').length).toBeGreaterThanOrEqual(10);
    expect(container.textContent).toMatch(/a partir de R\$/);
  });
  it('sem dinheiro a aba continua cheia: o destino abre e o botão diz o que falta', () => {
    const { container } = render(<Viagens57 vida={aos(34, 2024, 50)} agir={agir} />);
    expect(container.querySelectorAll('[data-destino57]').length).toBeGreaterThanOrEqual(10);
    fireEvent.click(container.querySelector('[data-destino57="br_paraty"] button')!);
    const item = container.querySelector('[data-destino57="br_paraty"]')!;
    expect(item.querySelectorAll('[data-meio57]').length).toBeGreaterThanOrEqual(1);
    expect(item.textContent).toMatch(/dias fora de casa/);
  });
  it('sem idade, diz o que falta em vez de sumir', () => {
    const { container } = render(<Viagens57 vida={aos(16)} agir={agir} />);
    expect(container.querySelector('[data-viagens57="porta"]')!.textContent).toMatch(/a partir dos 18 anos: faltam 2 anos/);
  });
  it('o destino fechado aparece na lista, com o motivo e o ano em que reabre, e não abre', () => {
    const v = aos(34, 2020);
    const r = resumoDasViagens57(v);
    expect(r.fechados).toBeGreaterThan(50);
    const { container, getByText } = render(<Viagens57 vida={v} agir={agir} />);
    fireEvent.click(getByText('Europa'));
    const paris = container.querySelector('[data-destino57="eu_paris"]')!;
    expect(paris.getAttribute('data-fechado57')).toBe('1');
    expect(paris.textContent).toMatch(/Fechado: a pandemia: as fronteiras fechadas\. Reabre em 2021\./);
    expect((paris.querySelector('button') as HTMLButtonElement).disabled).toBe(true);
  });
  it('o meio muda com a época: em 1955, navio e avião para a Europa, com os dias de caminho ditos', () => {
    const { container, getByText } = render(<Viagens57 vida={aos(34, 1955)} agir={agir} />);
    fireEvent.click(getByText('Europa'));
    fireEvent.click(container.querySelector('[data-destino57="eu_lisboa"] button')!);
    const item = container.querySelector('[data-destino57="eu_lisboa"]')!;
    expect(item.querySelector('[data-meio57="navio"]')!.textContent).toMatch(/24 dias de caminho, ida e volta/);
    expect(item.querySelector('[data-meio57="aviao"]')).toBeTruthy();
  });
});
