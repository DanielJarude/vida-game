/** VIDA 71 · as duas casas dos filhos de pais separados. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Casas71 { desde: number }
export type OpCasas71 = { o: 'casas71'; acao: string };

const dispCasas71 = (_v: Vida, _op: OpCasas71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerCasas71 = (_v: Vida, _op: OpCasas71): string => '';
registrarExtra38(['casas71'], dispCasas71, fazerCasas71);
