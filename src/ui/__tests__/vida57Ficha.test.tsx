// @vitest-environment jsdom
/** VIDA 57 · fase 17 na tela: a régua da pena e da condicional, a folha, os portões com a data, a regra e a chance. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { viradaDoCrime57 } from '../../motor/v57/crime/ficha57';
import { Ficha57, cenaDaFicha57 } from '../v57/Ficha57';

beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const BASE = adulto(30, { semente: 6051 });
type J = NonNullable<Vida['justica']>;
const vida = (fn: (x: Vida) => void): Vida => transacao(BASE, x => { x.crime57 = undefined; x.momento = null; (x.trabalho as unknown as { atual?: unknown }).atual = undefined; fn(x); }).vida;

describe('VIDA 57 · a pena e a volta na tela', () => {
  it('sem ficha, nada aparece; preso, a régua mostra quanto da pena já passou, com os números', () => {
    expect(render(<Ficha57 vida={vida(x => { x.justica = undefined; })} agir={() => true} />).container.innerHTML).toBe('');
    cleanup();
    const preso = vida(x => { x.justica = { antecedentes: [{ t: x.t - 9, categoria: 'fraude', desfecho: 'prisao', anos: 3 }], prisao: { tInicio: x.t - 9, tFim: x.t + 27, regime: 'fechado', penaMeses: 36 } } as J; });
    expect(cenaDaFicha57(preso)).toMatchObject({ fase: 'pena', hoje: 25, pesa: true, linhas: 1, chances: 0 });
    const { container } = render(<Ficha57 vida={preso} agir={() => true} />);
    expect(container.querySelector('.ficha57')!.getAttribute('data-fase57')).toBe('pena');
    expect(container.querySelector('[data-feito57]')!.getAttribute('data-feito57')).toBe('25');
    expect(container.querySelector('[data-feito57]')!.getAttribute('width')).toBe('70');
    expect(container.querySelector('h4')!.textContent).toBe('A pena, em números');
    expect(container.textContent).toMatch(/Pena de 3 anos, em regime fechado\..*Cumpridos: 9 meses\. Faltam: 2 anos e 3 meses\./);
    expect(container.querySelectorAll('.ficha57__folha tbody tr').length).toBe(1);
    expect(container.querySelector('.ficha57__folha tbody tr')!.getAttribute('data-pesa57')).toBe('1');
  });

  it('na condicional, a régua muda de cor, as regras aparecem e a decisão do ano tem o risco escrito', () => {
    const cond = vida(x => { x.justica = { antecedentes: [{ t: x.t - 109, categoria: 'fraude', desfecho: 'prisao', anos: 9 }], tSaida: x.t - 1 } as J; x.t += 12; viradaDoCrime57(x); });
    expect(cenaDaFicha57(cond)).toMatchObject({ fase: 'condicional', caso: 'festa', tornozeleira: true, portoes: ['Viajar', 'Cargo público e carreira de farda', 'Vaga com carteira', 'Visto para viajar', 'Guarda dos filhos'] });
    const feitas: Acao[] = [];
    const { container } = render(<Ficha57 vida={cond} agir={a => { feitas.push(a); return true; }} />);
    expect(container.querySelector('.ficha57__feito--condicional')).not.toBeNull();
    expect(container.querySelector('h4')!.textContent).toBe('A condicional com tornozeleira');
    expect(container.querySelectorAll('.ficha57__regras li').length).toBe(4);
    expect(container.querySelector('[data-caso57]')!.getAttribute('data-caso57')).toBe('festa');
    const botoes = [...container.querySelectorAll('[data-caso57] button')];
    expect(botoes[1].textContent).toMatch(/^Ficar até o fim.*60 em cada 100 vezes o fórum fica sabendo, e são seis meses de volta à cela\.$/);
    fireEvent.click(botoes[0]);
    expect(feitas).toEqual([{ tipo: 'personalizar', op: { o: 'crime57', acao: 'condicional', saida: 'cumprir' } }]);
    expect([...container.querySelectorAll('[data-portao57]')].map(li => li.getAttribute('data-portao57'))).toEqual(['fechado', 'fechado', 'pesa', 'pesa', 'pesa']);
    expect(container.querySelector('[data-portao57] ')!.textContent).toMatch(/^Viajar Na condicional não se sai da comarca\. Até \d{2}\/\d{4}\.$/);
    expect(container.querySelector('[data-chances57]')!.getAttribute('data-chances57')).toBe('3');
  });

  it('livre e reabilitado: a folha fica apagada e os portões somem; na tela da Justiça a folha não se repete', () => {
    const livre = vida(x => { x.justica = { antecedentes: [{ t: x.t - 200, categoria: 'fraude', desfecho: 'prisao', anos: 2, reabilitado: x.t - 12 }], tSaida: x.t - 176 } as J; });
    expect(cenaDaFicha57(livre)).toMatchObject({ fase: 'livre', pesa: false, portoes: [], chances: 0 });
    const { container } = render(<Ficha57 vida={livre} agir={() => true} />);
    expect(container.querySelector('.ficha57__regua')).toBeNull();
    expect(container.querySelector('.ficha57__folha tbody tr')!.getAttribute('data-pesa57')).toBe('0');
    expect(container.querySelector('.ficha57__folha tbody tr')!.textContent).toMatch(/Saiu de circulação em \d{4} \(reabilitação\)\./);
    expect(container.querySelector('.ficha57__portoes')).toBeNull();
    cleanup();
    expect(render(<Ficha57 vida={livre} agir={() => true} semFolha />).container.querySelector('.ficha57__folha')).toBeNull();
  });
});
