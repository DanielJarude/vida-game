/** VIDA 71 · o parque de diversões: a conta única, a temporada jogada e a deixada, as situações que leem a vida, a época e a falência. */
import { beforeAll, describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar71';
import { disponibilidade, executar, type Acao } from '../acoes';
import { carregarMundo } from '../mundo/carregar';
import { criarRng } from '../rng';
import { anoDe } from '../tempo';
import type { Empresa, Vida } from '../tipos';
import { contasDoAno, empresas, ofertasDeParticipacao, planoDeAbertura, processarEmpresas } from '../sistemas/empresas';
import { caixaDoParque71, climasDoAno71, existe71, funciona71, ler71, livre71, melhorLote71, ORDEM71, PECAS_PARQUE71, somarAno71, tamanho71, temporadaViva71, u71, zona71, type Clima71, type Parque71 } from '../sistemas/parqueConta71';
import { aperto71, ctxP71, leitura71, nomeDaSemana71, origemP71, relatoDoAno71, situacao71, textoDaQueixa71, valor71, type OpParque71, type Tipo71 } from '../v71/parque71';
import { RELATO71, SITUACOES_P71 } from '../v71/dados/parque71';
import { adulto, comFilho, comParceiro, comParente, pessoaNova } from './cenarios';
import { nova, responderTudo, viverAte } from './ajuda';
import { avancarAno } from '../ano';
import { esperas58 } from '../sistemas/ganchos58';
import { vincular } from '../pessoas';
import { filaAgora64 } from '../../ui/v64/fila64';

const A = (e: Empresa, op: object) => ({ tipo: 'personalizar', op: { o: 'parque71', em: e.id, ...op } } as unknown as Acao);
type SemO<T> = T extends unknown ? Omit<T, 'o' | 'em'> : never;
const emp = (v: Vida) => empresas(v).find(e => e.tipo === 'parque')!;
const P = (v: Vida): Parque71 => emp(v).setor!.parque71!;
const faz = (v: Vida, op: SemO<OpParque71>): Vida => { const a = A(emp(v), op), d = disponibilidade(v, a); if (d.grau !== 'permitido') throw new Error(`${JSON.stringify(op)}: ${d.motivo}`); return executar(v, a).vida; };
const pode = (v: Vida, op: SemO<OpParque71>) => disponibilidade(v, A(emp(v), op)).grau === 'permitido';
function dono(i = 35, { ano, ...op }: { semente?: number; municipioId?: string; ano?: number } = {}, conta = 3_000_000): Vida {
  const o = { semente: 7, municipioId: 'sao-paulo-sp', ...op }; let n = o.semente, v = ano ? viverAte(nova({ ...o, ano: ano - i }), i) : adulto(i, o);
  while (v.morte) v = viverAte(nova({ ...o, semente: ++n, ano: ano! - i }), i);
  if (ano) { v.moradia = { tipo: 'aluguel', municipioId: o.municipioId, modeloId: 'apto_2q', aluguel: 1500, padrao: 3, tInicio: v.t }; expect(anoDe(v.t)).toBe(ano); } v.momento = null; delete v.fila; v.financas.conta = conta;
  const w = executar(v, { tipo: 'empresa_abrir', empresa: 'parque', comSocio: false } as Acao).vida; w.momento = null; return w;
}
/** Vira o ano só para a empresa. */
const virar = (v: Vida): Vida => { v.t += 12; v.anoAtual.acoes = []; processarEmpresas(v, criarRng(v.t)); return v; };
const compra = (v: Vida, t: Tipo71): Vida => { const l = melhorLote71(P(v), t, emp(v).reputacao); return l && pode(v, { acao: 'montar', t, ...l }) ? faz(v, { acao: 'montar', t, ...l }) : v; };
/** Uma temporada como jogaria quem presta atenção. */
function temporada(v: Vida, cresce = true, vistos: string[] = []): Vida {
  v = faz(v, { acao: 'semanas' });
  for (let k = 0; k < 5; k++) {
    for (const t of ['banheiro', 'lanche', 'sombra'] as Tipo71[]) if (P(v).itens.filter(i => i.t === t).length < 1 + Math.floor(P(v).itens.length / 9)) v = compra(v, t);
    const u = u71(v, emp(v));
    if (cresce) for (const t of ['bate', 'roda', 'barco', 'trem', 'russa', 'xicara', 'troncos', 'torre', 'toboga', 'espelhos', 'barcas'] as Tipo71[]) if (!P(v).itens.some(i => i.t === t) && existe71(t, anoDe(v.t)) && caixaDoParque71(v, emp(v)) / u > PECAS_PARQUE71[t].preco + 75000) v = compra(v, t);
    for (const i of P(v).itens) if (i.d >= 58 && pode(v, { acao: 'revisar', i: i.id, tudo: true })) v = faz(v, { acao: 'revisar', i: i.id, tudo: true });
    for (let n = 0; n < 40; n++) { const l = leitura71(v, emp(v)), p = P(v); if (p.equipe < l.precisa) v = faz(v, { acao: 'equipe', d: 1 }); else if (p.equipe > l.precisa) v = faz(v, { acao: 'equipe', d: -1 }); else if (p.preco < l.justo) v = faz(v, { acao: 'preco', d: 5 }); else if (p.preco > l.justo + 4) v = faz(v, { acao: 'preco', d: -5 }); else break; }
    v = faz(v, { acao: 'abrir' });
    const s = situacao71(v, emp(v));
    if (s) { vistos.push(s.id); const o = s.ops.find(x => !x.nao)!; v = faz(v, { acao: 'responder', op: o.id }); }
    expect(P(v).temp!.fase).toBe('conta'); v = faz(v, { acao: 'seguir' });
  }
  expect(P(v).temp!.fase).toBe('fim'); return v;
}

beforeAll(async () => { await carregarMundo(); });

describe('o parque de diversões', () => {
  it('abre pequeno, com um brinquedo velho e uma história da vida', () => {
    const v = dono(), p = P(v), e = emp(v);
    expect(planoDeAbertura(v, 'parque', false).capital).toBeLessThan(700_000);
    expect(p.itens.length).toBe(2); expect(p.temp).toBeUndefined();
    const w = faz(v, { acao: 'semanas' }); expect(origemP71(w, emp(w))).not.toMatch(/undefined|\{/); expect(P(w).temp!.climas.length).toBe(5); expect(e.estado).toBe('operando');
    for (let k = 0; k < 5; k++) expect(nomeDaSemana71(P(w).temp!, k).t.length).toBeGreaterThan(3);
  });

  it('o dinheiro tem uma fonte só: o que a tela somou é o que o ano lança', () => {
    let v = temporada(dono()); const e = emp(v), c = somarAno71(v, e), u = u71(v, e), conta = v.financas.conta, caixa = e.caixa, contas = contasDoAno(v, e, criarRng(1));
    expect(contasDoAno(v, e, criarRng(99))).toEqual(contas);
    v = virar(v); const f = emp(v);
    expect(f.ultimo!.publico).toBe(c.publico);
    expect(Math.abs(f.caixa + f.ultimo!.distribuido - (caixa + f.ultimo!.resultado - c.capital * u))).toBeLessThan(5);
    expect(Math.abs(v.financas.conta - conta - f.ultimo!.distribuido * f.parte)).toBeLessThan(2);
    expect(P(v).temp!.paga).toBe(true); expect(P(v).n).toBe(1); expect(caixaDoParque71(v, f)).toBe(f.caixa);
  });

  it('recarregar no meio da semana não muda nada', () => {
    const v = faz(faz(dono(), { acao: 'semanas' }), { acao: 'abrir' }), w = JSON.parse(JSON.stringify(v)) as Vida, s = situacao71(v, emp(v));
    expect(s).toBeTruthy(); expect(situacao71(w, emp(w))!.texto).toBe(s!.texto); const op = s!.ops.find(x => !x.nao)!.id;
    expect(P(faz(w, { acao: 'responder', op }))).toEqual(P(faz(v, { acao: 'responder', op })));
  });

  it('o ano deixado, o ano pela metade e o ano esquecido fecham sozinhos, na mesma conta', () => {
    const todo = virar(faz(dono(), { acao: 'ano', jeito: 'cuidar' })), meio = virar(faz(faz(dono(), { acao: 'semanas' }), { acao: 'abrir' })), nada = virar(dono());
    for (const v of [todo, meio, nada]) { const e = emp(v); expect(Number.isFinite(e.caixa)).toBe(true); expect(e.ultimo!.publico).toBeGreaterThan(500); expect(P(v).hist.length).toBe(1); expect(P(v).temp!.sems.length).toBe(5); }
    const v = faz(dono(), { acao: 'ano', jeito: 'crescer' }); expect(relatoDoAno71(P(v).temp!).join(' ')).toMatch(/Chegou brinquedo novo/);
  });

  it('o ano de verdade passa: a temporada pela metade fecha, e a próxima começa do zero', () => {
    let v = faz(faz(dono(), { acao: 'semanas' }), { acao: 'abrir' }); const caixa = emp(v).caixa; expect(esperas58(v).some(x => x.id.startsWith('parque71:'))).toBe(true);
    v = responderTudo(avancarAno(v).vida); expect(v.morte).toBeFalsy(); v.momento = null; delete v.fila;
    expect(P(v).hist.length).toBe(1); expect(emp(v).caixa === caixa).toBe(false); expect(temporadaViva71(P(v))).toBeUndefined(); expect(pode(v, { acao: 'semanas' })).toBe(true);
    expect(esperas58(v).some(x => x.id.startsWith('parque71:'))).toBe(false);
  });

  // Uma vida só muda com qualquer sorteio do jogo: a medida é a média de quatro vidas por cidade, sem escolher as sementes.
  it('dá para viver do parque, sem virar mina de dinheiro: 12 anos, 16 vidas, com os brinquedos já descontados', () => {
    const rende: Record<string, Record<string, number[]>> = { atento: {}, crescer: {}, cuidar: {} }, quebrou: Record<string, number> = { atento: 0, crescer: 0, cuidar: 0 }, linhas: string[] = [], m = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
    const modos: [string, (v: Vida) => Vida][] = [['atento', v => temporada(v)], ['crescer', v => faz(v, { acao: 'ano', jeito: 'crescer' })], ['cuidar', v => faz(v, { acao: 'ano', jeito: 'cuidar' })]];
    for (const municipioId of ['sao-paulo-sp', 'recife-pe', 'santos-sp', 'curitiba-pr']) for (const semente of [1, 2, 3, 4]) {
      const base = dono(35, { semente, municipioId });
      for (const [nome, joga] of modos) {
        let v = structuredClone(base); if (nome === 'atento') emp(v).gestao = { quem: 'propria', tInicio: v.t }; const pos = emp(v).investido, id = emp(v).id; let tirou = 0, avisou = false;
        const vivo = () => empresas(v).find(e => e.id === id && e.estado !== 'encerrada');
        for (let k = 0; k < 12 && vivo(); k++) { v = virar(joga(v)); const e = vivo(); tirou += e?.ultimo?.distribuido ?? 0; avisou ||= !!e && (e.caixa < 0 || !!aperto71(e)); }
        const e = vivo(), r = (tirou + (e?.caixa ?? 0) - pos) / pos / 12; if (!e) quebrou[nome]++; (rende[nome][municipioId] ??= []).push(r); linhas.push(`${nome} ${municipioId} ${semente}: ${Math.round(r * 100)}% ao ano${e ? '' : ', quebrou'}`);
        if (!e) expect(avisou, `quebrou sem aviso: ${linhas[linhas.length - 1]}`).toBe(true);
      }
    }
    const todos = (n: string) => Object.values(rende[n]).flat(), d = linhas.join('\n');
    expect(m(todos('atento')), d).toBeGreaterThan(0.12); expect(m(todos('atento')), d).toBeLessThan(0.3); expect(todos('atento').filter(r => r >= 0.42).length, d).toBeLessThanOrEqual(4); expect(Math.min(...todos('atento')), d).toBeGreaterThan(-0.05);
    expect(quebrou.atento, d).toBe(0); expect(quebrou.crescer, d).toBeLessThanOrEqual(2); expect(m(todos('crescer')), d).toBeGreaterThan(0); expect(m(todos('crescer')), d).toBeLessThan(m(todos('atento')) / 2); expect(m(todos('cuidar')), d).toBeLessThan(m(todos('crescer')));
    expect(tamanho71(12) - tamanho71(11)).toBeGreaterThan(2 * (tamanho71(7) - tamanho71(6)));
  }, 300_000);

  it('quem gerencia tem freio: guarda reserva, não compra com brinquedo lacrado, e sem ordem monta o parque', () => {
    const novos = (v: Vida) => P(v).temp!.notas.filter(n => n.startsWith('novo:')).map(n => n.slice(5) as Tipo71);
    const v = faz(dono(), { acao: 'ano', jeito: 'crescer' }); expect(novos(v).length).toBeGreaterThan(0); expect(caixaDoParque71(v, emp(v))).toBeGreaterThan(0);
    for (const t of novos(v).slice(0, 1)) expect(PECAS_PARQUE71[t].preco * 1.8).toBeLessThan(emp(v).caixa / u71(v, emp(v)));
    const crise = dono(); emp(crise).anosNoVermelho = 1; expect(novos(faz(crise, { acao: 'ano', jeito: 'crescer' })).length).toBe(0);
    expect(novos(virar(dono())).length).toBeGreaterThan(0);
    const meu = dono(); emp(meu).gestao = { quem: 'propria', tInicio: meu.t }; expect(novos(virar(meu)).length).toBe(0);
  });

  it('o Hoje avisa antes de o caixa acabar, leva ao parque e se cala quando a temporada começa', () => {
    const v = virar(faz(dono(), { acao: 'ano', jeito: 'cuidar' })), e = emp(v), meu = (x: Vida) => filaAgora64(x).find(i => i.id.startsWith('parque71cx:'));
    e.ultimo!.resultado = -50_000; e.caixa = 200_000; expect(meu(v)).toBeUndefined();
    e.caixa = 60_000; expect(meu(v)!.titulo).toMatch(/50\.000.*60\.000/); expect(meu(v)!.destino).toEqual({ tipo: 'ir', aba: 'pertences' });
    expect(meu(faz(v, { acao: 'semanas' }))).toBeUndefined();
  });

  it('quebra como empresa e leva só o que é do parque', () => {
    let v = dono(35, {}, 600_000); const conta = v.financas.conta, dividas = v.financas.dividas.length, e = emp(v);
    e.caixa = -900_000; e.reputacao = 5; P(v).itens = [{ id: 2, t: 'sombra', x: 0, y: 0, d: 0 }]; const id = e.id;
    for (let k = 0; k < 4 && v.financas.empresas!.some(x => x.id === id && x.estado !== 'encerrada'); k++) v = virar(v);
    expect(v.financas.empresas!.find(x => x.id === id)?.estado ?? 'encerrada').toBe('encerrada');
    expect(v.financas.dividas.length).toBe(dividas); expect(v.financas.conta).toBe(conta);
  });

  it('cada época tem os seus brinquedos, e cada céu, os que abrem', () => {
    const em = (a: number) => ORDEM71.filter(t => existe71(t, a) && PECAS_PARQUE71[t].atrai);
    expect(em(1905)).toEqual(['carrossel', 'barcas', 'espelhos', 'roda', 'russa']); expect(em(1940)).toContain('bate'); expect(em(1940)).not.toContain('xicara'); expect(em(1985)).not.toContain('torre'); expect(em(2020).length).toBe(12);
    expect(funciona71('roda', 'vento')).toBe(false); expect(funciona71('bate', 'chuva')).toBe(true); expect(funciona71('troncos', 'frio')).toBe(false);
    for (const cid of ['sao-paulo-sp', 'recife-pe', 'gb:londres', 'ae:dubai', 'in:mumbai']) { const v = dono(30, { municipioId: cid }); for (let n = 0; n < 12; n++) { P(v).n = n; const w = faz(v, { acao: 'semanas' }); expect(P(w).temp!.temas.every(Boolean), `${cid} ${P(w).temp!.climas}`).toBe(true); } }
  });

  it('o mapa decide: banheiro, sombra, barulho, comida ao lado do que gira e brinquedo repetido', () => {
    const b: Parque71 = { ...P(dono()), equipe: 20, preco: 25, itens: [{ id: 1, t: 'carrossel', x: 0, y: 0, d: 0 }] }, le = (itens: Parque71['itens'], c: Clima71 = 'sol') => ler71({ ...b, itens }, 50, c);
    const um = le(b.itens), ban = le([...b.itens, { id: 2, t: 'banheiro', x: 1, y: 0, d: 0 }]), rus = le([...b.itens, { id: 3, t: 'russa', x: 1, y: 0, d: 0 }]);
    expect(ban.ale).toBeGreaterThan(um.ale); expect(rus.queixas.some(q => q.k === 'barulho')).toBe(true); expect(rus.vis).toBeGreaterThan(um.vis);
    expect(le([...b.itens, { id: 4, t: 'carrossel', x: 3, y: 0, d: 0 }]).vis).toBeLessThan(um.vis * 1.5); expect(livre71(b, 'russa', 5, 2)).toBe(false); expect(le(b.itens, 'chuva').queixas[0].k).toBe('fechado');
    for (const q of rus.queixas) expect(textoDaQueixa71(dono(), emp(dono()), q)).not.toMatch(/undefined|NaN/);
  });

  it('as situações leem a vida: oito donos, oito temporadas, nada impossível', () => {
    const vidas: [string, Vida][] = [];
    const por = (n: string, v: Vida) => vidas.push([n, v]);
    { const v = dono(38); comParceiro(v, { anos: 8, idade: 37 }); comFilho(v, 7); por('família com criança', v); }
    { const v = dono(46); comFilho(v, 16); por('com adolescente', v); }
    { const v = dono(24); por('jovem e só', v); }
    { const v = dono(52); comParente(v, 'mae', 78); por('com a mãe', v); }
    { const v = dono(33, { ano: 1935 }); por('1935', v); }
    { const v = dono(33, { ano: 1960 }); const p = pessoaNova(v, 34); vincular(v, p, { origem: 'escola' as never, proximidade: 70 }); por('1960', v); }
    for (const c of ['gb:londres', 'ae:dubai', 'in:mumbai', 'jp:toquio', 'pt:lisboa']) { por(c, dono(40, { municipioId: c })); }
    expect(vidas.length).toBeGreaterThanOrEqual(8); const marcas = new Set<string>();
    for (const [n, v0] of vidas) {
      let v = faz(v0, { acao: 'semanas' }); const usados: string[] = [];
      for (let k = 0; k < 5; k++) {
        v = faz(v, { acao: 'abrir' }); const s = situacao71(v, emp(v));
        if (s) {
          usados.push(s.id); const c = ctxP71(v, emp(v), P(v).temp!.ev!.q);
          expect(s.texto, `${n} ${s.id}`).not.toMatch(/undefined|NaN|\{|—/); if (s.q) expect(v.vinculos[s.q.id], `${n} ${s.id}`).toBeTruthy();
          if (['filho_regua', 'filho_turma', 'filho_emprego', 'par_noite'].includes(s.id)) expect(s.q).toBeTruthy();
          if (c.ano < 1962) expect(['tv', 'video', 'avaliacao', 'fila_celular'], n).not.toContain(s.id);
          v = faz(v, { acao: 'responder', op: s.ops.find(o => !o.nao)!.id });
        }
        v = faz(v, { acao: 'seguir' });
      }
      expect(new Set(usados).size, n).toBe(usados.length); marcas.add(usados.join());
    }
    expect(marcas.size).toBe(vidas.length);
  }, 120_000);

  it('dez temporadas jogadas sem repetir assunto', () => {
    let v = dono(38); comParceiro(v, { anos: 8, idade: 37 }); comFilho(v, 6); comParente(v, 'mae', 66); const vistos: string[] = [];
    for (let k = 0; k < 10; k++) v = virar(temporada(v, true, vistos));
    expect(new Set(vistos).size).toBe(vistos.length); expect(vistos.length).toBeGreaterThanOrEqual(42);
    expect(JSON.stringify(P(v)).length).toBeLessThan(6000);
  });

  it('toda situação tem texto e botão que diz o que muda', () => {
    const v0 = faz(dono(40), { acao: 'semanas' }); comParceiro(v0, { anos: 9, idade: 39 }); const f = comFilho(v0, 8), e = emp(v0), base = ctxP71(v0, e, f.p.id);
    base.q ??= Object.values(v0.pessoas).find(p => p.vivo && !p.especie)!; base.gasto = 'roda'; base.ger ??= { n: 'Rita', f: true };
    base.r.bichos = [base.q];
    for (const s of SITUACOES_P71) for (const c of [base, { ...base, clima: 'noite' as Clima71, tem: () => true, ano: 2020 }]) {
      if (s.id === 'noite_pedido' && c === base) continue;
      const t = s.t(c), ops = s.ops(c); expect(t, s.id).not.toMatch(/undefined|NaN|\{|—/); expect(ops.length, s.id).toBeGreaterThanOrEqual(2); expect(ops.length).toBeLessThanOrEqual(3);
      expect(new Set(ops.map(o => o.id)).size).toBe(ops.length);
      for (const o of ops) { expect(o.diz + o.r, s.id).not.toMatch(/undefined|NaN|—/); expect(Object.values(o.e).some(x => x), `${s.id} ${o.id}`).toBeTruthy(); }
    }
    expect(new Set(SITUACOES_P71.map(s => s.id)).size).toBe(SITUACOES_P71.length); expect(new Set(RELATO71.map(x => x.id)).size).toBe(RELATO71.length);
  });

  it('o céu segue o lugar', () => {
    expect(zona71('sao-paulo-sp')).toBe('sul'); const v = dono(), ceus = new Set(Array.from({ length: 12 }, (_, n) => { P(v).n = n; return climasDoAno71(v, emp(v)).join(); })); expect(ceus.size).toBeGreaterThan(6);
  });

  it('de longe, só com quem gerencia; na prisão, o ano fecha; e não se vende no meio', () => {
    const v = dono(); v.moradia.municipioId = 'rio-de-janeiro-rj'; expect(pode(v, { acao: 'semanas' })).toBe(false); expect(pode(v, { acao: 'ano', jeito: 'cuidar' })).toBe(true);
    const w = faz(dono(), { acao: 'semanas' }); expect(disponibilidade(w, { tipo: 'empresa', empresaId: emp(w).id, decisao: 'vender' } as Acao).grau).not.toBe('permitido');
    expect(disponibilidade(w, { tipo: 'empresa', empresaId: emp(w).id, decisao: 'melhorar' } as Acao).grau).not.toBe('permitido'); expect(valor71(w, emp(w), 1000)).toBeGreaterThan(0);
    for (let s = 0; s < 40; s++) { v.t += 12; expect(ofertasDeParticipacao(v).some(o => o.tipo === 'parque')).toBe(false); }
  });
});
