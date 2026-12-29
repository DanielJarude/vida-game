/** VIDA 74 · Montadora de veículos: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('montadora', {
lugares: `
monta|A linha de montagem|esteirar carro robo +robo +carro +prensa +luz
motor|A casa dos motores|bancada ferramentas elevador +forno +robo +chaves +torno
desenho|O estúdio de desenho|mesao carro lousa +computador +luz +manequim +vaso
pista|A pista de testes|fora carro cones semaforo +carro +caminhao +arvore +poste
patio|O pátio e o porto|fora carro carro fachada +caminhao +onibus +guindaste +trilho
`,
papeis: ["linha de montagem", "engenharia", "pista de testes"],
treino: "Motor|Solda|Pintura|Segurança|Desenho de carros|Eletrônica|Baterias|Test drive|Qualidade|Robôs|Ergonomia|Falar com motoristas",
obras: `
monta|A linha|altura||Pôr o carro na altura de quem trabalha|7|Quatro mil costas se endireitaram na mesma semana.|t10 qual4
monta|A linha|corda|altura|Dar a cada um uma corda para parar a linha|2|Puxaram-na sessenta vezes no primeiro dia. Agora, uma por semana, e todos correm para ver.|qual8 t5
monta|A linha|robos|altura|Robôs para solda e tinta|19|Soltam faíscas às três da manhã, sem plateia. Alguém deixou uma cadeira.|mov7 qual5
monta|A montagem|menos||Fazer o carro com menos peças|10|Tiraram novecentas. O carro emagreceu e parou de ranger.|perda-8 qual3
monta|A montagem|troca|menos|Fazer três modelos na mesma linha|13|A van, o pequeno e o esportivo conversam na fila.|mov8 perda-3
motor|O motor|eco||Fazer um motor que gaste a metade|17|Um taxista telefonou para saber se o marcador estava quebrado.|mov8 fama6
motor|O motor|dura|eco|Fazer um motor que dure trinta anos|15|O departamento de vendas pediu um minuto de silêncio.|qual9 fama7
motor|O motor|elet|eco|Construir um carro elétrico|23|Passou pela cidade sem que ninguém ouvisse. Um cachorro correu atrás de nada.|mov8 fama7
motor|A oficina|peca||Vender peças baratas e fáceis de trocar|3|Os mecânicos da cidade penduraram o retrato da engenheira. Ao lado da santa.|fama11 renda5
motor|A oficina|bateria|peca|Reaproveitar baterias velhas|9|Uma escola no mato acende a luz com a alma de seis carros.|fama8 perda-4
desenho|O desenho|barro||Voltar a esculpir em argila|4|A mão encontra curvas que a tela não sabe.|qual6 mov4
desenho|O desenho|popular|barro|Desenhar um carro que o povo possa pagar|17|Tem quatro lugares, dois porta-copos e nenhuma vaidade.|mov9 fama9
desenho|O desenho|corpo|barro|Desenhar para corpos de verdade|4|Pela primeira vez, a direção alcança a Dona Lurdes, e não o contrário.|qual7 fama6
desenho|A cor|cor||Criar uma cor da casa|2|"Sete da noite de março." Encomendam até geladeiras.|mov5 fama3
desenho|A cor|inclui|corpo|Fazer um carro para cadeira de rodas, de fábrica|8|A porta abre, a rampa desce, a pessoa dirige. Um homem deu a volta ao quarteirão nove vezes.|fama14
pista|Os testes|muro||Bater mais carros de propósito|10|O boneco de testes tem nome, aniversário e fã-clube.|qual9 fama5
pista|Os testes|crianca|muro|Testar com bonecos de crianças|6|Mudaram o banco de trás inteiro. Ninguém dormiu bem até mudar.|qual9 fama8
pista|Os testes|chuva|muro|Construir uma pista de chuva, barro e buraco|9|Copiaram a rua principal. O prefeito reconheceu os buracos.|qual7
pista|A corrida|corre||Montar uma equipe de corrida|14|Chegaram em décimo. A cidade recebeu com fogos e o décimo com lágrimas.|fama9 mov5
pista|A corrida|mulher|corre|Procurar pilotas pelo país|3|A melhor dirigia um caminhão de galinhas. Ultrapassa como quem pede licença.|fama9 mov3
patio|As vendas|vende||Vender com preço único|1|O senhor que pechincha há quarenta anos pediu para pechinchar assim mesmo, por saúde.|fama7 mov3
patio|As vendas|porto|vende|Exportar pelo porto|14|Oitocentos carros num navio. De longe, uma caixa de bombons.|renda10 mov4
patio|As vendas|onibus|vende|Fabricar ônibus|18|O primeiro levou os operários para casa. Bateram palmas nas curvas.|renda9 fama6
patio|O pátio|trem||Levar os carros de trem|11|A estrada ficou com menos cem caminhões e mais um horizonte.|perda-7 fama4
patio|A cidade|escola||Criar uma escola de mecânica|8|O exame final é consertar o carro do professor. Sempre está quebrado.|fama11 qual4
patio|A cidade|volta|escola|Receber de volta os carros velhos|7|Desmontam, separam, derretem. Um deles era o de número 1. Pararam a tempo.|perda-6 fama7
`,
ano: {
monta: ["Na linha de montagem", `
Montar um carro inteiro com a diretoria|Andou. Para trás.|t8 qual2
Soltar um carro por minuto, por um dia|Mil e quatrocentos. O último levou um laço de estopa.|mov7 t1
Puxar a corda por um parafuso que sobrou|A linha inteira procurou de onde era. Era do óculos de alguém.|qual6 t3
Deixar cada um escrever o nome por dentro da porta|Cem mil nomes andam por aí, no escuro, entre lata e lata.|t8 fama4
Dar o carro de número um milhão a quem o montou|Sortearam. Ganhou o rapaz das rodas. Conhecia cada uma.|t10 fama7 cx-1
Fazer a linha andar ao contrário, para aprender|Desmontaram um carro em sete minutos. Havia uma marmita dentro.|qual6 t4
Convidar os primeiros operários|"Aqui ficava a prensa." Tocaram o ar onde ficava.|t7 fama5
Trocar a sirene por um violão gravado|O turno da tarde sai cantarolando em lá menor.|t7
Ensinar um robô a soldar como Dona Aurora|Ela passou três meses mostrando. O robô treme um pouquinho no fim, igual.|qual6 t5
Pintar um carro errado e gostar|Duas cores, sem querer. É a edição mais procurada.|mov7
Apertar tudo à mão, um dia por ano|Os braços lembraram do avô.|t6 qual3
Montar uma ambulância no menor tempo possível|Onze horas. Atendeu o primeiro chamado com a tinta fresca.|fama11
Contar os passos de cada um|O homem do vidro andava dezenove quilômetros por dia. Trouxeram o vidro até ele.|t9 mov4
Fazer uma exposição de carros abertos ao meio|As crianças entraram num meio carro e fizeram viagens inteiras.|fama7
Parar um minuto às quatro, para ouvir|Uma correia pedia socorro.|qual6
Trocar o supervisor que gritava|A produção subiu. O silêncio também tem torque.|t10 mov4
`],
motor: ["Entre os motores", `
Ligar um motor pela primeira vez|Tossiu duas vezes. Vinte engenheiros prenderam o ar e o emprego.|qual6 t5
Fazer um motor de cozinha a partir do de um carro|A batedeira anda sozinha. Tem marcha a ré.|t6 fama4
Quebrar um motor de propósito, por trinta dias|Não quebrou. {a} o cumprimenta quando passa.|qual8
Ouvir um motor com estetoscópio|O cilindro três está apaixonado, diz {b}. Ou solto.|qual7
Fazer um carro andar com óleo de fritura|Cheira a pastel. O trânsito ficou com fome.|fama8 mov3
Pedir a opinião de um mecânico de estrada|"Quem pôs esse parafuso aí nunca teve que tirar." Mudaram o parafuso.|qual7 fama5
Levar o motor ao deserto|Cinquenta e um graus. O motor aguentou; o motorista pediu para voltar no porta-malas, com o gelo.|qual7
Trocar o ronco do esportivo|Testaram onze. O escolhido parece um tio contente.|mov5
Descobrir por que falha às segundas|Domingo à noite, a gasolina assenta. Os homens também.|qual6
Reduzir a fumaça à metade|Uma senhora do bairro abriu a janela pela primeira vez desde a inauguração.|fama10
Fazer o motor caber num carro pequeno|Giraram-no noventa graus. Ninguém tinha pensado. Ninguém admite.|qual7 mov3
Montar um motor transparente|Ficaram olhando as explosõezinhas até o almoço esfriar.|fama6 t5
Resgatar um projeto engavetado|Na capa: "impossível, 1974". Foi possível às quartas-feiras.|qual6 mov4
Fazer um gerador para um hospital com o que sobrou|Funciona há trezentos dias sem um soluço.|fama11
Dar um motor velho a cada escola técnica|Voltaram fotos: um deles hoje é uma mesa, outro, um barco.|fama8
Testar no frio da serra|O óleo virou pudim. Trocaram o óleo e a sobremesa.|qual6 t3
`],
desenho: ["No estúdio de desenho", `
Desenhar um carro para daqui a trinta anos|Não tem volante. Alguém desenhou um, pequeno, por saudade.|fama7 mov3
Modelar um farol na argila até de madrugada|Tem um olhar um pouco tímido. Venderam por causa do olhar.|mov7
Convidar uma turma de seis anos|Pediram asas, sofá e cachorro. O sofá foi aprovado.|mov5 t5
Copiar a curva de um golfinho|O vento passou e agradeceu.|qual7
Fazer um porta-luvas que preste|Cabem luvas. Foi capa de revista.|fama6 qual4
Sentar no banco por doze horas|{c} levantou com três ideias e nenhuma perna.|qual7
Escolher o barulho da porta|"Tuf." Nem "tof", nem "taf". Levou quatro meses.|qual6 fama3
Tirar botões|Tinha oitenta e um. Um deles não fazia nada, e era o preferido de alguém.|qual5 perda-3
Desenhar com motoristas de caminhão|Pediram cortina, prateleira e um lugar para a foto.|qual7 fama6
Pôr um teto de vidro|Uma menina contou estrelas até o litoral. Dormiu na 212.|mov6
Dar nome a um carro|Testaram duzentos. Em finlandês, o escolhido significa "panela".|mov4 t4
Fazer um carro feio e honesto|Vendeu mais que o bonito e envelheceu melhor.|mov8 qual3
Guardar um segredo por um ano|Andava coberto por uma lona. A lona tinha fãs.|mov6
Visitar um colecionador do primeiro modelo|Abriu a garagem como quem abre uma capela.|fama6 t4
Desenhar um cinto que não incomode grávidas|A engenheira estava de oito meses. Testou, aprovou, foi para a maternidade.|qual8 fama8
Queimar o desenho do ano passado|Era igual ao do rival. O rival queimou o dele também.|qual5 t3
`],
pista: ["Na pista de testes", `
Bater o carro novo contra o muro|O boneco saiu inteiro. Aplaudiram o boneco.|qual8
Dirigir mil quilômetros em marcha a ré|Um pescoço torto e uma falha descoberta.|qual6 t2
Fazer uma prova só com carros de vocês, antigos|O de 1958 ganhou, por teimosia e atalho.|fama7 mov3
Ensinar jovens a frear de verdade|Metade saiu chorando. Todos frearam, meses depois, quando precisou.|fama11
Testar no gelo|Rodaram como patinadores. {b} ganhou nota nove do cinegrafista.|qual7 t4
Deixar uma avó testar|Achou o defeito: "a minha bolsa cai aqui".|qual7 fama4
Atravessar um rio|Entraram três carros. Saíram três e um peixe.|qual6
Correr contra um trem|Perderam por um apito. A foto ficou linda.|fama7 t4
Fazer uma volta de olhos vendados, com sensor|O carro parou antes da galinha. A galinha não sabe.|qual8 fama4
Procurar o buraco perfeito|É na BR, no quilômetro 312. Trouxeram o molde.|qual6 t4
Levar o carro ao topo de uma montanha|Lá em cima, o rádio pegou três países.|fama6
Testar com o carro cheio de sogras|Eram cinco voluntárias. Produziram um relatório de onze páginas.|qual7 t6
Vencer uma corrida|Por um para-choque. A cidade buzinou até quarta.|fama11 mov5
Ajudar um rival parado na pista|Emprestaram o pneu. Perderam a prova. A foto correu o mundo.|fama12
Rodar uma noite inteira na chuva|Às cinco, a borracha confessou.|qual7
Simular uma família de férias|Um balde, um cachorro, "falta muito?" gravado. Mudaram o banco.|qual6 t5
`],
patio: ["No pátio e no porto", `
Embarcar mil carros antes da tempestade|O último entrou com a rampa subindo.|cx9 t2
Achar um carro que ninguém pediu|Tem três anos, está no fundo, e o rádio está ligado.|t4 cx2
Entregar um carro pessoalmente a uma cidade sem estrada|Foi de balsa, de boi e de ombro.|fama9
Chamar todos os donos de um modelo antigo para um passeio|Vieram onze mil. Tomaram a estrada e o dia.|fama10 mov4
Encher um navio com ônibus escolares|Do outro lado, uma vila esperava no cais, de uniforme.|fama12 cx3
Consertar de graça o carro de quem trabalha com ele|Uma fila de Kombis, fornos e sonhos.|fama11 cx-2
Fazer do pátio um cinema por uma noite|Seiscentos carros, uma tela. Buzinaram no beijo.|fama8 mov3
Vender para um país de estrada ao contrário|Mudaram o volante de lado e, por um tempo, a cabeça.|cx10
Procurar o dono de uma carta deixada num carro devolvido|Era para um filho. Entregaram.|fama8
Receber um presidente|Quis dirigir. Subiu na grama. Ninguém viu, combinaram.|fama5 t4
Recolher um carro com defeito a oitocentos quilômetros|A família ganhou carona, hotel e um pedido de desculpas em pé.|fama9 cx-1
Doar vinte vans a creches|São amarelas e cantam a mesma música, dizem os motoristas, exaustos.|fama11 cx-2
Negociar com os portuários|Futebol, peixe e contrato. Nessa ordem.|perda-5 t3
Contar quantos carros de vocês passam numa hora na ponte|Duzentos e doze. {c} acenou para todos.|t6 fama3
Fazer um desfile pelos anos da fábrica|O carro 1 abriu, empurrado pela diretoria inteira.|fama9 t6
Pôr um piano na loja do porto|Os marinheiros sabem mais Chopin do que se imagina.|fama5 mov3
`]
},
tarefas: `
Pedir que {n} ache o rangido do carro novo|Dormiu no banco de trás. Rangia só ao sonhar: era a mola.|qual7
Pedir que {n} acalme os revendedores|Mostrou o carro no escuro, só os faróis. Fecharam as encomendas.|mov7
Pedir que {n} convença o engenheiro a tirar um botão|Negociaram dois dias. Ficou menor.|qual5 t2
Pedir que {n} cuide do boneco de testes|Trocou-lhe a camisa e o joelho.|qual5 t4
Pedir que {n} fale com quem escreveu reclamando|Foi à casa. O defeito era do portão. Consertou o portão.|fama9
Pedir que {n} prove dez marcas de pneu|A sete cantou. A sete nunca mais.|qual7
Pedir que {n} negocie o aço com três países|Voltou com desconto e um dicionário.|perda-7
Pedir que {n} organize a greve que não houve|Ouviu antes. Todos trabalharam e ninguém entendeu por que estavam contentes.|t10
Pedir que {n} dirija até acabar a gasolina|Chegou à praia. Era esse, afinal, o relatório.|qual5 eu4
Pedir que {n} escolha o cheiro de carro novo|Couro, chuva e um nada de pão.|mov6
Pedir que {n} ensine Dona Aurora ao robô|"Com mais carinho", disse ela ao braço. Ele obedeceu.|qual7 t3
Pedir que {n} refaça o manual|De quatrocentas páginas para nove desenhos.|qual5 fama5
Pedir que {n} leve o carro à feira de Paris|Um francês fez "hum" por onze minutos. É o máximo que fazem.|fama8 mov3
Pedir que {n} descubra por que ninguém compra o verde|Lembra a escola. Mudaram o nome para "oliva". Esgotou.|mov7
Pedir que {n} acompanhe a turma dos aprendizes|Montaram um kart com um cortador de grama. É perigoso e lindo.|t6 hab1
Pedir que {n} revise os freios de um lote|Seiscentos carros e um "ah, não". Só um.|qual9
Pedir que {n} faça as contas do elétrico|Fecham em três anos. {n} apagou e fez de novo: fecham.|mov5 perda-3
Pedir que {n} prepare o carro da corrida|Pôs um santo no painel e meio grau na asa.|fama6 qual3
Pedir que {n} trate do navio atrasado|Falou com o capitão, com o porto e, por fim, com o mar.|perda-6
Pedir que {n} saia de férias, de ônibus|Voltou com nove ideias para ônibus. Não tem jeito.|eu8
`,
personas: `
Desenha curvas com o polegar|Fecha os olhos e passa a mão no carro como em lombo de cavalo.|Tem argila sob as unhas no próprio casamento, em todas as fotos.|Reconhece um projeto pela sombra.|Quer desenhar um carro do primeiro risco até o fim.|Dar um modelo inteiro|13|mov9 qual5 eu24|Quando saiu da lona, ninguém bateu palmas por quatro segundos. Foram os quatro melhores segundos.
Solda como quem borda|Seu cordão é procurado por alunos, com lupa.|Usa a mesma máscara há vinte anos, com um beija-flor pintado.|Diz que faísca é pressa.|Quer ensinar antes que as mãos parem.|Montar a turma do beija-flor|4|qual7 t7 eu24|Saíram trinta, cada um com um bicho pintado na máscara. A linha parece agora uma floresta com capacete.
Bate carros para que ninguém morra|Pede desculpas ao boneco antes de cada teste.|Leva no bolso a foto de uma estrada.|Conhece todos os muros e o som de cada um.|Quer dar de graça ao mundo a melhor ideia de segurança que tiveram.|Abrir a patente|6|fama15 eu26|Todos os rivais adotaram. {n} faz uma conta, toda noite, de quantos jantares isso soma pelo mundo.
Dirige como quem lê|Diz o ano, o pneu e o humor do carro em três curvas.|Não tem carro. Vai de bicicleta.|Freia sempre um segundo antes de todos.|Quer correr uma prova de verdade.|Dar o segundo carro da equipe|11|fama10 t6 eu28|Largou em último. Chegou em quarto, com o retrovisor na mão e um riso que não cabia no capacete.
Sabe a linha inteira de cor|Já trabalhou em sessenta e dois postos.|Anda pela fábrica com as mãos para trás, corrigindo com os olhos.|Os novos aprendem primeiro o caminho e depois {n}.|Quer que a linha seja bonita.|Pôr janelas, cores e plantas|8|t12 mov3 eu22|No primeiro dia, um raio de sol atravessou o posto 31. O homem do posto 31 mudou-se um palmo, para ficar nele.
Pensa em baterias até no jantar|Alimenta um relógio com um limão, por princípio.|Já apagou o próprio bairro duas vezes, em nome da ciência.|Anda com um caderno manchado de alguma coisa que brilha.|Quer uma bateria sem mineral de guerra.|Dar um laboratório|16|fama11 qual7 eu22|Fez com sal. Pesa mais, custa menos e ninguém sangrou por ela. O limão foi aposentado com honras.
`,
papo: `
Disse que ninguém compra um carro, compra uma estrada.
Contou que chora em ferro-velho.
Acha que a pior peça do carro é a que fica entre o banco e o volante.
Perguntou em que carro você foi mais feliz, e quem dirigia.
Conhece gente que nasceu num modelo da casa. Tem uma lista. São quarenta e três.
Diz que, às seis da manhã, a linha parada parece um animal dormindo.
`,
sit: `
freio|O freio que falha|O freio de um modelo falha em um a cada cem mil. Já são dois acidentes. Consertar custa mais que indenizar, diz uma planilha.|Rasgar a planilha e chamar todos os carros|qual9 fama13 cx-10|Quatrocentos mil carros voltaram. Em onze, o freio estava por um fio. Onze famílias não sabem.|Avisar todos hoje e consertar aos poucos|qual6 fama6 cx-5|Fizeram fila de madrugada. {b} ficou os quarenta dias lá, de macacão, olhando cada um nos olhos.
fumaca_m|O teste maquiado|{c} descobriu: um programa escondido faz o carro poluir menos só quando está sendo testado.|Contar ao mundo|fama12 cx-9 qual5|Foi um ano terrível. Seis meses depois, descobriram o mesmo em nove marcas. Só uma tinha contado.|Tirar o programa e refazer o motor|qual7 cx-6 fama2|Refizeram em segredo. {c} não consegue passar por um cano de escape sem suspirar.
greve_mt|O pátio cheio de gente|Doze mil operários estão no pátio, de braços cruzados. Um torneiro sobe num caminhão e fala bem.|Subir no caminhão e ouvir|t12 cx-6 fama7|O torneiro lhe passou o megafone. "Tá certo", você disse. O pátio não esperava por isso.|Convidar uma comissão|t8 cx-4|Discutiram até o sol nascer. O torneiro cochilou no seu ombro na cláusula nove.
fecha_mt|A fábrica do norte|O conselho quer fechar a fábrica do norte: três mil pessoas, uma cidade que só tem isso.|Pôr lá o carro elétrico|fama14 mov5 cx-9|A cidade pintou a caixa-d'água como uma bateria. Está carregada, dizem, de esperança e de chuva.|Transformar em fábrica de ônibus|fama11 cx-6 renda5|O primeiro ônibus tinha o nome da cidade no letreiro, no lugar do destino.
menino_m|O carro de lata|Um menino manda o desenho de um carro feito de latas e pergunta quanto vocês pagam por ele.|Construir em tamanho real|fama11 cx-2|Tem três rodas e uma antena de colher. Está na entrada. O menino cobrou direitos, em sorvete.|Convidá-lo ao estúdio|fama7 t5|Criticou o carro novo: "falta cara". Faltava. Puseram.
rival_mt|O carro igual|Um rival lançou uma cópia do seu carro mais vendido, pela metade do preço. Range nas mesmas curvas.|Baixar o preço das peças e contar quanto dura|fama8 mov4 cx-2|Em dois anos, a cópia rangia sozinha, parada.|Lançar o próximo antes da hora|mov8 qual-2 t-3|O rival copiou também o defeito do câmbio. Foi um consolo.
ambul|A pista vira hospital|Um acidente enorme na estrada ao lado. O hospital mais próximo fica a duas horas. A pista de testes tem ambulância, médico e luz.|Abrir a pista|fama14 t5 cx-1|Quarenta e um feridos sobre a linha de chegada. Salvaram trinta e nove. O boneco de testes foi deixado num canto, virado para a parede.|Mandar tudo para a estrada|fama11 qual2|As macas foram empurradas pelos pilotos. Nunca correram tanto.
presid_m|A encomenda do ditador|Um ditador encomenda quatrocentos carros blindados e um conversível, para acenar.|Recusar|fama11 cx-3 t5|Comprou de outro. Enguiçou no desfile. O povo empurrou, para o lado errado.|Oferecer ambulâncias|fama7 cx4|Aceitou, por engano de tradução. Os médicos de lá mandam cartões há anos.
ultimo_m>ultimo_m2:4|O velho modelo|O modelo mais antigo, amado e atrasado, vai sair de linha. Chegaram nove mil cartas.|Fazer o último com todos os que já o montaram|fama11 t9|Cada um pôs uma peça. O mais velho pôs a chave. Ninguém quis apertar o botão da linha.|Continuar fazendo, por encomenda|renda6 fama8 qual-1|São feiras, apicultores e um padre. Buzinam entre si.
<ultimo_m2|O modelo que não morre|Encontraram o velho modelo rodando num país distante, com motor de bomba-d'água e portas de madeira. São milhares.|Mandar peças e ferramentas|fama12 cx-3|Mandaram de volta uma porta de madeira, entalhada. Está na sala do conselho e é a melhor coisa de lá.|Trazer quem os conserta para dar aulas aqui|qual8 fama8|"Com o que vocês consertam?" "Com o que tem." Os engenheiros anotaram, humildes.
mina_m|O mineral das crianças|O mineral das baterias vem de uma mina onde trabalham crianças. {a} trouxe as fotos.|Parar de comprar e achar outra fonte|fama13 cx-7|A linha parou sete semanas. O sal, por fim, funcionou.|Ir lá e mudar a mina|fama11 cx-6 t3|Construíram uma escola e pagaram os pais. É longe, é difícil, {a} vai quatro vezes por ano.
sono_m@2|O carro que dirige sozinho|O carro sem motorista está pronto, quase. Erra uma vez a cada milhão de quilômetros. As pessoas erram mais.|Esperar mais um ano|qual9 fama6 cx-4|Naquele ano, um do rival não viu uma bicicleta. O de vocês aprendeu bicicletas primeiro.|Usar só em velocidade baixa, para idosos|fama11 mov5|Dona Lurdes vai à missa, à feira e a um terceiro lugar, que o carro sabe e não conta.
petro|O jantar do petróleo|Um homem do petróleo oferece uma fortuna para que o elétrico "demore mais um pouco".|Lançar amanhã|fama11 mov7 cx-3|Lançaram com três cores e nenhuma propaganda. A propaganda foi contar o jantar.|Recusar e guardar o cardápio|fama7 t4|Está emoldurado: lagosta, silêncio, café. {b} não comeu a lagosta.
aurora_m@1|As mãos de Dona Aurora|Dona Aurora, a melhor soldadora, está com as mãos tremendo. Esconde-as nos bolsos.|Médico e um lugar de mestra|t11 qual4 cx-1|O remédio ajudou, e a cadeira também. Diz "não" com a cabeça de um jeito que vale um curso.|Pedir que treine o robô|qual7 t7|O robô tem agora a mão dela, de antes. Às vezes, ela fica olhando.
corrida_m@1|A última volta|Na última volta, o seu piloto vê o rival capotar. Se parar, perde o campeonato. Está a dez segundos dele.|Parar|fama15 t8|Tirou-o do fogo pelo macacão. Perderam por nove pontos. Ninguém se lembra de quem ganhou.|Mandar a ambulância e seguir|fama4 mov5|A ambulância chegou em quarenta segundos. Ganharam. O piloto foi do pódio ao hospital sem tirar o capacete.
bicicleta@3|A cidade sem carros|A cidade-sede quer fechar o centro aos carros. Pede o apoio, logo, de vocês.|Apoiar|fama11 cx-2|Fizeram os bondes. O centro ouve agora passos, fontes e o "tuf" das portas do bonde.|Propor um dia por semana|fama6 mov2|Aos domingos, a avenida é das crianças. O departamento de vendas anda de patins, calado.
chip_m@2|Falta uma pecinha|Falta uma peça do tamanho de uma unha. Há trinta mil carros prontos no pátio, sem ela.|Redesenhar para outra peça|qual7 cx-3 mov2|Três semanas sem dormir. A nova é maior, feia e se acha em qualquer esquina.|Entregar com um botão a menos e trocar depois|cx4 fama3|Prometeram voltar. Voltaram a trinta mil casas. Em onze, serviram almoço.
alug_m@3|Ninguém mais compra carro|Os jovens não querem ter carro: querem que ele apareça. {c} diz que é o fim, com um gráfico.|Fazer carros para dividir|mov8 cx-5|Cada um roda para vinte pessoas. Acham-se dentro deles brincos, livros e, uma vez, um poeta.|Continuar para quem ama dirigir|qual6 fama5 mov-1|São menos, e trazem bolo no aniversário do carro.
um_m@4|O carro número um|O colecionador que guarda o carro número um está muito velho. Quer que ele volte para casa rodando.|Ir buscá-lo com ele ao volante|fama12 t9|Quarenta quilômetros, a vinte por hora, com três quilômetros de carros atrás. Ninguém buzinou.|Preparar a chegada na fábrica|t10 fama7|A linha parou. Ele passou devagar entre os operários, acenando como quem devolve um filho.
herda_m@5|Quarenta e três nascimentos|A lista de {a} chegou a cem: cem pessoas nascidas em carros de vocês. Uma delas quer conhecer o carro em que nasceu.|Achar o carro|fama11 t5|Estava num sítio, com galinhas. Restauraram. Ela sentou no banco de trás e ligou para a mãe.|Reunir os cem|fama12 cx-2|Vieram com as mães. Compararam estradas, chuvas e pais desesperados. Um deles nasceu na contramão.
robos_m@4|O turno sem ninguém|Dá para fazer o turno da noite só com robôs. São oitocentas pessoas.|Trazer todos para o dia, com menos horas|t13 cx-7 fama8|Jantam em casa. À noite, a floresta de braços solda sozinha, ao lado de uma cadeira vazia.|Manter a noite com gente|t8 fama5 cx-2|"E quem ia puxar a corda?", perguntou o homem do posto 31.
desastre_m@1|O navio que tombou|O navio com mil e duzentos carros tombou no gelo. Estão todos inteiros, dizem. Só molhados.|Destruir todos, por segurança|qual8 fama9 cx-9|Uma prensa mastigou carros novos por um mês. {b} assistiu ao primeiro e pediu para não ver os outros.|Usar em escolas, sem rodar|fama10 cx-6|Há um em cada escola técnica do país. Os alunos os chamam de "os afogados" e os conhecem por dentro.
irmaos_m@2|A família dona da rival|Os herdeiros da maior rival se odeiam e querem vender. A vocês, por rancor um do outro.|Comprar e manter a marca deles|mov9 cx-10 fama4|As duas fábricas jogam futebol. Os dois irmãos torcem, em lados opostos do campo, sozinhos.|Juntar os irmãos à mesa|fama11 t3|Foi num banco de trás, num estacionamento, por três horas. Não venderam. Mandam um cartão, assinado pelos dois.
posto31@6|O homem do posto 31|O homem do posto 31 se aposenta hoje. Pôs a roda dianteira esquerda em um milhão e meio de carros.|Dar um carro sem essa roda|t11 fama5 cx-1|Ele entendeu, tirou o paletó e pôs a roda. Foi embora dirigindo, com os quatro pneus muito bem apertados.|Pôr o nome dele no posto|t9 fama4|O sol passa às dez e vinte pela placa. A moça nova já sabe onde ficar.
voar@7|O carro que voa|Finalmente, um carro que voa. Sobe três metros, faz um barulho horrível, custa uma cidade.|Arquivar com carinho|fama6 t5|Na capa escreveram: "impossível, por enquanto". Alguém acha, um dia.|Dar aos bombeiros|fama13 cx-6|Salvou nove pessoas de um telhado, no primeiro ano. O barulho horrível é a coisa mais linda, para quem está no telhado.
carona_m|O carro devolvido|Um carro voltou à loja com um bilhete no painel: "não consigo mais olhar para ele". No banco de trás há uma cadeirinha.|Ir falar com quem escreveu|fama9 t3|Falaram por duas horas, numa cozinha. O carro foi para uma creche, a pedido dela. Vai cheio.|Guardar o carro até que decidam|fama7 qual2|Ficou coberto, num canto quieto do pátio. Em abril vieram buscá-lo, com o banco vazio e uma viagem marcada.
`
}));
