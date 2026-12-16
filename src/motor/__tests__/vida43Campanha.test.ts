/** VIDA 43 · a campanha vivida: as cinco datas, a pesquisa andando, a equipe com nome, a época, a apuração e o livro. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { viver } from './ajuda';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { entrarNaPolitica, proximaEleicao, registrarCandidatura } from '../sistemas/politica';
import { escolhasDaData43, leiFalcao43, pol43De, regrasDaCampanha43, temDebateNaTv43 } from '../v43/politica/campanha43';
import { garantirMesa43 } from '../v43/mesa43';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };

function candidato(ano: number, s: number, cargo: 'vereador' | 'prefeito'): Vida {
  return transacao(noAno(adulto(42, { semente: s, municipioId: 'recife-pe' }), ano), x => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    const p = entrarNaPolitica(x, 'comunidade');
    p.partido = 'PSD'; p.tFiliacao = x.t - 60; p.apoio = 55; p.reputacao = 48; p.desgaste = 8; p.fase = 'filiado';
    x.fatos['pol_partido_porte'] = 1;
    const e = proximaEleicao(x.t, 'municipal');
    const i = x.t - x.eu.tNasc; x.t = e.t - 4; x.eu.tNasc = x.t - i;
    registrarCandidatura(x, cargo, e.t);
    x.momento = null;
  }).vida;
}

describe('VIDA 43 · a campanha', () => {
  it('cinco datas em ordem, com a equipe com nome e a primeira pesquisa', () => {
    const v = candidato(2019, 4341, 'vereador');
    const x = pol43De(v)!;
    expect(x).toBeDefined();
    expect(x.datas).toHaveLength(5);
    expect(x.datas.filter(d => d.peso === 3)).toHaveLength(1);
    expect(x.equipe.length).toBeGreaterThanOrEqual(3);
    expect(x.pesquisas.length).toBeGreaterThanOrEqual(1);
    expect(x.adversario.length).toBeGreaterThan(3);
    const ultima = x.datas[4];
    expect(pode(v, { o: 'campanha43', acao: 'data', id: ultima.id, escolha: escolhasDaData43(v, x, ultima)[0].id })).toBe(false);
  });

  it('cada data mexe na pesquisa e soma na nota, até o teto', () => {
    let v = candidato(2019, 4342, 'vereador');
    for (const d of pol43De(v)!.datas.slice(0, 3)) v = executar(v, P({ o: 'campanha43', acao: 'data', id: d.id, escolha: escolhasDaData43(v, pol43De(v)!, d)[0].id })).vida;
    const x = pol43De(v)!;
    expect(x.datas.filter(d => d.feito)).toHaveLength(3);
    expect(x.pesquisas.length).toBeGreaterThanOrEqual(4);
    for (const p of x.pesquisas) { expect(p.valor).toBeGreaterThanOrEqual(0); expect(p.valor).toBeLessThanOrEqual(100); }
    expect(Math.abs(x.somado)).toBeLessThanOrEqual(8);
    const d = x.datas[0];
    expect(pode(v, { o: 'campanha43', acao: 'data', id: d.id, escolha: escolhasDaData43(v, x, d)[0].id })).toBe(false);
  });

  it('a apuração: as datas que faltam são feitas pelo caminho seguro e a campanha vira livro', () => {
    let v = candidato(2019, 4343, 'vereador');
    const ano = pol43De(v)!.ano;
    v = viver(v, 1);
    const l = v.c43?.pol?.livro.find(y => y.ano === ano);
    expect(l?.linhas).toHaveLength(5);
    expect(l!.linhas.every(y => /sem você decidir/.test(y.resultado))).toBe(true);
    expect(l!.resumo).toMatch(/^(Eleit|Derrotad)[oae] /);
  });

  it('a época: sem debate na TV antes de 1982, a Lei Falcão no horário de 1976 a 1984', () => {
    expect(temDebateNaTv43(1978)).toBe(false);
    expect(temDebateNaTv43(1989)).toBe(true);
    expect(leiFalcao43(1978, 'BR')).toBe(true);
    expect(leiFalcao43(1990, 'BR')).toBe(false);
    expect(regrasDaCampanha43(1978, 'BR').length).toBeGreaterThan(1);
    const v = candidato(1975, 4344, 'prefeito');
    const x = pol43De(v)!;
    expect(x.datas).toHaveLength(5);
    expect(x.datas.some(d => d.tipo === 'debate' || d.tipo === 'ultimo_debate')).toBe(false);
  });

  it('a mesa da política: o assunto aparece em campanha e some ao responder', () => {
    let v = transacao(candidato(2019, 4345, 'vereador'), x => garantirMesa43(x)).vida;
    const m = (v.c43?.mesa ?? []).filter(s => s.area === 'politica');
    expect(m.length).toBeGreaterThan(0);
    v = executar(v, P({ o: 'mesa43', acao: 'responder', id: m[0].id, resposta: m[0].opcoes[0].id })).vida;
    expect(v.c43!.mesa.some(s => s.id === m[0].id)).toBe(false);
  });
});
