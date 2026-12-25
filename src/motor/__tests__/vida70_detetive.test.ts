/** VIDA 70 · o detetive: a trilha, os casos com solução garantida, o preço do erro, o ano, a sucessão e a simulação. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import { adulto } from './cenarios';
import type { Vida } from '../tipos';
import { rngDe } from '../rng';
import { avancarAno } from '../ano';
import { executar } from '../acoes';
import { existeNoPais, ocupacao } from '../dados/ocupacoes';
import { CURSOS } from '../dados/cursos';
import { contratar } from '../sistemas/trabalho';
import { ocupacaoAindaNaoExiste } from '../eras/base/profissoes';
import { modulosDaTrilha53 } from '../v53/registroOficios53';
import { passarA70 } from '../sistemas/legado70';
import {
  criarCaso70, curtos70, custoInformante70, DEGRAUS70, degrau70, DIAS70, dispDetetive70, estado70, HISTORIAS_70, ligacoes70, naMao70, oferta70, pastaNova70, pistas70, PROVAS70, provas70, resolvidos70,
  efeitoCurto70, livroAtual70, type Caso70, type OpDetetive70
} from '../v70/detetive70';
import { ANTIGOS_70, CURTOS_70 } from '../v70/dados/curtos70';
import { dizer70 } from '../v70/dados/molde70';

const agir = (v: Vida, op: Omit<OpDetetive70, 'o'> & Record<string, unknown>) => executar(v, { tipo: 'personalizar', op: { o: 'detetive70', ...op } } as never);
const detetive = (id: string, k = 1, i = 32): Vida => {
  const v = adulto(i, { semente: [...id].reduce((n, c) => n * 31 + c.charCodeAt(0), 7) % 99991, municipioId: 'sao-paulo-sp' });
  v.momento = null; delete (v as { fila?: unknown }).fila;
  v.financas.conta = 80000;
  v.trabalho.experiencia['investigacao'] = 120;
  v.educacao.concluidos.push({ cursoId: 'q_detetive', nome: 'Formação de detetive particular', nivel: 'livre', area: 'investigacao', tFim: v.t - 24, instituicao: 'x' } as never);
  contratar(v, rngDe(id, 'teste'), ocupacao(DEGRAUS70[k]), 'oportunidade');
  return v;
};
const TODOS = HISTORIAS_70.flatMap(h => h.suspeitos.filter(s => s.culpa).map(s => ({ h, k: s.k })));

describe('a trilha', () => {
  it('tem quatro degraus, curso, ficha limpa, módulo próprio e respeita país e época', () => {
    for (const id of DEGRAUS70) { const o = ocupacao(id); expect(o.trilha).toBe('investigacao'); expect(o.idoneidade).toBe(true); expect(existeNoPais(o, 'BR')).toBe(true); expect(existeNoPais(o, 'CN')).toBe(false); }
    expect(CURSOS.some(c => c.id === 'q_detetive')).toBe(true);
    expect(modulosDaTrilha53('investigacao').length).toBeGreaterThan(0);
    expect(ocupacaoAindaNaoExiste(adulto(30, { semente: 4 }), 'detetive_particular')).toBeUndefined();
  });
  it('quem não é detetive não investiga', () => {
    const v = adulto(30, { semente: 5 });
    expect(dispDetetive70(v, { o: 'detetive70', acao: 'pegar' }).grau).toBe('requisito');
    expect(oferta70(v)).toBeUndefined(); expect(curtos70(v)).toEqual([]);
  });
});

describe('os casos', () => {
  it('são pelo menos 14, com dois ou três culpados possíveis, e o texto não sobra marcador', () => {
    expect(HISTORIAS_70.length).toBeGreaterThanOrEqual(14);
    const v = detetive('texto');
    for (const h of HISTORIAS_70) {
      const n = h.suspeitos.filter(s => s.culpa).length;
      expect(n, h.id).toBeGreaterThanOrEqual(2); expect(n).toBeLessThanOrEqual(3);
      expect(h.lugares.length).toBeGreaterThanOrEqual(6);
      for (const s of h.suspeitos.filter(x => x.culpa)) {
        const c = criarCaso70(v, h, 1, s.k);
        const textos = [dizer70(h.abre, c), dizer70(s.culpa!.fim, c), dizer70(h.errado, { ...c, gente: { ...c.gente, q: c.gente.a } }), dizer70(h.pergunta, c), ...h.lugares.flatMap(l => [dizer70(l.nome, c), dizer70(l.sobre, c)]), ...pistas70(c).flatMap(p => [p.titulo, p.texto]), ...ligacoes70(c).map(l => l.conclui)];
        for (const t of textos) { expect(t, `${h.id}/${s.k}`).not.toMatch(/[{}]|undefined/); expect(t).not.toContain('—'); }
        for (const [k] of h.abre.matchAll(/\{(\w+)/g)) expect(c.gente[k.slice(1)] ?? c.nomes?.[k.slice(1)], `${h.id} ${k}`).toBeTruthy();
      }
    }
  });
  it('toda combinação tem pistas em lugares que existem e ligações entre pistas que existem', () => {
    const v = detetive('liga');
    for (const { h, k } of TODOS) {
      const c = criarCaso70(v, h, 1, k), ps = pistas70(c), ids = new Set(ps.map(p => p.id));
      expect(ids.size).toBe(ps.length);
      for (const p of ps) expect(h.lugares.some(l => l.id === p.lugar), `${h.id}/${k} ${p.lugar}`).toBe(true);
      const ls = ligacoes70(c);
      expect(ls.filter(l => l.contra).length, `${h.id}/${k}`).toBeGreaterThanOrEqual(PROVAS70);
      for (const l of ls) for (const p of l.id.split('+')) expect(ids.has(p), `${h.id}/${k} ${l.id}`).toBe(true);
    }
  });
  it('TODA combinação se resolve dentro dos dias, por mais de um caminho', () => {
    const v = detetive('sol');
    for (const { h, k } of TODOS) {
      const c = criarCaso70(v, h, 1, k), lugares = h.lugares.map(l => l.id);
      let bons = 0, total = 0;
      for (let m = 0; m < 1 << lugares.length; m++) {
        const idos = lugares.filter((_, i) => m & (1 << i));
        if (idos.length !== DIAS70) continue;
        total++;
        const x: Caso70 = { ...c, idos, ligadas: [] }, mao = new Set(naMao70(x).map(p => p.id));
        x.ligadas = ligacoes70(x).filter(l => l.id.split('+').every(p => mao.has(p))).map(l => l.id);
        if (provas70(x, k) >= PROVAS70) bons++;
      }
      expect(bons, `${h.id}/${k}: ${bons} de ${total}`).toBeGreaterThanOrEqual(3);
    }
  });
  it('o mesmo caso nasce sempre igual; outra vida vê outra gente', () => {
    const a = detetive('igual'), b = detetive('outra');
    expect(criarCaso70(a, HISTORIAS_70[0], 1)).toEqual(criarCaso70(a, HISTORIAS_70[0], 1));
    expect(criarCaso70(a, HISTORIAS_70[0], 1).gente).not.toEqual(criarCaso70(b, HISTORIAS_70[0], 1).gente);
  });
});

/** Joga o caso aberto até poder acusar, com as provas ou sem elas. */
function investigar(v: Vida, comProvas: boolean): Vida {
  let x = agir(v, { acao: 'pegar' }).vida;
  const c0 = x.detetive70!.caso!, h = HISTORIAS_70.find(y => y.id === c0.id)!, alvo = ligacoes70(c0).filter(l => l.contra);
  const lugares = new Set<string>();
  for (const l of alvo) { const n = new Set([...lugares, ...l.id.split('+').map(p => pistas70(c0).find(y => y.id === p)!.lugar)]); if (n.size <= DIAS70) for (const y of n) lugares.add(y); }
  for (const l of h.lugares) if (lugares.size < 3) lugares.add(l.id);
  for (const l of lugares) x = agir(x, { acao: 'ir', lugar: l }).vida;
  const mao = new Set(naMao70(x.detetive70!.caso!).map(p => p.id));
  if (comProvas) for (const l of alvo) { const [a, b] = l.id.split('+'); if (mao.has(a) && mao.has(b)) x = agir(x, { acao: 'ligar', a, b }).vida; }
  return x;
}

describe('a acusação', () => {
  it('com duas conclusões, resolve, paga e sobe o nome', () => {
    const v = investigar(detetive('certo'), true), c = v.detetive70!.caso!, conta = v.financas.conta, rep = v.detetive70!.rep;
    const r = agir(v, { acao: 'acusar', quem: c.culpado }).vida;
    expect(r.detetive70!.caso!.fim!.como).toBe('certo'); expect(r.financas.conta).toBeCloseTo(conta + c.paga, -1); expect(r.detetive70!.rep).toBeGreaterThan(rep); expect(resolvidos70(r)).toBe(1);
  });
  it('sem provas, a pessoa certa escapa; a errada tem preço', () => {
    const v = investigar(detetive('fraco'), false), c = v.detetive70!.caso!, outro = ['a', 'b', 'c'].find(k => k !== c.culpado)!;
    const e = agir(v, { acao: 'acusar', quem: c.culpado }).vida;
    expect(e.detetive70!.caso!.fim!.como).toBe('escapou'); expect(e.financas.conta - v.financas.conta).toBeLessThan(c.paga * 0.4);
    const x = agir(v, { acao: 'acusar', quem: outro }).vida;
    expect(x.detetive70!.caso!.fim!.como).toBe('errado'); expect(x.financas.conta).toBe(v.financas.conta); expect(x.detetive70!.rep).toBe(v.detetive70!.rep - 10);
  });
  it('os dias acabam, o prazo se pede uma vez e o informante ajuda uma vez', () => {
    let v = agir(detetive('dias'), { acao: 'contratar' }).vida;
    v = agir(v, { acao: 'pegar' }).vida;
    const paga = v.detetive70!.caso!.paga, h = HISTORIAS_70.find(y => y.id === v.detetive70!.caso!.id)!;
    v = agir(v, { acao: 'informante' }).vida;
    expect(v.detetive70!.caso!.idos).toHaveLength(1); expect(v.detetive70!.caso!.dias).toBe(DIAS70);
    expect(dispDetetive70(v, { o: 'detetive70', acao: 'informante' }).grau).toBe('requisito');
    for (const l of h.lugares.filter(l => !v.detetive70!.caso!.idos.includes(l.id)).slice(0, DIAS70)) v = agir(v, { acao: 'ir', lugar: l.id }).vida;
    expect(v.detetive70!.caso!.dias).toBe(0);
    const resta = h.lugares.find(l => !v.detetive70!.caso!.idos.includes(l.id));
    if (resta) expect(dispDetetive70(v, { o: 'detetive70', acao: 'ir', lugar: resta.id }).grau).toBe('requisito');
    v = agir(v, { acao: 'mais' }).vida;
    expect(v.detetive70!.caso!.dias).toBe(2); expect(v.detetive70!.caso!.paga).toBeLessThan(paga); expect(dispDetetive70(v, { o: 'detetive70', acao: 'mais' }).grau).toBe('requisito');
  });
});

describe('casos curtos e antigos', () => {
  it('24 curtos e 3 antigos, sem marcador sobrando; o botão diz o que muda', () => {
    expect(CURTOS_70).toHaveLength(24); expect(ANTIGOS_70).toHaveLength(3);
    const v = detetive('curto'), x = curtos70(v)[0];
    for (const c of CURTOS_70) for (const t of [c.titulo, c.sobre, c.texto, ...c.ops.flatMap(o => [o.r, o.t, o.t2 ?? ''])]) expect(dizer70(t, x.e), c.id).not.toMatch(/[{}]/);
    for (const c of CURTOS_70) for (const o of c.ops) { expect(efeitoCurto70(v, o)).toMatch(/\.$/); expect(!!o.t2).toBe(o.chance !== undefined); }
    for (const a of ANTIGOS_70) { expect(a.passos).toHaveLength(5); for (const p of a.passos) for (const o of p.ops) expect(dizer70(o.a + o.b, x.e)).not.toMatch(/[{}]/); }
  });
  it('dois por ano; o respondido fica com a resposta', () => {
    const v = detetive('dois'), [a, b] = curtos70(v);
    const r = agir(v, { acao: 'curto', id: a.c.id, op: 0 }).vida;
    const l = curtos70(r);
    expect(l.map(x => x.c.id)).toEqual([a.c.id, b.c.id]); expect(l[0].feito?.texto).toBeTruthy(); expect(dispDetetive70(r, { o: 'detetive70', acao: 'curto', id: a.c.id, op: 0 }).grau).toBe('requisito');
  });
  it('o caso antigo anda um passo por ano e termina no quinto', () => {
    let v = agir(detetive('velho'), { acao: 'pasta' }).vida;
    for (let k = 0; k < 5; k++) {
      expect(v.detetive70!.antigo!.passo).toBe(k);
      v = agir(v, { acao: 'passo', op: 0 }).vida;
      if (k < 4) expect(dispDetetive70(v, { o: 'detetive70', acao: 'passo', op: 0 }).grau).toBe('requisito');
      v.t += 12;
    }
    expect(v.detetive70!.antigo).toBeUndefined(); expect(v.detetive70!.antigos).toHaveLength(1);
    expect(pastaNova70(v)?.id).not.toBe(v.detetive70!.antigos[0].id);
  });
});

describe('a carreira e os anos', () => {
  it('abre o escritório com três casos resolvidos e dinheiro', () => {
    const v = detetive('sobe');
    expect(dispDetetive70(v, { o: 'detetive70', acao: 'escritorio' }).motivo).toContain('casos resolvidos');
    v.detetive70 = { ...estado70(v), feitos: [1, 2, 3].map(k => ({ id: 'x' + k, t: 0, como: 'certo' as const, titulo: 'x' })) };
    const r = agir(v, { acao: 'escritorio' }).vida;
    expect(degrau70(r)).toBe(2); expect(r.trabalho.atual!.empregador).toBe('o próprio escritório'); expect(r.financas.conta).toBeLessThan(v.financas.conta); expect(livroAtual70(r).sala).toBeGreaterThan(0);
  });
  it('o caso que o ano atravessa se fecha com texto e não ocupa o ano novo', () => {
    let v = agir(detetive('ano'), { acao: 'pegar' }).vida;
    v = avancarAno(v).vida;
    const d = v.detetive70!;
    expect(d.caso!.fim!.como).toBe('largou'); expect(d.livros).toHaveLength(1);
    if (degrau70(v) >= 0) expect(oferta70(v)).toBeTruthy();
  });
  it('não repete história enquanto houver outra', () => {
    const v = detetive('rep'), vistos: string[] = [];
    for (let k = 0; k < 14; k++) { const o = oferta70(v)!; expect(vistos).not.toContain(o.id); vistos.push(o.id); v.detetive70 = { ...estado70(v), n: o.n, feitos: [...estado70(v).feitos, { id: o.id, t: -1, como: 'certo', titulo: '' }] }; }
  });
  it('informantes custam por ano; a sucessão e o save de antes não quebram', () => {
    const v = agir(detetive('suc'), { acao: 'contratar' }).vida;
    expect(custoInformante70(v)).toBeGreaterThan(0);
    const c = JSON.parse(JSON.stringify(v)) as Vida;
    expect(c.detetive70).toEqual(v.detetive70);
    passarA70(c, v, 'x', 'x', v.t); expect(c.detetive70).toBeUndefined();
    delete v.detetive70; expect(estado70(v).rep).toBe(20); expect(oferta70(v)).toBeTruthy();
  });
});
