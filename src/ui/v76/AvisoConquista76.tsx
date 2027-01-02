/** VIDA 76 · o aviso curto de uma conquista, no meio da vida. Sai sozinho; várias de uma vez viram um aviso só. */
import { useEffect, useRef } from 'react';
import { conquista76 } from '../../motor/dados76/conquistas76';

const lista = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
export function textoDoAviso76(ids: readonly string[]): { titulo: string; texto: string } {
  const xs = ids.flatMap(id => { const x = conquista76(id); return x ? [x] : []; });
  if (xs.length === 1) return { titulo: `Conquista: ${xs[0].nome}`, texto: `${xs[0].como}. Libera: ${xs[0].premio.nome}.` };
  const mostra = xs.slice(0, 3).map(x => x.nome);
  return { titulo: `${xs.length} conquistas`, texto: `${xs.length > 3 ? `${mostra.join(', ')} e mais ${xs.length - 3}` : lista(mostra)}. O que cada uma libera está em Conquistas, no menu inicial.` };
}

export function AvisoConquista76({ ids, aoFechar }: { ids: readonly string[]; aoFechar: () => void }) {
  // VIDA 77: o relógio conta uma vez por aviso. Antes, recomeçava a cada mudança do jogo, e o aviso ficava preso na tela.
  const fechar = useRef(aoFechar); fechar.current = aoFechar;
  const chave = ids.join(' ');
  useEffect(() => { const t = setTimeout(() => fechar.current(), 6500); return () => clearTimeout(t); }, [chave]);
  const { titulo, texto } = textoDoAviso76(ids);
  return <p className="aviso aviso--bom" data-aviso76={ids.join(' ')}><strong className="aviso__quem">{titulo}</strong>{texto}</p>;
}
