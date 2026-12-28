/** VIDA 74 · Empreiteira: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('empreiteira', {
lugares: `
canteiro|Canteiro|fora obra tijolos betoneira +predio +cones +guindaste +chamine
barracao|Barracão|ferramentas caixas relogio +bancada +luz +estante
escritorio|Escritório de obra|mesao mapa cadeiras +computador +arquivo +casinha +cafeteira
almoco|Mesa do almoço|mesas fogao banco +geladeira +radio +arvore +cadeiras
rua|Pela cidade|casinha poste arvore +ponte +caminhao +predio +canteiro
`,
papeis: ["alvenaria", "elétrica e hidráulica", "serviço geral"],
treino: "Alvenaria|Elétrica|Hidráulica|Telhado|Azulejo|Leitura de planta|Segurança|Orçamento|Acabamento|Concreto|Reforma de casa antiga|Lidar com vizinho",
obras: `
canteiro|O canteiro|betoneira||Comprar uma betoneira|9|Faz o barulho de um estômago feliz.|mov4 qual2
canteiro|O canteiro|andaime|betoneira|Comprar andaimes de ferro|11|Os de madeira tinham opinião própria.|qual4 t5
canteiro|O canteiro|tapume|betoneira|Pintar os tapumes com a vizinhança|2|O mural ficou melhor que o prédio. O cliente concordou.|fama7
canteiro|O canteiro|escava|andaime|Comprar uma escavadeira usada|24|Todas as crianças do bairro sabem o nome dela: Judite.|renda9 mov4
canteiro|A segurança|capacete||Capacete, cinto e bota para todos|5|Um tijolo caiu na quinta. O capacete está na parede, com um beijo.|t7 qual4
canteiro|A segurança|chuva|capacete|Fazer cobertura para trabalhar na chuva|6|A chuva ficou olhando, sem saber o que fazer.|mov4 t3
barracao|O barracão|tranca||Trancar as ferramentas|2|O martelo voltou para casa. Trouxe um amigo.|perda-4
barracao|O barracão|sombra|tranca|Desenhar o contorno de cada ferramenta|1|A falta agora tem formato.|perda-3 qual1
barracao|O barracão|laser|tranca|Comprar um nível a laser|5|Descobriram que a igreja está torta. Pediram sigilo.|qual5
barracao|O material|junto||Comprar cimento por caminhão|7|Um saco endureceu e virou banco.|perda-4
barracao|O material|sobra|junto|Reaproveitar as sobras|2|Construíram uma casa de cachorro com lareira.|perda-3 fama3
escritorio|O escritório|planta||Uma mesa grande só para as plantas|3|Pararam de construir o banheiro no lugar da sala.|qual5
escritorio|O escritório|maquete|planta|Fazer maquetes|4|O cliente mudou a parede de lugar com dois dedos. Baratíssimo.|qual3 mov4
escritorio|O orçamento|verdade||Dar orçamentos de verdade|0|Perderam três obras e ganharam o sono.|fama7 mov2
escritorio|O orçamento|parcela|verdade|Receber por etapa pronta|1|O dinheiro chega junto com a parede.|qual2 cx4
escritorio|O nome|placa||Pôr uma placa em cada obra|2|"Desculpe o barulho. Vai ficar bonito."|mov5 fama3
escritorio|O nome|publica|placa|Disputar obras da prefeitura|5|São noventa formulários e uma creche.|renda8 mov3
almoco|O almoço|mesa||Fazer uma mesa comprida de verdade|1|Antes comiam sentados em tijolos, por especialidade.|t7
almoco|O almoço|cozinha|mesa|Contratar uma cozinheira|6|O reboco da tarde ficou melhor desde então.|t9 qual1
almoco|O almoço|sesta|mesa|Vinte minutos de rede depois do almoço|1|Doze redes entre pilares. Parece um navio.|t6 qual2
almoco|A escola|letras||Aulas de leitura no canteiro|2|O primeiro a ler a própria carteira ficou de pé.|t9 fama6
almoco|A escola|oficio|letras|Formar aprendizes|3|Começam carregando e terminam discutindo com o arquiteto.|mov3 qual3 t3
rua|Os reparos|van||Ter uma equipe só de pequenos consertos|8|Goteira, pia, porta que geme. A cidade geme muito.|renda8 mov4
rua|Os reparos|telhado|van|Especializar-se em telhados|7|Conhecem a cidade por cima. Tem muitos gatos e um segredo.|renda6 qual3
rua|Os reparos|antiga|van|Restaurar casas antigas|9|Atrás do gesso havia um céu pintado, com dois anjos míopes.|renda6 fama6
rua|A cidade|casas||Construir casas baratas e boas|14|Têm janela na cozinha. Parece pouco. Perguntem a quem cozinha.|fama10 renda7
`,
ano: {
canteiro: ["No canteiro", `
Levantar uma parede contra o relógio|Ficou reta. Conferiram três vezes, com desconfiança.|mov3 qual2
Achar o que há embaixo do terreno|Um poço, uma bota e uma garrafa cheia. Fecharam a garrafa.|fama3 t2
Construir uma casa numa árvore|O cliente tem cinquenta e um anos e não quer descer.|cx5 fama4
Fazer uma escada em caracol de tijolos|Subiram todos ao mesmo tempo. Girou a cabeça, não a escada.|qual4 fama3
Terminar uma obra um mês antes|O cliente não tinha para onde ir. Ajudaram com a mudança.|fama7 cx2
Erguer um muro sem régua, por aposta|Ondula. Os vizinhos pediram um igual.|fama4 t3
Construir com terra, como antigamente|No verão, a casa é fresca. No inverno, conta histórias.|qual4 fama4
Mudar uma parede de lugar com a família dentro|Almoçaram assistindo.|cx5 fama2
Fazer a festa da cumeeira|O último pau do telhado levou flores e um passarinho apressado.|t7 fama3
Receber as crianças da rua no canteiro|Todas saíram de capacete. Uma, com uma pá.|fama6
Fazer um forno de pizza no terreno|Funcionou tão bem que o prédio atrasou.|t6 cx-1
Desviar uma obra por causa de um ninho|Quinze dias. Voaram numa terça. A equipe bateu palmas.|fama8
Escrever um bilhete dentro da parede|"Se você achou isto, desculpe. A gente caprichou."|t5
Trabalhar uma semana à noite por causa do calor|A lua serviu de luz. O morcego, de fiscal.|mov2 t2
Construir um coreto|A banda tocou antes de secar. Há uma pegada de tuba.|cx4 fama6
Demolir uma casa com cuidado, peça por peça|As portas moram hoje em onze casas.|perda-3 fama4
`],
barracao: ["No barracão", `
Contar os martelos|São nove. Ontem eram sete. Alguém devolveu por remorso.|perda-2
Fazer as próprias réguas|{a} mede com o braço. O braço foi aferido.|qual2 t2
Consertar a betoneira com um grampo|Gira para os dois lados, conforme o humor.|perda-2 t2
Comprar ferramentas num leilão|Veio um prumo de latão, centenário, que não erra nem por educação.|qual4 cx-1
Testar três marcas de cimento|Fizeram três cubos e uma marreta decidiu.|qual4
Emprestar ferramentas aos vizinhos|O carrinho de mão voltou com uma avó dentro, dando risada.|fama6
Pintar todos os cabos da mesma cor|Ninguém mais leva o martelo "por engano".|perda-3
Guardar uma pedra de cada obra|A prateleira é a cidade em miniatura, sem prefeito.|fama4 t3
Ensinar a afiar|{c} afiou uma pá. Cortou um tomate com ela.|qual2 t2
Trocar sobra de tinta com outras empreiteiras|Há um quarto na cidade com nove tons de "areia".|perda-2 fama2
Montar um estojo de primeiros socorros|Primeira vítima: quem montou.|qual2 t2
Inventar uma ferramenta|Serve para tirar prego e coçar as costas.|qual3 t3
Pesar os sacos que chegam|Faltava um quilo em cada um. O caminhão voltou, corado.|perda-3
Fazer uma lixeira para cada material|O vidro tem compradores. O gesso, admiradores.|perda-3 fama2
Arrumar o barracão com música|Encontraram uma sanfona. É de quem? Tocou-se assim mesmo.|t5
Fazer um presépio de sobras|São José tem um prego no lugar certo.|fama5
`],
escritorio: ["No escritório da obra", `
Redesenhar uma casa com a família|O menino queria um escorregador. A mãe, uma porta que fechasse.|fama6 mov2
Dizer ao arquiteto que não vai dar|A coluna ficava no meio do chuveiro. Ele riu, pálido.|qual5
Fazer um orçamento por telefone, de olhos fechados|Errou por um tijolo.|mov3 fama2
Aceitar uma obra que três recusaram|O terreno é um barranco, e a casa, um ninho. Está linda.|cx6 qual2 fama3
Ligar para clientes de cinco anos atrás|"A porta range?" "Range." Foram lá.|fama7 mov2
Ensinar um cliente a ler a planta|Descobriu que tinha comprado uma sala sem janela.|fama5 qual1
Prometer um prazo e cumprir|O cliente chamou a imprensa.|fama8
Convidar um engenheiro velho para rever tudo|Bateu na parede com o dedo e disse um número. Era o número.|qual5 cx-1
Estudar como constroem em lugar de terremoto|O prédio da rua Seis agora sabe dançar.|qual5
Fazer uma obra só com mulheres|Terminou antes e ninguém assobiou.|fama8 mov3
Refazer as contas de uma obra perdida|Tinha uma piscina escondida no "diversos".|perda-3
Fotografar cada etapa|O cliente chora na foto da fundação. É a mais feia.|fama4 qual2
Desenhar uma rampa bonita|Ninguém mais usa a escada.|fama7 qual2
Reunir os vizinhos antes do barulho|Ganharam café, horário e um inimigo a menos.|fama6
Receber uma visita da faculdade|Perguntaram da teoria. {b} mostrou o calo.|fama4 t2
Disputar uma obra com uma empresa grande|Ganharam por causa da maquete e de um pão de queijo.|mov5 cx3
`],
almoco: ["Na hora do almoço", `
Fazer um churrasco com a grade da janela|A janela atrasou. O cheiro chegou ao prefeito.|t7
Trocar marmitas por sorteio|{b} pegou a de {c} e entendeu muita coisa.|t6
Convidar as famílias para ver a obra|"Foi você que fez essa parede?" Um menino encostou o rosto nela.|t9 fama3
Contar a pior goteira da vida|Venceu a que caía dentro do piano, no compasso.|t5
Fazer uma pelada entre alvenaria e elétrica|Venceu a elétrica, num curto-circuito da defesa.|t6
Ouvir a rádio inteira sem trocar de estação|Durou até o segundo sertanejo.|t4
Celebrar o aniversário de {a} em cima da laje|O vento apagou as velas antes. Valeu.|t8
Trazer um barbeiro para o canteiro|Doze cabelos, um bigode, uma decepção.|t6 fama2
Escrever cartas com quem está longe de casa|{c} ditou, {b} escreveu, todos opinaram.|t7
Fazer um campeonato de braço de ferro|O almoxarife ganhou de todos. Ninguém conta fora daqui.|t5
Plantar uma mangueira no meio do terreno|O projeto foi mudado para não incomodá-la.|t5 fama4
Chamar um médico para medir a pressão|O mais alto era o mestre, no dia da entrega.|t6 qual1
Ensinar a fazer pão no forno da obra|O cimento e a massa: a mesma paciência.|t6
Fazer a sesta obrigatória na sexta|Um passarinho pousou num capacete. Ninguém se mexeu.|t7
Repartir o prêmio de uma entrega adiantada|Um comprou uma geladeira. A geladeira tem foto.|t9 cx-2
Tocar a sanfona do barracão|A dona apareceu: era a vizinha. Ficou para tocar.|t6 fama3
`],
rua: ["Pela cidade", `
Consertar o telhado da creche num domingo|Acharam onze bolas e uma boneca muito bronzeada.|fama8 cx-1
Construir um ponto de ônibus|Cabem oito, ou quatro e um violoncelo.|fama7
Arrumar as casas de uma rua inteira|Um mutirão, uma panela, uma cor por porta.|fama10 cx-2
Fazer uma ponte para as crianças atravessarem|Tem seis metros. Economiza dois quilômetros de medo.|fama10
Abrir uma porta larga na casa de quem precisa|Passou a cadeira de rodas e passou a vida.|fama9
Reerguer um muro que caiu na escola|As crianças assinaram o cimento. Há um "eu amo a Bia".|fama6
Pintar o asilo|Cada um escolheu a cor do próprio quarto. Um quis listras.|fama8 cx-1
Descobrir quem construiu a casa mais velha|Deixou o nome numa telha. Puseram os de vocês ao lado.|fama5 qual1
Fazer uma torneira pública|Um cachorro foi o primeiro. Depois, o bairro.|fama8
Desentupir a rua antes das chuvas|Saíram uma bicicleta, três sapatos e um manequim. Susto.|fama8
Construir a casa do cachorro da praça|Tem varanda. O dono da padaria tem inveja.|fama5 t2
Erguer o palco da festa|Aguentou a quadrilha e o discurso, que pesa mais.|cx5 fama3
Dar um telhado a quem perdeu|Três dias, vinte pessoas. Ela cozinhou para todos num fogão ao ar livre.|fama11 cx-2
Reformar o cinema antigo|Atrás da tela havia outra tela, menor e mais romântica.|cx6 fama5
Ensinar os moradores a consertar a própria casa|O curso de torneira tem lista de espera.|fama7 mov1
Pôr bancos à sombra em nove ruas|Em cada um, em uma semana, já havia dono.|fama8 cx-1
`]
},
tarefas: `
Pedir que {n} levante a parede mais difícil|Tem uma curva. A curva tem visitantes.|qual5
Pedir que {n} ache o vazamento|Estava no vizinho do vizinho. Encontrou pelo ouvido.|qual4 cx2
Pedir que {n} acalme a vizinha do barulho|Consertou a janela dela. O barulho sumiu.|fama6
Pedir que {n} leia a planta para a equipe|De cabeça para baixo. Fazia mais sentido.|qual3 t2
Pedir que {n} faça a massa perfeita|Provou com o dedo, como cozinheira.|qual4
Pedir que {n} negocie com o depósito|Trouxe desconto e quarenta azulejos órfãos.|cx4 perda-1
Pedir que {n} assente o azulejo do banheiro|Um deles está ao contrário, "para Deus ter o que fazer".|qual3 fama2
Pedir que {n} cuide da segurança|Mandou o cliente voltar para buscar o capacete. O cliente obedeceu.|qual5
Pedir que {n} termine a obra atrasada|Terminou às quatro da manhã. A chave estava embaixo do vaso às seis.|cx4 eu-2 fama3
Pedir que {n} ensine quem está começando|"O tijolo ouve. Fale baixo e bata firme."|t4 hab1
Pedir que {n} refaça sem que o cliente saiba|Dois centímetros. O cliente dormiria mal, se soubesse.|qual5 cx-1
Pedir que {n} suba no telhado mais alto|Mandou lembranças. E uma pipa.|fama3 cx2
Pedir que {n} converse com o arquiteto|Trocaram um sonho por uma coluna.|qual4
Pedir que {n} conte o material|Sobrou um saco, e {n} jurou que não.|perda-3
Pedir que {n} faça o acabamento da cliente exigente|Ela passou o dedo, o lenço e a língua não. Pagou.|cx4 fama2
Pedir que {n} instale a luz da rua do fundo|Quarenta pessoas olhando um poste. Aplaudiram o poste.|fama7
Pedir que {n} proteja a obra da chuva|Dormiu lá, embaixo da lona, com o rádio.|perda-3 eu-1
Pedir que {n} desenhe uma ideia no chão|O giz ficou uma semana. O cliente andou por dentro da casa.|qual2 mov3
Pedir que {n} faça a inauguração|Discurso de oito palavras. Três eram "cuidado com o degrau".|fama5
Pedir que {n} visite obras antigas|Abraçou uma parede. Ninguém perguntou.|fama4 eu6
`,
personas: `
Levanta parede reta de olho|O prumo confirma e fica sem graça.|Bate no tijolo e escuta. Devolve os que mentem.|Tem nas mãos o mapa de quarenta casas.|Quer fazer a própria casa, devagar.|Emprestar as máquinas aos domingos|3|t6 fama3 eu32|A equipe apareceu inteira no primeiro domingo, sem combinar. A cozinha tem duas janelas.
Lê a planta que o papel não mostra|"Aqui a família vai brigar." Mudaram a porta.|Estuda à noite com a régua entre os dentes.|Dormiu numa casa vazia para saber de onde vem o vento.|Quer estudar edificações.|Pagar o curso|6|qual5 hab12 eu20|No primeiro projeto assinado, a letra tremeu. A casa, não.
Conversa com canos|Encosta uma vara no chão e o ouvido na vara.|Achou água para um sítio inteiro com uma forquilha e muita teimosia.|Já tirou de um ralo um anel, um peixe e um pedido de desculpas.|Quer levar água a uma vila seca.|Bancar o poço|7|fama14 eu24|Com quarenta e dois metros, nada. Com quarenta e quatro, gritaram. {n} bebeu do balde.
Assobia no andaime|A rua sabe a hora pela música.|Não olha para baixo: "lá só tem chão".|Plantou um tomateiro no sexto andar, num balde.|Quer cinto e andaime novos para todos.|Comprar tudo novo|8|qual5 t6 eu22|Testou se jogando. O cinto segurou, a rua gritou, {n} terminou o assobio.
Faz o almoço ser o melhor da obra|Sabe quem está mal pelo que deixa no prato.|Leva pimenta no bolso da camisa.|Reparte primeiro para quem carregou mais.|Quer uma cozinha de verdade no canteiro.|Montar uma cozinha que anda|4|t10 fama3 eu22|Vai de obra em obra num reboque azul. O bairro inteiro pergunta para onde vai depois.
Começou carregando balde|Conhece cada degrau do ofício porque subiu todos.|Guarda o primeiro par de botas num prego.|Quando chove, olha para cima e pensa nas casas que fez.|Quer ter a própria equipe.|Dar uma equipe e uma obra|2|mov6 qual3 eu24|A primeira escolha foi um rapaz que carregava balde.
`,
papo: `
Disse que toda casa começa com alguém riscando o chão com o pé.
Contou que passou por uma janela que fez e viu uma criança dormindo do outro lado.
Acha que parede tem memória, e porta, humor.
Perguntou como era a cozinha da casa em que você cresceu. Desenhou no pó.
Diz que o silêncio depois da betoneira é um tipo de domingo.
Nunca mora no que constrói. "Alguém tem que ficar olhando de fora."
`,
sit: `
osso_e|O que a pá achou|A pá bateu em potes e ossos muito antigos. O cliente quer que ninguém saiba.|Parar e chamar o museu|fama10 cx-3|Tinham mil e quatrocentos anos e um cachorro ao lado. O cliente tem hoje uma sala com vista para eles.|Dar uma semana aos estudiosos|fama6 qual1|Trabalharam de noite com lampiões. Levaram quase tudo. Deixaram uma placa.
casa_torta|A casa que inclina|A casa ao lado da obra está rachando. A dona tem oitenta anos e diz que "sempre foi assim".|Escorar e reforçar por conta de vocês|fama9 cx-5|Ela fez um bolo por dia, por quarenta dias. A casa ficou de pé, e a equipe, pesada.|Chamar um engenheiro para saber de quem é a culpa|qual4 fama2|Era de um cano antigo. Dividiram a conta com a prefeitura e o bolo entre todos.
cimento|O cimento barato|Um fornecedor oferece cimento pela metade. O saco é igual. O preço, não.|Quebrar um cubo na frente dele|qual5 fama3|O cubo virou areia. Ele também, quase.|Recusar|qual3|Usaram num viaduto. Vocês mudaram o caminho para casa.
queda|A tábua solta|{c} caiu do segundo andar. A areia estava embaixo. Está rindo, e tremendo.|Parar a obra e refazer toda a proteção|qual5 t9 cx-6|O prazo mudou. A tábua está na parede, com a data.|Hospital, já, e uma semana em casa|t7 cx-1|Um pulso, duas costelas e um medo novo. Voltou com cinto e apelido: Areia.
vereador_e|A creche pela metade|Uma creche está parada há dois anos. O dinheiro sumiu. As mães vêm todo dia olhar.|Terminar pelo preço do material|fama14 cx-6|As mães carregaram tijolo. No primeiro dia, ninguém chorou, só os pedreiros.|Denunciar e terminar com o que sobrar|fama10 qual2|Acharam o dinheiro: era uma casa de praia. Venderam a casa.
herdeira_e|A casa da infância|Uma mulher quer refazer a casa em que nasceu. Só tem uma foto, tremida, e o cheiro.|Ouvir tudo o que ela lembra|fama8 cx5|No fim, ela entrou, parou e disse: "a escada rangia". Fizeram ranger.|Construir pela foto|cx6 qual2|Igualzinha. Ela andou por ela, triste. Faltava alguma coisa, que não era vocês.
predio_e|O prédio de luxo na areia|Uma construtora quer um prédio de vinte andares na praia. O terreno é areia; o prazo, também.|Recusar|qual4 fama5|Outra fez. Tem dezenove andares hoje. Ninguém fala do outro.|Aceitar, com a fundação que for preciso|cx12 qual4 t-3|Desceram trinta metros. Levou o dobro e está lá.
vizinho_e|O galo e a britadeira|O vizinho diz que a britadeira emudeceu o galo dele. Quer indenização.|Parar a britadeira por uma manhã|fama5|O galo cantou às onze. Fuso novo.|Dar outro galo|fama4 cx-1|Agora são dois, em horários opostos. A rua inteira processa o vizinho.
tesouro_e|A lata na parede|Numa reforma, caiu da parede uma lata com dinheiro antigo e uma aliança.|Entregar à dona da casa|fama9 t3|Era da avó, que dizia "o dinheiro está na parede". Achavam que era figura de linguagem.|Procurar de quem era|fama8 qual1|Um rapaz que emigrou. A neta dele chorou em outra língua.
arquiteto|A casa de vidro|Um arquiteto famoso quer uma casa toda de vidro. O cliente quer dormir de pijama velho.|Convencê-lo de uma parede. Uma|qual4 fama5|A revista elogiou a parede. O arquiteto assinou a ideia.|Fazer como está|cx9 fama4|Ganhou prêmio. O cliente se troca na despensa.
greve_e|Os braços cruzados|Os serventes ganham metade e carregam o dobro. Hoje sentaram.|Igualar|t12 cx-6|Na manhã seguinte, as paredes subiram com um zumbido parecido com música.|Negociar em etapas|t5 cx-3|Aceitaram a primeira. Contam os meses numa tábua.
chuva_e|Trinta dias de chuva|Chove há um mês. A obra é um lago. Há um pato.|Trabalhar por dentro e dar aulas|t6 qual3|Seis aprenderam a ler nos trinta dias. O pato assistiu.|Dispensar e pagar metade|cx-3 t-1|Voltaram com o sol. O pato, não.
ponte_e>ponte_e2:5|A ponte do bairro|A prefeitura quer que você faça a ponte com menos ferro do que o projeto pede.|Fazer com o ferro certo e pagar a diferença|qual6 fama5 cx-5|Ninguém soube. As pessoas atravessam, conversando.|Recusar e avisar o jornal|fama9 qual2|Mudaram o secretário, o projeto e, no fim, a ponte. Para melhor.
<ponte_e2|A enchente e a ponte|O rio subiu mais do que em cem anos. Três pontes caíram. A sua, a do bairro, está lá, sozinha, com gente em cima.|Ir até ela com a equipe|t10 fama6|{a} pôs a mão no pilar. "Nem tremeu", disse. Quem tremia era {a}.|Usar para tirar as pessoas do outro lado|fama14|Passaram seiscentas. Alguém contou.
presidio|A obra do presídio|Oferecem a construção de um presídio. É muito dinheiro. O projeto tem celas sem janela.|Só com janelas|fama8 qual3 cx4|Mudaram o desenho. Um preso escreveu: "tem uma árvore".|Recusar|t4 fama4|Fizeram uma escola, por um terço. A escola tem quarenta janelas.
menina_e@1|A menina do capacete|A menina que saiu de capacete no dia da visita volta toda tarde. Quer saber por que o prédio não cai.|Mostrar a fundação|fama7 t4|Desceu, tocou no ferro e ficou séria. "Então o importante é o que não se vê."|Dar tijolos e massa|fama6 t3|Fez um muro de cinquenta centímetros. Está de pé. É a entrada do escritório.
telha_e@1|O telhado da igreja torta|A igreja que o laser mostrou torta quer reforma. O padre não sabe da inclinação.|Contar a ele|fama6 cx4|"Eu também", disse o padre. Deixaram torta e segura.|Endireitar em segredo|cx3 qual5|O sino mudou de nota. Só a organista percebeu e guardou o segredo.
mestre@2|O mestre que não vê bem|O mestre de obras mais antigo está perdendo a vista. Mede com os dedos e não conta a ninguém.|Pôr alguém para ser os olhos dele|t8 qual4|{c} lê, ele decide. Fazem juntos as melhores paredes da cidade.|Pagar a operação|cx-4 t10|Viu a própria obra e apontou onze defeitos, radiante.
bairro_e@3|O bairro que não existe|Duzentas famílias construíram num terreno ocupado. Vem uma ordem para derrubar. Oferecem a obra a vocês.|Recusar e ajudar a regularizar|fama14 cx-2|Três anos de papel. As ruas têm nomes agora. Uma é "Do Pato".|Recusar|fama6 t3|Ninguém na cidade aceitou. A ordem envelheceu e caiu sozinha.
elevador_e@2|O prédio sem elevador|Dona Alzira mora no quinto andar e não desce há três anos. O prédio não tem elevador.|Convencer os moradores e fazer|fama11 cx-3|Na primeira viagem, foi ela, de batom. Ficou na rua até a noite.|Fazer uma cadeira que sobe a escada|fama9 qual3|Tem um motor de portão. Sobe devagar, e ela acena para cada andar.
premio_e@3|O prêmio da casa de barro|A casa de terra ganhou um prêmio internacional. O dono só queria que fosse fresca.|Levar a equipe à cerimônia|t11 cx-3 fama5|Doze pares de sapatos emprestados. O troféu é de vidro; {b} o carregou como se fosse um ovo.|Pôr a placa na casa|fama8 mov3|O dono usa para apoiar a rede.
filho_e@4|O apartamento de {a}|{a} construiu mil apartamentos e paga aluguel. Um deles está vazio, no prédio novo.|Vender em parcelas que caibam|t12 fama4 cx-4|Entrou, bateu na parede e reconheceu: "esta é minha".|Dar um terreno|t11 cx-5|O mutirão levou onze domingos. A cozinha tem cheiro desde o primeiro.
corrupto@4|O viaduto e o envelope|Para ganhar o viaduto, basta um envelope. Todos dão.|Não dar|fama8 qual3|Perderam. Dois anos depois, prenderam os outros quatro. O viaduto caiu no seu colo, em pé.|Não dar e gravar a conversa|fama12 t-1|Foi uma temporada de telefonemas mudos. {b} levava vocês até em casa.
maquina_e@5|A casa impressa|Uma máquina faz uma casa inteira em dois dias, camada por camada. Não usa pedreiros.|Usar nas casas baratas, com a equipe|mov6 qual2 cx-6|A máquina faz as paredes. As janelas da cozinha, quem põe é gente.|Continuar com tijolo|t7 fama3|O tijolo não ficou sabendo de nada.
cem_e@6|A casa número cem|{c} contou: hoje entregam a casa número cem. A família está na calçada, sem coragem de entrar.|Dar a chave ao mais novo|fama7 t6|Tem quatro anos. Abriu, entrou e gritou lá de dentro: "tem eco!"|Entrar juntos|t8 fama5|Comeram o primeiro almoço no chão, com pratos de papel. A parede ouviu tudo.
parede_e@7|O bilhete na parede|Numa reforma, outra empreiteira achou um bilhete de vocês dentro de uma parede e trouxe.|Escrever outro e mandar de volta|t7 fama5|A outra empreiteira pôs o dela também. A parede está ficando cheia.|Emoldurar|t6 qual2|"A gente caprichou." É a frase da camisa nova.
`
}));
