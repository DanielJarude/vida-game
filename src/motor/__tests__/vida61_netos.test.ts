/** VIDA 61 · o neto na rotina da casa rica: a escola (a conta que entra no orçamento) e as férias; só para a casa que tem. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar59';
import { describe, expect, it } from 'vitest';
import { adulto, comFilho, comNeto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { abrirDecisao, conteudoPorId, preparar } from '../conteudo/motor';
import { executar } from '../acoes';
import { contasDaFamilia59, PRECO_DA_CONTA59 } from '../sistemas/familiaDaCasa59';
import { faixaDaCasa58 } from '../sistemas/posse58';
import type { Decisao } from '../conteudo/base';
import type { Vida } from '../tipos';

const avo = (semente: number, idadeNeto: number, rico = true) => transacao(adulto(66, { semente }), x => {
  x.momento = null; x.ocorrencias = [];
  for (const k of Object.keys(x.fatos)) if (k.startsWith('neto61_')) delete x.fatos[k];
  x.financas.conta = rico ? 60000000 : 2000; x.financas.dividas = [];
  const f = comFilho(x, 40, { casa: false }); f.vin.proximidade = 60; comNeto(x, f.p, idadeNeto);
}).vida;
const pode = (v: Vida, id: string) => preparar(conteudoPorId(id) as Decisao, v, criarRng(3)) !== null;
const abre = (v: Vida, id: string) => transacao(v, x => { const d = conteudoPorId(id) as Decisao; const c = preparar(d, x, criarRng(3)); expect(c, id).not.toBeNull(); abrirDecisao(x, d, c!); }).vida;
const escolhe = (v: Vida, o: string) => executar(v, { tipo: 'decidir', opcaoId: o }).vida;

describe('VIDA 61 · netos na casa rica', () => {
  it('só abrem para a casa com patrimônio e para o neto na idade; uma vez por neto', () => {
    const rico = avo(6201, 5); expect(faixaDaCasa58(rico)).toBeGreaterThanOrEqual(3);
    expect(pode(rico, 'neto61_escola')).toBe(true);
    expect(pode(avo(6202, 5, false), 'neto61_escola')).toBe(false);
    expect(pode(avo(6203, 12), 'neto61_escola')).toBe(false);
    expect(pode(avo(6204, 9), 'neto61_ferias')).toBe(true);
    expect(pode(avo(6205, 3), 'neto61_ferias')).toBe(false);
  }, 300000);
  it('pagar a escola abre a conta do neto com o preço dito; metade abre a metade; deixar não abre nada', () => {
    const v = avo(6210, 5);
    const a = escolhe(abre(v, 'neto61_escola'), 'pagar');
    const ca = contasDaFamilia59(a); expect(ca.length).toBe(1); expect(ca[0].tipo).toBe('escola'); expect(ca[0].mes).toBe(PRECO_DA_CONTA59.escola);
    const b = escolhe(abre(v, 'neto61_escola'), 'metade');
    expect(contasDaFamilia59(b)[0].mes).toBe(PRECO_DA_CONTA59.escola / 2);
    const c = escolhe(abre(v, 'neto61_escola'), 'deixar');
    expect(contasDaFamilia59(c).length).toBe(0);
    expect(pode(a, 'neto61_escola')).toBe(false);
  });
  it('a viagem gasta o valor dito e sobe a proximidade 8; recusar a derruba 3', () => {
    const v = avo(6220, 9);
    const idDe = (w: Vida) => Object.keys(w.fatos).find(k => k.startsWith('neto61_ferias_'))!.replace('neto61_ferias_', '');
    const f0 = v.mente.felicidade, c0 = v.financas.conta;
    const a = escolhe(abre(v, 'neto61_ferias'), 'viagem'); const id = idDe(a);
    expect(a.vinculos[id].proximidade).toBe(v.vinculos[id].proximidade + 8); expect(a.mente.felicidade).toBe(f0 + 6); expect(a.financas.conta).toBeLessThan(c0);
    const r = escolhe(abre(v, 'neto61_ferias'), 'recusar'); const id2 = idDe(r);
    expect(r.vinculos[id2].proximidade).toBe(v.vinculos[id2].proximidade - 3); expect(r.financas.conta).toBe(c0);
  });
});
