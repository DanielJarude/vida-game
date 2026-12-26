/**
 * VIDA 71 · INVESTIGAR E GUARDAR: o trabalho em andamento de quem é da polícia, um campo (`v.investigar71`) e uma ação para a família.
 * Cada ofício tem o seu motor e a sua tela: o inquérito (`inquerito71`), o laudo (`laudo71`) e o plantão (`plantao71`).
 */
import type { Vida } from '../tipos';
import type { Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { dispInquerito71, fazerInquerito71, type Inquerito71, type OpInquerito71 } from './inquerito71';
import { dispPlantao71, fazerPlantao71, type OpPlantao71, type Plantao71 } from './plantao71';
import { dispLaudo71, fazerLaudo71, type Bancada71, type OpLaudo71 } from './laudo71';

export interface Investigar71 { inq?: Inquerito71; lau?: Bancada71; pla?: Plantao71 }
export type OpInvestigar71 = OpInquerito71 | OpLaudo71 | OpPlantao71;

registrarExtra38(['investigar71'],
  (v: Vida, op: OpInvestigar71): Veredito => (op.de === 'inq' ? dispInquerito71(v, op) : op.de === 'pla' ? dispPlantao71(v, op) : dispLaudo71(v, op)),
  (v: Vida, op: OpInvestigar71): string => (op.de === 'inq' ? fazerInquerito71(v, op) : op.de === 'pla' ? fazerPlantao71(v, op) : fazerLaudo71(v, op)));
