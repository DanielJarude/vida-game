/**
 * VIDA 71 · as portas: quando cada tela nova aparece. Folha (só lê a vida; não importa `v71/`), porque as telas que
 * decidem isso são do pacote do Jogo e as mecânicas são do pacote de extras.
 */
import type { Vida } from '../tipos';
import { idade } from '../nucleo';
import { fora71, podeIntercambio71 } from './fora71';

/** Tempo livre · A turma: dos 13 aos 17, livre e em casa. */
export const portaJovem71 = (v: Vida): boolean => idade(v) >= 13 && idade(v) <= 17 && !v.justica?.prisao && !v.era && !v.morte && !fora71(v);
/** Carreira · Formação: o ano fora (o convite, a ida, ou a possibilidade de pedir). */
export const portaIntercambio71 = (v: Vida): boolean => !!fora71(v) || podeIntercambio71(v);
export const portaCasas71 = (_v: Vida): boolean => false;
export const portaDesastre71 = (_v: Vida): boolean => false;
export const portaChef71 = (_v: Vida): boolean => false;
export const portaHumor71 = (_v: Vida): boolean => false;
export const portaCirco71 = (_v: Vida): boolean => false;
export const portaArqueologia71 = (_v: Vida): boolean => false;
export const portaAgencia71 = (_v: Vida): boolean => false;
export const portaInventor71 = (_v: Vida): boolean => false;
export const portaRestauro71 = (_v: Vida): boolean => false;
export const portaParque71 = (_v: Vida): boolean => false;
export const portaReality71 = (_v: Vida): boolean => false;
