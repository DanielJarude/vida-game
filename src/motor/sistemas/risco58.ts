/**
 * VIDA 58 · fase 9 · A MORTE JOVEM QUE LÊ A VIDA.
 *
 * Dos 15 aos 34, a parte "externa" do risco (trânsito e violência) era um número fixo por gênero, e a causa saía de um
 * sorteio: a professora que nunca dirigiu morria "de acidente de trânsito", e quem andava de moto, bebia muito e vivia
 * do crime corria o mesmo risco que ela.
 *
 * Agora o risco externo do protagonista é multiplicado pelo que ele faz. Quem não tem comportamento de risco fica com
 * 0,85 do número antigo; cada comportamento soma. A causa sai dos mesmos pesos (a moto puxa o trânsito, o crime puxa a
 * violência). Antes de pesar, o jogo AVISA: a linha do ano diz o que está pondo a vida em risco.
 *
 * Abstração do jogo: os pesos (0,85 de base; +0,8 a moto; +0,7 beber muito; +1,2 o crime; +0,3 viver na estrada) não
 * vêm de fonte. A taxa total de antes se mantém quando cerca de uma em cada seis vidas carrega um comportamento de
 * risco. Medido em `__tests__/vida58_risco.test.ts`: nas vidas que o jogo vive sozinho, ninguém carrega (média 0,85);
 * a primeira versão usava 0,6 de base e derrubava a taxa total em 40% nessas vidas, por isso a base subiu. As pessoas do mundo (que não são o protagonista) seguem na conta antiga.
 */
import type { Vida } from '../tipos';
import { categoriaDoVeiculo, veiculos } from './veiculos';

export interface Risco58 { fator: number; transito: number; violencia: number; sinais: string[] }

export function riscoExterno58(v: Vida): Risco58 {
  const sinais: string[] = [];
  let fator = 0.85, transito = 1, violencia = v.eu.genero === 'masculino' ? 0.8 : 0.33;
  const moto = veiculos(v).some(b => !b.parado && categoriaDoVeiculo(b) === 'moto');
  if (moto) { fator += 0.8; transito += 3; sinais.push('a moto no trânsito de todo dia'); }
  // A dependência conta quando pesa (nível 40 ou mais: de 'risco' para cima), não o uso de vez em quando.
  const dep = v.dependencias14?.lista;
  const droga = (dep?.drogas?.nivel ?? 0) >= 40;
  const bebe = v.corpo.habitos?.bebe === 'muito' || (dep?.alcool?.nivel ?? 0) >= 40 || droga;
  if (bebe) { fator += 0.7; transito += 1; violencia += 0.4; sinais.push(droga ? 'a droga' : 'a bebida'); }
  const env = v.caminhos.envolvimento;
  if (env && env.parou === undefined) { fator += 1.2; violencia += 4; sinais.push('a vida no crime'); }
  const estrada = v.estrada57;
  if (estrada?.veiculos?.length && (estrada.meses ?? 0) >= 6) { fator += 0.3; transito += 1.5; sinais.push('os meses seguidos na estrada'); }
  return { fator, transito, violencia, sinais };
}

/** A causa externa, pelos pesos do que a pessoa faz. `x` é um sorteio de 0 a 1. */
export function causaExterna58(v: Vida, x: number): string {
  const k = riscoExterno58(v);
  return x < k.violencia / (k.violencia + k.transito) ? 'violência urbana' : 'acidente de trânsito';
}
