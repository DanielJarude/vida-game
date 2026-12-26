/**
 * VIDA 71 · O HUMORISTA.
 *
 *   o caderno    piadas que nascem dos fatos desta vida (`dados/piadas71`). Guarda só o id, a pessoa e o quanto foi lapidada.
 *   a noite      escolher a ordem, contar uma a uma, ouvir a sala. No máximo duas por ano; o resto da agenda é o salário.
 *   em casa      escrever, cortar palavras, pedir licença a quem aparece nas piadas (duas noites livres por ano).
 *   os degraus   palco aberto → festas → turnê → a gravação (especial, disco ou programa de rádio, conforme a época).
 *
 * O dinheiro: a noite jogada paga cachê; as outras datas são o salário de quem vive disso (ocupação da trilha `comedia`).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { ocupacao } from '../dados/ocupacoes';
import { cidadesDoPais } from '../dados/lugares';
import { sortearSobrenome } from '../dados/nomes';
import { paisDaVida } from '../mundo/vida';
import { contratar } from '../sistemas/trabalho';
import { registrarMotivoDoNome, somarAoNome } from '../sistemas/notoriedade';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { gastar70, humor70, laco70, podePagar70, preco70 } from '../v70/efeitos70';
import { gente70, type Gente70 } from '../v70/dados/molde70';
import { marcarVisto53, pesoDaNovidade53 } from '../v53/vistos53';
import { sortear71 } from './retrato71';
import { fatos71, idadeDe71, type Fatos71 } from './dados/contexto71';
import { aindaVale71, alvo71, ASSUNTOS71, piada71, possiveis71, type Piada71 } from './dados/piadas71';
import { EVENTOS71, SALAS71, type Evento71, type Sala71 } from './dados/salas71';
import { CASOS_H71, type C71, type CasoH71, type Muda71, type Saida71 } from './dados/casosHumor71';

/** k: a piada (`id` ou `id@pessoa`); i: a idade de quem aparece quando foi escrita; lap: o quanto foi cortada; v: vezes contada. */
export interface Caderno71 { k: string; i: number; lap: number; v: number }
export interface Data71 { s: string; nome: string; cid?: string; ev?: string; q?: string; nota?: number; saiu?: true }
export interface Show71 { d: number; ids: string[]; i: number; temp: number; res: { k: string; nota: number; p: string }[]; dito?: string; ev?: true; evFeito?: true; vaia?: true }
export interface CasoAberto71 { id: string; p?: string; k?: string; op?: number; texto?: string }
export interface Humor71 {
  desde: number; rep: number; n: number; livres: number; caderno: Caderno71[]; fora: string[]; lic: string[];
  mestre: Gente70; rival: Gente70; datas: Data71[]; casos: CasoAberto71[]; show?: Show71; ultimo?: { d: number; res: Show71['res']; nota: number; saiu?: true; ganho: number };
  noites: { t: number; s: string; nota: number }[]; gravou: { t: number; nota: number; nome: string }[]; escreveu?: string; ano?: string;
}
export type OpHumor71 =
  | { o: 'humor71'; acao: 'comecar' | 'contar' | 'trocar' | 'fechar' | 'viver' | 'estrada' | 'parar' }
  | { o: 'humor71'; acao: 'subir'; d: number; ids: string[] }
  | { o: 'humor71'; acao: 'evento' | 'vaia'; op: number }
  | { o: 'humor71'; acao: 'caso'; id: string; op: number }
  | { o: 'humor71'; acao: 'escrever' | 'cortar' | 'riscar'; k: string }
  | { o: 'humor71'; acao: 'licenca'; quem: string };

export const LIVRES71 = 2, NO_CADERNO71 = 40, TETO_LAP71 = 21;
const lim = (x: number) => Math.max(0, Math.min(100, x));
const media = (l: number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0);
const oc = (v: Vida) => v.trabalho.atual?.ocupacaoId;
export const viveDoHumor71 = (v: Vida): boolean => oc(v) === 'humorista' || oc(v) === 'humorista_turne';
/** Quantas noites, e que nome, abrem cada degrau. */
export const PEDE71 = [{ rep: 0, n: 0 }, { rep: 26, n: 2 }, { rep: 46, n: 6 }, { rep: 64, n: 10 }] as const;
export const nivelHumor71 = (h: Humor71): 0 | 1 | 2 | 3 => PEDE71.reduce<number>((k, p, i) => (h.rep >= p.rep && h.noites.length >= p.n ? i : k), 0) as 0 | 1 | 2 | 3;
export const nomeNaPraca71 = (x: number): string => (x >= 80 ? 'Seu nome enche teatro' : x >= 64 ? 'Já repetem as suas frases na rua' : x >= 46 ? 'Chamam você de longe' : x >= 26 ? 'Já lembram de você' : 'Pouca gente ouviu falar de você');
const preso = (v: Vida) => !!v.justica?.prisao;

/* ------------------------------------------------------------------ o caderno */

export const vale71 = (f: Fatos71, k: Caderno71): boolean => {
  const p = piada71(k.k);
  return !!p && aindaVale71(f, k.k, k.i);
};
export const textoDaPiada71 = (f: Fatos71, k: Caderno71): string => { const p = piada71(k.k); return p ? p.x(f, alvo71(f, k.k) as Pessoa, k.i) : ''; };
export const forca71 = (k: Caderno71): number => (piada71(k.k)?.f ?? 0) + k.lap;
/** O que dá para escrever agora e ainda não está no caderno (as que voltam pedem as outras duas). */
function novas(f: Fatos71, h: Humor71): string[] {
  const tem = new Set(h.caderno.filter(c => vale71(f, c)).map(c => c.k.split('@')[0])), ja = new Set([...h.caderno.map(c => c.k), ...h.fora]);
  return possiveis71(f).filter(k => { const p = piada71(k)!; return !ja.has(k) && (p.s !== 'turne' || nivelHumor71(h) >= 2) && (!p.pede || p.pede.every(x => tem.has(x))); });
}
const nova71 = (f: Fatos71, k: string): Caderno71 => { const a = alvo71(f, k); return { k, i: a ? idadeDe71(f, a) : 0, lap: 0, v: 0 }; };
export interface Assunto71 { s: string; deixa: string; ks: string[] }
/** Os assuntos da semana em casa: dois, cada um com até três jeitos de contar. Puro. */
export function assuntos71(v: Vida, f = fatos71(v)): Assunto71[] {
  const h = v.humor71;
  if (!h || h.livres < 1 || h.caderno.length >= NO_CADERNO71) return [];
  const grupos = new Map<string, string[]>();
  for (const k of novas(f, h)) { const g = `${piada71(k)!.s}@${k.split('@')[1] ?? ''}`; grupos.set(g, [...(grupos.get(g) ?? []), k]); }
  const r = rngDe(v.id, 'assunto71', v.t, h.livres), out: Assunto71[] = [], resto = [...grupos.entries()];
  while (out.length < 2 && resto.length) {
    const pesos = resto.map(([g, ks]) => (g.startsWith('volta') ? 4 : g.includes('@') && g.split('@')[1] ? 1.6 : 1) * Math.max(...ks.map(k => pesoDaNovidade53(v, '71piada', k.split('@')[0]))));
    let x = r.next() * pesos.reduce((a, b) => a + b, 0), j = 0;
    while (j < resto.length - 1 && x >= pesos[j]) { x -= pesos[j]; j++; }
    const [[g, ks]] = resto.splice(j, 1);
    out.push({ s: g, deixa: ASSUNTOS71[g.split('@')[0]](f, alvo71(f, ks[0])), ks: [...ks].sort((a, b) => pesoDaNovidade53(v, '71piada', b.split('@')[0]) - pesoDaNovidade53(v, '71piada', a.split('@')[0])).slice(0, 3) });
  }
  return out;
}
/** Quem aparece no caderno e ainda não deixou. */
export function semLicenca71(v: Vida, f = fatos71(v)): Pessoa[] {
  const h = v.humor71;
  if (!h) return [];
  const ids = new Set(h.caderno.filter(c => piada71(c.k)?.cita && vale71(f, c)).map(c => c.k.split('@')[1]).filter(Boolean));
  return [...ids].filter(id => !h.lic.includes(id)).map(id => v.pessoas[id]).filter((p): p is Pessoa => !!p?.vivo);
}

/* ------------------------------------------------------------------ as datas do ano */

export const sala71 = (id: string): Sala71 => SALAS71.find(s => s.id === id)!;
export const salasDoNivel71 = (f: Fatos71, n: number): Sala71[] => SALAS71.filter(s => s.nivel === n && f.ano >= (s.desde ?? 0) && f.ano <= (s.ate ?? 9999) && (!s.quando || s.quando(f)));
export const cache71 = (v: Vida, s: Sala71): number => (s.paga ? preco70(v, s.paga * (0.7 + (v.humor71?.rep ?? 0) / 160)) : 0);
const gravaDeNovo = (v: Vida, h: Humor71) => !h.gravou.length || v.t - h.gravou[h.gravou.length - 1].t >= 36;

function novaData(v: Vida, f: Fatos71, h: Humor71, n: number, k: number, usadas: string[]): Data71 | undefined {
  const r = rngDe(v.id, 'data71', v.t, k), pais = paisDaVida(v);
  const s = sortear71(v, 'sala', salasDoNivel71(f, n).filter(x => !usadas.includes(x.id)).map(x => ({ id: x.id, peso: x.peso })), f, r) ?? salasDoNivel71(f, n).filter(x => !usadas.includes(x.id))[0];
  if (!s) return undefined;
  const sala = sala71(s.id), outras = cidadesDoPais(pais).filter(m => m.id !== v.moradia.municipioId && (sala.id !== 'interior' || m.perfil === 'pequena') && (sala.id !== 'capital' || m.perfil === 'metropole'));
  const cid = sala.id === 'natal' ? v.eu.municipioNatal : sala.fora && outras.length ? r.pick(outras).id : v.moradia.municipioId;
  const nomeCid = sala.id === 'natal' ? f.natal : sala.fora && outras.length ? outras.find(m => m.id === cid)!.nome : f.cidade;
  const perto = sala.id === 'natal' || sala.nivel === 3 || !sala.fora;
  const citaveis = perto ? h.caderno.filter(c => piada71(c.k)?.cita && vale71(f, c)).map(c => c.k.split('@')[1]).filter(Boolean) : [];
  const q = citaveis.length && r.chance(sala.nivel === 3 ? 1 : 0.4) ? r.pick(citaveis) : undefined;
  const ev = sortear71(v, 'noite', EVENTOS71.filter(e => e.quando(f, sala, !!q)).map(e => ({ id: e.id, peso: e.peso })), f, r)?.id;
  return { s: sala.id, nome: sala.nome.replace('{s}', sortearSobrenome(r, pais)).replace('{c}', nomeCid), ...(sala.fora ? { cid } : {}), ...(ev ? { ev } : {}), ...(q ? { q } : {}) };
}
function abrirAno(v: Vida, h: Humor71): void {
  const f = fatos71(v), n = nivelHumor71(h);
  h.livres = LIVRES71; h.casos = []; h.escreveu = undefined; h.show = undefined; h.ultimo = undefined;
  const alto = n === 3 && !gravaDeNovo(v, h) ? 2 : n;
  const a = novaData(v, f, h, alto, 0, []), b = novaData(v, f, h, alto === 3 ? 2 : Math.max(0, alto - (alto > 0 && h.n % 2 ? 1 : 0)), 1, a ? [a.s] : []);
  h.datas = [b, a].filter((x): x is Data71 => !!x).sort((x, y) => sala71(x.s).nivel - sala71(y.s).nivel);
  const r = rngDe(v.id, 'casos71', v.t);
  for (let k = 0; k < (r.chance(0.55) ? 2 : 1); k++) {
    const cands = CASOS_H71.filter(c => !h.casos.some(x => x.id === c.id)).flatMap(c => { const m = montar(c, f, h, v.t); return m ? [{ id: c.id, peso: c.peso, regra: { espera: c.espera, unica: c.unica }, m }] : []; });
    const x = sortear71(v, 'humor', cands, f, r);
    if (x) h.casos.push({ id: x.id, ...(x.m.p ? { p: x.m.p.id } : {}), ...(x.m.k ? { k: x.m.k.k } : {}) });
  }
}
function montar(c: CasoH71, f: Fatos71, h: Humor71, t: number): C71 | undefined {
  const x: C71 = { f, h };
  if (c.k) { const ks = c.k(x).filter((k): k is Caderno71 => !!k && vale71(f, k)); if (!ks.length) return undefined; x.k = ks[t % ks.length]; }
  if (c.p) { const ps = c.p(x).filter((p): p is Pessoa => !!p?.vivo); if (!ps.length) return undefined; x.p = ps[t % ps.length]; }
  if (!x.k) x.k = h.caderno.filter(k => k.v > 0 && vale71(f, k)).sort((a, b) => b.v - a.v)[0];
  return !c.quando || c.quando(x) ? x : undefined;
}

/* ------------------------------------------------------------------ os casos */

const nomes = (c: C71, x: string): string => x.replace(/\{q\}/g, c.p?.nome ?? '').replace(/\{r\}/g, c.h.rival.nome).replace(/\{m\}/g, c.h.mestre.nome).replace(/\{k\}/g, c.k ? piada71(c.k.k)?.t ?? '' : '');
export interface CasoNaTela71 { id: string; t: string; sobre: string; x: string; p?: Pessoa; feito?: string; ops: { op: number; r: string; ef: string }[] }
export function casosHumor71(v: Vida, f = fatos71(v)): CasoNaTela71[] {
  const h = v.humor71;
  return (h?.casos ?? []).flatMap(a => {
    const c = CASOS_H71.find(x => x.id === a.id), p = a.p ? v.pessoas[a.p] : undefined, k = h!.caderno.find(x => x.k === a.k);
    if (!c || (a.p && !p?.vivo && !a.texto) || (c.k && !k && !a.texto) || (a.id === 'patrao' && !f.agora && !a.texto)) return [];
    const x: C71 = { f, h: h!, p, k };
    return [{ id: a.id, t: nomes(x, c.t), sobre: nomes(x, c.sobre), x: a.texto ? '' : nomes(x, c.x(x)), p, ...(a.texto ? { feito: a.texto } : {}), ops: c.ops.map((s, op) => ({ s, op })).filter(({ s }) => !s.se || s.se(x)).map(({ s, op }) => ({ op, r: nomes(x, s.r), ef: efeito(v, x, s) })) }];
  });
}
function dizMuda(v: Vida, c: C71, m: Muda71): string {
  const o: string[] = [], k = c.k && piada71(c.k.k)?.t;
  if (m.d) o.push(m.d > 0 ? `recebe ${fmt(preco70(v, m.d))}` : `custa ${fmt(preco70(v, m.d))}`);
  if (m.livre && c.h.livres > 0) o.push('gasta uma noite livre');
  if (m.corta) o.push('a piada sai do caderno'); else if (m.lap && k) o.push(`"${k}" ${m.lap > 0 ? 'melhora' : 'piora'}`);
  if (m.lic && c.p) o.push(`${c.p.nome} libera as piadas`);
  if (m.laco && c.p) o.push(`o laço com ${c.p.nome} ${m.laco > 0 ? 'melhora' : 'piora'}`);
  if (m.rep) o.push(`seu nome ${m.rep > 0 ? 'sobe' : 'cai'}`);
  if (m.feliz) o.push(`o ânimo ${m.feliz > 0 ? 'sobe' : 'cai'}`);
  if (m.estresse) o.push(`o estresse ${m.estresse > 0 ? 'sobe' : 'cai'}`);
  return o.join(', ') || 'nada muda';
}
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const efeito = (v: Vida, c: C71, s: Saida71): string => (s.chance === undefined ? `${cap(dizMuda(v, c, s.m))}.` : `${Math.round(s.chance * 100)}% de chance: ${dizMuda(v, c, s.m)}. Senão, ${dizMuda(v, c, s.m2 ?? {})}.`);

/* ------------------------------------------------------------------ a noite */

export const presente71 = (v: Vida, d?: Data71): Pessoa | undefined => { const p = d?.q ? v.pessoas[d.q] : undefined; return p?.vivo ? p : undefined; };
export const evento71 = (v: Vida, d: Data71): Evento71 | undefined => { const e = EVENTOS71.find(x => x.id === d.ev); return e && (e.id !== 'conhecido' || presente71(v, d)) ? e : undefined; };
export const comNome71 = (v: Vida, d: Data71, x: string): string => x.replace(/\{q\}/g, presente71(v, d)?.nome ?? 'Alguém');
const APOS = (s: Sala71) => (s.quer <= 3 ? 1 : s.quer === 4 ? 2 : 3);

/** A nota de uma piada nesta sala, nesta hora, e a razão que pesou. O acaso é pequeno e não muda ao recarregar. */
export function avaliar71(v: Vida, h: Humor71, sh: Show71): { nota: number; p: string } {
  const c = h.caderno.find(x => x.k === sh.ids[sh.i])!, p = piada71(c.k)!, s = sala71(h.datas[sh.d].s), antes = sh.ids.slice(0, sh.i).map(k => k.split('@')[0]);
  const base = p.id, m: [number, string][] = [
    [s.tema[p.tema] ?? 0, `Piada de ${p.tema.toLowerCase()} não é para esta sala.`], [p.longa ? s.longa : 0, 'Comprida demais para esta sala.'], [p.ousa ? s.ousa : 0, s.olho ?? 'Riram olhando para o lado.']
  ];
  if (sh.i === 0) m.push([p.longa ? -10 : 8, 'Abrir com história comprida: ninguém conhece você ainda.']);
  if (p.longa && sh.i > 0 && sh.temp < 45) m.push([-10, 'A sala ainda estava fria para uma história.']);
  if (sh.i > 0 && piada71(sh.ids[sh.i - 1])?.tema === p.tema && !p.pede) m.push([-7, 'Duas do mesmo assunto, uma atrás da outra.']);
  if (p.pede) m.push(p.pede.every(x => antes.includes(x)) ? [44, ''] : [-26, 'Essa pedia as outras duas antes. Ninguém entendeu a volta.']);
  if (p.s === 'turne') m.push(!s.fora ? [-12, 'Piada de estrada para quem não saiu de casa.'] : sh.temp > 58 ? [26, ''] : [-18, 'Falar da cidade antes de a cidade gostar de você.']);
  if (sh.i === sh.ids.length - 1 && sh.i > 0 && forca71(c) >= 76) m.push([7, '']);
  if (c.v >= 4) m.push([-Math.min(18, (c.v - 3) * 4), 'Essa já rodou demais. Metade sabia o final.']);
  const r = rngDe(v.id, 'nota71', h.n, sh.i, base), nota = lim(Math.round(forca71(c) + m.reduce((t, a) => t + a[0], 0) + (sh.temp - 50) * 0.28 + r.next() * 10 - 5)), pior = [...m].sort((a, b) => a[0] - b[0])[0];
  return { nota, p: nota >= 74 ? (p.pede ? 'A volta chegou na hora certa. É assim que se fecha uma noite.' : 'Não mexa em nada.') : pior[0] <= -5 ? pior[1] : nota < 55 ? 'O final chega tarde. Corte umas palavras.' : 'Boa. Falta uma palavra melhor no fim.' };
}
export const VAIA71 = [
  { r: 'Dizer a verdade: está indo mal', ef: 'Metade de chance de virar a noite' }, { r: 'Agradecer e sair', ef: 'A noite acaba aqui' }
] as const;

export function dispHumor71(v: Vida, op: OpHumor71): Veredito {
  if (idade(v) < 18) return bloqueio('requisito', 'A partir dos 18 anos.');
  if (preso(v)) return bloqueio('incompativel', 'Na prisão, não.');
  const h = v.humor71;
  if (op.acao === 'comecar') return h ? bloqueio('requisito', 'Você já começou.') : PERMITIDO;
  if (!h) return bloqueio('impossivel', 'Você ainda não subiu num palco.');
  const sh = h.show, NOITE = bloqueio('requisito', 'Você está no meio de uma noite.');
  switch (op.acao) {
    case 'subir': {
      const d = h.datas[op.d];
      if (sh) return NOITE;
      if (!d) return bloqueio('impossivel', 'Essa data não existe.');
      if (d.nota !== undefined) return bloqueio('requisito', 'Essa noite já foi.');
      const quer = sala71(d.s).quer, f = fatos71(v), ks = new Set(h.caderno.filter(c => vale71(f, c)).map(c => c.k));
      return op.ids.length === quer && new Set(op.ids).size === quer && op.ids.every(k => ks.has(k)) ? PERMITIDO : bloqueio('requisito', `Escolha ${quer} piadas.`);
    }
    case 'contar': return !sh ? bloqueio('impossivel', 'Nenhuma noite em andamento.') : sh.ev || sh.vaia ? bloqueio('requisito', 'Resolva primeiro o que está acontecendo.') : sh.i < sh.ids.length ? PERMITIDO : bloqueio('requisito', 'Acabaram as piadas.');
    case 'trocar': return sh && !sh.ev && !sh.vaia && sh.i > 0 && sh.ids.length - sh.i > 1 ? PERMITIDO : bloqueio('requisito', 'Não há o que trocar agora.');
    case 'evento': return sh?.ev && (op.op === 0 || op.op === 1) ? PERMITIDO : bloqueio('impossivel', 'Já passou.');
    case 'vaia': return sh?.vaia && (op.op === 0 || op.op === 1) ? PERMITIDO : bloqueio('impossivel', 'Já passou.');
    case 'fechar': return sh && sh.i >= sh.ids.length && !sh.ev && !sh.vaia ? PERMITIDO : bloqueio('requisito', 'A noite ainda não acabou.');
    case 'caso': {
      const a = h.casos.find(x => x.id === op.id), c = casosHumor71(v).find(x => x.id === op.id);
      if (!a || !c?.ops.some(o => o.op === op.op)) return bloqueio('impossivel', 'Isso já passou.');
      if (a.texto) return bloqueio('requisito', 'Você já respondeu.');
      const s = CASOS_H71.find(x => x.id === op.id)!.ops[op.op], custo = Math.max(0, -Math.min(s.m.d ?? 0, s.m2?.d ?? 0));
      return podePagar70(v, custo ? preco70(v, custo) : 0);
    }
    case 'escrever': return sh ? NOITE : h.livres < 1 ? bloqueio('requisito', 'As noites livres do ano acabaram.') : assuntos71(v).some(a => a.ks.includes(op.k)) ? PERMITIDO : bloqueio('impossivel', 'O assunto passou.');
    case 'cortar': { const c = h.caderno.find(x => x.k === op.k); return sh ? NOITE : h.livres < 1 ? bloqueio('requisito', 'As noites livres do ano acabaram.') : !c || c.v < 1 ? bloqueio('requisito', 'Só se corta depois de ouvir a sala.') : c.lap >= TETO_LAP71 ? bloqueio('requisito', 'Essa não tem mais o que cortar.') : PERMITIDO; }
    case 'riscar': return sh ? NOITE : h.caderno.length <= 6 ? bloqueio('requisito', 'Sobrariam poucas para uma noite.') : h.caderno.some(x => x.k === op.k) ? PERMITIDO : bloqueio('impossivel', 'Essa não está no caderno.');
    case 'licenca': return sh ? NOITE : h.livres < 1 ? bloqueio('requisito', 'As noites livres do ano acabaram.') : semLicenca71(v).some(p => p.id === op.quem) ? PERMITIDO : bloqueio('requisito', 'Essa pessoa já ouviu.');
    case 'viver': return viveDoHumor71(v) ? bloqueio('requisito', 'Você já vive disso.') : sh ? NOITE : nivelHumor71(h) < 1 ? bloqueio('requisito', 'Primeiro, lembrem de você em duas ou três salas.') : v.trabalho.atual?.contrato === 'militar' || v.trabalho.atual?.contrato === 'eletivo' ? bloqueio('incompativel', 'O seu cargo não deixa.') : PERMITIDO;
    case 'estrada': return oc(v) !== 'humorista' ? bloqueio('requisito', 'Primeiro, viva do humor.') : sh ? NOITE : nivelHumor71(h) >= 2 ? PERMITIDO : bloqueio('requisito', 'Falta nome para encher teatro fora daqui.');
    case 'parar': return sh ? NOITE : PERMITIDO;
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}

/** O primeiro caderno: o que esta vida já tem para contar, com assuntos diferentes. */
function primeiroCaderno(v: Vida, f: Fatos71): Caderno71[] {
  const r = rngDe(v.id, 'caderno71'), out: string[] = [], vistos = new Map<string, number>();
  const todas = possiveis71(f).filter(k => !['volta', 'turne'].includes(piada71(k)!.s)).map(k => ({ k, x: r.next() * pesoDaNovidade53(v, '71piada', k.split('@')[0]) + (k.includes('@') ? 0.25 : 0) })).sort((a, b) => b.x - a.x);
  for (const teto of [1, 2, 9]) for (const { k } of todas) { const s = piada71(k)!.s; if (out.length < 8 && !out.includes(k) && (vistos.get(s) ?? 0) < teto) { out.push(k); vistos.set(s, (vistos.get(s) ?? 0) + 1); } }
  return out.map(k => nova71(f, k));
}
function comecar(v: Vida): void {
  const f = fatos71(v), r = rngDe(v.id, 'humor71'), pais = paisDaVida(v), ano = anoDe(v.t), us = new Set([v.eu.nome]);
  const h: Humor71 = { desde: v.t, rep: 8, n: 0, livres: LIVRES71, caderno: primeiroCaderno(v, f), fora: [], lic: [], mestre: gente70(r, pais, ano, r.int(58, 70), us), rival: gente70(r, pais, ano, clamp(idade(v) + r.int(-6, 6), 20, 60), us), datas: [], casos: [], noites: [], gravou: [] };
  for (const c of h.caderno) marcarVisto53(v, '71piada', c.k.split('@')[0], ano);
  v.humor71 = h;
  abrirAno(v, h);
}
function mudaNome(v: Vida, h: Humor71, n: number): void {
  h.rep = clamp(h.rep + n);
  const e = v.trabalho.atual;
  if (e && viveDoHumor71(v) && e.clientela !== undefined) e.clientela = clamp(e.clientela + Math.sign(n) * Math.min(6, Math.abs(n)));
}
function fecharNoite(v: Vida, h: Humor71, saiu: boolean): string {
  const sh = h.show!, d = h.datas[sh.d], s = sala71(d.s), m = media(sh.res.map(r => r.nota)), nota = Math.round(saiu ? m * 0.7 : sh.temp * 0.4 + m * 0.6), ganho = Math.round(cache71(v, s) * (saiu ? 0.5 : 1));
  if (ganho) gastar70(v, 'Cachê do humor', -ganho);
  h.show = undefined; h.n++; d.nota = nota; if (saiu) d.saiu = true;
  h.ultimo = { d: sh.d, res: sh.res, nota, ganho, ...(saiu ? { saiu: true } : {}) };
  h.noites = [...h.noites, { t: v.t, s: d.s, nota }].slice(-80);
  // Quanto maior a sala, mais ela espera: o mesmo riso que faz nome num bar só mantém o nome num teatro.
  mudaNome(v, h, Math.round(clamp((nota - [50, 60, 70, 74][nivelHumor71(h)]) * 0.36, -7, 11)));
  humor70(v, { feliz: nota >= 70 ? 5 : nota >= 52 ? 1 : -4, estresse: nota >= 70 ? -2 : nota < 40 ? 4 : 0 });
  if (s.nivel === 3) {
    h.gravou.push({ t: v.t, nota, nome: s.nome });
    if (nota >= 62) somarAoNome(v, 'arte', Math.round((nota - 50) / 2));
    escrever(v, { texto: nota >= 62 ? `Gravou ${s.nome.charAt(0).toLowerCase()}${s.nome.slice(1)}, e no dia seguinte repetiam as suas piadas na rua.` : `Gravou ${s.nome.charAt(0).toLowerCase()}${s.nome.slice(1)}. Foi ao ar tarde da noite, e pouca gente viu.`, relevancia: 'marco', tema: 'trabalho', tom: nota >= 62 ? 'bom' : 'neutro' });
  } else if (h.noites.length === 1) escrever(v, { texto: `Subiu num palco pela primeira vez para fazer rir: ${d.nome}. ${nota >= 60 ? 'Riram.' : nota >= 42 ? 'Riram em algumas partes.' : 'Deu para ouvir o gelo derreter.'}`, relevancia: 'biografia', tema: 'trabalho', tom: nota >= 52 ? 'bom' : 'neutro', escolha: true });
  return saiu ? 'Você saiu pela porta dos fundos.' : nota >= 70 ? 'A sala ficou de pé.' : nota >= 52 ? 'Teve noite aí dentro. Não a noite toda.' : 'Bateram palma para a luz acender.';
}

export function fazerHumor71(v: Vida, op: OpHumor71): string {
  if (op.acao === 'comecar') { comecar(v); return `${v.humor71!.mestre.nome} anotou o seu nome na lista. "Traz o caderno e chega cedo."`; }
  const h = v.humor71!, sh = h.show;
  switch (op.acao) {
    case 'subir': h.show = { d: op.d, ids: [...op.ids], i: 0, temp: sala71(h.datas[op.d].s).n0, res: [] }; h.ultimo = undefined; return 'A luz acendeu em você.';
    case 'contar': {
      const d = h.datas[sh!.d], s = sala71(d.s), k = sh!.ids[sh!.i], c = h.caderno.find(x => x.k === k)!, p = piada71(k)!, a = avaliar71(v, h, sh!);
      sh!.temp = lim(sh!.temp * 0.5 + a.nota * 0.5); sh!.res.push({ k, nota: a.nota, p: a.p }); sh!.i++; sh!.dito = undefined; c.v++;
      const id = k.split('@')[1];
      // Quem foi citado sente: mais ainda sentado na sala, e mais ainda numa gravação.
      if (p.cita && id && v.vinculos[id]) { const lic = h.lic.includes(id), aqui = d.q === id; laco70(v, id, lic ? (aqui ? 3 : 1) : s.nivel === 3 ? -9 : aqui ? -7 : -3); }
      sh!.vaia = sh!.temp < 27 ? true : undefined;
      if (!sh!.evFeito && sh!.i === APOS(s) && !sh!.vaia && evento71(v, d)) sh!.ev = true;
      return '';
    }
    case 'trocar': { const i = sh!.i; [sh!.ids[i], sh!.ids[i + 1]] = [sh!.ids[i + 1], sh!.ids[i]]; sh!.dito = undefined; return ''; }
    case 'evento': {
      const d = h.datas[sh!.d], l = evento71(v, d)!.ops[op.op], bem = l.ok >= 1 || rngDe(v.id, 'lance71', h.n, op.op).chance(Math.min(0.95, l.ok + (sh!.temp - 50) / 250)), [n, t] = bem ? l.bom : l.mau ?? l.bom;
      sh!.ev = undefined; sh!.evFeito = true; sh!.temp = lim(sh!.temp + n); sh!.dito = comNome71(v, d, t);
      return '';
    }
    case 'vaia': {
      if (op.op === 1) return fecharNoite(v, h, true);
      const ok = rngDe(v.id, 'vaia71', h.n, sh!.i).chance(0.5);
      sh!.vaia = undefined; sh!.temp = ok ? 56 : 14; sh!.dito = ok ? '"Calma, gente. Eu também estou ouvindo." Um riu. Depois outro. A vaia perdeu o fôlego.' : '"Está ruim, né?" Concordaram, em coro.';
      return '';
    }
    case 'fechar': return fecharNoite(v, h, false);
    case 'caso': {
      const a = h.casos.find(x => x.id === op.id)!, s = CASOS_H71.find(x => x.id === op.id)!.ops[op.op], f = fatos71(v), c: C71 = { f, h, p: a.p ? v.pessoas[a.p] : undefined, k: h.caderno.find(x => x.k === a.k) };
      const bem = s.chance === undefined || rngDe(v.id, 'caso71', v.t, op.id, op.op).chance(s.chance), m = bem ? s.m : s.m2 ?? {}, texto = nomes(c, bem ? s.t : s.t2 ?? s.t);
      if (m.d) gastar70(v, 'Humor', m.d > 0 ? -preco70(v, m.d) : preco70(v, m.d));
      if (m.rep) mudaNome(v, h, m.rep);
      if (m.livre) h.livres = Math.max(0, h.livres + m.livre);
      if (c.p) { laco70(v, c.p.id, m.laco); if (m.lic && !h.lic.includes(c.p.id)) h.lic.push(c.p.id); }
      if (c.k) { if (m.corta) { h.caderno = h.caderno.filter(x => x !== c.k); h.fora.push(c.k.k); } else if (m.lap) c.k.lap = Math.max(-14, Math.min(TETO_LAP71, c.k.lap + m.lap)); }
      humor70(v, { feliz: m.feliz, estresse: m.estresse });
      a.op = op.op; a.texto = texto;
      return texto;
    }
    case 'escrever': { const f = fatos71(v); h.caderno.unshift(nova71(f, op.k)); h.livres--; h.escreveu = op.k; marcarVisto53(v, '71piada', op.k.split('@')[0], f.ano); return `"${piada71(op.k)!.t}" entrou no caderno.`; }
    case 'cortar': { const c = h.caderno.find(x => x.k === op.k)!; c.lap = Math.min(TETO_LAP71, c.lap + 7); h.livres--; return `Você cortou palavras de "${piada71(op.k)!.t}". Ficou mais forte.`; }
    case 'riscar': h.caderno = h.caderno.filter(x => x.k !== op.k); h.fora = [...h.fora, op.k].slice(-60); return `Você riscou "${piada71(op.k)!.t}".`;
    case 'licenca': {
      const p = v.pessoas[op.quem], x = v.vinculos[op.quem]; h.livres--;
      if (x.proximidade < 25 || x.tensao > 65) { laco70(v, op.quem, -2); return `${p.nome} ouviu e disse que preferia que não. Do jeito que vocês andam, era de esperar.`; }
      h.lic.push(op.quem); laco70(v, op.quem, 4);
      return `${p.nome} riu na parte errada e deixou.`;
    }
    case 'viver': case 'estrada': {
      const alvo = op.acao === 'viver' ? 'humorista' : 'humorista_turne', e = contratar(v, rngDe(v.id, 'viver71', v.t), ocupacao(alvo), 'oportunidade');
      e.empregador = 'a própria agenda'; if (e.clientela !== undefined) e.clientela = clamp(Math.max(e.clientela, h.rep * 0.7));
      return op.acao === 'viver' ? 'Agora é disso que você vive. A sua agenda é um papel na geladeira.' : 'Você passou a viver na estrada, de teatro em teatro.';
    }
    case 'parar': { v.humor71 = undefined; escrever(v, { texto: `Guardou o caderno de piadas${h.noites.length ? ` depois de ${h.noites.length === 1 ? 'uma noite' : `${h.noites.length} noites`} de palco` : ''}.`, relevancia: 'biografia', tema: 'trabalho', escolha: true }); return 'O caderno foi para a gaveta. A gaveta continua contando.'; }
    default: return '';
  }
}
registrarExtra38(['humor71'], dispHumor71, fazerHumor71);

ESPERAS58.push(v => { const h = v.humor71; return h?.show ? { id: `humor71:${h.n}`, titulo: `Você está no palco: ${h.datas[h.show.d].nome}`, onde: viveDoHumor71(v) ? 'Carreira › Trabalho' : 'Carreira › Arte' } : undefined; });
registrarMotivoDoNome(v => { const h = v.humor71; return h && nivelHumor71(h) >= 2 ? { valor: h.rep * 0.45 + (h.gravou.some(g => g.nota >= 62) ? 12 : 0), fonte: 'arte' } : undefined; });

registrarGanchoAntesDoAno43(v => {
  const h = v.humor71;
  if (!h) return;
  if (h.show) { if (h.show.res.length) fecharNoite(v, h, false); h.show = undefined; }
  if (preso(v)) { h.datas = []; h.casos = []; h.livres = 0; h.ano = 'O caderno espera do lado de fora.'; return; }
  // As noites que ficaram sem jogar: quem vive disso fez sem você ver, na média do caderno; quem não vive, faltou.
  const f = fatos71(v), sem = h.datas.filter(d => d.nota === undefined).length, forte = media(h.caderno.filter(c => vale71(f, c)).map(forca71).sort((a, b) => b - a).slice(0, 6));
  h.ano = undefined;
  if (sem && viveDoHumor71(v)) { mudaNome(v, h, Math.max(-2, Math.min(2, Math.round((forte - 68) / 6)))); h.ano = forte >= 72 ? 'As noites do ano passado que você não contou aqui correram bem.' : 'As noites do ano passado que você não contou aqui foram mornas. O caderno pede piada nova.'; }
  else if (sem >= 2) { mudaNome(v, h, -2); h.ano = 'Você não apareceu em nenhuma das noites do ano passado. Na lista, o seu nome ganhou um risco leve.'; }
  h.lic = h.lic.filter(id => v.pessoas[id]?.vivo);
  abrirAno(v, h);
});
export type { Piada71 };
