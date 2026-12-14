/** VIDA 53: as ações dos sistemas da versão 53 (passam por `personalizar`, como as das versões 38 em diante). */
import type { OpGaragem53 } from './garagem53';
import type { OpSelecao53 } from './tecnico/selecao53';
import type { OpPasta53 } from './politica/pastas53';
import type { OpLaco53 } from './laco/laco53';
import type { OpDentro53 } from './politica/partido53';

export type Ops53 = OpGaragem53 | OpSelecao53 | OpPasta53 | OpDentro53 | OpLaco53;
