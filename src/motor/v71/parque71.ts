/** VIDA 71 · o parque de diversões (o estado do parque mora em `Empresa.setor.parque71`). */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Parque71 { desde: number }
export type OpParque71 = { o: 'parque71'; acao: string };

const dispParque71 = (_v: Vida, _op: OpParque71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerParque71 = (_v: Vida, _op: OpParque71): string => '';
registrarExtra38(['parque71'], dispParque71, fazerParque71);
