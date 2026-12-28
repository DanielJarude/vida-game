/**
 * VIDA 74 · ONDE VOCÊ ESTÁ AGORA. O endereço (`moradia`) continua sendo o de casa durante o intercâmbio: é para lá que se
 * volta. As telas que diziam "a sua cidade" liam o endereço e falavam da cidade natal o ano inteiro; agora leem daqui.
 */
import type { Pessoa, Vida } from '../../motor/tipos';
import { municipio } from '../../motor/dados/lugares';
import { nomeDoPais } from '../../motor/mundo/registro';
import { fora71 } from '../../motor/sistemas/fora71';

export interface Fora74 { cidade: string; pais: string; casa?: string; municipioId: string }
/** A cidade sai de quem hospeda (o catálogo de destinos mora num pacote que só carrega depois do motor). */
export function foraAgora74(v: Vida): Fora74 | undefined {
  const casa = v.pessoas[fora71(v)?.gente[0] ?? ''], m = casa?.municipioId ? municipio(casa.municipioId) : undefined;
  return m ? { cidade: m.nome, pais: nomeDoPais(m.pais), casa: casa.nome, municipioId: m.id } : undefined;
}
/** Quem mora na casa de lá (a quarta pessoa é a amizade da escola). */
export const casaDeFora74 = (v: Vida): Pessoa[] => (fora71(v)?.gente ?? []).slice(0, 3).map(id => v.pessoas[id]).filter((p): p is Pessoa => !!p?.vivo);
/** A cidade em que se está: a do ano fora, ou a de casa. */
export const municipioAgora74 = (v: Vida): string => foraAgora74(v)?.municipioId ?? v.moradia.municipioId;
