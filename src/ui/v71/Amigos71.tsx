/** VIDA 71 · Pessoas: um cartão só para quem está sem notícia sua, com um botão para todos e o contato de todo ano. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { amigosAoAlcance71, semNoticia71, via71 } from '../../motor/sistemas/amigos71';
import type { OpAmigos71 } from '../../motor/v71/amigos71';
import { BotaoAcao } from '../comum';
import './amigos71.css';

const op = (x: Omit<OpAmigos71, 'o'> & Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'amigos71', ...x } } as unknown as Acao);
const VERBO = { mensagem: 'Mandar mensagem', telefone: 'Telefonar', carta: 'Escrever' } as const;

export function Amigos71({ vida, agir, abrirPessoa }: { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa: (id: string) => void }) {
  const [fora, setFora] = useState<string[]>([]);
  const gente = semNoticia71(vida), amigos = amigosAoAlcance71(vida), a = vida.amigos71;
  if (!gente.length && !a?.sempre && amigos.length < 2) return null;
  const vao = gente.filter(x => !fora.includes(x.p.id)), verbo = VERBO[via71(vida)];
  const anos = (t: number) => { const n = Math.floor((vida.t - t) / 12); return `${n} ${n === 1 ? 'ano' : 'anos'}`; };
  return (
    <section className="amigos71" id="sem-noticia71" aria-label="Manter contato">
      {gente.length > 0 && <>
        <h2>{gente.length === 1 ? `${gente[0].p.nome} está sem notícia sua` : `${gente.length} pessoas sem notícia sua`}</h2>
        {gente.length > 1 && <>
          <p className="nota">Toque em um nome para deixar de fora.</p>
          <div className="amigos71__nomes" role="group" aria-label="Quem recebe notícia">
            {gente.map(({ p, vin }) => <button key={p.id} type="button" className="chip" aria-pressed={!fora.includes(p.id)} onClick={() => setFora(f => (f.includes(p.id) ? f.filter(x => x !== p.id) : [...f, p.id]))}>{p.nome} · {anos(vin.tUltimoContato)}</button>)}
          </div>
        </>}
        <div className="grupo-acoes grupo-acoes--linha">
          <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'noticia', ids: vao.map(x => x.p.id) })} variante="principal">{gente.length === 1 ? `${verbo} para ${gente[0].p.nome}` : vao.length === gente.length ? `${verbo} para todos` : `${verbo} para ${vao.length}`}</BotaoAcao>
          {gente.length === 1 && <button type="button" className="botao botao--discreto" onClick={() => abrirPessoa(gente[0].p.id)}>Abrir a ficha</button>}
        </div>
      </>}
      {(amigos.length > 0 || a?.sempre) && (a?.sempre
        ? <details className="detalhes"><summary>Você manda notícia todo ano para {amigos.filter(x => !a.fora?.includes(x.p.id)).length} {amigos.length === 1 ? 'amigo' : 'amigos'}</summary>
            <p className="nota">Isso segura a amizade. Para aproximar, só com tempo junto.</p>
            <div className="amigos71__nomes" role="group" aria-label="Contato de todo ano">{amigos.map(({ p }) => <button key={p.id} type="button" className="chip" aria-pressed={!a.fora?.includes(p.id)} onClick={() => agir(op({ acao: 'fora', id: p.id }))}>{p.nome}</button>)}</div>
            <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'sempre', liga: false })} variante="discreto">Parar de mandar todo ano</BotaoAcao>
          </details>
        : <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'sempre', liga: true })} variante={gente.length ? 'discreto' : 'secundario'}>Manter contato todo ano</BotaoAcao>)}
    </section>
  );
}
