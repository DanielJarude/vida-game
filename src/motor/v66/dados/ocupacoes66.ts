/**
 * VIDA 66 — NOVE CARREIRAS NOVAS (folha: só tipos). Entram no catálogo único (`dados/ocupacoes`) e funcionam como
 * qualquer emprego: vaga, salário, escada, estresse, histórico. O que cada uma tem por dentro (os casos do ano, o lugar
 * desenhado) está em `v66/oficio66` e `ui/v66/Cenas66`. Modelo: Mesa + Escada.
 *
 *   A AVIAÇÃO      a cabine (comissário → chefe de cabine → instrutor) e o voo (instrutor → copiloto → comandante);
 *   OS TRILHOS     agente de estação → operador de trem → controlador de tráfego → supervisor;
 *   O TURISMO      guia → guia internacional; a agência própria é o ramo que já existia (`dados57/ramos57`);
 *   OS EVENTOS     assistente → produtor → produtor executivo → diretor de produção;
 *   O BAR          ajudante → barman → chefe de bar → gerente de bar;
 *   A BRIGADA      bombeiro civil → líder → mestre (Lei 11.901/2009: três classes);
 *   A DUBLAGEM     dublador → dublador de elenco → diretor de dublagem;
 *   O SERVIÇO SOCIAL e A BIOLOGIA, com registro no conselho.
 *
 * Os salários são ESTIMATIVAS (R$ de 2026) na escala das ocupações que já existiam; nenhum veio de tabela oficial.
 */
import type { Ocupacao } from '../../dados/ocupacoes';

const o = (x: Ocupacao) => x;
export const OCUPACOES_66: Ocupacao[] = [
  // ------------------------------------------------------ Aviação
  o({ id: 'comissario_voo', nome: ['comissário de voo', 'comissária de voo'], trilha: 'aviacao_cabine', setor: 'transporte', nivel: 2, salario: 4200, contrato: 'clt', carga: 'integral', idadeMin: 18, escolaridade: 'medio', area: ['aviacao'], nivelCurso: 'livre', oferta: 2, estresse: 3, jornada: 'fora', fundamento: 'A habilitação de comissário é da aviação civil: ensino médio, curso e exame médico.' }),
  o({ id: 'chefe_cabine', nome: ['chefe de cabine', 'chefe de cabine'], trilha: 'aviacao_cabine', setor: 'transporte', nivel: 3, salario: 7200, contrato: 'clt', carga: 'integral', idadeMin: 23, escolaridade: 'medio', area: ['aviacao'], nivelCurso: 'livre', experiencia: 48, oferta: 2, estresse: 4, jornada: 'fora', anosNoPosto: 4 }),
  o({ id: 'instrutor_cabine', nome: ['instrutor de comissários', 'instrutora de comissários'], trilha: 'aviacao_cabine', setor: 'transporte', nivel: 4, salario: 9400, contrato: 'clt', carga: 'integral', idadeMin: 28, escolaridade: 'medio', area: ['aviacao'], nivelCurso: 'livre', experiencia: 96, oferta: 3, estresse: 2 }),
  o({ id: 'instrutor_voo', nome: ['instrutor de voo', 'instrutora de voo'], trilha: 'aviacao_voo', setor: 'transporte', nivel: 2, salario: 3900, contrato: 'clt', carga: 'integral', idadeMin: 18, escolaridade: 'medio', licenca: 'piloto', oferta: 1, estresse: 3, fundamento: 'O aeroclube paga pouco. Quem dá aula junta as horas de voo que a companhia aérea pede.' }),
  o({ id: 'copiloto', nome: ['copiloto de linha aérea', 'copiloto de linha aérea'], trilha: 'aviacao_voo', setor: 'transporte', nivel: 3, salario: 11000, contrato: 'clt', carga: 'integral', idadeMin: 21, escolaridade: 'medio', licenca: 'multimotor', experiencia: 24, oferta: 2, estresse: 4, jornada: 'fora' }),
  o({ id: 'comandante', nome: ['comandante de linha aérea', 'comandante de linha aérea'], trilha: 'aviacao_voo', setor: 'transporte', nivel: 4, salario: 22000, contrato: 'clt', carga: 'integral', idadeMin: 26, escolaridade: 'medio', licenca: 'multimotor', experiencia: 84, oferta: 2, estresse: 4, jornada: 'fora', anosNoPosto: 5 }),
  o({ id: 'comandante_internacional', nome: ['comandante de voos internacionais', 'comandante de voos internacionais'], trilha: 'aviacao_voo', setor: 'transporte', nivel: 5, salario: 34000, contrato: 'clt', carga: 'integral', idadeMin: 32, escolaridade: 'medio', licenca: 'multimotor', experiencia: 144, habilidade: { dominio: 'idiomas', minimo: 45 }, oferta: 3, estresse: 4, jornada: 'fora', anosNoPosto: 6 }),

  // ------------------------------------------------------ Metrô e trem
  o({ id: 'agente_estacao', nome: ['agente de estação', 'agente de estação'], trilha: 'trilhos', setor: 'transporte', nivel: 1, salario: 2900, contrato: 'clt', carga: 'integral', idadeMin: 18, escolaridade: 'medio', oferta: 2, estresse: 3 }),
  o({ id: 'operador_trem', nome: ['operador de trem', 'operadora de trem'], trilha: 'trilhos', setor: 'transporte', nivel: 2, salario: 5200, contrato: 'clt', carga: 'integral', idadeMin: 21, escolaridade: 'medio', experiencia: 24, oferta: 2, estresse: 4, jornada: 'plantao', fundamento: 'O curso de condução é dado pela própria empresa, a quem já trabalha nela ou passa na seleção.' }),
  o({ id: 'controlador_trafego', nome: ['controlador de tráfego dos trens', 'controladora de tráfego dos trens'], trilha: 'trilhos', setor: 'transporte', nivel: 3, salario: 7400, contrato: 'clt', carga: 'integral', idadeMin: 24, escolaridade: 'medio', experiencia: 60, oferta: 2, estresse: 4, jornada: 'plantao', anosNoPosto: 3 }),
  o({ id: 'supervisor_trafego', nome: ['supervisor de operação dos trens', 'supervisora de operação dos trens'], trilha: 'trilhos', setor: 'transporte', nivel: 4, salario: 10500, contrato: 'clt', carga: 'integral', idadeMin: 28, escolaridade: 'medio', experiencia: 108, oferta: 2, estresse: 4, anosNoPosto: 4 }),

  // ------------------------------------------------------ Turismo
  o({ id: 'guia_turismo', nome: ['guia de turismo', 'guia de turismo'], trilha: 'turismo', setor: 'comercio', nivel: 2, salario: 2700, contrato: 'autonomo', carga: 'integral', idadeMin: 18, escolaridade: 'medio', area: ['turismo'], nivelCurso: 'tecnico', oferta: 1, estresse: 3, jornada: 'fora', promocao: 'clientela', fundamento: 'Profissão regulamentada: pede curso técnico e cadastro.' }),
  o({ id: 'guia_internacional', nome: ['guia de excursões internacionais', 'guia de excursões internacionais'], trilha: 'turismo', setor: 'comercio', nivel: 3, salario: 5400, contrato: 'autonomo', carga: 'integral', idadeMin: 21, escolaridade: 'medio', area: ['turismo'], nivelCurso: 'tecnico', habilidade: { dominio: 'idiomas', minimo: 45 }, experiencia: 36, oferta: 2, estresse: 4, jornada: 'fora', promocao: 'clientela' }),

  // ------------------------------------------------------ Eventos
  o({ id: 'assistente_eventos', nome: ['assistente de eventos', 'assistente de eventos'], trilha: 'eventos', setor: 'comunicacao', nivel: 1, salario: 2200, contrato: 'clt', carga: 'integral', idadeMin: 18, escolaridade: 'medio', oferta: 1, estresse: 3, jornada: 'fora' }),
  o({ id: 'produtor_eventos', nome: ['produtor de eventos', 'produtora de eventos'], trilha: 'eventos', setor: 'comunicacao', nivel: 2, salario: 3900, contrato: 'clt', carga: 'integral', idadeMin: 20, escolaridade: 'medio', experiencia: 24, oferta: 1, estresse: 4, jornada: 'fora' }),
  o({ id: 'produtor_executivo_eventos', nome: ['produtor executivo de eventos', 'produtora executiva de eventos'], trilha: 'eventos', setor: 'comunicacao', nivel: 3, salario: 6600, contrato: 'clt', carga: 'integral', idadeMin: 24, escolaridade: 'medio', experiencia: 60, oferta: 2, estresse: 5, jornada: 'fora', anosNoPosto: 3 }),
  o({ id: 'diretor_eventos', nome: ['diretor de produção de eventos', 'diretora de produção de eventos'], trilha: 'eventos', setor: 'comunicacao', nivel: 4, salario: 11200, contrato: 'clt', carga: 'integral', idadeMin: 28, escolaridade: 'medio', experiencia: 108, oferta: 3, estresse: 5, jornada: 'fora', anosNoPosto: 4 }),

  // ------------------------------------------------------ Bar
  o({ id: 'ajudante_bar', nome: ['ajudante de bar', 'ajudante de bar'], trilha: 'bar', setor: 'alimentacao', nivel: 0, salario: 1750, contrato: 'clt', carga: 'integral', idadeMin: 18, oferta: 0, estresse: 2, jornada: 'longa' }),
  o({ id: 'barman', nome: ['barman', 'bartender'], trilha: 'bar', setor: 'alimentacao', nivel: 1, salario: 2400, contrato: 'clt', carga: 'integral', idadeMin: 18, experiencia: 12, oferta: 1, estresse: 3, jornada: 'longa' }),
  o({ id: 'chefe_bar', nome: ['chefe de bar', 'chefe de bar'], trilha: 'bar', setor: 'alimentacao', nivel: 2, salario: 3700, contrato: 'clt', carga: 'integral', idadeMin: 21, experiencia: 48, oferta: 1, estresse: 3, jornada: 'longa', anosNoPosto: 3 }),
  o({ id: 'gerente_bar', nome: ['gerente de bar', 'gerente de bar'], trilha: 'bar', setor: 'alimentacao', nivel: 3, salario: 5300, contrato: 'clt', carga: 'integral', idadeMin: 24, experiencia: 84, oferta: 1, estresse: 4, jornada: 'longa', anosNoPosto: 3 }),

  // ------------------------------------------------------ Bombeiro civil
  o({ id: 'bombeiro_civil', nome: ['bombeiro civil', 'bombeira civil'], trilha: 'bombeiro_civil', setor: 'seguranca', nivel: 1, salario: 2700, contrato: 'clt', carga: 'integral', idadeMin: 18, escolaridade: 'fundamental', area: ['bombeiro_civil'], nivelCurso: 'livre', oferta: 1, estresse: 3, risco: true, jornada: 'plantao', fundamento: 'Lei 11.901/2009: trabalha em empresa, com jornada de 12 horas por 36 de descanso. Não é o bombeiro militar, que é de concurso.' }),
  o({ id: 'bombeiro_civil_lider', nome: ['bombeiro civil líder', 'bombeira civil líder'], trilha: 'bombeiro_civil', setor: 'seguranca', nivel: 2, salario: 3700, contrato: 'clt', carga: 'integral', idadeMin: 21, escolaridade: 'medio', area: ['bombeiro_civil'], nivelCurso: 'livre', experiencia: 36, oferta: 1, estresse: 3, risco: true, jornada: 'plantao', anosNoPosto: 3 }),
  o({ id: 'bombeiro_civil_mestre', nome: ['bombeiro civil mestre', 'bombeira civil mestre'], trilha: 'bombeiro_civil', setor: 'seguranca', nivel: 3, salario: 8600, contrato: 'clt', carga: 'integral', idadeMin: 24, area: ['engenharia', 'engenharia_civil'], nivelCurso: 'superior', experiencia: 48, oferta: 2, estresse: 3, anosNoPosto: 3, fundamento: 'A classe mais alta da profissão é a de quem tem engenharia: responde pelo departamento de prevenção.' }),

  // ------------------------------------------------------ Dublagem
  o({ id: 'dublador', nome: ['dublador', 'dubladora'], trilha: 'dublagem', setor: 'criativo', nivel: 2, salario: 3200, contrato: 'autonomo', carga: 'integral', idadeMin: 18, area: ['artes_cenicas'], nivelCurso: 'tecnico', habilidade: { dominio: 'teatro', minimo: 50, ouFormacao: true }, oferta: 3, estresse: 3, promocao: 'clientela', fundamento: 'Quem dubla é ator: a voz é paga por hora de estúdio.' }),
  o({ id: 'dublador_elenco', nome: ['dublador de personagens fixos', 'dubladora de personagens fixos'], trilha: 'dublagem', setor: 'criativo', nivel: 3, salario: 6100, contrato: 'autonomo', carga: 'integral', idadeMin: 21, habilidade: { dominio: 'teatro', minimo: 58 }, experiencia: 36, oferta: 3, estresse: 3, promocao: 'clientela' }),
  o({ id: 'diretor_dublagem', nome: ['diretor de dublagem', 'diretora de dublagem'], trilha: 'dublagem', setor: 'criativo', nivel: 4, salario: 9800, contrato: 'autonomo', carga: 'integral', idadeMin: 26, habilidade: { dominio: 'teatro', minimo: 65 }, experiencia: 84, oferta: 3, estresse: 4, promocao: 'clientela' }),

  // ------------------------------------------------------ Serviço social
  o({ id: 'assistente_social', nome: ['assistente social', 'assistente social'], trilha: 'servico_social', setor: 'cuidado', nivel: 3, salario: 4100, contrato: 'clt', carga: 'integral', idadeMin: 21, area: ['servico_social'], nivelCurso: 'superior', licenca: 'cress', oferta: 0, estresse: 4 }),
  o({ id: 'assistente_social_publico', nome: ['assistente social da prefeitura', 'assistente social da prefeitura'], trilha: 'servico_social', setor: 'publico', nivel: 3, salario: 5300, contrato: 'servidor', carga: 'integral', idadeMin: 21, area: ['servico_social'], nivelCurso: 'superior', licenca: 'cress', concurso: true, promocao: 'antiguidade', oferta: 0, estresse: 4 }),
  o({ id: 'coordenador_social', nome: ['coordenador de projetos sociais', 'coordenadora de projetos sociais'], trilha: 'servico_social', setor: 'cuidado', nivel: 4, salario: 6900, contrato: 'clt', carga: 'integral', idadeMin: 26, area: ['servico_social'], nivelCurso: 'superior', licenca: 'cress', experiencia: 60, oferta: 1, estresse: 4, anosNoPosto: 4 }),

  // ------------------------------------------------------ Biologia
  o({ id: 'biologo', nome: ['biólogo', 'bióloga'], trilha: 'biologia', setor: 'agro', nivel: 3, salario: 4400, contrato: 'clt', carga: 'integral', idadeMin: 21, area: ['biologia'], nivelCurso: 'superior', licenca: 'crbio', oferta: 1, estresse: 2, jornada: 'fora' }),
  o({ id: 'biologo_coordenador', nome: ['coordenador de estudos ambientais', 'coordenadora de estudos ambientais'], trilha: 'biologia', setor: 'agro', nivel: 4, salario: 7400, contrato: 'clt', carga: 'integral', idadeMin: 26, area: ['biologia'], nivelCurso: 'superior', licenca: 'crbio', experiencia: 60, oferta: 1, estresse: 3, anosNoPosto: 4 }),
  o({ id: 'gerente_ambiental', nome: ['gerente de meio ambiente', 'gerente de meio ambiente'], trilha: 'biologia', setor: 'agro', nivel: 5, salario: 12500, contrato: 'clt', carga: 'integral', idadeMin: 32, area: ['biologia'], nivelCurso: 'superior', licenca: 'crbio', experiencia: 120, oferta: 2, estresse: 4, anosNoPosto: 5 })
];

/**
 * O ano em que cada ocupação passa a existir como trabalho corrente (vidas históricas). APROXIMAÇÕES, salvo a data de
 * lei citada: a companhia aérea brasileira é de 1927; a dublagem de cinema em português, do fim dos anos 1930; a
 * primeira escola de serviço social do país, de 1936.
 */
export const OCUPACOES_DESDE_66: Readonly<Record<string, { desde: number; fonte: string }>> = {
  comissario_voo: { desde: 1945, fonte: 'Aproximação: o serviço de bordo com comissários no pós-guerra.' }, chefe_cabine: { desde: 1950, fonte: 'Aproximação.' }, instrutor_cabine: { desde: 1955, fonte: 'Aproximação.' },
  instrutor_voo: { desde: 1930, fonte: 'Aproximação: os aeroclubes.' }, copiloto: { desde: 1930, fonte: 'Aproximação: as companhias aéreas comerciais.' }, comandante: { desde: 1930, fonte: 'Aproximação.' }, comandante_internacional: { desde: 1946, fonte: 'Aproximação: os voos intercontinentais do pós-guerra.' },
  controlador_trafego: { desde: 1920, fonte: 'Aproximação: o controle de tráfego por telégrafo e telefone.' },
  guia_turismo: { desde: 1950, fonte: 'Aproximação: o turismo organizado.' }, guia_internacional: { desde: 1960, fonte: 'Aproximação.' },
  assistente_eventos: { desde: 1970, fonte: 'Aproximação.' }, produtor_eventos: { desde: 1970, fonte: 'Aproximação.' }, produtor_executivo_eventos: { desde: 1975, fonte: 'Aproximação.' }, diretor_eventos: { desde: 1980, fonte: 'Aproximação.' },
  barman: { desde: 1920, fonte: 'Aproximação: os bares de hotel.' }, chefe_bar: { desde: 1930, fonte: 'Aproximação.' }, gerente_bar: { desde: 1930, fonte: 'Aproximação.' },
  bombeiro_civil: { desde: 1978, fonte: 'Aproximação: as brigadas de empresa depois dos grandes incêndios dos anos 1970; a profissão é da Lei 11.901/2009.' }, bombeiro_civil_lider: { desde: 1985, fonte: 'Aproximação.' }, bombeiro_civil_mestre: { desde: 2009, fonte: 'Lei 11.901/2009 (as três classes).' },
  dublador: { desde: 1938, fonte: 'Aproximação: a dublagem de cinema em português no fim dos anos 1930.' }, dublador_elenco: { desde: 1958, fonte: 'Aproximação: as séries dubladas na televisão.' }, diretor_dublagem: { desde: 1958, fonte: 'Aproximação.' },
  assistente_social: { desde: 1938, fonte: 'Aproximação: as primeiras turmas formadas (escola de 1936, em São Paulo).' }, assistente_social_publico: { desde: 1945, fonte: 'Aproximação.' }, coordenador_social: { desde: 1960, fonte: 'Aproximação.' },
  biologo: { desde: 1938, fonte: 'Aproximação: os naturalistas formados nas faculdades de filosofia e ciências.' }, biologo_coordenador: { desde: 1981, fonte: 'Aproximação: a política nacional do meio ambiente e os estudos de impacto.' }, gerente_ambiental: { desde: 1986, fonte: 'Aproximação.' }
};
