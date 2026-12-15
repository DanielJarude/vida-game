/** VIDA 52 · menus: os rumos novos do explorador de carreiras (técnico, dono, sócio, torcida, inteligência, submundo). */
import { describe, expect, it } from 'vitest';
import { trajetorias26 } from '../v26/carreira/trajetorias26';
import { CARGOS_SOCIO52, CARGOS_TORCIDA52 } from '../v26/carreira/outrosRumos52';
import { CARGOS40 } from '../sistemas/torcida40';
import { CARGOS_SOCIO41 } from '../v41/clube/socio41';
import { nova } from './ajuda';

describe('VIDA 52 · menus — os rumos do explorador', () => {
  it('os cargos repetidos continuam iguais aos dos sistemas', () => {
    expect(CARGOS_TORCIDA52).toEqual([...CARGOS40]);
    expect(CARGOS_SOCIO52).toEqual([...CARGOS_SOCIO41]);
  });
  it('onze rumos, com ids únicos e etapas; sem vida, ninguém está em andamento', () => {
    const t = trajetorias26();
    const r = t.filter(x => x.grupo === 'rumos');
    // VIDA 55: os onze continuam, na mesma ordem; depois deles vêm o cinema, o espaço, o samba e as carreiras do submundo.
    expect(r.map(x => x.id).slice(0, 11)).toEqual(['rumo_tecnico', 'rumo_dono_clube', 'rumo_org_esports', 'rumo_socio', 'rumo_torcida', 'rumo_empresario', 'rumo_terra', 'rumo_influenciador', 'rumo_religiosa', 'rumo_inteligencia', 'rumo_submundo']);
    expect(new Set(t.map(x => x.id)).size).toBe(t.length);
    for (const x of r) { expect(x.etapas.length).toBeGreaterThan(1); expect(x.estado).not.toBe('andamento'); expect(x.ir?.destino).toBeTruthy(); }
  });
  it('a vida marca onde está: torcida e técnico', () => {
    const v = nova({ semente: 52, genero: 'feminino', municipioId: 'recife-pe' } as never);
    v.t = v.eu.tNasc + 25 * 12; v.momento = null;
    v.torcida40 = { clube: 'x', pais: 'BR', nome: 'Garra', desde: v.t, cargo: 3, tCargo: v.t, reputacao: 50, jogos: 0, caravanas: 0, brigas: 0, amigos: [] } as never;
    const tor = trajetorias26(v).find(x => x.id === 'rumo_torcida')!;
    expect(tor.estado).toBe('andamento');
    expect(tor.etapas[3].aqui).toBe(true);
    expect(tor.porque).toMatch(/diretor/);
  });
});
