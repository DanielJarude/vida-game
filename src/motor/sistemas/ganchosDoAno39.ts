/**
 * VIDA 39 · ganchos do ano. Um sistema que mora no pacote `motor-extras` (carregado pela interface) se registra aqui;
 * o `avancarAno` chama todos depois de processar o ano do motor. Sem registro, nada acontece — e o motor base não cresce.
 */
import type { Vida } from '../tipos';
import type { Rng } from '../rng';

export type GanchoDoAno39 = (v: Vida, r: Rng) => void;

const GANCHOS: GanchoDoAno39[] = [];

export function registrarGanchoDoAno39(f: GanchoDoAno39): void {
  if (!GANCHOS.includes(f)) GANCHOS.push(f);
}

/**
 * VIDA 71 · a ordem em que os sistemas se inscrevem depende do que a tela carregou antes, e ela mexe na ordem dos sorteios.
 * Enquanto se monta uma Vida Desafio (que promete a mesma vida para todo mundo), os ganchos rodam na ordem do próprio código.
 */
let fixa = false;
export const ganchosEmOrdemFixa71 = (sim: boolean): void => { fixa = sim; };
/** VIDA 72: enquanto se monta uma Vida Desafio, o que mudaria a vida de partida (e a dificuldade já medida) espera. */
export const montandoDesafio72 = (): boolean => fixa;
const naOrdem = (l: GanchoDoAno39[]) => (fixa ? l.map(f => [String(f), f] as const).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).map(x => x[1]) : l);

export function rodarGanchosDoAno39(v: Vida, r: Rng): void {
  for (const f of naOrdem(GANCHOS)) f(v, r);
}

/**
 * VIDA 43 · os ganchos de ANTES do ano: rodam logo depois de o relógio andar, antes de o motor processar a política, o
 * negócio, o técnico e as empresas — o que o ano não jogou (a data da campanha, o marco da empresa) se resolve a tempo
 * de contar na apuração e na conta do ano.
 */
const ANTES: GanchoDoAno39[] = [];
export function registrarGanchoAntesDoAno43(f: GanchoDoAno39): void {
  if (!ANTES.includes(f)) ANTES.push(f);
}
export function rodarGanchosAntesDoAno43(v: Vida, r: Rng): void {
  for (const f of naOrdem(ANTES)) f(v, r);
}
