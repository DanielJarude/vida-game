/**
 * VIDA 68 · o que o Jogo empresta às páginas: a volta e o "Início" da área (para o alto numa linha só) e o resultado de
 * uma decisão no lugar dela (em vez da folha por cima). Sem o Jogo em volta (uma tela sozinha, um teste), tudo é opcional.
 */
import { createContext, useEffect, useRef, type MutableRefObject, type ReactNode } from 'react';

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
  /** O cartão saiu da tela antes de mostrar a resposta: quem mostra é a folha de sempre. */
  largar?: () => void;
  saida: Saida68 | null;
}
export const ResultadoNoLugar68 = createContext<NoLugar68 | null>(null);

/**
 * Ligue ao agir, desligue ao guardar a resposta. Se a peça sair da tela ligada, a resposta vai para a folha: antes ela
 * sumia, e a decisão seguinte mostrava o texto desta.
 */
export function useNoAr68(lugar: NoLugar68 | null): MutableRefObject<boolean> {
  const noAr = useRef(false), ult = useRef(lugar);
  ult.current = lugar;
  useEffect(() => () => { if (noAr.current) { noAr.current = false; ult.current?.largar?.(); } }, []);
  return noAr;
}
