/** VIDA 71 · o que a restauração e o parque têm em comum: o resultado no lugar do botão, as opções e o foco de quem usa teclado. */
import { useContext, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { ResultadoNoLugar68, useNoAr68 } from '../v68/contexto68';

/** `agir` que guarda a resposta do motor na própria tela, em vez da folha por cima. */
export function useNoLugar71(agir: (a: Acao) => boolean): { agirAqui: (a: Acao) => boolean; texto?: string } {
  const lugar = useContext(ResultadoNoLugar68), noAr = useNoAr68(lugar), [n, setN] = useState(0), [texto, setTexto] = useState<string>();
  useEffect(() => { if (!n) return; setTexto(lugar?.saida?.texto); noAr.current = false; lugar?.soltar(); /* só quando uma ação aconteceu */ }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
  // O mesmo texto não aparece duas vezes: enquanto ele está aqui, o aviso que flutua fica escondido.
  useEffect(() => { if (!n) return; const b = document.body.classList; b.add('sem-aviso71'); const t = setTimeout(() => b.remove('sem-aviso71'), 7500); return () => { clearTimeout(t); b.remove('sem-aviso71'); }; }, [n]);
  return { texto, agirAqui: a => { lugar?.capturar(); const deu = agir(a); if (!deu) lugar?.soltar(); else { noAr.current = true; setN(x => x + 1); } return deu; } };
}
export interface Op71 { id: string; r: string; ef?: ReactNode; acao: Acao; antes?: ReactNode }
export const Opcoes71 = ({ vida, agir, ops }: { vida: Vida; agir: (a: Acao) => boolean; ops: Op71[] }) => (
  <div className="opcoes68">{ops.map(o => <BotaoAcao key={o.id} vida={vida} agir={agir} acao={o.acao}><b>{o.r}</b>{o.ef && <small>{o.ef}</small>}</BotaoAcao>)}</div>
);
export const Bloco71 = ({ titulo, lado, children }: { titulo?: ReactNode; lado?: ReactNode; children: ReactNode }) => (
  <section className="bloco71">{titulo && <h3 tabIndex={-1}><span>{titulo}</span>{lado && <small>{lado}</small>}</h3>}{children}</section>
);
export const Fichas71 = <T extends string>({ rotulo, valor, itens, aoMudar }: { rotulo: string; valor: T; itens: [T, string][]; aoMudar: (x: T) => void }) => (
  <div className="escolha" role="radiogroup" aria-label={rotulo}>{itens.map(([k, n]) => <button key={k} type="button" role="radio" aria-checked={valor === k} className={`escolha__item${valor === k ? ' escolha__item--ativo' : ''}`} onClick={() => aoMudar(k)}>{n}</button>)}</div>
);
/** Pelo teclado: o botão apertado saiu da tela, e o foco segue para o próximo passo, sem voltar ao topo da página. */
export function useFoco71() {
  const topo = useRef<HTMLDivElement>(null), ult = useRef<{ bl: Element | null; tit: string; pos: number } | null>(null);
  const tit = (e: Element | null) => e?.querySelector('h3')?.textContent ?? '';
  const lista = (e: Element | null | undefined) => (e ? [...e.querySelectorAll<HTMLElement>('button:not(:disabled)')].filter(b => !b.closest('[data-mapa]')) : []);
  useEffect(() => {
    const u = ult.current; if (!u) return; ult.current = null;
    const a = document.activeElement as HTMLButtonElement | null;
    if (a && a !== document.body && a.isConnected && !a.disabled) return;
    const perto = u.bl?.isConnected && tit(u.bl) === u.tit ? lista(u.bl) : [];
    const alvo = perto[Math.min(u.pos, perto.length - 1)] ?? lista(topo.current?.querySelector('.bloco71'))[0] ?? lista(topo.current)[0];
    alvo?.focus({ preventScroll: true }); alvo?.scrollIntoView?.({ block: 'nearest' });
  });
  return { ref: topo, onClickCapture: (e: MouseEvent) => { if (e.detail !== 0) return; const bl = (e.target as Element).closest('.bloco71'), b = (e.target as Element).closest('button'); ult.current = { bl, tit: tit(bl), pos: Math.max(0, lista(bl).indexOf(b as HTMLElement)) }; } };
}
