/**
 * VIDA 58 · fase 10 · A POSSE DA CASA, numa leitura só.
 *
 * Antes, tudo o que a família vivia (a escola do filho, a faculdade, o hospital, o aperto) lia só a RENDA por pessoa. O
 * multimilionário aposentado, de renda baixa, caía na classe de quem não tem nada: a filha ia para o corredor do
 * hospital público e virava frentista com dezenas de milhões em casa.
 *
 * Aqui a casa é lida pela renda E pelo patrimônio líquido (a conta única da 57, `balanco`), em salários mínimos do país
 * e da época (a mesma régua vale no Brasil de 1950 e na Alemanha de 2050).
 *
 *   0  apertada      1  remediada      2  confortável      3  rica      4  muito rica
 *
 * Abstração do jogo: os cortes (400, 2.500 e 20.000 salários mínimos de patrimônio; 1,5, 6 e 40 de renda por pessoa)
 * não vêm de fonte oficial; são a régua interna para "a casa pode".
 */
import type { Vida } from '../tipos';
import { balanco } from './dinheiro';
import { rendaPerCapita } from './domicilio';
import { salarioMinimoDoPais } from '../mundo/economia';
import { paisDaVida } from '../mundo/vida';

export type Faixa58 = 0 | 1 | 2 | 3 | 4;
export const NOME_FAIXA58: readonly string[] = ['apertada', 'remediada', 'confortável', 'rica', 'muito rica'];

export interface Posse58 { faixa: Faixa58; nome: string; /** O patrimônio líquido, em salários mínimos do país. */ patrimonioEmSalarios: number; /** A renda por pessoa da casa, em salários mínimos. */ rendaEmSalarios: number }

export function posseDaCasa58(v: Vida): Posse58 {
  const sm = Math.max(1, salarioMinimoDoPais(paisDaVida(v)));
  const liq = Math.max(0, balanco(v).liquido) / sm;
  const pc = Math.max(0, rendaPerCapita(v)) / sm;
  const porPatrimonio = liq >= 20000 ? 4 : liq >= 2500 ? 3 : liq >= 400 ? 2 : 0;
  const porRenda = pc >= 40 ? 3 : pc >= 6 ? 2 : pc >= 1.5 ? 1 : 0;
  const faixa = Math.max(porPatrimonio, porRenda) as Faixa58;
  return { faixa, nome: NOME_FAIXA58[faixa], patrimonioEmSalarios: Math.round(liq), rendaEmSalarios: Math.round(pc * 10) / 10 };
}
export const faixaDaCasa58 = (v: Vida): Faixa58 => posseDaCasa58(v).faixa;

/**
 * A renda por pessoa que a casa SUSTENTA: a renda de fato ou, se for maior, o que o patrimônio líquido rende sem ser
 * gasto (0,3% ao mês, perto de 4% ao ano). É o número que a vida dos filhos lê.
 */
export function pcDaCasa58(v: Vida): number {
  return Math.max(rendaPerCapita(v), Math.max(0, balanco(v).liquido) * 0.003);
}

/** Quanto a casa multiplica um valor de conteúdo escrito para uma casa comum (o presente, a ajuda, o capital). */
export const escalaDaCasa58 = (v: Vida): number => [1, 1, 1.5, 6, 25][faixaDaCasa58(v)];

/**
 * VIDA 58 · fase 3: a renda que a imobiliária lê. Quem vive de frete por conta própria não tem salário: o que entra é o
 * que sobrou dos fretes (no extrato, com nome). Aqui a média mensal do melhor entre o ano fechado mais recente e o ano
 * corrente da estrada entra junto da renda de sempre. Antes, a caminhoneira aparecia com renda R$ 0, e o aluguel pesava
 * "94.000% da renda".
 */
export function rendaComFretes58(v: Vida, rendaMensal: number): { renda: number; dosFretes: number } {
  const x = v.estrada57;
  if (!x || !x.veiculos.length) return { renda: rendaMensal, dosFretes: 0 };
  const ultimo = x.livro[x.livro.length - 1]?.liquido ?? 0;
  const dosFretes = Math.max(0, Math.round(Math.max(ultimo, x.parcial.liquido) / 12 / 10) * 10);
  return { renda: rendaMensal + dosFretes, dosFretes };
}
