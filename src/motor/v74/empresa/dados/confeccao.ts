/** VIDA 74 · Confecção: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('confeccao', {
lugares: `
corte|Corte|bancada tecidos luz +tecidos +relogio +mesao +lousa
costura|Costura|costura costura radio +costura +janela +luz +cadeiras
tecidos|Tecidos|tecidos caixas +tecidos +prateleira +balanca +gato
prova|Prova|manequim espelho arara +manequim +poltrona +cartaz +vaso
rua|Loja da frente|fachada poste +arara +barraca +banco +caminhao
`,
papeis: ["corte", "costura", "modelagem"],
treino: "Modelagem|Corte|Overloque|Acabamento|Botões e casas|Tecidos|Bordado|Moldes grandes|Alfaiataria|Prazo|Tingir|Consertos",
obras: `
corte|A mesa de corte|mesa||Fazer uma mesa de corte inteira|8|A antiga eram três, com degraus. Todas as calças tinham um degrau.|qual4
corte|A mesa de corte|luz|mesa|Pôr luz do dia sobre a mesa|4|Descobriram que o preto era azul-marinho. Desde sempre.|qual3
corte|Os moldes|parede||Pendurar os moldes por ano|1|Dá para ver a cintura da cidade subir e descer.|fama3 perda-2
corte|Os moldes|grandes|parede|Fazer moldes para todos os corpos|5|Uma cliente provou, serviu, e ficou parada no espelho.|mov6 fama7
corte|As tesouras|tesoura||Comprar tesouras de alfaiate|3|Quem cortar papel com elas perde a sobremesa. Está escrito.|qual3
costura|As máquinas|novas||Trocar as máquinas|15|Fazem menos barulho. O rádio ganhou público.|qual3 mov3
costura|As máquinas|bordar|novas|Comprar uma de bordar|12|Na primeira semana, tudo na casa tinha iniciais. Até o gato quase.|renda5 mov2
costura|As cadeiras|coluna||Comprar cadeiras boas|6|Quarenta costas agradeceram, estalando.|t9
costura|As cadeiras|pausa|coluna|Fazer uma pausa às dez e às três|0|Produzem mais. O contador refez a conta três vezes.|t7 qual2
costura|A sala|janela||Abrir uma janela na costura|7|Entrou luz, vento e o vendedor de pamonha.|t5 qual1
costura|A sala|creche|janela|Fazer um canto para as crianças|8|Os retalhos viraram a maior coleção de bonecos do bairro.|t8 fama5
tecidos|Os tecidos|rolos||Pôr os rolos em pé, por cor|3|A sala parece uma caixa de lápis de gente grande.|perda-3
tecidos|Os tecidos|lavar|rolos|Lavar o tecido antes de cortar|4|As blusas pararam de voltar com tamanho de boneca.|qual4
tecidos|Os tecidos|tear|rolos|Comprar de um tear pequeno|7|A tecelã sabe o nome da ovelha.|qual3 fama4
tecidos|Os retalhos|colcha||Fazer colchas com as sobras|2|Cada colcha tem a cidade inteira dentro.|renda4 fama4
tecidos|Os retalhos|bolsa|colcha|Fazer bolsas com o resto do resto|3|Do resto do resto do resto saiu um chaveiro.|cx4 perda-2
prova|A prova|espelho||Pôr três espelhos|4|De frente, de lado e de verdade.|mov3
prova|A prova|cortina|espelho|Fazer provadores que fechem|3|A cortina antiga fechava de um lado de cada vez.|fama4 mov2
prova|A prova|ajuste|espelho|Ajustar na hora, com a pessoa dentro|2|Saem andando como se a roupa os conhecesse.|mov4
prova|O estilo|desfile||Fazer um desfile por ano|9|Uma manga caiu no meio. Aplaudiram a manga.|fama6 mov3
prova|O estilo|colecao|desfile|Lançar uma coleção com nome|12|"Domingo". São nove peças e uma sesta.|mov6 fama4
rua|A frente|vitrine||Abrir uma loja na frente|14|Compram do lado de cá e ouvem as máquinas do lado de lá.|mov5 renda5
rua|A frente|placa|vitrine|Pôr o nome de quem costurou na etiqueta|1|Uma cliente quis conhecer a Lourdes da etiqueta. Tomaram café.|fama8 t5
rua|A frente|uniforme||Fazer os uniformes da escola|10|Mil e duzentos. Um deles com três mangas, guardado de lembrança.|renda7 cx3
rua|A frente|conserto|vitrine|Consertar roupa velha|2|Um paletó volta todo ano, com o mesmo dono e outro peso.|renda4 fama4
rua|A frente|caminhao|uniforme|Entregar em outras cidades|13|A roupa daqui já foi a lugares aonde {c} nunca foi. Reclama disso.|renda8 mov2
`,
ano: {
corte: ["Uma ideia no corte", `
Fazer uma camisa com um pano só, sem sobra|Sobrou um triângulo. Emolduraram o triângulo.|qual3 perda-2
Cortar cinquenta vestidos numa noite|Às quatro da manhã, {a} cortou a própria gravata.|cx6 t-1
Copiar um casaco de foto antiga|O dono da foto apareceu. Serviu.|fama5
Desmontar uma roupa cara para aprender|Por dentro, era mais simples do que o preço.|qual4 cx-1
Fazer roupa para quem usa cadeira de rodas|O bolso ficou onde a mão chega. Era só isso, e ninguém fazia.|fama9 mov2
Inventar uma calça de dois comprimentos|Uma cliente usa os dois, um em cada perna.|mov3 fama2
Cortar de olhos fechados, só pelo tato|Não repetir. A blusa tem uma terceira gola.|t3
Fazer moldes de papel de jornal|A manga traz notícias do carnaval.|cx2 fama2
Fazer uma roupa que sirva em cinco pessoas|A sexta pediu para tentar.|mov4 fama3
Cortar vestidos de noiva com três dedos de folga|As noivas comeram o bolo inteiro.|fama4 cx3
Trocar o corte com a alfaiataria da rua de cima|Eles sabem ombros. Nós sabemos cinturas.|qual4
Fazer um casaco a partir de uma cortina|A sala da cliente ficou clara e ela, quente.|fama4
Cortar a roupa do circo|A do elefante levou onze metros e um banquinho.|cx5 fama4
Fazer roupas para bebês prematuros|Cabem na palma da mão. O hospital guardou uma na parede.|fama9 cx-1
Juntar mil quadrados de sobras|Uma bandeira de lugar nenhum. Todo mundo achou o seu pedaço.|fama4 perda-1
Fazer uma camisa com o mapa da cidade|O prefeito pediu uma sem os buracos.|cx4 fama3
`],
costura: ["Entre as máquinas", `
Costurar com o rádio desligado, por um dia|Descobriram que as máquinas têm um ritmo. É quase um baião.|t4 fama1
Fazer uma corrida de bainhas|{b} ganhou por meia bainha.|t5 cx2
Ensinar os vizinhos a pregar botão|Vieram quarenta e dois maridos. Nenhum sabia. Trinta e nove aprenderam.|fama6
Costurar bilhetes dentro dos forros|"Feito numa terça de sol." Alguém respondeu, um ano depois.|fama6
Fazer as roupas do teatro da cidade|O rei reclamou do peso da capa. "É o cargo", disseram.|cx4 fama4
Fazer uma noite de costura aberta|Uma juíza terminou uma almofada e chorou de orgulho.|fama5
Costurar ao ar livre|O vento levou onze mangas. Voltaram nove.|t4 fama2
Bordar o nome dos avós nas camisas|Um neto usou no enterro. Outro, no casamento.|fama6 cx2
Pregar mil botões num dia|O milésimo foi pregado por você, torto. Ficou.|cx4 t2
Fazer fantasias para o bloco|Duzentos polvos. O da ponta tinha nove braços.|cx7 fama3
Consertar os agasalhos do abrigo|Voltaram inteiros, com um remendo em forma de estrela.|fama8
Tentar costurar em silêncio com um bebê dormindo|O bebê só acordou quando pararam.|t5 fama2
Fazer uma roupa em dupla, cada um de um lado|Encontraram-se no meio, com quatro milímetros de diferença.|t4 qual1
Costurar a bandeira do time|Tem trinta metros. Tomou o quarteirão e a manhã.|fama5 cx3
Convidar uma avó para ensinar crochê|Ensinou crochê, paciência e a melhor maneira de fugir de casa.|t4 qual1
Fazer guardanapos com as sobras de linho|O restaurante da praça passou a dobrar melhor.|cx4 perda-1
`],
tecidos: ["Atrás de tecido", `
Tingir com casca de cebola|O amarelo saiu lindo. A cidade chorou um pouco.|qual2 fama3
Comprar seda e aprender a respeitá-la|A seda venceu os dois primeiros rounds.|qual4 cx-1
Visitar uma plantação de algodão|{b} trouxe um floco no bolso. Está num vidro.|qual2 t3
Achar um lote esquecido num armazém|Quarenta rolos de um xadrez que ninguém faz mais.|cx6 fama2
Fazer tecido com garrafas velhas|Uma camisa leva doze. Um bêbado perguntou se dava para fazer uma dele.|fama4
Trocar pano por queijo com um tecelão|Os dois juram que saíram ganhando.|cx3 t2
Imprimir desenhos de crianças|O monstro de três olhos esgotou.|cx5 fama4
Comprar pano só pelo toque|{a} escolheu de luz apagada. Era cor de abóbora.|qual3
Guardar um corte de cada ano|Uma parede de amostras. As visitas acham a do ano em que nasceram.|fama4
Tingir no quintal, em panelas|O gato está azul. Vai passar.|fama3 t3
Pôr cheiro de lavanda nos rolos|Uma cliente comprou três metros de cheiro.|mov2 fama2
Trazer renda feita à mão do litoral|A rendeira mandou um peixe junto.|qual3 fama4
Recusar um tecido barato demais|Encolheu no concorrente. Fez-se silêncio na rua.|qual4 fama2
Fazer um casaco com lã de um só rebanho|A dona das ovelhas reconheceu a Mimosa pelo cotovelo.|cx4 fama3
Contar cada metro do estoque|Faltavam sete. O gato dormia em sete.|perda-3
Pedir amostras do mundo inteiro|Chegaram trinta quadradinhos. Um com areia.|qual3 t1
`],
prova: ["Na prova", `
Convidar o bairro para desfilar|A mais velha, de oitenta e quatro, voltou à passarela três vezes.|fama8
Vestir quem vai à primeira entrevista|Dezenove ternos emprestados. Doze voltaram com um "consegui" no bolso.|fama8 cx-1
Fazer roupa de festa para quem nunca teve|A moça girou por dez minutos. Ninguém apressou.|fama7
Provar sem espelho e perguntar como se sente|"Alta", disse uma cliente de um metro e cinquenta.|mov3 fama4
Fotografar os clientes com a roupa favorita|Quase todas tinham mais de dez anos.|fama4
Fazer uma feira de troca|Um vestido encontrou a terceira dona, a melhor.|fama5
Vestir manequins com a cara da rua|O açougueiro foi se ver três vezes.|fama4 mov2
Fazer um dia só de homens|Escolheram tudo em nove minutos e ficaram conversando duas horas.|mov3
Copiar o vestido de uma princesa|A cliente quis sem a princesa. Ficou melhor.|cx5
Fazer a roupa do baile de quinze anos|Eram trinta vestidos e trinta mães.|cx7 t-1
Deixar os noivos se verem antes|Desmaiaram na ordem errada.|fama4 cx2
Ajustar roupa de quem emagreceu de tristeza|Deixaram pano por dentro, para quando voltar.|fama8
Lançar uma peça só no mês mais quente|É quase nada, muito bem costurado.|mov4
Fazer pijamas elegantes|Viram um no mercado, com sapato social.|cx5 fama3
Aceitar o desafio de um estilista|"Façam algo feio que eu queira usar." Usa até hoje.|fama6
Vestir o coral inteiro|Pela primeira vez, cantaram na mesma altura.|cx4 fama3
`],
rua: ["A confecção na rua", `
Vender na feira de domingo|A camisa do domingo passado passou para cumprimentar.|cx6
Fazer agasalhos antes do frio|Quatrocentos. O frio chegou e não encontrou ninguém desprevenido.|fama9 cx-3
Estender os tecidos na rua, por beleza|O trânsito parou para olhar. Alguém casou na frente do amarelo.|fama6
Vestir as estátuas da praça no inverno|O general ficou muito bem de cachecol.|fama6
Fazer a fantasia da escola de samba|Dois mil metros de pano e um carro que não passou, passou.|cx8 fama3
Dar um curso para mães|Três abriram o próprio ateliê. Uma compete com vocês e manda bolo.|fama8
Fazer um varal de roupas "leve uma"|Amanheceu vazio, com um bilhete e uma roupa a mais.|fama6
Costurar bandeirinhas para a festa|São nove mil. O vento sabe disso.|fama5 cx-1
Vestir o time de várzea|Perderam bem-vestidos. Pela primeira vez, sorriram na foto.|fama4 cx2
Desfilar no mercado|Entre os tomates, ninguém reparou nos defeitos.|fama4 mov2
Fazer aventais para a cozinha comunitária|O bolso é grande porque cabe um pão. Pediram.|fama6
Pôr uma máquina na calçada e consertar de graça|A fila tinha joelhos, cotovelos e uma lona de caminhão.|fama7
Trocar roupa por história|Uma senhora contou de um casaco e saiu com outro.|fama5
Fazer a capa do violão, da bicicleta e do cachorro|O cachorro gostou mais que o violão.|cx3 fama3
Montar uma vitrine em movimento, no ônibus|O motorista desfilou melhor que todos.|fama5
Fazer lenços para um dia de despedida no porto|Todos acenaram com a mesma cor.|fama6 cx2
`]
},
tarefas: `
Pedir que {n} faça um vestido em um dia|Fez. Pediu um dia para olhar para ele.|cx3 eu4
Pedir que {n} descubra por que a manga repuxa|O molde era de alguém que só tinha um braço comprido.|qual4
Pedir que {n} ensine a casa de botão à mão|Os dedos furados formam um clube.|t4 hab2
Pedir que {n} escolha a cor da estação|Mostarda. Reclamaram e compraram.|mov4
Pedir que {n} negocie os zíperes|Trouxe mil pelo preço de seiscentos. Um não fecha.|cx4
Pedir que {n} vista a vitrine|Um manequim está de costas. Todo mundo entra para ver o rosto.|mov3 fama2
Pedir que {n} conserte o paletó impossível|Pertenceu a três homens. Agora serve ao quarto.|fama5
Pedir que {n} acalme a noiva|Deu a ela uma agulha e um retalho. Costurou até sorrir.|fama5
Pedir que {n} aproveite os retalhos do mês|Um tapete, dois gatos e uma cortina de banheiro.|perda-3 cx1
Pedir que {n} refaça o molde da camisa|Meio centímetro no ombro mudou a vida de muita gente.|qual5
Pedir que {n} confira uma por uma antes de sair|Achou uma etiqueta de cabeça para baixo. E uma aliança.|qual4
Pedir que {n} fique à frente do pedido grande|Fez um quadro com cores. Terminaram um dia antes. Ninguém acredita.|cx5 t2
Pedir que {n} borde um pedido de desculpas|O marido estendeu o lenço. Funcionou.|fama4
Pedir que {n} visite o cliente que não prova nunca|Tirou as medidas com ele fugindo pela sala.|cx3
Pedir que {n} cante na costura|As bainhas saíram onduladas e a tarde, curta.|t6
Pedir que {n} desenhe um uniforme bonito|As enfermeiras saem do hospital com ele, de propósito.|mov3 fama4
Pedir que {n} organize os botões|São vinte e dois mil. {n} tem um favorito.|perda-2
Pedir que {n} teste a calça no dia a dia|Subiu, sentou, correu do cachorro. A calça passou; a barra, não.|qual3
Pedir que {n} leve roupas a quem perdeu tudo|Voltou de blusa de manga curta. Estava frio. Não explicou.|fama7
Pedir que {n} faça sua roupa, sem perguntar nada|Serve em você melhor do que você.|eu8 qual1
`,
personas: `
Corta reto até em discussão|Traça um molde no ar com o dedo. Dá para vestir.|Tem uma tesoura com nome, e não deixa ninguém chamá-la.|Nunca usou uma roupa comprada. Repara nas suas.|Quer aprender alfaiataria de verdade, a antiga.|Pagar o mestre|7|qual5 hab12 eu16|O mestre tem oitenta anos e falou três frases em seis meses. {n} anotou as três.
Costura rápido e conversa mais rápido ainda|Conta a novela, a vizinha e a manga no mesmo fôlego.|Faz roupas de boneca com o que cai no chão.|Sabe quem está triste pela tensão do ponto.|Quer vender as bonecas.|Pôr as bonecas na vitrine|2|mov4 fama5 eu24|Cada uma tem a roupa de um cliente. As pessoas vêm se procurar.
Olha uma pessoa e sabe o número|Acerta também o número do sapato e, às vezes, da casa.|Desenha à noite. As mangas têm asas.|Foi modelo uma vez, por engano, numa escada rolante.|Quer mostrar os próprios desenhos.|Fazer três peças com o nome de {n}|6|fama8 mov3 eu24|Venderam as três. {n} comprou uma de volta, em segredo, e usa aos domingos.
Desmancha sem raiva|Diz que desmanchar é metade da costura e dois terços da vida.|Refez uma gola onze vezes. A décima estava boa. A décima primeira, certa.|Guarda linhas usadas, enroladas em si mesmas.|Quer uma cadeira perto da janela, por causa dos olhos.|Mudar a máquina de lugar|1|eu34 qual3|Enxerga o ponto e o pé de jabuticaba do vizinho. Avisa quando dá.
Borda segredos no avesso|Quase todas as peças têm uma flor escondida.|Reconheceu numa festa um vestido pelo avesso.|Aprendeu com linha de pesca.|Quer bordar um mapa enorme da cidade.|Dar pano, linha e um ano|4|fama9 eu24|Está no salão da prefeitura. Há uma janelinha acesa, minúscula, na nossa rua.
Conserta a máquina com um grampo|Ouve a máquina de longe e grita: "a terceira está triste".|Queria consertar relógios. Diz que costura é relógio de pano.|Montou uma máquina com três quebradas. Costura para trás.|Quer uma oficinazinha para as máquinas da rua toda.|Dar o canto e as ferramentas|3|renda4 fama4 eu22|Há fila de máquinas velhas. Uma veio de charrete.
`,
papo: `
Disse que se conhece alguém pelo botão que falta.
Contou que sonhou com um vestido e acordou com as medidas.
Acha que bolso é uma questão de respeito.
Perguntou de quem era a primeira roupa de que você se lembra.
Tem uma camisa que não serve mais e que não dá. "Ela é que não quer."
Falou do silêncio das seis, quando a última máquina para. "Dá para ouvir o pano."
`,
sit: `
noiva_c>noiva_c2:9|O vestido e a chuva|A noiva rasgou o vestido na porta do carro. Faltam vinte minutos e há lama.|Costurar com ela dentro, no banco de trás|fama8|{b} foi até o altar terminando a barra, de gatinhas. Está no vídeo da memória de todos.|Fazer do rasgo uma fenda|fama7 qual1|"Que ousada", disseram. Cinco noivas pediram igual.
<noiva_c2|O vestido volta|A noiva da lama trouxe o vestido. Quer que vire roupa de batizado.|Cortar com cuidado e fazer|fama7|Usaram a parte da lama por dentro, como forro. Dá sorte.|Fazer um novo e guardar o velho inteiro|fama4 cx1|Ela ficou aliviada. Não queria cortar. Queria perguntar.
copia|A cópia na vitrine alheia|Uma loja grande está vendendo a sua blusa, com outro nome e um tecido pior.|Ir à justiça|cx-5 fama4|Pagaram em dois anos. {a} usou o dinheiro para comprar seda.|Pôr na vitrine: "a original mora aqui"|fama7 mov3|Vieram comparar. A de lá encolheu na comparação.
pedido_c|Cinco mil camisetas|Uma empresa quer cinco mil, para ontem, por quase nada.|Aceitar|cx9 t-6 qual-1|Entregaram. Ninguém quis ver uma camiseta até o verão.|Dizer quanto custa de verdade|fama4 t5|Foram embora. Voltaram um mês depois, com as outras, tortas, na mão.
fiscal_cc|A oficina escondida|Descobriram que quem costura para um fornecedor seu são pessoas sem folga nem porta.|Denunciar e parar as compras|fama8 cx-6|Três delas trabalham aqui agora. Uma canta.|Exigir que mude, com prazo|cx-2 fama2 t-2|Mudou pela metade. A outra metade tirou o sono de {b}. Trocaram de fornecedor.
maquina_c|A máquina parada|A máquina principal quebrou no meio da encomenda da escola.|Costurar à mão, todos|t6 qual1|Oitocentas bainhas e uma cantoria. O diretor veio ajudar.|Alugar outra|cx-4|A alugada tem sotaque: puxa para a esquerda.
circo_c|O homem-bala|O homem-bala do circo precisa de uma roupa que não abra no ar.|Costura tripla|fama6 cx3|Voou vinte metros. A roupa chegou inteira; o chapéu, noutra cidade.|Fazer com zíper de emergência|fama4 cx2|Usou o zíper. O público achou que fazia parte.
estilista|O nome dela|Um estilista famoso quer {a} no ateliê dele, na capital.|Cobrir a oferta|cx-6 t5|{a} ficou. Pediu também uma cadeira igual à do estilista.|Desejar sorte|fama5 t2|Voltou em seis meses. "Lá ninguém almoça."
luto_c|Preto até sexta|Uma família precisa de sete roupas de luto até sexta. Uma é para uma menina de cinco anos.|Fazer todas à noite|fama7|Na da menina, {b} bordou por dentro uma estrela amarela. Só ela sabe.|Emprestar o que houver|fama5 cx-1|Devolveram lavadas, com um bilhete sem nome.
gato_c|O gato no algodão|Uma gata pariu em cima de quarenta metros de linho branco.|Deixar o linho para ela|fama5 t6 cx-2|São cinco. Todos têm nome de ponto: Cruz, Cheio, Atrás, Corrente e Chuleado.|Mudar a ninhada com cuidado|t3|Ela carregou todos de volta, um por um, para o linho.
farda|O uniforme antigo|Um velho soldado quer caber na farda para um desfile. Faltam doze centímetros.|Abrir as costuras e completar com tecido igual|fama7|Desfilou respirando. Ninguém viu a emenda. Ele contou a todos.|Fazer uma farda nova|cx4 fama2|Usou a nova. Levou a velha dobrada no braço.
moda_c|A capa da revista|Uma revista quer um vestido para a capa. Precisa estar lá amanhã cedo.|Mandar {c} no ônibus da noite, com o vestido no colo|fama9|Sentou ao lado de um senhor que segurou a barra por seis horas.|Mandar o que está na vitrine|fama6|Era o manequim de costas. Saiu de costas.
desmaio|O calor na costura|Trinta e nove graus e uma costureira no chão.|Mandar todos para casa e comprar ventiladores|cx-5 t9|Voltaram no dia seguinte com mais vontade do que vento.|Trabalhar à noite por uma semana|t3 cx1|A rua dormiu ouvindo as máquinas. Alguém deixou limonada na porta.
vestido_velho|O vestido de 80 anos|Uma senhora traz o vestido com que dançou aos vinte. Quer dançar de novo.|Restaurar fio a fio|fama8 qual2|Dançou no sábado. O par era outro. Ela disse que o vestido também era.|Copiar em tamanho novo|cx3 fama5|Levou os dois no baile: um no corpo, um na cadeira.
greve_cc|As máquinas caladas|Às nove, todas as máquinas pararam juntas. O silêncio foi o mais assustador.|Sentar e ouvir|t9 cx-6|Eram quatro pedidos justos e um engraçado. Atenderam aos cinco.|Oferecer metade|t-2 cx-3|A outra metade ficou no ar, como linha solta.
escola_c@1|O uniforme novo da vila|A escola pobre quer uniforme, e as mães não podem pagar.|Fazer pelo custo do pano|fama8 cx-2|As mães vieram pregar os botões. Setenta mães, seiscentos botões.|Ensinar as mães a fazer|fama9|Há uma oficina na escola. Mandam os moldes de volta, melhorados.
ponto_c@2|A mão que treme|A melhor bordadeira da casa está com a mão tremendo. Escondeu por meses.|Mudar o trabalho dela para ensinar|t8 fama4 qual2|As mãos de cinco alunas não tremem.|Pagar o tratamento|cx-5 t7|Melhorou o bastante para um ponto por dia. Faz o ponto como quem reza.
sapato_c|A encomenda sem dono|Um terno azul está pronto há um ano. O cliente nunca voltou.|Pôr na vitrine com a história|fama5 mov1|Um homem entrou: "é do meu irmão". Era. Contou o resto sentado.|Vender|cx2|O comprador achou no bolso um poema. Trouxe o poema de volta.
marca_c@4|A oferta pelo nome|Uma marca grande quer comprar o nome de vocês e fazer tudo longe.|Vender|cx22 t-9 fama-4|O nome está em aeroportos. {b} passa por ele sem olhar.|Recusar|fama7 t7|Bordaram a carta de recusa. Mandaram emoldurada.
aprendiz_cc@3|O rapaz do overloque|Um rapaz quer aprender a costurar e tem vergonha de que os amigos saibam.|Dar o turno da noite|t4 hab2|Em julho, desfilou a própria jaqueta. Os amigos pediram iguais.|Pôr na máquina da janela|fama6 t3|Os amigos riram dois dias. No terceiro, pediram a barra das calças.
cem_c@5|A peça número cem mil|{a} fez as contas: hoje sai a peça cem mil. É uma ceroula.|Bordar o número e guardar|fama5 t4|Está numa moldura. As visitas nunca sabem o que dizer.|Dar ao primeiro que passar|fama6|Era o carteiro. Usa em dias importantes.
moldes_c@6|O armário da antiga dona|Achou-se no sótão uma mala de moldes de uma costureira que morou aqui antes de vocês.|Costurar um de cada|qual4 fama6|São vestidos para dançar. Ninguém mais anda igual com eles.|Procurar a família|fama7|A filha tocou no papel e reconheceu a letra: "mangas da Helena". Ela é a Helena.
cor_c@2|A cor proibida|Um cliente quer mil camisas de uma cor que {b} acha uma ofensa.|Fazer|cx8 t-1|De longe, a multidão parecia uma sobremesa. Venderam tudo.|Sugerir outro tom|cx5 qual2 fama2|Meio tom abaixo. O cliente disse que a ideia foi dele.
furto_c|As bobinas que somem|Somem linhas toda semana. Pouco. Sempre vermelhas.|Esperar para ver|t4|Era a faxineira. Bordava um manto para a procissão. Mandaram ouro também.|Trancar o armário|t-3 perda-2|O manto saiu sem uma manga. A procissão notou.
frio_c@1|O casaco número um|A prefeitura pede casacos para quem dorme na rua. Verba pequena, inverno grande.|Fazer que vire também saco de dormir|fama10 cx-2|Um homem dormiu, acordou e veio devolver. "Já passei adiante a ideia", disse. Ficou com ele.|Fazer simples, e muitos|fama7 cx1|Trezentos iguais. Na praça, parecia um time.
museu_c@7|O manequim do museu|O museu quer uma roupa de vocês para representar a cidade.|Mandar a mais simples|fama8|Uma camisa de trabalho com um remendo. É onde mais param.|Mandar a mais bonita|fama6|O vestido da capa. Tem luz própria e um guarda só para ele.
`
}));
