/**
 * VIDA 46 · a TRAVESSIA (manual, seção 9, modelo 9), a parte comum: os momentos com escolha, o grupo daquela fase, os
 * eixos lidos em palavras, o ano que fecha (o que não se decidiu, o jeito de sempre decide), a saída e o que se leva.
 * Cada tipo (a faculdade, a velhice) registra os seus momentos, os seus eixos e as suas palavras.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever } from '../../nucleo';
import { anoTemporada42, mudar, nome42 } from '../../v42/comum42';
import { vp44De } from '../criacao/criacao44';
import type { Membro44, MomentoTrav44, TipoTravessia44, Travessia44 } from '../tipos44';
import { ESPERA_MIN53, marcarVisto53, pesoDaNovidade53 } from '../../v53/vistos53';

export interface EscolhaTrav44 {
  id: string;
  rotulo: string;
  sobre: string;
  /** O empurrão nos eixos do tipo. */
  ef: { [eixo: string]: number | undefined };
  /** Mexe com o grupo: um papel (ou todos) e quanto. */
  grupo?: { papel?: string; d: number };
  custo?: number;
  /** O que a escolha muda de verdade fora daqui (o desempenho do curso, a renda, um fato). */
  efeito?: (v: Vida, t: Travessia44, simulado: boolean) => string | void;
  /** É o que acontece quando ninguém decide. */
  padrao?: boolean;
}

export interface ModeloTrav44 {
  tipo: string;
  /** Em que anos da fase cabe (1 = o primeiro). */
  de?: number;
  ate?: number;
  ritual?: 'entrada' | 'saida';
  /** Não repete: uma vez na fase. */
  unico?: boolean;
  /** Quando cabe, vem antes dos outros (o TCC no último ano). */
  primeiro?: boolean;
  quando?: (v: Vida, t: Travessia44, n: number) => boolean;
  titulo: (v: Vida, t: Travessia44) => string;
  intro: (v: Vida, t: Travessia44) => string;
  escolhas: (v: Vida, t: Travessia44) => EscolhaTrav44[];
}

export interface TipoTrav44 {
  modelos: ModeloTrav44[];
  /** Os eixos e as palavras de cada ponta: [positivo, negativo, meio]. */
  eixos: Record<string, [string, string, string]>;
  /** Momentos por ano (além do ritual). */
  porAno: number;
}

const TIPOS: Partial<Record<TipoTravessia44, TipoTrav44>> = {};
export const registrarTipoTrav44 = (tipo: TipoTravessia44, def: TipoTrav44) => { TIPOS[tipo] = def; };
export const tipoTrav44 = (tipo: TipoTravessia44) => TIPOS[tipo];

/* ------------------------------------------------------------------ o estado */

export function travessias44(v: Vida, tipo?: TipoTravessia44): Travessia44[] {
  return Object.values(v.vp44?.trav ?? {}).filter(t => !tipo || t.tipo === tipo).sort((a, b) => a.ano0 - b.ano0);
}
export const emCurso44 = (v: Vida, tipo: TipoTravessia44) => travessias44(v, tipo).find(t => !t.saida);

export function novaTravessia44(v: Vida, id: string, tipo: TipoTravessia44, eixos: string[], sobre: Travessia44['sobre']): Travessia44 {
  const vp = vp44De(v);
  const trav = (vp.trav ??= {});
  return (trav[id] ??= { id, tipo, ano0: anoTemporada42(v), ano: -1, momentos: [], eixos: Object.fromEntries(eixos.map(e => [e, 0])), grupo: [], vistos: {}, livro: [], ...(sobre ? { sobre } : {}) });
}

export function membro44(v: Vida, t: Travessia44, papel: string, idadeAprox: number, k: number): Membro44 {
  const r = rngDe(v.id, 'trav44_membro', t.id, k);
  const genero = r.chance(0.5) ? 'feminino' : 'masculino';
  return { id: `${t.id}_m${k}`, nome: nome42(v, `${t.id}_m${k}`, idadeAprox, genero), genero, papel, relacao: 40 + r.int(0, 20) };
}

/** Monta os momentos do ano `n` da fase (o ritual, se houver, e até `porAno` do meio). */
export function montarAno44(v: Vida, t: Travessia44, n: number, rituais: ('entrada' | 'saida')[] = []): void {
  const def = TIPOS[t.tipo];
  if (!def) return;
  const ano = anoTemporada42(v);
  t.ano = ano;
  const r = rngDe(v.id, 'trav44', t.id, ano);
  const out: MomentoTrav44[] = [];
  for (const ri of rituais) {
    const m = def.modelos.find(x => x.ritual === ri && (!x.quando || x.quando(v, t, n)));
    if (m) out.push({ id: `${t.id}_${m.tipo}_${ano}`, tipo: m.tipo, n, mes: ri === 'entrada' ? 2 : 12, titulo: m.titulo(v, t), ritual: ri });
  }
  if (!rituais.includes('saida')) {
    const cabe = def.modelos.filter(m => !m.ritual && (m.de ?? 1) <= n && (m.ate ?? 99) >= n && (m.unico ? t.vistos[m.tipo] === undefined : (t.vistos[m.tipo] ?? -99) <= ano - ESPERA_MIN53) && (!m.quando || m.quando(v, t, n)));
    // O que só cabe neste ano da fase vem primeiro (o TCC no último ano).
    // VIDA 53: o que se repete espera seis anos; entre os que empatam, o que já veio (nesta vida ou nas últimas) perde a vez.
    const pool = `trav44_${t.tipo}`;
    const novo = new Map(cabe.map(m => [m.tipo, pesoDaNovidade53(v, pool, m.tipo)]));
    cabe.sort((a, b) => (a.primeiro ? -1000 : 0) - (b.primeiro ? -1000 : 0) + ((a.ate ?? 99) - (a.de ?? 1)) - ((b.ate ?? 99) - (b.de ?? 1)) - (novo.get(a.tipo)! - novo.get(b.tipo)!) * 4 + (r.next() - 0.5) * 3);
    for (const m of cabe.slice(0, def.porAno)) { out.push({ id: `${t.id}_${m.tipo}_${ano}`, tipo: m.tipo, n, mes: r.int(3, 11), titulo: m.titulo(v, t) }); marcarVisto53(v, pool, m.tipo, ano); }
  }
  for (const m of out) t.vistos[m.tipo] = ano;
  t.momentos = out.sort((a, b) => a.mes - b.mes);
}

export function escolhasTrav44(v: Vida, t: Travessia44, m: MomentoTrav44): EscolhaTrav44[] {
  return TIPOS[t.tipo]?.modelos.find(x => x.tipo === m.tipo)?.escolhas(v, t) ?? [];
}
export const introTrav44 = (v: Vida, t: Travessia44, m: MomentoTrav44) => TIPOS[t.tipo]?.modelos.find(x => x.tipo === m.tipo)?.intro(v, t) ?? '';

/* ------------------------------------------------------------------ decidir */

export function decidirTrav44(v: Vida, travId: string, momentoId: string, escolha: string, simulado = false): string {
  const t = v.vp44?.trav?.[travId];
  const m = t?.momentos.find(x => x.id === momentoId);
  if (!t || !m || m.feito) return 'Esse momento já passou.';
  const ops = escolhasTrav44(v, t, m);
  let e = ops.find(x => x.id === escolha);
  if (!e) e = ops.find(x => x.padrao) ?? ops.find(x => !x.custo) ?? ops[0];
  if (!e) return '';
  for (const [k, d0] of Object.entries(e.ef)) {
    if (!d0 || !(k in t.eixos)) continue;
    let d = d0 * (simulado ? 0.6 : 1);
    if (d * t.eixos[k] > 0) d *= 1 - Math.abs(t.eixos[k]) / 110;
    t.eixos[k] = Math.round(clamp(t.eixos[k] + d, -100, 100));
  }
  if (e.grupo) for (const g of t.grupo) if (!g.saiu && (!e.grupo.papel || g.papel === e.grupo.papel)) g.relacao = mudar(g.relacao, e.grupo.d * (simulado ? 0.6 : 1));
  if (e.custo && !simulado) v.financas.conta -= e.custo;
  const extra = e.efeito?.(v, t, simulado) ?? '';
  const texto = `${e.rotulo}. ${e.sobre}${extra ? ' ' + extra : ''}`;
  m.feito = { escolha: e.id, texto, ...(simulado ? { simulado: true } : {}) };
  return texto;
}

/** O ano que fecha: o que ninguém decidiu, decide-se pelo padrão; o ano vira página do livro. */
export function fecharAnoTrav44(v: Vida, ano: number): void {
  for (const t of Object.values(v.vp44?.trav ?? {})) {
    if (t.ano !== ano || !t.momentos.length) continue;
    for (const m of t.momentos) if (!m.feito) decidirTrav44(v, t.id, m.id, '', true);
    if (!t.livro.some(l => l.ano === ano)) {
      t.livro.push({ ano, n: t.momentos[0].n, linhas: t.momentos.map(m => ({ titulo: m.titulo, resultado: `${m.feito!.texto}${m.feito!.simulado ? ' (sem você decidir)' : ''}` })) });
      if (t.livro.length > 20) t.livro.splice(0, t.livro.length - 20);
    }
  }
}

/** Para onde a travessia está levando, em palavras (sem números). */
export function leituraTrav44(t: Travessia44): { eixo: string; texto: string; tom: 'bom' | 'ruim' | 'neutro' }[] {
  const L = TIPOS[t.tipo]?.eixos ?? {};
  return Object.keys(L)
    .map(k => { const x = t.eixos[k] ?? 0; return { eixo: k, x, texto: x >= 20 ? L[k][0] : x <= -20 ? L[k][1] : L[k][2], tom: (x >= 20 ? 'bom' : x <= -20 ? 'ruim' : 'neutro') as 'bom' | 'ruim' | 'neutro' }; })
    .sort((a, b) => Math.abs(b.x) - Math.abs(a.x))
    .map(({ eixo, texto, tom }) => ({ eixo, texto, tom }));
}

export const palavraDaRelacao44 = (x: number, tipo: TipoTravessia44 = 'faculdade') => (x >= 75 ? 'para a vida' : x >= 60 ? 'muito próximos' : x >= 45 ? (tipo === 'faculdade' ? 'amigos de turma' : 'amigos') : x >= 30 ? (tipo === 'faculdade' ? 'colegas' : 'conhecidos') : 'distantes');

/** A saída e o que se leva: quem você virou (os eixos fortes), os amigos daquela fase, as memórias (o que se decidiu). */
export function sair44(v: Vida, t: Travessia44, como: string, texto: string, tema: 'estudo' | 'escolha' = 'estudo'): void {
  if (t.saida) return;
  t.saida = { ano: anoTemporada42(v), como, texto };
  const quem = leituraTrav44(t).filter(x => x.tom !== 'neutro').slice(0, 3).map(x => x.texto);
  const amigos = t.grupo.filter(g => !g.saiu && g.relacao >= 60).sort((a, b) => b.relacao - a.relacao).map(g => g.nome).slice(0, 3);
  const memorias = t.livro.flatMap(l => l.linhas.filter(x => !/sem você decidir/.test(x.resultado)).map(x => `${x.titulo} (${l.ano})`)).slice(-5);
  const leva = `${texto}${quem.length ? ` Leva dali: ${quem.join(', ')}.` : ''}${amigos.length ? ` E ${amigos.length === 1 ? 'uma amizade que ficou' : 'amizades que ficaram'}: ${amigos.join(', ')}.` : ''}`;
  t.leva = { quem, amigos, memorias, texto: leva };
  t.momentos = t.momentos.filter(m => !m.feito ? m.ritual === 'saida' : true);
  escrever(v, { texto: leva, relevancia: 'biografia', tema, chave: `trav44_${t.id}_saida` });
}
