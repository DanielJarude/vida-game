/** VIDA 74 · Banco: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('banco', {
lugares: `
agencia|A agência|guiche recepcao banco +caixaeletronico +vaso +luz +cafeteira
cofre|O cofre|cofre caixas balanca +cofre +luz +camera
credito|A mesa de crédito|mesao escrivaninha arquivo +computador +cadeiras +planta +luz
central|A central|servidor computador tela +servidor +antena +globo +luz
rua|O banco na rua|fora fachada onibus barraca +arvore +bicicleta +palco +casinha
`,
papeis: ["agências", "crédito", "segurança e tecnologia"],
treino: "Análise de crédito|Atendimento|Prevenção a golpes|Contas claras|Risco|Investimentos|Falar com quem deve|Leis do banco|Dados|Caixa|Pequenos negócios|Ética",
obras: `
agencia|O atendimento|cadeira||Pôr cadeiras e tirar as grades|4|As pessoas pararam de falar curvadas.|fama9 mov2
agencia|O atendimento|fila|cadeira|Acabar com a fila|5|Seu Honório vinha pela fila. Deram-lhe um banco e o jornal.|mov6 fama4
agencia|O atendimento|velhos|fila|Ter um horário só para os mais velhos|2|Das nove às dez ninguém corre. Há quem finja ter setenta.|fama10
agencia|As contas|simples||Escrever o extrato em português|2|"Tarifa CX-9" virou "cobramos isto porque sim". Então deixaram de cobrar.|fama10 qual4
agencia|As contas|zero|simples|Criar uma conta sem tarifa|9|Abriram quarenta mil. Uma delas em nome de um cachorro, por confusão e afeto.|mov9 fama6
cofre|O cofre|porta||Trocar a porta do cofre|11|Pesa onze toneladas e fecha com um suspiro.|qual6
cofre|O cofre|caixas2|porta|Alugar caixas de segurança|7|Numa delas há só uma folha seca. Pagam em dia.|renda8
cofre|O cofre|joia|porta|Emprestar sobre joias, com juro baixo|8|A aliança de Dona Rute já veio nove vezes e nove vezes voltou.|renda6 fama4
cofre|A segurança|golpe||Montar uma equipe contra golpes|10|Bloquearam um "neto" que pedia dinheiro à avó. A avó não tinha netos.|perda-7 fama6
cofre|A segurança|tarde|golpe|Segurar por uma hora as transferências estranhas|3|Na hora de espera, onze pessoas pensaram melhor.|perda-6 fama5
credito|O crédito|gente||Ouvir a pessoa antes da nota|3|O computador disse não. {a} perguntou por quê e disse sim. Pagaram adiantado.|qual7 fama5
credito|O crédito|micro|gente|Emprestar pouco a quem tem pouco|8|A primeira comprou uma máquina de costura. Agora, a rua inteira tem barra feita.|fama12 renda4
credito|O crédito|teto|gente|Pôr um teto nos próprios juros|13|Os outros banqueiros atravessam a rua quando veem vocês.|fama13 mov5
credito|As dívidas|perdao||Criar uma mesa para quem não consegue pagar|5|Tem lenços, café e uma régua que risca números.|fama11 perda-5
credito|As dívidas|aula|perdao|Ensinar a cuidar do dinheiro|4|Um casal descobriu que os dois escondiam a mesma poupança.|fama8 qual3
credito|Os negócios|padaria|micro|Financiar os negócios do bairro|14|De cada dez pães da cidade, seis têm o dedo do banco. No bom sentido.|renda9 fama6
central|A central|sistema||Trocar o sistema antigo|20|O velho era de um tempo em que ano tinha dois algarismos.|qual8 perda-3
central|A central|dobro|sistema|Ter tudo em dobro, em outra cidade|17|Um raio caiu no primeiro. O segundo nem piscou.|qual8
central|A central|gente2|sistema|Pôr gente para atender o telefone|8|"Alô, é uma pessoa?" "É." "Então não era nada, só queria saber."|fama10 t3
central|Os números|aberto|sistema|Mostrar onde o dinheiro é aplicado|2|As pessoas viram escolas, estradas e uma fábrica de bombas. Tiraram a fábrica.|fama12 qual3
rua|O alcance|onibus||Montar um banco dentro de um ônibus|11|Estaciona na praça às quintas. Sai com menos dinheiro e mais bolo.|mov6 fama6
rua|O alcance|barco|onibus|Pôr um banco num barco|14|Sobe o rio com uma balança, um cofre e um gerente que enjoa.|fama10 mov4
rua|O alcance|fora|onibus|Abrir em outros países|23|A primeira palavra que aprenderam foi "calma".|renda10 mov4
rua|A cidade|poup||Abrir uma poupança para cada criança que nasce|13|Vem com um cofrinho sem fundo falso.|fama13 mov3
rua|A cidade|casa|poup|Financiar casas por trinta anos, com parcela que cabe|23|Uma moça levou o contrato para a maternidade. Queria mostrar.|renda11 fama8
rua|A cidade|predio2|casa|Transformar a sede velha em centro cultural|10|Ensaia-se teatro no cofre. A acústica é cara.|fama10
`,
ano: {
agencia: ["Na agência", `
Trocar o gerente com o caixa por uma semana|O gerente descobriu que as moedas pesam.|t7 qual3
Contar o cofrinho de um menino, moeda por moeda|Deu trinta e um e um botão. Aceitaram o botão.|fama8
Abrir a primeira conta de uma senhora de noventa anos|"Era meu marido que guardava." Assinou devagar, com o nome inteiro.|fama10
Ajudar um cliente a não fazer um empréstimo|Queria um barco. Moram na serra.|fama7 qual4
Atender em língua de sinais|Uma família inteira veio só para conversar.|fama8 qual2
Descobrir para quem a fila anda devagar|Havia uma senha que nunca era chamada. Pediram desculpas à senha e ao dono.|qual5 fama3
Pagar os aposentados antes da hora, num dia de chuva|O banco cheirou a guarda-chuva e gratidão.|fama8
Fazer do hall uma sala de leitura|O vigia recomenda romances. Conforme o rosto.|fama7 t4
Tirar a tarifa mais antipática|Rendia milhões. O contador ficou um minuto olhando a rua.|fama10 cx-2
Receber um homem com uma mala de notas mofadas|Lavaram, secaram, contaram. Era o avô, inteiro.|cx5 fama5
Pôr o espelho longe do caixa|Ninguém gosta de se ver pagando.|mov3 t3
Avisar uma viúva de um dinheiro esquecido|Era para uma viagem. Ela foi, com a foto dele.|fama11
Treinar a dizer "não" sem humilhar|Uma pessoa recusada agradeceu. Voltou em dois anos, aprovada.|qual6 fama4
Consertar a porta giratória|Um senhor estava nela desde as dez, por gosto.|t5
Fazer aniversário de conta|"Quarenta anos conosco." Levaram uma vela. Ele não tinha outra visita.|fama8 t4
Deixar entrar o cachorro do quarteirão|Dorme no tapete do crédito pessoal. Acalma.|t6 fama3
`],
cofre: ["No cofre", `
Contar todo o dinheiro à mão, uma vez|Faltavam dois centavos. Estavam no sapato de {c}.|qual6 t3
Guardar o quadro de um museu durante uma guerra|Dorme em pé, atrás dos lingotes. {b} vai vê-lo na hora do almoço.|fama10
Pegar uma nota falsa feita com talento|O artista foi convidado a desenhar o calendário, da prisão.|perda-4 qual3
Abrir a caixa de quem morreu sem deixar chave|Tinha uma chave.|t4 fama3
Mudar o cofre de lugar|Onze toneladas, quarenta metros, um dia inteiro. Uma formiga foi e voltou.|qual4 t2
Testar o alarme numa madrugada|A polícia chegou em seis minutos; os vizinhos, em dois, com panelas.|qual6 fama3
Achar um túnel antes que ele chegasse|Faltavam três metros. Deixaram um bilhete na parede: "quase".|perda-7 fama5
Emprestar uma máquina de contar moedas às igrejas|O padre soube quem dá botões.|fama6
Transportar ouro num carro de padeiro|Chegou inteiro, com cheiro de brioche.|perda-5 t4
Pesar uma pepita de garimpeiro|Era pirita. Pagaram-lhe o almoço e a passagem.|fama7
Queimar as notas velhas|Um calor de fortuna. Ninguém disse nada por meia hora.|t3 qual2
Trancar uma carta para ser aberta em cinquenta anos|O remetente tem onze anos e um plano.|fama7
Refazer a lista de quem tem a chave|Um dos nomes tinha morrido em 1983.|qual7
Receber a coroa de um clube de carnaval|Está assegurada em nove milhões e é de lata. Mas que lata.|fama6 mov2
Deixar uma turma de escola entrar no cofre|"É só isso?", perguntou uma menina, diante de tudo aquilo.|fama6 t3
Achar um erro de um centavo repetido um milhão de vezes|Devolveram os dez mil. Em centavos, por justiça poética.|fama8 qual4
`],
credito: ["Na mesa de crédito", `
Emprestar a quem todos recusaram|Uma sorveteria no inverno. No verão, pagou tudo.|fama9 renda3
Visitar a padaria antes de emprestar|O garantidor foi o cheiro.|qual6 fama4
Perdoar a dívida de quem perdeu a casa no rio|A chuva levou os papéis de qualquer jeito.|fama12 cx-2
Recusar um cliente rico e ruim|Bateu a porta giratória. Não se bate porta giratória; deu a volta e bateu em si.|qual6 fama5
Trocar quarenta dívidas por uma|O homem saiu respirando pelo nariz, coisa que não fazia desde março.|fama9 qual2
Ler contratos de concorrentes|Na página 60, em letra de formiga, pediam tudo.|fama6 mov4
Financiar um barco de pesca|Pagam em dinheiro e, às sextas, em robalo.|fama8 cx3
Entender por que os pedreiros pagam melhor|Pagam em dia tudo o que apertam com a mão.|qual6
Analisar uma ideia maluca até o fim|Guarda-chuva para bicicleta. Emprestaram. Venta a favor deles.|mov5 fama4
Dar uma segunda chance depois da falência|"Desta vez, contrato um contador." Contratou. Casou com ele, até.|fama8 mov3
Jantar com quem deve|A dívida ficou na soleira, por uma hora, e entrou menor.|fama8 perda-3
Emprestar para um casamento e aconselhar um menor|Cortaram os cisnes. Continuam casados.|fama6 cx2
Juntar três pequenos produtores num só empréstimo|Vigiam-se com carinho e binóculo.|perda-4 fama5
Adivinhar uma crise|{a} viu menos caixas de ovo na rua. Preparou o banco em abril.|qual8 perda-3
Defender um cliente na reunião|"Ele deve. E ele vem todo dia abrir a loja." Votaram a favor.|t5 fama5
Contar ao cliente que ele está sendo enganado|Era a sociedade com o cunhado. Era sempre o cunhado.|fama9
`],
central: ["Na central", `
Apagar a luz do prédio e continuar funcionando|Só a máquina de refrigerante se desesperou.|qual7
Pegar um ladrão de senhas do outro lado do mundo|Ele errou por educação: escreveu "obrigado" no lugar errado.|perda-7 qual3
Fazer um sistema que desconfia por você|Desconfiou do presidente do banco, num sábado, comprando dois violinos.|perda-6 t3
Prever quem vai se apertar, e ligar antes|"Notei que o mês veio curto." Do outro lado, um silêncio de alívio.|fama11 perda-4
Corrigir um saldo de um bilhão que caiu na conta errada|O senhor devolveu em nove minutos. Tinha comprado só um pão.|fama8 qual4
Receber o pagamento do país inteiro no mesmo minuto|Todos os telefones, uma respiração.|qual7
Ensinar o sistema a escrever nomes com til|João voltou a ser João depois de vinte anos.|fama8
Fazer a conta dos segundos perdidos|Tiraram onze telas. São dezessete anos de vida por dia, somando todos.|mov6 fama4
Simular um banco quebrando|Quebrou por um motivo que ninguém tinha escrito. Escreveram.|qual8
Convidar uma turma de matemática|Um rapaz achou um atalho no juro composto. O juro ficou com vergonha.|qual5 mov2
Limpar cadastros|Havia um cliente nascido em 1812. Movimentava a conta.|perda-5 qual4
Fazer funcionar sem internet|No alto da serra, o caderno e o rádio também são banco.|fama8 mov3
Avisar as pessoas quando gastam demais|"São três pizzas nesta semana." "Eu sei", responderam.|fama5 mov3
Trocar de madrugada o coração da rede|{b} segurou os dois cabos por um segundo inteiro.|qual7 t2
Responder à pergunta mais feita|"Quanto eu tenho?" Aumentaram a letra.|fama7 mov4
Achar o dinheiro de quem esqueceu que tinha|Novecentas pessoas atenderam desconfiadas e desligaram ricas.|fama10
`],
rua: ["Na rua", `
Passar um dia na feira com uma maquininha|A do peixe escorrega.|mov6 fama3
Levar o banco a uma aldeia|Recusaram a conta, aceitaram o café e explicaram a floresta.|fama7 qual3
Patrocinar um time que nunca ganhou|Continua sem ganhar. Tem agora uniforme e hino.|fama8
Contar histórias de dinheiro na praça|A do homem que enterrou tudo e esqueceu onde rendeu duas pás.|fama7 mov2
Financiar a volta de uma linha de trem|Voltou apitando, com quarenta aposentados na janela.|fama11 renda3
Plantar uma árvore por casa financiada|A avenida tem hoje sombra a perder de vista e parcelas também.|fama8
Emprestar guarda-chuvas|Voltaram todos, menos um, que mandou cartão.|fama7
Ajudar a feira a comprar a própria balança|Descobriram-se três balanças românticas.|fama8 qual2
Pagar a formatura de uma turma inteira da periferia|Trinta e uma becas. Um pai filmou só os sapatos.|fama11 cx-1
Fazer a folha de pagamento de um circo|O trapezista recebe adiantado, por prudência.|mov4 t4
Abrir uma agência onde nunca houve|Fica entre a farmácia e o barbeiro. Os três se confundem.|mov6 fama6
Correr uma maratona com os clientes|O gerente de risco parou no quilômetro nove, por cálculo.|t6 fama4
Levar crianças para "comprar" com dinheiro de papel|Inventaram a inflação em vinte minutos.|fama6
Visitar cem comércios em um mês|O sapateiro sabia mais de juros que o manual.|mov5 qual4
Pôr um caixa eletrônico no alto do morro|Subiu em mutirão, com samba.|fama10 mov3
Ouvir o que falam do banco no ônibus|"Pelo menos não gritam." Foi o melhor elogio do ano.|fama6 qual4
`]
},
tarefas: `
Pedir que {n} ache os dois centavos|Às onze da noite, gritou. Acharam.|qual5 t2
Pedir que {n} fale com quem deve há mais tempo|Voltou com um plano em nove parcelas e um pote de doce.|fama8 perda-3
Pedir que {n} explique juros a uma sala de crianças|Usou coelhos. Funcionou bem demais.|fama7
Pedir que {n} analise a sorveteria|Provou onze sabores. Aprovou por mérito.|qual5 cx2
Pedir que {n} segure um golpe em andamento|Manteve a senhora na linha até o "neto" desistir.|perda-6 fama6
Pedir que {n} reescreva o contrato|De quarenta páginas para duas. O advogado está de repouso.|fama9
Pedir que {n} cuide da agência do ônibus|Aprendeu a dirigir, a contar e a desatolar.|mov5 fama3
Pedir que {n} prepare o relatório do ano|Tem um só gráfico e uma frase: "ninguém perdeu a casa".|fama7 cx5
Pedir que {n} atenda Dona Rute|Trouxe a aliança pela décima vez. Trouxe bolo também.|fama6 t2
Pedir que {n} olhe os números que não batem|Batiam. Era o calendário.|qual6
Pedir que {n} visite o barco do rio|Enjoou, contou, enjoou, fechou o caixa.|mov4 qual2
Pedir que {n} ensine o time novo a ouvir|"Conta até cinco. A frase importante vem no quatro."|qual6 t2
Pedir que {n} diga não ao milionário|Disse, com um café. Ele voltou com garantias.|qual6 cx4
Pedir que {n} revise as senhas|Quarenta pessoas usavam "senha". Uma usava "senha2", por cautela.|qual7
Pedir que {n} organize a fila do dia dez|Distribuiu números, água e uma piada boa.|mov4 fama4
Pedir que {n} compre títulos do governo|Comprou na baixa e não se gabou. Muito.|cx9
Pedir que {n} procure donos de dinheiro esquecido|Achou um farmacêutico no Acre. Ele chorou e perguntou se era golpe.|fama8
Pedir que {n} represente o banco num debate|Admitiu um erro logo no início. Não souberam o que perguntar depois.|fama8
Pedir que {n} feche o cofre hoje|Deu duas voltas e um boa-noite.|t4
Pedir que {n} não pense em dinheiro por três dias|Pensou em queijo. Tinha preço.|eu8
`,
personas: `
Lê pessoas melhor do que balanços|Olha primeiro as mãos, depois os papéis.|Já aprovou um crédito por causa de um par de sapatos bem engraxados.|Guarda os cartões de quem conseguiu pagar.|Quer abrir a mesa que diz sim devagar.|Criar o crédito para quem não tem história|9|fama13 qual5 eu24|A primeira cliente não tinha papel nenhum. Tinha uma receita de pastel. Hoje tem catorze funcionários e um advogado.
Desconfia com educação|Sabe em que tecla um golpista hesita.|Troca a senha até da cafeteira.|Numa festa, conta as saídas.|Quer proteger os mais velhos dos golpes de telefone.|Montar uma linha só deles|6|fama13 perda-5 eu22|Na primeira noite, ligaram trezentos. Metade não tinha recebido golpe nenhum. {n} atendeu a todos do mesmo jeito.
Conhece cada cliente da agência antiga|Pergunta pelo joelho e, depois, pelo saldo.|Tem três tons de voz, um para cada tipo de notícia.|Sabe quando a pessoa entrou só para se sentar.|Quer que nenhuma agência pequena feche.|Mantê-las com serviços do bairro|12|fama14 t5 eu22|Agora há nelas um correio, uma biblioteca de duas prateleiras e uma discussão permanente sobre futebol.
Faz contas de cabeça e se cala|Quando ergue a sobrancelha, as ações descem.|Escreve números bonitos, com perninha no sete.|Previu uma crise pela quantidade de táxis vazios.|Quer guardar reservas quando todos estão gastando.|Deixar que guarde|0|qual9 perda-6 eu20|Riram durante dois anos. No terceiro, quando os outros fecharam as portas, {n} só ajeitou os óculos.
Veio da rua e não esqueceu|Dormiu dois invernos na marquise desta agência.|Cumprimenta primeiro quem está no chão.|Sabe o preço exato de um banho.|Quer dar conta e endereço a quem não tem.|Fazer isso, com a prefeitura|7|fama15 eu28|O primeiro cartão tinha como endereço "marquise da matriz". Chegou uma carta ali, meses depois. Era um convite de emprego.
Discute ética na hora do almoço|"É legal. E daí?"|Já leu todos os contratos da casa. Alguns, em voz alta, no pátio.|Perdeu uma promoção por causa de uma pergunta e a faria de novo.|Quer um conselho que possa vetar negócios.|Criar o conselho|2|qual7 fama10 eu22|O primeiro veto foi num negócio do próprio presidente. Tremeram todos, inclusive {n}. Ficou vetado.
`,
papo: `
Disse que dinheiro é uma promessa que muita gente faz ao mesmo tempo.
Contou que, em dia de pagamento, a cidade inteira anda de outro jeito.
Acha que a palavra mais cara do mundo é "depois".
Perguntou quanto você tinha no bolso no dia mais feliz da sua vida.
Já viu gente milionária contar moedas e gente sem nada pagar o café de todos.
Diz que um cofre, quando se fecha, faz o som de uma decisão.
`,
sit: `
corrida_b|A fila que dobra a esquina|Correu um boato de que o banco vai quebrar. Há duas mil pessoas na porta, querendo tudo, agora.|Abrir as portas e pagar a todos|qual6 fama12 cx-7|Pagaram até meia-noite, com café. No dia seguinte, metade veio devolver, olhando para o chão.|Mostrar as contas em cima de uma mesa, na calçada|fama9 t3|{a} subiu na mesa e leu os números. Uma senhora gritou "então está bem" e foi para casa. Foram atrás dela.
casa_b|A casa da Dona Tereza|Dona Tereza deve há oito meses. A lei permite tomar a casa: são quarenta anos de tijolo e um limoeiro.|Refazer a conta até caber|fama13 cx-1|Paga cem por mês e um saco de limões. Terminará aos cento e quatro. Está decidida.|Comprar a casa e deixá-la morar|fama11 cx-3|Assinou sem ler. {b} leu para ela. "Então é minha?" "Para morar, para sempre."
sujo_b|A mala do senador|Um senador quer depositar uma mala. O dinheiro tem cheiro de porão e ele não quer recibo.|Recusar e avisar as autoridades|fama12 qual5|A mala foi parar em outro banco. O outro banco foi parar no jornal.|Pedir que explique de onde veio|qual4 t3|Falou de uma tia rica por quarenta minutos. A tia, descobriu-se, é uma fazenda, e o dono da fazenda, um morto.
roubo_b|Assalto às duas e dez|Três homens armados estão na agência central. Há vinte e seis pessoas deitadas no chão.|Dar tudo|t11 fama7 cx-5|Levaram uma fortuna e deixaram vinte e seis pessoas. {c} contou as pessoas primeiro. O dinheiro, só na quinta.|Falar com eles pelo telefone|fama9 t3|O mais novo chorava. Saiu às três, com as mãos para cima. Hoje trabalha com quem quer sair dessa.
crise_ban|A crise do outro lado do mar|Um banco enorme quebrou do outro lado do mar. Todos param de emprestar. As empresas do bairro precisam pagar salários na sexta.|Continuar emprestando|fama15 cx-6 mov5|Foi o ano mais longo. Trezentos negócios abriram na segunda por causa disso. Nenhum esqueceu.|Emprestar só para salários|fama11 cx-3 qual3|Na sexta, a cidade cheirou a pão, como sempre. Só os contadores sabiam por quê.
robo_b|A máquina que nega|O programa que dá crédito nega quase todos os pedidos de um certo bairro. "É estatística", dizem.|Desligar e olhar um por um|fama12 qual6 cx-2|Eram bons pagadores. Era o CEP. Ensinaram ao programa o nome das ruas.|Ir ao bairro com {a}|fama10 qual4|Almoçaram em três casas. Aprovaram quarenta créditos em cima de uma toalha de plástico.
agente>agente2:5|O engraxate que pede emprestado|O engraxate da porta do banco pede emprestado o bastante para uma cadeira de verdade, com braço.|Emprestar|fama8 cx-1|Pagou em sete meses, uma parte em sapatos brilhantes. A diretoria nunca andou tão bem calçada.|Dar a cadeira|fama8 cx-1|Recusou. "Emprestado", insistiu. Emprestaram.
<agente2|O dono da rede de sapatarias|O engraxate da cadeira tem agora onze sapatarias. O melhor cliente do banco vem assinar um contrato, com a cadeira velha no carro.|Pôr a cadeira na entrada do banco|fama12 cx6|Quem vem pedir crédito pode sentar nela. Dá sorte, dizem, e coragem, com certeza.|Convidá-lo para o conselho|fama8 qual6|Vota olhando os sapatos de quem propõe. Tem acertado.
fusao_b|O casamento de dois bancos|Um banco maior propõe uma fusão. São mil agências, e oitocentas pessoas a mais do que cadeiras.|Recusar|t10 fama7|O outro casou com um terceiro. Divorciaram-se em dois anos, com escândalo e advogados.|Aceitar, sem demitir ninguém por cinco anos|mov9 cx-3|Ocuparam as oitocentas com a mesa de quem não consegue pagar. É a mais elogiada do país.
agencia_f|A última agência da vila|A agência da vila dá prejuízo há dez anos. É a única em noventa quilômetros. Tem um gerente, um vaso e um rádio.|Manter|fama12 cx-1|O gerente também lê cartas, aplica vacina de galinha e apita os jogos.|Trocar pelo ônibus, duas vezes por semana|perda-4 fama4|O gerente foi junto, com o vaso e o rádio.
erro_b|Um zero a mais|{b} digitou um zero a mais e mandou dez milhões a uma pessoa que devia receber um.|Ligar com calma e contar|fama8 t4|Era uma professora. Devolveu, pediu recibo e corrigiu o português do e-mail.|Chamar a polícia logo|qual3 fama-3|Já estava devolvido quando a viatura chegou. Pediram desculpas com flores e um gerente vermelho.
guerra_b|O dinheiro dos dois lados|Os dois lados de uma guerra têm conta aqui. Os dois pedem que bloqueiem o outro.|Bloquear os dois e liberar só comida e remédio|fama13 cx-3|Foi a única coisa em que concordaram em onze anos: reclamar de vocês.|Seguir a lei, ponto por ponto, em público|qual6 fama6|Leram a lei em voz alta aos dois embaixadores, na mesma sala. Um deles cochilou.
menina_b|O cofrinho e o presidente|Uma menina de nove anos escreve ao banco: "vocês prometeram seis por cento e me deram cinco e meio".|Fazer a conta com ela|fama11 qual4|Tinha razão. E mais onze mil pessoas. Pagaram todas. Ela recebeu nove centavos e a sala de pé.|Responder à mão e corrigir|fama8 cx-1|A carta está na parede da menina, ao lado do sistema solar.
ouro_b@1|O ouro da viúva|Na caixa 312, sem pagamento há vinte anos, há ouro, cartas e um nome falso.|Procurar a família|fama11 qual2|Eram fugitivos de uma guerra. A neta leu as cartas no cofre, sentada no chão. O ouro, nem olhou.|Guardar mais vinte anos|fama6 qual3|{c} tira o pó da 312 uma vez por ano. Uma tarde, alguém vai perguntar.
juros_b@1|O jantar dos banqueiros|Os maiores bancos se reúnem para combinar juros. Mandaram convite, com lagosta.|Levantar e contar tudo|fama14 qual4|A lagosta ficou no prato e virou prova.|Não ir, e baixar os seus|fama10 mov6 cx-3|Quando abriram o jornal, engasgaram. Com lagosta, engasga-se bonito.
moeda_b@3|A moeda que não existe|Uma moeda que só existe em computadores subiu mil por cento. Os clientes querem comprar com o dinheiro da casa.|Aconselhar que não|fama7 qual6|Chamaram vocês de velhos por oito meses. No nono, ligaram para agradecer, baixinho.|Deixar, com um limite pequeno|mov6 fama4|Uns ganharam um fogão, outros perderam um fogão. Ninguém perdeu a cozinha.
celular_b@2|O banco sem portas|Os jovens abrem conta em bancos que não têm porta nem gente. {b} acha que é o futuro. {c}, que é o fim.|Fazer um aplicativo com gente atrás|mov9 fama7 cx-6|Tem um botão que diz "falar com {c}". É o mais apertado.|Apostar no que eles não têm|fama9 t4|Cadeira, café e memória. Os jovens aparecem quando compram casa, com cara de susto.
sequestro_b@3|O resgate em dados|Um grupo trancou os sistemas do banco e pede uma fortuna para devolver.|Não pagar e religar a cópia da outra cidade|qual8 fama8 cx-3|Quarenta horas. As agências funcionaram com papel, lápis e o orgulho dos mais velhos.|Avisar todos os outros bancos primeiro|fama11 qual4 cx-2|Salvaram dezessete deles. O grupo reclamou publicamente da falta de profissionalismo.
clima_b@2|O empréstimo do carvão|O maior pedido de crédito do ano é para uma mina de carvão no meio de um rio limpo.|Recusar|fama12 cx-1|O mesmo dinheiro foi para duas mil casas com telhado de sol. Os peixes não foram avisados de quanto devem.|Emprestar só com o rio protegido|qual4 cx6 fama3|Mudaram a mina de lugar por causa de uma cláusula. {a} a sabe de cor.
heranca_b@2|A herança do porteiro|Um porteiro que ganhava pouco e vestia o mesmo casaco morreu com milhões guardados aqui. Deixou tudo a uma biblioteca.|Contar a história dele|fama11|Na sala de leitura há um casaco num cabide. Ninguém o tira de lá, nem no inverno.|Dobrar o que ele deixou|fama13 cx-4|São duas bibliotecas. Na segunda, a cadeira da porta é sempre a mais confortável.
greve_b@1|O banco parado|Os bancários param no mês do pagamento. "Metas", dizem os cartazes. "Pílulas", dizem as gavetas.|Acabar com as metas de venda|t14 fama5 cx-2|Venderam menos coisas de que ninguém precisava. No fim do ano, o resultado era o mesmo, e as gavetas tinham balas.|Contratar mais gente|t9 cx-4 fama3|Voltaram a sair às cinco. O teatro da cidade notou, na bilheteria.
presid_b@4|O pedido do ministro|O governo quer que o banco empreste muito a uma empresa amiga. "Pelo país."|Recusar com as contas na mão|qual7 fama8|A empresa quebrou em abril. O ministro foi ver o mar por um tempo.|Oferecer o mesmo dinheiro a mil empresas pequenas|fama13 mov5 cx-3|Nenhuma tinha amigos. Todas pagaram.
cofre_v@4|O cofre que não abre|O mecanismo da porta de onze toneladas travou. A folha de pagamento da cidade está lá dentro.|Chamar o velho que a instalou|fama7 t5 qual2|Tem oitenta e oito anos e um ouvido. Encostou, girou, "pronto, menina", disse à porta.|Pagar todos com dinheiro emprestado|fama8 cx-3|Pagaram na hora certa. A porta abriu sozinha às sete da noite, como quem não quis incomodar.
rute@5|A aliança de Dona Rute|Dona Rute morreu. A aliança estava aqui, pela décima quarta vez. Faltavam doze reais.|Levar a aliança à filha dela|fama11|A filha não sabia de nada. Contou as catorze datas: aluguel, dentista, vestibular dela, chuva.|Perdoar e devolvê-la no dedo|fama10 t3|{a} foi ao velório. Ninguém entendeu quem era, até entender.
centen@6|A primeira poupança|A primeira criança que recebeu uma poupança ao nascer faz dezoito anos. Pode sacar tudo.|Fazer uma festa na agência|fama10 mov4|Comprou uma guitarra e deixou o resto. "Para quê?" "Para depois." Seu Honório aplaudiu do banco.|Perguntar o que ela quer|fama8 qual3|Queria saber como funciona um banco. Começou na segunda, na mesa de quem não consegue pagar.
divida_v@7|A dívida de um país|Um país pequeno deve ao banco mais do que consegue plantar. As escolas estão fechando para pagar juros.|Perdoar metade|fama16 cx-9|Reabriram seiscentas escolas. Uma delas tem o nome de {b}, que nunca foi lá e não consegue falar do assunto.|Trocar a dívida por floresta em pé|fama13 qual3 cx-5|O banco é dono, no papel, de muitos pássaros. Rendem de manhã.
marquise@3|A carta da marquise|Um homem que dorme na marquise do banco entregou uma carteira cheia, com tudo dentro.|Perguntar do que ele precisa|fama11|"De um sapato e de um trabalho. Nessa ordem." Está na portaria, com sapatos excelentes.|Fazer o dono da carteira vir|fama8|Vieram os dois a almoçar. Descobriram que tinham estudado na mesma escola, com dois anos de diferença.
`
}));
