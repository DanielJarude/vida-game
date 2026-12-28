/** VIDA 74 · Escritório de contabilidade: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('escritorio_contabil', {
lugares: `
mesas|Mesas de trabalho|escrivaninha escrivaninha relogio +computador +luz +vaso +grafico
arquivo|Arquivo|arquivo estante caixas +arquivo +cofre +balanca +luz
cliente|Sala do cliente|mesao cadeiras quadro +poltrona +lousa +cafeteira +planta
prazos|Parede dos prazos|mapa lousa relogio +computador +escrivaninha +radio +cartaz
fora|Na rua dos clientes|fachada poste banco +barraca +carro +arvore +bicicleta
`,
papeis: ["contas", "atendimento", "arquivo e impostos"],
treino: "Balanço|Imposto de renda|Folha de pagamento|Abrir empresa|Planilha|Explicar simples|Prazo|Auditoria|Custos|Arquivo|Negociar dívida|Desconfiar",
obras: `
mesas|As mesas|luz||Pôr uma luz para cada mesa|2|Descobriram que o 8 era um 3. Em vários lugares.|qual3
mesas|As mesas|cadeira|luz|Comprar cadeiras decentes|6|As colunas da equipe voltaram a bater com as das planilhas.|t6
mesas|As máquinas|calc||Trocar as calculadoras|3|A antiga errava por solidariedade com o cliente.|qual3
mesas|As máquinas|sistema|calc|Comprar um sistema novo|13|Faz em um minuto o que {a} fazia em um dia. {a} usa o dia para conferir o minuto.|qual4 mov5
mesas|As máquinas|copia|sistema|Guardar cópia de tudo|4|O computador morreu numa quinta. Ninguém foi ao enterro.|qual4
arquivo|O arquivo|ordem||Pôr ordem no arquivo|2|Uma empresa fechada em 1949 ainda devia três selos.|perda-3 qual1
arquivo|O arquivo|cofre|ordem|Comprar um cofre|6|Tem contratos, escrituras e o bolo de {b}.|qual3 fama2
arquivo|O arquivo|papel|cofre|Passar o papel para o computador|11|Foram onze toneladas. A sala tem agora uma janela que ninguém conhecia.|qual3 perda-3
arquivo|A sala do meio|parede|ordem|Derrubar uma parede|9|O departamento de pessoal conheceu o fiscal. Trabalhavam a trinta centímetros, há anos.|t6 mov2
cliente|A sala|cafe||Servir café de verdade|1|As más notícias descem melhor.|fama4
cliente|A sala|lousa|cafe|Explicar as contas numa lousa|2|Um feirante entendeu o próprio lucro e abraçou a lousa.|fama7 mov2
cliente|A sala|poltrona|cafe|Pôr uma poltrona para quem recebe a notícia|3|É a mais gasta da casa.|fama4
cliente|O serviço|abrir||Ajudar a abrir empresas|4|Padarias, oficinas, uma escola de acordeão. Os sonhos chegam em sacolas de papel.|renda7 mov4
cliente|O serviço|plano|abrir|Planejar, e não só registrar|5|"E se eu não abrir a segunda loja?" Não abriu. Está rico e dorme.|qual5 mov3
cliente|O serviço|social|abrir|Atender de graça as associações do bairro|1|A creche descobriu que tinha direito a metade do que não recebia.|fama9
prazos|A parede|calend||Pintar um calendário enorme|1|Abril tem uma caveira pequena.|qual4
prazos|A parede|avisos|calend|Avisar cada cliente uma semana antes|2|Ninguém mais chega de moto no último minuto. Quase ninguém.|qual4 fama5
prazos|O mutirão|cama||Pôr um sofá para as noites de abril|3|Dormem em turnos, com cobertores numerados.|t6
prazos|O mutirão|comida|cama|Contratar jantar nas noites de prazo|3|A lasanha das onze tem poder de lei.|t7 qual1
prazos|O mutirão|cedo|avisos|Começar em janeiro|1|Abril virou um mês. Só um mês.|t9 qual3
fora|As visitas|visita||Visitar cada cliente uma vez por ano|3|Viram a padaria por trás do número. O número cheira a pão.|qual4 fama4
fora|As visitas|feira|visita|Montar uma banca na feira|2|"Tira-dúvidas de imposto e abóbora." A abóbora era do vizinho.|fama6 mov4
fora|A fachada|placa||Pôr uma placa que não dê medo|3|Tinha uma águia. Agora tem uma porta aberta.|mov4 fama2
fora|A fachada|curso|placa|Dar um curso para pequenos comerciantes|4|Uma costureira descobriu que pagava para trabalhar. Parou.|fama8 renda4
fora|A fachada|porto|visita|Atender uma empresa grande|6|Mandam noventa caixas por mês e um agradecimento por década.|renda9 mov3
`,
ano: {
mesas: ["Nas mesas", `
Achar um erro de um centavo|Levou três dias. Era de {a}. Pagou, do bolso, com cerimônia.|qual5 t1
Refazer as contas de uma padaria|O pão doce sustentava a família. O salgado, só a fama.|qual4 fama3
Fechar um balanço com trilha sonora|Os débitos entraram no samba, e os créditos, no bolero.|t5
Ensinar a equipe a farejar nota falsa|Uma tinha a data de um dia 31 de abril.|qual5
Fazer as contas à mão, por um dia|Descobriram o prazer do traço embaixo.|qual2 t3
Reduzir um relatório de cem páginas a uma|Na página dizia: "gasta mais do que ganha". O cliente leu.|fama6 qual2
Trocar os clientes entre a equipe|Olhos novos acharam uma dívida velha.|qual4
Montar as contas de um circo|O leão é despesa fixa.|cx5 fama3
Comparar três anos de um mercado|Em agosto, sempre some o mesmo valor. Era a festa da avó.|qual3 fama2
Fazer um simulado de fiscalização|{b} fez o fiscal. Ninguém almoçou com {b}.|qual5 t-1
Calcular quanto vale o silêncio da tarde|Produziram o dobro. Proibiram o telefone das duas às quatro.|qual4 t4
Explicar a um músico que turnê dá prejuízo|Fez uma música sobre isso. Deu lucro.|fama5 cx3
Montar a folha de uma fábrica|Trezentos nomes, quatro Josés iguais, nenhum erro.|cx7
Rever contratos antigos|Um cliente pagava há onze anos por uma linha telefônica de uma casa demolida.|fama6 cx2
Usar cores nas planilhas|A de {c} parece um vitral. E fecha.|qual2 fama2
Fazer um bolão sobre o fechamento do mês|Ganhou o rapaz do café, por setenta centavos.|t5
`],
arquivo: ["No arquivo", `
Descobrir uma empresa esquecida|Nunca foi fechada. Tem mais de oitenta anos e nenhuma cadeira.|fama4 qual1
Devolver papéis antigos às famílias|Uma nota de 1931, de um piano. O piano ainda existe.|fama7
Fazer uma exposição de recibos|Havia um por "dois burros e um conselho".|fama5
Queimar o que já pode ir|Uma fogueira de carimbos. Fumaça azul.|perda-3 t3
Procurar um documento para um aposentado|Trinta e um anos de trabalho numa folha amarela. Era a folha que faltava.|fama10
Limpar com pano úmido, caixa por caixa|Acharam uma aliança no "Diversos".|perda-2 fama3
Numerar tudo de novo|O antigo sistema era a memória do Seu Osmar.|qual4
Emprestar arquivos a um historiador|Reconstruiu a cidade pelo preço da farinha.|fama6
Guardar uma cápsula para daqui a cinquenta anos|Dentro: um lápis, uma moeda e um imposto.|fama4 t3
Ler em voz alta os nomes de lojas que fecharam|A equipe ficou de pé sem combinar.|t4 fama2
Pôr um desumidificador|Encheram três baldes de passado.|qual3 perda-1
Achar o contrato original da ponte|A prefeitura devia a si mesma.|fama5 qual1
Separar os papéis do gato que morou aqui|Há patas em três balanços de 1978.|t4 fama2
Conferir os selos antigos|Um valia mais que o arquivo inteiro.|cx7
Fazer um mapa do arquivo|{c} desenhou um tesouro no fundo. É a cafeteira.|qual2 t3
Procurar a origem de uma dívida|Começou num empréstimo de guarda-chuva.|qual3 fama3
`],
cliente: ["Com os clientes", `
Atender uma viúva que nunca viu as contas|Sentaram três tardes. Na quarta, ela trouxe o lápis.|fama9
Dizer a um cliente que feche a loja|Agradeceu um ano depois, com sono em dia.|qual4 fama4
Fazer o imposto de um palhaço|"Nariz: material de trabalho." Aceitaram.|cx3 fama4
Salvar uma oficina endividada|Um plano, dois anos, uma parcela por vez. Na última, buzinaram.|fama8 cx2
Receber um caixote de notas amassadas|Passaram a ferro. Fecharam o ano.|cx5
Ensinar um casal a dividir as despesas|Dividiram. Sobrou para o cinema.|fama6
Recusar um cliente que quer dois cadernos|Saiu ofendido, pelos dois lados.|qual4 fama3
Ajudar um herdeiro de dezenove anos|Herdou uma fábrica e um medo. Trataram primeiro do medo.|fama6 cx3
Fazer as contas de uma igreja|Os anjos são doação; o telhado, promessa.|fama4 cx2
Dar uma boa notícia|"O senhor tem a receber." Pediu para repetirem.|fama7
Explicar a um jogador que o dinheiro acaba|Guardou metade. A outra metade era um carro muito baixo.|cx6 fama3
Atender quem ganhou na loteria|Primeiro conselho: não conte. Já tinha contado.|cx6 fama2
Rir com um cliente do próprio prejuízo|Era aquilo ou chorar. Depois, cortaram o aluguel.|fama5
Ler o contrato antes do cliente assinar|A cláusula nove comia as outras oito.|qual5 fama3
Fechar as contas de um bloco de carnaval|Confete não aceita devolução.|cx3 fama4
Fazer uma reunião de clientes que se ajudem|O do frete conheceu o da caixa. Casaram os negócios.|mov6 fama2
`],
prazos: ["Contra o prazo", `
Entregar todos os impostos uma semana antes|O sistema do governo achou estranho.|qual4 fama3
Virar a última noite de abril|Às 23h58, mandaram o último. Às 23h59, alguém achou outro.|cx7 t-1
Adivinhar a mudança da lei|Mudou às cinco da tarde. Às seis, estavam prontos.|qual5
Fazer uma festa no dia primeiro de maio|Dormiram na festa.|t8
Escrever ao governo sobre um formulário absurdo|Mudaram a pergunta 14. É um legado.|fama7
Treinar os clientes a guardar recibos|Um guarda até os de sorvete. São muitos.|qual3 fama2
Ler a lei nova em voz alta, com vozes|{b} fez o parágrafo único como vilão.|t5 qual2
Pagar uma multa por erro da casa|Cinco minutos de atraso. O cliente soube por vocês.|fama5 cx-2
Montar um plantão no shopping|Fila de sacolas e aflições.|cx6 mov2
Descobrir um desconto que ninguém usava|A cidade inteira pagou menos, dentro da lei.|fama9 mov2
Trocar o relógio por um adiantado|Adiantaram cinco minutos. Todos sabiam e, mesmo assim, funcionou.|qual2 t1
Ajudar o corpo de bombeiros com a papelada|Apagaram um prazo.|fama5
Fazer um teatro dos sete erros do imposto|O sétimo era um cachorro como dependente.|fama5 mov1
Defender um cliente na malha fina|Oitenta e dois recibos e uma fotografia. Venceram na fotografia.|qual4 fama5
Preparar um guia de uma página|Coube. {a} teve febre, mas coube.|fama6 qual2
Contar quantos cafés custa abril|Mil e quarenta. Virou uma rubrica.|t4
`],
fora: ["Na rua", `
Dar plantão de graça na praça|Um engraxate descobriu que podia se aposentar há dois anos.|fama10
Visitar a fábrica de um cliente|O prejuízo tinha rodinhas e estava num canto.|qual4 fama3
Ensinar dinheiro na escola|Venderam limonada. Distribuíram dividendos.|fama7
Acompanhar um cliente ao banco|Baixaram os juros quando viram a pasta.|fama5 cx2
Fazer as contas do time da cidade|Um atacante custava mais que o estádio.|cx5 fama3
Participar da corrida com a camisa do escritório|"Do débito ao crédito em 5 km."|fama4 mov1
Achar um sócio para um cliente|O padeiro e a florista. As coroas agora são de pão.|fama5 mov2
Julgar o concurso de tortas com notas exatas|8,37. Houve recurso.|fama5
Contar o dinheiro de uma vaquinha|Cada moeda foi anotada. O menino operou em junho.|fama9
Ajudar um sítio a virar cooperativa|Quarenta famílias, uma balança só.|fama8 cx2
Abrir a porta no dia do contador|Ninguém sabia que tinha dia. Agora sabem.|fama4 t4
Distribuir envelopes para recibos|Nove por cliente, um por susto.|mov3 qual1
Fazer uma palestra sem nenhum número|A plateia desconfiou, depois chorou.|fama6 mov1
Medir a economia da festa da cidade|Cada balão rende três pastéis.|fama4 mov2
Traduzir uma dívida para uma família|"É como um vazamento." Fecharam a torneira.|fama8
Passar um dia no lugar de um cliente|{c} vendeu peixe. As contas de peixe ficaram muito melhores.|qual4 t3
`]
},
tarefas: `
Pedir que {n} feche o mês mais confuso|Fechou. Pediu que não abrissem mais.|qual4
Pedir que {n} explique o balanço a um açougueiro|Usou um boi. Serviu perfeitamente.|fama6
Pedir que {n} ligue para quem deve recibos|Conseguiu dezessete e uma receita de moqueca.|qual3 fama1
Pedir que {n} estude a lei nova|São trezentas páginas e uma vírgula perigosa.|qual4 hab2
Pedir que {n} organize o caixote de notas|Por data, por cor e por mancha de café.|qual2 cx2
Pedir que {n} negocie uma dívida com o banco|O gerente chorou primeiro.|cx3 fama5
Pedir que {n} cuide da folha|Todos receberam certo, na hora. Ninguém percebeu. Era o objetivo.|qual4
Pedir que {n} acalme quem caiu na malha fina|"Não é prisão, é peneira."|fama6
Pedir que {n} ache o que não bate|Era o relógio de ponto. Tinha a própria opinião.|qual4
Pedir que {n} faça café para abril|Fez para maio também.|t4
Pedir que {n} abra uma empresa em um dia|Abriu às nove. Às cinco, já devia um selo.|mov4 cx2
Pedir que {n} arrume o arquivo morto|Dois ainda respiravam.|perda-2 qual1
Pedir que {n} fale com o fiscal|Conversaram sobre jardins. Aprovado.|fama3 qual2
Pedir que {n} treine a pessoa nova|"Primeiro, desconfie do sete."|t3 hab1
Pedir que {n} visite um cliente que sumiu|Estava falido e com vergonha. Voltaram juntos, com um plano.|fama7
Pedir que {n} descubra por que o cliente não lucra|O sócio almoçava muito.|qual4 fama2
Pedir que {n} faça um gráfico bonito|Parece uma montanha. O cliente quis escalar.|fama4 mov1
Pedir que {n} teste o sistema com maldade|Achou a porta dos fundos e a trancou.|qual5
Pedir que {n} conte uma piada de contador|Não fechou.|t4
Pedir que {n} saia no horário por uma semana|Saiu. O mundo continuou. Estranharam os dois.|eu9
`,
personas: `
Ouve um número errado|Diz que o erro "coça".|Conta degraus, carneiros e pausas numa conversa.|Ganhou um campeonato de cálculo aos onze anos e nunca mencionou, até hoje.|Quer investigar fraudes.|Pagar a especialização|6|qual6 hab4 eu18|Achou um rombo numa fundação de crianças. Devolveram tudo. {n} tirou um dia para olhar para o teto.
Explica imposto com fruta|Uma laranja por pessoa, e a mordida do governo.|Desenha bonequinhos nas margens dos balanços.|Fala com os clientes na língua de cada um: farinha, graxa, tecido.|Quer dar aulas à noite no bairro.|Bancar as aulas|2|fama9 mov3 eu20|O giz acaba antes das dúvidas. Uma aluna abriu uma quitanda e pôs o nome de {n} numa melancia.
Guarda tudo, inclusive o que não devia|Sabe onde está qualquer papel, e em que gaveta da vida ele entrou.|Tem um elástico no pulso para cada pendência.|Cheira o papel para saber o ano.|Quer um arquivo com luz, ar e escada.|Reformar o arquivo|8|qual4 perda-3 eu22|Pôs uma cadeira perto da janela. Lê contratos antigos como quem lê romance.
Vive em função de abril|Tem um calendário em que só abril é colorido.|Já jantou às quatro da manhã com um cliente e um carimbo.|Em maio, some e volta com cor.|Quer um abril normal.|Contratar reforço em abril|5|t8 qual2 eu30|No dia quinze, às seis da tarde, {n} foi ao cinema. Ficou até os créditos, por profissão.
Dá a má notícia sentando ao lado|Nunca do outro lado da mesa.|Leva água, espera, e só então abre a pasta.|Evitou três falências com uma pergunta: "e se vender o carro?"|Quer ajudar famílias endividadas.|Abrir um dia de graça por mês|2|fama11 eu22|Uma senhora trouxe as contas numa lata de biscoito. Saiu com a lata cheia de biscoito.
Descobre tudo pelas notas de restaurante|"Ele disse que estava doente, mas pediu lagosta."|Lê recibo como quem lê diário.|Nunca conta. Só levanta a sobrancelha esquerda.|Quer trabalhar com empresas maiores.|Dar a conta mais difícil|0|mov4 qual3 hab8 eu22|Em três semanas, a sobrancelha esquerda salvou uma transportadora.
`,
papo: `
Disse que dinheiro não mente, só fala baixo.
Contou de um cliente que chora quando tem lucro. Quando tem prejuízo, assobia.
Acha que todo mundo devia saber quanto custa a própria segunda-feira.
Fez a conta de quantos abris ainda tem. Não gostou, e refez.
Perguntou no que você gastaria se ninguém fosse ver o recibo.
Diz que o zero é o número mais honesto.
`,
sit: `
caderno2|O segundo caderno|Um cliente antigo esqueceu na mesa um segundo caderno. Os números não são os que ele traz.|Chamá-lo e dar um prazo para acertar|qual5 fama4|Acertou tudo em seis meses, resmungando. Dorme melhor e não admite.|Encerrar o contrato|qual4 cx-2|Foi para outro escritório. Ele e o outro escritório saíram no jornal.
fogo_c|O arquivo com fumaça|Um curto no arquivo. {c} viu a fumaça antes do alarme.|Tirar as caixas dos aposentados primeiro|fama9 cx-3|Fizeram uma corrente. Salvaram as vidas de trabalho de duzentas pessoas.|Chamar os bombeiros e esperar fora|cx-5 qual1|Perderam a letra M. Passaram um ano refazendo a letra M.
prefeito_cb|A assinatura do prefeito|A prefeitura quer que você assine as contas dela. Falta um viaduto nas contas.|Não assinar|fama8 qual3|Acharam o viaduto: era um sítio com piscina.|Pedir os documentos do viaduto|qual5 fama4|Sumiram as pastas, depois os secretários. Vocês ficaram com cópia.
bilhete_cb|O bolão|Os clientes fizeram um bolão e pediram que vocês guardassem o dinheiro. Ganharam. Um deles não tinha pago a parte dele.|Seguir o papel|qual4 fama3|Ficou de fora. Os outros deram metade da metade. Está tudo registrado.|Reunir todos|fama7|Votaram. Ele chorou e pagou os dois reais que devia.
abril|O sistema caiu|É a última noite de abril e o sistema do governo caiu. Há quarenta clientes na fila.|Preencher tudo e tentar a cada minuto|cx5 t2|Às 23h51 voltou por seis minutos. Trinta e nove. O quadragésimo foi às 23h57.|Guardar provas e dormir|qual4 t4|Deram mais um dia para todos. Quem não dormiu ficou muito irritado.
sobrinho|O estagiário e o zero|O estagiário pôs um zero a mais numa guia. O cliente pagou dez vezes o imposto.|Assumir e recuperar|fama6 cx-3|O governo levou oito meses para devolver. O estagiário hoje conta zeros em voz alta.|Mandar o estagiário explicar, com você ao lado|t4 fama4|O cliente riu. Tinha sido estagiário.
espolio|A herança dos sete irmãos|Sete irmãos, uma casa, um trator e três versões do que o pai disse.|Fazer a conta na lousa, com todos presentes|fama8 cx4|O trator ficou com a irmã que ninguém sabia que dirigia.|Fazer sete reuniões separadas|cx6 qual1|Todos queriam o mesmo: a mesa da cozinha. Fizeram mais seis iguais.
igreja_cb|O dízimo que some|O dinheiro do telhado da igreja não chega ao telhado. O padre está sem dormir.|Contar junto com ele, por um mês|fama8|Era o tesoureiro, com vergonha e uma dívida. Pagou em telhas.|Instalar um caderno com duas assinaturas|qual5 fama5|O telhado subiu. Os dois assinam até o batizado.
micro|A empresa de uma pessoa só|Uma vendedora de doces quer se registrar e tem medo do carimbo.|Fazer tudo por um brigadeiro|fama9|Hoje tem sete funcionárias e paga em dia. O brigadeiro também continua.|Levá-la a cada guichê|fama8 t2|No terceiro guichê, quem falou foi ela.
fraude_cb>fraude_cb2:4|A letra parecida|{a} viu que a assinatura de um sócio não é dele. O outro sócio está sorrindo na sala.|Avisar o sócio enganado|fama8 qual4|Era irmão. Demorou a sentar. Agradeceu em voz muito baixa.|Pedir as assinaturas de novo, com os dois na mesa|qual5 fama5|O sorriso acabou no segundo "s".
<fraude_cb2|Os irmãos voltaram|Os dois irmãos da assinatura falsa voltaram juntos. Querem abrir outra empresa.|Aceitar, com três assinaturas: a sua é a terceira|fama7 mov4|Funciona. Assinam olhando um para o outro.|Perguntar o que mudou|fama8 qual2|"Nossa mãe", disseram os dois. Ela conferiu o contrato.
robo_cb@3|O programa que faz sozinho|Um programa novo faz imposto em três minutos. Os clientes perguntam para que serve você.|Mostrar o que ele não pergunta|qual5 fama5|"O programa não sabia do seu filho." O cliente voltou com um bolo e o filho.|Usar o programa e baixar o preço|mov8 cx-3|O dobro de clientes, metade do susto. {b} faz as perguntas.
luxo_cb|A sala com mármore|Um cliente diz que o escritório parece pobre e que isso "não passa confiança".|Pôr um quadro bom e só|fama3 cx-1|Mostra um barco. Ele elogiou o barco e a conta, que veio certa.|Mostrar o balanço de quem tem mármore|fama6 qual2|Tirou o próprio mármore no ano seguinte.
fiscal_cb|O fiscal de verdade|Um fiscal de óculos grossos vai ficar três semanas numa mesa sua.|Dar a melhor mesa e café|qual4 fama4|Não achou nada. Achou estranho. Ficou mais uma semana, pelo café.|Ajudar em tudo|qual5 t-1|Achou um erro. A favor de vocês.
vaquinha|A lata da escola|A escola juntou moedas para uma viagem e pediu que contassem. Falta um terço.|Completar sem dizer|fama8 cx-1|O recibo diz "arredondamento". A diretora entendeu e não disse nada.|Ensinar as crianças a fazer render|fama8 t2|Venderam rifas, bolos e um professor por um dia. Sobrou.
noite_cb@1|O relógio de {b}|{b} dorme no escritório desde o dia doze. O cobertor número três é dele, ou dela, para sempre.|Mandar para casa e dividir a pilha|t9 cx-1|Dormiu doze horas. A pilha não aumentou. Era um mito.|Sentar junto e terminar|t7 qual2|Às duas da manhã, um riu de um decimal. Foi grave.
banco_cb@2|O banco amigo|Um banco paga para vocês indicarem empréstimos caros aos clientes.|Recusar|fama7 qual2|O gerente perguntou por quê. Mostraram a conta. Ele mudou de banco.|Avisar os clientes que ofereceram|fama9|Pediram que contassem na feira. Contaram, com abóboras.
aposentado_cb@1|O arquivista|Seu Osmar, que sabia onde estava tudo, se aposentou. Tudo continua onde ele sabe.|Contratar um dia por semana|qual4 fama4 cx-1|Às quintas, as pastas se levantam quando ele entra.|Gravar a memória dele|qual5 t3|"A do Bastos fica atrás da que ele não pagou." São nove horas de fita.
moeda|A moeda nova|O governo trocou a moeda. De novo. Tudo se divide por mil, menos o cansaço.|Virar a tabela de graça para os pequenos|fama10 t-1|Fila de quitandas. {a} dividiu até o próprio almoço por mil.|Cobrar por tabela|cx9 fama1|Um dos clientes pagou na moeda errada, de propósito.
desvio_cb@3|O amigo do caixa|{c} pegou emprestado do caixa do escritório. Pouco. Não avisou.|Conversar a sós|t5 fama1|Era remédio da mãe. Devolveu em quatro vezes. O caixa agora tem um pote "é só pedir".|Tratar como caso de polícia|t-9 qual2|O escritório ficou correto e gelado.
ouro_cb@4|A oferta dos quatro nomes|Uma firma famosa, de quatro sobrenomes, quer comprar o escritório.|Recusar|fama5 t6|Seu sobrenome ia ser o quinto, em letra menor.|Vender e atender só os grandes|cx22 fama-6|A vendedora de brigadeiro perguntou onde era a fila. Não havia mais fila.
memoria@5|O primeiro recibo|{b} achou o primeiro recibo do escritório: três folhas de papel e um lápis.|Emoldurar|t6 fama3|O lápis foi achado dois dias depois. Ainda escreve.|Pagar um jantar com o mesmo valor|t8|Deu para um pastel, dividido em quatro.
cliente_m@6|O feirante virou rede|O feirante que abraçou a lousa tem onze lojas. Quer um diretor de contas e pensou em {a}.|Deixar {a} escolher|t6 fama4|{a} ficou. Pediu a lousa.|Oferecer sociedade a {a}|t9 cx-3 qual3|O nome na placa é maior agora. {a} passa por ela devagar.
imposto_f@2|A lei que vai fechar a feira|Uma regra nova obriga cada barraca a ter um papel impossível.|Levar os feirantes à capital|fama11 cx-2|Um ônibus, sessenta barracas e uma melancia na mesa do deputado. Mudaram a regra.|Fazer o papel de todos|fama8 cx3 t-2|Noventa papéis em onze noites. Todos em ordem, com cheiro de coentro.
espiao_cb@2|A conta do vizinho|Um cliente quer saber quanto ganha o concorrente, que também é seu cliente.|Dizer que aqui as paredes são de contador|qual4 fama5|O concorrente pediu a mesma coisa na sexta. Ouviu o mesmo.|Contar ao outro que perguntaram|fama3 t1|Os dois jantaram juntos e fizeram uma compra só. Mais barato.
fim_cb@7|A última empresa do Seu Jonas|Seu Jonas vai fechar a loja depois de cinquenta anos. Quer que o último balanço dê zero.|Fazer dar zero, exato|qual4 fama6|Deu três centavos. Ele pôs no bolso, riu, apagou a luz.|Convidar os clientes dele|fama9|O balanço foi lido em voz alta na loja vazia. Aplaudiram o ativo.
chuva_cb|A cidade no vermelho|A enchente levou lojas inteiras, com os papéis.|Refazer os documentos de todos, sem cobrar|fama12 cx-4 t2|Foi com lama até o joelho e carimbo na mão. A cidade reabriu com CNPJ.|Buscar as ajudas do governo|fama9 qual2|Havia um fundo. Ninguém nunca tinha achado o formulário.
`
}));
