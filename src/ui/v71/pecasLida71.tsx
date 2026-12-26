/** VIDA 71 · o que as três telas da lida têm em comum: a situação de um passo, as notícias do ano e o caderno. */
import type { ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import type { EfLida71, OpLida71, SitLida71 } from '../../motor/v71/lidaBase71';
import { BotaoAcao } from '../comum';
import { Bloco71 } from './pecas71';

type Agir = (a: Acao) => boolean;
export const Botoes71 = ({ vida, agir, ops, diz, fala, acao }: { vida: Vida; agir: Agir; ops: readonly OpLida71[]; diz: (e: EfLida71) => string; fala: (t: string) => string; acao: (k: number) => Acao }) => (
  <div className="opcoes68">{ops.map((o, k) => <BotaoAcao key={k} vida={vida} agir={agir} acao={acao(k)}><b>{fala(o[0])}</b><small>{diz(o[1])}</small></BotaoAcao>)}</div>
);
export const Situacao71 = ({ vida, agir, d, fim, diz, fala, acao }: { vida: Vida; agir: Agir; d: SitLida71; fim?: string; diz: (e: EfLida71) => string; fala: (t: string) => string; acao: (k: number) => Acao }) => (
  <Bloco71 titulo={fala(d.t)}><p>{fala(d.s)}</p><div aria-live="polite">{fim && <p className="fim71">{fim}</p>}</div>
    {!fim && <Botoes71 vida={vida} agir={agir} ops={d.ops} diz={diz} fala={fala} acao={acao} />}</Bloco71>
);
export const Noticias71 = ({ l }: { l: string[] }) => (l.length ? <Bloco71 titulo="Notícias do ano"><ul className="conclui70">{l.map((x, k) => <li key={k}>{x}</li>)}</ul></Bloco71> : null);
export const Caderno71 = ({ nome, hist, aberto }: { nome: string; hist: { t: number; texto: string }[]; aberto?: boolean }): ReactNode => (hist.length ? <details className="detalhes" open={aberto}><summary>{nome}</summary><ul className="conclui70">{hist.map((h, k) => <li key={k}><b>{anoDe(h.t)}.</b> {h.texto}</li>)}</ul></details> : null);
