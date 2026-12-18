/**
 * VIDA 57 · fase 5: a forma de um assunto da mesa do dono que sabe o porte e o ramo. Só tipos e um construtor: os
 * casos ficam em `casosPequena57`, `casosMedia57`, `casosGrande57` e `casosRamo57`; quem os põe na mesa é `mesa57`.
 */
import type { Faixa57, Familia57 } from './ramo57';

/** O que uma resposta faz: caixa e bolso em % do faturamento do ano; nome e movimento em pontos. */
export interface Ef57 { caixa?: number; bolso?: number; rep?: number; mov?: number }
export type Saida57 = [texto: string, ef: Ef57];
export interface Opcao57 { id: string; r: string; e: string; s: Saida57; risco?: [chance: number, saida: Saida57] }
/** O que o texto do caso pode usar. */
export interface K57 { nome: string; ano: number; br: boolean; faixa: Faixa57; familia: Familia57; equipe: number }
export interface Caso57 {
  id: string;
  /** As faixas de porte em que o caso existe. */
  faixa: Faixa57[];
  /** Os ramos (ausente: qualquer um). */
  fam?: Familia57[];
  desde?: number;
  ate?: number;
  /** Só no Brasil (a lei, o órgão ou a palavra é daqui). */
  br?: boolean;
  /** Pede pelo menos tanta gente na equipe. */
  equipe?: number;
  peso?: number;
  t: string;
  x: (k: K57) => string;
  o: Opcao57[];
}

/**
 * Uma opção: o id, o rótulo, o efeito dito antes, o texto do que aconteceu e o efeito. Com `risco`, há uma chance de
 * sair o segundo desfecho (a chance está escrita no efeito dito antes).
 */
export const O = (id: string, r: string, e: string, texto: string, ef: Ef57 = {}, risco?: [chance: number, texto: string, ef: Ef57]): Opcao57 =>
  ({ id, r, e, s: [texto, ef], ...(risco ? { risco: [risco[0], [risco[1], risco[2]]] as [number, Saida57] } : {}) });
