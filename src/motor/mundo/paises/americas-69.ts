/**
 * VIDA 69 · AMÉRICAS, SEGUNDA LEVA — Paraguai, Equador, Bolívia e Jamaica.
 * Convenções de `america-sul.ts`; fontes e o que NÃO foi conferido em `docs/notas/FONTES-PAISES-69.md`.
 */
import type { PerfilDePais } from '../tipos';
import { d, g, k, n } from './comum-69';

const PY_MASC = g(
  'Juan, José, Carlos, Luis, Ramón, Pedro, Miguel, Francisco, Julio, Antonio, Víctor, Roberto, Hugo, Rubén, Eladio, Cirilo, Porfirio, Blas, Derlis, Aníbal, Óscar, Alfredo',
  'Diego, Marcos, Fernando, Gustavo, Christian, Rodrigo, Derlis, Édgar, Arnaldo, Nelson, Richard, Osmar, Víctor, Enrique, Sergio, Iván, Néstor, Marcelo, César, Hernán',
  'Mateo, Santiago, Thiago, Matías, Bruno, Lucas, Benjamín, Sebastián, Alejandro, Joaquín, Tobías, Gael, Ángel, Liam, Samuel, David, Elías, Emanuel, Enzo, Fabrizio');
const PY_FEM = g(
  'María, Ramona, Juana, Teresa, Rosa, Blanca, Mirta, Gladys, Elvira, Francisca, Pastora, Lidia, Zunilda, Nidia, Carmen, Ana, Marta, Estela, Graciela, Petrona',
  'Liz, Lourdes, Patricia, Claudia, Carolina, Rocío, Natalia, Romina, Laura, Andrea, Larissa, Karina, Verónica, Fátima, Leticia, Noelia, Sandra, Diana, Cynthia, Mónica',
  'Sofía, Valentina, Isabella, Emma, Mía, Camila, Victoria, Luana, Antonella, Martina, Milagros, Abigaíl, Jazmín, Lucía, Fiorella, Guadalupe, Renata, Zoe, Catalina, Bianca');

export const PARAGUAI: PerfilDePais = {
  id: 'PY',
  gentilico: ['paraguaio', 'paraguaia'],
  idiomas: ['guarani', 'espanhol'],
  divisao: { tipo: ['departamento', 'departamentos'], lista: [
    d('ASU', 'Assunção', 1.18, 1.2), d('CEN', 'Central', 1.05, 1.05), d('APA', 'Alto Paraná', 1.05, 1.05), d('ITA', 'Itapúa'), d('CAG', 'Caaguazú', 0.9, 0.88),
    d('AMA', 'Amambay', 0.95, 0.95), d('GUA', 'Guairá', 0.9, 0.86), d('CON', 'Concepción', 0.9, 0.85), d('BOQ', 'Boquerón', 1, 1.02), d('NEE', 'Ñeembucú', 0.88, 0.82)
  ] },
  cidades: [
    ['Assunção', 'ASU', 'metropole', 'capital|sede|litoral'], ['Luque', 'CEN', 'metropolitana', 'metro:Assunção'], ['San Lorenzo', 'CEN', 'metropolitana', 'metro:Assunção'],
    ['Capiatá', 'CEN', 'metropolitana', 'metro:Assunção'], ['Villeta', 'CEN', 'pequena', 'litoral'], ['Ciudad del Este', 'APA', 'metropole', 'sede|litoral'], ['Encarnación', 'ITA', 'capital', 'sede|litoral'],
    ['Coronel Oviedo', 'CAG', 'capital', 'sede'], ['Pedro Juan Caballero', 'AMA', 'capital', 'sede'], ['Villarrica', 'GUA', 'capital', 'sede'], ['Concepción', 'CON', 'capital', 'sede|litoral'],
    ['Filadélfia', 'BOQ', 'pequena', 'sede'], ['Pilar', 'NEE', 'pequena', 'sede|litoral']
  ],
  economia: { classes: { vulneravel: 24, trabalhadora: 34, media_baixa: 21, media: 15, alta: 6 }, moradia: 0.85, importaUsados: true, salarioMinimo: 2798309, informalidade: 0.62, inflacao: 0.04, volatilidade: 0.7 },
  trabalho: {
    mesesPagos: 13, contribuicao: { aliquota: [0.09, 0.09] }, impostoRenda: { isencao: 6666667, aliquota: 0.08 },
    rescisao: { nome: 'indenização por demissão', mesesPorAno: 0.5 },
    previdencia: { idade: [60, 60], anos: [25, 25], reposicao: 0.7, nome: 'o IPS' },
    concurso: true, contratoFormal: 'emprego com IPS'
  },
  educacao: {
    etapas: { fundamental: 'educação escolar básica', medio: 'ensino médio', serieMedio: 'ano', publica: { creche: 'a creche do município', fundamental: 'a escola pública do bairro', medio: 'o colégio nacional' } },
    ingresso: 'candidatura', exame: { nome: 'exame de ingresso', artigo: 'o' }, publicaCobra: 0, bolsa: { nome: 'bolsa Itaipu-Becal', teto: 1.5 }, cotas: false, privadaComum: true
  },
  politica: {
    sistema: 'república presidencialista unitária, com Congresso bicameral',
    cargos: {
      vereador: { titulo: ['concejal', 'concejala'], anos: 5, idade: 23, casa: 'a Junta Municipal' },
      prefeito: { titulo: ['intendente', 'intendenta'], anos: 5, idade: 25, casa: 'a Intendência Municipal' },
      deputado_estadual: { titulo: ['concejal departamental', 'concejala departamental'], anos: 5, idade: 25, casa: 'a Junta Departamental' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 25, casa: 'a Câmara de Deputados' },
      senador: { titulo: ['senador', 'senadora'], anos: 5, idade: 35, casa: 'o Senado' },
      governador: { titulo: ['governador', 'governadora'], anos: 5, idade: 30, casa: 'o Governo Departamental' }
    },
    eleicoes: { local: [2026, 5], geral: [2028, 5] }, mes: 3, obrigatorio: true, partidosReais: false
  },
  militar: { servico: 'obrigatorio', duracao: [{ meses: 12 }], idade: 18, forcas: { exercito: 'o Exército Paraguaio', marinha: 'a Armada Paraguaia', aeronautica: 'a Força Aérea Paraguaia' }, policia: 'a Polícia Nacional' },
  esporte: {
    popularidade: { futebol: 1.5, volei: 0.8, futsal: 1.2, basquete: 0.7, tenis: 0.8, atletismo: 0.7, lutas: 0.7, natacao: 0.6 },
    divisoes: ['Primera C e ligas do interior', 'Primera B', 'División Intermedia', 'División de Honor'],
    clubes: [
      ...k('grande', 'Olimpia@Assunção, Cerro Porteño@Assunção, Libertad@Assunção'),
      ...k('tradicional', 'Guaraní@Assunção, Nacional@Assunção, Sportivo Luqueño@Luque, 2 de Mayo@Pedro Juan Caballero, Sportivo Trinidense@Assunção, Sportivo Ameliano@Villeta'),
      ...k('regional', 'Recoleta@Assunção, Rubio Ñu@Assunção, San Lorenzo@San Lorenzo, Tembetary@Assunção, General Caballero@Assunção')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o IPS e os hospitais do Ministério da Saúde', custoPlano: 0.6 },
  migracao: { blocos: ['mercosul'], abertura: 'aberta' },
  sucessao: {
    pais: 'PY', nome: 'Paraguai', legitima: 4 / 5, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 3, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.03, rotuloCusto: 'custas do processo de sucessão (não há imposto sobre herança)', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A Constituição paraguaia define o casamento como a união de um homem e uma mulher.', escolaObrigatoriaAte: 17, vidaNoturna: 20 },
  nomes: { cortes: [1975, 2005], grupos: [{
    id: 'py', peso: 1, sobrenome: 'dois', masc: PY_MASC, fem: PY_FEM,
    sobrenomes: n('González, Benítez, Martínez, López, Giménez, Vera, Duarte, Ramírez, Villalba, Fernández, Gómez, Acosta, Rojas, Ortiz, Cáceres, Ayala, Rodríguez, Báez, Aquino, Cabrera, Franco, Romero, Galeano, Núñez, Torres, Alvarenga, Sosa, Riveros, Cardozo, Ortega, Mendoza, Ferreira, Paredes, Insfrán, Colmán, Ovelar, Bogado, Almirón, Barrios, Cristaldo')
  }] },
  fontes: [
    'Decreto 6225/2026 (salário mínimo de 3.044.000 guaranis desde 1/7/2026)', 'PwC Worldwide Tax Summaries — Paraguay, Individual (2026)',
    'Wikipédia — 2026 Copa de Primera (clubes e cidades)', 'Constitución Nacional de 1992, arts. 52, 129, 182, 221 e 223 (não relida)', 'Código Civil paraguaio, sucessões (não relido)'
  ]
};

const EC_NOMES = {
  masc: g(
    'Luis, José, Carlos, Jorge, Segundo, Manuel, Ángel, Víctor, Juan, Miguel, Washington, Galo, Marco, César, Wilson, Milton, Gonzalo, Vicente, Hernán, Rodrigo',
    'Cristian, Diego, Byron, Darwin, Jefferson, Christian, Andrés, Edison, Fabián, Santiago, Roberto, Danny, Freddy, Geovanny, Marlon, Javier, Paúl, Stalin, Klever, David',
    'Mateo, Dylan, Liam, Matías, Thiago, Joaquín, Sebastián, Emiliano, Martín, Isaac, Elías, Gael, Kevin, Moisés, Ian, Adrián, Alejandro, Nicolás, Josué, Felipe'),
  fem: g(
    'María, Rosa, Luz, Blanca, Carmen, Martha, Gloria, Mercedes, Piedad, Zoila, Teresa, Narcisa, Laura, Beatriz, Fanny, Susana, Elvia, Olga, Norma, Bertha',
    'Verónica, Diana, Gabriela, Jessica, Karina, Mónica, Paola, Alexandra, Andrea, Viviana, Mayra, Johanna, Tatiana, Lorena, Silvia, Katherine, Ximena, Maritza, Evelyn, Vanessa',
    'Emily, Danna, Valentina, Sofía, Isabella, Doménica, Camila, Amelia, Aitana, Emma, Samantha, Luciana, Ariana, Victoria, Renata, Julieta, Romina, Scarlett, Abigail, Paula')
};
export const EQUADOR: PerfilDePais = {
  id: 'EC',
  gentilico: ['equatoriano', 'equatoriana'],
  idiomas: ['espanhol', 'quíchua'],
  divisao: { tipo: ['província', 'províncias'], lista: [
    d('P', 'Pichincha', 1.12, 1.18), d('G', 'Guayas', 1.05, 1.06), d('A', 'Azuay', 1.06, 1.04), d('M', 'Manabí', 0.92, 0.88), d('T', 'Tungurahua', 0.94, 0.94), d('O', 'El Oro', 0.94, 0.94),
    d('L', 'Loja', 0.95, 0.9), d('I', 'Imbabura', 0.93, 0.9), d('E', 'Esmeraldas', 0.88, 0.82), d('W', 'Galápagos', 1.5, 1.3), d('H', 'Chimborazo', 0.9, 0.86)
  ] },
  cidades: [
    ['Quito', 'P', 'metropole', 'capital|sede'], ['Sangolquí', 'P', 'metropolitana', 'metro:Quito'], ['Guayaquil', 'G', 'metropole', 'sede|litoral'], ['Durán', 'G', 'metropolitana', 'metro:Guayaquil'],
    ['Cuenca', 'A', 'capital', 'sede'], ['Manta', 'M', 'polo', 'litoral'], ['Portoviejo', 'M', 'capital', 'sede'], ['Ambato', 'T', 'capital', 'sede'], ['Machala', 'O', 'capital', 'sede|litoral'],
    ['Loja', 'L', 'capital', 'sede'], ['Ibarra', 'I', 'capital', 'sede'], ['Atuntaqui', 'I', 'pequena'], ['Esmeraldas', 'E', 'capital', 'sede|litoral'], ['Riobamba', 'H', 'capital', 'sede'], ['Puerto Ayora', 'W', 'pequena', 'litoral']
  ],
  economia: { classes: { vulneravel: 28, trabalhadora: 33, media_baixa: 20, media: 14, alta: 5 }, moradia: 0.85, salarioMinimo: 460, informalidade: 0.68, inflacao: 0.02, volatilidade: 0.8 },
  trabalho: {
    mesesPagos: 14, contribuicao: { aliquota: [0.0945, 0.0945] }, impostoRenda: { isencao: 1017, aliquota: 0.1 },
    rescisao: { nome: 'indenização por dispensa intempestiva', mesesPorAno: 1 }, seguroDesemprego: { meses: 5, reposicao: 0.6 },
    previdencia: { idade: [60, 60], anos: [30, 30], reposicao: 0.75, nome: 'o IESS' }, concurso: true, contratoFormal: 'emprego com IESS'
  },
  educacao: {
    etapas: { fundamental: 'educação geral básica', medio: 'bachillerato', serieMedio: 'ano', publica: { creche: 'o centro de desenvolvimento infantil', fundamental: 'a escola fiscal do bairro', medio: 'o colégio fiscal' } },
    ingresso: 'candidatura', exame: { nome: 'exame de admissão', artigo: 'o' }, publicaCobra: 0, cotas: true, privadaComum: true
  },
  politica: {
    sistema: 'república presidencialista unitária, com Assembleia Nacional de uma só câmara',
    cargos: {
      vereador: { titulo: ['concejal', 'concejala'], anos: 4, idade: 18, casa: 'o Concejo Municipal' },
      prefeito: { titulo: ['alcalde', 'alcaldesa'], anos: 4, idade: 18, casa: 'a Alcaldía' },
      governador: { titulo: ['prefeito provincial', 'prefeita provincial'], anos: 4, idade: 18, casa: 'a Prefeitura Provincial' },
      deputado_federal: { titulo: ['assembleísta', 'assembleísta'], anos: 4, idade: 18, casa: 'a Assembleia Nacional' }
    },
    eleicoes: { local: [2027, 4], geral: [2029, 4] }, mes: 1, obrigatorio: true, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército do Equador', marinha: 'a Armada do Equador', aeronautica: 'a Força Aérea Equatoriana' }, policia: 'a Polícia Nacional do Equador' },
  esporte: {
    popularidade: { futebol: 1.4, volei: 1.1, atletismo: 1.0, lutas: 0.9, natacao: 0.8, tenis: 0.8, basquete: 0.8 },
    divisoes: ['ligas de bairro e cantão', 'Segunda Categoría', 'Serie B', 'Serie A'],
    clubes: [
      ...k('grande', 'Barcelona de Guayaquil@Guayaquil, LDU Quito@Quito, Independiente del Valle@Sangolquí, Emelec@Guayaquil'),
      ...k('tradicional', 'Aucas@Quito, a:Universidad Católica@Quito, El Nacional@Quito, Deportivo Cuenca@Cuenca, Delfín@Manta, Macará@Ambato, Técnico Universitario@Ambato, Orense@Machala'),
      ...k('regional', 'Mushuc Runa@Ambato, Manta FC@Manta, Libertad de Loja@Loja, Guayaquil City@Guayaquil, Leones@Atuntaqui')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o IESS e os hospitais do Ministério da Saúde', custoPlano: 0.65 },
  migracao: { blocos: ['mercosul'], abertura: 'seletiva' },
  sucessao: {
    pais: 'EC', nome: 'Equador', legitima: 3 / 4, necessarios: ['descendentes', 'ascendentes'], conjugeComDescendentes: false, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.05, rotuloCusto: 'imposto sobre herança e custas de cartório', vacancia: 'o Estado'
  },
  regras: { escolaObrigatoriaAte: 17, trabalho: { minima: 15 }, direcao: { plena: 18, autoescolaObrigatoria: true } },
  nomes: { cortes: [1975, 2005], grupos: [
    { id: 'ec', peso: 0.8, sobrenome: 'dois', ...EC_NOMES, sobrenomes: n('Zambrano, Sánchez, García, Rodríguez, Cedeño, Vera, Mendoza, López, Torres, Castro, Moreira, Morales, Vargas, Loor, Macías, Ortiz, Jiménez, Suárez, Reyes, Flores, Andrade, Ramírez, Herrera, Romero, Mora, Delgado, Intriago, Alvarado, Espinoza, Cevallos, Villacís, Chávez, Bravo, Salazar, Vallejo, Carrera, Paredes, Benítez, Aguirre, Ponce') },
    { id: 'ec_serra', peso: 0.2, divisoes: ['P', 'T', 'H', 'I', 'A'], sobrenome: 'dois', ...EC_NOMES, sobrenomes: n('Guamán, Quishpe, Chicaiza, Tipán, Toapanta, Caiza, Lema, Morocho, Yumbo, Sisa, Chango, Pilco, Tituaña, Farinango, Cachiguango, Maldonado, Males, Conejo, Pichisaca, Quizhpi, Simbaña, Llumiquinga, Yánez') }
  ] },
  fontes: [
    'Acuerdo Ministerial do Ministério do Trabalho (SBU de 482 dólares em 2026)', 'PwC Worldwide Tax Summaries — Ecuador, Individual (2026): IESS 9,45%; isenção de 12.208 dólares',
    'Wikipédia — 2026 Liga Pro Serie A (clubes e cidades)', 'Corte Constitucional, 2019 (casamento igualitário; não relida)', 'Código Civil equatoriano, sucessões (não relido)'
  ]
};

const BO_NOMES = {
  masc: g(
    'Juan, José, Luis, Carlos, Félix, Mario, Jorge, Pedro, Víctor, Hugo, Francisco, Julio, René, Freddy, Walter, Gonzalo, Eusebio, Severino, Emilio, Roberto, Zenón, Teodoro',
    'Edwin, Marcelo, Rolando, Ramiro, Javier, Fernando, Wilson, Rubén, Juan Carlos, Álvaro, Franz, Limber, Iván, Grover, Ronald, Richard, Henry, Óscar, Boris, David',
    'Mateo, Santiago, Thiago, Liam, Dylan, Matías, Sebastián, Joaquín, Adrián, Alejandro, Diego, Gael, Samuel, Leonel, Benjamín, Ian, Rodrigo, Fabricio, Jhon, Josué'),
  fem: g(
    'María, Juana, Rosa, Julia, Carmen, Martha, Teresa, Lidia, Victoria, Elena, Margarita, Isabel, Gregoria, Felipa, Nancy, Sabina, Ana, Gladys, Basilia, Marina',
    'Claudia, Patricia, Sandra, Verónica, Roxana, Silvia, Miriam, Jhenny, Lourdes, Carla, Karen, Mónica, Paola, Wendy, Maribel, Norma, Beatriz, Ximena, Gabriela, Daniela',
    'Luciana, Valentina, Camila, Mía, Isabella, Sofía, Briana, Alejandra, Fernanda, Antonella, Zoe, Aitana, Belén, Emily, Nicole, Abigail, Danna, Milena, Samira, Nayra')
};
export const BOLIVIA: PerfilDePais = {
  id: 'BO',
  gentilico: ['boliviano', 'boliviana'],
  idiomas: ['espanhol', 'quéchua', 'aimará', 'guarani'],
  divisao: { tipo: ['departamento', 'departamentos'], lista: [
    d('L', 'La Paz', 1.02, 1.04), d('S', 'Santa Cruz', 1.1, 1.14), d('C', 'Cochabamba'), d('H', 'Chuquisaca', 0.93, 0.88), d('O', 'Oruro', 0.92, 0.9), d('P', 'Potosí', 0.88, 0.84), d('T', 'Tarija', 1, 1.02), d('B', 'Beni', 0.96, 0.92), d('N', 'Pando', 1, 0.95)
  ] },
  cidades: [
    ['La Paz', 'L', 'metropole', 'sede'], ['El Alto', 'L', 'metropolitana', 'metro:La Paz'], ['Santa Cruz de la Sierra', 'S', 'metropole', 'sede'], ['Montero', 'S', 'polo'], ['Cochabamba', 'C', 'metropole', 'sede'],
    ['Entre Ríos', 'C', 'pequena'], ['Sucre', 'H', 'capital', 'capital|sede'], ['Oruro', 'O', 'capital', 'sede'], ['Potosí', 'P', 'capital', 'sede'], ['Uyuni', 'P', 'pequena'], ['Tarija', 'T', 'capital', 'sede'],
    ['Trinidad', 'B', 'capital', 'sede'], ['Cobija', 'N', 'capital', 'sede'], ['Copacabana', 'L', 'pequena', 'litoral']
  ],
  economia: { classes: { vulneravel: 31, trabalhadora: 34, media_baixa: 19, media: 12, alta: 4 }, moradia: 0.8, salarioMinimo: 2500, informalidade: 0.8, inflacao: 0.09, volatilidade: 1.6 },
  trabalho: {
    mesesPagos: 13, contribuicao: { aliquota: [0.1271, 0.1271] }, impostoRenda: { isencao: 10000, aliquota: 0.13 },
    rescisao: { nome: 'indenização por tempo de serviço e desahucio', mesesPorAno: 1.3 },
    previdencia: { idade: [58, 58], anos: [10, 10], reposicao: 0.45, nome: 'a Gestora Pública', artigo: 'a' },
    concurso: true, contratoFormal: 'emprego com aportes'
  },
  educacao: {
    etapas: { fundamental: 'primária comunitária', medio: 'secundária comunitária', serieMedio: 'ano', publica: { creche: 'o centro infantil do bairro', fundamental: 'a unidade educativa fiscal', medio: 'o colégio fiscal' } },
    ingresso: 'candidatura', exame: { nome: 'exame de dispensa', artigo: 'o' }, publicaCobra: 0, cotas: false, privadaComum: false
  },
  politica: {
    sistema: 'Estado plurinacional, presidencialista, com governo e Parlamento em La Paz e capital constitucional em Sucre',
    cargos: {
      vereador: { titulo: ['concejal', 'concejala'], anos: 5, idade: 18, casa: 'o Concejo Municipal' },
      prefeito: { titulo: ['alcalde', 'alcaldesa'], anos: 5, idade: 21, casa: 'a Alcaldía' },
      deputado_estadual: { titulo: ['assembleísta departamental', 'assembleísta departamental'], anos: 5, idade: 18, casa: 'a Assembleia Departamental' },
      governador: { titulo: ['governador', 'governadora'], anos: 5, idade: 25, casa: 'o Governo Departamental' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 18, casa: 'a Câmara de Deputados' },
      senador: { titulo: ['senador', 'senadora'], anos: 5, idade: 18, casa: 'o Senado' }
    },
    eleicoes: { local: [2026, 5], geral: [2030, 5] }, mes: 7, obrigatorio: true, partidosReais: false
  },
  militar: { servico: 'obrigatorio', duracao: [{ meses: 24 }, { desde: [2014, 1], meses: 12 }], idade: 18, forcas: { exercito: 'o Exército da Bolívia', marinha: 'a Armada Boliviana, que navega no Titicaca e nos rios', aeronautica: 'a Força Aérea Boliviana' }, policia: 'a Polícia Boliviana' },
  esporte: {
    popularidade: { futebol: 1.4, volei: 0.9, futsal: 1.1, basquete: 0.8, atletismo: 0.8, lutas: 0.8, tenis: 0.6, natacao: 0.5 },
    divisoes: ['ligas provinciais', 'campeonatos departamentais', 'Copa Simón Bolívar', 'División Profesional'],
    clubes: [
      ...k('grande', 'Bolívar@La Paz, The Strongest@La Paz, Always Ready@El Alto, Oriente Petrolero@Santa Cruz de la Sierra, Blooming@Santa Cruz de la Sierra'),
      ...k('tradicional', 'Jorge Wilstermann@Cochabamba, Aurora@Cochabamba, Nacional Potosí@Potosí, Real Potosí@Potosí, GV San José@Oruro, Guabirá@Montero, Independiente Petrolero@Sucre, San Antonio Bulo Bulo@Entre Ríos'),
      ...k('regional', 'Real Tomayapo@Tarija, Universitario de Vinto@Cochabamba, ABB@El Alto, Real Oruro@Oruro')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o SUS boliviano e as caixas de saúde', custoPlano: 0.55 },
  migracao: { blocos: ['mercosul'], abertura: 'seletiva' },
  sucessao: {
    pais: 'BO', nome: 'Bolívia', legitima: 4 / 5, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.03, rotuloCusto: 'imposto de transmissão gratuita e custas de cartório', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A lei boliviana reserva o casamento a um homem e uma mulher. Desde 2022 existe o registro da união livre.', escolaObrigatoriaAte: 17, trabalho: { minima: 14 } },
  nomes: { cortes: [1975, 2005], grupos: [
    { id: 'bo_andino', peso: 0.62, divisoes: ['L', 'O', 'P', 'C', 'H'], sobrenome: 'dois', ...BO_NOMES, sobrenomes: n('Mamani, Quispe, Condori, Choque, Flores, Apaza, Huanca, Colque, Ticona, Chambi, Limachi, Copa, Poma, Nina, Calle, Alanoca, Callisaya, Yujra, Cruz, Rojas, Vargas, Gutiérrez, Fernández, Rodríguez, López, Gonzales, Chávez, Mendoza, Villca, Cayo, Marca, Laura, Tarqui, Canaviri') },
    { id: 'bo_leste', peso: 0.38, sobrenome: 'dois', ...BO_NOMES, sobrenomes: n('Suárez, Rojas, Gutiérrez, Vaca, Justiniano, Roca, Flores, Fernández, Vargas, Méndez, Ortiz, Áñez, Saucedo, Salvatierra, Pedraza, Parada, Cuéllar, Aguilera, Montero, Cabrera, Égüez, Antelo, Barba, Moreno, Castedo, Hurtado, Paz, Soliz, Ribera, Céspedes, Terrazas, Arce') }
  ] },
  fontes: [
    'Decreto Supremo 5516 (salário mínimo de 3.300 bolivianos em 2026)', 'PwC Worldwide Tax Summaries — Bolivia, Individual (2026): aporte de 12,71%; RC-IVA de 13%',
    'Wikipédia — 2026 FBF División Profesional (clubes e cidades)', 'Constitución Política del Estado de 2009, arts. 6, 63, 249 (não relida)', 'Código Civil boliviano, sucessões (não relido)'
  ]
};

export const JAMAICA: PerfilDePais = {
  id: 'JM',
  gentilico: ['jamaicano', 'jamaicana'],
  idiomas: ['inglês', 'patoá jamaicano'],
  divisao: { tipo: ['paróquia', 'paróquias'], lista: [
    d('KSA', 'Kingston e Saint Andrew', 1.15, 1.15), d('CAT', 'Saint Catherine', 1, 0.98), d('CLA', 'Clarendon', 0.9, 0.88), d('MAN', 'Manchester', 0.97, 0.96), d('ELI', 'Saint Elizabeth', 0.9, 0.86),
    d('JAM', 'Saint James', 1.08, 1.02), d('ANN', 'Saint Ann', 1, 0.95), d('POR', 'Portland', 0.9, 0.84), d('WES', 'Westmoreland', 0.94, 0.9)
  ] },
  cidades: [
    ['Kingston', 'KSA', 'metropole', 'capital|sede|litoral'], ['Portmore', 'CAT', 'metropolitana', 'metro:Kingston|litoral'], ['Spanish Town', 'CAT', 'metropolitana', 'metro:Kingston|sede'], ['Sligoville', 'CAT', 'pequena'],
    ['Montego Bay', 'JAM', 'capital', 'sede|litoral'], ['May Pen', 'CLA', 'polo', 'sede'], ['Chapelton', 'CLA', 'pequena'], ['Mandeville', 'MAN', 'polo', 'sede'], ['Treasure Beach', 'ELI', 'pequena', 'litoral'],
    ['Ocho Rios', 'ANN', 'polo', 'litoral'], ['Runaway Bay', 'ANN', 'pequena', 'litoral'], ['Port Antonio', 'POR', 'pequena', 'sede|litoral'], ['Negril', 'WES', 'pequena', 'litoral']
  ],
  economia: { classes: { vulneravel: 24, trabalhadora: 35, media_baixa: 21, media: 14, alta: 6 }, moradia: 1.1, importaUsados: true, salarioMinimo: 65000, informalidade: 0.55, inflacao: 0.05, volatilidade: 0.9 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.0725, 0.0725], teto: 416667 }, impostoRenda: { isencao: 158530, aliquota: 0.25 },
    rescisao: { nome: 'redundancy payment', mesesPorAno: 0.5 },
    previdencia: { idade: [65, 65], anos: [10, 10], reposicao: 0.25, nome: 'o NIS' }, concurso: false, contratoFormal: 'emprego registrado no NIS'
  },
  educacao: {
    etapas: { fundamental: 'escola primária e secundária', medio: 'sixth form', serieMedio: 'ano', publica: { creche: 'a basic school do bairro', fundamental: 'a escola pública do bairro', medio: 'a high school pública' } },
    ingresso: 'candidatura', exame: { nome: 'CAPE', artigo: 'o' }, publicaCobra: 0.35, credito: { nome: "empréstimo do Students' Loan Bureau" }, cotas: false, privadaComum: false
  },
  politica: {
    sistema: 'monarquia constitucional parlamentarista; quem governa é o primeiro-ministro',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 4, idade: 18, casa: 'a Municipal Corporation' },
      deputado_federal: { titulo: ['membro do Parlamento', 'membro do Parlamento'], anos: 5, idade: 21, casa: 'a Câmara dos Representantes' }
    },
    eleicoes: { local: [2028, 4], geral: [2030, 5] }, mes: 8, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Regimento da Jamaica', marinha: 'a Guarda Costeira da Jamaica', aeronautica: 'a Ala Aérea da Força de Defesa' }, policia: 'a Jamaica Constabulary Force' },
  esporte: {
    popularidade: { atletismo: 1.9, futebol: 1.2, basquete: 0.9, natacao: 0.7, lutas: 0.8, volei: 0.6, tenis: 0.6 },
    divisoes: ['ligas de paróquia', 'Major League', 'JFF Championship', 'Jamaica Premier League'],
    clubes: [
      ...k('grande', 'Cavalier@Kingston, Mount Pleasant@Runaway Bay, Waterhouse@Kingston, Arnett Gardens@Kingston'),
      ...k('tradicional', 'Tivoli Gardens@Kingston, Portmore United@Portmore, Montego Bay United@Montego Bay, Harbour View@Kingston, Humble Lion@Sligoville, Dunbeholden@Portmore'),
      ...k('regional', 'Molynes United@Kingston, Racing United@Portmore, Chapelton Maroons@Chapelton, Treasure Beach FC@Treasure Beach, Spanish Town Police@Spanish Town')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'os hospitais públicos', custoPlano: 0.7 },
  migracao: { blocos: ['caricom'], abertura: 'seletiva' },
  sucessao: {
    pais: 'JM', nome: 'Jamaica', legitima: 0, necessarios: [], conjugeComDescendentes: true, conjugeComAscendentes: [2 / 3, 2 / 3],
    representacao: true, colaterais: true, meacao: false, custoTransmissao: 0.04, rotuloCusto: 'imposto de transmissão e custas do probate', vacancia: 'a Coroa'
  },
  regras: { semCasamentoIgualitario: 'A Constituição jamaicana define o casamento como a união de um homem e uma mulher.', direcao: { aprendiz: { idade: 17, nome: "learner's permit" }, plena: 18, autoescolaObrigatoria: false } },
  nomes: { cortes: [1975, 2000], grupos: [{
    id: 'jm', peso: 1, sobrenome: 'um',
    masc: g('Winston, Desmond, Neville, Errol, Clive, Lloyd, Vincent, Trevor, Donovan, Carlton, Delroy, Leroy, Barrington, Clifton, Glenroy, Horace, Rupert, Everton, Lascelles, Percival, Linton, Courtney',
      'Andre, Kemar, Omar, Damion, Ricardo, Jermaine, Oneil, Shane, Marlon, Dwayne, Garfield, Kirk, Romaine, Nicholas, Orville, Richard, Sheldon, Fabian, Conroy, Rohan',
      'Jayden, Tyrese, Akeem, Rasheed, Daniel, Joshua, Aiden, Malik, Kymani, Zion, Jahmar, Tajay, Nathaniel, Christopher, Dante, Rojae, Javaughn, Elijah, Micah, Kaheem'),
    fem: g('Beverley, Marcia, Hyacinth, Sonia, Merlene, Carmen, Dorothy, Pauline, Norma, Lorna, Yvonne, Verona, Claudette, Sylvia, Olive, Gloria, Icilda, Myrtle, Paulette, Joyce, Una, Delores',
      'Nadine, Keisha, Tanya, Simone, Camille, Kerry-Ann, Nicole, Tamara, Stacy-Ann, Latoya, Shelly-Ann, Natalee, Charmaine, Karen, Marsha, Tashana, Sherine, Racquel, Peta-Gaye, Alicia',
      'Brianna, Shanice, Tianna, Amoy, Gabrielle, Jada, Abigail, Shaniah, Kayla, Danielle, Zara, Toni-Ann, Aaliyah, Rihanna, Naomi, Janae, Khadijah, Britney, Imani, Ariana'),
    sobrenomes: n('Brown, Williams, Smith, Campbell, Johnson, Clarke, Grant, Reid, Gordon, Thompson, Morgan, Davis, Bailey, Wright, Miller, Lewis, Francis, Henry, Robinson, Powell, Stewart, Edwards, Scott, Palmer, Allen, Bennett, Walker, Blake, Samuels, Dixon, Anderson, Richards, McKenzie, Wilson, Taylor, Graham, Nelson, Barrett, Lawrence, Chin')
  }] },
  fontes: [
    'PwC Worldwide Tax Summaries — Jamaica, Individual (2026): isenção de 1.902.360 dólares jamaicanos; NIS, NHT e Education Tax', 'Ministry of Labour (mínimo de 17.000 por semana desde 1/7/2026)',
    'Wikipédia — 2026–27 Jamaica Premier League (clubes e cidades)', 'Constitution of Jamaica, s. 18 (não relida)'
  ]
};

export const PAISES_AMERICA_SUL69: PerfilDePais[] = [PARAGUAI, EQUADOR, BOLIVIA];
export const PAISES_CARIBE69: PerfilDePais[] = [JAMAICA];
