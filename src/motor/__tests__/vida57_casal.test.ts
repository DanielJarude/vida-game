/**
 * VIDA 57 · fase 12: a relação longa. As fases com nome, o combinado da casa (e a conta do mês), a crise que avisa antes
 * do fim, os casos sem repetição em menos de seis anos, a guarda, o regime de bens na saída e o ex que não volta a ser par.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto, comFilho, comParceiro } from './cenarios';
import { viver } from './ajuda';
import { parceiro, transacao } from '../nucleo';
import { anoDe } from '../tempo';
import type { Acao } from '../acoes';
import { disponibilidade, executar } from '../acoes';
import type { Vida } from '../tipos';
import { orcamento } from '../sistemas/dinheiro';
import { planoDaPartilha } from '../sistemas/partilha';
import * as papeis from '../conteudo/papeis';
import { CASOS_DO_CASAL57, antesDeTerminar57, casaDeHoje57, casal57De, casoDoCasal57, contasDeHoje57, dispCasal57, efeitoDaCasa57, efeitoDasContas57, faseDoCasal57, fazerCasal57, pesoDoCombinado57, saidasDaCrise57, viradaDoCasal57, type Contas57 } from '../v57/casal/casal57';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'casal57', ...op } } as unknown as Acao);
/** Uma vida com par (casada há `anos`), renda própria de 6.000 e a outra pessoa ganhando `rendaDoPar`. */
function casal(semente: number, o: { anos?: number; estagio?: 'namoro' | 'morando_junto' | 'casamento'; rendaDoPar?: number; conta?: number } = {}): { v: Vida; parId: string } {
  let parId = '';
  const v = com(adulto(36, { semente }), x => {
    x.trabalho.atual = { ocupacaoId: 'tecnico_publico', empregador: 'Prefeitura', contrato: 'servidor', salario: 6000, tInicio: x.t - 60, desempenho: 70, carga: 'integral', municipioId: x.moradia.municipioId } as never;
    x.financas.conta = o.conta ?? 60000; x.financas.negativado = false; x.momento = null;
    const { p } = comParceiro(x, { estagio: o.estagio ?? 'casamento', anos: o.anos ?? 8 });
    p.renda = o.rendaDoPar ?? 3000;
    parId = p.id;
  });
  return { v, parId };
}
const virar = (v: Vida, anos = 1) => { let x = v; for (let k = 0; k < anos; k++) x = com(x, y => { y.t += 12; viradaDoCasal57(y); }); return x; };
const entradaDoPar = (v: Vida) => orcamento(v).entradas.find(l => l.de === 'parceria')?.valor ?? 0;

describe('VIDA 57 · as fases da relação têm nome', () => {
  it('namoro, morando juntos, os primeiros anos de casamento, os anos de rotina', () => {
    expect(faseDoCasal57(casal(5801, { estagio: 'namoro', anos: 1 }).v)).toMatchObject({ fase: 'namoro', nome: 'Namoro' });
    expect(faseDoCasal57(casal(5801, { estagio: 'morando_junto', anos: 2 }).v)!.fase).toBe('namoro');
    const juntos = com(casal(5801, { estagio: 'morando_junto', anos: 2 }).v, x => { const par = parceiro(x)!; par.vin.fases = [{ fase: 'namoro', t: x.t - 48 }, { fase: 'morando_junto', t: x.t - 24 }]; });
    expect(faseDoCasal57(juntos)).toMatchObject({ fase: 'juntos', anosJuntos: 2 });
    expect(faseDoCasal57(casal(5801, { anos: 2 }).v)).toMatchObject({ fase: 'primeiros_anos', nome: 'Os primeiros anos de casamento' });
    const rotina = faseDoCasal57(casal(5801, { anos: 9 }).v)!;
    expect(rotina).toMatchObject({ fase: 'rotina', nome: 'Os anos de rotina', anosJuntos: 9 });
    expect(rotina.trilha.map(t => t.fase)).toEqual(['namoro', 'primeiros_anos', 'rotina']);
    for (let k = 1; k < rotina.trilha.length; k++) expect(rotina.trilha[k].ano).toBeGreaterThanOrEqual(rotina.trilha[k - 1].ano);
    expect(faseDoCasal57(adulto(30, { semente: 5802 }))).toBeUndefined();
  });
});

describe('VIDA 57 · o combinado da casa', () => {
  it('sem escolha, vale o de sempre: casados juntam tudo; quem mora junto divide pela renda', () => {
    const { v } = casal(5810);
    expect(contasDeHoje57(v)).toBe('junto');
    expect(casaDeHoje57(v)).toBe('dividido');
    expect(entradaDoPar(v)).toBe(3000);
    expect(contasDeHoje57(casal(5810, { estagio: 'morando_junto' }).v)).toBe('proporcional');
    expect(contasDeHoje57(casal(5810, { estagio: 'namoro' }).v)).toBeUndefined();
    expect(dispCasal57(casal(5810, { estagio: 'namoro' }).v, { o: 'casal57', acao: 'contas', valor: 'meio' }).grau).toBe('impossivel');
  });

  it('cada combinado muda a conta do mês, e o efeito é dito antes', () => {
    const { v } = casal(5811);
    const valor = (c: Contas57) => entradaDoPar(executar(v, P({ acao: 'contas', valor: c })).vida);
    const prop = valor('proporcional'), meio = valor('meio'), eu = valor('eu'), par = valor('par');
    expect(eu).toBe(0);
    expect(prop).toBeGreaterThan(0);
    // Ganhando metade do que você ganha, a outra pessoa paga mais no meio a meio do que no proporcional (até o teto de três quartos da renda).
    expect(meio).toBeGreaterThan(prop);
    expect(par).toBeGreaterThanOrEqual(meio);
    expect(par).toBeLessThanOrEqual(3000 * 0.75);
    expect(prop).toBeLessThan(3000);
    for (const c of ['junto', 'proporcional', 'meio', 'eu', 'par'] as Contas57[]) expect(efeitoDasContas57(v, c).length).toBeGreaterThan(30);
    expect(efeitoDasContas57(v, 'par')).toMatch(/a tensão sobe 6 por ano/);
    expect(efeitoDasContas57(v, 'proporcional')).not.toMatch(/tensão/);
    expect(efeitoDaCasa57(v, 'par')).toMatch(/a tensão sobe 6 por ano/);
    // Dizer o efeito não muda a vida.
    expect(v.casal57).toBeUndefined();
    const feito = executar(v, P({ acao: 'contas', valor: 'meio' })).vida;
    expect(casal57De(feito)).toMatchObject({ contas: 'meio' });
    expect(disponibilidade(feito, P({ acao: 'contas', valor: 'meio' })).grau).toBe('incompativel');
    expect(feito.biografia.some(e => /Combinou com .* as contas da casa: meio a meio\./.test(e.texto))).toBe(true);
    // "Tudo junto" é de quem casou.
    expect(dispCasal57(casal(5811, { estagio: 'morando_junto' }).v, { o: 'casal57', acao: 'contas', valor: 'junto' }).grau).toBe('requisito');
  });

  it('o combinado que pesa de um lado só é cobrado: tensão por ano, e em dois anos a outra pessoa põe na mesa', () => {
    const { v, parId } = casal(5812);
    const pesado = com(executar(executar(v, P({ acao: 'contas', valor: 'par' })).vida, P({ acao: 'casa', valor: 'par' })).vida, x => { x.vinculos[parId].tensao = 10; });
    expect(pesoDoCombinado57(pesado).noPar.length).toBe(2);
    const um = virar(pesado);
    expect(um.vinculos[parId].tensao).toBe(16);
    expect(casal57De(um)!.injusto).toBe(1);
    const tres = virar(um, 2);
    expect(casoDoCasal57(tres)).toMatchObject({ id: 'cobranca_do_combinado' });
    expect(casoDoCasal57(tres)!.texto).toMatch(/paga todas as contas/);
    const refez = executar(tres, P({ acao: 'caso', saida: 'refazer' })).vida;
    expect(casal57De(refez)).toMatchObject({ contas: 'proporcional', casa: 'dividido', injusto: 0 });
    expect(pesoDoCombinado57(refez).noPar).toEqual([]);
    expect(refez.vinculos[parId].tensao).toBe(tres.vinculos[parId].tensao - 12);
    // O combinado justo não cobra nada.
    const justo = virar(com(v, x => { x.vinculos[parId].tensao = 10; }), 3);
    expect(justo.vinculos[parId].tensao).toBeLessThanOrEqual(14);
    expect(casal57De(justo)!.injusto).toBe(0);
  });
});

describe('VIDA 57 · a crise avisa antes do fim', () => {
  it('numa vida em comum, a outra pessoa não vai embora sem aviso: abre-se a crise, e o fim só vem um ano depois', () => {
    const { v, parId } = casal(5820);
    const avisou = com(v, x => { expect(antesDeTerminar57(x, x.pessoas[parId], x.vinculos[parId])).toBe(true); });
    expect(casal57De(avisou)!.crise).toMatchObject({ t: v.t });
    expect(avisou.biografia.some(e => /disse com todas as letras: do jeito que está, não fica\. O motivo: /.test(e.texto))).toBe(true);
    expect(faseDoCasal57(avisou)).toMatchObject({ fase: 'crise', nome: 'A crise' });
    // No mesmo ano, segura de novo; um ano depois, solta.
    com(avisou, x => { x.t += 6; expect(antesDeTerminar57(x, x.pessoas[parId], x.vinculos[parId])).toBe(true); });
    com(avisou, x => { x.t += 12; expect(antesDeTerminar57(x, x.pessoas[parId], x.vinculos[parId])).toBe(false); expect(x.casal57!.crise).toBeUndefined(); });
    // Namoro e vida em comum de menos de dois anos seguem como antes (sem aviso).
    const namoro = casal(5820, { estagio: 'namoro', anos: 4 });
    com(namoro.v, x => { expect(antesDeTerminar57(x, x.pessoas[namoro.parId], x.vinculos[namoro.parId])).toBe(false); });
    const novo = casal(5820, { anos: 1 });
    com(novo.v, x => { expect(antesDeTerminar57(x, x.pessoas[novo.parId], x.vinculos[novo.parId])).toBe(false); });
  });

  it('as quatro saídas dizem o efeito antes; a terapia custa e melhora; uma tentativa por ano', () => {
    const { v, parId } = casal(5821);
    const crise = com(v, x => { x.vinculos[parId].romance!.envolvimento = 30; x.vinculos[parId].tensao = 50; antesDeTerminar57(x, x.pessoas[parId], x.vinculos[parId]); });
    expect(saidasDaCrise57(crise).map(s => s.id)).toEqual(['conversar', 'terapia', 'tempo', 'fim']);
    for (const s of saidasDaCrise57(crise)) expect(s.efeito.length).toBeGreaterThan(30);
    const t = executar(crise, P({ acao: 'crise', saida: 'terapia' })).vida;
    expect(t.financas.conta).toBe(crise.financas.conta - 4800);
    expect(t.vinculos[parId].romance!.envolvimento).toBe(44);
    expect(t.vinculos[parId].tensao).toBe(25);
    expect(disponibilidade(t, P({ acao: 'crise', saida: 'conversar' })).grau).toBe('incompativel');
    expect(disponibilidade(t, P({ acao: 'crise', saida: 'fim' })).grau).toBe('permitido');
    const semDinheiro = com(crise, x => { x.financas.conta = 100; });
    expect(disponibilidade(semDinheiro, P({ acao: 'crise', saida: 'terapia' })).grau).toBe('requisito');
    expect(disponibilidade(v, P({ acao: 'crise', saida: 'conversar' })).grau).toBe('impossivel');
  });

  it('quando melhora, a virada chama de recomeço; quando o combinado era o motivo, conversar refaz o combinado', () => {
    const { v, parId } = casal(5822);
    const pesado = executar(v, P({ acao: 'contas', valor: 'par' })).vida;
    const crise = com(pesado, x => { x.vinculos[parId].romance!.envolvimento = 40; x.vinculos[parId].tensao = 40; antesDeTerminar57(x, x.pessoas[parId], x.vinculos[parId]); });
    expect(casal57De(crise)!.crise!.causa).toMatch(/o combinado da casa/);
    const conversou = executar(crise, P({ acao: 'crise', saida: 'conversar' })).vida;
    expect(casal57De(conversou)).toMatchObject({ contas: 'proporcional', casa: 'dividido' });
    expect(conversou.vinculos[parId].romance!.envolvimento).toBe(48);
    const depois = virar(conversou);
    expect(casal57De(depois)!.crise).toBeUndefined();
    expect(casal57De(depois)!.recomeco).toBe(depois.t);
    expect(faseDoCasal57(depois)).toMatchObject({ fase: 'recomeco', nome: 'O recomeço' });
    expect(depois.biografia.some(e => /atravessaram a crise/.test(e.texto))).toBe(true);
  });

  it('dar um tempo: metade das vezes volta, na outra metade a outra pessoa decide que acabou (200 vidas)', () => {
    let voltou = 0, acabou = 0;
    for (let s = 0; s < 200; s++) {
      const { v, parId } = casal(5823);
      const d = com(v, x => { x.id = `tempo${s}`; antesDeTerminar57(x, x.pessoas[parId], x.vinculos[parId]); fazerCasal57(x, { o: 'casal57', acao: 'crise', saida: 'tempo' }); });
      if (d.vinculos[parId].romance!.estagio === 'ex') { acabou++; expect(d.vinculos[parId].romance!.fim).toBe('divorcio'); expect(d.vinculos[parId].romance!.porque).toMatchObject({ quem: 'ela' }); } else voltou++;
    }
    console.log(`[VIDA 57 · casal] dar um tempo: voltou em ${voltou} de 200, acabou em ${acabou}`);
    expect(voltou).toBeGreaterThan(80);
    expect(acabou).toBeGreaterThan(80);
  }, 900000);

  it('terminar na crise aplica o regime de bens combinado no casamento', () => {
    const base = (regime: 'comunhao_parcial' | 'separacao_total') => {
      const { v, parId } = casal(5824, { conta: 200000 });
      return { parId, v: com(v, x => { x.vinculos[parId].romance!.regime = regime; x.fatos[`uniao_${parId}`] = x.t - 96; x.fatos[`patrimonio_uniao_${parId}`] = 0; x.fatos[`liquido_uniao_${parId}`] = 0; antesDeTerminar57(x, x.pessoas[parId], x.vinculos[parId]); }) };
    };
    const parcial = base('comunhao_parcial'), total = base('separacao_total');
    const planoParcial = planoDaPartilha(parcial.v, parcial.v.pessoas[parcial.parId], 'casamento');
    expect(planoDaPartilha(total.v, total.v.pessoas[total.parId], 'casamento')).toMatchObject({ divide: false, saldo: 0 });
    expect(planoParcial.saldo).toBeGreaterThan(10000);
    const fimTotal = executar(total.v, P({ acao: 'crise', saida: 'fim' })).vida;
    expect(fimTotal.vinculos[total.parId].romance).toMatchObject({ estagio: 'ex', fim: 'divorcio' });
    expect(fimTotal.financas.conta).toBe(total.v.financas.conta);
    const fimParcial = executar(parcial.v, P({ acao: 'crise', saida: 'fim' })).vida;
    expect(parcial.v.financas.conta - fimParcial.financas.conta).toBe(planoParcial.emDinheiro);
    expect(planoParcial.emDinheiro).toBeGreaterThan(10000);
  });
});

describe('VIDA 57 · os casos do casal', () => {
  it('cada caso tem título, texto e ao menos três saídas, todas com o efeito dito antes', () => {
    expect(CASOS_DO_CASAL57.length).toBeGreaterThanOrEqual(16);
    const { v, parId } = casal(5830, { anos: 22 });
    const ctx = { v, p: v.pessoas[parId], vin: v.vinculos[parId], x: { par: parId } };
    for (const c of CASOS_DO_CASAL57) {
      expect(c.texto(ctx.p, v).length, c.id).toBeGreaterThan(40);
      const saidas = c.saidas(ctx);
      expect(saidas.length, c.id).toBeGreaterThanOrEqual(3);
      for (const s of saidas) { expect(s.efeito.length, `${c.id}:${s.id}`).toBeGreaterThan(8); expect(s.texto.length).toBeGreaterThan(4); }
    }
    expect(new Set(CASOS_DO_CASAL57.map(c => c.id)).size).toBe(CASOS_DO_CASAL57.length);
  });

  it('trinta anos de casamento: um caso a cada dois anos, e nenhum texto volta em menos de seis', () => {
    for (const semente of [5831, 5832, 5833, 5834]) {
      let { v } = casal(semente, { anos: 3, conta: 900000 });
      const vindos: { id: string; texto: string; ano: number }[] = [];
      for (let k = 0; k < 30; k++) {
        v = virar(v);
        const m = casoDoCasal57(v);
        if (m && !vindos.some(q => q.id === m.id && q.ano === anoDe(casal57De(v)!.caso!.t))) {
          // A guarda de uma separação antiga (da vida que veio antes do casamento de teste) não é caso do casal.
          if (m.tipo === 'caso') vindos.push({ id: m.id, texto: m.texto, ano: anoDe(v.t) });
          const pode = m.saidas.find(s => dispCasal57(v, { o: 'casal57', acao: 'caso', saida: s.id }).grau === 'permitido')!;
          v = executar(v, P({ acao: 'caso', saida: pode.id })).vida;
          expect(casoDoCasal57(v)).toBeUndefined();
        }
        // Só a relação: o resto do ano não entra nesta conta.
        v = com(v, x => { const par = parceiro(x)!; par.vin.tensao = Math.min(par.vin.tensao, 30); par.vin.romance!.envolvimento = Math.max(par.vin.romance!.envolvimento, 60); });
      }
      expect(vindos.length, `semente ${semente}`).toBeGreaterThanOrEqual(13);
      for (let a = 0; a < vindos.length; a++) for (let b = a + 1; b < vindos.length; b++) {
        if (vindos[a].id === vindos[b].id || vindos[a].texto === vindos[b].texto) expect(vindos[b].ano - vindos[a].ano, `${vindos[a].id} voltou cedo`).toBeGreaterThanOrEqual(6);
        if (b === a + 1) expect(vindos[b].ano - vindos[a].ano).toBeGreaterThanOrEqual(2);
      }
      expect(new Set(vindos.map(q => q.id)).size).toBeGreaterThanOrEqual(11);
    }
  });

  it('a saída escolhida faz o que disse, cobra o que disse e fica na história', () => {
    const { v, parId } = casal(5835);
    const aberto = com(v, x => { x.casal57 = { par: parId, caso: { id: 'data_esquecida', t: x.t } }; x.vinculos[parId].romance!.envolvimento = 60; });
    const viagem = executar(aberto, P({ acao: 'caso', saida: 'viagem' })).vida;
    expect(viagem.financas.conta).toBe(aberto.financas.conta - 1800);
    expect(viagem.vinculos[parId].romance!.envolvimento).toBe(67);
    expect(viagem.biografia.some(e => /^A data esquecida: compensar com um fim de semana fora\./.test(e.texto))).toBe(true);
    const sonho = com(v, x => { x.casal57 = { par: parId, caso: { id: 'sonho', t: x.t } }; });
    const apoiou = executar(sonho, P({ acao: 'caso', saida: 'apoiar' })).vida;
    expect(apoiou.pessoas[parId].renda).toBe(1500);
    const depois = virar(apoiou, 3);
    expect(depois.pessoas[parId].renda).toBe(4800);
    expect(depois.biografia.some(e => /Três anos depois de largar o emprego/.test(e.texto))).toBe(true);
    expect(virar(depois, 2).pessoas[parId].renda).toBe(4800);
    expect(disponibilidade(aberto, P({ acao: 'caso', saida: 'inventada' })).grau).toBe('impossivel');
  });
});

describe('VIDA 57 · a guarda na separação', () => {
  const separados = (semente: number, casaDoFilho: boolean) => {
    const { v, parId } = casal(semente);
    let filhoId = '';
    const comFilhos = com(v, x => { const f = comFilho(x, 8, { outroId: parId, casa: true }); filhoId = f.p.id; x.casal57 = { par: parId }; });
    const sep = com(comFilhos, x => {
      const vin = x.vinculos[parId];
      vin.romance = { ...vin.romance!, estagio: 'ex', fim: 'divorcio', tEstagio: x.t };
      vin.convivio = [];
      if (!casaDoFilho) { x.vinculos[filhoId].convivio = []; x.fatos[`guarda_outro_${filhoId}`] = x.t; }
      x.t += 12; viradaDoCasal57(x);
    });
    return { v: sep, parId, filhoId };
  };

  it('depois da separação com filho menor, a guarda fica por decidir, com a pensão dita em reais', () => {
    const { v, filhoId } = separados(5840, false);
    const m = casoDoCasal57(v)!;
    expect(m).toMatchObject({ id: 'guarda', tipo: 'guarda' });
    expect(m.saidas.map(s => s.id)).toEqual(['acordo', 'pedir']);
    expect(m.saidas[0].efeito).toMatch(/Você paga cerca de R\$\s?[\d.]+ por mês por filho/);
    expect(m.saidas[1].efeito).toMatch(/em cada dez pedidos como o seu são atendidos/);
    expect(orcamento(v).saidas.some(l => /Pensão dos filhos que moram com o outro lado/.test(l.rotulo))).toBe(true);
    let ganhou = 0;
    for (let s = 0; s < 200; s++) {
      const d = executar(com(v, x => { x.id = `guarda${s}`; }), P({ acao: 'caso', saida: 'pedir' })).vida;
      expect(d.financas.conta).toBe(v.financas.conta - 9000);
      expect(d.casal57?.guarda).toBeUndefined();
      if (d.vinculos[filhoId].convivio.includes('casa')) { ganhou++; expect(d.fatos[`guarda_outro_${filhoId}`]).toBeUndefined(); expect(orcamento(d).saidas.some(l => /Pensão dos filhos que moram com o outro lado/.test(l.rotulo))).toBe(false); }
    }
    console.log(`[VIDA 57 · casal] pediu a guarda: ganhou em ${ganhou} de 200`);
    expect(ganhou).toBeGreaterThan(70);
    expect(ganhou).toBeLessThan(150);
  });

  it('quem ficou com o filho pode ceder a guarda: ele vai morar lá e a pensão passa a sair da sua conta', () => {
    const { v, filhoId } = separados(5841, true);
    expect(casoDoCasal57(v)!.saidas.map(s => s.id)).toEqual(['acordo', 'ceder']);
    const cedeu = executar(v, P({ acao: 'caso', saida: 'ceder' })).vida;
    expect(cedeu.vinculos[filhoId].convivio).not.toContain('casa');
    expect(cedeu.fatos[`guarda_outro_${filhoId}`]).toBe(v.t);
    expect(orcamento(cedeu).saidas.some(l => /Pensão dos filhos que moram com o outro lado/.test(l.rotulo))).toBe(true);
    expect(casoDoCasal57(cedeu)).toBeUndefined();
    // Sem filho menor em comum, não há guarda por decidir.
    const { v: semFilho, parId } = casal(5842);
    const sep = com(com(semFilho, x => { x.casal57 = { par: parId }; }), x => { x.vinculos[parId].romance = { ...x.vinculos[parId].romance!, estagio: 'ex', fim: 'divorcio', tEstagio: x.t }; x.t += 12; viradaDoCasal57(x); });
    expect(sep.casal57).toBeUndefined();
  });
});

describe('VIDA 57 · o status não some sem evento, e o ex não volta a ser par', () => {
  it('quarenta vidas por trinta anos: toda vida em comum que acaba por decisão da outra pessoa teve o aviso antes, e todo fim está na história', () => {
    let fins = 0, comAviso = 0;
    for (let s = 5850; s < 5890; s++) {
      // Cada vida começa casada há quatro anos (sem isso, quase nenhuma vida de teste chega a ter par).
      let v = com(adulto(28, { semente: s }), x => { const { p } = comParceiro(x, { estagio: 'casamento', anos: 4 }); p.renda = 2500; });
      for (let k = 0; k < 30 && !v.morte; k++) {
        const antes = parceiro(v);
        const eraComum = antes && (antes.vin.romance!.estagio === 'casamento' || antes.vin.romance!.estagio === 'morando_junto') && v.t - (antes.vin.romance!.tInicio ?? antes.vin.tInicio) >= 36;
        const emCriseAntes = !!casal57De(v)?.crise;
        v = viver(v, 1);
        if (!antes || v.morte) continue;
        const rom = v.vinculos[antes.p.id]?.romance;
        if (rom?.estagio !== 'ex') continue;
        // O fim está na história, com o nome de quem era.
        expect(v.biografia.some(e => e.pessoas?.includes(antes.p.id) && (e.evento?.tipo === 'divorcio' || e.evento?.tipo === 'termino') && e.t > v.t - 13), `semente ${s}: fim sem registro`).toBe(true);
        // O ex não é par de ninguém: nem no núcleo, nem nos papéis que os acontecimentos usam.
        expect(parceiro(v)?.p.id).not.toBe(antes.p.id);
        for (const papel of [papeis.parceiro, papeis.conjuge, papeis.namorado]) expect(papel(v).some(p => p.id === antes.p.id)).toBe(false);
        if (eraComum && rom.porque?.quem === 'ela' && rom.porque.motivo !== 'traicao' && rom.fim !== 'morte') {
          fins++;
          const avisou = emCriseAntes || v.biografia.some(e => e.pessoas?.includes(antes.p.id) && /disse com todas as letras/.test(e.texto));
          if (avisou) comAviso++;
          expect(avisou, `semente ${s}: ${antes.p.nome} foi embora sem aviso`).toBe(true);
        }
      }
    }
    console.log(`[VIDA 57 · casal] 40 vidas × 30 anos: ${fins} vidas em comum acabaram por decisão da outra pessoa, ${comAviso} com aviso antes`);
    expect(fins).toBeGreaterThanOrEqual(5);
  }, 1200000);

  it('depois do fim de um namoro, vinte anos: nenhuma linha da história com o nome do ex se repete igual', () => {
    for (let s = 5890; s < 5896; s++) {
      const base = adulto(50, { semente: s, genero: 'masculino' });
      let exId = '';
      let v = com(base, x => { const { p, vin } = comParceiro(x, { estagio: 'namoro', anos: 9, genero: 'masculino' }); exId = p.id; vin.convivio = []; });
      v = com(v, x => { const vin = x.vinculos[exId]; vin.romance = { ...vin.romance!, estagio: 'ex', fim: 'termino', tEstagio: x.t }; vin.estagio = 'conhecido'; });
      const nome = v.pessoas[exId].nome;
      const corte = v.t;
      for (let k = 0; k < 20 && !v.morte; k++) {
        v = viver(v, 1);
        const rom = v.vinculos[exId]?.romance;
        if (rom && rom.estagio !== 'ex') break; // voltaram: aí é outra história
        for (const papel of [papeis.parceiro, papeis.conjuge, papeis.namorado]) expect(papel(v).some(p => p.id === exId)).toBe(false);
      }
      const linhas = v.biografia.filter(e => e.t > corte && e.pessoas?.includes(exId) && e.texto.includes(nome)).map(e => e.texto);
      expect(new Set(linhas).size, `semente ${s}: ${linhas.join(' | ')}`).toBe(linhas.length);
    }
  }, 900000);
});
