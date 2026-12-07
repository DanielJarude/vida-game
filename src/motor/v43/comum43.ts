/**
 * VIDA 43 · o que o técnico, a campanha e a empresa usam igual: o estado, as marcas, o ano.
 */
import type { Vida } from '../tipos';
import { ano42 } from '../v42/comum42';
import type { Carreira43 } from './tipos43';

export function c43De(v: Vida): Carreira43 {
  return (v.c43 ??= { emp: {}, mesa: [], arcos: {}, vistos: {}, marcas: [] });
}

/** Uma marca que fica (a lista curta do "o que ficou"). */
export function marca43(v: Vida, texto: string): void {
  const c = c43De(v);
  c.marcas.push({ ano: ano42(v), texto });
  if (c.marcas.length > 40) c.marcas.splice(0, c.marcas.length - 40);
}

export const R43 = (n: number) => Math.round(n).toLocaleString('pt-BR');
