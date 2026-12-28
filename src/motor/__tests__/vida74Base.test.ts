/** VIDA 74 · a base em outra cidade: mora-se lá, e volta-se para casa quando ela acaba. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova, viverAte } from './ajuda';
import { idade, moraCom, pais } from '../nucleo';
import type { Vida } from '../tipos';
import { encerrarCarreira, entrarNaBase, profissionalizar } from '../sistemas/esporte';
import { remuneracaoDaBase30, transferirNaBase30, type PropostaDaBase30 } from '../sistemas/base30';
import { acomodar74 } from '../sistemas/alojamento74';
import { cabeNoAlojamento74, noAlojamento74 } from '../sistemas/domicilio';
import { ambientesAtuais } from '../sistemas/social';
import { orcamento } from '../sistemas/dinheiro';
import { lar71 } from '../v71/dados/jovemBase71';
import { ondeMora } from '../../ui/apresentar';
import { criarRng } from '../rng';

beforeAll(async () => { await carregarMundo(); });

const CASA = 'campinas-sp', LONGE = 'santos-sp', OUTRA = 'sao-paulo-sp';
const memo = new Map<number, string>();
function jovem(i: number): Vida {
  if (!memo.has(i)) { let s = 7401, v: Vida; do v = viverAte(nova({ semente: s++, genero: 'masculino', municipioId: CASA }), i); while (v.morte || v.moradia.municipioId !== CASA || !pais(v).some(p => moraCom(v).includes(p))); memo.set(i, JSON.stringify(v)); }
  const v = JSON.parse(memo.get(i)!) as Vida;
  v.caminhos.esporte = undefined; v.caminhos.oportunidades = [];
  return v;
}
const proposta = (v: Vida, para: string, municipioId: string): PropostaDaBase30 => {
  const e = v.caminhos.esporte!;
  return { op: 'x', t: v.t, de: e.clube, para, municipioId, porte: 'grande', categoria: 'sub-17', via: 'convite', remuneracao: remuneracaoDaBase30(v, e, { clube: para, municipioId }), motivo: 'a temporada' };
};

describe('VIDA 74 · a base em outra cidade', () => {
  it('a transferência muda a cidade, a casa e a gente em volta; a família fica onde estava', () => {
    const v = jovem(15), familia = moraCom(v).map(p => p.id);
    entrarNaBase(v, 'futebol', CASA, 'Guarani');
    expect(noAlojamento74(v)).toBe(false);
    transferirNaBase30(v, v.caminhos.esporte!, proposta(v, 'Santos', LONGE));
    expect(v.moradia.municipioId).toBe(LONGE);
    expect(noAlojamento74(v)).toBe(true);
    expect(v.caminhos.esporte!.fase).toBe('base');
    expect(moraCom(v)).toHaveLength(0);
    for (const id of familia) expect(v.pessoas[id].municipioId).toBe(CASA);
    expect(ondeMora(v)).toMatch(/alojamento/);
    expect(lar71(v)).toBe('alojamento');
    expect(ambientesAtuais(v).some(x => x.chave.includes(CASA))).toBe(false);
    expect(orcamento(v).saidas.some(l => /Mercado|Aluguel/.test(l.rotulo))).toBe(false);
    expect(remuneracaoDaBase30(v, v.caminhos.esporte!).beneficios).toContain('alojamento no clube');
    expect(cabeNoAlojamento74(v, { id: 'adu_vizinho', tema: 'casa' })).toBe(false);
  });

  it('de um alojamento para outro, e a dispensa devolve a casa de origem com quem morava nela', () => {
    const v = jovem(15), familia = moraCom(v).map(p => p.id).sort();
    entrarNaBase(v, 'futebol', LONGE, 'Santos');
    transferirNaBase30(v, v.caminhos.esporte!, proposta(v, 'Palmeiras', OUTRA));
    expect(v.moradia.municipioId).toBe(OUTRA);
    expect(v.moradia.alojamento74!.casa.municipioId).toBe(CASA);
    encerrarCarreira(v, v.caminhos.esporte!, 'dispensa');
    expect(v.moradia).toMatchObject({ tipo: 'pais', municipioId: CASA });
    expect(v.moradia.alojamento74).toBeUndefined();
    expect(moraCom(v).map(p => p.id).sort()).toEqual(familia);
  });

  it('transferir-se para a cidade da família é voltar para casa, sem perder a base', () => {
    const v = jovem(15);
    entrarNaBase(v, 'futebol', LONGE, 'Santos');
    transferirNaBase30(v, v.caminhos.esporte!, proposta(v, 'Ponte Preta', CASA));
    expect(v.moradia).toMatchObject({ tipo: 'pais', municipioId: CASA });
    expect(v.caminhos.esporte!.fase).toBe('base');
  });

  it('antes dos 14 mora em casa; aos 14 o clube aloja (e o save antigo, já transferido, se acerta)', () => {
    const v = jovem(13);
    entrarNaBase(v, 'futebol', LONGE, 'Santos');
    expect(v.moradia.municipioId).toBe(CASA);
    v.t += 12 * (14 - idade(v));
    acomodar74(v);
    expect(v.moradia.municipioId).toBe(LONGE);
  });

  it('o contrato profissional: menor de idade segue no alojamento, adulto passa a morar por conta', () => {
    const j = jovem(17);
    entrarNaBase(j, 'futebol', LONGE, 'Santos');
    profissionalizar(j, criarRng(1), 4);
    expect(j.trabalho.atual!.municipioId).toBe(j.caminhos.esporte!.municipioId);
    expect(j.moradia.municipioId).toBe(j.caminhos.esporte!.municipioId);
    j.t += 12; acomodar74(j);
    expect(['aluguel', 'republica']).toContain(j.moradia.tipo);
    expect(j.moradia.municipioId).toBe(j.caminhos.esporte!.municipioId);
  });

  it('três anos de vida no alojamento não derrubam nada, e a cidade segue sendo a do clube', () => {
    let v = jovem(14);
    entrarNaBase(v, 'futebol', LONGE, 'Santos');
    v = viverAte(v, 17);
    if (v.morte) return;
    if (v.caminhos.esporte?.fase === 'base') expect(v.moradia.municipioId).toBe(v.caminhos.esporte.municipioId);
    else expect(v.moradia.alojamento74).toBeUndefined();
  });
});
