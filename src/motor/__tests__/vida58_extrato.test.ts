/**
 * VIDA 58 · fase 3: o dinheiro que tem nome. Tudo o que a estrada e as viagens mexem na conta tem linha no extrato
 * do ano (antes, o frete, o conserto, a venda do caminhão e a passagem mexiam na conta sem linha).
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { extratoAberto, pendente } from '../sistemas/extrato';
import { casoAberto57, dispEstrada57, fazerEstrada57, fretesDoAno57, pesados57, temCat57, type OpEstrada57 } from '../v57/estrada/estrada57';
import { contaDaViagem57, destinosDaVida57, dispViagem57, fazerViagem57, fechado57, meios57, type OpViagem57 } from '../v57/viagem/viagem57';
import { rendaComFretes58 } from '../sistemas/posse58';
import type { Vida } from '../tipos';

const E = (o: Record<string, unknown>) => ({ o: 'estrada57', ...o }) as OpEstrada57;
function motorista(semente = 5831): Vida {
  return transacao(adulto(30, { semente, municipioId: 'campinas-sp' }), x => {
    if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh');
    x.fatos['cnh57_t'] = x.t - 60;
    x.trabalho.atual = undefined;
    x.financas.conta = 2000000; x.financas.negativado = false;
    x.mente.cognicao = 99; x.mente.estresse = 10;
  }).vida;
}
/** Faz a operação e confere: nada ficou sem linha no extrato. */
function faz(v: Vida, o: OpEstrada57): Vida {
  const antes = pendente(v).conta;
  const r = transacao(v, x => { expect(dispEstrada57(x, o).grau, JSON.stringify(o) + ' ' + (dispEstrada57(x, o).motivo ?? '')).toBe('permitido'); fazerEstrada57(x, o); });
  expect(pendente(r.vida).conta, `sem linha depois de ${JSON.stringify(o)}`).toBeCloseTo(antes, 1);
  return r.vida;
}
const rotulos = (v: Vida) => extratoAberto(v).linhas.map(l => l.rotulo);

describe('VIDA 58 · a estrada no extrato', () => {
  it('a habilitação, a compra, os fretes, a revisão, os pneus e a venda têm linha com nome', () => {
    let v = motorista();
    for (let k = 0; k < 12 && !temCat57(v, 'C'); k++) v = transacao(faz(v, E({ acao: 'tirar', cat: 'C' })), x => { x.t += 1; }).vida;
    expect(rotulos(v).some(r => /^Habilitação: /.test(r))).toBe(true);
    v = faz(v, E({ acao: 'comprar', modelo: 'toco', idade: 0 }));
    expect(rotulos(v).some(r => /^Compra d[oa] /.test(r))).toBe(true);

    let fretes = 0;
    for (let k = 0; k < 6; k++) {
      const p = pesados57(v)[0];
      if (!p || p.quebrado) break;
      const f = fretesDoAno57(v, p)[k % 3];
      if (!f || dispEstrada57(v, E({ acao: 'frete', id: f.id })).grau !== 'permitido') break;
      v = faz(v, E({ acao: 'frete', id: f.id }));
      const caso = casoAberto57(v);
      if (caso) v = faz(v, E({ acao: 'caso', saida: caso.caso.o[0].id }));
      fretes++;
    }
    expect(fretes).toBeGreaterThan(0);
    // O frete pago tem o nome da carga e da rota (ou a quebra tem o nome dela).
    expect(rotulos(v).some(r => /^Frete: .+, .+/.test(r) || /^Frete perdido/.test(r))).toBe(true);

    const p = pesados57(v)[0];
    if (p && !p.quebrado) {
      v = faz(v, E({ acao: 'revisar', id: p.id }));
      v = faz(v, E({ acao: 'pneus', id: p.id }));
      expect(rotulos(v).some(r => /^Revisão d/.test(r))).toBe(true);
      expect(rotulos(v).some(r => /^Pneus d/.test(r))).toBe(true);
      v = faz(v, E({ acao: 'vender', id: p.id }));
      expect(rotulos(v).some(r => /^Venda d/.test(r))).toBe(true);
    }
  });
});

describe('VIDA 58 · a viagem no extrato', () => {
  it('a viagem feita tem linha com o nome do destino, no valor da conta mostrada', () => {
    const v0 = transacao(adulto(35, { semente: 5832 }), x => { x.financas.conta = 900000; x.trabalho.atual = undefined; }).vida;
    const d = destinosDaVida57(v0).find(q => !fechado57(v0, q) && meios57(v0, q).some(m => dispViagem57(v0, { o: 'viagem57', acao: 'ir', destino: q.id, dias: 5, motivo: 'ferias', meio: m.meio } as OpViagem57).grau === 'permitido'))!;
    expect(d).toBeTruthy();
    const meio = meios57(v0, d).find(m => dispViagem57(v0, { o: 'viagem57', acao: 'ir', destino: d.id, dias: 5, motivo: 'ferias', meio: m.meio } as OpViagem57).grau === 'permitido')!.meio;
    const op = { o: 'viagem57', acao: 'ir', destino: d.id, dias: 5, motivo: 'ferias', meio } as OpViagem57;
    const total = contaDaViagem57(v0, d, 5, 'ferias', meio)!.total;
    const antes = pendente(v0).conta;
    const v = transacao(v0, x => { fazerViagem57(x, op); }).vida;
    const linha = extratoAberto(v).linhas.find(l => l.rotulo === `Viagem: ${d.nome}`);
    expect(linha?.conta).toBe(-Math.round(total));
    expect(pendente(v).conta).toBeCloseTo(antes, 1);
  });
});

describe('VIDA 58 · a renda de quem vive de frete', () => {
  it('sem veículo de trabalho, a renda é a de sempre', () => {
    const v = motorista();
    expect(rendaComFretes58(v, 3000)).toEqual({ renda: 3000, dosFretes: 0 });
  });

  it('com o caminhão, a média mensal do que os fretes deixaram entra na renda que a imobiliária lê', () => {
    let v = motorista();
    for (let k = 0; k < 12 && !temCat57(v, 'C'); k++) v = transacao(faz(v, E({ acao: 'tirar', cat: 'C' })), x => { x.t += 1; }).vida;
    v = faz(v, E({ acao: 'comprar', modelo: 'toco', idade: 0 }));
    v = transacao(v, x => { x.estrada57!.livro.push({ ano: 2000, fretes: 9, km: 40000, liquido: 96000, quebras: 0 }); }).vida;
    const r = rendaComFretes58(v, 0);
    expect(r.dosFretes).toBe(8000);
    expect(r.renda).toBe(8000);
    // Um ano de prejuízo não vira renda negativa.
    const ruim = transacao(v, x => { x.estrada57!.livro = [{ ano: 2001, fretes: 2, km: 9000, liquido: -15000, quebras: 2 }]; x.estrada57!.parcial.liquido = -500; }).vida;
    expect(rendaComFretes58(ruim, 1200)).toEqual({ renda: 1200, dosFretes: 0 });
  });
});
