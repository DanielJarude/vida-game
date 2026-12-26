/**
 * VIDA 71 · QUEM VIVE DE CLIENTE COM NOME: tatuagem, desenho, foto, artesanato, cabelo, barba, unha e costura.
 *
 *   a encomenda   alguém bate à porta com um pedido; são três decisões, duas por ano no máximo, e um fim que depende delas.
 *   os clientes   quem encomendou fica: indica gente, volta anos depois com o que a peça virou.
 *   o rumo        o estilo escolhido muda quem procura; na beleza, a cadeira alugada vem antes do salão próprio.
 *
 * Encaixe: a freguesia é a do emprego (`clientela`), a renda do mês continua a de sempre (`rendaDeClientela`), e a encomenda paga
 * uma vez, na entrega. Nos ofícios com portfólio, a peça pronta entra nele (`v53/arte/obra53`) e faz subir os degraus de lá.
 */
import type { Pessoa, Vida } from '../tipos';
import type { Rng } from '../rng';
import { clamp, rngDe } from '../rng';
import { escrever, idade, idadePessoa } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { ocupacao } from '../dados/ocupacoes';
import { municipio } from '../dados/lugares';
import { paisDaVida } from '../mundo/vida';
import { habilidade } from '../sistemas/frentes';
import { contratar, GANCHO_DA_OBRA71, rendaDeClientela, tetoDosTrabalhosMiudos } from '../sistemas/trabalho';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { portaAtelie71 } from '../sistemas/portas71';
import { cap70, gastar70, humor70, laco70, podePagar70 } from '../v70/efeitos70';
import { dizer70, gente70, type Gente70 } from '../v70/dados/molde70';
import { entregarNoPortfolio71, PERFIL_DA_OC53 } from '../v53/arte/obra53';
import { retrato71, sortear71 } from './retrato71';
import { ANOS_DA_VOLTA71, CASOS_CADEIRA71, DESPEDIDA71, encomendaA71, oficioA71, oficioDeId71, TEM_CADEIRA71 } from './dados/atelie71';
import type { Caso71, Cliente71, Cx71, Efeito71, Encomenda71, Oficio71, Op71, Passo71 } from './dados/atelieTipos71';

export interface Historia71 { id: string; c: number; b?: Gente70; tema?: string }
export interface Pedido71 extends Historia71 { t: number }
export interface Trabalho71 extends Historia71 { t: number; passo: number; q: number; /** O que se decidiu em cada passo. */ op: number[]; bem?: boolean[]; ult?: string }
export interface Feito71 extends Historia71 { t: number; nota: number; voltou?: true }
export interface CasoA71 { tipo: 'volta' | 'caso'; id: string; c?: number; b?: Gente70; tema?: string; texto?: string; /** Quando a peça foi entregue. */ t?: number }
export interface Cadeira71 { dono: Gente70; modo: 'fixo' | 'parte'; desde: number }
interface Guardado71 { chave: string; clientes: Cliente71[]; feitos: Feito71[]; est?: string; tEst?: number; n: number }
export interface Atelie71 {
  of: string; mun: string; oc: string; desde: number; ano: number; n: number; andou: number;
  est?: string; tEst?: number; cadeira?: Cadeira71;
  clientes: Cliente71[]; pedidos: Pedido71[]; obra?: Trabalho71; feitos: Feito71[]; caso?: CasoA71;
  /** O último trabalho entregue, para a tela. */
  fim?: Historia71 & { t: number; nota: number; ganho: number }; aviso?: string; guardados?: Guardado71[];
}
export type OpAtelie71 =
  | { o: 'atelie71'; acao: 'aceitar'; id: string }
  | { o: 'atelie71'; acao: 'passo' | 'caso'; op: number }
  | { o: 'atelie71'; acao: 'estilo'; id: string }
  | { o: 'atelie71'; acao: 'cadeira'; i: number }
  | { o: 'atelie71'; acao: 'sair_cadeira' | 'por_conta' };

export const PASSOS_NO_ANO71 = 2;
const BOM = 76, OK = 56, NA_PORTA = 2, ANOS_PARA_MUDAR = 4;
export const quao71 = (nota: number): 0 | 1 | 2 => (nota >= BOM ? 0 : nota >= OK ? 1 : 2);
export const daCasa71 = (oc: string): boolean => /_salao$|_estudio$|_piloto$/.test(oc);
const POR_CONTA: Record<string, string> = { cabeleireiro_salao: 'cabeleireiro', manicure_salao: 'manicure', fotografo_estudio: 'fotografo', costureiro_piloto: 'costureiro' };

/* ------------------------------------------------------------------ ler */

const anosDe = (v: Vida, t: number) => Math.max(0, Math.floor((v.t - t) / 12));
export const oficioDaVida71 = (v: Vida): Oficio71 | undefined => (portaAtelie71(v) ? oficioA71(v.trabalho.atual?.ocupacaoId) : undefined);
const vale = (v: Vida, a: Atelie71 | undefined, of: Oficio71): a is Atelie71 => !!a && a.of === of.id && a.mun === v.moradia.municipioId;
export function ctx71(v: Vida, a: Atelie71): Cx71 {
  const r = retrato71(v), ano = anoDe(v.t);
  return { v, r, ano, br: paisDaVida(v) === 'BR', est: a.est, ...(a.cadeira ? { lugar: 'cadeira' as const } : {}), anos: anosDe(v, a.desde), feitos: a.feitos, fieis: a.clientes.filter(c => c.laco >= 60).length };
}
/** Um mês do ofício nesta cidade: a medida de todo pagamento. */
const mes = (v: Vida): number => { const e = v.trabalho.atual!; return tetoDosTrabalhosMiudos(v, ocupacao(e.ocupacaoId)); };
export const valor71 = (v: Vida, x: number): number => { const n = Math.abs(x) * mes(v), p = n >= 2000 ? 100 : 10; return Math.max(p, Math.round(n / p) * p); };
/** Quem é empregado divide com a casa (ou faz por fora, depois do expediente). */
export const pagamento71 = (v: Vida, e: Encomenda71, nota = 66): number => valor71(v, e.base * (daCasa71(v.trabalho.atual!.ocupacaoId) ? 0.4 : 1) * [1.15, 1, 0.6][quao71(nota)]);
export const clienteA71 = (a: Atelie71, k?: number): Cliente71 | undefined => (k === undefined ? undefined : a.clientes.find(c => c.k === k));
export const pessoaDoCliente71 = (v: Vida, c?: Cliente71): Pessoa | undefined => (c?.pid ? v.pessoas[c.pid] : undefined);
export const idadeDoCliente71 = (v: Vida, c: Cliente71): number => { const p = pessoaDoCliente71(v, c); return p ? idadePessoa(v, p) : c.g.idade + anosDe(v, c.t); };
/** O texto com os nomes da história. */
export function fala71(v: Vida, a: Atelie71, h: Partial<Historia71>, x: string): string {
  const c = clienteA71(a, h.c), eu: Gente70 = { nome: v.eu.nome, sobrenome: v.eu.sobrenome, genero: v.eu.genero, idade: idade(v) };
  return dizer70(x, { ano: anoDe(v.t), gente: { eu, ...(c ? { c: c.g } : {}), ...(h.b ? { b: h.b } : {}), ...(a.cadeira ? { d: a.cadeira.dono } : {}) }, nomes: { tema: h.tema ?? '', idade: c ? String(idadeDoCliente71(v, c)) : '' } });
}
export const nomeDoTrabalho71 = (v: Vida, a: Atelie71, h: Historia71): string => fala71(v, a, h, encomendaA71(oficioDeId71(a.of), h.id)?.t ?? '');
export const passoAtual71 = (a: Atelie71): Passo71 | undefined => (a.obra ? encomendaA71(oficioDeId71(a.of), a.obra.id)?.passos[a.obra.passo] : undefined);
export function casoAberto71(a: Atelie71): { t: string; x: string; ops: Op71[] } | undefined {
  const k = a.caso, of = oficioDeId71(a.of);
  if (!k || !of) return undefined;
  if (k.tipo === 'volta') { const e = encomendaA71(of, k.id); return e?.volta && { t: `Anos depois: ${e.t.charAt(0).toLowerCase()}${e.t.slice(1)}`, x: e.volta.x, ops: e.volta.ops }; }
  return [...of.casos, ...CASOS_CADEIRA71].find(c => c.id === k.id);
}
/** O que uma escolha muda, em palavras. */
export function efeito71(v: Vida, a: Atelie71, h: Partial<Historia71>, op: Op71): string {
  const nome = clienteA71(a, h.c)?.g.nome;
  const diz = (m: Efeito71): string => {
    const s: string[] = [];
    if (m.d) s.push(m.d > 0 ? `entram ${fmt(valor71(v, m.d))}` : `custa ${fmt(valor71(v, m.d))}`);
    if (m.q) s.push(m.q >= 10 ? 'o trabalho melhora muito' : m.q > 0 ? 'o trabalho melhora' : m.q <= -8 ? 'o trabalho piora muito' : 'o trabalho piora');
    if (m.l && nome) s.push(m.l >= 10 ? `${nome} não esquece` : m.l > 0 ? `${nome} gosta` : m.l <= -8 ? `${nome} se afasta` : `${nome} não gosta`);
    if (m.cl) s.push(`a freguesia ${m.cl > 0 ? 'cresce' : 'cai'}`);
    if (m.f) s.push(`o ânimo ${m.f > 0 ? 'sobe' : 'cai'}`);
    if (m.e) s.push(`o estresse ${m.e > 0 ? 'sobe' : 'cai'}`);
    return s.join(', ') || 'nada muda por agora';
  };
  return op.alt ? `${Math.round(op.alt[0] * 100)}% de chance: ${diz(op.m)}. Senão, ${diz(op.alt[2])}.` : `${cap70(diz(op.m))}.`;
}
/** Os estilos que existem nesta época e o que falta para os outros. */
export const estilos71 = (v: Vida, a: Atelie71) => { const c = ctx71(v, a); return (oficioDeId71(a.of)?.estilos ?? []).map(s => ({ ...s, pode: (!s.desde || c.ano >= s.desde) && (!s.quando || s.quando(c)) })); };
/** O ano em que já dá para mudar de estilo de novo (nada, se já dá). */
export const esperaDoEstilo71 = (v: Vida, a: Atelie71): number | undefined => (a.tEst !== undefined && anosDe(v, a.tEst) < ANOS_PARA_MUDAR ? anoDe(a.tEst) + ANOS_PARA_MUDAR : undefined);
/** As duas cadeiras para alugar: a de preço fixo, numa rua cheia, e a dividida. As mesmas por três anos. */
export function cadeiras71(v: Vida): { dono: Gente70; modo: 'fixo' | 'parte' }[] {
  const ano = anoDe(v.t), r = rngDe(v.id, 'cadeira71', v.moradia.municipioId, Math.floor(ano / 3)), us = new Set([v.eu.nome]), pais = paisDaVida(v);
  return [{ dono: gente70(r, pais, ano, r.int(45, 66), us), modo: 'fixo' }, { dono: gente70(r, pais, ano, r.int(38, 62), us), modo: 'parte' }];
}
export const aluguel71 = (v: Vida): number => valor71(v, 0.1);
const fatorDaCadeira = (c?: Cadeira71) => (!c ? 1 : c.modo === 'fixo' ? 1.1 : 0.92);
/** O caminho até a moda: a primeira coleção, a segunda, o desfile. */
export const naModa71 = (a: Pick<Atelie71, 'feitos'>): number => ['col1', 'col2', 'desfile'].filter(id => a.feitos.some(f => f.id === id && f.nota >= OK)).length;

/* ------------------------------------------------------------------ montar o ano */

function novoCliente(v: Vida, a: Atelie71, e: Encomenda71, r: Rng): Cliente71 {
  const ocupados = new Set(a.pedidos.map(p => p.c)), of = oficioDeId71(a.of);
  const fieis = a.clientes.filter(c => !c.pid && c.laco >= 55 && !ocupados.has(c.k) && a.obra?.c !== c.k);
  const cabe = fieis.filter(c => (!e.o.g || c.g.genero === e.o.g) && idadeDoCliente71(v, c) >= e.idade[0] && idadeDoCliente71(v, c) <= e.idade[1]);
  const volta = r.chance(0.35), indica = r.chance(0.55), qual = r.next();
  if (cabe.length && volta) return cabe[Math.floor(qual * cabe.length)];
  const us = new Set([v.eu.nome, ...a.clientes.map(c => c.g.nome)]), quem = fieis.filter(c => c.laco >= 60);
  const genero = e.o.g ?? (of?.id === 'barbeiro' && r.chance(0.8) ? 'masculino' : of?.id === 'manicure' && r.chance(0.7) ? 'feminino' : undefined);
  return { k: Math.max(0, ...a.clientes.map(c => c.k)) + 1, g: gente70(r, paisDaVida(v), anoDe(v.t), r.int(...e.idade), us, genero), t: v.t, laco: 45, n: 0, ...(quem.length && indica ? { por: quem[Math.floor(qual * quem.length)].k } : {}) };
}
const daVida71 = (v: Vida, e: Encomenda71): Pessoa[] => (e.o.vida?.(v) ?? []).filter((p): p is Pessoa => !!p?.vivo && !p.especie && idadePessoa(v, p) >= e.idade[0]);
function porNaPorta(v: Vida, a: Atelie71, of: Oficio71): void {
  a.pedidos = a.pedidos.filter(p => v.t - p.t < 36 && clienteA71(a, p.c) && (!clienteA71(a, p.c)!.pid || pessoaDoCliente71(v, clienteA71(a, p.c))?.vivo));
  for (let k = 0; a.pedidos.length < NA_PORTA && k < NA_PORTA; k++) {
    const c = ctx71(v, a), r = rngDe(v.id, 'atelie71', of.id, v.t, a.n, k), ests = new Set(estilos71(v, a).filter(s => s.pode).map(s => s.id));
    const cands = of.encomendas.filter(e => e.est.some(s => ests.has(s)) && !a.pedidos.some(p => p.id === e.id) && a.obra?.id !== e.id && (!e.o.quando || e.o.quando(c)) && (!e.o.vida || daVida71(v, e).length > 0))
      .map(e => ({ id: e.id, peso: (e.o.peso ?? 1) * (!a.est ? 1 : e.est.includes(a.est) ? 4 : 0.8), regra: { espera: 9, unica: e.o.unica } }));
    // Primeiro o que estas mãos nunca fizeram (mesmo que alguém já tenha pedido e ido embora); só depois um trabalho parecido com outro.
    const novas = cands.filter(y => !a.feitos.some(f => f.id === y.id)), pool = `at_${of.id}`;
    const x = sortear71(v, pool, novas, c, r) ?? (novas.length ? r.pick(novas) : sortear71(v, pool, cands, c, r)), e = x && encomendaA71(of, x.id);
    if (!e) return;
    let cli: Cliente71;
    if (e.o.vida) {
      const p = r.pick(daVida71(v, e));
      cli = a.clientes.find(y => y.pid === p.id) ?? { k: Math.max(0, ...a.clientes.map(y => y.k)) + 1, pid: p.id, g: { nome: p.nome, sobrenome: p.sobrenome, genero: p.genero, idade: idadePessoa(v, p) }, t: v.t, laco: 60, n: 0 };
    } else cli = novoCliente(v, a, e, r);
    if (!a.clientes.includes(cli)) a.clientes.push(cli);
    const us = new Set([v.eu.nome, ...a.clientes.map(y => y.g.nome)]);
    a.pedidos.push({ id: e.id, c: cli.k, t: v.t, ...(e.o.b ? { b: gente70(r, paisDaVida(v), anoDe(v.t), r.int(...e.o.b), us, e.o.bg) } : {}), ...(e.o.temas ? { tema: r.pick(e.o.temas) } : {}) });
  }
}
function trazerCaso(v: Vida, a: Atelie71, of: Oficio71): void {
  a.caso = undefined;
  const c = ctx71(v, a), r = rngDe(v.id, 'atelie71caso', of.id, v.t);
  const voltas = a.feitos.filter(f => !f.voltou && f.nota >= OK && v.t - f.t >= (ANOS_DA_VOLTA71[f.id] ?? 3) * 12 && encomendaA71(of, f.id)?.volta && clienteA71(a, f.c));
  const quer = r.chance(0.6), dado = r.chance(0.72);
  if (voltas.length && quer) { const f = r.pick(voltas); f.voltou = true; a.caso = { tipo: 'volta', id: f.id, c: f.c, b: f.b, tema: f.tema, t: f.t }; return; }
  if (!dado) return;
  const comNome = (g?: string) => a.clientes.filter(x => !x.pid && x.n > 0 && x.laco >= 40 && a.obra?.c !== x.k && (!g || x.g.genero === g));
  const pede = (k: Caso71) => /\{c\b/.test(k.x + k.ops.map(y => y.r + y.t).join(''));
  const x = sortear71(v, `atc_${of.id}`, [...of.casos, ...CASOS_CADEIRA71].filter(k => (!k.quando || k.quando(c)) && (!pede(k) || comNome(k.g).length)).map(k => ({ id: k.id, peso: 1, regra: { espera: 12 } })), c, r);
  const k = x && [...of.casos, ...CASOS_CADEIRA71].find(y => y.id === x.id);
  if (k) a.caso = { tipo: 'caso', id: k.id, ...(pede(k) ? { c: r.pick(comNome(k.g)).k } : {}) };
}
const chaveG = (of: string, mun: string) => `${of}@${mun}`;
/** Sai do ofício ou da cidade: os clientes ficam guardados, e o que estava em cima da mesa tem um fim. */
function fechar(v: Vida, a: Atelie71): Guardado71[] {
  const o71 = a.obra, passou = o71 && o71.passo >= 2;
  if (o71) escrever(v, { texto: passou ? `Terminou às pressas, antes de sair: ${nomeDoTrabalho71(v, a, o71)}, para ${clienteA71(a, o71.c)?.g.nome}.` : `${nomeDoTrabalho71(v, a, o71)}, para ${clienteA71(a, o71.c)?.g.nome}, ficou com um colega de ofício.`, relevancia: 'cotidiano', tema: 'trabalho' });
  const g: Guardado71 = { chave: chaveG(a.of, a.mun), clientes: a.clientes.filter(c => c.n > 0).sort((x, y) => y.laco - x.laco).slice(0, 8), feitos: a.feitos.slice(-20), est: a.est, tEst: a.tEst, n: a.n };
  return [...(a.guardados ?? []).filter(x => x.chave !== g.chave), ...(a.clientes.some(c => c.n > 0) ? [g] : [])].slice(-4);
}
function abrir(v: Vida, of: Oficio71): Atelie71 {
  const antes = v.atelie71, gs = antes ? fechar(v, antes) : [], volta = gs.find(g => g.chave === chaveG(of.id, v.moradia.municipioId));
  // Mudou de cidade e não de ofício: o estilo e o que já se fez vão na mala; os clientes, não.
  const mesmo = antes?.of === of.id ? antes : undefined, seg = volta ?? gs.find(g => g.chave.startsWith(`${of.id}@`));
  const a: Atelie71 = {
    of: of.id, mun: v.moradia.municipioId, oc: v.trabalho.atual!.ocupacaoId, desde: mesmo?.desde ?? v.trabalho.atual!.tInicio, ano: v.t, n: seg?.n ?? 0, andou: 0,
    ...(seg?.est ? { est: seg.est, tEst: seg.tEst } : {}), clientes: volta?.clientes ?? [], pedidos: [], feitos: volta?.feitos ?? (mesmo ? mesmo.feitos.map(f => ({ ...f, voltou: true as const })) : []), guardados: gs.filter(g => g !== volta),
    ...(volta?.clientes.length ? { aviso: `Quem era seu cliente em ${municipio(v.moradia.municipioId).nome} soube que você voltou.` } : mesmo?.clientes.some(c => c.n > 0) ? { aviso: `Cidade nova: a agenda ficou com ${municipio(mesmo.mun).nome}, e as mãos vieram com você.` } : {})
  };
  v.atelie71 = a;
  porNaPorta(v, a, of);
  return a;
}
/** O estado para agir (abre a agenda na primeira vez). */
function estado(v: Vida): Atelie71 | undefined { const of = oficioDaVida71(v); return !of ? undefined : vale(v, v.atelie71, of) ? v.atelie71 : abrir(v, of); }
/** O estado para a tela: igual ao que a primeira ação vai criar, sem mexer na vida. */
export function lerAtelie71(v: Vida): Atelie71 | undefined {
  const of = oficioDaVida71(v);
  if (!of) return undefined;
  if (vale(v, v.atelie71, of)) return v.atelie71;
  return abrir({ ...v, biografia: [...v.biografia], vistos53: structuredClone(v.vistos53 ?? {}), atelie71: structuredClone(v.atelie71) } as Vida, of);
}

/* ------------------------------------------------------------------ agir */

export function dispAtelie71(v: Vida, op: OpAtelie71): Veredito {
  const a = lerAtelie71(v), of = oficioDaVida71(v), e = v.trabalho.atual;
  if (!a || !of || !e) return bloqueio('impossivel', 'Isso é de outro ofício.');
  const paga = (o71?: Op71) => (o71 ? podePagar70(v, (() => { const d = Math.min(o71.m.d ?? 0, o71.alt?.[2].d ?? 0); return d < 0 ? valor71(v, d) : 0; })()) : bloqueio('impossivel', 'Isso já passou.'));
  switch (op.acao) {
    case 'aceitar': return a.obra ? bloqueio('requisito', 'Termine o que está na mesa antes.') : a.pedidos.some(p => p.id === op.id) ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa já foi embora.');
    case 'passo': return !a.obra ? bloqueio('impossivel', 'Não há encomenda na mesa.') : a.andou >= PASSOS_NO_ANO71 ? bloqueio('requisito', 'O resto é para o ano que vem.') : paga(passoAtual71(a)?.ops[op.op]);
    case 'caso': return a.caso?.texto ? bloqueio('requisito', 'Você já decidiu.') : paga(casoAberto71(a)?.ops[op.op]);
    case 'estilo': {
      const s = estilos71(v, a).find(x => x.id === op.id);
      if (!s) return bloqueio('impossivel', 'Isso não existe.');
      if (a.est === op.id) return bloqueio('requisito', 'É o que você já faz.');
      if (!s.pode) return bloqueio('requisito', s.falta ?? 'Ainda não.');
      { const ate = esperaDoEstilo71(v, a); return ate ? bloqueio('requisito', `Fama leva tempo para mudar: espere até ${ate}.`) : PERMITIDO; }
    }
    case 'cadeira': return !TEM_CADEIRA71.has(a.of) || daCasa71(e.ocupacaoId) ? bloqueio('impossivel', 'Só para quem trabalha por conta.') : a.cadeira ? bloqueio('requisito', 'Você já tem uma cadeira.') : cadeiras71(v)[op.i] ? PERMITIDO : bloqueio('impossivel', 'Essa cadeira não existe.');
    case 'sair_cadeira': return !a.cadeira ? bloqueio('impossivel', 'Você não aluga cadeira.') : v.t - a.cadeira.desde < 12 ? bloqueio('requisito', 'O combinado foi de um ano.') : PERMITIDO;
    case 'por_conta': return !POR_CONTA[e.ocupacaoId] ? bloqueio('impossivel', 'Você já trabalha por conta.') : a.clientes.filter(c => c.laco >= 60 && c.n > 0).length < 2 ? bloqueio('requisito', 'Falta clientela sua: duas pessoas que iriam com você.') : PERMITIDO;
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}
function mexer(v: Vida, a: Atelie71, h: Partial<Historia71>, m: Efeito71): void {
  const e = v.trabalho.atual!, c = clienteA71(a, h.c);
  if (m.d) { const n = valor71(v, m.d); gastar70(v, 'Encomendas', m.d > 0 ? -n : n); }
  if (m.l && c) { c.laco = clamp(c.laco + m.l); if (c.pid) laco70(v, c.pid, Math.round(m.l / 2)); }
  if (m.cl) mudarFreguesia(v, m.cl);
  humor70(v, { feliz: m.f, estresse: m.e });
  void e;
}
function mudarFreguesia(v: Vida, n: number): void {
  const e = v.trabalho.atual;
  if (!e || e.clientela === undefined) { if (e) e.desempenho = clamp((e.desempenho ?? 50) + Math.sign(n)); return; }
  e.clientela = Math.round(clamp(e.clientela + (n > 0 ? n * (1 - e.clientela / 130) : n)));
  e.salario = rendaDeClientela(v, ocupacao(e.ocupacaoId), e.clientela, e);
}
function escolher(v: Vida, a: Atelie71, h: Historia71 | CasoA71, op: Op71, semente: string): { texto: string; m: Efeito71; bem: boolean } {
  const bem = !op.alt || rngDe(v.id, 'ate71', semente, v.t).chance(op.alt[0]), m = bem ? op.m : op.alt![2];
  mexer(v, a, h, m);
  return { texto: fala71(v, a, h, bem ? op.t : op.alt![1]), m, bem };
}
function entregar(v: Vida, a: Atelie71): string {
  const w = a.obra!, of = oficioDeId71(a.of)!, e = encomendaA71(of, w.id)!, c = clienteA71(a, w.c)!, oc = v.trabalho.atual!.ocupacaoId;
  const nota = Math.round(clamp(w.q + rngDe(v.id, 'fim71', a.n, w.id).normal() * 5)), k = quao71(nota), titulo = nomeDoTrabalho71(v, a, w), ganho = pagamento71(v, e, nota);
  const texto = fala71(v, a, w, e.fim[k]);
  gastar70(v, `${titulo}, para ${c.g.nome}`, -ganho);
  a.obra = undefined; a.n++; c.n++; c.laco = clamp(c.laco + [12, 5, -12][k]);
  a.feitos = [...a.feitos, { id: w.id, c: w.c, b: w.b, tema: w.tema, t: v.t, nota }].slice(-30);
  a.fim = { id: w.id, c: w.c, b: w.b, tema: w.tema, t: v.t, nota, ganho };
  humor70(v, { feliz: [5, 2, -3][k], estresse: [-2, -1, 3][k] });
  mudarFreguesia(v, [5, 2, -3][k]);
  escrever(v, { texto: `${titulo}, para ${c.g.nome}. ${texto}`, relevancia: k === 0 ? 'biografia' : 'cotidiano', tema: 'trabalho', tom: k === 2 ? 'ruim' : 'bom' });
  if (PERFIL_DA_OC53[oc] === 'visual') entregarNoPortfolio71(v, { titulo, quem: c.g.nome, resultado: (['sucesso', 'morno', 'fracasso'] as const)[k], texto });
  porNaPorta(v, a, of);
  return texto;
}
export function fazerAtelie71(v: Vida, op: OpAtelie71): string {
  const a = estado(v)!, of = oficioDeId71(a.of)!;
  switch (op.acao) {
    case 'aceitar': {
      const p = a.pedidos.find(x => x.id === op.id)!, e = encomendaA71(of, p.id)!, d = ocupacao(v.trabalho.atual!.ocupacaoId).habilidade?.dominio;
      const doEstilo = a.est && e.est.includes(a.est) ? 6 + Math.min(6, anosDe(v, a.tEst ?? v.t) * 1.5) : 0;
      a.pedidos = a.pedidos.filter(x => x !== p); a.fim = undefined; a.aviso = undefined;
      a.obra = { id: p.id, c: p.c, b: p.b, tema: p.tema, t: v.t, passo: 0, q: Math.round(40 + Math.min(90, d ? habilidade(v, d) : 55) * 0.2 + doEstilo), op: [] };
      return `Combinado com ${clienteA71(a, p.c)!.g.nome}.`;
    }
    case 'passo': {
      const w = a.obra!, r = escolher(v, a, w, passoAtual71(a)!.ops[op.op], `${a.n}${w.id}${w.passo}`);
      w.q += r.m.q ?? 0; w.op.push(op.op); w.passo++; w.ult = r.texto; a.andou++;
      return w.passo >= encomendaA71(of, w.id)!.passos.length ? `${r.texto} ${entregar(v, a)}` : r.texto;
    }
    case 'caso': { const k = a.caso!, r = escolher(v, a, k, casoAberto71(a)!.ops[op.op], `caso${k.id}`), c = clienteA71(a, k.c); k.texto = r.texto; if (k.tipo === 'volta' && DESPEDIDA71.has(k.id) && c) c.laco = 0; return r.texto; }
    case 'estilo': {
      const s = of.estilos.find(x => x.id === op.id)!, mudou = !!a.est;
      a.est = s.id; a.tEst = v.t;
      // Quem espera por um trabalho de outro estilo continua esperando; os próximos já vêm pelo novo.
      escrever(v, { texto: `${mudou ? 'Mudou de rumo no ofício' : 'Escolheu o seu rumo no ofício'}: ${s.nome.toLowerCase()}.`, relevancia: 'biografia', tema: 'trabalho', escolha: true });
      return `${s.nome}. ${s.quem}`;
    }
    case 'cadeira': {
      const x = cadeiras71(v)[op.i]; a.cadeira = { ...x, desde: v.t }; mudarFreguesia(v, 3);
      escrever(v, { texto: `Alugou uma cadeira ${a.of === 'barbeiro' ? 'na barbearia' : 'no salão'} de ${x.dono.nome} ${x.dono.sobrenome}.`, relevancia: 'biografia', tema: 'trabalho', escolha: true });
      return `${x.dono.nome} entregou a chave da gaveta. "A do espelho torto é a sua."`;
    }
    case 'sair_cadeira': {
      const d = a.cadeira!.dono, vao = a.clientes.filter(c => c.laco >= 60 && c.n > 0).length; a.cadeira = undefined; mudarFreguesia(v, vao >= 3 ? 0 : -4);
      const e = v.trabalho.atual!; if (e.clientela !== undefined) e.salario = rendaDeClientela(v, ocupacao(e.ocupacaoId), e.clientela, e);
      return vao >= 3 ? `Você devolveu a chave a ${d.nome}. Os clientes foram com você.` : `Você devolveu a chave a ${d.nome}. Parte dos clientes ficou com o espelho.`;
    }
    case 'por_conta': {
      const vao = a.clientes.filter(c => c.laco >= 60 && c.n > 0).length, e = contratar(v, rngDe(v.id, 'porconta71', v.t), ocupacao(POR_CONTA[v.trabalho.atual!.ocupacaoId]), 'oportunidade');
      a.oc = e.ocupacaoId; e.clientela = clamp((e.clientela ?? 20) + Math.min(25, vao * 5)); e.salario = rendaDeClientela(v, ocupacao(e.ocupacaoId), e.clientela, e);
      return `Você saiu por conta própria. ${vao} clientes foram com você.`;
    }
  }
}
registrarExtra38(['atelie71'], dispAtelie71, fazerAtelie71);

/* ------------------------------------------------------------------ o ano */

/** O ano passou sem ninguém mexer na encomenda: ela anda sozinha, sem capricho e sem castigo. */
function andarSozinha(v: Vida, a: Atelie71): void {
  const total = encomendaA71(oficioDeId71(a.of), a.obra!.id)?.passos.length ?? 0;
  if (!total) { a.obra = undefined; return; }
  a.obra!.passo = Math.min(total, a.obra!.passo + PASSOS_NO_ANO71); a.obra!.q += 5;
  if (a.obra!.passo >= total) entregar(v, a);
}
registrarGanchoDoAno39((v: Vida) => {
  const a = v.atelie71, of = oficioDaVida71(v);
  if (!a) return;
  // Abriu o próprio salão: quem sentava na cadeira alugada vem junto.
  if (v.trabalho.atual?.ocupacaoId === 'dono_salao' && TEM_CADEIRA71.has(a.of)) {
    const n = v.caminhos.negocio, vao = a.clientes.filter(c => c.laco >= 60 && c.n > 0);
    if (n && vao.length) { n.reputacao = clamp((n.reputacao ?? 40) + Math.min(15, vao.length * 3)); escrever(v, { texto: `${vao[0].g.nome} foi a primeira pessoa a sentar na cadeira do seu salão${vao.length > 1 ? `, e atrás vieram mais ${vao.length - 1}` : ''}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' }); }
  }
  if (!of) { if (a.obra || a.clientes.length) { const gs = fechar(v, a); v.atelie71 = { ...a, obra: undefined, cadeira: undefined, pedidos: [], clientes: [], caso: undefined, fim: undefined, feitos: [], mun: '', guardados: gs }; } return; }
  if (!vale(v, a, of)) { abrir(v, of); return; }
  a.oc = v.trabalho.atual!.ocupacaoId;
  if (a.cadeira) { if (a.cadeira.modo === 'fixo') gastar70(v, 'Aluguel da cadeira', aluguel71(v) * 12); mudarFreguesia(v, a.cadeira.modo === 'fixo' ? 4 : 3); }
  if (a.obra && a.andou === 0) andarSozinha(v, a);
  a.andou = 0; a.ano = v.t; a.aviso = undefined;
  // Os que não voltaram saem da lista; quem tem história fica.
  const presos = new Set([a.obra?.c, ...a.pedidos.map(p => p.c), ...a.feitos.filter(f => !f.voltou).map(f => f.c)]);
  if (a.clientes.length > 16) { const sai = [...a.clientes].sort((x, y) => x.laco - y.laco).filter(c => !presos.has(c.k)).slice(0, a.clientes.length - 16); a.clientes = a.clientes.filter(c => !sai.includes(c)); }
  trazerCaso(v, a, of);
  if (!a.obra) porNaPorta(v, a, of);
});

const precoAntes = GANCHO_DA_OBRA71.preco;
GANCHO_DA_OBRA71.preco = (v, oc) => (precoAntes?.(v, oc) ?? 1) * (v.atelie71 && oficioA71(oc)?.id === v.atelie71.of ? fatorDaCadeira(v.atelie71.cadeira) * (1 + naModa71(v.atelie71) * 0.08) : 1);
