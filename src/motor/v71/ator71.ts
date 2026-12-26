/**
 * VIDA 71 · ATUAR: um papel é algo que se joga.
 *
 *   o papel     quem é a pessoa escrita (o tipo, que gruda), e de que pedaço da sua vida ela sai (`dados/papeis71`)
 *   a cena      o dia de trabalho, com quem dirige e quem contracena; os dois têm jeito, memória e voltam (`dados/cenasAtor71`)
 *   a estreia   a crítica e o público, separados, contados pelo que você fez
 *   fora dela   o que o ofício faz com a casa, o corpo e o nome (`dados/casosAtor71`)
 *
 * Não é um sistema ao lado do outro: o teste é a agenda do ano (`v42/arte/arte42`), o contrato, o cachê e o currículo são de
 * `sistemas/audiovisual`. Aqui mora só o que acontece entre assinar e estrear, e o que fica.
 */
import type { ContratoAV, ItemCurriculo, Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idade } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { paisDaVida } from '../mundo/vida';
import { habilidade } from '../sistemas/frentes';
import { emProducao, GANCHOS_AV42, agenteDe, iniciarProducao, liquidoDe, novaProposta } from '../sistemas/audiovisual';
import { casasDoTipo, haNovela, haTV } from '../sistemas/midias71';
import { tituloNovo, type PremioIdentificado } from '../sistemas/producoes';
import { nomePor, somarAoNome } from '../sistemas/notoriedade';
import { lancar } from '../sistemas/extrato';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { gastar70, humor70, laco70, podePagar70, preco70 } from '../v70/efeitos70';
import { dizer70, gente70, type Elenco70, type Gente70 } from '../v70/dados/molde70';
// Antes deste: os ganchos de `arte42` e `projeto42` são embrulhados aqui (carregado depois, um deles apagava o papel em cena).
import '../v42/arte/arte42';
import '../v42/arte/projeto42';
import { sortear71 } from './retrato71';
import { fatos71, type Fatos71, nomesDaVida71 } from './dados/contexto71';
import { PREPAROS71, tipo71, TIPOS71, type Preparo71, type Tipo71 } from './dados/papeis71';
import { CENAS71, JEITOS71, type Cena71, type Jeito71, type Onde71, type OpCena71 } from './dados/cenasAtor71';
import { CASOS_A71, type CA71, type MudaA71, type OpA71 } from './dados/casosAtor71';
import { ASSINAR71, CASOS_M71, CASOS_PASSAGEM71 } from './dados/casosMirim71';
import { CRITICA71, MIRIM71, PUBLICO71, type Voz71 } from './dados/estreias71';

/** Quem dirige (d) ou contracena (c). `laco` 0..100; `n`: trabalhos juntos; `t`: quando se conheceram. */
export interface Colega71 extends Gente70 { id: string; f: 'd' | 'c'; jeito: Jeito71; laco: number; n: number; t: number; u: number }
export interface CenaFeita71 { id: string; op?: number; ok?: boolean }
/** O trabalho em curso: o contrato `cid`, com quem, de onde veio o papel, as cenas. `crit`/`pub`: o que a preparação e a cena somaram. */
export interface EmCena71 { cid: string; tp: Tipo71; d: string; c: string; onde: Onde71; longe?: true; nc: number; prep?: string; prepQ?: string; prepT?: string; cenas: CenaFeita71[]; crit: number; pub: number; /** O que se soube do prêmio, ao estrear. */ pr?: string }
export interface Estreia71 { /** Por que concorreu, ou não. */ pr?: string; t: number; titulo: string; personagem: string; tp: Tipo71; tipo: ItemCurriculo['tipo']; critica: number; publico: number; dc: string; dp: string; d: string; c: string }
export interface Recusado71 { titulo: string; quem: string; g: 'masculino' | 'feminino'; t: number; deu: boolean; dito?: true }
export interface CasoAbertoA71 { id: string; q?: string; k?: number; op?: number; texto?: string }
export interface Ator71 { desde: number; gente: Colega71[]; em: EmCena71[]; tipos: { tp: Tipo71; a: number }[]; feitos: Estreia71[]; rec: Recusado71[]; casos: CasoAbertoA71[]; seq: number; bonus?: { crit: number; pub: number }; /** Os pedaços da vida emprestados há pouco. */ usou?: { id: string; t: number }[]; /** Como você e quem disputa os mesmos papéis andam, 0..100. */ rv?: number; mirim?: { id: string; a: number; op?: number; texto?: string; /** Passou: falta quem cuida assinar. */ assina?: true; quem?: string }; /** O dinheiro de criança, guardado até os 18; e quando parou de atuar por uns anos. */ cofre?: number; parou?: number }
export type OpAtor71 =
  | { o: 'ator71'; acao: 'preparar'; cid: string; id: string }
  | { o: 'ator71'; acao: 'cena'; cid: string; op: number }
  | { o: 'ator71'; acao: 'caso'; id: string; op: number }
  | { o: 'ator71'; acao: 'mirim'; op: number } | { o: 'ator71'; acao: 'assinar'; op: number };

const DRAMA = new Set<ItemCurriculo['tipo']>(['teatro', 'curta', 'serie', 'novela', 'filme']);
const g2 = (v: Vida): 'masculino' | 'feminino' => (v.eu.genero === 'feminino' ? 'feminino' : 'masculino');
export const viveDaCena71 = (v: Vida): boolean => /^ator/.test(v.trabalho.atual?.ocupacaoId ?? '');
const novo = (v: Vida): Ator71 => ({ desde: v.t, gente: [], em: [], tipos: [], feitos: [], rec: [], casos: [], seq: 0 });
const de = (v: Vida): Ator71 => (v.ator71 ??= novo(v));

/* ------------------------------------------------------------------ o tipo de papel */

/** O tipo que grudou: três dos últimos quatro papéis iguais. */
export function grudou71(a: Ator71 | undefined): Tipo71 | undefined {
  const u = (a?.tipos ?? []).slice(-4);
  return u.map(x => x.tp).find(t => u.filter(x => x.tp === t).length >= 3);
}
export function tipoDoContrato71(v: Vida, c: Pick<ContratoAV, 'id' | 'tp71' | 'papel'>): Tipo71 {
  if (c.tp71) return c.tp71 as Tipo71;
  const r = rngDe(v.id, 'tipo71', c.id), i = idade(v), cabem = TIPOS71.filter(t => i >= t.de && i <= t.ate), preso = grudou71(v.ator71);
  if (preso && cabem.some(t => t.id === preso) && r.chance(0.6)) return preso;
  return r.pick(cabem.length ? cabem : TIPOS71).id;
}
const elencoDe = (v: Vida, a: Ator71 | undefined, em: Pick<EmCena71, 'd' | 'c'> | undefined, personagem: string | undefined, titulo?: string, q?: Pessoa, extra: Record<string, Gente70> = {}): Elenco70 => {
  const G = (id?: string) => a?.gente.find(x => x.id === id), n: Gente70 = { nome: personagem ?? 'a personagem', sobrenome: '', genero: g2(v), idade: idade(v) }, d = G(em?.d), c = G(em?.c);
  return { ano: anoDe(v.t), gente: { n, ...(d ? { d } : {}), ...(c ? { c } : {}), ...(q ? { q: { nome: q.nome, sobrenome: '', genero: q.genero, idade: 0 } } : {}), ...extra }, nomes: { o: titulo ?? '' } };
};
/** O que está escrito no roteiro sobre a personagem. */
export function escrito71(v: Vida, c: ContratoAV): { tp: Tipo71; x: string } {
  const tp = tipoDoContrato71(v, c), t = tipo71(tp);
  return { tp, x: dizer70(t.x[rngDe(v.id, 'escrito71', c.id).int(0, t.x.length - 1)], elencoDe(v, undefined, undefined, c.personagem)) };
}
export const rotuloDoTipo71 = (v: Vida, t: Tipo71): string => tipo71(t).rotulo[v.eu.genero === 'feminino' ? 1 : 0];

/* ------------------------------------------------------------------ gente do ofício */

const JEITOS = Object.keys(JEITOS71) as Jeito71[];
function colega(v: Vida, a: Ator71, f: 'd' | 'c', r: Rng, preferir: boolean): Colega71 {
  const uso = new Set(a.em.flatMap(e => [e.d, e.c])), conhecidos = a.gente.filter(x => x.f === f && !uso.has(x.id) && x.laco >= 38 && x.idade + (v.t - x.t) / 12 < 82);
  // Quem gostou de trabalhar com você chama de novo; é assim que se faz carreira.
  if (conhecidos.length && r.chance(preferir ? 0.7 : 0.35)) return r.pick([...conhecidos].sort((x, y) => y.laco - x.laco).slice(0, 4));
  const eu = idade(v), i = f === 'd' ? r.int(30, 68) : eu < 16 ? r.int(28, 60) : r.chance(0.25) ? r.int(60, 74) : r.chance(0.25) ? r.int(19, 25) : clamp(eu + r.int(-9, 9), 19, 78);
  const g = gente70(r, paisDaVida(v), anoDe(v.t), i, new Set([...nomesDaVida71(v), ...a.gente.map(x => x.nome)])), x: Colega71 = { ...g, id: `a71${++a.seq}`, f, jeito: r.pick(JEITOS), laco: 50, n: 0, t: v.t, u: v.t };
  a.gente.push(x);
  if (a.gente.length > 36) { const sai = a.gente.filter(y => !uso.has(y.id) && y !== x).sort((p, q) => p.n - q.n || p.u - q.u)[0]; a.gente = a.gente.filter(y => y !== sai); }
  return x;
}
export const colegaDe71 = (v: Vida, id?: string): Colega71 | undefined => v.ator71?.gente.find(x => x.id === id);
export const idadeDoColega71 = (v: Vida, x: Colega71): number => x.idade + Math.floor((v.t - x.t) / 12);

/* ------------------------------------------------------------------ a cena */

const SO_CRIANCA = new Set(['branco', 'tosse', 'casa_vazia', 'luz_caiu', 'cenario', 'interior', 'take40', 'sol', 'cavalo', 'fala_nova', 'chora', 'figurino', 'riso', 'k_boneco', 'k_marca', 'k_adulto', 'k_sono', 'k_gravador']);
export const cena71 = (id?: string): Cena71 | undefined => CENAS71.find(c => c.id === id);
function sortearCena(v: Vida, em: EmCena71, r: Rng): void {
  if (em.cenas.length >= em.nc) return;
  const i = idade(v), ano = anoDe(v.t), c = colegaDe71(v, em.c), ic = c ? idadeDoColega71(v, c) : 40;
  const cabem = CENAS71.filter(q => !em.cenas.some(y => y.id === q.id) && q.onde.includes(em.onde) && ano >= (q.de ?? 0) && ano <= (q.ate ?? 9999) && i >= (q.min ?? 0) && i <= (q.max ?? 99) && (!q.serve || q.serve.includes(em.tp))
    && (q.laco !== 'mal' || (c?.laco ?? 50) < 52) && (q.id !== 'velho_mestre' || ic >= 58) && (q.id !== 'jovem_colega' || ic <= 26) && (q.id !== 'beijo' || ic < 65) && (i >= 16 || SO_CRIANCA.has(q.id)) && (q.id !== 'temporada200' || (v.caminhos.curriculo ?? []).length >= 3));
  const x = sortear71(v, 'cena', cabem.map(q => ({ id: q.id, peso: (q.peso ?? 1) * (q.serve ? 1.6 : 1), regra: { espera: 9 } })), {}, r);
  if (x) em.cenas.push({ id: x.id }); else em.nc = em.cenas.length;
}
/** A chance de a escolha sair: a técnica, e quem dirige gostar dela. */
export function chanceDaCena71(v: Vida, em: EmCena71, o: OpCena71): number {
  if (!o.dif) return 1;
  const d = colegaDe71(v, em.d)?.jeito;
  return clamp(1 - o.dif * (1.55 - habilidade(v, 'teatro') / 100) + (d && o.g?.includes(d) ? 0.12 : 0) - (d && o.ng?.includes(d) ? 0.12 : 0) + (em.prep ? 0.05 : 0), 0.08, 0.97);
}
export interface OpcaoVista71 { op: number; r: string; ef: string }
export function opcoesDaCena71(v: Vida, em: EmCena71): OpcaoVista71[] {
  const c = cena71(em.cenas[em.cenas.length - 1]?.id), E = elencoDe(v, v.ator71, em, contratoDe(v, em)?.personagem), d = colegaDe71(v, em.d);
  return (c?.ops ?? []).map((o, op) => ({ o, op })).filter(({ o }) => anoDe(v.t) >= (o.de ?? 0)).map(({ o, op }) => {
    const p = chanceDaCena71(v, em, o), l = [p < 1 ? `${Math.round(p * 100)}% de sair` : 'Sem risco', o.crit >= 0.14 ? 'pode marcar o papel' : o.crit >= 0.08 ? 'a crítica repara' : o.crit <= 0.02 && o.pub < 0.08 && 'ninguém vai lembrar', o.pub >= 0.1 && 'a plateia gosta', d && o.g?.includes(d.jeito) && `${d.nome} gosta disso`, d && o.ng?.includes(d.jeito) && `${d.nome} não gosta disso`, (o.cansa ?? 0) >= 3 && 'cansa', o.custo && `custa ${fmt(preco70(v, o.custo))}`].filter(Boolean) as string[];
    return { op, r: dizer70(o.r, E), ef: l.join('; ') };
  });
}
export const contratoDe = (v: Vida, em: Pick<EmCena71, 'cid'>): ContratoAV | undefined => v.caminhos.audiovisual?.contratos.find(c => c.id === em.cid);
export const dizerCena71 = (v: Vida, em: EmCena71, x: string, personagem?: string): string => dizer70(x, elencoDe(v, v.ator71, em, personagem ?? contratoDe(v, em)?.personagem, contratoDe(v, em)?.titulo));

/* ------------------------------------------------------------------ a entrega: o que os prêmios leem */

export interface Entrega71 { n: number; bom: string[]; falta: string[] }
/** 0..100, só do que você fez com este papel: de onde tirou a pessoa (30), as cenas (45), o ensaio (15) e a técnica (10). */
export function entrega71(v: Vida, em: EmCena71): Entrega71 {
  const p = PREPAROS71.find(x => x.id === em.prep), casa = !!p?.serve.includes(em.tp), bom: string[] = [], falta: string[] = [];
  const pers = !p ? 0 : casa ? clamp(0.72 + p.crit, 0, 1) : p.serve.length ? 0.5 : 0.3;
  if (!p) falta.push('a personagem ficou sem preparo'); else if (casa) bom.push('a personagem veio da sua vida, e isso apareceu'); else falta.push('o que você emprestou à personagem não era bem o que ela pedia');
  const d = v.ator71?.gente.find(x => x.id === em.d)?.jeito;
  // Cada cena se mede pela melhor escolha que ela oferecia.
  const nota = (x: CenaFeita71) => { const o = cena71(x.id)?.ops[x.op ?? -1]; return !o ? 0 : !x.ok ? 0.15 : clamp(0.2 + 0.75 * Math.max(0, o.crit) / Math.max(0.08, ...cena71(x.id)!.ops.map(y => y.crit)) + (d && o.g?.includes(d) ? 0.1 : 0) - (d && o.ng?.includes(d) ? 0.1 : 0), 0, 1); };
  const nc = Math.max(1, em.nc), feitas = em.cenas.filter(x => x.op !== undefined), cenas = feitas.reduce((s, x) => s + nota(x), 0) / nc, melhor = [...feitas].sort((a, b) => nota(b) - nota(a))[0], dizer = (x: CenaFeita71) => dizerCena71(v, em, cena71(x.id)!.t).replace(/^"|"$/g, '');
  if (feitas.length < nc) falta.push(feitas.length ? 'uma cena sua ficou no automático' : 'as suas cenas ficaram no automático');
  if (melhor && nota(melhor) >= 0.7) bom.push(`a cena "${dizer(melhor)}" ficou na conversa de quem viu`);
  const ruim = feitas.filter(x => !x.ok), segura = feitas.filter(x => x.ok && nota(x) < 0.45);
  if (ruim.length) falta.push(`a cena "${dizer(ruim[0])}" não saiu`); else if (segura.length) falta.push(`em "${dizer(segura[0])}" você foi pelo seguro`);
  const e0 = antesCrit?.(v, em.cid) ?? 0, vive = viveDaCena71(v), ensaio = vive ? clamp((e0 + 0.02) / 0.12, 0, 1) : 0.5;
  if (ensaio >= 0.65) bom.push('o ensaio se via'); else if (vive && ensaio < 0.3) falta.push('faltou ensaio');
  const repete = grudou71(v.ator71) === em.tp;
  if (repete) falta.push('era mais um papel do mesmo tipo');
  return { n: clamp(Math.round(pers * 30 + cenas * 45 + ensaio * 15 + habilidade(v, 'teatro') / 10 - (repete ? 6 : 0))), bom, falta };
}
/** Por que concorreu, ou não: dito sem rodeio, com o que pesou. */
export function porQueDoPremio71(v: Vida, em: EmCena71, p: PremioIdentificado | undefined, repercussao: number): string {
  const e = entrega71(v, em), c = contratoDe(v, em), M = (s: string) => s.charAt(0).toUpperCase() + s.slice(1), nome = p?.nome.replace(/ \(.*\)$/, '') ?? '';
  if (p?.categoria === 'Voto popular') return `${p.venceu ? 'Ganhou' : 'Concorreu a'} o voto do público. A crítica não gostou tanto; quem pagou ingresso, sim.`.replace('Concorreu a o voto', 'Concorreu ao voto');
  if (p) return `${p.venceu ? 'Ganhou' : 'Concorreu, sem ganhar'}: ${nome.replace(/^(o|a) /, '')}. ${e.bom.length ? `${e.bom.slice(0, 2).map(M).join('. ')}.` : 'Foi um ano de poucos concorrentes.'}`;
  if (c && /elenco|figura/.test(c.papel)) return 'Papel pequeno quase nunca concorre a prêmio.';
  if (e.falta.length && (repercussao < 2 || e.n < 70)) return `Não concorreu: ${e.falta.slice(0, 2).join('; ')}.`;
  return repercussao < 2 ? 'Não concorreu. Você fez a sua parte; a produção não ajudou.' : 'Podia ter concorrido. Naquele ano, lembraram de outros.';
}

/* ------------------------------------------------------------------ de onde vem o papel */

export interface PreparoVisto71 { p: Preparo71; q?: Pessoa; r: string; s: string; casa: boolean; custo: number }
/** Até três: os que a vida tem e o papel pede, e um que serve a qualquer um. Um pedaço da vida usado há pouco descansa. */
/** De onde uma criança tira um papel: a casa, a escola, a brincadeira. Nada de luto nem de seguir gente na rua. */
const PREPARO_CRIANCA = new Set(['mae_viva', 'irmaos', 'unico', 'bicho', 'escola', 'mudou', 'imigrante', 'circo', 'texto', 'k_brincar', 'k_perguntar', 'k_espelho']);
export function preparos71(v: Vida, em: EmCena71, f: Fatos71 = fatos71(v)): PreparoVisto71[] {
  const r = rngDe(v.id, 'preparo71', em.cid), usados = (v.ator71?.usou ?? []).filter(u => v.t - u.t < 96).map(u => u.id);
  const L = PREPAROS71.flatMap(p => { const q = p.q?.(f); return (p.q && !q) || (p.quando && !p.quando(f)) || usados.includes(p.id) || (f.i < 16 ? !PREPARO_CRIANCA.has(p.id) : p.id.startsWith('k_')) ? [] : [{ p, q, casa: p.serve.includes(em.tp), z: r.next() }]; });
  const meus = L.filter(x => x.casa).sort((a, b) => a.z - b.z).slice(0, 2), perto = meus.length < 2 ? L.filter(x => !x.casa && x.p.serve.length).sort((a, b) => a.z - b.z).slice(0, 2 - meus.length) : [], geral = L.filter(x => !x.p.serve.length).sort((a, b) => a.z - b.z).slice(0, 1);
  return [...meus, ...perto, ...geral].map(({ p, q, casa }) => ({ p, q, casa, custo: p.custo ? preco70(v, p.custo) : 0, r: dizer70(p.r, elencoDe(v, undefined, undefined, contratoDe(v, em)?.personagem, undefined, q)), s: dizer70(p.s(f, q), elencoDe(v, undefined, undefined, contratoDe(v, em)?.personagem, undefined, q)) }));
}

/* ------------------------------------------------------------------ fora de cena */

function contexto(v: Vida, a: Ator71, f = fatos71(v)): CA71 {
  const em = a.em[0], c = em && contratoDe(v, em), u = a.feitos[a.feitos.length - 1], tp = grudou71(a), x = a.rec.find(y => !y.dito && v.t - y.t >= 12 && v.t - y.t <= 60);
  return { f, tela: (v.caminhos.curriculo ?? []).some(y => ['serie', 'novela', 'filme'].includes(y.tipo)), ...(tp ? { tipo: tp } : {}), ...(c && em ? { emCena: { titulo: c.titulo, personagem: c.personagem ?? 'a personagem', onde: em.onde, longe: !!em.longe, meses: c.meses } } : {}),
    ...(u ? { ultima: { titulo: u.titulo, personagem: u.personagem, critica: u.critica, publico: u.publico, anos: Math.floor((v.t - u.t) / 12), tipo: u.tipo } } : {}), ...(x ? { recusado: { titulo: x.titulo, quem: x.quem, deu: x.deu } } : {}), obras: a.feitos.length, nome: nomePor(v, 'arte'), agente: !!agenteDe(v), desde: Math.floor((v.t - a.desde) / 12) };
}
/** Quem disputa os mesmos papéis: o rival da agenda (`arte42`), ou alguém da mesma idade. */
export function rival71(v: Vida): Gente70 {
  const g = gente70(rngDe(v.id, 'rival71'), paisDaVida(v), anoDe(v.t), idade(v), nomesDaVida71(v), g2(v)), r = v.c42?.art?.linguagem === 'cena' ? v.c42.art.rival : undefined;
  return r ? { ...g, nome: r.nome.split(' ')[0], sobrenome: r.nome.split(' ').slice(1).join(' ') } : g;
}
const TODOS = [...CASOS_A71, ...CASOS_M71, ...CASOS_PASSAGEM71];
const elencoDoCaso = (v: Vida, a: Ator71, k: CasoAbertoA71): Elenco70 => {
  const em = a.em[0], c = em && contratoDe(v, em), u = a.feitos[a.feitos.length - 1], rec = k.k !== undefined ? a.rec[k.k] : undefined, tp = grudou71(a);
  const E = elencoDe(v, a, em, c?.personagem ?? u?.personagem, c?.titulo ?? u?.titulo, k.q ? v.pessoas[k.q] : undefined, { r: rival71(v), ...(rec ? { k: { nome: rec.quem, sobrenome: '', genero: rec.g, idade: 30 } } : {}) });
  return { ...E, nomes: { ...E.nomes, ...(rec ? { rec: rec.titulo } : {}), ...(tp ? { tipo: rotuloDoTipo71(v, tp) } : {}) } };
};
function dizMuda(v: Vida, m: MudaA71, q?: string, r?: string): string {
  const o: string[] = [], s = (n: number, a: string, b: string) => (n > 0 ? a : b);
  if (m.d) o.push(m.d > 0 ? `recebe ${fmt(preco70(v, m.d))}` : `custa ${fmt(preco70(v, m.d))}`);
  if (m.laco && q) o.push(`o laço com ${q} ${s(m.laco, 'melhora', 'piora')}`);
  if (m.rival && r) o.push(`${r} ${s(m.rival, 'fica mais perto', 'fica mais longe')}`);
  if (m.nome) o.push(`seu nome ${s(m.nome, 'sobe', 'cai')}`);
  if (m.crit) o.push(`a próxima cena ${s(m.crit, 'ganha', 'perde')} força`); if (m.pub) o.push(`o público vem ${s(m.pub, 'mais', 'menos')}`);
  if (m.tipo) o.push(s(m.tipo, 'o tipo gruda mais', 'o tipo começa a desgrudar'));
  if (m.escola) o.push(`as notas ${s(m.escola, 'sobem', 'caem')}`); if (m.parar) o.push('você para de atuar por uns anos'); if (m.convite) o.push('chega um convite');
  if (m.feliz) o.push(`o ânimo ${s(m.feliz, 'sobe', 'cai')}`); if (m.estresse) o.push(`o estresse ${s(m.estresse, 'sobe', 'cai')}`);
  return o.join(', ') || 'nada muda';
}
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const efeito = (v: Vida, o: OpA71, q?: string, r?: string) => (o.chance === undefined ? `${cap(dizMuda(v, o.m, q, r))}.` : `${Math.round(o.chance * 100)}% de chance: ${dizMuda(v, o.m, q, r)}. Senão, ${dizMuda(v, o.m2 ?? {}, q, r)}.`);
export interface CasoVistoA71 { id: string; t: string; x: string; q?: Pessoa; feito?: string; ops: OpcaoVista71[] }
export function casosAtor71(v: Vida): CasoVistoA71[] {
  const a = v.ator71;
  if (!a?.casos.length) return [];
  const ctx = contexto(v, a);
  return a.casos.flatMap(k => {
    const c = TODOS.find(x => x.id === k.id), q = k.q ? v.pessoas[k.q] : undefined;
    if (!c || (k.q && !q?.vivo && !k.texto) || (!k.texto && precisa(c.id, ctx))) return [];
    const E = elencoDoCaso(v, a, k);
    return [{ id: k.id, t: dizer70(c.t, E), x: k.texto ? '' : dizer70(c.x(ctx, q), E), ...(q ? { q } : {}), ...(k.texto ? { feito: k.texto } : {}), ops: c.ops.map((o, op) => ({ op, r: dizer70(o.r, E), ef: efeito(v, o, q?.nome, E.gente.r?.nome) })) }];
  });
}
/** O caso falava de um trabalho que já acabou: some, em vez de perguntar sobre o que não existe mais. */
const precisa = (id: string, c: CA71): boolean => (['longe', 'nao_sai', 'exame_corpo', 'mala_teatro'].includes(id) && !c.emCena) || (/^m_(prova|relogio|dente|cresceu|chorar|aniversario|amigo_set)$/.test(id) && !c.emCena) || (id === 'grudou' && !c.tipo);

/* ------------------------------------------------------------------ o que se pode fazer */

const quemCuida71 = (v: Vida) => { const f = fatos71(v); return f.mae ?? f.pai ?? f.avos[0]; };
/** O que a criança ganha fica guardado em nome dela até os dezoito. */
function guardar71(v: Vida, a: Ator71, valor: number, titulo: string): void {
  if (valor <= 0) return;
  v.financas.conta -= valor; a.cofre = (a.cofre ?? 0) + valor;
  lancar(v, `Guardado até os 18 anos: ${titulo}`, 'despesa', -valor);
}
const pendente = (em: EmCena71) => em.cenas.find(c => c.op === undefined);
export function dispAtor71(v: Vida, op: OpAtor71): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const a = v.ator71;
  if (!a) return bloqueio('requisito', 'Primeiro, um papel.');
  switch (op.acao) {
    case 'preparar': {
      const em = a.em.find(x => x.cid === op.cid);
      if (!em) return bloqueio('impossivel', 'Esse trabalho já acabou.');
      if (em.prep) return bloqueio('requisito', 'Você já achou de onde vem esse papel.');
      const p = preparos71(v, em).find(x => x.p.id === op.id);
      return p ? podePagar70(v, p.custo) : bloqueio('impossivel', 'Isso não cabe neste papel.');
    }
    case 'cena': {
      const em = a.em.find(x => x.cid === op.cid), c = em && pendente(em), o = c && cena71(c.id)?.ops[op.op];
      if (!em || !c || !o || anoDe(v.t) < (o.de ?? 0)) return bloqueio('impossivel', 'Essa cena já foi.');
      return o.custo ? podePagar70(v, preco70(v, o.custo)) : PERMITIDO;
    }
    case 'caso': {
      const k = a.casos.find(x => x.id === op.id), c = casosAtor71(v).find(x => x.id === op.id), o = TODOS.find(x => x.id === op.id)?.ops[op.op];
      if (!k || !c || !o) return bloqueio('impossivel', 'Isso já passou.');
      if (k.texto) return bloqueio('requisito', 'Você já respondeu.');
      const custo = Math.max(0, -Math.min(o.m.d ?? 0, o.m2?.d ?? 0));
      return podePagar70(v, custo ? preco70(v, custo) : 0);
    }
    case 'assinar': return a.mirim?.assina && ASSINAR71[op.op] ? PERMITIDO : bloqueio('impossivel', 'Não há o que assinar.');
    case 'mirim': return a.mirim && a.mirim.op === undefined && MIRIM71.find(x => x.id === a.mirim!.id)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Esse teste já passou.');
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}

export function fazerAtor71(v: Vida, op: OpAtor71): string {
  const a = de(v), r = rngDe(v.id, 'ator71', v.t, op.acao, 'cid' in op ? op.cid : 'id' in op ? op.id : '', 'op' in op ? op.op : op.id, a.seq);
  switch (op.acao) {
    case 'preparar': {
      const em = a.em.find(x => x.cid === op.cid)!, x = preparos71(v, em).find(y => y.p.id === op.id)!, f = x.casa ? 1 : 0.6;
      em.prep = x.p.id; em.crit += x.p.crit * 0.36 * f; em.pub += x.p.pub * 0.36 * f;
      if (x.q) { em.prepQ = x.q.id; if (x.q.vivo) laco70(v, x.q.id, x.p.laco); }
      if (x.custo) gastar70(v, 'Preparação do papel', x.custo);
      if (x.p.peso) humor70(v, { estresse: x.p.peso });
      a.usou = [...(a.usou ?? []).filter(u => v.t - u.t < 96), { id: x.p.id, t: v.t }];
      em.prepT = dizer70(x.p.t, elencoDe(v, a, em, contratoDe(v, em)?.personagem, undefined, x.q));
      return em.prepT;
    }
    case 'cena': {
      const em = a.em.find(x => x.cid === op.cid)!, k = pendente(em)!, o = cena71(k.id)!.ops[op.op], ok = r.chance(chanceDaCena71(v, em, o)), d = colegaDe71(v, em.d), c = colegaDe71(v, em.c), gosta = d && o.g?.includes(d.jeito), nao = d && o.ng?.includes(d.jeito);
      k.op = op.op; k.ok = ok;
      em.crit += ok ? o.crit * 0.34 + (gosta ? 0.012 : 0) : -0.012; em.pub += ok ? o.pub * 0.3 : -0.008;
      if (d) d.laco = clamp(d.laco + (o.ld ?? 0) + (gosta ? 3 : 0) - (nao ? 5 : 0) + (ok ? 1 : -2));
      if (c) c.laco = clamp(c.laco + (o.lc ?? 0));
      if (o.custo) gastar70(v, 'O papel', preco70(v, o.custo));
      humor70(v, { ...(o.cansa ? { estresse: o.cansa } : {}), feliz: ok ? 1 : -1 });
      const texto = dizerCena71(v, em, ok ? o.t : o.f ?? o.t);
      sortearCena(v, em, r);
      return texto;
    }
    case 'caso': {
      const k = a.casos.find(x => x.id === op.id)!, c = TODOS.find(x => x.id === op.id)!, o = c.ops[op.op], E = elencoDoCaso(v, a, k), bem = o.chance === undefined || r.chance(o.chance), m = bem ? o.m : o.m2 ?? {};
      const texto = dizer70(bem ? o.t : o.t2 ?? o.t, E);
      if (m.d) gastar70(v, 'O ofício de atuar', m.d > 0 ? -preco70(v, m.d) : preco70(v, m.d));
      if (m.nome) somarAoNome(v, 'arte', m.nome);
      if (k.q) laco70(v, k.q, m.laco);
      if (m.escola && v.educacao.basica) v.educacao.basica.desempenho = clamp(v.educacao.basica.desempenho + m.escola);
      if (m.parar) a.parou = v.t;
      if (m.convite) { a.parou = undefined; novaProposta(v, { tipo: 'teatro', porte: 1, papel: 'coadjuvante', casa: r.pick(casasDoTipo(v, 'teatro')), titulo: tituloNovo(v, 'teatro', 'volta71'), convite: true }); }
      if (m.crit || m.pub) a.bonus = { crit: Math.min(0.06, (a.bonus?.crit ?? 0) + (m.crit ?? 0) * 0.4), pub: Math.min(0.06, (a.bonus?.pub ?? 0) + (m.pub ?? 0) * 0.4) };
      const tp = grudou71(a);
      if (m.tipo && tp) { if (m.tipo > 0) a.tipos.push({ tp, a: anoDe(v.t) }); else for (let n = 0; n < -m.tipo; n++) { const j = a.tipos.map(x => x.tp).lastIndexOf(tp); if (j >= 0) a.tipos.splice(j, 1); } }
      if (m.rival) a.rv = clamp((a.rv ?? 45) + m.rival);
      humor70(v, { ...(m.feliz ? { feliz: m.feliz } : {}), ...(m.estresse ? { estresse: m.estresse } : {}) });
      k.op = op.op; k.texto = texto;
      return texto;
    }
    case 'mirim': {
      const m = a.mirim!, x = MIRIM71.find(y => y.id === m.id)!, o = x.ops[op.op];
      m.op = op.op;
      const passou = o.chance > 0 && r.chance(clamp(o.chance + (habilidade(v, 'teatro') - 45) / 160, 0.05, 0.85));
      if (passou) {
        const q = quemCuida71(v);
        m.assina = true; if (q) m.quem = q.id;
        m.texto = `${o.t} O papel é seu, se ${q ? q.nome : 'quem cuida de você'} assinar.`;
      } else m.texto = o.f;
      return m.texto;
    }
    case 'assinar': {
      const m = a.mirim!, x = MIRIM71.find(y => y.id === m.id)!, o = ASSINAR71[op.op], q = m.quem ? v.pessoas[m.quem] : undefined, nome = q?.nome ?? 'Quem cuida de você', notas = v.educacao.basica?.desempenho ?? 55;
      m.assina = undefined;
      if (!o.base) { m.texto = 'Outra criança fez o papel. Você viu, e achou que ela piscava demais.'; return m.texto; }
      if (!r.chance(clamp(o.base + (o.escola ? (notas - 50) / 90 : ((q && v.vinculos[q.id]?.proximidade) ?? 60) / 250), 0.2, 0.95))) { m.texto = `${nome} leu tudo, até as letras pequenas, e disse: "Ano que vem". ${o.escola ? 'As notas estavam em cima da mesa.' : 'Mas pediu para ver a cena de novo.'}`; return m.texto; }
      const c = novaProposta(v, { tipo: x.tipo, porte: 1, papel: x.papel, casa: r.pick(casasDoTipo(v, x.tipo)), titulo: tituloNovo(v, x.tipo, m.id) });
      c.integral = false; c.tp71 = 'filho'; c.longe71 = undefined;
      for (const n of ['bruto', 'comissao', 'despesas'] as const) c[n] = Math.round(c[n] * 0.35 / 10) * 10;
      const antes = v.financas.conta;
      iniciarProducao(v, c);
      if (v.financas.conta > antes) guardar71(v, a, v.financas.conta - antes, c.titulo);
      m.texto = `${nome} assinou, com três condições: escola de manhã, sair às cinco e lição feita. ${c.meses ? `Você está em "${c.titulo}".` : 'Gravaram numa tarde.'}`;
      return m.texto;
    }
    default: return '';
  }
}
registrarExtra38(['ator71'], dispAtor71, fazerAtor71);

/* ------------------------------------------------------------------ assinar, estrear, recusar */

const antesComeco = GANCHOS_AV42.comeco, antesFim = GANCHOS_AV42.fim, antesCrit = GANCHOS_AV42.critica, antesPub = GANCHOS_AV42.publico;
export function entrarEmCena71(v: Vida, c: ContratoAV): void {
  if (!DRAMA.has(c.tipo) || v.ator71?.em.some(e => e.cid === c.id)) return;
  const a = de(v), r = rngDe(v.id, 'emcena71', c.id), tp = tipoDoContrato71(v, c);
  c.tp71 = tp;
  const d = colega(v, a, 'd', r, !!c.convite), em: EmCena71 = { cid: c.id, tp, d: d.id, c: '', onde: c.tipo === 'teatro' ? 'palco' : c.tipo === 'filme' || c.tipo === 'curta' ? 'set' : 'estudio', nc: c.tipo === 'curta' || /elenco|figura/.test(c.papel) ? 1 : c.tipo === 'novela' || /protagonista/.test(c.papel) ? 3 : 2, cenas: [], crit: a.bonus?.crit ?? 0, pub: a.bonus?.pub ?? 0 };
  em.c = colega(v, a, 'c', r, false).id;
  a.bonus = undefined;
  if (c.longe71) em.longe = true;
  // O papel de sempre: o público reconhece, a crítica boceja.
  if (a.tipos.slice(-3).filter(x => x.tp === tp).length >= 2) { em.crit -= 0.045; em.pub += 0.04; }
  a.em.push(em);
  sortearCena(v, em, r);
}
function sairDeCena71(v: Vida, id: string): void {
  const a = v.ator71, em = a?.em.find(e => e.cid === id), c = em && contratoDe(v, em);
  if (!a || !em || !c) return;
  a.em = a.em.filter(e => e !== em);
  const d = a.gente.find(x => x.id === em.d), p = a.gente.find(x => x.id === em.c), cv = (v.caminhos.curriculo ?? []).find(x => x.producaoId === id);
  if (cv && idade(v) < 16) guardar71(v, a, Math.min(v.financas.conta, liquidoDe(c)), c.titulo);
  if (!cv) { if (d) d.laco = clamp(d.laco - 25); return; }
  const r = rngDe(v.id, 'estreia71', id), E = elencoDe(v, a, em, c.personagem, c.titulo, em.prepQ ? v.pessoas[em.prepQ] : undefined), publico = cv.publico ?? cv.repercussao, boa = em.cenas.find(x => x.ok && (cena71(x.id)?.ops[x.op ?? 0]?.crit ?? 0) >= 0.1);
  const cE = { prep: !!em.prep, cena: !!boa, tp: em.tp, onde: em.onde, prot: /protagonista/.test(c.papel), gruda: grudou71(a) === em.tp }, usa = (banco: readonly Voz71[], n: number, pool: string) => { const l = banco.filter(x => x.n === n); return (sortear71(v, pool, l, cE, r) ?? r.pick(l.filter(x => !x.quando || x.quando(cE)))).x; };
  const e: Estreia71 = { t: v.t, titulo: c.titulo, personagem: c.personagem ?? '', tp: em.tp, tipo: c.tipo, critica: cv.repercussao, publico, ...(em.pr ? { pr: em.pr } : {}), dc: dizer70(usa(CRITICA71, cv.repercussao, 'critica'), E), dp: dizer70(usa(PUBLICO71, publico, 'publico'), E), d: em.d, c: em.c };
  a.feitos = [...a.feitos, e].slice(-60);
  a.tipos = [...a.tipos, { tp: em.tp, a: anoDe(v.t) }].slice(-12);
  if (d) { d.n++; d.u = v.t; d.laco = clamp(d.laco + (cv.repercussao >= 2 ? 6 : cv.repercussao === 0 ? -3 : 1)); }
  if (p) { p.n++; p.u = v.t; p.laco = clamp(p.laco + 2); }
}
GANCHOS_AV42.comeco = (v, c) => { antesComeco?.(v, c); entrarEmCena71(v, c); };
GANCHOS_AV42.entrega = (v, id) => { const em = v.ator71?.em.find(e => e.cid === id); return em && entrega71(v, em).n; };
GANCHOS_AV42.premio = (v, id, p, rep) => { const em = v.ator71?.em.find(e => e.cid === id); if (!em) return; em.pr = porQueDoPremio71(v, em, p, rep); if (p) humor70(v, { feliz: p.venceu ? 6 : 3 }); };
GANCHOS_AV42.fim = (v, id) => { sairDeCena71(v, id); antesFim?.(v, id); };
const soma = (v: Vida, id: string, k: 'crit' | 'pub') => v.ator71?.em.find(e => e.cid === id)?.[k] ?? 0;
GANCHOS_AV42.critica = (v, id) => clamp((antesCrit?.(v, id) ?? 0) + soma(v, id, 'crit'), -0.12, 0.22);
GANCHOS_AV42.publico = (v, id) => clamp((antesPub?.(v, id) ?? 0) + soma(v, id, 'pub'), -0.1, 0.18);
/** A proposta nasce com o tipo de papel e, às vezes, longe de casa. */
GANCHOS_AV42.ficha = (v, c) => {
  if (!DRAMA.has(c.tipo)) return;
  c.tp71 = tipoDoContrato71(v, c);
  if (idade(v) >= 18 && c.porte >= 1 && c.tipo !== 'novela' && c.tipo !== 'curta' && c.meses >= 3 && rngDe(v.id, 'longe71', c.id).chance(c.tipo === 'filme' ? 0.45 : 0.25)) c.longe71 = true;
};
/** O papel que você não quis vai para alguém, e um ano depois se sabe no que deu. */
GANCHOS_AV42.recusa = (v, c) => {
  if (!DRAMA.has(c.tipo)) return;
  const a = de(v), r = rngDe(v.id, 'recusa71', c.id), x = r.chance(0.4) ? rival71(v) : gente70(r, paisDaVida(v), anoDe(v.t), idade(v), nomesDaVida71(v), g2(v));
  a.rec = [...a.rec, { titulo: c.titulo, quem: x.nome, g: x.genero === 'feminino' ? 'feminino' as const : 'masculino' as const, t: v.t, deu: r.chance(0.25 + c.porte * 0.13) }].slice(-14);
};

/* ------------------------------------------------------------------ o ano */

ESPERAS58.push(v => { const a = v.ator71, em = a?.em.find(e => pendente(e) && !e.prep) ?? a?.em.find(e => pendente(e)), c = em && contratoDe(v, em); return c && viveDaCena71(v) && c.tFim !== undefined && c.tFim <= v.t + 12 ? { id: `ator71:${c.id}`, titulo: `Há uma cena sua por fazer em "${c.titulo}"`, onde: 'Carreira › Trabalho' } : undefined; });

registrarGanchoAntesDoAno43(v => {
  const i = idade(v), a0 = v.ator71, atua = viveDaCena71(v) || emProducao(v).some(c => DRAMA.has(c.tipo));
  if (v.morte || (!a0 && !atua && !(i >= 7 && i <= 13 && v.caminhos.frentes.teatro))) return;
  const a = de(v), r = rngDe(v.id, 'ano71ator', v.t);
  // Quem já estava em cena quando a 71 chegou entra na história por aqui.
  for (const c of emProducao(v)) entrarEmCena71(v, c);
  a.em = a.em.filter(e => contratoDe(v, e)?.status === 'em_producao');
  a.casos = []; a.mirim = undefined;
  if (i >= 18 && a.cofre) { v.financas.conta += a.cofre; lancar(v, 'O dinheiro guardado de quando você era criança', 'renda', a.cofre); escrever(v, { texto: `A caderneta com o seu nome abriu: ${fmt(a.cofre)} dos trabalhos de criança.`, relevancia: 'biografia', tema: 'dinheiro', tom: 'bom' }); a.cofre = undefined; }
  if (v.justica?.prisao) return;
  for (const e of a.em) if (e.longe) { for (const m of fatos71(v).r.mora) laco70(v, m.p.id, -2); humor70(v, { estresse: 2 }); }
  if (i >= 7 && i <= 13 && v.caminhos.frentes.teatro && !a.em.length && a.parou === undefined && r.chance(0.6)) {
    const m = sortear71(v, 'mirim', MIRIM71.filter(x => (x.tipo !== 'novela' || haNovela(v)) && (x.tipo !== 'serie' || haTV(v)) && (x.tipo !== 'publicidade' || anoDe(v.t) >= 1950) && anoDe(v.t) >= (x.de ?? 0)), {}, r);
    if (m) a.mirim = { id: m.id, a: anoDe(v.t) };
  }
  // Quem atuou criança, aos 16: a porta se abre de novo, ou se fecha sem barulho.
  const passagem = i >= 16 && i <= 20 && !viveDaCena71(v) && !a.em.length && a.feitos.some(x => anoDe(x.t) - anoDe(v.eu.tNasc) < 16);
  if (passagem) {
    const c = sortear71(v, 'casoator', CASOS_PASSAGEM71.map(x => ({ ...x, regra: { unica: true as const } })), contexto(v, a), r);
    if (c) a.casos.push({ id: c.id });
    return;
  }
  if (i < 16 ? !a.em.length && (a.parou !== undefined || !a.feitos.length || i > 14) : !viveDaCena71(v) && !a.em.length) return;
  const f = fatos71(v), ctx = contexto(v, a, f), vistos = new Set<string>();
  for (let n = 0; n < (a.em.length ? 2 : r.chance(0.75) ? 1 : 0); n++) {
    const c = sortear71(v, 'casoator', (i < 16 ? CASOS_M71 : CASOS_A71).filter(x => !vistos.has(x.id)).map(x => ({ ...x, quando: (y: CA71) => (!x.quando || x.quando(y)) && (!x.q || !!x.q(y)), regra: x.unica ? { unica: true } : { espera: x.espera ?? 7 } })), ctx, r);
    if (!c) break;
    vistos.add(c.id);
    const k: CasoAbertoA71 = { id: c.id }, q = c.q?.(ctx);
    if (q) k.q = q.id;
    if (/^recusou/.test(c.id)) { k.k = a.rec.findIndex(y => !y.dito && v.t - y.t >= 12 && v.t - y.t <= 60); if (a.rec[k.k]) a.rec[k.k].dito = true; }
    a.casos.push(k);
  }
});
