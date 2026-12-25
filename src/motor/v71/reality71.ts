/** VIDA 71 · os três programas novos do reality (cozinha, ilha e música). */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Reality71 { desde: number }
export type OpReality71 = { o: 'reality71'; acao: string };

const dispReality71 = (_v: Vida, _op: OpReality71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerReality71 = (_v: Vida, _op: OpReality71): string => '';
registrarExtra38(['reality71'], dispReality71, fazerReality71);
