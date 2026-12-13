/** VIDA 53: as ações dos sistemas da versão 53 (passam por `personalizar`, como as das versões 38 em diante). */
import type { OpGaragem53 } from './garagem53';
import type { OpSelecao53 } from './tecnico/selecao53';

export type Ops53 = OpGaragem53 | OpSelecao53;
