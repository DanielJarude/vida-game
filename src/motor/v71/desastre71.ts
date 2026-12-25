/** VIDA 71 · o desastre de perto, da véspera à rua de depois. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Desastre71 { desde: number }
export type OpDesastre71 = { o: 'desastre71'; acao: string };

const dispDesastre71 = (_v: Vida, _op: OpDesastre71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerDesastre71 = (_v: Vida, _op: OpDesastre71): string => '';
registrarExtra38(['desastre71'], dispDesastre71, fazerDesastre71);
