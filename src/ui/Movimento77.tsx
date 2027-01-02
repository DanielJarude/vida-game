/**
 * VIDA 77 · as animações, à escolha de quem joga. O controle fica no Menu; o aviso aparece junto de uma cena que se mexe,
 * só quando ela está parada porque o APARELHO pediu menos movimento (e a pessoa talvez não saiba).
 */
import { useSyncExternalStore } from 'react';
import { escolherMovimento77, lerMovimento77, menosMovimento77, type Movimento77 } from './tema';

const ouvintes = new Set<() => void>();
const assinar = (f: () => void) => {
  ouvintes.add(f);
  const obs = typeof MutationObserver !== 'undefined' ? new MutationObserver(f) : undefined;
  obs?.observe(document.documentElement, { attributes: true, attributeFilter: ['data-movimento'] });
  return () => { ouvintes.delete(f); obs?.disconnect(); };
};
const agora = () => `${lerMovimento77()}:${menosMovimento77() ? 'parado' : 'mexe'}`;
function useMovimento77(): { escolha: Movimento77; parado: boolean; escolher: (m: Movimento77) => void } {
  const [escolha, estado] = useSyncExternalStore(assinar, agora, agora).split(':') as [Movimento77, string];
  return { escolha, parado: estado === 'parado', escolher: m => { escolherMovimento77(m); for (const f of ouvintes) f(); } };
}

const OPCOES: { id: Movimento77; rotulo: string }[] = [{ id: 'auto', rotulo: 'Como o aparelho' }, { id: 'ligado', rotulo: 'Ligadas' }, { id: 'menos', rotulo: 'Reduzidas' }];

export function SeletorMovimento77() {
  const { escolha, parado, escolher } = useMovimento77();
  return (
    <div className="tema-seletor">
      <span className="tema-seletor__rotulo" id="movimento77-rotulo">Animações</span>
      <div className="grupo-acoes grupo-acoes--linha" role="group" aria-labelledby="movimento77-rotulo">
        {OPCOES.map(o => <button key={o.id} type="button" className="chip" aria-pressed={o.id === escolha} onClick={() => escolher(o.id)}>{o.rotulo}</button>)}
      </div>
      {escolha === 'auto' && parado && <span className="nota">O seu aparelho está pedindo menos movimento, e por isso as cenas ficam paradas.</span>}
    </div>
  );
}

/** Junto da cena: por que ela está parada, e o botão que a põe para andar. */
export function CenaParada77() {
  const { escolha, parado, escolher } = useMovimento77();
  if (escolha !== 'auto' || !parado) return null;
  return <p className="nota">As animações estão paradas porque o seu aparelho pede menos movimento. <button type="button" className="link" onClick={() => escolher('ligado')}>Ligar as animações</button></p>;
}
