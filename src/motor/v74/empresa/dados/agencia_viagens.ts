/** VIDA 74 · Agência de viagens: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('agencia_viagens', {
lugares: `
balcao|Atendimento|escrivaninha cadeiras globo +escrivaninha +sofa +luz +vaso
roteiros|Mesa dos roteiros|mapa mesao livros +globo +computador +relogio +estante
mundo|Parede do mundo|estante quadro globo +estatua +retrato +prateleirinha +radio
malas|Malas e partida|malas balcao balanca +malas +relogio +cones +arquivo
rua|A frente|fachada poste onibus +banco +carro +arvore +barraca
`,
papeis: ["roteiros", "vendas", "guia"],
treino: "Línguas|Geografia|Vistos e papéis|Roteiros|Negociar hotéis|Emergência longe de casa|Guiar grupos|Vender sonho|História|Fotografia|Orçamento apertado|Escutar o cliente",
obras: `
balcao|O atendimento|mesa||Trocar o balcão por mesas redondas|4|Ninguém sonha em pé.|mov4 fama2
balcao|O atendimento|sofa|mesa|Pôr um sofá e chá de outro país|3|O chá de março era salgado. Alguém comprou a passagem por causa dele.|fama4
balcao|O atendimento|noite|mesa|Atender depois do trabalho|3|Entre as seis e as oito, vende-se fuga.|mov5
balcao|As línguas|curso||Ensinar o básico antes da viagem|4|"Onde fica o banheiro" em sete línguas. É o que mais usam.|qual4 fama3
balcao|As línguas|cartao|curso|Fazer cartões com desenhos para apontar|2|Um cliente pediu uma galinha e ganhou uma viva. Melhoraram o desenho.|qual3 fama4
roteiros|Os roteiros|proprios||Criar roteiros próprios|6|Um deles inclui "sentar e não fazer nada, das 15h às 17h".|qual4 mov3
roteiros|Os roteiros|barato|proprios|Fazer viagens para quem tem pouco|3|Descobriram o mar a duas horas daqui, com farofa e dignidade.|mov6 fama5
roteiros|Os roteiros|luxo|proprios|Fazer uma linha de luxo|9|Um cliente pediu "algo que os outros não saibam". Mandaram pescar.|renda7 cx2
roteiros|Os roteiros|idoso|proprios|Fazer viagens sem pressa|4|Param a cada quarenta minutos. Veem o que os outros atropelam.|mov4 fama5
roteiros|Os contatos|amigos||Ter uma pessoa de confiança em cada cidade|7|Em Lisboa é a Fátima. Ela já resolveu um dente, um noivo e uma mala.|qual6
roteiros|Os contatos|hotel|amigos|Dormir antes nos hotéis que vendem|6|Riscaram onze. Um deles cobrava pela vista e não tinha janela.|qual5 fama3
mundo|A parede|fotos||Encher a parede com fotos dos clientes|1|Tem trezentos sorrisos e um dedo na frente da torre.|fama5 mov2
mundo|A parede|areia|fotos|Juntar areia de cada praia|1|São noventa vidrinhos. Só um é preto; as crianças querem esse.|fama4
mundo|A parede|livro|fotos|Pedir um relato de quem volta|1|"Chorei no trem." É o conselho mais lido.|fama5 qual2
mundo|A estante|biblio||Montar uma biblioteca de viagens|4|Voltam com carimbos nas margens e ingressos no meio.|qual3 fama2
mundo|A estante|paises|biblio|Fazer noites de um país por mês|3|Na da Grécia, quebraram os pratos do vizinho.|mov4 fama4
malas|As malas|balanca||Pôr uma balança para malas|1|"Vinte e nove quilos para um fim de semana." Tiraram o ferro de passar.|qual2 fama2
malas|As malas|kit|balanca|Dar um kit de viagem|3|Tem adaptador, agulha, chocolate e o telefone de {a}.|fama5 mov2
malas|A partida|onibus||Ter um ônibus para os passeios|15|Pintaram uma baleia. A baleia já foi à serra.|renda7 mov3
malas|A partida|plantao|kit|Manter um telefone de socorro dia e noite|5|Às três da manhã, alguém perdeu o passaporte e a calma. Acharam a calma primeiro.|fama8 qual4
malas|A partida|criancas|kit|Fazer uma mochila para crianças|3|Leva um mapa com um tesouro. O tesouro é a sobremesa do terceiro dia.|fama4 mov3
rua|A frente|vitrine||Fazer uma vitrine que muda com as estações|4|Em julho, nevou. Um senhor entrou de luvas.|mov4
rua|A frente|relogios|vitrine|Pôr relógios de cinco cidades|2|O de Tóquio está sempre com pressa. O de Salvador, nem tanto.|fama4
rua|A frente|banco|vitrine|Pôr um banco com vista para a vitrine|1|Um casal senta ali toda sexta e "viaja" antes do jantar.|fama5
rua|A excursão|guias||Formar guias da cidade|6|Descobriram que moravam num lugar interessante.|renda5 fama4
rua|A excursão|escolas|guias|Fazer excursões de escola|5|Quarenta crianças, um museu e uma múmia muito observada.|renda5 mov2
`,
ano: {
balcao: ["No atendimento", `
Vender uma viagem de olhos fechados|O cliente abriu os olhos em Belém. Ficou onze dias.|cx5 fama4
Perguntar "do que você quer descansar?"|Metade mudou de destino. Um mudou de emprego.|fama6 qual1
Montar a lua de mel de dois que têm medo de avião|Foram de trem, em nove dias. Chamam de "a viagem do trem".|fama5 cx2
Fazer uma feira de fim de estação|Venderam praia em agosto. Choveu. Adoraram os livros.|cx7
Oferecer uma viagem a quem nunca saiu do bairro|Dona Alba viu neve, pegou um pouco e perguntou onde guardar.|fama9 cx-1
Fazer um clube de poupança para viajar|Cada um põe um pouco por mês. Já há brigas alegres sobre o destino.|mov6 fama3
Ajudar alguém a voltar para a terra natal|Quarenta anos depois, a padaria ainda era na esquina.|fama8
Aceitar pedidos impossíveis por um mês|"Um lugar sem vento." Acharam. É dentro de uma caverna.|fama5 cx2
Vender a pior viagem do ano, com desconto e verdade|Tem dois ônibus, uma balsa e uma vista que ninguém esquece.|mov4 fama4
Reunir pessoas que viajariam sem companhia|Doze foram. Onze voltaram amigos. O décimo segundo ficou.|mov5 fama4
Planejar viagens de um dia|A cachoeira a quarenta quilômetros não sabia que era destino.|mov4 cx2
Fazer orçamento com quem tem moedas num pote|Contaram na mesa. Deu para o mar e um sorvete.|fama7
Reconciliar um casal que quer lugares opostos|Montanha de manhã, praia de tarde. Muito ônibus.|fama4 cx3
Vender viagens de aniversário|O bolo embarcou. Chegou em forma de outra coisa.|cx4 fama2
Receber clientes estrangeiros|Perguntaram pelo Carnaval em setembro. Fizeram um, na sala.|fama5 cx3
Dizer a um cliente que fique em casa|Estava doente. Foi em outubro, curado, e trouxe um chapéu para {b}.|fama7
`],
roteiros: ["Na mesa dos roteiros", `
Traçar uma viagem seguindo um livro|A casa da heroína é uma farmácia. Choraram na farmácia.|fama5 mov2
Fazer uma rota de comidas|Voltaram com três quilos a mais cada um. Venderam como brinde.|mov5
Montar um roteiro para cegos|Tem sinos, pão, vento e uma floresta para as mãos.|fama9
Procurar uma vila que não está nos guias|Tem quatro casas e a melhor sopa do hemisfério.|qual4 fama2
Fazer a viagem de um avô, com o diário dele|Dormiram na mesma pensão. A escada range na mesma página.|fama8 cx2
Rever todos os horários de trem|Um deles não existia desde a guerra.|qual5
Montar uma viagem só de estrelas|Apagaram as luzes do ônibus. Ninguém falou por uma hora.|fama6 mov1
Planejar para quem usa cadeira de rodas|Conferiram cada degrau por telefone. Eram cento e dois.|fama9 qual3
Fazer um roteiro sem fotografia nenhuma|Voltaram contando. Contaram por meses.|fama5
Criar a viagem mais lenta do mundo|Doze quilômetros, sete dias. Fizeram amizade com um burro.|fama6 mov1
Fazer um roteiro de assombrações|O hotel mal-assombrado pediu para não ser incluído. Foi incluído.|cx5 fama3
Combinar com pescadores uma saída ao amanhecer|Os turistas pescaram pouco e comeram o dos outros.|mov3 cx2
Desenhar um mapa com os cheiros|"Jasmim, peixe, jasmim, chuva." Ninguém se perdeu.|qual3 fama4
Revisar os planos B|O plano B de um vulcão é outro vulcão. Mudaram.|qual5
Fazer uma viagem no tempo dentro da cidade|Cada parada é uma década. A de 1970 tinha um tapete.|cx4 fama4
Aprender a dizer "não" a um destino da moda|Mandaram para o vizinho do destino. Vazio e melhor.|qual4 fama4
`],
mundo: ["Na parede do mundo", `
Pedir a cada cliente um objeto de viagem|Há uma concha, uma colher e um "não mexer" escrito em finlandês.|fama5
Fazer um jantar do outro lado do mundo|Comeram às seis da manhã, para acertar o fuso.|fama5 mov1
Dar uma aula sobre um país que mudou de nome|O globo da loja ainda não sabe.|fama3 qual1
Trocar cartas com uma escola de longe|Perguntaram se aqui há leões. Mandaram a foto do gato da oficina.|fama6
Contar a origem de cada vidrinho de areia|O do deserto veio num sapato, sem intenção.|fama4
Fazer uma exposição de fotos ruins|Dedos, tetos e um belo cotovelo em Roma. Recorde de público.|fama7
Convidar um marinheiro para falar|Contou uma tempestade. A plateia segurou as cadeiras.|fama5 mov1
Girar o globo e pôr o dedo|Caiu no meio do oceano. Pesquisaram: há uma ilha com ovelhas.|fama4 mov1
Ensinar danças que os clientes viram|{c} deslocou o ombro na Hungria sem sair daqui.|t5 fama3
Traduzir placas engraçadas|"Proibido alimentar o sino." Ninguém entendeu, todos respeitaram.|fama4
Fazer uma noite de histórias de aeroporto|A pior durou três dias e terminou em casamento.|fama5
Colar no mapa os amores de viagem|São onze corações. Três têm um X. Um tem dois.|fama5
Ouvir rádios de outros lugares|Uma locutora búlgara tem agora dezoito fãs aqui.|fama3 t4
Fazer um calendário de festas do mundo|Sempre é feriado em algum lugar. A equipe tentou aplicar.|fama4 mov2
Provar doces de aeroporto às cegas|Todos têm o mesmo gosto. O gosto é "atraso".|t3 fama2
Expor os bilhetes de despedida|"Volto em março." Embaixo, em outra letra: "voltou".|fama6
`],
malas: ["Na hora de partir", `
Ir ao aeroporto com um grupo de estreantes|Um segurou a mão de {a} até as nuvens. Depois, a das nuvens.|fama7
Fazer uma oficina de arrumar malas|Três camisas, um vestido, um lençol e um livro. O livro foi vetado e voltou.|mov3 fama3
Salvar uma viagem em que tudo deu errado|Perderam o voo, o trem e o hotel. Ganharam uma festa de aldeia.|fama8 cx-1
Guiar um grupo durante uma nevasca|Presos dois dias numa estação. Fizeram um coral e um boneco com crachá.|fama7
Conferir passaportes um a um|O de um noivo venceu ontem. Ele também quase.|qual5
Fretar um barco para um passeio|O capitão tem uma perna, um papagaio e uma nota fiscal.|cx5 fama3
Levar cem romeiros|Rezaram na ida e cantaram na volta. Esqueceram um padre.|cx7 fama2
Buscar na estrada um grupo com o ônibus quebrado|Encontraram todos jogando bola com uma vila.|fama6 cx-1
Dar uma carta para abrir só no destino|"Olhe para cima agora." Havia um teto pintado.|fama7
Trocar de lugar no avião por um cliente|{a} viajou entre dois bebês. O cliente dormiu.|fama5 t1
Perseguir uma mala pelo mundo|Foi a Bangkok, a Oslo e a Londrina. Está mais viajada que {b}.|fama6
Fazer uma excursão de um dia ao mar|Vinte e nove primeiras vezes.|fama8 cx1
Ensinar truques contra enjoo|Gengibre, horizonte e não olhar para o tio Alberto.|fama4
Acompanhar um grupo de surdos num museu|O silêncio era o mais animado da sala.|fama7
Criar uma despedida com fitas coloridas|Uma ponta fica, a outra vai. A mais comprida chegou à esquina.|fama5
Receber de volta com cartazes|Um cliente leu o nome e procurou a pessoa famosa. Era ele.|fama6
`],
rua: ["Pela cidade", `
Fazer um passeio pela própria cidade|Moradores de quarenta anos se perderam, encantados.|fama6 cx3
Montar uma praia na calçada|Areia, guarda-sol e um fiscal da prefeitura de óculos escuros.|fama7 mov2 cx-1
Sortear uma viagem na praça|Ganhou o pipoqueiro. A pipoca parou por dez dias e a cidade sofreu.|mov6 cx-2
Levar idosos ao lugar onde se conheceram|O salão de baile é um banco. Dançaram na fila.|fama9
Fazer um passeio noturno de lampião|O guia assustou-se antes de todos.|cx4 fama3
Pôr um viajante na vitrine|Dormiu numa rede por dois dias. A rua cochichou.|fama6 mov2
Trocar cartões-postais com a rua|Mandaram da esquina para a outra esquina. Levou quatro dias.|fama4
Desfilar com roupas do mundo|O kilt do gerente do banco mudou a economia local.|fama5
Descobrir onde nasce o rio da cidade|Um fio d'água, uma pedra, um grupo calado.|fama5 cx1
Dar uma volta com turistas perdidos|Queriam outra cidade, com o mesmo nome. Ficaram.|fama5 cx2
Fazer excursão ao galpão da escola de samba|Um alemão chora quando toca o surdo. Sabe o ano de cada enredo.|cx4 fama4
Levar crianças ao aeroporto só para ver|"Aquele está indo para onde?" "Para onde você quiser."|fama8
Combinar com o cinema: filme e destino|Depois do filme de Veneza, venderam galochas e passagens.|mov5
Contar lendas no ponto de ônibus|O ônibus passou. Ninguém foi.|fama4
Limpar a trilha da serra|Tiraram sacos de lixo e puseram bancos de tronco.|fama7
Fotografar a cidade vista por estrangeiros|Todos fotografaram o orelhão. Nunca mais o viram igual.|fama5
`]
},
tarefas: `
Pedir que {n} venda um lugar onde nunca esteve|Vendeu tão bem que comprou para si.|cx5
Pedir que {n} resolva um visto impossível|Onze documentos e uma senhora do consulado que gosta de bolo de fubá.|qual4 fama3
Pedir que {n} guie o grupo mais teimoso|Quis ir à direita. Foram à esquerda. A esquerda era linda.|fama5 cx1
Pedir que {n} aprenda uma frase em húngaro|Pediu um pão. Ganhou um abraço. Vai rever a frase.|hab2 fama2
Pedir que {n} telefone para quem está viajando|"Está chovendo?" "Está. É maravilhoso."|fama5
Pedir que {n} refaça o orçamento de um casal|Cortou o hotel e deixou o jantar. Mandaram foto do jantar.|fama5 cx2
Pedir que {n} arrume a vitrine|Uma mala aberta, com o mar dentro. Feito com uma cortina.|mov4
Pedir que {n} atenda alguém que só quer sonhar|Uma hora sobre a Patagônia. Voltou em um ano com o dinheiro.|fama4 mov1
Pedir que {n} negocie com os hotéis|Conseguiu café da manhã para todos e janela para alguns.|cx5
Pedir que {n} resolva a mala perdida|Achou. Cheirava a peixe e a aventura.|fama5
Pedir que {n} escreva o guia da casa|Página um: "leve menos". Página dois: "menos ainda".|qual4 fama2
Pedir que {n} organize a excursão dos namorados|Voltaram cinco casais. Tinham ido quatro e dois solteiros.|cx4 fama3
Pedir que {n} teste um roteiro|Doze restaurantes em três dias. Pediu para testar de novo.|qual4 eu4
Pedir que {n} acalme quem tem medo de voar|Explicou as asas com uma folha de papel. O papel pousou bem.|fama6
Pedir que {n} faça a parede de fotos crescer|Chegou ao teto. O teto agora é a Oceania.|fama4
Pedir que {n} descubra um lugar perto e lindo|Fica a vinte minutos. Ninguém nunca virou à esquerda.|mov4 qual1
Pedir que {n} ensine a pechinchar|{n} comprou um tapete por metade e depois vendeu ao dono por inteiro.|cx3 t2
Pedir que {n} acompanhe uma senhora até o portão|Ficou até o avião virar um ponto. Ela pediu isso.|fama7
Pedir que {n} atualize os preços|Um país estava com o preço de outro século.|cx3 qual1
Pedir que {n} receba um grupo às quatro da manhã|Levou café, cobertor e nenhum entusiasmo excessivo.|fama5
`,
personas: `
Conhece o mundo inteiro e tem medo de avião|Foi a nove países de navio, trem e, uma vez, camelo.|Descreve as nuvens por dentro sem nunca as ter visto.|Chega ao aeroporto, abraça os clientes e volta de ônibus.|Quer tentar voar.|Pagar um voo curto, ao lado de alguém|3|hab6 fama3 eu30|Vinte e cinco minutos. {n} abriu os olhos no décimo oitavo. "Então era isto."
Pergunta antes de mostrar o folheto|"Quando foi a última vez que você dormiu bem?" E então abre o mapa.|Vendeu a um homem de negócios uma semana de silêncio. Ele volta todo ano.|Lembra o destino de cada cliente e, às vezes, o motivo.|Quer viagens para quem está de luto.|Criar o roteiro|3|fama10 eu20|É uma casa perto do mar. Ninguém pergunta nada. No terceiro dia, alguém sempre faz um bolo.
Fala sete línguas e discute em todas|Sonha em italiano. Faz contas em alemão.|Aprendeu russo por causa de um xadrez perdido.|Lê bulas de remédio estrangeiras para relaxar.|Quer dar aulas aos clientes.|Abrir a turma das quintas|2|renda4 qual3 eu20|A turma pede comida, desculpas e informação em seis línguas. A mais usada é a das desculpas.
Dobra uma vida em dez quilos|Faz a mala em sete minutos e ainda leva um guarda-chuva.|Tem uma pinça, um barbante e já salvou três casamentos com eles.|Dorme em cadeira de aeroporto como quem dorme em casa.|Quer cruzar um deserto.|Dar um mês sem telefone|4|fama6 hab4 eu32|Voltou com pouca coisa para contar e uma calma que ocupa a sala.
Guia grupos andando de costas|Nunca caiu. Uma vez, uma fonte apareceu.|Inventa metade das lendas. As melhores são as verdadeiras.|Conta os turistas como quem conta ovelhas, e às vezes boceja.|Quer mostrar o lado da cidade que ninguém visita.|Bancar o roteiro novo|3|renda5 fama7 eu22|Os moradores puseram cadeiras na porta e viraram parte do passeio. Uma senhora cobra pelo café e dá o conselho.
Guarda os cartões-postais que ninguém reclamou|São mil e duzentos. Há um que só diz "sim".|Escreve de volta a remetentes que não conhece. Dois responderam.|Reconhece um país pelo papel.|Quer achar o dono do cartão que diz "sim".|Ajudar a procurar|2|fama9 eu24|Era um pedido de casamento, de trinta anos atrás. Chegou. Tarde, e ainda assim a tempo.
`,
papo: `
Disse que ninguém viaja para longe; viaja para fora.
Contou que as pessoas voltam falando mais baixo, por uns três dias.
Acha que o melhor da viagem é a véspera.
Perguntou que lugar você inventou na infância. Quis saber como se chegava lá.
Tem saudade de uma rua onde passou dez minutos.
Sabe de cor a frase "onde é a saída" em onze línguas, e nunca usou.
`,
sit: `
vulcao|O vulcão acordou|Um vulcão fechou os aeroportos. Você tem quarenta e três clientes do outro lado.|Trazer por terra e mar|cx-7 fama10|Trem, balsa, dois ônibus e um carro de leite. Chegaram cantando em norueguês.|Pagar o hotel até passar|cx-5 fama7|Nove dias. Alguns fizeram aniversário. Dois não queriam voltar.
golpe_a|O hotel que não existe|Doze clientes chegaram ao hotel. É um terreno com uma cabra.|Pôr todos no melhor da cidade, já|cx-6 fama9|A cabra aparece em todas as fotos.|Achar casas de família|cx-2 fama7|Foi a melhor viagem da vida deles. Voltam todo ano. Perguntam da cabra.
noivos_a|O noivo que não veio|Uma noiva abandonada aparece com duas passagens de lua de mel. "Dá para trocar uma?"|Trocar por uma da melhor amiga|fama8|Mandaram uma foto de óculos escuros, com quatro coquetéis.|Convencê-la a ir sem companhia|fama7 qual1|Voltou com o cabelo curto, uma prancha e nenhum interesse em falar do assunto.
crianca_a|A menina que ficou|No meio da excursão, contaram dezenove. Eram vinte.|Parar tudo|fama5 t-1|Estava na loja de sinos, tocando todos. Compraram um. Ela usa.|{a} volta e o grupo segue|fama6 qual1|{a} achou a menina. A menina disse que era {a} quem estava em apuros.
visto_a|O carimbo que falta|Falta um carimbo. O consulado fechou. O voo é às seis. É o enterro da avó.|Ir à casa do cônsul|fama10|Ele carimbou de pijama, na mesa da cozinha, e serviu um copo d'água.|Mandar por outra rota|cx-3 fama7|Chegou por três países, no último minuto, com a mala de outra pessoa.
internet_a|O computador vende sozinho|As pessoas agora compram as passagens de casa, à meia-noite, de pijama.|Vender o que o computador não sabe|qual5 fama5 mov1|"Ele me mandou para o lugar certo na época errada." Voltaram aos poucos.|Fazer a própria página|cx-5 mov5|Quem compra ouve, no fim: "quer falar com {b}?" Quase todos querem.
celebridade_a|A viagem secreta|Uma estrela quer desaparecer por um mês. Ninguém pode saber.|Montar com nome falso|cx9 fama2|Ficou numa vila de pescadores. Souberam no primeiro dia. Ninguém contou.|Mandar para onde ninguém a conheça|cx7 qual2|Foi confundida com a professora nova. Deu duas semanas de aula.
doente_a|A febre em outra língua|Um cliente adoeceu num país onde ninguém o entende.|Ligar e traduzir a noite inteira|fama9 t3|{c} traduziu "onde dói" onze vezes. O médico pediu o telefone de {c}.|Mandar alguém para lá|cx-6 fama8|Chegou em dois dias. O cliente estava ótimo e jogando dominó com a enfermaria.
guerra_a|A fronteira fechou|Um país onde você tem um grupo entrou em crise. As fronteiras fecham amanhã.|Tirar todos esta noite|cx-8 fama10|Quatro carros sem farol, uma senhora com um termo de chá. Passaram às cinco.|Seguir a embaixada|qual3 fama4|Três dias num ginásio. Fizeram um campeonato de palavras cruzadas.
casamento_a>casamento_a2:6|O casal do mapa|Um casal de setenta anos quer dar a volta ao mundo. Juntaram a vida inteira. Falta um pouco.|Montar até onde der|fama7 cx1|Deu até a metade. Mandaram um cartão: "o mundo é redondo, a gente continua depois".|Completar o que falta|fama10 cx-6|Foram duzentos dias. Trouxeram para vocês um vidrinho de cada mar.
<casamento_a2|A outra metade|Dona Celina voltou, sem o marido. "Falta a outra metade do mundo", disse. "Ele me fez prometer."|Mandar {a} junto|fama10 cx-2|Foram. Ela levou o chapéu dele. O chapéu tem carimbos.|Montar o roteiro com as cartas dele|fama8|Ele tinha deixado bilhetes para cada parada. {b} só os pôs em ordem.
mala_a|A mala trocada|Um cliente abriu a mala no hotel: sapatos de palhaço, tamanho 60.|Achar o palhaço|fama7|Ele estava num velório, de terno alheio, muito justo. Trocaram no meio do caminho.|Mandar dinheiro para roupas|cx-1 fama3|Usou os sapatos no jantar. Foi a sensação da viagem.
quebra_a|A companhia que faliu|A companhia aérea fechou da noite para o dia. São sessenta passagens sem avião.|Honrar todas|cx-10 fama12|Levou meses para pagar. Nenhum dos sessenta comprou em outro lugar, nunca mais.|Devolver metade e remarcar|cx-5 fama3|Alguns entenderam. Os outros aprenderam o caminho até a sua porta.
turista_a|O alemão perdido|Um senhor alemão está há três dias no seu sofá. Procura um primo que emigrou.|Procurar com ele|fama8|O primo tinha uma padaria a duas ruas. Abraçaram-se sem uma palavra em comum.|Pôr na rádio|fama6|Apareceram nove primos. Aceitou todos.
praia_a|A praia da propaganda|Os clientes chegaram à praia do folheto. A foto era de outra, em outro país.|Pagar a de verdade no ano que vem|cx-6 fama7|Foram. Preferiram a primeira, por causa do peixe.|Pedir desculpas e jantar com todos|cx-2 fama4|{b} tirou a própria foto. Está menos azul e é verdade.
burro_a|O burro da trilha|O burro das excursões sentou e não anda mais.|Aposentar com honras|fama7 cx-1|Mora no sítio de {c}. Come rosas.|Mudar a trilha para onde ele quer|fama5 qual1|Levou o grupo a uma nascente que ninguém conhecia. Era só ter perguntado.
espia|O cliente das ilhas|Um cliente paga em dinheiro vivo e sempre para ilhas pequenas. Hoje a polícia ligou.|Contar o que sabem|fama4 qual1|Era um colecionador de faróis. A polícia ficou com vergonha e quis o roteiro.|Avisar o cliente|cx1 fama-3|Sumiu. Mandou da ilha seguinte um farol de louça, sem remetente.
guia_g@1|A avó guia|Uma senhora de setenta e oito anos quer ser guia. Conhece cada pedra e anda devagar.|Contratar|fama8 mov3 cx-1|Os grupos dela demoram o dobro e ninguém quer que acabe.|Escrever as histórias com ela|fama6 qual3|São noventa páginas. A 40 envolve um padre e um balão.
ilha@2|A ilha do pescador|Um pescador oferece a ilha dele para os seus grupos. Não há hotel, luz nem barulho.|Levar poucos, com barraca|renda6 fama7|Todo mundo volta com sal no cabelo e vontade de mudar de vida.|Construir um hotel|cx-12 renda9 fama-4|Lotou. O pescador mudou-se para outra ilha.
socio_a@3|O folheto dourado|Uma cadeia de resorts paga para você só mandar gente para lá.|Recusar|fama6 qual3|O folheto dourado forra a caixa do gato.|Aceitar por uma temporada|cx13 fama-5 qual-2|Os clientes voltaram descansados, iguais e um pouco tristes.
aniversario_a@4|O primeiro cliente|O primeiro cliente da agência voltou. Foi a todos os lugares. Pergunta para onde ir agora.|Mandar de volta ao primeiro|fama7|Era outro lugar. Ele também. Ficaram conversando, os dois.|Oferecer um emprego|t5 fama5|Trabalha às terças. Quando descreve, as pessoas sentem o vento.
lua_a@3|A passagem para a Lua|Um menino quer comprar uma passagem para a Lua. Tem sete anos e um cofre de porco.|Emitir o bilhete|fama8|"Data: a confirmar. Assento: janela." Está numa moldura, do lado da cama.|Levá-lo ao observatório|fama7 cx-1|Viu os anéis de Saturno e mudou o destino.
carta_a@5|A carta do estudante|O rapaz que vocês mandaram estudar fora, no pacote mais barato, virou embaixador.|Convidá-lo para falar na sala|fama8 mov3|Contou que comeu macarrão por oito meses e que valeu.|Pedir uma areia para o vidrinho|fama5 t4|Mandou neve. Chegou água. Está rotulada assim mesmo.
folga_a@2|Quem nunca viaja|{b} vende viagens há anos e não tira férias. Conta os países dos outros.|Dar a escolher no globo|t10 cx-3|Girou, pôs o dedo e riu: a cidade dos pais, a quarenta quilômetros. Ficou um mês.|Mandar em nome da casa, para "testar"|t7 qual3 cx-1|O relatório tem uma linha: "Testei. É tudo verdade."
eclipse_a@1|O eclipse|Vai haver um eclipse, e o melhor lugar é um pasto no meio do nada.|Levar trezentas pessoas|cx9 fama8|Dois minutos de noite. As vacas deitaram. Um físico chorou.|Levar só a escola da rua|fama9 cx-1|As crianças gritaram para o Sol voltar. Ele voltou. Acham que foi por isso.
fecha_a@7|O globo antigo|O globo da loja tem países que não existem mais. Um menino quer comprar.|Dar de presente|fama7|A mãe disse que ele dorme com a mão na África.|Trocar por um desenho dele do mundo|fama6 t4|Tem três continentes, um dragão e a sua loja, enorme, no centro.
`
}));
