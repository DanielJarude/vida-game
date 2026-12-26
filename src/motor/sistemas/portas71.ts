/**
 * VIDA 71 · as portas: quando cada tela nova aparece. Folha (só lê a vida; não importa `v71/`), porque as telas que
 * decidem isso são do pacote do Jogo e as mecânicas são do pacote de extras.
 */
import type { Vida } from '../tipos';

export const portaJovem71 = (_v: Vida): boolean => false;
export const portaIntercambio71 = (_v: Vida): boolean => false;
export const portaCasas71 = (_v: Vida): boolean => false;
export const portaDesastre71 = (_v: Vida): boolean => false;
export const portaChef71 = (_v: Vida): boolean => false;
export const portaHumor71 = (_v: Vida): boolean => false;
export const portaCirco71 = (_v: Vida): boolean => false;
export const portaArqueologia71 = (v: Vida): boolean => ['ajudante_escavacao', 'arqueologo', 'arqueologo_coord', 'arqueologo_missao', 'diretor_museu'].includes(v.trabalho.atual?.ocupacaoId ?? '');
export const portaAgencia71 = (v: Vida): boolean => v.trabalho.atual?.ocupacaoId === 'detetive_agencia';
/** A oficina: qualquer adulto (com algum incômodo em casa, um projeto aberto ou uma invenção na estante a tela tem o que mostrar). */
export const portaInventor71 = (v: Vida): boolean => v.t - v.eu.tNasc >= 18 * 12;
export const portaRestauro71 = (_v: Vida): boolean => false;
export const portaParque71 = (_v: Vida): boolean => false;
export const portaReality71 = (_v: Vida): boolean => false;
