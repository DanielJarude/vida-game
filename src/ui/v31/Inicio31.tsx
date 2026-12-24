/**
 * VIDA 31 · A PÁGINA INICIAL DE UMA ÁREA — o molde da Minha Trajetória (Caminhos), agora para Vida, Pessoas e Eu:
 *
 *   o alto      quem/onde, numa frase (e, quando a área tem, a cena viva: a rua, a constelação, o retrato)
 *   Agora       o que está acontecendo, em cartões (cada um leva à seção dele)
 *   Próximo     o passo que o estado pede (os outros, recolhidos em "Mais nesta área")
 *   Pede você   o que tem prazo ou pede atenção (quando há)
 *   as abas     todas as seções da área, no alto, com "Início" aberta (VIDA 68: antes, uma lista "Explorar" no fim)
 *
 * Só leitura do estado e navegação: nenhum cartão inventa número; cada ação abre o lugar onde ela sempre esteve.
 */
import type { ReactNode } from 'react';
import { Abas67, INICIO68 } from '../v67/Abas67';

export interface CartaoAgora31 { id: string; rotulo: string; titulo: string; detalhe?: string; icone?: string; ir?: () => void; tom?: 'bom' | 'ruim' | 'alerta' }
export interface Passo31 { id: string; rotulo: string; nota?: string; ir: () => void; destaque?: boolean }
/** VIDA 68: as seções da área, na mesma fileira de abas de dentro (antes, uma segunda lista em "Explorar"). */
export interface AbaOculta31 { id: string; rotulo: string; ir: () => void }

export function Icone31({ d, classe = 'traj31__icone' }: { d: string; classe?: string }) {
  return <svg className={classe} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}

export function Inicio31({ area, classe, kicker, titulo, lede, cena, agora, passos, pede, tituloPede = 'Pede você', abas, rotuloAbas, depois }: {
  area: string; classe: string; kicker: string; titulo: string; lede?: string; cena?: ReactNode;
  agora: CartaoAgora31[]; passos: Passo31[]; pede?: Passo31[]; tituloPede?: string;
  abas?: AbaOculta31[]; rotuloAbas?: string;
  /** Algo da área que fica no fim da página inicial (a constelação, o calendário). */
  depois?: ReactNode;
}) {
  const idb = classe;
  return (
    <div className={`traj31 inicio31 ${classe}`}>
      {abas && abas.length > 0 && <Abas67 nivel={1} rotulo={rotuloAbas ?? area} itens={[{ id: INICIO68, rotulo: 'Início' }, ...abas]} atual={INICIO68} aoMudar={id => abas.find(a => a.id === id)?.ir()} />}
      <header className="folio traj31__cabeca">
        <p className="folio__kicker"><span className="folio__area">{area}</span> · {kicker}</p>
        <h1 className="folio__titulo">{titulo}</h1>
        {lede && <p className="folio__lede">{lede}</p>}
      </header>
      {cena && <div className="inicio31__cena">{cena}</div>}

      {agora.length > 0 && (
        <section className="traj31__bloco" aria-labelledby={`${idb}-agora`}>
          <h2 id={`${idb}-agora`} className="traj31__titulo">Agora</h2>
          <ul className="inicio31__agora">
            {agora.map(c => (
              <li key={c.id}>
                {c.ir
                  ? <button type="button" className={`inicio31__cartao${c.tom ? ` inicio31__cartao--${c.tom}` : ''}`} data-cartao={c.id} onClick={c.ir}><CorpoDoCartao c={c} /></button>
                  : <div className={`inicio31__cartao${c.tom ? ` inicio31__cartao--${c.tom}` : ''}`} data-cartao={c.id}><CorpoDoCartao c={c} /></div>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {pede && pede.length > 0 && (
        <section className="traj31__bloco" aria-labelledby={`${idb}-pede`}>
          <h2 id={`${idb}-pede`} className="traj31__titulo">{tituloPede} <span className="traj31__conta">{pede.length}</span></h2>
          <ul className="traj31__portas">
            {pede.map(x => <li key={x.id}><button type="button" className="traj31__porta" onClick={x.ir}><strong>{x.rotulo}</strong>{x.nota && <span>{x.nota}</span>}</button></li>)}
          </ul>
        </section>
      )}

      {passos.length > 0 && (() => {
        // VIDA 64: um próximo passo só (o que o estado pede; o motor já põe o destaque primeiro). O resto fica recolhido.
        const i0 = Math.max(0, passos.findIndex(x => x.destaque));
        const [um, resto] = [passos[i0], passos.filter((_, k) => k !== i0)];
        const botao = (x: Passo31, destaque: boolean) => (
          <button type="button" className={`traj31__passo${destaque ? ' traj31__passo--destaque' : ''}`} data-passo={x.id} onClick={x.ir}>
            <span className="traj31__passo-rotulo">{x.rotulo}</span>{x.nota && <span className="traj31__passo-nota">{x.nota}</span>}
          </button>
        );
        return (
          <section className="traj31__bloco" aria-labelledby={`${idb}-passos`}>
            <h2 id={`${idb}-passos`} className="traj31__titulo">Próximo passo</h2>
            <ul className="traj31__passos"><li>{botao(um, true)}</li></ul>
            {resto.length > 0 && (
              <details className="inicio31__mais">
                <summary className="inicio31__mais-resumo">Mais nesta área <span className="traj31__conta">{resto.length}</span></summary>
                <ul className="traj31__passos">{resto.map(x => <li key={x.id}>{botao(x, false)}</li>)}</ul>
              </details>
            )}
          </section>
        );
      })()}

      {depois}
    </div>
  );
}

function CorpoDoCartao({ c }: { c: CartaoAgora31 }) {
  return (
    <>
      {c.icone && <Icone31 d={c.icone} />}
      <span className="inicio31__cartao-rotulo">{c.rotulo}</span>
      <strong className="inicio31__cartao-titulo">{c.titulo}</strong>
      {c.detalhe && <span className="inicio31__cartao-detalhe">{c.detalhe}</span>}
    </>
  );
}

export { Voltar67 as Voltar31 } from '../v67/Voltar67';
