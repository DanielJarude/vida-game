/**
 * VIDA 70 — A INVESTIGAÇÃO PARTICULAR (folha: só tipos). Fica em `dados/`, e não em `v70/`, porque o catálogo a lê na
 * carga; os casos moram em `v70/detetive70`.
 *
 *   ajudante de agência → detetive com licença → escritório próprio → agência com equipe
 *
 * Os dois últimos degraus são `entrada: 'oportunidade'`: quem abre o escritório é a pessoa, na tela do detetive. Não se
 * confunde com o investigador da polícia, que é de concurso. Salários são ESTIMATIVAS (R$ de 2026).
 */
import type { Curso } from './cursos';
import type { Ocupacao } from './ocupacoes';

/** Onde a investigação particular é proibida ou não existe como trabalho de empresa privada. */
const SEM_DETETIVE = ['CN', 'KP', 'CU'];
const d = (x: Omit<Ocupacao, 'trilha' | 'setor' | 'carga'>): Ocupacao => ({ ...x, trilha: 'investigacao', setor: 'seguranca', carga: 'integral', idoneidade: true, foraDe: SEM_DETETIVE });

export const OCUPACOES_70: Ocupacao[] = [
  d({ id: 'ajudante_detetive', nome: ['ajudante de agência de detetives', 'ajudante de agência de detetives'], nivel: 1, salario: 2100, contrato: 'clt', idadeMin: 18, escolaridade: 'fundamental', oferta: 1, estresse: 2 }),
  d({ id: 'detetive_particular', nome: ['detetive particular', 'detetive particular'], nivel: 2, salario: 3400, contrato: 'clt', idadeMin: 21, escolaridade: 'medio', area: ['investigacao'], nivelCurso: 'livre', experiencia: 12, oferta: 1, estresse: 3, jornada: 'longa', fundamento: 'No Brasil, a profissão é reconhecida pela Lei 13.432/2017. O detetive particular investiga assunto de família, de empresa e de patrimônio; crime é com a polícia.' }),
  d({ id: 'detetive_escritorio', nome: ['detetive com escritório próprio', 'detetive com escritório próprio'], nivel: 3, salario: 6500, contrato: 'autonomo', idadeMin: 23, escolaridade: 'medio', area: ['investigacao'], nivelCurso: 'livre', experiencia: 36, entrada: 'oportunidade', oferta: 1, estresse: 4, jornada: 'longa', promocao: 'clientela' }),
  d({ id: 'detetive_agencia', nome: ['dono de agência de detetives', 'dona de agência de detetives'], nivel: 4, salario: 11500, contrato: 'autonomo', idadeMin: 28, escolaridade: 'medio', area: ['investigacao'], nivelCurso: 'livre', experiencia: 96, entrada: 'oportunidade', oferta: 1, estresse: 4, promocao: 'clientela' })
];

export const CURSOS_70: readonly Curso[] = [
  { id: 'q_detetive', nome: 'Formação de detetive particular', nivel: 'livre', area: 'investigacao', meses: 5, publica: null, privada: 0, ead: true, mensalidade: 390, corte: 0, carga: 'parcial', descricao: 'Observar sem ser visto, escrever relatório, ler documento e saber até onde a lei deixa ir.', pratica: { humanas: 0.4 }, idadeMin: 18 }
];

/** Vidas históricas. APROXIMAÇÕES: as agências brasileiras aparecem nos jornais na primeira metade do século XX. */
export const OCUPACOES_DESDE_70: Readonly<Record<string, { desde: number; fonte: string }>> = {
  ajudante_detetive: { desde: 1930, fonte: 'Aproximação: as primeiras agências nas capitais.' }, detetive_particular: { desde: 1930, fonte: 'Aproximação; no Brasil, a profissão só foi reconhecida pela Lei 13.432/2017.' },
  detetive_escritorio: { desde: 1932, fonte: 'Aproximação.' }, detetive_agencia: { desde: 1938, fonte: 'Aproximação.' }
};
export const CURSOS_DESDE_70: Readonly<Record<string, { desde: number }>> = { q_detetive: { desde: 1930 } };
