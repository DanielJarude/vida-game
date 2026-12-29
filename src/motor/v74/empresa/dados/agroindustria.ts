/** VIDA 74 · Agroindústria: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('agroindustria', {
lugares: `
recebe|O recebimento da safra|balanca sacos caminhao +trator +silo +hortifruti +luz
torra|Tachos e torradores|forno tanque barril +forno +relogio +chamine +esteirar
prova|A sala de prova|mesao cadeiras prateleirinha +balanca +microscopio +lousa +luz
embala|Embalagem e depósito|esteirar caixas caixas +robo +estante +carrob +caixas
campo|A estrada e o campo|arvore horta casinha +trator +silo +barraca +canteiro
`,
papeis: ["produção", "compra da safra", "expedição"],
treino: "Torra|Classificar grãos|Prova|Caldeira|Higiene|Embalagem|Negociar safra|Frete|Manutenção|Fermentação|Estoque|Falar com produtor",
obras: `
recebe|O recebimento|balan||Aferir a balança diante de todos|1|Errava a favor da casa havia dez anos. Pagaram a diferença.|fama9 cx-2
recebe|O recebimento|cobre|balan|Cobrir o pátio de descarga|11|A chuva agora bate no telhado e vai reclamar em outro lugar.|perda-5
recebe|O recebimento|silo|cobre|Erguer um silo|22|De cima se vê a serra, três igrejas e quem está atrasado.|perda-6 mov4
recebe|A seleção|mesa||Pôr mesas de seleção à mão|4|Doze pares de olhos. Um deles acha um grão torto a dois metros.|qual5
recebe|A seleção|peneira|mesa|Comprar uma peneira que separa por tamanho|12|Os grandes para um lado, os pequenos para outro, as pedras para o Zeca.|qual4 perda-3
torra|O calor|termo||Trocar os termômetros|2|O velho dizia "quente". Era pouca informação.|qual4
torra|O calor|torrador|termo|Comprar um torrador maior|28|Ronca como avô e cheira como domingo.|mov7 renda5
torra|O calor|casca|torrador|Queimar a palha no lugar da lenha|9|A mata em volta suspirou.|perda-5 fama4
torra|As receitas|rapad||Fazer rapadura e melado|6|A primeira leva quebrou um dente. A segunda, um recorde.|renda6 mov3
torra|As receitas|polpa|rapad|Fazer polpa de frutas|14|O cajá, que caía no chão, viaja agora de caminhão gelado.|renda8 perda-3
torra|As receitas|farinha|rapad|Moer farinha na pedra|10|A pedra veio de um moinho afogado por uma represa. Ainda sabe o ofício.|renda6 qual4
prova|A prova|mesa2||Provar cada lote antes de sair|1|Silêncio, colher, barulho feio, veredito.|qual6
prova|A prova|lab|mesa2|Montar um laboratório pequeno|13|Descobriram o que dava gosto de terra: era terra.|qual6 perda-2
prova|A prova|mistura|mesa2|Criar a mistura da casa|4|Três fazendas, uma altitude e um palpite de {b}.|mov5 qual3
prova|O nome|especial|mistura|Fazer lotes especiais numerados|7|O lote 14 foi vendido a um japonês que chorou, segundo o intérprete.|renda8 fama5
prova|O nome|concurso|especial|Mandar amostras a concursos|2|Voltou uma medalha e uma carta. A carta era melhor.|fama8 mov3
embala|A embalagem|saco||Trocar o saco por um que conserva|5|Abre-se, e a cozinha da pessoa vira uma estrada de terra às seis da manhã.|qual5 mov3
embala|A embalagem|origem|saco|Pôr o nome do produtor em cada pacote|1|Seu Nestor comprou o próprio café três vezes, para mostrar.|fama9 mov3
embala|A embalagem|linha|saco|Montar uma linha de embalagem|21|Quarenta por minuto. {c} dá um tapinha em cada um, quando pode.|mov7 perda-2
embala|O depósito|rato||Vedar o depósito|4|Os ratos se mudaram para a concorrência, com malas.|perda-6
embala|O depósito|frio|rato|Construir uma câmara fria|19|O calor de fevereiro fica do lado de fora, de chapéu na mão.|perda-4 qual3 renda3
campo|Os produtores|preco||Combinar o preço antes da colheita|2|Os produtores dormiram. Alguns, pela primeira vez desde outubro.|fama9 perda-2
campo|Os produtores|tecnico|preco|Mandar um agrônomo às fazendas|6|O caderno dele tem lama, contas e receitas de bolo.|qual6 fama5
campo|Os produtores|muda|tecnico|Dar mudas a quem planta pouco|4|Em quatro anos, a serra trocou de verde.|fama8 perda-2
campo|A visita|loja||Abrir uma lojinha na estrada|7|Param para o banheiro e saem com nove quilos.|renda7 mov4
campo|A visita|trilha|loja|Receber turistas na colheita|5|Colheram pouco, fotografaram muito, compraram bastante.|renda6 fama6
campo|A visita|fora|loja|Vender para outros países|16|O contêiner saiu com flores de alguém. A alfândega estranhou.|renda10 mov4
`,
ano: {
recebe: ["No recebimento", `
Comprar a safra inteira de um sítio pequeno|A família parou de vender a vaca todo ano.|fama8 perda-1
Ficar de plantão na noite da colheita|O último caminhão chegou às três, com os faróis amarrados.|t3 perda-3
Recusar um lote molhado|O produtor aprendeu a secar no telhado. O próximo veio cantando.|qual5
Pagar na hora a quem chega de carroça|A mula foi a primeira a perceber que o dia era bom.|fama7
Achar um grão que ninguém conhece|Era de um pé perdido na mata. Tem gosto de jasmim. Fizeram mudas.|qual6 fama4
Comprar tudo de quem perdeu metade no granizo|Os frutos feios deram a melhor polpa do ano.|fama9 perda-2
Ensinar a molecada a classificar|Uma menina de nove anos achou três defeitos no lote do pai.|fama6 qual2
Receber laranjas demais|Suco, doce, licor, guerra. A guerra durou o almoço.|perda-3 t5
Pesar um caminhão com o motorista dentro|Noventa e um quilos de diferença. Era o motorista e o almoço.|perda-2 t2
Fazer um churrasco para os que carregam sacos|Um deles ergueu dois sacos e o cozinheiro.|t8
Trocar uma tonelada por um conserto|O telhado e a safra saíram ganhando.|perda-3 cx3
Guardar uma amostra de cada safra|A de um ano de geada tem gosto de teimosia.|qual4 fama3
Rezar pela chuva com os produtores|Choveu na terça. O padre pediu a parte dele em farinha.|fama5 t3
Descarregar um caminhão tombado|Vieram quarenta vizinhos. Só faltou uma saca; devolveram na quinta.|perda-4 fama4
Provar a cana na boca, no pé do caminhão|Doce, doce, briga, doce.|qual4 t2
Contar quantas mãos tocaram um pacote|Quarenta e sete. Escreveram no pacote.|fama8 mov2
`],
torra: ["Nos tachos", `
Mexer o tacho por seis horas|{a} tem hoje um braço de goiabada.|qual5 t2
Ouvir o café estalar|O segundo estalo é o que importa. Todos prenderam o ar.|qual6
Salvar uma leva que passou do ponto|Virou licor. Ninguém reclama do erro, só do preço.|perda-3 mov2
Fazer uma receita do tempo dos bisavós|Leva cinza, luar e um "até dar". Deu.|qual5 fama4
Acender a caldeira no primeiro frio|A fábrica inteira ficou com cheiro de infância.|t5
Trocar o açúcar por melado|Os antigos aprovaram com um grunhido. É nota dez.|mov4 qual2
Deixar as crianças rasparem o tacho|Voltaram para casa como se tivessem brigado com um urso doce.|fama7
Torrar para a cidade sentir|Abriram as chaminés às seis. O cinema registrou queda.|mov5 fama3
Consertar o tacho de cobre|O tacheiro tem noventa anos e um martelo que canta.|qual4 perda-1
Inventar uma farofa|Leva três farinhas e um segredo que é, na verdade, pressa.|mov5
Fazer paçoca no pilão, um dia por ano|Na marreta certa, até o contador ficou feliz.|t6 fama3
Medir a doçura de cada tacho|O número quatro mente. É mais doce do que diz.|qual5
Cozinhar com lenha de poda|Defumou sem querer. Agora é linha premium.|perda-3 mov3
Apagar um começo de incêndio com garapa|Caramelizou a porta.|t4 perda-2
Passar a receita a quem chega|"Olhe, cheire, erre. Nessa ordem."|qual4 t3
Fazer o maior pé de moleque da serra|Usaram uma porta. Era da sala da diretoria.|fama6 mov3
`],
prova: ["Na sala de prova", `
Provar às cegas com os concorrentes|O vencedor foi um pacote que ninguém trouxe.|fama5 qual4
Descobrir uma nota de goiaba no café|O cafezal fica ao lado de uma goiabeira. Conversam.|qual5 mov2
Convidar uma cozinheira famosa|Provou nove farinhas em silêncio e levou a décima escondida.|mov5 fama4
Ensinar a cidade a coar|Um senhor coava errado desde o casamento. A esposa sabia.|fama6 mov2
Provar com quem nunca provou|"Tem gosto de colo", disse uma menina.|qual4 fama5
Fazer um concurso entre os produtores|Venceu Dona Alzira, com nove pés no quintal.|fama9 qual3
Mandar provas aos embaixadores|Um deles pediu exílio e um quilo.|mov4 fama3
Comparar o doce de hoje com a memória dos velhos|"Era mais doce." "Não era, nós é que éramos."|qual4 t3
Escrever as sensações de cada lote|"Lembra uma varanda." Venderam por causa da varanda.|mov5
Dar um lote ruim de propósito para testar a equipe|Todos perceberam. Um foi muito educado.|qual5 t2
Provar a safra do vizinho rival|Era melhor. Compraram dele.|qual5 fama3
Fazer uma noite de histórias e café|Ninguém dormiu até quarta.|fama6 mov2
Guardar silêncio por uma hora de prova|Ouvia-se o vapor.|qual5
Criar um sorvete de rapadura|{c} fez nove versões, por rigor e gula.|mov5 t3
Acertar a safra pelo gosto|{b} disse o ano, o morro e quem estava bravo naquele dia.|qual5 fama3
Levar o doce a quem não pode mais viajar|Seu Lino provou e disse o nome da rua onde nasceu.|fama9
`],
embala: ["Na embalagem", `
Escrever recados por dentro da tampa|"Hoje foi dia de chuva aqui." As pessoas respondem.|fama8 mov2
Embalar com as avós da cidade|Conversaram tanto que os pacotes saíram quentes.|t5 fama4
Fazer uma lata que ninguém joga fora|Guarda botões em metade do estado.|mov6 fama3
Trocar o plástico por palha|As vacas também aprovaram.|fama6 perda-2
Contar o depósito num domingo|Faltavam oito e sobrou um primo.|perda-4 t2
Fechar a carga com o motor já ligado|O último saco entrou com o caminhão andando.|cx5 t3
Fazer pacotes de meio quilo para quem mora só|Um viúvo escreveu: "vocês pensaram em mim".|fama8 mov3
Deixar a equipe desenhar um rótulo|Tem um galo que parece {a}.|t6 mov3
Mandar cestas ao fim do ano|Uma foi devolvida cheia de jabuticabas.|fama6 cx-1
Refazer o empilhamento|Cabe o dobro. A empilhadeira se sentiu ofendida e depois útil.|perda-4
Esconder um bilhete premiado|Quem achou pediu, no lugar do prêmio, para ver a torra.|mov6 fama4
Consertar a seladora com um garfo|Está assim há meses. Não toquem no garfo.|perda-2 t3
Imprimir a foto da colheita no pacote|Os colhedores compraram a primeira caixa.|fama8
Acompanhar um pacote até a cozinha de alguém|Era uma cozinha azul. Convidaram para o almoço.|fama7 qual2
Fechar uma encomenda de vinte mil|{c} sonhou com barbante por uma semana.|cx9
Dar aos empregados o primeiro da leva|Cheiram antes de levar. Todos cheiram.|t7
`],
campo: ["Pela estrada e no campo", `
Colher junto, um dia inteiro|Às quatro da tarde, a serra parecia mais alta.|t6 fama6
Buscar a safra de um sítio sem estrada|Vieram dez mulas e uma nuvem.|fama7 perda-2
Fazer uma ponte para os caminhões|As crianças também passam, para a escola.|fama9 perda-2
Contar a história do vale na escola|Dona Alzira corrigiu duas datas e um casamento.|fama6
Replantar a beira do rio|Voltaram os peixes e um senhor com uma cadeira.|fama8 qual3
Montar uma cooperativa com os pequenos|São sessenta e um. Votam até a cor do portão.|perda-4 fama7
Levar o café à cidade que nunca o provou|Uma praça, um fogareiro e uma fila tímida.|mov6 fama3
Dar crédito em sementes|Devolvem em sacos e em notícias.|fama8 perda-1
Visitar o produtor mais distante|Chegaram à noite. Ele tinha posto a mesa desde o meio-dia.|fama7 qual2
Fazer uma feira da colheita|Dançaram sobre a lona. O milho fez parte.|mov5 fama5
Ajudar numa praga de gafanhotos|Panelas, fumaça e gritaria. O céu clareou às cinco.|fama8 perda-2
Trazer os filhos de volta para o campo|Três voltaram. Um trouxe um computador e uma noiva.|fama7 qual2
Plantar sombra no meio do cafezal|O café amadurece devagar, como quem pensa.|qual6
Defender os produtores numa reunião em Brasília|{a} levou um pacote e deixou a sala cheirosa e calada.|fama8
Pôr placas com os nomes das fazendas|"Sítio Quase Lá." Fica quase lá.|fama5 mov2
Ver a florada|Durou três dias. A serra ficou branca e ninguém trabalhou direito.|t7 qual1
`]
},
tarefas: `
Pedir que {n} acerte a torra do lote novo|Parou nove segundos antes de todos. Certíssimo.|qual6
Pedir que {n} negocie a safra do ano que vem|Voltou com um contrato e um leitão.|perda-4 fama2
Pedir que {n} mexa o tacho da manhã|Cantou baixo. O doce gosta.|qual4
Pedir que {n} prove trinta amostras|À noite, viu cores.|qual5
Pedir que {n} conserte a esteira|Usou uma peça de bicicleta. Tem até campainha.|perda-3 t2
Pedir que {n} ache lugar para mais dez toneladas|Achou onze.|perda-4
Pedir que {n} fale com o produtor zangado|Consertaram uma cerca juntos. Vendeu tudo.|fama6 perda-1
Pedir que {n} faça a farinha mais fina|Um espirro levou a primeira tentativa.|qual5 t2
Pedir que {n} leve amostras à capital|O dono do café mais caro pediu bis e desconto.|mov5 cx3
Pedir que {n} escreva o rótulo|"Doce de leite. Leite e paciência."|mov4 fama2
Pedir que {n} vigie a secagem|Correu com a lona sete vezes. A nuvem se divertiu.|perda-3 qual2
Pedir que {n} receba a escola|Todas as crianças querem trabalhar na raspa do tacho.|fama6
Pedir que {n} estude o mercado de fora|"Na Noruega, tomam mais do que nós dois juntos."|mov5
Pedir que {n} faça a manutenção da caldeira|Falou com ela por meia hora. Responde em pressão.|qual5 perda-1
Pedir que {n} faça um doce com o que sobrou|Casca de laranja. A fila deu na estrada.|perda-4 mov2
Pedir que {n} organize a festa da colheita|Teve sanfona, bolo e um discurso muito curto, a pedidos.|t7
Pedir que {n} cuide do frete|O caminhão que voltava vazio volta com adubo.|perda-4 cx2
Pedir que {n} conte os sacos|Dormiu no 340, em cima do 341.|perda-2 t2
Pedir que {n} visite as fazendas novas|Trouxe terra nas botas e três nomes bons.|qual4 fama3
Pedir que {n} vá ver a florada|Voltou com uma flor atrás da orelha e sem relatório.|eu9
`,
personas: `
Prova e diz de que lado do morro veio|"Sol da manhã. E alguém regou demais."|Não usa perfume, não come pimenta, não gosta de promessas.|Já reconheceu a própria mãe num doce de feira.|Quer fazer um curso com os maiores provadores.|Pagar a viagem e o curso|7|qual7 fama4 eu22|No exame final, erraram de xícara. {n} avisou. Era o exame.
Mexe o tacho e o assunto|Sabe a hora do ponto e a de mudar de conversa.|Tem uma colher de pau mais velha que a fábrica.|Conta histórias que duram exatamente uma leva.|Quer registrar as receitas que só os velhos sabem.|Bancar as visitas e um livro|3|fama11 qual4 eu22|Uma senhora só contou o segredo quando o tacho ferveu. Era cantar.
Compra safra olhando o céu|Erra menos que o rádio.|Conhece cada porteira e o cachorro de cada porteira.|Leva sempre um pão, para quem a colheita foi ruim.|Quer um fundo para os anos de geada.|Criar o fundo da geada|7|fama13 perda-3 eu22|Geou no segundo ano. Nenhum dos pequenos vendeu a terra. {n} passou em cada porteira para conferir.
Conversa com a caldeira|Chama de "minha senhora".|Dorme com um ouvido na pressão.|Uma vez sentiu um chiado no meio de um casamento e saiu correndo. Era a hora.|Quer trocar a caldeira velha antes que ela decida sozinha.|Comprar outra|13|qual5 t7 eu20|A velha está no jardim, com flores na boca. {n} dá bom-dia às duas.
Empilha como quem reza|Em seis anos, não caiu um saco.|Carregou caminhão desde os quinze. As costas têm opinião sobre isso.|Sabe quanto pesa qualquer coisa. Inclusive certas pessoas.|Quer que ninguém mais carregue sessenta quilos no ombro.|Comprar esteiras e carrinhos|8|t9 perda-3 eu22|No primeiro dia, as pessoas foram embora em pé. Uma dançou.
Voltou da cidade grande por causa de um cheiro|Era gerente de alguma coisa com ar-condicionado.|Faz planilhas com pó de café nas teclas.|Diz que aqui os problemas têm rosto.|Quer vender direto a quem bebe.|Dar três meses e um orçamento|5|renda8 mov4 eu20|O primeiro assinante mora num farol. Recebe um pacote por mês e devolve o tempo que fez.
`,
papo: `
Disse que a terra não tem pressa, e que é por isso que ganha.
Contou de um ano em que o café foi tão bom que ninguém quis vender.
Acha que se devia servir doce antes das reuniões difíceis.
Perguntou qual é o cheiro da sua casa de criança.
Diz que o mundo se divide entre quem raspa o tacho e quem finge que não quer.
Falou de uma nuvem como quem fala de um parente.
`,
sit: `
geada|A geada da madrugada|Geou. A serra amanheceu branca e o café, preto. Os produtores estão parados na estrada, de chapéu na mão.|Pagar adiantado a safra que vem|fama14 cx-7|Plantaram de novo. Três anos depois, a primeira saca veio com um laço.|Comprar o que sobrou pelo preço cheio|fama10 cx-3 perda-1|Fizeram um lote único: "Inverno". Amargo, no começo. Depois, não.
trabalho_ag|O caminhão coberto|Um fornecedor vende barato demais. {b} seguiu o caminhão: há gente presa na fazenda dele.|Denunciar hoje|fama14 qual2 cx-3|Quarenta e uma pessoas saíram de lá. Seis trabalham aqui. Uma delas prova o café primeiro.|Ir com a polícia e com pão|fama13 cx-4|O pão acabou em silêncio. Um senhor perguntou que dia era.
rival_ag|A marca de dois sabores|Uma gigante quer engolir a sua marca, "manter a essência" e pôr aroma artificial.|Recusar|qual5 fama5|"Aroma idêntico ao natural", dizia a proposta. {a} leu em voz alta, para a caldeira.|Vender só uma linha|cx16 fama-3|O pacote deles tem uma montanha que não existe. O seu, a que se vê da janela.
abelha_ag|As abelhas sumiram|Os produtores dizem que as abelhas sumiram e, com elas, metade da florada.|Pagar pela mudança do veneno|fama9 qual4 cx-4|Voltaram no segundo setembro. O mel veio de brinde, e era de café.|Trazer caixas de abelhas|perda-3 cx-3 fama5|{c} foi quem as descarregou. Está bem, com o rosto mais redondo por uns dias.
fiscal_ag|O bicho no pacote|Uma cliente achou um besouro no pacote e mandou o besouro.|Chamá-la para ver tudo|fama8 qual3|Ela apontou a fresta por onde ele entrou. Consertaram. Ela é a fiscal voluntária de março.|Devolver em dobro e vedar|qual5 cx-1|O besouro foi catalogado. É raro. Está num museu, com o nome da cliente.
navio_ag|O navio parado|Um contêiner inteiro está preso num porto distante. Falta um carimbo; sobra calor.|Mandar {b} com o carimbo|cx5 t2 fama3|{b} pegou três aviões e um triciclo. O café chegou a tempo de ser adorado.|Dar o café ao hospital do porto|fama11 cx-5|Mandaram uma foto: a enfermaria toda, de caneca na mão.
preco_ag|A cotação enlouqueceu|O preço da saca dobrou em uma semana. Os produtores que assinaram contrato estão perdendo.|Pagar a diferença|fama13 cx-6|Quando o preço caiu, no ano seguinte, nenhum deles quis receber menos do que vocês podiam. Nem mais.|Dividir a diferença ao meio|fama8 cx-3|Apertaram as mãos com terra e tinta. Foi justo e todos dormiram.
herdeira_ag>herdeira_ag2:4|O sítio à venda|Dona Alzira, dos nove pés campeões, não aguenta mais a enxada. Um condomínio quer o terreno.|Arrendar e deixá-la mandar|fama9 qual4 cx-2|Ela manda da varanda, com um apito. Os trabalhadores já reconhecem as frases do apito.|Ajudar a achar alguém para tocar|fama8 qual2|Veio um casal com um bebê. O bebê mastigou a terra e aprovou.
<herdeira_ag2|O décimo pé|Dona Alzira morreu na florada. Deixou aos seus cuidados os nove pés e um bilhete: "plantem o décimo".|Plantar com o vale inteiro|fama13|Cada um pôs um punhado de terra. Quarenta mãos para uma muda de um palmo.|Fazer o lote dela, todo ano|qual4 fama9|São onze pacotes. Ninguém os vende: são dados, na varanda, a quem conta uma história dela.
greve_ag|A greve na safra|É o auge da colheita e a equipe parou: trabalham doze horas e veem os filhos por foto.|Contratar mais gente e fazer dois turnos|t11 cx-6|O turno da tarde canta. O da manhã acha que canta melhor.|Dividir o lucro da safra|t9 fama3 cx-4|{a} fez as contas três vezes. A geladeira nova da casa de {c} é, em parte, café.
fogo_ag|A palha em chamas|O monte de palha pegou fogo ao lado do depósito. O vento está a favor do vento.|Formar uma corrente de baldes|t7 fama5|Os produtores desceram com seus tratores e água. O cheiro foi de torra perfeita, disse {b}, tossindo.|Salvar primeiro as amostras antigas|qual4 cx-5 t2|Perderam sacos. As trinta safras estão todas ali, inclusive a da teimosia.
receita_ag|A receita roubada|O doce mais famoso da casa apareceu igual na loja de um ex-funcionário.|Ir provar|fama6 t4|Faltava uma coisa. Você não disse qual. Ele perguntou. Você pediu que voltasse.|Registrar todas as receitas|qual4 cx-1|O escrivão pediu para conferir cada uma, pessoalmente, com pão.
agua_ag|O rio cor de café|A água que vocês devolvem ao rio está escura. Rio abaixo há uma escola.|Construir um tratamento|fama10 cx-8 qual3|A água sai mais limpa do que entrou. Criam peixes nela, por orgulho.|Usar a água na lavoura|perda-4 fama6 cx-2|O capim em volta cresceu com insônia.
turista_ag|O ônibus errado|Quarenta turistas que iam à praia chegaram aqui por engano. Estão de sunga, na serra, a onze graus.|Emprestar casacos e servir tudo|fama9 mov5|Não foram mais à praia. Voltam todo ano, de sunga por tradição e casaco por juízo.|Ajudar a consertar a rota|fama5 cx2|Compraram para a viagem. O motorista errou outra vez, no mês seguinte. Suspeito.
nota_ag|A nota do crítico|Um crítico deu ao seu melhor lote uma nota baixíssima. Os compradores cancelam.|Convidá-lo a provar às cegas|fama8 qual3|Deu a nota mais alta da vida, tirou a venda e pediu desculpas ao pacote.|Olhar o que ele viu|qual6 fama2|Tinha razão numa coisa: o saco. Trocaram o saco e agradeceram, de dentes cerrados.
jovem_ag@1|O filho do produtor|O filho do Seu Nestor quer ir embora para a cidade. O pai pede que vocês "deem um jeito".|Dar a ele o laboratório por um verão|qual4 fama7|Descobriu a goiaba no café. Ficou pela goiaba.|Ajudar a estudar fora|fama8 cx-2|Foi. Escreve toda semana. Pede pó.
seca_ag@1|O ano sem chuva|Não chove há sete meses. Os grãos vieram pequenos e enrugados.|Torrar mais leve|qual5 fama4|Ficou doce e estranho. Um inglês comprou tudo e perguntou quando seria a próxima seca.|Dar água dos poços da fábrica|fama12 cx-3|Fila de carroças e latas. A caldeira parou três dias, sem se queixar.
ouro_ag@2|O pé de ouro|O grão achado na mata, com gosto de jasmim, vale agora mais que ouro. Querem comprar as mudas.|Dividir com os produtores do vale|fama14 mov3|Há jasmim em sessenta quintais. O preço caiu, o vale subiu.|Plantar só para a casa|renda9 mov4 fama-3|Vende por grama. Os vizinhos provam pelo cheiro, da estrada.
certo_ag@2|O selo que falta|Para vender lá fora, é preciso um selo que custa mais do que os pequenos ganham.|Pagar o selo de todos|fama12 cx-6 mov4|O fiscal estrangeiro ficou uma semana e levou uma sobrinha do Seu Nestor. Casaram-se.|Criar um selo do vale|fama9 mov3|Desenhado por Dona Alzira com carvão. Lá fora, perguntam pelo carvão.
maquina_ag@2|A colheitadeira|Uma máquina colhe em um dia o que o vale colhe em um mês. Metade do vale vive da colheita.|Usar só no plano e pagar a formação dos outros|perda-4 fama5 cx-4|Seis viraram operadores, três, provadores, uma, prefeita.|Continuar à mão|qual5 fama6|A máquina não distingue maduro de quase. As mãos, sim.
cafe_l@3|O café sem café|Uma empresa vende "café" feito de sementes torradas de outra coisa, muito mais barato.|Fazer uma prova na praça|fama8 mov4|A vaca lambeu um e recusou o outro.|Fazer um café barato e honesto|mov8 cx-2|"Simples", chama-se. É o que a equipe toma.
satelite_ag@3|O satélite da lavoura|Um programa promete dizer, do espaço, o dia certo da colheita.|Testar contra {b}|qual5 t4 cx-2|O satélite disse quinta. {b} disse quarta. Colheram na quarta à noite.|Dar aos produtores de graça|fama9 cx-3|Olham o telefone, depois o céu. Quando discordam, ganha o céu, na maioria das vezes.
pais_ag@4|O convite do palácio|Um rei quer o seu café num casamento. São novecentas xícaras, quentes, ao mesmo tempo.|Ir com a equipe|fama12 t6 cx2|{a} ensinou o cozinheiro real a esperar o segundo estalo. O rei pediu mais, sem protocolo.|Mandar o café e um bilhete|fama7 cx5|"Não ferva." Ferveram. Pediram desculpas por escrito, em papel com coroa.
velhos_ag@5|As mãos de {c}|{c} já não sente o calor do tacho. São anos demais.|Médico, luvas e outro lugar|t9 qual2 cx-2|Está na prova. Descobriu que a língua compensa.|Parar os tachos por um mês e trocar tudo|t10 qual4 cx-6|Os novos têm cabo longo. {c} mexe de longe, como quem dirige uma orquestra.
netos_ag@6|O moinho afogado|A represa baixou com a seca, e o velho moinho, de onde veio a pedra, apareceu inteiro.|Levar a pedra para uma última moagem lá|fama12 t5|Os mais velhos do vale foram de barco. A farinha tinha um gosto que só eles entenderam.|Fotografar e marcar o lugar|fama7|A água voltou em outubro. Há uma boia com um sino.
cem_ag@7|O décimo pé deu fruto|O pé que plantaram com quarenta mãos deu a primeira colheita: um punhado.|Torrar e servir a quem plantou|t9 fama10|Deu meio gole para cada um. Ninguém falou por um bom tempo, e depois todos.|Plantar os grãos de novo|qual5 fama8|Agora são trinta. Cada um com um apito pendurado.
`
}));
