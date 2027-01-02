/**
 * VIDA 77 · O SEGUNDO PRÊMIO de algumas conquistas: cortes de cabelo, bichos no abrigo e jeitos de nascer. Folha sem motor (a
 * tela Nascer e a de Conquistas leem daqui). Valem como as peças da 76: liberados no aparelho, para todas as vidas. Nada do
 * que já era livre ficou preso.
 */
import { CONQUISTAS76, type Conquistadas76 } from '../dados76/conquistas76';

export type TipoBonus77 = 'corte' | 'bicho' | 'nascer';
export interface Bonus77 { conquista: string; tipo: TipoBonus77; id: string; nome: string; oque: string }
const b = (conquista: string, tipo: TipoBonus77, id: string, nome: string, oque: string): Bonus77 => ({ conquista, tipo, id: `cq77_${id}`, nome, oque });

export const BONUS77: readonly Bonus77[] = [
  b('casar', 'corte', 'flores', 'Solto com coroa de flores', 'Comprido, com flores pequenas de orelha a orelha'),
  b('medalha', 'corte', 'raio', 'Batido com raio na lateral', 'Curto, com um raio riscado na máquina'),
  b('amizade', 'corte', 'contas', 'Tranças com contas douradas', 'Duas tranças, com contas de metal até a ponta'),
  b('espaco', 'corte', 'estrelas', 'Volumoso com presilhas de estrela', 'Três estrelas presas no alto'),
  b('bicho', 'bicho', 'meia_lua', 'Lua, a gata de três cores', 'Branca, laranja e preta, com o rabo peludo'),
  b('cedo', 'bicho', 'arlequim', 'Dominó, o cachorro malhado', 'Grande, branco, com manchas que ninguém repetiu'),
  b('fora_do_brasil', 'bicho', 'raposa', 'Canela, a cachorra que parece raposa', 'Pequena, cor de fogo, com a cauda enrolada'),
  b('cem', 'bicho', 'prata', 'Conde, o gato prateado', 'Cinza de pelo comprido e olho verde, que só senta em lugar alto'),
  b('neto', 'nascer', 'casa_cheia', 'Casa cheia', 'Nasça com três irmãos mais velhos em casa'),
  b('aposentar', 'nascer', 'bicho_de_casa', 'Um cachorro à espera', 'Nasça numa casa que já tem um cachorro novo'),
  b('milhao', 'nascer', 'caderneta', 'A caderneta', 'Nasça com uma poupança aberta em seu nome, para os 18 anos'),
  b('dez_vidas', 'nascer', 'padrinho', 'Padrinho ou madrinha', 'Nasça com alguém de fora da família que vai estar por perto')
];
const POR_ID = new Map(BONUS77.map(x => [x.id, x]));
export const ehBonus77 = (id: string | undefined): boolean => !!id && POR_ID.has(id);
export const bonus77 = (id: string): Bonus77 | undefined => POR_ID.get(id);
export const bonusDaConquista77 = (conquista: string): Bonus77 | undefined => BONUS77.find(x => x.conquista === conquista);
/** Os que este aparelho já liberou. */
export const bonusDe77 = (x: Conquistadas76 | undefined): string[] => BONUS77.filter(k => x?.[k.conquista]).map(k => k.id);
/** "Libera com: Sim" (o nome da conquista que abre este prêmio). */
export const conquistaDoBonus77 = (id: string): string => CONQUISTAS76.find(c => c.id === POR_ID.get(id)?.conquista)?.nome ?? '';
export const ONDE77: Record<TipoBonus77, string> = { corte: 'em Aparência, no cabelo', bicho: 'no abrigo de animais', nascer: 'na tela Nascer, em Família' };
export type Nascer77 = 'casa_cheia' | 'bicho_de_casa' | 'caderneta' | 'padrinho';

/** Os cortes: a base que já existe e o enfeite por cima (`ui/avatar/cabelos77`). */
export const CORTES_77: { id: string; nome: string; curto?: boolean; restrito?: boolean }[] = BONUS77.filter(x => x.tipo === 'corte').map(x => ({ id: x.id, nome: x.nome, ...(x.id === 'cq77_raio' ? { curto: true } : {}) }));
