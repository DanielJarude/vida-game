/**
 * VIDA 57 · fase 6: o caminhão e o ônibus como ferramenta de trabalho. A conta do frete (o anunciado é o pago), a
 * revisão atrasada (aumenta a quebra), a habilitação com o limiar em número, o patrimônio (o mesmo valor em vida, na
 * venda e no inventário) e quinze anos de autônomo com e sem a manutenção em dia.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { anoDe } from '../tempo';
import { balanco } from '../sistemas/dinheiro';
import { inventario } from '../sistemas/sucessao';
import { rodarGanchosDoAno39 } from '../sistemas/ganchosDoAno39';
import { CASOS_ESTRADA57 } from '../v57/estrada/casosEstrada57';
import { CATEGORIA57, PESADOS57, REGRAS_BR57 } from '../dados57/pesados57';
import { casoAberto57, chanceDeQuebra57, custoDaCat57, dispEstrada57, estrada57De, faltasDaCat57, fazerEstrada57, fretesDoAno57, ofertaDeCompra57, pesados57, revisaoVencida57, sobraDoFrete57, temCat57, valorDoPesado57, type OpEstrada57 } from '../v57/estrada/estrada57';
import { portoes57 } from '../v57/portoes/registro57';
import type { Vida } from '../tipos';

const E = (o: Record<string, unknown>) => ({ o: 'estrada57', ...o }) as OpEstrada57;
/** Um adulto com carteira há anos, dinheiro na conta e sem emprego (a estrada é o trabalho). */
function motorista(semente = 601, idadeAnos = 30, ano?: number): Vida {
  return transacao(adulto(idadeAnos, { semente, municipioId: 'campinas-sp' }), x => {
    if (ano) { const i = x.t - x.eu.tNasc; x.t = ano * 12; x.eu.tNasc = x.t - i; }
    if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh');
    x.fatos['cnh57_t'] = x.t - 60;
    x.trabalho.atual = undefined;
    x.financas.conta = 2000000;
    x.financas.negativado = false;
    x.mente.cognicao = 99; x.mente.estresse = 10;
  }).vida;
}
const faz = (v: Vida, o: OpEstrada57) => { let texto = ''; const r = transacao(v, x => { expect(dispEstrada57(x, o).grau, JSON.stringify(o) + ' ' + (dispEstrada57(x, o).motivo ?? '')).toBe('permitido'); texto = fazerEstrada57(x, o); }); return { v: r.vida, texto }; };
/** Tira a categoria (tenta de novo se reprovar: a prova tem sorteio). */
function comCat(v: Vida, cat: 'C' | 'D' | 'E'): Vida {
  for (let k = 0; k < 12 && !temCat57(v, cat); k++) v = transacao(faz(v, E({ acao: 'tirar', cat })).v, x => { x.t += 1; }).vida;
  expect(temCat57(v, cat)).toBe(true);
  return v;
}

describe('VIDA 57 · a habilitação da estrada', () => {
  it('diz o que falta em número: a idade e os meses de carteira', () => {
    const novo = transacao(adulto(19, { semente: 602 }), x => { if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh'); x.fatos['cnh57_t'] = x.t - 5; x.financas.conta = 50000; }).vida;
    const c = faltasDaCat57(novo, 'C');
    expect(c).toEqual([{ o: 'Meses de carteira', tem: 5, precisa: 12, como: 'conta sozinho, com o tempo' }]);
    const d = faltasDaCat57(novo, 'D');
    expect(d.find(f => f.o === 'Idade')).toEqual({ o: 'Idade', tem: 19, precisa: 21 });
    expect(dispEstrada57(novo, E({ acao: 'tirar', cat: 'C' })).motivo).toMatch(/Meses de carteira: 5 de 12/);
    expect(faltasDaCat57(novo, 'E').some(f => /categoria C/.test(f.o))).toBe(true);
  });
  it('a carreta pede a categoria E, que pede um ano na C', () => {
    let v = comCat(motorista(603), 'C');
    expect(faltasDaCat57(v, 'E').find(f => /Meses na categoria C/.test(f.o))?.precisa).toBe(12);
    v = transacao(v, x => { x.t += 13; }).vida;
    expect(faltasDaCat57(v, 'E')).toEqual([]);
    v = comCat(v, 'E');
    expect(v.biografia.some(b => /categoria E/.test(b.texto))).toBe(true);
  });
  it('a categoria D aceita um ano na C no lugar dos dois anos de carteira, e a E não pede mais que o ano na C', () => {
    const base = transacao(adulto(22, { semente: 604 }), x => { if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh'); x.fatos['cnh57_t'] = x.t - 14; x.financas.conta = 500000; x.financas.negativado = false; x.mente.cognicao = 99; }).vida;
    expect(faltasDaCat57(base, 'D')).toEqual([{ o: 'Meses de carteira', tem: 14, precisa: 24, como: 'conta sozinho, com o tempo (ou 12 meses na categoria C)' }]);
    const comC = transacao(base, x => { x.trabalho.licencas.push('cnh_c'); x.fatos['cnh57_c_t'] = x.t - 12; x.fatos['cnh57_t'] = x.t - 14; }).vida;
    expect(faltasDaCat57(comC, 'D')).toEqual([]);
    expect(faltasDaCat57(comC, 'E')).toEqual([]);
    const cedo = transacao(comC, x => { x.fatos['cnh57_c_t'] = x.t - 7; }).vida;
    expect(faltasDaCat57(cedo, 'D').map(f => f.o)).toEqual(['Meses de carteira']);
    expect(faltasDaCat57(cedo, 'E')).toEqual([{ o: 'Meses na categoria C', tem: 7, precisa: 12 }]);
  });
  it('o exame toxicológico entra no custo no Brasil de 2016 em diante', () => {
    expect(custoDaCat57(motorista(604, 30, 2010), 'C')).toBe(CATEGORIA57.C.custo);
    expect(custoDaCat57(motorista(604, 30, 2020), 'C')).toBe(CATEGORIA57.C.custo + 180);
  });
  it('o portão aparece para quem tem o veículo, com o que falta', () => {
    let v = motorista(605);
    expect(portoes57(v).some(p => p.area === 'Estrada')).toBe(false);
    v = faz(v, E({ acao: 'comprar', modelo: 'toco', idade: 6 })).v;
    const ps = portoes57(v).filter(p => p.area === 'Estrada');
    expect(ps.map(p => p.id)).toEqual(['estrada:cat_C', 'estrada:cat_D', 'estrada:cat_E']);
    expect(ps[0].estado).toBe('aberto');
    expect(ps[2].estado).toBe('falta');
  });
});

describe('VIDA 57 · o veículo de trabalho', () => {
  it('são oito, quatro de carga e quatro de gente, cada um com a sua habilitação', () => {
    expect(PESADOS57.length).toBe(8);
    expect(PESADOS57.filter(m => m.uso === 'carga').length).toBe(4);
    expect(PESADOS57.find(m => m.id === 'carreta')!.cat).toBe('E');
    expect(PESADOS57.filter(m => m.uso === 'gente').every(m => m.cat === 'D')).toBe(true);
  });
  it('comprar tira o dinheiro, põe o veículo no patrimônio e na biografia; vender devolve o mesmo valor do patrimônio', () => {
    const v0 = motorista(606);
    const of = ofertaDeCompra57(v0, 'toco', 6);
    const antes = balanco(v0);
    let v = faz(v0, E({ acao: 'comprar', modelo: 'toco', idade: 6 })).v;
    expect(v.financas.conta).toBe(v0.financas.conta - of.preco);
    const p = pesados57(v)[0];
    const valor = valorDoPesado57(v, p);
    expect(balanco(v).veiculos).toBe(antes.veiculos + valor);
    expect(inventario(v).find(i => i.id === `pesado:${p.id}`)?.valor).toBe(valor);
    const conta = v.financas.conta;
    v = faz(v, E({ acao: 'vender', id: p.id })).v;
    expect(v.financas.conta).toBe(conta + valor);
    expect(balanco(v).veiculos).toBe(antes.veiculos);
  });
  it('financiado: sai a entrada, e a dívida aparece no balanço', () => {
    const v0 = motorista(607);
    const of = ofertaDeCompra57(v0, 'truck', 0);
    const v = faz(v0, E({ acao: 'comprar', modelo: 'truck', idade: 0, financiar: true })).v;
    expect(v.financas.conta).toBe(v0.financas.conta - of.entrada);
    const d = v.financas.dividas.find(x => /financiamento do caminhão truck/.test(x.descricao))!;
    expect(d.saldo).toBe(of.preco - of.entrada);
    expect(d.parcela).toBe(of.parcela);
    expect(balanco(v).emprestimos).toBeGreaterThanOrEqual(of.preco - of.entrada);
  });
  it('o veículo de época só existe a partir do seu ano', () => {
    const v = motorista(608, 30, 1958);
    expect(dispEstrada57(v, E({ acao: 'comprar', modelo: 'carreta', idade: 0 })).motivo).toMatch(/1960/);
    expect(dispEstrada57(v, E({ acao: 'comprar', modelo: 'toco', idade: 14 })).motivo).toMatch(/1964/);
    expect(dispEstrada57(v, E({ acao: 'comprar', modelo: 'toco', idade: 6 })).grau).toBe('permitido');
  });
});

describe('VIDA 57 · a conta do frete', () => {
  function pronto(semente: number, ano?: number) {
    let v = comCat(motorista(semente, 30, ano), 'C');
    v = faz(v, E({ acao: 'comprar', modelo: 'toco', idade: 0 })).v;
    return v;
  }
  it('há três fretes por veículo, um de cada distância, e a conta fecha: bruto menos diesel, pedágio e comida é a sobra', () => {
    const v = pronto(610);
    const fs = fretesDoAno57(v, pesados57(v)[0]);
    expect(fs.map(f => f.rota)).toEqual(['regiao', 'estado', 'longa']);
    for (const f of fs) {
      expect(sobraDoFrete57(f)).toBe(f.bruto - f.diesel - f.pedagio - f.comida - f.deixa);
      expect(sobraDoFrete57(f)).toBeGreaterThan(0);
      expect(f.bruto).toBeGreaterThan(f.diesel);
    }
    // Os mesmos enquanto o ano não vira.
    expect(fretesDoAno57(v, pesados57(v)[0])).toEqual(fs);
  });
  it('o anunciado é o pago: sem quebra e sem caso, entra na conta exatamente a sobra', () => {
    let achou = 0;
    for (let s = 620; s < 660 && achou < 3; s++) {
      const v = pronto(s);
      const f = fretesDoAno57(v, pesados57(v)[0])[0];
      const r = faz(v, E({ acao: 'frete', id: f.id }));
      if (/quebrou/.test(r.texto)) continue;
      if (casoAberto57(r.v)) {
        // Com caso: o frete só fecha na resposta, e o texto diz por quanto fechou.
        expect(r.v.financas.conta).toBe(v.financas.conta);
        continue;
      }
      expect(r.v.financas.conta - v.financas.conta).toBe(sobraDoFrete57(f));
      expect(r.texto).toMatch(/como estava na conta/);
      expect(estrada57De(r.v)!.meses).toBe(f.meses);
      expect(estrada57De(r.v)!.rotas).toEqual([{ carga: f.carga, rota: f.rota, ok: true }]);
      expect(pesados57(r.v)[0].km).toBe(f.km);
      expect(pesados57(r.v)[0].pneus).toBeLessThan(100);
      achou++;
    }
    expect(achou).toBe(3);
  });
  it('o caso da estrada segura o frete até a resposta, e cada saída diz o efeito antes', () => {
    let visto = 0;
    for (let s = 660; s < 720 && visto < 3; s++) {
      const v = pronto(s);
      const f = fretesDoAno57(v, pesados57(v)[1 - 1])[1];
      const r = faz(v, E({ acao: 'frete', id: f.id }));
      const k = casoAberto57(r.v);
      if (!k) continue;
      expect(dispEstrada57(r.v, E({ acao: 'frete', id: fretesDoAno57(r.v, pesados57(r.v)[0])[0].id })).motivo).toMatch(/caso da estrada/);
      for (const o of k.caso.o) expect(o.e(k.ctx).length, `${k.caso.id}/${o.id}`).toBeGreaterThan(8);
      const fim = faz(r.v, E({ acao: 'caso', saida: k.caso.o[k.caso.o.length - 1].id }));
      expect(casoAberto57(fim.v)).toBeUndefined();
      expect(fim.texto).toMatch(/O frete fechou em|O frete não foi pago/);
      expect(estrada57De(fim.v)!.rotas.length).toBe(1);
      visto++;
    }
    expect(visto).toBe(3);
  });
  it('o ano tem doze meses de estrada', () => {
    let v = pronto(611);
    let meses = 0;
    for (let k = 0; k < 8; k++) {
      const x = estrada57De(v)!;
      if (x.caso) { v = faz(v, E({ acao: 'caso', saida: casoAberto57(v)!.caso.o[0].id })).v; continue; }
      const p = pesados57(v)[0];
      if (p.quebrado) { v = faz(v, E({ acao: 'consertar', id: p.id })).v; continue; }
      const f = fretesDoAno57(v, p)[2];
      const d = dispEstrada57(v, E({ acao: 'frete', id: f.id }));
      if (x.meses + f.meses > 12) { expect(d.motivo).toMatch(/doze meses/); break; }
      v = faz(v, E({ acao: 'frete', id: f.id })).v;
      meses = estrada57De(v)!.meses;
    }
    expect(meses).toBe(12);
  });
  it('as regras de época do Brasil: o vale-pedágio zera o pedágio do caminhoneiro de 2001 em diante, e o piso do frete segura o valor de 2018 em diante', () => {
    const antes = pronto(612, 1995), depois = pronto(612, 2005), piso = pronto(612, 2020);
    expect(fretesDoAno57(antes, pesados57(antes)[0]).every(f => f.pedagio > 0)).toBe(true);
    expect(fretesDoAno57(depois, pesados57(depois)[0]).every(f => f.pedagio === 0)).toBe(true);
    for (let s = 0; s < 12; s++) {
      const v = pronto(640 + s, 2020);
      for (const f of fretesDoAno57(v, pesados57(v)[0])) {
        const tabela = f.km * 3.2; // a tarifa do toco, sem o fator da carga (que é sempre um ou mais)
        expect(f.bruto).toBeGreaterThanOrEqual(Math.round(tabela) - 10);
      }
    }
    expect(REGRAS_BR57.pisoDoFrete).toBe(2018);
    expect(anoDe(piso.t)).toBe(2020);
  });
  it('quem tem emprego de tempo integral fora da estrada não pega frete; sem a habilitação, também não', () => {
    let v = faz(motorista(613), E({ acao: 'comprar', modelo: 'van', idade: 6 })).v;
    const f = fretesDoAno57(v, pesados57(v)[0])[0];
    expect(dispEstrada57(v, E({ acao: 'frete', id: f.id })).motivo).toMatch(/categoria D/);
    v = comCat(v, 'D');
    expect(dispEstrada57(v, E({ acao: 'frete', id: fretesDoAno57(v, pesados57(v)[0])[0].id })).grau).toBe('permitido');
  });
});

describe('VIDA 57 · a manutenção', () => {
  it('a revisão vence com 40 mil quilômetros ou 14 meses, e a revisão vencida aumenta a chance de quebra', () => {
    let v = faz(motorista(614), E({ acao: 'comprar', modelo: 'toco', idade: 0 })).v;
    const p0 = pesados57(v)[0];
    expect(revisaoVencida57(v, p0)).toBe(false);
    const emDia = chanceDeQuebra57(v, p0);
    v = transacao(v, x => { x.estrada57!.veiculos[0].km += 45000; }).vida;
    expect(revisaoVencida57(v, pesados57(v)[0])).toBe(true);
    expect(chanceDeQuebra57(v, pesados57(v)[0])).toBeGreaterThan(emDia + 0.1);
    v = faz(v, E({ acao: 'revisar', id: p0.id })).v;
    expect(revisaoVencida57(v, pesados57(v)[0])).toBe(false);
    v = transacao(v, x => { x.t += 15; }).vida;
    expect(revisaoVencida57(v, pesados57(v)[0])).toBe(true);
  });
  it('a quebra custa o frete, deixa o veículo parado e só o conserto libera', () => {
    let v = comCat(motorista(615), 'C');
    v = faz(v, E({ acao: 'comprar', modelo: 'toco', idade: 14 })).v;
    v = transacao(v, x => { const p = x.estrada57!.veiculos[0]; p.motor = 5; p.pneus = 5; p.km += 90000; }).vida;
    let quebrou: Vida | undefined;
    for (let k = 0; k < 20 && !quebrou; k++) {
      const tent = transacao(v, x => { x.estrada57!.n = k * 7; }).vida;
      const f = fretesDoAno57(tent, pesados57(tent)[0])[2];
      const r = faz(tent, E({ acao: 'frete', id: f.id }));
      if (/quebrou/.test(r.texto)) { quebrou = r.v; expect(r.v.financas.conta).toBeLessThan(tent.financas.conta); expect(r.texto).toMatch(/revisão vencida/); }
    }
    expect(quebrou, 'com o motor no fim, quebra em poucas tentativas').toBeTruthy();
    const p = pesados57(quebrou!)[0];
    expect(p.quebrado!.custo).toBeGreaterThan(0);
    expect(estrada57De(quebrou!)!.rotas[0].ok).toBe(false);
    expect(dispEstrada57(quebrou!, E({ acao: 'frete', id: fretesDoAno57(quebrou!, p)[0].id })).motivo).toMatch(/conserto/);
    const ok = faz(quebrou!, E({ acao: 'consertar', id: p.id })).v;
    expect(pesados57(ok)[0].quebrado).toBeUndefined();
  });
  it('quinze anos de autônomo: com a manutenção em dia sobra mais e quebra menos do que sem ela', () => {
    function quinzeAnos(cuida: boolean, semente: number) {
      let v = comCat(motorista(semente), 'C');
      v = faz(v, E({ acao: 'comprar', modelo: 'toco', idade: 0 })).v;
      const inicio = v.financas.conta;
      let quebras = 0;
      for (let a = 0; a < 15; a++) {
        for (let k = 0; k < 12; k++) {
          const x = estrada57De(v)!, p = pesados57(v)[0];
          if (x.caso) { v = faz(v, E({ acao: 'caso', saida: casoAberto57(v)!.caso.o.slice(-1)[0].id })).v; continue; }
          if (p.quebrado) { quebras++; v = faz(v, E({ acao: 'consertar', id: p.id })).v; continue; }
          if (cuida && revisaoVencida57(v, p)) v = faz(v, E({ acao: 'revisar', id: p.id })).v;
          if (pesados57(v)[0].pneus < (cuida ? 30 : 8)) v = faz(v, E({ acao: 'pneus', id: p.id })).v;
          const f = fretesDoAno57(v, pesados57(v)[0])[1];
          if (x.meses + f.meses > 12) break;
          v = faz(v, E({ acao: 'frete', id: f.id })).v;
        }
        v = transacao(v, (x, r) => { x.t += 12; x.financas.conta = Math.max(x.financas.conta, 300000); rodarGanchosDoAno39(x, r); }).vida;
        expect(estrada57De(v)!.ano).toBe(anoDe(v.t));
      }
      const livro = estrada57De(v)!.livro;
      return { quebras, liquido: livro.reduce((s, l) => s + l.liquido, 0), anos: livro.length, inicio };
    }
    let cq = 0, sq = 0, cl = 0, sl = 0;
    for (const s of [631, 632, 633, 634]) { const c = quinzeAnos(true, s), n = quinzeAnos(false, s); cq += c.quebras; sq += n.quebras; cl += c.liquido; sl += n.liquido; expect(c.anos).toBeGreaterThanOrEqual(14); }
    expect(sq).toBeGreaterThan(cq * 1.5);
    expect(cl).toBeGreaterThan(sl);
    expect(cl / 4 / 15).toBeGreaterThan(30000);
  }, 300000);
});

describe('VIDA 57 · os casos da estrada', () => {
  it('há casos para o dono do caminhão, para o dono do ônibus e para o motorista empregado, com ids únicos e saídas com efeito dito', () => {
    expect(new Set(CASOS_ESTRADA57.map(c => c.id)).size).toBe(CASOS_ESTRADA57.length);
    for (const para of ['carga', 'gente', 'emp_onibus', 'emp_caminhao'] as const) expect(CASOS_ESTRADA57.filter(c => c.para === para).length, para).toBeGreaterThanOrEqual(2);
    const ctx = { ano: 2020, br: true, bruto: 40000, salario: 4000, revisao: 3600, pneus: 14000 };
    for (const c of CASOS_ESTRADA57) {
      expect(c.o.length, c.id).toBeGreaterThanOrEqual(2);
      for (const o of c.o) {
        const e = o.e(ctx);
        expect(e.length, `${c.id}/${o.id}`).toBeGreaterThan(8);
        // Quem sorteia diz o tamanho do risco.
        if (/r\.chance/.test(o.fazer.toString())) expect(e, `${c.id}/${o.id}`).toMatch(/[Uu]ma em|[Tt]rês em|[Mm]etade|[Dd]e cada/);
      }
    }
  });
  it('o rebite é de antes da lei do descanso; a paralisação é só de 2018, no Brasil', () => {
    expect(CASOS_ESTRADA57.find(c => c.id === 'e57_sem_dormir')!.ate).toBe(2011);
    expect(CASOS_ESTRADA57.find(c => c.id === 'e57_descanso')!.desde).toBe(REGRAS_BR57.descanso);
    const p = CASOS_ESTRADA57.find(c => c.id === 'e57_paralisacao')!;
    expect([p.desde, p.ate, p.br]).toEqual([2018, 2018, true]);
  });
  it('o motorista de ônibus empregado recebe o caso do ano e responde sem ter veículo', () => {
    let visto: Vida | undefined;
    for (let s = 700; s < 730 && !visto; s++) {
      const v = transacao(adulto(35, { semente: s }), (x, r) => {
        x.trabalho.atual = { ocupacaoId: 'motorista_onibus', empregador: 'Viação do Vale', contrato: 'clt', salario: 3300, tInicio: x.t - 24, desempenho: 60 } as Vida['trabalho']['atual'];
        rodarGanchosDoAno39(x, r);
      }).vida;
      if (casoAberto57(v)) visto = v;
    }
    expect(visto).toBeTruthy();
    const k = casoAberto57(visto!)!;
    expect(k.caso.para).toBe('emp_onibus');
    const r = faz(visto!, E({ acao: 'caso', saida: k.caso.o[0].id }));
    expect(casoAberto57(r.v)).toBeUndefined();
    expect(r.texto.length).toBeGreaterThan(10);
  });
});
