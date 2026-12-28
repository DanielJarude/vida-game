/**
 * O domicílio: quem mora junto e quanto entra na casa.
 *
 * Enquanto o jogador mora com a família, a casa é sustentada pela renda dos
 * adultos dela (pais, avós). Quando sai de casa, o domicílio passa a ser o
 * dele — e o parceiro que mora junto soma renda e despesa.
 */

import type { Pessoa, Vida } from '../tipos';
import { paisDaCidade } from '../dados/lugares';
import { idadePessoa, vinculosVivos } from '../nucleo';
import { liquido } from './renda';

export function moradores(v: Vida): Pessoa[] {
  return vinculosVivos(v).filter(x => x.vin.convivio.includes('casa') && !x.p.especie).map(x => x.p);
}

/** Renda mensal líquida do próprio jogador (trabalho + aposentadoria + bolsa). */
export function rendaPropria(v: Vida): number {
  let total = 0;
  const e = v.trabalho.atual;
  if (e) total += liquido(e.salario, e.contrato, paisDaCidade(e.municipioId));
  if (v.trabalho.aposentadoria) total += v.trabalho.aposentadoria.beneficio;
  return total;
}

/** Renda mensal dos outros adultos da casa. */
export function rendaDosOutros(v: Vida): number {
  return moradores(v).filter(p => idadePessoa(v, p) >= 16).reduce((s, p) => s + (p.renda || 0), 0);
}

export function rendaDomiciliar(v: Vida): number {
  return rendaPropria(v) + rendaDosOutros(v);
}

export function rendaPerCapita(v: Vida): number {
  return rendaDomiciliar(v) / (moradores(v).length + 1);
}

/** VIDA 74: mora no alojamento do clube (a base longe de casa). A família segue sustentando; o clube dá cama e comida. */
export const noAlojamento74 = (v: Vida): boolean => v.moradia.tipo === 'cedida' && !!v.moradia.alojamento74;

export const moraComFamiliaDeOrigem = (v: Vida) => v.moradia.tipo === 'pais' || v.moradia.tipo === 'parente';

/** O que é da casa, do vizinho e do aluguel não acontece com quem mora num quarto do clube. */
const DE_QUEM_TEM_CASA: ReadonlySet<string> = new Set(['jov30_vizinho', 'jov30_aperto', 'ami_novo_vizinho', 'adu_ferias']);
export const cabeNoAlojamento74 = (v: Vida, c: { id: string; tema: string }): boolean => !noAlojamento74(v) || c.id.startsWith('aloj74_') || (c.tema !== 'casa' && !DE_QUEM_TEM_CASA.has(c.id));
