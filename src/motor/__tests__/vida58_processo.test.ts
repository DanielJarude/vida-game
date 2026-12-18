/**
 * VIDA 58 · fase 8: quem assume o que fez não sai absolvido. Antes, assumir só tirava 20 pontos da chance de
 * absolvição, e a confissão podia terminar em "absolvido".
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { entrar } from '../sistemas/ilicito';
import { abrirProcesso } from '../sistemas/justica';
import { assumir, chanceDeAbsolvicao } from '../sistemas/tribunal';
import type { Vida } from '../tipos';

function processada(provas: number, particular = false): Vida {
  return transacao(adulto(28, { semente: 51 }), x => {
    x.justica = undefined;
    entrar(x, 'patrimonial', undefined, criarRng(1));
    x.caminhos.envolvimento!.nivel = 2; x.caminhos.envolvimento!.exposicao = 40;
    abrirProcesso(x, criarRng(3), 'patrimonial');
    const p = x.justica!.processo!;
    p.provas = provas;
    if (particular) p.defesa = 'particular';
  }).vida;
}

describe('VIDA 58 · a confissão no processo', () => {
  it('com prova fraca e defesa paga, a absolvição é provável; depois de assumir, fica em no máximo 5%', () => {
    for (const provas of [10, 30, 60, 90]) {
      const v = processada(provas, true);
      const antes = chanceDeAbsolvicao(v);
      const depois = transacao(v, x => { assumir(x); }).vida;
      expect(depois.justica!.processo!.assumiu).toBe(true);
      expect(chanceDeAbsolvicao(depois), `provas ${provas}`).toBeLessThanOrEqual(0.05);
      expect(chanceDeAbsolvicao(depois)).toBeLessThanOrEqual(antes);
    }
    expect(chanceDeAbsolvicao(processada(10, true))).toBeGreaterThan(0.4);
  });

  it('nem a influência comprada absolve quem assumiu', () => {
    const v = transacao(processada(20, true), x => { assumir(x); x.justica!.processo!.influencia = 0.5; }).vida;
    expect(chanceDeAbsolvicao(v)).toBeLessThanOrEqual(0.05);
  });

  it('o texto de assumir diz o que muda', () => {
    let texto = '';
    transacao(processada(50), x => { texto = assumir(x); });
    expect(texto).toMatch(/quase fora de alcance/);
    expect(texto).toMatch(/pena vem menor/);
  });
});
