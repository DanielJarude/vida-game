/** VIDA 71 · o desastre de perto: o que se guarda. */
import type { Pessoa } from '../../tipos';
import type { Perigo } from '../../dados14/mundo/catalogo';

/** O jogo que a casa pede: a enchente de quem mora no oitavo andar é outra. */
export type Forma71 = 'agua' | 'ilhado' | 'tremor' | 'vento' | 'fogo' | 'fumaca' | 'calor' | 'seca';
export type Fase71 = 'hora' | 'dias' | 'fora' | 'volta';
export type Saida71 = 'pe' | 'carro' | 'carona' | 'cima' | 'telhado' | 'ficou' | 'resgate';
export type Preparo71 = 'kit' | 'ralo' | 'estante' | 'janela' | 'aceiro' | 'cisterna' | 'sombra';

export interface Travessia71 {
  t: number; perigo: Perigo; forma: Forma71;
  /** A casa em que aconteceu (mudou de casa no meio, a travessia termina). */
  casa: string;
  /** O desastre de verdade (o id em `dados/desastresReais71`). */
  real?: string;
  /** A versão curta: uma decisão e a conta (houve outra completa há menos de vinte anos). */
  curta?: true;
  /** Você olha a travessia com olhos de criança: quem decide a saída é o adulto. */
  crianca?: true;
  fase: Fase71;
  /** Minutos (ou horas, na véspera do vento) já gastos. */
  rel: number;
  /** O dia (ou o mês, na seca) de agora, do 0 em diante. */
  turno: number; feitosNoTurno: number;
  feito: string[];
  /** O que foi com você, e o que ficou no alto. */
  levou: string[]; alto: string[];
  /** Quem você pôs em segurança, entre os que precisam de alguém (pessoas e bichos). */
  prontos: string[];
  med: Record<string, number>;
  /** A cena que espera resposta e as que já passaram. */
  cena?: string; cenas: string[];
  saida?: Saida71; onde?: string;
  /** 0–100: o que a casa sofreu. */
  dano: number;
  /** A altura da água dentro de casa, em centímetros, no fim. */
  cota?: number;
  /** O vizinho desta história: só entra na sua vida se vocês se aproximarem. */
  viz?: Pessoa; vizTipo?: number; vizAjuda?: number;
  /** As coisas perdidas (nomes) e a conta da volta já decidida. */
  perdidas?: string[]; feitoNaVolta: string[];
  diario: string[];
}
export interface DesastrePassado71 {
  t: number; perigo: Perigo; forma: Forma71; municipioId: string; curta?: true; real?: string;
  cota?: number; marca?: string; fim: string; viz?: string; medo?: string; eco?: number;
}
export interface Desastre71 {
  desde: number;
  atual?: Travessia71;
  passados: DesastrePassado71[];
  /** O seguro da casa em que você mora: o imóvel (ou o aluguel) e desde quando. */
  seguro?: { casa: string; t: number };
  /** O que se preparou, nesta casa. */
  preparo?: { casa: string; itens: Partial<Record<Preparo71, number>> };
}
