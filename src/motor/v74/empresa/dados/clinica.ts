/** VIDA 74 · Clínica: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('clinica', {
lugares: `
recepcao|Recepção|recepcao cadeiras planta +computador +quadro +tv +aquario
consultorios|Consultórios|escrivaninha maca diploma +computador +balanca +luz +raiox
exames|Exames|microscopio bancada geladeira +maca +computador +halteres +raiox
enfermagem|Enfermagem|maca remedios relogio +camas +balanca +luz +lousa
corredor|Corredor e jardim|cadeiras vaso quadro +banco +jardim +cafeteira +arvore
`,
papeis: ["consultas", "enfermagem", "recepção"],
treino: "Acolher|Triagem|Coleta sem dor|Emergência|Escutar antes de examinar|Prontuário|Vacinas|Crianças|Idosos|Higiene|Notícia difícil|Agenda",
obras: `
recepcao|A recepção|senha||Trocar as senhas por nomes|1|Ninguém mais é o 47. O 47 se chama Antônio.|fama6
recepcao|A recepção|cadeira|senha|Trocar as cadeiras presas umas às outras|5|Quando um espirrava, a fila inteira tremia.|fama4 mov2
recepcao|A recepção|crianca|senha|Fazer um canto para as crianças|4|Um menino operou um urso. O urso passa bem.|fama5 mov2
recepcao|A agenda|hora||Marcar menos gente por hora|4|Atrasavam uma hora. Agora atrasam seis minutos e pedem desculpas.|qual5 fama5
recepcao|A agenda|sabado|hora|Abrir aos sábados|6|Descobriram quem não podia ficar doente durante a semana.|mov6
consultorios|As salas|porta||Pôr portas que isolam o som|7|A sala de espera perdeu uma novela.|qual4 fama3
consultorios|As salas|cadeira2|porta|Tirar a mesa do meio da conversa|2|Sentados lado a lado, contaram o que não contavam.|qual4 fama4
consultorios|As salas|geral|porta|Ter um clínico para tudo|9|"Quem cuida de mim inteiro?" Agora há resposta.|mov6 qual2
consultorios|Os prontuários|legivel||Escrever de modo que se leia|1|A farmácia da esquina mandou um cartão, comovida.|qual5
consultorios|Os prontuários|unico|legivel|Juntar o histórico da família|3|A tosse do avô explicou a do neto.|qual4 mov2
exames|O laboratório|coleta||Fazer coleta na clínica|11|{b} acha a veia pelo humor do braço.|renda7 mov3
exames|O laboratório|rapido|coleta|Entregar resultado no mesmo dia|12|A noite de espera foi devolvida a quem pertence.|fama8 mov3
exames|Os aparelhos|ultra||Comprar um aparelho de imagem|22|Uma mãe viu um polegar. O pai viu uma nuvem e chorou assim mesmo.|renda8 mov4
exames|Os aparelhos|coracao|ultra|Montar uma sala para o coração|16|Uma esteira, dois fios e muitas confissões entre um passo e outro.|renda6 qual3
enfermagem|O preparo|maca||Trocar as macas altas|7|Dona Rute, de um metro e meio, aposentou o banquinho.|qual3 fama3
enfermagem|O preparo|urgente|maca|Fazer uma sala de emergência|15|Usaram na segunda semana. Um senhor, um caroço de azeitona, um final feliz.|qual5 fama5
enfermagem|As vacinas|geladeira||Montar uma sala de vacinas|8|Tem um desenho no teto. Quando acabam de achar o gato, já foi.|mov5 fama3
enfermagem|As vacinas|casa|geladeira|Vacinar em casa|4|Um cachorro vigiou todas as agulhas da rua Sete.|fama6 renda4
enfermagem|A equipe|descanso||Fazer uma sala de descanso|5|Quem cuida também desliga. Por vinte minutos.|t9
corredor|O corredor|cor||Pintar o corredor de outra cor que não bege|3|O bege ia bem com o medo.|fama4 qual1
corredor|O corredor|arte|cor|Pendurar quadros de pacientes|1|Um senhor de Parkinson pinta ondas. São as mais bonitas.|fama8
corredor|O jardim|jardim||Fazer um jardim no meio|8|Algumas consultas passaram a acontecer andando.|fama6 t4
corredor|O jardim|horta|jardim|Plantar ervas e verduras|2|A receita às vezes é colhida.|fama4 t2
corredor|O café|cafe||Pôr um café com comida boa|7|O bolo foi autorizado, em fatias, pela nutricionista.|renda4 fama3
corredor|O acesso|rampa||Tirar todos os degraus|9|Eram onze. Ninguém que os subia tinha contado.|fama8 mov2
`,
ano: {
recepcao: ["Na recepção", `
Ligar no dia seguinte para saber como foi|Metade estava bem. A outra metade ficou melhor com a ligação.|fama8
Fazer uma manhã de saúde de graça|Trezentas pessoas, duas descobertas a tempo.|fama9 cx-2
Explicar a conta antes da consulta|Ninguém mais desmaia no caixa.|fama6 qual1
Receber quem tem medo de médico|Ficaram na porta. {a} foi até a porta, com a cadeira.|fama7 mov2
Trocar as revistas por livros finos|Um paciente chegou atrasado de propósito para terminar.|fama4
Pôr um intérprete de sinais às terças|Uma moça contou a dor com as próprias mãos, enfim.|fama9
Tocar música que não seja de elevador|Dançaram dois quadris recém-operados. Devagar.|fama5
Ouvir as reclamações sem interromper|Durou uma tarde. Foi o melhor exame da casa.|qual4 fama3
Oferecer carona a quem mora longe|{c} descobriu três estradas que o mapa não tem.|fama7 cx-1
Fazer um mural de altas|Tem gessos assinados, laços e uma dentadura, doada com humor.|fama6
Criar horário para quem trabalha à noite|Chegam às seis da manhã, no fim do dia deles.|mov5
Pôr um relógio que anda certo|O antigo adiantava dez minutos e a ansiedade, quarenta.|qual2 fama2
Dar um cartão com o nome de quem atendeu|As pessoas voltam pedindo o nome, não a especialidade.|fama6 mov1
Atender um ônibus de turistas enjoados|Era o camarão. Trinta e quatro testemunhas.|cx6 fama2
Fazer uma festa junina com barraca de pressão|Quem passava de quatorze não ganhava quentão.|fama6 mov1
Aprender os nomes de todos os acompanhantes|O marido da Dona Rute se chama Rute também. Rute Carlos. É história longa.|fama5
`],
consultorios: ["Nos consultórios", `
Fazer consultas de uma hora por uma semana|Resolveram em sessenta minutos o que dez consultas de seis não viam.|qual6 cx-1
Discutir um caso difícil com todos juntos|A resposta veio da recepção: "ele troca de perfume".|qual5 t2
Visitar pacientes em casa|A escada explicava o joelho. A geladeira, o resto.|qual4 fama5
Receber um especialista de fora por um mês|Vieram pacientes de seis cidades e um primo dele.|mov6 cx-1
Trocar palavras difíceis por desenhos|O coração desenhado por {a} parece uma batata valente. Todos entenderam.|fama6 qual1
Rever remédios de quem toma muitos|De onze, ficaram quatro. Dona Ivete voltou a cozinhar.|fama8 qual3
Atender uma aldeia inteira num domingo|Levaram remédio e trouxeram dois. Um deles funciona.|fama9 cx-1
Perguntar pelo sono de todo mundo|Ninguém dorme. O bairro inteiro trocou o colchão e o café.|qual3 fama3
Fazer um dia só de adolescentes, sem os pais|Falaram. Meu Deus, como falaram.|fama6 qual2
Pedir uma segunda opinião de propósito|Era o contrário. Agradeceram juntos, paciente e colega.|qual5 fama3
Estudar um caso raro|Há onze no mundo. Um deles gosta de pão de queijo e mora na rua Quatro.|qual5 fama4
Examinar os bonecos das crianças antes|O dinossauro estava com pressão alta. A menina, não.|fama6
Fazer uma tarde para as mães de recém-nascidos|Dormiram seis, em cadeiras. Ninguém acordou nenhuma.|fama8
Escrever cartas aos médicos antigos dos pacientes|Um respondeu em papel de seda, com a resposta que faltava.|qual4
Ensinar cada um a ler o próprio exame|Seu Lauro explica colesterol no dominó.|fama6 qual2
Tirar o jaleco por um dia|A pressão de todo mundo baixou dois pontos.|fama5 qual2
`],
exames: ["Nos exames", `
Fazer um mutirão de vista|Sessenta óculos. Um senhor viu que a mulher tinha pintado o cabelo, há um ano.|fama8 cx-1
Medir os corações da equipe|O mais rápido era o de {c}, na hora do café.|t4 qual1
Procurar anemia nas escolas|Acharam vinte e uma. A merenda mudou.|fama8
Calibrar todos os aparelhos|Um deles mentia para agradar.|qual6
Examinar um time de futebol|O goleiro tem reflexos de gato e o colesterol também.|cx6
Trocar o exame que dói pelo que não dói|A fila cresceu em silêncio e sem suor.|qual4 mov2 cx-1
Mostrar a uma criança o próprio sangue no microscópio|"Eu tenho bolinhas!" Correu para contar.|fama6
Fazer exames de quem dirige ônibus|Quatro precisavam de óculos. A cidade inteira ganhou.|fama7 cx2
Avisar um resultado bom na mesma hora|{b} ligou às nove da noite. Do outro lado, alguém gritou para a rua.|fama8
Convidar quem fez exame há cinco anos|Trinta vieram. Dois vieram na hora certa.|fama7 mov2
Refazer um exame por desconfiança|Era outro nome. O frasco tinha um gêmeo.|qual6
Doar um aparelho antigo a um posto|Liga com três pancadas e salva igual.|fama7
Fazer uma noite do pulmão|Assopraram apitos. Um senhor ganhou do neto.|fama5 mov1
Medir a cidade: pressão na praça|A média subiu perto da prefeitura.|fama5 mov2
Ensinar o autoexame às trabalhadoras da fábrica|Uma delas achou. Era cedo. Está ótima.|fama9
Guardar um registro dos acertos difíceis|São dezesseis linhas. A equipe lê nos dias ruins.|t5 qual2
`],
enfermagem: ["Na enfermagem", `
Fazer o mutirão da vacina|Oitocentos braços e uma foto com oitocentos algodões.|fama8 mov2
Ensinar a cuidar de quem está acamado|As filhas aprenderam a virar sem machucar. Os filhos, também.|fama7
Treinar uma parada do coração com cronômetro|{b} salvou o boneco quatro vezes. O boneco parece grato.|qual5 t1
Cantar para as crianças durante a coleta|Uma pediu para tirar mais, pela canção.|fama6
Trocar curativos de quem mora na rua|Às sextas, com café. Um deles traz flores que não se pergunta de onde.|fama9
Fazer um curso de primeiros socorros para porteiros|Em dois meses, dois prédios agradeceram.|fama7
Inventar um jeito de não doer|Um gelinho, uma pergunta sobre futebol, pronto.|fama5 qual2
Ajudar no parto de uma vizinha|O elevador parou no quarto andar. Nasceu no terceiro e meio.|fama8
Dormir na casa de um paciente sem ninguém|{a} contou as respirações e, no fim, as estrelas.|fama8 t1
Lavar as mãos com tinta, para ver o que falta|Faltava o polegar. Sempre o polegar.|qual4
Fazer um diário das dores do bairro|Às segundas, costas. Às sextas, dentes. Domingo à noite, tudo.|qual3 mov1
Preparar uma festa para uma última quimioterapia|Tocaram o sino juntas, a paciente e a avó. O sino rachou.|fama9
Levar vacina de barco|As crianças viram o barco e correram para o mato. Voltaram pelos balões.|fama8 cx-1
Conferir dose por dose com um colega|Pegaram um zero a mais. Um zero.|qual6
Ensinar respiração a quem entra em pânico|Aprendeu o paciente, a acompanhante e {c}, por precaução.|fama5 t2
Aprender com uma parteira antiga|Ela pôs a mão e disse: "é para sexta". Foi.|qual4 t3
`],
corredor: ["No corredor e no jardim", `
Fazer uma tarde de histórias no corredor|O soro de um pingou mais devagar, por interesse.|fama6
Caminhar com os pacientes às sete|Começaram dando a volta no jardim. Já vão até a ponte.|fama7 mov2
Convidar um palhaço de verdade|Fez rir um homem que não ria desde março.|fama8
Plantar uma árvore por bebê acompanhado|É um pomar com nomes. O limoeiro chama-se Beatriz.|fama7
Fazer um coral de asmáticos|As pausas são deles. Ficou lindo.|fama7
Abrir o jardim para cães visitantes|Um deles achou o quarto certo sem perguntar.|fama6 t3
Trocar receitas de comida sem sal|Venceu um feijão com limão. Pediram a receita os que podiam sal.|fama5 qual1
Montar uma biblioteca sobre doenças, em português simples|Uma paciente corrigiu uma vírgula e um remédio.|fama4 qual3
Pôr cadeiras de dois lugares|Quem espera notícia não devia esperar numa cadeira só.|fama8
Fazer um concurso de gessos pintados|Venceu um pé com um mapa-múndi. O Japão coça.|fama5
Ouvir um violoncelo ao meio-dia|Os monitores marcaram a mesma calma em todos.|fama7
Dar um banho de sol coletivo|De chapéu, meias e muita conversa sobre médicos ausentes.|fama5 t2
Fazer aulas de cozinha para diabéticos|A sobremesa era de verdade. Conferiram duas vezes.|fama6 mov1
Receber estudantes para um dia de escuta|Não podiam falar. Saíram roucos de tanto ouvir.|qual3 fama3
Deixar um livro para escreverem|"Hoje não era." Três palavras, sublinhadas.|fama7
Fazer um piquenique dos recuperados|Cada um trouxe o que tinha sido proibido, em pequena quantidade.|fama7 t3
`]
},
tarefas: `
Pedir que {n} atenda o caso que ninguém entendeu|Perguntou da infância. Estava lá.|qual5
Pedir que {n} organize a fila da manhã|Pôs quem tem febre na frente e quem tem pressa ao lado do aquário.|mov3 fama2
Pedir que {n} fale com a família|Usou poucas palavras. Ficou depois delas.|fama7
Pedir que {n} ache a veia impossível|Conversou com o braço. O braço cedeu.|fama4 qual2
Pedir que {n} convença um teimoso a se cuidar|O teimoso negociou: caminha, se {n} caminhar.|fama5
Pedir que {n} arrume os prontuários|Dois pacientes eram um só, com humor diferente.|qual4
Pedir que {n} cuide das crianças do dia|Todas saíram com curativo. Nem todas precisavam.|fama5
Pedir que {n} treine a recepção para emergências|Reconheceram um infarto pelo jeito de segurar a caneta.|qual5
Pedir que {n} ligue para quem faltou|Um tinha esquecido; outro, medo; o terceiro, precisava muito daquela voz.|fama6 mov2
Pedir que {n} compre melhor|As luvas chegaram no tamanho de mãos.|perda-3
Pedir que {n} atenda em casa|Voltou com um diagnóstico e uma rede de tricô.|fama5 cx2
Pedir que {n} explique o exame ao Seu Lauro|Ele explicou de volta, melhor.|fama4 qual1
Pedir que {n} fique no plantão do feriado|Dois foguetes, um peru, um dedo. Todos bem.|cx4 eu-2
Pedir que {n} traduza o que o doutor disse|"É uma gripe com nome bonito."|fama5
Pedir que {n} acompanhe um exame assustador|Falaram de cachorros por quarenta minutos. Acabou.|fama6
Pedir que {n} faça um cartaz sobre lavar as mãos|Tem um sabão que julga.|fama3 qual2
Pedir que {n} procure um convênio novo|Leu cem páginas e achou a armadilha na 71.|cx5 mov2
Pedir que {n} cuide do jardim|A hortelã avançou sobre a recepção.|fama3 eu5
Pedir que {n} ouça quem limpa os corredores|Sabia de tudo havia meses: quem não comia, quem não dormia.|qual4 t2
Pedir que {n} dê a boa notícia|Correu pelo corredor. É proibido. Ninguém viu nada.|fama6 eu6
`,
personas: `
Escuta até o fim da frase|E mais três segundos. É nos três segundos que contam.|Aquece as mãos antes de examinar.|Anota o nome dos cachorros nos prontuários.|Quer consultas mais longas.|Alongar a agenda|4|qual6 fama5 eu20|Atende menos e resolve mais. As contas fecharam no susto e, depois, com folga.
Não erra uma veia|Canta baixinho e, no refrão, já acabou.|Tem uma gaveta de curativos de bichos. O de tubarão é o mais pedido por contadores.|Desmaiou uma vez, com o próprio sangue. Conta a todos.|Quer um método para quem tem pavor de agulha.|Montar a salinha com luz e música|3|fama8 mov2 eu20|Um caminhoneiro enorme saiu de lá com o de tubarão e a cabeça erguida.
Reconhece as pessoas pela tosse|Da recepção, já avisa: "é o Seu Jaime, e piorou".|Lembra aniversários, alergias e brigas de família.|Tem um estoque secreto de biscoitos para jejuns encerrados.|Quer uma recepção sem balcão.|Tirar o balcão|3|fama7 eu22|Senta ao lado de quem chega. Há quem vá só para sentar.
Estuda até na fila do pão|Leu um artigo e salvou um padeiro. Na fila.|Tem livros abertos em todas as mesas, inclusive na sua.|Discute com médicos famosos por carta. Ganhou duas.|Quer pesquisar um caso da região.|Dar uma tarde por semana à pesquisa|3|qual5 fama6 eu20|O nome da cidade saiu numa revista de longe. Escrito errado, com muito respeito.
Leva o hospital nas costas e nega|Chega antes e sai depois "por causa do trânsito". Mora na esquina.|Segura a mão de quem dorme.|Come em pé, em quatro minutos.|Precisa de férias e não vai pedir.|Dar férias, com passagem comprada|4|eu42|Voltou com cor no rosto e uma concha para cada paciente internado em casa.
Conta piadas a pacientes graves|Só as boas. Tem um critério severo.|Fez rir um cirurgião no meio de um ponto.|Chora no carro, com o rádio alto.|Quer trazer música para os corredores.|Pagar um músico às quartas|2|fama8 t4 eu18|Uma senhora que não falava cantou inteira uma valsa. A filha gravou no coração.
`,
papo: `
Disse que a maioria chega com uma dor e vai embora com outra explicada.
Contou de um paciente que trazia flores para a balança, "para ver se ela melhora".
Acha que a frase mais difícil é "não sei", e a segunda, "ainda".
Perguntou quando você foi ao médico pela última vez. Esperou. Anotou.
Lembrou de alguém que não conseguiu salvar. Disse o nome, a rua e o que ele cantava.
Diz que o corredor de madrugada tem o som de um navio.
`,
sit: `
falso_m|O doutor sem diploma|O médico novo, querido por todos, tem um diploma de uma faculdade que nunca existiu.|Denunciar e rever cada paciente dele|fama8 cx-6 qual3|Setecentas fichas. Ele tinha acertado quase todas. Quase.|Mandar embora sem barulho|fama-3 t-3|Abriu consultório em outra cidade. {b} escreveu para lá.
surto|A sala cheia de febre|Vinte crianças da mesma escola com a mesma febre.|Fechar a escola e ir até lá|fama9 qual2|Era a caixa-d'água. Dentro havia um tênis.|Atender em fila especial|fama6 cx3|Desenharam a febre: um dragão laranja. Todos sararam do mesmo dragão.
rico_c|O andar só para ele|Um milionário quer a clínica inteira fechada para a cirurgia do dedo.|Recusar|fama7|Operou na terça, entre um carteiro e uma avó. Fez amizade com os dois.|Aceitar num domingo|cx10 t-2|Vinte seguranças e um dedo. O dedo era pequeno.
dor_c|A dor que não aparece|Uma moça sente dor há dois anos. Nenhum exame mostra nada. Já ouviu que é "da cabeça".|Acreditar e recomeçar do zero|fama8 qual4|Estava lá, atrás de uma palavra em inglês. Tem nome e tem tratamento.|Mandar ao melhor especialista|cx-1 fama6|Ele disse o mesmo que {a} tinha escrito na margem, com interrogação.
convenio|O convênio que corta|O convênio quer pagar metade e o dobro de pressa.|Sair do convênio|cx-5 qual5 mov-2|Metade dos pacientes veio por conta própria. {c} fez um plano de pagar aos poucos.|Aceitar por um ano|mov7 cx4 t-6 qual-2|Consultas de seis minutos. {a} pôs um cronômetro na lixeira.
noite_c|A batida às duas da manhã|Um homem sangra na porta fechada. A clínica não atende emergência.|Abrir|fama9 t3|{b} segurou o corte com as duas mãos até a ambulância. Ele tem uma cicatriz e uma dívida que ninguém cobra.|Levar no próprio carro|fama8|Chegaram a tempo. O banco de trás conta a história.
erro_c|O exame trocado|Duas Marias da Silva. Uma recebeu a notícia da outra.|Ligar já para as duas e pedir perdão|fama4 qual5 t-1|Uma chorou de alívio, a outra ficou em silêncio. {a} foi à casa das duas.|Refazer tudo antes|qual3 fama-2|Mais um dia. Um dia era muito. Mudaram as etiquetas para sempre.
greve_c2|Três dias de plantão|A enfermagem não aguenta mais plantões seguidos. Vieram falar juntos.|Contratar mais gente|t12 cx-8|O café do corredor voltou a ser tomado sentado.|Mudar a escala|t6 qual1|Funcionou melhor às terças. As sextas ainda se arrastam.
doador|O sangue raro|Precisam de um sangue raríssimo até o fim do dia. Só há três doadores na região.|Buscar um deles de carro|fama10|Um pescador. Doou com o anzol no chapéu e pediu sopa.|Pedir pela rádio|fama8 mov1|Vieram noventa. Um era. Os outros encheram o banco.
anjo_c>anjo_c2:7|A menina do quarto do fundo|Uma menina de dez anos faz tratamento longo. Sabe o nome de todos e a senha do café.|Deixar que ajude na recepção|fama8 t5|Entregava senhas com a seriedade de um ministro.|Dar um jaleco do tamanho dela|fama7|Fazia a visita com {a}. Corrigia a letra.
<anjo_c2|O jaleco grande|Uma estudante de medicina quer estagiar aqui. Traz na bolsa um jaleco pequenino.|Dizer "bem-vinda de volta"|t9 fama7|A senha do café ainda era a mesma.|Pendurar o pequeno ao lado do grande|fama8 qual2|No primeiro dia, uma criança perguntou se doía. Ela sentou no chão para responder.
industria_c|A viagem do laboratório|Um laboratório oferece uma viagem à praia. Só pede que receitem o remédio dele.|Recusar|qual4 fama4|O representante ficou para uma consulta. Tinha pressão alta, de tanto oferecer praias.|Aceitar e não receitar|t3 fama-2|Descansaram. Não convidaram outra vez.
velhinha|Dona Celeste não tem nada|Dona Celeste vem toda semana, sem doença nenhuma. Ocupa uma vaga.|Dar a ela um trabalho voluntário|fama8 t3|Recebe quem chega com medo. Ocupa a melhor vaga.|Pedir que {b} converse com ela|fama6|O filho mora a duas ruas. Passou a jantar lá às quartas.
famoso_c|O paciente do 12|Uma figura famosa está internada para observação. Há fotógrafos nas árvores.|Oferecer café aos fotógrafos e dizer nada|fama5 t2|Desceram das árvores para o café. Um precisou de pontos.|Sair com ela pela lavanderia|fama6|Foi dentro do carrinho de lençóis. Mandou lençóis novos, de agradecimento.
fio|O fio desligado|A luz caiu e o gerador engasgou. Há uma pessoa numa máquina.|Bombear à mão, em turnos|qual5 t6 fama5|Onze minutos, quatro pessoas, nenhum pensamento. A luz voltou e ninguém largou.|Correr com ela até o hospital|fama7|Com uma lanterna na boca, {c} abriu caminho gritando nomes de rua.
fake|O chá que cura tudo|Um chá milagroso está fazendo os pacientes largarem os remédios.|Ir ao programa que vende o chá|fama9 mov2|{a} explicou em quatro minutos. O apresentador parou de tomar, ao vivo.|Perguntar a cada paciente, sem ralhar|qual4 fama4|Confessaram dezesseis. O chá era de capim. Capim mesmo.
seguro_c@2|A máquina de um milhão|Oferecem a máquina mais moderna, em trinta e seis parcelas. Os exames teriam de dobrar.|Dividir com o hospital da cidade|qual5 mov3 cx-4|Fica lá, vale para todos, e tem até um apelido.|Recusar|qual1 fama2|"Só peço exame que muda o que vou fazer", disse {a}. Virou frase de parede.
pai_c@1|O pai de {c}|O pai de {c} entrou como paciente. {c} quer estar na sala e não devia.|Tirar {c} e contar tudo depois|t7 qual1|Sentaram juntos na escada. Deu certo. A escada também conta.|Deixar segurar a mão|t8 fama2|A mão foi o melhor remédio dos dois lados.
bilhete_c@3|A caixa do Seu Jaime|Seu Jaime morreu. Deixou uma caixa: todas as receitas que receberam, com um comentário em cada.|Ler em equipe|t9 qual3|"Esta era para dormir. Dormi. Obrigado." São duzentas e três.|Devolver à família|fama7|A família não sabia da caixa. Leram na sua recepção, até tarde.
filial_c@4|O bairro de cima|O bairro de cima não tem médico. Querem uma sala lá, com quase nada.|Abrir dois dias por semana|fama10 cx-4 mov2|A primeira paciente esperava havia quatro anos.|Mandar buscar quem precisa|fama7 cx-2|A van sobe vazia e desce cheia de histórias.
compra_c@5|A rede com trinta clínicas|Uma rede quer comprar. Promete manter o jardim "por um tempo".|Recusar|fama6 t8|O limoeiro Beatriz deu frutos naquela semana. Mandaram um saco para eles.|Vender um terço|cx22 t-4|Mandaram um manual do sorriso. {b} usa para calçar a maca.
robo_c@4|O computador que acerta|Um programa lê os exames melhor que gente. Quase sempre.|Usar junto com a equipe|qual6 cx-3|Discordam uma vez por mês. É quando mais aprendem.|Esperar|t2 qual1|Um ano depois, usaram. {a} ainda confere, com a caneta atrás da orelha.
vacina_c@1|A mãe que tem medo|Uma mãe não quer vacinar. Leu coisas. Está assustada, não errada de propósito.|Ouvir tudo e responder ponto por ponto|fama7 qual2|Foram duas horas. Vacinou. Trouxe a irmã.|Pedir que fale com outra mãe|fama8|Conversaram no jardim. Ninguém soube o que disseram.
nome_c@6|O bebê de dezoito anos|O primeiro bebê acompanhado aqui faz dezoito anos e veio fazer a carteira de motorista: exame de vista.|Mostrar a árvore dele|fama7 t5|Dá abacates. Levou dois e um atestado.|Chamar quem atendeu a mãe|t7 fama4|{a} pôs a mão no ombro dele e precisou levantar o braço.
silencio_c@2|O que {a} não disse|{a} está sem dormir há semanas. Um paciente, uma dúvida, uma noite que não acaba.|Rever o caso com {a}, linha por linha|t9 qual3|Não havia outro jeito. Leram duas vezes. Só então {a} foi para casa.|Dar o nome de alguém que escuta|t8|Voltou às quintas mais leve. Indica a pessoa a colegas, em voz baixa.
sino_c@1|A última sessão|Um homem termina o tratamento hoje. Pediu que não fizessem festa. A equipe já inflou os balões.|Esconder os balões e apertar a mão dele|fama6|Achou um no banheiro. Riu até sentar.|Fazer a festa|t5 fama5|Ficou bravo por um minuto, dançou por vinte.
agua_c2|O esgoto da rua Nove|Todos os doentes da semana moram na mesma rua.|Levar os exames à prefeitura|fama9|Cavaram em dois meses. A rua Nove agora vem só por gripe.|Tratar e ensinar a ferver|fama6 cx1|Ferveram. {b} subiu num caixote e deu a aula. O caixote ficou famoso.
`
}));
