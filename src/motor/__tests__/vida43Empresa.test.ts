/** VIDA 43 · o dono a fundo: a gente com nome, a escada do MEI à S.A., a época e a mesa. Desde a VIDA 74, o ano é o do ecossistema do ramo, no lugar dos cinco marcos iguais para todos. */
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
import { criarRng } from '../rng';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { abrirNegocio, contratarFuncionario } from '../sistemas/negocio';
import { abrirEmpresa } from '../sistemas/empresas';
import { ESCADA43, alvo43, degrauAtual43, emp43De, empresasAtivas43, regrasDaEmpresa43 } from '../v43/empresa/empresa43';
import { gerarMesa43, responderMesa43 } from '../v43/mesa43';
import { ctx74, situacoes74 } from '../v74/empresa/eco74';
import '../v74/empresa/dados/comum';
import '../v74/empresa/dados/lanchonete';
import '../v74/empresa/dados/restaurante';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };

function dono(ano: number, s: number, empresa = false): Vida {
  return transacao(noAno(adulto(44, { semente: s, municipioId: 'belo-horizonte-mg' }), ano), (x, r) => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    x.financas.conta += 900_000;
    abrirNegocio(x, criarRng(s), 'lanchonete');
    contratarFuncionario(x, r, 'experiente');
    if (empresa) abrirEmpresa(x, 'restaurante', false);
    x.momento = null;
  }).vida;
}
const chaveNeg = (v: Vida) => empresasAtivas43(v).find(a => a.chave.startsWith('neg:'))!.chave;

describe('VIDA 43 · o dono', () => {
  it('o negócio: o ano é o do ramo (sem os marcos iguais para todos), e a gente continua com nome', () => {
    const v = dono(2021, 4351), k = chaveNeg(v), x = emp43De(v, k)!, c = ctx74(v, k)!;
    expect(x.marcos).toEqual([]);
    expect(c.E.tipo).toBe('lanchonete');
    expect(situacoes74(c).length).toBeGreaterThanOrEqual(1);
    expect(x.gente.length).toBeGreaterThanOrEqual(3);
    expect(x.gente.map(p => p.papel).join(' ')).toMatch(/contador/);
  });

  it('responder uma situação mexe na hora e vale uma vez; no ano seguinte, ela não volta', () => {
    let v = dono(2021, 4352);
    const k = chaveNeg(v), s = situacoes74(ctx74(v, k)!)[0], op = { o: 'eco74', chave: k, acao: 'sit', id: s.id, k: 0 };
    expect(pode(v, op)).toBe(true);
    v = executar(v, P(op)).vida;
    expect(emp43De(v, k)!.eco74!.livro.some(y => y.res.length > 5)).toBe(true);
    expect(pode(v, op)).toBe(false);
    v = viver(v, 1);
    if (alvo43(v, k)) expect(situacoes74(ctx74(v, k)!).map(y => y.id)).not.toContain(s.id);
    else expect(v.c43?.emp[k]).toBeUndefined();
  });

  it('a empresa do patrimônio também tem o ano dela, com a chave própria', () => {
    let v = dono(1989, 4353, true);
    v = viver(v, 1);
    const emp = empresasAtivas43(v).filter(a => a.chave.startsWith('emp:'));
    expect(emp.length).toBeGreaterThan(0);
    expect(ctx74(v, emp[0].chave)!.E.tipo).toBe('restaurante');
    expect(situacoes74(ctx74(v, emp[0].chave)!).length).toBeGreaterThanOrEqual(1);
  });

  it('a escada e a época: MEI só desde 2009, ME desde 1984; o degrau sobe com o faturamento', () => {
    expect(ESCADA43(2021, 'BR')[0].nome).toMatch(/MEI/);
    expect(ESCADA43(2000, 'BR')[0].nome).not.toMatch(/MEI/);
    expect(ESCADA43(1980, 'BR')[1].nome).not.toMatch(/ME\)/);
    expect(regrasDaEmpresa43(1975, 'BR').length).toBeGreaterThan(1);
    const v = dono(2021, 4354);
    const a = alvo43(v, chaveNeg(v))!;
    a.n!.faturamentoAno = 50_000; expect(degrauAtual43(v, a)).toBe(0);
    a.n!.faturamentoAno = 1_000_000; expect(degrauAtual43(v, a)).toBe(2);
    a.n!.faturamentoAno = 500_000_000; expect(degrauAtual43(v, a)).toBe(4);
  });

  it('a mesa do dono: ficam só os assuntos que servem a qualquer ramo, sempre de uma empresa que é sua', () => {
    let v = dono(2021, 4355), n = 0;
    for (let ano = 0; ano < 25; ano++) v = transacao(v, x => {
      x.t += 12; if (x.economia) x.economia.fase = 'crise'; gerarMesa43(x);
      const ks = new Set(empresasAtivas43(x).map(a => a.chave).concat('clube'));
      for (const s of [...x.c43!.mesa]) {
        if (s.area === 'dono') { n++; expect(ks.has(String(s.dados?.chave))).toBe(true); expect(s.modelo).not.toMatch(/^[pgmr]57_/); }
        responderMesa43(x, s.id, s.opcoes[0].id);
        expect(x.c43!.mesa.some(y => y.id === s.id)).toBe(false);
      }
    }).vida;
    expect(n).toBeGreaterThan(0);
  });
});
