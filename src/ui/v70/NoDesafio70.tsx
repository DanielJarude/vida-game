/** VIDA 70 · o desafio dentro do jogo: a faixa no Hoje (quanto falta) e o aviso de que a peça foi liberada. */
import { useEffect, useRef } from 'react';
import type { Vida } from '../../motor/tipos';
import { dinheiro } from '../../motor/texto';
import { andamento70 } from '../../motor/sistemas/desafio70';
import { peca70 } from '../../motor/dados/desafios70';
import { DesenhoExclusivo70 } from '../ilustracao/exclusivos70';
import './desafios70.css';

export function FaixaDesafio70({ vida }: { vida: Vida }) {
  const a = andamento70(vida);
  if (!a) return null;
  const p = peca70(a.d.peca)!;
  return (
    <section className="faixa70" aria-label="A sua Vida Desafio" data-desafio70={a.feito ? 'cumprido' : a.perdido ? 'perdido' : 'andando'}>
      <div><h2>{a.d.objetivo}</h2><p className="nota">{a.feito ? `Cumprido. ${p.nome} está nas lojas, nesta e nas próximas vidas.` : a.perdido ? `${a.onde}. O desafio não deu, mas a vida continua.` : `${a.onde}. ${a.prazo}.`}</p></div>
      <DesenhoExclusivo70 id={p.id} largura={96} />
      {!a.feito && !a.perdido && <progress max={1} value={a.quanto} aria-label="O quanto já andou" />}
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
      <p><b>{p.nome}</b></p><p>{p.tipo === 'carro' ? 'Já está na concessionária' : 'Já está nas lojas'}, por {dinheiro(p.preco)}. Vale para esta vida e para as próximas neste aparelho.</p>
      <button type="button" className="botao botao--principal" onClick={aoFechar}>Continuar a vida</button>
    </dialog>
  );
}
