/** VIDA 74 · Parque de diversões: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('parque', {
lugares: `
patio|Entre os brinquedos|cavalo poste cones +trilho +torre +barraca +luz
barracas|As barracas|barraca alvo fogao +barraca +garrafas +queijos +poste
barracao|O barracão|ferramentas caixas bancada +robo +luz +caixas +estante
camarim|O camarim|arara espelho sofa +costura +manequim +luz +radio
portao|O portão|guiche fachada poste +arvore +onibus +palco +banco
`,
papeis: ["brinquedos", "bilheteria e filas", "manutenção"],
treino: "Mecânica|Elétrica|Segurança dos brinquedos|Atender filas|Fantasias|Primeiros socorros|Pipoca e algodão-doce|Som e luz|Solda|Pintura|Animação|Achar crianças perdidas",
obras: `
patio|Os cavalinhos|pintar||Repintar os cavalinhos um por um|3|O de número sete ficou roxo por votação. É o único com fila própria.|fama5 mov3
patio|Os cavalinhos|musica|pintar|Consertar o realejo|4|Toca a valsa inteira agora. Antes, parava sempre no momento do beijo.|fama5 qual2
patio|As luzes|lampada||Trocar mil e duzentas lâmpadas|5|Da estrada, parece que alguém derrubou um pedaço do céu.|mov6 fama3
patio|As luzes|danca|lampada|Fazer as luzes dançarem com a música|6|Uma senhora de oitenta anos dançou com elas, sem par e sem falta dele.|mov5 fama4
patio|O chão|chao||Tirar a lama do caminho|5|Perdeu-se menos sapato esta temporada: três.|qual4 mov2
patio|O chão|sombra|chao|Pôr bancos com sombra|3|Os pais descobriram que tinham pernas e que elas doíam.|fama4 mov2
barracas|A comida|algodao||Comprar outra máquina de algodão-doce|3|Sai azul. Todos têm agora a mesma língua.|renda6 mov2
barracas|A comida|pastel|algodao|Contratar quem saiba fazer pastel|4|Vêm pela roda-gigante, dizem. O óleo sabe a verdade.|renda8 fama3
barracas|Os jogos|honesto||Consertar a mira das espingardas|1|Um homem que treinava há vinte anos para o urso levou o urso. Não sabe o que fazer agora.|fama7 mov3
barracas|Os jogos|premio|honesto|Comprar prêmios que não desmanchem|4|A girafa de pelúcia resistiu à viagem de volta e a dois irmãos.|fama5 mov3
barracas|Os jogos|argola|premio|Fazer dez jogos novos com sobras|2|"Acerte o sino e mude de emprego." Já mudaram dois.|renda6 fama2
barracao|A oficina|peca||Organizar as peças por brinquedo|2|Havia um parafuso escrito "importantíssimo". Ninguém sabe de onde.|qual4 perda-3
barracao|A oficina|torno|peca|Comprar máquinas para fazer peças|9|O brinquedo que não se fabrica mais voltou a ter futuro.|qual5 perda-3
barracao|A segurança|revisa||Revisar tudo toda manhã, com lista|2|A lista tem oitenta e um itens. O último é "olhar para cima".|qual6
barracao|A segurança|gerad|revisa|Comprar um gerador|8|Faltou luz na cidade. A roda-gigante continuou girando, com meia cidade em volta.|qual4 fama4
barracao|A segurança|inspet|gerad|Trazer um engenheiro duas vezes por ano|4|Ele anda em todos os brinquedos. Diz que é o protocolo. Grita no protocolo.|qual6 fama3
camarim|As fantasias|lava||Lavar e consertar as fantasias|1|O urso agora cheira a lavanda. As crianças abraçam por mais tempo.|fama4 qual2
camarim|As fantasias|novas|lava|Criar personagens próprios|4|O Capitão Parafuso conserta tudo e tem medo de altura.|mov6 fama5
camarim|O descanso|sala||Fazer uma sala de descanso com ventilador|3|Dentro do urso faz quarenta e três graus. Agora, só por vinte minutos.|t8
camarim|O descanso|cozinha|sala|Pôr cozinha e camas para a temporada|6|O faquir ronca. O trem-fantasma, também.|t8 qual1
camarim|Os números|palco||Montar um palco pequeno|5|A mágica serrou o caixa do banco. Ele voltou no domingo com a família, inteiro.|mov5 fama4
portao|O portão|arco||Fazer um arco de entrada iluminado|7|Toda criança passa correndo. Todo adulto, devagar.|mov5 fama4
portao|O portão|preco|arco|Vender uma pulseira para o dia todo|1|Um menino foi trinta e uma vezes no tapete voador. Está bem. O pai, não.|renda7 mov4
portao|O portão|inclui|arco|Adaptar os brinquedos para cadeiras de rodas|8|"Mais alto!", gritou alguém que esperava por isso havia dezenove anos.|fama11 mov3
portao|As cartas|escolas||Convidar escolas do interior|2|Vieram num caminhão, cantando. Voltaram cantando mais baixo, com sono e pelúcia.|mov6 fama5
portao|As cartas|fogos|escolas|Encerrar a temporada com luzes, sem estrondo|4|Os cachorros da cidade mandaram agradecer.|fama7 mov3
`,
ano: {
patio: ["Entre os brinquedos", `
Dar uma volta em cada brinquedo com a equipe|{b} descobriu que tem medo de altura em cima da altura.|t6 qual2
Parar a roda-gigante com um casal no topo, a pedido dele|Ela disse sim. Ele já não conseguia dizer nada.|fama8
Contar quantos gritos por minuto|O chapéu mexicano lidera. O trem-fantasma tem mais risadas, e se ofendeu.|mov3 t3
Trocar os sustos do trem-fantasma|O vampiro foi substituído por uma conta de luz. Gritos inéditos.|mov6 fama4
Girar os cavalinhos ao contrário por uma tarde|Os bisavós disseram que se sentiram mais novos.|fama5 mov2
Fazer uma noite sem música nem buzina|Ouviam-se as correntes, as risadas e uma coruja.|fama6
Levar o padre à montanha-russa|Rezou em três línguas, uma delas nova.|fama6 t3
Pintar a roda-gigante com ela em movimento|{a} se especializou em pintar pedaços que fogem.|qual4 t2
Abrir só para os avós|Um casal foi nove vezes no barco. Já tinham ido em outro, noutro século.|fama8
Dar nome a cada cabine da roda-gigante|"Saudade" tem fila. "Terça-feira", nenhuma.|mov4 fama3
Pôr um telescópio lá no alto|Viu-se Saturno e o telhado do vizinho, que tomava banho de sol.|fama5 mov2
Apagar tudo e acender de uma vez|A praça inteira fez "oh" num só tom.|mov5
Subir na roda para ver o parque de cima|{c} disse que parecia um bolo.|t5
Deixar um menino apertar o botão|Apertou com as duas mãos e a língua de fora. O mundo começou a girar.|fama7
Fazer uma corrida entre os carrinhos|O delegado e o ladrão de galinhas empataram no carro cinco.|fama5 mov3
Medir os pequenos com carinho|"Falta um dedo. Volta no ano que vem com ele."|fama5 qual2
`],
barracas: ["Nas barracas", `
Inventar um doce da casa|"Nuvem com trovão." O trovão é pimenta.|renda3 fama4
Deixar as crianças venderem por uma hora|Deram de graça. Foi a barraca mais feliz da temporada.|fama6 cx-1
Fazer o maior algodão-doce da região|O vento levou. Foi visto por um piloto.|mov5 fama4
Pôr a professora mais brava na barraca do balde de água|Vieram três gerações de alunos com ótima pontaria.|cx6 fama6
Ensinar o segredo das argolas|É no pulso. Perderam-se oito patos e ganharam-se fregueses.|fama5 mov2
Trocar o óleo todo dia, à vista de todos|O pastel ficou tão claro que alguns pediram do antigo.|qual5 fama3
Achar um dono para o peixinho do aquário|São onze. Um virou "Capitão". Todos viraram "Capitão".|fama4 cx2
Contratar uma cartomante honesta|"Vejo um pastel no seu futuro." Nunca errou.|cx5 mov2
Fazer uma tenda de beijos na bochecha|A avó do {a} bateu o recorde e a caixa de batom.|cx5 fama3
Guardar o urso para o menino que não consegue|Na sexta tentativa, a garrafa caiu sozinha. Milagre de barbante.|fama7
Medir a força com o martelo|A bibliotecária tocou o sino. Fez-se um silêncio, dela.|mov4 fama4
Vender chocolate quente na noite fria|Acabou às oito. Fizeram com café, com chá, com esperança.|cx6
Assar milho com o motorista da carreta|Ele tem uma teoria sobre sal que dura três espigas.|t5 cx2
Trocar uma volta por um desenho|A barraca está forrada. O preferido é "eu, voando, sem dente".|fama6
Fazer uma maçã do amor gigante|Quatro pessoas morderam ao mesmo tempo e ficaram amigas, presas.|fama5 mov2
Dar comida a quem ronda as barracas no fim da noite|Um deles sabia consertar motores. Continua aqui.|fama7 qual2
`],
barracao: ["No barracão", `
Consertar um brinquedo que ninguém mais sabe consertar|Havia instruções na parte de dentro, a lápis: "calma".|qual6
Fazer um brinquedo só com o que sobrou|É uma centopeia de rodas. Anda de lado, é o charme.|mov5 perda-3
Trocar um motor inteiro numa noite|Às cinco, rodou. {b} deu uma volta com as mãos pretas para o alto.|qual5 t2
Achar o rangido em fá|Era um grilo dentro do eixo. Mudou-se, sob protestos.|qual4 t3
Desmontar o carrossel para o inverno|Os cavalos dormem em pé, em fila, com cobertor.|perda-4 qual2
Construir um autômato|Tira o chapéu e dá a mão. Uma vez, não soltou.|fama6 mov3
Visitar um parque que fechou|Trouxeram um cisne de lata e um nó na garganta.|qual3 perda-2
Deixar os aprendizes montarem um motor|Sobraram três peças. Está melhor assim, juram.|t4 qual2
Pesar sacos de areia no lugar das pessoas|O saco do lugar quatro chegou enjoado.|qual6
Dar um nome a cada máquina|A Jurema só pega se a elogiarem.|t5 perda-1
Pintar um letreiro à mão|{c} errou o "Ç" e inventou uma letra linda.|fama4 mov3
Receber o inspetor|Tentou ficar sério até o tapete voador.|qual4 fama4
Testar o freio cinquenta vezes|Quarenta e nove tediosas e uma muito instrutiva.|qual6
Contar os parafusos no fim do dia|O mesmo número da manhã. É a melhor frase deste ofício.|qual5
Trocar histórias com outro dono de parque|O dele tem um fantasma. O daqui tem dois, e um é pago.|t4 mov2
Guardar a primeira placa do parque|Diz "diverssões". Ninguém permite que se corrija.|fama5 t3
`],
camarim: ["No camarim", `
Trocar as fantasias por um dia|O urso, por dentro, era a contadora.|t7
Ensaiar um desfile na avenida|O Capitão Parafuso perdeu a cabeça e continuou acenando.|mov6 fama4
Criar um vilão|Rouba pipoca. Metade das crianças pediu autógrafo ao crime.|mov6
Ensinar a fazer crianças rirem sem susto|"Chegue menor que elas."|qual4 fama4
Fazer um número com o cachorro da rua|Entrou na hora errada, sempre. É a estrela.|fama6 mov2
Costurar cem capas de super-herói|Um menino não tirou nem para a escola. Tirou dez, com capa.|fama6 cx3
Visitar o hospital infantil fantasiados|O urso ficou uma hora parado ao lado de uma cama. Era o que ela queria.|fama11
Contratar uma banda de velhos músicos|Tocam sentados e fazem levantar.|mov4 fama4
Fazer um casamento entre dois personagens|O bolo era de verdade. A sogra, um boneco muito convincente.|mov6 fama3
Dar férias ao palhaço|Voltou sério, por um dia inteiro. Foi assustador.|t6
Trocar as piadas do mestre de cerimônias|As novas têm só quarenta anos.|fama3 t3
Aplaudir quem limpa os banheiros|Entraram no palco de balde e saíram de pé, com flores.|t9
Ensaiar o que fazer se uma criança chora|Abaixar, esperar, oferecer o chapéu.|qual4 fama3
Contar histórias da estrada até tarde|A do elefante na balsa cresce a cada temporada.|t6
Fotografar a equipe toda|Alguém está invisível, diz o mágico.|t5 fama2
Fazer um número sem palavras|A cidade de surdos vizinha veio inteira e pediu outro.|fama9 mov2
`],
portao: ["No portão", `
Achar a mãe da criança perdida|Estava no carrossel. A mãe, não a criança.|fama6
Deixar entrar de graça quem fica olhando pela cerca|Eram dezessete. O portão nunca pareceu tão largo.|fama9 cx-1
Distribuir convites num ônibus|O motorista mudou o itinerário. Ninguém desceu antes.|mov6
Guardar os sapatos perdidos|Todos esquerdos. {b} desconfia de uma perna só.|fama3 t3
Dar as boas-vindas ao primeiro da fila|Chegou às nove. Abre às dezessete. "Eu sei."|fama5
Fazer a noite dos namorados antigos|Um deles trouxe o ingresso de 1951. Valeu.|fama8 mov2
Contar uma piada por ingresso|As boas acabaram no vigésimo. As ruins fizeram mais sucesso.|mov3 t3
Perguntar na saída qual foi a melhor parte|"Quando o meu pai gritou."|fama5 qual2
Fazer amizade com os vizinhos do barulho|Entradas, pastel e a promessa das dez da noite. Cumpriram a promessa e o pastel.|fama6
Soltar balões de papel com desejos amarrados|Um voltou. Dizia "quero que volte".|fama6
Trazer um ônibus do asilo|Foram embora às onze. A enfermeira mandou esperar: "só mais uma volta".|fama9
Pôr música na fila|Dançaram na fila e perderam a vez. Voltaram à fila.|mov5
Vender o último ingresso da temporada em leilão|Um menino e um advogado. O advogado parou no vigésimo lance e piscou.|cx4 fama6
Fazer um desconto para quem vem de bicicleta|O bicicletário parece uma briga de cavalos magros.|mov4 fama2
Varrer a rua depois que todos se vão|Acharam uma aliança e, meia hora depois, um homem correndo.|fama7
Ajudar uma professora com quarenta alunos|Entraram quarenta e saíram quarenta e um. Investigaram. Era primo.|fama4 mov2
`]
},
tarefas: `
Pedir que {n} aperte cada parafuso do tapete voador|Trezentos e doze. Um deles agradeceu com um estalo.|qual6
Pedir que {n} anime a fila mais comprida|Inventou uma competição de caretas. Ganhou um bebê.|mov4 fama2
Pedir que {n} vista o urso no verão|Perdeu dois quilos e ganhou trinta abraços.|fama5 eu-2
Pedir que {n} acalme quem travou lá no alto|Subiu junto e falou de sopa até o chão.|fama7
Pedir que {n} faça o pastel render|Rendeu. Ninguém percebeu, nem o pastel.|perda-3 cx2
Pedir que {n} solde a perna do cavalo sete|Tem agora uma cicatriz e mais fãs.|qual4 fama2
Pedir que {n} conserte as luzes antes das seis|Às seis e um, o último "clic". A rua aplaudiu a lâmpada.|qual4
Pedir que {n} faça o anúncio no alto-falante|"A mãe do Joãozinho está perdida. O Joãozinho está ótimo."|t4 fama3
Pedir que {n} invente um susto novo|Uma voz que diz "precisamos conversar".|mov5
Pedir que {n} conte o caixa da noite|Moedas, um botão e um bilhete de amor sem endereço.|cx4
Pedir que {n} ensine a turma nova|"Trava, puxa, olha nos olhos, liga."|qual5
Pedir que {n} negocie o terreno|Tomou café com o dono, admirou o porco e baixou o preço.|cx5
Pedir que {n} cuide do menino que veio só|Andaram em tudo. A irmã apareceu às dez, com o uniforme da padaria.|fama7
Pedir que {n} afine o realejo|Usou um garfo e saudade.|qual3 fama2
Pedir que {n} pinte o Capitão Parafuso no portão|O nariz ficou grande. O Capitão tem agora personalidade.|mov3 fama2
Pedir que {n} revise os cintos|Trocou onze que "ainda davam".|qual6
Pedir que {n} faça uma mágica no portão|Sumiu com o ingresso de um senhor. Procuram ainda.|mov3 t3
Pedir que {n} leve pastel à vizinha do barulho|Voltou com a receita do recheio dela. Mudaram o recheio.|fama4 renda2
Pedir que {n} desligue tudo no fim da noite|Demora de propósito na última lâmpada.|t4 perda-1
Pedir que {n} dê uma volta, por prazer|Foi três vezes. Na terceira, levantou os braços.|eu9
`,
personas: `
Escuta os brinquedos|Encosta a orelha no eixo e franze meia testa.|Já parou a roda-gigante por causa de um "tic". Tinha razão.|Dorme com a janela aberta para o lado das máquinas.|Quer inventar um brinquedo seu.|Dar oficina e uma temporada|7|mov8 qual4 eu24|Chama-se "Quase". Quase cai, quase vira, quase voa. {n} fez o primeiro teste e pediu mais uma vez.
Nasceu num trailer|Aprendeu a contar com ingressos e a ler com cartazes.|Nunca dormiu dois anos seguidos olhando para a mesma árvore.|Sabe montar uma barraca em nove minutos e fazer amigos em quatro.|Quer uma casa que não ande.|Ajudar com a entrada da casa|6|t5 fama3 eu34|Tem uma varanda. Nas primeiras noites, dormiu no carro, na porta, até acostumar.
Faz rir por profissão e chora por vocação|Tira o nariz para dar notícias sérias.|Reconhece criança triste a quarenta metros.|Tem um guarda-chuva que chove por dentro.|Quer levar o número aos hospitais.|Pagar um dia por semana|2|fama12 eu24|Uma enfermeira contou que, às terças, pedem menos remédio para dor. {n} guardou a frase dentro do nariz.
Vende ingresso como quem conta um segredo|"Vá na cabine quatro. Vá às sete."|Acerta a idade de qualquer pessoa. Diz sempre cinco a menos.|Tem uma lata com notas estrangeiras e histórias.|Quer cuidar das contas do parque.|Entregar as contas|1|cx7 perda-3 eu20|Descobriu que o chapéu mexicano pagava o resto e que o pastel pagava o chapéu mexicano.
Não sente medo de altura nem de gente|Troca lâmpadas no topo assobiando valsa.|Lá de cima já evitou dois assaltos e um divórcio.|Desce pela corda para impressionar os gatos.|Quer um arnês novo para cada um que sobe.|Comprar arneses para todos|4|qual6 t5 eu22|Fez cada pessoa se pendurar e soltar as mãos. {n} ficou embaixo, com os braços abertos, por garantia.
Coleciona crianças perdidas e as devolve|Já devolveu quatrocentas e onze.|Pergunta primeiro a cor do sapato da mãe.|Tem balas, uma lanterna e um apito que imita coruja.|Quer um cantinho só para isso.|Montar o cantinho dos perdidos|2|fama9 qual3 eu20|Tem almofadas e um livro. Um menino se perdeu três vezes na mesma noite, para saber o fim da história.
`,
papo: `
Disse que o parque só existe de verdade entre as seis e as onze.
Contou que já viu gente entrar brigada e sair sem lembrar de quê, na mesma cabine.
Acha que todo mundo tem um brinquedo em que ficou para sempre.
Perguntou do que você tinha medo aos seis anos. Contou que o seu era do sorriso do cavalo sete.
Falou do silêncio das segundas: "parece que o parque ficou de castigo".
Diz que quem grita junto não consegue ser inimigo por pelo menos uma hora.
`,
sit: `
parou_p|Vinte e dois no alto|A roda-gigante parou. Há vinte e duas pessoas lá em cima, está ventando, e uma delas canta.|Descer um a um, à mão|qual5 fama7 t2|Duas horas de manivela. Todos os que desciam ajudavam a girar. A cantora desceu por último e deu bis.|Chamar os bombeiros|fama4 cx-1|Vieram com a escada. Um bombeiro reconheceu, na cabine nove, a ex-noiva. Demoraram um pouco mais.
trava_p|A trava que não fecha|Domingo lotado. A trava do lugar oito do brinquedo mais famoso não fecha direito.|Fechar o brinquedo|qual7 fama3 cx-2|Vaiaram. Na segunda, acharam a rachadura. Ninguém mais lembra da vaia, exceto vocês, com gratidão.|Fechar o lugar oito e reforçar o resto|qual3 cx2 t-1|Rodou com um lugar vazio. {a} não tirou os olhos dele até as onze.
rival_p|O parque da estrada|Um parque enorme armou a lona a três quilômetros. Tem laser, ar-condicionado e um dinossauro que cospe.|Fazer a noite de tudo a um real|mov8 fama5 cx-3|O dinossauro ficou cuspindo sozinho. O dono dele veio comer pastel.|Trocar ingressos com eles|fama6 mov5|Quem vai lá vem aqui. "Lá tem o dinossauro, aqui tem vocês", disse uma menina.
chuva_p|Cinco dias de chuva|Chove desde quarta. O carrossel gira vazio, com os cavalos brilhando.|Abrir assim mesmo, com capas de graça|mov4 fama6 cx-1|"Noite do pato." Quem veio não esquece. Quem não veio finge que foi.|Levar os números ao mercado coberto|mov3 fama5|O Capitão Parafuso vendeu alface. O verdureiro consertou, emocionado, a própria balança.
urso_pq|Dentro do urso|Quem está dentro do urso passou mal. As crianças veem o urso cair no meio da praça.|Virar cena: o Capitão socorre o urso|fama7 t3|"Ele só comeu mel demais!" Levaram-no em cortejo. Soro, sombra e um dia livre.|Tirar a cabeça e socorrer ali|qual4 t6 fama-1|Uma menina olhou, pensou e disse: "o urso tem uma moça de estimação".
fantas|O fantasma de verdade|Três pessoas juram ter visto, no trem-fantasma, uma senhora de azul que não é da equipe.|Procurar com luz acesa|qual3 t3|Era Dona Alba. Entra de graça pelos fundos há dois anos. "É fresquinho e ninguém me amola."|Anunciar no portão|mov8 fama3|Filas de assombro. Dona Alba pediu cachê e um azul melhor.
politico_pq|O alvará na véspera|Na véspera da abertura, o fiscal nega o alvará. Sugere, coçando a mão, que há um jeito.|Chamar a rádio para a porta|fama8 mov4|Às oito, o alvará apareceu. Às nove, o fiscal foi transferido. Abriram às cinco.|Procurar o chefe dele|qual4 fama4|O chefe tinha pedido a esposa em casamento na cabine "Saudade". Assinou em pé.
menino_pq>menino_pq2:5|O menino sem ingresso|Um menino ajuda a montar as barracas todo ano, em troca de voltas. Este ano pediu para ver o motor.|Ensinar a ele|fama6 t4|Desmontou, montou e ficou com o rosto preto de graxa e de alegria.|Dar um passe eterno|fama6 mov2|Guardou na carteira vazia. Usa mais para olhar.
<menino_pq2|O rapaz do motor|O menino que ajudava a montar as barracas voltou. É engenheiro, usa gravata e quer dar uma volta antes de falar.|Oferecer o barracão a ele|qual7 t5 cx-2|Tirou a gravata. Amarrou no cavalo sete.|Pedir que revise tudo e seguir amigos|qual6 fama4|Vem duas vezes por ano. Diz que é o protocolo. Grita no protocolo também.
noivos_pq|O casamento na roda|Um casal quer casar com cada padrinho numa cabine e o juiz de paz na de cima.|Fazer|cx6 fama7|O "aceito" saiu na descida. O "eu também", só na volta seguinte.|Fazer no carrossel, por segurança|cx4 fama5|O juiz ficou com o cavalo sete. Casou-os em movimento, com um pé no estribo.
acidente_p|O tombo do tapete|Um homem quebrou o braço no tapete voador. Tinha soltado a trava para acenar.|Pagar tudo e visitá-lo|fama7 cx-3|Ele assinou o gesso com vocês e acenou, com o outro braço.|Trocar todas as travas por outras que não se soltam|qual7 cx-5|Tentaram abrir de propósito, os mais teimosos da equipe. Ninguém conseguiu.
ladrao_pq|O bolso leve|Há um batedor de carteiras no parque. Já foram onze.|Pôr o mágico atrás dele|fama8 t4|O mágico voltou com as onze carteiras, o relógio do ladrão e o cinto.|Avisar no alto-falante|fama4 qual2|"Segurem os bolsos." Todos levaram a mão ao bolso. O ladrão viu, e {b} viu o ladrão.
crianca_pq|A criança que ninguém buscou|São onze e meia. Todas as crianças foram devolvidas, menos uma. Ela não chora.|Esperar com ela e chamar o conselho|fama9|Jantou com a equipe. A avó veio de madrugada, de três ônibus. Voltam toda temporada.|Ligar as luzes para ela|fama8 cx-1|O carrossel inteiro para uma só menina. Às duas, chegou a tia, correndo, com um sapato só.
velho_pq@1|O dono do cavalo sete|Um senhor de noventa anos diz que esculpiu o cavalo sete quando era aprendiz. Tem uma foto.|Dar a ele um pincel|fama9 qual3|Refez o olho. "Estava olhando para o lado errado há sessenta anos."|Pôr o nome dele numa placa|fama8|Leu com o dedo. Perguntou se podia sentar. O cavalo o reconheceu, dizem as crianças.
dino_pq@2|O dinossauro à venda|O parque da estrada faliu. O dinossauro que cospe está à venda, com defeito: não para de cuspir.|Comprar|mov6 cx-5 fama3|Virou bebedouro. Chamam de "Seu Osório", por alguém que ninguém revela.|Contratar a equipe que ficou sem trabalho|t7 fama7 cx-3|Trouxeram três números novos e um pastel de outra escola. Há debates.
sindico_p@1|O prédio ao lado|Fizeram um prédio ao lado do terreno. Os moradores compraram "vista para o parque" e reclamam do parque.|Convidar todos para uma noite|fama7 cx-1|O síndico enjoou no barco e ficou manso. Uma moradora pede que não apaguem as luzes cedo.|Baixar o som às dez|fama5 qual1 mov-1|As crianças do quinto andar acenam de pijama. O Capitão responde.
luz_pq@2|A conta de luz|A luz custa agora mais que o pessoal. {b} fez as contas duas vezes, com esperança.|Trocar tudo por lâmpadas econômicas|perda-5 cx-3|O amarelo mudou um pouco. Pintaram as lâmpadas de amarelo.|Pôr bicicletas que acendem o carrossel|fama7 mov4 perda-2|Os pais pedalam, os filhos giram. Dormem todos no carro.
tv_pq@2|O concurso na televisão|Um programa quer gravar aqui: vinte pessoas presas na roda-gigante por três dias.|Recusar|t4 fama3|Gravaram num shopping. A escada rolante ficou famosa.|Aceitar com médico e pastel|cx11 mov4 t-3|Venceu Dona Alba, de azul. Não tinha se inscrito.
celular_p@3|A cidade dos telefones|As crianças entram olhando para o telefone e saem olhando para o telefone.|Fazer uma chapelaria de telefones|fama8 mov-1|Devolvem no fim. Um pai esqueceu o dele por dois dias e escreveu agradecendo, à mão.|Criar uma caçada pelo parque|mov6 cx-2|O último sinal está debaixo do cavalo sete, e só se vê deitado no chão, olhando as lâmpadas.
velha_r@3|A roda condenada|O engenheiro diz que a velha roda-gigante só tem mais uma temporada.|Uma despedida grande|mov8 fama8|Doze mil pessoas. A última volta foi da equipe, sem luzes, com a cidade acesa em volta.|Refazer, peça por peça|qual8 cx-8 fama4|Dois invernos. É a mesma roda, embora nada nela seja o mesmo. Como todos.
estrada_p@4|O convite para viajar|Uma cidade distante, sem cinema nem praça, convida o parque por uma semana.|Ir, com tudo|fama11 cx-2 mov3|Montaram num campo de soja. No último dia, a cidade ajudou a desmontar, bem devagar.|Mandar o carrossel|fama8|Voltou com flores secas nas rédeas e um pedido escrito na lona: "de novo".
amor_pq@4|Os dois da cabine quatro|{a} e a pessoa da barraca ao lado, a das argolas, dividem o lanche todas as noites e juram que é economia.|Mandar os dois testarem a roda|t6 fama2|Testaram por quarenta minutos. "Está segura", disseram, vermelhos.|Não dizer nada e dobrar o pastel|t5|O pastel continuou sendo um só. Já o banco, também.
heranca_p@6|O bilhete na placa antiga|Atrás da placa que diz "diverssões" há um bilhete de quem fundou: "se der certo, me avisem".|Procurar a família e avisar|fama9 t4|O neto levou o recado ao cemitério, com um algodão-doce. Azul.|Escrever embaixo: "deu"|t7 fama4|Cada temporada, alguém acrescenta a data.
corte_pq@5|O terreno do hospital|Querem construir um hospital no terreno do parque. É o único que serve.|Ceder e mudar|fama14 cx3 mov-2|Acharam outro, com morro. Do quarto andar do hospital vê-se a roda. Pediram essa cláusula.|Dividir o terreno|fama10 cx4|A ala infantil dá para o carrossel. Dão alta mais cedo ou pedem para ficar, conforme.
gemea_p@2|A fila que virou bairro|Todo sábado, a fila do portão é das mesmas quarenta pessoas. Trazem cadeira, sopa e assunto. Ninguém tem pressa de entrar.|Pôr mesas e lampiões na fila|mov4 fama8 cx-1|Fundaram um clube. A sede é a fila. Abrem ata quando o portão atrasa.|Abrir uma hora antes só para eles|mov5 fama4|Entraram, olharam em volta e voltaram para fora. "Lá a gente conversa melhor."
gemeo_p@1|A volta que não acaba|Um homem deu quarenta voltas sozinho no barco. Paga cada uma, com o casaco dobrado no colo.|Sentar ao lado dele|fama8|O casaco era pequeno. Não disseram nada. Na quadragésima primeira, ele sorriu para o vento.|Deixar girar e não cobrar mais|fama7 cx-1|Quando saiu, deixou o casaco no cantinho dos perdidos. Serviu em alguém.
`
}));
