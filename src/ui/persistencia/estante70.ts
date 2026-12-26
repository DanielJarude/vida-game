/**
 * VIDA 70 · A ESTANTE: os livros das vidas encerradas neste aparelho. Uma gaveta à parte do save (nunca deixa a vida
 * maior nem mais lenta) e com limite: as vinte e quatro mais recentes (doze até a VIDA 70). Sem armazenamento, a estante só fica vazia.
 */
import type { LivroDaVida70 } from '../../motor/sistemas/livroDaVida70';
export const CHAVE_ESTANTE70 = 'VIDA_ESTANTE_V1';
const CHAVE = CHAVE_ESTANTE70;
export const LIVROS_NA_ESTANTE70 = 24;
const valido = (x: LivroDaVida70): boolean => !!x && typeof x.id === 'string' && typeof x.nome === 'string' && !!x.rosto && Array.isArray(x.capitulos) && Array.isArray(x.conquistas);
export function lerEstante70(): LivroDaVida70[] {
  try { const d = JSON.parse(localStorage.getItem(CHAVE) ?? '[]') as unknown; return Array.isArray(d) ? (d as LivroDaVida70[]).filter(valido).slice(0, LIVROS_NA_ESTANTE70) : []; } catch { return []; }
}
export function guardarLivro70(l: LivroDaVida70): void {
  let xs = [l, ...lerEstante70().filter(x => x.id !== l.id)].slice(0, LIVROS_NA_ESTANTE70);
  // Sem espaço no navegador: sai o mais antigo até caber.
  while (xs.length) { try { localStorage.setItem(CHAVE, JSON.stringify(xs)); return; } catch { xs = xs.slice(0, -1); } }
}
