/**
 * VIDA 56 · as operações da versão (só os tipos: o pacote-base do motor não importa os módulos, que se registram em
 * `sistemas/extras38` quando a interface carrega `extrasCarregar56`).
 */

/** A reitoria, o sindicato e a direção do hospital: `o`, a ação e os campos de cada uma. */
export type OpReitoria56 = { o: 'reitoria56'; acao: string; id?: string; escolha?: string };
export type OpSindicato56 = { o: 'sindicato56'; acao: string; id?: string; escolha?: string };
export type OpHospital56 = { o: 'hospital56'; acao: string; id?: string; escolha?: string };

/** O agente de jogadores (a sede, a equipe, o plano de cada atleta, o futebol feminino). */
export type OpAgente56 = { o: 'agente56'; acao: string; id?: string; escolha?: string };

/** O berço (fase 8): a resposta a uma situação da casa de origem. */
export type OpBerco56 = { o: 'berco56'; id: string; escolha: string };

export type Ops56 = OpReitoria56 | OpSindicato56 | OpHospital56 | OpAgente56 | OpBerco56;
