// @vitest-environment jsdom
/** VIDA 55 · as buscas entendem palavra errada, parecida e equivalente, sem mudar o que a busca certa já achava. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../../motor/mundo/carregar';
import { adulto } from '../../motor/__tests__/cenarios';
import { buscarNasLojas, indiceDeCompras } from '../../motor/sistemas/lojas';
import { corrigirBusca55, filtrarComCorrecao55 } from '../../motor/v55/buscaParecida55';
import { trajetorias26 } from '../../motor/v26/carreira/trajetorias26';
import { buscarTrajetorias } from '../v26/central/buscaDeTrajetorias';
import { buscarIntencoes } from '../navegacao';
import { CURSOS } from '../../motor/dados/cursos';

beforeAll(async () => { await carregarMundo(); });
const vida = () => adulto(30, { semente: 7, municipioId: 'rio-de-janeiro-rj' });

describe('VIDA 55 · busca com palavra errada', () => {
  const nasLojas: [string, string][] = [['geladera', 'geladeira'], ['refrigerador', 'geladeira'], ['xuteira', 'chuteira'], ['televizao', 'tv'], ['televisao', 'tv'], ['smartfone', 'celular'], ['notbook', 'notebook'], ['relojio', 'relogio'], ['tenes', 'tenis'], ['samsumg', 'samsung'], ['camiza flamego', 'camisa flamengo'], ['oculoz', 'oculos'], ['bicicreta', 'bicicleta']];
  for (const [errada, certa] of nasLojas) it(`lojas: "${errada}" acha o mesmo que "${certa}"`, () => {
    const ind = indiceDeCompras(vida());
    const ids = (t: string) => buscarNasLojas(ind, { texto: t }).map(x => x.produto.id);
    expect(ids(certa).length, certa).toBeGreaterThan(0);
    expect(ids(errada).some(id => ids(certa).includes(id)), ids(errada).join()).toBe(true);
  });
  const carreiras: [string, string][] = [['astronalta', 'rumo_astronauta'], ['sinema', 'rumo_cinema'], ['carnavau', 'rumo_samba'], ['tocida', 'rumo_torcida'], ['bixo', 'crime_bicheiro'], ['samab', 'rumo_samba']];
  for (const [q, id] of carreiras) it(`carreiras: "${q}"`, () => expect(buscarTrajetorias(trajetorias26(vida()), q).slice(0, 5).map(t => t.id)).toContain(id));
  it('menu: namorar e faculdade escritos errado', () => {
    for (const [q, certa] of [['namrorar', 'namorar'], ['facudade', 'faculdade'], ['futbeol', 'futebol']]) expect(buscarIntencoes(q)[0]?.quero, q).toBe(buscarIntencoes(certa)[0].quero);
  });
  it('faculdade: engenharia, medicina e direito', () => {
    const acha = (q: string) => filtrarComCorrecao55(CURSOS, q, c => c.nome, c => c.nome.toLowerCase().includes(q)).map(c => c.nome).join();
    expect(acha('enjenharia')).toMatch(/Engenharia/); expect(acha('medisina')).toMatch(/Medicina/); expect(acha('advogado')).toMatch(/Direito/);
  });
  it('o que não existe continua sem resultado, e a palavra certa não é trocada', () => {
    expect(buscarNasLojas(indiceDeCompras(vida()), { texto: 'xyzwkq' })).toEqual([]);
    expect(corrigirBusca55('geladeira', ['Geladeira duplex'])).toBeUndefined();
    expect(corrigirBusca55('dinossauro', ['Geladeira duplex', 'Sofá'])).toBeUndefined();
  });
});
