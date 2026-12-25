/**
 * VIDA 68 · ORIENTE MÉDIO — Arábia Saudita, Emirados Árabes Unidos, Catar, Israel, Turquia, Irã, Iraque e Egito.
 *
 * Oito países que mudam a vida por instituições muito diferentes: as monarquias do Golfo, sem imposto de renda e com
 * quase nenhum cargo eletivo; Israel, onde homens e mulheres servem; a Turquia dos seis meses de farda; o Irã do Konkur
 * e da inflação alta; o Iraque reconstruído depois de 2003; o Egito da Thanaweya Amma. Fontes, abstrações e o que ficou
 * incerto: `docs/notas/FONTES-PAISES-ORIENTE-MEDIO.md`.
 *
 * SUCESSÃO NOS PAÍSES DE DIREITO ISLÂMICO — a mesma abstração já declarada para o Marrocos (`africa.ts`): o testamento só
 * alcança um terço; as quotas fixas viram "legítima de 2/3" repartida por cabeça. A diferença legal entre a parte do
 * filho e a da filha NÃO é modelada (o jogo reparte por igual), e isto fica escrito aqui para ninguém ler como a lei.
 *
 * NOMES — transliteração corrente na imprensa. As listas são de nomes comuns, sem pretensão de frequência estatística.
 */

import type { RegrasDeSucessao } from '../../dados/sucessao';
import type { PerfilDePais } from '../tipos';

const herancaIslamica = (pais: string, nome: string, vacancia: string, extra: Partial<RegrasDeSucessao> = {}): RegrasDeSucessao => ({
  pais, nome,
  legitima: 2 / 3,
  necessarios: ['descendentes', 'ascendentes', 'conjuge'],
  conjugeComDescendentes: true,
  conjugeComAscendentes: [1 / 4, 1 / 4],
  representacao: false,
  colaterais: true,
  meacao: false,
  custoTransmissao: 0.01,
  rotuloCusto: 'inventário e registro',
  vacancia,
  ...extra
});

/* ------------------------------------------------------------ nomes do Golfo (base comum dos três países) */

const GOLFO_MASC = {
  antiga: ['Abdullah', 'Saleh', 'Nasser', 'Ibrahim', 'Abdulrahman', 'Hamad', 'Mubarak', 'Saad', 'Ali', 'Mohammed', 'Khalifa', 'Salem', 'Rashid', 'Jassim', 'Yousef', 'Ahmed', 'Obaid', 'Matar'],
  meio: ['Khalid', 'Fahad', 'Faisal', 'Sultan', 'Majed', 'Bandar', 'Turki', 'Waleed', 'Tariq', 'Sami', 'Mansour', 'Hassan', 'Badr', 'Omar', 'Adel', 'Nawaf', 'Mohammed', 'Abdulaziz'],
  nova: ['Mohammed', 'Rayan', 'Yazan', 'Salman', 'Saud', 'Faris', 'Ziyad', 'Zayed', 'Hamdan', 'Tamim', 'Abdulmalik', 'Nayef', 'Omar', 'Yousef', 'Ibrahim', 'Rakan', 'Battal', 'Ali']
};
const GOLFO_FEM = {
  antiga: ['Fatimah', 'Aisha', 'Moza', 'Hessa', 'Munira', 'Latifa', 'Maryam', 'Salma', 'Khadija', 'Sheikha', 'Nora', 'Zainab', 'Haya', 'Shamma', 'Amina', 'Jawaher'],
  meio: ['Nouf', 'Reem', 'Hind', 'Maha', 'Abeer', 'Amal', 'Mona', 'Manal', 'Huda', 'Noura', 'Samira', 'Asma', 'Lulwa', 'Alia', 'Mariam', 'Sara'],
  nova: ['Lamar', 'Joud', 'Layan', 'Sarah', 'Noura', 'Jana', 'Mira', 'Al-Jazi', 'Danah', 'Shahad', 'Lujain', 'Maitha', 'Ghala', 'Rital', 'Salama', 'Maryam']
};
const SEM_IMPOSTO_DE_RENDA = { isencao: 1e9, aliquota: 0 };

/* ==================================================== ARÁBIA SAUDITA */

export const ARABIA_SAUDITA: PerfilDePais = {
  id: 'SA',
  // Álcool proibido (a venda é restrita a diplomatas e, desde 2024–25, a poucos residentes não muçulmanos). Dirigir aos
  // 18; as mulheres, desde 24/6/2018.
  regras: { semMorarJunto: 'Aqui, casal só mora junto depois de casar: a lei trata o resto como crime.', semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero, e a relação é crime.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, alcool: 'proibido' },
  gentilico: ['saudita', 'saudita'],
  idiomas: ['árabe'],
  divisao: {
    tipo: ['região', 'regiões'],
    // ISO 3166-2:SA. Riade e a Província Oriental (petróleo) acima da média; o sul, abaixo.
    lista: [
      { codigo: '01', nome: 'Riade', custo: 1.18, salario: 1.15 },
      { codigo: '02', nome: 'Meca', custo: 1.08, salario: 1.0 },
      { codigo: '03', nome: 'Medina', custo: 0.98, salario: 0.92 },
      { codigo: '04', nome: 'Província Oriental', custo: 1.05, salario: 1.15 },
      { codigo: '05', nome: 'Al-Qassim', custo: 0.88, salario: 0.9 },
      { codigo: '06', nome: 'Hail', custo: 0.84, salario: 0.86 },
      { codigo: '07', nome: 'Tabuk', custo: 0.9, salario: 0.95 },
      { codigo: '09', nome: 'Jazan', custo: 0.84, salario: 0.84 },
      { codigo: '10', nome: 'Najran', custo: 0.84, salario: 0.86 },
      { codigo: '14', nome: 'Asir', custo: 0.88, salario: 0.88 }
    ]
  },
  cidades: [
    ['Riade', '01', 'metropole', 'capital|sede'],
    ['Diriyah', '01', 'metropolitana', 'metro:Riade'],
    ['Majmaah', '01', 'pequena'],
    ['Jidá', '02', 'metropole', 'litoral'],
    ['Meca', '02', 'metropole', 'sede'],
    ['Taif', '02', 'polo'],
    ['Medina', '03', 'metropole', 'sede'],
    ['Yanbu', '03', 'polo', 'litoral'],
    ['Dammam', '04', 'metropole', 'sede|litoral'],
    ['Khobar', '04', 'metropolitana', 'litoral|metro:Dammam'],
    ['Al-Ahsa', '04', 'polo'],
    ['Buraidah', '05', 'capital', 'sede'],
    ['Ar Rass', '05', 'pequena'],
    ['Hail', '06', 'capital', 'sede'],
    ['Tabuk', '07', 'capital', 'sede'],
    ['Jazan', '09', 'capital', 'sede|litoral'],
    ['Najran', '10', 'capital', 'sede'],
    ['Abha', '14', 'capital', 'sede']
  ],
  economia: {
    // Sem linha oficial de pobreza publicada: a distribuição é uma estimativa do jogo.
    classes: { vulneravel: 7, trabalhadora: 25, media_baixa: 28, media: 29, alta: 11 },
    moradia: 1.0,
    // Não há mínimo legal geral; 4.000 SAR é o salário a partir do qual um saudita conta por inteiro no Nitaqat (2021).
    salarioMinimo: 4000,
    informalidade: 0.15,
    inflacao: 0.02,
    volatilidade: 0.6,
    tributoImportados: 1.12
  },
  trabalho: {
    mesesPagos: 12,
    // GOSI, quem já contribuía antes de 3/7/2024: 9% + 0,75% (SANED), base até 45.000 SAR/mês (PwC, revisão de 29/7/2026).
    contribuicao: { aliquota: [0.0975, 0.0975], teto: 45000 },
    impostoRenda: SEM_IMPOSTO_DE_RENDA, // não há imposto de renda sobre o salário
    // Lei do Trabalho, art. 84: meio salário por ano nos cinco primeiros, um salário por ano depois (HRSD).
    rescisao: { nome: 'indenização de fim de serviço', mesesPorAno: 0.7 },
    seguroDesemprego: { meses: 12, reposicao: 0.5 },
    // Regime antigo: 60 anos (contados no calendário hegírico) e 10 de contribuição.
    previdencia: { idade: [60, 60], anos: [10, 10], reposicao: 0.6, nome: 'a GOSI' },
    concurso: true,
    contratoFormal: 'contrato registrado na plataforma Qiwa'
  },
  educacao: {
    etapas: {
      fundamental: 'ensino primário e intermediário', medio: 'ensino secundário', serieMedio: 'ano',
      publica: { creche: 'o jardim de infância público', fundamental: 'a escola pública', medio: 'a escola secundária pública' }
    },
    ingresso: 'exame_nacional',
    exame: { nome: 'Qudurat', artigo: 'o' },
    publicaCobra: 0, // gratuita, com auxílio mensal ao aluno
    cotas: false,
    privadaComum: false,
    notas: { max: 100, aprovacao: 50, casas: 0 }
  },
  politica: {
    // Lei Básica de 1992. Houve eleição municipal em 2005, 2011 e 2015 (nesta, com mulheres votando e concorrendo) e
    // nenhuma desde então: hoje não há cargo que se alcance pelo voto. A Shura é nomeada pelo rei.
    sistema: 'monarquia absoluta; o rei nomeia o governo, os governadores e o Conselho da Shura',
    cargos: {},
    eleicoes: { local: [2015, 4], geral: [2015, 4] },
    mes: 11,
    obrigatorio: false,
    partidosReais: false
  },
  militar: {
    // Sem conscrição. As mulheres se candidatam às Forças desde fevereiro de 2021.
    servico: 'voluntario',
    idade: 18,
    forcas: { exercito: 'as Forças Terrestres Reais Sauditas', marinha: 'as Forças Navais Reais Sauditas', aeronautica: 'a Força Aérea Real Saudita' },
    policia: 'a Segurança Pública'
  },
  esporte: {
    popularidade: { futebol: 1.5, volei: 0.7, basquete: 0.7, natacao: 0.5, atletismo: 0.7, lutas: 1.05, tenis: 0.6 },
    divisoes: ['Terceira Divisão Saudita', 'Segunda Divisão Saudita', 'First Division League', 'Saudi Pro League'],
    clubes: [
      { nome: 'Al-Hilal', artigo: 'o', porte: 'grande', cidade: 'Riade' },
      { nome: 'Al-Nassr', artigo: 'o', porte: 'grande', cidade: 'Riade' },
      { nome: 'Al-Ittihad', artigo: 'o', porte: 'grande', cidade: 'Jidá' },
      { nome: 'Al-Ahli', artigo: 'o', porte: 'grande', cidade: 'Jidá' },
      { nome: 'Al-Shabab', artigo: 'o', porte: 'tradicional', cidade: 'Riade' },
      { nome: 'Al-Ettifaq', artigo: 'o', porte: 'tradicional', cidade: 'Dammam' },
      { nome: 'Al-Qadsiah', artigo: 'o', porte: 'tradicional', cidade: 'Khobar' },
      { nome: 'Al-Taawoun', artigo: 'o', porte: 'tradicional', cidade: 'Buraidah' },
      { nome: 'Neom', artigo: 'o', porte: 'tradicional', cidade: 'Tabuk' },
      { nome: 'Al-Fateh', artigo: 'o', porte: 'tradicional', cidade: 'Al-Ahsa' },
      { nome: 'Diriyah', artigo: 'o', porte: 'regional', cidade: 'Diriyah' },
      { nome: 'Al-Riyadh', artigo: 'o', porte: 'regional', cidade: 'Riade' },
      { nome: 'Al-Fayha', artigo: 'o', porte: 'regional', cidade: 'Majmaah' },
      { nome: 'Al-Hazem', artigo: 'o', porte: 'regional', cidade: 'Ar Rass' },
      { nome: 'Al-Kholood', artigo: 'o', porte: 'regional', cidade: 'Ar Rass' },
      { nome: 'Abha', artigo: 'o', porte: 'regional', cidade: 'Abha' }
    ]
  },
  saude: { sistema: 'misto', redePublica: 'os hospitais do Ministério da Saúde', custoPlano: 1.1 },
  migracao: { blocos: ['ccg'], abertura: 'restrita' },
  sucessao: herancaIslamica('SA', 'Arábia Saudita', 'o Tesouro Público (Bayt al-Mal)'),
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'saudita', peso: 100, sobrenome: 'um', masc: GOLFO_MASC, fem: GOLFO_FEM,
      sobrenomes: ['Al-Ghamdi', 'Al-Qahtani', 'Al-Zahrani', 'Al-Otaibi', 'Al-Harbi', 'Al-Shehri', 'Al-Dosari', 'Al-Mutairi', 'Al-Shammari', 'Al-Anazi', 'Al-Subaie', 'Al-Juhani', 'Al-Maliki', 'Al-Asiri', 'Al-Balawi', 'Al-Yami', 'Al-Faraj', 'Al-Omari', 'Al-Rashidi', 'Al-Amri', 'Al-Khaldi', 'Al-Buqami', 'Al-Tamimi', 'Al-Sulami', 'Bakr', 'Al-Najjar']
    }]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Saudi Arabia, Individual, Other taxes (revisão de 29/7/2026): GOSI e SANED.',
    'HRSD — End-of-Service Award Regulations (art. 84 da Lei do Trabalho).',
    'GASTAT, Censo de 2022: 32,2 milhões de habitantes, 41,6% estrangeiros.',
    'Lei do Estatuto Pessoal, Decreto Real M/73 (2022).',
    'Temporada 2026–27 da Saudi Pro League (clubes e cidades); Al Jazeera, 22/2/2021 (mulheres nas Forças).',
    'Incerto: a alíquota de quem entrou no GOSI depois de 3/7/2024 (as fontes divergem entre 9,5% e 10%) — o jogo usa o regime antigo.'
  ]
};

/* ==================================================== EMIRADOS */

export const EMIRADOS: PerfilDePais = {
  id: 'AE',
  // Álcool aos 21, em lugar licenciado (em Sharjah, proibido). Dirigir aos 17 desde 29/3/2025 (Decreto-Lei 14/2024).
  regras: { semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 18, vidaNoturna: 21, alcool: 'restrito', direcao: { plena: 17, autoescolaObrigatoria: true } },
  gentilico: ['emiradense', 'emiradense'],
  idiomas: ['árabe', 'inglês'],
  divisao: {
    tipo: ['emirado', 'emirados'],
    lista: [
      { codigo: 'AZ', nome: 'Abu Dhabi', custo: 1.08, salario: 1.12 },
      { codigo: 'DU', nome: 'Dubai', custo: 1.18, salario: 1.08 },
      { codigo: 'SH', nome: 'Sharjah', custo: 0.8, salario: 0.82 },
      { codigo: 'AJ', nome: 'Ajman', custo: 0.72, salario: 0.76 },
      { codigo: 'RK', nome: 'Ras Al Khaimah', custo: 0.72, salario: 0.76 },
      { codigo: 'FU', nome: 'Fujairah', custo: 0.72, salario: 0.78 },
      { codigo: 'UQ', nome: 'Umm Al Quwain', custo: 0.68, salario: 0.72 }
    ]
  },
  cidades: [
    ['Dubai', 'DU', 'metropole', 'sede|litoral'],
    ['Abu Dhabi', 'AZ', 'metropole', 'capital|sede|litoral'],
    ['Al Ain', 'AZ', 'polo'],
    ['Madinat Zayed', 'AZ', 'pequena'],
    ['Hatta', 'DU', 'pequena'],
    ['Sharjah', 'SH', 'metropolitana', 'sede|litoral|metro:Dubai'],
    ['Khor Fakkan', 'SH', 'pequena', 'litoral'],
    ['Kalba', 'SH', 'pequena', 'litoral'],
    ['Ajman', 'AJ', 'metropolitana', 'sede|litoral|metro:Dubai'],
    ['Ras Al Khaimah', 'RK', 'capital', 'sede|litoral'],
    ['Fujairah', 'FU', 'capital', 'sede|litoral'],
    ['Umm Al Quwain', 'UQ', 'capital', 'sede|litoral']
  ],
  economia: {
    classes: { vulneravel: 5, trabalhadora: 27, media_baixa: 26, media: 29, alta: 13 },
    moradia: 1.3,
    // O mínimo vale para emiradenses no setor privado (6.000 AED desde 1/1/2026); para os demais, não há.
    salarioMinimo: 6000,
    informalidade: 0.08,
    inflacao: 0.02,
    volatilidade: 0.6,
    tributoImportados: 1.05
  },
  trabalho: {
    mesesPagos: 12,
    // GPSSA, cidadãos no regime anterior a outubro de 2023: 5% do empregado (PwC, 25/11/2026).
    contribuicao: { aliquota: [0.05, 0.05], teto: 50000 },
    impostoRenda: SEM_IMPOSTO_DE_RENDA,
    // Decreto-Lei 33/2021, art. 51: 21 dias por ano nos cinco primeiros anos, 30 depois.
    rescisao: { nome: 'gratificação de fim de serviço', mesesPorAno: 0.8 },
    seguroDesemprego: { meses: 3, reposicao: 0.6 }, // ILOE, desde 2023
    previdencia: { idade: [50, 50], anos: [20, 20], reposicao: 0.7, nome: 'a GPSSA' },
    concurso: false,
    contratoFormal: 'contrato registrado no ministério do trabalho (MOHRE)'
  },
  educacao: {
    etapas: {
      fundamental: 'ensino básico', medio: 'ensino secundário', serieMedio: 'ano',
      publica: { creche: 'o jardim de infância público', fundamental: 'a escola pública', medio: 'a escola secundária pública' }
    },
    // O EmSAT deixou de ser exigido em 2024: a entrada é pela nota do secundário.
    ingresso: 'candidatura',
    exame: { nome: 'histórico do secundário', artigo: 'o', prova: false, acao: 'Fechar o histórico do secundário' },
    publicaCobra: 0,
    cotas: false,
    privadaComum: true,
    notas: { max: 100, aprovacao: 60, casas: 0 }
  },
  politica: {
    // Metade dos 40 membros do Conselho Nacional Federal é escolhida por um colégio eleitoral (2023, próximo em 2027).
    sistema: 'federação de sete monarquias; os governantes dos emirados escolhem o presidente',
    cargos: {
      deputado_federal: { titulo: ['membro do Conselho Nacional Federal', 'membro do Conselho Nacional Federal'], anos: 4, idade: 25, casa: 'o Conselho Nacional Federal' }
    },
    eleicoes: { local: [2027, 4], geral: [2027, 4] },
    mes: 9,
    obrigatorio: false,
    partidosReais: false
  },
  militar: {
    // Regra desde 2022; as anteriores não são modeladas.
    // Lei Federal 6/2014: serviço nacional obrigatório para homens de 18 a 30 (11 meses para quem concluiu o secundário);
    // voluntário para as mulheres.
    servico: 'obrigatorio', duracao: [{ meses: 11, semMedio: 36, feminino: 11 }], convocacao: [0.98,0.8],
    idade: 18,
    forcas: { exercito: 'as Forças Terrestres dos Emirados', marinha: 'a Marinha dos Emirados', aeronautica: 'a Força Aérea dos Emirados' },
    policia: 'a polícia do emirado',
    femininoDesde: 2014
  },
  esporte: {
    popularidade: { futebol: 1.35, volei: 0.7, basquete: 0.7, natacao: 0.7, atletismo: 0.65, lutas: 1.3, tenis: 0.8 },
    divisoes: ['Terceira Divisão dos Emirados', 'Segunda Divisão dos Emirados', 'First Division League', 'UAE Pro League'],
    acesso: { troca: [2, 2, 2] },
    clubes: [
      { nome: 'Al Ain', artigo: 'o', porte: 'grande', cidade: 'Al Ain' },
      { nome: 'Shabab Al Ahli', artigo: 'o', porte: 'grande', cidade: 'Dubai' },
      { nome: 'Al Jazira', artigo: 'o', porte: 'grande', cidade: 'Abu Dhabi' },
      { nome: 'Al Wahda', artigo: 'o', porte: 'grande', cidade: 'Abu Dhabi' },
      { nome: 'Al Wasl', artigo: 'o', porte: 'tradicional', cidade: 'Dubai' },
      { nome: 'Sharjah', artigo: 'o', porte: 'tradicional', cidade: 'Sharjah' },
      { nome: 'Al Nasr', artigo: 'o', porte: 'tradicional', cidade: 'Dubai' },
      { nome: 'Baniyas', artigo: 'o', porte: 'tradicional', cidade: 'Abu Dhabi' },
      { nome: 'Ajman', artigo: 'o', porte: 'regional', cidade: 'Ajman' },
      { nome: 'Khor Fakkan', artigo: 'o', porte: 'regional', cidade: 'Khor Fakkan' },
      { nome: 'Kalba', artigo: 'o', porte: 'regional', cidade: 'Kalba' },
      { nome: 'Al Dhafra', artigo: 'o', porte: 'regional', cidade: 'Madinat Zayed' },
      { nome: 'Hatta', artigo: 'o', porte: 'regional', cidade: 'Hatta' }
    ]
  },
  saude: { sistema: 'seguro', redePublica: 'os hospitais públicos do emirado', custoPlano: 1.6 },
  // O visto depende do trabalho; o Golden Visa (10 anos) existe desde 2019.
  migracao: { blocos: ['ccg'], abertura: 'seletiva' },
  sucessao: herancaIslamica('AE', 'Emirados Árabes Unidos', 'o Estado, para fins de caridade'),
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'emiradense', peso: 100, sobrenome: 'um', masc: GOLFO_MASC, fem: GOLFO_FEM,
      sobrenomes: ['Al Mansoori', 'Al Shamsi', 'Al Mazrouei', 'Al Marzooqi', 'Al Ketbi', 'Al Ali', 'Al Zaabi', 'Al Suwaidi', 'Al Hammadi', 'Al Nuaimi', 'Al Dhaheri', 'Al Kaabi', 'Al Falasi', 'Al Muhairi', 'Al Blooshi', 'Al Ameri', 'Al Hosani', 'Al Qubaisi', 'Al Tayer', 'Al Romaithi', 'Al Neyadi', 'Al Mheiri', 'Al Shehhi', 'Al Naqbi']
    }]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — United Arab Emirates, Individual, Other taxes (revisão de 25/11/2026).',
    'Lei Federal 6/2014 (serviço nacional); Decreto-Lei 33/2021 (trabalho); Decreto-Lei 41/2022 (família de não muçulmanos).',
    'Temporada 2026–27 da UAE Pro League (clubes e cidades).',
    'Incerto: a distribuição de renda das famílias não é publicada; as classes são estimativa do jogo.'
  ]
};

/* ==================================================== CATAR */

export const CATAR: PerfilDePais = {
  id: 'QA',
  regras: { semMorarJunto: 'Aqui, casal só mora junto depois de casar: a lei trata o resto como crime.', semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero, e a relação é crime.', escolaObrigatoriaAte: 15, vidaNoturna: 21, alcool: 'restrito' },
  gentilico: ['catariano', 'catariana'],
  idiomas: ['árabe', 'inglês'],
  divisao: {
    tipo: ['município', 'municípios'],
    lista: [
      { codigo: 'DA', nome: 'Doha', custo: 1.1, salario: 1.08 },
      { codigo: 'RA', nome: 'Al Rayyan' },
      { codigo: 'WA', nome: 'Al Wakrah', custo: 0.9 },
      { codigo: 'KH', nome: 'Al Khor', custo: 0.88, salario: 1.02 },
      { codigo: 'ZA', nome: 'Al Daayen', custo: 1.12, salario: 1.05 },
      { codigo: 'US', nome: 'Umm Salal', custo: 0.88 },
      { codigo: 'MS', nome: 'Al Shamal', custo: 0.82, salario: 0.92 },
      { codigo: 'SH', nome: 'Al Shahaniya', custo: 0.84, salario: 0.95 }
    ]
  },
  cidades: [
    ['Doha', 'DA', 'metropole', 'capital|sede|litoral'],
    ['Al Rayyan', 'RA', 'metropolitana', 'sede|metro:Doha'],
    ['Lusail', 'ZA', 'metropolitana', 'sede|litoral|metro:Doha'],
    ['Al Wakrah', 'WA', 'metropolitana', 'sede|litoral|metro:Doha'],
    ['Umm Salal', 'US', 'metropolitana', 'sede|metro:Doha'],
    ['Al Khor', 'KH', 'polo', 'sede|litoral'],
    ['Al Shahaniya', 'SH', 'pequena', 'sede'],
    ['Dukhan', 'SH', 'pequena', 'litoral'],
    ['Al Shamal', 'MS', 'pequena', 'sede|litoral']
  ],
  economia: {
    classes: { vulneravel: 4, trabalhadora: 25, media_baixa: 24, media: 31, alta: 16 },
    moradia: 1.2,
    // Lei 17/2020: 1.000 QAR + 500 de moradia + 300 de alimentação, para qualquer nacionalidade.
    salarioMinimo: 1800,
    informalidade: 0.05,
    inflacao: 0.02,
    volatilidade: 0.6,
    tributoImportados: 1.05
  },
  trabalho: {
    mesesPagos: 12,
    contribuicao: { aliquota: [0.07, 0.07], teto: 100000 }, // Lei 1/2022, só catarianos
    impostoRenda: SEM_IMPOSTO_DE_RENDA,
    rescisao: { nome: 'gratificação de fim de serviço', mesesPorAno: 0.7 }, // Lei 14/2004, art. 54: três semanas por ano
    previdencia: { idade: [50, 50], anos: [25, 25], reposicao: 0.8, nome: 'a GRSIA' },
    concurso: false,
    contratoFormal: 'contrato registrado no Ministério do Trabalho'
  },
  educacao: {
    etapas: {
      fundamental: 'ensino primário e preparatório', medio: 'ensino secundário', serieMedio: 'ano',
      publica: { creche: 'o jardim de infância público', fundamental: 'a escola pública', medio: 'a escola secundária pública' }
    },
    ingresso: 'candidatura',
    exame: { nome: 'exame do secundário', artigo: 'o' },
    publicaCobra: 0,
    cotas: false,
    privadaComum: true,
    notas: { max: 100, aprovacao: 50, casas: 0 }
  },
  politica: {
    // A eleição da Shura (2021) foi única: o referendo de novembro de 2024 devolveu a nomeação ao emir. Vota-se no
    // Conselho Municipal Central (29 membros, quatro anos; 2023, próxima em 2027).
    sistema: 'monarquia; o emir nomeia o governo e o Conselho da Shura',
    cargos: {
      vereador: { titulo: ['membro do Conselho Municipal Central', 'membro do Conselho Municipal Central'], anos: 4, idade: 25, casa: 'o Conselho Municipal Central' }
    },
    eleicoes: { local: [2027, 4], geral: [2027, 4] },
    mes: 5,
    obrigatorio: false,
    partidosReais: false
  },
  militar: {
    // Lei 5/2018.
    servico: 'obrigatorio', duracao: [{ meses: 12 }], convocacao: [0.98,0.75], // serviço nacional desde 2013–14; as mulheres podem se voluntariar desde 2018
    idade: 18,
    forcas: { exercito: 'as Forças Terrestres do Emir', marinha: 'as Forças Navais do Emir', aeronautica: 'a Força Aérea do Emir' },
    policia: 'a polícia do Ministério do Interior',
    femininoDesde: 2018
  },
  esporte: {
    popularidade: { futebol: 1.35, volei: 0.85, basquete: 0.75, natacao: 0.6, atletismo: 1.0, lutas: 0.8, tenis: 0.8 },
    // Só há duas divisões profissionais: os dois níveis de baixo são o futebol amador do país.
    divisoes: ['liga amadora do Catar', 'Qatar Amateur League', 'Qatari Second Division', 'Qatar Stars League'],
    acesso: { troca: [1, 1, 1] },
    clubes: [
      { nome: 'Al Sadd', artigo: 'o', porte: 'grande', cidade: 'Doha' },
      { nome: 'Al Duhail', artigo: 'o', porte: 'grande', cidade: 'Doha' },
      { nome: 'Al-Rayyan', artigo: 'o', porte: 'grande', cidade: 'Al Rayyan' },
      { nome: 'Al-Gharafa', artigo: 'o', porte: 'tradicional', cidade: 'Doha' },
      { nome: 'Al-Arabi', artigo: 'o', porte: 'tradicional', cidade: 'Doha' },
      { nome: 'Al-Wakrah', artigo: 'o', porte: 'tradicional', cidade: 'Al Wakrah' },
      { nome: 'Qatar SC', artigo: 'o', porte: 'tradicional', cidade: 'Doha' },
      { nome: 'Umm Salal', artigo: 'o', porte: 'regional', cidade: 'Umm Salal' },
      { nome: 'Al-Shamal', artigo: 'o', porte: 'regional', cidade: 'Al Shamal' },
      { nome: 'Al-Sailiya', artigo: 'o', porte: 'regional', cidade: 'Doha' },
      { nome: 'Al Shahaniya', artigo: 'o', porte: 'regional', cidade: 'Al Shahaniya' },
      { nome: 'Lusail', artigo: 'o', porte: 'regional', cidade: 'Lusail' }
    ]
  },
  saude: { sistema: 'misto', redePublica: 'a Hamad Medical Corporation', custoPlano: 1.4 },
  migracao: { blocos: ['ccg'], abertura: 'restrita' },
  sucessao: herancaIslamica('QA', 'Catar', 'o Estado'),
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'catariano', peso: 100, sobrenome: 'um', masc: GOLFO_MASC, fem: GOLFO_FEM,
      sobrenomes: ['Al-Kuwari', 'Al-Marri', 'Al-Naimi', 'Al-Hajri', 'Al-Sulaiti', 'Al-Emadi', 'Al-Mohannadi', 'Al-Kaabi', 'Al-Malki', 'Al-Ansari', 'Al-Mannai', 'Al-Buainain', 'Al-Khater', 'Al-Dosari', 'Al-Hammadi', 'Al-Sada', 'Al-Jaber', 'Al-Muraikhi', 'Al-Khulaifi', 'Al-Subaey', 'Al-Yafei', 'Al-Haydos']
    }]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Qatar, Individual (revisão de 17/9/2026): sem imposto de renda sobre salário nem sobre herança.',
    'Lei 17/2020 (salário mínimo); Lei 14/2004 (trabalho); Lei 1/2022 (seguro social); referendo constitucional de 5/11/2024.',
    'Lei de nacionalidade: 25 anos de residência e teto anual de naturalizações; sem dupla nacionalidade.',
    'Temporada 2026–27 da Qatar Stars League (clubes e cidades).',
    'Incerto: a distribuição de renda das famílias não é publicada; as classes são estimativa do jogo.'
  ]
};

/* ==================================================== ISRAEL */

export const ISRAEL: PerfilDePais = {
  id: 'IL',
  regras: { semCasamentoIgualitario: 'O casamento em Israel passa pela autoridade religiosa, e nenhuma celebra o de pessoas do mesmo gênero. O país só reconhece o que foi celebrado fora.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 18, direcao: { provisoria: { idade: 17, nome: 'licença de motorista novo, acompanhado no começo' }, plena: 19, autoescolaObrigatoria: true } },
  gentilico: ['israelense', 'israelense'],
  idiomas: ['hebraico', 'árabe'],
  divisao: {
    tipo: ['distrito', 'distritos'],
    lista: [
      { codigo: 'TA', nome: 'Tel Aviv', custo: 1.25, salario: 1.18 },
      { codigo: 'M', nome: 'Central', custo: 1.08, salario: 1.08 },
      { codigo: 'JM', nome: 'Jerusalém', custo: 1.05, salario: 0.86 },
      { codigo: 'HA', nome: 'Haifa', custo: 0.9, salario: 0.98 },
      { codigo: 'Z', nome: 'Norte', custo: 0.82, salario: 0.84 },
      { codigo: 'D', nome: 'Sul', custo: 0.82, salario: 0.88 }
    ]
  },
  cidades: [
    ['Tel Aviv', 'TA', 'metropole', 'sede|litoral'],
    ['Jerusalém', 'JM', 'metropole', 'capital|sede'],
    ['Haifa', 'HA', 'metropole', 'sede|litoral'],
    ['Ramat Gan', 'TA', 'metropolitana', 'metro:Tel Aviv'],
    ['Petah Tikva', 'M', 'metropolitana', 'metro:Tel Aviv'],
    ['Rishon LeZion', 'M', 'metropolitana', 'litoral|metro:Tel Aviv'],
    ['Netanya', 'M', 'polo', 'litoral'],
    ['Be’er Sheva', 'D', 'capital', 'sede'],
    ['Ashdod', 'D', 'polo', 'litoral'],
    ['Eilat', 'D', 'pequena', 'litoral'],
    ['Nazaré', 'Z', 'capital', 'sede'],
    ['Sakhnin', 'Z', 'pequena'],
    ['Tiberíades', 'Z', 'pequena'],
    ['Kiryat Shmona', 'Z', 'pequena']
  ],
  economia: {
    // Pobreza em torno de um quinto das pessoas (Instituto Nacional de Seguros), concentrada em famílias árabes e haredim.
    classes: { vulneravel: 14, trabalhadora: 26, media_baixa: 24, media: 26, alta: 10 },
    moradia: 1.45,
    salarioMinimo: 6444, // desde abril de 2026
    informalidade: 0.1,
    inflacao: 0.025,
    volatilidade: 0.7,
    tributoImportados: 1.4 // carro com imposto de compra alto
  },
  trabalho: {
    mesesPagos: 12,
    // Seguro nacional: 1,04% até 7.703 ILS e 7% daí a 51.910 (PwC, 29/6/2026); o seguro-saúde (3,23% e 5,17%) fica de fora.
    contribuicao: { aliquota: [0.0104, 0.07], teto: 51910 },
    impostoRenda: { isencao: 7000, aliquota: 0.23 },
    rescisao: { nome: 'indenização por demissão (pitzuim)', mesesPorAno: 1 }, // Lei de 1963: um salário por ano
    seguroDesemprego: { meses: 6, reposicao: 0.6 },
    previdencia: { idade: [67, 65], anos: [12, 12], reposicao: 0.5, nome: 'o Bituach Leumi' },
    concurso: true,
    contratoFormal: 'emprego registrado, com fundo de pensão'
  },
  educacao: {
    etapas: {
      fundamental: 'escola primária e intermediária', medio: 'escola secundária', serieMedio: 'ano',
      publica: { creche: 'o jardim de infância público', fundamental: 'a escola pública', medio: 'a escola secundária pública' }
    },
    ingresso: 'exame_nacional',
    exame: { nome: 'Psicométrico', artigo: 'o' },
    publicaCobra: 0.45, // anuidade tabelada, por volta de 11 mil ILS
    cotas: false,
    privadaComum: false,
    notas: { max: 100, aprovacao: 55, casas: 0 }
  },
  politica: {
    sistema: 'república parlamentarista; o primeiro-ministro sai da maioria no Knesset',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 5, idade: 18, casa: 'o Conselho Municipal' },
      prefeito: { titulo: ['prefeito', 'prefeita'], anos: 5, idade: 21, casa: 'a Prefeitura' },
      deputado_federal: { titulo: ['membro do Knesset', 'membro do Knesset'], anos: 4, idade: 21, casa: 'o Knesset' }
    },
    eleicoes: { local: [2028, 5], geral: [2026, 4] },
    mes: 9,
    obrigatorio: false,
    partidosReais: false
  },
  militar: {
    // Lei do Serviço de Defesa: homens e mulheres aos 18. Dispensas por religião, saúde e outras; a maioria dos cidadãos
    // árabes não é convocada.
    servico: 'obrigatorio', duracao: [{ meses: 30, feminino: 18 }, { desde: [1968, 1], meses: 36, feminino: 24 }, { desde: [2015, 1], meses: 32, feminino: 24 }], convocacao: [0.98,0.7],
    idade: 18,
    forcas: { exercito: 'as Forças de Defesa de Israel', marinha: 'a Marinha de Israel', aeronautica: 'a Força Aérea de Israel' },
    policia: 'a Polícia de Israel',
    femininoObrigatorioDesde: 1949
  },
  esporte: {
    popularidade: { futebol: 1.15, volei: 0.75, basquete: 1.35, natacao: 0.85, atletismo: 0.75, lutas: 1.15, tenis: 0.9 },
    divisoes: ['Liga Bet', 'Liga Alef', 'Liga Leumit', 'Ligat ha’Al'],
    acesso: { troca: [2, 2, 2] },
    clubes: [
      { nome: 'Maccabi Tel Aviv', artigo: 'o', porte: 'grande', cidade: 'Tel Aviv' },
      { nome: 'Maccabi Haifa', artigo: 'o', porte: 'grande', cidade: 'Haifa' },
      { nome: 'Hapoel Be’er Sheva', artigo: 'o', porte: 'grande', cidade: 'Be’er Sheva' },
      { nome: 'Beitar Jerusalém', artigo: 'o', porte: 'tradicional', cidade: 'Jerusalém' },
      { nome: 'Hapoel Tel Aviv', artigo: 'o', porte: 'tradicional', cidade: 'Tel Aviv' },
      { nome: 'Hapoel Haifa', artigo: 'o', porte: 'tradicional', cidade: 'Haifa' },
      { nome: 'Maccabi Netanya', artigo: 'o', porte: 'tradicional', cidade: 'Netanya' },
      { nome: 'Maccabi Petah Tikva', artigo: 'o', porte: 'tradicional', cidade: 'Petah Tikva' },
      { nome: 'Bnei Sakhnin', artigo: 'o', porte: 'tradicional', cidade: 'Sakhnin' },
      { nome: 'Hapoel Jerusalém', artigo: 'o', porte: 'regional', cidade: 'Jerusalém' },
      { nome: 'Hapoel Petah Tikva', artigo: 'o', porte: 'regional', cidade: 'Petah Tikva' },
      { nome: 'Hapoel Ramat Gan', artigo: 'o', porte: 'regional', cidade: 'Ramat Gan' },
      { nome: 'Ironi Kiryat Shmona', artigo: 'o', porte: 'regional', cidade: 'Kiryat Shmona' },
      { nome: 'Ironi Tiberias', artigo: 'o', porte: 'regional', cidade: 'Tiberíades' }
    ]
  },
  saude: { sistema: 'universal', redePublica: 'a kupat cholim (caixa de saúde)', custoPlano: 0.9 },
  migracao: { blocos: [], abertura: 'restrita' }, // aberta pela Lei do Retorno a judeus e descendentes; restrita aos demais
  sucessao: {
    // Lei de Sucessões (1965): liberdade de testar; sem testamento, metade ao cônjuge e metade aos filhos. Sem imposto.
    pais: 'IL', nome: 'Israel', legitima: 0, necessarios: [], conjugeComDescendentes: true, conjugeComAscendentes: [2 / 3, 2 / 3],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.01, rotuloCusto: 'ordem de herança e registro', vacancia: 'o Estado'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [
      {
        id: 'hebraico', peso: 79, sobrenome: 'um',
        masc: {
          antiga: ['Moshe', 'Yosef', 'Avraham', 'Yaakov', 'David', 'Shlomo', 'Haim', 'Yitzhak', 'Shimon', 'Eliyahu', 'Menachem', 'Zvi', 'Meir', 'Reuven', 'Aharon', 'Uri'],
          meio: ['Yossi', 'Eyal', 'Amir', 'Ronen', 'Gil', 'Oren', 'Eran', 'Guy', 'Tal', 'Nir', 'Assaf', 'Yaniv', 'Lior', 'Ofer', 'Alon', 'Shai'],
          nova: ['Noam', 'Ariel', 'Itai', 'Yonatan', 'Uri', 'Eitan', 'Daniel', 'Lavi', 'Omer', 'Ido', 'Yehuda', 'Adam', 'Roi', 'Amit', 'Nadav', 'David']
        },
        fem: {
          antiga: ['Sarah', 'Rachel', 'Esther', 'Miriam', 'Rivka', 'Hannah', 'Leah', 'Shoshana', 'Yehudit', 'Batya', 'Tzipora', 'Bracha', 'Yaffa', 'Dvora', 'Malka', 'Aliza'],
          meio: ['Michal', 'Orly', 'Ronit', 'Sigal', 'Anat', 'Keren', 'Limor', 'Yael', 'Einat', 'Galit', 'Hila', 'Efrat', 'Dana', 'Merav', 'Shiri', 'Adi'],
          nova: ['Tamar', 'Noa', 'Maya', 'Avigail', 'Yael', 'Adele', 'Shira', 'Ayala', 'Talia', 'Romi', 'Ella', 'Agam', 'Noya', 'Hodaya', 'Lia', 'Michal']
        },
        sobrenomes: ['Cohen', 'Cohen', 'Levi', 'Levi', 'Mizrahi', 'Peretz', 'Biton', 'Dahan', 'Avraham', 'Friedman', 'Malka', 'Azoulay', 'Katz', 'Yosef', 'David', 'Amar', 'Ohayon', 'Hadad', 'Gabay', 'Ben David', 'Adler', 'Segal', 'Klein', 'Shapira', 'Goldberg', 'Weiss', 'Rosenberg', 'Shani', 'Barak', 'Golan']
      },
      {
        id: 'arabe', peso: 21, divisoes: ['Z', 'HA', 'JM', 'D'], sobrenome: 'um',
        masc: {
          antiga: ['Mahmoud', 'Ahmad', 'Khalil', 'Ibrahim', 'Hassan', 'Yousef', 'Elias', 'Hanna', 'Mustafa', 'Said', 'Salim', 'Nabil'],
          meio: ['Samir', 'Bassam', 'Khaled', 'Wael', 'Ayman', 'Iyad', 'Rami', 'Ziad', 'Fadi', 'Tareq', 'Nidal', 'Omar'],
          nova: ['Mohammad', 'Adam', 'Yusuf', 'Omar', 'Amir', 'Karim', 'Jude', 'Ahmad', 'Zain', 'Majd', 'Laith', 'Taim']
        },
        fem: {
          antiga: ['Fatmeh', 'Amneh', 'Khadijeh', 'Samira', 'Nadia', 'Mariam', 'Salwa', 'Aida', 'Nawal', 'Laila', 'Hanan', 'Georgette'],
          meio: ['Rana', 'Manal', 'Suha', 'Abeer', 'Rula', 'Nisreen', 'Hiba', 'Maysa', 'Areen', 'Dalia', 'Ghada', 'Reem'],
          nova: ['Maryam', 'Miral', 'Lian', 'Sila', 'Nour', 'Celine', 'Jana', 'Yasmin', 'Tala', 'Mila', 'Lamar', 'Aya']
        },
        sobrenomes: ['Khoury', 'Haddad', 'Zoabi', 'Masarwa', 'Agbaria', 'Abu Rabia', 'Mansour', 'Darawshe', 'Odeh', 'Shehadeh', 'Ghanem', 'Khatib', 'Nassar', 'Awad', 'Jabarin', 'Mahamid', 'Saleh', 'Zreik', 'Amara', 'Halabi']
      }
    ]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Israel, Individual (revisão de 29/6/2026): seguro nacional, faixas, sem imposto sobre herança.',
    'Lei do Serviço de Defesa; Lei do Retorno (1950); Lei da Cidadania (1952); Lei de Sucessões (1965); Lei de Indenização por Demissão (1963).',
    'Temporada 2026–27 da Ligat ha’Al (clubes e cidades).',
    'Jerusalém figura como sede do governo e do Knesset; o estatuto da cidade é disputado e a maioria dos países mantém embaixada em Tel Aviv.'
  ]
};

/* ==================================================== TURQUIA */

export const TURQUIA: PerfilDePais = {
  id: 'TR',
  regras: { semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 17, direcao: { plena: 18, autoescolaObrigatoria: true } },
  gentilico: ['turco', 'turca'],
  idiomas: ['turco', 'curdo'],
  divisao: {
    tipo: ['província', 'províncias'],
    lista: [
      { codigo: '34', nome: 'Istambul', custo: 1.3, salario: 1.22 },
      { codigo: '06', nome: 'Ancara', custo: 1.05, salario: 1.12 },
      { codigo: '35', nome: 'Esmirna', custo: 1.1, salario: 1.05 },
      { codigo: '16', nome: 'Bursa', custo: 0.98, salario: 1.02 },
      { codigo: '41', nome: 'Kocaeli', custo: 1.0, salario: 1.12 },
      { codigo: '07', nome: 'Antália', custo: 1.1, salario: 0.95 },
      { codigo: '27', nome: 'Gaziantep', custo: 0.82, salario: 0.82 },
      { codigo: '42', nome: 'Cônia', custo: 0.82, salario: 0.86 },
      { codigo: '61', nome: 'Trebizonda', custo: 0.86, salario: 0.86 },
      { codigo: '55', nome: 'Samsun', custo: 0.82, salario: 0.84 },
      { codigo: '53', nome: 'Rize', custo: 0.82, salario: 0.86 },
      { codigo: '25', nome: 'Erzurum', custo: 0.75, salario: 0.82 },
      { codigo: '21', nome: 'Diyarbakır', custo: 0.75, salario: 0.76 },
      { codigo: '01', nome: 'Adana', custo: 0.84, salario: 0.84 }
    ]
  },
  cidades: [
    ['Istambul', '34', 'metropole', 'sede|litoral'],
    ['Ancara', '06', 'metropole', 'capital|sede'],
    ['Esmirna', '35', 'metropole', 'sede|litoral'],
    ['Bursa', '16', 'metropole', 'sede'],
    ['Izmit', '41', 'polo', 'sede|litoral'],
    ['Antália', '07', 'metropole', 'sede|litoral'],
    ['Alanya', '07', 'polo', 'litoral'],
    ['Adana', '01', 'metropole', 'sede'],
    ['Gaziantep', '27', 'metropole', 'sede'],
    ['Cônia', '42', 'metropole', 'sede'],
    ['Trebizonda', '61', 'capital', 'sede|litoral'],
    ['Samsun', '55', 'capital', 'sede|litoral'],
    ['Rize', '53', 'capital', 'sede|litoral'],
    ['Erzurum', '25', 'capital', 'sede'],
    ['Diyarbakır', '21', 'capital', 'sede']
  ],
  economia: {
    classes: { vulneravel: 17, trabalhadora: 33, media_baixa: 24, media: 19, alta: 7 },
    moradia: 1.05,
    // O mínimo de 2024 (20.002,50 TRY brutos), o ano do câmbio de paridade do catálogo: com a inflação do país, usar o de
    // 2026 (33.030) contra uma paridade de 2024 dobraria o poder de compra.
    salarioMinimo: 20003,
    informalidade: 0.27,
    inflacao: 0.3,
    volatilidade: 1.6,
    tributoImportados: 2.1 // o imposto especial (ÖTV) do carro passa do preço do carro
  },
  trabalho: {
    mesesPagos: 12,
    contribuicao: { aliquota: [0.15, 0.15], teto: 150019 }, // SGK 14% + desemprego 1%; teto de 7,5 mínimos (2024)
    impostoRenda: { isencao: 20003, aliquota: 0.2 }, // o salário mínimo é isento desde 2022
    rescisao: { nome: 'indenização por tempo de serviço (kıdem)', mesesPorAno: 1 },
    seguroDesemprego: { meses: 8, reposicao: 0.4 },
    previdencia: { idade: [65, 65], anos: [20, 20], reposicao: 0.5, nome: 'a SGK' },
    concurso: true, // KPSS
    contratoFormal: 'emprego registrado na SGK'
  },
  educacao: {
    etapas: {
      fundamental: 'ensino primário e intermediário', medio: 'liceu', serieMedio: 'ano',
      publica: { creche: 'a pré-escola pública', fundamental: 'a escola pública', medio: 'o liceu público' }
    },
    ingresso: 'exame_nacional',
    exame: { nome: 'YKS', artigo: 'o' },
    publicaCobra: 0,
    credito: { nome: 'crédito da KYK' },
    cotas: false,
    privadaComum: true,
    notas: { max: 100, aprovacao: 50, casas: 0 }
  },
  politica: {
    sistema: 'república presidencialista desde 2018',
    cargos: {
      vereador: { titulo: ['vereador', 'vereadora'], anos: 5, idade: 18, casa: 'a Câmara Municipal' },
      prefeito: { titulo: ['prefeito', 'prefeita'], anos: 5, idade: 18, casa: 'a Prefeitura' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 18, casa: 'a Grande Assembleia Nacional' },
      presidente: { titulo: ['presidente', 'presidenta'], anos: 5, idade: 40, casa: 'a Presidência' }
    },
    eleicoes: { local: [2029, 5], geral: [2028, 5] },
    mes: 4,
    obrigatorio: true,
    partidosReais: false
  },
  militar: {
    // Lei 7179/2019: seis meses para os homens a partir dos 20; pagando uma taxa, um mês (bedelli).
    servico: 'obrigatorio', duracao: [{ meses: 18 }, { desde: [2014, 1], meses: 12 }, { desde: [2019, 6], meses: 6 }], convocacao: [0.97,0.75],
    idade: 20,
    forcas: { exercito: 'o Exército Turco', marinha: 'a Marinha Turca', aeronautica: 'a Força Aérea Turca' },
    policia: 'a Polícia Nacional'
  },
  esporte: {
    popularidade: { futebol: 1.45, volei: 1.4, basquete: 1.25, natacao: 0.6, atletismo: 0.75, lutas: 1.35, tenis: 0.7 },
    divisoes: ['TFF 3. Lig', 'TFF 2. Lig', 'TFF 1. Lig', 'Süper Lig'],
    clubes: [
      { nome: 'Galatasaray', artigo: 'o', porte: 'grande', cidade: 'Istambul' },
      { nome: 'Fenerbahçe', artigo: 'o', porte: 'grande', cidade: 'Istambul' },
      { nome: 'Beşiktaş', artigo: 'o', porte: 'grande', cidade: 'Istambul' },
      { nome: 'Trabzonspor', artigo: 'o', porte: 'grande', cidade: 'Trebizonda' },
      { nome: 'Başakşehir', artigo: 'o', porte: 'tradicional', cidade: 'Istambul' },
      { nome: 'Göztepe', artigo: 'o', porte: 'tradicional', cidade: 'Esmirna' },
      { nome: 'Samsunspor', artigo: 'o', porte: 'tradicional', cidade: 'Samsun' },
      { nome: 'Konyaspor', artigo: 'o', porte: 'tradicional', cidade: 'Cônia' },
      { nome: 'Gençlerbirliği', artigo: 'o', porte: 'tradicional', cidade: 'Ancara' },
      { nome: 'Kasımpaşa', artigo: 'o', porte: 'tradicional', cidade: 'Istambul' },
      { nome: 'Kocaelispor', artigo: 'o', porte: 'regional', cidade: 'Izmit' },
      { nome: 'Gaziantep', artigo: 'o', porte: 'regional', cidade: 'Gaziantep' },
      { nome: 'Rizespor', artigo: 'o', porte: 'regional', cidade: 'Rize' },
      { nome: 'Alanyaspor', artigo: 'o', porte: 'regional', cidade: 'Alanya' },
      { nome: 'Erzurumspor', artigo: 'o', porte: 'regional', cidade: 'Erzurum' },
      { nome: 'Amed', artigo: 'o', porte: 'regional', cidade: 'Diyarbakır' }
    ]
  },
  saude: { sistema: 'universal', redePublica: 'os hospitais públicos da SGK', custoPlano: 0.8 },
  migracao: { blocos: [], abertura: 'seletiva' },
  sucessao: {
    // Código Civil (Lei 4721/2001): reserva de metade da quota dos filhos, um quarto da dos pais; o cônjuge leva 1/4 com
    // filhos e 1/2 com os pais; participação nos bens adquiridos desde 2002.
    pais: 'TR', nome: 'Turquia', legitima: 1 / 2, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true,
    conjugeComAscendentes: [1 / 2, 1 / 2], representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.04,
    rotuloCusto: 'imposto sobre herança e registro', vacancia: 'o Estado'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'turco', peso: 100, sobrenome: 'um',
      masc: {
        antiga: ['Mehmet', 'Mustafa', 'Ahmet', 'Ali', 'Hüseyin', 'Hasan', 'İbrahim', 'İsmail', 'Osman', 'Yusuf', 'Halil', 'Süleyman', 'Ramazan', 'Kemal', 'Salih', 'Recep'],
        meio: ['Murat', 'Serkan', 'Hakan', 'Emre', 'Burak', 'Volkan', 'Onur', 'Cem', 'Tolga', 'Barış', 'Fatih', 'Selim', 'Kerem', 'Umut', 'Orhan', 'Deniz'],
        nova: ['Alparslan', 'Göktuğ', 'Yusuf', 'Miraç', 'Ömer Asaf', 'Eymen', 'Kerem', 'Aras', 'Poyraz', 'Mustafa', 'Çınar', 'Atlas', 'Hamza', 'Ali', 'Emir', 'Arda']
      },
      fem: {
        antiga: ['Fatma', 'Ayşe', 'Emine', 'Hatice', 'Zeynep', 'Hanife', 'Şerife', 'Havva', 'Sultan', 'Meryem', 'Gülsüm', 'Nuriye', 'Türkan', 'Makbule', 'Naciye', 'Hacer'],
        meio: ['Elif', 'Özlem', 'Esra', 'Sevgi', 'Derya', 'Pınar', 'Burcu', 'Gamze', 'Ebru', 'Selin', 'Aylin', 'Yasemin', 'Tuğba', 'Sibel', 'Gül', 'Merve'],
        nova: ['Defne', 'Asel', 'Zeynep', 'Asya', 'Gökçe', 'Nehir', 'Alya', 'Eylül', 'Ecrin', 'Elif', 'Zümra', 'Lina', 'Miray', 'Azra', 'Duru', 'Ada']
      },
      sobrenomes: ['Yılmaz', 'Yılmaz', 'Kaya', 'Demir', 'Çelik', 'Şahin', 'Yıldız', 'Yıldırım', 'Öztürk', 'Aydın', 'Özdemir', 'Arslan', 'Doğan', 'Kılıç', 'Aslan', 'Çetin', 'Kara', 'Koç', 'Kurt', 'Özkan', 'Şimşek', 'Polat', 'Korkmaz', 'Aktaş', 'Erdoğan', 'Güneş', 'Bulut', 'Taş', 'Avcı', 'Tekin']
    }]
  },
  fontes: [
    'Lei 7179/2019 (serviço militar); Código Civil 4721/2001; Lei 4447 (seguro-desemprego); Lei 5510 (SGK); Lei 1475, art. 14 (kıdem).',
    'Asgari ücret de 2024: 20.002,50 TRY brutos (Resmî Gazete, 30/12/2023).',
    'Temporada 2026–27 da Süper Lig (clubes e províncias).'
  ]
};

/* ==================================================== IRÃ */

export const IRA: PerfilDePais = {
  id: 'IR',
  regras: { semMorarJunto: 'Aqui, casal só mora junto depois de casar: a lei trata o resto como crime.', semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero, e a relação é crime.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, alcool: 'proibido', direcao: { plena: 18, autoescolaObrigatoria: true } },
  gentilico: ['iraniano', 'iraniana'],
  idiomas: ['persa', 'azeri', 'curdo'],
  divisao: {
    tipo: ['província', 'províncias'],
    lista: [
      { codigo: '23', nome: 'Teerã', custo: 1.35, salario: 1.2 },
      { codigo: '09', nome: 'Razavi Khorasan', custo: 0.92, salario: 0.92 },
      { codigo: '10', nome: 'Isfahan', custo: 0.98, salario: 1.0 },
      { codigo: '07', nome: 'Fars', custo: 0.92, salario: 0.94 },
      { codigo: '03', nome: 'Azerbaijão Oriental', custo: 0.88, salario: 0.92 },
      { codigo: '06', nome: 'Cuzistão', custo: 0.84, salario: 1.0 },
      { codigo: '00', nome: 'Markazi', custo: 0.82, salario: 0.92 },
      { codigo: '01', nome: 'Gilan', custo: 0.88, salario: 0.84 },
      { codigo: '02', nome: 'Mazandaran', custo: 0.92, salario: 0.86 },
      { codigo: '08', nome: 'Kerman', custo: 0.8, salario: 0.9 },
      { codigo: '15', nome: 'Lorestan', custo: 0.74, salario: 0.78 },
      { codigo: '26', nome: 'Qazvin', custo: 0.84, salario: 0.9 }
    ]
  },
  cidades: [
    ['Teerã', '23', 'metropole', 'capital|sede'],
    ['Mashhad', '09', 'metropole', 'sede'],
    ['Isfahan', '10', 'metropole', 'sede'],
    ['Shiraz', '07', 'metropole', 'sede'],
    ['Tabriz', '03', 'metropole', 'sede'],
    ['Ahvaz', '06', 'metropole', 'sede'],
    ['Abadan', '06', 'polo', 'litoral'],
    ['Arak', '00', 'capital', 'sede'],
    ['Rasht', '01', 'capital', 'sede'],
    ['Bandar-e Anzali', '01', 'pequena', 'litoral'],
    ['Qaem Shahr', '02', 'polo'],
    ['Kerman', '08', 'capital', 'sede'],
    ['Sirjan', '08', 'polo'],
    ['Khorramabad', '15', 'capital', 'sede'],
    ['Qazvin', '26', 'capital', 'sede']
  ],
  economia: {
    classes: { vulneravel: 24, trabalhadora: 34, media_baixa: 22, media: 15, alta: 5 },
    moradia: 1.25,
    // O mínimo do ano persa de 1402 (março de 2023): 53.073.300 IRR. O catálogo tem a paridade de 2023; ver a nota da Turquia.
    salarioMinimo: 53073300,
    informalidade: 0.58,
    inflacao: 0.4,
    volatilidade: 1.8,
    tributoImportados: 2.2,
    importaUsados: false
  },
  trabalho: {
    mesesPagos: 13, // o eydi: a gratificação do ano-novo persa
    contribuicao: { aliquota: [0.07, 0.07], teto: 371512800 }, // 7% até sete mínimos
    impostoRenda: { isencao: 100000000, aliquota: 0.12 },
    rescisao: { nome: 'indenização por tempo de serviço (sanavat)', mesesPorAno: 1 },
    seguroDesemprego: { meses: 12, reposicao: 0.55 },
    previdencia: { idade: [62, 55], anos: [20, 20], reposicao: 0.6, nome: 'o Tamin Ejtemaei', artigo: 'o' },
    concurso: true,
    contratoFormal: 'emprego segurado no Tamin Ejtemaei'
  },
  educacao: {
    etapas: {
      fundamental: 'ensino primário e secundário inferior', medio: 'secundário superior', serieMedio: 'ano',
      publica: { creche: 'a pré-escola pública', fundamental: 'a escola pública', medio: 'a escola secundária pública' }
    },
    ingresso: 'exame_nacional',
    exame: { nome: 'Konkur', artigo: 'o' },
    publicaCobra: 0,
    cotas: true, // há reservas por região e para famílias de veteranos e mortos em guerra
    privadaComum: true, // Universidade Islâmica Azad
    notas: { max: 20, aprovacao: 10, casas: 1 }
  },
  politica: {
    sistema: 'república islâmica; o líder supremo está acima dos eleitos e o Conselho dos Guardiães filtra os candidatos',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 4, idade: 25, casa: 'o Conselho Islâmico da Cidade' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 30, casa: 'o Majlis' },
      presidente: { titulo: ['presidente', 'presidenta'], anos: 4, idade: 40, casa: 'a Presidência' }
    },
    // Os conselhos locais eram para maio de 2026; o jogo segue o calendário legal.
    eleicoes: { local: [2026, 4], geral: [2028, 4] },
    mes: 5,
    obrigatorio: false,
    partidosReais: false
  },
  militar: {
    // 24 meses na lei; 21 na prática, na zona comum.
    servico: 'obrigatorio', duracao: [{ meses: 21 }], convocacao: [0.96,0.75], // homens aos 18; as mulheres são dispensadas
    idade: 18,
    forcas: { exercito: 'o Exército do Irã', marinha: 'a Marinha do Irã', aeronautica: 'a Força Aérea do Irã' },
    policia: 'a FARAJA (a polícia nacional)'
  },
  esporte: {
    popularidade: { futebol: 1.4, volei: 1.35, basquete: 0.9, natacao: 0.5, atletismo: 0.7, lutas: 1.7, tenis: 0.4 },
    divisoes: ['Terceira Divisão do Irã', 'League 2', 'Azadegan League', 'Persian Gulf Pro League'],
    clubes: [
      { nome: 'Persepolis', artigo: 'o', porte: 'grande', cidade: 'Teerã' },
      { nome: 'Esteghlal', artigo: 'o', porte: 'grande', cidade: 'Teerã' },
      { nome: 'Sepahan', artigo: 'o', porte: 'grande', cidade: 'Isfahan' },
      { nome: 'Tractor', artigo: 'o', porte: 'grande', cidade: 'Tabriz' },
      { nome: 'Foolad', artigo: 'o', porte: 'tradicional', cidade: 'Ahvaz' },
      { nome: 'Zob Ahan', artigo: 'o', porte: 'tradicional', cidade: 'Isfahan' },
      { nome: 'Malavan', artigo: 'o', porte: 'tradicional', cidade: 'Bandar-e Anzali' },
      { nome: 'Gol Gohar', artigo: 'o', porte: 'tradicional', cidade: 'Sirjan' },
      { nome: 'Sanat Naft', artigo: 'o', porte: 'tradicional', cidade: 'Abadan' },
      { nome: 'Paykan', artigo: 'o', porte: 'regional', cidade: 'Teerã' },
      { nome: 'Esteghlal Khuzestan', artigo: 'o', porte: 'regional', cidade: 'Ahvaz' },
      { nome: 'Aluminium Arak', artigo: 'o', porte: 'regional', cidade: 'Arak' },
      { nome: 'Fajr Sepasi', artigo: 'o', porte: 'regional', cidade: 'Shiraz' },
      { nome: 'Nassaji Mazandaran', artigo: 'o', porte: 'regional', cidade: 'Qaem Shahr' },
      { nome: 'Kheybar', artigo: 'o', porte: 'regional', cidade: 'Khorramabad' },
      { nome: 'Shams Azar', artigo: 'o', porte: 'regional', cidade: 'Qazvin' }
    ]
  },
  saude: { sistema: 'misto', redePublica: 'os hospitais públicos e do Tamin Ejtemaei', custoPlano: 0.6 },
  migracao: { blocos: [], abertura: 'restrita' },
  // Código Civil, arts. 834 e 861–949 (direito xiita jafarita): o testamento alcança um terço.
  sucessao: herancaIslamica('IR', 'Irã', 'o Estado', { representacao: true, custoTransmissao: 0.03, rotuloCusto: 'imposto sobre herança e registro' }),
  nomes: {
    cortes: [1975, 2000],
    grupos: [{
      id: 'persa', peso: 100, sobrenome: 'um',
      masc: {
        antiga: ['Mohammad', 'Ali', 'Hossein', 'Hassan', 'Reza', 'Abbas', 'Gholamreza', 'Ebrahim', 'Mahmoud', 'Asghar', 'Akbar', 'Rahim', 'Morteza', 'Esmail', 'Yadollah', 'Nasser'],
        meio: ['Mehdi', 'Saeed', 'Hamid', 'Majid', 'Behrouz', 'Kamran', 'Farhad', 'Omid', 'Ramin', 'Babak', 'Arash', 'Navid', 'Amir', 'Masoud', 'Vahid', 'Siavash'],
        nova: ['Amir Ali', 'Mohammad', 'Hossein', 'Amir Hossein', 'Samyar', 'Arta', 'Radin', 'Kian', 'Arsham', 'Mahan', 'Barsam', 'Abolfazl', 'Parsa', 'Ilia', 'Sam', 'Ali']
      },
      fem: {
        antiga: ['Fatemeh', 'Zahra', 'Maryam', 'Masoumeh', 'Sedigheh', 'Tahereh', 'Akram', 'Robabeh', 'Khadijeh', 'Parvin', 'Mahin', 'Batoul', 'Nosrat', 'Ashraf', 'Shahin', 'Soghra'],
        meio: ['Leila', 'Nasrin', 'Shirin', 'Azadeh', 'Niloufar', 'Sahar', 'Elham', 'Nazanin', 'Samira', 'Parisa', 'Mahsa', 'Mina', 'Roya', 'Sara', 'Maryam', 'Shadi'],
        nova: ['Fatemeh', 'Zahra', 'Helma', 'Rose', 'Nila', 'Hana', 'Baran', 'Diana', 'Ava', 'Asal', 'Rayhaneh', 'Aylin', 'Kiana', 'Yasna', 'Zeynab', 'Elina']
      },
      sobrenomes: ['Mohammadi', 'Hosseini', 'Ahmadi', 'Karimi', 'Moradi', 'Rezaei', 'Jafari', 'Rahimi', 'Heidari', 'Ebrahimi', 'Ghasemi', 'Mousavi', 'Sadeghi', 'Norouzi', 'Soltani', 'Rostami', 'Akbari', 'Hashemi', 'Bagheri', 'Kazemi', 'Tehrani', 'Shirazi', 'Farahani', 'Yazdani', 'Azizi', 'Najafi', 'Amini', 'Zare', 'Tabrizi', 'Esfahani']
    }]
  },
  fontes: [
    'Serviço militar: homens aos 18, por volta de dois anos; mulheres dispensadas (consulta em 23/12/2026).',
    'Código Civil do Irã, arts. 834, 861–949 e 976–989 (a dupla nacionalidade não é reconhecida).',
    'Conselho Superior do Trabalho — salário mínimo de 1402 (53.073.300 IRR por mês).',
    'Temporada 2026–27 da Persian Gulf Pro League (clubes e cidades).',
    'Incerto: os números econômicos de 2026, com a guerra e o bloqueio naval; o jogo usa a paridade de 2023 do Banco Mundial.'
  ]
};

/* ==================================================== IRAQUE */

export const IRAQUE: PerfilDePais = {
  id: 'IQ',
  // Lei 1/2017 (publicada em 2023): proibida a venda de álcool. A escola obrigatória vai até o fim do primário (12);
  // no Curdistão, até os 15.
  regras: { semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero e, desde 2024, a relação é crime.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 12, alcool: 'proibido' },
  gentilico: ['iraquiano', 'iraquiana'],
  idiomas: ['árabe', 'curdo'],
  divisao: {
    tipo: ['província', 'províncias'],
    lista: [
      { codigo: 'BG', nome: 'Bagdá', custo: 1.15, salario: 1.12 },
      { codigo: 'BA', nome: 'Basra', custo: 1.0, salario: 1.1 },
      { codigo: 'NI', nome: 'Nínive', custo: 0.85, salario: 0.82 },
      { codigo: 'AR', nome: 'Erbil', custo: 1.1, salario: 1.08 },
      { codigo: 'SU', nome: 'Sulaimaniya', custo: 1.0, salario: 0.98 },
      { codigo: 'DA', nome: 'Dohuk', custo: 0.95, salario: 0.92 },
      { codigo: 'KI', nome: 'Kirkuk', custo: 0.9, salario: 0.98 },
      { codigo: 'KA', nome: 'Karbala', custo: 0.95, salario: 0.92 },
      { codigo: 'NA', nome: 'Najaf', custo: 0.95, salario: 0.92 },
      { codigo: 'AN', nome: 'Anbar', custo: 0.85, salario: 0.84 },
      { codigo: 'DQ', nome: 'Dhi Qar', custo: 0.8, salario: 0.78 },
      { codigo: 'MA', nome: 'Maysan', custo: 0.8, salario: 0.86 }
    ]
  },
  cidades: [
    ['Bagdá', 'BG', 'metropole', 'capital|sede'],
    ['Basra', 'BA', 'metropole', 'sede'],
    ['Mossul', 'NI', 'metropole', 'sede'],
    ['Erbil', 'AR', 'metropole', 'sede'],
    ['Sulaimaniya', 'SU', 'capital', 'sede'],
    ['Dohuk', 'DA', 'capital', 'sede'],
    ['Zakho', 'DA', 'pequena'],
    ['Kirkuk', 'KI', 'capital', 'sede'],
    ['Karbala', 'KA', 'capital', 'sede'],
    ['Najaf', 'NA', 'capital', 'sede'],
    ['Fallujah', 'AN', 'polo'],
    ['Nassíria', 'DQ', 'capital', 'sede'],
    ['Amara', 'MA', 'capital', 'sede']
  ],
  economia: {
    classes: { vulneravel: 26, trabalhadora: 36, media_baixa: 20, media: 13, alta: 5 },
    moradia: 1.1,
    salarioMinimo: 350000,
    informalidade: 0.62,
    inflacao: 0.03,
    volatilidade: 1.3,
    tributoImportados: 1.2
  },
  trabalho: {
    mesesPagos: 12,
    contribuicao: { aliquota: [0.05, 0.05] }, // PwC, 24/6/2026
    impostoRenda: { isencao: 400000, aliquota: 0.12 }, // 3% a 15%, depois das deduções pessoais
    rescisao: { nome: 'gratificação de fim de serviço', mesesPorAno: 0.5 }, // Lei 37/2015, art. 45: duas semanas por ano
    previdencia: { idade: [63, 58], anos: [15, 15], reposicao: 0.5, nome: 'a previdência nacional' },
    concurso: true,
    contratoFormal: 'emprego registrado na seguridade social'
  },
  educacao: {
    etapas: {
      fundamental: 'ensino primário e intermediário', medio: 'ensino preparatório', serieMedio: 'ano',
      publica: { creche: 'o jardim de infância público', fundamental: 'a escola pública', medio: 'a escola preparatória pública' }
    },
    ingresso: 'exame_nacional',
    exame: { nome: 'exame ministerial', artigo: 'o' },
    publicaCobra: 0,
    cotas: false,
    privadaComum: true,
    notas: { max: 100, aprovacao: 50, casas: 0 }
  },
  politica: {
    sistema: 'república parlamentarista federal; o Curdistão tem parlamento e governo próprios',
    cargos: {
      deputado_estadual: { titulo: ['conselheiro provincial', 'conselheira provincial'], anos: 4, idade: 28, casa: 'o Conselho Provincial' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 28, casa: 'o Conselho de Representantes' }
    },
    eleicoes: { local: [2023, 4], geral: [2025, 4] },
    mes: 10,
    obrigatorio: false,
    partidosReais: false
  },
  militar: {
    servico: 'voluntario', // a conscrição acabou em 2003
    idade: 18,
    forcas: { exercito: 'o Exército Iraquiano', marinha: 'a Marinha Iraquiana', aeronautica: 'a Força Aérea Iraquiana' },
    policia: 'a Polícia Iraquiana'
  },
  esporte: {
    popularidade: { futebol: 1.55, volei: 0.65, basquete: 0.7, natacao: 0.4, atletismo: 0.6, lutas: 1.1, tenis: 0.35 },
    divisoes: ['Second Division League', 'First Division League', 'Premier Division League', 'Iraq Stars League'],
    clubes: [
      { nome: 'Al-Shorta', artigo: 'o', porte: 'grande', cidade: 'Bagdá' },
      { nome: 'Al-Quwa Al-Jawiya', artigo: 'o', porte: 'grande', cidade: 'Bagdá' },
      { nome: 'Al-Zawraa', artigo: 'o', porte: 'grande', cidade: 'Bagdá' },
      { nome: 'Al-Talaba', artigo: 'o', porte: 'tradicional', cidade: 'Bagdá' },
      { nome: 'Erbil', artigo: 'o', porte: 'tradicional', cidade: 'Erbil' },
      { nome: 'Duhok', artigo: 'o', porte: 'tradicional', cidade: 'Dohuk' },
      { nome: 'Zakho', artigo: 'o', porte: 'tradicional', cidade: 'Zakho' },
      { nome: 'Al-Minaa', artigo: 'o', porte: 'tradicional', cidade: 'Basra' },
      { nome: 'Al-Karkh', artigo: 'o', porte: 'regional', cidade: 'Bagdá' },
      { nome: 'Al-Naft', artigo: 'o', porte: 'regional', cidade: 'Bagdá' },
      { nome: 'Newroz', artigo: 'o', porte: 'regional', cidade: 'Sulaimaniya' },
      { nome: 'Karbala', artigo: 'o', porte: 'regional', cidade: 'Karbala' },
      { nome: 'Naft Maysan', artigo: 'o', porte: 'regional', cidade: 'Amara' },
      { nome: 'Al-Mosul', artigo: 'o', porte: 'regional', cidade: 'Mossul' },
      { nome: 'Ghaz Al-Shamal', artigo: 'o', porte: 'regional', cidade: 'Kirkuk' },
      { nome: 'Al-Gharraf', artigo: 'o', porte: 'regional', cidade: 'Nassíria' }
    ]
  },
  saude: { sistema: 'misto', redePublica: 'os hospitais públicos', custoPlano: 0.6 },
  migracao: { blocos: [], abertura: 'restrita' },
  sucessao: herancaIslamica('IQ', 'Iraque', 'o Tesouro Público', { representacao: true, custoTransmissao: 0.03, rotuloCusto: 'imposto sobre herança e registro' }),
  nomes: {
    cortes: [1975, 2000],
    grupos: [
      {
        id: 'arabe', peso: 80, sobrenome: 'um',
        masc: {
          antiga: ['Mohammed', 'Ali', 'Hussein', 'Abbas', 'Jassim', 'Kadhim', 'Abdul Karim', 'Hassan', 'Ibrahim', 'Khalil', 'Salman', 'Hadi', 'Jawad', 'Naji', 'Fadhil', 'Sabah'],
          meio: ['Ahmed', 'Haider', 'Omar', 'Mustafa', 'Younis', 'Nashat', 'Laith', 'Saif', 'Bassam', 'Raad', 'Uday', 'Karrar', 'Ammar', 'Salam', 'Muhannad', 'Hisham'],
          nova: ['Mohammed', 'Ali', 'Hussein', 'Abbas', 'Mustafa', 'Yousif', 'Karrar', 'Amir', 'Adam', 'Sajjad', 'Muntadher', 'Zain', 'Hassan', 'Murtadha', 'Taha', 'Ayman']
        },
        fem: {
          antiga: ['Fatima', 'Zahra', 'Khadija', 'Zainab', 'Amal', 'Sabiha', 'Nadhima', 'Samira', 'Layla', 'Najat', 'Suad', 'Karima', 'Widad', 'Salima'],
          meio: ['Shahad', 'Noor', 'Rasha', 'Hanan', 'Inas', 'Maysoon', 'Zahraa', 'Dina', 'Sura', 'Iman', 'Hiba', 'Rana', 'Shaimaa', 'Ghada'],
          nova: ['Fatima', 'Zahraa', 'Maryam', 'Zainab', 'Ruqaya', 'Tiba', 'Noor', 'Sama', 'Aya', 'Dima', 'Yaqeen', 'Malak', 'Ghufran', 'Sara']
        },
        sobrenomes: ['Al-Jubouri', 'Al-Dulaimi', 'Al-Saadi', 'Al-Tamimi', 'Al-Zubaidi', 'Al-Maliki', 'Al-Khafaji', 'Al-Rubaie', 'Al-Obeidi', 'Al-Shammari', 'Al-Janabi', 'Al-Bayati', 'Al-Hakim', 'Al-Asadi', 'Al-Lami', 'Al-Kaabi', 'Al-Azzawi', 'Al-Mosawi', 'Al-Samarrai', 'Al-Baghdadi', 'Hashim', 'Kadhim']
      },
      {
        id: 'curdo', peso: 20, divisoes: ['AR', 'SU', 'DA', 'KI'], sobrenome: 'um',
        masc: {
          antiga: ['Mustafa', 'Ahmad', 'Rasul', 'Omer', 'Hama', 'Kerim', 'Abdulla', 'Salih', 'Majid', 'Jalal', 'Aziz', 'Fuad'],
          meio: ['Azad', 'Karwan', 'Rebwar', 'Dilshad', 'Sherko', 'Hiwa', 'Aram', 'Kawa', 'Soran', 'Nechirvan', 'Rizgar', 'Zana'],
          nova: ['Ahmed', 'Lawand', 'Rawand', 'Dyar', 'Alan', 'Mir', 'Rekar', 'Arvin', 'Miran', 'Yad', 'Baran', 'Roj']
        },
        fem: {
          antiga: ['Amina', 'Khadija', 'Galawezh', 'Nasrin', 'Hapsa', 'Runak', 'Perwin', 'Shirin', 'Gulizar', 'Nazdar'],
          meio: ['Shilan', 'Tara', 'Chnar', 'Kazhal', 'Hero', 'Awaz', 'Bahar', 'Rozhin', 'Sozan', 'Nian'],
          nova: ['Lana', 'Sara', 'Avin', 'Lya', 'Shene', 'Rozh', 'Elin', 'Dilan', 'Hanar', 'Sidra']
        },
        sobrenomes: ['Barzani', 'Talabani', 'Zebari', 'Jaf', 'Surchi', 'Mirza', 'Amin', 'Rashid', 'Qadir', 'Salih', 'Karim', 'Aziz', 'Hamawandi', 'Dizayi', 'Barwari', 'Kakai', 'Hawrami', 'Mahmud']
      }
    ]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Iraq, Individual (revisão de 24/6/2026): 3% a 15%, 5% do empregado, imposto sobre herança.',
    'Constituição de 2005; Lei 26/2006 (nacionalidade; dupla aceita; dez anos para naturalizar); Lei 37/2015 (trabalho); Lei 188/1959 (estatuto pessoal).',
    'Temporada 2026–27 da Iraq Stars League (clubes e cidades).',
    'Incerto: o salário mínimo em vigor (350.000 IQD é o último valor legal que o jogo tem) e as aposentadorias da Lei 18/2023.'
  ]
};

/* ==================================================== EGITO */

export const EGITO: PerfilDePais = {
  id: 'EG',
  regras: { semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 18, vidaNoturna: 21, alcool: 'restrito', maioridade: 21 }, // Constituição, art. 19: a escola é obrigatória até o fim do secundário
  gentilico: ['egípcio', 'egípcia'],
  idiomas: ['árabe'],
  divisao: {
    tipo: ['governadoria', 'governadorias'],
    lista: [
      { codigo: 'C', nome: 'Cairo', custo: 1.15, salario: 1.15 },
      { codigo: 'GZ', nome: 'Gizé', custo: 1.08, salario: 1.05 },
      { codigo: 'ALX', nome: 'Alexandria', custo: 1.02, salario: 1.0 },
      { codigo: 'PTS', nome: 'Porto Said', custo: 0.95, salario: 1.05 },
      { codigo: 'SUZ', nome: 'Suez', custo: 0.92, salario: 1.05 },
      { codigo: 'IS', nome: 'Ismaília', custo: 0.88, salario: 0.92 },
      { codigo: 'GH', nome: 'Gharbia', custo: 0.84, salario: 0.86 },
      { codigo: 'DK', nome: 'Dakahlia', custo: 0.84, salario: 0.86 },
      { codigo: 'AST', nome: 'Assiut', custo: 0.78, salario: 0.78 },
      { codigo: 'LX', nome: 'Luxor', custo: 0.82, salario: 0.8 },
      { codigo: 'ASN', nome: 'Assuã', custo: 0.8, salario: 0.8 },
      { codigo: 'BA', nome: 'Mar Vermelho', custo: 1.0, salario: 0.95 }
    ]
  },
  cidades: [
    ['Cairo', 'C', 'metropole', 'capital|sede'],
    ['Gizé', 'GZ', 'metropolitana', 'sede|metro:Cairo'],
    ['Seis de Outubro', 'GZ', 'metropolitana', 'metro:Cairo'],
    ['Alexandria', 'ALX', 'metropole', 'sede|litoral'],
    ['Porto Said', 'PTS', 'capital', 'sede|litoral'],
    ['Suez', 'SUZ', 'capital', 'sede|litoral'],
    ['Ismaília', 'IS', 'capital', 'sede'],
    ['El Mahalla El Kubra', 'GH', 'polo'],
    ['Mansoura', 'DK', 'capital', 'sede'],
    ['Assiut', 'AST', 'capital', 'sede'],
    ['Luxor', 'LX', 'capital', 'sede'],
    ['Assuã', 'ASN', 'capital', 'sede'],
    ['Hurghada', 'BA', 'capital', 'sede|litoral'],
    ['El Gouna', 'BA', 'pequena', 'litoral']
  ],
  economia: {
    // Pobreza nacional de 29,7% (CAPMAS, 2019/20, o último número oficial).
    classes: { vulneravel: 28, trabalhadora: 35, media_baixa: 20, media: 13, alta: 4 },
    moradia: 1.0,
    salarioMinimo: 6000, // o de 2024, o ano da paridade do catálogo (em 2026, 7.000: PwC)
    informalidade: 0.65,
    inflacao: 0.14,
    volatilidade: 1.4,
    tributoImportados: 1.9,
    importaUsados: false
  },
  trabalho: {
    mesesPagos: 12,
    contribuicao: { aliquota: [0.11, 0.11], teto: 12600 }, // 11%; o teto de 2024
    impostoRenda: { isencao: 5000, aliquota: 0.2 }, // 40.000 EGP por ano + 20.000 de isenção do assalariado
    rescisao: { nome: 'indenização por fim de contrato', mesesPorAno: 1 },
    seguroDesemprego: { meses: 7, reposicao: 0.55 },
    previdencia: { idade: [60, 60], anos: [15, 15], reposicao: 0.6, nome: 'o seguro social (NOSI)', artigo: 'o' },
    concurso: true,
    assistencia: { nome: 'a pensão do programa Karama', curto: 'Karama', fracao: 0.12 },
    contratoFormal: 'emprego registrado no seguro social'
  },
  educacao: {
    etapas: {
      fundamental: 'ensino primário e preparatório', medio: 'ensino secundário', serieMedio: 'ano',
      publica: { creche: 'o jardim de infância público', fundamental: 'a escola pública', medio: 'a escola secundária pública' }
    },
    ingresso: 'exame_nacional',
    exame: { nome: 'Thanaweya Amma', artigo: 'a' },
    sistemaDeVagas: 'o Tansiq',
    publicaCobra: 0,
    cotas: false,
    privadaComum: true,
    notas: { max: 100, aprovacao: 50, casas: 0 }
  },
  politica: {
    // O presidente (seis anos, próxima em 2030) tem calendário próprio, fora do ciclo do jogo. Não há eleição de conselho
    // local desde 2008, e os governadores são nomeados.
    sistema: 'república semipresidencialista; o presidente nomeia os governadores',
    cargos: {
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 25, casa: 'a Câmara dos Representantes' },
      senador: { titulo: ['senador', 'senadora'], anos: 5, idade: 35, casa: 'o Senado' }
    },
    eleicoes: { local: [2025, 5], geral: [2025, 5] },
    mes: 10,
    obrigatorio: true,
    partidosReais: false
  },
  militar: {
    // Lei 127/1980: homens de 18 a 30, de 12 a 36 meses conforme a escolaridade; o filho único é dispensado.
    servico: 'obrigatorio', duracao: [{ meses: 24, semMedio: 36, superior: 12 }], convocacao: [0.85,0.45],
    idade: 19,
    forcas: { exercito: 'o Exército Egípcio', marinha: 'a Marinha Egípcia', aeronautica: 'a Força Aérea Egípcia' },
    policia: 'a Polícia Nacional'
  },
  esporte: {
    popularidade: { futebol: 1.55, volei: 0.95, basquete: 0.9, natacao: 0.9, atletismo: 0.75, lutas: 1.2, tenis: 0.7 },
    divisoes: ['Terceira Divisão do Egito', 'Second Division B', 'Second Division A', 'Egyptian Premier League'],
    clubes: [
      { nome: 'Al Ahly', artigo: 'o', porte: 'grande', cidade: 'Cairo' },
      { nome: 'Zamalek', artigo: 'o', porte: 'grande', cidade: 'Gizé' },
      { nome: 'Pyramids', artigo: 'o', porte: 'grande', cidade: 'Cairo' },
      { nome: 'Al Masry', artigo: 'o', porte: 'tradicional', cidade: 'Porto Said' },
      { nome: 'Al Ittihad Alexandria', artigo: 'o', porte: 'tradicional', cidade: 'Alexandria' },
      { nome: 'Smouha', artigo: 'o', porte: 'tradicional', cidade: 'Alexandria' },
      { nome: 'Al Mokawloon Al Arab', artigo: 'o', porte: 'tradicional', cidade: 'Cairo' },
      { nome: 'Ceramica Cleopatra', artigo: 'o', porte: 'tradicional', cidade: 'Seis de Outubro' },
      { nome: 'ZED', artigo: 'o', porte: 'regional', cidade: 'Gizé' },
      { nome: 'Wadi Degla', artigo: 'o', porte: 'regional', cidade: 'Cairo' },
      { nome: 'Ghazl El Mahalla', artigo: 'o', porte: 'regional', cidade: 'El Mahalla El Kubra' },
      { nome: 'El Qanah', artigo: 'o', porte: 'regional', cidade: 'Ismaília' },
      { nome: 'Petrojet', artigo: 'o', porte: 'regional', cidade: 'Suez' },
      { nome: 'Asyut Petroleum', artigo: 'o', porte: 'regional', cidade: 'Assiut' },
      { nome: 'El Gouna', artigo: 'o', porte: 'regional', cidade: 'El Gouna' }
    ]
  },
  saude: { sistema: 'misto', redePublica: 'os hospitais públicos', custoPlano: 0.55 },
  migracao: { blocos: [], abertura: 'seletiva' },
  // Lei 77/1943 (sucessões) e Lei 71/1946 (testamentos, com o legado obrigatório aos netos do filho que morreu antes).
  sucessao: herancaIslamica('EG', 'Egito', 'o Tesouro Público', { representacao: true, custoTransmissao: 0.02 }),
  nomes: {
    cortes: [1970, 2000],
    grupos: [
      {
        id: 'egipcio', peso: 90, sobrenome: 'um',
        masc: {
          antiga: ['Mohamed', 'Ahmed', 'Mahmoud', 'Ibrahim', 'Mostafa', 'Sayed', 'Abdel Fattah', 'Hassan', 'Hussein', 'Gamal', 'Fathi', 'Ramadan', 'Fouad', 'Saad', 'Kamal', 'Anwar'],
          meio: ['Khaled', 'Tamer', 'Hossam', 'Amr', 'Sherif', 'Wael', 'Hany', 'Ayman', 'Karim', 'Ehab', 'Yasser', 'Tarek', 'Walid', 'Islam', 'Ashraf', 'Alaa'],
          nova: ['Mohamed', 'Omar', 'Youssef', 'Adam', 'Yassin', 'Malek', 'Hamza', 'Ziad', 'Seif', 'Marwan', 'Abdelrahman', 'Ali', 'Anas', 'Eyad', 'Moaz', 'Yahia']
        },
        fem: {
          antiga: ['Fatma', 'Zeinab', 'Nagwa', 'Samia', 'Karima', 'Aziza', 'Nadia', 'Soad', 'Hoda', 'Amina', 'Safaa', 'Khadiga', 'Nabila', 'Tahia'],
          meio: ['Mona', 'Heba', 'Dina', 'Rania', 'Marwa', 'Yasmine', 'Doaa', 'Shaimaa', 'Eman', 'Noha', 'Amira', 'Reham', 'Asmaa', 'Sara'],
          nova: ['Malak', 'Farida', 'Jana', 'Mariam', 'Hana', 'Salma', 'Habiba', 'Nour', 'Laila', 'Retaj', 'Rodina', 'Kenzy', 'Menna', 'Jory']
        },
        sobrenomes: ['Hassan', 'Mohamed', 'Ibrahim', 'Mahmoud', 'El-Sayed', 'Abdel Rahman', 'Mostafa', 'Soliman', 'El-Masry', 'Farouk', 'Mansour', 'Osman', 'Shaheen', 'El-Shazly', 'Fahmy', 'Shawky', 'Hegazy', 'Salem', 'Zaki', 'Naguib', 'Helmy', 'Abdallah', 'Khalil', 'Fawzy', 'El-Naggar', 'Badawy']
      },
      {
        id: 'copta', peso: 10, sobrenome: 'um',
        masc: {
          antiga: ['Girgis', 'Boutros', 'Hanna', 'Mikhail', 'Wadih', 'Nagib', 'Shenouda', 'Morcos', 'Habib', 'Tadros'],
          meio: ['Mina', 'Magdy', 'George', 'Maged', 'Ramy', 'Peter', 'Nader', 'Samir', 'Emad', 'Michael'],
          nova: ['Mina', 'Kyrillos', 'Fady', 'Marcos', 'Youssef', 'David', 'Karas', 'Philopateer', 'Andrew', 'Beshoy']
        },
        fem: {
          antiga: ['Marie', 'Angele', 'Demiana', 'Fayza', 'Mary', 'Isis', 'Teresa', 'Matilda'],
          meio: ['Mariana', 'Nermine', 'Mary', 'Irene', 'Christine', 'Marina', 'Sandra', 'Nancy'],
          nova: ['Marina', 'Verina', 'Julia', 'Karin', 'Maria', 'Demiana', 'Youstina', 'Mirna']
        },
        sobrenomes: ['Girgis', 'Boutros', 'Hanna', 'Mikhail', 'Ghali', 'Tadros', 'Morcos', 'Shenouda', 'Wassef', 'Iskander', 'Bishara', 'Sawiris', 'Youssef', 'Guirguis', 'Fanous', 'Makram']
      }
    ]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Egypt, Individual (revisão de 17/8/2026): faixas, 11% do empregado, tetos por ano, mínimo de 7.000 EGP.',
    'Constituição de 2014 (emenda de 2019); Lei 127/1980 (serviço militar); Lei 77/1943 e Lei 71/1946 (sucessões e testamentos).',
    'CAPMAS — pobreza de 29,7% (2019/20).',
    'Temporada 2026–27 da Egyptian Premier League (clubes e cidades).'
  ]
};

export const PAISES_DA_ASIA_OCIDENTAL: PerfilDePais[] = [ARABIA_SAUDITA, EMIRADOS, CATAR, ISRAEL, TURQUIA, IRA, IRAQUE];
