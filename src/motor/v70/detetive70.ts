/**
 * VIDA 70 · O DETETIVE PARTICULAR: os casos da trilha `investigacao`.
 *
 *   caso grande   um por ano (dois na agência). Cinco dias; cada lugar gasta um. As pistas vão para o quadro, e duas que
 *                 se explicam viram uma conclusão. Quem foi, quem é quem e as pistas são fixados quando o caso nasce.
 *                 Duas conclusões contra a pessoa certa provam; menos que isso, ela escapa; a pessoa errada tem preço.
 *   caso curto    até dois por ano, uma decisão.
 *   caso antigo   uma pasta por vez, um passo por ano, cinco passos.
 *
 * Estado: `v.detetive70` (opcional). O caso aberto que o ano atravessa se fecha sozinho, com texto.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { ocupacao, ocupacaoOuNula } from '../dados/ocupacoes';
import { paisDoCatalogo } from '../mundo/registro';
import { paisDaVida } from '../mundo/vida';
import { sortearSobrenome } from '../dados/nomes';
import { contratar, elegibilidade, experienciaNaTrilha } from '../sistemas/trabalho';
import { custosDoTrabalho } from '../sistemas/carreira';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { gastar70, podePagar70, preco70 } from './efeitos70';
import { dizer70, gente70, type Elenco70, type Gente70 } from './dados/molde70';
import type { Historia70, Pista70 } from './dados/tiposCasos70';
import { CASOS_A70 } from './dados/casosA70';
import { CASOS_B70 } from './dados/casosB70';
import { ANTIGOS_70, CURTOS_70, type Antigo70, type Curto70, type Muda70, type Saida70 } from './dados/curtos70';

export const HISTORIAS_70: readonly Historia70[] = [...CASOS_A70, ...CASOS_B70];
export const DIAS70 = 5, PROVAS70 = 2, CURTOS_NO_ANO70 = 2, INFORMANTES70 = 4;

export type FimDoCaso70 = 'certo' | 'escapou' | 'errado' | 'largou';
export interface Caso70 extends Elenco70 {
  id: string; n: number; culpado: string; dias: number; idos: string[]; ligadas: string[]; paga: number;
  mais?: true; ajuda?: string;
  fim?: { como: FimDoCaso70; quem?: string; texto: string; mudou: string[] };
}
export interface Informante70 { nome: string; genero: Gente70['genero']; idade: number; oque: string; t: number; ajudou: number }
export interface LivroDoAno70 { ano: number; casos: number; salario: number; sala: number; ajuda: number }
export interface Detetive70 {
  desde: number; rep: number; n: number;
  caso?: Caso70;
  feitos: { id: string; t: number; como: FimDoCaso70; titulo: string }[];
  curtos: { id: string; t: number; op: number; texto: string }[];
  antigo?: { id: string; v: 'a' | 'b'; gente: Record<string, Gente70>; passo: number; p: number; t: number; textos: string[] };
  antigos: { id: string; t: number; bem: boolean; texto: string }[];
  inf: Informante70[];
  livro: LivroDoAno70; livros: LivroDoAno70[];
}
export type OpDetetive70 =
  | { o: 'detetive70'; acao: 'pegar' | 'mais' | 'informante' | 'largar' | 'contratar' | 'escritorio' | 'agencia' | 'pasta' }
  | { o: 'detetive70'; acao: 'ir'; lugar: string }
  | { o: 'detetive70'; acao: 'ligar'; a: string; b: string }
  | { o: 'detetive70'; acao: 'acusar'; quem: string }
  | { o: 'detetive70'; acao: 'curto'; id: string; op: number }
  | { o: 'detetive70'; acao: 'passo'; op: number };

/* ------------------------------------------------------------------ quem é você na profissão */

export const DEGRAUS70 = ['ajudante_detetive', 'detetive_particular', 'detetive_escritorio', 'detetive_agencia'] as const;
export const degrau70 = (v: Vida): number => DEGRAUS70.indexOf(v.trabalho.atual?.ocupacaoId as typeof DEGRAUS70[number]);
const preso = (v: Vida) => !!v.justica?.prisao;
const vazio = (v: Vida): Detetive70 => ({ desde: v.t, rep: 20, n: 0, feitos: [], curtos: [], antigos: [], inf: [], livro: livroNovo(v), livros: [] });
const livroNovo = (v: Vida): LivroDoAno70 => ({ ano: anoDe(v.t), casos: 0, salario: 0, sala: 0, ajuda: 0 });
export const estado70 = (v: Vida): Detetive70 => v.detetive70 ?? vazio(v);
const est = (v: Vida): Detetive70 => (v.detetive70 ??= vazio(v));
export const resolvidos70 = (v: Vida): number => estado70(v).feitos.filter(f => f.como === 'certo').length;
export const CASOS_POR_ANO70 = (v: Vida): number => (degrau70(v) === 3 ? 2 : 1);
export const fama70 = (rep: number): string => (rep >= 80 ? 'Seu nome abre portas na cidade' : rep >= 60 ? 'Os advogados indicam você' : rep >= 40 ? 'Já procuram você pelo nome' : rep >= 20 ? 'Pouca gente conhece seu trabalho' : 'Seu nome anda malfalado');
/** A parte que fica com você: a agência dos outros fica com o resto. */
const PARTE = [0.15, 0.3, 1, 1.5];
const valor = (v: Vida, base: number) => preco70(v, base * (PARTE[degrau70(v)] ?? 0.15) * (0.8 + estado70(v).rep / 250));

/* ------------------------------------------------------------------ a oferta do ano */

const semBairro = new Set(['america_norte', 'america_sul', 'america_central_caribe', 'europa', 'oceania']);
function cabe(v: Vida, h: Historia70): boolean {
  const ano = anoDe(v.t);
  if ((h.desde && ano < h.desde) || (h.ate && ano > h.ate)) return false;
  if (h.cristao) { try { return semBairro.has(paisDoCatalogo(paisDaVida(v)).regiao); } catch { return false; } }
  return true;
}
const RUAS = ['das Flores', 'do Comércio', 'da Estação', 'do Porto', 'das Laranjeiras', 'do Moinho', 'da Fonte', 'do Teatro', 'da Ladeira', 'dos Ferreiros'];

/** O caso, com quem é quem já decidido. Puro: a mesma vida, no mesmo número de caso, vê sempre o mesmo. */
export function criarCaso70(v: Vida, h: Historia70, n: number, culpado?: string): Caso70 {
  const r = rngDe(v.id, 'caso70', n, h.id);
  const pais = paisDaVida(v), ano = anoDe(v.t), usados = new Set<string>([v.eu.nome]);
  const gente: Record<string, Gente70> = { x: gente70(r, pais, ano, h.idadeCliente, usados) };
  for (const [k, i] of Object.entries(h.outros ?? {})) gente[k] = gente70(r, pais, ano, i, usados);
  for (const s of h.suspeitos) {
    const par = h.casal?.[0] === s.k ? gente[h.casal[1]] : undefined;
    const mesmo = par ? ano >= 2010 && r.chance(0.08) : false;
    gente[s.k] = gente70(r, pais, ano, s.idade, usados, par ? (mesmo ? par.genero : par.genero === 'feminino' ? 'masculino' : 'feminino') : undefined);
  }
  const podem = h.suspeitos.filter(s => s.culpa).map(s => s.k);
  return { id: h.id, n, ano, gente, nomes: { rua: r.pick(RUAS), bairro: sortearSobrenome(r, pais) }, culpado: culpado ?? r.pick(podem), dias: DIAS70 + (degrau70(v) === 3 ? 2 : 0), idos: [], ligadas: [], paga: valor(v, h.paga) };
}
/** O próximo caso na mesa (sem repetir história enquanto houver outra). */
export function oferta70(v: Vida): Caso70 | undefined {
  const d = estado70(v);
  if (degrau70(v) < 0 || (d.caso && !d.caso.fim) || casosDoAno70(v) >= CASOS_POR_ANO70(v)) return undefined;
  const todas = HISTORIAS_70.filter(h => cabe(v, h));
  const novas = todas.filter(h => !d.feitos.some(f => f.id === h.id));
  const lista = novas.length ? novas : todas.filter(h => h.id !== d.feitos[d.feitos.length - 1]?.id);
  if (!lista.length) return undefined;
  return criarCaso70(v, rngDe(v.id, 'oferta70', d.n).pick(lista), d.n + 1);
}
export const casosDoAno70 = (v: Vida): number => { const d = estado70(v); return d.feitos.filter(f => f.t === v.t).length + (d.caso && !d.caso.fim ? 1 : 0); };
export const historia70 = (id: string): Historia70 | undefined => HISTORIAS_70.find(h => h.id === id);

/* ------------------------------------------------------------------ o quadro */

export interface PistaNoQuadro70 { id: string; lugar: string; titulo: string; texto: string }
/** Todas as pistas desta versão do caso: as de sempre, as de quem foi e as que explicam quem não foi. */
export function pistas70(c: Caso70): PistaNoQuadro70[] {
  const h = historia70(c.id);
  if (!h) return [];
  const cada = (k: string, ps: readonly Pista70[]) => ps.map(([lugar, t, d], i) => ({ id: `${k}${i}`, lugar, titulo: dizer70(t, c), texto: dizer70(d, c) }));
  return [...cada('_', h.base), ...h.suspeitos.flatMap(s => cada(s.k, s.k === c.culpado && s.culpa ? s.culpa.p : [s.limpo[0], s.limpo[1]]))];
}
export const naMao70 = (c: Caso70): PistaNoQuadro70[] => { const ps = pistas70(c); return c.idos.flatMap(l => ps.filter(p => p.lugar === l)); };
export interface Ligacao70 { id: string; quem: string; conclui: string; contra: boolean; contradicao?: boolean }
export function ligacoes70(c: Caso70): Ligacao70[] {
  const h = historia70(c.id);
  if (!h) return [];
  return h.suspeitos.flatMap((s): Ligacao70[] => s.k === c.culpado && s.culpa
    ? s.culpa.liga.map(([a, b, t, x]) => ({ id: `${s.k}${a}+${s.k}${b}`, quem: s.k, conclui: dizer70(t, c), contra: true, ...(x ? { contradicao: true } : {}) }))
    : [{ id: `${s.k}0+${s.k}1`, quem: s.k, conclui: dizer70(s.limpo[2], c), contra: false }]);
}
const par = (a: string, b: string) => [a, b].sort().join('+');
export const provas70 = (c: Caso70, quem: string): number => ligacoes70(c).filter(l => l.contra && l.quem === quem && c.ligadas.includes(l.id)).length;
const PEDE_PARA_ACUSAR = 3;

/* ------------------------------------------------------------------ casos curtos e antigos */

/** Quem bate à porta este ano. Puro; o que já foi respondido este ano continua na lista, com a resposta. */
export function curtos70(v: Vida): { c: Curto70; e: Elenco70; feito?: { op: number; texto: string } }[] {
  if (degrau70(v) < 0) return [];
  const d = estado70(v), ano = anoDe(v.t);
  const antes = d.curtos.filter(x => x.t !== v.t);
  const cabem = CURTOS_70.filter(c => ano >= (c.desde ?? 0));
  const novos = cabem.filter(c => !antes.some(x => x.id === c.id));
  const lista = novos.length >= CURTOS_NO_ANO70 ? novos : cabem;
  const r = rngDe(v.id, 'curtos70', v.t);
  const out: Curto70[] = [];
  while (out.length < CURTOS_NO_ANO70) { const c = r.pick(lista); if (!out.includes(c)) out.push(c); }
  return out.map(c => { const f = d.curtos.find(x => x.id === c.id && x.t === v.t); return { c, e: elencoCurto(v, c), ...(f ? { feito: { op: f.op, texto: f.texto } } : {}) }; });
}
function elencoCurto(v: Vida, c: { id: string; fem?: true }): Elenco70 {
  const r = rngDe(v.id, 'gente70', v.t, c.id), usados = new Set([v.eu.nome]), pais = paisDaVida(v), ano = anoDe(v.t);
  return { ano, gente: { x: gente70(r, pais, ano, r.int(32, 68), usados), a: gente70(r, pais, ano, r.int(28, 60), usados, c.fem ? 'feminino' : undefined) } };
}
/** O que o botão promete: os mesmos números que a escolha aplica. */
export function efeitoCurto70(v: Vida, s: Saida70): string {
  const diz = (m: Muda70) => {
    const o: string[] = [];
    if (m.d) o.push(`recebe ${fmt(valor(v, m.d))}`);
    if (m.rep) o.push(m.rep > 0 ? 'seu nome sobe' : m.rep <= -5 ? 'seu nome cai muito' : 'seu nome cai');
    if (m.f) o.push(m.f > 0 ? 'o ânimo sobe' : 'o ânimo cai');
    if (m.e) o.push(m.e > 0 ? 'o estresse sobe' : 'o estresse cai');
    return o.join(', ') || 'nada muda';
  };
  const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
  return s.chance === undefined ? `${cap(diz(s.m))}.` : `${Math.round(s.chance * 10)} chances em 10: ${diz(s.m)}. Senão, ${diz(s.m2 ?? {})}.`;
}
export const antigo70 = (id: string): Antigo70 | undefined => ANTIGOS_70.find(a => a.id === id);
export function pastaNova70(v: Vida): Antigo70 | undefined {
  const d = estado70(v);
  if (d.antigo || degrau70(v) < 1) return undefined;
  const lista = ANTIGOS_70.filter(a => anoDe(v.t) >= a.desde && !d.antigos.some(x => x.id === a.id));
  return lista.length ? rngDe(v.id, 'pasta70', d.antigos.length).pick(lista) : undefined;
}

/* ------------------------------------------------------------------ o que dá para fazer */

const MEIOS = ['trabalha na portaria do fórum', 'dirige um táxi à noite', 'atende no balcão de um hotel', 'conhece todo mundo no mercado', 'trabalhou trinta anos num cartório', 'conserta fechaduras', 'entrega cartas no centro', 'cuida de um estacionamento'];
export const custoInformante70 = (v: Vida): number => preco70(v, 900);
export const custoDaAjuda70 = (v: Vida): number => preco70(v, 300);
export const custoDoPasso70 = (v: Vida): number => preco70(v, [0, 0, 8000, 30000][degrau70(v) + 1] ?? 0);
const casoAberto = (v: Vida) => { const c = v.detetive70?.caso; return c && !c.fim ? c : undefined; };
/** O informante só ajuda onde você ainda não foi: o lugar que mais tem a dizer. */
function lugarDoInformante(c: Caso70): string | undefined {
  const ps = pistas70(c);
  return (historia70(c.id)?.lugares ?? []).filter(l => !c.idos.includes(l.id)).map(l => ({ id: l.id, n: ps.filter(p => p.lugar === l.id).length })).sort((a, b) => b.n - a.n)[0]?.id;
}

export function dispDetetive70(v: Vida, op: OpDetetive70): Veredito {
  if (idade(v) < 18) return bloqueio('requisito', 'É trabalho de adulto.');
  if (preso(v)) return bloqueio('impossivel', 'Da prisão não dá para investigar.');
  const g = degrau70(v);
  if (g < 0) return bloqueio('requisito', 'Só para quem trabalha como detetive.');
  const d = estado70(v), c = casoAberto(v);
  switch (op.acao) {
    case 'pegar': return oferta70(v) ? PERMITIDO : bloqueio('requisito', c ? 'Você já tem um caso aberto.' : 'O próximo caso chega no ano que vem.');
    case 'ir':
      if (!c) return bloqueio('impossivel', 'Não há caso aberto.');
      if (!historia70(c.id)?.lugares.some(l => l.id === op.lugar)) return bloqueio('impossivel', 'Esse lugar não faz parte do caso.');
      if (c.idos.includes(op.lugar)) return bloqueio('requisito', 'Você já foi.');
      return c.dias > 0 ? PERMITIDO : bloqueio('requisito', 'Os dias acabaram.');
    case 'ligar': {
      if (!c) return bloqueio('impossivel', 'Não há caso aberto.');
      const mao = naMao70(c);
      return op.a !== op.b && mao.some(p => p.id === op.a) && mao.some(p => p.id === op.b) ? PERMITIDO : bloqueio('requisito', 'Falta uma das duas pistas.');
    }
    case 'acusar':
      if (!c || !historia70(c.id)?.suspeitos.some(s => s.k === op.quem)) return bloqueio('impossivel', 'Não há quem acusar.');
      return naMao70(c).length >= PEDE_PARA_ACUSAR ? PERMITIDO : bloqueio('requisito', `Junte pelo menos ${PEDE_PARA_ACUSAR} pistas antes.`);
    case 'mais':
      if (!c) return bloqueio('impossivel', 'Não há caso aberto.');
      return c.mais ? bloqueio('requisito', 'O cliente já deu mais prazo.') : PERMITIDO;
    case 'informante':
      if (!c) return bloqueio('impossivel', 'Não há caso aberto.');
      if (!d.inf.length) return bloqueio('requisito', 'Você ainda não tem informante.');
      if (c.ajuda) return bloqueio('requisito', 'Já ajudou neste caso.');
      if (!lugarDoInformante(c)) return bloqueio('requisito', 'Você já foi a todos os lugares.');
      return podePagar70(v, custoDaAjuda70(v));
    case 'largar': return c ? PERMITIDO : bloqueio('impossivel', 'Não há caso aberto.');
    case 'contratar':
      if (g < 1) return bloqueio('requisito', 'Um ajudante usa os contatos da agência.');
      return d.inf.length >= INFORMANTES70 ? bloqueio('requisito', `Você já tem ${INFORMANTES70}.`) : podePagar70(v, custoInformante70(v));
    case 'escritorio': case 'agencia': {
      const alvo = op.acao === 'escritorio' ? 2 : 3, pede = op.acao === 'escritorio' ? 3 : 6;
      if (g !== alvo - 1) return bloqueio('requisito', g >= alvo ? 'Você já tem.' : alvo === 2 ? 'Primeiro, trabalhe como detetive.' : 'Primeiro, abra o seu escritório.');
      const e = elegibilidade(v, ocupacao(DEGRAUS70[alvo]), 'oportunidade');
      if (e.grau !== 'permitido') return podeTentar(e) ? bloqueio('requisito', e.motivo ?? 'Falta experiência na área.') : e;
      const falta = pede - resolvidos70(v);
      if (falta > 0) return bloqueio('requisito', falta === 1 ? 'Falta 1 caso resolvido.' : `Faltam ${falta} casos resolvidos.`);
      if (c) return bloqueio('requisito', 'Feche primeiro o caso aberto.');
      return podePagar70(v, custoDoPasso70(v));
    }
    case 'curto': {
      const x = curtos70(v).find(y => y.c.id === op.id);
      if (!x || !x.c.ops[op.op]) return bloqueio('impossivel', 'Essa pessoa já foi embora.');
      return x.feito ? bloqueio('requisito', 'Você já respondeu.') : PERMITIDO;
    }
    case 'pasta':
      if (pastaNova70(v)) return PERMITIDO;
      return bloqueio('requisito', d.antigo ? 'Já há uma pasta aberta.' : g < 1 ? 'As pastas antigas ficam com os detetives.' : 'Não há outra pasta antiga.');
    case 'passo': {
      const s = d.antigo && antigo70(d.antigo.id)?.passos[d.antigo.passo]?.ops[op.op];
      if (!s || !d.antigo) return bloqueio('impossivel', 'Não há pasta aberta.');
      if (d.antigo.t >= v.t) return bloqueio('requisito', 'A próxima pista chega no ano que vem.');
      return podePagar70(v, s.d ? preco70(v, s.d) : 0);
    }
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}

/* ------------------------------------------------------------------ fazer */

const nota = (v: Vida, texto: string, grande: boolean, tom: 'bom' | 'ruim' | 'neutro') => escrever(v, { texto, relevancia: grande ? 'biografia' : 'cotidiano', tema: 'trabalho', tom });
function mudaNome(v: Vida, n: number): void {
  const d = est(v), e = v.trabalho.atual;
  d.rep = clamp(d.rep + n);
  if (!e || degrau70(v) < 0) return;
  if (e.clientela !== undefined) e.clientela = clamp(e.clientela + Math.sign(n) * Math.min(6, Math.abs(n)));
  else e.desempenho = clamp(e.desempenho + Math.sign(n) * Math.min(6, Math.abs(n)));
}
function recebe(v: Vida, n: number): void { if (n > 0) { gastar70(v, 'Casos de detetive', -n); est(v).livro.casos += n; } }
const mente = (v: Vida, f: number, e: number) => { v.mente.felicidade = clamp(v.mente.felicidade + f); v.mente.estresse = clamp(v.mente.estresse + e); };

function fechar(v: Vida, c: Caso70, como: FimDoCaso70, texto: string, quem?: string): string {
  const d = est(v), h = historia70(c.id);
  const parte = como === 'certo' ? 1 : como === 'escapou' ? 0.3 : como === 'largou' ? 0.15 : 0;
  const ganho = parte ? Math.max(10, Math.round(c.paga * parte / 10) * 10) : 0;
  const nome = quem && c.gente[quem]?.nome;
  const rep = como === 'certo' ? 6 + 2 * (quem ? provas70(c, quem) - PROVAS70 : 0) : como === 'escapou' ? -2 : como === 'errado' ? -10 : -3;
  recebe(v, ganho); mudaNome(v, rep);
  mente(v, como === 'certo' ? 4 : como === 'errado' ? -5 : 0, como === 'errado' ? 6 : como === 'certo' ? -2 : 0);
  const mudou = [
    ganho ? (como === 'certo' ? `Você recebeu ${fmt(ganho)}.` : `Você recebeu ${fmt(ganho)}, a parte adiantada.`) : 'Você devolveu o adiantamento.',
    rep > 0 ? 'Mais gente conhece o seu trabalho.' : rep <= -10 ? 'Seu nome caiu muito na praça.' : 'Seu nome caiu um pouco na praça.',
    ...(como === 'errado' && nome ? [`${nome} vai lembrar de você.`] : []), ...(como === 'escapou' && nome ? [`${nome} sabe que você sabe.`] : [])
  ];
  c.fim = { como, texto, mudou, ...(quem ? { quem } : {}) };
  const titulo = h?.titulo ?? 'Um caso';
  d.feitos = [...d.feitos, { id: c.id, t: v.t, como, titulo }].slice(-60);
  nota(v, como === 'certo' ? `Resolveu o caso "${titulo}".` : como === 'errado' ? `No caso "${titulo}", acusou ${nome}, que não tinha feito nada.` : como === 'escapou' ? `No caso "${titulo}", soube quem foi e não pôde provar.` : `O caso "${titulo}" ficou sem resposta.`, como === 'certo' || como === 'errado', como === 'certo' ? 'bom' : 'ruim');
  return texto;
}

export function fazerDetetive70(v: Vida, op: OpDetetive70): string {
  const d = est(v), c = casoAberto(v);
  switch (op.acao) {
    case 'pegar': { const n = oferta70(v)!; d.caso = n; d.n = n.n; return `Você aceitou o caso: ${historia70(n.id)!.titulo}.`; }
    case 'ir': {
      const antes = naMao70(c!).length;
      c!.idos.push(op.lugar); c!.dias--;
      const novas = naMao70(c!).slice(antes);
      return novas.length ? `${novas.length > 1 ? 'Pistas novas' : 'Pista nova'}: ${novas.map(p => p.titulo).join('; ')}.` : 'Ninguém disse nada que você já não soubesse.';
    }
    case 'ligar': {
      const l = ligacoes70(c!).find(x => x.id === par(op.a, op.b));
      if (!l) return 'Uma não explica a outra.';
      if (c!.ligadas.includes(l.id)) return `Você já sabia: ${l.conclui}`;
      c!.ligadas.push(l.id);
      return `${l.contradicao ? 'Contradição. ' : ''}${l.conclui}`;
    }
    case 'acusar': {
      const h = historia70(c!.id)!, s = h.suspeitos.find(x => x.k === op.quem)!, nome = c!.gente[op.quem].nome;
      if (op.quem !== c!.culpado) return fechar(v, c!, 'errado', dizer70(h.errado, { ...c!, gente: { ...c!.gente, q: c!.gente[op.quem] } }), op.quem);
      if (provas70(c!, op.quem) >= PROVAS70) return fechar(v, c!, 'certo', dizer70(s.culpa!.fim, c!), op.quem);
      const r = rngDe(v.id, 'escapa70', c!.n);
      return fechar(v, c!, 'escapou', r.pick([`Foi ${nome}. Mas você não tinha como mostrar. ${nome} sorriu, pediu licença e levou o casaco.`, `${nome} ouviu tudo e perguntou: "E a prova?" Você olhou para o quadro, e o quadro não respondeu.`, `Você tinha razão sobre ${nome}. ${c!.gente.x.nome} acreditou em você, e nem assim deu para fazer nada.`]), op.quem);
    }
    case 'mais': c!.mais = true; c!.dias += 2; c!.paga = Math.round(c!.paga * 0.75 / 10) * 10; return `${c!.gente.x.nome} deu mais dois dias e tirou um quarto do pagamento.`;
    case 'informante': {
      const i = d.inf[rngDe(v.id, 'qual70', c!.n).int(0, d.inf.length - 1)], preco = custoDaAjuda70(v);
      gastar70(v, 'Informantes', preco); d.livro.ajuda += preco; i.ajudou++;
      const antes = naMao70(c!).length;
      c!.ajuda = i.nome; c!.idos.push(lugarDoInformante(c!)!);
      const novas = naMao70(c!).slice(antes);
      return novas.length ? `${i.nome} ligou de volta em uma hora. ${novas.map(p => p.titulo).join('; ')}.` : `${i.nome} foi até lá e não achou nada.`;
    }
    case 'largar': return fechar(v, c!, 'largou', `Você entregou o relatório pela metade. ${c!.gente.x.nome} leu de pé e agradeceu sem sentar.`);
    case 'contratar': {
      const r = rngDe(v.id, 'inf70', v.t, d.inf.length), g = gente70(r, paisDaVida(v), anoDe(v.t), r.int(28, 64), new Set([v.eu.nome, ...d.inf.map(x => x.nome)]));
      const livres = MEIOS.filter(m => !d.inf.some(x => x.oque === m)), preco = custoInformante70(v);
      gastar70(v, 'Informantes', preco); d.livro.ajuda += preco;
      d.inf.push({ nome: g.nome, genero: g.genero, idade: g.idade, oque: r.pick(livres), t: v.t, ajudou: 0 });
      return `${g.nome} aceitou ajudar você. Liga a cobrar e nunca diz de onde.`;
    }
    case 'escritorio': case 'agencia': {
      const alvo = op.acao === 'escritorio' ? 2 : 3;
      gastar70(v, alvo === 2 ? 'Abrir o escritório de detetive' : 'Montar a agência de detetives', custoDoPasso70(v));
      const e = contratar(v, rngDe(v.id, 'abrir70', v.t), ocupacao(DEGRAUS70[alvo]), 'oportunidade');
      e.empregador = alvo === 2 ? 'o próprio escritório' : 'a própria agência';
      const texto = alvo === 2 ? 'Abriu o próprio escritório de detetive, com uma sala, uma mesa e um telefone.' : 'Montou a própria agência de detetives, com equipe.';
      if (!v.biografia.some(x => x.t === v.t && x.texto === texto)) escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: true });
      return texto.replace('Abriu', 'Você abriu').replace('Montou', 'Você montou');
    }
    case 'curto': {
      const x = curtos70(v).find(y => y.c.id === op.id)!, s = x.c.ops[op.op];
      const bem = s.chance === undefined || rngDe(v.id, 'sorte70', v.t, op.id, op.op).chance(s.chance);
      const m = bem ? s.m : s.m2 ?? {}, texto = dizer70(bem ? s.t : s.t2 ?? s.t, x.e);
      if (m.d) recebe(v, valor(v, m.d));
      if (m.rep) mudaNome(v, m.rep);
      mente(v, m.f ?? 0, m.e ?? 0);
      d.curtos = [...d.curtos, { id: op.id, t: v.t, op: op.op, texto }].slice(-60);
      return texto;
    }
    case 'pasta': {
      const a = pastaNova70(v)!, r = rngDe(v.id, 'antigo70', a.id), pais = paisDaVida(v), ano = anoDe(v.t), us = new Set([v.eu.nome]);
      d.antigo = { id: a.id, v: r.chance(0.5) ? 'a' : 'b', gente: { x: gente70(r, pais, ano, 72, us), a: gente70(r, pais, ano, 60, us, a.fem ? 'feminino' : undefined) }, passo: 0, p: 0, t: v.t - 1, textos: [] };
      escrever(v, { texto: `Abriu uma pasta antiga: "${a.titulo}".`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
      return `A pasta "${a.titulo}" está na sua mesa.`;
    }
    case 'passo': {
      const x = d.antigo!, a = antigo70(x.id)!, s = a.passos[x.passo].ops[op.op], e: Elenco70 = { gente: x.gente, ano: anoDe(v.t) };
      if (s.d) { const p = preco70(v, s.d); gastar70(v, 'Caso antigo', p); d.livro.ajuda += p; }
      mente(v, 0, s.e ?? 0);
      const texto = dizer70(s[x.v], e);
      x.p += s.p; x.passo++; x.t = v.t; x.textos.push(texto);
      if (x.passo < a.passos.length) return texto;
      const bem = x.p >= 5, fim = dizer70(a.fim[x.v][bem ? 0 : 1], e);
      d.antigos.push({ id: a.id, t: v.t, bem, texto: fim }); d.antigo = undefined;
      mudaNome(v, bem ? 15 : 3); mente(v, bem ? 8 : 0, bem ? -4 : 2);
      escrever(v, { texto: bem ? `Resolveu um caso antigo, "${a.titulo}". O jornal publicou o seu nome.` : `Fechou a pasta "${a.titulo}" sem conseguir provar.`, relevancia: bem ? 'marco' : 'biografia', tema: 'trabalho', tom: bem ? 'bom' : 'neutro' });
      return fim;
    }
    default: return '';
  }
}
registrarExtra38(['detetive70'], dispDetetive70, fazerDetetive70);

/** O caso aceito vence com o ano: o Hoje mostra, e o modo rápido para nele. */
ESPERAS58.push(v => { const c = casoAberto(v); return c && degrau70(v) >= 0 ? { id: `detetive70:${c.n}`, titulo: `Caso aberto: ${historia70(c.id)?.titulo ?? 'uma investigação'}`, onde: 'Trabalho' } : undefined; });

/* ------------------------------------------------------------------ o ano */

/** O livro do ano até aqui, com o salário e a sala de um ano inteiro no emprego de agora. */
export function livroAtual70(v: Vida): LivroDoAno70 {
  const l = estado70(v).livro, e = v.trabalho.atual;
  if (!e || degrau70(v) < 0) return l;
  const sala = degrau70(v) >= 2 ? custosDoTrabalho(v).reduce((t, x) => t + x.valor, 0) * 12 : 0;
  return { ...l, salario: Math.round(e.salario * 12), sala };
}
export const sobrou70 = (l: LivroDoAno70): number => l.casos + l.salario - l.sala - l.ajuda;

registrarGanchoAntesDoAno43(v => {
  const d = v.detetive70;
  if (!d) return;
  const dentro = degrau70(v) >= 0 && !preso(v) && idade(v) >= 18;
  if (d.livro.casos || d.livro.ajuda || dentro) d.livros = [...d.livros, livroAtual70(v)].slice(-10);
  d.livro = livroNovo(v);
  const c = casoAberto(v);
  if (c) {
    const x = c.gente.x?.nome ?? 'O cliente';
    if (dentro) {
      fechar(v, c, 'largou', `O prazo acabou. ${x} pagou o que devia e levou o caso a outra pessoa.`);
      // Foi o caso do ano que passou: não ocupa a vaga deste.
      d.feitos[d.feitos.length - 1].t = v.t - 1;
    } else {
      const t = historia70(c.id)?.titulo ?? 'Um caso';
      c.fim = { como: 'largou', texto: `Você deixou a profissão, e ${x} ficou sem resposta.`, mudou: [] };
      d.feitos.push({ id: c.id, t: v.t - 1, como: 'largou', titulo: t });
    }
  } else d.caso = undefined;
  // Os informantes recebem todo ano; quem saiu da profissão perde o contato com eles.
  if (!dentro) { d.inf = []; return; }
  if (d.inf.length) { const p = custoInformante70(v) * d.inf.length; gastar70(v, 'Informantes', p); d.livro.ajuda += p; }
});

/** Quanto tempo de estrada na área (meses), para a escada da carreira. */
export const estrada70 = (v: Vida): number => experienciaNaTrilha(v, 'investigacao');
export const nomeDoDegrau70 = (k: number): string => ocupacaoOuNula(DEGRAUS70[k])?.nome[0] ?? '';
