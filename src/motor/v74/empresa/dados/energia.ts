/** VIDA 74 · Energia: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('energia', {
lugares: `
usina|A casa das turbinas|turbinaav tanque bancada +turbinaav +prensa +luz +ferramentas
barragem|A barragem|fora barragem torre arvore +barraca +pinheiro +escavadeira +cones
vento|O parque de sol e vento|fora eolica painelsolar eolica +painelsolar +eolica +vaca +casinha
linhas|As linhas e os postes|fora torre poste caminhao +poste +escavadeira +torre +arvore
centro|O centro de operação|computador mesao tela +computador +antena +cafeteira +globo
`,
papeis: ["usina", "linhas e redes", "atendimento"],
treino: "Alta tensão|Subir em poste|Turbinas|Sol e vento|Barragens|Resgate|Rede inteligente|Manutenção a quente|Medidores|Falar com comunidades|Previsão|Emergência",
obras: `
usina|As turbinas|rotor||Trocar os rotores velhos|15|Rende mais com a mesma água. A água continua sem comissão.|perda-7 mov5
usina|As turbinas|som|rotor|Escutar as turbinas com sensores|6|A dois tinha um ronco de tio depois do almoço. Era grave.|qual9
usina|As turbinas|carvao|rotor|Fechar a usina de carvão|18|Um varal inteiro de roupas brancas apareceu no morro, por provocação.|fama16 perda-3
usina|A gente|vila||Reformar a vila dos operadores|5|Todos sabem quem acordou primeiro pela luz da cozinha.|t11 fama4
usina|A gente|veste|vila|Roupas que aguentam um raio|4|{a} testou sem querer. Está bem. O cabelo, artístico.|t9 qual5
barragem|A barragem|peixe||Uma escada para os peixes|7|O primeiro subiu devagar, desconfiado, e desceu para contar.|fama12
barragem|A barragem|olho|peixe|Medir cada milímetro do muro|8|Ele respira: incha de dia, encolhe à noite. Agora se sabe quanto.|qual11
barragem|A barragem|sirene|olho|Sirenes e treino rio abaixo|4|A cidade inteira subiu o morro em onze minutos. Dona Chica levou o bolo.|fama12 qual5
barragem|A margem|mata||Replantar a mata em volta do lago|6|Voltaram as onças. Os funcionários passaram a andar em dupla.|fama10 qual3
barragem|A margem|pesca|mata|Casas e barcos para quem perdeu a terra|9|Seu Bento rema por cima da antiga cozinha. Acena para baixo.|fama15
vento|O vento|primeira||Levantar as primeiras torres de vento|17|As vacas olharam nove minutos e voltaram ao capim. Está aprovado.|mov9 fama6
vento|O vento|mar|primeira|Pôr torres no mar|20|Giram entre baleias. As baleias desviam, com ar superior.|renda12 mov5
vento|O vento|aluguel|primeira|Pagar bem aos donos da terra|5|Dona Socorro planta feijão, cria bode e colhe vento.|fama13
vento|O sol|campo||Cobrir uma terra seca de painéis|16|Embaixo deles, na sombra, nasceu capim. Embaixo do capim, uma ideia.|mov9 renda6
vento|O sol|telhado|campo|Pôr painéis em telhados populares|9|A conta de Dona Guiomar veio com crédito. Ela veio devolver.|fama15 mov4
vento|O sol|bateria|campo|Baterias para guardar a tarde|19|À noite, a cidade usa um pouco do sol das três.|qual9 perda-6
linhas|A rede|enterra||Enterrar os fios da cidade|17|O céu ficou enorme de repente. As pipas fizeram uma assembleia.|fama12 qual5
linhas|A rede|poda|enterra|Podar as árvores com quem entende|3|Os fios e as mangueiras assinaram um tratado.|perda-5 fama6
linhas|A rede|esperta|enterra|Uma rede que se conserta sozinha|13|Caiu um galho em Itu. A luz deu a volta por Salto e chegou antes do susto.|qual10 perda-5
linhas|O alcance|longe||Levar luz às últimas casas|12|Seu Quirino acendeu, apagou, acendeu, apagou. Já eram onze horas.|fama17
linhas|O alcance|gato|longe|Ligar de verdade quem usava "gato"|6|Uma conta com o próprio nome. Emolduraram a primeira.|fama12 perda-6
centro|A operação|previsao||Prever o vento e a chuva|7|{c} disse "às cinco". Às cinco, as torres começaram.|qual8 perda-5
centro|A operação|espelho|previsao|Um segundo centro, em outra cidade|12|Os dois trocam bom-dia e, de vez em quando, o país.|qual9
centro|O atendimento|gente||Pôr gente ao telefone na falta de luz|4|"Estou no escuro." "Eu fico com a senhora até voltar."|fama12
centro|O atendimento|social|gente|Uma conta menor para quem tem pouco|6|O ventilador de um bairro inteiro girou a noite toda.|fama15
centro|O atendimento|hosp|gente|Nunca cortar a luz de quem depende de aparelhos|2|São novecentas casas. Cada uma tem um número de telefone que é de uma pessoa.|fama15 qual3
`,
ano: {
usina: ["Na casa das turbinas", `
Parar uma turbina depois de onze anos girando|O silêncio dela tinha peso. {a} pôs a mão no eixo.|qual9
Ligar a usina inteira a partir do nada|Uma bateria de caminhão, depois uma bomba, depois um país.|qual9 fama4
Trocar uma pá do tamanho de um ônibus|Entrou com dois dedos de folga e cento e dez suspiros.|qual8
Fazer uma visita guiada por crianças da vila|"Aqui é onde a água vira novela."|fama9
Encontrar um relógio de bolso no filtro da água|Andava. Devolveram ao neto do dono.|fama8 t3
Dançar no salão das máquinas, no aniversário|O chão vibra em sol maior. A banda afinou por ele.|t9
Consertar um vazamento com a turbina rodando|{b} passou três horas a um palmo do barulho.|perda-6 qual5
Tirar a ferrugem de 1950|Embaixo havia o nome de quem apertou os parafusos. Repintaram em volta.|t6 qual5
Economizar água num ano de pouca chuva|Cada gota desceu com hora marcada.|perda-6 qual4
Fazer um turno no escuro, para treinar|Conheciam tudo pela mão. Um deles, pelo cheiro.|qual8
Medir a temperatura de cada peça|A sete tinha febre. Compressa de óleo.|qual8
Ouvir os aposentados contarem da construção|"Aqui embaixo tem um almoço. O caminhão caiu, a comida ficou."|t7 fama4
Pôr as máquinas para trabalhar com menos ruído|Uma coruja se mudou para a viga. Vigia melhor que o vigia.|t6 qual3
Ensinar os novos a respeitar a alavanca vermelha|É só uma alavanca. É vermelha. Basta.|qual7
Guardar a turbina número um num jardim|As crianças sobem nela e fazem o barulho com a boca.|fama8
Fazer pão com o calor da casa de máquinas|Sai às seis. A turbina dois assa melhor.|t9 perda-1
`],
barragem: ["Na barragem", `
Abrir as comportas numa manhã de sol|Um arco-íris, quarenta turistas e um casamento improvisado.|fama10
Contar os peixes que subiram a escada|Onze mil. Um deles voltou três vezes, por esporte.|fama9
Achar uma rachadura fina como um fio|{c} dormiu ao lado dela uma semana, com uma régua.|qual12
Baixar o lago e ver a cidade antiga|Apareceu a torre da igreja. Os velhos vieram de roupa de missa.|fama12
Treinar o "e se" com a cidade de baixo|Desta vez, nove minutos. Dona Chica fez dois bolos.|qual8 fama5
Medir a chuva em cem pontos|Cem baldes, cem crianças, uma média.|qual7 fama5
Tirar troncos da entrada da água|Um deles era um jacaré. Pediram licença.|perda-4 t3
Soltar peixinhos com a escola|Cada criança deu nome ao seu. Há no lago quatrocentos "Pelé".|fama9
Pagar uma dívida com quem saiu dali há quarenta anos|Seu Bento conferiu o cheque, dobrou, e pediu para ver o muro por dentro.|fama14 cx-2
Pescar com os pescadores para ouvir queixas|Nove queixas, dois peixes, um acordo.|fama8
Levar água de caminhão a uma vila seca|A usina parou uma máquina por isso. Ninguém reclamou do escuro.|fama14
Fazer uma corrida sobre o muro|Mil pessoas entre um lago e um abismo, preocupadas com o cadarço.|fama7 mov3
Escutar o muro numa noite fria|Ele estala. "É normal", diz {a}, e fica mais um pouco.|qual8 t3
Proteger um ninho de gavião na torre da comporta|A comporta ficou fechada nove semanas. Os filhotes voaram por cima do problema.|fama10 cx-1
Limpar as margens com a cidade|Trezentos sacos, uma geladeira e um piano sem cauda.|fama9
Acender o muro numa data triste|Uma vela de cento e vinte metros. Viram do outro lado do vale.|fama11
`],
vento: ["No sol e no vento", `
Subir numa torre num dia de vento bom|Lá em cima, balança como um galho. {b} almoçou.|qual6 t5
Mudar uma torre por causa de uma arara|A arara deu o seu parecer: gritou menos.|fama11 cx-1
Lavar mil painéis antes do verão|As ovelhas ajudaram com o capim; atrapalharam com a opinião.|perda-6 t3
Pagar o primeiro aluguel do vento|Dona Socorro perguntou se o vento sabia.|fama10
Ver a tempestade chegar e virar todas as pás|Trinta segundos antes. As pás, de perfil, como quem finge não estar.|qual9
Ensinar jovens do sertão a cuidar das torres|"Eu ia embora em janeiro." Não foi.|fama13 t4
Fazer um forró embaixo da torre nove|O zumbido entrou no compasso. Chamam de "xote do nove".|fama9 t7
Descobrir a hora em que o vento e o sol se revezam|Às cinco e vinte. Eles se cumprimentam.|qual8 perda-4
Ouvir quem reclama do barulho|Era verdade, à noite, com vento sul. Trocaram as pontas das pás.|fama9 qual4
Plantar feijão na sombra dos painéis|Nasceu mais e com menos água. O feijão gosta de meia-luz.|fama10 perda-2
Bater o recorde: um dia só de sol e vento|O carvão ficou o dia inteiro frio, sem saber por quê.|fama13 mov4
Pôr um painel numa escola de barro|A primeira coisa que ligaram foi um ventilador. A segunda, uma professora sorrindo.|fama13
Desenhar um dragão com as luzes das torres, no São João|Piscaram em ordem. Uma criança jurou que ele mexeu o rabo.|fama9 mov3
Consertar uma pá com linha de pipa|Durou até a peça chegar. A linha pediu para ficar.|perda-4 t4
Esperar o vento, sem fazer nada|Chegou às quatro, atrasado, com cheiro de mar.|t8 qual2
Mostrar às escolas como o vento acende a lâmpada|Sopraram todos juntos. Acendeu, por uma mão amiga atrás do painel.|fama9
`],
linhas: ["Nas linhas", `
Religar a cidade depois do temporal|Quarenta horas em cima de postes. Uma senhora mandou sopa por uma corda.|fama13 t2
Trocar um fio energizado, de helicóptero|{a} no fim da corda, com a calma de um pássaro. O piloto rezou pelos dois.|qual10
Tirar uma pipa de um fio com um menino olhando|Devolveu com um aviso e um carretel.|fama9
Atravessar um rio com um cabo|Uma flecha, uma linha, uma corda, um cabo. Nessa ordem, como há cem anos.|qual8 fama4
Achar o macaco que desliga o bairro às três|Agora ele tem uma ponte de corda e o bairro, novela.|fama10 perda-3
Subir a serra com um poste nas costas de vinte|Levou o dia. À noite, seis casas tinham sombra na parede.|fama13
Mapear cada poste|São quatrocentos mil. O mais solitário fica no meio de um lago.|qual7 perda-3
Trabalhar no Natal de quem ficou no escuro|Acendeu à meia-noite e nove. Convidaram para a ceia, de capacete.|fama13 t3
Achar por onde some a energia|Uma sorveteria inteira num fio só. Ligaram direito. O sorvete ficou igual.|perda-8
Pintar os postes com os moradores|Há um com flores, um com escamas e um só com o nome da Neide.|fama9
Treinar o resgate no alto|Desceram {b} em quatro minutos. "De novo", pediu {b}.|qual7 t5
Levar a luz a uma aldeia que a pediu só até o rio|Do lado de lá, estrelas. Foi o combinado.|fama11
Consertar a iluminação do campinho|O jogo que parou no empate em março foi retomado.|fama10
Limpar o mato das torres com cabras|Fazem o serviço de quarenta homens e conversam menos.|perda-6 t4
Chegar com a luz antes do médico|O posto abriu a geladeira de vacinas e aplaudiu a geladeira.|fama14
Dar um dia de folga a quem ficou no temporal|Dormiram. Um deles sonhou que subia num poste e desceu contente.|t10
`],
centro: ["No centro de operação", `
Segurar o país no fim da novela|Trinta milhões de geladeiras abertas ao mesmo tempo. {c} estava pronto.|qual10
Impedir um apagão em onze segundos|Desligaram um estado para salvar seis. Pediram desculpas ao estado.|qual10 fama3
Ver o país acender ao anoitecer, no mapa|De leste para oeste, como quem puxa um cobertor de luz.|t7 qual4
Prever o consumo da final da Copa|No intervalo, o país inteiro foi ao banheiro. As bombas d'água confirmam.|qual9 t4
Atender o telefone durante uma tempestade|{b} cantou para uma menina até a luz voltar.|fama12
Emprestar energia ao país vizinho|Devolveram em março, com um pouco mais e um cartão.|fama9 cx3
Simular o pior dia possível|O pior dia possível incluía uma capivara. No ano seguinte, houve uma capivara.|qual9
Baixar a conta de quem gasta de madrugada|As máquinas de lavar da cidade viraram notívagas.|perda-7 fama5
Achar uma conta absurda|Dona Eulália devia onze milhões. Uma lâmpada e um rádio. Pediram desculpas à lâmpada.|fama8 qual4
Comprar energia na hora certa|Doze minutos antes de subir. O café desse dia foi excelente.|cx9
Fazer uma hora no escuro com a cidade toda|Viram a Via Láctea pela primeira vez. Alguns ligaram para saber o que era.|fama14
Explicar a conta de luz numa folha|Metade era imposto; a outra, chuveiro.|fama9
Falar com cada hospital antes do verão|Geradores testados, telefones trocados, um chocolate por plantonista.|fama11 qual5
Ouvir o zumbido certo|"Está em sessenta." Quando muda para cinquenta e nove, {a} se levanta.|qual9
Acertar a conta de uma vila inteira|Tinham pago a mais por seis anos. Devolveram em dezembro, às vésperas.|fama13 cx-1
Contar as velas que se deixaram de vender|A fábrica de velas faz agora velas perfumadas e está ótima.|fama8 t3
`]
},
tarefas: `
Pedir que {n} suba e veja o que há na torre onze|Um ninho, um tênis e uma vista.|qual6 t4
Pedir que {n} fale com a onça|Falou com o fiscal da onça. Ficou resolvido.|fama6 t3
Pedir que {n} ache a causa do apagão das seis|Dezoito chuveiros e um secador, no mesmo minuto, na mesma rua.|qual8
Pedir que {n} leia o vento de quinta|"De tarde, forte, com más intenções."|qual8 perda-3
Pedir que {n} acalme a assembleia do vale|Levou o mapa, tirou o paletó, sentou no chão.|fama10
Pedir que {n} conserte a escada dos peixes|O degrau nove escorregava. Os peixes já tinham comentado.|fama7 qual3
Pedir que {n} compre energia para o inverno|Comprou no outono, sorrindo por dentro.|perda-8
Pedir que {n} fique na linha com Dona Chica|Falaram três horas. A luz voltou na primeira. Ninguém avisou.|fama9 t4
Pedir que {n} treine o resgate|Fez o papel de vítima. É mais difícil do que parece.|qual7 hab1
Pedir que {n} procure onde gastamos à toa|Era o letreiro. Aceso. Virado para um muro.|perda-6
Pedir que {n} escreva o aviso de corte|"Será na terça, das nove às onze. Aproveite para ler."|fama8
Pedir que {n} escute o ronco da turbina dois|"Sinusite", diagnosticou. Era o filtro.|qual9
Pedir que {n} leve a escola à barragem|Contou trinta crianças na ida, trinta e uma na volta. Devolveu uma.|fama8 t3
Pedir que {n} negocie com o dono do morro|Queria um poste a menos e uma lâmpada a mais. Justo.|fama8 perda-2
Pedir que {n} apresente o plano do carvão|Mostrou só duas radiografias. Votaram.|fama11
Pedir que {n} passe a noite no centro|Às quatro, o país inteiro cabe num bocejo.|qual7 t2
Pedir que {n} lave os painéis|Viu o próprio rosto mil e duzentas vezes. Acha que está bem.|perda-4 eu3
Pedir que {n} explique o choque às crianças|Usou uma pipa, um gato de pelúcia e muito drama.|fama9
Pedir que {n} dê nome à torre nova|"Vai-e-Volta." O vento concordou, foi e voltou.|t5 fama4
Pedir que {n} apague tudo e saia|Apagou. Ficou um pouco no escuro, de propósito.|eu9
`,
personas: `
Sobe onde ninguém mais sobe|Amarra o capacete duas vezes e assobia uma.|Já almoçou a duzentos metros, com um urubu interessado.|No chão, tropeça.|Quer aposentar as escadas velhas.|Trocar todo o equipamento de subida|10|t11 qual7 eu22|Queimaram as escadas velhas no São João. {n} pulou a fogueira e, claro, tropeçou.
Ouve o país num zumbido|Afina o violão pela rede elétrica.|Sabe quando começou o intervalo do jogo sem ligar a televisão.|Dorme com o rádio da operação no volume um.|Quer que o país nunca mais fique no escuro inteiro.|Dividir a rede em ilhas que se ajudam|18|qual12 fama5 eu22|No ano do grande temporal, caíram três ilhas. As outras quarenta nem souberam. {n} afinou o violão.
Lembra das cidades que ficaram debaixo d'água|Os avós moravam onde hoje é o fundo do lago.|Trabalha para a mesma empresa que inundou a casa deles. Pensa nisso.|Tem a chave de uma porta submersa.|Quer pagar o que se deve às famílias.|Pagar tudo, com nomes e datas|14|fama17 eu26|Fizeram a festa da padroeira em barcos, sobre a igreja. No fim, {n} deixou cair a chave na água.
Planta torres e pede desculpa aos pássaros|Tem um caderno só de rotas de andorinhas.|Fez parar um parque inteiro por uma semana de migração.|Fala com o vento de costas, por educação.|Quer torres que os pássaros vejam.|Pintar uma pá de preto em cada torre|6|fama13 qual4 eu22|Funcionou. Uma andorinha pousou no ombro do diretor, no dia do anúncio. {n} jura que não combinou.
Atende o telefone como quem abre a porta|"Estou aqui."|Já ajudou num parto, por ligação, à luz de um fósforo.|Reconhece as vozes de quem liga só para conversar, e conversa.|Quer cuidar de quem depende de aparelhos em casa.|Montar a equipe das novecentas casas|7|fama16 eu24|Na noite do temporal, foram de casa em casa com baterias nas costas. Novecentas. Às seis da manhã, {n} riscou o último nome e dormiu em pé.
Saiu do carvão e não olhou para trás; olhou para os lados|Tosse nos dias frios e diz que é saudade.|O pai, o avô e o bisavô desceram a mesma mina.|Aprendeu a soldar torres de vento aos cinquenta.|Quer levar todos os mineiros para o sol e o vento.|Formar e contratar todos|13|t9 fama16 eu24|São duzentos e doze. Na primeira torre, cada um escreveu o nome do pai na base, com carvão.
`,
papo: `
Disse que ninguém pensa na gente enquanto a luz está acesa, e que isso é um elogio.
Contou que tem medo de lagos, e trabalha em cima de um.
Acha que o vento sabe a hora do almoço e chega antes, para atrapalhar.
Perguntou qual foi a noite mais escura de que você se lembra.
Sabe que rua acorda primeiro, que bairro janta tarde e quem dorme de luz acesa.
Diz que a eletricidade é só pressa domesticada.
`,
sit: `
barrag_e|A medida do muro|O sensor da barragem marca três milímetros a mais. {b} diz que nunca marcou. Lá embaixo há uma cidade.|Tocar a sirene|fama15 qual9 cx-3|Subiram todos em nove minutos. O muro foi remendado em dez dias. Se era mesmo preciso, ninguém sabe; estão todos aí para discutir.|Descer com {b} e medir à mão|qual10 t2|Três milímetros. Verdadeiros. A sirene tocou às 2h07 e a cidade já estava acostumada a subir com bolo.
apagao|O apagão|Metade do país apagou às 18h04. Hospitais, metrôs, elevadores. {a} acha que foi uma árvore.|Religar aos poucos, hospitais primeiro|qual10 fama12|Uma árvore. Uma só, em Minas. Quatro horas depois, a última rua acendeu, com vaias carinhosas.|Tentar tudo de uma vez|qual4 t-2|Caiu de novo às 19h. Religaram aos poucos, com a mão mais leve. À meia-noite, luz e vergonha.
corte_e|A ordem de corte|Há uma ordem para cortar a luz de uma casa que deve há seis meses. {c} está na porta e ouve o barulho de um aparelho de respirar.|Não cortar, nunca|fama17|{c} entrou, tomou café, viu o menino. Mudaram a lei da empresa naquela tarde e a do país em um ano.|Pagar aquela conta e rever todas as outras|fama14 cx-2|Eram novecentas casas. Ninguém sabia. Agora têm um telefone que é de uma pessoa.
indio_e|O rio que não se fecha|O próximo projeto alaga a terra de um povo que vive ali há mil anos. Vieram conversar, de cocar e com um advogado muito bom.|Desistir e fazer vento|fama17 cx-5|O advogado sorriu pela primeira vez. As torres giram longe dali, e o rio faz a curva que sempre fez.|Ouvir até o fim, sem prazo|fama13 qual3|Durou três luas. No fim, eles propuseram outro lugar, melhor. Conheciam o vento daquela serra desde sempre.
guerra_e|O preço do gás|Uma guerra longe daqui triplicou o preço do gás. As contas de luz vão dobrar no inverno.|Segurar o preço e perder dinheiro|fama16 cx-8|Foi o pior ano das contas e o melhor das cartas recebidas.|Ligar o sol e o vento um ano antes|mov8 cx-9 t-2|Trabalharam em três turnos. Na primeira noite fria, ninguém apagou o aquecedor.
roubo_e|O ladrão de cabos|Alguém rouba os cabos de cobre à noite. Ontem, caiu da torre. Está no hospital, vivo.|Visitá-lo|fama12 perda-4|Tinha dezenove anos e dois irmãos menores. Trabalha hoje na linha, com cinto, e sabe onde os outros sobem.|Trocar o cobre por alumínio|perda-7 cx-2|Ninguém quer roubar alumínio. Os ferros-velhos ficaram ofendidos.
seca_en|O lago vazio|O lago está em doze por cento. A chuva que devia vir em outubro mandou dizer que talvez.|Pedir ao país que economize|fama10 perda-5|Banho de balde, novela no vizinho. Economizaram um quinto. Quando choveu, dançaram na rua, no escuro, por gosto.|Ligar o carvão de novo|qual3 fama-5 cx3|O varal do morro ficou cinza. Ninguém reclamou em voz alta. Foi pior.
raio_e|O homem na torre|Um raio caiu com {b} no alto da torre. Está preso pelo cinto, sem responder.|Subir para buscá-lo, já|t12 fama8|Quatro minutos. O coração voltou no chão, com duas mãos em cima. {b} abriu os olhos e perguntou se a luz tinha voltado.|Chamar o helicóptero|t8 cx-1|Seis minutos. O piloto não rezou desta vez: contou. {b} tem uma cicatriz em forma de samambaia.
crianca_e>crianca_e2:5|O moinho da menina|Uma menina do sertão fez um catavento de sucata que acende uma lâmpada. Uma. Quer saber como acender duas.|Mandar {a} lá|fama10 qual3|{a} ficou uma semana. Voltou com um desenho melhor do que o que levou.|Trazê-la para conhecer as torres|fama11 cx-1|Olhou para cima por muito tempo. "É igual ao meu", disse, "só que com dinheiro."
<crianca_e2|A vila que se acende sozinha|A menina do catavento acendeu a vila inteira. Já não precisa de vocês. Convida para a festa.|Ir e aprender|fama12 qual7|Dançaram sob nove cataventos de sucata. {b} tirou fotos de uma emenda que não estava em nenhum livro.|Oferecer sociedade a ela|mov8 fama8 cx-3|Aceitou com uma condição: que as pás continuem sendo pintadas pelas crianças. As de peixe rendem mais.
conta_e|A conta do lucro|Foi um ano de lucro recorde. No mesmo jornal, a foto de uma família estudando à luz de vela.|Baixar a conta de todos|fama15 cx-6 mov4|O jornal publicou as duas coisas na mesma página, outra vez. Agora combinavam.|Levar luz a todas as casas daquela estrada|fama16 cx-4|Eram trinta e uma. Na da foto, guardaram a vela, por precaução e por carinho.
polit_e|A inauguração sem fios|O governador quer inaugurar a linha nova na véspera da eleição. Os postes estão lá; os fios, não.|Recusar|fama11 qual4|Inaugurou uma rotatória. A linha acendeu em novembro, sem discurso, e com todas as janelas abertas para ver.|Terminar em dez dias|t-4 fama7 cx-3|Terminaram às 17h58. O governador apertou o botão. {a} já tinha ligado, por via das dúvidas.
hacker_e@2|O invasor da rede|Alguém entrou no sistema da rede e está mexendo nas chaves de uma cidade.|Desligar os computadores e operar à mão|qual11 fama6|Os aposentados vieram de chinelo. Sabiam cada alavanca. O invasor deve ter ficado confuso.|Segui-lo sem que perceba|qual8 t3|Tinha quinze anos e muito tempo livre. Hoje, ocupa-se: procura os outros.
atomo@1|A usina de átomos|Propõem uma usina nuclear. É limpa, cara, e dura mil anos no que sobra dela.|Recusar e apostar em vento|fama8 cx-4 mov5|O vento não deixa nada, nem recado. {c} dorme com a janela aberta.|Construir com o dobro de cuidado|qual9 mov8 cx-10|Tem três muros, e três pessoas para cada botão. Os vizinhos a visitam aos sábados. Continuam desconfiados, o que é saudável.
mineiro_e@1|A última mina|Sem o carvão, a mina fecha. Trezentos mineiros estão na porta, com os capacetes na mão.|Contratar todos|t9 fama16 cx-6|Trocaram o fundo pelo alto. O mais velho subiu numa torre e ficou até anoitecer: nunca tinha visto o próprio vale inteiro.|Pagar cinco anos de estudo e salário|fama14 cx-7|Saíram enfermeiros, padeiros e um professor de história, que começa toda aula apagando a luz.
baleia_e@3|A baleia e as torres|As torres do mar estão no caminho das baleias. Nasceu um filhote bem no meio.|Parar durante a passagem|fama14 cx-3|Seis semanas por ano, o mar fica quieto. O filhote voltou, adulto, e passou devagar.|Mudar a rota dos barcos e baixar o ruído|qual8 fama9 cx-3|As bolhas em volta das torres abafam tudo. {a} ouviu o canto por um microfone e não falou até o porto.
calor_e@3|O verão de cinquenta graus|Fez cinquenta graus. Todos os ventiladores do país estão ligados e os fios, encostando nas árvores.|Pedir às fábricas que parem|fama14 cx-3|Pararam por três tardes. As casas ficaram ligadas. Uma fábrica mandou gelo.|Abrir as escolas com ar gelado para os velhos|fama16 qual4 cx-2|Jogaram dominó sob o ar das escolas. Alguns pediram matrícula.
vizinho_e@2|A usina de cada um|As pessoas põem painéis nos telhados e já não precisam tanto de vocês. "É o nosso fim", diz um diretor.|Ajudar todos a fazer isso|fama14 mov6|Vocês cuidam agora do que passa de um telhado para outro. Dona Guiomar vende sol ao vizinho, com caderneta.|Virar o banco do sol|mov9 qual5 cx-5|Guardam a tarde de cada um e devolvem à noite, com um extrato.
velho_e@3|A alavanca vermelha|A alavanca vermelha vai ser trocada por um botão numa tela. {c} pede para puxá-la uma última vez.|Deixar, com todos vendo|t10 qual3|Puxou. A turbina parou. Religou. "Funciona", disse, e lhe entregou um pano para limpá-la.|Mantê-la, por garantia|qual9 t6|No dia do invasor, a tela apagou. A alavanca, não.
cidade_e@4|A torre da igreja|O lago baixou tanto que a cidade antiga apareceu inteira. As famílias querem uma missa lá.|Segurar a água por um dia|fama16 cx-2|Uma senhora entrou no que fora a cozinha e limpou o chão com o lenço. Às seis, a água voltou, devagar, por ordem de {b}.|Construir uma réplica da igreja na margem|fama12 cx-4|O sino é o antigo, tirado do fundo. Tem um som um pouco molhado.
pais_e@4|Vender o vento|Um país rico quer comprar toda a energia do parque. Aqui, ainda há vilas no escuro.|Primeiro as vilas|fama17 cx2|Acenderam a última num domingo. No dia seguinte, assinaram com o país rico, sem pressa e com preço melhor.|Vender e usar o dinheiro nas vilas|cx12 fama8|Cada navio pagou uma estrada de postes. Há uma placa, em alemão, numa casa de farinha.
turbina_e@5|A turbina dois parou|A turbina dois, a que ronca, parou de vez. Fez luz para três gerações.|Desmontar com cuidado e reaproveitar|perda-6 t6|O aço dela gira hoje numa torre de vento. Ronca, quando venta do norte.|Um último giro, com quem a montou|t10 fama8|Vieram quatro, de bengala. Girou nove minutos. O pão daquele dia foi distribuído na praça.
bento_e@5|O barco de Seu Bento|Seu Bento, que remava por cima da antiga cozinha, não pode mais remar. Pede para ver a casa uma última vez.|Remar com ele|fama13 t8|Parou no lugar exato, sem marca nenhuma. "Aqui era a mesa." Comeram ali, calados, pão da turbina.|Descer uma câmera|fama11 qual3|Na tela: uma parede, um azulejo azul, um peixe dentro do forno. Riu até soluçar.
chica@6|O bolo de Dona Chica|Tocou a sirene. É só o treino anual, mas Dona Chica não subiu o morro.|Descer correndo|fama12 t7|Estava bem. O forno tinha apagado, e ela não ia subir sem o bolo. Subiram com a massa crua. Ninguém reclamou.|Mandar {a}, de moto|fama9 t5|Voltaram os dois, sem capacete, com o tabuleiro no meio. O treino bateu o recorde de atraso.
carvao_e@7|O nome dos pais|Vai ser trocada a primeira torre, a que tem na base os nomes dos mineiros escritos a carvão.|Trocar a torre, manter a base|fama13 t8|O vento novo gira sobre os nomes velhos. Choveu trinta anos e não apagou nenhum.|Convidar os filhos para reescrever|fama14 t7|Trouxeram carvão num lenço. Uma menina de seis anos escreveu "bisavô", com capricho e um "z" ao contrário.
escuro_e|A cidade que quer apagar|Uma cidade pequena no alto da serra pede o contrário de todas: que vocês apaguem os postes à noite. Querem as estrelas de volta.|Trocar por luzes baixas, voltadas para o chão|fama12 perda-4|As mariposas se dispersaram, a Via Láctea voltou. O prefeito cobra ingresso só dos astrônomos.|Apagar uma noite por mês|fama9 t4|Sobem com cobertores. Na primeira vez, um senhor de oitenta anos disse: "ela continua aí".
`
}));
