/** VIDA 74 · Empresa de ônibus: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('empresa_onibus', {
lugares: `
garagem|Garagem|fora onibus onibus cones +onibus +poste +bomba +banco
terminal|Terminal|guiche cadeiras relogio +placa +cafeteira +banco +tv
oficina|Oficina|ferramentas elevador barril +bancada +luz +lavatorio
escala|Sala da escala|lousa escrivaninha chaves +mapa +computador +radio +sofa
linha|A linha|onibus semaforo poste +barraca +arvore +placa +casinha
`,
papeis: ["volante", "cobrança", "garagem"],
treino: "Direção suave|Troco|Primeiros socorros|Subidas|Cadeira de rodas|Mecânica diesel|Limpeza|Horários|Lidar com briga|Turismo|Noite|Cumprimentar",
obras: `
garagem|A frota|segundo||Comprar mais um ônibus|24|Veio de outra cidade. O letreiro ainda diz "Praia". Ninguém corrigiu.|renda8 mov4
garagem|A frota|novo|segundo|Comprar um zero-quilômetro|30|Os passageiros limpam os pés para subir.|renda9 qual4 mov3
garagem|A frota|baixo|novo|Trocar por ônibus de piso baixo|26|Dona Emília, de noventa anos, subiu sem escalar.|fama9 qual4
garagem|A garagem|cobrir||Cobrir a garagem|14|Os bancos pararam de fritar as pessoas às duas da tarde.|qual3 perda-2
garagem|A garagem|lavador|cobrir|Fazer um lavador|9|O número 7 era amarelo. Quem diria.|qual4 fama3
terminal|O terminal|bancos||Pôr bancos com encosto|4|Há um senhor que nem viaja. Vem pelo encosto.|fama4
terminal|O terminal|abrigo|bancos|Fechar o lado do vento|7|Os chapéus deixaram de ir na frente.|fama4 mov2
terminal|O terminal|cafe|bancos|Abrir um café no terminal|8|Alguns perdem o ônibus de propósito.|renda6 fama2
terminal|A bilheteria|passe||Fazer passe de estudante|2|A linha 4 virou uma sala de aula com janelas.|mov6 fama5
terminal|A bilheteria|cartao|passe|Trocar as fichas por um passe do mês|6|O cobrador ganhou tempo para conversar. Usa todo.|mov4 qual2
terminal|A bilheteria|perdidos||Montar um setor de achados|1|Há oito guarda-chuvas, um saxofone e uma prótese pontual.|fama5
oficina|A oficina|fosso||Fazer um fosso|7|De baixo, os ônibus parecem baleias.|perda-3 qual2
oficina|A oficina|freios|fosso|Trocar os freios de todos|11|Param como quem pede licença.|qual6
oficina|A oficina|estofado|fosso|Reformar os bancos|8|Acharam sob o estofado uma declaração de amor de duas décadas.|qual3 fama3
oficina|A oficina|verde|freios|Trocar para um combustível mais limpo|16|A rua das acácias tem acácias outra vez.|fama8 perda-2
escala|A escala|lousa||Refazer a escala com os motoristas|1|O que gosta da madrugada pegou a madrugada. Era simples.|t9
escala|A escala|folga|lousa|Garantir dois domingos por mês|3|As famílias mandaram um bolo coletivo, em turnos.|t9 fama2
escala|O rádio|radio||Pôr rádio nos ônibus|7|"Linha 2, espera a dona Cida, que ela está na esquina."|qual4 fama4
escala|O descanso|sofa||Fazer uma sala para os motoristas|5|Tem um sofá, um ventilador e um silêncio com dono.|t7
escala|O descanso|cozinha|sofa|Pôr fogão e geladeira|4|O arroz das onze atende três linhas.|t6
linha|Os pontos|placa||Pôr placas com horário nos pontos|3|O das 7h12 passa às 7h12. A princípio, desconfiaram.|mov5 fama3
linha|Os pontos|teto|placa|Fazer pontos cobertos|9|Dois namoros por temporada de chuva, em média.|fama6 mov3
linha|Os pontos|luz|teto|Iluminar os pontos|6|As moças do turno da noite deixaram de correr.|fama8
linha|As linhas|morro||Levar uma linha até o alto do morro|8|A primeira viagem subiu com banda. Desceu com o hospital mais perto.|fama10 mov4
linha|As linhas|noturno|morro|Fazer o ônibus da madrugada|9|Garçons, enfermeiras, padeiros e um poeta. Todos dormem menos o poeta.|fama6 renda4
linha|As linhas|turismo|novo|Fazer viagens de passeio|12|A excursão à gruta voltou com um a mais.|renda9 mov3
`,
ano: {
garagem: ["Na garagem", `
Pintar um ônibus com desenhos das crianças|O sol tem óculos. O prefeito tem três pernas.|fama7 cx-1
Dar um nome a cada ônibus|O Soluço, a Baronesa e o Já Vai.|fama4 t3
Transformar um ônibus velho em biblioteca|Para em vilas sem livros. Sai sempre com menos do que chegou.|fama9 cx-1
Lavar os bancos um por um|Saíram onze chicletes, dois dentes e uma cor.|qual3
Fazer uma festa de fim de ano entre os ônibus|Dançaram no corredor da Baronesa, segurando nas barras.|t7
Receber as escolas para uma visita|Todos quiseram apertar a campainha. Todos apertaram.|fama5
Vender um ônibus a uma banda|Mandam cartões de cidades onde a linha não vai.|cx7 fama2
Fazer uma corrida de cobradores contando moedas|{b} contou trezentas em um minuto e ainda disse "próximo".|t5
Pôr perfume de limão antes da primeira viagem|A linha das seis passou a sorrir às seis e vinte.|fama4 qual1
Testar os extintores|Funcionam. O gerente ficou branco, literalmente.|qual3 t1
Contar os quilômetros da frota|Foram e voltaram da Lua. Com paradas.|fama4 t2
Montar um ônibus de Natal|O motorista é Papai Noel. A rena é o cobrador, contrariado.|fama8 mov2
Emprestar um ônibus ao teatro|A peça acontece dentro. O público paga e desce em outro bairro.|fama6
Guardar o primeiro volante da casa|Está na parede. Quem chega vira sem querer.|t4 fama2
Fazer uma horta atrás da garagem|Os tomates crescem com barulho de motor. São pontuais.|t4
Acolher os cachorros da garagem|Um deles reconhece os horários melhor que a lousa.|t4 fama2
`],
terminal: ["No terminal", `
Contratar um músico para o fim da tarde|A fila passou a andar no compasso.|fama6 mov1
Fazer uma exposição de guarda-chuvas perdidos|Dezenove acharam o dono. Um achou outro.|fama6
Avisar os atrasos com sinceridade|"Vai demorar. A culpa é nossa. Tem café." Ninguém gritou.|fama8
Deixar as pessoas escreverem para onde queriam ir|"Para 1985." Não há linha, por enquanto.|fama5
Ajudar quem viaja pela primeira vez|Uma senhora foi conhecer o neto. Levaram-na até o banco da janela.|fama6
Vender lanche para viagem|O ovo cozido foi banido por plebiscito.|cx4 fama1
Fazer uma tarde de despedidas com lenço|Emprestaram lenços. Voltaram todos molhados.|fama5
Trocar o relógio parado|Marcava sempre 4h20. Um casal protestou: era a hora deles. Puseram ao lado do novo.|fama6 qual1
Anunciar as linhas com humor|"Linha 3, para quem tem pressa; linha 5, para quem tem assunto."|fama5 mov1
Pôr um mapa para cegos|{a} fechou os olhos e chegou sem errar ao hospital, com o dedo.|fama9
Fazer uma contagem de passageiros|A mais constante viaja há anos, duas vezes por dia. Ganhou uma placa no banco 14.|fama6 mov1
Montar um presépio na bilheteria|Os reis magos chegam de ônibus, atrasados.|fama4
Devolver o saxofone|O dono tocou ali mesmo, para provar que era dele. Provou.|fama5
Pôr livros para esperar|Alguns embarcam no meio do capítulo. Os livros também viajam.|fama5
Fazer um guichê para reclamações com biscoito|As reclamações ficaram mais curtas e com migalhas.|fama5 qual2
Dar carona a quem perdeu o dinheiro|Um deles voltou com o valor e uma melancia.|fama6
`],
oficina: ["Na oficina dos ônibus", `
Desmontar um ônibus parado para salvar outros|Três voltaram à vida. O doador tem uma placa.|perda-4 t2
Procurar por que o Soluço soluça|Uma boneca de plástico no duto. Continuou soluçando, por hábito.|qual3 t3
Trocar as campainhas|Uma toca como sino de igreja. A linha 6 faz o sinal da cruz.|fama4
Ensinar os motoristas a ouvir o motor|{a} ouviu e disse: "ele quer férias".|qual3 t2
Pôr cortinas nas janelas do sol|Dormem até o ponto final e pedem para voltar.|fama5
Medir a fumaça na frente do público|Baixou pela metade. O lenço branco está emoldurado, cinza-claro.|fama5 qual2
Reparar os degraus|Um palmo a menos. Os joelhos do bairro mandaram abraços.|fama7
Consertar o ar da linha do centro|O verão desistiu na porta.|fama6 qual2
Fazer as próprias peças|Uma maçaneta ficou melhor que a original. A original se ofendeu e quebrou.|perda-3
Pintar por baixo contra a ferrugem|Ninguém vai ver. Os ônibus agradecem durando.|perda-3 qual1
Fazer uma roda de conversa entre oficina e volante|Um dizia "barulho", o outro dizia "som". Entenderam-se.|t5 qual2
Pôr cintos nos ônibus de viagem|Reclamaram até a primeira freada.|qual5 fama2
Reformar um ônibus dos anos antigos|Ganhou o desfile, as avós e um pedido de casamento.|fama7 cx-1
Conferir pneu por pneu à noite|Oitenta e quatro pneus. Um prego com história: veio da igreja.|qual4
Convidar os aposentados da oficina|Sabiam de um parafuso escondido que ninguém nunca tinha achado.|qual3 t4
Trocar todas as lâmpadas internas|As pessoas passaram a ler e a se enxergar.|fama4 qual1
`],
escala: ["Na sala da escala", `
Deixar os motoristas trocarem de linha por uma semana|O do centro viu vacas. O das vacas viu escadas rolantes.|t6
Escutar as reclamações do volante|Eram três: banheiro, banheiro e buzina.|t7 qual1
Sair sem pressa: aumentar dois minutos por viagem|Chegaram antes. Ninguém entende os minutos.|qual4 fama3
Fazer um café com quem trabalha de noite|Vieram de óculos escuros, por educação com o sol.|t6
Calcular a linha que dá prejuízo|É a do hospital. Mantiveram.|fama8 cx-1
Aprender "bom dia" em cinco línguas|Um turista desceu só para agradecer e perdeu o ônibus.|fama5
Dar prêmio ao motorista mais elogiado|Eram noventa cartas. Uma era da mãe, anônima.|t6 fama3
Treinar para uma emergência|{c} fez parto num manequim. O manequim passa bem.|qual4 t2
Ouvir os cobradores|Sabem quem está doente, quem casou e qual degrau range.|t5 qual2
Fazer um simulado com o corpo de bombeiros|Evacuaram um ônibus em cinquenta segundos. Um dos feridos de mentira dormiu.|qual4 fama2
Remarcar os horários pelo sino da escola|Nenhuma criança mais correu atrás do ônibus.|fama6 mov2
Pagar a consulta de olhos de todos|Dois descobriram que o ponto final tinha letras.|t5 qual3
Fazer um coral de motoristas|O repertório é todo de estrada. O baixo buzina.|t6 fama3
Trocar a farda de tecido quente|A nova respira. Quem a veste, também.|t6
Escrever as regras em uma página só|A primeira: "espere quem está correndo".|t4 fama5
Visitar a casa do motorista que se acidentou|Levaram o time inteiro de ônibus e uma lasanha de vinte lugares.|t8
`],
linha: ["Pela linha", `
Fazer um dia de passagem grátis|A cidade se visitou.|fama9 cx-3
Pôr poesia nas janelas|Uma mulher perdeu o ponto por causa de um verso. Agradeceu.|fama7
Levar as crianças do morro à praia|Quarenta e quatro, pela primeira vez. Voltaram com o ônibus cheio de areia.|fama10 cx-1
Fazer um ônibus só de avós aos domingos|Cantam. O motorista faz a segunda voz e o desvio pela praça.|fama6 mov1
Ouvir os passageiros de um dia inteiro|Queriam a mesma coisa: saber quando chega.|qual4
Esperar trinta segundos a mais em cada ponto|Salvaram empregos e um primeiro encontro.|fama7
Passar pela rua da festa, enfeitado|Desceram com confete até a linha 9.|fama5 mov2
Abrir espaço para bicicletas|Um menino viaja com a dele no colo, por amor.|fama5 mov1
Levar eleitores que moram longe|Seis viagens a mais e nenhuma conversa sobre o assunto.|fama5
Fazer um passeio pela história da cidade|O guia é um cobrador de setenta anos. Inventa pouco.|cx4 fama5
Levar a torcida e trazê-la de volta em paz|Perderam. O ônibus cantou assim mesmo, em tom menor.|cx6 fama2
Pôr uma cadeira extra para quem carrega bebê|Tem fila. Dois bigodudos fingiram ter bebês.|fama6
Plantar flores nos pontos|O ponto da escola tem girassóis com uniforme.|fama6
Buscar os trabalhadores da chuva|O rio subiu; o ônibus foi até onde deu, e mais um pouco.|fama9
Comemorar o aniversário da passageira mais antiga|O ônibus inteiro parabenizou, inclusive quem subiu por engano.|fama7
Fazer uma viagem em silêncio, por aposta|Durou até a dona Cida.|fama4 t2
`]
},
tarefas: `
Pedir que {n} faça a linha mais difícil|Voltou com o horário certo e três convites para jantar.|fama5
Pedir que {n} separe uma discussão no corredor|Sentou os dois juntos. Desceram no mesmo ponto.|fama5
Pedir que {n} ensine a frear sem derrubar ninguém|Usou um copo cheio. No fim da linha, ainda cheio.|qual5
Pedir que {n} confira o caixa das moedas|Faltavam dois botões e sobrava uma medalha.|perda-2 cx1
Pedir que {n} descubra por que a linha 5 atrasa|É a melhor linha para conversar. Aumentaram o horário.|fama4 qual2
Pedir que {n} cuide da Baronesa|Deu banho, óleo e um elogio. Subiu a serra ronronando.|qual3
Pedir que {n} anuncie os pontos|Descreve cada um: "Praça, para quem tem um banco preferido".|fama5
Pedir que {n} acompanhe quem não enxerga|Conta os degraus em voz alta e as nuvens também.|fama7
Pedir que {n} faça a escala do feriado|Ninguém ficou feliz por igual, o que foi considerado justo.|t5
Pedir que {n} leve a excursão da igreja|Quarenta hinos na ida. Na volta, sertanejo.|cx4 fama2
Pedir que {n} devolva os achados do mês|Uma aliança. A dona ainda não sabia que tinha perdido.|fama6
Pedir que {n} conte os lugares vazios|São sempre os mesmos dois. Puseram uma planta.|mov2
Pedir que {n} negocie o diesel|Vai de paletó. O desconto cresce com o paletó.|cx5
Pedir que {n} treine a turma nova|"Primeiro, diga bom dia. Depois, a gente vê o volante."|t4 fama2
Pedir que {n} atenda a reclamação mais longa|Nove páginas. Tinha razão na sétima.|fama4 qual1
Pedir que {n} faça a última viagem da noite|Esperou uma enfermeira atrasada. Ela lembra até hoje.|fama6
Pedir que {n} enfeite o ônibus dos namorados|Corações, um violino e a dona Cida de testemunha.|fama5 cx2
Pedir que {n} prove que o ponto está mal colocado|Ficou lá um dia de chuva. O ponto mudou.|fama5
Pedir que {n} arrume a sala dos motoristas|Achou o silêncio atrás do sofá.|t4
Pedir que {n} visite a escola do ponto final|As crianças desenharam um ônibus com asas. Está na garagem.|fama5
`,
personas: `
Espera quem vem correndo|Tem olho para passos aflitos no retrovisor.|Já esperou uma noiva, um velório e um pão sair do forno.|Chega no horário mesmo assim. Ninguém sabe como.|Quer que o ponto do hospital tenha um banco.|Pôr o banco e um teto|3|fama8 eu22|No primeiro dia, sentou uma família de cinco. Depois subiram seis: um era recém-nascido.
Sabe o nome de quem sobe|São trezentos e dez nomes, com os cachorros.|Nota quando alguém falta três dias, e manda recado.|Canta o troco.|Quer continuar mesmo se a máquina de cobrar chegar.|Prometer por escrito|0|fama7 eu36|A máquina chegou. Fica ao lado de {n}, que a ajuda com os nomes.
Dirige como quem leva bolo|Ninguém nunca derramou café nesta linha.|As grávidas esperam pelo seu horário.|Treina curvas com uma laranja no painel.|Quer ensinar os novos.|Fazer de {n} quem ensina|2|qual6 t3 eu20|A laranja virou exame. Há quem sonhe com ela rolando.
Fala com os motores|Encosta a mão no capô e espera.|Sabe a data de nascimento de cada ônibus. Leva flores aos mais velhos.|Tem óleo na foto do documento.|Quer reconstruir o primeiro ônibus da casa.|Dar o galpão dos fundos|6|fama9 t4 eu22|Rodou no aniversário da cidade a quinze por hora. {n} foi em pé, do lado de fora, segurando.
Dorme cedo por amor à primeira viagem|Às quatro e meia já está de camisa passada.|Conhece os padeiros, os galos e a lua de cada bairro.|Diz que a cidade às cinco é um segredo entre quarenta pessoas.|Quer café quente no ponto das cinco.|Pôr uma garrafa de café na linha|1|fama8 mov2 eu20|Um senhor passou a trazer pão. Outro, manteiga. A linha das cinco tem mesa posta.
Conta histórias entre os pontos|Cada uma dura exatamente um bairro.|As pessoas pagam outra passagem para saber o final.|Escreve no verso dos bilhetes.|Quer fazer um passeio com as histórias da cidade.|Dar um ônibus nas tardes de sábado|2|renda5 fama7 eu22|No terceiro sábado, um passageiro corrigiu uma história: ele estava nela.
`,
papo: `
Disse que a cidade inteira cabe em quarenta lugares, em pé.
Contou de um menino que só queria a janela, e que hoje traz o filho para a mesma janela.
Acha que ninguém conhece a cidade como quem a repete dezesseis vezes por dia.
Lembrou do dia em que desligou o motor para ouvirem um passarinho. Quarenta pessoas ouviram.
Perguntou em que ponto você desceria se pudesse descer em qualquer dia.
Tem uma lista dos lugares onde já dormiram no seu ombro.
`,
sit: `
parto_o|A linha 4 vira maternidade|Uma mulher entrou em trabalho de parto entre a praça e o mercado.|Virar para o hospital, com todos dentro|fama9|Ninguém reclamou do desvio. Trinta e oito padrinhos.|Parar e chamar quem saiba|fama10 t4|Uma feirante sabia. A menina tem passe livre até fazer cem anos.
tarifa|Dois centavos|Os custos subiram. A passagem precisa subir também, ou a linha do morro acaba.|Subir e explicar no ponto|cx6 fama-1|{b} explicou de banco em banco. Reclamaram do governo.|Segurar o preço este ano|fama8 cx-6|Os passageiros fizeram uma rifa para a embreagem.
greve_o|Os ônibus dormem|Os motoristas cruzaram os braços. A cidade ficou a pé e olha para você.|Negociar a noite toda|t10 cx-7|Às cinco da manhã, assinaram no capô da Baronesa. Às cinco e dez, a linha saiu.|Dirigir com quem quiser|cx2 t-11 fama-3|Andaram três ônibus e um silêncio. Levou um ano para voltarem a almoçar juntos.
queimado|O ônibus em chamas|Num protesto, puseram fogo no Soluço. Vazio, por sorte.|Pôr outro na mesma linha, amanhã cedo|fama9 cx-7|Às seis, a fila do ponto bateu palmas. Uma senhora trouxe um laço para o novo.|Suspender a linha uma semana|cx-3 fama-4|Foram as pessoas da linha que pagaram. {c} levou nove a pé.
esquecido_o|O menino do último banco|Fim da linha, onze da noite. Há um menino de seis anos dormindo no banco de trás.|Levar para casa, de banco em banco, perguntando|fama8|Morava no primeiro ponto. Queria ver onde o ônibus dormia.|Chamar a polícia e ficar junto|fama6 t2|{a} deu metade do sanduíche. A mãe chegou e não soltou os dois.
concorr_o|As vans da esquina|Vans piratas passam dois minutos antes do ônibus e levam os seus passageiros.|Passar no horário, sempre|qual4 mov3|Elas têm pressa; vocês têm hora. A hora venceu.|Convidar os motoristas das vans|mov5 cx-4|Três trabalham aqui. Um deles freia como quem cai.
apaixonado|Os do banco 9 e 10|Um rapaz e uma moça sobem todo dia, em pontos diferentes, e se olham. Há um ano.|Fazer lotar o ônibus de propósito|fama7 t3|Só sobraram o 9 e o 10. A linha inteira prendeu a respiração. Ela disse: "abafado, não?"|Não se meter|t2|Ele mudou de linha. Ela também. Encontraram-se na outra.
assalto_o>assalto_o2:3|A mão no bolso|Um rapaz assalta {b} no ponto final. {b} o conhece: é o filho de uma passageira.|Dar o dinheiro e dizer o nome dele|fama6 t2|Ele parou, devolveu metade e correu, chorando.|Procurar a mãe|fama7|Vieram os dois, no dia seguinte. Ela segurava a orelha dele.
<assalto_o2|O currículo|O rapaz que assaltou {b} quer trabalhar aqui. Trouxe o resto do dinheiro.|Pôr na limpeza da garagem|t4 fama6|Ninguém deixa os vidros assim. {b} o ensina a contar.|Deixar {b} decidir|t6 fama4|"Ele me deve um pedido de desculpas e um café." Pagou os dois.
prefeito_o|O aperto de mão|O prefeito promete a linha do centro se você apoiar a campanha dele.|Recusar e pedir a licitação|fama7 qual1|Ganharam na licitação, por um ponto. Ele não veio à inauguração.|Aceitar|mov7 cx6 fama-6|O retrato dele viajou meses atrás de cada ônibus. Os bigodes foram desenhados na primeira semana.
neblina_o|A serra branca|O ônibus das sete está parado na serra, sem ver nada. Quarenta pessoas dentro.|Mandar gente a pé com lanternas|fama8 t4|Desceram em procissão. Alguém começou a cantar.|Esperar levantar|qual3 fama3|Três horas de adivinhas. Trocaram telefones e uma receita de cuscuz.
cadeira_o|O elevador emperrado|Um rapaz de cadeira de rodas ficou no ponto pela terceira vez. O elevador do ônibus não sobe.|Consertar todos hoje|fama7 cx-4 qual3|Ele virou o fiscal da linha. Avisa antes de quebrar.|Subir a cadeira nos braços e consertar depois|fama3 t1|Ele agradeceu e disse: "não é isso que eu quero". Consertaram na mesma noite.
fantasma_o|A passageira das onze e quarenta|Os motoristas dizem que uma senhora sobe às 23h40 e nunca desce.|Fazer essa viagem|t5|Subiu. Sentou no 3. Quando olharam, só havia uma luva. Era de {c}, que riu até o ponto final.|Vender o passeio|cx5 fama4|Lota às sextas. Alguns descem antes do fim.
metro|O túnel|Vão construir um metrô embaixo da sua melhor linha.|Mudar para levar gente até ele|mov4 cx-3|As linhas viraram rios pequenos. Os rios pequenos vivem.|Brigar|cx-5 fama-1|Perderam no terceiro ano. Ganharam uma estação com o nome da linha 4.
onda_o|O calor de quarenta graus|Uma passageira desmaiou. As janelas não abrem direito.|Parar, abrir tudo e trocar as janelas|cx-5 fama6 qual3|O vento voltou a ter passagem.|Dar água em todos os pontos|fama7 cx-1|Copos de papel e uma banheira de gelo no corredor da Baronesa.
time_o|O ônibus do campeão|O time da cidade ganhou. Querem desfilar num ônibus sem teto. Não existe.|Serrar o teto do Já Vai|fama9 cx-3|É conversível desde então. Só sai com sol e taça.|Pôr os jogadores na escada dos bombeiros e seguir atrás|fama5|O ônibus foi atrás, cheio de crianças. Acharam que o desfile era elas.
cego_o@1|O homem que conta curvas|Um passageiro cego avisa: "o ônibus está fazendo a curva errada". Está.|Agradecer e corrigir|fama5 qual2|{a} estava com a cabeça em outro lugar. Agora pergunta a ele todo dia: "tudo certo aí atrás?"|Convidá-lo a treinar os novos|fama8 qual3|Descreve a cidade sem um único adjetivo de cor. Os novos aprendem a escutar.
freio_o@1|O aviso de {c}|{c} diz que o número 11 não pode sair. Os horários dizem que tem de sair.|Ouvir {c}|qual6 fama2 cx-2|Era o cabo do freio, por um fio. Literalmente um.|Pedir outra opinião|t-4 qual2|A outra opinião foi mais dura. Pediram desculpas e pararam o 11.
muda_o@2|O bairro novo|Entregaram quinhentas casas longe de tudo. Não há ônibus, escola nem padaria.|Pôr uma linha no primeiro dia|fama9 cx-4 mov2|Nas primeiras semanas, vazio. Depois abriu uma padaria, no ponto.|Esperar ter passageiros|mov1 fama-2|Quando chegaram, já havia uma van chamada "Enfim".
herdeira_o@4|O banco 14|A passageira do banco 14 morreu. A família perguntou se podia ir ao enterro de ônibus.|Levar todos, na linha dela|fama10 t3|Pararam em todos os pontos em que ela parava. Em cada um, subiu alguém.|Deixar o banco vazio por um mês|fama7 t4|Ninguém sentou. Puseram um guarda-chuva ali, fechado.
turismo_o@2|A excursão dos noventa|Um clube de viúvas quer ir até a praia. São noventa e têm pressa de viver.|Dois ônibus e o que elas quiserem|cx8 fama7|Voltaram às quatro da manhã. Os motoristas pediram folga.|Uma viagem de prova, com vinte|cx3 fama4|As outras setenta seguiram de van, táxi e carona.
ouro_o@3|O bilhete premiado|Um passageiro esqueceu no ônibus um bilhete de loteria. {b} conferiu: está premiado.|Achar o dono|fama10 t4|Era o senhor do encosto, no terminal. Comprou bancos novos para todos.|Anunciar no ponto, sem dizer o quê|fama6|Apareceram onze donos. Só um sabia do rabisco atrás.
venda_o@5|O grupo do sul|Um grupo quer comprar as linhas e cortar a do morro.|Recusar|fama9 t6|O morro desceu inteiro para agradecer. De ônibus.|Vender, com a linha do morro garantida|cx22 fama-2|Cumpriram dois anos. No terceiro, {a} foi dirigir por conta própria, às terças.
autom@6|O ônibus que anda por si|Mostram um ônibus sem motorista. Faz tudo certo. Não espera ninguém.|Ficar com gente no volante|fama7 t9|Dona Cida disse: "e quem ia me esperar?"|Testar uma linha|cx-6 mov3 fama2|É pontual. No terceiro dia, alguém tricotou um rosto para ele.
cinquenta_o@7|A primeira linha|Faz anos que a linha 1 saiu pela primeira vez. O trajeto mudou onze vezes.|Refazer o trajeto original|fama8|Passaram por uma ponte que é avenida e por um pasto que é shopping. Um senhor desceu onde morava.|Dar a volta de graça, com bolo|fama6 cx-1|O bolo tinha o mapa. A praça foi disputada a garfo.
chuva_o|A noite em que o rio subiu|Setenta pessoas estão no terminal e nenhuma rua dá passagem.|Abrir os ônibus como dormitório|fama9 t3|A Baronesa acolheu dezesseis. Roncaram em três marchas.|Tentar pela estrada velha|fama6 cx-1|Quatro horas até o alto do morro, onde a rua inteira esperava com sopa.
`
}));
