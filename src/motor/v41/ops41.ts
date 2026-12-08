/** VIDA 41 · as ações novas (tipos só: o motor base não importa nada daqui em tempo de execução). */
import type { OpClube41 } from './clube/financas41';
import type { OpSocio41 } from './clube/socio41';
import type { OpTorcida41 } from './torcida/torcida41';
import type { OpTorcida51 } from './torcida/torcida51';
import type { OpPartido41 } from './politica/partido41';
import type { OpPoder41 } from './politica/poder41';
import type { OpMandato41 } from './politica/mandato41';

export type Ops41 = OpClube41 | OpSocio41 | OpTorcida41 | OpTorcida51 | OpPartido41 | OpPoder41 | OpMandato41;
