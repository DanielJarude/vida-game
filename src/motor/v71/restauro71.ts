/** VIDA 71 · a restauração do carro e da moto antigos. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Restauro71 { desde: number }
export type OpRestauro71 = { o: 'restauro71'; acao: string };

const dispRestauro71 = (_v: Vida, _op: OpRestauro71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerRestauro71 = (_v: Vida, _op: OpRestauro71): string => '';
registrarExtra38(['restauro71'], dispRestauro71, fazerRestauro71);
