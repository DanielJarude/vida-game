/**
 * VIDA 59 · a crise do negócio: o prejuízo que fechava a firma na hora abre, na primeira vez, uma crise com saídas.
 * Cada saída faz o que diz; a crise sem resposta por um ano fecha; a segunda crise em menos de cinco anos fecha.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import { describe, expect, it } from 'vitest';
import { adulto, comParceiro } from './cenarios';
import { transacao } from '../nucleo';
import type { Negocio, Vida } from '../tipos';
import { CRISE59 } from '../sistemas/ganchos59';
import { esperas58 } from '../sistemas/ganchos58';
import { rodarGanchosDoAno39 } from '../sistemas/ganchosDoAno39';
import { negocioAberto } from '../sistemas/negocio';
import { criseAberta59, dispCrise59, fazerCrise59, romboDaCrise59, saidasDaCrise59, sociosDaFamilia59, valorDoEquipamento59, valorDoSocio59 } from '../v59/crise59';

const NEG: Negocio = { tipo: 'transportadora', nome: 'Transportes Camargo', ocupacaoId: 'dono_transportadora', tInicio: 0, capital: 100000, clientela: 30, estado: 'apertado', anosNoVermelho: 0, caixa: 0 } as Negocio;
const emCrise = (semente: number, fn?: (x: Vida) => void) => transacao(adulto(40, { semente }), x => {
  x.caminhos.negocio = { ...NEG, tInicio: x.t - 12 };
  x.financas.conta = -90000;
  fn?.(x);
  expect(CRISE59.abrir!(x, x.caminhos.negocio, 112600)).toBe(true);
}).vida;
const faz = (v: Vida, op: Parameters<typeof fazerCrise59>[1]) => { let texto = ''; const d = transacao(v, x => { texto = fazerCrise59(x, op); }).vida; return { v: d, texto }; };

describe('VIDA 59 · a crise do negócio', () => {
  it('abre com quatro saídas, aparece no que espera resposta e diz o efeito de cada uma', () => {
    const v = emCrise(5921);
    expect(criseAberta59(v)?.falta).toBe(112600);
    expect(esperas58(v).some(e => e.id.startsWith('crise59:'))).toBe(true);
    const s = saidasDaCrise59(v);
    expect(s.map(x => x.id)).toEqual(['credito', 'enxugar', 'socio', 'fechar']);
    for (const x of s) expect(x.efeito.length).toBeGreaterThan(20);
    expect(romboDaCrise59(v)).toBe(90000);
  });

  it('o crédito cobre o rombo e deixa a dívida no nome do dono', () => {
    const v = emCrise(5922);
    const r = faz(v, { o: 'crise59', saida: 'credito' });
    expect(r.v.financas.conta).toBe(v.financas.conta + 90000);
    expect(r.v.financas.dividas.some(d => /segurar Transportes Camargo/.test(d.descricao) && d.saldo === 90000)).toBe(true);
    expect(criseAberta59(r.v)).toBeUndefined();
    expect(negocioAberto(r.v)?.estado).not.toBe('fechado');
    expect(negocioAberto(r.v)?.caixa ?? 0).toBe(0);
  });

  it('enxugar vende equipamento: entra o valor dito, o capital cai 30% e o movimento cai 8', () => {
    const v = emCrise(5923);
    const r = faz(v, { o: 'crise59', saida: 'enxugar' });
    expect(r.v.financas.conta - v.financas.conta).toBe(valorDoEquipamento59(NEG));
    expect(negocioAberto(r.v)!.capital).toBe(70000);
    expect(negocioAberto(r.v)!.clientela).toBe(22);
  });

  it('o sócio da família entra com 40% e o dinheiro dito', () => {
    const v = emCrise(5924, x => { comParceiro(x, { estagio: 'casamento', anos: 10 }); });
    const par = sociosDaFamilia59(v)[0];
    expect(par).toBeTruthy();
    const r = faz(v, { o: 'crise59', saida: 'socio', socio: par.id });
    const n = negocioAberto(r.v)!;
    expect([n.socioId, n.parteSocio]).toEqual([par.id, 0.4]);
    expect(r.v.financas.conta - v.financas.conta).toBe(valorDoSocio59(NEG));
    expect(dispCrise59(v, { o: 'crise59', saida: 'socio', socio: 'ninguem' }).grau).not.toBe('permitido');
  });

  it('sem família, o sócio vem de fora, com nome', () => {
    const r = faz(emCrise(5925), { o: 'crise59', saida: 'socio' });
    const n = negocioAberto(r.v)!;
    expect(r.v.pessoas[n.socioId!]?.nome).toBeTruthy();
  });

  it('fechar encerra o negócio por decisão', () => {
    const r = faz(emCrise(5926), { o: 'crise59', saida: 'fechar' });
    expect(r.v.caminhos.negocio?.estado).toBe('fechado');
  });

  it('um ano sem resposta fecha; a segunda crise em menos de cinco anos não abre', () => {
    const v = emCrise(5927);
    const depois = transacao(v, (x, r) => { x.t += 12; rodarGanchosDoAno39(x, r); }).vida;
    expect(depois.caminhos.negocio?.estado).toBe('fechado');
    const resolvida = faz(emCrise(5928), { o: 'crise59', saida: 'enxugar' }).v;
    transacao(resolvida, x => { x.t += 24; expect(CRISE59.abrir!(x, x.caminhos.negocio!, 50000)).toBe(false); });
    transacao(resolvida, x => { x.t += 72; expect(CRISE59.abrir!(x, x.caminhos.negocio!, 50000)).toBe(true); });
  });
});
