/** VIDA 44 · as operações da vida pessoal (entram em `personalizar`). */
import type { OpCriacao44 } from './criacao/criacaoOps44';
import type { OpLaco44 } from './laco/lacoOps44';
import type { OpTravessia44 } from './travessia/travessiaOps44';

export type Ops44 = OpCriacao44 | OpLaco44 | OpTravessia44;
