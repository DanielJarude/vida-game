/** VIDA 74 · Padaria: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('padaria', {
lugares: `
forno|Forno|forno bancada sacos +relogio +forno +prateleira +radio
balcao|Balcão|vitrine balcao placa +paes +caixa +relogio +sino
mesinhas|Mesinhas|mesas quadro janela +cafeteira +vaso +mesao +luz
deposito|Farinha|sacos caixas prateleira +balanca +gato +geladeira +sacos
rua|Calçada|fachada poste +bicicleta +banco +canteiro +barraca
`,
papeis: ["forno", "balcão", "confeitaria"],
treino: "Fermento natural|Pão francês|Confeitaria|Folhados|Café|Atender a fila|Higiene|Vitrine|Contas da fornada|Salgados",
obras: `
forno|O forno|tijolo||Trocar os tijolos do forno|12|Cada tijolo saiu com um cheiro diferente. Guardaram o que cheirava a canela.|qual4
forno|O forno|chamine|tijolo|Refazer a chaminé|7|A rua agora sabe a hora pelo cheiro, e não pela fumaça.|fama4 qual1
forno|O forno|segundo|chamine|Pôr um segundo forno|26|O primeiro ficou com ciúme e queimou uma fornada.|mov5 renda5
forno|A massa|masseira||Comprar uma masseira nova|14|A antiga batia mancando. Virou floreira.|qual3
forno|A massa|estufa|masseira|Fazer uma sala para a massa crescer|9|Há uma placa na porta: "silêncio, crescendo".|qual4
forno|A massa|pedra||Trocar o tampo por pedra|6|O pão francês descobriu a frieza e gostou.|qual2
balcao|A vitrine|vidro||Trocar o vidro da vitrine|4|Descobriram que os sonhos eram dourados, e não beges.|mov3
balcao|A vitrine|luzv|vidro|Iluminar os doces|3|Um menino passou nove minutos parado. A mãe, onze.|mov3
balcao|A fila|senha||Pôr um gancho de senhas|1|O número 47 virou motivo de disputa. Ninguém sabe por quê.|mov2
balcao|A fila|janela|senha|Abrir uma janela só para pão|8|Atende quem está de pijama. São muitos.|mov4 renda3
balcao|A fila|cesto||Pôr o cesto do "leve se precisar"|2|Sempre amanhece vazio. Às vezes, com moedas dentro.|fama6
mesinhas|O café|maquina||Comprar uma máquina de café|11|O primeiro café saiu às cegas. O segundo fez alguém sentar.|mov4 qual1
mesinhas|O café|toldo|maquina|Pôr três mesas a mais|6|A do canto já tem dono, das sete às sete e vinte.|mesas4
mesinhas|O café|jornal|maquina|Pendurar jornais num cabo de madeira|1|O caderno de palavras cruzadas some. Volta preenchido.|fama2 mov1
mesinhas|A parede|retratos||Pendurar fotos antigas da rua|2|Uma senhora se achou numa delas, aos seis anos, com um pão maior que o braço.|fama5
mesinhas|A parede|cuco|retratos|Pôr um relógio de cuco|3|O cuco sai com um pãozinho no bico. Foi ideia de alguém às quatro da manhã.|fama3
deposito|A farinha|estrado||Tirar a farinha do chão|3|Os estrados rangem quando alguém rouba biscoito.|qual2
deposito|A farinha|silo|estrado|Comprar farinha direto do moinho|13|O moleiro telefona para saber como está a massa. Trata por "a menina".|renda6 qual2
deposito|A farinha|gato||Adotar um gato|1|Chama-se Fermento. Cresceu mesmo.|perda-3 t4
deposito|O frio|camara||Fazer uma câmara para os recheios|15|O creme deixou de depender do tempo e da sorte.|qual3 renda2
deposito|O frio|gelo|camara|Fazer sorvete do que sobra de fruta|8|O de pão com manteiga era uma piada. É o que mais sai.|mov3 renda3
rua|A frente|letreiro||Mandar pintar o letreiro à mão|5|O pintor pediu o pagamento em pães. Vem todo dia cobrar.|fama4
rua|A frente|banco|letreiro|Pôr um banco na calçada|2|Três aposentados tomaram posse. Têm turnos.|fama3 mov1
rua|A entrega|cestinha||Entregar de bicicleta|4|O sino da bicicleta acorda os cachorros na mesma ordem.|mov3 renda3
rua|A entrega|escola|cestinha|Fornecer pão para a escola|6|Seiscentos pães às seis. Um volta sempre, com uma mordida e um recado.|renda7 fama3
rua|A frente|jardineira|banco|Plantar alecrim na porta|1|As pessoas arrancam um raminho e pensam que ninguém viu.|fama2
`,
ano: {
forno: ["Uma fornada diferente", `
Assar um pão com o formato do bairro|A praça ficou crua. O resto do bairro, no ponto.|fama4
Reviver o pão que o bairro comia antigamente|Um senhor mordeu, parou e foi buscar a irmã.|fama6
Fazer pão a noite inteira, de porta aberta|Os insones descobriram que são vizinhos.|cx4 fama3
Assar o maior pão da cidade|Não passou na porta. Foi comido do lado de dentro.|fama5 cx-2
Pôr um nome em cada pão|"Ernesto" foi levado por uma família muito educada.|fama3
Trocar a receita do pão francês por uma semana|Houve abaixo-assinado. Vocês guardaram, emoldurado.|fama-2 t4
Fazer pão com a água da chuva|Tinha gosto de quintal. Vendeu tudo.|fama3 cx2
Deixar as crianças da rua moldarem os pães|Saíram onze dinossauros e uma tia.|fama5
Assar as marmitas da vizinhança no domingo|Dezoito assadeiras. Trocaram duas. Ninguém quis destrocar.|fama6
Criar um pão para um dia de tristeza|É mole por dentro e não faz farelo. Tem saído bastante.|mov4
Fazer o pão mais simples possível|Farinha, água, sal e paciência. Acabou às oito.|qual3
Competir com a padaria de cima|O júri era um padre, e o padre estava de dieta. Deu empate.|fama3
Assar biscoitos com recado dentro|Alguém recebeu "compre mais pão" e comprou.|cx4
Fazer um pão que dura uma viagem|Voltou inteiro da praia. Foi homenageado.|mov2
Usar uma receita achada numa gaveta|Faltava o último ingrediente. Cada um acha que é outro.|qual2 t2
Queimar um pão de propósito, para quem gosta|Eram mais de trinta. Viviam escondidos.|fama3 mov1
`],
balcao: ["Uma ideia no balcão", `
Dar o décimo terceiro pão a quem leva doze|Vieram pessoas que nunca comeram doze pães na vida.|mov3 cx-1
Atender só cantando por uma manhã|A fila respondeu em coro. O troco saiu errado e afinado.|fama4 t3
Vender o pão de ontem com outro nome|"Experiente" vendeu melhor que "fresco".|cx4
Pôr o preço nas mãos do cliente|Pagaram a mais. Um pagou com um poema, de qualidade média.|fama4 cx1
Embrulhar tudo em papel com uma pergunta|"Quem ensinou você a passar manteiga?" Voltaram para responder.|fama5
Criar um doce por estação|O de outono é marrom e triste. Tem fãs.|mov3
Deixar um cliente antigo atender por uma hora|Mandou metade da fila comer menos sal.|fama3 t2
Guardar o pão de quem se atrasa|Há oito pacotes com nomes. Um diz só "eu".|fama5
Fazer uma vitrine sem nenhum doce|Encheu de gente perguntando pelos doces.|fama3
Dar pão a quem traz uma receita|Chegaram quarenta de bolo de cenoura. Todas secretas.|qual2 fama1
Pesar cada cliente com o pão e descontar|Era brincadeira. Levaram a sério, com fichas.|fama2
Fazer uma manhã de meio pão|Quem mora só agradeceu. Quem não mora também.|mov2 fama2
Trocar os nomes dos doces por profissões|O "delegado" tem creme. Não caiu bem na delegacia, mas caiu.|fama3
Pôr um livro de queixas do pão|A primeira queixa foi "acabou". As outras também.|fama3
Vender o miolo separado da casca|Dois vizinhos passaram a comprar juntos.|cx2 fama1
Sortear um bolo por semana|O dentista ganhou três vezes. Investigaram.|mov3 cx-1
`],
mesinhas: ["Nas mesinhas", `
Fazer uma mesa só para conversar|Duas pessoas que não se falavam sentaram por engano.|fama4
Servir café da manhã à noite|Pediram ovos às dez, de gravata.|cx4 mov1
Marcar uma leitura de poemas|O poeta comeu quatro sonhos. O público, nenhum: estava emocionado.|fama3
Fazer uma tarde de avós e netos|Os netos cansaram primeiro.|fama4 cx2
Abrir para quem estuda|Trinta cadernos e um café para cada quatro. Mas voltam.|fama3 mov2
Trocar as cadeiras por bancos de igreja|Baixaram a voz sem ninguém pedir.|fama2
Fazer um dia sem relógio|O almoço foi às cinco. Ninguém reclamou.|t3 fama2
Pôr um tabuleiro de damas|Há uma partida em aberto desde março. Ninguém mexe.|mov3
Servir uma sopa no pão|Comeram o prato. Era a ideia.|mov4 cx2
Receber um clube de tricô|Deixaram um casaco para a cafeteira.|fama3 mov1
Fazer uma mesa de provas às cegas|Um crítico de verdade elogiou a manteiga do mercado.|fama3
Dar o nome de quem mais vem a um sanduíche|Tem muito queijo e fala alto.|fama4
Servir o primeiro café a quem não dormiu|Vieram dois plantonistas, um taxista e um recém-pai.|fama5
Fazer uma tarde de cartas de amor|Escreveram quarenta. Uma foi entregue na mesa ao lado.|fama5
Pôr música ao vivo, baixinho|O violonista toca de olhos fechados e come de olhos abertos.|mov3 cx-1
Oferecer silêncio das sete às oito|É a hora mais disputada.|mov2 fama2
`],
deposito: ["Atrás de ingrediente", `
Visitar uma plantação de trigo|{a} voltou com espigas nos bolsos e um bronzeado.|qual3 t2
Procurar a melhor manteiga da região|Ficava a onze quilômetros, com uma vaca chamada Regina.|qual4
Trocar o açúcar por mel numa receita|As abelhas souberam. Vieram conferir.|qual2 fama1
Comprar uma farinha que ninguém usa|O pão saiu roxo. Em dois dias, era o pão roxo.|fama4 cx-1
Fazer geleia com fruta caída|A rua inteira tinha um pé de alguma coisa e vergonha de contar.|cx3 fama2
Guardar um fermento de cem anos|Mora num pote. Come às seis. Tem mais idade que a rua.|qual4
Trocar receitas com outra padaria|Deram a deles sem o segredo. Vocês também.|qual2
Comprar castanhas de um menino|É o irmão mais novo. A mãe é que manda na negociação.|fama2 qual1
Ir ao porto buscar canela|Veio um saco e um marinheiro com muitas opiniões.|qual3 cx-2
Secar tomates no telhado|Os pombos passaram a frequentar.|qual2
Pedir sal a um lugar distante|Chegou com areia, conchas e razão.|qual2 cx-1
Usar só o que cresce a um dia de viagem|O pão ficou com sotaque.|fama4
Contar cada saco no mesmo dia|Faltavam dois. O gato estava deitado em cima.|perda-2
Achar um uso para as cascas de laranja|Agora há fila pelas cascas. As laranjas sobram.|cx4
Encomendar chocolate de verdade|{b} chorou um pouco. Disse que foi a farinha.|qual3 cx-2 t2
Fazer o próprio queijo|O primeiro ficou bom. O segundo ficou perto do gato.|qual2 t2
`],
rua: ["A padaria na rua", `
Levar pão quente ao ponto de ônibus|O motorista atrasou de propósito.|fama4
Patrocinar o time da rua|Perderam de nove. Comeram como campeões.|fama4 cx-2
Mandar pão para um bairro alagado|Foram trezentos. Voltaram trezentos sacos, lavados e dobrados.|fama9 cx-3
Pôr uma barraca na feira|Venderam tudo até as nove e ficaram conversando até o meio-dia.|cx6
Fazer uma corrida de baguetes|O bastão chegou menor a cada troca.|fama4
Desfilar com um pão gigante|Um cachorro acompanhou o cortejo do começo ao fim. Do pão.|fama3
Dar aula de pão na praça|Todos levaram a massa para casa. Vários ônibus ficaram com cheiro bom.|fama5
Assar o bolo de aniversário da cidade|Escreveram a idade errada. A cidade agradeceu.|fama6 cx-2
Mandar um pão a cada morador novo|Uma família achou que era engano e devolveu. Insistiram.|fama5 mov1
Fazer uma parceria com a sopa da igreja|A sopa melhorou. O pão ficou mais humilde.|fama4
Trocar pão por flores com a florista|A padaria cheira a rosa. A florista, a rosca.|fama3
Pintar a calçada com giz e farinha|Choveu. Virou panqueca.|fama2 t3
Fornecer para uma festa na avenida|O bolo atravessou a cidade em quatro joelhos.|cx7
Levar o forno pequeno para o parque|Fizeram um piquenique em volta sem pedir licença.|fama4 cx2
Acordar a rua com o cheiro, de janela aberta|Desceram de chinelo, como em sonho.|mov4
Fazer um calendário com os pães do ano|Julho é uma broa. Julho sumiu das paredes, mordido.|fama3 cx1
`]
},
tarefas: `
Pedir a {n} um pão que ninguém fez ainda|Tem banana e coragem. Vendeu seis, a clientes corajosos.|fama3 eu5
Pedir que {n} abra a casa por uma semana|Abriu às quatro e varreu a rua até a esquina.|t2 eu5
Pedir que {n} prove tudo antes de sair|Provou. No quinto dia, pediu clemência e uma salada.|qual3
Pedir que {n} arrume a vitrine como quiser|Pôs os doces por ordem de tristeza. Vendeu mais que por tamanho.|mov3 eu4
Pedir que {n} convença a freguesa que nunca sorri|Ela não sorriu. Mas voltou no dia seguinte, para não sorrir de novo.|fama3
Pedir que {n} anote quantos pães sobram|Sobram nove. Desde então, sobram três.|perda-3
Pedir que {n} ensine a trança de seis pontas|Três pessoas saíram trançadas. A massa também.|t4 hab2
Pedir que {n} negocie a farinha|Voltou com desconto, um boné e um convite para jantar.|cx4 fama1
Pedir que {n} escreva os nomes nos bolos|"Feliz aniversário, Creiçom." O Creiçom adorou.|fama3
Pedir que {n} descubra por que o forno estala|É saudade, disse. Era um parafuso.|qual2
Pedir que {n} faça o café por um mês|Ninguém mais dormiu, nem quis.|mov2 t2
Pedir que {n} atenda quem reclama|Ouviu, concordou e deu um pão de queijo. Funciona sempre.|fama4
Pedir que {n} desenhe um uniforme|Tem bolso para a pinça e um para o biscoito.|t4
Pedir que {n} faça um bolo de casamento|Chegou inteiro. {n} chegou depois, aos pedaços.|cx5 eu4
Pedir que {n} cuide do fermento no feriado|Levou o pote para casa. Dormiram na mesma sala.|qual3 eu3
Pedir que {n} invente um salgado para a tarde|Acaba às três e meia. A tarde ficou menor.|mov4
Pedir que {n} leve pães ao asilo|Voltou às nove, com uma receita e um cachecol.|fama5 eu5
Pedir que {n} pese os pães, um por um|Eram todos iguais. {n} ficou um pouco triste com isso.|qual2
Pedir que {n} chame os clientes pelo nome|Errou dois. Os dois mudaram de nome, por gentileza.|fama4
Pedir que {n} arrume o depósito|Achou uma fôrma em forma de cisne. O cisne agora é sexta-feira.|perda-2 fama1
`,
personas: `
Acorda antes do galo e reclama dele|Diz que a massa entende quando se fala baixo.|Nunca viu o fim de um filme. Dorme às oito.|Tem as mãos quentes. Não consegue fazer massa folhada e não se perdoa.|Quer um dia de sol, só um, para ver a rua às dez da manhã.|Dar a manhã|0|eu36 qual2|Sentou no banco da calçada e cumprimentou todos os clientes. Ninguém reconheceu. {n} achou ótimo.
Conta os doces com os olhos e acerta|Fez uma flor de açúcar tão fina que ninguém teve coragem de vender.|Treina letras de confeito no próprio braço.|Chora com casamento. Já chorou no de gente que não conhece.|Quer entrar num concurso de confeitaria.|Pagar a inscrição e o açúcar|5|fama9 hab8 eu12|Fez a padaria inteira em miniatura, com você na porta. Ficou em segundo. O primeiro era um castelo, "sem ninguém dentro", disse {n}.
Sabe o pão de cada freguês antes do bom-dia|Percebeu que a moça do 12 estava grávida pelo tanto de broa.|Guarda o troco esquecido numa lata com nomes.|Uma vez atendeu a fila inteira em nove minutos. Está anotado na parede.|Quer uma entrada só para quem tem dificuldade de andar.|Fazer a entrada|6|fama8 mov2 eu16|O senhor da bengala chegou primeiro e segurou a porta para os outros.
Põe canela em tudo, inclusive onde não vai|Tentou parar com a canela. Durou uma terça-feira.|Veio de uma cidade onde o pão é chato e largo. Sente falta.|Escuta novelas antigas no rádio e discute com elas.|Quer vender o pão da sua cidade.|Pôr o pão chato na vitrine|2|mov5 fama4 eu20|Na segunda semana, entrou uma pessoa com o mesmo sotaque. {n} saiu de trás do balcão.
Só confia em balança|Desconfia de quem cozinha "no olho". Mediu o olho.|Reformou a receita do sonho em gramas. Ficou igual, mas com provas.|Tem um caderno do tempo: umidade, vento, pão.|Quer uma balança de verdade, de precisão.|Comprar a balança|4|qual5 perda-3 eu16|Descobriu que o pão francês emagrecia no inverno. Corrigiu. Ninguém notou, e era esse o ponto.
Entrega o pão e a notícia|Sabe quem mudou, quem voltou e quem finge que viajou.|Pedala sem as mãos quando acha que ninguém está olhando.|Já salvou um gato, um guarda-chuva e um noivado no mesmo trajeto.|Quer uma bicicleta com cesto na frente e atrás.|Comprar a bicicleta|3|mov4 eu24|Pintou o nome da padaria nela. Ao lado, menor, o seu.
Trata a massa como visita|Pede licença antes de sovar.|Faz pequenos pães com a sobra e deixa na janela, para ninguém em especial.|Não come pão. Contou isso como quem confessa um crime.|Quer fazer pão para quem não pode comer trigo.|Dar um canto e um forno só para isso|7|mov4 fama6 eu18|O primeiro cliente comeu em pé, em silêncio. Fazia onze anos.
`,
papo: `
Perguntou se pão dorme. Você disse que sim, "pão dormido". Ficaram os dois pensando.
Contou que sonha em fornadas: de vinte em vinte minutos.
Tem farinha no cabelo desde sempre. No casamento de um primo, acharam que era confete.
Disse que dá para conhecer uma pessoa pela casca que ela escolhe.
Acha que o padeiro inventou o relógio, e não o contrário.
Pediu silêncio: o pão estava cantando. A casca estala quando esfria. Você ouviu.
Lembra do dia em que faltou luz e assaram à vela. "Ficou romântico e cru."
Confessou que come a ponta do pão no caminho. Você sabia pela ponta.
`,
sit: `
fermento>fermento2:4|O pote quebrado|O pote do fermento antigo caiu. Restou uma colher, no caco maior.|Alimentar a colher, noite e dia|qual3 t5|Fizeram turnos. No sexto dia, borbulhou. {a} ligou para todo mundo às quatro da manhã.|Começar um fermento novo|qual-2 cx1|É jovem e ansioso. O pão cresce para os lados.
<fermento2|A colher que virou balde|O fermento salvo do caco dá para três padarias. Gente de longe pede um pouquinho.|Dar uma colher a quem pedir|fama9|Hoje há pão seu, de certa forma, em catorze cidades.|Vender em potinhos|cx9 fama2|Vêm com certidão de nascimento. As pessoas emolduram a certidão.
rato|Um visitante|Na hora do movimento, um ratinho atravessou o balcão. Com calma.|Fechar e limpar tudo, na frente de todos|cx-6 fama5|Uma cliente trouxe a própria vassoura. Reabriram às três, com fila.|Dizer que era um hamster|fama-3 cx1|Uma criança perguntou o nome do hamster por três semanas.
menino_moeda|A moeda|Um menino compra um pão por dia com uma moeda que não vale mais.|Aceitar a moeda|fama5|Vocês guardam num vidro. O vidro está quase cheio.|Perguntar em casa se está tudo bem|fama4 cx-1|Não estava. Agora são cinco pães, e a mãe ajuda aos sábados.
sonho|O recheio trocado|{b} trocou o açúcar pelo sal em duzentos sonhos. Já saíram quarenta.|Correr atrás de cada um|fama6 cx-2|Recuperaram trinta e oito. Dois clientes gostaram.|Pôr uma placa: "sonho salgado, só hoje"|cx4 fama2|Pedem até agora. Vocês fingem que foi de propósito.
rede|A padaria do mercado|O mercado grande abriu uma padaria. O pão sai por metade do seu preço, e quente.|Baixar o preço|cx-7 mov3|Empatou. Os dois perdem dinheiro com muita elegância.|Fazer um pão que eles não sabem fazer|qual4 fama4|O gerente deles compra aqui. De boné.
noiva|O bolo de sábado|A noiva pediu um bolo de cinco andares. A escada do salão é de caracol.|Montar lá em cima, andar por andar|cx6 fama3|{a} subiu e desceu trinta e uma vezes. Dançou sentindo cada uma.|Convencer a noiva a casar no térreo|fama4 cx4|Casou ao lado do bolo. Está em todas as fotos, mais alto que o noivo.
insonia|A luz às três|Um vizinho não dorme. Vem até a porta às três, todas as noites, e olha o forno.|Convidar para entrar|fama4 t4|Sabe sovar. Era o sono que faltava ter o que fazer.|Mandar um pão quente e uma cadeira|fama3|Dorme na cadeira. {b} põe um pano por cima.
trigo|O preço do trigo|A farinha dobrou em um mês. Choveu onde não devia.|Subir o preço e explicar num cartaz|cx3 fama2|Leram até o fim. Um professor corrigiu uma vírgula e pagou.|Fazer pães menores|cx4 fama-4|A régua apareceu no balcão no segundo dia.|Segurar o preço|cx-8 fama6|Foi um mês magro. O pão, não.
heranca|A receita da Dona Alzira|Uma cliente de noventa anos quer deixar a receita da rosca para vocês. Com uma condição: nunca mudar nada.|Aceitar|qual4 fama4|Está escrita num papel de embrulho. Diz "forno até ficar bonita".|Pedir licença para melhorar|fama1 t2|Ela riu por um minuto inteiro. "Tente." Vocês tentaram. Ela tinha razão.
fiscal|A visita da vigilância|Uma pessoa de prancheta mede a distância entre a pia e o forno. Faltam doze centímetros.|Mudar a pia|cx-5 qual2|Atrás dela havia um azulejo assinado por quem construiu a casa.|Pedir um prazo|fama-1 cx-1|Deram noventa dias. No octogésimo nono, mudaram a pia.
greve_onibus|Sem ônibus|A cidade parou. {a} não consegue chegar, e o pão das seis não espera.|Buscar de carro|t6 cx-1|Foram cantando. O pão saiu às seis e nove.|Abrir com quem mora perto|mov1 t2|Três vizinhas enrolaram pão. Uma pediu emprego. A outra, um sonho.
premio>premio2:3|O melhor pão|Um jornal vai escolher o melhor pão da cidade. Há um formulário e um padre no júri.|Inscrever o pão francês|fama7|"Simples e certo", escreveram. Vocês leram em voz alta, duas vezes.|Inscrever a broa da casa|fama5 mov2|Terceiro lugar. A broa ganhou uma fitinha e um ar de importância.
<premio2|O diploma na parede|Depois do prêmio, vem gente que tira foto e não compra. A fila dos antigos cresceu.|Fazer uma fila para quem mora na rua|fama4 mov1|O critério é saber o nome do gato.|Vender o "pão do prêmio" mais caro|cx8 fama-2|É o mesmo pão. Dizem que é outro. Talvez seja.
incendio|Fumaça às cinco|Um pano pegou fogo perto do forno. Foi pequeno, mas a parede ficou preta.|Pintar na mesma manhã|cx-4 t3|Abriram ao meio-dia, com cheiro de tinta e de coragem.|Deixar a marca e escrever a data|fama4|Os clientes tocam nela para dar sorte.
gemeas|Duas clientes, um pedido|Duas irmãs encomendaram o mesmo bolo, com o mesmo nome, para o mesmo pai, em festas diferentes.|Avisar as duas|fama5 cx-1|Fizeram uma festa só. O pai cortou o bolo com as duas segurando a faca.|Entregar os dois e ficar em silêncio|cx4|O pai comeu dois bolos e guardou o segredo.
vizinho_cheiro|O vizinho de cima|O morador de cima quer processar a padaria: engordou nove quilos por causa do cheiro.|Levar a chaminé mais alto|cx-6 fama2|Agora quem engorda é o terceiro andar.|Oferecer pão e uma caminhada|fama5 t2|{a} e o vizinho andam às seis da tarde. Param aqui no fim.
aposentado|O último dia de Seu Lúcio|Seu Lúcio compra aqui desde antes de você. Vai morar com o filho, longe.|Mandar o pão pelo correio todo mês|fama5 cx-1|Chega duro. Ele diz que é assim que gosta. Mente bem.|Dar a cadeira em que ele sentava|fama6|Foi no caminhão, em cima de tudo, como um rei.
moinho@4|O moinho à venda|O moinho que faz a sua farinha vai fechar. O dono oferece a vocês antes de oferecer a um depósito.|Entrar na sociedade|cx-14 renda9 qual2|O moinho gira torto e canta. Agora é em parte seu.|Ajudar a achar comprador|fama4|Ficou com três padeiros. Você tem preço de amigo.
panetone|O Natal em novembro|{b} quer começar os panetones agora. Você acha cedo.|Começar|cx7 t-1|Em dezembro não sobrou nenhum, nem força.|Esperar dezembro|cx3 t3|Fizeram à noite, com música. Alguns têm fruta demais, por entusiasmo.
padeiro_rival|A proposta|A padaria de cima quer contratar {a}. Mandaram um pão com um bilhete dentro.|Cobrir a oferta|cx-5 t6|{a} comeu o pão e devolveu o bilhete, com correções.|Mandar um pão de volta com outro bilhete|fama3 t4|"Tentem de novo com mais sal." Pararam.
turista|O ônibus errado|Quarenta turistas entraram achando que era o museu.|Fazer uma visita guiada ao forno|fama6 cx5|{b} inventou três séculos de história. Aplaudiram o rolo de massa.|Indicar o caminho e vender o lanche|cx6|O museu ligou: chegaram todos com açúcar no nariz.
escola_visita@2|Trinta crianças|A escola quer trazer uma turma para ver como se faz pão.|Fechar a manhã para eles|fama7 cx-2|Um perguntou se o forno tem medo do escuro. Ninguém mais apagou a luz de lá.|Ir à escola com a massa|fama5|A massa cresceu durante a aula de matemática e provou um teorema.
idade_forno@6|O forno cansado|O forno antigo racha a cada fornada. O técnico balançou a cabeça como médico.|Trocar por um novo|cx-16 qual4|O antigo virou lareira das mesinhas. Está melhor de vida.|Remendar mais uma vez|cx-3 qual-2|Aguenta. Range nas segundas.
filha_rua@8|A menina dos sábados|A criança que vinha de mãos dadas comprar pão tem dezoito anos e pede trabalho.|Contratar para os sábados|t5 fama3 cx-2|No primeiro dia, deu a uma criança o biscoito que ganhava de vocês.|Ajudar a achar um curso|fama5|Escreve de lá. Diz que o pão do curso é "correto".
foto_antiga@5|A foto no jornal|Acharam uma foto da sua esquina de muito tempo atrás. Já havia ali uma padaria.|Procurar a família dos antigos donos|fama7|A neta trouxe a pá do forno. Está na parede, com o cabo gasto no lugar da mão.|Pintar a data na fachada|fama4 cx-1|Agora vocês são antigos também.
pao_guerra|A receita da falta|Uma freguesa traz a receita do pão que faziam quando não havia farinha. Leva casca de batata.|Fazer por um dia|fama6|Os mais velhos comeram devagar. Os mais novos ficaram quietos.|Guardar no caderno da casa|t3 qual1|Está na primeira página. As outras ficaram com melhores modos.
sem_acucar|O médico do bairro|O doutor pediu, em voz alta, que vendessem menos açúcar aos pacientes dele. Estava comendo um sonho.|Criar uma prateleira com menos açúcar|mov4 fama3|O doutor recomenda. E continua no sonho, "por estudo".|Dar a ele a lista de quem comprou bolo|t3 fama-1|Ele leu, encontrou a própria mulher e devolveu a lista.
`
}));
