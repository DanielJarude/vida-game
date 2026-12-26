/**
 * VIDA 71 · A VIAGEM. Um caminho com paradas; em cada uma se decide seguir, tomar um café ou dormir. O relógio conta
 * contra o prazo, o corpo conta as horas desde a última cama, e a carga sofre com o que acontece. No meio, ligam de casa.
 * O salário e os fretes continuam sendo os de sempre (`estrada57`): aqui entra só o prêmio (ou a multa) da viagem.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { viva70 } from '../v70/efeitos70';
import { gente70, type Gente70 } from '../v70/dados/molde70';
import { sortear71 } from './retrato71';
import { nome71, podeEf71, type Ef71 } from './oficinaBase71';
import { ctx71, fala71, opsDe71, vista71, type Oficina71, type Passo71 } from './oficinaComum71';
import { LIGA_ESTRADA71, VIAGENS71, type Viagem71 } from './dados/oficinaEstrada71';

/** at: parada em que está · rel: horas gastas · s: horas desde a cama · ev: o que espera resposta aqui · dito: escolhas feitas. */
export interface Via71 { id: string; t: number; at: number; rel: number; s: number; cg: number; g: Gente70; saiu?: true; ev?: 0 | 1 | 'liga'; feitos: Record<string, number>; liga?: { id: string; q?: string; em: number }; noites: number; fim?: 'bom' | 'tarde' | 'mal'; ult?: string }

export const viagem71 = (id: string): Viagem71 | undefined => VIAGENS71.find(x => x.id === id);
export const prazoVia71 = (o: Oficina71, d: Viagem71): number => d.prazo + (o.rumo === 'tudo' ? 2 : o.rumo && o.rumo === d.rumo ? 3 : 0);
const CANSA = 11;
/** O que a lei do lugar diz, onde a fonte foi conferida (`FONTES-71-posses`). No resto do mundo, vale o corpo. */
const EUROPA = new Set(['PT', 'ES', 'FR', 'IT', 'DE', 'BE', 'NL', 'AT', 'IE', 'PL', 'SE', 'DK', 'FI', 'GR', 'CZ', 'HU', 'RO', 'BG', 'HR', 'SK', 'SI', 'LT', 'LV', 'EE', 'LU', 'MT', 'CY']);
export const leiDoDescanso71 = (pais: string, ano: number): string | undefined =>
  pais === 'BR' && ano >= 2015 ? 'A lei pede parada depois de 5 h 30 de volante e 11 h de descanso por dia.'
    : (EUROPA.has(pais) && ano >= (pais === 'HR' ? 2013 : 2007)) ? 'A lei pede 45 minutos de parada a cada 4 h 30 de volante e, em regra, 11 h de descanso por dia.' : undefined;

export function chegaViagem71(v: Vida, o: Oficina71): void {
  const c = ctx71(v, o), r = rngDe(v.id, 'via71', v.t);
  const cabe = VIAGENS71.filter(x => c.ano >= (x.desde ?? 0) && c.ano <= (x.ate ?? 9999) && (o.rumo !== 'perto' || x.prazo <= 30)).map(x => ({ id: x.id, peso: o.rumo && x.rumo === o.rumo ? 5 : 1, regra: { unica: true } }));
  const k = sortear71(v, 'viagem', cabe, c, r), d = k && viagem71(k.id); if (!d) return;
  o.via = { id: d.id, t: v.t, at: 0, rel: 0, s: 0, cg: 80, g: gente70(r, c.pais, c.ano, r.int(d.quem[0], d.quem[1]), new Set([v.eu.nome, o.m.nome, o.p.nome, ...o.livro.map(x => x.g)])), feitos: {}, noites: 0 };
}
function sorteiaLiga(v: Vida, o: Oficina71, d: Viagem71): void {
  const c = ctx71(v, o), r = rngDe(v.id, 'liga71', v.t, d.id);
  const l = LIGA_ESTRADA71.filter(x => (!x.quando || x.quando(c)) && (!x.q || x.q(c)) && opsDe71(x.ops, c).length > 1).map(x => ({ id: x.id, peso: x.peso, regra: { espera: 9 } }));
  const k = sortear71(v, 'ligaestrada', l, c, r), x = k && LIGA_ESTRADA71.find(y => y.id === k.id); if (!x) return;
  // A ligação chega numa parada em que a carga não pede nada; se não houver, junto com a primeira.
  const livres = d.paradas.map((_, i) => i).filter(i => i > 0 && i < d.paradas.length - 1 && !d.ev.some(e => e.em === i));
  o.via!.liga = { id: x.id, q: x.q?.(c)?.id, em: livres[0] ?? d.ev[1].em };
}
function oQueEspera(x: Via71, d: Viagem71): Via71['ev'] {
  for (const k of [0, 1] as const) if (d.ev[k].em === x.at && x.feitos[`e${k}`] === undefined) return k;
  return x.liga && x.liga.em === x.at && x.feitos.liga === undefined ? 'liga' : undefined;
}
/** A decisão que a parada trouxe. */
export function eventoVia71(v: Vida, o: Oficina71): Passo71 | undefined {
  const x = o.via, d = x && viagem71(x.id); if (!x || !d || x.ev === undefined) return undefined;
  if (x.ev === 'liga') {
    const k = LIGA_ESTRADA71.find(y => y.id === x.liga!.id), q: Pessoa | undefined = viva70(v, x.liga!.q); if (!k || (k.q && !q)) return undefined;
    return { chave: `${x.id}:liga`, titulo: fala71(v, o, k.t, x.g, q?.id), texto: k.s ? fala71(v, o, k.s, x.g, q?.id) : '', ops: vista71(v, o, k.ops, x.g, q?.id), q };
  }
  return { chave: `${x.id}:${x.ev}`, titulo: d.paradas[x.at][0].replace('{c}', x.g.nome), texto: fala71(v, o, d.ev[x.ev].t, x.g), ops: vista71(v, o, d.ev[x.ev].ops, x.g) };
}
export interface Andar71 { n: 0 | 1 | 2; rotulo: string; ef: string }
/** O que dá para fazer na parada, com o que custa. */
export function andar71(x: Via71): Andar71[] {
  const d = viagem71(x.id)!, p = d.paradas[x.at], prox = d.paradas[x.at + 1]; if (!prox) return [];
  const ate = x.s + prox[1], risco = ate > CANSA ? ` Serão ${ate} h desde a última cama: o sono pega.` : '';
  return [{ n: 0, rotulo: x.at === 0 ? 'Ligar o motor' : 'Seguir viagem', ef: `${prox[1]} h até a próxima parada.${risco}` },
    ...(x.at > 0 && x.s >= 3 && x.feitos[`c${x.at}`] === undefined ? [{ n: 1 as const, rotulo: 'Tomar um café e esticar as pernas', ef: 'Gasta 1 h e tira 3 h do cansaço.' }] : []),
    ...(x.at > 0 && p[2] && x.s >= 4 ? [{ n: 2 as const, rotulo: p[2] === 2 ? 'Dormir numa cama de verdade' : 'Dormir na cabine', ef: p[2] === 2 ? 'Gasta 11 h e zera o cansaço.' : 'Gasta 7 h. O barulho não deixa descansar tudo.' }] : [])];
}
export function dispAndar71(o: Oficina71, n: number): Veredito {
  const x = o.via; if (!x || x.fim) return bloqueio('impossivel', 'Não há viagem aberta.');
  return x.ev !== undefined ? bloqueio('incompativel', 'Resolva o que aconteceu na parada.') : andar71(x).some(a => a.n === n) ? PERMITIDO : bloqueio('impossivel', 'Aqui, não.');
}
const COCHILO = ['Você piscou, e a faixa tinha mudado de lado. Parou no acostamento com o coração na boca e ficou ali.', 'O cascalho debaixo da roda acordou você. A carga sentiu, e você ficou uma hora olhando o painel.', 'Você não se lembra dos últimos dez quilômetros. Encostou, tremendo, e esperou clarear.'];
export function fazerAndar71(v: Vida, o: Oficina71, n: number): string {
  const x = o.via!, d = viagem71(x.id)!;
  if (n === 1) { x.rel += 1; x.s = Math.max(0, x.s - 3); x.feitos[`c${x.at}`] = 1; return x.ult = fala71(v, o, 'Café, banheiro, uma volta em torno do caminhão com um chute em cada pneu.', x.g); }
  if (n === 2) { const boa = d.paradas[x.at][2] === 2; x.rel += boa ? 11 : 7; x.s = boa ? 0 : 3; x.noites += 1; return x.ult = boa ? 'Você dormiu como quem desliga da tomada.' : 'Você dormiu na cabine, com um gerador de um lado e um galo do outro.'; }
  if (!x.saiu) { x.saiu = true; sorteiaLiga(v, o, d); }
  const prox = d.paradas[x.at + 1], s = x.s + prox[1]; x.rel += prox[1]; x.s = s; x.at += 1; x.ult = undefined;
  let t = '';
  if (s > CANSA && rngDe(v.id, 'sono71', x.t, x.at).chance(clamp((s - CANSA) * 0.13, 0, 0.85))) { x.cg = clamp(x.cg - 22); x.rel += 2; nome71(v, -1); v.mente.estresse = clamp(v.mente.estresse + 5); x.s = Math.max(6, s - 4); t = COCHILO[(x.at + x.noites + d.id.length) % 3]; }
  if (x.at === d.paradas.length - 1) return [t, fecharVia(v, o)].filter(Boolean).join(' ');
  x.ev = oQueEspera(x, d); x.ult = t || undefined; return t || `Você chegou: ${d.paradas[x.at][0].replace('{c}', x.g.nome).toLowerCase()}.`;
}
export function respondeVia71(v: Vida, o: Oficina71, n: number, efeito: (e: Ef71, q?: string) => void): string {
  const x = o.via!, d = viagem71(x.id)!, liga = x.ev === 'liga', op = (liga ? LIGA_ESTRADA71.find(y => y.id === x.liga!.id)!.ops : d.ev[x.ev as 0 | 1].ops)[n], q = liga ? x.liga!.q : undefined;
  const res = fala71(v, o, op[2], x.g, q), e = op[1];
  efeito(e, q); x.rel += e.h ?? 0; x.s = Math.max(0, x.s + (e.s ?? 0)); x.cg = clamp(x.cg + (e.cg ?? 0));
  x.feitos[liga ? 'liga' : `e${x.ev}`] = n; x.ev = undefined; x.ev = oQueEspera(x, d); if (liga && x.liga && x.ev === 'liga') x.ev = undefined;
  return x.ult = res;
}
/** O prêmio da entrega: pequeno perto do salário, para a estrada não virar mina de dinheiro. */
const PREMIO: Record<'bom' | 'tarde' | 'mal', Ef71> = { bom: { k: 0.3, n: 3, f: 3 }, tarde: { k: 0.08, n: -1 }, mal: { k: -0.1, n: -3, e: 3 } };
export const premioVia71 = PREMIO;
let paga: (v: Vida, o: Oficina71, e: Ef71) => void = () => {};
export const ligarPaga71 = (f: typeof paga): void => { paga = f; };
function fecharVia(v: Vida, o: Oficina71): string {
  const x = o.via!, d = viagem71(x.id)!; x.ev = undefined; x.fim = x.cg < 60 ? 'mal' : x.rel > prazoVia71(o, d) ? 'tarde' : 'bom';
  const e = PREMIO[x.fim]; paga(v, o, d.rumo === 'perto' ? { ...e, k: (e.k ?? 0) / 2 } : e);
  const r = rngDe(v.id, 'viafim71', x.id, x.t), ok = x.fim !== 'mal'; o.n += 1; if (x.fim === 'bom') o.bons += 1;
  if (ok) o.voltas.push({ id: x.id, t: v.t + r.int(1, 3) * 12 - 6, ok: true, g: x.g });
  o.livro.push({ id: x.id, t: v.t, g: x.g.nome, ok }); if (o.livro.length > 30) o.livro.shift();
  if (o.n === 1 || o.n % 10 === 0) escrever(v, { texto: o.n === 1 ? `A primeira viagem que é só sua: "${d.t.toLowerCase()}".` : `${o.n} viagens de contar no balcão.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
  return fala71(v, o, d[x.fim], x.g);
}
export const fimVia71 = (v: Vida, o: Oficina71): string => { const x = o.via!, d = viagem71(x.id)!; return fala71(v, o, d[x.fim!], x.g); };
export const podeVia71 = (v: Vida, o: Oficina71, n: number): Veredito => { const y = eventoVia71(v, o)?.ops.find(z => z.i === n); return y ? podeEf71(v, y.e) : bloqueio('impossivel', 'Isso não cabe agora.'); };
