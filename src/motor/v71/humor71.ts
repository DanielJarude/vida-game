/** VIDA 71 · a carreira de humor. */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Humor71 { desde: number }
export type OpHumor71 = { o: 'humor71'; acao: string };

const dispHumor71 = (_v: Vida, _op: OpHumor71): Veredito => bloqueio('impossivel', 'Isso ainda não está disponível.');
const fazerHumor71 = (_v: Vida, _op: OpHumor71): string => '';
registrarExtra38(['humor71'], dispHumor71, fazerHumor71);
