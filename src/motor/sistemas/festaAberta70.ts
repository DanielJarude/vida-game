/**
 * VIDA 70 · a festa que uma decisão já pagou (folha: o conteúdo escreve, `v70/festa70` lê). As bodas, os quinze anos e o
 * casamento do filho pagam a festa na decisão; aqui a verba fica guardada para a lista, o lugar e as mesas. Assim nada é
 * cobrado duas vezes: só sai do bolso o que passar dela.
 */
import type { Vida } from '../tipos';

export type Motivo70 = 'quinze' | 'meus15' | 'filho' | 'bodas' | 'bodas_pais' | 'turma' | 'aniversario' | 'formatura' | 'casa' | 'nada';
export interface FestaAberta70 { motivo: Motivo70; quem?: string; verba: number; t: number }
export function abrirFesta70(v: Vida, motivo: Motivo70, verba: number, quem?: string): void {
  v.festa70 = { ...(v.festa70 ?? { desde: v.t, passadas: [], vistas: [] }), aberta: { motivo, quem, verba: Math.max(0, Math.round(verba)), t: v.t } };
}
