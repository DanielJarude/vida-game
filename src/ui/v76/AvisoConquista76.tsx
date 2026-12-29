/** VIDA 76 · o aviso curto de uma conquista, no meio da vida. Sai sozinho; várias de uma vez viram um aviso só. */
import { useEffect } from 'react';
import { conquista76 } from '../../motor/dados76/conquistas76';

const lista = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
export function textoDoAviso76(ids: readonly string[]): { titulo: string; texto: string } {
  const xs = ids.flatMap(id => { const x = conquista76(id); return x ? [x] : []; });
  if (xs.length === 1) return { titulo: `Conquista: ${xs[0].nome}`, texto: `${xs[0].como}. Libera: ${xs[0].premio.nome}.` };
  const mostra = xs.slice(0, 3).map(x => x.nome);
  return { titulo: `${xs.length} conquistas`, texto: `${xs.length > 3 ? `${mostra.join(', ')} e mais ${xs.length - 3}` : lista(mostra)}. O que cada uma libera está em Conquistas, no menu inicial.` };
}

export function AvisoConquista76({ ids, aoFechar }: { ids: readonly string[]; aoFechar: () => void }) {
  useEffect(() => { const t = setTimeout(aoFechar, 6500); return () => clearTimeout(t); }, [ids, aoFechar]);
  const { titulo, texto } = textoDoAviso76(ids);
  return <p className="aviso aviso--bom" data-aviso76={ids.join(' ')}><strong className="aviso__quem">{titulo}</strong>{texto}</p>;
}
