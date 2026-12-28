/** VIDA 74: o conteúdo carregado (cada tipo de empresa é um pacote) e o que é comum a todas: a vida das pessoas. */
import type { Eco74, Linha74 } from './formato74';

export interface Vida74 { txt: string; ops: Linha74[] }
export interface Comum74 { vida: Vida74[]; gestos: Linha74[]; duplas: Linha74[]; papo: string[]; folga: string[] }
const ECO = new Map<string, Eco74>();
let comum: Comum74 | undefined;
export const registrarEco74 = (e: Eco74): void => { ECO.set(e.tipo, e); };
export const registrarComum74 = (c: Comum74): void => { comum = c; };
export const eco74 = (tipo: string): Eco74 | undefined => (comum ? ECO.get(tipo) : undefined);
export const comum74 = (): Comum74 => comum!;
