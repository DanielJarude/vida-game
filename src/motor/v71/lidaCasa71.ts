/**
 * VIDA 71 · A CASA DOS OUTROS (`v.lida71.casa`): cuidar de idoso, criar criança, limpar. Cada casa é uma história de quatro anos.
 *
 *   dois laços      a confiança de quem paga e o apego de quem vive ali. O que agrada a um pode custar o outro
 *   o que se cala   cada ano pede uma decisão sobre algo que você viu; a soma decide como se sai daquela porta
 *   o que falta     toda casa começa devendo alguma coisa da lei ou do combinado (por época e país). Cobra-se, ou deixa-se
 *   o rumo          entre duas casas, escolhe-se a próxima; quem passou por elas dá notícia anos depois
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { lidaDeCasa71 } from '../sistemas/portas71';
import type { Gente70 } from '../v70/dados/molde70';
import { gentil71 } from './inquerito71';
import { marcar71, sortear71 } from './retrato71';
import { ctxLida71, dizLida71, emDinheiro71, falaLida71, sentirLida71, sitDaLida71, sortearSit71, type EfLida71 } from './lidaBase71';
import { CASAS_DOS_OUTROS71, DIAS_DA_CASA71, DIREITOS71, type CapCasa71, type CasaDosOutros71, type OfCasa71 } from './dados/casasDosOutros71';
import { dinheiro } from '../texto';

type Fala71 = { t: number; texto: string };
export interface CasaAberta71 { id: string; t: number; cap: number; g: Record<string, Gente70>; c: number; p: number; feito?: boolean; falta?: string; cobrou?: boolean; log: string[] }
export interface LidaCasa71 { of: OfCasa71; desde: number; t: number; mun: string; n: number; casa?: CasaAberta71; mesa: string[]; feitas: { id: string; t: number; g: Record<string, Gente70>; bom: boolean; voltou?: boolean }[]; sit?: { id: string; fim?: string }; ult: string[]; hist: Fala71[] }
export type OpLidaCasa71 = { o: 'lida71'; de: 'casa' } & ({ acao: 'abrir' } | { acao: 'escolher'; id: string } | { acao: 'cap'; op: number } | { acao: 'sit'; op: number } | { acao: 'cobrar' } | { acao: 'orientar' });

const L = (v: Vida) => v.lida71?.casa;
export const casaDosOutros71 = (id?: string): CasaDosOutros71 | undefined => CASAS_DOS_OUTROS71.find(c => c.id === id);
export const direito71 = (id?: string) => DIREITOS71.find(d => d.id === id);
export const falaCasa71 = (v: Vida, t: string, g: Record<string, Gente70> = L(v)?.casa?.g ?? {}): string => falaLida71(v, t, g);
const nomes = (h: CasaAberta71) => ({ c: h.g.d.nome, p: h.g.a.nome });
export const dizCasa71 = (v: Vida, e: EfLida71): string => { const h = L(v)?.casa; return dizLida71(v, e, h ? nomes(h) : {}); };
export function capCasa71(v: Vida): { cap: CapCasa71; casa: CasaDosOutros71 } | undefined { const h = L(v)?.casa, d = casaDosOutros71(h?.id), cap = d?.caps[h?.cap ?? 0]; return h && d && cap && !h.feito ? { cap, casa: d } : undefined; }
export const sitCasa71 = (v: Vida) => sitDaLida71(DIAS_DA_CASA71, L(v)?.sit?.id);
/** Os quatro anos acabam bem se os dois laços, juntos, passaram do meio do caminho que aquela casa permite. */
export const casaBem71 = (h: CasaAberta71): boolean => (h.c + h.p) / 2 >= 42.5 + casaDosOutros71(h.id)!.caps.reduce((s, k) => s + k.ops.reduce((x, o) => x + (o[1].c ?? 0) + (o[1].p ?? 0), 0) / 4, 0);

const nota = (l: LidaCasa71, t: number, texto: string) => { l.hist = [{ t, texto }, ...l.hist].slice(0, 24); };
const diaria = (v: Vida) => v.trabalho.atual?.ocupacaoId === 'diarista';
function efeito(v: Vida, e: EfLida71, rotulo: string): void { const h = L(v)!.casa; sentirLida71(v, e, rotulo); if (h) { h.c = clamp(h.c + (e.c ?? 0)); h.p = clamp(h.p + (e.p ?? 0)); } }

/** Duas casas para escolher; olhar não gasta: só conta a que se pegou. */
function ofertas(v: Vida): void {
  const l = L(v)!, c = ctxLida71(v), r = rngDe(v.id, 'casas-lida71', v.t), pool = CASAS_DOS_OUTROS71.filter(x => x.of === l.of).map(x => ({ ...x, regra: { espera: 24 } })), out: string[] = [];
  for (let k = 0; k < 2; k++) { const x = sortear71(v, 'casalida', pool.filter(y => !out.includes(y.id)), c, r, false); if (x) out.push(x.id); }
  l.mesa = out;
}
function entrar(v: Vida, id: string): string {
  const l = L(v)!, d = casaDosOutros71(id)!, r = rngDe(v.id, 'casa-lida71', id, v.t), us = new Set([v.eu.nome]);
  const g = Object.fromEntries(Object.entries(d.gente).map(([k, [, , i, gen]]) => [k, gentil71(v, r, i, us, gen)]));
  const ds = DIREITOS71.filter(x => x.quando({ ...ctxLida71(v), diaria: diaria(v) })), exp = Math.min(8, l.feitas.filter(x => x.bom).length * 3);
  marcar71(v, 'casalida', id); l.mesa = []; l.casa = { id, t: v.t, cap: 0, g, c: 45 + exp, p: 42, falta: r.chance(0.75) ? r.pick(ds).id : undefined, log: [] };
  escrever(v, { texto: `Começou numa casa nova: ${d.nome.charAt(0).toLowerCase()}${d.nome.slice(1)}.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
  return falaLida71(v, d.abre, g);
}
function abrir(v: Vida): string {
  const of = lidaDeCasa71(v)!; v.lida71 = { ...v.lida71, casa: { of, desde: v.t, t: v.t, mun: v.moradia.municipioId, n: 0, mesa: [], feitas: [], ult: [], hist: [] } };
  ofertas(v); return 'Dois endereços, anotados em dois papéis. Cada porta tem uma família do outro lado.';
}
function sair(v: Vida, h: CasaAberta71): string {
  const l = L(v)!, d = casaDosOutros71(h.id)!, bom = casaBem71(h); let s = falaLida71(v, bom ? d.bom : d.mau, h.g);
  if (bom && !h.falta) { sentirLida71(v, { din: 0.5, fel: 5 }, `Acerto: ${d.nome}`); s += ` No acerto, pagaram ${dinheiro(emDinheiro71(v, 0.5))} a mais.`; } else if (bom) sentirLida71(v, { fel: 5 }, d.nome);
  if (h.falta) s += ` Ficou faltando acertar: ${direito71(h.falta)!.nome}.`;
  l.feitas = [...l.feitas, { id: h.id, t: v.t, g: h.g, bom }].slice(-8); l.casa = undefined;
  escrever(v, { texto: `${d.nome}. ${s}`, relevancia: 'biografia', tema: 'trabalho', tom: bom ? 'bom' : 'neutro' }); nota(l, v.t, s); ofertas(v); return s;
}
function decidir(v: Vida, op: number, so = false): string {
  const l = L(v)!, h = l.casa!, d = casaDosOutros71(h.id)!, k = d.caps[h.cap], o = k.ops[op], s = falaLida71(v, o[2], h.g);
  if (so) { h.c = clamp(h.c + Math.min(0, o[1].c ?? 0)); h.p = clamp(h.p + 2); } else efeito(v, o[1], d.nome);
  h.log.push(s); h.cap += 1; h.feito = true; nota(l, v.t, `${falaLida71(v, k.t, h.g)}: ${s}`); return s;
}

export function dispLidaCasa71(v: Vida, op: OpLidaCasa71): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const of = lidaDeCasa71(v), l = L(v); if (!of) return bloqueio('requisito', 'É trabalho de quem cuida, cria ou limpa na casa dos outros.');
  if (op.acao === 'abrir') return l ? bloqueio('impossivel', 'Você já escolheu os endereços.') : PERMITIDO;
  if (!l || l.of !== of) return bloqueio('requisito', 'Primeiro, veja os endereços.');
  const h = l.casa;
  switch (op.acao) {
    case 'escolher': return !h && l.mesa.includes(op.id) ? PERMITIDO : bloqueio('impossivel', 'Essa casa já tem outra pessoa.');
    case 'cap': return capCasa71(v)?.cap.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Isso já se resolveu.');
    case 'sit': return !l.sit?.fim && sitCasa71(v)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Isso já passou.');
    case 'cobrar': return !h?.falta ? bloqueio('impossivel', 'Nada falta nesta casa.') : h.cobrou ? bloqueio('incompativel', 'Você já pediu, e disseram "vamos ver".') : PERMITIDO;
    default: return !h?.falta ? bloqueio('impossivel', 'Nada falta nesta casa.') : !h.cobrou ? bloqueio('requisito', 'Antes, peça na própria casa.') : PERMITIDO;
  }
}
export function fazerLidaCasa71(v: Vida, op: OpLidaCasa71): string {
  if (!podeTentar(dispLidaCasa71(v, op))) return '';
  if (op.acao === 'abrir') return abrir(v);
  const l = L(v)!;
  switch (op.acao) {
    case 'escolher': return entrar(v, op.id);
    case 'cap': return decidir(v, op.op);
    case 'sit': { const d = sitCasa71(v)!, o = d.ops[op.op], s = falaCasa71(v, o[2]); efeito(v, o[1], d.t); l.sit!.fim = s; nota(l, v.t, `${d.t}: ${s}`); return s; }
    case 'cobrar': {
      const h = l.casa!, d = direito71(h.falta)!; h.cobrou = true;
      if (rngDe(v.id, 'cobra-lida71', h.id, h.t).chance(0.15 + h.c / 110)) { h.falta = undefined; efeito(v, { din: 0.4, est: -3, c: -2 }, d.nome); nota(l, v.t, d.vem); return `${d.vem} Entraram ${dinheiro(emDinheiro71(v, 0.4))}.`; }
      efeito(v, { est: 4, c: -5 }, d.nome); return `${h.g.d.nome} disse "vamos ver". Já se viu essa resposta em outras casas.`;
    }
    default: { const h = l.casa!, d = direito71(h.falta)!; h.falta = undefined; efeito(v, { din: 0.7, est: 3, c: -16 }, d.nome); const s = `Você foi com o caderno a quem entende da lei. Chegou uma carta a ${h.g.d.nome}, e o acerto veio: ${dinheiro(emDinheiro71(v, 0.7))}. Na cozinha, agora falam mais baixo.`; nota(l, v.t, s); return s; }
  }
}

registrarGanchoAntesDoAno43(v => {
  const l = L(v); if (!l) return; const of = lidaDeCasa71(v);
  if (of !== l.of) {
    if (v.justica?.prisao) return;
    escrever(v, { texto: l.casa ? falaCasa71(v, `Saiu da casa de {d}. {a} perguntou quando você volta.`) : 'Guardou os endereços das casas em que trabalhou.', relevancia: 'biografia', tema: 'trabalho' });
    v.lida71 = { ...v.lida71, casa: undefined }; return;
  }
  if (l.mun !== v.moradia.municipioId) {
    const h = l.casa; l.mun = v.moradia.municipioId; l.casa = undefined; l.sit = undefined; l.t = v.t; ofertas(v);
    l.ult = [h ? falaLida71(v, 'Você mudou de cidade. {d} pagou o mês, e {a} ficou no portão até o carro virar a esquina.', h.g) : 'Cidade nova, endereços novos.']; return;
  }
  const u: string[] = [];
  if (!l.casa && l.mesa.length && v.t - l.t >= 12) u.push(`Você foi ficando na primeira casa que chamou. ${entrar(v, l.mesa[0])}`);
  else if (l.casa) {
    const h = l.casa;
    if (!h.feito) { const o = casaDosOutros71(h.id)!.caps[h.cap].ops, k = (o[0][1].est ?? 0) <= (o[1][1].est ?? 0) ? 0 : 1; u.push(decidir(v, k, true)); }
    h.feito = undefined; h.t = Math.min(h.t, v.t); for (const g of Object.values(h.g)) g.idade += 1;
    if (h.cap >= 4) u.push(sair(v, h));
  }
  for (const f of l.feitas) if (f.bom && !f.voltou && v.t - f.t >= 60 && !u.some(x => x.startsWith('Notícia'))) { f.voltou = true; for (const g of Object.values(f.g)) g.idade += Math.round((v.t - f.t) / 12); u.push(`Notícia de uma casa antiga. ${falaLida71(v, casaDosOutros71(f.id)!.volta, f.g)}`); sentirLida71(v, { fel: 4 }, ''); }
  l.n += 1; l.t = v.t; l.sit = undefined;
  if (l.casa) { const s = rngDe(v.id, 'dia-lida71', v.t).chance(0.5) ? sortearSit71(v, l.of, DIAS_DA_CASA71, ctxLida71(v), rngDe(v.id, 'sit-lida71', v.t)) : undefined; if (s) l.sit = { id: s.id }; }
  l.ult = u; for (const x of u) nota(l, v.t, x);
});
ESPERAS58.push(v => { const l = L(v), c = l && lidaDeCasa71(v) === l.of ? capCasa71(v) : undefined; return c ? { id: `lida71:${c.casa.id}:${l!.casa!.cap}`, titulo: falaCasa71(v, c.cap.t), onde: 'Trabalho › A casa' } : undefined; });
