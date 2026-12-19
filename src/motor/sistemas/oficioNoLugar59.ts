/**
 * VIDA 59 · O OFÍCIO QUE O LUGAR TEM. O sorteio da ocupação da família lia só a classe e o país: a mãe saía "pescadora
 * artesanal" em Goiânia. O emprego do jogador já tinha a regra (`sistemas/trabalho`: "não há mar nem rio de pesca por
 * perto"); os parentes não.
 *
 * A troca é feita DEPOIS do sorteio, para o mesmo ofício da mesma classe em terra firme, sem mexer na sequência de
 * sorteios das vidas que já existem.
 */

import { ocupacao, type Ocupacao } from '../dados/ocupacoes';
import { pertoDaAgua } from '../dados/lugares';

/** O ofício sorteado, ou o equivalente em terra quando o lugar não tem água de pesca. */
export function oficioNoLugar59(oc: Ocupacao, municipioId: string | undefined): Ocupacao {
  if (oc.lugar !== 'agua' || !municipioId || pertoDaAgua(municipioId)) return oc;
  return ocupacao(oc.nivel <= 2 ? 'trabalhador_rural' : 'produtor_rural');
}
