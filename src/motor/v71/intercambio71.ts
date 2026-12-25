/** VIDA 71 · o intercâmbio, o seu e o de um filho. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Intercambio71 { desde: number }
export type OpIntercambio71 = { o: 'intercambio71'; acao: string };

const dispIntercambio71 = (_v: Vida, _op: OpIntercambio71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerIntercambio71 = (_v: Vida, _op: OpIntercambio71): string => '';
registrarExtra38(['intercambio71'], dispIntercambio71, fazerIntercambio71);
