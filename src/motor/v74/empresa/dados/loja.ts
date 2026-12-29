/** VIDA 74 · Loja: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('loja', {
lugares: `
vitrine|A vitrine|vitrine manequim luz +manequim +vaso +cartaz +pinheiro
salao|O salão|estante arara espelho +estante +poltrona +luz +carrinho
balcao|O balcão|balcao caixa relogio +computador +prateleirinha +radio +vaso
estoque|O estoque|caixas caixas ferramentas +estante +carrob +sacos +balanca
calcada|A calçada e a cidade|fachada banco poste +barraca +arvore +moto +bicicleta
`,
papeis: ["vendas", "vitrine", "estoque"],
treino: "Vender sem empurrar|Vitrine|Estoque|Embrulho|Troca de mercadoria|Cobrança|Negociar compras|Memória para rostos|Caixa|Costura rápida|Entrega|Ouvir",
obras: `
vitrine|A vitrine|vidro||Trocar o vidro riscado|5|O antigo tinha a marca de um nariz à altura de um metro e dez. Guardaram o caco.|mov3 fama2
vitrine|A vitrine|tema|vidro|Mudar a vitrine toda semana|2|Um senhor muda de calçada só para conferir.|mov5
vitrine|A vitrine|noite|tema|Deixar a luz acesa a noite inteira|2|Os namorados da praça agradecem ou reclamam, conforme.|mov3 fama3
vitrine|Os manequins|cara||Dar nome e história aos manequins|1|O Osvaldo está de férias em roupa de banho. É julho.|fama5 mov2
vitrine|Os manequins|corpos|cara|Usar manequins de vários corpos|6|Uma cliente parou: "essa sou eu". Entrou.|fama7 mov4
salao|O salão|largo||Abrir espaço entre as prateleiras|1|Descobriram uma cliente antiga entre duas estantes. Brincadeira. Era o Osvaldo.|mov4 qual2
salao|O salão|cadeira|largo|Pôr poltronas para quem espera|4|Os maridos têm agora um clube, com ata.|fama4 mov3
salao|O salão|preco|largo|Pôr preço em tudo|0|Ninguém mais precisa fingir que atendeu o telefone.|fama5 mov3
salao|A mercadoria|local||Vender o que se faz na cidade|3|A colcha da Dona Rute saiu antes da etiqueta.|renda6 fama5
salao|A mercadoria|marca|local|Criar uma marca da casa|10|A primeira peça foi um avental. A segunda, por exigência do bairro, também.|renda9 qual3
salao|A mercadoria|conserto|local|Consertar o que vende|4|"Vai durar dez anos." "E depois?" "Traz aqui."|fama7 renda4
balcao|O balcão|embrulho||Caprichar no embrulho|2|Há quem compre um botão pelo laço.|mov3 fama4
balcao|O balcão|troca|embrulho|Trocar sem perguntar|1|Um devolveu um rádio "que só tocava música triste". Trocaram.|fama8 mov2
balcao|O balcão|fiado|troca|Fazer um crediário honesto|3|O livro tem trezentos nomes e quatro vergonhas.|renda7 mov4
balcao|O caixa|dois||Abrir um segundo caixa em dezembro|4|A fila de dezembro perdeu dois namoros e ganhou sossego.|mov4 qual2
estoque|O estoque|conta||Contar tudo|0|Há onze guarda-chuvas a mais e uma escada que não é daqui.|perda-4
estoque|O estoque|estante|conta|Pôr estantes até o teto|7|O sapato quarenta e quatro mora perto das nuvens.|perda-3 qual2
estoque|O estoque|ordem|conta|Comprar só o que sai|0|Despediram-se de noventa gravatas de peixe.|perda-5
estoque|As compras|direto||Comprar direto das fábricas|6|O intermediário mandou um cartão de Natal muito seco.|perda-4 renda4
estoque|As compras|juntos|direto|Comprar junto com outras lojas|2|Seis lojas, um caminhão e uma discussão sobre abajures.|perda-3 fama2
calcada|A entrega|leva||Entregar em casa|5|O cachorro da rua sete já assina o recibo.|renda6 mov3
calcada|A entrega|online|leva|Vender também pela internet|8|O primeiro pedido veio da casa em frente. Atravessaram a rua.|renda9 mov4
calcada|A rua|toldo||Pôr um toldo|3|Quando chove, a calçada vira salão, e o salão, caixa.|mov4
calcada|A rua|lojas|toldo|Unir as lojas da rua|3|Uma noite por mês, a rua inteira abre até tarde.|mov6 fama4
calcada|A rua|filial|lojas|Abrir um quiosque na rodoviária|11|Vende guarda-chuvas para quem chega e lenços para quem fica.|renda9 mov3
`,
ano: {
vitrine: ["Na vitrine", `
Montar a vitrine com um só objeto|Uma chaleira vermelha. Venderam quarenta e duas.|mov5 qual2
Fazer uma vitrine sem nada à venda|Uma mesa posta e uma carta. Parou a rua.|fama8
Deixar as crianças montarem|O Osvaldo tem três chapéus e um dinossauro.|fama6 mov2
Pôr uma pessoa viva entre os manequins|{c} piscou às onze e dez. Houve um grito e uma venda.|fama5 t4
Contar uma história em sete vitrines|A cidade veio todos os dias. No sétimo, o casal se encontrou.|fama8 mov4
Homenagear um ofício por semana|O sapateiro passou, viu, voltou com a mulher.|fama7
Fazer uma vitrine só para cachorros, à altura deles|Seis pararam. Um compareceu diariamente.|fama6 mov2
Deixar um poema no vidro|Alguém corrigiu a crase, com batom.|fama5 t2
Mostrar a loja de cinquenta anos atrás|Uma senhora procurou o preço antigo. Fizeram o preço antigo.|fama8 cx-1
Montar o Natal em segredo|Tiraram o pano às seis. Uma menina disse um palavrão de alegria.|mov6 fama4
Pôr um espelho no lugar da mercadoria|Pararam todos, claro.|mov4 t2
Vestir o Osvaldo de prefeito|O prefeito veio reclamar e pediu o paletó.|fama6 cx3
Fazer uma vitrine de coisas perdidas na loja|Nove luvas solteiras. Duas se reencontraram.|fama6
Iluminar com velas numa noite sem luz|Foi a única loja aberta da rua. Venderam as velas.|cx6 fama3
Convidar uma pintora para o vidro|Pintou a própria rua vista de dentro.|fama6 qual2
Trocar a vitrine com a da loja vizinha|Levaram três dias para notar. Três dias ótimos para os dois.|fama4 t4
`],
salao: ["No salão", `
Ajudar alguém a comprar o primeiro terno|Saiu andando diferente. O terno também.|fama7
Dizer que não ficou bom|A cliente respirou aliviada e trouxe três amigas.|fama8 qual2
Fazer uma tarde sem vender, só mostrar|Venderam mais, por algum motivo.|mov4 fama2
Mudar tudo de lugar|Uma freguesa pediu informação e uma bússola.|mov3 t2
Ensinar a fazer durar o que se compra|"Menos sabão." Metade da cidade suspirou.|fama7 qual2
Vestir uma noiva com pouco dinheiro|A bainha saiu na hora, o véu veio emprestado, a tia chorou pontualmente.|fama8
Achar um presente para quem tem tudo|Um pião. Ele não tinha um pião.|fama6 cx3
Abrir uma hora só para quem não gosta de barulho|Sem música, sem pressa. Um rapaz comprou sozinho pela primeira vez.|fama10
Encontrar a dona de um casaco esquecido|No bolso, uma lista: "ser mais gentil". Ela riu muito.|fama6
Fazer um desfile com clientes|A dentista desfilou como quem opera. O carteiro, como quem entrega.|fama7 mov4
Provar tudo o que se vende, por um dia|{b} usou uma capa, um regador e um patinete. Vendeu os três.|t6 cx3
Liquidar o que está parado há anos|As gravatas de peixe foram compradas por um só homem. Ninguém perguntou.|perda-4 cx3
Atender um menino com moedas contadas|Faltavam trinta centavos. Estavam no chão, por coincidência.|fama8
Receber um ônibus de turistas|Compraram quarenta ímãs e a cadeira do {a}.|cx7 t2
Deixar um violinista tocar no canto|As pessoas passaram a andar mais devagar. O caixa, não.|mov4 fama3
Pedir a opinião da cliente mais exigente|Trouxe uma lista de cinco páginas. A quarta era sobre o tapete.|qual5
`],
balcao: ["No balcão", `
Embrulhar cem presentes numa hora|Um deles era o grampeador.|cx5 t2
Perdoar uma dívida antiga|Era de uma viúva: um par de botinhas. O menino das botinhas hoje é médico.|fama9 cx-1
Aprender a dar um laço novo|{a} desatou a rua inteira com esse laço.|qual3 fama2
Receber uma reclamação de pé e em silêncio|No fim, ela disse: "é que hoje foi um dia ruim". Levou um chá.|fama8
Escrever bilhetes dentro das sacolas|"Combina com você. A gente viu."|fama7 mov2
Atender por gestos quem não ouve|{c} aprendeu quarenta sinais. O primeiro foi "bonito".|fama9
Fechar o caixa sem um centavo de erro por um mês|Bateram palmas para um papelzinho.|qual4
Descobrir uma nota falsa|Era tão bem-feita que pensaram em emoldurar. Emolduraram.|qual4 t3
Trocar um presente sem contar a quem deu|O segredo do abajur morrerá com {b}.|fama6
Guardar as compras de quem esconde do marido|Ele também esconde as dele. Na prateleira ao lado.|fama5 cx3
Dar troco com uma gentileza|"Falta dez e sobra um bom-dia."|fama5
Negociar com quem pechincha por esporte|Foram quarenta minutos. Os dois saíram suados e felizes.|cx4 fama3
Fazer um livro de encomendas impossíveis|"Um chapéu que faça ele voltar." Venderam um guarda-chuva.|fama6 mov2
Atender o telefone como antigamente|"Loja, bom dia, com quem tenho o prazer?" Ligaram de novo só para ouvir.|fama5 t2
Oferecer água nos dias quentes|Uma jarra por hora. Meia cidade tem sede e gosto.|fama5 mov2
Contar as histórias dos fregueses antigos|Seu Abel comprou aqui o anel, o berço e a bengala.|fama8 t2
`],
estoque: ["No estoque", `
Fazer um inventário com lanterna|Acharam um presépio, um gato e a escada de alguém.|perda-3 t3
Vender o que veio errado como se fosse raro|Botas com dois pés esquerdos. Um dançarino levou.|cx4 fama3
Doar os casacos que sobraram|Fez três graus naquela noite.|fama9 perda-1
Montar kits com sobras|"Kit domingo": uma rede, um copo e um livro sem capa.|cx5 mov2
Brigar com um fornecedor por causa da costura|Mandou tudo de novo e um pedido de desculpas costurado torto.|qual5
Visitar a fábrica de onde vem a mercadoria|Trabalhava gente demais em luz de menos. Mudaram de fábrica.|fama8 qual2 cx-1
Usar as caixas para construir um castelo|Durou até o caminhão das três.|t6
Achar a peça que o cliente procura há um ano|Estava atrás do presépio.|fama7
Comprar um lote às cegas num leilão|Oitenta sinos. Agora a porta tem oitenta sinos.|cx3 fama3 t2
Combater traças com lavanda|O estoque cheira a avó. Venderam a lavanda.|perda-3 cx2
Etiquetar tudo por cor|O daltônico da equipe foi muito compreensivo.|qual2 perda-1
Testar cem lâmpadas|Acendeu a última e a rua achou que era Natal.|qual4
Receber o caminhão debaixo de chuva|Fizeram corrente. Só molhou o que era guarda-chuva.|perda-2 t4
Descobrir quem leva mercadoria para casa|Era o gato. Tinha um enxoval atrás da caldeira.|perda-3 t4
Prever o inverno pelo joelho do {b}|Encomendaram mantas. Nevou nos catálogos e aqui.|mov5 cx3
Fechar um acordo de devolução do que encalhar|O fornecedor levou de volta o abajur em forma de ganso, saudoso.|perda-4
`],
calcada: ["Na calçada e na cidade", `
Pôr a loja inteira na calçada por um domingo|Ventou. Encontraram um chapéu na outra margem.|mov5 fama3
Levar mercadoria a quem não pode sair|Dona Edite escolheu um vestido da cama e o usou na janela.|fama10
Organizar um leilão para o hospital|O Osvaldo foi arrematado e devolvido, com beijo.|fama9
Varrer a calçada até a esquina|As outras lojas fizeram o mesmo. A rua encontrou a própria cor.|fama6
Vestir o time da várzea|Perderam de sete, muito elegantes.|fama6 mov2
Vender numa festa de outra cidade|Esqueceram a placa. Venderam como "os da barraca bonita".|cx6 mov2
Fazer uma troca de roupas usadas|A saia de uma foi parar no casamento da outra.|fama7
Pôr um banco com encosto na porta|Tem dono das nove às onze e das quatro às seis. São irmãos.|fama6 mov2
Receber os músicos de rua no toldo|Chovia. Tocaram até a chuva ir embora por educação.|fama5 t4
Dar emprego de fim de ano a quem nunca teve um|Um deles embrulhou o próprio primeiro salário para a mãe.|fama8 cx-1
Fazer uma caça ao tesouro pelas lojas|O tesouro era um vale. Ninguém quis gastar; está emoldurado.|mov5 fama4
Entregar na véspera do Natal, até meia-noite|Na última casa, abriram de pijama e com rabanada.|fama7 t2
Defender uma vendedora ambulante do fiscal|Ela vende meias. Vocês não vendem mais meias.|fama8
Homenagear o carteiro|Trinta anos de rua. Ganhou sapatos sob medida e estranhou.|fama7
Levar uma escola para brincar de loja|Uma menina vendeu a um menino a própria lancheira dele.|fama6
Medir quem passa e não entra|São novecentos por dia. Mudaram a porta e entraram mais sessenta.|mov5 qual1
`]
},
tarefas: `
Pedir que {n} faça a vitrine da semana|Um guarda-chuva aberto, virado para cima, cheio de laranjas.|mov5
Pedir que {n} atenda quem "só está olhando"|Deixou olhar. Levou quatro coisas.|cx4 fama3
Pedir que {n} suba buscar o quarenta e quatro|Desceu com ele e uma teia muito antiga.|t3 qual2
Pedir que {n} cobre o Seu Abel com jeito|Pagou, ofereceu café e contou do anel.|cx4 fama2
Pedir que {n} negocie com o vendedor de meias|Trouxe trinta por cento e um par para si.|perda-3
Pedir que {n} costure um botão na hora|O noivo já estava no carro. Correu ao lado, com a agulha.|fama6
Pedir que {n} organize o salão às oito da noite|Às nove, dava vontade de comprar a loja.|qual4
Pedir que {n} lembre dos aniversários|Mandou trinta cartões. Um chegou no enterro do ciúme de um casal.|fama6 mov1
Pedir que {n} ache o preço de um objeto sem etiqueta|Perguntou à cliente quanto valia para ela. Acertaram.|cx3 fama3
Pedir que {n} tome conta do caixa na véspera|Sorriu quatrocentas vezes. A de número 212 era verdadeira demais.|cx5 eu-1
Pedir que {n} vista um cliente daltônico|Fizeram etiquetas com nomes de frutas.|fama6
Pedir que {n} escolha a compra da estação|Apostou no amarelo. O outono concordou.|mov5
Pedir que {n} fale com quem está escondendo algo no casaco|Era um filhote. Entraram os dois.|t5 fama3
Pedir que {n} entregue um piano de brinquedo|Tocou para mostrar. A família pediu bis.|fama6
Pedir que {n} conte o estoque dos botões|Dois mil quatrocentos e um. O um era {n} brincando.|perda-2 t2
Pedir que {n} treine as novas pessoas de dezembro|"Regra três: ninguém entra aqui por acaso."|qual3 t3
Pedir que {n} faça as pazes com o vizinho do toldo|Dividiram a sombra: metade de cada um até as quatro.|fama4 t2
Pedir que {n} compre onde ninguém compra|Achou uma tecelã no fim de uma estrada e de um mapa.|qual5 fama2
Pedir que {n} apague as luzes por último|Deu boa-noite ao Osvaldo. Jura que ele acenou.|t4
Pedir que {n} compre alguma coisa para si|Saiu com um chapéu e outra idade.|eu8
`,
personas: `
Vende sem dizer uma palavra a mais|Põe o objeto na mão da pessoa e se afasta um passo.|Sabe o número do pé pelo barulho do andar.|Nunca disse "é a última peça". Nem quando era.|Quer escolher o que a loja vende.|Dar a compra da estação|5|qual4 mov5 eu22|Trouxe poucas coisas e boas. Uma cliente alisou um cobertor por dez minutos. {n} esperou onze.
Conversa com os manequins|O Osvaldo é casado com a da prateleira de cima. Estão em crise.|Faz da vitrine um teatro de três metros.|Recolhe folhas secas na rua, por cor.|Quer estudar cenografia.|Pagar o curso|5|mov6 fama5 eu22|A vitrine seguinte tinha um rio. Ninguém entendeu de que era feito. Uma criança tentou beber.
Conta o estoque de cabeça|"Faltam dois. Um está no telhado." Estava.|Empilha caixas como quem escreve partitura.|Sente quando uma prateleira vai ceder.|Quer um estoque com luz e escada segura.|Reformar o estoque|7|perda-5 t4 eu20|No primeiro dia de luz, achou a janela. No segundo, pôs uma cadeira diante dela.
Lembra de todo mundo|"O senhor levou uma cafeteira azul no dia do temporal."|Pergunta pela formatura, pela cirurgia e pelo papagaio.|Tem um caderno com o que cada um não quer ganhar.|Quer visitar os clientes que já não saem.|Dar uma tarde por semana|1|fama11 eu22|Leva amostras numa maleta. Uma senhora de noventa e seis anos comprou sapatos de dança.
Embrulha como quem guarda um segredo|Faz dobras que a pessoa hesita em desfazer.|Aprendeu com um avô que embrulhava pão em jornal.|Já embrulhou uma bicicleta de modo que ninguém adivinhou.|Quer dar oficinas de embrulho.|Preparar a sala das oficinas|2|fama8 renda4 eu20|Na primeira turma, um caminhoneiro fez um pássaro de papel. Pôs no painel. Não vende por nada.
Pechincha até com o vento|Conseguiu desconto num parquímetro.|Os fornecedores suspiram ao ouvir a voz.|Paga o almoço dos outros e nega.|Quer cuidar das compras das seis lojas.|Entregar a negociação do grupo|2|perda-5 renda5 eu22|O caminhão passou a vir com o dobro pela metade. O motorista ganhou um bolo e nenhum centavo a mais.
`,
papo: `
Disse que ninguém compra um vaso. "Compram a mesa onde ele vai ficar."
Contou de uma cliente que entrava todo dia e nunca comprou. Era o melhor bom-dia da casa.
Acha que toda sacola devia ter duas alças e um segredo.
Perguntou qual foi o melhor presente que você deu, e se a pessoa soube.
Fala do barulho da porta de ferro descendo: "é o ponto final mais honesto que existe".
Diz que dezembro envelhece a gente em três meses e janeiro devolve um.
`,
sit: `
menino_l|A mão no bolso|Um menino pôs um carrinho no bolso. Você viu. Ele viu que você viu.|Perguntar se quer trabalhar por ele|fama7 t3|Varreu a calçada quatro tardes. Na quinta, veio sem precisar.|Deixar ir e pagar do seu bolso|fama4 cx-1|O carrinho voltou numa caixa de sapato, dez dias depois, com um desenho.
shopping_l|O shopping na estrada|Abriram um shopping com ar gelado e estacionamento. A rua ficou larga e vazia.|Encher a rua de música às sextas|mov6 fama6 cx-2|No shopping, ninguém dança. O segurança de lá vem dançar aqui.|Abrir um espaço lá dentro|cx-7 mov8|É pequeno e sem janela. O Osvaldo se recusa a ir: caiu duas vezes na mudança.
lote_l|O caminhão barato demais|Um homem oferece um caminhão de casacos por quase nada. Não quer nota. Quer pressa.|Recusar e anotar a placa|qual3 fama5|Eram de uma cooperativa roubada na véspera. As costureiras vieram agradecer com um casaco.|Pedir a nota|qual4 t2|O homem lembrou que tinha outro compromisso. Esqueceu um casaco, com nome bordado: devolveram.
noiva_l|O vestido devolvido|Uma noiva devolve o vestido. Não houve casamento. Ela segura a caixa como se pesasse.|Devolver o dinheiro e fazer um chá|fama8 cx-2|Ela voltou no verão, comprou um maiô amarelo e um bilhete para longe.|Tingir o vestido de vermelho|fama8 qual2|Usou no aniversário. Entrou sozinha, e a festa abriu caminho.
fogo_l|O incêndio na loja ao lado|A loja vizinha, sua concorrente há anos, pegou fogo de madrugada.|Dividir o salão até ela reerguer|fama12 cx-2|Uma fita no chão marcava o meio. No segundo mês, tiraram a fita.|Guardar o que sobrou no estoque|fama8|Cheirava a fumaça até março. Ela pagou em sinos: já tinham oitenta.
velha_l|A cliente que esquece|Dona Edite comprou o mesmo guarda-chuva pela quinta vez este mês.|Devolver o dinheiro e avisar a família|fama9|A filha não sabia. Vêm juntas agora; a filha segura o guarda-chuva.|Deixar que compre e guardar os cinco|fama7 t2|Ela entra, escolhe, sai feliz. A filha passa às sextas buscar.
ladrao_l|A vitrine quebrada|Quebraram a vitrine à noite. Levaram só a roupa do Osvaldo.|Vesti-lo de curativo e abrir|fama8 mov3 cx-2|A cidade veio visitar o ferido. Trouxeram flores e compraram cachecóis.|Pôr grade|cx-3 qual2 fama-1|Ficou segura e triste. As crianças enfiam bilhetes entre as barras.
fornecedor_l|As mãos pequenas|{c} achou, no bolso de um casaco novo, um bilhete em letra de criança: "ajuda".|Romper e denunciar a fábrica|fama12 cx-5|Fecharam a fábrica. Uma das meninas aprendeu a costurar na escola, com janela.|Ir até lá|fama10 cx-2 t3|Bateram na porta com um repórter e uma assistente social. {c} não soltou o bilhete.
rei_l|O cliente milionário|Um milionário quer comprar a loja inteira, hoje, para dar de aniversário à esposa.|Vender tudo o que há|cx14 mov-3|Ela ficou com uma luva e doou o resto. Vocês passaram uma semana numa loja sem nada.|Ajudar a escolher uma coisa só|fama8 cx3|Uma chaleira vermelha. Ela riu: era igual à da avó. Ele aprendeu algo.
amor_l>amor_l2:3|O homem das luvas|Um homem compra um par de luvas femininas toda sexta. Mora só. {a} acha que sabe por quê.|Não perguntar|fama3 t3|{a} separa o par mais bonito na quinta. Ele sempre escolhe esse.|Perguntar com delicadeza|fama6|"Para ver a moça do balcão da frente, na chapelaria. De lá, só se vê daqui."
<amor_l2|As luvas da chapelaria|A moça da chapelaria entrou com uma caixa: cento e quarenta pares de luvas, deixados à porta dela, sem nome.|Dizer que venha na sexta|fama8 t5|Ela veio. Ele entrou, viu, tirou o chapéu. Era um chapéu dela.|Contar tudo ali mesmo|t4 fama6|Ela já sabia. "Só queria saber se vocês sabiam."
natal_l|A boneca que falta|É véspera de Natal, sete da noite. Um pai procura uma boneca que acabou no país inteiro.|Fazer uma, agora|qual4 fama9|{a} costurou, {b} fez o cabelo. Não se parece com a da televisão. Dorme com a menina há anos.|Ligar para todas as lojas do estado|fama7 t-1|Achou-se uma a noventa quilômetros. {c} foi de moto e voltou com neve de algodão no capacete.
fiado_l|O livro dos devedores|Um advogado viu o livro do crediário e diz que há ali uma fortuna, se vocês apertarem.|Queimar o nome dos que não podem|fama11 cx-3|Quatro voltaram para pagar assim mesmo. Um, com ovos.|Procurar um por um e combinar|cx6 fama4|A maioria só tinha vergonha. Pagam de dois em dois, olhando nos olhos.
moda_l|O casaco laranja|Vocês compraram duzentos casacos laranja. Ninguém quer. {b} já os vê em sonhos.|Vestir os garis e os guardas da escola|fama9 cx-1|Agora são vistos de longe. Um deles escapou de um carro por causa da cor.|Vestir a equipe inteira de laranja|mov5 t3|Virou uniforme, depois graça, depois moda. Encomendaram mais duzentos. Não aprenderam nada.
menina_l@1|A menina das moedas|Uma menina paga um anel em moedas, uma por semana. Faltam só duas. O preço subiu.|Manter o preço dela|fama8|Pôs no dedo da avó. A avó tinha vendido o próprio, anos atrás. Aqui.|Dar as duas moedas que faltam|fama7 cx-1|Recusou. Trouxe a última na sexta, quente de tanto apertar.
online_l@2|O gigante da entrega|Um gigante da internet vende tudo pela metade e entrega amanhã.|Entregar hoje|mov5 fama5 cx-2|"Moro no terceiro." "Já estou na escada."|Oferecer o que ele não oferece|fama7 qual3|Alguém que diga: "não leve, não combina com você".
falencia_l@2|A sobra da falência|Uma loja centenária da capital faliu. Vende o balcão, os espelhos e uma caixa registradora de bronze.|Comprar o balcão|cx-5 qual4 fama4|Tem iniciais entalhadas embaixo e um chiclete de 1940.|Comprar e contratar quem trabalhava nele|t6 fama8 cx-3|Seu Ítalo, quarenta anos daquele balcão. Passou a mão na madeira e pediu um pano.
greve_l@1|Dezembro sem domingo|Querem abrir todos os domingos de dezembro. {a} tem uma família, ou um sono, ou ambos.|Fechar aos domingos|t10 cx-3 fama3|A placa diz "fomos viver". Outras lojas copiaram a placa.|Abrir com escala e pagar em dobro|t4 cx6|O domingo de {b} foi vendido a {c} por uma torta.
espelho_l@2|O provador|Uma cliente chora no provador há vinte minutos. Nada serve.|Fechar a loja e chamar a costureira|fama9 cx-1|Uma hora, doze alfinetes. Saiu com o vestido no corpo e a loja aplaudindo baixinho.|Conversar pela cortina|fama8|Não era sobre o vestido. Compraram sorvete.
osvaldo@4|A aposentadoria do Osvaldo|O Osvaldo perdeu o braço esquerdo e a pintura do rosto. Os novos manequins não têm rosto.|Restaurar o Osvaldo|fama9 t5 cx-1|{b} pintou os olhos. Está mais jovem e levemente surpreso.|Fazer uma festa de despedida|fama8 mov3|Veio meia cidade. Está sentado no banco da porta, das nove às onze.
filho_l@3|O filho do dono da fábrica de sinos|Apareceu o filho do fabricante dos oitenta sinos. O pai morreu; ele nunca tinha ouvido um.|Tocar todos|fama9 t4|Abriram e fecharam a porta por dez minutos. Ele ficou parado no meio, ouvindo o pai.|Dar um a ele|fama8|Escolheu o mais desafinado. "Esse foi ele que fez de ouvido."
imposto_l@3|A rua só de pedestres|A prefeitura quer tirar os carros da rua. Metade dos lojistas quer matar o prefeito.|Apoiar|mov7 fama5 t2|Puseram mesas, árvores, crianças. Os lojistas furiosos vendem picolé.|Pedir um teste de três meses|fama6 qual2|No quarto mês, ninguém lembrava onde passavam os carros.
rival_l@4|A liquidação do vizinho|O vizinho pôs um cartaz: "tudo mais barato que ao lado". Vocês são o ao lado.|Pôr outro: "ao lado é mais barato"|mov5 fama7|Os dois lotaram. Almoçam juntos e brigam por escrito.|Melhorar o embrulho|qual4 fama4|Compram lá e pedem para embrulhar aqui. Passaram a cobrar o laço.
robo_l@4|O caixa sem ninguém|Oferecem caixas automáticos: ninguém atende, ninguém erra, ninguém diz bom-dia.|Recusar|fama7 t5|Uma senhora entrou só para verificar se ainda havia gente. Havia. Comprou um pente.|Pôr um, para quem tem pressa|mov5 cx-4|{a} pôs um chapéu nele. Chama-se Osvaldo Júnior.
carta_l@5|O bilhete da sacola|Um homem trouxe um bilhete amarelado, daqueles que vocês punham nas sacolas. Estava na carteira do irmão, que morreu.|Pedir que conte quem era|fama8 t3|"Combina com você." Era uma camisa azul. Ele estava usando a camisa.|Voltar a escrever bilhetes à mão|fama9 qual2|{c} escreve devagar agora. Nunca se sabe onde vão parar.
abel@6|A última compra de Seu Abel|Seu Abel, do anel, do berço e da bengala, quer comprar um presente e não sabe para quem.|Sugerir para o neto que vai nascer|fama7|Um pião. "Ele vai demorar para usar." "Eu sei", disse Seu Abel, e pagou à vista.|Sugerir que compre para ele|fama8 t3|Um chapéu amarelo. Saiu à rua e demorou a virar a esquina, de propósito.
cem_l@7|Os cem anos do ponto|Descobriram que naquele endereço sempre houve uma loja, há cem anos: secos e molhados, chapéus, rádios, vocês.|Pôr os quatro nomes na fachada|fama10 cx-2|Uma bisneta dos secos e molhados comprou um balde, por princípio.|Fazer a vitrine das quatro lojas|fama8 mov4|O Osvaldo fez os quatro donos. Estava esgotado.
`
}));
