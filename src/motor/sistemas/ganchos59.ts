/**
 * VIDA 59 · os ganchos da versão 59 nos sistemas de antes (folha: só tipos).
 *
 * CRISE59: o negócio que ia fechar de uma vez (o prejuízo passou do que o dono cobre) pode, antes, abrir uma crise com
 * saídas. `v59/crise59` preenche; sem ele carregado, o negócio fecha como sempre fechou.
 */
import type { Negocio, Vida } from '../tipos';

export const CRISE59: { abrir?: (v: Vida, n: Negocio, falta: number) => boolean } = {};
