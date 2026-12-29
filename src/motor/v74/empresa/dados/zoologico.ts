/** VIDA 74 · Zoológico: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('zoologico', {
lugares: `
savana|A savana|leao girafa arvore +elefante +tanque +tanque +arvore
aves|O viveiro e o lago|passaro arvore tanque +passaro +horta +ponte +aquario
hospital|O hospital dos bichos|maca balanca remedios +microscopio +gaiolas +raiox +luz
cozinha|A cozinha dos bichos|hortifruti mesao geladeira +balcao +sacos +balanca +canteiro
portao|O portão e as trilhas|guiche fachada banco +barraca +placa +jacare +onibus
`,
papeis: ["trato dos animais", "veterinária", "visitas e jardins"],
treino: "Felinos|Aves|Répteis|Grandes animais|Nutrição|Primeiros socorros animais|Enriquecimento|Contenção segura|Filhotes|Botânica|Educação ambiental|Resgate",
obras: `
savana|A savana|sombra||Plantar sombra de verdade|7|A girafa comeu a primeira muda. Plantaram uma mais alta que ela.|qual4 fama2
savana|A savana|largo|sombra|Dobrar o espaço dos leões|34|O leão andou até o fim, parou e olhou para trás, como quem confere a escritura.|qual7 fama6
savana|A savana|lama|sombra|Fazer um lamaçal para os elefantes|9|Entraram cinzentos e saíram marrons, crianças de quatro toneladas.|qual5 fama4
savana|A savana|noite|largo|Fazer abrigos aquecidos|15|No frio, a girafa agora dorme deitada. É a prova de que confia.|qual5
savana|Os vidros|vidro|largo|Trocar grades por vidro e fosso|21|O tigre encostou o nariz do outro lado. Uma avó encostou o dela.|fama8 mov4
aves|O viveiro|alto||Aumentar o viveiro para cima|18|A harpia bateu as asas três vezes e lembrou que era para isso.|qual6 fama4
aves|O viveiro|entra|alto|Deixar o público caminhar por dentro|12|Um tucano roubou um brinco. Guardam-no com a placa "acervo".|mov6 renda5
aves|O lago|limpo||Limpar o lago e plantar as margens|10|Chegaram onze garças que ninguém convidou. Ficaram.|qual4 fama3
aves|O lago|aquario|limpo|Abrir uma sala de peixes do rio da região|20|Os pescadores cumprimentam alguns pelo nome.|renda7 fama4
hospital|O hospital|mesa||Montar uma sala de cirurgia|24|O primeiro paciente foi um jabuti de cento e dez anos. Reclamou da pressa.|qual6
hospital|O hospital|quarent|mesa|Construir uma quarentena|14|Ninguém entra sem lavar as botas. Nem a diretoria. Principalmente a diretoria.|qual5
hospital|O resgate|resg||Receber animais feridos da estrada|8|Uma onça atropelada chegou numa caminhonete, no colo do motorista.|fama9 qual2
hospital|O resgate|solta|resg|Fazer uma área de preparo para a soltura|16|Ali ninguém fala nem dá nome. É para que não sintam falta.|fama10
hospital|Os filhotes|berc|mesa|Montar um berçário|9|Mamadeira de três em três horas para um tamanduá que se acha gato.|qual4 mov4 fama3
cozinha|A cozinha|dieta||Refazer as dietas com especialista|5|O macaco emagreceu dois quilos e a paciência.|qual6
cozinha|A cozinha|frio|dieta|Comprar uma câmara fria|13|Cabem oito dias de comida e {c}, que entrou no verão e demorou a sair.|perda-5
cozinha|A cozinha|horta|dieta|Plantar a própria comida|8|O hipopótamo é o maior consumidor de alface do estado.|perda-4 fama3
cozinha|O jeito de servir|busca|dieta|Esconder a comida em vez de servir|3|O urso levou uma hora para achar o mel e pareceu dez anos mais novo.|qual6 fama3
portao|As visitas|guia||Contratar gente que conte histórias|5|"Esta é a Berta. Já mandou dois diretores para o hospital."|renda5 fama5
portao|As visitas|noite2|guia|Abrir à noite, com lanternas vermelhas|10|De dia, dormem. À noite, a cidade descobriu que o zoológico tem outro elenco.|renda8 mov4
portao|As visitas|escola|guia|Fazer aulas para as escolas|6|Um menino disse que quer ser anta. Aplaudiram.|renda6 fama7
portao|As trilhas|trilha||Refazer as trilhas com sombra e bancos|11|Os avós chegam agora até os flamingos.|mov5 fama3
portao|As trilhas|trem|trilha|Pôr um trenzinho|17|Apita na curva da onça, que responde.|renda8 mov4
portao|O nome|ninguem||Acabar com os shows de animais|0|A foca nunca mais bateu palmas. Continua batendo, mas agora é porque quer.|fama9 qual3
portao|O nome|pesquisa|ninguem|Abrir as portas à universidade|7|Há doze estudantes contando o que faz um bugio às quatro da tarde. Nada.|fama6 qual4
portao|O nome|padrinho|ninguem|Criar padrinhos para os bichos|2|O sapo tem trinta e um. O leão ficou com ciúme.|renda7 fama5
`,
ano: {
savana: ["Na savana", `
Dar um banho nos elefantes com o público|Molhou-se a terceira fila. E a quarta. E um noivo.|mov5 fama4
Medir a girafa|{a} subiu numa escada. A girafa mediu {a}.|qual3 t3
Pôr cheiro de zebra num tronco|O leão ficou quarenta minutos filosofando.|qual5
Deixar os leões verem a neve|Mandaram fazer uma pilha de gelo. A leoa mais velha rolou como um filhote.|fama6 qual3
Treinar o rinoceronte para o exame de sangue|Oferece a orelha por uma melancia. Barato, considerando o rinoceronte.|qual6
Contar as pintas das onças|Cada uma tem a sua. Uma delas tem um coração, no lado que esconde.|fama5 qual2
Trocar os leões de lado por uma semana|Cheiraram tudo. A casa do vizinho é sempre mais interessante.|qual4
Observar um dia inteiro sem interferir|A zebra espera a girafa acordar. Todos os dias. Ninguém sabia.|qual5 fama2
Esconder abóboras pela savana|O elefante pisou, comeu e guardou uma. Para depois.|qual4 fama3
Ensinar os vigias a ler os bichos|"Orelha para trás, a gente para trás."|qual5 t2
Pesar o elefante|Quatro mil e cem. Subiu na balança com cara de festa que acabou.|qual3 fama3
Pedir silêncio diante da leoa grávida|A trilha inteira cochichou por um mês.|fama6
Plantar capim de três tipos|A zebra tem agora entrada, prato e sobremesa.|qual4 perda-1
Separar dois machos que brigam|Um ficou com a colina e o outro com o orgulho.|qual4 t1
Montar um mirante de madeira|Dali se vê a girafa pelos olhos dela.|mov5 fama3
Aposentar o leão mais velho longe do público|Dorme ao sol, sem ninguém pedindo que ruja.|fama7
`],
aves: ["No viveiro e no lago", `
Ouvir o amanhecer do viveiro com visitas|Às cinco e meia, quarenta pessoas de pijama e um sabiá solista.|mov4 fama5
Ensinar uma arara a voar aos dezoito anos|Tinha vivido numa sala. Levou três meses e um "vai" coletivo.|fama9
Trocar os poleiros por galhos de verdade|As patas agradeceram; o papagaio, em voz alta e com palavrão.|qual5
Contar os flamingos|Trinta e dois. Ou trinta e um e um reflexo.|qual2 fama2
Salvar os ninhos antes do temporal|{b} segurou uma caixa de ovos por duas horas, sem se mexer.|qual4 fama4
Apresentar dois pinguins solitários|Ela aceitou a pedra que ele trouxe. É assim que se casam.|fama7 mov2
Fazer uma tarde de silêncio para as corujas|Um menino barulhento guardou o segredo mais bem guardado da turma.|fama4 qual2
Consertar a asa de um urubu|Ninguém queria apadrinhar. Agora são quarenta.|fama7
Proibir o pão no lago|Os patos protestaram por dois dias e viveram mais dez anos.|qual5
Ensinar o papagaio a não insultar o prefeito|Aprendeu a insultar com mais classe.|fama5 t4
Criar libélulas para o lago|Comem mosquitos e parecem broches.|qual4 perda-1
Seguir uma garça para saber onde ela dorme|Dorme no telhado da delegacia.|fama5 t2
Fazer uma chuva fina em agosto|O viveiro inteiro abriu as asas ao mesmo tempo.|qual5 fama4
Trocar aves com outro país, para ter filhotes|O avião trouxe seis caixas que piavam em outra língua.|qual5 cx-2 fama3
Limpar o fundo do lago|Saíram moedas, um sapato e uma tartaruga desaparecida em outra gestão.|qual3 perda-2
Chocar um ovo que ficou órfão|Pôs a cabeça para fora na mão de {c} e decidiu: mãe.|fama7 t3
`],
hospital: ["No hospital", `
Operar o dente de um tigre|O dentista da cidade tremeu até a anestesia. Depois, tremeu de orgulho.|fama6 qual3
Fazer uma prótese para um jabuti|Tem uma rodinha no lugar da pata. É o mais rápido dos jabutis.|fama8 qual2
Examinar todos os répteis num mesmo dia|Trinta e quatro cobras e uma lista sem erros. Uma delas dormiu numa bota.|qual5 t-1
Passar a noite com um filhote que não come|Às quatro, mamou. Às quatro e um, {b} riu sem fazer barulho.|qual4 fama4
Tratar a tristeza de um macaco|Remédio: um cobertor, um amigo e uma janela.|qual5 fama3
Mostrar uma cirurgia aos estudantes|Dois desmaiaram. A cobra, não.|fama5 qual2
Devolver uma onça à mata|Saiu da caixa, parou, não olhou para ninguém. Perfeito.|fama12
Descobrir o que adoecia os sapos|Era o sabão das mãos carinhosas.|qual6
Pesar um beija-flor|Quatro gramas e uma opinião.|qual3 fama4
Recolher as aves de um traficante|Duzentas, em caixas de sapato. Salvaram cento e noventa e uma.|fama11 cx-1
Fazer uma radiografia da jiboia|Precisaram de sete chapas e muita paciência no chão.|qual4 t2
Emprestar a equipe a uma fazenda|O touro ficou bom e mandou, digamos, lembranças.|cx5 fama2
Dar óculos escuros a um pinguim operado|Usou por uma semana. Os outros o respeitaram mais.|fama8 mov2
Fazer o parto da girafa|A bebê caiu de dois metros, levantou e viu tudo de cima.|fama9 mov4
Criar uma ficha para cada bicho|"Berta. Não gosta de chapéus. Gosta de jazz."|qual5
Vacinar os lobos|Um uivou antes da agulha. Oito acompanharam, por solidariedade.|qual4 t2
`],
cozinha: ["Na cozinha dos bichos", `
Fazer picolés de fruta para o calor|O urso ficou com o palito como quem guarda ingresso.|fama6 qual2
Preparar quatrocentos pratos diferentes antes das oito|O último foi um só grilo, bem apresentado.|qual4 t1
Convencer o mercado a doar as sobras|Dois mil quilos de manga feia. Ninguém ali julga manga.|perda-5
Fazer um bolo para o elefante|De feno, abóbora e trinta e nove cenouras. Apagou as velas com a tromba.|mov5 fama5
Descobrir quem rouba as bananas|{c} pôs farinha no chão. Eram pegadas de {a}.|perda-3 t4
Criar minhocas|Vão bem, obrigado. São nove mil e trabalham no escuro.|perda-3 qual1
Congelar peixes em blocos de gelo|Os lobos-marinhos jogaram futebol antes do almoço.|qual5 fama3
Servir a comida em horários incertos|Como na vida. Os bichos ficaram mais espertos, e os tratadores também.|qual5
Provar a ração do macaco|{b} pediu a receita.|t4
Montar cestas para os animais idosos|Tudo macio, morno e sem semente. {a} suspirou de inveja.|qual4 fama2
Pesar o que sobra em cada cocho|O camelo odeia beterraba desde sempre e nunca disse.|perda-4 qual2
Ensinar crianças a montar um prato de anta|Ficou tão bonito que uma mãe tirou foto e fome.|fama5 cx3
Colher folhas pela cidade|Os vizinhos podam, a girafa almoça.|perda-3 fama4
Trocar o fornecedor de peixe|O pinguim devolveu o anterior, um por um.|qual4 perda-1
Fazer sopa para quem trabalha no frio|O cheiro atraiu três quatis e o contador.|t7
Inventar um brinquedo que solta amendoim|O chimpanzé o consertou, melhorou e escondeu.|qual5 fama2
`],
portao: ["No portão e nas trilhas", `
Receber quem nunca veio|Uma vila inteira, em três ônibus. Um senhor tirou o chapéu para o elefante.|fama10 cx-1
Fazer um batismo com voto da cidade|O hipopótamo se chama "Sutil". Democracia.|mov6 fama4
Contar por que cada bicho está aqui|Ninguém riu na placa do circo. Muita gente leu duas vezes.|fama8
Dormir em barracas perto dos lobos|Às três, trinta pessoas uivaram. Os lobos comentaram.|cx6 fama4
Ensinar o que fazer ao achar um filhote|"Nada. A mãe está olhando." Salvaram muitos por não fazerem nada.|fama8
Fazer uma corrida ao redor do zoológico|O avestruz correu do outro lado da cerca e venceu sem inscrição.|mov5 fama4
Trocar brinquedos quebrados por ingressos|Os quatis testaram os brinquedos. Eram fáceis.|fama6 mov2
Explicar a uma criança por que o lobo morreu|"Ele estava velho." "Teve uma vida boa?" "Aqui, teve."|fama7
Convidar um pintor para as paredes|O jacaré pintado assusta mais que o de verdade, que dorme.|mov4 fama3
Contratar um palhaço que explica cobras|Terminou com uma no pescoço e um respeito novo.|mov4 t3
Fechar por um dia para descanso|Abriram as trilhas para os bichos soltos do lago. Um pato foi até a bilheteria.|qual5 t5
Plantar mil mudas com as escolas|O tamanduá inspecionou. Está aprovado.|fama8
Fazer visitas para quem tem medo|Um bombeiro de dois metros segurou, enfim, uma aranha.|fama6 cx3
Vender adubo de elefante|"O melhor da cidade, de fonte confiável."|cx7 perda-1
Oferecer uma manhã calma a crianças autistas|Sem filas, sem som. Um menino falou com uma ema por uma hora.|fama11
Montar uma exposição de pegadas|A de {c} foi classificada como "grande ruminante".|t4 mov3
`]
},
tarefas: `
Pedir que {n} convença a onça a mudar de casa|Usou perfume. Ninguém pergunta qual.|qual5
Pedir que {n} conte a história da Berta|A turma saiu de costas, com respeito.|fama6 mov1
Pedir que {n} dê mamadeira ao tamanduá|Agora são inseparáveis e pegajosos.|t5 qual1
Pedir que {n} ache o quati fugitivo|Estava na lanchonete, na fila.|fama4 perda-1
Pedir que {n} cuide do lago por um mês|A água ficou tão limpa que os patos desconfiaram.|qual4
Pedir que {n} fale com a vizinhança sobre os uivos|Uma moradora pediu que uivassem mais cedo, por causa da novela.|fama5
Pedir que {n} escove o camelo|Encheu quatro sacos. Alguém fez um cachecol.|qual3 cx2
Pedir que {n} monte um quebra-cabeça para o polvo|Resolveu em seis minutos e jogou água.|qual5 t2
Pedir que {n} vigie o ninho da harpia|Dezesseis noites. O ovo rachou na décima sétima, com {n} dormindo em pé.|qual5 fama3
Pedir que {n} faça as compras da semana|Quinhentas alfaces, noventa peixes, um abacaxi "para a Berta".|perda-3
Pedir que {n} corte as unhas do rinoceronte|Com lixa, conversa e melancia.|qual4 fama2
Pedir que {n} acompanhe um repórter|O repórter perdeu o microfone para um macaco. O macaco fez a melhor pergunta.|fama7 mov2
Pedir que {n} arrume as placas|"Não alimente os animais. Eles já estão falando de você."|fama4 mov1
Pedir que {n} treine a equipe nova|Lição um: portas. Lição dois: portas.|qual5
Pedir que {n} sente com o macaco triste|Dividiram uma laranja e uma tarde.|qual3 eu4
Pedir que {n} plante a comida da girafa|Mais alto. Mais alto. Aí.|perda-2 qual2
Pedir que {n} revise todas as fechaduras|Cento e doze. A trinta e um estava só encostada, há sabe-se lá quanto.|qual6
Pedir que {n} grave os sons da noite|Há um que ninguém identifica.|fama5 qual1
Pedir que {n} negocie um transporte de hipopótamo|O caminhão pediu adicional de insalubridade.|cx-1 mov5
Pedir que {n} tire um dia longe dos bichos|Foi ao campo. Voltou com uma cabra perdida.|eu8
`,
personas: `
Fala com o rinoceronte sobre política|Dizem que concordam.|Entra na trilha e os bichos viram a cabeça.|Conhece a pegada, o hálito e o mau humor de cada um.|Quer tirar o elefante solitário da solidão.|Trazer uma companheira de longe|12|qual7 fama10 eu24|Ela desceu do caminhão, ele esticou a tromba. {n} disse que era poeira nos olhos. Era janeiro, chovia.
Cura sem fazer barulho|Aquece o estetoscópio no próprio peito antes de encostar num sagui.|Tem quinze cicatrizes e um nome para cada autor.|Lê o que dói pelo jeito de o bicho não olhar.|Quer um laboratório de verdade.|Montar o laboratório|9|qual7 eu20|A primeira descoberta foi que o jabuti de cento e dez anos era fêmea. A placa mudou; ela, não.
Decorou o latim de todas as plantas|E o apelido também: "essa é a fofoqueira, cresce para todo lado".|Sabe que folha a girafa rouba às terças.|Abraça árvores com intenção científica.|Quer trazer de volta a mata do morro.|Comprar as mudas e o tempo|5|fama10 qual4 eu22|No terceiro ano, um bugio atravessou do zoológico para o morro, por cima, e ninguém o chamou de volta.
Tem mordida de quase tudo que há aqui|"Só faltam o flamingo e a diretoria."|Entra por último e sai por primeiro, por experiência.|Conta cada mordida como quem mostra selos de passaporte.|Quer escrever o manual de segurança.|Parar um mês para escrever|2|qual8 eu18|Tem cento e quarenta páginas e uma dedicatória "ao jacaré, com quem aprendi". Copiaram em nove países.
Faz qualquer criança amar um sapo|Começa por "ele é feio, né?" e termina com choro na despedida.|Usa galochas até em casamento.|Tem um sapo preferido e nega.|Quer levar bichos às escolas do interior.|Comprar uma van e bancar as viagens|7|fama11 mov3 eu22|Levou a jiboia, a coruja e o sapo. Uma menina escreveu à coruja por três anos. {n} respondeu a todas, com letra de coruja.
Cresceu num circo|Sabe o que fizeram com aqueles bichos e não gosta de contar.|O elefante e {n} se conhecem de lá.|Nunca levanta a voz perto de uma jaula.|Quer buscar os que ficaram.|Bancar o resgate|10|fama13 qual3 eu26|Trouxe sete. O último foi um urso que dançava quando ouvia música. Desligaram todos os rádios. Um dia, ele dormiu até tarde.
`,
papo: `
Disse que os bichos sabem quem vem por amor e quem vem pelo sorvete.
Contou que sonha com portas abertas.
Acha que o macaco nos olha com pena, sobretudo às segundas.
Perguntou se você se lembra do primeiro bicho que viu de perto.
Falou de como o zoológico respira, às seis, quando sai a última pessoa.
Diz que todo mundo aqui queria trabalhar para que um dia não precisasse existir jaula.
`,
sit: `
fuga_z|A jaula aberta|São sete da manhã. A porta do tigre está aberta e o tigre não está lá dentro.|Fechar tudo e procurar com os dardos|qual5 fama4|Dormia no banheiro dos funcionários, em cima do tapete. Parecia ter esperado por alguém.|Pôr carne e a voz de {a} no alto-falante|fama8 t3|"Vem, seu bobo." Ele veio, passou por todos e entrou. {a} sentou no chão por dez minutos.
circo_z|O urso do circo|Um circo falido oferece um urso velho, meio cego, que dança quando ouve aplauso.|Trazer e nunca aplaudir|fama12 cx-3|Puseram uma placa: "aqui não se bate palma". As visitas acenam. Ele, um dia, acenou.|Achar um santuário para ele|fama9 cx-1|Foi num caminhão com sombra e pêssegos. Mandam fotos: há um rio.
queda_z|O menino no fosso|Um menino caiu no recinto dos gorilas. O maior de todos está ao lado dele, em pé.|Mandar todos ficarem quietos|fama11 qual2|O gorila tocou nas costas do menino, sentou entre ele e os outros e esperou o tratador.|Abrir a porta da comida|qual5 fama7|Os outros foram; o grande ficou mais um instante. Depois, foi também, olhando para trás.
elefante|O elefante parado|O elefante não come há cinco dias. O tratador dele se aposentou na segunda.|Chamar o tratador de volta, uma vez por semana|qual5 fama7 cx-1|Ele vem às quartas. O elefante espera no portão desde terça à noite.|Pedir a {a} que durma ao lado|t4 qual4|Na terceira noite, a tromba puxou o cobertor de {a}. Metade para cada um.
politico_z|O panda do governo|O governo quer lhe emprestar um panda. Vem com contrato, comitiva e bambu de três tipos.|Aceitar|mov9 cx-7 fama5|Dorme dezesseis horas. A cidade parou para vê-lo dormir e concordou com ele.|Recusar e salvar o sapo da região|fama8 qual3|"Salvem o sapo" está em metade dos carros. É muito feio. É adorado.
veneno_z|As araras caídas|Amanheceram quatro araras mortas. Alguém jogou alguma coisa por cima do muro.|Isolar tudo e analisar|qual5 fama3|Era veneno de lavoura, trazido pelo vento. A fazenda ao lado mudou de veneno e de vento.|Pôr vigia de vizinhos no muro|fama7 t2|Trinta e dois vizinhos, em turnos, com cadeiras. O muro nunca foi tão conversado.
dinheiro_z|O caçador rico|Um milionário quer pagar uma fortuna para caçar o leão velho. "Ele vai morrer mesmo."|Mostrar a saída|fama9 t4|{c} mostrou a saída pelo lado das cobras.|Mostrar o leão a ele por uma tarde|fama8 cx5|Sentou-se. Às seis, preencheu um cheque e perguntou de que carne ele gostava.
velha_z>velha_z2:4|Berta e a menina|Berta, a macaca que odeia todo mundo, estendeu a mão através da grade a uma menina de muletas.|Marcar visitas, toda semana|fama9 qual2|Conversam sem voz. Berta usa agora um laço que não era dela.|Perguntar à menina o que ela viu|fama7|"Ela também está cansada de olharem."
<velha_z2|A menina cresceu|A menina de muletas, amiga da Berta, terminou os estudos. Veio pedir trabalho. Berta a viu de longe.|Contratar para cuidar da Berta|t8 fama8|Berta tirou o laço, já em trapos, e devolveu.|Oferecer uma bolsa em veterinária|fama10 cx-3|Vem aos sábados. Berta, que não recebe ninguém, recebe aos sábados.
chuva_z|A água no terrário|A enchente entrou no terrário. Há quarenta e uma cobras, e contaram trinta e nove.|Procurar as duas a noite inteira|qual4 t-1 fama3|Uma no motor do trenzinho. A outra, na gaveta do contador, em cima do balanço.|Fechar e avisar o bairro com calma|fama5 qual3|Dona Celina achou uma no varal e telefonou: "é de vocês, a listrada?"
baleia|A baleia na praia|A duas horas daqui encalhou uma baleia viva. Pedem gente, baldes e alguém que saiba.|Ir todos|fama12 cx-2 t3|Vinte horas de baldes. Na maré das cinco, ela virou o corpo, soprou e molhou a cidade inteira.|Mandar {b} e o material|fama9 qual1|{b} voltou sem voz e com sal até nas orelhas. Dormiu no aquário, no chão.
greve_z|A greve do trato|Os tratadores pararam: ganham menos que o vendedor de pipoca. Continuam entrando só para dar comida.|Igualar os salários|t11 cx-6 fama4|O vendedor de pipoca pediu para virar tratador.|Trabalhar no lugar deles por um dia|t8 qual2|Você saiu de lá com feno no cabelo e um aumento assinado.
foto_z|A selfie no recinto|Um famoso pulou a cerca para tirar uma foto com a ema. A ema aceitou a provocação.|Socorrê-lo e multar|fama5 cx4|Trinta e um segundos, dois hematomas. A ema tem mais seguidores que ele.|Usar o vídeo para educar|fama8 mov4|"O que não fazer, com a participação especial da Zilda."
pinguim@1|O pinguim que chegou nadando|Apareceu na praia um pinguim magro, a milhares de quilômetros de casa.|Engordar e soltar na corrente certa|fama10 cx-1|Voltou no ano seguinte. O mesmo, com a mesma pinta, e a caminho da cozinha.|Ficar com ele|mov5 fama3|Ele olha o portão às quintas, dia de vento sul.
genetica@2|A última da espécie|Só há onze araras dessa espécie no mundo. Duas estão aqui, e não se suportam.|Trocar com outro zoológico|qual5 fama5 cx-2|O novo cantou, ela virou de costas, ele insistiu. São quatorze no mundo.|Pôr as duas num quarto com música|qual4 fama6|Foi o violoncelo. {b} não explica nem precisa.
protesto|As pessoas no portão|Um grupo protesta: zoológicos não deviam existir. Uma das moças chora de verdade.|Convidar a moça a entrar, sem ingresso|fama9|Ficou o dia todo. Voltou contra as jaulas, a favor do hospital, e hoje trabalha nele.|Debater no portão, com microfone|fama7 qual3|Perderam o debate em três pontos. Mudaram os três pontos.
noite_z@1|O som sem dono|O som que ninguém identifica nas gravações voltou. {c} diz que vem do reservatório antigo.|Entrar com lanternas|fama8 qual3|Um casal de lontras. Ninguém as trouxe. Estão há anos e engordaram.|Deixar em paz e escutar|t4 fama5|Às nove, a equipe para dois minutos. O som também parece escutar.
leao_v@2|O leão velho|O leão mais velho não se levanta mais. O público pergunta por ele.|Ficar com ele, a equipe toda|t6 fama6|Foi ao pôr do sol, no lugar dele. A leoa rugiu uma vez. A cidade ouviu.|Abrir o portão para quem quiser se despedir|fama10|Oitocentas pessoas em fila, sem um pio. Deixaram bilhetes e, alguém, uma juba de lã.
muda_z@3|O terreno na serra|Oferecem uma terra enorme na serra: dava para os elefantes andarem o dia inteiro. Fica longe do público.|Mudar os elefantes|fama13 cx-6 mov-1|Andaram onze quilômetros no primeiro dia. Voltaram para dormir juntos, sem ninguém mandar.|Usar para soltar os recuperados|fama9 cx-2|Já foram noventa e quatro. {a} sabe o número e não conta que conta.
clone@3|O bicho que se extinguiu|Um laboratório promete trazer de volta um animal extinto e quer o seu hospital como berço.|Recusar e proteger os que restam|fama8 qual4|"O próximo da lista ainda respira", disse {b}, mostrando o sapo.|Ceder a sala, com regras|cx9 fama3|Não deu certo. Deu uma técnica que salvou três espécies vivas.
filhote_z@1|O filhote rejeitado|A mãe ursa não quis o filhote. A internet quer que ele seja criado no colo, com laço de fita.|Criar longe de todo mundo|qual6 fama4|Ninguém o viu por um ano. Hoje é um urso, com tudo o que isso tem de ruim e de certo.|Achar outra ursa que aceite|qual5 fama7|Ela tinha perdido o dela. Cheirou, suspirou e virou de lado, para dar lugar.
socio_z@4|O parque aquático|Um grupo quer comprar o zoológico e pôr um parque aquático "com alguns animais, para enfeitar".|Recusar|fama8 t6|A cidade fez um abraço em volta do muro. Faltaram braços só na parte do jacaré.|Vender só o terreno do estacionamento|cx15 fama-2 mov4|O hipopótamo assiste ao tobogã com interesse técnico.
jabuti@5|O aniversário da jabuti|A jabuti faz cento e quinze anos. Há uma senhora de cento e três que a conheceu menina.|Juntar as duas|fama11|"Você não mudou nada", disse a senhora. A jabuti mastigou uma flor com toda a calma.|Fazer uma festa para a cidade|mov7 fama6|Cantaram parabéns. Ela virou a cabeça no "muitos anos de vida".
elefa_z@6|A viagem de volta|{a} acha que a elefanta reconheceu, na televisão, o som da terra dela. Ficou balançando diante da tela.|Tocar sons de lá, ao entardecer|qual5 fama6|Ela fecha os olhos. Os outros se juntam em volta, sem saber o que ouvem.|Escrever ao santuário de lá|fama12 cx-7|Foi de avião. {a} foi junto e voltou só, com terra vermelha nas botas.
vazio_z@7|A jaula vazia|Pela primeira vez há uma jaula vazia. Ninguém nela, e ninguém para pôr.|Deixar aberta, para as pessoas entrarem|fama11|Entram, olham para fora e ficam em silêncio. É o recinto de que mais se fala.|Derrubar e plantar|fama8 qual3 t4|Nasceu um ipê. Um sabiá usa quando quer.
apagao_z@1|Sem luz no aquário|Faltou luz. Os peixes têm três horas de oxigênio.|Bater a água com as mãos, em turnos|t6 fama7|Sessenta braços na água até as quatro da manhã. Morreu um peixe, muito velho, que já ia.|Pedir geradores à cidade|fama8 cx-1|Vieram o do cinema, o do açougue e o do Corpo de Bombeiros. O bagre-rei agradeceu a seu modo.
`
}));
