/** VIDA 61 · a cirurgia indicada e o reajuste do plano de saúde: quando abrem e o que cada saída faz (o que o texto diz). */
import '../sistemas/extrasCarregar38';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { abrirDecisao, conteudoPorId, preparar } from '../conteudo/motor';
import { executar } from '../acoes';
import type { Decisao } from '../conteudo/base';
import type { Vida } from '../tipos';

const com = (idade: number, semente: number, fn: (x: Vida) => void) => transacao(adulto(idade, { semente }), x => {
  x.momento = null; x.ocorrencias = [];
  delete x.fatos['saude61_cirurgia']; delete x.fatos['saude61_plano'];
  x.t += (5 - (x.t % 12) + 12) % 12; // a cirurgia só se avalia em junho
  x.financas.conta = 500000; x.financas.dividas = [];
  fn(x);
}).vida;
const pode = (v: Vida, id: string) => preparar(conteudoPorId(id) as Decisao, v, criarRng(3)) !== null;
const abre = (v: Vida, id: string) => transacao(v, x => { const d = conteudoPorId(id) as Decisao; const c = preparar(d, x, criarRng(3)); expect(c, id).not.toBeNull(); abrirDecisao(x, d, c!); }).vida;
const escolhe = (v: Vida, o: string) => executar(v, { tipo: 'decidir', opcaoId: o }).vida;

describe('VIDA 61 · saúde', () => {
  it('a cirurgia só abre com a saúde baixa, em junho, e uma vez; o plano de saúde, só para quem tem plano', () => {
    expect(pode(com(50, 6301, x => { x.corpo.saude = 80; }), 'saude61_cirurgia')).toBe(false);
    expect(pode(com(50, 6302, x => { x.corpo.saude = 40; }), 'saude61_cirurgia')).toBe(true);
    expect(pode(com(50, 6306, x => { x.corpo.saude = 40; x.t += 1; }), 'saude61_cirurgia')).toBe(false);
    expect(pode(com(50, 6303, x => { x.corpo.saude = 40; x.fatos['saude61_cirurgia'] = 1; }), 'saude61_cirurgia')).toBe(false);
    expect(pode(com(55, 6304, x => { x.financas.planoDeSaude = false; }), 'saude61_plano')).toBe(false);
    expect(pode(com(55, 6305, x => { x.financas.planoDeSaude = true; }), 'saude61_plano')).toBe(true);
  });
  it('operar agora gasta o valor dito e sobe a saúde 10 (menos a forma 3); adiar derruba 6; a fila dá +5 no fim', () => {
    const v = com(50, 6310, x => { x.corpo.saude = 40; x.corpo.forma = 60; x.financas.planoDeSaude = false; });
    const a = escolhe(abre(v, 'saude61_cirurgia'), 'agora');
    expect(a.corpo.saude).toBe(50); expect(a.corpo.forma).toBe(57); expect(a.financas.conta).toBeLessThan(v.financas.conta);
    const b = escolhe(abre(v, 'saude61_cirurgia'), 'adiar'); expect(b.corpo.saude).toBe(34); expect(b.financas.conta).toBe(v.financas.conta);
    const c = escolhe(abre(v, 'saude61_cirurgia'), 'fila'); expect(c.corpo.saude).toBe(45); expect(c.financas.conta).toBe(v.financas.conta);
  });
  it('sem dinheiro, a cirurgia particular fica bloqueada', () => {
    const v = com(50, 6311, x => { x.corpo.saude = 40; x.financas.conta = 50; });
    const r = executar(abre(v, 'saude61_cirurgia'), { tipo: 'decidir', opcaoId: 'agora' }).vida;
    expect(r.fatos['saude61_cirurgia']).toBeUndefined();
  });
  it('o reajuste: pagar custa o dito; negociar custa o menor ou o inteiro; trocar tira o plano', () => {
    const naMesmaCidade = (x: Vida) => { x.financas.planoDeSaude = true; x.moradia.municipioId = 'recife-pe'; }; // o reajuste segue o custo de cada cidade
    const v = com(55, 6320, naMesmaCidade);
    const p = escolhe(abre(v, 'saude61_plano'), 'pagar'); expect(p.financas.conta).toBeLessThan(v.financas.conta); expect(p.financas.planoDeSaude).toBe(true);
    const custo = v.financas.conta - p.financas.conta;
    const vistos = new Set<number>();
    for (let s = 6330; s < 6350; s++) { const w = com(55, s, naMesmaCidade); const n = escolhe(abre(w, 'saude61_plano'), 'negociar'); vistos.add(w.financas.conta - n.financas.conta); expect(n.financas.planoDeSaude).toBe(true); }
    expect(vistos.size).toBe(2); expect(Math.max(...vistos)).toBeLessThanOrEqual(custo + 1);
    const t = escolhe(abre(v, 'saude61_plano'), 'trocar'); expect(t.financas.planoDeSaude).toBe(false); expect(t.financas.conta).toBe(v.financas.conta);
  }, 400000);
});
