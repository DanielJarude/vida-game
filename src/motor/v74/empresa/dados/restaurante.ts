/** VIDA 74 · Restaurante: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('restaurante', {
lugares: `
salao|Salão|mesas balcao quadro luz +mesao +vaso +piano +relogio +quadros
cozinha|Cozinha|fogao bancada prato +forno +geladeira +relogio +prateleira
despensa|Despensa|prateleira sacos caixas +geladeira +balanca +queijos
quintal|Quintal|fora horta arvore +galinha +mesas +varal +canteiro
escritorio|Escritório|escrivaninha arquivo janela +cofre +mapa +planta +poltrona
rua|Rua|fachada poste +barraca +canteiro +banco +bicicleta
`,
papeis: ["chef de cozinha","cozinha","salão"],
treino: "Molhos|Cortes|Vinhos|Fogo e brasa|Higiene|Outra língua|Confeitaria|Massas|Cafés|Peixes|Ponto da carne|Lidar com reclamação|Comandar gente|Caldos|Primeiros socorros|Contas de cozinha|Montar pratos|Vender sem empurrar|Pães|Doces|Memória|Cozinha de outro país|Estoque|Receber gente",
obras: `
salao|As mesas|toalha||Pôr toalha de pano|4|A lavanderia mandou um cartão de Natal.|sf2
salao|As mesas|calco|toalha|Acabar com as mesas bambas|2|Eram onze. A última pediu um pedaço de cardápio de 1998.|sf2 fama1
salao|As mesas|mesao|calco|Fazer uma mesa comprida, para estranhos|9|Na primeira semana, dois estranhos descobriram que eram primos.|mesas2 fama4
salao|As mesas|sete|mesao|Dar nome a cada mesa|1|Ninguém quer a "Joelma". A "Joelma" enche por pena.|fama3
salao|O balcão|balcao||Construir um balcão|14|Quem janta sozinho achou lugar. E companhia.|sf3 mesas1
salao|O balcão|cafe|balcao|Comprar uma máquina de café de verdade|12|Ela apita como trem. As conversas param e voltam.|renda5
salao|O balcão|vitrine|balcao|Pôr uma vitrine de doces|7|As crianças deixam a testa marcada no vidro. Os adultos também.|renda4 sempre1
salao|O balcão|bar|cafe|Montar um bar pequeno|22|O primeiro drinque da casa leva cachaça e arrependimento.|renda10
salao|O som|piano||Comprar um piano usado|8|Falta um dó. Todos os pianistas da cidade já sabem.|fama4
salao|O som|afinar|piano|Afinar o piano|2|O afinador ficou para jantar e tocou até uma da manhã.|sf2 fama2
salao|O som|musico|afinar|Contratar um pianista fixo|10|Ele olha para quem entra e escolhe a música. Acerta sempre, e isso assusta.|fama5 sf2
salao|As paredes|retratos||Pendurar retratos dos clientes|2|Apareceu gente que não vinha há anos, para conferir se estava lá.|fama4
salao|As paredes|mural|retratos|Pagar um mural a uma artista da rua|9|É a rua inteira num jantar só. Você está servindo.|fama6
salao|As paredes|relogio||Consertar o relógio parado|1|Os clientes passaram a ir embora na hora. Você o parou de novo.|t3 fama1
cozinha|A bancada|pedra||Trocar a bancada por pedra|11|A massa parou de grudar, e as desculpas acabaram.|qf2
cozinha|A bancada|facas|pedra|Comprar facas boas|5|Cada um escondeu a sua no primeiro dia.|qf2 t4
cozinha|A bancada|vidro|pedra|Abrir uma janela entre a cozinha e o salão|13|Agora todos se penteiam para cozinhar.|sf2 fama4
cozinha|O exaustor|exaustor||Trocar o exaustor|10|Pela primeira vez, ouviram o que o outro dizia. Houve um pedido de desculpas.|t8
cozinha|O exaustor|cheiro|exaustor|Virar a saída do exaustor para o ponto de ônibus|2|Três linhas de ônibus conhecem o seu alho.|fama5
cozinha|A pia|maquina||Comprar uma lava-louças|15|Ninguém brigou por ela. Deram-lhe um nome e um aniversário.|t9 sf1
cozinha|A pia|agua|maquina|Reaproveitar a água da louça|6|A conta caiu, e a calçada nunca esteve tão limpa.|renda2
cozinha|O caderno da casa|caderno||Escrever as receitas da casa|1|Foi preciso medir o "um tanto". Um tanto são quarenta gramas.|qf2
cozinha|O caderno da casa|prova|caderno|Fazer uma prova dos pratos toda semana|3|Descobriram que o molho mudava de humor às quintas-feiras.|qf3
cozinha|O caderno da casa|segredo|prova|Criar o molho secreto|4|Só três pessoas sabem. Uma fala dormindo.|sempre4 fama3
cozinha|A mesa da equipe|mesaeq||Pôr uma mesa só para a equipe|3|Agora almoçam sentados. Um deles não sabia que era canhoto.|t10
cozinha|A mesa da equipe|fogaofora|mesaeq|Vender o almoço da equipe|2|O cliente pede "o que vocês estão comendo". É o prato que mais sai.|renda5
despensa|As prateleiras|etiqueta||Etiquetar tudo|1|Acharam uma lata sem rótulo. Está em leilão.|perdaf1
despensa|As prateleiras|inventario|etiqueta|Contar o estoque todo mês|2|Faltavam doze queijos. O gato engordou, e foi absolvido.|perdaf1
despensa|As prateleiras|conserva|etiqueta|Fazer conservas próprias|5|Os vidros ficaram tão bonitos que ninguém queria abrir.|sempre2 renda2
despensa|As prateleiras|venderconserva|conserva|Vender as conservas na porta|4|A pimenta tem fila. E um termo de responsabilidade.|renda6
despensa|A adega|adega||Montar uma adega|16|Fica debaixo da escada. Todo mundo bate a cabeça e pede uma taça.|renda7
despensa|A adega|vinhocasa|adega|Engarrafar um vinho da casa|14|No rótulo está o gato.|renda6 fama3
despensa|Os queijos|queijo||Curar queijo na despensa|6|O cheiro venceu a primeira votação e perdeu a segunda.|sempre2
despensa|Os queijos|premioq|queijo|Levar o queijo a uma feira|4|Medalha de bronze. O juiz pediu para levar a prova.|fama6
despensa|O lixo|composto||Separar as cascas|1|O caminhão estranhou e perguntou se tinham fechado.|perdaf1
despensa|O lixo|sobra|composto|Dar o que sobra ao abrigo|0|Pratos inteiros saem às onze. Nenhum volta.|fama5 t4
quintal|O mato|limpar||Limpar o quintal|3|Havia um triciclo, dois sapatos e uma mangueira viva.|t2
quintal|O mato|luzes|limpar|Pendurar luzes|4|Houve dois pedidos de namoro no primeiro mês. Um foi aceito.|sf2 fama3
quintal|O mato|mesasq|luzes|Pôr mesas no quintal|11|A mangueira derruba uma por noite. Quem acerta a mesa não paga a sobremesa.|mesas4
quintal|A horta|horta|limpar|Plantar uma horta|4|Nasceu hortelã. Só hortelã. Muita.|sempre2
quintal|A horta|estufa|horta|Cobrir a horta|9|Tomate em julho. Os vizinhos espiam por cima do muro.|sempre3 perdaf1
quintal|Os bichos|galinhas|limpar|Criar galinhas|5|São seis, e uma manda. Chama-se Presidenta.|sempre2 fama2
quintal|Os bichos|abelhas|horta|Pôr uma caixa de abelhas sem ferrão|4|O mel dá para dois meses. O orgulho, para o ano.|sempre2
quintal|O forno de barro|barro|limpar|Construir um forno de barro|7|Rachou na primeira noite. O pão saiu perfeito. Ninguém mexe na rachadura.|qf2 sempre2
quintal|O forno de barro|aulapao|barro|Dar aulas de pão aos domingos|2|Doze alunos, doze pães, um só redondo.|renda5
quintal|O palco|palco|luzes|Montar um palco|8|É do tamanho de uma porta, porque é uma porta.|fama4
quintal|O palco|cinema|palco|Passar filmes no muro|5|No beijo final, uma janela do prédio aplaudiu.|renda3 fama4
escritorio|A papelada|gaveta||Arrumar a gaveta das contas|0|Havia uma multa paga duas vezes. Devolveram.|cx3
escritorio|A papelada|contador|gaveta|Contratar um contador|6|Ele olhou os livros, tirou os óculos e pediu água.|renda5
escritorio|A papelada|energia|contador|Trocar a instalação elétrica|13|A geladeira e o rádio agora podem funcionar ao mesmo tempo.|renda4
escritorio|A papelada|painel|energia|Pôr placas de sol no telhado|32|Em dia de sol, o relógio da luz anda de costas. A equipe sobe para ver.|renda11
escritorio|As regras da casa|escala||Fazer uma escala justa|0|Todos reclamaram igualmente. Era o sinal.|t8
escritorio|As regras da casa|lucro|escala|Dividir uma parte do lucro com a equipe|10|Passaram a apagar a luz ao sair. Todos. Sempre.|t12 sf2 renda-3
escritorio|As regras da casa|creche|escala|Pagar creche para os filhos da equipe|12|Os desenhos não cabem mais na geladeira.|t12
escritorio|As reservas|telefone||Pôr alguém para atender as reservas|3|Descobriram que o telefone tocava. Tocava muito.|sf2 renda3
escritorio|As reservas|clube|telefone|Criar o clube dos clientes antigos|3|A carteirinha número um está em disputa.|fama5 renda3
escritorio|As reservas|empresa|telefone|Vender almoço para as firmas|5|Quarenta marmitas ao meio-dia. Uma vem sempre com bilhete para a cozinha.|renda9 t-3
rua|A calçada|lavar||Lavar a calçada todo dia|0|O vizinho começou a lavar a dele. Virou campeonato.|fama2
rua|A calçada|banco|lavar|Pôr um banco|2|Ninguém que senta entra. Mas todos que sentam falam bem.|fama4
rua|A calçada|toldo|banco|Instalar um toldo|8|Na chuva, cabem dezoito pessoas. Doze acabam jantando.|mesas2 fama2
rua|A vitrine da rua|lousa||Escrever uma lousa todo dia|0|O erro de português de terça atraiu mais gente que o prato.|fama3
rua|A vitrine da rua|letreiro|lousa|Acender um letreiro|9|Uma letra falhou na primeira noite. A casa ganhou um apelido.|fama4
rua|A vitrine da rua|site|lousa|Fazer uma página com o cardápio|4|O sobrinho de alguém fez. Tem uma música que não desliga.|fama3 renda2
rua|O bairro|time||Patrocinar o time da rua|4|Perderam de seis. Comeram como se tivessem ganhado.|fama4
rua|O bairro|estagio|time|Ensinar cozinha a jovens do bairro|6|Eram dez. Três ficaram, e um corrige todo mundo.|fama6 qf2
rua|O bairro|bloco|time|Criar o bloco de carnaval da casa|7|O estandarte é uma concha. O enredo, a conta.|fama7 t5
`,
ano: {
salao: ["Uma noite diferente", `
Noite sem garfo|Comeram com a mão. Um advogado chorou de alegria.|fama3 cx3
Jantar às escuras|Elogiaram o peixe. Era frango.|fama5 cx2
Noite dos avós|Quem trouxe o avô não pagou o dele. Um trouxe quatro.|fama5 cx-2
Todos trocam de lugar a cada prato|Entraram onze mesas e saiu uma.|fama4
Karaokê|A pior voz da noite era a do juiz.|cx5 s-2
Jantar em silêncio|Na sobremesa, alguém riu, e acabou tudo.|fama4
Noite do prato quebrado|Cada um quebrou um. Faltou prato para o café.|cx-3 t6
Baile de tango|Duas costas travadas e um noivado.|fama4 cx3
Jantar de um país sorteado|Saiu um de que ninguém tinha ouvido falar. O embaixador veio.|fama6 cx-3
Noite dos solteiros|Os casados reclamaram e pediram para entrar.|cx6
Leitura de poesia|O poeta leu quarenta minutos. O pudim acabou aos dez.|fama3 cx1
Noite do pijama|O gerente do banco veio de pantufa.|cx4 fama3
Campeonato de dominó|A final durou até as três. A campeã tem oitenta e um anos.|cx4 fama3
Jantar de trás para a frente|Começou no café. Terminou com todos pedindo sopa.|fama4 cx1
Noite de mágica|O mágico sumiu com a conta. A conta não reapareceu.|cx-2 fama5
Cada cliente traz um prato de casa|O melhor foi um ovo cozido, por razões que ninguém explica.|fama5
Noite das cartas de amor|Escreveram dezesseis. Três foram entregues ali mesmo.|fama4 t4
Bingo|O prêmio era um presunto. Houve lágrimas e um recurso.|cx6
Noite de um ingrediente só|Quarenta receitas de mandioca. Ninguém enjoou até a trigésima.|fama4 q2
Jantar com os vizinhos na rua|Emendaram as mesas até a farmácia.|fama6 cx-3
`],
cozinha: ["Uma experiência", `
Cozinhar com flores|Um cliente guardou a sobremesa num livro.|apelo4
Refazer um prato de infância|Quatro pessoas disseram que era igual ao da mãe. São quatro mães.|apelo5 t3
Uma semana sem carne|Só um cliente percebeu, e veio dar parabéns.|apelo3 cx2
Defumar tudo|Até o sorvete. O sorvete ficou.|apelo5 cx-1
Convidar uma merendeira para cozinhar|Fez para vinte como quem faz para trezentos. Sobrou para a rua.|fama5 cx-1
Um prato que se come frio|Nasceu de um atraso. Agora atrasam de propósito.|apelo4
Trocar cozinhas com outro restaurante|Devolveram a sua mais limpa.|q3 t4
Cozinhar só com o que há em casa|Três sobras e uma ideia. Entrou para a história.|apelo4 cx3
Testar a pimenta mais forte|Duas pessoas viram a avó. Uma pediu mais.|fama4 t2
Pão com trinta horas de descanso|Todos descansaram com ele, menos quem fez.|apelo5
Um prato azul|Não existe comida azul. Agora entendem por quê.|t5 cx-1
Servir a comida da equipe de um hospital|Quarenta marmitas às quatro da manhã, com nome em cada uma.|fama6 cx-3
Cozinhar com a receita de um cliente|O cliente corrigiu o sal da própria receita.|fama3 apelo2
Um menu de sete colheradas|Contaram oito. Alguém repetiu.|apelo5 cx-2
Secar frutas ao sol|A Presidenta das galinhas do vizinho aprovou.|apelo3
Desmontar um prato famoso|Desmontado, ninguém reconheceu. Remontaram.|apelo3 t2
Peixe assado no sal|Quebrar a crosta virou um direito disputado.|apelo5 cx-1
Uma sopa por mês|Em agosto, a de cebola fez chorar por outros motivos.|apelo4
Cozinhar com crianças|Inventaram a pizza de banana. Já existia, mas não lhes contaram.|fama4 t3
Um dia sem receita|Saiu o melhor arroz do ano. Ninguém anotou.|apelo4 t3
`],
despensa: ["Uma viagem atrás de ingrediente", `
Buscar farinha no moinho|O moleiro só vende depois de contar a história do moinho. São duas horas.|apelo3
Ir ao porto de madrugada|Voltaram com um peixe que ninguém soube nomear. Estava ótimo.|apelo4 cx-1
Conhecer quem faz o azeite|A oliveira mais velha tem um banco. Sentaram.|apelo4 cx-2
Subir a serra atrás de cogumelo|Trouxeram dois quilos e uma discussão sobre o caminho.|apelo4
Visitar a fazenda de café|Levaram meia hora para escolher e um dia para dormir.|apelo3 cx-1
Comprar uma cabra inteira|Ela veio viva. Mora no sítio do fornecedor e recebe visitas.|t6 cx-1
Atrás do melhor sal|São sete tipos. Cinco são o mesmo.|apelo3
Colher uva|Pisaram, cantaram e tingiram os pés até março.|t7 apelo2
Achar o arroz antigo|Quem planta tem noventa anos e escolhe para quem vende. Escolheu vocês.|apelo5
Ir à feira de sementes|Trocaram uma receita por um saco de feijão roxo.|apelo4
Comprar mandioca na aldeia|Ensinaram o que vocês faziam errado, com muita paciência.|apelo5 q2
Buscar mel na mata|O guia não levou uma picada. O resto do grupo levou as dele.|apelo3 t2
Atrás da pimenta que não arde|Mentira. Ardia.|t4 apelo2
Visitar o alambique|A volta foi de carona.|apelo3 t5
Comprar no cais o que os outros recusam|O peixe feio virou o prato mais pedido.|cx4 apelo3
Conhecer o queijeiro da montanha|Só fala com as vacas. Vendeu porque a vaca gostou de vocês.|apelo4
Ir atrás de um chocolate|O cacau foi escolhido no escuro, pelo cheiro.|apelo4 cx-2
Buscar palmito plantado|Agora sabem quantos anos leva. Ninguém mais deixa no prato.|apelo3 fama2
Comprar especiarias no mercado velho|O troco veio em canela.|apelo4
Pescar com os pescadores|Pescaram um. Era o balde.|t7
`],
quintal: ["Neste ano, no quintal", `
Uma feijoada para a rua|A panela precisou de quatro pessoas e uma prece.|fama5 cx-2
Plantar uma jabuticabeira|Dará fruto em nove anos. Todos já fizeram planos.|t4
Noite de olhar estrelas|Viram duas e um avião muito aplaudido.|fama4
Oficina de cerâmica|Os pratos tortos entraram em uso. Pedem por eles.|fama3 sf1
Festa junina|A fogueira foi aprovada. O correio elegante, investigado.|cx6 fama3
Feira de troca|Alguém trocou uma bicicleta por um bolo e voltou a pé, feliz.|fama4
Uma rede entre as árvores|A escala da rede é mais disputada que a do domingo.|t7
Casamento de cachorro|O noivo comeu o buquê.|fama5 cx2
Aula de dança ao ar livre|A chuva entrou no segundo passo. Ninguém parou.|fama3 t3
Guerra de água com a equipe|Perdeu quem começou.|t9
Um espantalho|Usa o seu avental velho. Já lhe pediram a conta.|t4 fama1
Jantar embaixo da mangueira|Uma manga caiu na sopa. Pediram outra igual.|cx4 fama2
Colher e cozinhar com os clientes|Uma cliente descobriu de onde vem a cenoura. Tem trinta anos.|fama4
Um varal de poemas|Uma camisa apareceu no meio. Ganhou elogios.|fama3
Exposição das crianças da rua|O quadro mais caro custava dois brigadeiros.|fama4 t2
Uma noite de histórias de medo|Quem fechou a casa pediu companhia.|fama3 t3
Consertar brinquedos|Trinta e duas bonecas, e nenhum braço no lugar errado.|fama4
Enterrar uma cápsula do tempo|Puseram o cardápio, uma foto e uma dívida.|t6
Torneio de bolinha de gude|O fiscal venceu e não quis troféu.|fama3
Um piquenique dentro de casa|Choveu, e estenderam as toalhas no salão.|fama3 t2
`],
escritorio: ["Uma ideia para o ano", `
Ler as reclamações antigas|Uma, de seis anos atrás, tinha razão. Você ligou.|fama4
Renegociar com a companhia de gás|Foram nove transferências de ligação. A décima resolveu.|cx5
Dar um dia de férias de surpresa|Encontraram-se todos na praia, sem combinar.|t9 cx-3
Guardar dinheiro para o pior|O envelope diz "não". Só isso.|t2
Perguntar à equipe o que mudar|Responderam em papel, sem assinar. Reconheceu todas as letras.|t7
Fazer as contas de cada prato|O pudim sustentava a costela. Conversaram.|cx6
Escrever a história da casa|Tem três versões. Você está bem em duas.|fama4
Vender vale-jantar|Alguém comprou um para si, com dedicatória.|cx6
Contratar um cliente oculto|Era tão ruim em se esconder que recebeu desconto.|s3 cx-2
Trocar de lugar com a equipe por um dia|Você quebrou quatro copos e ganhou respeito.|t8 cx-1
Fazer um calendário da casa|Agosto é o gato.|cx3 fama2
Cobrar os fiados|Um pagou em sanfona.|cx5
Pesquisar o nome da casa|Já houve outra Cantina da Esquina. Não ficava na esquina.|fama2
Ensinar as contas à equipe|Pararam de perguntar por que não havia lagosta.|t4 cx3
Convidar a concorrência para jantar|Combinaram o preço do pão e discordaram do resto.|fama3 cx3
Fazer um seguro|A corretora leu as letras miúdas em voz alta. Levou a tarde.|cx-3 t3
Responder a todas as cartas|Eram duzentas. Uma era para a farmácia.|fama5
Fotografar os pratos|O frango saiu melhor que você.|fama4 cx-1
Parar um dia para não fazer nada|Às onze da manhã, você já tinha consertado uma porta.|t3
Planejar os próximos cinco anos|Coube num guardanapo. Alguém limpou a boca nele.|t2 fama1
`],
rua: ["Levar a casa para fora", `
Servir café no ponto de ônibus|O motorista atrasou de propósito.|fama5 cx-1
Uma barraca na feira|Vendeu tudo às dez. O feirante ao lado pediu trégua.|cx6
Desfilar no aniversário da cidade|O carro alegórico era o seu fogão velho.|fama6 cx-3
Entregar sopa no frio|Um homem devolveu o pote lavado, com uma flor.|fama5 cx-2 t4
Pintar as portas da rua|A farmácia escolheu roxo e não se arrepende.|fama5 cx-3
Cozinhar no jogo do bairro|No intervalo, os dois times na mesma fila.|cx5 fama3
Aparecer no rádio|Você disse "é…" onze vezes. Alguém contou e veio dizer.|fama5
Panfletar vestido de cenoura|Um cachorro não perdoou.|fama4 t3
Cozinhar num casamento longe|A noiva fugiu. O jantar, não.|cx8 t-2
Dar aula na faculdade|Perguntaram sobre estratégia. Você falou da panela.|fama5
Um passeio de barco com jantar|Metade enjoou. A outra metade repetiu.|cx4 fama2
Trocar de esquina por uma noite|Os clientes fizeram o caminho de sempre e bateram na porta errada.|fama4
Cozinhar na praça|A estátua ganhou um prato. De manhã, estava vazio.|fama5 cx-1
Um piquenique para os garis|Contaram o que a cidade joga fora. Vocês mudaram duas coisas.|fama4 t4
Mandar pratos aos vizinhos novos|Um devolveu com bolo. Começou uma guerra gentil.|fama4 cx-1
Alugar um caminhão e viajar um fim de semana|Pararam onde o caminhão parou.|cx5 t3
Fazer o lanche do posto de saúde|A enfermeira receitou o seu caldo a três pessoas.|fama5 cx-2
Desafio de comida no meio da rua|Venceu uma avó, de longe e sem esforço.|fama5
Pôr mesa na chuva de meteoros|Nublou. Ficaram até as quatro.|fama3 t3
Cantar parabéns para a rua|Cem anos de rua. Ninguém sabia a data, então escolheram.|fama6 cx-2
`]
},
tarefas: `
Pedir um prato só com o que está vencendo|Saiu uma torta sem nome que três mesas aplaudiram.|apelo4 hab2
Pedir que ensine um prato a você|Você levou a culpa e a queimadura. O prato ficou bom na quinta vez.|eu8
Pedir um cardápio de festa|Veio com nove páginas. Cortaram oito, e a festa foi linda.|cx5
Pôr {n} para receber os clientes na porta|Assustou dois e conquistou uma excursão.|fama4
Pedir uma receita que caiba num bilhete|"Alho. Paciência. Alho." Está emoldurada.|fama2 eu5
Pedir que prove a comida do concorrente|Voltou calad{o}, comeu pão e pediu para refazer o molho.|q4
Pedir que baixe o custo de um prato|Tirou um ingrediente. Era o que ninguém notava.|cx6
Pedir um prato para quem não mastiga|O pai de uma cliente comeu inteiro, e ela escreveu a vocês.|fama5
Mandar {n} cozinhar num asilo|Uma senhora corrigiu o ponto e tinha razão.|fama4 hab3
Pedir silêncio na cozinha por uma semana|Falaram por panelas. Foi pior.|eu-2 q3
Pedir uma sobremesa sem açúcar|Fez seis. A quinta não parece castigo.|apelo4
Pedir que conte as próprias falhas à equipe|Contou onze. Na décima segunda, todos já riam.|t7
Pedir um caldo que cure ressaca|Domingo virou o melhor dia da casa.|cx6
Desafiar {n} a cozinhar sem sal|Usou limão, raiva e tempo.|hab4
Pedir um prato com o seu nome|É doce no começo. {n} não quis explicar o resto.|fama3 eu4
Pedir que escolha a louça nova|Rejeitou quarenta pratos. O escolhido é branco.|sf1 cx-2
Pedir uma versão para crianças|A cenoura virou foguete. Pousou bem.|apelo3 fama2
Pôr {n} para cozinhar de olhos vendados|Acertou tudo, menos a porta.|t5 hab2
Pedir que recupere uma receita perdida|Procurou três pessoas que lembravam. Lembravam diferente.|apelo5
Pedir que escolha quem vai suceder|Pensou uma semana e apontou para quem ninguém esperava.|t4
Pedir que organize a geladeira|Está em ordem alfabética. A abobrinha se acha importante.|perdaf1
Pôr {n} para fazer o pão por um mês|O do dia vinte e três foi o primeiro redondo.|hab4 apelo2
Pedir que cozinhe para a equipe|Fez arroz para quarenta. São poucos na equipe.|t5 hab2
Mandar {n} às compras com você|Pechinchou um centavo por vinte minutos e venceu.|cx3 eu4
Pedir que limpe atrás do fogão|Achou uma colher, um brinco e um feijão que nasceu.|q2
Pedir uma ideia de prato|Tinha quatorze, num caderno, desde o primeiro mês.|apelo4 eu6
Pôr {n} para ensinar quem chega|Explicou tudo, até o que não sabia.|t4 hab2
Pedir que cuide dos caldos|Batizou a panela grande. Conversam.|q4
Pedir que decore o nome dos temperos|Provou todos. Espirrou no coentro em pó.|hab3
Deixar {n} montar os pratos numa sexta|Um saiu parecendo um rosto. A mesa pediu desculpas a ele.|hab4
Pedir que corte cem cebolas|Chorou por todas, e depois por um ex.|hab3 eu-2
Pedir que afie as facas|O silêncio nas tábuas foi notado.|q3
Mandar {n} à cozinha de um hotel por três dias|Voltou dizendo "sim, senhor" e perdeu o costume na hora do almoço.|hab5
Pedir que faça geleia|Dezoito vidros. No rótulo, "não abrir com pressa".|cx3
Pedir que meça o lixo da semana|O número está na parede, e diminui.|perdaf1
Pôr {n} para cozinhar o prato principal|Suou, acertou e saiu para tomar ar com o prato na mão.|hab5 eu6
Pedir que fotografe o preparo|Metade é dedo. A outra metade é linda.|fama3
Pedir que visite a horta|Trouxe verdura e um convite de casamento da dona.|apelo3
Pedir que monte o presépio de legumes|O pepino está excelente no papel de rei.|fama4 t3
Pedir que teste a massa sem ovo|A sétima tentativa parecia massa.|apelo3 hab2
Pedir que decore os nomes de uma noite inteira|Errou um. O cliente adotou o nome novo.|fama4 hab2
Pedir que venda o prato que ninguém pede|Acabou às nove. Disse apenas "não recomendo".|cx5
Pedir que atenda a mesa mais difícil|Saíram abraçados. Ninguém sabe o que foi dito.|s3 fama2
Pedir que ensine a equipe a carregar pratos|Um chão, onze pratos, muita teoria.|s4 cx-1
Pedir que escute o que dizem na saída|Trouxe seis elogios e a verdade sobre as cadeiras.|sf1
Pôr {n} para escolher a música|Tocou a mesma nove vezes. Na nona, todos cantaram.|t5
Pedir que escreva a lousa|"Hoje tem tudo, menos pressa." Fotografaram.|fama4
Pedir que recupere um cliente perdido|Ligou, ouviu trinta minutos e reservou a mesa da janela.|fama4 cx2
Pedir que crie um aperto de mãos da casa|Tem sete passos. O contador só sabe quatro.|t5
Pedir que sirva um jantar inteiro sem falar|Ganhou a maior gorjeta do ano.|fama3 hab3
Pedir que receba uma excursão|Trinta e oito pessoas e um papagaio, que pediu sobremesa.|cx6
Pedir que arrume as mesas de outro jeito|Couberam mais duas e uma briga sobre a janela.|mesas1
Pedir que descubra quem leva os cinzeiros|Era uma colecionadora. Devolveu com etiqueta e data.|t3 fama2
Mandar {n} jantar no concorrente|Voltou com um guardanapo cheio de anotações e molho.|s4
Pedir que treine o "pois não"|Tem onze entonações. A oitava resolve tudo.|hab4
Pedir que conte uma história por mesa|Era a mesma história. Teve onze finais.|fama4
Pedir que cuide da porta num sábado|A fila cantou. A rua reclamou e depois cantou também.|cx4 fama2
Pedir que escolha os uniformes|Agora têm bolso. Todos acham isso extraordinário.|t6 cx-2
Pedir que resolva a disputa da mesa da janela|Fez um sorteio. O sorteio tem torcida.|fama3
Pedir que aprenda língua de sinais|Uma mesa inteira conversou com a casa pela primeira vez.|fama6 hab3
`,
personas: `
Não aceita opinião sobre o sal|Diz que aprendeu a cozinhar num navio. "No mar, ninguém devolve prato."|Prova o molho de olhos fechados e fala com a panela.|Contou que quase abriu um restaurante. Guarda a placa, já pintada.|Quer uma noite por mês sem cardápio, para cozinhar o que quiser.|Dar a noite sem cardápio|6|fama7 apelo6 eu12|A primeira noite teve nove clientes. A segunda, fila. Ninguém sabe o que vai comer, e é por isso que vêm.
Aprende olhando|Chega com um caderno na mochila e anota tudo, até o que você resmunga.|Fez o almoço da equipe. Repetiram, e ninguém disse por quê.|Recebeu proposta de outro lugar. Contou só para você saber que ficou.|Quer fazer um curso de cozinha à noite.|Pagar o curso|5|hab16 eu12|Na prova final, {n} serviu o prato da casa. Tirou a maior nota e trouxe a panela de volta.
Sabe o aniversário de quarenta clientes|Imita cada cliente. Imitou você também, sem perceber que estava perto.|Escreve letras de samba no bloco de pedidos. A mesa nove já recebeu uma.|Assobia mais baixo nos dias ruins. Hoje você reparou, e isso ajudou.|Quer cantar aqui, às sextas.|Dar o palco das sextas|4|fama8 eu30|Na primeira sexta, {n} desafinou no refrão. O salão cantou junto e resolveu.
Rápido no fogão e pontual no humor|Canta quando fica com os nervos à flor da pele. Hoje cantou o serviço inteiro.|Recortou a foto de um prato de fora do país. Já tentou quatro vezes em casa.|Perguntou, sem olhar para você, se um dia venderia uma parte da casa.|Quer passar três semanas numa cozinha de fora, para aprender.|Pagar as três semanas fora|14|hab14 apelo5 eu12|Voltou com uma faca nova, dois pratos e uma opinião firme sobre a sua manteiga.
Nunca faltou|Pesou a mão e a cebola na balança. Prefere a cebola.|Perguntou quanto custa um porco inteiro. É para uma festa, ou assim diz.|Consertou o exaustor com um cabide.|Quer sair às quatro nas quintas, sem dizer para quê.|Combinar as quintas|1|eu36|Era aula de desenho. Há desenhos na geladeira, e um deles é você, melhorado.
Carrega seis pratos|Jogava no gol quando era criança. Nunca deixou um copo chegar ao chão.|Um cliente estalou os dedos. {n} trouxe a conta.|Está ensinando o salão inteiro a dobrar guardanapo em forma de peixe.|Quer chefiar o salão, com o título escrito.|Dar o cargo|8|hab10 eu32|Tinha mandado fazer o crachá antes de você oferecer. Estava na gaveta.
Fala baixo, e a cozinha inteira obedece|Chega uma hora antes para ficar a sós com as panelas.|O médico mandou diminuir o ritmo. Contou isso carregando uma caixa.|Tem um caderno de receitas sem as quantidades. "Quem sabe, sabe."|Quer que o que sabe não se perca.|Dar uma tarde por semana para ensinar|3|t9 eu12|As quantidades foram parar no caderno, a lápis, na letra de outra pessoa.
Tem pressa de tudo|Quer saber o porquê de cada coisa. Ontem foi a folha de louro.|Cortou o dedo e continuou. Você mandou parar; parou de má vontade.|Começou a vender doces na saída, com a sua permissão, que você não lembra de ter dado.|Quer pôr um doce seu no cardápio da casa.|Servir o doce|2|apelo9 eu24|Pedem o doce antes do prato. {n} finge que não repara.
Erra o pedido e acerta a conversa|Trocou dois pratos de mesa. As mesas gostaram mais assim.|Anda comprando pão três vezes por dia. Há alguém na padaria.|Decorou o cardápio em francês. A pronúncia é problema de quem ouve.|Quer aprender sobre vinhos.|Pagar o curso de vinhos|5|hab15 apelo4 eu12|Agora descreve vinho como quem descreve parente. Vende o dobro.
Mede tudo, até a fatia de limão|Refez o imposto da casa por diversão. Achou onze centavos.|Descobriu que a balança mentia oito gramas. Ficou uma semana sem falar de outra coisa.|Fez um bolo de aniversário para a mesa quatro. Não era aniversário de ninguém.|Quer acompanhar as compras com você.|Entregar as compras a {n}|0|perda-6 eu12|O lixo da cozinha caiu pela metade. O fornecedor passou a chamar {n} de doutor.
Conta histórias descascando|Cada batata tem uma história. Algumas são da mesma batata.|Conheceu quem tinha a casa antes. Diz que o fantasma é invenção; a goteira, não.|Está juntando dinheiro para uma casa com quintal.|Quer uma cadeira boa na cozinha.|Comprar a cadeira|1|eu32|Todo mundo senta nela, menos quando {n} chega.
Trata todo mundo por "meu bem", até a fiscalização|Mora em cima da farmácia e sabe quem está doente.|Guardou por dois anos um guarda-chuva esquecido. O dono voltou.|Diz que um dia vai embora em junho. Não disse de que ano.|Quer que os clientes antigos tenham mesa certa.|Pôr plaquinhas nas mesas dos antigos|2|fama5 eu26|Houve uma disputa pela mesa da janela. Resolveram com um campeonato de dominó.
`,
papo: `
Acha que a mesa dois dá azar. Sentou nela uma vez, e choveu dentro.
Confessou que come pão escondido às seis. Você também. Agora sabem.
Quer ver neve. Pediu para ficar um minuto na câmara fria.
Sabe quem está namorando pelo jeito de dividir a batata.
Quer que toquem samba no próprio velório, e que sirvam o bolinho.
Diz que chuva fina traz sopa, e chuva grossa traz massa. Conferiu por um ano.
Contou que chorou na primeira semana, atrás do freezer. Hoje mostra o lugar a quem chega.
Sabe imitar o barulho da máquina de cartão. Já enganou o contador.
Falou de um professor que lhe disse que não daria para nada. Convidou-o para jantar.
Percebeu que a clientela das terças envelheceu com a casa.
Acredita que todo prato quebrado leva uma briga embora.
Reparou que você come em pé. Puxou uma cadeira.
Confessou que era cliente antes. Mesa cinco, sem companhia, sempre pudim.
Acha que o gato da casa é um cliente antigo que voltou.
Quer mudar de letra. Está praticando nos bilhetes da geladeira.
Apostou que você não ficaria um dia sem entrar na cozinha. Ganhou às dez da manhã.
Tem uma playlist só para descascar. Ela muda conforme o legume.
Acha que o molho da casa tem gosto de domingo. Tentou explicar. Conseguiu.
Disse que o silêncio depois do último cliente é a sua música preferida.
Contou que quase foi embora no segundo mês. Foi a sopa que segurou.
Levou bronca do médico e trouxe a receita. "Rir" estava escrito à mão.
Disse que sabe a hora pelo sol na parede da despensa. Errou por três minutos.
Queria ter tido um restaurante. Olhou em volta e disse: "bom, quase".
Está em paz com o fogo, disse. O fogo não foi consultado.
Ouviu um cliente dizer que a casa salvou o casamento dele. Quis lhe contar logo.
Passou a cumprimentar a geladeira. Diz que ela trabalha mais que todos.
Aprendeu uma receita da sua família e perguntou se podia. Podia.
`,
sit: `
bilhete|O bilhete das cinco|Seu Osmar escreveu na caixa: "Preço novo. Motivo: o mar." Quer a resposta até as seis.|Pagar|cx-8 q5|No dia seguinte, veio um peixe a mais, embrulhado, sem bilhete.|Responder com outro bilhete|cx-4|Trocaram onze bilhetes. O acordo está escrito no verso de um papel de pão.|Ir ao cais falar com ele|cx-5 fama3|Ele tem voz fina e detesta que saibam. Fez o preço antigo em troca de segredo.
critica>critica2:4@1|A reserva em nome de Marta|A crítica do jornal reservou com outro nome. {c} já reconheceu a bolsa.|Avisar a cozinha|t-2 q6 fama6|{a} refez o prato três vezes. A crítica elogiou o pão.|Não dizer nada a ninguém|fama3|Saiu no domingo: "comi como se ninguém soubesse quem eu era". {c} recortou.|Mandar uma sobremesa|fama-4 cx-1|Ela pagou a sobremesa e escreveu sobre isso.
<critica2|Marta voltou|Quatro anos depois, a mesma mesa. Desta vez, reservou com o nome verdadeiro e veio com a mãe.|Servir o que a mãe pedir|fama9|A mãe pediu ovo frito. A coluna daquele domingo tinha uma palavra só no título: "Ovo".|Sentar com elas|fama6 s-3|Ela está largando o jornal. Quis se despedir dos lugares, e a lista era curta.
goteira>goteira2:5|A goteira|Pinga na mesa sete. Os clientes acham charmoso. A mesa, não.|Trocar o telhado|cx-22 qual3 fama2|Acharam no forro um cardápio de 1961. O bife custava dois.|Pôr um vaso embaixo|cx-1 fama2|A planta cresceu tanto que a mesa sete virou a mesa da planta.|Tirar a mesa sete|mesas-1|Pedem a mesa sete até hoje.
<goteira2|O telhado cobrou|Cinco anos depois, não pinga mais: escorre. Foi durante o jantar de um casamento.|Refazer tudo agora|cx-36 qual3 fama2|Os noivos dançaram na chuva, entre a mesa sete e a oito. Querem repetir nos dez anos.|Lona, até o ano que vem|cx-4 fama-7|A lona é azul. O salão inteiro ficou com cara de aquário.
casamento|Um casamento na terça|Um casal quer casar aqui. Conheceram-se na fila do banheiro.|Fechar a casa para eles|cx14 t5|O padre pediu a receita do bolinho. O DJ também.|Casar com a casa aberta|cx6 fama8|Os clientes viraram convidados. A mesa quatro fez discurso.|Recusar|t2|Casaram na padaria. Havia um lugar com o seu nome.
vizinho>vizinho2:3@1|O restaurante da frente|Abriu outro na frente do seu. O dono atravessou a rua para se apresentar e contou as suas mesas.|Retribuir a visita|fama2|A comida é boa. Isso atrapalhou o seu jantar.|Baixar o preço por um tempo|cx-12 fama5|Ele baixou também. Por dois meses, o bairro nunca comeu tão bem.|Mudar um prato para longe do dele|apelo7 t-2|Quem não decide, almoça lá e janta aqui.
<vizinho2|A frente fechou|As luzes de lá apagaram ontem. O dono está na sua calçada, com uma caixa e uma frigideira.|Comprar as mesas dele|cx-9 mesas4|São melhores que as suas. Ele ajudou a carregar e consertou uma perna.|Oferecer um jantar|fama7 t6|Ele comeu devagar e disse o que faltava no molho. Faltava mesmo.|Alugar o ponto dele|cx-30 mesas8|Agora são dois lados da rua. {c} atravessa com a bandeja e ganhou uma placa de trânsito.
fiscal|A fiscalização|A fiscal abriu a geladeira, fechou e anotou por quatro minutos.|Arrumar tudo na semana|cx-9 q3|Ela voltou, abriu a geladeira e anotou por quatro segundos.|Pedir prazo|cx-3 t-4|O prazo acabou numa sexta-feira, às sete da noite.|Discutir a anotação|cx-14 fama-3|Você tinha razão em uma das nove.
receitaroubada@2|O prato na televisão|Um programa ensinou o seu prato. Com outro nome e a mesma louça.|Ligar para a emissora|fama9|Convidaram a casa. {a} foi, corrigiu a apresentadora ao vivo e virou meme.|Pôr no cardápio "o original"|apelo6|O outro continua no ar. O seu continua melhor.|Procurar quem contou|t-9|Todos se sentiram acusados. Era a louça: o vendedor é o mesmo.
menino>menino2:9|O menino do troco|Um menino entra todo dia, pergunta o preço do pudim e sai. Hoje faltam vinte centavos.|Dizer que está em promoção|fama3|Ele voltou com quatro amigos e perguntou da promoção.|Deixar ele ajudar a pôr as mesas|t3|Põe o garfo do lado errado e não aceita correção.
<menino2|Aquele menino|Tem dezenove anos agora e uma pasta na mão. Quer trabalhar aqui. O garfo continua do lado errado.|Contratar por experiência|t9 s8 cx-6|Atende como quem está em casa. Está.|Pagar os estudos dele primeiro|cx-12 fama8|Formou-se em outra coisa. Traz a turma inteira toda sexta-feira.
greve|Todos de braços cruzados|A equipe está na calçada, de avental. O salão abre em uma hora.|Ouvir e pagar o que falta|cx-13 t18|Eram três coisas. Duas você não sabia.|Prometer para o mês que vem|t-8 s-4|Entraram. Ninguém cantou naquela noite.|Servir as mesas com as próprias mãos|s-14 t5|Foram onze pratos trocados. Do lado de fora, a equipe começou a dar conselhos e acabou entrando.
festa_rua|A rua fechada|O bairro quer fazer a festa na sua porta e pede a cozinha emprestada.|Emprestar a cozinha|t-3 fama11|Sobraram sete panelas que não são suas.|Vender na calçada|cx9 fama4|Acabou tudo às nove. Venderam até o gelo.|Fechar e ir dançar|t12 cx-3|{b} dança muito bem. Ninguém fazia ideia.
faltaluz|Sem luz às oito|O quarteirão apagou com o salão cheio.|Velas e o que estiver no fogo|fama7|Três clientes pediram para reservar "a noite das velas". Você disse que ia ver a agenda.|Não cobrar de ninguém|cx-6 fama9|Quase todos voltaram para pagar. Um pagou duas vezes.|Fechar|cx-4|A luz voltou quando o último virou a esquina.
heranca_caderno@3|A dona do caderno|Uma senhora trouxe o caderno da mãe, que cozinhou nesta casa há cinquenta anos. Quer que alguém use.|Refazer um prato dela|apelo10 t3|A senhora provou, ficou quieta e pediu para levar um pouco.|Emoldurar uma página|fama4|É a página do pudim, com uma mancha de pudim.|Agradecer e devolver|t1|Ela disse que entendia. O caderno estava na mesa quando você fechou.
aluguel@1|O dono do imóvel|O aluguel vai subir um terço. Ele trouxe a notícia e pediu a costela.|Aceitar|cx-20|Ele deixou gorjeta.|Ameaçar sair|cx-8 t-5|Subiu metade disso. {c} já tinha contado as caixas.|Propor comprar o ponto|cx-70 renda12|O contrato foi assinado na mesa dois. O aluguel acabou.
aplicativo>pedidok:3@1|A entrega|Um aplicativo quer a casa. A comissão é de um quarto, e os motoqueiros já estão na porta.|Entrar|cx11 s-5 renda5|Alguém pede a sopa todo dia, às três da manhã. O nome é só "K.".|Entregar com gente nossa|cx4 t-2 fama4|{b} fez a primeira a pé e voltou com um cachorro atrás.|Não|t3|"Sopa não viaja", disse {a}. A frase está na parede.
<pedidok|K.|O pedido das três da manhã veio com um recado: "É o último. Obrigado pela companhia."|Levar pessoalmente|fama3 t8|Era enfermeiro do turno da noite. Ia mudar para o dia. Hoje almoça aqui às terças.|Escrever no saco|t5|Vocês escreveram "a sopa sente a sua falta". Semanas depois, K. pediu almoço.
alergia|A mesa três|Uma cliente perguntou se havia castanha. {c} disse que não. Havia.|Hospital, conta e desculpas|cx-9 fama1 t-2|Ela passou bem. O cardápio ganhou uma coluna nova, e ela conferiu o texto.|Só pedir desculpas|fama-9|A história chegou à padaria antes de você.
ator|O ator da novela|Sentou no fundo, de boné. O salão inteiro está fingindo que não viu, muito mal.|Tratar como qualquer um|fama6|Ele voltou, sem boné.|Pedir uma foto para a parede|fama9 t3|Na foto, ele está de olho fechado, e você também.|Pôr numa sala reservada|cx-2|Era a despensa. Ele jantou entre as batatas e adorou.
ladrao|A porta arrombada|Levaram o rádio, o caixa e um pernil. Deixaram o cofre aberto, vazio e limpo.|Trocar as portas|cx-8|O serralheiro janta aqui há anos e não quis receber. Você pagou em pernil.|Contratar um vigia|cx-11 t6|O vigia lê romances. Agora a cozinha discute o capítulo.|Pôr só uma placa de cachorro|cx-3|Um cliente perguntou o nome dele. {c} respondeu na hora: "Fiscal".
nome_prato|O prato com nome de cliente|Um cliente de toda segunda-feira faz oitenta anos. Quer um presente: o nome dele no cardápio.|Dar o nome ao que ele sempre pede|fama6 apelo3|O "Sr. Waldir" sai bastante. Às vezes ele mesmo leva à mesa.|Dar a cadeira dele|t3|Tem plaquinha. Ninguém mais senta.
concurso@2|O melhor da cidade|Um concurso quer inscrever a casa. {a} diz que não se importa e já passou o avental.|Inscrever o prato mais difícil|t5 fama8 cx-5|Segundo lugar. {a} mandou emoldurar o primeiro, para lembrar quem foi.|Inscrever o prato do dia|fama11|Os jurados repetiram. O diploma diz "simplicidade", com erro de grafia.|Não se inscrever|t-4|Ganhou alguém que aprendeu aqui e agradeceu no microfone.
fermento>fermento2:7|A massa da dona Elvira|Uma vizinha de noventa anos quer deixar para vocês um fermento natural. Ele é mais velho que ela.|Aceitar, com as instruções|apelo6 t3|Come todo dia às seis. Está na escala, com o nome dele.|Pedir que ela ensine|apelo9 t5 cx-2|Ela veio às quintas o ano inteiro. Bateu na mão de {a} com a colher.
<fermento2|O fermento|O neto da dona Elvira veio de longe. Quer saber se vocês ainda têm o fermento da avó. Está na porta, com um pote vazio.|Dar a metade|fama7 t7|Semanas depois, chegou a foto de um pão. Meio torto. Igual aos dela.|Assar um com ele|t10 cx-1|Ele errou o ponto três vezes. Na quarta, a cozinha ficou com o cheiro da casa dela.
tv_jogo|O televisor|É final de campeonato. Metade do salão quer ver. A outra metade veio para fugir disso.|Ligar|cx8 s-5|No gol, voaram dois pratos. Um era de quem não gosta de futebol.|Não ligar|fama2 cx-3|{b} gritou o gol da cozinha. Todos fingiram surpresa.|Ligar sem som, com {c} narrando|fama8|Os dois times ganharam apelidos. O juiz também.
chuva|A enxurrada|A rua virou rio. Há vinte pessoas presas no salão e nenhuma com pressa.|Cozinhar para todos|cx-4 fama9|Saiu uma sopa sem nome. Ainda perguntam por ela.|Pôr as mesas para cima|t4|Os clientes ajudaram. Um era arquiteto e deu ordens.
emprestimo|O gerente do banco|Ele veio almoçar sem ser convidado. Pagou com cartão e deixou outro cartão em cima da mesa.|Pegar um empréstimo|cx18|Assinado entre o café e a conta. A caneta era dele; a mancha de molho, sua.|Pedir prazo aos fornecedores|cx14 q-4|Deram. A alface ficou menor.|Dizer que está tudo ótimo|t1|Ele olhou para as mesas vazias, uma por uma, com educação.
filial>filial2:4|Outra casa|Um grupo quer abrir a sua casa num shopping: o mesmo nome, a mesma placa e nenhum dos cheiros.|Abrir|cx-90 renda14 fama4|O pudim de lá tem a mesma receita. {a} provou e disse: "é um pudim".|Vender só a receita|cx28 t-3|Está no mercado, congelada, com uma foto que não é daqui.|Ficar com uma só|t9 fama4|{c} respirou tão alto que o investidor ouviu.
<filial2|A casa do shopping|A outra casa vende o dobro e não tem um cliente com nome. O grupo quer comprar a sua parte.|Vender|cx140|O letreiro de lá ficou com o seu nome. O seu ficou com o cheiro.|Mandar {b} tomar conta|cx26 t6|Em seis meses, já sabiam o nome de três clientes. E de um cachorro.
livro@6|O livro|Uma editora quer um livro da casa. {a} quer receitas. {c} quer histórias.|Receitas|cx7 t5|Faltou uma medida na página trinta. Ligam até hoje.|Histórias|cx5 fama9 t5|Metade é mentira. É a metade de que mais gostam.
incendio|O fogo|A boca do fogão que tinha vontade própria fez a dela. A cortina foi junto.|Trocar tudo o que queimou|cx-24 q3|O fogão novo é silencioso. {a} conversa com ele mesmo assim.|Pintar por cima|cx-5 q-8 t-8|O cheiro ficou um ano. Alguns clientes elogiaram o defumado.
panela@4|A panela sumiu|A panela grande sumiu. Tem trinta anos, um amassado e todos os pratos bons da casa.|Comprar outra igual|cx-2 t-3|Não é igual. {a} amassou no mesmo lugar, para ver se ajudava.|Pôr um cartaz de "procura-se"|fama6|Apareceram quatro panelas. A sua veio num táxi, sozinha.
silencio@5|O casal que não fala|Jantam aqui há sete anos sem trocar uma palavra. Hoje ela veio sozinha e pediu os dois pratos.|Servir os dois|t4 fama2|Ela conversou com a cadeira o jantar inteiro. Rindo.|Sentar um minuto|t7|Os dois eram surdos. Você tinha passado sete anos perdendo a conversa.
musica|O rádio|O rádio da cozinha quebrou. Descobriram que cada um ouvia uma música diferente.|Um dia para cada um|t10|Quarta-feira é o dia de {b}. Os clientes escolhem o dia de jantar por isso.|Um rádio novo, e quem chega primeiro escolhe|cx-1 t5 q3|Nunca chegaram tão cedo.
formatura@7|A conta de dez anos|Um homem quer pagar um jantar que deixou de pagar há dez anos. Lembra o valor e o que comeu.|Receber|cx1|Ele pediu recibo. Está na carteira dele.|Trocar por outro jantar|fama6|Comeu o mesmo prato, pagou os dois e contou por que tinha corrido. Era um pedido de casamento. Ela disse não.
receita_medico|O susto|{a} sentou no chão da cozinha e disse que era calor. Não era.|Fechar e ir junto ao hospital|cx-7 t14|Era o coração, e deu tempo. Voltou três semanas depois, com proibição de sal e muita opinião.|Chamar a ambulância e abrir|cx2 t-12|Deu tudo certo no hospital. Na cozinha, ficou um silêncio.
protesto|Caro demais|Escreveram na calçada, com giz: "aqui jaz o prato barato". Tem até flores.|Voltar com um prato barato no almoço|fama9 cx-5|O autor do giz veio almoçar. Era o antigo cliente da mesa um.|Deixar a chuva apagar|fama-3|Não choveu por três semanas.|Pôr uma placa de verdade|fama5|Virou ponto de fotografia. As flores são trocadas toda semana, e não é por vocês.
escola@3|A escola pública|A diretora da escola quer que alguém da casa ensine merenda de verdade. De graça, às segundas.|Mandar {a}|t3 fama8 q-3|Trezentas crianças comeram abobrinha. Uma repetiu e pediu sigilo.|Mandar mantimento|cx-5 fama4|Chegou uma carta com oitenta assinaturas e um desenho de uma cenoura brava.
garrafa@8|A garrafa da abertura|No fundo da despensa está a garrafa que você guardou para quando a casa desse certo. Dez anos de pó.|Abrir hoje, com a equipe|t16|Virou vinagre. Beberam assim mesmo.|Guardar mais um pouco|fama1|Você limpou o pó e pôs de volta. Todo mundo viu.
despedida_rua@10|O prédio|Uma construtora quer o quarteirão. A farmácia já vendeu. Faltam a padaria e você.|Ficar|fama12 cx-6|O prédio subiu em volta. Da janela do quinto andar, pedem a conta por sinais.|Vender e reabrir na outra rua|cx80 fama-8 t-6|Levaram tudo a pé, em fila: panela, cadeira, planta. A mesa sete foi por último.|Combinar com a padaria|fama8 t6|Os dois disseram não na mesma hora, na mesma folha. O pão ficou grátis para sempre.
aprendiz_famoso@11|Alguém que passou por aqui|Quem lavava prato aqui no segundo ano ganhou uma estrela em outro país. No discurso, falou da sua cozinha. Mal.|Mandar parabéns|fama9|A resposta veio com um pedido: a receita do feijão.|Convidar para cozinhar uma noite|cx12 fama10 t-2|Lavou os pratos no fim, por hábito.
critico_novo@7|O rapaz do vídeo|Ele filma cada garfada para dois milhões de pessoas. Ainda não provou nada: a comida esfriou.|Esquentar o prato e desligar a luz dele|fama10|O vídeo é dele comendo no escuro, calado. Foi o mais visto.|Deixar filmar|fama6 s-6|Por um mês, vieram fotografar o pudim. Alguns comeram.
voto@4|A mesa dos dois candidatos|Os dois candidatos a prefeito reservaram para a mesma noite. Um não sabe do outro.|Mesas em pontas opostas|cx4|Encontraram-se no banheiro. Saíram os dois com a mesma cara.|A mesma mesa|fama11 t3|Discordaram de tudo e dividiram a sobremesa. A foto está nos dois comitês.
neve|A porta da câmara|A porta da câmara fria travou com {b} do lado de dentro. Já faz dez minutos.|Arrombar|cx-6 t4|Saiu com gelo na sobrancelha e a contagem do estoque pronta.|Chamar o técnico e conversar pela porta|t-4 cx-2|Foram quarenta minutos. Falaram mais do que no ano inteiro.
vinteanos@18|Uma festa que você não marcou|As luzes estão apagadas, e há gente demais respirando lá dentro.|Entrar|t15 fama6|Estavam todos: o fiscal, o homem do recibo, K., a mesa quatro. Alguém pôs o garfo do lado errado.|Dar mais uma volta no quarteirão|t12 fama6|Você precisava de um minuto. Esperaram vinte, no escuro, comendo escondido.
gato|O gato|Um gato entrou, escolheu a cadeira do canto e dormiu. O cliente da cadeira está de pé, ao lado, sem reclamar.|Ficar com ele|t7|Chama-se Conta, porque chega sempre no fim.|Achar uma casa para ele|fama4|Está com a farmacêutica. Vem jantar às terças, com ela.
gemeos|Dois clientes iguais|Dois gêmeos jantam aqui há meses, em dias diferentes, e nenhum sabe do outro. Hoje vieram os dois.|Pôr em mesas vizinhas|fama5|Fingiram um espelho por meia hora. A sala inteira assistiu.|Uma mesa só|t4 fama3|Não se falavam desde uma herança. A herança era uma panela.
bodas|Sessenta anos juntos|Um casal quer repetir o jantar do primeiro encontro. O prato saiu do cardápio há décadas.|Procurar a receita|q3 fama6|Acharam numa revista velha. "Era pior", disse ele. "Era igual", disse ela.|Inventar com o que lembram|apelo4|Cada um lembrava um prato diferente. Serviram os dois.
poeta|Quem paga com versos|Um cliente comeu, bebeu e ofereceu um poema em pagamento.|Aceitar|cx-1 fama4|Rima "costela" com "janela". Está no banheiro, e muita gente demora.|Pôr para lavar a louça|t3|Lavou tudo e escreveu sobre isso. Era melhor.
formiga|As formigas|Uma fila de formigas atravessa o salão. Ela é reta, calma e termina no pudim.|Dedetizar|cx-4|Fecharam por um dia. As formigas foram para a concorrência.|Descobrir de onde vêm|cx-1 perda-2|Vinham de um pote de mel esquecido desde a inauguração.
discurso|Um brinde longo demais|Num aniversário, um tio está falando há vinte e cinco minutos. A comida esfria, e a família olha para você.|Apagar as luzes e entrar com o bolo|fama5|Aplaudiram o bolo como nunca se aplaudiu um bolo.|Pedir que ele termine sentado|fama2 t3|Terminou sentado, vinte minutos depois.
cadeira|A cadeira quebrou|A cadeira cedeu debaixo de um senhor muito digno. Ele continua no chão, com o garfo na mão.|Trocar todas as cadeiras|cx-13 s5|Ele veio inaugurar. Sentou devagar.|Pagar o jantar e reforçar as velhas|cx-4 fama1|Ganhou uma plaquinha: "aqui caiu". Ele mostra a todo mundo.
sabor|Sem gosto|{a} pegou uma gripe e perdeu o paladar. São duas semanas.|Provar tudo no lugar|q3 t3|Você engordou e aprendeu a palavra "acidez".|Pedir que os clientes provem|fama5 q-2|Votavam com colheres. Teve segundo turno.
trem|A excursão errada|Um ônibus com quarenta e dois turistas parou aqui por engano. O restaurante certo fica em outro estado.|Dar um jeito|cx8 t-3|Nenhum notou o engano. Um elogiou a vista para o mar.|Mandar para os vizinhos também|cx4 fama6|A rua inteira serviu. A farmácia fez sanduíche.
bilhetemesa|O bilhete na mesa cinco|Acharam embaixo do prato: "Se alguém ler, me dê um motivo para voltar para casa."|Pôr a resposta na lousa|fama7 t4|Escreveram: "porque amanhã tem sopa". No dia seguinte, alguém pediu a sopa e chorou.|Procurar quem escreveu|t6|{c} lembrava o rosto. Foram caminhar. Voltou para casa, com pudim.
cliente_dono|O engano|Uma mesa inteira pensa que {c} é quem manda aqui, e {c} não desmentiu.|Entrar na brincadeira|t6 fama2|Você serviu a noite toda. Recebeu uma bronca muito justa.|Apresentar-se|t-2|A mesa ficou decepcionada com você.
tempestade_pao|Sem pão na cidade|Os padeiros pararam. Há uma fila na sua porta por causa do cheiro.|Assar para todos|cx6 t-2 fama6|Foram seiscentos. O último foi partido em oito.|Só para os clientes|cx3|Um pãozinho foi leiloado na mesa quatro.
caligrafia|O pedido ilegível|A cozinha preparou o que leu: "um urso com batatas". O cliente espera um urro de alegria ou o próprio dinheiro.|Servir o tal urso|fama6|Era massa em forma de urso. Entrou no cardápio infantil.|Dar um curso de letra|cx-1 s4|{c} agora escreve melhor que o convite do casamento.
medalha|O brinde do prefeito|A prefeitura quer dar à casa o título de "patrimônio do sabor". É preciso ouvir quatro discursos.|Ouvir os quatro|fama7 t-2|Foram seis. A placa tem o nome da rua errado.|Mandar {b}|t4 fama5|Dormiu no terceiro, aplaudiu na hora certa e trouxe a placa no ônibus.
cheiroqueimado|Alguém queimou o arroz|Queimou. Todo. É sábado, e ninguém assume.|Assumir você|t10|Todos sabiam que não era. Nunca trabalharam tanto.|Vender como "arroz de fundo"|cx4 fama2|Agora pedem queimado. É mais difícil do que parece.
fotografo|As fotos antigas|Um fotógrafo de noventa anos tem quarenta fotos da sua esquina. Uma por ano.|Expor todas|cx-3 fama8|Na de trinta anos atrás, passa alguém que se parece demais com {c}.|Pedir a deste ano|t7|Saíram todos na porta. Um piscou. Ele disse que era essa.
aposta|O prato impossível|Um cliente aposta que ninguém come três feijoadas. Ele mesmo está pálido na segunda.|Pôr a aposta no cardápio|cx5 fama4|Só uma pessoa conseguiu. Tem um metro e cinquenta.|Tirar o prato da frente dele|fama4|Ele agradeceu com a mão. Falar era impossível.
ensaio|A orquestra sem teto|O teatro fechou para obras. A orquestra pergunta se pode ensaiar aqui às segundas.|Pode|fama7 t5|A lasanha tem trilha sonora. O tímpano fica na despensa.|Só os violinos|fama4|O homem da tuba manda cartas.
alface|Uma lagarta na salada|Ela está viva, é verde e parece satisfeita. A cliente a encontrou primeiro.|Trocar tudo e pedir desculpas|cx-1 fama2|Ela quis levar a lagarta. Mandou foto da borboleta.|Lavar a cozinha de cima a baixo|cx-3 q4|Nunca mais houve lagarta. A cliente acha uma pena.
testamento|A herança do Sr. Anselmo|Um cliente antigo morreu e deixou para a casa a cadeira em que sentava. A cadeira já era sua.|Pôr na parede|fama5|Fica a dois metros do chão. Ele ia gostar da vista.|Deixar no lugar|t6 fama2|Às vezes alguém senta sem saber e pede o prato dele.
robo@4|O garçom de lata|Um vendedor trouxe um robô que leva pratos. Ele canta. Ninguém pediu.|Testar por um mês|cx-5 fama4 t-2|Caiu na escada do depósito. {c} foi ao velório.|Recusar|t4|{c} imitou o robô a noite inteira e recebeu mais gorjeta que ele.
dieta|O bairro de dieta|Uma novela convenceu a rua inteira a parar de comer pão. Metade das mesas pede só alface.|Caprichar nas saladas|apelo6|A dieta durou dezenove dias. A salada ficou.|Esperar com o pão no forno|cx-3 fama4|O cheiro venceu a novela no capítulo doze.
telefone_mudo|A ligação de toda noite|O telefone toca às nove. Ninguém fala. Dá para ouvir a respiração e uma televisão.|Contar o cardápio|t5 fama3|Na décima noite, uma voz muito velha pediu a sopa.|Perguntar se está tudo bem|t6|Era alguém que gostava do barulho do salão. Deixam o telefone fora do gancho às nove.
mudanca_nome@5|O apelido|Ninguém mais chama a casa pelo nome. A rua inventou outro, e ele é melhor.|Trocar a placa|cx-4 fama9|No dia seguinte, voltaram a usar o antigo.|Manter o nome|fama2|As cartas chegam com os dois.
bolo|O bolo sem dono|Alguém encomendou um bolo de três andares e não veio. Está escrito "Desculpa, Sônia".|Achar a Sônia|fama7|Achavam que era uma. Apareceram quatro, e todas mereciam.|Dividir com o salão|t4 fama4|Cantaram "desculpa, Sônia" no ritmo de parabéns.
`
}));
