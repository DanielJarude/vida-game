/**
 * VIDA 71 · as portas: quando cada tela nova aparece. Folha (só lê a vida; não importa `v71/`), porque as telas que
 * decidem isso são do pacote do Jogo e as mecânicas são do pacote de extras.
 */
import type { Vida } from '../tipos';
import { idade } from '../nucleo';
import { rngDe } from '../rng';

export const portaJovem71 = (_v: Vida): boolean => false;
export const portaIntercambio71 = (_v: Vida): boolean => false;
export const portaCasas71 = (_v: Vida): boolean => false;
export const portaDesastre71 = (_v: Vida): boolean => false;
/** A cozinha que a pessoa comanda: o restaurante dela (o id da empresa) ou o emprego de chef (`emp:` + a entrada). */
export function casaDoChef71(v: Vida): string | undefined {
  if (v.justica?.prisao) return undefined;
  const e = v.financas.empresas?.find(x => x.tipo === 'restaurante' && x.papel !== 'investidor' && !!x.setor?.restaurante && x.estado !== 'encerrada' && x.estado !== 'abrindo' && x.estado !== 'interditada');
  return e ? e.id : v.trabalho.atual?.ocupacaoId === 'chef' ? `emp:${v.trabalho.atual.tPosto ?? v.trabalho.atual.tInicio}` : undefined;
}
export const portaChef71 = (v: Vida): boolean => !!casaDoChef71(v);
/** O palco: Carreira · Arte para quem começa ou faz nas horas vagas; Carreira · Trabalho para quem vive disso. */
export const portaHumor71 = (v: Vida): boolean => idade(v) >= 18 && !v.justica?.prisao;
export const oficioDoHumor71 = (v: Vida): boolean => /^humorista/.test(v.trabalho.atual?.ocupacaoId ?? '');
export const oficioDoCirco71 = (v: Vida): boolean => /^circo_/.test(v.trabalho.atual?.ocupacaoId ?? '');
/** O circo não passa todo ano: um ano em cada três, mais ou menos, e sempre o mesmo ano para a mesma cidade desta vida. */
export const circoNaCidade71 = (v: Vida): boolean => rngDe(v.id, 'circo71', v.moradia.municipioId, Math.floor(v.t / 12)).chance(0.36);
/** Quem vive do palco, da lona ou da cozinha de outra pessoa: o Trabalho vem em partes do ofício. */
export const palcoDoOficio71 = (v: Vida): boolean => !v.justica?.prisao && idade(v) >= 18 && (oficioDoHumor71(v) || oficioDoCirco71(v) || (v.trabalho.atual?.ocupacaoId === 'chef' && !!casaDoChef71(v)?.startsWith('emp:')));
export const portaCirco71 = (v: Vida): boolean => !v.justica?.prisao && (oficioDoCirco71(v) || (idade(v) >= 18 && idade(v) <= 55 && circoNaCidade71(v)));
export const portaArqueologia71 = (_v: Vida): boolean => false;
export const portaAgencia71 = (_v: Vida): boolean => false;
export const portaInventor71 = (_v: Vida): boolean => false;
export const portaRestauro71 = (_v: Vida): boolean => false;
export const portaParque71 = (_v: Vida): boolean => false;
export const portaReality71 = (_v: Vida): boolean => false;
