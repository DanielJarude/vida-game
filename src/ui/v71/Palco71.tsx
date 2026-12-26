/**
 * VIDA 71 · O TRABALHO DE QUEM VIVE DO PALCO, DO SET, DA LONA, DA COZINHA, DA ESCAVAÇÃO, DA AGÊNCIA OU DA CASA DOS OUTROS: uma fila só de partes. Primeiro as do ofício (as noites,
 * o cardápio, a trupe); depois "O emprego" (o crachá, os casos, o que falta) e "Dia a dia" (o que dá para fazer, a trajetória).
 */
import type { ReactNode } from 'react';
import { ofForno71, oficioDoAtor71, oficioDoCirco71, oficioDoDiretor71, oficioDoHumor71, ofTurma71, portaAgencia71, portaArqueologia71, portaAtelie71, portaEscritorio71, portaInvestigar71, portaLida71 } from '../../motor/sistemas/portas71';
import { Detetive70 } from '../v70/Detetive70';
import { Arqueologia71 } from './Arqueologia71';
import { Atelie71 } from './Atelie71';
import { Ator71 } from './Ator71';
import { Chef71 } from './Chef71';
import { Circo71 } from './Circo71';
import { Diretor71 } from './Diretor71';
import { Escritorio71 } from './Escritorio71';
import { Forno71 } from './Forno71';
import { Humor71 } from './Humor71';
import { Investigar71 } from './Investigar71';
import { Turma71 } from './Turma71';
import { Lida71 } from './Lida71';
import type { Extra71, Extras71, P71 } from './pecasPalco71';


export function Palco71({ vida, agir, ver }: P71 & { ver: (p: Extra71) => ReactNode }) {
  const casos = (vida.vp44?.ofi?.casos ?? []).filter(c => !c.feito).length, emp = vida.trabalho.atual?.contrato === 'clt';
  const extras: Extras71 = [
    { id: 'emprego', rotulo: emp ? 'O emprego' : 'O ofício', oque: 'O contrato e o que o ano pediu', conta: casos, ver: () => ver('emprego') },
    { id: 'dia', rotulo: 'Dia a dia', oque: 'O que dá para fazer, e por onde você passou', ver: () => ver('dia') }
  ];
  const T = portaLida71(vida) ? Lida71 : portaEscritorio71(vida) ? Escritorio71 : portaAtelie71(vida) ? Atelie71 : ofTurma71(vida) ? Turma71 : ofForno71(vida) ? Forno71 : oficioDoAtor71(vida) ? Ator71 : oficioDoDiretor71(vida) ? Diretor71 : oficioDoHumor71(vida) ? Humor71 : oficioDoCirco71(vida) ? Circo71 : portaArqueologia71(vida) ? Arqueologia71 : portaAgencia71(vida) ? Detetive70 : portaInvestigar71(vida) ? Investigar71 : Chef71;
  return <T vida={vida} agir={agir} extras={extras} />;
}
