/** VIDA 53 · Fase 6 — os tipos da OBRA (o ciclo próprio de cada carreira artística). */

export type Perfil53 = 'danca' | 'escrita' | 'orquestra' | 'produtor' | 'visual' | 'cinema';

/** O projeto em curso: a obra que anda etapa por etapa (cada etapa, uma escolha com custo e risco). */
export interface Projeto53 {
  tipo: string;
  titulo: string;
  etapa: number;
  /** 0–100: o que as escolhas fizeram da obra. */
  qualidade: number;
  /** 0–100: a chance de dar errado no fim (o set que estourou, o manuscrito apressado). */
  risco: number;
  /** O que já se gastou (em salários mínimos). */
  gasto: number;
  /** As recusas (o manuscrito nas editoras; o edital que não saiu). */
  recusas: number;
  inicio: number;
  /** O que cada etapa decidiu (para o texto do fim): o roteiro adaptado, a captação pelo streaming, o elenco famoso. */
  marcas: string[];
  /** VIDA 71 · o cinema: o dinheiro captado que ainda não foi gasto (é do filme, não da sua conta). */
  verba?: number;
  /** O artista produzido (o produtor musical) ou o cliente (as visuais). */
  quem?: string;
}

/** O que ficou feito: o livro, o filme, o disco do artista que você produziu, o espetáculo, o trabalho entregue. */
export interface Feito53 {
  titulo: string;
  tipo: string;
  ano: number;
  resultado: 'sucesso' | 'morno' | 'fracasso';
  texto: string;
  /** A renda que segue chegando (royalties, direitos), em salários mínimos por ano, até `ate`. */
  renda?: number;
  ate?: number;
  premio?: string;
}

export interface Obra53 {
  oc: string;
  perfil: Perfil53;
  desde: number;
  ano: number;
  /** O degrau da escada própria (`ESCADA53`). */
  degrau: number;
  projeto?: Projeto53;
  feitos: Feito53[];
  /** As ações especiais do ano (o concurso, a mudança de vínculo): uma vez por ano cada. */
  feitasNoAno: Record<string, number>;
  /** Quantas etapas andaram no ano (no máximo três). */
  etapasNoAno: number;
  livro: { ano: number; texto: string }[];
  /** A dança: na companhia (salário fixo, o repertório deles) ou independente (os seus projetos, sem rede). */
  vinculo?: 'companhia' | 'independente';
  /** A dança: as lesões (a última e quantas). */
  lesoes?: number;
  lesao?: { ano: number; grave: boolean };
  /** A dança: o corpo pediu para parar (escolha pendente). */
  fimDoCorpo?: number;
  /** As visuais: o estúdio (ou ateliê) próprio. */
  estudio?: number;
  /** O cinema: o caminho que o topo tomou (o autor reconhecido ou o diretor de blockbuster). */
  rumo?: 'autor' | 'blockbuster';
}

/** Quem tem obra (puro: a tela lê daqui sem carregar o motor das extras). */
export const PERFIL_DA_OC53: Record<string, Perfil53> = {
  bailarino: 'danca', escritor: 'escrita', musico_orquestra: 'orquestra', produtor_musical: 'produtor',
  designer: 'visual', diretor_arte: 'visual', ilustrador: 'visual', tatuador: 'visual', fotografo: 'visual', fotografo_estudio: 'visual',
  produtor_audiovisual: 'visual', artesao: 'visual', diretor_cinema: 'cinema'
};

/** VIDA 71: quem vive de escrever ou de dançar tem uma obra só, a do ofício: o livro não se começa em dois lugares. */
export const obraUnica71 = (v: { trabalho: { atual?: { ocupacaoId: string } } }): boolean => {
  const p = v.trabalho.atual && PERFIL_DA_OC53[v.trabalho.atual.ocupacaoId];
  return p === 'escrita' || p === 'danca';
};
