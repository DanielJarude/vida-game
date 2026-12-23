/** VIDA 61 · a posição ou a prova de cada um na seletiva: existe em todo esporte (menos o futebol), é estável e aparece na cena. */
import '../sistemas/extrasCarregar38';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { abrirDecisao, conteudoPorId, preparar } from '../conteudo/motor';
import { MODS, municipioIndice } from '../sistemas/oportunidades';
import { variacaoDaSeletiva61 } from '../sistemas/roteiroSeletiva60';
import { concordarVoce, ge } from '../texto';
import type { Decisao } from '../conteudo/base';
import type { Dominio } from '../tipos';

const ESPORTES: Dominio[] = ['volei', 'natacao', 'lutas', 'atletismo', 'basquete', 'tenis', 'futsal'];

function cena(d: Dominio, semente: number, etapa: 0 | 1) {
  let texto = ''; let vr: ReturnType<typeof variacaoDaSeletiva61>;
  // VIDA 66: a cena fala no gênero da vida ("você foi chamada como levantadora").
  transacao(adulto(15, { semente, municipioId: 'sao-paulo-sp' }), x => {
    x.momento = null; x.ocorrencias = [];
    x.fatos['peneira_mod'] = MODS.indexOf(d); x.fatos['peneira_lugar'] = municipioIndice(x.moradia.municipioId);
    x.caminhos.processo = { tipo: 'peneira', dominio: d, municipioId: x.moradia.municipioId, bonus: 0, via: 'oportunidade', etapas: [], atual: etapa, lugar: 'o clube da cidade' } as never;
    const dec = conteudoPorId('esp_peneira') as Decisao; const ctx = preparar(dec, x, criarRng(3)); expect(ctx).not.toBeNull(); abrirDecisao(x, dec, ctx!);
    texto = (x.momento as unknown as { texto: string }).texto;
    vr = variacaoDaSeletiva61(d, `${x.id}:${Math.floor(x.t / 12)}`);
    if (vr) vr = { ...vr, comeco: concordarVoce(ge(x), vr.comeco), fim: concordarVoce(ge(x), vr.fim) };
  });
  return { texto, vr: vr! };
}

describe('VIDA 61 · a posição na seletiva', () => {
  it('todo esporte (menos o futebol) tem de 3 a 4 posições ou provas, e todas diferem entre si', () => {
    expect(variacaoDaSeletiva61('futebol', 'a')).toBeUndefined();
    for (const d of ESPORTES) {
      const vistos = new Set<string>();
      for (let k = 0; k < 200; k++) { const v = variacaoDaSeletiva61(d, `vida${k}`); expect(v, d).toBeDefined(); vistos.add(v!.id); expect(v!.comeco.length, d).toBeGreaterThan(40); expect(v!.fim.length, d).toBeGreaterThan(40); }
      expect(vistos.size, d).toBeGreaterThanOrEqual(3);
    }
  });
  it('a mesma vida cai sempre na mesma posição', () => {
    for (const d of ESPORTES) expect(variacaoDaSeletiva61(d, 'vidaX:2030')).toEqual(variacaoDaSeletiva61(d, 'vidaX:2030'));
  });
  it('a cena do começo e a do fim falam da posição sorteada para a vida', () => {
    for (const d of ESPORTES) for (const semente of [6201, 6202, 6203]) {
      const c0 = cena(d, semente, 0), c1 = cena(d, semente, 1);
      expect(c0.vr, d).toBeDefined();
      expect(c0.texto, `${d} começo`).toContain(c0.vr.comeco);
      expect(c1.texto, `${d} fim`).toContain(c1.vr.fim);
      expect(c0.texto, `${d} começo não traz o texto do fim`).not.toContain(c0.vr.fim);
    }
  });
  it('o futebol continua sem posição na cena', () => {
    const c = cena('futebol', 6204, 0);
    expect(c.vr).toBeUndefined();
    expect(c.texto).toContain('Duzentos garotos de colete');
  });
});
