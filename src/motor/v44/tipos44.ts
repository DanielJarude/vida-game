/**
 * VIDA 44 · os tipos da vida pessoal (modelos do manual, seção 9: Criação, Laço e Travessia).
 *
 * CRIAÇÃO — cuidar de alguém que cresce: as idades (cada uma com as suas questões), o jeito próprio da criança (aparece
 * aos poucos, e as escolhas influenciam sem definir), os marcos com escolha, o resultado que só aparece depois (quem o
 * filho virou aos 18) e o soltar (a partir dos 15, parte das decisões é dele: a sua escolha é como reagir).
 */

export type Fase44 = 'bebe' | 'pequena' | 'escola' | 'adolescencia';
/** O jeito de responder: não há certo, há o que combina com o jeito daquela criança. */
export type Estilo44 = 'firme' | 'acolher' | 'conversar' | 'deixar' | 'ausente';

/** Para onde a criação está levando (−100..100). Não é nota: é a leitura do rumo, contada em palavras na tela. */
export interface Rumo44 {
  /** Confia em você: conta as coisas, pede ajuda. */
  confianca: number;
  /** Faz as coisas sozinho, decide por si. */
  autonomia: number;
  /** Cumpre o combinado, tem rotina e limite. */
  limite: number;
  /** Gosta de quem é, acredita que dá conta. */
  autoestima: number;
}

export interface FeitoMarco44 { escolha: string; estilo: Estilo44; texto: string; simulado?: boolean; /** VIDA 55: para onde a escolha puxou, em palavras. */ efeito?: string }

export interface Marco44 {
  id: string;
  tipo: string;
  /** A idade da criança no ano do marco. */
  idade: number;
  mes: number;
  titulo: string;
  /** Do soltar: a decisão é da criança (a sua escolha é a reação). */
  dele?: boolean;
  feito?: FeitoMarco44;
  /** VIDA 55: a cena como foi vista antes da escolha (depois dela, o medo pode já ter passado). */
  intro55?: string;
}

export interface Livro44 { ano: number; idade: number; linhas: { titulo: string; resultado: string }[]; resumo: string }

export interface Cria44 {
  pessoaId: string;
  /** O ano dos marcos de agora (refaz quando o ano vira). */
  ano: number;
  marcos: Marco44[];
  /** Os traços que já apareceram (ids de `JEITOS44`), na ordem em que apareceram, com a idade. */
  jeito: { id: string; idade: number }[];
  rumo: Rumo44;
  /** Quantas vezes cada jeito de responder foi usado (o "jeito da casa"). */
  estilos: Partial<Record<Estilo44, number>>;
  /** Os tipos de marco já vividos, com o ano (não repetir cedo demais). */
  vistos: Record<string, number>;
  livro: Livro44[];
  /** VIDA 55: a escolha que mais pesou até aqui (o "quem virou" conta qual foi). */
  pesou55?: { titulo: string; idade: number; rotulo: string; soma: number };
  /** Aos 18: quem virou (o resultado que aparece depois). */
  quem?: { ano: number; tracos: string[]; texto: string; estilo: Estilo44 };
  /** VIDA 54: o que não é temperamento — o gosto (o brinquedo), o medo (e quando passou), o talento (e quanto foi cultivado). */
  x54?: { gosto?: string; medo?: string; medoFim?: number; talento?: string; cultivo?: number; futuro?: string };
}

/* ------------------------------------------------------------------ o laço (modelo 7) */

/**
 * LAÇO — uma relação que vive no tempo: as fases (não degraus: vai e volta), o que a outra pessoa quer (a vontade dela,
 * que às vezes bate com a sua), as datas que pesam (lembrar ou esquecer), a memória compartilhada (o álbum e as brigas
 * que não se resolveram). Sem nota.
 */
export type TipoLaco44 = 'par' | 'mae' | 'pai' | 'irmao' | 'amigo' | 'filho';

export interface Vontade44 {
  id: string;
  tipo: string;
  ano: number;
  titulo: string;
  /** Quantos fins de ano ela passou sem resposta (a segunda vez, o silêncio responde). */
  adiada?: number;
  feito?: { resposta: string; texto: string; sim: boolean; simulado?: boolean };
}

export interface Data44 {
  id: string;
  tipo: 'aniversario' | 'namoro' | 'bodas' | 'maes' | 'pais';
  mes: number;
  titulo: string;
  /** As bodas redondas (5, 10, 25, 50 anos) pesam mais. */
  grande?: boolean;
  feito?: { gesto: string; texto: string; simulado?: boolean };
}

export interface Laco44 {
  pessoaId: string;
  tipo: TipoLaco44;
  ano: number;
  /** As fases vividas, na ordem (a mesma fase pode voltar). */
  fases: { fase: string; ano: number }[];
  vontade?: Vontade44;
  /** As vontades já respondidas (as últimas). */
  vontades: Vontade44[];
  datas: Data44[];
  /** O que entrou no álbum por aqui (a data lembrada, a vontade atendida, a recusada que ficou). */
  album: { ano: number; texto: string; ferida?: boolean }[];
  vistos: Record<string, number>;
  /** VIDA 53: o que você começou com essa pessoa (a ação → o último ano). */
  acoes53?: Record<string, number>;
  /** VIDA 53: o assunto do ano (o ciúme, a dívida, a sogra) e os que ficaram para depois (voltam). */
  assunto53?: { id: string; ano: number; voltou?: boolean };
  abertos53?: { id: string; ano: number }[];
}

/* ------------------------------------------------------------------ a travessia (modelo 9) */

/**
 * TRAVESSIA — uma fase com começo e fim: a entrada (o ritual de começo), o meio (os anos, cada um com o seu momento
 * marcante e uma escolha), a saída (a formatura, a despedida, a aceitação) e o que se leva (quem você virou, os amigos
 * daquela fase, as memórias) — o resultado, no lugar de um número.
 */
export type TipoTravessia44 = 'faculdade' | 'velhice' | 'crise';

export interface MomentoTrav44 {
  id: string;
  tipo: string;
  /** O ano da fase (1 = o primeiro). */
  n: number;
  mes: number;
  titulo: string;
  /** A entrada ou a saída (o ritual). */
  ritual?: 'entrada' | 'saida';
  feito?: { escolha: string; texto: string; simulado?: boolean };
}

/** Alguém do grupo daquela fase (a turma, a república; os amigos da velhice). Não é um vínculo: é a gente daquela travessia. */
export interface Membro44 { id: string; nome: string; genero: 'masculino' | 'feminino'; papel: string; relacao: number; saiu?: number }

export interface Travessia44 {
  id: string;
  tipo: TipoTravessia44;
  /** O ano civil em que a fase começou. */
  ano0: number;
  /** O ano dos momentos de agora. */
  ano: number;
  momentos: MomentoTrav44[];
  /** Para onde a travessia está levando (eixos do tipo, −100..100). Lido em palavras. */
  eixos: Record<string, number>;
  grupo: Membro44[];
  vistos: Record<string, number>;
  livro: { ano: number; n: number; linhas: { titulo: string; resultado: string }[] }[];
  /** A saída (quando a fase terminou): como e quando. */
  saida?: { ano: number; como: string; texto: string };
  /** O que se leva. */
  leva?: { quem: string[]; amigos: string[]; memorias: string[]; texto: string };
  /** Informação do tipo (o curso, a instituição; o que fazia antes da aposentadoria). */
  sobre?: Record<string, string | number>;
}

/* ------------------------------------------------------------------ o ofício comum (VIDA 48: Mesa + Escada + Grupo) */

/** Um caso do ofício: chega no ano, com escolha (a Mesa). */
export interface Caso48 { id: string; tipo: string; mes: number; titulo: string; feito?: { escolha: string; texto: string; simulado?: boolean } }

export interface Oficio48 {
  /** O emprego a que a mesa pertence (muda de emprego, muda a mesa). */
  chave: string;
  familia: string;
  /** A ocupação no começo do ano (para perceber a promoção). */
  ocupacaoId: string;
  ano: number;
  casos: Caso48[];
  /** Os colegas com nome (o Grupo): a chefia, o parceiro, o que disputa a vaga, o novato. */
  colegas: Membro44[];
  /** Quem disputa o próximo degrau com você (a Escada): ele lembra. */
  rival?: { nome: string; genero: 'masculino' | 'feminino'; desde: number; passou?: number };
  vistos: Record<string, number>;
  livro: { ano: number; resumo: string; linhas: { titulo: string; resultado: string }[] }[];
  /** VIDA 56: as marcas que as respostas deixaram neste emprego (até que ano valem) e o ano em que cada uma foi deixada. */
  marcas?: Record<string, number>;
  marcasDesde?: Record<string, number>;
}

export interface VidaPessoal44 {
  cria: Record<string, Cria44>;
  laco?: Record<string, Laco44>;
  trav?: Record<string, Travessia44>;
  ofi?: Oficio48;
}
