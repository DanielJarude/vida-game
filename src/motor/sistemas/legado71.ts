/**
 * VIDA 71 · a troca de geração: o que era só de quem se foi termina aqui; o que fica na família passa. Puro e leve (a
 * sucessão é do motor base; as mecânicas, do pacote de extras): só importa tipos e folhas. Uma linha por mecânica.
 */
import type { Vida } from '../tipos';

/** `v` já é a vida de quem continua; `antes`, a de quem se foi. */
export function passarA71(v: Vida, _antes: Vida, _herdeiroId: string, _nomeMorto: string, _tMorte: number): void {
  v.jovem71 = undefined;
  v.intercambio71 = undefined;
  v.casas71 = undefined;
  v.desastre71 = undefined;
  v.chef71 = undefined;
  v.humor71 = undefined;
  v.circo71 = undefined;
  v.arqueologia71 = undefined;
  v.agencia71 = undefined;
  v.inventor71 = undefined;
  v.restauro71 = undefined;
  v.reality71 = undefined;
}
