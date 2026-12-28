/** VIDA 74 · Posto de combustível: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('posto', {
lugares: `
pista|Pista|fora bomba bomba +bomba +carro +poste +cones
loja|Loja de conveniência|balcao geladeira prateleira +cafeteira +caixa +mesas +luz
oleo|Troca de óleo|elevador ferramentas barril +carro +barril +luz +bancada
lavagem|Lavagem|fora lavatorio carrob +carro +arara +banco +cones
estrada|Beira da estrada|fora fachada caminhao +arvore +banco +poste +barraca
`,
papeis: ["pista", "loja", "troca de óleo"],
treino: "Abastecer sem pingar|Calibrar|Troca de óleo|Lavagem|Caixa rápido|Café|Atender caminhoneiro|Segurança|Noite|Pequenos consertos|Dar direções|Estoque",
obras: `
pista|As bombas|bicos||Trocar as mangueiras|5|Pararam de pingar. O gato que dormia embaixo mudou de cor.|qual3 perda-2
pista|As bombas|quarta|bicos|Instalar mais uma bomba|18|A fila sumiu e reapareceu na loja.|mov5
pista|As bombas|aferir|bicos|Aferir na frente do cliente|2|Um litro é um litro. Houve quem se emocionasse.|fama7
pista|A cobertura|telhado||Aumentar a cobertura|14|Nas chuvas, os motoqueiros fazem ali uma república.|mov4 fama3
pista|A cobertura|luz|telhado|Trocar as luzes|6|Dá para ver o posto da serra. Um piloto agradeceu.|mov4 qual1
pista|O chão|tanque||Trocar os tanques enterrados|24|Ninguém verá nunca. É por isso que contam.|qual6 fama3
loja|O balcão|cafe||Servir café de verdade|4|Os taxistas trocaram de opinião e de ponto.|mov5
loja|O balcão|chapa|cafe|Pôr uma chapa de lanche|8|O cheiro alcança a curva. Os carros fazem a curva sem querer.|renda6 mov2
loja|As prateleiras|viagem||Montar a prateleira da viagem|3|Chiclete, pilha, fralda, mapa. O resumo de uma família.|mov3
loja|As prateleiras|local|viagem|Vender doces da região|4|Levam daqui a goiabada da vizinha e deixam elogios para ela.|fama4 renda3
loja|O banheiro|limpo||Reformar os banheiros|10|Há quem abasteça sem precisar, só para usar.|fama9 mov4
loja|O banheiro|banho|limpo|Fazer chuveiros para caminhoneiros|9|Saem penteados, novos, prontos para mais mil quilômetros.|renda4 fama5
oleo|O elevador|segundo||Comprar outro elevador|13|Dois carros no ar. Uma criança achou que era teatro.|renda5 mov2
oleo|O elevador|recolhe|segundo|Recolher o óleo velho direito|3|Vai para uma fábrica e volta como outra coisa. Reencarnação de óleo.|qual3 fama3
oleo|As ferramentas|pneu||Montar uma borracharia|11|Já tiraram de um pneu uma chave, um dente e uma aliança.|renda6 mov2
oleo|As ferramentas|bateria|pneu|Ter baterias para emprestar|4|A cidade inteira já deveu uma partida a {a}.|fama6
lavagem|A lavagem|agua||Reaproveitar a água|9|Os carros saem limpos e o rio, também.|perda-3 fama4
lavagem|A lavagem|escova|agua|Comprar escovas grandes|15|As crianças pedem para ficar dentro. Alguns adultos fingem que é por elas.|renda6 mov2
lavagem|A lavagem|cera|escova|Fazer polimento|5|Um cliente se viu na porta do carro e foi cortar o cabelo.|renda4 qual1
lavagem|A espera|sombra||Fazer uma sombra com bancos|2|Muitos casamentos se resolvem enquanto o carro seca.|fama4 mov1
estrada|A beira|arvores||Plantar árvores na entrada|3|Levaram anos para dar sombra e um dia para dar briga por ela.|fama4
estrada|A beira|parquinho|arvores|Fazer um parquinho|6|"Já chegamos?" agora tem resposta.|mov4 fama3
estrada|A beira|patio|arvores|Fazer um pátio para caminhões|16|À noite, trinta cabines acesas. Parece um bairro que vai embora de manhã.|renda7 mov3
estrada|A placa|alta||Subir a placa|7|Vê-se de longe e de saudade.|mov5
estrada|A placa|vinte|alta|Abrir a noite toda|12|A estrada tem outra população depois da meia-noite: mais lenta e mais sincera.|mov5 renda3
estrada|O sol|sol|telhado|Pôr placas de sol no teto|18|O posto agora abastece de luz a si mesmo. Os cachorros não notaram.|renda5 fama4
`,
ano: {
pista: ["Na pista", `
Limpar todos os para-brisas, sem cobrar|Um senhor descobriu que havia uma serra no horizonte.|fama5
Calibrar os pneus de bicicleta das crianças|A fila tinha dezessete e buzinas de pato.|fama5
Encher o tanque de um noivo de graça|Foi e voltou: tinha esquecido a noiva.|fama4
Fazer uma fila só para motos|Em cinco minutos, um clube.|mov3 fama1
Dizer o caminho com desenho no chão|A pista tem agora um mapa que a chuva apaga e {a} refaz.|fama4
Abastecer um balão|Subiu daqui mesmo. O caixa ficou olhando e esqueceu o troco.|fama5 cx1
Trocar uma lâmpada queimada de cada carro|Oitenta e dois faróis a mais na estrada.|fama7 cx-1
Atender com luvas brancas por um dia|Às dez já eram cinza, com honra.|fama4
Dar uma bala a quem passa de madrugada|Um motorista voltou para contar que a bala o acordou na curva.|fama7
Receber um rali de carros antigos|O mais novo tinha a idade de {b}. Dois pegaram no empurrão.|cx7 fama3
Contar carros vermelhos com os clientes|Um menino disse trinta e um. Eram trinta e um.|fama3 mov1
Pôr música na pista|Um casal dançou entre a bomba dois e a três. O motor ficou ligado, romântico.|fama4 mov1
Ensinar a ver o óleo antes da viagem|Dois motores salvos no primeiro dia.|fama5 qual1
Fazer a semana do tanque cheio|Os tanques cheios foram longe. As histórias voltaram.|cx7 mov1
Socorrer quem ficou sem gasolina|Faltavam duzentos metros. São sempre duzentos metros.|fama6
Pintar as bombas com cara de gente|A dois parece o prefeito. Ninguém fez de propósito, dizem.|fama4 mov2
`],
loja: ["Na loja do posto", `
Fazer pão de queijo às cinco da manhã|Um caminhão freou pelo nariz.|mov5
Pôr um livro para quem passa assinar|"Indo ver minha mãe." "Voltando." Letras diferentes, a mesma frase.|fama6
Vender mapas dobrados do jeito certo|Ninguém consegue redobrar. Compram outro.|cx3 fama1
Preparar garrafas de café para a estrada|Voltam vazias, lavadas, com flor de beira de estrada dentro.|fama4 mov2
Fazer um cartão-postal do posto|É uma foto da bomba ao pôr do sol. Já foi parar na Finlândia.|cx3 fama4
Montar um canto dos esquecidos|Há um travesseiro, uma perna de óculos e uma tuba.|fama4
Servir sopa na frente fria|A neblina entrou para tomar também.|mov4 fama2
Fazer um concurso de adivinhar a distância|Uma professora acertou: faltavam nove mil e quatro quilômetros. De quê, não importa.|mov2 fama2
Pôr um telefone para ligações à família|A conta veio alta. Ninguém reclamou de pagar.|fama7 cx-2
Trocar revistas com quem viaja|As revistas conhecem mais lugares que a gente.|fama3
Vender lanche para comer com uma mão só|Projetaram, testaram e lavaram três camisas.|mov4
Fazer um kit para enjoo|Tem limão, saco e um elogio à paisagem.|cx3 fama2
Comemorar o cliente que passa há mais tempo|Faz a mesma rota e o mesmo pedido desde sempre. Naquele dia, pediu dois.|fama5
Guardar encomendas de caminhoneiros|Um deles recebeu aqui a foto do filho recém-nascido.|fama6
Pôr uma televisão na hora do jogo|Trinta motores desligados. Um gol e trinta buzinas.|mov4 cx1
Dar um lugar para dormir ao ônibus quebrado|Quarenta e um passageiros, dezenove violões. Ninguém entendeu.|fama6 cx2
`],
oleo: ["Na troca de óleo", `
Fazer uma revisão antes do feriado|Acharam uma roda com dois parafusos e um dono muito calmo.|cx6 fama2
Guardar o que se acha embaixo dos bancos|Três moedas antigas, um dente e o fim de um namoro.|fama3
Trocar óleo contra o relógio|Nove minutos. A equipe pediu para tentar com os olhos abertos.|mov3
Cuidar da ambulância da cidade|Entra na frente de todos e sai cheirando a novo.|fama7
Ensinar a trocar um pneu|Vinte alunas. O marido de uma delas pediu vaga.|fama6
Mostrar o óleo velho ao cliente|"Isso estava dentro do meu carro?" Voltou em seis meses certinhos.|qual3 mov1
Consertar o ônibus do time|Chegaram atrasados e ganharam de três. Estão atrasados desde então.|fama5
Restaurar uma bomba antiga|Marca centavos que já não existem.|fama4 cx-1
Arrumar brinquedos de roda|Um patinete, dois carrinhos e um velocípede tunado.|fama5
Socorrer um caminhão de laranjas|Pagou em laranja. Sucos até sexta.|t3 cx1
Revisar o carro de cada funcionário|O de {c} freava de favor.|t6
Testar uma marca nova de óleo|O motor velho parou de reclamar. Ficou um silêncio esquisito.|qual3
Fazer arte com peças quebradas|Um cachorro de velas e molas guarda a porta.|fama4
Fazer o trator do vizinho funcionar|Funcionou até o rio. Do outro lado é outro posto.|cx3 fama2
Ouvir o barulho que o cliente imita|"Tec-tec-fiiiu." Era a correia, na segunda sílaba.|fama4 qual2
Limpar tudo com serragem|O chão era verde. Houve surpresa e nostalgia.|qual2 t1
`],
lavagem: ["Na lavagem", `
Lavar o carro da noiva e enfeitar|Entraram arroz e formigas.|cx3 fama2
Fazer um domingo de lavar com os filhos|Os carros saíram mais ou menos. As crianças, encharcadas.|fama5 mov1
Lavar um carro que ninguém reconhecia mais|Era azul. O dono ligou para a mulher.|fama4 cx1
Achar um gato dentro de um motor|Desceu irritado. Chama-se Pistão.|fama5
Lavar os caminhões de lixo|Um deles brilhou tanto que participou do desfile.|fama6
Fazer uma lavagem no escuro, com luzes coloridas|Um casal pagou quatro vezes seguidas.|cx5 mov1
Encerar um carro fúnebre|"Para uma pessoa muito vaidosa", disseram.|cx3 fama2
Lavar tapetes de casa também|Um era tão velho que tinha outro dentro.|cx4
Devolver moedas achadas no aspirador|Um pote inteiro. A creche comprou tintas.|fama5
Lavar um carro alegórico|O dragão tinha chiclete no dente.|cx4 fama3
Cronometrar a lavagem perfeita|Doze minutos, uma gota esquecida, protesto formal.|qual3
Fazer espuma demais|A avenida ficou branca. Foram buscar trenós de papelão.|fama5 cx-1
Lavar o caminhão dos bombeiros|Eles lavaram de volta. Todo mundo.|fama5 t3
Testar um pano que não risca|Era a camisa velha de {b}. Produzem em série.|qual2 cx1
Deixar um cliente lavar sem ajuda|Precisava pensar. Lavou duas vezes o mesmo lado.|fama4
Lavar as bicicletas da rua|Trinta e quatro correntes e uma mancha em forma de Itália.|fama4 mov1
`],
estrada: ["À beira da estrada", `
Pendurar o nome da próxima cidade e do próximo sorriso|"Riacho: 40 km. Dona Lurdes: 12 passos."|fama5
Fazer uma festa junina para caminhoneiros|A quadrilha tinha bitrens.|cx7 fama3
Ajudar na busca de um carro perdido na serra|Estavam bem, cantando, sem farol.|fama8
Plantar girassóis na curva|Param para fotografar. Alguns abastecem de culpa.|mov4 fama3
Receber romeiros a pé|Água, sombra e esparadrapo. Um seguiu descalço, por promessa.|fama7
Fazer uma feira de produtores na beira|O mel de um ganhou do doce do outro. Trocaram-se receitas e filhas de santo.|cx4 fama3
Vigiar a estrada na noite de neblina|{a} de lanterna, balançando. Passaram trezentos, devagar.|fama9
Contar histórias do trecho|A da noiva da curva sete dobra a venda de café.|mov3 fama2
Pôr um relógio com as horas de longe|Um chileno chorou diante do dele.|fama4
Dar abrigo durante o temporal|Oitenta pessoas e uma cabra. A cabra era a mais calma.|fama8
Pintar o muro com quem passa|Cada carro deixou uma mão. São mil e cem.|fama6 cx-1
Fazer um almoço no Dia do Motorista|A feijoada andou quarenta quilômetros em sessenta barrigas.|fama5 cx2
Limpar o acostamento|Encheram um caminhão e acharam uma carta. Puseram no correio.|fama5
Ajudar um circo a trocar o eixo|Pagaram com um número: o engolidor de fogo, longe das bombas, por favor.|fama6
Fazer uma placa de despedida|"Volte inteiro." Há quem buzine para ela.|fama7
Pôr cadeiras para ver os caminhões passar|Quatro aposentados e uma tabela de placas.|fama4
`]
},
tarefas: `
Pedir que {n} cuide da pista na hora do aperto|Três bombas, quatro carros, nenhuma gota.|mov3
Pedir que {n} faça amizade com os caminhoneiros|Tem agora quarenta afilhados de estrada.|mov4 fama2
Pedir que {n} confira os tanques com a régua|Batia até na casa do copo.|qual4
Pedir que {n} venda mais café|Bastou abrir a porta e abanar.|cx4
Pedir que {n} tire a graxa do chão|Encontrou uma amarelinha pintada, de outra época.|qual2 fama2
Pedir que {n} acalme quem está atrasado|Contou que o avião também estava. Estava.|fama4
Pedir que {n} desenhe o caminho das pedras|O mapa inclui dois cachorros e uma sogra.|fama4
Pedir que {n} faça o turno da neblina|Ficou de casaco e lanterna, parecendo um santo.|fama6 eu-1
Pedir que {n} ensine a trocar óleo sem se sujar|Sujou-se menos. Continua sendo muito.|t3 hab2
Pedir que {n} arrume os esquecidos|Devolveu a tuba. O dono tinha aprendido a viver sem ela.|fama5
Pedir que {n} negocie com a distribuidora|Baixaram um centavo. Em mil carros, é um almoço.|cx5
Pedir que {n} cuide das plantas da entrada|O girassol passou da placa.|fama3 mov1
Pedir que {n} faça a lavagem brilhar|Um passarinho bateu no capô, apaixonado.|qual3
Pedir que {n} fique de olho na chuva|Recolheu os cones dois minutos antes. Tem joelho para isso.|perda-2
Pedir que {n} invente uma promoção de tanque|"Encha e ganhe um conselho." Voltaram pelos conselhos.|mov3 fama2
Pedir que {n} conserte a máquina de gelo|Fez neve. Venderam a neve.|cx2 fama2
Pedir que {n} faça as contas do mês|Bateu na primeira. {n} refez, por desconfiança.|cx3
Pedir que {n} receba o ônibus das seis|Quarenta cafés em onze minutos.|cx4 t-1
Pedir que {n} socorra alguém na estrada|Trocou o pneu e aprendeu uma canção em polonês.|fama6
Pedir que {n} arrume os banheiros|Pôs uma flor. A flor foi elogiada por escrito.|fama5
`,
personas: `
Reconhece carro pelo ronco|De costas, diz o modelo e o humor do motorista.|Já empurrou mais carros do que dirigiu.|Tem uma coleção de tampas de tanque esquecidas.|Quer participar de um rali.|Pagar o carro de apoio|6|fama8 eu28|Chegou em décimo nono de vinte. O vigésimo parou para dar carona a {n}.
Trabalha de noite por gosto|Diz que a madrugada tem menos gente e mais verdade.|Conhece quem foge de casa e quem está voltando. O farol é diferente.|Vê o sol nascer todo dia e dá nota.|Quer um telhadinho com cadeira, para a pausa das três.|Fazer o cantinho|2|t3 fama4 eu26|Sentam ali motoristas que não podem seguir ainda. {n} não pergunta. Serve.
Manda lembranças para cidades inteiras|Pede que os motoristas levem recados a pessoas que não conhece.|Tem um mapa cheio de alfinetes: são os que voltaram para contar.|Sabe dizer "boa viagem" em onze línguas.|Quer conhecer o fim da estrada.|Dar vinte dias e um tanque cheio|4|t4 fama5 eu32|Voltou com o sol no rosto. "O fim é uma praia. Tem um posto."
Limpa vidro até ele sumir|Dois passarinhos e um vereador já bateram.|Assobia para dentro, quando pensa.|Escreve com o dedo nos carros sujos: "me lave, eu também sinto".|Quer cuidar da lavagem inteira, do seu jeito.|Entregar a lavagem|3|renda5 qual3 eu18|Pôs música, ordem e um pano para cada parte. O pano do para-brisa tem nome.
Tem sempre a peça certa no bolso|Parafuso, elástico, clipe: já pôs três carros na estrada com isso.|Guarda no armário peças de carros que não existem mais.|Desconfia de carro silencioso.|Quer uma oficina pequena ao lado do posto.|Montar o galpão|11|renda8 mov2 eu20|A primeira cliente veio de longe, de guincho, por causa do bolso.
Conta piada enquanto o tanque enche|São piadas de quarenta litros. Para moto, tem umas curtas.|Um caminhoneiro voltou duzentos quilômetros para ouvir o final.|Escreve as novas na nota fiscal.|Quer cinco minutos no programa de rádio.|Pagar o anúncio na rádio|3|mov6 fama5 eu22|Contou uma só, comprida. A rádio recebeu ligações pedindo o final. "No posto", disse.
`,
papo: `
Disse que todo mundo que para aqui está no meio de alguma coisa.
Contou que um homem deu três voltas no posto antes de seguir para casa.
Acha que ninguém devia dirigir bravo. Demora mais no troco, por isso.
Perguntou para onde você iria com um tanque cheio e nenhum aviso.
Sabe de cor as placas dos que passam todo dia. Preocupa-se quando falta uma.
Falou do cheiro. "Depois de um tempo, é cheiro de segunda-feira."
`,
sit: `
fuga_p|O carro que saiu sem pagar|Um carro encheu o tanque e sumiu na estrada. {a} anotou a placa na mão.|Ligar para o posto seguinte|cx1 fama3|Pararam para o café. Voltaram pálidos, com o dinheiro e um bebê a caminho.|Esperar|cx-1 fama4|Chegou uma carta com o valor, os juros e a foto de um bebê.
preco_p|A alta da noite|O preço sobe à meia-noite. Às nove da noite, a fila tem três quarteirões.|Vender até o último litro ao preço velho|cx5 fama8|Acabou às onze e cinquenta e oito. O último cliente foi aplaudido.|Fechar às dez e subir|cx9 fama-6|As buzinas tocaram até a meia-noite. Uma delas era a da sua tia.
agua_p|A gota que não fecha|Um fornecedor oferece combustível mais barato. A amostra tem outro cheiro.|Mandar analisar|qual4 fama3|Tinha água, álcool demais e má-fé. O fornecedor sumiu do mapa.|Recusar na hora|qual2|Três postos da estrada compraram. Vocês rebocaram os clientes deles.
parto_p|O carro com as portas abertas|Um homem grita na bomba dois. A mulher está no banco de trás, e já.|{b} e toalhas limpas da lavagem|fama10 t4|Uma menina, às quatro e vinte. A bomba dois tem uma fita rosa.|Escolta com o caminhão até o hospital|fama8|Trinta quilômetros de buzina. Nasceu na porta. Na porta do hospital.
rodovia>rodovia2:4|O desvio|Vão abrir uma estrada nova a cinco quilômetros. A sua vai virar caminho de vacas.|Ficar e virar parada que valha o desvio|fama6 mov-2|Fizeram uma placa na estrada nova: "o café fica na velha".|Brigar pelo trevo|cx-6 fama4|Reuniões, mapas, um engenheiro que gosta de torta. Prometeram pensar.
<rodovia2|O caminho de vacas|A estrada velha virou passeio. Aos domingos passam bicicletas, carros antigos e gente sem pressa.|Fazer dela uma festa|cx9 fama6 mov3|Fecharam o trecho numa manhã. As vacas também vieram.|Abrir um segundo posto na nova|cx-9 mov8 renda4|O novo vende gasolina. O velho, todo o resto.
mala_p|A mala na bomba três|Alguém deixou uma mala. Ela faz tique-taque.|Chamar a polícia|fama4|Isolaram tudo. Era um metrônomo, dentro de uma mala de pianista.|Perguntar na loja de quem é|fama3 t-1|O pianista levantou a mão, tomando café. {c} precisou sentar.
menina_m|A carona|Uma moça de dezessete anos quer carona para qualquer lugar.|Oferecer sopa e o telefone|fama9|Ligou para a avó. A avó veio de noite, de táxi, de camisola.|Deixar que fique até amanhecer|fama6 t2|Conversou com {a} até as cinco. Às seis, tomou o ônibus de volta.
caminhao_p|O sono do caminhoneiro|Um motorista está há trinta horas sem dormir. Tem hora marcada e olhos vermelhos.|Esconder a chave e ligar para a firma|fama8|A firma gritou. A mulher dele, que estava na linha, gritou mais alto.|Café, banho e duas horas de cama|fama6|Dormiu nove. A carga era de travesseiros.
incendio_p|A faísca|Um cigarro, uma poça, um segundo. {b} já está com o extintor.|Treinar todos de novo|cx-2 qual3 t3|Fazem de olhos vendados. O cigarro virou um quadro com um "não".|Trocar todos os extintores|cx-4 qual4|São vermelhos, novos e ninguém pendura mais casaco neles.
carro_ab|O carro abandonado|Um carro está no pátio há seis meses. Dentro, um terno e um ramo seco.|Procurar o dono|fama7|Fugiu do casamento e foi a pé. Voltou para agradecer o estacionamento.|Consertar e sortear|fama5 cx3|Ganhou uma moça que ia se casar. Gostou do ramo.
et_p|A luz na serra|Três motoristas juram ter visto uma luz descer atrás do posto.|Pôr na placa: "eles também param aqui"|mov6 fama3|Vendem um lanche verde.|Ir olhar|t4|Era {c}, de lanterna, procurando a dentadura do tio.
bomba_p|A bomba teimosa|A bomba um dá meio litro a mais. Os clientes descobriram antes de vocês.|Consertar e agradecer a honestidade|qual3 fama2|Um deles tinha avisado, num bilhete. O bilhete estava embaixo do tapete.|Deixar até sexta|cx-3 fama5|A fila da bomba um era uma festa. Na sexta, cantaram para ela.
frentista|A máquina que atende|Querem lhe vender bombas em que o cliente se serve. Sem {a}. Sem {b}.|Recusar|t9 fama5|Um senhor disse: "minha bomba fala comigo". Falava de {b}.|Pôr uma só|cx6 t-3|As pessoas ficam paradas em frente, esperando alguém.
onibus_p|O time inteiro, sem dinheiro|Um ônibus de crianças do interior quebrou aqui. Têm uma final amanhã.|Consertar de graça e dar o jantar|fama9 cx-2|Perderam. Mandaram a medalha de prata para cá.|Levar no seu caminhão|fama7 t2|Quarenta quilômetros cantando. {a} sabe agora três hinos.
assalto_p|O troco de madrugada|Três da manhã. Um homem com a mão no bolso quer o caixa.|Entregar com calma|cx-4 t-2|Na mão, só um pente. Levou o dinheiro. O pente ficou como prova.|Tocar a buzina do caminhão|fama6|Acordaram trinta cabines. Trinta portas se abriram ao mesmo tempo. Ele pediu um café.
cachorro_p@1|A cadela da pista|Uma cadela vive na bomba quatro e escolta os carros até a saída.|Dar colete e nome|fama7 t4|Chama-se Lombada. Todos freiam.|Achar uma casa longe da estrada|fama5|A casa fica a doze quilômetros. Volta aos sábados, de carona.
greve_p|A estrada parada|Os caminhões pararam. Há trezentos na sua porta e nenhum litro no tanque.|Cozinhar para todos|fama10 cx-5|Dez dias, nove panelas. Até hoje ninguém paga café para {a} nesta estrada.|Vender o que resta na loja|cx9 fama1|Acabou até o chiclete. Um deles comprou o mapa, para ler.
filha_p@2|A foto no para-sol|Um caminhoneiro que passa há anos esqueceu aqui a foto da filha.|Mandar pela estrada, de mão em mão|fama8|Passou por onze cabines. Encontrou-o a dois mil quilômetros.|Guardar até ele voltar|fama5|Voltou de propósito. Fez três mil quilômetros por ela.
marca_p@3|A bandeira nova|Uma grande companhia quer pintar o posto com as cores dela.|Aceitar|cx16 mov3 fama-3|Ficou igual a todos os outros. Os girassóis atrapalham o padrão.|Continuar sem bandeira|fama6 qual1|"Aquele, dos girassóis", dizem. Todo mundo sabe qual.
carta_p@4|O livro de quem passa|Uma viúva pede para ver o livro de assinaturas de dez anos atrás.|Procurar com ela|fama9|"Chego amanhã. Diga a ela que o carro está bom." A letra dele. Ela pediu um café.|Dar o livro a ela|fama8|Devolveu depois, com uma linha nova, embaixo da dele.
velho_cliente@2|A chave na mão|Seu Benedito, oitenta e sete anos, já não devia dirigir. Ele sabe. Vem mesmo assim.|Oferecer: {c} leva e busca|fama7|Vai no banco da frente, corrigindo. Está feliz e insuportável.|Falar com ele na sombra|fama6 t2|Entregou a chave. Vem a pé e pede "o de sempre": conversa.
eletrica_p@5|O carro sem barulho|Um casal pergunta se há tomada para o carro.|Instalar uma|cx-8 fama4 mov3|Enquanto carrega, almoçam. É o combustível que mais vende torta.|Emprestar a da geladeira|fama5|O sorvete sofreu. O casal mandou um cartão e um eletricista.
oferta_p2@6|O sonho da curva|Um hotel quer comprar o posto pela vista. Ninguém tinha reparado na vista.|Vender só um pedaço|cx18 fama1|Os hóspedes atravessam a pista para tomar café aqui.|Ficar, e virar as cadeiras para ela|fama7 t4|Agora todos reparam. É enorme e fica cor-de-rosa às seis.
neve_p@1|A noite mais fria|Geou. Os motores não pegam, as pessoas também não.|Fogueira no tambor, longe das bombas|fama6 t3|Um advogado, dois ciganos e um padre dividiram uma manta.|Abrir a loja para todos dormirem|fama8|Dormiram entre os salgadinhos. De manhã, alguém tinha varrido.
turma_p@7|A turma de volta|Quatro senhores param. Fizeram uma viagem de moto há quarenta anos e uma foto na sua pista.|Refazer a foto|fama7|Falta um. Deixaram o espaço. {b} entrou e saiu dele, devagar.|Encher os tanques por conta da casa|fama6 cx-1|Partiram roncando. Dava para ouvir da serra, e da adolescência.
`
}));
