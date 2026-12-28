// @vitest-environment jsdom
/** VIDA 57 · fase 7: a aba de viagens nunca fica vazia (o item 134: apareceu vazia aos 34 anos, no celular). */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { Destino57NaPagina } from '../v57/Viagens57';
import { destinosDaVida57 } from '../../motor/v57/viagem/viagem57';
import type { Vida } from '../../motor/tipos';

const agir = () => true;
beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const aos = (anos: number, ano = 2024, conta = 500000): Vida => transacao(adulto(Math.max(18, anos), { semente: 741, municipioId: 'campinas-sp' }), x => { x.t = ano * 12; x.eu.tNasc = x.t - anos * 12; x.financas.conta = conta; }).vida;

describe('VIDA 57 · a página do destino (a lista é da 73: `viagens.test`)', () => {
  it('o meio muda com a época: em 1955, navio e avião para a Europa, com os dias de caminho ditos', () => {
    const v = aos(34, 1955);
    const { container: item } = render(<Destino57NaPagina vida={v} agir={agir} d={destinosDaVida57(v).find(d => d.id === 'eu_lisboa')!} motivo="ferias" />);
    expect(item.querySelector('[data-meio57="navio"]')!.textContent).toMatch(/24 dias de caminho, ida e volta/);
    expect(item.querySelector('[data-meio57="aviao"]')).toBeTruthy();
  });
});
