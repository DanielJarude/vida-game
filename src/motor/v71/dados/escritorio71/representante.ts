/** VIDA 71 · a carteira do representante (o caixeiro-viajante de antes): a estrada, o mostruário, o freguês que atrasa, a fábrica que muda de ideia. */
import { A71 as A, P71 as P, tira71, type Pacote71 } from './tipos';

const ARCOS = [
  A('re_armazem', 'O armazém que só compra de um', 'o armazém fiel', '{a} compra do mesmo vendedor há vinte e dois anos. É o maior armazém da sua estrada e nunca olhou o seu mostruário.', [
    P('Do lado de fora do balcão', '{a} atende você em pé, com o lápis atrás da orelha e o pedido do outro já escrito.', [
      ['Voltar toda vez, sem vender nada', 1, 1, 'Na quinta visita, {a} puxou uma cadeira.', undefined, { e: 2 }, 'cadeira'],
      ['Deixar uma caixa em confiança, sem cobrar', 2, 0.65, 'A caixa acabou em nove dias. {a} contou os dias em voz alta.', 'A caixa ficou embaixo da escada, virou assento.', { p: -0.15 }],
      ['Perguntar o que falta na prateleira', 2, 0.7, 'Faltava uma coisa que o outro nunca trouxe: tamanho pequeno.', '{a} disse que não falta nada e voltou ao lápis.', undefined, 'pequeno']]),
    P('O outro vendedor adoeceu', '{b}, o vendedor de sempre, está de cama. {a} precisa da mercadoria até sexta e pergunta se você tem.', [
      ['Atender e levar o pedido de {b} junto', 2, 1, 'Você entregou os dois. {b} soube e mandou agradecer.', undefined, { e: 3 }, 'leal'],
      ['Atender com o melhor preço que tem', 2, 0.8, '{a} anotou o seu preço na parede, ao lado da porta.', 'A carga atrasou, justo naquela sexta.'],
      ['Fechar um contrato de um ano ali mesmo', 3, 0.4, '{a} assinou, olhando para a cadeira vazia de {b}.', '{a} guardou a caneta: "Não se faz isso com quem está de cama."']]),
    P('Duas cadeiras no balcão', '{b} voltou. {a} quer dividir as compras e pergunta como vocês três resolvem isso.', [
      ['Propor dividir por mercadoria', 2, 0.8, '{b} ficou com o pesado, você com o miúdo. Cabe tudo na mesma prateleira.', '{b} queria justamente o miúdo.'],
      ['Deixar {a} escolher a cada mês', 1, 1, 'Todo mês há uma pequena eleição, com café.'],
      ['Pedir a maior parte', 2, 0.45, '{a} fez a conta e concordou.', '{a} olhou para o lápis e não escreveu nada.']])
  ], [
    [5, 'O armazém compra de você todo mês. [leal?{b} passou a indicar o seu nome na estrada.|{a} pôs o seu retrato no calendário de dezembro.]', { p: 1.4, b: 7, f: 3 }],
    [3, 'Metade da prateleira é sua. A outra metade tem história.', { p: 0.9, b: 5 }],
    [0, '{a} continuou com o vendedor de sempre. A cadeira ficou para quem passa.', { b: 1 }]]),
  A('re_calote', 'A dívida de {a}', 'a dívida do mercadinho', '{a} deve três pedidos, atende sempre sorrindo e tem uma mercadoria sua na vitrine.', [
    P('O sorriso', '"Semana que vem", diz {a}, pela sexta semana. A fábrica descontou uma parte da sua comissão.', [
      ['Sentar e abrir o caderno junto', 2, 0.75, '{a} vende bem e cobra mal: metade da rua deve para o mercadinho.', '{a} disse que o caderno estava com a filha.', undefined, 'caderno'],
      ['Cobrar na frente dos fregueses', 1, 0.5, '{a} pagou um terço na hora, da cor de um tomate.', '{a} pagou uma parte e nunca mais ofereceu café.', { e: 3 }],
      ['Parar de entregar', 1, 1, 'A vitrine esvaziou devagar.']]),
    P('Um jeito de pagar', '{a} propõe pagar com mercadoria: sete queijos, duas bicicletas e uma sanfona.', [
      ['Aceitar e vender na estrada', 2, 0.6, 'Os queijos foram fáceis. A sanfona achou dono num casamento.', 'As bicicletas eram do mesmo pé.', { e: 2 }],
      ['Montar parcelas com data', 2, 0.7, '{a} pregou as datas na parede e riscou uma por uma.', '{a} riscou as duas primeiras e perdeu a parede de vista.'],
      ['[caderno?Ajudar {a} a cobrar a rua|Pedir que a família de {a} ajude]', 3, 0.55, 'Em dois sábados, o caderno ficou quase em branco.', 'Descobriram que o maior devedor era o cunhado.', { e: 2 }]])
  ], [
    [4, 'Dívida paga até a última moeda. {a} virou o melhor freguês da estrada, com caderno novo.', { p: 1.2, b: 6, f: 3 }],
    [2, 'A dívida fechou com desconto e uma sanfona no meio.', { p: 0.6, b: 4 }],
    [0, 'O mercadinho mudou de dono. A dívida, não.', { p: -0.4, b: 0 }]]),
  A('re_volta', '{a} abriu outra loja', 'a loja nova', '{a} lembra de você: {antes}. Agora tem uma loja maior, em outra cidade, e nenhuma prateleira cheia.', [
    P('Prateleiras vazias', '{a} quer tudo de uma vez e a prazo. A inauguração é em três semanas.', [
      ['Montar um pedido pequeno, do que gira', 2, 1, '{a} achou pouco. Em dez dias, pediu de novo.'],
      ['Mandar tudo o que {a} pediu', 3, 0.5, 'A loja abriu cheia e fechou o mês vazia.', 'Metade ficou no depósito, com o seu nome nas caixas.', undefined, 'tudo'],
      ['Ir ajudar a arrumar antes da festa', 2, 1, 'Você pôs o que vende na altura dos olhos e o resto embaixo.', undefined, { e: 3 }, 'arrumou']]),
    P('A concorrência da frente', 'Abriu uma loja igual do outro lado da rua. {a} quer baixar todos os preços.', [
      ['Sugerir baixar só três coisas', 2, 0.7, 'Entravam pelas três e saíam com sete.', 'A loja da frente baixou quatro.'],
      ['Conseguir uma mercadoria que a outra não tem', 3, 0.55, 'A fábrica deixou {a} vender sozinh{a:o|a} na cidade por um ano.', 'A fábrica prometeu a mesma coisa à loja da frente.'],
      ['Atravessar a rua e vender para as duas', 1, 1, 'Boa comissão, conversa torta.', undefined, { p: 0.6 }, 'duas']])
  ], [
    ['duas', 'As duas lojas vendem o mesmo que você trouxe. {a} cumprimenta com a cabeça.', { p: 0.8, b: 1 }],
    [4, 'A loja de {a} virou ponto de encontro. O seu pedido é o primeiro do mês.', { p: 1.4, b: 7 }],
    [2, 'A loja ficou de pé, e a sua mercadoria também.', { p: 0.9, b: 4 }],
    [0, '{a} fechou a loja no segundo inverno.', { b: -1 }]], { volta: 'bem' }),
  A('re_regiao', 'Meia estrada a menos', 'a divisão da estrada', 'A fábrica quer dividir a sua região com {b}, que é parente de alguém e nunca pegou estrada de terra.', [
    P('O mapa cortado', '{a}, da fábrica, risca o mapa com régua. A régua passa no meio dos seus melhores fregueses.', [
      ['Levar os pedidos de cinco anos e mostrar', 2, 0.65, '{a} seguiu com o dedo os nomes e largou a régua.', '{a} achou lindo e manteve o risco.', undefined, 'provas'],
      ['Aceitar e escolher a metade', 1, 1, 'Você ficou com a estrada ruim e os fregueses bons.', undefined, undefined, 'metade'],
      ['Avisar que procura outra fábrica', 2, 0.4, 'O risco subiu dois dedos no mapa.', '{a} desejou boa sorte e ofereceu um café.', { e: 3 }]]),
    P('{b} na primeira semana', '{b} telefona de um posto, com o carro no barro, e pergunta como se chega à cidade seguinte.', [
      ['Ir buscar', 2, 1, 'Vocês empurraram o carro juntos. {b} vende mal e canta muito bem.', undefined, { e: 2 }, 'amigo'],
      ['Explicar o caminho por telefone', 1, 1, '{b} chegou no dia seguinte, à cidade errada.'],
      ['Mandar pela estrada velha', 1, 0.5, '{b} pediu para trocar de região.', 'Contaram na fábrica de quem foi a dica.', undefined, 'maldade']])
  ], [
    ['maldade', '{b} saiu, e a história da estrada velha ficou. {a} conta para cada vendedor novo.', { p: 0.5, b: -4 }],
    [4, '[amigo?{b} ficou com as cidades onde cantar ajuda, e você com o resto.|A região voltou a ser uma só, e sua.] {a} aposentou a régua.', { p: 1.4, b: 6 }],
    [2, 'Meia estrada, com quase todos os fregueses.', { p: 0.6, b: 3 }],
    [0, 'Meia estrada, meio salário por uns meses.', { p: -0.6, b: -2 }]], { quando: q => q.ano >= 1935 }),
  A('re_mala', 'O mostruário perdido', 'a mala perdida', 'A sua mala de amostras ficou numa pensão a duzentos quilômetros. A maior feira do ano é na quinta.', [
    P('Sem mala', '{a}, que cuida da pensão, diz que guardou a mala. E que o filho abriu, só para olhar.', [
      ['Voltar para buscar', 2, 1, 'A mala estava lá, mais arrumada do que você deixou.', undefined, { e: 4 }, 'mala'],
      ['Ir à feira sem nada e contar a história', 3, 0.5, 'A história atraiu mais gente que as amostras. Dezoito pessoas perguntaram o fim.', 'Ouviram a história e compraram de quem tinha amostra.', { e: 2 }],
      ['Pedir amostras emprestadas a {b}, da concorrência', 2, 0.6, '{b} emprestou metade, com uma etiqueta enorme do próprio nome.', '{b} riu e ofereceu um lenço.', undefined, 'emprestou']]),
    P('O filho de {a}', 'O menino trocou as amostras de lugar. Do jeito dele, cada peça fica ao lado da que combina. Quando você montou a mesa assim, um comprador grande parou para olhar.', [
      ['Vender os pares do menino', 3, 0.75, 'Ninguém levou uma peça só. O pedido saiu em pares.', 'O comprador quis só a mala.'],
      ['Voltar à ordem do catálogo', 1, 1, 'Vendeu o de sempre, na ordem de sempre.'],
      ['Contar de quem é a ideia', 2, 1, 'O comprador mandou um pedido e uma caixa de lápis para o menino.', undefined, { f: 2 }]])
  ], [
    [4, 'Foi a melhor feira em anos. [emprestou?{b} pediu a mala emprestada para a próxima.|A mala ganhou uma etiqueta com endereço e um agradecimento.]', { p: 1.4, b: 7, f: 3 }],
    [2, 'Vendeu o bastante para pagar a pensão, a mala e a viagem.', { p: 0.8, b: 4 }],
    [0, 'A feira acabou. A mala viaja agora amarrada em você.', { b: 1 }]], { quando: q => q.ano >= 1920 }),
  A('re_encalhe', 'Duas mil peças verdes', 'as peças verdes', 'A fábrica errou a cor e tem duas mil peças verdes. Quem vender o lote leva comissão dobrada.', [
    P('Verde quanto', 'É um verde que ninguém escolheria. {a}, da fábrica, jura que na foto parece azul.', [
      ['Levar uma peça de verdade no mostruário', 1, 1, 'Riram em cinco cidades. Na sexta, alguém pediu para ver de perto.', undefined, undefined, 'honesto'],
      ['Procurar quem precise justamente de verde', 3, 0.6, 'Uma banda de colégio, um time de várzea e uma fábrica de pepino em conserva.', 'O time de várzea acabara de virar amarelo.'],
      ['Mostrar só a foto', 2, 1, 'Pedidos rápidos. Azuis, segundo os fregueses.', undefined, undefined, 'foto']]),
    P('Sobraram seiscentas', '{b}, de uma loja grande, compra o resto se o preço cair pela metade.', [
      ['Aceitar e acabar com isso', 1, 1, 'As últimas saíram num caminhão, brilhando.'],
      ['Pedir três quartos', 2, 0.55, '{b} coçou a cabeça e pagou.', '{b} coçou a cabeça e foi embora.'],
      ['Dividir o lote em kits com outra coisa', 2, 0.7, 'Verde com branco vira outra história. Acabou em dois meses.', 'O kit custava mais para montar do que valia.', { e: 2 }]])
  ], [
    ['foto', 'O lote acabou, e metade voltou pelo correio com bilhetes sobre a cor.', { p: 0.8, b: -5 }],
    [4, 'Acabou o verde. {a} pendurou a última peça na parede da fábrica, com o seu nome.', { p: 1.8, b: 6, f: 4 }],
    [2, 'Lote vendido, com pouca sobra de comissão e nenhuma de peça.', { p: 1, b: 3 }],
    [0, 'Seiscentas peças verdes esperam o verde voltar à moda.', { b: 0 }]]),
  A('re_trem', 'A última linha para o interior', 'a linha que ia acabar', 'O transporte que leva a sua mercadoria até as cidades pequenas vai parar no fim do ano.', [
    P('Sete cidades sem entrega', 'São sete cidades, vinte e três fregueses e uma estrada que alaga em março.', [
      ['Juntar os fregueses para pagar um caminhão', 3, 0.6, 'Vinte e três assinaturas e uma discussão sobre quem recebe primeiro.', 'Vieram nove. Cada um queria o caminhão na própria porta.', undefined, 'juntos'],
      ['Entregar com o próprio carro', 2, 1, 'O carro aprendeu a andar baixo.', undefined, { p: -0.3, e: 4 }],
      ['Avisar que não haverá mais entrega', 0, 1, '{a}, da cidade mais longe, serviu café e não disse nada.', undefined, { f: -2 }]]),
    P('{a} tem um caminhão', '{a} comprou um caminhão velho e quer fazer a linha, se você garantir carga por um ano.', [
      ['Garantir', 3, 0.7, 'O caminhão faz um barulho de festa quando chega.', 'Em março, a estrada alagou com o caminhão no meio.', undefined, 'carga'],
      ['Garantir seis meses', 2, 1, '{a} pintou "seis meses" no para-choque, de brincadeira.'],
      ['Procurar uma transportadora grande', 1, 0.5, 'Aceitaram, com entrega às quintas.', 'Acharam a estrada bonita e longe.']])
  ], [
    [5, 'As sete cidades continuam no mapa. [carga?O caminhão de {a} leva a sua carga e traz a dos outros.|A carga chega toda quinta.]', { p: 1.4, b: 7, f: 4 }],
    [3, 'Cinco cidades continuam. As outras duas escrevem.', { p: 0.8, b: 4 }],
    [0, 'A linha acabou, e com ela vinte e três cafés.', { b: -4 }]], { quando: q => q.ano >= 1925 }),
  A('re_casa', 'Em casa, a mala', 'as segundas-feiras', '{x} pôs um calendário na geladeira e marcou os dias em que você dormiu fora.', [
    P('O calendário', 'Há mais dias marcados que vazios. {x} não reclama. Só marca.', [
      ['Refazer a rota para voltar às quintas', 2, 0.7, 'Deu certo com um desvio de quarenta quilômetros. {x} parou de marcar as quintas.', 'Duas cidades não abriram mão da quinta.', { x: 6 }],
      ['Levar {x} numa viagem', 2, 1, '{x} conheceu os fregueses pelo apelido e descobriu por que você demora.', undefined, { x: 8, e: 1 }, 'viajou'],
      ['Explicar que é a época boa', 0, 1, '{x} marcou mais um dia.', undefined, { x: -5, p: 0.4 }]]),
    P('Uma vaga sem estrada', 'A fábrica oferece um lugar interno: metade da comissão, nenhuma viagem.', [
      ['Passar três cidades para outra pessoa', 2, 1, 'Escolheu as três sem banho quente.', undefined, { x: 5, p: -0.3 }, 'menos'],
      ['Recusar e contar em casa', 1, 1, '[viajou?{x} disse que já imaginava, e que a estrada combina com você.|{x} agradeceu por saber por você.]', undefined, { x: 2 }],
      ['Recusar e não contar', 1, 1, '{x} soube pela fábrica, no Natal.', undefined, { x: -10 }]])
  ], [
    [4, 'O calendário da geladeira agora tem só aniversários. {x} marcou o seu de vermelho.', { b: 3, f: 6, x: 6 }],
    [2, 'Você viaja menos em março e em julho. {x} notou.', { b: 2, x: 3 }],
    [0, 'O calendário acabou, e {x} não comprou outro.', { b: 3, f: -3 }]], { vida: 'casa', quando: q => q.ano >= 1930 }),
  A('re_comida', 'O doce que não viajava', 'o doce que derretia', '{a} faz um doce que some das festas da cidade. Quer vender longe, e o doce derrete perto.', [
    P('Quarenta quilômetros', 'Na primeira viagem, o doce chegou sopa. {a} recebeu a notícia sentad{a:o|a}.', [
      ['Viajar de madrugada', 1, 1, 'O doce chegou inteiro, e você, dormindo em pé.', undefined, { e: 3 }],
      ['Pedir a {a} uma receita mais firme', 2, 0.6, 'Depois de onze tentativas, veio um doce que aguenta um tapa.', 'Aguentava um tapa e tinha gosto de um.'],
      ['Vender como calda', 3, 0.5, 'Chamaram de cobertura. Pediram o dobro.', 'Ninguém entendeu para que servia.', undefined, 'calda']]),
    P('Um pedido de duas mil caixas', 'Uma rede de lojas quer duas mil caixas por mês. {a} faz trezentas, com duas primas.', [
      ['Aceitar trezentas e contar por quê', 2, 0.75, 'A rede gostou da história das primas e pôs na embalagem.', 'A rede queria duas mil ou nada.'],
      ['Ajudar {a} a arranjar uma cozinha maior', 3, 0.55, 'Hoje são onze primas, sete delas de mentira.', 'A cozinha maior tinha um forno que só queimava.', { e: 3, p: -0.2 }],
      ['Aceitar as duas mil', 1, 0.3, 'Ninguém sabe como, mas saíram.', 'Entregaram novecentas, com desculpas.', { e: 4 }]])
  ], [
    [5, '[calda?A calda de {a} está em catorze cidades, em cima de tudo.|O doce de {a} está em catorze cidades, e inteiro.]', { p: 1.6, b: 6, f: 4 }],
    [3, 'Vende bem, em cinco cidades frias.', { p: 0.9, b: 4 }],
    [0, '{a} voltou às festas. Quem quiser, que vá.', { b: 0, f: 1 }]], { rumo: 'comida', quando: q => q.ano >= 1950 }),
  A('re_ferragem', 'A loja de ferragens de três gerações', 'a loja de ferragens', '{a}, de 74 anos, sabe de cor onde está cada parafuso. {b}, que vai herdar, quer jogar metade fora.', [
    P('Onze mil gavetas', '{b} pede que você compre de volta o que não gira. {a} esconde gavetas.', [
      ['Contar o estoque com {a}', 2, 1, 'Levou quatro dias. {a} tem uma peça que nenhuma fábrica faz mais.', undefined, { e: 3 }, 'peca'],
      ['Aceitar a devolução que {b} pede', 1, 1, 'O carro voltou arrastando no chão.', undefined, { p: -0.3 }],
      ['Propor trocar as gavetas paradas por novidade', 2, 0.65, 'Saíram dobradiças de 40 anos, entraram furadeiras.', '{a} trocou as etiquetas das gavetas durante a noite.']]),
    P('Os fregueses de sempre', 'Os velhos querem {a} no balcão. Os novos querem achar sozinhos e pagar rápido.', [
      ['Sugerir dois balcões', 3, 0.7, 'De um lado se conversa, do outro se compra. Os dois vivem cheios.', 'Ficaram os dois no balcão da conversa.'],
      ['Ficar do lado de {b}', 1, 1, 'Ficou bonito. Perguntam por {a} todo dia.'],
      ['Ficar do lado de {a}', 1, 1, 'Nada mudou, nem o calendário de 1987.']])
  ], [
    [5, 'A loja vende o dobro. [peca?A peça que ninguém faz mais ficou numa vitrine, com preço de joia.|{a} e {b} discutem só aos sábados.]', { p: 1.5, b: 6 }],
    [3, 'A loja segue aberta, com metade das gavetas e um pedido por mês.', { p: 0.9, b: 4 }],
    [0, 'A loja fechou, e {a} levou as chaves de todas as gavetas.', { b: -1, f: -2 }]], { rumo: 'ferragem', idades: [74, 36], quando: q => q.ano >= 1990 }),
  A('re_tecido', 'A costureira e a coleção', 'a coleção da costureira', '{a} costura vestidos que param a rua. Precisa de um tecido que a sua fábrica só vende em peça inteira.', [
    P('Uma peça inteira', 'São cinquenta metros. {a} precisa de oito.', [
      ['Achar mais cinco costureiras', 3, 0.65, 'Seis mulheres, seis tesouras e uma sala cheia de moldes. A peça acabou em uma tarde.', 'Vieram três, e todas queriam a ponta boa.', { e: 2 }, 'seis'],
      ['Conseguir retalho na fábrica', 2, 0.6, 'Retalhos de quatro cores. {a} fez deles o vestido mais bonito.', 'Retalho, na fábrica, vira estopa.'],
      ['Adiantar a peça e receber depois', 2, 1, '{a} anotou a dívida num pedaço do próprio tecido.', undefined, { p: -0.2 }]]),
    P('A vitrine da capital', '{b} viu um vestido e quer quarenta iguais. {a} nunca fez dois iguais.', [
      ['Propor quarenta diferentes', 3, 0.55, '{b} pôs uma placa: "Não há dois". Venderam em um mês.', '{b} disse "iguais" mais devagar.'],
      ['Dividir o trabalho [seis?entre as seis|com outras costureiras]', 2, 0.8, 'Quarenta vestidos, e em cada bainha um jeito diferente.', 'Dez vieram com as mangas trocadas.'],
      ['Recusar, para {a} seguir com a rua', 1, 1, 'A rua continua parando.']])
  ], [
    [5, 'A capital pede, {a} costura, você leva. O tecido agora vem com o nome da rua na etiqueta.', { p: 1.6, b: 6, f: 3 }],
    [3, 'Vinte vestidos por estação, sem pressa.', { p: 1, b: 4 }],
    [0, '{a} voltou à freguesia da rua e pagou a dívida em bainhas.', { b: 1 }]], { rumo: 'tecido' })
];

type C = [t: string, x: string, ir: [number, string], falar: [number, string], deixar: [number, string]];
const CARTAS: C[] = [
  ['{h}, na serra', 'As prateleiras estavam vazias quando você passou de longe. {h} não gosta de telefone e paga em dia.', [1, 'comprou para o ano inteiro.'], [0.2, 'deixou tocar.'], [0, 'comprou de quem apareceu primeiro.']],
  ['{i}, no litoral', 'Fez um pedido grande há três semanas. Ainda tem caixas fechadas.', [0.3, 'mostrou as caixas fechadas e um peixe.'], [1, 'riu e disse que em abril chama você.'], [0.5, 'nem notou.']],
  ['{j}, na cidade alta', 'Deve um pedido e mandou dizer que "está viajando". O carro está na garagem.', [1, 'foi achado regando a horta, e pagou.'], [0.1, 'continua viajando, segundo a sogra.'], [0, 'comprou de outro com o seu dinheiro.']],
  ['{k}, perto da estação', 'Quer só saber se o preço do mês passado ainda vale.', [0.3, 'ouviu o preço e agradeceu a viagem.'], [1, 'fechou em dois minutos.'], [0, 'soube o preço por outro vendedor.']],
  ['{l}, no fim da linha', 'Abriu a loja ontem e ainda não conhece ninguém.', [1, 'assinou o primeiro pedido da vida com você.'], [0.4, 'pediu para ver o mostruário.'], [0, 'conheceu outro vendedor na terça.']],
  ['{m}, do hotel velho', 'Compra pouco. Conversa muito. Conhece todos os comerciantes da região.', [0.8, 'comprou pouco e indicou dois.'], [0.5, 'contou uma história comprida pela metade.'], [0.2, 'perguntou por você a outro vendedor.']],
  ['{h}, na cooperativa', 'Vai decidir em reunião, na quinta, com trinta pessoas na sala.', [1, 'pôs você para falar entre a ata e o bolo.'], [0.3, 'leu o seu recado para trinta pessoas, sem vontade.'], [0, 'votou no concorrente.']],
  ['{i}, no mercado municipal', 'Reclamou de uma caixa que chegou quebrada.', [0.8, 'viu você trocar a caixa na hora e pediu mais duas.'], [0.7, 'aceitou a troca pelo correio.'], [0, 'contou da caixa ao mercado inteiro.']],
  ['{j}, na fazenda', 'A estrada está cortada pela chuva até o fim do mês.', [0, 'viu você chegar a pé, com barro no joelho, e sem mercadoria.'], [1, 'guardou o pedido para quando a ponte voltar.'], [0.4, 'esperou a ponte.']],
  ['{k}, na vila dos teares', 'Quer devolver metade do último pedido, sem dizer o motivo.', [1, 'explicou: o tamanho veio errado. Trocaram ali.'], [0.4, 'aceitou ficar com a metade da metade.'], [0, 'devolveu tudo.']],
  ['{l}, no centro', 'Compra de quem liga no dia primeiro. Hoje é dia primeiro.', [0.4, 'já tinha comprado quando você chegou.'], [1, 'atendeu no segundo toque, com a lista pronta.'], [0, 'recebeu outra ligação.']],
  ['{m}, atrás da matriz', 'Vai casar a filha no sábado e convidou você.', [1, 'apresentou você a três cunhados comerciantes.'], [0.4, 'agradeceu o recado e guardou um pedaço de bolo.'], [0.1, 'notou a cadeira vazia.']]
];
export const REPRESENTANTE71: Pacote71 = {
  id: 'representante', ocupacoes: ['representante'], rotulo: 'A estrada', titulo: 'A sua estrada', oque: 'Os fregueses, o mostruário e os pedidos grandes',
  anda: { nome: 'O pedido', mais: 'o pedido cresce', muito: 'o pedido cresce muito', menos: 'o pedido encolhe', igual: 'o pedido fica como está', niveis: ['no ar', 'conversado', 'encaminhado', 'quase assinado'] },
  nome: ['a sua freguesia cresce', 'a sua freguesia encolhe'],
  pega: 'Cuidar disto',
  rumos: [
    { id: 'comida', nome: 'Levar comida', sobre: 'Doce que derrete, queijo que cheira, validade curta e pedido toda semana.' },
    { id: 'ferragem', nome: 'Levar ferragem e ferramenta', sobre: 'Lojas antigas, gavetas infinitas e fregueses que sabem o que querem.' },
    { id: 'tecido', nome: 'Levar tecido e roupa', sobre: 'Costureiras, vitrines e a moda, que muda antes de a caixa chegar.' }],
  arcos: ARCOS,
  ronda: (_r, g, _q, n, fixo) => {
    const l = tira71(fixo, CARTAS, n, 4),  usadas = new Set<string>(), ks = ['h', 'i', 'j', 'k', 'l', 'm'];
    const troca = (x: string, k: string) => x.replace(/\{[h-m]\}/g, `{${k}}`);
    return { t: 'Um mês de estrada', x: 'Quatro fregueses, dois dias de viagem cada um. Dá para ir a dois. Aos outros se telefona ou se escreve.', lim: 2, un: ['viagem', 'viagens'], botao: 'Pegar a estrada',
      cartas: l.map(c => { const k = ks.find(y => !usadas.has(y))!; usadas.add(k); g(k); return { t: troca(c[0], k), x: troca(c[1], k), ops: ([['Ir até lá', 1, c[2]], ['Mandar recado', 0, c[3]], ['Deixar para depois', 0, c[4]]] as const).map(([rr, custo, [vale, deu]]) => ({ r: rr, custo, vale, deu: troca(deu, k) })) }; }) };
  }
};
