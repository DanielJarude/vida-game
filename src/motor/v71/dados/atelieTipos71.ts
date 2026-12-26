/**
 * VIDA 71 · o molde das encomendas de quem vive de cliente com nome (tatuagem, desenho, foto, artesanato, beleza, costura).
 * Nos textos: `{c}` é quem encomendou, `{b}` a outra pessoa da história, `{eu:o|a}` você, `{tema}` o assunto sorteado,
 * `{1995?depois|antes}` a época. Os valores em `d` e `base` são em salários de um mês do próprio ofício.
 */
import type { Pessoa, Vida } from '../../tipos';
import type { Gente70 } from '../../v70/dados/molde70';
import type { Retrato71 } from '../retrato71';

export interface Efeito71 { /** O capricho da peça. */ q?: number; /** O laço com quem encomendou. */ l?: number; d?: number; /** Estresse. */ e?: number; /** Ânimo. */ f?: number; /** A freguesia. */ cl?: number }
export interface Op71 { r: string; t: string; m: Efeito71; /** A chance de dar certo e o que acontece quando não dá. */ alt?: [number, string, Efeito71] }
export interface Passo71 { t: string; x: string; ops: Op71[] }
export interface Cx71 { v: Vida; r: Retrato71; ano: number; br: boolean; est?: string; lugar?: 'cadeira'; anos: number; feitos: readonly { id: string; nota: number }[]; fieis: number }
export interface Caso71 { id: string; t: string; x: string; ops: Op71[]; quando?: (c: Cx71) => boolean; /** De quem se fala, quando a cena pede. */ g?: 'feminino' | 'masculino' }
export interface Encomenda71 {
  id: string; t: string; est: readonly string[]; base: number; idade: [number, number]; x: string; passos: Passo71[];
  /** Ficou ótimo, ficou bom, não ficou. */
  fim: [string, string, string];
  /** Anos depois, a mesma pessoa volta com o que a peça virou. */
  volta?: { x: string; ops: Op71[] };
  o: { quando?: (c: Cx71) => boolean; g?: 'feminino' | 'masculino'; temas?: string[]; b?: [number, number]; bg?: 'feminino' | 'masculino'; peso?: number; unica?: true; /** Quem pede é alguém da sua vida. */ vida?: (v: Vida) => (Pessoa | undefined)[] };
}
export interface Estilo71 { id: string; nome: string; quem: string; desde?: number; quando?: (c: Cx71) => boolean; falta?: string }
export interface Oficio71 {
  id: string; ocs: string[]; peca: string; chamada: string; rumo: string; estilos: Estilo71[]; encomendas: Encomenda71[]; casos: Caso71[];
}
export type Cliente71 = { k: number; g: Gente70; t: number; laco: number; n: number; /** Pessoa da sua vida. */ pid?: string; /** Quem indicou. */ por?: number };

export const o = (r: string, t: string, m: Efeito71 = {}, alt?: Op71['alt']): Op71 => ({ r, t, m, ...(alt ? { alt } : {}) });
export const P = (t: string, x: string, ...ops: Op71[]): Passo71 => ({ t, x, ops });
export const E = (id: string, t: string, est: string, base: number, idade: [number, number], x: string, passos: Passo71[], fim: [string, string, string], volta?: Encomenda71['volta'], extra: Encomenda71['o'] = {}): Encomenda71 =>
  ({ id, t, est: est.split(' '), base, idade, x, passos, fim, ...(volta ? { volta } : {}), o: extra });
export const V = (x: string, ...ops: Op71[]) => ({ x, ops });
export const K = (id: string, t: string, x: string, ops: Op71[], quando?: Caso71['quando'], g?: Caso71['g']): Caso71 => ({ id, t, x, ops, ...(quando ? { quando } : {}), ...(g ? { g } : {}) });
