/**
 * VIDA 57 · fase 4: o modo dev. Cada largada monta, chega onde diz, joga dez anos sem erro, fecha a conta do dinheiro
 * (fase 1), passa pela conferência de save e leva a marca.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar54';
import '../sistemas/extrasCarregar56';
import { describe, expect, it } from 'vitest';
import { viver } from './ajuda';
import { idade } from '../nucleo';
import { exportarVida, importarVida } from '../save';
import { balanco } from '../sistemas/dinheiro';
import { contas57 } from '../v57/dinheiro/contas57';
import { LARGADAS57, marcaDev57, montarVida57, type LargadaId57, type Pedido57 } from '../v57/dev/dev57';
import { montagem55 } from '../v40/crime/crime40';
import { dadosDoCartao52 } from '../../ui/v52/cartao52';
import type { Vida } from '../tipos';

const pedido = (largada: LargadaId57, o: Partial<Pedido57> = {}): Pedido57 => ({ nome: 'Dani', sobrenome: 'Rocha', genero: 'masculino', municipioId: 'sao-paulo-sp', semente: 5700, largada, ...o });
const CHEGOU: Record<LargadaId57, (v: Vida) => boolean> = {
  livre: v => idade(v) === 18,
  jogador: v => v.caminhos.esporte?.fase === 'profissional' && v.trabalho.atual?.ocupacaoId === 'jogador_futebol',
  esquema: v => !!montagem55(v),
  politico: v => v.caminhos.politica?.mandato?.cargo === 'vereador' && v.trabalho.atual?.contrato === 'eletivo',
  medico: v => v.trabalho.atual?.ocupacaoId === 'medico_hospital',
  agente: v => !!v.emp54 && v.emp54.carteira.length >= 3,
  bilionario: v => !!v.berco56 || idade(v) === 18
};

describe('VIDA 57 · modo dev', () => {
  it.each(LARGADAS57.map(l => [l.id, l.idade] as const))('%s: monta, chega, joga dez anos, a conta fecha', (id, alvo) => {
    const m = montarVida57(pedido(id));
    let v = m.vida;
    expect(m.avisos.filter(a => !a.startsWith('A semente')), m.avisos.join(' | ')).toEqual([]);
    expect(v.morte).toBeFalsy();
    expect(idade(v)).toBeGreaterThanOrEqual(alvo);
    expect(idade(v)).toBeLessThanOrEqual(alvo + 4);
    expect(CHEGOU[id](v), `${id} não chegou`).toBe(true);
    expect(v.dev57?.largada).toBe(id);
    expect(marcaDev57(v)).toMatch(/Vida montada/);
    expect(dadosDoCartao52(v).montada).toMatch(/Vida montada/);
    // A conferência de save: sai e volta inteira, com a marca.
    const lida = importarVida(exportarVida(v));
    expect(lida.tipo, JSON.stringify(lida).slice(0, 200)).toBe('ok');
    expect(lida.tipo === 'ok' && lida.vida.dev57?.largada).toBe(id);
    v = viver(v, 10);
    const c = contas57(v);
    expect(Math.abs(c.partes.reduce((s, p) => s + p.valor, 0) - c.ativos)).toBeLessThan(2);
    expect(c.liquido).toBe(balanco(v).liquido);
    expect(v.dev57?.largada).toBe(id);
  }, 600000);

  it('a mesma semente monta a mesma vida', () => {
    const a = montarVida57(pedido('medico')).vida, b = montarVida57(pedido('medico')).vida;
    expect(a.t).toBe(b.t);
    expect(a.financas.conta).toBe(b.financas.conta);
    expect(Object.keys(a.vinculos).length).toBe(Object.keys(b.vinculos).length);
  }, 600000);

  it('o dinheiro e a idade pedidos são respeitados, e ficam ditos no que foi posto', () => {
    const m = montarVida57(pedido('livre', { idade: 25, dinheiro: 5000000 }));
    expect(idade(m.vida)).toBeGreaterThanOrEqual(25);
    expect(m.vida.financas.conta).toBe(5000000);
    expect(m.postos.join(' ')).toMatch(/dinheiro da conta/);
    expect(marcaDev57(m.vida)).toMatch(/aos 2[5-9]/);
  }, 600000);

  it('a vida jogada do zero não tem marca', () => {
    expect(marcaDev57({} as Vida)).toBeUndefined();
  });
});
