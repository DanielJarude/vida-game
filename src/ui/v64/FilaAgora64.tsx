/**
 * VIDA 64 · "Agora": a fila única do Hoje (`fila64`). No máximo três itens ranqueados entre todas as áreas; o que cabe
 * resolver ali (a crise do negócio, o caso do casal, o pedido do filho, a prova do ano) tem o botão no próprio cartão; o
 * resto leva direto à decisão. O que passa de três fica recolhido em "Mais N". Mesmos componentes do resto do jogo
 * (BotaoAcao, cartões do Hoje); nenhum estilo próprio de fluxo.
 */
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { BotaoAcao } from '../comum';
import { Crise59 } from '../v59/Crise59';
import { PendenciasDoCasal57 } from '../v57/Casal57';
import { PendenciasDaFamilia57 } from '../v57/Familia57';
import { casoAberto56 } from '../../motor/v56/familia/berco56';
import { filaAgora64, type ItemFila64 } from './fila64';
import { pedirPartePatrimonio } from '../v31/destinoPatrimonio';
import { MensagemNoAgora66 } from '../v66/telas/Respostas66';
import './v64.css';

/** Quantos itens ficam à vista no alto. */
export const NA_FILA64 = 3;

interface Props {
  vida: Vida; agir: (a: Acao) => boolean; irPara: (aba: string) => void;
  abrirPessoa: (id: string) => void; abrirConvite?: (id: string) => void; abrirCelular: () => void;
}

function Cartao({ x, vida, agir, irPara, abrirPessoa, abrirConvite, abrirCelular }: Props & { x: ItemFila64 }) {
  const d = x.destino;
  const corpo = (
    <>
      <span className="fila64__area">{x.area}</span>
      <strong className="fila64__titulo">{x.titulo}</strong>
      {x.detalhe && <span className="fila64__detalhe">{x.detalhe}</span>}
      {x.prazo && <span className="fila64__prazo">{x.prazo}</span>}
    </>
  );
  const classe = `fila64__cartao${x.tom ? ` fila64__cartao--${x.tom}` : ''}`;
  if (d.tipo === 'inline') {
    return (
      <li className={classe} data-fila64={x.id}>
        <div className="fila64__texto">{corpo}</div>
        <div className="fila64__resposta">
          {d.qual === 'crise' && <Crise59 vida={vida} agir={agir} />}
          {d.qual === 'casal' && <PendenciasDoCasal57 vida={vida} agir={agir} />}
          {d.qual === 'familia' && <PendenciasDaFamilia57 vida={vida} agir={agir} />}
          {d.qual === 'berco' && <BercoNaFila vida={vida} agir={agir} />}
        </div>
      </li>
    );
  }
  if (d.tipo === 'mensagem') {
    return (
      <li className={classe} data-fila64={x.id}>
        <div className="fila64__texto">{corpo}</div>
        <div className="fila64__resposta"><MensagemNoAgora66 key={d.x.m?.id ?? d.x.chave} vida={vida} x={d.x} agir={agir} abrirPessoa={abrirPessoa} /></div>
      </li>
    );
  }
  if (d.tipo === 'acao') {
    return (
      <li className={classe} data-fila64={x.id}>
        <div className="fila64__texto">{corpo}</div>
        <BotaoAcao vida={vida} acao={d.acao} agir={agir} variante="principal" ocultarImpossivel>{d.rotulo}</BotaoAcao>
      </li>
    );
  }
  const ir = () => {
    // VIDA 66: o contrato e o imóvel vago se resolvem na parte Imóveis do patrimônio.
    if (d.tipo === 'ir') { if (/^(contrato66|vago66)/.test(x.id)) pedirPartePatrimonio('imoveis'); irPara(d.aba); }
    else if (d.tipo === 'pessoa') abrirPessoa(d.id);
    else if (d.tipo === 'convite') (abrirConvite ?? (() => irPara('vagas')))(d.id.replace(/^porta:/, ''));
    else abrirCelular();
  };
  return (
    <li className={classe} data-fila64={x.id}>
      <button type="button" className="fila64__botao" onClick={ir} {...(x.id.startsWith('porta:') ? { 'data-porta': x.id.replace(/^porta:/, '') } : {})}>
        {corpo}<span className="fila64__seta" aria-hidden>→</span>
      </button>
    </li>
  );
}

/** A situação do berço (a lista de material, a luz cortada) com as saídas, no próprio cartão. */
function BercoNaFila({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const aberto = casoAberto56(vida);
  if (!aberto) return null;
  return (
    <div data-caso56={aberto.caso.id}>
      <p>{aberto.texto}</p>
      <ul className="v56-saidas">
        {aberto.saidas.map(o => (
          <li key={o.id}>
            <BotaoAcao vida={vida} acao={{ tipo: 'personalizar', op: { o: 'berco56', id: aberto.caso.id, escolha: o.id } } as unknown as Acao} agir={agir} variante={o.padrao ? 'secundario' : 'discreto'}>{o.nome}</BotaoAcao>
            <span className="nota"> {o.sobre}{o.padrao ? ' (É o que acontece se você não responder até o fim do ano.)' : ''}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FilaAgora64(p: Props) {
  const [todas, setTodas] = useState(false);
  const fila = filaAgora64(p.vida);
  if (!fila.length) return (
    <section className="fila64 fila64--vazia painel-agora" aria-label="Agora">
      <h2 className="secao__titulo">Pede você</h2>
      <p className="nota">Nada pede você agora. Dá para viver o ano.</p>
    </section>
  );
  const vistos = todas ? fila : fila.slice(0, NA_FILA64);
  const resto = fila.length - NA_FILA64;
  return (
    <section className="fila64 painel-agora" aria-label="Agora" data-fila64-total={fila.length}>
      <h2 className="secao__titulo">Pede você <span className="fila64__conta" aria-label={`${fila.length} ${fila.length === 1 ? 'item' : 'itens'}`}>{fila.length}</span></h2>
      <ol className="fila64__lista">{vistos.map(x => <Cartao key={x.id} x={x} {...p} />)}</ol>
      {resto > 0 && <button type="button" className="botao botao--discreto" aria-expanded={todas} onClick={() => setTodas(t => !t)}>{todas ? 'Recolher' : `Mais ${resto}`}</button>}
    </section>
  );
}

/** Os itens da fila que aparecem no alto (o resto do painel não os repete). */
export const idsNaFila64 = (v: Vida): Set<string> => new Set(filaAgora64(v).map(x => x.id));
