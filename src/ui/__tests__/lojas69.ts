/** VIDA 69 · os passos de quem compra, para os testes: a seção, o filtro, o produto e a volta. */
import { fireEvent, within } from '@testing-library/react';

export const cartoes69 = (c: HTMLElement) => [...c.querySelectorAll<HTMLElement>('.cartao69')];
export const cartao69 = (c: HTMLElement, id: string) => c.querySelector<HTMLElement>(`.cartao69[data-produto="${id}"]`);
export const naoAbriu = (c: HTMLElement) => !!c.querySelector('[data-vista69="secoes"]');
/** Abre uma seção pelo nome; sem nome, "Ver tudo". Já na lista, não faz nada. */
export function abrirSecao69(c: HTMLElement, nome?: string): void {
  if (c.querySelector('[data-vista69="produto"]') || (nome && !naoAbriu(c))) fireEvent.click(c.querySelector('.topo69__volta')!);
  if (!naoAbriu(c)) return;
  const b = nome ? [...c.querySelectorAll('.secoes69 button')].find(x => x.querySelector('b')?.textContent === nome) : c.querySelector('.loja69__tudo');
  if (!b) throw new Error(`seção: ${nome ?? 'tudo'}`);
  fireEvent.click(b);
}
export function abrirFiltro69(c: HTMLElement): void { const b = within(c).getByRole('button', { name: /^Filtrar/ }); if (b.getAttribute('aria-expanded') !== 'true') fireEvent.click(b); }
export function filtrar69(c: HTMLElement, rotulo: string, valor: string): void { abrirFiltro69(c); fireEvent.change(within(c).getByLabelText(rotulo, { selector: 'select' }), { target: { value: valor } }); }
export const valorDoFiltro69 = (c: HTMLElement, rotulo: string) => { abrirFiltro69(c); return (within(c).getByLabelText(rotulo, { selector: 'select' }) as HTMLSelectElement).value; };
export function verTodos69(c: HTMLElement): void { for (;;) { const b = [...c.querySelectorAll('.loja69__lista > .loja69__tudo')][0]; if (!b) return; fireEvent.click(b); } }
export function abrirProduto69(c: HTMLElement, id: string): HTMLElement {
  fireEvent.click(cartao69(c, id)!.querySelector('.cartao69__abre')!);
  return c.querySelector<HTMLElement>('.produto69')!;
}
export const voltar69 = (c: HTMLElement) => fireEvent.click(c.querySelector('.topo69__volta')!);

/** VIDA 73: no segmento, as lojas ficam na aba "Por loja" (ao lado de "Todos os produtos"). */
export const porLoja73 = (): void => { const b = [...document.querySelectorAll('button')].find(x => x.textContent === 'Por loja'); if (b) fireEvent.click(b); };
