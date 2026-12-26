/** VIDA 71 · as peças de quem ensina e de quem vive da cozinha: as pessoas de agora, o rumo e quem já passou (só desenho). */
import type { ReactNode } from 'react';
import { anoDe } from '../../motor/tempo';
import { dizFio71, fioD71, telaFios71, type Cfg71, type Fio71, type Lida71 } from '../../motor/v71/fio71';
import type { Ops71 } from '../../motor/v71/ops71';
import { BotaoAcao } from '../comum';
import { Decisoes68 } from '../v68/Decisoes68';
import { Medida70 } from '../v70/pecasLar70';
import '../v70/casos70.css';
import { acao71, Bloco71, cap71, RostoG71, type P71 } from './pecasPalco71';
import './fios71.css';

type L = P71 & { h: Lida71; cfg: Cfg71 };
const quando = (v: P71['vida'], x: Fio71) => { const m = x.tp - v.t; return m <= 0 ? '' : m === 1 ? 'Volta no mês que vem.' : m < 12 ? `Volta em ${m} meses.` : `Volta em ${anoDe(x.tp)}.`; };

/** Quem está com você agora: primeiro o que espera resposta, depois cada um com o que quer e como anda. */
export function Gente71({ vida, agir, h, cfg, op, titulo, extra }: L & { op: (i: number, k: number) => Ops71; titulo: string; extra?: (x: Fio71, i: number) => ReactNode }) {
  const l = telaFios71(vida, h, cfg);
  return <>
    <Decisoes68 vida={vida} agir={agir} itens={l.filter(y => y.texto).map(y => ({
      id: `${y.id}-${y.x.k}`, titulo: y.d.t, sobre: `${y.nome}, ${y.anos} ${y.anos === 1 ? 'ano' : 'anos'}`,
      corpo: <p>{y.texto}</p>, opcoes: y.ops.map(o => ({ id: `${o.op}`, rotulo: o.r, efeito: o.ef, acao: acao71(op(y.i, o.op)) }))
    }))} />
    <Bloco71 t={titulo}>
      {l.length ? <ul className="fiogente71">{l.map(y => <li key={y.id}>
        <RostoG71 vida={vida} g={y.x.g} chave={`fio-${y.id}`} t={56} desde={y.x.t0} />
        <div><b>{y.nome}, {y.anos}</b><small>{y.d.de}. {quando(vida, y.x)}</small>
          <div className="duasm71">{([[y.x.p, cfg.meta], [y.x.q, cfg.vontade]] as const).map(([n, r]) => <small key={r}>{cap71(r)}<Medida70 valor={n} rotulo={cap71(r)} /></small>)}</div></div>
        {extra?.(y.x, y.i)}
      </li>)}</ul> : <p>Ninguém por enquanto. No ano que vem, alguém bate na porta.</p>}
    </Bloco71>
    {h.novas.length > 0 && <Bloco71 t="No ano que passou"><ul className="falas71">{h.novas.map(x => <li key={x}>{x}</li>)}</ul></Bloco71>}
  </>;
}
const DEU71 = ['chegou lá', 'ficou no meio do caminho', 'não chegou', 'foi embora antes'] as const;
/** O rumo e quem já passou; três anos depois, vem uma notícia de quem chegou lá. */
export function Rumo71({ vida, agir, h, cfg, op, porta, children }: L & { op: (id: string) => Ops71; porta?: ReactNode; children?: ReactNode }) {
  return <>
    <Bloco71 t={h.rumo ? 'Para onde vai o seu trabalho' : 'Escolha um rumo'}>
      {!h.rumo && <p>O rumo muda quem procura você.</p>}
      <div className="caderno71">{cfg.rumos.map(r => <div key={r.id} aria-current={h.rumo === r.id || undefined}><b>{r.t}</b><small>{r.x}</small>{h.rumo === r.id ? <small><b>O seu rumo desde {anoDe(h.tRumo!)}</b></small> : <BotaoAcao vida={vida} agir={agir} acao={acao71(op(r.id))} variante="discreto">{h.rumo ? 'Mudar para este' : 'Ir por aqui'}</BotaoAcao>}</div>)}</div>
      {h.rumo && <p className="nota71f">Mudar de rumo afasta uma parte de quem já procura você.</p>}
    </Bloco71>
    {porta}{children}
    {h.antes.length > 0 && <Bloco71 t="Quem já passou por você"><ul className="falas71">{h.antes.slice(0, 8).map(x => { const d = fioD71(cfg, x.id); return d && <li key={`${x.id}${x.t}`}><b>{x.g.nome}</b>, {anoDe(x.t)}: {d.t.charAt(0) === '"' ? d.t : d.t.toLowerCase()}, {DEU71[x.n]}.{x.n === 0 && vida.t - x.t >= 36 && <> {dizFio71(vida, x, d.depois)}</>}</li>; })}</ul></Bloco71>}
  </>;
}
