/**
 * VIDA 42 · ESPORTES E ARTES A FUNDO — os tipos do estado salvo (puros: o `tipos.ts` do motor os importa).
 *
 *   TEMPORADA   o calendário do ano em fases e os cinco eventos marcantes (o jogo, a prova, a luta, a partida, o show,
 *               a sessão, a feira), cada um com uma escolha e um resultado; o resto do ano é simulado
 *   PROJETO     a obra em etapas (o álbum, a peça, o espetáculo, o livro, o papel), cada etapa com uma escolha
 *   GRUPO       o vestiário, a equipe do atleta, a line, a banda, a companhia, o elenco — gente com nome
 *   ESCADA      os degraus da carreira e o rival de geração, com nome e memória
 *   MESA        os assuntos da carreira, num canal próprio (fora da fila geral do ano), alguns de vários anos
 */

export type Familia42 = 'coletivo' | 'circuito' | 'luta' | 'esports';

/** O resultado de um evento marcante jogado (ou simulado, quando o ano passou sem a escolha). */
export interface Feito42 {
  escolha: string;
  /** A sua atuação, 0..10. */
  nota: number;
  /** O que se esperava de você neste jogo (o ofício contra o degrau): a temporada soma só a diferença. */
  esperado?: number;
  /** A diferença crua entre a atuação e o esperado (antes do teto de 10): é ela que soma na temporada. */
  desvio?: number;
  resultado: 'v' | 'e' | 'd';
  /** O placar, a colocação, o tempo, o método. */
  placar: string;
  texto: string;
  lesao?: boolean;
  /** VIDA 50: a colocação (circuito) — a temporada a usa como foi. */
  col?: number;
  /** VIDA 50: no mata-mata empatado, os pênaltis (ou o ponto de ouro) decidiram. */
  penaltis?: 'v' | 'd';
  expulso?: boolean;
  medalha?: 1 | 2 | 3;
  /** VIDA 73: o resultado já está no palmarés (ou espera a convocação do ano, quando ninguém jogou). */
  podio73?: 'registrado' | 'espera';
  simulado?: boolean;
}

/** Um evento marcante da temporada esportiva. */
export interface Jogo42 {
  id: string;
  ano: number;
  mes: number;
  tipo: string;
  titulo: string;
  adversario: string;
  /** 1 jogo grande · 2 decisão · 3 o jogo do ano. */
  peso: 1 | 2 | 3;
  /** O adversário é o rival de geração (circuito, luta). */
  rival?: boolean;
  /** Coletivo: em casa (a sua torcida) ou fora. */
  casa?: boolean;
  /** VIDA 50: o jogo é uma fase de copa de verdade (a campanha respeita o resultado): a competição e a chave da fase. */
  copa?: { id: string; k: string; caminho?: string[] };
  /** VIDA 50: o jogo vale pontos na liga — o peso dele na tabela (em degraus de força; o jogo que decide pesa mais). */
  liga?: number;
  /** VIDA 50: o que está em jogo, dito antes ("vencer: semifinal; perder: eliminado"). */
  emJogo?: string;
  /** VIDA 50: o jogo que decide o ano na liga — pelo quê (título, acesso, contra a queda...). */
  meta50?: 'titulo' | 'continental' | 'acesso' | 'rebaixamento' | 'meio';
  /** VIDA 66: por qual clube (ou equipe) foi jogado, quando não é o de agora: na transferência, o que já foi fica com o antigo. */
  clube?: string;
  feito?: Feito42;
}

/** Alguém do grupo: um colega de vestiário, o técnico, o fisioterapeuta, o parceiro de treino, um membro da banda. */
export interface Pessoa42 {
  id: string;
  nome: string;
  papel: string;
  /** 0..100: como a pessoa está com você. */
  relacao: number;
  /** Um traço que muda as falas e as reações (o ego, a liderança, a ambição). */
  traco?: string;
  desde: number;
  saiu?: number;
}

/** O rival de geração: o concorrente de posição, o adversário do circuito, o artista da mesma geração. */
export interface Rival42 {
  nome: string;
  /** A força dele no ofício, 0..100. */
  forca: number;
  desde: number;
  vencidas: number;
  perdidas: number;
  ultimo?: { ano: number; texto: string };
}

/** A relação com uma torcida (a do clube onde joga ou jogou; no individual, o público do país; no e-sports, a comunidade). */
export interface TorcidaDoAtleta42 {
  /** 0..100. */
  relacao: number;
  /** O apelido que a arquibancada deu (só ídolo). */
  apelido?: string;
  /** A música com o seu nome. */
  musica?: boolean;
  /** Os jogos em que gritaram o seu nome, e em que vaiaram. */
  gritos: number;
  vaias: number;
  ultimo?: { ano: number; texto: string };
  /** VIDA 53: o ano em que você chegou a essa torcida (a última vez) e o ano em que voltou a ela. */
  chegou?: number;
  voltou?: number;
}

/** Uma linha do livro da temporada (o que se viveu e o que se simulou). */
export interface Livro42 { ano: number; linhas: { titulo: string; resultado: string; nota?: number }[]; resumo: string; soma?: number }

export interface Esp42 {
  familia: Familia42;
  /** Onde se joga agora (o clube, a equipe): mudou, muda o vestiário. */
  clube?: string;
  /** O ano do calendário corrente (gerado na primeira leitura do ano). */
  ano: number;
  jogos: Jogo42[];
  /** VIDA 66: de que clube (ou equipe) é o calendário acima. Diferente do de agora: os jogos que faltam são refeitos. */
  calendarioDe?: string;
  /** Circuito: o evento-alvo da temporada (o pico da preparação). */
  pico?: string;
  /** Luta: o corte de peso da temporada. */
  corte?: 'forte' | 'moderado' | 'subir';
  grupo: Pessoa42[];
  /** A confiança do técnico (ou da equipe) em você, 0..100. */
  confianca: number;
  /** O seu lugar no vestiário, 0..100. */
  moral: number;
  /** A relação com a torcida de agora (ou com o público do esporte), 0..100 — espelho de `torcidas[clube]`. */
  torcida: number;
  /** A memória de cada torcida por onde passou (a volta ao ex-clube lê daqui). */
  torcidas?: Record<string, TorcidaDoAtleta42>;
  /** O ódio das torcidas rivais (as provocações nos clássicos), 0..100. */
  odios?: Record<string, number>;
  rival?: Rival42;
  /** Luta: o cartel e o cinturão. */
  cartel?: { v: number; d: number; e: number; nocautes: number; finalizacoes: number; cinturao?: string; promotora: string; ranking: number };
  /** Circuito: o ranking (1 o melhor). */
  ranking?: number;
  /** As ações de grupo já feitas no ano (uma de cada por ano). */
  feitas: Record<string, number>;
  livro: Livro42[];
  /** VIDA 50: o que o ano decidiu sem você (a copa em que o time caiu antes do jogo decisivo). */
  notas50?: { ano: number; texto: string }[];
  /** VIDA 50: de que clube são as copas de cada ano (as fases jogadas) e se a vaga continental era dele. */
  copas50?: Record<number, { clube: string; continental?: boolean }>;
  /** Quando a carreira acabou e a despedida foi escrita (as torcidas lembram). */
  despedida?: number;
}

export type TipoProjeto42 = 'album' | 'peca' | 'espetaculo' | 'livro' | 'papel';

export interface EtapaFeita42 { etapa: string; escolha: string; critica: number; publico: number; custo: number; texto: string; t: number }

export interface Projeto42 {
  id: string;
  tipo: TipoProjeto42;
  titulo: string;
  linguagem: string;
  inicio: number;
  etapas: EtapaFeita42[];
  /** O papel: a produção do audiovisual a que pertence. */
  producao?: string;
  fim?: number;
  /** Como saiu: a crítica e o público (0..3). */
  recepcao?: number;
  comercial?: number;
  abandonado?: boolean;
}

/** Uma data marcante do ano artístico: o show, a sessão, o festival, a feira, o capítulo. */
export interface Data42 {
  id: string;
  ano: number;
  mes: number;
  tipo: string;
  titulo: string;
  lugar: string;
  peso: 1 | 2 | 3;
  feito?: { escolha: string; nota: number; lotacao: number; renda: number; texto: string; marcante?: boolean; simulado?: boolean };
}

export type TipoContrato42 = 'independente' | 'selo' | 'gravadora' | 'editora_pequena' | 'editora_grande' | 'companhia' | 'emissora';

export interface ContratoArte42 {
  tipo: TipoContrato42;
  nome: string;
  desde: number;
  ate: number;
  /** A sua parte do que a obra rende (0..1). */
  royalties: number;
  /** Quanto a casa manda no trabalho (0 nada · 1 tudo). */
  controle: number;
  adiantamento: number;
  /** VIDA 71: o contrato fixo de elenco paga por ano. */
  fixo?: number;
}

export interface Art42 {
  linguagem: string;
  ano: number;
  datas: Data42[];
  projeto?: Projeto42;
  projetos: Projeto42[];
  grupo: Pessoa42[];
  contrato?: ContratoArte42;
  rival?: Rival42;
  /** Os fãs (a relação com o público que segue você), 0..100; o fã-clube nasce com eles. */
  fas: number;
  faClube?: string;
  /** O que a preparação, a filmagem e a divulgação somaram em cada produção do audiovisual (lido ao concluir). */
  av?: Record<string, { critica: number; publico: number }>;
  feitas: Record<string, number>;
  livro: Livro42[];
}

export interface Opcao42 { id: string; rotulo: string; efeito: string }

/** Um assunto da mesa da carreira. */
export interface Assunto42 {
  id: string;
  modelo: string;
  area: 'esporte' | 'arte';
  ano: number;
  titulo: string;
  texto: string;
  opcoes: Opcao42[];
  /** A fase da história de vários anos (0 = o começo). */
  fase?: number;
  /** O que o assunto guardou ao nascer (nomes, valores): a mesma resposta dá o mesmo efeito. */
  dados?: Record<string, string | number>;
}

export interface Carreira42 {
  esp?: Esp42;
  art?: Art42;
  mesa: Assunto42[];
  /** As histórias de vários anos: o modelo → a fase e o ano em que volta. */
  arcos: Record<string, { fase: number; volta: number; dados?: Record<string, string | number> }>;
  /** Quando cada modelo apareceu pela última vez (não repetir o mesmo assunto todo ano). */
  vistos: Record<string, number>;
  /** O que a mesa deixou para a próxima temporada ou o próximo trabalho. */
  bonus?: { nota?: number; critica?: number; publico?: number; ano: number };
  marcas: { ano: number; texto: string }[];
}
