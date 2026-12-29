/** VIDA 74 · Construtora: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('construtora', {
lugares: `
torre|O canteiro da torre|fora predio guindaste betoneira +predio +escavadeira +obra +cones
projeto|A sala de projetos|mesao escrivaninha mapa +computador +caixas +luz +lousa
gente_c|O alojamento e a cantina|camas mesas fogao +tv +livros +vaso +bolas
stand|O estande de vendas|recepcao sofa quadro +vitrine +cafeteira +planta +crianca
bairro|Os bairros da cidade|fora casinha arvore ponte +canteiro +jardim +onibus +palco
`,
papeis: ["engenharia", "canteiros", "vendas e moradores"],
treino: "Fundações|Concreto|Segurança|Projeto|Prazos|Orçamento|Vizinhança|Instalações|Acabamento|Madeira|Terreno|Liderar canteiro",
obras: `
torre|O canteiro|grua||Comprar uma grua própria|24|O operador mora no céu das sete às cinco e sabe da vida de todos.|mov7 renda5
torre|O canteiro|rede|grua|Cobrir a torre inteira de redes|9|Um capacete caiu do nono e quicou como peixe.|qual6 t7
torre|O canteiro|fund|grua|Refazer o jeito de fundar|15|Ninguém verá. É onde mora o sossego.|qual9
torre|O concreto|usina||Montar uma usina de concreto|21|O caminhão que não chegava pertence agora a quem o esperava.|perda-7 mov4
torre|O concreto|resto|usina|Moer o entulho e reaproveitar|10|Um prédio velho sustenta hoje uma quadra de basquete.|perda-5 fama4
projeto|O projeto|vento||Estudar o sol e o vento antes de desenhar|4|Os moradores do bloco B aposentaram o ventilador.|qual7 fama4
projeto|O projeto|teste|vento|Morar uma semana no apartamento-modelo|1|O arquiteto descobriu que ninguém cabe naquele banheiro. Nem a ideia.|qual8
projeto|O projeto|madeira|vento|Aprender a construir prédios de madeira|17|Cheira a floresta no quinto andar. Um pica-pau pediu informação.|mov6 fama7
projeto|O prazo|quadro||Pôr os prazos numa parede, à vista|1|Todos viram, ao mesmo tempo, que era impossível. Mudaram a tempo.|qual4 mov4
projeto|O prazo|digital|quadro|Fazer o prédio inteiro no computador antes|12|Um cano e uma viga se encontraram na tela, e não na obra.|perda-7 qual4
gente_c|O alojamento|cama||Quartos de verdade no alojamento|9|Quatro por quarto, janela, cortina. Alguém pendurou um calendário com flores.|t11 fama3
gente_c|O alojamento|tel|cama|Um lugar quieto para ligar para casa|1|Tem uma cadeira e uma caixa de lenços que se troca toda segunda.|t9
gente_c|A cantina|comida||Contratar cozinheiros das terras de cada um|4|Às quartas, há três feijões e um tratado de paz.|t9
gente_c|A cantina|escola|comida|Abrir uma sala de aula no canteiro|5|O carpinteiro resolveu uma equação com a trena. O professor pediu a trena.|t9 fama7
gente_c|A cantina|mulher|comida|Contratar e formar mulheres para a obra|6|A melhor soldadora da torre usa brincos de solda que ela mesma fez.|fama9 mov4
stand|As vendas|verdade||Mostrar a planta sem lente grande|0|"É pequeno mesmo." Venderam em paz.|fama9 mov2
stand|As vendas|parcela|verdade|Fazer parcelas que caibam na vida|6|Um garçom pagou a última cantando. O corretor desafinou junto.|renda8 fama6
stand|As vendas|popular|parcela|Construir para quem ganha pouco|22|Dona Iraci dormiu a primeira noite no chão da sala, para ouvir a casa.|fama13 renda6
stand|Depois|chave||Voltar um ano depois a cada prédio|4|"A porta range." Lubrificaram trezentas portas e muitas relações.|fama10 qual4
stand|Depois|garante|chave|Garantir por vinte anos|8|O concorrente garante "o necessário".|fama9 mov5
bairro|O bairro|praca||Fazer uma praça antes do prédio|7|As crianças chegaram três anos antes dos moradores.|fama11 mov3
bairro|O bairro|arvore|praca|Desviar das árvores antigas|5|O prédio tem uma curva. Todos perguntam. É uma figueira.|fama9 qual2
bairro|O bairro|loja|praca|Pôr lojas e padaria no térreo|9|O síndico engordou, o prédio também, em graça.|renda8 mov4
bairro|A cidade|velho||Restaurar prédios abandonados|19|Atrás de um tapume de trinta anos havia uma escadaria esperando.|renda7 fama8
bairro|A cidade|creche|velho|Construir uma creche em cada bairro novo|11|A de baixo da torre tem o melhor barulho do canteiro.|fama12
bairro|A cidade|longe|velho|Trabalhar em outras cidades|20|Lá chamam andaime de "bailéu". Ninguém caiu por causa disso.|renda10 mov4
`,
ano: {
torre: ["No canteiro", `
Concretar uma laje inteira numa madrugada|Sessenta caminhões, uma lua, nenhum erro. Tomaram café sentados na laje.|mov6 t4
Subir a última viga|Tem os nomes de todos e um desenho de {c}, felizmente voltado para dentro.|t9 fama4
Achar água onde ninguém esperava|Uma nascente. Está no jardim do prédio, com peixes de contrato vitalício.|fama7 qual3
Parar tudo por causa do vento|A grua girou sozinha, como quem espreguiça. Fizeram bem.|qual7
Trocar de lugar com o operador da grua|{a} subiu, viu a cidade inteira e o próprio carro mal estacionado.|t5 qual2
Contar quantos degraus tem a obra|Mil cento e oito. {b} contou subindo e calou descendo.|t4
Testar a estrutura com sacos de areia|Desceu quatro milímetros e voltou. Como um aceno.|qual8
Fazer um andar em três dias|Os vizinhos piscaram e havia mais um.|mov7 t-1
Receber os filhos dos operários|"Foi meu pai que fez esse chão." Pisaram com muito cuidado.|t9 fama5
Achar uma bala de canhão na escavação|O exército veio, a história veio, a escavadeira tirou férias.|fama5 t2
Refazer um andar que ficou torto|Dois centímetros. O engenheiro assinou a demolição com a mão firme e o rosto, não.|qual8 cx-2
Pintar os tapumes com poesia|O ponto de ônibus em frente ficou mais demorado, por gosto.|fama7
Fazer um Natal no vigésimo andar, sem paredes|Uma árvore de vergalhões, acesa. Viu-se de outra cidade.|t9 fama6
Inventar um jeito de subir tijolos|Usaram uma bicicleta e o irmão de alguém.|perda-4 mov3
Medir cada coluna de novo, à mão|A oito tinha um segredo de meio centímetro. Reforçaram a oito.|qual8
Desmontar a grua|É preciso outra grua. E, para essa, outra. Ninguém explica direito o fim.|t4 qual3
`],
projeto: ["Na sala de projetos", `
Desenhar uma casa para quem nunca teve uma|Pediu só uma coisa: "que dê para fechar a porta por dentro".|fama9 qual3
Copiar uma ideia das formigas|O prédio respira pelos corredores. As formigas não cobraram.|qual7 mov3
Fazer uma planta com blocos de montar|Um menino de sete anos resolveu a garagem.|qual5 t4
Tirar uma coluna do meio da sala|Levou quarenta noites de cálculo. Agora há dança no salão.|qual7
Pôr cada janela onde há algo a ver|A do sexto dá para um ninho. Vale mais.|qual6 mov3
Visitar os prédios que vocês fizeram há dez anos|Alguém transformou a lavanderia em biblioteca. Copiaram.|qual6 fama3
Pedir que um cadeirante corrija o projeto|Quarenta e uma correções. Algumas ajudaram também mães, malas e bêbados.|qual7 fama7
Projetar o silêncio entre dois apartamentos|O do trompete e o da enfermeira se cumprimentam no elevador.|qual8
Fazer um prédio que faz sombra na praça certa|Os dominós mudaram de mesa e agradeceram.|fama6
Recusar um projeto bonito e perigoso|O arquiteto chorou, xingou, voltou com outro. Melhor.|qual7
Convidar um pedreiro de setenta anos a revisar|"Isso aqui não se consegue fazer." Tinha razão, com um lápis de carpinteiro.|qual7 t5
Desenhar uma escada em que dê vontade de subir|O elevador começou a se sentir sozinho.|qual5 fama4
Ganhar um concurso de projetos|Era uma escola redonda. Ninguém senta no fundo.|fama9 cx4
Fazer a maquete da cidade inteira|{c} pôs um boneco de si na esquina de casa, com o cachorro.|fama5 mov4
Escolher uma cor|Setenta tons, uma tarde, um "azul de quando chove". Venderam o prédio pela cor.|mov5 t2
Prever o prédio daqui a cem anos|Desenharam a ruína. Era tão bonita que ajustaram o começo.|qual6 fama3
`],
gente_c: ["No alojamento e na cantina", `
Fazer uma festa junina no canteiro|O casamento teve capacete branco e véu de tela.|t9
Pagar a passagem de todos no fim do ano|O ônibus saiu às quatro, com um berimbau na janela.|t11 cx-1
Achar o ladrão de sobremesas|Era o engenheiro de segurança. Com capacete.|t6
Fazer um campeonato de dominó|Durou nove dias. O campeão não vê, conta com os dedos.|t8
Escrever cartas para quem não sabe|Uma delas começava com "é a primeira vez que alguém escreve por mim".|t8 fama4
Trazer um médico para os olhos|Seu Jurandir assentava tijolos por fé. Agora, por óculos.|t9 qual4
Dividir uma feijoada com os vizinhos|O abaixo-assinado contra o barulho foi usado para embrulhar farofa.|fama8 t4
Deixar tocarem música na obra|Voto secreto. Venceu o brega, com folga e lágrimas.|t7
Ouvir a história de cada cicatriz|A da testa foi a prima.|t6
Montar uma barbearia aos sábados|O serralheiro tem a mão mais leve da cidade.|t7
Comemorar os cem dias sem acidente|Um bolo com cem velas quase estragou os cem dias.|qual5 t7
Pagar o velório da mãe de um servente|Foram onze, de ônibus, quatorze horas de estrada. Ficaram atrás, de boné na mão.|t11 cx-1
Fazer cinema na parede do prédio|Sessenta cadeiras de tijolo. A mocinha tem doze andares.|t8 fama5
Ensinar primeiros socorros a todos|O cozinheiro salvou um turista na praia, no domingo.|qual5 fama4
Trocar as botas de todos|Fizeram uma pilha das velhas. Havia quarenta mil quilômetros ali.|t8 qual2
Fazer um coral|Ensaiam no fosso do elevador. O oitavo andar ouve em estéreo.|t8 fama5
`],
stand: ["No estande", `
Entregar as chaves a cem famílias no mesmo dia|Um homem abriu e fechou a porta onze vezes.|fama12
Desfazer uma venda ruim para o cliente|"O senhor não vai conseguir pagar." Voltou em quatro anos, com o irmão.|fama9 cx-1
Fazer um churrasco no salão antes da mudança|Já saíram dali dois casais, um time e um inimigo.|fama6 mov3
Vender uma cobertura a quem quer horta|Tem tomates com vista para o mar.|cx7 fama3
Explicar o contrato lendo com uma régua|Na linha doze, a cliente disse "ah, não". Tiraram a linha doze.|fama8 qual2
Mostrar o prédio de noite|"E esse barulho?" "São os sapos." Fecharam negócio pelos sapos.|mov5 cx4
Dar a um casal idoso o térreo pelo preço do quinto|Ela põe biscoitos na janela. O valor dos outros subiu.|fama9
Guardar um apartamento para quem está quase|Faltavam dois mil. Chegaram, em notas de cinco, num pote.|fama9 cx2
Receber uma família de doze|Compraram dois. Fizeram uma porta entre eles, que ninguém fecha.|cx6 fama4
Tirar a música ambiente|Ouviu-se uma mulher dizer baixinho: "é aqui".|mov5
Trocar os manequins por moradores de verdade|A Dona Iraci convence qualquer um, inclusive a não comprar.|fama8 mov4
Sortear a pintura de um quarto de criança|Pediu preto, com um dinossauro. Fizeram. É lindo, para um dinossauro.|fama6
Fazer a reunião do primeiro condomínio|Votaram as regras em quarenta minutos e o cachorro, em três horas.|fama5 t2
Dizer que o prédio atrasou|Chamaram todos, mostraram a chuva, os números e a nova data. Cumpriram a nova.|fama8
Vender o último apartamento|Era o que ninguém queria: o da figueira na janela. Comprou uma botânica, tremendo.|cx7 fama5
Visitar uma casa no dia da mudança|Uma caixa dizia "não sei". Outra, "importante, acho".|fama6 t3
`],
bairro: ["Pelos bairros", `
Consertar a calçada da rua inteira|Os velhos fizeram um passeio só para testar.|fama8
Plantar uma árvore por morador|O bairro tem hoje sombra com sobrenome.|fama9
Dar nome às ruas com quem mora nelas|"Rua do Quase" venceu. Fica quase na avenida.|fama7 mov2
Ouvir os vizinhos antes do primeiro caminhão|Só pediram uma coisa: a hora da sesta de Seu Moacir.|fama8 t2
Salvar um casarão da demolição|Era de vocês o terreno e a demolição. Mudaram de ideia com a mão na parede.|fama11 cx-3
Fazer uma quadra com o que sobrou|O gol tem uma viga assinada.|fama8
Reerguer casas levadas pela enchente|Cento e vinte, mais no alto. Em cada uma, a marca da água na parede, para lembrar.|fama13 cx-3
Construir um abrigo de ônibus em cada esquina|Um deles virou sala de namoro, com tolerância da linha 12.|fama8
Levar esgoto a uma vila|Ninguém tira foto de esgoto. As mães tiraram.|fama12 cx-2
Pintar o conjunto dos anos setenta|Cada bloco escolheu. O C escolheu todas.|fama9
Tirar um muro entre dois bairros|Ficou um pedaço, com um banco de cada lado.|fama10
Devolver um terreno à prefeitura para virar parque|Os sócios engoliram seco. Correm lá, hoje, de manhã.|fama11
Fazer um mapa das goteiras da cidade|Trezentas. Consertaram quarenta por mês, por conta própria e teimosia.|fama9 cx-1
Mostrar às crianças como nasce uma rua|Uma delas quis saber para onde a rua ia antes.|fama6
Ligar dois morros com uma passarela|Os namorados passaram a se atrasar por outro motivo.|fama10 mov2
Consertar o relógio da torre|Estava parado às 4h20 desde o casamento de alguém importante.|fama7
`]
},
tarefas: `
Pedir que {n} acalme a vizinha do 302|Trocaram receitas e horários de britadeira.|fama7
Pedir que {n} ache onde a laje pinga|Dormiu lá, embaixo, com um balde e uma lanterna. Pingou às quatro.|qual7
Pedir que {n} suba na grua com o fiscal|O fiscal assinou lá em cima. Queria muito descer.|qual4 fama2
Pedir que {n} compre aço antes que suba|Subiu na sexta. Compraram na quinta.|perda-6
Pedir que {n} desenhe um banheiro em que se caiba|Usou o próprio corpo e uma caixa de geladeira.|qual7
Pedir que {n} entregue as chaves a Dona Iraci|Ficou para o café, na primeira xícara da casa.|fama8
Pedir que {n} conte ao banco que atrasou|Levou a verdade e um gráfico de chuva.|cx6
Pedir que {n} forme a turma de soldadoras|Doze faíscas novas.|t6 mov3
Pedir que {n} negocie com o dono do último terreno|Seu Moacir não vende. Desenharam o prédio em volta dele.|fama8 qual2
Pedir que {n} confira cada parafuso do andaime|Quatro mil. O 3.912 valeu a semana.|qual8
Pedir que {n} organize o café da concretagem|Duzentos copos às três da manhã, e nenhum frio.|t7
Pedir que {n} ache um uso para o telhado|Horta, varal e observatório de vizinhos.|mov5 qual2
Pedir que {n} responda à carta de reclamação|Respondeu com um encanador.|fama7
Pedir que {n} meça a sombra do prédio|Cobre a escola das dez às onze. Giraram o prédio seis graus.|fama7 qual3
Pedir que {n} faça a obra andar na chuva|Pôs um telhado sobre o telhado.|mov6 t2
Pedir que {n} fale com os moradores do conjunto|Voltou com nove pedidos e um gato.|fama6 t2
Pedir que {n} escolha a pedra da entrada|Uma com um fóssil. As crianças o acharam no primeiro dia.|qual5 fama3
Pedir que {n} ensine a ler a planta|"Isto é uma porta. Isto é uma parede. Isto é uma briga."|t5 hab1
Pedir que {n} salve a figueira|Conversou com o trator.|fama8
Pedir que {n} durma no apartamento pronto|Ouviu um cano cantar. Consertaram. Dormiu até as onze.|eu8 qual3
`,
personas: `
Enxerga o prédio de pé quando só há barro|Descreve a vista do décimo oitavo parado, no meio de um buraco.|Bate palmas duas vezes antes de uma concretagem.|Tem barro de cada obra em potinhos.|Quer construir um hospital.|Pegar a obra do hospital, com pouco lucro|8|fama14 qual5 eu24|No dia da inauguração, nasceu o primeiro bebê no quarto que {n} tinha descrito dentro do buraco.
Cuida para que ninguém caia|Olha para cima quando todos olham para a frente.|Sabe o nome da mãe de cada operário. Usa-o nas broncas.|Perdeu um amigo numa obra, antes daqui.|Quer uma escola de segurança com o nome do amigo.|Construir a escola|10|qual8 t8 eu24|A primeira turma saiu com cento e dez pessoas. Todas voltaram para casa. É a única estatística que {n} aceita.
Vende sem vender|Leva o cliente à janela e se cala.|Já convenceu um milionário a comprar menor.|Conhece os elevadores pelo humor.|Quer cuidar das famílias depois das chaves.|Criar a equipe dos primeiros cem dias|4|fama12 mov3 eu20|Ensinam a usar o registro, a conhecer o vizinho e a escolher o canto do sofá. O registro é o mais fácil.
Construiu casas a vida toda e nunca teve uma|Mora de aluguel com vista para nove prédios seus.|Sabe quem vive em cada andar.|Põe sempre a mão na parede ao sair, por costume.|Quer uma casa no bairro que levantou.|Vender uma a preço de custo|9|t9 fama5 eu38|Demorou uma semana para pendurar o primeiro quadro: tinha pena da parede.
Discute com arquitetos e vence|"Bonito. Quem limpa?"|Tem uma trena no bolso do pijama.|Refez um palácio porque a cozinha era longe da mesa.|Quer projetar um conjunto popular lindo.|Entregar o projeto|3|fama13 qual6 eu22|Tem varandas, sombra e uma escada em que se conversa. Vieram revistas de fora e não acreditaram no preço.
Fala com máquinas grandes baixinho|A escavadeira obedece. O marido da vizinha, não.|Tira um ovo do chão com a caçamba, sem quebrar.|Já desenterrou um piano, inteiro.|Quer formar operadoras jovens.|Abrir a turma|4|mov5 fama9 eu20|A primeira prova é o ovo. Comeram muita omelete antes da formatura.
`,
papo: `
Disse que uma cidade é uma obra que ninguém vai entregar nunca.
Contou que, de noite, conta as janelas acesas de um prédio que fez.
Acha que a pior invenção foi o banheiro sem janela.
Perguntou qual é a sua parede preferida na vida.
Fala do primeiro morador de cada prédio como quem fala de um filho mais velho.
Diz que o concreto guarda o dia em que foi feito. "Este aqui foi feito num dia triste. Escuta."
`,
sit: `
rachad|A rachadura no doze|Apareceu uma rachadura no décimo segundo andar de um prédio já entregue. São sessenta famílias.|Tirar todos hoje, com hotel pago|qual7 fama11 cx-8|Era grave. Consertaram em cinco meses. Voltaram todos, e o hotel mandou flores ao prédio.|Passar a noite medindo|qual6 t-2|Às quatro, a rachadura andou um fio. Às quatro e dez, batiam de porta em porta, de pijama também.
favela|O terreno ocupado|O terreno do seu melhor projeto tem trezentas famílias morando. O juiz autorizou tirá-las.|Construir com elas, ali|fama14 cx-6|Metade do projeto virou casa para quem já estava. A outra metade paga. Dividem a praça e o som de sábado.|Não usar a ordem e negociar|fama9 cx-3 mov-1|Foram dois anos. O bairro novo delas ficou pronto antes da sua torre. Convidaram vocês para a festa.
propina_c|A maleta do secretário|Para a licença sair, falta "uma atenção" ao secretário. Ele gosta de relógios.|Mandar um despertador e avisar a justiça|fama10 t5|Acordou às seis, com a polícia. O relógio foi anexado aos autos, tocando.|Esperar pela fila normal|qual3 cx-4 fama4|Onze meses. Saiu limpa e com um pedido de desculpas do estagiário.
operario|O homem que caiu|Um operário caiu do sexto andar. Está vivo. A família está vindo de longe, de ônibus.|Estar na rodoviária quando chegarem|t11 fama6 cx-4|Ele voltou a andar em março. Trabalha na segurança: ninguém passa sem o cinto. Ninguém.|Parar todas as obras por uma semana|qual8 t8 cx-6|Acharam dezenove coisas que iam derrubar alguém. Fizeram uma lista com nomes que nunca serão usados.
moacir>moacir2:5|Seu Moacir não vende|Seu Moacir tem uma casinha amarela no meio do terreno. Ofereceram milhões. "E eu vou pôr a rede onde?"|Construir em volta|fama12 qual3|São duas torres e, no meio, uma casa amarela, uma rede e uma mangueira. É o cartão-postal.|Oferecer o térreo com quintal|fama7 cx-2|Foi ver a obra todo dia por um ano. Aceitou quando a rede coube.
<moacir2|A casa amarela|Seu Moacir morreu na rede, numa tarde de vento bom. Deixou a casa "para quem quiser descansar".|Fazer dela a sala de todos|fama12 t4|Tem quatro redes. Silêncio das duas às quatro, por respeito e por sono.|Manter tudo como estava|fama9|A mangueira continua derrubando mangas nos dois condomínios, sem ata.
tremor_c|A terra tremeu|A terra tremeu por onze segundos. Na cidade caíram prédios. Os seus?|Correr a todos, a pé|qual7 fama10|Trinta e quatro prédios, todos de pé. Numa sala, só um vaso tinha caído. {b} varreu os cacos.|Mandar as máquinas para onde caiu|fama14 cx-4 t3|Tiraram dezesseis pessoas vivas em três dias. A escavadeira do ovo tirou duas.
areia_c|A areia do mar|Um engenheiro descobriu: a areia que compraram veio do mar. Tem sal. Em vinte anos, o ferro vai sumir.|Demolir os quatro andares feitos com ela|qual9 fama8 cx-9|A cidade inteira ouviu cair o que ainda estava em pé. Venderam os outros prédios em um mês.|Retirar e reforçar coluna por coluna|qual6 cx-6 t-2|Demorou mais que demolir. Cada coluna tem hoje um número e um padrinho.
rico_co|A torre mais alta do mundo|Um príncipe quer a torre mais alta do mundo. Só por um ano; depois alguém faz outra.|Fazer|cx14 fama8 t-4|Do alto, vê-se a curva da Terra e, ao lado, a obra da próxima.|Propor a mais bonita|fama9 qual5 cx5|Ficou da altura de uma palmeira grande. O príncipe se muda para lá quando está triste.
sombra_c|A escola sem sol|A torre nova vai tirar o sol do pátio da escola. As crianças fizeram um cartaz: "deixa um pouco".|Baixar seis andares|fama13 cx-5|O sol entra às dez e quinze. A escola fez uma festa às dez e quinze.|Abrir um vão no meio do prédio|qual7 fama9 cx-3|O sol passa pelo vão como quem passa por uma porta. Os fotógrafos esperam.
crise_c|Ninguém compra|O país parou de comprar casa. Há onze torres pela metade e o vento passa por elas.|Alugar o que está pronto|cx5 renda5 fama4|Encheu-se de gente jovem com pouca mobília. Muitos compraram, depois.|Parar três e terminar oito|qual4 t-2 cx-2|As três têm agora nomes: Fé, Quase e Paciência. Terminaram Paciência primeiro.
fantasma|A família do prédio velho|No prédio abandonado que vocês compraram mora uma família, no sétimo andar, com cortinas e um gerânio.|Restaurar com eles dentro|fama11 qual3|Mudaram-se do sétimo para o segundo, depois para o sétimo de novo. O gerânio ficou o tempo todo na janela.|Dar trabalho e casa em outra obra|fama8 t3|Ele é porteiro. Ela plantou gerânios em doze prédios.
arquiteta_c|A maquete da menina|Uma menina de rua vem todo dia ver a obra. Faz uma maquete com lixo, na calçada. É melhor que a de vocês.|Trazê-la para a sala de projetos, depois da escola|fama10 qual3|Pediu cola, estilete e silêncio. Achou um erro na escada.|Construir o que ela fez|fama12 cx-4|É a biblioteca do bairro. Ninguém acredita quando contam. Ela conta.
metro_c@1|O buraco do vizinho|A obra ao lado, de um concorrente, abriu um buraco embaixo do seu prédio. Ele diz que não foi.|Consertar já e brigar depois|qual7 fama6 cx-4|O prédio não mexeu um milímetro. O concorrente, no tribunal, mexeu muito.|Chamar a imprensa e o Ministério Público|fama7 qual2|Pararam a obra dele. Ele veio, sem gravata, pedir ajuda. Ajudaram.
prazo_c@1|A inauguração do ministro|O ministro quer inaugurar no dia 7. O prédio fica pronto no dia 30.|Dizer que é no dia 30|qual6 fama6|No dia 7, o ministro inaugurou uma ponte sem rio. No dia 30, choveu, e nada pingou.|Abrir só a praça|fama6 mov3|Cortou a fita da praça e foi molhado pelo chafariz, que estava prontíssimo.
airbnb@2|O prédio sem vizinhos|Investidores compraram quase todo o seu prédio novo para turistas. Dona Iraci diz que só cruza com malas.|Limitar isso nos próximos|fama8 cx-2|Os corredores voltaram a cheirar a almoço.|Criar um andar só para visitantes|cx5 mov3|As malas têm elevador próprio. Dona Iraci desce às vezes para ver de onde são.
impres_c@3|A casa em dois dias|Uma impressora gigante faz uma casa em dois dias. O sindicato está no portão e o futuro, dentro.|Usar nas vilas sem casa e formar os operários|fama10 mov6 cx-8|Quem assentava tijolo guia a máquina. As janelas continuam sendo postas à mão, com assobio.|Esperar os outros errarem primeiro|qual4 t4|Erraram. A primeira derreteu na chuva. A de vocês, dois anos depois, não.
clima_c@3|O prédio e o mar|O mar subiu. O condomínio de luxo que fizeram na praia tem peixes na garagem.|Recuar a praia e perder um bloco|fama10 cx-9 qual4|Plantaram mangue no lugar. O bloco virou lembrança e o mangue, defesa.|Avisar todos e parar de construir ali|fama8 cx-4|Os corretores de outras empresas continuam. Vendem agora "vista para dentro do mar".
grua_c@2|O homem da grua|O operador da grua vai se aposentar. Passou trinta anos lá em cima e tem medo do chão.|Uma última subida, com a família|t10 fama4|O neto apontou tudo: "e aquele?" "Meu." "E aquele?" "Meu também."|Convidá-lo a ensinar no solo|t7 qual5|Sentou os alunos no alto de um caixote. "Primeiro, respeitem o vento."
memoria_c@2|A parede que fala|Na reforma do casarão, atrás do papel de parede, há recados de cem anos: "Luísa, espero na estação".|Deixar à vista, com vidro|fama9 mov3|As pessoas passaram a deixar recados embaixo. Um deles diz: "eu também".|Procurar a família de Luísa|fama8|A bisneta leu e riu: "ele esperou nove dias. Ela foi no décimo."
socio_c@4|O rival à beira da falência|O maior rival quebrou e deixou oitocentas famílias com contrato e sem casa.|Terminar as casas deles|fama15 cx-8 mov4|Uma mulher beijou a parede. O rival, que hoje dá aulas, mandou uma carta de uma linha.|Terminar as mais adiantadas e brigar pelo resto|fama10 cx-4|O governo pagou a outra metade, depois de oitocentas pessoas sentarem no ministério.
figueira@5|A figueira doente|A figueira que entortou o prédio está doente. Seis engenheiros dizem que agora dava para endireitar tudo.|Chamar quem cuide dela|fama9 cx-1|A botânica do último apartamento cuidou por dois anos. Brotou em agosto. O prédio continua torto e orgulhoso.|Guardar sementes|fama7 qual2|Há filhas dela em trinta canteiros. A velha ouve as notícias pelo vento.
queda_co@6|Vinte anos de garantia|Venceu a garantia de vinte anos do primeiro prédio. O síndico telefona: quer mostrar uma coisa.|Ir com a equipe daquela época|t9 fama8|Não havia defeito. Havia um bolo. Vinte velas e sessenta famílias.|Dar mais vinte|fama11 cx-3|"Por quê?", perguntou o síndico. "Porque sim", disse {a}. Foi a melhor propaganda do ano.
iraci@5|A primeira noite no chão|Dona Iraci, que dormiu no chão para ouvir a casa, ligou: vendeu bolos por anos e quer comprar o apartamento ao lado, para a filha.|Entregar a chave à filha com ela|fama9 cx4|Dormiram as duas no chão da sala nova. "Escuta", disse Dona Iraci.|Derrubar a parede entre os dois|fama8 qual2 cx3|{c} fez o primeiro furo. Do outro lado apareceu um olho, rindo.
demol@7|O fim de uma torre|Uma torre antiga da casa vai abaixo: a cidade quer um parque ali. Foi a primeira de vocês.|Demolir à mão, reaproveitando tudo|fama10 cx-3|As portas estão em quarenta casas. O elevador virou um bar muito pequeno.|Chamar os antigos moradores|fama11|Cada um tirou um tijolo. Um senhor levou o número do apartamento e o pôs na mesa de cabeceira.
muro_c@1|O condomínio com muro|Os compradores ricos querem um muro de seis metros e que tirem dali o ponto de ônibus.|Vender sem muro ou não vender|fama10 cx-3|Vieram outros compradores. O ponto de ônibus tem um teto bonito, e gente dos dois lados.|Pôr uma cerca viva e manter o ponto|fama5 cx3|As trepadeiras têm flores de um lado e frutas do outro. As crianças descobriram o buraco em uma semana.
`
}));
