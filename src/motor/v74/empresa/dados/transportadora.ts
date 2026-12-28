/** VIDA 74 · Transportadora: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('transportadora', {
lugares: `
patio|Pátio|fora caminhao caminhao cones +caminhao +poste +arvore +banco
galpao|Galpão de carga|caixas caixas balanca +estante +carrinho +luz
rotas|Sala de rotas|mapa escrivaninha arquivo +computador +radio +relogio +globo
oficina|Oficina|ferramentas elevador barril +bancada +luz +moto
descanso|Descanso dos motoristas|camas cafeteira mesas +sinuca +tv +quadro +fogao
`,
papeis: ["estrada", "carga e descarga", "escritório de rotas"],
treino: "Carga equilibrada|Direção na serra|Amarração|Empilhadeira|Rotas|Notas fiscais|Mecânica de estrada|Carga frágil|Carga viva|Descanso|Seguro|Atender cliente aflito",
obras: `
patio|Os caminhões|segundo||Comprar mais um caminhão|24|Discutiram o nome por uma semana. Chama-se Paciência.|renda9 mov3
patio|Os caminhões|bau|segundo|Comprar um caminhão fechado|22|A mudança dos Moraes, enfim, não chegou molhada.|renda8 qual2
patio|Os caminhões|frio|bau|Comprar um refrigerado|28|O sorvete viajou melhor que o motorista.|renda9 mov3
patio|O pátio|piso||Calçar o pátio|13|A lama perdeu o emprego. Os sapos, o condomínio.|qual3 perda-2
patio|O pátio|guarita|piso|Pôr guarita e cancela|7|O guarda conhece cada farol. Levanta a cancela com um "vai com Deus".|qual3 perda-2
galpao|A doca|rampa||Construir uma rampa de descarga|10|As costas agradeceram por escrito.|t6 mov3
galpao|A doca|empilha|rampa|Comprar uma empilhadeira|15|Apita de ré e de alegria.|mov4 perda-2
galpao|O galpão|telhado||Trocar o telhado|12|Uma carga de açúcar nunca mais virou calda.|qual4 perda-3
galpao|O galpão|fragil|telhado|Fazer um canto para o que quebra|4|Falam baixo ali, por precaução.|qual4
galpao|O galpão|guarda|telhado|Alugar espaço para guardar móveis|6|Há um piano que espera o dono há anos. {b} toca aos sábados.|renda6
galpao|As etiquetas|cor||Etiquetar por destino, com cores|2|O norte é amarelo. Uma geladeira para de ir para o lado errado do país.|qual3 perda-2
rotas|O mapa|parede||Pôr um mapa do tamanho da parede|3|Os alfinetes andam. As visitas ficam tontas.|qual2 fama2
rotas|O mapa|radio|parede|Pôr rádio em todos os caminhões|9|"Curva da serra com vaca", avisam. Está sempre certo.|qual4 t4
rotas|O mapa|volta|parede|Nunca mais voltar vazio|4|Levaram telhas e trouxeram melancias. Levaram melancias e trouxeram um circo.|renda8
rotas|O escritório|telefone||Pôr alguém só para avisar os clientes|5|"Já passou de Santa Rita." As pessoas dormem melhor.|fama6 mov3
rotas|O escritório|contrato|telefone|Fechar contrato com uma fábrica|3|Todo dia, às seis, vinte caixas iguais. Ninguém nunca perguntou o que há dentro. São botões.|renda8 mov2
oficina|A oficina|vala||Fazer uma vala para trabalhar por baixo|6|{a} mora lá, praticamente.|perda-4 qual2
oficina|A oficina|pneus|vala|Recapar os próprios pneus|8|Um pneu da casa já deu duas voltas na Terra.|perda-4
oficina|A oficina|reserva|vala|Ter um motor de reserva|11|Fica num canto, polido, esperando ser útil. Como todos.|qual3 perda-2
oficina|A revisão|lista||Fazer uma lista antes de cada saída|1|São trinta itens. O último é "ligou para casa?".|qual5 t3
descanso|O dormitório|cama||Pôr camas de gente|5|Os sonhos melhoraram. Os roncos ficaram mais confiantes.|t8
descanso|O dormitório|banho|cama|Fazer um banheiro com água quente|6|Um motorista cantou uma ópera inteira. Era de Goiás.|t6 fama2
descanso|O dormitório|escuro|cama|Fazer um quarto escuro para o dia|3|Quem dirige de noite dorme de dia. Antes, dormia de lado.|t5 qual2
descanso|A cozinha|fogao||Montar uma cozinha|7|Cada um trouxe a receita de um lugar. É o melhor atlas da firma.|t6 fama2
descanso|A cozinha|familia|fogao|Receber as famílias aos domingos|4|As crianças entram nas cabines e dirigem até a Lua.|t8 fama4
descanso|O descanso|regra|escuro|Proibir virar a noite|1|Perderam um cliente. Não perderam ninguém.|qual5 fama6 t5
`,
ano: {
patio: ["No pátio", `
Pintar uma frase em cada para-choque|"Se está lendo, está perto demais." Um motorista de táxi riu e recuou.|fama5
Lavar todos os caminhões num domingo|Debaixo de um deles havia outra cor e o nome de outra firma.|t4 fama2
Fazer um concurso de manobra|{a} deu a volta numa caixa de fósforos. A caixa tremeu.|t5 qual2
Levar as crianças da rua para um passeio|Buzinaram o quarteirão inteiro, uma por uma.|fama6
Benzer a frota|O padre benzeu também os estepes, por experiência.|t5 fama2
Comparar o gasto de cada caminhão|Um deles bebia por dois. Era o tanque; não era vício.|perda-3 qual1
Vender um caminhão velho|O comprador é um palhaço. Pintou de bolinhas. Passa buzinando.|cx7 fama2
Trocar os motoristas de caminhão por um dia|Descobriram manias: um banco cheirava a manjericão.|t4 qual1
Consertar as lonas|Costuraram duzentos metros. A mais velha tem remendos de cinco estados.|perda-3
Iluminar o pátio no Natal|Doze caminhões piscando. O aeroporto ligou, preocupado.|fama6 cx-1
Receber um caminhão de um colega quebrado|Ele ficou três dias. Deixou um violão, para voltar buscar.|fama5 t2
Fazer uma corrida de carregar caixa de ovos|Omelete para quarenta.|t5 fama1
Fotografar cada motorista com o seu caminhão|Dois encolheram a barriga. Um deles era o caminhão.|t4 fama3
Pesar as cargas antes de sair|Uma "caixinha de livros" pesava um dicionário por página.|qual3 perda-2
Pendurar um sino para as chegadas longas|Tocou às três da manhã. A vizinha tocou o dela de volta.|t5 fama2
Abrir o pátio para um cinema ao ar livre|Assistiram das caçambas, em almofadas.|fama6 mov1
`],
galpao: ["No galpão", `
Transportar uma estátua de quatro metros|Era um poeta. Foi deitado, contemplando o céu.|cx6 fama4
Levar abelhas de um sítio a outro|Quarenta caixas zumbindo e um motorista muito, muito calmo.|cx5 fama3
Fazer a mudança de um casal de noventa anos|Embrulharam cada xícara. Eram onze, de doze. Contaram a história da outra.|fama7
Embalar um lustre com duas mil peças|Chegou com duas mil e uma. Ninguém explica.|cx5 qual2
Carregar um caminhão contra o relógio|Dezoito minutos. A última caixa era a da frente.|mov3 qual1
Guardar as cartas achadas em móveis|Mandaram pelo correio, sem ler. {b} quase leu.|fama6
Levar uma cozinha a uma escola do interior|Descarregaram e almoçaram. A cozinheira fez pudim de estreia.|fama7 cx-1
Transportar um aquário cheio|O peixe viajou na janela.|cx3 fama3
Ensinar a levantar peso com as pernas|{c} levantou {b}. Os dois acharam ótimo.|t5 qual2
Fazer caixas sob medida|A harpa coube. O harpista, também, por graça.|cx4 qual2
Procurar o que está parado há mais tempo|Uma caixa sem dono, de vinte anos, com um bilhete: "não abrir antes do Natal". Não dizia qual.|t3 fama3
Doar os móveis abandonados|Uma família recebeu a sala inteira. Combinava.|fama7
Testar almofadas de papel|Jogaram um vaso do segundo andar. O vaso ficou bem. O contador, não.|qual3 perda-1
Levar um laboratório de mudança|Um frasco dizia "não agitar". A estrada tinha outros planos. Nada aconteceu.|cx6
Empilhar até o teto com cálculo|O engenheiro chorou de satisfação.|qual2 mov2
Fazer o inventário à meia-noite|Encontraram uma gata, quatro filhotes e trinta caixas a mais.|perda-3 t2
`],
rotas: ["Na sala de rotas", `
Achar um caminho que ninguém usa|Passa por uma ponte de madeira e por uma senhora que vende queijo.|perda-3 t2
Ligar para cada cliente antigo|Um disse: "achei que vocês tinham fechado". Mandou vinte cargas.|mov5 cx2
Fazer entregas à noite no centro|A cidade vazia parece maquete. Estacionaram na porta.|mov4 perda-1
Pegar uma carga urgente|Quatrocentos quilômetros por uma peça do tamanho de um dedo. A fábrica voltou a funcionar.|cx7 fama2
Traçar uma rota até o extremo do país|Dezenove dias. Voltou com um chapéu e um silêncio novo.|cx6 fama4 t1
Pôr no mapa os bons restaurantes de estrada|A rota ficou doze quilômetros maior. Ninguém pediu para corrigir.|t6 fama1
Dividir uma carga com o concorrente|Metade cada. Os motoristas almoçaram juntos e comparam patrões.|cx4 fama2
Aprender a papelada da fronteira|São onze carimbos. O nono é só para dizer que há o décimo.|renda3 qual2
Prometer menos e entregar antes|"Quinta-feira." Chegou na quarta. Mandaram flores.|fama6
Mandar alguém ver o buraco da ponte|Era grande. Deram a volta. Duas horas depois, a ponte caiu.|fama7 qual2
Escrever cartas de estrada|{a} manda notícias em versos. O telefone ficou com ciúme.|t5 fama1
Fazer um calendário das safras|Março é uva; julho, laranja; dezembro, saudade e panetone.|mov4 cx2
Medir a hora em que cada cliente recebe melhor|O das oito prefere às dez. Sempre preferiu. Ninguém tinha perguntado.|mov3 fama3
Cobrar quem demora a descarregar|O caminhão esperou nove horas. O boleto, nenhuma.|cx4
Simular a pior viagem possível no papel|Chuva, greve, vaca, sogra. Estão prontos para tudo, menos para a sogra.|qual4
Convidar os clientes para viajar um dia na cabine|Nenhum pediu "para ontem" outra vez.|fama6 mov1
`],
oficina: ["Na oficina", `
Desmontar um motor inteiro com os motoristas|Remontaram. Sobrou uma mola. Funciona melhor.|qual3 t2
Trocar todos os faróis|A serra ficou mais curta à noite.|qual4
Procurar um barulho antigo|Era uma moeda de outro país, dançando no painel desde sempre.|t4 qual1
Fazer um caminhão funcionar sem uma peça que não se fabrica|{a} fez a peça. Com uma chaleira.|perda-3 fama3
Ensinar a trocar uma correia no escuro|Aprenderam. Duas semanas depois, foi preciso.|qual4
Emprestar a vala ao ônibus escolar|As crianças assistiram por cima, com pipoca.|fama6
Testar os freios na ladeira|Todos pararam. O coração de {b} também, um pouco.|qual5
Reformar um caminhão de bombeiros antigo|A cidade pediu para ficar. Sai no desfile com crianças penduradas.|fama6 cx-1
Medir a fumaça de cada um|O pior foi para a revisão. As árvores do pátio ficaram com folhas novas.|qual3 fama3
Juntar as peças velhas numa escultura|É um cavalo. O cavalo tem quatro pneus.|fama4
Instalar uma buzina com música|Proibiram depois da terceira cidade.|t5 fama1
Comprar ferramentas num leilão|Uma chave-inglesa do tamanho de {c}. Está na parede.|qual2 cx-1
Trocar óleo com data marcada|Os motores passaram a durar mais que os casamentos.|perda-3 qual1
Trocar receitas com mecânicos de avião|Pediram desculpas por usar tantas listas. Copiaram as listas.|qual4
Fazer um aquecedor com um motor velho|O inverno do galpão ficou em abril.|t4 perda-1
Pôr nome nas ferramentas|Pararam de sumir. A chave 13 chama-se Conceição.|t3 perda-2
`],
descanso: ["Entre uma viagem e outra", `
Fazer um jantar em que cada um traz um estado|O pequi e a pessoa do Sul tiveram um desentendimento.|t6 fama1
Ligar para a família de quem está longe|"Ele está bem. Está em Imperatriz e comeu direito."|t7 fama3
Pôr um telefone só para os filhos|"Pai, onde você está agora?" O mapa na parede respondeu.|t7
Fazer um campeonato de sinuca|O troféu é um escapamento. Muito disputado.|t5
Ouvir a história da pior viagem|Votaram. Ganhou a da carga de gelo no verão, com desvio.|t4 fama2
Trazer um médico para ver as costas|Mediu dezoito colunas e receitou onze travesseiros.|t6 qual1
Ensinar a ler um contrato|Três perceberam que assinavam o contrário do que pensavam.|t5 fama2
Montar uma estante de livros para a estrada|Os livros voltam com areia de outros lugares.|t5 fama3
Comemorar um milhão de quilômetros|{a} ganhou um bolo em forma de curva.|t8 fama4
Gravar as mães e os filhos para ouvir na cabine|Uma avó gravou só receitas. É a mais tocada.|t8
Fazer uma pescaria num lago de caminho|Ninguém pescou. Ninguém reclamou.|t6
Dar folga nos aniversários|O caminhão também descansou, com uma fita.|t7 cx-1
Tirar fotos de cada lugar de almoço|A parede tem duzentas e seis mesas.|t4 fama3
Convidar uma motorista antiga para falar|Dirigiu quarenta anos. Contou do banheiro. Fizeram um banheiro.|t5 fama5 qual1
Aprender alongamentos para o ombro|Alongam-se no acostamento. Outros caminhões param para imitar.|t5 fama2
Plantar uma muda para cada estrada longa|O bosque do pátio tem nome de rodovia.|t4 fama3
`]
},
tarefas: `
Pedir que {n} leve a carga mais frágil|Foi a quarenta por hora, cantando de ninar.|fama4 cx2
Pedir que {n} ache a caixa que sumiu|Estava em outra cidade, debaixo de um cachorro que não queria sair.|fama4 perda-1
Pedir que {n} trace a rota do mês|Economizou trezentos quilômetros e um pedágio ofensivo.|perda-3
Pedir que {n} acalme o cliente aflito|Ficou ao telefone descrevendo a paisagem até a carga chegar.|fama5
Pedir que {n} revise a frota|Achou um pneu careca que usava peruca.|qual4
Pedir que {n} amarre uma carga difícil|Deu onze nós. Um deles nem marinheiro desfaz.|qual3 cx1
Pedir que {n} negocie o frete|Pediu um valor alto, ficou em silêncio, e o silêncio fechou o negócio.|cx5
Pedir que {n} ensine a dirigir na serra|"Desça na mesma marcha em que subiria." Escreveram na parede.|qual4 hab1
Pedir que {n} faça uma mudança difícil|Um piano, três andares e um papagaio crítico.|cx4 fama2
Pedir que {n} organize as notas|Há uma de um elefante. Estava certa.|perda-2 t1
Pedir que {n} faça companhia pelo rádio|Das duas às cinco, contou a vida inteira. O outro chegou acordado.|t5 fama2
Pedir que {n} busque uma carga no fim do mundo|É depois do segundo mata-burro. Perguntem pela Neuza.|cx4 t1
Pedir que {n} arrume o galpão|O norte voltou a ficar no norte.|qual2 perda-1
Pedir que {n} conserte uma lona na chuva|Consertou. A chuva insistiu por outro lado.|qual1 t2
Pedir que {n} visite um cliente que foi embora|Voltou com o cliente, o cunhado dele e duas mudanças.|mov5
Pedir que {n} leve remédio urgente|Bateu o próprio recorde sem passar de oitenta.|fama8
Pedir que {n} escolha o próximo caminhão|Sentou em nove. Dormiu em um. É esse.|qual2 eu6
Pedir que {n} prepare a comida da estrada|Farofa em pote, laranja e um bilhete com piada.|t5
Pedir que {n} aprenda a empilhadeira|Já faz bolo com ela. Não perguntem.|mov3 hab2
Pedir que {n} fale na escola sobre a profissão|"Já viu o mar?" "Três vezes por semana." Suspiro geral.|fama6
`,
personas: `
Conhece o país pelo cheiro das cidades|De olhos fechados, sabe quando chegou em casa: tem cheiro de café e eucalipto.|Guarda terra de cada estado num vidrinho.|Dirige com a mão esquerda no sol. Tem dois tons.|Quer levar alguém que nunca viu o mar.|Dar a rota do litoral com um lugar vago|1|fama8 eu26|Foi uma vizinha de setenta anos. Ela molhou os pés e disse: "é barulhento".
Arruma carga como quem monta quebra-cabeça|Olha uma sala e diz: "cabe". Cabe.|Não suporta caixa de lado. Vira as dos outros no mercado.|Faz as malas da família inteira, por prazer.|Quer uma tabela própria de carregamento.|Dar um mês e papel milimetrado|2|perda-4 qual3 eu18|Ganharam dois metros por caminhão. No espaço que sobra, {n} leva um banquinho.
Fala no rádio como locutor de madrugada|Tem ouvintes que nem são daqui.|Dá o tempo, a hora e um conselho amoroso.|Uma vez guiou, só com a voz, um caminhão no nevoeiro.|Quer um programa de verdade.|Pagar uma hora na rádio da cidade|3|fama8 mov2 eu24|Chama-se "Vá com calma". Caminhões de outras firmas buzinam na porta.
Traz sempre alguma coisa da estrada|Uma vez foi um porco. Está bem, mora aqui perto.|Os queijos mudam de sotaque conforme a semana.|Escreve cartões-postais para a firma. Um chegou antes. Os outros, nunca.|Quer vender os produtos da estrada numa lojinha.|Abrir a lojinha na porta|4|renda6 fama4 eu20|Tem rapadura, renda e um mel sem rótulo que ninguém divide.
Dorme em qualquer lugar e acorda às quatro, sem relógio|Já dormiu num carrossel que transportava.|Diz que cada travesseiro tem uma cidade.|Sente falta do barulho do motor quando está em casa.|Quer mais noites em casa.|Trocar para as rotas curtas|2|eu40|A primeira semana foi de insônia. Na segunda, o silêncio passou a ter gosto.
Confere a amarração três vezes|Uma por si, uma pela carga, uma por quem vem atrás.|Já parou no meio do nada por causa de um tilintar.|Perdeu um amigo na estrada. Fala dele quando chove.|Quer que toda a frota tenha freio novo.|Trocar todos de uma vez|8|qual7 fama4 eu18|{n} testou cada um. No último, desceu, pôs a mão no para-choque e ficou ali um tempo.
`,
papo: `
Disse que o país é feito de curvas, e que mapa não tem cheiro.
Contou que um dia levou a mudança de alguém para a casa de quem estava saindo dela.
Acha que toda carga é, no fundo, alguém esperando.
Tem uma playlist de rádio na cabeça, por quilômetro.
Perguntou qual foi a sua mudança mais difícil. Não falava de móveis.
Sabe onde fica o melhor pôr do sol da estrada. Não dá o quilômetro.
`,
sit: `
serra|A serra fechada|Caiu uma barreira. {a} está do outro lado com uma carga de flores para um casamento, amanhã.|Descarregar e passar a pé|fama9|Quarenta pessoas em fila, com lírios. A noiva soube e chorou antes da hora.|Esperar abrir e avisar|fama4 cx-1|A noiva casou com capim-dourado. As flores chegaram para a lua de mel.
roubo_t|O caminhão vazio na beira|Levaram a carga inteira. {b} está bem, a pé, com raiva.|Buscar {b} antes de qualquer coisa|t8 fama3|A carga era de sapatos, só do pé esquerdo. Os direitos vinham no outro caminhão.|Avisar a polícia rodoviária|cx-3 fama3|Acharam numa granja. As galinhas estavam sentadas nas caixas.
elefante_t|A carga que espirra|Um circo quer levar uma elefanta de trezentos quilômetros. Ela se chama Dalva.|Reforçar o piso e ir devagar|cx8 fama6|Pôs a tromba na janela a viagem toda. Cumprimentou nove cidades.|Só se for à noite, com paradas|cx6 fama7|Pararam em três rios. {a} tem medo do dia em que não a verá mais.
peso_t|Dez toneladas de mentira|Um cliente jura que são dez. A balança diz dezoito.|Recusar|fama4 qual3|Outra firma aceitou. O eixo dela ficou na ponte.|Levar em duas viagens e cobrar as duas|cx6 fama2|O cliente reclamou, pagou e passou a contar direito.
bebe_t|O choro no baú|No meio de uma mudança, ouviram um choro: um gato no guarda-roupa. A família já foi, de avião.|Levar o gato na cabine|fama8|Dois mil quilômetros no colo. O gato não quis descer.|Mandar notícias a cada parada|fama6 t3|"Almoçou sardinha. Está bem." As crianças leram em voz alta.
piano_t>piano_t2:5|O piano do galpão|O dono do piano guardado há anos parou de pagar. Os telefones não atendem.|Continuar guardando|fama4 t3|{b} afinou por conta própria. Às seis, o galpão tem música.|Procurar o dono|fama6 cx-1|Tinha morrido. A filha mora longe e não sabia do piano.
<piano_t2|A filha do piano|Uma moça veio de longe ver o piano. Passou a mão, sentou e não tocou.|Deixar que ela fique com o galpão até a noite|fama7 t3|Tocou às dez, uma só música. A dele. Os caminhões saíram mais tarde.|Levar o piano até a casa dela, sem cobrar|fama9 cx-3|Foram quatro dias. {b} seguiu na caçamba, segurando.
greve_t|Os motores calados|Os motoristas do país pararam. Os seus olham para você.|Parar junto|t12 cx-9 fama4|Doze dias de fogueira e feijão. Conquistaram metade.|Pedir que rodem|cx6 t-12|{a} deixou a chave na mesa, devagar. Voltou depois. A chave ainda está lá.
sono_t|O acidente que quase|{c} acordou no acostamento, com o caminhão parado a um palmo do nada.|Mudar todos os horários|t9 qual5 cx-5|Os prazos ficaram maiores. A mesa do jantar, também.|Uma semana em casa, já|t7 fama2|Voltou com um desenho do filho no painel: um caminhão dormindo.
atraso_t|O prazo impossível|Uma fábrica oferece o triplo por mil e quinhentos quilômetros em vinte horas.|Pôr dois motoristas revezando|cx9 qual1|Chegaram em vinte e uma. Pagaram assim mesmo.|Dizer que não existe estrada assim|fama6 t5|Três firmas aceitaram. Uma chegou. O gerente da fábrica pediu desculpas às outras duas.
contrab|A caixa a mais|Na carga há uma caixa que ninguém declarou. Tem furinhos.|Abrir com a polícia|fama6 qual1|Trezentos passarinhos. Soltaram ali mesmo. O pátio escureceu e depois cantou.|Devolver ao cliente|t-3 fama-1|O cliente sumiu com a caixa. {b} anotou a placa e não quis ficar em paz.
ponte_t|A ponte do Rio Manso|A ponte de madeira não aguenta mais o caminhão. Do outro lado há uma vila esperando cimento.|Levar de balsa, aos poucos|fama8 cx-1|Onze travessias. Com o cimento, fizeram uma ponte.|Doar o frete para a ponte nova|fama9 cx-4|Na inauguração, o primeiro a passar foi {a}, buzinando a ópera.
mudanca_f|A mudança de madrugada|Uma mulher liga: precisa sair de casa com os filhos hoje, antes que ele volte.|Ir agora, sem cobrar|fama9 t6|Quarenta minutos. Até o berço. {c} não disse uma palavra até o amanhecer.|Mandar dois caminhões e chamar a polícia|fama8 cx-1|Ele chegou cedo. Havia seis motoristas na calçada, de braços cruzados.
fiscal_t|A barreira dos três dias|Um fiscal segura a carga e insinua que há jeito.|Esperar com a papelada certa|fama5 cx-2|No terceiro dia, o chefe dele passou. Pediu desculpas em voz alta.|Chamar o jornal|fama8|O fiscal apareceu na página cinco, de perfil.
satelite|O caminhão vigiado|Oferecem um aparelho que mostra onde cada caminhão está, sempre.|Aceitar, com regras claras|qual5 perda-3|Só olham quando precisam. {a} acena para o céu.|Só para emergência|qual3 t4|Usaram uma vez. Valeu por todas.
enchente_t|A cidade ilhada|Uma cidade está debaixo d'água. Precisam de tudo, e ninguém chega.|Mandar a frota inteira|fama12 cx-7|Entraram por onde só passa trator. Voltaram com barro até o teto e sem fala.|Mandar um, com o melhor motorista|fama8 cx-2|Fez seis viagens. Na última, trouxe uma família e um cachorro.
aposenta_t@2|A última viagem|Um motorista antigo quer se aposentar. Pede para escolher a rota.|Deixar ir com um aprendiz|t7 fama4|Foram pelo caminho mais longo. Voltaram dois motoristas.|Escoltar a chegada|t9 fama5|Quinze caminhões buzinando na entrada da cidade. Ele deu seta.
rival_t@1|O preço do outro|Uma firma grande cobra metade. Os motoristas dela não dormem.|Mostrar aos clientes o que há no preço|fama6 mov1|Metade ficou. A outra metade voltou depois do primeiro tombo.|Cortar o que der|cx-4 mov4 t-3|Cortaram o café. Devolveram o café no dia seguinte.
noivo_t|O casamento na estrada|{b} se apaixonou por alguém de um posto a oitocentos quilômetros.|Dar a rota de lá toda semana|t7 fama3|Casaram no posto. Os convidados chegaram abastecidos.|Oferecer trabalho aos dois|t6 qual2|Agora a voz do rádio é a dela. Ninguém mais se perde.
carga_viva|As mil galinhas|A porta abriu. Mil galinhas estão passeando na rodovia.|Chamar a vila inteira|fama6|Recuperaram novecentas e doze. A vila comeu ovos por meses, sem saber de nada.|Avisar os carros e pegar uma a uma|t3 fama4|Terminaram à noite. {a} distingue galinha pelo olhar agora.
trem|A linha de trem|Vão reabrir a ferrovia. Leva dez vezes mais, por um terço.|Fazer a última parte do caminho|cx3 renda6|O trem chega até a cidade. Até a porta, só caminhão.|Torcer para atrasar|mov2 t1|Atrasou onze anos, o que é pontual.
museu_t@3|O osso|O museu quer transportar um osso de dinossauro. Um só. Do tamanho de um sofá.|Fazer uma cama de areia|cx7 fama7|A trinta por hora, com batedores. As crianças correram atrás.|Levar em segredo, à noite|cx6 qual3|Só um frentista perguntou. "Um osso." Ele abasteceu em silêncio.
compra_t@4|A proposta com helicóptero|Um grupo grande quer comprar tudo. O dono desceu de helicóptero no pátio e derrubou o varal.|Recusar|t8 fama5|Ele ajudou a recolher as meias, sem jeito.|Vender metade|cx22 t-4|Os caminhões ganharam números. {a} continua chamando pelo nome.
carta_t@5|A carta atrás do banco|Ao reformar o Paciência, acharam uma carta de um motorista antigo para a mulher. Nunca foi enviada.|Entregar|fama9|Ela tem oitenta e dois anos. Leu de pé. "Eu sabia que ele tinha escrito."|Deixar onde estava|t4|Taparam de novo, com cuidado. O caminhão a leva todos os dias.
sucessora_t@6|A primeira cabine|A filha de um motorista cresceu nas cabines do seu pátio. Hoje tirou a carteira de caminhão.|Dar a rota do pai|t7 fama6|Ele foi do lado, nos primeiros dias. Calado, o que lhe custou muito.|Dar uma rota só dela|fama5 mov2|Voltou com uma muda para o bosque e o banco ajustado.
sorvete_t@1|A carga de sorvete|O refrigerador pifou com três toneladas de sorvete e trinta e nove graus.|Parar na primeira escola|fama9 cx-3|Quinhentas crianças. O seguro pediu fotos. Mandaram todas.|Correr até um frigorífico|cx-1 fama2|Chegou metade. A outra metade virou uma mancha rosa que os cachorros ainda visitam.
`
}));
