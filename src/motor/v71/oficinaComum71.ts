/**
 * VIDA 71 · o que os serviços dos sete ofícios dividem: o estado guardado, quem é a pessoa hoje, a gente do lugar e o
 * jeito de mostrar uma decisão. Cada ofício joga no seu arquivo (`oficina71`, `oficinaVia71`, `oficinaLinha71`).
 */
import type { Pessoa, Vida } from '../tipos';
import { rngDe } from '../rng';
import { idadePessoa, parceiro, vinculosVivos } from '../nucleo';
import { anoDe } from '../tempo';
import { paisDaVida } from '../mundo/vida';
import { chefiaAtual } from '../sistemas/profissao';
import { cap70, viva70 } from '../v70/efeitos70';
import { gente70, type Gente70 } from '../v70/dados/molde70';
import { retrato71 } from './retrato71';
import type { Via71 } from './oficinaVia71';
import type { Bus71 } from './oficinaLinha71';
import type { Obra71 } from './oficinaObra71';
import { comoGente71, diz71, dizEf71, type Ctx71, type Ef71, type Fam71, type Op71 } from './oficinaBase71';

/** O serviço em andamento. `def`: qual dos dois defeitos; `x`: palpites errados; `d`: quanto o conserto aguenta. */
export interface Serv71 { id: string; t: number; et: 'prova' | 'peca' | 'entrega' | 'fim'; g: Gente70; h: number; def: 0 | 1; ord: number; feitos: number[]; x: number[]; d: number; ops: number[]; ind?: string; q?: string }
export interface Volta71 { id: string; t: number; ok: boolean; g: Gente70 }
export interface CasoDoAno71 { id: string; volta?: Volta71; q?: string }
export interface Oficina71 {
  fam: Fam71; desde: number; ano: number; rumo?: string; tRumo?: number; serv?: Serv71; via?: Via71; bus?: Bus71; obra?: Obra71; caso?: CasoDoAno71; voltas: Volta71[];
  livro: { id: string; t: number; g: string; ok?: boolean }[]; m: Gente70; p: Gente70; ap?: number; h: number; n: number; bons: number;
}

/* ------------------------------------------------------------------ esta vida */

export function ctx71(v: Vida, o = v.oficina71): Ctx71 {
  const r = retrato71(v), par = parceiro(v)?.p, e = v.trabalho.atual, viz = vinculosVivos(v), meus = v.estrada57?.veiculos ?? [];
  const filhos = r.mora.filter(m => (v.vinculos[m.p.id]?.parentesco === 'filho' || v.vinculos[m.p.id]?.parentesco === 'enteado') && m.idade >= 5 && m.idade <= 17);
  return {
    r, ano: r.ano, pais: paisDaVida(v), dono: !!v.caminhos.negocio && v.caminhos.negocio.estado !== 'fechado' && e?.ocupacaoId === v.caminhos.negocio.ocupacaoId, conta: e?.clientela !== undefined,
    rumo: o?.rumo, n: o?.n ?? 0, anos: o ? Math.floor((v.t - o.desde) / 12) : 0, aprendiz: !!o?.ap, temCam: meus.length > 0, deve: v.financas.dividas.some(d => d.saldo > 0 && meus.some(p => d.id === `fin_${p.id}`)),
    amor: par && r.mora.some(m => m.p.id === par.id) ? par : undefined, filho: filhos[0]?.p, idoso: r.mora.find(m => m.idoso)?.p, bicho: r.bichos[0],
    amigo: viz.filter(y => !y.p.especie && !y.vin.parentesco && !y.vin.romance && y.vin.proximidade >= 50 && idadePessoa(v, y.p) >= 18).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0]?.p
  };
}
export function novo71(v: Vida, fam: Fam71): Oficina71 {
  const r = rngDe(v.id, 'ofi71', fam, v.t), usados = new Set<string>([v.eu.nome]), pais = paisDaVida(v), ano = anoDe(v.t);
  return { fam, desde: v.t, ano, voltas: [], livro: [], m: gente70(r, pais, ano, r.int(46, 58), usados), p: gente70(r, pais, ano, fam === 'caminhao' || fam === 'onibus' ? r.int(38, 55) : r.int(16, 19), usados), h: 0, n: 0, bons: 0 };
}
export const g1 = (v: Vida, p?: Pessoa): Gente70 | undefined => (p ? comoGente71(p, idadePessoa(v, p)) : undefined);
/** Quem manda na oficina: a chefia de verdade, se o emprego tem uma. */
export function mestre71(v: Vida, o: Oficina71): Gente70 { return (o.fam === 'caminhao' ? undefined : g1(v, chefiaAtual(v))) ?? o.m; }
export const fala71 = (v: Vida, o: Oficina71, t: string, c?: Gente70, q?: string): string => cap70(diz71(v, t, { c, m: mestre71(v, o), p: o.p, q: g1(v, viva70(v, q)) }));

export const opsDe71 = (l: Op71[], c: Ctx71) => l.map((o, i) => ({ o, i })).filter(({ o }) => !o[3] || o[3](c));
export interface OpVista71o { i: number; rotulo: string; ef: string; e: Ef71 }
export interface Passo71 { chave: string; titulo: string; texto: string; ops: OpVista71o[]; g?: Gente70; q?: Pessoa }
export const vista71 = (v: Vida, o: Oficina71, l: Op71[], c?: Gente70, q?: string, unid?: [string, string, boolean?]): OpVista71o[] => opsDe71(l, ctx71(v, o)).map(({ o: x, i }) => ({ i, rotulo: fala71(v, o, x[0], c, q), ef: dizEf71(v, x[1], viva70(v, q)?.nome, unid), e: x[1] }));

