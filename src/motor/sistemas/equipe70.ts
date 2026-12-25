/**
 * VIDA 70 · quem trabalha na casa, só a leitura (folha). A conta do mês, a conta da babá (59) e a da cuidadora leem daqui
 * para a mesma pessoa nunca ser paga duas vezes; quem mexe é `v70/padrao70`.
 */
import type { Vida } from '../tipos';

/** Alguém contratado direto (não por uma conta antiga) já cuida desta pessoa? */
export const cuidaDe70 = (v: Vida, pessoaId: string, funcao: 'baba' | 'cuidador'): boolean =>
  !!v.padrao70?.equipe?.some(e => e.funcao === funcao && e.quem === pessoaId && !e.conta);
