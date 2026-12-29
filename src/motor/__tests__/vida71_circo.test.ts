/** VIDA 71 · o circo: a porta, as praças do país e da época, o acampamento, o trapézio, a caixa, a queda, o ano e a conta. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto } from './cenarios';
import { agirEm, limpa, umAno, vidaEm, vidas71 } from './palco71';
import type { Vida } from '../tipos';
import { idade } from '../nucleo';
import { municipio } from '../dados/lugares';
import { esperas58 } from '../sistemas/ganchos58';
import { circoNaCidade71, portaCirco71 } from '../sistemas/portas71';
import { rngDe } from '../rng';
import { fatos71 } from '../v71/dados/contexto71';
import { casosCirco71, chanceDeVerem71, circoDe71, dispCirco71, dizerC71, exige71, FIGURAS71, GESTOS71, riscoFigura71, segredoDe71, terrenoCirco71, type Circo71, type OpCirco71 } from '../v71/circo71';
import { CASOS_CIRCO71, PRACAS71 } from '../v71/dados/pracas71';

const agir = (v: Vida, op: Record<string, unknown>) => agirEm(v, { o: 'circo71', ...op });
const pode = (v: Vida, op: Record<string, unknown>) => dispCirco71(v, { o: 'circo71', ...op } as OpCirco71).grau === 'permitido';
const RUIM = /[{}]|undefined|null|NaN|—|\[object/;
/** Entra no circo no primeiro ano em que ele passa pela cidade. */
function entrar(v: Vida): boolean { for (let a = 0; a < 25 && !v.morte; a++) { if (pode(v, { acao: 'entrar' })) return agir(v, { acao: 'entrar' }).ok; umAno(v); } return false; }

/** Uma praça do começo ao fim: jogando bem (escolhe o número, treina, lê o risco e os olhos) ou ao acaso. */
function praca(v: Vida, bem: boolean, r = rngDe(v.id, 'joga', v.t), qual?: 'rede' | 'semrede' | 'caixa'): Circo71['ultimo'] {
  const C = () => v.circo71!;
  expect(agir(v, { acao: 'ir', op: bem ? 0 : r.int(0, C().rota[C().vez].length - 1) }).ok).toBe(true);
  const ter = terrenoCirco71(v, C())!; for (const x of [ter.t, ter.x, ...ter.ops.flatMap(o => [o.r, o.ef])]) expect(x, C().praca!.id).not.toMatch(RUIM);
  expect(agir(v, { acao: 'terreno', op: bem ? 0 : r.int(0, 1) }).ok).toBe(true);
  for (const c of casosCirco71(v, C())) { for (const x of [c.t, c.sobre, c.x, ...c.ops.flatMap(o => [o.r, o.ef])]) expect(x, c.id).not.toMatch(RUIM); const ops = c.ops.filter(o => pode(v, { acao: 'caso', id: c.id, op: o.op })); if (ops.length) agir(v, { acao: 'caso', id: c.id, op: bem ? ops[ops.length - 1].op : r.pick(ops).op }); }
  const num = qual ?? (bem ? (pode(v, { acao: 'numero', qual: 'rede' }) && C().c.t >= C().c.m - 4 ? 'rede' : 'caixa') : r.pick((['rede', 'semrede', 'caixa'] as const).filter(q => pode(v, { acao: 'numero', qual: q }))));
  for (let k = 0; C().dias > 0 && k < 9; k++) {
    const ops = ['treinarT', 'treinarM', 'costurar', 'desfilar', 'jantar'].filter(a => pode(v, { acao: a }));
    const quer = C().lona < 45 && pode(v, { acao: 'costurar' }) ? 'costurar' : num === 'caixa' ? 'treinarM' : 'treinarT';
    expect(agir(v, { acao: bem && ops.includes(quer) ? quer : r.pick(ops) }).ok).toBe(true);
  }
  expect(agir(v, { acao: 'numero', qual: num }).ok).toBe(true);
  for (let k = 0; v.circo71!.fase === 'show' && k < 40; k++) {
    const h = C(), t = h.trap, m = h.mag;
    if (t?.fim || m?.fim) { expect(agir(v, { acao: 'contar' }).ok).toBe(true); break; }
    if (t) {
      const fs = FIGURAS71.filter(f => pode(v, { acao: 'voar', id: f.id }));
      if (!fs.length) { agir(v, { acao: 'descer' }); continue; }
      if (bem) {
        if (t.apl >= exige71(h) && pode(v, { acao: 'descer' })) { agir(v, { acao: 'descer' }); continue; }
        const ganho = (f: (typeof FIGURAS71)[number]) => { const rep = t.seq.filter(x => x === f.id).length, a = f.apl / (1 + rep * 0.8), p = riscoFigura71(v, h, f, t) / 100; return a * (1 - p) - p * (t.apl * 0.4 + 40); };
        const alvo = [...fs].filter(f => f.risco).sort((a, b) => ganho(b) - ganho(a))[0];
        const pega = fs.find(f => f.id === 'balanco');
        agir(v, { acao: 'voar', id: pega && t.bal < 3 && t.seq.length < 3 ? 'balanco' : alvo && ganho(alvo) > 0 ? alvo.id : pega ? 'balanco' : fs[0].id });
        if (h.trap && t.seq.length > 12) agir(v, { acao: 'descer' });
      } else if (r.chance(0.12) && pode(v, { acao: 'descer' })) agir(v, { acao: 'descer' }); else agir(v, { acao: 'voar', id: r.pick(fs).id });
    } else if (m) {
      const z = segredoDe71(m);
      if (bem) { if (chanceDeVerem71(h, m.olhos[z.p]) > 21 && m.resta > 0) { const g = GESTOS71.filter(x => x.p !== z.p).sort((a, b) => (b.k - (m.usos[b.id] ?? 0) * 2) - (a.k - (m.usos[a.id] ?? 0) * 2))[0]; agir(v, { acao: 'gesto', id: g.id }); } else agir(v, { acao: 'segredo' }); }
      else if (m.resta > 0 && r.chance(0.5)) agir(v, { acao: 'gesto', id: r.pick(GESTOS71).id }); else agir(v, { acao: 'segredo' });
    }
    expect(C().dito ?? '').not.toMatch(RUIM);
  }
  expect(C().fase).toBe('depois'); return C().ultimo;
}

describe('a porta', () => {
  it('o circo não passa todo ano, e a idade conta', () => {
    const v = limpa(adulto(25, { semente: 3 })); let n = 0; for (let t = 0; t < 60; t++) n += +circoNaCidade71({ ...v, t: v.t + t * 12 } as Vida); expect(n).toBeGreaterThan(10); expect(n).toBeLessThan(36);
    const j = limpa(adulto(17, { semente: 4 })); expect(portaCirco71(j)).toBe(false); expect(pode(j, { acao: 'entrar' })).toBe(false);
    expect(entrar(v)).toBe(true); expect(v.trabalho.atual!.ocupacaoId).toBe('circo_aprendiz'); expect(v.trabalho.atual!.empregador).toMatch(/^Circo Irmãos/); expect(agir(v, { acao: 'entrar' }).ok).toBe(false);
    expect(v.circo71!.rota.length).toBe(2);
  });
});
describe('nada genérico', () => {
  it('toda praça e todo caso fecham o texto, e só cabem onde fazem sentido', () => {
    const vistos: string[] = [];
    for (const [n, v] of vidas71()) {
      if (idade(v) > 55) continue; if (!entrar(v)) continue;
      const h = v.circo71!, f = fatos71(v), c = { f, conf: h.c, idP: 62, anos: 2, treT: 1, dono: false, ferida: false, semT: false, idT: 40, idM: 66, lona: 50, pais: 'BR' }, s: string[] = [];
      for (const x of CASOS_CIRCO71) { const q = x.p?.(c).find(p => p?.vivo); if ((x.quando && !x.quando(c)) || (x.p && !q)) continue; s.push(x.id); for (const t of [x.t, x.sobre, x.x, ...x.ops.flatMap(o => [o.r, o.t, o.t2 ?? ''])]) expect(dizerC71(v, h, t, q), n + x.id).not.toMatch(RUIM); }
      if (n === 'sozinho sem pais') { expect(s).not.toContain('saudade'); expect(s).not.toContain('filhoferias'); }
      if (n === 'casal sem filhos') { expect(s).toContain('saudade'); expect(s).not.toContain('filhoferias'); }
      if (n === 'família grande') expect(s).toContain('filhoferias');
      vistos.push(s.join());
    }
    expect(new Set(vistos).size).toBeGreaterThanOrEqual(4);
  }, 400000);
  it('as praças mudam com o país e a década, sempre em cidades de verdade', () => {
    const vidas: [string, Vida][] = ([['BR', 2020], ['BR', 1932], ['FR', 1935], ['NO', 1975], ['EG', 1990], ['JP', 2015], ['AR', 1950], ['US', 1912], ['NG', 2005], ['PT', 1965]] as [string, number][]).map(([pais, a], k) => [pais + a, vidaEm(24, pais, a, 60 + k)]);
    const conj = vidas.map(([n, v]) => {
      const s = new Set<string>(); if (!entrar(v)) return [n, s] as const;
      const pais = municipio(v.moradia.municipioId).pais;
      for (let a = 0; a < 5 && v.circo71 && !v.morte; a++) { for (const p of v.circo71.rota.flat()) { s.add(p.id); expect(municipio(p.mun).pais, n).toBe(pais); } if (a < 4) { umAno(v); if (v.circo71) { v.circo71.caixa = 3000; v.circo71.lona = 70; } } }
      if (s.has('trem')) expect(n).toMatch(/19/); if (n === 'NO1975') expect(s.has('poeira')).toBe(false); if (n === 'EG1990') expect(s.has('neve')).toBe(false); if (n.slice(2, 4) === '20') expect(s.has('semluz')).toBe(false);
      return [n, s] as const;
    }).filter(x => x[1].size);
    console.log(conj.map(([n, s]) => `${n}: ${[...s].join(',')}`).join('\n')); expect(conj.length).toBeGreaterThanOrEqual(8); expect(new Set(conj.map(x => [...x[1]].sort().join())).size).toBe(conj.length);
  }, 400000);
  it.each([77, 78, 81])('em dezoito anos, no máximo um caso em seis se repete (%i)', semente => {
    const v = limpa(adulto(20, { semente })); expect(entrar(v)).toBe(true); let sem = 0, foi = 0; const idas: string[] = []; const caso: Record<string, number> = {}, pr: Record<string, number> = {}; let n = 0, anos = 0;
    for (let a = 0; a < 18 && v.circo71 && !v.morte; a++) { anos++;
      for (const p of v.circo71.rota.flat()) { const e = PRACAS71.find(x => x.id === p.id)!; if (pr[p.id] !== undefined) { expect(e.unica, p.id).toBeFalsy(); expect(a - pr[p.id], p.id).toBeGreaterThanOrEqual(e.espera ?? 5); } pr[p.id] = a; }
      while (v.circo71?.fase === 'rota') { praca(v, true); foi++; idas.push(v.circo71!.praca!.id); if (!v.circo71!.casos.length) sem++; for (const c of v.circo71!.casos) { const e = CASOS_CIRCO71.find(x => x.id === c.id)!; if (caso[c.id] !== undefined) { expect(e.volta, c.id).toBeTruthy(); expect(a - caso[c.id], c.id).toBeGreaterThanOrEqual(e.volta!); } caso[c.id] = a; n++; } agir(v, { acao: 'seguir' }); }
      umAno(v); if (v.circo71) v.circo71.caixa = Math.max(v.circo71.caixa, 2000); }
    console.log('anos', anos, 'casos', n, 'distintos', Object.keys(caso).length, 'sem caso', sem, 'praças jogadas', foi, 'distintas', new Set(idas).size); expect((n - Object.keys(caso).length) / Math.max(1, n)).toBeLessThanOrEqual(1 / 6); expect(Object.keys(caso).length).toBeGreaterThan(8); expect(Object.keys(pr).length).toBeGreaterThanOrEqual(18);
  }, 400000);
});
describe('a queda, o ano e a saída', () => {
  it('sem rede machuca e pode acabar com o trapézio, nunca com a vida', () => {
    let quedas = 0, fim = 0;
    for (let s = 0; s < 40; s++) { const v = limpa(adulto(28, { semente: 900 + s })); if (!entrar(v)) continue; const u = praca(v, false, rngDe(s, 'q'), 'semrede')!; expect(v.morte).toBeFalsy(); if (!u.caiu) continue; quedas++; expect(v.corpo.condicoes.some(c => c.id === 'lesao')).toBe(true); agir(v, { acao: 'seguir' }); agir(v, { acao: 'ir', op: 0 }); agir(v, { acao: 'terreno', op: 0 }); while (v.circo71!.dias > 0) agir(v, { acao: 'treinarM' }); expect(pode(v, { acao: 'numero', qual: 'rede' })).toBe(false); expect(pode(v, { acao: 'numero', qual: 'caixa' })).toBe(true); if (u.fimDoTrapezio) { fim++; expect(v.circo71!.semTrapezio).toBeDefined(); } }
    console.log('quedas sem rede', quedas, 'fim do trapézio', fim); expect(quedas).toBeGreaterThan(8); expect(fim).toBeGreaterThan(0); expect(fim).toBeLessThan(quedas);
  }, 400000);
  it('número aberto espera; o ano resolve; prisão suspende; sair encerra', () => {
    const v = limpa(adulto(24, { semente: 12 })); entrar(v); agir(v, { acao: 'ir', op: 0 }); expect(esperas58(v).some(e => e.id.startsWith('circo71'))).toBe(true);
    umAno(v); expect(v.circo71!.ano).toMatch(/sem você/); expect(v.circo71!.fase).toBe('rota');
    v.justica = { ...(v.justica ?? {}), prisao: { tInicio: v.t, tFim: v.t + 60, municipioId: v.moradia.municipioId } } as never; expect(portaCirco71(v)).toBe(false); expect(pode(v, { acao: 'ir', op: 0 })).toBe(false); delete (v.justica as { prisao?: unknown }).prisao;
    expect(agir(v, { acao: 'sair' }).ok).toBe(true); expect(v.circo71).toBeUndefined(); expect(circoDe71(v)).toBeUndefined(); expect(v.trabalho.atual).toBeFalsy();
  });
  it('caixa no fundo fecha o circo, sem dívida para a pessoa; o dono recebe o que sobra', () => {
    // Duas vidas iguais, uma com o circo falido: o que muda entre elas é só o circo (aluguel, cartão e o resto do ano são os mesmos nas duas).
    const par = [false, true].map(fali => { const v = limpa(adulto(24, { semente: 13 })); entrar(v); v.financas.conta = 80000; if (fali) v.circo71!.caixa = -20000; umAno(v); return v; }), dividas = par.map(v => (v.financas.dividas ?? []).filter(x => !/apostas/.test(x.descricao) /* o vício é do sorteio do ano, que se separa quando o circo fecha */).map(x => `${x.tipo}: ${x.descricao}`)), fim = par.map(v => v.biografia.filter(e => /^O Circo .* fechou\./.test(e.texto)).length);
    expect(par[0].circo71).toBeTruthy(); expect(par[1].circo71).toBeUndefined(); expect(dividas[1]).toEqual(dividas[0]); expect(fim).toEqual([0, 1]);
    const w = limpa(adulto(27, { semente: 14 })); entrar(w); w.financas.conta = 900000; const h = w.circo71!; h.desde -= 60; h.feitos = [1, 2, 3, 4, 5].map(k => ({ t: w.t - k * 6, mun: w.moradia.municipioId, ok: true, num: 'mag' as const }));
    expect(agir(w, { acao: 'dono' }).ok).toBe(false); expect(agir(w, { acao: 'artista' }).ok).toBe(true); const antes = w.financas.conta; w.circo71!.c = { t: 70, p: 70, m: 70 }; expect(agir(w, { acao: 'dono' }).ok).toBe(true); expect(w.financas.conta).toBeLessThan(antes); expect(w.trabalho.atual!.ocupacaoId).toBe('circo_dono');
    w.circo71!.caixa = 20000; umAno(w); expect(w.circo71!.ano).toMatch(/para você depois das contas/);
  });
});
describe('a conta', () => {
  it('quem lê o risco e os olhos vai muito melhor do que quem sorteia', () => {
    const rodar = (bem: boolean, num?: 'rede' | 'caixa') => { let ok = 0, n = 0, fechou = 0; const cx: number[] = [];
      for (let s = 0; s < 20; s++) { const v = limpa(adulto(24, { semente: 200 + s })); if (!entrar(v)) continue; const r = rngDe('conta', s);
        for (let a = 0; a < 3 && v.circo71 && !v.morte; a++) { while (v.circo71?.fase === 'rota') { const u = praca(v, bem, r, num && pode2(v, num) ? num : undefined)!; n++; ok += +u.ok; agir(v, { acao: 'seguir' }); } cx.push(v.circo71!.caixa); umAno(v); }
        if (!v.circo71) fechou++; }
      return { bons: `${ok}/${n}`, p: ok / n, fechou, caixa: Math.round(cx.reduce((a, b) => a + b, 0) / cx.length) }; };
    const T = rodar(true, 'rede'), M = rodar(true, 'caixa'), A = rodar(false); console.log('trapézio bem', T, 'caixa bem', M, 'ao acaso', A);
    expect(T.p).toBeGreaterThan(0.6); expect(T.p).toBeLessThan(0.8); expect(M.p).toBeGreaterThan(0.5); expect(A.p).toBeLessThan(0.25);
  }, 600000);
});
function pode2(v: Vida, n: 'rede' | 'caixa'): boolean { return n === 'caixa' || (!v.circo71!.semTrapezio && !v.circo71!.ferida); }
