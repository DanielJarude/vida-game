/**
 * VIDA 71 · AS EXPEDIÇÕES DE ARQUEOLOGIA.
 *
 *   conseguir   a verba (que decide quantos dias há), a licença, a equipe e o que fica combinado em casa
 *   escavar     doze quadrículas, três camadas; cada ferramenta gasta dias e quebra (ou não) o que encontra
 *   entender    três perguntas; a resposta só vale com achados que a mostrem
 *   a peça      quem vai guardar: é sempre empréstimo. Nada que sai da terra vira posse de ninguém.
 *
 * O mapa de cada sítio é catálogo (`dados/sitios71`); aqui só se guardam ids e números. Quem ficou em casa entra por
 * `dados/casaArq71`: a conversa antes de partir e a ligação no meio. Estado: `v.arqueologia71` (opcional).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idadePessoa, lembrarCom, parceiro, vinculosVivos } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { gestacaoEmCurso } from '../sistemas/familia';
import { contratar, elegibilidade } from '../sistemas/trabalho';
import { ocupacao, ocupacaoOuNula } from '../dados/ocupacoes';
import { DEGRAUS_ARQ71 } from '../dados/ocupacoes71';
import { paisDaVida } from '../mundo/vida';
import { gastar70, humor70, laco70, podePagar70, preco70, viva70 } from '../v70/efeitos70';
import { dizer70, gente70, type Gente70 } from '../v70/dados/molde70';
import { CASA71, casa71, LIGA71, type CasoCasa71, type CtxArq71, type OpCasa71 } from './dados/casaArq71';
import { emQ71, nomeQ71, sitio71, SITIOS71, type Ach71, type Destino71, type Esc71, type Est71, type Perg71, type Sitio71, type Verba71 } from './dados/sitios71';
import { retrato71, sortear71 } from './retrato71';

export type Ajuda71 = 'chao' | 'des' | 'aj';
export type Nota71 = 'firme' | 'quase' | 'errada' | 'fora' | 'nao';
export interface Casa71 { id: string; q?: string; op?: number }
export interface Exp71 {
  s: string; /** Quando o convite foi aceito. */ t: number; /** 0 conseguir, 1 escavar, 2 entender, 3 a peça. */ et: 0 | 1 | 2 | 3; /** Quando partiu. */ foi?: number;
  verba?: Verba71; lic?: 0 | 1; eq: Ajuda71[]; casa?: Casa71; liga?: Casa71; leva?: string; mais: number;
  dias: number; total: number; fundo: number[]; cego: number[]; tem: Record<string, Est71>; conf: number; hist: number; msg?: string; log: string[];
  ev?: 'esp' | 'meio' | 'liga'; meio?: true; rep?: 'cobrir' | 'estudar' | 'calar'; escrito: Record<string, { h: string; n: Nota71 }>; ouvi: string[]; dest?: Destino71; par?: 'sim' | 'nao' | 'lei';
}
export interface FeitaArq71 { s: string; t: number; bem: boolean; dest?: Destino71; conf: number; hist: number; sala: string[]; tem: Record<string, Est71>; temas: number; par?: Exp71['par']; gasto: number; verba: Verba71; lig?: string }
export interface Arqueologia71 { desde: number; nome: number; gente: Record<'chao' | 'des', Gente70>; exp?: Exp71; feitas: FeitaArq71[] }
export type OpArqueologia71 =
  | { o: 'arqueologia71'; acao: 'aceitar'; s: string }
  | { o: 'arqueologia71'; acao: 'verba'; k: Verba71 }
  | { o: 'arqueologia71'; acao: 'licenca' | 'casa' | 'evento' | 'par'; op: number }
  | { o: 'arqueologia71'; acao: 'equipe'; k: Ajuda71 }
  | { o: 'arqueologia71'; acao: 'partir' | 'fechar' | 'recusar' | 'subir' }
  | { o: 'arqueologia71'; acao: 'cavar'; q: number; f: 1 | 2 | 3 }
  | { o: 'arqueologia71'; acao: 'escrever'; p: string; h: string; pr: string[] }
  | { o: 'arqueologia71'; acao: 'visitar'; k: string }
  | { o: 'arqueologia71'; acao: 'destino'; k: Destino71 }
  | { o: 'arqueologia71'; acao: 'abrir'; sala: string[] };

export const degrauArq71 = (v: Vida): number => DEGRAUS_ARQ71.indexOf(v.trabalho.atual?.ocupacaoId as typeof DEGRAUS_ARQ71[number]);
export const estadoArq71 = (v: Vida): Arqueologia71 => v.arqueologia71 ?? novo(v);
function novo(v: Vida): Arqueologia71 {
  const r = rngDe(v.id, 'arq71'), us = new Set([v.eu.nome]), pais = paisDaVida(v), ano = anoDe(v.t);
  return { desde: v.t, nome: 40, gente: { chao: gente70(r, pais, ano, r.int(46, 60), us), des: gente70(r, pais, ano, r.int(23, 34), us) }, feitas: [] };
}
/** Os textos do sítio mudam com o ano em que a expedição começou. */
export const dizSitio71 = (v: Vida, t: string): string => dizer70(t, { gente: {}, ano: anoDe(v.arqueologia71?.exp?.t ?? v.t) });

/* ------------------------------------------------------------------ esta vida */

export function ctxArq71(v: Vida, s?: Sitio71): CtxArq71 {
  const r = retrato71(v), x = v.arqueologia71?.exp, viz = vinculosVivos(v), par = parceiro(v)?.p;
  const casa = (a: number, b: number) => r.mora.find(m => m.idade >= a && m.idade <= b && m.p.id !== par?.id);
  const meu = (p: Pessoa) => v.vinculos[p.id]?.parentesco === 'filho';
  const filho = (a: number, b: number) => r.mora.find(m => m.idade >= a && m.idade <= b && (meu(m.p) || v.vinculos[m.p.id]?.parentesco === 'enteado'))?.p;
  const g = gestacaoEmCurso(v);
  const levou = viva70(v, x?.leva);
  return {
    r, ano: r.ano, longe: !!s && s.pais !== r.pais, primeira: !(v.arqueologia71?.feitas ?? []).some(f => sitio71(f.s)?.pais !== r.pais),
    amor: par && r.mora.some(m => m.p.id === par.id) ? par : undefined, bebe: filho(0, 2), crianca: filho(4, 12), jovem: filho(13, 17), adulto: filho(18, 35), idoso: casa(70, 120)?.p,
    cachorro: r.bichos.find(b => b.especie === 'cachorro'), gato: r.bichos.find(b => b.especie === 'gato'),
    amigo: viz.filter(y => !y.p.especie && !y.vin.parentesco && !y.vin.romance && y.vin.proximidade >= 50 && idadePessoa(v, y.p) >= 20 && !y.vin.convivio.includes('casa')).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0]?.p,
    velho: viz.find(y => (y.vin.parentesco === 'mae' || y.vin.parentesco === 'pai') && !y.vin.convivio.includes('casa') && idadePessoa(v, y.p) >= 60 && y.vin.proximidade >= 35)?.p,
    filhoFora: viz.find(y => y.vin.parentesco === 'filho' && !y.vin.convivio.includes('casa') && idadePessoa(v, y.p) >= 5 && idadePessoa(v, y.p) <= 14)?.p,
    ...(g?.descoberta ? (g.gestanteId === 'eu' ? { gravida: 'eu' as const } : par && g.gestanteId === par.id ? { gravida: par } : {}) : {}),
    ...(levou ? (levou.especie ? { levouBicho: levou } : { levou }) : {})
  };
}
function dizCasa(v: Vida, t: string, q?: string): string {
  const x = v.arqueologia71?.exp, S = x && sitio71(x.s), c = ctxArq71(v, S), g = (p?: Pessoa): Gente70 | undefined => (p ? { nome: p.nome, sobrenome: '', genero: p.genero, idade: 0 } : undefined);
  const gente = Object.fromEntries(Object.entries({ q: g(viva70(v, q)), a: g(c.amor), m: g(c.amigo) }).filter((e): e is [string, Gente70] => !!e[1]));
  const s = dizer70(t, { gente, ano: anoDe(v.t) }); return s.charAt(0).toUpperCase() + s.slice(1);
}
function sorteiaCasa(v: Vida, pool: 'arqcasa' | 'arqliga', S: Sitio71): Casa71 | undefined {
  const c = ctxArq71(v, S), l = pool === 'arqcasa' ? CASA71 : LIGA71;
  const cabe = l.filter(x => (!x.quando || x.quando(c)) && (!x.quem || x.quem(c)) && x.ops.filter(o => !o.se || o.se(c)).length > 1).map(x => ({ id: x.id, peso: x.peso, regra: { espera: 16 } }));
  const x = sortear71(v, pool, cabe, c, rngDe(v.id, v.t, pool)); if (!x) return undefined;
  const q = casa71(x.id)?.quem?.(c); return { id: x.id, ...(q ? { q: q.id } : {}) };
}
/** Se quem estava na história saiu de cena, a conversa some. */
const casaViva = (v: Vida, k?: Casa71): CasoCasa71 | undefined => { const d = k && casa71(k.id); return d && (!k!.q || viva70(v, k!.q)) ? d : undefined; };
export interface OpVista71 { i: number; rotulo: string; ef: string; custo: number }
export interface CasaVista71 { titulo: string; sobre: string; texto: string; q?: Pessoa; ops: OpVista71[]; dito?: string }
const efCasa = (v: Vida, o: OpCasa71, q?: Pessoa): string => {
  const c = ctxArq71(v);
  const s = [o.custo ? (o.custo > 0 ? `Custa ${fmt(preco70(v, o.custo))}` : `Entram ${fmt(preco70(v, -o.custo))}`) : 'De graça', o.dias ? `${Math.abs(o.dias)} ${Math.abs(o.dias) > 1 ? 'dias' : 'dia'} ${o.dias > 0 ? 'a mais' : 'a menos'} de escavação` : '',
    o.laco && q ? `o laço com ${q.nome} ${o.laco > 0 ? 'melhora' : 'piora'}` : '', o.amor && c.amor ? `com ${c.amor.nome}, ${o.amor > 0 ? 'melhora' : 'piora'}` : '', o.conf ? `o lugar confia ${o.conf > 0 ? 'mais' : 'menos'}` : '', o.est ? `o estresse ${o.est > 0 ? 'sobe' : 'cai'} ${Math.abs(o.est)}` : ''].filter(Boolean);
  return s.join('; ');
};
export function casaVista71(v: Vida, qual: 'casa' | 'liga'): CasaVista71 | undefined {
  const k = v.arqueologia71?.exp?.[qual], d = casaViva(v, k); if (!k || !d) return undefined;
  const c = ctxArq71(v, sitio71(v.arqueologia71!.exp!.s)), q = viva70(v, k.q);
  return { titulo: dizCasa(v, d.t, k.q), sobre: dizCasa(v, d.sobre, k.q), texto: dizCasa(v, d.corpo, k.q), q, dito: k.op === undefined ? undefined : dizCasa(v, d.ops[k.op].res, k.q),
    ops: d.ops.map((o, i) => ({ o, i })).filter(({ o }) => !o.se || o.se(c)).map(({ o, i }) => ({ i, rotulo: dizCasa(v, o.r, k.q), ef: efCasa(v, o, q), custo: o.custo ? preco70(v, o.custo) : 0 })) };
}

/* ------------------------------------------------------------------ o convite */

const ESPERA_ENTRE = 24;
/** Os sítios que podem convidar agora: os do seu país primeiro; fora dele, só quem já coordena. */
export function ofertasArq71(v: Vida): Sitio71[] {
  const a = v.arqueologia71, g = degrauArq71(v); if (g < 1 || a?.exp) return [];
  const u = a?.feitas[a.feitas.length - 1]; if (u && v.t - u.t < ESPERA_ENTRE) return [];
  // Entre 1939 e 1945 não se atravessa o mar para escavar: só há convite de dentro do país.
  const ano = anoDe(v.t), pais = paisDaVida(v), guerra = ano >= 1939 && ano <= 1945, feitos = new Set(a?.feitas.map(f => f.s));
  const l = SITIOS71.filter(s => !feitos.has(s.id) && ano >= s.desde && ano <= (s.ate ?? 9999) && !(guerra && s.pais !== pais) && (g >= 2 || s.porte === 1 || s.pais === pais));
  const k = (a?.feitas.length ?? 0), resto = l.filter(s => s.pais !== pais), giro = resto.map((_, i) => resto[(i + (k + v.eu.tNasc) % resto.length) % resto.length]);
  return [...l.filter(s => s.pais === pais), ...giro].slice(0, g >= 2 ? 2 : 1);
}
export const abrePortas71 = (a: Arqueologia71): boolean => a.feitas.length > 0 && a.nome >= 60;
export const diasDe71 = (a: Arqueologia71, x: Exp71): number => { const S = sitio71(x.s)!; return Math.max(8, (x.verba ? S.verbas[x.verba].d : 0) + (x.eq.includes('des') ? 3 : 0) - (x.lic === 0 ? 2 : 0) + (abrePortas71(a) ? 2 : 0) + x.mais); };
export const faltaPartir71 = (v: Vida): string[] => { const x = v.arqueologia71?.exp; if (!x) return []; return [!x.verba ? 'verba' : '', x.lic === undefined ? 'licença' : '', x.casa && x.casa.op === undefined && casaViva(v, x.casa) ? 'casa' : '', x.eq.length < 2 ? 'equipe' : ''].filter(Boolean); };

/* ------------------------------------------------------------------ o terreno */

export function sinal71(x: Exp71, q: number): { t: string; algo: boolean } | undefined {
  const S = sitio71(x.s)!, c = x.fundo[q]; if (c > 2 || (q === S.esp.q && x.rep)) return undefined;
  if (x.cego.includes(q)) return { t: `${S.ferr[0]} rápido demais: o sinal foi embora. Não dá para saber o que vem agora.`, algo: false };
  if (q === S.esp.q && c === S.esp.c) return { t: S.esp.sinal, algo: true };
  const id = emQ71(S, q, c), f = S.FALSOS[`${q}-${c}`]; return id ? { t: S.ACH[id].sinal, algo: true } : f ? { t: f[0], algo: true } : { t: 'Tudo igual, sem nada à vista.', algo: false };
}
export const terminado71 = (x: Exp71, q: number): boolean => x.fundo[q] > 2 || (q === sitio71(x.s)!.esp.q && !!x.rep);
export const achadoTxt71 = (a: Ach71, e: Est71): string => (e === 'bom' ? a.diz : a.mal ?? a.diz);
const reg = (v: Vida, t: string) => { const x = v.arqueologia71!.exp!; x.log = [t, ...x.log].slice(0, 24); };
export function escolhas71(v: Vida): { e: Esc71; ef: string; nao?: string }[] {
  const x = v.arqueologia71?.exp, S = x && sitio71(x.s); if (!x || !S || (x.ev !== 'esp' && x.ev !== 'meio')) return [];
  return (x.ev === 'esp' ? S.esp : S.meio).ops.map(e => ({ e, ef: e.ef, ...(e.pede && x.conf < e.pede ? { nao: `${S.aqui.charAt(0).toUpperCase()}${S.aqui.slice(1)} ainda não confia tanto em você.` } : x.dias < e.dias ? { nao: `Só há ${x.dias} ${x.dias === 1 ? 'dia' : 'dias'}.` } : {}) }));
}
/** O evento do meio (a chuva, o rebanho, o trator) e a ligação de casa chegam conforme os dias vão. */
function depoisDoDia(v: Vida): void {
  const x = v.arqueologia71!.exp!; if (x.ev || x.dias <= 0) return;
  if (!x.meio && x.dias <= x.total / 2) { x.meio = true; x.ev = 'meio'; } else if (x.liga && x.liga.op === undefined && x.dias <= x.total * 0.75) { if (casaViva(v, x.liga)) x.ev = 'liga'; else x.liga = undefined; }
}
function cavar(v: Vida, q: number, f: 1 | 2 | 3): string {
  const x = v.arqueologia71!.exp!, S = sitio71(x.s)!, c = x.fundo[q];
  x.cego = x.cego.filter(y => y !== q);
  if (q === S.esp.q && c === S.esp.c) { x.dias -= 1; x.ev = 'esp'; x.msg = undefined; reg(v, `${nomeQ71(q)}: ${S.esp.t.charAt(0).toLowerCase()}${S.esp.t.slice(1)}.`); return S.esp.t; }
  x.fundo[q] = c + 1; const id = emQ71(S, q, c), falso = S.FALSOS[`${q}-${c}`]; let msg: string;
  if (id) { const e: Est71 = f >= S.ACH[id].dur ? 'bom' : 'mal'; x.tem[id] = e; msg = `${S.ACH[id].n}. ${dizSitio71(v, achadoTxt71(S.ACH[id], e))}`; x.hist += e === 'bom' ? 3 : 1; }
  else msg = falso ? falso[1] : f === 3 ? 'Nada. Nunca um pedaço de nada foi tão bem limpo.' : 'Nada, além de mais do mesmo.';
  if (f === 1 && x.fundo[q] < 3 && !x.eq.includes('chao')) x.cego.push(q);
  x.dias -= f; x.msg = msg; reg(v, `${nomeQ71(q)}, camada ${c + 1}: ${msg}`); depoisDoDia(v);
  return msg;
}
function cumprir(v: Vida, e: Esc71): string {
  const x = v.arqueologia71!.exp!, S = sitio71(x.s)!; let msg = e.msg;
  if (e.perde) {
    const [p1, t1] = S.meio.perde, [p2, t2] = S.meio.mal2, some = !x.tem[p1], some2 = e.perde > 1 && !x.tem[p2];
    if (some) x.fundo[S.ACH[p1].q] = Math.max(S.ACH[p1].c + 1, x.fundo[S.ACH[p1].q]); if (some2) x.fundo[S.ACH[p2].q] = Math.max(S.ACH[p2].c + 1, x.fundo[S.ACH[p2].q]);
    msg = (some ? t1 : S.meio.salvo) + (some2 ? t2 : '') + e.msg;
  }
  if (e.rep) x.rep = e.rep;
  x.ev = undefined; x.dias = Math.max(0, x.dias - e.dias); x.conf = clamp(x.conf + (e.conf ?? 0)); x.hist += e.hist ?? 0; x.msg = dizSitio71(v, msg); reg(v, e.log); depoisDoDia(v);
  return x.msg;
}
function responderCasa(v: Vida, qual: 'casa' | 'liga', i: number): string {
  const x = v.arqueologia71!.exp!, k = x[qual]!, d = casa71(k.id)!, o = d.ops[i], c = ctxArq71(v, sitio71(x.s));
  const s = dizCasa(v, o.res, k.q); k.op = i;
  if (o.custo) gastar70(v, 'Expedição: arranjos de casa', preco70(v, o.custo)); if (o.laco && k.q) laco70(v, k.q, o.laco); if (o.amor && c.amor) laco70(v, c.amor.id, o.amor);
  if (o.est) v.mente.estresse = clamp(v.mente.estresse + o.est); if (o.conf) x.conf = clamp(x.conf + o.conf); if (o.leva && k.q) x.leva = k.q;
  if (o.dias) { if (x.et === 0) x.mais += o.dias; else x.dias = Math.max(0, x.dias + o.dias); }
  if (qual === 'liga') { x.ev = undefined; x.msg = s; } reg(v, s); if (x.et === 1) depoisDoDia(v);
  return s;
}

/* ------------------------------------------------------------------ o relatório, a peça e a sala */

export const textoNota71 = (p: Perg71, e: { h: string; n: Nota71 }): string => e.n === 'nao' ? 'Você listou o que falta escavar. Uma aluna escolheu a pergunta para a tese dela.' : e.n === 'errada' ? p.errada[e.h] : e.n === 'firme' ? p.firme : e.n === 'quase' ? p.quase : 'A ideia estava certa, mas as peças que você mostrou falavam de outra coisa. Pediram para refazer.';
const NOTA: Record<Nota71, [number, number]> = { firme: [20, 9], quase: [11, 3], fora: [3, -4], errada: [-8, -10], nao: [8, 2] };
function escreverArq(v: Vida, p: Perg71, h: string, pr: string[]): string {
  const a = v.arqueologia71!, x = a.exp!;
  const pts = pr.reduce((s, k) => s + (p.vale.includes(k) ? (x.tem[k] === 'bom' ? 2 : 1) : -1), 0);
  const n: Nota71 = h === 'nao' ? 'nao' : h !== p.certa ? 'errada' : pts >= 3 ? 'firme' : pts >= 1 ? 'quase' : 'fora';
  x.escrito[p.id] = { h, n }; x.hist = clamp(x.hist + NOTA[n][0]); a.nome = clamp(a.nome + NOTA[n][1]);
  const s = dizSitio71(v, textoNota71(p, x.escrito[p.id])); reg(v, s); return s;
}
export const pecaDe71 = (x: Exp71): string | undefined => sitio71(x.s)!.ordem.find(k => x.tem[k]);
export function destinos71(v: Vida): { k: Destino71; rotulo: string; ef: string; nao?: string }[] {
  const x = v.arqueologia71?.exp, S = x && sitio71(x.s); if (!x || !S) return [];
  const nao: Partial<Record<Destino71, string | undefined>> = {
    perto: !x.ouvi.includes(guardaDe(S)) ? `Só ${S.nomes[guardaDe(S)][0]} sabe dizer se isso é permitido.` : x.conf < 60 ? 'Ainda não confiam em você para isso.' : undefined,
    dois: x.ouvi.includes(S.dono) ? undefined : `Falta ouvir ${S.nomes[S.dono][0]}.`, rico: x.verba !== 'rico' && !x.ouvi.includes(S.rico) ? `Você nem falou com ${S.nomes[S.rico][0]}.` : undefined
  };
  return (['perto', 'dois', 'capital', 'rico'] as const).map(k => ({ k, rotulo: S.dest[k][0], ef: dizSitio71(v, S.dest[k][1]), ...(nao[k] ? { nao: nao[k] } : {}) }));
}
/** Quem fala pelo governo do lugar. */
export const guardaDe = (S: Sitio71): string => Object.keys(S.gente).find(k => k !== S.dono && k !== S.rico)!;
const DEST: Record<Destino71, [conf: number, nome: number, hist: number]> = { perto: [25, 0, 6], dois: [12, 8, 0], capital: [-20, 12, 0], rico: [-35, -25, 0] };
export const convence71 = (x: Exp71): boolean => x.hist >= 45;
export const boa71 = (f: Pick<FeitaArq71, 'hist' | 'temas' | 'conf' | 'dest'>): boolean => f.hist + f.temas * 5 + Math.max(0, f.conf - 70) / 5 >= 50 && f.conf >= 50 && f.dest !== 'rico';
export const fimDaFeita71 = (f: FeitaArq71): string => { const S = sitio71(f.s)!; return `${f.sala.length ? S.sala[3 - Math.max(1, f.temas)] : 'Não havia peça para expor. O relatório inteiro coube em quatro páginas, com muito mapa.'} ${S.fim[f.bem ? 0 : f.dest === 'rico' ? 1 : f.conf < 50 ? 2 : 3]}`; };
const DIARIA = 1700, POR_PESSOA = 5200, SALA = 9000;
export const contas71 = (v: Vida, f: FeitaArq71): { rotulo: string; valor: number }[] => { const S = sitio71(f.s)!, p = (n: number) => preco70(v, n), l = [{ rotulo: S.verbas[f.verba].n, valor: p(S.verbas[f.verba].v) }, { rotulo: 'Diárias e comida', valor: -p(f.gasto * DIARIA) }, { rotulo: 'Equipe', valor: -p(2 * POR_PESSOA) }, { rotulo: 'Laboratório e sala', valor: -p(SALA) }]; return [...l, { rotulo: 'Volta para quem pagou', valor: Math.max(0, l.reduce((s, x) => s + x.valor, 0)) }]; };
function fecharExp(v: Vida, sala: string[], sozinha = false): string {
  const a = v.arqueologia71!, x = a.exp!, S = sitio71(x.s)!, temas = S.PERG.filter(p => sala.some(k => p.vale.includes(k))).length;
  const f: FeitaArq71 = { s: x.s, t: v.t, bem: false, dest: x.dest, conf: x.conf, hist: x.hist, sala, tem: x.tem, temas, par: x.par, gasto: Math.max(0, x.total - x.dias), verba: x.verba ?? 'edital' };
  f.bem = boa71(f); a.feitas.push(f); a.exp = undefined;
  if (f.bem) a.nome = clamp(a.nome + 15); if (f.dest === 'rico') v.mente.estresse = clamp(v.mente.estresse + 6);
  if (v.trabalho.atual) v.trabalho.atual.desempenho = clamp(v.trabalho.atual.desempenho + (f.bem ? 10 : f.dest === 'rico' ? -12 : 3));
  humor70(v, { feliz: f.bem ? 6 : 1 });
  const foi = viva70(v, x.leva); if (foi) { laco70(v, foi.id, 4); lembrarCom(v, foi.id, `${foi.nome} foi com você para a escavação: ${S.lugar}.`, undefined, 3); }
  const fim = dizer70(fimDaFeita71(f), { gente: {}, ano: anoDe(x.t) });
  escrever(v, { texto: `${sozinha ? 'A sua equipe terminou' : 'Você terminou'} a escavação: ${S.lugar}. ${f.bem ? `${S.fim[0]}` : f.dest === 'rico' ? 'A peça foi para onde não podia, e virou processo.' : 'O relatório saiu, com mais perguntas do que respostas.'}`, relevancia: f.bem ? 'marco' : 'biografia', tema: 'trabalho', tom: f.bem ? 'bom' : f.dest === 'rico' ? 'ruim' : 'neutro', escolha: !sozinha, pessoas: foi && !foi.especie ? [foi.id] : undefined });
  return fim;
}
/** Ninguém voltou ao sítio: a equipe termina com o que sabe. */
function terminarSozinha(v: Vida, porque: string): void {
  const a = v.arqueologia71!, x = a.exp!, S = sitio71(x.s)!, r = rngDe(v.id, x.s, x.t, 'sozinha71');
  x.ev = undefined; if (x.et === 1 && !x.rep) x.rep = 'cobrir';
  if (x.et === 1) for (const k of Object.keys(S.ACH)) if (!x.tem[k] && x.dias >= 2) { x.dias -= 2; if (r.chance(0.6)) { x.tem[k] = S.ACH[k].dur > 2 ? 'mal' : 'bom'; x.hist += 2; } }
  for (const p of S.PERG) if (!x.escrito[p.id]) escreverArq(v, p, 'nao', []);
  const peca = pecaDe71(x); if (peca && !x.dest) { x.dest = 'capital'; x.conf = clamp(x.conf + DEST.capital[0]); }
  const sala = S.ordem.filter(k => x.tem[k]).slice(0, 3), nome = S.lugar; fecharExp(v, sala, true);
  escrever(v, { texto: `${porque} ${a.gente.chao.nome} e ${a.gente.des.nome} fecharam o terreno (${nome}), escreveram o que falta saber e levaram as peças para o museu da capital.`, relevancia: 'cotidiano', tema: 'trabalho' });
}

/* ------------------------------------------------------------------ a carreira */

export function proximoArq71(v: Vida): { id: string; pede: string; pode: boolean } | undefined {
  const g = degrauArq71(v), a = v.arqueologia71, boas = a?.feitas.filter(f => f.bem).length ?? 0;
  if (g === 2) return { id: DEGRAUS_ARQ71[3], pede: `Uma expedição que virou sala (${Math.min(1, boas)} de 1) e um nome respeitado`, pode: boas >= 1 && (a?.nome ?? 0) >= 60 };
  if (g === 3) return { id: DEGRAUS_ARQ71[4], pede: `Três expedições que viraram sala (${Math.min(3, boas)} de 3)`, pode: boas >= 3 };
  return undefined;
}

/* ------------------------------------------------------------------ agir */

export function dispArqueologia71(v: Vida, op: OpArqueologia71): Veredito {
  if (degrauArq71(v) < 0) return bloqueio('requisito', 'Só para quem trabalha com arqueologia.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Da prisão, não dá para dirigir uma escavação.');
  const a = v.arqueologia71, x = a?.exp, S = x && sitio71(x.s), nao = bloqueio('impossivel', 'Isso não cabe agora.');
  if (op.acao === 'subir') { const p = proximoArq71(v); if (!p) return nao; if (!p.pode) return bloqueio('requisito', `${p.pede}.`); const e = elegibilidade(v, ocupacao(p.id), 'oportunidade'); return podeTentar(e) && e.grau === 'permitido' ? PERMITIDO : bloqueio('requisito', e.motivo ?? 'Ainda falta experiência.'); }
  if (op.acao === 'aceitar') return x ? bloqueio('incompativel', 'Uma expedição por vez.') : v.viagem70?.atual ? bloqueio('incompativel', 'Volte da viagem primeiro.') : ofertasArq71(v).some(s => s.id === op.s) ? PERMITIDO : bloqueio('impossivel', 'Esse convite não chegou.');
  if (!x || !S) return bloqueio('impossivel', 'Não há expedição aberta.');
  switch (op.acao) {
    case 'recusar': return x.et === 0 ? PERMITIDO : bloqueio('incompativel', 'O terreno já está aberto.');
    case 'verba': return x.et === 0 && !x.verba && S.verbas[op.k] ? PERMITIDO : nao;
    case 'licenca': return x.et === 0 && x.lic === undefined && S.lic.ops[op.op] ? PERMITIDO : nao;
    case 'casa': { const o = x.et === 0 && x.casa?.op === undefined ? casaVista71(v, 'casa')?.ops.find(y => y.i === op.op) : undefined; return o ? podePagar70(v, Math.max(0, o.custo)) : nao; }
    case 'equipe': return x.et !== 0 ? nao : x.eq.includes(op.k) || x.eq.length < 2 ? PERMITIDO : bloqueio('incompativel', 'Cabem duas pessoas: tire uma antes.');
    case 'partir': { const f = faltaPartir71(v); return x.et !== 0 ? nao : f.length ? bloqueio('requisito', `Falta decidir: ${f.join(', ').replace(/, ([^,]*)$/, ' e $1')}.`) : PERMITIDO; }
    case 'cavar': return x.et !== 1 || !(op.q >= 0 && op.q < 12) || ![1, 2, 3].includes(op.f) ? nao : x.ev ? bloqueio('incompativel', 'Falta uma decisão antes.') : terminado71(x, op.q) ? bloqueio('impossivel', 'Aqui não há mais o que cavar.') : x.dias < op.f ? bloqueio('requisito', `Precisa de ${op.f} ${op.f > 1 ? 'dias' : 'dia'}.`) : PERMITIDO;
    case 'evento': {
      if (x.ev === 'liga') { const o = casaVista71(v, 'liga')?.ops.find(y => y.i === op.op); return o ? podePagar70(v, Math.max(0, o.custo)) : nao; }
      const e = escolhas71(v)[op.op]; return !e ? nao : e.nao ? bloqueio('requisito', e.nao) : PERMITIDO;
    }
    case 'fechar': return x.et === 1 && !x.ev ? PERMITIDO : x.et === 2 && S.PERG.every(p => x.escrito[p.id]) ? PERMITIDO : nao;
    case 'escrever': { const p = S.PERG.find(y => y.id === op.p); return x.et === 2 && p && !x.escrito[p.id] && p.ops.some(o => o[0] === op.h) && op.pr.length <= 3 && op.pr.every((k, i) => x.tem[k] && op.pr.indexOf(k) === i) ? PERMITIDO : nao; }
    case 'visitar': return x.et !== 3 || x.dest || !S.gente[op.k] || x.ouvi.includes(op.k) ? nao : x.ouvi.length > 1 ? bloqueio('incompativel', 'Só dá tempo de visitar duas pessoas.') : PERMITIDO;
    case 'destino': { const d = x.et === 3 && !x.dest && pecaDe71(x) ? destinos71(v).find(y => y.k === op.k) : undefined; return !d ? nao : d.nao ? bloqueio('requisito', d.nao) : op.k === 'rico' ? bloqueio('irregular', 'O empréstimo não é permitido.') : PERMITIDO; }
    case 'par': return x.et === 3 && x.dest && x.dest !== 'rico' && !x.par && x.ouvi.includes(S.rico) && (op.op === 0 || op.op === 1) ? PERMITIDO : nao;
    case 'abrir': { const tem = pecaDe71(x); return x.et !== 3 || (tem && !x.dest) ? nao : !tem ? PERMITIDO : op.sala.length < 1 ? bloqueio('requisito', 'Escolha ao menos uma peça.') : op.sala.length <= 3 && op.sala.every((k, i) => x.tem[k] && op.sala.indexOf(k) === i) ? PERMITIDO : nao; }
    default: return nao;
  }
}
function fazerArqueologia71(v: Vida, op: OpArqueologia71): string {
  if (!podeTentar(dispArqueologia71(v, op))) return '';
  if (op.acao === 'subir') { const p = proximoArq71(v)!; contratar(v, rngDe(v.id, 'arqsobe', v.t), ocupacao(p.id), 'oportunidade'); const n = ocupacaoOuNula(p.id)?.nome[v.eu.genero === 'feminino' ? 1 : 0] ?? ''; return `Agora você trabalha como ${n}.`; }
  const a = (v.arqueologia71 ??= novo(v));
  if (op.acao === 'aceitar') {
    const S = sitio71(op.s)!;
    a.exp = { s: op.s, t: v.t, et: 0, eq: [], mais: 0, dias: 0, total: 0, fundo: Array(12).fill(0), cego: [], tem: {}, conf: 40, hist: 0, log: [], escrito: {}, ouvi: [] };
    a.exp.casa = sorteiaCasa(v, 'arqcasa', S);
    escrever(v, { texto: `Você aceitou dirigir uma escavação: ${S.lugar}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true }); return `Expedição aceita: ${S.lugar}.`;
  }
  const x = a.exp!, S = sitio71(x.s)!;
  switch (op.acao) {
    case 'recusar': a.exp = undefined; return 'Você devolveu o convite. O chão espera: já esperou bastante.';
    case 'verba': { const b = S.verbas[op.k]; x.verba = op.k; a.nome = clamp(a.nome + (b.nome ?? 0)); x.conf = clamp(x.conf + (b.conf ?? 0)); reg(v, b.res); return b.res; }
    case 'licenca': { x.lic = op.op ? 1 : 0; x.conf = clamp(x.conf + (op.op ? -12 : 22)); const s = dizSitio71(v, S.lic.ops[op.op][2]); reg(v, s); return s; }
    case 'casa': return responderCasa(v, 'casa', op.op);
    case 'equipe': { const tem = x.eq.includes(op.k); x.eq = tem ? x.eq.filter(k => k !== op.k) : [...x.eq, op.k]; if (op.k === 'aj') x.conf = clamp(x.conf + (tem ? -12 : 12)); const n = nomeDaEquipe71(a, S, op.k).nome; return tem ? `${n} fica desta vez.` : `${n} vai com você.`; }
    case 'partir': x.total = x.dias = diasDe71(a, x); x.et = 1; x.foi = v.t; x.liga = sorteiaCasa(v, 'arqliga', S); reg(v, `A equipe chegou: ${S.lugar}, ${x.total} dias de trabalho.`); return `A equipe chegou. São ${x.total} dias de trabalho.`;
    case 'cavar': return cavar(v, op.q, op.f);
    case 'evento': return x.ev === 'liga' ? responderCasa(v, 'liga', op.op) : cumprir(v, escolhas71(v)[op.op].e);
    case 'fechar': x.msg = undefined; if (x.et === 1) { x.et = 2; reg(v, `O terreno foi fechado com ${Object.keys(x.tem).length} achados.`); return 'O terreno foi fechado. O resto é no laboratório.'; } x.et = 3; return 'O relatório está pronto.';
    case 'escrever': return escreverArq(v, S.PERG.find(p => p.id === op.p)!, op.h, op.h === 'nao' ? [] : op.pr);
    case 'visitar': x.ouvi.push(op.k); return dizSitio71(v, S.gente[op.k][2]);
    case 'destino': { const [c, n, h] = DEST[op.k]; x.dest = op.k; x.conf = clamp(x.conf + c); a.nome = clamp(a.nome + n); x.hist = clamp(x.hist + h); x.msg = dizSitio71(v, S.dest[op.k][2]); reg(v, x.msg); return x.msg; }
    case 'par': { const sim = op.op === 0 && convence71(x); x.par = op.op ? 'lei' : sim ? 'sim' : 'nao'; if (sim) x.conf = clamp(x.conf + 10); if (op.op) a.nome = clamp(a.nome + 3); reg(v, S.par.log[op.op ? 2 : sim ? 0 : 1]); return op.op ? S.par.log[2] : sim ? S.par.sim : S.par.nao; }
    case 'abrir': return fecharExp(v, pecaDe71(x) ? op.sala : []);
    default: return '';
  }
}
export function nomeDaEquipe71(a: Arqueologia71, S: Sitio71, k: Ajuda71): Gente70 { if (k !== 'aj') return a.gente[k]; const [nome, genero, idade] = S.nomes[S.aj.k]; return { nome, sobrenome: '', genero, idade }; }
registrarExtra38(['arqueologia71'], dispArqueologia71, fazerArqueologia71);

/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => {
  const a = v.arqueologia71, x = a?.exp; if (!a) return;
  a.gente.chao.idade += 1; a.gente.des.idade += 1;
  if (!x) return;
  if (!sitio71(x.s)) { a.exp = undefined; return; }
  const fora = degrauArq71(v) < 0, preso = !!v.justica?.prisao;
  if (x.et === 0) { if (fora || preso || v.t - x.t >= 24) { a.exp = undefined; escrever(v, { texto: `O convite para escavar foi para outra pessoa: ${sitio71(x.s)!.lugar}.`, relevancia: 'cotidiano', tema: 'trabalho' }); } return; }
  if (fora || preso) terminarSozinha(v, fora ? 'Você deixou a arqueologia no meio da expedição.' : 'Você não pôde voltar ao sítio.');
  else if (v.t - (x.foi ?? x.t) >= 12) terminarSozinha(v, 'A temporada acabou antes de você decidir tudo.');
});
ESPERAS58.push(v => {
  const x = v.arqueologia71?.exp, S = x && sitio71(x.s); if (!x || !S || !x.et || degrauArq71(v) < 0 || v.justica?.prisao) return undefined;
  return { id: `arqueologia71:${x.s}:${x.et}:${x.ev ?? ''}`, titulo: x.ev === 'esp' ? S.esp.t : x.ev === 'meio' ? S.meio.t : x.ev === 'liga' ? casaVista71(v, 'liga')?.titulo ?? 'Ligaram de casa' : `A expedição espera você: ${S.lugar}`, onde: 'Trabalho › Expedições' };
});
