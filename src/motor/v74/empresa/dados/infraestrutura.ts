/** VIDA 74 · Infraestrutura: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('infraestrutura', {
lugares: `
estrada|A estrada em obras|fora escavadeira cones caminhao +trator +semaforo +poste +arvore
ponte|A ponte|fora ponte guindaste torre +ponte +cones +pinheiro +bicicleta
tunel|O túnel|obra escavadeira betoneira +carrob +cones +trilho +bancada
trilhos|Trilhos e portos|fora trilho onibus guindaste +trilho +caixas +torre +galpao
base|A base da equipe|mesao escrivaninha computador +computador +cafeteira +vaso +livros
`,
papeis: ["obras", "projetos", "convivência com as cidades"],
treino: "Explosivos|Pontes|Túneis|Asfalto|Topografia|Máquinas pesadas|Trilhos|Barreiras|Falar com cidades|Meio ambiente|Resgate|Contratos longos",
obras: `
estrada|O asfalto|usina||Fazer o próprio asfalto|12|Um cheiro de futuro, quente demais.|perda-8 mov4
estrada|O asfalto|pneu|usina|Misturar pneus velhos no asfalto|5|A estrada ficou macia e um pouco saltitante. Os caminhoneiros dormem melhor, parados, claro.|perda-6 fama7
estrada|O asfalto|agua|usina|Asfalto que bebe a chuva|10|As poças se aposentaram. Os sapos entraram com recurso.|qual10
estrada|A segurança|bicho||Passagens para os bichos|4|Uma câmera filmou uma onça, um tatu e um senhor de bicicleta.|fama14
estrada|A segurança|curva|bicho|Refazer as curvas perigosas|9|Na curva do Diabo, plantaram margaridas. O diabo mudou de rodovia.|fama13 qual6
estrada|A segurança|area|curva|Lugares de descanso para caminhoneiros|7|Chuveiro, árvore, tomada e uma mulher que faz bolo de milho.|fama12 renda6
ponte|As pontes|medir||Pôr sensores em todas as pontes|8|Uma delas mandou um recado às três da manhã. Chegaram às quatro.|qual12
ponte|As pontes|nova|medir|Construir uma ponte longa|18|Os dois lados não se falavam havia cem anos. Começaram pelo preço do peixe.|mov9 fama8
ponte|As pontes|pe|nova|Uma ponte só para pedestres e bicicletas|7|Um casal de cada lado encontra-se no meio, às seis.|fama13
ponte|As pontes|reforma|medir|Reformar as pontes velhas|11|Debaixo da tinta, a ponte de ferro era vermelha. Voltou a ser.|qual8 fama7
tunel|Os túneis|tatu||Comprar uma máquina que cava|19|Tem cem metros e nome de avó. "Dona Jandira" avança quinze metros por dia.|mov9 qual5
tunel|Os túneis|ar|tatu|Ventilar e iluminar de verdade|7|Os homens saem com a cor com que entraram.|t11 qual5
tunel|Os túneis|metro|tatu|Construir um metrô|19|Uma senhora ganhou duas horas por dia. Passou a dançar.|mov9 fama12
tunel|Os túneis|agua2|tatu|Levar água por baixo da serra|15|A torneira de Santa Rita tossiu, cuspiu e chorou.|fama16 renda5
trilhos|Os trilhos|velha||Recuperar uma linha abandonada|13|O mato saiu do trilho com má vontade. O apito, com gosto.|mov8 fama10
trilhos|Os trilhos|rapido|velha|Um trem rápido entre cidades|20|O café ainda está quente quando se chega.|renda13 mov5
trilhos|Os trilhos|carga|velha|Levar a safra de trem|11|Cem caminhões a menos e um maquinista feliz a mais.|renda9 perda-4
trilhos|O porto|cais||Aumentar o cais|16|Cabe agora o maior navio do mundo. Ele veio ver se era verdade.|renda10 mov4
trilhos|O porto|limpa|cais|Limpar a baía|10|Voltaram os golfinhos. Dão uma olhada nas obras, de manhã.|fama15
base|A equipe|casa||Acampamentos decentes perto das obras|6|Há cama, varal, horta e um time de futebol imbatível em canteiros.|t12
base|A equipe|fam|casa|Um fim de semana em casa a cada quinze dias|4|Os filhos pararam de chamá-los de "senhor".|t13
base|A equipe|solda|casa|Formar moradores das cidades por onde passam|5|A obra vai embora; o ofício fica.|fama13 mov3
base|O projeto|drone||Mapear tudo do alto|6|Descobriram um atalho, um lago e uma plantação que ninguém comentou.|perda-6 qual5
base|O projeto|ouvir|drone|Ouvir as cidades antes do traço|2|A estrada desviou de uma quadra, de um terreiro e de uma briga de família.|fama14
base|O projeto|cem|ouvir|Projetar para durar cem anos|8|O fiscal mais novo não estará lá para conferir. Seu bisneto, talvez.|qual11
`,
ano: {
estrada: ["Na estrada", `
Asfaltar à noite para não parar a cidade|De manhã, uma fita preta, quente e cheirosa, e ninguém viu quem fez.|fama8 mov3
Tapar mil buracos num mês|Um deles tinha nome, bolo de aniversário e fã-clube. Taparam com cerimônia.|fama11
Achar um cemitério antigo no traçado|A estrada fez uma curva, com o chapéu na mão.|fama12
Dinamitar uma pedra do tamanho de uma igreja|{a} contou até zero. O eco contou de volta.|mov6 qual4
Salvar um caminhoneiro na ribanceira|Uma corda, um trator, onze homens. Ele perguntou do frango. O frango estava bem.|fama13
Fazer chegar a primeira ambulância a um povoado|Entrou devagar, sem urgência, só para que vissem que vinha.|fama14
Plantar ipês nos canteiros|Em agosto, os motoristas reduzem sem que ninguém peça.|fama10
Pintar as faixas de olhos na estrada|{b} fez vinte quilômetros sem um tremor. Aplaudiram dos carros.|qual7
Remendar a estrada durante uma enchente|Trabalharam com água na cintura e a estrada no pensamento.|fama12 cx-1
Conversar com quem vende fruta no acostamento|Ganharam um recuo, um telhado e uma placa: "a melhor pinha".|fama10
Contar os carros por um dia|Nove mil, uma carroça e um homem empurrando um sofá.|qual6 mov3
Encontrar ossos de um bicho enorme|A escavadeira parou a um palmo. A preguiça tinha dez mil anos e quatro metros.|fama13 qual3
Derrubar o pedágio de uma vila pequena|Eles passavam ali para ir à escola.|fama13 cx-1
Fechar uma curva onde morreu muita gente|Deixaram as cruzes, num jardim ao lado.|fama12
Testar o asfalto com elefantes de circo|Quatro toneladas cada um. Assinaram com o pé.|qual7 fama6
Tomar café com quem dirige de madrugada|Sabem de cada buraco e de cada saudade entre aqui e Belém.|fama9 qual4
`],
ponte: ["Na ponte", `
Juntar as duas metades no meio do rio|Faltavam nove milímetros. {c} olhou o sol: "às dez, dilata". Às dez, encostou.|qual12
Pendurar-se para pintar por baixo|Um peixe pulou para ver.|qual6 t4
Achar um parafuso frouxo entre dois milhões|{a} bate em cada um com um martelinho e escuta. O 1.140.212 mentiu.|qual12
Fechar a ponte por causa do vento|Mil carros esperando. Às onze, um caminhão vazio tombou sozinho, onde estariam.|qual10 fama4
Fazer a prova de carga com cem caminhões|Desceu quatro dedos e voltou, como quem cumprimenta.|qual9
Conversar com alguém do lado de fora da grade|{b} ficou duas horas. Voltaram os dois pelo lado de dentro.|fama15
Batizar a ponte com o nome do barqueiro|Atravessou gente por cinquenta anos. Foi o primeiro a passar a pé.|fama13
Iluminar a ponte|Do avião, parece um colar que alguém esqueceu no rio.|fama10
Deixar o rio passar numa cheia histórica|A água subiu a um metro do tabuleiro, olhou, desceu.|qual10
Fazer um jantar sobre a ponte, na inauguração|Uma mesa só, de um lado ao outro. O sal levou onze minutos para chegar.|fama12 mov3
Trocar os cabos sem parar o trânsito|Um por um, durante um ano. Ninguém notou. {c} notava.|qual10
Desviar os navios por três dias|Os marinheiros aprenderam forró no cais.|fama8 t4
Escutar a ponte cantar com o vento sul|Faz um lá. Um saxofonista vem às terças.|t6 fama6
Achar a cápsula do tempo dos primeiros operários|Havia um dado, uma foto e "se caiu, a culpa foi do turno da tarde".|t8 fama5
Soltar pipas do vão central|As crianças dos dois lados cortaram linhas e fizeram um tratado.|fama9
Consertar uma pinguela de um sítio, no caminho|Doze metros, duas tábuas. Agradeceram mais que pela grande.|fama11
`],
tunel: ["No túnel", `
Ver a luz do outro lado|Um furinho. {a} enfiou o braço e alguém, do outro lado, apertou a mão.|fama11 t10
Achar uma gruta com desenhos na parede|Bisões, mãos e um risco que parece uma estrada. Desviaram.|fama14 cx-1
Conviver quarenta dias com a mesma pedra|Era dura como sogra de piada. Dona Jandira a venceu na conversa.|mov5 qual5
Fazer a festa da padroeira dos túneis|A santa fica na entrada, de capacete.|t10
Bombear um rio que ninguém sabia que existia|Batizaram-no. Passa agora por baixo, com placa.|qual8 perda-2
Trocar os dentes da máquina|São setecentos quilos cada um. Ela não reclamou da broca.|qual8
Tirar todos por causa de um estalo|Quarenta minutos depois, o teto desceu, com calma, no lugar vazio.|qual12 t6
Trabalhar ao som de um rádio só|Lá embaixo, só pega uma estação: valsas e receitas.|t7
Descobrir uma moeda do Império a trinta metros|Como foi parar lá é assunto para o ano inteiro.|t6 fama5
Fazer um concerto dentro do túnel|A nota saiu por um lado e voltou pelo outro, melhor.|fama10
Medir o ar de hora em hora|Um canário aposentado mora na base, com todas as honras.|qual7 t5
Levar as famílias para ver|"É aqui que você some de dia?" Era.|t10 fama4
Passar por baixo de um hospital sem fazer barulho|Um palmo por hora. Um bebê dormiu a semana toda.|qual10 fama7
Encontrar as raízes de uma árvore enorme|Fizeram o túnel dois metros mais fundo. A figueira não soube.|fama11
Almoçar todos no meio do túnel|Cinquenta marmitas acesas por lanternas de capacete.|t9
Pôr azulejos feitos por alunos na estação|Mil e duzentas crianças. O do peixe verde é ponto de encontro.|fama12
`],
trilhos: ["Nos trilhos e no porto", `
Fazer o primeiro trem passar depois de quarenta anos|Na estação, um senhor de terno esperava. "Atrasou um pouco", disse.|fama15
Trocar os dormentes de cem quilômetros|Os velhos viraram bancos, mesas e uma capela.|qual7 perda-3
Tirar uma vaca do trilho|Não quis. Ofereceram outro pasto, com vista para o trem.|t6 fama4
Descarregar um navio de trigo antes da chuva|As nuvens se seguraram até o último saco, por consideração.|cx9
Pôr de volta o relógio da estação|A cidade percebeu que vivia adiantada.|fama9
Receber um navio de refugiados|O porto inteiro parou os guindastes e abriu os braços.|fama16
Fazer a manutenção na única hora sem trens|Das duas às quatro. {b} conhece as corujas e o padeiro.|qual9
Ensinar um guindaste a ter delicadeza|Pôs um contêiner no chão sem acordar um cachorro.|qual8 mov3
Fazer um vagão-biblioteca|Para em nove vilas. Devolvem os livros com flores no meio.|fama13
Fechar uma passagem perigosa e abrir outra por baixo|A mãe do Paulinho cortou a fita. Não quis falar. Não precisava.|fama14
Ouvir o trilho com o ouvido no chão|"Vem um de carga, a doze quilômetros." O aplicativo confirmou.|t6 qual6
Contar o que passa pelo porto em um dia|Bananas, motores, bonecas e um carrossel desmontado.|mov5 fama3
Salvar uma baleia encalhada no canal|Todos os rebocadores, uma lona e nove horas de "vai, filha".|fama14
Fazer um trem de Natal com luzes|Passou por onze cidades. Em todas, os adultos correram mais.|fama13
Negociar com os estivadores|Foi num bar. Assinaram na toalha. A toalha tem firma reconhecida.|perda-6 t5
Apitar em homenagem ao último maquinista a vapor|O som deu a volta na serra e voltou com sotaque.|fama8 t6
`],
base: ["Na base", `
Desenhar uma estrada à mão, sobre a mesa|{c} pôs o café em cima da serra. A mancha virou túnel.|qual7 perda-3
Ouvir uma cidade durante uma semana inteira|Queriam a estrada, menos o barulho, mais o dentista.|fama11
Escolher entre o caminho curto e o que poupa a mata|O longo tem mais curvas e, às vezes, tucanos.|fama11 qual3
Fazer campeonato de futebol entre canteiros|O time do túnel não gosta de jogar de dia.|t9
Escrever para as famílias de quem está longe|As respostas chegaram com areia, bolo e reclamações da escola.|t10
Refazer as contas de um viaduto|Uma coluna a menos e nenhum susto a mais.|perda-7 qual4
Recusar uma obra que não leva a lugar nenhum|Ligava um terreno de deputado a outro terreno de deputado.|fama12
Cozinhar para trezentos numa noite de chuva|Uma panela com nome de rio. Transbordou também.|t10
Ganhar uma concorrência limpa|O envelope de vocês era o único sem cheiro de charuto.|cx10 fama5
Ensinar topografia a moradores|Uma costureira mede o vale com olho de barra de saia. Não erra.|fama9 qual4
Revisar tudo o que fizeram há vinte anos|Um viaduto precisava de carinho. Dois pontos de ônibus, de tinta.|fama10 qual6
Trazer um avô da engenharia para um almoço|Fez uma ponte com palitos, ali. Está de pé, sob uma redoma.|t7 qual5
Fazer um mapa das estradas que faltam|{a} riscou de vermelho. O país parecia envergonhado.|fama9 mov3
Dar nomes às máquinas|"Dona Jandira", "O Compadre", "Terça-feira".|t8
Combinar com o rio a hora da obra|Junho. Em junho, ele se distrai.|qual7 perda-4
Guardar uma pedra de cada obra|São setenta e uma, numa prateleira torta. {b} as sabe de olhos fechados.|t7
`]
},
tarefas: `
Pedir que {n} acalme a cidade do desvio|Prometeu quinze dias. Cumpriu em treze. Fizeram um churrasco nos outros dois.|fama10
Pedir que {n} ouça a ponte|"Está bem. Está só de mau humor." Era o vento norte.|qual9
Pedir que {n} negocie com o dono da pedreira|Voltou com desconto e um cachorro.|perda-7 t2
Pedir que {n} ache o rio escondido|Bateu com o pé no chão. "Aqui." Era ali.|qual8
Pedir que {n} faça o café do turno do túnel|Desceu cem metros sem derramar.|t8
Pedir que {n} meça de novo a serra|Cresceu dois centímetros desde 1960. Acontece.|qual7
Pedir que {n} explique o barulho às crianças|"É a Dona Jandira roncando para a frente."|fama9
Pedir que {n} dirija a Terça-feira|A escavadeira obedeceu, com atraso, como toda terça.|mov5 hab1
Pedir que {n} salve o ninho do poste|Mudou o poste, o ninho e o prazo. Nessa ordem.|fama10
Pedir que {n} encontre outro caminho|Desenhou no guardanapo. Economizou uma montanha.|perda-7 qual3
Pedir que {n} fale com quem perdeu a casa na obra|Foi sem escolta e sem papel. Voltou com uma lista justa.|fama11
Pedir que {n} revise os explosivos|Contou duas vezes. Dormiu longe.|qual9
Pedir que {n} organize a passagem do boi|Quatrocentos bois, um viaduto, nenhum incidente, muito esterco.|fama8 t4
Pedir que {n} escreva a placa da ponte|"Atravesse. Alguém espera do outro lado."|fama10
Pedir que {n} acompanhe o primeiro trem|Foi na janela, com a mão para fora, até a última estação.|t7 fama4
Pedir que {n} treine o resgate no túnel|Vinte minutos com os olhos vendados. Todos saíram, até o boneco.|qual9 t4
Pedir que {n} calcule quanto dura|"Cento e nove anos." Alguém vai conferir.|qual9
Pedir que {n} cuide do canário|Canta às seis, ao meio-dia e quando {n} passa.|t7
Pedir que {n} volte pela estrada velha|Demorou o dobro. Trouxe queijo e uma história.|eu8 fama2
Pedir que {n} tire a bota e descanse|A bota ficou de pé sozinha.|eu6 t4
`,
personas: `
Lê a pedra antes de furar|Encosta a palma, fecha os olhos, diz "granito, e mal-humorado".|Carrega uma lanterna até de dia.|Diz bom-dia ao entrar e obrigado ao sair, ao túnel.|Quer que ninguém nunca mais fique preso lá embaixo.|Construir abrigos dentro dos túneis|9|t12 qual9 eu24|Houve um desabamento em março. Onze pessoas esperaram dez horas num abrigo, jogando cartas. Uma devia dinheiro às outras quando saiu.
Risca estradas pensando em quem anda a pé|Vai aos lugares de ônibus e volta caminhando.|Tem um mapa em que as cidades são do tamanho da saudade.|Já desviou uma rodovia por causa de um campinho.|Quer estradas com calçada, sombra e ponto de ônibus.|Refazer o jeito de projetar|7|fama15 qual5 eu22|Numa delas, há uma senhora que caminha todo dia, sem ter para onde. "É que ficou bom", explicou a {n}.
Manda em explosivos e odeia barulho|Fala baixo por profissão.|Planta violetas em caixas de dinamite, vazias.|Conta de trás para a frente até para levantar da cama.|Quer derrubar de uma vez o viaduto que escureceu um bairro.|Pagar a demolição e um jardim|10|fama16 eu22|Caiu em seis segundos. Quando a poeira baixou, havia sol numa rua que não o via fazia quarenta anos. Uma janela se abriu. Depois, todas.
Mora na obra e a obra se move|Já teve onze endereços, todos com vista para um buraco.|Leva sempre um vaso de manjericão.|Conhece o aniversário de todos e as alergias também.|Quer uma escola que ande junto com o acampamento.|Montar a escola em vagões|8|t14 fama9 eu24|As crianças aprenderam geografia passando por ela. Na formatura, cada uma pegou um torrão de cada estado.
Constrói pontes e reconcilia gente|Diz que é o mesmo cálculo: dois apoios e um vão.|Leva um prumo no bolso e o usa em quadros alheios.|Fez dois irmãos se falarem por causa de um pilar.|Quer uma ponte para a ilha dos estudantes.|Construir a ponte pequena|11|fama16 eu24|Antes, iam de barco, e voltavam se o mar deixasse. No primeiro dia, atravessaram correndo e chegaram cedo demais. A professora também.
Veio de uma cidade que a estrada esqueceu|Aprendeu a dirigir máquinas olhando-as passar ao longe.|Sabe quanto tempo leva um parto a cavalo.|Marca no calendário o dia em que viu o primeiro ônibus.|Quer asfaltar os trinta quilômetros que faltam.|Fazer a estrada até lá|13|fama17 t5 eu28|A máquina entrou na cidade às quatro da tarde, com {n} na direção. A mãe estava na praça, com a mesma cadeira de onde sempre olhava a poeira.
`,
papo: `
Disse que uma ponte é um aperto de mão muito demorado.
Contou que conhece o país pelos barulhos que faz por baixo.
Acha que toda estrada devia passar em frente a uma avó.
Perguntou qual foi o caminho mais longo que você já fez a pé, e por quem.
Sabe dizer, só pelo cheiro da terra, se vai dar trabalho.
Diz que a melhor obra é a que ninguém comenta. "Quando comentam, caiu ou é ano de eleição."
`,
sit: `
ponte_i|A ponte que balança|Um sensor da ponte grande enlouqueceu, ou não. São seis da tarde e há quatro mil carros em cima.|Fechar já|qual12 fama8|Buzinaram durante uma hora. Às nove, um cabo se partiu, com um som de violão. Ninguém buzinou mais.|Mandar {a} olhar, correndo|qual8 t-2|{a} voltou gritando com os braços. Tiraram os carros um por um. O cabo esperou o último, dizem.
desaba|O teto do túnel|O túnel desabou com nove pessoas dentro, entre elas {b}. Ouvem-se batidas na pedra.|Cavar por cima, sem parar|t14 fama13 cx-6|Trinta e uma horas. Saíram um a um, de olhos fechados. {b} saiu por último e perguntou quem tinha batido do lado de cá. Todos.|Chamar mineiros do mundo inteiro|fama14 t9 cx-5|Vieram de seis países, em dois dias, sem uma palavra em comum. Sabiam todos a mesma batida.
deputado|O sobrepreço|O deputado explica: a estrada custa cem, vocês cobram duzentos e "a diferença viaja".|Gravar e entregar|fama16 qual4 cx-3|Ficaram um ano sem obras públicas e com os telefones mudos. Depois, os honestos ligaram. Eram mais do que se pensava.|Levantar e sair|fama9 t7|Perderam a obra. Fez-se por duzentos, afundou na primeira chuva. A de vocês, a trinta quilômetros, bebeu a chuva e pediu mais.
quilomb|O povoado no meio|O traçado passa por cima de um povoado fundado por escravizados fugidos. São sessenta famílias e um baobá.|Mudar o traçado|fama16 cx-4|A estrada passa a dois quilômetros, com uma saída e uma placa. Aos domingos, enche. O baobá recebe.|Perguntar o que o povoado quer|fama14 cx-3|Queriam a estrada perto, não por cima, e um posto de saúde. Sabiam onde: indicaram com o queixo.
crian_i|O menino e o buraco|Um menino mede, com uma régua, um buraco na rua. Fez um relatório e mandou para vocês: "está crescendo".|Ir com ele e tapar|fama10|Assinou a obra com o pé. Mandou relatório de acompanhamento: "parou de crescer".|Pedir relatórios da cidade toda|fama12 qual5|Nove mil crianças, nove mil réguas. Nunca houve cidade tão bem medida.
greve_if|A estrada parada|Os caminhoneiros pararam o país. Faltam comida e remédio. Eles estão na estrada de vocês, com churrasco e razão.|Ouvir e baixar o pedágio|fama13 cx-4|Andaram na manhã seguinte. O primeiro da fila levava insulina. Tinha dormido com ela no colo.|Deixar passar remédio e comida, combinado com eles|fama12 t5|Uma faixa só, a noite toda, abrindo como um zíper. A insulina chegou antes da sobremesa.
mata_i|O atalho pela mata|O caminho mais curto corta uma reserva: seis anos a menos, uma floresta a menos.|Dar a volta|fama14 cx-5 qual4|São cinquenta quilômetros a mais. Ninguém reclama da vista. As onças também não.|Passar por baixo|fama10 qual6 cx-8|Dona Jandira levou três anos. Por cima, um macaco nunca soube.
velha_i>velha_i2:4|A senhora da poeira|Uma senhora varre a poeira da frente de casa, no fim de uma estrada de terra. Escreve todo ano pedindo asfalto.|Asfaltar até a porta dela|fama13 cx-2|Varreu o asfalto no primeiro dia. Por gosto, disse.|Levar primeiro um caminhão d'água|fama8|Assentou a poeira por uma tarde. Ela mandou o motorista entrar, com café e a carta do ano que vem.
<velha_i2|O bar no fim do asfalto|No fim da estrada nova, onde a senhora varria a poeira, há agora um bar, uma escola e uma discussão sobre quebra-molas.|Fazer o quebra-molas|fama9 t4|É o mais bem varrido do país.|Perguntar o que mais falta|fama13 cx-2|"Um lugar para a gente ir", disse ela. Puseram um ônibus. Ela foi. Voltou, contou, foi de novo.
vulc_i|A encosta|Chove há nove dias. A encosta acima da rodovia tem árvores tortas que ontem eram retas.|Fechar e tirar as casas de baixo|fama16 qual8 cx-2|Desceu às 4h40, com o barulho de um trem que ninguém esperava. Embaixo, só móveis e um gato, que já tinha saído.|Segurar com concreto, a noite inteira|qual9 t-2 cx-4|Segurou. Ficaram ali, de costas para o muro, sentindo-o respirar.
rei_i|A ponte do ditador|Um país distante quer uma ponte com a estátua do presidente no meio, de ouro. Ele tem pressa: há protestos.|Recusar|fama12 t5|O outro empreiteiro fez a estátua. Durou onze dias. A ponte não chegou a ser feita.|Fazer só a ponte|cx12 fama4|O povo atravessou por ela, no dia em que ele fugiu, por baixo.
trem_i|O último ramal|Querem arrancar o ramal que serve a três cidades pequenas. Dá prejuízo e leva quarenta e dois passageiros.|Manter e pôr o vagão-biblioteca|fama15 cx-2|São agora duzentos passageiros. Alguns não vão a lugar nenhum: estão no capítulo nove.|Trocar por ônibus melhores|perda-6 fama5|Os trilhos viraram ciclovia. Um senhor pedala de terno, apitando.
arqu_i|A cidade enterrada|No buraco do metrô, apareceu uma cidade de dois mil anos: ruas, um forno, uma pegada de criança.|Parar e chamar os arqueólogos|fama16 cx-6|Demorou quatro anos a mais. A estação tem chão de vidro. Todos pisam de leve ao passar pela pegada.|Desviar e deixar enterrada, com mapa|fama9 qual5 cx-4|"Para quando soubermos olhar melhor", escreveu {c}. Está lá embaixo, em paz e com endereço.
chuva_i@1|A cidade ilhada|A enchente levou três pontes. Há uma cidade ilhada, com um hospital sem luz.|Uma ponte de emergência em dois dias|fama17 cx-4 t-1|Chamaram-na de "Remendo". Passou por ela uma ambulância, depois pão, depois o circo. Ainda está lá.|Barcos, tratores e gente|fama15 t6|Fizeram uma corrente de mãos para passar as caixas. Do outro lado, a última mão era de um cirurgião.
rob_i@2|A estrada sozinha|Máquinas sem ninguém fazem um quilômetro por noite. O sindicato veio ver, calado.|Usar nos trechos perigosos|qual8 t7 cx-6|{b} as dirige de longe, de camisa limpa. Diz que sente falta do sacolejo, à tarde.|Recusar por enquanto|t10 fama5|"E quem vai parar para a preguiça de dez mil anos?", perguntou {a}. Boa pergunta.
muro_i@2|O muro|Um governo oferece uma fortuna para construir um muro entre dois países.|Propor uma ponte no mesmo lugar|fama14 t6|Riram. Outra empresa fez o muro. Anos depois, chamaram vocês: queriam uma porta.|Não responder|t5 fama6|A carta com a oferta está pendurada na base, ao contrário. No verso, alguém desenhou uma escada.
rio_i2@1|O rio enterrado|Há um rio inteiro num cano debaixo da avenida. {a} propõe tirá-lo de lá.|Abrir o rio|fama17 cx-6|A avenida ficou menor; a cidade, maior. No terceiro mês, um pato. No quarto, namorados.|Abrir só um trecho, para ver|fama11 cx-2|São duzentos metros. A fila para sentar na beira dá a volta no quarteirão. Estão pedindo o resto.
mar_i@3|A estrada que o mar comeu|O mar levou dois quilômetros da estrada da praia. Vai levar mais.|Recuar para o morro|qual10 fama8 cx-5|Tem uma vista de que ninguém se queixa. A antiga virou recife. Um polvo mora na faixa da esquerda.|Plantar mangue e duna|fama13 cx-3|Demorou, mas as ondas chegam agora cansadas. Os caranguejos fiscalizam.
pedagio_i@2|O preço do pedágio|O contrato permite dobrar o pedágio. A diretoria já imprimiu as placas.|Não dobrar|fama15 cx-3|As placas viraram o telhado do bar do fim do asfalto.|Dobrar e fazer a terceira faixa|cx10 qual6 fama-6|Chega-se mais rápido, e mais caro, e de cara fechada.
jandira@3|A última volta de Dona Jandira|Dona Jandira, a máquina que cava, chegou ao fim do último túnel. É grande demais para sair: costuma-se enterrá-la ali.|Desmontar e trazer para fora|t10 cx-4 fama5|Está na praça. As crianças entram pela boca.|Deixá-la lá, com flores|t9 fama6|Faz parte da parede. Os trens passam por ela e, juram os maquinistas, apitam sem querer.
ilha_i@4|A ilha que não quer ponte|O governo quer uma ponte até uma ilha de pescadores. A ilha votou: não quer.|Respeitar e melhorar o barco|fama14 cx-1|O barco novo tem banco, teto e hora. A ilha continua ilha.|Voltar daqui a cinco anos e perguntar de novo|fama10 t4|Perguntaram. "Ainda não", disseram, com um prato de peixe. Perguntam de novo todo ano, pelo peixe.
satel_i@4|A estrada vista do alto|Uma foto do espaço mostra que uma das suas estradas virou uma ferida: queimaram a mata dos dois lados.|Pagar o replantio e vigiar|fama14 cx-5|Leva quarenta anos. Já se vê do alto uma linha verde, fina, teimosa.|Fechar as saídas ilegais|qual6 fama9 cx-2|Os que vinham à noite acharam portões e {b}, de colete, com café e um fotógrafo.
barqueiro_i@5|A ponte do barqueiro|O barqueiro que deu nome à ponte morreu. A família pergunta se pode levá-lo por ela, a pé.|Fechar a ponte por uma hora|fama16 t6|Nenhum carro reclamou. No meio do vão, pararam. Lá embaixo, passavam onze barcos, sem remar.|Ir com eles|fama13 t8|Levaram o remo na frente. {c} mediu, sem querer, o peso de tudo aquilo. Aguentou.
volta_i@5|O senhor de terno|O senhor que esperou o trem por quarenta anos, de terno, quer pagar a passagem que comprou naquele dia.|Aceitar o bilhete antigo|fama13 t6|Picotaram com cuidado. Desceu três estações depois, onde uma senhora, de chapéu, disse: "demorou".|Dar a ele uma passagem para sempre|fama12|Anda todo dia. O maquinista não sai antes de vê-lo sentado.
cem_i@6|A conta dos cem anos|Uma ponte de outra empresa, de cem anos, caiu sozinha numa noite de domingo. Todos olham para as de vocês.|Abrir todos os relatórios|fama14 qual8|Leram tudo. Um professor achou uma vírgula. Consertaram a vírgula e, por via das dúvidas, o pilar.|Vistoriar as dos outros, de graça|fama16 cx-4|Fecharam nove. Uma caiu na semana seguinte, vazia, com um suspiro.
fim_if@7|Setenta e uma pedras|A prateleira torta, com uma pedra de cada obra, caiu. {b} está no chão, tentando saber qual é qual.|Ajudar a separar|t11 qual3|Pelo peso, pelo cheiro, pela história. Levaram a noite. Faltou uma: a da pinguela, estava no bolso de {a}.|Fazer uma obra com todas elas|t9 fama9|Um banco, em frente à base. Quem se senta nele está em setenta e um lugares.
`
}));
