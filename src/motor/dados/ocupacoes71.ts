/**
 * VIDA 71 — A ARQUEOLOGIA (folha: só tipos). Fica em `dados/`, e não em `v71/`, porque o catálogo a lê na carga; as
 * expedições moram em `v71/arqueologia71`.
 *
 *   ajudante de escavação → arqueólogo → coordena → chefia missão → dirige um museu
 *
 * Os dois últimos degraus são `entrada: 'oportunidade'`: dependem das expedições que deram certo. Formação: o curso
 * próprio ou o de História. Salários são ESTIMATIVAS (R$ de 2026).
 *
 * VIDA 71 — O HUMOR E O CIRCO (folha: só tipos). Fica em `dados/` porque o catálogo a lê na carga; as mecânicas moram em
 * `v71/humor71` e `v71/circo71`. Todas são `entrada: 'oportunidade'`: quem entra é a pessoa, na própria tela. Salários são
 * ESTIMATIVAS (R$ de 2026): a agenda comum do ano; a noite que se joga paga cachê à parte.
 */
import type { Curso } from './cursos';
import type { Ocupacao } from './ocupacoes';

export const DEGRAUS_ARQ71 = ['ajudante_escavacao', 'arqueologo', 'arqueologo_coord', 'arqueologo_missao', 'diretor_museu'] as const;
const a = (x: Omit<Ocupacao, 'trilha' | 'setor' | 'carga' | 'contrato'>): Ocupacao => ({ ...x, trilha: 'arqueologia', setor: 'patrimonio', carga: 'integral', contrato: 'clt' });
const FORMACAO = { area: ['arqueologia', 'historia'] as Ocupacao['area'], nivelCurso: 'superior' as const, escolaridade: 'superior' as const };

const h = (x: Omit<Ocupacao, 'trilha' | 'setor' | 'carga' | 'entrada'>): Ocupacao => ({ ...x, trilha: 'comedia', setor: 'criativo', carga: 'integral', entrada: 'oportunidade' });
const c = (x: Omit<Ocupacao, 'trilha' | 'setor' | 'carga' | 'entrada' | 'jornada'>): Ocupacao => ({ ...x, trilha: 'circo', setor: 'criativo', carga: 'integral', entrada: 'oportunidade', jornada: 'fora' });

export const OCUPACOES_71: Ocupacao[] = [
  // O humor e o circo
  h({ id: 'humorista', nome: ['humorista', 'humorista'], nivel: 2, salario: 3600, contrato: 'autonomo', idadeMin: 18, oferta: 0, estresse: 3, promocao: 'clientela' }),
  c({ id: 'circo_aprendiz', nome: ['aprendiz de circo', 'aprendiz de circo'], nivel: 1, salario: 1700, contrato: 'informal', idadeMin: 18, oferta: 0, estresse: 2 }),
  c({ id: 'circo_artista', nome: ['artista de circo', 'artista de circo'], nivel: 3, salario: 3400, contrato: 'informal', idadeMin: 18, oferta: 0, estresse: 3 }),
  c({ id: 'circo_dono', nome: ['dono de circo', 'dona de circo'], nivel: 4, salario: 4600, contrato: 'autonomo', idadeMin: 21, oferta: 0, estresse: 4 }),
  h({ id: 'humorista_turne', nome: ['humorista em turnê', 'humorista em turnê'], nivel: 4, salario: 9500, contrato: 'autonomo', idadeMin: 18, oferta: 0, estresse: 4, jornada: 'fora', promocao: 'clientela' }),
  // A arqueologia
  a({ id: 'ajudante_escavacao', nome: ['ajudante de escavação', 'ajudante de escavação'], nivel: 1, salario: 2100, idadeMin: 18, escolaridade: 'fundamental', oferta: 1, estresse: 2, jornada: 'fora' }),
  a({ id: 'arqueologo', nome: ['arqueólogo', 'arqueóloga'], nivel: 2, salario: 4800, idadeMin: 21, ...FORMACAO, oferta: 1, estresse: 2, jornada: 'fora' }),
  a({ id: 'arqueologo_coord', nome: ['arqueólogo coordenador', 'arqueóloga coordenadora'], nivel: 3, salario: 7800, idadeMin: 25, ...FORMACAO, experiencia: 48, oferta: 1, estresse: 3, jornada: 'fora' }),
  a({ id: 'arqueologo_missao', nome: ['chefe de missão arqueológica', 'chefe de missão arqueológica'], nivel: 4, salario: 11800, idadeMin: 29, ...FORMACAO, experiencia: 84, entrada: 'oportunidade', oferta: 1, estresse: 3, jornada: 'fora' }),
  a({ id: 'diretor_museu', nome: ['diretor de museu', 'diretora de museu'], nivel: 5, salario: 16500, idadeMin: 33, ...FORMACAO, experiencia: 120, entrada: 'oportunidade', oferta: 1, estresse: 3 })
];

export const CURSOS_71: readonly Curso[] = [
  { id: 'arqueologia', nome: 'Arqueologia', nivel: 'superior', area: 'arqueologia', meses: 48, publica: 2, privada: 2, ead: false, mensalidade: 950, corte: 600, carga: 'integral', descricao: 'Ler o chão, desenhar camadas, cuidar de peça velha e escrever sobre quem não deixou nada escrito. Tem campo todo semestre.', pesos: { humanas: 2, ciencias: 1 }, pratica: { humanas: 0.8, desenho: 0.4, manual: 0.3 } },
  { id: 'historia', nome: 'História (bacharelado)', nivel: 'superior', area: 'historia', meses: 48, publica: 1, privada: 1, ead: false, mensalidade: 700, corte: 590, carga: 'parcial', descricao: 'Arquivo, documento e pergunta. Também abre as vagas de arqueologia.', pesos: { humanas: 2.5, linguagens: 1 }, pratica: { humanas: 1, escrita: 0.5 } }
];

/** Vidas históricas (docs/notas/FONTES-71-oficio.md). As ocupações são APROXIMAÇÕES. O cômico de palco existe em todo o período do jogo, por isso não está aqui. */
export const OCUPACOES_DESDE_71: Readonly<Record<string, { desde: number; fonte: string }>> = Object.fromEntries(DEGRAUS_ARQ71.map(id => [id, { desde: 1935, fonte: 'Aproximação: escavações de museus na primeira metade do século XX.' }]));
export const CURSOS_DESDE_71: Readonly<Record<string, { desde: number }>> = { historia: { desde: 1934 }, arqueologia: { desde: 1975 } };
