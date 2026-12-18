// @vitest-environment jsdom
/** VIDA 57 · fases 13 e 14 na tela: a ficha do filho adulto, o pedido por decidir e o papel do testamento. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto, comFilho } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { executar, type Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { FilhoAdulto57, PendenciasDaFamilia57, Testamento57, cenaDoTestamento57 } from '../v57/Familia57';

beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const BASE = adulto(66, { semente: 5971 });
function familia(fn?: (x: Vida, a: string, b: string) => void): { v: Vida; a: string; b: string } {
  let a = '', b = '';
  const v = transacao(BASE, x => {
    x.financas.conta = 400000; x.financas.negativado = false; x.momento = null; x.familia57 = undefined;
    for (const id of Object.keys(x.vinculos)) if (x.vinculos[id].parentesco === 'filho' || x.vinculos[id].romance) delete x.vinculos[id];
    const fa = comFilho(x, 34, { casa: false }); const fb = comFilho(x, 30, { casa: false, genero: 'feminino' });
    fa.p.ocupacao = 'desempregado'; fa.p.renda = 0; fb.p.ocupacao = 'professora'; fb.p.renda = 4200;
    a = fa.p.id; b = fb.p.id;
    fn?.(x, a, b);
  }).vida;
  return { v, a, b };
}
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'familia57', ...op } } as unknown as Acao);

describe('VIDA 57 · a família na tela', () => {
  it('a ficha do filho adulto mostra o que faz, onde mora, com quem vive e o que lembra', () => {
    const { v, a } = familia((x, fa) => { x.familia57 = { memoria: { [fa]: { atendidos: [], negados: [{ tipo: 'dinheiro', ano: 2031 }] } } }; });
    const { container } = render(<FilhoAdulto57 vida={v} p={v.pessoas[a]} />);
    const s = container.querySelector('[data-filho57]')!;
    expect(s.getAttribute('data-filho57')).toBe(a);
    expect(s.querySelector('h5')!.textContent).toBe(`A vida de ${v.pessoas[a].nome}, aos 34 anos`);
    expect([...s.querySelectorAll('.fam57__dados li')].map(li => li.textContent)).toEqual(['O que fazDesempregado', 'Onde moraMora na mesma cidade que você', 'Com quemVive sozinho', 'FilhosNão tem']);
    expect(s.querySelector('.fam57__lembra')!.textContent).toBe('Você negou em 2031 (dinheiro).');
    expect(s.textContent).toMatch(/Se a sua saúde faltar, pesa na decisão de .*: .*o que você negou \(2031\)/);
    // Criança não tem esta ficha.
    const { v: v2 } = familia(x => { comFilho(x, 9, { casa: true }); });
    const crianca = Object.values(v2.vinculos).map(q => v2.pessoas[q.pessoaId]).find(p => p && v2.t - p.tNasc < 12 * 12)!;
    cleanup();
    expect(render(<FilhoAdulto57 vida={v2} p={crianca} />).container.innerHTML).toBe('');
  });

  it('o pedido aparece com o efeito de cada saída, e o botão manda a escolha', () => {
    const { v } = familia((x, a) => { x.familia57 = { caso: { tipo: 'dinheiro', filho: a, t: x.t, valor: 12000 } }; });
    const feitas: Acao[] = [];
    const { container } = render(<PendenciasDaFamilia57 vida={v} agir={q => { feitas.push(q); return true; }} />);
    expect(container.querySelector('[data-caso57]')!.getAttribute('data-caso57')).toBe('dinheiro');
    const botoes = [...container.querySelectorAll('button')];
    expect(botoes.length).toBe(3);
    expect(botoes[0].textContent).toMatch(/Dar o valor inteiro.*R\$\s?12\.000 saem da sua conta\. Proximidade \+8/);
    expect(botoes[2].textContent).toMatch(/Dizer que não.*Proximidade −8, tensão \+10/);
    fireEvent.click(botoes[0]);
    expect(feitas).toEqual([P({ acao: 'caso', saida: 'sim' })]);
    cleanup();
    expect(render(<PendenciasDaFamilia57 vida={familia().v} agir={() => true} />).container.innerHTML).toBe('');
  });

  it('o papel do testamento mostra a parte de cada herdeiro em reais, e a barra muda quando o testamento muda', () => {
    const { v, a, b } = familia();
    const sem = cenaDoTestamento57(v);
    expect(sem).toMatchObject({ escrito: false, carta: false });
    expect(sem.partes.length).toBe(2);
    expect(Math.abs(sem.partes[0].valor - sem.partes[1].valor)).toBeLessThanOrEqual(1);
    const r1 = render(<Testamento57 vida={v} agir={() => true} />);
    expect(r1.container.querySelector('[data-testamento57]')!.getAttribute('data-testamento57')).toBe('sem');
    expect(r1.container.querySelector('.fam57__cabeca')!.textContent).toMatch(/^Sem testamento/);
    const larg = (c: HTMLElement, nome: string) => (c.querySelector(`[data-parte57="${nome}"] i`) as HTMLElement).style.width;
    expect(larg(r1.container, v.pessoas[a].nome)).toBe('100%');
    expect(larg(r1.container, v.pessoas[b].nome)).toBe('100%');
    expect(r1.container.textContent).toMatch(/Aqui a lei deixa dispor de 50% da herança/);
    cleanup();
    const fav = executar(v, P({ acao: 'testamento', modelo: 'favorecer', pessoaId: a })).vida;
    const cena = cenaDoTestamento57(fav);
    expect(cena).toMatchObject({ escrito: true, modelo: 'favorecer' });
    const pa = cena.partes.find(q => q.nome === fav.pessoas[a].nome)!.valor, pb = cena.partes.find(q => q.nome === fav.pessoas[b].nome)!.valor;
    expect(pa / (pa + pb)).toBeCloseTo(0.75, 2);
    const r2 = render(<Testamento57 vida={fav} agir={() => true} />);
    expect(r2.container.querySelector('[data-testamento57]')!.getAttribute('data-testamento57')).toBe('favorecer');
    expect(larg(r2.container, fav.pessoas[a].nome)).toBe('100%');
    expect(larg(r2.container, fav.pessoas[b].nome)).toBe('33%');
    expect(r2.container.textContent).toContain('Rasgar o testamento');
    // Quem já é o favorecido não aparece de novo para favorecer.
    expect([...r2.container.querySelectorAll('button')].some(x => x.textContent!.startsWith(`Favorecer ${fav.pessoas[a].nome}`))).toBe(false);
    cleanup();
    const carta = executar(fav, P({ acao: 'carta', carta: 'pedido' })).vida;
    expect(render(<Testamento57 vida={carta} agir={() => true} />).container.querySelector('.fam57__carta')!.textContent).toMatch(/não briguem por causa disto/);
  });

  it('antes dos 50 e sem testamento, o papel não aparece', () => {
    const jovem = transacao(adulto(30, { semente: 5972 }), x => { x.familia57 = undefined; }).vida;
    expect(render(<Testamento57 vida={jovem} agir={() => true} />).container.innerHTML).toBe('');
  });
});
