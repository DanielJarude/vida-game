/**
 * VIDA 60: os tipos das ações da 59 (só tipos, para o despacho de `sistemas/personalizacao` não importar os módulos e
 * fechar um ciclo). A 59 registrou as três ações e não as deixou no tipo nem na rota do despacho; a tela não abria.
 */
import type { OpCrise59 } from './crise59';
import type { OpFamilia59 } from './familia59';
import type { OpOnibus59 } from './onibus59';

export type Ops59 = OpCrise59 | OpFamilia59 | OpOnibus59;
