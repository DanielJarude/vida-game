/**
 * VIDA 57 · fase 18: o desafio da semana, na tela inicial. Todo mundo nasce igual (a mesma pessoa, o mesmo lugar, o
 * mesmo ano, a mesma família), com um objetivo. Não importa o motor: aparece antes dele.
 */
import { useMemo } from 'react';
import { desafioDaSemana57, semanaDe57, textoDoObjetivo57, type Desafio57 as D } from '../../motor/v57/link/desafio57';
import './link57.css';

const CLASSE: Record<D['classe'], string> = { vulneravel: 'numa família que passa aperto', trabalhadora: 'numa família trabalhadora', media_baixa: 'numa família de classe média baixa', media: 'numa família de classe média' };
const cidade = (id: string) => { const p = id.split('-'); const uf = p.pop()!.toUpperCase(); return `${p.map(x => (['de', 'do', 'da', 'dos', 'das'].includes(x) ? x : x.charAt(0).toUpperCase() + x.slice(1))).join(' ')}, ${uf}`; };

export function Desafio57({ nascer, substitui, hoje }: { nascer: (d: D) => void; /** O nome da vida salva que seria substituída. */ substitui?: string; hoje?: Date }) {
  const d = useMemo(() => desafioDaSemana57(semanaDe57(hoje ?? new Date())), [hoje]);
  return (
    <section className="des57" aria-label="O desafio da semana" data-semana57={d.semana} data-objetivo57={d.objetivo}>
      <h3>O desafio da semana</h3>
      <p><strong>{textoDoObjetivo57(d.objetivo)}</strong></p>
      <p className="nota">Nesta semana ({d.semana}) todo mundo nasce igual: {d.nome} {d.sobrenome}, em {cidade(d.municipioId)}, em {d.ano}, {CLASSE[d.classe]}. A família é a mesma para todos; o que muda é o que cada um faz. O resultado vai no link da vida.</p>
      <button type="button" className="botao botao--secundario" onClick={() => nascer(d)}>Nascer no desafio</button>
      {substitui && <p className="nota">Nascer no desafio substitui a vida de {substitui} neste espaço.</p>}
    </section>
  );
}
