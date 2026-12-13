/** VIDA 41 · a política além do voto — os tipos (o partido fundado, o cargo interno, o governo, a Mesa, o STF, o mandato). */
import type { Prioridade } from '../../tipos';

export type FasePartido41 = 'clandestino' | 'formacao' | 'registrado' | 'extinto' | 'fundido';
export interface Partido41 {
  sigla: string;
  nome: string;
  bandeira: Prioridade;
  /** Declarado comunista (o que decide a legalização no Brasil entre 1979 e 1985). */
  comunista?: boolean;
  tFundacao: number;
  fase: FasePartido41;
  /** Formação: as assinaturas de apoio, os estados alcançados e o prazo (ano). */
  assinaturas: number;
  estados: number;
  prazoAte?: number;
  /** Na clandestinidade, os militantes das células; depois, os filiados. */
  filiados: number;
  /** Estados com diretório. */
  diretorios: number;
  bancada: { federal: number; senado: number; estadual: number; vereadores: number; prefeitos: number };
  /** Os votos da última eleição para a Câmara (% dos válidos). */
  votos?: number;
  /** O fundo partidário do ano (desde 1995). */
  fundo?: number;
  /** 0..100: a coesão interna (o racha vem do baixo). */
  unidade: number;
  /** 0..100: o quanto a polícia política sabe (só na clandestinidade). */
  exposicao: number;
  federacao?: { com: string; ate: number };
  /** Quem preside: você (padrão) ou outro, depois de passar a presidência. */
  presidente?: string;
  /** Desde quando cumpre (ou não) a cláusula de barreira. */
  barreira?: { ano: number; passou: boolean; exigido: number };
  fim?: { ano: number; como: string };
}

export interface Projeto41 { id: string; tema: Prioridade; titulo: string; etapa: number; desde: number; urgencia?: boolean; resultado?: 'aprovado' | 'arquivado' | 'vetado' | 'sancionado'; ano?: number }
export interface Cpi41 { tema: string; assinaturas: number; precisa: number; fase: 'coleta' | 'instalada' | 'relatorio' | 'arquivada'; desde: number; achados?: number; voceRelator?: boolean }
export interface Governo41 {
  nivel: 'ministerio' | 'secretaria_estadual' | 'secretaria_municipal';
  pasta: string;
  desde: number;
  entregas: number;
  /** 0..100: a verba da pasta. */
  verba: number;
  /** 0..100: a confiança de quem nomeou. */
  confianca: number;
  /** Uma crise da pasta neste ano, para decidir. */
  crise?: { ano: number; id: string; titulo: string; texto: string; opcoes: { id: string; nome: string; sobre?: string }[] };
  licencaDoMandato?: boolean;
  /** VIDA 53: o secretário executivo (`pastas53`). */
  equipe53?: 'tecnico' | 'partido' | 'aliado';
}
export interface ConviteGoverno41 { ano: number; nivel: Governo41['nivel']; pasta: string; quem: string }
export interface Mesa41 { casa: 'camara' | 'senado' | 'assembleia' | 'camara_municipal'; inicio: number; fim: number; pautados: number; feitos: string[] }
export interface CampanhaMesa41 { ano: number; casa: Mesa41['casa']; votos: number; precisa: number; total: number; feitos: string[]; adversario: string }
export interface Stf41 {
  desde: number;
  aposentaEm: number;
  /** 0..100: o nome no mundo jurídico. */
  prestigio: number;
  votos: { ano: number; caso: string; voto: string; resultado: string }[];
  caso?: { ano: number; id: string; titulo: string; texto: string };
  presidencia?: { inicio: number; fim: number };
  aposentado?: number;
}
export interface IndicacaoStf41 { ano: number; etapa: 'convite' | 'sabatina' | 'votacao'; nota: number; respostas: string[]; vaga: string }

export interface Politica41 {
  partido?: Partido41;
  /** O cargo na direção do partido em que se está (0 militante … 6 presidente nacional). */
  interno?: { nivel: number; sigla: string; desde: number; tentou?: number };
  exilio?: { desde: number; volta?: number };
  ameaca?: { ano: number; grave: boolean };
  presoAte?: number;
  marcas: { ano: number; texto: string; tom: 'bom' | 'ruim' | 'neutro' }[];
  lado?: 'base' | 'oposicao' | 'independente';
  projetos?: Projeto41[];
  cpi?: Cpi41;
  emendas?: { ano: number; destino: string; valor: number }[];
  gabinete?: { chefe: string; qualidade: number; desde: number };
  pesquisas?: { t: number; voce: number; lider: number; cargo: string }[];
  governo?: Governo41;
  convite?: ConviteGoverno41;
  exGoverno?: { nivel: Governo41['nivel']; pasta: string; ate: number }[];
  mesa?: Mesa41;
  exMesa?: { casa: Mesa41['casa']; inicio: number; fim: number }[];
  campanhaMesa?: CampanhaMesa41;
  stf?: Stf41;
  indicacao?: IndicacaoStf41;
  /** VIDA 53: as alas do partido em que se está (`v53/politica/partido53`). */
  dentro53?: import('../../v53/politica/partido53').Dentro53;
}
