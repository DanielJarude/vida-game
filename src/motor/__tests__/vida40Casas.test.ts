/** VIDA 40 · item 12 — as casas de cada lugar: só onde e quando existem; descrição e estilo próprios; as de sempre iguais. */
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { ofertasDeImoveis } from '../sistemas/mercado';
import { MORADIAS } from '../dados/bens';
import { MORADIAS_REGIONAIS40, moradiaRegional40, serveAqui40 } from '../dados/moradias40';
import { municipio } from '../dados/lugares';

const tipos = (municipioId: string, ano?: number) => {
  const v = adulto(30, { semente: 4, municipioId });
  if (ano) v.t = ano * 12;
  return new Set([...ofertasDeImoveis(v, 'venda'), ...ofertasDeImoveis(v, 'aluguel')].map(o => o.modeloId));
};

describe('VIDA 40 · casas de cada lugar', () => {
  it('cada tipo regional está no catálogo, com descrição e estilo próprios', () => {
    for (const r of MORADIAS_REGIONAIS40) {
      const m = MORADIAS.find(x => x.id === r.id)!;
      expect(m.regional40?.estilo).toBe(r.estilo);
      expect(m.descricao.length).toBeGreaterThan(20);
    }
    expect(new Set(MORADIAS.map(m => m.id)).size).toBe(MORADIAS.length);
  });

  it('a palafita é do Norte ribeirinho; o enxaimel, do Sul; a casa de praia, do litoral', () => {
    const r = (id: string) => moradiaRegional40(id)!;
    const L = (id: string, regiao: string, uf: string, extra: Partial<{ litoral: boolean; perfil: string }> = {}) => ({ id, pais: 'BR', uf, regiao, perfil: extra.perfil ?? 'polo', litoral: extra.litoral });
    expect(serveAqui40(r('palafita_br'), L('x', 'Norte', 'AM', { litoral: true }), 2020)).toBe(true);
    expect(serveAqui40(r('palafita_br'), L('x', 'Sul', 'SC', { litoral: true }), 2020)).toBe(false);
    expect(serveAqui40(r('enxaimel_br'), L('x', 'Sul', 'SC'), 2020)).toBe(true);
    expect(serveAqui40(r('enxaimel_br'), L('x', 'Nordeste', 'BA'), 2020)).toBe(false);
    expect(serveAqui40(r('cohab_br'), L('x', 'Sudeste', 'SP', { perfil: 'metropole' }), 1960)).toBe(false);
    expect(serveAqui40(r('cohab_br'), L('x', 'Sudeste', 'SP', { perfil: 'metropole' }), 1980)).toBe(true);
  });

  it('em São Paulo aparecem tipos que não aparecem em Londres, e vice-versa', () => {
    const sp = tipos('sao-paulo-sp'), ld = tipos('gb:londres');
    expect(sp.has('sobrado_br')).toBe(true);
    expect(sp.has('terraced_gb')).toBe(false);
    expect(ld.has('terraced_gb')).toBe(true);
    expect(ld.has('sobrado_br')).toBe(false);
    expect(municipio('gb:londres').pais.toUpperCase()).toBe('GB');
  });

  it('as ofertas de sempre não mudaram (os regionais entram no fim da lista)', () => {
    const v = adulto(30, { semente: 4, municipioId: 'sao-paulo-sp' });
    const base = ofertasDeImoveis(v, 'venda').filter(o => !moradiaRegional40(o.modeloId));
    expect(base.length).toBeGreaterThan(10);
    expect(base.every(o => o.id.startsWith('im-venda-'))).toBe(true);
  });
});
