/**
 * VIDA 71 · como se escreve um trabalho longo do escritório, do banco, da carteira e da repartição (só tipos e atalhos).
 * No texto: {a}, {b} são gente do trabalho; {c} chefia, {p} parceiro, {r} rival, {n} novato; {a:o|a} concorda;
 * [marca?se a escolha foi feita|se não foi]; {antes} é o trabalho de onde a pessoa que voltou conhece você; {$2} são dois salários seus.
 */
import type { Retrato71 } from '../../retrato71';
import type { Rng } from '../../../rng';

/** p: salários seus que entram (ou saem); b: o nome no trabalho (a freguesia, a avaliação); c: o clima; e: estresse; f: ânimo; x: o laço com a pessoa da sua vida. */
export interface Ef71 { p?: number; b?: number; c?: number; e?: number; f?: number; x?: number }
/** [o que você faz, quanto o trabalho anda, chance de sair (1: sempre), o que houve, o que houve se falhou, o que mais muda, a marca que fica]. */
export type Op71 = [r: string, f: number, ch: number, bom: string, ruim?: string, ef?: Ef71, marca?: string];
export interface Passo71 { t: string; x: string; ops: Op71[] }
/** O fim: o primeiro que servir (uma marca, ou quanto o trabalho andou). O último sempre serve. */
export type Fim71 = [quando: string | number, texto: string, ef: Ef71];
export interface Quando71 { r: Retrato71; ano: number; nivel: number; rumo?: string; oc: string; anos: number }
export interface Arco71 {
  id: string; nome: string; /** "a casa da ladeira": como se lembra dele depois. */ curto: string; abre: string;
  passos: Passo71[]; fins: Fim71[];
  quando?: (q: Quando71) => boolean; rumo?: string; peso?: number;
  /** Quem volta: alguém de um trabalho que deu certo (`bem`) ou errado (`mal`) é a pessoa {a}. */
  volta?: 'bem' | 'mal';
  /** Alguém da sua vida é a pessoa {x}: `parente` (família de fora de casa), `amigo` ou `casa` (quem mora com você, adulto). */
  vida?: 'parente' | 'amigo' | 'casa';
  /** A idade de {a} e de {b}, quando importa. */
  idades?: [number, number];
}
export interface Rumo71 { id: string; nome: string; sobre: string }
export interface Carta71 { t: string; x: string; ops: { r: string; custo: number; vale: number; deu: string }[] }
export interface Ronda71 { t: string; x: string; /** O que está na mesa para distribuir. */ mesa?: string[]; /** Quanto cabe, e em quê. */ lim?: number; un?: [string, string]; /** Cada opção serve a uma carta só. */ unico?: boolean; cartas: Carta71[]; botao: string }
export interface Pacote71 {
  id: string; ocupacoes: string[]; rotulo: string; titulo: string; oque: string;
  /** Como se diz que o trabalho andou. */
  anda: { nome: string; mais: string; muito: string; menos: string; igual: string; niveis: [string, string, string, string] };
  /** Como se diz que o nome subiu ou caiu. */
  nome: [string, string];
  pega: string; rumos: Rumo71[]; arcos: Arco71[];
  ronda: (r: Rng, g: (k: string, idade?: number) => string, q: Quando71, n: number, /** Sempre o mesmo para a mesma vida: a ordem das cartas. */ fixo: Rng) => Ronda71 | undefined;
}
type Mais71 = Pick<Arco71, 'quando' | 'rumo' | 'peso' | 'volta' | 'vida' | 'idades'>;
export const A71 = (id: string, nome: string, curto: string, abre: string, passos: Passo71[], fins: Fim71[], mais: Mais71 = {}): Arco71 => ({ id, nome, curto, abre, passos, fins, ...mais });
export const P71 = (t: string, x: string, ops: Op71[]): Passo71 => ({ t, x, ops });
/** Cartas escritas à mão: três por vez, numa ordem embaralhada que só repete depois de passar por todas. */
export function tira71<T>(r: Rng, xs: readonly T[], n: number, quantas: number): T[] {
  const o = xs.map((_, k) => k); for (let k = o.length - 1; k > 0; k--) { const j = r.int(0, k); [o[k], o[j]] = [o[j], o[k]]; }
  return Array.from({ length: Math.min(quantas, xs.length) }, (_, k) => xs[o[(n * quantas + k) % xs.length]]);
}
export const embaralha71 = <T,>(r: Rng, xs: readonly T[]): T[] => { const o = xs.slice(); for (let k = o.length - 1; k > 0; k--) { const j = r.int(0, k); [o[k], o[j]] = [o[j], o[k]]; } return o; };
