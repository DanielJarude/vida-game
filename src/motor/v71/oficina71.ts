/**
 * VIDA 71 · O SERVIÇO NA MÃO: a oficina do mecânico, a estrada e a obra.
 *
 * Em cada ofício há um serviço em andamento, com cliente de nome, que começa, pede de duas a cinco decisões e termina; e
 * o que se fez volta, um ou dois anos depois, pela mesma porta. O rumo que a pessoa escolhe muda o que aparece.
 *   carro     provas que gastam horas, o palpite, a peça, a entrega (aqui; `dados/oficinaCarros71`)
 *   caminhao  a viagem, com paradas, sono e carga (`oficinaVia71`)
 *   onibus    a gente da linha e a viagem do ano (`oficinaLinha71`)
 *   a obra    visita, orçamento, surpresa e acabamento, nos quatro ofícios (`oficinaObra71`)
 * O nome é o do emprego (freguesia ou desempenho), o dinheiro é fração do salário e entra uma vez só. Abrir a própria
 * oficina é o "Negócio próprio" de sempre. Estado: `v.oficina71` (opcional), só ids e números.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { habilidade } from '../sistemas/frentes';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { familiaOficina71 } from '../sistemas/portas71';
import { cap70, viva70 } from '../v70/efeitos70';
import { gente70 } from '../v70/dados/molde70';
import { sortear71 } from './retrato71';
import { aplica71, diz71, nome71, podeEf71, type Caso71x, type Ef71, type Fam71, type Op71 } from './oficinaBase71';
import { chegaViagem71, dispAndar71, eventoVia71, andar71, fazerAndar71, ligarPaga71, podeVia71, respondeVia71, viagem71 } from './oficinaVia71';
import { anoDaLinha71, caminho71, conhecidos71, quemE71, respondeLinha71 } from './oficinaLinha71';
import { achou71, chegaObra71, dispObra71, fazerObra71, obra71, OFICIOS_OBRA71, passoObra71, precos71, rumoDaArea71 } from './oficinaObra71';
import { CASOS_CAM71, RUMOS_CAM71 } from './dados/oficinaEstrada71';
import { CASOS_BUS71 } from './dados/oficinaLinha71';
import { CASOS_OBRA71, RUMOS_OBRA71, type Oficio71 } from './dados/oficinaObra71';
import { CASOS_OFICIO71, REFAZ_OBRA71 } from './dados/oficinaObra71b';
import { ctx71, fala71, novo71, opsDe71, vista71, type Oficina71, type Passo71, type Serv71, type Volta71 } from './oficinaComum71';
export type { Oficina71, Passo71 } from './oficinaComum71';
import { CARROS71, CASOS_CARRO71, RUMOS_CARRO71, type Carro71 } from './dados/oficinaCarros71';

export type OpOficina71 = { o: 'oficina71'; acao: 'comecar' } | { o: 'oficina71'; acao: 'prova' | 'palpite' | 'op' | 'caso' | 'andar' | 'via' | 'caminho' | 'olhar' | 'preco' | 'obra'; n: number } | { o: 'oficina71'; acao: 'linha'; g: number; n: number } | { o: 'oficina71'; acao: 'rumo'; r: string };

const carro71 = (id: string): Carro71 | undefined => CARROS71.find(c => c.id === id);
/** O nome do serviço no livro, em qualquer ofício. */
export const tituloDoServico71 = (id: string): string => carro71(id)?.t ?? viagem71(id)?.t ?? obra71(id)?.t ?? quemE71(id) ?? '';
/** O que muda de um ofício para outro: os casos do ano, os rumos e o que se diz quando alguém volta. */
type Rumo71 = { nome: string; oque: string; desde?: number };
const CASOS71 = (f: Fam71): (Caso71x & { desde?: number })[] => f === 'carro' ? CASOS_CARRO71 : f === 'caminhao' ? CASOS_CAM71 : f === 'onibus' ? CASOS_BUS71 : [...CASOS_OBRA71.filter(x => !x.of || x.of.includes(f)), ...CASOS_OFICIO71.filter(x => x.of === f)];
const RUMOS_DE71 = (f: Fam71): Record<string, Rumo71> => f === 'carro' ? RUMOS_CARRO71 : f === 'caminhao' ? RUMOS_CAM71 : f === 'onibus' ? {} : RUMOS_OBRA71[f];
function quemVolta71(f: Fam71, x: Volta71): { t: string; ops: Op71[]; q?: Caso71x['q'] } | undefined {
  if (f === 'carro') { const d = carro71(x.id); return d && (x.ok ? d.volta : { t: d.quebrou, ops: refaz(x) }); }
  if (f === 'caminhao') return viagem71(x.id)?.volta;
  const d = obra71(x.id), l = d && REFAZ_OBRA71[d.of]; return d && (x.ok ? d.volta : { t: d.quebrou, ops: l![(x.t + x.id.length) % l!.length] });
}
export const oficina71De = (v: Vida): Oficina71 | undefined => (v.oficina71 && v.oficina71.fam === familiaOficina71(v) ? v.oficina71 : undefined);
/** O defeito, visto de fora (a tela e o teste). */
export const servico71 = (o: Oficina71): Carro71 | undefined => (o.serv ? carro71(o.serv.id) : undefined);

/* ------------------------------------------------------------------ o que chega */

const HORAS71 = 4;
const doRumo = (c: Carro71, rumo?: string) => rumo === 'geral' ? !c.rumo : !!c.rumo && c.rumo === rumo;
export const horasDe71 = (v: Vida, o: Oficina71, c: Carro71): number => HORAS71 + o.h + (doRumo(c, o.rumo) ? 1 : 0) + (habilidade(v, 'manual') >= 75 ? 1 : 0);

function chega(v: Vida, o: Oficina71): void {
  const c = ctx71(v, o), r = rngDe(v.id, 'ofi71chega', v.t);
  const cabe = CARROS71.filter(x => c.ano >= (x.desde ?? 0) && c.ano <= (x.ate ?? 9999) && (!x.so || x.rumo === o.rumo))
    .map(x => ({ id: x.id, peso: doRumo(x, o.rumo) ? 5 : 1, regra: { unica: true } }));
  const k = sortear71(v, 'oficarro', cabe, c, r), d = k && carro71(k.id); if (!d) return;
  const ja = o.livro.filter(x => x.ok), usados = new Set([v.eu.nome, o.m.nome, o.p.nome, ...o.livro.map(x => x.g)]);
  const g = gente70(r, c.pais, c.ano, r.int(d.quem[0], d.quem[1]), usados, d.quem[2]);
  o.serv = { id: d.id, t: v.t, et: 'prova', g, h: horasDe71(v, o, d), def: r.chance(0.5) ? 1 : 0, ord: r.int(0, 23), feitos: [], x: [], d: 0, ops: [], ...(ja.length && r.chance(0.5) ? { ind: ja[r.int(0, ja.length - 1)].id } : {}) };
}
function casoDoAno(v: Vida, o: Oficina71): void {
  const c = ctx71(v, o), r = rngDe(v.id, 'ofi71caso', v.t);
  const l = CASOS71(o.fam).filter(x => c.ano >= (x.desde ?? 0) && (!x.quando || x.quando(c)) && (!x.q || x.q(c)) && opsDe71(x.ops, c).length > 1).map(x => ({ id: x.id, peso: x.peso, regra: { unica: true } }));
  const k = sortear71(v, 'oficaso', l, c, r), d = k && CASOS71(o.fam).find(x => x.id === k.id); if (!d) return;
  o.caso = { id: d.id, q: d.q?.(c)?.id };
}
const chegaServico = (v: Vida, o: Oficina71) => (o.fam === 'carro' ? chega(v, o) : o.fam === 'caminhao' ? chegaViagem71(v, o) : o.fam === 'onibus' ? anoDaLinha71(v, o) : chegaObra71(v, o));
/** O ano que começa: o que volta tem a vez; senão, um serviço novo. Um caso da casa aparece em metade dos anos. */
function abreAno(v: Vida, o: Oficina71): void {
  o.ano = anoDe(v.t); o.serv = undefined; o.caso = undefined; o.via = undefined; o.obra = undefined;
  if (!o.rumo && OFICIOS_OBRA71.has(o.fam)) o.rumo = rumoDaArea71(v, o.fam as Oficio71);
  const r = rngDe(v.id, 'ofi71ano', v.t), k = o.voltas.findIndex(x => x.t <= v.t && !!quemVolta71(o.fam, x));
  if (k >= 0) { const volta = o.voltas[k]; o.caso = { id: 'volta', volta, q: quemVolta71(o.fam, volta)!.q?.(ctx71(v, o))?.id }; o.voltas.splice(k, 1); }
  if (o.fam === 'onibus' || k < 0 || r.chance(0.4)) chegaServico(v, o);
  if (k < 0 && ((o.fam !== 'onibus' && !o.serv && !o.via && !o.obra) || r.chance(0.5))) casoDoAno(v, o);
}

/* ------------------------------------------------------------------ as escolhas */

/** O conserto que não aguentou: três jeitos de ouvir a mesma reclamação. */
const REFAZ: Op71[][] = [
  [['Refazer de graça, com a peça certa', { k: -0.14, n: 3, e: 2 }, 'Você refez, mostrou e pediu desculpa. {c} saiu dizendo que oficina boa é a que atende na volta.'], ['Refazer e dividir a peça', { k: -0.05, n: 1 }, '{c} fez a conta duas vezes e apertou a sua mão.'], ['Dizer que é outro defeito', { n: -5, e: 3 }, '{c} ouviu até o fim, pegou a chave e não voltou.']],
  [['Buscar o carro onde ele parou e refazer', { k: -0.18, n: 5, e: 3 }, 'Você foi com o guincho e um café. O café contou mais.'], ['Fazer de novo amanhã cedo, sem cobrar', { k: -0.12, n: 2 }, 'Às nove estava pronto. {c} testou três vezes.'], ['Cobrar metade', { k: 0.05, n: -3 }, '{c} pagou calado. Quem paga calado costuma falar depois.']],
  [['Desmontar tudo na frente de {c} e achar o erro', { k: -0.1, n: 3, e: 2 }, 'O erro era seu, e você disse isso em voz alta. {c} nunca tinha visto.'], ['Devolver o dinheiro', { k: -0.22, n: 2 }, '{c} aceitou o dinheiro e, um mês depois, trouxe outro carro.'], ['Mostrar o prazo vencido na nota', { n: -5, f: -2 }, 'O prazo estava certo. {c} também.']]
];
const refaz = (x: Volta71) => REFAZ[(x.t + x.id.length) % REFAZ.length];

/** A decisão do serviço que não é o diagnóstico: a peça e a entrega. */
export function passo71(v: Vida): Passo71 | undefined {
  const o = oficina71De(v), s = o?.serv, d = s && carro71(s.id); if (!o || !s || !d) return undefined;
  if (s.et === 'peca') return { chave: `${s.id}:peca`, titulo: d.sus[certo71(s)], texto: s.x.length ? 'Agora, sim. Como você conserta?' : 'Era isso mesmo. Como você conserta?', ops: vista71(v, o, d.pecas[s.def], s.g) };
  if (s.et === 'entrega') return { chave: `${s.id}:entrega`, titulo: 'Na hora de entregar', texto: fala71(v, o, d.entrega.t, s.g, s.q), ops: vista71(v, o, d.entrega.ops, s.g, s.q), g: s.g, q: viva70(v, s.q) };
  return undefined;
}
/** O caso do ano: alguém que voltou, ou o que aconteceu na casa. */
export function caso71(v: Vida): Passo71 | undefined {
  const o = oficina71De(v), k = o?.caso; if (!o || !k) return undefined;
  if (k.volta) {
    const x = k.volta, d = quemVolta71(o.fam, x), q = viva70(v, k.q); if (!d) return undefined;
    return { chave: `volta:${x.id}`, titulo: `${x.g.nome} voltou`, texto: fala71(v, o, d.t, x.g, k.q), ops: vista71(v, o, d.ops, x.g, k.q), g: x.g, q };
  }
  const d = CASOS71(o.fam).find(x => x.id === k.id), q = viva70(v, k.q); if (!d || (d.q && !q)) return undefined;
  return { chave: `caso:${k.id}`, titulo: fala71(v, o, d.t, undefined, k.q), texto: d.s ? fala71(v, o, d.s, undefined, k.q) : '', ops: vista71(v, o, d.ops, undefined, k.q), q };
}
/** Em cada carro, dois suspeitos podem ser o culpado: quase sempre os dois primeiros da lista. */
export const certo71 = (s: Serv71): number => (CERTOS71[s.id] ?? [0, 1])[s.def];
const CERTOS71: Record<string, [number, number]> = { ferve: [1, 2], segunda: [1, 2], toque: [0, 3] };
/** Os suspeitos numa ordem desta vida, para o certo não morar sempre no mesmo lugar. */
export function suspeitos71(s: Serv71): number[] { const l = [0, 1, 2, 3], r = rngDe('sus71', s.id, s.ord); for (let i = 3; i > 0; i--) { const j = r.int(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; }
export const provaDita71 = (v: Vida, s: Serv71, n: number): string => { const o = v.oficina71!, d = carro71(s.id)!; return fala71(v, o, d.provas[n][2 + s.def] as string, s.g); };
export const chegada71 = (v: Vida): { t: string; chega: string; fala: string; quem: string; indicou?: string } | undefined => {
  const o = oficina71De(v), s = o?.serv, d = s && carro71(s.id); if (!o || !s || !d) return undefined;
  const i = s.ind ? o.livro.find(x => x.id === s.ind) : undefined;
  return { t: d.t, chega: fala71(v, o, d.chega, s.g), fala: d.fala, quem: `${s.g.nome}, ${s.g.idade} anos, ${d.oficio}`, indicou: i ? `Quem indicou você foi ${i.g} ("${carro71(i.id)?.t.toLowerCase()}").` : undefined };
};
/** Como o serviço saiu, pelas escolhas guardadas. */
export function fim71(v: Vida): string[] {
  const o = oficina71De(v), s = o?.serv, d = s && carro71(s.id); if (!o || !s || !d || s.et !== 'fim') return [];
  return [`O defeito: ${d.sus[certo71(s)].toLowerCase()}${s.x.length ? `, depois de ${s.x.length === 1 ? 'um palpite errado' : `${s.x.length} palpites errados`}` : ', no primeiro palpite'}.`, fala71(v, o, d.pecas[s.def][s.ops[0]][2], s.g), fala71(v, o, d.entrega.ops[s.ops[1]][2], s.g, s.q)];
}

export const RUMOS71 = (v: Vida): { id: string; nome: string; oque: string; nao?: string }[] => Object.entries(oficina71De(v) ? RUMOS_DE71(v.oficina71!.fam) : {}).filter(([, x]) => anoDe(v.t) >= (x.desde ?? 0)).map(([id, x]) => ({ id, nome: x.nome, oque: x.oque }));
const ESPERA_RUMO = 48;
export const podeRumo71 = (v: Vida, o: Oficina71): Veredito => o.n < 2 ? bloqueio('requisito', 'Depois de dois serviços terminados.') : o.tRumo !== undefined && v.t - o.tRumo < ESPERA_RUMO ? bloqueio('requisito', `Dá para mudar a partir de ${anoDe(o.tRumo + ESPERA_RUMO)}.`) : PERMITIDO;

const ERROU = ['{x}? Trocada, testada, e o defeito ficou. Sobrou uma peça boa na bancada.', 'Você teve certeza de que era isto: {x}. O carro discordou.', 'Não era ({x}). {c} viu você desmontar e montar de novo, sem comentar.', 'Duas horas nisto: {x}. O defeito esperou, sem pressa.'];

export function dispOficina71(v: Vida, op: OpOficina71): Veredito {
  const fam = familiaOficina71(v), nao = bloqueio('impossivel', 'Isso não cabe agora.');
  if (!fam) return bloqueio('requisito', 'Só para quem trabalha nisso.');
  const o = oficina71De(v), s = o?.serv, d = s && carro71(s.id);
  if (op.acao === 'comecar') return o ? nao : PERMITIDO;
  if (!o) return nao;
  switch (op.acao) {
    case 'prova': return !s || !d || s.et !== 'prova' || !d.provas[op.n] || s.feitos.includes(op.n) ? nao : s.h < d.provas[op.n][1] ? bloqueio('requisito', `Pede ${d.provas[op.n][1]} h; restam ${Math.max(0, s.h)}.`) : PERMITIDO;
    case 'palpite': return s && d && s.et === 'prova' && d.sus[op.n] && !s.x.includes(op.n) ? PERMITIDO : nao;
    case 'op': { const x = passo71(v)?.ops.find(y => y.i === op.n); return x ? podeEf71(v, x.e) : nao; }
    case 'caso': { const x = caso71(v)?.ops.find(y => y.i === op.n); return x ? podeEf71(v, x.e) : nao; }
    case 'andar': return dispAndar71(o, op.n);
    case 'via': return podeVia71(v, o, op.n);
    case 'linha': { const x = conhecidos71(v, o).find(y => y.n === op.g)?.ops.find(y => y.i === op.n); return x ? podeEf71(v, x.e) : nao; }
    case 'caminho': { const x = caminho71(v, o)?.ops.find(y => y.i === op.n); return x ? podeEf71(v, x.e) : nao; }
    case 'olhar': case 'preco': case 'obra': return dispObra71(v, o, op.acao, op.n);
    case 'rumo': return !RUMOS71(v).some(r => r.id === op.r) || o.rumo === op.r ? nao : podeRumo71(v, o);
    default: return nao;
  }
}
const LUGAR71: Record<Fam71, string> = { carro: 'Oficina', caminhao: 'Estrada', onibus: 'Linha', marceneiro: 'Marcenaria', pedreiro: 'Obra', eletricista: 'Serviço elétrico', encanador: 'Serviço de encanamento' };
function efeito(v: Vida, o: Oficina71, e: Ef71, q?: string): void {
  aplica71(v, e, `${LUGAR71[o.fam]}: ${e.k && e.k < 0 ? 'despesa de serviço' : 'ganho por fora do salário'}`, q);
  if (e.fe) o.h = Math.min(2, o.h + e.fe);
  if (e.ap) o.ap = e.ap > 0 ? v.t : undefined;
}
function fazerOficina71(v: Vida, op: OpOficina71): string {
  if (!podeTentar(dispOficina71(v, op))) return '';
  if (op.acao === 'comecar') { const o = (v.oficina71 = novo71(v, familiaOficina71(v)!)); if (OFICIOS_OBRA71.has(o.fam)) o.rumo = rumoDaArea71(v, o.fam as Oficio71); chegaServico(v, o); const g = (o.serv ?? o.via ?? o.obra)?.g;
    return o.bus ? 'Você já reconhece alguns rostos.' : g ? o.via ? `${g.nome} fechou a carga com você.` : o.obra ? `${g.nome} espera a sua visita.` : `${g.nome} chegou com o primeiro carro.` : 'Hoje, nada.'; }
  const o = v.oficina71!, s = o.serv, d = s && carro71(s.id);
  const ef = (e: Ef71, q?: string) => efeito(v, o, e, q);
  switch (op.acao) {
    case 'andar': return fazerAndar71(v, o, op.n);
    case 'via': return respondeVia71(v, o, op.n, ef);
    case 'linha': return respondeLinha71(v, o, op.g, op.n, ef);
    case 'caminho': return respondeLinha71(v, o, 'via', op.n, ef);
    case 'olhar': case 'preco': case 'obra': return fazerObra71(v, o, op.acao, op.n, ef);
    case 'prova': s!.h -= d!.provas[op.n][1]; s!.feitos.push(op.n); return provaDita71(v, s!, op.n);
    case 'palpite': {
      if (op.n !== certo71(s!)) { s!.x.push(op.n); s!.h -= 2; nome71(v, -2); return cap70(diz71(v, ERROU[(s!.ord + s!.x.length) % ERROU.length], { c: s!.g }, { x: d!.sus[op.n].toLowerCase() })); }
      const sobra = clamp(s!.h, 0, 2); if (sobra && !s!.x.length) nome71(v, sobra);
      s!.et = 'peca'; return s!.x.length ? `Agora, sim: ${d!.sus[op.n].toLowerCase()}.` : `Acertou de primeira: ${d!.sus[op.n].toLowerCase()}.${sobra ? ` Sobrou tempo, e ${s!.g.nome} notou.` : ''}`;
    }
    case 'op': {
      const l = s!.et === 'peca' ? d!.pecas[s!.def] : d!.entrega.ops, x = l[op.n];
      efeito(v, o, x[1], s!.q); s!.d += x[1].d ?? 0; s!.ops.push(op.n);
      if (s!.et === 'peca') { s!.et = 'entrega'; s!.q = d!.entrega.q?.(ctx71(v, o))?.id; } else fecha(v, o);
      return fala71(v, o, x[2], s!.g, s!.q);
    }
    case 'caso': {
      const k = o.caso!, x = (k.volta ? quemVolta71(o.fam, k.volta)!.ops : CASOS71(o.fam).find(y => y.id === k.id)!.ops)[op.n];
      const res = fala71(v, o, x[2], k.volta?.g, k.q);
      efeito(v, o, x[1], k.q); o.caso = undefined;
      return res;
    }
    case 'rumo': { o.rumo = op.r; o.tRumo = v.t; const n = RUMOS_DE71(o.fam)[op.r].nome; escrever(v, { texto: `No trabalho, você escolheu o seu rumo: ${n.toLowerCase()}.`, relevancia: 'biografia', tema: 'trabalho', escolha: true }); return `O seu rumo agora: ${n.toLowerCase()}.`; }
    default: return '';
  }
}
function fecha(v: Vida, o: Oficina71): void {
  const s = o.serv!, d = carro71(s.id)!, r = rngDe(v.id, 'ofi71fim', s.id, s.t), ok = r.chance(clamp(s.d + (doRumo(d, o.rumo) ? 3 : 0), 2, 98) / 100);
  s.et = 'fim'; o.n += 1; if (ok) o.bons += 1;
  o.voltas.push({ id: s.id, t: v.t + (ok ? r.int(1, 3) * 12 : 12) - 6, ok, g: s.g });
  o.livro.push({ id: s.id, t: v.t, g: s.g.nome, ok }); if (o.livro.length > 30) o.livro.shift();
  if (o.n === 1 || o.n % 10 === 0) escrever(v, { texto: o.n === 1 ? `O primeiro carro só seu na oficina: "${d.t.toLowerCase()}", de ${s.g.nome}.` : `${o.n} carros difíceis já passaram pela sua mão.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
}
ligarPaga71((v, o, e) => efeito(v, o, e));
registrarExtra38(['oficina71'], dispOficina71 as never, fazerOficina71 as never);

/* ------------------------------------------------------------------ o ano */

registrarGanchoDoAno39(v => {
  const o = v.oficina71; if (!o) return;
  const s = o.serv, d = s && carro71(s.id), aberto = !!s && !!d && s.et !== 'fim', meio = o.via && o.via.saiu && !o.via.fim ? o.via : o.obra && o.obra.et !== 'fim' && o.obra.et !== 'visita' ? o.obra : undefined;
  if (o.fam !== familiaOficina71(v)) {
    if (aberto) escrever(v, { texto: `Você deixou a oficina antes de entregar "${d!.t.toLowerCase()}". Outra pessoa terminou o serviço de ${s!.g.nome}.`, relevancia: 'cotidiano', tema: 'trabalho' });
    if (meio) escrever(v, { texto: `Você mudou de vida no meio de um serviço: "${tituloDoServico71(meio.id).toLowerCase()}". ${meio.g.nome} achou quem terminasse.`, relevancia: 'cotidiano', tema: 'trabalho' });
    v.oficina71 = undefined; return;
  }
  if (meio) {
    nome71(v, -1); o.livro.push({ id: meio.id, t: v.t, g: meio.g.nome });
    escrever(v, { texto: o.via ? `Outro motorista terminou a viagem de ${meio.g.nome} ("${tituloDoServico71(meio.id).toLowerCase()}").` : `A obra de ${meio.g.nome} parou no meio, e um colega terminou.`, relevancia: 'cotidiano', tema: 'trabalho' });
  }
  if (aberto) {
    nome71(v, -1); o.livro.push({ id: s!.id, t: v.t, g: s!.g.nome });
    escrever(v, { texto: s!.et === 'entrega' ? `O carro de ${s!.g.nome} foi entregue sem conversa.` : `${s!.g.nome} cansou de esperar e levou o carro para outra oficina.`, relevancia: 'cotidiano', tema: 'trabalho' });
  }
  o.m.idade += 1; o.p.idade += 1;
  abreAno(v, o);
});
ESPERAS58.push(v => {
  const o = oficina71De(v), s = o?.serv, d = s && carro71(s.id); if (!o) return undefined;
  if (o.via?.saiu && !o.via.fim) return { id: `oficina71:${o.via.id}:${o.via.at}`, titulo: `A carga de ${o.via.g.nome} está na estrada, e você também`, onde: 'Trabalho › Estrada' };
  if (o.obra && (o.obra.et === 'obra' || o.obra.et === 'acab')) return { id: `oficina71:${o.obra.id}:${o.obra.et}`, titulo: `A obra de ${o.obra.g.nome} espera uma decisão`, onde: 'Trabalho › Obra' };
  if (!s || !d || s.et === 'fim' || (s.et === 'prova' && !s.feitos.length)) return undefined;
  return { id: `oficina71:${s.id}:${s.et}`, titulo: `O carro de ${s.g.nome} está no elevador`, onde: 'Trabalho › Oficina' };
});

/** O próximo passo de quem joga sozinho (as medidas e os testes): `bem` acerta o defeito e escolhe sem pressa. */
export function proximo71(v: Vida, r: { int(a: number, b: number): number }, bem: boolean): { op: Record<string, unknown>; texto?: string } | undefined {
  const o = oficina71De(v), s = o?.serv; if (!o) return undefined;
  const c = caso71(v), um = (p: Passo71) => { const l = p.ops.filter(x => podeTentar(podeEf71(v, x.e))); return l[bem ? r.int(0, Math.min(1, l.length - 1)) : r.int(0, l.length - 1)]; };
  if (c) { const x = um(c); return x && { op: { acao: 'caso', n: x.i }, texto: c.texto }; }
  if (o.n >= 3 && !o.rumo && RUMOS71(v).length) { const l = RUMOS71(v); return { op: { acao: 'rumo', r: l[r.int(0, l.length - 1)].id } }; }
  if (o.bus) {
    const g = conhecidos71(v, o)[0], w = caminho71(v, o); if (g) return { op: { acao: 'linha', g: g.n, n: um(g).i }, texto: g.texto };
    return w && { op: { acao: 'caminho', n: um(w).i }, texto: w.texto };
  }
  if (o.via && !o.via.fim) {
    const e = eventoVia71(v, o), l = andar71(o.via); if (e) { const x = um(e); return x && { op: { acao: 'via', n: x.i }, texto: `${e.titulo} ${e.texto}` }; }
    const cafe = l.find(x => x.n === 1), dorme = l.find(x => x.n === 2), prox = viagem71(o.via.id)!.paradas[o.via.at + 1][1];
    return { op: { acao: 'andar', n: bem && o.via.s + prox > 11 ? (cafe && o.via.s + prox <= 14 ? 1 : dorme ? 2 : 0) : 0 } };
  }
  if (o.obra && o.obra.et !== 'fim') {
    const x = o.obra, d = obra71(x.id)!;
    if (x.et === 'visita') { const n = [0, 1, 2, 3].find(k => podeTentar(dispObra71(v, o, 'olhar', k))); if (n !== undefined) return { op: { acao: 'olhar', n }, texto: x.feitos.length ? undefined : d.chega }; return { op: { acao: 'preco', n: bem ? (achou71(x) ? 3 : 1) : r.int(0, precos71(v, x).length - 1) } }; }
    const p = passoObra71(v, o)!; return { op: { acao: 'obra', n: um(p).i }, texto: p.texto };
  }
  if (!s || s.et === 'fim') return undefined;
  if (s.et === 'prova') {
    const n = [0, 1, 2, 3].find(k => podeTentar(dispOficina71(v, { o: 'oficina71', acao: 'prova', n: k })));
    if (n !== undefined && s.feitos.length < 3) return { op: { acao: 'prova', n }, texto: provaDita71(v, s, n) };
    return { op: { acao: 'palpite', n: bem || s.x.length ? certo71(s) : suspeitos71(s)[0] }, texto: chegada71(v)!.chega };
  }
  const p = passo71(v)!, x = um(p); return x && { op: { acao: 'op', n: x.i }, texto: p.texto };
}
