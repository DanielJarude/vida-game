/**
 * VIDA 71 · O INQUÉRITO: o trabalho em andamento de quem investiga (`v.investigar71.inq`).
 *
 *   o inquérito   uma pasta por vez. Por ano cabem duas diligências suas, e quem trabalha ao seu lado faz mais uma do jeito
 *                 que sabe. A perícia só responde no ano seguinte; a busca depende do juiz; a testemunha vai embora.
 *   o relatório   leva um nome ao Ministério Público, que responde no ano seguinte: aceita, ou devolve com perguntas
 *   a gaveta      o caso parado volta anos depois; quem você ajudou vira alguém para quem se pode ligar
 *
 * Salário, elogio, processo e unidade são os da farda (`v40/farda`); aqui não entra dinheiro. A unidade muda os casos.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade, parceiro } from '../nucleo';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { portaInquerito71 } from '../sistemas/portas71';
import { paisDaVida } from '../mundo/vida';
import { farda403, unidadeAtual403 } from '../v40/farda/farda403';
import { laco70 } from '../v70/efeitos70';
import { dizer70, gente70, type Gente70 } from '../v70/dados/molde70';
import { marcar71, retrato71, sortear71 } from './retrato71';
import { inquerito71, INQUERITOS71, type Dil71, type Inq71, type Sus71 } from './dados/inqueritos71';
import { CEDEU71, DEVOLVE71, EVENTOS_DEL71, JEITOS71, NAO_CEDEU71, OUTRO71, PAROU71, type CtxDel71, type EfDel71 } from './dados/delegacia71';

export interface CasoInq71 {
  id: string; t: number; /** Quem fez. A tela nunca lê. */ ver: Sus71; gente: Record<'v' | Sus71, Gente70>;
  /** [diligência, mês]: a perícia só conta (e só se lê) depois de o ano virar. */ feitas: [string, number][];
  /** Testemunhas que já foram embora. */ foi: string[]; ouvi?: Partial<Record<Sus71, boolean>>; suja?: boolean; devolvido?: number; /** Reaberto anos depois: alguém que tinha medo falou. */ novo?: boolean;
}
export interface Colega71 { g: Gente70; t: number; conf: number; jeito: string }
export interface Inquerito71 {
  desde: number; t: number; /** A cidade: quem se muda encontra outra delegacia. */ mun: string; usou: number; /** O que o ano dá a mais ou tira. */ extra: number; parUsou?: boolean;
  par: Colega71; chefe: Gente70; mp: { g: Gente70; fe: number };
  mesa: string[]; caso?: CasoInq71; /** Relatórios que esperam resposta. */ fora: { c: CasoInq71; s: Sus71 }[]; parados: CasoInq71[];
  feitos: { id: string; t: number; s: Sus71; v: Gente70; x: Gente70; ligou?: boolean }[];
  ev?: { id: string; q?: string; pd?: string; ct?: string }; ult: string[]; hist: { t: number; texto: string }[]; n: number;
}
export type OpInquerito71 = { o: 'investigar71'; de: 'inq' } & (
  | { acao: 'abrir' } | { acao: 'pegar'; id: string } | { acao: 'dil'; id: string } | { acao: 'chamar'; s: Sus71 } | { acao: 'ligar'; k: number }
  | { acao: 'relatorio'; s: Sus71 } | { acao: 'parar' } | { acao: 'evento'; op: number });

export const VEZES71 = 2, BASTA71 = 4;
const PESO: Record<Dil71['tipo'], number> = { rua: 1, fala: 1, papel: 1, ordem: 2, pericia: 2 };
const chefia = (v: Vida) => ['delegado', 'comissario_policia'].includes(v.trabalho.atual?.ocupacaoId ?? '');
export const gentil71 = (v: Vida, r: ReturnType<typeof rngDe>, i: number, us: Set<string>, g?: Gente70['genero']) => gente70(r, paisDaVida(v), anoDe(v.t), i, us, g);

/* ------------------------------------------------------------------ ler */

const elenco = (v: Vida, i: Inquerito71, c?: CasoInq71, mais: Record<string, Gente70> = {}, nomes?: Record<string, string>) => ({ gente: { eu: { nome: v.eu.nome, sobrenome: v.eu.sobrenome, genero: v.eu.genero, idade: idade(v) }, p: i.par.g, c: i.chefe, m: i.mp.g, ...(c?.gente ?? {}), ...mais } as Record<string, Gente70>, nomes, ano: anoDe(v.t) });
export const texto71 = (v: Vida, t: string, c?: CasoInq71): string => dizer70(t, elenco(v, v.investigar71!.inq!, c));
export const saiu71 = (v: Vida, c: CasoInq71, d: string): boolean => { const x = c.feitas.find(f => f[0] === d); return !!x && (inquerito71(c.id)?.dil.find(y => y.id === d)?.tipo !== 'pericia' || x[1] < v.t); };
const aponta = (d: Dil71, s: Sus71) => !!d.t[s];
/** O que a pasta pesa contra quem fez: rua, conversa e papel valem 1; ordem do juiz e perícia, 2. Quem cedeu na conversa, mais 1. */
export function peso71(v: Vida, c: CasoInq71): number {
  const d = inquerito71(c.id); if (!d) return 0;
  return d.dil.reduce((n, x) => n + (saiu71(v, c, x.id) && aponta(x, c.ver) ? PESO[x.tipo] : 0), 0) + (c.ouvi?.[c.ver] ? 1 : 0) + (c.suja ? 2 : 0) + (c.novo ? 1 : 0);
}
export const falta71i = (i: Inquerito71): number => BASTA71 - (i.mp.fe >= 70 ? 1 : 0);
export const vezes71 = (i: Inquerito71): number => Math.max(0, VEZES71 + i.extra - i.usou);
/** Quem está ao lado faz esta sem gastar a sua vez? */
export const porConta71 = (i: Inquerito71, tipo: Dil71['tipo']): boolean => !i.parUsou && i.par.conf >= 25 && i.par.jeito === tipo;
export interface Ficha71 { id: string; r: string; texto: string; espera?: boolean }
export function pasta71(v: Vida, c: CasoInq71): Ficha71[] {
  const d = inquerito71(c.id); if (!d) return [];
  const novo: Ficha71[] = c.novo ? [{ id: 'novo', r: 'O que os anos trouxeram', texto: `Alguém que tinha medo, e já não tem, assinou uma folha sobre ${c.gente[c.ver].nome}.` }] : [];
  return [...novo, ...c.feitas.flatMap(([id]) => { const x = d.dil.find(y => y.id === id); return x ? [{ id, r: texto71(v, x.r, c), texto: saiu71(v, c, id) ? texto71(v, x.t[c.ver] ?? x.t.z, c) : 'O resultado chega no ano que vem.', espera: !saiu71(v, c, id) }] : []; })];
}
export interface Abertura71 { id: string; nome: string; abre: string; velho?: number }
export function mesa71(v: Vida): Abertura71[] {
  const i = v.investigar71?.inq; if (!i || i.caso) return [];
  return i.mesa.flatMap(m => {
    const p = m.startsWith('p:') ? i.parados.find(c => c.id === m.slice(2)) : undefined, d = inquerito71(p?.id ?? m); if (!d) return [];
    const r = rngDe(v.id, 'inq71', d.id, 'gente', p?.t ?? i.n), g = p?.gente ?? elencoDo(v, d, r);
    return [{ id: m, nome: d.nome, abre: dizer70(d.abre, elenco(v, i, undefined, g)), velho: p ? anoDe(p.t) : undefined }];
  });
}
function elencoDo(v: Vida, d: Inq71, r: ReturnType<typeof rngDe>): CasoInq71['gente'] {
  const us = new Set([v.eu.nome, v.investigar71?.inq?.par.g.nome ?? '', v.investigar71?.inq?.chefe.nome ?? '', v.investigar71?.inq?.mp.g.nome ?? '']);
  // Papel com o mesmo nome nos dois gêneros que só cabe num ("ex-marido", "o próprio contador"): o gênero vem do papel.
  const fixo = (m: string, f: string): Gente70['genero'] | undefined => (m === f && /^(ex-marido|ex-namorado|o próprio)/.test(m) ? 'masculino' : undefined);
  const de = ([m, f, i]: readonly [string, string, number, ...string[]]) => gentil71(v, r, i, us, fixo(m, f));
  return { v: de(d.v), a: de(d.sus.a), b: de(d.sus.b), c: de(d.sus.c) };
}
export const papel71 = (x: readonly [string, string, number, ...string[]], g: Gente70): string => (g.genero === 'feminino' ? x[1] : x[0]);

function ctx(v: Vida): CtxDel71 {
  const i = v.investigar71!.inq!, r = retrato71(v), m = r.mora, amor = parceiro(v)?.p;
  return {
    chefia: chefia(v), br: r.pais === 'BR', ano: r.ano, r, un: unidadeAtual403(v)?.id ?? 'distrito', caso: i.caso?.id, anosDoCaso: i.caso ? (v.t - i.caso.t) / 12 : 0, feitas: i.caso?.feitas.length ?? 0,
    parado: i.parados[0]?.id, contato: i.feitos.find(f => !f.ligou)?.id, anosJuntos: (v.t - i.par.t) / 12, anosDeCasa: (v.t - (v.trabalho.atual?.tInicio ?? v.t)) / 12,
    crianca: m.find(x => x.idade >= 5 && x.idade <= 13 && v.vinculos[x.p.id]?.parentesco === 'filho')?.p, jovem: m.find(x => x.idade >= 18 && x.idade <= 30 && v.vinculos[x.p.id]?.parentesco === 'filho')?.p,
    amor: amor && m.some(x => x.p.id === amor.id) ? amor : undefined, idoso: m.find(x => x.idoso)?.p, bicho: r.bichos[0]
  };
}
const PALAVRA: [keyof EfDel71, string, string][] = [['des', 'o seu desempenho sobe', 'o seu desempenho cai'], ['par', 'a confiança de {p} sobe', 'a confiança de {p} cai'], ['mp', 'a confiança de {m} sobe', 'a confiança de {m} cai'], ['fel', 'o ânimo sobe', 'o ânimo cai'], ['est', 'o estresse sobe', 'o estresse cai'], ['q', 'o laço com {q} melhora', 'o laço com {q} piora']];
export function dizEf71(e: EfDel71): string {
  const l = [e.vez ? (e.vez > 0 ? 'uma diligência a mais neste ano' : 'uma diligência a menos neste ano') : '', e.dica ? 'aparece uma pista do que falta' : '', e.suja ? 'a pasta ganha peso, com um papel que pode derrubar tudo' : '', e.pad ? 'pode virar processo administrativo' : '', e.troca ? 'outra pessoa passa a trabalhar com você' : '',
    ...PALAVRA.map(([k, s, c]) => { const n = e[k] as number | undefined; return n ? (n > 0 ? s : c) : ''; })].filter(Boolean).join('; ');
  return l ? `${l[0].toUpperCase()}${l.slice(1)}.` : 'Nada muda agora.';
}
export function eventoInq71(v: Vida): { id: string; titulo: string; texto: string; ops: { rotulo: string; ef: string }[] } | undefined {
  const i = v.investigar71?.inq, e = i?.ev && EVENTOS_DEL71.find(x => x.id === i.ev!.id); if (!i || !e) return undefined;
  const f = falar(v, i);
  return { id: e.id, titulo: f(e.t), texto: f(e.s), ops: e.ops.map(o => ({ rotulo: f(o[0]), ef: f(dizEf71(o[1])) })) };
}
function falar(v: Vida, i: Inquerito71): (t: string) => string {
  const q = i.ev?.q ? v.pessoas[i.ev.q] : undefined, ct = i.feitos.find(f => f.id === i.ev?.ct);
  const e = elenco(v, i, i.caso, { ...(q ? { q: { nome: q.nome, sobrenome: q.sobrenome, genero: q.genero, idade: 0 } } : {}), ...(ct ? { contato: ct.v } : {}) }, { parado: inquerito71(i.ev?.pd ?? '')?.nome ?? '' });
  return t => dizer70(t, e);
}

/* ------------------------------------------------------------------ mudar */

const nota = (i: Inquerito71, t: number, texto: string) => { i.hist = [{ t, texto }, ...i.hist].slice(0, 24); };
export const desemp71 = (v: Vida, n: number) => { const e = v.trabalho.atual; if (e) e.desempenho = clamp((e.desempenho ?? 60) + n); };
function novoColega(v: Vida, i: Pick<Inquerito71, 'n'>, antes?: string): Colega71 {
  const r = rngDe(v.id, 'par71', v.t, i.n), js = JEITOS71.filter(j => j.id !== antes);
  return { g: gentil71(v, r, r.int(28, 52), new Set([v.eu.nome])), t: v.t, conf: 50, jeito: r.pick(js).id };
}
/** Uma pista de quem entende: qual diligência que ainda não foi feita aponta para alguém. */
function dica(v: Vida, i: Inquerito71): string {
  const c = i.caso, d = c && inquerito71(c.id), x = d?.dil.filter(y => aponta(y, c!.ver) && !c!.feitas.some(f => f[0] === y.id) && !c!.foi.includes(y.id)).sort((a, b) => PESO[b.tipo] - PESO[a.tipo])[0];
  return x ? ` Vale tentar: "${texto71(v, x.r, c)}".` : '';
}
function porNaMesa(v: Vida): void {
  const i = v.investigar71!.inq!, un = unidadeAtual403(v)?.id ?? 'distrito', ano = anoDe(v.t), r = rngDe(v.id, 'mesa71', v.t, i.n), l: string[] = [];
  const casos = INQUERITOS71.map(d => ({ id: d.id, d, peso: d.un.includes(un) ? (un !== 'distrito' && d.un[0] === un ? 12 : 6) : 1, regra: { espera: 15 } }))
    .filter(({ d }) => (!d.desde || ano >= d.desde) && (!d.ate || ano <= d.ate) && !i.parados.some(c => c.id === d.id) && !i.fora.some(f => f.c.id === d.id));
  for (let k = 0; k < 2; k++) { const x = sortear71(v, 'inq', casos.filter(y => !l.includes(y.id)), 0, r, false); if (x) l.push(x.id); }
  const p = i.parados.find(c => v.t - c.t >= 48); if (p) l.push(`p:${p.id}`);
  i.mesa = l;
}
function sortearEvento(v: Vida): void {
  const i = v.investigar71!.inq!, c = ctx(v), r = rngDe(v.id, 'evdel71', v.t); if (!r.chance(0.85)) return;
  const e = sortear71(v, 'del', EVENTOS_DEL71.map(x => ({ ...x, regra: { espera: 14 } })), c, r); if (!e) return;
  i.ev = { id: e.id, q: e.q?.(c)?.id, pd: e.id === 'carta' ? c.parado : undefined, ct: e.id === 'contato_natal' ? c.contato : undefined };
}
function responder(v: Vida, op: number): string {
  const i = v.investigar71!.inq!, d = EVENTOS_DEL71.find(x => x.id === i.ev?.id); if (!d) { i.ev = undefined; return ''; }
  const [, e, t] = d.ops[op] ?? d.ops[d.ops.length - 1], f = falar(v, i), q = i.ev!.q; let s = f(t);
  if (e.vez) i.extra += e.vez; if (e.par) i.par.conf = clamp(i.par.conf + e.par); if (e.mp) i.mp.fe = clamp(i.mp.fe + e.mp); if (e.des) desemp71(v, e.des);
  if (e.est) v.mente.estresse = clamp(v.mente.estresse + e.est); if (e.fel) v.mente.felicidade = clamp(v.mente.felicidade + e.fel); if (e.q) laco70(v, q, e.q);
  if (e.suja && i.caso) i.caso.suja = true; if (e.dica) s += dica(v, i);
  if (e.pad) { const fa = farda403(v); if (fa && rngDe(v.id, 'pad71', v.t).chance(0.35)) { fa.pad += 1; s += ' Virou processo administrativo.'; } }
  if (e.troca) { i.par = novoColega(v, i, i.par.jeito); s += ` No lugar, chegou ${i.par.g.nome}.`; }
  i.ev = undefined; nota(i, v.t, s); return s;
}
function guardar(i: Inquerito71, c: CasoInq71): void { i.parados = [...i.parados.filter(x => x.id !== c.id), c].slice(-4); }
/** A resposta do Ministério Público, no ano seguinte ao relatório. */
function julgar(v: Vida, i: Inquerito71, c: CasoInq71, s: Sus71): string {
  const d = inquerito71(c.id)!, r = rngDe(v.id, 'mp71', c.id, v.t), nome = c.gente[s].nome, T = (t: string) => texto71(v, t, c); let p = peso71(v, c), abre = '';
  if (c.suja) { if (r.chance(0.6)) { c.suja = undefined; p -= 2; i.mp.fe = clamp(i.mp.fe - 20); const f = farda403(v); if (f) f.pad += 1; desemp71(v, -6); abre = `A defesa perguntou de onde veio aquele papel. Ele saiu da pasta, e você ganhou um processo administrativo. `; } }
  if (s === c.ver && p >= falta71i(i)) {
    i.mp.fe = clamp(i.mp.fe + 10); desemp71(v, 6); v.mente.felicidade = clamp(v.mente.felicidade + 6);
    const f = farda403(v), elogio = f && p >= 6; if (elogio) f.elogios += 1;
    i.feitos = [...i.feitos, { id: c.id, t: v.t, s, v: c.gente.v, x: c.gente[s] }].slice(-30);
    const t = `${abre}O Ministério Público levou ${nome} ao juiz. ${T(d.fim[s])}${elogio ? ' Elogio na sua ficha.' : ''}`;
    escrever(v, { texto: `${d.nome}: ${T(d.fim[s])}`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true }); return t;
  }
  c.devolvido = (c.devolvido ?? 0) + 1;
  const certo = s === c.ver, porque = T(certo ? r.pick(DEVOLVE71) : r.pick(OUTRO71)); i.mp.fe = clamp(i.mp.fe - (certo ? 3 : 15));
  if (!certo) { v.mente.estresse = clamp(v.mente.estresse + 6); desemp71(v, -4); }
  if (c.devolvido >= 3 || i.caso) { c.t = v.t; guardar(i, c); if (c.devolvido >= 3) c.devolvido = 0; return `${abre}${d.nome}: ${i.mp.g.nome} devolveu o relatório. ${porque} Como não dá para tocar agora, o caso foi para a gaveta.`; }
  i.caso = c; return `${abre}${d.nome}: ${i.mp.g.nome} devolveu o relatório. ${porque} A pasta está de volta na sua mesa.`;
}

/* ------------------------------------------------------------------ agir */

const outros = (v: Vida, op: OpInquerito71): Veredito | undefined => (v.justica?.prisao ? bloqueio('incompativel', 'Na prisão, não.') : !portaInquerito71(v) ? bloqueio('requisito', 'É trabalho de quem investiga na polícia.') : op.acao !== 'abrir' && !v.investigar71?.inq ? bloqueio('requisito', 'Primeiro, sente à mesa.') : undefined);
/** As diligências que ainda se podem fazer, com o motivo quando não. */
export const abertas71 = (_v: Vida, c: CasoInq71): Dil71[] => (inquerito71(c.id)?.dil ?? []).filter(d => !c.feitas.some(f => f[0] === d.id) && !c.foi.includes(d.id));
export function dispInquerito71(v: Vida, op: OpInquerito71): Veredito {
  const x = outros(v, op); if (x) return x;
  const i = v.investigar71?.inq; if (op.acao === 'abrir') return i ? bloqueio('impossivel', 'A mesa já é sua.') : PERMITIDO;
  if (!i) return bloqueio('requisito', 'Primeiro, sente à mesa.');
  const c = i.caso, semVez = bloqueio('incompativel', 'As diligências deste ano acabaram. O ano que vem traz mais.');
  switch (op.acao) {
    case 'evento': return eventoInq71(v)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Isso já se resolveu.');
    case 'pegar': return c ? bloqueio('incompativel', 'Uma pasta por vez.') : i.mesa.includes(op.id) ? PERMITIDO : bloqueio('impossivel', 'Essa pasta não está na mesa.');
    case 'ligar': return !c ? bloqueio('requisito', 'Não há caso aberto.') : !i.feitos[op.k] || i.feitos[op.k].ligou ? bloqueio('impossivel', 'Essa pessoa já ajudou.') : dica(v, i) ? PERMITIDO : bloqueio('incompativel', 'Ninguém de fora sabe mais que a pasta.');
  }
  if (!c) return bloqueio('requisito', 'Não há caso aberto.');
  switch (op.acao) {
    case 'dil': {
      const d = abertas71(v, c).find(y => y.id === op.id); if (!d) return bloqueio('impossivel', 'Isso já não pode ser feito.');
      if (d.tipo === 'ordem' && peso71(v, c) < 2) return bloqueio('requisito', 'O juiz só assina com dois indícios contra a mesma pessoa.');
      return vezes71(i) > 0 || porConta71(i, d.tipo) ? PERMITIDO : semVez;
    }
    case 'chamar': return c.ouvi?.[op.s] !== undefined ? bloqueio('incompativel', 'Essa conversa já aconteceu.') : c.feitas.length < 2 ? bloqueio('requisito', 'Sem duas folhas na pasta, a conversa é curta.') : vezes71(i) > 0 ? PERMITIDO : semVez;
    case 'relatorio': return c.feitas.length < 2 ? bloqueio('requisito', 'A pasta ainda está quase vazia.') : pasta71(v, c).some(f => f.espera) ? bloqueio('requisito', 'Falta chegar o resultado da perícia.') : PERMITIDO;
    default: return PERMITIDO;
  }
}
function abrir(v: Vida): string {
  const r = rngDe(v.id, 'delegacia71', v.t), us = new Set([v.eu.nome]);
  const chefe = gentil71(v, r, 54, us), mp = gentil71(v, r, 41, us);
  const inq: Inquerito71 = { desde: v.t, t: v.t, mun: v.moradia.municipioId, usou: 0, extra: 0, par: novoColega(v, { n: 0 }), chefe, mp: { g: mp, fe: 50 }, mesa: [], fora: [], parados: [], feitos: [], ult: [], hist: [], n: 0 };
  v.investigar71 = { ...v.investigar71, inq };
  porNaMesa(v); return `${inq.par.g.nome} já tinha posto uma cadeira ao lado da sua. Há pastas esperando em cima da mesa.`;
}
export function fazerInquerito71(v: Vida, op: OpInquerito71): string {
  if (!podeTentar(dispInquerito71(v, op))) return '';
  if (op.acao === 'abrir') return abrir(v);
  const i = v.investigar71!.inq!, c = i.caso, T = (t: string) => texto71(v, t, c);
  switch (op.acao) {
    case 'evento': return responder(v, op.op);
    case 'pegar': {
      if (op.id.startsWith('p:')) { const p = i.parados.find(x => x.id === op.id.slice(2))!; i.parados = i.parados.filter(x => x !== p); p.t = v.t; p.novo = true; i.caso = p; i.mesa = []; return `A pasta "${inquerito71(p.id)!.nome}" voltou à mesa, com uma folha nova.`; }
      const d = inquerito71(op.id)!, r = rngDe(v.id, 'inq71', d.id, 'gente', i.n); marcar71(v, 'inq', d.id); const gente = elencoDo(v, d, r);
      i.caso = { id: d.id, t: v.t, ver: rngDe(v.id, 'ver71', d.id, v.t).pick(['a', 'b', 'c'] as const), gente, feitas: [], foi: [] };
      i.mesa = []; escrever(v, { texto: `Assumiu um inquérito: ${d.nome}.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
      return `${d.nome}: a pasta é sua. Três nomes, e um deles sabe mais do que diz.`;
    }
    case 'ligar': { const f = i.feitos[op.k]; f.ligou = true; const s = `${f.v.nome}, de "${inquerito71(f.id)?.nome}", atendeu no segundo toque, perguntou por você e pensou um pouco.${dica(v, i)}`; nota(i, v.t, s); return s; }
    case 'dil': {
      const d = abertas71(v, c!).find(y => y.id === op.id)!; if (porConta71(i, d.tipo)) i.parUsou = true; else i.usou += 1;
      c!.feitas.push([d.id, v.t]); v.mente.estresse = clamp(v.mente.estresse + 1);
      return d.tipo === 'pericia' ? 'O pedido foi para o laboratório. O resultado chega no ano que vem.' : T(d.t[c!.ver] ?? d.t.z);
    }
    case 'chamar': {
      i.usou += 1; const r = rngDe(v.id, 'chama71', c!.id, op.s), d = inquerito71(c!.id)!, certo = op.s === c!.ver && peso71(v, c!) >= 2, diz = `"${d.sus[op.s][3]}"`, n = c!.gente[op.s].nome;
      c!.ouvi = { ...c!.ouvi, [op.s]: certo };
      const ja = i.feitos.length + c!.feitas.length; if (certo) return `${n} disse: ${diz} ${T(CEDEU71[(r.int(0, 5) + ja) % 6])}`;
      let extra = '';
      // Chamar cedo, ou a pessoa errada, avisa quem fez: some a testemunha que ainda não foi ouvida.
      const some = abertas71(v, c!).find(y => y.vai); if (some) { c!.foi.push(some.id); extra = ` E a conversa assustou mais gente. ${T(some.vai!)}`; }
      return `${n} disse: ${diz} ${T(op.s === c!.ver ? NAO_CEDEU71[[0, 3, 5][ja % 3]] : NAO_CEDEU71[(r.int(0, 5) + ja) % 6])}${extra}`;
    }
    case 'relatorio': i.fora.push({ c: c!, s: op.s }); i.caso = undefined; porNaMesa(v); return `O relatório seguiu com o nome de ${c!.gente[op.s].nome}. ${i.mp.g.nome} responde no ano que vem.`;
    case 'parar': { c!.t = v.t; guardar(i, c!); i.caso = undefined; porNaMesa(v); return `${inquerito71(c!.id)!.nome} foi para a gaveta. Daqui a alguns anos, pode voltar.`; }
  }
}
/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => {
  const i = v.investigar71?.inq; if (!i) return;
  if (!portaInquerito71(v)) {
    if (v.justica?.prisao) return; // a mesa espera: quem perder o cargo cai no caso de baixo, depois de solto
    const ab = i.caso ? inquerito71(i.caso.id)?.nome : undefined, n = i.feitos.length;
    escrever(v, { texto: `Deixou a mesa de investigação${n ? `, com ${n} ${n === 1 ? 'caso resolvido' : 'casos resolvidos'}` : ''}. ${ab ? `A pasta "${ab}" ficou com ${i.par.g.nome}.` : `${i.par.g.nome} ficou com a sua cadeira.`}`, relevancia: 'biografia', tema: 'trabalho', escolha: false });
    v.investigar71 = { ...v.investigar71, inq: undefined }; return;
  }
  if (i.mun !== v.moradia.municipioId) {
    const velho = i.par.g.nome, nome = i.caso ? inquerito71(i.caso.id)?.nome : undefined, feitos = i.feitos, desde = i.desde;
    abrir(v); const j = v.investigar71!.inq!; j.desde = desde; j.feitos = feitos; j.ult = [`Cidade nova, delegacia nova. ${nome ? `A pasta "${nome}" ficou com ${velho}.` : `${velho} mandou um cartão.`} Quem trabalha com você agora é ${j.par.g.nome}.`];
    return;
  }
  const l: string[] = [], c = i.caso;
  if (i.ev) l.push(responder(v, -1));
  // Um ano inteiro sem mexer na pasta: quem trabalha ao lado fez o que dava.
  if (!c && i.mesa.length && !i.fora.length && !i.usou && v.t - i.t >= 12) { const m = i.mesa.find(x => !x.startsWith('p:')); if (m) l.push(`Ninguém escolheu uma pasta, e ${i.par.g.nome} abriu a de cima. ${fazerInquerito71(v, { o: 'investigar71', de: 'inq', acao: 'pegar', id: m })}`); }
  if (c && !i.usou && !i.parUsou) {
    const r = rngDe(v.id, 'sozinho71', v.t), ds = abertas71(v, c).filter(d => d.tipo !== 'ordem' || peso71(v, c) >= 2);
    for (const d of [r.pick(ds), r.pick(ds)].filter((d, k, a) => d && a.indexOf(d) === k)) { c.feitas.push([d.id, v.t - 1]); l.push(`${i.par.g.nome} tocou a pasta sem você. ${texto71(v, d.t[c.ver] ?? d.t.z, c)}`); }
    if (v.t - c.t >= 36 && i.caso === c) {
      if (peso71(v, c) >= falta71i(i)) { i.fora.push({ c, s: c.ver }); i.caso = undefined; l.push(`${i.chefe.nome} mandou fechar o relatório de "${inquerito71(c.id)!.nome}".`); }
      else { c.t = v.t; guardar(i, c); i.caso = undefined; l.push(`${inquerito71(c.id)!.nome}: ${texto71(v, r.pick(PAROU71), c)}`); }
    }
  }
  // As testemunhas não esperam para sempre.
  if (i.caso && v.t - i.caso.t >= 12) for (const d of abertas71(v, i.caso)) if (d.vai) { i.caso.foi.push(d.id); l.push(texto71(v, d.vai, i.caso)); }
  const fora = i.fora; i.fora = []; for (const f of fora) l.push(julgar(v, i, f.c, f.s));
  if (i.caso && v.t - i.caso.t >= 72) { const x = i.caso; x.t = v.t; guardar(i, x); i.caso = undefined; l.push(`${inquerito71(x.id)!.nome}: seis anos na mesma mesa. ${texto71(v, PAROU71[0], x)}`); }
  i.par.g.idade += 1; i.chefe.idade += 1; i.n += 1; i.usou = 0; i.extra = 0; i.parUsou = undefined; i.t = v.t;
  if (i.par.g.idade >= 62) { const n = i.par.g.nome; i.par = novoColega(v, i, i.par.jeito); l.push(`${n} se aposentou e deixou a cadeira regulada para ${i.par.g.nome}.`); }
  if (i.chefe.idade >= 64) { const n = i.chefe.nome; i.chefe = gentil71(v, rngDe(v.id, 'chefe71', v.t), 50, new Set([v.eu.nome, i.par.g.nome])); l.push(`${n} saiu. Quem manda agora é ${i.chefe.nome}.`); }
  if (!i.caso) porNaMesa(v);
  sortearEvento(v);
  i.ult = l.filter(Boolean); for (const x of i.ult) nota(i, v.t, x);
});
ESPERAS58.push(v => {
  const i = v.investigar71?.inq; if (!i || !portaInquerito71(v)) return undefined;
  const e = eventoInq71(v); return e ? { id: `investigar71:${e.id}:${i.n}`, titulo: e.titulo, onde: 'Trabalho › Inquérito' } : undefined;
});
