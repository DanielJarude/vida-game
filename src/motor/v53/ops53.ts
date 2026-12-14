/** VIDA 53: as ações dos sistemas da versão 53 (passam por `personalizar`, como as das versões 38 em diante). */
import type { OpGaragem53 } from './garagem53';
import type { OpSelecao53 } from './tecnico/selecao53';
import type { OpPasta53 } from './politica/pastas53';
import type { OpLaco53 } from './laco/laco53';
import type { OpDentro53 } from './politica/partido53';
import type { OpObra53 } from './arte/obra53';
import type { OpBicho53 } from './bicho/bicho53';
import type { OpCarnaval53 } from './carnaval/carnaval53';
import type { OpAstro53 } from './espaco/astronauta53';

export type Ops53 = OpGaragem53 | OpSelecao53 | OpPasta53 | OpDentro53 | OpLaco53 | OpObra53 | OpBicho53 | OpCarnaval53 | OpAstro53;
