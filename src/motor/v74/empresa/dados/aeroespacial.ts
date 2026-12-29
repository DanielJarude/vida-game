/** VIDA 74 · Aeroespacial: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('aeroespacial', {
lugares: `
sala|A sala limpa|satelite bancada microscopio +satelite +painelsolar +luz +robo
motor|A bancada de motores|foguete tanque prensa +turbinaav +cones +tanque +ferramentas
controle|O controle de missão|computador tela lousa +computador +antena +luz +globo
rampa|A rampa de lançamento|foguete torre cones +foguete +caminhao +poste +palco
museu|O observatório e a escola|satelite livros cadeiras +globo +tela +planta +camera
`,
papeis: ["projeto", "montagem", "controle de missão"],
treino: "Foguetes|Órbitas|Solda fina|Sala limpa|Materiais|Testes de motor|Programar satélites|Telescópios|Segurança|Matemática|Rádio|Paciência",
obras: `
sala|A sala limpa|ar||Filtrar o ar até não sobrar pó|19|É o lugar mais limpo do país. Um cílio parou a produção por um dia.|qual9
sala|A sala limpa|robo|ar|Um braço que aperta sem tremer|24|Aperta parafusos do tamanho de um grão de açúcar e nunca toma café.|qual8 mov3
sala|Os satélites|peq||Fazer satélites do tamanho de uma caixa de sapatos|21|O primeiro foi mesmo testado numa caixa de sapatos. Número 38.|mov8 fama4
sala|Os satélites|flor|peq|Um satélite que vê queimadas|33|Avisa em nove minutos. Já salvou um parque, duas vilas e um tamanduá.|fama14
sala|Os satélites|net|peq|Uma rede que leva internet a todo lugar|47|Uma pastora na montanha mandou uma foto: ela, as cabras e o sinal.|renda13 fama7
motor|O motor|banco||Construir uma bancada de testes|27|A primeira chama durou nove segundos. Os cabelos de {b}, menos.|qual8
motor|O motor|verde|banco|Trocar o combustível venenoso|25|O novo é feito de oxigênio e álcool. Um técnico pediu para cheirar.|qual6 fama6
motor|O motor|liga|banco|Um metal que não derrete|29|Nasceu de um erro de temperatura e de um almoço longo.|qual9
motor|O motor|volta|liga|Um foguete que volta e pousa|49|Desceu de pé, com a calma de quem esqueceu a chave.|perda-10 mov7 fama8
motor|O motor|asa|liga|Peças para aviões|22|A asa do vizinho é um pouco de vocês.|renda10
controle|O controle|antena||Uma antena maior|26|Ouviram um satélite dado por morto há doze anos. Dizia as horas.|qual8 fama4
controle|O controle|sala2|antena|Uma sala de controle de verdade|23|Tem telas, silêncio e um pote de amendoins que ninguém ousa tirar.|qual7 mov4
controle|O controle|lixo|antena|Rastrear o lixo do espaço|20|Um parafuso de 1967 passa por cima do Recife às quintas.|qual7 fama6
controle|O céu|limpa|lixo|Recolher satélites velhos|36|Uma rede, um arpão e muita delicadeza. O primeiro resistiu.|fama12 renda6
controle|O céu|aviso|antena|Vigiar pedras que vêm vindo|31|A mais próxima passa daqui a oitenta anos. Mandaram um bilhete aos netos.|fama12
rampa|A rampa|conc||Uma rampa própria|43|Fica entre o mar e um cajueiro. O cajueiro já viu onze subidas.|mov8 qual4
rampa|A rampa|vila|conc|Cuidar da vila de pescadores ao lado|12|Os pescadores sabem o vento melhor que o balão. São consultados e pagos.|fama12 qual4
rampa|A rampa|grande|conc|Um foguete grande|48|Tem a altura de um prédio e a paciência de uma criança.|mov9 renda8
rampa|A tripulação|treino||Formar astronautas|30|A mais calma era motorista de ambulância.|fama13 qual4
rampa|A tripulação|estufa|treino|Plantar comida no espaço|17|Um rabanete nasceu sem saber para que lado crescer. Escolheu a luz.|fama8 qual5
museu|A escola|tel||Um telescópio aberto ao povo|13|Seu Jaime viu os anéis de Saturno, afastou o olho, olhou de novo. "Então é verdade."|fama12
museu|A escola|bolsa|tel|Bolsas para meninas e meninos do interior|15|Uma delas calculou a órbita na areia do quintal.|fama13 qual4
museu|A escola|foguete|bolsa|Lançar foguetes feitos em escolas|9|Um subiu quatro quilômetros. Outro, quatro metros, com igual aplauso.|fama11
museu|A ciência|outros|tel|Mandar uma sonda a outro planeta|50|Demora sete anos. A equipe comprou um calendário grosso.|fama14 qual6
museu|A ciência|cura|outros|Usar o que se aprende lá para curar aqui|18|Uma peça do foguete bate hoje no peito de um carteiro.|fama14 renda5
`,
ano: {
sala: ["Na sala limpa", `
Vestir-se em quarenta minutos para trabalhar dez|Debaixo da touca, todos são a mesma pessoa. {a} se identifica por um dinossauro na luva.|t4 qual5
Dobrar um painel solar como papel|Uma professora de origami ensinou engenheiros a respirar.|qual9
Chacoalhar o satélite como num lançamento|Um parafuso confessou.|qual9
Congelar e ferver tudo no mesmo dia|Aguentou. A cafeteira ao lado, não.|qual8
Gravar os nomes de quem trabalhou numa plaquinha|Vai girar em volta da Terra por quatrocentos anos, sem pagar aluguel.|t10 fama4
Achar um fio de cabelo onde não podia haver|Passou-se um pente fino na equipe. Era de um urso de pelúcia.|qual7 t2
Construir um satélite com alunos|Fala uma vez por dia. Diz "oi, mãe".|fama11
Pôr uma semente dentro do satélite|Voltou, plantaram. É um pé de feijão como os outros, só que calado.|fama8 qual2
Refazer uma placa por causa de um pontinho|Do tamanho de um mícron e do orgulho de quem o viu.|qual9
Desligar metade para economizar energia|Continuou funcionando. Tiraram a metade.|perda-6 qual3
Mandar uma foto de família no satélite de cada um|Um deles mandou o cachorro. Passa por cima dele duas vezes por dia.|t9
Medir a sombra que o satélite faz|Nenhuma, daqui. A da noite de quem o fez, enorme.|qual5 t4
Montar a câmera que vai ver um furacão|Uma lente do tamanho de uma pizza e do preço de um bairro.|qual7 fama5
Encolher um computador até caber num botão|O botão pensa mais rápido que a sala.|qual8 perda-3
Fazer silêncio total por uma hora|Ouviram o próprio sangue. Era ele o ruído.|qual8
Abrir uma caixa que veio do espaço|Cheirava a pólvora e a bife, juram todos.|t6 fama5
`],
motor: ["Na bancada dos motores", `
Acender um motor e continuar vivo|Um rugido, um azul, nove janelas. Repuseram as nove.|qual7 t4
Explodir um motor, com hora marcada|Aprenderam em um segundo o que não achavam em um ano.|qual10
Imprimir um motor inteiro numa só peça|Quinhentas peças viraram uma. As outras pediram transferência.|perda-8 qual4
Testar num dia de quarenta graus|O metal suou. Foi condensação. Foi, não foi?|qual7
Consertar uma válvula com uma ideia de encanador|Seu Dirceu olhou, torceu a boca, torceu a válvula.|qual8 t4
Fazer a chama ficar azul|Demorou cinco meses. {b} usou camisa azul no dia.|qual8
Ouvir a gravação do motor devagar|Entre dois estrondos havia um assobio que não devia haver.|qual9
Encher um tanque a duzentos graus negativos|O vapor desceu a escada como uma noiva.|qual7
Pesar o foguete com e sem tinta|A tinta pesava duzentos quilos. Vai pelado e brilhante.|perda-6
Convidar os vizinhos para o teste|Trouxeram cadeiras, protetor de ouvido e uma galinha, que não gostou.|fama8
Fazer um motor do tamanho de um dedo|Empurra um satélite como um sopro, durante anos.|qual8 mov4
Aproveitar o calor do teste para um churrasco|Foi proibido depois. Depois.|t9
Trocar a ordem de dois parafusos|Era isso. Onze meses, dois parafusos.|qual9
Receber a engenheira que fez o primeiro motor do país|Encostou o ouvido no metal frio. "Este vai", disse.|fama9 qual5
Rodar o motor por dezessete minutos sem parar|No décimo oitavo, acabou o combustível e começou o grito.|qual9 mov3
Perder um capacete para o jato|Foi achado em outro município, com uma ideia de espaço.|t5
`],
controle: ["No controle de missão", `
Falar com um satélite perdido|{a} chamou por onze noites. Na décima segunda, um bipe.|fama10 qual4
Desviar de um parafuso de 1967|Passou a quarenta metros. Mandaram lembranças.|qual9
Ver uma tempestade solar chegando|Apagaram tudo e esperaram, como quem espera um caminhão passar.|qual8
Dar bom-dia à estação espacial|Do outro lado, alguém flutuava com uma escova de dentes.|t6 fama5
Fazer uma manobra de um centímetro por segundo|Levou dois dias. Aplaudiram o centímetro.|qual9
Ensaiar tudo o que pode dar errado|Trezentas coisas. {c} acrescentou "abelha". Houve uma abelha.|qual9 t3
Traduzir dados em música|Netuno é triste. Júpiter precisa baixar o volume.|fama9
Ficar três noites sem perder um sinal|Os amendoins acabaram na segunda. Vieram outros, de helicóptero.|qual7 t2
Achar um navio perdido, por satélite|Vinte e dois pescadores e um papagaio, todos falando ao mesmo tempo.|fama14
Contar quantas luzes a Terra acende|Num ano, uma guerra apagou um pedaço. Noutro, reacendeu.|fama8 qual3
Deixar uma turma de escola mandar um comando|"Gire." Girou. Uma menina olhou para o próprio dedo.|fama11
Prever onde cai um pedaço de foguete|No mar, às 4h12. Às 4h12, no mar.|qual9 fama5
Fazer silêncio nos últimos dez segundos|O relógio foi o único com permissão.|qual6 t4
Guardar a gravação de cada missão|Entre os números, ouve-se alguém rezando em voz baixa. Não cortaram.|t6 fama4
Trocar o turno sem que o satélite perceba|Percebeu. {b} dá os comandos mais devagar.|qual6
Procurar um planeta que ninguém viu|Uma sombra na luz de uma estrela. Ganhou um número e um apelido.|fama13
`],
rampa: ["Na rampa", `
Levar o foguete até a rampa, a dois por hora|Um cachorro acompanhou os sete quilômetros, à frente, abrindo caminho.|t6 fama6
Adiar por causa de um ninho no alto da torre|Três ovos. Lançaram em setembro, com três passarinhos assistindo.|fama13 cx-1
Lançar às quatro da manhã|A noite virou dia por seis segundos. Os galos da vila nunca se recuperaram.|fama10 mov4
Abortar a dois segundos do fim|{c} apertou. Era uma válvula. Ninguém falou no ônibus. Depois falaram todos.|qual10
Ver o foguete subir e não piscar|Piscaram, claro. Eram lágrimas.|t9 fama5
Procurar as peças que caíram no mar|Os pescadores as acham primeiro e cobram em café.|perda-6 fama4
Treinar a saída de emergência|Uma tirolesa. {a} foi seis vezes, por segurança.|qual8 t5
Dançar para o vento, com os pescadores|Mudou às cinco. Os meteorologistas dançam agora também.|fama8 t5
Carregar a bandeira de cada estado|A do estado de {b} foi por cima, por acaso.|fama8 t3
Pintar um desenho de criança no foguete|Um gato com capacete. Foi ao espaço. Continua lá.|fama10
Fazer uma festa na vila depois do lançamento|Peixe, sanfona e engenheiros descalços.|fama9 t7
Mandar uma carta para daqui a mil anos|"Desculpem a bagunça. Fizemos o que pudemos, alguns de nós."|fama10
Contar de dez a um em doze línguas|No "um", todas eram a mesma.|fama8
Esperar a chuva passar com o foguete cheio|Jogaram cartas por nove horas, sem olhar para cima.|qual8 t3
Pousar o primeiro estágio numa balsa|Balançou, pensou, ficou.|perda-8 fama7
Escrever o nome dos que já se foram, na base|Sobem com cada chama.|t9 fama6
`],
museu: ["No observatório e na escola", `
Mostrar a Lua a quem nunca olhou|Uma senhora perguntou se dava para ver a casa dela.|fama9
Levar o telescópio num caminhão pelo interior|Em cada cidade, uma fila, um silêncio e um "nossa".|fama11
Dar aula de estrelas numa prisão|Fecharam os olhos e as desenharam no teto.|fama11
Deixar as crianças vestirem a roupa de astronauta|Uma delas não a quis tirar para o batizado.|fama9 t4
Batizar um asteroide com o nome da merendeira|"Dona Zuleide" tem quarenta quilômetros e ótima órbita.|fama12
Ver um eclipse com a cidade inteira|Os passarinhos foram dormir. Os velhos tiraram o chapéu.|fama11
Ouvir uma menina explicar buracos negros|"É quando uma coisa pesa tanto que nem a luz consegue ir embora." Anotaram.|fama9 qual3
Fazer um concurso de foguetes de garrafa|O campeão acertou a caixa-d'água, a duzentos metros, e pediu desculpas.|fama8 t4
Convidar um poeta para o lançamento|Escreveu uma linha só. Está na rampa.|fama8
Contar às avós o que os netos fazem aqui|"Faz foguete, mãe." "E come?" Montaram uma cantina.|t9 fama4
Emprestar uma pedra da Lua à escola mais distante|Foi num estojo, com a professora acordada a noite toda.|fama11
Responder à carta de um menino que quer morar em Marte|"Leve casaco. E leve alguém."|fama9 t3
Consertar o planetário abandonado|Havia uma goteira bem no Cruzeiro do Sul.|fama10
Fazer um calendário com fotos da Terra|Em dezembro, dá para ver a sua cidade, se você souber.|fama7 mov4
Dar bolsas em nome de quem morreu tentando|São sete. Os sete sorriem na parede.|fama11 cx-1
Ensinar jornalistas a não dizer "decolagem perfeita" antes da hora|Aprenderam em um segundo e meio.|fama6 t4
`]
},
tarefas: `
Pedir que {n} ache o parafuso que confessou|Estava dentro do satélite, dormindo.|qual8
Pedir que {n} escute as estrelas esta noite|Ouviu chiado, chiado, um caminhoneiro, chiado.|qual6 t3
Pedir que {n} explique o atraso ao ministro|Usou uma laranja, um palito e a janela. O ministro entendeu a laranja.|cx7 fama3
Pedir que {n} teste a roupa na piscina|Ficou seis horas. Saiu com os dedos de um avô.|qual8
Pedir que {n} refaça o cálculo à mão|Encheu nove folhas. Bateu na terceira casa. Na quarta também.|qual9
Pedir que {n} negocie com outra agência espacial|Trocaram dois motores por um café e um segredo.|perda-6 mov4
Pedir que {n} cuide do rabanete|Deu-lhe bom-dia nos três eixos.|t5 qual3
Pedir que {n} convença o cachorro a sair da rampa|Foi preciso um segundo cachorro.|t6
Pedir que {n} fotografe a Terra para o calendário|Esperou onze voltas por uma nuvem sair de cima de um lago.|fama7 mov3
Pedir que {n} venda um lançamento a um país pequeno|O país inteiro cabe no satélite. Assinaram com o presidente e a mãe dele.|cx11
Pedir que {n} corte peso|Três gramas aqui, duas ali. No fim, cabia mais um sonho e um sensor.|perda-6 qual3
Pedir que {n} vigie o parafuso de 1967|"Passou. Está bem."|qual7
Pedir que {n} dê aula na vila|Aprendeu a consertar rede e a ler maré.|fama8
Pedir que {n} encontre a causa da explosão|Onze mil fotos. Na 7.312, um brilho.|qual10
Pedir que {n} escreva a mensagem do satélite|"Olá. Somos os do planeta azul. Desculpem o barulho."|fama8
Pedir que {n} escolha a música do lançamento|Um chorinho. Subiu mais leve, garantem os músicos.|t7 fama3
Pedir que {n} arrume a sala dos amendoins|Contou-os. São sete por missão. Nunca seis.|t5 qual2
Pedir que {n} fale com a astronauta|Falaram de medo, de sopa e de cabelo sem gravidade.|t7 fama3
Pedir que {n} durma antes do lançamento|Fingiu muito bem.|t3 qual5
Pedir que {n} olhe para o céu sem trabalhar|Aguentou nove minutos. No décimo, disse "ali, um dos nossos".|eu10
`,
personas: `
Vê a órbita antes de calcular|Desenha elipses no vapor do box.|Conta os segundos antes de espirrar.|Faltou à própria formatura por causa de um cometa.|Quer mandar uma sonda a uma lua com gelo.|Dar o projeto|15|fama13 qual8 eu26|Chegou depois de sete anos. A primeira foto tinha um risco azul. {n} ficou na sala, de costas para todos, até conseguir se virar.
Solda o que não pode falhar|Prende a respiração junto com o metal.|Trabalhou em panelas. "É a mesma coisa, só que sobe."|Dá um beijo no polegar antes de cada cordão.|Quer que os filhos dos operários estudem ali mesmo.|Abrir a escola da casa|7|t10 fama10 eu24|No primeiro lançamento dos alunos, o foguete subiu torto e lindo. {n} soldou o troféu.
Mantém a voz calma quando tudo pisca|"Temos um problema. Temos tempo. Temos amendoins."|Joga xadrez por carta com um faroleiro.|Nunca ergueu a voz; uma vez ergueu a mão, e pararam quarenta pessoas.|Quer uma equipe que treine só o impossível.|Montar a equipe do impossível|6|qual11 eu22|O impossível aconteceu numa quarta. {n} olhou em volta, puxou a cadeira e disse: "a gente já fez isto na segunda".
Veio da vila de pescadores|Lê o vento no jeito das gaivotas.|Consertava redes; hoje dobra painéis solares.|Pede licença ao mar antes de cada contagem.|Quer que a vila não seja apagada pela base.|Garantir a terra e o porto dela|8|fama15 t4 eu24|A escritura foi assinada na areia, com o foguete ao fundo. Duas coisas de pé, lado a lado, enfim.
Quer ir|Treina sem que ninguém peça.|Já dormiu com o corpo preso à parede do quarto, para ver como é.|Sabe onde está a estação a cada hora do dia, e aponta.|Quer uma vaga na próxima tripulação.|Mandar|12|fama16 t5 eu30|Da janela, mandou uma única frase: "daqui não dá para ver onde acaba o quintal da minha avó".
Pergunta quem vai limpar|Conta parafusos em órbita como quem conta garrafas numa praia.|Usa o mesmo casaco remendado há quinze anos.|Já fez um general recolher um papel do chão.|Quer que nada suba sem plano para descer.|Fazer disso regra da casa|4|fama13 qual6 eu22|Outros países copiaram. Naquela noite, o céu tinha uma luzinha a menos. Só {n} reparou, e sorriu.
`,
papo: `
Disse que tudo o que sobe leva junto alguém que ficou.
Contou que, da primeira vez que viu um lançamento, esqueceu de respirar e depois esqueceu de contar que esqueceu.
Acha que a Lua devia ter um banco, para as pessoas se sentarem.
Perguntou se você também procura a mesma estrela de quando era criança.
Fala dos satélites velhos como de cavalos que ninguém mais monta.
Teme menos a explosão que o silêncio do rádio.
`,
sit: `
junta|O frio e a borracha|{b} diz que, com este frio, uma junta de borracha pode falhar. Há sete pessoas a bordo e um presidente assistindo.|Adiar|qual12 fama6 cx-2|O presidente foi embora irritado. {b} pôs a borracha num copo de gelo, diante de todos. Quebrou.|Pedir os dados até de manhã|qual8 t3|{b} passou a noite escrevendo. Às seis, leram a primeira página e desligaram o relógio.
sozinha_a|A cápsula que não responde|A cápsula não responde. Três pessoas estão em volta da Lua com oxigênio para quatro dias.|Virar as mesas e pensar com o que há a bordo|fama16 qual8|Um tubo, uma meia, fita adesiva e a capa de um manual. Voltaram. A meia está num museu.|Chamar todos os países|fama15 qual5|Onze línguas numa sala. Quem achou a solução foi um rapaz de férias, numa cabine telefônica.
espiao_a|O foguete e a bomba|Um governo quer o seu foguete. No contrato, "carga científica". Na foto que {c} trouxe, a carga tem pontas.|Recusar|fama13 cx-4 t6|Venderam o mesmo lançamento a um satélite de chuvas. Os agricultores mandaram milho.|Tornar público|fama12 qual3|O governo disse que era "um para-raios". Ninguém tem um para-raios com pontas para baixo.
vila_a|A vila ou a rampa|A nova rampa precisa do terreno onde a vila de pescadores está há trezentos anos.|Mudar a rampa|fama15 cx-6|Ficou quatrocentos metros para lá. Nos lançamentos, a vila cede a varanda.|Perguntar à vila|fama12 cx-3|Discutiram uma noite inteira, ao pé do fogo. Aceitaram a rampa um pouco à esquerda do cemitério, com respeito e com emprego.
fogo_a|A explosão na rampa|O foguete explodiu na rampa. Ninguém ferido. Quatro anos de trabalho caem devagar, em chamas, sobre o mar.|Reunir todos e dizer "de novo"|t9 qual6 cx-7|No primeiro mês, ninguém olhava a rampa. No décimo, havia outro foguete ali, com um nome: "De Novo".|Procurar a causa antes de tudo|qual11 cx-6|Um suporte de cinco centavos. Pôs-se um deles num pedestal, no meio da sala.
rico_a|O bilionário que quer Marte|Um bilionário quer morrer em Marte e paga por isso. Quer partir em três anos.|Dizer que leva doze|qual7 fama8|Foi a outra empresa. Partiu em três. Voltou em nove minutos.|Aceitar, para pesquisa, sem data|cx15 qual4|Vem todo ano ver o andamento. Já não fala em morrer. Trouxe os netos.
sinal>sinal2:4|O sinal|A antena captou um sinal que se repete a cada onze minutos. {a} não consegue explicar. Ninguém consegue.|Pedir a outros telescópios que olhem|fama9 qual6|Nove confirmaram. O mundo ficou um pouco mais silencioso, de noite.|Conferir tudo de novo antes|qual8 t3|Não era o micro-ondas. Já tinha sido o micro-ondas, uma vez.
<sinal2|O que era o sinal|{a} descobriu o que era o sinal: uma estrela morta girando, a mais regular que existe. Um relógio no escuro.|Contar com alegria|fama11 qual5|Alguns ficaram decepcionados. Uma menina, não: "então tem um relógio lá fora".|Usar para guiar naves|qual10 mov5|Os navegantes têm agora um farol. Chama-se {a}, e {a} finge que não liga.
corte_a|O governo corta tudo|O governo cortou a verba. "Primeiro os hospitais", diz o ministro, e metade da equipe concorda.|Mostrar o que daqui já foi para os hospitais|fama10 cx3|O carteiro com a peça no peito foi à reunião. Não disse nada, abriu a camisa.|Vender lançamentos a outros|cx10 mov5|Onze países pequenos. A bandeira de um deles tem agora um foguete.
mulher_a|A melhor da turma|A melhor candidata a astronauta foi a primeira em tudo. O comitê acha que "o público não está pronto".|Mandá-la|fama15 qual4|Subiu. O público, descobriu-se, estava pronto havia uns dois mil anos.|Mostrar as notas ao público|fama11 t5|Oitenta mil cartas. O comitê também ficou pronto, na sexta.
estufa_a|O rabanete doente|O rabanete da estufa do espaço está murchando. Os astronautas o batizaram e não falam de outra coisa.|Mudar a luz|qual8 t5|Endireitou-se numa quinta. Comeram-no meses depois, com discurso e culpa.|Pedir ajuda a uma horta de escola|fama12|"Está com sede e com solidão", disse um aluno de oito anos. Puseram uma alface ao lado.
queda_ae|O pedaço que caiu|Um pedaço de foguete caiu numa plantação de melancias. Ninguém se feriu. As melancias, sim.|Ir pessoalmente|fama10 cx-1|O dono cobra ingresso para ver o buraco e vende melancia "do espaço".|Mudar a rota de todos os lançamentos|qual9 cx-3|Agora tudo cai no mar, com hora marcada, e os peixes também foram avisados.
erro_met|Metros ou pés|Uma equipe calculou em metros e a outra em pés. A sonda chega ao planeta amanhã.|Refazer tudo nesta noite|qual9 t2|Mandaram a correção às 4h50. Passou raspando e tirou a foto do século, um pouco torta.|Dizer ao mundo antes que aconteça|fama9 qual4 cx-3|Perderam a sonda e ganharam uma régua gigante, na entrada, com os dois lados.
velho_ae@1|A engenheira que sumiu dos livros|O primeiro motor do país foi feito por uma mulher. No livro oficial, está o nome do chefe dela. Ela tem noventa e um anos.|Refazer o livro|fama14|Leu a página em voz alta, duas vezes. "Escreveram meu nome certo", disse. "Com dois eles."|Dar o nome dela ao novo foguete|fama13 t5|Viu subir da varanda da vila. "Está queimando rico", resmungou. Ajustaram.
lixo_ae@2|Dez mil satélites|Um concorrente vai pôr dez mil satélites no céu. Os astrônomos dizem que não haverá mais noite.|Pintar os seus de preto e pedir uma lei|fama12 cx-3|A lei passou por um voto. A noite foi mantida.|Oferecer-se para fazer com cem|mov8 qual5 cx-4|Eram melhores. O concorrente comprou deles. O escuro também tem mercado.
estac@2|A estação velha|A estação espacial vai ser derrubada no mar. Viveu gente ali por trinta anos, sem um dia vazio.|Trazer um pedaço de volta|fama12 cx-4|A janela. Está no observatório. As pessoas encostam a testa.|Um último jantar lá em cima|t9 fama9|Seis pessoas, quatro países, um rabanete. Apagaram a luz ao sair, por hábito.
priv_a@3|A corrida dos ricos|Três bilionários disputam quem chega primeiro. Querem comprar a sua equipe inteira.|Dobrar o sentido, não o salário|t10 fama5|{c} recusou uma casa na praia. "Aqui o foguete tem um gato desenhado."|Cobrir as ofertas|t8 cx-7|Ficaram todos. Um dos bilionários liga às vezes, para saber do gato.
agua_ae@3|Água na Lua|A sonda achou água na Lua. Quatro países já desenham bandeiras.|Publicar tudo para todos|fama15 qual4|As bandeiras ficaram na gaveta. Assinaram que a água é de quem tiver sede.|Vender a informação|cx16 fama-7|Pagaram bem. {b} pediu transferência para o observatório e não explicou.
medo_a@2|O astronauta que não quer voltar|O astronauta terminou a missão e diz que não volta. "Aqui não dói", falou, no rádio.|Pôr {c} para conversar, sem pressa|t7 fama8|Falaram três noites, de rios. Na quarta, perguntou se ainda havia jabuticaba. Havia.|Pôr a filha dele no rádio|fama8 t5|"Pai, seu lado da mesa está vazio." Desceu na quinta.
pedra_a@4|A pedra que vem|Uma pedra do tamanho de um estádio vai passar perto. Muito perto. Talvez, perto demais. Há seis anos.|Mandar algo para empurrá-la|fama17 qual7 cx-9|Um empurrão de nada, no lugar certo. Passou a duas Luas. Naquela noite, a cidade dormiu na rua, olhando.|Avisar o mundo e juntar todos|fama15 qual5 cx-4|Pela primeira vez, uma reunião com todos os países acabou antes do horário.
crianca_ae3@4|O satélite "Oi, mãe"|O satélite dos alunos, que só dizia "oi, mãe", parou de falar.|Chamar os alunos de volta|fama10|Tinham vinte e poucos anos. Vieram os doze. Mandaram: "oi, filho". Respondeu mais três dias.|Deixar descansar|t5 fama6|Queimou num domingo, sobre o mar, um risco. Uma das mães viu.
sala_l@1|O cílio|A sala limpa parou por causa de um cílio. O cliente quer nomes.|Assumir como empresa|t9 fama5 cx-1|Todos sabem de quem era. Ninguém diz. Há um cílio postiço na parede, emoldurado.|Mudar o jeito de vestir a roupa|qual9 cx-1|Agora há um espelho e uma pessoa que pisca com você, por amizade.
marte@6|A foto da sonda|A sonda chegou, depois de sete anos. A primeira foto está vindo, linha por linha. Falta uma hora.|Esperar com a cidade, na praça|fama15 t6|Apareceu de cima para baixo: céu, morro, chão. "Tem chão", disse uma criança. A praça inteira pisou com mais força.|Esperar só com quem começou o projeto|t12 fama6|Dos vinte, eram dezessete. Deixaram três cadeiras. A foto chegou às 21h09.
fim_ae@7|O último satélite do começo|O satélite da caixa de sapatos número 38, o primeiro de todos, vai cair esta noite.|Convidar todos para ver o risco|fama11 t8|Durou quatro segundos. "Boa viagem", disse {b}, e guardou a caixa.|Trazê-lo inteiro, com a rede|fama12 cx-4|Está de volta à caixa. Coube.
ajuda_ae@1|A enchente vista de cima|O satélite mostra uma cidade inteira debaixo d'água. Os bombeiros não sabem onde há gente.|Dar as imagens a cada barco|fama16 cx-1|"Telhado vermelho, rua da igreja, quatro pessoas e um porco." Acharam cento e doze telhados.|Mudar a órbita para passar mais vezes|fama13 qual4 cx-2|Passou de hora em hora por quatro dias. Gastou a vida nisso. Não havia modo melhor.
herdeira_ae@5|A menina da areia|A menina que calculava órbitas na areia do quintal terminou os estudos. Três países a querem.|Oferecer o céu daqui|fama10 qual7|Assinou com um pedido: um quintal de areia, atrás do controle. Está sempre todo riscado.|Deixar ir, com as portas abertas|fama11|Voltou em quatro anos, com um sotaque e uma lua nova descoberta. Batizou-a com o nome da rua.
`
}));
