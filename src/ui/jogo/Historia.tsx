/**
 * REWORK 10 · UX-13 — a História em duas partes. A página única empilhava o retrato, o ano que passou e vinte anos de
 * biografia (≈ dez telas no celular): o que pedia atenção e o próximo passo ficavam no painel lateral, que no celular
 * nem aparece. Agora:
 *
 *   Agora      onde a vida está (o retrato), o ano que passou, o que pede você (no celular, o mesmo painel "Agora" do
 *              lado) e os últimos anos que marcaram — com o caminho para a biografia inteira;
 *   Biografia  a Linha da Vida completa, com os fios e as conquistas.
 *
 * Depois de viver um ano, a História abre no "Agora" (o Jogo volta a parte), no ano que passou.
 */
import type { ReactNode } from 'react';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { MemoriaDeEscolhas } from '../v38/MemoriaDeEscolhas';
import { idade } from '../../motor/nucleo';
import { Subnav } from '../comum';
import { faseDaVida } from '../apresentar';
import type { Aba } from '../navegacao';
import { RetratoDaVida } from './RetratoDaVida';
import { LinhaDaVida, Conquistas } from './LinhaDaVida';
import { Partes67 } from '../v67/Partes67';
import { sobDemanda } from '../util/sobDemanda';
import { FitaDaVida } from '../v17/areas/Capas17';
import { StatusDaVida31 } from '../v31/StatusDaVida31';

/** VIDA 12.5: a Retrospectiva (o álbum e a linha do tempo) vem sob demanda. */
const Retrospectiva = sobDemanda(() => import('./Retrospectiva').then(m => m.Retrospectiva));

const Diario69 = sobDemanda(() => import('../v69/Diario69').then(m => m.Diario69));

/** VIDA 70: quanto falta na Vida Desafio. */
const FaixaDesafio70 = sobDemanda(() => import('../v70/NoDesafio70').then(m => m.FaixaDesafio70));

export type ParteHistoria = 'agora' | 'biografia' | 'retrospectiva' | 'diario';
export const PARTES_HISTORIA: { id: ParteHistoria; rotulo: string; oque: string }[] = [
  { id: 'agora', rotulo: 'Agora', oque: 'Onde a vida está, o ano que passou e o que pede você' },
  { id: 'biografia', rotulo: 'Biografia', oque: 'A Linha da Vida inteira, por fios e conquistas' },
  { id: 'retrospectiva', rotulo: 'Retrospectiva', oque: 'O álbum da vida: a linha do tempo e os momentos marcantes' },
  { id: 'diario', rotulo: 'Diário', oque: 'As suas páginas e as cartas para abrir mais tarde' }
];

/** Quantos anos o "Agora" mostra da Linha da Vida. */
export const ANOS_NO_AGORA = 3;

export function Historia({ vida, marca, parte, irParte, irPara, abrirPessoa, anoQuePassou, fila, agir }: {
  /** VIDA 69: escrever no diário e nas cartas. */
  agir?: (a: Acao) => boolean;
  vida: Vida; marca: number; parte: ParteHistoria; irParte: (p: ParteHistoria) => void; irPara: (a: Aba) => void; abrirPessoa: (id: string) => void;
  /** O fechamento do ano que acabou de passar (o Jogo monta). */
  anoQuePassou?: ReactNode;
  /** VIDA 64: a fila única "Agora" (no máximo três itens ranqueados entre todas as áreas). */
  fila?: ReactNode;
}) {
  const i = idade(vida);
  const subnav = <Subnav rotulo="Partes da História" nivel={1} prefixo="historia" itens={PARTES_HISTORIA} atual={parte} aoMudar={irParte} classe="subnav--historia" />;
  // VIDA 31 · O HOJE: o alto (quem, onde, as barras da vida), o que pede você ao lado (no celular, logo abaixo do alto) e,
  // embaixo, o ano que passou e os últimos anos. A Biografia e a Retrospectiva continuam como partes.
  if (parte === 'agora') return (
    <div className="historia historia--agora hoje31">
      <div className="hoje31__topo">
        {subnav}
        <div className="hoje31__folha">
          <RetratoDaVida vida={vida} irPara={irPara} />
          <StatusDaVida31 vida={vida} irPara={irPara} />
        </div>
      </div>
      {/* VIDA 64: o Hoje em três tempos, cada um rotulado: Agora (decidir, no máximo três), O ano que passou e Horizonte (só o escolhido). */}
      {fila && <section className="pede-voce hoje31__lado" aria-label="O que pede você">{fila}</section>}
      <div role="tabpanel" id="historia-painel" aria-labelledby={`historia-aba-${parte}`} className="hoje31__corpo">
        {vida.desafio70 && <FaixaDesafio70 vida={vida} agir={agir} />}
        {anoQuePassou && <section className="ano64" aria-label="O ano que passou"><h2 className="secao__titulo">O ano que passou</h2>{anoQuePassou}</section>}
        <h2 className="secao__titulo historia__recente">Os últimos anos</h2>
        <LinhaDaVida vida={vida} marca={marca} abrirPessoa={abrirPessoa} compacta={{ anos: ANOS_NO_AGORA, aoVerTudo: () => irParte('biografia') }} />
      </div>
    </div>
  );
  if (parte === 'diario') return (
    <div className="historia historia--diario">
      {subnav}
      <div role="tabpanel" id="historia-painel" aria-labelledby="historia-aba-diario"><Diario69 vida={vida} agir={agir ?? (() => false)} /></div>
    </div>
  );
  return (
    <div className={`historia historia--${parte}`}>
      {/* VIDA 68: os marcos da vida moram na Biografia e na Retrospectiva (antes, também no Hoje). */}
      <header className="folio">
        <p className="folio__kicker"><span className="folio__area">Hoje</span> · {parte === 'biografia' ? 'Biografia' : 'Retrospectiva'} · {i} {i === 1 ? 'ano' : 'anos'} · {faseDaVida(i)}</p>
        <h1 className="folio__titulo">{vida.eu.nome} {vida.eu.sobrenome}</h1>
      </header>
      {subnav}
      <FitaDaVida vida={vida} />
      <div role="tabpanel" id="historia-painel" aria-labelledby={`historia-aba-${parte}`}>
        {/* VIDA 63: as duas partes leem as mesmas memórias de jeitos diferentes; cada uma diz o seu papel e leva à outra. */}
        <p className="nota historia__papel">
          {parte === 'biografia' ? 'A vida contada ano a ano, com tudo o que foi registrado. ' : 'A vida em fotos e por assunto: só o que marcou, por fase. '}
          <button type="button" className="link" onClick={() => irParte(parte === 'biografia' ? 'retrospectiva' : 'biografia')}>{parte === 'biografia' ? 'Ver em álbum (Retrospectiva) →' : 'Ver ano a ano (Biografia) →'}</button>
        </p>
        {/* VIDA 70: a Biografia em partes; as escolhas e as conquistas deixam de ficar em volta dos anos. */}
        {parte === 'biografia' && <Partes67 chave="biografia" rotulo="Partes da Biografia" padrao="anos" partes={[
          { id: 'anos' as const, rotulo: 'Ano a ano', oque: 'Tudo o que foi registrado, por fios', ver: () => <LinhaDaVida vida={vida} marca={marca} abrirPessoa={abrirPessoa} semConquistas /> },
          { id: 'escolhas' as const, rotulo: 'Suas escolhas', oque: 'As decisões que foram suas', ver: () => <MemoriaDeEscolhas vida={vida} aberta /> },
          { id: 'conquistas' as const, rotulo: 'Conquistas', oque: 'Os marcos, os títulos e os prêmios', ver: () => <Conquistas vida={vida} /> }
        ]} />}
        {parte === 'retrospectiva' && <Retrospectiva vida={vida} abrirPessoa={abrirPessoa} />}
      </div>
    </div>
  );
}
