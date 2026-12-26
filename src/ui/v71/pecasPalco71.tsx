/** VIDA 71 · as peças comuns do humor, do restaurante e do circo (só desenho). */
import type { Parte67 } from '../v67/Partes67';
import { useEffect, useRef, type ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import type { Ops71 } from '../../motor/v71/ops71';
import type { Gente70 } from '../../motor/v70/dados/molde70';
import { rosto70 } from '../../motor/v70/dados/molde70';
import { paisDaVida } from '../../motor/mundo/vida';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao } from '../comum';
import './palco71.css';

export type P71 = { vida: Vida; agir: (a: Acao) => boolean };
export const acao71 = (op: Ops71): Acao => ({ tipo: 'personalizar', op } as Acao);
export const cap71 = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
export const PELE71 = ['#f0c9a4', '#c98f62', '#8a5a3b', '#e2b083', '#6d432b', '#d9a679'];
export const CABELO71 = ['#2a1d18', '#5a3825', '#151313', '#8c5a2b', '#9a9a9a', '#3c2a4a'];
export const ROUPA71 = ['#c4574a', '#3f7f8c', '#d39a35', '#6b7f3f', '#7c5a94', '#a86a45'];

export const Bloco71 = ({ t, children, nivel = 'h3' }: { t: string; children: ReactNode; nivel?: 'h3' | 'h4' }) => { const H = nivel; return <section className="bl71"><H>{t}</H>{children}</section>; };
export const RostoG71 = ({ vida, g, chave, t, desde }: { vida: Vida; g: Gente70; chave: string; t: number; desde?: number }) => (
  <Retrato especie={undefined} visual={rosto70(`${vida.id}-${chave}`, g.genero, paisDaVida(vida))} genero={g.genero} idade={g.idade + (desde === undefined ? 0 : Math.floor((vida.t - desde) / 12))} semente={`${vida.id}-${chave}`} tamanho={t} rotulo={g.nome} />
);
/** Opções lado a lado, com o efeito dentro do botão. */
export const Opcoes71 = ({ vida, agir, itens }: P71 & { itens: { id: string; r: string; ef?: string; op: Ops71 }[] }) => (
  <div className="opcoes68">{itens.map(x => <BotaoAcao key={x.id} vida={vida} agir={agir} acao={acao71(x.op)}><b>{x.r}</b>{x.ef && <small>{x.ef}</small>}</BotaoAcao>)}</div>
);
/** Fase nova começa à vista: rola até o alto do bloco quando a chave muda. */
/** O que o Trabalho acrescenta às partes do ofício. */
export type Extra71 = 'emprego' | 'dia';
/** As partes a mais dos ofícios de oficina, estrada e obra. */
export type Oficio71 = Extra71 | 'estrada' | 'negocio' | 'contas' | 'sindicato';
export type Extras71 = Parte67<Extra71>[];
export function useTopo71<T extends HTMLElement>(chave: string) {
  const ref = useRef<T>(null), antes = useRef(chave);
  useEffect(() => { if (antes.current !== chave) { antes.current = chave; const y = ref.current?.getBoundingClientRect().top; if (y !== undefined && (y < 0 || y > innerHeight * 0.6)) ref.current?.scrollIntoView?.({ block: 'start' }); } }, [chave]);
  return ref;
}
