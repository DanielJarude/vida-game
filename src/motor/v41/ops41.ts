/** VIDA 41 · as ações novas (tipos só: o motor base não importa nada daqui em tempo de execução). */
import type { OpClube41 } from './clube/financas41';
import type { OpSocio41 } from './clube/socio41';
import type { OpTorcida41 } from './torcida/torcida41';

export type Ops41 = OpClube41 | OpSocio41 | OpTorcida41;
