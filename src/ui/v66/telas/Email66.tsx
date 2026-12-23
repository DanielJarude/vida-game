/**
 * VIDA 66 · O E-MAIL QUE SE RESOLVE ALI. A caixa listava os convites e as propostas e mandava responder noutro lugar. Agora
 * a carta abre inteira (quem, o prazo, o que pede, o que muda), responde-se nela, e o que foi respondido fica guardado com
 * o que você disse e no que deu. Nada novo por baixo: as portas são as de sempre (`oportunidades`), as propostas são as
 * mensagens (`celular15`).
 */
import { useState } from 'react';
import type { Oportunidade, Vida } from '../../../motor/tipos';
import type { Acao } from '../../../motor/acoes';
import type { Msg15 } from '../../../motor/dados15/celular/tipos';
import { anoDe, MESES, mesDe } from '../../../motor/tempo';
import { oportunidadesAbertas } from '../../../motor/sistemas/mercados';
import { emailsRespondidos66, opcoesDaMsg15 } from '../../../motor/v15/celular/celular15';
import { historico16 } from '../../../motor/v16/celular/mensagens16';
import { dinheiroCurto } from '../../apresentar';
import { CorpoDoConvite } from '../../jogo/Alcance';
import { RespostasDaMensagem66 } from './Respostas66';
import { semAspas66 } from './esperando66';
import './telas66.css';

const mesAno = (t: number) => `${MESES[mesDe(t)].slice(0, 3)} ${anoDe(t)}`;
const ehCarta = (m: Msg15) => m.tipo === 'proposta' || m.tipo === 'evento';

interface Carta { id: string; assunto: string; texto: string; t: number; porta?: Oportunidade; m?: Msg15; resposta?: string; deu?: string }

const assuntoDaMsg = (v: Vida, m: Msg15) => (m.tipo === 'evento' ? `Convite: ${m.remetente}` : `Proposta de ${(m.de && v.pessoas[m.de]?.nome) || m.remetente}`);

export function caixaDeEntrada66(v: Vida, falaDe: (m: Msg15) => string): { esperando: Carta[]; respondidos: Carta[] } {
  const msgs = historico16(v).filter(x => ehCarta(x.m));
  const esperando: Carta[] = [
    ...oportunidadesAbertas(v).map(o => ({ id: `p:${o.id}`, assunto: o.titulo, texto: o.texto, t: o.tInicio, porta: o })),
    ...msgs.filter(x => !x.arquivada && !x.m.resposta && opcoesDaMsg15(v, x.m).length > 0).map(({ m }) => ({ id: `m:${m.id}`, assunto: assuntoDaMsg(v, m), texto: semAspas66(m.texto), t: m.t, m }))
  ];
  const respondidos: Carta[] = [
    ...emailsRespondidos66(v).map(e => ({ id: `p:${e.id}`, assunto: e.titulo, texto: e.texto, t: e.t, resposta: e.aceito ? 'Você aceitou' : 'Você deixou passar', deu: e.deu ?? (e.aceito ? 'A resposta levou à etapa seguinte.' : undefined) })),
    ...msgs.filter(x => x.m.resposta).map(({ m }) => ({ id: `m:${m.id}`, assunto: assuntoDaMsg(v, m), texto: semAspas66(m.texto), t: m.resposta!.t, m, resposta: `Você: ${falaDe(m)}`, deu: m.resposta!.texto }))
  ];
  const novos = (a: Carta, b: Carta) => b.t - a.t;
  return { esperando: esperando.sort(novos), respondidos: respondidos.sort(novos).slice(0, 40) };
}

export function Email66({ vida, agir, irMensagens, abrirPessoa, falaDe }: { vida: Vida; agir: (a: Acao) => boolean; irMensagens: (fio: string) => void; abrirPessoa: (id: string) => void; falaDe: (m: Msg15) => string }) {
  const [aba, setAba] = useState<'esperando' | 'respondidos'>('esperando');
  const [aberta, setAberta] = useState<string | null>(null);
  const caixa = caixaDeEntrada66(vida, falaDe);
  const carta = aberta ? caixa.esperando.find(x => x.id === aberta) ?? caixa.respondidos.find(x => x.id === aberta) : undefined;
  if (carta) return <Leitura vida={vida} c={carta} agir={agir} voltar={() => { setAba(carta.resposta ? 'respondidos' : 'esperando'); setAberta(null); }} irMensagens={irMensagens} abrirPessoa={abrirPessoa} />;
  const lista = caixa[aba];
  return (
    <>
      <div className="cel__filtros" role="group" aria-label="Mostrar e-mails">
        <button type="button" className="chip" aria-pressed={aba === 'esperando'} onClick={() => setAba('esperando')}>Esperando você{caixa.esperando.length ? <span className="chip__conta">{caixa.esperando.length}</span> : null}</button>
        <button type="button" className="chip" aria-pressed={aba === 'respondidos'} onClick={() => setAba('respondidos')}>Respondidos</button>
      </div>
      {lista.length ? (
        <ul className="cel__lista email15" aria-label={aba === 'esperando' ? 'E-mails esperando você' : 'E-mails respondidos'}>
          {lista.map(c => (
            <li key={c.id}><button type="button" className="email15__item" onClick={() => setAberta(c.id)}>
              <strong>{c.assunto}</strong><span>{c.texto}</span>
              <span className="cel__quando">{c.resposta ? `${c.resposta} · ${mesAno(c.t)}` : c.porta ? `responder até ${mesAno(c.porta.tFim)}` : `chegou em ${mesAno(c.t)}`}</span>
            </button></li>
          ))}
        </ul>
      ) : <p className="cel__vazio">{aba === 'esperando' ? 'Nenhum convite e nenhuma proposta esperando você.' : 'Você ainda não respondeu a nenhum e-mail.'}</p>}
    </>
  );
}

function Leitura({ vida, c, agir, voltar, irMensagens, abrirPessoa }: { vida: Vida; c: Carta; agir: (a: Acao) => boolean; voltar: () => void; irMensagens: (fio: string) => void; abrirPessoa: (id: string) => void }) {
  const m = c.m;
  return (
    <article className="email66" aria-label={c.assunto} data-email66={c.id}>
      <button type="button" className="botao botao--discreto email66__voltar" onClick={voltar}>‹ Caixa de entrada</button>
      {c.porta ? <CorpoDoConvite vida={vida} o={c.porta} agir={agir} abrirPessoa={abrirPessoa} /> : (
        <>
          <h2 className="detalhe-convite__titulo">{c.assunto}</h2>
          <p>{c.texto}</p>
          {m?.custo ? <p className="cel__custo">Custa uns {dinheiroCurto(m.custo)}</p> : null}
          {c.resposta ? (
            <div className="email66__resposta"><p><strong>{c.resposta}</strong> <span className="cel__quando">{mesAno(c.t)}</span></p>{c.deu && <p>{c.deu}</p>}</div>
          ) : m && <RespostasDaMensagem66 vida={vida} m={m} agir={agir} />}
          {m && <button type="button" className="botao botao--discreto" onClick={() => irMensagens(m.de ?? `r:${m.remetente}`)}>Ver a conversa em Mensagens</button>}
        </>
      )}
    </article>
  );
}
