/** VIDA 70 · a tela: a lista do que fazer antes de morrer. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { modelo70 } from '../../motor/v70/dadosLista70';
import { abertos70, cenaDe70, efeitoDaCena70, feito70, MAXIMO70, passaveis70, perdido70, podeLista70, propostas70, quemCumpre70, type ItemLista70 } from '../../motor/v70/lista70';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao, Secao } from '../comum';
import type { Aba } from '../navegacao';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import './fases70.css';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void; irPara?: (a: Aba) => void };
const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'lista70', ...x } } as Acao);

function Item({ i, vida, agir, abrirPessoa, irPara }: P & { i: ItemLista70 }) {
  const [aberto, setAberto] = useState(false);
  const feito = feito70(vida, i), perdido = perdido70(vida, i), cena = cenaDe70(i), ir = modelo70(i.id)?.ir;
  const buscar = cena ? () => setAberto(!aberto) : ir === 'pessoa' && i.alvo && abrirPessoa ? () => abrirPessoa(i.alvo!) : ir && ir !== 'pessoa' && irPara ? () => irPara(ir as Aba) : undefined;
  return (
    <li className={feito ? 'papel70__feito' : perdido ? 'papel70__perdido' : undefined}>
      <span className="papel70__caixa" aria-hidden="true">{feito ? '✓' : ''}</span>
      <div>
        <b>{i.texto}{feito && <span className="sr-only">: feito</span>}</b>
        <small>{feito ? i.feito?.como ?? 'Feito.' : perdido ? 'Não deu tempo.' : i.sobre}</small>
        {!feito && !perdido && buscar && <button type="button" className="papel70__ir" aria-expanded={cena ? aberto : undefined} onClick={buscar}>Ir atrás disso</button>}
        {!feito && (perdido || aberto || !buscar) && <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'riscar', id: i.id })} variante="discreto">Tirar da lista</BotaoAcao>}
        {aberto && !feito && cena && <ListaDeAcoes68 vida={vida} agir={agir} itens={cena.ops.map((o, k) => ({ id: String(k), rotulo: o.rotulo, sobre: efeitoDaCena70(vida, o), acao: op({ acao: 'viver', id: i.id, op: k }) }))} />}
      </div>
    </li>
  );
}

export function Lista70(p: P) {
  const { vida, agir } = p, l = vida.lista70, h = l?.herdada;
  const pode = podeLista70(vida);
  if (!pode && !h) return null;
  const itens = l?.itens ?? [], feitos = itens.filter(i => feito70(vida, i)).length;
  const passar = passaveis70(vida), cumpre = quemCumpre70(vida), com = l?.passa ? vida.pessoas[l.passa] : undefined;
  return (
    <div className="fases70 lista70-tela">
      {h && <Secao titulo={`O que ${h.de} não chegou a fazer`} extra={<small className="nota">Um por ano</small>}>
        <ul className="papel70">{h.itens.map((x, k) => <li key={x.texto} className={x.feito !== undefined ? 'papel70__feito' : undefined}><span className="papel70__caixa" aria-hidden="true">{x.feito !== undefined ? '✓' : ''}</span><div><b>{x.texto}</b>{x.feito === undefined && <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'cumprir', n: k })} variante="secundario">Fazer por {h.de}</BotaoAcao>}</div></li>)}</ul>
      </Secao>}
      {pode && !itens.length && <Secao titulo="Antes de morrer" extra={<small className="nota">O que você ainda quer fazer, numa folha de papel.</small>}><BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'comecar' })} variante="principal">Escrever a lista</BotaoAcao></Secao>}
      {pode && itens.length > 0 && <>
        <div className="dito70 dito70--rosto"><Retrato especie={undefined} visual={vida.eu.visual} genero={vida.eu.genero} idade={idade(vida)} semente={vida.eu.semente ?? 'eu'} tamanho={64} /><div><h3>Antes de morrer</h3><p>{feitos} de {itens.length} já {feitos === 1 ? 'foi' : 'foram'}.</p></div></div>
        <ul className="papel70">{itens.map(i => <Item key={i.id} i={i} {...p} />)}</ul>
        {abertos70(vida).length < MAXIMO70 && <details className="mais70"><summary>Escrever mais um</summary><ListaDeAcoes68 vida={vida} agir={agir} itens={propostas70(vida).slice(0, 6).map(x => ({ id: x.m.id, rotulo: x.texto, sobre: x.m.sobre, acao: op({ acao: 'escrever', id: x.m.id }) }))} /></details>}
        {passar.length > 0 && cumpre.length > 0 && <details className="mais70"><summary>{com ? `${com.nome} termina o que faltar` : 'Se não der tempo'}</summary>
          <p className="nota">Podem ficar para outra pessoa: {passar.map(i => i.texto.charAt(0).toLowerCase() + i.texto.slice(1)).join('; ')}.</p>
          <ListaDeAcoes68 vida={vida} agir={agir} itens={cumpre.slice(0, 4).map(x => ({ id: x.id, rotulo: `Pedir a ${x.nome}`, sobre: 'Laço +4', acao: op({ acao: 'passar', pessoa: x.id }) }))} /></details>}
        <p className="nota">O que acontecer na sua vida é riscado sozinho.</p>
      </>}
    </div>
  );
}
