/** VIDA 55 · o que passou e os sistemas não guardavam. Folha (só tipos e o calendário): as empresas, lá embaixo, escrevem aqui. */
import type { Empresa, Vida } from '../../tipos';
import type { Obra53 } from '../../v53/arte/tiposObra53';
import { anoDe } from '../../tempo';

export interface Passado55 {
  /** As obras dos ofícios de antes (`obra53` guarda só a do ofício de agora). */
  obras?: (Obra53 & { ate: number })[];
  /** As carreiras do crime que a pessoa largou, com o degrau a que chegou. */
  crime?: { id: string; degrau: number; trabalhos: number; desde: number; ate: number }[];
  /** As empresas vendidas, fechadas ou falidas. */
  empresas?: { nome: string; de: number; ate: number; como: string; pico: number }[];
}

export const passado55 = (v: Vida): Passado55 => (v.passado55 ??= {});

export function guardarEmpresa55(v: Vida, e: Empresa, como: string): void {
  (passado55(v).empresas ??= []).push({ nome: e.nome, de: anoDe(e.tInicio), ate: anoDe(v.t), como, pico: Math.round(Math.max(e.marco40 ?? 0, e.avaliacao ?? 0)) });
}
