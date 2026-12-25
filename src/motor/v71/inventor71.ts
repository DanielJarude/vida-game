/** VIDA 71 · a oficina do inventor. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Inventor71 { desde: number }
export type OpInventor71 = { o: 'inventor71'; acao: string };

const dispInventor71 = (_v: Vida, _op: OpInventor71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerInventor71 = (_v: Vida, _op: OpInventor71): string => '';
registrarExtra38(['inventor71'], dispInventor71, fazerInventor71);
