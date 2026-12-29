/** VIDA 74 · o ecossistema de cada empresa: o conteúdo bem escrito, vinte anos sem repetir, a época e o dinheiro no lugar. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar71';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { abrirNegocio, contratarFuncionario } from '../sistemas/negocio';
import { abrirEmpresa } from '../sistemas/empresas';
import { fundarEmpresa } from '../sistemas/empresas129';
import { SETORES_GRANDES } from '../dados/empresas129';
import { TIPOS_ECO74 } from '../dados/eco74';
import { TIPOS_DE_EMPRESA } from '../dados/empresas';
import { alvo43, emp43De, empresasAtivas43 } from '../v43/empresa/empresa43';
import { comum74, eco74 } from '../v74/empresa/registro74';
import { ctx74, gente74, obrasDe74, situacoes74, treinos74, type OpEco74 } from '../v74/empresa/eco74';
import { cabe74 } from '../v74/empresa/epoca74';
import type { Eco74 } from '../v74/empresa/formato74';
import type { Vida } from '../tipos';
import { PECAS74, pecasDaCena74 } from '../../ui/v74/desenho74';

const PASTA = join(__dirname, '../v74/empresa/dados');
// Um tipo só, para conferir enquanto se escreve: ECO=hotel npx vitest …
const SO = process.env.ECO?.split(',');
const TIPOS = [...TIPOS_ECO74].filter(t => !SO || SO.includes(t));
const LANC = import.meta.glob('../v74/empresa/dados/*.ts') as Record<string, () => Promise<unknown>>;
beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); await Promise.all(Object.entries(LANC).filter(([k]) => /comum/.test(k) || TIPOS.some(t => k.endsWith(`/${t}.ts`))).map(([, f]) => f())); }, 120000);

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const CHAVES = /^(cx|fama|mov|qual|renda|t|eu|hab|q|s|apelo|sempre|qf|sf|mesas|perdaf|perda)-?\d+$/;
const tudo = (E: Eco74): [string, string][] => [
  ...E.obras.map((o): [string, string] => [`obra ${o.id}`, `${o.obj} · ${o.r} · ${o.res}`]), ...Object.entries(E.ano).flatMap(([k, a]) => a.l.map((x): [string, string] => [`ano ${k}`, `${x.r} · ${x.res}`])),
  ...E.tarefas.map((x): [string, string] => ['tarefa', `${x.r} · ${x.res}`]), ...E.personas.map((x): [string, string] => ['persona', [x.jeito, ...x.fala, x.pede, x.botao, x.depois].join(' · ')]), ...E.papo.map((x): [string, string] => ['papo', x]),
  ...E.sit.map((x): [string, string] => [`sit ${x.id}`, [x.tit, x.txt, ...x.ops.flatMap(o => [o.r, o.res])].join(' · ')])
];

describe('VIDA 74 · o conteúdo das empresas', () => {
  it('todo tipo da lista tem o seu arquivo, e todo arquivo está na lista', () => {
    const arq = readdirSync(PASTA).map(x => x.replace('.ts', '')).filter(x => x !== 'comum').sort();
    expect(arq).toEqual([...TIPOS_ECO74].sort());
  });
  it.each(TIPOS)('%s: linhas inteiras, lugares, peças, ligações e quantidade para vinte anos', t => {
    const E = eco74(t)!, erros: string[] = [], lug = new Set(E.lugares.map(x => x[0]));
    const ef = (onde: string, x: string) => { for (const k of x.split(' ').filter(Boolean)) if (!CHAVES.test(k)) erros.push(`${onde}: efeito "${k}"`); };
    for (const [id, , cena] of E.lugares) for (const p of pecasDaCena74(cena, 99)) if (!PECAS74.has(p)) erros.push(`${id}: peça ${p}`);
    const ids = new Set(E.obras.map(o => o.id));
    if (ids.size !== E.obras.length) erros.push('obra com id repetido');
    for (const o of E.obras) { if (!lug.has(o.lugar)) erros.push(`obra ${o.id}: lugar ${o.lugar}`); if (o.pre && !ids.has(o.pre)) erros.push(`obra ${o.id}: pede ${o.pre}`); if (!o.r || !o.res || !o.ef) erros.push(`obra ${o.id} incompleta`); ef(o.id, o.ef); }
    for (const k of lug) { if (!E.ano[k]) erros.push(`sem ideias em ${k}`); if (!E.obras.some(o => o.lugar === k)) erros.push(`sem obras em ${k}`); }
    for (const [k, a] of Object.entries(E.ano)) { if (!lug.has(k)) erros.push(`ideias em lugar que não existe: ${k}`); if (a.l.length < 16) erros.push(`${k}: ${a.l.length} ideias`); for (const x of a.l) { if (!x.res || !x.ef) erros.push(`ano ${k}: ${x.r}`); ef(k, x.ef); } }
    for (const x of E.tarefas) { if (!x.res || !x.ef) erros.push(`tarefa: ${x.r}`); ef(x.r, x.ef); }
    for (const x of E.personas) { if (x.fala.length < 3 || !x.depois) erros.push(`persona: ${x.jeito}`); ef(x.jeito, x.ef); }
    const sids = new Set(E.sit.map(x => x.id)), conts = new Set(E.sit.map(x => x.cont).filter(Boolean));
    if (sids.size !== E.sit.length) erros.push('situação com id repetido');
    for (const x of E.sit) { if (x.cont && !sids.has(x.cont)) erros.push(`${x.id}: continua em ${x.cont}`); if (!!x.so !== conts.has(x.id)) erros.push(`${x.id}: continuação mal ligada`); if (x.ops.length < 2 || !x.txt) erros.push(`${x.id}: opções`); for (const o of x.ops) { if (!o.r || !o.res || !o.ef) erros.push(`${x.id}: ${o.r || 'opção vazia'}`); ef(x.id, o.ef); } }
    if (E.obras.length < 25) erros.push(`${E.obras.length} obras`); if (E.sit.length < 26) erros.push(`${E.sit.length} situações`); if (E.tarefas.length < 20) erros.push(`${E.tarefas.length} tarefas`); if (E.personas.length < 6) erros.push(`${E.personas.length} pessoas`);
    const vistos = new Map<string, string>();
    for (const [onde, x] of tudo(E)) { if (/undefined|\|\s*\||\{(?![nmoabc]\}|o[abc]\})/.test(x)) erros.push(`${onde}: ${x}`); if (/^(obra|ano|tarefa|sit)/.test(onde) && /\{[nmo]\}/.test(x) && onde !== 'tarefa') erros.push(`${onde}: {n} fora do lugar · ${x}`); for (const f of x.split(' · ').filter(y => y.length > 34)) { const v = vistos.get(f); if (v) erros.push(`repetido (${v} e ${onde}): ${f}`); vistos.set(f, onde); } }
    expect(erros).toEqual([]);
  });
  it('nenhuma frase é dividida entre dois tipos de empresa', () => {
    const de = new Map<string, string>(), erros: string[] = [];
    for (const t of TIPOS) for (const [, x] of tudo(eco74(t)!)) for (const f of x.split(' · ').filter(y => y.length > 34)) { const v = de.get(f); if (v && v !== t) erros.push(`${v} e ${t}: ${f}`); de.set(f, t); }
    expect(erros).toEqual([]);
  });
  it('em cada época sobra o bastante, e nada fora do tempo', () => {
    const pouco: string[] = [];
    for (const t of TIPOS) { const E = eco74(t)!; for (const ano of [1955, 1975, 1995]) { const n = E.sit.filter(x => cabe74([x.tit, x.txt, ...x.ops.flatMap(o => [o.r, o.res])].join(' '), ano, true)).length, i = Object.values(E.ano).flatMap(a => a.l).filter(x => cabe74(`${x.r} ${x.res}`, ano, true)).length; if (n < 14 || i < 45) pouco.push(`${t} ${ano}: ${n} situações, ${i} ideias`); } }
    // Os tipos que só existem hoje podem ter pouco antes; os outros, não.
    expect(pouco.filter(x => !/^(tecnologia|semicondutores|aeroespacial|loja_online|consultoria_ti)/.test(x))).toEqual([]);
    expect(cabe74('Fazer um site', 1980, true)).toBe(false); expect(cabe74('Fazer um cardápio de 1998', 1990, true)).toBe(false);
  });
});

// A mesma vida serve de base a todos os tipos: vivê-la de novo, quarenta anos por empresa, era quase todo o tempo do teste.
const BASES = new Map<number, Vida>();
const base = (s: number): Vida => { if (!BASES.has(s)) BASES.set(s, adulto(40, { semente: s, municipioId: 'belo-horizonte-mg' })); return structuredClone(BASES.get(s)!); };
function dono(tipo: string, s: number, ano = 2024): { v: Vida; chave: string } {
  // O estúdio de gravação é a empresa do patrimônio; o de foto e vídeo, o negócio de quem trabalha nele.
  const doPatrimonio = tipo === 'estudio_som' ? 'estudio' : tipo, patrim = tipo !== 'estudio' && TIPOS_DE_EMPRESA.some(t => t.id === doPatrimonio);
  const v0 = base(s), grande = SETORES_GRANDES.find(g => g.id === tipo); const i = v0.t - v0.eu.tNasc; v0.t = ano * 12 + 3; v0.eu.tNasc = v0.t - i;
  const v = transacao(v0, (x, r) => { x.trabalho.atual = undefined; x.educacao.matricula = undefined; x.financas.conta += grande ? 9e11 : 9e6; if (grande) { fundarEmpresa(x, tipo as never, grande.itens.find(it => !it.requer)!.id, false); const e = x.financas.empresas![x.financas.empresas!.length - 1]; e.estado = 'saudavel' as never; } else if (patrim) { abrirEmpresa(x, doPatrimonio as never, false); const e = x.financas.empresas![x.financas.empresas!.length - 1]; e.estado = 'saudavel' as never; e.equipe = Math.max(8, e.equipe); } else { abrirNegocio(x, criarRng(s), tipo as never); for (let k = 0; k < 3; k++) contratarFuncionario(x, r, 'experiente'); } x.momento = null; }).vida;
  return { v, chave: empresasAtivas43(v)[0].chave };
}
/** Um dono que faz de tudo, ano após ano (só o calendário anda: a economia do jogo é testada à parte). */
export function vinteAnos(tipo: string, s: number, anos = 20) {
  let { v, chave } = dono(tipo, s), erros = 0; const frases: string[] = [], porAno: number[] = []; // eslint-disable-line prefer-const
  for (let a = 0; a < anos; a++) {
    let n = 0;
    const faz = (op: Record<string, unknown>) => { const A = P({ o: 'eco74', chave, ...op } as OpEco74 as never); if (!podeTentar(disponibilidade(v, A))) return; const r = executar(v, A); v = r.vida; n++; const t = String((r as { mensagem?: string; resultado?: string }).mensagem ?? ''); if (t) frases.push(t); };
    const c = () => ctx74(v, chave)!;
    { const al = alvo43(v, chave)!; if (al.n) al.n.caixa = 4e6; else al.e!.caixa = Math.max(4e7, al.e!.investido * 5); }
    for (const x of situacoes74(c())) faz({ acao: 'sit', id: x.id, k: a % x.ops.length });
    (c().s.prep?.vida ?? []).forEach((_, i) => faz({ acao: 'vida', i, k: a % 2 }));
    for (const [l] of c().E.lugares) { const i = c().s.prep?.of[l]?.[0]; if (i !== undefined) faz({ acao: 'ano', lugar: l, i }); const o = obrasDe74(c(), l)[0]; if (o) faz({ acao: 'obra', id: o.id }); }
    const G = gente74(c()); G.forEach((q, k) => { faz({ acao: 'conversar', quem: q.g.id }); faz({ acao: 'vontade', quem: q.g.id }); faz({ acao: 'folga', quem: q.g.id }); const t = treinos74(c(), q)[0]; if (t !== undefined) faz({ acao: 'treino', quem: q.g.id, i: t }); if (!k) { faz({ acao: 'tarefa', quem: q.g.id, i: c().s.prep!.tar[0] }); faz({ acao: 'gesto', quem: q.g.id, i: c().s.prep!.ges[0] }); if (G[1]) faz({ acao: 'dupla', quem: q.g.id, com: G[1].g.id }); } });
    if (!n) erros++;
    porAno.push(n);
    v = transacao(v, x => { x.t += 12; }).vida;
  }
  return { v, chave, frases, porAno, erros };
}

describe('VIDA 74 · vinte anos cuidando da empresa', () => {
  it.each(TIPOS)('%s: muito o que fazer todo ano, e nenhuma história repetida', t => {
    const r = vinteAnos(t, 741), s = emp43De(r.v, r.chave)!.eco74!;
    expect(Math.min(...r.porAno), r.porAno.join(' ')).toBeGreaterThanOrEqual(8);
    const hist = s.livro.map(x => x.res).filter(x => x.length > 30);
    expect(hist.filter((x, i) => hist.indexOf(x) !== i)).toEqual([]);
    for (const [k, l] of Object.entries(s.u)) expect(new Set(l).size, k).toBe(l.length);
    expect(JSON.stringify(s).length).toBeLessThan(26000);
  }, 120000);
  it('a mesma vida, o mesmo ano: as ofertas não mudam ao reabrir a tela; e o que mexe na empresa aparece nela', () => {
    if (SO) return;
    const { v, chave } = dono('oficina', 742), a = JSON.stringify(ctx74(v, chave)!.s.prep), b = JSON.stringify(ctx74(structuredClone(v), chave)!.s.prep);
    expect(a).toBe(b); expect(emp43De(v, chave)!.marcos).toEqual([]);
    const c = ctx74(v, chave)!, n = alvo43(v, chave)!.n!; n.caixa = 9e5;
    const o = obrasDe74(c, 'patio')[0], r = executar(v, P({ o: 'eco74', chave, acao: 'obra', id: o.id })).vida;
    expect(alvo43(r, chave)!.n!.caixa!).toBeLessThan(9e5);
    expect(podeTentar(disponibilidade(r, P({ o: 'eco74', chave, acao: 'obra', id: obrasDe74(ctx74(r, chave)!, 'patio')[0].id })))).toBe(false);
    expect(comum74().vida.length).toBeGreaterThan(30);
  });
});
