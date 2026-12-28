/** VIDA 74 · Lanchonete: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('lanchonete', {
lugares: `
chapa|Chapa|fogao bancada relogio +geladeira +prato +prateleira +radio
balcao|Balcão|balcao vitrine lousa +caixa +cafeteira +sino +luz
mesas|Banquetas|cadeiras mesas quadro +tv +mesao +planta +radio
estoque|Freezer|freezer caixas +geladeira +prateleira +balanca +garrafas
rua|Esquina|fachada poste +moto +barraca +banco +bicicleta
`,
papeis: ["chapa", "balcão", "sucos"],
treino: "Chapa|Fritura|Sucos|Troco rápido|Memória de pedido|Limpeza|Maionese da casa|Montar sanduíche|Café|Lidar com pressa|Compras|Simpatia às seis da manhã",
obras: `
chapa|A chapa|raspa||Trocar a chapa|7|A antiga lembrava todos os bifes. A nova ainda está aprendendo.|qual4
chapa|A chapa|dupla|raspa|Pôr uma chapa só para pão|5|O queijo e o bacon pediram divórcio. Foi amigável.|qual2 mov1
chapa|A coifa|coifa||Pôr uma coifa de verdade|11|As camisas dos clientes voltaram a cheirar a clientes.|mov3 qual1
chapa|A fritadeira|oleo||Trocar a fritadeira|6|A coxinha agora é dourada de propósito.|qual3
chapa|A fritadeira|corte|oleo|Comprar um cortador de batatas|2|Corta uma batata por segundo. {a} corta duas, mas fala mais.|mov2
balcao|O balcão|inox||Trocar o tampo do balcão|6|No antigo havia corações riscados. Guardaram o pedaço com mais nomes.|fama3
balcao|O balcão|comprido|inox|Esticar o balcão até a porta|9|Agora cabem doze cotovelos.|mesas3 mov2
balcao|O cardápio|lousa||Escrever o cardápio numa lousa|1|Alguém corrige os acentos de noite.|mov2 fama1
balcao|O cardápio|combo|lousa|Dar nome aos sanduíches|1|O "Seu Jorge" leva ovo. Seu Jorge não gostou de saber que é barato.|fama4
balcao|O café|coador||Fazer café coado na hora|3|O café agora tem cheiro antes de ter gosto.|mov4
mesas|As banquetas|giro||Consertar as banquetas que giram|3|Proibiram uma criança de girar. Era um advogado.|mov2
mesas|As banquetas|encosto|giro|Pôr encosto em metade delas|4|As pessoas demoram mais. E pedem sobremesa.|mov3
mesas|A parede|times||Pendurar camisas de todos os times|2|Sentam-se longe da camisa errada e perto da mesma mostarda.|fama4
mesas|A parede|jukebox|times|Comprar uma vitrola de moedas|8|Tem quarenta músicas. Tocam três.|renda4 fama3
mesas|O canto|familia||Fazer uma mesa grande no canto|5|Cabem nove, desde que ninguém respire na hora da foto.|mesas4
estoque|O frio|porta||Trocar a borracha do freezer|1|O freezer parou de suar. A conta de luz, também.|perda-3
estoque|O frio|segundo|porta|Comprar outro freezer|8|Um para o que é de hoje e um para o que é de sexta.|qual2 mov2
estoque|A maionese|receita||Fazer a própria maionese|3|A receita está num papel com uma mancha em cima da quantidade de alho.|qual4
estoque|A maionese|pote|receita|Vender a maionese em potes|5|Uma cliente põe em tudo. Contou o que é tudo. Vocês pediram que parasse.|renda5
estoque|As caixas|ordem||Pôr ordem no estoque|1|Encontraram um pão de três andares, sem data e com personalidade.|perda-3
rua|A esquina|letreiro||Pôr um letreiro que acende|7|Uma das letras pisca. Decidiram que é de propósito.|fama3 mov2
rua|A esquina|mesinhas|letreiro|Pôr mesas na calçada|4|Um poste ficou no meio da mesa três. Virou o porta-casacos.|mesas3 mov2
rua|A entrega|moto||Comprar uma moto para entregas|10|O lanche chega quente e o entregador, despenteado.|renda7 mov2
rua|A entrega|fabrica|moto|Levar lanche para a fábrica|5|A sirene toca e cento e dez pessoas pedem a mesma coisa.|renda6
rua|A esquina|madrugada|letreiro|Abrir de madrugada às sextas|6|Descobriram uma segunda cidade, que janta às três.|mov5 renda3
`,
ano: {
chapa: ["Uma invenção na chapa", `
Fazer um sanduíche com o que sobrou|Quatro pessoas pediram outro. Ninguém consegue repetir.|fama3 cx1
Desafiar alguém a comer o lanche de cinco andares|Venceu uma professora magrinha, em onze minutos, lendo.|fama6
Inventar um molho|A cor assusta. O gosto pede desculpas pela cor.|qual3
Fazer a semana do ovo|Ovo em tudo. No café, foi um erro.|mov3
Copiar um lanche de outro país|Ninguém sabe pronunciar. Apontam.|mov3 fama1
Aceitar que o cliente monte o seu|Um pediu pão, alface e "o resto não". Pagou feliz.|mov3 fama2
Fazer um sanduíche para dois|Dois desconhecidos dividiram por economia. Voltam juntos.|fama5
Trocar a receita da coxinha|Protesto na porta, pacífico, com cartazes e fome.|fama-2 t4
Fazer lanche de domingo na segunda|A segunda ficou menos pontuda.|mov3
Grelhar tudo na brasa por um dia|A rua inteira veio ver o que estava pegando fogo.|fama4 cx3
Chamar um cozinheiro famoso para a chapa|Queimou os dedos e pediu emprego, de brincadeira. De brincadeira?|fama5 cx-2
Fazer o menor sanduíche do mundo|Foi comido por engano, junto com o palito.|fama3
Cozinhar sem fritar nada|O óleo ficou um dia olhando para o teto.|qual2 fama1
Servir café da manhã o dia todo|Descobriram que a cidade acorda em horários muito diferentes.|mov4
Fazer o lanche preferido de quem se aposenta|Seu Dirceu comeu devagar, depois de trinta anos comendo correndo.|fama5
Chamar os clientes para virar a chapa|Três queimaduras leves e um talento.|fama3 t2
`],
balcao: ["No balcão", `
Servir em um minuto ou não cobrar|Perderam sete lanches e ganharam a rua.|fama5 cx-2 mov2
Atender de olhos vendados por aposta|{b} reconheceu nove pessoas pelo "me vê".|fama4
Dar um café a quem contar a manhã|"Acordei, e foi só piorando." Ganhou dois.|fama4
Pendurar a conta de quem não pode|Um gancho com notas pagas por estranhos. Sempre há três.|fama8
Responder os pedidos em rima|O "sem cebola" deu trabalho.|fama3 t3
Fazer uma aposta sobre o jogo|O balcão inteiro devia café ao balcão inteiro.|mov2 fama1
Trocar os nomes dos tamanhos|"Fome", "muita fome" e "separação". O último sai bem.|mov3
Deixar o troco virar bala por um dia|Uma senhora pagou a conta seguinte em bala.|fama2
Fazer uma fila só para quem está atrasado|Todos estavam.|fama3
Anotar o pedido de sempre de cem pessoas|A de número 41 mudou de ideia no mesmo dia.|mov4
Pôr uma caixinha para sonhos em vez de gorjeta|"Ser visto." Alguém escreveu, e vocês começaram a olhar.|fama5 t3
Vender um lanche misterioso num saco fechado|Um homem pediu três e abriu no trabalho, com plateia.|cx4
Servir um idoso de cada vez, sentado|Um deles contou o bairro inteiro, casa por casa.|fama4
Trocar a música pelo som da chapa|Vieram dois músicos gravar na memória.|fama2
Fazer o dia do pedido errado|Ninguém recebeu o que pediu. Só dois reclamaram, e trocaram entre si.|fama4 t2
Dar o nome de um cliente ao suco do dia|"Marlene": forte, azeda, com fundo doce.|fama3
`],
mesas: ["Nas banquetas", `
Ver a final com a rua inteira|Couberam noventa. O freezer fez as vezes de camarote.|cx8 t1
Fazer um campeonato de dominó|A final durou até a uma. O perdedor comprou outro jogo, sem o duplo seis.|mov3
Receber a turma da noite da escola|Estudam com ketchup nas margens.|mov3 fama1
Fazer uma mesa de quem almoça sem companhia|Na terceira semana, falavam mais que a mesa das famílias.|fama6
Comemorar o aniversário de um freguês sem avisar|Entrou, viu o bolo, saiu, respirou e voltou.|fama5
Pôr um quebra-cabeça na mesa grande|Falta uma peça. Suspeita-se do rapaz do banco.|mov2
Receber um casamento de vinte pessoas|A noiva comeu um cachorro-quente de luva.|cx5 fama3
Fazer uma noite de histórias de caminhão|Uma delas tinha uma vaca, uma ponte e um prefeito.|fama3
Dar aula de leitura às terças|Uma aluna leu o cardápio em voz alta, inteiro. Aplaudiram.|fama8
Servir sopa quando esfria|Venderam mais colheres que sanduíches.|mov4
Fazer a tarde do troca-figurinha|A número 7 vale um lanche completo.|mov3
Pintar as banquetas com as crianças|Cada uma tem uma cor e um dono provisório.|fama3
Ouvir jogo no rádio, à moda antiga|Olhavam todos para o aparelho como se ele fosse chutar.|fama3 mov1
Reservar a mesa do canto para uma despedida|Dois amigos, uma mala, cinco horas. Não cobraram o café.|fama5
Fazer uma mesa de xadrez rápido|Um menino de nove anos limpou a mesa, nos dois sentidos.|fama4
Testar luz mais baixa à noite|Metade dos clientes ficou mais bonita. A outra não encontrou o garfo.|mov2
`],
estoque: ["Atrás de compra", `
Comprar direto de quem planta alface|{b} voltou com alface, lama e uma muda de limão.|qual3
Procurar uma salsicha melhor|Provaram dezesseis. A sétima fez silêncio.|qual4 cx-1
Congelar polpa de fruta da estação|Manga em julho. Um cliente se emocionou.|qual2 cx2
Achar o pão certo|É o que não desmancha antes da terceira mordida.|qual4
Fazer picles|Doze vidros. Um explodiu às três da manhã, sozinho.|qual2 t2
Trocar sobra de óleo por sabão|O sabão é ótimo e tem cheiro de sexta-feira.|perda-2 fama1
Comprar queijo na serra|A estrada tem duzentas curvas. O queijo chegou inteiro. {a}, não.|qual3
Fazer a própria mostarda|Sobe pelo nariz e abre janelas.|qual2 fama2
Apostar num estoque grande antes do feriado|Choveu nos três dias. Todos comeram coxinha até maio.|cx-3 t2
Trocar o refrigerante por suco|Metade achou estranho. A outra metade voltou.|mov2 qual2
Conferir as notas do ano|Pagavam por um tomate que nunca chegou. Todo dia.|cx5
Pedir amostra a seis fornecedores|Almoçaram de graça uma semana inteira.|cx3 t2
Guardar cebola do jeito antigo, em trança|Bonita, útil e contra vampiros.|perda-2
Comprar uma caixa de sotaque: temperos de fora|Um deles não tem tradução. Põem em tudo.|qual3
Contar guardanapos|Uma mesa usou quarenta e um. Estavam escrevendo um roteiro.|perda-2
Dar o que vence amanhã para o abrigo|Agora mandam um bilhete toda sexta. Com desenho.|fama6
`],
rua: ["A lanchonete na rua", `
Montar a chapa na festa da rua|Trezentos lanches e um balão preso no toldo.|cx7
Ir ao estádio com um isopor|Venderam tudo antes do hino.|cx6
Levar lanche para quem faz prova|Uma prova voltou com marca de queijo. Passou.|fama5
Alimentar os bombeiros|O caminhão vermelho agora estaciona aqui sem emergência nenhuma.|fama6
Trocar cartazes com o cinema|O filme era triste. Saíam direto para o milk-shake.|mov3
Fazer uma corrida de garçons|Quatro bandejas, uma vencedora, nenhum copo.|fama5
Mandar lanche a uma mudança|A família nova já chegou sabendo onde jantar.|fama4 mov1
Distribuir cardápios de porta em porta|Um cachorro ficou com sete. Tem bom gosto.|mov4 cx-1
Servir a equipe da coleta de lixo|Buzinam às cinco. É um "obrigado" meio alto.|fama5
Participar da festa da igreja|O pastel do padre ainda é melhor. Vocês não disseram isso.|cx4 fama2
Fazer um lanche do tamanho da calçada|Levou onze pães e um engenheiro.|fama6 cx-2
Pôr uma mesa no ponto de ônibus|Os ônibus passaram vazios.|fama3 mov2
Receber uma excursão às quatro da manhã|Quarenta e quatro cafés e um travesseiro esquecido.|cx5
Patrocinar a pelada de sábado|O gol virou o freezer velho.|fama3
Pintar um mural na parede da esquina|Tem todos os clientes antigos. Um deles pediu para sair mais magro.|fama5 cx-1
Fazer uma manhã de lanche por livro|Chegaram trezentos livros. {c} levou um e não devolveu.|fama5
`]
},
tarefas: `
Pedir a {n} um lanche com o próprio nome|Vai ovo, vai banana e vai devagar.|mov3 eu6
Pedir que {n} bata o recorde da chapa|Vinte e dois ao mesmo tempo. O vigésimo terceiro caiu.|fama4 cx2
Pedir que {n} acalme a fila do meio-dia|Contou uma história pela metade. Ninguém saiu.|mov3
Pedir que {n} ensine a virar hambúrguer|Um ficou preso na coifa. É tradição agora.|t4 hab2
Pedir que {n} limpe atrás da geladeira|Achou o Natal de alguém.|perda-2
Pedir que {n} fique com o caixa|Fechou certo até os centavos e pediu moldura.|cx3
Pedir que {n} invente uma promoção|"Venha triste, leve batata." Vieram muitos.|mov4
Pedir que {n} abra às cinco por uma semana|Conheceu os padeiros, os enfermeiros e o nascer do sol.|mov3 eu-2
Pedir que {n} converse com quem almoça olhando a parede|Já sabe o nome do gato e o da ex-mulher.|fama4
Pedir que {n} prove a maionese|Provou. Pediu pão. Provou o pote.|qual3
Pedir que {n} negocie o pão|Desconto de um décimo e um primo novo.|cx3
Pedir que {n} conserte a banqueta|Agora só gira para a esquerda.|t2 fama1
Pedir que {n} desenhe o cardápio|O hambúrguer parece um planeta. Vendeu mais.|mov3
Pedir que {n} acompanhe a entrega mais longa|Voltou com gorjeta e um mapa novo.|cx2 mov1
Pedir que {n} escolha a música|Um dia inteiro da mesma. Agora todos sabem a segunda voz.|t4
Pedir que {n} leve o lanche ao hospital|O paciente do 9 pediu "escondido". Foi escondido.|fama5
Pedir que {n} descubra o lanche preferido da rua|É o que a gente dá quando erra o pedido.|qual2 fama2
Pedir que {n} arrume a vitrine dos salgados|Pôs em fila, por altura, como na escola.|mov2
Pedir que {n} faça suco de tudo o que houver|O de pepino tem três defensores.|qual2
Pedir que {n} lide com quem quer brigar|Deu um garfo, um prato e razão. Passou.|fama4 t2
`,
personas: `
Vira a chapa sem olhar|Reconhece o ponto da carne pelo som.|Tem uma queimadura para cada ano de profissão, e conta o ano pela queimadura.|Come sempre a mesma coisa: pão com nada.|Quer uma chapa ao ar livre, nos domingos.|Comprar a chapa portátil|4|mov5 fama5 eu20|No primeiro domingo, ventou. {n} virou o hambúrguer e o guarda-sol.
Decora trinta pedidos e esquece o próprio casaco|O casaco mora aqui. Já tem gancho.|Faz conta de cabeça enquanto canta. Se para de cantar, erra.|Coleciona os apelidos que dá aos clientes. O seu é "Doutor Troco".|Quer entrar num concurso de memória.|Dar o fim de semana e a passagem|3|fama8 hab6 eu18|Decorou um baralho inteiro na ordem. Na volta, esqueceu o troféu no ônibus.
Bate suco como quem faz química|Já misturou beterraba com limão e chamou de "coragem".|Separa as sementes para plantar. Tem um pomar em latas.|Não come fruta. Diz que é conflito de interesses.|Quer plantar maracujá na parede dos fundos.|Fazer a treliça|2|qual3 fama4 eu24|Em um ano, a parede sumiu. Há flores do tamanho de pires e uma fila de abelhas pontuais.
Chega cantando e sai devendo sono|Cuida de um time de meninos aos domingos. Perdem sempre, com alegria.|Cochilou em pé, de espátula na mão. Não queimou nada.|Está pagando um terreno, um metro por mês. Já tem o banheiro.|Quer o turno do dia.|Trocar o turno|0|eu38|Descobriu que existe pôr do sol. Fala dele como de um conhecido.
Pergunta de tudo a todos|Sabe por que o cliente do 3 come de chapéu. É uma boa história.|Escreve num caderno frases ouvidas no balcão. Tem uma sua.|Foi pedir silêncio a uma mesa e ficou uma hora conversando.|Quer imprimir o caderno das frases do balcão.|Imprimir cem|3|fama9 eu20|Esgotou. Muita gente comprou para ver se estava. Estavam quase todos.
Limpa enquanto pensa, e pensa muito|O ralo daqui brilha. Trouxe gente para ver.|Lava as mãos contando até trinta, em voz alta. Os outros aprenderam.|Descobriu um cano antigo e seguiu o desenho dele até a rua.|Quer azulejo novo na cozinha, branco, até o teto.|Azulejar|9|qual5 eu26|Passou a mão na parede e disse: "agora sim". Levou os sapatos na mão no primeiro dia.
`,
papo: `
Disse que a pressa dos outros já não gruda.
Contou que viu um pedido de casamento com anel de cebola. Ela aceitou os dois.
Tem uma teoria: quem tira o picles tira porque a mãe tirava.
Sonhou que o freezer falava. Reclamava da porta.
Acha que o banco do meio é o mais triste e, por isso, limpa duas vezes.
Pediu para experimentar o seu lugar no caixa. Devolveu depois de um minuto: "pesado".
`,
sit: `
recorde|O homem do desafio|Um sujeito enorme quer comer o cardápio inteiro. Trouxe babador e testemunha.|Deixar tentar|fama7 cx-2|Parou no pudim, com lágrimas. Foi carregado como herói.|Propor meio cardápio|fama3 cx3|Aceitou, venceu e jantou em casa.
cebola|A guerra da cebola|Metade dos clientes jura que o lanche piorou desde que a cebola passou a vir frita.|Votar|fama5 mov1|Empate. O desempate foi de um bebê, que cuspiu a crua.|Oferecer as duas|qual2 mov2|Agora há dois lados do balcão, e namoros proibidos.
assalto|A mão tremendo|Um rapaz pediu o dinheiro do caixa. A mão dele treme mais que a de {b}.|Dar o dinheiro|cx-5 t-2|Levou o caixa e devolveu, no dia seguinte, num envelope, com uma nota a menos: "do ônibus".|Oferecer um lanche|fama7 t4|Sentou. Comeu dois. {b} ficou do lado o tempo todo. Hoje lava pratos aqui.
fama_ruim|O cabelo no pão|Uma cliente achou um cabelo e contou para o quarteirão.|Pôr toucas em todos, até em você|qual3 fama4|Você fica péssimo de touca. Isso ajudou.|Pedir desculpas e a conta|cx-1 fama2|O cabelo era ruivo. Ninguém aqui é. Ela, sim.
franquia_g|O palhaço da avenida|Uma rede de lanches abriu na avenida, com escorregador.|Fazer um lanche que escorregue|fama6|Tem queijo demais. As crianças trocaram de escorregador.|Baixar o preço do combinado|cx-4 mov4|Os caminhoneiros nunca couberam no escorregador mesmo.
motoboy|O lanche perdido|A entrega sumiu com lanche, moto e {c}. Duas horas. Está chovendo.|Sair para procurar|t8 fama2|Estava embaixo de uma marquise, dividindo o lanche com um cachorro. O cachorro veio junto.|Mandar outro lanche e esperar|cx-1 fama3|Chegou às dez, com pedido de desculpas, um cachorro e uma ideia de nome.
cachorro_l@1|O cachorro da porta|Um cachorro escolheu a sua porta. Senta às onze, sai às duas, como funcionário.|Dar tigela e horário|fama6 t4|Tem crachá. Nunca faltou.|Achar um dono|fama4|A dona mora a três quadras. O cachorro, a três e meia: continua vindo.
jantar_chique|O engravatado|Um homem de terno pediu "o que vocês têm de melhor". O melhor é pão com ovo.|Servir o pão com ovo com toda a cerimônia|fama7|Era dono de um hotel. Pediu a receita. "Pão. Ovo."|Improvisar um prato fino|qual1 fama2|Comeu em silêncio. Na saída, olhou com inveja o pão com ovo do lado.
luz_l|A geladeira muda|Acabou a luz numa sexta. Há oitenta quilos de carne pensando na vida.|Fazer churrasco para a rua|fama8 cx-3|Comeram à vela. A luz voltou às onze e alguém gritou para apagar.|Comprar gelo na cidade toda|cx-4 qual1|Quarenta sacos. Salvou-se a carne e perderam-se as costas de {a}.
crianca_l|O pedido em desenho|Uma menina que não fala desenhou o lanche que queria. O tomate tem olhos.|Fazer igualzinho|fama8|Azeitonas. Ela apontou, riu e desenhou vocês.|Fazer um cardápio de desenhos|fama6 mov3|Muita gente grande passou a pedir apontando. Dá menos trabalho.
fiscal_l|O termômetro|A fiscal enfiou o termômetro em tudo, inclusive no café.|Mostrar o caderno de temperaturas|qual2 fama3|"Nunca vi um tão bem preenchido." {c} ouviu de costas e cresceu dois dedos.|Arrumar o que ela apontou|cx-3 qual3|Eram quatro coisas. A quinta ela só sussurrou: "a coxinha, uma, para levar".
briga_balcao|Dois clássicos|Dia de clássico. As duas torcidas entraram ao mesmo tempo.|Dividir o balcão com uma linha de ketchup|fama6 cx4|Respeitaram a linha. A mostarda passou para o outro lado e foi devolvida.|Desligar o jogo e pôr música|fama3 t2|Vaiaram juntos. Foi a primeira concordância em quarenta anos.
poeta|O freguês que não paga|Um homem come todo dia e deixa um poema em vez de dinheiro.|Aceitar mais um mês|fama5|Um deles saiu no jornal. O último verso é sobre a sua batata.|Pedir metade em dinheiro|cx1 fama1|Paga metade. Os poemas ficaram mais curtos e melhores.
viagem_l>viagem_l2:5|O ajudante que vai embora|O rapaz dos copos passou na faculdade, em outra cidade. Não sabe como contar.|Fazer uma vaquinha na lata do balcão|fama6 t5|Deu para a passagem e um casaco. Partiu de noite, com seis lanches.|Dar a ele o dia para se despedir|t4|Lavou todos os copos antes. Não precisava.
<viagem_l2|O doutor no balcão|Um homem de jaleco sentou e girou na banqueta. É o rapaz dos copos.|Servir o de sempre|fama6 t5|Lavou o próprio copo. Do jeito antigo, duas voltas.|Contar a todos quem ele é|fama8|A mesa do canto fez fila para mostrar as costas.
porco_l|O fornecedor sumido|O homem da carne não aparece há três dias. Nem atende.|Ir à casa dele|fama4 t2|Estava doente. Levaram sopa e trouxeram a carne, que ele tinha separado.|Trocar de fornecedor|cx-2 qual1|O novo é pontual. O antigo voltou, soube e mandou um cartão.
filme|A cena da lanchonete|Querem usar a casa num filme. Um beijo, dois figurantes e a chapa ligada.|Emprestar|cx7 fama4|{b} aparece ao fundo por quatro segundos. A família assistiu onze vezes.|Emprestar, se servirem lanche de verdade|cx4 fama6|O ator pediu mais uma repetição da cena. E mais uma. Estava com fome.
receita_l@3|A oferta pela maionese|Uma fábrica quer comprar a receita da maionese. O valor tem muitos zeros. O pote ficará com o rosto de outra pessoa.|Vender|cx22 fama-3|No mercado há um pote amarelo. {a} vira o rótulo para a parede.|Não vender|fama5 t4|Ofereceram mais. Vocês mandaram um pote.
aumento_aluguel@2|O dono do ponto|O dono da esquina quer dobrar o aluguel. Come aqui todo dia, de cara amarrada.|Negociar no balcão, depois do café|cx-3 fama2|Baixou metade. Exigiu a coxinha maior no contrato.|Ameaçar mudar|cx-1 fama4|A rua fez um abaixo-assinado. A mãe dele assinou primeiro.
turno@1|O sono de {a}|{a} dormiu com a testa no freezer. Trabalha em outro lugar à noite.|Pagar mais para ficar com um emprego só|cx-6 t9|Dormiu dois dias. Voltou com ideias.|Trocar as horas|t5|Agora dorme em casa e o freezer sente falta.
mulher_misterio@2|A conta das quintas|Uma mulher paga toda quinta um lanche para "quem precisar". Nunca diz o nome.|Respeitar|fama6|Pararam de tentar descobrir. O lanche tem o nome dela: "Quinta".|Perguntar por quê|fama5|"Um dia, foi para mim. Neste banco."
rato_l|A blitz do gato|Um gato entrou pela janela, roubou um bife e foi aplaudido.|Pôr tela na janela|qual2 cx-1|O gato agora assiste do lado de fora, com decepção.|Dar um bife por semana|fama4 perda1|Chega às quintas, com um amigo.
aniversario_l@4|Mil cafés da manhã|Faz anos que você abre esta porta. {b} contou: já são mais de mil cafés da manhã.|Dar o café de hoje a todos|fama6 cx-2|Vieram de pijama. Vieram de terno. Um veio duas vezes.|Fechar uma hora e comer com a equipe|t10|Sentaram do lado de lá do balcão. É mais alto do que parecia.
curso_l@3|A prova no guardanapo|{c} estuda às escondidas entre um suco e outro. Há fórmulas nos guardanapos.|Dar uma mesa e as tardes de quarta|t7 cx-1|Passou. O guardanapo da prova está na parede, com mancha de laranja.|Fazer perguntas durante o serviço|t5 fama2|Os clientes entraram na brincadeira. Todos sabem a capital da Mongólia.
herdeiro_l@7|O neto do Seu Jorge|O neto do homem que deu nome ao sanduíche quer conhecer o sanduíche.|Fazer e contar as histórias|fama7|Ouviu tudo. Pediu para levar o banco dele. Vocês mandaram fazer outro igual.|Dar a lousa em que o nome foi escrito|fama5 t3|Ficou o contorno na parede. Ninguém pintou.
sem_carne|O pedido sem carne|Um grupo de doze não come carne. O cardápio tem uma opção: água.|Criar três lanches na hora|qual3 mov4|O de cogumelo ficou. Até {a} come, longe dos outros.|Tirar a carne e manter o preço|cx3 fama-3|Voltaram, para reclamar. Então vocês criaram o de cogumelo.
`
}));
