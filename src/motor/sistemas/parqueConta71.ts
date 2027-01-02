/**
 * VIDA 71 · O PARQUE DE DIVERSÕES: as peças, o mapa e a conta. Folha do motor base (não importa `v71/`): `contasDoAno`
 * lê daqui, e só daqui, o que a temporada rendeu. As situações, os textos e as ações moram em `v71/parque71`.
 *
 * O ano tem cinco semanas de temporada. Quem não joga deixa o que falta com quem gerencia (`fecharAnoDoParque71`): o
 * resultado sai da mesma conta. Durante o ano nada mexe em `e.caixa`: a temporada guarda o que entrou e o que saiu, a
 * tela soma, e o fechamento do ano lança uma vez.
 *
 * Os valores ficam na régua de base; `u71` traz para a moeda e a cidade da vida.
 */
import type { Empresa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { economiaLocal, municipio, paisDaCidade, pertoDaAgua } from '../dados/lugares';
import { converterEntrePaises } from '../mundo/moeda';
import { paisDaVida } from '../mundo/vida';
import { anoDe } from '../tempo';

export type Tipo71 = 'carrossel' | 'barcas' | 'espelhos' | 'toboga' | 'bate' | 'trem' | 'xicara' | 'troncos' | 'barco' | 'torre' | 'roda' | 'russa' | 'lanche' | 'banheiro' | 'sombra' | 'praca';
export type Clima71 = 'sol' | 'calor' | 'chuva' | 'feriado' | 'noite' | 'vento' | 'frio';
export interface Peca71 { n: string; art: 'o' | 'a'; preco: number; atrai: number; cap: number; ef: string; coberto?: boolean; giro?: boolean; calmo?: boolean; alto?: boolean; agua?: boolean; larg?: number; /** O primeiro ano em que se compra um (fontes em FONTES-71-posses). */ desde?: number }
export const PECAS_PARQUE71: Record<Tipo71, Peca71> = {
  carrossel: { n: 'Carrossel', art: 'o', preco: 30000, atrai: 14, cap: 110, ef: 'Crianças. Gosta de sossego', calmo: true },
  barcas: { n: 'Barca de balanço', art: 'a', preco: 34000, atrai: 12, cap: 80, ef: 'Balança na corda: longe da comida', giro: true },
  espelhos: { n: 'Casa dos espelhos', art: 'a', preco: 42000, atrai: 11, cap: 90, ef: 'Coberta, funciona na chuva', coberto: true },
  toboga: { n: 'Tobogã', art: 'o', preco: 48000, atrai: 14, cap: 120, ef: 'Fila rápida. Para no vento', alto: true, desde: 1907 },
  bate: { n: 'Bate-bate', art: 'o', preco: 80000, atrai: 18, cap: 100, ef: 'Coberto, funciona na chuva', coberto: true, desde: 1925 },
  trem: { n: 'Trem fantasma', art: 'o', preco: 90000, atrai: 18, cap: 90, ef: 'Coberto, funciona na chuva', coberto: true, desde: 1931 },
  xicara: { n: 'Xícara maluca', art: 'a', preco: 45000, atrai: 13, cap: 110, ef: 'Crianças. Gira: longe da comida', giro: true, calmo: true, desde: 1956 },
  troncos: { n: 'Rio de troncos', art: 'o', preco: 190000, atrai: 30, cap: 130, ef: 'No calor todo mundo quer. No frio, ninguém', agua: true, larg: 2, desde: 1964 },
  barco: { n: 'Barco viking', art: 'o', preco: 105000, atrai: 21, cap: 110, ef: 'Balança: longe da comida. Para no vento', giro: true, alto: true, desde: 1979 },
  torre: { n: 'Torre de queda', art: 'a', preco: 210000, atrai: 34, cap: 100, ef: 'Traz os adolescentes. Para no vento', alto: true, desde: 1990 },
  roda: { n: 'Roda-gigante', art: 'a', preco: 130000, atrai: 24, cap: 130, ef: 'Todas as idades. Para no vento', alto: true },
  russa: { n: 'Montanha-russa', art: 'a', preco: 240000, atrai: 42, cap: 150, ef: 'Traz multidão. Barulho, dois lotes', larg: 2 },
  lanche: { n: 'Lanchonete', art: 'a', preco: 18000, atrai: 0, cap: 0, ef: 'Vende mais perto de fila' },
  banheiro: { n: 'Banheiro', art: 'o', preco: 14000, atrai: 0, cap: 0, ef: 'A até dois lotes dos brinquedos' },
  sombra: { n: 'Canto de sombra', art: 'o', preco: 5000, atrai: 0, cap: 0, ef: 'Árvores e banco. Fila ao lado cansa menos' },
  praca: { n: 'Praça com fonte', art: 'a', preco: 16000, atrai: 0, cap: 0, ef: 'Alegra o parque inteiro' }
};
export const ORDEM71 = Object.keys(PECAS_PARQUE71) as Tipo71[];
export const COLS71 = 6;

export interface Item71 { id: number; t: Tipo71; x: number; y: number; /** 0 a 100: o desgaste. */ d: number; fechado?: boolean; lacrado?: boolean }
export interface Semana71 { c: Clima71; vis: number; ale: number; bilhete: number; lanche: number; folha: number; fixo: number; extra: number; parcela: number; res: number }
export interface EvParque71 { vis: number; ale: number; caixa: number; rep: number }
export type Jeito71 = 'cuidar' | 'crescer' | 'guardar';
export interface Temporada71 {
  modo: 'semanas' | 'gerente'; fase: 'plano' | 'aberto' | 'conta' | 'fim';
  /** A semana de agora (0 a 4; 5, acabou). */
  k: number; climas: Clima71[]; temas: string[]; sems: Semana71[];
  /** A situação da semana: o id, quem da vida entrou nela e o que se respondeu. */
  ev?: { id: string; q?: string; op?: string }; extra?: EvParque71; avisos: string[];
  /** Em dinheiro de base: consertos; obras menos o que se vendeu; ingresso antecipado; empréstimo (o que ainda se deve). */
  consertos: number; obras: number; antec?: { v: number; faltam: number }; emp?: number; pegou?: boolean; paradas: number; /** Quantas vezes um brinquedo parou com gente nele nesta temporada (não zera com a multa). */ acid?: number;
  jeito?: Jeito71; notas: string[]; antes: number;
  /** O ano já entrou na conta da empresa. */
  paga?: boolean;
}
export interface Parque71 {
  desde: number; origem: string; quem?: string; linhas: number; itens: Item71[]; prox: number; preco: number; equipe: number;
  /** Temporadas fechadas; a última em que chegou brinquedo; quantas vezes cada um da equipe já foi trocado. */
  n: number; novo: number; eq: [number, number, number]; jeito?: Jeito71; temp?: Temporada71;
  hist: { t: number; vis: number; res: number; acid?: number }[];
}
export const SEM_EV71: EvParque71 = { vis: 1, ale: 0, caixa: 0, rep: 0 };
export const SEMANAS_DO_ANO71 = 5;
export const EMPRESTIMO71 = { pega: 60000, devolve: 78000, parcela: 13000 };
export const SALARIO71 = 1300;
export const TERRENO71 = 70000;

/* ------------------------------------------------------------------ o lugar */

const SECO = new Set(['SA', 'AE', 'QA', 'IQ', 'EG', 'IR', 'DZ']), MONCAO = new Set(['IN', 'TH', 'PH', 'ID', 'PK', 'VN', 'MY']);
const QUENTE = new Set(['CO', 'EC', 'CR', 'DO', 'JM', 'GH', 'NG', 'CI', 'CM', 'SN', 'KE', 'AO', 'SG', 'BO', 'PE', 'MZ', 'CV', 'PA', ...MONCAO]);
const SUL = new Set(['AR', 'CL', 'UY', 'PY', 'AU', 'NZ', 'ZA', 'BR']), FRIO = new Set(['CA', 'NO', 'SE', 'RU', 'UA', 'PL', 'KR', 'DK', 'AT', 'CZ', 'RS', 'IE']);
export type Zona71 = 'quente' | 'moncao' | 'seco' | 'norte' | 'frio' | 'sul';
/** O céu do lugar: decide quando é a temporada e que semanas ela pode ter. */
export function zona71(municipioId: string): Zona71 {
  const m = municipio(municipioId), p = m.pais;
  if (p === 'BR') return m.regiao === 'Sul' || m.regiao === 'Sudeste' ? 'sul' : 'quente';
  return SECO.has(p) ? 'seco' : MONCAO.has(p) ? 'moncao' : QUENTE.has(p) ? 'quente' : FRIO.has(p) ? 'frio' : SUL.has(p) ? 'sul' : 'norte';
}
/** O nome da temporada: no verão do lugar; no deserto, no inverno, quando dá para sair de casa. */
export const nomeDaTemporada71 = (z: Zona71): string => ({ quente: 'férias e festas', moncao: 'férias, com chuva no meio', seco: 'inverno, quando dá para sair', norte: 'verão, de junho a agosto', frio: 'verão curto, de junho a agosto', sul: 'verão, de dezembro a fevereiro' })[z];
const CEUS: Record<Zona71, [Clima71[], Clima71[], Clima71[]]> = {
  sul: [['sol', 'calor'], ['calor', 'chuva', 'feriado', 'sol', 'vento'], ['noite', 'feriado']],
  norte: [['sol', 'vento'], ['calor', 'chuva', 'feriado', 'sol', 'vento'], ['noite', 'feriado']],
  frio: [['sol', 'vento', 'frio'], ['chuva', 'feriado', 'sol', 'vento', 'calor'], ['noite', 'frio']],
  quente: [['sol', 'feriado'], ['calor', 'chuva', 'feriado', 'sol', 'noite'], ['noite', 'feriado']],
  moncao: [['sol', 'calor'], ['chuva', 'feriado', 'calor', 'chuva', 'sol'], ['feriado', 'noite']],
  seco: [['sol', 'noite'], ['vento', 'feriado', 'sol', 'frio', 'noite'], ['noite', 'feriado']]
};
/** O céu das cinco semanas deste ano: o começo, três do meio sem repetir, e o fim. */
export function climasDoAno71(v: Vida, e: Empresa): Clima71[] {
  const p = e.setor!.parque71!, r = rngDe(v.id, e.id, 'ceu71', p.n), [a, m, f] = CEUS[zona71(e.municipioId)], meio = [...m];
  const ini = r.pick(a), out: Clima71[] = [ini];
  while (out.length < 4) { const c = meio.splice(r.int(0, meio.length - 1), 1)[0]; if (c !== out[out.length - 1] || meio.length < 4 - out.length) out.push(c); }
  const fs = f.filter(c => c !== out[3]); out.push(r.pick(fs.length ? fs : f));
  return out;
}
export const u71 = (v: Vida, e: Empresa): number => economiaLocal(e.municipioId).custo * converterEntrePaises(1, paisDaCidade(e.municipioId), paisDaVida(v));
export const existe71 = (t: Tipo71, ano: number): boolean => (PECAS_PARQUE71[t].desde ?? 0) <= ano;

/* ------------------------------------------------------------------ o mapa */

export const ocupa71 = (i: { t: Tipo71; x: number; y: number }) => Array.from({ length: PECAS_PARQUE71[i.t].larg ?? 1 }, (_, k) => [i.x + k, i.y] as const);
export const dist71 = (a: Item71, b: Item71): number => Math.min(...ocupa71(a).flatMap(([x, y]) => ocupa71(b).map(([u, w]) => Math.max(Math.abs(x - u), Math.abs(y - w)))));
export const livre71 = (p: Parque71, t: Tipo71, x: number, y: number, menos?: number): boolean => ocupa71({ t, x, y }).every(([u, w]) => u >= 0 && w >= 0 && u < COLS71 && w < p.linhas && !p.itens.some(i => i.id !== menos && ocupa71(i).some(([a, b]) => a === u && b === w)));
/** Um brinquedo funciona com este céu? */
export const funciona71 = (t: Tipo71, c: Clima71): boolean => { const x = PECAS_PARQUE71[t]; return c === 'chuva' ? !!x.coberto : c === 'vento' ? !x.alto : c === 'frio' ? !x.agua : true; };
export const estadoDoItem71 = (d: number): string => (d >= 75 ? 'Precisa parar' : d >= 50 ? 'Range um pouco' : 'Firme');

export interface Queixa71 { k: 'fila' | 'sol' | 'barulho' | 'giro' | 'longe' | 'fechado' | 'sembanheiro' | 'semcomida' | 'colado' | 'caro' | 'equipe' | 'velho'; t?: Tipo71; n?: number; peso: number }
export interface Leitura71 { vis: number; ale: number; filas: Record<number, number>; queixas: Queixa71[]; justo: number; precisa: number; bilhete: number; lanche: number; folha: number; fixo: number }
const VIS_CEU: Record<Clima71, number> = { sol: 1, calor: 1.05, chuva: 0.62, feriado: 1.7, noite: 1.3, vento: 0.85, frio: 0.65 };
const CICLO71: Record<string, number> = { expansao: 1.06, normal: 1, desaceleracao: 0.95, crise: 0.84, recuperacao: 0.98 };

/** Parque grande custa mais que a soma dos brinquedos: seguro, escritório, oficina, vigia. Por semana. */
export const tamanho71 = (n: number): number => Math.pow(Math.max(0, n - 4), 2.2) * 900;
/** Quanta gente o lugar, a época e a novidade trazem, antes de olhar o mapa. */
export function movimento71(v: Vida, e: Empresa, novidade = false): number {
  const p = e.setor!.parque71!, porte = { metropole: 1.2, capital: 1.1, metropolitana: 1.04, polo: 0.98, pequena: 0.82 }[municipio(e.municipioId).perfil] ?? 1;
  const parado = novidade ? 0 : p.n - p.novo; // sem brinquedo novo há três anos, a cidade já conhece tudo
  return porte * (pertoDaAgua(e.municipioId) ? 1.06 : 1) * (CICLO71[v.economia?.fase ?? 'normal'] ?? 1) * (v.mundo14?.efeitos?.ramos?.parque ?? 1) * (1 + Math.min(0.2, p.n * 0.04)) * (parado >= 3 ? Math.max(0.78, 1 - (parado - 2) * 0.05) : 1);
}
const lim = (n: number, a = 0, b = 100) => Math.max(a, Math.min(b, n));
/** Uma semana do parque: quem vem, onde a fila cresce, quem sai contente. O mapa decide quase tudo. */
export function ler71(p: Parque71, rep: number, clima: Clima71, mov = 1, ev: EvParque71 = SEM_EV71, desconto = 1): Leitura71 {
  const abertos = p.itens.filter(i => PECAS_PARQUE71[i.t].atrai && !i.fechado && !i.lacrado), br = abertos.filter(i => funciona71(i.t, clima));
  const forca = (t: Tipo71) => PECAS_PARQUE71[t].atrai * (PECAS_PARQUE71[t].agua && clima === 'calor' ? 1.5 : 1);
  // O segundo igual atrai menos: quem já foi em um não faz a outra fila.
  const somar = (xs: Item71[]) => { const vistos: Partial<Record<Tipo71, number>> = {}; return xs.reduce((s, i) => { const n = (vistos[i.t] = (vistos[i.t] ?? 0) + 1); return s + forca(i.t) * (n === 1 ? 1 : 0.4); }, 0); };
  const soma = somar(br), justo = Math.max(10, Math.round((18 + somar(abertos) * 0.12) / 5) * 5);
  const vis = Math.round((soma > 0 ? Math.pow(soma, 0.4) * 187 : 0) * lim(1.55 - 0.55 * Math.pow(p.preco / justo, 1.4), 0.12, 1.3) * (0.64 + rep / 160) * VIS_CEU[clima] * mov * ev.vis);
  const so = (t: Tipo71) => p.itens.filter(i => i.t === t), lan = so('lanche'), ban = so('banheiro'), som = so('sombra'), pra = so('praca'), rus = br.find(i => i.t === 'russa');
  const precisa = abertos.length + lan.length + ban.length + 2, aperto = 1 + Math.max(0, precisa - p.equipe) * 0.14;
  const filas: Record<number, number> = {}, q: Queixa71[] = []; let ale = 0;
  const total = br.reduce((s, i) => s + forca(i.t), 0);
  for (const i of br) {
    const c = PECAS_PARQUE71[i.t], fila = Math.round(lim(((vis * forca(i.t) / total * 2.6) / (c.cap * 7)) * 27 * aperto, 2, 150)); filas[i.id] = fila;
    const sombra = som.some(s => dist71(s, i) <= 1), aoSol = clima === 'calor' && !sombra && !c.coberto && !c.agua;
    let a = 92 - fila * 0.5 * (sombra ? 0.6 : 1) * (aoSol ? 1.5 : 1);
    if (fila > 45) q.push({ k: 'fila', t: i.t, n: fila, peso: fila / 5 });
    if (aoSol) q.push({ k: 'sol', t: i.t, peso: 6 });
    if (rus && c.calmo && dist71(rus, i) <= 1) { a -= 14; q.push({ k: 'barulho', t: i.t, peso: 9 }); }
    if (c.giro && lan.some(l => dist71(l, i) <= 1)) { a -= 14; q.push({ k: 'giro', t: i.t, peso: 10 }); }
    if (ban.length && !ban.some(b => dist71(b, i) <= 2)) { a -= 9; q.push({ k: 'longe', t: i.t, peso: 7 }); }
    ale += a * forca(i.t) / total;
  }
  if (!br.length) { ale = 22; q.push({ k: 'fechado', peso: 40 }); }
  if (!ban.length) { ale -= 16; q.push({ k: 'sembanheiro', peso: 30 }); }
  if (!lan.length) { ale -= 9; q.push({ k: 'semcomida', peso: 16 }); }
  if (lan.some(l => ban.some(b => dist71(l, b) <= 1))) { ale -= 6; q.push({ k: 'colado', peso: 8 }); }
  if (p.preco > justo * 1.25) { ale -= 8; q.push({ k: 'caro', n: justo, peso: 14 }); }
  if (precisa > p.equipe) q.push({ k: 'equipe', n: precisa - p.equipe, peso: 8 });
  if (p.n - p.novo >= 3) q.push({ k: 'velho', n: p.n - p.novo, peso: 9 });
  ale += Math.min(2, pra.length) * 5 + (clima === 'noite' ? 4 : 0) + ev.ale;
  const lanche = Math.round(lan.reduce((s, l) => s + Math.min(1500, vis * 0.8 / Math.max(1, lan.length)) * (br.some(b => filas[b.id] >= 20 && dist71(l, b) <= 1) ? 1.35 : 0.85) * (clima === 'calor' || clima === 'frio' ? 1.2 : 1), 0) * 8);
  return { vis, ale: Math.round(lim(ale)), filas, queixas: q.sort((a, b) => b.peso - a.peso).filter((x, i) => q.findIndex(y => y.k === x.k && y.t === x.t) === i), justo, precisa, bilhete: Math.round(vis * p.preco * desconto), lanche, folha: p.equipe * SALARIO71, fixo: 4500 + abertos.reduce((s, i) => s + 1500 + PECAS_PARQUE71[i.t].preco * 0.012, 0) + tamanho71(abertos.length) };
}

/* ------------------------------------------------------------------ o dinheiro da temporada */

/** O que a temporada já deixou no caixa (de base), fora da conta da empresa: ainda não foi lançado. */
export const saldoDaTemporada71 = (p: Parque71): number => { const t = p.temp; return !t || t.paga ? 0 : t.sems.reduce((s, x) => s + x.res, 0) - t.consertos - t.obras + (t.antec?.v ?? 0) + (t.pegou ? EMPRESTIMO71.pega : 0); };
/** O caixa do parque hoje, em dinheiro da vida. */
export const caixaDoParque71 = (v: Vida, e: Empresa): number => Math.round(e.caixa + (e.setor?.parque71 ? saldoDaTemporada71(e.setor.parque71) * u71(v, e) : 0));
/** O preço de uma revisão, de base. */
export const custoRevisao71 = (i: Item71, tudo: boolean): number => Math.round((PECAS_PARQUE71[i.t].preco * (tudo ? 0.05 : 0.02) + i.d * (tudo ? 90 : 30)) * (i.lacrado ? 2 : 1) / 100) * 100;
export const novaTemporada71 = (v: Vida, e: Empresa, modo: Temporada71['modo']): Temporada71 => ({ modo, fase: 'plano', k: 0, climas: climasDoAno71(v, e), temas: [], sems: [], avisos: [], consertos: 0, obras: 0, paradas: 0, notas: [], antes: e.reputacao });
export const temporadaViva71 = (p?: Parque71): Temporada71 | undefined => (p?.temp && !p.temp.paga ? p.temp : undefined);

export interface Fechou71 { r: Leitura71; res: number; parou: Item71[]; multa: number }
/** Fecha a semana: a conta, o desgaste, quem parou no meio, a fama. Muda o parque. */
export function fecharSemana71(v: Vida, e: Empresa, ev: EvParque71): Fechou71 {
  const p = e.setor!.parque71!, t = p.temp!, c = t.climas[t.k];
  const r = ler71(p, e.reputacao, c, movimento71(v, e), ev, (t.antec?.faltam ?? 0) > 0 ? 0.67 : 1);
  const parou: Item71[] = []; let rep = e.reputacao + (r.ale - 55) * 0.2 + ev.rep, multa = 0;
  for (const i of p.itens) {
    if (!PECAS_PARQUE71[i.t].atrai) continue;
    i.fechado = undefined;
    if (r.filas[i.id] === undefined) continue;
    if (i.d >= 75) { i.lacrado = true; t.paradas++; t.acid = (t.acid ?? 0) + 1; rep -= 9; parou.push(i); }
    i.d = Math.round(lim(i.d + 8 + Math.min(12, r.filas[i.id] / 6)));
  }
  if (parou.length && t.paradas >= 2) { multa = 25000; rep -= 8; t.paradas = 0; }
  const parcela = Math.min(EMPRESTIMO71.parcela, t.emp ?? 0), extra = ev.caixa - multa;
  if (parcela) t.emp! -= parcela;
  if (t.antec?.faltam) t.antec.faltam--;
  const res = Math.round(r.bilhete + r.lanche - r.folha - r.fixo - parcela + extra);
  t.sems.push({ c, vis: r.vis, ale: r.ale, bilhete: r.bilhete, lanche: r.lanche, folha: r.folha, fixo: Math.round(r.fixo), extra, parcela, res });
  e.reputacao = Math.round(clamp(rep));
  return { r, res, parou, multa };
}

export interface ContaDoParque71 { publico: number; receita: number; custos: number; /** O que saiu (ou entrou) sem ser custo: obra, venda de brinquedo, dívida paga. */ capital: number; fds: number }
/** O ano do parque, de base: as cinco semanas e os fins de semana do resto do ano. Pura: a temporada já está fechada. */
export function somarAno71(v: Vida, e: Empresa): ContaDoParque71 {
  const p = e.setor!.parque71!, t = p.temp!, s = (k: 'vis' | 'bilhete' | 'lanche' | 'folha' | 'fixo' | 'extra') => t.sems.reduce((a, x) => a + x[k], 0);
  const c = ler71({ ...p, itens: p.itens.map(i => ({ ...i, fechado: undefined })) }, e.reputacao, 'sol', movimento71(v, e)), fds = Math.round((c.bilhete + c.lanche) * 1.4);
  const entrou = s('bilhete') + s('lanche') + fds + (t.antec?.v ?? 0) + t.sems.reduce((a, x) => a + Math.max(0, x.extra), 0);
  const saiu = s('folha') + s('fixo') + t.consertos + (t.pegou ? EMPRESTIMO71.devolve - EMPRESTIMO71.pega : 0) + t.sems.reduce((a, x) => a + Math.max(0, -x.extra), 0);
  return { publico: s('vis') + Math.round(c.vis * 1.4), receita: entrou, custos: saiu, capital: t.obras, fds };
}

/* ------------------------------------------------------------------ quem joga pelo dono */

const VALE: [Tipo71, number][] = [['banheiro', 0], ['lanche', 0], ['sombra', 0]];
/** O melhor lote para uma peça: o que deixa o público mais contente. */
export function melhorLote71(p: Parque71, t: Tipo71, rep: number): { x: number; y: number } | undefined {
  let melhor: { x: number; y: number; n: number } | undefined;
  for (let y = 0; y < p.linhas; y++) for (let x = 0; x < COLS71; x++) {
    if (!livre71(p, t, x, y)) continue;
    const l = ler71({ ...p, itens: [...p.itens, { id: -1, t, x, y, d: 0 }] }, rep, 'calor'), n = l.ale + l.lanche / 1500;
    if (!melhor || n > melhor.n) melhor = { x, y, n };
  }
  return melhor;
}
export function montar71(p: Parque71, t: Temporada71, tipo: Tipo71, x: number, y: number): void {
  const c = PECAS_PARQUE71[tipo]; p.itens.push({ id: p.prox++, t: tipo, x, y, d: 5 }); t.obras += c.preco; if (c.atrai) p.novo = p.n;
}
/** Quem gerencia joga o que falta do ano. O jeito decide o que ela põe na frente; a mão dela decide o quanto acerta. */
export function gerenteJoga71(v: Vida, e: Empresa, jeito: Jeito71, mao: number, r: Rng): void {
  const p = e.setor!.parque71!, t = (p.temp ??= novaTemporada71(v, e, 'gerente')), u = u71(v, e), ano = anoDe(v.t);
  t.jeito = jeito; p.jeito = jeito;
  const caixa = () => e.caixa / u + saldoDaTemporada71(p), nota = (x: string) => { t.notas.push(x); };
  const custo = () => { const l = ler71(p, e.reputacao, 'sol'); return l.folha + l.fixo; };
  // Quanto um brinquedo a mais deixa num ano, pela conta de hoje.
  const sobra = (itens: Item71[], mov: number) => { const q = { ...p, itens, equipe: 99 }, l = ler71({ ...q, preco: ler71(q, e.reputacao, 'sol', mov).justo }, e.reputacao, 'sol', mov); return (l.bilhete + l.lanche) * 6.4 - (l.precisa * SALARIO71 + l.fixo) * 5; };
  const ganho = (x: Tipo71) => sobra([...p.itens, { id: -1, t: x, x: 0, y: 0, d: 0 }], movimento71(v, e, true)) - sobra(p.itens, movimento71(v, e));
  if (t.fase === 'aberto' || t.fase === 'conta') { if (t.fase === 'aberto') fecharSemana71(v, e, SEM_EV71); t.k++; t.ev = undefined; t.extra = undefined; }
  while (t.k < SEMANAS_DO_ANO71) {
    // O básico que falta, e o brinquedo novo quando a ordem é crescer.
    const quer = 1 + Math.floor(p.itens.filter(i => PECAS_PARQUE71[i.t].atrai).length / 6);
    for (const [x] of VALE) { const c = PECAS_PARQUE71[x].preco; if (p.itens.filter(i => i.t === x).length < quer && jeito !== 'guardar' && caixa() > c + custo() * 1.5) { const l = melhorLote71(p, x, e.reputacao); if (l) { montar71(p, t, x, l.x, l.y); nota(`montou:${x}`); } } }
    // O freio: com brinquedo lacrado, fama no chão ou caixa no vermelho, primeiro arruma a casa. O segundo do ano, só enquanto o parque não se paga, e sem pôr o capital inteiro num brinquedo. Parque de até quatro não se paga: ali a reserva é menor.
    const tem = p.itens.filter(i => PECAS_PARQUE71[i.t].atrai).length, novos = t.notas.filter(x => x.startsWith('novo:')).length;
    const freio = e.anosNoVermelho > 0 || p.itens.some(i => i.lacrado) || (tem >= 3 && e.reputacao < 38);
    if (jeito === 'crescer' && !freio && novos < (tem < 3 ? 2 : 1)) {
      const pode = ORDEM71.filter(x => PECAS_PARQUE71[x].atrai && existe71(x, ano) && !p.itens.some(i => i.t === x) && caixa() > PECAS_PARQUE71[x].preco * (tem < 3 ? 1.8 : 1.05) + custo() * (tem < 5 ? 2.2 : 9)).map(x => ({ x, g: ganho(x) })).filter(y => y.g > PECAS_PARQUE71[y.x].preco * (tem < 3 ? 0.04 : 0.16)).sort((a, b) => b.g - a.g);
      for (const { x } of pode) { const l = melhorLote71(p, x, e.reputacao); if (l) { montar71(p, t, x, l.x, l.y); nota(`novo:${x}`); break; } }
    }
    for (const i of [...p.itens].sort((a, b) => b.d - a.d)) {
      if (!PECAS_PARQUE71[i.t].atrai) continue;
      const corte = jeito === 'guardar' ? 75 : 58, chance = clamp(mao + (jeito === 'cuidar' ? 28 : 18), 20, 98);
      // Perto de parar, o rangido se ouve da bilheteria; depois de um susto na temporada, ninguém deixa passar o segundo.
      const viu = r.chance((jeito === 'guardar' ? chance : t.paradas ? 98 : i.d >= 68 ? Math.max(90, chance) : chance) / 100), c = custoRevisao71(i, true);
      const parado = i.lacrado && !p.itens.some(o => PECAS_PARQUE71[o.t].atrai && !o.lacrado); // revisão não espera: pode ir um pouco no vermelho
      if ((i.lacrado || (i.d >= corte && viu)) && (parado || caixa() > c - 40000)) { t.consertos += c; i.d = 4; if (i.lacrado) i.lacrado = undefined; else i.fechado = true; nota(`revisou:${i.t}`); }
    }
    const l = ler71(p, e.reputacao, t.climas[t.k], movimento71(v, e));
    p.preco = Math.max(10, l.justo + (jeito === 'guardar' ? 5 : 0) + (r.chance(mao / 100) ? 0 : r.pick([-5, 5])));
    p.equipe = Math.max(3, l.precisa - (jeito === 'guardar' ? 1 : 0));
    const f = fecharSemana71(v, e, { vis: 1 + (r.next() - 0.5) * 0.12, ale: Math.round((mao - 55) / 8), caixa: 0, rep: 0 });
    for (const i of f.parou) nota(`parou:${i.t}`);
    t.k++;
  }
  t.fase = 'fim';
}
/** Antes da conta do ano: quem não terminou a temporada deixa o resto com quem está lá. */
export function fecharAnoDoParque71(v: Vida, e: Empresa): void {
  const p = e.setor?.parque71; if (!p) return;
  if (p.temp?.paga) p.temp = undefined;
  if (p.temp && p.temp.k >= SEMANAS_DO_ANO71) return;
  // Sem ordem nenhuma, quem foi contratado monta o parque; quem toca por conta própria não acorda com brinquedo que não pediu.
  gerenteJoga71(v, e, p.jeito ?? (e.gestao.quem === 'contratada' && !p.temp ? 'crescer' : 'cuidar'), e.gestao.competencia ?? 50, rngDe(v.id, e.id, 'gerente71', p.n));
}
/** A conta para `contasDoAno`: a temporada fechada ou, numa simulação, a que quem gerencia faria (sem mexer na empresa). */
export function contaDoParque71(v: Vida, e: Empresa): ContaDoParque71 {
  const p = e.setor!.parque71!;
  if (p.temp && !p.temp.paga && p.temp.k >= SEMANAS_DO_ANO71) return somarAno71(v, e);
  const copia = structuredClone(e); fecharAnoDoParque71(v, copia); return somarAno71(v, copia);
}
/** Depois de lançado: a temporada vira história e os brinquedos passam o resto do ano na lona. */
export function virarAnoDoParque71(v: Vida, e: Empresa): void {
  const p = e.setor!.parque71!, t = p.temp!; if (t.paga) return;
  const c = somarAno71(v, e);
  p.hist = [...p.hist, { t: v.t, vis: c.publico, res: Math.round((e.historico ?? [])[(e.historico ?? []).length - 1] ?? 0), ...(t.acid ? { acid: t.acid } : {}) }].slice(-10);
  p.n++; t.paga = true; t.emp = undefined;
  for (const i of p.itens) { i.fechado = undefined; if (PECAS_PARQUE71[i.t].atrai) i.d = Math.min(96, i.d + 5); }
  const br = p.itens.filter(i => PECAS_PARQUE71[i.t].atrai);
  e.qualidade = br.length ? Math.round(clamp(96 - br.reduce((s, i) => s + i.d + (i.lacrado ? 40 : 0), 0) / br.length * 0.6)) : 20;
}
/** O parque que começa: o terreno, um brinquedo velho que veio junto e um banco debaixo da árvore. */
export function parqueInicial71(v: Vida, e: Empresa): Parque71 {
  const r = rngDe(v.id, e.id, 'inicio71'), ano = anoDe(v.t), velho = r.pick((['carrossel', 'carrossel', 'barcas', 'roda', 'espelhos'] as Tipo71[]).filter(t => existe71(t, ano)));
  return { desde: v.t, origem: '', linhas: 4, itens: [{ id: 1, t: velho, x: 2, y: 2, d: 62 }, { id: 2, t: 'sombra', x: 5, y: 0, d: 0 }], prox: 3, preco: 20, equipe: 4, n: 0, novo: 0, eq: [0, 0, 0], hist: [] };
}
