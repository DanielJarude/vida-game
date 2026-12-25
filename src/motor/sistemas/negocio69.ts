/**
 * VIDA 69 · O PREÇO COMBINADO de um veículo. Módulo-folha (o mercado o lê): só guarda e aplica; a conversa com o
 * vendedor mora em `v69/carro69`. Vale para o anúncio, na cidade e no ano dele (o id do anúncio leva o ano).
 */
import type { Vida } from '../tipos';
import { rngDe } from '../rng';

export interface Negocio69 {
  cidade: string;
  /** O preço do anúncio, antes da conversa. */
  tabela: number;
  preco: number;
  rodadas: number;
  /** O que o vendedor respondeu, e se a conversa acabou. */
  fala?: string;
  fim?: boolean;
  /** Test drive feito; `defeito`, se apareceu algum. */
  teste?: 'bom' | 'defeito';
}

export const negocioDe69 = (v: Vida, ofertaId: string): Negocio69 | undefined => {
  const n = v.negocios69?.[ofertaId];
  return n && n.cidade === v.moradia.municipioId ? n : undefined;
};

/** O anúncio com o preço que ficou combinado (sem conversa, o próprio anúncio). */
export function comPrecoCombinado69<T extends { id: string; preco: number }>(v: Vida, o: T): T {
  const n = negocioDe69(v, o.id);
  return n && n.preco !== o.preco ? { ...o, preco: n.preco } : o;
}

/** O usado tem alguma coisa? A resposta é do anúncio, não de quem pergunta: o test drive só a revela antes. */
export const defeitoDoUsado69 = (v: Vida, o: { id: string; usado: boolean; estado: number }): boolean =>
  o.usado && rngDe(v.id, 'defeito69', o.id, v.moradia.municipioId).next() < Math.min(0.55, 0.12 + (95 - o.estado) / 120);
/** Quanto custa consertar o que o usado escondia. */
export const consertoDoDefeito69 = (tabela: number) => Math.round(Math.max(400, tabela * 0.06) / 10) * 10;
