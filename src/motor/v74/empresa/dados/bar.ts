/** VIDA 74 · Bar: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('bar', {
lugares: `
balcao|Balcão|balcao garrafas chopeira +garrafas +luz +sino +cadeiras
mesas|Mesas|mesas cadeiras quadro +mesao +luz +varal +tv
fundos|Fundos|sinuca caixas alvo +piano +radio +cadeiras +trofeu
palco|Palquinho|palco microfone cartaz +bateria +piano +refletor +mesadesom
rua|Calçada|fachada poste +mesas +barraca +banco +bicicleta
`,
papeis: ["copos", "cozinha", "salão"],
treino: "Chope no ponto|Coquetéis|Petiscos|Lidar com bêbado|Contas de cabeça|Som|Vinhos|Fechar a casa|Memória de rosto|Cervejas|Limpar rápido|Contar piada",
obras: `
balcao|O balcão|tampo||Trocar o tampo do balcão|8|O antigo tinha nomes riscados. Serraram em pedaços e devolveram a cada nome.|fama5
balcao|O balcão|apoio|tampo|Pôr um apoio para os pés|2|As conversas passaram a durar vinte minutos a mais.|mov3
balcao|O balcão|gancho|tampo|Pôr ganchos para bolsas|1|"Quem pensou nisso?", perguntou uma cliente, quase emocionada.|mov2 fama2
balcao|O chope|torneira||Trocar a chopeira|11|A espuma agora tem dois dedos, como na lei e nos sonhos.|qual4
balcao|O chope|segunda|torneira|Servir um chope diferente por mês|6|O de outubro tinha abóbora. Foi perdoado.|mov4 qual1
balcao|As garrafas|espelho||Pôr um espelho atrás das garrafas|5|Parece que há o dobro. Os clientes também parecem.|fama3 mov1
balcao|As garrafas|cachaca|espelho|Juntar cem cachaças|9|A 73 não tem rótulo. Ninguém que provou soube explicar.|fama5 mov2
mesas|As mesas|firme||Nivelar as mesas|1|Os porta-copos perderam o emprego.|qual2
mesas|As mesas|canto|firme|Fazer um canto de sofás|7|Ali já terminaram quatro namoros e começaram cinco.|mov4
mesas|As luzes|baixa||Baixar as luzes|3|Todo mundo ficou mais interessante uns dez por cento.|mov3
mesas|As luzes|vela|baixa|Pôr velas às terças|1|A terça era o pior dia. Agora é preciso reservar a terça.|mov3 fama2
mesas|O som|abafa||Forrar o teto contra o barulho|10|As pessoas pararam de gritar e começaram a ouvir. Foi um choque.|mov4 fama2
fundos|A sinuca|pano||Trocar o pano da sinuca|4|O antigo tinha um rasgo com nome e sobrenome.|mov3
fundos|A sinuca|torneio|pano|Pendurar um quadro de campeões|1|O mesmo nome, sete vezes. O oitavo é da mulher dele.|fama4 mov1
fundos|A cozinha|chapa||Pôr uma cozinha de verdade|14|O torresmo tem um clube. O clube tem estatuto.|mov6 renda4
fundos|A cozinha|caldo|chapa|Servir caldo depois da meia-noite|3|Salva vidas às duas da manhã.|mov4 fama3
fundos|Os banheiros|limpo||Reformar os banheiros|9|Tiram fotos lá dentro. Vocês não entendem, mas agradecem.|qual3 fama4
palco|O palco|tablado||Fazer um tablado|5|Tem vinte centímetros. Quem sobe cresce um metro.|fama4 mov2
palco|O palco|piano|tablado|Comprar um piano usado|9|Falta uma tecla. As músicas desviam.|fama5 mov2
palco|O palco|som|tablado|Comprar um som decente|12|Pela primeira vez, entenderam a letra. Era triste.|qual3 mov2
palco|O palco|cortina|tablado|Pôr uma cortina vermelha|3|Tudo o que sai de trás dela é aplaudido.|fama4
rua|A calçada|mesinha||Pôr mesas na calçada|6|O poste foi adotado por um grupo de advogados.|mesas4 mov2
rua|A calçada|toldo|mesinha|Pôr um toldo|7|Chove, e ninguém vai embora. Era a ideia.|mov4
rua|A calçada|vizinho|mesinha|Fazer um acordo com a vizinhança|3|Silêncio às onze. A vizinha do segundo andar fiscaliza de camisola.|fama6
rua|A fachada|neon||Pôr um letreiro aceso|8|Uma mariposa enorme mora ali. Tem nome.|mov4 fama2
rua|A fachada|taxi|neon|Combinar com os táxis da rua|2|Ninguém dirige. Um taxista já sabe onde moram todos.|fama7
`,
ano: {
balcao: ["Uma noite no balcão", `
Inventar uma bebida com o nome do bar|É azul. Não devia ser.|mov4 fama1
Servir só o que o cliente não conhece|Um homem descobriu, aos sessenta, que gosta de gim.|mov3 fama2
Fazer a noite do conselho grátis|{a} mandou cinco pessoas ligarem para as mães. Três ligaram dali.|fama5
Apagar todas as contas penduradas|Voltaram dezesseis sumidos, com sede e gratidão.|fama7 cx-3
Convidar um bartender de fora|Joga garrafas para o alto. Pegou quase todas.|fama4 cx-1
Fazer coquetéis sem álcool|O de maracujá ganhou do de verdade. Ninguém comenta.|mov4 fama3
Contar a última piada antes de fechar|Era ruim. Pediram outra, para não ir embora com aquela.|t3 fama1
Servir no copo que a pessoa trouxer|Um trouxe um vaso. Era aniversário dele.|fama4
Fazer uma aposta com moedas no copo|O copo transbordou na quadragésima segunda. Um engenheiro chorou.|cx3
Dar o primeiro chope a quem se mudou|Uma moça chegou sem conhecer ninguém. Saiu com quatro convites.|fama5
Pôr um livro de confissões|"Fui eu que quebrei o abajur." Faltava o abajur.|fama4
Fazer uma noite de vinhos baratos e bons|Um dos nove era vinagre. Venceu.|mov3 cx2
Esquecer o relógio de propósito|Fecharam às cinco, achando que era uma.|cx5 t-1
Só servir o que cabe num dedal|Provaram trinta coisas. Ninguém ficou mal. Quase.|mov3 fama2
Deixar os clientes criarem o cardápio|Um deles pôs "abraço". Vendeu onze.|fama6
Guardar uma garrafa para daqui a dez anos|Assinaram o rótulo. A garrafa mudou de prateleira duas vezes; ninguém respira perto.|fama4 t2
`],
mesas: ["Entre as mesas", `
Juntar mesas de estranhos|A mesa sete viajou junta em julho.|fama6
Fazer uma noite de perguntas e respostas|A final foi sobre capitais. Brigaram pela Austrália.|mov5
Fazer uma noite de solteiros|Vieram trinta. Dois eram casados, entre si, e se divertiram muito.|cx5 fama2
Receber os funcionários de outros bares|Às segundas. São os clientes mais educados do mundo.|fama5 mov1
Fazer uma mesa do silêncio|Quatro pessoas bebem e leem. Uma suspira.|fama4
Fazer o velório alegre de um freguês|Beberam o que ele bebia. Pagaram a conta dele, a de sempre.|fama7
Servir petisco conforme a tristeza|Desilusão leva queijo. Demissão, torresmo.|mov3 fama2
Pôr um violão para quem quiser|Nem todos deviam ter querido.|mov2 fama1
Fazer uma noite de leitura de cartas antigas|Uma foi escrita a três quadras dali, em outro século.|fama5
Trocar os guardanapos por folhas de caderno|Voltaram onze poemas, um contrato e uma planta de casa.|fama4
Fazer um jantar para vinte desconhecidos|No fim, trocaram receitas e um cachorro.|cx4 fama3
Comemorar divórcios com bolo|O bolo é partido ao meio, com régua.|fama4 cx2
Deixar um casal casar na mesa em que brigou|O juiz de paz pediu uma porção.|fama6
Fazer uma noite de máscaras|O contador dançou. Só souberam na segunda.|mov4 fama2
Receber a turma da escola, trinta anos depois|Pediram as mesmas músicas e bem menos bebida.|cx6
Dar um chocolate a quem bebe água entre os copos|Ficaram inteiros até o fim. Venderam mais e melhor.|fama5 mov1
`],
fundos: ["Nos fundos", `
Fazer um torneio de sinuca|A final foi às quatro da manhã, por uma bola, com reza.|cx5 fama2
Fazer uma feijoada no sábado|Durou até domingo. O sábado, digo.|cx7
Ensinar a cozinhar o torresmo|{b} contou quase tudo.|fama3 t2
Fazer um campeonato de dardos|O quadro ao lado do alvo é um colador agora.|mov3
Abrir a adega para uma visita|Eram três degraus. Fizeram parecer trinta.|fama3 cx1
Pôr um fliperama velho|As iniciais "ZEZ" lideram desde que chegou. Ninguém é ZEZ.|cx4
Fazer uma noite de truco|Ouviram os gritos na delegacia. O delegado veio jogar.|mov4 fama1
Assar um porco no quintal|O vizinho reclamou da fumaça e foi convidado. Parou de reclamar.|cx6 t2
Fazer uma oficina de cerveja|Fizeram quarenta litros. Doze eram cerveja.|fama4 cx1
Guardar um armário para cada freguês antigo|Um guarda uma camisa limpa. Outro, um dente.|fama5
Montar uma mesa de futebol de botão|Um juiz de verdade apita de graça.|mov3 fama2
Fazer uma feira de discos usados|Um homem comprou de volta o disco que vendeu por amor.|fama4 cx2
Trocar o óleo por forno|O bolinho emagreceu. Ficou bom assim mesmo.|qual3
Fazer uma briga de travesseiros à meia-noite|Penas até julho.|fama4 t3
Emprestar os fundos para um ensaio de teatro|A peça é ruim. O bar cheio nos ensaios, nem tanto.|mov2 fama3
Contar histórias de fantasma|A luz caiu na hora certa. Não foi combinado.|fama4
`],
palco: ["No palquinho", `
Abrir o microfone a quem quiser|O terceiro era ruim. O sétimo calou o bar.|fama5 mov2
Contratar um trio de jazz|O contrabaixo não passou na porta. Tocou da calçada.|fama4 cx-1 mov2
Fazer uma roda de samba|O bar ficou pequeno às nove e enorme às onze.|cx6 fama3
Fazer a noite do cantor desafinado|Ganhou uma dentista. Aplausos de alívio e de amor.|mov4 fama2
Ler poesia com uma bateria atrás|Funcionou com três poetas. O quarto brigou com o prato.|fama4
Trazer um comediante|Zombou da mesa dois. A mesa dois não parou de rir até sexta.|mov3 fama2
Fazer um show só de músicas tristes|Ninguém foi embora. Pediram mais lenços que cerveja.|fama5 cx2
Convidar a banda da escola|Os pais ocuparam tudo e beberam refrigerante.|fama4 cx1
Dar o palco a {b} por uma música|Ninguém sabia. {b} também não.|t6 fama3
Fazer um baile de carnaval fora de época|Choveu confete em agosto. Ainda se acha um pouco.|cx7 fama2
Receber um mágico|Sumiu com o relógio de um cliente. Estava na cerveja. O relógio não anda mais.|fama4
Montar uma orquestra de copos|Quarenta copos, um dó desaparecido, bebido por engano.|fama5
Fazer um duelo de repentistas|Os insultos rimavam. Terminaram compadres.|fama5 cx2
Passar um filme mudo com piano|Alguém dublou. Ficou melhor.|fama4 mov1
Chamar o coral da igreja|Cantaram, beberam água benta por eles mesmos, e prometeram voltar.|fama4
Gravar uma noite inteira|No fundo da gravação se ouve o gelo. É a melhor parte.|fama5
`],
rua: ["O bar na rua", `
Fechar a rua para um carnaval|O bloco se chama "Já Vou". Ninguém foi.|cx8 fama3
Fazer uma corrida de garçons|{c} chegou com todos os copos e nenhuma dignidade.|fama5
Vender chope na festa da cidade|Doze barris e um prefeito de gravata molhada.|cx8
Levar os fregueses ao estádio|Um ônibus, cinquenta vozes, uma buzina que quebrou de cansaço.|fama4 cx1
Limpar a rua depois da festa|A vizinha do segundo andar mandou um bolo. Assinado.|fama6
Pintar a esquina com os vizinhos|O azul acabou no meio. Há um céu interrompido.|fama5
Fazer um arraial na calçada|O casamento na roça deu num namoro de verdade.|cx5 fama3
Montar um cinema na parede do prédio|Uma janela acendeu no meio do beijo.|fama5 mov1
Distribuir caldo aos taxistas no frio|São os melhores divulgadores da cidade.|fama4 mov2
Dar carona a quem bebeu, a noite inteira|Trinta e uma viagens. Uma para o endereço errado, muito bem recebida.|fama7 cx-1
Patrocinar a pelada dos veteranos|O segundo tempo é aqui.|mov4
Fazer uma serenata por encomenda|A moça tinha se mudado. A nova moradora gostou.|fama5 cx1
Trocar de lugar com o bar da frente por uma noite|Descobriram que o de lá tem goteira e um gato melhor.|fama4 t2
Fazer uma vaquinha para o hospital|Passaram o chapéu. O chapéu também foi doado.|fama8
Abrir no Natal para quem não tem para onde ir|Vieram catorze. Ano que vem, já marcaram.|fama8 t2
Tocar para a chuva parar|Não parou. Dançaram.|fama4 mov1
`]
},
tarefas: `
Pedir a {n} uma bebida que conserte a segunda-feira|Tem gengibre, limão e uma piada.|mov3 eu5
Pedir que {n} convença o último cliente a ir embora|Levou quarenta minutos e a história do cachorro. Os dois foram.|fama4
Pedir que {n} cuide da música|Nenhuma briga em um mês. Deve ser o bolero.|mov3
Pedir que {n} confira as garrafas|Uma evaporava mais que as outras. Era sexta, disse {n}.|perda-3
Pedir que {n} ensine o ponto do chope|A mão aprende depois do vigésimo. Beberam os dezenove.|t4 hab2
Pedir que {n} separe uma briga|Pôs-se no meio e pediu ajuda para achar uma lente de contato imaginária.|fama5
Pedir que {n} invente um petisco|É feito de sobras e de ousadia.|mov4
Pedir que {n} arrume as garrafas por história|A terceira prateleira não se conta para menores.|fama3
Pedir que {n} fique com a porta|Reconhece menor de idade pelo jeito de não olhar.|fama4 qual1
Pedir que {n} ache um cantor|Achou no ponto de ônibus. Cantava para o ônibus chegar.|fama4 mov1
Pedir que {n} ligue para quem anda sumido|"Achei que ninguém ia notar", disse um.|fama6
Pedir que {n} negocie com a cervejaria|Trouxe desconto, copos e um guarda-sol que não fecha.|cx5
Pedir que {n} faça o balanço da noite|Sobraram trinta e dois e um sapato.|cx2 perda-1
Pedir que {n} afine o piano|Agora desafina com elegância.|qual2 fama1
Pedir que {n} escute um cliente triste|Três horas. Uma conta de um café.|fama6
Pedir que {n} faça a decoração da festa|Usou só rolhas. São onze mil.|fama4
Pedir que {n} conserte o banheiro|Consertou e escreveu na parede: "de nada".|qual2 t2
Pedir que {n} organize a fila da calçada|Fez a fila cantar. Muita gente passou a vir pela fila.|mov3 fama2
Pedir que {n} esconda as chaves do carro de alguém|Devolveu às dez da manhã, com aspirina.|fama7
Pedir que {n} abra mais cedo|Descobriu os aposentados. Bebem pouco e contam muito.|mov3
`,
personas: `
Enche o copo e a conversa na mesma medida|Reconhece o cansaço pelo jeito de puxar a cadeira.|Não bebe. Nunca disse por quê, e um dia vai dizer.|Tem um pano no ombro até no domingo.|Quer servir um bar inteiro sem álcool, uma vez por mês.|Fazer a noite sem álcool|3|fama8 mov3 eu22|Encheu. No fim, {n} subiu num banco e contou por que não bebe. Ninguém mexeu no copo.
Canta enquanto lava|Lava duzentos copos por noite no ritmo da mesma música.|Quebrou três copos em um ano. Sabe a data de cada um.|Guarda cacos coloridos. Está fazendo uma janela.|Quer pôr a janela de cacos na porta.|Mandar montar a janela|4|fama7 eu26|De tarde, o chão do bar fica cheio de cores. Os primeiros clientes andam devagar para não pisar.
Conhece todas as músicas até a metade|Toca de ouvido, com um ouvido só. O outro está de folga.|Compôs um samba sobre a mesa sete. A mesa sete não sabe.|Afina o violão com a geladeira. É um si.|Quer gravar três músicas.|Pagar o estúdio|7|fama8 eu26|Tocou no rádio numa quinta de manhã. O bar abriu só para ouvir.
Fecha a casa e abre os olhos|É quem nota que alguém está bebendo para esquecer.|Leva as pessoas até a esquina e fica olhando até sumirem.|Já dormiu na cadeira do lado de um cliente, por via das dúvidas.|Quer fazer um curso de primeiros socorros.|Pagar o curso para todos|4|fama8 hab8 eu18|Usou em agosto. O senhor da mesa um está vivo e reclama do volume.
Frita como quem reza|O silêncio na cozinha é obrigatório. Só o óleo fala.|A receita do bolinho tem um ingrediente chamado "não digo".|Cheira a alho em qualquer lugar do mundo.|Quer que o bolinho dispute o concurso da cidade.|Inscrever o bolinho|3|fama9 mov4 eu22|Segundo lugar. O primeiro era de um bar que {n} foi visitar, provou e respeitou.
Lembra quem bebia o quê, há dez anos|Serviu um homem que voltou de longe sem perguntar nada. Era a bebida certa.|Tem uma memória ótima para dívidas e péssima para mágoas.|Escreve em guardanapos os nomes dos que não vêm mais.|Quer uma parede com os nomes dos antigos.|Fazer a parede|2|fama7 eu24|Um filho achou o nome do pai. Pediu o que ele pedia.
`,
papo: `
Disse que o bar é o único lugar em que ninguém pergunta o que você faz lá.
Contou que viu um homem brindar sozinho com três copos. Era por três pessoas.
Tem uma teoria sobre quem raspa o rótulo da garrafa.
Acha que a melhor hora é a do primeiro gelo caindo.
Perguntou se você ouve, à noite, a música que ficou no salão. Você ouve.
Quer que a última música do mundo seja a que toca aqui às três.
`,
sit: `
anel|O anel no copo|Alguém deixou uma aliança no fundo de um copo, e foi embora.|Guardar num vidro atrás do balcão|fama5|Há sete lá agora. Uma vez, alguém pediu a sua de volta, chorando e rindo.|Procurar o dono pela bebida|fama6|Era o do uísque sem gelo. Não quis. Quis conversar.
briga_b|A cadeira no ar|Dois irmãos quebraram três cadeiras por causa de uma herança: um relógio.|Pôr para fora e cobrar|cx2 fama1|Pagaram. Voltaram juntos na sexta, um de cada lado do bar.|Sentar no meio dos dois|fama6 t2|O relógio ficou aqui, na parede. Vêm ver as horas.
fiscal_b|O decibelímetro|A prefeitura veio medir o barulho. O aparelho apita com o silêncio.|Baixar o som e forrar uma janela|cx-4 fama4|A vizinha do segundo andar assinou embaixo.|Convidar o fiscal a ouvir a última música|fama3|Era a preferida da mãe dele. O aparelho ficou desligado até o fim.
poeta_b|O homem do caderno|Há meses um homem escreve na mesa do canto e não fala com ninguém.|Mandar um petisco sem dizer nada|fama5|O livro saiu dois anos depois. Dedicado a "quem mandou o bolinho".|Perguntar o que escreve|fama4 mov1|"Vocês." Mostrou uma página. {a} está melhor lá do que aqui.
gelo|A noite sem gelo|A máquina de gelo morreu no sábado mais quente do ano. São dez da noite.|Mandar {c} aos postos|cx-2 mov2|Voltou com quarenta sacos e um braço dormente. Teve recepção de astronauta.|Vender tudo pela metade, já|cx4 fama2|Beberam rápido, por causa da ciência.
famoso_b|A cara conhecida|Um cantor famosíssimo está na mesa do fundo e pediu sossego.|Proteger a mesa como segredo|fama5 t3|Voltou seis vezes. Na sétima, cantou, com as portas fechadas.|Fingir que acabou a luz e pedir uma música|fama7 cx2|Cantou no escuro. Ninguém prova que foi ele.
garrafa_b|A garrafa trocada|{b} achou água numa garrafa cara. Alguém da casa anda bebendo.|Falar com todos juntos|t-2 qual1|{c} levantou a mão. Está pagando a garrafa e indo a umas reuniões às terças.|Trancar as boas|perda-3 t-2|A chave ficou com {a}. O clima, com ninguém.
casal_b>casal_b2:6|O primeiro encontro|Dois desconhecidos tímidos, uma mesa, doze minutos sem uma palavra.|Mandar uma pergunta num guardanapo|fama6|"Qual foi o seu pior emprego?" Fecharam o bar com eles dentro.|Trocar a música|fama4 mov1|O pé dela começou a bater. O dele também. No mesmo tempo.
<casal_b2|A mesa quatro, de novo|O casal do guardanapo voltou. Trouxe uma criança de três anos e o guardanapo.|Emoldurar o guardanapo|fama7|A criança quis responder à pergunta. "Dormir."|Dar a mesa quatro a eles|fama6 cx-1|Não coube no carro. Voltam para visitar.
vizinha_b|A camisola do segundo andar|A vizinha desceu às duas da manhã, de camisola e chinelo, com uma lista.|Ler a lista com ela, em voz alta|fama7|Tinha razão em nove de onze. Tomou um licor na décima.|Oferecer janelas novas|cx-6 fama5|Dorme como pedra. Sente falta e abre uma fresta aos sábados.
menor|A identidade perfeita|Um rapaz de bigode ralo mostrou um documento perfeito. Perfeito demais.|Servir um suco com guarda-chuvinha|fama6|Agradeceu, vermelho. Voltou três anos depois e pediu o suco.|Chamar o pai|fama4|O pai veio, sentou e pediu dois sucos.
musico|O sanfoneiro cego|Um sanfoneiro cego pede para tocar em troca de jantar.|Contratar para as sextas|fama7 cx-2|Conhece os clientes pelo riso. Cumprimenta cada um pela nota.|Dar o jantar e o palco, uma noite|fama5|Tocou até as quatro. Deixaram no chapéu mais do que no caixa.
enchente_b|A água na canela|O rio entrou no bar. A mesa de sinuca flutua um pouco.|Abrir assim mesmo, de botas|fama8 cx3|"Hoje a cerveja vem de barco." Veio.|Salvar as garrafas|cx-3 t2|Fizeram uma fila de mãos. {b} ficou por último, com o piano nos olhos.
aposta|A aposta da casa|Um freguês quer apostar o bar inteiro numa partida de sinuca. É um tubarão conhecido.|Rir e servir outra|fama4|Ele perdeu para a dentista, por um jantar.|Apostar uma semana de chope|cx-2 fama6|{a} jogou. Errou a última de propósito, diz. O bar não acredita.
filho_b|O homem que não volta para casa|Um freguês fica até fechar todos os dias. Tem mulher e dois filhos, em casa, acordados.|Fechar a conta às oito, todo dia|fama6 cx-1|Reclamou por um mês. No segundo, trouxe as crianças num domingo, para o almoço.|Conversar|fama5|Tinha perdido o emprego e não contado. Contou naquela noite.
taca|A final na parede|A televisão pifou aos quarenta do segundo tempo. O bar tem cento e vinte pessoas.|Pôr o rádio no alto-falante|fama7|Ouviram o gol de olhos fechados. Foi o gol mais bonito que nunca viram.|Correr até o vizinho com uma antena|fama5 cx-1|Viram o final pela janela dele, sessenta em cada calçada.
chef_b|O crítico disfarçado|Alguém com caderninho e sobrancelha pediu um de cada petisco.|Caprichar em segredo|qual3 fama5|Era um crítico. "Cheguei por dever, fiquei por torresmo."|Servir como sempre|fama6|Elogiou justamente que ninguém se importou com ele.
cerveja_casa@2|A panela de {b}|{b} fez cerveja em casa e trouxe uma garrafa. Treme como quem espera um parto.|Pôr na torneira|renda5 t5 fama3|Chama-se "Primeira". A segunda também se chama "Primeira".|Provar com sinceridade|t4 qual1|"Tem gosto de sapato limpo." Voltou em um mês. Sem sapato.
centenario@5|O banco do Seu Aldo|Seu Aldo, que senta no mesmo banco desde o primeiro dia, não apareceu hoje.|Ir até a casa dele|fama7|Estava com gripe e vergonha. Levaram caldo e o banco.|Deixar o banco vazio|fama5 t3|Voltou na quinta. Encontrou um cartão de "reservado" e fingiu que era poeira no olho.
oferta_b@4|O prédio novo|Uma construtora quer a esquina. Dá para comprar três bares com o que oferecem.|Recusar|fama9 t4|O prédio subiu em volta. O bar é a parte baixa e acesa.|Pedir que o bar fique no térreo|cx14 fama-1|Ficou. Com porta de vidro e um cheiro de novo que levou anos para sair.
sucessor@6|O filho do bêbado|O filho de um antigo freguês pede emprego. O pai morreu disso. O menino sabe.|Contratar para o salão|t5 fama4|É o que melhor percebe quando parar de servir.|Conversar antes|fama5|"Quero estar do outro lado do balcão." Entenderam.
disco_b@3|A gravação daquela noite|Uma gravadora quer a gravação da noite em que o piano perdeu a tecla.|Liberar, com o nome do bar|fama8 cx5|Na faixa quatro se ouve {c} pedindo licença.|Guardar só para a casa|t5 fama2|Tocam uma vez por ano, de luz apagada.
incendio_b|A vela da terça|Uma vela pegou na cortina. Foi rápido. Doze pessoas, três jarras, um balde de gelo.|Trocar as velas por luminárias|cx-3 qual2|A terça continuou. Ninguém ficou menos bonito.|Ter extintores e manter as velas|cx-2 fama3|{b} fez o curso. Olha para as velas como para um cachorro bravo.
politico_b|A sala dos fundos|Um deputado quer os fundos toda quarta. Sem nomes, sem nota, pagando o dobro.|Recusar|fama5 t3|Saiu no jornal que faziam em outro lugar. Vocês leram em voz alta.|Aceitar por um mês|cx9 fama-5|Fumaça, sussurros, gorjetas ótimas. {a} não quis mais as quartas.
parede_b@7|O copo do primeiro dia|Acharam o copo em que vocês brindaram no dia da abertura. Está lascado.|Brindar com ele outra vez|t8|Passou de mão em mão, pelo lado que não corta.|Pôr no alto, com a data|fama5 t3|Quem pergunta ganha a história. Quem ouve a história pede outra rodada.
doente_b|O fígado de Seu Tião|O médico proibiu Seu Tião de beber. Ele vem mesmo assim, por causa das pessoas.|Criar um copo especial só dele|fama7|Tem gelo, limão e cor de pecado. Ninguém mais sabe que é chá.|Mudar a mesa dele para perto da cozinha|fama5 t2|Descasca alho, dá palpite e engordou quatro quilos.
`
}));
