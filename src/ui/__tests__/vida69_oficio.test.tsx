// @vitest-environment jsdom
/** VIDA 69 — o Trabalho do atleta e do técnico em partes: cada painel numa parte só, e nenhum some. */
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, within } from '@testing-library/react';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { criarRng } from '../../motor/rng';
import { garantirFrente } from '../../motor/sistemas/frentes';
import { entrarNaBase, profissionalizar } from '../../motor/sistemas/esporte';
import type { Vida } from '../../motor/tipos';
import { Trabalho } from '../jogo/Trabalho';

afterEach(cleanup);
const partes = (v: Vida) => {
  const { container: c } = render(<Trabalho vida={v} agir={() => true} irPara={() => {}} parte="agora" divisao />);
  const nav = c.querySelector<HTMLElement>('[aria-label^="Partes da carreira"]')!;
  return { c, nav, abrir: (n: string) => fireEvent.click(within(nav).getByRole('tab', { name: n })) };
};
describe('VIDA 69 · o Trabalho em partes', () => {
  it('o atleta: Este ano, Jogos, Sua ficha, Elenco e Dia a dia', () => {
    const v = transacao(adulto(23, { semente: 5, genero: 'masculino', municipioId: 'campina-grande-pb' }), x => {
      garantirFrente(x, 'futebol'); Object.assign(x.caminhos.frentes.futebol!, { habilidade: 84, interesse: 90, meses: 140, auge: 84 });
      x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined;
      entrarNaBase(x, 'futebol', 'campina-grande-pb', 'Treze'); profissionalizar(x, criarRng(1), 2); x.momento = null; x.caminhos.pendente = undefined;
    }).vida;
    const { c, nav, abrir } = partes(v);
    expect(within(nav).getAllByRole('tab').map(b => b.textContent)).toEqual(['Este ano', 'Jogos', 'Sua ficha', 'Elenco', 'Dia a dia']);
    const textos = ['Jogos', 'Sua ficha', 'Elenco', 'Dia a dia'].map(n => { abrir(n); return c.textContent!; });
    expect(new Set(textos).size).toBe(4);
    expect(textos[1]).toMatch(/Salário do contrato/);
    expect(textos[0]).not.toMatch(/Salário do contrato/);
    expect(textos[3]).toMatch(/O que dá para fazer agora/);
  });
  it('quem não é atleta nem técnico não ganha abas a mais', () => {
    expect(partes(adulto(30, { semente: 3 })).nav).toBeNull();
  });
});
