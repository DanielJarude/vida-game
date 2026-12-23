/** VIDA 66 · o plano de promoção combinado com a chefia (opcional: quem nunca combinou não tem). */
export type MetaPlano66 = 'entrega' | 'equipe' | 'formacao';
export interface Plano66 {
  /** O emprego do plano (quando começou) e o cargo de então e o prometido. */
  tEmprego: number;
  de: string;
  alvo: string;
  /** Quem combinou, pelo nome, no dia. */
  chefia: string;
  t: number;
  prazo: number;
  /** 'escolher': a chefia topou, falta dizer a meta. */
  estado: 'escolher' | 'andando' | 'cumprido' | 'promovido' | 'nao_cumprido' | 'sem_efeito';
  meta?: MetaPlano66;
  /** O que se tinha no dia do combinado (a meta é sempre contra isto). */
  antes: { desempenho: number; clima: number };
  /** O que o cartão mostrava na véspera da virada (é isto que a chefia confere, não o número já mexido pelo ano). */
  conta?: { t: number; ok: number; chance: number };
  /** A chefia já deu mais um ano, uma vez. */
  esticou?: boolean;
  fim?: { t: number; texto: string };
}
