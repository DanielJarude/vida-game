/** VIDA 43 · o dono a fundo: os cinco marcos do ano, a gente com nome, a escada do MEI à S.A., a época e a mesa. */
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
import { ESCADA43, alvo43, degrauAtual43, emp43De, empresasAtivas43, escolhasDoMarco43, regrasDaEmpresa43 } from '../v43/empresa/empresa43';
import { garantirMesa43 } from '../v43/mesa43';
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
  it('o negócio: cinco marcos no ano, a gente com nome (contador, fornecedor, gerente do banco)', () => {
    const v = dono(2021, 4351);
    const k = chaveNeg(v);
    const x = emp43De(v, k)!;
    expect(x.marcos).toHaveLength(5);
    expect(x.marcos.filter(m => m.peso === 3).length).toBeGreaterThanOrEqual(1);
    expect(x.gente.length).toBeGreaterThanOrEqual(3);
    expect(x.gente.map(p => p.papel).join(' ')).toMatch(/contador/);
    expect(pode(v, { o: 'empresa43', chave: k, acao: 'marco', id: x.marcos[3].id, escolha: escolhasDoMarco43(x.marcos[3])[0].id })).toBe(false);
  });

  it('decidir um marco mexe na hora e vale uma vez; o ano sem decidir fecha em livro', () => {
    let v = dono(2021, 4352);
    const k = chaveNeg(v);
    const m = emp43De(v, k)!.marcos[0];
    const ano = emp43De(v, k)!.ano;
    v = executar(v, P({ o: 'empresa43', chave: k, acao: 'marco', id: m.id, escolha: escolhasDoMarco43(m)[0].id })).vida;
    const f = emp43De(v, k)!.marcos[0].feito!;
    expect(f).toBeDefined();
    expect(f.simulado).toBeFalsy();
    expect(f.texto.length).toBeGreaterThan(5);
    expect(pode(v, { o: 'empresa43', chave: k, acao: 'marco', id: m.id, escolha: escolhasDoMarco43(m)[0].id })).toBe(false);
    v = viver(v, 1);
    if (alvo43(v, k)) {
      const l = v.c43!.emp[k].livro.find(y => y.ano === ano && y.linhas.length);
      expect(l?.linhas).toHaveLength(5);
      expect(l!.linhas.filter(y => /sem você decidir/.test(y.resultado))).toHaveLength(4);
    } else expect(v.c43?.emp[k]).toBeUndefined();
  });

  it('a empresa do patrimônio também tem o ano dela, com a chave própria', () => {
    let v = dono(1989, 4353, true);
    v = viver(v, 1);
    const emp = empresasAtivas43(v).filter(a => a.chave.startsWith('emp:'));
    expect(emp.length).toBeGreaterThan(0);
    expect(emp43De(v, emp[0].chave)!.marcos).toHaveLength(5);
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

  it('a mesa do dono: os assuntos são daquela empresa', () => {
    let v = transacao(dono(2021, 4355), x => garantirMesa43(x)).vida;
    const m = (v.c43?.mesa ?? []).filter(s => s.area === 'dono');
    expect(m.length).toBeGreaterThan(0);
    const ks = new Set(empresasAtivas43(v).map(a => a.chave).concat('clube'));
    for (const s of m) expect(ks.has(String(s.dados?.chave))).toBe(true);
    v = executar(v, P({ o: 'mesa43', acao: 'responder', id: m[0].id, resposta: m[0].opcoes[0].id })).vida;
    expect(v.c43!.mesa.some(s => s.id === m[0].id)).toBe(false);
  });
});
