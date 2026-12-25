import { useState } from 'react';
import { guardarPreferencias, lerPreferencias } from '../v38/acessibilidade';

/** VIDA 69: a escolha do Menu que vale para o jogo todo (as páginas, as listas e as lojas). */
export function VoltarAoPonto69() {
  const [on, setOn] = useState(() => !lerPreferencias().sempreDoAlto);
  return (
    <fieldset className="acessibilidade">
      <legend className="subtitulo">Navegação</legend>
      <label className="acessibilidade__item">
        <input type="checkbox" checked={on} onChange={() => { setOn(!on); guardarPreferencias({ ...lerPreferencias(), sempreDoAlto: on }); }} /> Voltar para onde eu estava
      </label>
      <p className="nota">Ao voltar a uma página ou reabrir uma loja, a tela reaparece no mesmo ponto. Desligado, tudo começa do alto.</p>
    </fieldset>
  );
}
