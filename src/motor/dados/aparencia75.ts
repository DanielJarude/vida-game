/** VIDA 75 — mais cortes. Escolha de visual (grátis, fora dos genes), com desenho próprio (`ui/avatar/cabelos`). Puro. */
import { PRESOS_73 } from './aparencia73';

export const CORTES_75: { id: string; nome: string; curto?: boolean; restrito?: boolean }[] = [
  { id: 'espetado', nome: 'Espetado (com gel)', curto: true },
  { id: 'topete_lado', nome: 'Topete jogado de lado', curto: true },
  { id: 'two_block', nome: 'Franja cheia, lados batidos', curto: true },
  { id: 'executivo', nome: 'Executivo (risca funda, lados baixos)', curto: true },
  { id: 'moicano_crespo', nome: 'Moicano de cachos com degradê', curto: true },
  { id: 'franja_lado', nome: 'Franja comprida de lado', curto: true },
  { id: 'joaozinho_longo', nome: 'Joãozinho comprido', curto: true },
  { id: 'locs_curtos', nome: 'Dreads curtos, lados batidos', curto: true },
  { id: 'pontas_fora', nome: 'Pontas viradas para fora (anos 60)' },
  { id: 'esvoacante', nome: 'Esvoaçante (anos 70)' },
  { id: 'chanel_cheio', nome: 'Chanel arredondado, risca de lado' },
  { id: 'black_risca', nome: 'Black com risca de lado' },
  { id: 'princesa', nome: 'Princesa (mechas no queixo, longo atrás)' },
  { id: 'de_lado', nome: 'Longo, todo para um lado' },
  { id: 'puff', nome: 'Puff alto (o black preso)' },
  { id: 'dois_puffs', nome: 'Dois puffs' },
  { id: 'rabo_baixo', nome: 'Rabo baixo, risca no meio' },
  { id: 'rabo_lateral', nome: 'Rabo de lado' },
  { id: 'rabo_bolhas', nome: 'Rabo em gomos' },
  { id: 'duas_trancas', nome: 'Duas tranças soltas' },
  { id: 'tranca_coroa', nome: 'Trança em coroa' },
  { id: 'trancas_coque', nome: 'Tranças finas presas no alto' },
  { id: 'coque_bailarina', nome: 'Coque alto (bem puxado)' },
  { id: 'laco', nome: 'Meio preso com laço' }
];
export const PRESOS_75 = ['locs_curtos', 'puff', 'dois_puffs', 'rabo_baixo', 'rabo_lateral', 'rabo_bolhas', 'duas_trancas', 'tranca_coroa', 'trancas_coque', 'coque_bailarina', 'laco'];
/** O comprimento (a tela separa os cortes por ele). O que não é curto, preso nem longo é médio. */
export type GrupoDeCorte75 = 'curto' | 'medio' | 'longo' | 'preso';
const PRESOS = new Set(['rabo', 'coque', 'meio_preso', 'dois_coques', 'maria_chiquinha', 'coque_samurai', 'coque_baixo', 'bantu', 'trancas', 'locs', 'nago', ...PRESOS_73, ...PRESOS_75]);
const LONGOS = new Set(['longo_liso', 'longo_ondulado', 'cacheado_longo', 'longo_franja', 'longo_camadas', 'longo_franja_camadas', 'extra_longo', 'wolf', 'esvoacante', 'princesa', 'de_lado', 'shag', 'mullet']);
export const grupoDoCorte75 = (c: { id: string; curto?: boolean }): GrupoDeCorte75 => PRESOS.has(c.id) ? 'preso' : c.curto ? 'curto' : LONGOS.has(c.id) ? 'longo' : 'medio';
