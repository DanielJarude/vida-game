/** VIDA 70 · a forma de um caso do detetive (folha: só tipos e dois ajudantes de escrita). */

/** Uma pista: onde se acha, o título e o que ela diz. */
export type Pista70 = [lugar: string, titulo: string, detalhe: string];
/** Duas pistas que se explicam (posições na lista do mesmo suspeito) e o que se conclui. `1`: é uma contradição. */
export type Liga70 = [a: number, b: number, conclui: string, contradicao?: 1];
export interface Suspeito70 {
  k: string;
  papel: [m: string, f: string];
  idade: number;
  /** Quando NÃO foi esta pessoa: o que pesa contra ela, o que explica, e a conclusão. */
  limpo: [Pista70, Pista70, string];
  /** Quando foi: as pistas, as ligações e a cena da acusação bem provada. Sem isto, nunca é o culpado. */
  culpa?: { p: Pista70[]; liga: Liga70[]; fim: string };
}
export interface Historia70 {
  id: string; titulo: string;
  desde?: number; ate?: number;
  /** Dois papéis que são um casal (o gênero do primeiro acompanha o do segundo). */
  casal?: [string, string];
  /** Só onde há paróquia de bairro. */
  cristao?: true;
  /** Quem paga (papel `x`) e os outros nomes da história. */
  cliente: [m: string, f: string]; idadeCliente: number;
  outros?: Record<string, number>;
  abre: string;
  /** A pergunta do fim. */
  pergunta: string;
  paga: number;
  lugares: { id: string; nome: string; sobre: string; quem?: string }[];
  /** As pistas que existem em qualquer versão. */
  base: Pista70[];
  suspeitos: Suspeito70[];
  /** O preço de acusar errado, nesta história. */
  errado: string;
}
export const P = (l: string, t: string, d: string): Pista70 => [l, t, d];
