/**
 * VIDA 68 · O QUE DÁ PARA FAZER, E O QUE AINDA NÃO DÁ: as ações possíveis à vista, com o efeito no botão; as bloqueadas
 * recolhidas em "Ainda não dá (n)", cada uma com o que falta. Quando nada dá, a lista do que falta já vem aberta.
 */
import type { ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { disponibilidade } from '../../motor/acoes';
import { podeTentar } from '../../motor/plausibilidade';
import { BotaoAcao } from '../comum';
import './v68.css';

export interface AcaoDaLista68 { id: string; rotulo: string; sobre?: ReactNode; acao: Acao; ocultarImpossivel?: boolean; ocultarBloqueado?: boolean }

export function AindaNao68({ n, aberta, children }: { n: number; aberta?: boolean; children: ReactNode }) {
  if (!n) return null;
  return <details className="ainda68" open={aberta}><summary>Ainda não dá ({n})</summary>{children}</details>;
}

export function ListaDeAcoes68({ vida, agir, itens }: { vida: Vida; agir: (a: Acao) => boolean; itens: AcaoDaLista68[] }) {
  const lidas = itens.map(x => ({ x, d: disponibilidade(vida, x.acao) }));
  const da = lidas.filter(y => podeTentar(y.d) || y.d.resgate);
  const nao = lidas.filter(y => !da.includes(y) && !y.x.ocultarBloqueado && !(y.x.ocultarImpossivel && y.d.grau === 'impossivel'));
  return (
    <>
      {da.length > 0 && <div className="opcoes68">{da.map(({ x }) => <BotaoAcao key={x.id} vida={vida} agir={agir} acao={x.acao}><b>{x.rotulo}</b>{x.sobre && <small>{x.sobre}</small>}</BotaoAcao>)}</div>}
      <AindaNao68 n={nao.length} aberta={!da.length}>
        <ul className="falta68">{nao.map(({ x, d }) => <li key={x.id}><b>{x.rotulo}</b>{x.sobre && <small>{x.sobre}</small>}{d.motivo && <small className="falta68__motivo">{d.motivo}</small>}</li>)}</ul>
      </AindaNao68>
    </>
  );
}
