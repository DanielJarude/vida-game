/**
 * VIDA 71 · as portas: quando cada tela nova aparece. Folha (só lê a vida; não importa `v71/`), porque as telas que
 * decidem isso são do pacote do Jogo e as mecânicas são do pacote de extras.
 */
import type { Vida } from '../tipos';
import { idade } from '../nucleo';

export const portaJovem71 = (_v: Vida): boolean => false;
export const portaIntercambio71 = (_v: Vida): boolean => false;
export const portaCasas71 = (_v: Vida): boolean => false;
export const portaDesastre71 = (_v: Vida): boolean => false;
export const portaChef71 = (_v: Vida): boolean => false;
export const portaHumor71 = (_v: Vida): boolean => false;
export const portaCirco71 = (_v: Vida): boolean => false;
export const portaArqueologia71 = (_v: Vida): boolean => false;
export const portaAgencia71 = (_v: Vida): boolean => false;
export const portaInventor71 = (_v: Vida): boolean => false;
export const portaRestauro71 = (v: Vida): boolean => idade(v) >= 18 && !v.justica?.prisao;
export const portaParque71 = (_v: Vida): boolean => false;
export const portaReality71 = (_v: Vida): boolean => false;
