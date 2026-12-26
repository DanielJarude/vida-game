/** VIDA 71 · os pacotes de trabalho longo, um por ofício. */
import type { Pacote71 } from './tipos';
import { BANCO71 } from './banco';
import { ESCRITORIO71 } from './escritorio';
import { FISCAL71 } from './fiscal';
import { IMOVEIS71 } from './imoveis';
import { JUDICIARIO71 } from './judiciario';
import { PESQUISA71 } from './pesquisa';
import { REPRESENTANTE71 } from './representante';
import { TESOURARIA71 } from './tesouraria';

export const PACOTES71: Pacote71[] = [IMOVEIS71, REPRESENTANTE71, ESCRITORIO71, BANCO71, TESOURARIA71, FISCAL71, JUDICIARIO71, PESQUISA71];
