/**
 * VIDA 70 · A escolha do Menu: a história da memória que falha. A preferência é do aparelho (vale para todas as vidas) e é
 * copiada para a vida aberta, porque o motor não lê o navegador. Folha leve: não importa `motor/v70`.
 */
import { useEffect, useState } from 'react';
import { disponibilidade, type Acao } from '../../motor/acoes';
import { podeTentar } from '../../motor/plausibilidade';
import type { Vida } from '../../motor/tipos';
import { guardarPreferencias, lerPreferencias } from '../v38/acessibilidade';

const op = (acao: 'ligar' | 'desligar'): Acao => ({ tipo: 'personalizar', op: { o: 'memoria70', acao } } as Acao);
/** O passo que falta para a vida seguir a escolha do aparelho (nada, quando já segue ou quando agora não dá). */
export function passoDaMemoria70(vida: Vida | null | undefined, desligada: boolean): Acao | undefined {
  if (!vida || vida.morte || vida.momento || !!vida.memoria70?.desligada === desligada) return undefined;
  const a = op(desligada ? 'desligar' : 'ligar');
  return podeTentar(disponibilidade(vida, a)) ? a : undefined;
}
/** No Jogo: a vida aberta segue a escolha do aparelho. */
export function CopiarMemoria70({ vida, agir }: { vida: Vida | null | undefined; agir: (a: Acao) => boolean }) {
  useEffect(() => { const a = passoDaMemoria70(vida, !!lerPreferencias().semMemoria70); if (a) agir(a); });
  return null;
}
export function MenuMemoria70({ vida, agir }: { vida: Vida | null | undefined; agir: (a: Acao) => boolean }) {
  const [on, setOn] = useState(() => !lerPreferencias().semMemoria70);
  const mudar = () => {
    guardarPreferencias({ ...lerPreferencias(), semMemoria70: on });
    setOn(!on);
    const a = passoDaMemoria70(vida, on);
    if (a) agir(a);
  };
  return (
    <fieldset className="acessibilidade">
      <legend className="subtitulo">A memória na velhice</legend>
      <label className="acessibilidade__item"><input type="checkbox" checked={on} onChange={mudar} /> Alguém pode começar a esquecer</label>
      <p className="nota">Pode acontecer com você ou com quem você ama. Desligado, não acontece em nenhuma vida deste aparelho, e o que estava em curso para.</p>
    </fieldset>
  );
}
