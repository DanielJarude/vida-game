/** VIDA 74 · Clínica veterinária: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('clinica_vet', {
lugares: `
consulta|Consultório|maca arquivo balanca +microscopio +lousa +raiox +luz
internacao|Internação|gaiolas gato remedios +gaiolas +cao +luz +camera
cirurgia|Cirurgia|maca bancada relogio +refletor +halteres +arquivo +balanca
espera|Sala de espera|cadeiras balcao quadro +aquario +planta +cartaz +cao
rua|Pátio e rua|casinha cao arvore +cavalo +carro +canteiro +banco
`,
papeis: ["consultas", "enfermagem", "recepção"],
treino: "Segurar gato bravo|Curativos|Anestesia|Bichos grandes|Aves|Raio-X|Acalmar o dono|Vacinas|Dentes|Partos|Dar notícia ruim|Silvestres",
obras: `
consulta|A mesa de exame|morna||Trocar o metal frio por uma manta|2|Os gatos continuam ofendidos, mas agora deitados.|qual2 fama2
consulta|A mesa de exame|sobe|morna|Comprar uma mesa que sobe e desce|8|O são-bernardo pediu para subir de novo.|qual2 t3
consulta|O consultório|gatos||Fazer uma sala só para gatos|9|Não cheira a cachorro. Um gato ronronou. Anotaram a data.|mov5 fama3
consulta|O consultório|exotico|gatos|Atender bichos esquisitos|6|O primeiro paciente foi uma iguana com cara de funcionária pública.|mov4 fama3
consulta|Os exames|micro||Comprar um microscópio melhor|6|Viram o carrapato de perto. O carrapato viu de volta.|qual4
consulta|Os exames|raio|micro|Comprar um raio-X|19|Dentro do labrador havia três meias e um controle.|qual4 renda5
internacao|As baias|maiores||Aumentar as baias|7|O dogue alemão parou de dormir em pé.|qual3 fama2
internacao|As baias|separar|maiores|Separar cães e gatos por uma parede|8|Acabaram os boatos entre as duas alas.|qual3 mov2
internacao|As baias|sol|separar|Abrir uma janela para o sol da manhã|5|Todos mudam de lugar juntos, como relógio de pelo.|qual2 fama4
internacao|O plantão|cama||Pôr uma cama para quem passa a noite|3|Quase sempre há alguém dormindo nela. Às vezes tem duas pernas.|t6
internacao|O plantão|noite|cama|Abrir vinte e quatro horas|14|Às três da manhã, as pessoas chegam de pijama e coleira.|mov7 renda4
cirurgia|A sala de cirurgia|luz||Trocar a lâmpada de operar|7|Deixou de fazer sombra no lugar mais importante.|qual4
cirurgia|A sala de cirurgia|gas|luz|Comprar um aparelho de anestesia|17|Dormem depressa e acordam sem mágoa.|qual5
cirurgia|A sala de cirurgia|osso|gas|Aprender e equipar para ossos|15|Um galgo voltou a correr. {a} correu atrás, para examinar.|renda7 fama4
cirurgia|A recuperação|manta||Fazer uma salinha de acordar|5|A primeira coisa que veem é um rosto. Escolheram bem os rostos.|qual3
cirurgia|A recuperação|agua|manta|Pôr uma esteira na água|13|Um basset nada parado, com ar de quem viaja.|renda5 fama4
espera|A sala de espera|divisoria||Dividir a sala por espécie|4|O papagaio ficou sem plateia e reclamou.|mov3 qual1
espera|A sala de espera|chao|divisoria|Pôr um piso que não escorrega|6|Os velhinhos de quatro patas entram com dignidade.|qual2 fama3
espera|A sala de espera|parede|chao|Fazer um mural dos pacientes|1|São quatrocentos retratos e uma tartaruga desfocada pela pressa.|fama5
espera|A recepção|ficha||Fazer fichas com o temperamento|1|"Morde. Pede desculpas."|qual2 t3
espera|A recepção|adeus|ficha|Fazer uma sala para despedidas|6|Tem um tapete, uma janela e uma porta que não passa pela espera.|fama9
rua|O pátio|grama||Plantar grama no pátio|3|Um cão da internação levantou a perna. Aplaudiram: era a que estava quebrada.|qual2 fama3
rua|O pátio|grande|grama|Fazer um piquete para bichos grandes|10|Veio um cavalo. A sala de espera inteira foi ao portão.|renda5 mov2
rua|A rua|carro||Comprar um carro para visitas|15|{b} já atendeu uma vaca, um pavão e o marido da dona do pavão.|renda7 mov3
rua|A rua|castra|carro|Fazer mutirões de castração|7|Duzentos gatos numa semana, todos indignados.|fama8 cx-1
rua|A rua|bebedouro|grama|Pôr um bebedouro na calçada|1|Bebem os cães, os pombos e um senhor muito prático.|fama4
`,
ano: {
consulta: ["No consultório", `
Pesar todos os cães do quarteirão|O campeão engordou só de ouvir o resultado.|mov4 fama2
Atender os peixes de um restaurante|O paciente era o do aquário, não o do prato.|cx3 fama2
Descobrir por que o papagaio parou de falar|Estava magoado. Voltou, com palavrão novo.|fama5
Fazer uma campanha de vacina|Trezentas patas esticadas a contragosto.|mov6 cx2
Escovar dentes de cachorro|Um deles sorriu na foto do casamento da dona.|cx4 fama2
Examinar uma cobra|Media dois metros e estava resfriada em toda a extensão.|fama4
Dar dieta a um gato|O gato pesou a clínica com os olhos.|fama3 mov1
Atender só idosos por uma manhã|Somavam duzentos e oito anos de cachorro. O mais novo carregava o jornal.|fama5
Consultar com uma criança de assistente|"Ele tem dor de saudade", disse. Acertou.|fama6
Medir a febre de um porco-espinho|Conseguiram. Ninguém quer repetir.|qual2 t2
Atender uma galinha de estimação|Pôs um ovo na balança. Descontaram da conta.|fama4
Escutar o coração de uma tartaruga|Bate devagar, como quem tem razão.|fama3 qual1
Ensinar a dar comprimido|Escondido no queijo. O cachorro come o queijo e devolve o resto.|fama4 mov1
Receber um estudante por um mês|Desmaiou na segunda, voltou na terça, operou uma almofada na sexta.|t3 qual1
Rever os casos sem resposta|Um deles era alergia ao perfume da visita.|qual4
Descobrir o nome certo de um vira-lata|Atende por quatro. Cada casa pensa que é a única.|fama5
`],
internacao: ["Na internação", `
Ler em voz alta para os internados|Os cães preferem aventura. O coelho, silêncio.|fama4 t3
Deixar os donos dormirem junto por uma noite|Roncaram todos. Um só latiu.|fama6
Pôr música para acalmar|Funcionou com violoncelo. A corneta foi um erro.|qual2
Cozinhar para quem não quer comer|Frango com arroz. Dois funcionários adoeceram de propósito.|qual3 cx-1
Tricotar roupas para os recém-operados|A do dachshund parece um cachecol com botões.|fama5
Dar um banho em todos antes da alta|Saíram cheirosos e, pela cara, traídos.|cx3 fama2
Apresentar dois internados tristes|Tiveram alta juntos. Um dos donos levou os dois.|fama7
Fazer um diário de cada paciente|"Hoje abanou às dez e doze."|fama5 qual1
Cuidar de uma ninhada sem mãe|Mamadeira a cada três horas. A equipe inteira tem olheiras e onze filhos.|fama6 t1
Soltar um gavião curado|Deu uma volta no quarteirão antes de ir, para agradecer ou escolher um pombo.|fama7
Trocar os cobertores|Um buldogue não largou o velho. Ficou com os dois.|qual1 fama2
Tentar uma gata como enfermeira|Deita ao lado do pior caso. Não errou nenhum.|fama6 qual1
Receber um pinguim perdido|Veio parar numa praia, cansado. Ocupou o freezer e os corações.|fama8 cx-1
Fazer hora de visita|Um menino trouxe um desenho. O gato sentou em cima, sinal de apreço.|fama4
Dar um passeio a quem usa cone|Seis abajures em fila pelo quarteirão.|fama5
Comemorar as altas com sino|Os cães uivam junto. O sino está ficando com ciúme.|fama4 t3
`],
cirurgia: ["Na cirurgia", `
Treinar emergência com um urso de pelúcia|Sobreviveu às cinco tentativas. Está forrado de pontos.|qual3 t2
Operar um cachorro que engoliu uma chave|Era a do carro. Foram embora com os dois.|cx4 fama3
Fazer uma pata de madeira|O marceneiro mediu, ajustou e chorou no pátio.|fama8 cx-1
Convidar uma cirurgiã de cavalos|Trouxe ferramentas do tamanho de remos.|qual4 cx-1
Operar de graça um por mês|O de março agora mora no quartel e responde ao apito.|fama7 cx-1
Fazer uma cirurgia de catarata num poodle|Viu a dona, achou-a mais velha e gostou assim mesmo.|cx5 fama4
Rever a limpeza de tudo|{b} passou um algodão na maçaneta e ninguém dormiu.|qual4
Anotar os tempos de cada operação|Descobriram que com silêncio leva um quarto a menos.|qual3 cx1
Consertar a asa de uma coruja|Encarou {a} do começo ao fim, com anestesia e tudo.|fama5
Tirar um anzol de um cisne|O cisne bateu em três pessoas e foi muito elegante.|fama5 t1
Dar um curso de sutura|Treinaram em bananas. Sobraram bananas muito resistentes.|cx3 qual1
Fazer um plano para quando acabar a luz|Acabou na quarta. Lanterna, calma e um buldogue salvo.|qual4
Operar dentes de um leão velho do circo|Todos se lembram de quem contou até dez.|fama8 cx2
Ouvir o rádio baixinho enquanto operam|O coração do paciente pegou o ritmo do samba.|t4
Fazer um parto de cadela|Vieram onze. A mãe contou todos com o focinho e recontou.|fama5 cx2
Reaproveitar um aparelho de hospital|O adesivo ainda diz "senhor paciente, tire os sapatos".|qual3 cx-1
`],
espera: ["Na sala de espera", `
Fazer uma festa de aniversário para um cão|O bolo era de fígado. O tio da dona comeu dois pedaços.|fama4 mov1
Dar café a quem espera|As pessoas contam a vida do bicho e, no meio, a delas.|fama5
Pôr fotos de antes e depois|Um senhor pediu uma dele com o cachorro. Os dois melhoraram.|mov4 fama2
Fazer um concurso de donos parecidos|O do shar-pei ganhou por unanimidade.|fama5
Apresentar um gato que precisa de casa|O gato escolheu. A moça tinha entrado para pedir informação.|fama6
Explicar o preço antes de cobrar|A briga da semana não aconteceu.|fama5 mov1
Pôr petiscos no balcão|Um cliente experimentou. "Falta sal."|mov2 fama2
Fazer a tarde do cachorro tímido|Ficaram todos embaixo das cadeiras, juntos.|fama5
Convidar um treinador|Os cães sentaram. Os donos também, por reflexo.|mov3 fama2
Contar as histórias dos nomes|Há um pastor chamado Dívida, porque nunca some.|fama4
Fazer um grupo para quem perdeu um bicho|Trouxeram fotos na carteira. Ninguém achou bobo.|fama8
Trocar as revistas de dez anos atrás|Um cliente sentia falta de uma. Tinha uma receita na página 30.|mov1 fama2
Ensinar primeiros socorros para bichos|O boneco era um gato de pano, menos bravo que os de verdade.|fama5
Pôr uma balança para os clientes também|Os cachorros olham para o ponteiro e depois para o dono.|fama3 mov1
Montar uma árvore de Natal|Durou até o primeiro gato.|fama4
Medir quanto tempo se espera|Diminuíram pela metade. O papagaio perdeu o público.|mov4 qual1
`],
rua: ["Pela rua", `
Fazer a bênção dos bichos com o padre|Uma cabra comeu o roteiro.|fama6
Organizar uma cãominhada|Duzentos cães e um gato de coleira, na frente.|fama5 mov2
Atender os cavalos dos carroceiros|Um deles beijou {b} na testa. O cavalo.|fama7 cx-1
Visitar um sítio de porta em porta|Atenderam trinta vacas e almoçaram quatro vezes.|cx6 t1
Procurar um cachorro sumido|Estava no cinema, na última fila.|fama6
Dar uma aula na escola|Perguntaram se minhoca tem joelho. Boa pergunta.|fama5
Montar um lar provisório com os vizinhos|O provisório da dona Alzira já dura três anos.|fama6
Resgatar um gato do telhado|O gato desceu sem ajuda. {c}, não.|fama5
Fazer um desfile de vira-latas|O vencedor recebeu a faixa e a comeu.|fama7 mov1
Medir a saúde dos patos do lago|Um pato assinou o relatório.|fama4 cx2
Espalhar potes d'água no verão|Os carteiros também agradecem, e negociam a trégua.|fama5
Ajudar na mudança do zoológico|A girafa foi em dois caminhões. Uma só girafa.|cx5 fama4
Vacinar no mercado municipal|O gato do peixeiro é o mais bem alimentado do estado.|mov4 fama3
Fazer uma placa para o cão da praça|"Aqui dorme o Major. Não discuta."|fama5
Fiscalizar uma feira de filhotes|Fecharam três barracas. Nove filhotes dormiram aqui.|fama7
Levar cães velhinhos ao asilo|Dormiram no colo certo na primeira meia hora.|fama8
`]
},
tarefas: `
Pedir que {n} dê banho no gato impossível|Os dois saíram molhados. Só um arranhado.|cx2 fama2
Pedir que {n} fique a noite com o caso grave|De manhã, o caso grave roubou o sanduíche de {n}.|fama6 eu-2
Pedir que {n} convença um buldogue a emagrecer|Negociaram pela cenoura. Ninguém está satisfeito.|fama3 qual1
Pedir que {n} explique a cirurgia à família|Desenhou. O cachorro no desenho sorri.|fama5
Pedir que {n} ache casa para três filhotes|Achou para dois. O terceiro foi com {n}.|fama5 eu5
Pedir que {n} organize as fichas|Existem quarenta e sete Bobs.|qual2
Pedir que {n} segure o papagaio que morde|Conversaram antes. Mordeu com menos convicção.|t3 qual1
Pedir que {n} faça as visitas do mês|Volta com ovos, pelo e fofoca de curral.|cx5
Pedir que {n} ligue para saber dos operados|Um latiu no telefone. Foi a melhor resposta.|fama5
Pedir que {n} ensine a cortar unha|Um esmalte vermelho entrou na história. O poodle adorou.|t3 hab2
Pedir que {n} acalme o dono que chora|O cachorro estava ótimo. Tinham vindo por causa da unha.|fama5
Pedir que {n} aprenda sobre abelhas|O apicultor da serra é cliente agora. Paga em mel.|mov3 hab2
Pedir que {n} descubra quem envenena gatos|Era o jardim, não uma pessoa. Trocaram a planta.|fama6
Pedir que {n} confira os remédios|Um era de cavalo e estava na prateleira do hamster.|qual4
Pedir que {n} faça um curativo que não saia|O beagle tirou em nove minutos. Recorde: antes eram dois.|qual2
Pedir que {n} batize os abandonados do mês|Quarta, Quinta e Feriado.|fama4
Pedir que {n} treine o cão medroso|Ele já passa pela vassoura. Fazendo de conta que não a viu.|fama5
Pedir que {n} negocie as rações|Desconto bom e uma amostra que ninguém confessa ter provado.|cx4
Pedir que {n} atenda os coelhos de uma escola|Eram dois na segunda. Na consulta, onze.|cx2 fama2
Pedir que {n} fique com o caso que ninguém entende|Era ciúme de um sofá novo.|qual4
`,
personas: `
Fala com bicho no mesmo tom que com gente|Dá bom-dia para a baia inteira, um por um.|Já pediu desculpas a um hamster. Tinha motivo.|Reconhece latidos pelo telefone.|Quer aprender a tratar aves.|Pagar o estágio com aves|5|hab10 qual3 eu18|No último dia, uma arara repetiu o nome de {n} até o portão.
Segura o que ninguém segura|Tem um mapa de arranhões e conta a história de cada um.|Usa sempre a mesma camisa grossa. A camisa também tem cicatrizes.|Diz que gato bravo é gato com medo e boa memória.|Quer luvas decentes e uma sala mais calma.|Comprar as luvas e forrar a sala|3|qual4 eu20|O gato das quintas dormiu na luva esquerda. {n} esperou uma hora, sem se mexer.
Não sabe dizer não a um focinho|Traz ração no bolso e, por isso, seguidores.|Divide o almoço em partes que não são iguais. A maior não é a de {n}.|Conhece todos os terrenos baldios e quem mora neles.|Quer um abrigo pequeno nos fundos.|Fazer seis baias|7|fama10 eu24|Cabem seis. Têm sete. O sétimo dorme na recepção e tem função: receber.
Opera cantarolando|Sempre a mesma música, que para na hora do ponto difícil.|Tem mãos que não tremem e joelhos que sim, depois.|Escreve num caderno o nome de todos os que não salvou.|Quer estudar uma técnica nova.|Pagar o curso de cirurgia|9|qual6 hab8 eu14|Salvou um que antes estaria no caderno. Pôs o nome na primeira página de outro, novo.
Atende telefone como quem segura a mão|Ouve um miado ao fundo e já marca o horário.|Descobriu um caso de veneno pela pressa da voz.|Guarda bilhetes dos clientes numa lata de biscoito.|Quer que alguém ligue sempre no dia seguinte.|Dar uma hora por dia para as ligações|1|fama8 mov2 eu18|Um senhor disse que o gato estava bem e continuou falando por quarenta minutos. Era para ele, a ligação.
Tem medo de cavalo e atende cavalo|Respira fundo três vezes. O cavalo também.|Cresceu longe do campo e tem botas que nunca ficam limpas.|Leva torrão de açúcar para os cavalos e para si.|Quer montar uma vez, para perder o medo.|Pagar as aulas|2|t3 hab6 eu22|Caiu, subiu, caiu, subiu. O cavalo esperou parado, com uma paciência de professor.
`,
papo: `
Disse que os bichos escondem a dor e as pessoas escondem o resto.
Contou que um cachorro atravessou a cidade a pé para vir aqui sozinho. Gostava das balas.
Acha que os gatos sabem o preço da consulta.
Perguntou que bicho você seria. Já tinha uma resposta e era constrangedora.
Falou de um cão que esperou na porta durante a cirurgia do outro.
Disse que o cheiro não sai da roupa e que um dia vai sentir falta.
`,
sit: `
sacola|A sacola na porta|Uma sacola se mexe no degrau. Dentro, cinco filhotes e nenhum bilhete.|Criar aqui até acharem casa|fama7 cx-1|Foram batizados com os dias úteis. A Sexta era a mais agitada.|Chamar os vizinhos agora mesmo|fama6|Em uma hora, cinco casas. {c} chorou cinco vezes.
fazendeiro|A vaca premiada|Um fazendeiro rico liga: a campeã não levanta. Oferece o triplo para virem já.|Ir agora|cx9 mov1|Tinha comido um chapéu. O do juiz da exposição.|Atender antes quem está na sala|fama6 cx3|A vaca esperou deitada, com a calma de quem vence sempre.
sem_dinheiro|O menino e a caixa de sapato|Um menino traz um pardal numa caixa de sapato e uma moeda.|Tratar e aceitar a moeda|fama8|Voou da mão dele na segunda-feira. A moeda está na parede.|Tratar e ensinar o menino a cuidar|fama6 t3|Voltou com um pombo, um sapo e, um dia, um boletim bom.
adeus_v>adeus_v2:2|O velho Bento|Bento, o labrador de Seu Orlando, está muito velho. Seu Orlando pergunta o que você faria.|Dizer a verdade, devagar|fama7|Foi numa terça, no pátio, ao sol. Seu Orlando ficou até a sombra chegar.|Tentar mais uma semana sem dor|fama5 qual1|Foram sete dias de bife e sofá. "A melhor semana dele", disse.
<adeus_v2|O banco de Seu Orlando|Seu Orlando vem todo dia, sem cachorro, e senta no pátio. Há um cão velho no abrigo que ninguém quer.|Pôr os dois no mesmo banco|fama8 t4|"Não quero outro." No fim da tarde, saíram devagar, no mesmo passo.|Pedir que ele passeie com os internados|fama7|Tem um crachá, quatro coleiras e uma agenda lotada.
cobra_v|A cobra que sumiu|A cobra da consulta das dez não está na caixa. São dez e quinze.|Avisar a sala de espera|fama3|Subiram nas cadeiras em ordem alfabética. Estava enrolada no aquecedor, feliz.|Procurar em silêncio|t-2 qual1|{b} achou pelo método antigo: gritou.
troca_v|Dois gatos pretos|Dois gatos pretos iguais, duas gaiolas, uma etiqueta caída no chão.|Chamar cada dono e ver quem o gato reconhece|fama4|Os dois ignoraram os dois donos. Resolveram pela cicatriz.|Procurar nas fichas|qual4|Um deles tinha uma manchinha branca "em lugar íntimo". Pediram licença.
raiva|O caso suspeito|Um cão da rua mordeu três pessoas e está estranho. Pode ser grave.|Isolar e vacinar o quarteirão|fama8 cx-3|Quatrocentas vacinas em dois dias. Era só dor de dente. Ninguém reclamou.|Avisar a prefeitura e esperar|fama2 qual2|Vieram em três dias. {a} não dormiu nos três.
rico_v|A coleira de brilhantes|Uma cliente quer pintar o poodle de rosa e furar as orelhas dele.|Recusar e explicar|fama6 qual1|O poodle lambeu a sua mão. Ela saiu ofendida e voltou sem a tinta.|Oferecer um laço|cx1 fama4|Rosa, enorme. O poodle comeu às quatro.
criador|O canil dos fundos|Um criador traz a mesma cadela, prenha de novo, cansada. É o seu melhor cliente.|Dizer que chega|fama7 cx-4|Ela está aposentada, no sofá de {b}. O criador foi reclamar longe.|Cuidar dela e ficar de olho|qual1 fama-2|{b} anotou tudo. No ano seguinte, as anotações fecharam o canil.
urubu|O paciente impopular|Alguém trouxe um urubu de asa quebrada. O cheiro chegou primeiro.|Atender|fama6 qual2|Ficou doze dias. Aprendeu a esperar {c} na porta. Voa em cima da clínica às quintas.|Mandar para quem cuida de silvestres|cx-1 fama3|Foi de carro, na frente. O motorista abriu todas as janelas.
noite_v|O temporal e o parto|Cai o mundo. No sítio dos Alves, uma égua não consegue parir. A ponte balança.|Ir|fama9 cx3|O potro nasceu às quatro. Deram a ele o nome da ponte.|Orientar pelo telefone até clarear|fama5 qual2|Três horas de "agora puxa, agora espera". A menina de doze anos fez tudo.
circo_v|O elefante cansado|O circo chegou e quer um atestado para um elefante que não quer mais trabalhar.|Dizer que ele precisa se aposentar|fama9|Mora num santuário. Mandam fotos. Está enorme e enlameado.|Tratar e negociar descanso|cx5 fama2|Tirou três meses. Voltou para se despedir e não fez mais nenhum número.
barulho_v|O abaixo-assinado|Os vizinhos reclamam dos latidos das quatro da manhã.|Forrar as paredes|cx-6 fama5|Agora só se ouve o papagaio imitando os latidos.|Convidar os vizinhos para uma visita|fama7 t2|Três levaram um latido para casa.
meia|O ladrão de meias|O mesmo cachorro operado três vezes: sempre meias. A família está falindo em cirurgias e meias.|Operar pela última vez, de graça|cx-1 fama6|Moram descalços agora. Todos, por solidariedade.|Ensinar o cão a trazer em vez de comer|qual2 fama5|Traz meias de toda a vizinhança. Um novo problema, bem mais barato.
heranca_v|O gato herdeiro|Uma senhora deixou a casa para o gato. Os sobrinhos querem um laudo de que ele está mal.|Dizer que o gato está ótimo|fama7|Está. Mora na casa, com uma governanta e onze parentes de visita, muito gentis.|Não se meter|t2|O gato veio a uma consulta de carro próprio.
zoonose|O aluno que não quer cortar|Um estudante brilhante se recusa a praticar em animais mortos.|Ensinar com moldes|t4 qual2|Fez um cachorro de borracha com cento e onze peças. A faculdade comprou o desenho.|Conversar sobre o porquê|fama4 hab1|Chegaram a um acordo: só em doações, com nome e um minuto de silêncio.
fisc_v@1|O fiscal alérgico|O fiscal chegou, espirrou nove vezes e ainda não passou da recepção.|Trazer os livros até a calçada|fama4 qual1|Leu tudo no sol. Aprovado, com um lenço grudado na página.|Tratar a alergia dele antes|fama5|Voltou respirando. Adotou um gato sem pelo, que parece um tio.
premio_v@2|O cão herói|Um paciente de vocês acordou a família num incêndio. Vem a televisão.|Mandar o cão, limpo|fama8 mov2|Na hora da entrevista, dormiu.|Contar que foi salvo por vocês antes|fama6 mov4|O repórter perguntou o nome da clínica três vezes. O cão latiu na quarta.
quem_cura@3|O caderno de {a}|{a} vai pedir as contas. Perdeu três pacientes no mesmo mês.|Mostrar as fichas dos que viveram|t10|Eram novecentas. Leram até a letra M e foram jantar.|Dar um mês longe|t7 cx-2|Mandou um cartão-postal de um lugar sem bicho nenhum. "Achei uma lagartixa."
rede_v@3|A rede da capital|Uma rede quer comprar a clínica e pôr meta de exames por bicho.|Recusar|fama6 t7|O papagaio aprendeu a palavra "meta" e grita quando alguém cobra demais.|Vender uma parte, com a agenda livre|cx19 t-3|Chegou um tapete com o logotipo. Um filhote cuidou do logotipo.
ex_aluno@4|A menina do coelho|A menina que trazia o coelho entrou na faculdade de veterinária. Quer um conselho.|Deixar passar um dia de jaleco|fama5 t4|Segurou o gato das quintas. O gato deixou.|Dizer a verdade sobre as noites|fama5|"Eu sei. Eu estava na sala de espera."
invasao|O bando do matagal|Quarenta gatos vivem no terreno vizinho e vão construir ali.|Castrar e mudar todos|fama8 cx-4|Foram em caixas de maçã para um sítio. Não há mais ratos lá, nem maçãs.|Convencer o construtor a deixar um canto|fama7|O prédio tem portaria, elevador e uma família de gatos com chave.
gemeo_v@1|A cadela-guia|A cadela-guia de Dona Íris está perdendo a visão.|Treinar outra enquanto ela descansa|cx-2 fama8|As duas moram juntas. A nova guia as duas.|Operar os olhos|cx-3 qual4 fama5|Saiu da clínica puxando Dona Íris para o caminho mais bonito.
dez_v@6|A primeira ficha|A primeira paciente da clínica, uma gata, faz aniversário. Está com idade de lenda.|Fazer uma festa de sardinha|fama6 t4|Comeu, dormiu no bolo e foi embora no colo, contra a vontade.|Pôr o retrato dela na entrada|fama5|Quem chega nervoso olha para ela. Parece dizer: "eu também não queria vir".
aprendiz_v@2|O desmaio de {c}|{c} desmaia sempre que vê sangue. Esconde muito mal.|Ensinar aos poucos|t6 qual1|Na décima vez, sentou. Na décima segunda, segurou a pinça.|Deixar com quem ama: os donos aflitos|t5 fama4|É quem melhor senta ao lado. Conhece bem a sensação.
milagre|O gato que voltou|Um gato sumido há cinco anos entrou pela porta, sozinho, magro, e subiu na balança.|Procurar os donos antigos|fama8|Tinham se mudado para longe. Vieram de noite, com a mesma almofada.|Dar um nome novo e uma cama|fama5 t5|Atende por "Finalmente". Dorme na balança: quatro quilos e meio, com o rabo.
`
}));
