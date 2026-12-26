/** VIDA 71 · quem ensina (personal, dança, música, escolinha) e quem vive da cozinha (cozinheiro, padeiro, confeiteiro). */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import type { Vida } from '../tipos';
import { rngDe } from '../rng';
import { adulto } from './cenarios';
import { agirEm, emprego, limpa, umAno, vidas71 } from './palco71';
import { ofForno71 } from '../sistemas/portas71';
import { CFG_TURMA71, casoTurma71, chancePeca71, dispTurma71, turmaDe71 } from '../v71/turma71';
import { CFG_FORNO71, dispForno71, encomenda71, fornoDe71, horasDoPao71, horasDoSabado71, notaReceita71 } from '../v71/forno71';
import { dizFio71, telaFios71, type Lida71 } from '../v71/fio71';
import { TEMAS_DANCA } from '../v71/dados/danca71';
import { JOGOS71 } from '../v71/dados/bola71';
import { CASOS_TREINO } from '../v71/dados/alunos71';
import { FREGUESES71, PAES71 } from '../v71/dados/pao71';
import { ENCOMENDAS71 } from '../v71/dados/bolo71';
import { notaPrato71 } from '../v71/chef71';
import { cozinha71 } from '../v71/dados/cozinhas71';

const ENSINO = ['personal', 'professor_danca', 'professor_musica', 'treinador_escolinha'], FORNO = ['cozinheiro', 'padeiro', 'confeiteiro'], TODOS = [...ENSINO, ...FORNO];
const o = (job: string) => (FORNO.includes(job) ? 'forno71' : 'turma71');
const de = (v: Vida, job: string): Lida71 | undefined => (FORNO.includes(job) ? fornoDe71(v) : turmaDe71(v));
const cfgDe = (v: Vida, job: string) => (FORNO.includes(job) ? CFG_FORNO71[fornoDe71(v)!.of] : CFG_TURMA71[turmaDe71(v)!.of]);
const SUJO = /[{}]|undefined|NaN|—|\[object/;
const nova = (job: string, semente = 71, i = 27) => { const v = limpa(adulto(i, { semente })); emprego(v, job); limpa(v); expect(agirEm(v, { o: o(job), acao: 'comecar' }).ok).toBe(true); return v; };

/** Joga um ano inteiro por código; devolve o que apareceu e o que foi escolhido. */
function joga(v: Vida, job: string, r: { int(a: number, b: number): number }): string[] {
  const L: string[] = [], g = (op: object) => { const q = agirEm(v, { o: o(job), ...op }); expect(q.ok, `${job} ${JSON.stringify(op)} ${q.motivo}`).toBe(true); };
  L.push(...de(v, job)!.novas);
  for (let k = 0; k < 6; k++) {
    const x = telaFios71(v, de(v, job)!, cfgDe(v, job)).find(y => y.texto); if (!x) break;
    L.push(x.texto!); for (const y of x.ops) expect(y.r + y.ef).not.toMatch(SUJO);
    g({ acao: 'aluno', i: x.i, op: r.int(0, x.ops.length - 1) });
  }
  const h = turmaDe71(v), f = fornoDe71(v);
  if (job === 'personal') { const c = casoTurma71(v, h!)!; L.push(c.x); g({ acao: 'caso', op: r.int(0, c.ops.length - 1) }); L.push(v.turma71!.ano.feito!); }
  if (job === 'professor_danca') { g({ acao: 'espetaculo', tema: h!.ano.ofertas[r.int(0, 2)], foco: r.int(0, 2), frente: h!.fios.length ? 0 : -1 }); L.push(v.turma71!.ano.feito!); }
  if (job === 'professor_musica' && h!.fios.length) { g({ acao: 'recital', esc: h!.fios.map(x => (chancePeca71(v, x, 1) > 0.6 ? 1 : 0)) }); L.push(...v.turma71!.ano.linhas!); }
  if (job === 'treinador_escolinha') { g({ acao: 'jeito', j: r.int(0, 2) }); const c = casoTurma71(v, turmaDe71(v)!)!; L.push(c.x); g({ acao: 'jogo', op: r.int(0, c.ops.length - 1) }); L.push(v.turma71!.ano.feito!); }
  if (job === 'cozinheiro') { g({ acao: 'provar', b: r.int(0, 5), j: r.int(0, 4), t: r.int(0, 4) }); if (dispForno71(v, { o: 'forno71', acao: 'guardar' }).grau === 'permitido') g({ acao: 'guardar' }); const k = v.forno71!.caderno.findIndex(x => !x.casa); if (k >= 0) { g({ acao: 'mostrar', k }); L.push(v.forno71!.mostrou!); } }
  if (job === 'padeiro') { const p = PAES71.filter(x => !x.lento && horasDoPao71(v, f!, x) <= 2); g({ acao: 'fornada', quais: [p[0].id, p[1 + r.int(0, p.length - 2)].id] }); L.push(...v.forno71!.feito!.linhas); }
  if (job === 'confeiteiro') { const q: string[] = []; for (const x of f!.pedidos) if (horasDoSabado71([...q, x.id]) <= 12) q.push(x.id); g({ acao: 'sabado', quais: q, noite: false }); L.push(...v.forno71!.feito!.linhas); }
  return L;
}

describe('VIDA 71 · quem ensina e quem cozinha', () => {
  it('os textos: sem travessão, só com os nomes que existem, e o gênero de cada um sai certo', () => {
    const v = limpa(adulto(30, { semente: 5 }));
    for (const cfg of [...Object.values(CFG_TURMA71), ...Object.values(CFG_FORNO71)]) {
      expect(new Set(cfg.fios.map(d => d.id)).size).toBe(cfg.fios.length);
      for (const d of cfg.fios) {
        expect(d.fins).toHaveLength(3); if (d.rumo) expect(cfg.rumos.some(r => r.id === d.rumo), d.id).toBe(true);
        const l = [d.t, d.de, ...d.fins, d.larga, d.depois, ...d.passos.flatMap(p => { expect(p.ops.length).toBeGreaterThanOrEqual(2); return [p.x, ...p.ops.flatMap(x => { if (x.ch !== undefined) expect(x.t2, `${d.id} ${x.r}`).toBeTruthy(); return [x.r, x.t, x.t2 ?? '']; })]; })];
        for (const genero of ['feminino', 'masculino'] as const) for (const x of l) { const g = { nome: 'Rui', sobrenome: 'Paz', genero, idade: 40 }; expect(dizFio71(v, d.par ? { g, b: g } : { g }, x), d.id).not.toMatch(SUJO); }
      }
    }
    const g = { nome: 'Rui', sobrenome: 'Paz', genero: 'feminino' as const, idade: 40 };
    for (const x of [...FREGUESES71.flatMap(f => [f.x, f.bom, f.mau]), ...ENCOMENDAS71.flatMap(e => [e.t, e.x, e.bom, e.mau]), ...TEMAS_DANCA.flatMap(t => [t.t, t.x, t.bom, t.mau]), ...JOGOS71.flatMap(j => [j.x, ...j.ops.flatMap(p => [p.r, p.t, p.t2 ?? ''])]), ...CASOS_TREINO.flatMap(k => [k.x, ...k.ops.flatMap(p => [p.r, p.t, p.t2 ?? ''])])]) expect(dizFio71(v, { g }, x)).not.toMatch(SUJO);
  });
  it.each(TODOS)('%s: dez anos sem ano vazio, com texto próprio e sem fortuna', job => {
    const v = nova(job), r = rngDe('t', job), L: string[] = []; let ganho = 0, anos = 0;
    for (let a = 0; a < 10 && !v.morte; a++) {
      if (v.trabalho.atual?.ocupacaoId !== job) { emprego(v, job); limpa(v); }
      if (!de(v, job)) agirEm(v, { o: o(job), acao: 'comecar' });
      const l = joga(v, job, r); expect(l.length).toBeGreaterThan(1); L.push(...l); anos++; ganho += de(v, job)!.ganho; umAno(v);
    }
    for (const x of L) expect(x).not.toMatch(SUJO);
    expect(new Set(L).size / L.length, L.filter((x, k) => L.indexOf(x) !== k).join(' | ')).toBeGreaterThan(0.85); expect(ganho / (anos * 12)).toBeLessThan(0.15);
    expect(JSON.stringify(FORNO.includes(job) ? v.forno71 : v.turma71).length).toBeLessThan(9000);
  }, 400000);
  it.each(TODOS)('%s: oito vidas começam por histórias diferentes', job => {
    const s = new Set<string>(); let n = 0;
    for (const [, v] of vidas71().slice(0, 8)) { emprego(v, job); limpa(v); if (v.trabalho.atual?.ocupacaoId !== job) continue; n++; const q = agirEm(v, { o: o(job), acao: 'comecar' }); expect(q.ok, `${v.eu.nome} ${q.motivo}`).toBe(true); s.add(de(v, job)!.fios.map(x => x.id).sort().join()); }
    expect(n).toBeGreaterThanOrEqual(6); expect(s.size).toBeGreaterThanOrEqual(4);
  }, 400000);
  it('o ano sem resposta: a pessoa segue sozinha, e o que abriu no meio do ano ainda espera', () => {
    const v = nova('personal'), p = v.turma71!.fios.map(x => x.p); agirEm(v, { o: 'turma71', acao: 'aluno', i: 0, op: 0 });
    const x = v.turma71!.fios[0], k = x.k; umAno(v);
    if (v.trabalho.atual?.ocupacaoId !== 'personal') return;
    const y = v.turma71!.fios.find(z => z.id === x.id); if (y) expect(y.k).toBe(k);
    const b = v.turma71!.fios[1]; expect(b.k).toBe(1); expect(b.p).toBeGreaterThan(p[1]);
  });
  it('mudar de cidade ou de ofício fecha as histórias; o caderno e o fermento ficam', () => {
    const v = nova('cozinheiro'); v.forno71!.caderno = [{ b: 0, j: 2, t: 1 }];
    v.trabalho.atual = undefined as never; umAno(v); expect(v.forno71?.dorme).toBe(true); expect(v.forno71!.fios).toHaveLength(0); expect(fornoDe71(v)).toBeUndefined();
    emprego(v, 'cozinheiro'); limpa(v); agirEm(v, { o: 'forno71', acao: 'comecar' }); expect(v.forno71!.caderno).toHaveLength(1);
    const w = nova('professor_danca'), antes = w.turma71!.fios.map(x => x.t0); w.moradia = { ...w.moradia, municipioId: 'ouro-preto-mg' }; umAno(w);
    if (w.turma71) { expect(w.turma71.mun).toBe('ouro-preto-mg'); expect(w.turma71.fios.every(x => x.pid || !antes.includes(x.t0) || x.t0 === w.t)).toBe(true); }
  });
  it('quem vira chef leva os melhores pratos do caderno para o cardápio', () => {
    const v = nova('cozinheiro'), h = v.forno71!, z = cozinha71(h.coz), todos = z.bases.flatMap((_, b) => z.juntos.flatMap((_, j) => z.toques.map((_, t) => ({ b, j, t })))).sort((a, b) => notaReceita71(h, b) - notaReceita71(h, a));
    h.caderno = [todos[0], todos[todos.length - 1]]; emprego(v, 'chef'); limpa(v);
    if (v.trabalho.atual?.ocupacaoId !== 'chef' || ofForno71(v)) return;
    expect(agirEm(v, { o: 'chef71', acao: 'comecar' }).ok).toBe(true);
    const p = v.chef71!.pratos; expect(p).toHaveLength(3); expect(p.some(x => x.b === todos[0].b && x.j === todos[0].j && x.t === todos[0].t && x.preco > 0)).toBe(true); expect(p.every((x, k) => Math.floor(x.b / 2) === k && notaPrato71(z, x) > 0)).toBe(true);
  });
  it('o rumo muda quem procura, e não troca todo ano; ninguém joga o ofício do outro', () => {
    const v = nova('professor_musica'); expect(agirEm(v, { o: 'turma71', acao: 'rumo', id: 'baile' }).ok).toBe(true); expect(agirEm(v, { o: 'turma71', acao: 'rumo', id: 'prova' }).ok).toBe(false);
    expect(dispTurma71(v, { o: 'turma71', acao: 'jeito', j: 0 }).grau).not.toBe('permitido'); expect(dispForno71(v, { o: 'forno71', acao: 'comecar' }).grau).not.toBe('permitido');
    expect(encomenda71('noiva').rumo).toBe('casa');
  });
  it('a vida salva e aberta de novo dá o mesmo resultado', () => {
    const a = nova('confeiteiro'), b = JSON.parse(JSON.stringify(a)) as Vida, op = { o: 'forno71', acao: 'aluno', i: 0, op: 0 };
    agirEm(a, op); agirEm(b, op); expect(b.forno71).toEqual(a.forno71);
  });
});
