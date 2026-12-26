/**
 * VIDA 71 · O TRABALHO QUE DURA: a carteira de quem vende imóvel ou viaja vendendo, o projeto do escritório, o dinheiro dos
 * outros no banco e na tesouraria, a fiscalização, o processo e a linha de pesquisa. Um motor só, um pacote de histórias por
 * ofício (`dados/escritorio71/`).
 *
 * Um trabalho por vez: chega (dois à escolha), tem de duas a quatro decisões com meses entre uma e outra, e um fim que paga ou
 * cobra. As decisões mexem no que o jogo já lê: a freguesia (quem vive dela), a avaliação e o clima (quem tem chefia), o
 * extrato. Entre um e outro, de três em três anos, a mesa: a rodada curta do ofício (qual casa para quem, quem fiscalizar).
 * Quem ficou de um trabalho antigo volta. O save guarda ids, nomes e números; o texto sai daqui.
 */
import type { Genero, Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { anoDe } from '../tempo';
import { comPreposicao, dinheiro as fmt } from '../texto';
import { escrever, idade, idadePessoa, moraCom, vinculosVivos } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { paisDaVida } from '../mundo/vida';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { linhaDePesquisa, registrarProducao, vidaAcademica } from '../sistemas/academia';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { marcarVisto53, sortear53 } from '../v53/vistos53';
import { gastar70, humor70, laco70, podePagar70, redondo70, viva70 } from '../v70/efeitos70';
import { dizer70, gente70, type Gente70 } from '../v70/dados/molde70';
import { retrato71 } from './retrato71';
import { PACOTES71 } from './dados/escritorio71/pacotes';
import type { Arco71, Ef71, Op71, Pacote71, Passo71, Quando71, Ronda71 } from './dados/escritorio71/tipos';

export interface Trab71 { id: string; /** Quando a pessoa decidiu alguma coisa pela última vez. */ td?: number; /** O passo de agora. */ k: number; /** Quanto o trabalho andou. */ f: number; m: string[]; g: Record<string, Gente70>; /** Quem é da sua vida, quando a história é com ela. */ x?: string; /** De que trabalho antigo a pessoa voltou. */ de?: string; t: number }
export interface Escritorio71 {
  pk: string; /** O pacote e a entrada no emprego: outro emprego, outro trabalho. */ ch: string;
  n: number; rumo?: string; tRumo?: number; /** Quando a próxima decisão chega. */ prox: number;
  trab?: Trab71; /** Quem ficou dos trabalhos fechados. */ gente: { g: Gente70; id: string; t: number; ok: boolean; voltou?: boolean }[];
  livro: { id: string; t: number; /** O fim (o número dele na história); −1: ficou no caminho. */ fim: number; g: Record<string, Gente70>; m: string[]; p?: number }[];
  /** A última resposta, e a última mesa. */
  ult?: string; ron?: { t: number; n: number; resp?: number[] };
}
export type OpEscritorio71 = { o: 'escritorio71' } & ({ acao: 'pegar'; id: string } | { acao: 'passo'; op: number } | { acao: 'mesa'; resp: number[] } | { acao: 'rumo'; id: string });

const ESPERA = 6, MESA = 36, LIVRO = 14, GENTE = 6;
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

/* ------------------------------------------------------------------ de quem é */

export const pacote71 = (id: string): Pacote71 | undefined => PACOTES71.find(p => p.id === id);
export function pacoteDe71(v: Vida): Pacote71 | undefined {
  const e = v.trabalho.atual;
  return !e || e.posAposentadoria || e.formacaoAte || v.justica?.prisao ? undefined : PACOTES71.find(p => p.ocupacoes.includes(e.ocupacaoId));
}
const chave71 = (v: Vida, p: Pacote71) => `${p.id}:${v.trabalho.atual!.tInicio}`;
/** O estado de agora. Quem acabou de chegar (ou trocou de emprego no mesmo ofício) começa outro trabalho e leva o rumo e as pessoas. */
export function estado71(v: Vida): Escritorio71 | undefined {
  const p = pacoteDe71(v), s = v.escritorio71; if (!p) return undefined;
  const ch = chave71(v, p);
  if (s?.ch === ch) return s;
  const mesmo = s?.pk === p.id;
  return { pk: p.id, ch, n: mesmo ? s.n : 0, prox: v.trabalho.atual!.tInicio, gente: mesmo ? s.gente : [], livro: mesmo ? s.livro : [], ...(mesmo && s.rumo ? { rumo: s.rumo, tRumo: s.tRumo } : {}) };
}
export function quando71(v: Vida, s: Escritorio71): Quando71 {
  const e = v.trabalho.atual!;
  return { r: retrato71(v), ano: anoDe(v.t), nivel: ocupacaoOuNula(e.ocupacaoId)?.nivel ?? 1, rumo: s.rumo, oc: e.ocupacaoId, anos: Math.floor((v.t - e.tInicio) / 12) };
}

/* ------------------------------------------------------------------ a gente */

const deMembro = (nome: string, genero: Genero, id: number): Gente70 => { const [n, ...s] = nome.split(' '); return { nome: n, sobrenome: s.join(' '), genero, idade: id }; };
/** Dois com o mesmo nome na mesma cena: o segundo vai com o sobrenome ("Camila Rocha"), senão ninguém sabe quem é quem. */
function semXara71(g: Gente70, usados: Set<string>): Gente70 {
  const fim = g.sobrenome.split(' ').pop();
  const x = usados.has(g.nome) && fim ? { ...g, nome: `${g.nome} ${fim}`, sobrenome: '' } : g;
  usados.add(x.nome); return x;
}
/** Os colegas são os da mesa do ofício, quando ela existe; senão, os mesmos sempre para o mesmo emprego. */
function colegas71(v: Vida, ch: string, usados: Set<string>): Record<string, Gente70> {
  const o0 = v.vp44?.ofi, o = o0?.chave.startsWith(`ofi_${v.trabalho.atual?.tInicio}_`) ? o0 : undefined, out: Record<string, Gente70> = {}, r = rngDe(v.id, 'colegas71', ch);
  const papeis = [['c', 'chefe', 50], ['p', 'parceiro', 38], ['r', 'rival', 36], ['n', 'novato', 21]] as const;
  // Primeiro quem já existe; depois quem falta, com nome que ninguém ali tem.
  for (const [k, papel, i] of papeis) {
    const m = o?.colegas.find(x => x.papel === papel && x.saiu === undefined);
    if (m) out[k] = semXara71(deMembro(m.nome, m.genero, i), usados);
  }
  for (const [k, , i] of papeis) out[k] ??= gente70(r, paisDaVida(v), anoDe(v.t), i, usados);
  return out;
}
function daVida71(v: Vida, q: NonNullable<Arco71['vida']>, r: Rng): Pessoa | undefined {
  const casa = new Set(moraCom(v).map(p => p.id));
  const l = q === 'casa' ? moraCom(v).filter(p => !p.especie && idadePessoa(v, p) >= 18)
    : vinculosVivos(v).filter(x => !x.p.especie && !casa.has(x.p.id) && idadePessoa(v, x.p) >= 22 && x.vin.proximidade >= 35 && (q === 'amigo' ? !x.vin.parentesco && ['amigo', 'amigo_proximo'].includes(x.vin.estagio ?? '') : ['irmao', 'meio_irmao', 'tio', 'primo', 'pai', 'mae', 'filho', 'sobrinho', 'cunhado'].includes(x.vin.parentesco ?? ''))).map(x => x.p);
  return l.length ? l[r.int(0, l.length - 1)] : undefined;
}
const dePessoa = (v: Vida, p: Pessoa): Gente70 => ({ nome: p.nome, sobrenome: p.sobrenome ?? '', genero: p.genero, idade: idadePessoa(v, p) });

/* ------------------------------------------------------------------ o texto */

type Cena71 = Pick<Trab71, 'g' | 'm' | 'de'>;
export function texto71(v: Vida, s: Escritorio71, c: Cena71, x: string): string {
  const antes = pacote71(s.pk)?.arcos.find(a => a.id === c.de)?.curto ?? 'um trabalho antigo';
  const marcado = x.replace(/\[(\w+)\?([^|\]]*)\|([^\]]*)\]/g, (_, m: string, sim: string, nao: string) => (c.m.includes(m) ? sim : nao));
  const pago = marcado.replace(/\{\$([\d.]+)\}/g, (_, n: string) => fmt(redondo70((v.trabalho.atual?.salario ?? 0) * +n))).replace(/\bde \{antes\}/g, comPreposicao('de', antes));
  return dizer70(pago, { gente: c.g, nomes: { antes }, ano: anoDe(v.t) }).replace(/\s{2,}/g, ' ').trim();
}
/** O que a escolha aplica, em palavras (o mesmo efeito de `aplicar`). */
function efeito71(v: Vida, p: Pacote71, e: Ef71 | undefined, nomeX?: string): string[] {
  const out: string[] = []; if (!e) return out;
  if (e.p) out.push(e.p > 0 ? `entram ${fmt(pago71(v, e.p))}` : `custa ${fmt(pago71(v, e.p))}`);
  if (e.b) out.push(e.b > 0 ? p.nome[0] : p.nome[1]);
  if (e.c && v.trabalho.atual?.clientela === undefined) out.push(e.c > 0 ? 'o clima no trabalho melhora' : 'o clima no trabalho piora');
  if (e.x && nomeX) out.push(`o laço com ${nomeX} ${e.x > 0 ? 'melhora' : 'piora'}`);
  if (e.e) out.push(`o estresse ${e.e > 0 ? 'sobe' : 'cai'} ${Math.abs(e.e)}`);
  if (e.f) out.push(`o ânimo ${e.f > 0 ? 'sobe' : 'cai'} ${Math.abs(e.f)}`);
  return out;
}
const pago71 = (v: Vida, n: number) => redondo70(Math.abs((v.trabalho.atual?.salario ?? 0) * n));
export function rotulo71(v: Vida, p: Pacote71, o: Op71, nomeX?: string): string {
  const a = p.anda, [, f, ch, , , ef] = o, mais = f >= 2 ? a.muito : f > 0 ? a.mais : f < 0 ? a.menos : a.igual;
  const base = ch >= 1 ? mais : `${ch >= 0.7 ? 'costuma dar certo' : ch >= 0.45 ? 'pode dar certo ou não' : 'é difícil dar certo'}: ${mais}; se falhar, ${a.menos}`;
  return `${cap([base, ...efeito71(v, p, ef, nomeX)].join('; '))}.`;
}
function aplicar71(v: Vida, e: Ef71 | undefined, rotulo: string, x?: string): number {
  if (!e) return 0;
  const j = v.trabalho.atual; let entrou = 0;
  if (e.p) { entrou = Math.sign(e.p) * pago71(v, e.p); gastar70(v, rotulo, -entrou); }
  if (j && e.b) { if (j.clientela !== undefined) j.clientela = Math.round(clamp(j.clientela + e.b)); else j.desempenho = Math.round(clamp(j.desempenho + e.b)); }
  if (j && e.c && j.clientela === undefined) j.clima = Math.round(clamp((j.clima ?? 50) + e.c));
  humor70(v, { feliz: e.f, estresse: e.e }); laco70(v, x, e.x);
  return entrou;
}

/* ------------------------------------------------------------------ o que chega */

const cabe = (q: Quando71, s: Escritorio71, a: Arco71, v: Vida, r: Rng): boolean =>
  (!a.rumo || a.rumo === s.rumo) && (!a.quando || a.quando(q)) && (!a.volta || !!quemVolta(s, a, v)) && (!a.vida || !!daVida71(v, a.vida, r)) && !s.livro.slice(-LIVRO).some(l => l.id === a.id);
const quemVolta = (s: Escritorio71, a: Arco71, v: Vida) => s.gente.find(g => !g.voltou && g.ok === (a.volta === 'bem') && v.t - g.t >= 24);
/** Dois trabalhos à escolha. A mesma vida, no mesmo ponto, vê os mesmos dois. */
export function ofertas71(v: Vida): { a: Arco71; c: Cena71; x?: string }[] {
  const s = estado71(v), p = s && pacote71(s.pk); if (!s || !p || s.trab || v.t < s.prox) return [];
  const q = quando71(v, s), out: Arco71[] = [];
  for (let k = 0; k < 2; k++) {
    const r = rngDe(v.id, 'escritorio71', s.ch, s.n, k);
    const a = sortear53(v, `71esc_${p.id}`, p.arcos.filter(x => !out.includes(x) && cabe(q, s, x, v, rngDe(v.id, 'quem71', x.id))), x => x.id, r, q.ano, { peso: x => (x.peso ?? 1) * (x.rumo ? 3 : x.volta || x.vida ? 2 : 1), marcar: false });
    if (a) out.push(a);
  }
  return out.map(a => { const [c, x] = elenco71(v, s, a); return { a, c, x }; });
}
function elenco71(v: Vida, s: Escritorio71, a: Arco71): [Cena71, string | undefined] {
  const usados = new Set([v.eu.nome]), r = rngDe(v.id, 'gente71', s.ch, a.id, s.n), volta = a.volta && quemVolta(s, a, v), x = a.vida && daVida71(v, a.vida, rngDe(v.id, 'quem71', a.id));
  // Quem é da história entra primeiro: é o colega de mesmo nome que ganha o sobrenome.
  if (volta) usados.add(volta.g.nome); if (x) usados.add(x.nome);
  const g = colegas71(v, s.ch, usados);
  if (volta) { g.a = { ...volta.g, idade: volta.g.idade + Math.floor((v.t - volta.t) / 12) }; }
  if (x) g.x = dePessoa(v, x);
  g.a ??= gente70(r, paisDaVida(v), anoDe(v.t), a.idades?.[0] ?? r.int(32, 64), usados);
  g.b = gente70(r, paisDaVida(v), anoDe(v.t), a.idades?.[1] ?? r.int(28, 60), usados);
  return [{ g, m: [], ...(volta ? { de: volta.id } : {}) }, x?.id];
}
/** O trabalho de agora, com o passo que espera (ou nada, se ainda não é hora). */
export function agora71(v: Vida): { s: Escritorio71; p: Pacote71; t?: Trab71; a?: Arco71; passo?: Passo71 } | undefined {
  const s = estado71(v), p = s && pacote71(s.pk); if (!s || !p) return undefined;
  const t = s.trab, a = t && p.arcos.find(x => x.id === t.id);
  return { s, p, ...(a ? { t, a, ...(v.t >= s.prox ? { passo: a.passos[t.k] } : {}) } : {}) };
}
export const nivelTrab71 = (p: Pacote71, a: Arco71, t: Trab71): { n: number; diz: string } => {
  const alto = Math.max(2, ...a.fins.map(f => (typeof f[0] === 'number' ? f[0] : 0))), n = t.f >= alto ? 3 : t.f >= alto / 2 ? 2 : t.f > 0 ? 1 : 0;
  return { n, diz: p.anda.niveis[n] };
};

/* ------------------------------------------------------------------ a mesa */

export const mesaAberta71 = (v: Vida): boolean => { const s = estado71(v); return !!s && v.t - v.trabalho.atual!.tInicio >= 12 && (!s.ron || (s.ron.resp ? v.t - s.ron.t >= MESA : true)) && !!mesa71(v, s); };
export function mesa71(v: Vida, s: Escritorio71, n = proximaMesa(s)): Ronda71 | undefined {
  const p = pacote71(s.pk); if (!p) return undefined;
  const usados = new Set([v.eu.nome]), col = colegas71(v, s.ch, usados), r = rngDe(v.id, 'mesa71', s.pk, n), rg = rngDe(v.id, 'mesagente71', s.pk, n), feitos: Record<string, Gente70> = { ...col };
  const quem = (k: string, i?: number) => (feitos[k] ??= gente70(rg, paisDaVida(v), anoDe(v.t), i ?? rg.int(25, 65), usados)).nome;
  const x = p.ronda(r, quem, quando71(v, s), n, rngDe(v.id, 'cartas71', s.pk)); if (!x) return undefined;
  const d = (t: string) => { for (const m of t.matchAll(/\{(\w)[:+}]/g)) quem(m[1]); return texto71(v, s, { g: feitos, m: [] }, t); };
  return { ...x, t: d(x.t), x: d(x.x), mesa: x.mesa?.map(d), cartas: x.cartas.map(c => ({ t: d(c.t), x: d(c.x), ops: c.ops.map(o => ({ ...o, r: d(o.r), deu: d(o.deu) })) })) };
}
const proximaMesa = (s: Escritorio71) => (s.ron ? (s.ron.resp ? s.ron.n + 1 : s.ron.n) : 0);
export function valeMesa71(m: Ronda71, resp: number[]): string | undefined {
  if (resp.length !== m.cartas.length || resp.some((o, k) => !m.cartas[k].ops[o])) return 'Falta decidir alguma coisa.';
  const gasto = resp.reduce((n, o, k) => n + m.cartas[k].ops[o].custo, 0);
  if (m.lim !== undefined && gasto > m.lim) return `Não cabe: ${m.lim === 1 ? `só há 1 ${m.un?.[0] ?? ''}` : `há ${m.lim} ${m.un?.[1] ?? ''}`}.`.replace(' .', '.');
  if (m.unico && new Set(resp).size !== resp.length) return 'Cada um serve a um lugar só.';
  return undefined;
}
const soma71 = (m: Ronda71, resp: number[]) => resp.reduce((n, o, k) => n + m.cartas[k].ops[o].vale, 0);
/** O melhor que esta mesa permitia (três ou quatro cartas: conta-se tudo). */
export function melhor71(m: Ronda71): { nota: number; resp: number[] } {
  let nota = -1, resp: number[] = [];
  const vai = (r: number[]) => { if (r.length === m.cartas.length) { if (!valeMesa71(m, r)) { const n = soma71(m, r); if (n > nota) { nota = n; resp = r; } } } else m.cartas[r.length].ops.forEach((_, o) => vai([...r, o])); };
  vai([]); return { nota, resp };
}
/** 0..1: quanto da mesa saiu bem, perto do melhor possível. */
export const nota71 = (m: Ronda71, resp: number[]): number => { const b = melhor71(m).nota; return b > 0 ? soma71(m, resp) / b : 1; };

/* ------------------------------------------------------------------ agir */

const NAO = bloqueio('impossivel', 'Isso já se resolveu.');
export function dispEscritorio71(v: Vida, op: OpEscritorio71): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const x = agora71(v); if (!x) return bloqueio('incompativel', 'Esse trabalho não é o seu.');
  const { s, p } = x;
  if (op.acao === 'rumo') {
    if (!p.rumos.some(r => r.id === op.id)) return NAO;
    if (s.rumo === op.id) return bloqueio('incompativel', 'Você já está nesse caminho.');
    return podeRumo71(v) ? PERMITIDO : bloqueio('incompativel', s.rumo ? 'Mudar de caminho pede cinco anos no de agora.' : 'O caminho se escolhe depois de um ano no ofício.');
  }
  if (op.acao === 'mesa') { const m = mesaAberta71(v) ? mesa71(v, s) : undefined; if (!m) return NAO; const e = valeMesa71(m, op.resp); return e ? bloqueio('incompativel', e) : PERMITIDO; }
  if (op.acao === 'pegar') return ofertas71(v).some(o => o.a.id === op.id) ? PERMITIDO : NAO;
  const o = x.passo?.ops[op.op]; if (!o) return NAO;
  const custo = Math.min(0, o[5]?.p ?? 0);
  return custo ? podePagar70(v, pago71(v, custo)) : PERMITIDO;
}
export const podeRumo71 = (v: Vida): boolean => { const s = estado71(v); return !!s && (s.rumo ? v.t - (s.tRumo ?? 0) >= 60 : v.t - v.trabalho.atual!.tInicio >= 12) && quando71(v, s).nivel >= 2; };

/** Fecha o trabalho: o primeiro fim que serve, a paga uma vez só, e quem fica na lembrança. */
function fechar71(v: Vida, s: Escritorio71, a: Arco71): string {
  const t = s.trab!, achou = a.fins.findIndex(([q]) => (typeof q === 'number' ? t.f >= q : t.m.includes(q))), k = achou < 0 ? a.fins.length - 1 : achou;
  const [, texto, ef] = a.fins[k], nome = texto71(v, s, t, a.nome), entrou = aplicar71(v, ef, nome, viva70(v, t.x)?.id), fala = texto71(v, s, t, texto), ok = (ef.b ?? 0) > 0;
  if (ok && (ef.b ?? 0) >= 6 && v.trabalho.atual?.clientela === undefined) v.trabalho.atual!.feitos = (v.trabalho.atual!.feitos ?? 0) + 1;
  s.livro = [...s.livro, { id: a.id, t: v.t, fim: k, g: { a: t.g.a, b: t.g.b, ...(t.x ? { x: t.g.x } : {}), ...coleg(a, t) }, m: t.m, ...(entrou ? { p: entrou } : {}) }].slice(-LIVRO);
  // A pesquisa que deu certo entra na produção acadêmica de sempre (a mesma lista, os mesmos contadores).
  if (s.pk === 'pesquisa' && (ef.b ?? 0) >= 6) { registrarProducao(v, { tipo: 'artigo', titulo: nome, detalhe: linhaDePesquisa(v), impacto: (ef.b ?? 0) >= 10 ? 3 : 2 }); vidaAcademica(v).publicacoes += 1; }
  if (!t.x) { const g = s.gente.find(y => y.g.nome === t.g.a.nome && y.g.sobrenome === t.g.a.sobrenome); if (g) g.voltou = true; else s.gente = [...s.gente, { g: t.g.a, id: a.id, t: v.t, ok }].slice(-GENTE); }
  s.trab = undefined; s.prox = v.t + ESPERA;
  escrever(v, { texto: `${nome}: ${fala}`, relevancia: (ef.b ?? 0) >= 6 || (ef.p ?? 0) >= 2 ? 'biografia' : 'cotidiano', tema: 'trabalho', tom: ok ? 'bom' : 'ruim', chave: `esc71_${s.ch}_${s.n}` });
  return fala + (entrou > 0 ? ` Entraram ${fmt(entrou)}.` : entrou < 0 ? ` Custou ${fmt(-entrou)}.` : '');
}
/** Só os colegas que o fim cita entram no livro (o save fica pequeno). */
const coleg = (a: Arco71, t: Trab71) => Object.fromEntries((['c', 'p', 'r', 'n'] as const).filter(k => [a.nome, ...a.fins.map(f => f[1])].some(x => new RegExp(`\\{${k}[}:+]`).test(x))).map(k => [k, t.g[k]]));
export function fimDoLivro71(v: Vida, s: Escritorio71, l: Escritorio71['livro'][number]): { nome: string; texto: string } | undefined {
  const a = pacote71(s.pk)?.arcos.find(x => x.id === l.id); if (!a) return undefined;
  return { nome: texto71(v, s, l, a.nome), texto: l.fim < 0 ? 'Ficou no caminho.' : texto71(v, s, l, a.fins[l.fim]?.[1] ?? '') };
}
/** Um passo. `sozinho`: o ano passou sem decisão; o trabalho anda um pouco e ninguém é punido. */
function passar71(v: Vida, s: Escritorio71, a: Arco71, op: number, sozinho = false): string {
  const t = s.trab!, passo = a.passos[t.k], o = passo.ops[op]; let fala = '';
  if (sozinho) { t.f += 1; fala = `Ninguém esperou por você em "${texto71(v, s, t, passo.t)}": o trabalho seguiu com o que havia.`; }
  else {
    t.td = v.t;
    const deu = o[2] >= 1 || rngDe(v.id, 'passo71', s.ch, s.n, t.k, op).chance(o[2]);
    t.f = Math.max(0, t.f + (deu ? o[1] : -1));
    aplicar71(v, o[5], texto71(v, s, t, a.nome), viva70(v, t.x)?.id);
    fala = texto71(v, s, t, deu ? o[3] : o[4] ?? o[3]);
    if (deu && o[6]) t.m = [...t.m, o[6]];
  }
  t.k += 1; s.prox = v.t + ESPERA; s.ult = fala;
  if (t.k >= a.passos.length) s.ult = `${fala} ${fechar71(v, s, a)}`;
  return s.ult;
}
export function fazerEscritorio71(v: Vida, op: OpEscritorio71): string {
  const p = pacoteDe71(v)!, s = (v.escritorio71 = estado71(v)!);
  if (op.acao === 'rumo') { s.rumo = op.id; s.tRumo = v.t; return `Daqui em diante: ${p.rumos.find(r => r.id === op.id)!.nome.toLowerCase()}.`; }
  if (op.acao === 'mesa') {
    const n = proximaMesa(s), m = mesa71(v, s, n)!, x = nota71(m, op.resp); s.ron = { t: v.t, n, resp: op.resp };
    aplicar71(v, { b: x >= 0.99 ? 4 : x >= 0.6 ? 2 : x >= 0.3 ? 0 : -2, f: x >= 0.99 ? 2 : 0 }, '');
    return op.resp.map((o, k) => `${m.cartas[k].t}: ${m.cartas[k].ops[o].deu}`).join(' ');
  }
  if (op.acao === 'pegar') {
    const o = ofertas71(v).find(x => x.a.id === op.id)!; marcarVisto53(v, `71esc_${p.id}`, o.a.id, anoDe(v.t));
    s.n += 1; s.trab = { id: o.a.id, k: 0, f: 0, m: [], g: o.c.g, t: v.t, ...(o.x ? { x: o.x } : {}), ...(o.c.de ? { de: o.c.de } : {}) }; s.ult = undefined; s.prox = v.t;
    return `${texto71(v, s, s.trab, o.a.nome)}: agora é com você.`;
  }
  return passar71(v, s, p.arcos.find(a => a.id === s.trab!.id)!, op.op);
}
registrarExtra38(['escritorio71'], dispEscritorio71 as never, fazerEscritorio71 as never);

/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => {
  const s = v.escritorio71; if (!s) return;
  const p = pacoteDe71(v), t = s.trab;
  const largar = (porque: string) => { if (t) { const a = pacote71(s.pk)?.arcos.find(y => y.id === t.id), nome = a && texto71(v, s, t, a.nome); s.livro = [...s.livro, { id: t.id, t: v.t, fim: -1, g: { a: t.g.a, ...(a ? coleg(a, t) : {}), ...(t.x ? { x: t.g.x } : {}) }, m: [] }].slice(-LIVRO); if (nome) escrever(v, { texto: `${porque}, e outra pessoa terminou o trabalho que era seu: “${nome}”.`, relevancia: 'cotidiano', tema: 'trabalho', chave: `esc71_${s.ch}_${s.n}` }); s.trab = undefined; } };
  if (!p || chave71(v, p) !== s.ch) { largar(v.justica?.prisao ? 'Você foi para a prisão' : 'Você mudou de trabalho'); return; }
  if (!t) return;
  const a = p.arcos.find(x => x.id === t.id);
  if (!a || (t.x && !viva70(v, t.x))) { s.trab = undefined; s.prox = v.t; return; }
  if (v.t - s.prox >= 12) passar71(v, s, a, 0, true);
});
ESPERAS58.push(v => { const x = agora71(v); return x?.passo && x.a && x.t && x.t.k > 0 && x.t.k === x.a.passos.length - 1 && idade(v) >= 14 ? { id: `escritorio71:${x.s.ch}:${x.s.n}:${x.t.k}`, titulo: `${texto71(v, x.s, x.t, x.a.nome)}: ${texto71(v, x.s, x.t, x.passo.t).toLowerCase()}`, onde: 'Carreira › Trabalho' } : undefined; });
