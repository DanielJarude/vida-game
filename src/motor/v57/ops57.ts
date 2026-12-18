/**
 * VIDA 57: as ações dos sistemas da versão (só tipos, para o despacho de `sistemas/personalizacao` não importar os
 * módulos e fechar um ciclo).
 */
import type { Carroceria57, Cat57 } from '../dados57/pesados57';

export type OpEstrada57 =
  | { o: 'estrada57'; acao: 'tirar'; cat: Cat57 }
  | { o: 'estrada57'; acao: 'comprar'; modelo: Carroceria57; idade: 0 | 6 | 14; financiar?: boolean }
  | { o: 'estrada57'; acao: 'vender' | 'revisar' | 'pneus' | 'consertar' | 'transportadora'; id: string }
  | { o: 'estrada57'; acao: 'frete'; id: string }
  | { o: 'estrada57'; acao: 'caso'; saida: string };

export type Motivo57 = 'ferias' | 'trabalho' | 'evento' | 'familia' | 'romaria';
export type Meio57 = 'aviao' | 'navio' | 'trem' | 'onibus' | 'carro' | 'moto' | 'seu_onibus';
export type OpViagem57 =
  | { o: 'viagem57'; acao: 'ir'; destino: string; dias: number; motivo: Motivo57; meio: Meio57; com?: string }
  | { o: 'viagem57'; acao: 'visto'; pais: string };

export interface OpJogos57 { o: 'jogos57'; escolha: string }

export type OpAlvo57 = { o: 'alvo57'; acao: 'pedir'; clube: string } | { o: 'alvo57'; acao: 'ver' };

export type OpContratos57 =
  | { o: 'contratos57'; acao: 'assinar' | 'recusar' | 'publicar' | 'aparecer' | 'romper'; id: string }
  | { o: 'contratos57'; acao: 'entrevista' }
  | { o: 'contratos57'; acao: 'caso'; saida: string };

/** Fase 11: o caso por decidir na saúde (a negativa do plano, a voz). */
export type OpSaude57 = { o: 'saude57'; acao: 'caso'; saida: string };

/** Fase 12: o combinado da casa, a crise e o caso do casal (ou a guarda). */
export type OpCasal57 =
  | { o: 'casal57'; acao: 'contas'; valor: 'junto' | 'proporcional' | 'meio' | 'eu' | 'par' }
  | { o: 'casal57'; acao: 'casa'; valor: 'dividido' | 'eu' | 'par' }
  | { o: 'casal57'; acao: 'crise' | 'caso'; saida: string };

/** Fases 13 e 14: o pedido do filho, a herança e o testamento. */
export type OpFamilia57 =
  | { o: 'familia57'; acao: 'caso'; saida: string }
  | { o: 'familia57'; acao: 'testamento'; modelo: 'igual' | 'favorecer' | 'causa'; pessoaId?: string; destino?: string; fracao?: number }
  | { o: 'familia57'; acao: 'carta'; carta: string }
  | { o: 'familia57'; acao: 'rasgar' };

/** Fase 14: a rotina do aposentado e o neto com nome. */
export type OpVelhice57 =
  | { o: 'velhice57'; acao: 'rotina'; id: import('./velhice/velhice57').Ocupacao57; liga: boolean }
  | { o: 'velhice57'; acao: 'manter' }
  | { o: 'velhice57'; acao: 'neto'; pessoaId: string };

/** Fase 16: a promessa, o serviço na comunidade e a resposta à cobrança. */
export type OpFe57 =
  | { o: 'fe57'; acao: 'prometer'; paga: import('./fe/fe57').Paga57 }
  | { o: 'fe57'; acao: 'pagar' }
  | { o: 'fe57'; acao: 'servir'; liga: boolean }
  | { o: 'fe57'; acao: 'cobranca'; saida: string };

export type Ops57 = OpEstrada57 | OpViagem57 | OpJogos57 | OpAlvo57 | OpContratos57 | OpSaude57 | OpCasal57 | OpFamilia57 | OpVelhice57 | OpFe57 | OpCrime57;

/** Fase 17: a regra da condicional e o pedido de uma chance de trabalho. */
export type OpCrime57 =
  | { o: 'crime57'; acao: 'condicional'; saida: 'cumprir' | 'descumprir' }
  | { o: 'crime57'; acao: 'chance'; quem: import('./crime/ficha57').Chance57 };
