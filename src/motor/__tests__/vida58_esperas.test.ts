/**
 * VIDA 58 · fase 5: o que espera resposta fora da folha de decisão (o pedido do filho adulto) para o modo rápido, uma
 * vez; e o pedido que vence sem resposta fica lembrado como "sem resposta", nunca como um não dito pelo jogador.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto, comFilho } from './cenarios';
import { transacao } from '../nucleo';
import type { Vida } from '../tipos';
import { esperas58 } from '../sistemas/ganchos58';
import { casoDaFamilia57, chanceDeCuidar57, fichaDoFilho57, viradaDaFamilia57 } from '../v57/familia/familia57';
import { correrTrecho57, motivoEmPalavras57, passoRapido57 } from '../v57/rapido/rapido57';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const virar = (v: Vida, anos = 1) => { let x = v; for (let k = 0; k < anos; k++) x = com(x, y => { y.t += 12; viradaDaFamilia57(y); }); return x; };
function familia(semente: number): { v: Vida; a: string } {
  let a = '';
  const v = com(adulto(60, { semente }), x => {
    x.financas.conta = 400000; x.financas.negativado = false; x.momento = null; x.familia57 = undefined; x.casal57 = undefined;
    for (const id of Object.keys(x.vinculos)) if (x.vinculos[id].parentesco === 'filho' || x.vinculos[id].romance) delete x.vinculos[id];
    const fa = comFilho(x, 32, { casa: false });
    fa.p.ocupacao = 'desempregado'; fa.p.renda = 0; fa.vin.proximidade = 65; fa.vin.tensao = 5;
    a = fa.p.id;
  });
  return { v, a };
}

describe('VIDA 58 · o que espera resposta', () => {
  it('o pedido do filho aparece nas esperas, com o título e onde se responde', () => {
    const { v } = familia(5801);
    expect(esperas58(v)).toEqual([]);
    const aberto = virar(v, 2);
    const caso = casoDaFamilia57(aberto)!;
    expect(caso).toBeTruthy();
    const e = esperas58(aberto);
    expect(e).toHaveLength(1);
    expect(e[0]).toMatchObject({ titulo: caso.titulo, onde: 'Pessoas' });
    expect(e[0].id.startsWith('familia:')).toBe(true);
  });

  it('o modo rápido para no pedido, uma vez; seguir sem responder é do jogador, e o pedido continua aberto', () => {
    const { v } = familia(5802);
    const aberto = virar(v, 2);
    const t0 = aberto.t;
    const p = passoRapido57(aberto);
    expect(p.parou).toBe('espera');
    expect(p.vida.t).toBe(t0);
    expect(p.viveu).toBeFalsy();
    expect(p.aviso).toContain(casoDaFamilia57(aberto)!.titulo);
    expect(motivoEmPalavras57('espera', p.vida, p.aviso)).toContain('espera a sua resposta em Pessoas');
    expect(p.vida.rapido57!.paradas).toBe(1);
    expect(casoDaFamilia57(p.vida)).toBeTruthy();
    // Na segunda vez, a mesma espera não segura o modo: o ano anda (ou outra coisa para).
    const de_novo = passoRapido57(p.vida);
    expect(de_novo.parou).not.toBe('espera');
  }, 600000);

  it('o trecho inteiro também para na espera antes de viver o ano', () => {
    const { v } = familia(5803);
    const r = correrTrecho57(virar(v, 2));
    expect(r.parou).toBe('espera');
    expect(r.anos).toBe(0);
  }, 600000);

  it('o pedido que vence fica como sem resposta: não entra em "o que você negou", e pesa menos', () => {
    const { v, a } = familia(5804);
    const aberto = virar(v, 2);
    const tipo = aberto.familia57!.caso!.tipo;
    const vencido = virar(aberto, 2);
    const m = vencido.familia57!.memoria![a];
    expect(m.negados).toEqual([]);
    expect(m.semResposta).toMatchObject([{ tipo }]);
    const cuidar = chanceDeCuidar57(vencido, vencido.pessoas[a]);
    expect(cuidar.pesa.some(x => /você negou/.test(x))).toBe(false);
    expect(cuidar.pesa.some(x => /ficou sem resposta/.test(x))).toBe(true);
    expect(fichaDoFilho57(vencido, vencido.pessoas[a]).lembra.some(x => /Um pedido ficou sem resposta/.test(x))).toBe(true);
    // O mesmo pedido, negado de verdade, pesa mais do que o que só venceu.
    const negado = com(vencido, x => { const mm = x.familia57!.memoria![a]; mm.negados = mm.semResposta!; mm.semResposta = []; });
    expect(chanceDeCuidar57(negado, negado.pessoas[a]).chance).toBeLessThan(cuidar.chance);
  });
});
