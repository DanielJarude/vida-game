/**
 * VIDA 53 · Fase 8 — O REGISTRO ÚNICO dos ofícios: para cada trilha de ocupação, o que ela tem por dentro (o módulo
 * de ofício, a mesa, a carreira própria) e a trajetória de situações. O teste `vida53_fase8` falha quando uma ocupação
 * jogável não tem nem um nem outro.
 *
 * Duas fontes vêm sozinhas: a mesa do ofício (`v44/oficio/oficio48`, as famílias) e as situações próprias do emprego
 * (`sistemas/situacoes`, `TRILHAS_COM_OFICIO`). O resto é a lista abaixo — as carreiras que moram num módulo próprio.
 */
import { FAMILIA_DA_TRILHA } from '../v44/oficio/oficio48';
import { TRILHAS_COM_OFICIO } from '../sistemas/situacoes';
import './oficio/oficio53b';

const MODULOS_PROPRIOS: Record<string, string[]> = {
  politica: ['o mandato e o partido (v41/politica, v53/politica)', 'a presidência (sistemas/presidencia129)'],
  atleta: ['a temporada do atleta (v42/esporte)'], esports: ['a mesa do e-sports (v42/mesa42, v53/mesa)'], automobilismo: ['a temporada do piloto (v42/esporte)'],
  treino: ['o técnico de futebol (v43/tecnico)', 'a escolinha e a comissão (v30/oficio)', 'o técnico dos outros esportes (v53/oficio/oficio53b)'],
  midia_esportiva: ['a mídia (v30/oficio)'], midia_esports: ['a mídia (v30/oficio)'], analise_esportiva: ['a comissão (v30/oficio)'], comissao_esports: ['a comissão (v30/oficio)'],
  gestao_esportiva: ['a gestão (v30/oficio)'], pilotagem: ['a formação de pilotos (v30/oficio, v20/automobilismo)'],
  cena: ['o palco (v42/arte)'], musica: ['o palco (v42/arte)'], danca: ['a obra (v53/arte)'], orquestra: ['a obra (v53/arte)'],
  literatura: ['a obra (v53/arte)'], imagem: ['a obra (v53/arte)', 'os clientes (v71/atelie71)'], ilustracao: ['a obra (v53/arte)', 'os clientes (v71/atelie71)'], design: ['a obra (v53/arte)'], artesanato: ['a obra (v53/arte)', 'os clientes (v71/atelie71)'], beleza: ['os clientes e a cadeira (v71/atelie71)'], costura: ['os clientes (v71/atelie71)'],
  conteudo: ['as redes (v30/fama)'], comunicacao: ['o jornalismo (v16/oficios16b)'],
  medicina: ['o plantão (v16/oficios)', 'a direção do hospital (v56/hospital)'], enfermagem: ['a escala (v16/oficios16b)', 'a direção do hospital (v56/hospital)'], psicologia: ['os pacientes (v16/oficios16b)'], contabil: ['a carteira (v16/oficios16b)'],
  direito: ['os processos (v16/oficios)'], educacao: ['as turmas (v16/oficios)'], docencia_superior: ['as turmas (v16/oficios)', 'a reitoria (v56/reitoria)'], academia: ['a vida acadêmica (sistemas/paralelas)', 'a reitoria (v56/reitoria)'],
  ti: ['o projeto (v16/oficios)'], dados: ['o projeto (v16/oficios)'], engenharia: ['a obra (v16/oficios16b)'], eng_industrial: ['a parada (v16/oficios16b)'],
  exercito_oficial: ['a farda (v40/farda)'], exercito_praca: ['a farda (v40/farda)'], exercito_sargento: ['a farda (v40/farda)'],
  pm: ['a farda (v40/farda)'], pm_oficial: ['a farda (v40/farda)'], bombeiro: ['a farda (v40/farda)'], inteligencia: ['o espião (v40/espiao40)'],
  espaco: ['o astronauta (v53/espaco)'], arbitragem: ['o apito (v53/oficio/oficio53b)'], educacao_fisica: ['as situações do emprego (sistemas/situacoes)', 'os alunos (v71/turma71)'],
  comedia: ['as noites do humorista (v71/humor71)'],
  circo: ['a temporada do circo (v71/circo71)'],
  investigacao: ['os casos do detetive (v70/detetive70)'], arqueologia: ['as expedições (v71/arqueologia71)'],
  // VIDA 54: a Justiça e o empresário de atletas, cada um no seu módulo.
  magistratura: ['a mesa da Justiça (v54/justica)'], ministerio_publico: ['a mesa da Justiça (v54/justica)'], defensoria: ['a mesa da Justiça (v54/justica)'],
  agente_esportivo: ['a agência de atletas (v54/empresario)', 'a sede, a equipe e o plano de cada atleta (v56/empresario)']
};

/** O que a trilha tem por dentro (vazio: nada além das cenas genéricas do emprego). */
export function modulosDaTrilha53(trilha: string): string[] {
  const m = [...(MODULOS_PROPRIOS[trilha] ?? [])];
  if (FAMILIA_DA_TRILHA[trilha]) m.push(`a mesa do ofício: ${FAMILIA_DA_TRILHA[trilha]} (v44/oficio)`);
  if (TRILHAS_COM_OFICIO.has(trilha)) m.push('as situações do ofício (sistemas/situacoes)');
  return m;
}

/**
 * As carreiras que o jogo ainda não tem. Vazia desde a VIDA 56: a reitoria (v56/reitoria) e a direção do hospital
 * (v56/hospital) são escadas em cima da carreira de professor e da de saúde; o sindicato (v56/sindicato) corre ao lado
 * de qualquer emprego com carteira ou cargo público, e por isso não é de uma trilha só. O juiz, o promotor, o defensor
 * e o empresário de atletas chegaram na VIDA 54.
 */
export const CARREIRAS_FUTURAS53: string[] = [];
