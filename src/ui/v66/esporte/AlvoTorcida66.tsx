/** VIDA 66 · contra o que vai a emboscada: escolhe-se o alvo primeiro, com o que ele traz; depois, ir ou mandar. */
import { useState } from 'react';
import type { Vida } from '../../../motor/tipos';
import { BotaoAcao } from '../../comum';
import { ALVOS_TORCIDA66, type AlvoTorcida66 } from '../../../motor/v66/esporte/alvosTorcida66';
import { P42, type Agir } from '../../v42/Comum42';
import './esporte66.css';

export function AlvoDaEmboscada66({ vida, agir, clube }: { vida: Vida; agir: Agir; clube: string }) {
  const [alvo, setAlvo] = useState<AlvoTorcida66>('caravana');
  const a = ALVOS_TORCIDA66[alvo];
  const op = (presenca: 'ir' | 'mandar') => P42({ o: 'torcida41', acao: 'ofensiva', modo: 'emboscada', clube, presenca, alvo });
  return (
    <div className="esp66 esp66--alvo">
      <fieldset className="esp66__alvos">
        <legend>Contra o quê</legend>
        {(Object.keys(ALVOS_TORCIDA66) as AlvoTorcida66[]).map(k => (
          <label key={k}><input type="radio" name={`alvo66-${clube}`} checked={alvo === k} onChange={() => setAlvo(k)} />{ALVOS_TORCIDA66[k].nome}</label>
        ))}
      </fieldset>
      <p className="nota" data-alvo66={alvo}>{a.sobre} {a.risco}</p>
      <div className="grupo-acoes grupo-acoes--linha">
        <BotaoAcao vida={vida} agir={agir} acao={op('ir')} variante="discreto">Armar e ir junto</BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={op('mandar')} variante="discreto">Mandar fazer, sem ir</BotaoAcao>
      </div>
    </div>
  );
}
