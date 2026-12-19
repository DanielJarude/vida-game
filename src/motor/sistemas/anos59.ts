/**
 * VIDA 59 · UMA CONTA SÓ PARA "HÁ QUANTOS ANOS". Cada tela fazia a sua: a retrospectiva arredondava e começava no
 * namoro; o divórcio arredondava e começava no primeiro encontro; a ficha e as bodas truncavam. A mesma relação saía
 * com "59 anos" numa frase e "60 anos juntos" na outra, e o divórcio de 17 anos virava 19.
 *
 * A regra: anos completos (como a idade), contados do começo do namoro desta vez (quem voltou depois de um término
 * conta da volta), e não do dia em que se conheceram nem do tempo em que só saíam.
 */

import type { Vida, Vinculo } from '../tipos';

/** Anos completos entre dois meses do jogo. */
export const anosCompletos59 = (de: number, ate: number): number => Math.max(0, Math.floor((ate - de) / 12));

/** O mês em que esta relação começou a valer como namoro (ou mais), na última vez em que começou. */
export function inicioDaRelacao59(v: Vida, vin: Vinculo, ate: number = v.t): number {
  const rom = vin.romance;
  const base = rom?.tInicio ?? vin.tInicio;
  const deles = v.biografia.filter(e => e.pessoas?.includes(vin.pessoaId) && e.t <= ate);
  const antes = deles.filter(e => (e.evento?.tipo === 'termino' || e.evento?.tipo === 'divorcio') && e.t < ate - 6).map(e => e.t);
  const corte = antes.length ? Math.max(...antes) : -Infinity;
  const inicios = deles
    .filter(e => e.t > corte && !/a sair\b|saindo/.test(e.texto) && (e.evento?.tipo === 'namoro' || e.evento?.tipo === 'uniao' || e.evento?.tipo === 'casamento' || /^Começou a namorar|^Começaram a namorar/.test(e.texto)))
    .map(e => e.t);
  return inicios.length ? Math.min(...inicios) : base;
}

/** Há quantos anos estão juntos (anos completos), até `ate`. */
export const anosJuntos59 = (v: Vida, vin: Vinculo, ate: number = v.t): number => anosCompletos59(inicioDaRelacao59(v, vin, ate), ate);

/** Há quantos anos são casados (anos completos), ou `undefined` se não houve casamento. */
export function anosDeCasados59(vin: Vinculo, ate: number): number | undefined {
  const c = vin.historia.filter(h => h.tipo === 'casamento' && h.t <= ate).map(h => h.t);
  return c.length ? anosCompletos59(Math.max(...c), ate) : undefined;
}
