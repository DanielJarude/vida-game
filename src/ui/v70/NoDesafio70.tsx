/** VIDA 70 · o desafio dentro do jogo: a faixa no Hoje (quanto falta) e o aviso de que a peça foi liberada. */
import { useEffect, useRef, useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { dinheiro } from '../../motor/texto';
import { andamento70 } from '../../motor/sistemas/desafio70';
import { LOJA_DA_PECA70, peca70 } from '../../motor/dados/desafios70';
import { passoDoDesafio71, ultimoDito71, type OpDesafio71 } from '../../motor/v71/desafios71';
import { DesenhoExclusivo70 } from '../ilustracao/exclusivos70';
import './desafios70.css';

export function FaixaDesafio70({ vida, agir }: { vida: Vida; agir?: (a: Acao) => boolean }) {
  const [larga, setLarga] = useState(false);
  const a = andamento70(vida);
  if (!a || vida.ramo69) return null;
  const acabou = a.feito || a.perdido, passo = acabou || !agir ? undefined : passoDoDesafio71(vida), dito = ultimoDito71(vida);
  const fazer = (op: OpDesafio71) => agir?.({ tipo: 'personalizar', op });
  const p = peca70(a.d.peca)!;
  return (
    <section className="faixa70" aria-label="A sua Vida Desafio" data-desafio70={a.feito ? 'cumprido' : a.perdido ? 'perdido' : 'andando'}>
      <div><h2>{a.d.objetivo}</h2><p className="nota">{a.feito ? `Cumprido. ${p.nome} está nas lojas, nesta e nas próximas vidas.` : a.perdido ? `${a.onde}. O desafio não deu, mas a vida continua.` : `${a.onde}. ${a.prazo}.`}</p></div>
      <DesenhoExclusivo70 id={p.id} largura={96} enche={a.feito ? 1 : a.quanto} rotulo={a.feito ? p.nome : `${p.nome}: ${Math.round(a.quanto * 100)}% com cor`} />
      {!a.feito && !a.perdido && <progress max={1} value={a.quanto} aria-label="O quanto já andou" />}
      {dito && <p className="faixa70__dito" role="status">{dito}</p>}
      {passo && (
        <div className="faixa70__passo" data-passo71={passo.id}>
          <h3>{passo.texto}</h3>
          {passo.ops.map(o => (
            <button key={o.id} type="button" className="faixa70__op" disabled={!!o.nao} data-op71={o.id} onClick={() => fazer({ o: 'desafio71', acao: 'responder', passo: passo.id, op: o.id })}>
              <b>{o.rotulo}</b><span>{o.efeito}{o.nao ? ` ${o.nao}` : ''}</span>
            </button>))}
        </div>)}
      {!acabou && agir && (larga ? (
        <div className="faixa70__larga" role="group" aria-label="Largar o desafio">
          <p>Você fica com a vida e perde o prêmio. Não dá para voltar atrás.</p>
          <button type="button" className="botao botao--secundario" onClick={() => setLarga(false)}>Continuar tentando</button>
          <button type="button" className="botao botao--perigo" onClick={() => fazer({ o: 'desafio71', acao: 'largar' })}>Largar o desafio</button>
        </div>
      ) : <button type="button" className="botao botao--discreto faixa70__sair" onClick={() => setLarga(true)}>Largar o desafio e seguir só com a vida</button>)}
    </section>
  );
}
export function Premio70({ peca, aoFechar }: { peca: string; aoFechar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null), p = peca70(peca);
  useEffect(() => { const d = ref.current; if (d && !d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); } }, []);
  if (!p) return null;
  return (
    <dialog ref={ref} className="premio70" aria-labelledby="premio70-t" onClose={aoFechar}>
      <h2 id="premio70-t">Você cumpriu o desafio</h2>
      <DesenhoExclusivo70 id={p.id} largura={260} />
      <p><b>{p.nome}</b></p><p>Já está {LOJA_DA_PECA70[p.tipo]}, por {dinheiro(p.preco)}. Vale para esta vida e para as próximas neste aparelho.</p>
      <button type="button" className="botao botao--principal" onClick={aoFechar}>Continuar a vida</button>
    </dialog>
  );
}
