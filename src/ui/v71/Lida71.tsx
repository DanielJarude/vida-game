/** VIDA 71 · qual tela: a casa dos outros, o prédio dos outros, ou o ano do mar e da terra. */
import { lidaDeCasa71, lidaDePredio71 } from '../../motor/sistemas/portas71';
import { TelaLidaAno71 } from './LidaAno71';
import { TelaLidaCasa71 } from './LidaCasa71';
import { TelaLidaPredio71 } from './LidaPredio71';
import type { Extras71, P71 } from './pecasPalco71';
import './oficio71.css';
import './lida71.css';

export const Lida71 = (p: P71 & { extras?: Extras71 }) => (lidaDeCasa71(p.vida) ? <TelaLidaCasa71 {...p} /> : lidaDePredio71(p.vida) ? <TelaLidaPredio71 {...p} /> : <TelaLidaAno71 {...p} />);
