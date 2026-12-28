/** VIDA 74 · Mercado: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('mercado', {
lugares: `
corredores|Corredores|prateleira prateleira placa +prateleira +carrinho +caixas +relogio
horta|Frutas e verduras|hortifruti balanca +hortifruti +sacos +lousa +planta
frios|Frios e açougue|freezer vitrine +balanca +geladeira +sino +queijos
caixas|Caixas|caixa carrinho +caixa +placa +banco +relogio +cafeteira
rua|Estacionamento|galpao carrinho +carro +caminhao +arvore +barraca +poste
`,
papeis: ["reposição", "caixa", "açougue e frios"],
treino: "Repor sem ruína|Caixa rápido|Frios|Açougue|Hortifrúti|Validade|Compras|Atender idosos|Empilhar caixas|Prevenção de perdas|Padaria|Contas",
obras: `
corredores|As prateleiras|largo||Alargar os corredores|10|Dois carrinhos passam. Duas vizinhas, também, mas param.|mov4
corredores|As prateleiras|placas|largo|Pôr placas que se entendam|2|"Coisas de lata" ajudou mais que "Enlatados e conservas".|mov3
corredores|As prateleiras|baixa|largo|Baixar as prateleiras|8|Descobriram a janela. E um senhor que dormia no corredor sete.|fama4 perda-2
corredores|O chão|liso||Trocar o piso|14|Os carrinhos pararam de cantar.|mov3 qual1
corredores|O chão|setas|liso|Pintar o caminho mais curto|1|Todos fazem o mais comprido, para conferir.|fama3
corredores|O estoque|fundos||Aumentar o depósito|16|Agora cabe um caminhão de papel. Deitado.|renda6 perda-2
horta|As bancas|molhar||Pôr água fina sobre as folhas|5|A alface acorda melhor que os funcionários.|qual4
horta|As bancas|madeira|molhar|Trocar plástico por caixotes de madeira|4|O tomate ficou mais bonito sem mudar nada. Como em foto.|mov3 fama2
horta|A feira|quarta||Fazer uma feira na quarta-feira|3|Gritam o preço da banana dentro do mercado. É permitido só às quartas.|mov5
horta|A feira|roca|quarta|Comprar de dez sítios da região|6|Cada caixa vem com um bilhete. "Colhido pelo Zé, com pressa."|qual3 fama4
frios|O balcão|vidro||Trocar o balcão refrigerado|12|O presunto parou de mudar de cor conforme a hora.|qual3 perda-2
frios|O balcão|senha|vidro|Pôr senhas no açougue|1|Ninguém mais discute quem chegou primeiro. Discutem o número.|mov3
frios|O açougue|corte||Ensinar os cortes num quadro|2|Um boi dividido como mapa. Há quem peça "um pouco de Goiás".|fama4
frios|O açougue|linguica|corte|Fazer a própria linguiça|7|A receita veio de um avô. Não se sabe de quem.|renda5 qual2
frios|O açougue|queijaria|vidro|Montar um canto de queijos|9|Dá para achar de olhos fechados.|mov4 fama3
caixas|A fila|mais||Abrir mais dois caixas|11|A fila sumiu e foi para o estacionamento.|mov5
caixas|A fila|banco|mais|Pôr cadeiras perto do caixa|2|Os maridos moram ali aos sábados.|fama4
caixas|A fila|rapida|mais|Fazer o caixa de dez itens|2|Um homem discutiu se dúzia de ovos é um ou doze. Venceu.|mov4
caixas|O caderno|fiado||Voltar a ter caderno de fiado|1|São quarenta nomes. Trinta e oito pagam. Os outros dois mandam doces.|fama6 cx-2
rua|A frente|sombra||Plantar árvores no estacionamento|4|Disputam as vagas da sombra desde as sete.|mov3 fama2
rua|A frente|entrada|sombra|Fazer uma rampa e portas largas|7|Uma senhora entrou sem ajuda pela primeira vez e fez questão de sair e entrar de novo.|fama7
rua|A entrega|carrinhos||Consertar a roda de todos os carrinhos|3|Eram noventa, e todos puxavam para a esquerda. Viraram gente séria.|fama4 mov1
rua|A entrega|casa|carrinhos|Entregar compras em casa|8|{a} já sabe em que armário vai o arroz de onze famílias.|renda7 mov2
rua|A entrega|caminhao|casa|Comprar um caminhão|22|Tem o nome do mercado e uma buzina que ninguém pediu.|renda9
rua|A frente|parquinho|entrada|Fazer um parquinho|6|As compras ficaram mais longas e os choros, mais curtos.|mov4
`,
ano: {
corredores: ["Uma ideia nos corredores", `
Esconder uma lata premiada|Reviraram o corredor três. A lata estava no dois.|cx3 fama3
Arrumar tudo por cor|Lindo. Ninguém achou o sal.|fama4 cx-1
Fazer uma noite de compras à luz de lanterna|Venderam muito chocolate.|cx5 fama3
Pôr música para dançar às seis|Um casal dançou entre os detergentes. Tinham vindo separados.|fama5
Fazer uma torre de latas|Tinha quatro metros. Caiu às onze e doze, sem vítimas, com plateia.|fama4 cx-1
Pedir que os clientes arrumem uma prateleira|Ficou mais lógica que as outras. Contrataram a ideia.|mov3
Abrir à meia-noite|Compra-se muito requeijão à meia-noite.|cx4
Fazer uma visita guiada para crianças|Uma perguntou de onde vem o preço. Ninguém respondeu bem.|fama4
Vender por peso o que sempre foi por pacote|Uma senhora comprou uma folha de louro. Uma.|fama5 mov1
Dar nomes de rua aos corredores|A "Avenida do Macarrão" tem trânsito.|fama3
Fazer uma corrida de carrinhos depois de fechar|{b} ganhou. O corredor cinco tem um risco no chão.|t7
Provar todos os cafés com os clientes|Ninguém dormiu no bairro. Conversou-se muito.|mov3 fama2
Tirar metade dos rótulos por um dia|As pessoas compraram pelo gosto. Houve surpresas com sardinha.|fama4
Pôr um banco no meio do mercado|Virou o lugar para esperar, pensar e fofocar.|fama3 mov1
Montar uma cesta para quem mora só|Meio pão, dois ovos, uma flor. Saiu mais que a de família.|mov4 fama4
Fazer um dia sem propaganda nenhuma|Deu para ouvir as geladeiras. E as pessoas.|fama3
`],
horta: ["Nas frutas e verduras", `
Vender as frutas tortas|A cenoura de duas pernas foi leiloada.|cx4 fama3
Deixar provar antes de levar|Um homem almoçou. Depois levou a melancia.|mov3
Trazer uma fruta que ninguém conhece|Tem espinhos e gosto de infância alheia.|fama4
Fazer sopa com o que murcharia amanhã|Servida na porta, às cinco. Acaba às cinco e dez.|perda-3 fama4
Fazer um concurso de abóboras|A vencedora teve de sair pela porta do depósito.|fama5
Dar receita junto com o maço|"O que se faz com isso?" vendeu mais acelga que nunca.|mov4
Vender mudas|A alface concorre conosco nas varandas agora.|cx3 fama2
Receber o agricultor no balcão|Apertou a mão de todo mundo. A mão parecia raiz.|fama5 qual1
Pôr preço de fim de feira às sete da noite|Há um público fiel, elegante e silencioso.|mov3 perda-2
Fazer suco na hora|O abacaxi mandou lembranças para o resto do quarteirão.|cx4
Ensinar a escolher melancia|Bateram em todas. Virou uma bateria de escola.|fama4 t2
Montar um arco de bananas na porta|Durou quatro horas, por motivos óbvios.|fama3
Fazer geleia do que amassou|Trezentos potes e {c} com cheiro de goiaba até sexta.|cx4 perda-2
Trocar legumes por minhocas com a escola|O adubo voltou em forma de rabanete.|fama4
Vender só o que é da estação|Reclamaram do morango em falta. O caqui se sentiu visto.|qual3 fama1
Fazer uma manhã de descasca|Quarenta avós descascando ervilha. O mercado inteiro escutou.|fama6
`],
frios: ["No açougue e nos frios", `
Ensinar a fazer churrasco na calçada|Vinte alunos, um cachorro e uma nuvem que obedeceu.|fama5 cx2
Fazer a tábua de queijos mais comprida do bairro|Dava a volta na padaria. Voltou vazia.|fama5 cx-1
Oferecer o osso para a sopa|Uma fila de panelas, todas com nome.|fama5
Provar presunto de olhos fechados|O mais barato venceu. O mais caro pediu recontagem.|mov3 fama2
Temperar a carne de domingo|Doze temperos, um segredo, meia cidade almoçando igual.|cx7
Fazer uma semana de peixe|Os gatos fizeram fila antes das pessoas.|cx4 mov1
Desossar um frango em público|{c} em quarenta segundos. Um cirurgião aplaudiu.|fama5
Vender em porções para uma pessoa|"Um bife." Ninguém mais tem vergonha de pedir um bife.|mov4 fama4
Fazer queijo na frente dos clientes|Demorou seis horas. Quatro pessoas ficaram até o fim.|fama4
Trazer um salame de outro país|Chegou com carimbo e muita autoestima.|mov2 qual2
Defumar no quintal|A roupa do varal do vizinho está uma delícia.|qual3 cx-1
Dar aula de panela de pressão|Perderam o medo. Uma perdeu a tampa.|fama4
Pesar com dois dedos a favor do cliente|Notaram. Ninguém disse nada, e todos voltaram.|fama5 cx-1
Fazer linguiça com recheio estranho|A de abacaxi dividiu famílias.|mov3
Servir caldo nas noites frias|Seguravam o copo com as duas mãos.|fama5
Escrever de que fazenda veio cada peça|Um cliente era vizinho de lá. Contou o nome do touro.|qual3 fama2
`],
caixas: ["Nos caixas", `
Fazer um caixa sem pressa|Contam moedas, contam histórias. É o mais cheio.|fama7
Embrulhar as compras para presente|Um pacote de arroz com laço fez alguém chorar.|fama4
Dar um minuto grátis no mercado|Uma avó encheu o carrinho de fraldas. O neto agradeceu.|fama6 cx-3
Adivinhar o jantar pelas compras|"Sopa e briga?" Acertaram os dois.|fama4
Tocar o sino a cada bebê que nasce|Tocou nove vezes. Uma, foi de alguém da fila.|fama5
Pôr balas sem propaganda|As mães mandaram flores.|fama4
Trocar o nome no crachá pelo apelido|"Trovão" atende muito bem.|t4 fama1
Fazer caixas falarem outra língua por um dia|Um marinheiro ouviu "bom dia" na dele depois de seis meses.|fama4
Arredondar os centavos para a creche|A creche tem teto novo.|fama8
Guardar compras esquecidas com bilhete|"Seu queijo sente a sua falta."|fama4
Fazer um campeonato de empacotar|{a} pôs vinte e seis itens numa sacola. Com o ovo em cima.|t4 fama2
Deixar um cliente ser gerente por um dia|Baixou o preço do sorvete e proibiu a música.|fama4 cx-1
Pesar os clientes na balança grande, por graça|Ninguém disse os números. O de um menino era "um saco e meio".|fama3
Contar piadas na fila|O próximo queria a mesma piada, para levar.|mov2 t2
Fazer uma caixa de reclamações com cadeado|A chave sumiu. Reclamaram da chave.|fama2 t1
Distribuir sacolas de pano feitas aqui|Voltam sozinhas, em volta de gente.|perda-2 fama4
`],
rua: ["O mercado no bairro", `
Fechar a rua para uma feira de comida|Quarenta barracas e um só garfo, no fim.|cx8 fama3
Levar compras à enchente|O caminhão entrou com água na porta e saiu com nomes escritos no pó.|fama10 cx-4
Fazer uma horta com a escola|A primeira cenoura foi comida com terra, em cerimônia.|fama5
Montar um presépio com frutas|O menino Jesus é uma manga. Ninguém comeu até o dia seis.|fama4
Patrocinar a festa junina|A fogueira foi de caixotes. O quentão, por conta da casa.|fama5 cx-2
Fazer uma corrida de sacos de batata|Um vereador caiu primeiro.|fama4
Emprestar o estacionamento para o circo|Um elefante de lona e um leão de verdade, muito velho e simpático.|fama5 cx3
Vender na praia por um verão|Voltaram com areia no caixa.|cx7
Trazer um papai-noel que mora no bairro|A barba é dele. As crianças puxaram para conferir.|mov4 fama3
Fazer um baile no estacionamento|Dançaram entre as linhas das vagas.|fama5 cx2
Dar cesta a quem perdeu o emprego|Um deles devolveu a cesta, cheia, um ano depois.|fama8 cx-2
Fazer mutirão para pintar a praça|Sobrou tinta. A farmácia agora é da mesma cor.|fama5
Trocar lixo separado por desconto|Uma família trouxe o sofá.|fama4 perda-1
Buscar os idosos de van às terças|Chegam arrumados. É um passeio, com alface.|fama7 mov2
Fazer um piquenique para os fornecedores|O do sal sentou com o do açúcar. Era a primeira vez.|t2 qual2
Colar receitas nos postes|Um cachorro leu, à maneira dele.|mov3
`]
},
tarefas: `
Pedir que {n} descubra por que o leite não sai|Estava atrás do pilar. Mudou de lugar, e de vida.|mov4
Pedir que {n} faça a vitrine do mês|Um navio de caixas de leite. Zarpou no fim do mês.|mov3 fama2
Pedir que {n} negocie com o vendedor de biscoitos|Saiu com desconto, um boné e quarenta amostras.|cx5
Pedir que {n} cuide do corredor do vinho|Leu todos os rótulos. Fala mais devagar agora.|mov3 eu3
Pedir que {n} veja quem está com dificuldade|Levou sete sacolas até sete portas.|fama5
Pedir que {n} conte o estoque|Faltavam três caixas e sobrava um guarda-chuva.|perda-3
Pedir que {n} anuncie as ofertas em voz alta|Tem voz de estádio. O melão esgotou.|cx4 fama1
Pedir que {n} treine os novos|Ninguém mais põe ovo embaixo.|t3 hab2
Pedir que {n} corte os preços do que vence|Um cálculo por hora, sem erro.|perda-3
Pedir que {n} converse com quem devolve tudo|Era solidão. Agora devolve menos e fala mais.|fama5
Pedir que {n} organize os carrinhos|Fila perfeita. Uma criança achou que era trem.|t2 fama2
Pedir que {n} acalme a briga do sábado|Era pelo último pudim. Dividiram.|fama4
Pedir que {n} visite o concorrente|Voltou com preços, um pão e certa inveja do piso.|mov2 qual1
Pedir que {n} escolha a fruta da semana|Escolheu o figo e brigou por ele.|mov3 eu4
Pedir que {n} atenda em sinais|Aprendeu com uma cliente. Já conta piadas.|fama6 hab2
Pedir que {n} arrume o depósito dormindo pouco|Encontrou o Natal de seis anos atrás, piscando.|perda-2 eu-2
Pedir que {n} faça o pedido da semana|Acertou tudo, menos o papel higiênico: há para dois anos.|cx-1 t3
Pedir que {n} prove as marcas novas|Deu nota a tudo, em estrelas e caretas.|qual3
Pedir que {n} leve a entrega mais difícil|Sexto andar, escada, melancia. Mandou lembranças.|fama3 cx1
Pedir que {n} ouça o bairro por uma semana|Querem pão mais cedo e luz no estacionamento.|mov4
`,
personas: `
Repõe como quem monta um quadro|Vira todos os rótulos para a frente. Até em casa.|Contou os passos: são onze quilômetros por dia sem sair daqui.|Sabe onde está tudo, inclusive o que você perdeu em outro lugar.|Quer desenhar a loja nova, do zero.|Dar uma semana e papel grande|2|mov7 qual3 eu20|O leite ficou no fundo e a flor na entrada. As pessoas passaram a chegar mais devagar.
Passa as compras no ritmo da conversa|Tem uma opinião sobre cada iogurte.|Viu crescer crianças pela altura no balcão.|Percebe quem está contando as moedas e se distrai de propósito.|Quer um caixa mais baixo, para quem usa cadeira de rodas.|Fazer o caixa|4|fama9 eu18|O primeiro cliente do caixa novo disse: "é a primeira vez que vejo a sua cara inteira".
Corta carne com delicadeza|Toca violino. Disse isso com a faca na mão.|Guarda os melhores ossos para os cachorros que conhece pelo nome.|Nunca se cortou. Bateu na madeira, e a madeira era o cepo.|Quer uma faca feita sob medida.|Encomendar a faca|3|qual5 eu24|Tem o cabo da cor do violino. Só corta às sextas, "para não gastar".
Grita as ofertas até em sonho|Acordou a casa anunciando pepino.|A voz chega até o ponto de ônibus. Já perderam ônibus por ela.|Ficou sem voz por uma semana. O mercado pareceu fechado.|Quer cantar no coral da cidade.|Liberar os ensaios|1|fama6 eu26|No concerto, o maestro pediu que ficasse na última fila. Ouviram do mesmo jeito.
Encontra validade vencida pelo cheiro da caixa|Tem um calendário na cabeça. Pergunte qualquer dia.|Tirou da prateleira um iogurte que "ia vencer no caminho".|Não joga nada fora em casa. A geladeira tem fila.|Quer que a sobra boa vá para quem precisa, todo dia.|Organizar a entrega diária|2|perda-4 fama9 eu18|Às oito da noite sai um carro cheio. Volta com as caixas lavadas e um desenho.
Conhece cada fruta por dentro|Encosta a orelha no melão. O melão se explica.|Veio da roça e ainda acorda com o galo do vizinho de lá.|Planta o que ninguém comprou no terreno dos fundos.|Quer uma horta de verdade nos fundos.|Cercar o terreno|5|qual4 fama4 eu22|A primeira alface andou doze metros até a prateleira. Venderam com o nome dela.
`,
papo: `
Disse que dá para saber que dia é pelo que as pessoas compram.
Contou que uma cliente chama todos os tomates de "querido".
Quer saber quem inventou a fila, e se esperou a vez.
Acha que os carrinhos escolhem a pessoa, e não o contrário.
Ficou cinco minutos na câmara fria só para ouvir nada.
Perguntou o que você compraria se pudesse levar uma coisa só. Você disse pão. "Resposta certa."
`,
sit: `
torre|A lista esquecida|Acharam no chão uma lista: "leite, vela, coragem, sabão".|Pendurar no mural|fama6|Alguém escreveu embaixo: "corredor quatro". Outra pessoa: "comigo também não tinha".|Separar os três que existem e esperar o dono|fama5|Veio uma moça. Levou os três. "A outra, já achei."
crianca_m|O menino perdido|Um menino de quatro anos está no corredor dos biscoitos, sem ninguém e sem pressa.|Anunciar em voz alta|fama4|A mãe veio correndo. Ele pediu mais cinco minutos.|Dar um colete e andar com ele|fama6 t3|Repôs uma prateleira. A mãe o encontrou trabalhando.
rede_m>rede_m2:4|O gigante chega|Um mercado imenso vai abrir a dez minutos daqui. Tem escada rolante.|Reunir os clientes e perguntar o que fazer|fama7 mov2|"Continuem sabendo o nosso nome." Compraram crachás para os clientes também.|Baixar tudo antes que ele abra|cx-9 mov5|Um mês glorioso e pobre.
<rede_m2|A escada parada|O gigante está fechando. A escada rolante parou no meio. O gerente de lá pede para conversar.|Contratar parte do pessoal deles|t3 mov5 cx-4|Chegaram onze pessoas e uma empilhadeira chamada Sônia.|Comprar o estoque barato|cx9|Vinte mil latas de ervilha. O bairro verdejou.
furto|O pacote no casaco|{b} viu uma senhora pôr um queijo no casaco. É cliente há anos.|Perguntar se precisa de ajuda|fama7|Precisava. O queijo entrou na conta do caderno. Depois, ela pagou, em bolo.|Fingir que não viu|perda1 t2|Voltou no dia seguinte e pagou dois queijos. "Um, eu esqueci."
greve_c|A estrada fechada|Os caminhoneiros pararam. As prateleiras estão ficando com eco.|Buscar nos sítios, com o próprio carro|fama7 cx-3|Vieram ovos, couve e um porco que não era para vir.|Limitar por família|fama4 t-1|Dois ovos por casa. Trocaram ovos no estacionamento, como figurinhas.
freezer_m|O freezer das três da manhã|O freezer grande pifou. São duzentos quilos de peixe e seis horas até abrir.|Chamar a rua para levar|fama8 cx-5|Às quatro da manhã, uma fila de pijamas e sacolas. Houve ensopado em trinta casas.|Alugar um caminhão frio|cx-7 qual1|O peixe viajou em volta do quarteirão até as nove.
preco|A etiqueta trocada|Uma televisão saiu pelo preço de um abacaxi. Foram cinco, antes de alguém notar.|Honrar o preço|cx-8 fama8|Um dos cinco voltou e pagou a diferença. Trouxe um abacaxi.|Pedir de volta|fama-5 cx1|Devolveram duas. As outras já estavam passando o jogo.
casamento_m|O pedido no corredor três|Um rapaz quer pedir a moça em casamento onde se conheceram: entre o arroz e o feijão.|Fechar o corredor e encher de flores|fama8 cx-1|Ela disse sim. O anel estava no saco de arroz. Levou quarenta minutos.|Emprestar o alto-falante|fama6|O mercado inteiro segurou a respiração. Alguém gritou "aceita!" dos congelados.
rato_m|A visita noturna|Alguém come os biscoitos de noite. Abre o pacote com cuidado e fecha de novo.|Ficar de vigia com {a}|t5 perda-2|Era o guarda. Pediu desculpas de boca cheia. Agora tem um pacote com o nome.|Trocar o guarda|cx-1|O novo gosta de queijo.
produto|O sabonete da vizinha|Uma vizinha faz sabonete na cozinha e pergunta se pode vender três aqui.|Pôr na entrada|fama5 mov2|Hoje são trezentos por mês e uma fábrica pequena no quintal dela.|Comprar os três para o banheiro|t2 fama2|Os clientes perguntam onde compra o cheiro.
aposentado_m@2|O empacotador de setenta anos|Um homem de setenta anos pede trabalho. Diz que a casa ficou grande.|Contratar para as manhãs|fama7 t5 cx-1|Empacota devagar e bem. As pessoas escolhem a fila dele.|Convidar para o café de todo dia|fama5|Vem às oito. Às nove, está arrumando a prateleira. Ninguém pediu.
queijo_premio|O queijo da serra|Um produtor tímido deixou um queijo no balcão e saiu sem falar o preço.|Correr atrás dele|qual4 fama3|Ficou vermelho, disse um preço baixo demais. Vocês disseram o certo.|Pôr para provar e ver|mov4|Acabou em nove minutos. O bilhete com o endereço estava embaixo do queijo.
chuva_m|O teto e a chuva|Entrou água no corredor cinco. O papel higiênico bebeu tudo.|Refazer o telhado|cx-13 qual2|Lá em cima havia sete bolas e uma pipa.|Baldes, e oferta de papel molhado|cx1 fama2|"Já vem úmido", dizia o cartaz.
politico|O comício entre as bananas|Um candidato quer apertar mãos no mercado no sábado de manhã.|Deixar, se empacotar por uma hora|fama5|Pôs o ovo embaixo. Perdeu nove votos e ganhou um conselho.|Dizer que aqui só se vende comida|fama4 t2|Voltou como cliente. Compra pão integral e parece mais humano.
bebe_m|O parto nos laticínios|Uma cliente entrou em trabalho de parto perto do iogurte. Não vai dar tempo.|Fechar o corredor e chamar quem souber|fama9 t5|Uma parteira aposentada comprava ricota. Nasceu às dez e quarenta. Quase três quilos, na balança do hortifrúti.|Levar de carro, voando|fama7|Nasceu na rampa do hospital. {c} dirigiu e desmaiou depois.
imposto_m|A caixa de notas|O contador descobriu uma caixa de notas de anos, embaixo da escada. Falta pagar coisa.|Pagar tudo de uma vez|cx-11 fama1|A caixa virou floreira.|Parcelar|cx-6|São vinte e quatro meses. {b} risca na parede.
lista_velha@3|A lista igual|Um senhor compra a mesma lista há anos. Hoje levou metade.|Perguntar|fama6|A mulher se foi. {b} passou a separar receitas para um.|Pôr a outra metade na sacola|fama4 cx-1|Ele devolveu a metade. E ficou para conversar.
gerente_m@4|A proposta de {a}|{a} quer cuidar da loja inteira por uma semana, sem você entrar.|Entregar as chaves|t8 mov2|Você passou em frente quatro vezes. Estava melhor arrumado.|Fazer juntos|t5|Descobriram que discordam sobre os biscoitos e concordam sobre o resto.
terreno@5|O terreno de trás|O terreno dos fundos está à venda. Uma igreja, um estacionamento e vocês querem.|Comprar|cx-20 mov6 renda6|A igreja reza agora com vista para as docas. Convivem bem.|Dividir com a igreja|cx-9 fama6 mov2|Eles usam aos domingos; vocês, no resto. O padre abençoou os congelados.
fila_nova|A mulher que fura fila|Todo sábado, a mesma senhora fura a fila. Todo sábado, a mesma discussão.|Dar a ela um caixa só dela|fama6|Ficou sem graça. No outro sábado, foi para o fim da fila e fez amizades.|Pedir que explique|fama4|Tem um filho esperando no carro, que não pode ficar só. A fila abriu alas.
ovos@1|Três mil ovos|Chegaram três mil ovos. O pedido era de trezentos.|Fazer a semana do ovo|cx3 mov3|Omelete, pudim, ovo na praça. Sobrou um. Está emoldurado.|Devolver|cx-1|Voltaram dois mil e quatrocentos e um motorista muito calado.
fornecedor_velho@6|O último caixote|O homem que traz verdura desde o começo veio avisar que é a última vez. As mãos não fecham mais.|Contratar o filho dele|qual2 fama4|O filho traz o caixote e o recado do pai: "aperta não, menino".|Dar uma festa entre as alfaces|fama6 t4|Chorou, riu e reclamou da qualidade do tomate dos outros.
noite_m@2|A luz do depósito|{c} está dormindo no depósito há uma semana, entre os sacos de arroz.|Ajudar a achar um quarto|cx-4 t10|Mora na rua de trás. Levou um saco de arroz, por saudade.|Oferecer o escritório até resolver|t6|Resolveu em um mês. O escritório ficou mais arrumado do que nunca.
concurso_m|A melancia de quarenta quilos|Um sitiante trouxe uma melancia gigante e quer que adivinhem o peso.|Fazer o concurso|fama5 mov3|Venceu uma menina de seis anos, por cem gramas. Não quis a melancia. Quis a balança.|Cortar e dar a todos|fama6 cx-1|Cento e doze fatias e um concurso de sementes, não planejado.
muro|O recado no muro|Alguém escreveu no seu muro: "obrigado pelo fiado de 12 de maio".|Deixar|fama6|Outros escreveram embaixo. O muro inteiro é uma conversa.|Procurar no caderno quem era|t4 fama3|Eram três nomes naquele dia. Resolveram não perguntar.
pombo|O pombo do corredor dois|Um pombo mora no teto há onze dias e tem gosto refinado para granola.|Abrir as portas e pôr trilha de milho|fama4|Saiu andando, pela porta, como cliente.|Chamar um especialista|cx-2 qual1|O especialista era um menino de doze anos. Muito bom.
`
}));
