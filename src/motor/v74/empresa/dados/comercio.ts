/** VIDA 74 · Comércio: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('comercio', {
lugares: `
balcao|Balcão|balcao balanca sino +caixa +vitrine +luz +relogio
prateleiras|Prateleiras|prateleira prateleira placa +prateleira +lousa +hortifruti
deposito|Depósito|caixas sacos estante +barril +balanca +gato
porta|Porta da rua|fachada poste +banco +barraca +bicicleta +vaso
casa|Fundos da casa|mesao cafeteira cadeiras +fogao +radio +quadro +planta
`,
papeis: ["balcão", "estoque", "caixa"],
treino: "Atender bem|Contas de cabeça|Compras|Arrumar vitrine|Fiado com jeito|Embrulho|Consertos pequenos|Lembrar nomes|Negociar|Validade|Pesos e medidas|Fofoca útil",
obras: `
balcao|O balcão|madeira||Lixar e encerar o balcão|3|Apareceu um jogo da velha de outra geração. O X venceu.|fama4
balcao|O balcão|vidro|madeira|Pôr um tampo de vidro com miudezas|5|As crianças encostam o nariz. Há marcas em três alturas.|mov4
balcao|O balcão|sino||Pôr um sino na porta|1|Toca diferente para quem entra bravo.|fama3 mov1
balcao|As contas|caderno||Recomeçar o caderno de fiado|1|Tem páginas limpas e os mesmos nomes.|fama5 mov2
balcao|As contas|maquina|caderno|Comprar uma registradora|6|O "tlim" fez três clientes comprarem de novo, para ouvir.|qual2 mov2
prateleiras|As prateleiras|ordem||Arrumar por necessidade|2|"Vazou, quebrou, acabou, saudade." Todo mundo achou.|mov5
prateleiras|As prateleiras|alto|ordem|Comprar uma escada que corre|5|{a} vai de uma ponta à outra com um pé só. Há aplausos.|fama4 mov2
prateleiras|As prateleiras|raro|ordem|Fazer a prateleira do que ninguém mais tem|4|Pavio, botão de ceroula, cola de osso. Vêm de outras cidades.|fama6 mov3
prateleiras|A escolha|local|ordem|Vender o que o bairro faz|3|A pimenta do Seu Dito tem lista de espera e um aviso.|fama5 renda4
prateleiras|A escolha|escola|ordem|Montar o canto da volta às aulas|4|Em fevereiro, ninguém entra em casa sem um lápis daqui.|renda5 mov2
deposito|O depósito|seco||Vedar o depósito|5|O arroz parou de brotar.|perda-4
deposito|O depósito|estrado|seco|Tirar tudo do chão|2|Descobriram o chão. É de ladrilho e tem peixes.|perda-3 qual1
deposito|O depósito|granel|seco|Voltar a vender a granel|4|"Meio quilo e um punhado." O punhado é de graça e é o segredo.|mov5 fama3
deposito|As compras|juntos||Comprar junto com outros comércios|3|Cinco lojas e um caminhão só. Discutem por um saco de sal.|perda-3 cx3
deposito|As compras|gato|seco|Contratar um gato|0|Trabalha de noite. De dia, atende na vitrine.|perda-3 fama3
porta|A fachada|pintar||Pintar a fachada|4|Verde. A rua inteira se sentiu obrigada a pintar.|mov4 fama2
porta|A fachada|toldo|pintar|Pôr um toldo|4|Vende-se mais guarda-chuva embaixo dele do que em qualquer lugar.|mov4
porta|A fachada|luz|pintar|Deixar uma luz acesa à noite|1|Quem chega tarde diz que é a primeira coisa de casa.|fama6
porta|A calçada|banco||Pôr um banco na porta|1|Tem três ocupantes fixos e um suplente.|fama5 mov1
porta|A calçada|flores|banco|Pôr vasos com temperos|1|Quem precisa, arranca um galho e avisa com a cabeça.|fama4
porta|A entrega|bici||Fazer entregas de bicicleta|4|{c} leva pão, recado e uma vez levou um pedido de perdão.|renda5 mov3
porta|A entrega|cesta|bici|Montar cestas da semana|3|A de Dona Olga leva um jornal e uma conversa.|renda6 fama4
casa|Os fundos|mesa||Pôr uma mesa nos fundos|2|O café das quatro virou assembleia.|t5 fama3
casa|Os fundos|fogao|mesa|Pôr um fogão|5|Quem vende feijão tem a obrigação de saber fazer.|t5 qual2
casa|Os fundos|quintal|mesa|Abrir o quintal|6|Há uma jabuticabeira que faz mais clientes que a vitrine.|fama6 mov2
casa|Os fundos|telefone|mesa|Receber recados do bairro|2|"Dona Ivone, sua irmã chegou bem." A rua inteira soube, aliviada.|fama7
`,
ano: {
balcao: ["No balcão", `
Abrir às seis por uma semana|Descobriram quem trabalha à noite e quem apenas não dorme.|mov4
Dar sempre um a mais|Treze pães, onze pregos e um. O um é o que conta.|fama6 cx-1
Embrulhar tudo em papel com barbante|As pessoas desfazem o nó devagar. Uma guarda os barbantes.|fama5
Fazer uma semana sem dizer "não tem"|Acharam um ferro a carvão em outra cidade. A cliente riu e levou.|mov5 qual1
Vender só o necessário a quem se exalta|O homem queria quarenta pregos. Precisava de dois e de uma conversa.|fama6
Ensinar uma criança a dar troco|Errou contra si. Ganhou uma bala e a loja, um sócio futuro.|fama5
Guardar a chave de quem viaja|São onze chaves e quatro plantas. As plantas estão melhores que as nossas.|fama7
Escrever as dívidas a lápis|Há contas que se apagam sozinhas, em dezembro.|fama8 cx-2
Receber uma velha moeda como pagamento|Não valia nada havia décadas. Está na registradora, e dá sorte.|fama4
Fazer um campeonato de adivinhar o peso|O açougueiro errou. Mudou de rua por uma semana.|mov3 fama2
Contar a origem de cada coisa|"Esse sabão é da Dona Lena, que não confia em sabão."|fama4 qual2
Vender uma única coisa, o dia todo|Limões. Terminaram às duas. Ninguém explicou nem perguntou.|cx4 fama2
Atender em voz baixa, por graça|Todos cochicharam. Um segredo verdadeiro escapou.|fama4 t2
Ouvir o rádio do bairro no balcão|A final entrou pela porta e não coube.|mov4 cx2
Trocar o que não serviu, sem perguntar|Só um abusou. Voltou, com vergonha e um bolo.|fama7
Pesar cartas para o correio|{b} leu os destinos e suspirou por todos.|mov2 fama3
`],
prateleiras: ["Nas prateleiras", `
Fazer uma liquidação do que está parado|Um homem comprou nove ratoeiras. Mora num barco.|cx6
Montar uma caixa surpresa|Tinha uma lanterna, um pente e uma lata sem rótulo. Era pêssego.|cx4 mov2
Trazer uma novidade da capital|Ninguém sabia para que servia. Venderam todas.|mov4 cx2
Criar uma marca de café da casa|O rótulo tem o gato. O gato não bebe café, mas assina.|qual3 renda3
Organizar uma prateleira só para crianças|Fica na altura delas. Os preços, também.|fama5 mov2
Vender por letra: a semana do A|Agulha, arroz, anzol, alpiste e "abraço", que saiu mais.|mov3 fama4
Fazer um painel dos remédios de avó|São permitidos três. Os outros quarenta são "tradição".|fama3
Trazer sementes e um calendário|O bairro plantou junto. Houve abobrinha demais e paz.|fama6 cx2
Separar o que quebra fácil|Um elefante de louça sobreviveu à mudança e a {c}.|perda-3
Pôr preços que se leem de longe|Dona Júlia tirou os óculos, vitoriosa.|mov3 fama2
Vender ferramentas emprestando primeiro|O serrote voltou limpo e com um pão.|fama6 mov1
Fazer a vitrine das festas|Um presépio de latas de sardinha. As sardinhas são os anjos.|mov4 fama3
Vender brinquedos de corda|Fugiu um pato. Atravessou a rua no sinal.|cx4 fama3
Comprar uma coleção de linhas|Quatrocentas cores. {a} sabe a diferença entre dois brancos.|mov3 qual2
Encher um pote de botões sem par|Alguém achou o seu, depois de vinte anos.|fama5
Devolver às prateleiras um doce antigo|Um senhor comeu e fechou os olhos. Levou o vidro.|cx4 fama4
`],
deposito: ["No depósito", `
Contar tudo num domingo|Falta um saco de açúcar. As formigas estavam prósperas demais.|perda-3
Comprar a safra inteira de um sitiante|Feijão até o teto. Ele chorou e trouxe um leitão de abraço.|cx5 fama4
Procurar o que há na última prateleira|Uma lata de biscoitos com dinheiro que já não vale e uma foto.|fama3 t2
Fazer sabão com as sobras|Não perfuma. Limpa como uma verdade.|cx3 perda-2
Trocar mercadoria parada com outra loja|Deram chapéus e receberam guarda-chuvas. Choveu.|cx5
Guardar mantimentos para uma emergência|Usaram em março. Ninguém ficou sem.|fama7
Dormir uma noite para descobrir o barulho|Era o gato, jogando bola com uma noz.|t3
Pintar as prateleiras por dentro|As latas ficaram com cara de importância.|qual2 t1
Ensinar a empilhar sacos|A torre tem inclinação, e turistas.|t3 perda-1
Fazer picles, geleia e conserva|{b} ficou com os dedos cor de beterraba por um mês.|cx4 qual2
Medir o que se vende em cada estação|Vela, em agosto. Sempre. Ninguém confessa por quê.|mov3 qual2
Doar o que vence na semana|A cozinha da igreja manda o cardápio de volta, de agradecimento.|fama6 perda-1
Comprar uma balança antiga num leilão|Pesa em arrobas. A cidade pesou-se inteira.|fama4 cx-1
Limpar o depósito com o bairro|Encontraram uma porta. Dava para outra porta.|t4 fama3
Receber um caminhão em plena chuva|Fizeram uma fila de gente e lona. Um cliente entrou na fila por engano e ficou.|t4 fama2
Fazer etiquetas à mão|A de "farinha" tem um moinho. Demorou, e valeu.|qual2 fama2
`],
porta: ["Na porta da rua", `
Fazer um café da manhã na calçada|A mesa começou com seis e terminou na esquina.|fama6 mov2
Pôr uma mesa de dominó|Os três do banco venceram todos. O suplente segue treinando.|fama4 mov1
Vender na feira de domingo|A barraca ficou entre o peixe e o violino.|cx6
Fazer um dia de trocas na rua|Uma bicicleta virou um violão, que virou um bolo.|fama6
Varrer a rua inteira, com os vizinhos|Fizeram um monte e uma amizade.|fama5
Montar um cineminha no muro|O gato atravessou a tela no beijo final. Ovação.|fama6 mov1
Contar histórias para as crianças às quintas|São nove ouvintes e um cachorro que sabe o fim.|fama6
Enfeitar a rua para as festas|As bandeirinhas ficaram até setembro. Ninguém quis tirar.|fama5 cx-1
Guardar brinquedos achados|Um urso esperou três meses. O reencontro parou a rua.|fama6
Emprestar cadeiras para o velório da esquina|Voltaram limpas, com flores numa delas.|fama7
Fazer um campeonato de pião|O campeão tem oitenta e dois anos e pulso de cirurgião.|fama5 cx1
Pintar uma linha de chegada na calçada|Quem passa, por alguma razão, levanta os braços.|fama6
Pôr um termômetro na porta|Virou o assunto de quem não tem assunto.|fama3 mov2
Dar flores às professoras|Uma delas ensinou {a} a ler. Lembrava-se do dia.|fama6 cx-1
Fazer uma serenata ao bairro|Pediram bis. E silêncio, às onze.|fama5
Medir as crianças no batente|As marcas sobem. Uma parou: mudou-se, e manda a altura por carta.|fama7
`],
casa: ["Nos fundos", `
Fazer sopa para quem passa|A panela tem quarenta litros e fundo raso: sempre acaba.|fama6 cx-1
Ouvir as histórias dos mais antigos|O comércio já foi quartel, padaria e, por uma noite, cassino.|fama5 t2
Fazer aniversário para um freguês sem família|Assoprou as velas, olhou em volta e contou: dezenove.|fama8
Dar aulas de conta às noites de segunda|Um pedreiro descobriu que o enganavam há anos. Parou.|fama7
Assar castanhas no quintal|Três estouraram. {c} também, de rir.|t4 fama2
Fazer um jantar dos fornecedores|O do vinagre sentou longe do azeite, por hábito.|qual2 t3
Colher as jabuticabas|Cada um comeu dois quilos e negou.|t5
Consertar rádios e relógios|Um relógio voltou a andar às 3h07 e corrigiu a vida de alguém.|cx4 fama3
Reunir o bairro para resolver o buraco da rua|Resolveram com pás. A prefeitura chegou para a foto.|fama8
Escrever cartas para quem não sabe|{b} escreveu "saudade" doze vezes na mesma tarde.|fama8
Fazer uma tarde de costura e café|Consertaram meias e uma reputação.|fama5
Jogar cartas valendo feijões|O padre deve dois quilos.|t4 fama3
Pôr as contas do ano na mesa, abertas à equipe|Acharam um erro. A favor.|t4 cx3
Fazer uma horta no quintal|A alface vai do pé ao balcão sem perder a conversa.|qual3 cx1
Hospedar um viajante por uma noite|Deixou uma harmônica e um mapa feito à mão.|fama5
Tirar um retrato da equipe todo ano|A cada ano, um palmo a mais de barriga e de carinho.|t6
`]
},
tarefas: `
Pedir que {n} ache o que ninguém acha|Estava atrás do que todo mundo pede.|mov3 perda-1
Pedir que {n} cobre as contas do caderno|Cobrou com um bolo. Pagaram e pediram a receita.|cx5
Pedir que {n} negocie com o vendedor insistente|O vendedor saiu com duas latas de goiabada. Compradas.|cx4
Pedir que {n} arrume a vitrine de domingo|Pôs uma cadeira, um chapéu e um par de óculos. Parece que alguém já volta.|mov3 fama2
Pedir que {n} pergunte de porta em porta o que falta|Faltava agulha de costurar lona e quem ouvisse.|mov4
Pedir que {n} entregue a compra do quarto andar|Voltou com a lista da semana que vem e um neto matriculado na escola.|fama5
Pedir que {n} leia os rótulos para Dona Olga|Leu também o jornal, o horóscopo e uma carta.|fama6
Pedir que {n} confira o peso dos sacos|Faltavam duzentos gramas em cada. O fornecedor engasgou.|perda-3
Pedir que {n} pinte a tabuleta|O "R" tem chapéu.|fama3 mov1
Pedir que {n} abra a loja sem ajuda|Vendeu um chapéu, dois quilos de prego e um conselho.|eu8 cx2
Pedir que {n} ensine o nó do embrulho|É simples. Todos fazem errado, com muita elegância.|t3 qual1
Pedir que {n} cuide do gato|O gato discordou do verbo.|t3
Pedir que {n} faça a lista do Natal|Começou em maio. Em dezembro, estava perfeita.|cx4 perda-1
Pedir que {n} acalme a briga do banco da porta|Era sobre um gol de quarenta anos atrás. Foi gol.|fama4
Pedir que {n} prove o café novo|Provou, pensou, fez outro e disse: "este".|qual3
Pedir que {n} procure um fornecedor na serra|Trouxe queijo, mel e um dente a menos. A estrada.|qual3 cx1
Pedir que {n} conte uma história às crianças|Inventou um pirata. O pirata agora tem primos.|fama5
Pedir que {n} arrume os botões|Por tamanho, cor e, por fim, por simpatia.|perda-1 t2
Pedir que {n} lembre o que cada um compra|Fecha os olhos e recita a rua, casa por casa.|mov4 hab2
Pedir que {n} vigie o fogão da sopa|Acrescentou algo. Ninguém descobriu o quê. Repetiram.|fama3 qual1
`,
personas: `
Sabe a vida da rua e só conta a metade boa|A outra metade está guardada, "junto com o vinagre".|Percebe luto pelo tamanho da compra.|Nunca espalhou nada. Só sorriu na hora errada, uma vez.|Quer um mural de recados do bairro.|Pôr o mural na porta|1|fama8 mov2 eu22|Perdeu-se um canário, achou-se um emprego, trocou-se um sofá. O canário voltou.
Faz contas mais rápido que a máquina|A máquina desistiu às onze e meia. {n}, não.|Dá o troco sem olhar, e olha para a pessoa.|Joga na loteria com o preço das coisas.|Quer estudar contabilidade.|Pagar as aulas|4|cx4 hab12 eu20|Achou num mês o dinheiro do curso, perdido numa soma de três anos atrás.
Conserta tudo com arame|Consertou um guarda-chuva, uma boneca e o ânimo do padre.|Traz no bolso um metro, um lápis e um pedaço de queijo.|Desmonta o que está bom, para entender.|Quer uma bancada de consertos.|Pôr a bancada na janela|3|renda5 fama5 eu22|As coisas chegam mudas e saem dizendo as horas, cantando ou, pelo menos, abrindo.
Atende criança como gente grande|"Pois não, senhorita?" A senhorita tem quatro anos.|Guarda um banquinho atrás do balcão para quem não alcança.|Vende fiado a quem paga em desenhos.|Quer um dia em que as crianças cuidem da loja.|Dar um sábado por ano|1|fama9 eu24|Venderam tudo por "um real ou um segredo". O caixa fechou com onze segredos.
Compra bem e vende melhor|Encosta no saco de feijão e sabe a chuva que tomou.|Fecha negócio com aperto de mão e lembra de todos.|Já comprou um poço por engano. Dá água até hoje.|Quer viajar atrás de mercadoria diferente.|Dar duas semanas e um caderno|3|mov5 qual4 eu22|Voltou com um carro torto de tão cheio. Metade era história, e vendeu também.
Chega antes do sol e varre a noite|O pão, o jornal e {n} chegam na mesma hora.|Dá bom-dia ao poste.|Encontrou na calçada três alianças, em vinte anos. Devolveu todas.|Quer plantar uma árvore na frente.|Plantar com o bairro|1|fama7 eu24|Escolheram um ipê. No terceiro ano, a rua acordou amarela e ninguém varreu.
`,
papo: `
Disse que uma loja é um lugar para onde se vai com desculpa de comprar.
Contou que um freguês levou anos para dizer o nome. Compra o mesmo sabão desde então, com nome.
Acha que o fiado é uma forma de abraço com data.
Ficou olhando a rua. Disse: "está faltando alguém, só não sei quem".
Perguntou o que você comprava na infância. Tinham no estoque.
Tem uma teoria sobre quem conta o troco e quem não conta.
`,
sit: `
papel|O papel no saco de feijão|Num saco de feijão havia um bilhete: "quem abrir, escreva para mim". Tem um endereço longe.|Responder|fama5 t4|Era de um menino de sítio. Trocam cartas com ele há dois feijões.|Pregar no mural|fama6|Doze pessoas escreveram. O carteiro de lá veio conhecer a cidade.
calote_c|O nome mais antigo do caderno|Seu Homero deve há onze anos. Hoje entrou com um envelope e o chapéu na mão.|Aceitar e não contar o dinheiro|fama7|Faltava pouco. Trouxe o resto em abóboras, sorrindo.|Rasgar a página|fama8 cx-1|Ele juntou os pedaços. Mandou emoldurar.
super|O supermercado|Vão abrir um supermercado no fim da rua. Tem música, ar frio e tudo pela metade.|Ficar com o que ele não tem|qual4 fama6|Lá não vendem um prego só, nem perguntam da perna.|Brigar no preço|cx-7 mov4|Um mês de glória e prejuízo. Voltaram ao preço justo, e a rua entendeu.
menino_c|O bolso do menino|Um menino pôs uma lata de leite embaixo da blusa. Pequena. Ele, também.|Perguntar se quer ajudar aos sábados|fama8 t3|Varre, carrega e leva leite para casa, por cima da blusa.|Falar com a mãe, com calma|fama6|Ela chorou de vergonha. Entrou no caderno, a lápis.
relogio_c|A caixa do velho relojoeiro|O relojoeiro da rua morreu. Deixou uma caixa "para quem tiver paciência": quarenta relógios parados.|Consertar um por mês|fama6 t3|Os donos vêm buscar. Alguns só queriam ouvir.|Pôr todos na parede, cada um na sua hora|fama7|São quarenta horas diferentes. As pessoas param na delas.
luz_c|Uma semana sem luz|Um temporal levou os postes. Dizem que é uma semana.|Vender vela a preço de sempre|fama8 cx2|O outro vendeu ao triplo. Ninguém esqueceu nenhum dos dois.|Fazer da loja a sala do bairro|fama9|Lampião, sopa, violão. Quando a luz voltou, alguém disse "ah".
fiscal_co|A balança torta|O fiscal diz que a sua balança rouba. Rouba mesmo: da loja.|Trocar e pôr a velha na vitrine|fama6 perda-2|"Trinta anos dando a mais", diz o cartaz.|Deixar como está|fama7 perda1|O fiscal multou, pagou a multa do bolso dele e comprou dois quilos de arroz.
noivo_c|O embrulho no lugar errado|{a} trocou dois embrulhos: a viúva levou uma camisola vermelha; a noiva, um xale preto.|Correr atrás|fama4 t2|A noiva achou graça. A viúva não quis devolver.|Esperar que voltem|fama5|Ninguém voltou. A viúva passou a cantar na janela.
imigrante|A família da mala|Uma família chegou de longe com uma mala e três palavras: "bom dia, trabalho".|Contratar um deles|fama7 mov2|Ensinou a fazer um pão chato que esgota às nove.|Abrir uma conta para eles|fama8|Pagaram a última parcela com uma festa. Vocês comeram sem saber o quê.
jogo_c|A partida interrompida|Dois do banco da porta morreram de rir e de velhice, no mesmo inverno. Ficou um tabuleiro no meio do jogo.|Deixar como está|fama7|Um menino terminou a partida, anos depois. Ganhou das duas cores.|Terminar com os que ficaram|fama6 t3|Empate. Todos juram que foi honesto.
revista_c|A foto na parede|Uma revista quer fotografar "o último comércio antigo". Pedem que você tire a geladeira nova.|Deixar a geladeira|fama4 qual1|Saiu assim. Na legenda: "o antigo, bem conservado".|Tirar por um dia|fama7 mov2|Vieram turistas. Procuram a geladeira que não estava.
porta_c>porta_c2:6|A porta fechada da frente|A farmácia da frente vai fechar. É o seu vizinho há anos e está com vergonha de se despedir.|Fazer uma festa na rua|fama7 cx-1|Ele deu os vidros antigos a cada um. A rua ficou com eles na janela.|Ajudar com três meses de aluguel|cx-5 fama8|Deu tempo de vender direito. Deixou a chave com vocês, sem dizer por quê.
<porta_c2|A chave da frente|O filho do antigo farmacêutico voltou e quer reabrir. Não acha a chave.|Tirar do prego e entregar|fama8|Estava ao lado da sua. Limpa. Ele perguntou quem a polia.|Abrir junto com ele|t5 fama6|Cheirava a cânfora. {b} já tinha levado a vassoura.
furto_co|O ladrão de um sapato|Alguém levou da porta um sapato. Só o esquerdo.|Pôr o direito ao lado, com um bilhete|fama6|De manhã, os dois tinham sumido. Um mês depois, voltaram engraxados.|Vender o que sobrou|cx1 fama3|Um homem de muleta comprou, na hora, sem perguntar o preço.
menina_rica|A lista da mansão|A casa rica do morro quer comprar tudo aqui, desde que só para ela. Pagam bem.|Aceitar os pedidos, com a porta aberta|cx6 fama3|A cozinheira vem pela porta da frente e fica para o café.|Recusar a exigência|fama6|A dona veio brigar e saiu com um punhado de jabuticabas.
semente@1|As sementes do Seu Dito|Seu Dito, o da pimenta, não passa mais a receita a ninguém. Está ficando esquecido.|Passar tardes com ele|fama7 qual2|Disse a receita três vezes, diferente. {b} anotou as três. São todas boas.|Comprar o que ele tem|cx2 fama2|Acabou em maio. Sobrou uma semente no fundo do pote. Plantaram.
ladrilho@2|Os peixes no chão|Um professor diz que os ladrilhos do depósito são raros. Oferece muito para levá-los.|Vender|cx13 fama-2|No lugar, cimento. As crianças procuram os peixes.|Abrir o depósito para visitas|fama7 mov2|Entram descalços. É uma regra que ninguém fez.
carteiro@1|O último dia do carteiro|O carteiro se aposenta. Trouxe o recado de todos por trinta anos. Ninguém nunca escreveu para ele.|Pedir ao bairro que escreva|fama10|Duzentas e doze cartas. Ele entregou a si mesmo, uma por uma, o dia inteiro.|Dar o banco da porta|fama6|É o suplente promovido. Lê os destinos de quem passa.
prefeito_c@2|A rua para carros|Querem alargar a rua. Vai o banco, vai o ipê, vai a calçada.|Juntar o bairro na prefeitura|fama9 cx-2|Foram com cadeiras. Ficaram dois dias. A rua continua torta.|Pedir indenização e adaptar|cx9 fama-4|Passam muitos carros. Nenhum para.
herdeiro_c@3|A menina do banquinho|A menina que subia no banquinho para pagar agora tem quinze anos e pede emprego.|Pôr atrás do balcão|t5 fama5|Alcança tudo, menos a última prateleira. Usa o banquinho.|Dar os sábados e exigir a escola|fama7|Faz a lição no caderno de fiado, nas páginas limpas.
gata_c@1|O gato sumiu|O gato da casa não voltou. Três dias. A vitrine está vazia e a rua pergunta.|Pôr um aviso|fama6 mov1|Estava em lua de mel, a três quadras. Voltou com esposa.|Procurar de porta em porta|fama7|Conheceram onze gatos com o mesmo nome e um que atendia por "Comércio".
casa_v@4|A oferta por tudo|Um homem de terno quer a esquina inteira. Vai ser um estacionamento.|Recusar|fama8 t6|Ele comprou um prego, para não sair de mãos vazias. Voltou por outro.|Vender o terreno do lado|cx17 fama-2|Os carros dormem ali. O gato, em cima deles.
cem_co@6|O caderno cheio|O caderno de fiado chegou à última página. São anos de nomes.|Guardar e abrir outro|fama6 t4|O primeiro nome do novo é o neto do primeiro nome do velho.|Zerar tudo e fazer um jantar|fama10 cx-4|Vieram os devedores e os credores. Eram as mesmas pessoas.
adoente_c@2|A cadeira de {a}|{a} vai ficar de cama por um tempo. A rua sente a falta e traz sopas demais.|Segurar a vaga e o salário|t10 cx-4|Voltou devagar. No balcão, uma cadeira nova. Todo mundo fingiu que sempre esteve ali.|Dividir o trabalho entre os outros|t4 cx-1|{b} trocou o sal pelo açúcar duas vezes. O bairro foi compreensivo.
radio_c@1|A rádio na porta|A rádio quer transmitir uma manhã inteira da sua calçada.|Aceitar|fama8 mov4|O banco da porta comentou as notícias. A audiência pediu o banco todo dia.|Só se tocarem o que a rua pedir|fama7|Pediram uma valsa. Dançaram às dez da manhã, com sacolas.
neve_c@3|O pedido da outra cidade|Uma cidade vizinha perdeu tudo no fogo. Precisam de pregos, panelas e cobertor.|Mandar o depósito|fama12 cx-6|O caminhão foi cheio e voltou com desenhos. Demorou um ano para encher as prateleiras.|Vender a preço de custo|fama7 cx1|Pagaram aos poucos. O último centavo veio colado num cartão.
retrato_c@5|O retrato do começo|Acharam uma foto da loja quando era só uma porta e uma ideia.|Pôr ao lado da registradora|t5 fama4|{c} aponta para um borrão: "olha ali: é o gato".|Refazer a foto no mesmo lugar|fama6 t4|Todos couberam por pouco. O sol estava na mesma posição.
`
}));
