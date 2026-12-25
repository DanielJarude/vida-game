/**
 * VIDA 57 · fase 18: na tela final, o link desta vida. O resumo vai dentro do endereço (sem servidor e sem conta);
 * quem abre vê a vida só para leitura.
 */
import { useMemo, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { codificarNoLimite57, enderecoDaVida57 } from '../../motor/v57/link/codigo57';
import { textoDoObjetivo57 } from '../../motor/v57/link/desafio57';
import { vidaParaLer57 } from '../../motor/v57/link/resumo57';
import './link57.css';

/** Dentro do app Android a página é `https://localhost`, que não abre em lugar nenhum: o link aponta para o site. */
export const paginaDoLink57 = (): string => typeof location === 'undefined' ? '' : (window as unknown as { Capacitor?: unknown }).Capacitor ? 'https://vida-game.pages.dev/' : location.href;

export function Compartilhar57({ vida }: { vida: Vida }) {
  const { url, lida, cortou } = useMemo(() => {
    const inteira = vidaParaLer57(vida);
    const { codigo, vida: lida } = codificarNoLimite57(inteira);
    return { url: enderecoDaVida57(paginaDoLink57(), codigo), lida, cortou: inteira.fita.length - lida.fita.length };
  }, [vida]);
  const [copiado, setCopiado] = useState<'sim' | 'nao' | null>(null);
  const copiar = () => { void (async () => { try { await navigator.clipboard.writeText(url); setCopiado('sim'); } catch { setCopiado('nao'); } })(); };
  return (
    <section className="comp57" aria-label="Compartilhar esta vida" data-link57={url.length}>
      <h2>Mandar esta vida para alguém</h2>
      {lida.desafio && <p data-desafio57={lida.desafio.ok}>Desafio da semana {lida.desafio.semana}: {textoDoObjetivo57(lida.desafio.objetivo)} <strong>{lida.desafio.ok ? 'Cumprido.' : 'Não cumprido.'}</strong></p>}
      <p className="nota">O link leva o resumo desta vida ({lida.fita.length} marcos{cortou > 0 ? `; ${cortou} ficaram de fora para o endereço caber` : ''}) dentro do próprio endereço. Quem abrir vê a vida, só para ler. Nada vai para servidor nenhum.{lida.dev ? ' Vai marcada como vida do modo de desenvolvimento.' : ''}{lida.rapida ? ' Vai marcada como vida do modo rápido.' : ''}</p>
      <input className="comp57__url" type="text" readOnly value={url} aria-label="O link desta vida" onFocus={e => e.currentTarget.select()} />
      <div className="comp57__linha">
        <button type="button" className="botao botao--secundario" onClick={copiar}>Copiar o link</button>
        <span className="nota" aria-live="polite">{copiado === 'sim' ? 'Copiado.' : copiado === 'nao' ? 'Não deu para copiar sozinho: selecione o endereço acima e copie.' : `${url.length} letras.`}</span>
      </div>
    </section>
  );
}
