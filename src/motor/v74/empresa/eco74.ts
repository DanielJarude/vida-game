/**
 * VIDA 74 · O ECOSSISTEMA DA EMPRESA: cada tipo tem os seus lugares, as suas obras, a sua gente e as suas situações. Nada
 * com história se repete numa mesma empresa: cada linha usada fica anotada. O efeito cai no que a empresa já tem (o caixa, o
 * movimento ou a qualidade, a reputação), com um teto por ano: fazer muito rende, mas não fura a economia do jogo.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idadePessoa } from '../../nucleo';
import { dinheiroCurto } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { donoIntegral, pagarPeloCaixa, tetoDoMovimento } from '../../sistemas/negocio';
import { paisDaVida } from '../../mundo/vida';
import { anoQueFecha42, anoTemporada42, nome42 } from '../../v42/comum42';
import { alvo43, baseDoDinheiro43, emp43De, empresasAtivas43, type Alvo43 } from '../../v43/empresa/empresa43';
import { TIPOS_ECO74 } from '../../dados/eco74';
import { comum74, eco74 } from './registro74';
import type { Eco74, Linha74, Obra74, Persona74, Sit74 } from './formato74';
import type { Est74, Gente74 } from './estado74';
import { cabe74 } from './epoca74';

export type OpEco74 = { o: 'eco74'; chave: string } & (
  | { acao: 'sit'; id: string; k: number } | { acao: 'obra'; id: string } | { acao: 'ano'; lugar: string; i: number }
  | { acao: 'conversar' | 'vontade' | 'folga'; quem: string } | { acao: 'chamar' } | { acao: 'tarefa' | 'gesto' | 'treino'; quem: string; i: number }
  | { acao: 'dupla'; quem: string; com: string } | { acao: 'vida'; i: number; k: number });

/** O estúdio de foto e vídeo (negócio de dono) e o de gravação (empresa do patrimônio) têm o mesmo nome no jogo: aqui são dois. */
export const tipoDe74 = (a: Alvo43): string => String(a.n?.tipo ?? (a.e?.tipo === 'estudio' ? 'estudio_som' : a.e?.tipo) ?? '');
export const temEco74 = (a: Alvo43): boolean => TIPOS_ECO74.has(tipoDe74(a));

/* ------------------------------------------------------------------ a gente */

const REAL = /casar|noiv|bebê|perdeu alguém|\bpai\b|irmão|filh|avô|padrinho|primeiro amor|amor antigo|\bex\b/i;
const jovem = (s: string) => s.split(' ')[0];
export interface Quem74 { g: Gente74; nome: string; curto: string; gen?: 'masculino' | 'feminino'; idade: number; persona: Persona74; papel: string; real: boolean }

/** Quanta gente há para conhecer. As grandes (com corporação) não contam a equipe em `equipe`, que fica em zero: há sempre gente de sobra. */
export const quantos74 = (a: Alvo43): number => (a.e!.corp ? 999 : a.e!.equipe);
/** Quem trabalha ali: no negócio de dono, a equipe de verdade; na empresa do patrimônio, quem você conhece pelo nome. */
export function acertarGente74(v: Vida, a: Alvo43, E: Eco74, s: Est74, ano: number): void {
  const nova = (id: string): Gente74 => { const u = (s.u.persona ??= []); const l = E.personas.map((_, i) => i), livres = l.filter(i => !u.includes(i)); const cand = livres.length ? livres : l.filter(i => !s.g.some(x => x.persona === i)); const p = (cand.length ? cand : l)[Math.floor(rngDe(v.id, 'eco74_persona', a.chave, id).next() * (cand.length || l.length))]; if (!u.includes(p)) u.push(p); return { id, t0: ano, persona: p, an: 62, conv: livres.length ? 0 : 3, sabe: [] }; };
  if (a.n) {
    const eq = (a.n.equipe ?? []).filter(f => v.pessoas[f.pessoaId]?.vivo);
    s.g = [...s.g.filter(g => eq.some(f => f.pessoaId === g.id))];
    for (const f of eq.slice(0, 8)) if (!s.g.some(g => g.id === f.pessoaId)) s.g.push(nova(f.pessoaId));
    return;
  }
  const quer = Math.min(3, Math.max(0, quantos74(a)));
  while (s.g.length < quer) chegar74(v, a, s, nova);
}
function chegar74(v: Vida, a: Alvo43, s: Est74, nova: (id: string) => Gente74): Gente74 {
  const n = (s.f.chegaram = (s.f.chegaram ?? 0) + 1), id = `e74_${a.chave.replace(/[^a-z0-9]/gi, '')}_${n}`, r = rngDe(v.id, id);
  const gen = r.chance(0.5) ? 'masculino' as const : 'feminino' as const, idade = 22 + Math.floor(r.next() * 32);
  const papel = [0, 1, 2].find(p => !s.g.some(g => g.papel === p)) ?? 1 + (n % 2);
  const g: Gente74 = { ...nova(id), nome: nome42(v, id, idade, gen), gen, idade, papel };
  s.g.push(g);
  return g;
}
export function quem74(v: Vida, a: Alvo43, E: Eco74, g: Gente74): Quem74 {
  const p = v.pessoas[g.id], f = a.n?.equipe?.find(x => x.pessoaId === g.id), nome = p?.nome ?? g.nome ?? 'Alguém';
  return { g, nome, curto: jovem(nome), gen: (p?.genero ?? g.gen) as Quem74['gen'], idade: p ? idadePessoa(v, p) : (g.idade ?? 30) + (anoTemporada42(v) - g.t0), persona: E.personas[g.persona] ?? E.personas[0], papel: f?.funcao ?? E.papeis[g.papel ?? 1], real: !!p };
}
const fem = (q?: Quem74) => q?.gen === 'feminino';
const nomear = (t: string, n?: Quem74, m?: Quem74) => t.replace(/\{n\}/g, n?.curto ?? 'alguém').replace(/\{m\}/g, m?.curto ?? 'você').replace(/\{o\}/g, fem(n) ? 'a' : 'o');

/* ------------------------------------------------------------------ o estado e o que o ano oferece */

const usado = (s: Est74, k: string) => (s.u[k] ??= []);
export interface Ctx74 { v: Vida; a: Alvo43; E: Eco74; s: Est74; ano: number; br: boolean }
const marcas = (t: string) => [...new Set([...t.matchAll(/\{([abc])\}/g)].map(m => m[1]))];
const tudoDe = (x: Sit74) => [x.tit, x.txt, ...x.ops.flatMap(o => [o.r, o.res])].join(' ');

/** O ecossistema daquela empresa, neste ano. Precisa do conteúdo carregado (a tela o busca antes de abrir). */
export function ctx74(v: Vida, chave: string, ano = anoTemporada42(v)): Ctx74 | undefined {
  const a = alvo43(v, chave), E = a && eco74(tipoDe74(a));
  if (!a || !E) return undefined;
  const x = emp43De(v, chave, ano)!;
  const s = (x.eco74 ??= { ano0: ano, o: [], u: {}, f: {}, g: [], volta: [], livro: [], renda: 0 });
  const c: Ctx74 = { v, a, E, s, ano, br: paisDaVida(v) === 'BR' };
  acertarGente74(v, a, E, s, ano);
  if (s.prep?.ano !== ano) preparar74(c);
  return c;
}
const cabe = (c: Ctx74, t: string) => cabe74(t, c.ano, c.br);
function sobram(c: Ctx74, k: string, l: readonly (Linha74 | string)[], extra?: (t: string) => boolean): number[] {
  const u = usado(c.s, k);
  return l.map((_, i) => i).filter(i => { if (u.includes(i)) return false; const x = l[i], t = typeof x === 'string' ? x : `${x.r} ${x.res}`; return cabe(c, t) && (!extra || extra(t)); });
}
function preparar74(c: Ctx74): void {
  const { v, a, E, s, ano } = c, r = rngDe(v.id, 'eco74_ano', a.chave, ano);
  const tira = (l: number[], n: number) => { const m = [...l], o: number[] = []; while (m.length && o.length < n) o.push(m.splice(Math.floor(r.next() * m.length), 1)[0]); return o; };
  /* as situações: as que voltam têm a vez; depois, as que pedem tempo de casa pesam mais */
  const anos = ano - s.ano0, vistas = usado(s, 'sit'), pos = (id: string) => E.sit.findIndex(x => x.id === id);
  const pode = (x: Sit74) => { const m = marcas(tudoDe(x)); return !vistas.includes(pos(x.id)) && x.min <= anos && (m.length <= 1 ? m.length <= s.g.length : m.length <= s.g.length) && cabe(c, tudoDe(x)); };
  const sit: string[] = [], quantas = E.sit.length > 45 || (ano - s.ano0) % (E.sit.length < 32 ? 3 : 2) === 0 ? 2 : 1;
  for (const w of [...s.volta].filter(w => w.ano <= ano)) { const x = E.sit[pos(w.id)]; s.volta = s.volta.filter(y => y !== w); if (x && pode(x) && sit.length < quantas) sit.push(x.id); }
  const l = E.sit.filter(x => !x.so && pode(x));
  while (sit.length < quantas && l.length) { const pesos = l.map(x => (x.min ? 3 : 1)); let z = r.next() * pesos.reduce((p, q) => p + q, 0), i = 0; while ((z -= pesos[i]) > 0 && i < l.length - 1) i++; sit.push(l.splice(i, 1)[0].id); }
  const of: Record<string, number[]> = {};
  const lug = [...E.lugares.map(x => x[0])].filter(k => E.ano[k]);
  // Nem todo lugar tem novidade todo ano: assim o ano muda de cara, e as ideias duram.
  const folga = tira(lug.map((_, i) => i), Math.max(0, lug.length - 4)).map(i => lug[i]);
  for (const k of lug) if (!folga.includes(k)) of[k] = tira(sobram(c, `ano_${k}`, E.ano[k].l, t => marcas(t).length <= s.g.length), 3);
  const C = comum74(), vida: NonNullable<Est74['prep']>['vida'] = [];
  const ja = usado(s, 'vida'), ordem = [...s.g].sort((p, q) => (s.f[`vida_${p.id}`] ?? 0) - (s.f[`vida_${q.id}`] ?? 0));
  for (const g of ordem.slice(0, Math.min(ano % 2 ? 2 : 1, Math.ceil(s.g.length / 2)))) {
    const q = quem74(v, a, E, g), i = tira(C.vida.map((_, k) => k).filter(k => { const x = C.vida[k], t = [x.txt, ...x.ops.flatMap(o => [o.r, o.res])].join(' '); return !ja.includes(k) && cabe(c, t) && !(q.real && REAL.test(t)) && !(s.g.length < 2 && t.includes('{m}')) && !(t.includes('vinte anos de') && ano - g.t0 < 20); }), 1)[0];
    if (i === undefined) continue;
    ja.push(i); s.f[`vida_${g.id}`] = ano;
    vida.push({ i, q: g.id, ...(s.g.length > 1 ? { m: s.g.find(y => y !== g)!.id } : {}) });
  }
  s.prep = { ano, sit, of, tar: tira(sobram(c, 'tar', E.tarefas), 3), ges: tira(sobram(c, 'ges', C.gestos), 3), vida };
}

/* ------------------------------------------------------------------ os efeitos */

type Ef = Record<string, number>;
const ler = (t: string): Ef => { const e: Ef = {}; for (const p of t.split(' ')) { const m = /^([a-z]+)(-?\d+)$/.exec(p); if (m) e[m[1]] = (e[m[1]] ?? 0) + Number(m[2]); } return e; };
const inteiro = (x: number) => (x > 0 ? Math.max(1, Math.round(x)) : x < 0 ? Math.min(-1, Math.round(x)) : 0);
/** Um "mil" do conteúdo é uma fração do que a empresa fatura: vale para a barraca e para a montadora. */
const emDinheiro = (a: Alvo43, mil: number) => { const x = baseDoDinheiro43(a) * mil * 0.0018, m = Math.abs(x) >= 1e6 ? 1e4 : Math.abs(x) >= 1e4 ? 100 : 10; return Math.round(x / m) * m; };
export const custo74 = (a: Alvo43, c: number) => emDinheiro(a, c * 1.5);
const soma = (e: Ef, ...k: string[]) => k.reduce((t, x) => t + (e[x] ?? 0), 0);
const partes = (a: Alvo43, ef: string) => {
  const e = ler(ef), qual = soma(e, 'q', 'qf', 'qual', 'sf') * 0.5 + soma(e, 'sempre') * 0.3, mov = soma(e, 'apelo', 's', 'mov') * 0.35 + soma(e, 'mesas') * 0.5 + soma(e, 'sempre') * 0.3;
  // O negócio de dono não tem "qualidade" à parte: ela aparece no movimento.
  return { e, cx: emDinheiro(a, (e.cx ?? 0) + ((e.perdaf ?? 0) * 2) - (e.perda ?? 0)), rep: inteiro(soma(e, 'fama') * 0.35), mov: inteiro(a.n ? mov + qual : mov), qual: a.n ? 0 : inteiro(qual), renda: e.renda ?? 0 };
};
export function dizer74(c: Ctx74, ef: string, q?: Quem74): string {
  const p = partes(c.a, ef), o: string[] = [];
  if (p.cx) o.push(`Caixa ${p.cx > 0 ? '+' : '−'}${dinheiroCurto(Math.abs(p.cx))}`);
  if (p.rep) o.push(`a fama ${p.rep > 0 ? 'sobe' : 'cai'}`); if (p.mov) o.push(`o movimento ${p.mov > 0 ? 'cresce' : 'cai'}`); if (p.qual) o.push(`a qualidade ${p.qual > 0 ? 'sobe' : 'cai'}`);
  if (p.renda) o.push(p.renda > 0 ? 'rende todo ano' : 'custa um pouco todo ano');
  if (p.e.t) o.push(`a equipe ${p.e.t > 0 ? 'se anima' : 'desanima'}`); if (p.e.eu && q) o.push(`${q.curto} ${p.e.eu > 0 ? 'se anima' : 'se cansa'}`); if (p.e.hab && q) o.push(`${q.curto} aprende`);
  const t = o.join('; '); return t ? t[0].toUpperCase() + t.slice(1) : 'Só pela história';
}
const TETO = { mov: 9, rep: 9, qual: 7 };
function aplicar74(c: Ctx74, ef: string, q?: Quem74): void {
  const { v, a, s, ano } = c, p = partes(a, ef);
  if (s.ganho?.ano !== ano) s.ganho = { ano, mov: 0, rep: 0, qual: 0, cx: 0 };
  const g = s.ganho, teto = (k: 'mov' | 'rep' | 'qual', x: number) => { if (x <= 0) return x; const d = Math.min(x, Math.max(0, TETO[k] - g[k])); g[k] += d; return d; };
  const mov = teto('mov', p.mov), rep = teto('rep', p.rep), qual = teto('qual', p.qual);
  let cx = p.cx; if (cx > 0) { cx = Math.min(cx, Math.max(0, Math.round(baseDoDinheiro43(a) * 0.08) - g.cx)); g.cx += cx; }
  if (a.n) {
    const n = a.n;
    if (mov) { n.clientela = Math.round(clamp(n.clientela + mov, 0, tetoDoMovimento(n, v))); const e = donoIntegral(v) === n ? v.trabalho.atual : undefined; if (e && e.clientela !== undefined) e.clientela = Math.round(clamp(e.clientela + mov, 0, tetoDoMovimento(n, v))); }
    if (rep) n.reputacao = Math.round(clamp((n.reputacao ?? 40) + rep));
    if (cx > 0) n.caixa = (n.caixa ?? 0) + cx; else if (cx < 0) pagarPeloCaixa(v, n, -cx);
  } else {
    const e = a.e!;
    e.reputacao = Math.round(clamp(e.reputacao + rep + mov * 0.5)); e.qualidade = Math.round(clamp(e.qualidade + qual + mov * 0.3)); e.caixa += cx;
  }
  s.renda = clamp(s.renda + p.renda, 0, 60);
  for (const x of s.g) mexer(c, x, (p.e.t ?? 0) + (q?.g === x ? p.e.eu ?? 0 : 0));
}
function mexer(c: Ctx74, g: Gente74, d: number): void {
  if (!d) return;
  g.an = Math.round(clamp(g.an + d));
  const vin = c.v.vinculos[g.id]; if (vin) vin.proximidade = Math.round(clamp(vin.proximidade + d / 4));
}

/* ------------------------------------------------------------------ o que dá para fazer */

const feito = (c: Ctx74, k: string) => c.s.f[k] === c.ano;
const caixaDe = (a: Alvo43) => (a.n ? a.n.caixa ?? 0 : a.e!.caixa);
function podePagar(c: Ctx74, custo: number): Veredito { const falta = custo - caixaDe(c.a); return custo > 0 && falta > 0 ? bloqueio('requisito', `Faltam ${dinheiroCurto(falta)} no caixa da empresa.`) : PERMITIDO; }
const jaFoi = (t = 'Já foi feito neste ano.') => bloqueio('incompativel', t);
export const obrasDe74 = (c: Ctx74, lugar: string): Obra74[] => c.E.obras.filter(o => o.lugar === lugar && !c.s.o.includes(o.id) && (!o.pre || c.s.o.includes(o.pre)) && cabe(c, `${o.r} ${o.res}`));
export const gente74 = (c: Ctx74): Quem74[] => c.s.g.map(g => quem74(c.v, c.a, c.E, g));
export const temConversa74 = (c: Ctx74, q: Quem74): boolean => !feito(c, `conv_${q.g.id}`);
export const treinos74 = (c: Ctx74, q: Quem74): number[] => c.E.treino.map((_, i) => i).filter(i => !q.g.sabe.includes(i));
export const custoTreino74 = (c: Ctx74, q: Quem74) => custo74(c.a, 2 + q.g.sabe.length);
export function situacoes74(c: Ctx74): { id: string; tit: string; txt: string; ops: { r: string; ef: string }[] }[] {
  return (c.s.prep?.sit ?? []).filter(id => !usado(c.s, 'sit').includes(c.E.sit.findIndex(x => x.id === id))).flatMap(id => { const x = c.E.sit.find(y => y.id === id); return x ? [{ id, tit: citar(c, x, x.tit), txt: citar(c, x, x.txt), ops: x.ops.map(o => ({ r: citar(c, x, o.r), ef: o.ef })) }] : []; });
}
/** {a} {b} {c}: gente diferente a cada situação, sempre a mesma dentro dela. */
function citar(c: Ctx74, x: Sit74, t: string): string {
  const l = gente74(c), d = l.length ? Math.floor(rngDe(c.v.id, 'eco74_quem', c.a.chave, x.id).next() * l.length) : 0, m = marcas(tudoDe(x)).sort();
  return t.replace(/\{([abc])\}/g, (_, k: string) => l[(d + m.indexOf(k)) % Math.max(1, l.length)]?.curto ?? 'alguém').replace(/\{o([abc])\}/g, (_, k: string) => (fem(l[(d + m.indexOf(k)) % Math.max(1, l.length)]) ? 'a' : 'o'));
}
const alguem = (c: Ctx74, t: string, semente: string) => { const l = gente74(c); return t.replace(/\{([abc])\}/g, (_, k: string) => l[(Math.floor(rngDe(c.v.id, 'eco74_al', semente).next() * l.length) + 'abc'.indexOf(k)) % Math.max(1, l.length)]?.curto ?? 'alguém'); };
export const textoVida74 = (c: Ctx74, i: number): { q: Quem74; txt: string; ops: { r: string; ef: string }[]; r?: string } | undefined => {
  const m = c.s.prep?.vida[i], q = m && gente74(c).find(x => x.g.id === m.q), x = m && comum74().vida[m.i];
  if (!m || !q || !x) return undefined;
  const o = gente74(c).find(y => y.g.id === m.m);
  return { q, txt: nomear(x.txt, q, o), ops: x.ops.map(z => ({ r: nomear(z.r, q, o), ef: z.ef })), r: m.r };
};
export const textoCom74 = (t: string, q: Quem74) => nomear(t, q);

export function disponibilidadeEco74(v: Vida, op: OpEco74): Veredito {
  const a = alvo43(v, op.chave);
  if (!a) return bloqueio('requisito', 'Só para a empresa em que você manda.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Preso, quem decide é quem ficou tocando.');
  const c = ctx74(v, op.chave);
  if (!c) return bloqueio('impossivel', 'Os detalhes da empresa ainda estão chegando.');
  const s = c.s, p = s.prep!;
  if (op.acao === 'sit') { const x = c.E.sit.find(y => y.id === op.id); return !x || !p.sit.includes(op.id) || !x.ops[op.k] ? bloqueio('impossivel', 'Isso não está em cima da mesa.') : usado(s, 'sit').includes(c.E.sit.indexOf(x)) ? jaFoi('Já foi resolvido.') : podePagar(c, Math.max(0, -partes(a, x.ops[op.k].ef).cx)); }
  if (op.acao === 'obra') { const o = c.E.obras.find(y => y.id === op.id); return !o || !obrasDe74(c, o.lugar).includes(o) ? bloqueio('impossivel', 'Essa obra não cabe agora.') : feito(c, `obra_${o.lugar}`) ? jaFoi('Uma obra por vez neste lugar: a próxima, no ano que vem.') : podePagar(c, custo74(a, o.c)); }
  if (op.acao === 'ano') return !p.of[op.lugar]?.includes(op.i) ? bloqueio('impossivel', 'Isso não é deste ano.') : feito(c, `ano_${op.lugar}`) ? jaFoi() : podePagar(c, Math.max(0, -partes(a, c.E.ano[op.lugar].l[op.i].ef).cx));
  if (op.acao === 'vida') return !p.vida[op.i] ? bloqueio('impossivel', 'Isso já passou.') : p.vida[op.i].r ? jaFoi() : PERMITIDO;
  if (op.acao === 'chamar') return !a.e || s.g.length >= 6 ? bloqueio('impossivel', 'Você já conhece a equipe mais próxima.') : quantos74(a) <= s.g.length ? bloqueio('requisito', 'A equipe toda você já conhece pelo nome.') : feito(c, 'chamar') ? jaFoi('Uma pessoa por ano.') : PERMITIDO;
  const q = gente74(c).find(x => x.g.id === op.quem);
  if (!q) return bloqueio('impossivel', 'Essa pessoa não trabalha mais aqui.');
  switch (op.acao) {
    case 'conversar': return temConversa74(c, q) ? PERMITIDO : jaFoi('Vocês já conversaram neste ano.');
    case 'vontade': return q.g.realizou ? jaFoi('Isso já foi feito.') : q.g.conv < 2 ? bloqueio('requisito', 'Ainda não contou o que quer.') : podePagar(c, custo74(a, q.persona.custo));
    case 'folga': return feito(c, `folga_${q.g.id}`) ? jaFoi('A folga deste ano já foi.') : PERMITIDO;
    case 'tarefa': return feito(c, 'tarefa') ? jaFoi('Um pedido desses por ano.') : p.tar.includes(op.i) ? PERMITIDO : bloqueio('impossivel', 'Isso não é deste ano.');
    case 'gesto': return feito(c, 'gesto') ? jaFoi('Um agrado por ano.') : p.ges.includes(op.i) ? PERMITIDO : bloqueio('impossivel', 'Isso não é deste ano.');
    case 'treino': return !treinos74(c, q).includes(op.i) ? jaFoi('Isso já sabe.') : feito(c, `treino_${q.g.id}`) ? jaFoi('Uma coisa por ano.') : podePagar(c, custoTreino74(c, q));
    default: return feito(c, 'dupla') ? jaFoi('Uma dupla por ano.') : op.acao === 'dupla' && op.com !== op.quem && s.g.some(g => g.id === op.com) ? PERMITIDO : bloqueio('impossivel', 'Falta a outra pessoa.');
  }
}

/* ------------------------------------------------------------------ fazer */

function contar(c: Ctx74, tit: string, res: string, diario = false): string {
  c.s.livro.push({ ano: c.ano, tit, res });
  if (c.s.livro.length > 60) c.s.livro.splice(0, c.s.livro.length - 60);
  if (diario) escrever(c.v, { texto: `${c.a.nome}: ${res}`, relevancia: 'cotidiano', tema: 'trabalho' });
  return res;
}
const pagar = (c: Ctx74, custo: number) => { if (custo <= 0) return; if (c.a.n) pagarPeloCaixa(c.v, c.a.n, custo); else c.a.e!.caixa -= custo; };
function tirar(c: Ctx74, k: string, l: readonly (Linha74 | string)[], quem: string): number | undefined {
  const m = sobram(c, k, l), i = m[Math.floor(rngDe(c.v.id, 'eco74_tira', k, c.a.chave, c.ano, quem).next() * m.length)];
  if (i !== undefined) usado(c.s, k).push(i);
  return i;
}
export function fazerEco74(v: Vida, op: OpEco74): string {
  const c = ctx74(v, op.chave)!, { a, E, s, ano } = c, p = s.prep!, C = comum74();
  switch (op.acao) {
    case 'sit': {
      const x = E.sit.find(y => y.id === op.id)!, o = x.ops[op.k], res = citar(c, x, o.res), tit = citar(c, x, x.tit);
      usado(s, 'sit').push(E.sit.indexOf(x)); if (x.cont) s.volta.push({ id: x.cont, ano: ano + (x.em ?? 3) });
      aplicar74(c, o.ef);
      return contar(c, tit, res, true);
    }
    case 'obra': { const o = E.obras.find(y => y.id === op.id)!; s.f[`obra_${o.lugar}`] = ano; pagar(c, custo74(a, o.c)); s.o.push(o.id); aplicar74(c, o.ef); if (a.e) a.e.ativos += Math.round(custo74(a, o.c) * 0.6); return contar(c, o.r, o.res); }
    case 'ano': { const x = E.ano[op.lugar].l[op.i]; s.f[`ano_${op.lugar}`] = ano; usado(s, `ano_${op.lugar}`).push(op.i); aplicar74(c, x.ef); return contar(c, x.r, alguem(c, x.res, x.r)); }
    case 'vida': { const m = p.vida[op.i], l = gente74(c), q = l.find(y => y.g.id === m.q)!, o = C.vida[m.i].ops[op.k]; m.r = nomear(o.res, q, l.find(y => y.g.id === m.m)); aplicar74(c, o.ef, q); return contar(c, q.nome, m.r); }
    case 'chamar': { s.f.chamar = ano; const antes = s.g.length, g = chegar74(v, a, s, id => { const u = usado(s, 'persona'), i = E.personas.findIndex((_, k) => !u.includes(k)), k = i >= 0 ? i : (antes * 5) % E.personas.length; if (i >= 0) u.push(i); return { id, t0: ano, persona: k, an: 58, conv: i >= 0 ? 0 : 3, sabe: [] }; }); const q = quem74(v, a, E, g); return `${q.nome}: ${q.papel}. ${q.persona.jeito}.`; }
  }
  const q = gente74(c).find(x => x.g.id === op.quem)!, g = q.g;
  switch (op.acao) {
    case 'conversar': {
      s.f[`conv_${g.id}`] = ano; mexer(c, g, 9);
      if (g.conv < 3 && q.persona.fala[g.conv]) return nomear(q.persona.fala[g.conv++], q);
      g.conv++;
      const i = tirar(c, 'papo', E.papo, g.id); if (i !== undefined) return nomear(E.papo[i], q);
      const j = tirar(c, 'papoc', C.papo, g.id); if (j !== undefined) return nomear(C.papo[j], q);
      return `Vocês falaram do ano. ${q.curto} ${g.an >= 60 ? 'está bem aqui' : 'anda pensando em sair'}.`;
    }
    case 'vontade': g.realizou = true; pagar(c, custo74(a, q.persona.custo)); aplicar74(c, q.persona.ef, q); return contar(c, q.nome, nomear(q.persona.depois, q), true);
    case 'folga': { s.f[`folga_${g.id}`] = ano; mexer(c, g, 13); const i = tirar(c, 'folga', C.folga, g.id); return i === undefined ? `${q.curto} descansou três semanas.` : nomear(C.folga[i], q); }
    case 'tarefa': { const x = E.tarefas[op.i]; s.f.tarefa = ano; usado(s, 'tar').push(op.i); aplicar74(c, x.ef, q); return contar(c, nomear(x.r, q), nomear(x.res, q)); }
    case 'gesto': { const x = C.gestos[op.i]; s.f.gesto = ano; usado(s, 'ges').push(op.i); aplicar74(c, x.ef, q); return contar(c, nomear(x.r, q), nomear(x.res, q)); }
    case 'treino': { pagar(c, custoTreino74(c, q)); s.f[`treino_${g.id}`] = ano; g.sabe.push(op.i); aplicar74(c, 'qual2 eu4', q); return `${q.curto} aprendeu: ${E.treino[op.i].toLowerCase()}. Já são ${g.sabe.length} de ${E.treino.length}.`; }
    default: { const m = gente74(c).find(x => x.g.id === (op as { com: string }).com)!; s.f.dupla = ano; mexer(c, g, 5); mexer(c, m.g, 5); const i = tirar(c, 'dupla', C.duplas, g.id); if (i === undefined) return `${q.curto} e ${m.curto} já se conhecem de todos os jeitos.`; aplicar74(c, C.duplas[i].res); return contar(c, `${q.curto} e ${m.curto}`, nomear(C.duplas[i].r, q, m)); }
  }
}
registrarExtra38(['eco74'], disponibilidadeEco74 as never, fazerEco74 as never);

/* ------------------------------------------------------------------ a virada do ano (só números: não precisa do conteúdo) */

registrarGanchoDoAno39(v => {
  const ano = anoQueFecha42(v);
  for (const a of empresasAtivas43(v)) {
    const x = v.c43?.emp[a.chave], s = x?.eco74;
    if (!x || !s) continue;
    if (s.renda) { const d = emDinheiro(a, s.renda * 0.5); if (a.n) a.n.caixa = (a.n.caixa ?? 0) + d; else a.e!.caixa += d; }
    const saem: string[] = [];
    for (const g of s.g) { g.an = Math.round(clamp(g.an - 5)); if (a.e && (g.an < 20 || (g.idade ?? 0) + (ano - g.t0) >= 67)) { saem.push(g.id); s.livro.push({ ano, tit: g.nome ?? 'A equipe', res: g.an < 20 ? `${g.nome} pediu as contas, com ${Math.max(1, ano - g.t0)} ${ano - g.t0 > 1 ? 'anos' : 'ano'} de casa. Andava sem vontade.` : `${g.nome} se aposentou, com ${Math.max(1, ano - g.t0)} ${ano - g.t0 > 1 ? 'anos' : 'ano'} de casa.` }); } }
    s.g = s.g.filter(g => !saem.includes(g.id));
    const l = s.livro.filter(y => y.ano === ano);
    if (l.length && !x.livro.some(y => y.ano === ano)) { x.livro.push({ ano, linhas: l.slice(0, 6).map(y => ({ titulo: y.tit, resultado: y.res })), resumo: `${a.nome}: o que ficou de ${ano}.` }); if (x.livro.length > 25) x.livro.splice(0, x.livro.length - 25); }
  }
});
