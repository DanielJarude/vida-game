/**
 * VIDA 75 · MAIS ROUPAS (dados puros). Trinta e seis peças que faltavam, cada uma com o desenho próprio (`ui/avatar/pecas75`):
 * o que a feira vende, o que o inverno pede, o que a festa e a praia usam. Preços em reais de 2026 (ESTIMATIVAS).
 */
import type { ItemEstilo } from '../dados/estilo';

export const ITENS_ESTILO_75: readonly ItemEstilo[] = [
  // De cima
  { id: 'guayabera', nome: 'Guayabera', categoria: 'roupa', lugar: 'tronco', preco: 239, nivel: 3, estilos: ['tradicional', 'elegante', 'vintage'], ocasioes: ['dia', 'encontro', 'evento'], descricao: 'Camisa caribenha de linho, reta, com quatro bolsos: usa-se para fora da calça até em casamento.' },
  { id: 'camisa_jeans', nome: 'Camisa jeans', categoria: 'roupa', lugar: 'tronco', preco: 169, nivel: 2, estilos: ['casual', 'vintage', 'regional'], ocasioes: ['dia', 'encontro'], descricao: 'Denim leve, dois bolsos no peito, botão de pressão.' },
  { id: 'camisa_gola_mandarim', nome: 'Camisa de gola padre', categoria: 'roupa', lugar: 'tronco', preco: 189, nivel: 3, estilos: ['minimalista', 'elegante', 'alternativo'], ocasioes: ['trabalho', 'encontro', 'dia'], descricao: 'Sem colarinho: uma tira de tecido em pé e os botões até o meio do peito.' },
  { id: 'blusa_gola_alta', nome: 'Blusa de gola alta', categoria: 'roupa', lugar: 'tronco', preco: 139, nivel: 2, estilos: ['minimalista', 'elegante', 'vintage'], ocasioes: ['trabalho', 'encontro', 'evento'], descricao: 'Malha canelada fina, justa, que sobe até o queixo.' },
  { id: 'sueter_natalino', nome: 'Suéter de losangos', categoria: 'roupa', lugar: 'tronco', preco: 199, nivel: 2, estilos: ['tradicional', 'vintage'], ocasioes: ['dia', 'evento'], descricao: 'Tricô com losangos coloridos no peito: o frio e a foto de família.' },
  { id: 'camiseta_futebol_retro', nome: 'Camisa de futebol retrô', categoria: 'roupa', lugar: 'tronco', preco: 249, nivel: 3, estilos: ['vintage', 'streetwear', 'esportivo'], ocasioes: ['dia', 'festa'], descricao: 'Algodão grosso, gola polo e nenhum patrocínio: a camisa dos anos setenta.' },
  { id: 'camisa_bowling', nome: 'Camisa de boliche', categoria: 'roupa', lugar: 'tronco', preco: 179, nivel: 2, estilos: ['vintage', 'alternativo', 'rock'], ocasioes: ['dia', 'festa'], descricao: 'Reta, manga larga, duas cores e o colarinho aberto.' },
  { id: 'regata_basquete', nome: 'Regata de basquete', categoria: 'roupa', lugar: 'tronco', preco: 189, nivel: 2, estilos: ['hiphop', 'streetwear', 'esportivo'], ocasioes: ['dia', 'esporte', 'festa'], descricao: 'Tela furadinha, cava larga e comprimento de quem é mais alto que você.' },
  { id: 'blusa_babado', nome: 'Blusa rendada de manga bufante', categoria: 'roupa', lugar: 'tronco', preco: 219, nivel: 3, estilos: ['elegante', 'vintage', 'tradicional'], ocasioes: ['encontro', 'evento'], descricao: 'Laise branca, manga cheia presa no punho, decote em V.' },
  { id: 'camiseta_uv', nome: 'Camiseta de proteção solar', categoria: 'roupa', lugar: 'tronco', preco: 119, nivel: 2, estilos: ['esportivo'], ocasioes: ['esporte', 'dia'], descricao: 'Manga longa colada ao corpo, seca em minutos: surfe, corrida e pescaria.' },
  // De baixo
  { id: 'calca_linho', nome: 'Calça de linho', categoria: 'roupa', lugar: 'pernas', preco: 219, nivel: 3, estilos: ['elegante', 'minimalista', 'casual'], ocasioes: ['dia', 'encontro', 'evento'], descricao: 'Larga, clara, com cordão na cintura: amassa, e é assim mesmo.' },
  { id: 'calca_veludo', nome: 'Calça de veludo cotelê', categoria: 'roupa', lugar: 'pernas', preco: 199, nivel: 2, estilos: ['vintage', 'alternativo', 'tradicional'], ocasioes: ['dia', 'estudo', 'trabalho'], descricao: 'Cotelê grosso em cor de outono, perna reta, barra dobrada.' },
  { id: 'calca_couro', nome: 'Calça de couro', categoria: 'roupa', lugar: 'pernas', preco: 690, nivel: 4, estilos: ['rock', 'punk'], ocasioes: ['festa', 'evento'], descricao: 'Justa e preta. Range ao sentar, e ninguém reclama.' },
  { id: 'jeans_rasgado', nome: 'Jeans rasgado', categoria: 'roupa', lugar: 'pernas', preco: 179, nivel: 2, estilos: ['streetwear', 'rock', 'urbano'], ocasioes: ['dia', 'festa'], descricao: 'Joelho aberto de fábrica. Alguém da família vai oferecer uma linha.' },
  { id: 'calca_xadrez', nome: 'Calça xadrez', categoria: 'roupa', lugar: 'pernas', preco: 189, nivel: 2, estilos: ['punk', 'alternativo', 'vintage'], ocasioes: ['dia', 'festa', 'estudo'], descricao: 'Xadrez miúdo, perna de cenoura, passadores para um cinto largo.' },
  { id: 'saia_envelope', nome: 'Saia envelope estampada', categoria: 'roupa', lugar: 'pernas', preco: 149, nivel: 2, estilos: ['casual', 'afro', 'regional'], ocasioes: ['dia', 'encontro'], descricao: 'Um pano só, amarrado do lado, com flores grandes.' },
  { id: 'short_praia', nome: 'Short curto de praia', categoria: 'roupa', lugar: 'pernas', preco: 99, nivel: 1, estilos: ['casual', 'esportivo'], ocasioes: ['dia', 'esporte'], descricao: 'Acima do joelho, cordão na frente e listra dos lados.' },
  { id: 'saia_kilt', nome: 'Kilt', categoria: 'roupa', lugar: 'pernas', preco: 890, nivel: 4, estilos: ['tradicional', 'punk'], ocasioes: ['evento', 'festa'], descricao: 'Lã xadrez em pregas até o joelho: das Terras Altas ao show de punk.' },
  // Inteiras
  { id: 'vestido_envelope', nome: 'Vestido envelope', categoria: 'roupa', lugar: 'corpo', preco: 289, nivel: 3, estilos: ['elegante', 'social', 'casual'], ocasioes: ['trabalho', 'encontro', 'evento'], descricao: 'Transpassado na frente, amarrado na cintura: serve de escritório a jantar.' },
  { id: 'vestido_camisa', nome: 'Vestido chemise', categoria: 'roupa', lugar: 'corpo', preco: 259, nivel: 3, estilos: ['minimalista', 'casual', 'social'], ocasioes: ['trabalho', 'dia'], descricao: 'Uma camisa que não parou no quadril, com cinto do mesmo tecido.' },
  { id: 'vestido_junino', nome: 'Vestido de festa junina', categoria: 'roupa', lugar: 'corpo', preco: 149, nivel: 1, estilos: ['regional', 'tradicional'], ocasioes: ['festa'], descricao: 'Xadrez, rodado, com babado. Pede trança, fogueira e quentão.' },
  { id: 'vestido_poa', nome: 'Vestido rodado de cintura marcada', categoria: 'roupa', lugar: 'corpo', preco: 249, nivel: 2, estilos: ['vintage', 'elegante'], ocasioes: ['festa', 'encontro', 'dia'], descricao: 'Saia ampla, cinto fino e a silhueta dos anos cinquenta.' },
  { id: 'terno_linho', nome: 'Terno de linho claro', categoria: 'roupa', lugar: 'corpo', preco: 1290, nivel: 4, estilos: ['elegante', 'social'], ocasioes: ['evento', 'encontro'], descricao: 'O terno do casamento na praia: areia por fora, sem forro por dentro.' },
  { id: 'terno_tres_pecas', nome: 'Terno de três peças', categoria: 'roupa', lugar: 'corpo', preco: 1890, nivel: 4, estilos: ['social', 'elegante', 'vintage'], ocasioes: ['trabalho', 'evento'], descricao: 'Paletó, calça e colete de lã fria, com lenço no bolso.' },
  // Por cima
  { id: 'poncho_la', nome: 'Poncho de lã', categoria: 'roupa', lugar: 'casaco', preco: 320, nivel: 3, estilos: ['regional', 'tradicional'], ocasioes: ['dia', 'evento'], descricao: 'Lã de ovelha até o joelho: o frio da campanha não entra.' },
  { id: 'jaqueta_varsity', nome: 'Jaqueta universitária', categoria: 'roupa', lugar: 'casaco', preco: 349, nivel: 3, estilos: ['streetwear', 'vintage', 'esportivo'], ocasioes: ['dia', 'estudo', 'festa'], descricao: 'Corpo de lã, manga de outra cor, punho e barra listrados.' },
  { id: 'parka', nome: 'Parka com capuz', categoria: 'roupa', lugar: 'casaco', preco: 590, nivel: 3, estilos: ['urbano', 'casual', 'alternativo'], ocasioes: ['dia', 'estudo'], descricao: 'Até a coxa, forrada, com bolso para tudo e capuz contra o vento.' },
  { id: 'jaqueta_camurca', nome: 'Jaqueta de camurça', categoria: 'roupa', lugar: 'casaco', preco: 890, nivel: 4, estilos: ['vintage', 'elegante', 'rock'], ocasioes: ['dia', 'encontro'], descricao: 'Camurça cor de caramelo, gola de camisa. Só não pode chover.' },
  { id: 'capa_chuva', nome: 'Capa de chuva amarela', categoria: 'roupa', lugar: 'casaco', preco: 159, nivel: 1, estilos: ['casual', 'alternativo'], ocasioes: ['dia'], descricao: 'Emborrachada, com capuz: a única pessoa seca do ponto de ônibus.' },
  { id: 'blazer_veludo', nome: 'Blazer de veludo', categoria: 'roupa', lugar: 'casaco', preco: 990, nivel: 4, estilos: ['elegante', 'vintage', 'rock'], ocasioes: ['festa', 'evento'], descricao: 'Veludo escuro, lapela de bico: para entrar por último.' },
  // Nos pés
  { id: 'alpargata', nome: 'Alpargata', categoria: 'roupa', lugar: 'pes', preco: 89, nivel: 1, estilos: ['casual', 'regional', 'tradicional'], ocasioes: ['dia', 'encontro'], descricao: 'Lona e sola de corda: entra no pé sem usar as mãos.' },
  { id: 'chinelo_borracha', nome: 'Chinelo de borracha', categoria: 'roupa', lugar: 'pes', preco: 39, nivel: 1, estilos: ['casual', 'regional'], ocasioes: ['dia'], descricao: 'Do mercado, da praia e do quintal.' },
  { id: 'bota_montaria', nome: 'Bota de cano alto', categoria: 'roupa', lugar: 'pes', preco: 490, nivel: 3, estilos: ['regional', 'elegante', 'rock'], ocasioes: ['dia', 'encontro', 'festa'], descricao: 'Couro liso, cano firme, salto baixo.' },
  { id: 'tenis_skate', nome: 'Tênis de skate', categoria: 'roupa', lugar: 'pes', preco: 329, nivel: 2, estilos: ['skate', 'streetwear', 'alternativo'], ocasioes: ['dia', 'estudo', 'esporte'], descricao: 'Camurça, bico reforçado e sola reta que gruda na lixa.' },
  { id: 'sandalia_salto', nome: 'Sandália dourada de festa', categoria: 'roupa', lugar: 'pes', preco: 299, nivel: 3, estilos: ['elegante', 'baile'], ocasioes: ['festa', 'evento'], descricao: 'Tiras finas e salto. Volta para casa na mão.' },
  { id: 'sapato_bicolor', nome: 'Sapato bicolor', categoria: 'roupa', lugar: 'pes', preco: 590, nivel: 4, estilos: ['vintage', 'elegante'], ocasioes: ['festa', 'evento'], descricao: 'Marrom e creme, sola de couro: o sapato de quem dança samba de gafieira.' }
];

/** O ano em que cada uma chega às lojas (vidas históricas): aproximações. As outras sempre existiram. */
export const ITENS_DESDE_75: Readonly<Record<string, number>> = {
  camisa_bowling: 1955, camiseta_futebol_retro: 2000, regata_basquete: 1992, camiseta_uv: 2006, calca_couro: 1968, jeans_rasgado: 1988, calca_xadrez: 1968, vestido_envelope: 1974, camisa_jeans: 1960,
  jaqueta_varsity: 1985, parka: 1970, capa_chuva: 1950, tenis_skate: 1985, chinelo_borracha: 1962, blusa_gola_alta: 1955
};
