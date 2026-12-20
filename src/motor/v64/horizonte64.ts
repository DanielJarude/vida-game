/**
 * VIDA 64 · O HORIZONTE: só as metas que o jogador escolheu. Os portões (seleção de astronautas, aposentadoria, fama)
 * ocupavam a coluna do Hoje ano após ano, sem o jogador ter pedido. Agora cada um é "seguir" (entra no Horizonte) ou
 * "não me interessa" (aposenta o tema); o que não foi escolhido fica numa lista recolhida de metas possíveis.
 * O estado mora em `v.fatos` (sem campo novo no save).
 */
import type { Vida } from '../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { escrever } from '../nucleo';

export type OpHorizonte64 = 'seguir' | 'dispensar' | 'voltar';
const SEGUE = (id: string) => `hz64_seguir:${id}`;
const NAO = (id: string) => `hz64_nao:${id}`;

export const seguindoNoHorizonte64 = (v: Vida, id: string): boolean => !!v.fatos[SEGUE(id)];
export const dispensadoDoHorizonte64 = (v: Vida, id: string): boolean => !!v.fatos[NAO(id)];

export function dispHorizonte64(v: Vida, id: string, op: OpHorizonte64): Veredito {
  if (!id) return bloqueio('impossivel', 'Qual meta?');
  if (op === 'seguir' && seguindoNoHorizonte64(v, id)) return bloqueio('incompativel', 'Você já segue esta meta.');
  if (op === 'dispensar' && dispensadoDoHorizonte64(v, id)) return bloqueio('incompativel', 'Esta meta já foi deixada de lado.');
  if (op === 'voltar' && !seguindoNoHorizonte64(v, id) && !dispensadoDoHorizonte64(v, id)) return bloqueio('incompativel', 'Esta meta já está entre as possíveis.');
  return PERMITIDO;
}

export function fazerHorizonte64(v: Vida, id: string, op: OpHorizonte64, nome = 'a meta'): string {
  delete v.fatos[SEGUE(id)]; delete v.fatos[NAO(id)];
  if (op === 'seguir') { v.fatos[SEGUE(id)] = v.t; escrever(v, { texto: `Passou a ter no horizonte: ${nome}.`, relevancia: 'cotidiano', tema: 'escolha', escolha: true }); return `${nome}: agora está no seu Horizonte.`; }
  if (op === 'dispensar') { v.fatos[NAO(id)] = v.t; return `${nome}: deixada de lado. O jogo não volta a ela no Hoje.`; }
  return `${nome}: de volta entre as metas possíveis.`;
}
