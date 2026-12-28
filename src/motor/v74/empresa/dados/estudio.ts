/** VIDA 74 · Estúdio de foto e vídeo: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('estudio', {
lugares: `
estudio|O estúdio|camera refletor poltrona +refletor +tela +claquete +vaso
ilha|Sala de edição|computador escrivaninha prateleirinha +tela +luz +relogio +sofa
camarim|Camarim|espelho arara cadeiras +manequim +luz +vaso +radio
parede|Parede dos retratos|quadro quadros sofa +retrato +luz +mesao +planta
rua|Fora do estúdio|arvore carro banco +barraca +poste +palco +casinha
`,
papeis: ["assistência", "edição", "atendimento"],
treino: "Luz|Retrato|Vídeo|Edição|Revelação|Crianças|Casamentos|Produto|Som|Enquadrar|Deixar à vontade|Restaurar foto antiga",
obras: `
estudio|A luz|janela||Abrir uma janela para o norte|7|A luz entra de manhã e pede licença.|qual5
estudio|A luz|soft|janela|Comprar luzes que não assustam|9|Pararam de fotografar gente piscando.|qual4 mov2
estudio|O fundo|pano||Pintar fundos à mão|3|O azul tem sete demãos e uma mosca, imortal.|qual3 fama3
estudio|O fundo|movel|pano|Juntar móveis de todas as épocas|6|Dá para ser 1930 à direita e 1970 à esquerda.|mov4 fama2
estudio|A câmera|nova||Comprar uma câmera nova|16|Mostra poros, dúvidas e o almoço.|qual5 mov2
estudio|A câmera|antiga|nova|Restaurar uma câmera de fole|5|Leva um minuto por foto. As pessoas ficam verdadeiras aos quarenta segundos.|renda5 fama5
ilha|A edição|tela||Comprar uma tela que mostre a cor certa|8|A noiva deixou de ser lilás.|qual5
ilha|A edição|cadeira|tela|Comprar uma cadeira para quem edita|4|{b} descobriu que tinha pescoço.|t6
ilha|O arquivo|copia||Guardar tudo em três lugares|4|Um café caiu no primeiro. Ninguém gritou.|qual4 fama2
ilha|O arquivo|restauro|copia|Restaurar fotos antigas|6|Tiraram uma dobra do rosto de alguém. A neta conheceu o avô.|renda7 fama7
ilha|O arquivo|filme|copia|Passar filmes de família para o computador|7|São mudos. As famílias falam por cima.|renda6 fama5
camarim|O camarim|espelho||Pôr um espelho com lâmpadas em volta|3|As pessoas se sentam e, por um minuto, são estrelas.|fama4 mov2
camarim|O camarim|roupas|espelho|Montar um guarda-roupa|6|O chapéu verde já casou nove pessoas.|mov4 fama2
camarim|O camarim|crianca|espelho|Fazer uma caixa para distrair crianças|2|Tem um pato que toca. O pato é o melhor assistente da casa.|qual3 mov4
camarim|A chegada|cha||Servir chá antes de fotografar|1|Na segunda xícara, o ombro desce.|qual3 fama4
parede|A parede|rostos||Encher uma parede de rostos do bairro|3|O açougueiro está ao lado do juiz. Têm o mesmo nariz.|fama7 mov2
parede|A parede|album|rostos|Fazer álbuns costurados|6|Pesam. As pessoas passam as folhas devagar, com o dedo inteiro.|renda6 qual3
parede|A parede|galeria|rostos|Abrir uma galeria pequena|9|A primeira exposição foi de mãos.|fama8 mov2
parede|Os preços|tres||Fazer três preços claros|0|"Um retrato, uma família, uma vida."|mov5 fama3
parede|Os preços|trocar|tres|Aceitar troca de quem não pode pagar|0|Um retrato por uma cerca, uma família por uma cabra. A cabra foi fotografada.|fama8
rua|O carro|van||Montar um estúdio num carro|14|Para na praça. Forma-se uma fila de penteados.|renda8 mov4
rua|O carro|sertao|van|Levar o estúdio às vilas distantes|5|Muita gente segurou, pela primeira vez, uma foto de si.|fama11 cx-1
rua|Os eventos|casam||Fotografar casamentos|4|Aprenderam a chorar com um olho só.|renda8 mov3
rua|Os eventos|video|casam|Filmar também|10|O tio dançando é, sempre, a cena mais vista.|renda7 mov3
rua|Os eventos|escola|casam|Fazer as fotos das escolas|3|Quarenta crianças, trinta e nove sorrisos, uma língua.|renda6 mov3
rua|Os eventos|curso|van|Dar aulas de fotografia|3|Na primeira, saem sem câmera, para olhar.|renda5 fama5
`,
ano: {
estudio: ["No estúdio", `
Fotografar uma pessoa por hora, sem falar|Aos vinte minutos, um homem riu do nada. É a foto.|qual5 fama3
Retratar as mãos de quem trabalha|A padeira, o cirurgião, a mecânica. Ninguém acertou qual era qual.|fama8
Refazer fotos de infância com os adultos|Três irmãos de bigode numa banheira.|fama7 cx4
Fotografar um gato que não quer|Duzentas fotos de um gato saindo.|fama4 t2
Fazer um retrato só com a luz de uma vela|Durou uma respiração. As duas pessoas seguraram.|qual5
Fotografar uma avó como rainha|Ajeitou a coroa de papel e deu ordens.|fama8
Criar uma capa de disco|É um sapato numa escada. O disco vendeu por causa do sapato.|cx6 fama4
Fotografar comida que ninguém pode comer|O sorvete era purê. {c} comeu mesmo assim.|cx6 qual1
Retratar quem tem vergonha dos dentes|Saiu rindo. Levou nove cópias.|fama8
Fazer uma foto por dia da mesma cadeira|No trigésimo dia, a cadeira parecia triste.|qual4 fama2
Fotografar gêmeos de noventa anos|Ainda trocam de lugar para enganar.|fama7
Fazer fotos de documento com dignidade|Pela primeira vez, alguém emoldurou um três por quatro.|fama8 mov3
Retratar um time que só perde|Olharam para a câmera como campeões. Perderam no domingo, muito bem.|cx4 fama4
Fotografar com a câmera ao contrário|O mundo de cabeça para baixo tem tetos lindos.|qual3 t2
Fazer uma foto de família com um lugar vazio|Pediram assim. Ninguém tocou na cadeira.|fama9
Fotografar um inventor e a invenção|Só a invenção saiu nítida. Ele adorou.|cx3 fama3
`],
ilha: ["Na sala de edição", `
Achar o rosto escondido no fundo de uma foto|Era o futuro marido, passando.|fama8
Editar um casamento em dez minutos de filme|Cortaram dois discursos. Os discursos ligaram.|qual4 cx3
Restaurar a única foto de um bisavô|{b} passou quatro dias num olho.|fama8 qual2
Passar um filme achado no lixo|Um piquenique, um cachorro, uma mulher rindo para quem filmava. Procuram-se.|fama7
Trocar todos os céus por céus verdadeiros|O cinza daquele dia era mais bonito do que se lembrava.|qual4
Fazer um filme com fotos paradas|O avô quase se mexe. Alguém jura que se mexeu.|fama7 cx3
Ouvir os sons de uma cidade por uma semana|A trilha do ano tem um portão, um trem e um "psiu".|qual4 fama3
Organizar vinte anos de arquivo|Mil e duzentos noivos. Setenta e um repetidos.|perda-2 qual2
Editar sem tirar as rugas|A atriz ligou. Era para agradecer.|fama8 qual2
Montar o filme do ano da cidade|Dura nove minutos. A praça assistiu de pé e reclamou do corte do coreto.|fama9 mov2
Descobrir a data de uma foto pela sombra|Quatro da tarde, maio, uma terça.|qual4 fama2
Fazer legendas para surdos|Puseram também [silêncio bom].|fama8
Revelar um rolo esquecido numa gaveta|Doze fotos de um céu. Quem gastou um rolo inteiro num céu?|fama5 t3
Colorir uma foto em preto e branco|A cor do vestido veio de uma carta.|fama6 qual2
Cortar um filme pela metade|Ficou o dobro.|qual5
Mostrar o filme a quem está nele, antes de todos|Pediram para tirar uma frase. Tiraram a frase e o motivo.|fama7
`],
camarim: ["No camarim", `
Deixar as pessoas escolherem quem querem ser|O contador quis pirata. A pirata quis contadora.|fama6 mov2
Vestir uma família inteira de 1900|Ninguém sorriu, por fidelidade histórica.|cx4 fama3
Convidar uma maquiadora de teatro|Envelheceu {a} quarenta anos. Ficou bem.|t5 fama2
Fazer uma tarde de princesas e dragões|Seis dragões, uma princesa. Ela comandava.|fama5 mov3
Pentear uma noiva sem cabelo|Escolheu um lenço amarelo. Foi a noiva mais bonita do álbum.|fama10
Fotografar atores antes da estreia|O medo fica ótimo em preto e branco.|cx4 fama4
Juntar os sapatos de cada cliente numa foto|O retrato mais sincero da cidade.|fama6
Ensinar alguém a gostar de um perfil|"Então é assim que me veem de lado."|fama7
Fazer uma sessão só para pais e filhas|Um pai aprendeu a fazer trança. Torta e definitiva.|fama8 mov2
Vestir o cachorro de alguém|O cachorro tem mais presença que o noivo.|fama5 cx2
Dar um banho de loja num espantalho|Saiu numa revista de moda, sem crédito.|fama5
Emprestar roupas para entrevistas de emprego|Tiraram também a foto. Um deles gravou a sorte no crachá.|fama9
Guardar um retrato de quem costura as roupas|A costureira nunca tinha estado na frente.|fama7
Fazer uma sessão às cegas: ninguém vê antes|Viram juntos. Houve um grito e um abraço.|fama6 mov2
Rir por dez minutos antes de começar|Chegaram lágrimas, soluços e a melhor foto do mês.|qual4 fama3
Montar um espelho que deforma|Todos se acharam bonitos no normal, depois.|fama5 mov1
`],
parede: ["Na parede dos retratos", `
Trocar todas as fotos num dia|A rua inteira veio se procurar.|mov5 fama3
Fazer uma exposição de costas|Os filhos reconhecem os pais na hora.|fama8
Mandar de presente as fotos que ninguém buscou|Um casal separado recebeu a mesma foto, em casas diferentes. Telefonaram-se.|fama9
Vender cópias para uma causa|Consertaram o telhado do asilo com quarenta e dois sorrisos.|fama9
Pôr o mais velho e o mais novo do bairro lado a lado|Noventa e nove anos e nove dias. A mesma careca.|fama8
Expor só fotos erradas|Um dedo, um poste, metade de uma tia. Lotou.|fama7 mov2
Convidar um crítico|Ficou quarenta minutos na frente de uma cadeira vazia.|fama6 qual2
Fazer um calendário com o bairro|Agosto é o padeiro. Ninguém arranca agosto.|cx6 fama4
Contar a história de cada rosto, por escrito|"Este mentiu a idade para o fotógrafo e para a mulher."|fama6
Emoldurar o primeiro erro de cada assistente|O de {a} é um borrão com futuro.|t5 fama2
Fotografar a mesma esquina todo mês|O ipê é o ator principal.|qual4 fama4
Deixar que risquem os próprios retratos|Um pôs asas. Outra tirou o marido.|fama6
Trocar retratos com outra cidade|Ficaram dizendo bom-dia a desconhecidos, na parede.|fama6 mov1
Fazer uma parede dos que chegaram de longe|Trinta e um países e a mesma mala.|fama8
Leiloar a foto do ano|Dois irmãos disputaram. Era a mãe deles, rindo.|cx7 fama3
Pendurar um espelho no meio dos retratos|É o quadro diante do qual mais se demora.|fama7
`],
rua: ["Fora do estúdio", `
Fotografar o bairro ao amanhecer|Um gato, um padeiro, um bêbado muito digno.|qual4 fama4
Esperar o trem certo para uma foto|Seis horas. O trem veio com alguém na janela.|qual5
Fotografar um parto|O primeiro a chorar foi {b}. O bebê, em segundo.|fama9 cx3
Filmar a banda da praça|O tocador de prato espera onze minutos e dá uma pancada. É o filme.|fama6
Subir numa torre para fotografar a cidade|A cidade tem forma de peixe. Ninguém sabia.|fama8 mov2
Fazer retratos na feira por um real|Duzentos feirantes. As cebolas saíram ótimas.|fama8 mov3
Documentar a casa que vai ser demolida|A marca do sofá na parede. A família pediu essa.|fama8
Fotografar o fundo do rio|Uma bicicleta, uma dentadura e uma luz verde linda.|qual4 fama4
Cobrir uma festa do interior|O boi posou. O prefeito atrapalhou o boi.|cx5 fama3
Fazer retratos no hospital|Uma menina pediu a careca bem iluminada.|fama12
Seguir um carteiro por um dia|Quarenta e um portões. Em um, abraçaram-no.|fama7 qual1
Fotografar na chuva de propósito|A noiva quis. O noivo escorregou no quadro sete.|cx4 fama5
Registrar as profissões que estão acabando|O amolador, a parteira, o acendedor. Um deles riu: "eu ainda não".|fama10
Fotografar animais do sítio como nobres|A porca tem um olhar de duquesa. É duquesa.|cx4 fama5
Filmar a última sessão do cinema antigo|O projetor parou, e ninguém levantou.|fama9
Ensinar crianças do morro a fotografar|Elas mostraram o morro de dentro. Outro morro.|fama11
`]
},
tarefas: `
Pedir que {n} faça o bebê sorrir|Usou o pato, uma colher e uma careta secreta.|qual3 fama3
Pedir que {n} edite o casamento de sábado|Encontrou, no fundo, outro casal se formando.|cx4 fama2
Pedir que {n} ache a luz perfeita|Eram 17h12, por quatro minutos.|qual5
Pedir que {n} convença a noiva a sair na chuva|"Vai ser a melhor." Foi.|fama6
Pedir que {n} restaure a foto rasgada|Colou o casal. O casal da foto, pelo menos.|qual4 fama3
Pedir que {n} fotografe o cliente que odeia fotos|Conversaram até ele esquecer. Clique.|fama6 qual1
Pedir que {n} organize os negativos|Achou o próprio batizado.|perda-2 t2
Pedir que {n} compre roupas para o camarim|Trouxe um fraque, um quimono e um macacão de astronauta.|mov3
Pedir que {n} pinte um fundo novo|Parece uma tempestade com boas intenções.|qual3 fama2
Pedir que {n} atenda a família de vinte e três|Todos de olhos abertos na foto dezenove. O cachorro também.|cx5
Pedir que {n} grave o som do lugar|O silêncio da igreja tem um pombo.|qual3
Pedir que {n} saia só com uma lente|Voltou com doze fotos e um caderno.|qual4 eu4
Pedir que {n} faça a foto do prefeito|Ele quis sem papada. {n} pediu que erguesse a cabeça. Metáfora aceita.|cx3 fama2
Pedir que {n} ensine a turma a olhar|Ficaram uma hora diante de um muro. Saíram mudados.|fama5 hab1
Pedir que {n} entregue o álbum em mãos|Ficou enquanto viam. Ofereceram lenço e pudim.|fama6
Pedir que {n} fotografe o produto mais feio|Um ralo. Ficou misterioso.|cx4 qual1
Pedir que {n} ache um rosto para a campanha|Estava vendendo limão no semáforo. Aceitou. Pagaram direito.|fama6 mov2
Pedir que {n} limpe as lentes|O mundo tinha uma digital de {n}.|qual2
Pedir que {n} faça o retrato da equipe|Alguém piscou. Alguém sempre pisca.|t6
Pedir que {n} acorde às quatro pela neblina|Trouxe uma vaca feita só de contorno.|qual4 eu-1
`,
personas: `
Enxerga a luz antes da pessoa|Atravessa a rua para ver um reflexo.|Conhece a hora pela cor da parede.|Fotografou o próprio café por um ano.|Quer fazer uma exposição.|Bancar a exposição|5|fama9 qual3 eu24|Trezentas e sessenta e cinco xícaras. A do dia em que a mãe morreu está vazia. Ninguém explicou, e todos pararam nela.
Põe qualquer pessoa à vontade|Pergunta do primeiro emprego e, quando rirem, aperta o botão.|Lembra o lado bom de cada rosto do bairro.|Faz uma careta que só funciona com gerentes de banco.|Quer fotografar quem nunca foi fotografado.|Dar o carro e um mês|4|fama12 eu22|Voltou com quatrocentos rostos. Mandou uma cópia a cada um, pelo mesmo caminho de terra.
Edita como quem escreve carta|Tira, tira, tira. O que sobra respira.|Trabalha no escuro e sai piscando.|Sabe o dia exato em que cada casal da cidade se olhou direito.|Quer fazer um filme curto.|Dar tempo e a ilha|5|fama9 qual4 eu22|São onze minutos sobre o tocador de prato. Passou num festival. Ele foi, de terno, e bateu uma vez.
Salva foto que o tempo comeu|Usa um pincel de três pelos e a respiração presa.|Reconstruiu uma orelha a partir da do neto.|Guarda poeira de cada foto num vidro.|Quer restaurar o arquivo da cidade.|Aceitar o arquivo da prefeitura|2|fama10 cx4 eu20|Nove mil negativos. No oitavo mil, {n} achou a rua do estúdio, com um terreno vazio.
Carrega tudo e nunca reclama|Sabe pôr um refletor em pé no vento.|Já segurou uma noiva, um bolo e um poste na mesma tarde.|Tira fotos escondidas, com o telefone. São boas.|Quer aprender de verdade.|Emprestar a câmera boa|2|hab14 qual2 eu24|A primeira foto séria foi das suas mãos, sem que você visse.
Gosta mais de som do que de imagem|Fecha os olhos nas filmagens.|Tem gravados os portões da infância inteira.|Diz que cada casa zumbe numa nota.|Quer um gravador bom.|Comprar o gravador|5|qual4 fama4 eu22|Gravou a cidade dormindo. Uma rádio de longe toca às três da manhã. Dizem que ajuda.
`,
papo: `
Disse que ninguém se reconhece de primeira. "Leva três segundos."
Contou que apagou uma foto linda porque a pessoa pediu com os olhos.
Acha que as fotos ruins dizem mais. As boas já sabiam que iam ser vistas.
Perguntou que foto sua não existe e devia existir.
Falou de um senhor que vem todo ano, no mesmo dia, sentar na mesma cadeira.
Diz que a luz das cinco perdoa tudo.
`,
sit: `
cartao|O cartão vazio|As fotos do casamento sumiram do cartão. O casal volta da lua de mel amanhã.|Contar e refazer a festa|fama9 cx-6|Vieram todos, com as mesmas roupas e outra leveza. É o álbum mais bonito da casa.|Tentar recuperar a noite inteira|qual3 t-1|Voltaram duzentas e onze de seiscentas. Faltou o bolo. Fizeram outro bolo.
famoso_e|O retrato oficial|Um político quer parecer mais alto, mais jovem e mais honesto.|Oferecer só a luz boa|fama5 cx3|Saiu mais honesto do que esperava. Mandou trocar.|Fazer o que dá|cx7 fama-2|Ninguém o reconheceu no próprio comício.
briga_e|A família na foto|Na foto de família, dois irmãos não querem ficar lado a lado. A mãe tem noventa anos.|Pôr a mãe no meio|fama6 cx2|Ela segurou a mão dos dois e não soltou. Está na foto e durou mais que ela.|Fotografar os dois rindo de outra coisa|fama7 qual2|O pato tocou sozinho. Riram ao mesmo tempo. Clique.
roubada|A foto no outdoor|Uma foto sua está num outdoor enorme, vendendo colchão. Ninguém pediu.|Cobrar|cx8 fama3|Pagaram e mandaram um colchão. É a cama do estúdio.|Pedir que ponham o nome da pessoa e o seu|fama9 mov3|"Dona Ilda, padeira." Ela dorme mal, mas adorou.
nudez|O pedido da vizinha|Uma mulher que perdeu um seio quer um retrato. Só ela, a cicatriz e a janela.|Fechar o estúdio e fazer com calma|fama10 qual4|Escolheu uma de costas para a luz. Pendurou na sala, não no quarto.|Chamar uma fotógrafa amiga dela|fama8|Riram a tarde toda. Uma das fotos é um ombro e uma gargalhada.
crime|O que aparece no fundo|Ampliando uma foto de festa, {b} viu alguém roubando ao fundo.|Entregar à polícia|fama6 qual2|Era o tio querido. A festa se dividiu em duas.|Mostrar primeiro à dona da festa|fama7|"Eu sei", disse ela. "Ele devolve em março." Devolveu.
ultima_e>ultima_e2:4|Seu Heitor na cadeira|Seu Heitor vem todo ano, no mesmo dia, sentar na mesma cadeira. Hoje trouxe um terno novo.|Fazer com a câmera antiga|fama6 qual3|Ele prendeu a respiração. "Agora ficou parecida comigo."|Perguntar por que esse dia|fama8|"Foi aqui que tirei a primeira, com ela. Ela quis vermelho no fundo."
<ultima_e2|O dia de Seu Heitor|É o dia de Seu Heitor e ele não veio. Às cinco, entrou uma moça com o terno no braço.|Fotografar o terno na cadeira|fama9 t2|Com fundo vermelho. Ela pediu duas.|Montar o álbum de todos os anos|fama10 qual2|Passaram as folhas rápido: ele envelhece como quem se aproxima.
celular_e|"Meu sobrinho faz"|As pessoas dizem que hoje qualquer telefone tira foto. O movimento caiu.|Fazer o que o telefone não faz|qual4 fama6|Papel, tempo e alguém que olha. Voltaram com os sobrinhos.|Ensinar os sobrinhos|renda4 fama4 mov2|Um deles é o melhor assistente que já tiveram. Não larga o telefone.
bicho_e|O leão de verdade|Uma marca de café quer um leão no estúdio. Um leão mesmo.|Aceitar, com domador|cx11 fama4 t-1|Dormiu a tarde inteira. {a} tem uma foto com o rabo.|Sugerir um gato e uma lente|cx6 qual4|Ninguém percebeu. O gato pediu cachê.
guerra_e|O convite do jornal|Um jornal quer {a} para fotografar uma guerra.|Deixar ir, com colete e telefone|fama11 t-2|Voltou com nove fotos, das quais mostrou três.|Pedir que não vá|t3|{a} ficou. Fotografou os que chegaram de lá. Foi tão difícil quanto.
herdeiro_f|Os negativos do concorrente|O fotógrafo antigo da cidade morreu. Os filhos vão jogar fora sessenta anos de negativos.|Salvar tudo|fama11 cx-2 t2|A cidade inteira está ali, de fralda, de véu e de luto.|Salvar e devolver às famílias|fama13 cx-3|Fila na porta por um mês. As pessoas saíam andando devagar, com um envelope.
moda_e|A capa da revista|Uma revista quer uma capa para amanhã. A modelo não veio.|Pôr {c} na capa|fama8 t6|Vendeu mais que as outras. {c} usa a capa como descanso de panela.|Fotografar só o vestido, no vento|qual5 fama5|Penduraram num varal, no alto do prédio. O vestido nunca esteve tão vivo.
menina_ee|A menina que não enxerga|Uma menina cega quer aprender a fotografar.|Ensinar pelo som, pelo calor e pela distância|fama12 qual3|As fotos dela têm o céu mais alto. Ela sabe quais são boas pela voz de quem vê.|Imprimir em relevo|fama10 cx-1|Passou os dedos no próprio rosto e disse: "ah, eu sou assim".
patrocinio_e@1|O filme da fábrica|Uma fábrica quer um filme mostrando como é boa. Os operários não riem nas imagens.|Mostrar como é|fama6 qual3 cx2|O dono viu os rostos e passou uma tarde lá dentro. Mudou três coisas.|Filmar só as máquinas|cx8 fama-1|Lindas, as máquinas. Na estreia, um operário disse: "essa aí cortou o Jair".
noivos_e@2|O álbum que voltou|Um casal quer devolver o álbum. Separaram-se. Nenhum dos dois consegue jogar fora.|Guardar aqui|fama7|Há uma prateleira só deles. São nove álbuns. Dois já foram retirados, com vergonha feliz.|Separar as fotos em dois|fama5 cx1|Uma delas não se cortava. Ficou com o cachorro.
drone|A cidade vista de cima|Um aparelho que voa promete fotos de cima. O do vizinho caiu na sopa da pensão.|Comprar e treinar no campo|cx-4 mov5|As vacas correm em forma de coração. Foi sorte, dizem.|Alugar um balão|fama8 cx-1|{b} subiu, fotografou e desceu em outra cidade.
aluno_e@3|O menino do morro|Um dos meninos do curso ganhou um prêmio com uma foto do morro. O jornal quer que ele diga "de onde veio o talento".|Deixar que ele responda|fama10|"Da janela da minha avó", disse. O jornal foi até a janela.|Mostrar as fotos da turma toda|fama9 mov2|Vinte e uma visões do mesmo muro. O muro ganhou placa.
rede_e@3|A loja dos sorrisos iguais|Uma rede quer franquear o estúdio: fundo branco, vinte minutos, todos com o mesmo sorriso.|Recusar|qual4 fama5 t4|O pato tocou em sinal de aprovação.|Vender só o nome|cx17 fama-5|Há oito estúdios com o seu nome e nenhum pato.
velha_cam@4|O defeito da câmera|A câmera de fole começou a deixar uma luz estranha no canto. As pessoas gostam.|Não consertar|fama6 mov3|Chamam de "o anjo". Pedem para sair com ele.|Consertar e guardar as fotos do defeito|qual4 fama3|Era um furo do tamanho de um grão. Fizeram um quadro só do anjo.
espelho_e@1|O retrato que ninguém quis|Um retrato ótimo está há um ano na parede com a etiqueta "não buscado". É de um homem sorrindo.|Pôr na vitrine com a pergunta "quem é?"|fama7 mov2|Uma mulher entrou: "é meu marido. Ele nunca sorriu em casa". Levou, e levou também o fotógrafo a sério.|Procurar pelo recibo|fama5|Tinha se mudado. "Pensei que vocês iam mandar rir de novo", disse.
chuva_ee|A goteira no arquivo|Choveu dentro do arquivo. Trezentas fotos estão boiando numa bacia.|Pendurar todas num varal|qual3 fama4 t2|O estúdio virou uma floresta de rostos pingando. Alguém fotografou. É a foto do ano.|Avisar os donos e refazer|fama5 cx-3|Quase todos preferiram a manchada. "Agora ela também viveu alguma coisa."
cem_ee@5|O bebê voltou|O primeiro bebê fotografado aqui veio marcar o casamento.|Refazer a foto na mesma almofada|fama8 t5|Coube só a cabeça. A noiva levou a almofada.|Dar o casamento de presente|fama9 cx-3|O tio dançou. O pato também foi convidado.
expo_e@6|O museu ligou|Um museu grande quer trinta retratos da sua parede.|Mandar os rostos do bairro|fama13|O ônibus levou os retratados. Cada um parou ao lado de si e conferiu a papada.|Mandar também a parede|fama10 qual3|Foi inteira, com o prego torto. O guia fala do prego.
cansaco_e@2|Os olhos de {b}|{b} edita há tantos anos que vê o mundo em quadros. Hoje cortou a própria frase no meio.|Um mês sem tela|t10 cx-2|Voltou bronze e devagar. Os filmes ganharam pausas.|Trocar por um mês na rua|t8 qual3|Fotografou só pessoas olhando para cima. São muitas.
segredo_e@1|O filme na lata|Uma lata sem nome, com um rolo dentro. Revelaram: é a cidade, um casal e uma despedida na estação.|Exibir na praça|fama11|Na última cena, uma senhora na plateia levantou: "sou eu".|Procurar em silêncio|fama8 qual2|Ela morava em frente à estação. Assistiu sozinha, duas vezes, e pediu que guardassem.
`
}));
