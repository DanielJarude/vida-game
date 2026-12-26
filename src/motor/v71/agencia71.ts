/**
 * VIDA 71 · A AGÊNCIA DE DETETIVES: o último degrau da trilha vira casa com gente dentro.
 *
 *   uma rodada por ano   três casos e, quando há, um capítulo do caso grande. Cada pessoa cabe num lugar só. O que cada
 *                        uma sabe (rua, papel, conversa) soma; quem emenda três anos sem folga rende menos e pode errar.
 *   o caixa              é da agência: entram os casos; saem a sala, a folha e a sua retirada, que substitui o salário
 *                        de dono. Pôr e tirar dinheiro é decisão sua.
 *   a equipe             gente da sua vida (quem trabalhou com você, um amigo, alguém da família) ou de fora
 *   o caso grande        quatro capítulos, um por ano no máximo, oito anos de prazo
 *
 * Os casos próprios do detetive (`v70/detetive70`) continuam iguais. Estado: `v.agencia71` (opcional; só existe depois de
 * abrir o caixa: quem já era dono na 70 não perde nada até lá).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idadePessoa, parceiro, vinculosVivos } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { custosDoTrabalho } from '../sistemas/carreira';
import { negocioAberto } from '../sistemas/negocio';
import { paisDaVida } from '../mundo/vida';
import { gastar70, laco70, podePagar70, preco70, viva70 } from '../v70/efeitos70';
import { dizer70, gente70, type Gente70 } from '../v70/dados/molde70';
import { degrau70, estado70 } from '../v70/detetive70';
import { casoAno71, CASOS_DO_ANO71, grande71, GRANDES71, MANIAS71, PRESSOES71, type CasoAno71, type CtxAg71, type Fim71, type Hab71 } from './dados/agencia71dados';
import { retrato71, sortear71 } from './retrato71';

export interface Membro71 { id: string; /** Da sua vida (o id de `pessoas`). */ p?: string; g: Gente70; hab: Hab71; mania: string; conf: number; cans: number; t: number; /** O que ganha por ano. */ sal: number; prometido?: number }
export interface GrandeAberto71 { id: string; t: number; ano: number; gente: Record<string, Gente70>; m: string; cap: number; pts: Hab71; provas: number; cartas: [cap: number, op: number][]; pronto?: true }
export type Ev71 = 'erro' | 'volta' | 'vaza' | 'aumento' | 'familia' | 'proposta' | 'caixa' | 'pressao';
export interface LivroAg71 { ano: number; entrou: number; folha: number; sala: number; ret: number; saldo: number }
export interface Agencia71 {
  desde: number; caixa: number; ret: number; nivel: number; eq: Membro71[]; eu: { cans: number };
  t: number; rodou?: true; casos: { id: string; x: Gente70; q?: string; paga: number }[]; onde: Record<string, string>; ult: string[]; entrou: number;
  livros: LivroAg71[]; grande?: GrandeAberto71; grandes: { id: string; t: number; bom: number; texto: string }[];
  ev?: { id: Ev71; m?: string }; esconde?: number; ja: Record<string, number>; vermelho: number; n: number;
}
export type OpAgencia71 =
  | { o: 'agencia71'; acao: 'abrir' | 'por' | 'tirar' | 'grande' }
  | { o: 'agencia71'; acao: 'contratar' | 'dispensar'; id: string }
  /** Quem vai para onde: `c0`, `c1`, `c2` ou `gr`; `eu` é você. */
  | { o: 'agencia71'; acao: 'rodar'; onde: Record<string, string> }
  | { o: 'agencia71'; acao: 'retirada'; n: number }
  | { o: 'agencia71'; acao: 'evento' | 'cap'; op: number };

export const EQUIPE_MAX71 = 4, PRAZO71 = 8, CASOS71 = 3;
export const RETIRADAS71 = [0, 3500, 7000, 11500] as const;
export const HABS71 = ['Rua', 'Papel', 'Conversa'] as const;
const SUAS: Hab71 = [2, 2, 2];
const APORTE = 20000;
const mil = (v: Vida, n: number) => preco70(v, n);
const soma = (h: Hab71) => h[0] + h[1] + h[2];
const dono = (v: Vida) => degrau70(v) === 3;

/* ------------------------------------------------------------------ esta vida */

export function ctxAg71(v: Vida): CtxAg71 {
  const r = retrato71(v), viz = vinculosVivos(v).filter(x => !x.p.especie);
  const amor = parceiro(v)?.p;
  return {
    v, r, ano: r.ano, vizinho: !r.casa && r.posse !== 'republica', campo: !!v.caminhos.rural, negocio: !!negocioAberto(v), amor: amor && r.mora.some(m => m.p.id === amor.id) ? amor : undefined,
    amigo: viz.filter(x => !x.vin.parentesco && !x.vin.romance && x.vin.proximidade >= 50 && idadePessoa(v, x.p) >= 20 && idadePessoa(v, x.p) < 75).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0]?.p,
    escola: r.mora.find(m => m.idade >= 7 && m.idade <= 16)?.p, idoso: r.mora.find(m => m.idade >= 70)?.p, bicho: r.bichos.find(b => b.especie === 'cachorro')
  };
}
const nomeP = (p?: Pessoa): Gente70 | undefined => (p ? { nome: p.nome, sobrenome: p.sobrenome ?? '', genero: p.genero, idade: 0 } : undefined);
const diz = (v: Vida, t: string, g: Record<string, Gente70 | undefined>, ano = anoDe(v.t)): string => {
  const gente = Object.fromEntries(Object.entries(g).filter((e): e is [string, Gente70] => !!e[1]));
  const s = dizer70(t, { gente, ano }); return s.charAt(0).toUpperCase() + s.slice(1);
};
const VOCE: Gente70 = { nome: 'você', sobrenome: '', genero: 'masculino', idade: 0 };
/** O texto de um caso do ano com quem está nele. */
export const textoCaso71 = (v: Vida, k: number, qual: 't' | 's' | 'bom' | 'ruim', m?: Gente70): string => { const c = v.agencia71!.casos[k], d = casoAno71(c.id)!; return diz(v, d[qual], { x: c.x, q: nomeP(c.q ? v.pessoas[c.q] : undefined), m: m ?? VOCE }); };
export const textoGrande71 = (v: Vida, g: GrandeAberto71, t: string): string => diz(v, t, { ...g.gente, m: { ...VOCE, nome: g.m } }, g.ano);

/* ------------------------------------------------------------------ quem pode entrar */

const OFICIO: [RegExp, Hab71][] = [
  [/polic|segur|vigil|motor|entreg|taxi|moto|carteir|soldad|militar|bombeir|port[ae]i/i, [3, 0, 1]], [/contad|contáb|advog|cart[oó]r|escritur|administr|bibliot|professor|banc[aá]ri|auditor|program/i, [0, 3, 1]],
  [/vend|recepc|jornal|ator|atriz|cabelei|barb|gar[cç]|psic|radi|apresent|atend/i, [1, 0, 3]], [/mec[aâ]n|eletric|pedreir|marcen|t[eé]cnic|enferm|m[eé]dic/i, [2, 1, 1]]
];
function habDe(v: Vida, id: string, oficio: string, extra: number): Hab71 {
  const r = rngDe(v.id, id, 'hab71'), base = [...(OFICIO.find(([re]) => re.test(oficio))?.[1] ?? r.pick([[2, 0, 2], [1, 2, 1], [0, 2, 2], [2, 1, 1]] as Hab71[]))] as Hab71;
  base[r.int(0, 2)] += 1; for (let k = 0; k < extra; k++) { const j = base.indexOf(Math.min(...base)); base[j] += 1; }
  return base.map(n => Math.min(4, n)) as Hab71;
}
export interface Candidato71 extends Membro71 { de: string }
const PARENTE: Record<string, [string, string]> = { irmao: ['Seu irmão', 'Sua irmã'], meio_irmao: ['Seu meio-irmão', 'Sua meia-irmã'], filho: ['Seu filho', 'Sua filha'], enteado: ['Seu enteado', 'Sua enteada'], primo: ['Seu primo', 'Sua prima'], sobrinho: ['Seu sobrinho', 'Sua sobrinha'], tio: ['Seu tio', 'Sua tia'], pai: ['Seu pai', 'Sua mãe'], mae: ['Seu pai', 'Sua mãe'], neto: ['Seu neto', 'Sua neta'] };
/** Quem aceitaria trabalhar com você neste ano: até três da sua vida e dois de fora. Puro. */
export function candidatos71(v: Vida): Candidato71[] {
  const a = v.agencia71; if (!a) return [];
  const dentro = new Set(a.eq.map(m => m.id)), pais = paisDaVida(v), ano = anoDe(v.t), out: Candidato71[] = [];
  const amor = parceiro(v)?.p.id;
  const l = vinculosVivos(v).filter(({ p, vin }) => {
    const i = idadePessoa(v, p);
    return !p.especie && !dentro.has(p.id) && i >= 18 && i <= 72 && vin.proximidade >= 40 && vin.tensao < 55 && !(a.ja[`fora:${p.id}`]) && (vin.parentesco || vin.estagio || vin.romance?.estagio === 'casamento' || vin.romance?.estagio === 'morando_junto') && (!p.municipioId || p.municipioId === v.moradia.municipioId) && vin.romance?.estagio !== 'ex';
  }).sort((x, y) => y.vin.proximidade + y.vin.confianca / 2 - x.vin.proximidade - x.vin.confianca / 2).slice(0, 3);
  for (const { p, vin } of l) {
    const r = rngDe(v.id, p.id, 'mania71'), f = p.genero === 'feminino', bebe = Object.values(v.pessoas).some(q => q.vivo && q.genitores?.includes(p.id) && idadePessoa(v, q) < 8);
    const hab = habDe(v, p.id, p.ocupacao ?? '', 1);
    const de = p.id === amor ? 'Mora com você. O expediente vai junto para a mesa do jantar' : vin.parentesco && PARENTE[vin.parentesco] ? `${PARENTE[vin.parentesco][f ? 1 : 0]}${p.ocupacao ? `, hoje: ${p.ocupacao}` : ''}` : vin.origem === 'trabalho' ? 'Trabalhou com você' : `Amizade sua${p.ocupacao ? `, hoje: ${p.ocupacao}` : ''}`;
    out.push({ id: p.id, p: p.id, g: { nome: p.nome, sobrenome: p.sobrenome ?? '', genero: p.genero, idade: idadePessoa(v, p) }, hab, mania: bebe ? 'noite' : r.pick(MANIAS71.filter(m => m.id !== 'noite')).id, conf: Math.round(clamp(40 + vin.proximidade * 0.35)), cans: 0, t: v.t, sal: mil(v, 7500 * soma(hab)), de });
  }
  const us = new Set([v.eu.nome, ...a.eq.map(m => m.g.nome), ...l.map(x => x.p.nome)]);
  const DE: [string, string][] = [['trinta anos de cartório', 'escrivão'], ['foi porteiro de hotel', 'portaria'], ['vendeu enciclopédia de porta em porta', 'vendas'], ['dirigiu ambulância', 'motorista'], ['fez rádio no interior', 'rádio'], ['foi fiscal de feira', 'policial'], ['deu aula de contabilidade', 'contador'], ['fez teatro e desistiu no segundo ato', 'ator']];
  for (let k = 0; k < 2; k++) {
    const id = `f${ano}${k}`; if (dentro.has(id)) continue;
    const r = rngDe(v.id, id, 'fora71'), i = r.int(24, 61), g = gente70(r, pais, ano, i, us), [de, of] = r.pick(DE.filter((_, j) => j % 2 === k)), hab = habDe(v, id, of, i > 45 ? 1 : 0);
    out.push({ id, g, hab, mania: r.pick(MANIAS71).id, conf: 50, cans: 0, t: v.t, sal: mil(v, 8500 * soma(hab)), de: `De fora: ${de}` });
  }
  return out;
}

/* ------------------------------------------------------------------ a rodada */

export interface Time71 { tot: Hab71; gente: string[]; briga?: [string, string]; dorme: string[] }
const mania = (m: Membro71) => MANIAS71.find(x => x.id === m.mania);
/** O que o grupo mandado para um lugar sabe fazer junto. */
export function time71(a: Agencia71, onde: string, noite?: boolean): Time71 {
  const tot: Hab71 = [0, 0, 0], gente: string[] = [], dorme: string[] = [];
  const poe = (h: Hab71, cans: number, firme?: boolean) => h.forEach((n, k) => { tot[k] += Math.max(0, n - (cans >= 3 && !firme ? 1 : 0)); });
  if (a.onde.eu === onde) { gente.push('eu'); poe(SUAS, a.eu.cans); }
  const l = a.eq.filter(m => a.onde[m.id] === onde);
  for (const m of l) { gente.push(m.id); if (noite && mania(m)?.efeito === 'noite') { dorme.push(m.id); continue; } poe(m.hab, m.cans, mania(m)?.efeito === 'firme'); }
  const b = l.filter(m => mania(m)?.efeito === 'briga');
  let briga: [string, string] | undefined;
  if (b.length && l.length > 1) { const o = l.find(m => m.id !== b[0].id)!; if (!l.some(m => mania(m)?.efeito === 'junta')) { briga = [b[0].id, o.id]; const k = tot.indexOf(Math.max(...tot)); tot[k]--; } }
  return { tot, gente, dorme, ...(briga ? { briga } : {}) };
}
export const falta71 = (pede: Hab71, tem: Hab71, antes: Hab71 = [0, 0, 0]): number => pede.reduce((s, n, k) => s + Math.max(0, n - tem[k] - antes[k]), 0);
export const oQueFalta71 = (pede: Hab71, tem: Hab71, antes: Hab71 = [0, 0, 0]): string => pede.map((n, k) => (n - tem[k] - antes[k] > 0 ? HABS71[k].toLowerCase() : '')).filter(Boolean).join(' e ');
export const capitulo71 = (a: Agencia71) => (a.grande && !a.grande.pronto ? grande71(a.grande.id)?.caps[a.grande.cap] : undefined);
/**
 * O prazo do caso grande: cada virada de ano gasta uma rodada, e cada capítulo pede ao menos uma. `folga` é quantas rodadas
 * ainda podem falhar; abaixo de zero, não cabe mais.
 */
export function prazoGrande71(v: Vida): { fim: number; rodadas: number; faltam: number; folga: number; aperta: boolean } | undefined {
  const a = v.agencia71, g = a?.grande; if (!a || !g) return undefined;
  const viradas = Math.max(0, Math.ceil((g.t + PRAZO71 * 12 - v.t) / 12)), rodadas = Math.max(0, viradas - (a.rodou ? 1 : 0)), faltam = 4 - g.cap - (g.pronto ? 1 : 0);
  return { fim: anoDe(v.t) + Math.max(0, viradas - 1), rodadas, faltam, folga: rodadas - faltam, aperta: faltam > 0 && (rodadas - faltam <= 1 || rodadas <= 2) };
}
export const salaAno71 = (v: Vida): number => custosDoTrabalho({ ...v, agencia71: undefined }).filter(x => !/Anuidade|DAS|Guia/.test(x.rotulo)).slice(0, 1).reduce((s, x) => s + x.valor * 12, 0);
export const folhaAno71 = (a: Agencia71): number => a.eq.reduce((s, m) => s + m.sal, 0);
const membro = (a: Agencia71, id?: string) => a.eq.find(m => m.id === id);
const confia = (v: Vida, m: Membro71 | undefined, n: number) => { if (!m) return; m.conf = clamp(m.conf + n); if (m.p) laco70(v, m.p, Math.round(n / 3)); };
/** O nome na praça é o mesmo do detetive. */
const nomeNaPraca = (v: Vida, n: number) => { const d = v.detetive70; if (d) d.rep = clamp(d.rep + n); };

function prepararAno(v: Vida): void {
  const a = v.agencia71!, c = ctxAg71(v), r = rngDe(v.id, v.t, 'casos71'), us = new Set([v.eu.nome, ...a.eq.map(m => m.g.nome)]);
  a.t = v.t; a.rodou = undefined; a.onde = {}; a.casos = []; a.entrou = 0;
  const cabem = CASOS_DO_ANO71.filter(x => c.ano >= (x.desde ?? 0) && c.ano <= (x.ate ?? 9999) && (!x.quem || x.quem(c)));
  for (let k = 0; k < CASOS71; k++) {
    const daVida = a.casos.some(x => casoAno71(x.id)?.quem);
    const x = sortear71(v, 'agencia', cabem.filter(y => !a.casos.some(z => z.id === y.id) && !(daVida && y.quem)).map(y => ({ ...y, regra: { espera: 11, unica: !!y.quem } })), c, r) as CasoAno71 | undefined;
    if (!x) break;
    const q = x.quem?.(c);
    a.casos.push({ id: x.id, x: gente70(r, paisDaVida(v), c.ano, r.int(30, 70), us), ...(q ? { q: q.id } : {}), paga: Math.round(mil(v, 26000 * soma(x.pede)) * (0.75 + estado70(v).rep / 250) * (x.noite ? 1.12 : 1) * (q ? 0.45 : 1) / 100) * 100 });
  }
}
export function grandeNaPorta71(v: Vida): string | undefined {
  const a = v.agencia71; if (!a || a.grande || estado70(v).rep < 35 || v.t - a.desde < 12) return undefined;
  const ultimo = a.grandes[a.grandes.length - 1]; if (ultimo && v.t - ultimo.t < 12) return undefined;
  const ano = anoDe(v.t), l = GRANDES71.filter(g => ano >= g.desde && !a.grandes.some(x => x.id === g.id));
  return l.length ? rngDe(v.id, 'grande71', a.grandes.length).pick(l).id : undefined;
}
/** Sem ordem sua, cada um vai para onde serve mais. */
function cadaUm(a: Agencia71): void {
  a.onde = {}; const livres = [...a.eq.map(m => m.id), 'eu'];
  for (const [k, c] of a.casos.map((x, j) => [j, casoAno71(x.id)!] as const).sort((x, y) => a.casos[y[0]].paga - a.casos[x[0]].paga)) {
    for (let n = 0; n < 3 && livres.length; n++) {
      const f = falta71(c.pede, time71(a, `c${k}`, c.noite).tot); if (!f) break;
      const m = livres.map(id => { a.onde[id] = `c${k}`; const g = f - falta71(c.pede, time71(a, `c${k}`, c.noite).tot); delete a.onde[id]; return { id, g }; }).sort((x, y) => y.g - x.g)[0];
      if (!m || m.g <= 0) break; a.onde[m.id] = `c${k}`; livres.splice(livres.indexOf(m.id), 1);
    }
  }
  if (capitulo71(a)) for (const id of livres) if (id !== 'eu' && (membro(a, id)?.cans ?? 0) < 2) a.onde[id] = 'gr';
}
const nomesDe = (a: Agencia71, ids: string[]) => ids.map(i => (i === 'eu' ? 'você' : membro(a, i)?.g.nome ?? '')).filter(Boolean);
function rodar(v: Vida, sozinha: boolean): string[] {
  const a = v.agencia71!, out: string[] = [];
  if (sozinha) cadaUm(a);
  a.casos.forEach((c, k) => {
    const d = casoAno71(c.id)!, { tot, gente } = time71(a, `c${k}`, d.noite), f = falta71(d.pede, tot), quem = membro(a, gente.find(x => x !== 'eu'))?.g, t = textoCaso71(v, k, 't');
    const pagou = (n: number) => { const x = Math.round(n * (sozinha ? 0.85 : 1) / 10) * 10; a.caixa += x; a.entrou += x; return x; };
    if (!gente.length) { nomeNaPraca(v, -2); if (c.q) laco70(v, c.q, -3); out.push(`${t}: ninguém foi. ${c.q ? `${v.pessoas[c.q]?.nome ?? 'Quem pediu'} entendeu, e lembrou.` : 'O cliente procurou outra agência.'}`); return; }
    if (f === 0) { nomeNaPraca(v, 4); gente.forEach(i => { const m = membro(a, i); if (m) m.conf = clamp(m.conf + 3); }); if (c.q) laco70(v, c.q, 8); out.push(`${t}: ${textoCaso71(v, k, 'bom', quem)} Entraram ${fmt(pagou(c.paga))}.`); }
    else if (f === 1) out.push(`${t}: ficou pela metade, por falta de ${oQueFalta71(d.pede, tot)}, e o pagamento também. Entraram ${fmt(pagou(c.paga / 2))}.`);
    else { nomeNaPraca(v, -4); if (c.q) laco70(v, c.q, -4); out.push(`${t}: ${textoCaso71(v, k, 'ruim', quem)} Ninguém pagou.`); }
  });
  const g = a.grande, cap = capitulo71(a), tg = time71(a, 'gr');
  if (g && cap && tg.gente.length) {
    g.pts = g.pts.map((n, k) => Math.min(cap.pede[k], n + tg.tot[k])) as Hab71;
    const melhor = [...tg.gente].filter(x => x !== 'eu').map(i => membro(a, i)!).sort((x, y) => y.hab[2] - x.hab[2])[0]; g.m = melhor?.g.nome ?? 'você';
    if (!falta71(cap.pede, g.pts)) { g.pronto = true; out.push(`${grande71(g.id)!.nome}: ${textoGrande71(v, g, cap.fecha)}`); } else out.push(`${grande71(g.id)!.nome}: o capítulo andou. Ainda falta ${oQueFalta71(cap.pede, g.pts)}.`);
  }
  // O cansaço, a briga e o que o ano deixou para decidir.
  const times = [...a.casos.map((_, k) => time71(a, `c${k}`)), tg];
  for (const t of times) if (t.briga) { const [x, y] = t.briga.map(i => membro(a, i)!); x.conf = clamp(x.conf - 5); y.conf = clamp(y.conf - 5); out.push(`${x.g.nome} e ${y.g.nome} discutiram dentro do carro por causa do rádio. Renderam menos.`); }
  const foiGrande = tg.gente;
  for (const m of a.eq) { const era = m.cans; m.cans = a.onde[m.id] ? Math.min(4, m.cans + (mania(m)?.efeito === 'firme' ? 0.5 : 1)) : Math.max(0, m.cans - 2); if (era < 3 && m.cans >= 3) out.push(`${m.g.nome} emendou três anos sem folga e já dorme em pé.`); }
  a.eu.cans = a.onde.eu ? Math.min(4, a.eu.cans + 1) : Math.max(0, a.eu.cans - 2); if (a.eu.cans >= 3) v.mente.estresse = clamp(v.mente.estresse + 4);
  if (!a.ev) a.ev = proximoEvento(v, a, foiGrande);
  a.rodou = true; a.ult = out;
  return out;
}
const passou = (v: Vida, a: Agencia71, id: string, anos: number) => a.ja[id] === undefined || v.t - a.ja[id] >= anos * 12;
function proximoEvento(v: Vida, a: Agencia71, noGrande: string[]): Agencia71['ev'] {
  const r = rngDe(v.id, v.t, 'ev71a'), g = a.grande;
  if (a.esconde !== undefined && v.t - a.esconde >= 24) return { id: 'volta' };
  if (g && g.cap >= 2 && !a.ja[`pressao:${g.id}`]) return { id: 'pressao' };
  const exausto = a.eq.find(m => m.cans >= 3 && a.onde[m.id]); if (exausto && passou(v, a, 'erro', 5)) return { id: 'erro', m: exausto.id };
  const boca = g && a.eq.find(m => noGrande.includes(m.id) && mania(m)?.efeito === 'fala'); if (boca && passou(v, a, 'vaza', 7)) return { id: 'vaza', m: boca.id };
  const l: Agencia71['ev'][] = [];
  const quer = a.eq.filter(m => v.t - m.t >= 24 && passou(v, a, `aumento:${m.id}`, 4)).sort((x, y) => x.conf - y.conf)[0]; if (quer) l.push({ id: 'aumento', m: quer.id });
  const fam = a.eq.find(m => m.p && (v.vinculos[m.p]?.parentesco || v.vinculos[m.p]?.romance)); if (fam && passou(v, a, 'familia', 6)) l.push({ id: 'familia', m: fam.id });
  const bom = [...a.eq].filter(m => v.t - m.t >= 12 && m.conf < 70).sort((x, y) => soma(y.hab) - soma(x.hab))[0]; if (bom && a.eq.length > 1 && passou(v, a, 'proposta', 5)) l.push({ id: 'proposta', m: bom.id });
  return l.length && r.chance(0.7) ? r.pick(l) : undefined;
}

/* ------------------------------------------------------------------ o que pede decisão */

export interface OpEv71 { rotulo: string; ef: string; custo?: number; nao?: string }
export interface EventoAg71 { titulo: string; sobre: string; texto: string; m?: Membro71; ops: OpEv71[] }
export function eventoAg71(v: Vida): EventoAg71 | undefined {
  const a = v.agencia71, e = a?.ev; if (!a || !e) return undefined;
  const m = membro(a, e.m), n = m?.g.nome ?? '', c = (x: number) => fmt(mil(v, x)), f = m?.g.genero === 'feminino', o = f ? 'ela' : 'ele';
  if (e.m && !m) return undefined;
  switch (e.id) {
    case 'erro': return { m, titulo: `${n} seguiu a pessoa errada`, sobre: 'Emendou um caso no outro. A foto é de um dentista', texto: 'O dentista foi confundido com um devedor e perdeu clientes. O relatório tem a assinatura da agência.', ops: [
      { rotulo: `Assumir, pagar e dar folga a ${n}`, ef: `Sai do caixa ${c(15000)}; a equipe repara`, custo: 15000 }, { rotulo: `Descontar do salário de ${n}`, ef: `Não pesa no caixa; ${o} vai lembrar` }, { rotulo: 'Não contar ao cliente', ef: 'Hoje não custa nada' }] };
    case 'volta': return { titulo: 'O dentista descobriu', sobre: 'O erro que você guardou na gaveta', texto: 'Ele achou a foto, o relatório e a data. O advogado dele quer saber por que ninguém avisou.', ops: [
      { rotulo: 'Fazer acordo', ef: `Sai do caixa ${c(36000)}`, custo: 36000 }, { rotulo: 'Brigar na Justiça', ef: `Sai do caixa ${c(14000)}; o nome da agência cai muito`, custo: 14000 }] };
    case 'vaza': { const nome = grande71(a.grande?.id ?? '')?.nome ?? 'O caso'; return { m, titulo: `${nome} saiu na coluna do jornal`, sobre: 'Só a agência sabia', texto: `${n} contou a história num jantar. "Sem nomes", ${o} diz. A coluna tem dois nomes.`, ops: [
      { rotulo: `Tirar ${n} dos jantares e do caso grande`, ef: `O nome da agência cai um pouco; ${o} fica sem graça` }, { rotulo: 'Usar o próximo jantar e plantar uma pista falsa', ef: `Vale uma prova forte; precisa que ${o} confie em você`, ...((m?.conf ?? 0) < 55 ? { nao: `${n} não faria isso por você hoje.` } : {}) }] }; }
    case 'aumento': return { m, titulo: `${n} quer ganhar mais`, sobre: `Hoje recebe ${fmt(m!.sal)} por ano`, texto: m!.prometido ? 'Você prometeu no ano passado. Quem lembrou foi a agenda, aberta em cima da sua mesa.' : `${n} entrou na sua sala, fechou a porta e falou do preço do aluguel.`, ops: [
      { rotulo: 'Dar o aumento', ef: `A folha sobe ${fmt(Math.round(m!.sal * 0.15 / 10) * 10)} por ano; mais confiança` }, ...(m!.prometido ? [] : [{ rotulo: 'Prometer para o ano que vem', ef: 'De graça hoje; promessa tem prazo' }]), { rotulo: 'Dizer que não dá', ef: 'A confiança cai' }] };
    case 'familia': { const amor = v.vinculos[m!.p!]?.romance; return { m, titulo: amor ? `Você e ${n} só falam da agência` : `O almoço de família virou reunião`, sobre: amor ? 'Na mesa, na cama e na fila do mercado' : `${n} e você discutiram a escala entre a salada e o arroz`, texto: amor ? `Ontem ${n} fez o relatório de um suspeito enquanto escovava os dentes.` : 'Ninguém mais conseguiu mudar de assunto. A sobremesa foi servida em silêncio.', ops: [
      { rotulo: 'Agência só da porta para dentro', ef: `O laço com ${n} melhora; a escala anda mais devagar` }, { rotulo: 'Aproveitar e acertar o trabalho ali mesmo', ef: `${n} confia mais em você no trabalho; em casa, cansa` }] }; }
    case 'proposta': return { m, titulo: `Uma agência maior chamou ${n}`, sobre: 'Sala com ar, carro novo e máquina de café', texto: `${n} contou antes de responder. Isso já diz alguma coisa.`, ops: [
      { rotulo: 'Cobrir a proposta', ef: `Sai do caixa ${c(9000)}; ${n} fica`, custo: 9000 }, { rotulo: 'Desejar boa sorte', ef: `${n} sai${m!.p ? '; o laço fica bem' : ''}` }] };
    case 'caixa': return { titulo: 'O caixa fechou no vermelho', sobre: `Faltam ${fmt(Math.max(0, -a.caixa))}`, texto: 'A sala, a folha e a sua retirada custaram mais do que os casos pagaram.', ops: [
      { rotulo: 'Cobrir do seu bolso', ef: `Você põe ${fmt(Math.max(0, -a.caixa))}` }, { rotulo: 'Suspender a sua retirada e pedir paciência à equipe', ef: 'De graça hoje; a confiança de todos cai' }, ...(a.eq.length ? [{ rotulo: `Dispensar ${a.eq[a.eq.length - 1].g.nome}`, ef: 'A folha diminui; foi quem entrou por último' }] : [])] };
    default: { const x = pressoes71(v); return { titulo: 'Uma ligação sem nome, tarde da noite', sobre: grande71(a.grande?.id ?? '')?.nome ?? 'O caso grande', texto: 'Disseram o nome da sua rua e desligaram. Não houve mais nada além disso, e foi o bastante para ninguém dormir.', ops: x.map(p => ({ rotulo: p.r, ef: p.ef })) }; }
  }
}
/** As respostas à ligação que existem nesta casa: com criança, com idoso, com porteiro, com cachorro ou sem ninguém. */
export function pressoes71(v: Vida): { r: string; ef: string; t: string; q?: string; custo?: number; e: number; laco?: number }[] {
  const c = ctxAg71(v);
  const l = PRESSOES71.map(p => { const w = p.quando(c); if (!w) return undefined; const q = w === true ? undefined : w, g = { q: nomeP(q) };
    return { r: diz(v, p.r, g), t: diz(v, p.t, g), q: q?.id, custo: p.custo, e: p.e, laco: p.laco, ef: [p.custo ? `Você paga ${fmt(mil(v, p.custo))}` : 'De graça', p.e > 0 ? `o estresse sobe ${p.e}` : p.e < 0 ? `o estresse cai ${-p.e}` : '', p.laco && q ? `o laço com ${q.nome} melhora` : ''].filter(Boolean).join('; ') }; }).filter((x): x is NonNullable<typeof x> => !!x);
  return [...l.slice(0, -1).slice(0, 3), l[l.length - 1]];
}
function sair(v: Vida, a: Agencia71, m: Membro71): void { a.eq = a.eq.filter(x => x !== m); delete a.onde[m.id]; if (a.ev?.m === m.id) a.ev = undefined; a.ja[`fora:${m.id}`] = v.t; }
/** `op` -1: ninguém respondeu, e vale a saída mais fraca (sem gastar do caixa). */
function resolver(v: Vida, op: number): string {
  const a = v.agencia71!, e = a.ev!, m = membro(a, e.m), n = m?.g.nome ?? ''; const paga = (x: number) => { a.caixa -= mil(v, x); };
  a.ja[e.id] = v.t; if (e.m) a.ja[`${e.id}:${e.m}`] = v.t; a.ev = undefined; let t = '';
  if (e.m && !m) return '';
  switch (e.id) {
    case 'erro': if (op === 0) { paga(15000); confia(v, m, 15); m!.cans = 0; nomeNaPraca(v, 2); t = `O dentista aceitou o pedido de desculpas e deu desconto na limpeza. ${n} pagou o café da semana.`; }
      else if (op === 1) { confia(v, m, -28); nomeNaPraca(v, -2); if (m!.conf < 25) { sair(v, a, m!); t = `${n} deixou o crachá e a chave do carro na mesa. Nem bateu a porta.`; } else t = `${n} disse "beleza". É a primeira vez que diz "beleza" para você.`; }
      else { a.esconde = v.t; t = 'O relatório foi para o fundo da gaveta. Todo mundo viu qual gaveta.'; } break;
    case 'volta': a.esconde = undefined; if (op === 0) { paga(36000); nomeNaPraca(v, -4); t = 'Assinaram às onze da noite. Custou mais que o dobro do que teria custado antes.'; } else { paga(14000); nomeNaPraca(v, -12); t = 'Vocês perderam em duas instâncias. A segunda foi mais rápida.'; } break;
    case 'vaza': if (op === 1) { confia(v, m, 8); if (a.grande) a.grande.provas += 1; t = `${n} jantou de novo e contou, bem alto, tudo errado. O outro lado passou um mês procurando na cidade vizinha e, com a pressa, deixou um papel para trás.`; } else { confia(v, m, -10); nomeNaPraca(v, -4); if (m) delete a.onde[m.id]; t = `${n} ficou uma semana sem contar piada. O escritório estranhou.`; } break;
    case 'aumento': { const ops = m!.prometido ? ['dar', 'nao'] : ['dar', 'promete', 'nao'], q = op < 0 ? 'nao' : ops[op];
      if (q === 'dar') { m!.sal = Math.round(m!.sal * 1.15 / 10) * 10; m!.prometido = undefined; confia(v, m, 16); t = `${n} agradeceu sem sorrir e saiu assobiando.`; }
      else if (q === 'promete') { m!.prometido = v.t; a.ja[`aumento:${m!.id}`] = v.t - 36; t = `${n} anotou a data na sua agenda, com a sua caneta.`; }
      else { const era = m!.prometido; m!.prometido = undefined; confia(v, m, era ? -30 : -15); if (m!.conf < 20) { sair(v, a, m!); t = `${n} saiu no fim do mês. Levou a caneca.`; } else t = `${n} disse que entendia. Entendeu mesmo, e passou a sair às seis em ponto.`; } break; }
    case 'familia': if (op === 1) { m!.conf = clamp(m!.conf + 8); laco70(v, m!.p, -4); t = 'O trabalho andou. O resto da mesa pediu para trocar de lugar.'; } else { laco70(v, m!.p, 5); t = `Vocês puseram um pote na mesa: quem fala da agência paga uma moeda. No primeiro mês, deu para um jantar.`; } break;
    case 'proposta': if (op === 0) { paga(9000); confia(v, m, 12); t = `${n} ficou. Pediu também a máquina de café.`; } else { if (m!.p) laco70(v, m!.p, 3); sair(v, a, m!); t = `${n} se despediu com bolo. O bolo era bom.`; } break;
    case 'caixa': if (op === 0) { const x = Math.max(0, -a.caixa); gastar70(v, 'Dinheiro posto na agência', x); a.caixa += x; t = 'A viagem de férias virou aluguel de sala.'; }
      else if (op === 2 && a.eq.length) { const u = a.eq[a.eq.length - 1]; if (u.p) laco70(v, u.p, -10); a.eq.forEach(y => { y.conf = clamp(y.conf - 5); }); sair(v, a, u); t = `${u.g.nome} ouviu até o fim e perguntou se podia levar a planta. Podia.`; }
      else { retirar(v, 0); a.eq.forEach(y => { y.conf = clamp(y.conf - 12); }); t = 'Você parou de tirar dinheiro. A equipe disse que esperava, cada um com uma cara.'; } break;
    case 'pressao': { a.ja[`pressao:${a.grande?.id}`] = v.t; const l = pressoes71(v), p = l[op < 0 ? l.length - 1 : op] ?? l[l.length - 1]; if (p.custo) gastar70(v, 'Segurança de casa', mil(v, p.custo)); if (p.laco) laco70(v, p.q, p.laco); v.mente.estresse = clamp(v.mente.estresse + p.e); t = p.t; break; }
  }
  a.ult = [t, ...a.ult].slice(0, 8);
  return t;
}
function retirar(v: Vida, n: number): void { const a = v.agencia71!, e = v.trabalho.atual; a.nivel = n; a.ret = RETIRADAS71[n] ? mil(v, RETIRADAS71[n]) : 0; if (e && dono(v)) e.salario = a.ret; }

/** Só quem trabalha aqui, só para lugares que existem. */
const limpo = (a: Agencia71, onde: Record<string, string>) => Object.entries(onde ?? {}).filter(([id, x]) => (id === 'eu' || membro(a, id)) && (x === 'gr' ? !!capitulo71(a) : /^c\d$/.test(x) && !!a.casos[+x.slice(1)]));

/** As saídas do último capítulo: o que cada uma promete depende das provas que há na cortiça. */
export function finais71(v: Vida): { f: Fim71; rotulo: string; ef: string }[] {
  const g = v.agencia71?.grande, d = g && grande71(g.id); if (!g || !d) return [];
  return d.fim.map(f => { const forte = f.vendido || g.provas >= 2, [, rep, k] = forte || !f.mau ? f.bom : f.mau;
    return { f, rotulo: textoGrande71(v, g, f.r), ef: [textoGrande71(v, g, forte ? f.diz : f.dizMau ?? f.diz), k > 0 ? `entram ${fmt(mil(v, k * 1000))} no caixa` : k < 0 ? `saem ${fmt(mil(v, -k * 1000))} do caixa` : '', rep >= 10 ? 'o nome da agência sobe muito' : rep > 0 ? 'o nome sobe um pouco' : rep <= -10 ? 'o nome cai muito' : 'o nome cai um pouco'].filter(Boolean).join('; ') }; });
}
function acabar(v: Vida, bom: number, texto: string): void {
  const a = v.agencia71!, g = a.grande!, d = grande71(g.id)!;
  a.grandes.push({ id: g.id, t: v.t, bom, texto }); a.grande = undefined; a.ult = [texto, ...a.ult];
  escrever(v, { texto: `${d.nome}, o caso grande da sua agência: ${texto.charAt(0).toLowerCase()}${texto.slice(1)}`, relevancia: bom === 2 ? 'marco' : 'biografia', tema: 'trabalho', tom: bom === 2 ? 'bom' : bom ? 'neutro' : 'ruim', escolha: true });
}

/* ------------------------------------------------------------------ agir */

export function dispAgencia71(v: Vida, op: OpAgencia71): Veredito {
  if (!dono(v)) return bloqueio('requisito', 'Só para quem é dono de agência de detetives.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Da prisão, a equipe se vira sem você.');
  const a = v.agencia71;
  if (op.acao === 'abrir') return a ? bloqueio('impossivel', 'O caixa já está aberto.') : podePagar70(v, mil(v, APORTE));
  if (!a) return bloqueio('requisito', 'Abra primeiro o caixa da agência.');
  switch (op.acao) {
    case 'por': return podePagar70(v, mil(v, APORTE));
    case 'tirar': return a.caixa >= mil(v, APORTE) ? PERMITIDO : bloqueio('requisito', 'O caixa não tem tudo isso.');
    case 'retirada': return RETIRADAS71[op.n] === undefined ? bloqueio('impossivel', 'Essa retirada não existe.') : op.n === a.nivel ? bloqueio('impossivel', 'É a de agora.') : PERMITIDO;
    case 'contratar': return a.eq.length >= EQUIPE_MAX71 ? bloqueio('incompativel', `Na sala cabem ${EQUIPE_MAX71} pessoas e você.`) : candidatos71(v).some(c => c.id === op.id) ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa não está disponível.');
    case 'dispensar': return membro(a, op.id) ? PERMITIDO : bloqueio('impossivel', 'Não trabalha aqui.');
    case 'rodar': return a.rodou ? bloqueio('incompativel', 'A rodada deste ano já foi.') : a.ev || a.grande?.pronto ? bloqueio('requisito', 'Falta uma decisão antes.') : !a.casos.length || limpo(a, op.onde).length ? PERMITIDO : bloqueio('requisito', 'Escolha quem vai para onde.');
    case 'grande': return grandeNaPorta71(v) ? PERMITIDO : bloqueio('impossivel', 'Ninguém trouxe um caso desses.');
    case 'evento': { const o = eventoAg71(v)?.ops[op.op]; return !o ? bloqueio('impossivel', 'Isso já se resolveu.') : o.nao ? bloqueio('requisito', o.nao) : a.ev!.id === 'caixa' && op.op === 0 ? podePagar70(v, Math.max(0, -a.caixa)) : a.ev!.id === 'pressao' && pressoes71(v)[op.op]?.custo ? podePagar70(v, mil(v, pressoes71(v)[op.op].custo!)) : PERMITIDO; }
    default: { const g = a.grande; if (!('op' in op) || !g?.pronto) return bloqueio('impossivel', 'O capítulo ainda não fechou.'); return g.cap === 3 ? (finais71(v)[op.op] ? PERMITIDO : bloqueio('impossivel', 'Essa saída não existe.')) : grande71(g.id)?.caps[g.cap].ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Essa saída não existe.'); }
  }
}
function fazerAgencia71(v: Vida, op: OpAgencia71): string {
  if (!podeTentar(dispAgencia71(v, op))) return '';
  if (op.acao === 'abrir') {
    const x = mil(v, APORTE); gastar70(v, 'Dinheiro posto na agência', x);
    v.agencia71 = { desde: v.t, caixa: x, ret: 0, nivel: 0, eq: [], eu: { cans: 0 }, t: v.t, casos: [], onde: {}, ult: [], entrou: 0, livros: [], grandes: [], ja: {}, vermelho: 0, n: 0 };
    retirar(v, 2); prepararAno(v);
    escrever(v, { texto: 'A agência de detetives ganhou caixa próprio, folha de pagamento e três mesas vazias.', relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true });
    return 'O caixa da agência está aberto. Há três casos na mesa e lugar para quatro pessoas.';
  }
  const a = v.agencia71!;
  switch (op.acao) {
    case 'por': { const x = mil(v, APORTE); gastar70(v, 'Dinheiro posto na agência', x); a.caixa += x; if (a.caixa >= 0 && a.ev?.id === 'caixa') a.ev = undefined; return `Você pôs ${fmt(x)} no caixa da agência.`; }
    case 'tirar': { const x = mil(v, APORTE); gastar70(v, 'Dinheiro tirado da agência', -x); a.caixa -= x; return `Você tirou ${fmt(x)} do caixa da agência.`; }
    case 'retirada': retirar(v, op.n); return op.n ? `A sua retirada agora é de ${fmt(a.ret)} por mês.` : 'Você parou de tirar dinheiro da agência.';
    case 'contratar': { const c = candidatos71(v).find(x => x.id === op.id)!, { de: _de, ...m } = c; a.eq.push(m); if (m.p) laco70(v, m.p, 4); escrever(v, { texto: `${m.g.nome} entrou para a agência de detetives.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'bom', escolha: true, pessoas: m.p ? [m.p] : undefined }); return `${m.g.nome} aceitou e pediu a mesa da janela.`; }
    case 'dispensar': { const m = membro(a, op.id)!; sair(v, a, m); a.eq.forEach(y => { y.conf = clamp(y.conf - 4); }); if (m.p) laco70(v, m.p, -10); return `${m.g.nome} arrumou a mesa em dez minutos. ${m.p ? 'O próximo encontro de vocês vai ser estranho.' : 'Deixou a planta.'}`; }
    case 'rodar': a.onde = Object.fromEntries(limpo(a, op.onde)); return rodar(v, false).join(' ');
    case 'grande': { const id = grandeNaPorta71(v)!, d = grande71(id)!, r = rngDe(v.id, id, 'gente71'), us = new Set([v.eu.nome, ...a.eq.map(m => m.g.nome)]), pais = paisDaVida(v), ano = anoDe(v.t);
      a.grande = { id, t: v.t, ano, gente: { x: gente70(r, pais, ano, d.idade, us), f: gente70(r, pais, ano, d.testemunha, us) }, m: 'você', cap: 0, pts: [0, 0, 0], provas: 0, cartas: [] };
      escrever(v, { texto: `A sua agência aceitou um caso grande: ${d.nome}.`, relevancia: 'biografia', tema: 'trabalho', escolha: true }); return `${d.nome}: a pasta está na cortiça. São quatro capítulos.`; }
    case 'evento': return resolver(v, op.op);
    default: {
      if (!('op' in op)) return '';
      const g = a.grande!, d = grande71(g.id)!;
      if (g.cap === 3) { const { f } = finais71(v)[op.op], forte = f.vendido || g.provas >= 2, [t, rep, k] = forte || !f.mau ? f.bom : f.mau, s = textoGrande71(v, g, t); if (k) a.caixa += Math.sign(k) * mil(v, Math.abs(k) * 1000); nomeNaPraca(v, rep); a.eq.forEach(m => { m.conf = clamp(m.conf + (f.vendido ? -20 : forte ? 10 : 0)); }); acabar(v, f.vendido ? 0 : forte ? 2 : 1, s); return s; }
      const o = d.caps[g.cap].ops[op.op]; if (o.custo) a.caixa -= mil(v, o.custo); if (o.prova) g.provas += 1; if (o.rep) nomeNaPraca(v, o.rep); if (o.conf) a.eq.forEach(m => { m.conf = clamp(m.conf + o.conf!); });
      g.cartas.push([g.cap, op.op]); g.cap += 1; g.pts = [0, 0, 0]; g.pronto = undefined; const s = textoGrande71(v, g, o.t); a.ult = [s, ...a.ult].slice(0, 8); return s;
    }
  }
}
registrarExtra38(['agencia71'], dispAgencia71, fazerAgencia71);

/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => {
  const a = v.agencia71; if (!a) return;
  if (!dono(v)) {
    // Deixou a profissão: a agência fecha, e o que há no caixa volta (ou se paga, até onde a conta alcança).
    const x = Math.round(a.caixa); if (x > 0) gastar70(v, 'Caixa da agência', -x); else if (x < 0) gastar70(v, 'Dívidas da agência', Math.min(-x, Math.max(0, v.financas.conta)));
    escrever(v, { texto: `A agência de detetives fechou.${a.eq.length ? ` ${nomesDe(a, a.eq.map(m => m.id)).join(', ').replace(/, ([^,]*)$/, ' e $1')} ${a.eq.length > 1 ? 'levaram' : 'levou'} a cortiça.` : ''}${a.grande ? ` A pasta "${grande71(a.grande.id)?.nome}" foi entregue a quem a trouxe.` : ''}${x > 0 ? ` O caixa, ${fmt(x)}, voltou para você.` : ''}`, relevancia: 'biografia', tema: 'trabalho' });
    v.agencia71 = undefined; return;
  }
  for (const m of [...a.eq]) if (m.p) {
    const p = viva70(v, m.p); if (!p || p.municipioId && p.municipioId !== v.moradia.municipioId && idadePessoa(v, p) < 90) { sair(v, a, m); a.ult = [`${m.g.nome} não trabalha mais na agência.${p ? ' Mudou de cidade.' : ' A mesa ficou como estava.'}`, ...a.ult]; } else { m.g.nome = p.nome; m.g.idade = idadePessoa(v, p); }
  } else m.g.idade += 1;
  if (a.ev) resolver(v, -1);
  if (a.grande?.pronto) {
    const g = a.grande;
    if (g.cap < 3) { const ops = grande71(g.id)!.caps[g.cap].ops, k = ops.findIndex(o => !o.prova); g.cartas.push([g.cap, Math.max(0, k)]); g.cap += 1; g.pts = [0, 0, 0]; g.pronto = undefined; }
    else acabar(v, 1, `Ninguém decidiu a tempo o que fazer com as provas. ${g.gente.x.nome} levou a caixa para casa.`);
  }
  if (!a.rodou) { const l = rodar(v, true); a.ult = ['Você não organizou o ano. Cada um foi para onde achou melhor.', ...l]; }
  if (a.grande && v.t - a.grande.t >= PRAZO71 * 12) acabar(v, 1, `Oito anos, e o caso parou no capítulo ${a.grande.cap + 1}. ${a.grande.gente.x.nome} veio buscar a caixa e agradeceu, o que foi pior.`);
  const sala = salaAno71(v), folha = folhaAno71(a), ret = a.ret * 12; a.caixa = Math.round(a.caixa - sala - folha - ret);
  a.livros = [...a.livros, { ano: anoDe(v.t) - 1, entrou: a.entrou, folha, sala, ret, saldo: a.caixa }].slice(-12); a.n += 1;
  if (a.caixa < 0) {
    a.vermelho += 1;
    if (a.vermelho >= 3) { a.eq.forEach(m => { if (m.p) laco70(v, m.p, -3); }); const n = nomesDe(a, a.eq.map(m => m.id)); a.eq = []; retirar(v, 0); a.caixa = 0; a.vermelho = 0; nomeNaPraca(v, -10); a.ev = undefined; a.ult = [`Três anos no vermelho. ${n.length ? `${n.join(', ').replace(/, ([^,]*)$/, ' e $1')} ${n.length > 1 ? 'procuraram' : 'procurou'} outro emprego, ` : ''}${n.length ? 'o' : 'O'} banco ficou com os móveis, e você ficou com a chave.`, ...a.ult]; escrever(v, { texto: 'A agência de detetives perdeu a equipe e os móveis. Ficou a placa na porta.', relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' }); }
    else if (!a.ev) a.ev = { id: 'caixa' };
  } else a.vermelho = 0;
  prepararAno(v);
});
ESPERAS58.push(v => {
  const a = v.agencia71; if (!a || !dono(v) || v.justica?.prisao) return undefined;
  const e = eventoAg71(v); if (e) return { id: `agencia71:${a.ev!.id}:${a.n}`, titulo: e.titulo, onde: 'Trabalho › Agência' };
  if (a.grande?.pronto) return { id: `agencia71:cap:${a.grande.id}:${a.grande.cap}`, titulo: `${grande71(a.grande.id)?.nome}: um capítulo fechou`, onde: 'Trabalho › Agência' };
  // O prazo apertou, e a rodada deste ano ainda não saiu: avisa uma vez por folga, e outra no último ano.
  const p = prazoGrande71(v); if (!p || !p.aperta || a.rodou || p.folga < 0) return undefined;
  const nome = grande71(a.grande!.id)?.nome, caps = p.faltam === 1 ? 'falta o último capítulo' : `faltam ${p.faltam} capítulos`;
  return { id: `agencia71:prazo:${a.grande!.id}:${p.rodadas === 1 ? 'fim' : p.folga}`, titulo: p.rodadas === 1 ? `${nome}: é o último ano para fechar` : `${nome}: ${caps}, e o prazo acaba em ${p.fim}`, onde: 'Trabalho › Agência' };
});
