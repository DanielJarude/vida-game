/**
 * VIDA 71 · O RESTAURANTE POR DENTRO: a cozinha, o salão e o guia.
 *
 *   quem joga     quem tem restaurante (a casa, `onde` = a empresa) e quem é chef no emprego (`onde` = `emp:` + a entrada).
 *   o cardápio    três pratos montados: base, acompanhamento e toque, da cozinha da casa ou do país (`dados/cozinhas71`).
 *   a noite       quem faz qual mesa, leva a leva; no máximo duas por ano. O resto do ano corre sozinho.
 *   o guia        alguém janta sozinho e não diz quem é. A estrela volta a ser conferida a cada três anos.
 *
 * O dinheiro: a empresa já fecha o ano com receita, folha e compras. A noite só mexe na nota, no prestígio e no quanto
 * se fala da casa; no caixa DA EMPRESA entram os imprevistos e a diferença entre o preço cobrado e o preço justo.
 * No emprego, quem paga é a casa: os imprevistos mexem com a paciência de quem manda.
 */
import type { Empresa, Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idade } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { economiaLocal, municipio } from '../dados/lugares';
import { paisDaVida } from '../mundo/vida';
import { registrarMotivoDoNome, somarAoNome } from '../sistemas/notoriedade';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { CONCEITOS } from '../dados/setores';
import { casaDoChef71 } from '../sistemas/portas71';
import { cap70, humor70, laco70, preco70 } from '../v70/efeitos70';
import { dizer70, gente70, type Gente70 } from '../v70/dados/molde70';
import { sortear71 } from './retrato71';
import { fatos71 } from './dados/contexto71';
import { cozinha71, cozinhaDoPais71, type Cozinha71, type Posto71 } from './dados/cozinhas71';
import { CASOS_CHEF71, EVENTOS_CHEF71, TIPOS_NOITE71, type CtxChef71, type EfAntes71, type EfNoite71, type OpAntes71, type OpNoite71, type TipoNoite71 } from './dados/noitesChef71';

export type Quem71 = 'a' | 'b' | 'c' | 'v';
export const COZINHA71: readonly Quem71[] = ['a', 'b', 'c', 'v'];
export const POSTOS71: readonly Posto71[] = ['fogo', 'forno', 'frio'];
/** b, j e t: a posição da base, do acompanhamento e do toque na cozinha da casa; preco: em R$ de base. */
export interface Prato71 { b: number; j: number; t: number; preco: number }
export interface Coz71 { g: Gente70; t0: number; c: number; sabe: Posto71[] }
export interface Mesa71 { m: number; g: number; p: number; pac: number; come?: true; esp?: 'critico' | 'guia' }
export interface Servido71 { p: number; q: number; g: number; pac: number; quem: Quem71; canso?: true; fora?: true; esp?: 'critico' | 'guia' }
export interface NoiteAberta71 { d: number; leva: number; mesas: Mesa71[]; e: Record<Quem71, number>; serv: Servido71[]; foram: number; volta: number; menos: number; custo: number; ev?: string; evp?: string; evd?: number; sem?: Quem71; para?: Posto71; bajulou?: true; log: string[]; guia?: number; critico?: number }
export interface Data71c { tipo: string; ev: string; q?: string; nota?: number; foram?: number }
export interface Visita71 { q: number; pac: number; p?: number; quem?: Quem71; canso?: true; fora?: true }
export interface Resumo71 { d: number; nota: number; foram: number; volta: number; serv: number; custo: number; dif: number; casa: number; critica?: { nota: number; base: number; q: number; pac: number; bajulou?: true }; guia?: { visita: Visita71; niveis: number[]; foram: number; estrela: boolean; tinha: boolean } }
export interface CasoAberto71c { id: string; q?: string; op?: number; texto?: string }
export interface Chef71 {
  desde: number; onde: string; coz: string; rep: number; dono: number; n: number; pratos: Prato71[]; eq: Record<'a' | 'b' | 'c', Coz71>; critico: Gente70; manda?: Gente70;
  datas: Data71c[]; casos: CasoAberto71c[]; antes: { folego: number; cansa?: Quem71; meu: number; sem?: 'a' }; noite?: NoiteAberta71; ultimo?: Resumo71;
  noites: { t: number; tipo: string; nota: number; foram: number }[]; tCritica?: number; critica?: number; tGuia?: number; estrela?: number; prometeu?: true; ano?: string;
}
export type OpChef71 =
  | { o: 'chef71'; acao: 'comecar' | 'fechar' }
  | { o: 'chef71'; acao: 'prato'; i: number; b: number; j: number; t: number; preco: number }
  | { o: 'chef71'; acao: 'abrir'; d: number }
  | { o: 'chef71'; acao: 'mandar'; faz: Partial<Record<Quem71, number>> }
  | { o: 'chef71'; acao: 'evento'; op: number }
  | { o: 'chef71'; acao: 'caso'; id: string; op: number };

const lim = (x: number, a = 0, b = 100) => Math.max(a, Math.min(b, x));
const media = (l: number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0);
export const MESAS71 = 10, SALAO71 = 0;

/* ------------------------------------------------------------------ a casa */

export const empresa71 = (v: Vida): Empresa | undefined => { const o = casaDoChef71(v); return o && !o.startsWith('emp:') ? v.financas.empresas?.find(e => e.id === o) : undefined; };
/** O estado vale só para a casa de agora: quem vendeu ou trocou de emprego começa outra cozinha. */
export const chefDe71 = (v: Vida): Chef71 | undefined => (v.chef71 && v.chef71.onde === casaDoChef71(v) ? v.chef71 : undefined);
export const nomeDaCasa71 = (v: Vida): string => empresa71(v)?.nome ?? v.trabalho.atual?.empregador ?? 'a casa';
/** "da Bistrô Moreira", "à Bistrô Moreira": o empregador já vem com o artigo; a empresa, só com o nome. */
const daCasa71 = (v: Vida): string => `de ${nomeDaCasa71(v)}`.replace(/^de ([ao]) /, 'd$1 '), aCasa71 = (v: Vida): string => `a ${nomeDaCasa71(v)}`.replace(/^a a /, 'à ').replace(/^a o /, 'ao ');
export const equipe71 = (v: Vida, h: Chef71, q: 'a' | 'b' | 'c'): Gente70 & { agora: number } => ({ ...h.eq[q].g, agora: h.eq[q].g.idade + Math.floor((v.t - h.eq[q].t0) / 12) });
/** O que você sabe fazer com as mãos: quem veio da cozinha faz tudo; quem só é dono começa pelos frios. */
export function sabeVoce71(v: Vida, h: Chef71): Posto71[] {
  const e = v.trabalho.experiencia['alimentacao'] ?? 0;
  return e >= 24 || h.onde.startsWith('emp:') || h.noites.length >= 8 ? ['fogo', 'forno', 'frio'] : e >= 6 || h.noites.length >= 4 ? ['frio', 'fogo'] : ['frio'];
}
export const sabe71 = (v: Vida, h: Chef71, q: Quem71): Posto71[] => (q === 'v' ? sabeVoce71(v, h) : h.eq[q].sabe);

/* ------------------------------------------------------------------ o prato */

export const notaPrato71 = (z: Cozinha71, p: Prato71): number => { const a = z.combina[p.b][p.j], b = z.combina[p.b][5 + p.t]; return lim(34 + 9 * a + 9 * b + (a === 3 && b === 3 ? 4 : a + b <= 1 ? -6 : 0)); };
export const custoPrato71 = (z: Cozinha71, p: Prato71): number => z.bases[p.b].c + z.juntos[p.j].c + z.toques[p.t].c;
export const nomePrato71 = (z: Cozinha71, p: Prato71): string => cap70(`${z.bases[p.b].n} com ${z.juntos[p.j].n} e ${z.toques[p.t].n}`);
export const justo71 = (z: Cozinha71, p: Prato71): number => Math.round(custoPrato71(z, p) * 1.1 + 6 + notaPrato71(z, p) * 0.42);
export const noPreco71 = (v: Vida, x: number): number => Math.max(1, Math.round(x * economiaLocal(v.moradia.municipioId).custo));
export function provou71(z: Cozinha71, p: Prato71): string {
  const n = notaPrato71(z, p);
  return z.brigas[`${p.b},${p.j}`] ?? z.brigas[`${p.b},${5 + p.t}`] ?? (n >= 85 ? 'Esse eu trago a família para comer.' : n >= 72 ? 'Está certo. Falta pouco para ficar na memória.' : n >= 56 ? 'Comida direita. Ninguém volta por causa dela.' : 'Eu não punha o meu nome nesse prato.');
}
export const dizPreco71 = (z: Cozinha71, p: Prato71): string => { const j = justo71(z, p); return p.preco > j * 1.2 ? 'Vão achar caro, e vem menos gente' : p.preco < j * 0.82 ? 'Barato pelo que é: enche mais, deixa menos' : 'Preço justo'; };
/** Quanta gente a casa atrai: o nome, o preço e, para o dono, o quanto a cidade lembra dela. */
export function procura71(v: Vida, h: Chef71): number {
  const e = empresa71(v), z = cozinha71(h.coz);
  return lim(0.62 + h.rep / 130 + (e ? media(h.pratos.map(p => (justo71(z, p) - p.preco) / Math.max(20, justo71(z, p)))) * 0.8 : 0), 0.5, 1.35);
}
export const tipo71 = (id: string): TipoNoite71 => TIPOS_NOITE71.find(t => t.id === id) ?? TIPOS_NOITE71[0];
export const chegam71 = (v: Vida, h: Chef71, d: number): number[] => tipo71(h.datas[d].tipo).vem.map(x => Math.round(x * procura71(v, h)));

/* ------------------------------------------------------------------ o contexto e os textos */

export function ctx71(v: Vida, h: Chef71, f = fatos71(v)): CtxChef71 {
  const mun = municipio(v.moradia.municipioId), e = empresa71(v);
  return { f, dono: !!e, rep: h.rep, pais: paisDaVida(v), metropole: mun.perfil === 'metropole' || mun.perfil === 'polo', coz: h.coz, conf: { a: h.eq.a.c, b: h.eq.b.c, c: h.eq.c.c }, sabeC: h.eq.c.sabe.length, idA: equipe71(v, h, 'a').agora, noites: h.noites.length, estrela: !!h.estrela, pontoAlugado: !!e && e.ativos < 900000 };
}
const DUAS: [RegExp, string][] = [[/\baos dois\b/g, 'às duas'], [/\bos dois\b/g, 'as duas'], [/\bSó eles\b/g, 'Só elas'], [/chegam juntos/g, 'chegam juntas'], [/um passou o pano para o outro/g, 'uma passou o pano para a outra'], [/\bum do outro\b/g, 'uma da outra']];
export function dizer71c(v: Vida, h: Chef71, x: string, q?: Pessoa): string {
  const g: Record<string, Gente70> = { a: h.eq.a.g, b: h.eq.b.g, c: h.eq.c.g, k: h.critico, d: h.manda ?? h.critico, v: { nome: v.eu.nome, sobrenome: '', genero: v.eu.genero, idade: idade(v) } };
  if (q) g.q = { nome: q.nome, sobrenome: q.sobrenome, genero: q.genero, idade: 0 };
  let t = dizer70(x.replace(/\{prato\}/g, cozinha71(h.coz).bases[h.pratos[0].b].n), { gente: g, ano: anoDe(v.t) });
  const par = /\{a\}/.test(x) && /\{b\}/.test(x) ? ['a', 'b'] : ['b', 'c'];
  if (g[par[0]].genero === 'feminino' && g[par[1]].genero === 'feminino') for (const [r, s] of DUAS) t = t.replace(r, s);
  return t;
}
const verbo = (n: number) => (n > 0 ? 'sobe' : 'cai');
function confs(h: Chef71, m: Partial<Record<'a' | 'b' | 'c', number>> | undefined): string[] {
  return (['a', 'b', 'c'] as const).filter(q => m?.[q]).map(q => `${h.eq[q].g.nome} confia ${m![q]! > 0 ? 'mais' : 'menos'} em você`);
}
/** Quem paga o imprevisto: o caixa da empresa ou, no emprego, a paciência de quem manda. */
const pagaDiz = (v: Vida, h: Chef71, base: number): string => (empresa71(v) ? `custa ${fmt(preco70(v, base))} à casa` : `a casa paga, e ${h.manda?.nome ?? 'a chefia'} anota`);
function dizNoite(v: Vida, h: Chef71, m: EfNoite71, q?: Pessoa): string {
  const o: string[] = [];
  if (m.custo) o.push(pagaDiz(v, h, m.custo));
  if (m.pac) o.push(m.pac > 0 ? 'a sala relaxa' : 'todas as mesas esperam mais');
  if (m.critPac) o.push('essa mesa espera uma leva a mais');
  if (m.bajulou) o.push('isso vai parar no texto');
  if (m.foram) o.push('uma mesa vai embora');
  if (m.menos) o.push('os pratos da noite pioram um pouco');
  if (m.sem) o.push(`fica sem ${h.eq[m.sem].g.nome} na próxima leva`);
  if (m.para) o.push('o forno para por uma leva');
  if (m.troca) o.push('quem pediu esse prato perde um pouco da paciência');
  if (m.todos) o.push(`a equipe ${m.todos > 0 ? 'se anima' : 'desanima'}`);
  o.push(...confs(h, m.conf));
  if (m.dono) o.push(`${h.manda?.nome ?? 'a chefia'} ${m.dono > 0 ? 'gosta' : 'não gosta'}`);
  if (m.laco && q) o.push(`o laço com ${q.nome} ${m.laco > 0 ? 'melhora' : 'piora'}`);
  return o.join(', ') || 'nada muda';
}
function dizAntes(v: Vida, h: Chef71, m: EfAntes71, q?: Pessoa): string {
  const o: string[] = [];
  if (m.d) o.push(pagaDiz(v, h, m.d));
  if (m.sabe) o.push(`${h.eq[m.sabe[0]].g.nome} passa a fazer também ${m.sabe[1] === 'fogo' ? 'o fogão' : m.sabe[1] === 'forno' ? 'o forno' : 'os frios'}`);
  if (m.cansa && m.cansa in h.eq) o.push(`${h.eq[m.cansa as 'a'].g.nome} cansa`);
  if (m.semPrimeira) o.push(`você abre sem ${h.eq.a.g.nome} na primeira leva`);
  if (m.folego) o.push(m.folego > 0 ? 'todos começam mais descansados' : 'todos começam cansados');
  if (m.meu) o.push(m.meu > 0 ? 'você começa com mais fôlego' : 'você começa sem fôlego');
  if (m.todos) o.push(`a equipe ${m.todos > 0 ? 'se anima' : 'desanima'}`);
  o.push(...confs(h, m.conf));
  if (m.prometeu) o.push('sem estrela em três anos, a confiança acaba');
  if (m.rep) o.push(`o nome da casa ${verbo(m.rep)}`);
  if (m.dono) o.push(`${h.manda?.nome ?? 'a chefia'} ${m.dono > 0 ? 'gosta' : 'não gosta'}`);
  if (m.laco && q) o.push(`o laço com ${q.nome} ${m.laco > 0 ? 'melhora' : 'piora'}`);
  if (m.feliz) o.push(`o ânimo ${verbo(m.feliz)}`);
  if (m.estresse) o.push(`o estresse ${verbo(m.estresse)}`);
  return o.join(', ') || 'nada muda';
}
const comChance = <M>(s: { chance?: number; m: M; m2?: M }, diz: (m: M) => string): string => (s.chance === undefined ? `${cap70(diz(s.m))}.` : `${Math.round(s.chance * 100)}% de chance: ${diz(s.m)}. Senão, ${diz(s.m2 ?? s.m)}.`);

/* ------------------------------------------------------------------ o ano: duas noites e o que vem antes */

/** O guia existe há mais tempo no oeste da Europa; nos outros países, começa a visitar depois. */
export const temGuia71 = (pais: string, ano: number): boolean => ano >= (['FR', 'BE', 'CH', 'IT', 'ES', 'GB', 'DE', 'NL'].includes(pais) ? 1930 : ['US', 'CA', 'BR', 'PT', 'JP', 'AR', 'MX'].includes(pais) ? 1965 : 1980);
export const NOME_GUIA71 = 'Guia Toalha Branca';
/** Quando a visita pode vir: a casa já fez duas noites, tem algum nome e não foi visitada há dois anos (três, com a estrela). */
export const guiaPodeVir71 = (v: Vida, h: Chef71): boolean => temGuia71(paisDaVida(v), anoDe(v.t)) && h.noites.length >= 2 && h.rep >= 48 && (h.tGuia === undefined || v.t - h.tGuia >= (h.estrela ? 34 : 22));

function abrirAno(v: Vida, h: Chef71): void {
  const f = fatos71(v), r = rngDe(v.id, 'chefano71', v.t);
  h.datas = []; h.casos = []; h.noite = undefined; h.ultimo = undefined; h.antes = { folego: 0, meu: 0 };
  for (let k = 0; k < 2; k++) {
    const c = { ...ctx71(v, h, f), noites: h.noites.length + k };
    const t = sortear71(v, 'tiponoite', TIPOS_NOITE71.filter(x => !h.datas.some(d => d.tipo === x.id)).map(x => ({ id: x.id, peso: x.peso, quando: x.quando, regra: { espera: 2 } })), c, r)?.id ?? (h.datas.some(d => d.tipo === 'quinta') ? 'calor' : 'quinta');
    const evs = EVENTOS_CHEF71.filter(e => !e.so && !h.datas.some(d => d.ev === e.id) && (!e.quando || e.quando(c, t))).flatMap(e => { const ps = e.p?.(c).filter((p): p is Pessoa => !!p?.vivo); return e.p && !ps!.length ? [] : [{ id: e.id, peso: e.peso, q: ps?.[v.t % ps.length] }]; });
    const ev = sortear71(v, 'noitechef', evs, c, r) ?? { id: 'sal', q: undefined };
    h.datas.push({ tipo: t, ev: ev.id, ...(ev.q ? { q: ev.q.id } : {}) });
  }
  for (let k = 0; k < (r.chance(0.6) ? 2 : 1); k++) {
    const c = ctx71(v, h, f), cands = CASOS_CHEF71.filter(x => !h.casos.some(y => y.id === x.id) && (!x.quando || x.quando(c))).flatMap(x => { const ps = x.p?.(c).filter((p): p is Pessoa => !!p?.vivo); return x.p && !ps!.length ? [] : [{ id: x.id, peso: x.peso, regra: { espera: x.espera, unica: x.unica }, q: ps?.[v.t % ps.length] }]; });
    const x = sortear71(v, 'chef', cands, c, r);
    if (x) h.casos.push({ id: x.id, ...(x.q ? { q: x.q.id } : {}) });
  }
}
export interface CasoTela71c { id: string; t: string; sobre: string; x: string; feito?: string; ops: { op: number; r: string; ef: string }[] }
export function casosChef71(v: Vida, h = chefDe71(v)): CasoTela71c[] {
  return (h?.casos ?? []).flatMap(a => {
    const c = CASOS_CHEF71.find(x => x.id === a.id), q = a.q ? v.pessoas[a.q] : undefined;
    if (!c || (a.q && !q?.vivo && !a.texto)) return [];
    const D = (x: string) => dizer71c(v, h!, x, q);
    return [{ id: a.id, t: D(c.t), sobre: D(c.sobre), x: D(c.x), ...(a.texto ? { feito: a.texto } : {}), ops: c.ops.map((s, op) => ({ op, r: D(s.r), ef: comChance(s, m => dizAntes(v, h!, m, q)) })) }];
  });
}
export interface EventoTela71 { t: string; x: string; ops: { op: number; r: string; ef: string }[] }
export function eventoChef71(v: Vida, h = chefDe71(v)): EventoTela71 | undefined {
  const n = h?.noite, e = n?.ev ? EVENTOS_CHEF71.find(x => x.id === n.ev) : undefined;
  if (!h || !n || !e) return undefined;
  const q = n.evp ? v.pessoas[n.evp] : undefined, D = (x: string) => dizer71c(v, h, x, q);
  return { t: D(e.t), x: D(e.x), ops: e.ops.map((s, op) => ({ op, r: D(s.r), ef: comChance(s, m => dizNoite(v, h, m, q)) })) };
}

/* ------------------------------------------------------------------ a noite */

function entra(v: Vida, h: Chef71, n: NoiteAberta71): void {
  const r = rngDe(v.id, 'leva71', h.n, n.leva), t = tipo71(h.datas[n.d].tipo), quantas = chegam71(v, h, n.d)[n.leva] ?? 0, [g0, g1] = t.g ?? [2, 4];
  for (let k = 0; k < quantas; k++) {
    const livres = Array.from({ length: MESAS71 }, (_, i) => i + 1).filter(m => !n.mesas.some(x => x.m === m));
    if (!livres.length) { n.volta++; continue; }
    const esp = k === 0 && n.guia === n.leva ? 'guia' : k === 0 && n.critico === n.leva ? 'critico' : undefined;
    n.mesas.push({ m: r.pick(livres), g: esp ? 1 : r.int(g0, g1), p: r.int(0, 2), pac: 3, ...(esp ? { esp } : {}) });
  }
}
function abrirNoite(v: Vida, h: Chef71, d: number): void {
  const base = (q: 'a' | 'b' | 'c') => lim((q === 'c' ? 95 : 90) + h.antes.folego - (h.antes.cansa === q ? 22 : 0) - (q === 'a' ? Math.max(0, equipe71(v, h, 'a').agora - 60) : 0), 25);
  const n: NoiteAberta71 = { d, leva: 0, mesas: [], e: { a: base('a'), b: base('b'), c: base('c'), v: lim(95 + h.antes.meu + h.antes.folego - Math.max(0, idade(v) - 55) - (v.mente.estresse > 70 ? 10 : 0), 25) }, serv: [], foram: 0, volta: 0, menos: 0, custo: 0, log: [dizer71c(v, h, tipo71(h.datas[d].tipo).abre)], ...(h.antes.sem ? { sem: h.antes.sem } : {}) };
  // A segunda noite do ano é a do guia; o crítico vem quando ainda não veio, ou quando faz três anos.
  const outra = h.datas.filter(x => x.nota !== undefined).length === 1, conta = chegam71(v, h, d), leva = (i: number) => (conta[i] ? i : conta.findIndex(x => x > 0));
  if (guiaPodeVir71(v, h) && outra) n.guia = leva(3);
  else if (h.noites.length >= 1 && (h.tCritica === undefined || v.t - h.tCritica >= 34)) n.critico = leva(2);
  h.antes = { folego: 0, meu: 0 }; h.ultimo = undefined; h.noite = n;
  entra(v, h, n);
}
export const turno71 = (n: NoiteAberta71): Quem71[] => COZINHA71.filter(q => q !== n.sem);
const ELOGIO = ['Mesa {m} passou o pão no prato até o desenho da louça.', 'Mesa {m} pediu para falar com quem fez. Foi {q}.', 'Na mesa {m}, pararam de conversar na primeira garfada.', 'Mesa {m} pediu o segundo igual.', 'Um menino da mesa {m} lambeu a colher. A mãe também.', 'Alguém da mesa {m} fechou os olhos.', 'Mesa {m} perguntou se dava para levar a receita. Não dava.', 'Mesa {m} mandou um bilhete dobrado para {q}.'];
const QUIETO = ['Leva limpa. O único barulho foi o dos talheres.', 'Por um minuto, a cozinha andou sozinha.', 'Ninguém precisou falar. {a} assobiou.', 'Os pratos saíram na ordem. {b} estranhou.'];

function mandar(v: Vida, h: Chef71, faz: Partial<Record<Quem71, number>>): string {
  const n = h.noite!, z = cozinha71(h.coz), r = rngDe(v.id, 'pratos71', h.n, n.leva), falas: string[] = [], feitas = new Set<number>(), salao = faz.v === SALAO71;
  const nomeQ = (q: Quem71) => (q === 'v' ? 'você' : h.eq[q].g.nome);
  let elogio = false;
  for (const q of turno71(n)) {
    const f = faz[q];
    if (f === undefined) { n.e[q] = lim(n.e[q] + 14); continue; }
    if (f === SALAO71) { n.e[q] = lim(n.e[q] - 3); continue; }
    const m = n.mesas.find(x => x.m === f)!, p = h.pratos[m.p], posto = z.bases[p.b].posto, sabe = sabe71(v, h, q).includes(posto), conf = q === 'v' ? 64 : h.eq[q].c;
    const nota = Math.round(lim(notaPrato71(z, p) + (sabe ? 0 : -20) - Math.max(0, 60 - n.e[q]) * 0.35 + (conf - 60) * 0.12 - (m.pac === 1 ? 8 : 0) - n.menos + r.next() * 8 - 4 + (q === 'v' ? 2 : 0)));
    n.serv.push({ p: m.p, q: nota, g: m.g, pac: m.pac, quem: q, ...(n.e[q] < 48 ? { canso: true } : {}), ...(sabe ? {} : { fora: true }), ...(m.esp ? { esp: m.esp } : {}) });
    n.e[q] = lim(n.e[q] - (sabe ? 14 : 20)); feitas.add(f);
    if (nota < 40) falas.push(`O prato da mesa ${f} voltou. ${cap70(nomeQ(q))} olhou para o prato, e não para ninguém.`);
    else if (nota >= 84 && !elogio) { elogio = true; falas.push(ELOGIO[(n.leva + h.n * 3) % ELOGIO.length].replace('{m}', String(f)).replace('{q}', nomeQ(q))); }
    else if (!sabe) falas.push(`${cap70(nomeQ(q))} fez ${z.bases[p.b].n} fora do seu posto. Dá para notar.`);
  }
  n.mesas = n.mesas.filter(m => !m.come).map((m): Mesa71 => (feitas.has(m.m) ? { ...m, come: true } : { ...m, pac: m.pac - (salao ? 0 : 1) }));
  n.mesas = n.mesas.filter(m => {
    if (m.pac > 0) return true;
    n.foram++; falas.push(m.esp === 'critico' ? `${h.critico.nome} fechou o caderno e saiu sem comer.` : m.esp === 'guia' ? `Quem estava só na mesa ${m.m} pagou a água e saiu.` : `A mesa ${m.m} cansou de esperar e foi embora.`);
    return false;
  });
  if (salao) falas.push('Você passou de mesa em mesa. Ninguém reclamou da demora na sua frente.');
  if (n.sem) falas.push(`${h.eq[n.sem as 'a'].g.nome} chegou, lavou as mãos e pegou o avental.`);
  n.sem = undefined; n.para = undefined; n.leva++;
  entra(v, h, n);
  n.log = [...(falas.length ? falas.slice(0, 3) : [dizer71c(v, h, QUIETO[(n.leva + h.n) % QUIETO.length])]), ...n.log].slice(0, 5);
  const vem = tipo71(h.datas[n.d].tipo).vem.length;
  if ((n.leva >= vem && !n.mesas.some(m => !m.come)) || n.leva > 8) return fecharNoite(v, h);
  const hora = 1 + (h.n % 2);
  if (n.critico === n.leva && n.mesas.some(m => m.esp === 'critico')) n.ev = 'critico';
  else if (n.evd === undefined && n.leva === (n.critico === hora ? hora + 1 : hora)) { n.ev = h.datas[n.d].ev; n.evp = h.datas[n.d].q; n.evd = 1; if (n.evp && !v.pessoas[n.evp]?.vivo) { n.ev = undefined; n.evp = undefined; } }
  return '';
}
const aplicaConf = (h: Chef71, m: Partial<Record<'a' | 'b' | 'c', number>> | undefined, todos = 0): void => { for (const q of ['a', 'b', 'c'] as const) h.eq[q].c = lim(h.eq[q].c + (m?.[q] ?? 0) + todos); };
function pagaCasa(v: Vida, h: Chef71, base: number): void {
  const e = empresa71(v);
  if (e) e.caixa -= preco70(v, base); else h.dono = lim(h.dono - Math.min(8, Math.ceil(base / 90)));
}
function evento(v: Vida, h: Chef71, op: number): string {
  const n = h.noite!, s: OpNoite71 = EVENTOS_CHEF71.find(x => x.id === n.ev)!.ops[op], q = n.evp ? v.pessoas[n.evp] : undefined;
  const bem = s.chance === undefined || rngDe(v.id, 'evchef71', h.n, n.leva, op).chance(s.chance), m = bem ? s.m : s.m2 ?? s.m;
  if (m.custo) { n.custo += m.custo; pagaCasa(v, h, m.custo); }
  if (m.pac) n.mesas = n.mesas.map(x => ({ ...x, pac: lim(x.pac + m.pac!, 1, 3) }));
  if (m.critPac) n.mesas = n.mesas.map(x => (x.esp === 'critico' || (!n.critico && x.pac === 1) ? { ...x, pac: x.pac + 1 } : x));
  if (m.foram) { n.foram += m.foram; const x = n.mesas.find(y => !y.esp && !y.come); if (x) n.mesas = n.mesas.filter(y => y !== x); }
  if (m.menos) n.menos += m.menos;
  if (m.sem) n.sem = m.sem;
  if (m.para) n.para = m.para;
  if (m.troca) n.mesas = n.mesas.map(x => (x.p === 0 && !x.come ? { ...x, p: 1 + (x.m % 2), pac: Math.max(1, x.pac - 1) } : x));
  if (m.bajulou) n.bajulou = true;
  aplicaConf(h, m.conf, m.todos); if (m.dono) h.dono = lim(h.dono + m.dono);
  if (q) laco70(v, q.id, m.laco);
  const t = dizer71c(v, h, bem ? s.t : s.t2 ?? s.t, q);
  n.log = [t, ...n.log].slice(0, 5); n.ev = undefined; n.evp = undefined;
  return t;
}
function fecharNoite(v: Vida, h: Chef71): string {
  const n = h.noite!, z = cozinha71(h.coz), nota = Math.round(media(n.serv.map(s => s.q))), e = empresa71(v), d = h.datas[n.d], pagas = n.serv.filter(s => s.q >= 40);
  const dif = e ? Math.round(pagas.reduce((t, s) => t + (h.pratos[s.p].preco - justo71(z, h.pratos[s.p])) * s.g, 0) * economiaLocal(v.moradia.municipioId).custo) : 0;
  let rep = (nota - 62) * 0.42 - n.foram * 1.6;
  const u: Resumo71 = { d: n.d, nota, foram: n.foram, volta: n.volta, serv: pagas.length, custo: n.custo, dif, casa: 0 };
  if (n.critico !== undefined) {
    const s = n.serv.find(x => x.esp === 'critico'), x = s ? Math.round(lim(s.q / 10 - (s.pac === 1 ? 0.8 : 0) - (n.bajulou ? 0.7 : 0), 0, 10) * 10) / 10 : 2;
    u.critica = { nota: x, base: s ? s.p : -1, q: s?.q ?? 0, pac: s?.pac ?? 0, ...(n.bajulou ? { bajulou: true } : {}) }; h.tCritica = v.t; h.critica = x; rep += (x - 6) * 3.5;
  }
  h.noites = [...h.noites, { t: v.t, tipo: d.tipo, nota, foram: n.foram }].slice(-60); d.nota = nota; d.foram = n.foram;
  if (n.guia !== undefined) {
    const s = n.serv.find(x => x.esp === 'guia'), ult = h.noites.slice(-3), niveis = ult.map(x => x.nota), foram = ult.reduce((t, x) => t + x.foram, 0), visita: Visita71 = s ? { q: s.q, pac: s.pac, p: s.p, quem: s.quem, ...(s.canso ? { canso: true } : {}), ...(s.fora ? { fora: true } : {}) } : { q: 0, pac: 0 };
    const estrela = pratoDoGuia71(visita) && media(niveis) >= NIVEL_GUIA71 && foram <= 3, tinha = !!h.estrela;
    u.guia = { visita, niveis, foram, estrela, tinha }; h.tGuia = v.t;
    if (estrela && !tinha) {
      h.estrela = v.t; h.prometeu = undefined; rep += 14; somarAoNome(v, 'negocio', 9);
      escrever(v, { texto: `O ${NOME_GUIA71} deu uma estrela ${aCasa71(v)}. ${h.eq.a.g.nome} leu a carta em voz alta, duas vezes, e foi cortar cebola.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: true });
      if (e) { (e.historia ??= []).push({ t: v.t, texto: `Ganhou uma estrela no ${NOME_GUIA71} (guia de restaurantes).` }); const x = e.setor!.restaurante!; x.prestigio = Math.min(CONCEITOS[x.conceito].teto, x.prestigio + 14); }
    } else if (!estrela && tinha) {
      h.estrela = undefined; rep -= 12;
      escrever(v, { texto: `${cap70(nomeDaCasa71(v))} perdeu a estrela. A placa deixou uma marca clara na parede.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
    }
  }
  h.rep = Math.round(lim(h.rep + rep)); aplicaConf(h, undefined, nota > 74 ? 5 : nota < 55 ? -6 : 0);
  // O que a noite faz na casa: a nota e o prestígio do dono; o desempenho e a paciência de quem manda, no emprego.
  if (e) {
    const s = e.setor!, x = s.restaurante!; e.caixa += dif;
    u.casa = Math.round(clamp((nota - 62) / 5 - n.foram, -6, 6));
    x.prestigio = clamp(Math.min(CONCEITOS[x.conceito].teto, x.prestigio + u.casa)); x.atendimento = clamp(x.atendimento + (n.foram === 0 ? 3 : n.foram > 3 ? -4 : 0)); s.divulgacao = clamp((s.divulgacao ?? 20) + (u.critica ? Math.round((u.critica.nota - 5) * 4) : u.casa));
    const m = [...h.pratos].sort((a, b) => notaPrato71(z, b) - notaPrato71(z, a)).map(p => nomePrato71(z, p).toLowerCase()).find(p => !x.pratos.includes(p));
    if (nota >= 74 && m && x.pratos.length < 3) x.pratos.push(m);
  } else {
    h.dono = lim(h.dono + (nota >= 72 ? 6 : nota < 55 ? -6 : 1) - Math.max(0, n.foram - 2) * 2);
    const t = v.trabalho.atual; if (t) { u.casa = Math.round(clamp((nota - 60) / 5 - n.foram, -5, 6)); t.desempenho = clamp(t.desempenho + u.casa); }
  }
  if (h.noites.length === 1) escrever(v, { texto: `Comandou a cozinha ${daCasa71(v)} numa noite aberta. ${nota >= 72 ? 'Teve gente que passou o pão no prato.' : nota >= 55 ? 'Ninguém reclamou, e ninguém esqueceu de pagar.' : 'Um prato voltou, e a noite inteira foi atrás dele.'}`, relevancia: 'biografia', tema: 'trabalho', tom: nota >= 55 ? 'bom' : 'neutro', escolha: true });
  humor70(v, { feliz: nota >= 74 ? 4 : nota < 55 ? -3 : 1, estresse: n.foram > 3 ? 4 : nota >= 74 ? -2 : 1 });
  h.noite = undefined; h.n++; h.ultimo = u;
  return u.guia ? (u.guia.estrela ? 'Quando a última mesa saiu, havia um cartão debaixo do pires.' : 'Havia um cartão debaixo do pires. Era do guia.') : 'A última mesa saiu. Alguém apagou o fogo.';
}
/** O guia quer a média das últimas noites memorável e, na visita, um prato quase sem defeito. */
export const NIVEL_GUIA71 = 80;
export const pratoDoGuia71 = (x: Visita71): boolean => x.q >= 94 && x.pac > 1;

/* ------------------------------------------------------------------ o que se pode fazer */

export function dispChef71(v: Vida, op: OpChef71): Veredito {
  const onde = casaDoChef71(v);
  if (!onde) return bloqueio('requisito', 'Só para quem comanda a cozinha de um restaurante.');
  const h = chefDe71(v);
  if (op.acao === 'comecar') return h ? bloqueio('requisito', 'A cozinha já é sua.') : PERMITIDO;
  if (!h) return bloqueio('requisito', 'Primeiro, entre na cozinha.');
  const n = h.noite, z = cozinha71(h.coz);
  switch (op.acao) {
    case 'prato': return n ? bloqueio('requisito', 'Com a casa aberta, o cardápio não muda.') : !h.pratos[op.i] || !z.bases[op.b] || !z.juntos[op.j] || !z.toques[op.t] ? bloqueio('impossivel', 'Esse prato não existe.')
      : h.pratos.some((p, k) => k !== op.i && p.b === op.b) ? bloqueio('requisito', 'Essa base já está em outro prato.') : !empresa71(v) && op.preco !== h.pratos[op.i].preco ? bloqueio('incompativel', 'O preço é com a casa.') : op.preco >= 10 && op.preco <= 240 ? PERMITIDO : bloqueio('requisito', 'Esse preço não dá.');
    case 'abrir': return n ? bloqueio('requisito', 'A casa já está aberta.') : !h.datas[op.d] ? bloqueio('impossivel', 'Essa noite não existe.') : h.datas[op.d].nota !== undefined ? bloqueio('requisito', 'Essa noite já foi.') : PERMITIDO;
    case 'mandar': {
      if (!n) return bloqueio('impossivel', 'A casa está fechada.');
      if (n.ev) return bloqueio('requisito', 'Resolva primeiro o que está acontecendo.');
      const alvos = Object.entries(op.faz).filter(([, m]) => m !== undefined) as [Quem71, number][], t = turno71(n), mesas = alvos.map(([, m]) => m).filter(m => m !== SALAO71);
      return alvos.every(([q, m]) => t.includes(q) && (m === SALAO71 ? q === 'v' : n.mesas.some(x => x.m === m && !x.come && z.bases[h.pratos[x.p].b].posto !== n.para))) && new Set(mesas).size === mesas.length ? PERMITIDO : bloqueio('impossivel', 'Essa divisão não dá.');
    }
    case 'evento': return n?.ev && EVENTOS_CHEF71.find(e => e.id === n.ev)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Já passou.');
    case 'caso': { const a = h.casos.find(x => x.id === op.id), c = casosChef71(v, h).find(x => x.id === op.id); return n ? bloqueio('requisito', 'Com a casa aberta, não.') : !a || !c?.ops[op.op] ? bloqueio('impossivel', 'Isso já passou.') : a.texto ? bloqueio('requisito', 'Você já respondeu.') : PERMITIDO; }
    case 'fechar': return n ? bloqueio('requisito', 'A noite ainda não acabou.') : PERMITIDO;
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}

/** Três pratos para começar: um bom, um mais ou menos e um que pede conserto, um de cada posto. */
export function pratosDeInicio71(z: Cozinha71, r: Rng): Prato71[] {
  return ([0, 1, 2] as const).map(k => {
    const b = k * 2 + r.int(0, 1), alvo = [74, 62, 46][k], todos = z.juntos.flatMap((_, j) => z.toques.map((__, t) => ({ b, j, t, preco: 0 })));
    const p = todos.map(x => ({ x, d: Math.abs(notaPrato71(z, x) - alvo) + r.next() * 3 })).sort((a, c) => a.d - c.d)[0].x;
    return { ...p, preco: justo71(z, p) };
  });
}
function novaGente(v: Vida, r: Rng, q: 'a' | 'b' | 'c', us: Set<string>): Coz71 {
  const i = q === 'a' ? r.int(50, 60) : q === 'b' ? r.int(32, 45) : r.int(19, 25);
  return { g: gente70(r, paisDaVida(v), anoDe(v.t), i, us), t0: v.t, c: q === 'a' ? 66 : q === 'b' ? 57 : 61, sabe: [q === 'a' ? 'fogo' : q === 'b' ? 'forno' : 'frio'] };
}
function comecar(v: Vida): string {
  const onde = casaDoChef71(v)!, e = empresa71(v), r = rngDe(v.id, 'chef71', onde), us = new Set([v.eu.nome]), x = e?.setor?.restaurante;
  const coz = x ? cozinha71(x.culinaria).id : cozinhaDoPais71(paisDaVida(v));
  const h: Chef71 = { desde: v.t, onde, coz, rep: x ? Math.round(lim(36 + x.prestigio * 0.35, 36, 70)) : 46, dono: 60, n: 0, pratos: pratosDeInicio71(cozinha71(coz), r), eq: { a: novaGente(v, r, 'a', us), b: novaGente(v, r, 'b', us), c: novaGente(v, r, 'c', us) }, critico: gente70(r, paisDaVida(v), anoDe(v.t), r.int(42, 60), us), ...(e ? {} : { manda: gente70(r, paisDaVida(v), anoDe(v.t), r.int(40, 60), us) }), datas: [], casos: [], antes: { folego: 0, meu: 0 }, noites: [] };
  // O que você criou no fogão dos outros vem no caderno: o melhor de cada posto entra no cardápio.
  for (const p of [...(v.forno71?.coz === coz ? v.forno71.caderno : [])].sort((a, b) => notaPrato71(cozinha71(coz), { ...a, preco: 0 }) - notaPrato71(cozinha71(coz), { ...b, preco: 0 }))) { const q = { b: p.b, j: p.j, t: p.t, preco: 0 }; h.pratos[Math.floor(p.b / 2)] = { ...q, preco: justo71(cozinha71(coz), q) }; }
  // Quem já foi contratado para a cozinha da empresa é o primeiro da equipe.
  if (x?.chef) { const [nome, ...resto] = x.chef.nome.split(' '); h.eq.a.g = { ...h.eq.a.g, nome, sobrenome: resto.join(' ') || h.eq.a.g.sobrenome }; h.eq.a.c = lim(50 + (x.chef.talento - 50) * 0.5, 40, 80); }
  v.chef71 = h; abrirAno(v, h);
  return `${h.eq.a.g.nome} mostrou onde fica o avental. "Aqui a gente chama quem manda pelo nome."`;
}
export function fazerChef71(v: Vida, op: OpChef71): string {
  if (op.acao === 'comecar') return comecar(v);
  const h = chefDe71(v)!;
  switch (op.acao) {
    case 'prato': h.pratos[op.i] = { b: op.b, j: op.j, t: op.t, preco: Math.round(op.preco) }; return '';
    case 'abrir': abrirNoite(v, h, op.d); return '';
    case 'mandar': return mandar(v, h, op.faz);
    case 'evento': return evento(v, h, op.op);
    case 'caso': {
      const a = h.casos.find(x => x.id === op.id)!, s: OpAntes71 = CASOS_CHEF71.find(x => x.id === op.id)!.ops[op.op], q = a.q ? v.pessoas[a.q] : undefined;
      const bem = s.chance === undefined || rngDe(v.id, 'casochef71', v.t, op.id, op.op).chance(s.chance), m = bem ? s.m : s.m2 ?? s.m;
      if (m.d) pagaCasa(v, h, -m.d);
      aplicaConf(h, m.conf, m.todos);
      if (m.sabe && !h.eq[m.sabe[0]].sabe.includes(m.sabe[1])) h.eq[m.sabe[0]].sabe.push(m.sabe[1]);
      h.antes.folego += m.folego ?? 0; h.antes.meu += m.meu ?? 0; if (m.cansa) h.antes.cansa = m.cansa; if (m.semPrimeira) h.antes.sem = m.semPrimeira;
      if (m.rep) h.rep = lim(h.rep + m.rep);
      if (m.dono) h.dono = lim(h.dono + m.dono);
      if (m.prometeu) h.prometeu = true;
      if (q) laco70(v, q.id, m.laco);
      humor70(v, { feliz: m.feliz, estresse: m.estresse });
      a.op = op.op; a.texto = dizer71c(v, h, bem ? s.t : s.t2 ?? s.t, q);
      return a.texto;
    }
    case 'fechar': h.ultimo = undefined; return '';
    default: return '';
  }
}
registrarExtra38(['chef71'], dispChef71, fazerChef71);
ESPERAS58.push(v => { const h = chefDe71(v); return h?.noite ? { id: `chef71:${empresa71(v) ? 'casa' : 'emp'}:${h.n}`, titulo: `A casa está aberta: ${tipo71(h.datas[h.noite.d].tipo).t.toLowerCase()}`, onde: empresa71(v) ? 'Vida › Patrimônio' : 'Carreira › Trabalho' } : undefined; });
registrarMotivoDoNome(v => { const h = chefDe71(v); return h?.estrela ? { valor: 22 + h.rep * 0.2, fonte: 'negocio' } : undefined; });

registrarGanchoAntesDoAno43(v => {
  const h = v.chef71;
  if (!h) return;
  if (h.onde !== casaDoChef71(v)) {
    // A casa mudou de mãos, fechou, ou você saiu: a cozinha vira lembrança.
    if (h.noites.length) { const nome = v.financas.empresas?.find(e => e.id === h.onde)?.nome ?? 'uma casa que já foi sua cozinha'; escrever(v, { texto: `${h.eq.a.g.nome} ficou com o avental que você deixou em ${nome}${h.estrela ? '. A estrela ficou na parede' : ''}.`, relevancia: 'biografia', tema: 'trabalho' }); }
    v.chef71 = undefined;
    return;
  }
  const z = cozinha71(h.coz);
  if (h.noite) { if (h.noite.serv.length) { h.noite.ev = undefined; fecharNoite(v, h); } h.noite = undefined; }
  h.ano = undefined;
  // O ano que não foi jogado: a casa anda pela média do cardápio e da equipe, e o guia não espera.
  if (!h.datas.some(d => d.nota !== undefined)) {
    const forca = media(h.pratos.map(p => notaPrato71(z, p))) + (media([h.eq.a.c, h.eq.b.c, h.eq.c.c]) - 60) * 0.12;
    h.rep = Math.round(lim(h.rep + clamp((forca - 66) / 4, -4, 3)));
    h.ano = forca >= 76 ? 'As noites do ano passado que você não comandou correram bem: o cardápio se segura.' : 'As noites do ano passado que você não comandou foram mornas. O cardápio pede cuidado.';
    if (h.estrela && h.tGuia !== undefined && v.t - h.tGuia >= 34) { h.tGuia = v.t; if (forca < 80) { h.estrela = undefined; h.rep = lim(h.rep - 12); h.ano = `O ${NOME_GUIA71} voltou quando você não estava, e levou a estrela.`; escrever(v, { texto: `${cap70(nomeDaCasa71(v))} perdeu a estrela numa noite em que você não estava.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' }); } else h.ano = `O ${NOME_GUIA71} voltou quando você não estava, e a estrela ficou.`; }
  }
  if (h.prometeu && !h.estrela && v.t - h.desde >= 36) { h.prometeu = undefined; h.eq.b.c = lim(h.eq.b.c - 22); }
  // Quem se cansou de você, ou da idade, sai. Entra outra pessoa.
  for (const q of ['a', 'b', 'c'] as const) {
    const g = equipe71(v, h, q), sai = h.eq[q].c < 28 || (q === 'a' && g.agora >= 68);
    h.eq[q].c = lim(h.eq[q].c + (h.eq[q].c < 55 ? 3 : -1));
    if (sai) {
      const n = novaGente(v, rngDe(v.id, 'entrou71', v.t, q), q, new Set([v.eu.nome, h.eq.a.g.nome, h.eq.b.g.nome, h.eq.c.g.nome]));
      h.ano = `${g.nome} ${q === 'a' && g.agora >= 68 ? 'se aposentou e deixou o avental dobrado' : 'foi trabalhar em outra casa'}. ${n.g.nome} entrou no lugar.${h.ano ? ` ${h.ano}` : ''}`; h.eq[q] = n;
    }
  }
  const x = empresa71(v)?.setor?.restaurante;
  if (x && cozinha71(x.culinaria).id !== h.coz) { h.coz = cozinha71(x.culinaria).id; h.pratos = pratosDeInicio71(cozinha71(h.coz), rngDe(v.id, 'outracozinha71', v.t)); h.ano = `A cozinha mudou para ${x.culinaria === h.coz ? cozinha71(h.coz).nome : 'outra'}: o cardápio recomeçou.`; }
  abrirAno(v, h);
});
