/**
 * VIDA 73 — MAIS DESENHOS E MAIS PROJETOS DE TATUAGEM. O que as pessoas marcam na pele e ainda não havia: a família, a
 * música, o esporte, o ofício, o Brasil de todo dia e os bichos de casa. Arte em `ui/avatar/tatuagens73`. Puro.
 */
import type { DesenhoDeTatuagem, ModeloDeComposicao, TamanhoDeTatuagem } from './tatuagens';

const T = (...xs: TamanhoDeTatuagem[]) => xs;
const d = (x: Omit<DesenhoDeTatuagem, 'tamanho'>): DesenhoDeTatuagem => ({ ...x, tamanho: x.tamanhos[Math.min(1, x.tamanhos.length - 1)] });

export const DESENHOS_73: readonly DesenhoDeTatuagem[] = [
  /* família e afeto */
  d({ id: 'digitais_em_coracao', nome: 'Digitais em coração', estilo: 'minimalista', tamanhos: T(1, 2), descricao: 'Duas impressões digitais, a sua e a de quem você ama, que juntas fazem um coração.' }),
  d({ id: 'elefanta_e_filhote', nome: 'Elefanta e filhote', estilo: 'fine_line', tema: 'animais', tamanhos: T(1, 2, 3), proporcao: 1.5, descricao: 'A mãe na frente e o filhote atrás, segurando o rabo dela com a tromba.' }),
  d({ id: 'coracao_com_nome', nome: 'Coração com nome', estilo: 'tradicional', tamanhos: T(1, 2, 3), colorida: true, proporcao: 1.25, texto: 'nome', descricao: 'O coração vermelho atravessado pela faixa com o nome de quem você ama.' }),
  d({ id: 'arvore_de_coracoes', nome: 'Árvore da família', estilo: 'simbolica', tema: 'natureza', tamanhos: T(2, 3), colorida: true, descricao: 'A árvore em que cada folha é um coração: uma para cada pessoa da casa.' }),
  d({ id: 'baloes_soltos', nome: 'Balões soltos', estilo: 'fine_line', tamanhos: T(1, 2), colorida: true, proporcao: 0.7, descricao: 'Três balões presos por um laço só, subindo.' }),
  d({ id: 'barco_de_papel', nome: 'Barco de papel', estilo: 'minimalista', tamanhos: T(1, 2), colorida: true, proporcao: 1.2, descricao: 'O barquinho dobrado em papel, em cima de duas ondas.' }),
  /* música */
  d({ id: 'violao_florido', nome: 'Violão florido', estilo: 'neotradicional', tamanhos: T(2, 3), colorida: true, proporcao: 0.55, descricao: 'O violão de pé, com flores saindo da boca.' }),
  d({ id: 'disco_de_vinil', nome: 'Disco de vinil', estilo: 'tradicional', tamanhos: T(1, 2, 3), colorida: true, descricao: 'O disco preto com o selo colorido e a agulha encostada.' }),
  d({ id: 'fita_cassete', nome: 'Fita cassete', estilo: 'tradicional', tamanhos: T(1, 2, 3), colorida: true, proporcao: 1.5, texto: 'nome', descricao: 'A fita com a etiqueta escrita à mão: você escolhe o que está gravado.' }),
  d({ id: 'fone_e_batida', nome: 'Fone e batida', estilo: 'minimalista', tamanhos: T(1, 2), proporcao: 1.1, descricao: 'O fone de ouvido, com a onda do som passando no meio.' }),
  d({ id: 'pandeiro', nome: 'Pandeiro', estilo: 'tradicional', tamanhos: T(1, 2, 3), colorida: true, descricao: 'O pandeiro com as platinelas e duas fitas penduradas.' }),
  d({ id: 'sanfona', nome: 'Sanfona', estilo: 'tradicional', tamanhos: T(2, 3), colorida: true, proporcao: 1.35, descricao: 'A sanfona aberta, o teclado de um lado e os baixos do outro.' }),
  /* esporte */
  d({ id: 'bola_de_basquete', nome: 'Bola na cesta', estilo: 'tradicional', tamanhos: T(1, 2, 3), colorida: true, proporcao: 0.8, descricao: 'A bola laranja caindo na rede.' }),
  d({ id: 'luvas_de_boxe', nome: 'Luvas de boxe', estilo: 'tradicional', tamanhos: T(1, 2, 3), colorida: true, proporcao: 1.1, descricao: 'O par de luvas vermelhas penduradas pelo cadarço.' }),
  d({ id: 'prancha_e_onda', nome: 'Prancha e onda', estilo: 'fine_line', tamanhos: T(1, 2, 3), colorida: true, proporcao: 0.7, descricao: 'A prancha fincada de pé, a onda quebrando atrás e o sol.' }),
  d({ id: 'skate_de_rua', nome: 'Skate', estilo: 'neotradicional', tamanhos: T(1, 2, 3), colorida: true, proporcao: 2.4, descricao: 'O skate visto de lado, com as rodas coloridas e a lixa gasta.' }),
  d({ id: 'medalha_no_peito', nome: 'Medalha', estilo: 'simbolica', tamanhos: T(1, 2), colorida: true, proporcao: 0.65, texto: 'numero', descricao: 'A medalha na fita, com o ano que você escolher.' }),
  /* ofício */
  d({ id: 'estetoscopio_coracao', nome: 'Estetoscópio e coração', estilo: 'fine_line', tamanhos: T(1, 2), colorida: true, descricao: 'O estetoscópio dobrado em coração.' }),
  d({ id: 'pistao_e_chaves', nome: 'Pistão e chaves', estilo: 'tradicional', tamanhos: T(2, 3), descricao: 'O pistão de pé e duas chaves de boca cruzadas atrás.' }),
  d({ id: 'camera_antiga', nome: 'Câmera antiga', estilo: 'tradicional', tamanhos: T(1, 2, 3), colorida: true, proporcao: 1.3, descricao: 'A câmera de filme, com a lente grande e o disparador.' }),
  d({ id: 'tesoura_e_linha', nome: 'Tesoura e linha', estilo: 'fine_line', tamanhos: T(1, 2, 3), colorida: true, proporcao: 0.7, descricao: 'A tesoura de costura aberta e a linha que passa pela agulha.' }),
  d({ id: 'claquete', nome: 'Claquete', estilo: 'tradicional', tamanhos: T(1, 2), proporcao: 1.15, descricao: 'A claquete aberta, pronta para a próxima cena.' }),
  d({ id: 'livro_que_voa', nome: 'Livro que voa', estilo: 'conceitual', tamanhos: T(1, 2, 3), proporcao: 1.1, descricao: 'O livro aberto e as páginas que viram pássaros.' }),
  d({ id: 'caminhao_na_estrada', nome: 'Caminhão na estrada', estilo: 'neotradicional', tamanhos: T(2, 3), colorida: true, proporcao: 1.5, descricao: 'O caminhão de frente para o sol, com a carga amarrada e a estrada embaixo.' }),
  d({ id: 'cafe_e_ramo', nome: 'Ramo de café', estilo: 'floral', tema: 'natureza', tamanhos: T(1, 2, 3), colorida: true, proporcao: 0.7, descricao: 'O galho do cafeeiro com os grãos vermelhos entre as folhas.' }),
  /* o Brasil de todo dia */
  d({ id: 'fitas_do_bonfim', nome: 'Fitas do Bonfim', estilo: 'simbolica', tamanhos: T(1, 2), colorida: true, proporcao: 1.2, descricao: 'Quatro fitas coloridas amarradas na grade, balançando no vento.' }),
  d({ id: 'calcadao_em_ondas', nome: 'Calçadão em ondas', estilo: 'ornamental', tamanhos: T(1, 2), proporcao: 3.2, faixa: true, regioes: ['biceps', 'antebraco', 'coxa', 'panturrilha', 'canela', 'pulso', 'tornozelo'], descricao: 'A faixa com as ondas pretas e brancas do calçadão, dando a volta.' }),
  d({ id: 'mandacaru_em_flor', nome: 'Mandacaru em flor', estilo: 'neotradicional', tema: 'natureza', tamanhos: T(1, 2, 3), colorida: true, proporcao: 0.8, descricao: 'O mandacaru florido, com o sol do sertão atrás.' }),
  d({ id: 'araucaria', nome: 'Araucária', estilo: 'blackwork', tema: 'natureza', tamanhos: T(1, 2, 3), proporcao: 0.8, descricao: 'O pinheiro do Sul, de copa em taça, em preto sólido.' }),
  d({ id: 'bandeirinhas_de_festa', nome: 'Bandeirinhas de festa', estilo: 'tradicional', tamanhos: T(1, 2, 3), colorida: true, proporcao: 1.8, descricao: 'Dois varais de bandeirinhas e um balão de papel no meio.' }),
  d({ id: 'figa', nome: 'Figa', estilo: 'simbolica', tamanhos: T(1, 2), proporcao: 0.65, descricao: 'A mão fechada, com o polegar entre os dedos: contra o mau-olhado.' }),
  d({ id: 'lampiao_a_gas', nome: 'Lampião', estilo: 'tradicional', tamanhos: T(1, 2, 3), colorida: true, proporcao: 0.65, descricao: 'O lampião de querosene aceso, com a alça de arame.' }),
  /* natureza e bichos */
  d({ id: 'dente_de_leao', nome: 'Dente-de-leão ao vento', estilo: 'fine_line', tema: 'natureza', tamanhos: T(1, 2, 3), proporcao: 0.9, descricao: 'A flor de um sopro só, e as sementes que já foram.' }),
  d({ id: 'hibisco', nome: 'Hibisco', estilo: 'floral', tema: 'natureza', tamanhos: T(1, 2, 3), colorida: true, descricao: 'A flor aberta de cinco pétalas, com o miolo comprido.' }),
  d({ id: 'trevo_de_quatro_folhas', nome: 'Trevo de quatro folhas', estilo: 'minimalista', tema: 'natureza', tamanhos: T(1, 2), colorida: true, proporcao: 0.85, descricao: 'O trevo da sorte, com as quatro folhas em coração.' }),
  d({ id: 'pata_com_coracao', nome: 'Pata com coração', estilo: 'minimalista', tema: 'animais', tamanhos: T(1, 2), colorida: true, descricao: 'A marca da pata, com um coração no lugar da almofada.' }),
  d({ id: 'salsichinha', nome: 'Salsichinha', estilo: 'fine_line', tema: 'animais', tamanhos: T(1, 2), colorida: true, proporcao: 2.1, descricao: 'O cachorro comprido e baixinho, de orelha caída.' }),
  d({ id: 'gato_na_lua', nome: 'Gato na lua', estilo: 'blackwork', tema: 'animais', tamanhos: T(1, 2, 3), proporcao: 0.9, descricao: 'O gato preto sentado na lua minguante, com o rabo pendurado.' }),
  d({ id: 'bem_te_vi', nome: 'Bem-te-vi', estilo: 'neotradicional', tema: 'animais', tamanhos: T(1, 2, 3), colorida: true, proporcao: 1.1, descricao: 'O peito amarelo e a faixa preta no olho, pousado no galho.' }),
  d({ id: 'planetas_em_fila', nome: 'Planetas em fila', estilo: 'minimalista', tema: 'cosmos', tamanhos: T(1, 2, 3), colorida: true, proporcao: 3.4, descricao: 'O Sol e os oito planetas, um atrás do outro, numa linha só.' })
];

const P = (regiao: ModeloDeComposicao['pecas'][number]['regiao'], desenho: string, tamanho: 1 | 2 | 3, lado?: 'e' | 'd') => ({ regiao, desenho, tamanho, ...(lado ? { lado } : {}) });
type Fundo = ModeloDeComposicao['fundo'];
type Tinta = ModeloDeComposicao['cor'];
const REGIOES_DO_TIPO = {
  manga: [['ombro', 2], ['biceps', 3], ['triceps', 3], ['antebraco', 2], ['antebraco_externo', 2]],
  meia_manga: [['ombro', 2], ['biceps', 3], ['triceps', 2]],
  costas: [['costas_alta', 3], ['costas_media', 3], ['costas_baixa', 2]],
  perna: [['coxa', 3], ['joelho', 2], ['canela', 2], ['panturrilha', 3]]
} as const;
const projeto = (tipo: keyof typeof REGIOES_DO_TIPO, id: string, nome: string, fundo: Fundo, cor: Tinta, descricao: string, desenhos: string[]): ModeloDeComposicao =>
  ({ id, nome, tipo, fundo, cor, descricao, pecas: REGIOES_DO_TIPO[tipo].map(([r, t], k) => P(r, desenhos[k], t)) });
const peito = (id: string, nome: string, fundo: Fundo, cor: Tinta, descricao: string, centro: string, lados: string, t: 2 | 3 = 3): ModeloDeComposicao =>
  ({ id, nome, tipo: 'peito', fundo, cor, descricao, pecas: [P('centro_peito', centro, 2), P('peitoral', lados, t, 'e'), P('peitoral', lados, t, 'd')] });

export const MODELOS_73: readonly ModeloDeComposicao[] = [
  projeto('manga', 'manga_da_familia', 'Manga da família', 'nuvens', 'cinza', 'As digitais em coração, a árvore, a elefanta com o filhote, os balões e o barco de papel.', ['digitais_em_coracao', 'arvore_de_coracoes', 'elefanta_e_filhote', 'baloes_soltos', 'barco_de_papel']),
  projeto('manga', 'manga_da_musica', 'Manga da música', 'nenhum', 'colorida', 'O disco, o violão, a sanfona, o fone e o pandeiro.', ['disco_de_vinil', 'violao_florido', 'sanfona', 'fone_e_batida', 'pandeiro']),
  projeto('manga', 'manga_do_sertao', 'Manga do sertão', 'pontilhado', 'colorida', 'O sol e a lua, o mandacaru, a sanfona, o lampião e a ave de rapina em mergulho.', ['sol_e_lua', 'mandacaru_em_flor', 'sanfona', 'lampiao_a_gas', 'aguia_em_mergulho']),
  projeto('manga', 'manga_do_litoral', 'Manga do litoral', 'ondas', 'colorida', 'A tartaruga, a prancha, a onda, o hibisco e o coqueiral.', ['tartaruga_marinha', 'prancha_e_onda', 'onda', 'hibisco', 'ilha']),
  projeto('manga', 'manga_do_sul', 'Manga do Sul', 'folhagem', 'preta', 'A araucária, o cavalo a galope, a coruja, a pinha e as montanhas.', ['araucaria', 'cavalo_galope', 'coruja_realista', 'pinha', 'montanha']),
  projeto('manga', 'manga_do_estradeiro', 'Manga do estradeiro', 'nenhum', 'colorida', 'A bússola, o caminhão, o pistão com as chaves, a estrela náutica e a andorinha.', ['bussola', 'caminhao_na_estrada', 'pistao_e_chaves', 'estrela_nautica', 'andorinha']),
  projeto('manga', 'manga_dos_bichos_de_casa', 'Manga dos bichos de casa', 'folhagem', 'colorida', 'A pata, o gato na lua, o bem-te-vi, o salsichinha e o cachorro em traço fino.', ['pata_com_coracao', 'gato_na_lua', 'bem_te_vi', 'salsichinha', 'cachorro_fine']),
  projeto('manga', 'manga_do_esporte', 'Manga do esporte', 'geometrico', 'colorida', 'A medalha, as luvas, a bola na cesta, o skate e a prancha.', ['medalha_no_peito', 'luvas_de_boxe', 'bola_de_basquete', 'skate_de_rua', 'prancha_e_onda']),
  projeto('manga', 'manga_dos_oficios', 'Manga dos ofícios', 'pontilhado', 'preta', 'A tesoura, a câmera, o pistão, a claquete e o livro que voa.', ['tesoura_e_linha', 'camera_antiga', 'pistao_e_chaves', 'claquete', 'livro_que_voa']),
  projeto('meia_manga', 'meia_da_festa', 'Meia manga de festa junina', 'nenhum', 'colorida', 'As bandeirinhas, a sanfona e o lampião.', ['bandeirinhas_de_festa', 'sanfona', 'lampiao_a_gas']),
  projeto('meia_manga', 'meia_da_sorte_brasileira', 'Meia manga da sorte brasileira', 'pontilhado', 'colorida', 'A figa, o coração com nome e o trevo de quatro folhas.', ['figa', 'coracao_com_nome', 'trevo_de_quatro_folhas']),
  projeto('meia_manga', 'meia_do_cafezal', 'Meia manga do cafezal', 'folhagem', 'colorida', 'O beija-flor, o ramo de café e o hibisco.', ['beija_flor', 'cafe_e_ramo', 'hibisco']),
  projeto('meia_manga', 'meia_do_leitor', 'Meia manga de quem lê', 'nuvens', 'preta', 'O livro que voa, a baleia nas nuvens e o barco de papel.', ['livro_que_voa', 'baleia_nas_nuvens', 'barco_de_papel']),
  projeto('meia_manga', 'meia_anos_80', 'Meia manga anos 80', 'geometrico', 'colorida', 'A fita, o disco e o skate.', ['fita_cassete', 'disco_de_vinil', 'skate_de_rua']),
  projeto('meia_manga', 'meia_do_vento', 'Meia manga ao vento', 'nenhum', 'preta', 'Os pássaros em bando, o dente-de-leão e a pena.', ['passaros_em_bando', 'dente_de_leao', 'pena_fina']),
  peito('peito_do_campeao', 'Peito de campeão', 'nenhum', 'colorida', 'A medalha no meio e as luvas dos lados.', 'medalha_no_peito', 'luvas_de_boxe'),
  peito('peito_da_mata', 'Peito da mata', 'folhagem', 'colorida', 'O ramo de café no meio e um bem-te-vi de cada lado.', 'cafe_e_ramo', 'bem_te_vi'),
  peito('peito_dos_filhos', 'Peito dos filhos', 'nuvens', 'cinza', 'Os balões no meio e a elefanta com o filhote dos dois lados.', 'baloes_soltos', 'elefanta_e_filhote'),
  peito('peito_do_sertao', 'Peito do sertão', 'pontilhado', 'preta', 'O lampião no meio e os mandacarus dos lados.', 'lampiao_a_gas', 'mandacaru_em_flor'),
  projeto('costas', 'costas_da_familia', 'Costas da família', 'folhagem', 'colorida', 'A árvore de corações no alto, a elefanta no meio e o barco na base.', ['arvore_de_coracoes', 'elefanta_e_filhote', 'barco_de_papel']),
  projeto('costas', 'costas_da_estrada', 'Costas da estrada', 'nenhum', 'colorida', 'O caminhão no alto, a bússola no meio e as montanhas na base.', ['caminhao_na_estrada', 'bussola', 'montanha']),
  projeto('costas', 'costas_do_mar', 'Costas do mar', 'ondas', 'colorida', 'A baleia, a tartaruga e a onda.', ['baleia_nas_nuvens', 'tartaruga_marinha', 'onda']),
  projeto('costas', 'costas_do_pinhal', 'Costas do pinhal', 'blackwork', 'preta', 'A araucária, a coruja e o gato na lua.', ['araucaria', 'coruja_realista', 'gato_na_lua']),
  projeto('perna', 'perna_do_som', 'Perna do som', 'nenhum', 'colorida', 'O violão na coxa, o disco no joelho, a fita na canela e a sanfona na panturrilha.', ['violao_florido', 'disco_de_vinil', 'fita_cassete', 'sanfona']),
  projeto('perna', 'perna_praiana', 'Perna praiana', 'ondas', 'colorida', 'A prancha, o hibisco, o dente-de-leão e a tartaruga.', ['prancha_e_onda', 'hibisco', 'dente_de_leao', 'tartaruga_marinha']),
  projeto('perna', 'perna_do_quintal', 'Perna do quintal', 'folhagem', 'colorida', 'O mandacaru, a pata, o ramo de café e o bem-te-vi.', ['mandacaru_em_flor', 'pata_com_coracao', 'cafe_e_ramo', 'bem_te_vi'])
];
