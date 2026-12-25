/**
 * VIDA 69 · ÁFRICA, SEGUNDA LEVA — Senegal, Gana, Costa do Marfim e Camarões.
 * Convenções de `africa.ts`; fontes e o que NÃO foi conferido em `docs/notas/FONTES-PAISES-69.md`.
 */
import type { PerfilDePais } from '../tipos';
import { d, g, k, n } from './comum-69';

const SN_MASC = g(
  'Mamadou, Ousmane, Abdoulaye, Ibrahima, Cheikh, Amadou, Moussa, Alioune, Babacar, Samba, Demba, Modou, Saliou, Aliou, Oumar, Boubacar, Assane, El Hadji, Malick, Papa',
  'Pape, Moustapha, Cheikh Tidiane, Serigne, Abdou, Mor, Idrissa, Lamine, Souleymane, Seydou, Omar, Mbaye, Ndiaga, Khadim, Aliou, Mame, Bamba, Habib, Youssou, Kalidou',
  'Mouhamed, Ismaïla, Cheikh Ahmadou, Ahmed, Ousseynou, Adama, Habib, Krépin, Lamine, Seydina, Ababacar, Elimane, Bamba, Sidy, Ilimane, Nicolas, Rassoul, Mapathé, Abib, Djibril');
const SN_FEM = g(
  'Fatou, Aminata, Awa, Coumba, Khady, Ndèye, Adama, Marième, Mame, Astou, Penda, Sokhna, Binta, Oumou, Rokhaya, Maimouna, Yacine, Dior, Ramata, Seynabou',
  'Aïssatou, Mariama, Ndeye Fatou, Bineta, Khadidiatou, Aïda, Marie, Nafissatou, Sophie, Fatimata, Absa, Kiné, Soda, Ngoné, Amy, Codou, Diarra, Fama, Arame, Anta',
  'Mame Diarra, Khadija, Fatima, Zeynab, Aïcha, Ramatoulaye, Safiétou, Sokhna Maï, Maguette, Dieynaba, Hawa, Salimata, Nabou, Rama, Yaye, Maty, Oulimata, Rokhy, Salma, Aby');

export const SENEGAL: PerfilDePais = {
  id: 'SN',
  gentilico: ['senegalês', 'senegalesa'],
  idiomas: ['francês', 'uolofe', 'pulaar', 'serer'],
  divisao: { tipo: ['região', 'regiões'], lista: [
    d('DK', 'Dakar', 1.25, 1.25), d('TH', 'Thiès', 1, 0.98), d('SL', 'Saint-Louis', 0.94, 0.9), d('ZG', 'Ziguinchor', 0.92, 0.86), d('DB', 'Diourbel', 0.94, 0.9), d('KL', 'Kaolack', 0.9, 0.88),
    d('FK', 'Fatick', 0.88, 0.82), d('LG', 'Louga', 0.88, 0.84), d('TC', 'Tambacounda', 0.86, 0.8), d('KD', 'Kolda', 0.85, 0.78)
  ] },
  cidades: [
    ['Dakar', 'DK', 'metropole', 'capital|sede|litoral'], ['Pikine', 'DK', 'metropolitana', 'metro:Dakar'], ['Guédiawaye', 'DK', 'metropolitana', 'metro:Dakar|litoral'], ['Rufisque', 'DK', 'metropolitana', 'metro:Dakar|litoral'],
    ['Thiès', 'TH', 'capital', 'sede'], ['Mbour', 'TH', 'polo', 'litoral'], ['Saly', 'TH', 'pequena', 'litoral'], ['Saint-Louis', 'SL', 'capital', 'sede|litoral'], ['Ziguinchor', 'ZG', 'capital', 'sede|litoral'],
    ['Touba', 'DB', 'metropole'], ['Diourbel', 'DB', 'capital', 'sede'], ['Kaolack', 'KL', 'capital', 'sede'], ['Fatick', 'FK', 'pequena', 'sede'], ['Louga', 'LG', 'polo', 'sede'], ['Tambacounda', 'TC', 'polo', 'sede'], ['Kolda', 'KD', 'pequena', 'sede']
  ],
  economia: { classes: { vulneravel: 40, trabalhadora: 32, media_baixa: 15, media: 10, alta: 3 }, moradia: 1.05, importaUsados: true, salarioMinimo: 64223, informalidade: 0.9, inflacao: 0.02, volatilidade: 0.9 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.056, 0.056], teto: 432000 }, impostoRenda: { isencao: 52500, aliquota: 0.2 },
    rescisao: { nome: 'indenização por demissão', mesesPorAno: 0.3 },
    previdencia: { idade: [60, 60], anos: [10, 10], reposicao: 0.35, nome: 'o IPRES' }, concurso: true, contratoFormal: 'emprego declarado no IPRES'
  },
  educacao: {
    etapas: { fundamental: 'ensino elementar e médio', medio: 'liceu', serieMedio: 'ano', publica: { creche: 'a case des tout-petits', fundamental: 'a escola pública do bairro', medio: 'o liceu público' } },
    ingresso: 'acesso_aberto', exame: { nome: 'bac', artigo: 'o' }, publicaCobra: 0.05, bolsa: { nome: 'bolsa do Estado', teto: 1.5 }, cotas: false, privadaComum: false
  },
  politica: {
    sistema: 'república presidencialista, com Assembleia Nacional de uma só câmara',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 5, idade: 18, casa: 'o Conselho Municipal' },
      deputado_estadual: { titulo: ['conselheiro departamental', 'conselheira departamental'], anos: 5, idade: 18, casa: 'o Conselho Departamental' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 25, casa: 'a Assembleia Nacional' }
    },
    eleicoes: { local: [2027, 5], geral: [2029, 5] }, mes: 10, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército do Senegal', marinha: 'a Marinha Nacional', aeronautica: 'a Força Aérea do Senegal' }, policia: 'a Polícia Nacional' },
  esporte: {
    popularidade: { futebol: 1.5, lutas: 1.5, basquete: 1.1, atletismo: 0.9, volei: 0.5, natacao: 0.6, tenis: 0.4 },
    divisoes: ['campeonatos de bairro (navétanes)', 'National 1', 'Ligue 2', 'Ligue 1'],
    clubes: [
      ...k('grande', 'Jaraaf@Dakar, Génération Foot@Dakar, Casa Sports@Ziguinchor, Teungueth FC@Rufisque'),
      ...k('tradicional', 'US Gorée@Dakar, AS Pikine@Pikine, Guédiawaye FC@Guédiawaye, Diambars@Saly, Dakar Sacré-Coeur@Dakar, a:Linguère@Saint-Louis, Sonacos@Diourbel'),
      ...k('regional', 'Wally Daan@Thiès, Stade de Mbour@Mbour, Jamono@Fatick, AS Douanes@Dakar, Ndiambour@Louga')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'os hospitais públicos e a cobertura universal', custoPlano: 0.55 },
  migracao: { blocos: ['cedeao'], abertura: 'aberta' },
  sucessao: {
    pais: 'SN', nome: 'Senegal', legitima: 2 / 3, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 4, 1 / 4],
    representacao: true, colaterais: true, meacao: false, custoTransmissao: 0.05, rotuloCusto: 'direitos de sucessão e custas', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero, e a relação é crime.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 16 },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'sn', peso: 0.88, sobrenome: 'um', masc: SN_MASC, fem: SN_FEM, sobrenomes: n("Ndiaye, Diop, Fall, Diouf, Faye, Sarr, Gueye, Ba, Sow, Diallo, Sy, Mbaye, Seck, Cissé, Thiam, Niang, Kane, Ndour, Sène, Ngom, Mbengue, Samb, Touré, Dia, Wade, Diagne, Mané, Dieng, Ly, Camara, Diatta, Sané, Badji, Tall, Lo, Senghor, Gning, Ndao, Thiaw, Dièye") },
    { id: 'sn_casamance', peso: 0.12, divisoes: ['ZG', 'KD'], sobrenome: 'um',
      masc: g('Jean, Pierre, Lamine, Ansoumana, Joseph, Bacary, Paul, Landing, Augustin, Malang', 'Emmanuel, Moussa, Alassane, Étienne, Boubacar, Vieux, Aliou, Daniel, Yankhoba, Sékou', 'Mouhamed, Gabriel, Nicolas, Ismaïla, Christian, Samuel, Lamine, Abdou, Malamine, Yaya'),
      fem: g('Marie, Khady, Thérèse, Mariama, Adama, Fatou, Aïssatou, Jeanne, Sona, Bintou', 'Odile, Mariétou, Aminata, Joséphine, Nafi, Rose, Awa, Sadio, Clémentine, Ndèye', 'Fatima, Aïcha, Sarah, Mariama, Aminata, Nafissatou, Elisabeth, Astou, Rachel, Hawa'),
      sobrenomes: n('Diatta, Badji, Sagna, Sané, Mané, Diédhiou, Coly, Goudiaby, Manga, Bassène, Sambou, Tendeng, Mendy, Gomis, Diémé, Bodian, Cissé, Baldé, Camara, Dramé') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Senegal, Individual (2026): isenção de 630.000 XOF por ano; IPRES de 5,6% até 432.000 por mês', 'Decreto 2023-1710 (salário mínimo por hora)',
    'Wikipédia — Ligue 1 (Senegal)', 'Constitution du Sénégal e Code électoral (não relidos)', 'Code de la famille, sucessões (não relido)'
  ]
};

export const GANA: PerfilDePais = {
  id: 'GH',
  gentilico: ['ganês', 'ganesa'],
  idiomas: ['inglês', 'acã (twi e fante)', 'ewe', 'ga'],
  divisao: { tipo: ['região', 'regiões'], lista: [
    d('AA', 'Grande Acra', 1.25, 1.25), d('AH', 'Ashanti', 1.02, 1.02), d('WP', 'Ocidental', 1.02, 1.04), d('CP', 'Central', 0.94, 0.88), d('EP', 'Oriental', 0.92, 0.88), d('BO', 'Bono', 0.9, 0.86),
    d('NP', 'Norte', 0.9, 0.82), d('TV', 'Volta', 0.9, 0.84), d('WN', 'Ocidental Norte', 0.9, 0.9), d('NE', 'Nordeste', 0.85, 0.78), d('UE', 'Alto Oriental', 0.85, 0.78)
  ] },
  cidades: [
    ['Acra', 'AA', 'metropole', 'capital|sede|litoral'], ['Tema', 'AA', 'metropolitana', 'metro:Acra|litoral'], ['Kumasi', 'AH', 'metropole', 'sede'], ['Obuasi', 'AH', 'polo'], ['Takoradi', 'WP', 'capital', 'sede|litoral'],
    ['Tarkwa', 'WP', 'polo'], ['Cape Coast', 'CP', 'capital', 'sede|litoral'], ['Swedru', 'CP', 'pequena'], ['Koforidua', 'EP', 'capital', 'sede'], ['Dawu', 'EP', 'pequena'], ['Dormaa Ahenkro', 'BO', 'pequena'],
    ['Berekum', 'BO', 'polo'], ['Sunyani', 'BO', 'capital', 'sede'], ['Tamale', 'NP', 'metropole', 'sede'], ['Ho', 'TV', 'capital', 'sede'], ['Kpando', 'TV', 'pequena', 'litoral'], ['Bibiani', 'WN', 'pequena'], ['Nalerigu', 'NE', 'pequena', 'sede'], ['Bolgatanga', 'UE', 'polo', 'sede']
  ],
  economia: { classes: { vulneravel: 34, trabalhadora: 34, media_baixa: 17, media: 11, alta: 4 }, moradia: 1.1, importaUsados: true, salarioMinimo: 490, informalidade: 0.78, inflacao: 0.12, volatilidade: 1.8 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.055, 0.055] }, impostoRenda: { isencao: 588, aliquota: 0.15 },
    rescisao: { nome: 'redundancy pay negociado', mesesPorAno: 0.5 },
    previdencia: { idade: [60, 60], anos: [15, 15], reposicao: 0.45, nome: 'o SSNIT' }, concurso: false, contratoFormal: 'emprego registrado no SSNIT'
  },
  educacao: {
    etapas: { fundamental: 'ensino básico', medio: 'senior high school', serieMedio: 'ano', publica: { creche: 'o jardim de infância público', fundamental: 'a escola pública do bairro', medio: 'a senior high school pública' } },
    ingresso: 'exame_nacional', exame: { nome: 'WASSCE', artigo: 'o' }, publicaCobra: 0.3, credito: { nome: 'empréstimo do Students Loan Trust Fund' }, cotas: false, privadaComum: false
  },
  politica: {
    sistema: 'república presidencialista, com Parlamento de uma só câmara',
    cargos: {
      vereador: { titulo: ['membro da Assembleia Distrital', 'membro da Assembleia Distrital'], anos: 4, idade: 18, casa: 'a Assembleia Distrital' },
      deputado_federal: { titulo: ['membro do Parlamento', 'membro do Parlamento'], anos: 4, idade: 21, casa: 'o Parlamento' }
    },
    eleicoes: { local: [2027, 4], geral: [2028, 4] }, mes: 11, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército de Gana', marinha: 'a Marinha de Gana', aeronautica: 'a Força Aérea de Gana' }, policia: 'o Serviço de Polícia de Gana' },
  esporte: {
    popularidade: { futebol: 1.6, lutas: 1.2, atletismo: 1.0, basquete: 0.7, volei: 0.6, tenis: 0.5, natacao: 0.5 },
    divisoes: ['ligas de distrito', 'Division Two', 'Division One League', 'Ghana Premier League'],
    clubes: [
      ...k('grande', 'Asante Kotoko@Kumasi, Hearts of Oak@Acra, Medeama@Tarkwa'),
      ...k('tradicional', 'Aduana@Dormaa Ahenkro, Ashanti Gold@Obuasi, Berekum Chelsea@Berekum, Bibiani GoldStars@Bibiani, Dreams FC@Dawu, Heart of Lions@Kpando, Vision FC@Tema'),
      ...k('regional', 'All Blacks@Swedru, Debibi United@Obuasi, Port City@Takoradi, Karela United@Nalerigu, Real Tamale United@Tamale')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o NHIS e os hospitais públicos', custoPlano: 0.55 },
  migracao: { blocos: ['cedeao'], abertura: 'aberta' },
  cotidiano: { transferencia: 'mobile money' },
  sucessao: {
    pais: 'GH', nome: 'Gana', legitima: 0, necessarios: [], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: false, custoTransmissao: 0.03, rotuloCusto: 'custas do probate', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero, e a relação é crime.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 15 },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'aca', peso: 0.66, sobrenome: 'um',
      masc: g('Kwame, Kofi, Kwabena, Kwaku, Yaw, Kwasi, Kojo, Emmanuel, Joseph, Samuel, Isaac, Daniel, Ebenezer, Francis, John, Stephen, George, Albert, Ernest, Nana', 'Michael, Richard, Eric, Prince, Kwadwo, Ransford, Bernard, Stephen, Felix, Frank, Collins, Kwesi, Akwasi, Fiifi, Desmond, Patrick, Derrick, Benjamin, Alex, Gideon', 'Nana Yaw, Ethan, Caleb, Jayden, Joel, Elikem, David, Nathaniel, Kobina, Papa Kwesi, Jeremiah, Bright, Blessing, Godfred, Gabriel, Ryan, Elijah, Kelvin, Jeffrey, Nhyira'),
      fem: g('Akosua, Adwoa, Abena, Akua, Yaa, Afia, Ama, Esi, Mary, Grace, Comfort, Elizabeth, Margaret, Esther, Victoria, Beatrice, Mercy, Agnes, Cecilia, Dora', 'Gifty, Abigail, Vida, Linda, Patience, Rita, Joyce, Millicent, Adjoa, Priscilla, Doris, Charity, Gloria, Matilda, Irene, Janet, Efua, Sandra, Felicia, Naana', 'Nana Ama, Emmanuella, Blessing, Princess, Maame, Nhyira, Angela, Jessica, Hannah, Deborah, Christabel, Portia, Michelle, Adom, Aseda, Gabriella, Benedicta, Ohemaa, Ivy, Rachel'),
      sobrenomes: n('Mensah, Owusu, Osei, Boateng, Asante, Appiah, Agyeman, Amoah, Opoku, Antwi, Acheampong, Frimpong, Addo, Asamoah, Ofori, Sarpong, Boakye, Adjei, Darko, Gyamfi, Annan, Quaye, Quansah, Essien, Badu, Danso, Ansah, Kyei, Nkrumah, Yeboah, Amponsah, Oppong, Baffoe, Arthur, Donkor, Bonsu') },
    { id: 'ewe_ga', peso: 0.2, divisoes: ['AA', 'TV', 'EP'], sobrenome: 'um',
      masc: g('Kodzo, Komla, Kofi, Kwami, Yao, Nii, Tetteh, Emmanuel, Seth, Winfred', 'Edem, Selorm, Kwame, Mawuli, Elorm, Nii Lante, Richard, Divine, Godwin, Bright', 'Elikem, Eyram, Sena, Delali, Jayden, Etornam, Nii Armah, Senyo, Makafui, Prosper'),
      fem: g('Afi, Abla, Yawa, Akosua, Naa, Dede, Grace, Peace, Celestine, Mercy', 'Dzifa, Esinam, Enyonam, Korkor, Edinam, Naa Adjeley, Gifty, Sefakor, Bernice, Charlotte', 'Selasi, Eyram, Elinam, Sedem, Naa Kwarley, Emefa, Akpene, Yayra, Elikplim, Keziah'),
      sobrenomes: n('Agbeko, Dogbe, Amegashie, Agbenyega, Tetteh, Lamptey, Quartey, Nortey, Ankrah, Ayitey, Amenyo, Kpodo, Adzovie, Gbeho, Dzidzor, Laryea, Okai, Sowah, Fiagbe, Azumah') },
    { id: 'norte', peso: 0.14, divisoes: ['NP', 'NE', 'UE'], sobrenome: 'um',
      masc: g('Alhassan, Ibrahim, Abdulai, Mohammed, Issah, Yakubu, Fuseini, Iddrisu, Sulemana, Abubakari', 'Abdul-Rahman, Mubarak, Rashid, Baba, Salifu, Majeed, Haruna, Hamza, Mustapha, Karim', 'Abdul-Fatawu, Faisal, Hafiz, Rayan, Yussif, Shamsudeen, Nurudeen, Umar, Ayaan, Kamal'),
      fem: g('Fati, Amina, Memunatu, Mariama, Azara, Rahinatu, Salamatu, Hawa, Zenabu, Adisa', 'Rukaya, Sadia, Fauzia, Samira, Mariam, Barikisu, Ayishetu, Latifa, Hajara, Zulaiha', 'Aisha, Hikmatu, Fadila, Nasira, Sumaya, Ramatu, Khadijah, Halima, Firdaus, Umaima'),
      sobrenomes: n('Alhassan, Mohammed, Abdulai, Iddrisu, Yakubu, Issah, Fuseini, Mahama, Salifu, Seidu, Sulemana, Ibrahim, Abubakari, Adam, Zakaria, Haruna, Atinga, Awuni, Azure, Bawa') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Ghana, Individual (2026): isenção de 7.056 cedis por ano; SSNIT 5,5%', 'National Tripartite Committee (mínimo diário de 21,77 cedis em 2026)',
    'Wikipédia — 2026–27 Ghana Premier League (clubes e cidades)', 'Constitution of 1992, arts. 62 e 94 (não relida)', 'Intestate Succession Law, PNDCL 111 (não relida)'
  ]
};

export const COSTA_DO_MARFIM: PerfilDePais = {
  id: 'CI',
  gentilico: ['marfinense', 'marfinense'],
  idiomas: ['francês', 'baulê', 'diúla', 'beté'],
  divisao: { tipo: ['distrito', 'distritos'], lista: [
    d('AB', 'Abidjan', 1.25, 1.25), d('YM', 'Yamoussoukro', 1.02, 1), d('VB', 'Vale do Bandama', 0.95, 0.92), d('BS', 'Bas-Sassandra', 1, 1.02), d('SV', 'Savanas', 0.88, 0.84), d('DN', 'Denguélé', 0.86, 0.8),
    d('LG', 'Lagunas', 0.92, 0.9), d('CM', 'Comoé', 0.93, 0.9), d('SM', 'Sassandra-Marahoué', 0.92, 0.9), d('MG', 'Montanhas', 0.88, 0.84)
  ] },
  cidades: [
    ['Abidjan', 'AB', 'metropole', 'sede|litoral'], ['Yamoussoukro', 'YM', 'capital', 'capital|sede'], ['Bouaké', 'VB', 'metropole', 'sede'], ['San Pédro', 'BS', 'capital', 'sede|litoral'], ['Korhogo', 'SV', 'capital', 'sede'],
    ['Odienné', 'DN', 'pequena', 'sede'], ['Akoupé', 'LG', 'pequena'], ['Grand-Bassam', 'CM', 'polo', 'litoral'], ['Abengourou', 'CM', 'polo', 'sede'], ['Daloa', 'SM', 'capital', 'sede'], ['Man', 'MG', 'polo', 'sede'], ['Dabou', 'LG', 'pequena', 'litoral']
  ],
  economia: { classes: { vulneravel: 36, trabalhadora: 33, media_baixa: 16, media: 11, alta: 4 }, moradia: 1.05, salarioMinimo: 75000, informalidade: 0.88, inflacao: 0.02, volatilidade: 1 },
  trabalho: {
    mesesPagos: 13, contribuicao: { aliquota: [0.063, 0.063], teto: 3375000 }, impostoRenda: { isencao: 75000, aliquota: 0.16 },
    rescisao: { nome: 'indenização por demissão', mesesPorAno: 0.35 },
    previdencia: { idade: [60, 60], anos: [15, 15], reposicao: 0.4, nome: 'a CNPS', artigo: 'a' }, concurso: true, contratoFormal: 'emprego declarado na CNPS'
  },
  educacao: {
    etapas: { fundamental: 'ensino primário e colégio', medio: 'liceu', serieMedio: 'ano', publica: { creche: 'a escola maternal pública', fundamental: 'a escola pública do bairro', medio: 'o liceu público' } },
    ingresso: 'acesso_aberto', exame: { nome: 'bac', artigo: 'o' }, publicaCobra: 0.05, bolsa: { nome: 'bolsa do Estado', teto: 1.5 }, cotas: false, privadaComum: true
  },
  politica: {
    sistema: 'república presidencialista, com Parlamento bicameral',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 5, idade: 21, casa: 'o Conselho Municipal' },
      deputado_estadual: { titulo: ['conselheiro regional', 'conselheira regional'], anos: 5, idade: 25, casa: 'o Conselho Regional' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 25, casa: 'a Assembleia Nacional' }
    },
    eleicoes: { local: [2028, 5], geral: [2030, 5] }, mes: 9, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército da Costa do Marfim', marinha: 'a Marinha Nacional', aeronautica: 'a Força Aérea da Costa do Marfim' }, policia: 'a Polícia Nacional' },
  esporte: {
    popularidade: { futebol: 1.6, atletismo: 1.0, lutas: 1.0, basquete: 0.8, volei: 0.5, natacao: 0.5, tenis: 0.4 },
    divisoes: ['ligas regionais', 'Division 3', 'Ligue 2', 'Ligue 1'],
    clubes: [
      ...k('grande', "ASEC Mimosas@Abidjan, Africa Sports@Abidjan, FC San Pédro@San Pédro"),
      ...k('tradicional', "Stade d'Abidjan@Abidjan, RC Abidjan@Abidjan, Bouaké FC@Bouaké, SOA@Yamoussoukro, Stella Club@Abidjan, CO Korhogo@Korhogo"),
      ...k('regional', "AFAD@Abidjan, SOL FC@Abidjan, LYS Sassandra@Abidjan, Denguélé@Odienné, Mouna@Akoupé")
    ]
  },
  saude: { sistema: 'misto', redePublica: 'a Cobertura Médica Universal (CMU)', custoPlano: 0.55 },
  migracao: { blocos: ['cedeao'], abertura: 'aberta' },
  sucessao: {
    pais: 'CI', nome: 'Costa do Marfim', legitima: 3 / 4, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.05, rotuloCusto: 'direitos de sucessão e custas', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A lei marfinense define o casamento como a união de um homem e uma mulher.', escolaObrigatoriaAte: 16 },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'aca_kru', peso: 0.58, sobrenome: 'um',
      masc: g('Kouassi, Kouadio, Konan, Yao, Koffi, Kouamé, Jean, Pierre, Paul, Joseph, Félix, Laurent, Simon, Marcel, Henri, Germain, Emmanuel, Bernard, Alphonse, Gaston', 'Didier, Serge, Franck, Hervé, Éric, Patrick, Arsène, Olivier, Stéphane, Aristide, Wilfried, Gervais, Christian, Max-Alain, Jean-Philippe, Salomon, Hugues, Roland, Fabrice, Désiré', 'Ange, Emmanuel, Christ, Jean-Marc, Junior, Yann, Nathan, Ethan, Evan, Kévin, Samuel, Elie, Simon, Oumar, Jérémie, Prince, Chris, Noah, Axel, Moïse'),
      fem: g('Adjoua, Akissi, Affoué, Amenan, Ahou, Aya, Marie, Jeanne, Thérèse, Cécile, Hortense, Simone, Agathe, Bernadette, Odette, Georgette, Henriette, Pauline, Marguerite, Rosalie', 'Christelle, Sandrine, Nadège, Estelle, Solange, Clarisse, Carine, Prisca, Viviane, Larissa, Mireille, Edwige, Nathalie, Sylvie, Rachelle, Bénédicte, Flora, Murielle, Inès, Patricia', 'Grâce, Emmanuella, Marie-Ange, Ruth, Esther, Merveille, Maëlys, Noémie, Océane, Priscille, Divine, Kimberly, Déborah, Eunice, Leslie, Victoire, Orlane, Naomi, Joëlle, Laura'),
      sobrenomes: n("Kouassi, Kouadio, Konan, Koffi, Yao, Kouamé, N'Guessan, Kouakou, Aka, Brou, Gnagne, Zadi, Gbagbo, Séri, Digbeu, Tanoh, Assi, Ehouman, Amani, Koné, N'Dri, Adou, Kacou, Drogba, Boka, Djédjé, Zokora, Gohou, Tape, Yapi, Ahoua, Bamba, Loukou, Allou, Kassi") },
    { id: 'norte', peso: 0.42, divisoes: ['SV', 'DN', 'VB', 'AB', 'MG'], sobrenome: 'um',
      masc: g('Mamadou, Moussa, Adama, Issouf, Lassina, Drissa, Bakary, Ibrahim, Souleymane, Seydou, Amadou, Abdoulaye, Siaka, Yacouba, Daouda, Karim', 'Ismaël, Aboubacar, Yaya, Cheick, Sékou, Vamara, Ousmane, Inza, Aziz, Hamed, Karim, Kolo, Salif, Bassirou, Alassane, Tiémoko', 'Mohamed, Cheick, Ismaël, Amad, Ali, Abdoul, Yacine, Karim, Hassan, Youssouf, Ibrahim, Idriss, Souhalio, Ladji, Ayoub, Mouctar'),
      fem: g('Fatoumata, Mariam, Aminata, Awa, Salimata, Kadiatou, Assita, Rokia, Minata, Maïmouna, Korotoumou, Bintou, Nassira, Sita, Djénéba, Ramata', 'Fanta, Nafissatou, Mariame, Safiatou, Alimata, Fatim, Karidja, Massandjé, Oumou, Assetou, Sali, Habiba, Matenin, Maimouna, Tenin, Aïcha', 'Aïcha, Fatima, Khadija, Zeinab, Amira, Hadja, Samira, Nadia, Ramatou, Yasmine, Inaya, Leïla, Hawa, Rahma, Sarata, Naïma'),
      sobrenomes: n('Koné, Traoré, Coulibaly, Ouattara, Touré, Bamba, Diomandé, Diabaté, Doumbia, Cissé, Fofana, Konaté, Sanogo, Soro, Silué, Yéo, Ouédraogo, Dembélé, Kamagaté, Bakayoko, Sylla, Camara, Diarrassouba, Méité, Karamoko') }
  ] },
  fontes: [
    "PwC Worldwide Tax Summaries — Côte d'Ivoire, Individual (2026): isenção de 75.000 XOF por mês; CNPS de 6,3%", 'Decreto de 21/12/2022 (SMIG de 75.000 XOF)',
    'Wikipédia — 2024–25 Ligue 1 (Ivory Coast), clubes e cidades', 'Constitution de 2016 (não relida)', 'Loi 2019-573, sucessões (não relida)'
  ]
};

export const CAMAROES: PerfilDePais = {
  id: 'CM',
  gentilico: ['camaronês', 'camaronesa'],
  idiomas: ['francês', 'inglês', 'pidgin camaronês', 'fula'],
  divisao: { tipo: ['região', 'regiões'], lista: [
    d('CE', 'Centro', 1.12, 1.15), d('LT', 'Litoral', 1.15, 1.18), d('NO', 'Norte', 0.88, 0.84), d('OU', 'Oeste', 0.92, 0.9), d('SW', 'Sudoeste', 0.98, 0.95), d('NW', 'Noroeste', 0.9, 0.85),
    d('EN', 'Extremo Norte', 0.84, 0.78), d('AD', 'Adamaoua', 0.88, 0.84), d('SU', 'Sul', 0.96, 0.92), d('ES', 'Leste', 0.88, 0.84)
  ] },
  cidades: [
    ['Yaoundé', 'CE', 'metropole', 'capital|sede'], ['Mfou', 'CE', 'metropolitana', 'metro:Yaoundé'], ['Douala', 'LT', 'metropole', 'sede|litoral'], ['Nkongsamba', 'LT', 'polo'], ['Melong', 'LT', 'pequena'], ['Garoua', 'NO', 'capital', 'sede|litoral'],
    ['Bafoussam', 'OU', 'capital', 'sede'], ['Dschang', 'OU', 'polo'], ['Bangangté', 'OU', 'pequena'], ['Bafang', 'OU', 'pequena'], ['Limbe', 'SW', 'polo', 'litoral'], ['Buea', 'SW', 'polo', 'sede'], ['Bamenda', 'NW', 'capital', 'sede'],
    ['Maroua', 'EN', 'capital', 'sede'], ['Ngaoundéré', 'AD', 'polo', 'sede'], ['Kribi', 'SU', 'polo', 'litoral'], ['Bertoua', 'ES', 'polo', 'sede']
  ],
  economia: { classes: { vulneravel: 40, trabalhadora: 31, media_baixa: 15, media: 10, alta: 4 }, moradia: 1, importaUsados: true, salarioMinimo: 60000, informalidade: 0.87, inflacao: 0.04, volatilidade: 1 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.042, 0.042], teto: 750000 }, impostoRenda: { isencao: 62000, aliquota: 0.11 },
    rescisao: { nome: 'indenização por demissão', mesesPorAno: 0.3 },
    previdencia: { idade: [60, 60], anos: [15, 15], reposicao: 0.35, nome: 'a CNPS', artigo: 'a' }, concurso: true, contratoFormal: 'emprego declarado na CNPS'
  },
  educacao: {
    etapas: { fundamental: 'ensino primário e colégio', medio: 'liceu', serieMedio: 'ano', publica: { creche: 'a escola maternal pública', fundamental: 'a escola pública do bairro', medio: 'o liceu público' } },
    ingresso: 'acesso_aberto', exame: { nome: 'baccalauréat', artigo: 'o' }, publicaCobra: 0.1, cotas: false, privadaComum: false
  },
  politica: {
    sistema: 'república presidencialista, com Parlamento bicameral',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 5, idade: 23, casa: 'o Conselho Municipal' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 23, casa: 'a Assembleia Nacional' }
    },
    eleicoes: { local: [2027, 5], geral: [2027, 5] }, mes: 1, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército de Camarões', marinha: 'a Marinha Nacional', aeronautica: 'a Força Aérea de Camarões' }, policia: 'a Segurança Nacional (DGSN)' },
  esporte: {
    popularidade: { futebol: 1.6, lutas: 1.1, volei: 1.0, basquete: 0.9, atletismo: 0.8, natacao: 0.4, tenis: 0.4 },
    divisoes: ['ligas de departamento', 'ligas regionais', 'Elite Two', 'Elite One'],
    clubes: [
      ...k('grande', 'Coton Sport@Garoua, Canon@Yaoundé, Union Douala@Douala'),
      ...k('tradicional', 'Victoria United@Limbe, PWD Bamenda@Bamenda, a:Colombe Sportive@Yaoundé, AS Fortuna@Mfou, a:Panthère du Ndé@Bangangté, Dynamo Douala@Douala, Unisport@Bafang'),
      ...k('regional', 'Fauve Azur@Yaoundé, a:Gazelle@Garoua, Aigle Royal de la Menoua@Dschang, Aigle Royal du Moungo@Nkongsamba, Stade Renard@Melong')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'os hospitais públicos', custoPlano: 0.55 },
  migracao: { blocos: ['cemac'], abertura: 'seletiva' },
  cotidiano: { transferencia: 'mobile money' },
  sucessao: {
    pais: 'CM', nome: 'Camarões', legitima: 2 / 3, necessarios: ['descendentes', 'ascendentes'], conjugeComDescendentes: false, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.05, rotuloCusto: 'direitos de sucessão e custas', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero, e a relação é crime.', trabalho: { minima: 14 }, escolaObrigatoriaAte: 12, vidaNoturna: 21 },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'sul_oeste', peso: 0.62, sobrenome: 'um',
      masc: g('Jean, Pierre, Paul, Joseph, Emmanuel, François, André, Martin, Samuel, Thomas, Michel, Roger, Marcel, David, Jacques, Philippe, Simon, Gabriel, Étienne, Luc', 'Patrick, Serge, Alain, Hervé, Christian, Stéphane, Rigobert, Guy, Éric, Bertrand, Franck, Thierry, Armand, Landry, Cédric, Achille, Vincent, Gaëtan, Arnaud, Rodrigue', 'Junior, Brayan, Kevin, Ryan, Yvan, Nathan, Loïc, Karl, Steve, Ulrich, Joël, Darling, Dylan, Franky, Daniel, Emmanuel, Ivan, Christ, Bryan, William'),
      fem: g('Marie, Jeanne, Thérèse, Marthe, Madeleine, Suzanne, Rose, Élisabeth, Anne, Catherine, Pauline, Julienne, Berthe, Odile, Régine, Cécile, Agnès, Esther, Lydie, Colette', 'Carine, Sandrine, Nadège, Solange, Chantal, Clarisse, Mireille, Christelle, Gaëlle, Sylvie, Estelle, Laure, Hortense, Nadine, Aurélie, Pélagie, Annie, Édith, Viviane, Flore', 'Grâce, Audrey, Ornella, Merveille, Ange, Manuella, Naomi, Leslie, Shana, Megane, Divine, Laetitia, Vanelle, Daniella, Raïssa, Ruth, Kelly, Océane, Joyce, Maeva'),
      sobrenomes: n("Mbarga, Atangana, Ngono, Fouda, Eto'o, Song, Kamga, Tchoumi, Fotso, Njoya, Nkoulou, Biyong, Essomba, Owona, Kamdem, Talla, Ngassa, Tchinda, Wandji, Tagne, Mballa, Onana, Abena, Ekambi, Mbappé, Ndongo, Djoumessi, Noubissi, Simo, Tchouameni, Bassogog, Moukandjo, Manga, Etoundi, Zambo") },
    { id: 'anglofono', peso: 0.16, divisoes: ['NW', 'SW'], sobrenome: 'um',
      masc: g('John, Peter, Joseph, Emmanuel, Paul, George, Simon, Godfrey, Christopher, Vincent', 'Elvis, Clinton, Brian, Eric, Divine, Collins, Nelson, Valentine, Kingsley, Julius', 'Ryan, Praise, Bright, Desmond, Joel, Blaise, Caleb, Marvel, Prince, Clovis'),
      fem: g('Mary, Elizabeth, Grace, Comfort, Margaret, Rose, Helen, Agnes, Florence, Magdalene', 'Emerencia, Vera, Judith, Relindis, Pamela, Brenda, Mercy, Delphine, Edith, Miranda', 'Blessing, Faith, Precious, Princess, Favour, Joy, Marie-Claire, Bridget, Hope, Peace'),
      sobrenomes: n('Tabi, Ayuk, Fru, Ngwa, Neba, Che, Awah, Ndifor, Tambe, Achu, Tanyi, Nkeng, Suh, Fon, Ndi, Agbor, Enow, Ashu, Nji, Mbah') },
    { id: 'norte', peso: 0.22, divisoes: ['NO', 'EN', 'AD'], sobrenome: 'um',
      masc: g('Ahmadou, Oumarou, Bouba, Hamadou, Moussa, Issa, Abdoulaye, Saidou, Aliou, Yaya', 'Mohamadou, Ibrahim, Vincent, Aboubakar, Halidou, Mahamat, Nassourou, Souleymanou, Bello, Alim', 'Mohamed, Aboubakar, Ismaila, Faysal, Abdoul, Youssouf, Idriss, Hassan, Amine, Sadou'),
      fem: g('Aïssatou, Fadimatou, Hawaou, Maïmouna, Adama, Asta, Zenabou, Djenabou, Habiba, Mairamou', 'Hadidja, Aminatou, Ramatou, Salamatou, Nafissatou, Oumoul, Rabiatou, Asmaou, Halimatou, Safiatou', 'Aïcha, Fatimé, Samira, Khadidja, Zeinab, Nadia, Yasmine, Inna, Maryam, Rahma'),
      sobrenomes: n('Bello, Oumarou, Hamidou, Bouba, Ahidjo, Aboubakar, Hamadou, Moussa, Issa, Abdoulaye, Saidou, Garga, Haman, Sali, Adamou, Djibril, Mahamat, Yaya, Alioum, Souley') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Cameroon, Individual: CNPS de 4,2% até 750.000 XAF por mês', 'Wikipédia — Elite One, clubes e cidades de 2025–26',
    'Constitution du Cameroun e Code électoral (não relidos)', 'Code civil aplicado no país, sucessões (não relido)'
  ]
};

export const PAISES_AFRICA69: PerfilDePais[] = [SENEGAL, GANA, COSTA_DO_MARFIM, CAMAROES];
