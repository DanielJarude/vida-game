/**
 * VIDA 66 · QUEM ESPERA RESPOSTA: a lista única das conversas abertas (a mensagem do celular e o chamado da pessoa), para o
 * "Agora" e o E-mail responderem ali mesmo. Só leitura; quem decide o que dá para responder é o motor (`opcoesDaMsg15`).
 */
import type { Pessoa, Vida } from '../../../motor/tipos';
import { vinculosVivos } from '../../../motor/nucleo';
import { opcoesDaMsg15, pendentes15 } from '../../../motor/v15/celular/celular15';
import { rotulosDoChamado } from '../../../motor/sistemas/iniciativas';
import type { Msg15 } from '../../../motor/dados15/celular/tipos';

export interface Esperando66 {
  /** A mesma chave da conversa em Mensagens (a pessoa, ou `r:` e o remetente). */
  chave: string;
  nome: string;
  p?: Pessoa;
  t: number;
  m?: Msg15;
  chamado?: { texto: string; sim: string; nao: string };
}

export const semAspas66 = (t: string) => t.replace(/^["“]|["”]$/g, '');

/** Tudo o que espera resposta, do mais novo ao mais antigo. */
export function esperando66(v: Vida): Esperando66[] {
  const out: Esperando66[] = [];
  for (const { p, vin } of vinculosVivos(v)) {
    if (!vin.chamado || p.especie) continue;
    const r = rotulosDoChamado(p, vin.chamado);
    out.push({ chave: p.id, nome: p.nome, p, t: vin.chamado.t, chamado: { texto: vin.chamado.texto, sim: r.sim, nao: r.nao } });
  }
  for (const m of pendentes15(v)) {
    if (!opcoesDaMsg15(v, m).length) continue;
    const p = m.de ? v.pessoas[m.de] : undefined;
    out.push({ chave: m.de ?? `r:${m.remetente}`, nome: p?.nome ?? m.remetente ?? 'Desconhecido', p, t: m.t, m });
  }
  return out.sort((a, b) => b.t - a.t);
}
