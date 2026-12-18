/**
 * VIDA 58 · os ganchos da versão 58 nos sistemas de antes (folha: só tipos).
 *
 * ESPERAS58: o que está à espera de uma resposta do jogador FORA da folha de decisão (o pedido do filho, a crise do
 * casal, o caso da estrada). Cada sistema inscreve a sua leitura ao ser carregado. O modo rápido para nelas e o Hoje as
 * mostra: antes, o modo rápido atravessava o pedido sem ver, e dois anos depois o pedido virava "você negou".
 */
import type { Vida } from '../tipos';

export interface Espera58 {
  /** Estável enquanto for a mesma espera (o modo rápido para uma vez em cada). */
  id: string;
  titulo: string;
  /** Onde se responde, em palavras ("Pessoas", "Trabalho › A estrada"). */
  onde: string;
}
export const ESPERAS58: ((v: Vida) => Espera58 | undefined)[] = [];
/** Tudo o que espera resposta agora. */
export const esperas58 = (v: Vida): Espera58[] => ESPERAS58.map(f => f(v)).filter((x): x is Espera58 => !!x);
/** VIDA 58 · item 35: a categoria da habilitação que uma vaga pede, e se a pessoa a tem (preenchido por `v57/estrada`). */
export const CATEGORIA_DA_VAGA58: ((v: Vida, ocupacaoId: string) => { nome: string; tem: boolean } | undefined)[] = [];
export const categoriaDaVaga58 = (v: Vida, ocupacaoId: string): { nome: string; tem: boolean } | undefined => { for (const f of CATEGORIA_DA_VAGA58) { const x = f(v, ocupacaoId); if (x) return x; } return undefined; };
