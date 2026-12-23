/**
 * VIDA 12.6 — a estrela que guarda uma ação nos atalhos, a faixa "Seus atalhos" (no painel de agora) e a folha dos
 * últimos avisos (no Menu).
 */
import { useEffect, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { alternarAtalho, atalhosDe, avisosDe, ehAtalho, EVENTO_ATALHOS } from '../atalhos';
import { BotaoAcao, Folha } from '../comum';
import type { Lugar } from '../navegacao';
import { ondeAinda66, type Onde66 } from '../v66/telas/ondeFoi66';

function useAtalhos(vidaId: string) {
  const [, setN] = useState(0);
  useEffect(() => { const f = () => setN(n => n + 1); window.addEventListener(EVENTO_ATALHOS, f); return () => window.removeEventListener(EVENTO_ATALHOS, f); }, []);
  return atalhosDe(vidaId);
}

export function Estrela({ vida, acao, rotulo }: { vida: Vida; acao: Acao; rotulo: string }) {
  useAtalhos(vida.id);
  const marcado = ehAtalho(vida.id, acao);
  return (
    <button type="button" className={`estrela-atalho${marcado ? ' estrela-atalho--marcada' : ''}`} aria-pressed={marcado} aria-label={`${marcado ? 'Tirar dos atalhos' : 'Guardar nos atalhos'}: ${rotulo}`} title={`${marcado ? 'Tirar dos atalhos' : 'Guardar nos atalhos'}: ${rotulo}`}
      onClick={() => alternarAtalho(vida.id, acao, rotulo)}>{marcado ? '★' : '☆'}</button>
  );
}

export function SeusAtalhos({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const xs = useAtalhos(vida.id);
  if (!xs.length) return null;
  return (
    <section className="seus-atalhos" aria-label="Seus atalhos">
      <h2 className="painel-agora__titulo">Seus atalhos</h2>
      <ul className="seus-atalhos__lista">
        {xs.map(x => (
          <li key={JSON.stringify(x.acao)}>
            <BotaoAcao vida={vida} acao={x.acao} agir={agir} variante="discreto" ocultarImpossivel>{x.rotulo}</BotaoAcao>
            <Estrela vida={vida} acao={x.acao} rotulo={x.rotulo} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function UltimosAvisos({ vida, aoFechar, ir, abrirPessoa }: { vida: Vida; aoFechar: () => void; ir?: (l: Lugar) => void; abrirPessoa?: (id: string) => void }) {
  const xs = avisosDe(vida.id);
  return (
    <Folha titulo="Últimos avisos" rotulo="Últimos avisos" aoFechar={aoFechar}>
      {xs.length ? (
        <ol className="ultimos-avisos">
          {xs.map((a, k) => <li key={k}><span className="ultimos-avisos__quando">{a.ano} · {a.idade} anos</span>{a.titulo ? <strong> {a.titulo}.</strong> : null} {a.texto}<VerOnde66 vida={vida} onde={a.onde} ir={ir} abrirPessoa={abrirPessoa} /></li>)}
        </ol>
      ) : <p className="nota">Nenhum aviso guardado ainda neste aparelho.</p>}
      <p className="nota">Guardados só neste navegador. A história inteira continua em Hoje · Biografia.</p>
    </Folha>
  );
}

/** VIDA 66: leva ao lugar de onde o aviso veio; sem destino certo (ou se ele deixou de existir), nenhum botão. */
function VerOnde66({ vida, onde, ir, abrirPessoa }: { vida: Vida; onde?: Onde66; ir?: (l: Lugar) => void; abrirPessoa?: (id: string) => void }) {
  const d = ondeAinda66(vida, onde);
  const abrir = d?.lugar && ir ? () => ir(d.lugar!) : d?.pessoaId && abrirPessoa ? () => abrirPessoa(d.pessoaId!) : undefined;
  if (!d || !abrir) return null;
  return <div><button type="button" className="botao botao--discreto avisos66__ir" onClick={abrir}>Ver onde foi: {d.rotulo}</button></div>;
}
