/** VIDA 74 · Escritório de advocacia: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('escritorio_advocacia', {
lugares: `
mesa|Mesa das causas|escrivaninha arquivo relogio +computador +luz +escrivaninha +balanca
biblioteca|Biblioteca|livros estante poltrona +estante +luz +globo +mesao
reuniao|Sala de reunião|mesao cadeiras quadro +lousa +vaso +tv +cafeteira
espera|Recepção|recepcao sofa diploma +planta +aquario +radio +cadeiras
forum|No fórum|banco balcao placa +estatua +arquivo +bandeira +escrivaninha
`,
papeis: ["causas", "pesquisa", "secretaria"],
treino: "Escrever claro|Audiência|Família|Trabalho|Contratos|Júri|Pesquisa|Acordo|Ouvir o cliente|Prazos|Ética|Falar em público",
obras: `
mesa|As mesas|ordem||Arrumar as causas por prazo|1|A pilha do "urgente" descobriu que era a maior.|qual4
mesa|As mesas|sistema|ordem|Pôr um sistema de prazos|7|Apita. O coração de {a}, também, em solidariedade.|qual6
mesa|As mesas|segunda|ordem|Contratar um lugar para mais uma pessoa|9|Dividem a mesa, o abajur e uma causa sobre abajures.|mov5 renda4
mesa|Os papéis|clara||Escrever petições curtas|0|Um juiz leu até o fim. Contou aos outros juízes.|qual6 fama3
mesa|Os papéis|digital|clara|Tirar o papel da mesa|8|A mesa é de madeira. Ninguém sabia.|qual3 perda-3
biblioteca|Os livros|comprar||Atualizar os livros|6|Um dos antigos ainda regulava duelos.|qual4
biblioteca|Os livros|noite|comprar|Abrir a biblioteca aos estudantes|2|Dormem sobre o Código Civil, que é macio.|fama6 t2
biblioteca|A leitura|poltrona||Pôr uma poltrona e um abajur|3|Os melhores argumentos nasceram ali, de meias.|qual3 t2
biblioteca|A leitura|casos|poltrona|Juntar os casos da casa num livro|3|O 112 é sobre uma cabra. Citam-no em todo o estado.|fama5 qual3
reuniao|A sala|redonda||Trocar a mesa comprida por uma redonda|5|Ninguém está na cabeceira. Alguns sentiram tontura.|fama4 qual1
reuniao|A sala|duas|redonda|Fazer duas portas|6|Os casais em guerra não se cruzam mais no corredor.|qual4 fama3
reuniao|O acordo|media||Oferecer mediação|3|Resolveram um muro de vinte anos em duas tardes e um bolo.|renda6 fama6
reuniao|O acordo|crianca|media|Fazer uma sala para as crianças do divórcio|4|Tem um telefone de brinquedo. Ligam para os dois.|fama8
espera|A recepção|simples||Explicar os preços numa folha|0|"Só isso?" ou "tudo isso?", mas agora se sabe.|fama5 mov3
espera|A recepção|gratis|simples|Atender de graça às quartas|2|A fila chega às seis, com pastas de plástico e histórias de anos.|fama10 cx-1
espera|A recepção|rampa|simples|Pôr rampa e porta larga|5|Um cliente entrou e disse: "agora posso processar vocês por outra coisa". Riram.|fama6 mov1
espera|O telefone|noite||Um telefone para prisões à noite|5|Toca às três. É sempre um filho de alguém.|renda6 fama4
espera|O telefone|lingua|noite|Atender em mais línguas|4|Uma mulher contou tudo na própria língua e só então respirou.|fama8 mov2
forum|O fórum|armario||Alugar uma sala perto do fórum|7|{c} corre trinta metros em vez de três quadras. Ganharam quatro prazos.|qual4 mov2
forum|O fórum|juri|armario|Preparar-se para o júri|6|Ensaiam com a vassoura no lugar do réu.|qual4 fama3
forum|A toga|toga||Mandar fazer becas novas|3|As antigas tinham visto derrotas demais.|fama3 t3
forum|O nome|artigo||Escrever artigos no jornal|1|"Seu vizinho e a mangueira: um guia." Recortaram na cidade toda.|fama7 mov4
forum|O nome|radio|artigo|Ter um programa no rádio|3|Um ouvinte se divorciou no ar. Ela também estava ouvindo.|fama8 mov4
forum|O nome|empresa|artigo|Cuidar de empresas grandes|5|Os contratos têm quatrocentas páginas e um único "por favor".|renda9 mov2
forum|A causa|coletiva||Aceitar causas de comunidades inteiras|4|São trezentos clientes e uma só cadeira.|fama9 qual2
`,
ano: {
mesa: ["Na mesa das causas", `
Aceitar a causa que ninguém quer|Contra a companhia de água. Perderam no início, no meio e não no fim.|fama8 cx-1
Reabrir um caso arquivado|Uma testemunha mentiu porque tinha onze anos. Hoje tem quarenta e quer falar.|fama9 qual2
Ler um contrato de trezentas páginas|Na 212, alguém escondeu um elefante.|cx6 qual2
Escrever uma defesa sem uma palavra em latim|O réu entendeu a própria defesa e chorou.|fama7
Resolver a guerra de um muro|Quarenta centímetros e dois sobrenomes. Plantaram uma cerca viva.|fama6 cx2
Montar um testamento com humor|"Ao meu cunhado, a dívida." Foi lido em silêncio, e depois não.|cx4 fama3
Conseguir uma pensão atrasada|Nove anos. Ela comprou sapatos para os três, no mesmo dia.|fama9
Defender um poste|Um carro processou o poste. O poste ganhou.|fama4 cx2
Rever as causas perdidas do ano|Faltou uma pergunta em três delas. Escreveram na parede.|qual5 t1
Tirar do papel um inventário de trinta anos|Havia herdeiros que eram avós.|cx7 fama3
Recusar uma causa boa demais|O cliente mentia. Mentiu também para o próximo advogado.|qual4 fama3
Registrar uma invenção|É um guarda-chuva que avisa. Avisa o quê, ainda discutem.|cx4 fama2
Defender um cachorro acusado de latir|Doze testemunhas. Latiu só uma vez, na audiência, com razão.|fama6
Escrever um contrato de casamento gentil|"Em caso de briga, sorvete antes."|cx3 fama5
Ajudar um inventor roubado|A prova estava num guardanapo. O juiz pediu o guardanapo.|fama7 cx3
Pôr em ordem a papelada de uma vila|Duzentas casas passaram a existir.|fama11 cx-1
`],
biblioteca: ["Na biblioteca", `
Achar uma lei de 1890 que ainda vale|Proíbe galos em teatros. Ganharam por causa dela.|qual4 fama4
Fazer um júri simulado|{b} foi o réu. Condenaram {b} por unanimidade e afeto.|t6 qual3
Estudar o caso de outro país|Lá, a vaca tinha razão. Usaram a vaca.|qual4
Convidar um juiz aposentado|Contou a sentença de que se arrepende. A sala ficou de pé.|qual4 fama4
Traduzir uma lei para a feira|"Comprou estragado? Devolve. Está no papel."|fama8
Procurar por uma vírgula|A vírgula valia uma fazenda.|qual5 cx3
Ensinar os estudantes a perguntar|"Onde o senhor estava?" virou "o que o senhor viu?".|qual4 t2
Emprestar livros à prisão|Um preso corrigiu a própria pena. Estava certo.|fama10
Fazer um grupo de leitura de romances|O réu do romance foi absolvido. Trinta anos tarde.|t5 fama3
Reunir os votos vencidos mais bonitos|Perderam todos, e com que frases.|qual3 t2
Pesquisar a história de um terreno|Teve onze donos e um cemitério de cavalos.|qual3 fama3
Escrever uma cartilha para inquilinos|Os proprietários também leram, preocupados.|fama8 mov2
Treinar uma sustentação com cronômetro|O tempo acabou no meio de "just".|qual3 t2
Catalogar os livros herdados|Dentro de um, um cravo seco e uma sentença de amor.|t4 fama2
Discutir uma ideia nova até meia-noite|Era impossível às oito. Às onze e meia, virou petição.|qual5
Procurar jurisprudência sobre bolos|Existe. É de 1974, e triste.|fama4 qual1
`],
reuniao: ["Na sala de reunião", `
Fazer dois irmãos assinarem o mesmo papel|Assinaram. Um emprestou a caneta ao outro. Foi o mais difícil.|fama7 cx2
Ouvir um cliente até o fim da raiva|Lá no fim havia outra causa, bem menor.|fama6 qual2
Treinar uma testemunha tímida|Olhou para o juiz e disse três frases. Bastavam duas.|qual4 fama3
Fechar um acordo com bolo na mesa|Ninguém grita de boca cheia.|cx5 fama3
Contar a verdade sobre as chances|"Quarenta por cento." O cliente respirou, pela primeira vez.|fama7 qual2
Reunir os vizinhos de um prédio em guerra|O problema era um piano. O pianista tinha oito anos.|fama6
Explicar uma sentença a uma criança|"Você vai ter dois quartos." "E o cachorro?" O cachorro estava na sentença.|fama8
Dividir os bens de um casal de colecionadores|Selos para um, envelopes para outro. Ninguém ganhou.|cx5 fama2
Fazer um casal desistir do divórcio, sem querer|Pediram a lista dos bens. No item 14, riram.|fama8 cx-1
Negociar com um sindicato|Doze horas e uma caixa de laranjas. Assinaram com suco.|cx5 fama3
Trocar de lado por exercício|{c} defendeu o adversário tão bem que preocupou.|qual5
Montar o plano de uma causa numa lousa|Parece um mapa de metrô. A linha vermelha é a tia.|qual4
Receber trezentos moradores numa sala de doze|Fizeram na calçada, com megafone emprestado.|fama9
Abrir um testamento diante da família|"Deixo tudo ao carteiro." O carteiro estava entregando ali naquela hora.|fama5 cx3
Fazer as pazes com um escritório rival|Jantaram. Dividiram a conta com três cláusulas.|mov3 t3
Pedir desculpas em nome de um cliente|Era o que a outra parte queria desde o começo.|fama8
`],
espera: ["Na recepção", `
Fazer um mutirão de documentos|Quatrocentas certidões. Um homem de sessenta anos soube a data do próprio aniversário.|fama11
Atender quem não sabe se tem uma causa|Metade tinha. A outra metade tinha só razão.|fama7 mov2
Responder cartas de presos|Sessenta e uma. Uma era um desenho do mar.|fama8
Pôr um cartaz: "leia antes de assinar"|O vendedor de aspiradores mudou de bairro.|fama7
Acompanhar uma mulher à delegacia|{b} ficou de pé ao lado o tempo inteiro. Não precisou falar.|fama10
Fazer a tarde do inquilino|O dono de nove prédios sentou no fundo e tomou notas.|fama6
Oferecer um telefonema a quem precisa|Uma mãe soube do filho. Estava bem. Estava preso, mas bem.|fama7
Contar no jornal um caso sem nomes|Seis pessoas acharam que era delas.|fama5 mov3
Dar aula de direitos na escola|Um menino processou a cantina. Fizeram acordo: pão de queijo.|fama7
Ajudar imigrantes com os papéis|Quarenta e duas famílias e uma palavra nova em cada língua.|fama9 mov1
Devolver os honorários de uma causa perdida|O cliente não quis. Deixou uma galinha.|fama7 cx-1
Receber a visita de quem saiu da prisão inocente|Quis conhecer a poltrona. Dormiu nela.|fama9 t5
Fazer uma festa de fim de prazo|Rasgaram o calendário velho, com muito respeito.|t7
Ouvir a secretária sobre quem entra|"Esse mente. Esse tem medo. Essa já ganhou." Errou uma vez.|qual4 t3
Pôr água, lenços e silêncio à mão|Quem entra aqui não vem por gosto.|fama5
Fazer um retrato de clientes que venceram|Num deles, uma vila inteira segura uma escritura.|fama7 mov2
`],
forum: ["No fórum", `
Fazer uma sustentação de cinco minutos|Os outros falaram quarenta. O juiz acordou nos cinco.|qual4 fama5
Defender alguém no júri|Sete jurados, uma lágrima, um "não" que valeu uma vida.|fama9 qual2
Encontrar a testemunha que faltava|Vendia pipoca em frente ao fórum. Vira tudo.|qual5 fama4
Convidar o promotor para um café|Discordam de tudo, menos do açúcar.|qual3 fama3
Correr contra um prazo a pé|{c} chegou às 17h59, sem um sapato.|qual4 t2
Assistir a um julgamento só para aprender|O advogado perdeu por falar mais uma frase.|qual4
Fazer um pedido urgente no domingo|O juiz atendeu de chinelos. Assinou de chinelos.|fama7 qual2
Levar a causa até a última instância|Onze anos. No fim, leram o nome certo.|fama10 cx-2
Ajudar a pintar o fórum|As paredes ouvem melhor em branco.|fama4
Fazer uma pergunta que muda tudo|"De que cor era a porta?" Não havia porta.|qual5 fama5
Pedir desculpas ao juiz pelo atraso|Ele também tinha se atrasado. Ficou entre os dois.|fama3 t2
Reconhecer um erro no meio da audiência|O juiz parou, olhou, e agradeceu. Ganharam por isso.|fama7 qual3
Conhecer os funcionários do cartório|Sabem de tudo, inclusive onde está o processo de 1988.|qual4 mov1
Ouvir uma sentença difícil ao lado do cliente|Não havia nada a dizer. {a} pôs a mão no ombro.|fama6
Ensinar jovens advogados a perder|"Primeiro, coma. Depois, recorra."|t4 fama3
Vencer uma causa por um detalhe|O carimbo era de um sábado.|qual4 cx4
`]
},
tarefas: `
Pedir que {n} escreva a petição mais curta|Uma página. A última linha é uma pergunta.|qual5
Pedir que {n} ache o processo perdido|Estava segurando uma porta no cartório.|qual3 fama2
Pedir que {n} fale com a parte contrária|Voltou com um acordo e um convite para um batizado.|cx4 fama3
Pedir que {n} prepare a testemunha|Aprendeu a dizer "não sei", que é a parte difícil.|qual4
Pedir que {n} atenda a fila da quarta|Dezenove histórias. Ficou com três na cabeça até sexta.|fama8
Pedir que {n} confira os prazos|Achou um que venceria no feriado. Feriado também vence.|qual5
Pedir que {n} explique o contrato à noiva|A noiva riscou uma cláusula e o noivo, o suor.|fama5 cx2
Pedir que {n} pesquise a noite toda|Às quatro, gritou. Às cinco, dormiu. Às nove, ganharam.|qual5 eu-2
Pedir que {n} visite um cliente preso|Levou um livro e trouxe a verdade.|fama7 qual1
Pedir que {n} faça a sustentação|A voz tremeu na primeira frase e nunca mais.|hab2 fama4
Pedir que {n} acalme dois sócios|Trocaram as cadeiras. Funcionou, por incrível que pareça.|fama5
Pedir que {n} cobre honorários com delicadeza|"Lembramos do senhor com carinho e vencimento."|cx5
Pedir que {n} organize a biblioteca|Os romances ficaram ao lado do Direito de Família.|qual2 t2
Pedir que {n} leia as letras miúdas|Precisou de lupa e de coragem.|qual4
Pedir que {n} fale na rádio|Um ouvinte perguntou se podia processar o cunhado. "Sempre."|fama6 mov2
Pedir que {n} acompanhe a leitura do testamento|Ninguém gritou. Um gato foi reconhecido.|cx3 fama2
Pedir que {n} treine o estagiário|"Regra um: o cartório fecha às cinco."|t3 qual1
Pedir que {n} revise a causa da vila|Faltava um mapa. Desenhou o mapa.|qual4 fama3
Pedir que {n} recuse um cliente com elegância|Ele agradeceu e só entendeu na rua.|qual3
Pedir que {n} almoce, por favor|Almoçou. Em doze minutos, com um processo.|eu7
`,
personas: `
Pergunta o que ninguém perguntou|"E o cachorro, latiu?" Não tinha latido.|Fica em silêncio até que o outro o preencha.|Anota com caneta verde o que é mentira.|Quer fazer júri.|Pagar a preparação|4|qual5 fama4 hab6 eu18|No primeiro, falou onze minutos. Uma jurada escreveu depois, só para agradecer a clareza.
Conhece todos no fórum|Os porteiros guardam cadeira. Os juízes, distância respeitosa.|Sabe o dia de bom humor de cada vara.|Tem um guarda-chuva em cada andar.|Quer mais causas de quem não pode pagar.|Reservar uma parte do tempo|3|fama12 eu24|A primeira foi de uma cozinheira. Ganhou. Ela manda empadas às sextas para o escritório e para o juiz.
Escreve como quem conversa|As sentenças copiam trechos inteiros, sem aspas.|Corrige o cardápio dos restaurantes.|Tem um romance na gaveta: o culpado é a vírgula.|Quer escrever um guia para gente comum.|Publicar o guia|3|fama10 mov3 eu20|"Direito para quem está em pé na fila." Está em toda delegacia, com marca de café.
Acredita em acordo|Já fez um jacaré e um pescador conviverem, juridicamente.|Leva balas no bolso para as pausas.|Diz que toda briga tem um dia em que quer acabar.|Quer abrir uma sala só de mediação.|Montar a sala|5|renda6 fama8 eu18|A primeira dupla brigava por uma vaga de garagem. Hoje dividem o carro.
Perdeu uma causa e nunca esqueceu|Guarda a foto do cliente na carteira.|Trabalha aos domingos, no mesmo processo antigo.|Fala dele no presente.|Quer reabrir o caso.|Dar três meses para reabrir|5|fama13 qual3 eu26|Levou os três meses e uma testemunha de noventa anos. Ele saiu numa manhã de chuva. {n} levou um guarda-chuva.
Organiza o caos dos outros|A agenda é uma obra de arte, com seis cores e um aviso de almoço.|Sabe as datas de aniversário dos processos.|Atende dois telefones e aponta a cadeira para um terceiro.|Quer fazer faculdade de Direito.|Pagar as mensalidades|6|hab12 qual2 eu22|Prestou o exame numa segunda. Na quarta, defendeu o carteiro. O carteiro venceu.
`,
papo: `
Disse que a justiça tem dois metros de altura e é preciso pular.
Contou de um cliente que ganhou tudo e ficou sozinho na sala com tudo.
Acha que a palavra mais cara do idioma é "assine".
Perguntou qual foi a última vez que você pediu desculpas sem estar errado... ou errada.
Falou de um juiz que rega as plantas do fórum em segredo.
Sonha com prazos. Acorda às 23h59.
`,
sit: `
culpado|O cliente disse que foi ele|Na véspera do júri, o seu cliente confessa: foi ele mesmo.|Defender o que é justo: uma pena certa|qual5 fama3|Pegou menos do que pediam e o que merecia. Escreve da prisão. Está estudando.|Deixar a causa|qual3 cx-2|O próximo perdeu por excesso de fé.
vizinha_ad|A mangueira|A mangueira de um cai no quintal do outro. Processam-se há vinte anos. As mangas são ótimas.|Levar os dois para colher|fama8|Fizeram geleia. O rótulo tem os dois nomes, em ordem alfabética, por acordo.|Ganhar a causa|cx5 fama1|Cortaram a árvore. Passam a tarde olhando o céu vazio.
grande_ad|A fábrica e o rio|Trezentos pescadores contra uma fábrica que matou o rio. Eles podem pagar em peixe, quando houver.|Aceitar|fama12 cx-6 t3|Sete anos. No oitavo, mandaram um peixe. Um só, enorme, embrulhado na sentença.|Aceitar junto com outros escritórios|fama8 cx-2 qual2|Dividiram papéis, noites e, no fim, o peixe.
juiz_ad|O convite do juiz|O juiz da sua maior causa convida você para um fim de semana na fazenda.|Recusar por escrito|qual4 fama4|Ele também convidou a outra parte. Ela foi. Anularam tudo depois.|Avisar a outra parte|fama6 qual3|O juiz mudou de vara e de amigos.
crianca_ad|O menino que quer escolher|Um menino de onze anos entra sem os pais. Quer saber se pode escolher com quem morar.|Explicar tudo, com calma, e chamar os dois|fama9|Os pais ouviram a gravação. Pararam. Mudaram para a mesma rua.|Pedir ao juiz que o escute|fama8 qual3|Falou vinte minutos. O juiz desceu do estrado para ouvir.
prazo_ad|17h52|A petição está pronta. O cartório fecha em oito minutos. Está chovendo, e o carro não pega.|Correr|fama4 t3|{c} entregou às 17h59, pingando. O carimbo borrou um pouco. Valeu.|Ligar e implorar|qual2 fama3|Seguraram a porta com um processo de 1988.
influente|O filho do dono da cidade|O rapaz atropelou alguém. O pai oferece o que você quiser para dizer que o carro foi roubado.|Recusar e atender a vítima|fama13 cx-2|Foi a causa mais fria e mais comprida da casa. Venceram num dia comum.|Recusar|fama5 qual2|Outro aceitou. O carro "roubado" tinha o boletim escolar no porta-luvas.
testamento>testamento2:3|O velho e os três testamentos|Um senhor muda o testamento toda semana, conforme o almoço de domingo.|Pedir que espere um mês entre um e outro|qual4 fama3|Em três meses, havia um só. Os domingos melhoraram também.|Fazer todos|cx6|São quarenta e um. O décimo segundo deixa tudo a um garçom.
<testamento2|A leitura|O senhor dos testamentos morreu. A família está na sala. O último diz: "o que importa está na gaveta da cozinha".|Ir com eles até a cozinha|fama8 cx3|Uma carta para cada um e uma receita. Leram em pé, de casaco.|Ler primeiro o resto|cx5 fama2|Ninguém ouviu o resto. Estavam todos olhando a porta.
prova_ad|O envelope por baixo da porta|Alguém deixou um envelope com a prova de que você precisa. Foi roubada.|Não usar e procurar outro caminho|qual6 fama4|O caminho existia: um porteiro, um caderno, duas datas.|Usar|cx6 fama-4|O juiz jogou fora. A causa quase foi junto.
rival_ad|A cadeira do outro lado|O advogado do outro lado passou mal no meio do júri. Pode pedir para seguir sem ele.|Pedir para adiar|fama9|Ele voltou em duas semanas e venceu. Mandou um vinho. Bom.|Seguir|cx4 fama-5|Ganharam. Ninguém apertou a mão de ninguém.
greve_ad|O estagiário do canto|O estagiário trabalha doze horas e ganha um sanduíche. Alguém escreveu isso no banheiro.|Pagar de verdade|t9 cx-3 fama3|Ele tinha escrito em latim. Ainda assim, entenderam.|Cortar as horas pela metade|t6 qual1|As ideias dele melhoraram com sono.
famoso_ad|O divórcio do ano|Duas celebridades se separam. O país quer saber. Uma delas está na sua sala, chorando de óculos escuros.|Fechar em segredo|cx9 fama4|Saiu no jornal um mês depois, em duas linhas. Foi um milagre técnico.|Pedir que a outra venha também|fama7 cx5|Decidiram na sala redonda. Dividiram até os fãs.
animal|A cabra do 112|A cabra famosa morreu. O dono quer saber se a jurisprudência continua.|Dizer que é eterna|fama6 t3|Ele chorou e mandou fazer uma placa: "citada em 31 decisões".|Convidá-lo para contar a história|fama6 mov1|A plateia de juristas, em pé. Alguém baliu, com respeito.
refugiado|A família no aeroporto|Uma família está há nove dias no aeroporto. Se voltarem, morrem.|Ir agora, com cobertores e um pedido|fama13 qual2|Dormiram na biblioteca por duas semanas. A menina leu a seção de Penal.|Trabalhar com uma associação|fama9 t2|Assinaram às quatro da manhã. O carimbo fez um barulho bonito.
muro_ad|A praça vendida|A prefeitura vendeu a praça numa sexta à noite.|Entrar na justiça no sábado|fama11|Às oito da manhã, o trator encontrou uma ordem, um banco e quarenta avós.|Juntar assinaturas primeiro|fama8 mov2|Nove mil. O prefeito descobriu que adorava a praça.
honorario@1|O pagamento em quadros|Um pintor pobre pagou a causa com três quadros. Um crítico quer comprar.|Devolver um ao pintor|fama9 cx4|Ele vendeu e comprou tinta. Os outros dois ficaram na sala redonda.|Vender os três|cx12 fama-2|O pintor soube pelo jornal. Não disse nada. Pintou isso.
espiao_ad@2|O microfone na sala|{b} achou um microfone embaixo da mesa redonda.|Dar uma pista falsa|fama4 t4|A outra parte apareceu com provas sobre uma tia que não existe.|Chamar a polícia|qual5 fama4|Era da outra parte. O acordo saiu rápido.
prisao_ad@2|O inocente|Um homem escreve há seis anos. Diz que não foi ele. Todos dizem isso. {a} acredita.|Dar tempo e gente ao caso|fama14 cx-5 t3|Dois anos. Um exame. Um telefonema às sete da manhã. A mãe dele atendeu o segundo.|Mandar a uma associação que cuida disso|fama7|{a} continuou indo aos sábados.
lei_ad@3|O projeto de lei|Um deputado quer que vocês escrevam uma lei sobre inquilinos.|Escrever com inquilinos e donos na sala|fama11 qual3|Passou com três vírgulas a menos. Discutiram cada uma.|Escrever só a parte técnica|cx6 fama3|Mudaram tudo no plenário, menos a data.
tecnologia_ad@4|O juiz de máquina|Um programa prevê sentenças. Diz que a causa da vila tem 3% de chance.|Ir assim mesmo|fama10 qual2|Ganharam. O programa pediu mais dados.|Usar para se preparar|qual6 cx-3|Mostrou onde o argumento era fraco. Ali, puseram a avó da vila.
socio_ad@3|O nome na porta|{a} trabalha aqui há anos e recebeu proposta de uma firma com elevador próprio.|Pôr o nome de {a} na porta|t10 cx-4 fama3|{a} chegou cedo no dia da placa. Fingiu que passava.|Desejar sorte|t-3 fama2|Voltou para almoçar toda sexta. E para usar a poltrona.
centenario_ad@6|A causa mais antiga|O processo da ponte tem mais idade que {c}. Hoje saiu a decisão. Os dois lados já morreram.|Avisar os netos|fama8|Encontraram-se na ponte. Não sabiam de que lado era cada um.|Arquivar com uma cerimônia|t6 fama3|Puseram na prateleira de cima, com um laço. A poltrona suspirou.
aluna_ad@5|A menina do quarto dela|A menina que perguntou pelo cachorro na sentença é estudante de Direito.|Oferecer estágio|t6 fama6|Atende as crianças. A primeira pergunta é sempre sobre os bichos.|Mostrar o processo dela|fama7|Leu a linha do cachorro. "Foi a única que eu entendi."
compra_ad@5|A firma de trinta andares|Uma firma enorme quer engolir o escritório e "otimizar" as quartas-feiras grátis.|Recusar|fama9 t7|Na quarta seguinte, havia fila até a esquina. Alguém trouxe empadas.|Vender a parte das empresas|cx20 mov-3 fama2|Ficaram as pessoas. A firma ficou com os contratos de quatrocentas páginas.
erro_ad@1|O prazo perdido|Um prazo passou. Foi {b}. Uma cliente perdeu a casa por um dia.|Contar a verdade e pagar|fama8 cx-9 qual4|Ela mora numa casa parecida. Nunca mais precisou de advogado, e virou amiga.|Tentar reverter|qual4 cx-3 t-2|Conseguiram, em catorze meses. {b} contou cada um.
`
}));
