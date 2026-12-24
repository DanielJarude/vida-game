/**
 * VIDA 42 · o que o esporte e a arte usam igual: o estado da carreira, os nomes, o ano, o livro e os efeitos.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { anoDe } from '../tempo';
import { paisDaVida } from '../mundo/vida';
import { sortearNome, sortearSobrenome } from '../dados/nomes';
import type { Carreira42, Pessoa42 } from './tipos42';

export const ano42 = (v: Vida) => anoDe(v.t);
/** O ano da temporada que está sendo vivida (a que fecha no próximo "Viver mais um ano" — a regra do motor, `temporadaCorrente`). */
export const anoTemporada42 = (v: Vida) => anoDe(v.t + 6);
/** O ano da temporada que fecha agora (o gancho do ano roda depois do relógio andar 12 meses). */
export const anoQueFecha42 = (v: Vida) => anoDe(v.t - 6);

export function c42De(v: Vida): Carreira42 {
  return (v.c42 ??= { mesa: [], arcos: {}, vistos: {}, marcas: [] });
}

/** Um nome do lugar e da época, estável pela semente. */
export function nome42(v: Vida, semente: string, idadeAprox = 30, genero?: 'masculino' | 'feminino'): string {
  const r = rngDe(v.id, 'c42_nome', semente);
  const pais = paisDaVida(v);
  const g = genero ?? (r.chance(0.5) ? 'masculino' : 'feminino');
  return `${sortearNome(r, g, ano42(v) - idadeAprox - r.int(-6, 6), pais)} ${sortearSobrenome(r, pais, undefined, g)}`;
}

export function pessoa42(v: Vida, semente: string, papel: string, idadeAprox: number, genero?: 'masculino' | 'feminino', traco?: string): Pessoa42 {
  const r = rngDe(v.id, 'c42_pessoa', semente);
  return { id: `p42_${semente}`, nome: nome42(v, semente, idadeAprox, genero), papel, relacao: 45 + r.int(0, 15), desde: v.t, ...(traco ? { traco } : {}) };
}

export const vivos42 = (g: Pessoa42[]) => g.filter(p => p.saiu === undefined);

export const mudar = (x: number, d: number) => Math.round(clamp(x + d));

/** O nome do mês (para o calendário). */
export const MES42 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** Uma marca que fica na carreira (a lista curta da tela "o que ficou"). */
export function marca42(v: Vida, texto: string): void {
  const c = c42De(v);
  c.marcas.push({ ano: ano42(v), texto });
  if (c.marcas.length > 40) c.marcas.splice(0, c.marcas.length - 40);
}

/** Uma vez por ano: a ação de grupo `k` já foi feita neste ano? */
export const feitaNoAno = (feitas: Record<string, number>, k: string, ano: number) => feitas[k] === ano;

export const sigmoide = (x: number) => 1 / (1 + Math.exp(-x));
