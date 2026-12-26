/** VIDA 71 · atuar e dirigir: textos em ordem, o que cabe em cada vida, o caminho inteiro e as contas. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar71';
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { executar, type Acao } from '../acoes';
import { idade } from '../nucleo';
import { anoDe } from '../tempo';
import { rngDe } from '../rng';
import type { Vida } from '../tipos';
import { agirEm, emprego, limpa, umAno, vidaEm, vidas71 } from './palco71';
import { garantirFrente } from '../sistemas/frentes';
import { casasDoTipo } from '../sistemas/midias71';
import { emProducao, novaProposta } from '../sistemas/audiovisual';
import { tituloNovo } from '../sistemas/producoes';
import { art42De, escolhasDaData42 } from '../v42/arte/arte42';
import { premioGrande71, chancesDoPremio71 } from '../sistemas/producoes';
import { casosAtor71, cena71, contratoDe, dizerCena71, entrega71, porQueDoPremio71, escrito71, grudou71, opcoesDaCena71, preparos71 } from '../v71/ator71';
import { obraDoFilme71, bolsas71, casosDiretor71, diaPendente71, diaVisto71, dirige71, elencos71, estreias71, historias71, type Filme71 } from '../v71/diretor71';
import { fatos71 } from '../v71/dados/contexto71';
import { PREPAROS71 } from '../v71/dados/papeis71';
import { CENAS71 } from '../v71/dados/cenasAtor71';
import { DIAS71, HISTORIAS71, MONTAGEM71 } from '../v71/dados/filme71';
import { DIAS_HIST71, DIAS_LUGAR71 } from '../v71/dados/filmeDias71';

beforeAll(async () => { await carregarMundo(); });
const RUIM = /—|undefined|NaN|\{|\}|\[object|  |null/;
const limpo = (x: string, onde: string) => { expect(x, onde).not.toMatch(RUIM); expect(x.trim().length, onde).toBeGreaterThan(1); };
const faz = (v: Vida, oque: string, valor?: string) => { const r = executar(v, { tipo: 'perseguir', oque, valor } as unknown as Acao); const n = r.vida; if (n !== v) { for (const k of Object.keys(v)) delete (v as never)[k]; Object.assign(v, n); limpa(v); } };
function ator(anos: number, pais: string, ano: number, s: number, h = 62): Vida { const v = limpa(vidaEm(anos, pais, ano, s)), f = garantirFrente(v, 'teatro'); f.habilidade = h; f.interesse = 80; f.meses = 60; emprego(v, 'ator'); v.financas.conta = 9000; return v; }
function assinar(v: Vida, tipo: 'teatro' | 'filme' | 'serie', papel = 'protagonista') { const c = novaProposta(v, { tipo, porte: 1, papel, casa: casasDoTipo(v, tipo)[0], titulo: tituloNovo(v, tipo, 't') }); faz(v, 'aceitar_contrato', c.id); return c.id; }

/** Um ano de quem atua: responde a tudo, bem ou ao acaso; devolve o que viu. */
function anoDoAtor(v: Vida, bem: boolean, viu: string[]) {
  const r = rngDe(v.id, 'joga', v.t), alto = (ef: string) => Number(/(\d+)%/.exec(ef)?.[1] ?? 72) + (/gosta disso/.test(ef) && !/não gosta/.test(ef) ? 15 : 0);
  const x = art42De(v);
  for (const d of [...(x?.datas ?? [])]) if (!d.feito) { const o = escolhasDaData42('cena', d); agirEm(v, { o: 'arte42', acao: 'data', id: d.id, escolha: bem ? o[0].id : r.pick(o).id }); }
  if (!v.caminhos.audiovisual?.agente) faz(v, 'buscar_agente');
  for (const c of [...(v.caminhos.audiovisual?.contratos ?? [])].filter(c => c.status === 'proposta')) { limpo(escrito71(v, c).x, 'escrito'); faz(v, !bem && r.chance(0.3) ? 'recusar_contrato' : 'aceitar_contrato', c.id); }
  for (const em of [...(v.ator71?.em ?? [])]) {
    const p = preparos71(v, em); for (const y of p) { if (idade(v) >= 16) expect(y.p.id).not.toMatch(/^k_/); limpo(y.r, y.p.id); limpo(y.s, y.p.id); }
    if (!em.prep && p.length) { const y = bem ? p[0] : r.pick(p); if (agirEm(v, { o: 'ator71', acao: 'preparar', cid: em.cid, id: y.p.id }).ok) { viu.push(`prep:${y.p.id}`); limpo(v.ator71!.em.find(e => e.cid === em.cid)!.prepT!, y.p.id); } }
    for (let k = 0; k < 5; k++) {
      const e = v.ator71!.em.find(z => z.cid === em.cid), k0 = e?.cenas.find(z => z.op === undefined); if (!e || !k0) break;
      const c = cena71(k0.id)!, ops = opcoesDaCena71(v, e); limpo(dizerCena71(v, e, c.t), c.id); limpo(dizerCena71(v, e, c.x), c.id); for (const o of ops) { limpo(o.r, c.id); limpo(o.ef, c.id); }
      viu.push(`cena:${c.id}`);
      if (!agirEm(v, { o: 'ator71', acao: 'cena', cid: em.cid, op: bem ? [...ops].sort((a, b) => alto(b.ef) - alto(a.ef))[0].op : r.pick(ops).op }).ok) break;
    }
  }
  for (const c of casosAtor71(v)) { limpo(c.t, c.id); limpo(c.x, c.id); for (const o of c.ops) { limpo(o.r, c.id); limpo(o.ef, c.id); } viu.push(`caso:${c.id}`); agirEm(v, { o: 'ator71', acao: 'caso', id: c.id, op: bem ? 0 : r.pick(c.ops).op }); const f = casosAtor71(v).find(y => y.id === c.id)?.feito; if (f) limpo(f, c.id); }
}
/** Leva o filme até onde o ano deixa. */
function anoDoDiretor(v: Vida, bem: boolean, viu: string[]) {
  const r = rngDe(v.id, 'dirige', v.t), D = (x: Record<string, unknown>) => agirEm(v, { o: 'dir71', ...x });
  if (!v.dir71?.filme) { if (!D({ acao: 'comecar', tam: 'longa' }).ok) D({ acao: 'comecar', tam: 'curto' }); }
  for (let k = 0; k < 30; k++) {
    const m = v.dir71?.filme as Filme71 | undefined; if (!m || m.de > anoDe(v.t)) break;
    if (m.passo === 'roteiro') { const h = historias71(v); expect(h.length).toBeGreaterThan(0); for (const x of h) { limpo(x.r, x.h.id); limpo(x.s, x.h.id); } const x = bem ? h[0] : r.pick(h); viu.push(`hist:${x.h.id}`); expect(D({ acao: 'roteiro', id: x.h.id }).ok).toBe(true); limpo(v.dir71!.filme!.titulo, x.h.id); }
    else if (m.passo === 'dinheiro') {
      if (m.verba >= m.orc * (bem ? 0.95 : 0.65) && D({ acao: 'fechar' }).ok) continue;
      const b = bolsas71(v); let andou = false;
      for (const x of [...b].sort((p, q) => (p.b.bolso || p.b.divida ? 1 : 0) - (q.b.bolso || q.b.divida ? 1 : 0) || q.chance - p.chance)) { limpo(`${x.b.r} ${x.b.s}`, x.b.id); if (x.b.divida && bem) continue; const antes = v.dir71!.filme!.verba; if (D({ acao: 'dinheiro', id: x.b.id }).ok) { viu.push(`bolsa:${x.b.id}`); andou = true; limpo(v.dir71!.filme!.dito!, x.b.id); if (v.dir71!.filme!.verba > antes) break; } }
      if (!andou) { if (!D({ acao: 'fechar' }).ok) break; }
    } else if (m.passo === 'elenco') { const l = elencos71(v); for (const x of l) { limpo(x.r, x.tipo); limpo(x.ef, x.tipo); } const x = bem ? [...l].sort((p, q) => q.arte + q.pub - p.arte - p.pub)[0] : r.pick(l); viu.push(`elenco:${x.tipo}`); expect(D({ acao: 'elenco', tipo: x.tipo }).ok).toBe(true); }
    else if (m.passo === 'filmagem' || m.passo === 'montagem') { const c = diaPendente71(m)!, x = diaVisto71(v, m)!; limpo(x.t, c.id); limpo(x.x, c.id); for (const o of x.ops) { limpo(o.r, c.id); limpo(o.ef, c.id); } viu.push(`dia:${c.id}`); const n = (o: { ef: string; op: number }) => Number(/(\d+)%/.exec(o.ef)?.[1] ?? 78) + (/a obra ganha/.test(o.ef) ? 25 : 0); expect(D({ acao: m.passo === 'filmagem' ? 'dia' : 'montar', op: bem ? [...x.ops].sort((a, b) => n(b) - n(a))[0].op : r.pick(x.ops).op }).ok).toBe(true); limpo(v.dir71!.filme!.dito!, c.id); }
    else { const e = estreias71(v, m); const n = v.dir71!.feitos.length; expect(D({ acao: 'estrear', onde: bem ? e[0].id : r.pick(e).id }).ok).toBe(true); const f = v.dir71!.feitos[n]; limpo(f.dc, f.titulo); limpo(f.dp, f.titulo); }
  }
  for (const c of casosDiretor71(v)) { limpo(c.t, c.id); limpo(c.x, c.id); for (const o of c.ops) { limpo(o.r, c.id); limpo(o.ef, c.id); } viu.push(`caso:${c.id}`); agirEm(v, { o: 'dir71', acao: 'caso', id: c.id, op: bem ? 0 : r.pick(c.ops).op }); }
}

describe('VIDA 71 · atuar', () => {
  it('os bancos: ids únicos e cada cena com duas saídas ou mais', () => {
    for (const b of [CENAS71, DIAS71, MONTAGEM71] as unknown as { id: string; ops: readonly unknown[] }[][]) { expect(new Set(b.map(x => x.id)).size).toBe(b.length); for (const x of b) expect(x.ops.length, x.id).toBeGreaterThanOrEqual(2); }
    expect(new Set(PREPAROS71.map(p => p.id)).size).toBe(PREPAROS71.length);
  });
  it('o preparo sai da vida: vidas diferentes oferecem coisas diferentes, e só de quem existe', () => {
    const vistos = new Map<string, number>();
    for (const [nome, v] of vidas71()) {
      garantirFrente(v, 'teatro').habilidade = 55; emprego(v, 'ator'); assinar(v, 'teatro');
      const em = v.ator71!.em[0], p = preparos71(v, em, fatos71(v));
      expect(p.length, nome).toBeGreaterThanOrEqual(1);
      for (const x of p) { limpo(`${x.r} ${x.s}`, `${nome} ${x.p.id}`); vistos.set(x.p.id, (vistos.get(x.p.id) ?? 0) + 1); }
    }
    expect(vistos.size).toBeGreaterThanOrEqual(8);
  });
  it('do contrato à estreia: o papel, as cenas, a crítica e o público separados, e quem dirigiu fica', () => {
    const v = ator(28, 'BR', 1992, 5); const id = assinar(v, 'teatro'); const viu: string[] = [];
    expect(v.ator71!.em[0].cid).toBe(id);
    for (let k = 0; k < 3 && contratoDe(v, { cid: id })?.status === 'em_producao'; k++) { anoDoAtor(v, true, viu); umAno(v); }
    const f = v.ator71!.feitos.find(x => x.titulo && x.tipo === 'teatro')!;
    expect(f).toBeTruthy(); limpo(f.dc, 'crítica'); limpo(f.dp, 'público');
    expect(v.ator71!.gente.some(g => g.id === f.d && g.n >= 1)).toBe(true);
    expect(viu.some(x => x.startsWith('prep:'))).toBe(true); expect(viu.filter(x => x.startsWith('cena:')).length).toBeGreaterThanOrEqual(2);
  });
  it('três papéis iguais grudam, e o papel recusado vira de outra pessoa', () => {
    const v = ator(33, 'BR', 2010, 8); const a = (v.ator71 ??= { desde: v.t, gente: [], em: [], tipos: [], feitos: [], rec: [], casos: [], seq: 0 });
    a.tipos = [1, 2, 3].map(k => ({ tp: 'vilao' as never, a: 2006 + k })); expect(grudou71(a)).toBe('vilao');
    const c = novaProposta(v, { tipo: 'filme', porte: 2, papel: 'protagonista', casa: casasDoTipo(v, 'filme')[0], titulo: 'O teste' }); faz(v, 'recusar_contrato', c.id);
    expect(v.ator71!.rec[0]).toMatchObject({ titulo: 'O teste' }); limpo(v.ator71!.rec[0].quem, 'quem');
  });
  it('a criança do teatro faz teste de criança, quem cuida assina, e o dinheiro fica guardado até os 18', () => {
    let testes = 0, papeis = 0; const deCrianca = new Set<string>();
    for (let s = 0; s < 14; s++) {
      const v = limpa(vidaEm(8, s % 2 ? 'BR' : 'US', s % 3 ? 1986 : 2012, 60 + s)); garantirFrente(v, 'teatro').habilidade = 50;
      for (let k = 0; k < 5 && !v.morte; k++) { umAno(v); const m = v.ator71?.mirim; if (!m) continue; testes++; expect(agirEm(v, { o: 'ator71', acao: 'mirim', op: k % 2 }).ok).toBe(true); limpo(v.ator71!.mirim!.texto!, m.id); if (v.ator71!.mirim!.assina) { expect(agirEm(v, { o: 'ator71', acao: 'assinar', op: k % 2 }).ok).toBe(true); limpo(v.ator71!.mirim!.texto!, m.id); } const c = emProducao(v)[0]; if (c) { papeis++; expect(c.integral).toBe(false); expect(c.tp71).toBe('filho'); const em = v.ator71!.em[0]; const ps = preparos71(v, em); expect(ps.length).toBeGreaterThan(0); for (const p of ps) { limpo(p.s, p.p.id); limpo(p.r, p.p.id); expect(['rua', 'aula', 'roupa', 'luto_mae', 'fome']).not.toContain(p.p.id); expect(p.custo).toBe(0); } for (const y of em.cenas) { expect(['colega_afunda', 'beijo', 'nudez', 'cinema_mudo']).not.toContain(y.id); deCrianca.add(y.id); } } }
      expect(idade(v)).toBeGreaterThan(7);
    }
    expect(testes).toBeGreaterThan(8); expect(papeis).toBeGreaterThan(1);
  });
});

it('o dinheiro guardado de criança volta aos 18, uma vez só', () => {
  const v = limpa(vidaEm(16, 'BR', 1990, 71)); v.ator71 = { desde: v.t, gente: [], em: [], tipos: [], feitos: [], rec: [], casos: [], seq: 0, cofre: 700 };
  umAno(v); umAno(v); expect(idade(v)).toBeGreaterThanOrEqual(18); expect(v.ator71!.cofre).toBeUndefined(); expect(JSON.stringify(v.biografia).match(/caderneta com o seu nome/g)?.length).toBe(1);
});

describe('VIDA 71 · dirigir', () => {
  it('cada roteiro tem o seu dia, e o dia do lugar respeita o ano', () => {
    for (const h of HISTORIAS71) expect(DIAS_HIST71.filter(d => d.hist === h.id).length, h.id).toBe(1);
    const ids = [...DIAS71, ...DIAS_HIST71, ...DIAS_LUGAR71].map(d => d.id); expect(new Set(ids).size).toBe(ids.length);
  });
  const quem = (anos: number, pais: string, ano: number, s: number) => { const v = limpa(vidaEm(anos, pais, ano, s)); garantirFrente(v, 'teatro').habilidade = 55; v.financas.conta = 60_000; return v; };
  it('sem convite: dois curtas abrem o ofício, e entram na escada', () => {
    let abriu = 0;
    for (const [pais, ano] of [['BR', 1961], ['FR', 1952], ['US', 1999], ['BR', 2021]] as [string, number][]) {
      const v = quem(22, pais, ano, 90 + ano), viu: string[] = [];
      expect(agirEm(v, { o: 'dir71', acao: 'comecar', tam: 'longa' }).ok).toBe(false); expect(agirEm(v, { o: 'dir71', acao: 'oficio' }).ok).toBe(false);
      for (let k = 0; k < 8 && !dirige71(v) && !v.morte; k++) { v.financas.conta = Math.max(v.financas.conta, 40_000); anoDoDiretor(v, true, viu); if (agirEm(v, { o: 'dir71', acao: 'oficio' }).ok) break; umAno(v); }
      if (dirige71(v)) { abriu++; expect(v.obra53!.feitos.length).toBeGreaterThan(0); expect(v.dir71!.curtas.length).toBe(0); }
      expect(viu.some(x => /streaming|plataforma|site/.test(x)) && ano < 2011).toBe(false);
    }
    expect(abriu).toBeGreaterThanOrEqual(3);
  });
  it('o pedido recusado não paga, e o dinheiro do filme não é o da conta', () => {
    let nao = 0, sim = 0;
    for (let s = 0; s < 24; s++) {
      const v = quem(34, 'BR', 2008, 40); v.id += s; emprego(v, 'diretor_cinema'); v.obra53 = undefined;
      agirEm(v, { o: 'dir71', acao: 'comecar', tam: 'curto' }); agirEm(v, { o: 'dir71', acao: 'roteiro', id: historias71(v)[0].h.id });
      const b = bolsas71(v).find(x => !x.b.bolso && !x.b.divida)!, c = v.financas.conta; expect(agirEm(v, { o: 'dir71', acao: 'dinheiro', id: b.b.id }).ok).toBe(true);
      expect(v.financas.conta).toBe(c); if (v.dir71!.filme!.verba) sim++; else nao++;
    }
    expect(sim).toBeGreaterThan(2); expect(nao).toBeGreaterThan(2);
  });
  it('o filme começado antes da 71 segue do passo em que estava', () => {
    const v = quem(38, 'BR', 1978, 41); emprego(v, 'diretor_cinema');
    v.obra53 = { oc: 'diretor_cinema', perfil: 'cinema', desde: 1970, ano: 1978, degrau: 2, feitos: [], feitasNoAno: {}, etapasNoAno: 0, livro: [], projeto: { tipo: 'filme', titulo: 'Asfalto', etapa: 3, qualidade: 61, risco: 10, gasto: 0, recusas: 0, inicio: 1977, marcas: [] } };
    umAno(v); expect(v.dir71!.filme).toMatchObject({ titulo: 'Asfalto', passo: 'filmagem' }); expect(v.obra53!.projeto).toBeUndefined(); expect(diaVisto71(v, v.dir71!.filme!)).toBeTruthy();
  });
});

describe('VIDA 71 · os prêmios leem a entrega', () => {
  it('o papel bem feito vale muito mais que o feito no automático, e a tela diz por quê', () => {
    for (let s = 0; s < 6; s++) {
      const v = ator(28, 'BR', 1996, 900 + s, 62), id = assinar(v, 'filme'), em = v.ator71!.em.find(e => e.cid === id)!, nada = entrega71(v, em);
      expect(nada.n).toBeLessThan(35); expect(nada.falta.join()).toMatch(/preparo/);
      limpo(porQueDoPremio71(v, em, undefined, 1), 'não'); expect(porQueDoPremio71(v, em, undefined, 1)).toMatch(/^Não concorreu/);
      const p = preparos71(v, em).find(x => x.casa); if (p) em.prep = p.p.id;
      const antes = entrega71(v, em).n;
      const c = CENAS71.find(q => q.onde.includes('set') && q.ops.some(o => o.crit >= 0.18))!, op = c.ops.findIndex(o => o.crit >= 0.18);
      em.cenas = Array.from({ length: em.nc }, () => ({ id: c.id, op, ok: true }));
      const depois = entrega71(v, em); expect(depois.n).toBeGreaterThan(antes + 25); expect(depois.n).toBeGreaterThan(nada.n + 25);
      expect(depois.bom.length).toBeGreaterThan(0);
      for (const venceu of [true, false]) limpo(porQueDoPremio71(v, em, { nome: 'a Mostra Nacional de Cinema', venceu, categoria: 'Melhor ator', alcance: 'nacional' }, 3), 'pr');
    }
  });
  it('sem entrega não há prêmio grande; o pequeno é mais fácil; a chance só cresce com a entrega', () => {
    expect(chancesDoPremio71(50, true)).toEqual({ indica: 0, vence: 0 });
    for (let e = 0; e < 100; e += 5) for (const g of [true, false]) { const a = chancesDoPremio71(e, g), b = chancesDoPremio71(e + 5, g); expect(b.indica).toBeGreaterThanOrEqual(a.indica); expect(b.vence).toBeGreaterThanOrEqual(a.vence); expect(chancesDoPremio71(e, false).indica).toBeGreaterThanOrEqual(chancesDoPremio71(e, true).indica); }
    expect(premioGrande71({ alcance: 'local' })).toBe(false); expect(premioGrande71({ alcance: 'nacional', categoria: 'Voto popular' })).toBe(false); expect(premioGrande71({ alcance: 'nacional' })).toBe(true);
  });
  it('a tela diz o que a cena vale para a crítica, e a escolha segura não se vende como a melhor', () => {
    const v = ator(28, 'BR', 1996, 950, 62), id = assinar(v, 'teatro'), em = v.ator71!.em.find(e => e.cid === id)!; let marca = 0, nada = 0;
    for (const c of CENAS71) { em.cenas = [{ id: c.id }]; for (const o of opcoesDaCena71(v, em)) { const cr = c.ops[o.op].crit; if (cr >= 0.14) { marca++; expect(o.ef).toMatch(/pode marcar/); } if (/ninguém vai lembrar/.test(o.ef)) { nada++; expect(cr).toBeLessThanOrEqual(0.02); } } }
    expect(marca).toBeGreaterThan(20); expect(nada).toBeGreaterThan(5);
  });
  it('quem atuou criança tem, aos 16, uma porta para continuar', () => {
    let portas = 0, convites = 0;
    for (let s = 0; s < 5; s++) {
      const v = limpa(vidaEm(15, 'BR', 1996, 980 + s)); garantirFrente(v, 'teatro').habilidade = 55;
      v.ator71 = { desde: v.t - 60, gente: [], em: [], tipos: [], feitos: [{ t: v.t - 48, titulo: 'O Quintal', personagem: 'Bia', tp: 'filho', tipo: 'novela', critica: 2, publico: 2, dc: 'x', dp: 'y', d: '', c: '' }], rec: [], casos: [], seq: 1 };
      for (let k = 0; k < 4 && !v.morte; k++) { umAno(v); for (const c of casosAtor71(v)) if (c.id.startsWith('p_')) { portas++; limpo(c.x, c.id); limpo(c.t, c.id); expect(agirEm(v, { o: 'ator71', acao: 'caso', id: c.id, op: 0 }).ok).toBe(true); if (v.caminhos.audiovisual?.contratos.some(x => x.status === 'proposta')) convites++; } }
    }
    expect(portas).toBeGreaterThan(4); expect(convites).toBeGreaterThan(4);
  });
  it('a voz muda, e o menino continua com as duas ou dá um tempo; nos dois casos a porta se abre de novo aos 16', () => {
    let vozes = 0, voltas = 0;
    for (let s = 0; s < 4; s++) {
      const v = limpa(vidaEm(11, 'BR', 1996, 970 + s)); v.eu.genero = 'masculino'; garantirFrente(v, 'teatro').habilidade = 55;
      v.ator71 = { desde: v.t - 24, gente: [], em: [], tipos: [], feitos: [{ t: v.t - 12, titulo: 'O Quintal', personagem: 'Beto', tp: 'filho', tipo: 'novela', critica: 2, publico: 2, dc: 'x', dp: 'y', d: '', c: '' }], rec: [], casos: [], seq: 1 };
      for (let k = 0; k < 9 && !v.morte; k++) { umAno(v); for (const c of casosAtor71(v)) { if (c.feito) continue; const voz = c.id === 'm_voz'; if (voz) vozes++; if (c.id === 'm_bola') { expect(c.ops[0].ef).toMatch(/perde força/); expect(c.ops[1].ef).toMatch(/ganha força/); } if (c.id.startsWith('p_')) voltas++; expect(agirEm(v, { o: 'ator71', acao: 'caso', id: c.id, op: voz ? s % 2 : 0 }).ok).toBe(true); if (voz && s % 2) expect(v.ator71!.parou).toBeDefined(); } }
    }
    expect(vozes).toBeGreaterThan(1); expect(voltas).toBeGreaterThan(2);
  });
  it('o filme também: os mesmos dias, com a melhor e a pior escolha, dão filmes muito diferentes', () => {
    const v = ator(34, 'BR', 1996, 990, 62), ids = DIAS71.slice(0, 4).map(x => x.id), mt = MONTAGEM71.slice(0, 2).map(x => x.id);
    const filme = (melhor: boolean, pago: number) => { const f = (b: readonly { id: string; ops: readonly { arte: number }[] }[], id: string) => { const l = b.find(x => x.id === id)!.ops.map((o, op) => ({ op, a: o.arte })).sort((x, y) => y.a - x.a); return { id, op: l[melhor ? 0 : l.length - 1].op, ok: true }; }; return { tam: 'longa', hist: HISTORIAS71[0].id, dias: ids.map(i => f(DIAS71, i)), nd: 4, mont: mt.map(i => f(MONTAGEM71, i)), nm: 2, pago } as unknown as Filme71; };
    const bom = obraDoFilme71(v, filme(true, 1)), ruim = obraDoFilme71(v, filme(false, 0.65));
    expect(bom).toBeGreaterThan(ruim + 30); expect(chancesDoPremio71(ruim, true).indica).toBe(0); expect(chancesDoPremio71(bom, true).vence).toBeGreaterThan(0.1);
  });
});
