/** VIDA 61 · franquia e proposta de compra: só com negócio firme e bem falado; as saídas fazem o que o texto diz; ninguém quebra por isso. */
import '../sistemas/extrasCarregar38';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { abrirDecisao, conteudoPorId, preparar } from '../conteudo/motor';
import { executar } from '../acoes';
import { valorDoNegocio } from '../sistemas/negocio';
import type { Decisao } from '../conteudo/base';
import type { Negocio, Vida } from '../tipos';

const dono = (semente: number, fn?: (n: Negocio, x: Vida) => void) => transacao(adulto(40, { semente }), x => {
  x.momento = null; x.ocorrencias = [];
  delete x.fatos['neg61_franquia']; delete x.fatos['neg61_proposta'];
  x.financas.conta = 200000;
  x.caminhos.negocio = { tipo: 'lanchonete', nome: 'Lanchonete Boa Esquina', ocupacaoId: 'dono_negocio', tInicio: x.t - 96, capital: 40000, clientela: 60, estado: 'firme', anosNoVermelho: 0, reputacao: 70, caixa: 20000, resultadoAno: 15000, historico: [14000, 15000, 16000] } as Negocio;
  fn?.(x.caminhos.negocio, x);
}).vida;
const pode = (v: Vida, id: string) => preparar(conteudoPorId(id) as Decisao, v, criarRng(3)) !== null;
const abre = (v: Vida, id: string) => transacao(v, x => { const d = conteudoPorId(id) as Decisao; const c = preparar(d, x, criarRng(3)); expect(c, id).not.toBeNull(); abrirDecisao(x, d, c!); }).vida;
const escolhe = (v: Vida, o: string) => executar(v, { tipo: 'decidir', opcaoId: o }).vida;

describe('VIDA 61 · negócios', () => {
  it('as duas conversas só abrem com o negócio firme, com anos de casa e bem falado, e uma vez', () => {
    expect(pode(adulto(40, { semente: 6120 }), 'neg61_franquia')).toBe(false);
    expect(pode(dono(6121), 'neg61_franquia')).toBe(true);
    expect(pode(dono(6122, n => { n.estado = 'apertado'; }), 'neg61_franquia')).toBe(false);
    expect(pode(dono(6123, n => { n.reputacao = 30; }), 'neg61_franquia')).toBe(false);
    expect(pode(dono(6124, (n, x) => { n.tInicio = x.t - 24; }), 'neg61_proposta')).toBe(false);
    expect(pode(dono(6125), 'neg61_proposta')).toBe(true);
    expect(pode(dono(6126, (_n, x) => { x.fatos['neg61_proposta'] = 4; }), 'neg61_proposta')).toBe(false);
  });
  it('a franquia entra no caixa o que o texto diz e não mexe na clientela nem no estado do negócio', () => {
    const v = dono(6130);
    const a = escolhe(abre(v, 'neg61_franquia'), 'aceitar');
    const n = a.caminhos.negocio!;
    expect(n.caixa).toBeGreaterThan(20000); expect(n.reputacao).toBe(73); expect(n.estado).toBe('firme'); expect(n.clientela).toBe(60);
    expect(a.fatos['neg61_franquia']).toBe(1);
    const b = escolhe(abre(v, 'neg61_franquia'), 'recusar');
    expect(b.caminhos.negocio!.caixa).toBe(20000); expect(b.fatos['neg61_franquia']).toBe(3);
  });
  it('a unidade-teste gasta o valor dito da conta (não do caixa do negócio)', () => {
    const v = dono(6131);
    const w = escolhe(abre(v, 'neg61_franquia'), 'piloto');
    expect(w.financas.conta).toBeLessThan(v.financas.conta); expect(w.caminhos.negocio!.caixa).toBe(20000); expect(w.caminhos.negocio!.estado).toBe('firme');
    const pobre = dono(6132, (_n, x) => { x.financas.conta = 100; });
    expect(executar(abre(pobre, 'neg61_franquia'), { tipo: 'decidir', opcaoId: 'piloto' }).vida.fatos['neg61_franquia']).toBeUndefined();
  });
  it('vender paga 15% acima do valor e o caixa do negócio, e fecha o negócio; recusar deixa tudo como estava', () => {
    const v = dono(6140);
    const valor = Math.round(valorDoNegocio(v, v.caminhos.negocio!) * 1.15 / 1000) * 1000;
    const w = escolhe(abre(v, 'neg61_proposta'), 'vender');
    expect(w.financas.conta).toBe(v.financas.conta + valor + 20000); expect(w.caminhos.negocio!.estado).toBe('fechado'); expect(w.fatos['neg61_proposta']).toBe(1);
    const r = escolhe(abre(v, 'neg61_proposta'), 'ficar');
    expect(r.caminhos.negocio!.estado).toBe('firme'); expect(r.financas.conta).toBe(v.financas.conta); expect(r.caminhos.negocio!.reputacao).toBe(71);
  });
  it('negociar: ou vende por 30% acima ou o negócio segue intacto (nunca piora)', () => {
    let vendeu = 0, ficou = 0;
    for (let s = 6150; s < 6170; s++) {
      const v = dono(s); const w = escolhe(abre(v, 'neg61_proposta'), 'negociar');
      if (w.fatos['neg61_proposta'] === 2) { vendeu++; expect(w.caminhos.negocio!.estado).toBe('fechado'); expect(w.financas.conta).toBeGreaterThan(v.financas.conta + 20000); }
      else { ficou++; expect(w.fatos['neg61_proposta']).toBe(3); expect(w.caminhos.negocio!.estado).toBe('firme'); expect(w.financas.conta).toBe(v.financas.conta); }
    }
    expect(vendeu).toBeGreaterThan(0); expect(ficou).toBeGreaterThan(0);
  });
});
