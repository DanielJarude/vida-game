/**
 * VIDA 59 · a família da casa, só a leitura e o estado (folha: importa apenas o núcleo). O conteúdo e as ações leem
 * daqui; quem registra operações e ganchos é `v59/familia59` e `v59/crise59`, carregados por `extrasCarregar59`. A
 * separação existe para o conteúdo não puxar, ao ser importado, módulos que se registram em sistemas ainda não prontos.
 */
import type { Pessoa, Vida } from '../tipos';
import { idadePessoa, parceiro, vinculosVivos } from '../nucleo';
import { cuidaDe70 } from './equipe70';

export type TipoDeConta59 = 'escola' | 'bilingue' | 'baba' | 'faculdade' | 'mesada';
export interface Conta59 { tipo: TipoDeConta59; pessoa: string; /** Por mês, em valores de base (o custo da cidade multiplica). */ mes: number; /** O mês em que acaba. */ ate: number; curso?: string }
export interface Familia59 {
  contas?: Conta59[];
  /** O que um filho devolve por ano, e até quando. */
  devolve?: { pessoa: string; ano: number; ate: number }[];
  /** Quem você chamaria de sócio ao abrir um negócio. */
  socio?: string;
  /** O ano do último aporte na agência de atletas. */
  aporte?: number;
}
export const estadoDaFamilia59 = (v: Vida): Familia59 => (v.familia59 ??= {});

export const ROTULO_DA_CONTA59: Record<TipoDeConta59, (nome: string) => string> = {
  escola: n => `Escola particular de ${n}`, bilingue: n => `Escola bilíngue de ${n}`, baba: n => `Babá de ${n}`, faculdade: n => `Faculdade de ${n}`, mesada: n => `Mesada de ${n}`
};
/** O preço de base de cada conta, por mês (abstração do jogo). */
export const PRECO_DA_CONTA59: Record<Exclude<TipoDeConta59, 'faculdade' | 'mesada'>, number> = { escola: 1400, bilingue: 4500, baba: 2400 };

export const contasDaFamilia59 = (v: Vida): Conta59[] => (v.familia59?.contas ?? []).filter(c => v.t < c.ate && v.pessoas[c.pessoa]?.vivo);
export function abrirConta59(v: Vida, c: Conta59): void {
  if (c.tipo === 'baba' && cuidaDe70(v, c.pessoa, 'baba')) return; // VIDA 70: já há uma babá contratada, com nome e salário.
  const x = estadoDaFamilia59(v);
  x.contas = [...(x.contas ?? []).filter(k => !(k.pessoa === c.pessoa && (k.tipo === c.tipo || (['escola', 'bilingue'].includes(k.tipo) && ['escola', 'bilingue'].includes(c.tipo))))), c];
}
export function fecharConta59(v: Vida, pessoa: string, tipo: TipoDeConta59): void {
  const x = estadoDaFamilia59(v);
  x.contas = (x.contas ?? []).filter(k => !(k.pessoa === pessoa && k.tipo === tipo));
}

/** Quem da família pode entrar de sócio: a parceria, um filho adulto, um irmão ou um dos pais, vivo, adulto e sem briga. */
export function sociosDaFamilia59(v: Vida): Pessoa[] {
  const par = parceiro(v);
  const outros = vinculosVivos(v)
    .filter(x => ['filho', 'irmao', 'pai', 'mae'].includes(x.vin.parentesco ?? '') && !x.p.especie && idadePessoa(v, x.p) >= 21 && idadePessoa(v, x.p) <= 75 && !x.vin.ruptura && x.vin.proximidade >= 40)
    .sort((a, b) => b.vin.proximidade - a.vin.proximidade).map(x => x.p);
  return [...(par && !par.vin.ruptura ? [par.p] : []), ...outros].slice(0, 4);
}
export const socioPreferido59 = (v: Vida): Pessoa | undefined => { const id = v.familia59?.socio; return id ? sociosDaFamilia59(v).find(p => p.id === id) : undefined; };
