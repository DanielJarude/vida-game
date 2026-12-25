/** VIDA 71 · a adolescência: a turma, a casa e o festival. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Jovem71 { desde: number }
export type OpJovem71 = { o: 'jovem71'; acao: string };

const dispJovem71 = (_v: Vida, _op: OpJovem71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerJovem71 = (_v: Vida, _op: OpJovem71): string => '';
registrarExtra38(['jovem71'], dispJovem71, fazerJovem71);
