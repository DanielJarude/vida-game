/**
 * VIDA 68 · o que o Jogo empresta às páginas: a volta e o "Início" da área (para o alto numa linha só) e o resultado de
 * uma decisão no lugar dela (em vez da folha por cima). Sem o Jogo em volta (uma tela sozinha, um teste), tudo é opcional.
 */
import { createContext, type ReactNode } from 'react';

/** O botão de volta, desenhado dentro do cabeçalho da seção. */
export const Volta68 = createContext<ReactNode>(null);
/** Ir para a página inicial da área (a primeira aba de toda fileira de seções). */
export const InicioDaArea68 = createContext<(() => void) | null>(null);

export interface Saida68 { titulo?: string; texto: string; mudancas?: string[] }
export interface NoLugar68 {
  /** A próxima resposta aparece no cartão da decisão: a folha do resultado não abre. */
  capturar: () => void;
  /** O cartão já guardou o texto (ou a ação não aconteceu). */
  soltar: () => void;
  saida: Saida68 | null;
}
export const ResultadoNoLugar68 = createContext<NoLugar68 | null>(null);
