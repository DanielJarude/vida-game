/** VIDA 74 · Hotel: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('hotel', {
lugares: `
recepcao|Recepção|recepcao poltrona chaves relogio +planta +malas +quadro +piano +estante
quartos|Quartos|camas janela quadro +poltrona +vaso +espelho +luz
cafe|Café|mesas paes luz +cafeteira +mesao +vaso +quadro
jardim|Jardim|fora jardim arvore +piscina +banco +passaro +canteiro
rua|Cidade|sede poste arvore +barraca +malas +onibus +canteiro
`,
papeis: ["gerência","governança","recepção"],
treino: "Vinhos|Arrumação|Inglês|Contas de hotel|Manutenção|Espanhol|Comandar gente|Lavanderia|Francês|Cerimonial|Flores|Sinais|Primeiros socorros|Segurança|Lidar com reclamação|Arquitetura antiga|Piscina|História da cidade|Eventos|Massagem|Reservas|Outra língua|Jardinagem|Cafés",
obras: `
recepcao|O balcão|sino||Consertar a campainha do balcão|0|Uma criança tocou quarenta vezes. Está consertada.|sf1 fama1
recepcao|O balcão|livro|sino|Abrir um livro de hóspedes|1|Na primeira página, alguém escreveu só: "Voltei".|fama4
recepcao|O balcão|chaveiro|sino|Mandar fazer chaveiros de madeira|2|Sumiram catorze. Chegam pelo correio, com pedidos de desculpas.|fama3
recepcao|O balcão|noite|livro|Abrir a recepção a noite toda|8|Entre três e quatro da manhã, só chegam histórias.|sf3 renda3
recepcao|O elevador|elevador||Reformar o elevador antigo|15|Tem porta de grade e um banquinho. Há quem suba sem ter quarto lá em cima.|sf2 fama4
recepcao|O elevador|ascensor|elevador|Contratar um ascensorista|7|Dá notícias do dia entre um andar e outro.|fama5
recepcao|O saguão|poltronas||Trocar as poltronas|6|Um hóspede perdeu o trem nelas. Agradeceu.|sf2
recepcao|O saguão|piano|poltronas|Comprar um piano de cauda|14|Veio pela janela. Dois hóspedes sabem tocar e se odeiam.|fama6
recepcao|O saguão|lareira|poltronas|Reacender a lareira|9|Havia uma carta para o Papai Noel na chaminé, de 1962. Responderam.|fama5 renda3
quartos|As camas|colchao||Trocar os colchões|16|A primeira reclamação foi de quem perdeu a hora.|qf4
quartos|As camas|travesseiro|colchao|Criar um cardápio de travesseiros|3|São sete. O mais pedido é o "igual ao de casa".|qf2 fama3
quartos|As camas|cortina|colchao|Pôr cortinas que escurecem de verdade|5|Um hóspede dormiu dezesseis horas e perguntou que dia era.|qf2
quartos|Os banheiros|banheira||Restaurar as banheiras com pés|12|Uma delas tinha andado. Ninguém explicou.|qf3 fama2
quartos|Os banheiros|sabonete|banheira|Fazer sabonete próprio|3|Levam todos. Era a ideia: vai o nome da casa junto.|fama4 renda2
quartos|Os quartos com nome|nomes||Dar nome aos quartos|1|O "Saudade" está sempre reservado. O "Trabalho", nunca.|fama4
quartos|Os quartos com nome|suite|nomes|Juntar dois quartos numa suíte|13|A primeira hóspede ficou numa ponta só, por educação.|renda8
quartos|Os quartos com nome|torre|suite|Abrir o quarto da torre|18|Tem cento e dois degraus e uma lista de espera.|renda7 fama5
quartos|O silêncio|vedar||Vedar as janelas|7|Descobriram que o barulho era de dentro.|qf2
quartos|O silêncio|ronco|vedar|Fazer um andar só para quem ronca|2|É o andar mais animado do hotel.|fama5 qf1
cafe|A mesa do café|pao||Assar o próprio pão|4|Os hóspedes descem de pijama, em fila, pelo cheiro.|sempre2 fama2
cafe|A mesa do café|geleia|pao|Servir geleias da região|2|A de jabuticaba causou uma mudança de endereço.|sempre2
cafe|A mesa do café|abrir|geleia|Abrir o café para a cidade|5|A mesa do canto virou gabinete do vereador.|renda7
cafe|A mesa do café|cha|abrir|Servir um chá às cinco|3|Quatro senhoras fundaram um partido.|renda4 fama3
cafe|A copa|copa||Reformar a copa|9|Agora cabem três pessoas e uma discussão.|sf1 t5
cafe|A copa|cesta|copa|Montar cestas de piquenique|3|Vão cheias e voltam com flores.|renda4
cafe|A copa|sobra|copa|Dar o que sobra à escola|0|O bolo de segunda chega às nove. Às nove e um, acabou.|fama5 perdaf1
jardim|O jardim|grama||Contratar um jardineiro|5|Ele fala com as roseiras. Elas respondem em maio.|fama3 sempre1
jardim|O jardim|labirinto|grama|Plantar um labirinto|8|É pequeno. Mesmo assim, houve um resgate.|fama7
jardim|O jardim|rede|grama|Pendurar redes|1|Uma está ocupada desde quinta-feira.|sempre2
jardim|O jardim|estrelas|rede|Comprar um telescópio|4|Viram Saturno e o vizinho do quinto andar. Agora há uma regra.|fama5
jardim|Os bichos|pavao||Aceitar um pavão|2|Chama-se Gerente. Grita às cinco e ninguém o demite.|fama4 t2
jardim|Os bichos|lago|pavao|Fazer um lago com carpas|7|A maior tem nome, conta e uma cadeira ao lado.|fama4
jardim|O coreto|coreto||Restaurar o coreto|8|Cabem seis músicos magros.|fama4
jardim|O coreto|casar|coreto|Fazer casamentos no coreto|4|Choveu em nove. Os nove ainda estão casados.|renda9
rua|A frente|toldo||Pôr um toldo com o nome|4|O vento levou até a praça. Foi a melhor propaganda do ano.|fama4
rua|A frente|bicicletas|toldo|Emprestar bicicletas|5|São dez. Voltam onze.|sempre2 fama3
rua|A frente|onibus|bicicletas|Comprar um ônibus antigo|15|Busca os hóspedes na estação e, às vezes, quem só quer passear.|renda5 fama6
rua|A cidade|guia||Escrever um guia da cidade|2|Tem um capítulo sobre a melhor sombra.|fama4
rua|A cidade|parceria|guia|Combinar passeios com os vizinhos|1|O sapateiro virou atração. Pede silêncio aos turistas.|renda4 fama3
rua|A cidade|festival|parceria|Criar um festival|12|Três dias, quatro palcos e ninguém dormiu, nem no hotel.|fama10 renda3
`,
ano: {
recepcao: ["Uma chegada diferente", `
Receber todos com um bilhete escrito à mão|Um hóspede guardou por oito anos o de outro hotel. Agora tem dois.|fama5
Dia de trocar de quarto com o vizinho|Dois casais trocaram e não quiseram destrocar.|fama4
Dar a cada hóspede o nome de um personagem|O detetive achou de verdade um anel perdido.|fama5 t2
Uma noite sem luz elétrica|Reclamaram quando a luz voltou.|fama5 cx1
Quem chega escolhe quanto paga|A média foi maior que a tabela. Um pagou com um desenho.|fama6 cx2
Receber só quem viaja sem companhia|No jantar, havia uma mesa só, de vinte e dois.|fama6
Sortear uma suíte|Ganhou quem tinha pedido o quarto mais barato. Não desfez a cama, de pena.|fama4 cx-1
Guardar cartas para o ano que vem|Os hóspedes escrevem para si. Um pediu a carta de volta, chorando e rindo.|fama6
Uma recepção de pantufas|Há quem tenha ido embora com elas nos pés.|cx-2 fama5
Hóspede mais antigo tem festa|Veio pela primeira vez em 1959 e lembrava o preço.|fama5 t3
Baile no saguão|O piano aguentou. O joelho de {a}, não.|fama4 cx2
Abrir o cofre esquecido|Tinha outra chave dentro.|t5
Uma caça ao tesouro|O tesouro foi achado pelo carteiro, que não estava jogando.|fama5
Dia dos reencontros|Duas amigas não se viam desde a escola. Pediram quartos com parede fina.|fama5
Atender como em 1920|Ninguém achou o Wi-Fi, e ninguém procurou.|fama4 t3
Um concurso de histórias de viagem|Venceu quem perdeu tudo menos o chapéu.|fama4
Hospedar uma família que perdeu a casa|Ficaram dois meses. As crianças sabem todos os atalhos.|fama7 cx-4 t5
Uma foto de cada chegada|A parede é a mais visitada da cidade.|fama5
Troca de livros no saguão|Alguém deixou um manuscrito. Sem nome. É muito bom.|fama4
Um porteiro de sete anos por um dia|Barrou o prefeito, por causa do sapato.|fama6 t3
`],
quartos: ["Nos quartos", `
Um quarto decorado por crianças|O sol fica no teto. Adultos pedem esse quarto.|fama4 apelo2
Dormir uma noite em cada quarto|O sete tem uma goteira que toca em dó.|q4
Fazer um quarto sem relógio|A saída é "quando acordar". Foi às três da tarde.|apelo4
Trocar os quadros por fotos da cidade|Uma hóspede reconheceu o avô, atravessando a rua.|fama5
Um quarto para escrever|Tem mesa, luz e nenhum espelho. Saíram dois romances e uma demissão.|apelo5
Lençóis lavados com lavanda|O jardineiro reconheceu a planta e pediu satisfações.|q3
Reviver o quarto de 1930|Acharam o papel de parede original embaixo de cinco outros.|fama5 cx-2
Pôr um diário em cada gaveta|No do vinte e um, dois desconhecidos conversam há meses.|fama6
Um quarto para quem tem medo de escuro|É reservado por adultos, em voz baixa.|fama5
Testar camas com um lutador de sumô|Uma sobreviveu. Compraram essa.|q4 fama2
Fechar um andar para consertar tudo|Rangia por causa de um gato embaixo do assoalho. Vive bem.|q5 cx-3
Um quarto azul|Acalma tanto que um hóspede esqueceu a reunião.|apelo3
Pedir à equipe que escolha a decoração|Há um quarto com um remo. Ninguém sabe.|t6
O quarto do hóspede que não veio|Pagou e sumiu. Deixam uma flor toda sexta-feira.|fama4 t2
Travesseiros recheados com ervas|Alguém tentou fazer chá.|q3 fama1
Fazer cortinas com vestidos antigos|Uma senhora quis dançar com a janela.|fama4
Um quarto para duas famílias amigas|Saíram falando uma da outra.|cx4
Barulho de chuva a pedido|{a} sobe ao telhado com um regador.|fama4 t3
Abrir as janelas todas ao mesmo tempo|A cidade parou para ver. O hotel suspirou.|fama4 q1
Escrever a história de cada quarto|A do nove é proibida para menores e muito lida.|fama5
`],
cafe: ["À mesa", `
Um café da manhã às três da tarde|Finalmente alguém entendeu os músicos.|cx3 fama3
Cada hóspede ensina um café do seu país|O sexto levava sal. Ninguém deixou no copo.|fama5
Café na cama para todos|Quarenta bandejas, uma escada e nenhuma vítima.|fama5 t-2
Ovos de quarenta jeitos|O número trinta e um é proibido por lei municipal.|fama4
Jantar com um desconhecido|Duas sociedades e um processo.|fama5
Um bolo do tamanho da mesa|Precisou sair pela janela.|fama4 cx-1
Servir o cardápio da inauguração|Havia "língua fria". Venderam onze.|fama4 cx1
Noite de fondue|Perderam-se nove pães e uma aliança.|cx4
Chá com a pessoa mais velha da cidade|Ela corrigiu a placa da praça.|fama4
Fazer manteiga com as crianças|Bateram até o braço cansar. Comeram com colher.|fama4
Uma mesa no telhado|Doze lugares, uma vista e muitas pombas.|cx3 fama4
Café com notícias lidas em voz alta|Vaiaram a previsão do tempo.|fama3
Jantar de despedida do verão|Uma hóspede quis pagar o verão também.|cx4 fama2
Concurso de geleias|Houve denúncia de açúcar comprado.|fama4
Pão com nome do hóspede|Um chamava-se Maximiliano. O pão era enorme.|fama5
Só frutas da rua|Aprenderam que a árvore da esquina dá lichia.|apelo3 cx1
Aprender a servir com luvas|Quebraram seis xícaras, com muita elegância.|s3 cx-1
Ceia para quem não tem com quem|Faltou cadeira. Sobrou companhia.|fama7 cx-2 t4
Um jantar de cinco cidades|Um prato de cada, trazido por quem nasceu lá.|fama4 apelo2
Tomar café na rua com os garis|Contaram qual hóspede joga fora os mapas.|fama4 t3
`],
jardim: ["No jardim", `
Plantar uma árvore por casamento|São seis. Uma foi replantada em separado.|fama4
Ópera ao ar livre|O pavão entrou no terceiro ato e recebeu flores.|fama6 cx-2
Aula de ioga ao amanhecer|O instrutor perdeu a hora. Todos respiraram mesmo assim.|fama4
Um acampamento no gramado|Pagaram mais para dormir pior. Muito felizes.|cx4 fama3
Festa das lanternas|Uma subiu e ainda não desceu.|fama6
Partida de xadrez com peças humanas|O bispo foi comido e pediu almoço.|fama5
Observar pássaros|Trinta e uma espécies. O Gerente não gostou das outras trinta.|apelo3 fama2
Uma noite de contos|O final foi interrompido pela chuva. Voltaram para ouvir.|fama4
Pintar o jardim|Vinte telas, e em todas o pavão está maior.|fama4
Regata no lago|Barcos de papel. Venceu a conta de alguém.|fama4 t2
Um relógio de sol|Atrasa nos dias nublados.|fama3
Concerto de sapos|Não foi planejado. Houve bis.|fama4
Colheita de lavanda|A equipe cheirou bem até o Natal.|t5 apelo2
Um bazar das bordadeiras|Venderam até a toalha da mesa em que vendiam.|cx4 fama3
Dançar descalço|Dois espinhos e muitos pares.|fama4
Um balanço para adultos|A fila tem um juiz e duas avós.|fama5
Esconder poemas nas árvores|Um hóspede respondeu com outro, na mesma árvore.|fama5
Casar de novo quem já é casado|O padre perguntou se tinham certeza. Pensaram.|cx4 fama3
Construir um espantalho elegante|Usa cartola e já recebeu correspondência.|fama3 t3
Um dia de não pisar na grama|A grama agradeceu. O jardineiro chorou.|t4 apelo2
`],
rua: ["O hotel na cidade", `
Hospedar uma companhia de circo|O trapezista não usou as escadas nenhuma vez.|cx5 fama5
Convidar a cidade para dormir uma noite aqui|Os vizinhos descobriram que moram perto de um hotel.|fama7 cx-2
Receber um congresso de mágicos|Não acharam a conta. Nem a mesa.|cx3 fama4
Passeio noturno com lamparinas|O guia se perdeu e melhorou.|fama5
Uma excursão da terceira idade|Foram os últimos a dormir em todas as noites.|cx6 t2
Adotar a praça em frente|O busto ganhou nariz, e a praça, namorados.|fama6 cx-2
Hospedar um time inteiro|Perderam o jogo e ganharam o torneio de almofadas.|cx5
Escrever cartões-postais para desconhecidos|Responderam de onze países.|fama6
Receber estudantes de fora|Um ficou. Trabalha na padaria e fala como a padaria.|fama4 cx2
Filmar um comercial|O ator principal foi o elevador.|cx7
Um passeio só para ouvir a cidade|O sino, a feira, o mar que não existe. Alguém ouviu.|fama4
Combinar com a estação de rádio|O locutor transmite da banheira do dezesseis.|fama5
Fazer uma feira de malas perdidas|Uma mulher comprou a própria mala.|cx4 fama3
Hospedar um escritor em segredo|O livro tem um hotel. O dono é antipático. Não é você, disse ele.|fama6
Dar abrigo numa noite de frio|O saguão nunca teve tanto silêncio bom.|fama7 cx-1 t4
Maratona pelos corredores|Seis andares, quarenta voltas, uma camareira campeã.|fama4 t5
Um mapa desenhado pelas crianças|Marca três sorveterias e uma casa mal-assombrada. É aqui.|fama5
Receber uma delegação estrangeira|A bandeira estava de cabeça para baixo. A deles também.|cx5 fama2
Contar a história do hotel na escola|Perguntaram onde fica o fantasma. {a} levantou a mão.|fama4 t3
Trocar de hotel com um colega de outra cidade|Voltaram com quatro ideias e um roupão que não é nosso.|q3 fama2
`]
},
tarefas: `
Pedir uma inspeção surpresa|Achou uma teia num lugar que não existia.|q4
Pedir que receba uma pessoa muito importante|Era o encanador, de terno. Ficou para o jantar.|fama4 eu4
Pedir que escreva as regras da casa|São três, e uma é sobre o pavão.|s3 t2
Pedir que acalme dois andares em guerra|Trocou os dois de andar. Agora sentem saudade.|fama4
Pedir que ensine a dobrar um lençol de elástico|Ninguém conseguiu. {n} dobrou, sorrindo, devagar.|t4 q2
Pedir que corte despesas sem ninguém notar|Só o contador notou, e mandou flores.|cx7
Pedir que organize um funeral|Foi bonito. A viúva reservou o mesmo quarto para o ano que vem.|fama5
Pedir que descubra o fantasma do terceiro andar|É a cortina. {n} pediu que você não contasse.|fama4
Pedir um plano para a baixa estação|Tinha um pronto, encadernado, à espera da pergunta.|cx5 eu6
Pedir que hospede a própria família|A mãe de {n} refez as camas.|eu10
Pedir que prove todos os travesseiros|Entregou o relatório na manhã seguinte. Tarde da manhã.|q3 eu5
Pedir que treine a equipe no escuro|Quando faltou luz, ninguém tropeçou. Só você.|s4
Pedir que fale com a vizinhança sobre o barulho|Voltou com um acordo e uma torta.|fama4
Pedir que escolha as flores|Proibiu os lírios. Há uma história, e não vai contar.|q2 fama2
Pedir que cuide de um hóspede doente|Fez uma canja e uma amizade por correspondência.|fama5
Pedir que decida o uniforme novo|É azul. Os hóspedes pedem informação a quem está de azul na rua.|t4 fama1
Pedir que resolva uma reserva duplicada|Pôs os dois em suítes separadas e a culpa em si.|fama4 cx-1
Pedir que ache o que está fazendo barulho|Era um relógio de bolso, dentro de uma parede.|q3 fama2
Pedir que conte a história da casa aos novos|Levou uma tarde. Dois anotaram, um chorou.|t6
Pedir que escolha quem vai suceder|Mandou a pessoa arrumar o quarto doze e ficou olhando.|t5
Pedir que arrume o quarto mais difícil|Havia confete dentro do cofre. Ninguém sabe a senha.|hab3
Pedir um bicho novo de toalha|O pavão ficou tão bom que o Gerente se apaixonou.|fama4
Pôr {n} para cuidar da torre|Sobe cento e dois degraus. As pernas têm fã-clube.|hab3 q1
Pedir que limpe os lustres|Contou oitocentos e quatro cristais e um sapato.|q3
Pedir que ensine quem chega a fazer uma cama|O segredo é o canto. {n} jura por isso.|t4 hab2
Pedir que ache o par das meias perdidas|Reuniu trinta e uma. As outras seguem livres.|t5
Pedir que lave as cortinas todas num dia|O hotel ficou nu. Vieram fotografar.|q3 fama2
Mandar {n} dormir num quarto e avaliar|Escreveu "bom" e onze páginas.|q4 eu5
Pedir que conserte a janela que assobia|Consertou. Um hóspede sentiu falta da melodia.|q2 hab2
Pedir que decore a árvore de Natal|Pôs chaves antigas. Há quem procure a sua.|fama5
Pedir que devolva algo esquecido|Era um violino. {n} viajou quatro horas e ouviu um concerto.|fama6 eu5
Pedir que cuide das plantas do saguão|Fala com elas. Uma floresceu fora de época, por educação.|q2 eu4
Pedir que ajude no casamento|Segurou o véu, o bolo e o tio.|fama3 cx3
Pedir que pinte um corredor|É verde. Era para ser outro verde. Ficou esse.|q3 hab2
Pedir que descubra quem alimenta o pavão|Todos. Por isso ele está assim.|t4
Pedir que organize o porão|Achou o letreiro de 1931. Acende.|fama5
Pôr {n} para servir o café|Lembrou de quem não come queijo. Eram quatro.|s3 hab3
Pedir que teste a banheira nova|Levou uma hora e saiu sem relatório.|eu8
Pedir que conte os degraus|São diferentes para subir e descer. Contou nove vezes.|t3 fama2
Pedir que prepare o quarto de uma criança com medo|Deixou uma lanterna e um guarda de toalha.|fama6 hab3
Pedir que adivinhe o que cada hóspede precisa|Entregou um guarda-chuva a quem ia sair. Choveu.|fama5
Pedir que atenda uma reclamação de uma hora|No fim, o hóspede pediu desculpas ao hotel.|fama4 hab2
Pedir que decore os nomes de um ônibus inteiro|Quarenta e quatro. Confundiu só dois Josés.|s3 hab3
Pedir que venda a suíte|Descreveu a luz da manhã. Venderam até março.|cx7
Pedir que ache um hóspede perdido na cidade|Estava na padaria e não queria ser achado.|fama4
Pedir que escreva a placa do dia|"Hoje: sol. Amanhã: você ainda aqui?"|fama4
Pedir que cuide da recepção à noite|Entre as três e as quatro, ouviu uma vida inteira.|eu4 fama3
Pedir que traduza um bilhete de amor|Traduziu e melhorou. Casaram.|fama6
Pedir que negue um quarto com gentileza|A pessoa agradeceu e reservou para o mês seguinte.|s3 cx2
Pedir que leve malas até a torre|Desceu sem fala e com uma gorjeta à altura.|eu3 cx1
Pedir que responda às avaliações|A que dizia "muito silencioso" recebeu uma página em branco.|fama6
Pedir que receba um hóspede disfarçado|Era um crítico. {n} soube pelos sapatos e não disse.|fama7
Pedir que organize as chaves|Sobrou uma, que não abre nada. Tentaram tudo.|sf1
Pedir que ensine a cidade a um recém-chegado|Terminaram no mirante, de madrugada, discutindo sopa.|fama4 eu3
Pedir que ligue para quem não voltou|Um disse: "eu ia ligar hoje".|cx5
Pedir que aprenda uma saudação por mês|Já dá bom-dia em doze línguas. Boa-noite, em nenhuma.|hab4 fama2
Pedir que guarde um segredo de hóspede|Guardou. Nem você sabe que havia um.|fama4
Pedir que resolva um táxi que não vem|Levou de bicicleta, com mala e tudo.|fama5
Pedir que entregue uma carta à mão|A pessoa abriu, leu e abraçou {n}. Depois explicou.|eu8
Pedir que toque o piano do saguão|Só sabe uma. Agora todos sabem essa.|fama3 t3
`,
personas: `
Passa o dedo nos móveis e olha para você|Sabe, pela cama, se o hóspede dormiu feliz.|Lembra o número do primeiro quarto que arrumou na vida: doze.|Nunca dormiu num quarto do hotel. Diz que perderia o respeito.|Quer dormir uma noite no quarto doze.|Dar a noite no doze|1|hab6 eu38|Desceu às onze da manhã, de roupão. Entregou uma lista com nove defeitos.
Faz bichos com as toalhas|O elefante é fácil. Está tentando um polvo.|Achou um diário embaixo de um colchão. Leu só a primeira linha. Não disse qual.|Canta nos corredores. Um hóspede pediu bis pela parede.|Quer dar aulas de dobrar toalhas aos hóspedes.|Abrir a aula de toalhas|1|fama7 eu26|O polvo saiu na sexta aula. Tinha nove braços.
Fala cinco línguas e mente em nenhuma|Atendeu um hóspede em esperanto. Só havia duas pessoas na cidade que falavam.|Adivinha a profissão pela mala. Errou uma vez: era ladrão.|Escreve cartões-postais daqui para si, e finge surpresa quando chegam.|Quer um mês de férias para ver outro hotel por dentro.|Dar o mês|3|hab6 eu36|Voltou com onze ideias e uma toalha dobrada de um jeito que ninguém desfaz.
Usa luvas e tem opinião sobre as suas|Diz que trabalhou num navio. Ainda anda balançando.|Conhece quatro reis. Um deles era do baralho, esclareceu.|Escreve cartas toda semana, à mão, em papel do hotel.|Quer reabrir a biblioteca do segundo andar.|Reabrir a biblioteca|9|fama7 apelo6 eu12|Há mais livros do que quando abriu. Os hóspedes deixam.
Catorze minutos por quarto|Guarda o que esquecem. Há uma perna de pau.|Conta as novidades de casa a cada hóspede do terceiro andar.|Diz que quem arruma a própria cama está escondendo alguma coisa.|Quer fazer um museu dos objetos esquecidos.|Montar o museu|3|fama10 eu24|A perna de pau é a estrela. Um dia, apareceu o dono, a pé.
Lembra o quarto de cada hóspede|Testaram com nove nomes. Acertou dez.|Escreve as reservas a lápis. Diz que gente muda de ideia.|Um casal que {n} recebeu em lua de mel voltou para brigar no mesmo quarto. Fizeram as pazes.|Quer chaves pesadas, de metal, com o número gravado.|Mandar fazer as chaves|3|fama7 eu28|Pesam meio quilo. Ninguém mais leva embora por engano, só de propósito.
Resolve antes de contar|Tem um plano para incêndio, um para enchente e um para sogras.|Diz que um hotel é um avião que não sai.|Dormiu quatro horas em três dias. Você tirou a prancheta das mãos de {n}.|Quer um fim de semana por mês sem ninguém chamar.|Cobrir um fim de semana por mês|0|eu36|No primeiro, {n} passou aqui nove vezes. No quarto, nenhuma. Você foi ver se estava bem.
Conserta o que não estava quebrado|Conhece cada degrau que range. Toca neles uma marcha.|Tem alergia a penas e nunca reclamou dos travesseiros.|Desentupiu uma pia e achou um dente de ouro. Está no cofre.|Quer uma oficina no porão.|Ceder o porão|4|hab14 eu24|Nada range mais. {n} sentiu falta e pôs um degrau de volta.
Carrega três malas e uma conversa|Decorou os horários de todos os trens. Não há mais trem.|Quer conhecer os lugares de onde os hóspedes vêm. Tem uma lista.|Ganhou uma gorjeta em moeda estrangeira. Vale um café ou uma casa, não sabe.|Quer guiar os hóspedes pela cidade.|Dar a {n} o passeio das dez|2|apelo9 hab10 eu12|Inventa metade. A cidade começou a comemorar as datas inventadas.
`,
papo: `
Contou que já ouviu quatro pedidos de casamento pela porta. Um foi recusado.
Sabe quem vai pedir mais toalha antes de a pessoa falar.
Acha que cada andar tem um clima. O segundo anda triste.
Quer se hospedar num hotel e não reparar em nada. Não consegue.
Guarda um cartão-postal de cada hóspede que escreveu. Tem duas caixas.
Diz que as malas mentem menos que as pessoas.
Perguntou se você já dormiu na torre. Você mentiu.
Sonhou que o hotel estava cheio e ninguém fazia barulho. Acordou com medo.
Viu um hóspede dançando sem música no corredor. Esperou acabar para passar.
Tem uma palavra preferida em cada língua. Em português é "varanda".
Aprendeu a andar sem fazer barulho. Já assustou a família inteira.
Conta os quartos para dormir. Nunca passa do vinte.
Deu uma volta na cidade como se fosse turista. Tirou foto do hotel.
Disse que a saudade tem cheiro de sabonete de hotel.
Acredita que o pavão entende tudo e finge que não.
Contou de uma hóspede que voltava todo ano para ver a mesma janela.
Tem uma mala pronta em casa. Não é para fugir. "É para poder."
Quer saber quem foi o primeiro hóspede. Procuraram. A letra é ilegível.
Reconhece pelo passo no corredor quem recebeu má notícia.
Já recebeu gorjeta em livro, em fruta e, uma vez, em conselho.
`,
sit: `
mudo>mudo2:4|O hóspede do dezenove|Pagou um mês adiantado, não sai do quarto e pede sempre a mesma coisa: papel.|Deixar mais papel e uma luz melhor|fama5|Saiu no trigésimo dia, barbudo e feliz. Deixou uma partitura.|Bater e convidar para o jantar|t4 fama3|Desceu. Não falava com ninguém havia um ano. Falou com o pavão primeiro.
<mudo2|A música|No rádio, uma sinfonia chamada "Dezenove". O segundo movimento range como a sua escada.|Convidar o compositor|fama11 cx-3|Regeu do corrimão. Pediu que nunca consertassem o degrau.|Pôr para tocar no elevador|fama5 t4|Há hóspedes que sobem até acabar.
bodas|Reserva para dois|Um senhor pede, como todo ano, o quarto dos dois. Neste ano, veio sozinho.|Preparar o quarto como sempre|fama5 t5|Duas xícaras, dois roupões. Ele agradeceu com a mão no seu ombro.|Oferecer outro, com vista|fama2|Ele preferiu o de sempre. A vista era outra coisa.
duplicada|A mesma noite, o mesmo quarto|Duas famílias têm a mesma reserva, a mesma razão e a mesma cara de cansaço.|Dar a uma delas a sua própria casa|fama9 t3|Lavaram a sua louça.|Pagar um hotel melhor para uma|cx-5 fama3|Disseram que o outro era melhor em tudo, menos em gente.
ladrao|Somem coisas no segundo andar|Um brinco, um garfo, um relógio. Os hóspedes já se olham de lado.|Vigiar à noite|fama5 t4|Era o pavão do vizinho. Tinha um ninho riquíssimo.|Chamar a polícia|cx-2 fama-2|Interrogaram todo mundo. O culpado abriu a cauda.
rei@1|Um rei de verdade|O secretário de um rei quer dois andares, sigilo e nenhum espelho.|Aceitar|cx15 fama6 t-3|Ele jogou dominó com {b} até as quatro. Perdeu e adorou.|Recusar: a casa já está cheia|fama8|O rei veio mesmo assim, com outro nome, no quarto mais barato.
neve|Ninguém sai|A estrada fechou. Trinta hóspedes, dois dias e um baralho incompleto.|Fazer uma festa por andar|fama9 cx-3|Quando a estrada abriu, onze pediram para ficar.|Pôr todos para cozinhar|fama6 t5|Um juiz descascou batata sob as ordens de uma menina de seis anos.
critica@1|Uma estrela|No site de viagens: "Uma estrela. O hotel é ótimo, mas a minha ex estava lá."|Responder com carinho|fama8|"Lamentamos. Ela deu cinco." Foi lida por meio país.|Oferecer uma estadia sem ex|fama4 cx-1|Veio. A ex também. Agora dão dez estrelas, somadas.
crianca_hotel>crianca_hotel2:10|A menina que mora no hotel|Os pais trabalham na obra da ponte. Ela tem nove anos e conhece o hotel melhor que você.|Dar um crachá|t7 fama4|Cargo: subgerente. Levou muito a sério. Houve advertências.|Pedir que ela guie os hóspedes|fama7|O passeio inclui três esconderijos e um "não contem para {a}".
<crianca_hotel2|A subgerente|Uma mulher de dezenove anos pôs na recepção um crachá antigo. Quer o emprego de volta.|Devolver o cargo|t11 s7 cx-5|No primeiro dia, achou todos os esconderijos ocupados. Por hóspedes.|Pagar a faculdade de hotelaria|cx-12 fama9|A tese dela é sobre vocês. Tem uma nota de rodapé para o pavão.
caldeira|Água fria|A caldeira morreu às sete da manhã, com o hotel cheio de gente ensaboada.|Trocar já|cx-22 q3|A nova não ruge. {a} acorda de susto com o silêncio.|Baldes e desculpas|t-5 fama-3|Subiram sessenta baldes. Um hóspede ajudou, de toalha.
fantasma|O fantasma|Um hóspede viu uma mulher de branco no terceiro andar. Quer saber se está incluída na diária.|Dizer que sim|fama7 apelo3|Era {b}, com um lençol. Agora cobra por aparição.|Investigar|t5 fama3|Era uma sonâmbula do catorze. Dançava muito bem.
mala|A mala que ninguém busca|Está no depósito há cinco anos e tem um cadeado. Hoje, fez um barulho.|Abrir|t5 fama4|Era um despertador, ainda com corda. Embaixo dele, um vestido de noiva.|Procurar o dono|fama7 cx-1|Vive a duas ruas. Tinha medo de abrir. Abriram juntos.
casamento|O casamento trocado|Dois casamentos no mesmo sábado, e os bolos foram para as festas erradas.|Destrocar correndo|t-2 fama4|Passaram os dois bolos pela mesma porta giratória. Há um vídeo.|Juntar as festas|fama10 cx3|Quatrocentos convidados. Duas pessoas casaram com quem não planejavam, no ano seguinte.
cachorro|O cão que chegou primeiro|Um cachorro com coleira do hotel vizinho apareceu, deitou no saguão e não sai mais.|Devolver|fama2|Voltou em uma hora. Trouxe uma pantufa de lá.|Dividir a guarda|fama6 t5|Segunda a quinta aqui, sexta a domingo lá. É o único com dois empregos.
escada|O pedido no corrimão|Um rapaz quer pedir alguém em casamento descendo pelo corrimão. Tem um metro e noventa e pouca prática.|Pôr colchões embaixo|fama6|Ela disse sim antes de ele chegar ao chão.|Convencer a usar os degraus|fama2 t2|Tropeçou no terceiro. Ela disse sim do mesmo jeito.
predio>predio2:5@3|O hotel de vidro|Uma rede vai construir vinte andares de vidro na esquina. O sol de vocês acaba às três.|Brigar pelo sol|cx-9 fama8|Baixaram para doze andares. O jardineiro mandou uma rosa ao juiz.|Fazer do escuro uma atração|apelo7 fama3|"Às três, anoitece." Reservam o entardecer com meses de antecedência.
<predio2|Os hóspedes do vidro|Os hóspedes do hotel de vidro passam as noites no seu saguão. Dizem que lá não há onde sentar.|Cobrar pelo café|cx8 fama2|O gerente de lá é o cliente mais fiel.|Convidar para o piano|fama8|A rede ligou para propor uma sociedade. {c} atendeu e disse que estavam no meio de uma música.
ponto@1|A dona do prédio|A dona do prédio tem noventa anos e quer vender. Prefere vender a vocês, "se pararem de pintar a porta de verde".|Comprar|cx-70 renda12|A porta agora é azul. O aluguel acabou.|Convencer a esperar|cx-6 t2|Ela aceitou, em troca de jantar aqui às quintas. Come muito.
banco|Quartos vazios|O gerente do banco reservou um quarto, dormiu mal e acordou com uma proposta.|Pegar o empréstimo|cx18|Ele levou o sabonete.|Alugar um andar a estudantes|cx15 q-5 t3|Barulho até as três e a melhor festa junina da rua.
espiao|O homem do jornal furado|Um hóspede está no saguão há três dias, atrás de um jornal com dois furos.|Levar um café e outro jornal|fama5 t4|Era detetive. O marido procurado estava na cozinha, lavando louça por gosto.|Perguntar quem ele procura|fama3|Procurava a si mesmo, disse. Pagou por mais uma semana.
parto|A hóspede da cama cinco|Uma cabra fugiu da feira, entrou pela porta giratória e está na suíte.|Tirar com jeito|fama4 t5|Desceu de elevador, com {c} segurando a porta.|Deixar terminar a sesta|fama8 cx-1|A foto vendeu mais diárias que dez anos de anúncio. Comeu o roupão.
carta|Uma carta de 1948|Atrás de um rodapé, uma carta de amor que nunca foi entregue. O endereço é a três ruas daqui.|Entregar|fama9 t6|Ela tinha noventa e quatro anos. Leu duas vezes e disse: "eu sabia".|Pôr numa moldura|fama4|Um dia, uma mulher muito velha parou diante dela e pediu uma cadeira.
festival|A cidade cheia|Há um congresso de dentistas, uma romaria e um show. Todos querem o mesmo fim de semana.|Subir o preço|cx16 fama-5|Pagaram. Anotaram.|Manter e pôr camas no salão|cx8 fama7 t-2|Romeiros, roqueiros e dentistas cantaram juntos. Dentes perfeitos.
cozinheiro|Um hóspede invadiu a copa|São seis da manhã, e um hóspede de pijama está fazendo panquecas para o hotel inteiro.|Pegar um prato|fama6 t5|Tinha se aposentado na véspera e não sabia o que fazer às seis.|Contratar para os domingos|cx4 apelo5|Vem de casa, de pijama, por uma questão de estilo.
relogio|O relógio do saguão|Parou exatamente na hora em que, diz a lenda, o fundador morreu. Metade da equipe não quer passar perto.|Consertar|cx-2 s3|Tinha uma barata. A lenda foi atualizada.|Deixar parado e contar a história|fama6|Tiram foto às quatro e onze. Duas vezes por dia, ele está certo.
greve|As camas por fazer|A equipe sentou na escada. Todos os degraus estão ocupados, por ordem de antiguidade.|Sentar no último e ouvir|cx-11 t18|Foram duas horas. O seu degrau range.|Fazer as camas com as próprias mãos|q-8 t6|Eles subiram para ver. Subiram para rir. Ficaram para ajudar.
musica|A cantora sem voz|Uma cantora famosa perdeu a voz e quer uma semana sem ninguém falar com ela.|O andar inteiro em silêncio|cx7 fama5|A equipe falou por gestos e gostou. Na sexta, ela cantou no corrimão.|Ensinar os hóspedes a falar por bilhetes|fama8|Os bilhetes viraram letra. A música tem o nome do hotel.
vizinha|Dona Zuleide não dorme|A vizinha reclama do barulho desde 1990. Ontem não reclamou.|Ir ver como ela está|fama6 t6|Estava bem. Tinha saudade do barulho: era domingo e estavam vazios.|Mandar um bolo|fama3|Devolveu o prato, com uma reclamação sobre o bolo.
aniver@8|Cem anos|Um funcionário da prefeitura descobriu: o prédio faz cem anos na sexta. Hoje é quarta.|Fazer uma festa com a cidade|cx-7 fama13 t5|Vieram três pessoas que nasceram no segundo andar.|Convidar só quem já dormiu aqui|fama8 cx4|Eram mais de mil. Dormiram onde deu.
quadro|O quadro da escada|Um hóspede jura que o quadro torto da escada vale mais que o hotel.|Mandar avaliar|cx9 fama3|Vale um fogão. Compraram um fogão.|Deixar torto|fama4|Todos param para olhar e saem na dúvida.
ultimahospede@10|A chave do sete|Chegou pelo correio a chave do quarto sete, levada em 1977. Junto, um pedido: "Posso devolver pessoalmente?"|Reservar o sete|fama7 t7|Tentou a chave na porta. Ainda abria.|Mandar a passagem|cx-4 fama10|Veio com três gerações. Todos os quartos do andar eram deles, e o corredor também.
vinte@18|Lotado|Não há um quarto livre, e você não reconhece nenhuma reserva: todas estão no nome "Voltei".|Descer ao saguão|t15 fama9|Estava todo mundo lá: o do dezenove, o rei, a cabra, com convite. {a} pediu silêncio, e ninguém fez.|Hospedar-se também|t13 fama7|Deram a você o doze. Achou nove defeitos e dormiu como nunca.
`
}));
