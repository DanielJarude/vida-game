/**
 * VIDA 57 · os ganchos da versão 57 nos sistemas de antes (folha: só tipos). Cada um é preenchido pelo sistema novo ao
 * ser carregado; vazio, o jogo segue como sempre.
 */
import type { DecisoesDeHeranca, Pessoa, Vida, Vinculo } from '../tipos';
import type { Ocupacao } from '../dados/ocupacoes';

export const CORPO57: {
  /** A sequela que fecha esta vaga, com o motivo (`v57/saude/prontuario57`). */
  naVaga?: (v: Vida, oc: Ocupacao) => string | undefined;
  /** A sequela que fecha o esporte de alto rendimento. */
  noEsporte?: (v: Vida) => string | undefined;
  /** Contratar o plano: o que entra em carência; devolve o texto do resultado. */
  aoContratarPlano?: (v: Vida) => string;
  /** A espera da rede pública para esta condição, em meses, e o motivo. */
  fila?: (v: Vida, condicaoId: string) => { meses: number; porque: string };
} = {};

export const CASAL57: {
  /** A outra pessoa ia embora de uma vida em comum: `true` segura o fim (abre a crise, com um ano de aviso). */
  antesDeTerminar?: (v: Vida, p: Pessoa, vin: Vinculo) => boolean;
  /** O combinado das contas da casa: quanto a outra pessoa põe por mês (`undefined`: a conta de sempre). */
  parteDoPar?: (v: Vida, par: Pessoa, compartilhadas: number, propria: number) => { rotulo: string; valor: number } | undefined;
} = {};

export const TESTAMENTO57: {
  /** As decisões do testamento escrito em vida (`v57/familia/familia57`): a partilha da morte e a tela final partem delas. */
  de?: (v: Vida) => DecisoesDeHeranca | undefined;
} = {};

export const FICHA57: {
  /** A ficha ainda pesa (há condenação que não saiu de circulação): `v57/crime/ficha57`. */
  ativa?: (v: Vida) => boolean;
  /** O ano a partir do qual a reabilitação pode ser pedida. */
  reabre?: (v: Vida) => number | undefined;
  /** A ficha como trajetória da vida, para a tela final. */
  trajetoria?: (v: Vida) => unknown;
  /** O mês até quando a condicional proíbe viajar (ausente: não está na condicional). */
  semViajarAte?: (v: Vida) => number | undefined;
} = {};
