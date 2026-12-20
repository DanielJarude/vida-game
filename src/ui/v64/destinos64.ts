/**
 * VIDA 64 · destinos que carregam o detalhe: a busca por "tatuagem" abre Eu · Aparência na aba Tatuagens (antes, caía no
 * Corpo, quatro toques antes da aba certa). A Aparência lê a categoria do mesmo lugar onde ela guarda a última aberta.
 */
export const CHAVE_CATEGORIA_APARENCIA64 = 'vida.aparencia.categoria';
export function abrirCategoriaDaAparencia(c: string): void {
  try { sessionStorage.setItem(CHAVE_CATEGORIA_APARENCIA64, c); } catch { /* sem armazenamento: abre na categoria de sempre */ }
}
