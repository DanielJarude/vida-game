/**
 * Onde cada atividade junta gente (preenchido por `rotinas`, lido por `social` e `busca`). VIDA 12.6: num módulo sem
 * dependências — antes morava em `social`, e o ciclo rotinas → social → … → rotinas deixava o registro indefinido
 * conforme a ordem em que os módulos carregavam.
 */
import type { Vida } from '../tipos';
import type { Crenca14 } from '../dados14/crencas/crencas';
export const ROTINAS_SOCIAIS: Record<string, { onde: string; fluxo: number; amplitude: number }> = {};

/**
 * VIDA 68 · a comunidade de fé tem o nome da fé de quem vai: a mesquita, a sinagoga, o templo. O id segue `igreja` (saves).
 * As crenças preenchem `FE_DA_VIDA.de` (este arquivo é folha: importá-las daqui fecharia um ciclo de módulos).
 */
export const FE_DA_VIDA: { de?: (v: Vida) => Crenca14 } = {};
export const NOMES_DA_FE: Partial<Record<Crenca14, [nome: string, onde: string]>> = {
  islamismo: ['Frequentar a mesquita', 'na mesquita'], judaismo: ['Frequentar a sinagoga', 'na sinagoga'],
  hinduismo: ['Frequentar o templo', 'no templo'], budismo: ['Frequentar o templo', 'no templo'], espirita: ['Frequentar o centro espírita', 'no centro espírita']
};
export const feDaRotina = (v: Vida, id: string) => { const c = id === 'igreja' ? FE_DA_VIDA.de?.(v) : undefined; return c && NOMES_DA_FE[c] ? c : undefined; };
/** Onde a atividade reúne gente, para esta vida ("na mesquita"). */
export const ondeDaRotina = (v: Vida, id: string): string | undefined => { const c = feDaRotina(v, id); return (c && NOMES_DA_FE[c]?.[1]) ?? ROTINAS_SOCIAIS[id]?.onde; };
