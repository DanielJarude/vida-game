/**
 * VIDA 53 · Fase 2.2 — os tipos do técnico de seleção (o ciclo de quatro anos, a convocação com nome, os jogos que
 * decidem e a mesa da seleção). Separados da lógica para o `tipos.ts` importar sem ciclo.
 */

export type PosicaoSel53 = 'goleiro' | 'defesa' | 'meio' | 'ataque';
export type PapelSel53 = 'o craque' | 'o veterano' | 'a promessa' | 'o insatisfeito';

/** Um jogador que pode ser chamado: nome, posição, clube, idade, a bola (o nível) e a forma do ano. */
export interface Convocavel53 {
  id: string;
  nome: string;
  posicao: PosicaoSel53;
  clube: string;
  idade: number;
  bola: number;
  forma: number;
  papel?: PapelSel53;
  /** Quando deixou de estar à disposição (aposentou, escolheu outra seleção). */
  saiu?: number;
  /** A relação com o técnico (0–100, nunca mostrada como nota). */
  relacao: number;
}

export type FaseSel53 = 'renovacao' | 'eliminatorias' | 'decisao' | 'continental' | 'copa';
export type TipoJogoSel53 = 'amistoso' | 'eliminatoria' | 'vaga' | 'estreia' | 'grupo';

export interface JogoSel53 {
  id: string;
  ano: number;
  mes: number;
  tipo: TipoJogoSel53;
  titulo: string;
  /** O código do país adversário. */
  adversario: string;
  /** A diferença de força (a sua seleção menos a outra, na escala das seleções). */
  dif: number;
  casa: boolean;
  feito?: { plano: string; resultado: 'v' | 'e' | 'd'; placar: [number, number]; texto: string; simulado?: boolean };
}

export interface CasoSel53 {
  id: string;
  tipo: string;
  ano: number;
  /** O jogador do caso (quando há um). */
  alvo?: string;
  resolvido?: string;
}

export interface SelTec53 {
  /** O começo da passagem (a mesma da carreira de técnico). */
  desde: number;
  pais: string;
  ano: number;
  fase: FaseSel53;
  pool: Convocavel53[];
  /** Os ids da lista atual (20 a 26 nomes). */
  lista: string[];
  /** O ano em que o técnico mexeu na lista (sem mexer, a comissão monta a lista pela forma). */
  mexeu?: number;
  jogos: JogoSel53[];
  casos: CasoSel53[];
  /** A imprensa (0–100): quanto ela cobra. Alta, vira pressão na federação. */
  imprensa: number;
  /** O nome que a imprensa cobra ("por que não chamou fulano?"). */
  cobrado?: string;
  /** A vaga na próxima Copa: decidida no fim das eliminatórias. */
  vaga?: { copa: number; ok: boolean };
  /** O que se fez no ano (ações uma vez por ano). */
  feitas: Record<string, number>;
  livro: { ano: number; linhas: { titulo: string; resultado: string }[]; resumo: string }[];
}
