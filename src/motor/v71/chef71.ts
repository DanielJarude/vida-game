/** VIDA 71 · o chef e o restaurante. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Chef71 { desde: number }
export type OpChef71 = { o: 'chef71'; acao: string };

const dispChef71 = (_v: Vida, _op: OpChef71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerChef71 = (_v: Vida, _op: OpChef71): string => '';
registrarExtra38(['chef71'], dispChef71, fazerChef71);
