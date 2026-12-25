/** VIDA 70 · o livro na tela final: montado da vida que terminou, com o link dela dentro. */
import { useMemo } from 'react';
import type { Vida } from '../../motor/tipos';
import { livroDaVida70 } from '../../motor/sistemas/livroDaVida70';
import { Compartilhar57 } from '../v57/Compartilhar57';
import { LivroDaVida70 } from './LivroDaVida70';
export function LivroNoFim70({ vida }: { vida: Vida }) {
  const livro = useMemo(() => livroDaVida70(vida), [vida]);
  return <LivroDaVida70 livro={livro}><Compartilhar57 vida={vida} /></LivroDaVida70>;
}
