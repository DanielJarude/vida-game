/** VIDA 69 · na ficha: como a pessoa lembra do que vocês viveram, e viver um ano como ela. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { flex } from '../../motor/texto';
import { lembrancasCom69, type Como69 } from '../../motor/v69/lembrancas69';
import { cenaDeAgora69, quemPodeSer69 } from '../../motor/v69/anoDe69';
import { BotaoAcao } from '../comum';
import { Decisoes68 } from '../v68/Decisoes68';
import './v69.css';

type P = { vida: Vida; p: Pessoa; agir: (a: Acao) => boolean };
const COMO: { id: Como69; rotulo: string; efeito: string }[] = [
  { id: 'ouvir', rotulo: 'Ouvir o lado dela', efeito: 'Mais confiança, menos atrito.' }, { id: 'insistir', rotulo: 'Contar o seu lado', efeito: 'Pode dar certo ou reabrir a briga.' }, { id: 'quieto', rotulo: 'Deixar assim', efeito: 'Nada muda.' }
];
const FEITO: Record<Como69, string> = { ouvir: 'Você ouviu esse lado', insistir: 'Você contou o seu lado', quieto: 'Você deixou assim' };

export function Lembrancas69({ vida, p, agir }: P) {
  const l = lembrancasCom69(vida, p.id);
  if (!l.length) return null;
  return (
    <section className="lembra69">
      <Decisoes68 vida={vida} agir={agir} nivel="h3" titulo={`Cada um lembra do seu jeito`} itens={l.map(x => ({
        id: `${p.id}:${x.t}`, titulo: x.fato, sobre: `${anoDe(x.t)}`,
        corpo: <div className="lembra69__par"><p><small>Você lembra</small>{x.fato}</p><p><small>{p.nome} lembra</small>“{x.dela}”</p></div>,
        ...(x.feita ? { feito: <p>{FEITO[x.feita.como]}, em {anoDe(x.feita.t)}{x.feita.bem === false ? ', e virou discussão' : ''}.</p> } : {}),
        opcoes: COMO.map(c => ({ id: c.id, rotulo: c.id === 'ouvir' ? `Ouvir o lado ${flex(p.genero, 'dele', 'dela', 'delu')}` : c.rotulo, efeito: c.efeito, acao: { tipo: 'personalizar', op: { o: 'lembrar69', pessoa: p.id, quando: x.t, como: c.id } } as Acao }))
      }))} />
    </section>
  );
}

export function AnoComo69({ vida, p, agir }: P) {
  const [ultimo, setUltimo] = useState(vida.ano69?.feitas.length ?? 0);
  if (!quemPodeSer69(vida).some(x => x.id === p.id)) return null;
  const a = vida.ano69?.pessoa === p.id && vida.ano69.t === vida.t ? vida.ano69 : undefined;
  const cena = a && cenaDeAgora69(vida);
  const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'ano69', ...x } } as Acao);
  return (
    <section className="lembra69" aria-label={`Um ano como ${p.nome}`}>
      <h3 className="ficha__subtitulo">{cena ? cena.titulo : `Um ano como ${p.nome}`}</h3>
      {a?.feitas.slice(cena ? -1 : 0).map((f, k) => <p key={k} role={k === 0 && a.feitas.length > ultimo ? 'status' : undefined}>{f.texto}</p>)}
      {cena ? <>
        <p>{cena.texto}</p>
        <div className="opcoes68">{cena.opcoes.map(o => <BotaoAcao key={o.id} vida={vida} agir={x => { setUltimo(a!.feitas.length); return agir(x); }} acao={op({ acao: 'escolher', escolha: o.id })}><b>{o.rotulo}</b><small>{o.efeito}</small></BotaoAcao>)}</div>
        <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'voltar' })} variante="discreto">Voltar a ser {vida.eu.nome}</BotaoAcao>
      </> : a ? <p className="nota">Você voltou a ser {vida.eu.nome}. O que {p.nome} escolheu ficou.</p> : <>
        <p>Veja este ano pelos olhos de {p.nome}: como {flex(p.genero, 'ele', 'ela', 'elu')} vê você e o que decide. São três escolhas, e elas valem.</p>
        <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'comecar', pessoa: p.id })}>Viver o ano como {p.nome}</BotaoAcao>
      </>}
    </section>
  );
}
