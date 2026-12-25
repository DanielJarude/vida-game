/**
 * VIDA 68 · EUROPA, TERCEIRA LEVA — Rússia, Grécia, Croácia, Suíça, Suécia e Noruega.
 * Convenções de `europa.ts`; fontes e o que NÃO foi conferido em `docs/notas/FONTES-PAISES-EUROPA-68.md`.
 * Rússia e Grécia: a lista guarda o sobrenome masculino; `flexao` faz o feminino (Ivanov/Ivanova, Papadopoulos/Papadopoulou).
 */
import type { PerfilDePais } from '../tipos';

export const RUSSIA: PerfilDePais = {
  id: 'RU',
  regras: { semCasamentoIgualitario: 'A Constituição russa define o casamento como a união de um homem e uma mulher, e a militância pela causa é crime desde 2023.', escolaObrigatoriaAte: 17, direcao: { plena: 18, autoescolaObrigatoria: true } },
  gentilico: ['russo', 'russa'],
  idiomas: ['russo'],
  divisao: {
    tipo: ['divisão federal', 'divisões federais'],
    lista: [
      { codigo: 'MOW', nome: 'Moscou', custo: 1.35, salario: 1.5 },
      { codigo: 'SPE', nome: 'São Petersburgo', custo: 1.18, salario: 1.2 },
      { codigo: 'TA', nome: 'Tartaristão', custo: 0.96, salario: 0.97 },
      { codigo: 'SVE', nome: 'Sverdlovsk', custo: 0.95, salario: 0.98 },
      { codigo: 'NVS', nome: 'Novosibirsk', custo: 0.94, salario: 0.96 },
      { codigo: 'KDA', nome: 'Krasnodar', custo: 1, salario: 0.92 },
      { codigo: 'ROS', nome: 'Rostov', custo: 0.88, salario: 0.86 },
      { codigo: 'SAM', nome: 'Samara', custo: 0.88, salario: 0.88 },
      { codigo: 'VOR', nome: 'Voronej', custo: 0.86, salario: 0.86 },
      { codigo: 'ORE', nome: 'Oremburgo', custo: 0.82, salario: 0.82 },
      { codigo: 'KGD', nome: 'Kaliningrado', custo: 0.95, salario: 0.87 },
      { codigo: 'DA', nome: 'Daguestão', custo: 0.78, salario: 0.66 },
      { codigo: 'CE', nome: 'Tchetchênia', custo: 0.76, salario: 0.64 },
      { codigo: 'PRI', nome: 'Primorie', custo: 1.08, salario: 1.08 }
    ]
  },
  cidades: [
    ['Moscou', 'MOW', 'metropole', 'capital|sede'],
    ['São Petersburgo', 'SPE', 'metropole', 'sede|litoral'],
    ['Novosibirsk', 'NVS', 'metropole', 'sede'],
    ['Ecaterimburgo', 'SVE', 'metropole', 'sede'],
    ['Kazan', 'TA', 'capital', 'sede'],
    ['Krasnodar', 'KDA', 'capital', 'sede'],
    ['Sóchi', 'KDA', 'polo', 'litoral'],
    ['Rostov do Don', 'ROS', 'capital', 'sede'],
    ['Samara', 'SAM', 'capital', 'sede'],
    ['Togliatti', 'SAM', 'polo'],
    ['Voronej', 'VOR', 'capital', 'sede'],
    ['Oremburgo', 'ORE', 'polo', 'sede'],
    ['Kaliningrado', 'KGD', 'polo', 'sede|litoral'],
    ['Makhachkala', 'DA', 'polo', 'sede|litoral'],
    ['Grózni', 'CE', 'polo', 'sede'],
    ['Vladivostok', 'PRI', 'polo', 'sede|litoral']
  ],
  economia: {
    classes: { vulneravel: 11, trabalhadora: 36, media_baixa: 27, media: 20, alta: 6 },
    moradia: 0.95,
    salarioMinimo: 19242, // o de 2024, ano da paridade do catálogo; em 2026, 27.093
    informalidade: 0.18, inflacao: 0.06, volatilidade: 1.05, tributoImportados: 1.3
  },
  trabalho: {
    mesesPagos: 12,
    contribuicao: { aliquota: [0, 0], teto: 230000 }, // só o empregador contribui
    impostoRenda: { isencao: 0, aliquota: 0.13 }, // 13% na 1ª faixa (até 2,4 milhões de rublos por ano desde 2025)
    rescisao: { nome: 'indenização por redução de quadro', mesesPorAno: 0.2 },
    seguroDesemprego: { meses: 6, reposicao: 0.3 },
    previdencia: { idade: [65, 60], anos: [15, 15], reposicao: 0.35, nome: 'o Fundo Social' }, // transição até 2028: 64,5 e 59,5 em 2026
    concurso: true, contratoFormal: 'contrato de trabalho registrado'
  },
  educacao: {
    etapas: { fundamental: 'escola primária e básica', medio: 'escola secundária', serieMedio: 'ano', publica: { creche: 'o jardim de infância público', fundamental: 'a escola pública', medio: 'a escola pública' } },
    ingresso: 'exame_nacional', exame: { nome: 'Exame Estatal Unificado (EGE)', artigo: 'o' }, publicaCobra: 0.3, // há vagas pagas pelo Estado e vagas pagas pelo aluno
    cotas: false, privadaComum: false, notas: { max: 5, aprovacao: 3, casas: 0 }
  },
  politica: {
    sistema: 'república presidencialista; o presidente concentra o poder e a oposição quase não disputa',
    cargos: {
      vereador: { titulo: ['deputado municipal', 'deputada municipal'], anos: 5, idade: 18, casa: 'a Duma municipal' },
      deputado_estadual: { titulo: ['deputado regional', 'deputada regional'], anos: 5, idade: 21, casa: 'a Duma regional' },
      deputado_federal: { titulo: ['deputado da Duma', 'deputada da Duma'], anos: 5, idade: 21, casa: 'a Duma Federal' }
    },
    eleicoes: { local: [2028, 5], geral: [2026, 5] }, mes: 9, obrigatorio: false, partidosReais: false
  },
  militar: {
    // Lei 53-FZ, art. 38.
    // Homens de 18 a 30 anos, 12 meses. Boa parte escapa por estudo ou saúde: a chance é do jogo.
    servico: 'obrigatorio', duracao: [{ meses: 24 }, { desde: [2007, 1], meses: 18 }, { desde: [2008, 1], meses: 12 }], convocacao: [0.85, 0.4], idade: 18,
    forcas: { exercito: 'as Forças Terrestres da Rússia', marinha: 'a Marinha da Rússia', aeronautica: 'as Forças Aeroespaciais da Rússia' },
    policia: 'a polícia do Ministério do Interior'
  },
  esporte: {
    popularidade: { futebol: 1.2, volei: 1.1, basquete: 0.95, natacao: 1.05, atletismo: 0.95, lutas: 1.5, tenis: 1.05 },
    // Os clubes e a seleção estão fora das competições da UEFA e da FIFA desde fevereiro de 2022; o jogo não modela a suspensão.
    divisoes: ['Terceira Liga russa', 'Segunda Liga russa', 'Primeira Liga russa', 'Premier Liga russa'],
    acesso: { troca: [2, 2, 2] },
    clubes: [
      { nome: 'Zenit', artigo: 'o', porte: 'grande', cidade: 'São Petersburgo' },
      { nome: 'Spartak Moscou', artigo: 'o', porte: 'grande', cidade: 'Moscou' },
      { nome: 'CSKA Moscou', artigo: 'o', porte: 'grande', cidade: 'Moscou' },
      { nome: 'FC Krasnodar', artigo: 'o', porte: 'grande', cidade: 'Krasnodar' },
      { nome: 'Lokomotiv Moscou', artigo: 'o', porte: 'tradicional', cidade: 'Moscou' },
      { nome: 'Dínamo de Moscou', artigo: 'o', porte: 'tradicional', cidade: 'Moscou' },
      { nome: 'Rubin Kazan', artigo: 'o', porte: 'tradicional', cidade: 'Kazan' },
      { nome: 'FC Rostov', artigo: 'o', porte: 'tradicional', cidade: 'Rostov do Don' },
      { nome: 'Krylia Sovetov', artigo: 'o', porte: 'tradicional', cidade: 'Samara' },
      { nome: 'Akhmat', artigo: 'o', porte: 'regional', cidade: 'Grózni' },
      { nome: 'Baltika', artigo: 'o', porte: 'regional', cidade: 'Kaliningrado' },
      { nome: 'FC Orenburg', artigo: 'o', porte: 'regional', cidade: 'Oremburgo' },
      { nome: 'Fakel', artigo: 'o', porte: 'regional', cidade: 'Voronej' },
      { nome: 'Dínamo Makhachkala', artigo: 'o', porte: 'regional', cidade: 'Makhachkala' },
      { nome: 'Akron', artigo: 'o', porte: 'regional', cidade: 'Togliatti' },
      { nome: 'Rodina', artigo: 'o', porte: 'regional', cidade: 'Moscou' }
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o seguro médico obrigatório (OMS)', custoPlano: 0.5 },
  migracao: { blocos: [], abertura: 'seletiva' },
  sucessao: {
    // Código Civil, livro 3: cônjuge, filhos e pais dividem a primeira ordem; reserva de metade só a menores e incapazes.
    pais: 'RU', nome: 'Rússia', legitima: 0, necessarios: [], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.01, rotuloCusto: 'taxa do cartório', vacancia: 'o Estado'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'ru', peso: 100, sobrenome: 'um', flexao: 'ru',
      masc: {
        antiga: ['Nikolai', 'Ivan', 'Vladimir', 'Viktor', 'Anatoli', 'Boris', 'Yuri', 'Gennadi', 'Valentin', 'Leonid', 'Vasili', 'Mikhail', 'Piotr', 'Valeri', 'Evgeni', 'Lev'],
        meio: ['Aleksandr', 'Sergei', 'Andrei', 'Dmitri', 'Aleksei', 'Igor', 'Oleg', 'Maksim', 'Denis', 'Roman', 'Pavel', 'Anton', 'Ilia', 'Konstantin', 'Ruslan', 'Vadim'],
        nova: ['Mikhail', 'Aleksandr', 'Maksim', 'Matvei', 'Artiom', 'Mark', 'Lev', 'Timofei', 'Ivan', 'Kirill', 'Daniil', 'Miron', 'Egor', 'Fiodor', 'Roman', 'Stepan']
      },
      fem: {
        antiga: ['Valentina', 'Galina', 'Nina', 'Lyudmila', 'Tamara', 'Nadejda', 'Raisa', 'Zinaida', 'Liubov', 'Vera', 'Antonina', 'Lidia', 'Klavdia', 'Zoia', 'Maria', 'Rimma'],
        meio: ['Elena', 'Olga', 'Natalia', 'Tatiana', 'Irina', 'Svetlana', 'Anna', 'Ekaterina', 'Marina', 'Iulia', 'Oksana', 'Anastasia', 'Larisa', 'Ksenia', 'Daria', 'Alina'],
        nova: ['Sofia', 'Maria', 'Anna', 'Eva', 'Viktoria', 'Vasilisa', 'Alisa', 'Polina', 'Varvara', 'Ksenia', 'Milana', 'Daria', 'Arina', 'Kira', 'Vera', 'Stefania']
      },
      sobrenomes: ['Ivanov', 'Ivanov', 'Smirnov', 'Smirnov', 'Kuznetsov', 'Popov', 'Vasiliev', 'Petrov', 'Sokolov', 'Mikhailov', 'Novikov', 'Fiodorov', 'Morozov', 'Volkov', 'Alekseev', 'Lebedev', 'Semionov', 'Egorov', 'Pavlov', 'Kozlov', 'Stepanov', 'Nikolaev', 'Orlov', 'Andreev', 'Makarov', 'Nikitin', 'Zakharov', 'Zaitsev', 'Soloviov', 'Borisov', 'Kiseliov', 'Belov', 'Ilyin', 'Kovalevsky']
    }]
  },
  fontes: [
    'Temporada 2026–27 da Premier Liga russa (clubes e cidades). Serviço militar: 12 meses, homens de 18 a 30 anos.',
    'Lei da cidadania: em regra 5 anos de residência, idioma e renda. Salário mínimo de 2026: 27.093 rublos.',
    'Incerto: a página de impostos da PwC não estava disponível; os 13% são de conhecimento geral.'
  ]
};

export const GRECIA: PerfilDePais = {
  id: 'GR',
  regras: { trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, direcao: { provisoria: { idade: 17, nome: 'carteira acompanhada' }, plena: 18, autoescolaObrigatoria: true } },
  gentilico: ['grego', 'grega'],
  idiomas: ['grego'],
  divisao: {
    tipo: ['região', 'regiões'],
    lista: [
      { codigo: 'AT', nome: 'Ática', custo: 1.12, salario: 1.14 },
      { codigo: 'MC', nome: 'Macedônia Central', custo: 0.96, salario: 0.93 },
      { codigo: 'KR', nome: 'Creta', custo: 1, salario: 0.9 },
      { codigo: 'TH', nome: 'Tessália', custo: 0.88, salario: 0.88 },
      { codigo: 'DE', nome: 'Grécia Ocidental', custo: 0.88, salario: 0.86 },
      { codigo: 'PE', nome: 'Peloponeso', custo: 0.88, salario: 0.87 },
      { codigo: 'ST', nome: 'Grécia Central', custo: 0.86, salario: 0.9 },
      { codigo: 'NA', nome: 'Egeu Meridional', custo: 1.15, salario: 0.95 }
    ]
  },
  cidades: [
    ['Atenas', 'AT', 'metropole', 'capital|sede|litoral'],
    ['Salônica', 'MC', 'metropole', 'sede|litoral'],
    ['Pireu', 'AT', 'metropolitana', 'litoral|metro:Atenas'],
    ['Heraclião', 'KR', 'capital', 'sede|litoral'],
    ['Patras', 'DE', 'polo', 'sede|litoral'],
    ['Vólos', 'TH', 'polo', 'litoral'],
    ['Lárissa', 'TH', 'polo', 'sede'],
    ['Trípoli', 'PE', 'pequena', 'sede'],
    ['Kalamata', 'PE', 'pequena', 'litoral'],
    ['Agrínio', 'DE', 'pequena'],
    ['Livadiá', 'ST', 'pequena'],
    ['Rodes', 'NA', 'pequena', 'litoral']
  ],
  economia: {
    classes: { vulneravel: 11, trabalhadora: 34, media_baixa: 28, media: 21, alta: 6 },
    moradia: 1.1, salarioMinimo: 880, // o de abril de 2025; pago 14 vezes por ano
    informalidade: 0.13, inflacao: 0.025, volatilidade: 0.9, tributoImportados: 1.1
  },
  trabalho: {
    mesesPagos: 14,
    contribuicao: { aliquota: [0.1337, 0.1337], teto: 7761.94 },
    impostoRenda: { isencao: 720, aliquota: 0.2 }, // 9% até 10.000 EUR, 20% até 20.000, 26% até 30.000, com crédito que zera os mais baixos
    rescisao: { nome: 'indenização por demissão', mesesPorAno: 0.4 },
    seguroDesemprego: { meses: 12, reposicao: 0.4 },
    previdencia: { idade: [67, 67], anos: [15, 15], reposicao: 0.6, nome: 'o e-EFKA' },
    concurso: true, contratoFormal: 'contrato por tempo indeterminado'
  },
  educacao: {
    etapas: { fundamental: 'dimotikó e gymnásio', medio: 'liceu', serieMedio: 'ano', publica: { creche: 'o jardim de infância público', fundamental: 'a escola pública', medio: 'o liceu público' } },
    ingresso: 'exame_nacional', exame: { nome: 'exame pan-helênico', artigo: 'o' }, publicaCobra: 0, cotas: false, privadaComum: true, notas: { max: 20, aprovacao: 10, casas: 0 }
  },
  politica: {
    sistema: 'república parlamentarista; o primeiro-ministro sai da maioria no Parlamento',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 5, idade: 18, casa: 'o Conselho Municipal' },
      prefeito: { titulo: ['prefeito', 'prefeita'], anos: 5, idade: 21, casa: 'a Prefeitura' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 25, casa: 'o Parlamento Helênico' }
    },
    eleicoes: { local: [2028, 5], geral: [2027, 4] }, mes: 6, obrigatorio: true, partidosReais: false // obrigatório na Constituição, sem punição na prática
  },
  militar: {
    servico: 'obrigatorio', duracao: [{ meses: 9 }, { desde: [2021, 5], meses: 12 }], convocacao: [0.97, 0.8], idade: 19,
    forcas: { exercito: 'o Exército Helênico', marinha: 'a Marinha Helênica', aeronautica: 'a Força Aérea Helênica' },
    policia: 'a Polícia Helênica'
  },
  esporte: {
    popularidade: { futebol: 1.35, volei: 0.95, basquete: 1.45, natacao: 1.0, atletismo: 1.0, lutas: 0.9, tenis: 1.0 },
    divisoes: ['liga regional grega', 'Gamma Ethniki', 'Super League 2', 'Super League grega'],
    acesso: { troca: [2, 2, 2] },
    clubes: [
      { nome: 'Olympiacos', artigo: 'o', porte: 'grande', cidade: 'Pireu' },
      { nome: 'Panathinaikos', artigo: 'o', porte: 'grande', cidade: 'Atenas' },
      { nome: 'AEK Atenas', artigo: 'o', porte: 'grande', cidade: 'Atenas' },
      { nome: 'PAOK', artigo: 'o', porte: 'grande', cidade: 'Salônica' },
      { nome: 'Aris', artigo: 'o', porte: 'tradicional', cidade: 'Salônica' },
      { nome: 'OFI', artigo: 'o', porte: 'tradicional', cidade: 'Heraclião' },
      { nome: 'Iraklis', artigo: 'o', porte: 'tradicional', cidade: 'Salônica' },
      { nome: 'Asteras Tripolis', artigo: 'o', porte: 'regional', cidade: 'Trípoli' },
      { nome: 'Atromitos', artigo: 'o', porte: 'regional', cidade: 'Atenas' },
      { nome: 'Kifisia', artigo: 'o', porte: 'regional', cidade: 'Atenas' },
      { nome: 'Kalamata FC', artigo: 'o', porte: 'regional', cidade: 'Kalamata' },
      { nome: 'Levadiakos', artigo: 'o', porte: 'regional', cidade: 'Livadiá' },
      { nome: 'Panetolikos', artigo: 'o', porte: 'regional', cidade: 'Agrínio' },
      { nome: 'Volos', artigo: 'o', porte: 'regional', cidade: 'Vólos' }
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o Sistema Nacional de Saúde (ESY)', custoPlano: 0.6 },
  migracao: { blocos: ['ue'], abertura: 'seletiva' },
  sucessao: {
    // Código Civil: cônjuge um quarto, filhos o resto; a reserva é metade da parte legal.
    pais: 'GR', nome: 'Grécia', legitima: 1 / 2, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: false, custoTransmissao: 0.02, rotuloCusto: 'imposto sobre herança (com isenção alta na família) e cadastro', vacancia: 'o Estado'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      // Os nomes passam de avô para neto: as gerações se parecem.
      id: 'gr', peso: 100, sobrenome: 'um', flexao: 'gr',
      masc: {
        antiga: ['Georgios', 'Ioannis', 'Konstantinos', 'Dimitrios', 'Nikolaos', 'Panagiotis', 'Vasilios', 'Christos', 'Athanasios', 'Michail', 'Evangelos', 'Spyridon', 'Stavros', 'Anastasios', 'Theodoros', 'Ilias'],
        meio: ['Giorgos', 'Giannis', 'Kostas', 'Dimitris', 'Nikos', 'Panagiotis', 'Vasilis', 'Christos', 'Thanasis', 'Michalis', 'Alexandros', 'Spyros', 'Stelios', 'Petros', 'Apostolos', 'Manolis'],
        nova: ['Giorgos', 'Konstantinos', 'Dimitris', 'Nikos', 'Alexandros', 'Panagiotis', 'Iasonas', 'Orestis', 'Filippos', 'Angelos', 'Rafail', 'Achilleas', 'Marios', 'Odysseas', 'Stefanos', 'Ektoras']
      },
      fem: {
        antiga: ['Maria', 'Eleni', 'Aikaterini', 'Vasiliki', 'Georgia', 'Sofia', 'Anastasia', 'Evangelia', 'Panagiota', 'Dimitra', 'Paraskevi', 'Despina', 'Kalliopi', 'Fotini', 'Chrysoula', 'Stavroula'],
        meio: ['Maria', 'Eleni', 'Katerina', 'Vaso', 'Georgia', 'Sofia', 'Ioanna', 'Dimitra', 'Angeliki', 'Christina', 'Alexandra', 'Konstantina', 'Irini', 'Evi', 'Natasa', 'Anna'],
        nova: ['Maria', 'Eleni', 'Ioanna', 'Danai', 'Anastasia', 'Sofia', 'Melina', 'Nefeli', 'Ariadni', 'Artemis', 'Myrto', 'Despina', 'Filippa', 'Konstantina', 'Iris', 'Electra']
      },
      sobrenomes: ['Papadopoulos', 'Papadopoulos', 'Vlachos', 'Angelopoulos', 'Nikolaidis', 'Georgiadis', 'Petridis', 'Athanasiadis', 'Dimitriadis', 'Pappas', 'Karagiannis', 'Vasilopoulos', 'Makris', 'Samaras', 'Papadakis', 'Konstantinidis', 'Economopoulos', 'Panagopoulos', 'Theodoropoulos', 'Kritikos', 'Manolakis', 'Alexopoulos', 'Christodoulakis', 'Stavridis', 'Mavridis', 'Galanis', 'Raptis', 'Koutsos', 'Antonopoulos', 'Lambrakis']
    }]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Greece, Individual (revisão de 8/9/2026): tabela de imposto, contribuição de 13,37% e teto de 7.761,94 EUR.',
    'Temporada 2026–27 da Super League (clubes e cidades). Serviço militar: homens a partir dos 19, 12 meses desde maio de 2021.',
    'Lei da nacionalidade: 7 anos de residência; dupla permitida. Aposentadoria aos 67.'
  ]
};

export const CROACIA: PerfilDePais = {
  id: 'HR',
  regras: { semCasamentoIgualitario: 'A Constituição croata define o casamento como a união de um homem e uma mulher. Desde 2014 existe a união de vida registrada.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, direcao: { provisoria: { idade: 17, nome: 'carteira acompanhada' }, plena: 18, autoescolaObrigatoria: true } },
  gentilico: ['croata', 'croata'],
  idiomas: ['croata'],
  divisao: {
    tipo: ['condado', 'condados'],
    lista: [
      { codigo: 'ZG', nome: 'Zagreb', custo: 1.12, salario: 1.16 },
      { codigo: 'SD', nome: 'Split-Dalmácia', custo: 1.06, salario: 0.92 },
      { codigo: 'PG', nome: 'Primorje-Gorski Kotar', custo: 1.02, salario: 0.98 },
      { codigo: 'IS', nome: 'Ístria', custo: 1.04, salario: 0.96 },
      { codigo: 'OB', nome: 'Osijek-Baranja', custo: 0.82, salario: 0.86 },
      { codigo: 'VZ', nome: 'Varaždin', custo: 0.84, salario: 0.88 },
      { codigo: 'KK', nome: 'Koprivnica-Križevci', custo: 0.82, salario: 0.88 },
      { codigo: 'DN', nome: 'Dubrovnik-Neretva', custo: 1.18, salario: 0.96 },
      { codigo: 'ZD', nome: 'Zadar', custo: 1, salario: 0.9 }
    ]
  },
  cidades: [
    ['Zagreb', 'ZG', 'metropole', 'capital|sede'],
    ['Split', 'SD', 'capital', 'sede|litoral'],
    ['Rijeka', 'PG', 'capital', 'sede|litoral'],
    ['Osijek', 'OB', 'polo', 'sede'],
    ['Zadar', 'ZD', 'polo', 'sede|litoral'],
    ['Pula', 'IS', 'polo', 'litoral'],
    ['Velika Gorica', 'ZG', 'metropolitana', 'metro:Zagreb'],
    ['Varaždin', 'VZ', 'pequena', 'sede'],
    ['Koprivnica', 'KK', 'pequena', 'sede'],
    ['Dubrovnik', 'DN', 'pequena', 'sede|litoral']
  ],
  economia: {
    classes: { vulneravel: 9, trabalhadora: 34, media_baixa: 29, media: 22, alta: 6 },
    moradia: 1.0, salarioMinimo: 1050, informalidade: 0.09, inflacao: 0.03, volatilidade: 0.6, tributoImportados: 1.02
  },
  trabalho: {
    mesesPagos: 12,
    contribuicao: { aliquota: [0.2, 0.2], teto: 11958 },
    impostoRenda: { isencao: 750, aliquota: 0.2 }, // cada município escolhe a sua, de 15% a 23% na 1ª faixa
    rescisao: { nome: 'indenização por dispensa', mesesPorAno: 0.33 },
    seguroDesemprego: { meses: 9, reposicao: 0.5 },
    previdencia: { idade: [65, 65], anos: [15, 15], reposicao: 0.4, nome: 'o HZMO' }, // mulheres: 64 em 2026, 65 em 2030
    concurso: true, contratoFormal: 'contrato por tempo indeterminado'
  },
  educacao: {
    etapas: { fundamental: 'escola básica (oito anos)', medio: 'ginásio ou escola técnica', serieMedio: 'ano', publica: { creche: 'a creche municipal', fundamental: 'a escola básica pública', medio: 'a escola secundária pública' } },
    ingresso: 'exame_nacional', exame: { nome: 'Matura estatal', artigo: 'a' }, publicaCobra: 0.05, cotas: false, privadaComum: false, notas: { max: 5, aprovacao: 2, casas: 0 }
  },
  politica: {
    sistema: 'república parlamentarista; o primeiro-ministro sai da maioria no Sabor',
    cargos: {
      vereador: { titulo: ['vereador', 'vereadora'], anos: 4, idade: 18, casa: 'o Conselho Municipal' },
      prefeito: { titulo: ['prefeito', 'prefeita'], anos: 4, idade: 18, casa: 'a Prefeitura' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 18, casa: 'o Sabor' }
    },
    eleicoes: { local: [2029, 4], geral: [2028, 4] }, mes: 5, obrigatorio: false, partidosReais: false
  },
  militar: {
    servico: 'obrigatorio', duracao: [{ meses: 2 }], convocacao: [0.95, 0.7], idade: 19,
    alistamento: {
      masculino: 'O treinamento militar básico voltou depois de quase duas décadas suspenso: dois meses de quartel, ou o serviço civil para quem objeta. Na mesa do exame, uma pergunta: você quer servir?',
      feminino: 'Para as mulheres, o treinamento militar é voluntário. O centro recebe inscrições.',
      dispensa: ['A carta com a dispensa chegou pelo correio, dobrada em três.', 'Foi dispensado do treinamento militar.']
    },
    forcas: { exercito: 'o Exército da Croácia', marinha: 'a Marinha da Croácia', aeronautica: 'a Força Aérea da Croácia' },
    policia: 'a Polícia croata', femininoDesde: 1991
  },
  esporte: {
    popularidade: { futebol: 1.45, volei: 0.85, basquete: 1.1, natacao: 1.05, atletismo: 0.9, lutas: 1.05, tenis: 1.1 },
    divisoes: ['Terceira NL', 'Segunda NL', 'Primeira NL', 'HNL'],
    acesso: { troca: [1, 1, 1] },
    clubes: [
      { nome: 'Dinamo Zagreb', artigo: 'o', porte: 'grande', cidade: 'Zagreb' },
      { nome: 'Hajduk Split', artigo: 'o', porte: 'grande', cidade: 'Split' },
      { nome: 'HNK Rijeka', artigo: 'o', porte: 'grande', cidade: 'Rijeka' },
      { nome: 'NK Osijek', artigo: 'o', porte: 'tradicional', cidade: 'Osijek' },
      { nome: 'Lokomotiva', artigo: 'a', porte: 'tradicional', cidade: 'Zagreb' },
      { nome: 'Slaven Belupo', artigo: 'o', porte: 'tradicional', cidade: 'Koprivnica' },
      { nome: 'Istra 1961', artigo: 'o', porte: 'regional', cidade: 'Pula' },
      { nome: 'NK Varaždin', artigo: 'o', porte: 'regional', cidade: 'Varaždin' },
      { nome: 'Gorica', artigo: 'o', porte: 'regional', cidade: 'Velika Gorica' },
      { nome: 'Rudeš', artigo: 'o', porte: 'regional', cidade: 'Zagreb' }
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o HZZO (seguro-saúde público)', custoPlano: 0.4 },
  migracao: { blocos: ['ue'], abertura: 'seletiva' },
  sucessao: {
    pais: 'HR', nome: 'Croácia', legitima: 1 / 2, necessarios: ['descendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.01, rotuloCusto: 'inventário no cartório (a família próxima é isenta)', vacancia: 'o município'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'hr', peso: 100, sobrenome: 'um',
      masc: {
        antiga: ['Ivan', 'Josip', 'Stjepan', 'Marijan', 'Franjo', 'Ante', 'Zvonimir', 'Dragutin', 'Mate', 'Nikola', 'Vladimir', 'Mirko', 'Branko', 'Željko', 'Zlatko', 'Milan'],
        meio: ['Marko', 'Tomislav', 'Mario', 'Goran', 'Davor', 'Hrvoje', 'Igor', 'Damir', 'Krešimir', 'Zoran', 'Robert', 'Dario', 'Ivica', 'Domagoj', 'Kristijan', 'Boris'],
        nova: ['Luka', 'David', 'Jakov', 'Ivan', 'Petar', 'Filip', 'Mateo', 'Roko', 'Niko', 'Fran', 'Toma', 'Noa', 'Borna', 'Josip', 'Leon', 'Vito']
      },
      fem: {
        antiga: ['Marija', 'Ana', 'Katica', 'Ljubica', 'Nada', 'Kata', 'Ankica', 'Vesna', 'Dragica', 'Jasna', 'Ivanka', 'Slavica', 'Milka', 'Štefica', 'Barica', 'Zdenka'],
        meio: ['Ivana', 'Marina', 'Snježana', 'Sanja', 'Martina', 'Jelena', 'Petra', 'Maja', 'Tanja', 'Andrea', 'Kristina', 'Josipa', 'Lidija', 'Tea', 'Ivona', 'Mirela'],
        nova: ['Mia', 'Nika', 'Rita', 'Ema', 'Mila', 'Marta', 'Eva', 'Lucija', 'Lana', 'Sara', 'Dora', 'Ana', 'Tena', 'Franka', 'Klara', 'Lara']
      },
      sobrenomes: ['Horvat', 'Horvat', 'Kovačević', 'Babić', 'Marić', 'Jurić', 'Novak', 'Kovačić', 'Knežević', 'Vuković', 'Marković', 'Petrović', 'Matić', 'Tomić', 'Pavlović', 'Kovač', 'Božić', 'Blažević', 'Grgić', 'Perić', 'Radić', 'Filipović', 'Šarić', 'Lovrić', 'Vidović', 'Perković', 'Popović', 'Bošnjak', 'Jukić', 'Barišić']
    }]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Croatia, Individual (revisão de 27/8/2026): faixas por município, contribuição de 20% com teto de 11.958 EUR.',
    'Temporada 2026–27 da HNL (clubes e cidades). Lei da cidadania: 8 anos de residência.',
    'Volta do serviço militar obrigatório: confirmada na fonte; a duração de dois meses é de conhecimento geral. O jogo usa um ano para todos os países.'
  ]
};

export const SUICA: PerfilDePais = {
  id: 'CH',
  regras: { trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, direcao: { aprendiz: { idade: 17, nome: 'licença de aprendiz' }, plena: 18, autoescolaObrigatoria: false } },
  gentilico: ['suíço', 'suíça'],
  idiomas: ['alemão', 'francês', 'italiano', 'romanche'],
  divisao: {
    tipo: ['cantão', 'cantões'],
    lista: [
      { codigo: 'ZH', nome: 'Zurique', custo: 1.14, salario: 1.14 },
      { codigo: 'GE', nome: 'Genebra', custo: 1.15, salario: 1.08 },
      { codigo: 'BS', nome: 'Basileia-Cidade', custo: 1.02, salario: 1.12 },
      { codigo: 'BE', nome: 'Berna', custo: 0.94, salario: 0.96 },
      { codigo: 'VD', nome: 'Vaud', custo: 1.04, salario: 0.98 },
      { codigo: 'LU', nome: 'Lucerna', custo: 0.98, salario: 0.96 },
      { codigo: 'SG', nome: 'São Galo', custo: 0.9, salario: 0.93 },
      { codigo: 'TI', nome: 'Ticino', custo: 0.9, salario: 0.82 },
      { codigo: 'VS', nome: 'Valais', custo: 0.88, salario: 0.9 }
    ]
  },
  cidades: [
    ['Zurique', 'ZH', 'metropole', 'sede'],
    ['Genebra', 'GE', 'metropole', 'sede'],
    ['Berna', 'BE', 'capital', 'capital|sede'],
    ['Basileia', 'BS', 'capital', 'sede'],
    ['Lausanne', 'VD', 'capital', 'sede'],
    ['Winterthur', 'ZH', 'metropolitana', 'metro:Zurique'],
    ['Lucerna', 'LU', 'polo', 'sede'],
    ['São Galo', 'SG', 'polo', 'sede'],
    ['Lugano', 'TI', 'polo'],
    ['Thun', 'BE', 'pequena'],
    ['Sion', 'VS', 'pequena', 'sede']
  ],
  economia: {
    classes: { vulneravel: 5, trabalhadora: 25, media_baixa: 27, media: 31, alta: 12 },
    moradia: 1.3,
    salarioMinimo: 4000, // não há mínimo nacional: ordem de grandeza dos pisos cantonais e dos acordos
    informalidade: 0.03, inflacao: 0.01, volatilidade: 0.35, tributoImportados: 1
  },
  trabalho: {
    mesesPagos: 13,
    contribuicao: { aliquota: [0.064, 0.064], teto: 1000000 }, // 5,3% sem teto e 1,1% de desemprego (este com teto)
    impostoRenda: { isencao: 2500, aliquota: 0.14 }, // federal, cantonal e municipal somados: varia muito de cantão a cantão
    rescisao: { nome: 'aviso prévio', mesesPorAno: 0.1 },
    seguroDesemprego: { meses: 18, reposicao: 0.7 },
    previdencia: { idade: [65, 65], anos: [44, 44], reposicao: 0.55, nome: 'a AVS, com o segundo pilar' },
    concurso: false, contratoFormal: 'contrato por tempo indeterminado'
  },
  educacao: {
    etapas: { fundamental: 'escola obrigatória', medio: 'ginásio ou aprendizagem', serieMedio: 'ano', publica: { creche: 'a creche (paga)', fundamental: 'a escola pública', medio: 'o ginásio público' } },
    ingresso: 'candidatura', exame: { nome: 'Maturité', artigo: 'a' }, publicaCobra: 0.06, cotas: false, privadaComum: false, notas: { max: 6, aprovacao: 4, casas: 1 }
  },
  politica: {
    sistema: 'república federal governada por sete conselheiros; o povo vota leis em plebiscito várias vezes por ano',
    cargos: {
      vereador: { titulo: ['conselheiro comunal', 'conselheira comunal'], anos: 4, idade: 18, casa: 'o Parlamento da cidade' },
      deputado_estadual: { titulo: ['deputado cantonal', 'deputada cantonal'], anos: 4, idade: 18, casa: 'o Grande Conselho' },
      deputado_federal: { titulo: ['conselheiro nacional', 'conselheira nacional'], anos: 4, idade: 18, casa: 'o Conselho Nacional' }
    },
    eleicoes: { local: [2028, 4], geral: [2027, 4] }, mes: 10, obrigatorio: false, partidosReais: false
  },
  militar: {
    // Escola de recrutas de 18 semanas; os seis cursos de três semanas dos anos seguintes não são modelados.
    servico: 'obrigatorio', duracao: [{ meses: 4 }], convocacao: [0.9, 0.65], idade: 19,
    alistamento: {
      masculino: 'Dois ou três dias no centro de recrutamento: exame, prova física, entrevista. Quem tem objeção de consciência pode pedir o serviço civil. A pergunta: você quer servir?',
      feminino: 'Para as mulheres, o serviço é voluntário, em qualquer função. O centro de recrutamento aceita inscrições.',
      dispensa: ['Não ficou com a farda: a proteção civil anotou o seu nome para outras tarefas.', 'Não foi incorporado ao Exército suíço.']
    },
    forcas: { exercito: 'o Exército suíço', marinha: 'a Companhia de Lanchas do Exército suíço', aeronautica: 'a Força Aérea suíça' }, // sem mar: a companhia patrulha os lagos
    policia: 'a polícia cantonal', femininoDesde: 1995
  },
  esporte: {
    popularidade: { futebol: 1.15, volei: 0.85, basquete: 0.75, natacao: 0.95, atletismo: 1.0, lutas: 1.0, tenis: 1.25 },
    divisoes: ['1ª Liga suíça', 'Promotion League', 'Challenge League', 'Super League suíça'],
    acesso: { troca: [1, 1, 1] },
    clubes: [
      { nome: 'FC Basel', artigo: 'o', porte: 'grande', cidade: 'Basileia' },
      { nome: 'Young Boys', artigo: 'o', porte: 'grande', cidade: 'Berna' },
      { nome: 'FC Zürich', artigo: 'o', porte: 'grande', cidade: 'Zurique' },
      { nome: 'Servette', artigo: 'o', porte: 'tradicional', cidade: 'Genebra' },
      { nome: 'Grasshopper', artigo: 'o', porte: 'tradicional', cidade: 'Zurique' },
      { nome: 'FC Lugano', artigo: 'o', porte: 'tradicional', cidade: 'Lugano' },
      { nome: 'FC St. Gallen', artigo: 'o', porte: 'tradicional', cidade: 'São Galo' },
      { nome: 'FC Luzern', artigo: 'o', porte: 'tradicional', cidade: 'Lucerna' },
      { nome: 'Lausanne-Sport', artigo: 'o', porte: 'regional', cidade: 'Lausanne' },
      { nome: 'FC Sion', artigo: 'o', porte: 'regional', cidade: 'Sion' },
      { nome: 'FC Thun', artigo: 'o', porte: 'regional', cidade: 'Thun' }
    ] // o Vaduz, de Liechtenstein, joga a liga suíça e ficou de fora por ser de outro país
  },
  saude: { sistema: 'seguro', redePublica: 'o hospital cantonal', custoPlano: 1.5 }, // seguro privado obrigatório para todos
  migracao: { blocos: ['ue'], abertura: 'seletiva' }, // fora da UE, com livre circulação de pessoas por acordo
  sucessao: {
    // Reforma de 2023: a reserva dos filhos é metade da parte legal, e a dos pais acabou.
    pais: 'CH', nome: 'Suíça', legitima: 1 / 2, necessarios: ['descendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [3 / 4, 3 / 4],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.01, rotuloCusto: 'custos cantonais (filhos e cônjuge quase sempre isentos)', vacancia: 'o cantão'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [
      {
        id: 'ch_alemao', peso: 68, divisoes: ['ZH', 'BS', 'BE', 'LU', 'SG'], sobrenome: 'um',
        masc: {
          antiga: ['Hans', 'Peter', 'Walter', 'Werner', 'Fritz', 'Ernst', 'Kurt', 'Rudolf', 'Heinz', 'Bruno', 'Urs', 'Paul'],
          meio: ['Daniel', 'Thomas', 'Markus', 'Martin', 'Beat', 'Reto', 'Stefan', 'Marco', 'Roger', 'Patrick', 'Michael', 'Adrian'],
          nova: ['Noah', 'Liam', 'Matteo', 'Luca', 'Leon', 'Elias', 'Leano', 'Nino', 'Finn', 'Levin', 'Nils', 'Julian']
        },
        fem: {
          antiga: ['Maria', 'Ruth', 'Elisabeth', 'Verena', 'Margrit', 'Rosmarie', 'Heidi', 'Erika', 'Ursula', 'Silvia', 'Hedwig', 'Trudi'],
          meio: ['Sandra', 'Claudia', 'Nicole', 'Barbara', 'Daniela', 'Andrea', 'Karin', 'Monika', 'Corinne', 'Simone', 'Regula', 'Priska'],
          nova: ['Mia', 'Emma', 'Lina', 'Elena', 'Sofia', 'Lea', 'Malea', 'Lia', 'Anna', 'Mila', 'Nora', 'Laura']
        },
        sobrenomes: ['Müller', 'Meier', 'Schmid', 'Keller', 'Weber', 'Huber', 'Schneider', 'Meyer', 'Steiner', 'Fischer', 'Gerber', 'Brunner', 'Baumann', 'Frei', 'Zimmermann', 'Moser', 'Widmer', 'Wyss', 'Graf', 'Roth', 'Baumgartner', 'Suter', 'Kaufmann', 'Bachmann']
      },
      {
        id: 'ch_frances', peso: 24, divisoes: ['GE', 'VD', 'VS'], sobrenome: 'um',
        masc: {
          antiga: ['Jean', 'Pierre', 'André', 'Michel', 'Claude', 'Roger', 'Marcel', 'René', 'Jacques', 'Georges'],
          meio: ['Philippe', 'Nicolas', 'Laurent', 'Olivier', 'David', 'Alexandre', 'Christophe', 'Sébastien', 'Yves', 'Vincent'],
          nova: ['Gabriel', 'Liam', 'Lucas', 'Noah', 'Arthur', 'Louis', 'Adam', 'Théo', 'Nathan', 'Maël']
        },
        fem: {
          antiga: ['Marie', 'Monique', 'Jacqueline', 'Denise', 'Anne-Marie', 'Josiane', 'Yvette', 'Suzanne', 'Simone', 'Liliane'],
          meio: ['Nathalie', 'Isabelle', 'Valérie', 'Sandrine', 'Catherine', 'Sophie', 'Céline', 'Caroline', 'Florence', 'Aline'],
          nova: ['Emma', 'Mia', 'Alice', 'Olivia', 'Léa', 'Chloé', 'Zoé', 'Eva', 'Louise', 'Camille']
        },
        sobrenomes: ['Favre', 'Rochat', 'Martin', 'Bonvin', 'Jaquet', 'Blanc', 'Rey', 'Chevalley', 'Monnier', 'Pittet', 'Girard', 'Dubois', 'Perret', 'Cretton', 'Fournier', 'Berset']
      },
      {
        id: 'ch_italiano', peso: 8, divisoes: ['TI'], sobrenome: 'um',
        masc: { antiga: ['Giovanni', 'Giuseppe', 'Carlo', 'Mario', 'Franco', 'Sergio', 'Renato', 'Aldo'], meio: ['Marco', 'Stefano', 'Andrea', 'Fabio', 'Davide', 'Luca', 'Paolo', 'Claudio'], nova: ['Leonardo', 'Gabriele', 'Matteo', 'Liam', 'Elia', 'Nathan', 'Tommaso', 'Leo'] },
        fem: { antiga: ['Maria', 'Anna', 'Carla', 'Rosa', 'Giuseppina', 'Franca', 'Teresa', 'Elda'], meio: ['Paola', 'Barbara', 'Sara', 'Elena', 'Monica', 'Laura', 'Francesca', 'Nadia'], nova: ['Sofia', 'Emma', 'Giulia', 'Mia', 'Aurora', 'Nina', 'Gioia', 'Matilde'] },
        sobrenomes: ['Bernasconi', 'Bianchi', 'Rossi', 'Fontana', 'Ferrari', 'Cereghetti', 'Pedrazzini', 'Crivelli', 'Martinelli', 'Poretti', 'Lepori', 'Galli']
      }
    ]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Switzerland, Individual (revisão de 1/7/2026): três níveis de imposto, 5,3% e 1,1% de contribuição.',
    'Temporada 2026–27 da Super League. Serviço militar masculino, mantido no referendo de 30/11/2025.',
    'Lei da nacionalidade: 10 anos de residência. Aposentadoria aos 65.'
  ]
};

export const SUECIA: PerfilDePais = {
  id: 'SE',
  regras: { trabalho: { minima: 16 }, escolaObrigatoriaAte: 16, direcao: { aprendiz: { idade: 16, nome: 'treino acompanhado' }, plena: 18, autoescolaObrigatoria: false }, vidaNoturna: 18 },
  gentilico: ['sueco', 'sueca'],
  idiomas: ['sueco'],
  divisao: {
    tipo: ['condado', 'condados'],
    lista: [
      { codigo: 'AB', nome: 'Estocolmo', custo: 1.18, salario: 1.14 },
      { codigo: 'O', nome: 'Västra Götaland', custo: 1.02, salario: 1.0 },
      { codigo: 'M', nome: 'Escânia', custo: 1.0, salario: 0.97 },
      { codigo: 'C', nome: 'Uppsala', custo: 1.02, salario: 0.99 },
      { codigo: 'U', nome: 'Västmanland', custo: 0.92, salario: 0.96 },
      { codigo: 'N', nome: 'Halland', custo: 0.95, salario: 0.96 },
      { codigo: 'H', nome: 'Kalmar', custo: 0.86, salario: 0.92 },
      { codigo: 'T', nome: 'Örebro', custo: 0.88, salario: 0.94 },
      { codigo: 'K', nome: 'Blekinge', custo: 0.84, salario: 0.92 },
      { codigo: 'BD', nome: 'Norrbotten', custo: 0.88, salario: 1.02 }
    ]
  },
  cidades: [
    ['Estocolmo', 'AB', 'metropole', 'capital|sede|litoral'],
    ['Gotemburgo', 'O', 'metropole', 'sede|litoral'],
    ['Malmö', 'M', 'capital', 'sede|litoral'],
    ['Solna', 'AB', 'metropolitana', 'metro:Estocolmo'],
    ['Uppsala', 'C', 'polo', 'sede'],
    ['Västerås', 'U', 'polo', 'sede'],
    ['Örebro', 'T', 'polo', 'sede'],
    ['Borås', 'O', 'polo'],
    ['Halmstad', 'N', 'polo', 'sede|litoral'],
    ['Kalmar', 'H', 'pequena', 'sede|litoral'],
    ['Luleå', 'BD', 'pequena', 'sede|litoral'],
    ['Hällevik', 'K', 'pequena', 'litoral'],
    ['Degerfors', 'T', 'pequena']
  ],
  economia: {
    classes: { vulneravel: 6, trabalhadora: 27, media_baixa: 29, media: 29, alta: 9 },
    moradia: 1.1,
    salarioMinimo: 25000, // não há mínimo em lei: ordem de grandeza dos pisos dos acordos coletivos
    informalidade: 0.04, inflacao: 0.02, volatilidade: 0.5, tributoImportados: 1
  },
  trabalho: {
    mesesPagos: 12,
    contribuicao: { aliquota: [0, 0], teto: 56087 }, // os 7% da pensão voltam inteiros como crédito
    impostoRenda: { isencao: 5000, aliquota: 0.3 }, // imposto municipal médio de 32%, menos o crédito do trabalho; mais 20% acima de 643.000 SEK
    rescisao: { nome: 'aviso prévio (até seis meses)', mesesPorAno: 0.3 },
    seguroDesemprego: { meses: 14, reposicao: 0.7 },
    previdencia: { idade: [67, 67], anos: [0, 0], reposicao: 0.55, nome: 'a pensão pública' },
    concurso: false, contratoFormal: 'emprego por tempo indeterminado'
  },
  educacao: {
    etapas: { fundamental: 'grundskola', medio: 'gymnasium', serieMedio: 'ano', publica: { creche: 'a förskola', fundamental: 'a grundskola municipal', medio: 'o gymnasium municipal' } },
    ingresso: 'candidatura', exame: { nome: 'Högskoleprovet', artigo: 'o' }, publicaCobra: 0, cotas: false, privadaComum: false, notas: { max: 20, aprovacao: 10, casas: 0 }
  },
  politica: {
    sistema: 'monarquia parlamentarista; o primeiro-ministro sai da maioria no Riksdag',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 4, idade: 18, casa: 'o Conselho Municipal' },
      deputado_estadual: { titulo: ['conselheiro regional', 'conselheira regional'], anos: 4, idade: 18, casa: 'o Conselho Regional' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 18, casa: 'o Riksdag' }
    },
    eleicoes: { local: [2026, 4], geral: [2026, 4] }, mes: 9, obrigatorio: false, partidosReais: false // tudo no mesmo domingo de setembro
  },
  militar: {
    // De 9 a 15 meses; 9 é o mais comum (Pliktverket).
    // Convocação de homens e mulheres desde 2017: poucos milhares por ano, escolhidos entre os mais aptos e motivados.
    servico: 'seletivo', duracao: [{ meses: 9 }], idade: 18, femininoObrigatorioDesde: 2017,
    alistamento: {
      masculino: 'O questionário chega para todo mundo no ano dos 18, homens e mulheres. Só uma parte vai ao exame, e menos gente ainda é chamada. Uma das perguntas: você quer servir?',
      feminino: 'O questionário chega para todo mundo no ano dos 18, homens e mulheres. Só uma parte vai ao exame, e menos gente ainda é chamada. Uma das perguntas: você quer servir?',
      dispensa: ['A resposta veio por carta: nenhuma chamada para o exame deste ano.', 'Respondeu ao questionário militar, e a convocação não veio.']
    },
    forcas: { exercito: 'o Exército sueco', marinha: 'a Marinha sueca', aeronautica: 'a Força Aérea sueca' },
    policia: 'a Polícia sueca', femininoDesde: 1980
  },
  esporte: {
    popularidade: { futebol: 1.2, volei: 0.75, basquete: 0.8, natacao: 1.1, atletismo: 1.15, lutas: 0.9, tenis: 1.05 },
    divisoes: ['Division 2', 'Ettan', 'Superettan', 'Allsvenskan'],
    acesso: { troca: [2, 2, 2] },
    clubes: [
      { nome: 'Malmö FF', artigo: 'o', porte: 'grande', cidade: 'Malmö' },
      { nome: 'AIK', artigo: 'o', porte: 'grande', cidade: 'Solna' },
      { nome: 'IFK Göteborg', artigo: 'o', porte: 'grande', cidade: 'Gotemburgo' },
      { nome: 'Djurgården', artigo: 'o', porte: 'grande', cidade: 'Estocolmo' },
      { nome: 'Hammarby', artigo: 'o', porte: 'tradicional', cidade: 'Estocolmo' },
      { nome: 'Elfsborg', artigo: 'o', porte: 'tradicional', cidade: 'Borås' },
      { nome: 'BK Häcken', artigo: 'o', porte: 'tradicional', cidade: 'Gotemburgo' },
      { nome: 'Kalmar FF', artigo: 'o', porte: 'tradicional', cidade: 'Kalmar' },
      { nome: 'Mjällby', artigo: 'o', porte: 'tradicional', cidade: 'Hällevik' },
      { nome: 'Halmstads BK', artigo: 'o', porte: 'regional', cidade: 'Halmstad' },
      { nome: 'GAIS', artigo: 'o', porte: 'regional', cidade: 'Gotemburgo' },
      { nome: 'Örgryte', artigo: 'o', porte: 'regional', cidade: 'Gotemburgo' },
      { nome: 'Sirius', artigo: 'o', porte: 'regional', cidade: 'Uppsala' },
      { nome: 'Brommapojkarna', artigo: 'o', porte: 'regional', cidade: 'Estocolmo' },
      { nome: 'Västerås SK', artigo: 'o', porte: 'regional', cidade: 'Västerås' },
      { nome: 'Degerfors IF', artigo: 'o', porte: 'regional', cidade: 'Degerfors' }
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o posto da região (vårdcentral)', custoPlano: 0.5 },
  migracao: { blocos: ['ue'], abertura: 'seletiva' },
  sucessao: {
    // Código das Sucessões: o cônjuge herda antes dos filhos comuns; a reserva dos filhos (laglott) é metade. Sem imposto desde 2005.
    pais: 'SE', nome: 'Suécia', legitima: 1 / 2, necessarios: ['descendentes'], conjugeComDescendentes: true, conjugeComAscendentes: [1, 1],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.005, rotuloCusto: 'inventário (não há imposto sobre herança)', vacancia: 'o Fundo Geral de Heranças'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'se', peso: 100, sobrenome: 'um',
      masc: {
        antiga: ['Lars', 'Karl', 'Anders', 'Per', 'Nils', 'Bengt', 'Sven', 'Bo', 'Gunnar', 'Åke', 'Göran', 'Lennart', 'Hans', 'Kjell', 'Rolf', 'Ingvar'],
        meio: ['Johan', 'Mikael', 'Fredrik', 'Magnus', 'Andreas', 'Daniel', 'Niklas', 'Peter', 'Marcus', 'Mattias', 'Henrik', 'Jonas', 'Stefan', 'Patrik', 'Robert', 'Christoffer'],
        nova: ['Noah', 'Hugo', 'William', 'Liam', 'Nils', 'Elias', 'Oliver', 'Adam', 'August', 'Sam', 'Lucas', 'Leo', 'Axel', 'Vincent', 'Arvid', 'Matteo']
      },
      fem: {
        antiga: ['Anna', 'Margareta', 'Karin', 'Birgitta', 'Kerstin', 'Ingrid', 'Inger', 'Gunilla', 'Barbro', 'Siv', 'Ulla', 'Britt', 'Marianne', 'Elsa', 'Gun', 'Solveig'],
        meio: ['Maria', 'Annika', 'Jenny', 'Sara', 'Malin', 'Johanna', 'Helena', 'Linda', 'Susanne', 'Åsa', 'Ulrika', 'Emma', 'Sofia', 'Camilla', 'Therese', 'Lena'],
        nova: ['Alma', 'Vera', 'Astrid', 'Selma', 'Alice', 'Maja', 'Freja', 'Elsa', 'Ebba', 'Wilma', 'Signe', 'Olivia', 'Lilly', 'Agnes', 'Saga', 'Ella']
      },
      sobrenomes: ['Andersson', 'Andersson', 'Johansson', 'Johansson', 'Karlsson', 'Nilsson', 'Eriksson', 'Larsson', 'Olsson', 'Persson', 'Svensson', 'Gustafsson', 'Pettersson', 'Jonsson', 'Jansson', 'Hansson', 'Bengtsson', 'Lindberg', 'Jakobsson', 'Magnusson', 'Lindström', 'Lindqvist', 'Lindgren', 'Berg', 'Axelsson', 'Bergström', 'Lundberg', 'Lind', 'Lundgren', 'Berglund', 'Fredriksson', 'Sandberg']
    }]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Sweden, Individual (revisão de 11/8/2026): 32% municipal, 20% acima de 643.000 SEK, sem imposto sobre herança.',
    'Temporada 2026 da Allsvenskan. Convocação de homens e mulheres desde 2017.',
    'Lei da cidadania: 8 anos no texto consultado.'
  ]
};

export const NORUEGA: PerfilDePais = {
  id: 'NO',
  regras: { trabalho: { minima: 15 }, escolaObrigatoriaAte: 16, direcao: { aprendiz: { idade: 16, nome: 'treino acompanhado' }, plena: 18, autoescolaObrigatoria: true } },
  gentilico: ['norueguês', 'norueguesa'],
  idiomas: ['norueguês', 'sami'],
  divisao: {
    tipo: ['condado', 'condados'],
    lista: [
      { codigo: '03', nome: 'Oslo', custo: 1.2, salario: 1.12 },
      { codigo: '32', nome: 'Akershus', custo: 1.08, salario: 1.06 },
      { codigo: '11', nome: 'Rogaland', custo: 1.0, salario: 1.08 },
      { codigo: '46', nome: 'Vestland', custo: 1.0, salario: 1.0 },
      { codigo: '50', nome: 'Trøndelag', custo: 0.96, salario: 0.96 },
      { codigo: '15', nome: 'Møre og Romsdal', custo: 0.88, salario: 0.97 },
      { codigo: '31', nome: 'Østfold', custo: 0.9, salario: 0.92 },
      { codigo: '34', nome: 'Innlandet', custo: 0.86, salario: 0.91 },
      { codigo: '39', nome: 'Vestfold', custo: 0.92, salario: 0.94 },
      { codigo: '42', nome: 'Agder', custo: 0.9, salario: 0.94 },
      { codigo: '18', nome: 'Nordland', custo: 0.88, salario: 0.94 },
      { codigo: '55', nome: 'Troms', custo: 0.94, salario: 0.96 }
    ]
  },
  cidades: [
    ['Oslo', '03', 'metropole', 'capital|sede|litoral'],
    ['Bergen', '46', 'capital', 'sede|litoral'],
    ['Trondheim', '50', 'capital', 'litoral'],
    ['Stavanger', '11', 'capital', 'sede|litoral'],
    ['Lillestrøm', '32', 'metropolitana', 'metro:Oslo'],
    ['Kristiansand', '42', 'polo', 'sede|litoral'],
    ['Fredrikstad', '31', 'polo', 'litoral'],
    ['Sarpsborg', '31', 'polo', 'sede'],
    ['Tromsø', '55', 'polo', 'sede|litoral'],
    ['Bodø', '18', 'polo', 'sede|litoral'],
    ['Ålesund', '15', 'polo', 'litoral'],
    ['Sandefjord', '39', 'polo', 'litoral'],
    ['Hamar', '34', 'pequena', 'sede'],
    ['Molde', '15', 'pequena', 'sede|litoral'],
    ['Kristiansund', '15', 'pequena', 'litoral']
  ],
  economia: {
    classes: { vulneravel: 5, trabalhadora: 25, media_baixa: 29, media: 31, alta: 10 },
    moradia: 1.15,
    salarioMinimo: 36000, // só alguns setores têm piso legal; ordem de grandeza deles
    informalidade: 0.03, inflacao: 0.025, volatilidade: 0.45, tributoImportados: 1.1
  },
  trabalho: {
    mesesPagos: 12,
    contribuicao: { aliquota: [0.076, 0.076], teto: 1000000 },
    impostoRenda: { isencao: 10000, aliquota: 0.25 }, // 22% sobre a renda geral, mais o imposto por faixas (1,7% a 17,8%)
    rescisao: { nome: 'aviso prévio', mesesPorAno: 0.2 },
    seguroDesemprego: { meses: 18, reposicao: 0.62 },
    previdencia: { idade: [67, 67], anos: [0, 0], reposicao: 0.55, nome: 'a Folketrygden' },
    concurso: false, contratoFormal: 'emprego fixo'
  },
  educacao: {
    etapas: { fundamental: 'grunnskole', medio: 'videregående', serieMedio: 'ano', publica: { creche: 'a barnehage', fundamental: 'a grunnskole municipal', medio: 'a videregående pública' } },
    ingresso: 'candidatura', exame: { nome: 'certificado do secundário', artigo: 'o' }, publicaCobra: 0, cotas: false, privadaComum: false, notas: { max: 6, aprovacao: 2, casas: 0 }
  },
  politica: {
    sistema: 'monarquia parlamentarista; o primeiro-ministro sai da maioria no Storting',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 4, idade: 18, casa: 'o Conselho Municipal' },
      deputado_estadual: { titulo: ['conselheiro do condado', 'conselheira do condado'], anos: 4, idade: 18, casa: 'o Conselho do Condado' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 18, casa: 'o Storting' }
    },
    eleicoes: { local: [2027, 4], geral: [2029, 4] }, mes: 9, obrigatorio: false, partidosReais: false
  },
  militar: {
    servico: 'seletivo', duracao: [{ meses: 12 }], idade: 18, femininoObrigatorioDesde: 2015,
    alistamento: {
      masculino: 'O questionário é igual para homens e mulheres, e a vaga no quartel é disputada: chamam menos gente do que a que quer ir. Uma das perguntas: você quer servir?',
      feminino: 'O questionário é igual para homens e mulheres, e a vaga no quartel é disputada: chamam menos gente do que a que quer ir. Uma das perguntas: você quer servir?',
      dispensa: ['Não foi dessa vez: as vagas do ano se encheram.', 'Passou pela seleção militar e ficou sem vaga.']
    },
    forcas: { exercito: 'o Exército norueguês', marinha: 'a Marinha Real norueguesa', aeronautica: 'a Força Aérea Real norueguesa' },
    policia: 'a Polícia norueguesa', femininoDesde: 1977
  },
  esporte: {
    popularidade: { futebol: 1.2, volei: 0.8, basquete: 0.65, natacao: 1.0, atletismo: 1.15, lutas: 0.85, tenis: 0.95 },
    divisoes: ['3. divisjon', '2. divisjon', 'OBOS-ligaen', 'Eliteserien'],
    acesso: { troca: [2, 2, 2] },
    clubes: [
      { nome: 'Bodø/Glimt', artigo: 'o', porte: 'grande', cidade: 'Bodø' },
      { nome: 'Rosenborg', artigo: 'o', porte: 'grande', cidade: 'Trondheim' },
      { nome: 'Brann', artigo: 'o', porte: 'grande', cidade: 'Bergen' },
      { nome: 'Viking', artigo: 'o', porte: 'tradicional', cidade: 'Stavanger' },
      { nome: 'Molde FK', artigo: 'o', porte: 'tradicional', cidade: 'Molde' },
      { nome: 'Vålerenga', artigo: 'o', porte: 'tradicional', cidade: 'Oslo' },
      { nome: 'Lillestrøm SK', artigo: 'o', porte: 'tradicional', cidade: 'Lillestrøm' },
      { nome: 'Tromsø IL', artigo: 'o', porte: 'tradicional', cidade: 'Tromsø' },
      { nome: 'Fredrikstad FK', artigo: 'o', porte: 'tradicional', cidade: 'Fredrikstad' },
      { nome: 'IK Start', artigo: 'o', porte: 'regional', cidade: 'Kristiansand' },
      { nome: 'Aalesund', artigo: 'o', porte: 'regional', cidade: 'Ålesund' },
      { nome: 'HamKam', artigo: 'o', porte: 'regional', cidade: 'Hamar' },
      { nome: 'KFUM Oslo', artigo: 'o', porte: 'regional', cidade: 'Oslo' },
      { nome: 'Kristiansund BK', artigo: 'o', porte: 'regional', cidade: 'Kristiansund' },
      { nome: 'Sandefjord Fotball', artigo: 'o', porte: 'regional', cidade: 'Sandefjord' },
      { nome: 'Sarpsborg 08', artigo: 'o', porte: 'regional', cidade: 'Sarpsborg' }
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o médico de família (fastlege)', custoPlano: 0.5 },
  migracao: { blocos: ['ue'], abertura: 'seletiva' }, // fora da UE, com livre circulação pelo Espaço Econômico Europeu
  sucessao: {
    // Lei de Sucessões (em vigor desde 2021): cônjuge um quarto; a reserva dos filhos é de dois terços, com teto. Sem imposto desde 2014.
    pais: 'NO', nome: 'Noruega', legitima: 2 / 3, necessarios: ['descendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.005, rotuloCusto: 'inventário (não há imposto sobre herança)', vacancia: 'o Estado'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'no', peso: 100, sobrenome: 'um',
      masc: {
        antiga: ['Jan', 'Per', 'Bjørn', 'Ole', 'Kjell', 'Arne', 'Knut', 'Svein', 'Odd', 'Hans', 'Tor', 'Terje', 'Leif', 'Harald', 'Rolf', 'Egil'],
        meio: ['Morten', 'Thomas', 'Geir', 'Anders', 'Lars', 'Martin', 'Kristian', 'Espen', 'Øyvind', 'Trond', 'Stian', 'Frode', 'Marius', 'Henrik', 'Eirik', 'Håkon'],
        nova: ['Noah', 'Jakob', 'Emil', 'Oskar', 'Lucas', 'Oliver', 'William', 'Isak', 'Filip', 'Magnus', 'Aksel', 'Johannes', 'Odin', 'Elias', 'Theodor', 'Ludvig']
      },
      fem: {
        antiga: ['Anne', 'Inger', 'Kari', 'Marit', 'Liv', 'Ingrid', 'Randi', 'Berit', 'Astrid', 'Solveig', 'Bjørg', 'Eva', 'Gerd', 'Turid', 'Tove', 'Aud'],
        meio: ['Hilde', 'Nina', 'Marianne', 'Monica', 'Silje', 'Camilla', 'Kristin', 'Ida', 'Hege', 'Trine', 'Maria', 'Linn', 'Elin', 'Siri', 'Tonje', 'Line'],
        nova: ['Nora', 'Emma', 'Sofie', 'Olivia', 'Ella', 'Maja', 'Selma', 'Leah', 'Ingrid', 'Frida', 'Sara', 'Astrid', 'Hedda', 'Alma', 'Iben', 'Tiril']
      },
      sobrenomes: ['Hansen', 'Hansen', 'Johansen', 'Olsen', 'Larsen', 'Andersen', 'Pedersen', 'Nilsen', 'Kristiansen', 'Jensen', 'Karlsen', 'Johnsen', 'Pettersen', 'Eriksen', 'Berg', 'Haugen', 'Hagen', 'Johannessen', 'Andreassen', 'Jacobsen', 'Dahl', 'Jørgensen', 'Halvorsen', 'Henriksen', 'Lund', 'Sørensen', 'Moen', 'Solberg', 'Strand', 'Bakken', 'Lie', 'Bakke']
    }]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Norway, Individual (revisão de 3/9/2026): 22%, faixas até 17,8%, contribuição de 7,6%.',
    'Temporada 2026 da Eliteserien. Lei da nacionalidade: em regra 8 anos; dupla permitida desde 2020.',
    'Incerto: a página sobre o serviço militar não estava disponível; a convocação feminina desde 2015 é de conhecimento geral.'
  ]
};

export const PAISES_EUROPA68B: PerfilDePais[] = [RUSSIA, GRECIA, CROACIA, SUICA, SUECIA, NORUEGA];
