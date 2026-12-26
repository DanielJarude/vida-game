/**
 * VIDA 57 · fase 18: a vida que chegou por um link, só para leitura. Mostra o que a tela final mostra em resumo e A FITA
 * desenhada: a linha da vida do nascimento à morte, com um ponto em cada marco. Tudo o que aparece aqui veio de fora e
 * já passou pela conferência (`codigo57`); a tela só escreve como texto. Não importa o motor: abre antes dele.
 */
import { useState, type ReactNode } from 'react';
import { vidaDoEndereco57, type VidaLida57 as Lida } from '../../motor/v57/link/codigo57';
import { textoDoObjetivo57 } from '../../motor/v57/link/desafio57';
import './link57.css';

const reais = (n: number) => `${n < 0 ? '−' : ''}R$ ${Math.abs(Math.round(n)).toLocaleString('pt-BR')}`;

/** O que a fita desenhada mostra, em dados (o teste confere isto). */
export function cenaDaVidaLida57(r: Lida): { pontos: { ano: number; x: number }[]; anos: number; marcas: string[] } {
  const anos = Math.max(1, r.morte - r.nasc);
  return { anos, pontos: r.fita.map(([ano]) => ({ ano, x: Math.round((ano - r.nasc) / anos * 1000) / 10 })), marcas: [...(r.dev ? ['dev'] : []), ...(r.rapida ? ['rapida'] : []), ...(r.desafio ? ['desafio'] : [])] };
}

export function VidaLida57({ vida: r, fechar }: { vida: Lida; fechar: () => void }) {
  const cena = cenaDaVidaLida57(r);
  return (
    <main className="lida57" aria-label={`A vida de ${r.nome}`} data-lida57="1">
      <header className="lida57__cabeca">
        <p className="lida57__olho">Uma vida que mandaram para você · só para ler</p>
        <h1>{r.nome}</h1>
        <p className="lida57__datas">{r.nasc} — {r.morte}</p>
        <p>Nasceu em {r.natal}. Morreu aos {r.idade} anos{r.causa ? `, ${r.causa}` : ''}, em {r.fim}.</p>
        <ul className="lida57__marcas">
          {r.dev && <li data-marca57="dev">Vida do modo de desenvolvimento: não vale como vida jogada do começo.</li>}
          {r.rapida && <li data-marca57="rapida">Vida jogada no modo rápido.</li>}
          {r.desafio && <li data-marca57="desafio" data-ok57={r.desafio.ok}>Desafio da semana {r.desafio.semana}: {textoDoObjetivo57(r.desafio.objetivo)} {r.desafio.ok ? 'Cumprido.' : 'Não cumprido.'}</li>}
        </ul>
      </header>
      <section className="lida57__numeros" aria-label="O que ficou">
        <div><span>Viveu</span><strong>{r.idade} anos</strong></div>
        <div><span>Deixou</span><strong>{r.valor ?? reais(r.deixou)}</strong></div>
        <div><span>Filhos</span><strong>{r.filhos}</strong></div>
      </section>
      {r.trajetorias.length > 0 && (
        <section aria-label="O que fez da vida">
          <h2>O que fez da vida</h2>
          <ul className="lida57__trajetorias">{r.trajetorias.map(([titulo, periodo, resumo], k) => <li key={k}><strong>{titulo}</strong> <span>{periodo}</span><p>{resumo}</p></li>)}</ul>
        </section>
      )}
      {r.fita.length > 0 && (
        <section aria-label="A fita da vida">
          <h2>A fita</h2>
          <svg className="lida57__fita" viewBox="0 0 320 40" role="img" aria-label={`A linha da vida, de ${r.nasc} a ${r.morte}, com ${r.fita.length} marcos`}>
            <line x1="10" y1="16" x2="310" y2="16" className="lida57__linha" />
            {cena.pontos.map((p, k) => <circle key={k} cx={10 + p.x * 3} cy="16" r="3.5" className="lida57__ponto" data-ponto57={p.ano} />)}
            <text x="10" y="34" className="lida57__ano">{r.nasc}</text>
            <text x="310" y="34" textAnchor="end" className="lida57__ano">{r.morte}</text>
          </svg>
          <ol className="lida57__lista">{r.fita.map(([ano, t], k) => <li key={k}><span>{ano}</span>{t}</li>)}</ol>
        </section>
      )}
      <footer className="lida57__pe">
        <button type="button" className="botao botao--principal" onClick={fechar}>Jogar a minha vida</button>
        <p className="nota">Este resumo veio inteiro dentro do endereço: o jogo não tem servidor e não guardou esta vida em lugar nenhum.</p>
      </footer>
    </main>
  );
}

/**
 * A porta do link: se o endereço trouxe uma vida, ela abre NO LUGAR do jogo (que nem chega a ser montado: o motor e a
 * vida salva só são buscados quando a pessoa pede para jogar a dela). Sem vida no endereço, é o jogo de sempre.
 */
export function PortaDoLink57({ children }: { children: ReactNode }) {
  const [lida, setLida] = useState(() => (typeof location === 'undefined' ? undefined : vidaDoEndereco57(location.hash)));
  const fechar = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch { /* o endereço fica; a vida fecha do mesmo jeito */ } setLida(undefined); };
  if (lida) return <div className="app"><VidaLida57 vida={lida} fechar={fechar} /></div>;
  return <>{children}</>;
}
