/**
 * VIDA 71 · A LIDA: o trabalho em andamento de quem cuida, limpa, guarda porta, pesca, planta ou aconselha quem planta.
 * Um campo (`v.lida71`) e uma ação para a família; cada grupo tem o seu motor e a sua tela.
 */
import type { Vida } from '../tipos';
import type { Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { dispLidaAno71, fazerLidaAno71, type LidaAno71, type OpLidaAno71 } from './lidaAno71';
import { dispLidaCasa71, fazerLidaCasa71, type LidaCasa71, type OpLidaCasa71 } from './lidaCasa71';
import { dispLidaPredio71, fazerLidaPredio71, type LidaPredio71, type OpLidaPredio71 } from './lidaPredio71';

export interface Lida71 { casa?: LidaCasa71; predio?: LidaPredio71; ano?: LidaAno71 }
export type AcaoLida71 = OpLidaCasa71 | OpLidaPredio71 | OpLidaAno71;

registrarExtra38(['lida71'],
  (v: Vida, op: AcaoLida71): Veredito => (op.de === 'casa' ? dispLidaCasa71(v, op) : op.de === 'predio' ? dispLidaPredio71(v, op) : dispLidaAno71(v, op)),
  (v: Vida, op: AcaoLida71): string => (op.de === 'casa' ? fazerLidaCasa71(v, op) : op.de === 'predio' ? fazerLidaPredio71(v, op) : fazerLidaAno71(v, op)));
