/**
 * VIDA 43 · TÉCNICO, POLÍTICA E DONOS A FUNDO — os tipos do estado salvo (puros: o `tipos.ts` do motor os importa).
 *
 *   TEMPORADA   o técnico: cinco jogos marcantes, cada um com o plano de jogo e a decisão do intervalo (as trocas que a
 *               regra da época permite); a campanha: cinco datas (a convenção, os debates, o horário eleitoral, o ataque
 *               do adversário), com a pesquisa andando; a empresa: cinco marcos do ano, cada um com uma decisão
 *   GRUPO       o elenco com nome (o capitão, o craque, o garoto da base), a equipe da campanha, a gente da empresa
 *   ESCADA      da divisão de acesso à seleção; do vereador ao Planalto (a do VIDA 41); do MEI à S.A.
 *   MESA        os assuntos de cada área, num canal próprio — a diretoria e a imprensa; o partido e o marqueteiro; o
 *               banco, o sócio e a Justiça do Trabalho
 */
import type { Est74 } from '../v74/empresa/estado74';
import type { Opcao42, Pessoa42 } from '../v42/tipos42';

export type Resultado43 = 'v' | 'e' | 'd';

/* ------------------------------------------------------------------ o técnico */

export interface FeitoTec43 {
  plano: string;
  troca: string;
  /** O placar do intervalo e o final (nós–eles). */
  intervalo: [number, number];
  placar: [number, number];
  resultado: Resultado43;
  /** O que se esperava do saldo, pela força dos dois times (o plano e a troca mexem na diferença). */
  esperado: number;
  /** A diferença crua entre o saldo e o esperado: é ela que soma na temporada. */
  desvio: number;
  texto: string;
  /** Quem decidiu (o nome do elenco). */
  heroi?: string;
  simulado?: boolean;
}

export interface JogoTec43 {
  id: string;
  ano: number;
  mes: number;
  tipo: 'estreia' | 'classico' | 'copa' | 'pressao' | 'decisivo' | 'viagem' | 'desfalque' | 'tabu';
  titulo: string;
  adversario: string;
  peso: 1 | 2 | 3;
  casa: boolean;
  /** A diferença de força (nós − eles) no dia do calendário: o que a tela chama de favorito ou azarão. */
  dif: number;
  /** O primeiro tempo jogado (o plano escolhido): falta o intervalo. */
  meio?: { plano: string; placar: [number, number]; texto: string };
  feito?: FeitoTec43;
}

/** Um jogador do elenco (ou alguém da comissão): o `Pessoa42` com a posição e a bola. */
export interface Atleta43 extends Pessoa42 {
  posicao?: 'goleiro' | 'defesa' | 'meio' | 'ataque';
  /** A bola, 0..100 (a régua da divisão é 60). */
  forca?: number;
  idade?: number;
  /** Fora do time (barrado) neste ano. */
  barrado?: number;
}

export interface TorcidaDoTecnico43 { relacao: number; gritos: number; vaias: number; ultimo?: { ano: number; texto: string } }

export interface Livro43 { ano: number; linhas: { titulo: string; resultado: string; nota?: number }[]; resumo: string; soma?: number }

export interface Tec43 {
  clube: string;
  ano: number;
  jogos: JogoTec43[];
  elenco: Atleta43[];
  /** A comissão e a diretoria (o auxiliar, o preparador, o presidente). */
  staff: Atleta43[];
  capitao?: string;
  /** VIDA 55: o desenho do time e quem foi escalado à mão (entra no lugar do mais fraco do setor). */
  desenho?: string;
  escalados?: string[];
  /** A torcida do clube de agora com você, 0..100 (o espelho de `torcidas[clube]`). */
  torcida: number;
  torcidas: Record<string, TorcidaDoTecnico43>;
  /** O que o jogo "poupar" deixou para o próximo (titulares descansados). */
  folego?: { ano: number; valor: number };
  feitas: Record<string, number>;
  livro: Livro43[];
}

/* ------------------------------------------------------------------ a campanha */

export interface DataCampanha43 {
  id: string;
  mes: number;
  tipo: 'convencao' | 'debate' | 'horario' | 'rua' | 'ataque' | 'ultimo_debate' | 'comicio';
  titulo: string;
  peso: 1 | 2 | 3;
  feito?: { escolha: string; nota: number; texto: string; pesquisa: number; simulado?: boolean };
}

export interface Pol43 {
  /** A eleição (o `tEleicao` da campanha): mudou, é outra campanha. */
  tEleicao: number;
  cargo: string;
  ano: number;
  adversario: string;
  /** O partido do adversário principal. */
  partidoAdv?: string;
  datas: DataCampanha43[];
  equipe: Pessoa42[];
  /** A intenção de voto (as pesquisas, uma por data jogada; a primeira é a do registro). */
  pesquisas: { mes: number; valor: number; rotulo: string }[];
  /** O que as datas somaram na nota da campanha (o `campanha.nota` do motor). */
  somado: number;
  feitas: Record<string, number>;
  livro: Livro43[];
}

/* ------------------------------------------------------------------ a empresa */

export interface Marco43 {
  id: string;
  mes: number;
  tipo: string;
  titulo: string;
  peso: 1 | 2 | 3;
  feito?: { escolha: string; texto: string; efeito: string; simulado?: boolean };
}

export interface Emp43 {
  /** `neg:<tInicio>` (o negócio de dono) ou `emp:<id>` (uma empresa do patrimônio). */
  chave: string;
  nome: string;
  ano: number;
  marcos: Marco43[];
  gente: Pessoa42[];
  feitas: Record<string, number>;
  livro: Livro43[];
  /** VIDA 74: o ecossistema próprio daquele tipo de empresa. */
  eco74?: Est74;
}

/* ------------------------------------------------------------------ a mesa */

export type Area43 = 'tecnico' | 'politica' | 'dono';

export interface Assunto43 {
  id: string;
  modelo: string;
  area: Area43;
  ano: number;
  titulo: string;
  texto: string;
  opcoes: Opcao42[];
  fase?: number;
  dados?: Record<string, string | number>;
}

export interface Carreira43 {
  tec?: Tec43;
  pol?: Pol43;
  emp: Record<string, Emp43>;
  mesa: Assunto43[];
  arcos: Record<string, { fase: number; volta: number; dados?: Record<string, string | number> }>;
  vistos: Record<string, number>;
  marcas: { ano: number; texto: string }[];
}
