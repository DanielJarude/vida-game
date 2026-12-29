/** VIDA 74 · Revenda de veículos: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('revenda_veiculos', {
lugares: `
patio|O pátio|carro carro poste +carro +moto +barraca +arvore
salao|O salão|carro mesao cadeiras +vaso +luz +tv +quadros
preparo|A preparação|elevador ferramentas carrob +bancada +tanque +luz +caixas
mesa|A mesa do negócio|escrivaninha caixa arquivo +computador +cafeteira +cofre +poltrona
rua|Test drive|carro arvore semaforo +ponte +caminhao +banco +casinha
`,
papeis: ["vendas", "avaliação", "preparação dos carros"],
treino: "Avaliar motor|Funilaria|Documentos|Vender sem mentir|Polimento|Financiamento|Carros antigos|Motos|Negociar compra|Test drive|Garantia|Fotografar carro",
obras: `
patio|O pátio|piso||Cimentar o pátio|9|Os carros pararam de afundar. Um Fusca foi encontrado durante a obra.|qual3 mov3
patio|O pátio|cobre|piso|Cobrir metade das vagas|12|Sol estraga pintura e vendedor. Ambos melhoraram.|perda-4 qual3
patio|O pátio|luz|piso|Iluminar à noite|5|Às onze, há um homem em frente ao vermelho. Volta amanhã com a esposa.|mov5 fama2
patio|Os carros|ordem||Lavar tudo toda manhã|2|Um dos pretos era azul.|mov4 fama2
patio|Os carros|barato|ordem|Ter sempre um carro que o trabalhador possa pagar|6|Fica junto ao portão. Já foi onze carros diferentes e uma mesma alegria.|fama8 mov4
patio|Os carros|moto|ordem|Vender motos também|9|A primeira saiu com um padre. Costas retas, batina presa.|renda8 mov4
patio|Os carros|velho|ordem|Ter um canto para carros antigos|14|Vendem pouco. Dão assunto para todos os outros.|renda5 fama6
salao|O salão|vidro||Trocar a frente por vidro|13|Um passarinho e dois clientes ficaram confusos na primeira semana.|mov5 fama2
salao|O salão|crianca|vidro|Pôr um canto para crianças|2|Tem um volante. Os pais disputam.|fama5 mov3
salao|O salão|cafe|vidro|Servir café que preste|2|O despachante passa todo dia "para ver se tem novidade".|mov3 t3
salao|A verdade|ficha||Pendurar em cada carro o que ele tem de ruim|0|"Bate a porta com força. Consome. É honesto." Vendeu em uma hora.|fama10 mov3
salao|A verdade|garant|ficha|Dar garantia por escrito|4|"Se quebrar, a culpa é nossa." A cidade leu duas vezes.|fama9 mov5
preparo|A oficina|eleva||Comprar um elevador|11|{c} viu a cidade por baixo e fez um diagnóstico.|qual5
preparo|A oficina|pintura|eleva|Montar uma cabine de pintura|16|Sai brilhando. {c} também, um pouco, de verde.|qual5 renda4
preparo|A oficina|peca|eleva|Guardar peças de carros que não têm conserto|3|Um deles vive hoje em nove outros.|perda-5
preparo|A revisão|lista||Revisar noventa pontos antes de vender|4|O ponto 57 é "cheiro".|qual7 fama3
preparo|A revisão|scan|lista|Comprar um aparelho que lê o motor|8|O carro confessou coisas que o dono não.|qual5
mesa|A compra|compra||Comprar carros direto das pessoas|5|Um senhor vendeu e pediu para se despedir. Deram-lhe dez minutos e a chave.|perda-3 renda5
mesa|A compra|leilao|compra|Comprar em leilões|7|Veio um ônibus de brinde. Ninguém sabe a quem reclamar.|perda-5
mesa|O pagamento|parcela||Financiar com juros decentes|6|O banco estranhou. O cliente também. Só o vendedor dormiu bem.|renda8 mov5
mesa|O pagamento|troca|parcela|Aceitar quase tudo na troca|3|Já entraram um trator, um piano e meio barco.|mov5 fama4
mesa|Os papéis|doc||Resolver a documentação no mesmo dia|3|{b} fala a língua do cartório e tem sotaque.|qual4 fama5
rua|O test drive|longe||Deixar o cliente ficar um dia com o carro|2|Um deles fez a mudança, buscou a sogra e casou a prima. Comprou.|mov6 fama4
rua|O test drive|percurso|longe|Montar um percurso com buracos de verdade|1|"Passe naquele ali. Isso. Agora sorria."|qual4 fama4
rua|A cidade|escola||Emprestar carro à autoescola|3|Saiu daqui dando soluços. Metade da cidade aprendeu a soluçar nele.|fama6 mov3
rua|A cidade|aluga|escola|Alugar carros|15|Devolvem com areia, confete e, uma vez, um bode.|renda9 mov3
rua|A cidade|eletr|longe|Trabalhar com carros mais econômicos|13|O posto da esquina mandou um olhar.|renda7 fama4 perda-1
`,
ano: {
patio: ["No pátio", `
Vender o carro que ninguém quer|Era marrom. Uma viúva disse: "é a cor dele". Não perguntaram de quem.|cx6 fama3
Mudar a ordem dos carros por cor|De longe, parece uma caixa de lápis. As mães param.|mov5
Fazer um domingo de portas abertas|Trezentas pessoas sentaram, buzinaram e mexeram no espelho.|mov6 perda-1
Organizar um encontro de carros antigos|O mais velho chegou empurrado, com aplausos.|fama7 mov3
Pôr preço de verdade num sábado|"Sem conversa." Um freguês voltou para casa sem conversa e doente.|cx5 t2
Descobrir quem dorme no Opala|Era o vigia do banco. Dorme melhor do que lá, diz.|t4 fama3
Vender um carro sem mostrar o motor, só a história|Tinha feito três mudanças, um parto e uma fuga romântica.|cx6 fama4
Expor um carro desmontado inteiro|Quatro mil peças no chão. {c} sabe onde vai cada uma. Quase.|fama6 qual3
Dar nome aos carros mais antigos do estoque|"Paciência" foi vendida no mesmo dia.|mov4 t3
Lavar os carros com as crianças da rua|Os carros, as crianças e a rua saíram limpos. A mangueira, não.|fama5 t3
Tirar as bandeirinhas|Voltaram na segunda: parecia velório.|mov2 t2
Pôr um piano no pátio|Era o da troca. Tocam enquanto esperam a papelada.|fama6 mov2
Fazer uma feira com outras revendas|Venderam os carros um do outro. O acerto levou três noites e um churrasco.|mov6 cx3
Doar um carro para sortear pelo hospital|Ganhou uma enfermeira. Chorou dentro dele, com a porta fechada.|fama10 cx-2
Contar os quilômetros somados do pátio|Dava para ir à Lua, com paradas.|fama4 t2
Deixar um gato morar no pátio|Escolhe sempre o capô do que vai ser vendido. Os vendedores o observam.|mov3 t4
`],
salao: ["No salão", `
Vender o primeiro carro de alguém|Ajustou o banco onze vezes. Saiu a vinte por hora, acenando.|fama7
Convencer um cliente a gastar menos|"O senhor não precisa desse." Ele mandou a família inteira.|fama9 cx-1
Ensinar mulheres a não serem enganadas na oficina|Cinquenta alunas. Três oficinas mudaram de atitude, uma, de cidade.|fama10 mov3
Vender um carro a quem não dirige|Quer sentar nele e ouvir rádio, como com o pai.|cx5 fama5
Fazer um vídeo mostrando cada defeito|O barulho da porta tem hoje três versões dançantes.|mov6 fama5
Atender alguém de chinelos|Pagou à vista e pediu para não ser chamado de doutor.|cx9 fama3
Fazer um café da manhã para taxistas|Entre um pão e outro, disseram a verdade sobre todas as marcas.|qual4 mov4
Dizer que não a um carro roubado|O rapaz correu tanto que deixou o carro. Devolveram a uma professora.|fama8 qual2
Achar o carro igual ao da infância de um cliente|Cheirou o banco. Ninguém riu.|fama8 cx3
Contratar um palhaço para a porta|Vendeu dois carros. Está em treinamento.|mov4 t4
Pesar os prós e contras diante de um casal|Ela queria o verde. Ele também, mas tinha vergonha.|cx5 fama3
Pôr um telefone vermelho para reclamações|Tocou nove vezes. Oito tinham razão, a nona queria uma pizza.|qual4 fama4
Vender um caminhão a um poeta|Precisava "de espaço para os silêncios". Pagou em dia.|cx7 t2
Entregar um carro com laço|O laço tinha quatro metros. A avó usou depois como cortina.|fama5
Montar um quadro com fotos dos compradores|Na segunda fila, à esquerda: bico, tranças, buzina.|fama6 mov1
Fazer uma tarde de histórias de estrada|Um caminhoneiro calou a sala com a neblina de 1970 e tantos.|fama5 t4
`],
preparo: ["Na preparação", `
Ressuscitar um motor parado há vinte anos|Tossiu, xingou, cantou.|qual5 t3
Achar o que faz "nhec"|Uma moeda de outro país atrás do painel.|qual5
Tirar um cheiro que ninguém tira|Era um camarão, em gratidão desde o Carnaval.|qual5 perda-2
Salvar a pintura original|{c} poliu por nove dias. O reflexo tem mais dez anos que a gente.|qual5 fama3
Encontrar coisas embaixo dos bancos|Nove canetas, um dente, uma carta de amor não entregue. Entregaram.|fama8
Preparar um carro para um piloto de fim de semana|Chegou em último com um sorriso atravessando o capacete.|cx5 fama3
Adaptar um carro para quem não tem as pernas|Tudo na mão. Ele foi até o mar e telefonou de lá.|fama11
Pintar um carro à mão, com pincel|São trezentos pássaros. Ninguém tem coragem de lavar.|fama6 qual2
Trocar o motor num domingo|Montaram ao som do jogo. Um parafuso gritou gol.|qual4 t2
Ensinar um rapaz a consertar o que bateu|Aprendeu a funilaria e a frear.|fama6 perda-1
Descobrir um conserto malfeito e refazer|Havia massa, jornal e um pedaço de porta de geladeira.|qual6 cx-1
Montar um carro com pedaços de três|Tem documentos de um, alma de outro e o porta-malas do terceiro. Tudo na lei.|qual3 cx4
Guardar um carro para quem está preso|Lavaram todo mês. Saiu, viu, encostou a testa no capô.|fama8
Reformar uma ambulância da cidade|Voltou às ruas numa quinta. Na sexta, nasceu um menino nela.|fama10 cx-1
Fazer um carrinho de rolimã para o filho do cliente|Tem garantia de noventa dias e farol.|fama6 t4
Testar freios na ladeira|Desceram {a}, {b}, um saco de cimento e uma oração.|qual6
`],
mesa: ["Na mesa do negócio", `
Negociar com quem nunca perdeu uma negociação|Quatro horas. Ninguém ganhou, os dois contaram que sim.|cx6 t2
Devolver a diferença a quem pagou demais|Foram à casa dela com um envelope. Ela contou na missa.|fama10
Recusar um lote de carros de enchente|Brilhavam. Tinham um peixe no filtro.|qual6 fama3
Comprar a frota de uma empresa que fechou|Quarenta carros iguais e a tristeza de quarenta motoristas. Contrataram três.|perda-4 fama4
Renegociar com quem perdeu o emprego|Parou de pagar por quatro meses. Depois, pagou com um mês de sobra.|fama8
Ler um contrato de financiamento em voz alta|Na página três, o cliente pediu para sentar.|fama7 qual2
Descobrir a verdade no velocímetro|Tinha dado a volta. Duas vezes.|qual5 fama3
Fazer negócio com um aperto de mão|Os dois trouxeram papel, por educação. Ninguém usou.|cx4 fama5
Avaliar um carro cheio de lembranças|"Vale dez." "Vale mais." "Vale. Mas eu pago dez." Guardou-o.|fama6
Ensinar um jovem a não se endividar|Comprou uma bicicleta. Voltou em três anos, à vista.|fama8
Vender para a prefeitura do jeito certo|Quarenta e uma assinaturas. {b} emoldurou a última.|cx8
Comprar de volta um carro vendido há dez anos|Voltou com um arranhão, dois filhos e o mesmo cheiro.|perda-2 fama5
Dividir a comissão com quem lava|{c} achou que era engano. Conferiram: não era.|t8
Pagar uma multa que não era de ninguém|O radar fotografou o gato no volante. Mais ou menos.|t3 fama3
Fechar negócio às onze da noite|O bebê vinha chegando. Assinaram na maca.|fama8 cx4
Avaliar um calhambeque de colecionador|Ele não queria vender. Queria alguém que entendesse.|fama5 qual2
`],
rua: ["Na rua", `
Levar uma noiva à igreja no carro mais velho|Chegou atrasada, cheirando a gasolina e a história.|fama7 cx2
Fazer um test drive com uma senhora de noventa|Dirigiu a noventa.|fama5 t3
Rodar com uma equipe de mecânicos socorrendo na estrada|Vinte e um carros e uma mula.|fama9 cx-1
Ensinar um pai a ensinar a filha a dirigir|Primeira lição: descer do carro.|fama6 t2
Testar um carro num rio raso|Atravessou. O motorista, ainda não de todo.|qual4 t2
Correr atrás do cliente que esqueceu o troco|Alcançaram no terceiro semáforo, a pé.|fama7
Fazer um rali de bairro com padarias como postos|Venceu quem comeu menos. Foi vaiado.|mov5 fama4
Buscar um carro no fim do mundo|Quatrocentos quilômetros de terra. Valeu cada um e um amortecedor.|perda-3 t3
Desfilar no aniversário da cidade|A rainha acenou do conversível até ele parar de funcionar, e continuou.|mov4 fama4
Mostrar à escola como se para um carro|"A quarenta, daqui até lá." As crianças medem as ruas agora.|fama8
Entregar um carro numa ilha|Foi de balsa. A ilha tem uma rua e agora tem trânsito.|cx6 fama4
Pôr carros à disposição no dia da eleição|Votaram onze avós e um noivo fugitivo.|fama7
Consertar o carro do carteiro sem avisar|Desconfiou quando a buzina parou de latir.|fama6
Dirigir para os músicos do interior|Chegaram, tocaram, e {b} sabe agora três polcas.|fama5 t4
Dar carona no temporal|Foram dezoito viagens. O banco secou em maio.|fama8
Aceitar o desafio da ladeira impossível|Subiu de ré.|fama6 mov3
`]
},
tarefas: `
Pedir que {n} compre bem o carro da viúva|Pagou o justo e consertou a torneira dela.|fama7
Pedir que {n} venda o marrom|"Não é marrom. É chocolate." Vendido.|cx5 mov1
Pedir que {n} ache o defeito que o dono escondeu|Bateu na lataria com o nó do dedo. O dono corou antes.|qual5
Pedir que {n} fotografe os carros|Esperou o sol das cinco. O utilitário virou galã.|mov5
Pedir que {n} faça a papelada andar|Levou empada ao cartório. A empada andou, a papelada atrás.|qual3 cx2
Pedir que {n} acompanhe o test drive nervoso|Falou de receitas até a mão do rapaz parar de tremer.|fama6
Pedir que {n} dê brilho no vermelho|Um pombo se apaixonou.|qual3 mov2
Pedir que {n} negocie com o banco|Juros menores e uma caneta.|cx6
Pedir que {n} explique a garantia|"Quebrou, a gente chora junto e depois paga."|fama6
Pedir que {n} teste a buzina de todos|Eram trinta e quatro. O bairro também contou.|qual2 t3
Pedir que {n} avalie o piano que veio na troca|"Três cilindros, embreagem macia."|t4 cx1
Pedir que {n} busque um cliente em casa|Voltou com o cliente, a cunhada e dois interessados.|mov4
Pedir que {n} escreva a placa do carro antigo|"Já foi rápido. Agora tem estilo."|fama4 mov2
Pedir que {n} arrume o estoque de peças|Achou o volante que faltava havia dois invernos.|perda-4
Pedir que {n} diga a verdade sobre o câmbio|O cliente respirou e levou outro, melhor.|fama7 qual1
Pedir que {n} faça a ronda do pátio|Tudo trancado, menos o coração do vigia.|perda-2 t2
Pedir que {n} treine quem chegou|"Nunca diga 'única dona'. Nem quando for."|qual3 fama2
Pedir que {n} compre no leilão com juízo|Trouxe quatro bons e nenhum ônibus.|perda-4
Pedir que {n} ache um carro para a família de oito|Cabem todos, e o cachorro, em rodízio.|cx5 fama4
Pedir que {n} leve um carro para passear|Voltou bronze, o carro e {n}.|eu8
`,
personas: `
Ouve um motor e diz a idade|"Trinta e dois mil. O painel mente."|Encosta a chave de fenda no bloco e a orelha no cabo.|Já recusou carro lindo por causa de um suspiro.|Quer restaurar um carro do começo ao fim.|dar uma carcaça e seis meses|7|qual6 fama5 eu24|Entrou aqui um monte de ferrugem numa lona. Saiu azul. {n} deu a primeira volta com a lona dobrada no banco de trás.
Vende por não empurrar|Oferece café, aponta o defeito e some.|Os clientes correm atrás para comprar.|Nunca disse "leve hoje".|Quer cuidar dos clientes depois da venda.|Criar o cuidado depois da venda|3|fama10 mov4 eu20|Liga no terceiro mês. "O carro está bom. Mas espera, me conta do seu filho."
Conhece os documentos pelo cheiro|Achou uma falsificação por causa de uma vírgula lilás.|Dança com carimbos.|Os funcionários do cartório fazem fila para atender.|Quer ajudar gente que não consegue legalizar o carro do trabalho.|Abrir um dia de ajuda|2|fama11 eu20|Quarenta entregadores numa manhã. Um deles buzinou até a esquina, legalmente.
Dá brilho até em sombra|Lava os carros na ordem em que nasceram.|Achou uma aliança num ralo e a dona pelo número gravado.|Canta para os para-choques.|Quer aprender mecânica de verdade.|Pagar o curso|4|hab14 qual3 eu24|O primeiro motor que montou não pegou. O segundo pegou e acordou o bairro. Ninguém reclamou.
Pechincha dormindo|Conseguiu comprar um carro com desconto e almoço.|Conhece o preço de tudo e o motivo de cada um.|Diz "isso não vale isso" com tanta tristeza que o dono baixa.|Quer viajar para comprar carros antigos.|Bancar a viagem|8|cx10 fama4 eu22|Trouxe seis, encontrados em celeiros. Num deles havia ainda galinhas, incluídas no preço.
Já rodou o país inteiro de caminhão|Sabe onde cada carro sofreu, pela poeira.|Tem um travesseiro com o mapa bordado.|Buzina uma vez para dizer oi, e duas, para saudade.|Quer ensinar os jovens a dirigir com juízo.|Montar o curso com a escola|3|fama11 mov2 eu22|A primeira aula é num carro batido, com o velocímetro parado. Ninguém fala. Depois, todos põem o cinto.
`,
papo: `
Disse que todo carro usado é uma biografia sem capa.
Contou que nunca vende às sextas para quem brigou na quinta.
Acha que se conhece uma pessoa pelo que há no porta-luvas.
Perguntou para onde você iria se o tanque nunca acabasse.
Falou de um carro que sempre volta: já foi vendido quatro vezes, e o gato o reconhece.
Diz que "seminovo" é uma forma de ter esperança.
`,
sit: `
hodom|O quilômetro mágico|Um fornecedor "ajusta" quilometragens por uma ninharia. Diz que todas as revendas fazem.|Recusar e contar às outras revendas|fama8 qual4|Descobriram que quase nenhuma fazia: ele dizia o mesmo a todas.|Expor um carro com a quilometragem verdadeira, enorme|fama10 mov3|"312 mil km e orgulhoso." Comprou-o um maratonista.
roubado|O carro que tem outro dono|O carro que você vendeu ao Seu Ari era roubado. Documentos perfeitos, falsos. A polícia o levou da igreja.|Dar outro carro a ele hoje|fama11 cx-7|Seu Ari foi até o púlpito e contou. O padre comprou um.|Devolver o dinheiro e ajudar a achar quem fez|fama8 cx-5 qual3|{b} reconheceu a vírgula lilás. Prenderam um calígrafo talentosíssimo.
bebado|O comprador da meia-noite|Um homem, tropeçando, quer comprar o esportivo agora e sair dirigindo. Tem o dinheiro na mão.|Levá-lo para casa|fama8|No dia seguinte, veio agradecer, envergonhado. Comprou uma perua: vai ser pai.|Vender e entregar só de manhã|cx6 fama3|De manhã, não lembrava. Desistiram juntos, com café.
gemeos_r|Dois irmãos, um carro|Dois irmãos juntaram por três anos para comprar o mesmo carro. Hoje, na hora de assinar, um quer verde.|Pintar metade de cada cor|fama8 cx-1|De um lado é verde, do outro, azul. O guarda já multou dois carros.|Tirar na moeda|cx4 t3|Deu azul. O outro ficou com o banco da frente, por escrito.
morte_r|O carro do pai|Uma moça quer vender o carro do pai, que morreu. O rádio ainda está na estação dele.|Dizer que espere três meses|fama9|Voltou no quarto. Não vendeu: aprendeu a dirigir nele.|Comprar e guardar o rádio para ela|fama7 cx-1|Ligaram na tomada da cozinha dela. Era o programa das seis.
recall|O carro que vira sozinho|Um modelo que vocês vendem muito tem defeito na direção. A fábrica diz que "é raro".|Chamar todos os compradores|qual8 fama8 cx-5|Trinta e sete carros, trinta e sete consertos. Em dois, era questão de dias.|Escrever à fábrica com os laudos|qual4 fama6 t2|A fábrica respondeu em maio, com advogados. Em junho, com um caminhão de peças.
gato_r|O gato no motor|O carro vendido mia. Está assinado, lavado e mia.|Desmontar até achar|qual4 fama7|Quatro filhotes sobre o radiador. O cliente levou o carro e o menor.|Esperar que saia sozinho, com atum|t4 fama5|Às três da manhã, o vigia contou cinco gatos e uma cauda.
rico_r|A coleção do milionário|Um colecionador morreu e deixou noventa carros. A viúva quer se livrar de tudo até sexta: "eu dormia com um capô".|Contar a ela quanto valem|fama10 cx8|Ela sentou no mais caro, riu até chorar e pagou a vocês uma comissão digna de capô.|Ajudá-la a abrir a garagem ao público|fama9 mov4|Vende ingressos na porta. Diz que, assim, o marido finalmente serve o café.
ocupar|O homem que mora no carro|Um homem mora num carro velho em frente à revenda. Os clientes desviam. Ele varre a calçada todos os dias.|Oferecer o quartinho e a vaga de vigia|fama9 t5 cx-1|É quem mais conhece a rua. O gato mudou-se com ele.|Consertar o carro dele|fama8 cx-1|Pegou de primeira. Foi trabalhar em entregas. Continua varrendo quando passa.
taxi_r|A frota dos taxistas|Os taxistas querem trinta carros a preço de amigo, a pagar "conforme a rua".|Aceitar|renda7 fama8 cx-4|Pagam às sextas, em notas pequenas. Um deles traz também o troco da vida de todos.|Aceitar dez e ver|renda4 fama4|Os dez pagaram. Os outros vinte já estavam na porta.
incendio_r|O pátio em brasa|Um curto queimou onze carros. O seguro procura um motivo para não pagar.|Abrir as contas e as fitas para o seguro|qual4 cx-3 fama3|O motivo era um poste da companhia. O poste pagou.|Pedir paciência aos fornecedores|fama6 cx-5|"Paciência" era também o nome de um dos carros. Sobreviveu, chamuscada, e virou placa.
menino_r>menino_r2:5|O menino das miniaturas|Um menino traz toda semana uma miniatura e quer "trocar com volta" por um carro grande.|Levar a proposta a sério|fama7|Fizeram contrato: cinquenta miniaturas e uma carteira de motorista. Assinou com a língua para fora.|Deixá-lo lavar carros aos sábados|fama6 t3|Lava só as rodas. São as melhores rodas da cidade.
<menino_r2|Cinquenta miniaturas|Um rapaz entrou com uma caixa de cinquenta miniaturas, uma carteira de motorista e um contrato amassado.|Cumprir|fama13 cx-4|Saiu num carro pequeno, usado, azul. As miniaturas estão no salão, e não têm preço.|Oferecer trabalho e um desconto enorme|t6 fama8|Vendeu o primeiro carro em vinte minutos. Mostrou os defeitos primeiro.
greve_r@1|A comissão|{a} vendeu o dobro de todos. {c}, que deixa os carros vendáveis, ganha a metade.|Dividir a comissão pela equipe toda|t9 cx-2|{a} demorou um dia para concordar. Na semana seguinte, {a} estava polindo.|Dar um bônus por carro preparado|t5 qual4 cx-2|{c} encontra agora defeitos que o fabricante não projetou.
influencer_r@3|O teste na internet|Um rapaz famoso quer gravar "destruindo um carro velho da revenda". Paga bem.|Oferecer que conserte um|mov6 fama7|Apanhou de um parafuso por seis horas. Dez milhões de pessoas torceram pelo parafuso.|Aceitar|cx7 fama-2|Destruiu. Um senhor escreveu: "eu tive um igual, levei a minha mãe nele".
online_r@2|O carro pelo telefone|Uma empresa vende carros pela internet: ninguém vê, entregam em casa. Os clientes somem.|Vender assim também, com vídeo dos defeitos|mov8 cx-3|O primeiro foi para uma vila a mil quilômetros. O carro chegou com um bilhete e um pano de brinde.|Convidar para sentar, cheirar e ouvir|fama6 qual3|"Pela tela, não dava para saber que a porta diz 'plof'."
crise_r|A gasolina dobrou|A gasolina dobrou. O pátio está cheio de carros que bebem como marinheiros.|Converter para combustível mais barato|cx-4 mov5 perda-2|{c} converteu quarenta. O pátio cheira a feira.|Trocar grandes por pequenos com quem precisa de espaço|mov5 cx2|Uma família de nove entrou. Saiu com o maior e deixou três pequenos, felizes de não estar apertados.
cego_r|O senhor que não enxerga|Um senhor cego quer comprar um carro. Vai dirigir a filha; ele escolhe.|Deixar que ele escolha pelo tato|fama9 cx4|Passou a mão, bateu a porta, sentou, cheirou. Escolheu o melhor do pátio. O gato também.|Descrever cada um|fama7 cx4|Riu do marrom. "Chocolate, então."
rodada@2|A corrida de rua|Descobriram que rapazes correm à noite com carros comprados aqui. Um deles é seu melhor cliente.|Arranjar uma pista de verdade para eles|fama8 cx-3|Têm capacete, ambulância e horário. O melhor cliente chega em sétimo, radiante.|Parar de vender esportivos sem conversa|fama6 mov-1 qual2|A conversa dura uma hora e tem uma foto. Metade leva o esportivo. Todos levam a foto.
elet_r@3|O carro que não faz barulho|Chegou o primeiro carro elétrico. {c}, que ouve motores, encostou a orelha e perdeu a cor.|Pagar um curso para a equipe|qual6 cx-3|"Ele zumbe. Em lá", descobriu {c}. Há esperança.|Vender e consertar com outra oficina|mov6 cx-1|Vende bem. O gato não gosta: o capô não esquenta.
sogra_r|O carro devolvido|Uma cliente quer devolver o carro: "ele não gosta de mim". Morre só com ela.|Andar um dia com ela|fama8|Ela dirigia de salto. Trocaram o sapato, não o carro.|Trocar sem discutir|fama6 cx-2|O outro também morre. Mandou os dois à benzedeira. Pegam.
rede_r@4|O gigante quer o pátio|Uma rede de concessionárias quer o ponto: vidro, mármore, vendedores de fone.|Recusar|fama6 t5|"E o gato?", perguntaram. Aí mesmo é que não.|Vender metade do terreno|cx18 mov-2|O gato divide o tempo entre os dois lados. Lá, chama-se "consultor".
historia_r@5|O carro que sempre volta|O carro que já foi vendido quatro vezes voltou pela quinta. Dentro, um caderno: cada dono escreveu uma página.|Escrever a sua e vender de novo|fama8 cx4|"Capítulo seis." A compradora é romancista e jura que foi coincidência.|Ficar com ele|t7 fama4|É o carro da casa. Quem casa, muda ou nasce vai nele.
fusca@6|O que havia debaixo do pátio|{c} terminou, em segredo, o Fusca achado na obra do pátio. Levou anos. Hoje pegou.|Sair todos nele|t10 fama3|Cabem cinco. Foram nove e o gato.|Dar a chave a {c}|t9 fama6 cx-1|{c} ficou com a chave na mão, como se fosse um passarinho.
cemit@7|O último dia do depósito|O velho ferro-velho da cidade vai fechar. Há seiscentos carros lá, e o dono, que conhece todos.|Contratar o dono e salvar o que der|fama8 qual4 cx-4|Ele anda pelo pátio cumprimentando as peças. "Esse farol era da Zulmira."|Fazer uma escultura com o portão|fama10 cx-1|Um arco de para-choques. Quando o sol bate, a rua inteira parece ir a algum lugar.
prova_r@1|O laudo que falta|Um advogado pede que vocês digam que um carro batido "estava perfeito". Alguém se machucou nele.|Dizer a verdade no fórum|fama9 qual3|{b} levou a ficha dos noventa pontos. O ponto 57 fez o juiz sorrir.|Entregar os papéis e nada mais|qual3 fama3|Os papéis falaram. A moça voltou a andar em abril e veio conferir o "plof".
`
}));
