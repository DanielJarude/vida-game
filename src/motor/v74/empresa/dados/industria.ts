/** VIDA 74 · Indústria: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('industria', {
lugares: `
linha|A linha de produção|esteirar robo caixas +prensa +esteirar +robo +luz
maquinas|A casa de máquinas|torno prensa ferramentas +forno +bancada +relogio +caixas
quali|O controle de qualidade|bancada microscopio lousa +balanca +computador +luz +estante
refeitorio|O refeitório|mesas fogao banco +tv +vaso +cafeteira +livros
portao|O portão da fábrica|fora chamine galpao caminhao +arvore +onibus +guindaste +painelsolar
`,
papeis: ["linha de produção", "manutenção", "qualidade"],
treino: "Operar máquina|Segurança|Manutenção|Medir com precisão|Solda|Eletricidade|Leitura de desenho|Qualidade|Turno da noite|Liderar equipe|Logística|Robôs",
obras: `
linha|A linha|marcas||Pintar no chão por onde se anda|1|As pessoas e as empilhadeiras fizeram as pazes.|qual3 t4
linha|A linha|ritmo|marcas|Ajustar o ritmo ao corpo, e não ao cronômetro|2|Fizeram mais. O cronômetro se demitiu.|t9 mov4
linha|A linha|robo|marcas|Comprar um robô para o que machuca|20|Levanta quarenta quilos a noite toda e não reclama das costas de ninguém.|mov7 t5 perda-3
linha|O produto|novo||Criar um produto com as ideias da equipe|9|Nasceu num guardanapo do refeitório, com molho.|mov8 renda5
linha|O produto|dura|novo|Fazer peças que duram o dobro|9|A concorrência chamou de sabotagem.|qual8 fama5
maquinas|As máquinas|oleo||Fazer manutenção antes de quebrar|3|O silêncio às três da tarde virou assunto.|perda-6 qual3
maquinas|As máquinas|torno|oleo|Trocar o torno mais velho|15|O velho fazia um milímetro a menos, por princípio.|qual6 mov3
maquinas|As máquinas|forno|oleo|Trocar o forno|21|Gasta a metade e aquece os olhos.|perda-6 qual4
maquinas|A segurança|botao||Pôr um botão de parar em cada posto|4|Foi apertado onze vezes no primeiro mês. Onze dedos presentes agradecem.|qual5 t8
maquinas|A segurança|ruido|botao|Isolar o barulho|8|Descobriram que {b} tem uma voz bonita.|t8 qual2
maquinas|A segurança|ar|ruido|Limpar o ar do galpão|11|As camisas brancas voltaram a ser um projeto possível.|t9 fama4
quali|A qualidade|regua||Comprar instrumentos de precisão|6|Mede um fio de cabelo. O de {c} tem noventa mícrons e uma história.|qual7
quali|A qualidade|assina|regua|Deixar cada um assinar o que faz|0|A peça 4.412 voltou da Austrália com um abraço para o Tião.|qual6 t6
quali|A qualidade|raio|regua|Ver as peças por dentro|13|Uma delas tinha uma bolha do tamanho de um desastre.|qual8
quali|O erro|livre||Premiar quem conta o próprio erro|1|O primeiro a contar foi o diretor. Tremeu.|qual6 t6
quali|O erro|mural|livre|Fazer um mural dos quase|0|"Quase": quarenta fotos do que não aconteceu.|qual5 perda-3
refeitorio|O refeitório|comida||Trocar a comida|4|O bife passou a ter apenas um significado.|t9
refeitorio|O refeitório|horta|comida|Plantar uma horta atrás do galpão|2|O tomate do turno da noite é o mais doce. Ninguém explica.|t6 perda-2
refeitorio|O refeitório|creche|comida|Abrir uma creche|12|Às dez, pela janela, um aceno. A linha inteira acena de volta.|t11 fama8
refeitorio|O estudo|biblio||Montar uma biblioteca|2|O livro mais pedido é um romance de piratas. O segundo, um de hidráulica.|t6 fama3
refeitorio|O estudo|escola|biblio|Abrir uma escola técnica|14|A turma da noite tem um avô e o neto. O neto cola do avô.|fama11 qual4
portao|O portão|verde||Tratar a fumaça|16|Os lençóis do bairro voltaram para o varal.|fama12
portao|O portão|agua|verde|Limpar a água antes de devolver|15|Um pescador apareceu e ficou olhando, desconfiado e feliz.|fama11
portao|O portão|sol|verde|Cobrir o telhado de painéis|22|Aos domingos, a fábrica ilumina o bairro.|perda-8 fama6
portao|As vendas|frota||Ter caminhões próprios|19|Todos sabem o caminho e a melhor empada do caminho.|perda-5 mov3
portao|As vendas|fora|frota|Exportar|17|A primeira caixa foi com o nome de todos no fundo.|renda10 mov5
portao|As vendas|visita|frota|Abrir a fábrica à cidade|2|As crianças perguntaram onde dormem as máquinas.|fama8 mov3
`,
ano: {
linha: ["Na linha", `
Trocar todos de posto por um dia|O da ponta descobriu que o do meio sofria. Mudaram o meio.|qual5 t4
Bater um recorde sem hora extra|Foi numa quinta sem reuniões.|mov6
Parar a linha por um parafuso|Um só, torto. A linha inteira o olhou, em fila.|qual7
Produzir uma peça para um hospital, de graça|Funciona no peito de alguém agora.|fama11
Fazer a peça número um milhão|Está no refeitório. Ninguém pode encostar; todos encostam.|t7 fama4
Montar um pedido impossível em nove dias|No oitavo, cantavam. No nono, ninguém tinha voz.|cx9 t-1
Ouvir quem está há mais tempo na linha|"Virem a bancada para cá." Trinta anos, uma frase, dez por cento.|mov6 t4
Deixar o turno da noite escolher a música|De dia, chegam assobiando valsa sem saber por quê.|t6
Desmontar o produto do concorrente|Dentro, um recado: "olá". Mandaram outro.|qual5 t3
Tirar três etapas inúteis|Uma delas existia por causa de um chefe de 1961.|mov5 perda-3
Fazer um brinquedo com as sobras|Um trenzinho. O Natal da creche teve sessenta.|fama8 t4
Testar um material novo|Mais leve, mais forte, e com cheiro de banana.|qual5
Organizar as ferramentas por altura de quem usa|Dona Sílvia parou de subir no caixote.|t7 mov2
Cronometrar as pausas, para aumentá-las|Quem descansa oito minutos erra a metade.|qual5 t5
Fabricar sob a luz de velas durante um apagão|Só à mão, só três peças. Perfeitas.|qual4 fama4
Pôr o nome da equipe no manual|Um cliente ligou para falar com a página 12.|t6 fama3
`],
maquinas: ["Entre as máquinas", `
Descobrir a máquina que faz a luz piscar|Era a máquina de café. Foi defendida por todos.|perda-3 t2
Ensinar a ouvir o rolamento|"Quando canta, está bem. Quando reza, chame."|qual5
Dar nome às prensas|Judite, Neusa e A Outra.|t5
Trocar o óleo de todas num só fim de semana|Na segunda, funcionavam como quem acordou tarde.|perda-5
Ressuscitar uma máquina alemã de 1950|O manual era de papel e tinha uma flor seca.|qual5 perda-2
Pôr luz dentro da prensa|{a} viu, pela primeira vez, o que fazia há oito anos.|qual5 t4
Consertar com o fornecedor ao telefone, em outra língua|Resolveram por assobios.|perda-4 t3
Reduzir a tremedeira do chão|O dentista do quarteirão mandou uma carta comovida.|fama6 qual3
Inventar uma ferramenta que falta|Chamam de "aquela coisa". Foi patenteada assim.|mov4 qual3
Simular um acidente|A ambulância chegou em seis minutos. Agora, em quatro.|qual6 t3
Desligar tudo por um dia e limpar|Atrás da prensa três havia uma bicicleta.|qual4 perda-3
Medir quanto gasta cada máquina|A Outra gastava por duas.|perda-6
Trazer os inventores da máquina para vê-la|Choraram um pouco. Ela tinha sido modificada com amor.|qual4 fama3
Ensinar um jovem a tornear|A primeira peça foi um peão. O pai pôs na estante.|t6 hab1
Guardar as peças gastas num museu|A engrenagem de 1938 tem dentes de avó.|fama5
Fazer as pazes entre produção e manutenção|Jogo de futebol. Empate técnico, muito técnico.|t7 qual2
`],
quali: ["No controle de qualidade", `
Testar até quebrar|Quebrou no golpe 90.001. Aplaudiram a peça.|qual6
Convidar um cliente bravo a inspecionar|Reprovou três. Contrataram-no por um mês.|qual5 fama5
Achar um defeito antes do cliente|Quatrocentas caixas voltaram da porta do caminhão.|qual7 cx-1
Medir a peça no frio e no calor|Encolhe como quem ouve má notícia.|qual5
Ensinar a dizer "não passa"|{c} disse para o diretor. O diretor engoliu e assinou.|qual7 t3
Provar que o erro era do fornecedor|O laudo tinha uma foto e uma seta. A seta era muito clara.|perda-4 qual3
Fazer uma prova às cegas com os operadores|Tião reconheceu as próprias peças pelo peso.|qual5 t4
Refazer a peça que falhou longe daqui|Foi de avião, no colo de {b}.|fama8 cx-1
Contar um segredo de qualidade aos aprendizes|"Passe o dedo. O dedo não tem chefe."|qual4 t3
Achar beleza numa peça comum|Um fotógrafo a pôs numa galeria. Parecia uma lua.|fama6
Comparar com a de cinquenta anos atrás|A antiga era pior e mais bonita. Copiaram o bonito.|qual4 mov2
Reduzir o refugo pela metade|O homem da sucata perguntou se estava tudo bem.|perda-7
Publicar os próprios erros|Uma concorrente agradeceu e publicou os dela.|fama8 qual3
Rodar mil testes numa noite|O 713 deu errado. Valeu a noite.|qual6
Dar a palavra a quem limpa a sala|"A balança pende quando passa o trem."|qual6 t3
Escrever as instruções com desenhos|O manual foi entendido em onze países e por uma criança.|fama6 qual3
`],
refeitorio: ["No refeitório", `
Almoçar um mês com o turno da noite|É outro país. Tem outro humor e a mesma saudade.|t9
Fazer um concurso de marmitas|Ganhou a de Dona Sílvia, com quatro andares.|t6
Pôr a diretoria para servir|O bandejão recebeu gorjeta e críticas.|t8 fama3
Cantar parabéns aos sessenta aniversariantes do mês|O bolo entrou de empilhadeira.|t7
Criar um grupo de teatro|A peça é sobre um chefe. A plateia ria antes das falas.|t7 fama4
Montar uma seleção da fábrica|Perdeu para a padaria. A padaria treina.|t6 mov1
Ouvir ideias, sem gravata, por uma hora|Quarenta ideias. A vigésima nona economizou um galpão.|perda-5 t5
Trazer um médico para a hora do almoço|Descobriu-se por que Tião não ouvia. Era cera.|t7
Fazer um baile de fim de ano|A empilhadeira dançou, com licença do sindicato.|t8 cx-1
Dividir um prêmio em partes iguais|A faxineira leu o próprio nome na mesma linha do diretor.|t10 cx-3
Ensinar a ler no intervalo|Seu Olavo leu a placa que limpava havia nove anos. "Ah."|t9 fama7
Assistir junto à final|O gol parou o país e a prensa dois, por respeito.|t7
Fazer sopa na madrugada mais fria|Beberam em pé, com as duas mãos na caneca.|t7
Pedir desculpas por uma injustiça antiga|Ele já estava aposentado. Veio de terno.|t9 fama5
Contar às famílias o que se faz aqui|"Meu pai faz a coisinha que segura o avião."|t7 fama4
Fazer da pausa uma aula de violão|Sabem três acordes e nove músicas.|t6
`],
portao: ["No portão", `
Contratar no próprio bairro|Agora vêm a pé e almoçam em casa às sextas.|fama9 t3
Plantar árvores em volta do muro|O muro sumiu em quatro anos. Ninguém sente falta.|fama8
Emprestar o pátio para a quermesse|A santa passou pela balança: noventa e dois quilos.|fama7
Consertar as máquinas da escola pública|Um torno voltou a girar. Três meninos também.|fama9
Receber ex-funcionários|Um deles entrou, fechou os olhos e disse em que setor estava.|t5 fama6
Tocar o apito velho uma vez por ano|Meio bairro para, com a colher no ar.|fama6 t3
Avisar os vizinhos antes de cada barulho|O bebê do 14 dorme agora conforme a escala de produção.|fama6
Dar o primeiro emprego a quarenta jovens|Chegaram uma hora antes, com as mães atrás do poste.|fama10 cx-1
Disputar um contrato do outro lado do mundo|A reunião foi às quatro da manhã, com paletó e pijama.|cx10
Doar a sucata a um escultor|Fez um cavalo. Está no portão e tem marcas de abraço.|fama7
Abrir vagas para quem saiu da prisão|Um deles é quem fecha o cofre.|fama10 t2
Levar energia ao posto de saúde na falta de luz|Um cabo atravessou a rua e uma cirurgia.|fama11
Marcar um dia sem caminhões na rua|As crianças pintaram o asfalto. Os caminhões passaram devagar, depois.|fama7
Fazer negócio com o maior rival|Cada um faz a metade em que é bom. Brigam pela terceira metade.|mov6 perda-3
Contar a verdade sobre a poluição|Leram os números em praça pública. O silêncio pediu mais filtros.|fama8 qual2
Fazer uma exposição com o que sai daqui|"Isso está no meu liquidificador!" Estava.|fama6 mov4
`]
},
tarefas: `
Pedir que {n} acalme A Outra|Uma gota de óleo e três elogios.|perda-4 qual2
Pedir que {n} ache o gargalo da linha|Era uma porta que abria para dentro.|mov7
Pedir que {n} cuide do turno da noite|Fez café e, sem alarde, um recorde.|mov5 t3
Pedir que {n} meça de novo|Dois centésimos. Dois centésimos são uma eternidade.|qual7
Pedir que {n} treine os novos|"Primeiro, onde estão os seus dedos? Ótimo. Mantenha."|qual5 t2
Pedir que {n} negocie o aço|Pechinchou por tonelada como quem compra tomate.|perda-6
Pedir que {n} receba a fiscalização|Mostrou primeiro o pior canto. Saíram amigos e com prazo.|fama5 qual4
Pedir que {n} desenhe uma peça mais simples|Tinha nove partes. Tem duas. As sete agradecem.|perda-5 qual3
Pedir que {n} conserte sem parar a linha|Uma mão na chave, outra na oração.|perda-4 t1
Pedir que {n} ouça as reclamações|Trouxe trinta em um saco. Resolveram vinte e nove, a trigésima é o Tião.|t8
Pedir que {n} leve uma amostra ao cliente difícil|Deixou-a cair de propósito, do segundo andar. Assinaram.|cx8 fama2
Pedir que {n} organize o almoxarifado|Os parafusos têm bairro, rua e número.|perda-5
Pedir que {n} apresente a ideia do guardanapo|A diretoria viu o molho e, depois, a ideia.|mov6
Pedir que {n} lidere a semana de segurança|Fez todos trabalharem com uma mão amarrada. Entenderam.|qual5 t3
Pedir que {n} descubra por que falta tanta gente|Era o ônibus. Mudaram o ônibus.|mov5 t5
Pedir que {n} teste o robô|O robô acenou. {n} acenou de volta, por via das dúvidas.|qual4 t2
Pedir que {n} faça as contas da energia|Cortou a luz de um galpão vazio e de um segredo.|perda-6
Pedir que {n} escreva a história da fábrica|O capítulo três é sobre um gato que batia ponto.|fama6 t3
Pedir que {n} pinte o cavalo do portão|De azul, como o macacão.|fama4 t2
Pedir que {n} saia às cinco|Saiu. Viu o pôr do sol. Perguntou se era sempre assim.|eu9
`,
personas: `
Ouve defeito a vinte metros|No meio do galpão, levanta a mão. Todos param.|Põe a palma na máquina como médico em testa de criança.|Dorme mal nas férias, por causa do silêncio.|Quer ensinar o que sabe antes de parar.|Montar uma turma de aprendizes|4|qual7 t4 eu22|São doze. No último dia do curso, vendou os olhos de todos e quebrou alguma coisa. Onze mãos se levantaram.
Organiza o que nem sabia que era bagunça|Reduziu nove formulários a um aceno.|Tem um lápis em cada orelha.|Dobra o macacão como se fosse um terno.|Quer redesenhar a linha inteira.|Dar um mês e carta branca|7|mov9 perda-3 eu22|Virou tudo ao contrário. No primeiro dia, protestos. No décimo, alguém pôs flores na bancada de {n}.
Diz "não passa" sem levantar a voz|Já parou um carregamento de milhões com uma lupa.|Os vendedores mudam de corredor.|Tem na mesa a única peça que deixou passar.|Quer um laboratório que ninguém possa apressar.|Construir o laboratório|12|qual9 eu20|A peça da mesa foi para uma vitrine: "lembre-se". O cliente dela, vinte anos depois, mandou um cartão.
Veio do campo com uma mala de corda|Aprendeu a ler parafusos antes de letras.|Manda metade do salário para uma varanda distante.|Conta as máquinas como contava os bois.|Quer trazer a família para perto.|Ajudar com uma casa no bairro|7|t6 fama4 eu36|Chegaram num domingo, com galinhas. Na segunda, a fábrica inteira tinha ovos.
Faz perguntas inconvenientes nas reuniões|"E se alguém cair ali?" Alguém ia cair ali.|Já foi representante da equipe quatro vezes e perdeu duas gravatas emprestadas.|Lê a lei no ônibus.|Quer uma comissão com poder de parar a fábrica.|Criar a comissão|2|t12 qual5 eu24|Parou-a uma vez, numa terça, por quarenta minutos. Era gás. Ninguém nunca mais perguntou para que servia a comissão.
Conversa com robôs e desenha gente|Programa braços de ferro e pinta aquarelas das mãos de Dona Sílvia.|Pôs num robô o hábito de inclinar a cabeça.|Acha que a máquina devia fazer o chato e deixar o bonito.|Quer trazer robôs sem demitir ninguém.|Dar o projeto a quem sabe disso|14|mov8 t6 qual4 eu22|Ninguém saiu. Seis viraram mestres de robô. Um deles se despede do seu toda noite, com dois tapinhas.
`,
papo: `
Disse que toda fábrica tem um cheiro, e que só quem sai de férias o percebe.
Contou que a primeira coisa que aprendeu aqui foi andar sem tirar a mão do bolso do coração.
Acha que o mundo é feito de coisas que alguém apertou direito.
Perguntou se você já entrou numa casa e reconheceu algo feito aqui.
Diz que segunda é um dia que a gente fabrica.
Falou do momento em que o turno troca: "por um minuto, a fábrica tem o dobro de histórias".
`,
sit: `
mao_i|A prensa dois|A prensa dois desceu quando não devia. {a} tirou a mão a tempo. A luva ficou lá.|Parar todas e só ligar quando for seguro|qual7 t10 cx-7|Onze dias parados. A luva está na entrada, em um vidro. Os visitantes entendem sem perguntar.|Consertar a dois e revisar as outras à noite|qual4 t2 cx-2|Acharam o mesmo defeito na Neusa. {a} não dormiu por uma semana, pensando na luva.
greve_i|O portão fechado|Os trabalhadores cruzaram os braços. Há uma fogueira, uma sanfona e uma lista de onze pedidos.|Sentar à fogueira e ler a lista|t11 cx-6 fama5|Dez eram justos, o décimo primeiro era "que alguém nos ouvisse". Já estava feito.|Negociar com o sindicato na sala|t5 cx-3 fama2|Foram três noites. Assinaram com uma caneta feita aqui.
rio_i|Os peixes de barriga para cima|Os peixes do rio amanheceram mortos. A cidade olha para a sua chaminé.|Abrir os portões e os registros|fama11 qual3|Era a fábrica de cima. A de vocês, porém, também não estava limpa. Consertaram as duas.|Contratar um laboratório independente|fama7 cx-2|O laudo dividiu a culpa em três. As três limparam o rio, vigiando-se.
fechar_i|A fábrica gêmea|A outra fábrica da cidade vai fechar no Natal. São quatrocentas famílias. Vocês podem contratar quarenta.|Contratar oitenta e apertar|fama13 cx-7 mov4|Dois turnos novos. O décimo terceiro atrasou um dia; ninguém reclamou.|Comprar a fábrica com os trabalhadores|fama12 cx-9 mov7|São sócios. As reuniões duram horas e têm bolo.
cliente_i|O cliente que manda em tudo|Um cliente compra setenta por cento do que vocês fazem. Agora quer trinta por cento de desconto.|Recusar e procurar outros|fama4 qual3 cx-5|Foi um ano magro. No fim, tinham quarenta clientes pequenos e nenhum dono.|Dar dez e pedir contrato longo|cx5 mov2|Assinou por seis anos. No terceiro, era ele quem pedia calma.
apito_i>apito_i2:5|Seu Olavo aprendeu a ler|Seu Olavo, que leu a placa que limpava, pede um livro emprestado "para gente grande".|Dar um dos piratas|fama7 t5|Leu em voz alta no refeitório, um capítulo por semana. A produção parava nos duelos.|Matriculá-lo na escola da noite|fama8 t4 cx-1|Sentou-se na primeira fileira, com o cabelo molhado.
<apito_i2|O livro de Seu Olavo|Seu Olavo, da faxina, escreveu um livro sobre a fábrica: tem o gato que batia ponto e tem você.|Imprimir e dar a todos|fama12 t9 cx-2|A primeira frase é: "Eu limpei esta palavra por nove anos antes de lê-la."|Pedir que leia o primeiro capítulo no pátio|t8 fama8|O apito tocou no fim. Ninguém voltou ao trabalho por um bom tempo.
patente_i|A ideia de Dona Sílvia|A peça que mais vende foi ideia de Dona Sílvia, num almoço. Ela nunca recebeu nada, nem reclamou.|Pagar o que se deve, com nome na patente|t12 fama9 cx-5|Comprou uma casa com escada baixa. Continua tendo ideias; agora as traz por escrito.|Criar um prêmio para toda ideia|t8 mov5 cx-2|Caíram duzentas na primeira semana. A dela foi a primeira da lista.
fogo_i|A caldeira no vermelho|A caldeira passou do limite. {b} está perto da válvula e diz: "saiam todos".|Mandar {b} sair também|t8 cx-8|Explodiu num galpão vazio. Contaram as pessoas três vezes. Todas.|Esvaziar enquanto {b} abre a válvula|qual4 t4 cx-1|Abriu. O vapor subiu cem metros e a cidade achou bonito. {b} não consegue falar disso.
espiao_i|O engenheiro curioso|Um engenheiro novo fotografa tudo, inclusive o que é segredo.|Conversar a sós|qual4 t3|Devia dinheiro a gente ruim. Pagaram, ficou, e hoje guarda os segredos melhor que ninguém.|Deixar que leve o projeto errado|mov4 fama4|A concorrente fabricou dez mil unidades de uma coisa que não serve para nada. É bonita.
guerra_ind|O pedido do exército|Um governo quer encomendar peças para bombas. É o maior contrato da história da casa.|Recusar|fama9 t7 cx-2|Fizeram peças para próteses. Souberam depois que iam para o mesmo lugar.|Aceitar só para desarmar minas|cx9 fama6|A máquina salvou uma aldeia. Mandaram uma foto de crianças num campo de futebol.
crianca_i|O gerador da vila|Uma vila sem luz pede uma turbina pequena. Podem pagar em mandioca.|Fazer|fama12 qual2 cx-2|Acendeu numa noite de lua. As crianças ficaram olhando a lâmpada e, depois, a lua, em dúvida.|Ensiná-los a fazer|fama11|Fazem agora para as outras vilas. Mandaram a mandioca de qualquer jeito.
noite_i|O turno da noite some|Três pessoas do turno da noite foram achadas dormindo atrás da prensa. É a quarta vez.|Perguntar por quê|t9 fama3|Trabalham em outro lugar de dia. Mudaram os horários e, com o tempo, os salários.|Fazer um cochilo oficial de vinte minutos|t8 qual5|Os erros da madrugada caíram pela metade. A Neusa também descansa.
velha_m|A máquina de 1950|Um museu e um cliente querem a máquina alemã. {c} finge que não ouviu.|Ficar com ela|t6 qual4|A flor seca do manual ganhou um vidro. {c} voltou a ouvir.|Ceder ao museu, com {c} para ligá-la aos domingos|fama9 t4|As crianças fazem fila. {c} usa gravata aos domingos.
roubo_i|O cobre que some|Todo mês somem duzentos quilos de cobre. As câmeras não veem nada.|Vigiar com quem trabalha lá|perda-6 t4|Saía dentro das marmitas do chefe da segurança. As marmitas pesavam muito para um homem de dieta.|Trocar a segurança inteira|perda-4 t-3|O novo chefe também está de dieta. Pesaram a marmita: era só dieta.
inspec_i|O defeito nos aviões|Uma peça de vocês está em sessenta aviões. {b} acaba de achar uma trinca numa igual.|Telefonar agora para todos|qual9 fama10 cx-6|Pousaram os sessenta. Em três, a trinca já sorria. O telefone de {b} tocou a noite toda com obrigados.|Testar mais uma hora, para ter certeza|qual5 t-3|Teve certeza. Foi a hora mais comprida da vida de todos.
cidade_i@1|O prefeito e o imposto|Outra cidade oferece terreno e dez anos sem imposto, se a fábrica se mudar.|Ficar|fama12 t7|O bairro inteiro apareceu no portão com panelas, desta vez de comida.|Abrir uma segunda lá, sem fechar esta|mov8 cx-7|Os dois times jogam todo mês. A empilhadeira apita.
robo_i@2|O galpão escuro|Vendem uma fábrica inteira de robôs: funciona no escuro, sem gente, dia e noite.|Recusar|t10 fama5|"E quem ia perceber o cheiro?", perguntou Tião.|Um galpão só, para o que faz mal|mov7 t5 cx-9|Dentro, tudo é escuro e exato. Fora, tem gente ao sol, montando.
heranca_i@2|O mestre foi embora|O mestre que ouvia tudo se aposentou. A Judite não funciona direito desde então.|Chamá-lo para um café perto dela|t6 qual4|Encostou a mão. "Está com saudade", disse. Era o eixo. Mas também era.|Gravar o que ele sabe|qual6 t3|Trinta horas de fita. Em metade, só silêncio e máquina; ele diz: "ouviram?"
crise_i@1|Os galpões cheios|Ninguém compra. Os galpões estão cheios e os bancos, surdos.|Trabalhar três dias por semana, todos|t11 fama6 cx-3|Ninguém saiu. Nos outros dois, plantaram a horta que sustentou o refeitório.|Fazer outra coisa com as mesmas máquinas|mov7 qual2 cx-2|Panelas. As melhores panelas do país, feitas por quem fazia engrenagens.
clima_i@3|O imposto da fumaça|Uma lei nova cobra por cada tonelada de fumaça. {c} calculou: ou mudam, ou fecham.|Trocar o forno por um elétrico|perda-7 fama9 cx-9|A chaminé ficou de pé. Uma cegonha a examinou e assinou o contrato.|Plantar uma floresta|fama9 cx-4|Tem o nome de cada um numa árvore. A do Tião é torta e a mais alta.
jovem_i@3|A diretora de vinte e seis anos|A menina que começou na escola técnica é a melhor cabeça da fábrica. Os antigos resmungam.|Dar a ela a produção|mov8 qual4|Na primeira semana, pediu a cada antigo que lhe ensinasse uma coisa. Resmungam agora a favor.|Dividir o cargo com o mais antigo|t8 qual5|Discutem de manhã e concordam à tarde, cansados e certos.
sindical@4|Os donos do turno|A equipe quer uma parte da empresa. Pequena, mas de verdade.|Dar dez por cento|t14 fama8 cx-4|Apagam as luzes dos corredores. "É nossa", dizem à lâmpada.|Dar uma cadeira na diretoria|t9 qual4|{a} ganhou a eleição e foi à reunião. A cadeira rangia; consertou-a na primeira pauta.
compra_i@4|O fundo que compra fábricas|Um fundo oferece muito dinheiro. Em três anos, vendem as máquinas, o terreno e o nome.|Recusar|fama9 t8|O homem do fundo parou diante do cavalo azul. "Quanto custa?" "Não custa."|Vender aos trabalhadores, em parcelas|fama14 cx5 t8|Levarão vinte anos para pagar. O primeiro cheque veio num envelope feito à mão.
lua_i@5|A peça que foi ao espaço|Uma peça daqui vai subir num foguete. É do tamanho de uma unha.|Parar tudo para ver|t12 fama9|Quando acendeu, Dona Sílvia disse: "vai com Deus, 4.412".|Pôr os nomes de todos por dentro dela|t10 fama8|Estão lá, trezentos e onze nomes, dando a volta em tudo.
ultimo_i@6|A última Judite|A prensa Judite chegou ao fim: não há mais peças no mundo.|Uma despedida no fim do turno|t9 fama4|Deu a última batida às cinco em ponto. O som ficou no ar, procurando a parede.|Fazer as peças aqui mesmo|qual7 t6 cx-3|A Neusa fez as peças da Judite. Nunca se viu coisa mais bonita entre prensas.
apito_v@7|O apito parou|O apito velho não tocou hoje. O bairro atrasou, o ônibus atrasou, um noivado atrasou.|Consertar com o bairro olhando|fama10 t4|Tocou às cinco e dez. Bateram palmas da janela, e o noivo, do altar.|Pôr um gravador no lugar|fama-2 perda-1|É igual. Ninguém acerta os relógios por ele.
vazam_i|O caminhão tombado|Um caminhão com o seu produto químico tombou perto da escola.|Tirar as crianças primeiro|fama11 cx-5|Setecentas crianças no pátio da fábrica, com suco. Não houve um arranhão. Mudaram a rota para sempre.|Mandar a equipe conter o vazamento|qual5 fama5 cx-3|Dezoito minutos. {b} tapou o furo com o próprio cinto e segurou as calças o resto do dia.
`
}));
