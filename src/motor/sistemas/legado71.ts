/**
 * VIDA 71 · a troca de geração: o que era só de quem se foi termina aqui; o que fica na família passa. Puro e leve (a
 * sucessão é do motor base; as mecânicas, do pacote de extras): só importa tipos e folhas. Uma linha por mecânica.
 */
import type { Vida } from '../tipos';

/** `v` já é a vida de quem continua; `antes`, a de quem se foi. */
export function passarA71(v: Vida, antes: Vida, _herdeiroId: string, nomeMorto: string, _tMorte: number): void {
  v.jovem71 = undefined;
  v.intercambio71 = undefined;
  v.casas71 = undefined;
  v.desastre71 = undefined;
  v.chef71 = undefined;
  v.humor71 = undefined;
  v.circo71 = undefined;
  v.arqueologia71 = undefined;
  // A agência fecha com quem era dono; o que havia no caixa é da família.
  v.agencia71 = undefined;
  if ((antes.agencia71?.caixa ?? 0) > 0) v.financas.conta += antes.agencia71!.caixa;
  v.inventor71 = invencoesHerdadas71(antes, nomeMorto, v.t);
  v.restauro71 = undefined;
  v.reality71 = undefined;
}
/** A licença assinada continua pagando à família até a proteção vencer. O projeto na bancada e a fábrica de casa terminam com quem os fazia. */
function invencoesHerdadas71(antes: Vida, nome: string, t: number): Vida['inventor71'] {
  const l = (antes.inventor71?.feitos ?? []).filter(f => f.como === 'licenca' && !f.fim);
  return l.length ? { desde: t, log: [], feitos: l.map(f => ({ ...f, passou: [...f.passou], pec: [...f.pec], fix: [...f.fix], quem: undefined, ev: undefined, herdado: f.herdado ?? nome })) } : undefined;
}
