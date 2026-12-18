// @vitest-environment jsdom
/** VIDA 57 · fase 15 na tela: a sua rua desenhada, o motivo do valor, o que você fez, o que a cidade lembra e a volta. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import type { Imovel, Vida } from '../../motor/tipos';
import { aplicarFatoDoBairro57, viradaDaCidade57 } from '../../motor/v57/cidade/cidade57';
import { Cidade57, cenaDaCidade57 } from '../v57/Cidade57';

beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const BASE = adulto(40, { semente: 6011 });
const dono = (fn?: (x: Vida) => void): Vida => transacao(BASE, x => {
  x.cidade57 = undefined; x.momento = null;
  x.financas.bens = x.financas.bens.filter(b => b.tipo !== 'imovel');
  x.financas.bens.push({ id: 'casa57', tipo: 'imovel', modeloId: 'apto_1q', nome: 'apartamento de um quarto', valor: 200000, precoPago: 180000, tCompra: x.t - 96, municipioId: x.moradia.municipioId, estado: 80, indiceBairro: 1 } as Imovel);
  fn?.(x);
}).vida;
const casa = (x: Vida) => x.financas.bens.find(b => b.id === 'casa57') as Imovel;

describe('VIDA 57 · a cidade na tela', () => {
  it('sem nada seu na cidade, o painel não aparece', () => {
    const v = transacao(BASE, x => { x.cidade57 = undefined; x.financas.bens = x.financas.bens.filter(b => b.tipo !== 'imovel'); }).vida;
    expect(render(<Cidade57 vida={v} />).container.innerHTML).toBe('');
  });

  it('a casa aparece na rua; o que o bairro fez vira seta e número, e o motivo do valor vem escrito', () => {
    const v0 = dono();
    expect(cenaDaCidade57(v0)).toMatchObject({ casas: [{ id: 'casa57', saldo: 0, fatos: [] }], marcas: [], memoria: 0 });
    const r0 = render(<Cidade57 vida={v0} />);
    expect(r0.container.querySelector('[data-casa57]')!.getAttribute('data-saldo57')).toBe('0');
    expect(r0.container.querySelector('.cid57__seta')).toBeNull();
    expect(r0.container.textContent).toContain('O bairro muda com os anos');
    cleanup();
    const v = transacao(v0, x => { aplicarFatoDoBairro57(x, casa(x), 'metro'); aplicarFatoDoBairro57(x, casa(x), 'enchente'); }).vida;
    expect(cenaDaCidade57(v).casas).toEqual([{ id: 'casa57', saldo: 6, fatos: ['metro', 'enchente'] }]);
    const { container } = render(<Cidade57 vida={v} />);
    expect(container.querySelector('[data-casa57]')!.getAttribute('data-saldo57')).toBe('6');
    expect(container.querySelector('.cid57__seta--sobe')).not.toBeNull();
    expect(container.querySelector('[data-casa57] text')!.textContent).toBe('+6%');
    const linhas = [...container.querySelectorAll('[data-porque57="casa57"] li')].map(li => li.textContent);
    expect(linhas.length).toBe(5);
    expect(linhas[1]).toMatch(/abriu uma estação de metrô a três quadras \(\+12% no bairro\)/);
    expect(linhas[4]).toMatch(/^Hoje vale R\$/);
    cleanup();
    const cai = transacao(v0, x => { aplicarFatoDoBairro57(x, casa(x), 'violencia'); }).vida;
    const r2 = render(<Cidade57 vida={cai} />);
    expect(r2.container.querySelector('.cid57__seta--desce')).not.toBeNull();
    expect(r2.container.querySelector('[data-casa57] text')!.textContent).toBe('−9%');
  });

  it('o negócio aberto aparece inteiro; fechado, fica em contorno tracejado; a volta e a memória aparecem', () => {
    const aberto = dono(x => { x.caminhos.negocio = { tipo: 'padaria', nome: 'Padaria Sol', ocupacaoId: 'dono_negocio', tInicio: x.t - 48, capital: 1, clientela: 50 } as never; viradaDaCidade57(x); });
    const r1 = render(<Cidade57 vida={aberto} />);
    expect(r1.container.querySelector('[data-marca57="loja"]')!.getAttribute('data-fechada57')).toBe('0');
    expect(r1.container.querySelector('svg')!.getAttribute('aria-label')).toBe('A sua rua: 1 imóvel e 1 marca sua na cidade');
    expect(r1.container.textContent).toMatch(/O seu negócio, Padaria Sol \(desde \d{4}\)/);
    cleanup();
    const natal = BASE.moradia.municipioId;
    const voltou = transacao(aberto, x => {
      x.caminhos.negocio = undefined; x.moradia.municipioId = 'curitiba-pr';
      for (let k = 0; k < 8; k++) { x.t += 12; viradaDaCidade57(x); }
      x.moradia.municipioId = natal; x.t += 12; viradaDaCidade57(x);
      x.cidade57!.memoria = [{ ano: 2040, municipioId: natal, texto: 'Filho da terra, você jogou a Copa do Mundo de 2038.', chave: 't' }];
    }).vida;
    expect(cenaDaCidade57(voltou)).toMatchObject({ marcas: [{ tipo: 'loja', fechada: true }], memoria: 1, volta: 9 });
    const { container } = render(<Cidade57 vida={voltou} />);
    expect(container.querySelector('[data-marca57="loja"]')!.getAttribute('data-fechada57')).toBe('1');
    expect(container.querySelector('.cid57__predio--fechado')).not.toBeNull();
    expect(container.querySelector('[data-volta57]')!.getAttribute('data-volta57')).toBe('9');
    expect(container.querySelector('[data-volta57] h5')!.textContent).toMatch(/^A volta, depois de 9 anos \(\d{4}\)$/);
    expect(container.textContent).toContain('Filho da terra, você jogou a Copa do Mundo de 2038.');
    expect(container.textContent).toMatch(/Onde foi o seu negócio, Padaria Sol/);
  });
});
