/** VIDA 71 · quem vive de cliente com nome: vinte anos de cada ofício, jogados por código, e o que não pode acontecer. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { agirEm, emprego, limpa, umAno, vidaEm, vidas71 } from './palco71';
import { adulto } from './cenarios';
import { rngDe } from '../rng';
import { anoDe } from '../tempo';
import type { Vida } from '../tipos';
import { aluguel71, cadeiras71, casoAberto71, dispAtelie71, efeito71, estilos71, fala71, lerAtelie71, pagamento71, passoAtual71, quao71, valor71, type OpAtelie71 } from '../v71/atelie71';
import { CASOS_CADEIRA71, encomendaA71, OFICIOS_A71, oficioDeId71, TEM_CADEIRA71 } from '../v71/dados/atelie71';
import { rendaDeClientela } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { passarA71 } from '../sistemas/legado71';

type Sem<T> = T extends unknown ? Omit<T, 'o'> : never;
const op = (x: Sem<OpAtelie71>) => ({ o: 'atelie71', ...x }) as OpAtelie71;
const pode = (v: Vida, x: Sem<OpAtelie71>) => dispAtelie71(v, op(x)).grau === 'permitido';
function mostrador(oc: string, semente: number, i = 28, o: object = {}): Vida {
  const v = limpa(adulto(i, { semente, ...o }));
  emprego(v, oc); v.trabalho.atual!.clientela = 45; v.trabalho.atual!.salario = rendaDeClientela(v, ocupacao(oc), 45, v.trabalho.atual!); v.financas.conta = 60000;
  return v;
}
interface Medida { textos: string[]; vazios: number; anos: number; ganho: number; salario: number; opcoes: string[]; entregas: number; estilo?: string }
/** Joga o ano: decide o caso, aceita uma encomenda e dá os passos (a melhor opção em 7 de cada 10 vezes). */
function jogar(v: Vida, oc: string, anos: number, semente: number, estilo?: number): Medida {
  const m: Medida = { textos: [], vazios: 0, anos: 0, ganho: 0, salario: 0, opcoes: [], entregas: 0 }, r = rngDe(`j${semente}`, oc);
  for (let k = 0; k < anos && !v.morte; k++) {
    let a = lerAtelie71(v);
    if (!a) { if (v.justica?.prisao) break; emprego(v, oc); v.trabalho.atual!.clientela = 40; a = lerAtelie71(v)!; }
    const antes = m.textos.length;
    if (!a.est && estilo !== undefined) { const e = estilos71(v, a).filter(s => s.pode); if (e.length) { expect(agirEm(v, op({ acao: 'estilo', id: e[estilo % e.length].id })).ok).toBe(true); m.estilo = e[estilo % e.length].id; } }
    const c = lerAtelie71(v)!, caso = casoAberto71(c);
    if (caso && !c.caso!.texto) {
      const ok = caso.ops.map((_, i) => i).filter(i => pode(v, { acao: 'caso', op: i })); expect(ok.length).toBeGreaterThan(0);
      m.textos.push(fala71(v, c, c.caso!, caso.x)); m.opcoes.push(c.caso!.id);
      const i = r.pick(ok), d = caso.ops[i].m.d ?? 0; if (!caso.ops[i].alt) m.ganho += d < 0 ? -valor71(v, d) : d > 0 ? valor71(v, d) : 0;
      expect(efeito71(v, c, c.caso!, caso.ops[i])).not.toMatch(/NaN|undefined|\{/);
      expect(agirEm(v, op({ acao: 'caso', op: i })).ok).toBe(true);
    }
    for (let n = 0; n < 3; n++) {
      const x = lerAtelie71(v)!;
      if (!x.obra && x.andou < 2 && x.pedidos.length) { const p = r.pick(x.pedidos), e = encomendaA71(oficioDeId71(x.of), p.id)!; m.textos.push(fala71(v, x, p, e.x)); m.opcoes.push(p.id); expect(agirEm(v, op({ acao: 'aceitar', id: p.id })).ok).toBe(true); }
      const y = lerAtelie71(v)!, passo = passoAtual71(y);
      if (!passo || y.andou >= 2) break;
      const ok = passo.ops.map((_, i) => i).filter(i => pode(v, { acao: 'passo', op: i })); expect(ok.length, `${y.obra!.id} ${passo.t}`).toBeGreaterThan(0);
      const bom = [...ok].sort((p, q) => (passo.ops[q].m.q ?? 0) - (passo.ops[p].m.q ?? 0))[0], i = r.chance(0.7) ? bom : r.pick(ok), d = passo.ops[i].m.d ?? 0;
      if (!passo.ops[i].alt) m.ganho += d < 0 ? -valor71(v, d) : d > 0 ? valor71(v, d) : 0;
      m.textos.push(fala71(v, y, y.obra!, passo.x));
      const n0 = y.n; expect(agirEm(v, op({ acao: 'passo', op: i })).ok).toBe(true);
      const z = v.atelie71!; if (z.n > n0) { m.entregas++; m.ganho += z.fim!.ganho; m.textos.push(fala71(v, z, z.fim!, encomendaA71(oficioDeId71(z.of), z.fim!.id)!.fim[quao71(z.fim!.nota)])); }
    }
    m.salario += (v.trabalho.atual?.salario ?? 0) * 12; m.anos++;
    if (m.textos.length === antes) m.vazios++;
    v.financas.conta = Math.max(v.financas.conta, 20000);
    umAno(v);
  }
  return m;
}

describe('VIDA 71 · os textos', () => {
  it('toda peça tem três passos, duas opções ou mais, três fins e estilo que existe; nada sem nome, nada repetido', () => {
    const v = mostrador('tatuador', 5), a = lerAtelie71(v)!, vistos = new Map<string, string>();
    const g = { nome: 'Rita', sobrenome: 'Sá', genero: 'feminino' as const, idade: 40 }, cli = { k: 99, g, t: v.t, laco: 60, n: 1 };
    for (const of of OFICIOS_A71) {
      const est = new Set(of.estilos.map(s => s.id)); expect(new Set(of.encomendas.map(e => e.id)).size).toBe(of.encomendas.length);
      for (const s of est) expect(of.encomendas.filter(e => e.est.includes(s)).length, `${of.id} ${s}`).toBeGreaterThanOrEqual(3);
      const L: [string, string][] = [];
      for (const e of of.encomendas) {
        expect(e.passos.length).toBe(3); expect(e.fim.length).toBe(3); for (const s of e.est) expect(est.has(s), `${of.id} ${e.id} ${s}`).toBe(true);
        const n = `${of.id}/${e.id}`, tem = { b: !!e.o.b, tema: !!e.o.temas };
        for (const x of [e.x, ...e.fim, ...(e.volta ? [e.volta.x, ...e.volta.ops.flatMap(y => [y.r, y.t])] : []), ...e.passos.flatMap(p => [p.t, p.x, ...p.ops.flatMap(y => [y.r, y.t, y.alt?.[1] ?? ''])])]) {
          if (!tem.b) expect(x, n).not.toMatch(/\{b\b/); if (!tem.tema) expect(x, n).not.toContain('{tema}');
          L.push([n, x]);
        }
        for (const p of e.passos) { expect(p.ops.length, n).toBeGreaterThanOrEqual(2); expect(p.ops.some(y => (y.m.d ?? 0) >= 0 && (y.alt?.[2].d ?? 0) >= 0), `${n} ${p.t}: sem opção de graça`).toBe(true); }
      }
      for (const c of of.casos) for (const x of [c.t, c.x, ...c.ops.flatMap(y => [y.r, y.t])]) { expect(x, c.id).not.toMatch(/\{[bd]\b|\{tema/); L.push([`${of.id}/${c.id}`, x]); }
      for (const [n, x] of L) {
        const s = fala71(v, { ...a, clientes: [cli] }, { c: 99, b: { ...g, nome: 'Bento', genero: 'masculino' }, tema: 'o tema' }, x);
        expect(s, n).not.toMatch(/\{|\}|undefined|\u2014|R\$/);
        if (x.length > 45) { expect(vistos.get(x), `${n} repete`).toBeUndefined(); vistos.set(x, n); }
      }
    }
    for (const c of CASOS_CADEIRA71) expect(c.ops.length).toBeGreaterThanOrEqual(2);
  });
});

describe('VIDA 71 · vinte anos de ofício', () => {
  for (const of of OFICIOS_A71) it(`${of.id}: anos cheios, textos diferentes, renda que fecha`, () => {
    const ms = [0, 1].map(k => k + (of.id === 'fotografo' ? 1 : 0)).map(k => jogar(mostrador(of.ocs[0], 700 + k * 13), of.ocs[0], 20, k, k));
    const linha = ms.map(m => `${m.estilo}: ${m.anos}a vazios ${m.vazios} entregas ${m.entregas} distintos ${Math.round(new Set(m.textos).size / m.textos.length * 100)}% renda ${(1 + m.ganho / m.salario).toFixed(2)}`);
    console.log(`MEDIDA ${of.id} | ${linha.join(' | ')}`);
    for (const m of ms) {
      if (m.anos < 12) continue;
      expect(m.vazios / m.anos).toBeLessThanOrEqual(0.2);
      expect(new Set(m.textos).size / m.textos.length).toBeGreaterThanOrEqual(0.85);
    }
    expect(ms.reduce((s, m) => s + m.ganho / m.salario, 0) / ms.length).toBeLessThanOrEqual(0.3);
  }, 400000);
  it('oito vidas diferentes recebem trabalhos diferentes', () => {
    for (const of of OFICIOS_A71) {
      const seqs = vidas71().slice(0, 8).map(([, v], k) => { v.eu.tNasc = Math.min(v.eu.tNasc, v.t - 22 * 12); emprego(v, of.ocs[0]); v.trabalho.atual!.clientela = 45; return jogar(v, of.ocs[0], 3, k).opcoes.slice(0, 4).join(','); });
      expect(new Set(seqs).size, `${of.id}: ${seqs.join(' / ')}`).toBeGreaterThanOrEqual(7);
    }
  }, 400000);
  it('em outro país e em outra época também há trabalho, sem o que ainda não existe', () => {
    for (const [oc, pais, ano] of [['barbeiro', 'PT', 1948], ['costureiro', 'JP', 1965], ['fotografo', 'US', 1955], ['cabeleireiro', 'FR', 1972]] as const) {
      const v = vidaEm(30, pais, ano, 31);
      emprego(v, oc); const a = lerAtelie71(v)!; expect(anoDe(v.t)).toBeGreaterThanOrEqual(ano - 1); expect(a.pedidos.length).toBeGreaterThan(0);
      for (const s of estilos71(v, a)) if (s.desde && s.desde > anoDe(v.t)) expect(s.pode).toBe(false);
    }
  });
});

describe('VIDA 71 · a vida em volta do ateliê', () => {
  const ate = (v: Vida, passos: number) => { const p = lerAtelie71(v)!.pedidos[0]; agirEm(v, op({ acao: 'aceitar', id: p.id })); for (let k = 0; k < passos; k++) agirEm(v, op({ acao: 'passo', op: 0 })); };
  it('abrir a tela não muda a vida, e a primeira ação cria o que a tela mostrou', () => {
    const v = mostrador('tatuador', 41), antes = JSON.stringify(v), a = lerAtelie71(v)!;
    expect(JSON.stringify(v)).toBe(antes);
    agirEm(v, op({ acao: 'aceitar', id: a.pedidos[1].id }));
    expect(v.atelie71!.obra!.id).toBe(a.pedidos[1].id); expect(v.atelie71!.obra!.c).toBe(a.pedidos[1].c);
  });
  it('paga uma vez, na entrega; no máximo dois passos por ano; a peça entra no portfólio', () => {
    const v = mostrador('ilustrador', 42); ate(v, 2);
    expect(pode(v, { acao: 'passo', op: 0 })).toBe(false); expect(v.atelie71!.obra!.passo).toBe(2);
    umAno(v); const n = v.obra53?.feitos.length ?? 0;
    const i = passoAtual71(v.atelie71!)!.ops.findIndex(x => !x.m.d), conta = v.financas.conta; expect(i).toBeGreaterThanOrEqual(0);
    expect(agirEm(v, op({ acao: 'passo', op: i })).ok).toBe(true);
    expect(v.atelie71!.obra).toBeUndefined(); expect(v.financas.conta - conta).toBe(v.atelie71!.fim!.ganho); expect(v.obra53!.feitos.length).toBe(n + 1);
    expect(v.atelie71!.clientes.some(c => c.n === 1)).toBe(true);
  });
  it('ano sem mexer: a encomenda anda sozinha e não some', () => {
    const v = mostrador('artesao', 43); ate(v, 0); umAno(v);
    expect(v.atelie71!.obra?.passo ?? 3).toBeGreaterThanOrEqual(2); umAno(v); expect(v.atelie71!.n).toBe(1);
  });
  it('mudar de ofício guarda os clientes; voltar traz de volta; prisão e herança não quebram', () => {
    const v = mostrador('costureiro', 44); ate(v, 2); umAno(v); agirEm(v, op({ acao: 'passo', op: 0 })); const nome = v.atelie71!.clientes.find(c => c.n)!.g.nome;
    emprego(v, 'professor_fund'); umAno(v); expect(lerAtelie71(v)).toBeUndefined(); expect(v.atelie71!.guardados!.length).toBe(1);
    emprego(v, 'costureiro'); expect(lerAtelie71(v)!.clientes.some(c => c.g.nome === nome)).toBe(true);
    const h = structuredClone(v); passarA71(h, v, v.eu.nome, v.eu.nome, v.t); expect(h.atelie71).toBeUndefined();
    v.justica = { ...(v.justica ?? {}), prisao: { tInicio: v.t, meses: 24 } } as never; expect(lerAtelie71(v)).toBeUndefined();
  });
  it('a cadeira: custa por ano, faz a freguesia crescer, e só na beleza', () => {
    const v = mostrador('cabeleireiro', 45), c = v.trabalho.atual!.clientela!, s = v.trabalho.atual!.salario;
    expect(agirEm(v, op({ acao: 'cadeira', i: 0 })).ok).toBe(true); expect(v.trabalho.atual!.clientela!).toBeGreaterThan(c); expect(v.trabalho.atual!.salario).toBeGreaterThan(s);
    expect(v.trabalho.atual!.salario - s).toBeLessThan(aluguel71(v) * 3); expect(pode(v, { acao: 'sair_cadeira' })).toBe(false);
    umAno(v); expect(agirEm(v, op({ acao: 'sair_cadeira' })).ok).toBe(true);
    expect(cadeiras71(v).length).toBe(2); expect(pode(mostrador('tatuador', 45), { acao: 'cadeira', i: 0 })).toBe(false); expect(TEM_CADEIRA71.size).toBe(3);
  });
  it('empregado recebe menos por encomenda e pode sair por conta com quem gosta dele', () => {
    const v = mostrador('manicure_salao', 46), w = mostrador('manicure', 46), e = OFICIOS_A71.find(o => o.id === 'manicure')!.encomendas[1];
    expect(pagamento71(v, e)).toBeLessThan(pagamento71(w, e)); expect(pode(v, { acao: 'por_conta' })).toBe(false);
    agirEm(v, op({ acao: 'aceitar', id: lerAtelie71(v)!.pedidos[0].id })); for (const c of v.atelie71!.clientes) { c.n = 1; c.laco = 70; }
    expect(agirEm(v, op({ acao: 'por_conta' })).ok).toBe(true); expect(v.trabalho.atual!.ocupacaoId).toBe('manicure'); expect(lerAtelie71(v)!.clientes.length).toBeGreaterThan(1);
  });
  it('save sem o campo abre, e o estado pesa pouco', () => {
    const v = mostrador('fotografo', 47); delete v.atelie71; expect(lerAtelie71(v)!.pedidos.length).toBe(2);
    jogar(v, 'fotografo', 15, 3, 1); expect(JSON.stringify(v.atelie71 ?? {}).length).toBeLessThan(16000)
  }, 400000);
});
