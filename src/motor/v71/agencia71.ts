/** VIDA 71 · a agência de detetives. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Agencia71 { desde: number }
export type OpAgencia71 = { o: 'agencia71'; acao: string };

const dispAgencia71 = (_v: Vida, _op: OpAgencia71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerAgencia71 = (_v: Vida, _op: OpAgencia71): string => '';
registrarExtra38(['agencia71'], dispAgencia71, fazerAgencia71);
