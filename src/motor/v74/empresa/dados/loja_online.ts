/** VIDA 74 · Loja on-line: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('loja_online', {
lugares: `
pedidos|Mesa dos pedidos|computador escrivaninha relogio +computador +luz +vaso +grafico
estoque|Estoque|estante caixas +estante +balanca +luz +carrinho
embalagem|Embalagem|bancada caixas +tecidos +radio +prateleirinha +caixas
fotos|Canto das fotos|camera refletor +tela +manequim +poltrona +espelho
porta|Saída das entregas|fora casinha moto +carrob +bicicleta +cao +caminhao
`,
papeis: ["expedição", "atendimento", "fotos e página"],
treino: "Embalar bem|Responder com paciência|Fotografar produto|Escrever anúncio|Estoque|Planilha|Vídeo|Trocas e devoluções|Entregas|Cores|Ouvir reclamação|Fuso do cliente",
obras: `
pedidos|A página|foto||Refazer a página inteira|6|Antes, o botão de comprar parecia pedir desculpas.|mov5
pedidos|A página|busca|foto|Consertar a busca|4|Quem procurava "meia" achava "meia-noite". Tinha charme, mas não vendia.|mov4 qual1
pedidos|A página|avalia|foto|Mostrar as opiniões, inclusive as ruins|1|"Chegou amassado, mas o bilhete era lindo." Vendeu mais.|fama7
pedidos|O atendimento|gente||Responder com nome e sem frase pronta|2|Uma cliente respondeu: "é gente?". Era {b}.|fama7 mov1
pedidos|O atendimento|hora|gente|Atender até meia-noite|4|Às onze e quarenta, as pessoas compram abajures e contam a vida.|mov5
pedidos|Os números|quadro||Pôr os números na parede|1|Descobriram que a terça odeia vocês. Fizeram as pazes com a terça.|qual3
estoque|O estoque|estante||Tirar o estoque do corredor de casa|6|Alguém reencontrou o banheiro.|t6 qual2
estoque|O estoque|codigo|estante|Dar um endereço a cada coisa|2|"Rua B, terceiro andar": as canecas têm vizinhança.|perda-4
estoque|O estoque|galpao|estante|Alugar um galpãozinho|14|Fez eco no primeiro dia. No trigésimo, não havia onde fazer eco.|mov6 renda4
estoque|A mercadoria|propria||Criar um produto próprio|10|Uma caneca torta de propósito. O propósito veio depois.|renda7 fama3
estoque|A mercadoria|artesao|propria|Vender o trabalho de artesãos|4|Cada peça leva o nome de quem fez. Uma levou também um fio de cabelo.|fama6 renda4
embalagem|A mesa|altura||Fazer uma mesa na altura certa|3|As costas mandaram um depoimento.|t6 qual1
embalagem|A mesa|rolo|altura|Comprar um rolo grande de papel|2|A fita adesiva continua com vontade própria.|perda-2 mov1
embalagem|As caixas|bonita||Fazer caixas bonitas|5|Um gato no interior do Paraná mora numa.|fama6 mov2
embalagem|As caixas|verde|bonita|Trocar o plástico por papel|3|O papel vem de volta: uma cliente faz passarinhos com ele.|fama5 qual1
embalagem|As caixas|bilhete|bonita|Um bilhete escrito à mão em cada pedido|1|Vão mil por mês. {a} tem o pulso de um pianista.|fama8
fotos|O canto das fotos|luz||Comprar luz de verdade|5|O azul finalmente é azul. As devoluções caíram.|qual4 mov2
fotos|O canto das fotos|video|luz|Fazer vídeos curtos|4|O mais visto é de uma caixa caindo devagar.|mov6
fotos|O canto das fotos|modelos|luz|Fotografar em gente de verdade|3|A modelo de setenta anos vende mais que todas.|fama7 mov2
fotos|As medidas|tabela||Medir tudo de novo|1|O "tamanho único" servia a uma única pessoa. Acharam-na.|qual5
porta|As entregas|contrato||Fechar com uma boa entregadora|4|Os pacotes pararam de ser jogados por cima do muro. O cachorro sente falta.|qual4
porta|As entregas|moto|contrato|Entregar na cidade por conta própria|7|{c} chega em duas horas e às vezes toma café.|renda5 fama4
porta|As entregas|fora|contrato|Vender para outros países|9|O primeiro pedido foi para a Islândia: um ventilador.|renda8 mov3
porta|As trocas|facil||Trocar sem fazer perguntas|2|As pessoas compram sem medo e devolvem com bilhete.|fama7 mov2
porta|As trocas|conserto|facil|Consertar em vez de trocar|3|Um abajur voltou três vezes. Já é da família.|perda-3 fama4
porta|A porta|vitrine||Abrir a porta um dia por semana|4|Vieram conhecer {b}. Trouxeram bolo e expectativas altas.|fama6 mov2
`,
ano: {
pedidos: ["Na mesa dos pedidos", `
Escrever os anúncios com sinceridade|"É um guarda-chuva pequeno. Molha os ombros." Esgotou.|mov5 fama3
Ligar para o cliente número mil|Achou que era golpe. Desligou. Mandou mil desculpas.|fama5
Fazer uma promoção relâmpago às três da manhã|Vieram os insones do país. Conversaram entre si nos comentários.|cx7 mov1
Mostrar quem compra o quê, sem nomes|"Alguém em Natal comprou seis relógios." Virou novela.|fama5 mov2
Apagar todos os avisos piscantes da página|Um silêncio. As vendas subiram, aliviadas.|qual3 mov2
Responder em versos por um dia|"Seu pedido vai chegar / quinta ou sexta, sem falhar." Chegou no sábado. Não rimava.|fama5 t3
Perguntar o que faltou a quem desistiu|"Faltou meu cunhado parar de falar." Ligaram no dia seguinte.|mov4
Fazer uma lista de presentes para gente difícil|O mais vendido foi "nada, embrulhado".|cx5 fama4
Vender uma coisa só durante uma semana|Um par de meias. Vestiram uma cidade do interior.|cx5 fama2
Traduzir a página com ajuda dos clientes|Em português de Portugal, o produto ficou mais sério.|mov3 qual1
Fazer um jogo na página|Quem acha o gato escondido ganha frete. O gato foi achado em nove segundos.|fama4 mov3
Comemorar o pior comentário do ano|"Bonito demais, minha mãe roubou." Emolduraram.|fama5 t3
Mandar mensagem no aniversário dos clientes|Uma respondeu: "foi a única".|fama7
Fechar a loja por um dia para arrumar|O aviso dizia "fomos ver o sol". Ninguém reclamou.|t6 qual1
Dar crédito a quem indicar um amigo|Um cliente indicou o próprio chefe. Pede sigilo.|mov5
Descobrir a cidade que mais compra|Tem quatro mil habitantes e, agora, quatro mil canecas.|mov3 fama2
`],
estoque: ["No estoque", `
Contar tudo de madrugada|Sobrou um item que ninguém lembra de ter comprado. É lindo.|perda-3 t1
Fazer a venda dos encalhados com história|"Ninguém me quis em 3 anos." Saiu em 3 minutos.|cx6 fama3
Procurar um fabricante perto|Fica a quinze quilômetros e faz melhor. Sempre fez.|qual4 perda-1
Encomendar poucos de cada, para testar|Oito fracassos e um milagre em forma de saboneteira.|mov4
Testar os produtos em casa por uma semana|A chaleira apita em fá. Puseram no anúncio.|qual4 fama2
Comprar um lote às cegas|Dentro havia trezentos patinhos de borracha. Fizeram sentido em julho.|cx4 fama3
Guardar um de cada produto já vendido|O museu tem duas prateleiras e um guia, {c}.|t3 fama2
Pesar cada item de novo|Pagavam frete por um quilo de ar.|perda-3
Fazer amizade com o vendedor de caixas|Desconto, notícias do setor e uma caixa em forma de coração.|perda-2 t1
Trocar estoque com outra loja|Ficaram com globos; eles, com aventais. Todo mundo vendeu.|cx5
Apostar em uma novidade antes de todos|Chegou, vendeu, passou. Durou vinte e dois dias.|cx7
Recusar uma mercadoria suspeita|O logotipo tinha uma letra a mais.|qual4 fama2
Criar um kit para quem mora só|Uma panela, uma taça, um livro. Venderam muitos a casais.|cx4 fama4
Pôr música para fazer estoque|O samba é rápido; o bolero confunde as contagens.|t4
Fazer etiquetas que brilham no escuro|Acabou a luz. Não acabou o trabalho.|qual2 t2
Achar o pacote perdido há um ano|Estava embaixo do gato. Mandaram com juros: dois patinhos.|fama5
`],
embalagem: ["Na embalagem", `
Embalar cem pedidos contra o relógio|{a} terminou, olhou em volta e embalou a caneca de {b}.|mov3 t3
Esconder uma surpresa em uma caixa por dia|Um botão, uma piada, uma semente. A semente já tem dois metros.|fama7
Jogar uma caixa da escada, para testar|O copo sobreviveu. A escada, não muito.|qual4
Fazer embrulhos para o Dia das Mães|Uma cliente mandou para a própria mãe, com o nome do irmão relapso.|cx6 fama3
Usar jornais de outras décadas como enchimento|As pessoas desembrulham e leem primeiro.|fama5 perda-1
Pôr um cheirinho em cada caixa|Alecrim. Um cão farejador se confundiu, com prazer.|fama5
Ensinar a dobrar papel em forma de flor|A primeira parecia um acidente. A centésima, uma flor.|t4 qual1
Mandar uma caixa vazia por engano|A cliente respondeu: "achei profundo". Mandaram o produto.|fama4
Criar uma caixa que vira brinquedo|Vira um castelo. Pais compram duas.|fama6 mov3
Desenhar no pacote o caminho até a casa|O carteiro mandou uma correção: "a ponte caiu".|fama6
Embalar um violino para o outro lado do país|Dormiram mal por três dias. Chegou afinado.|cx4 fama3
Trocar a fita por barbante|As pessoas desfizeram o laço em vez de rasgar.|fama4 qual1
Reaproveitar caixas da vizinhança|Uma cliente recebeu um livro numa caixa de xampu, com pedido de desculpas em verso.|perda-2 fama2
Embalar em dupla, com três mãos|Uma aposta. Alguém ainda tem fita no cabelo.|t5
Assinar cada pacote|"Fechado por {c}, num dia de chuva." Os clientes têm preferidos.|fama6 t2
Fazer o pacote mais bonito do mundo|O cliente não abriu. Está na estante dele.|fama6
`],
fotos: ["No canto das fotos", `
Fotografar tudo de novo num dia de sol|Os vizinhos viram um abajur na laje e não perguntaram.|qual3 mov3
Convidar os clientes para serem modelos|Um carteiro posou com um avental. Recebeu propostas.|fama7
Fazer um vídeo dos bastidores|Aparece {b} brigando com a fita. É o mais querido.|fama6 mov3
Fotografar os produtos em lugares errados|Uma luminária numa árvore. Encomendaram a árvore.|mov4 fama2
Contar a vida de uma caneca em seis fotos|Na quinta, ela lasca. Na sexta, vira vaso.|fama6
Filmar uma pessoa abrindo o pacote|Era uma avó. Gritou. A internet também.|mov7 fama3
Refazer a foto do produto mais feio|Continuou feio, com dignidade. Vendeu.|cx4
Aprender a editar sem mentir|O vaso ficou igual ao vaso. Uma revolução.|qual4 fama2
Fazer uma transmissão ao vivo|Quarenta pessoas viram {a} procurar uma tampa por onze minutos. Torceram.|mov5 fama2
Inventar um cenário por mês|O de inverno levou farinha. O gato saiu branco.|fama4 mov2
Trocar fotos com uma loja amiga|Cada uma mostrou melhor o que era da outra.|mov3 fama1
Fotografar com câmera antiga|Uma ficou tremida e triste. É a capa da página.|fama5
Desenhar em vez de fotografar|A chaleira ganhou bochechas. As crianças pedem "a chaleira".|fama5 mov2
Pôr o gato em todas as fotos|Perguntam se está à venda. Não está. Está de mau humor.|mov5 fama2
Mostrar o tamanho ao lado de uma banana|Pararam de dizer "achei que era maior".|qual4 fama2
Fotografar os clientes antigos com o que compraram|Uma mochila deu a volta ao mundo. A foto é na esquina.|fama7
`],
porta: ["Na saída das entregas", `
Entregar em pessoa um pedido qualquer|Quatro horas de estrada por um par de luvas. Ficaram para o jantar.|fama8 cx-1
Mandar tudo no mesmo dia, por uma semana|Conseguiram até quinta. Sexta foi um conto de fadas às avessas.|mov5 t-1
Conhecer a central de entregas|Viram o caminho de um pacote. Pediram desculpas a todos os pacotes.|qual3
Dar água e biscoito aos entregadores|Agora tocam a campainha, em vez de deixar um papel.|fama5 qual1
Fazer uma loja de um dia na praça|"Vocês existem!", disse uma cliente, apalpando.|cx6 fama4
Juntar entregas por bairro|A rua das Flores recebeu nove caixas e fez uma festa.|perda-3 fama2
Levar os devolvidos para um abrigo|As meninas escolheram com calma, como numa loja.|fama8
Entregar de bicicleta no centro|{c} chega antes da promessa.|fama4 perda-1
Mandar uma caixa pelo rio|Barco, canoa e um menino. Chegou antes do sul.|fama7
Fazer uma feira com outras lojas da internet|Todos achavam que os outros eram enormes. Eram duas pessoas e um cachorro.|fama5 mov3
Rastrear um pacote que dá voltas|Passou três vezes por Campinas. Deve gostar.|fama4 qual1
Convidar um vizinho que nunca comprou|Mora ao lado e comprava na China.|mov3 fama3
Entregar presentes de quem está longe|A filha escreveu, {b} leu na porta, a mãe não conseguiu falar.|fama9
Dar um curso para quem quer abrir a sua|Uma aluna vende tricô para a Noruega.|fama6 cx2
Fazer um dia sem embalagem|Vieram buscar com sacola própria, de quarteirões longe.|fama5 perda-1
Correr para o último caminhão de Natal|{a} correu atrás do caminhão duas quadras. Os três últimos embarcaram.|fama6 mov2
`]
},
tarefas: `
Pedir que {n} responda a caixa inteira de mensagens|Duzentas e treze. A última dizia "obrigado, já resolvi".|fama5
Pedir que {n} transforme uma reclamação em elogio|Levou três dias. A cliente quer apresentar a filha.|fama6
Pedir que {n} descubra por que o vermelho não vende|Na tela, parecia laranja. Era a tela de todo mundo.|mov4 qual1
Pedir que {n} fotografe as novidades|Subiu na mesa, no armário e, por um momento, na carreira.|mov4
Pedir que {n} arrume os endereços do estoque|A rua C tinha um beco. Encontraram nove porta-retratos.|perda-3
Pedir que {n} escreva os bilhetes do mês|Nenhum igual. Um termina no pacote de outra pessoa.|fama7
Pedir que {n} negocie o frete|Baixou dois reais. Em mil caixas, é um computador.|cx5
Pedir que {n} teste a página como um avô|Clicou em tudo, inclusive na foto do gato. Aumentaram as letras.|qual4
Pedir que {n} faça um vídeo de um minuto|Durou nove. Cortaram os oito errados.|mov4 fama1
Pedir que {n} embale a coisa mais frágil da casa|Uma bola de sopro. Está em Manaus, inteira.|qual4
Pedir que {n} acalme quem espera há dez dias|Mandou um mapa com a caixa desenhada, andando.|fama6
Pedir que {n} organize as devoluções|Uma veio com um bilhete: "o problema era eu".|perda-2 fama2
Pedir que {n} procure um produto novo|Achou numa feira, embaixo de uma banca: uma escova que canta.|mov4 cx1
Pedir que {n} dê nome aos produtos|O sofá para gatos se chama Trono. O gato aprovou.|fama3 mov2
Pedir que {n} cuide do gato das fotos|Assinaram um contrato. Sardinha às terças.|fama3 t2
Pedir que {n} refaça as medidas|Mediu até a paciência de {n}. Sobrou.|qual4
Pedir que {n} atenda em outra língua|O cliente era do bairro. Estava treinando.|fama4 hab2
Pedir que {n} vigie a promoção da meia-noite|Venderam cento e nove. Um deles, a {n}.|cx6 eu-1
Pedir que {n} entregue o pedido mais longe da cidade|Fim da linha, duas pontes, um portão azul. Deram-lhe mangas.|fama5
Pedir que {n} tire a loja do ar sem querer, de propósito|Um teste. Voltou em quatro minutos. Os corações, em dez.|qual4 t1
`,
personas: `
Responde como quem escreve carta|Uma troca de tamanho virou uma correspondência de meses.|Sabe quando a reclamação não é sobre o produto.|Digita sem olhar e chora com discrição.|Quer telefonar para os clientes mais antigos.|Dar as tardes de sexta|1|fama8 eu20|O mais antigo tem noventa anos. Comprava só para receber os bilhetes.
Embala sob medida, sem medir|Olha o objeto e a caixa se dobra sozinha, ou parece.|Guarda pedaços de papel por textura.|Já embalou uma bicicleta em forma de bicicleta.|Quer criar uma caixa que não use fita.|Pagar os testes|4|perda-4 qual3 fama4 eu20|A vigésima fechou com um clique. Um designer ligou da Dinamarca, muito calmo e muito impressionado.
Vê beleza em saboneteira|Fotografa a mesma coisa em seis luzes e gosta de sete.|Acorda cedo quando sabe que vai haver neblina.|Tem uma parede de fotos rejeitadas. São as melhores.|Quer uma câmera nova.|Comprar a câmera|7|qual5 mov3 eu22|A primeira foto foi do gato. A segunda também. A terceira vendeu trezentos vasos.
Sabe onde está cada parafuso|Fecha os olhos e anda pelo estoque como num quarto de infância.|Fala com as prateleiras. Elas confirmam.|Descobriu que faltava um item pelo eco.|Quer ordem em tudo, com cores.|Dar tinta e uma semana|2|perda-5 qual2 eu18|Ficou tão bonito que fizeram um vídeo. As pessoas assistem para dormir.
Tem uma ideia a cada seis minutos|Três são ruins, duas são proibidas e uma é ótima.|Escreve nas caixas, nos braços e, uma vez, no gato.|Inventou a venda por perguntas. Funcionou por razões misteriosas.|Quer um dia livre por mês só para inventar.|Dar o dia|2|mov6 eu22|Do primeiro saiu a caixa-castelo; do segundo, um incêndio pequeno; do terceiro, a melhor semana do ano.
Entrega sorrindo, até na chuva|Conhece os cachorros da cidade pelo portão.|Um senhor compra pilhas toda semana, só para a visita.|Tem um caderno com os códigos das casas: "bater três vezes, esperar".|Quer uma bicicleta de carga.|Comprar a bicicleta|5|renda4 fama5 eu22|É amarela, com um caixote e uma buzina de pato. As crianças correm atrás, como atrás do sorvete.
`,
papo: `
Disse que dá para sentir saudade de clientes que nunca viu.
Contou que alguém pôs na observação: "deixe com o vizinho, estamos brigados, mas ele é honesto".
Acha que toda caixa fechada é um pouco Natal.
Ficou pensando em quantas casas têm, agora, uma coisa que passou por esta mesa.
Perguntou qual foi a última carta que você recebeu. Uma de verdade.
Tem uma lista dos nomes mais bonitos de cidades para onde já mandou pacotes.
`,
sit: `
viral|O vídeo que correu|Um vídeo seu foi visto por três milhões de pessoas. São duas mil encomendas e onze caixas no estoque.|Dizer a verdade e fazer uma fila|fama8 cx5|"Vai levar dois meses e vai valer." Quase todos esperaram.|Correr atrás do estoque a qualquer preço|cx8 t-4 qual-1|Mandaram tudo em doze dias. Ninguém lembra do sexto.
site_caiu|A sexta que apagou|A página caiu no dia de maior venda do ano. Está fora há duas horas.|Vender por mensagem, um a um|fama7 mov2|{b} atendeu cento e quarenta. O telefone ficou quente o bastante para o café.|Consertar com calma e estender o prazo|cx3 fama5|O sábado virou sexta. A segunda sexta vendeu mais que a primeira.
golpe_l|A loja gêmea|Alguém copiou a sua página inteira, com o gato, e não entrega nada.|Avisar todos e atender os enganados|fama10 cx-4|Vocês mandaram os pedidos que eram do ladrão. Ninguém compra em outro lugar.|Denunciar|fama4 qual1|Levou um mês. O gato foi reconhecido oficialmente.
erro_preco|Um centavo|O sofá apareceu por um centavo durante onze minutos. São quarenta pedidos.|Entregar aos cinco primeiros e explicar aos outros|cx-6 fama8|Os outros trinta e cinco aplaudiram. Um dos cinco mandou uma foto da avó no sofá.|Cancelar tudo|fama-4|Fizeram uma canção. Tem refrão.
troca_l|As caixas trocadas|Uma noiva recebeu iscas de pesca, e um pescador, o véu.|Pôr os dois em contato|fama8|O pescador levou o véu em mãos, de barco e terno. Foi convidado.|Mandar tudo de novo, urgente|cx-3 fama4|Chegou na véspera. O pescador devolveu o véu com escamas.
atraso_l|O caminhão que tombou|Oitenta pacotes de Natal foram parar num rio. É dia 22.|Refazer todos e dirigir à noite|fama10 cx-6|{c} entregou o último às onze e cinquenta do dia 24. Havia um prato posto.|Mandar um cartão bonito e o presente depois|fama6|"Seu presente quis passar o Natal no rio." Penduraram o cartão na árvore.
silencio_l|O cliente das quartas|Todas as quartas, o mesmo homem pede uma vela. Há dois meses não pede.|Escrever para ele|fama8|Estava no hospital. "Vocês notaram", respondeu.|Mandar uma vela|fama8 cx-1|Quem respondeu foi a filha. Acendem às quartas.
marca_l|A carta do advogado|Uma marca enorme diz que o nome da sua loja parece com o dela.|Mudar o nome com os clientes|fama7 mov2|Votaram. Quase ganhou "Loja do Gato". O gato recorreu.|Enfrentar|cx-6 fama6|Dois anos. A marca desistiu e comprou uma caneca.
avaliacao|Uma estrela|Alguém deu uma estrela: "chorei". Só isso.|Perguntar|fama7|"De alegria. Achei que uma era o máximo."|Mandar flores|fama5 cx-1|A pessoa respondeu com cinco estrelas e uma foto das flores, também chorosas.
polvo|O fornecedor sumido|Você pagou quinhentas luminárias. O fornecedor sumiu e o telefone toca numa floricultura.|Ir até lá|cx-2 t3|O galpão existia, as luminárias também. O dono estava no hospital, sem avisar ninguém.|Devolver aos clientes e aprender|cx-6 fama6|Nunca mais pagaram tudo antes. As flores que mandaram por engano eram bonitas.
caixa_viva|A caixa que voltou miando|Uma devolução chegou com um gato dentro. Ele entrou sozinho, a oitocentos quilômetros daqui.|Levar de volta|fama9|A menina dormia com o bilhete da loja na mão. O gato voltou no banco da frente.|Avisar e filmar a estadia|fama7 mov4|Três dias de celebridade. O gato da casa pediu demissão.
greve_l|Os carteiros pararam|A greve dos correios pegou trezentos pacotes no meio do caminho.|Usar os clientes como correio|fama9 qual1|Um levava ao outro. Fizeram uma rede de estranhos com nome e telefone.|Pagar entregadoras caras|cx-6 fama3|Chegou tudo. O lucro ficou na estrada.
influencia|O pedido da famosa|Uma famosa quer cinquenta produtos de graça para "falar bem".|Mandar um, com bilhete|fama6 mov3|Ela leu o bilhete em voz alta. Foi o que vendeu.|Mandar os cinquenta|cx-3 mov5|Falou por quatro segundos, sobre outra coisa. O fundo era bonito.
dados|A senha na parede|Alguém tentou entrar nos dados dos clientes. Quase conseguiu.|Contratar quem entenda|cx-6 qual5|A senha era "gato123". Já não é. O gato ficou magoado.|Avisar os clientes e trocar tudo|fama6 qual2|Agradeceram a franqueza. Um deles era do ramo e revisou de graça.
gigante|Dentro do gigante|Um site enorme quer vender os seus produtos. Fica com um terço e com os clientes.|Aceitar com uma parte do estoque|cx9 mov4|Compram lá e escrevem para cá: "o bilhete não veio".|Recusar|fama5 qual2|Crescem devagar, com nome e sobrenome.
artesa@1|As mãos de Dona Zefa|Dona Zefa, que faz as bonecas mais vendidas, não dá conta. Os pedidos não param.|Limitar a dez por mês|fama7 qual3|A fila é de um ano. As bonecas chegam com nome e temperamento.|Ajudá-la a ensinar outras|fama9 cx-1|São sete agora. Cada boneca tem um sorriso de uma. Dona Zefa reconhece todos.
vizinhos_l@1|O corredor de caixas|Os vizinhos não conseguem mais passar pelo corredor do prédio.|Mudar o estoque|cx-5 fama3 t3|A vizinha do 3 sentiu falta. Lia as etiquetas.|Oferecer trabalho aos vizinhos|mov3 fama5|Quatro embalam em casa. O corredor virou linha de montagem com cafezinho.
presente_l@2|O pedido sem destinatário|Uma mulher compra todo ano um brinquedo e põe um endereço que não existe.|Perguntar com cuidado|fama8|Era para o filho que não nasceu. Agora manda para o abrigo, com o nome dele no cartão.|Guardar todos numa prateleira|fama6 t3|No quinto ano ela veio buscá-los. Levou ao hospital, um a um.
venda_l@4|A oferta em outra língua|Uma empresa estrangeira quer comprar a loja e mudar para robôs, em inglês.|Recusar|fama6 t7|"What is the cat's position?", perguntaram. Horizontal, em geral.|Vender uma parte e manter os bilhetes|cx20 t-3|Os robôs embalam. {a} escreve. Uma vez, um robô tentou.
galpao_l@3|O galpão da outra|A maior concorrente fechou. Oferece o galpão, o estoque e três pessoas boas.|Levar tudo|cx-9 mov8 renda4|A dona trouxe também a planta dela. Fica ao sol, e ela às vezes vem ver.|Contratar só as pessoas|t3 mov4|Sabiam todos os truques. Contaram metade no almoço, e a outra metade na sobremesa.
milhao_l@5|O pacote cem mil|{c} fechou o pacote cem mil. É uma meia. Uma só: a pessoa perdeu a outra.|Entregar em mãos|fama8|O homem achou que era uma pegadinha. Calçou, mostrou as duas, chamou a família.|Mandar com cem bilhetes, de todos|fama7 t5|Respondeu com cem agradecimentos numerados.
fuso|O pedido da estação de gelo|Alguém numa base na Antártida quer uma rede de dormir.|Mandar|fama8 cx-1|Chegou em cinco meses. A foto tem uma rede, um cientista e um pinguim cético.|Fazer uma especial, forrada|fama9 cx-2|Virou produto. Vende bem no Rio Grande do Sul.
cansaco_l@2|A tela de {b}|{b} sonha com o barulho das mensagens. Respondeu "bom dia" ao micro-ondas.|Fechar o atendimento aos domingos|t9 cx-2|Os clientes mandaram: "até que enfim".|Dividir as mensagens com todos|t6 fama2|{c} descobriu que sabe consolar. Ninguém desconfiava.
livro_l@3|Os bilhetes de volta|Os clientes guardam os bilhetes. Uma editora quer juntar.|Publicar|cx6 fama7|O mais bonito tem três palavras: "chegou bem? avise".|Fazer uma exposição na loja aberta|fama8 mov2|Uma parede inteira. As pessoas procuram o seu e acham o dos outros.
casamento_l@4|O pedido 40.112|Dois clientes se conheceram nos comentários de uma chaleira. Vão se casar.|Mandar a festa em caixas|fama9 cx-2|Quarenta caixas numeradas. A última tinha a chaleira.|Ir ao casamento|t6 fama6|Sentaram na mesa dos amigos antigos. Era verdade, de um jeito novo.
primeira_l@6|A primeira caixa|A primeira cliente mandou de volta a primeira caixa que vocês fizeram: torta, com três tipos de fita.|Pôr na entrada|t6 fama5|Quem chega acha que é arte. É.|Mandar de novo, com um presente dentro|fama7|Ela já devolveu duas vezes, sempre com algo. A caixa viaja uma vez por ano.
`
}));
