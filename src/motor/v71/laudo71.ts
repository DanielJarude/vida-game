/**
 * VIDA 71 · O LAUDO: o trabalho em andamento de quem é perito (`v.investigar71.lau`).
 *
 *   a bancada     uma pergunta, um material que acaba e exames que se atrapalham: um molha o papel que o outro precisava
 *                 seco. São três exames por ano. O que sobra do material fica guardado para quem quiser repetir.
 *   a conclusão   afirmar que sim, afirmar que não ou escrever que a prova não garante. Quem decide o quanto afirmar é você.
 *   o tribunal    um ou dois anos depois, com outro laudo já na bancada, chamam para explicar aquele
 *   o rumo        documentos, laboratório, máquinas ou som e imagem: muda os pedidos que chegam
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade, parceiro } from '../nucleo';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { portaLaudo71 } from '../sistemas/portas71';
import { dinheiro as fmt } from '../texto';
import { farda403, unidadeAtual403 } from '../v40/farda/farda403';
import { gastar70, laco70, podePagar70, preco70 } from '../v70/efeitos70';
import { dizer70, type Gente70 } from '../v70/dados/molde70';
import { desemp71, gentil71 } from './inquerito71';
import { marcar71, retrato71, sortear71 } from './retrato71';
import { BOM_SIM71, EVENTOS_LAU71, GUARDA71, laudo71, LAUDOS71, RUMOS71, type CtxLau71, type EfLau71, type Exame71, type Rumo71 } from './dados/laudos71';

export type Diz71 = 'sim' | 'nao' | 'duvida';
export interface LaudoAberto71 { id: string; t: number; /** A resposta. A tela nunca lê. */ sim: boolean; x: Gente70; resta: number; feitos: string[]; extra?: number }
export interface Bancada71 {
  desde: number; t: number; mun: string; n: number; usou: number; extra: number;
  par: { g: Gente70; t: number; conf: number }; quem: Gente70; adv: Gente70;
  /** Quanto o tribunal ouve você, 0..100. */ nome: number; rumo?: Rumo71; tRumo?: number;
  mesa: string[]; laudo?: LaudoAberto71; juri: { l: LaudoAberto71; diz: Diz71; t: number; chamou?: boolean }[];
  feitos: { id: string; t: number; ok: 0 | 1 | 2; x: Gente70; bom?: boolean; veio?: boolean }[];
  ev?: { id: string; q?: string; s?: number }; ult: string[]; hist: { t: number; texto: string }[];
}
export type OpLaudo71 = { o: 'investigar71'; de: 'lau' } & ({ acao: 'abrir' } | { acao: 'pegar'; id: string } | { acao: 'exame'; id: string } | { acao: 'concluir'; diz: Diz71 } | { acao: 'juri'; op: number } | { acao: 'rumo'; r: Rumo71 } | { acao: 'evento'; op: number });
export const EXAMES_ANO71 = 3, FIRME71 = 3;

const lau = (v: Vida) => v.investigar71?.lau;
const eu = (v: Vida): Gente70 => ({ nome: v.eu.nome, sobrenome: v.eu.sobrenome, genero: v.eu.genero, idade: idade(v) });
export const fala71 = (v: Vida, t: string, x?: Gente70, mais: Record<string, Gente70> = {}): string => { const b = lau(v)!; return dizer70(t, { gente: { eu: eu(v), p: b.par.g, d: b.quem, g: b.adv, ...(x ? { x } : {}), ...mais }, ano: anoDe(v.t) }); };
/** O quanto os exames feitos provam: 3 ou mais aguentam uma afirmação. */
export const firmeza71 = (l: LaudoAberto71): number => (laudo71(l.id)?.ex ?? []).reduce((n, e) => n + (l.feitos.includes(e.id) ? e.f : 0), 0);
export const exames71 = (b: Bancada71): number => Math.max(0, EXAMES_ANO71 + b.extra - b.usou);
export const estragado71 = (l: LaudoAberto71, id: string): Exame71 | undefined => laudo71(l.id)?.ex.find(e => e.estraga === id && l.feitos.includes(e.id));
export const pessoaDoLaudo71 = (v: Vida, id: string): Gente70 => { const b = lau(v)!, d = laudo71(id)!; return gentil71(v, rngDe(v.id, 'lau71', id, b.n), d.x[2], new Set([v.eu.nome, b.par.g.nome, b.quem.nome, b.adv.nome])); };

function ctx(v: Vida): CtxLau71 {
  const b = lau(v)!, r = retrato71(v), m = parceiro(v)?.p;
  return { br: r.pais === 'BR', ano: r.ano, r, laudo: !!b.laudo, exames: b.laudo?.feitos.length ?? 0, anosDeCasa: (v.t - (v.trabalho.atual?.tInicio ?? v.t)) / 12, genetica: unidadeAtual403(v)?.id === 'genetica',
    salvo: b.feitos.find(f => f.bom && !f.veio)?.x.nome, filho: r.mora.find(x => x.idade >= 7 && x.idade <= 14 && v.vinculos[x.p.id]?.parentesco === 'filho')?.p, amor: m && r.mora.some(x => x.p.id === m.id) ? m : undefined, bicho: r.bichos[0] };
}
const PALAVRA: [keyof EfLau71, string, string][] = [['nome', 'o tribunal ouve você mais', 'o tribunal ouve você menos'], ['des', 'o seu desempenho sobe', 'o seu desempenho cai'], ['par', 'a confiança de {p} sobe', 'a confiança de {p} cai'], ['fel', 'o ânimo sobe', 'o ânimo cai'], ['est', 'o estresse sobe', 'o estresse cai'], ['q', 'o laço com {q} melhora', 'o laço com {q} piora']];
const REAGENTE = 300;
const dizEf = (v: Vida, e: EfLau71): string => { const l = [e.conta ? `sai ${fmt(preco70(v, REAGENTE))} da sua conta` : '', e.hora ? (e.hora > 0 ? 'um exame a mais neste ano' : 'um exame a menos neste ano') : '', e.porcao ? 'perde uma porção do material' : '', ...PALAVRA.map(([k, s, c]) => { const n = e[k]; return n ? (n > 0 ? s : c) : ''; })].filter(Boolean).join('; '); return l ? `${l[0].toUpperCase()}${l.slice(1)}.` : 'Nada muda agora.'; };
function falar(v: Vida): (t: string) => string {
  const b = lau(v)!, q = b.ev?.q ? v.pessoas[b.ev.q] : undefined, s = b.ev?.s === undefined ? undefined : b.feitos[b.ev.s]?.x;
  return t => fala71(v, t, b.laudo?.x, { ...(q ? { q: { nome: q.nome, sobrenome: q.sobrenome, genero: q.genero, idade: 0 } } : {}), ...(s ? { salvo: s } : {}) });
}
export function eventoLau71(v: Vida): { id: string; titulo: string; texto: string; ops: { rotulo: string; ef: string }[] } | undefined {
  const b = lau(v), e = b?.ev && EVENTOS_LAU71.find(x => x.id === b.ev!.id); if (!b || !e) return undefined;
  const f = falar(v); return { id: e.id, titulo: f(e.t), texto: f(e.s), ops: e.ops.map(o => ({ rotulo: f(o[0]), ef: f(dizEf(v, o[1])) })) };
}

/* ------------------------------------------------------------------ mudar */

const nota = (b: Bancada71, t: number, texto: string) => { b.hist = [{ t, texto }, ...b.hist].slice(0, 24); };
function porNaMesa(v: Vida): void {
  const b = lau(v)!, ano = anoDe(v.t), r = rngDe(v.id, 'mesalau71', v.t, b.n), gen = unidadeAtual403(v)?.id === 'genetica', l: string[] = [];
  const casos = LAUDOS71.filter(d => (!d.desde || ano >= d.desde) && (!d.ate || ano <= d.ate) && !b.juri.some(j => j.l.id === d.id)).map(d => ({ id: d.id, peso: (b.rumo === d.rumo ? 6 : 1) * (gen && d.rumo === 'corpo' ? 4 : 1), regra: { espera: 15 } }));
  for (let k = 0; k < 2; k++) { const x = sortear71(v, 'lau', casos.filter(y => !l.includes(y.id)), 0, r, false); if (x) l.push(x.id); }
  b.mesa = l;
}
function aplicar(v: Vida, op: number): string {
  const b = lau(v)!, d = EVENTOS_LAU71.find(x => x.id === b.ev?.id); if (!d) { b.ev = undefined; return ''; }
  // Sem resposta no ano, vale a saída que não custa dinheiro.
  const k = op < 0 ? d.ops.findIndex(o => !o[1].conta) : op, [, e, t] = d.ops[k] ?? d.ops[0], s = falar(v)(t);
  if (e.conta) gastar70(v, 'Material de laboratório', preco70(v, REAGENTE));
  if (e.hora) b.extra += e.hora; if (e.porcao && b.laudo) b.laudo.resta = Math.max(0, b.laudo.resta + e.porcao); if (e.nome) b.nome = clamp(b.nome + e.nome); if (e.par) b.par.conf = clamp(b.par.conf + e.par);
  if (e.des) desemp71(v, e.des); if (e.est) v.mente.estresse = clamp(v.mente.estresse + e.est); if (e.fel) v.mente.felicidade = clamp(v.mente.felicidade + e.fel); if (e.q) laco70(v, b.ev!.q, e.q);
  if (d.id === 'salvo' && b.ev!.s !== undefined && b.feitos[b.ev!.s]) b.feitos[b.ev!.s].veio = true;
  b.ev = undefined; nota(b, v.t, s); return s;
}
/** O julgamento que chegou. `op`: 0 explica, 1 garante, 2 recua. */
export function chamado71(v: Vida): Bancada71['juri'][number] | undefined { return lau(v)?.juri.find(j => j.chamou); }
function julgar(v: Vida, op: number): string {
  const b = lau(v)!, j = chamado71(v)!, l = j.l, d = laudo71(l.id)!, f = firmeza71(l), certo = j.diz === (l.sim ? 'sim' : 'nao'), r = rngDe(v.id, 'juri71', l.id, l.t), sobrou = l.resta > 0;
  let p = j.diz === 'duvida' ? (f < FIRME71 ? 1 : -1) : !certo ? -4 : f >= FIRME71 ? 2 : 0;
  p += op === 0 ? 1 : op === 1 ? (f >= 4 && certo ? 1 : -1) : f <= 2 ? 1 : -1; p += sobrou ? 1 : -1; if (b.nome >= 70) p += 1;
  const g = GUARDA71[(r.int(0, 4) + b.feitos.length) % GUARDA71.length], T = (t: string) => fala71(v, t, l.x), guarda = `${T(g[0])} ${T(sobrou ? g[1] : g[2])}`, fim = T(l.sim ? d.fim.sim : d.fim.nao);
  const ok = (p >= 2 ? 2 : p >= 0 ? 1 : 0) as 0 | 1 | 2, meio = ok === 2 ? (j.diz === 'duvida' ? 'O juiz agradeceu a franqueza e decidiu com o resto das provas.' : 'O juiz decidiu com o seu laudo na mão.') : ok === 1 ? 'O juiz aceitou o laudo com uma ressalva e quis ouvir mais gente.' : certo ? 'O juiz mandou refazer tudo com outra pessoa, que chegou à mesma resposta.' : 'O juiz mandou refazer tudo com outra pessoa, que chegou a uma resposta diferente da sua.';
  const bom = l.sim === BOM_SIM71.includes(l.id);
  b.feitos = [...b.feitos, { id: l.id, t: v.t, ok, x: l.x, ...(ok === 2 && certo && bom ? { bom: true } : {}) }].slice(-30); b.juri = b.juri.filter(x => x !== j);
  b.nome = clamp(b.nome + (ok === 2 ? 8 : ok === 1 ? 1 : -10)); desemp71(v, ok === 2 ? 6 : ok === 1 ? 1 : -5); v.mente.felicidade = clamp(v.mente.felicidade + (ok === 2 ? 5 : ok ? 0 : -4)); v.mente.estresse = clamp(v.mente.estresse + 3);
  const fa = farda403(v), elogio = ok === 2 && certo && f >= 5 && fa; if (elogio) elogio.elogios += 1;
  const s = `${guarda} ${meio} ${fim}${elogio ? ' Elogio na sua ficha.' : ''}`;
  nota(b, v.t, `${d.nome}: ${meio} ${fim}`); escrever(v, { texto: `No tribunal, por ${d.nome.charAt(0).toLowerCase()}${d.nome.slice(1)}. ${meio} ${fim}`, relevancia: 'biografia', tema: 'trabalho', tom: ok === 2 ? 'bom' : ok ? 'neutro' : 'ruim', escolha: true });
  return s;
}

/* ------------------------------------------------------------------ agir */

export function dispLaudo71(v: Vida, op: OpLaudo71): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  if (!portaLaudo71(v)) return bloqueio('requisito', 'É trabalho de perito.');
  const b = lau(v); if (op.acao === 'abrir') return b ? bloqueio('impossivel', 'A bancada já é sua.') : PERMITIDO;
  if (!b) return bloqueio('requisito', 'Primeiro, escolha uma bancada.');
  const l = b.laudo;
  switch (op.acao) {
    case 'evento': { const e = eventoLau71(v); if (!e?.ops[op.op]) return bloqueio('impossivel', 'Isso já se resolveu.'); return EVENTOS_LAU71.find(x => x.id === e.id)!.ops[op.op][1].conta ? podePagar70(v, preco70(v, REAGENTE)) : PERMITIDO; }
    case 'juri': return chamado71(v) && op.op >= 0 && op.op < 3 ? PERMITIDO : bloqueio('impossivel', 'Ninguém chamou você ao tribunal.');
    case 'pegar': return l ? bloqueio('incompativel', 'Um laudo por vez na bancada.') : b.mesa.includes(op.id) ? PERMITIDO : bloqueio('impossivel', 'Esse pedido não está na fila.');
    case 'rumo': return !RUMOS71[op.r] ? bloqueio('impossivel', 'Essa área não existe.') : (RUMOS71[op.r].desde ?? 0) > anoDe(v.t) ? bloqueio('impossivel', 'Ainda não existe uma sala para isso.') : b.rumo === op.r ? bloqueio('incompativel', 'Já é a sua área.') : b.feitos.length + b.juri.length < 2 ? bloqueio('requisito', 'Depois de dois laudos entregues.') : b.tRumo !== undefined && v.t - b.tRumo < 72 ? bloqueio('incompativel', 'Você mudou de área há menos de seis anos.') : PERMITIDO;
    case 'concluir': return !l ? bloqueio('requisito', 'Não há laudo na bancada.') : l.feitos.length ? PERMITIDO : bloqueio('requisito', 'Sem um exame, não há o que concluir.');
    default: {
      const e = l && laudo71(l.id)?.ex.find(x => x.id === op.id); if (!l || !e || l.feitos.includes(e.id)) return bloqueio('impossivel', 'Esse exame já foi feito.');
      const est = estragado71(l, e.id); if (est) return bloqueio('impossivel', `O material já não serve para isso, depois de "${fala71(v, est.r, l.x)}".`);
      return e.custa > l.resta ? bloqueio('requisito', 'Não sobrou material para isso.') : exames71(b) > 0 ? PERMITIDO : bloqueio('incompativel', 'A bancada já está cheia neste ano. O ano que vem traz mais.');
    }
  }
}
function abrir(v: Vida): string {
  const r = rngDe(v.id, 'bancada71', v.t), us = new Set([v.eu.nome]);
  v.investigar71 = { ...v.investigar71, lau: { desde: v.t, t: v.t, mun: v.moradia.municipioId, n: 0, usou: 0, extra: 0, par: { g: gentil71(v, r, r.int(24, 44), us), t: v.t, conf: 50 }, quem: gentil71(v, r, 48, us), adv: gentil71(v, r, 42, us), nome: 40, mesa: [], juri: [], feitos: [], ult: [], hist: [] } };
  porNaMesa(v); return `${lau(v)!.par.g.nome} divide a bancada com você e já marcou metade dela com fita. Há dois pedidos na fila.`;
}
export function fazerLaudo71(v: Vida, op: OpLaudo71): string {
  if (!podeTentar(dispLaudo71(v, op))) return '';
  if (op.acao === 'abrir') return abrir(v);
  const b = lau(v)!, l = b.laudo;
  switch (op.acao) {
    case 'evento': return aplicar(v, op.op);
    case 'juri': return julgar(v, op.op);
    case 'rumo': b.rumo = op.r; b.tRumo = v.t; if (!b.laudo) porNaMesa(v); escrever(v, { texto: `Escolheu a sua área na perícia: ${RUMOS71[op.r].nome.toLowerCase()}.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true }); return `A placa da porta mudou: ${RUMOS71[op.r].nome.toLowerCase()}. Os pedidos dessa área passam a vir para você.`;
    case 'pegar': { const d = laudo71(op.id)!; marcar71(v, 'lau', d.id); b.laudo = { id: d.id, t: v.t, sim: rngDe(v.id, 'simlau71', d.id, v.t).chance(0.5), x: pessoaDoLaudo71(v, d.id), resta: d.mat[1], feitos: [] }; b.mesa = []; return `Chegou, com lacre e recibo: ${d.mat[0]}. A pergunta é uma só.`; }
    case 'exame': { const e = laudo71(l!.id)!.ex.find(x => x.id === op.id)!; l!.feitos.push(e.id); l!.resta -= e.custa; b.usou += 1; return fala71(v, l!.sim ? e.sim : e.nao, l!.x); }
    case 'concluir': { b.juri.push({ l: l!, diz: op.diz, t: v.t }); b.laudo = undefined; porNaMesa(v); return `${op.diz === 'duvida' ? 'O laudo diz que a prova não garante nem que sim nem que não.' : `O laudo afirma que ${op.diz === 'sim' ? 'sim' : 'não'}.`} ${l!.resta > 0 ? `O que sobrou de ${laudo71(l!.id)!.mat[0].replace(/^(um|uma|dois|duas|três|quatro|seis|sete|doze) /, '')} foi para o cofre, com lacre.` : 'Não sobrou nada para guardar.'} Um dia, vão chamar você para explicar.`; }
  }
}

/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => {
  const b = lau(v); if (!b) return;
  if (!portaLaudo71(v)) {
    if (v.justica?.prisao) return;
    escrever(v, { texto: `Deixou a perícia${b.feitos.length ? ` depois de explicar ${b.feitos.length} ${b.feitos.length === 1 ? 'laudo' : 'laudos'} no tribunal` : ''}. ${b.laudo ? `${laudo71(b.laudo.id)?.nome} ficou na bancada, com ${b.par.g.nome}.` : `${b.par.g.nome} tirou a fita do meio da bancada.`}`, relevancia: 'biografia', tema: 'trabalho' });
    v.investigar71 = { ...v.investigar71, lau: undefined }; return;
  }
  if (b.mun !== v.moradia.municipioId) {
    const velho = b.par.g.nome, nome = b.laudo && laudo71(b.laudo.id)?.nome; abrir(v); const c = lau(v)!; Object.assign(c, { desde: b.desde, feitos: b.feitos, nome: b.nome, rumo: b.rumo, tRumo: b.tRumo, hist: b.hist }); porNaMesa(v);
    c.ult = [`Cidade nova, laboratório novo. ${nome ? `${nome}: o material ficou com ${velho}.` : `${velho} mandou a sua caneca pelo correio.`} Quem divide a bancada com você agora é ${c.par.g.nome}.`]; return;
  }
  const l: string[] = [];
  if (b.ev) l.push(aplicar(v, -1));
  const ch = chamado71(v); if (ch) l.push(`${laudo71(ch.l.id)?.nome}: você foi ao tribunal e leu o laudo em voz alta. ${julgar(v, 0)}`);
  if (!b.laudo && b.mesa.length && !b.usou && v.t - b.t >= 12 && !b.juri.some(j => j.t > b.t)) l.push(`O pedido de cima da fila foi para a sua bancada. ${fazerLaudo71(v, { o: 'investigar71', de: 'lau', acao: 'pegar', id: b.mesa[0] })}`);
  const a = b.laudo;
  if (a && !b.usou) {
    const e = laudo71(a.id)!.ex.filter(x => x.f && !a.feitos.includes(x.id) && x.custa < Math.max(1, a.resta) && !estragado71(a, x.id)).slice(0, 2);
    for (const x of e) { a.feitos.push(x.id); a.resta -= x.custa; l.push(`${b.par.g.nome} adiantou um exame. ${fala71(v, a.sim ? x.sim : x.nao, a.x)}`); }
  }
  if (a && v.t - a.t >= 24 && a.feitos.length) { const f = firmeza71(a), diz: Diz71 = f >= FIRME71 ? (a.sim ? 'sim' : 'nao') : 'duvida'; b.juri.push({ l: a, diz, t: v.t }); b.laudo = undefined; l.push(`${laudo71(a.id)?.nome}: o prazo acabou, e o laudo saiu com o que havia. ${diz === 'duvida' ? 'Ele diz que a prova não garante.' : `Ele afirma que ${diz === 'sim' ? 'sim' : 'não'}.`}`); }
  else if (a) l.push(`${laudo71(a.id)?.nome}: ${b.quem.nome} telefonou onze vezes neste ano. Falta concluir.`);
  b.n += 1; b.usou = 0; b.extra = 0; b.t = v.t; for (const g of [b.par.g, b.quem, b.adv]) g.idade += 1;
  const troca = (g: Gente70, i: number) => gentil71(v, rngDe(v.id, 'trocalau71', v.t, i), i, new Set([v.eu.nome, b.par.g.nome, b.quem.nome, b.adv.nome])) ?? g;
  if (b.par.g.idade >= 63) { const n = b.par.g.nome; b.par = { g: troca(b.par.g, 27), t: v.t, conf: 50 }; l.push(`${n} se aposentou. A fita na bancada ficou, e ${b.par.g.nome} perguntou para que servia.`); }
  if (b.quem.idade >= 66) b.quem = troca(b.quem, 45); if (b.adv.idade >= 72) { const n = b.adv.nome; b.adv = troca(b.adv, 35); l.push(`${n} se aposentou dos tribunais e mandou um cartão: "Senti medo de você duas vezes".`); }
  const r = rngDe(v.id, 'anolau71', v.t), j = b.juri.find(x => v.t - x.t >= 24 || (v.t - x.t >= 12 && r.chance(0.6))); if (j) j.chamou = true;
  if (!b.laudo) porNaMesa(v);
  if (r.chance(0.8)) { const c = ctx(v), e = sortear71(v, 'evlau', EVENTOS_LAU71.map(x => ({ ...x, regra: { espera: x.id === 'salvo' ? 7 : 16 } })), c, r); if (e) b.ev = { id: e.id, q: e.q?.(c)?.id, ...(e.id === 'salvo' ? { s: b.feitos.findIndex(f => f.bom && !f.veio) } : {}) }; }
  b.ult = l.filter(Boolean); for (const x of b.ult) nota(b, v.t, x);
});
ESPERAS58.push(v => {
  const b = lau(v); if (!b || !portaLaudo71(v)) return undefined;
  const j = chamado71(v); if (j) return { id: `investigar71:juri:${j.l.id}:${b.n}`, titulo: `Chamaram você ao tribunal: ${laudo71(j.l.id)?.nome}`, onde: 'Trabalho › Perícia' };
  const e = eventoLau71(v); return e ? { id: `investigar71:${e.id}:${b.n}`, titulo: e.titulo, onde: 'Trabalho › Perícia' } : undefined;
});
