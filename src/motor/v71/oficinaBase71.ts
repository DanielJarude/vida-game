/**
 * VIDA 71 · o que a oficina, a estrada e a obra têm em comum: o efeito de uma escolha (o botão diz o que ela aplica), a
 * gente de cada serviço e o nome que o trabalho faz. O nome é o do próprio emprego (a freguesia de quem trabalha por
 * conta, o desempenho de quem é empregado): não há segunda reputação. O dinheiro é fração do salário do mês.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp } from '../rng';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { gastar70, humor70, laco70, podePagar70 } from '../v70/efeitos70';
import { PERMITIDO, type Veredito } from '../plausibilidade';
import { dizer70, type Gente70 } from '../v70/dados/molde70';
import type { Retrato71 } from './retrato71';

export type Fam71 = 'carro' | 'caminhao' | 'onibus' | 'marceneiro' | 'pedreiro' | 'eletricista' | 'encanador';
/** k: fração do salário do mês (entra se positivo) · n: o nome no trabalho · e: estresse · f: ânimo · sd: saúde · l: laço com a pessoa da história · d: o quanto o serviço aguenta · fe: uma hora a mais em todo serviço, para sempre · h: horas de viagem ou dias de obra · s: horas de sono (menos é descanso) · cg: o estado da carga · ap: o aprendiz entra (1) ou sai (-1). */
export interface Ef71 { k?: number; n?: number; e?: number; f?: number; sd?: number; l?: number; d?: number; fe?: number; ap?: number; h?: number; s?: number; cg?: number }
/** O que dá para saber na hora de oferecer uma escolha. */
export interface Ctx71 {
  r: Retrato71; ano: number; pais: string; dono: boolean; conta: boolean; rumo?: string; n: number; anos: number; aprendiz: boolean; /** O caminhão é seu; ainda há parcela. */ temCam: boolean; deve: boolean;
  amor?: Pessoa; filho?: Pessoa; idoso?: Pessoa; bicho?: Pessoa; amigo?: Pessoa;
}
export type Op71 = [rotulo: string, ef: Ef71, res: string, se?: (c: Ctx71) => boolean];
/** Uma decisão. `q`: quem da vida entra na história (`{q}`). */
export interface Caso71x { id: string; quando?: (c: Ctx71) => boolean; peso?: number; q?: (c: Ctx71) => Pessoa | undefined; t: string; s?: string; ops: Op71[] }

export const salario71 = (v: Vida): number => Math.max(300, v.trabalho.atual?.salario ?? 0);
export const valor71 = (v: Vida, k: number): number => { const x = Math.abs(k) * salario71(v); const p = x >= 2000 ? 50 : 10; return Math.max(p, Math.round(x / p) * p); };
export const porConta71 = (v: Vida): boolean => v.trabalho.atual?.clientela !== undefined;

export function dizEf71(v: Vida, e: Ef71, quem?: string, unid: [string, string, metade?: boolean] = ['h', '']): string {
  // Na obra, duas decisões somam a duração: cada uma vale metade da conta.
  const dura = (e.d ?? 0) * (unid[2] ? 2 : 1), out: string[] = [], s = (n: number) => (n > 0 ? 'sobe' : 'cai');
  if (e.k) out.push(e.k > 0 ? `Entram ${fmt(valor71(v, e.k))}` : `Saem do seu bolso ${fmt(valor71(v, e.k))}`);
  if (e.d) out.push(dura >= 85 ? 'dura muito' : dura >= 60 ? 'deve durar' : dura >= 40 ? 'pode voltar' : 'volta logo');
  if (e.fe) out.push('uma hora a mais em todo serviço, de agora em diante');
  if (e.h) out.push(`${e.h > 0 ? 'gasta' : 'ganha'} ${Math.abs(e.h)} ${unid[0].trim()}${Math.abs(e.h) > 1 ? unid[1] : ''}`);
  if (e.cg) out.push(e.cg > 0 ? 'a carga vai melhor' : 'a carga sofre');
  if (e.s) out.push(e.s > 0 ? `cansa como ${e.s} h de volante` : 'descansa um pouco');
  if (e.n) out.push(`${porConta71(v) ? 'a freguesia' : 'a sua nota no trabalho'} ${s(e.n)} ${Math.abs(e.n)}`);
  if (e.l && quem) out.push(`o laço com ${quem} ${e.l > 0 ? 'melhora' : 'piora'}`);
  if (e.f) out.push(`o ânimo ${s(e.f)} ${Math.abs(e.f)}`);
  if (e.e) out.push(`o estresse ${s(e.e)} ${Math.abs(e.e)}`);
  if (e.sd) out.push(`a saúde ${s(e.sd)} ${Math.abs(e.sd)}`);
  const t = out.join('; '); return t ? `${t[0].toUpperCase()}${t.slice(1)}.` : 'Nada muda agora.';
}
export const podeEf71 = (v: Vida, e: Ef71): Veredito => (e.k && e.k < 0 ? podePagar70(v, valor71(v, e.k)) : PERMITIDO);
export function nome71(v: Vida, n: number): void {
  const e = v.trabalho.atual; if (!e || !n) return;
  if (e.clientela !== undefined) e.clientela = clamp(e.clientela + n); else e.desempenho = clamp(e.desempenho + n);
}
export function aplica71(v: Vida, e: Ef71, rotulo: string, quem?: string): void {
  if (e.k) gastar70(v, rotulo, -Math.sign(e.k) * valor71(v, e.k));
  nome71(v, e.n ?? 0);
  humor70(v, { feliz: e.f, estresse: e.e, saude: e.sd });
  laco70(v, quem, e.l);
}
export type Elenco71 = Record<string, Gente70 | undefined>;
export const comoGente71 = (p: Pessoa, idade: number): Gente70 => ({ nome: p.nome, sobrenome: p.sobrenome, genero: p.genero, idade });
export const diz71 = (v: Vida, texto: string, gente: Elenco71, nomes?: Record<string, string>): string =>
  dizer70(texto, { gente: Object.fromEntries(Object.entries(gente).filter((x): x is [string, Gente70] => !!x[1])), nomes, ano: anoDe(v.t) });
