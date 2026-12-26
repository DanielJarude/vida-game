/**
 * VIDA 71 · FOGO BAIXO: quatro noites, cinco cozinheiros, um relógio. Em cada noite você escolhe o prato, reparte os
 * minutos entre preparo, fogo e montagem, resolve um imprevisto e ouve dois jurados. A menor nota sai.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp } from '../rng';
import { avos, mae, pai } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { habilidade } from '../sistemas/frentes';
import { paisNatal } from '../mundo/vida';
import { nomeDoPais } from '../mundo/registro';
import { municipio } from '../dados/lugares';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { cap70 } from '../v70/efeitos70';
import { sortear71 } from './retrato71';
import { anota71, chamarFora71, comum71, confia71, de71, encerrar71, lembrar71, nome71, publico71, rng71, tirar71, vistas71, vivos71, type Comum71, type Gente71 } from './reality71base';
import { IMPREVISTOS71, JURADOS71, NOITES71, RIVAIS71, type CasoCoz71, type CtxCaso71, type CtxNoite71, type Noite71, type OpCaso71, type Prato71, type Tres71 } from './dados/cozinha71dados';
import { daCaixa71, PAISES_COM_PRATOS71, pratoDe71, type Papel71 } from './dados/pratos71';

export interface NotaCoz71 { q: string; n: number; a?: number; b?: number }
type Fala = 'nada' | 'cru' | 'passou' | 'corte' | 'monta' | 'x';
export interface Coz71 extends Comum71 {
  f: 'cozinha'; fase: 'fora' | 'dupla' | 'prato' | 'tempo' | 'caso' | 'notas' | 'fim'; r: number; noites: string[]; jurados: [Gente71, Gente71]; caixa: string; longe: string;
  prato: number; dupla: string; t: Tres71; mins: number; caso?: { id: string; k: string; feito?: string }; notas: NotaCoz71[]; falas: [Fala, Fala]; sai: string; pratos: string[]; /** O público já salvou você uma vez. */ salvou?: true;
}

export function abrirCozinha71(v: Vida, famoso: boolean, trabalho: { oc?: string; tipo: string }): Coz71 {
  const c = comum71(v, 'cozinha', famoso, trabalho, ['', '', '', '', '', ''], [38, 54]), r = rng71(v, c, 'abrir'), vi = vistas71(v);
  const tipos = tirar71(r, Object.keys(RIVAIS71), 4, x => `cr:${x}`, vi), lado = (n: 0 | 1) => tirar71(r, Object.keys(JURADOS71).filter(j => JURADOS71[j].lado === n), 1, x => `cj:${x}`, vi)[0];
  const js: [Gente71, Gente71] = [{ ...c.elenco[4], id: 'j0', tipo: lado(0) }, { ...c.elenco[5], id: 'j1', tipo: lado(1) }];
  const noites = ([0, 1, 2, 3] as const).map(k => tirar71(r, NOITES71.filter(n => n.vez === k), 1, n => `cn:${n.id}`, vi)[0].id);
  const caixa = tirar71(r, daCaixa71(c.pais), 1, x => `cx:${x}`, vi)[0], longe = r.pick(PAISES_COM_PRATOS71.filter(p => p !== c.pais && p !== paisNatal(v)));
  lembrar71(v, [...tipos.map(x => `cr:${x}`), ...js.map(j => `cj:${j.tipo}`), ...noites.map(n => `cn:${n}`), `cx:${caixa}`]);
  const t: Coz71 = { ...c, elenco: c.elenco.slice(0, 4).map((p, k) => ({ ...p, tipo: tipos[k] })), fase: 'fora', r: 0, noites, jurados: js, caixa, longe, prato: -1, dupla: '', t: [20, 20, 20], mins: 60, notas: [], falas: ['nada', 'nada'], sai: '', pratos: [] };
  if (!chamarFora71(v, t, 'antes')) comecarNoite(t);
  return t;
}
function comecarNoite(t: Coz71): void {
  t.fora = undefined; t.fase = noite71(t).vez === 2 ? 'dupla' : 'prato'; t.mins += (noite71(t).mins ?? 60) - 60 + t.tempo * 5; t.tempo = 0;
}

/* ------------------------------------------------------------------ ler a noite */

export const noite71 = (t: Coz71): Noite71 => NOITES71.find(n => n.id === t.noites[t.r]) ?? NOITES71[0];
function quemCozinhava(v: Vida): string {
  const vo = avos(v).find(p => p.genero === 'feminino'), m = mae(v), p = pai(v), de = (x: Pessoa, papel: string) => `${papel}, ${x.nome}`;
  return m ? de(m, 'a sua mãe') : vo ? de(vo, 'a sua avó') : p ? de(p, 'o seu pai') : 'a casa onde você cresceu';
}
export function ctxNoite71(v: Vida, t: Coz71): CtxNoite71 {
  const natal = paisNatal(v), regiao = natal === 'BR' ? municipio(v.eu.municipioNatal).regiao : undefined, mora = t.pais === 'BR' ? municipio(v.moradia.municipioId).regiao : undefined;
  return { aqui: (p: Papel71) => pratoDe71(t.pais, p, p === 'dia' || p === 'longo' ? mora : undefined), berco: p => pratoDe71(natal, p, regiao), longe: p => pratoDe71(t.longe, p), caixa: t.caixa, paisLonge: nomeDoPais(t.longe), quem: quemCozinhava(v), primeiro: t.pratos[0] ?? 'Omelete' };
}
export const dizNoite71 = (v: Vida, t: Coz71): string => { const N = noite71(t); return `${N.s(ctxNoite71(v, t))}${N.pesa ? ` ${N.pesa}.` : ''}`; };
export const pratos71 = (v: Vida, t: Coz71): Prato71[] => noite71(t).pratos(ctxNoite71(v, t));
export const pratoAtual71 = (v: Vida, t: Coz71): Prato71 | undefined => pratos71(v, t)[t.prato];
/** O que o prato pede, já com a ajuda da dupla. Quem não confia em você ajuda pela metade. */
export function pede71(t: Coz71, p: Prato71): Tres71 {
  const d = t.dupla ? de71(t, t.dupla) : undefined, aj = d ? RIVAIS71[d.tipo].aj.map(x => (d.conf < 35 ? Math.floor(x / 10) * 5 : x)) : [0, 0, 0];
  return p.pede.map((x, k) => Math.max(5, x - aj[k])) as Tres71;
}
function ctxCaso(v: Vida, t: Coz71, k: string): CtxCaso71 {
  const oc = t.oc ? ocupacaoOuNula(t.oc) : undefined;
  return { noite: t.noites[t.r], r: t.r, prato: pratoAtual71(v, t)!, hab: habilidade(v, 'cozinha'), ...(oc ? { trilha: oc.trilha, setor: oc.setor } : {}), ano: t.ano, confK: de71(t, k)?.conf ?? 40, dupla: !!t.dupla };
}
const dizer = (t: Coz71, x: string) => cap70(x.replace(/\{k\}/g, nome71(t, t.caso?.k ?? '')).replace(/\{i\}/g, t.jurados[0].nome).replace(/\{j\}/g, t.jurados[1].nome));
export function casoAtual71(v: Vida, t: Coz71): { t: string; ops: { k: number; r: string; ef: string; nao?: string }[] } | undefined {
  const x = t.caso && IMPREVISTOS71.find(c => c.id === t.caso!.id);
  if (!x) return undefined;
  const c = ctxCaso(v, t, t.caso!.k);
  return { t: dizer(t, x.t), ops: x.ops.map((o, k) => { const nao = o.se?.(c); return { k, r: dizer(t, o.r), ef: dizer(t, o.ef), ...(nao ? { nao: dizer(t, nao) } : {}) }; }) };
}
export const falaDoJurado71 = (t: Coz71, k: 0 | 1): string => JURADOS71[t.jurados[k].tipo].falas[t.falas[k]];

/* ------------------------------------------------------------------ o que dá para fazer */

export type OpCoz71 = { acao: 'dupla'; quem: string } | { acao: 'prato'; k: number } | { acao: 'trocar' } | { acao: 'tempo'; t: Tres71 } | { acao: 'caso'; op: number } | { acao: 'seguir' };
const NAO = bloqueio('impossivel', 'Agora não.');
export function podeCoz71(v: Vida, t: Coz71, op: OpCoz71): Veredito {
  switch (op.acao) {
    case 'dupla': return t.fase === 'dupla' && vivos71(t).some(p => p.id === op.quem) ? PERMITIDO : NAO;
    case 'prato': return t.fase === 'prato' && op.k in pratos71(v, t) ? PERMITIDO : NAO;
    case 'trocar': return t.fase === 'tempo' ? PERMITIDO : NAO;
    case 'tempo': return t.fase !== 'tempo' ? NAO : op.t.length === 3 && op.t.every(x => Number.isInteger(x) && x >= 5 && x % 5 === 0) && op.t[0] + op.t[1] + op.t[2] <= t.mins ? PERMITIDO : bloqueio('requisito', 'Os minutos não fecham.');
    case 'caso': { const o = t.fase === 'caso' ? casoAtual71(v, t)?.ops[op.op] : undefined; return !o ? NAO : o.nao ? bloqueio('requisito', o.nao) : PERMITIDO; }
    case 'seguir': return t.fase === 'notas' ? PERMITIDO : NAO;
    default: return NAO;
  }
}
export function fazerCoz71(v: Vida, t: Coz71, op: OpCoz71): string {
  t.passo++;
  switch (op.acao) {
    case 'dupla': t.dupla = op.quem; t.fase = 'prato'; return `Você e ${nome71(t, op.quem)} dividem a bancada.`;
    case 'prato': t.prato = op.k; t.fase = 'tempo'; t.t = sugerir(t, pratos71(v, t)[op.k]); return `${pratos71(v, t)[op.k].n}. O relógio espera.`;
    case 'trocar': t.prato = -1; t.fase = 'prato'; return '';
    case 'tempo': {
      t.t = [...op.t];
      const r = rng71(v, t, 'caso'), vs = vivos71(t), k = t.dupla || r.pick(vs).id;
      const x = sortear71<CtxCaso71, CasoCoz71>(v, 'cozinha', IMPREVISTOS71, ctxCaso(v, t, k), r);
      if (!x) return julgar(v, t, undefined);
      t.caso = { id: x.id, k }; t.fase = 'caso';
      return dizer(t, x.t);
    }
    case 'caso': return julgar(v, t, IMPREVISTOS71.find(c => c.id === t.caso!.id)!.ops[op.op]);
    case 'seguir': return seguir(v, t);
    default: return '';
  }
}
/** O ponto de partida do relógio: dez minutos por etapa e o resto para a pessoa repartir. */
const sugerir = (t: Coz71, _p: Prato71): Tres71 => { const b = Math.floor(t.mins / 15) * 5; return [b, b, b]; };

function julgar(v: Vida, t: Coz71, o: OpCaso71 | undefined): string {
  const r = rng71(v, t, 'nota'), P = pratoAtual71(v, t)!, pede = pede71(t, P), N = noite71(t), k = t.caso ? de71(t, t.caso.k) : undefined, h = habilidade(v, 'cozinha');
  const sai = o?.sorte ? (r.chance(o.sorte.p) ? o.sorte.bem : o.sorte.mal) : undefined, s = [0, 1, 2].map(j => (o?.soma?.[j] ?? 0) + (sai?.soma?.[j] ?? 0));
  const m = [...t.t] as Tres71;
  // O imprevisto gasta a folga; sem folga, sai da montagem e depois do fogo.
  let falta = Math.max(0, (o?.gasta ?? 0) - (t.mins - m[0] - m[1] - m[2]));
  const tira = Math.min(falta, m[2]); m[2] -= tira; falta -= tira; m[1] = Math.max(0, m[1] - falta);
  const d = [Math.max(0, pede[0] - m[0]) / 5, Math.abs(pede[1] - m[1]) / 5, Math.max(0, pede[2] - m[2]) / 5], sobra = Math.max(0, t.mins - m[0] - m[1] - m[2] - (o?.gasta ?? 0)), folga = Math.min(0.5, sobra * 0.05);
  const mao = (h - 25) * 0.009 + t.foco * 0.25;
  const sab = clamp(P.v[0] - d[1] * 1.1 - d[0] * 0.3 + s[0] + mao * 0.8, 0, 10), tec = clamp(P.v[1] - d[0] - d[1] * 0.5 + s[1] + folga + mao, 0, 10), bel = clamp(P.v[2] - d[2] * 1.2 + s[2] + folga + mao * 0.5, 0, 10);
  const pior: Fala = Math.max(...d) < 0.8 ? 'nada' : d[1] >= d[0] && d[1] >= d[2] ? (m[1] < pede[1] ? 'cru' : 'passou') : d[0] >= d[2] ? 'corte' : 'monta';
  const nota = (j: Gente71) => {
    const J = JURADOS71[j.tipo], w = J.w.map((x, n) => x + (N.peso?.[n] ?? 0)), simples = P.pede[0] <= 10;
    return clamp(sab * w[0] + tec * w[1] + bel * w[2] + (P.mem ? J.mem ?? 0 : 0) + (P.ousa ? J.ousa ?? 0 : 0) + (simples ? J.simples ?? 0 : 0) + (o?.honesta ? J.honesta ?? 0 : 0) + (o?.disfarce ? J.disfarce ?? 0 : 0) + Math.min(0.8, sobra * (J.folga ?? 0)) + (r.next() - 0.5) * 0.6, 0, 10);
  };
  const fala = (j: Gente71): Fala => { const J = JURADOS71[j.tipo]; return (J.lado === 1 && o?.disfarce) || (pior !== 'cru' && ((P.mem && !!J.mem) || (P.pede[0] <= 10 && !!J.simples))) ? 'x' : pior; };
  const a = nota(t.jurados[0]), b = nota(t.jurados[1]), minha = (a + b) / 2;
  if (o?.conf) confia71(k, o.conf); publico71(t, (o?.pub ?? 0) + (minha >= 8.5 ? 3 : minha < 5 ? -2 : 1));
  const notas: NotaCoz71[] = [{ q: 'eu', n: minha, a, b }, ...vivos71(t).map(p => { const R = RIVAIS71[p.tipo]; return { q: p.id, n: clamp(R.b + 0.9 + t.r * 0.46 + (r.next() * 2 - 1) * R.v + (t.dupla === p.id ? 0.5 : 0), 0, 9.9) }; })].map(x => ({ ...x, n: Math.round(x.n * 10) / 10 })).sort((x, y) => y.n - x.n || (x.q === 'eu' ? -1 : 1));
  t.notas = notas; t.falas = [fala(t.jurados[0]), fala(t.jurados[1])]; t.foco = 0; t.t = m; t.sai = t.r === 3 ? '' : notas[notas.length - 1].q; t.fase = 'notas'; t.pratos.push(P.n);
  const txt = o ? dizer(t, `${sai?.txt ?? ''}${sai && o.txt ? ' ' : ''}${o.txt ?? ''}`) : '';
  if (t.caso) t.caso.feito = txt;
  // Uma vez por temporada, um público muito a favor segura quem teve a menor nota.
  if (t.sai === 'eu' && !t.salvou && t.pub >= 68) { t.salvou = true; t.sai = notas[notas.length - 2].q; anota71(t, 'O público votou para você ficar.'); }
  anota71(t, `${N.t}: ${P.n}. ${txt} Nota ${minha.toFixed(1).replace('.', ',')}.${t.sai && t.sai !== 'eu' ? ` ${nome71(t, t.sai)} saiu.` : ''}`.replace(/\s+/g, ' '));
  return txt || 'Os jurados provaram.';
}

function seguir(v: Vida, t: Coz71): string {
  const lugar = t.notas.findIndex(x => x.q === 'eu') + 1, feito = t.pratos[t.pratos.length - 1];
  if (t.r === 3 || t.sai === 'eu') {
    const pos = t.r === 3 ? lugar : t.notas.length;
    t.fase = 'fim';
    return encerrar71(v, t, pos, (t.r + 1) * 3, pos === 1 ? `Você venceu o "Fogo Baixo" com "${feito}". Papel picado na panela e um avental com o seu nome.` : pos === 2 ? `Segundo lugar no "Fogo Baixo". ${t.jurados[0].nome} pediu a receita de "${feito}".` : pos === t.elenco.length + 1 ? `Você foi a primeira pessoa a sair do "Fogo Baixo". O último prato foi "${feito}", e ${t.jurados[0].nome} raspou o fundo.` : `Você saiu do "Fogo Baixo" em ${pos}º lugar. Na porta, três pessoas pediram a receita de "${feito}" e uma pediu desconto.`, feito);
  }
  const p = de71(t, t.sai); if (p) p.fora = t.r + 1;
  t.r++; t.mins = lugar === 1 ? 65 : 60; t.prato = -1; t.dupla = ''; t.t = [20, 20, 20]; t.notas = []; t.sai = ''; t.caso = undefined;
  // Entre uma noite e outra, chega coisa de casa (duas vezes por temporada).
  if (t.r <= 2 && chamarFora71(v, t, 'recado')) t.fase = 'fora'; else comecarNoite(t);
  return `${noite71(t).t}.`;
}
export function depoisDeForaCoz71(t: Coz71): void { comecarNoite(t); }

/** Sem as suas escolhas: um prato que cabe no relógio, os minutos certos e a primeira saída possível. */
export function correrCoz71(v: Vida, t: Coz71): string {
  let s = '';
  if (t.fase === 'dupla') fazerCoz71(v, t, { acao: 'dupla', quem: [...vivos71(t)].sort((a, b) => b.conf - a.conf)[0].id });
  if (t.fase === 'prato') { const ps = pratos71(v, t), soma = (p: Prato71) => pede71(t, p).reduce((a, b) => a + b, 0), k = ps.findIndex(p => p.v[0] > 8 && soma(p) <= t.mins); fazerCoz71(v, t, { acao: 'prato', k: Math.max(0, k) }); }
  if (t.fase === 'tempo') fazerCoz71(v, t, { acao: 'tempo', t: repartir71(t, pratoAtual71(v, t)!) });
  if (t.fase === 'caso') s = fazerCoz71(v, t, { acao: 'caso', op: casoAtual71(v, t)!.ops.find(o => !o.nao)!.k });
  if (t.fase === 'notas') s = seguir(v, t);
  return s;
}
/** O que o prato pede, cortado na montagem quando não cabe. */
export function repartir71(t: Coz71, p: Prato71): Tres71 {
  const m = [...pede71(t, p)] as Tres71;
  for (const k of [2, 0, 1] as const) while (m[0] + m[1] + m[2] > t.mins && m[k] > 5) m[k] -= 5;
  return m;
}
