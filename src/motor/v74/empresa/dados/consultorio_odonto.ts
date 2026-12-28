/** VIDA 74 · Consultório odontológico: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('consultorio_odonto', {
lugares: `
cadeira|A cadeira|dentista luz relogio +cadeiras +espelho +tv +raiox
bancada|Bancada e moldes|bancada microscopio prateleirinha +escrivaninha +computador +balanca
espera|Sala de espera|cadeiras balcao planta +aquario +sofa +quadro +radio
esteril|Esterilização|lavatorio arquivo remedios +forno +geladeira +luz
porta|Na porta e fora|fachada poste carro +banco +arvore +barraca +crianca
`,
papeis: ["auxílio", "recepção", "prótese e limpeza"],
treino: "Mão leve|Crianças|Medo de dentista|Moldes|Canal|Raio-X|Esterilizar|Cor do dente|Conversar com quem não pode responder|Emergência|Escovação|Sorriso para foto",
obras: `
cadeira|A cadeira|nova||Trocar a cadeira|14|Reclina sem gemer. O paciente geme menos também.|qual4 mov2
cadeira|A cadeira|teto|nova|Pintar o teto|2|Tem um céu com sete pássaros. Todos os pacientes contam. Uns acham oito.|fama6
cadeira|A cadeira|fone|nova|Dar fones com música|2|Um paciente cantou de boca aberta. Só vogais.|fama5 mov2
cadeira|O motor|mudo||Comprar um motor silencioso|11|Metade do medo morava no barulho.|mov6 qual2
cadeira|O motor|laser|mudo|Trocar a broca por luz, quando der|19|"Já acabou?" "Já." "E a parte ruim?"|qual5 fama5 mov2
cadeira|A segunda sala|duas||Montar uma segunda cadeira|21|Enquanto uma dorme, a outra conversa.|renda8 mov4
bancada|Os moldes|massa||Trocar a massa dos moldes|3|A nova tem gosto de menta. A antiga tinha gosto de parede.|qual2 fama3
bancada|Os moldes|digital|massa|Comprar uma câmera que lê a boca|18|O paciente viu os próprios molares girando no ar e pediu cópia.|qual5 mov3
bancada|As próteses|lab||Montar um pequeno laboratório|13|Os dentes ficam prontos aqui, um por um, com nome.|renda7 qual3
bancada|As próteses|cor|lab|Ter quarenta tons de branco|3|{c} distingue "nuvem" de "nuvem cansada".|qual4
espera|A espera|luz||Tirar a luz branca da sala de espera|2|Parecia um interrogatório com revistas.|fama4 mov1
espera|A espera|aquario|luz|Pôr um aquário|4|Há um peixe com dentes. As crianças são levadas até ele.|fama5 mov2
espera|A espera|crianca|luz|Fazer um canto com um jacaré de brinquedo|2|Quem escova os dentes do jacaré perde o medo. Quase sempre, um dedo também.|fama6 mov2
espera|A agenda|dor||Guardar uma vaga por dia para dor|2|Dor de dente não marca hora.|fama8 mov2
espera|A agenda|noite|dor|Atender à noite duas vezes por semana|4|Os garçons sorriem mais, agora.|mov5 renda3
esteril|A esterilização|vapor||Comprar uma autoclave nova|10|Um passarinho de papel entrou por engano e saiu estéril.|qual5
esteril|A esterilização|janela|vapor|Mostrar a limpeza por um vidro|2|As pessoas param e respiram melhor.|fama6
esteril|Os materiais|gaveta||Um kit fechado para cada pessoa|3|"Este é só meu?" "Só seu."|qual4 fama2
esteril|Os materiais|menos|gaveta|Aproveitar melhor o material|1|Jogavam fora metade de cada tubo. Como em casa.|perda-4
porta|A frente|dente||Pendurar um dente na fachada|3|Tem um metro. Um bêbado pediu desculpas a ele.|mov4 fama2
porta|A frente|rampa|dente|Fazer rampa e porta larga|5|Dona Iolanda não ia ao dentista havia nove anos. Era o degrau.|fama7 mov2
porta|A escola|escova||Levar escovas às escolas|3|São trezentas. As crianças ensinaram os pais, sem piedade.|fama7
porta|A escola|onibus|escova|Montar um consultório num ônibus|20|Para onde não há dentista, vai uma cadeira.|fama10 renda3
porta|O convênio|sindicato||Fazer um acordo com os sindicatos|2|Vieram os estivadores. Um deles segurou a mão de {b} e quase a levou.|mov6 cx2
porta|O convênio|parcela|sindicato|Parcelar sem susto|1|"Um dente por mês" virou o nome do plano.|mov5 fama3
`,
ano: {
cadeira: ["Na cadeira", `
Contar uma história por paciente, sempre no meio|Voltam para saber o fim. Trazem o fio dental em dia.|fama6 mov2
Atender uma pessoa que não vem há vinte anos|Pediu desculpas ao entrar. Ninguém ralhou. Voltou na semana seguinte.|fama8
Combinar um sinal: mão levantada, parou|Levantaram menos do que se esperava. Bastava poder.|fama7
Fazer um dia só de crianças|Oito pequenos, um choro, sete "de novo!".|fama6 mov2
Tirar o siso de um campeão de luta|Desmaiou antes da anestesia. Pediu sigilo.|cx4 fama3
Pôr um dente que faltava há quarenta anos|Seu Moacir riu de boca aberta para o vidro do ônibus.|fama8
Trabalhar uma manhã em silêncio|Ouviram os pássaros. Os de verdade.|qual3 t2
Clarear os dentes de uma noiva|O noivo pediu também, por comparação.|cx5 fama2
Consertar o dente de um trompetista|Tocou ali mesmo, para testar. Um dó cristalino.|fama5 cx2
Arrumar a mordida de um boxeador|"Agora posso perder", disse.|cx3 fama3
Ensinar a escovar com um dente gigante|A escova é uma vassoura. Todos entenderam os cantos.|fama5 qual1
Salvar um dente que caiu no futebol|Veio num copo de leite. O pai tomou o outro copo, de nervoso.|fama7
Tratar um ator na véspera da estreia|A fala do terceiro ato voltou a ter "s".|cx4 fama3
Contar os pássaros do teto com a paciente|Pela primeira vez, alguém viu o oitavo. É uma mancha. Ficou.|fama4 t2
Atender uma avó de cento e um anos|Tem todos os dentes. Veio mostrar.|fama6
Fazer um canal sem ninguém perceber|"Era só isso?" Vinte anos de medo, quarenta minutos.|fama7 qual2
`],
bancada: ["Na bancada", `
Copiar o sorriso de uma foto antiga|A foto tinha trinta anos; o sorriso, dez, quando saiu daqui.|fama6 cx3
Fazer uma dentadura com uma falhinha|"A minha tinha uma falha aqui. Quero de volta." Ficou perfeita.|fama8
Refazer uma coroa por meio milímetro|Ninguém notaria. {c} notaria.|qual5
Esculpir um dente em sabão com os estudantes|O chão ficou perigoso e perfumado.|qual2 t2
Fazer protetores para o time de rúgbi|Um deles pediu com presas.|cx4 fama3
Criar um aparelho que ninguém vê|O adolescente sorriu na foto da escola. A mãe quase não reconheceu.|cx6 qual2
Estudar os dentes de uma múmia do museu|Tinha uma cárie e, pela cara, ainda doía.|fama6 qual1
Fazer uma coleção de moldes|A prateleira inteira parece estar rindo de alguém.|fama4
Reaproveitar o ouro de uma ponte antiga|Virou um pingente. A família sorri de volta.|fama5 cx1
Testar cimentos novos|Um não solta. Nem quando deve.|qual3 cx-1
Fazer dentes para um vampiro de teatro|Assustaram a figurinista e um entregador.|cx3 fama4
Guardar os dentes de leite do bairro|Cada um num envelope, com o recado para a fada.|fama7
Consertar uma dentadura mordida pelo cachorro|O cachorro sorriu primeiro.|cx2 fama4
Medir o tom de cem dentes|O bairro tem, em média, a cor "terça-feira".|qual3 fama1
Fazer um sorriso de verdade para um palhaço|Chorou. Borrou a maquiagem de alegria.|fama7
Mostrar ao paciente o antes, sem espelho cruel|Olharam juntos, com calma. Decidiram juntos.|qual4 fama4
`],
espera: ["Na sala de espera", `
Tocar jazz em vez da rádio de notícias|A pressão da sala caiu.|fama5
Dar uma bala sem açúcar e uma piada|A piada era a parte amarga.|fama4
Pôr um livro de medos|"Tenho medo do barulho." Embaixo, outra letra: "eu cantava".|fama7
Fazer a tarde dos avós sem dente|Comeram milho cozido no fim. Dois choraram na espiga.|fama8
Convidar um mágico|Tirou uma escova de trás da orelha do gerente do banco.|fama5 mov1
Ligar à noite para quem fez cirurgia|"Tomou sorvete?" "Três." "Está ótimo."|fama7
Colocar retratos de sorrisos imperfeitos|Há uma janela, uma presa e uma falha com assobio.|fama7
Marcar os irmãos no mesmo dia|Um segurou a mão do outro. Trocaram na vez.|fama5 mov2
Explicar o preço com um desenho|O orçamento parou de dar mais medo que a agulha.|fama5 mov2
Fazer um chá para quem chega cedo demais|Chegam cedo por medo. O chá sabe disso.|fama5
Adotar um gato de recepção|Mostra os dentes a todos, em bocejos exemplares.|fama5 mov1
Trocar receitas de sopa para depois da cirurgia|São vinte e oito. A de abóbora tem fã-clube.|fama5
Montar um presépio com escovas|Os reis trazem ouro, incenso e fio dental.|fama4
Contar quem faltou e por quê|Quase todos: medo. Mandaram uma foto do teto pintado.|mov4 fama2
Fazer uma fila de amigos: traga alguém com medo|Vieram em duplas, como numa roda-gigante.|mov5 fama3
Pôr uma mensagem no espelho da saída|"Esse sorriso é novo?" Todo mundo para um segundo.|fama6
`],
esteril: ["Nos bastidores", `
Revisar cada instrumento um por um|Um espelhinho tinha servido a três gerações. Aposentaram com brinde.|qual4 perda-1
Fazer um teste surpresa de limpeza|{b} passou o dedo, a luz e a sobrancelha.|qual5
Estudar uma anestesia que não dói|Aplicaram um no outro. Ninguém falou direito até as três.|qual4 t2
Comprar junto com outros dentistas|São seis rivais e uma caixa enorme de algodão.|perda-3 cx2
Arrumar as gavetas no escuro, por aposta|{a} acertou tudo e ainda achou uma lanterna.|t3 qual1
Cuidar das costas da equipe|Cadeiras novas e um alongamento que parece briga com uma vespa.|t7
Fazer um estoque para emergências|No feriado, só esta porta tinha o que precisava.|qual2 fama3
Contar os algodões|Terminaram em 3.112, ou recomeçaram ali.|perda-2
Trocar o cheiro do consultório|Tiraram o cravo. As pessoas pararam de prender o fôlego na escada.|mov4 fama2
Aprender a hipnotizar, com um curso sério|Funcionou no terceiro paciente e no professor.|qual3 fama2
Separar o lixo com cuidado|O caminhão especial tem um motorista que gosta de café.|qual2
Anotar o que doeu e o que não doeu|A lista do que doeu diminui a cada mês.|qual5
Fazer um estágio com um dentista de zoológico|Escovaram um hipopótamo. O hipopótamo cobra retorno.|t4 fama4
Medir quanto tempo cada um fica de boca aberta|Muito. Inventaram pausas.|fama5 qual2
Limpar tudo com música alta aos sábados|A autoclave marca o compasso.|t4 qual1
Trocar de lugar: a equipe na cadeira|{c} pediu a mão de alguém. Entenderam muita coisa.|qual4 t3
`],
porta: ["Fora do consultório", `
Trocar doces por brinquedos na festa das crianças|Quarenta quilos de bala. Doaram ao concorrente, por graça.|fama5
Ensinar a escovar os dentes numa aldeia|As crianças usaram a escova também nos cachorros.|fama8 cx-1
Fazer dentaduras para um asilo|Na festa, serviram torresmo.|fama10 cx-2
Examinar as crianças da creche|Um dente mole caiu na hora. Aplausos e fada.|fama7
Tratar os dentes dos cavalos da polícia, com o veterinário|A cadeira não coube. O cavalo, sim, no quintal.|fama5 cx1
Ir ao presídio uma vez por mês|"Faz anos que ninguém encosta em mim sem ser para prender."|fama9
Falar no rádio sobre fio dental|Os ouvintes ligaram para confessar.|fama5 mov2
Correr a maratona vestidos de dentes|O siso chegou por último e torto.|fama6
Consertar o sorriso de quem procura emprego|Doze pessoas. Nove ligaram com a notícia.|fama10 cx-1
Fazer um campeonato de escovação no parque|Três minutos, sem trapaça. Ganhou uma ruiva banguela.|fama6 mov1
Pôr flúor na água, com a prefeitura|Vai aparecer daqui a dez anos, no que não vai aparecer.|fama7
Doar escovas nas enchentes|Ninguém pensa nas escovas. Agradeceram como se fossem casas.|fama7 cx-1
Visitar pacientes que não saem da cama|A luz é uma lanterna; a cadeira, um travesseiro.|fama8
Vender maçãs na porta|O açougueiro comprou uma e mordeu, provocador.|cx2 fama3
Montar um teatro com o jacaré|O jacaré esqueceu o texto e comeu o figurino.|fama6
Reunir os dentistas da cidade para um dia de graça|Uma fila de seis quadras. Terminaram com as luzes dos carros.|fama10 cx-1
`]
},
tarefas: `
Pedir que {n} segure a mão de quem está com medo|A mão de {n} ficou dormente e feliz.|fama6
Pedir que {n} acalme a criança que mordeu|Pediram desculpas mútuas e trocaram adesivos.|fama5
Pedir que {n} ache a cor exata daquele dente|Foi até a janela, voltou, e disse: "manhã de maio".|qual4
Pedir que {n} organize as fichas|O Seu Cláudio tem três fichas e trinta e um dentes.|qual2
Pedir que {n} cobre quem esqueceu|Ligou perguntando do dente. Falaram do dente. Pagaram.|cx4
Pedir que {n} prepare tudo antes de cada paciente|A mão encontra o que procura antes de procurar.|qual3 mov1
Pedir que {n} faça um molde difícil|O paciente riu no meio. O molde riu junto.|qual2 fama2
Pedir que {n} ensine o fio dental a um adolescente|Usou a guitarra como exemplo. Seis cordas, trinta e dois dentes.|fama5
Pedir que {n} atenda a dor das sete da noite|Ficou até as nove. A dor foi embora às oito.|fama6 cx2
Pedir que {n} conte a história do dente da fada|Improvisou um sindicato das fadas.|fama5
Pedir que {n} escolha as músicas da cadeira|Nada com percussão. Aprenderam rápido.|fama4 qual1
Pedir que {n} visite a escola com o jacaré|Trinta e uma escovas e um dedo mordido, por graça.|fama6 mov1
Pedir que {n} pesquise os materiais novos|Leu, testou num copo e descartou dois.|qual4
Pedir que {n} arrume a bancada|Encontrou um incisivo que alguém procurava desde março.|perda-2 qual1
Pedir que {n} explique o tratamento sem assustar|Usou uma casa com telhado, goteira e pedreiro.|fama6 qual1
Pedir que {n} ligue para os operados da semana|Um respondeu só com vogais. Tudo certo.|fama5
Pedir que {n} negocie com o fornecedor|O homem sorriu, e {n} viu a cárie. Trocaram favores.|cx3 qual1
Pedir que {n} cuide do aquário|O peixe com dentes sorri para {n}, e só para {n}.|fama3 eu5
Pedir que {n} convença alguém a não arrancar|O dente ficou. O paciente também, por dez anos.|qual4 fama4
Pedir que {n} faça a foto do sorriso final|Pediu que pensasse em alguém. Saiu melhor que o dente.|fama6
`,
personas: `
Conversa com quem não pode responder|Pergunta, espera e responde pelos olhos.|Sabe a opinião política de todos pela sobrancelha.|Tem uma lista de assuntos para trinta, quarenta e noventa minutos.|Quer fazer um curso com crianças autistas.|Pagar o curso|4|fama9 qual2 eu18|O primeiro menino levou quatro visitas para sentar. Na quinta, sentou {n} na cadeira e fez de dentista.
Esculpe dentes como quem faz joia|Usa uma lupa e prende a respiração.|Reconhece um trabalho seu num sorriso de ônibus.|Tem uma dentadura de pinguim na estante, "por encomenda de ninguém".|Quer um forno melhor para a cerâmica.|Comprar o forno|9|qual6 renda3 eu20|O primeiro dente saiu tão vivo que {n} conferiu se não estava quente de boca.
Já teve pavor de dentista|Fugiu pela janela aos nove anos. Era um segundo andar.|Entende quem treme no corredor, e treme junto, de leve.|Diz a verdade: "vai apertar, não vai doer". E não dói.|Quer uma hora só para quem tem pavor.|Abrir a hora do medo|2|fama9 mov3 eu18|A primeira consulta foi na calçada. A sexta, na cadeira. A sétima, dormindo.
Recebe todos como visita|"Entre, senta, quer água?" A água é morna, por causa dos sensíveis.|Decorou o nome dos netos de todos, com os dentes que faltam.|Guarda uma agulha e linha para botões de pacientes nervosos.|Quer trocar o interfone por uma porta aberta.|Abrir a frente|3|fama7 mov2 eu22|Um cachorro foi o primeiro a entrar. Tem bons dentes.
Limpa como quem reza|O instrumento passa três vezes pela mão e uma pelo coração.|Encontrou uma falha na máquina pelo cheiro do vapor.|Usa luvas até para o sanduíche.|Quer ensinar limpeza nas cozinhas da rua.|Dar as tardes de segunda|1|fama7 qual2 eu18|Os restaurantes da quadra brilham. Um deles batizou um prato de "Autoclave".
Ri alto e contagia|A gargalhada atravessa a parede e a anestesia.|Consegue fazer rir alguém de boca aberta. É quase proibido.|Mostra os próprios dentes tortos com orgulho.|Quer fazer um mural de risadas.|Fotografar os pacientes rindo|2|fama8 mov2 eu22|São duzentas fotos. Ninguém está bonito e todos estão lindos.
`,
papo: `
Disse que se conhece a infância de alguém pelos molares.
Contou de um homem que voltou só para dizer que tinha comido uma maçã.
Acha que o fio dental é a mentira mais contada do mundo.
Sonhou que tinha quarenta e quatro dentes e nenhum era seu.
Perguntou de quem você herdou o sorriso. Reparou antes de você responder.
Diz que o silêncio depois do motor é a melhor música da cidade.
`,
sit: `
ouro|O dente de ouro|Um senhor quer arrancar o dente de ouro para pagar o enterro do irmão.|Pagar o enterro e deixar o dente|fama9 cx-2|Sorri na missa. O ouro brilhou no lugar certo.|Trocar por um de porcelana e comprar o ouro|fama6 cx-1|O dele está guardado, com o nome. Pode voltar quando quiser.
errado_o|O dente do lado|{a} preparou o lado errado. Notaram com a broca no ar.|Contar ao paciente e rir com ele|fama5 qual3|Ele escreveu "NÃO É ESTE" na bochecha, na visita seguinte.|Criar a regra dos três olhares|qual6|Todos apontam juntos. Parece um time antes do jogo.
modelo_o|Os dentes perfeitos|Uma moça de vinte anos quer lixar todos os dentes, saudáveis, para ficarem iguais aos de uma atriz.|Recusar e mostrar os dela no espelho|qual4 fama6|Levou uma semana. Voltou para uma limpeza e um agradecimento seco.|Oferecer um clareamento|cx4 fama3|Achou-se. A atriz, soube-se depois, usa dentadura.
crianca_o|O menino que não abre a boca|Um menino está sentado há uma hora, de boca fechada, olhando o jacaré.|Sentar no chão e tratar o jacaré|fama8|Às quatro, abriu um pouquinho, "só para o jacaré ver".|Marcar outro dia, só para ele olhar|fama6 t1|Veio três vezes olhar. Na quarta, trouxe um lenço e coragem.
falso_o|O dente na sopa|Um cliente do restaurante achou um dente na sopa. Dizem que a coroa é sua.|Examinar com calma|qual4 fama3|Era dele mesmo, do cliente. Engoliu a reclamação, e quase o dente.|Pagar a sopa|fama3 cx-1|Descobriram depois. O restaurante mandou sopa. Coaram.
porteiro_o|O dente do porteiro|O porteiro do prédio não sorri há anos. Todos acham que é bravo.|Oferecer o tratamento|fama9 cx-2|O prédio descobriu que ele conta piadas.|Fazer um acordo: um dente por mês|fama7|A cada mês, o "bom dia" ganhou uma sílaba.
convenio_o|A tabela|Um convênio quer pagar por limpeza o preço de um pastel.|Recusar|qual3 fama2|Alguns pacientes foram. Voltaram com histórias e o pastel.|Aceitar nas horas vazias|mov6 cx2 t-3|Encheram as horas vazias. Não sobrou hora para pensar.
festa_o|A noiva banguela|Dez da manhã. A noiva caiu na escada: falta o dente da frente. Casa às quatro.|Abrir no domingo|fama10 cx2|Colou às três e vinte. Avisaram: nada de maçã. Ela mordeu o noivo.|Fazer um provisório em uma hora|fama7 qual1|Caiu no brinde. Ela riu com a falha e a foto é a preferida.
dor_o>dor_o2:1|A dor da madrugada|Três da manhã, um homem dorme na sua porta com a mão no rosto. Não tem dinheiro.|Abrir agora|fama9|Dormiu na cadeira depois. Deixou uma promessa num guardanapo.|Dar remédio e a primeira hora|fama6|Às sete, já tinha varrido a calçada inteira.
<dor_o2|O guardanapo|O homem da calçada voltou, de camisa passada. Traz um guardanapo e uma caixa de ferramentas.|Aceitar que ele conserte a porta|fama6 qual1|Consertou a porta, a torneira e o jacaré.|Contratar para cuidar da casa|t5 fama7|O consultório não range mais em lugar nenhum.
ator_o|O sorriso na novela|Um galã quer os dentes branquíssimos. Dá para vê-los da rua.|Convencê-lo de um tom humano|qual4 cx4 fama3|Continuou galã. Pararam de rir na cena triste.|Fazer o que pede|cx9 fama2|O diretor passou a filmar com óculos escuros.
receita_o|O açúcar da escola|A cantina da escola só vende doce. As crianças chegam aqui em ônibus.|Falar com a dona da cantina|fama8|Vende maçã com canela agora. Diz que a ideia foi do marido.|Tratar e fingir que não|cx5 fama-2|Encheram a agenda e a consciência de {b}.
luva_o|O corte na luva|{b} furou o dedo com um instrumento usado.|Parar tudo e ir ao hospital juntos|t8 qual3|Três meses de espera. Deu nada. Respiraram todos no mesmo dia.|Seguir o protocolo e ficar por perto|t6 qual4|A cada exame, um chocolate. Foram seis chocolates.
moda_o|A moda dos ferrinhos|Os adolescentes querem aparelho sem precisar, por moda.|Explicar por que não|fama4 qual4|Uma turma inteira foi embora. As mães voltaram com flores.|Vender uns de mentira, que saem|cx5 fama3|Duraram até o primeiro churro.
velho_o|Cem anos e um dente|Dona Mercedes tem cem anos e um único dente. Quer salvá-lo.|Tratar como se fosse o primeiro|fama9|Demorou uma tarde. Chama-se Horácio, e tem retorno em março.|Fazer companhia ao dente|fama7 cx-1|Horácio ganhou trinta e um vizinhos. Diz que são barulhentos.
rival_o@1|O dentista dos cartazes|Abriu ao lado um consultório com cartazes e "sorriso novo em um dia".|Seguir devagar e bem|qual4 fama4|O sorriso novo de lá durou um dia. Vieram buscar o antigo.|Fazer cartazes também|cx-3 mov5|O jacaré ficou bem no cartaz. Levou proposta do vizinho.
anestesia_o|A anestesia que não pega|Uma paciente avisa: anestesia não funciona nela. Ninguém nunca acreditou.|Acreditar|fama9 qual3|Era verdade. Tentaram outra. Ela chorou, sem dor, pela primeira vez.|Testar com cuidado|qual5 fama4|Um em mil. Era ela. Avisaram o hospital, por escrito.
formando_o@2|{a} quer estudar|{a} quer fazer faculdade de odontologia e tem vergonha de dizer que vai sair às cinco.|Mudar os horários e dar os livros|t9 cx-2 qual2|Pratica em batatas. As batatas têm ótimas restaurações.|Prometer a vaga para quando se formar|t8 fama3|O jaleco já está bordado, na gaveta de baixo.
museu_o@3|A cadeira do avô|Acharam num porão uma cadeira de dentista de manivela, dos anos antigos.|Restaurar e pôr na espera|fama6 mov2 cx-1|Sentam, olham o pedal e agradecem ter nascido depois.|Doar ao museu|fama6|Fica ao lado das armaduras. Dá mais medo.
filha_o@1|A menina que range|Uma menina gasta os dentes dormindo. Os pais só querem a placa.|Perguntar o que acontece de noite|fama8 qual2|Os pais discutiam na cozinha. Passaram a discutir menos, e de dia.|Fazer a placa e um desenho com ela|cx1 fama5|O desenho tinha uma casa com a boca aberta. Mostraram aos pais.
greve_od@2|O torno de {c}|A máquina de {c} é velha, quente e perigosa. {c} não quer mais ligar aquilo.|Comprar outra, já|cx-7 t9 qual3|A velha virou base de mesa. {c} põe os pés em cima.|Mandar consertar|cx-2 t2|Parou de novo em junho. Compraram em junho.
rosto_o@3|O rosto depois do acidente|Um rapaz perdeu parte do rosto num acidente. O hospital fez o possível. Ele não sai de casa.|Fazer com {c} o que falta|fama12 qual4 cx-2|Foram oito meses. No fim, foi à padaria. Só isso. À padaria.|Reunir colegas de outras cidades|fama10 qual5|Seis pessoas em volta de um sorriso. Ele deu a primeira risada torta e ninguém corrigiu.
cobra_o@4|A clínica das trinta cadeiras|Uma rede quer o seu ponto, a sua lista e o seu jacaré.|Recusar|fama5 t7|O jacaré não assinou.|Vender e ficar no comando|cx20 t-5 qual-2|Trinta cadeiras em fila. Ninguém lembra mais do nome dos netos.
livro_o@5|A fada em greve|Uma menina escreveu à fada do dente: faz três noites e nada. A carta veio parar aqui.|Responder como a fada|fama9 t4|"Muito trabalho na sua rua. Desculpe. Aqui vai com juros."|Avisar os pais|fama5|Eles tinham esquecido. A fada apareceu com um bilhete e olheiras.
adeus_o@6|O último paciente do Seu Arlindo|O dentista mais velho da cidade se aposenta e quer que o último paciente dele seja você.|Sentar na cadeira|fama6 t3|Não encontrou nada. Ficou olhando mais um pouco, "por garantia".|Dar a ele uma festa com pipoca|fama7 cx-1|Pipoca, a inimiga. Comeu duas tigelas e deu gargalhadas.
dentes_o@1|O colar do pescador|Um pescador traz um dente enorme que achou no mar. Quer saber de quem é.|Mandar ao museu|fama7|De um bicho de quinze metros e quinze milhões de anos. Sem cáries.|Estudar aqui e pôr na estante|fama5 mov2|Está ao lado do de leite do filho do padeiro. Ficam bem juntos.
`
}));
