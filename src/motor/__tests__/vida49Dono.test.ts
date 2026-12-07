/** VIDA 49 · o dono de verdade: o clube joga as copas; a diretoria entrega (e o dono vê quanto); o executivo da empresa rende. */
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { copasDoDono49, processarClube20 } from '../v20/clubes/clubes20';
import { CARGOS_CLUBE40 } from '../v40/diretoria40';
import { campeoesDoPais } from '../sistemas/competicoes';
import { anoDe } from '../tempo';
import { abrirEmpresa, empresasAtivas } from '../sistemas/empresas';
import { entregaDoExecutivo49 } from '../sistemas/empresas129';
import type { Vida } from '../tipos';

const tenta = (v: Vida, a: Acao) => (podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v);
const C = (oque: unknown) => ({ tipo: 'clube20', oque } as Acao);
function dono(): Vida {
  const v = adulto(40, { semente: 49 });
  v.financas.conta = 3e9;
  const x = tenta(v, C({ op: 'comprar', nome: 'Bahia', pais: 'BR' }));
  x.clube20!.caixa = 5e8;
  return x;
}

describe('VIDA 49 · as copas do clube do dono', () => {
  it('joga a copa nacional sempre; a continental só classificado pela liga do ano anterior', () => {
    const v = dono(); const c = v.clube20!; const ano = anoDe(v.t);
    const sem = copasDoDono49(v, c, ano, 4, 1e8);
    expect(sem.some(x => x.id.startsWith('copa:'))).toBe(true);
    expect(sem.some(x => x.id.startsWith('cont:'))).toBe(false);
    c.historico.push({ ano: ano - 1, divisao: 4, posicao: 1, receita: 1e8, despesa: 9e7, caixa: c.caixa, forca: 4 } as (typeof c.historico)[number]);
    const com = copasDoDono49(v, c, ano, 4, 1e8);
    expect(com.some(x => x.id.startsWith('cont:'))).toBe(true);
    for (const x of com) expect(x.premio).toBeGreaterThan(0);
  });

  it('o clube do dono campeão é o campeão na tabela do país (copa e continental)', () => {
    const v = dono(); const c = v.clube20!; const ano = anoDe(v.t);
    c.historico.push({ ano: ano - 1, divisao: 4, posicao: 1, receita: 1e8, despesa: 9e7, caixa: c.caixa, forca: 4 } as (typeof c.historico)[number]);
    c.forcaPorAno[ano] = 30; // um time de outro planeta: ganha tudo
    const copas = copasDoDono49(v, c, ano, 4, 1e8);
    expect(copas.filter(x => x.fase === 'campeão').length).toBeGreaterThanOrEqual(2);
    expect(copas.some(x => x.id.startsWith('mundial'))).toBe(true);
    const linha = campeoesDoPais(v, 'BR').find(x => x.ano === ano)!;
    expect(linha.copa).toBe(c.nome);
    expect(linha.cont).toBe(c.nome);
  });

  it('o clube que caiu antes da final não sai campeão no sorteio da tabela', () => {
    const v = dono(); const c = v.clube20!; const ano = anoDe(v.t);
    c.forcaPorAno[ano] = -30;
    const copas = copasDoDono49(v, c, ano, 4, 1e8);
    expect(copas.every(x => x.fase !== 'campeão')).toBe(true);
    expect(campeoesDoPais(v, 'BR').find(x => x.ano === ano)?.copa).not.toBe(c.nome);
  });
});

describe('VIDA 49 · a diretoria do clube entrega', () => {
  it('com a diretoria inteira, o ano fecha com o que ela entregou (dinheiro, força) contra o que custou', () => {
    let v = dono();
    for (const cg of CARGOS_CLUBE40) v = tenta(v, C({ op: 'diretoria', sub: { acao: 'contratar', cargo: cg.id, i: 0 } }));
    v.t += 12;
    processarClube20(v);
    const e = v.clube20!.diretoria40!.entregue49!;
    expect(e).toBeDefined();
    expect(e.folha).toBeGreaterThan(0);
    const h = v.clube20!.historico[v.clube20!.historico.length - 1];
    expect(h.contas41!.receitas.some(r => /copas|financeiro e o marketing/.test(r.rotulo))).toBe(true);
  });

  it('o diretor de futebol reforça o setor mais fraco mesmo sem pedido', () => {
    let v = dono();
    v = tenta(v, C({ op: 'diretoria', sub: { acao: 'contratar', cargo: 'futebol', i: 0 } }));
    expect(v.clube20!.diretoria40!.mandato).toBeUndefined();
    v.t += 12;
    processarClube20(v);
    const rel = v.clube20!.diretoria40!.relatorio!;
    expect(rel.linhas.some(l => /sem pedido seu/.test(l))).toBe(true);
  });
});

describe('VIDA 49 · o executivo da empresa rende (ou não)', () => {
  function bistro(): Vida {
    const v = adulto(44, { semente: 7 });
    v.financas.conta += 3e6;
    abrirEmpresa(v, 'restaurante', false);
    const e = empresasAtivas(v)[0];
    e.unidades = 2;
    e.ultimo = { ...(e.ultimo ?? {}), receita: 4e6, custos: 3.6e6, resultado: 4e5 } as typeof e.ultimo;
    return v;
  }
  it('o diretor de operações competente no perfil de eficiência paga o salário', () => {
    const v = bistro(); const e = empresasAtivas(v)[0];
    e.executivos = [{ cargo: 'coo', nome: 'Ana', perfil: 'eficiencia', competencia: 85, salario: 9000, t: v.t - 24 }];
    const r = entregaDoExecutivo49(v, e, 'coo')!;
    expect(r.cedo).toBe(false);
    expect(r.valor).toBeGreaterThan(r.custo);
  });
  it('o fraco custa mais do que traz; o recém-chegado ainda é cedo', () => {
    const v = bistro(); const e = empresasAtivas(v)[0];
    e.executivos = [{ cargo: 'coo', nome: 'Rui', perfil: 'eficiencia', competencia: 30, salario: 9000, t: v.t - 2 }];
    const r = entregaDoExecutivo49(v, e, 'coo')!;
    expect(r.cedo).toBe(true);
    expect(r.valor).toBeLessThan(r.custo);
  });
});
