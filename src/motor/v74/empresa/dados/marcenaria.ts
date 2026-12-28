/** VIDA 74 · Marcenaria: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('marcenaria', {
lugares: `
bancadas|Bancadas|bancada ferramentas serra +bancada +torno +relogio +luz
madeira|Madeiras|tijolos prateleira placa +caixas +planta +estante +balanca
acabamento|Acabamento|bancada prateleirinha poltrona +escrivaninha +janela +luz +barril
mostra|Mostruário|mesao estante quadro +poltrona +camas +relogio +cadeiras
rua|Rua|galpao arvore +caminhao +banco +barraca +pinheiro
`,
papeis: ["marcenaria", "acabamento", "entregas e montagem"],
treino: "Encaixe sem prego|Serra|Torno|Verniz|Desenho|Medir duas vezes|Estofado|Entalhe|Orçamento|Segurança|Móveis antigos|Montagem",
obras: `
bancadas|As bancadas|firme||Nivelar as bancadas|2|Tudo o que saía torto era culpa do chão.|qual3
bancadas|As bancadas|quarta|firme|Fazer mais uma bancada|5|Foi feita aqui. Discutiram o encaixe por uma semana.|mesas2 mov2
bancadas|As máquinas|serra||Comprar uma serra que para sozinha|14|Todos os dedos assinaram o agradecimento.|qual4 t4
bancadas|As máquinas|torno|serra|Comprar um torno|11|Na primeira semana, só saíram piões.|qual3 mov3
bancadas|As máquinas|po|torno|Puxar o pó para fora|9|Descobriram a cor do chão. É vermelho.|t6 qual2
bancadas|As ferramentas|avo||Afiar as ferramentas antigas|1|A plaina do avô de alguém corta melhor que a nova, e sabe disso.|qual3
madeira|O estoque|seco||Fazer um galpão seco para a madeira|12|As tábuas pararam de entortar de desgosto.|qual5
madeira|O estoque|etiqueta|seco|Etiquetar cada tábua com a origem|2|"Ipê, casa da rua 9, 1922." Dá para fazer a mesa e contar a história.|fama4
madeira|O estoque|retalho|seco|Separar os retalhos|1|Os retalhos viraram brinquedos, e os brinquedos viraram fila.|renda4 perda-3
madeira|A compra|plantio||Plantar uma árvore por móvel|4|Já é um bosque pequeno, em fila, impaciente.|fama8 cx-1
madeira|A compra|demolicao|plantio|Comprar madeira de demolição|6|Vem com pregos, cupins e fantasmas educados.|qual2 fama4
acabamento|O verniz|cabine||Fazer uma sala sem pó|10|O verniz seca sem capturar mosquitos.|qual5
acabamento|O verniz|cera|cabine|Fazer a própria cera|3|Leva mel. As abelhas ainda não sabem.|qual2 fama3
acabamento|O entalhe|goivas||Comprar um jogo de goivas|5|{a} entalhou uma folha. Um passarinho pousou nela, por engano.|qual3
acabamento|O entalhe|marca|goivas|Fazer uma marca da casa|1|Fica embaixo, onde só quem se deita no chão vê. Muita gente se deita.|fama5
mostra|A mostra|sala||Montar uma sala com tudo daqui|7|As pessoas sentam para testar e esquecem de levantar.|mov5
mostra|A mostra|cama|sala|Deixar dormirem na cama antes de comprar|2|Um homem dormiu nove horas. Levou a cama.|mov4 fama3
mostra|A mostra|infantil|sala|Fazer móveis para crianças|6|Têm cantos redondos e uma gaveta secreta.|mov4 renda4
mostra|O escritório|maquete||Fazer maquetes de cada projeto|3|Uma cliente quis morar na maquete.|qual2 mov3
mostra|O escritório|catalogo|maquete|Desenhar um catálogo à mão|4|A cadeira da página 7 nunca foi feita. É a mais pedida.|mov4
rua|A frente|portao||Trocar o portão|5|Feito aqui. É a melhor propaganda e a mais pesada.|fama4 mov2
rua|A frente|banco|portao|Fazer um banco para a rua|1|Cabe um casal, ou uma briga.|fama4
rua|A entrega|caminhao||Comprar um caminhão|18|Tem cobertores dentro. Os móveis viajam mais confortáveis que {c}.|renda6 mov2
rua|A entrega|montagem|caminhao|Montar na casa do cliente|3|Descobriram que nenhuma parede da cidade é reta.|mov4 qual1
rua|A frente|escola|portao|Dar aulas aos sábados|6|A primeira turma fez doze bancos e uma coisa.|renda5 fama5
rua|A frente|placa|portao|Entalhar o nome na fachada|2|O "M" levou três dias e uma discussão.|fama4
`,
ano: {
bancadas: ["Um desafio na bancada", `
Fazer uma mesa sem um único prego|Subiram nela onze pessoas. Dançaram.|fama5 qual1
Copiar uma cadeira de museu|O museu pediu para comparar. Trocaram sem querer, por um minuto.|fama4 qual2
Fazer um berço em uma noite|O bebê chegou às seis. O berço, às cinco e meia.|fama7
Construir uma escada em caracol|{a} subiu nove vezes, só para descer.|cx7 qual1
Fazer um violão|Tem um som de armário. Um armário muito afinado.|fama4
Trabalhar um dia só com ferramentas de mão|Ouviram-se uns aos outros pela primeira vez em meses.|t5 qual1
Fazer uma mesa que vira cama e vira porta|Virou também motivo de divórcio.|cx3 fama2
Fazer um cavalo de balanço|O dono tem cinquenta e dois anos. É para ele.|fama5
Restaurar um altar|O padre abençoou as lixas.|cx6 fama4
Montar um barco|Coube na oficina. Na porta, não.|fama6 cx-2
Fazer brinquedos com sobras|Um trem com quarenta vagões, todos de madeiras diferentes.|fama5 perda-1
Fazer caixas para guardar cartas|Há um fundo falso. Avisam só a quem pergunta.|cx4 fama2
Fazer uma cadeira para uma perna mais curta|O cliente sentou reto pela primeira vez em trinta anos.|fama8
Disputar quem planta uma tábua mais lisa|Um besouro escorregou na de {b}.|t4 qual1
Fazer o caixão que um velho pediu em vida|Ele usa como baú. Quer usar por muito tempo.|fama5 cx3
Construir uma casa na árvore|Os pais passam mais tempo lá em cima que os filhos.|cx5 fama4
`],
madeira: ["Atrás de madeira", `
Salvar as portas de um casarão|Eram vinte e duas. Uma delas dava para a parede.|qual3 fama3
Buscar uma árvore que caiu no temporal|A praça chorou a árvore e ganhou os bancos.|fama7
Aprender a reconhecer madeira pelo cheiro|{b} cheirou um cliente por engano. Canela.|qual3 t2
Comprar tábuas de um navio desmontado|Uma ainda pinga em dia de lua cheia, juram.|qual2 fama4
Trocar madeira por comida com um sítio|Vieram tábuas, abóboras e um ganso que não estava no trato.|cx3 t2
Visitar uma floresta plantada|Todos falaram baixo, sem ninguém pedir.|t4 fama2
Usar madeira que ninguém quer|Tinha nós demais. Agora os nós são o charme.|cx4 fama3
Contar os anéis de um tronco|Cento e quarenta. Marcaram com alfinetes os aniversários de cada um.|t4 fama3
Guardar uma tábua para daqui a vinte anos|Está assinada. Range de expectativa.|fama3
Separar o que tem cupim|Os cupins foram muito bem tratados, longe.|perda-3
Pedir desconto a um madeireiro turrão|Só aceitou depois de perder no dominó.|cx4
Fazer um piso com sobras de vinte madeiras|O cliente anda descalço, para ler com os pés.|cx5 fama3
Comprar uma raiz gigante|Parece um polvo. Virou mesa. Ainda parece um polvo.|fama5 cx-1
Trazer bambu e aprender a dobrar|Dobrou {c} antes.|qual2 fama1
Reaproveitar caixotes da feira|A estante cheira a tangerina.|cx3 fama3
Plantar mudas com a escola|Cada criança batizou uma. Há um ipê chamado Batman.|fama6
`],
acabamento: ["No acabamento", `
Descobrir o que há embaixo de sete camadas de tinta|Jacarandá, e um recado: "não pinte de novo".|fama5 qual1
Tingir madeira com café|O escritório inteiro ficou acordado.|qual2 fama2
Entalhar o rosto do cachorro de uma cliente|Ela chorou. O cachorro lambeu.|fama5
Fazer uma mesa que parece água|Um menino tentou pôr um barquinho.|cx6 fama3
Lixar em turnos, com música|Ficou lisa como desculpa bem dada.|qual3 t2
Estofar com tecido de um vestido de noiva|Senta-se com muito respeito.|fama5 cx2
Restaurar o relógio de pé da estação|Voltou a atrasar os trens com dignidade.|fama5
Pintar um guarda-roupa como céu|Ninguém consegue mais escolher roupa rápido.|cx4 fama3
Deixar uma marca de copo de propósito|O cliente pediu: "para parecer que alguém viveu aqui".|cx3 fama3
Fazer molduras para retratos de família|Uma delas tem um espaço vago. A pedido.|fama4 cx3
Testar verniz ao sol, na calçada|Três folhas e um passarinho assinaram.|qual2
Dourar um púlpito|{b} ficou com o nariz dourado até a Páscoa.|cx5 fama3
Polir sem máquina, só com pano|Dava para se pentear no tampo. Alguém se penteou.|qual4
Entalhar iniciais numa cama antiga|Eram as mesmas de sessenta anos atrás. O casal também.|fama6
Queimar a madeira, como fazem longe daqui|O vizinho chamou os bombeiros. Os bombeiros encomendaram uma mesa.|fama4 cx3
Consertar uma boneca de madeira|A dona tem oitenta e seis anos e não soltou a mão dela.|fama7
`],
mostra: ["No mostruário", `
Fazer um jantar na mesa que está à venda|Venderam a mesa com os pratos em cima.|cx6 fama2
Convidar um arquiteto para reclamar de tudo|Reclamou de uma dobradiça. Uma.|qual3 fama1
Mostrar os erros da casa numa prateleira|A cadeira de cinco pernas recebeu uma proposta.|fama5
Emprestar uma cadeira por um mês|Ninguém devolve cadeira depois de um mês.|mov4 cx3
Fazer uma exposição só de bancos|Todos os visitantes ficaram sentados. Foi um sucesso.|fama5
Contar a história de cada móvel numa plaquinha|A da cômoda faz chorar. Mudaram a cômoda para perto da saída.|fama4
Convidar crianças para testar os móveis|Aprovaram o que não quebrou.|mov3 qual2
Vender pelo cheiro, de olhos vendados|O cedro ganhou.|fama3 mov2
Montar uma casa inteira na calçada por um dia|Um rapaz dormiu no sofá. Choveu. Ele não acordou.|fama5 mov2
Desenhar o móvel junto com o cliente|Um senhor desenhou a cozinha da mãe, de memória. Fizeram igual.|fama6 cx4
Fazer miniaturas de cada peça|As miniaturas vendem mais. Cabem em mais lugares e em mais sonhos.|cx5
Trocar um móvel velho por um novo|O velho estava melhor. Trocaram de volta.|fama3
Mostrar como se faz, com público|Bateram palmas para um encaixe.|fama5 t2
Pôr um piano velho entre os móveis|Tocam, param, compram uma mesa.|mov3
Convidar noivos para montar a casa no papel|Brigaram pela altura da pia. Casaram com a pia no meio.|cx6
Pôr preço só depois da conversa|Ninguém achou caro depois de ouvir quantos anos tinha a árvore.|cx4 fama3
`],
rua: ["A marcenaria na rua", `
Consertar os bancos da praça|Ninguém pediu. Todos sentaram.|fama7
Fazer os brinquedos da creche|A gangorra é tão boa que as professoras têm horário.|fama7 cx-1
Montar o palco da festa|Aguentou o prefeito, a banda e a decisão da banda de pular.|cx5 fama2
Dar um dia de conserto grátis|Trouxeram sessenta cadeiras mancas. Saíram andando.|fama8 cx-2
Fazer casas de passarinho pela rua|Os inquilinos não pagam, mas cantam.|fama5
Construir uma ponte no parque|Tem quatro metros e nenhum medo.|cx6 fama4
Levar uma oficina à prisão|As cadeiras que vieram de lá não têm um erro.|fama8
Refazer a porta da igreja|Range em dó. O organista agradeceu.|cx5 fama3
Fazer rampas para as casas da rua|Dona Neide foi à padaria sozinha. Comprou onze pães.|fama9 cx-1
Montar uma feira de móveis usados|Voltou uma mesa que vocês fizeram há anos. Está melhor.|cx4 fama2
Fazer o trenó do Papai Noel|Sem neve, pôs rodinhas. O Papai Noel perdeu os freios.|fama5
Fazer troféus de madeira para a escola|O último colocado também ganhou um: é o maior.|fama5
Entalhar o nome das ruas|As placas antigas foram para a parede de quem morava nelas.|fama5 cx2
Levar um serrote ao programa de calouros|{c} tocou uma valsa no serrote. Nota nove.|fama6
Fazer um tabuleiro de xadrez gigante na praça|O bispo sumiu. Achado na missa.|fama5 cx-1
Arrumar o barracão da escola de samba|O carro alegórico passou por baixo do viaduto por dois dedos.|cx5 fama3
`]
},
tarefas: `
Pedir que {n} faça a peça que ninguém consegue|Ninguém consegue mesmo. {n} conseguiu na quinta-feira.|qual4 eu5
Pedir que {n} meça tudo de novo|Faltavam dois centímetros. Sempre faltam dois centímetros.|qual3
Pedir que {n} desenhe uma cadeira nova|Parece parada e parece que vai embora.|mov3 eu4
Pedir que {n} ensine o encaixe rabo de andorinha|Uma andorinha de verdade entrou. Coincidência.|t4 hab2
Pedir que {n} lixe a mesa da cliente exigente|A cliente passou a mão, os óculos e um algodão. Pagou.|cx4
Pedir que {n} convença alguém a consertar em vez de comprar|O sofá tem mais dez anos. O casal, espera-se, também.|fama5
Pedir que {n} arrume os parafusos|São quatro mil. Sobrou um, sem parentes.|perda-2
Pedir que {n} visite a casa antes do projeto|A parede tinha uma barriga. O móvel ganhou uma também.|qual3
Pedir que {n} faça um brinquedo para o filho de um cliente|O menino guardou na cama. A cama também é daqui.|fama4
Pedir que {n} afie tudo|Cortaram um fio de cabelo ao comprido. Do contador.|qual3
Pedir que {n} dê nome aos móveis|A cômoda chama-se Regina. Combina.|fama3 mov1
Pedir que {n} entregue no sétimo andar, pela escada|Entregou, montou e pediu para morar lá.|cx3 eu-3
Pedir que {n} descubra por que a gaveta emperra|Uma carta de 1940 e pouco. A gaveta agora abre; a carta, não abriram.|fama4
Pedir que {n} faça o orçamento de uma casa inteira|Nove páginas e um desenho do gato na sala.|cx5
Pedir que {n} prove o verniz novo|A bancada brilha. {n} também.|qual2
Pedir que {n} atenda o cliente que sabe tudo|Deixou o cliente serrar. O cliente agora sabe um pouco menos.|fama4
Pedir que {n} faça um banco em uma hora|Fez em cinquenta minutos e sentou nos outros dez.|cx2 fama2
Pedir que {n} restaure a cadeira da sua sala|Você não sabia que ela rangia no seu nome.|eu8
Pedir que {n} escolha a madeira do mês|Peroba. Fez um discurso.|qual2 mov1
Pedir que {n} transforme o erro em outra coisa|A porta curta é um belo tampo.|perda-3 fama2
`,
personas: `
Fala com a madeira antes de cortar|Pergunta de que lado a tábua quer ser vista.|Nunca comprou um móvel. Mora numa casa feita à mão, com uma parede por fazer.|Tem um dedo que não dobra. Usa como medida.|Quer fazer uma mesa que dure trezentos anos.|Dar a tora e o tempo|6|qual4 fama8 eu22|Assinou embaixo, com a data e uma data daqui a trezentos anos, com ponto de interrogação.
Desenha em tudo, até na mesa do almoço|O guardanapo de ontem virou a estante da página dois.|Odeia parafuso aparente como quem odeia mentira.|Imagina as pessoas pelo tipo de gaveta que pedem.|Quer desenhar uma coleção.|Bancar a coleção|9|mov6 fama7 eu22|São sete peças. Uma está numa novela, atrás de um beijo.
Lixa como quem faz carinho|Fecha os olhos e acha o defeito com a ponta do dedo.|Ouve sempre o mesmo programa de rádio e discorda dele em voz alta.|Tem pó de madeira nas orelhas desde que chegou.|Quer uma máscara boa e um lugar sem pó.|Dar os dois|4|qual3 eu30|No primeiro dia, sentiu o cheiro do café. Fazia anos.
Carrega um guarda-roupa sem suspirar|Mede os corredores com o corpo.|Já ficou preso com uma cama numa curva de escada. Dormiu nela.|Chora em mudança, principalmente quando é separação.|Quer aprender o ofício, desde o começo.|Pôr na bancada às tardes|2|hab14 t4 eu20|O primeiro banco tem uma perna mais curta. Não deixa ninguém corrigir.
Conserta o que os outros jogariam fora|Tem em casa trinta cadeiras de trinta famílias.|Cola pratos, leques e, uma vez, uma perna de santo.|Diz que nada quebra de uma vez.|Quer um canto só para restauro.|Montar o canto do restauro|5|renda5 fama7 eu20|O primeiro trabalho foi uma caixa de música. Tocou. {n} saiu para tomar ar.
Mede três vezes e ainda duvida|Anda com uma fita métrica no bolso do pijama.|Descobriu que a oficina é torta e nunca contou aos vizinhos.|Faz contas em voz alta e canta o resultado.|Quer um prumo a laser. Ou de latão, dos antigos.|Comprar um prumo de primeira|3|qual5 eu22|Verificou a cidade inteira. Só a caixa-d'água está reta.
`,
papo: `
Disse que madeira morta ainda se mexe, e que gente parada também.
Contou que reconhece a própria mesa numa foto pelo canto de baixo.
Tem um serrote que não empresta. Nem mostrou. Só avisou.
Acha que todo mundo devia dormir numa cama feita por alguém com nome.
Guardou a primeira apara do dia. "Para lembrar que começou."
Perguntou que móvel você seria. Riu da resposta e discordou.
`,
sit: `
arvore_m>arvore_m2:8|A figueira da escola|Vão cortar a figueira da escola: está doente. São cem anos de sombra e de iniciais.|Pedir o tronco e fazer mesas para a escola|fama9 cx-2|Cada sala ganhou um pedaço. As iniciais ficaram para cima.|Plantar uma nova e guardar a tora|fama6 qual1|A nova tem um palmo. As crianças já marcaram a primeira inicial, com cuidado, na estaca.
<arvore_m2|A mesa da sala três|Uma professora traz um tampo da figueira para consertar. No canto, as iniciais dela e de alguém.|Consertar sem tocar nas letras|fama6|Ela passou o dedo e disse só um nome. Você já tinha ouvido: é o do carteiro.|Oferecer trocar o tampo|cx3 fama2|Levou o novo para a escola e o velho para casa.
dedo|Um corte feio|{b} cortou a mão na serra. Não foi grave, e poderia ter sido.|Parar tudo e trocar as proteções|cx-7 t8|Trabalham mais devagar e com todos os dedos.|Levar ao hospital e ficar junto|t6 fama2|Sete pontos. {b} elogiou a costura.
nogueira|A mesa que não passa|A mesa de doze lugares ficou pronta. A porta da casa tem oitenta centímetros.|Tirar a janela|cx-2 fama5|Entrou às quatro da tarde, com plateia. A janela voltou melhor.|Cortar e fazer um encaixe secreto|qual4 cx1|Ninguém vê a emenda. {a} vê, todos os dias, na cabeça.
cupim|O ruído da noite|Há cupim no galpão. À noite, com silêncio, dá para ouvir.|Queimar o que está tomado|cx-6 qual2|Ardeu bonito e triste. O galpão ficou quieto.|Tratar tábua por tábua|cx-3 t-1|Três semanas. Salvaram a tábua dos vinte anos.
fabrica_m|O móvel da caixa|Uma loja vende uma estante igual à sua por um quinto do preço. Vem numa caixa, com um saquinho de parafusos.|Convidar os clientes a montar as duas|fama7 mov1|A da caixa sobrou com três parafusos e um choro.|Fazer uma linha mais barata|mov4 qual-1|Simples, de pinho, honesta. {a} aceitou depois de uma semana de silêncio.
casarao|O casarão da esquina|Vão demolir um casarão. O dono dá tudo o que vocês conseguirem tirar em dois dias.|Levar a escada|fama4 cx4|Quarenta degraus. Estão na casa de um médico, rangendo em outro sotaque.|Tentar salvar o casarão|fama8 cx-2|Virou biblioteca. As estantes são daqui, e a escada ficou onde estava.
retrato_m|O carrinho de rolimã|Um homem de terno quer um carrinho de rolimã "como o de antes". Para hoje.|Fazer com ele, na bancada|fama6 cx2|Tirou o terno às onze. Às três, desceu a ladeira gritando.|Fazer sem perguntar|cx3|Era para o irmão, no hospital. O irmão desceu o corredor.
divorcio_m|A cama serrada|Um casal se separou e quer que serrem a cama ao meio. Os dois, juntos, no balcão.|Fazer duas camas de solteiro|cx3 fama4|Ficaram lindas. Moram em prédios vizinhos.|Pedir que voltem em uma semana|fama6|Voltaram em um mês, para apertar os parafusos da mesma cama.
ministro|Oitenta cadeiras|Um órgão do governo quer oitenta cadeiras iguais, em um mês.|Aceitar|cx13 t-3|Entregaram no trigésimo dia, às seis da tarde. A 80 tem um beijo entalhado embaixo.|Aceitar quarenta e indicar outra marcenaria|cx6 fama5 t2|A outra virou amiga. Trocam madeira e aprendizes.
incendio_m|O cheiro de fumaça|Um pano com óleo pegou fogo sozinho, à noite. {c} passava na rua.|Comprar armários de ferro para os panos|cx-3 qual2|{c} ganhou a chave da casa e um banco com o nome.|Vigiar por turnos|t4|Descobriram que a oficina, de noite, estala como gente se espreguiçando.
violino|A luthier|Uma mulher faz violinos e procura um canto silencioso para trabalhar.|Alugar o canto do fundo|renda4 fama4|Às cinco ela testa o som. A serra para, por educação.|Aprender com ela|qual5 cx-1|{b} fez um violino. Tem som de porta feliz.
menino_mm|O menino das aparas|Um garoto pede as sobras todos os dias, num saco. Não diz para quê.|Segui-lo|fama6|Faz uma cidade no quintal: tem ponte, igreja e a marcenaria.|Dar também cola e um martelo|fama5 t2|A cidade ganhou um porto. Foram convidados para a inauguração.
antiguidade|O móvel falso|Um antiquário quer que vocês envelheçam uma cômoda nova. Paga muito.|Recusar|fama5 t3|Voltou com uma velha de verdade para consertar.|Fazer, com uma marca escondida de "novo"|cx7 fama1|Um perito achou a marca. Riu e virou cliente.
prazo_m|O berço atrasado|O berço é para sexta. O bebê resolveu nascer na terça.|Trabalhar a noite toda|fama7 t-1|Chegou na quarta, com o verniz sussurrando. O bebê dormiu quatro horas seguidas.|Emprestar uma gaveta forrada|fama6|Dormiu na gaveta por três dias. A gaveta tem uma plaquinha agora.
exportar@3|O pedido de longe|Alguém de outro país viu uma cadeira sua numa foto e quer cem.|Aceitar|cx15 mov3 t-2|Cem cadeiras num navio. {a} foi ao porto acenar para elas.|Mandar uma e o desenho|fama7|Fizeram lá, com madeira de lá. Mandaram foto. É prima.
aprendiz_mm@2|A mão esquerda|{c} usa a mão esquerda, e todas as ferramentas da casa são de destro.|Mandar fazer um jogo inteiro|cx-3 t7 qual2|Dobrou a produção. Disse que antes trabalhava "traduzindo".|Ensinar do outro lado do espelho|t4|Funcionou. Todos sonharam ao contrário por uma semana.
heranca_m@5|A oficina do velho Ângelo|O marceneiro mais antigo da cidade morreu e deixou as ferramentas para vocês.|Pendurar todas, do jeito dele|qual4 fama5|O contorno de cada uma já estava desenhado na tábua. Só faltava a parede.|Dividir com os aprendizes da cidade|fama9|Há uma goiva dele em onze bancadas.
cadeira_m@4|A cadeira que voltou|Uma cadeira de vocês voltou, depois de anos, com uma perna quebrada e um pedido de desculpas.|Consertar de graça|fama6|A dona contou quem sentava nela. Vocês reforçaram as quatro.|Trocar por uma nova|cx-1 fama3|Ela levou a nova e pediu a velha de volta na semana seguinte.
livro_m@6|As medidas da cidade|{a} tem num caderno as medidas de seiscentas casas. O museu quer.|Emprestar|fama7|Expuseram aberto na cozinha de uma senhora, que foi ver a própria cozinha.|Copiar e guardar|t4 qual1|A cópia levou um ano. Acharam onze paredes que não existem mais.
greve_mm|O pó na garganta|A equipe não quer trabalhar enquanto não houver máscara para todos.|Dar razão e comprar|cx-3 t9|Dão bom-dia com voz limpa.|Pedir um mês|t-7|No dia vinte, você tossiu. Compraram no vinte e um.
teatro_m|O cenário impossível|Um teatro quer uma sala que desabe todas as noites e se arrume até a sessão seguinte.|Topar|cx8 fama6|Desabou trinta e duas vezes, linda. Na última, sem querer, antes da hora.|Fazer uma que só pareça desabar|cx6 qual2|O público gritou. O ator também, no ensaio.
ponte_m@1|A porta do quarto do filho|Um pai quer trocar uma porta em que o filho riscava a altura. O filho cresceu e não fala com ele.|Fazer a nova e devolver a velha limpa|fama7|Mandou a velha para o filho. O filho apareceu com o neto, para medir.|Transformar em mesa|fama5 cx2|As marcas ficaram em cima. Jantam contando centímetros.
centavos|O calote elegante|Um cliente famoso não paga há seis meses e indica vocês a todo mundo.|Mandar buscar a mesa, durante o jantar|cx4 fama4|Os convidados ficaram com os pratos no colo. Pagou antes da sobremesa.|Cobrar por carta, com humor|cx2 fama3|"A mesa sente saudade." Pagou, e pendurou a carta.
rival_m@1|O marceneiro da rua de baixo|O concorrente quebrou o braço no mês de maior movimento.|Entregar as encomendas dele, no nome dele|fama8 t2 cx-1|Voltou em abril com um presunto e um silêncio comprido.|Ficar com os clientes|cx8 fama-3|Vieram. {a} não cumprimenta você às segundas.
assinatura_m@7|O móvel sem dono|Num leilão aparece uma escrivaninha com a marca de vocês. Ninguém aqui lembra de ter feito.|Comprar|cx-3 t5|Dentro da gaveta, a letra de quem saiu há anos: "feito nas horas vagas".|Deixar seguir a vida|fama4|Foi arrematada por uma escritora. Vocês leem os livros dela com atenção.
`
}));
