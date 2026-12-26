/**
 * VIDA 71 · DIRIGIR: um filme é um projeto de anos, em seis passos.
 *
 *   o roteiro     tirado da sua vida ou inventado (`HISTORIAS71`)          o dinheiro   quem paga, e quanto manda no corte
 *   o elenco      um nome conhecido, gente nova, a família, você           a filmagem   os dias, um por um, com o que deu errado
 *   a montagem    o seu corte e o de quem pagou                            a estreia    a crítica e o público, a bilheteria e a conta
 *
 * O filme mora aqui; a escada, os filmes feitos e os direitos são de `v53/arte/obra53` (uma fonte só). O curta se faz sem
 * emprego nenhum: dois curtas, ou a faculdade e um, ou dois sets de assistente abrem o ofício.
 */
import type { ItemCurriculo, Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idade, idadePessoa } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { paisDaVida } from '../mundo/vida';
import { ocupacao } from '../dados/ocupacoes';
import { municipio } from '../dados/lugares';
import { habilidade } from '../sistemas/frentes';
import { chancesDoPremio71 } from '../sistemas/producoes';
import { contratar } from '../sistemas/trabalho';
import { lancar } from '../sistemas/extrato';
import { nomePor, somarAoNome } from '../sistemas/notoriedade';
import { registrarNoCurriculo } from '../sistemas/cena';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { cursou71, portaCinema71, portasDoOficio71 } from '../sistemas/portas71';
import { sm44 } from '../v44/criacao/criacao44';
import { obra53De, subirSeDer53 } from '../v53/arte/obra53';
import type { Feito53 } from '../v53/arte/tiposObra53';
import { gastar70, humor70, laco70, podePagar70, preco70 } from '../v70/efeitos70';
import { dizer70, gente70, type Elenco70, type Gente70 } from '../v70/dados/molde70';
import { sortear71 } from './retrato71';
import { fatos71, type Fatos71, nomesDaVida71 } from './dados/contexto71';
import { colegaDe71 } from './ator71';
import { BOLSAS71, DIAS71, HISTORIAS71, MONTAGEM71, type Bolsa71, type Dia71, type Historia71, type OpF71 } from './dados/filme71';
import { DIAS_HIST71, DIAS_LUGAR71 } from './dados/filmeDias71';
import { ASSIST71, CASOS_D71, CRITICA_F71, PUBLICO_F71, type CD71, type MudaD71, type OpD71, type VozF71 } from './dados/casosDiretor71';

export type Passo71 = 'roteiro' | 'dinheiro' | 'elenco' | 'filmagem' | 'montagem' | 'estreia';
export const PASSOS71: readonly { id: Passo71; rotulo: string }[] = [{ id: 'roteiro', rotulo: 'Roteiro' }, { id: 'dinheiro', rotulo: 'Dinheiro' }, { id: 'elenco', rotulo: 'Elenco' }, { id: 'filmagem', rotulo: 'Filmagem' }, { id: 'montagem', rotulo: 'Montagem' }, { id: 'estreia', rotulo: 'Estreia' }];
export type TipoElenco71 = 'voce' | 'familia' | 'amigo' | 'famoso' | 'novo' | 'naoator' | 'antes';
export interface Principal71 extends Gente70 { tipo: TipoElenco71; pid?: string; cid?: string; laco: number }
export interface DiaFeito71 { id: string; op?: number; ok?: boolean }
export interface Filme71 {
  tam: 'curto' | 'longa'; passo: Passo71; titulo: string; hist?: string; q?: string; arte: number; pub: number;
  /** O que o filme custa, o que já há e o que saiu do seu bolso (dinheiro do jogo). */
  orc: number; verba: number; meu: number; fundos: string[]; tent: string[]; tentAno: number; divida?: true;
  /** Quanto quem pagou manda no corte, 0..1. */ manda: number;
  prod: Gente70; a?: Principal71; dias: DiaFeito71[]; nd: number; mont: DiaFeito71[]; nm: number;
  /** O ano em que o próximo passo começa e o último em que o filme andou. */ de: number; mexeu: number; ini: number; dito?: string; deles?: true; /** Quanto do orçamento se juntou. */ pago?: number;
}
export interface FilmeFeito71 { titulo: string; ano: number; curto: boolean; crit: number; pub: number; dc: string; dp: string; caixa: number; custo: number; premio?: string; /** Por que concorreu, ou não. */ pr?: string; a?: Principal71 }
export interface CasoAbertoD71 { id: string; q?: string; op?: number; texto?: string }
export interface Dir71 { desde: number; n: number; filme?: Filme71; feitos: FilmeFeito71[]; /** Os curtas de antes do ofício (entram na obra quando ele começa). */ curtas: Feito53[]; assist: number; assistAno?: number; casos: CasoAbertoD71[]; arte?: number; porta?: number; /** As histórias já contadas. */ hist?: string[] }
type Onde = 'festival' | 'salas' | 'clube' | 'tv' | 'rede';
export type OpDir71 =
  | { o: 'dir71'; acao: 'comecar'; tam: 'curto' | 'longa' } | { o: 'dir71'; acao: 'roteiro'; id: string } | { o: 'dir71'; acao: 'dinheiro'; id: string } | { o: 'dir71'; acao: 'fechar' }
  | { o: 'dir71'; acao: 'elenco'; tipo: TipoElenco71 } | { o: 'dir71'; acao: 'dia'; op: number } | { o: 'dir71'; acao: 'montar'; op: number } | { o: 'dir71'; acao: 'estrear'; onde: Onde } | { o: 'dir71'; acao: 'largar' }
  | { o: 'dir71'; acao: 'assistir' } | { o: 'dir71'; acao: 'oficio' } | { o: 'dir71'; acao: 'caso'; id: string; op: number };

const EU = 'diretor_cinema';
export const dirige71 = (v: Vida): boolean => v.trabalho.atual?.ocupacaoId === EU;
const de = (v: Vida): Dir71 => (v.dir71 ??= { desde: v.t, n: 0, feitos: [], curtas: [], assist: 0, casos: [] });
export const degrauDoCinema71 = (v: Vida): number => (v.obra53?.perfil === 'cinema' ? v.obra53.degrau : 0);
const tecnica = (v: Vida) => clamp(habilidade(v, 'teatro') * 0.55 + Math.min(45, (v.dir71?.feitos.length ?? 0) * 6 + (v.dir71?.assist ?? 0) * 5 + (cursou71(v) ? 9 : 0)) + 8);
const podeOficio = (v: Vida) => idade(v) >= 20 && portasDoOficio71(v).some(p => p.ok);

/* ------------------------------------------------------------------ nomes nos textos */
function elenco(v: Vida, m?: Filme71, x: { q?: Pessoa; titulo?: string; a?: Principal71 } = {}): Elenco70 {
  const q = x.q ?? (m?.q ? v.pessoas[m.q] : undefined), a = x.a ?? m?.a;
  return { ano: anoDe(v.t), gente: { ...(m ? { p: m.prod } : {}), ...(a ? { a } : {}), ...(q ? { q: { nome: q.nome, sobrenome: '', genero: q.genero, idade: 0 } } : {}) }, nomes: { o: x.titulo ?? m?.titulo ?? '', cidade: municipio(v.moradia.municipioId).nome } };
}
const D = (v: Vida, m: Filme71, s: string, q?: Pessoa) => dizer70(s, elenco(v, m, { q }));

/* ------------------------------------------------------------------ roteiro */
export interface RoteiroVisto71 { h: Historia71; q?: Pessoa; r: string; s: string; seu: boolean }
export function historias71(v: Vida, f: Fatos71 = fatos71(v)): RoteiroVisto71[] {
  const d = v.dir71, r = rngDe(v.id, 'historias71', d?.n ?? 0), usadas = d?.hist ?? [];
  const L = HISTORIAS71.flatMap(h => { const q = h.q?.(f); return (h.q && !q) || (h.quando && !h.quando(f)) || usadas.includes(h.id) ? [] : [{ h, q, seu: !!(h.q || h.quando), z: r.next() }]; });
  const s = L.filter(x => x.seu).sort((a, b) => a.z - b.z).slice(0, 3), o = L.filter(x => !x.seu).sort((a, b) => a.z - b.z).slice(0, 4 - s.length);
  // Quem já filmou tudo volta a um assunto antigo, nunca aos últimos.
  if (!s.length && !o.length && usadas.length) o.push(...HISTORIAS71.filter(h => !h.q && !h.quando && !usadas.slice(-3).includes(h.id)).slice(0, 3).map(h => ({ h, q: undefined, seu: false, z: 0 })));
  return [...s, ...o].map(({ h, q, seu }) => { const E: Elenco70 = { ano: f.ano, gente: q ? { q: { nome: q.nome, sobrenome: '', genero: q.genero, idade: 0 } } : {}, nomes: { natal: f.natal } }; return { h, q, seu, r: dizer70(h.r, E), s: dizer70(h.s(f, q), E) }; });
}

/* ------------------------------------------------------------------ dinheiro */
const TAMANHO = [60, 60, 120, 250, 600];
export interface BolsaVista71 { b: Bolsa71; chance: number; valor: number; falta?: string }
const chanceDa = (v: Vida, m: Filme71, b: Bolsa71) => (b.bolso ? 1 : clamp(b.chance + (m.arte - 48) / 190 + nomePor(v, 'arte') / 420 + degrauDoCinema71(v) * 0.035 + (v.dir71?.porta ?? 0) - (['produtora', 'estudio', 'tv', 'plataforma'].includes(b.id) ? (48 - m.pub) / 260 : 0), 0.06, 0.92));
export function bolsas71(v: Vida, f: Fatos71 = fatos71(v)): BolsaVista71[] {
  const m = v.dir71?.filme;
  if (!m || m.passo !== 'dinheiro') return [];
  const a = anoDe(v.t), BR = paisDaVida(v) === 'BR', r = rngDe(v.id, 'bolsas71', v.dir71!.n, a), falta = Math.max(0, m.orc - m.verba);
  const L = BOLSAS71.filter(b => a >= (b.de ?? 0) && a <= (b.ate ?? 9999) && (!b.pais || (b.pais === 'BR') === BR) && (m.tam === 'curto' ? b.curto || b.bolso : b.longo || b.bolso) && (!b.quando || b.quando(f, degrauDoCinema71(v), nomePor(v, 'arte'))) && !m.tent.includes(b.id) && !m.fundos.includes(b.id) && (!b.divida || idade(v) >= 21) && (!b.bolso || falta > 0));
  const ordem = [...L.filter(b => !b.bolso).map(b => ({ b, z: r.next() })).sort((x, y) => x.z - y.z).slice(0, 4).map(x => x.b), ...L.filter(b => b.bolso)];
  return ordem.map(b => { const valor = Math.round((b.bolso ? Math.min(falta, m.orc * b.paga) : m.orc * b.paga) / 10) * 10; return { b, chance: chanceDa(v, m, b), valor }; });
}
const tentativas = (m: Filme71) => (m.tam === 'curto' ? 3 : 2);

/* ------------------------------------------------------------------ elenco */
export interface PapelVisto71 { tipo: TipoElenco71; g: Principal71; r: string; ef: string; arte: number; pub: number; custo: number }
export function elencos71(v: Vida, f: Fatos71 = fatos71(v)): PapelVisto71[] {
  const d = v.dir71, m = d?.filme;
  if (!d || !m || m.passo !== 'elenco') return [];
  const r = rngDe(v.id, 'elenco71', d.n), a = anoDe(v.t), uso = nomesDaVida71(v), novo = (i: number) => { const g = gente70(r, paisDaVida(v), a, i, uso); uso.add(g.nome); return g; };
  const o: PapelVisto71[] = [], P = (p: Pessoa): Gente70 => ({ nome: p.nome, sobrenome: p.sobrenome ?? '', genero: p.genero, idade: idadePessoa(v, p) });
  const antes = [...d.feitos].reverse().find(x => x.a && x.a.tipo !== 'voce' && x.a.laco >= 40 && !(x.a.pid && !v.pessoas[x.a.pid]?.vivo))?.a, col = v.ator71?.gente.filter(x => x.f === 'c' && x.n > 0 && x.laco >= 48).sort((x, y) => y.laco - x.laco)[0];
  if (antes) o.push({ tipo: 'antes', g: { ...antes, tipo: 'antes' }, r: `${antes.nome}, de novo`, ef: 'Vocês já se entendem sem falar', arte: 9, pub: 4, custo: 0.05 });
  else if (col) o.push({ tipo: 'antes', g: { nome: col.nome, sobrenome: col.sobrenome, genero: col.genero, idade: col.idade, tipo: 'antes', cid: col.id, laco: col.laco }, r: `${col.nome} ${col.sobrenome}`, ef: 'Quem já esteve em cena com você', arte: 8, pub: 4, custo: 0.05 });
  if (m.tam === 'longa' || nomePor(v, 'arte') >= 40) { const g = novo(r.int(30, 60)); o.push({ tipo: 'famoso', g: { ...g, tipo: 'famoso', laco: 45 }, r: `${g.nome} ${g.sobrenome}, um nome conhecido`, ef: 'Enche a sala e leva um quarto do dinheiro', arte: 3, pub: 14, custo: 0.25 }); }
  { const g = novo(r.int(19, 34)); o.push({ tipo: 'novo', g: { ...g, tipo: 'novo', laco: 60 }, r: `${g.nome} ${g.sobrenome}, de quem ninguém ouviu falar`, ef: 'Barato; pode ser uma descoberta', arte: 6, pub: 2, custo: 0.03 }); }
  const atuou = (v.caminhos.curriculo ?? []).filter(x => x.papel !== 'direção').length;
  if (atuou >= 2 || v.trabalho.historico.some(h => /^ator/.test(h.ocupacaoId))) { const n = nomePor(v, 'arte'); o.push({ tipo: 'voce', g: { nome: v.eu.nome, sobrenome: v.eu.sobrenome ?? '', genero: v.eu.genero, idade: idade(v), tipo: 'voce', laco: 100 }, r: 'Você', ef: n >= 40 ? 'O seu nome leva gente; dirigir de dentro cansa' : 'Sem cachê; dirigir de dentro cansa', arte: Math.round((habilidade(v, 'teatro') - 45) / 5), pub: Math.round(n / 8), custo: 0 }); }
  const fam = [...f.filhos, ...f.irmaos, ...(f.par ? [f.par] : []), ...f.avos].filter(p => idadePessoa(v, p) >= 7), am = f.amigos.filter(p => idadePessoa(v, p) >= 12);
  if (fam.length) { const p = r.pick(fam); o.push({ tipo: 'familia', g: { ...P(p), tipo: 'familia', pid: p.id, laco: v.vinculos[p.id]?.proximidade ?? 60 }, r: `${p.nome}, da sua casa`, ef: 'De graça; ninguém olha para você assim', arte: 6, pub: 1, custo: 0 }); }
  if (am.length) { const p = r.pick(am); o.push({ tipo: 'amigo', g: { ...P(p), tipo: 'amigo', pid: p.id, laco: v.vinculos[p.id]?.proximidade ?? 60 }, r: `${p.nome}, que sempre quis`, ef: 'Por um almoço; e a amizade entra no filme', arte: 3, pub: 2, custo: 0 }); }
  { const g = novo(r.int(35, 66)); o.push({ tipo: 'naoator', g: { ...g, tipo: 'naoator', laco: 55 }, r: `${g.nome}, que nunca fez isso`, ef: 'Verdade no rosto; o set anda devagar', arte: 9, pub: -2, custo: 0.02 }); }
  const fixos = o.filter(x => ['antes', 'famoso', 'voce'].includes(x.tipo)).slice(0, 3), resto = o.filter(x => !fixos.includes(x)).map(x => ({ x, z: r.next() })).sort((x, y) => x.z - y.z).map(x => x.x);
  return [...fixos, ...resto].slice(0, 4);
}

/* ------------------------------------------------------------------ os dias */
const cabe = (v: Vida, m: Filme71, q: Dia71) => { const a = anoDe(v.t); return a >= (q.de ?? 0) && a <= (q.ate ?? 9999) && (!q.longo || m.tam === 'longa') && (!q.curto || m.tam === 'curto') && (!q.quem || q.quem === m.a?.tipo) && (!q.dentro || m.manda >= 0.5) && !(m.a?.tipo === 'voce' && /\{a\}/.test(q.t + q.x)) && (!q.cabe || q.cabe(fatos71(v))) && (!q.hist || !/\{q\}/.test(JSON.stringify(q)) || (!!m.q && (q.hist === 'pai_morto' || !!v.pessoas[m.q]?.vivo))) && !(q.id === 'acidente_leve' && (m.a?.idade ?? 30) < 14); };
function proximoDia(v: Vida, m: Filme71, r: Rng): void {
  const lista = m.passo === 'filmagem' ? m.dias : m.mont, n = m.passo === 'filmagem' ? m.nd : m.nm;
  if (lista.length >= n) return;
  // O primeiro dia é o que só este roteiro tem.
  const proprio = m.passo === 'filmagem' && !lista.length ? DIAS_HIST71.find(x => x.hist === m.hist && cabe(v, m, x)) : undefined;
  if (proprio) { lista.push({ id: proprio.id }); return; }
  const banco = m.passo === 'filmagem' ? [...DIAS71, ...DIAS_LUGAR71.map(x => ({ ...x, peso: 2 }))] : MONTAGEM71, q = casaPraVer(v, m);
  const L = banco.filter(x => cabe(v, m, x) && !lista.some(y => y.id === x.id) && (!['amigo_ve', 'cena_familia'].includes(x.id) || !!q) && (x.id !== 'cena_familia' || !!m.q)).map(x => ({ id: x.id, peso: x.peso ?? 1, regra: { espera: 10 } }));
  const x = sortear71(v, m.passo === 'filmagem' ? 'diafilme' : 'corte', L, {}, r);
  if (x) lista.push({ id: x.id }); else if (m.passo === 'filmagem') m.nd = lista.length; else m.nm = lista.length;
}
const casaPraVer = (v: Vida, m: Filme71): Pessoa | undefined => { const q = m.q ? v.pessoas[m.q] : undefined; if (q?.vivo) return q; const f = fatos71(v); return f.par ?? f.filhos.find(p => idadePessoa(v, p) >= 12) ?? f.mae ?? f.pai; };
/** No dia que é do roteiro, {q} é a pessoa da história, viva ou não. */
const quemDoDia = (v: Vida, m: Filme71, c?: Dia71): Pessoa | undefined => (c?.hist && m.q ? v.pessoas[m.q] : casaPraVer(v, m));
export const diaPendente71 = (m: Filme71): Dia71 | undefined => { const l = m.passo === 'filmagem' ? m.dias : m.passo === 'montagem' ? m.mont : [], x = l.find(y => y.op === undefined); return x ? (m.passo === 'filmagem' ? [...DIAS71, ...DIAS_HIST71, ...DIAS_LUGAR71] : MONTAGEM71).find(y => y.id === x.id) : undefined; };
const chanceDoDia = (v: Vida, m: Filme71, o: OpF71) => (o.dif ? clamp(1 - o.dif * (1.5 - tecnica(v) / 100) + ((m.a?.laco ?? 50) - 50) / 400, 0.1, 0.96) : 1);
export interface DiaVisto71 { t: string; x: string; ops: { op: number; r: string; ef: string }[] }
export function diaVisto71(v: Vida, m: Filme71): DiaVisto71 | undefined {
  const c = diaPendente71(m), q = quemDoDia(v, m, c);
  if (!c) return undefined;
  return { t: D(v, m, c.t, q), x: D(v, m, c.x, q), ops: c.ops.map((o, op) => { const p = chanceDoDia(v, m, o), s = (n: number, a: string, b: string) => (n > 0 ? a : b); const l = [p < 1 && `${Math.round(p * 100)}% de dar certo`, Math.abs(o.arte) >= 3 && s(o.arte, o.arte >= 6 ? 'a obra ganha muito' : 'a obra ganha', 'a obra perde'), Math.abs(o.pub) >= 3 && s(o.pub, 'o público ganha', 'o público perde'), o.g && (o.g > 0 ? `custa ${fmt(Math.round(m.orc * o.g / 10) * 10)}` : 'economiza'), (o.cansa ?? 0) >= 3 && 'cansa'].filter(Boolean) as string[]; return { op, r: D(v, m, o.r, q), ef: l.length ? `${l.join('; ').charAt(0).toUpperCase()}${l.join('; ').slice(1)}` : 'Muda pouco' }; }) };
}

/* ------------------------------------------------------------------ estreia */
export interface SalaVista71 { id: Onde; r: string; ef: string }
export function estreias71(v: Vida, m: Filme71): SalaVista71[] {
  const a = anoDe(v.t), o: SalaVista71[] = [];
  if (a >= 1932) o.push({ id: 'festival', r: m.tam === 'curto' ? 'Mandar a um festival' : 'Abrir num festival', ef: 'A crítica primeiro, e a chance de um prêmio. Pouca sala depois' });
  if (m.tam === 'longa') o.push({ id: 'salas', r: 'Direto nos cinemas', ef: 'O público decide em três dias' });
  else o.push({ id: 'clube', r: a < 1932 ? 'Antes da fita principal, no cinema do bairro' : 'Sessões em clubes, escolas e praças', ef: 'Quem vê é gente de verdade, com cadeira de casa' });
  if (m.fundos.includes('tv')) o.push({ id: 'tv', r: 'Na televisão, como combinado', ef: 'Muita gente vê, com intervalos' });
  if (a >= (m.tam === 'curto' ? 2006 : 2015)) o.push({ id: 'rede', r: m.tam === 'curto' ? 'Pôr na internet, de graça' : 'Numa plataforma', ef: m.tam === 'curto' ? 'Pode ser visto por ninguém ou por muita gente' : 'Paga na hora; ninguém sabe quantos viram' });
  return o;
}
/** O filme em si, sem a sorte da estreia: o que foi escolhido e quem dirige. */
const diasDoFilme71 = () => [...DIAS71, ...DIAS_HIST71, ...DIAS_LUGAR71, ...MONTAGEM71];
const notaDoDia71 = (x: DiaFeito71): number => { const c = diasDoFilme71().find(y => y.id === x.id), o = c?.ops[x.op ?? -1]; return !c || !o ? 0 : x.ok === false ? 0.15 : 0.2 + 0.8 * Math.max(0, o.arte) / Math.max(4, ...c.ops.map(y => y.arte)); };
/** 0..100: os dias e o corte (55, cada um medido pela melhor escolha que oferecia), o roteiro (12), o elenco (8), o dinheiro (10), a técnica (15). */
export function obraDoFilme71(v: Vida, m: Filme71): number {
  const l = [...m.dias, ...m.mont], dias = l.reduce((s, x) => s + notaDoDia71(x), 0) / Math.max(1, m.nd + m.nm), arte: Partial<Record<TipoElenco71, number>> = { antes: 9, naoator: 9, novo: 7, familia: 6, famoso: 3, amigo: 3, voce: 4 };
  return clamp(Math.round(dias * 55 + (HISTORIAS71.find(h => h.id === m.hist)?.arte ?? 10) / 16 * 12 + (m.a ? (arte[m.a.tipo] ?? 4) / 9 * 8 : 0) + clamp(((m.pago ?? 0.9) - 0.65) / 0.35, 0, 1) * 10 + tecnica(v) * 0.15 - (m.deles ? 8 : 0)));
}
/** Por que o filme concorreu, ou não: os dias e o corte que mais pesaram, pelo nome. */
function porQueDoFilme71(v: Vida, m: Filme71, onde: Onde, crit: number, levou: boolean, qual: string | undefined, doPublico: boolean): string {
  if (doPublico) return 'O voto foi de quem pagou ingresso.';
  if (onde !== 'festival') return anoDe(v.t) < 1932 ? 'Ainda não havia festival onde concorrer.' : 'Não concorreu: não passou por festival.';
  const banco = diasDoFilme71(), q = casaPraVer(v, m), feitos = [...m.dias, ...m.mont].flatMap(x => { const c = banco.find(y => y.id === x.id), o = c?.ops[x.op ?? -1]; return c && o ? [{ t: D(v, m, c.t, c.hist ? quemDoDia(v, m, c) : q).replace(/^"|"$/g, ''), n: x.ok === false ? -2 : o.arte }] : []; }).sort((x, y) => y.n - x.n);
  const bom = feitos[0], ruim = feitos[feitos.length - 1];
  if (qual) return `${levou ? 'Ganhou' : 'Concorreu, sem ganhar'}. ${bom && bom.n >= 3 ? `O que mais pesou foi "${bom.t}".` : 'O que mais pesou foi o roteiro.'}`;
  const f = [m.deles && 'o corte não foi seu', (m.pago ?? 1) < 0.85 && 'faltou dinheiro, e dá para ver', ruim && ruim.n < 0 && `"${ruim.t}" custou caro à obra`, !!feitos.length && (!bom || bom.n < 4) && 'nenhum dia de filmagem arriscou muito'].filter(Boolean) as string[];
  return f.length ? `Não concorreu: ${f.slice(0, 2).join('; ')}.` : crit < 2 ? 'Não concorreu. O júri viu e não se convenceu.' : 'Podia ter concorrido. Naquele ano, escolheram outros.';
}
function estrear(v: Vida, d: Dir71, m: Filme71, onde: Onde, r: Rng): string {
  const a = anoDe(v.t), curto = m.tam === 'curto', nome = nomePor(v, 'arte'), deg = degrauDoCinema71(v);
  const qc = m.arte / 100 + tecnica(v) / 500 + (onde === 'festival' ? 0.03 : 0) + r.normal() * 0.09, qp = m.pub / 100 + nome / 500 + (onde === 'salas' || onde === 'tv' ? 0.05 : onde === 'festival' ? -0.05 : 0) + (qc >= 0.8 ? 0.06 : 0) + r.normal() * 0.13;
  const n = (q: number, l: [number, number, number]) => (q >= l[2] ? 3 : q >= l[1] ? 2 : q >= l[0] ? 1 : 0) as 0 | 1 | 2 | 3, crit = n(qc, [0.56, 0.74, 0.9]), pub = n(qp, [0.5, 0.67, 0.83]);
  const ctx = { curto, ano: a, corteDeles: !!m.deles, vida: !!m.q, voce: m.a?.tipo === 'voce', brt: paisDaVida(v) === 'BR' }, E = elenco(v, m), voz = (b: readonly VozF71[], k: number, pool: string) => dizer70((sortear71(v, pool, b.filter(x => x.n === k), ctx, r) ?? r.pick(b.filter(x => x.n === k && (!x.quando || x.quando(ctx))))).x, E);
  const dc = voz(CRITICA_F71, crit, 'critfilme'), dp = voz(PUBLICO_F71, pub, 'pubfilme');
  // A conta: o que a bilheteria deixou para quem fez, e a sua parte (quem pagou recebe primeiro).
  const rende = curto ? [0, 0.05, 0.15, 0.4][pub] : [0.08, 0.35, 0.95, 2.2][pub] * (onde === 'festival' ? 0.8 : 1), caixa = Math.round(m.orc * rende / 10) * 10;
  const parte = m.manda >= 0.5 ? 0.06 : m.meu > 0 || m.divida ? 0.5 : 0.16, meu = Math.round((caixa * parte + (onde === 'rede' && !curto ? m.orc * 0.05 : 0)) / 10) * 10;
  // VIDA 71: o prêmio lê o filme (o roteiro, o elenco, os dias, o corte), não a sorte da noite. Curta tem festival pequeno; o
  // longa concorre ao grande; o do público é de quem encheu a sala.
  const obra = obraDoFilme71(v, m), k = chancesDoPremio71(obra, !curto, curto ? 1 : 0.7), grande = onde === 'festival' && !curto, lembrado = onde === 'festival' && crit >= 2 && r.chance(k.indica), levou = lembrado && r.chance(k.vence);
  const qual = !lembrado ? undefined : curto ? 'o prêmio de melhor curta do festival' : deg >= 2 && r.chance(0.35) ? 'o prêmio de direção num festival internacional' : a >= 1950 ? 'o prêmio de direção do festival' : 'a medalha do festival';
  const doPublico = !lembrado && pub === 3 && !curto && r.chance(0.3), premio = levou ? qual : doPublico ? 'o prêmio do público' : undefined, pr = porQueDoFilme71(v, m, onde, crit, levou, qual, doPublico);
  const res: Feito53['resultado'] = crit + pub >= 4 || crit === 3 ? 'sucesso' : crit + pub >= 2 ? 'morno' : 'fracasso';
  const texto = `"${m.titulo}" estreou${onde === 'festival' ? ' num festival' : onde === 'tv' ? ' na televisão' : onde === 'rede' ? (curto ? ' na internet' : ' numa plataforma') : onde === 'clube' ? '' : ' nos cinemas'}${premio ? ` e levou ${premio}` : qual ? ` e concorreu ${qual.replace(/^o /, 'ao ').replace(/^a /, 'à ')}` : ''}. ${dc} ${dp}`;
  const resto = meu * 0.4, smv = sm44(v, 1), feito: Feito53 = { titulo: m.titulo, tipo: 'filme', ano: a, resultado: res, texto: `${dc} ${dp}`, ...(resto / 3 >= smv * 0.1 ? { renda: Math.round(resto / 3 / smv * 10) / 10, ate: a + 3 } : {}), ...(premio ? { premio } : {}) };
  if (meu > 0) { const ja = feito.renda ? Math.round(meu * 0.6) : meu; v.financas.conta += ja; lancar(v, `Bilheteria: ${m.titulo}`, 'renda', ja); }
  if (dirige71(v)) { const x = obra53De(v)!; x.feitos.push(feito); x.livro.push({ ano: a, texto }); if (!curto) x.rumo = pub > crit ? 'blockbuster' : 'autor'; }
  else d.curtas.push(feito);
  registrarNoCurriculo(v, { tipo: (curto ? 'curta' : 'filme') as ItemCurriculo['tipo'], titulo: m.titulo, papel: 'direção', onde: 'o seu filme', repercussao: crit, publico: pub, porte: curto ? 0 : deg >= 3 ? 3 : 2, ...(premio || qual ? { premio: { nome: (premio ?? qual)!, venceu: !!premio, categoria: doPublico ? 'Voto popular' : 'Direção', edicao: a, obra: m.titulo, alcance: !grande || doPublico ? 'local' as const : /internacional/.test(qual ?? '') ? 'internacional' as const : 'nacional' as const } } : {}) });
  somarAoNome(v, 'arte', (curto ? 0.5 : 1) * (crit * 1.1 + pub * 1.5) + (premio ? 2 : qual && grande ? 1 : 0));
  humor70(v, { feliz: res === 'sucesso' ? 7 : res === 'morno' ? 2 : -5, estresse: -4 });
  const A = m.a;
  if (A) { A.laco = clamp(A.laco + (crit >= 2 ? 8 : crit === 0 ? -4 : 2)); if (A.pid) laco70(v, A.pid, crit >= 2 ? 5 : 1); const c = colegaDe71(v, A.cid); if (c) { c.laco = clamp(c.laco + 5); c.n++; } }
  d.feitos = [...d.feitos, { titulo: m.titulo, ano: a, curto, crit, pub, dc, dp, caixa, custo: Math.round(m.orc), pr, ...(premio ? { premio } : {}), ...(A ? { a: A } : {}) }].slice(-40);
  d.filme = undefined; d.n++; d.arte = undefined; d.porta = undefined;
  escrever(v, { texto, relevancia: res === 'sucesso' || premio ? 'marco' : 'biografia', tema: 'trabalho', tom: res === 'fracasso' ? 'ruim' : 'bom' });
  if (dirige71(v)) subirSeDer53(v);
  return `${texto}${meu > 0 ? ` A sua parte da bilheteria: ${fmt(meu)}.` : ''}${m.divida ? ' A dívida do filme continua, com o seu nome.' : ''}`;
}

/* ------------------------------------------------------------------ entre um filme e outro */
function contexto(v: Vida, d: Dir71, f: Fatos71): CD71 {
  const u = d.feitos[d.feitos.length - 1];
  return { f, filme: !!d.filme, ...(u ? { ultimo: { titulo: u.titulo, crit: u.crit, pub: u.pub, anos: anoDe(v.t) - u.ano, curto: u.curto, premio: !!u.premio } } : {}), longas: d.feitos.filter(x => !x.curto).length, nome: nomePor(v, 'arte'), divida: v.financas.dividas.some(x => x.id.startsWith('filme71') && x.saldo > 0), ator: (v.caminhos.curriculo ?? []).some(x => x.papel !== 'direção') };
}
const elencoDoCaso = (v: Vida, d: Dir71, k: CasoAbertoD71): Elenco70 => { const u = d.feitos[d.feitos.length - 1], E = elenco(v, d.filme, { q: k.q ? v.pessoas[k.q] : undefined, titulo: u?.titulo ?? d.filme?.titulo, a: u?.a ?? d.filme?.a }); return E.gente.p ? E : { ...E, gente: { ...E.gente, p: gente70(rngDe(v.id, 'prod71', d.n), paisDaVida(v), anoDe(v.t), 52, nomesDaVida71(v)) } }; };
function dizMuda(v: Vida, m: MudaD71, q?: string, a?: string): string {
  const o: string[] = [], s = (n: number, x: string, y: string) => (n > 0 ? x : y);
  if (m.d) o.push(m.d > 0 ? `recebe ${fmt(preco70(v, m.d))}` : `custa ${fmt(preco70(v, m.d))}`);
  if (m.arte) o.push('o próximo roteiro começa melhor'); if (m.porta) o.push('o próximo pedido de dinheiro fica mais fácil');
  if (m.laco && q) o.push(`o laço com ${q} ${s(m.laco, 'melhora', 'piora')}`); if (m.la && a) o.push(`${a} ${s(m.la, 'fica mais perto', 'fica mais longe')}`);
  if (m.nome) o.push(`seu nome ${s(m.nome, 'sobe', 'cai')}`); if (m.feliz) o.push(`o ânimo ${s(m.feliz, 'sobe', 'cai')}`); if (m.estresse) o.push(`o estresse ${s(m.estresse, 'sobe', 'cai')}`);
  return o.join(', ') || 'nada muda';
}
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
export interface CasoVistoD71 { id: string; t: string; x: string; q?: Pessoa; feito?: string; ops: { op: number; r: string; ef: string }[] }
export function casosDiretor71(v: Vida): CasoVistoD71[] {
  const d = v.dir71;
  if (!d?.casos.length) return [];
  const ctx = contexto(v, d, fatos71(v));
  return d.casos.flatMap(k => {
    const c = CASOS_D71.find(x => x.id === k.id), q = k.q ? v.pessoas[k.q] : undefined;
    if (!c || (k.q && !q?.vivo && !k.texto) || (!k.texto && ((c.id === 'casa_filme' && !ctx.filme) || (['gaveta', 'produtor_jantar'].includes(c.id) && ctx.filme)))) return [];
    const E = elencoDoCaso(v, d, k), a = E.gente.a?.nome;
    return [{ id: k.id, t: dizer70(c.t, E), x: k.texto ? '' : dizer70(c.x(ctx), E), ...(q ? { q } : {}), ...(k.texto ? { feito: k.texto } : {}), ops: c.ops.map((o: OpD71, op) => ({ op, r: dizer70(o.r, E), ef: o.chance === undefined ? `${cap(dizMuda(v, o.m, q?.nome, a))}.` : `${Math.round(o.chance * 100)}% de chance: ${dizMuda(v, o.m, q?.nome, a)}. Senão, ${dizMuda(v, o.m2 ?? {}, q?.nome, a)}.` })) }];
  });
}

/* ------------------------------------------------------------------ o que se pode fazer */
const longaPode = (v: Vida) => dirige71(v) && degrauDoCinema71(v) >= 1;
export function dispDir71(v: Vida, op: OpDir71): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  if (!portaCinema71(v)) return bloqueio('requisito', 'Dirigir começa por perto do palco, do set ou de um curso.');
  const d = v.dir71, m = d?.filme, a = anoDe(v.t);
  const no = (p: Passo71) => (!m || m.passo !== p ? bloqueio('impossivel', 'O filme não está nesse passo.') : m.de > a ? bloqueio('incompativel', `Este passo começa em ${m.de}.`) : undefined);
  switch (op.acao) {
    case 'comecar': if (m) return bloqueio('requisito', 'Um filme de cada vez: termine este ou largue.'); return op.tam === 'longa' && !longaPode(v) ? bloqueio('requisito', dirige71(v) ? 'Antes do longa, um curta que dê certo.' : 'O longa é para quem vive de dirigir.') : PERMITIDO;
    case 'roteiro': return no('roteiro') ?? (historias71(v).some(x => x.h.id === op.id) ? PERMITIDO : bloqueio('impossivel', 'Essa história não está na mesa.'));
    case 'dinheiro': {
      const n = no('dinheiro'); if (n) return n;
      const b = bolsas71(v).find(x => x.b.id === op.id);
      if (!b) return bloqueio('impossivel', 'Essa porta não está aberta agora.');
      if (b.b.bolso) return podePagar70(v, b.valor);
      return m!.tentAno === a && m!.tent.length >= tentativas(m!) ? bloqueio('incompativel', 'Os pedidos deste ano já foram. No ano que vem abrem outros.') : PERMITIDO;
    }
    case 'fechar': return no('dinheiro') ?? (m!.verba >= m!.orc * 0.65 ? PERMITIDO : bloqueio('requisito', `Falta juntar pelo menos ${fmt(Math.round((m!.orc * 0.65 - m!.verba) / 10) * 10)}.`));
    case 'elenco': return no('elenco') ?? (elencos71(v).some(x => x.tipo === op.tipo) ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa não pode agora.'));
    case 'dia': return no('filmagem') ?? (diaPendente71(m!)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Esse dia já foi.'));
    case 'montar': return no('montagem') ?? (diaPendente71(m!)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Essa decisão já foi.'));
    case 'estrear': return no('estreia') ?? (estreias71(v, m!).some(x => x.id === op.onde) ? PERMITIDO : bloqueio('impossivel', 'Não há essa estreia agora.'));
    case 'largar': return m ? PERMITIDO : bloqueio('requisito', 'Não há filme em curso.');
    case 'assistir': return idade(v) < 18 ? bloqueio('impossivel', 'A partir dos 18 anos.') : d?.assistAno === a ? bloqueio('incompativel', 'Um set por ano já é um ano.') : dirige71(v) ? bloqueio('incompativel', 'Você já dirige.') : PERMITIDO;
    case 'oficio': return dirige71(v) ? bloqueio('requisito', 'Você já vive disso.') : idade(v) < 20 ? bloqueio('impossivel', 'A partir dos 20 anos.') : podeOficio(v) ? PERMITIDO : bloqueio('requisito', 'Ainda falta estrada: curtas, curso ou sets de assistente.');
    case 'caso': {
      const k = d?.casos.find(x => x.id === op.id), o = CASOS_D71.find(x => x.id === op.id)?.ops[op.op];
      if (!k || !o || !casosDiretor71(v).some(x => x.id === op.id)) return bloqueio('impossivel', 'Isso já passou.');
      if (k.texto) return bloqueio('requisito', 'Você já respondeu.');
      const c = Math.max(0, -Math.min(o.m.d ?? 0, o.m2?.d ?? 0));
      return podePagar70(v, c ? preco70(v, c) : 0);
    }
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}

/** Sai do filme; o que passar da verba sai do bolso ou vira dívida. */
function gastarNoFilme(v: Vida, m: Filme71, valor: number): string {
  if (valor <= 0) { m.verba += -valor; return ''; }
  const da = Math.min(m.verba, valor), falta = valor - da;
  m.verba -= da;
  if (falta <= 0) return '';
  if (v.financas.conta >= falta) { gastar70(v, `O filme "${m.titulo}"`, falta); m.meu += falta; return ` O dinheiro do filme acabou: ${fmt(falta)} saíram do seu bolso.`; }
  endividar(v, m, falta); return ` O dinheiro do filme acabou: ${fmt(falta)} ficaram em dívida.`;
}
function endividar(v: Vida, m: Filme71, valor: number): void {
  m.divida = true;
  v.financas.dividas.push({ id: `filme71${v.t}${v.financas.dividas.length}`, tipo: 'emprestimo', saldo: valor, jurosMes: 0.012, parcela: Math.round(valor / 40), descricao: `Dívida do filme "${m.titulo}"`, tInicio: v.t, prazo: 48 });
}

/** Os curtas de antes entram na obra (a escada conta com eles), venha o ofício por aqui ou por convite. */
function juntarCurtas(v: Vida, d: Dir71): void {
  const x = dirige71(v) ? obra53De(v) : undefined;
  if (!x || !d.curtas.length) return;
  x.feitos.push(...d.curtas.filter(c => !x.feitos.some(y => y.titulo === c.titulo && y.ano === c.ano)));
  d.curtas = [];
  subirSeDer53(v);
}

export function fazerDir71(v: Vida, op: OpDir71): string {
  const d = de(v), a = anoDe(v.t), r = rngDe(v.id, 'dir71', v.t, op.acao, d.n, 'id' in op ? op.id : 'op' in op ? op.op : 'tipo' in op ? op.tipo : '', (d.filme?.dias.length ?? 0) + (d.filme?.mont.length ?? 0)), m = d.filme;
  if (m && op.acao !== 'caso') m.mexeu = a;
  switch (op.acao) {
    case 'comecar': {
      const prod = gente70(r, paisDaVida(v), a, r.int(34, 63), nomesDaVida71(v)), curto = op.tam === 'curto', t = tecnica(v);
      d.filme = { tam: op.tam, passo: 'roteiro', titulo: '', arte: Math.round(26 + t * 0.24 + (d.arte ?? 0)), pub: Math.round(26 + t * 0.12), orc: Math.round(sm44(v, curto ? 3 : TAMANHO[degrauDoCinema71(v)]) / 10) * 10, verba: 0, meu: 0, fundos: [], tent: [], tentAno: a, manda: 0, prod, dias: [], nd: curto ? 2 : 4, mont: [], nm: curto ? 1 : 2, de: a, mexeu: a, ini: a };
      return curto ? 'Dez minutos de filme. Falta saber sobre o quê.' : 'Um longa. A primeira página está em branco, e a segunda também.';
    }
    case 'roteiro': {
      const x = historias71(v).find(y => y.h.id === op.id)!, vistos = new Set(d.feitos.map(f => f.titulo));
      m!.hist = x.h.id; if (x.q) m!.q = x.q.id;
      m!.titulo = r.pick(x.h.o.filter(t => !vistos.has(t)).length ? x.h.o.filter(t => !vistos.has(t)) : [...x.h.o]);
      m!.arte += x.h.arte; m!.pub += x.h.pub; m!.passo = 'dinheiro';
      d.hist = [...(d.hist ?? []), x.h.id].slice(-14);
      if (x.q?.vivo) laco70(v, x.q.id, x.h.laco);
      if (x.h.peso) humor70(v, { estresse: x.h.peso });
      return D(v, m!, x.h.t.split('{natal}').join(fatos71(v).natal), x.q);
    }
    case 'dinheiro': {
      const x = bolsas71(v).find(y => y.b.id === op.id)!, b = x.b;
      if (m!.tentAno !== a) { m!.tentAno = a; m!.tent = []; }
      if (!b.bolso) m!.tent.push(b.id);
      if (!r.chance(x.chance)) { m!.dito = D(v, m!, b.f); return m!.dito; }
      if (b.bolso) { gastar70(v, `O filme "${m!.titulo}"`, x.valor); m!.meu += x.valor; } else m!.fundos.push(b.id);
      if (b.divida) endividar(v, m!, x.valor);
      m!.verba += x.valor; m!.manda = Math.max(m!.manda, b.manda);
      m!.dito = D(v, m!, b.t);
      return m!.dito;
    }
    case 'fechar': {
      // Quem dirige também recebe: uma parte do dinheiro de fora, dita e uma vez só.
      const fora = Math.max(0, m!.verba - m!.meu), cache = m!.divida || m!.tam === 'curto' ? 0 : Math.round(Math.min(fora, m!.orc * 1.2) * 0.1 / 10) * 10, razao = clamp(m!.verba / m!.orc, 0.65, 2);
      m!.pago = Math.round(razao * 100) / 100;
      if (cache) { m!.verba -= cache; v.financas.conta += cache; lancar(v, `Direção de "${m!.titulo}"`, 'renda', cache); }
      m!.arte += Math.round((razao - 1) * (razao < 1 ? 22 : 4)); m!.pub += Math.round((razao - 1) * 12);
      m!.passo = 'elenco'; m!.tent = []; m!.dito = undefined;
      return cache ? `O dinheiro fechou. O seu cachê de direção: ${fmt(cache)}. O resto é do filme.` : 'O dinheiro fechou. É menos do que parece e mais do que você já teve na mão.';
    }
    case 'elenco': {
      const x = elencos71(v).find(y => y.tipo === op.tipo)!, sorte = x.tipo === 'novo' && r.chance(0.3) ? 9 : 0;
      m!.a = x.g; m!.arte += x.arte + sorte; m!.pub += x.pub;
      const g = gastarNoFilme(v, m!, Math.round(m!.orc * x.custo / 10) * 10);
      m!.passo = 'filmagem'; m!.de = m!.tam === 'longa' ? a + 1 : a;
      proximoDia(v, m!, r);
      return (x.tipo === 'voce' ? 'O papel é seu. A equipe perguntou quem vai dizer "corta".' : sorte ? `${x.g.nome} leu três linhas no teste. Ninguém na sala quis ler a quarta.` : D(v, m!, '{a} disse sim.')) + g;
    }
    case 'dia': case 'montar': {
      const c = diaPendente71(m!)!, k = (m!.passo === 'filmagem' ? m!.dias : m!.mont).find(x => x.op === undefined)!, o = c.ops[op.op], ok = r.chance(chanceDoDia(v, m!, o)), q = quemDoDia(v, m!, c);
      k.op = op.op; k.ok = ok;
      m!.arte += ok ? o.arte * 0.75 : -2; m!.pub += ok ? o.pub * 0.75 : -1;
      if (c.id === 'corte_produtor' && op.op > 0) m!.deles = true;
      if (o.la) { if (['amigo_ve', 'cena_familia'].includes(c.id)) laco70(v, q?.id, o.la); else if (m!.a) { m!.a.laco = clamp(m!.a.laco + o.la); laco70(v, m!.a.pid, Math.round(o.la / 2)); } }
      humor70(v, { ...(o.cansa ? { estresse: o.cansa } : {}), feliz: ok ? 1 : -1 });
      m!.dito = D(v, m!, ok ? o.t : o.f ?? o.t, q) + (o.g ? gastarNoFilme(v, m!, Math.round(m!.orc * o.g / 10) * 10) : '');
      proximoDia(v, m!, r);
      if (!diaPendente71(m!)) {
        if (m!.passo === 'filmagem') { m!.passo = 'montagem'; proximoDia(v, m!, r); if (!diaPendente71(m!)) m!.passo = 'estreia'; }
        else m!.passo = 'estreia';
        if (m!.passo === 'estreia') m!.de = m!.tam === 'longa' ? a + 1 : a;
      }
      return m!.dito;
    }
    case 'estrear': return estrear(v, d, m!, op.onde, r);
    case 'largar': {
      d.filme = undefined; d.n++; humor70(v, { feliz: -3 });
      if (m!.fundos.length && !m!.divida) somarAoNome(v, 'arte', -1.5);
      return m!.titulo ? `Você largou "${m!.titulo}". ${m!.fundos.length ? 'Quem pôs dinheiro não vai esquecer tão cedo.' : 'O caderno ficou.'}` : 'A página continua em branco.';
    }
    case 'assistir': {
      const paga = preco70(v, 1900), x = sortear71(v, 'assistente', ASSIST71.map(y => ({ ...y, regra: { unica: true } })), {}, r) ?? r.pick(ASSIST71);
      d.assist++; d.assistAno = a; d.porta = Math.min(0.15, (d.porta ?? 0) + 0.04);
      gastar70(v, 'Assistência de direção', -paga); humor70(v, { estresse: 3 });
      return `${x.x} Pagaram ${fmt(paga)}.`;
    }
    case 'oficio': {
      const via = (d.assist ?? 0) >= 2 ? 'depois de dois sets como assistente' : cursou71(v) && d.curtas.length < 2 ? 'pelo curso e pelo curta' : 'pelos curtas';
      contratar(v, r, ocupacao(EU), via);
      juntarCurtas(v, d);
      return 'Na ficha do banco, em profissão, você escreveu "direção de cinema". Perguntaram qual cinema.';
    }
    case 'caso': {
      const k = d.casos.find(x => x.id === op.id)!, o = CASOS_D71.find(x => x.id === op.id)!.ops[op.op], E = elencoDoCaso(v, d, k), bem = o.chance === undefined || r.chance(o.chance), mu = bem ? o.m : o.m2 ?? {}, texto = dizer70(bem ? o.t : o.t2 ?? o.t, E);
      if (mu.d) gastar70(v, 'O ofício de dirigir', mu.d > 0 ? -preco70(v, mu.d) : preco70(v, mu.d));
      if (mu.nome) somarAoNome(v, 'arte', mu.nome);
      if (mu.arte) { if (m && (m.passo === 'roteiro' || m.passo === 'dinheiro')) m.arte += mu.arte; else d.arte = Math.min(8, (d.arte ?? 0) + mu.arte); }
      if (mu.porta) d.porta = Math.min(0.25, (d.porta ?? 0) + mu.porta);
      if (k.q) laco70(v, k.q, mu.laco);
      const u = d.feitos[d.feitos.length - 1]?.a; if (mu.la && u) { u.laco = clamp(u.laco + mu.la); laco70(v, u.pid, Math.round(mu.la / 2)); }
      humor70(v, { ...(mu.feliz ? { feliz: mu.feliz } : {}), ...(mu.estresse ? { estresse: mu.estresse } : {}) });
      k.op = op.op; k.texto = texto;
      return texto;
    }
    default: return '';
  }
}
registrarExtra38(['dir71'], dispDir71, fazerDir71);

/* ------------------------------------------------------------------ o ano */
/** O filme começado antes da 71 (roteiro, captação, elenco…) segue do passo em que estava, com o dinheiro que tinha. */
export function migrarFilme71(v: Vida): void {
  const x = v.obra53, p = x?.projeto;
  if (!x || x.perfil !== 'cinema' || !p) return;
  const d = de(v), a = anoDe(v.t), r = rngDe(v.id, 'migra71', p.titulo), curto = x.degrau === 0, orc = Math.round(sm44(v, curto ? 3 : TAMANHO[x.degrau]) / 10) * 10, passo = PASSOS71[Math.min(5, p.etapa)].id;
  if (!d.filme) {
    const g = gente70(r, paisDaVida(v), a, r.int(22, 50), nomesDaVida71(v));
    const m: Filme71 = { tam: curto ? 'curto' : 'longa', passo, titulo: p.titulo, arte: p.qualidade, pub: p.qualidade * 0.9, orc, verba: p.verba ?? (p.etapa >= 2 ? Math.round(orc * 0.4) : 0), meu: 0, fundos: p.verba ? ['antigo'] : [], tent: [], tentAno: a, manda: 0.2, prod: gente70(r, paisDaVida(v), a, 50, new Set([...nomesDaVida71(v), g.nome])), ...(p.etapa >= 3 ? { a: { ...g, tipo: 'novo' as const, laco: 55 } } : {}), dias: [], nd: curto ? 2 : 4, mont: [], nm: curto ? 1 : 2, de: a, mexeu: a, ini: p.inicio };
    d.filme = m; proximoDia(v, m, r);
  }
  x.projeto = undefined;
}

ESPERAS58.push(v => { const m = v.dir71?.filme; return m && m.de <= anoDe(v.t) && (m.passo !== 'dinheiro' || m.verba >= m.orc * 0.65) ? { id: `dir71:${v.dir71!.n}${m.passo}`, titulo: m.titulo ? `O seu filme, "${m.titulo}", espera por você` : 'Um roteiro em branco espera por você', onde: dirige71(v) ? 'Carreira › Trabalho' : 'Carreira › Esporte, arte e fé' } : undefined; });

registrarGanchoAntesDoAno43(v => {
  if (v.morte) return;
  migrarFilme71(v);
  if (!v.dir71 && !dirige71(v)) return;
  const d = de(v), a = anoDe(v.t);
  d.casos = [];
  juntarCurtas(v, d);
  if (d.filme && d.filme.tentAno !== a) { d.filme.tentAno = a; d.filme.tent = []; }
  // Filme parado há seis anos: ninguém mais espera por ele, e a tela para de cobrar.
  if (d.filme && a - Math.max(d.filme.de, d.filme.mexeu) >= 6) { escrever(v, { texto: `"${d.filme.titulo || 'O roteiro'}" ficou pelo caminho: seis anos sem andar, e cada um foi fazer outra coisa.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' }); d.filme = undefined; d.n++; }
  if (v.justica?.prisao || (!dirige71(v) && !d.feitos.length)) return;
  const r = rngDe(v.id, 'ano71dir', v.t), ctx = contexto(v, d, fatos71(v));
  if (!r.chance(dirige71(v) ? 0.85 : 0.35)) return;
  const c = sortear71(v, 'casodir', CASOS_D71.map(x => ({ ...x, quando: (y: CD71) => (!x.quando || x.quando(y)) && (!x.q || !!x.q(y)), regra: x.unica ? { unica: true } : { espera: 8 } })), ctx, r);
  if (c) { const q = c.q?.(ctx); d.casos.push({ id: c.id, ...(q ? { q: q.id } : {}) }); }
});
