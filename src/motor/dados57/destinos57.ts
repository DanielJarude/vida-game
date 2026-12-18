/**
 * VIDA 57 · fase 7: mais lugares para viajar. Os destinos de antes continuam onde estavam (`sistemas/experiencias` e
 * `dados14/viagens`); aqui entram os novos, por região: o Brasil (litoral, serra, interior, capitais), a América do Sul,
 * a América do Norte e Central, a Europa, a África, a Ásia e a Oceania. Catálogo puro: só dados.
 *
 * Preços em reais de hoje, por pessoa: `passagem` é a ida e volta de avião saindo do Brasil (o motor troca pelo meio
 * da época e pelo câmbio de quem mora fora); `diaria`, a hospedagem e o dia no lugar. `km` é a distância por terra a
 * partir do centro-sul do Brasil, para quem vai de carro, de moto ou de ônibus (só onde há estrada).
 */

export type Regiao57 = 'em_casa' | 'familia' | 'br_litoral' | 'br_serra' | 'br_interior' | 'br_capitais' | 'am_sul' | 'am_norte' | 'europa' | 'africa' | 'asia' | 'oceania';
export const NOME_REGIAO57: Record<Regiao57, string> = {
  em_casa: 'No seu país', familia: 'A família que mora longe',
  br_litoral: 'Brasil · litoral', br_serra: 'Brasil · serra', br_interior: 'Brasil · interior', br_capitais: 'Brasil · capitais',
  am_sul: 'América do Sul', am_norte: 'América do Norte e Central', europa: 'Europa', africa: 'África', asia: 'Ásia', oceania: 'Oceania'
};
export const REGIOES57 = Object.keys(NOME_REGIAO57) as Regiao57[];

export interface Destino57 {
  id: string;
  nome: string;
  /** País (ISO). */
  pais: string;
  regiao: Regiao57;
  passagem: number;
  diaria: number;
  dias: number[];
  descricao: string;
  /** Distância por terra (ida), quando há estrada a partir do Brasil. */
  km?: number;
  /** Lugar de romaria. */
  fe?: string;
  /** Festa ou evento com época (o motivo "evento"). */
  evento?: string;
  /** O ano em que o lugar passa a existir como destino (a cidade planejada, o parque aberto). */
  desde?: number;
}

const d = (id: string, nome: string, pais: string, regiao: Regiao57, passagem: number, diaria: number, dias: number[], descricao: string, extra: Partial<Destino57> = {}): Destino57 =>
  ({ id, nome, pais, regiao, passagem, diaria, dias, descricao, ...extra });

export const DESTINOS57: readonly Destino57[] = [
  /* ------------------------------------------------------------ Brasil · litoral */
  d('br_jericoacoara', 'Jericoacoara', 'BR', 'br_litoral', 1900, 420, [5, 7], 'Rua de areia, duna para ver o sol cair no mar, rede dentro da lagoa.', { km: 3100, desde: 1985 }),
  d('br_noronha', 'Fernando de Noronha', 'BR', 'br_litoral', 3200, 950, [4, 6], 'Golfinhos de manhã, mergulho de tarde e a taxa da ilha na conta.', { desde: 1988 }),
  d('br_porto_galinhas', 'Porto de Galinhas', 'BR', 'br_litoral', 1700, 480, [5, 7], 'Piscinas naturais na maré baixa, jangada e peixe na beira da praia.', { km: 2600, desde: 1975 }),
  d('br_maragogi', 'Maragogi', 'BR', 'br_litoral', 1700, 430, [4, 6], 'O mar verde-claro das galés e a estrada entre os coqueirais.', { km: 2500, desde: 1980 }),
  d('br_morro_sp', 'Morro de São Paulo', 'BR', 'br_litoral', 1600, 450, [4, 6], 'Ilha sem carro: carrinho de mão leva a mala, e as praias têm número.', { desde: 1980 }),
  d('br_itacare', 'Itacaré', 'BR', 'br_litoral', 1600, 400, [5, 7], 'Trilha na mata até a praia, surfe e cacau.', { km: 1700, desde: 1998 }),
  d('br_trancoso', 'Trancoso', 'BR', 'br_litoral', 1700, 700, [4, 6], 'O Quadrado, a igrejinha branca e o jantar caro debaixo das árvores.', { km: 1500, desde: 1980 }),
  d('br_buzios', 'Búzios', 'BR', 'br_litoral', 900, 520, [3, 5], 'Vinte praias numa península e a rua das Pedras à noite.', { km: 620, desde: 1964 }),
  d('br_paraty', 'Paraty', 'BR', 'br_litoral', 700, 420, [3, 5], 'Casario colonial, rua de pedra que a maré lava, cachaça e barco.', { km: 280 }),
  d('br_ilhabela', 'Ilhabela', 'BR', 'br_litoral', 600, 440, [3, 5], 'A balsa, as cachoeiras, os borrachudos e o mar de vela.', { km: 210 }),
  d('br_ubatuba', 'Ubatuba', 'BR', 'br_litoral', 500, 330, [3, 5, 7], 'Cem praias, serra atrás e chuva de vez em quando.', { km: 230 }),
  d('br_guaruja', 'Guarujá e Santos', 'BR', 'br_litoral', 300, 300, [2, 4], 'A praia de quem desce a serra na sexta à noite.', { km: 90 }),
  d('br_floripa', 'Florianópolis', 'BR', 'br_litoral', 900, 420, [4, 7], 'Uma ilha com quarenta praias, a lagoa e a ostra.', { km: 700 }),
  d('br_bombinhas', 'Bombinhas e Balneário Camboriú', 'BR', 'br_litoral', 900, 400, [4, 7], 'Água clara de um lado, prédios altos e teleférico do outro.', { km: 620, desde: 1970 }),
  d('br_torres', 'Torres e o litoral gaúcho', 'BR', 'br_litoral', 1000, 300, [4, 7], 'Os paredões na beira do mar e o vento que não para.', { km: 950 }),
  d('br_lencois_ma', 'Lençóis Maranhenses', 'BR', 'br_litoral', 2100, 430, [4, 6], 'Dunas brancas com lagoas de água de chuva, de junho a setembro.', { km: 3000, desde: 1981 }),
  d('br_alter', 'Alter do Chão', 'BR', 'br_litoral', 2300, 380, [4, 6], 'Praia de rio no meio da Amazônia: areia branca no Tapajós.', { desde: 1990 }),
  /* ------------------------------------------------------------ Brasil · serra */
  d('br_campos_jordao', 'Campos do Jordão', 'BR', 'br_serra', 400, 520, [2, 4], 'Frio, lareira, chocolate quente e o festival de inverno.', { km: 180, evento: 'julho' }),
  d('br_monte_verde', 'Monte Verde', 'BR', 'br_serra', 400, 420, [2, 4], 'Chalé na montanha, trilha de manhã e fondue à noite.', { km: 170, desde: 1960 }),
  d('br_petropolis', 'Petrópolis e Teresópolis', 'BR', 'br_serra', 700, 380, [2, 4], 'O museu imperial, a serra dos Órgãos e o frio a uma hora do Rio.', { km: 500 }),
  d('br_itatiaia', 'Itatiaia e Visconde de Mauá', 'BR', 'br_serra', 500, 360, [3, 5], 'O parque nacional mais antigo do país, cachoeira e truta.', { km: 300 }),
  d('br_gramado', 'Gramado e Canela', 'BR', 'br_serra', 1100, 520, [4, 6], 'A serra gaúcha de chocolate, de fondue e, em dezembro, de Natal Luz.', { km: 1050, evento: 'dezembro' }),
  d('br_bento', 'Bento Gonçalves e o Vale dos Vinhedos', 'BR', 'br_serra', 1100, 450, [3, 5], 'Vinícolas de família, massa, polenta e a maria-fumaça.', { km: 1100 }),
  d('br_sao_joaquim', 'São Joaquim e Urubici', 'BR', 'br_serra', 1000, 340, [3, 5], 'O lugar mais frio do país: geada, maçã e, com sorte, neve.', { km: 850 }),
  d('br_chapada_diamantina', 'Chapada Diamantina', 'BR', 'br_serra', 1500, 330, [5, 8], 'Lençóis, o morro do Pai Inácio, grutas de água azul e dias de trilha.', { km: 1600 }),
  d('br_chapada_veadeiros', 'Chapada dos Veadeiros', 'BR', 'br_serra', 1200, 330, [4, 7], 'Cachoeiras do cerrado, cristais e céu de noite inteira.', { km: 1250, desde: 1961 }),
  d('br_ibitipoca', 'Ibitipoca e a serra mineira', 'BR', 'br_serra', 600, 300, [3, 5], 'Parque de água cor de chá, grutas e pão de canela.', { km: 480 }),
  d('br_caparao', 'Pico da Bandeira', 'BR', 'br_serra', 800, 260, [3, 5], 'Subir de madrugada para ver o sol nascer do terceiro ponto mais alto do país.', { km: 800 }),
  /* ------------------------------------------------------------ Brasil · interior */
  d('br_ouro_preto', 'Ouro Preto e Mariana', 'BR', 'br_interior', 700, 330, [3, 5], 'Ladeiras, igrejas cobertas de ouro e a história das minas.', { km: 680 }),
  d('br_tiradentes', 'Tiradentes e São João del-Rei', 'BR', 'br_interior', 600, 380, [3, 4], 'Maria-fumaça, comida mineira e sossego de cidade pequena.', { km: 480 }),
  d('br_aparecida', 'Aparecida', 'BR', 'br_interior', 300, 220, [2, 3], 'O santuário nacional: a imagem achada no rio, a sala das promessas, a fila da passarela.', { km: 170, fe: 'católica', evento: 'outubro' }),
  d('br_juazeiro', 'Juazeiro do Norte', 'BR', 'br_interior', 1700, 220, [3, 5], 'A terra do Padre Cícero: a estátua no Horto e os romeiros de chapéu de palha.', { km: 2500, fe: 'católica', evento: 'novembro' }),
  d('br_bom_jesus_lapa', 'Bom Jesus da Lapa', 'BR', 'br_interior', 1500, 200, [3, 4], 'O santuário dentro da gruta, na beira do São Francisco.', { km: 1500, fe: 'católica', evento: 'agosto' }),
  d('br_trindade', 'Trindade', 'BR', 'br_interior', 1000, 220, [2, 4], 'A romaria do Divino Pai Eterno, com os carros de boi na estrada.', { km: 950, fe: 'católica', evento: 'julho' }),
  d('br_bonito', 'Bonito', 'BR', 'br_interior', 1500, 520, [4, 6], 'Flutuar em rio transparente, no meio dos peixes.', { km: 1200, desde: 1990 }),
  d('br_pantanal', 'Pantanal', 'BR', 'br_interior', 1600, 600, [4, 7], 'Jacaré, tuiuiú, onça com sorte e o pôr do sol da planície alagada.', { km: 1400 }),
  d('br_foz', 'Foz do Iguaçu', 'BR', 'br_interior', 1100, 420, [3, 5], 'As cataratas dos dois lados, a usina e a ponte para o Paraguai.', { km: 1050 }),
  d('br_jalapao', 'Jalapão', 'BR', 'br_interior', 1700, 480, [5, 7], 'Dunas alaranjadas, fervedouros e capim dourado, só de caminhonete.', { km: 1900, desde: 2001 }),
  d('br_caldas', 'Caldas Novas', 'BR', 'br_interior', 900, 320, [3, 5, 7], 'Água quente saindo do chão e parque aquático para a família inteira.', { km: 760, desde: 1960 }),
  d('br_holambra', 'Holambra e o circuito das águas', 'BR', 'br_interior', 250, 280, [2, 3], 'A festa das flores, as estâncias e o banho de água mineral.', { km: 130, evento: 'setembro' }),
  d('br_barretos', 'Barretos', 'BR', 'br_interior', 500, 330, [3, 4], 'A festa do peão: rodeio, show e poeira.', { km: 430, evento: 'agosto', desde: 1956 }),
  d('br_parintins', 'Parintins', 'BR', 'br_interior', 2600, 420, [4, 5], 'O festival dos bois: metade da ilha vermelha, metade azul.', { evento: 'junho', desde: 1966 }),
  d('br_sao_miguel', 'São Miguel das Missões', 'BR', 'br_interior', 1300, 260, [3, 4], 'As ruínas da redução jesuítica, e o espetáculo de som e luz à noite.', { km: 1300 }),
  /* ------------------------------------------------------------ Brasil · capitais */
  d('br_rio', 'Rio de Janeiro', 'BR', 'br_capitais', 600, 480, [3, 5, 7], 'O Cristo, o Pão de Açúcar, a praia e, em fevereiro, o Carnaval.', { km: 440, evento: 'fevereiro' }),
  d('br_salvador', 'Salvador', 'BR', 'br_capitais', 1400, 400, [4, 7], 'O Pelourinho, o acarajé, o Bonfim e o trio elétrico.', { km: 1950, evento: 'fevereiro', fe: 'católica e de matriz africana' }),
  d('br_recife', 'Recife e Olinda', 'BR', 'br_capitais', 1700, 380, [4, 7], 'Ladeiras de Olinda, frevo, bonecos gigantes e o Galo da Madrugada.', { km: 2650, evento: 'fevereiro' }),
  d('br_fortaleza', 'Fortaleza', 'BR', 'br_capitais', 1800, 380, [5, 7], 'Jangadas, forró e as praias de bugue.', { km: 2950 }),
  d('br_natal', 'Natal', 'BR', 'br_capitais', 1800, 380, [5, 7], 'Dunas de Genipabu, o maior cajueiro do mundo e sol o ano inteiro.', { km: 2900 }),
  d('br_belem', 'Belém', 'BR', 'br_capitais', 2000, 360, [4, 6], 'O Ver-o-Peso, o tacacá, as mangueiras e, em outubro, o Círio de Nazaré.', { km: 2900, evento: 'outubro', fe: 'católica' }),
  d('br_manaus', 'Manaus e a floresta', 'BR', 'br_capitais', 2200, 480, [4, 7], 'O teatro no meio da selva, o encontro das águas e a noite num hotel de floresta.'),
  d('br_brasilia', 'Brasília', 'BR', 'br_capitais', 900, 380, [2, 4], 'A cidade desenhada: a catedral, os palácios e o céu que ocupa tudo.', { km: 1000, desde: 1960 }),
  d('br_bh', 'Belo Horizonte e Inhotim', 'BR', 'br_capitais', 600, 360, [3, 4], 'Boteco, mercado central e arte no meio de um jardim.', { km: 590 }),
  d('br_curitiba', 'Curitiba e a serra do Mar', 'BR', 'br_capitais', 600, 340, [3, 4], 'Parques, o trem que desce a serra até Morretes e o barreado.', { km: 410 }),
  d('br_porto_alegre', 'Porto Alegre', 'BR', 'br_capitais', 1000, 340, [3, 4], 'Churrasco, o pôr do sol no Guaíba e chimarrão na praça.', { km: 1100 }),
  d('br_sao_luis', 'São Luís', 'BR', 'br_capitais', 2000, 340, [3, 5], 'Sobrados de azulejo, bumba meu boi em junho e reggae o ano todo.', { km: 2950, evento: 'junho' }),
  d('br_sao_paulo', 'São Paulo', 'BR', 'br_capitais', 500, 460, [2, 4], 'Museus, restaurantes de todo canto do mundo, teatro e trânsito.', { km: 100 }),
  /* ------------------------------------------------------------ América do Sul */
  d('as_bariloche', 'Bariloche', 'AR', 'am_sul', 3200, 650, [5, 7], 'Neve, lago, chocolate e a primeira vez de esqui de muita gente.', { km: 3400 }),
  d('as_mendoza', 'Mendoza', 'AR', 'am_sul', 2800, 560, [4, 6], 'Vinhedos ao pé dos Andes e almoços que duram a tarde.', { km: 2900 }),
  d('as_ushuaia', 'Ushuaia', 'AR', 'am_sul', 4200, 750, [5, 7], 'O fim do mundo: pinguins, o canal de Beagle e o trem dos presos.', { km: 5300 }),
  d('as_lujan', 'Luján', 'AR', 'am_sul', 2400, 380, [3, 4], 'A basílica da padroeira da Argentina, a uma hora de Buenos Aires.', { km: 2250, fe: 'católica' }),
  d('as_montevideu', 'Montevidéu e Punta del Este', 'UY', 'am_sul', 2200, 560, [4, 6], 'A rambla, o mercado do porto e a praia dos argentinos ricos.', { km: 1900 }),
  d('as_santiago', 'Santiago e Valparaíso', 'CL', 'am_sul', 2900, 620, [5, 7], 'A cordilheira no fim da rua, os morros coloridos do porto, o vinho.', { km: 3300 }),
  d('as_atacama', 'Deserto do Atacama', 'CL', 'am_sul', 3600, 700, [5, 7], 'Gêiseres ao amanhecer, lagoas de sal e o céu mais limpo do mundo.', { km: 3200 }),
  d('as_torres_paine', 'Torres del Paine', 'CL', 'am_sul', 4400, 780, [6, 9], 'Trilha de dias entre geleiras, lagos e vento.', { km: 5200 }),
  d('as_cusco', 'Cusco e Machu Picchu', 'PE', 'am_sul', 3400, 560, [6, 8], 'A cidade inca nas nuvens, depois de dias se acostumando com a altitude.', { km: 4300 }),
  d('as_lima', 'Lima', 'PE', 'am_sul', 3000, 520, [4, 6], 'A melhor comida do continente, à beira de um mar frio.', { km: 4900 }),
  d('as_uyuni', 'Salar de Uyuni', 'BO', 'am_sul', 3000, 380, [4, 6], 'Um deserto de sal que vira espelho na época da chuva.', { km: 3000 }),
  d('as_cartagena', 'Cartagena', 'CO', 'am_sul', 3600, 560, [5, 7], 'A cidade murada, as sacadas de flor e o Caribe morno.'),
  d('as_bogota', 'Bogotá e a zona cafeeira', 'CO', 'am_sul', 3400, 480, [5, 7], 'O museu do ouro, as fazendas de café e as palmeiras de cera.'),
  d('as_galapagos', 'Galápagos', 'EC', 'am_sul', 5600, 900, [6, 8], 'Tartarugas gigantes, iguanas e leões-marinhos que não têm medo de gente.', { desde: 1970 }),
  d('as_assuncao', 'Assunção e as compras', 'PY', 'am_sul', 1600, 320, [2, 4], 'A viagem de sacola: eletrônico, perfume e a volta pela ponte.', { km: 1350 }),
  /* ------------------------------------------------------------ América do Norte e Central */
  d('an_orlando', 'Orlando', 'US', 'am_norte', 5200, 950, [7, 10, 14], 'Os parques: a fila, o castelo, a montanha-russa e a sacola de compras.', { desde: 1972 }),
  d('an_miami', 'Miami', 'US', 'am_norte', 4800, 1000, [5, 7], 'Praia, compras e espanhol em toda esquina.'),
  d('an_nova_york', 'Nova York', 'US', 'am_norte', 5600, 1500, [5, 7, 10], 'A cidade que todo mundo já viu no cinema, a pé, de metrô e olhando para cima.'),
  d('an_california', 'Califórnia de carro', 'US', 'am_norte', 6400, 1200, [10, 14], 'De São Francisco a Los Angeles pela estrada do mar.'),
  d('an_las_vegas', 'Las Vegas e o Grand Canyon', 'US', 'am_norte', 6000, 1000, [5, 7], 'Cassino sem relógio e, a quatro horas dali, o maior buraco do mundo.', { desde: 1950 }),
  d('an_havai', 'Havaí', 'US', 'am_norte', 9000, 1400, [8, 12], 'Vulcão ativo, onda gigante e colar de flor.', { desde: 1960 }),
  d('an_canada', 'Toronto, Montreal e as cataratas', 'CA', 'am_norte', 6200, 1000, [7, 10], 'Duas línguas, o Niágara e, no outono, tudo vermelho.'),
  d('an_vancouver', 'Vancouver e as Rochosas', 'CA', 'am_norte', 7400, 1100, [8, 12], 'Montanha, lago verde-leitoso e urso na beira da estrada.'),
  d('an_cancun', 'Cancún e a Riviera Maia', 'MX', 'am_norte', 4600, 800, [6, 8], 'Hotel com tudo incluído, mar azul e pirâmide no caminho.', { desde: 1975 }),
  d('an_cidade_mexico', 'Cidade do México', 'MX', 'am_norte', 4200, 620, [5, 7], 'As pirâmides do Sol e da Lua, Frida, tacos e a basílica de Guadalupe.', { fe: 'católica' }),
  d('an_havana', 'Havana', 'CU', 'am_norte', 4400, 520, [6, 8], 'Carros dos anos cinquenta, música em toda porta e o Malecón.'),
  d('an_punta_cana', 'Punta Cana', 'DO', 'am_norte', 4800, 850, [6, 8], 'Coqueiro, areia branca e pulseira de hotel.', { desde: 1985 }),
  d('an_costa_rica', 'Costa Rica', 'CR', 'am_norte', 4600, 700, [7, 10], 'Vulcão, floresta de neblina, bicho-preguiça e dois oceanos.', { desde: 1985 }),
  /* ------------------------------------------------------------ Europa */
  d('eu_lisboa', 'Lisboa e Sintra', 'PT', 'europa', 5200, 800, [6, 8], 'Elétrico, pastel de nata, fado e a língua de casa com outro sotaque.'),
  d('eu_porto', 'Porto e o Douro', 'PT', 'europa', 5200, 720, [5, 7], 'As caves, a ponte de ferro e o rio entre os vinhedos.'),
  d('eu_fatima', 'Fátima', 'PT', 'europa', 5200, 600, [4, 6], 'O santuário das aparições: a procissão das velas e os peregrinos de joelhos.', { fe: 'católica', evento: 'maio' }),
  d('eu_madri', 'Madri e Toledo', 'ES', 'europa', 5400, 850, [5, 7], 'O Prado, a praça, o jantar às dez da noite.'),
  d('eu_barcelona', 'Barcelona', 'ES', 'europa', 5600, 950, [5, 7], 'Gaudí, a Rambla, a praia e o estádio.'),
  d('eu_santiago', 'Caminho de Santiago', 'ES', 'europa', 5400, 380, [12, 30], 'Semanas a pé, de albergue em albergue, até a catedral.', { fe: 'católica' }),
  d('eu_paris', 'Paris', 'FR', 'europa', 5800, 1300, [5, 7, 10], 'A torre, o Louvre, o café na calçada.'),
  d('eu_lourdes', 'Lourdes', 'FR', 'europa', 5800, 700, [4, 6], 'A gruta, a água e os doentes levados em procissão.', { fe: 'católica' }),
  d('eu_provenca', 'Provença e a Riviera', 'FR', 'europa', 6000, 1200, [7, 10], 'Campos de lavanda, vilas de pedra e o mar de Nice.'),
  d('eu_londres', 'Londres', 'GB', 'europa', 5800, 1400, [5, 7, 10], 'A troca da guarda, os museus de graça e o chá das cinco.'),
  d('eu_escocia', 'Escócia', 'GB', 'europa', 6200, 1100, [7, 10], 'Castelos, lagos, gaita de foles e uísque.'),
  d('eu_dublin', 'Irlanda', 'IE', 'europa', 5800, 950, [6, 8], 'Pubs, falésias e quarenta tons de verde.'),
  d('eu_roma', 'Roma e o Vaticano', 'IT', 'europa', 5600, 1100, [5, 7, 10], 'O Coliseu, a Capela Sistina, a praça de São Pedro e a massa.', { fe: 'católica' }),
  d('eu_veneza', 'Veneza', 'IT', 'europa', 5800, 1300, [3, 5], 'A cidade sem carro: gôndola, ponte e máscara.'),
  d('eu_amalfi', 'Costa Amalfitana e Nápoles', 'IT', 'europa', 5800, 1150, [6, 8], 'Vilas penduradas no penhasco, limão e pizza.'),
  d('eu_amsterda', 'Amsterdã', 'NL', 'europa', 5600, 1100, [4, 6], 'Canais, bicicletas, Van Gogh e tulipas em abril.'),
  d('eu_berlim', 'Berlim', 'DE', 'europa', 5600, 900, [5, 7], 'O muro que sobrou, os museus e a noite que não acaba.'),
  d('eu_baviera', 'Munique e a Baviera', 'DE', 'europa', 5800, 1000, [6, 8], 'Castelo de conto de fadas, cervejaria e, em setembro, a festa da cerveja.', { evento: 'setembro e outubro' }),
  d('eu_suica', 'Suíça de trem', 'CH', 'europa', 6200, 1700, [6, 9], 'Montanha, lago, relógio e chocolate, tudo no horário.'),
  d('eu_viena', 'Viena e Salzburgo', 'AT', 'europa', 5800, 1000, [5, 7], 'Ópera, palácio, torta e a cidade de Mozart.'),
  d('eu_praga', 'Praga', 'CZ', 'europa', 5600, 750, [4, 6], 'A ponte, o castelo e o relógio da praça.'),
  d('eu_budapeste', 'Budapeste', 'HU', 'europa', 5600, 700, [4, 6], 'O Danúbio entre duas cidades e os banhos termais.'),
  d('eu_cracovia', 'Cracóvia e Auschwitz', 'PL', 'europa', 5600, 650, [4, 6], 'A praça medieval e, a uma hora dali, o campo que não se esquece.'),
  d('eu_atenas', 'Atenas e as ilhas gregas', 'GR', 'europa', 6000, 950, [8, 12], 'A Acrópole, depois Santorini e Mykonos de barco.'),
  d('eu_croacia', 'Dubrovnik e a costa da Croácia', 'HR', 'europa', 6000, 900, [7, 10], 'Muralhas sobre o Adriático e ilhas de água transparente.', { desde: 1996 }),
  d('eu_moscou', 'Moscou e São Petersburgo', 'RU', 'europa', 6600, 850, [8, 10], 'A Praça Vermelha, o Hermitage e o trem noturno entre as duas.'),
  d('eu_escandinavia', 'Fiordes da Noruega', 'NO', 'europa', 6600, 1700, [7, 10], 'Paredões de pedra sobre a água e, no verão, sol à meia-noite.'),
  d('eu_islandia', 'Islândia', 'IS', 'europa', 7200, 1700, [7, 10], 'Gêiser, geleira, cachoeira e, no inverno, a aurora.', { desde: 1990 }),
  d('eu_kiev', 'Kiev e Lviv', 'UA', 'europa', 6000, 550, [5, 7], 'Cúpulas douradas, o mosteiro das cavernas e cafés antigos.', { desde: 1992 }),
  /* ------------------------------------------------------------ África */
  d('af_marrakech', 'Marrakech e o deserto', 'MA', 'africa', 6200, 650, [6, 8], 'A praça que vira circo à noite, o labirinto do mercado e uma noite nas dunas.'),
  d('af_cairo', 'Cairo e o Nilo', 'EG', 'africa', 6800, 700, [7, 10], 'As pirâmides, a esfinge e um barco entre os templos.'),
  d('af_cidade_cabo', 'Cidade do Cabo', 'ZA', 'africa', 6400, 800, [7, 10], 'A montanha da Mesa, os pinguins, os vinhedos e a ilha de Mandela.'),
  d('af_kruger', 'Parque Kruger', 'ZA', 'africa', 6600, 900, [5, 8], 'Safári de carro aberto: leão, elefante, girafa ao amanhecer.'),
  d('af_serengeti', 'Serengeti e Zanzibar', 'TZ', 'africa', 8200, 1300, [8, 12], 'A grande migração na savana e, depois, o mar da ilha das especiarias.'),
  d('af_quenia', 'Quênia', 'KE', 'africa', 7800, 1100, [7, 10], 'Masai Mara: o safári dos documentários.'),
  d('af_luanda', 'Luanda', 'AO', 'africa', 6800, 900, [5, 7], 'A baía, a ilha e o português com outra música.', { desde: 2003 }),
  d('af_cabo_verde', 'Cabo Verde', 'CV', 'africa', 5600, 600, [6, 8], 'Ilhas de vulcão e de morna, a meio caminho da Europa.', { desde: 1976 }),
  d('af_mocambique', 'Moçambique', 'MZ', 'africa', 7200, 700, [7, 10], 'Praias do Índico, camarão e o arquipélago de Bazaruto.', { desde: 1993 }),
  d('af_tunisia', 'Tunísia', 'TN', 'africa', 6200, 550, [6, 8], 'As ruínas de Cartago, a vila azul e branca e o Saara.'),
  d('af_kigali', 'Ruanda e os gorilas', 'RW', 'africa', 8400, 1400, [6, 8], 'Uma hora, na montanha, diante de uma família de gorilas.', { desde: 1980 }),
  /* ------------------------------------------------------------ Ásia */
  d('as_toquio', 'Tóquio', 'JP', 'asia', 9600, 1100, [8, 12], 'Neon, trem-bala, templo no meio dos prédios e sushi de esteira.'),
  d('as_pequim', 'Pequim e a Grande Muralha', 'CN', 'asia', 9400, 750, [8, 10], 'A Cidade Proibida, a muralha e o pato laqueado.'),
  d('as_hong_kong', 'Hong Kong', 'HK', 'asia', 9200, 1000, [5, 7], 'Arranha-céus na beira da baía e comida de rua.'),
  d('as_bangkok', 'Tailândia', 'TH', 'asia', 8400, 550, [10, 14], 'Templos dourados em Bangkok, depois praia em Phuket.', { desde: 1975 }),
  d('as_bali', 'Bali', 'ID', 'asia', 9400, 600, [10, 14], 'Terraços de arroz, templos na beira do mar e surfe.', { desde: 1975 }),
  d('as_vietna', 'Vietnã', 'VN', 'asia', 9000, 450, [10, 14], 'A baía de Ha Long, as lanternas de Hoi An e o café com leite condensado.'),
  d('as_camboja', 'Angkor', 'KH', 'asia', 9000, 450, [5, 7], 'Templos engolidos pela floresta, ao nascer do sol.'),
  d('as_india', 'Índia: o Triângulo Dourado', 'IN', 'asia', 8600, 500, [10, 14], 'Délhi, o Taj Mahal em Agra e os palácios de Jaipur.'),
  d('as_varanasi', 'Varanasi', 'IN', 'asia', 8600, 400, [5, 8], 'As escadarias do Ganges, o fogo e a oração ao amanhecer.', { fe: 'hindu' }),
  d('as_nepal', 'Nepal', 'NP', 'asia', 9200, 420, [10, 15], 'Katmandu e a trilha que leva à vista do Everest.', { desde: 1955 }),
  d('as_jerusalem', 'Jerusalém e a Terra Santa', 'IL', 'asia', 7200, 900, [7, 10], 'O Muro, o Santo Sepulcro, a Esplanada: três fés na mesma cidade.', { fe: 'cristã, judaica e muçulmana', desde: 1949 }),
  d('as_beirute', 'Beirute e o Líbano', 'LB', 'asia', 7000, 700, [6, 8], 'A terra de onde veio o avô de muito brasileiro: mar, montanha e mesa farta.'),
  d('as_petra', 'Petra e o mar Morto', 'JO', 'asia', 7200, 750, [6, 8], 'A cidade esculpida na pedra rosa e a água em que ninguém afunda.'),
  d('as_dubai', 'Dubai', 'AE', 'asia', 7000, 1300, [5, 7], 'O prédio mais alto do mundo, shopping com pista de esqui e deserto.', { desde: 2000 }),
  d('as_seul', 'Seul', 'KR', 'asia', 9600, 850, [7, 10], 'Palácios, mercados de madrugada e a música que tomou o mundo.', { desde: 1988 }),
  d('as_singapura', 'Singapura', 'SG', 'asia', 9400, 1100, [4, 6], 'A cidade-jardim: tudo limpo, tudo caro, tudo funcionando.', { desde: 1970 }),
  d('as_maldivas', 'Maldivas', 'MV', 'asia', 10500, 2600, [6, 8], 'Bangalô sobre a água e nada para fazer.', { desde: 1980 }),
  d('as_damasco', 'Damasco e Alepo', 'SY', 'asia', 7000, 500, [6, 8], 'A mesquita dos Omíadas, o mercado coberto e a cidadela.'),
  /* ------------------------------------------------------------ Oceania */
  d('oc_sydney', 'Sydney', 'AU', 'oceania', 10500, 1100, [10, 14], 'A ópera, a ponte, a praia de Bondi e o coala.'),
  d('oc_barreira', 'Grande Barreira de Corais', 'AU', 'oceania', 11500, 1200, [8, 12], 'Mergulho no maior recife do mundo.'),
  d('oc_outback', 'Uluru e o deserto australiano', 'AU', 'oceania', 11500, 1100, [8, 10], 'A pedra vermelha no meio do nada, ao pôr do sol.'),
  d('oc_nova_zelandia', 'Nova Zelândia', 'NZ', 'oceania', 11000, 1100, [12, 16], 'Fiordes, vulcões, ovelhas e a estrada mais bonita do mundo.'),
  d('oc_fiji', 'Fiji', 'FJ', 'oceania', 12500, 1300, [8, 10], 'Ilhas de coral e gente que sorri para todo mundo.', { desde: 1970 }),
  d('oc_polinesia', 'Taiti e Bora Bora', 'PF', 'oceania', 13000, 2400, [8, 10], 'A lagoa azul-turquesa dos cartões-postais.', { desde: 1965 })
];
export const destino57 = (id: string) => DESTINOS57.find(x => x.id === id);

/** Para quem mora fora do Brasil: os destinos dentro do próprio país, sem nome próprio (o jogo não tem o mapa de cada país). */
export const EM_CASA57: readonly { id: string; nome: string; passagem: number; diaria: number; dias: number[]; descricao: string }[] = [
  { id: 'casa_litoral', nome: 'o litoral do país', passagem: 500, diaria: 380, dias: [4, 7], descricao: 'Uma semana de praia, sem passaporte.' },
  { id: 'casa_montanha', nome: 'as montanhas', passagem: 450, diaria: 380, dias: [3, 5], descricao: 'Frio, trilha e lareira.' },
  { id: 'casa_capital', nome: 'a capital', passagem: 400, diaria: 450, dias: [2, 4], descricao: 'Os museus, os monumentos e a rua de que todo mundo fala.' },
  { id: 'casa_interior', nome: 'o interior', passagem: 300, diaria: 260, dias: [3, 5], descricao: 'Cidade pequena, comida de fazenda, silêncio.' },
  { id: 'casa_historica', nome: 'uma cidade histórica', passagem: 350, diaria: 320, dias: [2, 4], descricao: 'Ruas antigas e a história do país contada em pedra.' },
  { id: 'casa_parque', nome: 'um parque nacional', passagem: 450, diaria: 300, dias: [3, 6], descricao: 'Mato, bicho e céu.' },
  { id: 'casa_lago', nome: 'uma casa à beira do lago', passagem: 300, diaria: 340, dias: [3, 7], descricao: 'Barco, peixe e nada marcado.' },
  { id: 'casa_vizinha', nome: 'a cidade grande mais perto', passagem: 200, diaria: 380, dias: [2, 3], descricao: 'Um fim de semana de restaurante e de vitrine.' },
  { id: 'casa_santuario', nome: 'o santuário do país', passagem: 300, diaria: 220, dias: [2, 3], descricao: 'O lugar para onde o país vai pedir e agradecer.' }
];

export interface Fechado57 { paises: string[] | 'fora'; de: number; ate?: number; motivo: string }
/** Quando não se entra: a guerra, o regime fechado, a pandemia. `ate` é o último ano fechado (sem `ate`: sem data para reabrir). */
export const FECHADOS57: readonly Fechado57[] = [
  { paises: ['ES'], de: 1936, ate: 1939, motivo: 'a guerra civil espanhola' },
  { paises: ['FR', 'GB', 'IT', 'DE', 'NL', 'AT', 'CZ', 'HU', 'PL', 'GR', 'HR', 'RU', 'NO', 'JP', 'CN', 'HK', 'SG', 'UA', 'TN', 'EG', 'MA'], de: 1939, ate: 1945, motivo: 'a Segunda Guerra Mundial' },
  { paises: ['RU', 'UA'], de: 1946, ate: 1955, motivo: 'a União Soviética fechada a turistas' },
  { paises: ['CN'], de: 1949, ate: 1977, motivo: 'a China fechada a turistas' },
  { paises: ['VN'], de: 1955, ate: 1990, motivo: 'a guerra do Vietnã e os anos de isolamento que vieram depois' },
  { paises: ['KH'], de: 1970, ate: 1992, motivo: 'a guerra e o regime do Khmer Vermelho' },
  { paises: ['LB'], de: 1975, ate: 1990, motivo: 'a guerra civil do Líbano' },
  { paises: ['HR'], de: 1991, ate: 1995, motivo: 'a guerra da Iugoslávia' },
  { paises: ['RW'], de: 1990, ate: 1995, motivo: 'a guerra e o genocídio em Ruanda' },
  { paises: ['AO'], de: 1975, ate: 2002, motivo: 'a guerra civil de Angola' },
  { paises: ['MZ'], de: 1977, ate: 1992, motivo: 'a guerra civil de Moçambique' },
  { paises: ['SY'], de: 2011, motivo: 'a guerra da Síria' },
  { paises: ['UA'], de: 2022, motivo: 'a guerra na Ucrânia' },
  { paises: 'fora', de: 2020, ate: 2020, motivo: 'a pandemia: as fronteiras fechadas' }
];

/** Os países que pedem visto de quem tem passaporte brasileiro (o jogo usa a regra para todos, por simplicidade). */
/** `ate`: o último ano em que o país pediu visto de turista (a China dispensa desde junho de 2025; o jogo dispensa de 2025 em diante). */
export const VISTO57: Record<string, { custo: number; anos: number; ate?: number }> = {
  US: { custo: 950, anos: 10 }, CA: { custo: 600, anos: 10 }, AU: { custo: 700, anos: 3 }, CN: { custo: 700, anos: 5, ate: 2024 }, IN: { custo: 400, anos: 5 }, CU: { custo: 200, anos: 1 }
};

/** O nome de cada país do catálogo (para a lista e para o aviso de destino fechado). */
export const NOME_PAIS57: Record<string, string> = {
  BR: 'Brasil', AR: 'Argentina', UY: 'Uruguai', CL: 'Chile', PE: 'Peru', BO: 'Bolívia', CO: 'Colômbia', EC: 'Equador', PY: 'Paraguai', VE: 'Venezuela',
  US: 'Estados Unidos', CA: 'Canadá', MX: 'México', CU: 'Cuba', DO: 'República Dominicana', CR: 'Costa Rica',
  PT: 'Portugal', ES: 'Espanha', FR: 'França', GB: 'Reino Unido', IE: 'Irlanda', IT: 'Itália', NL: 'Países Baixos', DE: 'Alemanha', CH: 'Suíça', AT: 'Áustria', CZ: 'Tchéquia', HU: 'Hungria', PL: 'Polônia', GR: 'Grécia', HR: 'Croácia', RU: 'Rússia', NO: 'Noruega', IS: 'Islândia', UA: 'Ucrânia',
  MA: 'Marrocos', EG: 'Egito', ZA: 'África do Sul', TZ: 'Tanzânia', KE: 'Quênia', AO: 'Angola', CV: 'Cabo Verde', MZ: 'Moçambique', TN: 'Tunísia', RW: 'Ruanda',
  JP: 'Japão', CN: 'China', HK: 'Hong Kong', TH: 'Tailândia', ID: 'Indonésia', VN: 'Vietnã', KH: 'Camboja', IN: 'Índia', NP: 'Nepal', IL: 'Israel', LB: 'Líbano', JO: 'Jordânia', AE: 'Emirados Árabes Unidos', KR: 'Coreia do Sul', SG: 'Singapura', MV: 'Maldivas', SY: 'Síria',
  AU: 'Austrália', NZ: 'Nova Zelândia', FJ: 'Fiji', PF: 'Polinésia Francesa'
};
export const nomeDoPais57 = (iso: string) => NOME_PAIS57[iso] ?? iso;
