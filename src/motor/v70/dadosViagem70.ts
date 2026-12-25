/** VIDA 70 · a grande viagem: as rotas (lugares reais, na época em que dava para passar), as escolhas de cada parada e os imprevistos. */
import type { Efeito70 } from './efeitos70';

/** Alguém do caminho: o que faz (ele, ela), a idade e o que dizer depois. */
export type Gente70 = [ele: string, ela: string, idade: number, sobre: string];
/** `{G}` no conto é quem se conhece ali. `custo` negativo: entra dinheiro. */
export interface OpViagemDado70 { rotulo: string; sobre: string; e: Efeito70; conto: string; gente?: Gente70 }
export interface Etapa70 { nome: string; pais: string; intro: string; ops: OpViagemDado70[] }
export interface Rota70 { id: string; nome: string; sobre: string; regiao: string[]; desde: number; ate?: number; transporte: string; etapas: Etapa70[] }

const o = (rotulo: string, sobre: string, custo: number, feliz: number, estresse: number, conto: string, gente?: Gente70, mais: Efeito70 = {}): OpViagemDado70 =>
  ({ rotulo, sobre, e: { ...mais, ...(custo ? { custo } : {}), ...(feliz ? { feliz } : {}), ...(estresse ? { estresse } : {}) }, conto, gente });
const e = (nome: string, pais: string, intro: string, ...ops: OpViagemDado70[]): Etapa70 => ({ nome, pais, intro, ops });

export const ROTAS70: readonly Rota70[] = [
  { id: 'patagonia', nome: 'Até o fim do mundo', sobre: 'De Montevidéu a Ushuaia, sempre para o sul', regiao: ['america_sul'], desde: 1960, transporte: 'motorhome', etapas: [
    e('Montevidéu', 'UY', 'O motorhome passou a primeira fronteira. O rio aqui parece mar.',
      o('Trabalhar numa pousada', 'Dois meses arrumando quarto', -4000, 3, 2, 'De manhã, arrumar camas; à tarde, nadar. {G} pediu para você ficar até o verão.', ['dono da pousada', 'dona da pousada', 57, 'Guarda um quarto para você em Montevidéu']),
      o('Seguir pela costa', 'Praia vazia e pouca gente', 1800, 4, -4, 'Você passou por três cidades lindas e dormiu ouvindo o mar nas três.')),
    e('Buenos Aires', 'AR', 'Livraria aberta à meia-noite e trânsito o dia inteiro.',
      o('Aprender tango num clube de bairro', 'Quatro semanas de aula', 1500, 6, -2, 'No último dia, {G} disse que você já pisava só no próprio pé.', ['professor de tango', 'professora de tango', 63, 'Ensinou tango num clube de Buenos Aires']),
      o('Lavar pratos num restaurante', 'Dinheiro na mão toda sexta', -3500, 0, 4, 'Mil pratos depois, a cozinha inteira cantou parabéns num dia que nem era o seu aniversário.')),
    e('Península Valdés', 'AR', 'Vento, terra seca e baleia perto da praia.',
      o('Sair de barco para ver as baleias', 'Uma manhã que vira lembrança', 1600, 8, -4, 'Uma baleia passou por baixo do barco e ninguém falou por dez minutos.'),
      o('Ajudar a contar pinguins', 'Trabalho de campo com cama e comida', -1200, 5, 0, 'Você contou pinguins por três semanas com {G}. Um deles fugia da conta de propósito.', ['biólogo', 'bióloga', 34, 'Ainda manda o número de pinguins todo ano'])),
    e('Torres del Paine', 'CL', 'Nevou na estrada. A placa diz que ela abre quando abrir.',
      o('Esperar a estrada abrir', 'Duas semanas de frio, chão bonito', 2000, 5, -3, 'Você nunca dormiu tanto na vida. No décimo dia, o sol bateu nas torres e valeu a espera.'),
      o('Contornar pelo outro lado', 'Mais gasolina', 3200, 2, 3, 'No desvio, {G} pediu carona com um acordeão. Tocou o tempo todo.', ['músico', 'música de rua', 28, 'Ainda manda gravação de acordeão']),
      o('Servir mesa num abrigo', 'A temporada paga bem', -3800, 1, 4, 'Quarenta sopas por noite. No fim, um grupo de desconhecidos aplaudiu a cozinha.')),
    e('Ushuaia', 'AR', 'A estrada acaba numa placa de madeira. Depois dela, só água.',
      o('Navegar pelo canal', 'O passeio mais caro da viagem', 2600, 8, -3, 'O farol apareceu no meio da neblina. Você ficou no convés até não sentir as mãos.'),
      o('Descarregar barco no porto', 'Pesado e bem pago', -4200, 0, 5, 'As costas doeram por uma semana. O dinheiro deu para a volta inteira.'))
  ] },
  { id: 'andes', nome: 'A estrada dos Andes', sobre: 'De La Paz ao mar do Caribe, pelo alto', regiao: ['america_sul'], desde: 1965, transporte: 'ônibus e carona', etapas: [
    e('La Paz', 'BO', 'A cidade fica num buraco no alto. Subir uma ladeira pede fôlego de atleta.',
      o('Descansar até o corpo acostumar', 'Uma semana de chá e pouca escada', 700, 2, -4, 'No quinto dia a dor de cabeça foi embora. No sexto, você subiu a ladeira sem parar.', undefined, { saude: 2 }),
      o('Ensinar português numa escola', 'Um mês de aula, à tarde', -2400, 4, 1, 'A turma de {G} aprendeu a cantar em português e a reclamar também.', ['professor', 'professora', 41, 'Dividiu uma sala de aula com você em La Paz'])),
    e('Cusco', 'PE', 'Todo mundo na praça parece estar indo para a mesma montanha.',
      o('Fazer a trilha até Machu Picchu', 'Quatro dias a pé', 2400, 9, -3, 'Você chegou antes do sol. A neblina abriu em dois minutos, como uma porta.', undefined, { saude: 1 }),
      o('Trabalhar no albergue', 'Recepção da noite', -2600, 1, 3, 'Às três da manhã, alguém sempre perdia a chave. Você decorou desculpas em seis línguas.')),
    e('Lima', 'PE', 'Céu cinza, mar embaixo do barranco e comida em cada esquina.',
      o('Fazer um curso de cozinha', 'Três semanas entre limão e pimenta', 1700, 6, -2, '{G} provou o seu ceviche e ficou em silêncio. Depois pediu mais.', ['cozinheiro', 'cozinheira', 49, 'Manda receita sem dizer a quantidade de nada']),
      o('Vender artesanato na feira', 'Ganha pouco e conversa muito', -1800, 3, 1, 'Você vendeu onze pulseiras e comprou nove.')),
    e('Quito', 'EC', 'O ônibus passa por cima da linha do Equador e ninguém olha para a janela.',
      o('Subir até a beira do vulcão', 'Frio, guia e bota alugada', 1500, 7, -2, 'Lá em cima o ar não chegava. A vista, sim.'),
      o('Colher rosas numa fazenda', 'Oito horas por dia, cinco semanas', -3200, 0, 4, 'Você cortou rosas para o mundo inteiro. {G} separou um maço torto para levar.', ['agricultor', 'agricultora', 52, 'Trabalha com rosas perto de Quito'])),
    e('Cartagena', 'CO', 'Muro antigo, calor de panela e o mar do Caribe no fim da rua.',
      o('Alugar um quarto de frente para o mar', 'Dez dias sem relógio', 2500, 7, -7, 'No terceiro dia você parou de perguntar que dia era.'),
      o('Tocar o café de uma família', 'Um mês atrás do balcão', -2800, 3, 2, 'A família toda opinava no café. O movimento dobrou, e as opiniões também.'))
  ] },
  { id: 'litoral', nome: 'O litoral inteiro do Brasil', sobre: 'De Paraty aos Lençóis, com o mar sempre à direita', regiao: ['america_sul'], desde: 1973, transporte: 'motorhome', etapas: [
    e('Paraty', 'BR', 'O motor esquentou no terceiro dia, na subida da serra.',
      o('Aprender a consertar', 'Uma semana na oficina', 900, 3, 1, '{G} consertou com arame, aceitou café e ensinou você a fazer o mesmo.', ['mecânico', 'mecânica', 46, 'Atende o telefone quando o motor falha']),
      o('Trocar as peças e seguir', 'Caro, mas dorme-se em paz', 2800, 1, -4, 'O motor voltou manso. A maré alta entrou na rua e lavou os pneus.')),
    e('Trancoso', 'BR', 'Uma igreja branca, um gramado enorme e o mar lá embaixo.',
      o('Cuidar de uma pousada na baixa temporada', 'Cama, comida e salário', -3600, 4, 0, 'Em dois meses vieram nove hóspedes. Você leu todos os livros da estante.'),
      o('Andar até Caraíva pela praia', 'A pé, com a mochila', 700, 6, -4, 'Foram quatro horas de areia. O rio no fim do caminho foi o melhor banho da viagem.', undefined, { saude: 1 })),
    e('Olinda', 'BR', 'Ladeira, sol e um som de tambor que nunca se sabe de onde vem.',
      o('Entrar num grupo de maracatu', 'Ensaio toda terça', 800, 7, -3, 'O tambor pesava. Na quarta semana, {G} parou de corrigir e começou a sorrir.', ['mestre de maracatu', 'mestra de maracatu', 58, 'Comanda o tambor numa ladeira de Olinda']),
      o('Vender comida na praça', 'Trabalha de tarde, à noite passeia', -2600, 2, 2, 'O segredo era o molho. O segredo do molho era ter pouco.')),
    e('Jericoacoara', 'BR', 'A estrada acabou uma hora atrás. Daqui em diante é duna.',
      o('Pagar um guia para as dunas', 'Chega inteiro e vê mais', 1600, 7, -3, '{G} achava o caminho pelo vento. Você achou que era brincadeira até dar certo.', ['guia', 'guia', 37, 'Conhece as dunas pelo vento']),
      o('Ir por conta própria', 'Barato, se não atolar', 500, 3, 6, 'Atolou. Atolou de novo. Na terceira vez, uma família inteira empurrou.'),
      o('Dar uma mão na cozinha de um bar', 'O jantar sai de graça', -2200, 1, 2, 'Você descascou camarão até sonhar com isso.')),
    e('Lençóis Maranhenses', 'BR', 'Areia branca até o horizonte, com lagoa no meio.',
      o('Atravessar a pé, em três dias', 'Com guia e rede para dormir', 1900, 9, -5, 'À noite não havia uma luz acesa em lugar nenhum, só as de cima.', undefined, { saude: 1 }),
      o('Ficar na vila e ajudar na pesca', 'Um mês de rede e madrugada', -2400, 4, 0, 'O primeiro peixe grande foi seu. A foto, tremida, foi de {G}.', ['pescador', 'pescadora', 44, 'Tem uma foto tremida de você com um peixe']))
  ] },
  { id: 'rota66', nome: 'De costa a costa', sobre: 'De Nova York a São Francisco, por estrada antiga', regiao: ['america_norte', 'america_central_caribe'], desde: 1955, transporte: 'carro usado', etapas: [
    e('Nova York', 'US', 'O carro usado custou menos que o estacionamento da semana.',
      o('Passar um mês na cidade', 'Quarto pequeno, cidade enorme', 3800, 6, 1, 'Você andou até gastar o sapato e viu a cidade acordar do alto de uma ponte.'),
      o('Trabalhar numa mudança', 'Escada, sofá e gorjeta', -3200, 0, 4, 'Quinto andar, sem elevador, piano. {G} repetia que o próximo seria no térreo.', ['carregador', 'carregadora', 31, 'Carregou um piano com você no quinto andar'])),
    e('Nova Orleans', 'US', 'Calor, música na calçada e comida que faz chorar.',
      o('Seguir uma banda pela rua', 'Uma semana de noite virada', 1600, 8, -2, 'No domingo, a banda de {G} atravessou o bairro e você foi atrás, no meio de todo mundo.', ['trompetista', 'trompetista', 55, 'Toca trompete na calçada em Nova Orleans']),
      o('Servir café da manhã', 'Das cinco às onze', -2900, 1, 3, 'Você aprendeu a levar seis pratos de uma vez. Derrubou só um, no primeiro dia.')),
    e('Santa Fé', 'US', 'Casa de barro, céu enorme e cheiro de pimenta seca.',
      o('Fazer cerâmica num ateliê', 'Quinze dias de barro', 1400, 6, -5, 'O primeiro vaso ficou torto. Foi o único que você quis guardar.'),
      o('Pintar a cerca de um rancho', 'Um quilômetro de cerca', -3000, 1, 2, 'Quando você terminou a última tábua, a primeira já pedia tinta.')),
    e('Grand Canyon', 'US', 'O chão acaba de repente. O rio lá embaixo parece um fio.',
      o('Descer até o rio', 'Dois dias de caminhada', 900, 9, -3, 'Descer foi fácil. A subida você conta até hoje.', undefined, { saude: 1 }),
      o('Trabalhar na temporada do parque', 'Alojamento e salário', -4000, 4, 2, 'Todo fim de tarde você e {G} iam ver a cor da pedra mudar. Nunca foi a mesma.', ['guarda do parque', 'guarda do parque', 39, 'Vê o Grand Canyon mudar de cor todo dia'])),
    e('São Francisco', 'US', 'Neblina, ladeira e o fim da estrada, com um oceano na frente.',
      o('Gastar o que sobrou num bom jantar', 'Mesa na janela', 1500, 6, -3, 'A conta deu medo. A vista da baía pagou metade.'),
      o('Vender o carro e trabalhar no porto', 'Rende até o último dia', -4500, 0, 3, 'O carro saiu com o cheiro da viagem inteira dentro. Você ficou olhando até ele virar a esquina.'))
  ] },
  { id: 'panamericana', nome: 'Do México ao Panamá', sobre: 'Vulcão, lago e ônibus colorido', regiao: ['america_norte', 'america_central_caribe'], desde: 1998, transporte: 'ônibus', etapas: [
    e('Oaxaca', 'MX', 'O mercado tem vinte tipos de pimenta e cada barraca diz que a dela é a certa.',
      o('Aprender a fazer mole', 'Uma cozinha de família', 1100, 6, -2, 'Trinta ingredientes e um dia inteiro no fogão. {G} só provou no fim, e aprovou.', ['cozinheiro', 'cozinheira', 61, 'Guarda a receita de mole da avó']),
      o('Ajudar numa oficina de tapete', 'Paga por peça', -2200, 3, 1, 'Você passou um mês no tear. O tapete vendido tem um erro que só você sabe onde está.')),
    e('Antigua', 'GT', 'Rua de pedra e um vulcão que solta fumaça na hora do café.',
      o('Dormir no alto do vulcão', 'Barraca, frio e guia', 900, 9, -2, 'O vulcão do lado cuspiu fogo a noite toda. Ninguém dormiu, nem quis.'),
      o('Trabalhar na colheita do café', 'Seis semanas de encosta', -2600, 1, 4, 'O cesto nunca enchia. {G} colhia o dobro e ainda contava história.', ['agricultor', 'agricultora', 48, 'Colhe café perto de Antigua'])),
    e('Granada', 'NI', 'Casas de todas as cores e um lago que parece mar.',
      o('Atravessar o lago até Ometepe', 'Uma semana na ilha', 800, 6, -5, 'Dois vulcões, uma rede e nenhum compromisso.'),
      o('Pintar casas na cidade', 'Tinta, sol e pagamento no sábado', -2400, 2, 2, 'Você pintou uma casa de amarelo. O vizinho pediu a dele de um amarelo mais forte.')),
    e('Monteverde', 'CR', 'A floresta fica dentro da nuvem. Tudo pinga.',
      o('Andar na copa das árvores', 'Ponte, cabo e coragem', 1700, 7, -1, 'Você viu um quetzal por três segundos. O guia disse que tinha gente esperando há anos.'),
      o('Ser voluntário na reserva', 'Cama e comida em troca de trilha limpa', -600, 5, -3, 'Um mês de facão e bota molhada com {G}. A trilha hoje tem uma placa que você pregou.', ['guarda-florestal', 'guarda-florestal', 42, 'Cuida da trilha que você ajudou a abrir'])),
    e('Cidade do Panamá', 'PA', 'Prédio alto de um lado, casario do outro e navio na fila.',
      o('Passar o canal de barco', 'De um oceano ao outro', 1900, 7, -2, 'Você tomou café num oceano e jantou no outro.'),
      o('Trabalhar num barco até a volta', 'Limpeza de convés, um mês', -3700, 2, 3, 'O barco ia e voltava do mesmo lugar. Você ficou com o melhor sono da viagem.'))
  ] },
  { id: 'mediterraneo', nome: 'Do Atlântico ao Egeu', sobre: 'Do Porto às ilhas gregas, pelo sul da Europa', regiao: ['europa'], desde: 1955, transporte: 'trem', etapas: [
    e('Porto', 'PT', 'Chove de lado. O rio passa embaixo e a cidade sobe.',
      o('Trabalhar na vindima', 'Três semanas no Douro', -3000, 4, 2, 'Você pisou uva de braço dado com {G} e vinte desconhecidos, todos cantando errado.', ['vinhateiro', 'vinhateira', 54, 'Manda uma garrafa todo ano']),
      o('Alugar um quarto na Ribeira', 'Três semanas olhando o rio', 2000, 5, -5, 'A vizinha de baixo deixava sopa na sua porta sem dizer nada.')),
    e('Granada', 'ES', 'Laranjeira na calçada e a Alhambra acesa lá em cima.',
      o('Ver a Alhambra ao amanhecer', 'Ingresso e guia', 900, 7, -3, 'A água corria pelo chão das salas. Você saiu falando baixo.'),
      o('Tocar o balcão de um bar', 'Noites compridas', -3100, 2, 4, 'Você aprendeu cem pedidos e um xingamento carinhoso.')),
    e('Marselha', 'FR', 'Porto velho, vento forte e barco que chega de todo lugar.',
      o('Passar uma semana nas calanques', 'Pedra branca e água azul', 1500, 7, -5, 'A trilha acabava dentro do mar. Você também.'),
      o('Descarregar peixe no porto', 'Das quatro às dez', -3600, 0, 4, '{G} gritava o preço do peixe como quem canta. Você só carregava caixa e ria.', ['peixeiro', 'peixeira', 50, 'Vende peixe aos gritos em Marselha'])),
    e('Nápoles', 'IT', 'Roupa no varal, buzina e o Vesúvio atrás de tudo.',
      o('Aprender a fazer pizza', 'Quinze dias diante do forno', 1300, 7, -2, 'A primeira saiu quadrada. {G} comeu mesmo assim, por educação.', ['pizzaiolo', 'pizzaiola', 45, 'Comeu a sua primeira pizza por educação']),
      o('Dar aula particular', 'Porta em porta, um mês', -2700, 2, 2, 'O aluno não aprendeu a gramática. A avó dele, na cozinha, aprendeu toda.')),
    e('Naxos', 'GR', 'Casa branca, vento e cabra no meio da estrada.',
      o('Ficar na ilha sem plano', 'Um mês de mar', 2200, 8, -8, 'Você acordava com o sol e dormia com ele. Fazia anos que isso não acontecia.', undefined, { saude: 1 }),
      o('Trabalhar numa taberna', 'A temporada inteira', -4000, 3, 3, 'No último dia fecharam a taberna para você poder sentar.'))
  ] },
  { id: 'norte', nome: 'Até o sol da meia-noite', sobre: 'De Amsterdã às ilhas da Noruega', regiao: ['europa'], desde: 1960, transporte: 'trem e balsa', etapas: [
    e('Amsterdã', 'NL', 'Mais bicicleta que gente. Mais água que rua.',
      o('Comprar uma bicicleta e seguir nela', 'Economiza passagem, gasta perna', 900, 6, -3, 'Choveu em nove dos dez dias. No décimo, você nem precisava de sol.', undefined, { saude: 2 }),
      o('Trabalhar no campo de flores', 'Cinco semanas de tulipa', -3400, 2, 3, 'Você e {G} encheram caixas de tulipa até perder a conta das cores.', ['florista', 'florista', 36, 'Trabalha com tulipas perto de Amsterdã'])),
    e('Copenhague', 'DK', 'Tudo é caro e todo mundo parece descansado.',
      o('Ficar num barco alugado', 'Cama que balança', 2600, 5, -5, 'O canal congelou de um lado. Do outro, um pato morava na sua janela.'),
      o('Trabalhar numa padaria', 'Começa às quatro da manhã', -3500, 2, 3, 'O pão saía quando a cidade ainda dormia. Você nunca mais comeu pão velho sem reclamar.')),
    e('Estocolmo', 'SE', 'Catorze ilhas e uma barca para cada uma.',
      o('Passar uma semana no arquipélago', 'Cabana sem luz', 1800, 7, -7, 'A cabana tinha um fogão, uma mesa e silêncio. Era o suficiente.'),
      o('Cuidar de crianças de uma família', 'Quarto, comida e salário', -3000, 2, 3, 'As crianças de {G} corrigiam a sua pronúncia e escondiam os seus sapatos.', ['arquiteto', 'arquiteta', 38, 'As crianças ainda perguntam de você em Estocolmo'])),
    e('Rovaniemi', 'FI', 'Às duas da tarde já é noite. Ou é dia o tempo todo, conforme o mês.',
      o('Esperar a aurora', 'Uma semana de noite fria', 2000, 9, -3, 'Ela veio na última noite, verde, sem barulho nenhum. Ninguém tirou a mão do bolso.'),
      o('Trabalhar com os cães de trenó', 'Alimentar, limpar, correr', -2800, 5, 1, 'Quarenta cães e cada um com um nome. {G} jurava que eles sabiam o seu.', ['criador de cães', 'criadora de cães', 47, 'Cria quarenta cães de trenó'])),
    e('Lofoten', 'NO', 'Montanha caindo no mar e casa vermelha em cima da pedra.',
      o('Ver o sol da meia-noite', 'Barraca na praia', 1200, 9, -5, 'O sol desceu, encostou no mar e subiu de novo. Você ficou sem saber se dizia boa noite.'),
      o('Trabalhar no bacalhau', 'Frio, sal e bom dinheiro', -5000, -1, 5, 'Você nunca mais tirou o cheiro daquele casaco. O dinheiro, sim, durou.'))
  ] },
  { id: 'medinas', nome: 'As medinas e o deserto', sobre: 'De Tânger ao Cairo, com o Saara do lado', regiao: ['africa', 'europa'], desde: 1980, transporte: 'trem, ônibus e balsa', etapas: [
    e('Tânger', 'MA', 'Dois mares na mesma janela. O chá chega antes da conversa.',
      o('Ficar numa casa da medina', 'Terraço e chá de hortelã', 1400, 6, -4, 'Você se perdeu todos os dias. No fim, as crianças da rua já apontavam o caminho sem você perguntar.'),
      o('Ajudar numa livraria', 'Um mês entre caixas', -1800, 3, 0, 'A livraria de {G} tinha livro em cinco línguas e um gato que mandava em tudo.', ['livreiro', 'livreira', 59, 'Tem uma livraria e um gato em Tânger'])),
    e('Merzouga', 'MA', 'A última cidade antes da areia.',
      o('Dormir no deserto', 'Camelo, tenda e céu', 1500, 9, -4, 'Ninguém falou por uma hora. Foi a melhor conversa da viagem.'),
      o('Trabalhar numa hospedaria', 'A temporada do frio', -2300, 3, 2, 'De noite fazia frio de verdade. {G} aquecia o pão na brasa e contava dos avós.', ['hospedeiro', 'hospedeira', 51, 'Tem uma hospedaria na beira do Saara'])),
    e('Túnis', 'TN', 'Jasmim na porta, ruína romana no fim da linha do trem.',
      o('Visitar Cartago e o sul', 'Dez dias de estrada', 1300, 6, -2, 'As colunas estavam ali, de frente para o mar, sem ninguém cobrando pressa.'),
      o('Dar aula de língua', 'Um mês, à noite', -2400, 2, 2, 'A turma queria aprender letra de música. Você cantou mal, por profissão.')),
    e('Djerba', 'TN', 'Uma ilha baixa, de casa branca e pote de barro.',
      o('Não fazer nada por três semanas', 'Mar raso e sombra', 1600, 5, -8, 'Você terminou um livro, começou outro e não lembra de nenhum dos dois.'),
      o('Trabalhar numa olaria', 'Barro até o cotovelo', -2000, 4, 1, 'O pote de {G} saía em um minuto. O seu, em uma tarde.', ['oleiro', 'oleira', 62, 'Faz potes de barro em Djerba'])),
    e('Cairo', 'EG', 'Buzina, poeira e, atrás do último prédio, as pirâmides.',
      o('Subir o Nilo de barco', 'Quatro dias até Luxor', 2400, 8, -4, 'O barco ia devagar. As crianças na margem acenavam para todos os barcos, sem escolher.'),
      o('Ajudar numa oficina de papel', 'Paga por semana', -2100, 2, 1, 'Você voltou com as mãos tingidas e um calendário que nunca vai usar.'))
  ] },
  { id: 'indico', nome: 'Do Cabo ao Índico', sobre: 'Da Cidade do Cabo a Zanzibar, por terra', regiao: ['africa'], desde: 1996, transporte: 'jipe', etapas: [
    e('Cidade do Cabo', 'ZA', 'A montanha é reta em cima, com uma nuvem por toalha.',
      o('Equipar o jipe direito', 'Pneu, água e ferramenta', 2600, 1, -5, 'O jipe saiu pesado e pronto. Você usou quase tudo antes do terceiro país.'),
      o('Trabalhar numa vinícola', 'A colheita paga', -3300, 3, 2, '{G} dizia que uva se escolhe pelo som. Você ouviu uva por seis semanas.', ['enólogo', 'enóloga', 44, 'Escolhe uva pelo som, no Cabo'])),
    e('Sossusvlei', 'NA', 'Duna vermelha e um lago seco com árvores mortas de pé.',
      o('Subir a duna de madrugada', 'Uma hora de areia', 800, 8, -3, 'Um passo para cima, meio para baixo. O sol chegou junto com você.', undefined, { saude: 1 }),
      o('Consertar cerca numa fazenda', 'Um mês de arame', -2700, 0, 3, 'O vizinho mais perto ficava a setenta quilômetros e veio jantar assim mesmo.')),
    e('Maun', 'BW', 'O rio chega aqui e vira pântano, no meio do deserto.',
      o('Entrar no delta de canoa', 'Três dias com guia', 2300, 9, -3, 'Um elefante atravessou na frente da canoa de {G}. A canoa esperou, muito quieta.', ['guia de canoa', 'guia de canoa', 40, 'Fez a canoa esperar o elefante']),
      o('Cozinhar num acampamento', 'Fogo de lenha para vinte', -3000, 2, 3, 'Os macacos levaram o pão duas vezes. Na terceira, você já servia com a tampa.')),
    e('Livingstone', 'ZM', 'Dá para ouvir a queda d\'água da rua principal.',
      o('Ver as cataratas de perto', 'Capa de chuva não resolve', 900, 8, -2, 'Você voltou com água até dentro do ouvido, e rindo de nervoso.'),
      o('Ajudar numa escola', 'Cama, comida e um pouco de dinheiro', -900, 6, 0, 'A turma de {G} tinha sessenta crianças. Em um mês, você sabia o nome de cinquenta.', ['professor', 'professora', 35, 'Dá aula para sessenta crianças'])),
    e('Zanzibar', 'TZ', 'Cheiro de cravo, porta entalhada e barco de vela torta.',
      o('Ficar numa cabana na praia', 'Três semanas de maré', 1700, 8, -7, 'A maré ia embora de manhã e voltava à tarde. Você marcou o dia por ela.'),
      o('Trabalhar num barco de mergulho', 'Tanque, corda e sol', -3400, 5, 2, 'Você viu mais peixe que gente em um mês.'))
  ] },
  { id: 'mekong', nome: 'O Mekong devagar', sobre: 'Da Tailândia a Angkor, de barco e de ônibus', regiao: ['asia'], desde: 1994, transporte: 'barco e ônibus', etapas: [
    e('Chiang Mai', 'TH', 'Trezentos templos e uma moto em cada porta.',
      o('Fazer um curso de cozinha', 'Mercado cedo, fogo à tarde', 900, 6, -2, '{G} pediu para você provar a pimenta pequena primeiro. Era a pior.', ['cozinheiro', 'cozinheira', 43, 'Fez você provar a pimenta errada']),
      o('Dar aula de língua', 'Dois meses numa escola', -2800, 3, 1, 'No último dia, cada criança trouxe uma flor. Faltou lugar para segurar.')),
    e('Luang Prabang', 'LA', 'O rio é marrom, largo e não tem pressa nenhuma.',
      o('Descer o Mekong de barco', 'Dois dias num banco de madeira', 700, 7, -5, 'O barco parava em cada aldeia para deixar um saco de arroz e uma galinha.'),
      o('Ajudar na biblioteca da cidade', 'Um mês, com um pouco de dinheiro', -900, 5, -2, 'Você e {G} levavam livro de barco para as aldeias. Voltavam sempre sem nenhum.', ['bibliotecário', 'bibliotecária', 33, 'Leva livros de barco pelo Mekong'])),
    e('Hanói', 'VN', 'Atravessar a rua é ir andando e confiar.',
      o('Alugar uma moto até a baía', 'Uma semana de estrada', 1300, 7, 1, 'A chuva pegou você no alto da serra. Uma senhora abriu a porta antes de você bater.'),
      o('Trabalhar num café', 'Ovo batido e gelo', -2300, 2, 2, 'Você aprendeu a fazer café com ovo e parou de achar estranho.')),
    e('Siem Reap', 'KH', 'As raízes das árvores seguram os templos de pé.',
      o('Passar três dias em Angkor', 'De bicicleta, desde cedo', 1000, 9, -3, 'No templo mais longe não havia ninguém. Só um menino vendendo água e contando a história inteira do lugar.'),
      o('Ajudar numa obra de restauro', 'Carregar, numerar, limpar', -1900, 4, 2, 'Cada pedra tinha um número. {G} sabia o lugar de todas.', ['restaurador', 'restauradora', 56, 'Sabe o lugar de cada pedra em Angkor'])),
    e('Krabi', 'TH', 'Pedra alta saindo do mar e barco comprido de madeira.',
      o('Aprender a mergulhar', 'Curso de duas semanas', 2100, 8, -4, 'Embaixo d\'água não dava para pensar em mais nada.'),
      o('Cuidar de um hotel pequeno', 'Até a volta', -3200, 3, 1, 'O hotel tinha oito quartos e uma goteira que mudava de lugar.'))
  ] },
  { id: 'japao', nome: 'O Japão de ponta a ponta', sobre: 'De Hokkaido a Okinawa, seguindo a estação', regiao: ['asia'], desde: 1974, transporte: 'trem', etapas: [
    e('Sapporo', 'JP', 'Neve até a janela e sopa quente em cada esquina.',
      o('Trabalhar numa estação de esqui', 'A temporada inteira', -3900, 3, 3, 'Você passou o inverno alugando botas. Sabia o número do pé de meia cidade.'),
      o('Passar as tardes nas termas', 'Água quente, neve na cabeça', 1700, 6, -8, 'Um macaco dormia na água do lado de fora. Fazia sentido.', undefined, { saude: 1 })),
    e('Tóquio', 'JP', 'Milhões de pessoas e quase nenhum barulho no trem.',
      o('Alugar um quarto por um mês', 'Seis metros quadrados', 3000, 6, 1, 'Você jantou todo dia no balcão de {G}. No fim, o prato chegava sem pedir.', ['cozinheiro', 'cozinheira', 60, 'Servia o seu prato sem você pedir']),
      o('Ensinar conversação', 'Aula em café, por hora', -3700, 2, 3, 'Um aluno de setenta anos queria viajar sozinho. No último dia, mostrou a passagem.')),
    e('Quioto', 'JP', 'Mil templos. Você jura que vai ver só três.',
      o('Aprender a cerimônia do chá', 'Dez aulas de paciência', 1600, 6, -7, 'Na décima aula, {G} disse que o seu chá estava quase certo. Foi um elogio enorme.', ['mestre de chá', 'mestra de chá', 67, 'Achou o seu chá quase certo']),
      o('Varrer o jardim de um templo', 'Cama simples e um pouco de dinheiro', -900, 4, -5, 'Folha caía mais rápido do que você varria. O monge achava ótimo.')),
    e('Hiroshima', 'JP', 'Uma cidade inteira nova, em volta de uma ruína que ficou.',
      o('Passar o dia no memorial', 'Entrada barata, dia pesado', 200, 2, 0, 'Você dobrou um pássaro de papel e deixou junto dos outros milhares.'),
      o('Trabalhar na colheita de ostras', 'Um mês na baía', -3000, 1, 3, 'A mão cortou, sarou e endureceu. A ostra, você aprendeu a gostar.')),
    e('Okinawa', 'JP', 'Outro mar, outra comida e gente de cem anos na horta.',
      o('Ficar na aldeia dos centenários', 'Um mês de horta e conversa', 1300, 7, -6, 'Uma senhora de cento e dois anos corrigiu o seu jeito de segurar a enxada.', undefined, { saude: 2 }),
      o('Trabalhar num barco de turismo', 'Sol e corda', -3300, 3, 2, '{G}, no leme, conhecia cada tartaruga. Ou inventava muito bem.', ['capitão de barco', 'capitã de barco', 53, 'Conhece as tartarugas de Okinawa']))
  ] },
  { id: 'caucaso', nome: 'De Istambul ao Cáucaso', sobre: 'Até as montanhas da Armênia', regiao: ['asia', 'europa'], desde: 2000, transporte: 'ônibus e carona', etapas: [
    e('Istambul', 'TR', 'De um lado da ponte é um continente; do outro, outro.',
      o('Passar um mês na cidade', 'Barca, chá e gato', 2100, 6, -2, 'Você deu nome a onze gatos. Dez já tinham nome.'),
      o('Trabalhar num hotel', 'Turno da noite', -3000, 1, 3, 'Na portaria, {G} jogava gamão e nunca deixou você ganhar.', ['porteiro', 'porteira', 58, 'Nunca deixou você ganhar no gamão'])),
    e('Capadócia', 'TR', 'Casa cavada na pedra e balão no céu, às cinco da manhã.',
      o('Voar de balão', 'Caro e rápido', 2300, 8, -2, 'Não fazia barulho nenhum. Só, de vez em quando, o fogo.'),
      o('Andar pelos vales', 'De graça, com água na mochila', 100, 6, -4, 'No fim do vale havia uma igreja pintada dentro da pedra, sem porta e sem fila.', undefined, { saude: 1 })),
    e('Trebizonda', 'TR', 'O mar Negro, montanha verde e chá plantado até a beira da rua.',
      o('Colher chá', 'Um mês de encosta', -2300, 2, 3, 'A família de {G} colhia cantando. Você colhia tentando não cair.', ['agricultor', 'agricultora', 49, 'Colhe chá na encosta do mar Negro']),
      o('Subir aos pastos do verão', 'Uma semana de montanha', 800, 6, -5, 'Lá em cima só havia vaca, neblina e queijo. Foi ótimo.')),
    e('Tbilisi', 'GE', 'Varanda de madeira, banho de enxofre e mesa que não acaba.',
      o('Aceitar o convite para jantar', 'Leva vinho e tempo', 600, 9, -3, 'O jantar durou nove horas e catorze brindes. {G} fez um só para a sua família.', ['produtor de vinho', 'produtora de vinho', 55, 'Brindou à sua família numa mesa em Tbilisi']),
      o('Trabalhar num albergue', 'Recepção e café', -2200, 2, 2, 'Você escreveu num caderno o caminho para dezessete lugares. O caderno ainda está lá.')),
    e('Erevan', 'AM', 'A montanha do outro lado da fronteira aparece em dia claro.',
      o('Ir aos mosteiros da montanha', 'Carro alugado e estrada ruim', 1300, 7, -3, 'O mosteiro estava aberto, sem ninguém. A vela que você acendeu era a segunda do dia.'),
      o('Ajudar na colheita do damasco', 'Três semanas de escada', -2000, 4, 1, 'Você comeu mais do que colheu. Ninguém reclamou.'))
  ] },
  { id: 'australia', nome: 'A volta da Austrália', sobre: 'De Sydney ao deserto, com um pulo na Nova Zelândia', regiao: ['oceania'], desde: 1975, transporte: 'van', etapas: [
    e('Sydney', 'AU', 'A van usada veio com um colchão, uma panela e areia de outros donos.',
      o('Arrumar a van antes de sair', 'Freio, bateria e cama nova', 2700, 2, -4, 'A van passou a cheirar a madeira. Durou uma semana.'),
      o('Trabalhar na construção', 'Seis semanas, paga bem', -4800, -1, 5, '{G} chamava todo mundo pelo apelido. O seu você prefere não contar.', ['pedreiro', 'pedreira', 45, 'Ainda usa o seu apelido da obra'])),
    e('Cairns', 'AU', 'Floresta de um lado, recife do outro.',
      o('Mergulhar na barreira de coral', 'Um dia inteiro de barco', 1900, 9, -3, 'Uma tartaruga passou do lado, olhou e não achou nada de mais.'),
      o('Colher bananas', 'Um mês de calor', -3800, 0, 5, 'O cacho pesava quarenta quilos e tinha sempre uma aranha.')),
    e('Uluru', 'AU', 'Dois dias de estrada reta até uma pedra vermelha.',
      o('Ouvir a história da pedra', 'Caminhada com guia do lugar', 700, 8, -4, '{G} contou só a parte que podia contar. Já era muito.', ['guia', 'guia', 61, 'Contou a parte da história que podia contar']),
      o('Trabalhar no posto da estrada', 'O único em duzentos quilômetros', -3300, 1, 2, 'Todo carro que passava parava. Todo mundo tinha uma história e pouca gasolina.')),
    e('Hobart', 'AU', 'Uma ilha fria, com maçã, chuva e feira no sábado.',
      o('Fazer a trilha da costa', 'Seis dias com a casa nas costas', 900, 7, -4, 'No quarto dia parou de doer. No sexto, você não queria chegar.', undefined, { saude: 2 }),
      o('Colher maçãs', 'Paga por caixote', -3500, 2, 3, 'Você e {G} fizeram uma aposta por caixote. Você deve onze maçãs.', ['agricultor', 'agricultora', 29, 'Diz que você ainda deve onze maçãs'])),
    e('Queenstown', 'NZ', 'Lago, montanha e gente pulando de tudo que é alto.',
      o('Pular também', 'Dez segundos caros', 1200, 8, 2, 'Você gritou uma palavra que não vai repetir para a família.'),
      o('Trabalhar na estação de esqui', 'Até o fim da neve', -4300, 3, 3, 'No último dia de neve, a equipe desceu a montanha inteira junta, de noite, com lanternas.'))
  ] }
];

export interface CtxEstrada70 { veiculo: string; lugar: string; A?: string }
/** Os imprevistos: um lugar qualquer, um problema de verdade. */
export interface Imprevisto70 { id: string; titulo: string; texto: (c: CtxEstrada70) => string; com?: boolean; proprio?: boolean; ops: (c: CtxEstrada70) => OpViagemDado70[] }
export const IMPREVISTOS70: readonly Imprevisto70[] = [
  { id: 'mochila', titulo: 'A mochila sumiu', texto: c => `Em ${c.lugar}, a mochila estava no banco e, um minuto depois, não estava.`, ops: () => [
    o('Comprar o que faltava', 'Roupa, remédio e cadeado', 1400, -1, 2, 'Você comprou metade do que tinha e não sentiu falta da outra metade.'), o('Procurar até achar', 'Uma semana perdida', 0, -1, 6, 'A mochila apareceu na delegacia, sem o dinheiro e com o diário dentro.')] },
  { id: 'febre', titulo: 'Uma febre que não passa', texto: c => `Três dias de cama em ${c.lugar}. O teto do quarto tem quarenta e duas tábuas.`, ops: () => [
    o('Pagar um médico', 'Consulta, exame e remédio', 1200, 0, -2, 'Era uma infecção simples. Uma semana depois você comeu por três.'), o('Esperar passar', 'O corpo que se vire', 0, -2, 4, 'Passou, em duas semanas. O corpo cobrou depois.', undefined, { saude: -6 })] },
  { id: 'motor', titulo: 'O motor parou', texto: () => 'Quatro horas sem ver outro carro, e o motor fez um barulho novo.', proprio: true, ops: () => [
    o('Chamar o guincho', 'Longe e caro', 2300, 0, 1, 'O guincho levou nove horas. O conserto, vinte minutos.'), o('Tentar consertar', 'Arame, fé e tempo', 300, 1, 6, 'Funcionou na quinta tentativa. Você passou o dia seguinte falando disso.')] },
  { id: 'saudade', titulo: 'A saudade bateu', texto: c => `Um cheiro de comida em ${c.lugar} lembrou a casa. O telefone está ali.`, ops: () => [
    o('Ligar e falar por uma hora', 'A conta vem alta', 250, 2, -4, 'Do outro lado brigaram pelo telefone. Você desligou com a voz diferente.'), o('Escrever cartas', 'Uma tarde na mesa', 30, 2, -2, 'Você escreveu quatro cartas. A melhor ficou sem mandar.')] },
  { id: 'briga', titulo: 'Tempo demais juntos', texto: c => `Você e ${c.A} não se falam desde ontem. O motivo era um mapa.`, com: true, ops: c => [
    o('Pedir desculpas primeiro', 'O mapa estava de cabeça para baixo', 0, 1, -2, `${c.A} riu antes de você terminar a frase.`, undefined, { todos: 5 }), o('Passar uns dias em separado', 'Dois quartos, dois caminhos', 900, 0, -4, `Três dias depois, você e ${c.A} tinham assunto de novo.`, undefined, { todos: 2 }), o('Insistir que tinha razão', 'Você tinha', 0, -2, 5, 'Você tinha razão. Foram dois dias muito silenciosos.', undefined, { todos: -7 })] },
  { id: 'casamento', titulo: 'Um convite de desconhecidos', texto: c => `Uma família de ${c.lugar} casa a filha amanhã e não aceita que você jante fora.`, ops: () => [
    o('Ir ao casamento', 'Presente e roupa emprestada', 350, 6, -3, 'Você dançou com a avó da noiva. Na foto oficial, está na primeira fila.'), o('Agradecer e seguir', 'A estrada chama', 0, 0, 0, 'Do ônibus, você ainda ouviu a música por um bom tempo.', undefined, { estresse: -1 })] },
  { id: 'chuva', titulo: 'A estrada sumiu na chuva', texto: c => `Depois de ${c.lugar}, a água levou a ponte.`, ops: () => [
    o('Esperar numa pensão', 'Dez dias de baralho', 1100, 1, -2, 'Oito hóspedes, um baralho e nenhuma ponte. No fim, ninguém queria que consertassem.'), o('Dar a volta', 'Dois dias a mais', 1500, 0, 3, 'O desvio passava por um vale que não estava em mapa nenhum.'), o('Ajudar a consertar', 'Pá, barro e almoço', -500, 3, 2, 'A ponte nova tem uma tábua torta. Foi você.')] },
  { id: 'gato', titulo: 'Um gato subiu junto', texto: () => 'Ninguém viu quando. Ele está dormindo em cima da sua roupa.', ops: () => [
    o('Levar até achar quem queira', 'Ração e paciência', 200, 4, -2, 'Uma senhora da cidade seguinte abriu a porta e o gato entrou, como quem volta.'), o('Voltar e devolver', 'Um dia de estrada', 300, 2, 1, 'O dono nem tinha percebido. O gato, sim.')] },
  { id: 'golpe', titulo: 'O hotel não existe', texto: c => `Você pagou adiantado. No endereço, em ${c.lugar}, há uma borracharia.`, ops: () => [
    o('Pagar outro hotel', 'É tarde e chove', 1100, -1, 1, 'O segundo hotel existia. Isso, naquela noite, bastou.'), o('Pedir um canto na borracharia', 'Cheiro de pneu', 0, 2, 3, 'O borracheiro puxou um colchão e ligou o rádio. Foi melhor que muito hotel.')] },
  { id: 'festa', titulo: 'É dia de festa na cidade', texto: c => `Em ${c.lugar} fechou tudo. Só a praça está aberta, com música.`, ops: () => [
    o('Entrar na festa', 'Comida, bebida e pé doendo', 450, 6, -3, 'Você acordou com confete no sapato e três telefones anotados no braço.'), o('Vender bebida na praça', 'Uma noite de trabalho', -700, 2, 2, 'Você vendeu gelo a noite toda e ainda dançou no fim.')] },
  { id: 'foto', titulo: 'Compram uma foto sua', texto: c => `Uma revista pequena gostou das suas fotos de ${c.lugar}.`, ops: () => [
    o('Vender as fotos', 'Pagam na hora', -1500, 4, 0, 'A legenda saiu com o seu nome errado. Você guardou o recorte assim mesmo.'), o('Dar de presente a quem posou', 'Fica em boas mãos', 80, 5, -2, 'A foto foi para a parede da sala deles, do lado do santo.')] },
  { id: 'decisao', titulo: 'Um lado quer parar', texto: c => `${c.A} anda olhando passagem de volta. Fala nisso como quem não quer nada.`, com: true, ops: c => [
    o('Conversar a noite toda', 'Sem pressa', 60, 2, 1, `${c.A} chorou, riu e guardou a passagem. A viagem mudou de ritmo.`, undefined, { todos: 6 }), o('Diminuir o passo', 'Um lugar bom, por duas semanas', 1200, 2, -5, `Você e ${c.A} ficaram quinze dias sem fazer mala.`, undefined, { todos: 4 }), o('Mudar de assunto', 'Talvez passe', 0, -1, 4, `Passou. Mas ${c.A} parou de escolher o caminho.`, undefined, { todos: -5 })] },
  { id: 'documento', titulo: 'O carimbo errado', texto: () => 'Na fronteira, um guarda olha a data, olha você e chama outro guarda.', ops: () => [
    o('Pagar a multa', 'Tem recibo', 700, -1, 1, 'O recibo tinha três carimbos. Este, sim, com a data certa.'), o('Esperar o chefe chegar', 'Dois dias no banco da fronteira', 0, 0, 5, 'O chefe chegou, achou graça e liberou. Você já sabia o nome de todos os cachorros do posto.')] },
  { id: 'notas', titulo: 'Dinheiro num casaco velho', texto: () => 'Você comprou um casaco na feira. No bolso de dentro havia notas dobradas e um endereço.', ops: () => [
    o('Levar ao endereço', 'Fica do outro lado da cidade', 40, 6, -2, 'A viúva ficou com as notas e insistiu que o casaco fosse seu.'), o('Ficar com o dinheiro', 'Ninguém viu', -600, -2, 2, 'As notas pagaram uma semana de quarto. O endereço você não jogou fora.')] }
];
