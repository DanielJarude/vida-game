/** VIDA 71 · A LIDA, o que é comum: o efeito dito no botão, quem está em cena e a situação de um passo só. */
import type { Vida } from '../tipos';
import { clamp, type Rng } from '../rng';
import { idade, parceiro } from '../nucleo';
import { anoDe } from '../tempo';
import { paisDaVida } from '../mundo/vida';
import { lancar } from '../sistemas/extrato';
import { pagar } from '../sistemas/dinheiro';
import { dinheiro } from '../texto';
import { dizer70, type Gente70 } from '../v70/dados/molde70';
import { desemp71 } from './inquerito71';
import { retrato71, sortear71, type Caso71 } from './retrato71';

/** `din` em salários do mês; `c` é a confiança de quem manda, `p` é o apego de quem se cuida ou se conhece. */
export interface EfLida71 { des?: number; fel?: number; est?: number; din?: number; c?: number; p?: number }
export type OpLida71 = readonly [rotulo: string, ef: EfLida71, texto: string];
export interface CtxLida71 { ano: number; br: boolean; pais: string; crianca: boolean; amor: boolean; anos: number; noite?: boolean; rumo?: string }
export interface SitLida71 extends Caso71<CtxLida71> { of: string; t: string; s: string; ops: readonly OpLida71[] }
export type Papel71 = readonly [m: string, f: string, idade: number, genero?: Gente70['genero']];

export const ctxLida71 = (v: Vida, x: Partial<CtxLida71> = {}): CtxLida71 => ({ ano: anoDe(v.t), br: paisDaVida(v) === 'BR', pais: paisDaVida(v), crianca: retrato71(v).mora.some(m => m.crianca), amor: !!parceiro(v), anos: (v.t - (v.trabalho.atual?.tInicio ?? v.t)) / 12, ...x });
export const euLida71 = (v: Vida): Gente70 => ({ nome: v.eu.nome, sobrenome: v.eu.sobrenome, genero: v.eu.genero, idade: idade(v) });
export const falaLida71 = (v: Vida, t: string, g: Record<string, Gente70> = {}): string => dizer70(t, { gente: { eu: euLida71(v), ...g }, ano: anoDe(v.t) });
const salario = (v: Vida) => v.trabalho.atual?.salario ?? 0;
export const emDinheiro71 = (v: Vida, din: number): number => { const x = Math.abs(din) * salario(v), p = x >= 1000 ? 50 : x >= 100 ? 10 : 1; return Math.round(x / p) * p; };

/** O que o botão diz. `c` e `p` chegam com o nome de quem confia e de quem se apega. */
export function dizLida71(v: Vida, e: EfLida71, n: { c?: string; p?: string } = {}): string {
  const l: string[] = [], par = (x: number | undefined, sobe: string, cai: string) => { if (x) l.push(x > 0 ? sobe : cai); };
  if (e.din) l.push(e.din > 0 ? `entram ${dinheiro(emDinheiro71(v, e.din))}` : `custa ${dinheiro(emDinheiro71(v, e.din))}`);
  if (n.c) par(e.c, `a confiança de ${n.c} sobe`, `a confiança de ${n.c} cai`);
  if (n.p) par(e.p, `${n.p} se apega mais a você`, `${n.p} se afasta um pouco`);
  par(e.des, 'o seu desempenho sobe', 'o seu desempenho cai'); par(e.fel, 'o ânimo sobe', 'o ânimo cai'); par(e.est, 'o estresse sobe', 'o estresse cai');
  const t = l.join('; '); return t ? `${t[0].toUpperCase()}${t.slice(1)}.` : 'Nada muda agora.';
}
/** Aplica o que é da vida; confiança e apego ficam com quem chamou. */
export function sentirLida71(v: Vida, e: EfLida71, rotulo: string): void {
  if (e.des) desemp71(v, e.des); if (e.fel) v.mente.felicidade = clamp(v.mente.felicidade + e.fel); if (e.est) v.mente.estresse = clamp(v.mente.estresse + e.est);
  if (e.din) { const x = emDinheiro71(v, e.din); if (!x) return; lancar(v, rotulo, e.din > 0 ? 'renda' : 'despesa', e.din > 0 ? x : -x); if (e.din > 0) v.financas.conta += x; else pagar(v, x); }
}
/** Uma situação que ainda não se viu nesta vida (a mesma só volta depois de vinte anos). */
export const sortearSit71 = (v: Vida, of: string, l: readonly SitLida71[], c: CtxLida71, r: Rng): SitLida71 | undefined => sortear71(v, `lida${of}`, l.filter(x => x.of === of).map(x => ({ ...x, regra: { espera: 20 } })), c, r);
export const sitDaLida71 = (l: readonly SitLida71[], id?: string) => l.find(x => x.id === id);
