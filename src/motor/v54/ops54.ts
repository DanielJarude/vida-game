/**
 * VIDA 54 · as operações da versão (só os tipos: o pacote-base do motor não importa os módulos, que se registram em
 * `sistemas/extras38` quando a interface carrega `extrasCarregar54`).
 */
import type { OpTorcida54 } from './torcida/torcida54';

/** A Justiça (juiz, promotor, defensor) e o empresário de atletas: `o` e os campos de cada ação. */
export type OpJustica54 = { o: 'justica54'; acao: string; id?: string; escolha?: string };
export type OpEmpresario54 = { o: 'empresario54'; acao: string; id?: string; escolha?: string; clube?: string };

export type Ops54 = OpTorcida54 | OpJustica54 | OpEmpresario54;
