/** VIDA 57 · fase 1: o dinheiro com fonte única — o balanço, as partes, o inventário e o que a tela final diz são a mesma conta. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova, viver } from './ajuda';
import { balanco } from '../sistemas/dinheiro';
import { inventario, obrigacoes, partilhar, partilhaFecha } from '../sistemas/sucessao';
import { contas57, fim57, gruposDasContas57 } from '../v57/dinheiro/contas57';

beforeAll(async () => { await carregarMundo(); });

describe('uma conta só', () => {
  it('em 12 vidas, todo ano: as partes somam os ativos e o líquido é o do balanço', () => {
    let anos = 0;
    for (let s = 1; s <= 12; s++) {
      let v = nova({ semente: s * 31, municipioId: s % 2 ? 'sao-paulo-sp' : 'recife-pe' });
      for (let k = 0; k < 85 && !v.morte; k++) {
        v = viver(v, 1);
        const c = contas57(v);
        const b = balanco(v);
        const soma = c.partes.reduce((t, p) => t + p.valor, 0);
        // Cada parte é arredondada na sua linha: a diferença não passa de um real por parte.
        expect(Math.abs(soma - b.ativos)).toBeLessThanOrEqual(c.partes.length + 1);
        expect(c.liquido).toBe(b.liquido);
        expect(gruposDasContas57(c).reduce((t, g) => t + g.valor, 0)).toBe(soma);
        // O que há em vida é o que o inventário encontra (a coleção sai com o desconto da venda; o resto, igual).
        const inv = inventario(v).reduce((t, x) => t + x.valor, 0);
        const colecao = (v.financas.colecao ?? []).reduce((t, x) => t + x.valor, 0);
        expect(inv).toBeLessThanOrEqual(b.ativos + c.partes.length + 1);
        expect(inv).toBeGreaterThanOrEqual(b.ativos - colecao - c.partes.length - 1);
        expect(Math.abs(c.obrigacoes - obrigacoes(v))).toBeLessThanOrEqual(2 + Math.round(b.atrasado));
        anos++;
      }
    }
    expect(anos).toBeGreaterThan(400);
  });

  it('o clube de que se é dono está no patrimônio, no inventário e na partilha', () => {
    let v = nova({ semente: 5, municipioId: 'sao-paulo-sp' });
    while (!v.morte && (v.t - v.eu.tNasc) / 12 < 40) v = viver(v, 1);
    if (v.morte) return;
    const antes = balanco(v).liquido;
    v = structuredClone(v);
    v.clube20 = { nome: 'Esporte Clube Teste', valor: 4_000_000, caixa: 500_000, divida: 1_000_000, elenco: [], torcida: 50 } as never;
    expect(balanco(v).liquido - antes).toBe(3_500_000);
    expect(contas57(v).partes.find(p => p.id === 'clube20')?.valor).toBe(3_500_000);
    expect(inventario(v).find(x => x.id === 'clube20')).toMatchObject({ tipo: 'clube', valor: 3_500_000 });
    const p = partilhar(v, {});
    expect(partilhaFecha(p)).toBe(true);
    // Ou alguém ficou com ele inteiro, ou foi vendido: nunca some.
    const comQuem = p.quinhoes.filter(q => q.bens.some(b => b.id === 'clube20'));
    expect(comQuem.length + p.vendidos.filter(b => b.id === 'clube20').length).toBe(1);
  });

  it('o que a tela final diz que ficou é o que as pessoas receberam', () => {
    for (let s = 1; s <= 8; s++) {
      let v = nova({ semente: s * 17, municipioId: 'curitiba-pr' });
      for (let k = 0; k < 110 && !v.morte; k++) v = viver(v, 1);
      if (!v.morte) continue;
      const p = partilhar(v, v.morte.decisoes ?? {});
      const f = fim57(v);
      expect(f.havia).toBe(p.bruto);
      expect(f.deixou).toBe(p.bruto - p.dividasPagas - p.custos);
      expect(f.paraQuem.reduce((t, x) => t + x.valor, 0) + (f.doacao?.valor ?? 0) + f.vacante).toBe(f.deixou);
    }
  });
});
