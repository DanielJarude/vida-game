/**
 * VIDA 68 · EUROPA, SEGUNDA LEVA — Países Baixos, Bélgica, Polônia e Ucrânia.
 *
 * As convenções são as de `europa.ts`. As fontes, e o que NÃO foi conferido nelas, estão em `docs/notas/FONTES-PAISES-EUROPA-68.md`.
 * Os sobrenomes poloneses e ucranianos daqui são dos que não mudam com o gênero (Nowak, Shevchenko): o jogo ainda não
 * flexiona sobrenome (Kowalski/Kowalska), e é por isso que os em -ski ficaram de fora.
 */
import type { PerfilDePais } from '../tipos';

/* ==================================================== PAÍSES BAIXOS */

export const PAISES_BAIXOS: PerfilDePais = {
  id: 'NL',
  regras: { trabalho: { minima: 15 }, escolaObrigatoriaAte: 18, direcao: { provisoria: { idade: 17, nome: 'carteira acompanhada (2toDrive)' }, plena: 18, autoescolaObrigatoria: true } },
  gentilico: ['holandês', 'holandesa'],
  idiomas: ['holandês', 'inglês'],
  divisao: {
    tipo: ['província', 'províncias'],
    lista: [
      { codigo: 'NH', nome: 'Holanda do Norte', custo: 1.18, salario: 1.1 },
      { codigo: 'ZH', nome: 'Holanda do Sul', custo: 1.05, salario: 1.03 },
      { codigo: 'UT', nome: 'Utrecht', custo: 1.12, salario: 1.08 },
      { codigo: 'NB', nome: 'Brabante do Norte', custo: 0.98, salario: 1.02 },
      { codigo: 'GE', nome: 'Guéldria', custo: 0.94, salario: 0.96 },
      { codigo: 'OV', nome: 'Overijssel', custo: 0.9, salario: 0.94 },
      { codigo: 'GR', nome: 'Groninga', custo: 0.86, salario: 0.93 },
      { codigo: 'FR', nome: 'Frísia', custo: 0.84, salario: 0.9 },
      { codigo: 'LI', nome: 'Limburgo', custo: 0.88, salario: 0.94 }
    ]
  },
  cidades: [
    ['Amsterdã', 'NH', 'metropole', 'capital|litoral'],
    ['Roterdã', 'ZH', 'metropole', 'litoral'],
    ['Haia', 'ZH', 'capital', 'sede|litoral'],
    ['Utrecht', 'UT', 'capital', 'sede'],
    ['Eindhoven', 'NB', 'polo'],
    ['Tilburg', 'NB', 'polo'],
    ['Groninga', 'GR', 'capital', 'sede'],
    ['Nijmegen', 'GE', 'polo'],
    ['Enschede', 'OV', 'polo'],
    ['Zwolle', 'OV', 'polo', 'sede'],
    ['Alkmaar', 'NH', 'metropolitana', 'metro:Amsterdã'],
    ['Leeuwarden', 'FR', 'polo', 'sede'],
    ['Heerenveen', 'FR', 'pequena'],
    ['Deventer', 'OV', 'pequena'],
    ['Sittard', 'LI', 'pequena'],
    ['Maastricht', 'LI', 'polo', 'sede']
  ],
  economia: {
    classes: { vulneravel: 5, trabalhadora: 26, media_baixa: 28, media: 31, alta: 10 },
    moradia: 1.35, // falta de casas: o aluguel é o assunto do país
    salarioMinimo: 2550, // o mínimo é por hora desde 2024; aqui, em cerca de 40 horas por semana
    informalidade: 0.05,
    inflacao: 0.025,
    volatilidade: 0.45,
    tributoImportados: 1
  },
  trabalho: {
    mesesPagos: 12.96, // o adicional de férias, 8% do ano
    // A 1ª faixa junta imposto (8,19%) e seguro nacional (27,65%, até 39.337 EUR por ano), e os créditos fiscais devolvem boa
    // parte ao salário comum. O jogo não tem crédito: usa 5% até o teto e a alíquota da 2ª faixa acima da isenção efetiva.
    contribuicao: { aliquota: [0.05, 0.05], teto: 3278 },
    impostoRenda: { isencao: 2300, aliquota: 0.38 },
    rescisao: { nome: 'indenização de transição (transitievergoeding)', mesesPorAno: 0.33 },
    seguroDesemprego: { meses: 12, reposicao: 0.7 },
    previdencia: { idade: [67, 67], anos: [0, 0], reposicao: 0.6, nome: 'a AOW, com o fundo de pensão' },
    concurso: false,
    contratoFormal: 'contrato fixo (vast contract)'
  },
  educacao: {
    etapas: {
      fundamental: 'escola primária (basisschool)', medio: 'escola secundária (vmbo, havo ou vwo)', serieMedio: 'ano',
      publica: { creche: 'a creche subsidiada', fundamental: 'a basisschool do bairro', medio: 'a escola secundária pública' }
    },
    ingresso: 'candidatura',
    exame: { nome: 'exame final do secundário', artigo: 'o' },
    publicaCobra: 0.2,
    cotas: false,
    privadaComum: false,
    notas: { max: 10, aprovacao: 5.5, casas: 1 }
  },
  politica: {
    // O prefeito é nomeado pela Coroa: não há eleição para o cargo.
    sistema: 'monarquia parlamentarista; o primeiro-ministro sai de uma coalizão na Tweede Kamer',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 4, idade: 18, casa: 'o Conselho Municipal' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 18, casa: 'a Tweede Kamer' }
    },
    eleicoes: { local: [2026, 4], geral: [2029, 4] },
    mes: 3,
    obrigatorio: false,
    partidosReais: false
  },
  militar: {
    servico: 'voluntario', // a convocação está suspensa desde 1997; o registro continua, e inclui mulheres desde 2020
    idade: 18,
    forcas: { exercito: 'o Exército Real', marinha: 'a Marinha Real', aeronautica: 'a Força Aérea Real' },
    policia: 'a Polícia Nacional',
    femininoDesde: 1979
  },
  esporte: {
    popularidade: { futebol: 1.35, volei: 0.85, basquete: 0.6, natacao: 1.1, atletismo: 1.0, lutas: 0.9, tenis: 1.05 },
    // A Eerste Divisie é a segunda; a Tweede, a terceira.
    divisoes: ['Derde Divisie', 'Tweede Divisie', 'Eerste Divisie', 'Eredivisie'],
    acesso: { troca: [2, 2, 2] },
    clubes: [
      { nome: 'Ajax', artigo: 'o', porte: 'grande', cidade: 'Amsterdã' },
      { nome: 'PSV', artigo: 'o', porte: 'grande', cidade: 'Eindhoven' },
      { nome: 'Feyenoord', artigo: 'o', porte: 'grande', cidade: 'Roterdã' },
      { nome: 'AZ', artigo: 'o', porte: 'tradicional', cidade: 'Alkmaar' },
      { nome: 'Twente', artigo: 'o', porte: 'tradicional', cidade: 'Enschede' },
      { nome: 'FC Utrecht', artigo: 'o', porte: 'tradicional', cidade: 'Utrecht' },
      { nome: 'Heerenveen', artigo: 'o', porte: 'tradicional', cidade: 'Heerenveen' },
      { nome: 'FC Groningen', artigo: 'o', porte: 'tradicional', cidade: 'Groninga' },
      { nome: 'Sparta Rotterdam', artigo: 'o', porte: 'tradicional', cidade: 'Roterdã' },
      { nome: 'NEC', artigo: 'o', porte: 'regional', cidade: 'Nijmegen' },
      { nome: 'Go Ahead Eagles', artigo: 'o', porte: 'regional', cidade: 'Deventer' },
      { nome: 'PEC Zwolle', artigo: 'o', porte: 'regional', cidade: 'Zwolle' },
      { nome: 'Willem II', artigo: 'o', porte: 'regional', cidade: 'Tilburg' },
      { nome: 'Fortuna Sittard', artigo: 'o', porte: 'regional', cidade: 'Sittard' },
      { nome: 'ADO Den Haag', artigo: 'o', porte: 'regional', cidade: 'Haia' },
      { nome: 'Cambuur', artigo: 'o', porte: 'regional', cidade: 'Leeuwarden' },
      { nome: 'Excelsior', artigo: 'o', porte: 'regional', cidade: 'Roterdã' }
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o médico de família (huisarts)', custoPlano: 0.8 }, // o seguro básico é obrigatório: cerca de 2.038 EUR por ano
  migracao: { blocos: ['ue'], abertura: 'seletiva' },
  sucessao: {
    // Código Civil, livro 4: cônjuge e filhos em partes iguais, com o cônjuge na posse de tudo; o filho excluído pode exigir metade em dinheiro.
    pais: 'NL', nome: 'Países Baixos', legitima: 1 / 2, necessarios: ['descendentes'], conjugeComDescendentes: true, conjugeComAscendentes: [1, 1],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.05, rotuloCusto: 'imposto sobre herança (com isenção) e cartório', vacancia: 'o Estado'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'nl', peso: 100, sobrenome: 'um',
      masc: {
        antiga: ['Johannes', 'Jan', 'Cornelis', 'Hendrik', 'Willem', 'Pieter', 'Gerrit', 'Jacobus', 'Dirk', 'Henk', 'Kees', 'Piet', 'Theo', 'Hans', 'Wim', 'Gerard'],
        meio: ['Jeroen', 'Dennis', 'Marcel', 'Bas', 'Martijn', 'Mark', 'Sander', 'Erik', 'Rob', 'Michiel', 'Bart', 'Patrick', 'Niels', 'Ruben', 'Wouter', 'Jasper'],
        nova: ['Noah', 'Luca', 'Daan', 'Sem', 'Levi', 'Finn', 'Lucas', 'Milan', 'Bram', 'James', 'Mees', 'Liam', 'Thijs', 'Luuk', 'Sam', 'Jesse']
      },
      fem: {
        antiga: ['Maria', 'Johanna', 'Cornelia', 'Anna', 'Elisabeth', 'Wilhelmina', 'Hendrika', 'Ria', 'Annie', 'Truus', 'Margaretha', 'Corrie', 'Greet', 'Ans', 'Tineke', 'Joke'],
        meio: ['Linda', 'Esther', 'Sandra', 'Marieke', 'Mirjam', 'Petra', 'Monique', 'Kim', 'Sanne', 'Lotte', 'Femke', 'Marloes', 'Inge', 'Wendy', 'Ilse', 'Anouk'],
        nova: ['Emma', 'Julia', 'Mila', 'Tess', 'Sophie', 'Zoë', 'Sara', 'Nora', 'Yara', 'Eva', 'Lotte', 'Saar', 'Evi', 'Liv', 'Olivia', 'Fleur']
      },
      sobrenomes: ['de Jong', 'Jansen', 'de Vries', 'van den Berg', 'van Dijk', 'Bakker', 'Janssen', 'Visser', 'Smit', 'Meijer', 'de Boer', 'Mulder', 'de Groot', 'Bos', 'Vos', 'Peters', 'Hendriks', 'van Leeuwen', 'Dekker', 'Brouwer', 'de Wit', 'Dijkstra', 'Smits', 'de Graaf', 'van der Meer', 'Kok', 'Jacobs', 'Vermeulen', 'van der Linden', 'Postma', 'Hoekstra', 'Willems']
    }]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Netherlands, Individual (revisão de 29/5/2026): faixas da caixa 1, seguro nacional, seguro-saúde.',
    'Temporada 2026–27 da Eredivisie (clubes e cidades).',
    'Lei da nacionalidade: 5 anos de residência, idioma e, em regra, renúncia à anterior.',
    'Idade da AOW: 67 anos em 2026.'
  ]
};

/* ==================================================== BÉLGICA */

export const BELGICA: PerfilDePais = {
  id: 'BE',
  regras: { trabalho: { minima: 15 }, escolaObrigatoriaAte: 18, direcao: { aprendiz: { idade: 17, nome: 'licença provisória' }, plena: 18, autoescolaObrigatoria: false } },
  gentilico: ['belga', 'belga'],
  idiomas: ['holandês', 'francês', 'alemão'],
  divisao: {
    tipo: ['província', 'províncias'],
    lista: [
      { codigo: 'BRU', nome: 'Bruxelas', custo: 1.14, salario: 1.1 },
      { codigo: 'VAN', nome: 'Antuérpia', custo: 1.03, salario: 1.04 },
      { codigo: 'VBR', nome: 'Brabante Flamengo', custo: 1.08, salario: 1.06 },
      { codigo: 'VOV', nome: 'Flandres Oriental', custo: 0.99, salario: 1 },
      { codigo: 'VWV', nome: 'Flandres Ocidental', custo: 0.94, salario: 0.96 },
      { codigo: 'VLI', nome: 'Limburgo', custo: 0.92, salario: 0.95 },
      { codigo: 'WLG', nome: 'Liège', custo: 0.88, salario: 0.94 },
      { codigo: 'WHT', nome: 'Hainaut', custo: 0.83, salario: 0.9 },
      { codigo: 'WNA', nome: 'Namur', custo: 0.88, salario: 0.92 }
    ]
  },
  cidades: [
    ['Bruxelas', 'BRU', 'metropole', 'capital|sede'],
    ['Antuérpia', 'VAN', 'metropole', 'sede|litoral'],
    ['Gante', 'VOV', 'capital', 'sede'],
    ['Liège', 'WLG', 'capital', 'sede'],
    ['Charleroi', 'WHT', 'polo'],
    ['Bruges', 'VWV', 'polo', 'sede|litoral'],
    ['Namur', 'WNA', 'polo', 'sede'],
    ['Lovaina', 'VBR', 'polo', 'sede'],
    ['Malinas', 'VAN', 'metropolitana', 'metro:Antuérpia'],
    ['Genk', 'VLI', 'polo'],
    ['Kortrijk', 'VWV', 'polo'],
    ['Sint-Truiden', 'VLI', 'pequena'],
    ['La Louvière', 'WHT', 'pequena'],
    ['Waregem', 'VWV', 'pequena'],
    ['Westerlo', 'VAN', 'pequena'],
    ['Ostende', 'VWV', 'pequena', 'litoral']
  ],
  economia: {
    classes: { vulneravel: 7, trabalhadora: 27, media_baixa: 28, media: 29, alta: 9 },
    moradia: 1.05,
    salarioMinimo: 2112, // renda mínima mensal média garantida (RMMMG); sobe com o índice de preços
    informalidade: 0.06,
    inflacao: 0.022,
    volatilidade: 0.45,
    tributoImportados: 1
  },
  trabalho: {
    mesesPagos: 13.92, // o 13º, comum por acordo do setor, e o adicional de férias (92% de um mês)
    contribuicao: { aliquota: [0.1307, 0.1307], teto: 1000000 }, // sem teto
    impostoRenda: { isencao: 1500, aliquota: 0.4 },
    rescisao: { nome: 'indenização pelo aviso prévio', mesesPorAno: 0.7 },
    seguroDesemprego: { meses: 24, reposicao: 0.6 }, // limitado a dois anos pela reforma de 2025–26
    previdencia: { idade: [66, 66], anos: [0, 0], reposicao: 0.55, nome: 'o Serviço Federal de Pensões' },
    concurso: true,
    contratoFormal: 'contrato por tempo indeterminado (CDI)'
  },
  educacao: {
    etapas: {
      fundamental: 'ensino primário e secundário inferior', medio: 'ensino secundário superior', serieMedio: 'ano',
      publica: { creche: 'a creche subsidiada', fundamental: 'a escola da comunidade', medio: 'a escola secundária da comunidade' }
    },
    ingresso: 'candidatura',
    exame: { nome: 'certificado do secundário', artigo: 'o' },
    publicaCobra: 0.08, // anuidade baixa, perto de mil euros
    cotas: false,
    privadaComum: false,
    notas: { max: 20, aprovacao: 10, casas: 0 }
  },
  politica: {
    sistema: 'monarquia parlamentarista federal, com partidos separados por língua',
    cargos: {
      vereador: { titulo: ['conselheiro comunal', 'conselheira comunal'], anos: 6, idade: 18, casa: 'o Conselho Comunal' },
      deputado_estadual: { titulo: ['deputado regional', 'deputada regional'], anos: 5, idade: 18, casa: 'o Parlamento regional' },
      deputado_federal: { titulo: ['deputado federal', 'deputada federal'], anos: 5, idade: 18, casa: 'a Câmara dos Representantes' }
    },
    eleicoes: { local: [2030, 6], geral: [2029, 5] },
    mes: 6,
    obrigatorio: true, // nas eleições locais da Flandres deixou de ser em 2024
    partidosReais: false
  },
  militar: {
    servico: 'voluntario', // os últimos convocados saíram em 1995
    idade: 18,
    forcas: { exercito: 'a Força Terrestre belga', marinha: 'a Marinha belga', aeronautica: 'a Força Aérea belga' },
    policia: 'a Polícia Federal belga',
    femininoDesde: 1975
  },
  esporte: {
    popularidade: { futebol: 1.35, volei: 0.85, basquete: 0.8, natacao: 0.85, atletismo: 0.9, lutas: 0.8, tenis: 1.1 },
    divisoes: ['Division 2', 'Division 1', 'Challenger Pro League', 'Jupiler Pro League'],
    acesso: { troca: [2, 2, 2] },
    clubes: [
      { nome: 'Club Brugge', artigo: 'o', porte: 'grande', cidade: 'Bruges' },
      { nome: 'Anderlecht', artigo: 'o', porte: 'grande', cidade: 'Bruxelas' },
      { nome: 'Union Saint-Gilloise', artigo: 'a', porte: 'grande', cidade: 'Bruxelas' },
      { nome: 'Standard de Liège', artigo: 'o', porte: 'tradicional', cidade: 'Liège' },
      { nome: 'Genk', artigo: 'o', porte: 'tradicional', cidade: 'Genk' },
      { nome: 'Gent', artigo: 'o', porte: 'tradicional', cidade: 'Gante' },
      { nome: 'Royal Antwerp', artigo: 'o', porte: 'tradicional', cidade: 'Antuérpia' },
      { nome: 'Charleroi', artigo: 'o', porte: 'tradicional', cidade: 'Charleroi' },
      { nome: 'Cercle Brugge', artigo: 'o', porte: 'tradicional', cidade: 'Bruges' },
      { nome: 'KV Mechelen', artigo: 'o', porte: 'regional', cidade: 'Malinas' },
      { nome: 'OH Leuven', artigo: 'o', porte: 'regional', cidade: 'Lovaina' },
      { nome: 'Sint-Truiden', artigo: 'o', porte: 'regional', cidade: 'Sint-Truiden' },
      { nome: 'Westerlo', artigo: 'o', porte: 'regional', cidade: 'Westerlo' },
      { nome: 'Zulte Waregem', artigo: 'o', porte: 'regional', cidade: 'Waregem' },
      { nome: 'La Louvière', artigo: 'o', porte: 'regional', cidade: 'La Louvière' },
      { nome: 'Kortrijk', artigo: 'o', porte: 'regional', cidade: 'Kortrijk' }
    ]
  },
  saude: { sistema: 'universal', redePublica: 'a mutualidade (seguro-saúde obrigatório)', custoPlano: 0.6 },
  migracao: { blocos: ['ue'], abertura: 'seletiva' },
  sucessao: {
    // Reforma de 2018: a parte reservada dos filhos é metade, qualquer que seja o número deles; o cônjuge fica com o usufruto.
    pais: 'BE', nome: 'Bélgica', legitima: 1 / 2, necessarios: ['descendentes', 'conjuge'], conjugeComDescendentes: false, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.06, rotuloCusto: 'imposto regional sobre herança e cartório', vacancia: 'o Estado'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [
      {
        id: 'flamengo', peso: 58, divisoes: ['VAN', 'VBR', 'VOV', 'VWV', 'VLI', 'BRU'], sobrenome: 'um',
        masc: {
          antiga: ['Jozef', 'Frans', 'Albert', 'Roger', 'Willy', 'Etienne', 'Luc', 'Marc', 'Dirk', 'Paul', 'Herman', 'Walter'],
          meio: ['Tom', 'Kristof', 'Wim', 'Bart', 'Koen', 'Stijn', 'Pieter', 'Jeroen', 'Steven', 'Wouter', 'Tim', 'Bram'],
          nova: ['Arthur', 'Noah', 'Jules', 'Louis', 'Lucas', 'Liam', 'Finn', 'Adam', 'Vic', 'Matteo', 'Lars', 'Oscar']
        },
        fem: {
          antiga: ['Maria', 'Godelieve', 'Jeannine', 'Rita', 'Monique', 'Lutgarde', 'Christiane', 'Hilde', 'Annie', 'Simonne', 'Martine', 'Greta'],
          meio: ['An', 'Els', 'Katrien', 'Sofie', 'Inge', 'Leen', 'Evelien', 'Lies', 'Sarah', 'Tine', 'Joke', 'Elke'],
          nova: ['Olivia', 'Emma', 'Louise', 'Mila', 'Marie', 'Nora', 'Elena', 'Juliette', 'Ella', 'Lina', 'Noor', 'Fien']
        },
        sobrenomes: ['Peeters', 'Janssens', 'Maes', 'Jacobs', 'Mertens', 'Willems', 'Claes', 'Goossens', 'Wouters', 'De Smet', 'Vermeulen', 'Pauwels', 'Hermans', 'Aerts', 'Michiels', 'Martens', 'De Clercq', 'De Backer', 'Van Damme', 'Claeys', 'Desmet', 'Segers', 'Verhoeven', 'Van den Bossche']
      },
      {
        id: 'francofono', peso: 42, divisoes: ['BRU', 'WLG', 'WHT', 'WNA'], sobrenome: 'um',
        masc: {
          antiga: ['Jean', 'André', 'Pierre', 'Michel', 'Jacques', 'Claude', 'Philippe', 'Marcel', 'Daniel', 'Alain', 'Guy', 'Christian'],
          meio: ['Nicolas', 'David', 'Olivier', 'Thomas', 'Benoît', 'Sébastien', 'Laurent', 'François', 'Maxime', 'Jérôme', 'Xavier', 'Cédric'],
          nova: ['Gabriel', 'Arthur', 'Adam', 'Louis', 'Noah', 'Raphaël', 'Hugo', 'Mohamed', 'Victor', 'Eden', 'Nathan', 'Lucas']
        },
        fem: {
          antiga: ['Marie', 'Monique', 'Nicole', 'Jacqueline', 'Christine', 'Françoise', 'Anne', 'Martine', 'Danielle', 'Colette', 'Josiane', 'Bernadette'],
          meio: ['Nathalie', 'Isabelle', 'Valérie', 'Sophie', 'Céline', 'Julie', 'Aurélie', 'Caroline', 'Laura', 'Virginie', 'Stéphanie', 'Delphine'],
          nova: ['Emma', 'Alice', 'Louise', 'Lina', 'Mia', 'Chloé', 'Léa', 'Camille', 'Zoé', 'Inès', 'Juliette', 'Victoria']
        },
        sobrenomes: ['Dubois', 'Lambert', 'Dupont', 'Martin', 'Simon', 'Dumont', 'Leroy', 'Leclercq', 'Laurent', 'Denis', 'Renard', 'Lejeune', 'Gérard', 'Mathieu', 'Charlier', 'Collard', 'Delvaux', 'Bodart', 'Wauters', 'Noël', 'François', 'Hubert', 'Thiry', 'Gilson']
      }
    ]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Belgium, Individual (revisão de 10/9/2026): faixas de 25% a 50%, contribuição de 13,07% sem teto.',
    'Temporada 2026–27 da Pro League (clubes e cidades).',
    'Lei da nacionalidade: 5 anos de residência, com idioma e integração; dupla permitida.',
    'Idade legal da aposentadoria: 66 anos desde 2025, 67 em 2030.'
  ]
};

/* ==================================================== POLÔNIA */

export const POLONIA: PerfilDePais = {
  id: 'PL',
  regras: { semCasamentoIgualitario: 'A lei polonesa define o casamento como a união de um homem e uma mulher.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 18, direcao: { plena: 18, autoescolaObrigatoria: true } },
  gentilico: ['polonês', 'polonesa'],
  idiomas: ['polonês'],
  divisao: {
    tipo: ['voivodia', 'voivodias'],
    lista: [
      { codigo: 'MZ', nome: 'Mazóvia', custo: 1.2, salario: 1.2 },
      { codigo: 'MA', nome: 'Pequena Polônia', custo: 1.07, salario: 1.05 },
      { codigo: 'DS', nome: 'Baixa Silésia', custo: 1.05, salario: 1.05 },
      { codigo: 'SL', nome: 'Silésia', custo: 0.96, salario: 1.03 },
      { codigo: 'PM', nome: 'Pomerânia', custo: 1.06, salario: 1.02 },
      { codigo: 'WP', nome: 'Grande Polônia', custo: 0.98, salario: 0.96 },
      { codigo: 'LD', nome: 'Łódź', custo: 0.92, salario: 0.94 },
      { codigo: 'ZP', nome: 'Pomerânia Ocidental', custo: 0.94, salario: 0.94 },
      { codigo: 'LU', nome: 'Lublin', custo: 0.86, salario: 0.88 },
      { codigo: 'PD', nome: 'Podláquia', custo: 0.86, salario: 0.89 },
      { codigo: 'SK', nome: 'Santa Cruz', custo: 0.83, salario: 0.86 }
    ]
  },
  cidades: [
    ['Varsóvia', 'MZ', 'metropole', 'capital|sede'],
    ['Cracóvia', 'MA', 'metropole', 'sede'],
    ['Breslávia', 'DS', 'capital', 'sede'],
    ['Poznań', 'WP', 'capital', 'sede'],
    ['Gdańsk', 'PM', 'capital', 'sede|litoral'],
    ['Łódź', 'LD', 'capital', 'sede'],
    ['Katowice', 'SL', 'capital', 'sede'],
    ['Zabrze', 'SL', 'metropolitana', 'metro:Katowice'],
    ['Gliwice', 'SL', 'metropolitana', 'metro:Katowice'],
    ['Częstochowa', 'SL', 'polo'],
    ['Szczecin', 'ZP', 'capital', 'sede|litoral'],
    ['Lublin', 'LU', 'capital', 'sede'],
    ['Białystok', 'PD', 'capital', 'sede'],
    ['Kielce', 'SK', 'polo', 'sede'],
    ['Radom', 'MZ', 'polo'],
    ['Płock', 'MZ', 'polo'],
    ['Lubin', 'DS', 'pequena'],
    ['Zakopane', 'MA', 'pequena']
  ],
  economia: {
    classes: { vulneravel: 7, trabalhadora: 33, media_baixa: 29, media: 24, alta: 7 },
    moradia: 1.0,
    salarioMinimo: 4300, // o do segundo semestre de 2024, ano da paridade do catálogo; em 2026 é maior
    informalidade: 0.08,
    inflacao: 0.03,
    volatilidade: 0.5,
    tributoImportados: 1.02
  },
  trabalho: {
    mesesPagos: 12,
    contribuicao: { aliquota: [0.21, 0.21], teto: 23550 }, // ZUS 13,71% e o seguro-saúde (9% do que sobra); teto de 282.600 PLN por ano
    impostoRenda: { isencao: 3000, aliquota: 0.12 }, // 30.000 PLN livres por ano; 32% acima de 120.000
    rescisao: { nome: 'indenização por dispensa coletiva', mesesPorAno: 0.25 },
    seguroDesemprego: { meses: 6, reposicao: 0.25 },
    previdencia: { idade: [65, 60], anos: [25, 20], reposicao: 0.45, nome: 'o ZUS' },
    concurso: true,
    contratoFormal: 'contrato de trabalho (umowa o pracę)'
  },
  educacao: {
    etapas: {
      fundamental: 'escola básica (oito anos)', medio: 'liceu ou escola técnica', serieMedio: 'ano',
      publica: { creche: 'o jardim de infância municipal', fundamental: 'a escola básica pública', medio: 'o liceu público' }
    },
    ingresso: 'exame_nacional',
    exame: { nome: 'Matura', artigo: 'a' },
    publicaCobra: 0,
    cotas: false,
    privadaComum: true,
    notas: { max: 6, aprovacao: 2, casas: 0 }
  },
  politica: {
    sistema: 'república semipresidencialista; o governo depende da maioria no Sejm',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 5, idade: 18, casa: 'o Conselho Municipal' },
      prefeito: { titulo: ['prefeito', 'prefeita'], anos: 5, idade: 25, casa: 'a Prefeitura' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 21, casa: 'o Sejm' },
      senador: { titulo: ['senador', 'senadora'], anos: 4, idade: 30, casa: 'o Senado' }
    },
    eleicoes: { local: [2029, 5], geral: [2027, 4] }, // a presidência, de cinco anos (2025, 2030), tem calendário próprio e fica de fora
    mes: 10,
    obrigatorio: false,
    partidosReais: false
  },
  militar: {
    servico: 'voluntario', // a convocação foi suspensa em 2009–10; há serviço voluntário de base e a Defesa Territorial
    idade: 18,
    forcas: { exercito: 'as Forças Terrestres polonesas', marinha: 'a Marinha polonesa', aeronautica: 'a Força Aérea polonesa' },
    policia: 'a Policja',
    femininoDesde: 1999
  },
  esporte: {
    popularidade: { futebol: 1.3, volei: 1.4, basquete: 0.8, natacao: 0.85, atletismo: 1.0, lutas: 1.0, tenis: 1.1 },
    divisoes: ['III liga', 'II liga', 'I liga', 'Ekstraklasa'],
    acesso: { troca: [3, 3, 3] },
    clubes: [
      { nome: 'Legia Varsóvia', artigo: 'o', porte: 'grande', cidade: 'Varsóvia' },
      { nome: 'Lech Poznań', artigo: 'o', porte: 'grande', cidade: 'Poznań' },
      { nome: 'Wisła Kraków', artigo: 'o', porte: 'grande', cidade: 'Cracóvia' },
      { nome: 'Raków', artigo: 'o', porte: 'tradicional', cidade: 'Częstochowa' },
      { nome: 'Jagiellonia', artigo: 'o', porte: 'tradicional', cidade: 'Białystok' },
      { nome: 'Górnik Zabrze', artigo: 'o', porte: 'tradicional', cidade: 'Zabrze' },
      { nome: 'Widzew', artigo: 'o', porte: 'tradicional', cidade: 'Łódź' },
      { nome: 'Śląsk Wrocław', artigo: 'o', porte: 'tradicional', cidade: 'Breslávia' },
      { nome: 'Pogoń', artigo: 'o', porte: 'tradicional', cidade: 'Szczecin' },
      { nome: 'Cracovia', artigo: 'o', porte: 'tradicional', cidade: 'Cracóvia' },
      { nome: 'GKS Katowice', artigo: 'o', porte: 'regional', cidade: 'Katowice' },
      { nome: 'Piast Gliwice', artigo: 'o', porte: 'regional', cidade: 'Gliwice' },
      { nome: 'Korona Kielce', artigo: 'o', porte: 'regional', cidade: 'Kielce' },
      { nome: 'Motor Lublin', artigo: 'o', porte: 'regional', cidade: 'Lublin' },
      { nome: 'Radomiak', artigo: 'o', porte: 'regional', cidade: 'Radom' },
      { nome: 'Wisła Płock', artigo: 'o', porte: 'regional', cidade: 'Płock' },
      { nome: 'Zagłębie Lubin', artigo: 'o', porte: 'regional', cidade: 'Lubin' }
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o NFZ (fundo nacional de saúde)', custoPlano: 0.5 },
  migracao: { blocos: ['ue'], abertura: 'seletiva' },
  sucessao: {
    // Código Civil: cônjuge e filhos em partes iguais (o cônjuge, ao menos um quarto); a reserva (zachowek) é metade da parte legal.
    pais: 'PL', nome: 'Polônia', legitima: 1 / 2, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.01, rotuloCusto: 'cartório (a família próxima é isenta do imposto se declarar)', vacancia: 'o município'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'pl', peso: 100, sobrenome: 'um',
      masc: {
        antiga: ['Jan', 'Stanisław', 'Józef', 'Andrzej', 'Tadeusz', 'Jerzy', 'Zbigniew', 'Henryk', 'Ryszard', 'Kazimierz', 'Marian', 'Zdzisław', 'Janusz', 'Edward', 'Mieczysław', 'Bogdan'],
        meio: ['Piotr', 'Krzysztof', 'Tomasz', 'Paweł', 'Marcin', 'Michał', 'Grzegorz', 'Łukasz', 'Adam', 'Mateusz', 'Rafał', 'Robert', 'Kamil', 'Dawid', 'Mariusz', 'Bartosz'],
        nova: ['Nikodem', 'Antoni', 'Jan', 'Leon', 'Aleksander', 'Franciszek', 'Ignacy', 'Jakub', 'Stanisław', 'Szymon', 'Filip', 'Wojciech', 'Mikołaj', 'Adam', 'Tymon', 'Oliwier']
      },
      fem: {
        antiga: ['Maria', 'Krystyna', 'Barbara', 'Teresa', 'Elżbieta', 'Zofia', 'Janina', 'Jadwiga', 'Danuta', 'Halina', 'Irena', 'Helena', 'Stanisława', 'Bożena', 'Grażyna', 'Urszula'],
        meio: ['Anna', 'Katarzyna', 'Małgorzata', 'Agnieszka', 'Magdalena', 'Monika', 'Joanna', 'Aleksandra', 'Karolina', 'Ewa', 'Beata', 'Dorota', 'Natalia', 'Justyna', 'Sylwia', 'Paulina'],
        nova: ['Zofia', 'Zuzanna', 'Laura', 'Hanna', 'Maja', 'Julia', 'Oliwia', 'Alicja', 'Maria', 'Pola', 'Lena', 'Antonina', 'Iga', 'Amelia', 'Helena', 'Liliana']
      },
      sobrenomes: ['Nowak', 'Nowak', 'Wójcik', 'Kowalczyk', 'Woźniak', 'Mazur', 'Krawczyk', 'Kaczmarek', 'Zając', 'Król', 'Wróbel', 'Wieczorek', 'Stępień', 'Dudek', 'Pawlak', 'Sikora', 'Walczak', 'Michalak', 'Szewczyk', 'Baran', 'Duda', 'Pietrzak', 'Bąk', 'Marciniak', 'Zięba', 'Kubiak', 'Kołodziej', 'Szymczak', 'Sobczak', 'Mróz', 'Kurek', 'Kozieł']
    }]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Poland, Individual (revisão de 11/8/2026): 12% e 32%, 30.000 PLN livres, ZUS com teto de 282.600 PLN.',
    'Temporada 2026–27 da Ekstraklasa (clubes e cidades).',
    'Lei da cidadania: 3 anos com residência permanente; dupla admitida na prática.',
    'Idade da aposentadoria: 65 (homens) e 60 (mulheres) em 2026.'
  ]
};

/* ==================================================== UCRÂNIA */

export const UCRANIA: PerfilDePais = {
  id: 'UA',
  regras: { semCasamentoIgualitario: 'A Constituição ucraniana define o casamento como a união de um homem e uma mulher.', escolaObrigatoriaAte: 17, direcao: { plena: 18, autoescolaObrigatoria: true } },
  gentilico: ['ucraniano', 'ucraniana'],
  idiomas: ['ucraniano', 'russo'],
  divisao: {
    tipo: ['oblast', 'oblasts'],
    lista: [
      { codigo: 'KV', nome: 'Kiev', custo: 1.22, salario: 1.3 },
      { codigo: 'LV', nome: 'Lviv', custo: 1.08, salario: 0.98 },
      { codigo: 'KH', nome: 'Carcóvia', custo: 0.84, salario: 0.9 },
      { codigo: 'OD', nome: 'Odessa', custo: 0.98, salario: 0.94 },
      { codigo: 'DP', nome: 'Dnipropetrovsk', custo: 0.94, salario: 1.02 },
      { codigo: 'ZT', nome: 'Jitomir', custo: 0.86, salario: 0.88 },
      { codigo: 'RV', nome: 'Rivne', custo: 0.88, salario: 0.9 },
      { codigo: 'CK', nome: 'Cherkasy', custo: 0.86, salario: 0.88 },
      { codigo: 'CV', nome: 'Chernivtsi', custo: 0.92, salario: 0.84 },
      { codigo: 'KM', nome: 'Khmelnytskyi', custo: 0.88, salario: 0.87 }
    ]
  },
  // Só cidades sob controle ucraniano em dezembro de 2026; as ocupadas (Donetsk, Luhansk, Mariupol, Sebastopol) não são oferecidas.
  cidades: [
    ['Kiev', 'KV', 'metropole', 'capital|sede'],
    ['Carcóvia', 'KH', 'metropole', 'sede'],
    ['Odessa', 'OD', 'metropole', 'sede|litoral'],
    ['Dnipro', 'DP', 'capital', 'sede'],
    ['Lviv', 'LV', 'capital', 'sede'],
    ['Kryvyi Rih', 'DP', 'polo'],
    ['Jitomir', 'ZT', 'polo', 'sede'],
    ['Cherkasy', 'CK', 'polo', 'sede'],
    ['Rivne', 'RV', 'polo', 'sede'],
    ['Chernivtsi', 'CV', 'polo', 'sede'],
    ['Khmelnytskyi', 'KM', 'polo', 'sede'],
    ['Kamianets-Podilskyi', 'KM', 'pequena'],
    ['Kovalivka', 'KV', 'pequena'],
    ['Drohobych', 'LV', 'pequena']
  ],
  economia: {
    classes: { vulneravel: 22, trabalhadora: 38, media_baixa: 23, media: 13, alta: 4 },
    moradia: 0.85,
    salarioMinimo: 8000, // o de abril de 2024 a 2025 (ano da paridade do catálogo); em 2026, 8.647
    informalidade: 0.22,
    inflacao: 0.08,
    volatilidade: 1.4,
    tributoImportados: 1.25
  },
  trabalho: {
    mesesPagos: 12,
    contribuicao: { aliquota: [0, 0], teto: 129705 }, // a contribuição única (22%) é paga pelo empregador
    impostoRenda: { isencao: 0, aliquota: 0.23 }, // 18%, mais o imposto militar, de 5% desde dezembro de 2024
    rescisao: { nome: 'indenização por dispensa', mesesPorAno: 0.2 },
    seguroDesemprego: { meses: 9, reposicao: 0.4 },
    previdencia: { idade: [60, 60], anos: [33, 33], reposicao: 0.3, nome: 'o Fundo de Pensões' },
    concurso: true,
    contratoFormal: 'emprego registrado'
  },
  educacao: {
    etapas: {
      fundamental: 'escola primária e básica', medio: 'escola secundária superior', serieMedio: 'ano',
      publica: { creche: 'o jardim de infância municipal', fundamental: 'a escola pública', medio: 'o liceu público' }
    },
    ingresso: 'exame_nacional',
    exame: { nome: 'exame nacional multidisciplinar (NMT)', artigo: 'o' },
    publicaCobra: 0.25, // há vagas pagas pelo Estado e vagas por contrato
    cotas: false,
    privadaComum: true,
    notas: { max: 12, aprovacao: 4, casas: 0 }
  },
  politica: {
    // A lei marcial, em vigor desde 24/2/2022, suspende as eleições; o jogo supõe a volta do calendário em 2028.
    sistema: 'república semipresidencialista; o governo depende da maioria na Verkhovna Rada',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 5, idade: 18, casa: 'o Conselho Municipal' },
      prefeito: { titulo: ['prefeito', 'prefeita'], anos: 5, idade: 18, casa: 'a Prefeitura' },
      deputado_federal: { titulo: ['deputado do povo', 'deputada do povo'], anos: 5, idade: 21, casa: 'a Verkhovna Rada' }
    },
    eleicoes: { local: [2028, 5], geral: [2028, 5] },
    mes: 10,
    obrigatorio: false,
    partidosReais: false
  },
  militar: {
    // A lei não marca prazo para quem é mobilizado: um ano é abstração do jogo.
    // A mobilização chama homens a partir dos 25 anos (27 até abril de 2024). A chance é do jogo, não estatística.
    servico: 'obrigatorio', duracao: [{ meses: 12 }], convocacao: [0.95, 0.5],
    idade: 25,
    alistamento: {
      masculino: 'Aos 25, o nome entra na lista de quem pode ser chamado às Forças Armadas. O centro de recrutamento confere os dados, o exame médico e as dispensas. Na mesa, uma pergunta: você quer servir?',
      feminino: 'Para as mulheres, servir é voluntário; só as da área da saúde têm registro obrigatório. O centro de recrutamento recebe inscrições.',
      dispensa: ['O centro de recrutamento carimbou a dispensa e pediu para manter o endereço em dia. A lista pode ser revista.', 'Passou pelo centro de recrutamento e saiu com a dispensa.']
    },
    forcas: { exercito: 'as Forças Terrestres da Ucrânia', marinha: 'a Marinha da Ucrânia', aeronautica: 'a Força Aérea da Ucrânia' },
    policia: 'a Polícia Nacional da Ucrânia',
    femininoDesde: 1993
  },
  esporte: {
    popularidade: { futebol: 1.3, volei: 0.9, basquete: 0.85, natacao: 0.9, atletismo: 1.0, lutas: 1.4, tenis: 1.05 },
    divisoes: ['campeonato amador da Ucrânia', 'Druha Liha', 'Persha Liha', 'Premier Liha'],
    acesso: { troca: [2, 2, 2] },
    // Com a guerra, vários clubes jogam longe da cidade de origem: o Shakhtar, de Donetsk, manda os jogos em Lviv desta temporada.
    clubes: [
      { nome: 'Dínamo de Kiev', artigo: 'o', porte: 'grande', cidade: 'Kiev' },
      { nome: 'Shakhtar Donetsk', artigo: 'o', porte: 'grande', cidade: 'Lviv' },
      { nome: 'Polissya', artigo: 'o', porte: 'grande', cidade: 'Jitomir' },
      { nome: 'Karpaty', artigo: 'o', porte: 'tradicional', cidade: 'Lviv' },
      { nome: 'Chornomorets', artigo: 'o', porte: 'tradicional', cidade: 'Odessa' },
      { nome: 'Zorya', artigo: 'o', porte: 'tradicional', cidade: 'Kiev' },
      { nome: 'Kryvbas', artigo: 'o', porte: 'tradicional', cidade: 'Kryvyi Rih' },
      { nome: 'LNZ', artigo: 'o', porte: 'regional', cidade: 'Cherkasy' },
      { nome: 'Kolos', artigo: 'o', porte: 'regional', cidade: 'Kovalivka' },
      { nome: 'Veres', artigo: 'o', porte: 'regional', cidade: 'Rivne' },
      { nome: 'Obolon', artigo: 'o', porte: 'regional', cidade: 'Kiev' },
      { nome: 'Livyi Bereh', artigo: 'o', porte: 'regional', cidade: 'Kiev' },
      { nome: 'FC Kharkiv', artigo: 'o', porte: 'regional', cidade: 'Carcóvia' },
      { nome: 'Epitsentr', artigo: 'o', porte: 'regional', cidade: 'Kamianets-Podilskyi' },
      { nome: 'Bukovyna', artigo: 'a', porte: 'regional', cidade: 'Chernivtsi' }
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o Serviço Nacional de Saúde da Ucrânia', custoPlano: 0.5 },
  migracao: { blocos: [], abertura: 'seletiva' }, // candidata à UE desde 2022; a proteção temporária na UE não é modelada
  sucessao: {
    // Código Civil (2003): filhos, cônjuge e pais dividem a primeira ordem; reserva de metade só a menores e incapazes.
    pais: 'UA', nome: 'Ucrânia', legitima: 0, necessarios: [], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.01, rotuloCusto: 'cartório e taxas', vacancia: 'o município'
  },
  nomes: {
    cortes: [1970, 2000],
    grupos: [{
      id: 'ua', peso: 100, sobrenome: 'um',
      masc: {
        antiga: ['Mykola', 'Ivan', 'Volodymyr', 'Vasyl', 'Petro', 'Hryhorii', 'Mykhailo', 'Anatolii', 'Viktor', 'Oleksii', 'Stepan', 'Leonid', 'Borys', 'Pavlo', 'Fedir', 'Yurii'],
        meio: ['Oleksandr', 'Serhii', 'Andrii', 'Oleh', 'Ihor', 'Dmytro', 'Vitalii', 'Ruslan', 'Yevhen', 'Roman', 'Taras', 'Bohdan', 'Maksym', 'Vadym', 'Denys', 'Artem'],
        nova: ['Artem', 'Matvii', 'Maksym', 'Tymofii', 'Danylo', 'Mark', 'Nazar', 'David', 'Illia', 'Zakhar', 'Bohdan', 'Demian', 'Solomon', 'Luka', 'Ostap', 'Yaroslav']
      },
      fem: {
        antiga: ['Halyna', 'Mariia', 'Nina', 'Liubov', 'Nadiia', 'Valentyna', 'Hanna', 'Kateryna', 'Olha', 'Vira', 'Raisa', 'Stefaniia', 'Yevheniia', 'Paraskeva', 'Lidiia', 'Tamara'],
        meio: ['Oksana', 'Natalia', 'Iryna', 'Svitlana', 'Olena', 'Tetiana', 'Liudmyla', 'Yuliia', 'Inna', 'Viktoriia', 'Anna', 'Alina', 'Mariana', 'Lesia', 'Khrystyna', 'Yana'],
        nova: ['Sofiia', 'Solomiia', 'Eva', 'Anna', 'Zlata', 'Emiliia', 'Mariia', 'Polina', 'Milana', 'Veronika', 'Daryna', 'Diana', 'Kira', 'Yeva', 'Oleksandra', 'Zoriana']
      },
      sobrenomes: ['Melnyk', 'Melnyk', 'Shevchenko', 'Shevchenko', 'Kovalenko', 'Bondarenko', 'Boiko', 'Tkachenko', 'Kravchenko', 'Kovalchuk', 'Koval', 'Oliinyk', 'Shevchuk', 'Polishchuk', 'Bondar', 'Tkachuk', 'Marchenko', 'Moroz', 'Lysenko', 'Rudenko', 'Savchenko', 'Petrenko', 'Kravchuk', 'Klymenko', 'Savchuk', 'Kuzmenko', 'Ponomarenko', 'Vasylenko', 'Karpenko', 'Havryliuk', 'Panchenko', 'Honchar']
    }]
  },
  fontes: [
    'PwC Worldwide Tax Summaries — Ukraine, Individual (revisão de 30/6/2026): 18% de imposto, imposto militar, contribuição paga pelo empregador.',
    'Temporada 2026–27 da Premier Liha (clubes e onde mandam os jogos).',
    'Mobilização: homens a partir dos 25 anos (abril de 2024). Lei da cidadania: 5 anos; cidadania múltipla legalizada em junho de 2025.',
    'Incerto: população e renda durante a guerra; as classes são estimativa do jogo.'
  ]
};

export const PAISES_EUROPA68: PerfilDePais[] = [PAISES_BAIXOS, BELGICA, POLONIA, UCRANIA];
