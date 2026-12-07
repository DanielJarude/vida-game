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

export interface FeitoMarco44 { escolha: string; estilo: Estilo44; texto: string; simulado?: boolean }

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
  /** Aos 18: quem virou (o resultado que aparece depois). */
  quem?: { ano: number; tracos: string[]; texto: string; estilo: Estilo44 };
}

export interface VidaPessoal44 {
  cria: Record<string, Cria44>;
}
