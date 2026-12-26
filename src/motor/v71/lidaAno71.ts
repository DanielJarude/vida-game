/**
 * VIDA 71 · O ANO DO MAR E DA TERRA (`v.lida71.ano`), para quem não é dono dela.
 *
 *   pesca e roça     dois sinais do tempo, um plano para a temporada e o que fazer quando ela para (o defeso, a entressafra)
 *   quem manda       o mestre do barco ou quem dá o serviço: com confiança, vem o barco próprio ou o contrato no papel
 *   o conselho       quem é da agronomia tem três produtores com nome; vê, cava se quiser, recomenda, e a colheita responde no outro ano
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { dinheiro } from '../texto';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { lidaDoAno71 } from '../sistemas/portas71';
import type { Gente70 } from '../v70/dados/molde70';
import { gentil71 } from './inquerito71';
import { sortear71 } from './retrato71';
import { ctxLida71, dizLida71, emDinheiro71, falaLida71, sentirLida71, sitDaLida71, sortearSit71, type EfLida71 } from './lidaBase71';
import { DIAS_DO_ANO71, LAVOURAS71, PARADAS71, PLANOS71, SINAIS71, type Lavoura71, type OfAno71, type Parada71, type Plano71 } from './dados/anoDaLida71';

export interface Produtor71 { g: Gente70; conf: number; t: number; certos: number; n: number }
export interface LidaAno71 {
  of: OfAno71; desde: number; t: number; mun: string; n: number; c: Gente70; conf: number;
  /** Pesca e roça. `tempo` é o que vem de verdade; a tela só mostra os sinais. */
  sinais: string[]; tempo?: 'bom' | 'ruim'; plano?: { id: string; fim: string }; parada?: { id: string; fim: string }; pronto?: boolean; semRede?: boolean; firme?: number;
  /** Agronomia. */
  prods: Produtor71[]; rumo?: Lavoura71['rumo']; tRumo?: number; lav?: { id: string; p: number; cavou?: boolean; op?: number }; certos: number; erros: number;
  sit?: { id: string; fim?: string }; ult: string[]; hist: { t: number; texto: string }[];
}
export type OpLidaAno71 = { o: 'lida71'; de: 'ano' } & ({ acao: 'abrir' } | { acao: 'plano'; id: string } | { acao: 'parada'; id: string } | { acao: 'firmar' } | { acao: 'cavar' } | { acao: 'indicar'; op: number } | { acao: 'rumo'; id: Lavoura71['rumo'] } | { acao: 'sit'; op: number });

const L = (v: Vida) => v.lida71?.ano;
export const RUMOS71: Record<Lavoura71['rumo'], [string, string]> = { lavoura: ['Lavoura', 'Grão, cana, terra grande'], pomar: ['Pomar e horta', 'Fruta, muda, flor'], pasto: ['Pasto e leite', 'Capim, gado, latão'] };
export const lavoura71 = (id?: string): Lavoura71 | undefined => LAVOURAS71.find(x => x.id === id);
export const falaAno71 = (v: Vida, t: string, a?: Gente70): string => { const l = L(v)!; return falaLida71(v, t, { c: l.c, ...(a ? { a } : {}) }); };
export const dizAno71 = (v: Vida, e: EfLida71): string => dizLida71(v, e, { c: L(v)!.of === 'agr' ? undefined : L(v)!.c.nome });
export const sitAno71 = (v: Vida) => sitDaLida71(DIAS_DO_ANO71, L(v)?.sit?.id);
export const planos71 = (of: OfAno71): readonly Plano71[] => PLANOS71.filter(p => p.of === of);
export const paradas71 = (v: Vida): readonly Parada71[] => { const c = ctxLida71(v); return PARADAS71.filter(p => p.of === L(v)?.of && (!p.quando || p.quando(c))); };
export const CUSTO_BARCO71 = 3.5;
const nota = (l: LidaAno71, t: number, texto: string) => { l.hist = [{ t, texto }, ...l.hist].slice(0, 24); };
function efeito(v: Vida, e: EfLida71, rotulo: string): void { const l = L(v)!; sentirLida71(v, e, rotulo); l.conf = clamp(l.conf + (e.c ?? 0)); }
/** Um texto que ainda não se leu, entre os do mesmo desfecho. */
function conto(v: Vida, chave: string, l: readonly string[]): string {
  const c = ctxLida71(v), r = rngDe(v.id, 'conto-lida71', chave, v.t), x = sortear71(v, 'anolida', l.map((_, k) => ({ id: `${chave}${k}`, regra: { espera: 14 } })), c, r);
  return l[x ? +x.id.slice(chave.length) : r.int(0, l.length - 1)];
}

function preparar(v: Vida): void {
  const l = L(v)!, r = rngDe(v.id, 'ano-lida71', v.t), c = ctxLida71(v);
  l.plano = l.parada = l.lav = l.sit = undefined; l.sinais = [];
  if (l.of !== 'agr') {
    l.tempo = r.chance(0.58) ? 'bom' : 'ruim';
    // Os sinais acertam três vezes em quatro, e às vezes discordam.
    for (let k = 0; k < 2; k++) {
      const diz = r.chance(0.76) ? l.tempo : l.tempo === 'bom' ? 'ruim' : 'bom';
      const s = sortear71(v, 'sinallida', SINAIS71.filter(x => x.of === l.of && x.diz === diz && !l.sinais.includes(x.id)).map(x => ({ id: x.id, regra: { espera: 3 } })), c, r); if (s) l.sinais.push(s.id);
    }
    if (l.n % 2 === 1 || r.chance(0.25)) { const s = sortearSit71(v, l.of, DIAS_DO_ANO71, c, r); if (s) l.sit = { id: s.id }; }
    return;
  }
  const us = new Set([v.eu.nome, ...l.prods.map(p => p.g.nome)]);
  while (l.prods.length < 3) l.prods.push({ g: gentil71(v, r, r.int(34, 66), us), conf: 45, t: v.t, certos: 0, n: 0 });
  const x = sortear71(v, 'lavouralida', LAVOURAS71.filter(y => (!y.desde || c.ano >= y.desde) && (!y.br || c.br)).map(y => ({ id: y.id, peso: y.rumo === l.rumo ? 6 : l.rumo ? 0.6 : 1, regra: { espera: 24 } })), c, r);
  if (x) { const menos = Math.min(...l.prods.map(p => p.n)); l.lav = { id: x.id, p: l.prods.findIndex(p => p.n === menos) }; }
  if (!x || r.chance(0.5)) { const s = sortearSit71(v, 'agr', DIAS_DO_ANO71, c, r); if (s) l.sit = { id: s.id }; }
}
function abrir(v: Vida): string {
  const of = lidaDoAno71(v)!, r = rngDe(v.id, 'ano1-lida71', v.t);
  v.lida71 = { ...v.lida71, ano: { of, desde: v.t, t: v.t, mun: v.moradia.municipioId, n: 0, c: gentil71(v, r, r.int(44, 58), new Set([v.eu.nome])), conf: 45, sinais: [], prods: [], certos: 0, erros: 0, ult: [], hist: [] } };
  preparar(v); return falaAno71(v, { pes: 'O barco é de {c}, que conhece cada pedra da barra e não elogia ninguém.', rur: 'A terra é de {c}. A cerca, a colheita e as costas são de quem trabalha.', agr: 'Três produtores deixaram recado. Nenhum acredita em quem não suja a bota.' }[of]);
}
function planejar(v: Vida, p: Plano71, so = false): string {
  const l = L(v)!, bom = l.tempo === 'bom', s = falaAno71(v, conto(v, `${p.id}${bom ? 'b' : 'r'}`, p.diz[bom ? 'bom' : 'ruim']));
  const din = (bom ? p.bom : p.ruim) * (l.semRede && bom && p.bom > 0 ? 0.5 : 1) + (p.id !== 'consertar' && l.of === 'pes' ? (l.pronto ? 0.15 : 0) + (l.firme && bom ? 0.12 : 0) : 0) + (p.id === 'diaria' && l.firme ? 0.12 : 0);
  efeito(v, { din: so ? din / 2 : din, est: Math.round(p.est * 0.6), c: so ? 0 : p.c, des: so ? 0 : bom ? 5 : 3, fel: bom ? 2 : -1 }, l.of === 'pes' ? 'Pesca da temporada' : 'Safra');
  l.pronto = p.id === 'consertar'; l.semRede = undefined;
  const g = emDinheiro71(v, so ? din / 2 : din), t = g ? `${s} ${din > 0 ? 'Ficaram' : 'Custou'} ${reais(g)}.` : s; l.plano = { id: p.id, fim: t }; nota(l, v.t, t); return t;
}
const reais = (x: number) => dinheiro(x);
function parar(v: Vida, p: Parada71): string {
  const l = L(v)!, pego = !!p.risco && rngDe(v.id, 'fiscal-lida71', v.t).chance(p.risco), s = falaAno71(v, conto(v, `${p.id}${pego ? 'x' : ''}`, pego ? p.flagra! : p.diz));
  if (pego) { efeito(v, { din: -0.7, est: p.est + 4, fel: -5, c: -6 }, 'Multa da pesca'); l.semRede = true; } else efeito(v, { din: p.din, est: p.est, fel: p.risco ? -2 : p.fel, des: p.id === 'curso' ? 6 : 0 }, p.r);
  const g = pego ? -0.7 : p.din, t = g ? `${s} ${g > 0 ? 'Entraram' : 'Saíram'} ${reais(emDinheiro71(v, g))}.` : s; l.parada = { id: p.id, fim: t }; nota(l, v.t, t);
  if (pego) escrever(v, { texto: s, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' }); return t;
}

export function dispLidaAno71(v: Vida, op: OpLidaAno71): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const of = lidaDoAno71(v), l = L(v); if (!of) return bloqueio('requisito', 'É trabalho do mar ou da terra.');
  if (op.acao === 'abrir') return l ? bloqueio('impossivel', 'O ano já começou.') : PERMITIDO;
  if (!l || l.of !== of) return bloqueio('requisito', 'Primeiro, comece o ano.');
  const agr = of === 'agr';
  switch (op.acao) {
    case 'plano': return !agr && !l.plano && planos71(of).some(p => p.id === op.id) ? PERMITIDO : bloqueio('impossivel', 'A temporada já tem plano.');
    case 'parada': return agr || l.parada || !paradas71(v).some(p => p.id === op.id) ? bloqueio('impossivel', 'Isso já se resolveu.') : !l.plano ? bloqueio('requisito', 'Antes, a temporada.') : PERMITIDO;
    case 'firmar': return agr || l.firme ? bloqueio('impossivel', 'Já está feito.') : l.conf < 60 ? bloqueio('requisito', `${l.c.nome} ainda não confia o bastante.`) : of === 'pes' && v.financas.conta < emDinheiro71(v, CUSTO_BARCO71) ? bloqueio('requisito', `O barco usado custa ${reais(emDinheiro71(v, CUSTO_BARCO71))}.`) : PERMITIDO;
    case 'cavar': return l.lav && l.lav.op === undefined && !l.lav.cavou ? PERMITIDO : bloqueio('impossivel', 'Já se olhou de perto.');
    case 'indicar': return l.lav && l.lav.op === undefined && lavoura71(l.lav.id)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Já está recomendado.');
    case 'rumo': return !agr || !RUMOS71[op.id] || l.rumo === op.id ? bloqueio('impossivel', 'Já é o seu caminho.') : l.tRumo !== undefined && v.t - l.tRumo < 36 ? bloqueio('incompativel', 'Três anos num caminho antes de tomar outro.') : PERMITIDO;
    default: return !l.sit?.fim && sitAno71(v)?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Isso já passou.');
  }
}
export function fazerLidaAno71(v: Vida, op: OpLidaAno71): string {
  if (!podeTentar(dispLidaAno71(v, op))) return '';
  if (op.acao === 'abrir') return abrir(v);
  const l = L(v)!;
  switch (op.acao) {
    case 'plano': return planejar(v, PLANOS71.find(p => p.id === op.id)!);
    case 'parada': return parar(v, PARADAS71.find(p => p.id === op.id)!);
    case 'firmar': {
      l.firme = v.t; if (l.of === 'pes') efeito(v, { din: -CUSTO_BARCO71, fel: 8 }, 'Barco usado'); else efeito(v, { fel: 5, est: -3 }, '');
      const s = falaAno71(v, l.of === 'pes' ? 'O barco velho de {c} agora é seu. Tem dois nomes pintados e um remendo que só {c} explica. {c} ficou para navegar com você.' : '{c} pôs no papel: a função, o valor do dia e a data. Leu em voz alta, e você assinou devagar.');
      escrever(v, { texto: s, relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true }); nota(l, v.t, s); return s;
    }
    case 'cavar': l.lav!.cavou = true; efeito(v, { est: 2 }, ''); return lavoura71(l.lav!.id)!.cava;
    case 'indicar': l.lav!.op = op.op; return `${l.prods[l.lav!.p].g.nome} anotou no caderno. A resposta vem com a colheita.`;
    case 'rumo': l.rumo = op.id; l.tRumo = v.t; return `Os recados agora são quase todos de ${RUMOS71[op.id][0].toLowerCase()}.`;
    default: { const d = sitAno71(v)!, o = d.ops[op.op], s = falaAno71(v, o[2]); efeito(v, o[1], d.t); l.sit!.fim = s; nota(l, v.t, `${d.t}: ${s}`); return s; }
  }
}
/** A colheita responde ao conselho; sem conselho, o produtor se vira. */
function colher(v: Vida): string[] {
  const l = L(v)!, k = l.lav, d = lavoura71(k?.id); if (!k || !d) return []; const p = l.prods[k.p], u: string[] = []; p.n += 1;
  if (k.op === undefined) { p.conf = clamp(p.conf - 6); return [`${d.nome}. ${p.g.nome} esperou o seu conselho e acabou seguindo o do vizinho.`]; }
  const certo = k.op === d.certo; u.push(`${d.nome}. ${falaAno71(v, d.ops[k.op][1], p.g)}`);
  if (certo) { p.certos += 1; l.certos += 1; p.conf = clamp(p.conf + 14); sentirLida71(v, { des: 5, fel: 4, din: 0.15 }, `Safra de ${p.g.nome}`); } else { l.erros += 1; p.conf = clamp(p.conf - 13); sentirLida71(v, { des: -3, fel: -2, est: 3 }, ''); }
  if (p.conf <= 15) { u.push(`${p.g.nome} agradeceu e chamou outra pessoa. O recado de alguém novo ficou na sua mesa.`); l.prods = l.prods.filter(x => x !== p); }
  else if (p.certos === 3 && certo) { const s = `${p.g.nome} contou na cooperativa quem salvou a lavoura três vezes. Quando você entra, puxam uma cadeira.`; u.push(s); escrever(v, { texto: s, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' }); }
  return u;
}

registrarGanchoAntesDoAno43(v => {
  const l = L(v); if (!l) return; const of = lidaDoAno71(v);
  if (of !== l.of) {
    if (v.justica?.prisao) return;
    escrever(v, { texto: falaAno71(v, { pes: l.firme ? 'Deixou a pesca e o barco com {c}, que prometeu não mudar o nome.' : 'Deixou o barco de {c}. As mãos ainda dão nó sozinhas.', rur: 'Deixou a terra de {c}. A enxada ficou encostada no lugar de sempre.', agr: 'Entregou os cadernos de campo. Três produtores pediram o seu telefone assim mesmo.' }[l.of]), relevancia: 'biografia', tema: 'trabalho' });
    v.lida71 = { ...v.lida71, ano: undefined }; return;
  }
  if (l.mun !== v.moradia.municipioId) {
    const c = l.c.nome, a = l; abrir(v); const n = L(v)!; Object.assign(n, { desde: a.desde, hist: a.hist, certos: a.certos, erros: a.erros, rumo: a.rumo, tRumo: a.tRumo });
    if (a.firme && of === 'pes') { const x = emDinheiro71(v, CUSTO_BARCO71 * 0.7); sentirLida71(v, { din: CUSTO_BARCO71 * 0.7 }, 'Venda do barco'); n.ult = [`Você mudou de cidade e vendeu o barco de volta a ${c} por ${reais(x)}.`]; }
    else n.ult = [of === 'agr' ? 'Outra região, outra terra, outros três recados.' : `Você mudou de cidade. ${c} disse que o lugar fica guardado até a próxima temporada.`]; return;
  }
  const u: string[] = of === 'agr' ? colher(v) : [];
  if (of !== 'agr' && !l.plano) u.push(planejar(v, planos71(of)[0], true));
  l.c.idade += 1; for (const p of l.prods) p.g.idade += 1;
  if (of !== 'agr' && (l.conf <= 12 || l.c.idade >= 70)) {
    const velho = l.c.nome, foi = l.conf <= 12; l.c = gentil71(v, rngDe(v.id, 'chefe-lida71', v.t), 45, new Set([v.eu.nome, velho])); l.conf = 45; if (of === 'rur') l.firme = undefined;
    u.push(foi ? `${velho} pôs outra pessoa no seu lugar. ${l.c.nome} chamou você na mesma semana.` : `${velho} ${of === 'pes' ? 'não sai mais para o mar e acena da janela' : 'passou o serviço adiante'}. Agora é com ${l.c.nome}.`);
  }
  l.n += 1; l.t = v.t; preparar(v); l.ult = u; for (const x of u) if (of === 'agr' || !x.includes('Ficaram')) nota(l, v.t, x);
});
ESPERAS58.push(v => { const l = L(v); return l && lidaDoAno71(v) === l.of && l.lav && l.lav.op === undefined ? { id: `lida71:${l.lav.id}`, titulo: `${l.prods[l.lav.p].g.nome}: ${lavoura71(l.lav.id)!.nome.toLowerCase()}`, onde: 'Trabalho › O campo' } : undefined; });
