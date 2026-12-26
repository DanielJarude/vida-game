/** VIDA 71 · o desastre de perto: cada vida tem o seu, ninguém morre, nada impossível aparece, e nada volta antes do prazo. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar71';
import { avancarAno } from '../ano';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { exportarVida, importarVida } from '../save';

import { orcamento } from '../sistemas/dinheiro';
import { DESASTRE71, houveDesastre71, perigosDaCidade71 } from '../sistemas/perigos71';
import { portaDesastre71 } from '../sistemas/portas71';
import { esperas58 } from '../sistemas/ganchos58';
import { cidadesDoPais } from '../dados/lugares';
import { paisesVivenciaveis } from '../mundo/registro';
import { idade } from '../nucleo';
import { anoDe } from '../tempo';
import { rngDe } from '../rng';
import type { Vida } from '../tipos';
import { CENAS71 } from '../v71/dados/cenas71';
import { DESASTRES_REAIS71 } from '../v71/dados/desastresReais71';
import { cena71, conta71, ondes71, preparos71, seguro71, temSeguro71, volta71, type OpDesastre71 } from '../v71/desastre71';
import { ctx71, itens71 } from '../v71/desastre/ctx71';
import { acoesDaHora71 } from '../v71/desastre/hora71';
import { acoesDoDia71 } from '../v71/desastre/dias71';
import { DA_VIDA71 } from '../v71/dados/diasDaVida71';
import { perigosDoPais71 } from '../sistemas/perigos71';
import { ocupacao } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { criarRng } from '../rng';
import { base, VIDAS } from './vidas71desastre';
import { nova, responderTudo, viverAte } from './ajuda';

const A = (acao: string): Acao => ({ tipo: 'personalizar', op: { o: 'desastre71', acao } as OpDesastre71 } as Acao);
const pode = (v: Vida, a: string) => podeTentar(disponibilidade(v, A(a)));
const faz = (v: Vida, a: string): Vida => { expect(disponibilidade(v, A(a)).motivo ?? '', a).toBe(''); return executar(v, A(a)).vida; };
const TODAS = paisesVivenciaveis().flatMap(p => cidadesDoPais(p.id));
const RUIM = /undefined|NaN|\[object|\{|\}|\bde o\b|\bem o\b|\s{2,}|\.\.|null/;

const abrir = (nome: string): Vida => { const { v, perigo } = VIDAS[nome](); expect(perigosDaCidade71(v.moradia.municipioId), nome).toContain(perigo); expect(DESASTRE71.abrir!(v, perigo, { regiao: true }), nome).toBe(true); return v; };

interface Jogada { v: Vida; textos: string[]; cenas: string[]; fases: Set<string>; botoes: Set<string>; passos: number }
/** Joga até o fim, sorteando entre o que está liberado; tudo o que a tela mostra passa pela peneira. */
function jogar(v: Vida, semente = 1, prefere: (a: string) => number = () => 1): Jogada {
  const r = rngDe(`${semente}`, 'jogar'), textos: string[] = [], cenas: string[] = [], fases = new Set<string>(), botoes = new Set<string>();
  let passos = 0;
  while (v.desastre71?.atual) {
    if (++passos > 140) throw new Error('não acaba');
    const x = v.desastre71.atual, c = ctx71(v), cena = cena71(v); fases.add(x.fase);
    let ops: string[];
    if (cena) { if (!cenas.includes(cena.id)) cenas.push(cena.id); textos.push(cena.titulo, cena.texto, ...cena.opcoes.flatMap(o => [o.rotulo, o.efeito])); expect(cena.opcoes.some(o => !o.nao), cena.id).toBe(true); ops = cena.opcoes.map((_, k) => `c:${k}`); }
    else if (x.fase === 'hora') { const l = acoesDaHora71(c); textos.push(...l.flatMap(a => [a.rotulo, a.sobre])); l.forEach(a => botoes.add(a.id)); ops = l.map(a => `h:${a.id}`); }
    else if (x.fase === 'dias') { const l = acoesDoDia71(c); textos.push(...l.flatMap(a => [a.rotulo, a.sobre])); l.forEach(a => botoes.add(`d:${a.id}`)); ops = [...l.map(a => `d:${a.id}`), 'virar']; }
    else if (x.fase === 'fora') { const l = x.onde ? [] : ondes71(v); textos.push(...l.flatMap(o => [o.rotulo, o.efeito])); ops = x.onde ? ['seguir'] : l.map(o => `o:${o.id}`); }
    else { const p = volta71(v)!; expect(p).toBeTruthy(); textos.push(p.titulo, p.texto, ...p.opcoes.flatMap(o => [o.rotulo, o.efeito])); ops = p.opcoes.map(o => `v:${o.id}`); }
    const livres = ops.filter(a => pode(v, a));
    expect(livres.length, `${x.fase} ${JSON.stringify(ops)}`).toBeGreaterThan(0);
    const l = livres.sort((a, b) => prefere(b) - prefere(a)), topo = l.filter(a => prefere(a) === prefere(l[0]));
    v = faz(v, r.pick(topo));
    textos.push(...(v.desastre71?.atual?.diario ?? []));
  }
  textos.push(v.desastre71!.passados.slice(-1)[0].fim);
  return { v, textos: [...new Set(textos)], cenas, fases, botoes, passos };
}

describe('onde cada perigo existe', () => {
  it('cada cidade tem só os seus, e terremoto e furacão não chegam ao Brasil', () => {
    for (const m of TODAS) for (const p of perigosDaCidade71(m.id)) if (m.pais === 'BR') expect(['enchente', 'calor', 'seca', 'incendio'], m.nome).toContain(p);
    expect(perigosDaCidade71('jp:toquio')).toContain('terremoto');
    expect(perigosDaCidade71('us:chicago')).not.toContain('terremoto');
    const v = base(30); expect(DESASTRE71.abrir!(v, 'terremoto', { regiao: true })).toBe(false);
  });
  it('todo desastre conhecido acha a sua cidade, e o perigo é dos que a cidade tem', () => {
    const todas = TODAS;
    for (const d of DESASTRES_REAIS71) {
      const l = todas.filter(m => m.pais === d.pais && d.onde.some(o => o === m.uf || o === m.nome));
      expect(l.length, d.id).toBeGreaterThan(0);
      for (const o of d.onde) expect(todas.some(m => m.pais === d.pais && (m.uf === o || m.nome === o)), `${d.id}: ${o}`).toBe(true);
    }
    expect(new Set(DESASTRES_REAIS71.map(d => d.id)).size).toBe(DESASTRES_REAIS71.length);
  });
});

describe('cada vida tem o seu', () => {
  for (const nome of Object.keys(VIDAS)) it(`${nome}: joga do começo ao fim, sem texto quebrado e sem ninguém morrer`, () => {
    for (const s of [1, 2, 3, 4]) {
      const v0 = abrir(nome), vivos = Object.values(v0.pessoas).filter(p => p.vivo).length, j = jogar(v0, s);
      for (const t of j.textos) expect(t, `${nome}/${s}`).not.toMatch(RUIM);
      expect(j.v.morte).toBeFalsy(); expect(Object.values(j.v.pessoas).filter(p => p.vivo).length).toBeGreaterThanOrEqual(vivos);
      expect(j.v.desastre71!.passados).toHaveLength(1); expect(j.v.corpo.saude).toBeGreaterThan(20);
    }
  });
  it('as decisões diferem de vida para vida', () => {
    const b = Object.fromEntries(Object.keys(VIDAS).map(n => { const v = abrir(n), l = new Set<string>(); for (const s of [1, 2]) jogar(structuredClone(v), s).botoes.forEach(k => l.add(k)); return [n, l]; }));
    const nomes = Object.keys(VIDAS);
    for (const p of nomes) for (const q of nomes) if (p < q) { const so = [...b[p]].filter(k => !b[q].has(k)).length + [...b[q]].filter(k => !b[p].has(k)).length; expect(so, `${p} × ${q}`).toBeGreaterThan(1); }
    expect(b.maeComBebe.has('bebe')).toBe(true); expect(b.avoAcamada.has('velho')).toBe(true); expect(b.terreo.has('velho')).toBe(false);
    expect(b.menina.has('chave')).toBe(false); expect(b.menina.has('ir:carro')).toBe(false); expect([...b.oitavoAndar].every(k => k.startsWith('d:'))).toBe(true);
    // Mesma forma (ilhado), dias diferentes: o ofício de um, o gato do outro.
    expect(b.enfermeira.has('d:of_saude')).toBe(true); expect(b.oitavoAndar.has('d:of_saude')).toBe(false); expect(b.oitavoAndar.has('d:gato')).toBe(true); expect(b.enfermeira.has('d:gato')).toBe(false);
  });
  it('quem depende de alguém não fica para trás: sem aprontar a avó, ninguém sai', () => {
    const v = abrir('avoAcamada'); let w = v; while (cena71(w)) w = faz(w, 'c:0');
    const sai = acoesDaHora71(ctx71(w)).find(a => a.id === 'ir:pe')!; expect(sai.nao).toMatch(/Falta aprontar/);
    w = faz(w, 'h:velho'); while (cena71(w)) w = faz(w, 'c:0'); expect(acoesDaHora71(ctx71(w)).find(a => a.id === 'ir:pe')!.nao).toBeUndefined();
  });
  it('o que se salva é o que a pessoa tem, e o que ficou no chão se perde uma vez', () => {
    const v = VIDAS.maeComBebe().v; v.financas.coisas = [{ id: 'k1', coisaId: 'geladeira', t: v.t - 20, preco: 2500, estado: 80 }, { id: 'k2', coisaId: 'violao', t: v.t - 20, preco: 900, estado: 80, apelido: 'Rosinha' }];
    DESASTRE71.abrir!(v, 'enchente', {});
    const nomes = itens71(ctx71(v)).map(i => i.nome).join('|'); expect(nomes).toContain('Rosinha'); expect(nomes).toContain('geladeira'); expect(nomes).not.toMatch(/piano|notebook/);
    let w = faz(v, 'h:l:c:k2'); while (cena71(w)) w = faz(w, 'c:0');
    const j = jogar(w, 1, a => (a.startsWith('h:ir:') ? 5 : a === 'v:esperar' ? 3 : 1));
    expect(j.v.financas.coisas!.map(k => k.id)).toEqual(['k2']);
  });
});

describe('a conta', () => {
  it('o dono paga a obra uma vez, o seguro paga 80%, e quem aluga não paga obra', () => {
    const semSeguro = abrir('avoAcamada'), comSeguro = VIDAS.avoAcamada().v;
    const s = seguro71(comSeguro)!; expect(s.mes).toBeGreaterThan(0); const antes = orcamento(comSeguro).despesa;
    let w = faz(comSeguro, 'seguro'); expect(temSeguro71(w)).toBe(true); expect(orcamento(w).despesa - antes).toBe(s.mes);
    w.t += 1; DESASTRE71.abrir!(w, 'enchente', {});
    const ate = (v: Vida) => { let k = 0; while (v.desastre71?.atual && v.desastre71.atual.fase !== 'volta' && k++ < 60) { const x = v.desastre71.atual, c = ctx71(v); const l = cena71(v) ? ['c:0', 'c:1', 'c:2'] : x.fase === 'hora' ? ['h:velho', 'h:ir:pe', 'h:ir:cima', ...acoesDaHora71(c).map(a => `h:${a.id}`)] : x.fase === 'dias' ? ['virar'] : x.onde ? ['seguir'] : ['o:abrigo']; v = faz(v, l.find(a => pode(v, a))!); } return v; };
    const p = ate(semSeguro), q = ate(w); expect(conta71(p).seguro).toBe(0); const k = conta71(q); expect(k.seguro).toBe(Math.round(k.obra * 0.8));
    const conta = q.financas.conta, estado = (q.financas.bens[0] as { estado: number }).estado, d = faz(q, 'v:obra'); expect(conta - d.financas.conta).toBe(k.paga); expect((d.financas.bens[0] as { estado: number }).estado).toBeGreaterThan(estado); expect(pode(d, 'v:obra')).toBe(false);
    const t = ate(abrir('terreo')); expect(conta71(t).obra).toBe(0); expect(volta71(t)!.opcoes.map(o => o.id)).toContain('esperar'); expect(volta71(t)!.opcoes.map(o => o.id)).not.toContain('obra');
  });
  it('o preparo custa, fica na casa e muda o jogo; durante o desastre não se compra nem preparo nem seguro', () => {
    const v = VIDAS.avoAcamada().v, ralo = preparos71(v).find(p => p.id === 'ralo')!, w = faz(v, 'p:ralo');
    expect(v.financas.conta - w.financas.conta).toBe(ralo.custo); expect(pode(w, 'p:ralo')).toBe(false); expect(ctx71(w).preparo.ralo).toBeDefined();
    DESASTRE71.abrir!(w, 'enchente', {}); expect(pode(w, 'p:kit')).toBe(false); expect(pode(w, 'seguro')).toBe(false);
  });
});

describe('o ano e o save', () => {
  it('a versão curta vem quando houve outra há menos de vinte anos', () => {
    const j = jogar(abrir('maeComBebe')); const v = j.v; v.t += 36; DESASTRE71.abrir!(v, 'enchente', {}); expect(v.desastre71!.atual!.curta).toBe(true);
    const k = jogar(v, 2); expect(k.passos).toBeLessThanOrEqual(3); for (const t of k.textos) expect(t).not.toMatch(RUIM);
    expect(houveDesastre71(k.v, 8)).toBe(true); expect(DESASTRE71.podeNaRua!(k.v)).toBe(false);
  });
  it('sem jogar, resolve sozinha no ano seguinte: nada querido se perde, ninguém morre, e a espera some', () => {
    const v = abrir('avoAcamada'); v.financas.coisas = [{ id: 'k1', coisaId: 'geladeira', t: v.t - 20, preco: 2500, estado: 80 }];
    expect(esperas58(v).some(e => e.id.startsWith('desastre71'))).toBe(true); expect(portaDesastre71(v)).toBe(true);
    const conta = v.financas.conta, w = responderTudo(avancarAno(v).vida);
    expect(w.desastre71!.atual).toBeUndefined(); expect(w.desastre71!.passados).toHaveLength(1); expect(w.financas.coisas!.some(k => k.id === 'k1')).toBe(true); expect(w.financas.conta).toBeGreaterThan(conta * 0.6);
  });
  it('preso e bebê não atravessam; mudar de casa no meio encerra; o save guarda tudo e o antigo abre', () => {
    const p = VIDAS.terreo().v; p.justica = { prisao: { tInicio: p.t, meses: 24 } } as never; expect(DESASTRE71.abrir!(p, 'enchente', {})).toBe(false);
    const v = abrir('terreo'), o = importarVida(exportarVida(v)); expect(JSON.stringify((o as { vida?: Vida }).vida?.desastre71 ?? (o as unknown as Vida).desastre71)).toBe(JSON.stringify(v.desastre71));
    expect(JSON.stringify(v.desastre71).length).toBeLessThan(6000);
    v.moradia.tInicio = v.t + 1; expect(pode(v, 'h:docs')).toBe(false); expect(faz(v, 'encerrar').desastre71!.atual).toBeUndefined();
  });
  it('recarregar não troca o resultado', () => { const a = jogar(abrir('toquio'), 3), b = jogar(abrir('toquio'), 3); expect(a.textos).toEqual(b.textos); });
  it('quem morava lá vive o desastre conhecido: Blumenau, 1983', () => {
    const v = base(30, { municipioId: 'blumenau-sc', dono: true }); v.t = 1982 * 12 + 6; v.eu.tNasc = v.t - 360; v.desastre71 = undefined;
    const w = avancarAno(v).vida; if (w.moradia.municipioId === 'blumenau-sc' && !w.morte) { expect(anoDe(w.t)).toBe(1983); expect(w.desastre71?.atual?.real).toBe('blu83'); }
  });
});

describe('a hora, o mês e a casa de cada um', () => {
  const ids = (v: Vida) => { const s = new Set<string>(), w = structuredClone(v); for (let t = 0; t < 4; t++) { const x = w.desastre71!.atual!; x.fase = 'dias'; x.turno = t; delete (x as { cena?: unknown }).cena; const l = acoesDoDia71(ctx71(w)); l.forEach(a => s.add(a.id)); l.slice(0, 2).forEach(a => x.feito.push(`d:${a.id}`, `d:${a.id}@${t}`)); } return s; };
  it('duas vidas ilhadas no mesmo tipo de apartamento têm dias quase todos diferentes', () => {
    const faz1 = (oc: string, coisas: string[], cidade: string) => { const v = VIDAS.oitavoAndar().v; for (const [id, p] of Object.entries(v.pessoas)) if (p.especie) { delete v.vinculos[id]; }
      v.trabalho.atual = undefined; contratar(v, criarRng(2), ocupacao(oc), 'indicacao' as never); v.moradia.municipioId = cidade; v.financas.coisas = coisas.map((coisaId, k) => ({ id: `k${k}`, coisaId, t: v.t - 20, preco: 100, estado: 80 }));
      expect(DESASTRE71.abrir!(v, 'enchente', { regiao: true })).toBe(true); return ids(v); };
    const a = faz1('eletricista', ['violao', 'livros'], 'recife-pe'), b = faz1('cozinheiro', ['tabuleiro', 'camping'], 'jp:toquio');
    const iguais = [...a].filter(k => b.has(k)), daVida = (s: Set<string>) => [...s].filter(k => k.startsWith('v_') || k.startsWith('p_')).length;
    expect(daVida(a)).toBeGreaterThanOrEqual(3); expect(daVida(b)).toBeGreaterThanOrEqual(3); expect(iguais.length, iguais.join()).toBeLessThanOrEqual(Math.min(a.size, b.size) * 0.6);
    expect(new Set(DA_VIDA71.map(d => d.em + d.id)).size).toBe(DA_VIDA71.length);
  });
  it('a cena respeita a hora do fato: sem cama às três da tarde, sem escola de madrugada, sem hora quando não se sabe', () => {
    const so = CENAS71.find(c => c.id === 's_so')!, escola = CENAS71.find(c => c.id === 's_escola')!;
    const com = (real: string, nome = 'terreo') => { const v = VIDAS[nome]().v; v.moradia.municipioId = 'jp:toquio'; DESASTRE71.abrir!(v, 'terremoto', { regiao: true }); v.desastre71!.atual!.real = real; return ctx71(v); };
    expect(so.texto(com('zag20'))).toMatch(/clareou/);
    for (const r of ['ath99', 'mx85', 'cl60', 'man16']) expect(so.texto(com(r))).not.toMatch(/madrugada|cama|deitad/);
    expect(so.texto(com('hoc04'))).toMatch(/madrugada/); expect(com('cl60').hora).toBeUndefined();
    expect(escola.quando!(com('hoc04', 'maeComBebe'))).toBe(false); expect(escola.quando!(com('ath99', 'maeComBebe'))).toBe(false); expect(escola.quando!(com('cai92', 'maeComBebe'))).toBe(true);
  });
  it('a notícia de outra parte do país só traz o que existe lá', () => {
    expect(perigosDoPais71('BR')).not.toContain('terremoto'); expect(perigosDoPais71('BR')).not.toContain('furacao'); expect(perigosDoPais71('JP')).toContain('terremoto');
    for (const p of paisesVivenciaveis()) { const l = perigosDoPais71(p.id) ?? []; for (const m of cidadesDoPais(p.id)) for (const k of perigosDaCidade71(m.id)) expect(l, `${p.id} ${k}`).toContain(k); }
  });
});

describe('nada se repete', () => {
  it('cenas particulares de sobra, com pelo menos duas saídas, e nenhuma volta antes de seis anos numa vida com muitos desastres', () => {
    expect(CENAS71.length).toBeGreaterThanOrEqual(55); expect(new Set(CENAS71.map(c => c.id)).size).toBe(CENAS71.length);
    let v = VIDAS.maeComBebe().v; const vistas: Record<string, number> = {};
    for (let k = 0; k < 14; k++) {
      v.desastre71 = undefined; DESASTRE71.abrir!(v, (['enchente', 'calor', 'seca'] as const)[k % 3], {});
      const j = jogar(v, k + 1); v = j.v; const ano = anoDe(v.t);
      for (const c of j.cenas) { const id = c.split(':')[1]; if (vistas[id] !== undefined) expect(ano - vistas[id], id).toBeGreaterThanOrEqual(6); vistas[id] = ano; }
      v.t += 24; v.corpo.saude = 80; v.mente.estresse = 30; v.financas.conta = 300_000;
    }
  });
  it('vidas de verdade: em 80 anos, no máximo cinco travessias completas, e todas se resolvem', () => {
    for (const s of [3, 8]) { const v = viverAte(nova({ semente: s, municipioId: 'porto-alegre-rs' }), 80); const l = v.desastre71?.passados ?? []; expect(l.filter(p => !p.curta).length).toBeLessThanOrEqual(5); expect(idade(v)).toBeGreaterThan(0); }
  });
});

