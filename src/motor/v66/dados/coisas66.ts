/**
 * VIDA 66 — MAIS COISAS PARA COMPRAR, e o que se faz com elas (folha: só tipos).
 *
 * Quinze coisas novas, cada uma com um uso de verdade (botão em "O que é seu"), e os usos que faltavam em catorze que já
 * existiam: a churrasqueira, o pebolim, o fliperama e a sauna se compravam e não serviam para nada além do número do ano.
 * Os preços são ESTIMATIVAS (R$ de 2026) na escala do catálogo; os anos de chegada, aproximações.
 */
import type { Coisa } from '../../dados/coisas';
import { DA_AGUA_75 } from '../../dados75/coisas75';
import type { UsoDeCoisa, Variante } from '../../dados/pertences';

export const COISAS_66: readonly Coisa[] = [
  { id: 'telescopio', nome: 'telescópio', artigo: 'o', loja: 'eletronicos', preco: 2300, vida: 20, idadeMin: 10, nivel: 2, descricao: 'Tripé, buscador e paciência: os anéis de Saturno cabem no quintal.', lazer: 1, ajuda: { clube_ciencias: 0.15 } },
  { id: 'drone_camera', nome: 'drone com câmera', artigo: 'o', loja: 'eletronicos', preco: 4800, vida: 5, idadeMin: 14, nivel: 3, descricao: 'Quatro hélices e a cidade vista de cima. Longe de aeroporto.', lazer: 1, ajuda: { fotografia: 0.15, criar_conteudo: 0.18 } },
  { id: 'impressora_3d', nome: 'impressora 3D', artigo: 'a', loja: 'eletronicos', preco: 2200, vida: 6, idadeMin: 12, nivel: 2, descricao: 'Camada por camada: a peça que quebrou, o brinquedo que não existe.', lazer: 0.5, ajuda: { programacao: 0.08, projeto_tecnico: 0.2, desenho: 0.05 } },
  { id: 'maquina_costura', nome: 'máquina de costura', artigo: 'a', loja: 'casa', preco: 1400, vida: 20, idadeMin: 12, nivel: 2, eletro: true, daCasa: true, descricao: 'Bainha, remendo, a roupa que não se acha pronta.', alivio: 0.5 },
  { id: 'batedeira', nome: 'batedeira planetária', artigo: 'a', loja: 'casa', preco: 1300, vida: 12, idadeMin: 14, nivel: 2, eletro: true, daCasa: true, descricao: 'Massa de pão sem dor no braço, clara em neve sem reza.', alivio: 0.5, ajuda: { cozinhar: 0.12, encomendas: 0.15, vender_doces: 0.12 } },
  { id: 'aquario', nome: 'aquário montado', artigo: 'o', loja: 'casa', preco: 900, vida: 12, idadeMin: 10, nivel: 1, daCasa: true, descricao: 'Pedra, planta, bomba e oito peixes que não respondem.', alivio: 1, lazer: 0.5 },
  { id: 'rede', nome: 'rede de descanso', artigo: 'a', loja: 'casa', preco: 260, vida: 8, idadeMin: 10, nivel: 1, daCasa: true, descricao: 'Algodão, franja e a tarde inteira.', alivio: 1, lazer: 1 },
  { id: 'horta', nome: 'horta em caixotes', artigo: 'a', loja: 'casa', preco: 420, vida: 5, idadeMin: 8, nivel: 1, daCasa: true, descricao: 'Alface, cheiro-verde, um tomateiro teimoso.', alivio: 0.8, ajuda: { cozinhar: 0.05 } },
  { id: 'patins', nome: 'patins', artigo: 'os', loja: 'esportes', preco: 480, vida: 6, idadeMin: 8, nivel: 1, descricao: 'Quatro rodas em cada pé e um joelho ralado incluso.', lazer: 1 },
  { id: 'skate', nome: 'skate', artigo: 'o', loja: 'esportes', preco: 420, vida: 4, idadeMin: 8, nivel: 1, descricao: 'Lixa, quatro rodas e a calçada como pista.', lazer: 1.5 },
  { id: 'caiaque', nome: 'caiaque', artigo: 'o', loja: 'esportes', preco: 2400, vida: 15, idadeMin: 14, nivel: 2, descricao: 'Um remo de duas pás e o mundo visto da altura da água.', lazer: 1.5 },
  { id: 'prancha_sup', nome: 'prancha de remada em pé', artigo: 'a', loja: 'esportes', preco: 1900, vida: 8, idadeMin: 12, nivel: 2, descricao: 'Inflável, com remo: equilíbrio, silêncio e, às vezes, um mergulho.', lazer: 1.5 },
  { id: 'vara_pesca', nome: 'vara de pesca com molinete', artigo: 'a', loja: 'esportes', preco: 380, vida: 10, idadeMin: 8, nivel: 1, descricao: 'Caixa de iscas, boné e nenhuma pressa.', lazer: 1.5 },
  { id: 'ukulele', nome: 'ukulele', artigo: 'o', loja: 'instrumentos', preco: 380, vida: 12, idadeMin: 6, nivel: 1, descricao: 'Quatro cordas de náilon: em uma semana já sai música.', ajuda: { musica: 0.18, tocar_na_noite: 0.05 } },
  { id: 'maquina_escrever', nome: 'máquina de escrever', artigo: 'a', loja: 'livraria', preco: 850, vida: 40, idadeMin: 10, nivel: 1, descricao: 'Restaurada, com fita nova. Cada erro fica no papel, e o barulho é metade da graça.', ajuda: { escrever: 0.12 } }
];

const c = (nome: string, cor: string): Variante => ({ nome, cor });
export const MATERIAL_66: Record<string, Variante[]> = {
  telescopio: [c('branco', '#ece9e4'), c('azul-marinho', '#2c3e66'), c('preto', '#2b2826')], drone_camera: [c('cinza', '#8d9198'), c('branco', '#ece9e4'), c('preto', '#2b2826')],
  impressora_3d: [c('preta', '#2b2826'), c('laranja', '#e07b2c'), c('branca', '#ece9e4')], maquina_costura: [c('branca', '#ece9e4'), c('verde-água', '#8fc1b5'), c('preta', '#2b2523')],
  batedeira: [c('vermelha', '#b8302a'), c('creme', '#e8dcc2'), c('azul-claro', '#8fb3cf'), c('grafite', '#4d5157')], aquario: [c('móvel de madeira', '#b9773f'), c('móvel preto', '#2b2826'), c('móvel branco', '#ece9e4')],
  rede: [c('listrada azul', '#3a6496'), c('listrada vermelha', '#b5422f'), c('crua', '#e3d5b8'), c('verde', '#4f7a4b')], horta: [c('madeira clara', '#d9a86a'), c('madeira escura', '#8a5a34')],
  patins: [c('brancos', '#f0ede6'), c('rosa', '#e07a9b'), c('pretos', '#2b2826'), c('azuis', '#2f6db3')], skate: [c('vermelho', '#c8372d'), c('verde', '#3f9a52'), c('preto', '#2a2a2c'), c('roxo', '#6b4a96')],
  caiaque: [c('amarelo', '#e2b72d'), c('vermelho', '#c8372d'), c('azul', '#2f6db3'), c('laranja', '#e07b2c')], prancha_sup: [c('turquesa', '#2fa3a8'), c('laranja', '#e07b2c'), c('azul', '#2f6db3')],
  vara_pesca: [c('verde', '#3f6b45'), c('preta', '#2b2826'), c('vermelha', '#a8281f')], ukulele: [c('madeira natural', '#b9773f'), c('azul-celeste', '#6aa8d8'), c('vermelho', '#c8372d'), c('madeira escura', '#6e3f22')],
  maquina_escrever: [c('verde-água', '#7fb0a3'), c('preta', '#2b2523'), c('vermelha', '#b5302a'), c('creme', '#e4d7bb')]
};

export const USOS_66: Record<string, UsoDeCoisa[]> = {
  telescopio: [
    { id: 'observar', rotulo: 'Olhar o céu', pratica: ['ciencias', 0.25], feliz: 2, estresse: -4, textos: ['Demorou uma hora para achar Saturno. Estava lá, com anel e tudo, do tamanho de uma lentilha.', 'As crateras da lua, uma por uma, até o pescoço reclamar.', 'O céu nublou às onze. Às duas da manhã abriu, e você ainda estava lá.'] },
    { id: 'observar_com', rotulo: 'Mostrar o céu a alguém', com: 'perto', rotuloCom: 'Mostrar o céu a {nome}', feliz: 3, prox: 4, textos: ['{nome} olhou Júpiter, ficou em silêncio e pediu para olhar de novo.', 'Você e {nome} dividiram um cobertor e uma nebulosa.'] }
  ],
  drone_camera: [
    { id: 'filmar', rotulo: 'Filmar de cima', pratica: ['fotografia', 0.4], feliz: 2, textos: ['O bairro inteiro cabia na tela. A sua casa, um telhado entre outros mil.', 'Uma gaivota achou o drone uma afronta. A filmagem ficou ótima.'] },
    { id: 'filmar_com', rotulo: 'Voar com alguém', com: 'perto', rotuloCom: 'Voar o drone com {nome}', pratica: ['fotografia', 0.15], feliz: 2, prox: 3, textos: ['{nome} pegou o controle e quase estacionou o drone numa mangueira.', 'A foto de vocês dois, vista de cima, virou papel de parede de {nome}.'] }
  ],
  impressora_3d: [{ id: 'imprimir', rotulo: 'Projetar e imprimir uma peça', pratica: ['programacao', 0.15], feliz: 2, textos: ['O puxador da gaveta, igual ao que quebrou. Custou onze tentativas e trinta centavos.', 'Nove horas imprimindo um dragão articulado. Ninguém precisava dele. Todo mundo quis um.', 'A peça descolou na camada duzentos. De novo.'] }],
  maquina_costura: [
    { id: 'costurar', rotulo: 'Costurar uma roupa', pratica: ['manual', 0.35], feliz: 2, estresse: -2, textos: ['Uma camisa com o molde de uma revista velha. A manga esquerda ficou melhor que a direita.', 'Desmanchou a barra duas vezes; na terceira, ficou reta.', 'A cortina da sala, enfim da altura da janela.'] },
    { id: 'costurar_para', rotulo: 'Costurar para alguém', com: 'perto', rotuloCom: 'Fazer uma roupa para {nome}', pratica: ['manual', 0.25], feliz: 1, prox: 4, textos: ['{nome} vestiu na hora e não tirou até a noite.', 'Você tirou as medidas de {nome} com uma fita e muita risada.'] }
  ],
  batedeira: [
    { id: 'pao', rotulo: 'Fazer pão', pratica: ['cozinha', 0.35], feliz: 2, estresse: -2, textos: ['A casa inteira cheirou a pão às sete da manhã.', 'O primeiro saiu um tijolo. O segundo não durou dez minutos.'] },
    { id: 'bolo_para', rotulo: 'Fazer um bolo para alguém', com: 'perto', rotuloCom: 'Fazer um bolo para {nome}', pratica: ['cozinha', 0.25], prox: 4, feliz: 1, textos: ['Três andares, um deles torto. {nome} pediu justamente uma fatia do torto.', '{nome} repetiu duas vezes e levou um pedaço no guardanapo.'] }
  ],
  aquario: [{ id: 'cuidar', rotulo: 'Cuidar do aquário', feliz: 1, estresse: -5, textos: ['Trocou um terço da água e ficou meia hora olhando, sem perceber.', 'Nasceram filhotes. Você contou catorze; de noite, contou nove.', 'O peixe azul aprendeu a hora da comida. Ou você aprendeu a dele.'] }],
  rede: [
    { id: 'deitar', rotulo: 'Deitar na rede', feliz: 2, estresse: -5, textos: ['Uma perna para fora, um livro no peito, nenhuma página virada.', 'Choveu a tarde toda, e a rede balançou com o vento.', 'Você ia só experimentar. Acordou às seis.'] },
    { id: 'deitar_com', rotulo: 'Dividir a rede', com: 'casa', rotuloCom: 'Dividir a rede com {nome}', feliz: 2, estresse: -3, prox: 3, textos: ['Cabiam dois, apertados. {nome} dormiu primeiro.', 'Você e {nome} discutiram quem ia levantar para buscar água. Ninguém foi.'] }
  ],
  horta: [
    { id: 'plantar', rotulo: 'Cuidar da horta', pratica: ['campo', 0.25], feliz: 2, estresse: -4, textos: ['O primeiro tomate do pé, do tamanho de uma bola de gude. Você o dividiu em quatro.', 'As lagartas chegaram antes à couve. Ficou um pé para elas.', 'Terra embaixo da unha e uma alface que tem gosto de alface.'] },
    { id: 'plantar_com', rotulo: 'Colher com alguém', com: 'casa', rotuloCom: 'Colher com {nome}', pratica: ['campo', 0.1], feliz: 1, prox: 3, textos: ['{nome} arrancou a cenoura cedo demais e comeu assim mesmo.', 'Você e {nome} encheram uma bacia de cheiro-verde e deram metade à vizinhança.'] }
  ],
  patins: [
    { id: 'patinar', rotulo: 'Patinar', forma: 2, feliz: 2, estresse: -3, textos: ['Uma volta inteira no parque sem cair. Na segunda, caiu, cumprimentando alguém.', 'Aprendeu a frear. Já era hora.'] },
    { id: 'patinar_com', rotulo: 'Patinar com alguém', com: 'perto', rotuloCom: 'Patinar com {nome}', forma: 1, feliz: 2, prox: 3, textos: ['{nome} segurou no seu braço, e caíram os dois.', 'De mãos dadas com {nome}, na descida, gritando.'] }
  ],
  skate: [{ id: 'andar', rotulo: 'Andar de skate', forma: 2, feliz: 3, estresse: -3, textos: ['Quarenta tentativas. Na quadragésima primeira, a manobra saiu, e ninguém estava olhando.', 'A calçada nova da avenida é lisa como vidro. Durou até o guarda chegar.', 'Um corte no cotovelo e um sorriso que não saiu do rosto.'] }],
  caiaque: [
    { id: 'remar', rotulo: 'Sair de caiaque', mar: true, forma: 3, feliz: 3, estresse: -5, textos: ['Seis da manhã, a água parada, uma garça que não se mexeu quando você passou.', 'O vento virou na volta. Os braços vão lembrar até quinta.'] },
    { id: 'remar_com', rotulo: 'Remar com alguém', mar: true, com: 'perto', rotuloCom: 'Remar com {nome}', forma: 2, feliz: 2, prox: 4, textos: ['{nome} remava para um lado e você para o outro. Deram três voltas no mesmo lugar.', 'Você e {nome} acharam uma prainha onde não se chega a pé.'] }
  ],
  prancha_sup: [{ id: 'remar_em_pe', rotulo: 'Remar em pé', mar: true, forma: 3, feliz: 2, estresse: -5, textos: ['De pé sobre a água, e o único barulho era o remo.', 'Uma lancha passou longe. A onda chegou perto. Você foi conferir a temperatura da água.'] }],
  vara_pesca: [
    { id: 'pescar', rotulo: 'Pescar', feliz: 2, estresse: -6, textos: ['Cinco horas, dois lambaris e nenhum pensamento.', 'O grande escapou. Ele era, segundo você, deste tamanho.', 'Não pegou nada. Voltou melhor do que foi.'] },
    { id: 'pescar_com', rotulo: 'Pescar com alguém', com: 'perto', rotuloCom: 'Pescar com {nome}', feliz: 2, estresse: -4, prox: 5, textos: ['Você e {nome} quase não falaram. Foi uma das melhores conversas do ano.', '{nome} fisgou o único peixe do dia e contou a história a todo mundo do posto.'] }
  ],
  maquina_escrever: [{ id: 'datilografar', rotulo: 'Escrever à máquina', pratica: ['escrita', 0.35], feliz: 2, estresse: -1, textos: ['Uma página por noite, sem poder apagar. Você passou a pensar antes.', 'Uma carta de verdade, com selo. A resposta demorou duas semanas e valeu.', 'O erro da terceira linha ficou. Ficou bem.'] }],

  /* ---------------- o que já se vendia e não tinha o que fazer ---------------- */
  churrasqueira: [{ id: 'churrasco_com', rotulo: 'Fazer um churrasco', com: 'perto', rotuloCom: 'Chamar {nome} para um churrasco', pratica: ['cozinha', 0.2], feliz: 3, prox: 4, idadeMin: 18, textos: ['{nome} chegou "só para uma horinha" e foi embora às onze da noite.', 'Todo mundo deu palpite no ponto da carne. {nome} acertou.', 'Choveu. Você e {nome} seguraram o guarda-chuva em cima da grelha, revezando.'] }],
  espaco_gourmet: [{ id: 'receber_com', rotulo: 'Receber para um almoço longo', com: 'perto', rotuloCom: 'Receber {nome} para um almoço longo', pratica: ['cozinha', 0.2], feliz: 3, prox: 4, idadeMin: 18, textos: ['O almoço com {nome} virou café, e o café virou janta.', '{nome} perguntou três vezes a receita do molho.'] }],
  forno_pizza: [{ id: 'pizza_com', rotulo: 'Noite de pizza', com: 'perto', rotuloCom: 'Fazer pizza com {nome}', pratica: ['cozinha', 0.25], feliz: 3, prox: 3, idadeMin: 14, textos: ['Noventa segundos no forno. A primeira ficou preta de um lado; {nome} comeu assim mesmo.', '{nome} fez uma pizza em formato de mapa. Não era a intenção.'] }],
  cafeteira: [{ id: 'cafe_com', rotulo: 'Um café bem tirado', com: 'perto', rotuloCom: 'Tirar um café para {nome}', feliz: 1, prox: 3, idadeMin: 14, textos: ['{nome} disse que era melhor que o da padaria. Era.', 'Um café curto com {nome}, e uma hora e meia de assunto.'] }],
  pebolim: [{ id: 'pebolim_com', rotulo: 'Jogar pebolim', com: 'perto', rotuloCom: 'Desafiar {nome} no pebolim', feliz: 3, prox: 3, textos: ['{nome} girou o goleiro. É proibido. Valeu o gol, mesmo assim.', 'Dez a nove. A revanche com {nome} foi na mesma hora.'] }],
  pingue_pongue: [{ id: 'pingue_com', rotulo: 'Jogar pingue-pongue', com: 'perto', rotuloCom: 'Jogar pingue-pongue com {nome}', forma: 1, feliz: 3, prox: 3, textos: ['{nome} tem um saque com efeito que devia ser estudado.', 'Quarenta trocas seguidas com {nome}. A bolinha foi parar embaixo do sofá.'] }],
  fliperama: [
    { id: 'recorde', rotulo: 'Tentar bater o recorde', feliz: 2, estresse: -3, textos: ['Três letras no topo da lista: as suas.', 'Perdeu na última fase, com o polegar dormente. Só mais uma.'] },
    { id: 'fliperama_com', rotulo: 'Jogar de dupla', com: 'perto', rotuloCom: 'Jogar fliperama com {nome}', feliz: 3, prox: 3, textos: ['{nome} salvou a dupla na última vida.', 'Você e {nome} terminaram o jogo que ninguém do bairro terminava.'] }
  ],
  mesa_jogos: [{ id: 'cartas_com', rotulo: 'Uma noite de cartas', com: 'perto', rotuloCom: 'Chamar {nome} para as cartas', feliz: 3, prox: 3, idadeMin: 14, textos: ['Valendo feijão. {nome} saiu com o saco inteiro.', '{nome} blefa mal e ganha mesmo assim.'] }],
  bilhar_profissional: [{ id: 'bilhar_com', rotulo: 'Jogar bilhar com alguém', com: 'perto', rotuloCom: 'Chamar {nome} para o bilhar', feliz: 3, prox: 3, textos: ['{nome} limpou a mesa em seis tacadas e pediu desculpas, sem querer dizer.', 'Uma melhor de sete com {nome}. Foi até a sétima.'] }],
  saco_pancada: [{ id: 'bater', rotulo: 'Bater no saco', pratica: ['lutas', 0.2], forma: 2, estresse: -5, textos: ['Doze minutos de raiva e, no décimo terceiro, só cansaço bom.', 'A mão enfaixada, a sequência que o professor ensinou, o suor no chão.'] }],
  bicicleta_ergometrica: [{ id: 'pedalar', rotulo: 'Pedalar em casa', forma: 3, estresse: -2, textos: ['Vinte quilômetros sem sair da sala. Você sabe o noticiário de cor.', 'Um mês seguido, meia hora por dia. A escada do prédio ficou mais curta.'] }],
  remo_seco: [{ id: 'remar', rotulo: 'Remar', forma: 4, estresse: -2, textos: ['Dois mil metros. Os últimos duzentos, com a cara de quem viu um fantasma.', 'As costas pararam de doer na terceira semana.'] }],
  banheira: [{ id: 'banho', rotulo: 'Um banho demorado', feliz: 2, estresse: -6, textos: ['A água esfriou duas vezes. Você completou as duas.', 'Uma hora sem telefone, sem ninguém, com espuma até o queixo.'] }],
  sauna: [{ id: 'suar', rotulo: 'Uma sessão de sauna', feliz: 1, estresse: -6, idadeMin: 16, textos: ['Quinze minutos, ducha fria, quinze minutos. O corpo desligou e ligou de novo.', 'Saiu com a pele nova e o sono em dia.'] }]
};

/** O cômodo de cada uma (e para onde vai quando ele não existe). */
export const COMODO_66: Record<string, string[]> = {
  telescopio: ['jardim', 'lazer', 'quarto'], drone_camera: ['escritorio', 'quarto'], impressora_3d: ['escritorio', 'garagem', 'quarto'], maquina_costura: ['atelie', 'quarto_extra', 'sala'], batedeira: ['cozinha'],
  aquario: ['sala', 'quarto'], rede: ['lazer', 'jardim', 'sala'], horta: ['jardim', 'lazer', 'cozinha'], patins: ['garagem', 'quarto'], skate: ['garagem', 'quarto'], caiaque: ['garagem', 'lazer', 'sala'],
  prancha_sup: ['garagem', 'lazer', 'quarto'], vara_pesca: ['garagem', 'quarto'], ukulele: ['estudio', 'quarto'], maquina_escrever: ['escritorio', 'biblioteca', 'quarto']
};
export const GRANDES_66 = ['aquario', 'caiaque', 'horta'];
/** Só faz sentido perto de água. */
export const DA_AGUA_66: Record<string, string> = { ...DA_AGUA_75, caiaque: 'Por aqui não há onde remar toda semana: o caiaque viraria enfeite de garagem.', prancha_sup: 'Por aqui não há onde remar toda semana: a prancha ficaria dobrada na caixa.' };
/** Quando cada uma passa a se vender (vidas históricas): aproximações. */
export const COISAS_DESDE_66: Record<string, { desde: number }> = {
  telescopio: { desde: 1955 }, drone_camera: { desde: 2014 }, impressora_3d: { desde: 2014 }, maquina_costura: { desde: 1900 }, batedeira: { desde: 1950 }, aquario: { desde: 1935 }, patins: { desde: 1935 }, skate: { desde: 1970 },
  caiaque: { desde: 1980 }, prancha_sup: { desde: 2009 }, vara_pesca: { desde: 1930 }, ukulele: { desde: 1950 }, maquina_escrever: { desde: 1910 }
};
