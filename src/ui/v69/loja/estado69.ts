/**
 * VIDA 69 · onde se está em cada loja: a tela (as seções, a lista, o produto), a busca e os filtros. Fica na memória da
 * página: fechar a loja, comprar ou voltar deixa tudo como estava. Outra vida começa do começo.
 */
import { useState } from 'react';
import { lembraOPonto69, esquecerAlturas69 } from '../voltar69';

export interface EstadoLoja69 {
  vista: 'secoes' | 'lista' | 'produto';
  secao: string;
  produto?: string;
  /** O que se escolheu dentro da seção, do maior para o menor (o tipo de móvel; a categoria e o tipo da joia). */
  niveis: string[];
  texto: string; marca: string; preco: string; ordem: string;
  bolso?: boolean; meus?: boolean; painel?: boolean; comparar?: string[];
  /** Os filtros próprios da loja (material, pedra, segmento, novo ou usado…). */
  atr: Record<string, string>;
  quantos: number;
}
export const POR_PAGINA69 = 24;
export const LIMPO69 = { texto: '', marca: '', preco: '', ordem: '', bolso: false, meus: false, atr: {} as Record<string, string>, quantos: POR_PAGINA69 };
export const INICIAL69: EstadoLoja69 = { vista: 'secoes', secao: '', niveis: [], ...LIMPO69 };

const memoria = new Map<string, EstadoLoja69>();
let dona = '';
export function esquecerLojas69(): void { memoria.clear(); esquecerAlturas69(); }
export function useEstadoDaLoja69(vidaId: string, loja: string, inicial?: Partial<EstadoLoja69>): [EstadoLoja69, (x: Partial<EstadoLoja69>) => void] {
  if (dona !== vidaId) { esquecerLojas69(); dona = vidaId; }
  const [e, setE] = useState<EstadoLoja69>(() => {
    const m = memoria.get(loja);
    if (!m) return { ...INICIAL69, ...inicial };
    // Com a preferência desligada, os filtros ficam, mas a loja abre na entrada dela.
    return lembraOPonto69() ? m : { ...m, vista: inicial?.vista ?? 'secoes', produto: undefined, painel: false };
  });
  return [e, x => setE(o => { const n = { ...o, ...x }; memoria.set(loja, n); return n; })];
}
/** Abrir uma loja já num produto (a lista de desejos, a busca). */
export function abrirNoProduto69(vidaId: string, loja: string, produto: string): void {
  if (dona !== vidaId) { esquecerLojas69(); dona = vidaId; }
  memoria.set(loja, { ...INICIAL69, secao: 'tudo', vista: 'produto', produto });
}
