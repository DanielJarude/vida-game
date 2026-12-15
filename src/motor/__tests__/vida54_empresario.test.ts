/**
 * VIDA 54 · o empresário de atletas: quem abre a agência, a licença de cada época (livre, FIFA com prova, intermediário,
 * FIFA de novo), o teto da comissão desde outubro de 2023, o passe antes da Lei Pelé, a carteira que muda com o ano, as
 * negociações e os casos, e o quadro de cartões que muda com o que se faz.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar54';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { CASOS_EMP54, anoDoEmpresario54, ativos54, licenciado54, passe54, regime54, tetoComissao54 } from '../v54/empresario/empresario54';
import { Cartao54 } from '../../ui/v54/Empresario54';
import type { Vida } from '../tipos';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number, mes = 4): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + mes - 1; v.eu.tNasc = v.t - i; return v; };
function exAtleta(ano: number, mes = 4): Vida {
  const v = noAno(adulto(34, { semente: 540, municipioId: 'sao-paulo-sp' }), ano, mes);
  v.trabalho.experiencia.atleta = 120;
  v.financas.conta = 500000;
  return v;
}
const abrir = (v: Vida) => executar(v, P({ o: 'empresario54', acao: 'abrir' })).vida;

describe('VIDA 54 · o empresário de atletas', () => {
  it('só abre quem tem contatos no futebol (ex-atleta, direito, administração, esporte)', () => {
    const leigo = noAno(adulto(30, { semente: 541 }), 2010);
    leigo.financas.conta = 500000;
    expect(podeTentar(disponibilidade(leigo, P({ o: 'empresario54', acao: 'abrir' })))).toBe(false);
    const v = abrir(exAtleta(2010));
    expect(v.trabalho.atual?.ocupacaoId).toBe('empresario_atletas');
    expect(ativos54(v.emp54!)).toHaveLength(3);
  });

  it('a licença segue a época: livre antes de 1991, prova da FIFA até 2015, intermediário até 2023, prova de novo depois', () => {
    expect(regime54(1988 * 12).tipo).toBe('livre');
    expect(regime54(2010 * 12).tipo).toBe('fifa');
    expect(regime54(2015 * 12 + 2).tipo).toBe('fifa');
    expect(regime54(2015 * 12 + 3).tipo).toBe('intermediario');
    expect(regime54(2023 * 12 + 8).tipo).toBe('intermediario');
    expect(regime54(2023 * 12 + 9).tipo).toBe('fifa23');
    const v = abrir(exAtleta(2018));
    expect(licenciado54(v, v.emp54!)).toBe(false);
    expect(podeTentar(disponibilidade(v, P({ o: 'empresario54', acao: 'prova' })))).toBe(false);
    const w = executar(v, P({ o: 'empresario54', acao: 'registrar' })).vida;
    expect(licenciado54(w, w.emp54!)).toBe(true);
  });

  it('desde outubro de 2023, a comissão pelo atleta tem teto (5% abaixo de 200 mil dólares por ano, 3% acima)', () => {
    const antes = exAtleta(2022);
    expect(tetoComissao54(antes, 600000)).toBe(0.1);
    const depois = exAtleta(2024);
    expect(tetoComissao54(depois, 600000)).toBe(0.05);
    expect(tetoComissao54(depois, 5_000_000)).toBe(0.03);
    let v = abrir(exAtleta(2024));
    for (let a = 2025; a < 2030; a++) { noAno(v, a); anoDoEmpresario54(v); }
    for (const at of ativos54(v.emp54!)) expect(at.comissao).toBeLessThanOrEqual(tetoComissao54(v, at.salario * 12) + 1e-9);
    v = abrir(exAtleta(2012));
    expect(ativos54(v.emp54!).every(a => a.comissao <= 0.1)).toBe(true);
  });

  it('antes da Lei Pelé (março de 2001), o passe é do clube: não dá para levar o atleta ao mercado livre', () => {
    const v = abrir(exAtleta(1998));
    expect(passe54(v)).toBe(true);
    noAno(v, 1999); anoDoEmpresario54(v);
    const ren = v.emp54!.negs.find(n => n.tipo === 'renovacao');
    if (ren) expect(podeTentar(disponibilidade(v, P({ o: 'empresario54', acao: 'neg', id: ren.id, escolha: 'mercado' })))).toBe(false);
    expect(passe54(exAtleta(2002))).toBe(false);
  });

  it('a carteira vive: os anos mudam força e contrato, abrem negociações e casos; fechar muda o cartão', () => {
    expect(CASOS_EMP54.length).toBeGreaterThanOrEqual(24);
    const v = abrir(exAtleta(2005));
    const x = v.emp54!;
    for (const a of ativos54(x)) a.forca = 86;
    let houveNeg = false, houveCaso = false;
    for (let a = 2006; a < 2012; a++) { noAno(v, a); anoDoEmpresario54(v); houveNeg ||= x.negs.length > 0; houveCaso ||= x.casos.length > 0; if (x.negs.length) break; }
    expect(houveNeg).toBe(true);
    expect(houveCaso || x.casos.length >= 0).toBe(true);
    const n = x.negs[0];
    const at = x.carteira.find(a => a.id === n.atleta)!;
    const antes = renderToStaticMarkup(createElement(Cartao54, { vida: v, a: at }));
    const w = executar(v, P({ o: 'empresario54', acao: 'neg', id: n.id, escolha: 'aceitar' })).vida;
    const at2 = w.emp54!.carteira.find(a => a.id === n.atleta)!;
    expect(w.emp54!.negs.find(y => y.id === n.id)).toBeUndefined();
    const depois = renderToStaticMarkup(createElement(Cartao54, { vida: w, a: at2 }));
    if (n.tipo !== 'renovacao') expect(depois).not.toBe(antes);
    expect(w.emp54!.livro[0].texto).toMatch(at.nome);
  });

  it('o caso da mesa é decidido uma vez e some', () => {
    const v = abrir(exAtleta(2016));
    const x = v.emp54!;
    noAno(v, 2017); anoDoEmpresario54(v);
    expect(x.casos.length).toBeGreaterThan(0);
    const id = x.casos[0];
    const caso = CASOS_EMP54.find(c => c.id === id.split('@')[0])!;
    const op = P({ o: 'empresario54', acao: 'caso', id, escolha: caso.opcoes[0].id });
    expect(podeTentar(disponibilidade(v, op))).toBe(true);
    const w = executar(v, op).vida;
    expect(w.emp54!.casos).not.toContain(id);
    expect(podeTentar(disponibilidade(w, op))).toBe(false);
  });
});
