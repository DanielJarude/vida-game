/** VIDA 74 · Laticínio: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('laticinio', {
lugares: `
plataforma|A plataforma do leite|fora barril barril caminhao +tanque +balanca +vaca
queijaria|A queijaria|tanque queijos mesao +tanque +queijos +balanca +luz
cura|A sala de cura|queijos estante queijos +queijos +relogio +estante +cofre
lab|O laboratório|microscopio bancada geladeira +computador +luz +balanca +lousa
pasto|O pasto e a loja|fora vaca arvore casinha +vaca +barraca +trator +horta
`,
papeis: ["queijaria", "coleta do leite", "embalagem e entrega"],
treino: "Cura|Pasteurização|Coalho|Higiene|Prova|Iogurte|Manteiga|Coleta|Câmara fria|Laboratório|Receitas antigas|Vender queijo",
obras: `
plataforma|A plataforma|sombra||Fazer sombra na plataforma|4|O leite parou de chegar com calor e o motorista, com raiva.|qual4 t3
plataforma|A plataforma|tanque|sombra|Comprar um tanque frio|16|O leite dorme a quatro graus e acorda de bom humor.|perda-5 qual4
plataforma|A plataforma|teste|sombra|Testar cada latão na chegada|3|O latão doze tinha água, um sapo e uma desculpa.|qual6
plataforma|A coleta|rota||Refazer a rota da coleta|1|Dona Cida, do fim da linha, passou a ser do começo.|perda-4 fama4
plataforma|A coleta|caminhao|rota|Comprar um caminhão-tanque|24|Tem uma vaca pintada na frente. As de verdade desconfiam.|perda-4 mov5
queijaria|O queijo|forma||Trocar as formas|5|Os queijos redondos eram, na verdade, ovais.|qual4
queijaria|O queijo|cobre|forma|Voltar ao tacho de cobre|14|O queijo agradeceu com furinhos.|qual6 fama3
queijaria|O queijo|agua|forma|Tratar a água da salmoura|6|Mudou o gosto da casca. Os velhos notaram antes do aparelho.|qual5
queijaria|Os outros|iog||Fazer iogurte|9|O de jabuticaba manchou uma geração.|renda8 mov4
queijaria|Os outros|manteiga|iog|Bater manteiga|6|{a} tem o braço direito maior que o esquerdo e se orgulha.|renda6 qual2
queijaria|Os outros|doce|manteiga|Fazer doce de leite|7|O tacho exige conversa, senão empelota.|renda8 mov4
cura|A cura|madeira||Pôr prateleiras de madeira|4|A madeira tem moradores invisíveis que entendem de queijo.|qual5
cura|A cura|porao|madeira|Cavar um porão de cura|18|Lá embaixo é sempre maio.|qual6 fama3
cura|A cura|longa|porao|Curar por dois anos|8|Cortaram o primeiro com serrote. Ninguém falou até engolir.|renda9 fama5
cura|A cura|mofo|porao|Criar um queijo azul|7|Os primeiros vinte foram para o porco. O porco ficou exigente.|renda7 mov3
lab|O laboratório|mic||Comprar um microscópio melhor|8|{b} deu nome às bactérias boas. As ruins têm número.|qual5
lab|O laboratório|fermento|mic|Criar o próprio fermento|10|Vem da primeira leva da casa. Chama-se Bisavó.|qual7 perda-2
lab|O laboratório|sem|mic|Fazer leite sem lactose|13|Um senhor tomou o primeiro copo em trinta anos e ficou olhando o copo.|renda9 mov5
lab|A limpeza|bota||Lavar botas na entrada|1|Até o presidente da câmara tirou a dele. Meia furada.|qual5
lab|A limpeza|vapor|bota|Limpar tudo a vapor|11|Dá para fazer uma cirurgia no chão. Preferem queijo.|qual6 perda-2
pasto|Os produtores|preco||Pagar melhor pelo leite melhor|3|As vacas passaram a ouvir música. Ideia dos donos, não nossa.|qual6 fama6
pasto|Os produtores|vet|preco|Mandar um veterinário às fazendas|7|Atendeu quarenta vacas, um parto e um dono com dor nas costas.|qual6 fama6
pasto|Os produtores|luz|vet|Levar ordenhadeiras aos pequenos|15|Dona Cida dorme até as cinco. "Que luxo", diz.|perda-3 fama8
pasto|A loja|loja||Abrir uma loja na estrada|8|A placa diz "queijo a 200 m". As pessoas freiam em cinquenta.|renda8 mov5
pasto|A loja|visita|loja|Mostrar a fábrica por um vidro|7|Um menino perguntou onde se coloca a vaca.|fama6 mov4
pasto|A loja|soro|loja|Dar o soro aos criadores de porco|1|Os porcos fazem festa às terças e quintas.|fama6 perda-3
pasto|A loja|pizza|loja|Vender às pizzarias|6|Estica quarenta centímetros. {c} mediu, comeu e anotou.|renda9 mov4
`,
ano: {
plataforma: ["Na plataforma", `
Chegar antes do primeiro caminhão|Às quatro e meia, a neblina também tem cheiro de leite.|t4 qual2
Receber o leite de um sítio novo|Um só latão, com um pano bordado em cima.|fama7
Recusar leite de vaca doente e ajudar a vaca|Ela sarou, o dono chorou, o leite voltou.|fama8 qual4
Andar uma semana na rota da coleta|Onze porteiras, nove cafés, um cachorro que não perdoa.|t5 fama5
Descobrir quem põe água no leite|Era o filho do dono, para o pai trabalhar menos. Resolveram de outro jeito.|qual5 fama4
Salvar o leite numa pane|Fizeram trezentos queijos em uma noite, com café e desespero.|perda-6 t3
Pesar o leite da vaca campeã|Quarenta e um litros. Pediu silêncio.|fama5 mov2
Dar latões novos a todos|Os velhos viraram vasos. O vale floresceu de lata.|qual4 cx-1 fama5
Buscar leite de barco durante a cheia|{c} remou com oitenta litros e nenhuma dúvida.|fama8 perda-2
Provar o leite de cada pasto|O do morro tem gosto de flor; o da baixada, de sono.|qual5
Contar por que o leite vale mais na seca|Os meninos fizeram a conta e pediram aumento de mesada.|fama5
Atender o caminhão que quebrou|A oficina fez fila, os vizinhos trouxeram gelo.|perda-4 fama3
Fazer festa para o motorista da linha|Trinta anos, um milhão de quilômetros, nenhum litro derramado. Um copo, talvez.|t7
Fechar a conta com cada produtor, olho no olho|Seu Raul não sabia que podia perguntar. Perguntou tudo.|fama8
Separar o leite das vacas que comem só capim|Fica amarelo, com raiva de quem inventou a margarina.|qual6
Fazer um concurso de ordenha|Ganhou uma dentista. Pulso.|mov4 fama4
`],
queijaria: ["Na queijaria", `
Virar quatrocentos queijos à mão|Na volta, os primeiros já pediam de novo.|qual5 t1
Fazer o queijo da avó de alguém|Ela veio, provou, disse "falta raiva". Bateram mais.|qual6 fama4
Errar uma leva e gostar|Ficou com casca laranja. É o mais vendido da estação.|mov6 qual2
Fazer um queijo do tamanho de uma roda de trator|Rolou. Foi alcançado na praça, por voluntários.|fama7 mov4
Pôr ervas do pasto na massa|Tem gosto de vaca feliz andando.|qual5
Trocar o sal|Era o sal, o problema de setembro. Sempre é o sal.|qual6
Fazer requeijão com quem nunca fez|Queimaram dois dedos e uma certeza.|t5 mov2
Descobrir a temperatura ideal com o cotovelo|O termômetro concordou com o cotovelo de {b}.|qual5
Ensinar freiras a fazer queijo|Hoje concorrem. Têm uma vantagem lá em cima.|fama6
Fazer queijo em silêncio, à noite|Ouve-se o soro pingar. É como chuva que alimenta.|qual4 t3
Defumar com casca de laranja|O bairro acordou com fome.|mov5
Fazer um queijinho para cada criança da escola|Tem a inicial de cada uma. Houve trocas no recreio.|fama8
Receber um queijeiro de longe|Não falavam a mesma língua. Apontavam, provavam, riam.|qual5 fama3
Usar o leite da manhã e o da noite, separados|O da noite tem sonho. Ficou no rótulo.|mov4 qual4
Amassar com os pés, como antigamente? Não|{a} já tinha tirado a bota.|t5
Cortar a coalhada com cordas de harpa|A harpista cobrou em ricota.|qual4 fama4
`],
cura: ["Na sala de cura", `
Bater em cada queijo com um martelinho|Um deles respondeu oco. Tinha um segredo e um buraco.|qual6
Perder um queijo e achá-lo três anos depois|Vale agora mais que a prateleira.|cx5 fama4
Escovar as cascas|{c} conversa enquanto escova. Dizem que amadurecem melhor informados.|qual5
Dar um queijo para cada nascimento na cidade|Abrem quando a criança faz quinze anos. É forte como ela.|fama10 cx-1
Fazer uma degustação às escuras|Um casal deu as mãos. Com outras pessoas. Foi esclarecedor.|mov5 fama3
Escutar música clássica com os queijos|Os do Bach estão mais regulares. Os da sanfona, mais felizes.|qual4 mov2
Vender um queijo de dez anos em leilão|O comprador dorme com ele no quarto.|cx8 fama4
Expulsar um fungo invasor|Lutaram três semanas. Assinaram paz com vinagre.|perda-4 qual3
Embrulhar em folha de bananeira|Ganhou um gosto de quintal.|qual4 mov3
Ensinar a cheirar antes de julgar|A turma recuou, depois avançou, e enfim repetiu.|fama6 mov2
Contar as prateleiras no escuro, na falta de luz|A sala de cura nem percebeu. É a vantagem de ser um porão.|perda-3
Trocar um queijo por um retrato|{b} posou com um gouda. Os dois estão com boa cara.|fama5
Achar o canto exato de cada tipo|O azul gosta do fundo, longe das conversas.|qual5
Fazer a primeira prova da estação com toda a equipe|Um pedaço cada, em pé, olhando para o chão.|t6 qual3
Escrever a data e o tempo que fazia em cada um|"14 de maio, chuva fina, {a} de bom humor."|fama6 mov2
Guardar um queijo para o centenário|Alguém vai ter muita fome e muita coragem.|fama5 t3
`],
lab: ["No laboratório", `
Descobrir por que o iogurte de quinta é melhor|Às quartas, lavam o corredor. O iogurte gosta de paz.|qual6
Criar um iogurte com fruta do cerrado|O cajuzinho entrou para a história e para as camisas.|mov6 fama3
Achar uma bactéria boa que ninguém conhecia|Morava numa colher de pau de 1920.|qual6 fama5
Fazer testes às cegas com a equipe do almoço|O cozinheiro acertou todos e pediu demissão do anonimato.|qual4 t3
Contar quanto dura um queijo fora da geladeira|Durou menos do que devia: comeram a amostra.|qual4 t3
Tirar um ingrediente que ninguém sabe pronunciar|Ficou igual. O nome fez falta só no rótulo.|qual6 fama5
Ensinar crianças a ver o invisível|"São tantos!" "E todos trabalham aqui."|fama7
Medir a gordura de cada raça|As de Dona Cida lideram, sem fazer regime.|qual5
Preparar tudo para uma auditoria estrangeira|O inspetor procurou por seis horas e saiu com um queijo embaixo do braço, pago.|qual6 mov3
Fazer leite para um hospital de bebês|Cada garrafa tem três assinaturas.|fama11 qual2
Transformar o soro em bebida|Tem gosto de limonada que estudou.|perda-5 renda3
Provar o que passou da data|Por ciência. {b} está bem.|qual4 t2
Guardar a Bisavó em três geladeiras|Uma delas na casa de {c}, ao lado da mostarda.|qual5
Fazer um queijo sem leite, por curiosidade|Aprenderam a respeitar o leite.|qual3 t4
Comparar o leite de ontem com o de cem anos atrás|Havia uma garrafa lacrada num museu. Ninguém quis provar. {a} quis.|fama5 qual3
Criar uma manteiga que não endurece|Passa no pão como uma boa notícia.|mov6
`],
pasto: ["No pasto e na loja", `
Fazer um piquenique entre as vacas|Uma delas comeu a toalha. A xadrez, a boa.|t6 fama4
Dar nome à bezerra nova por votação|"Mozarela" venceu "Dona Márcia" por um voto. Dona Márcia recorreu.|mov5 fama4
Trazer a cidade para ver a ordenha|Um advogado tirou meio litro e pôs no currículo.|fama6 mov4
Fazer uma feira de queijos do estado|Trinta produtores e uma vaca convidada.|mov6 fama5
Dar o café da manhã do bairro|Pão, manteiga e nenhuma conversa difícil.|fama8 cx-1
Levar queijo à montanha a pé, como antes|Chegaram com fome. O queijo, com menos.|fama5 t4
Ajudar num parto difícil no meio da noite|Vieram dois. O dono deu a um deles o nome de {b}.|fama8
Trocar receitas com as freguesas|A do bolo de queijo da Zenaide mudou a economia local.|mov5 fama3
Fazer um rótulo com a vaca certa|A Estrela posou. A Lua não perdoou.|mov4 t3
Vender ricota ainda morna|A fila cheira antes de ver.|mov5 cx3
Plantar flores no pasto|O leite de outubro saiu com perfume e o preço, também.|qual5 fama4
Fazer sorvete na praça com gelo e sal|Quarenta crianças giraram a manivela. Quarenta e uma tomaram.|fama8
Levar as vacas ao pasto novo, todas juntas|Correram. Vacas correm, quando importa.|t6 qual3
Visitar o produtor que quer desistir|Ficaram para a ordenha da tarde. Ele também ficou.|fama8 perda-1
Montar uma tábua com nome de cada fazenda|A de Seu Raul acaba primeiro. Ele finge que passa por acaso.|mov4 fama5
Entregar queijo no Natal a cada casa da linha|Em cada porteira, um "entra". Levaram dois dias.|fama8 t4
`]
},
tarefas: `
Pedir que {n} vire os queijos do porão|Virou e contou uma história a cada fileira.|qual5
Pedir que {n} convença a Estrela a posar de novo|Levou milho e elogios.|mov4 t2
Pedir que {n} ache o motivo do amargor|Uma erva só, num pasto só.|qual6
Pedir que {n} dirija a coleta da madrugada|Voltou com o leite, a lua e um pão quente da Dona Cida.|perda-3 fama3
Pedir que {n} corte o queijo de dois anos|Usou serrote, fé e um avental antigo.|cx4 fama3
Pedir que {n} faça um iogurte novo|Café. Metade da fábrica não dormiu e aprovou.|mov5
Pedir que {n} negocie com a rede de mercados|Levou uma tábua. Ninguém lembra do preço, mas foi bom.|cx7 mov2
Pedir que {n} cuide da Bisavó no feriado|Mandou notícias de seis em seis horas.|qual5
Pedir que {n} atenda a loja no domingo|Vendeu tudo, inclusive o queijo de enfeite.|cx5
Pedir que {n} ensine a turma a mexer o tacho|"Em oito. Não em zero."|qual4 t2
Pedir que {n} fale com quem reclamou do cheiro|"É o azul, senhora." "É o meu marido", corrigiu ela.|fama5 t3
Pedir que {n} meça tudo duas vezes|A segunda corrigiu a primeira e salvou uma leva.|qual6
Pedir que {n} escreva o cartaz da estrada|"Queijo. Você sabe que quer."|mov5
Pedir que {n} lave o teto|Achou uma ricota. De quando? De quem? Como?|qual4 t3
Pedir que {n} pinte a vaca do caminhão|Saiu com cílios. A cidade a cumprimenta.|mov3 fama3
Pedir que {n} acompanhe o veterinário|Aprendeu a dizer "calma" com a mão.|hab2 qual3
Pedir que {n} faça a manteiga da festa|Em forma de cisne. Ninguém teve coragem, até o tio.|fama5 qual2
Pedir que {n} explique a cura às crianças|"É esperar com jeito."|fama6
Pedir que {n} conte o estoque do porão|Demorou. Saiu mastigando.|perda-2 t2
Pedir que {n} passe um dia no pasto|Deitou, olhou as nuvens. Uma vaca deitou perto.|eu9
`,
personas: `
Conhece o ponto pelo barulho|Bate na massa com dois dedos e ouve um "sim".|Mãos sempre frias, ótimas para queijo, péssimas para bom-dia.|Já salvou uma leva de olhos fechados, com febre.|Quer recriar um queijo que ninguém faz mais.|Dar leite, tempo e o porão|5|qual6 fama8 eu24|Na nona tentativa, uma senhora de noventa e dois anos provou e disse o nome do irmão que o fazia.
Dirige a coleta desde sempre|Buzina de um jeito diferente em cada porteira.|Leva remédios, cartas e fofocas, nessa ordem.|Uma vez esperou, com oitocentos litros, uma bezerra nascer.|Quer que as fazendas do fim da estrada tenham luz.|Bancar os postes com a prefeitura|7|fama13 perda-3 eu22|Acenderam numa terça. Da estrada, à noite, {n} contou nove janelas novas.
Trata bactéria pelo nome|"Hoje a Bisavó está preguiçosa."|Usa jaleco até no churrasco.|Anota sonhos e temperaturas no mesmo caderno.|Quer estudar com os franceses.|Pagar seis meses fora|8|qual8 eu22|Voltou com sotaque e uma bactéria chamada Colette. A Bisavó estranhou uma semana; hoje trabalham juntas.
Vende queijo contando de onde veio|"Essa vaca dorme virada para a serra."|Corta sempre um pouco a mais.|Sabe com que fruta, com que vinho e com que mágoa combina cada um.|Quer levar os queijos à capital.|Montar uma loja lá|11|renda9 mov5 eu20|No primeiro dia, uma saudosa do interior ficou uma hora cheirando a vitrine. Levou um pão inteiro de lembrança.
Limpa como quem defende um castelo|Nenhum germe tem coragem.|Faz as botas brilharem no meio do soro.|Já expulsou um ministro sem touca.|Quer uma lavanderia e chuveiros quentes para todos.|Construir|6|t10 qual5 eu22|Na primeira noite de inverno, ouviu-se cantoria no vapor. Três vozes e um falsete.
Cresceu entre as vacas da casa vizinha|Sabe quando vai chover pelo jeito como elas deitam.|Fala pouco com gente, muito com a Estrela.|Tem uma cicatriz em forma de casco e nenhum rancor.|Quer salvar uma raça antiga que está sumindo.|Comprar as últimas seis|9|qual5 fama10 eu24|Dão pouco leite, e que leite. Já são dezenove. {n} chama todas para dentro cantando a mesma música sem letra.
`,
papo: `
Disse que o queijo é leite que criou coragem.
Contou que não consegue passar por uma vaca sem dar bom-dia.
Acha que tudo o que presta demora, menos a manteiga.
Perguntou o que você guardaria num porão por dois anos.
Falou de um queijo que chorou. "É uma lágrima mesmo, chama-se assim. É elogio."
Diz que de madrugada a fábrica inteira respira pela boca.
`,
sit: `
contam|A leva suspeita|Um teste diz que uma leva inteira pode estar contaminada. Metade já foi vendida. Ninguém adoeceu, ainda.|Recolher tudo e avisar no rádio|fama11 qual5 cx-7|Bateram em trezentas portas. Um teste depois, confirmou-se. Nenhuma criança ficou doente.|Refazer o teste em uma hora|qual4 t-2|Confirmou-se. A hora custou caro no estômago de {b}. Recolheram correndo.
crianca_la|A vaca da Dona Cida|A única vaca boa de Dona Cida morreu. Sem ela, acaba o latão com o pano bordado.|Dar uma bezerra|fama10 cx-2|Chama-se "Troco". O pano bordado agora tem uma vaca também.|Fazer uma vaquinha, no sentido certo|fama9|Todos os produtores da linha puseram uma nota. Sobrou para a corda e o sino.
queijo_e|O queijo proibido|O queijo de leite cru, feito há três séculos na região, é proibido fora daqui. Um fiscal está na porta.|Mostrar a cura e os testes|qual6 fama8|Ficou um mês. O relatório dele mudou a lei. O último parágrafo é uma receita.|Fazer uma marcha com os queijeiros|fama11 t4|Mil pessoas e um queijo de oitenta quilos num andor.
gigante_la|O leite da multinacional|Uma gigante passou a pagar mais aos produtores. É para quebrar vocês; depois baixa. Todos sabem. Ainda assim.|Igualar por seis meses|fama9 cx-4|No quinto mês, baixaram. A linha inteira já estava de volta, um tanto sem graça.|Chamar todos e dizer a verdade|fama8 t3|Três foram. Voltaram em abril, com latões e sem piadas.
derrama_la|O dia do leite derramado|O preço caiu tanto que os produtores vão derramar o leite na estrada, em protesto.|Comprar e fazer queijo para doar|fama13 cx-5|Seis mil queijos em asilos, creches e presídios. A estrada ficou seca.|Ir à estrada com eles|fama8 t4|Derramaram um latão só, devagar. Um cachorro resolveu a questão ecológica.
gelo_la|A câmara parou|A câmara fria quebrou às nove da noite de um sábado de janeiro. Há doze toneladas lá dentro.|Abrir a loja e chamar a cidade|fama9 perda-2 mov4|Vendeu-se queijo até as três, à luz de faróis. Virou festa anual, sem a pane.|Levar tudo às geladeiras dos vizinhos|fama9 t4|Duzentas geladeiras. Voltou quase tudo. "Quase" foi muito elogiado.
premio_la|O concurso em Paris|O seu queijo está na final de um concurso na França. Tem que chegar em 48 horas, a oito graus.|Mandar {c} com ele no colo|fama12 cx-2 t3|{c} passou a alfândega dizendo que era um travesseiro. Ganharam o ouro e uma multa.|Mandar por uma transportadora|fama6 cx-2|Prata. O júri notou "um leve sabor de aeroporto".
rato_la|Os furos misteriosos|Alguém anda comendo os queijos do porão. Só os bons. E corta com faca.|Deixar um bilhete e um garfo|fama4 t5|Era o vigia. Explicou, com lágrimas e vocabulário, o defeito de cada um. Virou provador.|Trocar a fechadura|perda-4 t-1|Cessou. O vigia emagreceu e mudou de olhar.
menina_la>menina_la2:5|A menina dos potes|Uma menina devolve os potes de iogurte lavados, toda sexta. Diz que é para "não faltar para os outros".|Fazer disso uma campanha|fama9 perda-3|Voltam nove mil potes por mês. O dela vem sempre com uma flor dentro.|Dar um queijo a ela|fama7|Dividiu em onze pedaços iguais na escola, com régua.
<menina_la2|A dona dos potes|A menina dos potes tem um projeto: embalagem feita do próprio soro, que se dissolve na água.|Bancar o projeto|fama13 qual3 cx-5|O primeiro pote sumiu na pia, diante de todos. Ela sorriu exatamente como às sextas.|Emprestar o laboratório|qual5 fama8|{b} e ela brigam por temperaturas. A Bisavó decide.
vegano|O protesto à porta|Um grupo pinta "libertem as vacas" no muro. Um deles está de vaca.|Convidar para conhecer o pasto|fama8|Passaram o dia. Continuam contra. A Estrela lambeu a fantasia inteira.|Pôr leite de aveia na linha|mov6 cx-3|Vende bem. As vacas não foram informadas.
seca_la|O pasto virou poeira|O capim secou. As vacas deram metade do leite e olham para a gente.|Trazer ração de longe para todos|fama12 cx-6|Quarenta caminhões. A chuva veio atrás do último, atrasada e sem se explicar.|Fazer menos, e curar mais|qual6 fama4 cx-1|O queijo da seca é escuro e intenso. Fala-se dele em voz baixa.
receita_la|O caderno de Zulmira|Acharam o caderno da fundadora do primeiro laticínio do vale. Falta a última página: a do melhor queijo.|Perguntar às famílias|fama8 qual4|Sete versões da mesma página. Fizeram as sete. A quinta fez {a} sentar.|Tentar completar no laboratório|qual6 fama3|{b} chegou perto. "Falta um erro", disse. Acharam o erro.
bebe_la|A fórmula que falta|Falta leite especial para bebês no país inteiro. Um hospital pergunta se vocês conseguem fazer.|Parar tudo e tentar|fama14 qual4 cx-5|Dezenove dias. As garrafas foram de helicóptero. Um pai mandou uma foto de seis quilos.|Ceder o laboratório a quem sabe|fama11 cx-2|Trabalharam lado a lado. A touca de um dos médicos era um coador.
greve_la|O horário das vacas|A equipe quer folga aos domingos. As vacas não aderem.|Revezar e pagar em dobro|t9 cx-4|Quem trabalha no domingo escolhe o queijo da semana. Há conspirações.|Fazer aos domingos só o queijo que se faz sozinho|t8 mov-1|"Queijo de Domingo": coalha enquanto a equipe almoça em casa.
modelo_la@1|A vaca famosa|A Estrela virou celebridade: há camisetas, um programa de rádio quer entrevistá-la.|Deixar, com a Lua ao lado|mov8 fama5|A Lua mugiu mais alto. Têm agora carreiras separadas.|Protegê-la da fama|fama7 qual3|Pasta em paz. As camisetas pagam o veterinário do vale.
fogo_la@1|O curto na câmara|Um incêndio à noite. O porão está intacto, mas cheio de fumaça.|Vender como queijo defumado, dizendo por quê|fama9 cx6|"Lote do Incêndio." Perguntam quando haverá outro. Não haverá.|Jogar fora e recomeçar|qual5 cx-8 t4|A Bisavó estava na geladeira de {c}, ao lado da mostarda. Recomeçaram dela.
robo_la@3|O robô da ordenha|Um robô ordenha sozinho; as vacas entram quando querem. Custa o preço de uma estrada.|Comprar para a cooperativa usar em comum|perda-5 cx-9 fama6|As vacas gostaram. Uma vai lá só para ser escovada.|Deixar a ordenha com as pessoas|fama5 t5|Seu Raul diz que é a hora em que resolve tudo na vida.
barato_la@2|O queijo que não é queijo|As pizzarias querem um "tipo queijo", feito de amido e óleo. É metade do preço.|Recusar|qual5 fama5 cx-2|Um pizzaiolo voltou em três meses: "os clientes mastigavam olhando para mim".|Fazer um queijo simples e barato|mov7 qual2|É queijo. Só não tem ambições.
selo_la@2|O nome do vale|Uma fábrica de longe vende "Queijo do Vale" sem nunca ter vindo ao vale.|Ir à justiça com os produtores|fama11 cx-3|O juiz pediu para provar os dois. Fez-se silêncio. "Este", disse. Era o de vocês.|Convidá-los a vir|fama7 mov2|Vieram, viram, compraram terra, mudaram de vida. O dono ordenha mal, com alegria.
velho_la@3|O motorista da linha|O motorista da coleta foi reprovado no exame de vista. Fez a linha por trinta e quatro anos.|Pô-lo ao lado do novo, para ensinar|t9 fama5|"Aqui buzina curto. Aqui, longo. Aqui, desce e abraça."|Dar o caminhão velho a ele|t7 fama7 cx-2|Está no quintal, com flores na carroceria. Às cinco da manhã, ele se senta ao volante e ouve o rádio.
turismo_la@4|O queijo do cinema|Um filme mostrou o seu queijo por quatro segundos. Agora há três quilômetros de carros na estrada.|Pedir ajuda ao vale inteiro|mov9 fama8|Cada fazenda abriu a porteira e a mesa. Dona Cida vende panos bordados para a Suíça.|Limitar a duzentos por dia|qual5 fama5|Quem consegue entrar fala do assunto por anos, um pouco insuportável.
quinze@5|O primeiro queijo de quinze anos|Está na hora de abrir o primeiro queijo dado a um nascimento. A menina, hoje com quinze, veio com a família.|Deixar que ela corte|fama11|Fez careta, engoliu, pegou outro pedaço. "É forte." "Você também."|Abrir na praça|fama9 mov4|Havia outras quarenta famílias esperando a sua vez, com datas marcadas.
bisavo_la@6|A Bisavó está morrendo|O fermento da casa perdeu a força. Sem ela, o queijo é só um queijo.|Procurar em quem levou um pouco dela|qual7 fama6|Uma padeira a mantinha viva no pão, há anos, sem saber de quem era neta.|Começar outra|qual4 t3|Chama-se Bisneta. É temperamental, ainda não sabe quem é.
fim_la@7|A última vaca de Seu Raul|Seu Raul vai parar. Vendeu tudo, menos uma vaca, que ninguém quer porque é velha.|Trazê-la para o pasto da fábrica|fama9 t4|Ele vem às tardes. Não ordenha. Os dois ficam ali.|Aposentar os dois com uma festa|fama8 t5|Ele discursou. Ela mugiu no momento exato. Foi o melhor discurso dos dois.
clima_la@1|A noite do granizo|O granizo furou o telhado sobre a queijaria, cheia. Caem pedras de gelo na coalhada.|Cobrir com as próprias costas e lonas|t7 perda-3|{a} levou vinte e duas pedradas e um queijo com o seu nome.|Tirar a massa às pressas|qual4 perda-1 t2|Tornou-se um queijo fresco, muito fresco. Chamaram-no "Nuvem".
`
}));
