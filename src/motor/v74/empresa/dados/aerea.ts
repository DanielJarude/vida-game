/** VIDA 74 · Companhia aérea: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('aerea', {
lugares: `
hangar|O hangar|aviao bancada ferramentas +turbinaav +elevador +luz +aviao
embarque|O embarque|recepcao malas esteirar +poltrona +balanca +planta +tela
controle|A central de voos|computador mapa mesao +computador +tela +antena +luz
bordo|A bordo|poltrona carrinho cafeteira +poltrona +tela +luz +livros
rotas|As rotas|globo aviao torre +palco +satelite +trilho +arvore
`,
papeis: ["cabine de comando", "cabine de passageiros", "manutenção"],
treino: "Simulador|Primeiros socorros|Meteorologia|Mecânica de aviões|Línguas|Emergência|Bagagem|Malha de voos|Atendimento|Combustível|Fadiga|Calma",
obras: `
hangar|A frota|novo||Comprar aviões que gastem menos|46|Têm cheiro de novo e uma asa que sorri na ponta.|perda-9 mov5
hangar|A frota|pequeno|novo|Comprar aviões pequenos para cidades pequenas|31|Pousam entre a igreja e o milharal. O padre abençoa os dois.|mov7 fama9
hangar|A frota|carga|novo|Levar carga|33|Flores, vacinas e, uma vez, um hipopótamo de bom humor.|renda10
hangar|A manutenção|dobro||Verificar tudo duas vezes, por pessoas diferentes|9|A segunda pessoa achou uma chave de fenda da primeira.|qual10
hangar|A manutenção|motor|dobro|Montar uma oficina de motores|29|O motor na bancada parece um animal pensando.|qual8 perda-6
hangar|A manutenção|ouvido|dobro|Pôr sensores que avisam antes|18|A turbina manda recado quando tem dor.|qual8 perda-4
embarque|O balcão|humano||Dar poder a quem atende para resolver|3|"Vou pôr o senhor no próximo." "Você pode?" "Agora posso."|fama10 t7
embarque|O balcão|mala|humano|Garantir a mala|14|A sua mala chega. Se não chegar, chega alguém com um pijama.|fama9 perda-4
embarque|O balcão|bicho|mala|Levar bichos com dignidade|10|Um gato fez check-in com mais calma que o dono.|renda5 fama6
embarque|A espera|sala||Fazer uma sala para todos, não só para ricos|16|Tem rede, chuveiro e um piano que os atrasos afinam.|fama10 mov3
embarque|A espera|verdade|sala|Dizer a verdade sobre os atrasos|1|"Atrasou porque erramos." O saguão inteiro parou, comovido.|fama11
controle|A central|tempo||Contratar os próprios meteorologistas|13|{c} viu a tempestade antes que ela decidisse.|qual8 perda-3
controle|A central|malha|tempo|Refazer os horários|11|O das 6h15 passou a existir para gente que dormiu.|mov7 perda-4
controle|A central|folga|malha|Pôr folga entre os voos|15|Um atraso deixou de contaminar o país.|qual7 fama6
controle|O descanso|sono||Proibir voar cansado|12|Colchões no fundo do avião. Os pilotos sonham a mil por hora.|qual9 t9
controle|O descanso|cel|sono|Dar as escalas com um mês de antecedência|6|Pela primeira vez em onze anos, foram a um aniversário no dia.|t12
bordo|A cabine|perna||Tirar duas fileiras e devolver os joelhos|21|Um homem de dois metros mandou uma carta de amor.|fama12 qual3
bordo|A cabine|comida|perna|Servir comida de verdade|13|O feijão a onze mil metros tem outro peso moral.|fama9 renda4
bordo|A cabine|noite|perna|Fazer camas para os voos longos|25|Um ministro ronca em fá. A tripulação sabe.|renda9
bordo|O cuidado|medo||Um programa para quem tem medo de voar|5|Seguram a mão de quem pede. O comandante também já pediu.|fama11 mov4
bordo|O cuidado|crianca|medo|Cuidar de crianças que viajam sozinhas|6|Têm um crachá, um desenho e uma tia emprestada em cada escala.|fama10
rotas|As rotas|longe||Voar para outro continente|42|Sai-se num dia, chega-se no anterior. Ninguém devolve a diferença.|renda12 mov5
rotas|As rotas|ilha|longe|Voar para as ilhas do correio e do remédio|19|São onze passageiros e uma cidade inteira na pista, esperando.|fama13
rotas|As rotas|parceira|longe|Fazer parceria com outras companhias|8|Entre aviões, o cumprimento é com a asa.|mov8 perda-3
rotas|O mundo|verde||Plantar e usar combustível limpo|37|O avião cheira a pipoca. As pessoas embarcam com fome.|fama11 perda-3
rotas|O mundo|escola|verde|Abrir uma escola de voo gratuita|24|A melhor aluna via aviões da laje, de cadeira na cabeça, contra o sol.|fama13 qual4
`,
ano: {
hangar: ["No hangar", `
Lavar um avião à mão|Descobriram um inseto japonês e um recado na poeira.|t5 qual3
Desmontar um motor inteiro|Quarenta mil peças no chão, em ordem. Alguém espirrou. Ninguém respirou.|qual8
Dar nome aos aviões|O "Teimoso" sempre chega. Nem sempre na hora.|t6 fama5
Achar uma trinca do tamanho de uma unha|{c} parou o avião e dormiu tranquilo o país inteiro.|qual10
Trocar um pneu com quarenta pessoas olhando pela janela|Aplaudiram. {a} agradeceu com a chave de roda.|perda-3 t4
Receber os aposentados da oficina|Puseram a mão na asa como quem mede febre.|t5 fama5
Pintar um avião com desenhos de crianças|Tem uma vaca na cauda. Venceu a votação e o vento.|fama9 mov3
Fazer voar um avião de setenta anos|Tossiu, cuspiu, subiu. Embaixo, uns velhos tiraram o chapéu.|fama10
Simular uma falha às três da manhã|Em quarenta minutos estava no ar. {b} de pijama por baixo do macacão.|qual8 t2
Ouvir a turbina com um pedaço de cano|Um chiado em si bemol. Trocaram o rolamento.|qual8
Aproveitar assentos velhos|São agora o cinema da cidade vizinha. Inclinam.|fama7 perda-3
Convidar os passageiros mais medrosos para ver a oficina|Saíram com graxa e sem medo.|fama9 mov4
Mandar uma peça urgente numa mochila|Atravessou três países no colo de {c}.|perda-6 t3
Contar todas as ferramentas ao fim do turno|Faltava uma chave de dez. Estava, graças a Deus, no bolso.|qual8
Reaproveitar a água da chuva da pista|O avião toma banho de nuvem duas vezes.|perda-4 fama3
Montar uma asa com alunos da escola|Um deles escreveu o próprio nome por dentro. Voa com ele.|t5 fama6
`],
embarque: ["No embarque", `
Achar o dono de um urso de pelúcia|Foi de avião, na primeira classe, com cinto.|fama10
Fazer um casamento no portão 7|O voo atrasou, a noiva, não. Jogaram o buquê sobre a esteira.|fama9 t4
Realojar trezentas pessoas numa nevasca|Ginásio, sopa, violão. Oito delas viajam juntas todo ano desde então.|fama10 cx-1
Receber uma avó no primeiro voo da vida|Pediu para agradecer ao motorista.|fama8 t3
Perdoar quatro quilos a mais|Eram cartas. Duas pessoas, quarenta anos.|fama9
Consertar a esteira que devora alças|Dentro havia noventa alças e um sapato de noiva.|perda-4 qual3
Cantar parabéns a um passageiro que viajava só|O portão inteiro cantou. Ele fingiu olhar o painel.|fama8 t3
Descobrir uma mala que faz tique-taque|Evacuaram. Era um metrônomo. O maestro pediu desculpas em três tempos.|qual5 t2
Ajudar uma família a não se perder|Quatro cartões, quatro cores, um barbante. Chegaram os seis.|fama8
Vender o último lugar a quem mais precisava|Ia a um hospital. O executivo cedeu sem que ninguém pedisse duas vezes.|fama11
Anunciar um atraso com graça|"O avião está bem. Nós é que estamos envergonhados." Riram.|fama8 t3
Devolver uma aliança achada no detector|Ele embarcou de volta para pedir desculpas à esposa.|fama8
Fazer o embarque em metade do tempo|Entram pelas janelas primeiro. As pessoas, não: os lugares.|perda-6 mov3
Separar quem dorme de quem conversa|O corredor virou fronteira pacífica.|fama7 qual4
Levar um time derrotado para casa|Não falaram nada. Serviram-lhes sorvete duas vezes.|fama8
Pôr um banco na área de despedidas|Uma caixa de lenços por dia. Alguém já devolveu uma, cheia.|fama9
`],
controle: ["Na central", `
Desviar de um vulcão|Trinta voos em volta de uma nuvem de cinza. Um passageiro reclamou da curva.|qual9
Passar uma noite sem perder nenhuma conexão|A central aplaudiu às 5h40, para ninguém.|fama8 qual4
Pousar um avião com um bebê nascendo|Entrou com 162 passageiros, saiu com 163. Ninguém cobrou a diferença.|fama12
Ouvir o rádio de um piloto perdido, de outra companhia|"Vire dez graus. Está vendo as luzes? É a gente."|fama12
Cancelar antes da tempestade|Reclamaram até as quatro. Às quatro, olharam o céu.|qual9 fama4
Buscar um coração numa cidade distante|A central abriu o céu. O coração chegou quente e com pressa.|fama14
Ensinar um país a ler nuvens|{c} apareceu na televisão com um algodão na mão.|fama8 qual3
Pôr todos os aviões no mapa ao mesmo tempo|Parecia um formigueiro com rumo.|qual5 t4
Refazer a escala do Natal, para ser justa|Quem voou no ano passado, este ano corta o peru.|t11
Descobrir uma corrente de vento|Economizaram vinte minutos por voo e um rio de combustível.|perda-8
Fazer um voo sem dizer uma palavra no rádio|Um teste. O silêncio foi muito bem pronunciado.|qual8
Convidar um pescador para prever o tempo|"Vai chover." Os três computadores disseram que não. Choveu.|qual6 t4
Falar uma noite inteira com um avião sobre o oceano|{a} e o comandante trocaram receitas de molho.|t5 qual3
Alterar mil voos por causa de uma greve alheia|Mil telefonemas. O último atendeu dormindo e agradeceu dormindo.|fama8 cx-1
Tirar o voo que ninguém pega|Um senhor pegava. Compraram-lhe uma passagem de trem vitalícia.|perda-7 fama3
Desenhar as rotas a lápis, uma vez|Viram que tudo passava pelo mesmo lugar. Mudaram.|perda-6 mov4
`],
bordo: ["A bordo", `
Pegar uma turbulência feia sem derramar um café|{b} serviu dançando. Aplaudiram o café.|fama8 qual4
Achar um médico a bordo|Vieram três, uma parteira e um veterinário, que resolveu.|fama9
Deixar um menino ver a cabine|Olhou os trezentos botões e perguntou qual era o do Batman.|fama8 t4
Servir o jantar no escuro, para ver a aurora|Ninguém comeu. Ninguém falou.|fama11
Trocar o filme por histórias da tripulação|A do porco no corredor fez um bispo chorar.|fama7 t5
Acalmar um grupo de lutadores com medo|Deram-se as mãos, doze mãos do tamanho de pães.|fama8
Conversar uma noite com quem ia a um enterro|{b} sentou-se na 14C e não falou do tempo.|fama10
Fazer um voo só de mulheres na tripulação|Uma menina da 3A não olhou pela janela: olhou para a porta da cabine.|fama9 t6
Baixar as luzes devagar|Cento e oitenta desconhecidos adormeceram quase juntos.|fama8 qual3
Ouvir palmas no pouso|Num voo para casa, depois de uma guerra. Demoraram a parar.|fama9 t5
Emprestar o casaco a quem passava frio|Voltou pelo correio, com um bolo.|fama8
Contar piadas no aviso de segurança|Pela primeira vez, todos sabem onde está o colete.|qual5 fama7
Levar um violoncelo na poltrona|Chama-se Sr. Violoncelo, no cartão. Recusou o jantar.|fama7 cx2
Pousar numa pista de grama com uma vaca no fim|A vaca avaliou e cedeu.|qual7 t4
Mudar o cardápio com receitas das mães da equipe|A canja da mãe de {a} tem pedidos em terra firme.|fama9 t4
Reunir na mesma fila uma família separada na compra|Moveram onze pessoas como num quebra-cabeça. A 22B ficou com a janela.|fama8
`],
rotas: ["Nas rotas", `
Pousar pela primeira vez numa cidade que nunca viu avião|Fecharam a escola. O prefeito discursou para a hélice.|fama12
Levar vacinas para o norte em um dia de gelo|Chegaram a dois graus, assim como o piloto.|fama13
Voar para um lugar de que ninguém ouviu falar|Pessoas foram por engano e ficaram por gosto.|mov7 fama5
Trazer de volta brasileiros presos numa guerra|Quando a voz disse "bem-vindos", o avião inteiro falhou de voz.|fama15 cx-1
Negociar um horário em Londres|É um chá muito caro.|mov7 cx4
Transportar uma orquestra, sem perder nenhum trompete|O trombone foi na horizontal, roncando.|cx7 fama4
Levar abelhas na carga|O piloto anunciou "duzentos mil passageiros".|cx6 t4
Abrir uma rota para a cidade dos avós da equipe|Vão visitá-los de uniforme, por orgulho e desconto.|t9 mov3
Fazer um voo para ver um eclipse|Seguiram a sombra por onze minutos, mais do que a natureza permite.|fama11 cx5
Jogar sementes sobre uma floresta queimada|Voltaram três anos depois. Era verde visto de cima, e barulhento, de baixo.|fama13
Baixar o preço do voo das seis|Encheu de gente que nunca tinha visto o sol por cima.|mov8 fama5
Levar romeiros|Rezaram na decolagem com tanta força que o avião subiu melhor.|mov6 fama4
Buscar um cirurgião no meio de um batizado|Operou de sapato de festa. Voltou para o bolo.|fama12
Conhecer cada pista ruim do país|{a} anotou os buracos por nome e temperamento.|qual8 fama4
Dar uma passagem por ano a quem limpa os aviões|Dona Cema viu o mar pela janela que lavava.|t12 fama6
Voltar para uma rota abandonada|A cidade tinha guardado a escada.|fama11 mov3
`]
},
tarefas: `
Pedir que {n} fale com a mãe que está com medo|Sentou-se ao lado dela. Contou os sons, um por um.|fama9
Pedir que {n} revise o trem de pouso do "Teimoso"|"Está ótimo. Ele é que é assim."|qual8
Pedir que {n} ache oitocentas malas trocadas|Tinha ido tudo para Oslo. As malas gostaram.|fama6 perda-4
Pedir que {n} treine a evacuação|Noventa segundos. Uma mala de quarenta quilos, uma grávida de mentira e uma galinha de verdade.|qual9
Pedir que {n} escolha o vinho de bordo|Lá em cima, o gosto muda. A opinião de {n}, não.|fama6 mov3
Pedir que {n} negocie o combustível|Comprou um lago inteiro na baixa.|perda-8
Pedir que {n} monte os turnos do Carnaval|Ninguém reclamou. Procurou-se o erro.|t9
Pedir que {n} acompanhe uma menina de sete anos|Jogaram cartas de Lisboa ao Recife. {n} perdeu tudo.|fama8 t3
Pedir que {n} explique o atraso ao saguão|Subiu numa mala. Contou a verdade. Pediram bis.|fama8
Pedir que {n} pouse no simulador, sem um motor|Pousou. Pediu para tentar sem o outro.|qual9 hab1
Pedir que {n} visite a cidade da pista de grama|Voltou com queijo e um tratado com a vaca.|fama7 t3
Pedir que {n} ache o barulho da fileira 12|Era um grilo, a onze mil metros. Desembarcou em Belém.|qual5 t4
Pedir que {n} conserte a máquina de café do hangar|O dia do hangar começou de novo.|t6
Pedir que {n} prepare o voo do presidente|Trataram-no como a todos. Atrasou nove minutos e entendeu.|fama6 qual3
Pedir que {n} leia as nuvens da semana|"Quarta, não." Mudaram a quarta.|qual8
Pedir que {n} reescreva os avisos|"Se faltar ar, caem as máscaras. Primeiro a sua. É amor, também."|fama8
Pedir que {n} cuide de quem perdeu a conexão|Arranjou cama, sopa e um voo às sete.|fama9
Pedir que {n} escute os comissários|Trouxe quarenta queixas e um sapato que não machuca.|t9
Pedir que {n} ensine a turma da laje|A menina da cadeira perguntou de que é feito o empuxo. Ficaram até as nove.|fama7 qual3
Pedir que {n} viaje como passageiro, na 34E|Voltou com os joelhos no queixo e três propostas.|eu7 qual4
`,
personas: `
Pousa como quem fecha uma porta sem acordar ninguém|Agradece ao avião, baixinho, na cabeceira da pista.|Tem quarenta mil horas de céu e medo de elevador.|Conhece as constelações pelo lado de cima.|Quer ensinar jovens que não podem pagar.|Dar as noites de simulador|5|fama12 qual6 eu24|Num voo cheio, a voz da cabine disse o próprio nome. Era alguém da turma. {n} estava na 14C e fechou os olhos no pouso, para ouvir.
Acha o defeito com o ouvido|Anda em volta do avião de mãos dadas consigo.|Nunca assinou o que não viu.|Vem de uma família de relojoeiros: isso explica.|Quer que ninguém assine com pressa.|Dar poder de segurar qualquer voo|3|qual11 t5 eu22|Segurou um com o presidente dentro. Era um parafuso. O presidente quis conhecer o parafuso.
Acalma desconhecidos|Sabe dizer "está tudo bem" em onze línguas e em silêncio.|Reconhece um passageiro com medo pelo jeito de fechar o cinto.|Coleciona saquinhos de enjoo do mundo inteiro. Vazios.|Quer criar a cadeira de quem viaja para se despedir.|Guardar um lugar por voo, para luto|6|fama15 eu24|A primeira pessoa chegou a tempo. Mandou uma foto de duas mãos. {n} a leva no crachá, do lado de dentro.
Desenha o céu num caderno|Tem uma régua para nuvens.|Previu a tempestade de agosto pela dor no joelho e por três satélites.|Fala do vento como de um parente difícil.|Quer avisar as cidades pequenas das tempestades.|Bancar o aviso, por rádio|4|fama14 qual4 eu22|Em março, uma cidade inteira dormiu no ginásio por causa de um telefonema de {n}. De manhã, não havia mais telhados. Havia todos.
Faz caber|Já pôs uma harpa, um caixão e um bolo no mesmo porão, sem ofender ninguém.|Joga blocos de encaixar com crianças e ganha.|Sabe onde está cada mala, inclusive a sua, que perdeu na primeira viagem.|Quer que nenhuma mala mais se perca.|Refazer o caminho das malas|11|perda-8 fama7 eu20|No dia em que a última mala perdida achou o dono, {n} recebeu, de Oslo, uma caixa. Dentro, a própria mala.
Olha para cima desde criança|Aprendeu a voar com um ventilador e uma cadeira.|Ainda aponta quando passa um avião. Trabalha dentro deles.|Guarda o bilhete do primeiro voo atrás do espelho.|Quer levar para voar quem nunca voou.|Fazer um voo por mês, de graça|7|fama14 t5 eu26|O primeiro levou uma rua inteira. Deram uma volta de quarenta minutos e pousaram no mesmo lugar, que já não era o mesmo.
`,
papo: `
Disse que, de cima, não dá para ver nenhuma briga.
Contou que uma vez viu dois pores do sol no mesmo dia e não soube a quem contar.
Acha que o melhor lugar do avião é o de quem está voltando.
Perguntou para onde você iria se o portão abrisse agora.
Sabe quem são os recém-casados e quem são os recém-separados só pelo apoio de braço.
Diz que o silêncio depois do pouso, antes dos cintos, é a parte de que mais gosta.
`,
sit: `
gelo_a|O gelo na asa|Há gelo na asa. Trezentos passageiros a bordo, já com quatro horas de atraso, gritam. {b} pede mais quarenta minutos.|Esperar|qual10 fama3 cx-1|Decolaram com outra camada de paciência. Na mesma noite, um avião de outra companhia não esperou.|Trocar de avião|qual8 fama7 cx-3|Levou duas horas e uma ovação irônica. O primeiro avião, no hangar, tinha gelo onde não se vê.
passar|O homem arrastado|Venderam mais lugares do que há. A regra manda tirar alguém à força. Um passageiro diz que é médico e tem pacientes.|Acabar com a venda a mais|fama13 cx-3|Voa-se às vezes com um lugar vazio. Põem ali o Sr. Violoncelo.|Oferecer dinheiro até alguém querer|fama9 cx-1|Uma estudante aceitou, com um salto. Pagou o semestre e viu a cidade.
piloto_c|O piloto que bebeu|{a} sentiu cheiro de bebida no comandante, a dez minutos da decolagem.|Tirá-lo do voo e ajudar|qual9 t7 cx-1|Voltou dois anos depois, com uma moeda no bolso. Mostra-a aos novos, quando é preciso.|Tirar e demitir|qual8 t-2|O voo saiu com outro. {a} ainda pensa no jeito como ele entregou o quepe.
lixo_a|O pássaro no motor|Um bando de pássaros apagou os dois motores logo depois da decolagem. Lá embaixo há uma cidade e um rio.|"Confio em você", pelo rádio|fama16 qual5 t6|Pousou no rio como um pato cuidadoso. Cento e cinquenta e cinco pessoas em pé sobre as asas, contando-se.|Limpar todas as pistas em volta|fama10 qual4 cx-2|Conseguiu voltar, por onze metros. Os bombeiros abraçaram o trem de pouso.
ferias_a|A rota da ilha|O voo das ilhas, do correio e do remédio, dá prejuízo todo mês. São onze passageiros.|Manter|fama14 cx-2|Na pista, uma cidade inteira ainda espera. Naquele mês, um dos onze foi um recém-nascido.|Ir uma vez por semana, com mais carga|perda-5 fama5|Os peixes voltam para o continente no lugar dos remédios. O piloto cheira a acordo.
greve_ae|O céu parado|Os comissários param na véspera do feriado. Há quarenta mil pessoas nos aeroportos.|Assinar o descanso que pedem|t13 cx-4 fama3|Voaram ao meio-dia. Na porta, sorriam sem que ninguém mandasse; os passageiros estranharam.|Contar aos passageiros o que eles pedem|t9 fama7 cx-2|O saguão votou, de mãos levantadas, a favor deles. Dormiram todos no chão, solidários e tortos.
crianca_ae>crianca_ae2:6|A menina da laje|Uma menina vai todo dia à cabeceira da pista, de cadeira na cabeça contra o sol, anotar os aviões num caderno.|Chamá-la para ver um por dentro|fama9 t4|Corrigiu {b}: "não é o 300, é o 320". Era.|Dar uma bolsa na escola de voo, quando crescer|fama11 cx-1|Guardou a carta dentro do caderno, com régua e data.
<crianca_ae2|O primeiro voo dela|A menina da laje faz hoje o primeiro voo como copiloto. Pede para passar por cima da casa da mãe.|Deixar, um pouco mais baixo|fama13 t7|Da laje, a mãe acenou com a cadeira. Do céu, piscaram as luzes, três vezes.|Pôr a mãe no voo|fama12 t6|Na 1A, de mãos juntas. No pouso, não aplaudiu: cobriu a boca.
mala_a|A mala do remédio|Uma mala perdida tem o remédio de uma passageira. Sem ele, ela tem seis horas.|Parar tudo e procurar|fama11 qual3|{c} a achou dentro de outra esteira, às cinco horas e dez. Agora, remédio viaja com um laço vermelho, na mão.|Achar o remédio na cidade|fama10 cx-1|Um farmacêutico abriu a loja de chinelos. A mala chegou de Oslo na quinta.
barata_a|A companhia de um real|Uma concorrente vende passagens por quase nada. Cobra pela água, pelo ar e, dizem, pelo cumprimento.|Baixar um pouco e continuar gentil|mov6 cx-2 fama4|Os passageiros voltaram em um ano, com os joelhos marcados.|Contar o preço inteiro, lado a lado|fama8 mov4|O de vocês era menor por onze reais e um banheiro.
tempest|A pista fechada|Uma tempestade fechou todos os aeroportos. Um avião de vocês tem combustível para quarenta minutos. Uma base militar não responde.|Mandar descer na base|qual6 fama9|Acenderam os faróis de trinta jipes. O coronel serviu café e um sermão, nessa ordem.|Procurar uma estrada reta|fama12 t4|Pousou na rodovia, atrás de um caminhão de melancias. O caminhoneiro buzinou: "passa!"
presidente_a|O voo desviado|Um ministro mandou segurar um avião com duzentas pessoas porque está preso no trânsito.|Decolar|fama13|Viu o avião subir pela janela do carro. No ano seguinte, melhoraram a avenida.|Esperar cinco minutos e anunciar o motivo|fama6 t5|Quando entrou, duzentas pessoas aplaudiram, devagar.
refugiados|Mil pessoas na pista|Uma cidade caiu na guerra. Há mil pessoas na pista e o último avião é de vocês.|Voar com todos os que couberem|fama16 cx-2|Couberam seiscentas e quarenta, no chão, no colo, em pé. Ninguém pesou nada. Subiu.|Mandar mais dois aviões|fama15 cx-6 t-2|Os três voltaram cheios. Entre os brinquedos esquecidos a bordo, um foi entregue onze anos depois.
torre_g|A voz da torre|A controladora que guiou vocês por trinta anos vai se aposentar. Só conhecem a voz dela.|Um voo com ela na cabine|fama11 t9|Fechou os olhos e reconheceu cada piloto pelo "bom dia". Do alto, viu a própria torre, minúscula.|Todos os aviões se despedirem no rádio|fama9 t8|Quarenta vozes, uma por uma, com boa noite. A dela falhou só no fim.
fuma@1|O cheiro no 14|Passageiros sentem cheiro de queimado na fila 14. Os instrumentos dizem que está tudo bem. {b} diz que não.|Pousar já|qual10 fama5 cx-1|Um fio, atrás do painel, já tinha começado a escolher o próximo.|Mandar alguém abrir o painel em voo|qual7 t3|{b} tirou o painel com uma colher. Apagou com café. Pousaram na cidade errada, inteiros.
trem_a@2|O trem mais rápido|Inaugura-se um trem entre as duas maiores cidades. Chega antes de vocês, somado o táxi.|Vender passagem de trem e avião juntas|mov8 fama8|Desce-se de um e entra-se no outro. As malas passam por baixo, conversando.|Deixar a rota e ir para onde não há trem|fama8 mov3 cx-2|Onde não há trem, esperavam vocês há trinta anos.
menor@1|A ligação da cabine|Um avião com o comandante desmaiado. O copiloto tem cento e dez horas de voo e a voz fina.|Pôr {a} no rádio com ele|qual7 fama12 t5|"Primeiro, beba água." Pousou às 18h12. {a} estava na pista, sem fôlego, tinha ido correndo.|Procurar um piloto entre os passageiros|fama10 qual4|Na 27B, uma aposentada de tricô guardou o tricô. "Com licença, querido." Trinta mil horas.
clima_a@2|A vergonha de voar|Uma adolescente atravessou o oceano de barco para não voar com vocês. O mundo inteiro viu.|Convidá-la a ler as contas de vocês|fama10 qual4|Leu tudo, riscou metade. A outra metade virou plano.|Acelerar o combustível limpo|fama12 cx-7|O voo da pipoca lotou. Ela voltou de barco assim mesmo, com um saquinho na mão.
drone@3|O avião sem piloto|O avião já sabe voar sozinho, do início ao fim. Tirar um piloto economizaria uma fortuna.|Manter dois, sempre|qual10 t10 fama8|"E quando o avião não souber que não sabe?", perguntou {a}. O conselho anotou.|Usar sozinho só na carga|perda-7 qual3|Leva flores e parafusos, em silêncio. As flores não pedem para ver a cabine.
sumiu@3|O ponto que sumiu do mapa|Um avião de outra companhia sumiu do radar sobre o mar. São duzentas famílias.|Pôr os seus aviões na busca|fama15 cx-4|{c} desenhou as correntes. No nono dia, acharam. Não era o que queriam, mas era onde.|Receber as famílias|fama13 cx-3 t2|{b} ficou onze dias num hotel, trazendo café e nenhuma palavra errada.
pandem@4|O ano sem voos|Uma doença parou o mundo. Os aviões estão em fila, no deserto, com lona nas turbinas.|Manter todos e voar com vacinas|fama15 cx-6 t11|Tiraram os assentos e encheram de caixas. O comandante falou às caixas: "senhoras e senhores".|Pedir à equipe que divida o salário|t6 fama5 cx-2|Quem tinha mais, cedeu mais. Quando o primeiro avião subiu, a oficina inteira estava na pista, de boné na mão.
velho_a@5|O último voo do "Teimoso"|O "Teimoso" vai se aposentar. Trinta e um anos, nenhum susto, muitos atrasos.|Um voo só com quem voou nele a vida toda|fama12 t8|Atrasou quarenta minutos. Aplaudiram o atraso.|Fazer dele uma biblioteca|fama13 cx-2|Está na praça. As crianças leem na janela, com o cinto, por precaução.
teste_a@2|O fabricante mente|Um modelo novo tem um sistema que empurra o nariz para baixo. O fabricante diz que é "um detalhe". Um piloto não dormiu.|Deixar todos no chão|qual11 fama11 cx-6|Riram de vocês por cinco meses. Depois caíram dois, de outras companhias. Ninguém riu mais.|Treinar todos os pilotos para o detalhe|qual8 cx-3|Aconteceu, numa terça. {b} segurou com as duas mãos e com tudo o que tinha treinado.
espaco_a@6|O primeiro turista das estrelas|Dá para levar passageiros à beira do espaço por onze minutos. Custa uma casa por pessoa.|Levar professores|fama13 cx-5|Voltaram calados. As aulas deles, dizem os alunos, nunca mais foram as mesmas.|Vender aos ricos e pagar as ilhas com isso|cx12 fama5|Cada milionário banca, sem saber, um ano de correio e remédio. Alguns souberam, e voltaram.
cema@7|A janela de Dona Cema|Dona Cema, que limpava as janelas, faz oitenta anos. Guarda numa caixa os cartões de embarque de cada viagem que ganhou.|Levá-la ao único lugar que falta|fama12 t7|Neve. Pegou um punhado, cheirou, limpou a mão na janela do avião, por hábito.|Pôr o nome dela num avião|fama12 t8|"Dona Cema" tem as janelas mais limpas da frota. Os comissários garantem que é coincidência.
esquec@4|A escada guardada|A cidade que guardou a escada quer comprar um pedacinho da companhia. Juntaram moedas durante um ano.|Vender um por cento a ela|fama14 cx2|Vêm às assembleias num ônibus só, de roupa de domingo. Votam com a escada na lapela.|Dar o nome da cidade ao aeroporto novo|fama9 mov3|O prefeito mandou pintar a escada. Está no saguão, e ninguém pode subir, só o prefeito, no dia da festa.
`
}));
