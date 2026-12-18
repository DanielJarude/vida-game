/**
 * VIDA 57 · fase 5: o funcionário com nome, pedido e memória; os marcos do ano com o verbo do ramo.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { abrirNegocio, contratarFuncionario, custoLocal } from '../sistemas/negocio';
import { tipoNegocio } from '../dados/negocios';
import { gerarMesa43, montarAssunto43, responderMesa43 } from '../v43/mesa43';
import { c43De } from '../v43/comum43';
import { empresasAtivas43, introDoMarco43, marcosDoAno43, emp43De } from '../v43/empresa/empresa43';
import { PEDIDO57 } from '../v57/empresa/pedidos57';
import { VERBOS_DO_RAMO57 } from '../v57/empresa/marcos57';
import type { Vida } from '../tipos';

function comEquipe(tipo: string, semente = 577): Vida {
  return transacao(adulto(33, { semente }), x => {
    const t = tipoNegocio(tipo)!;
    x.financas.conta = custoLocal(x, t) * 3;
    x.financas.negativado = false;
    for (const tr of t.trilhas) x.trabalho.experiencia[tr] = 90;
    const n = abrirNegocio(x, criarRng(1), tipo);
    n.clientela = 70; n.caixa = 60000;
    for (let k = 0; k < 2; k++) contratarFuncionario(x, criarRng(10 + k), 'experiente');
  }).vida;
}
/** Põe o pedido na mesa (o assunto é sorteado entre muitos: aqui ele é posto para o teste ver as duas fases). */
function porPedido(v: Vida, pedido: string): Vida {
  return transacao(v, x => {
    const a = empresasAtivas43(x)[0];
    const f = a.n!.equipe![0];
    const dados = { chave: a.chave, nome: a.nome, func: x.pessoas[f.pessoaId].nome, pessoaId: f.pessoaId, pedido };
    const cc = c43De(x);
    const ano = Math.floor(x.t / 12);
    const mt = PEDIDO57.montar({ v: x, emps: [a], ano, br: true }, dados, 0);
    cc.mesa.push({ id: 'teste_pedido', modelo: 'f57_pedido', area: 'dono', ano, titulo: mt.titulo, texto: mt.texto, opcoes: mt.opcoes.map(o => ({ id: o.id, rotulo: o.rotulo, efeito: o.efeito })), fase: 0, dados });
  }).vida;
}

describe('VIDA 57 · o pedido do funcionário', () => {
  it('a pessoa tem nome, é da equipe de verdade e o texto fala da firma', () => {
    const v = porPedido(comEquipe('padaria'), 'aumento');
    const s = c43De(v).mesa.find(x => x.modelo === 'f57_pedido')!;
    const f = v.caminhos.negocio!.equipe![0];
    expect(s.titulo).toContain(v.pessoas[f.pessoaId].nome);
    expect(s.texto).toContain(v.caminhos.negocio!.nome);
    expect(s.opcoes.length).toBe(3);
    expect(montarAssunto43(v, s)?.titulo).toBe(s.titulo);
  });

  it('dar o aumento sobe o salário dessa pessoa na folha, e um ano depois ela pede mais responsabilidade', () => {
    let v = porPedido(comEquipe('padaria'), 'aumento');
    const f0 = v.caminhos.negocio!.equipe![0];
    const antes = f0.salario, nome = v.pessoas[f0.pessoaId].nome;
    v = transacao(v, x => { responderMesa43(x, 'teste_pedido', 'sim'); }).vida;
    expect(v.caminhos.negocio!.equipe!.find(f => f.pessoaId === f0.pessoaId)!.salario).toBeGreaterThan(antes);
    const arco = c43De(v).arcos['f57_pedido'];
    expect(arco?.fase).toBe(1);
    expect(arco?.dados?.resposta).toBe('sim');
    v = transacao(v, x => { x.t += 12; gerarMesa43(x); }).vida;
    const volta = c43De(v).mesa.find(x => x.modelo === 'f57_pedido' && x.fase === 1)!;
    expect(volta, 'o pedido volta um ano depois').toBeTruthy();
    expect(volta.titulo).toBe(`${nome} quer mais responsabilidade`);
    expect(volta.texto).toMatch(/Faz um ano que você atendeu/);
  });

  it('negar leva à carta de demissão no ano seguinte, e deixar ir tira a pessoa da equipe', () => {
    let v = porPedido(comEquipe('mercado', 578), 'folga');
    const f0 = v.caminhos.negocio!.equipe![0];
    const nome = v.pessoas[f0.pessoaId].nome, tamanho = v.caminhos.negocio!.equipe!.length;
    v = transacao(v, x => { responderMesa43(x, 'teste_pedido', 'nao'); }).vida;
    v = transacao(v, x => { x.t += 12; gerarMesa43(x); }).vida;
    const volta = c43De(v).mesa.find(x => x.modelo === 'f57_pedido' && x.fase === 1)!;
    expect(volta.titulo).toBe(`${nome} vai embora`);
    expect(volta.texto).toMatch(/Faz um ano que você negou as duas semanas/);
    v = transacao(v, x => { responderMesa43(x, volta.id, 'deixar'); }).vida;
    expect(v.caminhos.negocio!.equipe!.length).toBe(tamanho - 1);
    expect(v.caminhos.negocio!.equipe!.some(f => f.pessoaId === f0.pessoaId)).toBe(false);
  });

  it('a promessa pela metade é cobrada no ano seguinte', () => {
    let v = porPedido(comEquipe('bar', 579), 'aumento');
    v = transacao(v, x => { responderMesa43(x, 'teste_pedido', 'meio'); }).vida;
    v = transacao(v, x => { x.t += 12; gerarMesa43(x); }).vida;
    const volta = c43De(v).mesa.find(x => x.modelo === 'f57_pedido' && x.fase === 1)!;
    expect(volta.titulo).toMatch(/lembra a promessa/);
    expect(volta.opcoes.map(o => o.id)).toEqual(['cumprir', 'adiar', 'negar']);
  });
});

describe('VIDA 57 · os marcos do ano com o verbo do ramo', () => {
  it('a padaria decide o cardápio; a transportadora, as rotas; o salão continua com o plano do ano dos serviços', () => {
    const titulos: Record<string, string> = {};
    for (const tipo of ['padaria', 'transportadora', 'mercado', 'posto', 'revenda_veiculos', 'confeccao', 'salao']) {
      const v = comEquipe(tipo, 580);
      const a = empresasAtivas43(v)[0];
      const x = emp43De(v, a.chave)!;
      const ms = marcosDoAno43(v, a, x, 2024);
      const plano = ms.find(m => m.tipo === 'plano')!, alta = ms.find(m => m.tipo === 'alta')!;
      titulos[tipo] = plano.titulo;
      expect(introDoMarco43(v, a, x, plano), tipo).toContain(a.nome);
      expect(introDoMarco43(v, a, x, alta), tipo).toContain(a.nome);
      expect(plano.titulo, tipo).not.toBe('O plano do ano');
    }
    expect(titulos.padaria).toBe('O cardápio do ano');
    expect(titulos.transportadora).toBe('As rotas do ano');
    expect(titulos.mercado).toBe('A compra da estação');
    expect(new Set(Object.values(titulos)).size).toBe(7);
    expect(Object.keys(VERBOS_DO_RAMO57).length).toBeGreaterThanOrEqual(12);
  });
});
