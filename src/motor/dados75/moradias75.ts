/**
 * VIDA 75 · MAIS MORADIAS (dados puros): vinte e quatro tipos de lugares e épocas que faltavam, com descrição e fachada
 * próprias (`ui/v14/fachadas/casas14`, os estilos de nome terminado em 75). Entram no fim da lista de `MORADIAS_REGIONAIS40` e só aparecem onde e quando
 * existem. Preços em reais de 2026 (ESTIMATIVAS); anos, aproximações.
 */
import type { MoradiaRegional40 } from '../dados/moradias40';

const GRANDES = ['metropole', 'metropolitana', 'capital'];
const MENORES = ['polo', 'pequena'];

export const MORADIAS_75: readonly MoradiaRegional40[] = [
  // ----------------------------------------------------------------- Brasil
  { id: 'studio_br', nome: 'apartamento studio', base: 'kitnet', estilo: 'studio75', padrao: 4, quartos: 1, fatorAluguel: 1.05, preco: 310000, condominio: 420, casa: false,
    descricao: 'Vinte e oito metros, um cômodo só e o resto no térreo: lavanderia, mesa de trabalho e academia divididas com o prédio.', desenho: 'uma torre nova e estreita, de janelas largas e varandas pequenas de vidro', onde: { paises: ['BR'], perfis: GRANDES, de: 2012 } },
  { id: 'condominio_br', nome: 'casa em condomínio fechado', base: 'casa_grande', estilo: 'condominio75', padrao: 5, quartos: 4, fatorAluguel: 2.9, preco: 1350000, condominio: 950, casa: true,
    descricao: 'Portaria, rua sem carro passando e criança de bicicleta. A regra do jardim vem num livrinho.', desenho: 'uma casa contemporânea de dois andares, de linhas retas, com garagem e gramado sem muro', onde: { paises: ['BR'], de: 1985 } },
  { id: 'colonial_br', nome: 'casarão colonial', base: 'casa_grande', estilo: 'colonial75', padrao: 4, quartos: 4, fatorAluguel: 1.9, preco: 780000, condominio: 0, casa: true,
    descricao: 'Parede de meio metro, assoalho que range e janelas azuis abertas direto na calçada. Reformar pede licença ao patrimônio.', desenho: 'um casarão branco de dois andares, com janelas e barrado azuis, sem recuo da rua', onde: { paises: ['BR'], ufs: ['MG', 'BA', 'PE', 'MA', 'RJ', 'GO', 'SE', 'AL', 'PB'] } },
  { id: 'modernista_br', nome: 'casa modernista', base: 'casa_3q', estilo: 'modernista75', padrao: 4, quartos: 3, fatorAluguel: 1.7, preco: 890000, condominio: 0, casa: true,
    descricao: 'Laje reta, pilotis finos, cobogó na área de serviço e um jardim que entra pela sala.', desenho: 'uma casa baixa e comprida, de laje reta em balanço e parede de cobogó', onde: { paises: ['BR'], perfis: GRANDES, de: 1950 } },
  { id: 'conteiner_br', nome: 'casa contêiner', base: 'casa_2q', estilo: 'conteiner75', padrao: 3, quartos: 2, fatorAluguel: 0.9, preco: 215000, condominio: 0, casa: true,
    descricao: 'Dois contêineres empilhados, janelas cortadas a maçarico e isolamento caprichado, porque aço no sol não perdoa.', desenho: 'dois contêineres de aço empilhados, um atravessado sobre o outro', onde: { paises: ['BR'], de: 2010 } },
  { id: 'araucaria_br', nome: 'casa de madeira de araucária', base: 'casa_2q', estilo: 'araucaria75', padrao: 2, quartos: 2, fatorAluguel: 0.7, preco: 190000, condominio: 0, casa: true,
    descricao: 'Tábua e mata-junta, lambrequim no beiral e o fogão a lenha no meio da vida: a casa dos imigrantes do Paraná.', desenho: 'uma casa de tábuas verticais coloridas, com lambrequins rendados no beiral', onde: { paises: ['BR'], ufs: ['PR', 'SC'] } },
  { id: 'fazenda_br', nome: 'casa de fazenda antiga', base: 'casa_grande', estilo: 'fazenda75', padrao: 4, quartos: 5, fatorAluguel: 2, preco: 950000, condominio: 0, casa: true,
    descricao: 'Varanda em volta de tudo, porão alto, cozinha maior que muita sala. O café ficou no nome das ruas.', desenho: 'uma casa larga de telhado de quatro águas, com varanda corrida e janelas altas', onde: { paises: ['BR'], ufs: ['SP', 'MG', 'RJ', 'ES', 'GO', 'MS', 'MT'], perfis: MENORES } },
  { id: 'pedra_br', nome: 'casa de pedra da colônia', base: 'casa_3q', estilo: 'pedra75', padrao: 4, quartos: 3, fatorAluguel: 1.4, preco: 560000, condominio: 0, casa: true,
    descricao: 'Basalto empilhado pelos italianos, porão para o vinho e parede que segura o frio lá fora.', desenho: 'uma casa de blocos de pedra escura, com telhado inclinado e porão', onde: { paises: ['BR'], ufs: ['RS'], litoral: false } },
  { id: 'duna_br', nome: 'casa de vila de pescadores', base: 'casa_simples', estilo: 'pescador75', padrao: 2, quartos: 2, fatorAluguel: 0.6, preco: 165000, condominio: 0, casa: true,
    descricao: 'Pequena, colorida, com rede na varanda e areia que volta para dentro toda tarde.', desenho: 'uma casinha colorida de porta e janela, com coqueiro ao lado', onde: { paises: ['BR'], regioes: ['Nordeste'], litoral: true } },
  // ----------------------------------------------------------------- Américas
  { id: 'bangalo_us', nome: 'bangalô californiano', base: 'casa_2q', estilo: 'bangalo75', padrao: 4, quartos: 2, fatorAluguel: 1.9, preco: 1500000, condominio: 0, casa: true,
    descricao: 'Um andar, varanda de colunas grossas e um limoeiro: pequeno, dos anos vinte, e caro como nunca foi.', desenho: 'uma casa térrea de varanda funda, colunas grossas e telhado baixo', onde: { paises: ['US'], ufs: ['CA', 'OR', 'WA', 'AZ'], de: 1910 } },
  { id: 'trailer_us', nome: 'casa móvel', base: 'casa_simples', estilo: 'trailer75', padrao: 2, quartos: 2, fatorAluguel: 0.55, preco: 260000, condominio: 250, casa: true,
    descricao: 'Chegou de caminhão e nunca mais saiu. A casa é sua; o terreno, alugado por mês.', desenho: 'uma casa comprida e baixa de chapa clara, sobre blocos, com uma escadinha na porta', onde: { paises: ['US', 'CA'], de: 1950 } },
  { id: 'vitoriana_us', nome: 'casa vitoriana', base: 'casa_grande', estilo: 'vitoriana75', padrao: 5, quartos: 4, fatorAluguel: 3, preco: 3900000, condominio: 0, casa: true,
    descricao: 'Três andares estreitos na ladeira, madeira pintada em três cores e uma escada para cada dia da semana.', desenho: 'uma casa de madeira de três andares, em tom pastel, colada às vizinhas de outras cores', onde: { paises: ['US'], ufs: ['CA'], perfis: GRANDES } },
  { id: 'patio_mx', nome: 'casa de pátio colonial', base: 'casa_3q', estilo: 'patio75', padrao: 4, quartos: 3, fatorAluguel: 1.2, preco: 640000, condominio: 0, casa: true,
    descricao: 'Da rua, uma parede colorida e um portão. Por dentro, arcos, azulejos e uma fonte no meio de tudo.', desenho: 'uma casa de fachada lisa e colorida, de porta grande de madeira e grades nas janelas', onde: { paises: ['MX', 'CO', 'PE', 'EC', 'GT', 'CU', 'BO', 'NI'] } },
  // ----------------------------------------------------------------- Europa
  { id: 'canal_nl', nome: 'casa de canal', base: 'casa_3q', estilo: 'canal75', padrao: 5, quartos: 3, fatorAluguel: 2.2, preco: 3600000, condominio: 0, casa: true,
    descricao: 'Quatro andares de tijolo escuro em seis metros de frente, com o gancho no alto por onde sobem os móveis.', desenho: 'uma casa alta e estreita de tijolo, com o canal na frente', onde: { paises: ['NL', 'BE'] } },
  { id: 'vermelha_se', nome: 'casa de madeira vermelha', base: 'casa_3q', estilo: 'falu75', padrao: 4, quartos: 3, fatorAluguel: 1.2, preco: 980000, condominio: 0, casa: true,
    descricao: 'Vermelho de mina, cantos brancos e uma sauna que os vizinhos também usam.', desenho: 'uma casa de tábuas vermelhas com molduras brancas e telhado inclinado', onde: { paises: ['SE', 'NO', 'FI'] } },
  { id: 'caiada_gr', nome: 'casa caiada', base: 'casa_2q', estilo: 'caiada75', padrao: 3, quartos: 2, fatorAluguel: 1.1, preco: 720000, condominio: 0, casa: true,
    descricao: 'Cal branca, porta azul e laje para dormir no verão. Repinta-se toda primavera.', desenho: 'uma casa cúbica e branca, de laje reta e porta azul', onde: { paises: ['GR', 'CY', 'MT', 'TN'] } },
  { id: 'pedra_it', nome: 'casa de pedra no campo', base: 'casa_3q', estilo: 'cascina75', padrao: 4, quartos: 3, fatorAluguel: 1.2, preco: 870000, condominio: 0, casa: true,
    descricao: 'Pedra dourada, oliveiras e um telhado que já viu quatro séculos. A internet, nem tanto.', desenho: 'uma casa rústica de pedra clara, de dois andares, com árvores em volta', onde: { paises: ['IT', 'FR', 'ES', 'HR'], perfis: MENORES } },
  { id: 'bloco_leste', nome: 'apartamento em bloco pré-moldado', base: 'apto_2q', estilo: 'plattenbau75', padrao: 2, quartos: 2, fatorAluguel: 0.7, preco: 230000, condominio: 110, casa: false,
    descricao: 'Placas de concreto, corredor comprido, aquecimento central e um parque enorme entre os prédios.', desenho: 'um bloco comprido de nove andares, de placas de concreto iguais', onde: { paises: ['RU', 'PL', 'CZ', 'SK', 'HU', 'RO', 'BG', 'UA', 'RS', 'LT', 'LV', 'EE'], de: 1960 } },
  { id: 'dacha_ru', nome: 'casa de campo de madeira (datcha)', base: 'casa_2q', estilo: 'dacha75', padrao: 2, quartos: 2, fatorAluguel: 0.5, preco: 210000, condominio: 0, casa: true,
    descricao: 'Pepinos na horta, um samovar e molduras entalhadas nas janelas. No inverno, só os corajosos.', desenho: 'uma casa de madeira azul de telhado alto, com molduras brancas nas janelas', onde: { paises: ['RU', 'UA', 'BY', 'EE', 'LV', 'LT'] } },
  // ----------------------------------------------------------------- Ásia, África e Oceania
  { id: 'machiya_jp', nome: 'casa machiya', base: 'casa_2q', estilo: 'machiya75', padrao: 4, quartos: 2, fatorAluguel: 1.3, preco: 820000, condominio: 0, casa: true,
    descricao: 'Madeira escura, ripas na fachada, tatame e um jardim do tamanho de uma mesa no fundo do corredor.', desenho: 'um sobrado estreito de madeira escura ripada, com telhado de telhas cinza', onde: { paises: ['JP'] } },
  { id: 'torre_asia', nome: 'apartamento em torre alta', base: 'apto_3q', estilo: 'torre75', padrao: 4, quartos: 3, fatorAluguel: 1.7, preco: 1150000, condominio: 480, casa: false,
    descricao: 'Trigésimo segundo andar, quatro elevadores e uma cidade inteira de janelas acesas em frente.', desenho: 'uma torre muito alta e clara entre outras iguais', onde: { paises: ['CN', 'KR', 'SG', 'MY', 'TH', 'AE', 'VN', 'ID', 'PH', 'QA'], perfis: GRANDES, de: 1980 } },
  { id: 'riad_ma', nome: 'riad na medina', base: 'casa_3q', estilo: 'riad75', padrao: 4, quartos: 3, fatorAluguel: 1.2, preco: 690000, condominio: 0, casa: true,
    descricao: 'Muro cego na viela; do lado de dentro, laranjeira, mosaico e o céu recortado em quadrado.', desenho: 'uma casa de parede ocre quase sem janelas, com terraço e porta trabalhada', onde: { paises: ['MA', 'DZ', 'EG', 'TN'] } },
  { id: 'chapa_za', nome: 'casa de bairro africana', base: 'casa_2q', estilo: 'bairro75', padrao: 2, quartos: 2, fatorAluguel: 0.55, preco: 175000, condominio: 0, casa: true,
    descricao: 'Bloco pintado, telhado de zinco e um quintal varrido onde a família inteira cabe aos domingos.', desenho: 'uma casa térrea pintada de cor viva, com quintal de terra e uma árvore', onde: { paises: ['ZA', 'AO', 'MZ', 'NG', 'KE', 'GH', 'CV', 'SN', 'TZ', 'UG', 'ZW', 'NA'] } },
  { id: 'queenslander_au', nome: 'casa sobre estacas australiana', base: 'casa_3q', estilo: 'queenslander75', padrao: 4, quartos: 3, fatorAluguel: 1.7, preco: 2100000, condominio: 0, casa: true,
    descricao: 'Madeira pintada, varanda em volta e o chão a dois metros da terra, para o vento passar e as cobras também.', desenho: 'uma casa de madeira clara erguida do chão, com varanda e escada na frente', onde: { paises: ['AU', 'NZ'] } }
];
