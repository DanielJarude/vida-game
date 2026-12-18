// @vitest-environment jsdom
/** VIDA 57 · fase 12 na tela: a trilha das fases, o combinado da casa, a crise e o caso por decidir. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto, comParceiro } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { antesDeTerminar57 } from '../../motor/v57/casal/casal57';
import { Casal57, PendenciasDoCasal57, cenaDoCasal57 } from '../v57/Casal57';

beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const BASE = adulto(38, { semente: 5899 });
function casal(fn?: (x: Vida, parId: string) => void, estagio: 'namoro' | 'casamento' = 'casamento'): { v: Vida; nome: string; parId: string } {
  let nome = '', parId = '';
  const v = transacao(BASE, x => {
    x.trabalho.atual = { ocupacaoId: 'tecnico_publico', empregador: 'Prefeitura', contrato: 'servidor', salario: 6000, tInicio: x.t - 60, desempenho: 70, carga: 'integral', municipioId: x.moradia.municipioId } as never;
    x.financas.conta = 50000; x.momento = null; x.casal57 = undefined;
    const { p } = comParceiro(x, { estagio, anos: 9 });
    p.renda = 3000; nome = p.nome; parId = p.id;
    fn?.(x, parId);
  }).vida;
  return { v, nome, parId };
}

describe('VIDA 57 · a relação longa na tela', () => {
  it('a trilha mostra as fases com o ano, e a de hoje fica marcada', () => {
    const { v, nome } = casal();
    const { container } = render(<Casal57 vida={v} agir={() => true} />);
    expect(cenaDoCasal57(v)).toMatchObject({ fase: 'rotina', trilha: ['namoro', 'primeiros_anos', 'rotina'], emCrise: false, contas: 'junto', casa: 'dividido', pesa: 'ninguem' });
    expect(container.querySelector('.casal57')!.getAttribute('data-fase57')).toBe('rotina');
    expect(container.querySelector('h4')!.textContent).toBe('Os anos de rotina');
    expect(container.querySelectorAll('[data-passo57]').length).toBe(3);
    expect(container.querySelector('[data-hoje57="1"]')!.getAttribute('data-passo57')).toBe('rotina');
    expect(container.querySelector('.casal57__linha')!.getAttribute('data-quebrada57')).toBe('0');
    expect(container.querySelector('svg')!.getAttribute('aria-label')).toMatch(/^O caminho até aqui: Namoro \(\d{4}\), Os primeiros anos de casamento \(\d{4}\), Os anos de rotina \(\d{4}\)$/);
    expect(container.querySelector('section')!.getAttribute('aria-label')).toBe(`A relação com ${nome}`);
  });

  it('o combinado mostra a escolha de hoje, as outras com o efeito antes, e o botão manda a escolha certa', () => {
    const { v, nome } = casal();
    const mandadas: Acao[] = [];
    const { container, getByText } = render(<Casal57 vida={v} agir={a => { mandadas.push(a); return true; }} />);
    expect(container.querySelector('.casal57__combinado')!.textContent).toMatch(/Quem paga as contas: Tudo junto/);
    expect(container.querySelector('.casal57__combinado')!.textContent).toMatch(/A casa e os filhos: Dividido/);
    expect(container.querySelectorAll('.casal57__combinado button').length).toBe(6);
    expect(getByText(`${nome} paga tudo`).closest('button')!.textContent).toMatch(/a tensão sobe 6 por ano/);
    fireEvent.click(getByText('Meio a meio'));
    fireEvent.click(getByText(`Fica com ${nome}`));
    expect(mandadas).toEqual([{ tipo: 'personalizar', op: { o: 'casal57', acao: 'contas', valor: 'meio' } }, { tipo: 'personalizar', op: { o: 'casal57', acao: 'casa', valor: 'par' } }]);
  });

  it('enquanto o combinado pesar na outra pessoa, o aviso fica na tela e a moldura muda', () => {
    const { v, nome } = casal((x, parId) => { x.casal57 = { par: parId, contas: 'par', casa: 'par' }; });
    const { container } = render(<Casal57 vida={v} agir={() => true} />);
    expect(cenaDoCasal57(v).pesa).toBe('par');
    expect(container.querySelector('.casal57__combinado')!.getAttribute('data-pesa57')).toBe('par');
    expect(container.querySelectorAll('.casal57__aviso').length).toBe(2);
    expect(container.querySelector('.casal57__aviso')!.textContent).toMatch(new RegExp(`^Pesa em ${nome}: .* A tensão sobe 6 por ano enquanto for assim\\.$`));
  });

  it('na crise, a linha fica tracejada, a fase muda de nome e as quatro saídas aparecem com o prazo', () => {
    const { v, nome } = casal((x, parId) => { antesDeTerminar57(x, x.pessoas[parId], x.vinculos[parId]); });
    const mandadas: Acao[] = [];
    const { container, getByText } = render(<Casal57 vida={v} agir={a => { mandadas.push(a); return true; }} />);
    expect(cenaDoCasal57(v)).toMatchObject({ fase: 'crise', emCrise: true });
    expect(container.querySelector('h4')!.textContent).toBe('A crise');
    expect(container.querySelector('.casal57__linha')!.getAttribute('data-quebrada57')).toBe('1');
    const crise = container.querySelector('[data-crise57="1"]')!;
    expect(crise.textContent).toMatch(new RegExp(`Há 12 meses para mudar isso; depois, ${nome} decide\\.`));
    expect(crise.querySelectorAll('button').length).toBe(4);
    fireEvent.click(getByText('Fazer terapia de casal'));
    expect(mandadas).toEqual([{ tipo: 'personalizar', op: { o: 'casal57', acao: 'crise', saida: 'terapia' } }]);
    cleanup();
    // No alto da tela Pessoas, só o que espera resposta.
    const alto = render(<PendenciasDoCasal57 vida={v} agir={() => true} />);
    expect(alto.container.querySelector('[data-crise57="1"]')).toBeTruthy();
    expect(alto.container.querySelector('.casal57__combinado')).toBeNull();
  });

  it('o caso por decidir mostra as saídas com o efeito e o custo; sem nada pendente, o alto da tela fica vazio', () => {
    const { v } = casal((x, parId) => { x.casal57 = { par: parId, caso: { id: 'data_esquecida', t: x.t } }; });
    const { container } = render(<PendenciasDoCasal57 vida={v} agir={() => true} />);
    const caso = container.querySelector('[data-caso57="data_esquecida"]')!;
    expect(caso.querySelectorAll('button').length).toBe(3);
    expect(caso.textContent).toMatch(/Envolvimento \+7\. Custo: R\$\s?1\.800\./);
    cleanup();
    const limpo = render(<PendenciasDoCasal57 vida={casal().v} agir={() => true} />);
    expect(limpo.container.firstChild).toBeNull();
    cleanup();
    // No namoro, a tela diz a fase e avisa quando o combinado passa a existir.
    const namoro = render(<Casal57 vida={casal(undefined, 'namoro').v} agir={() => true} />);
    expect(namoro.container.querySelector('h4')!.textContent).toBe('Namoro');
    expect(namoro.container.querySelector('.casal57__combinado')).toBeNull();
    expect(namoro.container.textContent).toMatch(/passa a existir quando vocês forem morar juntos/);
  });
});
