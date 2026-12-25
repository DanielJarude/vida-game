/** VIDA 71 · as expedições de arqueologia. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Arqueologia71 { desde: number }
export type OpArqueologia71 = { o: 'arqueologia71'; acao: string };

const dispArqueologia71 = (_v: Vida, _op: OpArqueologia71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerArqueologia71 = (_v: Vida, _op: OpArqueologia71): string => '';
registrarExtra38(['arqueologia71'], dispArqueologia71, fazerArqueologia71);
