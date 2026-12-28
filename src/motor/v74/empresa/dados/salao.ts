/** VIDA 74 · Salão de beleza: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('salao', {
lugares: `
cadeiras|Cadeiras|salao espelho espelho +salao +secador +luz +prateleirinha
lavatorio|Lavatório|lavatorio prateleira +lavatorio +planta +relogio
cor|Mesa de cor|bancada prateleirinha +remedios +microscopio +lousa +vaso
espera|Espera|recepcao sofa semana +cafeteira +livros +aquario +radio
rua|Rua|casinha poste +banco +canteiro +barraca +arvore
`,
papeis: ["cabelo", "unhas", "recepção"],
treino: "Corte|Cor|Penteado de festa|Cachos|Barba|Unhas|Maquiagem|Ouvir sem interromper|Agenda|Alergias|Tranças|Lavar sem molhar a gola",
obras: `
cadeiras|As cadeiras|hidra||Trocar as cadeiras que descem sozinhas|9|Uma cliente desceu no meio da franja. Foi a última franja torta.|qual3
cadeiras|As cadeiras|quarta|hidra|Pôr mais uma cadeira|8|Ficou para quem só quer aparar e conversar. Está sempre ocupada.|mov4 mesas2
cadeiras|Os espelhos|luzes||Pôr luz em volta dos espelhos|5|Todos se acham parecidos com alguém famoso. Ninguém diz com quem.|mov3 fama2
cadeiras|Os espelhos|tras|luzes|Pôr um espelho para ver a nuca|2|Muita gente conheceu a própria nuca neste ano.|qual2
cadeiras|Os espelhos|coberto|luzes|Ter um espelho que se cobre|1|Para dias em que a pessoa não quer se ver. É mais usado do que parece.|fama6
lavatorio|A água|quente||Consertar a água quente|6|O grito das nove horas acabou. Fazia falta como alarme.|qual3
lavatorio|A água|pescoco|quente|Trocar as bacias que doem no pescoço|10|Agora dormem. Uma roncou, e a fila esperou.|qual2 mov2
lavatorio|O teto|ceu||Pintar o teto acima das bacias|3|Há um céu com nove andorinhas. Uma tem o corte da casa.|fama5
lavatorio|O teto|musica|ceu|Pôr música só para quem lava|2|Uma senhora pediu a mesma canção por dois anos.|mov2
lavatorio|As toalhas|branca||Comprar toalhas novas|3|As antigas tinham histórias. Principalmente de tinta.|qual1 fama1
lavatorio|As toalhas|lavanderia|branca|Fazer uma lavanderia nos fundos|11|O varal virou ponto de encontro da equipe.|renda5 t3
cor|As tintas|armario||Arrumar as tintas por tom|2|Havia onze castanhos. Três eram o mesmo, com nomes ambiciosos.|perda-3
cor|As tintas|receita|armario|Guardar a fórmula de cada cliente|2|A ficha de uma delas tem oito cores e um pedido de desculpas.|qual4
cor|As tintas|natural|armario|Trazer tintas de planta|7|O salão cheira a chá. Há quem peça uma xícara.|fama4 mov2
cor|A bancada|exaustor||Pôr uma janela na mesa de cor|6|A primeira coisa que entrou foi um gato. Ficou de fiscal.|t5 qual1
cor|A bancada|peruca|exaustor|Fazer perucas para quem perdeu o cabelo|9|A primeira saiu andando devagar e voltou para dar um abraço.|fama10
espera|A espera|sofa||Trocar o sofá|5|O antigo guardava sete grampos, um brinco e um dente de leite.|mov2
espera|A espera|cafe|sofa|Servir café passado na hora|2|O café atrasa os cortes. Ninguém reclama do atraso.|mov3
espera|A espera|crianca|sofa|Fazer um canto para as crianças|4|O cavalinho de pau tem um corte moderno. Ninguém confessou.|mov4
espera|O caderno|agenda||Organizar a agenda em cadernos por cor|1|Vermelho é "chega atrasada". O vermelho acabou primeiro.|qual2 mov1
espera|O caderno|lembrete|agenda|Avisar as clientes na véspera|2|Uma agradeceu: tinha esquecido o próprio casamento.|mov4
rua|A frente|toldo||Pôr um toldo listrado|4|A chuva passou a trazer clientes que não sabiam que queriam cortar.|mov3
rua|A frente|vitrine|toldo|Fazer uma vitrine com penteados antigos|5|Uma avó parou: "esse era o meu". Entrou.|fama5
rua|A frente|barbeiro|toldo|Abrir uma porta só para barba|13|Entram sérios e saem com o rosto de quando eram noivos.|mov5 renda6
rua|A visita|maleta||Atender em casa quem não pode sair|3|{a} volta com o cabelo cortado, as unhas feitas e o bolso cheio de balas.|fama7 renda3
rua|A visita|noivas|maleta|Montar um quarto das noivas|12|Tem um espelho de corpo inteiro e uma caixa de lenços do mesmo tamanho.|renda7 fama3
`,
ano: {
cadeiras: ["Um dia diferente nas cadeiras", `
Cortar de graça quem procura emprego|Dos vinte, onze voltaram empregados, para pagar.|fama8 cx-2
Fazer um dia só de franjas|Quarenta franjas e seis arrependimentos. Seis presilhas de brinde.|cx6
Convidar um barbeiro antigo para trabalhar um dia|Usa a mesma tesoura desde os quinze. Ela canta.|fama4 qual2
Cortar sem espelho e só mostrar no fim|Houve gritos. Quase todos bons.|fama4
Fazer o dia do corte que ninguém tem coragem|Entraram três. Um era o padre.|fama5
Trocar os clientes de cabeleireiro por um dia|Foi tenso. Dois não destrocaram, e ninguém toca no assunto.|t2 mov2
Atender mães e filhas juntas|Saíram iguais. Uma das duas adorou.|cx4 fama2
Cortar cabelo a noite inteira antes da festa|Às três da manhã, tudo parecia uma boa ideia.|cx7 t-1
Dar um corte a quem doar o cabelo|Encheram uma cesta. Vai virar peruca para crianças.|fama8
Fazer um dia em silêncio|Uma cliente chorou de alívio. Outra, por não poder contar.|fama3
Repetir o penteado de uma foto de avó|A avó veio conferir. Faltava um grampo.|fama5
Pentear uma quadrilha inteira|Trinta e duas tranças e um noivo que não parava quieto.|cx5 fama2
Fazer um concurso de bigodes|O vencedor chora lendo o diploma. O bigode absorve.|fama4
Cortar o cabelo de cada pessoa da equipe|Ninguém falou com ninguém até o dia seguinte. Depois, muito.|t4
Pôr preço por centímetro|Uma pessoa careca pediu troco.|fama3 cx1
Aceitar só quem nunca entrou num salão|Um senhor perguntou onde ficava a tosquiadeira.|mov4
`],
lavatorio: ["No lavatório", `
Fazer massagem na cabeça de cortesia|Dois pediram para pular o corte.|mov4
Lavar com chá de camomila|O salão ficou loiro por uma semana. Um pouco.|qual2 cx1
Receber quem trabalhou a noite toda|Dormiram os sete. Acordaram penteados.|fama5
Testar xampu feito na cozinha|Tinha abacate. Atraiu respeito e uma mosca.|qual2
Lavar os cabelos da rua numa manhã quente|A fila virou uma festa. Alguém trouxe melancia.|fama4 cx1
Ensinar a lavar cabelo cacheado|"Trinta anos fazendo errado", disse uma moça, rindo com raiva.|mov4 fama2
Contar histórias enquanto a água corre|{a} tem uma que só dá para terminar com condicionador.|fama3 t2
Medir quanta água se gasta|Era uma piscina por mês. Agora é meia.|renda3
Fazer o dia da barba de molho|Literalmente. Trouxeram revistas.|cx3
Convidar bombeiros depois do plantão|A água saiu preta. Eles, novos.|fama6
Usar água de coco|Um cliente bebeu. Não era para beber, mas podia.|fama3 cx-1
Tirar chiclete de cabelo sem cortar|Três crianças, uma manhã, azeite. Vitória.|fama4
Pôr cheiro de bolo no lavatório|Todos saíam com fome e bonitos.|mov2
Cantar para quem lava|Pediram bis e temperatura mais baixa.|t3 fama1
Pedir silêncio a quem lava, também|Ouviram a água. Uma pessoa disse que nunca tinha ouvido.|fama3
Receber um time inteiro depois do jogo|Perderam, mas perfumados.|cx4 fama2
`],
cor: ["Uma experiência na cor", `
Fazer uma cor que não tem nome|Uma cliente a batizou de "terça". Vende bem às quintas.|mov4
Pintar uma mecha igual em toda a equipe|É roxa. O contador também quis.|t5 fama1
Recuperar cabelos estragados em casa|Chegaram de chapéu, de lenço e de noite.|cx6 qual1
Assumir os brancos, com orgulho|Doze clientes pararam de pintar. Vocês perderam tinta e ganharam rainhas.|fama8 cx-2
Copiar a cor de uma folha seca|Ficou outono. Durou até o inverno.|qual2 fama2
Testar as tintas no próprio braço|O braço de {b} parece um mapa.|qual3
Pintar cabelos de personagem para uma peça|O vilão ficou bonito demais. Reescreveram o final.|fama4 cx2
Fazer henna na calçada|A calçada também ficou. Está bonita até hoje.|fama3
Dar aula de cor para outros salões|Vieram espiões. Saíram alunos.|fama4 cx3
Consertar um verde que era para ser loiro|Levou nove horas. A cliente trouxe jantar.|cx4 fama2
Fazer a cor preferida de quem já morreu|Uma viúva pediu o ruivo da irmã. Todos trabalharam em silêncio.|fama6
Criar um pó que esconde a raiz|Dura uma festa. Ou meia, se dançarem.|cx5
Pesar cada grama de tinta|Sobrava um terço. Era o terço que ia para o ralo.|perda-3
Pintar uma parede com sobras|São quarenta tons de castanho. Chamam de "a floresta".|fama3 t2
Convidar uma química para conversar|Explicou a cor com laranjas. Ninguém pinta mais sem pensar em laranja.|qual4
Fazer uma tabela dos cabelos da cidade|A cidade é castanho-claro com vontade de ser ruiva.|fama3
`],
espera: ["Na sala de espera", `
Trocar as revistas por livros|Duas pessoas ficaram depois do corte, até o fim do capítulo.|fama3 mov1
Fazer um mural de recados|"Procuro quem dance comigo às sextas." Acharam.|fama5
Pôr um jogo de cartas|Uma cliente perdeu a vez, a aposta e o humor.|mov2 t1
Receber uma costureira às segundas|Entram para cortar e saem com a barra feita.|mov3 cx2
Pedir a cada um que conte um segredo leve|"Eu não gosto do meu nome." Vieram onze iguais.|fama3
Servir limonada na semana quente|Uma família entrou só pela limonada e saiu com quatro cortes.|mov3
Fazer a tarde dos maridos|Descobriram que esperar também é uma atividade. Voltaram.|cx3
Expor quadros de quem mora na rua|Venderam cinco. Um era o do sofá, pintado do sofá.|fama4 cx1
Pôr uma ampulheta para as conversas|Ninguém virou a ampulheta. Quem tinha de falar, falou.|t2 mov1
Fazer um clube de quem chega cedo|São quatro. Têm chave do banheiro e opinião sobre o café.|fama3
Convidar uma enfermeira a medir a pressão|A de uma cliente estava alta. Salvaram a cliente e a franja.|fama7
Fazer uma feira de troca de roupa|Uma saia deu três voltas e voltou para a dona.|fama4
Pendurar as fotos de antes e depois|Escolheram as de depois. Um pediu para pendurar a de antes, por saudade.|mov4
Contratar um violão para o sábado|O violão desafinou com o vapor. O público, não.|fama3 cx-1
Sortear um corte por mês|Ganhou uma pessoa careca. Deu ao sobrinho.|mov2
Fazer uma tarde de cartas e unhas|A manicure lê a mão enquanto pinta. Erra o futuro e acerta a cor.|cx4 fama2
`],
rua: ["O salão na rua", `
Cortar cabelo na praça|Os pombos ficaram com o melhor da história: fizeram ninhos.|fama5
Pentear as noivas do casamento coletivo|Dezenove véus, um pente perdido. Achado na lua de mel.|fama8 cx-1
Ir ao asilo com tesoura e batom|Uma senhora de noventa pediu "algo que assuste minhas filhas".|fama8
Maquiar o teatro da escola|A árvore ficou linda. A princesa, com ciúme.|fama4
Desfilar os cortes do ano|{a} tropeçou com muita elegância.|fama5 cx1
Atender os garis de madrugada|Trouxeram café e uma vassoura de presente.|fama6
Pintar o rosto das crianças na festa|Trinta tigres e um "contador, igual ao meu pai".|fama4
Trocar serviço com a padaria|Cheira a rosca e laquê. É um cheiro só nosso.|mov3
Arrumar o cabelo do time para a foto|Perderam o campeonato. A foto está linda.|fama4
Cortar cabelo num hospital|{b} cortou o próprio, para acompanhar uma menina.|fama9 t3
Pentear o coral|Ninguém ouviu direito a música. Olhavam para cima.|fama3 cx2
Pôr uma faixa com um elogio|"Você está ótima. Entre assim mesmo." Entraram.|mov4
Fazer penteados no baile dos idosos|Dançaram até onze e meia sem mover um fio.|cx4 fama3
Participar da feira de profissões|Uma menina escolheu a tesoura em vez do estetoscópio. A mãe aceita bem.|fama3
Tosar o cachorro da vizinha, uma vez só|Ele vem sozinho, no sábado, e espera.|fama4
Fazer uma noite de portas abertas|Entrou gente que mora em frente há vinte anos e nunca tinha entrado.|mov5
`]
},
tarefas: `
Pedir a {n} um corte novo para a casa|Chama-se "vento leste". Só funciona no vento leste.|fama4 eu5
Pedir que {n} convença alguém a não cortar|A cliente queria raspar por causa de um namoro. Foi embora com uma trança.|fama5
Pedir que {n} ensine a equipe a trançar|A cortina da entrada está trançada.|t4 hab2
Pedir que {n} atenda a cliente difícil|Saiu sorrindo. Ninguém tem provas.|fama4
Pedir que {n} afie todas as tesouras|Cortaram também uma manga de camisa, por engano e com perfeição.|qual3
Pedir que {n} faça um penteado que resista à chuva|Resistiu. A cliente, resfriada, agradeceu.|qual3 fama1
Pedir que {n} organize as escovas|Havia uma de cachorro. Ninguém sabe desde quando.|perda-2
Pedir que {n} cuide das redes de conversa do salão|Sabe de três noivados antes dos noivos.|mov3
Pedir que {n} escolha as cores da estação|Escolheu quatro cinzas. Foi um inverno elegante.|mov3 eu3
Pedir que {n} faça a barba de quem treme de medo|Contou uma história. A barba acabou antes da história.|fama4
Pedir que {n} refaça a tabela de preços|Ficou clara. Até o contador elogiou.|cx4
Pedir que {n} receba quem chega|Decorou nomes, netos e alergias.|fama4 mov1
Pedir que {n} atenda uma cega|Descreveu cada corte em voz alta. O salão inteiro ficou ouvindo.|fama6
Pedir que {n} visite uma cliente doente|Levou esmalte. Pintaram as unhas das enfermeiras também.|fama5 eu5
Pedir que {n} descubra por que as segundas são vazias|Era o ônibus. Agora abrem às dez.|mov4
Pedir que {n} faça um molde de sobrancelha|Há um clima de surpresa na rua.|cx3
Pedir que {n} conte a pior história de tinta|A equipe riu até borrar uma unha.|t5
Pedir que {n} treine corte em perucas|A peruca 3 pediu demissão.|hab3 qual2
Pedir que {n} arrume uma noiva em vinte minutos|Levou dezenove. O último foi para respirar.|fama4 cx2
Pedir que {n} escute, sem dar conselho, por um dia|Foi o dia mais cansativo do ano. E o que mais voltaram.|mov4 eu-3
`,
personas: `
Corta em silêncio e acerta sempre|Fala com a tesoura, baixinho. Ela obedece.|Cortou o próprio cabelo no escuro por uma aposta. Ganhou.|Guarda uma mecha da primeira pessoa que atendeu.|Quer cortar cabelo num lugar onde ninguém corta: a cadeia.|Liberar as segundas-feiras para isso|2|fama9 eu24|Voltou da primeira vez sem dizer nada. Na quarta, trouxe uma carta assinada por dezenove pessoas.
Sabe de tudo e não conta quase nada|Tem uma cara para cada segredo. Você já reconhece a de divórcio.|Consola melhor com a mão na bacia.|Diz que cabelo cai de preocupação, e que dá para saber de quem.|Quer aprender a ouvir de verdade, num curso.|Pagar o curso|4|hab8 mov4 eu18|Agora faz a mesma pergunta de antes e espera a resposta.
Muda o próprio cabelo toda semana|Hoje está azul. Ontem você não reconheceu e pediu o nome para a agenda.|Diz que tem um cabelo para cada opinião.|Pintou o gato. O gato gostou, garante.|Quer uma cadeira só para ideias malucas.|Dar a cadeira|1|fama6 mov4 eu24|Há fila. Uma juíza pediu "discreto, mas verde".
Unha por unha, conserta o mundo|Pinta dez paisagens em dez dedos. Falta espaço para o mar.|Reconhece as pessoas pelas mãos.|Segura a mão da cliente um segundo a mais quando é preciso.|Quer trabalhar perto da janela.|Mudar a mesa de lugar|0|eu36 qual2|Pinta mais devagar e melhor. As clientes olham a rua, e a rua acena.
Perde a hora de tudo, menos a de cortar|Chega correndo e corta como se tivesse a tarde.|Perdeu o ônibus, a carteira e a hora. A tesoura, nunca.|Monta relógios em casa. Estão todos errados.|Quer morar mais perto.|Ajudar com a mudança|5|eu34 t2|Mora em frente. Perde a hora do mesmo jeito, mas acena da janela.
Trata os cachos como quem trata gente|Tem uma lista de palavras proibidas no salão. "Domar" é a primeira.|Devolve às pessoas um cabelo que elas não conheciam.|Chora sem ninguém ver quando alguém solta o cabelo pela primeira vez.|Quer uma semana por mês só de cachos.|Fechar a semana para isso|3|mov6 fama7 eu16|Vem gente de ônibus, de longe, com foto de quando era criança.
Recebe como dona de casa|Lembra o café de cada um. O seu também, com aquela colher a mais.|Fez um mapa dos assuntos que não se devem misturar no sofá.|Já apartou uma briga com um secador ligado.|Quer flores frescas na entrada, sempre.|Assinar as flores|3|fama5 mov2 eu22|Trocam às terças. As antigas vão para o ponto de ônibus, num balde.
`,
papo: `
Disse que ninguém corta o cabelo por causa do cabelo.
Contou que reconhece mentira pelo jeito de segurar a capa.
Tem um xampu preferido e não diz qual. Olhou para os lados antes de não dizer.
Acha que todo mundo devia ver a própria nuca uma vez por ano, por humildade.
Perguntou que penteado você teria se ninguém fosse ver.
Contou de uma cliente que veio só para ser tocada no cabelo. Vivia só.
Mostrou os pés no fim do dia. "Isto é que é profissão."
Diz que o som mais bonito é o do primeiro corte, quando ainda dá para voltar atrás.
`,
sit: `
verde|O loiro que virou verde|A noiva entrou loira às nove. Às onze, está verde. O casamento é às quatro.|Refazer tudo, com três pessoas em volta|cx-3 fama6|Às três e meia, estava loira. {a} foi à festa com o jaleco manchado.|Assumir o verde e trocar o buquê|fama7|Foi o casamento mais comentado do ano. Já pediram igual duas vezes.
segredo|O que se ouve|Uma cliente contou na cadeira que vai fugir na sexta. O marido tem hora marcada na quinta.|Atender o marido e não dizer nada|fama3 t3|Ele pediu "o de sempre". Foi o corte mais silencioso da casa.|Trocar o horário dele para sábado|fama4|No sábado, veio com barba por fazer. {b} só ofereceu café.
mecha|A menina que não quer cortar|A mãe quer curto. A menina, de sete anos, segura a trança com as duas mãos.|Cortar um dedo e chamar de "corte"|fama5|A mãe entendeu no espelho. Piscou.|Perguntar à menina por quê|fama6|"É para o vento." Não se cortou nada naquela tarde.
alergia|A orelha inchada|Uma cliente reagiu à tinta. A orelha está do tamanho de uma pera.|Levar ao médico e pagar tudo|cx-4 fama4|Voltou em duas semanas com uma pera de presente.|Fazer teste em todo mundo, daqui em diante|qual4|Demora um dia a mais. Acharam onze alérgicos.
famosa>famosa2:4|A cantora de óculos|Entrou alguém de óculos escuros e lenço. {a} reconheceu a voz no "boa tarde".|Fingir que não sabe|fama6|Ficou três horas. Na saída, disse: "obrigada por não saber".|Pedir uma foto|mov5 fama1|A foto está na parede. Ela está de olhos fechados.
<famosa2|O camarim|A cantora vai se apresentar na cidade e só quer ser penteada por vocês. Está nervosa: perdeu a mãe.|Fechar o salão e ir a equipe toda|fama9 cx-2|Cantou uma música que não estava no programa. Olhou para o lado do palco.|Mandar só {a}|fama6|Voltou de madrugada, com uma flor e sem querer contar.
rede|O salão de rede|Abriu uma rede ali em frente. Lava, corta e seca em doze minutos, com cronômetro.|Fazer o corte de duas horas|fama6 mov2|"Aqui a gente demora." A placa trouxe gente cansada de pressa.|Baixar o preço das segundas|cx-3 mov4|As segundas encheram. As terças ficaram com ciúme.
peruca|Um pedido baixinho|Uma moça vai começar um tratamento e quer raspar antes que caia. Pediu para ser depois de fechar.|Raspar o cabelo da equipe também|t9 fama7|Foram seis cabeças. Riram muito e nenhuma foi por acaso.|Fechar a cortina e fazer com calma|fama6|Pediram que ela escolhesse a música. Escolheu uma de dança.
corte_ruim|A franja da vereadora|{b} cortou torto a franja de alguém importante. O comício é hoje.|Entortar o resto, com intenção|fama5|"Assimétrico", disse o jornal. A vereadora gostou da palavra.|Pedir desculpas e devolver o dinheiro|cx-2 fama3|Ela fez um discurso sobre errar. Usou vocês como exemplo.
vapor|O curto-circuito|Os secadores derrubaram a luz da rua. Há sete cabeças molhadas.|Secar ao sol, na calçada|fama5|Sete cadeiras, sete toalhas, um cachorro. Virou cartão-postal.|Trocar a fiação|cx-7 qual2|O eletricista cortou o cabelo enquanto esperava a tinta secar. A dos fios.
disputa|Duas cabeleireiras, uma cliente|A cliente mais antiga de {a} marcou com {b}. Escondida. Foi descoberta pelo espelho.|Pôr as três para tomar café|t6|Resolveram: cabelo com uma, conversa com a outra.|Dizer que a cliente é da casa|t-3 fama2|É verdade e não ajudou em nada.
greve_agua|Sem água|Cortaram a água do quarteirão. Há tinta em quatro cabeças, e o relógio anda.|Comprar garrafões|cx-2 fama3|Foi o enxágue mais caro do bairro. O brilho, dizem, também.|Pedir ajuda ao posto|fama4|Quatro toucas atravessaram a rua em fila. O frentista tirou o boné.
modelo|O concurso|Um concurso de penteado oferece dinheiro e um troféu em forma de pente.|Mandar {a}|fama7 cx-2|Fez um barco. Ficou em segundo; o barco navegou.|Mandar quem tem menos tempo de casa|t6 fama3|Tremeu, caiu um grampo, foi aplaudida a coragem.
barba|A primeira barba|Um rapaz de quinze anos quer fazer a barba. São nove fios.|Fazer o ritual inteiro, com toalha quente|fama6|Saiu passando a mão no rosto. O pai, no sofá, passou no dele.|Dizer que volte em um ano|fama3|Voltou no mesmo dia do ano seguinte. Eram doze.
viuvo|A hora marcada|Um senhor continua marcando a hora da mulher, que morreu em março. Vem e senta.|Deixar a hora marcada|fama7|Às terças, às três. {c} leva dois cafés.|Oferecer um corte|fama4|Aceitou no quinto mês. Pediu "como ela gostava".
fiscal|As toalhas contadas|A fiscalização quer saber como se limpam as tesouras. Tem uma lupa.|Mostrar tudo, gaveta por gaveta|qual3 fama2|Elogiou. Perguntou, baixinho, se havia hora para sobrancelha.|Pedir para voltar na segunda|cx-2|Voltou na segunda, às sete, com duas lupas.
truque|O produto milagroso|Um vendedor traz um creme que faz crescer cabelo. O vendedor é careca.|Comprar dez|cx-3 mov1|Não cresceu cabelo. Cresceu um musgo bonito no vaso.|Perguntar por que não usa|fama3|"Fico mais convincente triste", respondeu. Ganhou um café.
madrinhas|Onze madrinhas|Onze madrinhas querem o mesmo penteado e nenhuma quer ser a primeira.|Sortear|cx6 t-1|A sorteada chorou. As outras dez também, por solidariedade.|Fazer todas ao mesmo tempo, em roda|cx6 fama4 t3|Parecia uma dança. A noiva quis entrar na roda.
casa_vizinha@3|O vizinho que vai embora|A loja ao lado fechou. A parede entre as duas é fina.|Alugar e derrubar a parede|cx-14 mov6 renda5|Acharam entre os tijolos um pente de osso. Mandaram emoldurar.|Indicar uma floricultura|fama4 mov2|Os cheiros se dão bem. As contas também.
manicure_livro@2|O livro das mãos|{b} desenhou as mãos de cada cliente num caderno. São quatrocentas.|Fazer uma exposição|fama8 cx-1|As pessoas acham as próprias mãos de longe. Os maridos, não.|Encadernar para o salão|t5 fama2|Fica no sofá. Folheiam procurando alguém.
primeira_cliente@6|A primeira cliente|Quem cortou aqui no dia da inauguração quer repetir o corte daquele dia. Exatamente.|Procurar a ficha antiga|fama6 qual1|A ficha dizia "curto, mas não muito". Entenderam.|Dizer que o tempo passou|fama4|Ela riu. Saiu com outro, melhor, e a mesma bolsa.
aluna@4|A estagiária de olhos fechados|Uma aluna da escola de beleza é brilhante e tem medo de tesoura.|Dar o lavatório por um mês|t5 hab4|No fim do mês, cortou uma franja. Depois saiu para respirar na calçada.|Pôr {a} ao lado dela|qual3 t3|A mão de {a} ficou no ar, sem tocar. Bastou.
trofeu@8|A foto do antes|Uma cliente trouxe a foto de quando chegou aqui pela primeira vez. Não parece a mesma pessoa.|Pendurar, com licença dela|fama7|Embaixo ela escreveu: "não era o cabelo".|Pôr na primeira página do caderno|t6|A equipe lê nos dias ruins.
calor|Quarenta graus|O salão ferve. O laquê derrete, e as clientes também.|Pôr as cadeiras na calçada|fama5 mov2|O vento fez metade dos penteados. Cobraram metade.|Instalar ventilação de verdade|cx-9 qual2 mov2|Agora entram só para ficar. Alguém sempre sai de cabelo cortado.
roubo|A peça que faltou|Sumiu o secador caro. Só a equipe tem a chave.|Perguntar a todos, de frente|t-2 fama1|Estava na casa de {c}, com um bilhete na gaveta: "volto segunda". A gaveta era a errada.|Comprar outro e não falar nada|cx-3 t3|O antigo reapareceu na segunda. Agora há dois e um mistério.
cabelo_doado@5|A trança de sessenta anos|Uma senhora traz uma trança guardada desde a juventude. Quer que sirva para alguém.|Fazer uma peruca|fama8 cx-1|Coube numa menina que nunca tinha tido cabelo comprido. As duas tomaram sorvete.|Entregar a um museu|fama5|Está numa vitrine. A senhora vai visitá-la aos domingos.
rapaz_batom|O batom no espelho|Alguém escreve "coragem" no espelho com batom, toda sexta. Ninguém vê quem.|Deixar escrito|fama5 t3|Limpam ao redor. Numa sexta, não apareceu. {a} escreveu.|Esperar para descobrir|t3|Era a senhora das sextas, de oitenta e um anos. "É para vocês", disse.
`
}));
