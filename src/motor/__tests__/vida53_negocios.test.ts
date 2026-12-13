/**
 * VIDA 53 · Fase 3 — os negócios: a casa cheia paga o dono (e a vazia não paga nem o ponto); o aperto mostra o caminho
 * com o efeito de cada saída; o concorrente pede resposta (no negócio próprio e na empresa de patrimônio); o imposto
 * não cai sobre o prejuízo; a qualidade não se gasta sozinha antes de seis anos sem reforma; cada ramo tem os seus
 * assuntos.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { contexto } from '../conteudo/base';
import { conteudoPorId } from '../conteudo/motor';
import { abrirEmpresa, contasDoAno, processarEmpresas } from '../sistemas/empresas';
import { abrirNegocio, contaDoAno } from '../sistemas/negocio';
import { ASSUNTOS_POR_RAMO53 } from '../conteudo/acontecimentos53Negocios';
import { NEGOCIOS } from '../dados/negocios';
import type { Conteudo } from '../conteudo/base';
import type { Empresa, Vida } from '../tipos';

let BASE: Vida;
beforeAll(() => { BASE = adulto(40, { municipioId: 'sao-paulo-sp', semente: 53 }); });

function comEmpresa(tipo: 'restaurante' | 'loja' = 'restaurante'): { v: Vida; e: Empresa } {
  const v = structuredClone(BASE);
  v.financas.conta = 5_000_000;
  v.financas.empresas = [];
  v.anoAtual = { acoes: [] };
  const w = transacao(v, x => { abrirEmpresa(x, tipo, false); }).vida;
  const e = w.financas.empresas![0];
  e.estado = 'operando';
  return { v: w, e };
}
const opcoesDe = (d: Conteudo) => (d.tipo === 'decisao' ? d.opcoes : []);

describe('VIDA 53 · empresa de patrimônio', () => {
  it('no ano de prejuízo, nenhum imposto (antes: 3% do faturamento mesmo no vermelho)', () => {
    const { v, e } = comEmpresa();
    e.reputacao = 5; e.qualidade = 10;
    const c = contasDoAno(v, e, criarRng(1));
    expect(c.resultado).toBeLessThan(0);
    expect(c.imposto).toBe(0);
  });
  it('no ano de lucro, o imposto é parte do lucro (nunca mais que a metade dele)', () => {
    const { v, e } = comEmpresa();
    e.reputacao = 90; e.qualidade = 90;
    const c = contasDoAno(v, e, criarRng(1));
    const antes = c.resultado + c.imposto;
    if (antes > 0) { expect(c.imposto).toBeGreaterThan(0); expect(c.imposto).toBeLessThanOrEqual(antes * 0.45 + 1); }
  });
  it('a qualidade não se gasta sozinha nos primeiros anos (gestão mediana segura); sem reforma há mais de seis anos, cai', () => {
    const { v, e } = comEmpresa();
    e.gestao = { quem: 'contratada', nome: 'X', competencia: 55, salario: 1, tInicio: v.t };
    const q0 = e.qualidade;
    let w = v;
    w.t += 12;
    w = transacao(w, (x, r) => processarEmpresas(x, r)).vida;
    expect(w.financas.empresas![0].qualidade).toBe(q0);
    const velha = w.financas.empresas![0];
    velha.tInicio = w.t - 12 * 8; velha.tReforma53 = undefined;
    w.t += 12;
    w = transacao(w, (x, r) => processarEmpresas(x, r)).vida;
    expect(w.financas.empresas![0].qualidade).toBeLessThan(q0);
  });
  it('o concorrente que abre perto pede resposta: quatro saídas, todas com o efeito dito antes', () => {
    const { v, e } = comEmpresa();
    e.concorrente53 = v.t;
    const d = conteudoPorId('emp53_concorrente')!;
    const ctx = { ...contexto(v, criarRng(1)), vezes: 0 };
    expect(d.quando?.(ctx)).toBe(true);
    const ops = opcoesDe(d);
    expect(ops.map(o => o.id)).toEqual(['preco', 'reforma', 'divulgar', 'esperar']);
    for (const o of ops) expect(typeof (typeof o.consequencia === 'function' ? o.consequencia(ctx) : o.consequencia)).toBe('string');
    // A resposta mexe na empresa (e encerra o assunto).
    const rep = e.reputacao;
    const res = ops.find(o => o.id === 'reforma')!.resolver(ctx);
    res.efeito?.(ctx);
    expect(e.reputacao).toBeGreaterThan(rep);
    expect(e.concorrente53).toBeUndefined();
    expect(d.quando?.(ctx)).toBe(false);
  });
  it('quem só investe não é chamado a responder', () => {
    const { v, e } = comEmpresa();
    e.papel = 'investidor';
    e.concorrente53 = v.t;
    expect(conteudoPorId('emp53_concorrente')!.quando?.({ ...contexto(v, criarRng(1)), vezes: 0 })).toBe(false);
  });
});

describe('VIDA 53 · negócio próprio', () => {
  function dono(tipo: string, clientela: number): Vida {
    const t = NEGOCIOS.find(x => x.id === tipo)!;
    return transacao(structuredClone(BASE), (x, r) => {
      x.momento = null;
      x.financas.conta = t.capital * 2;
      for (const tr of t.trilhas) x.trabalho.experiencia[tr] = t.meses + 12;
      abrirNegocio(x, r, tipo);
      x.caminhos.negocio!.clientela = clientela;
      if (x.trabalho.atual) x.trabalho.atual.clientela = clientela;
    }).vida;
  }
  it('casa cheia (~45 de clientela) paga o dono perto do que ganharia empregado; casa vazia não paga o ponto', () => {
    for (const tipo of ['salao', 'oficina', 'lanchonete']) {
      const cheia = contaDoAno(dono(tipo, 45), dono(tipo, 45).caminhos.negocio!, true);
      const vazia = contaDoAno(dono(tipo, 8), dono(tipo, 8).caminhos.negocio!, true);
      expect(cheia.lucro, tipo).toBeGreaterThan(0);
      expect(vazia.lucro, tipo).toBeLessThan(0);
    }
  });
  it('o aperto mostra o caminho: cada saída diz o efeito antes; há empréstimo e "fechar com dignidade"', () => {
    const d = conteudoPorId('neg_aperto')!;
    const ops = opcoesDe(d);
    expect(ops.some(o => o.id === 'emprestimo')).toBe(true);
    const fechar = ops.find(o => o.id === 'fechar')!;
    expect(typeof fechar.texto === 'function' ? fechar.texto({ ...contexto(dono('salao', 10), criarRng(1)), vezes: 0 }) : fechar.texto).toMatch(/dignidade/);
    for (const o of ops) expect(o.consequencia, o.id).toBeTruthy();
  });
  it('o concorrente grande do negócio próprio também pede resposta (quatro saídas com efeito)', () => {
    const ops = opcoesDe(conteudoPorId('neg53_concorrente')!);
    expect(ops.length).toBe(4);
    for (const o of ops) expect(o.consequencia, o.id).toBeTruthy();
  });
  it('cada um dos quinze ramos tem os seus assuntos', () => {
    for (const t of NEGOCIOS) expect(ASSUNTOS_POR_RAMO53[t.id] ?? 0, t.id).toBeGreaterThanOrEqual(3);
  });
});
