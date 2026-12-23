/**
 * VIDA 67 · DE UMA PARTE PARA A OUTRA: no fim de cada parte, a anterior e a próxima pelo nome. Quem terminou de ler não
 * precisa subir até as abas; ao trocar, a página volta para o alto da parte nova.
 */
import type { MouseEvent } from 'react';

export function Seguir67<T extends string>({ itens, atual, aoMudar }: { itens: readonly { id: T; rotulo: string }[]; atual: T; aoMudar: (id: T) => void }) {
  const k = itens.findIndex(x => x.id === atual);
  if (k < 0 || itens.length < 2) return null;
  const antes = itens[k - 1], depois = itens[k + 1];
  const ir = (id: T) => (e: MouseEvent<HTMLElement>) => {
    let abas: Element | null = e.currentTarget.parentElement;
    while (abas && !abas.classList.contains('abas67')) abas = abas.previousElementSibling;
    aoMudar(id);
    requestAnimationFrame(() => {
      abas?.scrollIntoView?.({ block: 'start' });
      abas?.querySelector<HTMLElement>('.abas67__item--ativo')?.focus({ preventScroll: true });
    });
  };
  return (
    <div className="seguir67" role="group" aria-label="Outras partes">
      {antes && <button type="button" className="seguir67__ir" aria-label={`Parte anterior: ${antes.rotulo}`} onClick={ir(antes.id)}><small aria-hidden="true">← Anterior</small><span>{antes.rotulo}</span></button>}
      {depois && <button type="button" className="seguir67__ir seguir67__ir--depois" aria-label={`Próxima parte: ${depois.rotulo}`} onClick={ir(depois.id)}><small aria-hidden="true">Próxima →</small><span>{depois.rotulo}</span></button>}
    </div>
  );
}
