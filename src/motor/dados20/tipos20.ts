/** VIDA 20 — os tipos dos estados novos (só tipos: o pacote `dados20` não importa nada em tempo de execução). */

export type Categoria20 = 'kart' | 'entrada' | 'f4' | 'regional' | 'f3' | 'f2' | 'f1';

export interface Temporada20 {
  ano: number; categoria: Categoria20; equipe: string;
  corridas: number; vitorias: number; podios: number; poles: number; pontos: number; posicao: number;
  abandonos: number; acidentes: number; melhor?: number; titulo?: boolean;
  /** Pontos de Superlicença ganhos neste campeonato. */
  sl?: number;
  companheiroPos?: number; rivalPos?: number;
  /** Quem foi campeão (quando não foi você). */
  campeao?: string;
}

export interface Proposta20 { categoria: Categoria20; equipe: string; forca: number; validaAte: number; salario?: number }

export interface Auto20 {
  fase: Categoria20 | 'encerrada';
  inicio: number; desde: number; fim?: number;
  equipe: string;
  /** O talento de nascença (estável): o teto da pilotagem. */
  talento: number;
  atributos: {
    pilotagem: number; consistencia: number; adaptacao: number; fisico: number; experiencia: number; pressao: number;
    /**
     * VIDA 28: o que a corrida pede além do "andar rápido" — a volta de classificação (a largada), a ultrapassagem, a
     * gestão de pneus e de combustível (o ritmo que cresce quando os outros caem), a leitura de corrida (a parada certa, a
     * chuva). Ausentes nos saves antigos: `normalizarVida20Auto` deriva dos de antes.
     */
    classificacao?: number; ultrapassagem?: number; pneus?: number; combustivel?: number; leitura?: number;
  };
  /** VIDA 28: o arquétipo emergente do piloto (`sistemas/arquetipos`). */
  perfil28?: import('../sistemas/arquetipos').PerfilGuardado;
  temporadas: Temporada20[];
  vitorias: number; podios: number; titulos: number; largadas: number;
  companheiro?: string; rival?: string;
  /** A academia de pilotos (o programa de jovens de uma equipe de F1) que paga boa parte das temporadas. */
  academia?: string;
  patrocinio?: { nome: string; valor: number; ate: number };
  proposta?: Proposta20;
  /** F1: o contrato (até o fim da temporada `contratoAte`) e o salário anual. */
  contratoAte?: number; salario?: number;
  lesaoAte?: number; acidentesGraves?: number;
  semOrcamento?: number; familiaInvestiu?: number;
  motivoFim?: 'escolha' | 'orcamento' | 'sem_vaga' | 'resultados' | 'idade';
  /** VIDA 29: a categoria em que o rival corre agora (ausente: a mesma sua). O rival que sobe sai do seu grid e volta quando você o alcança. */
  rivalCat29?: Categoria20;
  /** VIDA 29: o mercado de pilotos do último fim de temporada (o companheiro que sai e o que chega, o rival, as trocas do grid). */
  mercado29?: { ano: number; movimentos: string[] };
}

/* ------------------------------------------------------------------ clubes */
export type Setor20 = 'GOL' | 'DEF' | 'MEI' | 'ATA';
export interface Jogador20 {
  id: string; nome: string; tNasc: number; pos: Setor20;
  /** A força hoje (0..100) e até onde pode chegar. */
  forca: number; potencial: number;
  /** Salário anual e o fim do contrato (ano). */
  salario: number; contratoAte: number;
  /** Veio da base do próprio clube. */
  daBase?: boolean;
}
export interface TemporadaDoClube20 {
  ano: number; divisao: number; posicao?: number; receita: number; despesa: number; caixa: number; forca: number;
  titulo?: boolean; acesso?: boolean; queda?: boolean;
  /** VIDA 32: o estadual do ano (Brasil) — até onde o clube foi. */
  estadual?: import('../tipos').FaseDeCopa;
  /** VIDA 49: as copas do ano do clube do dono (a nacional, a continental, o Mundial) — até onde foi, e a final. */
  copas49?: { id: string; fase: import('../tipos').FaseDeCopa; final?: string; premio: number }[];
  /** VIDA 41 · o demonstrativo da temporada, linha a linha (o que entrou e o que saiu). */
  contas41?: { receitas: { rotulo: string; valor: number }[]; despesas: { rotulo: string; valor: number }[] };
}
export interface Clube20 {
  nome: string; pais: string; cidade: string; desde: number;
  /** O que foi pago (o valor da compra, sem as dívidas que vieram junto). */
  preco: number;
  caixa: number; divida: number;
  torcida: number; reputacao: number;
  /** VIDA 40: a diretoria (os diretores, o pedido do dono, o relatório do ano) — `v40/diretoria40`. Ausente: nenhuma contratada. */
  diretoria40?: import('../v40/diretoria40').Diretoria40;
  /** Estádio, centro de treinamento e categorias de base (1 modesto … 5 de ponta). */
  estadio: number; ct: number; base: number;
  /** Quanto se investe por ano na base (fração da receita: 0 pouco, 1 normal, 2 forte). */
  investimentoBase: 0 | 1 | 2;
  objetivo?: 'titulo' | 'acesso' | 'meio' | 'permanencia';
  elenco: Jogador20[]; juniores: Jogador20[];
  historico: TemporadaDoClube20[];
  /** A força do elenco no começo de cada temporada (a liga lê daqui: a temporada já jogada não muda). */
  forcaPorAno: Record<number, number>;
  seq: number;
  /** Do mercado de um ano, quem já foi comprado (não volta a aparecer). */
  comprados: string[];
  vendas: { nome: string; para: string; valor: number; ano: number }[];
  /** A avaliação do clube (o patrimônio lê daqui). */
  valor: number;
  /** A obra em andamento (estádio, CT ou base), que fica pronta no fim do ano. */
  obra?: { qual: 'estadio' | 'ct' | 'base'; ate: number };
  conflito?: string;
  /** VIDA 31 · o comando: o capitão escolhido, o ano em que cada um chegou, o técnico contratado, os emprestados, o preço
   *  dos ingressos e o patrocínio master. Todos opcionais (saves antigos seguem iguais). */
  capitao31?: string;
  chegada31?: Record<string, number>;
  tecnico31?: { nome: string; estilo: 'ofensivo' | 'equilibrado' | 'defensivo'; nivel: number; salario: number; desde: number };
  emprestados31?: { jogador: Jogador20; para: string; ate: number }[];
  ingresso31?: 0 | 1 | 2;
  /** Até a VIDA 32 (o normalizador do save leva para `comercial33`). */
  patrocinio31?: { nome: string; valor: number; ate: number; rep: number };
  /** VIDA 31 · a mesa do presidente: os assuntos abertos, o que já se decidiu, o clima do vestiário (−3..+3, entra na
   *  força) e o humor do técnico (0..100). */
  mesa31?: import('../v20/clubes/mesa31').Situacao31[];
  mesaHist31?: { ano: number; tipo: string; titulo: string; texto: string; opcao?: string; ignorado?: boolean }[];
  moral31?: number;
  humorTecnico31?: number;
  /** VIDA 32 · o clube fundado por você (não comprado): a cidade e quando. */
  fundado32?: { municipioId: string; t: number };
  /** VIDA 33 · o que todo dono tem: a identidade (escudo, cores, apelido, estádio), os patrocínios por cota e a loja. */
  identidade33?: import('../v33/dono/identidade33').Identidade33;
  instalacoes34?: import('../v33/dono/instalacoes34').Instalacoes34;
  comercial33?: import('../v33/dono/patrocinio33').Comercial33;
  loja33?: import('../v33/dono/loja33').Loja33;
  /** VIDA 41 · quem comanda: o dono (comprou, fundou, investidor da SAF) ou o presidente eleito do clube associativo
   *  (o dinheiro do clube não é dele). Ausente: dono, como antes. */
  modo41?: 'dono' | 'presidente';
  /** VIDA 41 · as finanças de verdade: o controle financeiro da época, as parcelas das compras, os aportes, as punições, a
   *  dívida renegociada, o demonstrativo do ano e os emprestados de fora (`v41/clube/financas41`). */
  fin41?: import('../v41/clube/financas41').Fin41;
  /** VIDA 41 · as histórias que atravessam temporadas (a mesa lê e escreve: `v41/clube/mesa41`). */
  arcos41?: Record<string, { fase: number; ano: number; dados?: Record<string, string | number> }>;
}
