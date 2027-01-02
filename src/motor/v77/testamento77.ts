/** VIDA 77: quando o testamento aparece. A parte de Pessoas e o caminho em Dinheiro usam a mesma regra. */
import type { Vida } from '../tipos';
import { idade } from '../nucleo';

export const temTestamento77 = (v: Vida): boolean => idade(v) >= 50 || (idade(v) >= 18 && !!v.familia57?.testamento);
