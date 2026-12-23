/** VIDA 66 · as coisas novas (à venda, com uso, desenho, medida, cômodo e época) e os veículos novos nas regras do dia a dia. */
import '../sistemas/extrasCarregar53';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { COISAS, coisa } from '../dados/coisas';
import { USOS, usosDaCoisa, variantesDaCoisa } from '../dados/pertences';
import { COISAS_DESDE_66, COISAS_66, COMODO_66, DA_AGUA_66, USOS_66 } from '../v66/dados/coisas66';
import { VERSOES_66, DESDE_66 } from '../dados/veiculos66';
import { ondeComprar } from '../sistemas/lojas';
import { comprarCoisa, disponibilidadeComprarCoisa } from '../sistemas/coisas';
import { disponibilidadeUsarCoisa, usarCoisa } from '../sistemas/pertences';
import { disponibilidadeUsoVeiculo, executarUsoVeiculo } from '../sistemas/usos';
import { opcoesDeDeslocamento } from '../sistemas/transporte';
import { rngDe } from '../rng';
import { amostraDoObjeto } from '../../ui/ilustracao/objetos';
import { MEDIDAS } from '../../ui/ilustracao/medidas';
import { MUNICIPIOS, pertoDaAgua } from '../dados/lugares';
import type { Vida, Veiculo } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const feitas = new Map<string, Vida>();
const rico = (cidade = 'santos-sp'): Vida => { if (!feitas.has(cidade)) feitas.set(cidade, adulto(35, { semente: 661, municipioId: cidade })); const v = structuredClone(feitas.get(cidade)!); v.financas.conta = 9e6; return v; };

describe('VIDA 66 · as coisas novas', () => {
  it('cada uma está no catálogo uma vez, com cor, desenho próprio, medida, cômodo, ano e uso', () => {
    const desenhos = new Set<string>();
    for (const c of COISAS_66) {
      expect(COISAS.filter(x => x.id === c.id).length, c.id).toBe(1);
      expect(variantesDaCoisa(c.id).length, c.id).toBeGreaterThan(1);
      expect(MEDIDAS[c.id], c.id).toBeTruthy();
      expect(COMODO_66[c.id], c.id).toBeTruthy();
      // A rede e a horta sempre existiram: não têm ano de chegada.
      if (c.id !== 'rede' && c.id !== 'horta') expect(COISAS_DESDE_66[c.id], c.id).toBeTruthy();
      expect(usosDaCoisa(c.id).length, c.id).toBeGreaterThan(0);
      const a = amostraDoObjeto(c.id, variantesDaCoisa(c.id)[0].cor);
      expect(a.pecas.length, c.id).toBeGreaterThan(4);
      desenhos.add(JSON.stringify(a.pecas));
    }
    expect(desenhos.size).toBe(COISAS_66.length);
  });

  it('todo uso aponta para uma coisa que existe e nenhum repete o id', () => {
    for (const [id, us] of Object.entries(USOS)) { expect(coisa(id), id).toBeTruthy(); expect(new Set(us.map(u => u.id)).size, id).toBe(us.length); for (const u of us) if (u.com) for (const t of u.textos) expect(t, `${id}/${u.id}`).toContain('{nome}'); }
  });

  it('todas têm loja na cidade grande; compradas, servem: o uso responde e mexe na vida', () => {
    const v = rico(); const capital = rico('sao-paulo-sp');
    for (const c of COISAS_66) {
      expect(ondeComprar(capital, { tipo: 'coisa', id: c.id }).length, c.id).toBeGreaterThan(0);
      expect(disponibilidadeComprarCoisa(v, c.id).grau, c.id).toBe('permitido');
      comprarCoisa(v, c.id);
      const t = v.financas.coisas!.find(x => x.coisaId === c.id)!;
      expect(t, c.id).toBeTruthy();
      const u = usosDaCoisa(c.id).find(x => !x.com)!;
      const antes = JSON.stringify({ ...v, biografia: 0, anoAtual: 0 });
      expect(disponibilidadeUsarCoisa(v, t.id, u.id).grau, c.id).toBe('permitido');
      const texto = usarCoisa(v, t.id, u.id);
      expect(texto, c.id).not.toMatch(/undefined|\{/);
      expect(JSON.stringify({ ...v, biografia: 0, anoAtual: 0 }), c.id).not.toBe(antes);
    }
  });

  it('caiaque e prancha de remada só perto de água', () => {
    const seco = MUNICIPIOS.find(m => !pertoDaAgua(m.id))!;
    for (const id of Object.keys(DA_AGUA_66)) { expect(disponibilidadeComprarCoisa(rico('santos-sp'), id).grau, id).toBe('permitido'); expect(disponibilidadeComprarCoisa(rico(seco.id), id).grau, id).toBe('impossivel'); }
  });

  it('o que se comprava sem ter o que fazer agora tem uso', () => {
    for (const id of ['churrasqueira', 'pebolim', 'pingue_pongue', 'fliperama', 'cafeteira', 'sauna', 'banheira', 'saco_pancada', 'forno_pizza']) expect(USOS_66[id]?.length, id).toBeGreaterThan(0);
  });
});

describe('VIDA 66 · os veículos novos no dia a dia', () => {
  const com = (versaoId: string) => {
    const v = rico(); const x = VERSOES_66.find(y => y.id === versaoId)!;
    v.trabalho.licencas = ['cnh', 'nautica', 'piloto', 'multimotor'] as never;
    v.financas.bens = [{ id: 'b1', tipo: 'veiculo', modeloId: x.classe, versaoId, nome: `${x.marca} ${x.modelo}`, valor: 50000, estado: 90, tCompra: v.t, ano: 2024 } as never];
    return v;
  };
  it('todo modelo novo tem ano de chegada', () => { for (const x of VERSOES_66) expect(DESDE_66[x.id] ?? 0, x.id).toBeGreaterThan(1900); });
  it('o quadriciclo não leva ao trabalho; o patinete leva', () => {
    expect(opcoesDeDeslocamento(com('honda_fourtrax')).some(o => o.modo === 'moto')).toBe(false);
    expect(opcoesDeDeslocamento(com('xiaomi_patinete')).some(o => o.modo === 'bicicleta')).toBe(true);
    expect(opcoesDeDeslocamento(com('vw_tera')).some(o => o.modo === 'carro')).toBe(true);
  });
  it('cada tipo novo tem pelo menos um uso que funciona, com texto limpo', () => {
    const usos = ['passear', 'viajar'] as const;
    for (const id of ['ducato_motorhome', 'honda_fourtrax', 'xiaomi_patinete', 'barco_aluminio', 'lagoon_42', 'honda_hornet750', 'vw_tcross']) {
      const v = com(id); const b = v.financas.bens[0] as Veiculo;
      const ok = usos.filter(u => disponibilidadeUsoVeiculo(v, b, u).ok);
      expect(ok.length, id).toBeGreaterThan(0);
      for (const u of ok) expect(executarUsoVeiculo(v, rngDe('u', id, u), b, u), `${id}/${u}`).not.toMatch(/undefined|NaN|\{/);
    }
  });
});
