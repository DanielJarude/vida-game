/**
 * VIDA 69 · ÁSIA, SEGUNDA LEVA — Singapura, Indonésia, Tailândia, Filipinas e Paquistão.
 * Convenções de `asia.ts`; fontes e o que NÃO foi conferido em `docs/notas/FONTES-PAISES-69.md`.
 * Nomes que no lugar vêm com o sobrenome antes (chineses) seguem no jogo a ordem prenome + sobrenome, como em `asia.ts`.
 */
import type { PerfilDePais } from '../tipos';
import { d, g, k, n } from './comum-69';

export const SINGAPURA: PerfilDePais = {
  id: 'SG',
  gentilico: ['singapurense', 'singapurense'],
  idiomas: ['inglês', 'mandarim', 'malaio', 'tâmil'],
  divisao: { tipo: ['região', 'regiões'], lista: [d('C', 'Central', 1.15, 1.06), d('E', 'Leste'), d('N', 'Norte', 0.93, 0.98), d('NE', 'Nordeste', 0.97), d('W', 'Oeste', 0.95)] },
  cidades: [
    ['Centro de Singapura', 'C', 'metropole', 'capital|sede|litoral'], ['Tanjong Pagar', 'C', 'metropolitana', 'metro:Centro de Singapura|litoral'], ['Kallang', 'C', 'metropolitana', 'metro:Centro de Singapura|litoral'],
    ['Bishan', 'C', 'metropolitana', 'metro:Centro de Singapura'], ['Balestier', 'C', 'metropolitana', 'metro:Centro de Singapura'], ['Queenstown', 'C', 'metropolitana', 'metro:Centro de Singapura'],
    ['Tampines', 'E', 'metropolitana', 'metro:Centro de Singapura'], ['Geylang', 'C', 'metropolitana', 'metro:Centro de Singapura'], ['Bedok', 'E', 'metropolitana', 'metro:Centro de Singapura|litoral'],
    ['Woodlands', 'N', 'metropolitana', 'metro:Centro de Singapura'], ['Yishun', 'N', 'metropolitana', 'metro:Centro de Singapura'], ['Hougang', 'NE', 'metropolitana', 'metro:Centro de Singapura'],
    ['Punggol', 'NE', 'metropolitana', 'metro:Centro de Singapura|litoral'], ['Jurong', 'W', 'metropolitana', 'metro:Centro de Singapura'], ['Choa Chu Kang', 'W', 'metropolitana', 'metro:Centro de Singapura']
  ],
  economia: { classes: { vulneravel: 10, trabalhadora: 25, media_baixa: 25, media: 27, alta: 13 }, moradia: 2.1, tributoImportados: 2.4, informalidade: 0.09, inflacao: 0.02, volatilidade: 0.6 },
  trabalho: {
    mesesPagos: 13, contribuicao: { aliquota: [0.2, 0.2], teto: 8000 }, impostoRenda: { isencao: 1667, aliquota: 0.05 },
    rescisao: { nome: 'retrenchment benefit', mesesPorAno: 0.6 }, seguroDesemprego: { meses: 6, reposicao: 0.25 },
    previdencia: { idade: [65, 65], anos: [10, 10], reposicao: 0.4, nome: 'o CPF' }, concurso: false, contratoFormal: 'emprego com CPF'
  },
  educacao: {
    etapas: { fundamental: 'escola primária e secundária', medio: 'junior college ou politécnica', serieMedio: 'ano', publica: { creche: 'a pré-escola do bairro', fundamental: 'a escola pública do bairro', medio: 'o junior college' } },
    ingresso: 'exame_nacional', exame: { nome: 'A-Level', artigo: 'o' }, publicaCobra: 0.45, publicaDiferida: true, credito: { nome: 'Tuition Fee Loan' }, cotas: false, privadaComum: false
  },
  politica: {
    sistema: 'república parlamentarista; quem governa é o primeiro-ministro, e o presidente tem poucos poderes',
    cargos: { deputado_federal: { titulo: ['membro do Parlamento', 'membro do Parlamento'], anos: 5, idade: 21, casa: 'o Parlamento' } },
    eleicoes: { local: [2030, 5], geral: [2030, 5] }, mes: 4, obrigatorio: true, partidosReais: false
  },
  militar: {
    servico: 'obrigatorio', duracao: [{ meses: 30, semMedio: 24 }, { desde: [2004, 6], meses: 26, semMedio: 24 }, { desde: [2004, 12], meses: 24 }], idade: 18, convocacao: [0.96, 0.92],
    alistamento: {
      masculino: 'A carta do National Service chegou: dois anos no Exército, na polícia ou na defesa civil. Os pais levam os filhos de barca até a ilha de Pulau Tekong, onde o treino começa. Na mesa do exame, uma pergunta: você quer servir?',
      feminino: 'O National Service é dos homens. Para as mulheres, há o corpo de voluntários e a carreira militar.',
      dispensa: ['O exame médico encontrou um motivo, e a dispensa veio carimbada.', 'Foi dispensado do National Service no exame médico.']
    },
    forcas: { exercito: 'o Exército de Singapura', marinha: 'a Marinha da República de Singapura', aeronautica: 'a Força Aérea da República de Singapura' }, policia: 'a Polícia de Singapura'
  },
  esporte: {
    popularidade: { futebol: 1.1, natacao: 1.2, basquete: 0.9, atletismo: 0.7, lutas: 0.8, volei: 0.6, tenis: 0.8 },
    divisoes: ['Island Wide League', 'Football League Division 2', 'Football League Division 1', 'Singapore Premier League'], acesso: 'fechada',
    clubes: [
      ...k('grande', 'Lion City Sailors@Bishan, Tampines Rovers@Tampines, Geylang International@Geylang'),
      ...k('tradicional', 'Balestier Khalsa@Balestier, Hougang United@Hougang, Tanjong Pagar United@Tanjong Pagar, FC Jurong@Jurong, a:Young Lions@Kallang'),
      ...k('regional', 'Warriors FC@Choa Chu Kang, Yishun Sentek Mariners@Yishun, Tiong Bahru FC@Queenstown, Woodlands Wellington@Woodlands')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'os hospitais públicos, com o MediShield Life', custoPlano: 0.9 },
  migracao: { blocos: [], abertura: 'seletiva' },
  sucessao: {
    pais: 'SG', nome: 'Singapura', legitima: 0, necessarios: [], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: false, custoTransmissao: 0.02, rotuloCusto: 'custas do probate (não há imposto sobre herança)', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A lei de Singapura define o casamento como a união de um homem e uma mulher. A relação deixou de ser crime em 2022.', escolaObrigatoriaAte: 15, trabalho: { minima: 15 } },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'chines', peso: 0.74, sobrenome: 'um',
      masc: g('Ah Kow, Boon Heng, Kok Leong, Chee Keong, Kim Seng, Teck Huat, Swee Lim, Eng Hock, Wee Kiat, Peng Soon, Beng Huat, Chin Hock, Yew Meng, Soon Lee, Kian Tat, Hock Seng', 'Wei Ming, Jun Wei, Kelvin, Jason, Desmond, Alvin, Eugene, Raymond, Marcus, Terence, Zhi Wei, Wei Jie, Benjamin, Edwin, Adrian, Kenneth, Daryl, Vincent', 'Ethan, Jayden, Lucas, Zhi Hao, Kai, Ryan, Jun Jie, Caleb, Isaac, Yi Xuan, Rui En, Aiden, Nathaniel, Joshua, Zi Yang, Matthias, Javier, Kieran'),
      fem: g('Siew Lan, Bee Choo, Mei Ling, Geok Eng, Ah Moi, Lay Hoon, Swee Kim, Poh Choo, Siok Hwa, Chwee Neo, Gek Lian, Mui Hoon, Ai Lian, Soo Cheng, Kim Lian, Yoke Lan', 'Hui Min, Shi Hui, Michelle, Vivian, Jasmine, Serene, Karen, Wei Ling, Joanne, Li Ting, Pei Shan, Rachel, Cheryl, Xiu Wen, Adeline, Yvonne, Sharon, Felicia', 'Chloe, Charlotte, Xin Yi, Jia En, Alicia, Megan, Sophie, Zi Xuan, Hannah, Kayla, Yu Tong, Faith, Emma, Rui Xin, Claire, Natalie, Isabelle, Shi Min'),
      sobrenomes: n('Tan, Lim, Lee, Ng, Ong, Wong, Goh, Chua, Chan, Koh, Teo, Ang, Yeo, Tay, Ho, Low, Toh, Sim, Chong, Chia, Seah, Wee, Foo, Quek, Heng, Yap, Leong, Poh, Neo, Soh') },
    { id: 'malaio', peso: 0.16, sobrenome: 'um',
      masc: g('Ahmad, Mohamed, Ismail, Abdullah, Hassan, Osman, Yusof, Ibrahim, Rahmat, Salleh', 'Azman, Hafiz, Faizal, Rizal, Firdaus, Shahril, Khairul, Fandi, Zulkifli, Nazri', 'Irfan, Danish, Adam, Haziq, Ilhan, Aqil, Ikhsan, Harith, Rayyan, Luqman'),
      fem: g('Fatimah, Zainab, Aminah, Rohani, Salmah, Khadijah, Mariam, Hamidah, Rokiah, Asmah', 'Nurul, Siti, Nadia, Haslinda, Aishah, Suhaila, Norliza, Farah, Shahirah, Liyana', 'Nur Aisyah, Sofea, Insyirah, Alya, Qistina, Damia, Iman, Hana, Batrisyia, Zara'),
      sobrenomes: n('Rahman, Ismail, Abdullah, Hassan, Ahmad, Osman, Yusof, Ibrahim, Salleh, Hamid, Kassim, Ramli, Samad, Aziz, Latiff, Sulaiman, Jamal, Bakar, Daud, Mahmood') },
    { id: 'tamil', peso: 0.1, sobrenome: 'um',
      masc: g('Subramaniam, Rajan, Krishnan, Govindasamy, Murugan, Balakrishnan, Ramasamy, Gopal, Shanmugam, Suppiah', 'Suresh, Ganesh, Vikram, Prakash, Arjun, Dinesh, Kumar, Ravi, Prem, Anand', 'Aarav, Rohan, Ishaan, Dhruv, Karthik, Advaith, Vihaan, Nikhil, Kavin, Rishi'),
      fem: g('Lakshmi, Saraswathi, Letchumi, Kamala, Parvathi, Vasantha, Devi, Pushpa, Meenakshi, Rani', 'Priya, Shanti, Kavitha, Anita, Deepa, Vani, Sangeetha, Revathi, Malini, Uma', 'Ananya, Diya, Riya, Nila, Kavya, Tara, Anika, Meera, Shreya, Isha'),
      sobrenomes: n('Nair, Pillai, Menon, Krishnan, Rajaratnam, Subramaniam, Naidu, Raj, Kumar, Singh, Muthu, Samy, Velu, Perumal, Chandran, Maniam, Nathan, Selvam') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Singapore, Individual (2026): faixas de 0 a 24%; CPF de 20% até 8.000 dólares por mês', 'Wikipédia — 2026–27 Singapore Premier League (clubes e estádios)',
    'Enlistment Act (não relido)', 'Constitution of Singapore, art. 156 (não relido)', 'Intestate Succession Act (não relido)'
  ]
};

export const INDONESIA: PerfilDePais = {
  id: 'ID',
  gentilico: ['indonésio', 'indonésia'],
  idiomas: ['indonésio', 'javanês', 'sundanês', 'balinês'],
  divisao: { tipo: ['província', 'províncias'], lista: [
    d('JK', 'Jacarta', 1.3, 1.35), d('JB', 'Java Ocidental', 1, 1.02), d('BT', 'Banten', 1.05, 1.08), d('JT', 'Java Central', 0.88, 0.84), d('YO', 'Yogyakarta', 0.9, 0.82), d('JI', 'Java Oriental', 0.94, 0.94),
    d('BA', 'Bali', 1.08, 0.98), d('SU', 'Sumatra do Norte', 0.94, 0.94), d('LA', 'Lampung', 0.88, 0.86), d('SN', 'Celebes do Sul', 0.94, 0.94), d('KI', 'Kalimantan Oriental', 1.08, 1.12), d('KT', 'Kalimantan Central', 1, 1), d('PA', 'Papua', 1.2, 1)
  ] },
  cidades: [
    ['Jacarta', 'JK', 'metropole', 'capital|sede|litoral'], ['Bogor', 'JB', 'metropolitana', 'metro:Jacarta'], ['Tangerang', 'BT', 'metropolitana', 'metro:Jacarta'], ['Serang', 'BT', 'capital', 'sede'], ['Bandung', 'JB', 'metropole', 'sede'],
    ['Semarang', 'JT', 'metropole', 'sede|litoral'], ['Jepara', 'JT', 'pequena', 'litoral'], ['Surakarta', 'JT', 'polo'], ['Yogyakarta', 'YO', 'capital', 'sede'], ['Sleman', 'YO', 'polo'], ['Surabaya', 'JI', 'metropole', 'sede|litoral'],
    ['Malang', 'JI', 'polo'], ['Kediri', 'JI', 'polo'], ['Pamekasan', 'JI', 'pequena', 'litoral'], ['Denpasar', 'BA', 'capital', 'sede|litoral'], ['Gianyar', 'BA', 'pequena', 'litoral'], ['Medan', 'SU', 'metropole', 'sede'],
    ['Bandar Lampung', 'LA', 'capital', 'sede|litoral'], ['Makassar', 'SN', 'metropole', 'sede|litoral'], ['Parepare', 'SN', 'pequena', 'litoral'], ['Samarinda', 'KI', 'capital', 'sede'], ['Palangkaraya', 'KT', 'capital', 'sede'], ['Jayapura', 'PA', 'capital', 'sede|litoral']
  ],
  economia: { classes: { vulneravel: 29, trabalhadora: 36, media_baixa: 19, media: 12, alta: 4 }, moradia: 1, importaUsados: false, salarioMinimo: 3113000, informalidade: 0.6, inflacao: 0.03, volatilidade: 0.9 },
  trabalho: {
    mesesPagos: 13, contribuicao: { aliquota: [0.04, 0.04], teto: 12000000 }, impostoRenda: { isencao: 4500000, aliquota: 0.06 },
    rescisao: { nome: 'pesangon', mesesPorAno: 1 }, seguroDesemprego: { meses: 6, reposicao: 0.6 },
    previdencia: { idade: [59, 59], anos: [15, 15], reposicao: 0.3, nome: 'o BPJS' }, concurso: true, contratoFormal: 'emprego com BPJS'
  },
  educacao: {
    etapas: { fundamental: 'escola primária e média', medio: 'escola secundária (SMA)', serieMedio: 'ano', publica: { creche: 'a PAUD do bairro', fundamental: 'a escola pública do bairro', medio: 'a SMA pública' } },
    ingresso: 'exame_nacional', exame: { nome: 'UTBK', artigo: 'o' }, publicaCobra: 0.3, bolsa: { nome: 'KIP Kuliah', teto: 1.2 }, cotas: false, privadaComum: true
  },
  politica: {
    sistema: 'república presidencialista, com Parlamento de duas casas',
    cargos: {
      vereador: { titulo: ['membro do conselho da cidade', 'membro do conselho da cidade'], anos: 5, idade: 21, casa: 'o DPRD da cidade' },
      prefeito: { titulo: ['prefeito', 'prefeita'], anos: 5, idade: 25, casa: 'a Prefeitura' },
      deputado_estadual: { titulo: ['membro do conselho provincial', 'membro do conselho provincial'], anos: 5, idade: 21, casa: 'o DPRD da província' },
      governador: { titulo: ['governador', 'governadora'], anos: 5, idade: 30, casa: 'o Governo da Província' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 21, casa: 'o DPR' }
    },
    eleicoes: { local: [2029, 5], geral: [2029, 5] }, mes: 1, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército da Indonésia', marinha: 'a Marinha da Indonésia', aeronautica: 'a Força Aérea da Indonésia' }, policia: 'a Polícia Nacional (Polri)' },
  esporte: {
    popularidade: { futebol: 1.5, volei: 1.3, lutas: 1.1, basquete: 0.9, futsal: 1.2, natacao: 0.6, atletismo: 0.6, tenis: 0.6 },
    divisoes: ['Liga 4', 'Liga Nusantara', 'Championship', 'Super League'],
    clubes: [
      ...k('grande', 'Persija@Jacarta, Persib@Bandung, Persebaya@Surabaya, Bali United@Gianyar, Arema@Malang'),
      ...k('tradicional', 'PSM@Parepare, Borneo Samarinda@Samarinda, Dewa United@Serang, Persik@Kediri, Madura United@Pamekasan, Persita@Tangerang, PSIM@Yogyakarta, PSS@Sleman, Persis@Surakarta'),
      ...k('regional', 'Persijap@Jepara, Java United@Semarang, Bhayangkara Lampung@Bandar Lampung, Garudayaksa@Bogor, Isenmulang Kalteng@Palangkaraya, PSIS@Semarang, PSMS@Medan, Persipura@Jayapura')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o JKN, do BPJS Kesehatan', custoPlano: 0.55 },
  migracao: { blocos: [], abertura: 'seletiva' },
  sucessao: {
    pais: 'ID', nome: 'Indonésia', legitima: 2 / 3, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 4, 1 / 4],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.04, rotuloCusto: 'BPHTB e custas de cartório', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A lei indonésia define o casamento como a união de um homem e uma mulher.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, vidaNoturna: 21, direcao: { plena: 17, autoescolaObrigatoria: false } },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'java', peso: 0.8, sobrenome: 'um',
      masc: g('Slamet, Sutrisno, Bambang, Supardi, Sugeng, Joko, Suyanto, Mulyono, Sumarno, Hadi, Djoko, Sukardi, Asep, Dadang, Ujang, Agus, Budi, Heru, Tri, Wahyu', 'Andi, Dedi, Eko, Rudi, Hendra, Yudi, Arif, Fajar, Ahmad, Iwan, Dwi, Rizki, Adi, Bayu, Deni, Irfan, Teguh, Yusuf, Aditya, Doni', 'Rizky, Muhammad, Dimas, Bagas, Galih, Rafi, Fadhil, Naufal, Farhan, Ilham, Gilang, Raka, Alif, Dafa, Arya, Zidan, Reza, Satria, Azka, Kenzie'),
      fem: g('Siti, Sri, Sumarni, Suparti, Endang, Sulastri, Wati, Tuti, Yati, Ningsih, Aminah, Kartini, Sumiati, Lilis, Euis, Nur, Rukmini, Titik, Partini, Marni', 'Dewi, Rina, Yuni, Fitri, Ratna, Lestari, Indah, Wulan, Maya, Nia, Ani, Eka, Rini, Desi, Novi, Tri, Diah, Santi, Yulia, Mega', 'Putri, Nabila, Aulia, Salsabila, Zahra, Annisa, Kirana, Intan, Syifa, Alya, Nayla, Khansa, Cahya, Keisha, Aisyah, Naura, Tiara, Anindya, Dinda, Safira'),
      sobrenomes: n('Santoso, Wijaya, Setiawan, Hidayat, Nugroho, Saputra, Susanto, Kurniawan, Pratama, Wibowo, Suryadi, Purnomo, Gunawan, Firmansyah, Maulana, Ramadhan, Permana, Prasetyo, Hartono, Utomo, Rahman, Suharto, Handoko, Supriyadi, Lesmana, Sutanto, Hakim, Mulyadi, Suhendra, Yulianto') },
    { id: 'batak', peso: 0.13, divisoes: ['SU', 'JK', 'KT', 'PA'], sobrenome: 'um',
      masc: g('Binsar, Parlindungan, Tumpal, Sahat, Robert, Edward, Maruli, Pardomuan, Johannes, Albert', 'Hotman, Daniel, Andreas, Rudi, Benny, Martin, Jhon, Ronald, Ferry, Patar', 'Gabriel, Yosua, Jonathan, Kevin, Samuel, Christian, Michael, Rafael, Timothy, Joel'),
      fem: g('Tiurma, Rosmawati, Hotmaida, Lasma, Marta, Rugun, Ester, Lince, Bertha, Maria', 'Christina, Lina, Debora, Sondang, Friska, Melati, Ruth, Dina, Yohana, Elisabeth', 'Grace, Angel, Cristin, Michelle, Gabriella, Natasya, Jessica, Yemima, Clara, Tiara'),
      sobrenomes: n('Siregar, Nasution, Simanjuntak, Sitompul, Hutapea, Panjaitan, Sinaga, Simbolon, Lubis, Harahap, Manurung, Pasaribu, Silalahi, Situmorang, Tobing, Purba, Ginting, Tarigan') },
    { id: 'bali', peso: 0.07, divisoes: ['BA'], sobrenome: 'um',
      masc: g('I Wayan, I Made, I Nyoman, I Ketut, I Gede, I Putu', 'Wayan, Made, Nyoman, Ketut, Gede, Putu, Kadek, Komang', 'Putu, Kadek, Komang, Gede, Bagus, Dewa, Agus, Krisna'),
      fem: g('Ni Wayan, Ni Made, Ni Nyoman, Ni Ketut, Ni Luh, Ni Putu', 'Luh, Made, Kadek, Komang, Putu, Ayu, Nyoman, Ketut', 'Ayu, Luh, Kadek, Komang, Putu, Dewi, Gek, Intan'),
      sobrenomes: n('Suardana, Sudarma, Artawan, Widiana, Suartika, Adnyana, Mahendra, Wirawan, Sukarta, Arnawa, Darmawan, Sudiana, Pradnyana, Yasa, Astawa, Parwata') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Indonesia, Individual (revisão de 8/12/2026): BPJS de 4% do empregado, teto de 12 milhões na saúde', 'Imprensa (mínimo de Jacarta de 5.729.876 rupias em 2026)',
    'Wikipédia — 2026–27 Super League Indonesia (clubes e cidades)', 'Lei do Casamento 1/1974, alterada em 2019 (não relida)', 'Kompilasi Hukum Islam (não relida)'
  ]
};

export const TAILANDIA: PerfilDePais = {
  id: 'TH',
  gentilico: ['tailandês', 'tailandesa'],
  idiomas: ['tailandês', 'isan', 'malaio de Pattani'],
  divisao: { tipo: ['província', 'províncias'], lista: [
    d('BKK', 'Bangkok', 1.25, 1.3), d('NBI', 'Nonthaburi', 1.1, 1.12), d('PTE', 'Pathum Thani', 1.02, 1.08), d('CNX', 'Chiang Mai', 0.96, 0.9), d('CRI', 'Chiang Rai', 0.86, 0.8), d('LPN', 'Lamphun', 0.86, 0.88), d('CBI', 'Chonburi', 1.05, 1.12),
    d('RYG', 'Rayong', 1.02, 1.15), d('BRM', 'Buriram', 0.84, 0.78), d('NMA', 'Nakhon Ratchasima', 0.9, 0.86), d('KKN', 'Khon Kaen', 0.9, 0.85), d('SSK', 'Sisaket', 0.82, 0.74), d('AYA', 'Ayutthaya', 0.95, 1), d('PKN', 'Prachuap Khiri Khan', 0.96, 0.88),
    d('RBR', 'Ratchaburi', 0.9, 0.88), d('STI', 'Sukhothai', 0.84, 0.78), d('UTI', 'Uthai Thani', 0.84, 0.78), d('KRI', 'Kanchanaburi', 0.88, 0.82), d('PTN', 'Pattani', 0.84, 0.76), d('PKT', 'Phuket', 1.25, 1.05), d('SKA', 'Songkhla', 0.94, 0.9)
  ] },
  cidades: [
    ['Bangkok', 'BKK', 'metropole', 'capital|sede|litoral'], ['Nonthaburi', 'NBI', 'metropolitana', 'metro:Bangkok|sede'], ['Pathum Thani', 'PTE', 'metropolitana', 'metro:Bangkok|sede'], ['Chiang Mai', 'CNX', 'metropole', 'sede'], ['Chiang Rai', 'CRI', 'polo', 'sede'],
    ['Lamphun', 'LPN', 'pequena', 'sede'], ['Chonburi', 'CBI', 'capital', 'sede|litoral'], ['Pattaya', 'CBI', 'polo', 'litoral'], ['Rayong', 'RYG', 'polo', 'sede|litoral'], ['Buriram', 'BRM', 'polo', 'sede'], ['Nakhon Ratchasima', 'NMA', 'capital', 'sede'],
    ['Khon Kaen', 'KKN', 'capital', 'sede'], ['Sisaket', 'SSK', 'pequena', 'sede'], ['Ayutthaya', 'AYA', 'polo', 'sede'], ['Prachuap', 'PKN', 'pequena', 'sede|litoral'], ['Ratchaburi', 'RBR', 'polo', 'sede'], ['Sukhothai', 'STI', 'pequena', 'sede'],
    ['Uthai Thani', 'UTI', 'pequena', 'sede'], ['Kanchanaburi', 'KRI', 'pequena', 'sede'], ['Pattani', 'PTN', 'polo', 'sede|litoral'], ['Phuket', 'PKT', 'capital', 'sede|litoral'], ['Hat Yai', 'SKA', 'polo']
  ],
  economia: { classes: { vulneravel: 21, trabalhadora: 36, media_baixa: 23, media: 15, alta: 5 }, moradia: 0.95, tributoImportados: 1.7, importaUsados: false, salarioMinimo: 9000, informalidade: 0.64, inflacao: 0.015, volatilidade: 0.8 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.05, 0.05], teto: 17500 }, impostoRenda: { isencao: 25800, aliquota: 0.08 },
    rescisao: { nome: 'severance pay', mesesPorAno: 1 }, seguroDesemprego: { meses: 6, reposicao: 0.5 },
    previdencia: { idade: [55, 55], anos: [15, 15], reposicao: 0.25, nome: 'o SSO' }, concurso: true, contratoFormal: 'emprego com seguro social'
  },
  educacao: {
    etapas: { fundamental: 'escola primária e secundária inferior', medio: 'secundária superior (mathayom)', serieMedio: 'ano', publica: { creche: 'o centro infantil do bairro', fundamental: 'a escola pública do bairro', medio: 'a escola secundária pública' } },
    ingresso: 'exame_nacional', exame: { nome: 'TCAS', artigo: 'o' }, publicaCobra: 0.35, credito: { nome: 'empréstimo do Student Loan Fund' }, cotas: false, privadaComum: false
  },
  politica: {
    sistema: 'monarquia constitucional parlamentarista; quem governa é o primeiro-ministro',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 4, idade: 25, casa: 'o Conselho Municipal' },
      prefeito: { titulo: ['prefeito', 'prefeita'], anos: 4, idade: 35, casa: 'a Prefeitura' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 25, casa: 'a Câmara dos Representantes' }
    },
    eleicoes: { local: [2029, 4], geral: [2030, 4] }, mes: 1, obrigatorio: true, partidosReais: false
  },
  militar: {
    servico: 'seletivo', duracao: [{ meses: 24, voluntario: { meses: 12, semMedio: 24, superior: 6 } }], idade: 21,
    alistamento: {
      masculino: 'Abril é o mês do sorteio. No pátio do distrito, cada rapaz enfia a mão na urna e tira um cartão: preto, volta para casa; vermelho, vai para o quartel. Quem se oferece antes serve menos tempo. Você quer se oferecer?',
      feminino: 'O sorteio de abril é dos homens. As mulheres entram na carreira militar por concurso.',
      dispensa: ['O cartão saiu preto. A família, do lado de fora da corda, gritou como num gol.', 'Tirou o cartão preto no sorteio e não foi para o quartel.']
    },
    forcas: { exercito: 'o Exército Real Tailandês', marinha: 'a Marinha Real Tailandesa', aeronautica: 'a Força Aérea Real Tailandesa' }, policia: 'a Polícia Real Tailandesa'
  },
  esporte: {
    popularidade: { lutas: 1.8, futebol: 1.4, volei: 1.4, futsal: 1.2, tenis: 0.8, basquete: 0.7, natacao: 0.6, atletismo: 0.6 },
    divisoes: ['ligas de província', 'Thai League 3', 'Thai League 2', 'Thai League 1'],
    clubes: [
      ...k('grande', 'Buriram United@Buriram, Bangkok United@Pathum Thani, BG Pathum United@Pathum Thani, Port@Bangkok, Muangthong United@Nonthaburi'),
      ...k('tradicional', 'Chonburi@Chonburi, Chiangrai United@Chiang Rai, Ratchaburi@Ratchaburi, PT Prachuap@Prachuap, Sukhothai@Sukhothai, Lamphun Warriors@Lamphun, Nakhon Ratchasima FC@Nakhon Ratchasima, Ayutthaya United@Ayutthaya'),
      ...k('regional', 'Rayong FC@Rayong, Uthai Thani FC@Uthai Thani, Pattani FC@Pattani, Sisaket United@Sisaket, Rasisalai United@Sisaket, Kanchanaburi Power@Kanchanaburi, Chiangmai United@Chiang Mai')
    ]
  },
  saude: { sistema: 'universal', redePublica: 'a cobertura universal dos hospitais públicos', custoPlano: 0.6 },
  migracao: { blocos: [], abertura: 'seletiva' },
  sucessao: {
    pais: 'TH', nome: 'Tailândia', legitima: 0, necessarios: [], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.02, rotuloCusto: 'custas do inventário (o imposto só atinge heranças acima de 100 milhões de baht)', vacancia: 'o Estado'
  },
  regras: { maioridade: 20, trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, vidaNoturna: 20 },
  nomes: { cortes: [1975, 2000], grupos: [{
    id: 'th', peso: 1, sobrenome: 'um',
    masc: g('Somchai, Somsak, Prasert, Boonmee, Sombat, Prayut, Wichai, Manop, Surachai, Suthep, Charoen, Thongchai, Banyat, Chai, Niran, Sompong, Udom, Prasit, Wirat, Samran', 'Anucha, Chaiwat, Nattapong, Kittisak, Wuttichai, Arthit, Sarawut, Thanakorn, Pongsak, Ekachai, Chatchai, Theerasak, Jakkrit, Worawut, Narong, Sakchai, Pichit, Weerachai, Suriya, Kritsada', 'Thanawat, Phuwin, Kittipat, Nattawut, Tanawat, Pakorn, Siwakorn, Teerapat, Chayapol, Supachok, Suphanat, Phattharaphon, Napat, Krit, Tawan, Peerapat, Jirayu, Pattarapol, Ratchanon, Thanapat'),
    fem: g('Somying, Malee, Boonsri, Sunee, Prani, Wanna, Sumalee, Ratree, Pensri, Amporn, Chanpen, Duangjai, Lamai, Nipa, Orathai, Saowanee, Thongdee, Urai, Wilai, Yupin', 'Siriporn, Kanya, Nongnuch, Wipada, Supaporn, Jintana, Sirinya, Pornthip, Kanokwan, Rattana, Sasithorn, Chutima, Wanida, Pimchanok, Naruemon, Arunee, Patcharee, Suda, Ladda, Nittaya', 'Nattaya, Ploy, Pimlapat, Kanyarat, Thitirat, Chanya, Baifern, Napasorn, Natthida, Praew, Suphitcha, Warisara, Chompoo, Fah, Panisara, Thanyarat, Anchisa, Kamonchanok, Sirikanya, Ying'),
    sobrenomes: n('Saetang, Srisuk, Chaiyasit, Wongsawat, Thongchai, Suksawat, Rattanakul, Boonmee, Phromma, Saelim, Kaewmanee, Intharat, Chaichana, Thepsiri, Somboon, Bunyarit, Jaidee, Khamdee, Sukjai, Wongsa, Ruangrit, Panyakaew, Charoensuk, Meesuk, Kongkaew, Sirichai, Prasertsuk, Yodsak, Sombatpanich, Thongdee, Nakprasit, Chantarat, Maneerat, Pongsiri, Limsakul, Tantawan')
  }] },
  fontes: [
    'PwC Worldwide Tax Summaries — Thailand, Individual (2026): faixas de 5 a 35%; seguro social de 5% até 875 baht por mês; imposto sobre herança', 'Imprensa (mínimo de 337 a 400 baht por dia em 2026)',
    'Wikipédia — 2026–27 Thai League 1 (clubes e províncias)', 'Lei do casamento igualitário, em vigor desde 23/1/2025 (não relida)', 'Military Service Act de 1954 (não relido)'
  ]
};

export const FILIPINAS: PerfilDePais = {
  id: 'PH',
  gentilico: ['filipino', 'filipina'],
  idiomas: ['filipino (tagalo)', 'inglês', 'cebuano', 'ilocano'],
  divisao: { tipo: ['região', 'regiões'], lista: [
    d('NCR', 'Região da Capital', 1.25, 1.3), d('CAL', 'Calabarzon', 1.05, 1.04), d('CLZ', 'Luzon Central', 1, 0.98), d('ILO', 'Ilocos', 0.92, 0.88), d('COR', 'Cordillera', 0.98, 0.92), d('VII', 'Visayas Centrais', 1, 0.96),
    d('VI', 'Visayas Ocidentais', 0.93, 0.9), d('VIII', 'Visayas Orientais', 0.88, 0.82), d('XI', 'Davao', 0.98, 0.95), d('X', 'Mindanao do Norte', 0.92, 0.9), d('IX', 'Zamboanga', 0.88, 0.84)
  ] },
  cidades: [
    ['Manila', 'NCR', 'metropole', 'capital|sede|litoral'], ['Quezon City', 'NCR', 'metropolitana', 'metro:Manila'], ['Makati', 'NCR', 'metropolitana', 'metro:Manila'], ['Taguig', 'NCR', 'metropolitana', 'metro:Manila'], ['Valenzuela', 'NCR', 'metropolitana', 'metro:Manila'],
    ['Muntinlupa', 'NCR', 'metropolitana', 'metro:Manila'], ['Biñan', 'CAL', 'polo'], ['Batangas', 'CAL', 'polo', 'litoral'], ['Angeles', 'CLZ', 'polo'], ['Baguio', 'COR', 'capital', 'sede'], ['Vigan', 'ILO', 'pequena', 'litoral'],
    ['Cebu', 'VII', 'metropole', 'sede|litoral'], ['Talisay', 'VII', 'metropolitana', 'metro:Cebu|litoral'], ['Iloilo', 'VI', 'capital', 'sede|litoral'], ['Bacolod', 'VI', 'polo', 'litoral'], ['Tacloban', 'VIII', 'capital', 'sede|litoral'],
    ['Davao', 'XI', 'metropole', 'sede|litoral'], ['Cagayan de Oro', 'X', 'capital', 'sede|litoral'], ['Zamboanga', 'IX', 'polo', 'litoral']
  ],
  economia: { classes: { vulneravel: 32, trabalhadora: 35, media_baixa: 17, media: 12, alta: 4 }, moradia: 1.1, importaUsados: false, salarioMinimo: 12500, informalidade: 0.6, inflacao: 0.03, volatilidade: 0.9 },
  trabalho: {
    mesesPagos: 13, contribuicao: { aliquota: [0.075, 0.075], teto: 35000 }, impostoRenda: { isencao: 20833, aliquota: 0.15 },
    rescisao: { nome: 'separation pay', mesesPorAno: 0.75 }, seguroDesemprego: { meses: 2, reposicao: 0.5 },
    previdencia: { idade: [60, 60], anos: [10, 10], reposicao: 0.4, nome: 'o SSS' }, concurso: true, contratoFormal: 'emprego com SSS'
  },
  educacao: {
    etapas: { fundamental: 'elementary e junior high school', medio: 'senior high school', serieMedio: 'ano', publica: { creche: 'o day care do barangay', fundamental: 'a escola pública do barangay', medio: 'a senior high school pública' } },
    ingresso: 'candidatura', exame: { nome: 'exame de admissão', artigo: 'o' }, publicaCobra: 0, cotas: false, privadaComum: true
  },
  politica: {
    sistema: 'república presidencialista, com Congresso bicameral',
    cargos: {
      vereador: { titulo: ['conselheiro da cidade', 'conselheira da cidade'], anos: 3, idade: 18, casa: 'o Conselho da Cidade' },
      prefeito: { titulo: ['prefeito', 'prefeita'], anos: 3, idade: 21, casa: 'a Prefeitura' },
      governador: { titulo: ['governador provincial', 'governadora provincial'], anos: 3, idade: 23, casa: 'o Governo da Província' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 3, idade: 25, casa: 'a Câmara dos Representantes' },
      senador: { titulo: ['senador', 'senadora'], anos: 6, idade: 35, casa: 'o Senado' }
    },
    eleicoes: { local: [2028, 3], geral: [2028, 3] }, mes: 4, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército das Filipinas', marinha: 'a Marinha das Filipinas', aeronautica: 'a Força Aérea das Filipinas' }, policia: 'a Polícia Nacional das Filipinas' },
  esporte: {
    popularidade: { basquete: 1.9, volei: 1.4, lutas: 1.5, natacao: 0.7, futebol: 0.6, atletismo: 0.7, tenis: 0.7 },
    divisoes: ['ligas de barangay', 'ligas regionais', 'Copa e torneios de clubes', 'Philippines Football League'], acesso: 'fechada',
    clubes: [
      ...k('grande', 'Kaya@Iloilo, Manila Digger@Taguig, Dynamic Herb Cebu@Talisay, One Taguig@Taguig'),
      ...k('tradicional', 'Stallion Laguna@Biñan, Aguilas@Makati, Maharlika@Taguig, Valenzuela Mendiola@Valenzuela, Loyola@Quezon City'),
      ...k('regional', 'Don Bosco Garelli@Makati, Tuloy@Muntinlupa, Philippine Army@Taguig')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o PhilHealth e os hospitais públicos', custoPlano: 0.6 },
  migracao: { blocos: [], abertura: 'seletiva' },
  sucessao: {
    pais: 'PH', nome: 'Filipinas', legitima: 1 / 2, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.07, rotuloCusto: 'estate tax de 6% e custas', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'O Código da Família filipino define o casamento como a união de um homem e uma mulher.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 18, direcao: { aprendiz: { idade: 16, nome: 'student permit' }, plena: 18, autoescolaObrigatoria: true } },
  nomes: { cortes: [1975, 2000], grupos: [{
    id: 'ph', peso: 1, sobrenome: 'um',
    masc: g('Jose, Juan, Antonio, Pedro, Francisco, Ricardo, Eduardo, Roberto, Rodolfo, Ernesto, Danilo, Rogelio, Romeo, Reynaldo, Renato, Virgilio, Ramon, Manuel, Alfredo, Benigno', 'Mark, Michael, Jeffrey, Ronald, Christian, Joel, Ryan, Jerome, Dennis, Arnel, Rommel, Marvin, Allan, Erwin, Noel, Jayson, Ariel, Richard, Edwin, Gilbert', 'John Paul, Angelo, Joshua, James, Nathaniel, Jacob, Gabriel, Kyle, Prince, Ethan, John Lloyd, Justin, Carl, Miguel, Aldrin, Daniel, Zion, Rafael, Vince, Jericho'),
    fem: g('Maria, Teresita, Rosario, Corazon, Remedios, Milagros, Lourdes, Erlinda, Leticia, Norma, Gloria, Imelda, Josefina, Estrella, Luzviminda, Rosalinda, Perla, Nenita, Carmelita, Aurora', 'Jennifer, Maricel, Michelle, Rowena, Rosemarie, Cherry, Marites, Jocelyn, Analyn, Sheila, Liza, Marilou, Catherine, Grace, Maribel, Lorna, Jenny, Arlene, Gina, Rhea', 'Angel, Princess, Nicole, Althea, Angelica, Samantha, Jasmine, Kimberly, Andrea, Mary Grace, Janelle, Bea, Francine, Precious, Trisha, Chloe, Sofia, Kathryn, Hannah, Alyssa'),
    sobrenomes: n('Santos, Reyes, Cruz, Bautista, Ocampo, Garcia, Mendoza, Torres, Tomas, Andrada, Castillo, Flores, Villanueva, Ramos, Castro, Rivera, Aquino, Navarro, Salazar, Mercado, dela Cruz, Gonzales, Lopez, Fernandez, Perez, Pascual, Santiago, Domingo, Soriano, Manalo, Dimaculangan, Macaraeg, Panganiban, Magsaysay, Lacson, Tan, Lim, Sy, Abad, Valdez')
  }] },
  fontes: [
    'PwC Worldwide Tax Summaries — Philippines, Individual (2026): isenção de 250.000 pesos por ano', 'Imprensa (mínimo de 658 a 695 pesos por dia na região da capital em 2026)',
    'Wikipédia — 2025–26 Philippines Football League (clubes e cidades)', 'Constitution of 1987, arts. VI, VII e X (não relida)', 'Family Code e Civil Code, sucessões (não relidos)'
  ]
};

export const PAQUISTAO: PerfilDePais = {
  id: 'PK',
  gentilico: ['paquistanês', 'paquistanesa'],
  idiomas: ['urdu', 'punjabi', 'sindi', 'pastó', 'inglês'],
  divisao: { tipo: ['província', 'províncias'], lista: [
    d('PB', 'Punjab', 1, 1.02), d('SD', 'Sind', 1.04, 1.06), d('KP', 'Khyber Pakhtunkhwa', 0.9, 0.88), d('BA', 'Baluchistão', 0.88, 0.82), d('IS', 'Território de Islamabad', 1.25, 1.3)
  ] },
  cidades: [
    ['Islamabad', 'IS', 'metropole', 'capital|sede'], ['Rawalpindi', 'PB', 'metropolitana', 'metro:Islamabad'], ['Karachi', 'SD', 'metropole', 'sede|litoral'], ['Hyderabad do Sind', 'SD', 'polo'], ['Sukkur', 'SD', 'polo'], ['Lahore', 'PB', 'metropole', 'sede'],
    ['Faisalabad', 'PB', 'metropole'], ['Multan', 'PB', 'metropole'], ['Sialkot', 'PB', 'polo'], ['Bahawalpur', 'PB', 'polo'], ['Peshawar', 'KP', 'metropole', 'sede'], ['Abbottabad', 'KP', 'polo'], ['Quetta', 'BA', 'capital', 'sede'],
    ['Chaman', 'BA', 'pequena'], ['Nushki', 'BA', 'pequena'], ['Gwadar', 'BA', 'pequena', 'litoral']
  ],
  economia: { classes: { vulneravel: 38, trabalhadora: 34, media_baixa: 15, media: 10, alta: 3 }, moradia: 1.05, tributoImportados: 1.7, salarioMinimo: 37000, informalidade: 0.83, inflacao: 0.08, volatilidade: 1.6 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.01, 0.01], teto: 37000 }, impostoRenda: { isencao: 50000, aliquota: 0.07 },
    rescisao: { nome: 'gratuity', mesesPorAno: 1 },
    previdencia: { idade: [60, 55], anos: [15, 15], reposicao: 0.25, nome: 'o EOBI' }, concurso: true, contratoFormal: 'emprego registrado no EOBI'
  },
  educacao: {
    etapas: { fundamental: 'escola primária e secundária', medio: 'intermediate (FA/FSc)', serieMedio: 'ano', publica: { creche: 'a turma katchi da escola pública', fundamental: 'a escola do governo', medio: 'o government college' } },
    ingresso: 'candidatura', exame: { nome: 'teste de admissão', artigo: 'o' }, publicaCobra: 0.3, bolsa: { nome: 'bolsa Ehsaas', teto: 1.2 }, cotas: true, privadaComum: false
  },
  politica: {
    sistema: 'república parlamentarista federal; quem governa é o primeiro-ministro',
    cargos: {
      vereador: { titulo: ['conselheiro local', 'conselheira local'], anos: 4, idade: 21, casa: 'o Conselho Local' },
      deputado_estadual: { titulo: ['membro da Assembleia Provincial', 'membro da Assembleia Provincial'], anos: 5, idade: 25, casa: 'a Assembleia Provincial' },
      deputado_federal: { titulo: ['membro da Assembleia Nacional', 'membro da Assembleia Nacional'], anos: 5, idade: 25, casa: 'a Assembleia Nacional' }
    },
    eleicoes: { local: [2027, 4], geral: [2029, 5] }, mes: 1, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército do Paquistão', marinha: 'a Marinha do Paquistão', aeronautica: 'a Força Aérea do Paquistão' }, policia: 'a Polícia da província' },
  esporte: {
    popularidade: { lutas: 1.2, futebol: 0.8, volei: 1.1, atletismo: 0.9, tenis: 0.7, basquete: 0.5, natacao: 0.5 },
    divisoes: ['ligas de distrito', 'campeonatos provinciais', 'Federation League', 'Pakistan Premier League'],
    clubes: [
      ...k('grande', 'KRL@Rawalpindi, WAPDA@Lahore, Pakistan Army@Rawalpindi, K-Electric@Karachi'),
      ...k('tradicional', 'Pakistan Air Force@Islamabad, Sui Southern Gas@Karachi, Muslim FC@Chaman, Afghan Chaman@Chaman, Baloch Nushki@Nushki, Pakistan Navy@Karachi'),
      ...k('regional', 'Civil Aviation@Karachi, Sui Northern Gas@Lahore, Karachi Port Trust@Karachi, National Bank@Karachi, Pakistan Airlines@Karachi')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'os hospitais do governo', custoPlano: 0.5 },
  migracao: { blocos: [], abertura: 'restrita' },
  sucessao: {
    pais: 'PK', nome: 'Paquistão', legitima: 2 / 3, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 4, 1 / 4],
    representacao: true, colaterais: true, meacao: false, custoTransmissao: 0.02, rotuloCusto: 'custas do certificado de sucessão (não há imposto sobre herança)', vacancia: 'o Estado'
  },
  regras: {
    semMorarJunto: 'Aqui, casal só mora junto depois de casar: a lei trata o resto como crime.',
    semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero, e a relação é crime.', trabalho: { minima: 14 }, escolaObrigatoriaAte: 16, alcool: 'proibido'
  },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'pk', peso: 0.8, sobrenome: 'um',
      masc: g('Muhammad, Abdul Rashid, Ghulam, Bashir, Nazir, Iqbal, Rafiq, Aslam, Akram, Riaz, Mushtaq, Zafar, Saeed, Khalid, Javed, Tariq, Anwar, Nawaz, Sharif, Manzoor', 'Imran, Shahid, Asif, Kamran, Usman, Faisal, Adnan, Naveed, Waseem, Rizwan, Amir, Bilal, Kashif, Nadeem, Sajid, Fahad, Waqas, Zeeshan, Shoaib, Yasir', 'Ahmed, Ali, Hamza, Abdullah, Hassan, Ibrahim, Rayyan, Zain, Haider, Ayan, Saad, Talha, Huzaifa, Shaheen, Babar, Arham, Daniyal, Mustafa, Umar, Moiz'),
      fem: g('Nasreen, Shamim, Bushra, Parveen, Rukhsana, Naseem, Zubaida, Razia, Khalida, Shahida, Kausar, Fehmida, Rashida, Surraya, Tahira, Zahida, Iqbal Bano, Mumtaz, Safia, Yasmeen', 'Ayesha, Sadia, Saima, Nadia, Farah, Samina, Uzma, Asma, Hina, Sana, Rabia, Shazia, Amna, Sumera, Tahira, Mehwish, Maria, Fouzia, Nida, Kiran', 'Fatima, Zainab, Hania, Maryam, Eman, Mahnoor, Aiza, Hoorain, Zara, Laiba, Areeba, Minahil, Anaya, Iqra, Aleena, Khadija, Mahira, Hafsa, Inaya, Noor'),
      sobrenomes: n('Khan, Ahmed, Ali, Hussain, Malik, Butt, Chaudhry, Sheikh, Qureshi, Bhatti, Siddiqui, Raza, Shah, Mirza, Akhtar, Iqbal, Awan, Janjua, Rana, Ansari, Hashmi, Rajput, Mughal, Gill, Soomro, Memon, Bhutto, Abbasi, Dar, Cheema') },
    { id: 'pastum', peso: 0.2, divisoes: ['KP', 'BA', 'IS'], sobrenome: 'um',
      masc: g('Gul Khan, Sher Zaman, Wali, Akbar, Rahmat, Jahangir, Noor, Umar, Khan Zada, Bakht', 'Shahid, Younis, Junaid, Asfandyar, Imran, Zarak, Naseer, Fawad, Haroon, Yousaf', 'Shaheen, Mohammad, Hamza, Zmarak, Salman, Naseem, Wasim, Ihsan, Abbas, Musa'),
      fem: g('Gul Bibi, Zarmina, Bakhtawar, Shah Bibi, Naz, Zaitoon, Palwasha, Hameeda, Sabira, Nazia', 'Spozhmai, Gulalai, Palwasha, Shabana, Zarghuna, Saba, Nazish, Fauzia, Rubina, Malala', 'Malala, Khkula, Spogmay, Hira, Zala, Aqsa, Sania, Wajiha, Maryam, Arooj'),
      sobrenomes: n('Khan, Afridi, Yousafzai, Khattak, Wazir, Mehsud, Durrani, Achakzai, Kakar, Orakzai, Bangash, Shinwari, Mohmand, Marwat, Tareen, Bugti, Baloch, Mengal') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Pakistan, Individual (2026): isenção de 600.000 rupias por ano', 'Wikipédia — 2018–19 Pakistan Premier League (a última temporada completa; clubes)',
    'Constitution of 1973 (não relida)', 'Prohibition Order de 1979 e Hudood Ordinances (não relidas)', 'Muslim Family Laws Ordinance de 1961 (não relida)'
  ]
};

export const PAISES_ASIA69: PerfilDePais[] = [SINGAPURA, INDONESIA, TAILANDIA, FILIPINAS, PAQUISTAO];
