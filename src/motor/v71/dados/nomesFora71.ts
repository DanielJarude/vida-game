/**
 * VIDA 71 · os nomes de empresa fora do Brasil (dados puros). O gerador (`sistemas/empresas13`) usava as raízes de cá em
 * todo lugar, e uma padaria em Lisboa podia se chamar Buriti. Aqui, por país, palavras comuns da língua de lá (árvores,
 * bichos, relevo, tempo), sem marca nem empresa real; onde não há lista, só as raízes neutras.
 */
const IBERICO = ['Olivo', 'Encina', 'Alameda', 'Sierra Clara', 'Río Alto', 'Golondrina', 'Mirador', 'Amanecer', 'Molino Viejo', 'La Fuente', 'Piedra Alta', 'Luz del Valle'];
const LATINO = ['Amanecer', 'Mirador', 'Golondrina', 'Piedra Alta', 'Luz del Valle', 'Río Claro', 'La Loma', 'Sol Naciente', 'Colibrí', 'Molino Viejo'];
const INGLES = ['Oakfield', 'Riverside', 'Northgate', 'Bluebird', 'Maple Hill', 'Stonebridge', 'Harbour', 'Greenway', 'Lantern', 'Silver Birch', 'Westfield Lane', 'Copperleaf'];
const FRANCES = ['Bellerive', 'Clairmont', 'Beauséjour', 'Hirondelle', 'Grand Chêne', 'Vieux Moulin', 'Belle Étoile', 'Rivage', 'Tilleul', 'Lanterne'];
const ARABE = ['Al Nour', 'Al Waha', 'Al Safa', 'Al Fajr', 'Al Yasmin', 'Al Nakhla', 'Al Bahr', 'Al Amal', 'Al Rimal', 'Al Hilal'];

export const RAIZES_FORA71: Readonly<Record<string, readonly string[]>> = {
  PT: ['Sobreiro', 'Azinheira', 'Oliveira Velha', 'Andorinha', 'Cegonha', 'Moinho Novo', 'Ribeira', 'Falésia', 'Alfazema', 'Medronho', 'Lezíria', 'Serra da Lua', 'Rosmaninho', 'Pinhal'],
  ES: [...IBERICO, 'Almendro', 'Cigüeña'],
  AR: [...LATINO, 'Ceibo', 'Ombú', 'Hornero', 'Calafate', 'Lapacho'],
  UY: [...LATINO, 'Ceibo', 'Ombú', 'Hornero', 'Cuchilla Verde'],
  PY: [...LATINO, 'Lapacho', 'Guayacán', 'Ñandutí', 'Mburucuyá'],
  CL: [...LATINO, 'Copihue', 'Araucaria', 'Alerce', 'Boldo', 'Canelo'],
  BO: [...LATINO, 'Kantuta', 'Altiplano', 'Illimani', 'Quinua Real'],
  PE: [...LATINO, 'Cantuta', 'Quenual', 'Vicuña', 'Algarrobo'],
  EC: [...LATINO, 'Guayacán', 'Páramo', 'Chuquiragua', 'Balsa'],
  CO: [...LATINO, 'Guayacán', 'Frailejón', 'Yarumo', 'Páramo'],
  CR: [...LATINO, 'Guanacaste', 'Guaria', 'Yigüirro', 'Volcán Verde'],
  DO: [...LATINO, 'Caoba', 'Flamboyán', 'Cayena', 'Ciguapa'],
  MX: [...LATINO, 'Ahuehuete', 'Jacaranda', 'Cempasúchil', 'Mezquite', 'Agave Azul'],
  US: [...INGLES, 'Redwood', 'Prairie', 'Cedar Creek', 'Sunflower'],
  CA: [...INGLES, 'Tamarack', 'Loon Lake', 'Évinette', 'Northern Pine'],
  GB: [...INGLES, 'Hawthorn', 'Kingfisher', 'Moorland', 'Bramble'],
  AU: [...INGLES.slice(0, 8), 'Wattle', 'Banksia', 'Jarrah', 'Kookaburra', 'Billabong Creek', 'Red Gum'],
  NZ: [...INGLES.slice(0, 7), 'Rimu', 'Kowhai', 'Kauri', 'Pohutukawa', 'Tui'],
  JM: [...INGLES.slice(0, 7), 'Blue Mahoe', 'Lignum', 'Doctor Bird', 'Poinciana', 'Pimento Walk'],
  FR: [...FRANCES, 'Coquelicot', 'Mésange', 'Garrigue'],
  BE: [...FRANCES.slice(0, 7), 'Ardoise', 'Zilvermeeuw', 'De Linde'],
  CH: ['Alpenrose', 'Bergblick', 'Arve', 'Steinadler', 'Lindenhof', 'Clairmont', 'Vieux Moulin', 'Enzian', 'Seeblick', 'Murmeli'],
  IT: ['Ginestra', 'Cipresso', 'Rondine', 'Belvedere', 'Colle Alto', 'Vecchio Mulino', 'Lanterna', 'Quercia', 'Melograno', 'Fontana Chiara', 'Stella Alpina', 'Sole d’Oro'],
  DE: ['Lindenhof', 'Eichenwald', 'Morgenrot', 'Steinbach', 'Bergblick', 'Falkenstein', 'Nordlicht', 'Kranich', 'Tannengrund', 'Silberbach', 'Alte Mühle', 'Kornblume'],
  NL: ['De Linde', 'Molenzicht', 'Ooievaar', 'Zilvermeeuw', 'Noorderlicht', 'Waterlelie', 'Duinzicht', 'Eikenhof', 'De Lantaarn', 'Zonneveld'],
  SE: ['Björken', 'Norrsken', 'Granskog', 'Svala', 'Ljungheden', 'Solvik', 'Stenbro', 'Lingon', 'Älvdal', 'Blåsippa'],
  NO: ['Bjørka', 'Nordlys', 'Fjellheim', 'Havørn', 'Solvik', 'Granli', 'Steinbru', 'Multe', 'Fjordgløtt', 'Røsslyng'],
  PL: ['Jarzębina', 'Dąbrowa', 'Bocian', 'Lipowa', 'Jantar', 'Zorza', 'Stary Młyn', 'Jaskółka', 'Srebrna Góra', 'Kalina'],
  GR: ['Elia', 'Thalassa', 'Anatoli', 'Meltemi', 'Glaros', 'Kyparissi', 'Asteri', 'Ammos', 'Galini', 'Rodia'],
  HR: ['Lavanda', 'Bura', 'Galeb', 'Lipa', 'Kamenica', 'Zora', 'Maslina', 'Stari Mlin', 'Val', 'Jasen'],
  RU: ['Beriozka', 'Zariá', 'Riabina', 'Zhuravl', 'Rodnik', 'Snejinka', 'Kedr', 'Lastochka', 'Siévernaia', 'Vassiliok'],
  UA: ['Kalyna', 'Zoria', 'Leleka', 'Dzherelo', 'Lypa', 'Barvinok', 'Smereka', 'Svitanok', 'Volochka', 'Iavir'],
  TR: ['Çınar', 'Lale', 'Deniz Feneri', 'Yıldız', 'Zeytin', 'Kartal Tepe', 'Şafak', 'Gelincik', 'Pınar Başı', 'Turna'],
  IL: ['Alon', 'Gefen', 'Zayit', 'Rimon', 'Kochav', 'Nahal', 'Shaked', 'Shachar', 'Gal Kachol', 'Rakefet'],
  EG: [...ARABE, 'Lótus Branco', 'Papiro'], MA: [...ARABE, 'Argan', 'Atlas Vert'], SA: ARABE, AE: [...ARABE, 'Al Ghaf'], QA: [...ARABE, 'Al Sidra'], IQ: [...ARABE, 'Al Rafidain'],
  IR: ['Laleh', 'Sepidar', 'Setareh', 'Kohsar', 'Anar', 'Baran', 'Sarv', 'Cheshmeh', 'Nasim', 'Zafaran'],
  PK: ['Chinar', 'Chambeli', 'Sitara', 'Chandni', 'Deodar', 'Kohistan', 'Naya Savera', 'Sahil', 'Shabnam', 'Anmol'],
  IN: ['Kamal', 'Suraj', 'Neem', 'Sagar', 'Himgiri', 'Mayur', 'Chandan', 'Usha', 'Banyan', 'Parijat', 'Tara', 'Navjyoti'],
  CN: ['Qingshan', 'Qinghe', 'Zhulin', 'Xiangyun', 'Meihua', 'Baiyun', 'Changqing', 'Xinghe', 'Yulan', 'Liuyin', 'Heping', 'Songlin'],
  JP: ['Aozora', 'Hinode', 'Matsukaze', 'Tsubame', 'Wakaba', 'Hanamizuki', 'Shirayuki', 'Nagisa', 'Kazahana', 'Momiji', 'Yamabuki', 'Asagiri'],
  KR: ['Haneul', 'Saebyeok', 'Sonamu', 'Mujigae', 'Eunhasu', 'Hanbit', 'Dallae', 'Norae', 'Badaro', 'Jindallae'],
  ID: ['Melati', 'Cahaya', 'Mentari', 'Kenanga', 'Bintang Timur', 'Gunung Hijau', 'Cendana', 'Samudra', 'Rajawali', 'Teratai'],
  PH: ['Bayanihan', 'Narra', 'Sampaguita', 'Bagong Umaga', 'Maya', 'Bituin', 'Dalampasigan', 'Liwanag', 'Kawayan', 'Amihan'],
  TH: ['Ratchaphruek', 'Saeng Thong', 'Doi Mok', 'Dok Mali', 'Chang Khao', 'Bua Khao', 'Rung Arun', 'Nam Sai', 'Fah Mai', 'Ton Sak'],
  SG: ['Merbau', 'Orchid Lane', 'Harbour Lights', 'Tembusu', 'Lion Gate', 'Jade Garden', 'Rain Tree', 'Kingfisher', 'Angsana', 'Bayfront Star'],
  AO: ['Imbondeiro', 'Palanca', 'Welwitschia', 'Mulemba', 'Mupanda', 'Planalto Central', 'Embondeiro Novo', 'Baía Azul', 'Acácia Rubra', 'Kalunga'],
  NG: ['Iroko', 'Obeche', 'Morning Star', 'Palmview', 'Riverside', 'Savannah', 'Eagle Crest', 'Zuma', 'Harmattan', 'Silver Palm'],
  GH: ['Adinkra', 'Odum', 'Sankofa', 'Palmview', 'Golden Coast', 'Mahogany', 'Riverside', 'Morning Star', 'Savannah', 'Akoma'],
  KE: ['Jacaranda', 'Acacia', 'Simba', 'Baraka', 'Msitu', 'Mwangaza', 'Savannah', 'Upendo', 'Highland', 'Nyota'],
  ZA: ['Protea', 'Marula', 'Springbok', 'Karoo', 'Fynbos', 'Yellowwood', 'Baobab', 'Ubuntu', 'Highveld', 'Blue Crane'],
  SN: ['Baobab', 'Téranga', 'Fromager', 'Belle Étoile', 'Rivage', 'Filao', 'Pirogue', 'Jappoo', 'Harmattan', 'Flamboyant'],
  // VIDA 77.
  DK: ['Nordlys', 'Bøgely', 'Havblik', 'Svanen', 'Egely', 'Møllen', 'Klitten', 'Lyngbakken', 'Fjordgården', 'Solsikken'],
  IE: ['Shamrock Lane', 'Oakfield', 'Claddagh', 'Glenview', 'Harbour', 'Silver Birch', 'Kestrel', 'Old Mill', 'Heather', 'Riverside'],
  AT: ['Edelweiss', 'Alpenblick', 'Lindenhof', 'Donau', 'Sonnblick', 'Enzian', 'Steinbock', 'Tannenhof', 'Goldene Brücke', 'Morgenstern'],
  CZ: ['Lípa', 'Vltava', 'Sokol', 'Jitřenka', 'Zlatá Hvězda', 'Modrý Most', 'Javor', 'Bílá Labuť', 'Kamenný Dvůr', 'Jiskra'],
  RS: ['Lipa', 'Zora', 'Dunav', 'Jela', 'Soko', 'Beli Grad', 'Zlatna Reka', 'Kalina', 'Stari Hrast', 'Morava'],
  MZ: ['Acácia', 'Embondeiro', 'Índico', 'Capulana', 'Coqueiro', 'Zambeze', 'Baía Azul', 'Flamingo', 'Cajueiro', 'Maré Alta'],
  CV: ['Morabeza', 'Dragoeiro', 'Tamareira', 'Atlântico', 'Lua Cheia', 'Maresia', 'Monte Cara', 'Alísio', 'Pilão', 'Porto Grande'],
  DZ: ['El Nour', 'Jasmin', 'El Bahdja', 'Atlas', 'Oasis', 'El Amel', 'La Palmeraie', 'Djurdjura', 'Étoile du Sud', 'Olivier'],
  ET: ['Abay', 'Selam', 'Meskel', 'Adey Abeba', 'Entoto', 'Walia', 'Tana', 'Fikir', 'Sheba', 'Lalibela'],
  VN: ['Hoa Sen', 'Sao Mai', 'Bình Minh', 'Trúc Xanh', 'Sông Hồng', 'Phượng Hoàng', 'Hoa Mai', 'Ánh Dương', 'Đại Dương', 'Thiên Long'],
  MY: ['Bunga Raya', 'Seri Pagi', 'Kenyalang', 'Mutiara', 'Cahaya', 'Merbok', 'Teratai', 'Gunung Emas', 'Damai', 'Setia'],
  PA: ['Istmo', 'Dos Mares', 'Guayacán', 'Mola', 'Brisas', 'Harpía', 'El Roble', 'Punta Coral', 'Flor del Espíritu', 'Ancón'],
  CI: ['Iroko', 'Fromager', 'Lagune', 'Cocotier', 'Rivage', 'Belle Étoile', 'Flamboyant', 'Harmattan', 'Acajou', 'Palmier'],
  CM: ['Moabi', 'Sapelli', 'Belle Étoile', 'Mont Vert', 'Wouri', 'Rivage', 'Flamboyant', 'Riverside', 'Harmattan', 'Ayous']
};

/** As raízes gerais que não são de lugar nenhum: valem em qualquer país. */
export const RAIZES_NEUTRAS71: readonly string[] = [
  'Aurora', 'Pioneira', 'Estrela', 'Vitória', 'Monte Claro', 'Meridiano', 'Boreal', 'Zênite', 'Horizonte', 'Alvorada', 'Aliança', 'Concórdia', 'Esperança', 'Firmeza', 'Lealdade',
  'Progresso', 'Prumo', 'Alicerce', 'Pilar', 'Âncora', 'Farol', 'Bússola', 'Rumo', 'Vértice', 'Ápice', 'Cume', 'Altiva', 'Nobre', 'Sólida', 'Integral', 'Primor', 'Cristal', 'Safira', 'Ametista',
  'Topázio', 'Granito', 'Basalto', 'Quartzo', 'Cobalto', 'Titânio', 'Ventura', 'Bonança', 'Primavera', 'Outono', 'Lua Nova', 'Sol Nascente', 'Órion', 'Sirius', 'Vega', 'Antares', 'Rigel', 'Altair',
  'Andrômeda', 'Pégaso', 'Fênix', 'Falcão', 'Mirante', 'Colina', 'Planície', 'Enseada', 'Pedra Branca', 'Novo Rumo', 'Terra Firme', 'Céu Azul', 'Brisa'
];
/** As raízes de ramo que só fazem sentido no Brasil (ficam de fora lá longe). */
export const SO_DAQUI71: ReadonlySet<string> = new Set(['Vale Verde', 'Sertaneja', 'Fazendinha', 'Santa Clara', 'Engenho Novo', 'Coxilha', 'Cruzeiro', 'Cruzeiro do Sul', 'Austral', 'Órbita Austral', 'Silício Austral', 'Via Austral', 'Rota Sul', 'Asa Branca', 'Sol do Sertão', 'Estrada Real', 'Atlântico', 'São Lucas', 'Santa Luzia', 'das Araras']);
