/**
 * VIDA 40 · item 12 — AS CASAS DE CADA LUGAR (catálogo puro). Antes, os mesmos treze tipos de moradia, com a
 * mesma descrição e o mesmo desenho, em Manaus, em Gramado, em Lisboa e em Tóquio. Agora, por cima deles, os tipos que
 * só existem em certos lugares e épocas — cada um com descrição e desenho próprios (`ui/v14/fachadas/casas14`, o estilo).
 *
 * `base`: o tipo de sempre que empresta a forma do desenho de miniatura e as regras de casa/prédio. O preço, o aluguel e
 * os quartos são os do tipo regional. `onde`: país, estado, região, porte da cidade, litoral, capital, cidade, anos.
 * Datas: o BNH e as COHABs nascem em 1964–1965; o loft como moradia, nos anos 1990; a palafita, a casa de taipa e o
 * enxaimel existem há muito mais tempo.
 */

import { MORADIAS_75 } from '../dados75/moradias75';

export interface OndeMoradia40 {
  paises?: string[];
  ufs?: string[];
  regioes?: string[];
  perfis?: string[];
  litoral?: boolean;
  capital?: boolean;
  municipios?: string[];
  de?: number;
  ate?: number;
}
export interface MoradiaRegional40 {
  id: string; nome: string; base: string; estilo: string; padrao: number; quartos: number; fatorAluguel: number; preco: number; condominio: number;
  casa: boolean; descricao: string; desenho: string; onde: OndeMoradia40;
}

const GRANDES = ['metropole', 'metropolitana', 'capital'];
const MENORES = ['polo', 'pequena'];

export const MORADIAS_REGIONAIS40: readonly MoradiaRegional40[] = [
  // ----------------------------------------------------------------- Brasil
  { id: 'sobrado_br', nome: 'sobrado', base: 'casa_3q', estilo: 'sobrado', padrao: 3, quartos: 3, fatorAluguel: 1.2, preco: 420000, condominio: 0, casa: true,
    descricao: 'Dois andares no terreno estreito: a sala embaixo, os quartos em cima, a escada no meio.', desenho: 'um sobrado estreito de dois andares, colado no muro do vizinho', onde: { paises: ['BR'] } },
  { id: 'geminada_br', nome: 'casa geminada', base: 'casa_2q', estilo: 'geminada', padrao: 3, quartos: 2, fatorAluguel: 0.85, preco: 260000, condominio: 0, casa: true,
    descricao: 'Parede colada com a casa do lado: o barulho do vizinho vem junto, o preço é menor.', desenho: 'duas casas geminadas, iguais, dividindo a mesma parede', onde: { paises: ['BR'], regioes: ['Sudeste', 'Sul'] } },
  { id: 'vila_br', nome: 'casa de vila', base: 'casa_2q', estilo: 'vila', padrao: 3, quartos: 2, fatorAluguel: 0.95, preco: 330000, condominio: 0, casa: true,
    descricao: 'No corredor de casinhas antigas com portão comum: as crianças brincam na passagem.', desenho: 'uma casinha antiga de vila, com outras iguais em fila e o portão comum', onde: { paises: ['BR'], perfis: GRANDES } },
  { id: 'enxaimel_br', nome: 'casa enxaimel', base: 'casa_3q', estilo: 'enxaimel', padrao: 4, quartos: 3, fatorAluguel: 1.3, preco: 480000, condominio: 0, casa: true,
    descricao: 'A técnica dos imigrantes alemães: a madeira aparente na fachada e o telhado inclinado para a chuva do Sul.', desenho: 'uma casa enxaimel, com as vigas de madeira escura cruzando a parede branca e o telhado alto', onde: { paises: ['BR'], ufs: ['SC', 'RS'], perfis: MENORES } },
  { id: 'chale_br', nome: 'chalé de madeira na serra', base: 'casa_2q', estilo: 'chale', padrao: 4, quartos: 2, fatorAluguel: 1.1, preco: 390000, condominio: 0, casa: true,
    descricao: 'Madeira, lareira e janela para o frio: a casa da serra gaúcha e catarinense.', desenho: 'um chalé de tábuas de madeira, telhado bem inclinado e a chaminé da lareira', onde: { paises: ['BR'], ufs: ['RS', 'SC', 'PR'], litoral: false, perfis: MENORES } },
  { id: 'palafita_br', nome: 'casa de palafita', base: 'casa_simples', estilo: 'palafita', padrao: 1, quartos: 2, fatorAluguel: 0.35, preco: 70000, condominio: 0, casa: true,
    descricao: 'Sobre estacas, na beira do rio: na cheia a água passa por baixo, e a canoa fica amarrada na escada.', desenho: 'uma casa de madeira sobre estacas, com a água do rio embaixo e a canoa na escada', onde: { paises: ['BR'], regioes: ['Norte'], litoral: true } },
  { id: 'praia_br', nome: 'casa de praia', base: 'casa_2q', estilo: 'praia', padrao: 3, quartos: 2, fatorAluguel: 1.05, preco: 360000, condominio: 0, casa: true,
    descricao: 'Varanda larga, chuveiro do lado de fora e areia no chão da sala o ano inteiro.', desenho: 'uma casa branca de varanda larga, com coqueiro e rede', onde: { paises: ['BR'], regioes: ['Nordeste', 'Sudeste', 'Sul'], litoral: true } },
  { id: 'cohab_br', nome: 'apartamento de conjunto habitacional', base: 'apto_2q', estilo: 'cohab', padrao: 2, quartos: 2, fatorAluguel: 0.6, preco: 150000, condominio: 180, casa: false,
    descricao: 'Os prédios iguais do conjunto: financiamento longo, quadra de futebol entre os blocos.', desenho: 'blocos iguais de quatro andares do conjunto habitacional, um atrás do outro', onde: { paises: ['BR'], perfis: GRANDES, de: 1966 } },
  { id: 'predio_antigo_br', nome: 'apartamento em prédio antigo', base: 'apto_1q', estilo: 'antigo', padrao: 3, quartos: 2, fatorAluguel: 0.8, preco: 280000, condominio: 300, casa: false,
    descricao: 'Pé-direito alto, taco no chão, sem elevador e sem garagem — e perto de tudo no centro.', desenho: 'um prédio antigo de três andares, sem elevador, com as janelas altas', onde: { paises: ['BR'], perfis: GRANDES } },
  { id: 'loft_br', nome: 'loft', base: 'apto_1q', estilo: 'loft', padrao: 4, quartos: 1, fatorAluguel: 1.25, preco: 480000, condominio: 600, casa: false,
    descricao: 'Um vão só, pé-direito duplo, tijolo à vista: a fábrica antiga virou casa.', desenho: 'um galpão de tijolo à vista convertido em lofts, com janelões de ferro', onde: { paises: ['BR'], perfis: ['metropole', 'capital'], de: 1990 } },
  { id: 'taipa_br', nome: 'casa de taipa', base: 'casa_simples', estilo: 'taipa', padrao: 1, quartos: 2, fatorAluguel: 0.25, preco: 45000, condominio: 0, casa: true,
    descricao: 'Barro socado na trama de madeira: fresca no calor, frágil na chuva. O sertão de muita gente.', desenho: 'uma casa de taipa, a parede de barro e o telhado baixo', onde: { paises: ['BR'], regioes: ['Nordeste'], perfis: ['pequena'], litoral: false } },
  // ----------------------------------------------------------------- outros países
  { id: 'terraced_gb', nome: 'casa em fileira (terraced house)', base: 'casa_3q', estilo: 'fileira', padrao: 3, quartos: 3, fatorAluguel: 1.15, preco: 450000, condominio: 0, casa: true,
    descricao: 'A rua inteira de casas de tijolo iguais, coladas umas nas outras, cada uma com a sua porta colorida.', desenho: 'casas de tijolo em fileira, coladas, com portas coloridas', onde: { paises: ['GB', 'IE'] } },
  { id: 'suburbio_us', nome: 'casa de subúrbio', base: 'casa_grande', estilo: 'suburbio', padrao: 4, quartos: 3, fatorAluguel: 1.5, preco: 650000, condominio: 0, casa: true,
    descricao: 'Gramado na frente sem muro, garagem para dois carros, a caixa de correio na calçada.', desenho: 'uma casa de madeira clara com gramado aberto, sem muro, e a garagem dupla', onde: { paises: ['US', 'CA', 'AU'] } },
  { id: 'brownstone_us', nome: 'brownstone', base: 'casa_3q', estilo: 'brownstone', padrao: 5, quartos: 3, fatorAluguel: 2.6, preco: 2200000, condominio: 0, casa: true,
    descricao: 'O sobrado de arenito marrom de Nova York, com a escadaria alta até a porta da rua.', desenho: 'um sobrado de pedra marrom, de três andares, com a escadaria alta na frente', onde: { municipios: ['us:nova-york'] } },
  { id: 'haussmann_fr', nome: 'apartamento haussmanniano', base: 'apto_3q', estilo: 'haussmann', padrao: 5, quartos: 2, fatorAluguel: 1.9, preco: 900000, condominio: 500, casa: false,
    descricao: 'Pedra clara, sacadas de ferro e o telhado de ardósia: o prédio do século XIX das cidades francesas.', desenho: 'um prédio de pedra clara de seis andares, sacadas de ferro e a mansarda cinza no alto', onde: { paises: ['FR'], perfis: GRANDES } },
  { id: 'piso_es', nome: 'piso (apartamento espanhol)', base: 'apto_2q', estilo: 'piso', padrao: 3, quartos: 3, fatorAluguel: 1, preco: 300000, condominio: 120, casa: false,
    descricao: 'O apartamento de sempre na Espanha: varandinhas de ferro, persianas e a vida na rua de baixo.', desenho: 'um prédio de varandas pequenas de ferro e persianas de enrolar', onde: { paises: ['ES'] } },
  { id: 't2_pt', nome: 'apartamento T2', base: 'apto_2q', estilo: 'azulejo', padrao: 3, quartos: 2, fatorAluguel: 1, preco: 320000, condominio: 80, casa: false,
    descricao: 'Dois quartos (o "T2" dos anúncios portugueses), fachada de azulejo e marquise de alumínio.', desenho: 'um prédio de fachada de azulejo e marquises', onde: { paises: ['PT'] } },
  { id: 'compacto_jp', nome: 'apartamento compacto', base: 'kitnet', estilo: 'compacto', padrao: 3, quartos: 1, fatorAluguel: 0.75, preco: 210000, condominio: 100, casa: false,
    descricao: 'Tudo cabe: o banheiro de peça única, a cozinha de um metro, a varanda do ar-condicionado.', desenho: 'um prédio estreito e alto de apartamentos pequenos, com as varandas estreitas', onde: { paises: ['JP', 'KR'] } },
  { id: 'chorizo_ar', nome: 'casa chorizo', base: 'casa_2q', estilo: 'chorizo', padrao: 3, quartos: 3, fatorAluguel: 1, preco: 300000, condominio: 0, casa: true,
    descricao: 'A casa comprida de Buenos Aires: os quartos em fila, todos abrindo para o pátio lateral.', desenho: 'uma casa de fachada estreita e alta, com cornija e porta de madeira', onde: { paises: ['AR', 'UY'] } },
  { id: 'altbau_de', nome: 'apartamento em prédio antigo (Altbau)', base: 'apto_2q', estilo: 'altbau', padrao: 4, quartos: 2, fatorAluguel: 1.15, preco: 420000, condominio: 200, casa: false,
    descricao: 'Teto alto com estuque, assoalho de madeira e o aquecimento que estala no inverno.', desenho: 'um prédio antigo de quatro andares, com ornamentos na fachada', onde: { paises: ['DE', 'AT'] } },
  // VIDA 75: mais vinte e quatro (`dados75/moradias75`).
  ...MORADIAS_75
];

export const moradiaRegional40 = (id: string) => MORADIAS_REGIONAIS40.find(m => m.id === id);

/** VIDA 75: a cidade brasileira não traz `litoral` (só os perfis de fora), e a casa de praia e a palafita nunca apareciam.
 *  Aqui, as que têm praia e, no Norte, as de beira de rio. (`pertoDaAgua` serve para a pesca e é larga demais para isto.) */
const BEIRA_DAGUA_BR = new Set(['maceio-al', 'salvador-ba', 'ilheus-ba', 'fortaleza-ce', 'sao-luis-ma', 'joao-pessoa-pb', 'recife-pe', 'jaboatao-dos-guararapes-pe', 'parnaiba-pi', 'natal-rn',
  'aracaju-se', 'vitoria-es', 'vila-velha-es', 'linhares-es', 'rio-de-janeiro-rj', 'niteroi-rj', 'santos-sp', 'florianopolis-sc',
  'manaus-am', 'parintins-am', 'itacoatiara-am', 'tefe-am', 'belem-pa', 'santarem-pa', 'altamira-pa', 'macapa-ap', 'santana-ap', 'oiapoque-ap', 'cruzeiro-do-sul-ac', 'tarauaca-ac', 'porto-velho-ro']);
export const beiraDagua40 = (l: { id: string; litoral?: boolean }): boolean => !!l.litoral || BEIRA_DAGUA_BR.has(l.id);

/** A moradia regional serve para esta cidade e este ano? */
export function serveAqui40(m: MoradiaRegional40, l: { id: string; pais: string; uf: string; regiao?: string; perfil: string; litoral?: boolean; capital?: boolean }, ano: number): boolean {
  const o = m.onde, P = l.pais.toUpperCase();
  if (o.municipios && !o.municipios.includes(l.id)) return false;
  if (o.paises && !o.paises.includes(P)) return false;
  if (o.ufs && !o.ufs.includes(l.uf)) return false;
  if (o.regioes && !o.regioes.includes(l.regiao ?? '')) return false;
  if (o.perfis && !o.perfis.includes(l.perfil)) return false;
  if (o.litoral !== undefined && beiraDagua40(l) !== o.litoral) return false;
  if (o.capital !== undefined && !!l.capital !== o.capital) return false;
  if (o.de !== undefined && ano < o.de) return false;
  if (o.ate !== undefined && ano > o.ate) return false;
  return true;
}
