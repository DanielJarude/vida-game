/**
 * VIDA 66 — os cursos que abrem as carreiras novas (folha: só tipos). Entram no fim de `CURSOS`: os índices das opções de
 * antes não mudam. Mensalidades e notas de corte são ESTIMATIVAS na escala dos cursos que já existiam.
 */
import type { Curso } from '../../dados/cursos';

export const CURSOS_66: readonly Curso[] = [
  { id: 'q_comissario', nome: 'Formação de comissário de voo', nivel: 'livre', area: 'aviacao', meses: 5, publica: null, privada: 1, ead: false, mensalidade: 780, corte: 0, carga: 'parcial', descricao: 'Emergência a bordo, primeiros socorros, sobrevivência na selva e no mar. Termina na prova da aviação civil.', pratica: { idiomas: 0.3 }, idadeMin: 18 },
  { id: 'q_bombeiro_civil', nome: 'Formação de bombeiro civil', nivel: 'livre', area: 'bombeiro_civil', meses: 3, publica: null, privada: 0, ead: false, mensalidade: 480, corte: 0, carga: 'parcial', descricao: 'Combate a princípio de incêndio, resgate, primeiros socorros, abandono de prédio.', pratica: { atletismo: 0.3 }, idadeMin: 18 },
  { id: 'tec_guia_turismo', nome: 'Técnico em Guia de Turismo', nivel: 'tecnico', area: 'turismo', meses: 12, publica: 1, privada: 1, ead: false, mensalidade: 380, corte: 0, carga: 'parcial', descricao: 'História e geografia do lugar, roteiro, grupo na rua. Dá o cadastro de guia.', pratica: { idiomas: 0.6, humanas: 0.4 } },
  { id: 'tec_eventos', nome: 'Técnico em Eventos', nivel: 'tecnico', area: 'eventos', meses: 12, publica: 1, privada: 1, ead: true, mensalidade: 340, corte: 0, carga: 'parcial', descricao: 'Orçamento, fornecedor, cronograma e plano B para a chuva.', pratica: { lideranca: 0.5 } },
  { id: 'tec_teatro', nome: 'Técnico em Teatro', nivel: 'tecnico', area: 'artes_cenicas', meses: 18, publica: 2, privada: 1, ead: false, mensalidade: 520, corte: 0, carga: 'parcial', descricao: 'Corpo, voz e cena. Dá o registro de ator, que o palco e o estúdio de dublagem pedem.', pratica: { teatro: 1.4 } },
  { id: 'turismo', nome: 'Turismo', nivel: 'superior', area: 'turismo', meses: 48, publica: 2, privada: 1, ead: true, mensalidade: 720, corte: 590, carga: 'parcial', descricao: 'Planejamento de destinos, hotelaria, agência e roteiro.', pesos: { humanas: 1.2, linguagens: 1 }, pratica: { idiomas: 0.5, humanas: 0.4 } },
  { id: 'servico_social', nome: 'Serviço Social', nivel: 'superior', area: 'servico_social', meses: 48, publica: 1, privada: 0, ead: true, mensalidade: 560, corte: 600, carga: 'parcial', descricao: 'Direitos, políticas públicas, a família que chega com um problema e sai com três encaminhamentos.', pesos: { humanas: 1.5, linguagens: 1 }, pratica: { humanas: 0.6 } },
  { id: 'ciencias_biologicas', nome: 'Ciências Biológicas', nivel: 'superior', area: 'biologia', meses: 48, publica: 1, privada: 1, ead: false, mensalidade: 980, corte: 640, carga: 'integral', descricao: 'Do microscópio à mata: bicho, planta, gene e o relatório de campo.', pesos: { ciencias: 1.6, exatas: 1 }, pratica: { ciencias: 0.9 } }
];

/** O ano de cada curso nas vidas históricas (aproximações). */
export const CURSOS_DESDE_66: Readonly<Record<string, { desde: number }>> = {
  q_comissario: { desde: 1945 }, q_bombeiro_civil: { desde: 1978 }, tec_guia_turismo: { desde: 1950 }, tec_eventos: { desde: 1995 }, tec_teatro: { desde: 1948 },
  turismo: { desde: 1971 }, servico_social: { desde: 1936 }, ciencias_biologicas: { desde: 1934 }
};
