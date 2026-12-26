/**
 * VIDA 71 · A OBRA. A visita tem quatro coisas para olhar e tempo para duas; o orçamento diz preço e dias; o segredo da
 * casa aparece no meio; o acabamento decide o que fica. Quem achou o segredo na visita pode pô-lo no preço: aí ele não
 * sai do bolso nem do prazo. O pagamento entra uma vez, na entrega, e encolhe se atrasar.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { viva70 } from '../v70/efeitos70';
import { gente70, type Gente70 } from '../v70/dados/molde70';
import { sortear71 } from './retrato71';
import { podeEf71, valor71, type Ef71, type Op71 } from './oficinaBase71';
import { ctx71, fala71, vista71, type Oficina71, type Passo71 } from './oficinaComum71';
import { OBRAS_A71, RUMOS_OBRA71, type Obra71d, type Oficio71 } from './dados/oficinaObra71';
import { OBRAS_B71 } from './dados/oficinaObra71b';
import { dinheiro as fmt } from '../texto';

/** def: qual segredo · feitos: o que olhou · preco: o orçamento dado · soma: dias gastos além do previsto · d: o quanto dura. */
export interface Obra71 { id: string; t: number; et: 'visita' | 'preco' | 'obra' | 'acab' | 'fim'; g: Gente70; def: 0 | 1; olha: number; feitos: number[]; preco?: Preco71; soma: number; d: number; ops: number[]; q?: string; tarde?: true; ok?: boolean }
export type Preco71 = 0 | 1 | 2 | 3;
export const OBRAS71 = [...OBRAS_A71, ...OBRAS_B71];
export const obra71 = (id: string): Obra71d | undefined => OBRAS71.find(x => x.id === id);
export const OFICIOS_OBRA71 = new Set<string>(['marceneiro', 'pedreiro', 'eletricista', 'encanador']);

const noRumo = (d: Obra71d, rumo?: string) => rumo === 'geral' ? !d.rumo : !!rumo && d.rumo === rumo;
/** O rumo que o emprego já diz (a área do ofício), para não haver duas especialidades. */
export function rumoDaArea71(v: Vida, of: Oficio71): string | undefined { const a = v.trabalho.atual?.especialidade; return a ? Object.entries(RUMOS_OBRA71[of]).find(([, x]) => x.area === a)?.[0] : undefined; }
export function chegaObra71(v: Vida, o: Oficina71): void {
  const of = o.fam as Oficio71, c = ctx71(v, o), r = rngDe(v.id, 'obra71', v.t);
  const k = sortear71(v, 'obra', OBRAS71.filter(x => x.of === of && c.ano >= (x.desde ?? 0) && c.ano <= (x.ate ?? 9999)).map(x => ({ id: x.id, peso: noRumo(x, o.rumo) ? 5 : 1, regra: { unica: true } })), c, r), d = k && obra71(k.id); if (!d) return;
  o.obra = { id: d.id, t: v.t, et: 'visita', def: r.chance(0.5) ? 1 : 0, olha: noRumo(d, o.rumo) ? 3 : 2, feitos: [], soma: 0, d: 0, ops: [], g: gente70(r, c.pais, c.ano, r.int(d.quem[0], d.quem[1]), new Set([v.eu.nome, o.m.nome, o.p.nome, ...o.livro.map(x => x.g)]), d.quem[2]) };
}
export const achou71 = (s: Obra71): boolean => s.feitos.includes(obra71(s.id)!.rev[s.def]);
export const olhado71 = (v: Vida, s: Obra71, n: number): string => fala71(v, v.oficina71!, obra71(s.id)!.olhar[n][1 + s.def], s.g);

/** O que cada orçamento cobra (em salários do mês) e quantos dias de folga dá. */
const PRECOS: Record<Preco71, { k: number; folga: number }> = { 0: { k: 0.14, folga: 0 }, 1: { k: 0.2, folga: 1 }, 2: { k: 0.29, folga: 3 }, 3: { k: 0.22, folga: 2 } };
const BOLSO = ['O dinheiro ali é curto, e dá para perceber.', 'O dinheiro dá, se ninguém inventar moda.', 'Dinheiro não é o problema.'];
export const bolso71 = (s: Obra71): string => BOLSO[obra71(s.id)!.bolso];
export interface PrecoVisto71 { n: Preco71; rotulo: string; ef: string; e: Ef71; k: number }
export function precos71(v: Vida, s: Obra71): PrecoVisto71[] {
  const d = obra71(s.id)!, dias = (n: Preco71) => d.dias + PRECOS[n].folga, linha = (n: Preco71, rotulo: string, e: Ef71, k: number, mais = ''): PrecoVisto71 => ({ n, rotulo, e, k, ef: `Você recebe ${fmt(valor71(v, k))} na entrega e promete ${dias(n)} dias.${mais}` });
  const freg = v.trabalho.atual?.clientela !== undefined ? 'A freguesia' : 'A sua nota no trabalho';
  return [
    linha(0, 'Apertado, para não perder o serviço', { n: 1 }, PRECOS[0].k, ` ${freg} sobe 1. Qualquer surpresa atrasa.`),
    linha(1, 'O preço justo', {}, PRECOS[1].k, ' Cabe um dia de surpresa.'),
    d.bolso === 0 ? linha(2, 'Com folga', { n: -2 }, PRECOS[1].k, ` O dinheiro é curto: vão pechinchar até o preço justo. ${freg} cai 2.`) : linha(2, 'Com folga', d.bolso === 1 ? { n: -1 } : {}, PRECOS[2].k, `${d.bolso === 1 ? ` ${freg} cai 1.` : ''} Cabem três dias de surpresa.`),
    ...(achou71(s) ? [linha(3, 'Com o problema que você achou, explicado', { n: 2 }, PRECOS[3].k, ` ${freg} sobe 2. O material do conserto fica por conta do cliente e gasta um dia a menos.`)] : [])
  ];
}
/** Com o segredo no preço, o conserto dele não sai do seu bolso e gasta um dia a menos. */
const combinado = (l: Op71[]): Op71[] => l.map(([a, e, b, c]) => [a, { ...e, ...(e.k && e.k < 0 ? { k: undefined } : {}), ...(e.h ? { h: e.h > 1 ? e.h - 1 : undefined } : {}) }, b, c]);
const opsAgora = (s: Obra71): Op71[] => { const d = obra71(s.id)!; return s.et === 'obra' ? (s.preco === 3 ? combinado(d.surp[s.def].ops) : d.surp[s.def].ops) : d.acab.ops; };
export function passoObra71(v: Vida, o: Oficina71): Passo71 | undefined {
  const s = o.obra, d = s && obra71(s.id); if (!s || !d || (s.et !== 'obra' && s.et !== 'acab')) return undefined;
  return { chave: `${s.id}:${s.et}`, titulo: s.et === 'obra' ? (achou71(s) ? 'O que você já esperava' : 'O que a visita não mostrou') : 'Antes de entregar', texto: fala71(v, o, s.et === 'obra' ? d.surp[s.def].t : d.acab.t, s.g, s.q), ops: vista71(v, o, opsAgora(s), s.g, s.q, ['dia', 's', true]), g: s.g, q: viva70(v, s.q) };
}
export const prazoObra71 = (s: Obra71): { gastos: number; prometidos: number } => { const d = obra71(s.id)!; return { gastos: d.dias + s.soma, prometidos: d.dias + (s.preco !== undefined ? PRECOS[s.preco].folga : 0) }; };
export function dispObra71(v: Vida, o: Oficina71, acao: 'olhar' | 'preco' | 'obra', n: number): Veredito {
  const s = o.obra, nao = bloqueio('impossivel', 'Isso não cabe agora.'); if (!s) return nao;
  if (acao === 'olhar') return s.et === 'visita' && obra71(s.id)!.olhar[n] && !s.feitos.includes(n) && s.feitos.length < s.olha ? PERMITIDO : nao;
  if (acao === 'preco') return s.et === 'visita' && precos71(v, s).some(p => p.n === n) ? s.feitos.length ? PERMITIDO : bloqueio('requisito', 'Olhe pelo menos uma coisa antes de dar o preço.') : nao;
  const x = passoObra71(v, o)?.ops.find(y => y.i === n); return x ? podeEf71(v, x.e) : nao;
}
export function fazerObra71(v: Vida, o: Oficina71, acao: 'olhar' | 'preco' | 'obra', n: number, efeito: (e: Ef71, q?: string) => void): string {
  const s = o.obra!, d = obra71(s.id)!;
  if (acao === 'olhar') { s.feitos.push(n); return olhado71(v, s, n); }
  if (acao === 'preco') { const p = precos71(v, s).find(x => x.n === n)!; efeito(p.e); s.preco = p.n; s.et = 'obra'; return `${s.g.nome} leu até o fim e apertou a sua mão. ${prazoObra71(s).prometidos} dias.`; }
  const op = opsAgora(s)[n], res = fala71(v, o, op[2], s.g, s.q);
  efeito(op[1], s.q); s.soma += op[1].h ?? 0; s.d += op[1].d ?? 0; s.ops.push(n);
  if (s.et === 'obra') { s.et = 'acab'; s.q = d.acab.q?.(ctx71(v, o))?.id; return res; }
  const { gastos, prometidos } = prazoObra71(s), k = precos71(v, s).find(x => x.n === s.preco)?.k ?? 0.2; if (gastos > prometidos) s.tarde = true;
  efeito({ k: s.tarde ? k * 0.8 : k, n: s.tarde ? -2 : 2 });
  const r = rngDe(v.id, 'obra71fim', s.id, s.t), ok = r.chance(clamp(s.d, 3, 97) / 100); s.et = 'fim'; o.n += 1; if (ok) o.bons += 1;
  o.voltas.push({ id: s.id, t: v.t + (ok ? r.int(1, 3) * 12 : 12) - 6, ok, g: s.g });
  o.livro.push({ id: s.id, t: v.t, g: s.g.nome, ok }); if (o.livro.length > 30) o.livro.shift();
  if (o.n === 1 || o.n % 10 === 0) escrever(v, { texto: o.n === 1 ? `A primeira obra com o seu nome: "${d.t.toLowerCase()}", para ${s.g.nome}.` : `${o.n} obras com o seu nome pela cidade.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
  return `${res} ${s.tarde ? `Foram ${gastos} dias, e não ${prometidos}: ${s.g.nome} descontou um quinto.` : `Entregue em ${gastos} dias, como prometido.`}`;
}
/** Como a obra terminou, pelas escolhas guardadas. */
export function fimObra71(v: Vida, o: Oficina71): string[] {
  const s = o.obra, d = s && obra71(s.id); if (!s || !d || s.et !== 'fim') return [];
  return [fala71(v, o, d.surp[s.def].ops[s.ops[0]][2], s.g), fala71(v, o, d.acab.ops[s.ops[1]][2], s.g, s.q), fala71(v, o, s.tarde ? d.tarde : d.bom, s.g)];
}
