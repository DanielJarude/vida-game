/** VIDA 71 · o humor: as piadas saem da vida, a noite, os casos de casa, os degraus, o ano, a prisão e a conta. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto, comFilho, comParceiro } from './cenarios';
import { agirEm, embaralhar, limpa, umAno, vidas71 } from './palco71';
import type { Vida } from '../tipos';
import { esperas58 } from '../sistemas/ganchos58';
import { rngDe } from '../rng';
import { assuntos71, avaliar71, casosHumor71, dispHumor71, forca71, nivelHumor71, sala71, salasDoNivel71, semLicenca71, textoDaPiada71, vale71, viveDoHumor71, type Humor71 } from '../v71/humor71';
import { fatos71 } from '../v71/dados/contexto71';
import { PIADAS71, piada71, possiveis71 } from '../v71/dados/piadas71';
import { CASOS_H71 } from '../v71/dados/casosHumor71';
import { EVENTOS71, SALAS71 } from '../v71/dados/salas71';

const agir = (v: Vida, op: Record<string, unknown>) => agirEm(v, { o: 'humor71', ...op });
const vidas = vidas71;
const RUIM = /[{}]|undefined|null|NaN|—|\[object/;

/** Joga o ano: a melhor ordem que o caderno dá, ou ao acaso. */
function jogarAno(v: Vida, bem: boolean, r = rngDe(v.id, 'teste', v.t)): number[] {
  const notas: number[] = [];
  const casa = () => {
    for (const c of casosHumor71(v)) if (!c.feito) { const pode = c.ops.filter(o => dispHumor71(v, { o: 'humor71', acao: 'caso', id: c.id, op: o.op }).grau === 'permitido'); if (pode.length) expect(agir(v, { acao: 'caso', id: c.id, op: bem ? pode[0].op : r.pick(pode).op }).ok).toBe(true); }
    while (v.humor71!.livres > 0) {
      const a = assuntos71(v), cortar = v.humor71!.caderno.filter(c => c.v > 0 && c.lap < 21 && vale71(fatos71(v), c)).sort((x, y) => forca71(y) - forca71(x));
      if (cortar.length && (bem ? forca71(cortar[0]) < 90 && v.humor71!.livres === 1 : r.chance(0.4))) agir(v, { acao: 'cortar', k: bem ? cortar[0].k : r.pick(cortar).k });
      else if (a.length) { const ks = a.flatMap(x => x.ks); agir(v, { acao: 'escrever', k: bem ? [...ks].sort((x, y) => piada71(y)!.f + (piada71(y)!.pede ? 25 : 0) - piada71(x)!.f - (piada71(x)!.pede ? 25 : 0))[0] : r.pick(ks) }); }
      else break;
    }
  };
  for (let d = 0; d < v.humor71!.datas.length; d++) {
    const h = v.humor71!, f = fatos71(v), s = sala71(h.datas[d].s), ks = h.caderno.filter(c => vale71(f, c));
    if (ks.length < s.quer) break;
    const pts = (c: Humor71['caderno'][0]) => { const p = piada71(c.k)!; return forca71(c) + (s.tema[p.tema] ?? 0) + (p.longa ? s.longa : 0) + (p.ousa ? s.ousa : 0) - (c.v >= 4 ? (c.v - 3) * 4 : 0) - (p.pede ? 40 : 0) - (p.s === 'turne' && !s.fora ? 12 : 0); };
    let ids: string[];
    if (bem) {
      ids = []; const ord = [...ks].sort((a, b) => pts(b) - pts(a)), abre = ord.find(c => !piada71(c.k)!.longa) ?? ord[0]; ids.push(abre.k);
      while (ids.length < s.quer) { const u = piada71(ids[ids.length - 1])!.tema, rs = ord.filter(c => !ids.includes(c.k)); ids.push((rs.find(c => piada71(c.k)!.tema !== u) ?? rs[0]).k); }
      const volta = ks.find(c => { const p = piada71(c.k)!; return p.pede && p.pede.every(x => ks.some(k => k.k.split('@')[0] === x)); });
      if (volta) { const [a, b] = piada71(volta.k)!.pede!, achar = (x: string) => ks.find(k => k.k.split('@')[0] === x)!.k, meio = ids.filter(k => k !== achar(a) && k !== achar(b) && k !== volta.k).slice(0, s.quer - 3); ids = [...meio, achar(a), achar(b), volta.k]; }
    } else ids = embaralhar(r, ks.map(c => c.k)).slice(0, s.quer);
    expect(agir(v, { acao: 'subir', d, ids }).ok).toBe(true);
    for (let n = 0; v.humor71!.show && n < 40; n++) {
      const sh = v.humor71!.show!;
      if (sh.vaia) agir(v, { acao: 'vaia', op: bem ? 0 : r.int(0, 1) });
      else if (sh.ev) agir(v, { acao: 'evento', op: bem ? 0 : r.int(0, 1) });
      else if (sh.i < sh.ids.length) agir(v, { acao: 'contar' });
      else agir(v, { acao: 'fechar' });
    }
    expect(v.humor71!.show).toBeUndefined();
    notas.push(v.humor71!.ultimo!.nota);
  }
  casa();
  return notas;
}

describe('as piadas saem da vida', () => {
  it('têm ids únicos, temas e salas em toda época', () => {
    expect(new Set(PIADAS71.map(p => p.id)).size).toBe(PIADAS71.length); expect(PIADAS71.length).toBeGreaterThan(110);
    const f = fatos71(adulto(30, { semente: 3 }));
    for (const ano of [1900, 1935, 1960, 1990, 2026]) for (const n of [0, 1, 2, 3]) expect(salasDoNivel71({ ...f, ano }, n).length, `${ano} ${n}`).toBeGreaterThan(0);
    expect(SALAS71.length).toBeGreaterThan(15); expect(CASOS_H71.length).toBeGreaterThan(20); expect(EVENTOS71.length).toBeGreaterThan(10);
  });
  it('dez vidas têm repertórios diferentes, sem fato inventado nem marcador sobrando', () => {
    const conj = vidas().map(([n, v]) => {
      const f = fatos71(v), ks = possiveis71(f);
      expect(ks.length, n).toBeGreaterThanOrEqual(12);
      for (const k of ks) { const id = k.split('@')[1], t = textoDaPiada71(f, { k, i: (id ? Math.max(0, Math.floor((v.t - v.pessoas[id].tNasc) / 12)) : 0), lap: 0, v: 0 }); expect(t, `${n} ${k}`).not.toMatch(RUIM); expect(t.length).toBeGreaterThan(20); if (id) expect(v.pessoas[id].vivo, k).toBe(true); }
      return new Set(ks.map(k => k.split('@')[0]));
    });
    let soma = 0, pares = 0;
    for (let a = 0; a < conj.length; a++) for (let b = a + 1; b < conj.length; b++) { const c = [...conj[a]].filter(x => conj[b].has(x)).length; soma += c / Math.min(conj[a].size, conj[b].size); pares++; }
    console.log('repertório em comum entre vidas:', (soma / pares).toFixed(2), conj.map(c => c.size).join(' '));
    expect(soma / pares).toBeLessThan(0.8);
    const tem = (n: string, s: string) => possiveis71(fatos71(vidas().find(x => x[0] === n)![1])).some(k => piada71(k)!.s === s);
    expect(tem('sozinho sem pais', 'mae')).toBe(false); expect(tem('sozinho sem pais', 'filho')).toBe(false); expect(tem('casal sem filhos', 'par')).toBe(true); expect(tem('com cachorro', 'bicho')).toBe(true); expect(tem('avó com neto', 'neto')).toBe(true); expect(tem('jovem com os pais', 'par')).toBe(false);
  }, 400000);
  it('quem morreu some do caderno', () => {
    const v = vidas()[3][1]; agir(v, { acao: 'comecar' }); const h = v.humor71!, c = h.caderno.find(x => x.k.includes('@'))!;
    v.pessoas[c.k.split('@')[1]].vivo = false; expect(vale71(fatos71(v), c)).toBe(false);
  });
});

describe('a noite', () => {
  it('é pequena, tem porta de idade e o ano só oferece duas', () => {
    const j = limpa(adulto(17, { semente: 2 })); expect(dispHumor71(j, { o: 'humor71', acao: 'comecar' }).grau).toBe('requisito');
    const v = vidas()[2][1]; expect(agir(v, { acao: 'comecar' }).ok).toBe(true); expect(v.humor71!.datas.length).toBe(2); expect(v.humor71!.caderno.length).toBe(8);
    expect(nivelHumor71(v.humor71!)).toBe(0); expect(agir(v, { acao: 'viver' }).ok).toBe(false);
    const quer = sala71(v.humor71!.datas[0].s).quer, ids = v.humor71!.caderno.slice(0, quer).map(c => c.k);
    expect(agir(v, { acao: 'subir', d: 0, ids: [ids[0], ids[0], ids[0]].slice(0, quer) }).ok).toBe(false);
    expect(agir(v, { acao: 'subir', d: 0, ids }).ok).toBe(true); expect(esperas58(v).some(e => e.id.startsWith('humor71'))).toBe(true);
    const a = avaliar71(v, v.humor71!, v.humor71!.show!); expect(avaliar71(v, v.humor71!, v.humor71!.show!)).toEqual(a);
  });
  it('citar sem licença esfria o laço; com licença, não', () => {
    const v = vidas()[2][1]; agir(v, { acao: 'comecar' }); const h = v.humor71!, id = Object.keys(v.vinculos).find(x => possiveis71(fatos71(v)).some(k => piada71(k)!.cita && k.endsWith(x)))!, k = possiveis71(fatos71(v)).find(x => piada71(x)!.cita && x.endsWith(id))!;
    if (!h.caderno.some(c => c.k === k)) h.caderno.push({ k, i: 30, lap: 0, v: 0 });
    v.vinculos[id].proximidade = 70; v.vinculos[id].tensao = 0; const quer = sala71(h.datas[0].s).quer, ids = [k, ...h.caderno.filter(c => c.k !== k && !c.k.endsWith(id)).map(c => c.k)].slice(0, quer);
    const antes = v.vinculos[id].proximidade; agir(v, { acao: 'subir', d: 0, ids }); agir(v, { acao: 'contar' }); expect(v.vinculos[id].proximidade).toBeLessThan(antes);
    const w = vidas()[2][1]; agir(w, { acao: 'comecar' }); if (!w.humor71!.caderno.some(c => c.k === k)) w.humor71!.caderno.push({ k, i: 30, lap: 0, v: 0 }); w.vinculos[id].proximidade = 70;
    expect(semLicenca71(w).some(p => p.id === id)).toBe(true); expect(agir(w, { acao: 'licenca', quem: id }).ok).toBe(true); expect(w.humor71!.lic).toContain(id);
  });
});

describe('fora do palco', () => {
  it('os casos dizem o efeito, usam gente da vida e mudam de vida para vida', () => {
    const vistos = new Map<string, Set<string>>();
    for (const [n, v] of vidas()) { agir(v, { acao: 'comecar' }); const s = new Set<string>(); vistos.set(n, s);
      for (let a = 0; a < 9; a++) { for (const c of casosHumor71(v)) { s.add(c.id); for (const t of [c.t, c.sobre, c.x, ...c.ops.flatMap(o => [o.r, o.ef])]) expect(t, `${n} ${c.id}`).not.toMatch(RUIM); expect(c.ops.length).toBeGreaterThanOrEqual(2); if (c.p) expect(c.p.vivo).toBe(true); } jogarAno(v, true); if (v.morte) break; umAno(v); if (!v.humor71 || v.morte) break; } }
    const todos = new Set([...vistos.values()].flatMap(s => [...s])); console.log('casos vistos:', todos.size, [...vistos].map(([n, s]) => `${n}: ${[...s].join(',')}`).join('\n'));
    expect(todos.size).toBeGreaterThanOrEqual(15); expect(vistos.get('sozinho sem pais')!.has('maequer')).toBe(false); expect(vistos.get('sozinho sem pais')!.has('repete')).toBe(false);
  }, 400000);
  it('quem deixa o emprego no meio do ano não fica com o caso do trabalho aberto', () => {
    const v = vidas()[7][1]; agir(v, { acao: 'comecar' }); v.humor71!.casos = [{ id: 'patrao' }];
    expect(casosHumor71(v).map(c => c.id)).toEqual(['patrao']); v.trabalho.atual = undefined as never; expect(casosHumor71(v)).toEqual([]);
  }, 400000);
  it('uma vida longa não repete o mesmo caso antes do prazo', () => {
    const v = vidas()[3][1]; agir(v, { acao: 'comecar' }); const quando: Record<string, number> = {};
    for (let a = 0; a < 22 && v.humor71 && !v.morte; a++) { for (const c of v.humor71.casos) { const e = CASOS_H71.find(x => x.id === c.id)!; if (quando[c.id] !== undefined) { expect(e.unica, c.id).toBeFalsy(); expect(a - quando[c.id], c.id).toBeGreaterThanOrEqual(Math.min(6, e.espera ?? 6)); } quando[c.id] = a; } jogarAno(v, true); umAno(v); }
    expect(Object.keys(quando).length).toBeGreaterThan(8);
  }, 400000);
});

describe('o ano e o ofício', () => {
  it('a prisão suspende, o ano resolve, parar encerra', () => {
    const v = vidas()[2][1]; agir(v, { acao: 'comecar' }); v.humor71!.rep = 40; v.humor71!.noites = [0, 1].map(() => ({ t: v.t, s: 'porao', nota: 60 }));
    expect(agir(v, { acao: 'viver' }).ok).toBe(true); expect(viveDoHumor71(v)).toBe(true); expect(v.trabalho.atual!.ocupacaoId).toBe('humorista');
    umAno(v); expect(v.humor71!.ano).toMatch(/noites do ano passado/); expect(v.humor71!.datas.length).toBe(2);
    v.humor71!.show = { d: 0, ids: v.humor71!.caderno.slice(0, 3).map(c => c.k), i: 0, temp: 40, res: [] }; umAno(v); expect(v.morte).toBeFalsy(); expect(v.humor71!.show).toBeUndefined();
    expect(agir(v, { acao: 'parar' }).ok).toBe(true); expect(v.humor71).toBeUndefined();
  }, 400000);
});

describe('a conta', () => {
  it('quem lê a sala vai muito melhor do que quem sorteia', () => {
    const rodar = (bem: boolean) => { const todas: number[] = [], niveis: number[] = []; let grav = 0;
      for (let s = 0; s < 42; s++) { const v = limpa(adulto(26, { semente: 300 + s })); if (s % 2) comParceiro(v, { idade: 27, estagio: 'morando_junto', anos: 3 }); if (s % 3 === 0) comFilho(v, 6, { casa: true }); agir(v, { acao: 'comecar' });
        for (let a = 0; a < 14 && v.humor71 && !v.morte; a++) { todas.push(...jogarAno(v, bem)); if (a < 13) { umAno(v); } }
        if (v.humor71) { niveis.push(nivelHumor71(v.humor71)); grav += v.humor71.gravou.filter(g => g.nota >= 62).length; } }
      const m = todas.reduce((a, b) => a + b, 0) / todas.length; return { m, boas: (todas.filter(n => n >= 70).length / todas.length).toFixed(2), niveis, grav }; };
    const a = rodar(true), b = rodar(false); console.log('jogando bem', a, 'ao acaso', b);
    expect(a.m).toBeGreaterThan(b.m + 8); expect(a.niveis.filter(n => n >= 3).length).toBeGreaterThan(b.niveis.filter(n => n >= 3).length + 2); expect(a.grav).toBeGreaterThan(b.grav);
  }, 900000);
});
