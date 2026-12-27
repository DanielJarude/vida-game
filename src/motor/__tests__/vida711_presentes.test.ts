/** VIDA 71.1 · dar e receber casa, carro, joia e dinheiro; o que é dado muda de dono de verdade. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar71';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { criarRng } from '../rng';
import { exportarVida, importarVida } from '../save';
import { presentesDeVolta711 } from '../sistemas/presentesDeVolta711';
import { anoDosPresentes711, casasPara711, joias711, leitura711, ofertaDeAgora711, veiculosPara711, type OQue711 } from '../v71/presentes711';
import { modeloVeiculo, versaoVeiculo } from '../dados/bens';
import { REACOES711 } from '../v71/dados/presentes711';
import type { Imovel, Vida } from '../tipos';
import { adulto, comFilho, comParceiro, comParente, pessoaNova } from './cenarios';
import { vincular } from '../pessoas';

const A = (op: Record<string, unknown>) => ({ tipo: 'personalizar', op: { o: 'presente711', ...op } }) as unknown as Acao;
const dar = (para: string, oque: OQue711) => A({ fazer: 'dar', para, oque });
const rica = (i = 45): Vida => { const v = adulto(i); v.financas.conta = 9_000_000; v.financas.dividas = []; v.presentes711 = undefined; return v; };
const ok = (v: Vida, a: Acao): Vida => { const d = disponibilidade(v, a); expect(podeTentar(d), d.motivo).toBe(true); return executar(v, a).vida; };
const motivo = (v: Vida, a: Acao) => { const d = disponibilidade(v, a); expect(podeTentar(d)).toBe(false); return d.motivo ?? ''; };
const casa = (v: Vida, extra: Partial<Imovel> = {}): Imovel => { const b = { id: `i${v.seq++}`, tipo: 'imovel', modeloId: 'apto_2q', nome: 'apartamento de dois quartos', valor: 300000, precoPago: 300000, tCompra: v.t - 60, municipioId: v.moradia.municipioId, estado: 80, dono: 'eu', ...extra } as Imovel; v.financas.bens.push(b); return b; };

describe('dar', () => {
  it('a casa comprada vai para o nome do filho, que sai de casa, e a conta paga preço e escritura', () => {
    const v = rica(), f = comFilho(v, 26, { casa: true }), o = casasPara711(v, f.p)[0], q: OQue711 = { tipo: 'imovel', oferta: o.id };
    const l = leitura711(v, f.p.id, q)!; expect(l.destino).toBe('sai_da_sua'); expect(l.conta.total).toBeGreaterThan(o.preco);
    const n = ok(v, dar(f.p.id, q));
    expect(n.pessoas[f.p.id].posses!.bens).toHaveLength(1);
    expect(n.vinculos[f.p.id].convivio).not.toContain('casa');
    expect(v.financas.conta - n.financas.conta).toBe(l.conta.total);
    expect(n.presentes711!.dados[0]).toMatchObject({ para: f.p.id, tipo: 'imovel' });
    expect(motivo(n, dar(f.p.id, { tipo: 'dinheiro', valor: 1000 }))).toMatch(/já ganhou/);
  });
  it('o carro serve para a idade, e a amizade rasa recusa', () => {
    const v = rica(), f = comFilho(v, 12, { casa: true });
    expect(veiculosPara711(v, f.p).every(o => !/^carro/.test(o.modeloId))).toBe(true);
    const p = pessoaNova(v, 40), vin = vincular(v, p, { origem: 'trabalho', proximidade: 30 }), o = veiculosPara711(v, p).find(x => x.preco > 20000)!;
    expect(motivo(v, dar(p.id, { tipo: 'veiculo', oferta: o.id }))).toMatch(/recusaria|intimidade/);
    vin.proximidade = 90;
    const n = ok(v, dar(p.id, { tipo: 'veiculo', oferta: o.id }));
    expect(n.pessoas[p.id].posses!.bens[0].tipo).toBe('veiculo');
  });
  it('o que já é seu muda de dono; onde se mora e o que a Justiça bloqueou não', () => {
    const v = rica(), f = comFilho(v, 30), b = casa(v);
    v.financas.dividas.push({ id: 'd1', tipo: 'imovel', nome: 'Financiamento', saldo: 50000, parcela: 1000, bemId: b.id } as never);
    const l = leitura711(v, f.p.id, { tipo: 'bem', id: b.id })!; expect(l.conta.quitar).toBe(50000);
    const n = ok(v, dar(f.p.id, { tipo: 'bem', id: b.id }));
    expect(n.financas.bens.some(x => x.id === b.id)).toBe(false); expect(n.financas.dividas.some(d => d.bemId === b.id)).toBe(false);
    v.moradia.imovelId = b.id; expect(motivo(v, dar(f.p.id, { tipo: 'bem', id: b.id }))).toMatch(/mora aqui/);
  });
  it('joia e dinheiro chegam a quem ganhou', () => {
    let v = rica(); const { p } = comParceiro(v, { anos: 12 }), j = joias711(v)[0];
    if (j) { v = ok(v, dar(p.id, { tipo: 'joia', oferta: j.id })); expect(v.pessoas[p.id].posses!.colecao).toHaveLength(1); }
    const f = comFilho(v, 30), antes = v.financas.conta; v = ok(v, dar(f.p.id, { tipo: 'dinheiro', valor: 10000 }));
    expect(antes - v.financas.conta).toBe(10000); expect(v.pessoas[f.p.id].posses!.dinheiro).toBeGreaterThanOrEqual(10000);
  });
  it('a casa passa para o nome dos dois', () => {
    const v = rica(), { p, vin } = comParceiro(v), b = casa(v, { herdado: true }); v.moradia.imovelId = b.id; const c = vin.confianca;
    const n = ok(v, A({ fazer: 'dois', bem: b.id })), x = n.financas.bens.find(y => y.id === b.id) as Imovel;
    expect(x.dono).toBe('casal'); expect(x.herdado).toBeUndefined(); expect(n.vinculos[p.id].confianca).toBeGreaterThanOrEqual(c);
  });
});

describe('receber', () => {
  const comOferta = () => { const v = rica(); const { p } = comParente(v, 'pai', 74, 'masculino', 80); p.posses = { dinheiro: 0, bens: [{ ...casa(v), id: 'dele' }], historia: [] }; v.financas.bens = []; v.presentes711 = { dados: [], feitas: [], ditos: [], recebidos: [], oferta: { id: 'em_vida', de: p.id, t: v.t, tipo: 'imovel', nome: 'o apartamento de dois quartos', valor: 300000, preco: 0, bem: structuredClone(p.posses.bens[0]), dela: 'dele' } }; return { v, p }; };
  it('aceitar traz a casa só para você; dividir custa a metade; recusar não muda nada', () => {
    const { v, p } = comOferta();
    const a = ok(v, A({ fazer: 'responder', como: 'aceitar' }));
    expect(a.financas.bens[0]).toMatchObject({ tipo: 'imovel', herdado: true, dono: 'eu' }); expect(a.pessoas[p.id].posses!.bens).toHaveLength(0);
    const m = ofertaDeAgora711(v)!.metade, d = ok(v, A({ fazer: 'responder', como: 'dividir' })); expect(v.financas.conta - d.financas.conta).toBe(m);
    const r = ok(v, A({ fazer: 'responder', como: 'recusar' })); expect(r.financas.bens).toHaveLength(0); expect(r.presentes711!.oferta).toBeUndefined();
  });
  it('sem resposta, a oferta passa com o ano e não se repete', () => {
    const { v } = comOferta(); v.t += 12; anoDosPresentes711(v, criarRng(3));
    expect(v.presentes711!.feitas).toContain('em_vida'); expect(v.presentes711!.oferta?.id).not.toBe('em_vida');
  });
  it('a pessoa certa oferece, e o motivo cabe na vida', () => {
    const vistos = new Set<string>();
    for (let s = 1; s <= 12; s++) { const v = adulto(24, { semente: s }); v.presentes711 = undefined; v.origem.reserva = 2_000_000; v.trabalho.licencas.push('cnh'); v.financas.bens = []; comParente(v, 'mae', 50, 'feminino', 85); anoDosPresentes711(v, criarRng(s)); const x = ofertaDeAgora711(v); if (x) { vistos.add(x.o.id); expect(x.texto).not.toMatch(/undefined|NaN/); } }
    expect(vistos).toContain('carteira'); for (const id of vistos) expect(['carteira', 'avo_peca', 'seu_velho']).toContain(id);
  });
});

describe('variedade', () => {
  it('a peça de família muda de uma vida para outra, e traz a história dela', () => {
    const nomes = new Set<string>(), base = adulto(30);
    for (let s = 1; s <= 400 && nomes.size < 5; s++) {
      const v = structuredClone(base); v.presentes711 = undefined; v.trabalho.licencas = []; v.origem.reserva = 0; comParente(v, 'mae', 78, 'feminino', 85); anoDosPresentes711(v, criarRng(s));
      const x = ofertaDeAgora711(v); if (x?.o.id !== 'avo_peca') continue;
      nomes.add(x.o.nome); if (/^os /.test(x.o.nome)) expect(x.texto).toContain('estavam os');
      const n = ok(v, A({ fazer: 'responder', como: 'aceitar' })); expect(n.financas.colecao!.slice(-1)[0]).toMatchObject({ deFamilia: true, procedencia: 'presente' });
    }
    expect(nomes.size).toBeGreaterThanOrEqual(5);
  });
  it('quem dirige e não tem carro ganha carro, nunca uma van', () => {
    let carros = 0; const base = adulto(23); base.financas.bens = []; base.trabalho.licencas = ['cnh']; base.origem.reserva = 3_000_000; comParente(base, 'mae', 50, 'feminino', 85);
    for (let s = 1; s <= 30; s++) { const v = structuredClone(base); v.presentes711 = undefined; anoDosPresentes711(v, criarRng(s)); const b = ofertaDeAgora711(v)?.o.bem; if (b?.tipo === 'veiculo') { carros++; expect(versaoVeiculo(b.versaoId)?.classe).not.toBe('utilitario'); expect(b.valor).toBeLessThan(160000); } }
    expect(carros).toBeGreaterThan(5);
  });
  it('bicicleta e patinete não têm texto de carro', () => {
    for (const i of [14, 35, 70]) { const v = rica(48), { p } = comParente(v, i > 60 ? 'mae' : 'irmao', i, 'feminino', 85), o = veiculosPara711(v, p).find(x => modeloVeiculo(x.modeloId).categoria === 'bicicleta')!; const r = executar(v, dar(p.id, { tipo: 'veiculo', oferta: o.id })); expect(JSON.stringify(r)).not.toMatch(/regulou o banco, os espelhos|porta de trás|cinto, nada de bebida/); }
  });
});

describe('depois', () => {
  it('trinta anos de presentes: textos inteiros, cada um uma vez, e o save abre igual', () => {
    const v = rica(40), f = comFilho(v, 25), g = comFilho(v, 22); let n = ok(v, dar(f.p.id, { tipo: 'imovel', oferta: casasPara711(v, f.p)[0].id }));
    n = ok(n, dar(g.p.id, { tipo: 'veiculo', oferta: veiculosPara711(n, g.p).find(x => x.preco > 20000)!.id }));
    const r = criarRng(9), antes = n.biografia.length; for (let i = 0; i < 20; i++) { n.t += 12; anoDosPresentes711(n, r); }
    const novos = n.biografia.slice(antes).map(e => e.texto); expect(new Set(novos).size).toBe(novos.length);
    expect(novos.join(' ')).not.toMatch(/undefined|NaN|\$\{|\[object|  /); expect(new Set(n.presentes711!.ditos).size).toBe(n.presentes711!.ditos.length);
    const volta = importarVida(exportarVida(n)); expect(JSON.stringify(volta)).toContain('presentes711');
  });
  it('quando a pessoa morre sem ninguém, o que você deu volta; com cônjuge, fica com a pessoa', () => {
    const v = rica(), { p } = comParente(v, 'pai', 75, 'masculino', 80), par = pessoaNova(v, 70, 'feminino');
    const n = ok(v, dar(p.id, { tipo: 'imovel', oferta: casasPara711(v, p)[0].id })); expect(n.pessoas[p.id].posses!.so711).toBe(true);
    const x = structuredClone(n), q = n.financas.bens.length;
    presentesDeVolta711(n, n.pessoas[p.id]); expect(n.financas.bens).toHaveLength(q + 1); expect(n.presentes711!.dados[0].fim).toBe('voltou');
    presentesDeVolta711(x, x.pessoas[p.id], x.pessoas[par.id]); expect(x.pessoas[par.id].posses!.bens).toHaveLength(1);
  });
  it('sempre há uma reação para cada tipo', () => { for (const t of ['veiculo', 'imovel', 'peca', 'dinheiro']) expect(REACOES711.filter(r => r.tipo === t).length).toBeGreaterThan(2); });
});
