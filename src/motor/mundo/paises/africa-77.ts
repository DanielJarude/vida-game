/**
 * VIDA 77 · ÁFRICA, TERCEIRA LEVA — Moçambique, Cabo Verde, Argélia e Etiópia.
 * Convenções de `africa.ts`; fontes e o que NÃO foi conferido em `docs/notas/FONTES-PAISES-77.md`.
 */
import type { PerfilDePais } from '../tipos';
import { d, g, k, n } from './comum-69';

export const MOCAMBIQUE: PerfilDePais = {
  id: 'MZ',
  gentilico: ['moçambicano', 'moçambicana'],
  idiomas: ['português', 'emakhuwa', 'xichangana', 'cisena'],
  divisao: { tipo: ['província', 'províncias'], lista: [
    d('MPM', 'Cidade de Maputo', 1.3, 1.35), d('L', 'Maputo', 1.1, 1.1), d('G', 'Gaza', 0.9, 0.86), d('I', 'Inhambane', 0.94, 0.88), d('S', 'Sofala', 1, 1), d('B', 'Manica', 0.9, 0.88), d('T', 'Tete', 1.02, 1.05),
    d('Q', 'Zambézia', 0.86, 0.78), d('N', 'Nampula', 0.9, 0.84), d('A', 'Niassa', 0.84, 0.78), d('P', 'Cabo Delgado', 0.94, 0.86)
  ] },
  cidades: [
    ['Maputo', 'MPM', 'metropole', 'capital|sede|litoral'], ['Matola', 'L', 'metropolitana', 'metro:Maputo|sede|litoral'], ['Xinavane', 'L', 'pequena'], ['Xai-Xai', 'G', 'polo', 'sede|litoral'], ['Chibuto', 'G', 'pequena'], ['Inhambane', 'I', 'pequena', 'sede|litoral'],
    ['Maxixe', 'I', 'pequena', 'litoral'], ['Vilankulo', 'I', 'pequena', 'litoral'], ['Beira', 'S', 'capital', 'sede|litoral'], ['Dondo', 'S', 'pequena'], ['Chimoio', 'B', 'capital', 'sede'], ['Tete', 'T', 'capital', 'sede'], ['Songo', 'T', 'pequena'],
    ['Quelimane', 'Q', 'capital', 'sede|litoral'], ['Mocuba', 'Q', 'polo'], ['Nampula', 'N', 'metropole', 'sede'], ['Nacala', 'N', 'polo', 'litoral'], ['Lichinga', 'A', 'polo', 'sede'], ['Pemba', 'P', 'polo', 'sede|litoral']
  ],
  economia: { classes: { vulneravel: 52, trabalhadora: 27, media_baixa: 11, media: 8, alta: 2 }, moradia: 1.05, importaUsados: true, salarioMinimo: 9497, informalidade: 0.85, inflacao: 0.045, volatilidade: 1.2 },
  trabalho: {
    mesesPagos: 13, // o 13º é costume no Estado e nas empresas formais
    contribuicao: { aliquota: [0.03, 0.03] }, impostoRenda: { isencao: 18750, aliquota: 0.18 },
    rescisao: { nome: 'indenização por demissão', mesesPorAno: 0.7 },
    previdencia: { idade: [60, 55], anos: [20, 20], reposicao: 0.45, nome: 'o INSS de Moçambique' }, concurso: true, contratoFormal: 'contrato com registro na segurança social'
  },
  educacao: {
    etapas: { fundamental: 'ensino básico', medio: 'ensino secundário', serieMedio: 'ano', publica: { creche: 'a escolinha comunitária', fundamental: 'a escola primária pública', medio: 'a escola secundária pública' } },
    ingresso: 'exame_nacional', exame: { nome: 'exame de admissão', artigo: 'o' }, publicaCobra: 0.15, bolsa: { nome: 'bolsa do Instituto de Bolsas', teto: 1.5 }, cotas: false, privadaComum: false,
    notas: { max: 20, aprovacao: 10, casas: 0 }
  },
  politica: {
    sistema: 'república presidencialista, com Assembleia da República de uma só câmara',
    cargos: {
      vereador: { titulo: ['membro da Assembleia Autárquica', 'membro da Assembleia Autárquica'], anos: 5, idade: 18, casa: 'a Assembleia Autárquica' },
      deputado_estadual: { titulo: ['membro da Assembleia Provincial', 'membro da Assembleia Provincial'], anos: 5, idade: 18, casa: 'a Assembleia Provincial' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 18, casa: 'a Assembleia da República' }
    },
    eleicoes: { local: [2028, 5], geral: [2029, 5] }, mes: 9, obrigatorio: false, partidosReais: false
  },
  militar: {
    // Lei de dezembro de 2023, em vigor 180 dias depois: de dois para cinco anos (seis nas forças especiais, não modelado).
    servico: 'seletivo', duracao: [{ meses: 24 }, { desde: [2024, 7], meses: 60 }], idade: 18, femininoDesde: 1997, femininoObrigatorioDesde: 1997,
    forcas: { exercito: 'o Exército de Moçambique', marinha: 'a Marinha de Guerra de Moçambique', aeronautica: 'a Força Aérea de Moçambique' }, policia: 'a PRM'
  },
  esporte: {
    popularidade: { futebol: 1.5, basquete: 1.2, atletismo: 1.0, volei: 0.6, natacao: 0.6, lutas: 0.8, tenis: 0.4 },
    divisoes: ['campeonatos de cidade', 'campeonatos provinciais', 'Divisão de Honra', 'Moçambola'],
    clubes: [
      ...k('grande', 'Ferroviário de Maputo@Maputo, Costa do Sol@Maputo, a:União Desportiva do Songo@Songo, a:Black Bulls@Matola'),
      ...k('tradicional', 'Maxaquene@Maputo, Desportivo de Maputo@Maputo, Ferroviário da Beira@Beira, Ferroviário de Nampula@Nampula, Textáfrica@Chimoio, Têxtil do Púnguè@Beira, a:Liga Desportiva de Maputo@Maputo'),
      ...k('regional', 'Ferroviário de Nacala@Nacala, Ferroviário de Lichinga@Lichinga, a:Associação Desportiva de Vilankulo@Vilankulo, Chingale@Tete, Incomáti@Xinavane, Matchedje de Mocuba@Mocuba, a:Associação Desportiva de Pemba@Pemba')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o centro de saúde público', custoPlano: 0.55 },
  migracao: { blocos: ['cplp'], abertura: 'aberta' },
  cotidiano: { transferencia: 'um M-Pesa' },
  sucessao: {
    pais: 'MZ', nome: 'Moçambique', legitima: 3 / 4, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.05, rotuloCusto: 'imposto sobre sucessões (2% a 10%) e custas', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A Lei da Família de Moçambique define o casamento como a união de um homem e uma mulher. A relação deixou de ser crime em 2015.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, direcao: { nome: 'carta de condução', plena: 18, autoescolaObrigatoria: true } },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'mz_sul', peso: 0.38, divisoes: ['MPM', 'L', 'G', 'I'], sobrenome: 'um',
      masc: g('Armando, Alberto, Samuel, Filipe, Jaime, Eduardo, Salomão, Elias, Zacarias, Fernando, Ernesto, Alfredo, Simião, Lázaro, Jeremias, Artur, Jossias, Daniel, Moisés, Américo',
        'Paulo, Carlos, Nelson, Hélder, Sérgio, Celso, Edson, Dércio, Custódio, Abel, Ivan, Gildo, Osvaldo, Arlindo, Milton, Rui, Domingos, Hermínio, Inácio, Júlio',
        'Kelven, Yuran, Edmilson, Cleyton, Allan, Denzel, Wilson, Shelton, Júnior, Ayrton, Kevin, Emanuel, Marven, Nilton, Yannick, Jaden, Lucas, Dylan, Leonel, Calton'),
      fem: g('Maria, Graça, Rosa, Albertina, Laura, Celeste, Isabel, Amélia, Ana, Julieta, Joana, Ester, Helena, Lídia, Marta, Rebeca, Angelina, Cacilda, Felismina, Hortência',
        'Lurdes, Alice, Paula, Sónia, Nádia, Marta, Anabela, Célia, Gilda, Nélia, Stela, Telma, Cristina, Olga, Zaida, Argentina, Verónica, Elsa, Dulce, Flora',
        'Yara, Shelsia, Keila, Leila, Melissa, Naira, Edna, Tânia, Lizha, Yolanda, Kiara, Wendy, Chelsea, Neyma, Ivone, Eunice, Alícia, Michela, Nicole, Aurora'),
      sobrenomes: n('Macuácua, Mondlane, Machel, Chissano, Sitoe, Langa, Cossa, Nhantumbo, Tembe, Mabunda, Muchanga, Chivambo, Mucavele, Bila, Massingue, Matusse, Nhaca, Zandamela, Guambe, Nhampossa, Tivane, Mathe, Chongo, Ubisse, Manhiça, Macamo, Timane, Cumbe, Uamusse, Mahumane') },
    { id: 'mz_centro', peso: 0.3, divisoes: ['S', 'B', 'T', 'Q'], sobrenome: 'um',
      masc: g('João, José, Manuel, António, Joaquim, Francisco, Luís, Bernardo, Tomás, Domingos, Afonso, Lucas, Mateus, Alfândega, Chico', 'Carlos, Fernando, Nelson, Hermenegildo, Zeca, Jorge, Inácio, Pedro, Raimundo, Dinis, Tomé, Amade, Eusébio, Luciano, Sábado', 'Edson, Júnior, Kelvin, Gerson, Denílson, Emerson, Tiago, Wesley, Gabriel, Nelito, Elton, Samuel, Clésio, Ismael, Rafael'),
      fem: g('Maria, Rosa, Teresa, Joaquina, Catarina, Isabel, Luísa, Fátima, Inês, Helena, Amélia, Domingas, Madalena, Lúcia, Regina', 'Lurdes, Ana, Carla, Sónia, Anita, Delfina, Zita, Marta, Quitéria, Angélica, Graça, Beatriz, Joana, Mónica, Dulce', 'Shakira, Edna, Yara, Marlene, Sheila, Tatiana, Neusa, Vânia, Milena, Jéssica, Evelina, Laura, Diana, Cíntia, Luana'),
      sobrenomes: n('Sitole, Simango, Dhlakama, Chimoio, Mutemba, Jossefa, Meque, Zeca, Bande, Tomo, Chaúque, Alfazema, Nhamatanda, Chirindza, Manuel, Joaquim, Fernando, Domingos, Lourenço, Bulha, Sozinho, Armando, Luís, Dique, Marizane') },
    { id: 'mz_norte', peso: 0.32, divisoes: ['N', 'A', 'P'], sobrenome: 'um',
      masc: g('Amade, Abdul, Momade, Assane, Ussene, Issufo, Saide, Abudo, Mussa, Omar, Selemane, Ali', 'Abdala, Rachide, Jamal, Sualé, Carlos, Ibraimo, Nazário, Mário, Atumane, Faizal, Salimo, Bacar', 'Ismael, Aiuba, Yassin, Zainadine, Amir, Edson, Ronaldo, Salim, Rafael, Anuar, Bilal, Júnior'),
      fem: g('Amina, Fátima, Awa, Zainabo, Rabia, Muanacha, Maria, Alima, Sara, Atija, Mariamo, Laura', 'Muaziza, Anifa, Lurdes, Zura, Rosa, Saquina, Halima, Ana, Sumaila, Fina, Latifa, Joana', 'Aisha, Yasmin, Nura, Shaira, Nádia, Samira, Edna, Zulfa, Mariza, Rahma, Leila, Júlia'),
      sobrenomes: n('Amade, Abdala, Momade, Saide, Assane, Ussene, Issufo, Mussa, Abacar, Selemane, Alberto, Muhate, Murrapa, Nihorowa, Napita, Ali, Cassimo, Buanamade, Chande, Nantimbo, Mpalume, Waciquete') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Mozambique, Individual (11/8/2026): INSS de 3%; 10% a 32%', 'Conselho de Ministros, abril de 2024: 9.497,50 meticais na indústria transformadora',
    'Club of Mozambique (2024): serviço militar de dois para cinco anos', 'Wikipédia — Moçambola; Lusa (2026) para os que subiram', 'Lei 23/2019 (sucessões, não relida)'
  ]
};

export const CABO_VERDE: PerfilDePais = {
  id: 'CV',
  gentilico: ['cabo-verdiano', 'cabo-verdiana'],
  idiomas: ['português', 'crioulo cabo-verdiano'],
  divisao: { tipo: ['ilha', 'ilhas'], lista: [
    d('ST', 'Santiago', 1.02, 1.04), d('SV', 'São Vicente', 1, 1), d('SL', 'Sal', 1.15, 1.08), d('BV', 'Boa Vista', 1.12, 1.04), d('SA', 'Santo Antão', 0.9, 0.86), d('FG', 'Fogo', 0.9, 0.86), d('SN', 'São Nicolau', 0.9, 0.86), d('MA', 'Maio', 0.9, 0.84), d('BR', 'Brava', 0.88, 0.82)
  ] },
  cidades: [
    ['Praia', 'ST', 'metropole', 'capital|sede|litoral'], ['Assomada', 'ST', 'polo'], ['Tarrafal', 'ST', 'pequena', 'litoral'], ['Calheta', 'ST', 'pequena', 'litoral'], ['Mindelo', 'SV', 'capital', 'sede|litoral'], ['Espargos', 'SL', 'pequena', 'sede'],
    ['Santa Maria', 'SL', 'pequena', 'litoral'], ['Sal Rei', 'BV', 'pequena', 'sede|litoral'], ['Porto Novo', 'SA', 'pequena', 'sede|litoral'], ['Ribeira Grande', 'SA', 'pequena', 'litoral'], ['Pombas', 'SA', 'pequena', 'litoral'], ['São Filipe', 'FG', 'pequena', 'sede|litoral'],
    ['Ribeira Brava', 'SN', 'pequena', 'sede'], ['Porto Inglês', 'MA', 'pequena', 'sede|litoral'], ['Nova Sintra', 'BR', 'pequena', 'sede']
  ],
  economia: { classes: { vulneravel: 24, trabalhadora: 36, media_baixa: 21, media: 15, alta: 4 }, moradia: 1.15, importaUsados: true, salarioMinimo: 15000, informalidade: 0.5, inflacao: 0.02, volatilidade: 0.9 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.085, 0.085] }, impostoRenda: { isencao: 18333, aliquota: 0.165 },
    rescisao: { nome: 'indenização por demissão', mesesPorAno: 0.7 },
    seguroDesemprego: { meses: 4, reposicao: 0.6 },
    previdencia: { idade: [65, 60], anos: [15, 15], reposicao: 0.5, nome: 'o INPS' }, concurso: true, contratoFormal: 'contrato com inscrição no INPS'
  },
  educacao: {
    etapas: { fundamental: 'ensino básico', medio: 'ensino secundário', serieMedio: 'ano', publica: { creche: 'o jardim infantil público', fundamental: 'a escola básica pública', medio: 'o liceu público' } },
    ingresso: 'candidatura', exame: { nome: 'provas do 12º ano', artigo: 'o', prova: false }, publicaCobra: 0.4, bolsa: { nome: 'bolsa da FICASE', teto: 1.5 }, cotas: false, privadaComum: true,
    notas: { max: 20, aprovacao: 10, casas: 0 }
  },
  politica: {
    sistema: 'república semipresidencialista; quem governa é o primeiro-ministro',
    cargos: {
      vereador: { titulo: ['deputado municipal', 'deputada municipal'], anos: 4, idade: 18, casa: 'a Assembleia Municipal' },
      prefeito: { titulo: ['presidente da câmara', 'presidente da câmara'], anos: 4, idade: 18, casa: 'a Câmara Municipal' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 21, casa: 'a Assembleia Nacional' }
    },
    eleicoes: { local: [2028, 4], geral: [2026, 5] }, mes: 9, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'seletivo', duracao: [{ meses: 14 }], idade: 18, forcas: { exercito: 'a Guarda Nacional', marinha: 'a Guarda Costeira', aeronautica: 'a esquadrilha aérea da Guarda Costeira' }, policia: 'a Polícia Nacional' },
  esporte: {
    popularidade: { futebol: 1.5, basquete: 1.2, volei: 0.8, atletismo: 0.9, natacao: 0.8, lutas: 0.9, tenis: 0.5 },
    // O país joga por ilha: os campeões de cada uma disputam o nacional.
    divisoes: ['torneios de bairro', 'segunda divisão da ilha', 'primeira divisão da ilha', 'Campeonato Nacional'],
    clubes: [
      ...k('grande', 'Mindelense@Mindelo, Sporting da Praia@Praia, Boavista da Praia@Praia, a:Académica da Praia@Praia'),
      ...k('tradicional', 'Travadores@Praia, FC Derby@Mindelo, a:Académica do Mindelo@Mindelo, Amarantes@Mindelo, Vitória@Praia, Académico do Aeroporto@Espargos, Vulcânicos@São Filipe'),
      ...k('regional', 'Scorpion Vermelho@Calheta, Onze Unidos@Porto Inglês, Ultramarina@Ribeira Brava, Sport Sal Rei@Sal Rei, a:Académica do Porto Novo@Porto Novo, Paulense@Pombas, Sporting da Brava@Nova Sintra, Botafogo@São Filipe, Castilho@Mindelo')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o centro de saúde público', custoPlano: 0.55 },
  migracao: { blocos: ['cedeao', 'cplp'], abertura: 'aberta' },
  sucessao: {
    pais: 'CV', nome: 'Cabo Verde', legitima: 2 / 3, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.03, rotuloCusto: 'imposto e custas da partilha', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'O Código Civil de Cabo Verde define o casamento como a união de um homem e uma mulher. A relação não é crime desde 2004.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 16, direcao: { nome: 'carta de condução', plena: 18, autoescolaObrigatoria: true } },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'cv', peso: 1, sobrenome: 'luso',
      masc: g('João, Manuel, António, José, Pedro, Joaquim, Armindo, Arlindo, Adriano, Luís, Domingos, Aristides, Daniel, Teófilo, Ildo, Eugénio, Julião, Alcides, Norberto, Baltasar',
        'Carlos, Jorge, Nelson, Adilson, Emanuel, Paulo, Hélder, Victor, Gilson, Ivanildo, Amílcar, Euclides, Odair, Sidónio, Anildo, Rui, Djalma, Orlando, Evandro, Silvino',
        'Kevin, Denis, Wilson, Edson, Ailton, Jair, Leandro, Diego, Ryan, Yannick, Márcio, Gabriel, Rafael, Davi, Nilton, Elton, Steven, Hélio, Willy, Jamiro'),
      fem: g('Maria, Ana, Isabel, Cesária, Joana, Antónia, Francisca, Teresa, Domingas, Filomena, Celina, Arminda, Bia, Josefa, Alcinda, Eugénia, Luísa, Ilda, Rosa, Hermínia',
        'Carla, Sandra, Elisângela, Zenaida, Dulce, Edna, Mónica, Lucinda, Vera, Ivone, Nilda, Suzete, Jandira, Odete, Samira, Helena, Arlinda, Eneida, Solange, Lenira',
        'Jéssica, Kelly, Ashley, Yara, Leila, Érica, Melissa, Nádia, Denise, Marlene, Cíntia, Stephanie, Evelise, Sofia, Lara, Mayra, Ivana, Nayara, Djamila, Ariana'),
      sobrenomes: n('Tavares, Gomes, Lopes, Silva, Évora, Andrade, Monteiro, Fortes, Delgado, Ramos, Semedo, Varela, Barros, Pires, Fernandes, Moreira, Cabral, Lima, Cruz, Rocha, Duarte, Borges, Mendes, Correia, Veiga, Furtado, Santos, Brito, Neves, Teixeira, Tolentino, Spencer, Almada, Alves, Sanches, Cardoso, Vieira, Évora Lima, Freire, Medina') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Cabo Verde, Individual (29/5/2026): 8,5% do empregado; isenção de 220.000 escudos por ano', 'WageIndicator (2024): mínimo de 15.000 escudos',
    'Decreto-Legislativo 6/93, pelo preâmbulo de ato de 2025 no Boletim Oficial: catorze meses de serviço', 'Wikipédia — Cape Verdean Football Championship; RSSSF (clubes)', 'Código Civil, sucessões (não relido)'
  ]
};

const DZ_MASC = g(
  'Mohamed, Ahmed, Ali, Abdelkader, Rachid, Mustapha, Slimane, Omar, Larbi, Tahar, Boualem, Saïd, Mokhtar, Brahim, Messaoud, Lakhdar, Belkacem, Rabah, Hocine, Amar',
  'Karim, Samir, Mourad, Nacer, Farid, Kamel, Djamel, Yacine, Nabil, Hakim, Sofiane, Reda, Toufik, Billel, Redouane, Lotfi, Fouad, Salim, Hichem, Walid',
  'Aymen, Anis, Islam, Rayan, Zakaria, Amine, Ilyes, Abdelmalek, Younes, Adem, Iyad, Wassim, Mehdi, Houssem, Yanis, Akram, Oussama, Ramy, Nassim, Anes');
const DZ_FEM = g(
  'Fatma, Khadija, Aïcha, Zohra, Yamina, Fatiha, Djamila, Malika, Halima, Kheira, Zoubida, Houria, Rabia, Ourida, Messaouda, Saliha, Mériem, Cherifa, Louisa, Baya',
  'Nadia, Samira, Karima, Leïla, Souad, Farida, Naïma, Hassiba, Nacera, Wahiba, Sabrina, Amel, Linda, Lamia, Dalila, Nawel, Hafida, Ghania, Assia, Radia',
  'Amina, Lina, Sarah, Imane, Yasmine, Maria, Inès, Chaïma, Ikram, Meriem, Manel, Nour, Aya, Romaïssa, Malak, Hadil, Serine, Rania, Kaouthar, Tasnim');

export const ARGELIA: PerfilDePais = {
  id: 'DZ',
  gentilico: ['argelino', 'argelina'],
  idiomas: ['árabe', 'tamazight', 'francês'],
  divisao: { tipo: ['wilaya', 'wilayas'], lista: [
    d('16', 'Argel', 1.3, 1.25), d('31', 'Orã', 1.1, 1.08), d('25', 'Constantina', 1.02, 1.02), d('23', 'Annaba', 1, 1.02), d('09', 'Blida', 1, 0.98), d('19', 'Sétif', 0.96, 0.95), d('15', 'Tizi Ouzou', 0.96, 0.92), d('06', 'Béjaïa', 0.96, 0.95),
    d('02', 'Chlef', 0.9, 0.88), d('27', 'Mostaganem', 0.9, 0.88), d('13', 'Tlemcen', 0.93, 0.9), d('08', 'Béchar', 0.9, 0.94), d('30', 'Ouargla', 0.96, 1.15), d('32', 'El Bayadh', 0.84, 0.84), d('40', 'Khenchela', 0.84, 0.82), d('07', 'Biskra', 0.88, 0.88)
  ] },
  cidades: [
    ['Argel', '16', 'metropole', 'capital|sede|litoral'], ['Bab Ezzouar', '16', 'metropolitana', 'metro:Argel'], ['Orã', '31', 'metropole', 'sede|litoral'], ['Constantina', '25', 'capital', 'sede'], ['Annaba', '23', 'capital', 'sede|litoral'],
    ['Blida', '09', 'metropolitana', 'metro:Argel|sede'], ['Sétif', '19', 'polo', 'sede'], ['Tizi Ouzou', '15', 'polo', 'sede'], ['Béjaïa', '06', 'polo', 'sede|litoral'], ['Akbou', '06', 'pequena'], ['Chlef', '02', 'polo', 'sede'], ['Mostaganem', '27', 'polo', 'sede|litoral'],
    ['Tlemcen', '13', 'polo', 'sede'], ['Béchar', '08', 'polo', 'sede'], ['Ouargla', '30', 'polo', 'sede'], ['Rouissat', '30', 'pequena'], ['El Bayadh', '32', 'pequena', 'sede'], ['Khenchela', '40', 'pequena', 'sede'], ['Biskra', '07', 'polo', 'sede']
  ],
  economia: { classes: { vulneravel: 20, trabalhadora: 38, media_baixa: 24, media: 15, alta: 3 }, moradia: 1.25, tributoImportados: 1.8, importaUsados: true, salarioMinimo: 20000, informalidade: 0.42, inflacao: 0.045, volatilidade: 1 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.09, 0.09] }, impostoRenda: { isencao: 30000, aliquota: 0.25 },
    rescisao: { nome: 'indenização por demissão', mesesPorAno: 1 },
    seguroDesemprego: { meses: 12, reposicao: 0.5 },
    previdencia: { idade: [60, 55], anos: [15, 15], reposicao: 0.6, nome: 'a CNR' }, concurso: true, contratoFormal: 'contrato com registro na CNAS'
  },
  educacao: {
    etapas: { fundamental: 'ensino primário e médio', medio: 'liceu', serieMedio: 'ano', publica: { creche: 'a turma preparatória', fundamental: 'a escola pública do bairro', medio: 'o liceu público' } },
    ingresso: 'exame_nacional', exame: { nome: 'bac', artigo: 'o' }, publicaCobra: 0, bolsa: { nome: 'bolsa do ONOU', teto: 2 }, cotas: false, privadaComum: false,
    notas: { max: 20, aprovacao: 10, casas: 0 }
  },
  politica: {
    sistema: 'república semipresidencialista, com duas câmaras',
    cargos: {
      vereador: { titulo: ['membro da Assembleia Comunal', 'membro da Assembleia Comunal'], anos: 5, idade: 23, casa: 'a Assembleia Popular Comunal' },
      deputado_estadual: { titulo: ['membro da Assembleia da wilaya', 'membro da Assembleia da wilaya'], anos: 5, idade: 23, casa: 'a Assembleia Popular da wilaya' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 25, casa: 'a Assembleia Popular Nacional' }
    },
    eleicoes: { local: [2026, 5], geral: [2026, 5] }, mes: 6, obrigatorio: false, partidosReais: false
  },
  militar: {
    servico: 'obrigatorio', duracao: [{ meses: 18 }, { desde: [2014, 8], meses: 12 }], idade: 19, convocacao: [0.8, 0.45],
    forcas: { exercito: 'as Forças Terrestres da Argélia', marinha: 'as Forças Navais da Argélia', aeronautica: 'as Forças Aéreas da Argélia' }, policia: 'a Segurança Nacional'
  },
  esporte: {
    popularidade: { futebol: 1.6, lutas: 1.1, atletismo: 1.0, volei: 0.8, basquete: 0.7, natacao: 0.7, tenis: 0.5 },
    divisoes: ['ligas regionais', 'Inter-Régions', 'Ligue 2', 'Ligue 1'],
    clubes: [
      ...k('grande', 'MC Alger@Argel, USM Alger@Argel, CR Belouizdad@Argel, a:JS Kabylie@Tizi Ouzou, a:ES Sétif@Sétif'),
      ...k('tradicional', 'MC Oran@Orã, CS Constantine@Constantina, USM Annaba@Annaba, ASO Chlef@Chlef, USM Blida@Blida, MO Béjaïa@Béjaïa, WA Tlemcen@Tlemcen, a:JS Saoura@Béchar, NA Hussein Dey@Argel'),
      ...k('regional', 'Paradou AC@Argel, ES Ben Aknoun@Argel, ES Mostaganem@Mostaganem, MB Rouissat@Rouissat, MC El Bayadh@El Bayadh, Olympique Akbou@Akbou, USM Khenchela@Khenchela, US Biskra@Biskra')
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o hospital público', custoPlano: 0.5 },
  migracao: { blocos: [], abertura: 'restrita' },
  sucessao: {
    pais: 'DZ', nome: 'Argélia', legitima: 2 / 3, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 4, 1 / 4],
    representacao: true, colaterais: true, meacao: false, custoTransmissao: 0.03, rotuloCusto: 'direitos de sucessão e notário', vacancia: 'o Tesouro Público'
  },
  regras: {
    semMorarJunto: 'Aqui, casal só mora junto depois de casar: sem o registro do casamento, ninguém aluga para os dois.',
    semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero, e a relação é crime.', maioridade: 19, trabalho: { minima: 16 }, escolaObrigatoriaAte: 16, vidaNoturna: 19, alcool: 'restrito', direcao: { plena: 18, autoescolaObrigatoria: true }
  },
  nomes: { cortes: [1970, 2000], grupos: [
    { id: 'dz', peso: 0.78, sobrenome: 'um', masc: DZ_MASC, fem: DZ_FEM,
      sobrenomes: n('Benali, Bouzid, Brahimi, Saadi, Belkacem, Hamidi, Boudiaf, Mansouri, Khelifi, Zerrouki, Benaissa, Meziane, Cherif, Haddad, Bensalem, Boumediene, Rahmani, Djebbar, Slimani, Bouazza, Taleb, Benmoussa, Guerroudj, Ziani, Larbi, Mebarki, Ferhat, Kaddour, Amrani, Ghezzal, Bentaleb, Chergui, Saidi, Belarbi, Mokrani, Yahiaoui, Touati, Abbas, Hadj, Bendaoud') },
    { id: 'dz_cabila', peso: 0.22, divisoes: ['15', '06'], sobrenome: 'um',
      masc: g('Arezki, Akli, Mohand, Belaïd, Hocine, Amar, Saïd, Ouali, Rabah, Slimane, Idir, Lounès', 'Djamel, Madjid, Karim, Farid, Hamid, Mokrane, Ferhat, Nacer, Smaïl, Kamel, Hacène, Yazid', 'Massinissa, Yanis, Aksil, Amayas, Juba, Mayas, Anir, Ghilès, Yuba, Rayan, Koceila, Aylan'),
      fem: g('Ouardia, Tassadit, Fadhma, Ouiza, Zahra, Taos, Yamina, Nouara, Dahbia, Ferroudja, Malha, Chabha', 'Nacira, Nadia, Karima, Lynda, Djamila, Samia, Hayet, Ourida, Katia, Zahia, Sabrina, Malika', 'Thiziri, Dyhia, Numidia, Tinhinane, Kahina, Sara, Lydia, Maya, Anaïs, Célia, Damia, Tilelli'),
      sobrenomes: n('Aït Ahmed, Ould Ali, Hamadouche, Iguerbouchène, Amirouche, Aït Menguellet, Mammeri, Ouyahia, Amrouche, Boudjemaa, Idir, Aïssat, Oukaci, Hadjadj, Matoub, Sadi, Zidane, Issad, Haddadou, Ouali') }
  ] },
  fontes: [
    'Guias fiscais (KPMG e outros, 2025): 9% do empregado na CNAS; imposto de até 35%', 'Trading Economics: mínimo de 24.000 dinares em 2026 (20.000 antes)',
    'Wikipédia — 2025–26 Algerian Ligue Professionnelle 1 (clubes e cidades); World Population Review (serviço de 12 meses)', 'Code de la famille, sucessões (não relido)'
  ]
};

export const ETIOPIA: PerfilDePais = {
  id: 'ET',
  gentilico: ['etíope', 'etíope'],
  idiomas: ['amárico', 'oromo', 'tigrínia', 'somali'],
  divisao: { tipo: ['região', 'regiões'], lista: [
    d('AA', 'Adis Abeba', 1.35, 1.4), d('OR', 'Oromia', 0.96, 0.95), d('AM', 'Amhara', 0.9, 0.85), d('TI', 'Tigré', 0.92, 0.86), d('SI', 'Sidama', 0.94, 0.9), d('DD', 'Dire Dawa', 1.02, 0.98), d('SE', 'Etiópia do Sul', 0.86, 0.8), d('CE', 'Etiópia Central', 0.86, 0.8),
    d('HA', 'Harari', 0.95, 0.9), d('SO', 'Somali', 0.9, 0.84)
  ] },
  cidades: [
    ['Adis Abeba', 'AA', 'metropole', 'capital|sede'], ['Adama', 'OR', 'capital'], ['Jimma', 'OR', 'polo'], ['Bishoftu', 'OR', 'metropolitana', 'metro:Adis Abeba'], ['Shashamane', 'OR', 'polo'], ['Bahir Dar', 'AM', 'capital', 'sede'], ['Gondar', 'AM', 'polo'], ['Dessie', 'AM', 'polo'],
    ['Mekelle', 'TI', 'capital', 'sede'], ['Adigrat', 'TI', 'pequena'], ['Hawassa', 'SI', 'capital', 'sede'], ['Dire Dawa', 'DD', 'capital', 'sede'], ['Sodo', 'SE', 'pequena', 'sede'], ['Arba Minch', 'SE', 'polo'], ['Hosaena', 'CE', 'pequena', 'sede'], ['Harar', 'HA', 'polo', 'sede'], ['Jijiga', 'SO', 'polo', 'sede']
  ],
  // Não há salário mínimo nacional no setor privado.
  economia: { classes: { vulneravel: 50, trabalhadora: 30, media_baixa: 11, media: 7, alta: 2 }, moradia: 1.2, tributoImportados: 2.2, importaUsados: false, informalidade: 0.85, inflacao: 0.15, volatilidade: 2 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.07, 0.07] }, impostoRenda: { isencao: 2000, aliquota: 0.25 },
    rescisao: { nome: 'severance pay', mesesPorAno: 0.5 },
    previdencia: { idade: [60, 60], anos: [10, 10], reposicao: 0.35, nome: 'o fundo de pensão' }, concurso: true, contratoFormal: 'emprego registrado no fundo de pensão'
  },
  educacao: {
    etapas: { fundamental: 'ensino primário e médio', medio: 'ensino secundário', serieMedio: 'ano', publica: { creche: 'a turma O-class', fundamental: 'a escola pública do bairro', medio: 'a escola secundária pública' } },
    ingresso: 'exame_nacional', exame: { nome: 'exame nacional do 12º ano', artigo: 'o' }, publicaCobra: 0.15, cotas: true, privadaComum: false,
    credito: { nome: 'cost sharing (paga-se depois de formado)' }
  },
  politica: {
    sistema: 'república parlamentarista federal; quem governa é o primeiro-ministro',
    cargos: {
      vereador: { titulo: ['conselheiro da woreda', 'conselheira da woreda'], anos: 5, idade: 21, casa: 'o Conselho da woreda' },
      deputado_estadual: { titulo: ['membro do Conselho Regional', 'membro do Conselho Regional'], anos: 5, idade: 21, casa: 'o Conselho Regional' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 21, casa: 'a Câmara dos Representantes do Povo' }
    },
    eleicoes: { local: [2026, 5], geral: [2026, 5] }, mes: 5, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército da Etiópia', marinha: 'a Marinha da Etiópia', aeronautica: 'a Força Aérea da Etiópia' }, policia: 'a Polícia Federal etíope' },
  esporte: {
    popularidade: { atletismo: 1.9, futebol: 1.3, lutas: 0.7, volei: 0.7, basquete: 0.6, natacao: 0.3, tenis: 0.4 },
    divisoes: ['campeonatos de região', 'National League', 'Higher League', 'Premier League'],
    clubes: [
      ...k('grande', 'Saint George@Adis Abeba, Ethiopian Coffee@Adis Abeba, Mekelakeya@Adis Abeba, Fasil Kenema@Gondar'),
      ...k('tradicional', 'Sidama Coffee@Hawassa, Hawassa City@Hawassa, Adama City@Adama, Bahir Dar City@Bahir Dar, Dire Dawa City@Dire Dawa, Wolaitta Dicha@Sodo, Mekelle 70 Enderta@Mekelle, Ethiopian Medhin@Adis Abeba'),
      ...k('regional', 'Hadiya Hossana@Hosaena, Arba Minch City@Arba Minch, Mebrat Hail@Adis Abeba, Commercial Bank of Ethiopia@Adis Abeba, Welwalo Adigrat@Adigrat, Shashemene City@Shashamane')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o centro de saúde público', custoPlano: 0.5 },
  migracao: { blocos: [], abertura: 'restrita' },
  cotidiano: { transferencia: 'um Telebirr' },
  sucessao: {
    pais: 'ET', nome: 'Etiópia', legitima: 0, necessarios: [], conjugeComDescendentes: false, conjugeComAscendentes: [0, 0],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.02, rotuloCusto: 'custas do tribunal', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero, e a relação é crime.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 14, vidaNoturna: 21, direcao: { plena: 18, autoescolaObrigatoria: true } },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'et_amhara', peso: 0.45, divisoes: ['AA', 'AM', 'DD'], sobrenome: 'um',
      masc: g('Tesfaye, Haile, Bekele, Getachew, Mulugeta, Tadesse, Alemu, Girma, Kebede, Assefa, Abebe, Worku, Demissie, Mengistu, Solomon, Teshome, Ayele, Wolde, Tilahun, Negash',
        'Dawit, Daniel, Yohannes, Ermias, Samuel, Yonas, Fikru, Henok, Biniam, Mesfin, Wondimu, Zelalem, Addis, Sisay, Tewodros, Ashenafi, Melaku, Kassahun, Endale, Habtamu',
        'Natnael, Yared, Kaleb, Nahom, Abel, Bereket, Eyob, Robel, Surafel, Leul, Kidus, Mikias, Yeabsira, Biruk, Amanuel, Fitsum, Nathan, Dagmawi, Ezana, Yafet'),
      fem: g('Almaz, Tsehay, Aster, Abebech, Zewditu, Mulu, Yeshi, Alemitu, Workinesh, Bizunesh, Etenesh, Askale, Turunesh, Shitaye, Ayelech, Tsige, Woinshet, Kebebush, Genet, Asnakech',
        'Hiwot, Tigist, Meseret, Selamawit, Hirut, Mahlet, Birtukan, Helen, Seble, Martha, Rahel, Meron, Saba, Eden, Aida, Lidya, Bethlehem, Zinash, Eyerusalem, Frehiwot',
        'Bezawit, Kalkidan, Feven, Hanna, Ruth, Mekdes, Soliana, Hasset, Blen, Tsion, Mihret, Naomi, Edom, Arsema, Yordanos, Liya, Heran, Maramawit, Elshaday, Amen'),
      sobrenomes: n('Tesfaye, Bekele, Kebede, Abebe, Alemu, Tadesse, Girma, Haile, Mekonnen, Worku, Assefa, Ayele, Demissie, Getachew, Negash, Tilahun, Wolde, Mulugeta, Desta, Gebre, Teshome, Lemma, Shiferaw, Zewde, Asfaw, Belay, Admasu, Yimer, Engida, Wondimu') },
    { id: 'et_oromo', peso: 0.4, divisoes: ['OR', 'SI', 'SE', 'CE', 'HA', 'SO'], sobrenome: 'um',
      masc: g('Gemechu, Tolosa, Dechasa, Negassa, Bekele, Girma, Mohammed, Ahmed, Abdi, Tola, Lemi, Hussein', 'Dereje, Tariku, Kenenisa, Lelisa, Feyisa, Jemal, Gadisa, Alemayehu, Fikadu, Tadele, Ibrahim, Bedasa', 'Bonsa, Obsa, Milkessa, Selemon, Muktar, Abdisa, Yomif, Nimona, Roba, Hamza, Tamirat, Chala'),
      fem: g('Chaltu, Dinknesh, Bontu, Aster, Fatuma, Zahra, Kuli, Werknesh, Ayantu, Lomi, Amina, Jemila', 'Derartu, Tirunesh, Genzebe, Meselech, Lemlem, Ejgayehu, Mulu, Aberash, Hawi, Sifan, Zeineba, Halima', 'Gudaf, Senbere, Bilisumma, Lelise, Kuftu, Samira, Medina, Diribe, Bikiltu, Hayat, Ebise, Nardos'),
      sobrenomes: n('Dibaba, Tolosa, Gemechu, Negassa, Tola, Hussein, Ahmed, Mohammed, Abdi, Jemal, Feyisa, Lemi, Bekele, Regassa, Gudina, Olana, Dinka, Gutema, Hordofa, Ali, Geleta, Kedir, Bulcha, Wakjira') },
    { id: 'et_tigre', peso: 0.15, divisoes: ['TI'], sobrenome: 'um',
      masc: g('Gebre, Hagos, Kiros, Berhe, Abraha, Gebremedhin, Tekle, Haftu, Girmay, Araya', 'Gebrehiwot, Yemane, Kahsay, Teklay, Hailay, Mebrahtu, Goitom, Selemon, Tsegay, Amare', 'Hagos, Filmon, Kibrom, Yonatan, Haben, Muruts, Merhawi, Abel, Samson, Nahom'),
      fem: g('Letebrhan, Abeba, Tsehaytu, Medhin, Lemlem, Kidan, Zafu, Birhan, Hiwet, Silas', 'Letesenbet, Freweini, Gidey, Azeb, Mulu, Genet, Tsige, Haregewoin, Rahwa, Alganesh', 'Rahel, Semhar, Bisrat, Yohana, Feven, Winta, Eden, Luwam, Saron, Arsema'),
      sobrenomes: n('Gebremariam, Hagos, Berhe, Kahsay, Gidey, Tekle, Abraha, Gebreselassie, Girmay, Araya, Kiros, Weldu, Hailu, Teklay, Asgedom, Gebrehiwot, Reda, Tesfay') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Ethiopia, Individual (21/12/2026): isento até 2.000 birr por mês; 7% do empregado', 'Wikipédia — List of countries by minimum wage (não há mínimo nacional); Conscription (sem serviço obrigatório)',
    'Wikipédia — 2024–25 Ethiopian Premier League (clubes e cidades)', 'Código Civil de 1960 e Código da Família de 2000 (não relidos)'
  ]
};

export const PAISES_AFRICA77: PerfilDePais[] = [MOCAMBIQUE, CABO_VERDE, ARGELIA, ETIOPIA];
