/**
 * VIDA 71 · a troca de geração: o que era só de quem se foi termina aqui; o que fica na família passa. Puro e leve (a
 * sucessão é do motor base; as mecânicas, do pacote de extras): só importa tipos e folhas. Uma linha por mecânica.
 */
import type { Vida } from '../tipos';

/** A obra segue com quem herdou a máquina: as peças, o que já ficou pronto e o caderno. O que era conversa de quem se foi, não. */
function restauroHerdado71(v: Vida, antes: Vida, herdeiroId: string): Vida['restauro71'] {
  for (const b of v.financas.bens) if (b.tipo === 'veiculo' && b.restauro71?.para === herdeiroId) { b.restauro71 = { ...b.restauro71, para: undefined }; (b.historia ??= []).push({ t: v.t, texto: 'A promessa foi cumprida: ficou com quem devia ficar.' }); }
  const o = antes.restauro71?.obra;
  if (!o || !v.financas.bens.some(b => b.id === o.bemId && b.tipo === 'veiculo')) return undefined;
  const vive = (id?: string) => !!id && !!v.pessoas[id]?.vivo;
  return { desde: v.t, mao: 0, feitos: [], obra: { ...o, t: v.t, quem: vive(o.quem) ? o.quem : undefined, ajudou: o.ajudou.filter(vive), achado: o.achado?.op ? o.achado : undefined, meios: o.meios.filter(m => m.op), log: [{ m: o.m, x: `A obra era de ${antes.eu.nome}. Agora é sua, com as caixas e as etiquetas.` }, ...o.log].slice(0, 8) } };
}

/** `v` já é a vida de quem continua; `antes`, a de quem se foi. */
export function passarA71(v: Vida, _antes: Vida, _herdeiroId: string, _nomeMorto: string, _tMorte: number): void {
  v.jovem71 = undefined;
  v.intercambio71 = undefined;
  v.casas71 = undefined;
  v.desastre71 = undefined;
  v.chef71 = undefined;
  v.humor71 = undefined;
  v.circo71 = undefined;
  v.ator71 = undefined;
  v.dir71 = undefined;
  v.arqueologia71 = undefined;
  v.agencia71 = undefined;
  v.inventor71 = undefined;
  v.restauro71 = restauroHerdado71(v, _antes, _herdeiroId);
  v.reality71 = undefined;
}
