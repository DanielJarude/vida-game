/**
 * VIDA 67 · "Nesta tela": numa tela longa, os títulos dela numa fileira; um toque desce até o assunto. Lido dos títulos que
 * estão na tela (cada carreira tem os painéis dela), aparece só quando a tela passa de duas janelas e meia.
 */
import { useEffect, useRef, useState } from 'react';

const TITULOS = 'h2, h3.dia-a-dia__titulo';
export function Indice67({ chave }: { chave: string }) {
  const aqui = useRef<HTMLElement>(null);
  const [itens, setItens] = useState<{ el: HTMLElement; nome: string }[]>([]);
  useEffect(() => {
    const casa = aqui.current?.parentElement;
    if (!casa || typeof MutationObserver === 'undefined') return undefined;
    let espera: ReturnType<typeof setTimeout> | undefined;
    const ler = () => {
      const longa = casa.getBoundingClientRect().height > window.innerHeight * 2.5;
      const vistos = new Set<string>();
      const novos = !longa ? [] : [...casa.querySelectorAll<HTMLElement>(TITULOS)].filter(h => h.offsetParent !== null && !h.closest('.sr-only, [role="dialog"], details:not([open])'))
        .map(el => ({ el, nome: (el.textContent ?? '').replace(/\s+/g, ' ').trim() })).filter(x => x.nome && x.nome.length <= 44 && !vistos.has(x.nome) && !!vistos.add(x.nome));
      setItens(a => (a.length === novos.length && a.every((x, k) => x.el === novos[k].el && x.nome === novos[k].nome) ? a : novos));
    };
    const agendar = () => { clearTimeout(espera); espera = setTimeout(ler, 120); };
    agendar();
    const o = new MutationObserver(ms => { if (ms.some(m => !aqui.current?.contains(m.target))) agendar(); });
    o.observe(casa, { childList: true, subtree: true });
    window.addEventListener('resize', agendar);
    return () => { clearTimeout(espera); o.disconnect(); window.removeEventListener('resize', agendar); };
  }, [chave]);
  const ir = (el: HTMLElement) => {
    const suave = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ block: 'start', behavior: suave ? 'smooth' : 'auto' });
  };
  return (
    <nav ref={aqui} className="indice67" aria-label="Nesta tela" hidden={itens.length < 3}>
      <span className="indice67__rotulo" aria-hidden="true">Nesta tela</span>
      <ul className="indice67__lista">{itens.map(x => <li key={x.nome}><button type="button" className="indice67__item" onClick={() => ir(x.el)}>{x.nome}</button></li>)}</ul>
    </nav>
  );
}
