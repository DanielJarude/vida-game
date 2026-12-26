/**
 * VIDA 71 — O HUMOR E O CIRCO (folha: só tipos). Fica em `dados/` porque o catálogo a lê na carga; as mecânicas moram em
 * `v71/humor71` e `v71/circo71`. Todas são `entrada: 'oportunidade'`: quem entra é a pessoa, na própria tela. Salários são
 * ESTIMATIVAS (R$ de 2026): a agenda comum do ano; a noite que se joga paga cachê à parte.
 */
import type { Ocupacao } from './ocupacoes';

const h = (x: Omit<Ocupacao, 'trilha' | 'setor' | 'carga' | 'entrada'>): Ocupacao => ({ ...x, trilha: 'comedia', setor: 'criativo', carga: 'integral', entrada: 'oportunidade' });
const c = (x: Omit<Ocupacao, 'trilha' | 'setor' | 'carga' | 'entrada' | 'jornada'>): Ocupacao => ({ ...x, trilha: 'circo', setor: 'criativo', carga: 'integral', entrada: 'oportunidade', jornada: 'fora' });
export const OCUPACOES_71: Ocupacao[] = [
  h({ id: 'humorista', nome: ['humorista', 'humorista'], nivel: 2, salario: 3600, contrato: 'autonomo', idadeMin: 18, oferta: 0, estresse: 3, promocao: 'clientela' }),
  c({ id: 'circo_aprendiz', nome: ['aprendiz de circo', 'aprendiz de circo'], nivel: 1, salario: 1700, contrato: 'informal', idadeMin: 18, oferta: 0, estresse: 2 }),
  c({ id: 'circo_artista', nome: ['artista de circo', 'artista de circo'], nivel: 3, salario: 3400, contrato: 'informal', idadeMin: 18, oferta: 0, estresse: 3 }),
  c({ id: 'circo_dono', nome: ['dono de circo', 'dona de circo'], nivel: 4, salario: 4600, contrato: 'autonomo', idadeMin: 21, oferta: 0, estresse: 4 }),
  h({ id: 'humorista_turne', nome: ['humorista em turnê', 'humorista em turnê'], nivel: 4, salario: 9500, contrato: 'autonomo', idadeMin: 18, oferta: 0, estresse: 4, jornada: 'fora', promocao: 'clientela' })
];
/** Vidas históricas: o cômico de palco existe em todo o período do jogo (teatro de variedades, circo, rádio). */
export const OCUPACOES_DESDE_71: Readonly<Record<string, { desde: number; fonte: string }>> = {};
