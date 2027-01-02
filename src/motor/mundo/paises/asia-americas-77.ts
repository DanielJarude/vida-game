/**
 * VIDA 77 · ÁSIA E AMÉRICA CENTRAL, TERCEIRA LEVA — Vietnã, Malásia e Panamá.
 * Convenções de `asia.ts` e `america-central-caribe.ts`; fontes e o que NÃO foi conferido em `docs/notas/FONTES-PAISES-77.md`.
 */
import type { PerfilDePais } from '../tipos';
import { d, g, k, n } from './comum-69';

export const VIETNA: PerfilDePais = {
  id: 'VN',
  gentilico: ['vietnamita', 'vietnamita'],
  idiomas: ['vietnamita', 'inglês'],
  // As divisões de depois da fusão de províncias de julho de 2025.
  divisao: { tipo: ['província', 'províncias'], lista: [
    d('HN', 'Hanói', 1.2, 1.2), d('SG', 'Cidade de Ho Chi Minh', 1.25, 1.25), d('HP', 'Hai Phong', 1.02, 1.06), d('DN', 'Da Nang', 1.05, 1.02), d('CT', 'Can Tho', 0.95, 0.94), d('HU', 'Hue', 0.93, 0.9), d('NB', 'Ninh Binh', 0.9, 0.92),
    d('TH', 'Thanh Hoa', 0.86, 0.86), d('NA', 'Nghe An', 0.86, 0.84), d('HT', 'Ha Tinh', 0.85, 0.83), d('GL', 'Gia Lai', 0.87, 0.84), d('KH', 'Khanh Hoa', 1, 0.94), d('HY', 'Hung Yen', 0.92, 0.96), d('QN', 'Quang Ninh', 1, 1.05)
  ] },
  cidades: [
    ['Hanói', 'HN', 'metropole', 'capital|sede'], ['Cidade de Ho Chi Minh', 'SG', 'metropole', 'sede'], ['Thu Dau Mot', 'SG', 'metropolitana', 'metro:Cidade de Ho Chi Minh'], ['Vung Tau', 'SG', 'polo', 'litoral'], ['Hai Phong', 'HP', 'metropole', 'sede|litoral'], ['Da Nang', 'DN', 'metropole', 'sede|litoral'],
    ['Hoi An', 'DN', 'pequena', 'litoral'], ['Can Tho', 'CT', 'capital', 'sede'], ['Hue', 'HU', 'capital', 'sede|litoral'], ['Ninh Binh', 'NB', 'polo', 'sede'], ['Nam Dinh', 'NB', 'polo'], ['Thanh Hoa', 'TH', 'polo', 'sede|litoral'], ['Vinh', 'NA', 'polo', 'sede|litoral'],
    ['Ha Tinh', 'HT', 'pequena', 'sede|litoral'], ['Pleiku', 'GL', 'polo'], ['Quy Nhon', 'GL', 'polo', 'sede|litoral'], ['Nha Trang', 'KH', 'polo', 'sede|litoral'], ['Hung Yen', 'HY', 'pequena', 'sede'], ['Ha Long', 'QN', 'polo', 'sede|litoral']
  ],
  economia: { classes: { vulneravel: 18, trabalhadora: 40, media_baixa: 24, media: 15, alta: 3 }, moradia: 1.5, tributoImportados: 1.8, importaUsados: true, salarioMinimo: 4410000, informalidade: 0.6, inflacao: 0.035, volatilidade: 0.9 },
  trabalho: {
    mesesPagos: 13, // o mês do Tet, costume e não lei
    contribuicao: { aliquota: [0.1, 0.1], teto: 46800000 }, impostoRenda: { isencao: 15500000, aliquota: 0.1 },
    rescisao: { nome: 'indenização por demissão', mesesPorAno: 0.5 },
    seguroDesemprego: { meses: 6, reposicao: 0.6 },
    previdencia: { idade: [62, 60], anos: [15, 15], reposicao: 0.55, nome: 'o seguro social' }, concurso: true, contratoFormal: 'contrato com seguro social'
  },
  educacao: {
    etapas: { fundamental: 'escola primária e secundária básica', medio: 'escola secundária superior', serieMedio: 'ano', publica: { creche: 'o jardim de infância público', fundamental: 'a escola pública do bairro', medio: 'a escola secundária superior pública' } },
    ingresso: 'exame_nacional', exame: { nome: 'exame nacional de conclusão do secundário', artigo: 'o' }, publicaCobra: 0.35, credito: { nome: 'crédito do Banco de Políticas Sociais', teto: 1 }, cotas: false, privadaComum: false
  },
  politica: {
    // As listas passam pela Frente da Pátria; o primeiro-ministro e o presidente saem da Assembleia Nacional.
    sistema: 'república socialista de partido único; os eleitores votam para os conselhos populares e para a Assembleia Nacional',
    cargos: {
      vereador: { titulo: ['membro do Conselho Popular', 'membro do Conselho Popular'], anos: 5, idade: 21, casa: 'o Conselho Popular' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 21, casa: 'a Assembleia Nacional' }
    },
    eleicoes: { local: [2026, 5], geral: [2026, 5] }, mes: 2, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'seletivo', duracao: [{ meses: 24 }], idade: 18, forcas: { exercito: 'o Exército Popular do Vietnã', marinha: 'a Marinha Popular do Vietnã', aeronautica: 'a Força Aérea Popular do Vietnã' }, policia: 'a Segurança Pública Popular' },
  esporte: {
    popularidade: { futebol: 1.5, volei: 1.1, lutas: 1.1, atletismo: 0.8, natacao: 0.8, basquete: 0.7, tenis: 0.7 },
    divisoes: ['Terceira Divisão', 'Segunda Divisão', 'V.League 2', 'V.League 1'], acesso: { troca: [2, 2, 2] },
    clubes: [
      ...k('grande', 'Hanoi FC@Hanói, Cong An Ha Noi@Hanói, The Cong-Viettel@Hanói, Thep Xanh Nam Dinh@Nam Dinh'),
      ...k('tradicional', 'Hoang Anh Gia Lai@Pleiku, Song Lam Nghe An@Vinh, Hai Phong FC@Hai Phong, Becamex@Thu Dau Mot, Dong A Thanh Hoa@Thanh Hoa, SHB Da Nang@Da Nang, Cong An Ho Chi Minh@Cidade de Ho Chi Minh'),
      ...k('regional', 'Ninh Binh FC@Ninh Binh, Hong Linh Ha Tinh@Ha Tinh, PVF-CAND@Hung Yen, Quy Nhon Binh Dinh@Quy Nhon, Khanh Hoa FC@Nha Trang, Hue FC@Hue, Ba Ria-Vung Tau@Vung Tau')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o hospital público', custoPlano: 0.5 },
  migracao: { blocos: [], abertura: 'restrita' },
  sucessao: {
    // Código Civil de 2015, art. 644: pais, cônjuge e filhos menores guardam dois terços da parte legal.
    pais: 'VN', nome: 'Vietnã', legitima: 2 / 3, necessarios: ['descendentes', 'ascendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 3, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.01, rotuloCusto: 'notário (imóvel entre pais, filhos e cônjuge não paga imposto)', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A lei vietnamita não reconhece o casamento entre pessoas do mesmo gênero. A cerimônia não é proibida, mas não vale no papel.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, direcao: { plena: 18, autoescolaObrigatoria: true } },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'vn', peso: 1, sobrenome: 'um',
      masc: g('Van Hung, Van Thanh, Van Binh, Van Loc, Van Tam, Duc Tho, Quang Vinh, Van Khoa, Van Phuc, Van Hai, Dinh Chien, Van Son, Xuan Truong, Van Minh, Trong Nghia, Van Dung, Van Bay, Huu Loi, Van Long, Cong Danh',
        'Tuan Anh, Minh Tuan, Quoc Bao, Hoang Nam, Duc Anh, Thanh Tung, Manh Cuong, Anh Dung, Viet Hung, Quang Huy, Trung Kien, Hoang Long, Van Quyet, Ngoc Son, Thanh Binh, Xuan Bac, The Anh, Huy Hoang, Quang Hai, Tien Dung',
        'Gia Bao, Minh Khoi, Gia Huy, Nhat Minh, Dang Khoa, Bao Long, Minh Quan, Duc Minh, Hai Dang, Tuan Kiet, Phuc An, Khoi Nguyen, Thien An, Anh Khoa, Minh Duc, Hoang Phuc, Quang Minh, Bao Nam, Tien Dat, Huu Phuoc'),
      fem: g('Thi Lan, Thi Hoa, Thi Mai, Thi Huong, Thi Hong, Thi Thu, Thi Nga, Thi Binh, Thi Cuc, Thi Sau, Thi Dao, Thi Ngoc, Thi Xuan, Thi Ha, Thi Tuyet, Thi Loan, Thi Hanh, Thi Kim, Thi Bich, Thi Yen',
        'Thu Ha, Thanh Huyen, Ngoc Anh, Thuy Linh, Phuong Thao, Minh Hang, Hong Nhung, Thu Trang, Bich Ngoc, Mai Huong, Kim Oanh, Thanh Thuy, Hoai Thu, Le Quyen, Thu Phuong, Ngoc Lan, My Linh, Hong Hanh, Lan Anh, Quynh Nhu',
        'Bao Ngoc, Khanh Linh, Gia Han, Ngoc Diep, An Nhien, Bao Anh, Ha My, Phuong Anh, Tue Nhi, Minh Chau, Quynh Anh, Thao Vy, Thuy Duong, Khanh An, Dieu Linh, Bao Han, Kim Ngan, Tra My, Minh Anh, Nha Uyen'),
      sobrenomes: n('Nguyen, Tran, Le, Pham, Hoang, Huynh, Phan, Vu, Vo, Dang, Bui, Do, Ho, Ngo, Duong, Ly, Dinh, Doan, Trinh, Truong, Mai, Lam, Luong, Cao, Chau, Ta, Ha, Quach, Kieu, Thai') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Vietnam, Individual (23/9/2026): 5% a 35%; seguros do empregado de cerca de 10% até 20 vezes a referência', 'Governo do Vietnã, por compilação: mínimo regional de 2024 (3.450.000 a 4.960.000 dongs; o jogo usa o da região II)',
    'Wikipédia — 2025–26 V.League 1 (clubes e cidades); Conscription e Military service (dois anos, seletivo)', 'Código Civil de 2015, art. 644 (não relido)'
  ]
};

export const MALASIA: PerfilDePais = {
  id: 'MY',
  gentilico: ['malaio', 'malaia'],
  idiomas: ['malaio', 'inglês', 'mandarim', 'tâmil'],
  divisao: { tipo: ['estado', 'estados'], lista: [
    d('KL', 'Kuala Lumpur', 1.3, 1.35), d('SL', 'Selangor', 1.12, 1.12), d('PG', 'Penang', 1.08, 1.05), d('JH', 'Johor', 1.05, 1.02), d('MK', 'Malaca', 0.95, 0.94), d('NS', 'Negeri Sembilan', 0.93, 0.92), d('PK', 'Perak', 0.88, 0.88), d('PH', 'Pahang', 0.9, 0.9),
    d('KD', 'Kedah', 0.86, 0.85), d('PL', 'Perlis', 0.84, 0.82), d('KN', 'Kelantan', 0.84, 0.76), d('TR', 'Terengganu', 0.88, 0.86), d('SB', 'Sabah', 0.96, 0.84), d('SW', 'Sarawak', 0.96, 0.92)
  ] },
  cidades: [
    ['Kuala Lumpur', 'KL', 'metropole', 'capital|sede'], ['Petaling Jaya', 'SL', 'metropolitana', 'metro:Kuala Lumpur'], ['Shah Alam', 'SL', 'metropolitana', 'metro:Kuala Lumpur|sede'], ['Klang', 'SL', 'metropolitana', 'metro:Kuala Lumpur|litoral'], ['Selayang', 'SL', 'metropolitana', 'metro:Kuala Lumpur'],
    ['George Town', 'PG', 'capital', 'sede|litoral'], ['Johor Bahru', 'JH', 'metropole', 'sede|litoral'], ['Iskandar Puteri', 'JH', 'metropolitana', 'metro:Johor Bahru|litoral'], ['Malaca', 'MK', 'polo', 'sede|litoral'], ['Seremban', 'NS', 'polo', 'sede'], ['Ipoh', 'PK', 'capital', 'sede'],
    ['Kuantan', 'PH', 'polo', 'sede|litoral'], ['Alor Setar', 'KD', 'polo', 'sede'], ['Kangar', 'PL', 'pequena', 'sede'], ['Kota Bharu', 'KN', 'polo', 'sede'], ['Kuala Terengganu', 'TR', 'polo', 'sede|litoral'], ['Kota Kinabalu', 'SB', 'capital', 'sede|litoral'], ['Kuching', 'SW', 'capital', 'sede'], ['Miri', 'SW', 'polo', 'litoral']
  ],
  economia: { classes: { vulneravel: 12, trabalhadora: 35, media_baixa: 27, media: 20, alta: 6 }, moradia: 1.2, tributoImportados: 1.9, importaUsados: true, salarioMinimo: 1500, informalidade: 0.24, inflacao: 0.02, volatilidade: 0.7 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.115, 0.115] }, impostoRenda: { isencao: 3100, aliquota: 0.08 },
    rescisao: { nome: 'termination benefits', mesesPorAno: 0.5 },
    seguroDesemprego: { meses: 6, reposicao: 0.45 },
    previdencia: { idade: [60, 60], anos: [0, 0], reposicao: 0.4, nome: 'o EPF' }, concurso: false, contratoFormal: 'emprego com EPF e SOCSO'
  },
  educacao: {
    etapas: { fundamental: 'escola primária e secundária', medio: 'Form 4 e 5', serieMedio: 'ano', publica: { creche: 'a pré-escola do KEMAS', fundamental: 'a sekolah kebangsaan do bairro', medio: 'a escola secundária nacional' } },
    ingresso: 'exame_nacional', exame: { nome: 'STPM', artigo: 'o' }, publicaCobra: 0.25, credito: { nome: 'empréstimo do PTPTN' }, cotas: true, privadaComum: true
  },
  politica: {
    sistema: 'monarquia parlamentarista federal, com rei eleito entre os sultões; quem governa é o primeiro-ministro',
    cargos: {
      deputado_estadual: { titulo: ['membro da Assembleia Estadual', 'membro da Assembleia Estadual'], anos: 5, idade: 18, casa: 'a Assembleia Estadual' },
      deputado_federal: { titulo: ['membro do Parlamento', 'membro do Parlamento'], anos: 5, idade: 18, casa: 'o Dewan Rakyat' }
    },
    eleicoes: { local: [2027, 5], geral: [2027, 5] }, mes: 10, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército da Malásia', marinha: 'a Marinha Real da Malásia', aeronautica: 'a Força Aérea Real da Malásia' }, policia: 'a Polícia Real da Malásia' },
  esporte: {
    popularidade: { futebol: 1.3, natacao: 0.9, lutas: 1.0, atletismo: 0.8, basquete: 0.8, volei: 0.8, tenis: 0.6 },
    divisoes: ['ligas de estado', 'A2 Amateur League', 'A1 Semi-Pro League', 'Super League'], acesso: { troca: [2, 2, 1] },
    clubes: [
      ...k('grande', "Johor Darul Ta'zim@Iskandar Puteri, Selangor@Petaling Jaya, Kedah@Alor Setar, Terengganu@Kuala Terengganu"),
      ...k('tradicional', 'Perak@Ipoh, Kelantan@Kota Bharu, Pahang@Kuantan, Penang@George Town, Sabah@Kota Kinabalu, Negeri Sembilan@Seremban, Kuala Lumpur City@Kuala Lumpur, Sarawak United@Kuching'),
      ...k('regional', 'Kuching City@Kuching, Melaka@Malaca, PDRM@Selayang, Immigration@Kangar, Johor Bahru FC@Johor Bahru, Klang City@Klang')
    ]
  },
  saude: { sistema: 'universal', redePublica: 'a klinik kesihatan', custoPlano: 0.6 },
  migracao: { blocos: [], abertura: 'seletiva' },
  sucessao: {
    // Quem não é muçulmano faz testamento livre; para os muçulmanos vale a partilha islâmica. O jogo usa a regra livre para todos.
    pais: 'MY', nome: 'Malásia', legitima: 0, necessarios: [], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: false, custoTransmissao: 0.02, rotuloCusto: 'custas do probate (não há imposto sobre herança)', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A lei do país não reconhece o casamento entre pessoas do mesmo gênero, e a relação é crime.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 12, vidaNoturna: 21, direcao: { aprendiz: { idade: 17, nome: 'licença L' }, provisoria: { idade: 17, nome: 'licença provisória (P)' }, plena: 19, autoescolaObrigatoria: true } },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'my_malaio', peso: 0.66, sobrenome: 'um',
      masc: g('Abdullah, Ahmad, Mohamed, Ismail, Hassan, Ibrahim, Osman, Yusof, Othman, Zainal, Razak, Kassim, Salleh, Hamzah, Jamaluddin, Mahmud, Idris, Bakar, Rahman, Talib',
        'Azman, Zulkifli, Faizal, Hafiz, Azlan, Rosli, Khairul, Shahrul, Nizam, Fauzi, Azhar, Hisham, Ridzuan, Anuar, Fadzil, Zamri, Izwan, Syafiq, Hairul, Kamarul',
        'Aiman, Danish, Haziq, Amirul, Irfan, Harith, Adam, Luqman, Arif, Syahmi, Izzat, Hakim, Aqil, Rayyan, Afiq, Umar, Ammar, Naufal, Faris, Zikri'),
      fem: g('Siti, Fatimah, Zainab, Aminah, Halimah, Rokiah, Maimunah, Asmah, Khadijah, Rahmah, Kalsom, Zaiton, Hasnah, Salmah, Ramlah, Faridah, Sharifah, Noraini, Jamilah, Mariam',
        'Nurul, Norhayati, Azizah, Rosnah, Suhaila, Aida, Hafizah, Zuraidah, Nor Azlina, Haslinda, Farah, Syazwani, Liyana, Rohana, Ain, Suraya, Fadilah, Marlina, Izzati, Norliza',
        'Nur Aisyah, Batrisyia, Balqis, Sofea, Alya, Damia, Qistina, Hani, Iman, Insyirah, Zara, Husna, Adriana, Dania, Humaira, Maisarah, Umairah, Aleesya, Nadhirah, Safiya'),
      sobrenomes: n('Abdullah, Ahmad, Ismail, Hassan, Ibrahim, Osman, Yusof, Othman, Rahman, Hamid, Aziz, Salleh, Kassim, Razak, Hashim, Mahmood, Zakaria, Mohamad, Karim, Ali, Sulaiman, Idris, Bakar, Latif, Jaafar, Daud, Mansor, Nordin, Yaacob, Hussin') },
    { id: 'my_chines', peso: 0.24, divisoes: ['KL', 'SL', 'PG', 'JH', 'PK', 'SW'], sobrenome: 'um',
      masc: g('Ah Kow, Kok Wah, Chee Keong, Boon Seng, Kim Huat, Swee Hock, Peng Soon, Thiam Hock, Yew Meng, Kah Seng', 'Wei Ming, Chee Hoe, Kok Leong, Jason, Alvin, Weng Kit, Kevin, Chong Wei, Yong Sheng, Raymond', 'Zi Jian, Jun Wei, Wei Jie, Ethan, Kai Xuan, Jayden, Yi Hao, Ryan, Zhi Hong, Lucas'),
      fem: g('Siew Lan, Mei Ling, Ah Mooi, Swee Lian, Geok Choo, Kim Lian, Bee Hoon, Yoke Lan, Siew Eng, Poh Choo', 'Li Ying, Pei Shan, Hui Min, Michelle, Su Ann, Yee Ling, Mei Yee, Karen, Siew Ching, Joanne', 'Xin Yi, Jia Hui, Yu Xuan, Zi Qi, Chloe, Hui Xin, Pei Wen, Wan Ting, Emily, Jing Yi'),
      sobrenomes: n('Tan, Lim, Lee, Wong, Ng, Ong, Chan, Goh, Chong, Cheah, Teoh, Yap, Low, Khoo, Lau, Ooi, Chin, Yeoh, Liew, Loh') },
    { id: 'my_indiano', peso: 0.1, divisoes: ['KL', 'SL', 'PG', 'PK', 'NS'], sobrenome: 'um',
      masc: g('Subramaniam, Muthu, Krishnan, Rajan, Balakrishnan, Maniam, Raman, Arumugam, Samy, Gopal', 'Suresh, Ganesh, Ravi, Kumar, Mahendran, Saravanan, Vijay, Prakash, Dinesh, Murali', 'Arvin, Dhanush, Kavin, Haresh, Darshan, Yuvan, Pravin, Logan, Sharvin, Thinesh'),
      fem: g('Lakshmi, Saraswathy, Letchumi, Devi, Kamala, Meenachi, Parvathy, Rani, Sarojini, Vasantha', 'Shanti, Kavitha, Malathi, Uma, Sumathi, Priya, Thilaga, Anitha, Renuka, Vani', 'Kavya, Divya, Thivya, Nisha, Yashini, Sharmila, Dharshini, Shalini, Pavithra, Kirthana'),
      sobrenomes: n('Subramaniam, Krishnan, Rajan, Muniandy, Perumal, Pillai, Nair, Ramasamy, Govindasamy, Maniam, Arumugam, Singh, Suppiah, Velu, Murugan') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Malaysia, Individual (24/12/2026): 0% a 30%; EPF de 11% do empregado', 'Mínimo de 1.500 ringgits em 2024 (compilação)',
    'Wikipédia — 2025–26 Malaysia Super League (clubes e cidades); Conscription (sem serviço obrigatório)', 'Distribution Act 1958 e Inheritance (Family Provision) Act 1971 (não relidas)'
  ]
};

export const PANAMA: PerfilDePais = {
  id: 'PA',
  gentilico: ['panamenho', 'panamenha'],
  idiomas: ['espanhol', 'inglês'],
  divisao: { tipo: ['província', 'províncias'], lista: [
    d('PM', 'Panamá', 1.15, 1.15), d('PO', 'Panamá Oeste', 1, 0.98), d('CO', 'Colón', 0.95, 0.98), d('CH', 'Chiriquí', 0.9, 0.9), d('VE', 'Veraguas', 0.85, 0.82), d('CC', 'Coclé', 0.9, 0.87), d('HE', 'Herrera', 0.9, 0.87), d('LS', 'Los Santos', 0.9, 0.86), d('BT', 'Bocas del Toro', 0.92, 0.84)
  ] },
  cidades: [
    ['Cidade do Panamá', 'PM', 'metropole', 'capital|sede|litoral'], ['San Miguelito', 'PM', 'metropolitana', 'metro:Cidade do Panamá'], ['Tocumen', 'PM', 'metropolitana', 'metro:Cidade do Panamá'], ['La Chorrera', 'PO', 'polo', 'sede'], ['Arraiján', 'PO', 'metropolitana', 'metro:Cidade do Panamá'],
    ['Colón', 'CO', 'polo', 'sede|litoral'], ['David', 'CH', 'capital', 'sede'], ['Boquete', 'CH', 'pequena'], ['Santiago', 'VE', 'polo', 'sede'], ['Atalaya', 'VE', 'pequena'], ['Penonomé', 'CC', 'pequena', 'sede'], ['Aguadulce', 'CC', 'pequena'],
    ['Chitré', 'HE', 'polo', 'sede'], ['Las Tablas', 'LS', 'pequena', 'sede'], ['Bocas del Toro', 'BT', 'pequena', 'sede|litoral'], ['Changuinola', 'BT', 'pequena']
  ],
  economia: { classes: { vulneravel: 18, trabalhadora: 35, media_baixa: 23, media: 18, alta: 6 }, moradia: 1.15, importaUsados: true, salarioMinimo: 600, informalidade: 0.45, inflacao: 0.01, volatilidade: 0.6 },
  trabalho: {
    mesesPagos: 13, // o décimo terceiro, em três partes
    contribuicao: { aliquota: [0.11, 0.11] }, impostoRenda: { isencao: 917, aliquota: 0.15 },
    rescisao: { nome: 'indenização e prima de antigüedad', mesesPorAno: 1 },
    previdencia: { idade: [62, 57], anos: [20, 20], reposicao: 0.55, nome: 'a CSS' }, concurso: true, contratoFormal: 'contrato com registro na CSS'
  },
  educacao: {
    etapas: { fundamental: 'educação básica geral', medio: 'bachillerato', serieMedio: 'ano', publica: { creche: 'o pré-escolar público', fundamental: 'a escola pública do bairro', medio: 'o colégio público' } },
    ingresso: 'candidatura', exame: { nome: 'exame de admissão', artigo: 'o' }, publicaCobra: 0.05, bolsa: { nome: 'bolsa do IFARHU', teto: 2 }, credito: { nome: 'crédito do IFARHU' }, cotas: false, privadaComum: true,
    notas: { max: 5, aprovacao: 3, casas: 1 }
  },
  politica: {
    sistema: 'república presidencialista unitária, com Assembleia Nacional de uma só câmara',
    cargos: {
      vereador: { titulo: ['representante de corregimiento', 'representante de corregimiento'], anos: 5, idade: 18, casa: 'o Conselho Municipal' },
      prefeito: { titulo: ['alcalde', 'alcaldesa'], anos: 5, idade: 18, casa: 'a Alcaldía' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 21, casa: 'a Assembleia Nacional' }
    },
    eleicoes: { local: [2029, 5], geral: [2029, 5] }, mes: 4, obrigatorio: false, partidosReais: false
  },
  // Sem exército desde 1990: a farda é a das forças de segurança.
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Serviço Nacional de Fronteiras', marinha: 'o Serviço Nacional Aeronaval', aeronautica: 'o grupo aéreo do Serviço Nacional Aeronaval' }, policia: 'a Polícia Nacional' },
  esporte: {
    popularidade: { futebol: 1.3, lutas: 1.3, basquete: 1.0, natacao: 0.8, atletismo: 0.8, volei: 0.7, tenis: 0.5 },
    // A Liga Prom é de filiais: não há acesso nem queda.
    divisoes: ['ligas de corregimiento', 'ligas provinciais', 'Liga Prom', 'Liga Panameña de Fútbol'], acesso: 'fechada',
    clubes: [
      ...k('grande', 'Tauro@Cidade do Panamá, Plaza Amador@Cidade do Panamá, Árabe Unido@Colón, San Francisco@La Chorrera'),
      ...k('tradicional', 'Alianza@Cidade do Panamá, Club Atlético Independiente@La Chorrera, Sporting San Miguelito@San Miguelito, Universitario@Penonomé'),
      ...k('regional', 'Veraguas United@Santiago, Herrera FC@Chitré, Deportivo del Este@Cidade do Panamá, UMECIT FC@Atalaya')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'a policlínica da CSS', custoPlano: 0.7 },
  migracao: { blocos: [], abertura: 'aberta' },
  cotidiano: { transferencia: 'um Yappy', festas: ['carnaval'] },
  sucessao: {
    pais: 'PA', nome: 'Panamá', legitima: 0, necessarios: [], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.03, rotuloCusto: 'custas do processo (não há imposto sobre herança)', vacancia: 'o Município'
  },
  regras: { semCasamentoIgualitario: 'O Código da Família do Panamá define o casamento como a união de um homem e uma mulher, e a Corte Suprema manteve a regra em 2023.', trabalho: { minima: 14 }, escolaObrigatoriaAte: 15, direcao: { provisoria: { idade: 16, nome: 'licença juvenil' }, plena: 18, autoescolaObrigatoria: true } },
  nomes: { cortes: [1975, 2000], grupos: [
    { id: 'pa', peso: 0.92, sobrenome: 'dois',
      masc: g('José, Luis, Carlos, Juan, Ricardo, Rubén, Roberto, Arturo, Ernesto, Guillermo, Omar, Víctor, Rogelio, Tomás, Eduardo, Julio, Ramón, Alfredo, Agustín, Manuel',
        'Jorge, Julio César, Felipe, Román, Blas, Alexis, Edwin, Rolando, Javier, Aníbal, Gabriel, Abdiel, Armando, Alberto, Jaime, Óscar, Édgar, Raúl, Iván, Milciades',
        'Adalberto, José Luis, Michael, Ángel, Kevin, Carlos Daniel, Cristian, Iván, Joel, Eric, Isaac, Jair, Sebastián, Mateo, Liam, Aarón, Abraham, Samuel, Diego, Josué'),
      fem: g('María, Carmen, Rosa, Gloria, Elena, Mireya, Aura, Berta, Dora, Olga, Mercedes, Ana, Nilda, Digna, Itzel, Marta, Yolanda, Cecilia, Xenia, Elvia',
        'Itzel, Yadira, Maritza, Lourdes, Damaris, Karina, Marisol, Yamileth, Erika, Jackeline, Patricia, Katia, Zuleika, Vielka, Mónica, Ivonne, Lineth, Rosmery, Yariela, Sandra',
        'Génesis, Ashley, Andrea, Sofía, Valentina, Kimberly, Isabella, Daniela, Milagros, Abigail, Camila, Nicole, Emily, Ariadna, Yaritza, Victoria, Luciana, Zoe, Katherine, Mía'),
      sobrenomes: n('González, Rodríguez, Sánchez, Castillo, Martínez, Pérez, Hernández, Gómez, López, García, Batista, Morales, Rivera, Ortega, Vega, Domínguez, Herrera, Torres, Ruiz, Cedeño, Moreno, Quintero, Díaz, Jiménez, Pinzón, Murillo, Samudio, Caballero, Camarena, Vergara, Barría, De León, Arosemena, Córdoba, Ábrego, Mendoza, Espinosa, Pitti, Guerra, Cigarruista') },
    { id: 'pa_indigena', peso: 0.08, divisoes: ['CH', 'BT', 'VE'], sobrenome: 'dois',
      masc: g('Federico, Benito, Camilo, Cecilio, Ventura, Eusebio, Toribio, Celestino', 'Ricardo, Rogelio, Alberto, Toribio, Silvio, Elías, Edwin, Bernardo', 'Eric, Leonel, Abdiel, Jafeth, Moisés, Rubén, Yoni, Adán'),
      fem: g('Silvia, Matilde, Eneida, Besikó, Feliciana, Tomasa, Ernestina, Dominga', 'Clementina, Gertrudis, Weni, Omayra, Celia, Yenny, Marcelina, Delia', 'Yaneth, Meri, Yesenia, Briseida, Yuliana, Mileika, Dayana, Ebelin'),
      sobrenomes: n('Carrera, Palacios, Montezuma, Bejarano, Jiménez, Miranda, Santos, Abrego, Rodríguez, Sire, Smith, Becker, Quintero, Guerra') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Panama, Individual (4/8/2026): 9,75% e 1,25% do empregado; isento até 11.000 dólares por ano', 'Compilação: mínimo de 326 a 971 dólares por mês, conforme a atividade (o jogo usa 600)',
    'Wikipédia — Liga LPF (clubes e cidades); Conscription (sem serviço obrigatório)', 'Código Civil, sucessões (não relido)'
  ]
};

export const PAISES_ASIA77: PerfilDePais[] = [VIETNA, MALASIA];
export const PAISES_CARIBE77: PerfilDePais[] = [PANAMA];
