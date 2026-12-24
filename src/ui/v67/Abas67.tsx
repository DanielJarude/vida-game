/**
 * VIDA 67 · AS ABAS DO JOGO: um componente só, três níveis que não se confundem (Manual Mestre §9).
 *   1 · as seções de uma área (Início, Casa, Dinheiro…): texto com ícone; a aberta, sublinhada na cor da área.
 *   2 · as partes de uma seção (Resumo, Imóveis, Garagem…): texto sublinhado, um pouco menor, sem ícone.
 *   3 · uma escolha dentro da parte (a região da viagem, a categoria): fichas pequenas, sem ícone.
 * Quem está dentro de uma parte desce de nível sozinho (`Dentro67`): dois níveis nunca saem com a mesma cara.
 */
import { createContext, useContext, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icone67, nomeDoIcone67 } from './icones67';
import { InicioDaArea68 } from '../v68/contexto68';
import './abas67.css';

export interface ItemDeAba67<T extends string> { id: T; rotulo: string; oque?: string; conta?: number; icone?: ReactNode; grupo?: string; selo?: string }

interface Props<T extends string> {
  rotulo: string; itens: ItemDeAba67<T>[]; atual: T | null; aoMudar: (id: T) => void;
  nivel?: 1 | 2 | 3;
  /** O id da aba e do painel (a aba aberta aponta para o painel dela). */
  idAba?: (id: T) => string; idPainel?: (id: T) => string;
  /** 'paginas': as divisões de Carreira são páginas (botões com `aria-current`), não abas de um painel. */
  papel?: 'abas' | 'paginas';
  classe?: string;
}

/** Dentro de uma parte já aberta: as abas de nível 2 que aparecerem aqui são de nível 3. */
const DentroContexto = createContext(false);
export const Dentro67 = ({ children }: { children: ReactNode }) => <DentroContexto.Provider value>{children}</DentroContexto.Provider>;
export const useDentro67 = () => useContext(DentroContexto);

/** Teclado (o padrão de `tablist`): setas, Home e End passam de aba e levam o foco junto. */
export function navegarAbas(e: KeyboardEvent<HTMLElement>) {
  const abas = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]:not([disabled])')];
  const k = abas.indexOf(document.activeElement as HTMLElement);
  if (k < 0) return;
  const destino = e.key === 'ArrowRight' ? (k + 1) % abas.length : e.key === 'ArrowLeft' ? (k - 1 + abas.length) % abas.length : e.key === 'Home' ? 0 : e.key === 'End' ? abas.length - 1 : -1;
  if (destino < 0) return;
  e.preventDefault();
  abas[destino].focus();
  abas[destino].click();
}

const noFim = (el: HTMLElement) => el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
function centrar(el: HTMLElement) {
  const a = el.querySelector<HTMLElement>('.abas67__item--ativo');
  if (a) el.scrollLeft = Math.max(0, a.offsetLeft - (el.clientWidth - a.offsetWidth) / 2);
}

/** VIDA 68: a primeira aba de toda área é o Início dela (quem dá a volta é o Jogo). */
export const INICIO68 = 'inicio68';

export function Abas67<T extends string>({ rotulo, itens: pedidos, atual, aoMudar: mudar, nivel: pedido = 2, idAba, idPainel, papel = 'abas', classe }: Props<T>) {
  const dentro = useContext(DentroContexto);
  const nivel = pedido === 2 && dentro ? 3 : pedido;
  const irInicio = useContext(InicioDaArea68);
  const comInicio = nivel === 1 && !dentro && !!irInicio && !pedidos.some(x => (x.id as string) === INICIO68);
  const itens = comInicio ? [{ id: INICIO68 as T, rotulo: 'Início', oque: 'A página inicial da área' }, ...pedidos] : pedidos;
  const aoMudar = (id: T) => (comInicio && (id as string) === INICIO68 ? irInicio!() : mudar(id));
  const icones = nivel === 3 ? [] : itens.map(x => ((x.id as string) === INICIO68 ? 'lista' as const : nomeDoIcone67(x.rotulo)));
  const comIcone = nivel !== 3 && icones.every(Boolean);
  const lista = useRef<HTMLUListElement>(null);
  const [passa, setPassa] = useState(false);
  const [todas, setTodas] = useState(false);
  const [fim, setFim] = useState(false);
  const chave = itens.map(x => x.rotulo).join('|');
  useEffect(() => {
    const el = lista.current;
    if (!el) return undefined;
    const medir = () => { if (!el.classList.contains('abas67__lista--todas')) { setPassa(el.scrollWidth > el.clientWidth + 2); centrar(el); setFim(noFim(el)); } };
    medir();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const o = new ResizeObserver(medir);
    o.observe(el);
    // A letra pode chegar depois da medida: cada aba que muda de largura mede (e centra) de novo.
    for (const li of el.children) o.observe(li);
    return () => o.disconnect();
  }, [chave]);
  // A aba aberta fica à vista (só de lado: a página não se mexe).
  useEffect(() => {
    const el = lista.current, a = el?.querySelector<HTMLElement>('.abas67__item--ativo');
    if (el && a && !todas) { centrar(el); setFim(noFim(el)); }
  }, [atual, passa, todas, chave]);
  const temAtual = itens.some(x => x.id === atual);
  const abas = papel === 'abas';
  return (
    <nav className={`abas67 abas67--n${nivel}${passa ? ' abas67--passa' : ''}${fim ? ' abas67--fim' : ''}${classe ? ` ${classe}` : ''}`} aria-label={rotulo}>
      <ul ref={lista} onScroll={e => setFim(noFim(e.currentTarget))} role={abas ? 'tablist' : undefined} aria-label={abas ? rotulo : undefined} className={`abas67__lista${todas ? ' abas67__lista--todas' : ''}`} onKeyDown={abas ? navegarAbas : undefined}>
        {itens.map((x, k) => {
          const on = atual === x.id;
          return (
            <li key={x.id} role={abas ? 'presentation' : undefined} className={x.grupo && x.grupo !== itens[k - 1]?.grupo ? 'abas67__comeco' : undefined}>
              {x.grupo && x.grupo !== itens[k - 1]?.grupo && <span className="abas67__grupo" aria-hidden="true">{x.grupo}</span>}
              <button type="button" id={idAba?.(x.id)} title={x.oque} className={`abas67__item${on ? ' abas67__item--ativo' : ''}`} onClick={() => { setTodas(false); aoMudar(x.id); }}
                {...(abas ? { role: 'tab', 'aria-selected': on, 'aria-controls': on ? idPainel?.(x.id) : undefined, tabIndex: on || (!temAtual && k === 0) ? 0 : -1 } : { 'aria-current': on ? 'page' as const : undefined })}>
                {comIcone ? <Icone67 nome={icones[k]!} tamanho={18} /> : x.icone}{x.selo && <span className="abas67__selo" aria-hidden="true">{x.selo}</span>}<span className="abas67__nome">{x.rotulo}</span>{x.conta !== undefined && x.conta > 0 ? <span className="abas67__conta">{x.conta}</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
      {(passa || todas) && <button type="button" className="abas67__todas" aria-expanded={todas} aria-label={`${todas ? 'Recolher' : 'Mostrar todas'}: ${rotulo}`} onClick={() => setTodas(t => !t)}>{todas ? 'Menos' : 'Todas'}</button>}
    </nav>
  );
}
