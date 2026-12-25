/** VIDA 70 · as peças que a casa dividida, a festa, quem trabalha em casa e a grande viagem têm em comum (só desenho). */
import type { ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { idadePessoa } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import type { Ops70 } from '../../motor/v70/ops70';
import { Retrato } from '../avatar/Retrato';
import './lar70.css';

export const acao70 = (op: Ops70): Acao => ({ tipo: 'personalizar', op } as Acao);
export const Rosto70 = ({ vida, p, t }: { vida: Vida; p: Pessoa; t: number }) => <Retrato visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} especie={p.especie} tamanho={t} rotulo={p.nome} />;

export const Medida70 = ({ valor, rotulo }: { valor: number; rotulo: string }) => (
  <span className="medida70"><meter min={0} max={100} value={valor} aria-label={rotulo} /></span>
);

/** Uma pessoa numa linha: o rosto (abre a ficha, se houver), o nome, o que dizer dela e o que dá para fazer. */
export function Linha70({ vida, p, titulo, sub, abrir, medida, children }: { vida: Vida; p: Pessoa; titulo?: string; sub?: ReactNode; abrir?: (id: string) => void; medida?: { valor: number; rotulo: string }; children?: ReactNode }) {
  const dentro = <><Rosto70 vida={vida} p={p} t={44} /><span className="linha70__t"><b>{titulo ?? p.nome}</b>{sub && <small>{sub}</small>}{medida && <Medida70 {...medida} />}</span></>;
  const temFicha = abrir && vida.vinculos[p.id];
  return <li className="linha70">{temFicha ? <button type="button" className="linha70__a" onClick={() => abrir(p.id)}>{dentro}</button> : <div className="linha70__a">{dentro}</div>}{children && <div className="linha70__acoes">{children}</div>}</li>;
}

export function Passos70({ passos, atual }: { passos: string[]; atual: number }) {
  return <ol className="passos70">{passos.map((x, k) => <li key={x} aria-current={k === atual ? 'step' : undefined} className={k < atual ? 'passos70--feito' : undefined}>{x}</li>)}</ol>;
}

export function Diario70({ itens, titulo = 'O que aconteceu' }: { itens: { t: number; texto: string }[]; titulo?: string }) {
  if (!itens.length) return null;
  return <section className="diario70"><h3>{titulo}</h3><ul>{itens.slice(0, 6).map((d, k) => <li key={k}><span>{anoDe(d.t)}</span> {d.texto}</li>)}</ul></section>;
}

/** Os números do mês, lado a lado. */
export const Placar70 = ({ itens }: { itens: { rotulo: string; valor: string; tom?: 'bom' | 'ruim' }[] }) => (
  <dl className="placar70">{itens.map(x => <div key={x.rotulo} className={x.tom ? `placar70--${x.tom}` : undefined}><dt>{x.rotulo}</dt><dd>{x.valor}</dd></div>)}</dl>
);
