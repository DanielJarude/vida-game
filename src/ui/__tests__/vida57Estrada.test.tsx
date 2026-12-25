// @vitest-environment jsdom
/** VIDA 57 · fase 6: a estrada na tela. O desenho muda com a compra, a revisão vencida, a quebra e o frete; a conta do frete aparece antes. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { beforeAll, describe, expect, it } from 'vitest';
import { precarregar } from '../App';
import { fireEvent, render } from '@testing-library/react';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { dinheiro } from '../../motor/texto';
import { fazerEstrada57, fretesDoAno57, pesados57, sobraDoFrete57, type OpEstrada57 } from '../../motor/v57/estrada/estrada57';
import { Estrada57, cenaDoPatio57 } from '../v57/Estrada57';
import type { Vida } from '../../motor/tipos';
import { abrirProduto69 } from './lojas69';

const E = (o: Record<string, unknown>) => ({ o: 'estrada57', ...o }) as OpEstrada57;
const base = (): Vida => transacao(adulto(30, { semente: 651, municipioId: 'campinas-sp' }), x => {
  if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh');
  x.fatos['cnh57_t'] = x.t - 60; x.trabalho.atual = undefined; x.financas.conta = 3000000; x.financas.negativado = false;
}).vida;
const com = (v: Vida, ...ops: OpEstrada57[]) => transacao(v, x => { for (const o of ops) fazerEstrada57(x, o); }).vida;
const agir = () => true;
beforeAll(async () => { await precarregar(); });

describe('VIDA 57 · a estrada na tela', () => {
  it('quem não tem nada a ver com a estrada vê só a porta de entrada, que abre a loja e a habilitação', () => {
    const { container, getByText } = render(<Estrada57 vida={base()} agir={agir} sempre />);
    expect(container.querySelector('[data-estrada57="porta"]')).toBeTruthy();
    expect(container.querySelector('[data-patio57]')).toBeNull();
    fireEvent.click(getByText(/A estrada: trabalhar com caminhão/));
    expect(container.querySelector('[data-patio57]')!.getAttribute('data-veiculos57')).toBe('0');
    expect(container.querySelectorAll('[data-cat57]').length).toBe(3);
    expect(container.querySelector('[data-cat57="E"]')!.textContent).toMatch(/Falta:.*categoria C/);
    fireEvent.click(getByText('Comprar um caminhão, uma van ou um ônibus'));
    expect(container.textContent).toMatch(/Todos os veículos/);
    const pagina = abrirProduto69(container, 'leve');
    expect(pagina.textContent).toMatch(/Zero quilômetro/);
    fireEvent.click(getByText('Financiar'));
    expect(container.textContent).toMatch(/Entrada, hoje.*Parcela.*× 48/);
  });
  it('comprar põe o veículo no pátio com a carroceria certa', () => {
    let v = com(base(), E({ acao: 'comprar', modelo: 'toco', idade: 6 }));
    const r = render(<Estrada57 vida={v} agir={agir} />);
    expect(r.container.querySelectorAll('[data-carroceria57]').length).toBe(1);
    expect(r.container.querySelector('[data-carroceria57="toco"]')).toBeTruthy();
    v = com(v, E({ acao: 'comprar', modelo: 'rodoviario', idade: 0 }));
    r.rerender(<Estrada57 vida={v} agir={agir} />);
    expect(r.container.querySelector('[data-carroceria57="rodoviario"]')).toBeTruthy();
    expect(r.container.querySelector('[data-patio57]')!.getAttribute('data-veiculos57')).toBe('2');
    expect(r.container.querySelector('figcaption')!.textContent).toMatch(/caminhão toco, ônibus rodoviário/i);
  });
  it('a revisão vencida acende a luz; a revisão apaga', () => {
    let v = com(base(), E({ acao: 'comprar', modelo: 'truck', idade: 0 }));
    expect(cenaDoPatio57(v)[0].luz).toBe(false);
    v = transacao(v, x => { x.estrada57!.veiculos[0].km += 50000; }).vida;
    const r = render(<Estrada57 vida={v} agir={agir} />);
    expect(r.container.querySelectorAll('.estrada57__luz').length).toBe(1);
    expect(r.container.textContent).toMatch(/revisão vencida/);
    v = com(v, E({ acao: 'revisar', id: pesados57(v)[0].id }));
    r.rerender(<Estrada57 vida={v} agir={agir} />);
    expect(r.container.querySelectorAll('.estrada57__luz').length).toBe(0);
  });
  it('quebrado, o veículo vai para o acostamento com o triângulo, e só aparece o conserto', () => {
    let v = com(base(), E({ acao: 'comprar', modelo: 'toco', idade: 0 }));
    v = transacao(v, x => { x.estrada57!.veiculos[0].quebrado = { custo: 5400 }; }).vida;
    const r = render(<Estrada57 vida={v} agir={agir} />);
    expect(r.container.querySelector('.estrada57__veiculo--parado')).toBeTruthy();
    expect(r.container.querySelector('.estrada57__triangulo')).toBeTruthy();
    expect(r.container.textContent).toMatch(/Pagar o conserto/);
    expect(r.container.querySelectorAll('[data-frete57]').length).toBe(0);
    v = com(v, E({ acao: 'consertar', id: pesados57(v)[0].id }));
    r.rerender(<Estrada57 vida={v} agir={agir} />);
    expect(r.container.querySelector('.estrada57__triangulo')).toBeNull();
    expect(r.container.querySelectorAll('[data-frete57]').length).toBe(3);
  });
  it('a conta do frete aparece inteira antes da escolha, com a sobra que o motor paga e a chance de quebra', () => {
    const v = com(base(), E({ acao: 'comprar', modelo: 'toco', idade: 0 }));
    const { container } = render(<Estrada57 vida={v} agir={agir} />);
    const fs = fretesDoAno57(v, pesados57(v)[0]);
    const itens = container.querySelectorAll('[data-frete57]');
    expect(itens.length).toBe(3);
    fs.forEach((f, k) => {
      const t = itens[k].textContent!;
      expect(t).toContain(dinheiro(f.bruto));
      expect(t).toContain(dinheiro(f.diesel));
      expect(t).toContain(dinheiro(sobraDoFrete57(f)));
      expect(t).toMatch(/Quebra no caminho: .*em dez/);
    });
  });
  it('o frete feito vira rota no mapa do ano; o que não chegou aparece cortado', () => {
    let v = com(base(), E({ acao: 'comprar', modelo: 'toco', idade: 0 }));
    v = transacao(v, x => { x.estrada57!.rotas.push({ carga: 'seca', rota: 'estado', ok: true }, { carga: 'graos', rota: 'longa', ok: false }); }).vida;
    const { container } = render(<Estrada57 vida={v} agir={agir} />);
    expect(container.querySelectorAll('.estrada57__rota').length).toBe(2);
    expect(container.querySelectorAll('.estrada57__rota--falhou').length).toBe(1);
    expect(container.querySelector('figcaption')!.textContent).toMatch(/2 rotas neste ano, 1 sem chegar/);
  });
  it('o caso da estrada aparece com as saídas e o efeito de cada uma', () => {
    let v = com(base(), E({ acao: 'comprar', modelo: 'toco', idade: 0 }));
    v = transacao(v, x => { x.estrada57!.caso = { id: 'e57_balanca', frete: fretesDoAno57(x, x.estrada57!.veiculos[0])[0] }; }).vida;
    const { container } = render(<Estrada57 vida={v} agir={agir} />);
    const caso = container.querySelector('[data-caso57="e57_balanca"]')!;
    expect(caso.textContent).toMatch(/O peso a mais/);
    expect(caso.textContent).toMatch(/Uma em três: a balança está aberta/);
    expect(caso.querySelectorAll('button').length).toBe(2);
  });
});
