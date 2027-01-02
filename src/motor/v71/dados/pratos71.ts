/**
 * VIDA 71 · os pratos do programa de cozinha, por país (e, no Brasil, por região de quem nasceu lá). Folha.
 *
 * Cada linha: o de quase toda noite | o da mesa cheia | dois de restaurante | o que leva horas | o doce | o feito à mão.
 * São pratos conhecidos de cada lugar; o jogo não diz de onde nem de quando cada um vem.
 */
export type Papel71 = 'dia' | 'festa' | 'salao' | 'salao2' | 'longo' | 'doce' | 'mao';
const ORDEM: Papel71[] = ['dia', 'festa', 'salao', 'salao2', 'longo', 'doce', 'mao'];

const PAISES: Record<string, string> = {
  BR: 'Arroz, feijão e ovo frito|Galinhada|Moqueca na panela de barro|Baião de dois|Costela na pressão|Pudim de leite|Nhoque de mandioca',
  PT: 'Caldo verde|Cozido à portuguesa|Bacalhau à Brás|Polvo à lagareiro|Leitão assado|Arroz-doce com canela|Pastéis de bacalhau',
  AR: 'Milanesa com purê|Asado de domingo|Matambre recheado|Provoleta com tomate|Cordeiro na brasa|Panqueque de doce de leite|Empanadas de carne cortada à faca',
  UY: 'Guiso de lentilha|Asado de domingo|Chivito no prato|Pamplona de frango|Puchero|Chajá|Capeletes à caruso',
  PY: 'Arroz quesú|Vori vori|Bife koygua|Sopa paraguaia|Assado de olla|Mbeju doce|Chipa guazú',
  CL: 'Porotos granados|Cazuela|Pastel de choclo|Congrio frito com salada|Curanto na panela|Sopaipillas passadas|Empanadas de pino',
  BO: 'Sopa de maní|Picante de pollo|Silpancho|Sajta de pollo|Chairo|Arroz con leche|Salteñas',
  PE: 'Lentilha com arroz|Ají de gallina|Ceviche|Lomo saltado|Pachamanca na panela|Suspiro limeño|Causa recheada',
  EC: 'Arroz com menestra|Seco de pollo|Encebollado|Ceviche de camarão|Fritada|Espumilla|Llapingachos',
  CO: 'Arroz com feijão e banana frita|Ajiaco|Bandeja paisa|Sancocho de peixe|Lechona|Arroz-doce com rapadura|Arepas recheadas',
  CR: 'Gallo pinto|Olla de carne|Casado completo|Rondón|Tamales na folha|Tres leches|Chifrijo',
  DO: 'Arroz, feijão e carne|Sancocho|Pescado com coco|Mofongo|Chivo guisado|Habichuelas con dulce|Pastelitos',
  JM: 'Arroz com ervilha|Curry de cabrito|Frango jerk|Ackee com peixe salgado|Rabada|Bolo de rum|Patties de carne',
  MX: 'Sopa de fideo|Pozole|Enchiladas verdes|Peixe à veracruzana|Mole com frango|Flã de cajeta|Tamales',
  US: 'Macarrão com queijo|Peru assado com recheio|Gumbo|Hambúrguer com cebola tostada|Costelinha defumada|Torta de maçã|Pão de milho recheado',
  CA: 'Sopa de ervilha|Tourtière|Salmão no bordo|Poutine com carne|Assado de panela|Tarte ao xarope de bordo|Pierogi de batata',
  ES: 'Tortilla de batata|Cocido|Paella|Bacalhau ao pil-pil|Cochinillo assado|Crema catalana|Croquetas de presunto',
  FR: 'Sopa de cebola|Pot-au-feu|Bouillabaisse|Linguado na manteiga|Boeuf bourguignon|Tarte tatin|Quiche de alho-poró',
  IT: 'Macarrão ao pomodoro|Lasanha de domingo|Risoto de açafrão|Saltimbocca|Ossobuco|Tiramisù|Tortellini em caldo',
  DE: 'Lentilha com spätzle|Assado de porco com chucrute|Schnitzel com batata|Truta na manteiga|Sauerbraten|Bolo floresta negra|Maultaschen',
  GB: 'Feijão na torrada com ovo|Assado de domingo|Peixe com batata frita|Torta de carne com cerveja|Beef Wellington|Pudim de tâmara|Scotch eggs',
  NL: 'Stamppot com linguiça|Sopa de ervilha|Mexilhões com fritas|Rijsttafel|Hachée|Torta de maçã alta|Bitterballen',
  BE: 'Sopa de chicória|Carbonnade com cerveja|Mexilhões com fritas|Waterzooi|Coelho com ameixa|Waffles de Liège|Croquetes de camarão',
  CH: 'Älplermagronen|Fondue|Rösti com ovo|Zürcher Geschnetzeltes|Berner Platte|Torta de nozes|Raviolis de queijo',
  SE: 'Panquecas com sopa de ervilha|Almôndegas com purê|Gravlax com mostarda|Arenque com batata|Assado de alce|Bolo princesa|Torradas de camarão',
  NO: 'Bolinhos de peixe|Fårikål|Salmão com pepino|Bacalhau fresco no vapor|Pinnekjøtt|Bolo de amêndoas|Lefse recheado',
  PL: 'Sopa żurek|Bigos|Schabowy com repolho|Gołąbki|Pato com maçã|Bolo de papoula|Pierogi',
  UA: 'Borsch|Holubtsi|Frango à Kiev|Deruny com cogumelo|Banush com carneiro|Bolo de mel|Varenyky',
  RU: 'Shchi|Pelmeni de família|Estrogonofe|Ukha|Kulebiaka|Medovik|Blini recheados',
  HR: 'Maneštra|Sarma|Brodet de peixe|Risoto negro|Peka de cordeiro|Rožata|Štrukli',
  GR: 'Fasolada|Moussaka|Peixe grelhado com limão|Polvo na brasa|Kleftiko|Galaktoboureko|Dolmades',
  TR: 'Sopa de lentilha vermelha|Manti de família|İskender|Robalo no papel|Tandır de cordeiro|Baklava|Börek de espinafre',
  IL: 'Shakshuka|Cholent|Peixe com tahine|Frango com za’atar|Maqluba|Babka|Falafel',
  IQ: 'Arroz com ensopado de quiabo|Dolma de panela|Masgouf|Kebab de carneiro|Quzi|Kleicha|Kubba',
  AE: 'Arroz machboos|Harees|Peixe grelhado com arroz|Camarão ao molho de tamarindo|Ouzi de cordeiro|Luqaimat|Samosas de carne',
  QA: 'Arroz machboos|Thareed|Hamour grelhado|Camarão com arroz|Ghuzi|Balaleet|Sambousa',
  EG: 'Ful com ovo|Mahshi de família|Peixe sayadeya|Koshari|Fattah de cordeiro|Umm ali|Taameya',
  MA: 'Harira|Cuscuz de sexta|Tajine de peixe|Tajine de frango com limão|Mechoui|Chebakia|Briouats',
  SN: 'Arroz com peixe|Thieboudienne de domingo|Yassa de frango|Peixe com molho de tomate|Mafé|Thiakry|Pastels de peixe',
  // VIDA 77.
  DK: 'Porco assado com batata caramelada|Frikadeller|Arenque em conserva|Smørrebrød de camarão|Peixe frito com remoulade|Arroz-doce com cereja|Pão de centeio com patê',
  IE: 'Ensopado de cordeiro|Bacon com repolho|Torta de peixe|Colcannon|Boxty de batata|Barmbrack com manteiga|Sopa de frutos do mar',
  AT: 'Wiener schnitzel|Tafelspitz|Goulash com pão|Käsespätzle|Backhendl|Kaiserschmarrn|Sopa de tirinhas de panqueca',
  CZ: 'Svíčková com knedlíky|Goulash com pão|Porco com repolho|Queijo empanado|Sopa de alho|Bolinho de ameixa|Pato com repolho roxo',
  RS: 'Sarma|Ćevapi com cebola|Pljeskavica|Feijão assado|Karađorđeva|Gibanica|Ajvar com pão',
  MZ: 'Matapa com xima|Camarão grelhado|Frango à zambeziana|Caril de amendoim|Peixe com coco|Bolo de sura|Badjia no pão',
  CV: 'Cachupa|Caldo de peixe|Atum grelhado|Feijoada de feijão pedra|Xerém|Pudim de queijo|Pastel com diabo dentro',
  DZ: 'Cuscuz com legumes|Chorba|Rechta com frango|Tajine zitoune|Chakhchoukha|Kalb el louz|Bourek',
  ET: 'Injera com doro wat|Shiro|Tibs|Kitfo|Misir wat|Firfir de manhã|Beyaynetu de jejum',
  VN: 'Pho de carne|Bun cha|Peixe na panela de barro|Com tam com porco|Sopa azeda de peixe|Che de feijão|Rolinho fresco de camarão',
  MY: 'Nasi lemak|Laksa|Rendang|Char kway teow|Arroz com frango de Hainan|Cendol|Roti canai com dhal',
  PA: 'Sancocho de frango|Arroz com guandu|Ropa vieja|Ceviche de corvina|Peixe frito com patacones|Raspadura com queijo|Carimañola',
  CI: 'Arroz com molho de amendoim|Foutou com molho graine|Garba|Peixe braisé|Kedjenou|Dèguè|Aloko com pimenta',
  GH: 'Arroz waakye|Fufu com sopa clara|Banku com tilápia|Red red|Sopa de amendoim com cabrito|Bofrot|Kelewele',
  NG: 'Arroz jollof|Inhame pilado com egusi|Peixe com pimenta|Suya|Ofada com molho verde|Chin chin|Moi moi',
  CM: 'Arroz com molho de tomate|Ndolé|Peixe braisé|Poulet DG|Eru|Beignets com mel|Koki',
  AO: 'Funge com feijão de óleo de palma|Muamba de galinha|Calulu de peixe|Mufete|Cabidela|Doce de ginguba|Quitetas ao alho',
  KE: 'Ugali com sukuma wiki|Pilau de festa|Peixe com coco|Nyama choma|Biryani de cabrito|Mandazi|Samosas',
  ZA: 'Pap com molho|Bobotie|Snoek na brasa|Bunny chow|Potjiekos|Malva pudding|Vetkoek recheado',
  IN: 'Dal com arroz|Biryani de família|Peixe ao curry|Frango na manteiga|Rogan josh|Gulab jamun|Dosa recheada',
  PK: 'Daal chawal|Biryani de família|Karahi de frango|Peixe frito com especiarias|Nihari|Kheer|Seekh kebab',
  CN: 'Ovo com tomate|Peixe inteiro no vapor|Mapo tofu|Camarão com alho|Porco vermelho assado|Bolinhas de arroz doce|Jiaozi',
  JP: 'Sopa de missô com arroz|Sukiyaki|Peixe grelhado com sal|Tonkatsu|Ramen com caldo de um dia|Dorayaki|Gyoza',
  KR: 'Ensopado de kimchi|Bulgogi|Bibimbap|Lula apimentada|Costela galbi-jjim|Hotteok|Mandu',
  TH: 'Arroz frito com ovo|Curry verde|Peixe com limão|Pad thai|Massaman de carne|Arroz doce com manga|Rolinhos frescos',
  ID: 'Nasi goreng|Opor ayam|Peixe na folha de bananeira|Satay|Rendang|Klepon|Lumpia',
  PH: 'Sinigang|Adobo de família|Peixe recheado|Kare-kare|Lechon kawali|Leche flan|Lumpiang shanghai',
  SG: 'Arroz com frango|Laksa|Caranguejo com pimenta|Char kway teow|Bak kut teh|Kueh de coco|Popiah',
  AU: 'Macarrão com almôndega|Cordeiro assado de domingo|Barramundi grelhado|Camarão na chapa|Torta de carne|Pavlova|Sausage rolls',
  NZ: 'Sopa de abóbora|Hangi na panela|Peixe com crosta de ervas|Mexilhão verde|Cordeiro assado lento|Pavlova|Bolinhos de whitebait'
};
/** No Brasil, o prato da infância muda com a região. */
const REGIOES: Record<string, string> = {
  Norte: 'Arroz, feijão e peixe frito|Pato no tucupi|Tacacá|Pirarucu de casaca|Maniçoba|Creme de cupuaçu|Bolinho de piracuí',
  Nordeste: 'Cuscuz com ovo|Baião de dois da família|Carne de sol com macaxeira|Peixada|Sarapatel|Cartola|Bolinho de feijão-fradinho',
  'Centro-Oeste': 'Arroz com pequi|Galinhada|Pacu assado|Arroz carreteiro|Vaca atolada|Doce de leite de panela|Empadão goiano',
  Sudeste: 'Arroz, feijão e ovo frito|Frango com quiabo|Moqueca capixaba|Virado à paulista|Feijoada|Goiabada com queijo assada|Pão de queijo recheado',
  Sul: 'Polenta com molho|Galeto com radite|Barreado|Entrevero de pinhão|Costela de chão|Cuca de uva|Capeletti em brodo'
};
const NEUTRO = 'Sopa de legumes|Assado de domingo|Peixe grelhado com ervas|Frango na panela|Ensopado de seis horas|Arroz-doce|Massa feita à mão';
/** Países que comem de porta aberta uns para os outros: para a noite do prato estrangeiro. */
export const PAISES_COM_PRATOS71 = Object.keys(PAISES);

export function pratoDe71(pais: string, papel: Papel71, regiao?: string): string {
  const linha = (pais === 'BR' && regiao && REGIOES[regiao]) || PAISES[pais] || NEUTRO;
  return linha.split('|')[ORDEM.indexOf(papel)];
}

/** O que pode sair da caixa fechada: um ingrediente comum e barato, conhecido no lugar. */
const CAIXA: Record<string, string[]> = {
  BR: ['chuchu', 'abóbora', 'quiabo', 'banana verde', 'mandioca', 'repolho', 'beterraba', 'jiló'],
  PT: ['couve', 'nabo', 'fava', 'abóbora', 'beterraba', 'castanha'],
  AR: ['abóbora', 'lentilha', 'beterraba', 'milho', 'repolho', 'berinjela'], UY: ['abóbora', 'lentilha', 'beterraba', 'milho', 'repolho', 'berinjela'], PY: ['mandioca', 'milho', 'abóbora', 'banana', 'feijão', 'repolho'],
  CL: ['milho', 'abóbora', 'batata', 'algas', 'beterraba', 'lentilha'], BO: ['quinoa', 'batata', 'milho', 'fava', 'cenoura', 'abóbora'], PE: ['quinoa', 'batata', 'milho', 'feijão', 'abóbora', 'cebola roxa'],
  EC: ['banana verde', 'milho', 'mandioca', 'fava', 'amendoim', 'abóbora'], CO: ['banana-da-terra', 'milho', 'mandioca', 'feijão', 'abacate', 'abóbora'], CR: ['banana verde', 'palmito', 'mandioca', 'feijão', 'chuchu', 'milho'], DO: ['banana verde', 'mandioca', 'feijão', 'berinjela', 'abóbora', 'batata-doce'], JM: ['fruta-pão', 'banana verde', 'inhame', 'abóbora', 'quiabo', 'repolho'],
  MX: ['milho', 'cacto', 'abobrinha', 'feijão', 'abacate', 'chuchu'], US: ['milho', 'batata-doce', 'abóbora', 'repolho', 'feijão', 'beterraba'], CA: ['batata', 'nabo', 'abóbora', 'maçã', 'repolho', 'beterraba'],
  IN: ['lentilha', 'quiabo', 'couve-flor', 'grão-de-bico', 'berinjela', 'batata'], PK: ['lentilha', 'quiabo', 'couve-flor', 'grão-de-bico', 'berinjela', 'batata'],
  CN: ['tofu', 'berinjela', 'repolho', 'raiz de lótus', 'nabo', 'pepino'], JP: ['nabo', 'tofu', 'abóbora', 'berinjela', 'algas', 'batata-doce'], KR: ['nabo', 'repolho', 'tofu', 'abobrinha', 'batata-doce', 'pepino'],
  TH: ['mamão verde', 'berinjela', 'tofu', 'abóbora', 'milho', 'banana'], ID: ['tempeh', 'mandioca', 'jaca verde', 'berinjela', 'milho', 'tofu'], PH: ['berinjela', 'mandioca', 'jaca verde', 'milho', 'abóbora', 'banana'], SG: ['tofu', 'berinjela', 'quiabo', 'repolho', 'milho', 'pepino'],
  SN: ['amendoim', 'mandioca', 'quiabo', 'milhete', 'berinjela', 'batata-doce'], CI: ['banana-da-terra', 'inhame', 'amendoim', 'quiabo', 'berinjela', 'mandioca'], GH: ['inhame', 'banana-da-terra', 'amendoim', 'quiabo', 'mandioca', 'feijão'], NG: ['inhame', 'banana-da-terra', 'quiabo', 'feijão', 'mandioca', 'milho'], CM: ['mandioca', 'banana-da-terra', 'amendoim', 'inhame', 'milho', 'quiabo'], AO: ['mandioca', 'quiabo', 'amendoim', 'batata-doce', 'feijão', 'abóbora'], KE: ['milho', 'couve', 'feijão', 'batata-doce', 'banana verde', 'lentilha'], ZA: ['milho', 'abóbora', 'feijão', 'batata-doce', 'beterraba', 'repolho'],
  MZ: ['mandioca', 'amendoim', 'coco', 'feijão-nhemba', 'abóbora', 'quiabo'], CV: ['milho', 'feijão', 'mandioca', 'batata-doce', 'abóbora', 'banana verde'], ET: ['lentilha', 'grão-de-bico', 'couve', 'batata', 'cenoura', 'beterraba'],
  VN: ['tofu', 'berinjela', 'mamão verde', 'nabo', 'brotos de bambu', 'abóbora'], MY: ['tempeh', 'berinjela', 'quiabo', 'jaca verde', 'tofu', 'mandioca'], PA: ['banana-da-terra', 'mandioca', 'inhame', 'milho', 'guandu', 'abóbora'],
  AU: ['abóbora', 'beterraba', 'batata-doce', 'milho', 'couve-flor', 'abobrinha'], NZ: ['batata-doce', 'abóbora', 'beterraba', 'nabo', 'couve-flor', 'milho']
};
const CAIXA_SECA = ['berinjela', 'grão-de-bico', 'abobrinha', 'lentilha', 'couve-flor', 'pepino'], CAIXA_FRIA = ['repolho', 'beterraba', 'nabo', 'batata', 'couve-flor', 'cenoura'];
export const daCaixa71 = (pais: string): string[] => CAIXA[pais] ?? (['IL', 'IQ', 'AE', 'QA', 'EG', 'MA', 'TR', 'GR', 'ES', 'IT', 'HR', 'DZ'].includes(pais) ? CAIXA_SECA : CAIXA_FRIA);
