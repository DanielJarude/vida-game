/** VIDA 74 · Clínica de fisioterapia: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('clinica_fisio', {
lugares: `
macas|Macas|maca maca espelho +maca +luz +raiox +radio
salao|Salão de exercícios|esteirar bolas espelho +barras +halteres +corrida +bandeira
piscina|Piscina|piscina banco relogio +barras +plantas +luz
recepcao|Recepção|balcao cadeiras quadro +sofa +computador +planta +balanca
fora|Pela cidade|arvore banco poste +bicicleta +carro +corrida +canteiro
`,
papeis: ["tratamento", "recepção", "exercícios"],
treino: "Coluna|Joelho|Mão|Crianças|Atletas|Idosos|Água|Respiração|Pilates|Massagem|Ouvir a dor|Motivar",
obras: `
macas|As macas|largas||Trocar por macas que sobem|8|Dona Ester não precisa mais de impulso.|qual4 fama3
macas|As macas|biombo|largas|Fechar com paredes, e não com cortina|7|A cortina sabia da vida de todos.|qual3 fama3
macas|As mãos|calor||Comprar mantas de calor|3|Três minutos depois, até os ombros confessam.|qual3
macas|As mãos|choque|calor|Comprar aparelhos de corrente|8|Um músculo que dormia há um ano disse "oi".|qual4 mov2
salao|O salão|barras||Pôr barras ao longo da parede|3|É o corredor mais corajoso da cidade.|qual3 fama2
salao|O salão|pilates|barras|Montar aparelhos de pilates|13|Parecem de tortura. Voltam sorrindo, e mais compridos.|renda8 mov4
salao|O salão|vista|barras|Abrir uma janela na frente da esteira|6|Andavam olhando a parede. Agora chegam à praça.|fama5 mov2
salao|Os equipamentos|escada||Fazer uma escadinha de madeira|2|São quatro degraus. Alguns levam três meses para chegar lá em cima.|qual4 fama3
salao|Os equipamentos|jogo|escada|Pôr jogos que mexem o corpo|5|Seu Abel derruba pinos imaginários e reclama do juiz.|mov4 fama3
piscina|A piscina|morna||Construir uma piscina morna|26|Quem não anda, anda.|renda9 qual4 mov3
piscina|A piscina|rampa|morna|Fazer uma rampa para a água|8|Entram de cadeira de rodas e saem de dentro dela.|fama8 qual2
piscina|A piscina|teto|morna|Pôr um teto de vidro|12|Boiam olhando a chuva, que não chega.|fama5 mov3
piscina|O vestiário|barra||Pôr barras e bancos no vestiário|3|Vestir-se sem ajuda foi o primeiro objetivo alcançado de muita gente.|fama6 qual1
recepcao|A recepção|cadeira||Trocar os sofás baixos|3|Era irônico: ninguém conseguia levantar.|fama4 qual1
recepcao|A recepção|quadro|cadeira|Fazer um quadro de conquistas|1|"Amarrei o tênis." "Peguei minha neta no colo."|fama8
recepcao|A agenda|casa||Atender em casa|3|{a} transforma vassouras em aparelhos.|renda5 fama5
recepcao|A agenda|cedo|casa|Abrir às seis|2|Os que não dormem de dor chegam primeiro.|mov5
recepcao|A agenda|plano|casa|Fazer um plano para depois da alta|2|Continuam vindo. Agora, por gosto.|renda6 mov3
fora|A rua|grupo||Fazer um grupo de caminhada|1|A turma tem nome: Tartarugas. Já ultrapassaram um carro. Parado.|fama6 mov3
fora|A rua|praca|grupo|Pôr aparelhos na praça|7|Às sete, estão todos ocupados. Às oito, todos conversando sentados neles.|fama8
fora|O esporte|time||Cuidar de um time da cidade|3|O banco de reservas diminuiu. O do bar, também.|mov5 fama4
fora|O esporte|corrida|time|Montar um laboratório de corrida|12|Filmaram a pisada. {c} descobriu que corre fugindo.|renda7 qual3
fora|As empresas|costas||Visitar escritórios e fábricas|2|Levantaram trezentas telas e trocaram noventa cadeiras.|cx4 mov4
fora|As empresas|costura|costas|Criar pausas para quem costura|1|Dez minutos por turno. As filas da clínica diminuíram, e foi de propósito.|fama8
fora|A escola|mochila||Pesar as mochilas nas escolas|1|Uma tinha onze quilos: livros, uma pedra e um segredo.|fama7
`,
ano: {
macas: ["Nas macas", `
Descobrir a história de cada dor|A das costas era de um sofá herdado. Herdaram outro.|qual4 fama2
Tratar um violinista|O dedo voltou antes do concerto. No bis, acenou com ele.|cx4 fama5
Atender um bebê que não virava a cabeça|Virou para ver o gato. Desde então, não perde nada.|fama8
Fazer massagem nos carteiros|Dez quilos de cartas em cada ombro, há vinte anos.|fama6
Curar o soluço de um tenor|Durava desde terça. A ópera terminou em pé.|fama5 cx2
Ensinar uma mãe a carregar sem se quebrar|Passou para as outras na porta da creche.|fama6
Tratar um ombro congelado|Cinco meses. Ela penteou o cabelo e ficou no espelho um tempo.|fama7 qual2
Convidar um massagista japonês|Ele apertou um dedo do pé e o joelho agradeceu.|qual4 cx-1
Refazer a avaliação de todos|Dois já tinham sarado e não contavam, por gosto da conversa.|qual4 fama2
Trabalhar sem falar, só com as mãos|Ouviram o que os músculos diziam. Muita política.|qual4
Tratar um guitarrista e um goleiro na mesma hora|Trocaram as dores e os telefones.|cx3 fama3
Fazer fita colorida nos joelhos|Todos do bairro querem, até quem não tem joelho ruim.|mov4
Cuidar da cicatriz de um bombeiro|Disse que ali não sentia nada. Na nona sessão, sentiu calor.|fama7
Ouvir estalos com um grupo de estudantes|Os estudantes também estalam.|qual2 t2
Atender uma bailarina de setenta anos|Fez um plié. A sala inteira ficou mais alta.|fama7
Deitar cada um da equipe na maca|{b} dormiu antes do "relaxe".|t7
`],
salao: ["No salão", `
Fazer uma olimpíada dos joelhos operados|A final foi levantar de uma cadeira. Aplaudiram de pé, quem podia.|fama7 mov2
Pôr música de cada década por dia|Os anos trinta fizeram mais força que os oitenta.|fama5 mov1
Contar os passos de quem não andava|Quatro. No outro dia, sete. Depois pararam de contar.|fama9
Dançar com quem teve derrame|O lado esquerdo lembrou do bolero.|fama9
Subir a escadinha em fila|Lá em cima há um sino. A cidade já conhece o som.|fama7
Fazer aula de pilates para grávidas|Oito barrigas, uma bola e uma discussão sobre nomes.|cx4 fama3
Treinar quedas com colchões|Cair é uma arte. Levantar, também. Treinaram as duas.|qual4 fama3
Fazer um circuito com objetos de casa|Uma lata de tomate, uma vassoura, um cabo de guerra contra o sofá.|fama5 qual1
Marcar o recorde do Seu Abel|Doze pinos imaginários. O décimo terceiro foi contestado.|fama4 mov1
Fazer aula para quem fica sentado o dia inteiro|Descobriram o quadril. Estava lá.|mov5
Trazer um professor de tango|As próteses rangeram no ritmo.|fama6 cx1
Montar um muro de escalada baixinho|Tem um metro e meio. A vista é de quem conseguiu.|fama5 mov2 cx-1
Respirar juntos por dez minutos|Quarenta pulmões e um ronco.|fama4 qual2
Usar bolas gigantes com as crianças|Uma delas atravessou a porta, com a criança.|fama5
Treinar equilíbrio com um copo d'água|Molharam-se todos. Melhoraram todos.|qual3 fama2
Convidar os antigos pacientes para mostrar|Um veio de bicicleta. Entrou com ela, para não haver dúvida.|fama8
`],
piscina: ["Na piscina", `
Fazer hidroginástica com polca|A água saiu mais do que as pessoas.|cx4 fama3
Pôr na água quem não sentia as pernas|Disse: "está quente". Todos pararam.|fama10
Ensinar a boiar|É a aula mais difícil: não fazer nada.|fama5 qual2
Fazer uma noite só com velas na borda|Ninguém falou. A água fez os comentários.|cx4 fama4
Dar aula para bebês e avós juntos|Os dois grupos usam touca e cantam sem vergonha.|fama6 mov2
Treinar um nadador que perdeu um braço|Bateu o recorde dele com os dois. Chorou de óculos.|fama10
Fazer um campeonato de barquinhos de sopro|É exercício para o pulmão. Ninguém avisou.|fama5 qual1
Trocar a água inteira e procurar anéis|Acharam quatro alianças e um dente.|qual2 fama2
Fazer um parto-ensaio com um grupo de casais|Os maridos respiraram demais. Um precisou sair.|cx3 fama4
Pôr música debaixo d'água|Só ouve quem mergulha. As orelhas ficaram famosas.|fama6 mov2
Deixar um cachorro com quadril ruim usar|Nadou como um lorde. Balançou-se em todo mundo.|fama6
Aula de coragem para quem quase se afogou|Primeiro os pés. No verão, o corpo inteiro.|fama8
Fazer uma coreografia com oito senhoras|Apresentaram-se com flores na touca. Pediram bis e uma toalha.|fama7
Usar a piscina em meia hora de silêncio|Os ombros da cidade baixaram três dedos.|mov3 qual2
Curar dor de coluna de um mergulhador|Ele preferia mais fundo. A piscina fez o possível.|cx3
Ensinar a cair na água sem susto|Caíram nove vezes, rindo na décima.|fama5
`],
recepcao: ["Na recepção", `
Ligar para quem parou no meio|A dor tinha ido. A preguiça tinha vindo. Voltaram os dois, paciente e preguiça.|mov4
Dar uma medalha a cada alta|É de papelão e muita gente emoldura.|fama8
Explicar o que é cada músculo|Desenharam num colega, com caneta. A caneta era permanente.|fama4 qual1
Atender um ônibus de peregrinos|Setenta pés, duzentos e tantos calos, uma promessa cumprida.|fama7
Fazer um café da manhã dos operados do quadril|Dançaram. Os médicos fingiram não ver.|fama6 mov1
Trocar bengalas gastas por novas|Um senhor pintou a dele de dragão. Bate com mais autoridade.|fama6
Emprestar muletas e cadeiras|Voltam limpas, às vezes com balões.|fama7
Fazer amizade com os ortopedistas|Mandam pacientes e perguntas. As perguntas são melhores.|mov5 qual1
Medir a altura de todos no começo e no fim|Dona Nair ganhou dois centímetros e uma postura de rainha.|fama5
Ouvir a sala de espera|Trocavam exercícios entre si. Alguns, inventados. Corrigiram com jeito.|qual3 fama2
Dar desconto a quem trouxer a sogra|Vieram muitas sogras. Todas com razão sobre as costas.|mov5
Fazer uma parede com radiografias|As crianças acham que são fantasmas. Os fantasmas têm parafusos.|fama4
Atender trabalhadores rurais no domingo|Chegaram de caminhão, com espinhas de árvore velha.|fama8 cx-1
Escrever os exercícios em desenhos|O bonequinho de {c} parece aflito, mas faz certo.|qual4 fama2
Marcar as consultas de um casal no mesmo horário|Brigam pela maca da janela.|mov3 fama2
Fazer uma festa para cem dias sem dor|Alguém dançou demais. Recomeçaram do um, felizes.|fama5
`],
fora: ["Pela cidade", `
Correr a prova da cidade com os pacientes|O último chegou de andador. Ainda havia faixa. Seguraram a faixa.|fama10
Subir o morro com quem reaprendeu a andar|Lá em cima, ninguém quis sentar.|fama8
Cuidar dos trabalhadores da feira|Ensinaram a levantar caixotes. O tomate agradeceu.|fama7
Alongar uma orquestra antes do ensaio|O contrabaixista reencontrou o pescoço.|cx4 fama4
Tratar os romeiros na estrada|Massagem em trezentas panturrilhas e uma mula.|fama8
Acompanhar um time numa viagem|O goleiro dormiu no ombro de {a}. O ombro precisou de gelo.|cx5 fama3
Fazer aula na praça às sete|Um pombo aprendeu o alongamento da coxa.|fama6 mov2
Levar cadeirantes à praia|A areia não ajuda. Doze pessoas ajudaram.|fama10
Ensinar postura às costureiras|"Queixo para dentro, sonho para fora", inventou uma.|fama6
Visitar o quartel|Os soldados não sabiam tocar os próprios pés. Nem o sargento.|cx4 fama2
Fazer ginástica no asilo|Uma senhora de noventa e seis fez a ponte. Ninguém pediu.|fama7
Ensinar estivadores a carregar|Um deles carregou {c} no fim, para demonstrar.|fama5
Ajudar numa corrida de cegos|Correram com uma fita entre os dois. {b} foi quem cansou.|fama9
Dar uma aula na escola sobre a coluna|Fizeram uma com carretéis. Uma tinha escoliose e carisma.|fama6
Montar uma barraca de massagem na festa junina|A fila da massagem passou a do quentão.|cx5 fama3
Refazer o caminho do primeiro passeio de um paciente|Da cama à padaria: noventa e quatro passos, seis meses.|fama8
`]
},
tarefas: `
Pedir que {n} trate o caso que não melhora|Trocou o travesseiro. Só isso.|qual4 fama3
Pedir que {n} anime quem quer desistir|Fizeram "só mais um" durante quarenta minutos.|fama6
Pedir que {n} invente um exercício novo|Usa uma toalha e certa falta de vergonha.|qual3 fama2
Pedir que {n} cuide do jogador machucado|O jogador queria voltar em três dias. Voltou em trinta, e jogou dez anos.|qual4 cx3
Pedir que {n} organize a sala|As bolas ficaram num canto. Fugiram à noite.|qual2
Pedir que {n} ensine a turma da água|A turma aprendeu. {n} engoliu metade da piscina.|mov3 hab2
Pedir que {n} fale com o médico que receitou repouso|Entraram em acordo: repouso, andando.|qual4
Pedir que {n} faça visitas nas casas|Achou onze tapetes assassinos e os enrolou.|fama6
Pedir que {n} meça o progresso de cada um|Um pontinho por semana. De longe, parece uma montanha.|qual4
Pedir que {n} conquiste o paciente ranzinza|Reclama agora com os braços acima da cabeça. Não conseguia.|fama6
Pedir que {n} monte a turma da manhã|São nove senhoras e um rapaz que se enganou de sala e ficou.|mov4
Pedir que {n} grave os exercícios|A voz é tão calma que um paciente dorme no terceiro.|fama4 mov1
Pedir que {n} atenda a criança que não para|Fizeram a sessão correndo. Contou como sessão.|fama5
Pedir que {n} massageie o prefeito|Estava duro no lado esquerdo e no direito.|cx3 fama2
Pedir que {n} conserte a escadinha|O sino toca agora com vontade própria.|qual1 fama3
Pedir que {n} estude o joelho|Sabe tudo. Sonha com meniscos.|hab2 qual3
Pedir que {n} fique com quem tem mais medo de cair|Caíram juntos num colchão, de propósito. O medo ficou no chão.|fama7
Pedir que {n} negocie com o plano de saúde|Dez sessões viraram vinte. Usou a palavra "fêmur" como arma.|cx4 mov2
Pedir que {n} alongue a equipe|Ouviram-se seis colunas e um riso.|t6
Pedir que {n} acompanhe a primeira saída à rua|Foram até o sorvete. O sorvete era o plano desde março.|fama8
`,
personas: `
Encontra a dor com um dedo|"É aqui." Ninguém disse nada, e é ali.|Tem as mãos quentes até em julho.|Aprendeu com a avó, que benzia e estalava.|Quer fazer um curso longe, com um mestre.|Pagar o curso e a passagem|7|qual6 hab6 eu18|O mestre examinou as mãos de {n} e disse: "não estrague". Ensinou só metade.
Não deixa ninguém desistir|Conta até dez e o dez nunca chega.|Fala com joelhos no diminutivo.|Já carregou um paciente nas costas para que visse o que faltava.|Quer montar uma corrida para reabilitados.|Organizar a corrida|4|fama11 mov2 eu22|Cento e sete largaram. Cento e sete chegaram. O tempo não foi anotado.
Já esteve do outro lado|Quebrou as duas pernas na juventude. Conhece o teto do hospital.|Sabe a hora exata em que se pensa em parar.|Mostra a cicatriz a quem precisa vê-la.|Quer atender quem acabou de sofrer acidente, ainda no hospital.|Fazer o acordo com o hospital|3|fama9 mov3 eu20|Entra no quarto andando. É a primeira coisa que mostra.
Transforma tudo em brincadeira|Um derrame virou jogo de boliche. A mão voltou no terceiro strike.|Tem apitos, narizes e um pandeiro.|Os adultos fingem que não gostam.|Quer uma sala só para crianças.|Montar a sala|6|mov5 fama6 eu22|Tem uma ponte de corda a trinta centímetros do chão. Embaixo, jacarés de feltro.
Conhece cada músculo pelo nome e sobrenome|Chama o trapézio de "senhor".|Lê anatomia no ônibus. Assentos vagos ao redor.|Desenha os pacientes por dentro.|Quer escrever um manual simples.|Imprimir o manual|3|qual4 fama6 eu18|"Seu corpo, essa casa velha." O capítulo da coluna chama-se "a escada".
Faz a água obedecer|Dá aula de dentro da piscina. Tem dedos de uva-passa.|Ensina a boiar segurando só a nuca, com dois dedos.|Tinha medo de água até os trinta.|Quer turmas à noite, na piscina.|Abrir à noite|3|renda5 mov3 eu20|Um vigia, duas enfermeiras e um padeiro boiam às dez, em fila, como lontras.
`,
papo: `
Disse que o corpo perdoa quase tudo, mas anota.
Contou que alguém chorou quando conseguiu coçar as próprias costas.
Acha que os ombros são a parte mais mentirosa da gente. Ficam lá em cima fingindo.
Mandou você sentar direito. De longe. Sem olhar.
Perguntou onde dói quando não dói em lugar nenhum.
Diz que reconhece os pacientes pela sombra andando na calçada.
`,
sit: `
bailarina|A estreia é sexta|Uma bailarina torceu o pé. A estreia é na sexta. A substituta ensaia no corredor.|Dizer a verdade: não dá|qual5 fama5|Chorou, foi à estreia de muletas e aplaudiu a outra. Dança até hoje.|Tentar tudo|cx3 fama4 qual-1|Dançou. Lindamente. Depois, foram seis meses de maca.
atestado|O atestado de mentira|Um homem quer um laudo de dor que não tem, para faltar um mês.|Recusar e perguntar do que está cansado|qual4 fama5|De tudo. Saiu com um exercício, um telefone e dois dias verdadeiros.|Recusar, só|qual3|Voltou de fato com dor nas costas. O destino tem humor.
corredor_f>corredor_f2:3|O rapaz da moto|Um rapaz de dezenove anos, moto, uma perna a menos. Não olha para ninguém.|Falar de moto|fama7|No décimo dia, corrigiu um erro sobre carburadores. Era uma conversa.|Mostrar as próteses de corrida|fama6 qual1|Jogou uma longe. Depois foi buscar, pulando, e não caiu.
<corredor_f2|A linha de chegada|O rapaz da moto corre amanhã numa prova nacional. Quer que alguém daqui amarre o tênis dele. O único.|Ir todos|fama11 t7|Chegou em quarto. Tirou o tênis e deu para {a}. Está no quadro.|Mandar {a}|fama9 t4|{a} deu um nó que não solta. Ele deixou assim, para sempre.
coluna_c|A dona das caixas|Uma faxineira de cinquenta anos carrega o prédio nas costas. Não pode parar de trabalhar.|Ir ao prédio e mudar o trabalho|fama9|Um carrinho, um gancho e uma conversa com o síndico. A dor pediu demissão.|Tratar de graça, à noite|fama7 cx-1|Dormia na maca. Deixavam mais dez minutos.
osteo|O milagreiro|Um homem estala pescoços na feira e tem fila maior que a sua.|Convidá-lo para uma conversa séria|fama5 qual2|Estudou dois anos. Hoje trabalha aqui e pergunta antes de estalar.|Alertar os pacientes|qual3 fama3|Um deles já não conseguia virar para ouvir o alerta.
piscina_v|A água verde|A piscina amanheceu verde. Há doze toucas esperando.|Fazer a aula no salão, com cadeiras e baldes|fama5 t2|Os baldes venceram. Molharam-se mais.|Fechar e tratar|cx-3 qual4|Era uma folha no filtro. Uma. Está emoldurada.
time_f|O craque que quer voltar|O craque do time tem dor e uma final. O presidente do clube está na sala.|Não liberar|qual6 fama4|Perderam por um. O craque joga há mais oito anos por causa daquele um.|Deixar ele decidir, com tudo explicado|fama3 cx4|Jogou vinte minutos, fez o gol, saiu carregado. Não se arrepende. {a}, sim.
mao_f|A mão do relojoeiro|Um relojoeiro não consegue mais segurar a pinça.|Treinar com parafusos cada vez menores|fama8 qual3|No último dia, consertou o relógio da recepção. Atrasava desde sempre.|Adaptar as ferramentas dele|fama8|O marceneiro fez cabos grossos. Os relógios não notaram a diferença.
bebe_f|O bebê que não firma|Um bebê de dez meses não senta. A família foi a cinco lugares.|Trabalhar todos os dias, no chão|fama10 cx-1|Sentou num domingo, na cozinha, sem avisar. Mandaram um vídeo de quatro segundos.|Ensinar a família inteira|fama9|O irmão de cinco anos é o melhor fisioterapeuta da casa.
velho_f|Seu Abel caiu|Seu Abel, campeão de pinos imaginários, caiu no banheiro. Não quer voltar.|Levar os pinos até a casa dele|fama9|Pinos de verdade, no corredor. O gato fez dois strikes.|Pôr barras em todo o banheiro dele|fama8 cx-1|Voltou em um mês. Trouxe uma reclamação sobre a cor das barras.
equipamento|O aparelho milagroso|Um vendedor oferece um aparelho que "substitui três profissionais".|Testar um mês|qual2 cx-1|Substituiu uma planta. Está no canto dela.|Investir em gente|t8 qual3 cx-4|Contrataram duas mãos novas. Vieram com uma pessoa ótima.
dor_f|A dor sem lugar|Uma mulher sente dor no braço que não tem mais.|Trabalhar com o espelho|fama9 qual4|No espelho, abriu a mão que faltava. Soltou o que segurava há dois anos.|Mandar para a psicologia também|qual4 fama4|Os dois consultórios se falam às segundas. A dor não gosta disso.
greve_f|As mãos de {b}|{b} trata tendinites e está com uma.|Quatro semanas de folga e tratamento|t10 cx-2|Foi o pior paciente do ano. Obedeceu na terceira semana.|Mudar para as aulas em grupo|t6 mov2|Descobriu que manda bem com a voz.
tubarao|O surfista|Um surfista voltou do mar com uma mordida e um sorriso.|Tratar na piscina|cx3 fama6|Levou a prancha. A turma da polca aprendeu a remar.|Tratar na praia|fama7 qual1|{c} ficou na areia, olhando muito para a água.
orquestra|A greve dos cotovelos|A orquestra inteira está com dor. Vão tocar uma ópera de cinco horas.|Pausas e alongamento no intervalo|fama7 cx4|O público copiou. Um teatro inteiro girando os ombros.|Tratar os violinos primeiro|cx5 qual2|As violas ficaram ofendidas, como de costume.
centen_f@1|Os cem anos de Dona Nair|Dona Nair faz cem anos e quer descer a escada da igreja sem corrimão.|Treinar com ela|fama10|Desceu devagar, de vermelho. No fim, fez uma reverência.|Ir ao lado, sem tocar|fama9 t3|As mãos de {a} ficaram a um dedo dela, a escada inteira. Ela percebeu e não disse.
plano_f@2|Dez sessões|O plano de saúde corta tudo em dez sessões, qualquer que seja a perna.|Continuar e brigar depois|fama8 cx-4|Ganharam na justiça em um ano. A perna já dançava.|Ensinar tudo para casa em dez|qual4 fama4|Fizeram um caderno. O cachorro da família aparece em todos os desenhos.
prova_f@2|A prótese impressa|Um estudante fez em casa uma mão de plástico para um menino. Precisa de ajuda.|Trabalhar juntos|fama10 qual3|Tem dedos de super-herói. O menino cumprimenta todo mundo, duas vezes.|Emprestar a sala e o equipamento|fama8|Já são trinta mãos. A parede de moldes acena.
medalha_f@4|O telefonema da delegação|Convidam {c} para cuidar dos atletas nos Jogos. Dois meses fora.|Deixar ir|fama9 t8|Voltou com um crachá, uma tosse e uma medalha emprestada, por um dia, para a escadinha.|Pedir que indique alguém|t-4 mov2|{c} indicou, sorriu pouco e assistiu a todas as provas sem falar.
rede_f2@4|A academia de vidro|Uma rede oferece uma sala enorme, com espelhos e sem piscina.|Ficar onde estão|fama5 t5|As lontras das dez votaram. Foi unânime e molhado.|Abrir uma segunda unidade lá|cx-8 mov7 renda5|Tem bons espelhos. Os pacientes preferem os de cá, que mentem menos.
livro_f@5|O quadro cheio|O quadro de conquistas não tem mais espaço. A primeira linha diz: "levantei".|Emoldurar e começar outro|fama7 t5|A primeira linha do novo é da mesma pessoa: "dancei no meu casamento".|Pintar na parede de fora|fama10|A rua lê enquanto espera o ônibus. Alguém sempre alonga o pescoço.
filho_f@6|A mochila de onze quilos|O menino da mochila pesada, com a pedra dentro, veio estagiar aqui.|Perguntar da pedra|fama6 t4|Era do quintal da casa antiga. Mudou-se dez vezes com ela. Está na estante.|Dar a turma das crianças|fama7 mov2|A primeira coisa que faz é pesar as mochilas.
neve_f@1|A cirurgia de Dona Ester|Dona Ester vai operar o quadril e está apavorada. Tem oitenta e um.|Treinar antes da cirurgia|qual5 fama5|Levantou no mesmo dia. O cirurgião perguntou o que vocês tinham feito.|Estar lá quando acordar|fama8|A primeira coisa que ouviu foi: "queixo para dentro".
casal_f@3|A maca da janela|O casal que brigava pela maca da janela: ele morreu. Ela pediu a outra maca.|Dar a dela, e deixar a da janela vazia nas quintas|fama8|Na sexta semana, sentou na da janela. "Ele tinha razão, é melhor."|Pôr uma planta na janela|fama6 t2|Ela rega. É o exercício do ombro direito.
chuva_f@1|A equipe na enchente|A rua alagou. Há cinco pacientes que não podem andar, em cinco casas.|Buscar cada um nos braços|fama11 t5|Aplicaram tudo o que ensinam sobre levantar peso. Funcionou. As costas confirmam.|Emprestar macas e gente aos bombeiros|fama8|As macas voltaram com lama, e uma com um bilhete: "esta aqui é boa".
`
}));
