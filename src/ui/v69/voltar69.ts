/**
 * VIDA 69 · VOLTAR PARA ONDE EU ESTAVA. Uma preferência do Menu, para o jogo todo: ligada (o padrão), voltar a uma
 * página, a uma lista ou a uma loja devolve a altura em que se estava; desligada, tudo começa do alto.
 */
import { useLayoutEffect, type RefObject } from 'react';
import { lerPreferencias } from '../v38/acessibilidade';

export const lembraOPonto69 = (): boolean => !lerPreferencias().sempreDoAlto;

const alturas = new Map<string, number>();
export const esquecerAlturas69 = () => alturas.clear();

/** Quem rola de verdade: a folha em que a loja está aberta, ou a página. */
const quemRola = (el: HTMLElement | null): HTMLElement | null => el?.closest<HTMLElement>('.folha') ?? null;

/**
 * Guarda a altura de cada tela (a `chave`) e a devolve quando se volta a ela. `nova`: a tela aberta agora pela primeira
 * vez (uma seção, um produto) começa do alto.
 */
export function useAltura69(ref: RefObject<HTMLElement | null>, chave: string): void {
  useLayoutEffect(() => {
    const rola = quemRola(ref.current);
    const alvo: HTMLElement | Window | null = rola ?? (typeof window === 'undefined' ? null : window);
    if (!alvo) return undefined;
    const ler = () => (rola ? rola.scrollTop : window.scrollY);
    const y = lembraOPonto69() ? alturas.get(chave) ?? 0 : 0;
    const por = () => { try { if (rola) rola.scrollTop = y; else if (typeof window.scrollTo === 'function') window.scrollTo({ top: y }); } catch { /* jsdom */ } };
    // Dentro da folha a tela sempre se posiciona; na página, só quando há altura guardada.
    if (rola || y) por();
    const guardar = () => { alturas.set(chave, ler()); };
    alvo.addEventListener('scroll', guardar, { passive: true });
    return () => alvo.removeEventListener('scroll', guardar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave]);
}
/** A tela que se abre de novo por escolha (uma seção, outro produto) começa do alto. */
export const comecarDoAlto69 = (chave: string) => { alturas.delete(chave); };
