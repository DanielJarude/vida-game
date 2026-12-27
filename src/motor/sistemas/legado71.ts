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
export function passarA71(v: Vida, antes: Vida, herdeiroId: string, nomeMorto: string, _tMorte: number): void {
  // VIDA 72: as conversas e as lembranças eram com quem se foi. Fica o quanto a pessoa que joga quer ser procurada e o que ela já leu (para não ler de novo).
  const g = antes.pessoas72, desta = [...new Set([...Object.values(g?.conv ?? {}).flat(), ...Object.values(g?.fez ?? {}).flat().map(x => x.r), ...(g?.rec ?? [])])], ja = new Set(desta);
  const vistas = [...(g?.antes ?? []).filter(x => !ja.has(x)), ...desta];
  v.pessoas72 = g?.ritmo === undefined && !vistas.length ? undefined : { ...(g?.ritmo === undefined ? {} : { ritmo: g.ritmo }), ...(vistas.length ? { antes: vistas } : {}) };
  v.jovem71 = undefined;
  v.presentes711 = undefined;
  v.intercambio71 = undefined;
  v.casas71 = undefined;
  v.desastre71 = undefined;
  v.chef71 = undefined;
  v.humor71 = undefined;
  v.circo71 = undefined;
  v.ator71 = undefined;
  v.dir71 = undefined;
  v.arqueologia71 = undefined;
  // A agência fecha com quem era dono; o que havia no caixa é da família.
  v.agencia71 = undefined;
  v.investigar71 = undefined;
  v.lida71 = undefined;
  if ((antes.agencia71?.caixa ?? 0) > 0) v.financas.conta += antes.agencia71!.caixa;
  v.inventor71 = invencoesHerdadas71(antes, nomeMorto, v.t);
  v.restauro71 = restauroHerdado71(v, antes, herdeiroId);
  v.reality71 = undefined;
  v.amigos71 = undefined;
  v.oficina71 = undefined;
  v.turma71 = undefined;
  v.forno71 = undefined;
  v.atelie71 = undefined;
  // O trabalho de anos, a freguesia e as pessoas dele eram de quem trabalhava.
  v.escritorio71 = undefined;
}
/** A licença assinada continua pagando à família até a proteção vencer. O projeto na bancada e a fábrica de casa terminam com quem os fazia. */
function invencoesHerdadas71(antes: Vida, nome: string, t: number): Vida['inventor71'] {
  const l = (antes.inventor71?.feitos ?? []).filter(f => f.como === 'licenca' && !f.fim);
  return l.length ? { desde: t, log: [], feitos: l.map(f => ({ ...f, passou: [...f.passou], pec: [...f.pec], fix: [...f.fix], quem: undefined, ev: undefined, herdado: f.herdado ?? nome })) } : undefined;
}
