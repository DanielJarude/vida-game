/**
 * VIDA 71 · O CIRCO E A MÁGICA.
 *
 *   a entrada     o circo passa na cidade em alguns anos (`circoNaCidade71`), e dá para pedir para ir junto.
 *   a temporada   duas praças por ano, escolhidas entre cidades de verdade do país; nas chuvas, todos voltam para casa.
 *   a praça       o terreno, os dias antes da estreia e um número: o trapézio (parar ou arriscar) ou a caixa (os olhos).
 *   a trupe       quem voa com você, quem faz rir, quem ensina o truque e quem é dono da lona.
 *
 * O caixa é DO CIRCO (em R$ de base; a tela converte). No bolso entram só o salário da ocupação e a sua parte da
 * bilheteria; o dono retira no fim do ano o que passa da reserva. Cair sem rede machuca de verdade (`lesionar`) e pode
 * encerrar o trapézio para sempre. Nunca mata.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade, idadePessoa } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { cidadesDoPais, municipio } from '../dados/lugares';
import { ocupacao } from '../dados/ocupacoes';
import { sortearSobrenome } from '../dados/nomes';
import { paisDaVida } from '../mundo/vida';
import { contratar, encerrarEmprego } from '../sistemas/trabalho';
import { lesionar } from '../sistemas/lesoes';
import { registrarMotivoDoNome } from '../sistemas/notoriedade';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { circoNaCidade71, oficioDoCirco71 } from '../sistemas/portas71';
import { cap70, gastar70, humor70, laco70, podePagar70, preco70 } from '../v70/efeitos70';
import { dizer70, gente70, type Gente70 } from '../v70/dados/molde70';
import { sortear71 } from './retrato71';
import { fatos71 } from './dados/contexto71';
import { CASOS_CIRCO71, DESCONFIA71, PRACAS71, type CtxCirco71, type CtxPraca71, type EfCirco71, type OpTerreno71, type Praca71 } from './dados/pracas71';

export type Trupe71 = 't' | 'p' | 'm';
export type Olhar71 = 'esq' | 'dir' | 'caixa' | 'cortina' | 'osv';
export interface PracaNaRota71 { id: string; mun: string }
export interface Trap71 { rede: boolean; bal: number; pulso: number; apl: number; seq: string[]; fim?: 'pouso' | 'queda' }
export interface Magia71 { n: number; olhos: Record<Olhar71, number>; passo: number; resta: number; usos: Record<string, number>; sus: number; apl: number; quem: number; fim?: 'bom' | 'medio' | 'visto'; ultimo?: string; viu?: true }
export interface CasoAbertoC71 { id: string; q?: string; op?: number; texto?: string }
export interface Estreia71 { ok: boolean; num: 'trap' | 'mag'; caiu?: true; visto?: true; semRede?: true; conta: [string, number][]; parte: number; mun: string; fimDoTrapezio?: true }
export interface Circo71 {
  desde: number; nome: string; g: Record<'t' | 'p' | 'm' | 'd', Gente70>; t0: Record<'t' | 'p' | 'm' | 'd', number>; c: Record<Trupe71, number>;
  caixa: number; lona: number; treT: number; treM: number; n: number; usadas: string[];
  /** As duas praças do ano: as opções de cada uma. */ rota: PracaNaRota71[][]; vez: number;
  fase: 'rota' | 'terreno' | 'dias' | 'show' | 'depois' | 'chuvas'; praca?: PracaNaRota71; q?: string; dias: number; gente: number; meu: number; jantou?: true; dito?: string;
  casos: CasoAbertoC71[]; trap?: Trap71; mag?: Magia71; ultimo?: Estreia71; anterior?: boolean; feitos: { t: number; mun: string; ok: boolean; num: 'trap' | 'mag'; caiu?: true }[]; ferida?: number; semTrapezio?: number; ano?: string;
}
export type OpCirco71 =
  | { o: 'circo71'; acao: 'entrar' | 'treinarT' | 'treinarM' | 'costurar' | 'desfilar' | 'jantar' | 'descer' | 'segredo' | 'contar' | 'seguir' | 'artista' | 'dono' | 'sair' }
  | { o: 'circo71'; acao: 'ir' | 'terreno'; op: number }
  | { o: 'circo71'; acao: 'numero'; qual: 'rede' | 'semrede' | 'caixa' }
  | { o: 'circo71'; acao: 'voar' | 'gesto'; id: string }
  | { o: 'circo71'; acao: 'caso'; id: string; op: number };

const lim = (x: number, a = 0, b = 100) => Math.max(a, Math.min(b, x));
const media = (l: number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0);
export const circoDe71 = (v: Vida): Circo71 | undefined => (v.circo71 && oficioDoCirco71(v) ? v.circo71 : undefined);
export const idadeTrupe71 = (v: Vida, h: Circo71, q: 't' | 'p' | 'm' | 'd'): number => h.g[q].idade + Math.floor((v.t - h.t0[q]) / 12);
export const praca71 = (h: Circo71): Praca71 | undefined => PRACAS71.find(p => p.id === h.praca?.id);
export const engessado71 = (v: Vida, h: Circo71): boolean => h.ferida !== undefined && v.t - h.ferida < 12;
export const NOME_TRUPE71: Record<Trupe71, [string, string]> = { t: ['trapezista', 'trapezista'], p: ['palhaço', 'palhaça'], m: ['mágico', 'mágica'] };

export function dizerC71(v: Vida, h: Circo71, x: string, q?: Pessoa): string {
  const g: Record<string, Gente70> = { ...h.g, v: { nome: v.eu.nome, sobrenome: '', genero: v.eu.genero, idade: 0 } };
  if (q) g.q = { nome: q.nome, sobrenome: q.sobrenome, genero: q.genero, idade: 0 };
  let t = dizer70(x.replace(/\{idp\}/g, String(idadeTrupe71(v, h, 'p'))).replace(/\{idv\}/g, String(idade(v))).replace(/\{idq\}/g, q ? String(idadePessoa(v, q)) : ''), { gente: g, ano: anoDe(v.t) });
  if (/\{p\}/.test(x) && /\{m\}/.test(x) && h.g.p.genero === 'feminino' && h.g.m.genero === 'feminino') t = t.replace('com os dois', 'com as duas').replace('ideia dos dois', 'ideia das duas');
  if (v.eu.genero === 'feminino' && h.g.t.genero === 'feminino') t = t.replace('Vocês dois sabem', 'Vocês duas sabem');
  return t;
}
const ctxCirco = (v: Vida, h: Circo71, f = fatos71(v)): CtxCirco71 => ({ f, conf: h.c, idP: idadeTrupe71(v, h, 'p'), anos: Math.floor((v.t - h.desde) / 12), treT: h.treT, dono: v.trabalho.atual?.ocupacaoId === 'circo_dono', ferida: engessado71(v, h), semT: !!h.semTrapezio, idT: idadeTrupe71(v, h, 't'), idM: idadeTrupe71(v, h, 'm'), lona: h.lona, pais: paisDaVida(v) });

/* ------------------------------------------------------------------ o ano: a rota e o acampamento */

function abrirAno(v: Vida, h: Circo71): void {
  const f = fatos71(v), r = rngDe(v.id, 'rota71', v.t), pais = paisDaVida(v), todas = cidadesDoPais(pais), us = new Set<string>(), tipos = new Set<string>();
  const nascer = todas.find(m => m.id === v.eu.municipioNatal);
  h.rota = [0, 1].map(k => {
    const ops: PracaNaRota71[] = [];
    for (let i = 0; i < 2; i++) {
      // Primeiro a cidade, depois a situação que cabe nela.
      const base = todas.filter(m => !us.has(m.id) && !h.usadas.slice(-6).includes(m.id)), lista = base.length ? base : todas.filter(m => !us.has(m.id));
      if (!lista.length) break;
      const minha = nascer && k === 1 && i === 0 && lista.includes(nascer) && r.chance(0.5);
      const mun = minha ? nascer! : r.pick(lista);
      const c: CtxPraca71 = { f, pais, mun, feitas: h.feitos.length };
      const x = sortear71(v, 'praca', PRACAS71.filter(p => !tipos.has(p.id) && (!p.q || p.q(f).some(y => y?.vivo && y.municipioId === mun.id))).map(p => ({ id: p.id, peso: p.peso, quando: p.quando, regra: { espera: p.espera ?? 5, unica: p.unica } })), c, r);
      if (!x) continue;
      us.add(mun.id); tipos.add(x.id); ops.push({ id: x.id, mun: mun.id });
    }
    return ops;
  }).filter(x => x.length);
  h.vez = 0; h.casos = []; h.ultimo = undefined; h.fase = h.rota.length ? 'rota' : 'chuvas'; h.praca = undefined; h.dito = undefined; h.trap = undefined; h.mag = undefined; h.meu = 0;
}
function abrirCaso(v: Vida, h: Circo71): void {
  const f = fatos71(v), c = ctxCirco(v, h, f), r = rngDe(v.id, 'casocirco71', h.n);
  const x = sortear71(v, 'circo', CASOS_CIRCO71.filter(y => (!y.quando || y.quando(c)) && !h.casos.some(z => z.id === y.id)).flatMap(y => { const ps = y.p?.(c).filter((p): p is Pessoa => !!p?.vivo); return y.p && !ps!.length ? [] : [{ id: y.id, peso: y.peso, regra: y.volta ? { espera: y.volta } : { unica: true }, q: ps?.[v.t % ps.length] }]; }), c, r);
  h.casos = x ? [{ id: x.id, ...(x.q ? { q: x.q.id } : {}) }] : [];
}
/** O valor do circo, dito na moeda de hoje. */
export const noCaixa71 = (v: Vida, x: number): string => (x < 0 ? '− ' : '') + fmt(x === 0 ? 0 : preco70(v, x));
function diz(v: Vida, h: Circo71, m: EfCirco71 & { p?: number }, q?: Pessoa): string {
  const o: string[] = [];
  if (m.d) o.push(m.d < 0 ? `custa ${fmt(preco70(v, m.d))} ao circo` : `entram ${fmt(preco70(v, m.d))} no caixa do circo`);
  if (m.dias) o.push(m.dias < 0 ? 'gasta um dia' : 'ganha um dia');
  if (m.lona) o.push(m.lona > 0 ? 'a lona fica mais forte' : 'a lona sofre');
  if (m.gente) o.push(m.gente > 0 ? 'vem mais gente' : 'vem menos gente');
  if (m.treT) o.push('menos risco no trapézio');
  if (m.treM) o.push('um gesto a mais na caixa');
  if (m.meu) o.push(m.meu > 0 ? 'mais força nas mãos na estreia' : 'menos força nas mãos na estreia');
  for (const k of ['t', 'p', 'm'] as const) { const n = m.c?.[k] ?? (k === 'p' ? m.p : undefined); if (n) o.push(`${h.g[k].nome} fica mais ${n > 0 ? 'perto' : 'longe'} de você`); }
  if (m.laco && q) o.push(`o laço com ${q.nome} ${m.laco > 0 ? 'melhora' : 'piora'}`);
  if (m.feliz) o.push(`o ânimo ${m.feliz > 0 ? 'sobe' : 'cai'}`);
  if (m.estresse) o.push(`o estresse ${m.estresse > 0 ? 'sobe' : 'cai'}`);
  return o.join(', ') || 'não custa nada';
}
const cidade = (h: Circo71) => municipio(h.praca!.mun).nome;
export interface OpcaoTela71 { op: number; r: string; ef: string; nao?: string }
export function terrenoCirco71(v: Vida, h: Circo71): { t: string; x: string; ops: OpcaoTela71[] } | undefined {
  const p = praca71(h), q = h.q ? v.pessoas[h.q] : undefined;
  if (!p) return undefined;
  const D = (x: string) => dizerC71(v, h, x, q);
  return { t: D(p.t), x: D(p.x), ops: p.ops.map((o, op) => ({ op, r: D(o.r), ef: `${cap70(diz(v, h, o as EfCirco71 & { p?: number }, q))}${o.risco ? `. ${Math.round(o.risco[0] * 100)}% de chance de dar errado` : ''}.` })) };
}
export interface CasoTelaC71 { id: string; t: string; sobre: string; x: string; feito?: string; ops: OpcaoTela71[] }
export function casosCirco71(v: Vida, h: Circo71): CasoTelaC71[] {
  return h.casos.flatMap(a => {
    const c = CASOS_CIRCO71.find(x => x.id === a.id), q = a.q ? v.pessoas[a.q] : undefined;
    if (!c || (a.q && !q?.vivo && !a.texto)) return [];
    const D = (x: string) => dizerC71(v, h, x, q);
    return [{ id: a.id, t: D(c.t), sobre: D(c.sobre), x: D(c.x), ...(a.texto ? { feito: a.texto } : {}), ops: c.ops.map((s, op) => ({ op, r: D(s.r), ef: s.chance === undefined ? `${cap70(diz(v, h, s.m, q))}.` : `${Math.round(s.chance * 100)}% de chance: ${diz(v, h, s.m, q)}. Senão, ${diz(v, h, s.m2 ?? s.m, q)}.` })) }];
  });
}

/* ------------------------------------------------------------------ o trapézio */

export interface Figura71 { id: string; r: string; bal: number; gasta: number; risco: number; apl: number; pulso: number; dito: string }
export const FIGURAS71: readonly Figura71[] = [
  { id: 'balanco', r: 'Pegar balanço', bal: 0, gasta: -1, risco: 0, apl: 2, pulso: 8, dito: 'O trapézio subiu mais um palmo.' }, { id: 'passe', r: 'Passe para {t}', bal: 1, gasta: 0, risco: 4, apl: 14, pulso: 11, dito: '{t} pegou você pelos pulsos. "Peguei", {t:ele|ela} disse, como sempre.' },
  { id: 'mortal', r: 'Mortal', bal: 2, gasta: 1, risco: 11, apl: 28, pulso: 17, dito: 'Por um segundo, o teto da lona ficou embaixo.' }, { id: 'duplo', r: 'Duplo mortal', bal: 3, gasta: 2, risco: 20, apl: 45, pulso: 23, dito: 'Duas voltas. A banda esqueceu de tocar.' },
  { id: 'vendas', r: 'Mortal de olhos vendados', bal: 3, gasta: 3, risco: 32, apl: 72, pulso: 27, dito: 'Você ouviu a mão de {t} antes de sentir.' }
];
export const riscoFigura71 = (v: Vida, h: Circo71, f: Figura71, t: Trap71): number => (f.risco ? Math.round(lim(f.risco + (100 - t.pulso) * 0.3 - h.treT * 3.1 - (h.c.t - 50) * 0.1 + Math.max(0, idade(v) - 38) * 0.5, 1, 90)) : 0);
/** Três braços a mais de chance de acabar a carreira conforme a idade: 25% aos 25 anos, 45% aos 45. */
export const chanceDeAcabar71 = (v: Vida): number => clamp(0.25 + Math.max(0, idade(v) - 25) * 0.01, 0.25, 0.6);

/* ------------------------------------------------------------------ a caixa */

export const LUGARES71: Record<Olhar71, { x: number; y: number }> = { osv: { x: 40, y: 124 }, esq: { x: 112, y: 104 }, dir: { x: 184, y: 66 }, caixa: { x: 250, y: 118 }, cortina: { x: 328, y: 92 } };
export const GESTOS71: readonly { id: string; r: string; ef: string; p: Olhar71; k: number }[] = [
  { id: 'varinha', r: 'Erguer a varinha', ef: 'Olhos para a mão direita', p: 'dir', k: 5 }, { id: 'moeda', r: 'Rolar a moeda nos dedos', ef: 'Olhos para a mão esquerda', p: 'esq', k: 4 }, { id: 'bate', r: 'Bater na caixa', ef: 'Olhos para a caixa', p: 'caixa', k: 4 }, { id: 'tomba', r: '{p} tropeça', ef: 'Quase todos olham para {p}', p: 'osv', k: 6 }
];
export const SEGREDOS71: readonly { t: string; p: Olhar71; bom: string }[] = [
  { t: 'Tirar a pomba do bolso', p: 'esq', bom: 'A pomba saiu do bolso e sumiu na manga. Ninguém piscou.' }, { t: 'Soltar o fundo da caixa', p: 'caixa', bom: 'O fundo abriu sem barulho.' },
  { t: '{t} passa por trás da cortina', p: 'cortina', bom: '{t} atravessou em quatro passos.' }, { t: 'Pôr a pomba onde estava {t}', p: 'caixa', bom: 'A caixa abriu. Onde havia alguém, uma pomba.' }
];
/** Os segredos vêm noutra ordem em cada praça (o último é sempre a troca). */
export const ORDEM71 = [[0, 1, 2, 3], [1, 0, 2, 3], [1, 2, 0, 3]];
const OLHOS: Record<Olhar71, number>[] = [{ osv: 1, esq: 3, dir: 3, caixa: 4, cortina: 1 }, { osv: 0, esq: 3, dir: 2, caixa: 5, cortina: 2 }, { osv: 0, esq: 4, dir: 1, caixa: 4, cortina: 3 }];
export const segredoDe71 = (m: Magia71) => SEGREDOS71[ORDEM71[m.n][Math.min(3, m.passo)]];
export const chanceDeVerem71 = (h: Circo71, n: number): number => Math.round(lim([3, 10, 20, 35, 51, 68, 82][Math.min(6, n)] - (h.c.m - 50) * 0.08, 1, 85));
function puxa(olhos: Record<Olhar71, number>, p: Olhar71, k: number): Record<Olhar71, number> {
  const o = { ...olhos };
  for (let i = 0; i < k; i++) { const de = (Object.keys(o) as Olhar71[]).filter(l => l !== p && o[l] > 0).sort((a, b) => o[b] - o[a])[0]; if (!de) break; o[de]--; o[p]++; }
  return o;
}

/* ------------------------------------------------------------------ a bilheteria */

/** Quanto aplauso põe a casa de pé. O trapézio promete mais do que a caixa, e a plateia sabe. */
export const exige71 = (h: Circo71): number => (praca71(h)?.exige ?? 70) + 6 + (h.trap ? 24 : 0) + Math.min(8, Math.floor(h.feitos.length / 3));
function encerrar(v: Vida, h: Circo71): string {
  const t = h.trap, m = h.mag, p = praca71(h)!, apl = t?.apl ?? m!.apl, caiu = t?.fim === 'queda', visto = m?.fim === 'visto', ex = exige71(h), ok = apl >= ex && !visto && !caiu, r = rngDe(v.id, 'bilheteria71', h.n);
  const rasgo = h.lona < 40 && r.chance(0.5), lot = lim(h.gente - (rasgo ? 15 : 0)), bil = Math.round(lot * 60 * (ok ? 1.5 : visto ? 0.45 : caiu ? 0.6 : apl > ex * 0.6 ? 0.9 : 0.6));
  const conta: [string, number][] = [[`Bilheteria, três noites${ok ? ' (a segunda lotou)' : ''}`, bil], ['Pipoca e maçã do amor', Math.round(bil * 0.16)], ...(p.aluguel ? [['Aluguel do terreno', -p.aluguel] as [string, number]] : []), ['Estrada, comida e luz', -2200], ['A parte de cada um', -3100], ...(rasgo ? [['Lona rasgada no meio da noite', -900] as [string, number]] : []), ...(caiu && !t!.rede ? [['Médico e gesso', -1300] as [string, number]] : [])];
  h.caixa += conta.reduce((a, x) => a + x[1], 0); h.lona = lim(h.lona - (rasgo ? 16 : 7));
  const k: Trupe71 = m ? 'm' : 't'; h.c[k] = lim(h.c[k] + (ok ? 8 : -9));
  const u: Estreia71 = { ok, num: m ? 'mag' : 'trap', conta, parte: ok ? Math.round(bil * 0.09) : 0, mun: h.praca!.mun, ...(caiu ? { caiu: true } : {}), ...(visto ? { visto: true } : {}), ...(t && !t.rede ? { semRede: true } : {}) };
  if (u.parte) gastar70(v, 'A sua parte da bilheteria', -preco70(v, u.parte));
  const primeira = !h.feitos.length;
  h.feitos = [...h.feitos, { t: v.t, mun: h.praca!.mun, ok, num: u.num, ...(caiu ? { caiu: true as const } : {}) }].slice(-60); h.usadas = [...h.usadas, h.praca!.mun].slice(-12); h.anterior = ok; h.n++;
  if (caiu && !t!.rede) {
    h.ferida = v.t; h.treT = 0;
    lesionar(v, rngDe(v.id, 'queda71', h.n), 3, 'trabalho');
    if (rngDe(v.id, 'acaba71', h.n).chance(chanceDeAcabar71(v))) {
      h.semTrapezio = v.t; u.fimDoTrapezio = true;
      escrever(v, { texto: `Caiu do trapézio em ${cidade(h)}, sem rede. O médico foi claro: lá em cima, nunca mais.`, relevancia: 'marco', tema: 'trabalho', tom: 'ruim', escolha: true });
    }
  }
  humor70(v, { feliz: ok ? 6 : caiu ? -5 : -1, estresse: ok ? -3 : 2 });
  if (primeira) escrever(v, { texto: `Estreou no circo ${h.nome}, em ${cidade(h)}. ${ok ? 'O aplauso foi de pé.' : caiu ? 'Caiu, levantou e agradeceu.' : visto ? 'Uma pessoa viu o truque e contou para a fila inteira.' : 'Aplaudiram com educação.'}`, relevancia: 'biografia', tema: 'trabalho', tom: ok ? 'bom' : 'neutro', escolha: true });
  h.trap = undefined; h.mag = undefined; h.ultimo = u; h.fase = 'depois';
  return ok ? 'A plateia ficou de pé.' : 'A plateia saiu devagar.';
}

/* ------------------------------------------------------------------ o que se pode fazer */

const DIAS = 3;
export const podeArtista71 = (v: Vida, h: Circo71): boolean => h.feitos.filter(f => f.ok).length >= 2 && v.t - h.desde >= 12;
export const PRECO_DO_CIRCO71 = 38000;
export const podeDono71 = (h: Circo71): boolean => h.feitos.filter(f => f.ok).length >= 5 && media(Object.values(h.c)) >= 55;

export function dispCirco71(v: Vida, op: OpCirco71): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const h = circoDe71(v);
  if (op.acao === 'entrar') return h || oficioDoCirco71(v) ? bloqueio('requisito', 'Você já é do circo.') : idade(v) < 18 ? bloqueio('requisito', 'A partir dos 18 anos.') : idade(v) > 55 ? bloqueio('requisito', 'O circo não leva mais quem começa agora.') : !circoNaCidade71(v) ? bloqueio('requisito', 'O circo não está na cidade.')
    : v.trabalho.atual?.contrato === 'militar' || v.trabalho.atual?.contrato === 'eletivo' ? bloqueio('incompativel', 'O seu cargo não deixa.') : PERMITIDO;
  if (!h) return bloqueio('requisito', 'Só para quem é do circo.');
  const F = (...x: Circo71['fase'][]) => (x.includes(h.fase) ? undefined : bloqueio('requisito', 'Não é a hora disso.')), DIA = h.dias > 0 ? undefined : bloqueio('requisito', 'Os dias acabaram.');
  switch (op.acao) {
    case 'ir': return F('rota') ?? (h.rota[h.vez]?.[op.op] ? PERMITIDO : bloqueio('impossivel', 'Essa cidade não está na rota.'));
    case 'terreno': return F('terreno') ?? (praca71(h)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Isso não existe.'));
    case 'treinarT': return F('dias') ?? DIA ?? (h.semTrapezio ? bloqueio('incompativel', 'O médico proibiu o trapézio.') : engessado71(v, h) ? bloqueio('incompativel', 'Você ainda não se recuperou da queda.') : PERMITIDO);
    case 'treinarM': return F('dias') ?? DIA ?? PERMITIDO;
    case 'costurar': return F('dias') ?? DIA ?? (h.lona >= 95 ? bloqueio('requisito', 'A lona está inteira.') : PERMITIDO);
    case 'desfilar': return F('dias') ?? DIA ?? PERMITIDO;
    case 'jantar': return F('dias') ?? DIA ?? (h.jantou ? bloqueio('requisito', 'Vocês já jantaram.') : PERMITIDO);
    case 'numero': return F('dias') ?? (op.qual === 'caixa' ? PERMITIDO : h.semTrapezio ? bloqueio('incompativel', 'O médico proibiu o trapézio.') : engessado71(v, h) ? bloqueio('incompativel', 'Você ainda não se recuperou da queda.') : PERMITIDO);
    case 'voar': {
      const t = h.trap, f = FIGURAS71.find(x => x.id === op.id);
      if (!t || t.fim || !f) return bloqueio('impossivel', 'Você não está lá em cima.');
      return f.id === 'vendas' && h.treT < 2 ? bloqueio('requisito', 'Falta treino para isso.') : t.bal < f.bal ? bloqueio('requisito', `Falta balanço (${f.bal}).`) : f.id === 'balanco' && t.bal >= 3 ? bloqueio('requisito', 'Já está no alto.') : t.pulso < 6 ? bloqueio('requisito', 'Suas mãos não fecham mais.') : PERMITIDO;
    }
    case 'descer': return !h.trap || h.trap.fim ? bloqueio('impossivel', 'Você não está lá em cima.') : h.trap.seq.length < 2 ? bloqueio('requisito', 'Acabou de subir.') : PERMITIDO;
    case 'gesto': return !h.mag || h.mag.fim || !GESTOS71.some(g => g.id === op.id) ? bloqueio('impossivel', 'O número acabou.') : h.mag.resta < 1 ? bloqueio('requisito', 'A plateia quer ver o truque.') : PERMITIDO;
    case 'segredo': return !h.mag || h.mag.fim ? bloqueio('impossivel', 'O número acabou.') : PERMITIDO;
    case 'contar': return h.fase === 'show' && (h.trap?.fim || h.mag?.fim) ? PERMITIDO : bloqueio('requisito', 'O número ainda não acabou.');
    case 'seguir': return F('depois') ?? PERMITIDO;
    case 'caso': { const a = h.casos.find(x => x.id === op.id), c = CASOS_CIRCO71.find(x => x.id === op.id)?.ops[op.op]; return F('dias') ?? (!a || !c || (a.q && !v.pessoas[a.q]?.vivo) ? bloqueio('impossivel', 'Isso já passou.') : a.texto ? bloqueio('requisito', 'Você já respondeu.') : (c.m.dias ?? 0) < 0 && h.dias < 1 ? bloqueio('requisito', 'Não dá mais tempo.') : PERMITIDO); }
    case 'artista': return v.trabalho.atual?.ocupacaoId !== 'circo_aprendiz' ? bloqueio('requisito', 'Você já tem o seu número.') : h.fase === 'show' ? bloqueio('requisito', 'Termine o número.') : podeArtista71(v, h) ? PERMITIDO : bloqueio('requisito', 'Um ano de estrada e dois aplausos de pé.');
    case 'dono': return v.trabalho.atual?.ocupacaoId !== 'circo_artista' ? bloqueio('requisito', 'Primeiro, tenha o seu número.') : h.fase === 'show' ? bloqueio('requisito', 'Termine o número.') : !podeDono71(h) ? bloqueio('requisito', 'Cinco aplausos de pé e uma trupe que queira seguir você.') : podePagar70(v, preco70(v, PRECO_DO_CIRCO71));
    case 'sair': return h.fase === 'show' ? bloqueio('requisito', 'Termine o número.') : PERMITIDO;
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}
function aplicar(v: Vida, h: Circo71, m: EfCirco71 & { p?: number }, q?: Pessoa): void {
  h.caixa += m.d ?? 0; h.dias = Math.max(0, h.dias + (m.dias ?? 0)); h.lona = lim(h.lona + (m.lona ?? 0)); h.gente = lim(h.gente + (m.gente ?? 0)); h.meu += m.meu ?? 0;
  h.treT = lim(h.treT + (m.treT ?? 0), 0, 8); h.treM = lim(h.treM + (m.treM ?? 0), 0, 4);
  for (const k of ['t', 'p', 'm'] as const) h.c[k] = lim(h.c[k] + (m.c?.[k] ?? 0)); h.c.p = lim(h.c.p + (m.p ?? 0));
  if (q) laco70(v, q.id, m.laco);
  humor70(v, { feliz: m.feliz, estresse: m.estresse });
}
const JANTAR: Record<Trupe71, string[]> = {
  t: ['{t} contou que a primeira queda foi por causa de um espirro.', '{t} guarda o ingresso da primeira estreia dentro do sapato.', '{t} tem medo de cachorro pequeno. Só de pequeno.'],
  p: ['{p} cozinha bem e não conta para ninguém.', '{p} é a pessoa mais séria do circo antes das oito da noite.', '{p} mostrou onde dói. Depois mostrou como cair em cima disso.'],
  m: ['{m} mostrou um retrato da filha. Ela é contadora.', '{m} perdeu a aliança num truque, há vinte anos. Ainda procura.', '{m} não sabe dobrar lençol. Pediu segredo.']
};
function entrar(v: Vida): string {
  const r = rngDe(v.id, 'circo71', v.t), pais = paisDaVida(v), ano = anoDe(v.t), us = new Set([v.eu.nome]);
  const h: Circo71 = { desde: v.t, nome: `Irmãos ${sortearSobrenome(r, pais)}`, g: { t: gente70(r, pais, ano, r.int(23, 34), us), p: gente70(r, pais, ano, r.int(58, 66), us), m: gente70(r, pais, ano, r.int(48, 60), us), d: gente70(r, pais, ano, r.int(56, 66), us) }, t0: { t: v.t, p: v.t, m: v.t, d: v.t }, c: { t: 52, p: 60, m: 46 }, caixa: 2600, lona: 72, treT: 0, treM: 0, n: 0, usadas: [], rota: [], vez: 0, fase: 'rota', dias: DIAS, gente: 0, meu: 0, casos: [], feitos: [] };
  contratar(v, rngDe(v.id, 'circo-emprego', v.t), ocupacao('circo_aprendiz'), 'oportunidade'); v.trabalho.atual!.empregador = `Circo ${h.nome}`;
  v.circo71 = h; abrirAno(v, h);
  escrever(v, { texto: `Foi embora com o Circo ${h.nome}, que passava pela cidade.`, relevancia: 'marco', tema: 'trabalho', escolha: true });
  return `${h.g.d.nome} olhou as suas mãos, viu que não tinham calo e disse: "Isso a gente resolve".`;
}
const mudaPosto = (v: Vida, id: string, h: Circo71): void => { contratar(v, rngDe(v.id, id, v.t), ocupacao(id), 'oportunidade'); v.trabalho.atual!.empregador = `Circo ${h.nome}`; };

export function fazerCirco71(v: Vida, op: OpCirco71): string {
  if (op.acao === 'entrar') return entrar(v);
  const h = circoDe71(v)!, D = (x: string) => dizerC71(v, h, x);
  const dia = (m: EfCirco71, t: string) => { aplicar(v, h, { ...m, dias: -1 }); h.dito = D(t); return ''; };
  switch (op.acao) {
    case 'ir': {
      h.praca = h.rota[h.vez][op.op]; const p = praca71(h)!, f = fatos71(v);
      h.q = p.q?.(f).find(x => x?.vivo && x.municipioId === h.praca!.mun)?.id;
      h.fase = 'terreno'; h.gente = lim(p.gente - (h.anterior === false ? 14 : 0)); h.dias = DIAS; h.jantou = undefined; h.dito = undefined; h.ultimo = undefined; h.meu = 0;
      return '';
    }
    case 'terreno': {
      const o: OpTerreno71 = praca71(h)!.ops[op.op], q = h.q ? v.pessoas[h.q] : undefined, mau = !!o.risco && rngDe(v.id, 'terreno71', h.n, op.op).chance(o.risco[0]);
      aplicar(v, h, { d: o.d, dias: o.dias, lona: (o.lona ?? 0) + (mau ? o.risco![2] : 0), gente: mau ? 0 : o.gente, p: o.p, laco: o.laco }, q);
      h.dito = dizerC71(v, h, mau ? o.risco![1] : o.t, q); h.fase = 'dias'; abrirCaso(v, h);
      return '';
    }
    case 'treinarT': return dia({ treT: 1, c: { t: 5 } }, ['Trinta quedas na rede. Na última, {t} riu.', '{t} contou até três. No dois, você já tinha soltado.', 'Suas mãos abriram. {t} passou o pó branco e disse "de novo".', 'Vocês não falaram a tarde toda. Não precisou.'][(h.n + h.dias) % 4]);
    case 'treinarM': return dia({ treM: 1, c: { m: 5 } }, ['"Não esconda a mão", disse {m}. "Mostre a outra."', '{m} fez o truque sete vezes. Na oitava, você viu.', 'A pomba já senta no seu ombro. {m} fingiu que não reparou.'][(h.n + h.dias) % 3]);
    case 'costurar': return dia({ lona: 20 }, ['Quatro metros de costura e um dedo furado.', 'A lona ganhou um remendo da cor da sua camisa antiga.'][h.n % 2]);
    case 'desfilar': return dia({ gente: 13 }, ['As crianças seguiram vocês até a ponte.', '{p} deu bom-dia a todas as janelas. Quase todas responderam.', 'O padeiro fechou a padaria para ir atrás.'][(h.n + h.dias) % 3]);
    case 'jantar': { const k = maisLonge71(h); h.jantou = true; return dia({ c: { [k]: 14 } }, JANTAR[k][h.n % 3]); }
    case 'caso': {
      const a = h.casos.find(x => x.id === op.id)!, s = CASOS_CIRCO71.find(x => x.id === op.id)!.ops[op.op], q = a.q ? v.pessoas[a.q] : undefined, bem = s.chance === undefined || rngDe(v.id, 'lancecirco71', h.n, op.op).chance(s.chance);
      aplicar(v, h, bem ? s.m : s.m2 ?? s.m, q); a.op = op.op; a.texto = dizerC71(v, h, bem ? s.t : s.t2 ?? s.t, q);
      return a.texto;
    }
    case 'numero':
      h.fase = 'show'; h.dito = undefined;
      if (op.qual === 'caixa') { const n = h.n % 3; h.mag = { n, olhos: { ...OLHOS[n] }, passo: 0, resta: 2 + h.treM, usos: {}, sus: 0, apl: 0, quem: h.n % DESCONFIA71.length }; h.dito = D(`{m} deixou o número com você. ${cap70(DESCONFIA71[h.mag.quem].n)}, no meio, já veio desconfiad${DESCONFIA71[h.mag.quem].fem ? 'a' : 'o'}.`); }
      else { h.trap = { rede: op.qual === 'rede', bal: 0, pulso: lim(100 + h.meu), apl: 0, seq: [] }; h.dito = D(op.qual === 'rede' ? 'Doze metros. {t} já está balançando do outro lado.' : '{d} recolheu a rede. A plateia parou de comer pipoca.'); }
      return '';
    case 'voar': {
      const t = h.trap!, f = FIGURAS71.find(x => x.id === op.id)!, rep = t.seq.filter(x => x === f.id).length, cai = rngDe(v.id, 'voo71', h.n, t.seq.length).next() * 100 < riscoFigura71(v, h, f, t);
      t.seq.push(f.id);
      if (cai) { t.fim = 'queda'; t.apl = Math.round(t.apl * (t.rede ? 0.6 : 0.4)); h.dito = D(t.rede ? 'Os dedos passaram pelos de {t}. A rede segurou, a plateia gritou junto.' : 'Os dedos passaram pelos de {t}. O chão estava onde sempre esteve.'); return ''; }
      t.bal = lim(t.bal - f.gasta, 0, 3); t.pulso = lim(t.pulso - f.pulso); t.apl += Math.round((f.apl * (t.rede ? 1 : 1.5)) / (1 + rep * (f.id === 'balanco' ? 0 : 0.8))); h.dito = D(f.dito);
      return '';
    }
    case 'descer': h.trap!.fim = 'pouso'; h.dito = 'Você soltou a barra e fez a descida parecer parte do número.'; return '';
    case 'gesto': { const m = h.mag!, g = GESTOS71.find(x => x.id === op.id)!, u = m.usos[g.id] ?? 0; m.olhos = puxa(m.olhos, g.p, Math.max(1, g.k - u * 2)); m.resta--; m.usos[g.id] = u + 1; h.dito = D(u ? `${g.r}, de novo. Desta vez, menos gente acompanhou.` : `${g.ef}.`); return ''; }
    case 'segredo': {
      const m = h.mag!, z = segredoDe71(m), n = m.olhos[z.p], viu = rngDe(v.id, 'segredo71', h.n, m.passo, n).next() * 100 < chanceDeVerem71(h, n), q = DESCONFIA71[m.quem];
      m.sus += viu ? (n >= 5 ? 2 : 1) : 0; m.apl += viu ? 6 : 23; m.passo++;
      m.fim = m.sus >= 2 ? 'visto' : m.passo === 4 ? (m.sus ? 'medio' : 'bom') : undefined; if (m.fim === 'bom') m.apl += 12;
      if (!m.fim) m.olhos = puxa(puxa(m.olhos, z.p, 3), 'caixa', 2 + (m.n > 1 ? 1 : 0));
      h.dito = `${D(!viu ? z.bom : z.t)}${!viu ? '' : m.sus < 2 ? `. ${cap70(q.n)} ${q.o}.` : `. "Eu vi!", gritou ${q.n}.`}${m.fim ? '' : ` Agora, ${q.n} não tira o olho de lá.`}`;
      return '';
    }
    case 'contar': return encerrar(v, h);
    case 'seguir': h.vez++; h.praca = undefined; h.q = undefined; h.casos = []; h.ultimo = undefined; h.fase = h.vez < h.rota.length ? 'rota' : 'chuvas'; h.dito = h.fase === 'rota' ? 'A lona desceu em quarenta minutos. O capim embaixo dela ficou amarelo, num círculo perfeito.' : undefined; return h.dito ?? 'O circo parou para as chuvas, e você voltou para casa.';
    case 'artista': mudaPosto(v, 'circo_artista', h); escrever(v, { texto: `O nome entrou no cartaz do Circo ${h.nome}, em letra pequena e com estrela.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' }); return `${h.g.d.nome} mandou refazer o cartaz. Agora o seu nome está nele.`;
    case 'dono': gastar70(v, `Compra do Circo ${h.nome}`, preco70(v, PRECO_DO_CIRCO71)); mudaPosto(v, 'circo_dono', h); escrever(v, { texto: `Comprou o Circo ${h.nome} de ${h.g.d.nome}, com lona, dívida e tudo.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: true }); return `${h.g.d.nome} entregou a chave dos caminhões e ficou para o jantar.`;
    case 'sair': { const nome = h.nome, n = h.feitos.length; encerrarEmprego(v, 'deixou o circo'); v.circo71 = undefined; escrever(v, { texto: `Deixou o Circo ${nome}${n ? `, depois de ${n === 1 ? 'uma praça' : `${n} praças`}` : ''}.`, relevancia: 'biografia', tema: 'trabalho', escolha: true }); return 'A trupe ficou acenando até a curva. Alguém tropeçou, de propósito.'; }
    default: return '';
  }
}
export const maisLonge71 = (h: Circo71): Trupe71 => (['t', 'p', 'm'] as const).slice().sort((a, b) => h.c[a] - h.c[b])[0];
registrarExtra38(['circo71'], dispCirco71, fazerCirco71);

ESPERAS58.push(v => { const h = circoDe71(v); return h && (h.fase === 'show' || h.fase === 'dias' || h.fase === 'terreno') ? { id: `circo71:${h.n}`, titulo: h.fase === 'show' ? 'Você está no picadeiro' : `O circo está armado em ${cidade(h)}`, onde: 'Carreira › Trabalho' } : undefined; });
registrarMotivoDoNome(v => { const h = circoDe71(v), n = h?.feitos.filter(f => f.ok).length ?? 0; return n >= 5 ? { valor: Math.min(40, 8 + n * 2), fonte: 'arte' } : undefined; });

registrarGanchoAntesDoAno43(v => {
  const h = v.circo71;
  if (!h) return;
  if (!oficioDoCirco71(v)) { v.circo71 = undefined; escrever(v, { texto: `O Circo ${h.nome} seguiu viagem sem você.`, relevancia: 'cotidiano', tema: 'trabalho' }); return; }
  if (v.justica?.prisao) { h.rota = []; h.fase = 'chuvas'; h.trap = undefined; h.mag = undefined; h.casos = []; h.ano = 'O circo passou perto da prisão. Deu para ouvir a banda.'; return; }
  // Um número aberto se encerra com o que já tinha; as praças que não se jogaram vão pela trupe e pela lona.
  if (h.fase === 'show' && (h.trap || h.mag)) { if (h.trap && !h.trap.fim) h.trap.fim = 'pouso'; if (h.mag && !h.mag.fim) h.mag.fim = h.mag.passo >= 4 ? 'medio' : 'visto'; encerrar(v, h); h.vez++; } else if (h.fase === 'depois') h.vez++;
  const faltou = Math.max(0, h.rota.length - h.vez), r = rngDe(v.id, 'resto71', v.t), une = media(Object.values(h.c)), notas: string[] = [];
  h.caixa += Math.round((une - 52) * 45 + (h.lona - 50) * 18 + r.normal() * 500) * (1 + faltou * 0.5); h.lona = lim(h.lona - 6 - faltou * 6 + (h.caixa > 3000 ? 12 : 0));
  if (faltou) notas.push(faltou > 1 ? 'A temporada passada correu sem você decidir nada.' : 'A última praça do ano passado correu sem você no cartaz.');
  h.treT = Math.floor(h.treT * 0.6); h.treM = Math.floor(h.treM * 0.6);
  const dono = v.trabalho.atual?.ocupacaoId === 'circo_dono';
  if (dono && h.caixa > 4000) { const tira = Math.round((h.caixa - 4000) * 0.6); h.caixa -= tira; gastar70(v, `O que sobrou do Circo ${h.nome}`, -preco70(v, tira)); notas.push(`Sobraram ${fmt(preco70(v, tira))} para você depois das contas.`); } else if (!dono && h.caixa > 9000) h.caixa = 9000;
  if (h.caixa < -12000) {
    // O circo fecha. A dívida fica com a lona, e não com a sua conta.
    escrever(v, { texto: `O Circo ${h.nome} fechou. A lona ficou com quem emprestou o dinheiro. Vista de longe, dobrada, parecia pequena.`, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
    encerrarEmprego(v, 'o circo fechou'); v.circo71 = undefined; return;
  }
  for (const k of ['t', 'p', 'm'] as const) {
    const velho = k === 'p' && idadeTrupe71(v, h, 'p') >= 76;
    if (h.c[k] >= 30 && !velho && !(k === 't' && idadeTrupe71(v, h, 't') >= 46)) { h.c[k] = lim(h.c[k] + (h.c[k] < 55 ? 3 : -2)); continue; }
    const antes = h.g[k].nome, us = new Set([v.eu.nome, ...Object.values(h.g).map(x => x.nome)]), r2 = rngDe(v.id, 'trupe71', v.t, k);
    h.g[k] = gente70(r2, paisDaVida(v), anoDe(v.t), k === 't' ? r2.int(20, 30) : k === 'p' ? r2.int(40, 60) : r2.int(35, 55), us); h.t0[k] = v.t;
    const saiu = velho ? `${antes} parou. Diz que agora só cai em casa` : h.c[k] < 30 ? `${antes} foi para outro circo` : `${antes} desceu do trapézio para dar aula`; h.c[k] = 52;
    notas.push(`${saiu}. ${h.g[k].nome} chegou no lugar.`);
  }
  h.ano = notas.join(' ') || undefined;
  abrirAno(v, h);
});
