/** VIDA 75 · o que entrou nas lojas, nas garagens, nos anúncios e nas empresas: sem repetir id, com desenho próprio, à venda onde e quando existe. */
import '../sistemas/extrasCarregar53';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { COISAS } from '../dados/coisas';
import { usosDaCoisa, variantesDaCoisa } from '../dados/pertences';
import { COISAS_75, COISAS_DESDE_75, COMODO_75, DA_AGUA_75 } from '../dados75/coisas75';
import { ITENS_DESDE_75, ITENS_ESTILO_75 } from '../dados75/estilo75';
import { MORADIAS_75 } from '../dados75/moradias75';
import { PRODUTOS_75, PRODUTOS_PEQUENOS_75 } from '../dados75/produtos75';
import { ITENS_ESTILO } from '../dados/estilo';
import { MORADIAS, VERSOES_VEICULO, versaoVeiculo } from '../dados/bens';
import { DESDE_75, VERSOES_75 } from '../dados/veiculos75';
import { CORTES } from '../dados/estilo';
import { CORTES_75 } from '../dados/aparencia75';
import { PRODUTOS_13, PRODUTOS_PEQUENOS_13 } from '../dados/produtos13';
import { SETORES_GRANDES } from '../dados/empresas129';
import { ondeComprar } from '../sistemas/lojas';
import { comprarCoisa, disponibilidadeComprarCoisa } from '../sistemas/coisas';
import { disponibilidadeUsarCoisa, usarCoisa } from '../sistemas/pertences';
import { itemDeEstiloAVenda } from '../eras/base/moda';
import { ofertasDeImoveis } from '../sistemas/mercado';
import { amostraDoObjeto } from '../../ui/ilustracao/objetos';
import { amostraDoVeiculo } from '../../ui/ilustracao/veiculos';
import { MEDIDAS } from '../../ui/ilustracao/medidas';
import { PECAS } from '../../ui/avatar/pecas';
import { ESTILOS_DE_CASA40 } from '../../ui/v14/fachadas/casas14';
import { cidadesDoPais, municipio, MUNICIPIOS, pertoDaAgua } from '../dados/lugares';
import { MORADIAS_REGIONAIS40, serveAqui40 } from '../dados/moradias40';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const unicos = (l: readonly { id: string }[]) => expect(new Set(l.map(x => x.id)).size).toBe(l.length);
const rico = (cidade: string): Vida => { const v = adulto(35, { semente: 751, municipioId: cidade }); v.financas.conta = 9e6; return v; };

describe('VIDA 75 · o catálogo cresceu sem repetir', () => {
  it('nenhum id aparece duas vezes em lista nenhuma', () => {
    unicos(COISAS); unicos(ITENS_ESTILO); unicos(MORADIAS); unicos(VERSOES_VEICULO); unicos(CORTES);
    for (const s of SETORES_GRANDES) unicos(PRODUTOS_13.filter(p => p.setor === s.id));
    for (const t of new Set(PRODUTOS_PEQUENOS_13.map(p => p.tipo))) unicos(PRODUTOS_PEQUENOS_13.filter(p => p.tipo === t));
    expect(CORTES_75.length).toBe(24);
  });

  it('nenhum nome novo repete um que já existia', () => {
    const nomes = (l: readonly { id: string; nome: string }[], novos: readonly { id: string; nome: string }[]) => { for (const n of novos) expect(l.filter(x => x.nome.toLowerCase() === n.nome.toLowerCase()).map(x => x.id), n.nome).toEqual([n.id]); };
    nomes(COISAS, COISAS_75); nomes(ITENS_ESTILO, ITENS_ESTILO_75); nomes(MORADIAS, MORADIAS_75);
  });
});

describe('VIDA 75 · as coisas das lojas', () => {
  it('cada uma tem cor, medida, cômodo, uso com três textos e desenho próprio', () => {
    const desenhos = new Set<string>();
    for (const c of COISAS_75) {
      expect(variantesDaCoisa(c.id).length, c.id).toBeGreaterThan(1);
      expect(MEDIDAS[c.id], c.id).toBeTruthy();
      expect(COMODO_75[c.id], c.id).toBeTruthy();
      const usos = usosDaCoisa(c.id);
      expect(usos.length, c.id).toBeGreaterThan(0);
      for (const u of usos) if (u.com) for (const t of u.textos) expect(t, c.id).toContain('{nome}'); else expect(u.textos.length, `${c.id}/${u.id}`).toBeGreaterThanOrEqual(3);
      const a = amostraDoObjeto(c.id, variantesDaCoisa(c.id)[0].cor);
      expect(JSON.stringify(a), c.id).not.toMatch(/NaN|undefined/);
      desenhos.add(JSON.stringify(a.pecas));
    }
    expect(desenhos.size).toBe(COISAS_75.length);
    for (const id of Object.keys(COISAS_DESDE_75)) expect(COISAS_75.some(c => c.id === id), id).toBe(true);
  });

  it('têm loja na cidade grande e, compradas, servem para alguma coisa', () => {
    const santos = rico('santos-sp'), capital = rico('sao-paulo-sp');
    for (const c of COISAS_75) {
      expect(ondeComprar(capital, { tipo: 'coisa', id: c.id }).length, c.id).toBeGreaterThan(0);
      const v = structuredClone(santos);
      expect(disponibilidadeComprarCoisa(v, c.id).grau, c.id).toBe('permitido');
      comprarCoisa(v, c.id);
      const t = v.financas.coisas!.find(x => x.coisaId === c.id)!;
      const u = usosDaCoisa(c.id).find(x => !x.com)!;
      expect(disponibilidadeUsarCoisa(v, t.id, u.id).grau, c.id).toBe('permitido');
      expect(usarCoisa(v, t.id, u.id), c.id).not.toMatch(/undefined|\{/);
    }
    const seco = rico(MUNICIPIOS.find(m => m.pais.toLowerCase() === 'br' && !pertoDaAgua(m.id))!.id);
    for (const id of Object.keys(DA_AGUA_75)) expect(disponibilidadeComprarCoisa(seco, id).grau, id).toBe('impossivel');
  });
});

describe('VIDA 75 · roupas, veículos, moradias e empresas', () => {
  it('toda roupa nova tem desenho, estilo e ocasião; a que tem data só aparece a partir dela', () => {
    for (const i of ITENS_ESTILO_75) { expect(PECAS[i.id], i.id).toBeTruthy(); expect(i.estilos!.length, i.id).toBeGreaterThan(0); expect(i.ocasioes!.length, i.id).toBeGreaterThan(0); }
    const v = { era: {} } as unknown as Vida;
    for (const [id, ano] of Object.entries(ITENS_DESDE_75)) { expect(itemDeEstiloAVenda(v, id, ano - 1), id).toBe(false); expect(itemDeEstiloAVenda(v, id, ano), id).toBe(true); }
  });

  it('todo veículo novo tem classe, ano de chegada e desenho que não é o de outro', () => {
    const desenhos = new Map<string, string>();
    for (const x of VERSOES_VEICULO.filter(y => !y.epoca && !y.exclusivo70 && y.forma)) desenhos.set(x.id, JSON.stringify(amostraDoVeiculo(x.forma!, '#3a6496', x.id).pecas));
    for (const x of VERSOES_75) {
      expect(versaoVeiculo(x.id)?.classe, x.id).toBe(x.classe);
      if (!x.ano) expect(DESDE_75[x.id], x.id).toBeGreaterThan(1900);
      const d = desenhos.get(x.id)!;
      expect(d, x.id).not.toMatch(/NaN|undefined/);
      expect([...desenhos].filter(([, y]) => y === d).map(([id]) => id), x.id).toEqual([x.id]);
    }
  });

  it('toda moradia nova tem fachada própria; aparece no lugar dela e não nos outros', () => {
    for (const m of MORADIAS_75) expect(ESTILOS_DE_CASA40, m.id).toContain(m.estilo);
    // Cada tipo regional (os da 40 também) existe em pelo menos uma cidade do jogo: a casa de praia e a palafita nunca apareciam.
    for (const m of MORADIAS_REGIONAIS40) { const cidades = m.onde.municipios?.map(municipio) ?? (m.onde.paises ?? ['BR']).flatMap(p => [...cidadesDoPais(p)]); expect(cidades.some(c => [2026, 1975, 1940].some(ano => serveAqui40(m, c, ano))), m.id).toBe(true); }
    const tipos = (cidade: string) => { const v = adulto(30, { semente: 75, municipioId: cidade }); return new Set([...ofertasDeImoveis(v, 'venda'), ...ofertasDeImoveis(v, 'aluguel')].map(o => o.modeloId)); };
    const sp = tipos('sao-paulo-sp'), londres = tipos('gb:londres');
    expect(sp.has('studio_br')).toBe(true);
    expect(sp.has('canal_nl')).toBe(false);
    expect(londres.has('studio_br')).toBe(false);
  });

  it('todo produto novo aponta para um item do ramo e não é o neutro; a agroindústria e o laticínio têm os seus', () => {
    for (const p of PRODUTOS_75) {
      const s = SETORES_GRANDES.find(x => x.id === p.setor)!;
      expect(s?.itens.some(i => i.id === p.item), p.id).toBe(true);
      expect(PRODUTOS_13.find(x => x.setor === p.setor && x.item === p.item)!.id, p.id).not.toBe(p.id);
    }
    for (const t of ['agroindustria', 'laticinio', 'restaurante', 'clinica', 'academia', 'estudio', 'hotel', 'loja']) expect(PRODUTOS_PEQUENOS_75.filter(p => p.tipo === t).length, t).toBe(t === 'estudio' ? 4 : 5);
  });
});
