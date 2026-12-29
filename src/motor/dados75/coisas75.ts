/**
 * VIDA 75 · MAIS PRODUTOS NAS LOJAS (folha: só tipos). Vinte e oito coisas que faltavam, cada uma com o que se faz com ela,
 * cores, o cômodo onde fica e o ano em que passou a se vender. Preços em reais de 2026 (ESTIMATIVAS); anos, aproximações.
 */
import type { Coisa } from '../dados/coisas';
import type { UsoDeCoisa, Variante } from '../dados/pertences';

export const COISAS_75: readonly Coisa[] = [
  // Eletrônicos
  { id: 'oculos_vr', nome: 'óculos de realidade virtual', artigo: 'os', loja: 'eletronicos', preco: 3900, vida: 5, idadeMin: 12, nivel: 3, descricao: 'Outro mundo, e a mesa de centro continua no mesmo lugar.', lazer: 1.5, ajuda: { videogame: 0.15 } },
  { id: 'videogame_portatil', nome: 'videogame portátil', artigo: 'o', loja: 'eletronicos', preco: 2600, vida: 6, idadeMin: 7, nivel: 2, descricao: 'Cabe na mochila e em qualquer fila.', lazer: 1.5, ajuda: { videogame: 0.18 } },
  { id: 'leitor_digital', nome: 'leitor de livros digitais', artigo: 'o', loja: 'eletronicos', preco: 650, vida: 7, idadeMin: 8, nivel: 2, descricao: 'Mil livros que pesam menos que um.', lazer: 0.8, ajuda: { leitura: 0.18 } },
  { id: 'camera_instantanea', nome: 'câmera instantânea', artigo: 'a', loja: 'eletronicos', preco: 690, vida: 8, idadeMin: 8, nivel: 2, descricao: 'A foto sai na hora, e só existe uma.', lazer: 0.8, ajuda: { fotografia: 0.08 } },
  { id: 'radio_ondas', nome: 'rádio de ondas curtas', artigo: 'o', loja: 'eletronicos', preco: 420, vida: 20, idadeMin: 8, nivel: 1, descricao: 'Vozes do outro lado do mundo, de madrugada, com chiado.', lazer: 0.8 },
  // Casa
  { id: 'fritadeira_ar', nome: 'fritadeira elétrica sem óleo', artigo: 'a', loja: 'casa', preco: 450, vida: 6, idadeMin: 14, nivel: 1, eletro: true, daCasa: true, descricao: 'Batata crocante em vinte minutos e uma panela a menos na pia.', alivio: 1, ajuda: { cozinhar: 0.05 } },
  { id: 'liquidificador', nome: 'liquidificador', artigo: 'o', loja: 'casa', preco: 190, vida: 8, idadeMin: 12, nivel: 1, eletro: true, daCasa: true, descricao: 'Vitamina de manhã, molho de noite, o bairro inteiro sabendo.', alivio: 0.5, ajuda: { cozinhar: 0.05, vender_doces: 0.05 } },
  { id: 'ventilador', nome: 'ventilador de coluna', artigo: 'o', loja: 'casa', preco: 230, vida: 7, idadeMin: 10, nivel: 1, eletro: true, daCasa: true, descricao: 'Vai e volta a noite toda. Não esfria, mas ajuda.', alivio: 1 },
  { id: 'filtro_barro', nome: 'filtro de barro', artigo: 'o', loja: 'casa', preco: 260, vida: 20, idadeMin: 10, nivel: 1, daCasa: true, descricao: 'Água fresca sem tomada, e o canto da cozinha com cara de casa de avó.', alivio: 0.5 },
  { id: 'kit_cerveja', nome: 'kit de cerveja artesanal', artigo: 'o', loja: 'casa', preco: 890, vida: 8, idadeMin: 18, nivel: 2, descricao: 'Balde, malte, lúpulo e quatro semanas de espera.', lazer: 1 },
  { id: 'carrinho_bar', nome: 'carrinho de bar', artigo: 'o', loja: 'casa', preco: 780, vida: 20, idadeMin: 18, nivel: 3, daCasa: true, descricao: 'Copos, coqueteleira e rodinhas: a festa vai até o sofá.', lazer: 0.8 },
  { id: 'composteira', nome: 'composteira doméstica', artigo: 'a', loja: 'casa', preco: 340, vida: 12, idadeMin: 10, nivel: 1, daCasa: true, descricao: 'Três caixas, minhocas e casca de banana virando terra.', alivio: 0.3 },
  // Esportes
  { id: 'tabela_basquete', nome: 'tabela de basquete com pedestal', artigo: 'a', loja: 'esportes', preco: 1250, vida: 10, idadeMin: 6, nivel: 2, descricao: 'Aro, rede e a calçada virando quadra.', lazer: 1.5, ajuda: { time_escola: 0.05 } },
  { id: 'tapete_yoga', nome: 'tapete de ioga', artigo: 'o', loja: 'esportes', preco: 140, vida: 5, idadeMin: 10, nivel: 1, descricao: 'Um retângulo de borracha e vinte minutos sem ninguém chamando.', alivio: 1 },
  { id: 'corda_pular', nome: 'corda de pular', artigo: 'a', loja: 'esportes', preco: 45, vida: 5, idadeMin: 5, nivel: 1, descricao: 'O treino mais barato que existe. Também o que mais cansa.', ajuda: { lutas: 0.04, academia: 0.04 } },
  { id: 'arco_flecha', nome: 'arco e flechas com alvo', artigo: 'o', loja: 'esportes', preco: 1150, vida: 12, idadeMin: 12, nivel: 2, descricao: 'Arco recurvo, seis flechas e um alvo de palha.', lazer: 1.2 },
  { id: 'tacos_golfe', nome: 'jogo de tacos de golfe', artigo: 'o', loja: 'esportes', preco: 4200, vida: 15, idadeMin: 14, nivel: 4, descricao: 'Catorze tacos, dos quais você vai acertar três.', lazer: 1.2 },
  { id: 'slackline', nome: 'slackline', artigo: 'o', loja: 'esportes', preco: 280, vida: 6, idadeMin: 8, nivel: 1, descricao: 'Uma fita entre duas árvores e muita gente opinando.', lazer: 1 },
  { id: 'kit_mergulho', nome: 'máscara, snorkel e nadadeiras', artigo: 'o', loja: 'esportes', preco: 390, vida: 6, idadeMin: 8, nivel: 1, descricao: 'O mar tem um andar de baixo.', lazer: 1.2 },
  // Instrumentos
  { id: 'gaita', nome: 'gaita de boca', artigo: 'a', loja: 'instrumentos', preco: 160, vida: 12, idadeMin: 6, nivel: 1, descricao: 'Dez furos, um bolso e o blues inteiro.', ajuda: { musica: 0.12, tocar_na_noite: 0.03 } },
  { id: 'flauta', nome: 'flauta transversal', artigo: 'a', loja: 'instrumentos', preco: 1900, vida: 25, idadeMin: 9, nivel: 2, descricao: 'Metade do estudo é fazer sair som. A outra metade é música.', ajuda: { musica: 0.25 } },
  { id: 'baixo_eletrico', nome: 'baixo elétrico', artigo: 'o', loja: 'instrumentos', preco: 2300, vida: 20, idadeMin: 12, nivel: 2, descricao: 'Ninguém repara nele, até ele parar.', ajuda: { musica: 0.25, tocar_na_noite: 0.12 } },
  { id: 'trompete', nome: 'trompete', artigo: 'o', loja: 'instrumentos', preco: 2100, vida: 30, idadeMin: 10, nivel: 2, descricao: 'Três pistões e nenhuma nota discreta.', ajuda: { musica: 0.25, tocar_na_noite: 0.1 } },
  { id: 'atabaque', nome: 'atabaque', artigo: 'o', loja: 'instrumentos', preco: 780, vida: 25, idadeMin: 8, nivel: 2, descricao: 'Madeira, couro e corda: chama a roda de longe.', ajuda: { musica: 0.18, tocar_na_noite: 0.06 } },
  // Livraria e papelaria
  { id: 'quebra_cabeca', nome: 'quebra-cabeça de mil peças', artigo: 'o', loja: 'livraria', preco: 110, vida: 10, idadeMin: 7, nivel: 1, descricao: 'Novecentas e noventa e nove peças e uma procura embaixo do sofá.', alivio: 0.8, lazer: 0.5 },
  { id: 'blocos_montar', nome: 'blocos de montar', artigo: 'os', loja: 'livraria', preco: 380, vida: 25, idadeMin: 4, nivel: 1, descricao: 'Um castelo, uma nave, e um deles sempre no caminho do pé descalço.', lazer: 1.2 },
  { id: 'kit_croche', nome: 'kit de crochê e tricô', artigo: 'o', loja: 'livraria', preco: 120, vida: 8, idadeMin: 8, nivel: 1, descricao: 'Agulhas, novelos e um cachecol sem data para acabar.', alivio: 1 },
  { id: 'quadrinhos', nome: 'coleção de quadrinhos', artigo: 'a', loja: 'livraria', preco: 460, vida: 40, idadeMin: 6, nivel: 1, descricao: 'Uma caixa inteira, em ordem. Quase em ordem.', lazer: 1, ajuda: { leitura: 0.08, desenho: 0.05 } }
];

const c = (nome: string, cor: string): Variante => ({ nome, cor });
export const MATERIAL_75: Record<string, Variante[]> = {
  oculos_vr: [c('brancos', '#ece9e4'), c('pretos', '#2b2826')], videogame_portatil: [c('vermelho e azul', '#d8402f'), c('branco', '#ece9e4'), c('amarelo', '#f2c53d'), c('grafite', '#4d5157')],
  leitor_digital: [c('preto', '#2b2826'), c('verde', '#4f7a5b'), c('azul-claro', '#8fb3cf')], camera_instantanea: [c('menta', '#8fd0b8'), c('rosa', '#e79ab0'), c('branca', '#ece9e4'), c('azul', '#5b8fc4')],
  radio_ondas: [c('prata', '#a9a59e'), c('vermelho', '#b8302a'), c('madeira', '#9a6238')], fritadeira_ar: [c('preta', '#2b2826'), c('vermelha', '#b8302a'), c('branca', '#ece9e4')],
  liquidificador: [c('vermelho', '#c8372d'), c('preto', '#2b2826'), c('branco', '#ece9e4'), c('verde-água', '#8fc1b5')], ventilador: [c('preto', '#2f2c2a'), c('branco', '#e4e1da'), c('azul', '#3a6496')],
  filtro_barro: [c('barro', '#b8643c'), c('barro claro', '#d08a5c')], kit_cerveja: [c('balde branco', '#e9e5da'), c('balde azul', '#5b8fc4')],
  carrinho_bar: [c('dourado', '#c9a23a'), c('preto', '#2b2826'), c('madeira', '#9a6238')], composteira: [c('preta', '#33302d'), c('verde', '#4f7a4b'), c('terracota', '#b8643c')],
  tabela_basquete: [c('vermelha', '#c8372d'), c('azul', '#2f5db3'), c('preta', '#2b2826')], tapete_yoga: [c('roxo', '#7a5aa6'), c('verde', '#4f8a6a'), c('azul', '#3a78a8'), c('coral', '#e07a5f')],
  corda_pular: [c('vermelha', '#c8372d'), c('azul', '#2f6db3'), c('preta', '#2b2826')], arco_flecha: [c('madeira', '#9a6238'), c('preto', '#2b2826'), c('vermelho', '#a8281f')],
  tacos_golfe: [c('bolsa preta', '#2b2826'), c('bolsa verde', '#2f5a3c'), c('bolsa branca', '#e4e1da'), c('bolsa azul', '#2d3e5c')], slackline: [c('laranja', '#e07b2c'), c('verde-limão', '#9ac23c'), c('azul', '#2f6db3')],
  kit_mergulho: [c('amarelo', '#f2c12e'), c('azul', '#2f6db3'), c('preto', '#2b2826')], gaita: [c('prata', '#c9c6bf'), c('preta', '#33302d')], flauta: [c('prata', '#cfccc5'), c('dourada', '#d8b45a')],
  baixo_eletrico: [c('sunburst', '#a8562a'), c('preto', '#2b2826'), c('branco', '#ece9e4'), c('azul', '#2f5d8a')], trompete: [c('dourado', '#d8a93a'), c('prata', '#c9c6bf')], atabaque: [c('madeira clara', '#c98a4a'), c('madeira escura', '#7a4526')],
  quebra_cabeca: [c('paisagem', '#5b9fc4'), c('gatos', '#d08a3c'), c('mapa antigo', '#c9b28a')], blocos_montar: [c('castelo', '#a9a59e'), c('nave', '#3a6fd1'), c('cidade', '#d8402f')],
  kit_croche: [c('lã vermelha', '#b8323c'), c('lã azul', '#3a6496'), c('lã mostarda', '#d0982c'), c('lã rosa', '#d98aa4')], quadrinhos: [c('caixa azul', '#3a6496'), c('caixa vermelha', '#b8302a'), c('caixa de papelão', '#c39a68')]
};

const TOCAR = (textos: string[], juntos: string[]): UsoDeCoisa[] => [
  { id: 'tocar', rotulo: 'Tocar', pratica: ['musica', 0.35], feliz: 2, estresse: -3, textos },
  { id: 'tocar_para', rotulo: 'Tocar para alguém', com: 'perto', rotuloCom: 'Tocar para {nome}', pratica: ['musica', 0.18], feliz: 2, prox: 4, textos: juntos }
];
export const USOS_75: Record<string, UsoDeCoisa[]> = {
  oculos_vr: [
    { id: 'jogar', rotulo: 'Entrar em outro mundo', feliz: 3, estresse: -3, textos: ['Você desviou de um dragão e acertou a luminária.', 'Uma hora no fundo do mar, sem molhar o tapete.', 'Tirou os óculos e levou um minuto para lembrar que dia era.'] },
    { id: 'jogar_com', rotulo: 'Emprestar os óculos', com: 'perto', rotuloCom: 'Pôr os óculos em {nome}', feliz: 3, prox: 3, textos: ['{nome} gritou com um tubarão que só {nome} via.', 'Você filmou {nome} lutando boxe com a cortina. O vídeo rodou a família.'] }
  ],
  videogame_portatil: [
    { id: 'jogar', rotulo: 'Jogar uma partida', feliz: 2, estresse: -3, textos: ['Passou a fase no ônibus e perdeu o ponto.', 'Só mais uma. Eram onze da noite; agora são duas.', 'A bateria acabou na frente do chefe final.'] },
    { id: 'jogar_com', rotulo: 'Jogar em dupla', com: 'perto', rotuloCom: 'Jogar em dupla com {nome}', feliz: 3, prox: 3, textos: ['Um controle para cada um, a tela apoiada no saleiro. {nome} ganhou.', 'Você e {nome} caíram no mesmo buraco sete vezes seguidas, rindo.'] }
  ],
  leitor_digital: [{ id: 'ler', rotulo: 'Ler um livro', pratica: ['linguagens', 0.25], feliz: 2, estresse: -4, textos: ['Leu no escuro, com a luz baixinha, até o capítulo acabar. E mais um.', 'Comprou três livros em dois minutos. Leu um, e valeu por três.', 'Marcou uma frase. Descobriu que outras quatro mil pessoas marcaram a mesma.'] }],
  camera_instantanea: [
    { id: 'fotografar', rotulo: 'Fazer uma foto', pratica: ['fotografia', 0.2], feliz: 2, textos: ['A imagem apareceu devagar, primeiro o céu, depois a rua.', 'Saiu tremida. Foi para a geladeira assim mesmo.', 'Restavam duas poses. Você guardou uma para um dia bom.'] },
    { id: 'fotografar_com', rotulo: 'Uma foto com alguém', com: 'perto', rotuloCom: 'Tirar uma foto com {nome}', feliz: 2, prox: 4, textos: ['Uma foto só. {nome} ficou com ela, e você ficou com a lembrança.', '{nome} piscou. Na única pose que restava.'] }
  ],
  radio_ondas: [{ id: 'escutar', rotulo: 'Procurar uma estação', pratica: ['idiomas', 0.15], feliz: 1, estresse: -4, textos: ['Entre dois chiados, uma mulher lia as notícias numa língua que você não conhece.', 'Uma orquestra, de madrugada, vinda de muito longe. Sumiu antes do fim.', 'Achou uma rádio do Pacífico e a previsão do tempo de uma ilha.'] }],
  fritadeira_ar: [{ id: 'cozinhar', rotulo: 'Fazer uma receita', pratica: ['cozinha', 0.15], feliz: 1, estresse: -1, textos: ['Pão de queijo em doze minutos. Durou três.', 'A receita da internet era de frango. Virou carvão de frango; a segunda ficou ótima.', 'Batata-doce com alecrim: jantar pronto antes de a novela começar.'] }],
  liquidificador: [
    { id: 'vitamina', rotulo: 'Bater uma vitamina', pratica: ['cozinha', 0.1], feliz: 1, forma: 1, textos: ['Mamão, banana, aveia. Às seis da manhã, para alegria do andar inteiro.', 'Esqueceu a tampa. O teto agora é de abacate.', 'Bolo de cenoura inteiro no copo: bateu, assou, acabou.'] },
    { id: 'suco_para', rotulo: 'Fazer suco para alguém', com: 'casa', rotuloCom: 'Fazer um suco para {nome}', feliz: 1, prox: 2, textos: ['{nome} tomou dois copos e perguntou o que era. Era beterraba.', 'Maracujá com pouca água. {nome} dormiu às oito.'] }
  ],
  ventilador: [{ id: 'refrescar', rotulo: 'Dormir com o vento', feliz: 1, estresse: -4, textos: ['O barulho dele é o silêncio de que você precisava.', 'Trinta e quatro graus lá fora. Você, a meio metro da hélice, sem opinião nenhuma.', 'Falou na frente dele com voz de robô. Tem coisas que não passam com a idade.'] }],
  filtro_barro: [{ id: 'beber', rotulo: 'Um copo de água fresca', feliz: 1, estresse: -2, textos: ['A água tinha gosto de barro limpo e de férias.', 'Lavou a vela, encheu até a boca, escutou pingar.', 'Uma visita perguntou onde se compra um igual.'] }],
  kit_cerveja: [
    { id: 'brassar', rotulo: 'Fazer uma leva de cerveja', idadeMin: 18, pratica: ['cozinha', 0.25], feliz: 2, textos: ['Cinco horas mexendo panela e quatro semanas esperando. Ficou turva e boa.', 'Uma garrafa estourou na área de serviço às três da manhã.', 'A receita pedia lúpulo no fim. Você pôs no começo. Virou outra cerveja, amarga e sua.'] },
    { id: 'provar_com', rotulo: 'Abrir uma garrafa', com: 'perto', rotuloCom: 'Provar a cerveja com {nome}', idadeMin: 18, feliz: 2, prox: 3, textos: ['{nome} cheirou, girou o copo e disse "notas de pão". Era elogio.', 'Você e {nome} deram nome à cerveja. O rótulo ficou por fazer.'] }
  ],
  carrinho_bar: [{ id: 'drinque_com', rotulo: 'Preparar um drinque', com: 'perto', rotuloCom: 'Preparar um drinque para {nome}', idadeMin: 18, feliz: 2, prox: 3, textos: ['{nome} pediu "algo leve". Você inventou, e {nome} pediu a receita.', 'Gelo, limão, uma coqueteleira que vazou na manga. {nome} aplaudiu mesmo assim.', 'Sem álcool, com hortelã e muito gelo: {nome} preferiu ao original.'] }, { id: 'arrumar', rotulo: 'Arrumar os copos', idadeMin: 18, feliz: 1, estresse: -2, textos: ['Os copos por altura, as garrafas por cor. Ninguém vai notar. Você nota.', 'Um dos copos bons lascou. Virou o seu copo de água.', 'Deu brilho no metal até se ver nele.'] }],
  composteira: [{ id: 'cuidar', rotulo: 'Cuidar da composteira', pratica: ['campo', 0.2], feliz: 1, estresse: -2, textos: ['Casca, borra de café, folha seca. As minhocas trabalham melhor que muita equipe.', 'A primeira terra pronta: escura, cheirando a mato depois da chuva.', 'Pôs laranja demais. As minhocas protestaram à maneira delas.'] }],
  tabela_basquete: [
    { id: 'arremessar', rotulo: 'Arremessar', pratica: ['basquete', 0.35], forma: 2, feliz: 2, estresse: -3, textos: ['Vinte lances livres, treze dentro. Ontem foram onze.', 'De fora do portão, de costas, entrou. Sem testemunhas.', 'A bola foi parar no telhado do vizinho, de novo.'] },
    { id: 'arremessar_com', rotulo: 'Um contra um', com: 'perto', rotuloCom: 'Jogar um contra um com {nome}', pratica: ['basquete', 0.2], forma: 2, feliz: 3, prox: 3, textos: ['{nome} marcou falta em tudo. Você também.', 'Vinte e um a dezenove, e {nome} já pediu a revanche.'] }
  ],
  tapete_yoga: [{ id: 'praticar', rotulo: 'Vinte minutos de ioga', forma: 1, feliz: 1, estresse: -6, textos: ['Respirou até o ombro descer de perto da orelha.', 'O equilíbrio durou quatro segundos. Na semana passada, dois.', 'Dormiu na postura final. O corpo sabe o que faz.'] }],
  corda_pular: [{ id: 'pular', rotulo: 'Pular corda', forma: 3, feliz: 1, estresse: -2, textos: ['Cem seguidas, sem errar. Na centésima primeira, a corda achou a canela.', 'Três minutos parecem pouco para quem nunca pulou três minutos.', 'O ritmo pegou, e a vizinha de baixo também percebeu.'] }],
  arco_flecha: [
    { id: 'atirar', rotulo: 'Atirar ao alvo', feliz: 2, estresse: -5, textos: ['Inspira, puxa, solta. Azul, vermelho, vermelho, e um no poste.', 'O centro amarelo, uma vez. Você fotografou.', 'Procurou uma flecha no mato durante meia hora. Achou outra, do mês passado.'] },
    { id: 'atirar_com', rotulo: 'Uma rodada com alguém', com: 'perto', rotuloCom: 'Atirar ao alvo com {nome}', feliz: 2, prox: 3, idadeMin: 14, textos: ['{nome} nunca tinha segurado um arco e acertou de primeira. Errou as trinta seguintes.', 'Você e {nome} apostaram a louça. O alvo decidiu por meio centímetro.'] }
  ],
  tacos_golfe: [
    { id: 'bater', rotulo: 'Bater umas bolas', forma: 1, feliz: 2, estresse: -4, textos: ['Uma tacada perfeita e onze buracos na grama.', 'A bola foi direto para o lago, com uma precisão admirável.', 'Quatro horas de caminhada com pausas para errar.'] },
    { id: 'bater_com', rotulo: 'Uma volta com alguém', com: 'perto', rotuloCom: 'Jogar golfe com {nome}', forma: 1, feliz: 2, prox: 3, textos: ['{nome} contou seis tacadas. Você viu nove, e não disse nada.', 'No buraco sete, você e {nome} já falavam de tudo, menos de golfe.'] }
  ],
  slackline: [{ id: 'equilibrar', rotulo: 'Atravessar a fita', forma: 1, feliz: 2, estresse: -4, textos: ['Três passos. Um cachorro parou para olhar.', 'Atravessou inteira, de braços abertos, sem respirar.', 'A fita tremeu, você tremeu, a grama recebeu os dois.'] }],
  kit_mergulho: [
    { id: 'mergulhar', rotulo: 'Mergulhar', mar: true, pratica: ['natacao', 0.25], forma: 2, feliz: 3, estresse: -5, textos: ['Um cardume se abriu e se fechou em volta de você.', 'A máscara embaçou justo na tartaruga.', 'Só o som da própria respiração, e um peixe curioso com o seu relógio.'] },
    { id: 'mergulhar_com', rotulo: 'Mergulhar com alguém', mar: true, com: 'perto', rotuloCom: 'Mergulhar com {nome}', forma: 2, feliz: 3, prox: 4, textos: ['{nome} apontou uma arraia. Vocês dois esqueceram de respirar.', 'Você e {nome} inventaram sinais debaixo d’água. Nenhum dos dois entendeu o outro.'] }
  ],
  gaita: TOCAR(['Um blues lento na janela. O cachorro da rua fez a segunda voz.', 'Aprendeu a dobrar a nota. Soou triste do jeito certo.', 'No bolso o dia todo; na volta para casa, vinte minutos de estrada e gaita.'], ['{nome} bateu o ritmo com a colher na mesa.', 'Você tocou, {nome} adivinhou a música na terceira nota.']),
  flauta: TOCAR(['Tontura no primeiro minuto, melodia no décimo.', 'A nota aguda saiu limpa. Você a repetiu até enjoar.', 'Um choro inteiro, devagar, sem parar no meio.'], ['{nome} fechou os olhos e só os abriu no fim.', 'O fôlego acabou antes da frase. {nome} riu junto.']),
  baixo_eletrico: TOCAR(['Tocou por cima do disco, e o disco melhorou.', 'Quatro notas, meia hora, o quadro da sala vibrando.', 'O dedo criou calo. É quase um diploma.'], ['{nome} disse que sentiu mais do que ouviu.', 'Você segurou a base, e {nome} cantou por cima, sem vergonha nenhuma.']),
  trompete: TOCAR(['Com surdina, em respeito ao prédio. O prédio agradeceu, por escrito.', 'O lábio cansou antes da vontade.', 'A escala inteira num fôlego, e a última nota brilhou.'], ['{nome} pediu "aquela do filme". Saiu quase igual.', 'Você tocou parabéns para {nome} às sete da manhã. Ainda há mágoa.']),
  atabaque: TOCAR(['A palma da mão ardendo e o ritmo, enfim, redondo.', 'Começou marcando o tempo; em dez minutos, o tempo é que marcava você.', 'Afinou o couro no sol, como aprendeu.'], ['{nome} entrou na palma, depois na dança.', 'Você chamou no toque, e {nome} respondeu cantando.']),
  quebra_cabeca: [
    { id: 'montar', rotulo: 'Montar um pedaço', feliz: 1, estresse: -5, textos: ['Só o céu, hoje. Duzentas peças do mesmo azul.', 'Achou a peça que procurava desde domingo. Estava no lugar errado, encaixada à força.', 'A moldura fechou. Agora é só o resto.'] },
    { id: 'montar_com', rotulo: 'Montar com alguém', com: 'casa', rotuloCom: 'Montar com {nome}', feliz: 2, estresse: -3, prox: 3, textos: ['{nome} escondeu uma peça para pôr a última. Funcionou.', 'Você cuidou das bordas, {nome} do meio, e se encontraram num telhado vermelho.'] }
  ],
  blocos_montar: [
    { id: 'montar', rotulo: 'Construir alguma coisa', feliz: 2, estresse: -4, textos: ['Seguiu o manual até a página doze. Depois, a imaginação assumiu.', 'Uma ponte que aguentou três livros. No quarto, virou outra coisa.', 'Pisou numa peça às duas da manhã. O bairro soube.'] },
    { id: 'montar_com', rotulo: 'Construir com alguém', com: 'casa', rotuloCom: 'Construir com {nome}', feliz: 3, prox: 4, textos: ['{nome} fez uma casa sem porta, "porque ninguém precisa sair".', 'A torre passou da altura da mesa. {nome} teve a honra de derrubar.'] }
  ],
  kit_croche: [
    { id: 'tecer', rotulo: 'Fazer uns pontos', pratica: ['manual', 0.25], feliz: 1, estresse: -5, textos: ['Desmanchou seis carreiras e refez oito.', 'O cachecol já dá duas voltas. Você não sabe como se termina.', 'Um tapetinho redondo que ficou, por acaso, redondo.'] },
    { id: 'tecer_para', rotulo: 'Fazer para alguém', com: 'perto', rotuloCom: 'Tecer um presente para {nome}', pratica: ['manual', 0.2], feliz: 1, prox: 4, textos: ['Um gorro para {nome}. Um pouco grande; {nome} disse que era o estilo.', '{nome} usou as meias no mesmo dia, com sandália.'] }
  ],
  quadrinhos: [
    { id: 'reler', rotulo: 'Reler uma edição', pratica: ['desenho', 0.1], feliz: 2, estresse: -4, textos: ['Você já sabia o final. Leu devagar para ele demorar.', 'Reparou num detalhe no fundo do quadro que esperou anos por você.', 'Foi arrumar a caixa e acordou três horas depois, no número quarenta.'] },
    { id: 'emprestar', rotulo: 'Emprestar uma edição', com: 'perto', rotuloCom: 'Emprestar uma edição a {nome}', feliz: 1, prox: 3, textos: ['{nome} devolveu inteira, sem orelha, e pediu a seguinte.', '{nome} leu ali mesmo, em pé, sem tirar o casaco.'] }
  ]
};

/** O cômodo de cada uma (e para onde vai quando ele não existe). */
export const COMODO_75: Record<string, string[]> = {
  oculos_vr: ['sala', 'quarto'], videogame_portatil: ['quarto', 'sala'], leitor_digital: ['quarto', 'escritorio', 'sala'], camera_instantanea: ['escritorio', 'quarto'], radio_ondas: ['sala', 'quarto'],
  fritadeira_ar: ['cozinha'], liquidificador: ['cozinha'], ventilador: ['quarto', 'sala'], filtro_barro: ['cozinha'], kit_cerveja: ['garagem', 'cozinha'], carrinho_bar: ['sala', 'lazer'], composteira: ['jardim', 'lazer', 'cozinha'],
  tabela_basquete: ['garagem', 'jardim', 'lazer', 'quarto'], tapete_yoga: ['academia', 'quarto', 'sala'], corda_pular: ['academia', 'garagem', 'quarto'], arco_flecha: ['jardim', 'garagem', 'quarto'], tacos_golfe: ['garagem', 'quarto'], slackline: ['garagem', 'quarto'], kit_mergulho: ['garagem', 'quarto'],
  gaita: ['estudio', 'quarto'], flauta: ['estudio', 'quarto'], baixo_eletrico: ['estudio', 'quarto'], trompete: ['estudio', 'quarto'], atabaque: ['estudio', 'sala', 'quarto'],
  quebra_cabeca: ['sala', 'quarto'], blocos_montar: ['quarto', 'sala'], kit_croche: ['sala', 'quarto'], quadrinhos: ['biblioteca', 'escritorio', 'quarto']
};
export const GRANDES_75 = ['tabela_basquete', 'arco_flecha'];
/** Só faz sentido perto de água. */
export const DA_AGUA_75: Record<string, string> = { kit_mergulho: 'Por aqui não há onde mergulhar: a máscara só veria a banheira.' };
/** Quando cada uma passa a se vender (vidas históricas): aproximações. As que faltam sempre existiram. */
export const COISAS_DESDE_75: Record<string, { desde: number }> = {
  oculos_vr: { desde: 2016 }, videogame_portatil: { desde: 1990 }, leitor_digital: { desde: 2010 }, camera_instantanea: { desde: 1972 }, radio_ondas: { desde: 1935 }, fritadeira_ar: { desde: 2012 }, liquidificador: { desde: 1944 }, ventilador: { desde: 1930 },
  kit_cerveja: { desde: 2005 }, carrinho_bar: { desde: 1950 }, composteira: { desde: 1995 }, tabela_basquete: { desde: 1985 }, tapete_yoga: { desde: 1998 }, slackline: { desde: 2008 }, kit_mergulho: { desde: 1955 }, baixo_eletrico: { desde: 1960 }, blocos_montar: { desde: 1960 }, quebra_cabeca: { desde: 1935 }, quadrinhos: { desde: 1939 }
};
