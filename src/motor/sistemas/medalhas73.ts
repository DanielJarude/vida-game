/** VIDA 73 — as medalhas que não são da carreira de atleta. Folha: só tipos e o calendário (os conteúdos e a escola importam daqui). */
import type { Vida } from '../tipos';
import { anoDe } from '../tempo';

/** A medalha de fora do esporte profissional (a olimpíada da escola, o torneio da infância): vai para a galeria. Uma por nome, metal e ano. */
export function ganharMedalha73(v: Vida, nome: string, metal: string, onde?: string, ano = anoDe(v.t)): void {
  const m = /ouro|prata|bronze/.exec(metal)?.[0] as 'ouro' | 'prata' | 'bronze' | undefined;
  if (!m) return;
  const xs = (v.medalhas73 ??= []);
  if (!xs.some(x => x.nome === nome && x.ano === ano && x.metal === m)) xs.push({ nome, ano, metal: m, ...(onde ? { onde } : {}) });
}
export const OLIMPIADA_DA_ESCOLA73 = 'Olimpíada de matemática';
/** As vidas salvas: a medalha da olimpíada que ficou só na vivência da escola entra na lista (uma vez). */
export function normalizarMedalhas73(v: Vida): void {
  if (v.medalhas73) return;
  for (const x of v.educacao?.vivencias ?? []) if (x.tipo === 'olimpiada' && /^medalha/.test(x.feito ?? '')) ganharMedalha73(v, OLIMPIADA_DA_ESCOLA73, /ouro|prata/.exec(x.feito!)?.[0] ?? 'bronze', undefined, anoDe(x.tFim ?? x.t));
}
