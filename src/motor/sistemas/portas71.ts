/**
 * VIDA 71 · as portas: quando cada tela nova aparece. Folha (só lê a vida; não importa `v71/`), porque as telas que
 * decidem isso são do pacote do Jogo e as mecânicas são do pacote de extras.
 */
import type { Vida } from '../tipos';
import { fora71, podeIntercambio71 } from './fora71';
import { idade, parceiro } from '../nucleo';
import { enteadosDaCasa71, outrosLados71 } from './pensao71';

/** Tempo livre · A turma: dos 13 aos 17, livre e em casa. */
export const portaJovem71 = (v: Vida): boolean => idade(v) >= 13 && idade(v) <= 17 && !v.justica?.prisao && !v.era && !v.morte && !fora71(v);
/** Carreira · Formação: o ano fora (o convite, a ida, ou a possibilidade de pedir). */
export const portaIntercambio71 = (v: Vida): boolean => !!fora71(v) || podeIntercambio71(v);
/** Quem tem filho menor com alguém de outra casa, ou mora com os filhos de quem ama. */
export const portaCasas71 = (v: Vida): boolean => idade(v) >= 18 && (outrosLados71(v).length > 0 || enteadosDaCasa71(v).length > 0);
/** Os casos que ainda fazem sentido: um namoro que acabou no meio do ano leva o caso junto. */
export const casosVivos71 = (v: Vida) => (v.casas71?.casos ?? []).filter(k => k.par === parceiro(v)?.p.id || (k.id === 'e_fica' && !v.pessoas[k.par ?? '']?.vivo));
/** Quantas coisas esperam resposta nas duas casas. */
export const pedeCasas71 = (v: Vida): number => (portaCasas71(v) ? casosVivos71(v).length + (v.casas71?.arcos.filter(a => (a.processo || a.resp) && !a.suspensa).length ?? 0) : 0);
/** A ficha de um filho menor, ou de quem está do outro lado, leva às duas casas. */
export const temArco71 = (v: Vida, id: string): boolean => idade(v) >= 18 && outrosLados71(v).some(g => g.ex.id === id || g.filhos.some(f => f.id === id));
/** Quando há uma travessia, quando já houve, ou quando a casa é por sua conta (o seguro e o preparo). */
export const portaDesastre71 = (v: Vida): boolean => !!v.desastre71?.atual || !!v.desastre71?.passados.length || (v.t - v.eu.tNasc >= 216 && (v.moradia.tipo === 'propria' || v.moradia.tipo === 'aluguel'));
export const portaChef71 = (_v: Vida): boolean => false;
export const portaHumor71 = (_v: Vida): boolean => false;
export const portaCirco71 = (_v: Vida): boolean => false;
export const portaArqueologia71 = (_v: Vida): boolean => false;
export const portaAgencia71 = (_v: Vida): boolean => false;
export const portaInventor71 = (_v: Vida): boolean => false;
export const portaRestauro71 = (_v: Vida): boolean => false;
export const portaParque71 = (_v: Vida): boolean => false;
export const portaReality71 = (_v: Vida): boolean => false;
