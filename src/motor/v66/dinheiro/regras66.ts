/**
 * VIDA 66 · dinheiro e bens: os tipos, as contas puras e os ganchos. FOLHA: só importa tipos, para que os sistemas de
 * base (dívidas, veículos, imóveis, negócio) possam usá-la sem puxar nada de cima. O resto de `v66/dinheiro/` se registra
 * nos ganchos ao ser carregado por `sistemas/extrasCarregar66`.
 *
 * Todo campo é opcional: um save antigo, sem eles, segue exatamente como antes.
 */
import type { Rng } from '../../rng';
import type { Imovel, Negocio, Veiculo, Vida } from '../../tipos';

/* ------------------------------------------------------------------ as ações */

export type ModoAcordo66 = 'vista' | 'curto' | 'longo';
export type Seguro66 = 'nenhum' | 'roubo' | 'completo';
export type Renovar66 = 'manter' | 'mercado' | 'aumentar' | 'encerrar';
export type PlanoTemporada66 = 'ferias' | 'ano';
export type ViaTemporada66 = 'site' | 'direto';
export type Taxa66 = 'leve' | 'normal' | 'cheia';

export type OpDinheiro66 =
  | { o: 'dinheiro66'; acao: 'acordo'; modo: ModoAcordo66 }
  | { o: 'dinheiro66'; acao: 'seguro'; bemId: string; seguro: Seguro66 }
  | { o: 'dinheiro66'; acao: 'inquilino'; bemId: string; qual: string }
  | { o: 'dinheiro66'; acao: 'renovar'; bemId: string; como: Renovar66 }
  | { o: 'dinheiro66'; acao: 'frota'; id: string; como: 'por' | 'tirar' | 'motorista' | 'dirigir' | 'sem_motorista' | 'consertar' }
  | { o: 'dinheiro66'; acao: 'temporada'; bemId: string; plano: PlanoTemporada66; via: ViaTemporada66 }
  | { o: 'dinheiro66'; acao: 'franquia'; como: 'montar' | 'aceitar' | 'recusar' }
  | { o: 'dinheiro66'; acao: 'taxa'; taxa: Taxa66 }
  | { o: 'dinheiro66'; acao: 'unidade'; id: string; como: 'visitar' | 'socorrer' | 'cobrar' | 'tirar' }
  | { o: 'dinheiro66'; acao: 'rival'; resposta: string };

/* ------------------------------------------------------------------ o que fica guardado */

/** O acordo de uma dívida: o que foi perdoado volta se o acordo for quebrado. */
export interface Acordo66 { modo: 'curto' | 'longo'; perdoado: number; total: number }

/** O contrato do aluguel escolhido (sem ele, o imóvel alugado segue a regra de sempre). */
export interface Inquilino66 {
  nome: string;
  genero: 'feminino' | 'masculino';
  /** O que faz da vida, em palavras. */
  quem: string;
  renda: number;
  /** A chance de parar de pagar num ano (0..1), antes do que a imobiliária segura. */
  risco: number;
  /** O aluguel combinado, por mês, antes da taxa da imobiliária. */
  bruto: number;
  /** Quanto o combinado era acima ou abaixo do mercado (para o reajuste pelo mercado). */
  sobreMercado: number;
  reajuste: 'inflacao' | 'mercado' | 'nenhum';
  prazo: number;
  t: number;
  ate: number;
  /** O contrato venceu e espera a sua resposta desde este mês. */
  vencido?: number;
  renovacoes?: number;
}

/** O veículo de trabalho na frota da empresa. Ele continua seu (e conta uma vez só no patrimônio, como veículo). */
export interface NaFrota66 {
  /** O negócio, pelo mês em que abriu. */
  negocio: number;
  t: number;
  /** Quem dirige: alguém da equipe, ou você. Sem ninguém, fica parado. */
  motorista?: string;
  ultimo?: { ano: number; quebrou: boolean; deixou: number };
}

export interface Temporada66 { plano: PlanoTemporada66; via: ViaTemporada66; t: number }

export interface Unidade66 {
  id: string;
  cidade: string;
  dono: string;
  t: number;
  /** 0..100: o quanto a unidade segue o seu jeito de fazer, e como vão as contas dela. */
  padrao: number;
  saude: number;
  ultimo?: number;
  /** Vai mal desde este mês (espera a sua resposta). */
  mal?: number;
}
export interface Franquia66 {
  t: number;
  taxa: Taxa66;
  tTaxa?: number;
  unidades: Unidade66[];
  total: number;
  fecharam: number;
  pedido?: { dono: string; genero: 'feminino' | 'masculino'; cidade: string; t: number };
}

export interface Rival66 {
  nome: string;
  dono: string;
  genero: 'feminino' | 'masculino';
  t: number;
  /** 0..100: a força dele no mercado, e como ele trata você. */
  forca: number;
  humor: number;
  /** O que ele fez agora, à espera da sua resposta. */
  lance?: { id: string; t: number; alvo?: string };
  ultima?: { lance: string; resposta: string; t: number };
  historia: { t: number; texto: string }[];
  fim?: number;
}

/* ------------------------------------------------------------------ o seguro do veículo */

/** O imposto do veículo é a parte da taxa anual que se paga mesmo com ele parado; o resto é o seguro. */
export const impostoDaTaxa66 = (taxaAnual: number) => Math.min(0.035, taxaAnual);
/** O preço anual de cada seguro, em fração do valor do veículo (estimativa do jogo, não é tabela de seguradora). */
export function premioDoSeguro66(categoria: string, taxaAnual: number, s: Seguro66): number {
  if (s === 'nenhum') return 0;
  const completo = categoria === 'moto' ? 0.06 : Math.max(0.02, taxaAnual - impostoDaTaxa66(taxaAnual));
  return s === 'completo' ? completo : completo * 0.45;
}
/** O que o seguro paga quando levam o veículo, em fração do valor. */
export const PAGA_NO_ROUBO66 = 0.9;
/** Cobre roubo? `undefined` = nunca escolheu: vale a regra de sempre (o carro tem, a moto não). */
export const cobreRoubo66 = (b: Pick<Veiculo, 'seguro66'>): boolean | undefined => b.seguro66 === undefined ? undefined : b.seguro66 !== 'nenhum';
/** A batida: o conserto inteiro, e o que sai do seu bolso com o seguro completo (a franquia). */
export function contaDaBatida66(valor: number, base: number, s: Seguro66): { conserto: number; seu: number } {
  const conserto = Math.round(Math.max(base, valor * 0.08) / 10) * 10;
  return { conserto, seu: s === 'completo' ? Math.min(conserto, Math.round(Math.max(base * 0.5, valor * 0.025) / 10) * 10) : conserto };
}

/* ------------------------------------------------------------------ a frota */

/** O veículo está na frota de um negócio seu que continua aberto? (O negócio fechou ou foi vendido: ele voltou para você.) */
export const naFrota66 = (v: Vida, p: { frota66?: NaFrota66 }): boolean => {
  const n = v.caminhos.negocio;
  return !!p.frota66 && !!n && n.estado !== 'fechado' && n.tInicio === p.frota66.negocio;
};

/* ------------------------------------------------------------------ os ganchos */

export const GANCHOS66: {
  /** O que a frota acrescenta à conta do ano do negócio (já com a ocupação). */
  frota?: (v: Vida, n: Negocio) => { faturamento: number; custo: number };
  /** O ano do imóvel com contrato escolhido. */
  inquilino?: (v: Vida, b: Imovel, inflacao: number) => void;
} = {};

/** O contrato que vale hoje (só com o imóvel alugado). */
export const contrato66 = (b: Imovel): Inquilino66 | undefined => (b.alugadoPor ? b.inquilino66 : undefined);
/** Dentro do prazo, pedir o imóvel de volta custa dois aluguéis. */
export const multaDaRetomada66 = (v: Vida, b: Imovel): number => { const c = contrato66(b); return c && c.vencido === undefined && v.t < c.ate && !b.calote ? Math.round(c.bruto * 2) : 0; };

export type GanchoDoAno66 = (v: Vida, r: Rng) => void;
