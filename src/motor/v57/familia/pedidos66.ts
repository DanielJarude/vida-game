/**
 * VIDA 66 · O PEDIDO DE DINHEIRO DO FILHO É UM SÓ. A decisão do ano ("faltam 28 mil para a entrada") e o caso da família
 * ("pede 56 mil para a entrada") sorteavam cada um o seu, e o mesmo filho pedia dois valores no mesmo ano. Quem pediu por um
 * caminho não pede pelo outro por três anos. (Folha: só tipos, para o conteúdo e a família lerem sem ciclo.)
 */
import type { Vida } from '../../tipos';

const chave = (id: string) => `pediu_dinheiro66_${id}`;
export const anotarPedido66 = (v: Vida, id: string): void => { v.fatos[chave(id)] = v.t; };
export const pedidoRecente66 = (v: Vida, id: string): boolean => v.fatos[chave(id)] !== undefined && v.t - v.fatos[chave(id)] < 36;
