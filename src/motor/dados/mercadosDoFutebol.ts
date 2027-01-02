/**
 * OS MERCADOS DO FUTEBOL (calibração do jogo, não estatística): quanto pesa
 * cada liga na hora de buscar alguém de fora e quanto ela paga, em poder de
 * compra, em relação a uma divisão equivalente no Brasil. As cinco grandes
 * ligas europeias pagam várias vezes mais; a argentina, menos. Um país fora
 * da lista paga pela renda dele e quase não compra de fora.
 *
 * VIDA 53: saiu de `sistemas/esporte` para ser lida também pelo salário do técnico e da comissão técnica.
 */
import { rendaRelativa } from '../mundo/economia';

export const MERCADOS: Record<string, { peso: number; paga: number }> = {
  GB: { peso: 6, paga: 4.5 }, ES: { peso: 5, paga: 3.5 }, IT: { peso: 4, paga: 3 }, DE: { peso: 4, paga: 3 }, FR: { peso: 3, paga: 2.5 },
  PT: { peso: 3, paga: 1.3 }, BR: { peso: 2, paga: 1 }, MX: { peso: 1.5, paga: 1.4 }, US: { peso: 1.5, paga: 1.8 }, AR: { peso: 1, paga: 0.7 },
  JP: { peso: 0.8, paga: 1.3 }, CN: { peso: 0.5, paga: 1.8 }, KR: { peso: 0.3, paga: 1 }, MA: { peso: 0.2, paga: 0.6 }, AU: { peso: 0.3, paga: 1 },
  // VIDA 68: a liga saudita compra estrelas desde 2023; Catar e Emirados pagam bem com pouca vitrine; a Turquia é porta de saída.
  SA: { peso: 2.5, paga: 4 }, QA: { peso: 0.8, paga: 2.4 }, AE: { peso: 0.9, paga: 2.2 }, TR: { peso: 2, paga: 1.6 },
  EG: { peso: 0.4, paga: 0.7 }, IL: { peso: 0.4, paga: 0.9 }, IR: { peso: 0.2, paga: 0.5 }, IQ: { peso: 0.2, paga: 0.5 },
  NL: { peso: 2, paga: 1.6 }, BE: { peso: 1.6, paga: 1.4 }, PL: { peso: 0.7, paga: 0.9 }, UA: { peso: 0.6, paga: 0.9 },
  RU: { peso: 0.8, paga: 1.6 }, GR: { peso: 1, paga: 1.2 }, HR: { peso: 0.6, paga: 0.8 }, CH: { peso: 0.8, paga: 1.3 }, SE: { peso: 0.5, paga: 0.9 }, NO: { peso: 0.5, paga: 1 },
  // VIDA 69: as ligas da segunda leva das Américas, da África e da Ásia (ordem de grandeza).
  PY: { peso: 0.8, paga: 0.7 }, EC: { peso: 0.9, paga: 0.8 }, BO: { peso: 0.5, paga: 0.5 }, JM: { peso: 0.15, paga: 0.25 }, SN: { peso: 0.2, paga: 0.2 }, GH: { peso: 0.2, paga: 0.2 }, CI: { peso: 0.2, paga: 0.2 }, CM: { peso: 0.15, paga: 0.2 },
  SG: { peso: 0.25, paga: 0.8 }, ID: { peso: 0.9, paga: 0.8 }, TH: { peso: 0.9, paga: 0.9 }, PH: { peso: 0.15, paga: 0.3 }, PK: { peso: 0.05, paga: 0.1 },
  // VIDA 77.
  DK: { peso: 0.9, paga: 1.1 }, IE: { peso: 0.25, paga: 0.5 }, AT: { peso: 0.9, paga: 1.1 }, CZ: { peso: 0.8, paga: 0.9 }, RS: { peso: 0.8, paga: 0.7 }, MZ: { peso: 0.1, paga: 0.15 }, CV: { peso: 0.05, paga: 0.1 }, DZ: { peso: 0.7, paga: 0.7 },
  ET: { peso: 0.15, paga: 0.2 }, VN: { peso: 0.6, paga: 0.6 }, MY: { peso: 0.6, paga: 0.7 }, PA: { peso: 0.2, paga: 0.3 }
};

/** Quanto a liga do país paga (o Brasil é 1). */
export const pagaDaLiga = (pais: string): number => MERCADOS[pais]?.paga ?? Math.min(2, Math.max(0.4, rendaRelativa(pais)));

/** O salário-base do técnico principal por divisão (1 a 4), no Brasil. */
export const BASE_TECNICO = [0, 9000, 18000, 45000, 120000];

/**
 * VIDA 53: o técnico de clube recebe o mercado da liga (mais suave que o do jogador: ^0,85). No Brasil, nada muda;
 * na Inglaterra, o técnico de elite passa de 5% para perto de 17% do salário do craque.
 */
export function salarioDoTecnicoDeClube(nivel: number, grande: boolean, rep: number, pais: string): number {
  const base = BASE_TECNICO[nivel] ?? BASE_TECNICO[1];
  return Math.round(base * (grande ? 1.5 : 1) * (0.8 + rep / 250) * pagaDaLiga(pais) ** 0.85 / 100) * 100;
}

/** A parte do técnico principal que cada cargo da comissão recebe (o auxiliar de elite: perto de 27%). */
export const PARTE_DA_COMISSAO: Record<string, number> = { auxiliar_tecnico: 0.27, treinador_goleiros: 0.2, preparador_fisico: 0.18 };
