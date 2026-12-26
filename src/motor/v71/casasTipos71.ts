/** VIDA 71 · as duas casas: os tipos que o módulo, os textos e a tela dividem. */
import type { Pessoa, Vida } from '../tipos';
import type { Retrato71 } from './retrato71';
import type { Visita71 } from '../sistemas/pensao71';

/** Sete letras, de segunda a domingo: 'c' dorme cá (com você), 'l' dorme lá. */
export type Semana71 = Record<string, string>;
export type Perto71 = 'rua' | 'bairro' | 'longe' | 'cidade' | 'distante' | 'pais';
export type Dinheiro71 = 'deposito' | 'dividido' | 'folha';
export type Data71 = 'alterna' | 'c' | 'l' | 'juntos';
export type QualData71 = 'festa' | 'aniversario' | 'ferias';
export interface Proposta71 { semana: Semana71; visita?: Record<string, Visita71> }
export interface Resposta71 { tipo: 'sim' | 'troca' | 'nao'; pede: Proposta71; contra?: Proposta71; fala: string }

export interface Arco71 {
  ex: string;
  desde: number;
  semana: Semana71;
  /** Quando a distância não deixa dividir a semana: o que a criança passa na outra casa. */
  visita?: Record<string, Visita71>;
  origem: 'costume' | 'acordo' | 'imposta' | 'juiz';
  tSemana: number;
  dinheiro: Dinheiro71;
  /** O que os acontecimentos deixaram em cada criança (-30 a 30; vai passando). */
  bem: Record<string, number>;
  resp?: Resposta71;
  /** Quantas propostas neste ano. */
  propos?: [ano: number, n: number];
  /** O outro lado entrou na Justiça: o que pede, e desde quando. */
  processo?: { t: number; pede: Proposta71 };
  conversa?: { assunto: string; onde: string; js: string; t: number; /** O clima quando começou. */ tom: number };
  datas: Partial<Record<QualData71, Data71>>;
  /** Meses que o outro lado deve. */
  atraso?: number;
  /** O bicho que vai e volta com as crianças. */
  bicho?: string;
  suspensa?: 'prisao';
  perto: Perto71;
}
export interface FilhoDoPar71 { nome: string; genero: Pessoa['genero']; tNasc: number; noites: number; outro: 'vivo' | 'morto'; id?: string }
export interface Casas71 {
  desde: number;
  arcos: Arco71[];
  /** Os filhos que quem você namora trouxe (vazio: não tem). */
  pares: Record<string, { t: number; filhos: FilhoDoPar71[] }>;
  /** O que espera decisão. `par`: com quem você estava quando aconteceu (se isso mudou, o caso perdeu o sentido). */
  casos: { id: string; t: number; ex?: string; f: string; par?: string }[];
  diario: { t: number; texto: string; ex?: string }[];
  antigos: { ex: string; nome: string; de: number; ate: number; texto: string }[];
}

/** Uma criança dentro de um arco, com tudo o que a vida dela tem de particular. */
export interface C71 {
  v: Vida; a: Arco71; ex: Pessoa; X: string; f: Pessoa; F: string; i: number;
  menores: Pessoa[]; irmaos: Pessoa[];
  modo: 'semana' | 'fds' | 'ferias'; perto: Perto71;
  /** Noites cá por semana; trocas de casa por semana. */
  n: number; trocas: number; s: string;
  tom: number; anos: number; ano: number; r: Retrato71;
  plantao: number[]; plantaoEx: number[];
  avo?: Pessoa; avoEx?: Pessoa; pet?: Pessoa;
  par?: Pessoa; parEx?: Pessoa; parExMora: boolean; bebeEx?: Pessoa; bebeMeu?: Pessoa; enteado?: Pessoa;
  doenca?: string; mama: 'c' | 'l' | undefined; quartosEx: number; apertado: boolean; apertadoLa: boolean;
  culpa: 'eu' | 'ex' | undefined; quemTerminou: 'eu' | 'ex' | undefined;
  outroEx?: Pessoa;
  /** Quem é o outro lado na boca da criança ("o pai", "a mãe", "a Júlia"). */
  La: string; daLa: string; naLa: string; euSou: string;
  tel: boolean; cel: boolean; carro: boolean; deve: boolean;
}
/** O filho de quem você namora, morando na sua casa. */
export interface E71 { v: Vida; par: Pessoa; P: string; e: Pessoa; E: string; i: number; laco: number; noites: number; outro: 'vivo' | 'morto'; seu?: Pessoa; r: Retrato71; anos: number; ano: number; cel: boolean; parMorreu: boolean }

export interface Ef71 {
  /** O que muda em quem é a criança da história, em todas, entre você e o outro lado, e o laço da criança com você. */
  f?: number; todos?: number; tom?: number; laco?: number; par?: number; seu?: number;
  custo?: number; feliz?: number; estresse?: number;
  x?: 'mais_la' | 'menos_la' | 'juntar' | 'mora_la' | 'mora_ca' | 'bicho_vai' | 'quita' | 'folha' | 'quarto' | 'vai_embora';
}
export interface Opcao71<C> { id: string; rotulo: string | ((c: C) => string); e: Ef71; depois: (c: C) => string; quando?: (c: C) => boolean }
export interface Situacao71<C> { id: string; quando: (c: C) => boolean; peso?: number; regra?: { espera?: number; unica?: boolean }; titulo: (c: C) => string; texto: (c: C) => string; opcoes: Opcao71<C>[] }
export type OpCasas71 =
  | { o: 'casas71'; acao: 'propor'; ex: string; semana: Semana71; visita?: Record<string, Visita71> }
  | { o: 'casas71'; acao: 'responder'; ex: string; como: 'fechar' | 'insistir' | 'juiz' | 'largar' }
  | { o: 'casas71'; acao: 'processo'; ex: string; como: 'aceitar' | 'advogado' | 'sozinho' }
  | { o: 'casas71'; acao: 'dinheiro'; ex: string; valor: Dinheiro71 }
  | { o: 'casas71'; acao: 'data'; ex: string; qual: QualData71; valor: Data71 }
  | { o: 'casas71'; acao: 'conversar'; ex: string; assunto: string; onde: string }
  | { o: 'casas71'; acao: 'dizer'; ex: string; como: 'o' | 'p' | 'c' | 'v' }
  | { o: 'casas71'; acao: 'caso'; id: string; f: string; opcao: string };
