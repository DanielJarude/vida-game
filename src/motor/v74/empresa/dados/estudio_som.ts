/** VIDA 74 · Estúdio de gravação: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('estudio_som', {
lugares: `
tecnica|A técnica|mesadesom cadeiras relogio +computador +tela +luz +sofa
sala|A sala de gravar|bateria piano microfone +microfone +luz +piano +cones
cabine|A cabine de voz|microfone banco luz +poltrona +planta +quadro +espelho
arquivo|Fitas e instrumentos|estante caixas ferramentas +bancada +cofre +radio +estante
cafe|A copa e a porta|sofa cafeteira quadros +poltrona +trofeu +geladeira +carro
`,
papeis: ["mesa de som", "captação", "agenda"],
treino: "Mixagem|Microfones|Afinação|Produção|Bateria|Voz|Edição de som|Arranjo|Consertar equipamento|Lidar com artistas|Ouvir|Paciência",
obras: `
tecnica|A mesa|limpar||Limpar a mesa de som canal por canal|2|O canal nove chiava desde um refrigerante. Saiu a tampinha.|qual4
tecnica|A mesa|nova|limpar|Comprar uma mesa grande|24|Tem quarenta e oito canais e um botão que ninguém confessa não conhecer.|qual6 mov3
tecnica|As caixas|caixas||Trocar as caixas de escuta|11|Ouviram os discos antigos e pediram desculpas a alguns.|qual5
tecnica|As caixas|ruim|caixas|Pôr também uma caixinha ruim|1|Se a música sobrevive nela, sobrevive em qualquer ônibus.|qual4 t2
sala|A sala|espuma||Tratar as paredes|9|O eco se mudou para o banheiro. Usam o banheiro.|qual5
sala|A sala|porta|espuma|Instalar uma porta dupla|7|O caminhão do gás já não faz participação especial.|qual4
sala|Os instrumentos|piano||Comprar um piano de armário|13|Uma tecla prende quando chove. Compuseram uma música para ela.|renda5 qual3
sala|Os instrumentos|bateria|piano|Montar uma bateria da casa|8|O vizinho tem agora um horário e um bolo semanal.|mov4 qual2
sala|Os instrumentos|orquestra|espuma|Abrir espaço para cordas|12|Doze violinos cabem, se os arcos concordarem.|renda7 fama3
cabine|A cabine|micro||Comprar um microfone muito bom|10|Capta a respiração, o anel e a mentira.|qual6
cabine|A cabine|escuro|micro|Deixar a luz quase apagada|1|Cantam melhor quando não se veem.|qual4 fama2
cabine|A cabine|locucao|micro|Gravar narração e propaganda|4|A voz do iogurte paga o disco dos meninos.|renda9 mov3
cabine|O conforto|vento||Pôr ar que não faz barulho|7|Antes, escolhia-se entre suar e gravar.|qual3 mov2
arquivo|As fitas|ordem||Catalogar as fitas|2|Uma se chama "não ouvir". Ouviram.|qual3 perda-2
arquivo|As fitas|digital|ordem|Copiar tudo antes que se apague|8|Salvaram trezentas vozes. Umas quarenta já não têm dono vivo.|fama7 qual3
arquivo|As fitas|selo|digital|Lançar um selo próprio|11|O primeiro disco vendeu noventa cópias a noventa fanáticos.|renda7 fama6
arquivo|A bancada|solda||Montar uma bancada de conserto|4|{c} ressuscitou um amplificador com um prego e fé.|perda-4 qual2
arquivo|A bancada|aluga|solda|Alugar instrumentos|3|O contrabaixo volta sempre com uma história.|renda7
cafe|A copa|cafe||Ter café a noite inteira|2|Três bandas se formaram na fila da garrafa.|mov3 t4
cafe|A copa|sofa|cafe|Comprar um sofá que aguente bateristas|4|Aguentou dois. O terceiro caiu, no tempo certo.|t4 fama2
cafe|A porta|noite||Cobrar menos de madrugada|1|Das duas às seis só vem gente apaixonada ou padeiros.|renda6 mov4
cafe|A porta|bairro|noite|Dar uma tarde por mês às bandas do bairro|1|Uma delas tem quatro guitarras e nenhuma música.|fama8 mov2
cafe|A porta|curso|bairro|Ensinar gravação|4|A primeira aula é uma hora de silêncio.|renda6 fama4
cafe|A porta|carro|noite|Montar um estúdio dentro do carro|15|Gravaram um coral na serra e um grilo que não estava na lista.|renda7 fama5
cafe|A parede|disco||Pendurar os discos gravados aqui|1|Há um espaço vazio no meio. Toda banda olha para ele.|fama5 mov2
`,
ano: {
tecnica: ["Na mesa de som", `
Refazer a mixagem que ninguém pediu|Subiram a voz meio ponto. O cantor telefonou da estrada, chorando.|fama6 qual3
Gravar um disco inteiro num dia|Às nove, nervosos. Às nove da noite, sem voz e com disco.|cx6 qual2
Achar o chiado|Morava na lâmpada.|qual5
Tirar tudo o que sobra de uma música|Ficaram uma voz e um pé batendo. Era isso.|qual6
Mixar de olhos fechados|{a} moveu o botão errado e acertou.|qual4 t3
Ouvir o disco pronto no carro de alguém|Na segunda esquina, voltaram para baixar o grave.|qual5
Salvar uma gravação feita num celeiro|A coruja entrou no segundo refrão, afinada.|cx4 fama3
Copiar o som de um disco antigo|Era a parede de um corredor. Acharam um corredor.|qual5 t2
Fazer uma versão para dormir|A equipe testou. Acordaram com o telefone.|cx4 t4
Convidar um surdo para sentir o grave|Pôs a mão na caixa e pediu mais à esquerda. Tinha razão.|fama8 qual2
Devolver a alma a uma música perfeita|Deixaram a voz falhar no verso três.|qual5
Trabalhar uma noite sem computador|Cortaram fita com lâmina e prenderam a respiração.|qual4 t2
Mostrar a mesma música em cinco volumes|No mais baixo, alguém chorou.|qual4 fama2
Mixar um jogo de futebol|A torcida é o instrumento mais difícil de afinar.|cx6
Ensinar uma banda a tocar mais baixo|O baterista descobriu que tinha pulsos.|qual4 fama3
Terminar um disco parado há seis anos|Faltava um pandeiro. Só um pandeiro.|fama7 cx3
`],
sala: ["Na sala de gravar", `
Gravar todos ao mesmo tempo, como antes|Erraram juntos. É bonito, errar junto.|qual5 t3
Gravar um coral de crianças|Vinte e nove afinadas e um menino muito entusiasmado. Ele ficou.|fama8 cx2
Afinar a bateria por duas horas|Bateu uma vez. Todos disseram "ah".|qual5
Gravar com panelas|A de pressão pediu solo.|fama4 t4
Juntar um violeiro e um DJ|Olharam-se por uma hora. Depois foi difícil parar.|fama7 mov2
Gravar um grupo que não fala a mesma língua|Contaram até quatro nos dedos.|fama6 qual2
Fazer a sala soar como uma igreja|Usaram um balde, um corredor e respeito.|qual5
Gravar uma sanfona de cem anos|Tem uma nota que ninguém mais fabrica.|qual4 fama4
Aceitar uma banda péssima|Pagaram adiantado e saíram menos péssimos. Um pouco.|cx5 t2
Gravar um velório alegre|A família tocou o que ele gostava. Ninguém pediu para repetir.|fama8
Microfonar um sapateador|O melhor lugar era dentro do sapato.|qual4 t3
Gravar chuva no telhado para um disco|Esperaram onze dias. Choveu na folga.|qual3 fama3
Reunir uma banda separada há vinte anos|Discutiram às dez, tocaram às onze, ninguém lembrou do quê.|fama8 cx3
Dar o solo a quem nunca teve|O baixista fechou os olhos. Os outros abriram os deles.|t5 fama3
Gravar um disco num só fôlego, sem parar|No minuto trinta caiu uma baqueta. Está lá.|qual5 cx2
Desmontar o piano para limpar|Uma ficha de ônibus, um dente de leite e um lá desafinado.|qual4 perda-2
`],
cabine: ["Na cabine de voz", `
Gravar um pedido de casamento|Vinte e sete tentativas. Ela aceitou a que tinha soluço.|fama6 cx2
Fazer um cantor tímido esquecer que grava|"Só para testar o microfone." Era a definitiva.|qual5
Gravar um livro para cegos|Quarenta horas. {b} chorou no capítulo nove, fora do microfone.|fama10
Dublar um cachorro de desenho|Três atores latiram. Contrataram o entregador.|cx5 t4
Tirar um resfriado de uma voz|Chá, manta e a música em outro tom. Ficou melhor no outro tom.|qual4
Gravar a voz de alguém que vai perdê-la|Ele leu uma lista de nomes da família. Só isso, muito bem lido.|fama12
Descobrir uma voz na recepção|A moça da entrega cantarolava. Pararam tudo.|fama7 mov3
Gravar um poeta que não sabe parar|O disco tem dois volumes e um pedido de água.|fama4 cx2
Fazer uma cantora rir antes do refrão|Dá para ouvir o sorriso na segunda sílaba.|qual5
Gravar avisos para a rodoviária|"Plataforma seis" nunca soou tão romântica.|cx6 fama3
Cantar de costas para o vidro|Sem plateia, a nota alta apareceu.|qual4 fama2
Gravar um avô contando histórias|O relógio de parede dele também está na fita. Deixaram.|fama9
Ensinar a respirar|O tenor desmaiou de leve. Depois, foi ótimo.|qual4 t2
Fazer o anúncio de um circo|O palhaço quis voz séria. Deu medo.|cx5 fama2
Gravar o silêncio da cabine|Dura quatro minutos. Venderam para um filme.|cx4 qual3
Regravar só uma palavra|Era "volta". Levou a tarde toda.|qual5
`],
arquivo: ["Entre fitas e instrumentos", `
Ouvir a fita chamada "não ouvir"|Um cantor famoso, desafinado, pedindo perdão à irmã. Mandaram para a irmã.|fama8
Achar uma gravação que se dizia perdida|Estava na caixa das extensões.|fama9 qual2
Fazer um disco com o que sobrou de outros|Tosses, contagens e "de novo". É ótimo.|fama6 cx3
Consertar um rádio de válvula|Pegou uma estação que saiu do ar há anos. Ou parecia.|t4 perda-2
Devolver demos a bandas que desistiram|Uma delas voltou a ensaiar na mesma semana.|fama8 mov2
Forno de fitas: secar para salvar|Assaram a 54 graus. Ninguém provou, mas pensaram.|qual4 fama3
Trocar as cordas de todos os violões|Vinte e dois. O último já tocava sozinho, de alívio.|qual3 t2
Comprar um lote de instrumentos quebrados|Uma tuba, meio violino e um triângulo intacto.|perda-3 cx-1 qual2
Ensinar solda à equipe|{b} soldou um cabo e uma manga.|t4 perda-2
Fazer uma tarde de escuta de raridades|Doze pessoas no chão, um disco e nenhum telefone.|fama7
Etiquetar os cabos por comprimento e caráter|O número oito é traiçoeiro. Está escrito.|qual3 perda-2
Emprestar um piano a uma escola|Voltou afinado e com um adesivo de estrela.|fama8
Gravar a voz de cada pessoa da equipe|Uma cápsula de "bom dia".|t6
Mostrar a um jovem o que é uma fita|Ele perguntou onde aperta para pular.|fama4 t3
Construir um instrumento|Tem duas cordas, um cano e um som de barco.|qual4 fama3
Guardar a palheta de um músico que morreu|A viúva trouxe. Ninguém toca com ela, todos sabem onde está.|fama6
`],
cafe: ["Na copa e na porta", `
Mediar uma banda que vai acabar|Acabou às nove. Recomeçou às dez, sem o motivo.|fama6 mov2
Fazer uma noite de portas abertas|A rua inteira gravou um "alô". Editaram: parece o mar.|fama8 mov2
Oferecer uma gravação à pessoa do pão|É um samba sobre fermento. Cresceu.|fama6
Levar o som para a praça|O gato do coreto ficou até a última música.|fama7 mov2
Apresentar um letrista a uma melodista|Terminam as frases um do outro, inclusive as erradas.|fama6 mov3
Cobrar um artista que esqueceu de pagar|Pagou com juros e uma canção que diz "eu ia pagar".|cx6 fama2
Fazer jantar para uma banda em turnê|Comeram como quem não via prato fundo desde março.|fama5 t4
Sortear um dia de gravação|Ganhou um dentista. Ele fez um disco de broca e violoncelo.|fama6 mov2
Levar o nome a uma feira de música|Voltaram com nove contatos e um ukulele.|mov5 cx-1
Negociar com o vizinho do bebê|Gravam baixinho das duas às quatro. O bebê ronca em dó.|fama5 t2
Tocar o disco pronto na copa, pela primeira vez|Ninguém falou até a geladeira ligar.|t6 qual2
Fazer um show no próprio estúdio|Trinta pessoas sentadas em cabos.|cx6 fama4
Ensaiar o bloco do bairro|A porta dupla pediu demissão.|fama6 t3
Ajudar um músico a ler o contrato|A cláusula cinco levava até o assobio dele.|fama9
Comemorar a primeira música que tocou no rádio|Todos em volta de um radinho, em pé, mudos.|t8 fama3
Pedir histórias aos músicos velhos|Nenhuma podia ser gravada. Foram as melhores.|t5 fama2
`]
},
tarefas: `
Pedir que {n} arrume os cabos|Enrolou todos do mesmo lado. É um tipo de amor.|qual3 perda-1
Pedir que {n} afine o piano|Três horas, um diapasão, nenhuma palavra.|qual5
Pedir que {n} receba a banda nervosa|Serviu água, sentou no chão e perguntou da estrada.|fama6
Pedir que {n} ache o microfone certo para uma voz rouca|Testou seis. O mais feio ganhou.|qual5
Pedir que {n} faça a madrugada|Gravou um padeiro que canta tango. Chegou pão às seis.|cx4 t2
Pedir que {n} corte as respirações|Deixou duas. Eram parte da letra.|qual4
Pedir que {n} negocie a agenda com três bandas|Uma ficou com a tarde, outra com a noite, a terceira com um vale-café.|mov4 cx2
Pedir que {n} conserte o canal que chia|Assoprou, bateu, soldou. Foi o assopro.|qual4 perda-1
Pedir que {n} diga a verdade sobre a música|"O refrão é lindo. O resto está esperando o refrão."|qual5 fama2
Pedir que {n} grave sons para um filme|Quebrou um aipo e, com ele, um braço de mentira.|cx5 qual1
Pedir que {n} toque numa faixa|Pandeiro, dois compassos. O nome está no encarte.|t7
Pedir que {n} ensine o iniciante a ouvir|"Agora ouve o que não está tocando."|hab1 fama4
Pedir que {n} faça o músico chegar na hora|Disse que era às oito. Era às dez. Chegou às dez.|qual3 t2
Pedir que {n} organize o arquivo de vozes|Reconheceu a de um professor. Ligou para ele.|qual2 fama3
Pedir que {n} venda o estúdio a uma agência|Voltou com trinta comerciais e um jingle de colchão na cabeça.|cx6 mov2
Pedir que {n} monte a bateria|Montou para canhoto. O baterista era canhoto e nunca tinha dito.|qual4 fama3
Pedir que {n} prepare a cabine para uma criança|Um caixote, um copo de suco e um microfone de altura desconhecida.|fama5
Pedir que {n} recupere uma gravação apagada|Voltaram três minutos. Eram os três minutos.|qual5 fama3
Pedir que {n} descanse os ouvidos|Passou o dia num lago. Reclamou de um sapo em mono.|eu8
Pedir que {n} ouça tudo mais uma vez|Na quadragésima, ouviu um latido. Agora todos ouvem.|qual4
`,
personas: `
Ouve o que os outros ainda vão ouvir|"Está meio ponto triste." Estava.|Anda de tampões nos ouvidos e lê lábios no supermercado.|Desliga a geladeira de quem visita.|Quer produzir um disco do começo ao fim.|Entregar um disco|6|qual6 fama5 eu24|Escolheu a banda das quatro guitarras. Tirou três. O disco fez chorar quem tinha ficado sem guitarra.
Já tocou com meio mundo|Conta metade das histórias. A outra metade tem advogados.|Bate o pé fora do tempo, de propósito, para testar bateristas.|Tem o autógrafo de alguém num gesso, e o gesso.|Quer subir num palco de novo.|Marcar um show e tocar junto|2|fama8 t6 eu26|Subiu, contou até quatro e envelheceu ao contrário. Pediu o gesso emprestado a si para a foto.
Conserta com um clipe o que custa uma fortuna|Cheira o amplificador antes de abrir.|Guarda parafusos por nota musical.|Diz que toda máquina quer ser ouvida.|Quer construir uma mesa de som.|Pagar peças e tempo|9|qual7 perda-2 eu22|É feia, pesada e tem um som de veludo. Vieram dois engenheiros do outro lado do mar e ficaram para jantar.
Acalma artistas em pânico|Tem mel, meias quentes e uma frase para cada tipo de medo.|Já segurou o cabelo de uma estrela e a mão de um baixista.|Atende o telefone cantando sem perceber.|Quer cuidar da carreira de gente nova.|Dar uma sala e três artistas|4|mov5 fama7 eu22|O primeiro contrato dizia "e almoço". Os três almoçam ali até hoje, um deles de jatinho.
Grava o mundo pelas janelas|Sabe que o ônibus das seis é um si bemol.|Tem uma coleção de portas batendo, por estado de espírito.|Pede silêncio nas festas, para gravar a festa.|Quer viajar atrás de músicas que estão sumindo.|Bancar a viagem|5|fama11 eu24|Voltou com onze cantos de trabalho. Uma das cantoras veio junto, de curiosidade, e gravou no banheiro por causa do eco.
Escreve letras no verso das notas fiscais|A contabilidade já rimou "imposto" com "teu rosto".|Assobia o que ainda não existe.|Mostra as músicas dizendo que são "de um conhecido".|Quer gravar uma, com o próprio nome.|Parar o estúdio por um dia|2|t8 fama6 eu32|Errou onze vezes e acertou numa. O "conhecido" ligou para dar os parabéns: era a mãe, disfarçando a voz.
`,
papo: `
Disse que uma música fica pronta quando alguém tem coragem de sair da sala.
Contou que já ouviu três discos ótimos que ninguém nunca vai lançar.
Acha que o erro certo vale mais que o acerto dos outros.
Perguntou que música tocava no pior dia da sua vida. E se você ainda a ouve.
Falou do som que o estúdio faz sozinho, às cinco da manhã: um "mmm".
Diz que reconhece quem mente pelo jeito de contar até quatro.
`,
sit: `
furto_s|O disco que vazou|O disco mais esperado do ano saiu daqui numa fita copiada. A gravadora quer um culpado.|Assumir e investigar dentro de casa|qual4 fama5 cx-3|Foi um primo do baixista. O primo achou que estava ajudando, e o disco vendeu o dobro.|Mostrar o registro de quem entrou|qual5 fama2|O caderno de {b} tem hora, nome e humor. Pegaram pelo humor.
briga_b|A banda quebrou o estúdio|O guitarrista jogou o amplificador. O baterista jogou a caixa. O vocalista não tinha o que jogar e chorou.|Fechar a porta e pôr para gravar agora|qual5 fama5 cx-2|É a faixa quatro. Dá para ouvir o vidro.|Mandar a conta e a banda para casa|cx3 fama1|Voltaram com o dinheiro, um psicólogo e um triângulo novo.
plagio|A melodia conhecida|Um cantor rico gravou aqui um sucesso. {a} reconheceu: é de um violeiro que nunca recebeu nada.|Procurar o violeiro|fama11 qual2|O nome dele está agora em letra igual. Comprou uma casa e um violão pior, "para compor".|Falar com o cantor primeiro|fama6|Ele ouviu de olhos baixos. No dia seguinte, foi à roça de táxi.
mudo|O cantor sem voz|A maior voz do país perdeu a voz. O médico diz que não volta. O disco está pela metade.|Terminar com o que ele já gravou|qual5 fama8|Montaram sílaba por sílaba. Ele acompanhou com os lábios, do outro lado do vidro.|Chamar vozes que ele escolher|fama9 cx3|Escolheu a faxineira do hotel. Ninguém entendeu, até ela cantar.
vizinho_s|O abaixo-assinado|Os vizinhos querem fechar o estúdio. Assinaram trinta e um. Um deles é baterista.|Isolar melhor e convidar todos para ouvir|fama7 cx-4 qual2|Saíram de lá um coral de prédio e trinta desistências. O baterista manteve a assinatura.|Mudar as sessões barulhentas para a tarde|fama5 mov-1|A rua dorme. O estúdio descobriu o sol.
gravadora|O contrato bonito|Uma gravadora quer o estúdio inteiro por dois anos. Nenhuma banda do bairro entra mais.|Aceitar metade da agenda|cx9 fama4 mov2|Os famosos esperam na copa ao lado da banda sem música. Trocam favores e biscoitos.|Aceitar tudo|cx16 fama-6|O sofá está impecável. Ninguém mais senta nele com fome.
fita_e>fita_e2:4|A voz sem nome|Numa fita antiga há uma mulher cantando como ninguém. A etiqueta diz só "quinta, 16h".|Lançar com esse título|fama9 cx2|"Quinta, 16h" virou um disco. O país inteiro pergunta quem é.|Procurar por ela antes|fama7 qual2|Mostraram a fita em vinte bairros. Todos conheciam alguém que cantava assim na janela.
<fita_e2|Quinta-feira, quatro da tarde|São quatro da tarde de uma quinta. Uma senhora com sacolas pergunta se é aqui que gravava. A voz é aquela.|Pôr a fita para ela|fama10 t4|Ouviu inteira. "Eu estava com pressa. Tinha deixado o feijão no fogo."|Pedir que cante de novo|fama9 qual4|Pôs as sacolas no chão. A voz tinha mudado de casa, mas não de dona.
bateria_v|O baterista de nove anos|Um menino de nove anos toca como um homem de quarenta. O pai já marcou trinta shows.|Gravar uma música e mandar brincar|fama8|Voltou aos dezessete, por vontade própria e com barba de três fios.|Conversar com o pai|fama6 qual2|O pai tinha sido baterista. Ficou só com as baquetas dos shows que não teve.
incendio_s|Cheiro de queimado|A mesa de som soltou fumaça no meio da melhor tomada do ano. Ninguém quer parar.|Desligar já|qual4 cx-3|Salvaram a mesa e perderam a tomada. Fizeram outra, com raiva. Melhor.|Terminar com o extintor na mão|qual3 fama5 cx-5|Dois minutos e onze. Os últimos acordes têm um chiado que era fogo.
politico_s|O jingle|Um candidato quer um jingle que grude. O jingle é ótimo. O candidato, não.|Recusar|fama5 t3|Outro fez. Não grudou, e a eleição também não.|Fazer e cobrar o dobro|cx11 fama-3 t-2|A cidade ainda canta. Ele foi preso cantarolando.
igreja_s|O coral que desafina|Um coral de sessenta pessoas gravou por seis horas. Uma voz, só uma, está sempre fora. Todos sabem quem é.|Mudar o microfone de lugar|qual5 fama4|Afastaram três metros. A voz virou uma névoa bonita, atrás.|Deixar como está|fama7|"É a Neusa", disse a regente. "Sem ela, não somos nós."
surdo_s|O pedido do pai|Um homem quer ouvir de novo a filha que morreu. Só tem uma mensagem de onze segundos, com barulho de rua.|Limpar a gravação|fama11|Tiraram o ônibus, a buzina e o vento. Ficou ela, dizendo que ia chegar tarde.|Limpar e deixar um pouco da rua|fama10 qual3|Ele fechou os olhos. "É a esquina da farmácia", disse. Sorriu.
estrela@1|A estrela e as exigências|Uma estrela mundial quer gravar aqui. Pede flores brancas, água de uma nascente e que ninguém a olhe.|Cumprir, com bom humor|cx13 fama6|Olharam para o chão por três dias. No quarto, ela pediu café na copa e contou piadas péssimas.|Dizer que aqui se olha nos olhos|fama8 cx6|Riu, por telefone. Veio sem flores e lavou a própria caneca.
aluno_s@1|A banda sem música|A banda das quatro guitarras finalmente trouxe uma música. Tem onze minutos e uma flauta.|Gravar inteira|fama6 t4|A flauta era a melhor parte. Demitiram uma guitarra, com festa.|Ajudar a achar os três minutos|qual5 mov3|Estavam no meio, entre a flauta e um pedido de desculpas.
digital_s@2|Todo mundo grava em casa|Um programa barato faz no quarto o que antes só se fazia aqui. A agenda está com buracos.|Ensinar a gravar em casa e receber para o acabamento|renda6 mov4|Chegam com ótimas ideias e cachorros latindo no refrão.|Apostar no que o quarto não tem|qual5 fama5|Uma sala grande, um piano e alguém dizendo "de novo".
maquina_s@3|A cantora de mentira|Um cliente quer a voz de uma cantora morta, feita por computador, num anúncio de margarina.|Recusar|fama8 qual2|A filha dela telefonou para agradecer. Cantou ao telefone, igualzinha.|Só com autorização da família|qual3 fama5|A família disse não em quatro segundos. Mandaram usar um trombone.
ouvido@2|O ouvido de {a}|{a} está perdendo o agudo. Descobriu porque a chaleira parou de apitar.|Um mês de silêncio e um bom médico|t10 cx-2|Recuperou parte. Trabalha com um aparelho pequeno e conselhos enormes.|Pôr {b} como segundo ouvido|t7 qual4|"Tem brilho demais?" "Tem." As mixagens têm agora quatro orelhas.
direitos@2|O cheque de quarenta anos|Um músico velho descobriu que tocou num sucesso mundial e recebeu um sanduíche.|Provar com a ficha da sessão|fama10 qual2|{b} achou a ficha: "sax, 1 sanduíche". O juiz pediu a ficha emprestada para emoldurar.|Convidá-lo a gravar o próprio disco|fama8 cx-1|Chama-se "Sanduíche". O solo dura o quanto ele quis.
radio_s@1|A rádio fechou|A rádio da cidade vai fechar. São cinquenta anos de vozes numa sala úmida.|Trazer tudo para cá|fama11 cx-2 t2|Entre as fitas, um locutor anuncia o nascimento de {c}. Tocaram baixinho.|Transmitir daqui aos domingos|fama9 mov3|Tem três ouvintes fiéis e um pedido repetido de bolero.
compra_s@4|O prédio vira apartamentos|O dono do prédio quer demolir. Oferece dinheiro e pressa.|Ficar e lutar|fama9 t5 cx-3|As bandas tocaram na calçada por nove dias. O bairro virou patrimônio, com volume e tudo.|Aceitar e mudar com a sala inteira|cx10 qual-1 t2|Levaram as paredes. O "mmm" das cinco da manhã veio também.
disco_v@3|O espaço no meio da parede|Uma música gravada aqui vendeu um milhão. Chegou o disco para pôr no espaço vazio.|Pendurar no meio|fama7 mov4|Ficou torto. Toda banda conserta, ninguém consegue.|Deixar o espaço e pôr ao lado|t5 fama6|"Por que está vazio?" "É o seu." Melhor investimento da casa.
amor_s@2|A mesma sala, horários trocados|Uma cantora da manhã e um violonista da noite deixam recados um para o outro na estante de partituras. Nunca se viram.|Marcar os dois na mesma hora, "por engano"|fama8 t5|O engano dura até hoje e tem ensaio às terças.|Gravar os recados como canção|qual4 fama6|Cada um ouviu a parte do outro na própria hora. Pediram para trocar de turno.
guerra_s@3|O hino proibido|Um grupo de exilados quer gravar o hino de um país que já não os deixa cantar.|Gravar sem cobrar|fama11|Um deles errou a segunda estrofe. Ninguém corrigiu: era assim na aldeia dele.|Gravar escondido, sem nomes|fama6 t3|Meses depois, tocou lá, num rádio, baixinho. Souberam por carta.
filho_s@6|O menino entusiasmado|O menino que cantava alto demais no coral voltou. Tem uma banda. Continua alto demais.|Produzir o disco dele|fama9 mov3|Ninguém na cidade precisa de alto-falante. Vende ingressos na outra margem do rio.|Mostrar a gravação do coral|t6 fama6|Ouviu-se aos sete anos. "Eu estava certo", disse. "Os outros é que cantavam baixo."
fim_s@7|A última fita|Só restou uma fita virgem no estúdio. Ninguém mais fabrica.|Gravar todos da casa tocando juntos|t10 fama3|{c} errou a entrada. {a} deixou. A fita acabou antes da música, como devia.|Guardar virgem|qual2 fama5|Está no cofre, na etiqueta: "a próxima".
`
}));
