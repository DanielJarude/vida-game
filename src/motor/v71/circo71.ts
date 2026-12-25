/** VIDA 71 · o circo e a mágica. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Circo71 { desde: number }
export type OpCirco71 = { o: 'circo71'; acao: string };

const dispCirco71 = (_v: Vida, _op: OpCirco71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerCirco71 = (_v: Vida, _op: OpCirco71): string => '';
registrarExtra38(['circo71'], dispCirco71, fazerCirco71);
