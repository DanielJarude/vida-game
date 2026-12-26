/**
 * VIDA 71 · O PLANTÃO: o trabalho em andamento de quem guarda a estrada, a praça ou a galeria (`v.investigar71.pla`).
 *
 *   a noite que se conta   um chamado por ano, em dois passos: a primeira escolha muda a cena da segunda
 *   o fio                  uma história de três capítulos, um por ano, com gente que volta; se as escolhas a seguram, acaba bem
 *                          e quem viveu aquilo dá notícia anos depois
 *   o posto                na estrada, escolhe-se o trecho; na guarda e na prisão, vale a unidade da farda. Muda o que chega
 *
 * Elogio, processo e unidade são os da farda (`v40/farda`); nada aqui paga.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade, parceiro } from '../nucleo';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { oficioDoPlantao71 } from '../sistemas/portas71';
import { farda403, unidadeAtual403 } from '../v40/farda/farda403';
import { laco70 } from '../v70/efeitos70';
import { dizer70, type Gente70 } from '../v70/dados/molde70';
import { desemp71, gentil71 } from './inquerito71';
import { retrato71, sortear71 } from './retrato71';
import { CHAMADOS71, DA_UNIDADE71, FIOS71, TRECHOS71, type CtxPla71, type EfPla71, type Fio71, type Oficio71 } from './dados/plantoes71';

export interface FioAberto71 { id: string; t: number; cap: number; g: Record<string, Gente70>; segura: number; /** O capítulo deste ano já foi. */ feito?: boolean; log: string[] }
export interface Plantao71 {
  of: Oficio71; desde: number; t: number; mun: string; n: number; par: { g: Gente70; t: number; conf: number }; chefe: Gente70; trecho?: string; tTrecho?: number;
  cham?: { id: string; q?: string; op?: number; fim?: string }; fio?: FioAberto71; fios: { id: string; t: number; bom: boolean; g: Record<string, Gente70>; voltou?: boolean }[]; ult: string[]; hist: { t: number; texto: string }[];
}
export type OpPlantao71 = { o: 'investigar71'; de: 'pla' } & ({ acao: 'abrir' } | { acao: 'chamado'; op: number } | { acao: 'fio'; op: number } | { acao: 'trecho'; id: string });

const pla = (v: Vida) => v.investigar71?.pla;
const chamado = (id?: string) => CHAMADOS71.find(c => c.id === id);
export const fio71 = (id?: string): Fio71 | undefined => FIOS71.find(f => f.id === id);
export function fala71p(v: Vida, t: string, g: Record<string, Gente70> = {}): string {
  const p = pla(v)!, q = p.cham?.q ? v.pessoas[p.cham.q] : undefined;
  return dizer70(t, { gente: { eu: { nome: v.eu.nome, sobrenome: v.eu.sobrenome, genero: v.eu.genero, idade: idade(v) }, p: p.par.g, c: p.chefe, ...(q ? { q: { nome: q.nome, sobrenome: q.sobrenome, genero: q.genero, idade: 0 } } : {}), ...g }, ano: anoDe(v.t) });
}
const PALAVRA: [keyof EfPla71, string, string][] = [['des', 'o seu desempenho sobe', 'o seu desempenho cai'], ['par', 'a confiança de {p} sobe', 'a confiança de {p} cai'], ['fel', 'o ânimo sobe', 'o ânimo cai'], ['est', 'o estresse sobe', 'o estresse cai'], ['q', 'o laço com {q} melhora', 'o laço com {q} piora']];
export const dizEfPla71 = (v: Vida, e: EfPla71): string => { const l = [e.elogio ? 'entra um elogio na sua ficha' : '', e.pad ? 'pode virar processo administrativo' : '', ...PALAVRA.map(([k, s, c]) => { const n = e[k]; return n ? (n > 0 ? s : c) : ''; })].filter(Boolean).join('; '); return l ? fala71p(v, `${l[0].toUpperCase()}${l.slice(1)}.`) : 'Nada muda agora.'; };
/** O chamado da noite: a primeira escolha, ou a cena que ela abriu. */
export function noite71(v: Vida): { id: string; hora: string; titulo: string; texto: string; segue?: string; fim?: string; ops: { r: string; ef?: string }[] } | undefined {
  const p = pla(v), k = p?.cham, d = chamado(k?.id); if (!p || !k || !d) return undefined;
  const F = (t: string) => fala71p(v, t), o = k.op === undefined ? undefined : d.ops[k.op];
  return { id: d.id, hora: d.hora, titulo: F(d.t), texto: F(d.s), segue: o && F(o[1]), fim: k.fim, ops: k.fim ? [] : o ? o[2].map(x => ({ r: F(x[0]), ef: dizEfPla71(v, x[1]) })) : d.ops.map(x => ({ r: F(x[0]) })) };
}
export function capitulo71f(v: Vida): { fio: FioAberto71; d: Fio71; t: string; s: string; ops: { r: string; ef: string }[] } | undefined {
  const f = pla(v)?.fio, d = fio71(f?.id), c = d?.caps[f?.cap ?? 0]; if (!f || !d || !c || f.feito) return undefined;
  const F = (t: string) => fala71p(v, t, f.g); return { fio: f, d, t: F(c.t), s: F(c.s), ops: c.ops.map(o => ({ r: F(o[0]), ef: dizEfPla71(v, o[2]) })) };
}
function ctx(v: Vida): CtxPla71 {
  const p = pla(v)!, r = retrato71(v), a = parceiro(v)?.p, filho = (de: number, ate: number) => r.mora.find(x => x.idade >= de && x.idade <= ate && v.vinculos[x.p.id]?.parentesco === 'filho')?.p;
  return { r, ano: r.ano, un: unidadeAtual403(v)?.id ?? '', br: r.pais === 'BR', anosDeCasa: (v.t - (v.trabalho.atual?.tInicio ?? v.t)) / 12, anosJuntos: (v.t - p.par.t) / 12, crianca: filho(5, 13), jovem: filho(18, 28), amor: a && r.mora.some(x => x.p.id === a.id) ? a : undefined };
}

/* ------------------------------------------------------------------ mudar */

const nota = (p: Plantao71, t: number, texto: string) => { p.hist = [{ t, texto }, ...p.hist].slice(0, 24); };
function efeito(v: Vida, e: EfPla71): string {
  const p = pla(v)!, f = farda403(v); let s = '';
  if (e.des) desemp71(v, e.des); if (e.par) p.par.conf = clamp(p.par.conf + e.par); if (e.fel) v.mente.felicidade = clamp(v.mente.felicidade + e.fel); if (e.est) v.mente.estresse = clamp(v.mente.estresse + e.est); if (e.q) laco70(v, p.cham?.q, e.q);
  if (e.elogio && f) f.elogios += 1; if (e.pad && f && rngDe(v.id, 'padpla71', v.t).chance(0.4)) { f.pad += 1; s = ' Virou processo administrativo.'; }
  return s;
}
function preparar(v: Vida): void {
  const p = pla(v)!, c = ctx(v), r = rngDe(v.id, 'noite71', v.t), meus: readonly string[] = p.of === 'prf' ? TRECHOS71.find(t => t.id === p.trecho)?.ids ?? [] : DA_UNIDADE71[c.un] ?? [], peso = (id: string) => (meus.includes(id) ? 5 : 1);
  const k = sortear71(v, 'cham', CHAMADOS71.filter(x => x.of === p.of).map(x => ({ ...x, peso: peso(x.id), regra: { espera: 13 } })), c, r);
  p.cham = k ? { id: k.id, q: k.q?.(c)?.id } : undefined;
  if (!p.fio) {
    const f = sortear71(v, 'fio', FIOS71.filter(x => x.of === p.of).map(x => ({ ...x, peso: peso(x.id), regra: { espera: 24 } })), c, r);
    if (f) { const us = new Set([v.eu.nome, p.par.g.nome, p.chefe.nome]); p.fio = { id: f.id, t: v.t, cap: 0, g: Object.fromEntries(Object.entries(f.gente).map(([k2, [m, fe, i]]) => [k2, gentil71(v, r, i, us, m === fe && /^preso/.test(m) ? 'masculino' : undefined)])), segura: 0, log: [] }; }
  }
}
function andarFio(v: Vida, op: number, sozinho = false): string {
  const p = pla(v)!, f = p.fio!, d = fio71(f.id)!, o = d.caps[f.cap].ops[op], F = (t: string) => fala71p(v, t, f.g); let s = F(o[3]);
  if (!sozinho) s += efeito(v, o[2]);
  f.segura += o[1]; f.log.push(s); f.cap += 1; f.feito = true;
  if (f.cap < d.caps.length) { nota(p, v.t, `${d.nome}: ${s}`); return s; }
  const bom = f.segura >= 2, fim = F(bom ? d.bom : d.mau); p.fios.push({ id: f.id, t: v.t, bom, g: f.g }); p.fio = undefined;
  if (bom) { v.mente.felicidade = clamp(v.mente.felicidade + 6); desemp71(v, 4); const fa = farda403(v); if (fa) fa.elogios += 1; }
  nota(p, v.t, `${d.nome}: ${fim}`); escrever(v, { texto: `${d.nome}. ${fim}`, relevancia: 'biografia', tema: 'trabalho', tom: bom ? 'bom' : 'neutro', escolha: !sozinho });
  return `${s} ${fim}${bom ? ' Elogio na sua ficha.' : ''}`;
}

/* ------------------------------------------------------------------ agir */

export function dispPlantao71(v: Vida, op: OpPlantao71): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const of = oficioDoPlantao71(v); if (!of) return bloqueio('requisito', 'É trabalho de quem faz plantão na estrada, na guarda ou na prisão.');
  const p = pla(v); if (op.acao === 'abrir') return p ? bloqueio('impossivel', 'A escala já tem o seu nome.') : PERMITIDO;
  if (!p || p.of !== of) return bloqueio('requisito', 'Primeiro, veja a escala.');
  switch (op.acao) {
    case 'chamado': return noite71(v)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Esse chamado já acabou.');
    case 'fio': return capitulo71f(v)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Isso já se resolveu.');
    default: return of !== 'prf' || !TRECHOS71.some(t => t.id === op.id) ? bloqueio('impossivel', 'Esse posto não existe.') : p.trecho === op.id ? bloqueio('incompativel', 'Você já serve nele.') : p.tTrecho !== undefined && v.t - p.tTrecho < 24 ? bloqueio('incompativel', 'Dois anos no mesmo posto antes de pedir outro.') : PERMITIDO;
  }
}
function abrir(v: Vida): string {
  const r = rngDe(v.id, 'plantao71', v.t), us = new Set([v.eu.nome]);
  v.investigar71 = { ...v.investigar71, pla: { of: oficioDoPlantao71(v)!, desde: v.t, t: v.t, mun: v.moradia.municipioId, n: 0, par: { g: gentil71(v, r, r.int(26, 50), us), t: v.t, conf: 50 }, chefe: gentil71(v, r, 52, us), fios: [], ult: [], hist: [] } };
  preparar(v); return `A escala saiu: você e ${pla(v)!.par.g.nome}, noite sim, noite não.`;
}
export function fazerPlantao71(v: Vida, op: OpPlantao71): string {
  if (!podeTentar(dispPlantao71(v, op))) return '';
  if (op.acao === 'abrir') return abrir(v);
  const p = pla(v)!;
  if (op.acao === 'trecho') { p.trecho = op.id; p.tTrecho = v.t; const t = TRECHOS71.find(x => x.id === op.id)!; return `${t.nome}: a mudança vale desde já. ${t.diz}.`; }
  if (op.acao === 'fio') return andarFio(v, op.op);
  const d = chamado(p.cham!.id)!, k = p.cham!; if (k.op === undefined) { k.op = op.op; return fala71p(v, d.ops[op.op][1]); }
  const [, e, t] = d.ops[k.op][2][op.op], s = fala71p(v, t) + efeito(v, e); k.fim = s; nota(p, v.t, `${fala71p(v, d.t)}: ${s}`);
  if (e.elogio) escrever(v, { texto: `${fala71p(v, d.t)}. ${s}`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true });
  return s;
}

/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => {
  const p = pla(v); if (!p) return;
  const of = oficioDoPlantao71(v);
  if (of !== p.of) {
    if (v.justica?.prisao) return;
    escrever(v, { texto: `Deixou o plantão. ${p.fio ? `${fio71(p.fio.id)?.nome}: quem segue de perto agora é ${p.par.g.nome}.` : `${p.par.g.nome} ficou com a sua lanterna.`}`, relevancia: 'biografia', tema: 'trabalho' });
    v.investigar71 = { ...v.investigar71, pla: undefined }; return;
  }
  if (p.mun !== v.moradia.municipioId) {
    const velho = p.par.g.nome, nome = p.fio && fio71(p.fio.id)?.nome; abrir(v); const q = pla(v)!; Object.assign(q, { desde: p.desde, fios: p.fios, hist: p.hist, trecho: p.trecho, tTrecho: p.tTrecho });
    q.ult = [`Cidade nova, escala nova. ${nome ? `${nome}: ficou com ${velho}, que promete contar.` : `${velho} mandou um abraço pelo rádio.`} O plantão agora é com ${q.par.g.nome}.`]; return;
  }
  const l: string[] = [], c = p.cham, d = chamado(c?.id);
  if (c && d && !c.fim) l.push(`${fala71p(v, d.t)}: ${p.par.g.nome} foi no seu lugar e deu conta.`);
  if (p.fio && !p.fio.feito) { const f = fio71(p.fio.id)!, ops = f.caps[p.fio.cap].ops, k = ops.findIndex(o => !o[1]); l.push(`${f.nome}: ninguém esperou você decidir. ${andarFio(v, k < 0 ? 0 : k, true)}`); }
  for (const f of p.fios) if (f.bom && !f.voltou && v.t - f.t >= 48 && !l.some(x => x.startsWith('Notícia'))) { f.voltou = true; for (const g of Object.values(f.g)) g.idade += Math.round((v.t - f.t) / 12); l.push(`Notícia de longe. ${fala71p(v, fio71(f.id)!.volta, f.g)}`); v.mente.felicidade = clamp(v.mente.felicidade + 4); }
  p.n += 1; p.t = v.t; p.par.g.idade += 1; p.chefe.idade += 1; if (p.fio) { p.fio.feito = undefined; for (const g of Object.values(p.fio.g)) g.idade += 1; }
  const novo = (i: number) => gentil71(v, rngDe(v.id, 'trocapla71', v.t, i), i, new Set([v.eu.nome, p.par.g.nome, p.chefe.nome]));
  if (p.par.g.idade >= 60) { const n = p.par.g.nome; p.par = { g: novo(29), t: v.t, conf: 50 }; l.push(`${n} se aposentou no fim de um plantão calmo. Agora a dupla é com ${p.par.g.nome}.`); }
  if (p.chefe.idade >= 64) { p.chefe = novo(49); l.push(`Quem manda na escala agora é ${p.chefe.nome}.`); }
  p.cham = undefined; preparar(v);
  p.ult = l; for (const x of l) nota(p, v.t, x);
});
ESPERAS58.push(v => { if (!oficioDoPlantao71(v)) return undefined; const c = capitulo71f(v); return c ? { id: `investigar71:fio:${c.fio.id}:${c.fio.cap}`, titulo: `${c.d.nome}: ${c.t}`, onde: 'Trabalho › Plantão' } : undefined; });
