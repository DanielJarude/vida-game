/**
 * VIDA 64 · "Horizonte": as metas que o jogador escolheu seguir (os portões da v57: seleção, cargo, edital, aposentadoria,
 * fama), com o que falta em número. As outras ficam numa lista recolhida de "metas possíveis", cada uma com "Seguir" e
 * "Não me interessa" (aposenta o tema: não volta ao Hoje).
 */
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { portoes57 } from '../../motor/v57/portoes/registro57';
import { dispensadoDoHorizonte64, seguindoNoHorizonte64 } from '../../motor/v64/horizonte64';
import { Portao57Linha, abaDoOnde59 } from '../v57/Portoes57';
import { BotaoAcao } from '../comum';
import './v64.css';

export function Horizonte64({ vida, agir, irPara }: { vida: Vida; agir: (a: Acao) => boolean; irPara: (aba: string) => void }) {
  const [possiveis, setPossiveis] = useState(false);
  const todos = portoes57(vida).filter(p => p.estado !== 'aberto');
  const seguindo = todos.filter(p => seguindoNoHorizonte64(vida, p.id));
  const outras = todos.filter(p => !seguindoNoHorizonte64(vida, p.id) && !dispensadoDoHorizonte64(vida, p.id));
  if (!seguindo.length && !outras.length) return null;
  const ir = (onde: string) => irPara(abaDoOnde59(onde));
  return (
    <section className="horizonte64" aria-label="Horizonte">
      <h2 className="secao__titulo">Horizonte{seguindo.length > 0 && <> <span className="fila64__conta">{seguindo.length}</span></>}</h2>
      {seguindo.length > 0 ? (
        <ul className="horizonte64__lista">
          {seguindo.map(p => (
            <div key={p.id}>
              <Portao57Linha p={p} ir={ir} />
              <div className="horizonte64__acoes"><BotaoAcao vida={vida} agir={agir} variante="discreto" acao={{ tipo: 'horizonte64', id: p.id, op: 'dispensar', nome: p.nome }}>Não me interessa mais</BotaoAcao></div>
            </div>
          ))}
        </ul>
      ) : <p className="nota">Nenhuma meta escolhida. O Horizonte só mostra o que você decidir seguir.</p>}
      {outras.length > 0 && (
        <>
          <button type="button" className="botao botao--discreto" aria-expanded={possiveis} onClick={() => setPossiveis(x => !x)}>{possiveis ? 'Recolher as metas possíveis' : `Metas possíveis (${outras.length})`}</button>
          {possiveis && (
            <ul className="horizonte64__lista">
              {outras.map(p => (
                <li key={p.id} className="portao57" data-portao57={p.id}>
                  <div className="portao57__cabeca"><strong>{p.nome}</strong></div>
                  <div className="horizonte64__acoes">
                    <BotaoAcao vida={vida} agir={agir} variante="secundario" acao={{ tipo: 'horizonte64', id: p.id, op: 'seguir', nome: p.nome }}>Seguir esta meta</BotaoAcao>
                    <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={{ tipo: 'horizonte64', id: p.id, op: 'dispensar', nome: p.nome }}>Não me interessa</BotaoAcao>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
