/** VIDA 68 · o que o trabalho de agora paga e pede, ao lado (a mesma leitura do motor que a ficha usava). */
import type { Vida } from '../../motor/tipos';
import { leituraDoTrabalho } from '../../motor/sistemas/profissao';

export default function NoBolso68({ vida }: { vida: Vida }) {
  const l = leituraDoTrabalho(vida);
  if (!l.renda && !l.jornada) return null;
  return (
    <section className="lado68__bloco" aria-label="No seu bolso">
      <h2>No seu bolso</h2>
      <dl className="bolso68">
        {l.renda && <div><dt>Renda</dt><dd>{l.renda.replace(' por mês no bolso', ' por mês')}</dd></div>}
        {l.jornada && <div><dt>Jornada</dt><dd>{l.jornada}</dd></div>}
      </dl>
    </section>
  );
}
