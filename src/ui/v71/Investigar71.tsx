/** VIDA 71 · qual tela: a pasta de quem investiga a bancada de quem faz o laudo ou a noite de quem faz plantão. */
import { oficioDoPlantao71, portaLaudo71 } from '../../motor/sistemas/portas71';
import { TelaInquerito71 } from './Inquerito71';
import { TelaLaudo71 } from './Laudo71';
import { TelaPlantao71 } from './Plantao71';
import type { Extras71, P71 } from './pecasPalco71';

export const Investigar71 = (p: P71 & { extras?: Extras71 }) => (portaLaudo71(p.vida) ? <TelaLaudo71 {...p} /> : oficioDoPlantao71(p.vida) ? <TelaPlantao71 {...p} /> : <TelaInquerito71 {...p} />);
