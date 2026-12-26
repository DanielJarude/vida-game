/** VIDA 71 · a tela do trabalho que dura: a decisão de agora, a mesa do ofício, o caminho escolhido e o que já se fechou. */
import { useState } from 'react';
import { anoDe } from '../../motor/tempo';
import { cap70 } from '../../motor/v70/efeitos70';
import {
  agora71, fimDoLivro71, mesa71, mesaAberta71, nivelTrab71, ofertas71, pacote71, podeRumo71, rotulo71, texto71, valeMesa71,
  type Escritorio71 as Estado, type OpEscritorio71
} from '../../motor/v71/escritorio71';
import type { Pacote71 } from '../../motor/v71/dados/escritorio71/tipos';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { Passos70, Rosto70 } from '../v70/pecasLar70';
import { acao71, Bloco71, RostoG71, type Extras71, type P71 } from './pecasPalco71';
import './escritorio71.css';

type SemO<T> = T extends OpEscritorio71 ? Omit<T, 'o'> : never;
const A = (x: SemO<OpEscritorio71>) => acao71({ o: 'escritorio71', ...x } as OpEscritorio71);

export function Escritorio71({ vida, agir, extras = [] }: P71 & { extras?: Extras71 }) {
  const x = agora71(vida); if (!x) return null;
  const { s, p } = x, espera = (x.passo ? 1 : 0) + (mesaAberta71(vida) ? 1 : 0);
  return <div className="palco71"><Partes67 chave="trabalho" rotulo="Partes do trabalho" padrao="agora71" nivel={3} partes={[
    { id: 'agora71' as const, rotulo: p.rotulo, oque: p.oque, conta: espera, ver: () => <Agora vida={vida} agir={agir} /> },
    { id: 'livro71' as const, rotulo: 'O que já fiz', oque: 'O caminho e os trabalhos fechados', ver: () => <Livro vida={vida} agir={agir} s={s} p={p} /> },
    ...extras
  ]} /></div>;
}

function Agora({ vida, agir }: P71) {
  const { s, p, t, a, passo } = agora71(vida)!, l = ofertas71(vida), x = t?.x ? vida.pessoas[t.x] : undefined, nx = x?.nome;
  const n = t && a ? nivelTrab71(p, a, t) : undefined;
  return <>
    {t && a && n && <section className="obra71" aria-label={texto71(vida, s, t, a.nome)}>
      <div className="obra71__cab">{x ? <Rosto70 vida={vida} p={x} t={56} /> : <RostoG71 vida={vida} g={t.g.a} chave={`esc-${t.g.a.nome}-${t.g.a.sobrenome}`} t={56} />}
        <div><h3>{texto71(vida, s, t, a.nome)}</h3><small>{x ? x.nome : `${t.g.a.nome} ${t.g.a.sobrenome}`} · {anoDe(t.t) === anoDe(vida.t) ? 'desde este ano' : `desde ${anoDe(t.t)}`}</small></div></div>
      <Passos70 passos={a.passos.map((_, k) => `Decisão ${k + 1}`)} atual={t.k} />
      <p className="nivel71" role="img" aria-label={`${p.anda.nome}: ${n.diz}`}><span aria-hidden="true">{[0, 1, 2, 3].map(k => <i key={k} className={k <= n.n ? 'on' : ''} />)}</span><b aria-hidden="true">{p.anda.nome}: {n.diz}</b></p>
    </section>}
    {passo && t && a && <Decisoes68 vida={vida} agir={agir} titulo={null} itens={[{ id: `esc-${s.ch}-${s.n}-${t.k}`, titulo: texto71(vida, s, t, passo.t), sobre: `Decisão ${t.k + 1} de ${a.passos.length}`, corpo: <p>{texto71(vida, s, t, passo.x)}</p>,
      opcoes: passo.ops.map((o, k) => ({ id: String(k), rotulo: texto71(vida, s, t, o[0]), efeito: rotulo71(vida, p, o, nx), acao: A({ acao: 'passo', op: k }) })) }]} />}
    {s.ult && !passo && <Bloco71 t={t ? 'O que houve' : 'Como terminou'}><p>{s.ult}</p>{t && <p className="nota">A próxima decisão chega em alguns meses.</p>}</Bloco71>}
    {!t && (l.length ? <section><h3>{l.length > 1 ? 'Dois trabalhos chegaram' : 'Chegou um trabalho'}</h3>{l.length > 1 && <p className="nota">Você cuida de um por vez. O outro fica com outra pessoa.</p>}
      <div className="ofertas71">{l.map(o => <article key={o.a.id} className="bl71"><h3>{texto71(vida, s, o.c, o.a.nome)}</h3><p>{texto71(vida, s, o.c, o.a.abre)}</p><small>{o.a.passos.length} decisões</small><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'pegar', id: o.a.id })} variante="principal">{p.pega}</BotaoAcao></article>)}</div></section>
      : !s.ult && <p className="nota">Nada novo na mesa por enquanto.</p>)}
    {mesaAberta71(vida) && <Mesa key={`${s.ch}-${s.ron?.n ?? -1}-${s.ron?.t ?? 0}`} vida={vida} agir={agir} s={s} />}
  </>;
}

function Mesa({ vida, agir, s }: P71 & { s: Estado }) {
  const m = mesa71(vida, s)!, [resp, setResp] = useState<(number | undefined)[]>(m.cartas.map(() => undefined));
  const gasto = resp.reduce<number>((n, o, k) => n + (o === undefined ? 0 : m.cartas[k].ops[o].custo), 0), falta = resp.some(r => r === undefined);
  const erro = falta ? undefined : valeMesa71(m, resp as number[]);
  const poe = (k: number, o: number) => setResp(r => r.map((x, j) => (j === k ? (x === o ? undefined : o) : m.unico && x === o ? undefined : x)));
  return <section className="mesa71" aria-label={m.t}><h3>{m.t}</h3><p>{m.x}</p>
    {m.mesa && <ul className="mesa71__tem">{m.mesa.map(x => <li key={x}>{x}</li>)}</ul>}
    {m.cartas.map((c, k) => <fieldset key={k} className="carta71"><legend>{c.t}</legend><p>{c.x}</p>
      <div className="fichas71">{c.ops.map((o, j) => <button type="button" key={j} aria-pressed={resp[k] === j} onClick={() => poe(k, j)}>{o.r}{!m.unico && m.lim !== undefined && o.custo > 0 && !m.cartas.every(y => y.ops.every(z => z.custo <= 1)) ? ` (${o.custo})` : ''}</button>)}</div></fieldset>)}
    {m.lim !== undefined && <p className="nivel71" aria-live="polite"><b>{gasto} de {m.lim} {m.un?.[1]}</b></p>}
    {falta ? <p className="nota">Escolha uma resposta para cada linha.</p> : erro ? <p className="aviso70" role="status">{erro}</p> : <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'mesa', resp: resp as number[] })} variante="principal">{m.botao}</BotaoAcao>}
  </section>;
}

function Livro({ vida, agir, s, p }: P71 & { s: Estado; p: Pacote71 }) {
  const rumo = p.rumos.find(r => r.id === s.rumo), pode = podeRumo71(vida), l = [...s.livro].reverse(), voltam = s.gente.filter(g => !g.voltou);
  return <>
    {p.rumos.length > 0 && <Bloco71 t="O seu caminho">
      <p>{rumo ? <><b>{rumo.nome}.</b> {rumo.sobre}</> : pode ? 'Escolher um caminho muda os trabalhos que chegam.' : 'Você ainda faz de tudo. O caminho se escolhe mais tarde.'}</p>
      {pode && <ListaDeAcoes68 vida={vida} agir={agir} itens={p.rumos.filter(r => r.id !== s.rumo).map(r => ({ id: r.id, rotulo: r.nome, sobre: r.sobre, acao: A({ acao: 'rumo', id: r.id }) }))} />}
    </Bloco71>}
    {voltam.length > 0 && <Bloco71 t="Quem lembra de você"><ul className="gente71">{voltam.map(g => <li key={`${g.g.nome}${g.t}`}><RostoG71 vida={vida} g={g.g} chave={`esc-${g.g.nome}-${g.g.sobrenome}`} t={44} desde={g.t} /><span><b>{g.g.nome} {g.g.sobrenome}</b><small>{cap70(pacote71(s.pk)?.arcos.find(a => a.id === g.id)?.curto ?? '')}, {anoDe(g.t)}. {g.ok ? 'Fala bem de você.' : 'Ficou com uma queixa.'}</small></span></li>)}</ul></Bloco71>}
    {l.length > 0 ? <Bloco71 t="Trabalhos fechados"><ul className="notas71">{l.slice(0, 6).map(y => { const f = fimDoLivro71(vida, s, y); return f && <li key={`${y.id}${y.t}`}><b>{f.nome}, {anoDe(y.t)}.</b> {f.texto}{y.p ? <small>{y.p > 0 ? 'Entraram' : 'Saíram'} {dinheiroCheio(Math.abs(y.p))}</small> : null}</li>; })}</ul></Bloco71> : <p className="nota">O primeiro trabalho fechado aparece aqui.</p>}
  </>;
}
