/** VIDA 40 · item 4 — mais cortes e barbas; a cor da barba separada da do cabelo (escolha, não genética). */
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidadeAparencia, mudarAparencia } from '../sistemas/estilo';
import { genesDe } from '../sistemas/identidade';
import { BARBAS, CORTES } from '../dados/estilo';
import { BARBAS_40, CORTES_40 } from '../dados40/aparencia40';

describe('VIDA 40 · aparência', () => {
  it('o catálogo cresceu: 19 cortes e 10 barbas novos, sem id repetido', () => {
    expect(CORTES_40.length).toBe(19);
    expect(BARBAS_40.length).toBe(10);
    expect(new Set(CORTES.map(c => c.id)).size).toBe(CORTES.length);
    expect(new Set(BARBAS.map(b => b.id)).size).toBe(BARBAS.length);
  });

  it('a barba ganha cor própria e volta a ser igual à do cabelo; a cor não vai para os genes', () => {
    const v = adulto(30, { semente: 5, genero: 'masculino' });
    v.eu.visual.corCabelo = 'preto';
    mudarAparencia(v, { barba: 'cheia' });
    expect(disponibilidadeAparencia(v, { corBarba: 'ruivo' }).grau).toBe('permitido');
    mudarAparencia(v, { corBarba: 'ruivo' });
    expect(v.eu.visual.corBarba).toBe('ruivo');
    expect(v.eu.visual.corCabelo).toBe('preto');
    expect((genesDe(v.eu) as Record<string, unknown>).corBarba).toBeUndefined();
    mudarAparencia(v, { corBarba: 'igual' });
    expect(v.eu.visual.corBarba).toBeUndefined();
    expect(disponibilidadeAparencia(v, { corBarba: 'igual' }).grau).toBe('incompativel');
  });

  it('sem barba não há o que pintar; cor inventada não existe', () => {
    const v = adulto(30, { semente: 5, genero: 'masculino' });
    v.eu.visual.barba = undefined;
    expect(disponibilidadeAparencia(v, { corBarba: 'azul' }).grau).toBe('impossivel');
    v.eu.visual.barba = 'curta';
    expect(disponibilidadeAparencia(v, { corBarba: 'furta-cor' }).grau).toBe('impossivel');
  });
});
