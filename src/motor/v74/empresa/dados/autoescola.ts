/** VIDA 74 · Autoescola: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('autoescola', {
lugares: `
sala|Sala de aula|lousa cadeiras semaforo +placa +mesao +globo +relogio
patio|Pista de treino|fora cones carro +carro +placa +moto +semaforo
balcao|Secretaria|balcao arquivo relogio +computador +cadeiras +quadro +planta
garagem|Garagem|carro ferramentas bancada +carro +elevador +luz +moto
ruas|Ruas da cidade|semaforo carrob poste +onibus +placa +arvore +casinha
`,
papeis: ["instrução", "secretaria", "manutenção"],
treino: "Paciência|Baliza|Ladeira|Direção defensiva|Placas|Alunos nervosos|Moto|Caminhão|Mecânica básica|Pé no freio reserva|Aula divertida|Noite e chuva",
obras: `
sala|A sala|cadeira||Trocar as cadeiras|4|Ninguém mais dorme. Agora se vê quem dormia.|qual2 mov1
sala|A sala|maquete|cadeira|Fazer uma maquete da cidade|5|Há um engarrafamento permanente, de brinquedo, às seis.|qual4 fama2
sala|A sala|volante|cadeira|Montar um banco com volante e pedais|7|Um aluno atropelou a lixeira. Teve de preencher o boletim.|qual4 mov2
sala|As placas|parede||Pendurar todas as placas|2|A de "animais na pista" foi colocada na porta da equipe.|qual2 fama1
sala|As placas|jogo|parede|Fazer um jogo de placas|3|Uma família joga em casa. O avô foi multado.|fama4 mov1
patio|A pista|pintar||Pintar a pista de treino|5|Tem cruzamento, rotatória e uma poça que ninguém pintou.|qual4
patio|A pista|ladeira|pintar|Construir uma ladeira|11|É onde mais se reza na cidade.|qual5 mov2
patio|A pista|chuva|pintar|Molhar um trecho, para treinar chuva|4|Os alunos chegam de guarda-chuva. Dentro do carro.|qual3 fama2
patio|A baliza|cones||Trocar os cones por outros macios|1|Os antigos foram aposentados com amassados de guerra.|perda-2
patio|A baliza|carros|cones|Treinar entre carros de verdade|3|São dois carros velhos. Já não sentem nada.|qual4
patio|A pista|moto|pintar|Abrir aulas de moto|9|Há um senhor de setenta anos que só quer ir até a esquina e voltar, com vento.|renda6 mov3
balcao|O balcão|agenda||Organizar a agenda por aluno|2|Pararam de marcar dois para o mesmo banco.|qual3 mov1
balcao|O balcão|noite|agenda|Abrir aulas à noite|5|São garçons, enfermeiros e um padeiro que dirige bocejando.|renda5 mov3
balcao|O balcão|parcela|agenda|Fazer um plano de pagamento justo|1|O de Dona Cida é em ovos, uma parte.|mov5 fama3
balcao|A espera|cafe||Pôr café e um sofá|3|Os que esperam a prova tomam chá. O café foi proibido por {b}.|fama4
balcao|A espera|mural|cafe|Fazer um mural de aprovados|1|O mais alto tem noventa e um anos. A foto ficou tremida: era {a} que segurava.|fama6 mov1
garagem|Os carros|freio||Pôr freio para quem ensina, em todos|7|O pé direito da equipe agora dorme à noite.|t7 qual3
garagem|Os carros|quarto|freio|Comprar mais um carro|22|É branco. Foi branco.|renda8 mov3
garagem|Os carros|adapta|quarto|Adaptar um carro com comandos nas mãos|10|O primeiro aluno deu a volta no quarteirão onze vezes. Ninguém contou a hora.|fama10 mov2
garagem|A garagem|revisar||Fazer a própria manutenção|6|Um carro de autoescola envelhece sete anos por ano, como cachorro.|perda-4
garagem|A garagem|antigo|revisar|Restaurar o primeiro carro da casa|8|Só pega com carinho e ladeira.|fama5
garagem|A garagem|caminhao|quarto|Ensinar caminhão e ônibus|20|Uma professora de balé tirou a de ônibus. Faz as curvas em ponta.|renda9 mov2
ruas|Os trajetos|manso||Desenhar um trajeto manso|1|Passa por seis árvores, uma praça e nenhuma escola às cinco.|qual3 t2
ruas|Os trajetos|cruz|manso|Pedir um sinal no cruzamento perigoso|2|Demorou um ano. Hoje fica vermelho e a cidade respira.|fama8
ruas|Os trajetos|estrada|manso|Dar aulas de estrada|4|Alguns alunos descobriram o mar por acidente. Um bom acidente.|qual4 mov3
ruas|A frente|placa||Pôr uma placa no teto dos carros|2|Os outros motoristas dão espaço. Alguns fazem o sinal da cruz.|mov4
ruas|A frente|escola|placa|Ensinar trânsito nas escolas|4|As crianças agora multam os pais em biscoitos.|fama8 mov1
`,
ano: {
sala: ["Na sala de aula", `
Contar os acidentes sem mostrar foto|Fez mais efeito. Um rapaz tirou o pé de um acelerador imaginário.|qual3 fama3
Fazer um tribunal do trânsito|O réu passou no amarelo. O júri também já tinha passado.|fama4 qual1
Convidar uma ambulância para a aula|A motorista falou baixo e todos ouviram.|fama6 qual1
Ensinar placas com gestos|"Pista sinuosa" parece dança.|qual2 fama2
Fazer uma prova com humor|"O pedestre é: a) obstáculo; b) sua mãe." Todos acertaram.|fama5 qual1
Dar aula para quem tem medo|Eram onze, sentados perto da porta. No fim, estavam na frente.|fama8 mov2
Medir o tempo de reação com uma régua|O recorde é de uma avó que joga peteca.|fama3 qual2
Fazer um simulado às seis da manhã|A nota subiu. O café, também.|mov2 qual2
Convidar um piloto de corrida|Contou que, na cidade, anda a quarenta. Decepção, e silêncio.|fama6
Ensinar a ler o céu e a pista|"Folha voando é aviso." Ninguém tinha notado as folhas.|qual3
Fazer uma aula só de perguntas bobas|A primeira era: "e se eu espirrar?" Não era boba.|fama5
Explicar rotatória com um bolo|Comeram a preferência.|t3 fama3
Trocar os papéis: aluno ensina|Uma moça de dezenove explicou melhor que o manual. Foi convidada a voltar.|t4 qual1
Fazer uma noite de filmes de estrada|Ninguém usava cinto. Vaiaram todos.|fama4 mov1
Decorar placas de outros países|Uma delas é "cuidado, alces". Há quem espere um dia precisar.|fama3
Rir dos próprios erros em grupo|Uma aluna entrou num velório por engano. De carro. Estacionou bem.|t5 fama3
`],
patio: ["Na pista de treino", `
Fazer um campeonato de baliza|Ganhou uma aluna de três semanas. O instrutor pediu revanche.|fama6 mov2
Treinar com um ovo no painel|Freiaram como quem beija. Foram onze ovos no primeiro dia.|qual4 fama2
Dirigir de ré em volta da árvore|A árvore tem um para-choque agora.|t3 qual1
Fazer pista de obstáculos com colchões|Um deles adotou o carro.|qual2 fama3
Ensinar os pais e os filhos no mesmo dia|Trocaram de banco. Trocaram também de tom.|fama7
Abrir a pista para bicicletas no domingo|Quarenta capacetes e dezoito joelhos ralados, todos orgulhosos.|fama6
Fazer a prova da ladeira com uma torta no banco|A torta chegou. Um pouco à esquerda.|fama4 t2
Treinar freada de emergência|"Agora!" Um cachorro sentou, por via das dúvidas.|qual4
Dar aula de sinais com as mãos|Um grupo de surdos passou inteiro, em primeiro.|fama9 mov1
Fazer a volta mais lenta|Perdeu quem deixou o motor morrer. Perderam quase todos.|qual2 fama2
Convidar os aprovados antigos|Um deles é taxista. Outro vendeu o carro e anda a pé, feliz.|fama5
Treinar com rádio, conversa e uma avó imaginária|A avó imaginária criticou tudo.|qual3 fama2
Fazer uma pista noturna com lanternas|Parecia uma cidade pequena vista de avião.|fama4 qual2
Estacionar um ônibus|Seis tentativas. Na sétima, a rua aplaudiu das janelas.|fama5 t2
Ensinar a empurrar um carro sem se machucar|E a agradecer. Era metade da aula.|fama4
Correr a pé pela pista, com regras de trânsito|{c} levou multa por ultrapassar pela direita.|t6
`],
balcao: ["Na secretaria", `
Oferecer uma aula a quem desistiu há anos|Vieram nove. Uma tinha a ficha de quando era solteira.|mov5 fama4
Ligar na véspera da prova só para dizer "durma"|Dormiram. Passaram mais.|fama6 qual1
Fazer uma carteirinha de mentira para as crianças|Um pai tentou usar.|fama4 mov1
Dar uma aula de presente|Vendeu bem no dia dos namorados. Metade era indireta.|cx5
Registrar os medos de cada aluno|"Ponte, caminhão, minha irmã."|qual4 t1
Atender em outra língua|Um polonês passou de primeira e trouxe onze poloneses.|mov4
Fazer um seguro contra nervosismo|Se reprovar, a próxima é grátis. Reprovaram menos.|mov4 cx1
Tirar a foto da carteira com calma|Ninguém saiu com cara de culpado.|fama5
Ajudar com a papelada dos idosos|Seu Nestor renovou até os noventa e quatro. Com óculos.|fama5
Pôr uma lata de "quase"|Quem reprova põe uma moeda; quem passa leva um chocolate.|fama4 t1
Fazer convênio com as firmas|Vieram trinta de uma vez. Um era o patrão, disfarçado.|cx7
Mandar um cartão depois de um ano|"Ainda dá seta?" Responderam quase todos.|fama6
Guardar o primeiro carro desenhado por cada aluno|Quase todos são vermelhos.|fama3
Oferecer aulas a preço de custo a desempregados|Seis viraram motoristas. Um buzina quando passa.|fama8 cx-1
Fazer uma pesquisa: de que você tem medo?|Ganhou "o carro de trás".|qual3
Criar uma turma só de avós|Conversam mais que dirigem, mas nas retas é impossível alcançá-las.|mov4 fama4
`],
garagem: ["Na garagem", `
Ensinar a trocar pneu a todos|O recorde é de uma freira: seis minutos.|fama5 qual2
Lavar os carros com os alunos|Aprenderam onde ficam as coisas. Uma delas era o tanque.|t2 qual1
Dar nome aos carros|Há o Valente, o Manso e o Que Morre.|fama4 mov1
Trocar todas as embreagens|Fizeram um minuto de silêncio pelas antigas.|cx-3 qual4
Guardar as peças gastas numa vitrine|"Freio de 1 aluno: Osvaldo." Osvaldo tirou foto.|fama4
Fazer um carro cortado ao meio para mostrar|Uma criança perguntou se doeu.|qual4 fama3
Consertar o carro de um ex-aluno|Trouxe também a carteira, para mostrar que está limpa.|fama4 cx2
Abaixar o banco para uma aluna de um metro e quarenta|Ela viu a rua inteira e não quis mais ir de ônibus.|fama7
Testar os freios um a um|O Manso não estava tão manso.|qual4
Pintar os carros de amarelo|São vistos da lua ou, pelo menos, da igreja.|mov4 fama1
Fazer um pit stop de brincadeira|Quatro minutos e um pneu trocado de lado.|t4
Ouvir o motor com os olhos fechados|Um aluno disse que parecia o avô. Fazia sentido.|qual2 fama2
Emprestar um carro para o teatro|Atuou como táxi. Bem melhor que o ator.|fama4 cx1
Economizar gasolina no pé|A aula se chama "pise como se fosse uva".|perda-3
Fazer um carro de rolimã com os alunos|Desceu a ladeira de treino. Baliza perfeita, sem querer.|t4 fama3
Vender o carro mais antigo a quem aprendeu nele|Levou também os arranhões, um por um, com a história.|cx4 fama4
`],
ruas: ["Pelas ruas", `
Levar a turma para ver o nascer do sol|Quatro carros em fila, todos de seta ligada.|fama5
Dirigir um dia inteiro sem buzinar|A cidade buzinou por eles.|fama3 qual2
Ensinar a atravessar com as crianças da creche|Vinte e duas mãos dadas e um caminhão que esperou, sorrindo.|fama8
Fazer uma aula no centro na hora do aperto|O aluno envelheceu e passou.|qual4 t-1
Medir os buracos da cidade|O maior tem nome de vereador agora. Taparam em uma semana.|fama7
Dar carona a eleitores idosos|Três partidos no mesmo banco. Ninguém brigou; o cinto ajudou.|fama6
Visitar o lugar onde houve o acidente|Puseram flores e reduziram, sem que ninguém mandasse.|fama5 qual2
Fazer um desfile de aprovados|Trinta carros a vinte por hora. O mais ordeiro da história.|fama6 mov2
Conversar com os motoristas de ônibus|Explicaram o que não veem. Era muita coisa.|qual5
Aprender a cidade por cheiros|Padaria à direita, rio em frente, escola: devagar.|qual2 fama2
Dirigir até a cidade vizinha para um sorvete|Aula de estrada. O sorvete também contou nota.|t3 qual2
Fazer uma blitz de elogios|"O senhor deu seta. Parabéns." Um homem estacionou para se recompor.|fama8
Pintar faixas com a prefeitura|Tortas, mas brancas. As pessoas param.|fama6 cx-1
Treinar com neblina de verdade|Foi a aula mais silenciosa.|qual5
Socorrer um motorista parado na ladeira|Todos os alunos assistiram. {a} fez em um movimento.|fama5
Buscar um aluno que travou no viaduto|{b} foi a pé, sentou do lado e falou de futebol até o outro lado.|fama7
`]
},
tarefas: `
Pedir que {n} pegue o aluno mais nervoso|Foram a doze por hora falando de peixes. Chegaram.|fama5 qual1
Pedir que {n} ensine a ladeira em uma aula|Só voltaram para trás duas vezes. Uma foi {n}, mostrando.|qual4
Pedir que {n} desenhe a prova mais justa|Tirou as pegadinhas. Sobraram as ruas.|qual4 fama2
Pedir que {n} ouça os que reprovaram|Metade tinha dormido mal. A outra metade tinha um cunhado no banco de trás.|qual3 fama2
Pedir que {n} arrume os carros|Achou onze brincos, nenhum par.|perda-2 qual1
Pedir que {n} faça a turma da noite render|Passou a servir laranja no intervalo. Renderam.|cx4
Pedir que {n} ensine moto|Começou pelos joelhos ralados: mostrou os seus.|cx3 qual2
Pedir que {n} fale com os pais ansiosos|Deu a eles um freio imaginário. Usaram o tempo todo.|fama5
Pedir que {n} leve a aluna de oitenta anos|Ela conhecia um atalho que não existe mais. Passaram por onde era.|fama6
Pedir que {n} corrija os vícios de quem já dirige|"Há trinta anos faço assim." "Eu sei. Dá para ver."|cx4 qual1
Pedir que {n} negocie com a oficina|Três embreagens pelo preço de duas e uma piada sobre alunos.|cx3
Pedir que {n} invente uma música das placas|Não sai da cabeça. "Dê a preferência, meu bem."|fama5 mov1
Pedir que {n} fique com o turno da chuva|Seis alunos, zero sustos, um guarda-chuva perdido.|qual4 eu-1
Pedir que {n} treine com um aluno que só ri|Era medo. Descobriram na rotatória, juntos.|fama5
Pedir que {n} revise as fichas antigas|O chefe do trânsito reprovou quatro vezes aqui. Guardaram bem guardado.|fama3 t3
Pedir que {n} ensine a pedir desculpas no trânsito|A mão levantada. Só isso. Mudou uma avenida.|fama7
Pedir que {n} prepare alguém em uma semana|Conseguiu. Os dois dormiram dois dias.|cx5 eu-2
Pedir que {n} chame os alunos sumidos|Um tinha casado, outro mudado, o terceiro estava na esquina, sem coragem.|mov4
Pedir que {n} apresente a cidade a quem chegou agora|Terminaram no mirante. O aluno disse: "é maior que o meu medo".|fama5
Pedir que {n} limpe o nome de um carro xingado|O Que Morre passou a se chamar Lázaro.|t4 fama2
`,
personas: `
Nunca levanta a voz|Diz "freia" como quem diz "bom dia". Funciona na hora.|Já foi parar num canteiro três vezes no mesmo dia. Elogiou as flores nas três.|Tem um terço, um pé de coelho e um chiclete no painel.|Quer dar aulas a quem tem pânico.|Abrir a turma sem pressa|2|fama9 mov2 eu18|A primeira aula foi sentar no carro, desligado. A décima foi até o mar.
Conhece todos os atalhos e nenhum resumo|Um caminho de dez minutos leva quarenta, com história.|Sabe onde mora o buraco mais antigo da cidade.|Foi taxista. Reconhece ruas pelo barulho dos pneus.|Quer fazer um mapa da cidade para aprendizes.|Imprimir o mapa|3|qual4 fama6 eu20|Tem ruas bravas, ruas mansas e uma "rua onde se aprende a chorar e seguir".
Anota tudo em letra miúda|Lembra o dia em que cada aluno acertou a primeira baliza.|Tem uma prancheta que já foi atropelada.|Reprovou o próprio primo e foi ao aniversário dele.|Quer usar um método novo, passo a passo.|Dar um mês para preparar o método|3|qual6 mov2 eu18|São trinta folhas. Uma delas está em branco e se chama "respirar".
Ouve o carro antes do aluno|Sabe pela embreagem quem brigou em casa.|Conserta com a mão esquerda e segura o lanche com a direita.|Deu ao carro mais velho um cobertor.|Quer um elevador para os carros e para os joelhos.|Comprar um elevador pequeno|8|perda-4 t3 eu20|Trabalha de pé pela primeira vez. Descobriu a própria altura.
Ri quando o carro morre|"Morreu, enterra e liga de novo."|Faz os alunos cantarem na ladeira. Subir cantando é mais fácil.|Tem medo de avião e explica por quê com gráficos.|Quer ensinar motoristas de ônibus.|Pagar a formação|5|renda5 hab8 eu20|Levou quarenta passageiros imaginários e, um mês depois, quarenta de verdade. Cantaram.
Vê coragem antes de ver habilidade|Diz: "quem veio já passou da metade".|Aprendeu a dirigir aos quarenta. Conta o dia, a rua e a cor do céu.|Leva lenços no porta-luvas, para os que passam.|Quer um carro adaptado.|Comprar e adaptar|9|fama10 mov2 eu22|Uma aluna usou as mãos em tudo e disse, no fim da rua: "agora me deixem só". Deixaram.
`,
papo: `
Disse que ninguém mente no volante. O corpo inteiro conta.
Contou que sonha com o pedal do freio e acorda com câimbra.
Acha que baliza é uma questão de perdoar o carro da frente.
Lembrou da própria prova. Reprovou. Nunca contou a nenhum aluno, até hoje.
Perguntou para onde você foi na primeira vez em que dirigiu sem ninguém do lado.
Tem uma teoria: o sinal amarelo é a hora da verdade.
`,
sit: `
vitrine_a|Dentro da padaria|Um aluno confundiu os pedais e entrou na padaria. Devagar. Parou nos sonhos.|Pagar a vitrine e o pão|cx-5 fama4|O padeiro batizou o doce de "Embreagem". Vende bem.|Oferecer aulas ao padeiro e à família|fama6 cx-1|Passaram todos. O padeiro estaciona longe das vitrines.
suborno|O envelope do pai|Um pai deixa um envelope: "para o menino passar sem susto".|Devolver|fama6 t3|O menino soube, ficou vermelho e estudou. Passou sem o pai no carro.|Usar para pagar aulas extras dele|fama4 qual1|Fez vinte. O pai fez três, escondido.
examinador|O homem da prancheta|O novo examinador reprova todo mundo. Até {a}, num teste de brincadeira.|Convidar para um café|fama4 qual2|Contou de um irmão. Ninguém mais reclamou. Ele passou a explicar cada erro.|Treinar para o pior dia|qual5 t-1|Os alunos saem dali com medo de nada. Ele aprovou dez e quase sorriu.
decima>decima2:2|A décima vez|Dona Lurdes reprovou pela décima vez. Trouxe bolo, como nas nove.|Mais aulas, sem cobrar|fama7|Treinaram ao amanhecer, com a cidade vazia. Ela conversava com os sinais.|Descobrir o que acontece na prova|qual4 fama4|Era o silêncio do examinador. Treinaram com {b} de cara fechada.
<decima2|Dona Lurdes na esquina|Um carro azul buzina na porta. É ela. Dirigindo. Com o bolo no banco da frente, de cinto.|Dar uma volta com ela|fama8 t4|Foi perfeita. No fim, bateu de leve no cone e pediu para guardar o cone.|Pôr a foto no alto do mural|fama7 mov2|Embaixo, o número: onze. É o mais fotografado.
fuga_a|O aluno que não parou|Terminou a aula e o aluno seguiu dirigindo, com {b} do lado, sem dizer para onde.|Esperar|fama4 t-1|Foram ver o pai dele, a noventa quilômetros. {b} segurou o volante na volta.|Seguir de longe|fama5|Parou no cemitério. Quis mostrar à mãe que sabia.
gravida_a|A aluna de nove meses|A aluna das dez não cabe mais atrás do volante. A prova é amanhã.|Conseguir outra data|fama4|Fez um mês depois, com o bebê no colo do examinador.|Empurrar o banco e tentar|fama7|Passou. A bolsa estourou na baliza. Estacionou primeiro.
buraco_a|A cratera|Abriu um buraco na rua das aulas. Já engoliu uma bicicleta e um discurso.|Plantar uma bananeira nele|fama6|Saiu no jornal. Taparam em dois dias, com a bananeira indignada.|Usar como lição|qual3|"Este é o do dia 14", explica {a}, com carinho.
corrida_a|O racha da avenida|Três alunos seus foram vistos correndo de madrugada.|Levar os três ao hospital, para uma visita|fama8 qual2|Conversaram com um rapaz da idade deles. Voltaram a pé, por escolha.|Suspender as aulas|qual2 fama2 cx-1|Um pediu desculpas, outro sumiu, o terceiro virou instrutor, anos depois.
carro_r|O carro roubado com placa e tudo|Levaram o Manso. Com a placa de "aprendiz" no teto.|Avisar a rádio|fama6|Acharam em duas horas: morreu na ladeira, três vezes, com o ladrão dentro.|Comprar outro|cx-9 mov1|O Manso voltou na sexta, com o tanque cheio e um pedido de desculpas.
teste_a|A nota do governo|O governo publicou a lista das autoescolas. A sua está em terceiro. Falta uma vírgula.|Pedir a revisão|qual2 fama4|Era segundo. O primeiro tem dois alunos, um deles o dono.|Rir e pendurar|t4 fama3|"3º lugar. Fomos ultrapassados com seta."
surdo_a|A buzina que não se ouve|Um rapaz surdo foi recusado em três autoescolas.|Aceitar e aprender com ele|fama9 qual2|Vê tudo. É o melhor aluno do ano, e o mais atento da rua.|Chamar um intérprete|cx-2 fama7|O intérprete tirou a carteira também.
instrutor_a|O sono de {a}|{a} deu nove aulas ontem. Hoje chamou um aluno de "mãe".|Limitar as aulas por dia|t9 cx-3|O pé no freio reserva ficou mais leve. Os alunos, mais soltos.|Contratar ajuda por um mês|cx-5 t6 mov1|O ajudante canta. {a} dormiu na garagem, enfim, com o cobertor do Lázaro.
noivo_a|A lição de casamento|Um noivo quer aprender a dirigir em uma semana para levar a noiva.|Ensinar só o caminho da igreja|fama7 cx2|Sete quarteirões perfeitos. A lua de mel foi a sete quarteirões.|Dirigir para eles|fama5|{b} foi de quepe. Chorou no retrovisor.
app|A aula no telefone|Um aplicativo promete ensinar a dirigir sem sair do sofá.|Oferecer uma aula a quem usou|mov4 fama3|O sofá não tem embreagem. Perceberam na primeira esquina.|Juntar os dois: teoria lá, rua aqui|qual3 cx-2|As placas entram melhor com pipoca. As ladeiras, não.
multa_a|A multa no seu nome|Chegou uma multa: o carro da autoescola a noventa. Num sábado.|Reunir todos e esperar|t2|{c} levantou a mão. Levava o filho de um vizinho ao hospital. Pagaram juntos.|Procurar nas fichas|qual1 t-2|Descobriram. E descobriram o motivo depois. Pediram desculpas um ao outro.
policia_a|A viatura do lado|Dois policiais querem reaprender a dirigir. Discretamente.|Dar aula à noite|cx4 fama3|Fazem baliza com sirene desligada e muita vergonha.|Pôr na turma normal|fama5|Os alunos multaram os dois. Pagaram em picolé.
idoso_a@1|A última renovação|Seu Nestor precisa renovar e já não enxerga a placa da esquina. A mulher depende dele.|Ensinar a mulher|fama9|Oitenta e um anos, primeira carteira. Ele vai do lado, de mapa.|Dizer a verdade a ele|fama5 t1|Entregou a chave a você. Ela está na vitrine, com o nome dele.
viuva_a|O carro na garagem dela|Uma viúva tem um carro parado há quatro anos. Nunca dirigiu. O banco ainda está na posição dele.|Dar aula no carro dela|fama9|Na primeira aula, só ligou o rádio. Na quinta, puxou o banco para a frente.|Começar no nosso|fama6 mov1|No dia da prova, pediu para ir no dela. Foi.
greve_a@2|O exame suspenso|Os examinadores pararam. Há noventa alunos prontos esperando.|Manter os alunos treinando de graça|fama7 cx-4|Passaram oitenta e oito. Os outros dois voltaram de saudade.|Mandar para exame em outra cidade|cx-2 mov2|Dois ônibus de nervosos. Voltaram sem voz.
rival_au@1|Aprovação garantida|Abriu uma autoescola que "garante". Custa pouco. Ninguém reprova. Ninguém sabe como.|Denunciar|fama6 qual1|Fecharam. Quarenta pessoas com carteira apareceram, pedindo para aprender.|Oferecer aulas a quem saiu de lá|mov5 fama4|"Eu tenho carteira", disse um rapaz, "mas não conte a ninguém: não sei dirigir".
jubileu_a@5|O primeiro aluno|O primeiro aluno da casa trouxe a filha. Ela tem a idade que ele tinha.|{a} dá a aula|fama7 t5|Usou as mesmas palavras. O pai, no banco de trás, mexia a boca junto.|Pôr os dois na pista|fama6|Ele reprovou na baliza. Ela, não.
filme_a@3|A perseguição|Um filme precisa de alguém que faça uma baliza a oitenta por hora.|{a} aceita|cx9 fama8|Uma tomada só. {a} passou a tarde pedindo desculpas ao carro.|Recusar, por princípio|fama4 qual2|Usaram um carrinho de brinquedo. Ficou evidente.
van_a@4|O ônibus da escola|A prefeitura quer que vocês cuidem do transporte das crianças.|Aceitar|renda7 fama4 t-2|Quarenta passageiros que sabem todas as placas e cobram.|Só treinar os motoristas|cx6 fama5|Um deles freia tão bem que as crianças dormem.
nota_a@3|A carta da estrada|Chega uma carta: "na curva, lembrei de vocês e não acelerei. Meus filhos mandam um beijo".|Ler para a equipe|t10|Ninguém falou por um minuto. Depois, {b} foi conferir os freios.|Ler para cada turma nova|fama6 qual3|É a primeira aula, agora. Vem antes das placas.
ultima_a@7|O velho carro|O primeiro carro da casa não passa mais na vistoria.|Fazer dele um banco na praça|fama8|As crianças dirigem até a lua, e dão seta.|Cortar e pôr na sala|qual4 fama3|Metade ensina motor. A outra metade é onde {a} almoça.
`
}));
