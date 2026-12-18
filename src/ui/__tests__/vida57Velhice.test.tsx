// @vitest-environment jsdom
/** VIDA 57 · fase 14 na tela: a semana do aposentado desenhada, as ocupações com o efeito antes, o neto, o dinheiro e os sinais. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto, comFilho } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { Velhice57, cenaDaVelhice57 } from '../v57/Velhice57';

beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const BASE = adulto(68, { semente: 5990 });
const velho = (fn?: (x: Vida) => void): Vida => transacao(BASE, x => {
  (x.trabalho as unknown as { atual?: unknown }).atual = undefined;
  x.trabalho.aposentadoria = { t: x.t - 12, beneficio: 3200 };
  x.financas.conta = 80000; x.momento = null; x.velhice57 = undefined; x.corpo.saude = 60;
  fn?.(x);
}).vida;

describe('VIDA 57 · a velhice na tela', () => {
  it('sem rotina, a semana aparece vazia e a tela pergunta com o que os dias se enchem', () => {
    const v = velho();
    expect(cenaDaVelhice57(v)).toMatchObject({ rotina: [], vazios: 7, pede: true, sinais: 0 });
    const { container } = render(<Velhice57 vida={v} agir={() => true} />);
    const s = container.querySelector('.vel57')!;
    expect(s.getAttribute('data-rotina57')).toBe('vazia');
    expect(s.getAttribute('data-pede57')).toBe('1');
    expect(container.querySelectorAll('[data-dia57]').length).toBe(7);
    expect(container.querySelectorAll('[data-ocupa57="livre"]').length).toBe(7);
    expect(container.querySelector('.vel57__pede')!.textContent).toBe('Os dias estão vazios. Com o que eles se enchem?');
    expect(container.querySelector('svg')!.getAttribute('aria-label')).toBe('A sua semana: nada marcado; 7 dias livres');
    // Oito ocupações, cada uma com o efeito dito no botão.
    const botoes = [...container.querySelectorAll('.vel57__botoes button')];
    expect(botoes.length).toBe(8);
    expect(botoes[2].textContent).toMatch(/^Viajar.*R\$ 6\.000 por ano; humor \+5/);
  });

  it('cada ocupação pinta os seus dias; o que muda na rotina muda no desenho', () => {
    const horta = velho(x => { x.velhice57 = { rotina: ['horta'], desde: anoDe(x.t) }; });
    const c1 = cenaDaVelhice57(horta);
    expect(c1.dias).toEqual(['horta', null, null, 'horta', null, 'horta', null]);
    expect(c1.vazios).toBe(4);
    const duas = velho(x => { x.velhice57 = { rotina: ['horta', 'estudo'], desde: anoDe(x.t) }; });
    const c2 = cenaDaVelhice57(duas);
    expect(c2.dias).toEqual(['horta', 'estudo', null, 'horta', null, 'horta', null]);
    expect(c2.vazios).toBe(3);
    const feitas: Acao[] = [];
    const { container } = render(<Velhice57 vida={duas} agir={a => { feitas.push(a); return true; }} />);
    expect(container.querySelector('.vel57')!.getAttribute('data-rotina57')).toBe('horta,estudo');
    expect(container.querySelector('[data-dia57="0"]')!.getAttribute('data-ocupa57')).toBe('horta');
    expect(container.querySelector('[data-dia57="1"]')!.getAttribute('data-ocupa57')).toBe('estudo');
    expect(container.querySelector('[data-dia57="6"]')!.getAttribute('data-ocupa57')).toBe('livre');
    expect(container.querySelector('.vel57__pede')).toBeNull();
    const tirar = [...container.querySelectorAll('button')].find(b => b.textContent!.startsWith('Tirar: a horta'))!;
    fireEvent.click(tirar);
    expect(feitas).toEqual([{ tipo: 'personalizar', op: { o: 'velhice57', acao: 'rotina', id: 'horta', liga: false } }]);
  });

  it('quatro anos depois a tela pergunta se mantém; o neto, o dinheiro e os sinais aparecem', () => {
    let neto = '';
    const v = velho(x => {
      const f = comFilho(x, 38, { casa: false }); const n = comFilho(x, 7, { casa: false });
      x.vinculos[n.p.id].parentesco = 'neto'; n.p.genitores = [f.p.id]; neto = n.p.id;
      x.velhice57 = { rotina: ['igreja'], desde: anoDe(x.t) - 4, sinais: [anoDe(x.t) - 1] };
    });
    expect(cenaDaVelhice57(v)).toMatchObject({ pede: true, sinais: 1, neto: v.pessoas[neto].nome });
    const { container } = render(<Velhice57 vida={v} agir={() => true} />);
    expect(container.querySelector('.vel57__pede')!.textContent).toBe('Faz 4 anos que a rotina é a mesma. Manter ou trocar?');
    expect([...container.querySelectorAll('button')].some(b => b.textContent!.startsWith('Manter a rotina'))).toBe(true);
    expect(container.querySelector('[data-neto57]')!.getAttribute('data-neto57')).toBe(neto);
    expect(container.querySelector('[data-neto57] h5')!.textContent).toBe(`${v.pessoas[neto].nome}, 7 anos`);
    expect(Number(container.querySelector('[data-fontes57]')!.getAttribute('data-fontes57'))).toBeGreaterThanOrEqual(1);
    expect(container.querySelector('.vel57__dinheiro')!.textContent).toMatch(/por mês/);
    expect(container.querySelector('.vel57__sinais')!.textContent).toMatch(/pôr as coisas em ordem/);
  });

  it('antes dos 60, o painel não aparece', () => {
    expect(render(<Velhice57 vida={adulto(40, { semente: 5991 })} agir={() => true} />).container.innerHTML).toBe('');
  });
});
