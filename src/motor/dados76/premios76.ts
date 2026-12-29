/** VIDA 76 · AS PEÇAS DAS CONQUISTAS como o jogo as vende: o guarda-roupa, as joias, a casa, os veículos e o estúdio. O nome e a frase vêm de `conquistas76`. */
import type { ItemEstilo } from '../dados/estilo';
import type { Coisa } from '../dados/coisas';
import type { DesenhoDeTatuagem } from '../dados/tatuagens';
import { conquistaDoPremio76 } from './conquistas76';

const de = (id: string) => { const p = conquistaDoPremio76(`cq76_${id}`)!.premio; return { id: p.id, nome: p.nome, descricao: `${p.oque}.` }; };
type Lugar = ItemEstilo['lugar'];
const veste = (id: string, lugar: Lugar, preco: number, nivel: number, estilos: string[], ocasioes: ItemEstilo['ocasioes'], x: Partial<ItemEstilo> = {}): ItemEstilo =>
  ({ ...de(id), categoria: lugar && ['bolsa', 'pulso', 'pulseira', 'anel', 'joia'].includes(lugar) ? 'acessorio' : 'roupa', lugar, preco, nivel, estilos, ocasioes, exclusivo70: true, ...x });

export const ITENS_ESTILO_76: readonly ItemEstilo[] = [
  veste('primeira_vida', 'tronco', 89, 2, ['casual', 'streetwear'], ['dia', 'estudo']),
  veste('primeira_morte', 'casaco', 1490, 4, ['elegante', 'vintage'], ['evento', 'encontro']),
  veste('segunda_vida', 'pes', 540, 3, ['esportivo', 'casual'], ['dia', 'esporte']),
  veste('fora_do_brasil', 'bolsa', 420, 3, ['casual', 'streetwear'], ['dia', 'estudo']),
  veste('outra_epoca', 'tronco', 390, 3, ['vintage', 'tradicional'], ['dia', 'encontro']),
  veste('dezoito', 'casaco', 460, 3, ['casual', 'rock', 'streetwear'], ['dia', 'festa']),
  veste('sessenta', 'tronco', 260, 2, ['casual', 'regional'], ['dia', 'festa']),
  veste('namoro', 'pulseira', 60, 1, ['casual', 'alternativo'], ['dia', 'encontro']),
  veste('casar', 'anel', 2400, 4, ['elegante', 'vintage'], ['evento', 'encontro']),
  veste('neto', 'casaco', 340, 3, ['tradicional', 'casual'], ['dia', 'encontro']),
  veste('bodas', 'pulso', 6800, 4, ['elegante', 'vintage'], ['evento', 'encontro'], { luxo: true }),
  veste('amizade', 'pulseira', 180, 2, ['alternativo', 'casual'], ['dia', 'encontro']),
  veste('primeiro_emprego', 'bolsa', 190, 2, ['casual', 'urbano'], ['trabalho', 'dia']),
  veste('faculdade', 'casaco', 890, 4, ['social', 'elegante'], ['trabalho', 'evento']),
  veste('doutorado', 'casaco', 1650, 4, ['elegante', 'tradicional'], ['evento', 'trabalho']),
  veste('intercambio', 'casaco', 480, 3, ['esportivo', 'urbano'], ['dia', 'esporte']),
  veste('topo', 'corpo', 7900, 5, ['social', 'luxuoso', 'elegante'], ['trabalho', 'evento'], { luxo: true, visual: { roupa: 'social' } }),
  veste('empresa', 'corpo', 310, 2, ['casual', 'urbano'], ['trabalho', 'dia']),
  veste('aposentar', 'pes', 79, 1, ['casual'], ['dia']),
  veste('milhao', 'joia', 18500, 5, ['hiphop', 'luxuoso'], ['festa', 'evento'], { luxo: true, visual: { joia: 'corrente' } }),
  veste('nome_limpo', 'tronco', 220, 3, ['social', 'minimalista'], ['trabalho', 'evento']),
  veste('virada', 'pes', 760, 4, ['elegante', 'vintage'], ['trabalho', 'evento']),
  veste('medalha', 'tronco', 690, 4, ['esportivo'], ['esporte', 'dia']),
  veste('mundial', 'tronco', 580, 3, ['esportivo', 'streetwear'], ['dia', 'esporte']),
  veste('filme', 'casaco', 720, 3, ['urbano', 'alternativo'], ['trabalho', 'dia']),
  veste('fama', 'corpo', 24000, 6, ['luxuoso', 'elegante'], ['evento', 'festa'], { luxo: true, visual: { roupa: 'elegante' } }),
  veste('espaco', 'casaco', 1980, 4, ['urbano', 'streetwear'], ['dia', 'evento']),
  veste('cinco_paises', 'bolsa', 150, 2, ['streetwear', 'casual'], ['dia', 'festa']),
  veste('morar_fora', 'casaco', 520, 3, ['regional', 'tradicional'], ['dia', 'evento']),
  veste('depois_da_prisao', 'pes', 430, 3, ['casual', 'urbano'], ['dia', 'trabalho']),
  veste('todos_desafios', 'pulso', 9900, 5, ['elegante', 'vintage'], ['evento', 'dia'], { luxo: true })
];

const daCasa = (id: string, artigo: 'o' | 'a', preco: number, nivel: Coisa['nivel'], lazer: number): Coisa => ({ ...de(id), artigo, loja: 'casa', preco, vida: 40, idadeMin: 18, nivel, lazer, daCasa: true });
export const COISAS_76: readonly Coisa[] = [
  daCasa('dez_vidas', 'a', 3200, 4, 1), daCasa('quinhentos_anos', 'o', 4900, 4, 1), daCasa('oitenta', 'a', 1700, 3, 1), daCasa('cem', 'a', 3900, 4, 1),
  daCasa('filho', 'o', 280, 2, 1), daCasa('empresa_vinte', 'o', 1900, 3, 1), daCasa('casa_propria', 'o', 140, 1, 0.5)
];

const tinta = (id: string, estilo: DesenhoDeTatuagem['estilo'], proporcao = 1): DesenhoDeTatuagem => ({ ...de(id), estilo, tamanho: 2, tamanhos: [1, 2, 3], colorida: true, proporcao });
export const DESENHOS_76: readonly DesenhoDeTatuagem[] = [
  tinta('cinco_vidas', 'tradicional', 1.3), tinta('cedo', 'neotradicional'), tinta('adotar', 'fine_line', 1.4), tinta('bicho', 'minimalista', 0.8),
  tinta('obra', 'neotradicional'), tinta('vinte_paises', 'tradicional'), tinta('pandemia', 'fine_line', 0.8), tinta('reerguer', 'oriental', 0.8)
];
