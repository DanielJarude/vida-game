/** VIDA 71 · o restaurante: as cozinhas, a noite do dono e do empregado, o guia, a equipe, o ano e a conta. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto } from './cenarios';
import { agirEm, embaralhar, emprego, limpa, umAno, vidas71 } from './palco71';
import type { Empresa, Vida } from '../tipos';
import { fatos71 } from '../v71/dados/contexto71';
import { garantirSetor } from '../sistemas/setores';
import { casaDoChef71 } from '../sistemas/portas71';
import { esperas58 } from '../sistemas/ganchos58';
import { rngDe } from '../rng';
import { casosChef71, chefDe71, ctx71, dispChef71, dizer71c, eventoChef71, justo71, nomePrato71, notaPrato71, pratoDoGuia71, provou71, sabe71, temGuia71, turno71, type Quem71 } from '../v71/chef71';
import { COZINHAS71, cozinha71, cozinhaDoPais71 } from '../v71/dados/cozinhas71';
import { CASOS_CHEF71, EVENTOS_CHEF71, TIPOS_NOITE71 } from '../v71/dados/noitesChef71';

const agir = (v: Vida, op: Record<string, unknown>) => agirEm(v, { o: 'chef71', ...op });
const RUIM = /[{}]|undefined|null|NaN|—|\[object/;
export const comRestaurante = (v: Vida, culinaria = 'brasileira'): Empresa => {
  const e = { id: 'emp-teste', tipo: 'restaurante', nome: 'Quintal', municipioId: v.moradia.municipioId, tInicio: v.t - 36, papel: 'dono', parte: 1, investido: 200000, caixa: 60000, ativos: 200000, unidades: 1, qualidade: 60, reputacao: 50, equipe: 8, preco: 'medio', gestao: { quem: 'voce' }, distribuir: false, anosNoVermelho: 0, estado: 'operando' } as unknown as Empresa;
  (v.financas.empresas ??= []).push(e); garantirSetor(v, e); e.setor!.restaurante!.culinaria = culinaria; return e;
};
const chefe = (v: Vida) => { emprego(v, 'chef'); limpa(v); expect(agir(v, { acao: 'comecar' }).ok).toBe(true); return v; };

/** A noite: jogando bem (posto certo, quem tem fôlego, a mesa com menos paciência primeiro, salão no aperto) ou ao acaso. */
function noite(v: Vida, d: number, bem: boolean, r = rngDe(v.id, 'noite', v.t, d)): void {
  const z = cozinha71(v.chef71!.coz);
  expect(agir(v, { acao: 'abrir', d }).ok).toBe(true);
  for (let k = 0; v.chef71!.noite && k < 60; k++) {
    const h = v.chef71!, n = h.noite!;
    if (n.ev) { const e = eventoChef71(v)!; for (const x of [e.t, e.x, ...e.ops.flatMap(o => [o.r, o.ef])]) expect(x, n.ev).not.toMatch(RUIM); agir(v, { acao: 'evento', op: bem ? (n.ev === 'critico' ? 0 : n.ev === 'luz' || n.ev === 'acabou' ? 1 : 0) : r.int(0, e.ops.length - 1) }); continue; }
    const faz: Partial<Record<Quem71, number>> = {}, esp = n.mesas.filter(m => !m.come && z.bases[h.pratos[m.p].b].posto !== n.para).sort((a, b) => a.pac - (a.esp ? 1.5 : 0) - b.pac + (b.esp ? 1.5 : 0));
    if (bem) {
      const livres = new Set(turno71(n));
      for (const m of esp) { const posto = z.bases[h.pratos[m.p].b].posto, q = [...livres].filter(x => sabe71(v, h, x).includes(posto) && (n.e[x] >= (m.esp ? 40 : 44) || m.pac === 1)).sort((a, b) => sabe71(v, h, a).length - sabe71(v, h, b).length || n.e[b] - n.e[a])[0]; if (q) { faz[q] = m.m; livres.delete(q); } }
      const aperto = esp.filter(m => m.pac === 1 && !Object.values(faz).includes(m.m)).length;
      if (aperto >= 1 && (faz.v === undefined || n.mesas.find(m => m.m === faz.v)!.pac > 1)) faz.v = 0;
    } else { const ms = embaralhar(r, esp.map(m => m.m)); for (const q of turno71(n)) if (r.chance(0.75) && ms.length) faz[q] = ms.pop()!; }
    expect(agir(v, { acao: 'mandar', faz }).ok).toBe(true);
  }
  expect(v.chef71!.noite).toBeUndefined();
}
const montar = (v: Vida, bem: boolean, r = rngDe(v.id, 'cardapio')) => {
  const z = cozinha71(v.chef71!.coz);
  for (const i of [0, 1, 2]) { const b = v.chef71!.pratos[i].b, todos = z.juntos.flatMap((_, j) => z.toques.map((__, t) => ({ b, j, t, preco: 0 }))), p = bem ? todos.sort((x, y) => notaPrato71(z, y) - notaPrato71(z, x))[0] : r.pick(todos); agir(v, { acao: 'prato', i, b, j: p.j, t: p.t, preco: v.chef71!.onde.startsWith('emp:') ? v.chef71!.pratos[i].preco : Math.max(14, justo71(z, p)) }); }
};
const casos = (v: Vida, bem: boolean, r = rngDe(v.id, 'casos', v.t)) => { for (const c of casosChef71(v)) if (!c.feito) agir(v, { acao: 'caso', id: c.id, op: bem ? 0 : r.int(0, c.ops.length - 1) }); };

describe('as cozinhas', () => {
  it('cada base tem um prato que se lembra, e o texto do prato fecha', () => {
    for (const z of COZINHAS71) { expect(z.bases.length).toBe(6); for (let b = 0; b < 6; b++) { const ps = z.juntos.flatMap((_, j) => z.toques.map((__, t) => ({ b, j, t, preco: 40 }))); expect(Math.max(...ps.map(p => notaPrato71(z, p))), z.id + b).toBeGreaterThanOrEqual(79); for (const p of ps) { expect(nomePrato71(z, p) + provou71(z, p)).not.toMatch(RUIM); expect(provou71(z, p).length).toBeGreaterThan(10); } } }
    expect(new Set(['BR', 'IT', 'JP', 'NG', 'IN', 'NO', 'PE', 'AR', 'TH', 'KR'].map(cozinhaDoPais71)).size).toBe(10);
  });
});
describe('quem comanda', () => {
  it('só dono de restaurante ou chef; o empregado não mexe no preço', () => {
    const a = limpa(adulto(30, { semente: 5 })); expect(casaDoChef71(a)).toBeUndefined(); expect(dispChef71(a, { o: 'chef71', acao: 'comecar' }).grau).toBe('requisito');
    const v = chefe(limpa(adulto(33, { semente: 6 }))), h = v.chef71!; expect(h.manda).toBeTruthy(); expect(h.datas.length).toBe(2); expect(sabe71(v, h, 'v').length).toBe(3);
    expect(agir(v, { acao: 'prato', i: 0, ...h.pratos[0], preco: h.pratos[0].preco + 10 }).ok).toBe(false);
    const w = limpa(adulto(33, { semente: 7 })); comRestaurante(w, 'italiana'); agir(w, { acao: 'comecar' }); expect(w.chef71!.coz).toBe('italiana'); expect(w.chef71!.manda).toBeUndefined(); expect(sabe71(w, w.chef71!, 'v')).toEqual(['frio']); expect(agir(w, { acao: 'prato', i: 0, ...w.chef71!.pratos[0], preco: w.chef71!.pratos[0].preco + 4 }).ok).toBe(true);
  });
  it('a noite mexe na casa, os imprevistos saem do caixa da empresa e nada sai do seu bolso', () => {
    const v = limpa(adulto(33, { semente: 8 })); comRestaurante(v); agir(v, { acao: 'comecar' }); montar(v, true); const antes = v.financas.conta, cx = v.financas.empresas!.find(e => e.id === 'emp-teste')!.caixa;
    expect(agir(v, { acao: 'abrir', d: 0 }).ok).toBe(true); expect(esperas58(v).some(e => e.id.startsWith('chef71:casa'))).toBe(true); v.chef71!.noite = undefined; noite(v, 0, true);
    expect(v.financas.conta).toBe(antes); const u = v.chef71!.ultimo!; expect(u.nota).toBeGreaterThan(60); if (!u.custo) expect(v.financas.empresas!.find(e => e.id === 'emp-teste')!.caixa).toBe(cx + u.dif);
    expect(agir(v, { acao: 'abrir', d: 0 }).ok).toBe(false);
  });
});
describe('nada genérico', () => {
  it('todo texto fecha, e os casos e noites mudam de vida para vida', () => {
    const vistos = new Map<string, Set<string>>();
    for (const [n, v] of vidas71()) {
      if (n === 'casal sem filhos' || n === 'cidade pequena' || n === 'avó com neto') { comRestaurante(v, n === 'cidade pequena' ? 'churrascaria' : 'vegetariana'); expect(agir(v, { acao: 'comecar' }).ok).toBe(true); } else chefe(v);
      const c = ctx71(v, v.chef71!), s = new Set<string>(), todas = (q: (typeof CASOS_CHEF71)[number] | (typeof EVENTOS_CHEF71)[number]) => q.p?.(c).find(p => p?.vivo);
      for (const x of CASOS_CHEF71) if ((!x.quando || x.quando(c)) && (!x.p || todas(x))) { s.add(x.id); const q = todas(x); for (const t of [x.t, x.sobre, x.x, ...x.ops.flatMap(o => [o.r, o.t, o.t2 ?? ''])]) expect(dizer71c(v, v.chef71!, t, q), n + x.id).not.toMatch(RUIM); }
      for (const x of EVENTOS_CHEF71) if ((!x.quando || x.quando(c, 'sabado')) && (!x.p || todas(x))) { s.add('n:' + x.id); const q = todas(x); for (const t of [x.t, x.x, ...x.ops.flatMap(o => [o.r, o.t, o.t2 ?? ''])]) expect(dizer71c(v, v.chef71!, t, q), n + x.id).not.toMatch(RUIM); }
      for (const x of TIPOS_NOITE71) if (!x.quando || x.quando({ ...c, noites: 3 })) s.add('t:' + x.id);
      if (n === 'sozinho sem pais') { expect(s.has('sabados')).toBe(false); expect(s.has('receita') && !fatos71(v).avos.length).toBe(false); }
      if (n === 'casal sem filhos') { expect(s.has('sabados')).toBe(true); expect(s.has('corte')).toBe(false); expect(s.has('n:patrao')).toBe(false); }
      if (n === 'empregado') expect(s.has('app')).toBe(false);
      vistos.set(n, s);
    }
    const l = [...vistos.values()].map(s => [...s].sort().join()); expect(new Set(l).size).toBeGreaterThanOrEqual(8);
  }, 400000);
  it('em vinte anos, nenhum caso volta antes do prazo, e a casa muda de gente', () => {
    // Na casa própria e com o caixa em dia: a demissão do ano (4,5% e mais) e a falência não são assunto daqui.
    const v = limpa(adulto(26, { semente: 21 })), quando: Record<string, number> = {}, gente = new Set<string>(); let n = 0, anos = 0;
    comRestaurante(v); expect(agir(v, { acao: 'comecar' }).ok).toBe(true);
    for (let a = 0; a < 20 && chefDe71(v) && !v.morte; a++, anos++) {
      v.financas.empresas!.find(e => e.id === 'emp-teste')!.caixa = 60000;
      const h = v.chef71!; gente.add(h.eq.a.g.nome + h.eq.a.t0); for (const c of h.casos) { const e = CASOS_CHEF71.find(x => x.id === c.id)!; if (quando[c.id] !== undefined) { expect(e.unica, c.id).toBeFalsy(); expect(a - quando[c.id], c.id).toBeGreaterThanOrEqual(Math.min(5, e.espera ?? 5)); } quando[c.id] = a; n++; }
      casos(v, true); noite(v, 0, true); umAno(v);
    }
    expect(anos).toBe(20); console.log('casos em vinte anos', n, 'distintos', Object.keys(quando).length, 'veteranos', gente.size); expect(Object.keys(quando).length).toBeGreaterThan(7);
  }, 400000);
});
describe('o ano', () => {
  it('sem jogar, resolve sozinho; sair do emprego encerra; preso não abre', () => {
    const v = chefe(limpa(adulto(30, { semente: 31 }))); const antes = v.chef71!.onde; umAno(v);
    if (casaDoChef71(v) === antes) { expect(v.chef71!.ano).toMatch(/não comandou|entrou no lugar/); expect(v.chef71!.datas.length).toBe(2); }
    v.chef71!.noites = [{ t: v.t, tipo: 'quinta', nota: 70, foram: 0 }]; v.trabalho.atual = undefined as never; expect(chefDe71(v)).toBeUndefined(); umAno(v); expect(v.chef71).toBeUndefined();
  });
  it('antes do guia existir no país, ninguém promete estrela', () => { expect(temGuia71('FR', 1925)).toBe(false); expect(temGuia71('FR', 1935)).toBe(true); expect(temGuia71('NG', 1960)).toBe(false); });
});
describe('a conta', () => {
  it('a estrela vem para quem joga bem e quase nunca ao acaso', () => {
    const rodar = (bem: boolean) => { let est = 0, vis = 0; const notas: number[] = [], foram: number[] = [], falta = [0, 0, 0], qs: number[] = [];
      for (let s = 0; s < 30; s++) { const v = chefe(limpa(adulto(30, { semente: 500 + s }))); montar(v, bem);
        for (let a = 0; a < 2 && chefDe71(v) && !v.chef71!.tGuia; a++) { casos(v, bem); for (const d of [0, 1]) { noite(v, d, bem); const u = v.chef71!.ultimo!; notas.push(u.nota); foram.push(u.foram); if (u.guia) { vis++; qs.push(Math.round(u.guia.visita.q)); if (u.guia.estrela) est++; else { if (!pratoDoGuia71(u.guia.visita)) falta[0]++; if (u.guia.niveis.reduce((x, y) => x + y, 0) / u.guia.niveis.length < 80) falta[1]++; if (u.guia.foram > 3) falta[2]++; } } } if (!v.chef71!.tGuia) { umAno(v); } } }
      const m = (l: number[]) => (l.reduce((a, b) => a + b, 0) / l.length).toFixed(1); return { est, vis, nota: m(notas), foram: m(foram), falta, qs: qs.sort((x, y) => x - y).join(' ') }; };
    const a = rodar(true), b = rodar(false); console.log('chef jogando bem', a, 'ao acaso', b);
    expect(a.est).toBeGreaterThanOrEqual(8); expect(b.est).toBeLessThanOrEqual(2);
  }, 600000);
  it('ao acaso, com o guia sempre vindo, a estrela quase não sai', () => {
    let vis = 0, est = 0; const qs: number[] = [];
    for (let s = 0; s < 60 && vis < 30; s++) { const v = chefe(limpa(adulto(30, { semente: 700 + s }))); montar(v, false);
      for (let a = 0; a < 2 && chefDe71(v); a++) { if (a) v.chef71!.rep = Math.max(60, v.chef71!.rep); casos(v, false); for (const d of [0, 1]) { noite(v, d, false); const g = v.chef71!.ultimo!.guia; if (g) { vis++; est += +g.estrela; qs.push(Math.round(g.visita.q)); } } if (!a) umAno(v); } }
    console.log('guia ao acaso', { vis, est, qs: qs.sort((x, y) => x - y).join(' ') }); expect(vis).toBeGreaterThanOrEqual(25); expect(est).toBeLessThanOrEqual(3);
  }, 600000);
});
