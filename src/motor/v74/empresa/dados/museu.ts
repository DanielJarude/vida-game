/** VIDA 74 · Museu: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('museu', {
lugares: `
salao|O salão principal|estatua dino quadros +reliquia +luz +tela +bandeira
galeria|A galeria|quadros quadros banco +retrato +luz +estatua +mapa
oficina|A oficina de restauro|bancada microscopio ferramentas +bancada +luz +computador +vitrine
reserva|A reserva técnica|estante caixas cofre +estante +arquivo +globo +reliquia
entrada|A entrada e o jardim|guiche fachada arvore +jardim +estatua +cafeteira +onibus
`,
papeis: ["conservação", "visitas guiadas", "montagem"],
treino: "Conservação|Restauro|História|Contar bem|Iluminação|Montagem|Receber escolas|Catalogação|Captar patrocínio|Línguas|Arqueologia|Segurança",
obras: `
salao|O salão|luz||Iluminar cada peça como ela merece|9|A máscara, com luz de baixo, passou a dar medo. Era o objetivo de quem a fez.|qual5 fama3
salao|O salão|texto|luz|Reescrever as placas para gente comum|1|"Isto é uma colher. Mexeu a sopa de alguém em 1300."|fama8 mov2
salao|O salão|banco|luz|Pôr bancos diante das peças grandes|3|As visitas ficaram duas vezes mais longas e três vezes mais caladas.|fama5 qual2
salao|A peça central|dino||Remontar o dinossauro|8|Tinha duas costelas trocadas e o orgulho ferido.|fama6 qual3
salao|A peça central|toque|dino|Fazer réplicas para tocar|5|Um cego percorreu o crânio e disse: "simpático".|fama9 mov2
galeria|A galeria|parede||Pintar as paredes de cor escura|3|Os quadros avançaram um passo. As visitas, também.|qual4
galeria|A galeria|local|parede|Abrir uma sala para artistas da cidade|4|O barbeiro pinta cavalos. Bons cavalos.|fama7 mov3
galeria|A galeria|tempo|parede|Fazer uma exposição nova por estação|7|Volta gente que jurava já ter visto tudo.|mov6 renda5
galeria|O clima|clima||Controlar calor e umidade|14|Um santo de madeira parou de rachar e de assustar o vigia.|qual6 perda-3
oficina|A oficina|lupa||Comprar um microscópio bom|8|Sob o céu de um quadro havia outro céu, mais nublado.|qual5
oficina|A oficina|janela|lupa|Abrir uma janela para o público ver o restauro|5|As crianças colam o nariz. {a} cola uma ânfora e acena.|fama7 mov4
oficina|A oficina|fora|janela|Restaurar peças de outros|4|Chegou uma avó em porcelana. A avó verdadeira veio junto, vigiando.|renda8 fama3
reserva|A reserva|lista||Catalogar o que nunca foi catalogado|3|O item 4.011 é "não sei". Há sessenta "não sei".|qual5 perda-2
reserva|A reserva|aberta|lista|Abrir a reserva uma vez por mês|2|Fila para ver gavetas. Quem diria, e quem não diria?|renda5 fama6
reserva|A reserva|digital|lista|Fotografar todo o acervo|9|Uma professora da Finlândia mandou a data de um pote. E um abraço frio.|fama6 qual3
reserva|A segurança|alarme||Trocar o alarme|7|O antigo só tocava para o entregador de pizza.|perda-4 qual3
reserva|A segurança|fogo|alarme|Proteger contra incêndio|11|Dormem melhor o museu, a cidade e um faraó de tamanho médio.|qual5 fama3
entrada|A entrada|dia||Abrir de graça um dia por semana|1|Na terça, a cidade inteira é rica.|fama10 mov3
entrada|A entrada|escola|dia|Receber escolas com um roteiro de verdade|4|Entram correndo e saem perguntando. É o máximo que se pode pedir.|renda6 fama7
entrada|A entrada|rampa|dia|Fazer rampa e elevador|13|O segundo andar ganhou visitantes que o conheciam só de ouvir falar.|fama8 mov3
entrada|O café|cafe||Abrir um café no jardim|9|O bolo de fubá é a segunda peça mais visitada.|renda9 mov3
entrada|O café|loja|cafe|Vender réplicas e livros|6|O lápis em forma de osso sustenta a sala egípcia.|renda8
entrada|O jardim|jardim||Plantar um jardim de esculturas|8|Um sabiá fez ninho na mão de um general.|fama6 mov3
entrada|O jardim|noite|jardim|Abrir uma noite por mês|4|À noite, as estátuas parecem ter interrompido alguma coisa.|renda7 fama5
entrada|O apoio|amigos||Criar uma associação de amigos|1|São noventa e dois amigos e uma inimiga muito generosa.|renda7 fama4
`,
ano: {
salao: ["No salão principal", `
Contar a história de uma só peça por um mês|Uma chave. Todos quiseram saber da porta.|fama7 mov2
Deixar uma criança ser guia por um dia|"Esse aqui morreu de tanto ser rei."|fama8
Mudar o dinossauro de posição|Agora olha para a porta. Dois visitantes recuaram.|mov4 fama3
Fazer silêncio às três da tarde|A peça mais antiga estalou. Todos ouviram dez mil anos.|qual4 fama3
Trazer uma múmia emprestada|Veio com passaporte e seguro melhor que o de {b}.|mov7 cx-2 fama3
Convidar um cego para descrever as réplicas|Ninguém tinha reparado que o rei sorria.|fama9
Medir quanto tempo olham cada peça|Onze segundos. A colher: quatro minutos.|qual4
Pôr música do século de cada sala|No século XIV, só um sino e muito frio.|fama5 qual2
Montar um desfile das armaduras|{c} desmaiou dentro de uma. Descobriram que os antigos eram pequenos.|t4 fama4
Dormir no museu com uma turma de escola|Às duas, trinta lanternas apontavam para um rangido. Era a diretora.|fama8 cx2
Corrigir um erro que estava na parede havia trinta anos|A rainha não morreu de amor. Foi pneumonia, com amor.|qual5 fama3
Pedir ao público que escreva uma placa|"Parece com meu tio."|fama6
Celebrar o aniversário do dinossauro|Sessenta e oito milhões de anos e uma vela só.|mov5 fama4
Fazer uma visita com um arqueólogo e um comediante|Ninguém soube quem era quem até o fim.|fama7 mov2
Descobrir uma falsificação no próprio acervo|Puseram num lugar de honra: "a mentira mais bonita da casa".|fama8 qual3
Expor uma sala vazia com o que foi roubado|Só as etiquetas. As pessoas saíram em voz baixa.|fama8 qual2
`],
galeria: ["Na galeria", `
Pendurar os quadros na altura dos olhos de uma criança|Os adultos se curvaram. Fez bem a eles.|fama7
Convidar um pintor para copiar em público|A cópia ficou melhor numa orelha. Discute-se a orelha.|fama5 mov2
Fazer uma exposição só de costas de quadros|Etiquetas, manchas, "para Alice". Quem foi Alice?|fama8 qual3
Trocar um quadro com outro museu por um mês|O deles tinha saudade; a parede, também.|fama5 mov3
Mostrar o quadro que ninguém gosta|Ganhou onze defensores ferozes.|fama6 mov2
Dar aula de desenho no chão|Um policial desenhou uma mão perfeita. Olhou para a própria.|fama7
Deixar os visitantes votarem na pior obra|O autor, vivo, votou também. Perdeu por um.|fama6 t3
Achar o modelo de um retrato|A bisneta tem o mesmo queixo e o mesmo mau humor.|fama8
Iluminar um quadro só com luz de vela, como foi pintado|As sombras se mexeram. Uma senhora jurou que ele respirou.|fama7 qual3
Fazer uma mostra das mães dos artistas|Todas acharam que o filho devia comer mais.|fama7 mov2
Receber uma obra polêmica|Metade da cidade protestou. A outra metade veio ver o protesto.|mov7 fama3
Pintar o museu vazio|{b} pintou os bancos. São os retratos de quem sentou.|t5 fama3
Fazer um dia sem fotografia|Olharam. Alguém redescobriu os próprios olhos.|qual4 fama4
Abrir com os quadros cobertos|Descreveram antes de ver. Um deles nunca tinha tido tantas cores.|fama6 mov2
Expor os desenhos de um hospital|A sala mais cheia do ano. A tinta azul acabou na enfermaria.|fama10
Pôr uma cadeira diante de um único quadro por uma semana|Um viúvo veio todos os dias. No último, trouxe outra cadeira.|fama9
`],
oficina: ["Na oficina de restauro", `
Limpar um quadro com saliva, como manda a ciência|Levou um mês e muita água. O céu ficou azul.|qual5
Colar um vaso de duzentos cacos|Sobrou um. Sempre sobra um.|qual5 t2
Descobrir uma carta dentro de uma escultura|"Não tive dinheiro para o mármore. Perdoe." Era gesso.|fama8
Devolver a voz a um relógio de 1700|Bateu treze. Estava guardando uma.|qual4 fama4
Restaurar um brinquedo antigo|O cavalo perdeu a crina de tanto amor. Deixaram sem.|fama6 qual2
Tirar uma camada errada de restauro antigo|O santo não tinha bigode. A procissão está abalada.|qual5 fama3
Ensinar a colar com calma|{c} colou a própria manga numa cadeira do Império.|t4 qual2
Analisar a tinta de um mestre|Usava ovo, óleo e um azul que valia uma casa.|qual5
Salvar um tapete comido pelas traças|Oito meses, oito mãos. As traças perderam por pouco.|qual5 t1
Fazer uma réplica idêntica|{a} misturou as duas. Ficou quieto por uma manhã inteira o ateliê.|qual4 cx3
Desinfestar um barco inteiro|Os cupins remavam há décadas.|perda-4 qual2
Consertar o boneco do ventríloquo|Quando a boca voltou a mexer, todos olharam para {b}.|t5 fama3
Radiografar uma estátua|Tem um coração dentro. Um coração de bronze, posto por alguém.|fama9 qual2
Receber uma peça quebrada pelo correio|O pacote dizia "frágil" em seis línguas. Nenhuma funcionou.|cx4 qual2
Mostrar o antes e o depois|Uma menina preferiu o antes. "Dava para ver que tinha vivido."|fama6
Limpar o dinossauro com pincel|Três dias. Sobre a cauda, uma marca de mordida que ninguém anotara.|qual4 fama4
`],
reserva: ["Na reserva", `
Identificar um "não sei"|Era um descascador de alguma coisa que não existe mais.|qual4 fama3
Contar todas as peças|Onze mil e quatro. Há uma a mais. É a caneca de {c}.|perda-3 t2
Devolver uma peça ao povo de onde veio|Vieram buscá-la cantando. A vitrine vazia ficou mais bonita.|fama13
Abrir uma mala lacrada há cem anos|Roupas de bebê e uma passagem que não foi usada.|fama8
Emprestar peças a uma cidade pequena|Montaram numa igreja, com vigília e café. Voltou tudo, e um bolo.|fama8 mov2
Reconstituir um cheiro antigo|Incenso, cavalo, gente. Duas pessoas pediram para sair.|fama6 mov2
Achar o par de um brinco|Estava em outro país, sozinho, desde 1911. Trocaram fotos.|fama7
Fazer uma lista do que salvar primeiro num incêndio|{a} pôs a colher. Ninguém discutiu.|qual5
Dar nome aos sem nome|Procuraram os índios de uma foto. Acharam três netos.|fama12
Trocar as caixas por outras que não estraguem|As antigas viraram casas de boneca, com etiqueta do século IX.|qual4 perda-2
Investigar quem doou uma peça estranha|Uma cantora, em troca de silêncio. O silêncio acabou.|fama6
Mostrar a gaveta das borboletas|O azul continua, cento e vinte anos depois.|fama6
Comparar um mapa antigo com a cidade|Havia um lago onde está o banco. O porão do banco concorda.|fama6 qual3
Encontrar um erro numa etiqueta famosa|Não era do rei. Era do cozinheiro do rei.|qual4 fama4
Guardar um objeto de hoje para o futuro|Escolheram uma chave de casa e uma máscara de festa.|fama6 t2
Passar uma noite de guarda com lanterna|Ninguém. Depois, passos. Depois, o gato {b} jura que não é do museu.|t4 perda-2
`],
entrada: ["Na entrada e no jardim", `
Receber o visitante número cem mil|Era um encanador, a trabalho. Ganhou flores e uma visita. Consertou a pia depois.|fama8
Levar o museu a um bairro distante, num ônibus|"Pode tocar?" "Pode." Três horas de fila.|fama11
Fazer um concerto entre as estátuas|O violoncelo pôs um general para pensar.|fama7 cx3
Oferecer visita aos taxistas da cidade|Agora trazem os turistas e contam tudo no caminho, com acréscimos.|mov6
Pedir às famílias um objeto e uma história|Uma panela atravessou o oceano duas vezes.|fama9
Montar uma escavação de mentira para crianças|Uma delas achou um dente de verdade. Dela.|fama6 mov3
Convencer um banqueiro a patrocinar|Assinou diante da caixa registradora mais antiga do mundo.|cx9
Fazer uma visita só para o pessoal da limpeza e suas famílias|"Essa aqui sou eu que limpo." Aplaudiram.|t9 fama3
Casar um casal sob o dinossauro|Alguém comentou sobre fidelidade e extinção.|cx6 fama3
Plantar as flores de um quadro no jardim|Abriram na mesma ordem da tela.|fama7
Fazer piquenique com contadores de história|O de {b} tinha um pirata e um primo de verdade.|fama6 mov2
Receber quem chega com um tesouro de sótão|Nove em dez são bules. O décimo era uma carta de um imperador.|fama7 qual1
Trocar visitas por livros usados|A biblioteca do presídio ganhou uma parede.|fama9
Fazer um vídeo do vigia contando suas peças preferidas|Prefere o canto onde bate sol às quatro.|fama8 mov2
Dar a volta ao mundo num dia, sala por sala|Carimbaram passaportes de papel. O Japão fechou às cinco.|mov5 fama3
Pintar a fachada com a turma da rua|Uma pomba deixou opinião no primeiro dia.|fama6 t2
`]
},
tarefas: `
Pedir que {n} conte a história da colher|A turma do fundo parou de rir na segunda frase.|fama7
Pedir que {n} cole o caco que sobra|Encaixou, três meses depois, num outro vaso.|qual5
Pedir que {n} receba oitenta crianças|Perdeu zero, ganhou uma: voltou no sábado, com a avó.|fama6 cx2
Pedir que {n} suba para tirar o pó do dinossauro|Desceu com uma pipa.|qual3 t3
Pedir que {n} convença a colecionadora a emprestar|Tomaram chá por cinco tardes. Na sexta tarde, emprestou.|mov4 fama3
Pedir que {n} confira a umidade à meia-noite|Estava perfeita. O luar também.|qual4 perda-1
Pedir que {n} escreva a placa da peça sem nome|"Alguém fez isto com cuidado. É o que sabemos."|fama7
Pedir que {n} acompanhe o crítico|Falou pouco e apontou bem.|fama6 qual1
Pedir que {n} monte a exposição em dois dias|Montou em três. O terceiro foi para entortar um quadro de propósito.|mov5
Pedir que {n} descubra a idade de um tecido|Mil e cem anos e uma mancha de vinho de ontem. Investiga-se.|qual5
Pedir que {n} atenda quem quer vender um tesouro|Era um bule. Falou dele com tanto respeito que o homem ficou com o bule.|fama5
Pedir que {n} estude a língua da pedra|Diz: "não pise na grama". Mais ou menos.|qual4 hab2
Pedir que {n} faça a ronda|Cumprimentou cada estátua. Uma, duas vezes.|perda-2 t2
Pedir que {n} grave o áudio das visitas|A pausa antes do tigre é uma obra-prima.|qual3 mov3
Pedir que {n} fale com o patrocinador|Mostrou a goteira, e não o quadro. Ele assinou na goteira.|cx7
Pedir que {n} embale o vaso para viagem|Sete camadas e um bilhete ao vaso.|qual4
Pedir que {n} encontre a Alice do verso do quadro|Era a gata do pintor.|fama7
Pedir que {n} acalme quem ouviu um alarme|"É o museu espreguiçando."|t3 fama3
Pedir que {n} escolha a peça do mês|Um botão de farda, com um fio ainda preso.|fama6 mov1
Pedir que {n} passe uma hora diante de uma peça só|Voltou calado o salão, e {n}, com outros olhos.|eu7 qual1
`,
personas: `
Segura um vaso como quem segura uma respiração|Entra na oficina e a poeira se comporta.|Tem um pincel de um pelo só. O pelo tem nome.|Reconhece a mão de um artesão morto há mil anos: "ele de novo".|Quer restaurar a peça impossível.|Dar um ano para a armadura esmagada|7|qual7 fama5 eu22|Levou onze meses. Dentro, no metal, havia a marca de um ombro. {n} pôs o próprio ombro ali e ficou um tempo.
Conta história até para o elevador|Faz vozes. O elevador já deu risada.|Muda o fim conforme a turma, e o do rei, nunca.|Um dia perdeu a voz e a visita foi a melhor: por gestos.|Quer levar o museu a quem não vem.|Comprar um ônibus-museu|10|fama13 mov2 eu22|Na primeira vila, ninguém quis descer do ônibus. Na segunda, puseram colchões.
Conhece cada barulho da casa|"Isso é a escada. Isso é o faraó. Isso é novo."|Faz a ronda de meias.|Tem a chave de uma porta que ninguém encontrou.|Quer estudar história à noite.|Pagar os estudos e trocar o turno|4|hab12 fama4 eu24|O trabalho final foi sobre a porta. Acharam a porta. Atrás dela, uma escada, uma cadeira e um jornal de 1889.
Desconfia de certidão antiga|Acha falsificações pelo excesso de velhice.|Lê etiquetas com lupa e ironia.|Uma vez avisou um ladrão de que ele estava levando a cópia.|Quer descobrir de quem foi tomado o que está aqui.|Bancar a pesquisa|4|fama12 qual3 eu22|São trinta e uma peças com donos. {n} escreveu trinta e uma cartas à mão. Chegaram vinte e sete respostas.
Sabe onde a luz deve cair|Chega às seis para ver o sol andar no salão.|Ilumina uma pedra e todos pedem o preço da pedra.|Apaga as luzes na ordem inversa da idade das peças.|Quer montar uma exposição própria.|Dar uma sala|5|mov5 fama8 eu22|Chamou-se "Sombra". Era só isso, em nove tamanhos. Um menino pediu para levar a menor.
Coleciona o que ninguém guarda|Bilhetes de ônibus, listas, cadarços com história.|"Daqui a trezentos anos, isso é ouro."|Já impediu {n} mesmo de jogar fora um guardanapo.|Quer uma sala da vida comum.|Montar a sala|3|fama10 mov3 eu20|A primeira vitrine é uma pia com louça. Todo mundo para. Uma mulher comentou: "lá em casa, está igualzinha, só falta a etiqueta".
`,
papo: `
Disse que os objetos não envelhecem: a gente é que passa depressa por eles.
Contou que pede licença ao rei antes de tirar o pó.
Acha que o melhor do museu são as pessoas olhando.
Perguntou que objeto seu merecia uma vitrine. E o que diria a etiqueta.
Sonhou que as peças davam uma festa e reclamavam da iluminação.
Diz que "para sempre" é um prazo que dá muito trabalho.
`,
sit: `
tribo_m|A máscara que quer ir embora|Um povo indígena pede de volta uma máscara sagrada. É a peça mais famosa da casa.|Devolver|fama14 mov-1|Vieram sessenta pessoas buscá-la. Pediram que ninguém fotografasse. Ninguém fotografou.|Propor guardar juntos, metade do ano lá|fama9 qual2|Vai e volta com dois guardiões. Quando volta, conta-se que está mais pesada.
roubo_m|A moldura vazia|O quadro mais querido sumiu na noite. Ficaram a moldura e um guarda-chuva.|Expor a moldura e o guarda-chuva|fama8 mov4|A fila dobrou. O dono do guarda-chuva veio buscá-lo, distraído, com o quadro em casa.|Chamar a polícia e calar|qual3 perda-2|Acharam em nove dias, atrás de um sofá florido. O ladrão só queria acordar com ele.
bilionario|A ala com o nome dele|Um bilionário paga uma ala nova. Quer o nome na porta e que ninguém fale de como ficou rico.|Aceitar, contando como ficou rico|fama8 cx6 qual2|Está numa placa pequena, exata. Ele leu, demorou e manteve o cheque.|Recusar|fama9|Os amigos do museu juntaram moedas por três anos. A ala tem três mil nomes.
crianca_m|O vaso no chão|Um menino de cinco anos derrubou um vaso de dois mil anos. O silêncio ainda não acabou.|Convidá-lo a ajudar a colar|fama12 qual2|Colou nove cacos, de língua para fora. A placa diz: "restaurado por {a} e Tomás, 5 anos".|Acalmar a mãe e chamar a oficina|fama6 qual4|Estava mal colado desde 1920. Tomás, sem querer, resolveu um mistério.
osso_m|O osso do vizinho|Um agricultor trouxe um osso do tamanho de um banco. Usa como banco.|Ir ao sítio cavar com ele|fama10 mov5|Era o resto do bicho. O agricultor deu o nome da sogra, com carinho duvidoso.|Trocar por um banco de verdade|mov3 fama4|Ele sente falta. "Esse novo não dá conversa."
falso_m|O mestre que não era|Um especialista prova que a obra-prima da casa é falsa. Metade das visitas vem por ela.|Contar tudo e fazer uma exposição sobre isso|fama11 mov3|Descobriram a falsária: uma lavadeira genial. As visitas agora vêm por ela.|Pedir uma segunda análise|qual4|É falsa mesmo. E pintada sobre um original de outro mestre. {b} precisou sentar.
goteira_m|Chove no faraó|O telhado cedeu durante a tempestade, em cima da sala egípcia.|Cobrir tudo com o que houver|qual4 t4 cx-2|Guarda-chuvas, cortinas, o casaco de {c}. O faraó passou a noite de capa amarela.|Abrir campanha pelo telhado|fama8 cx5|"Uma telha por pessoa." Tem um beijo e um palavrão escritos no lado de dentro.
filme_m|O baile no salão|Uma produtora quer fazer aqui uma cena de baile, com duzentos figurantes e champanhe.|Aceitar, com champanhe de mentira|cx10 t2|Um figurante dançou com o dinossauro. Está no corte final.|Recusar|qual3|Filmaram num galpão, com um dinossauro de isopor. Pediram o de vocês em casamento.
viuva_m>viuva_m2:3|As cartas da viúva|Uma viúva quer doar as cartas do marido, um herói da cidade. {b} leu: ele não foi herói.|Contar a ela|fama6 qual3|"Eu sei", disse. "Guardem as duas versões."|Guardar e lacrar por enquanto|fama4|Na etiqueta: "abrir quando não doer".
<viuva_m2|O envelope lacrado|O neto do herói quer ler as cartas. Tem dezoito anos e o mesmo nome.|Ler junto com ele|fama8|Saiu mais leve. "Então dá para ter medo e o nome continuar."|Fazer uma exposição com a família|fama11 mov3|Chamou-se "O homem". Tiraram a palavra "herói" da praça e ninguém roubou as flores.
noite_m|A luz acesa às três|O alarme tocou às três. Dentro, um homem idoso está sentado diante de um quadro, de pijama.|Sentar ao lado|fama9|Ele pintou aquele quadro. Tinha esquecido quase tudo, menos o caminho.|Ligar para a família|fama7|A filha veio de roupão. Agora ele tem uma chave e um dia certo.
governo_m|A ordem do ministro|Um ministro quer que retirem uma foto "que faz mal à imagem do país".|Deixar a foto e aumentar a etiqueta|fama12 cx-3|Vieram trinta mil pessoas ver a foto. O ministro, disfarçado, também.|Tirar e deixar a marca na parede|fama8 qual1|O retângulo mais claro disse tudo. Fotografaram o retângulo.
nazi|O quadro da sala três|Uma mulher de noventa anos parou na sala três: "esse quadro ficava em cima do meu piano".|Investigar com ela|fama13 qual3|Tinha sido levado numa noite de 1938. Voltou para cima de um piano, num quarto andar.|Pedir documentos|fama-4 qual3|Ela trouxe uma foto: a menina, o piano, o quadro. {a} não conseguiu ler em voz alta.
cega_m|A visita às cegas|Um grupo de cegos quer conhecer tudo, inclusive as pinturas.|Descrever, devagar, com cheiros e sons|fama10 qual2|Diante de um mar, alguém pôs a mão no rosto. "Está frio aqui", disse.|Fazer pinturas em relevo|fama11 cx-3|Os outros visitantes passaram a fechar os olhos e pedir também.
greve_m|O vigia que sabe tudo|O vigia corrigiu, em público, um professor famoso. O vigia tinha razão. O professor quer desculpas.|Dar ao vigia uma visita guiada|t9 fama8|Aos sábados. Está lotada. O professor foi, no fundo, de caderno.|Promover um debate entre os dois|fama7 mov3|O professor perdeu e riu. Escrevem juntos; brigam por notas de rodapé.
bomba_m@1|A granada da vitrine quatro|{c} descobriu que a granada em exposição há quarenta anos ainda funciona.|Esvaziar o prédio e chamar os peritos|qual5 fama4|Levaram num balde de areia. A vitrine quatro tem agora um balde de areia.|Isolar e contar ao público depois|qual4 mov3 fama3|Uma excursão de 1987 pediu uma foto coletiva de sobreviventes.
emprestimo@1|O quadro na viagem|Um museu enorme pede emprestado o seu melhor quadro por um ano. Oferece dinheiro e outro quadro.|Emprestar|cx7 fama8|Meio milhão de pessoas o viu. Voltou com um arranhão mínimo e ar cosmopolita.|Convidá-los a trazer as visitas|fama6 mov5|Vieram três ônibus. Almoçaram, viram, compraram quarenta lápis de osso.
arqueo@2|O buraco do metrô|A obra do metrô achou uma rua antiga inteira, com um pão queimado num forno. Dão três dias.|Tirar tudo o que der, dia e noite|fama11 t-2 qual3|O pão está na vitrine. O padeiro da esquina veio ver o colega.|Lutar para manter a rua no lugar|fama13 cx-3|A estação tem chão de vidro. As pessoas atrasam por gosto.
tela_m@3|O museu sem parede|Propõem um museu só de telas gigantes: nada verdadeiro, tudo brilhando. Dá muito dinheiro.|Fazer uma sala assim e a peça real no fim|mov7 cx-4 fama3|Saem do clarão e dão com um vaso de verdade, do tamanho de um punho. Param.|Continuar com as coisas|qual4 fama5|Um menino perguntou se podia dar zoom. "Chega mais perto", disse {b}.
mumia@2|O nome da múmia|Um exame mostrou: a múmia era uma cantora, morreu aos trinta e tinha dor de dente.|Mudar a placa inteira|fama9 qual2|Antes dizia "múmia". Agora diz o nome dela, primeiro.|Cobri-la com um véu|fama8|Pode-se levantar, pedindo licença. As pessoas pedem.
corte_m@3|A verba que sumiu|Cortaram o apoio ao museu. Sem dinheiro, fecha em seis meses.|Pedir a cada pessoa um dia de trabalho|fama10 cx4 t3|O encanador do número cem mil trouxe a família inteira de encanadores.|Vender uma peça da reserva|cx14 fama-4|Era um "não sei". Descobriram o que era no leilão.
sotao_m@2|A herança de caixas|Um acumulador morreu e deixou nove mil caixas ao museu. Ninguém pediu.|Abrir uma por dia, diante do público|fama9 mov5|Na 214, cartas de uma guerra. Na 215, tampinhas. Aplaudem as duas.|Aceitar só cem|qual3 perda-1|Escolheram bem. Sonham com as outras.
ladrao_m@4|O ladrão voltou|O homem que roubou o quadro cumpriu a pena. Quer trabalhar aqui.|Contratar para a segurança|fama8 qual4 t2|Achou onze falhas em uma hora. O quadro fica no corredor dele.|Dar uma visita guiada|fama6|Ele ficou diante do quadro, com as mãos nos bolsos, por opção.
tomas@6|Tomás, dezesseis anos|O menino do vaso tem dezesseis anos e quer ser restaurador. Trouxe um caco no bolso, com dez anos de culpa.|Colocar o caco com ele|fama10 qual3|Era o que faltava. "Sempre sobra um", disse {a}. "Agora, não."|Deixar o lugar vazio e guardar o caco ao lado|fama8 t4|A placa ganhou uma linha: "peça devolvida por Tomás, 16 anos".
cadeira_m@5|As duas cadeiras|O viúvo que vinha todos os dias ao mesmo quadro não veio mais. A segunda cadeira continua lá.|Deixar as duas para sempre|fama8|Senta-se um desconhecido ao lado do outro. Às vezes, conversam.|Descobrir por que aquele quadro|fama9 qual2|A mulher dele posou, de costas, aos vinte anos. Era a única que sabia. E ele.
futuro_m@7|A cápsula|Está na hora de abrir uma cápsula enterrada no jardim há cinquenta anos. Tem uma carta "a quem cuidar disso".|Ler em voz alta para a cidade|fama10|"Esperamos que ainda chova e que alguém tenha varrido." Tinham varrido.|Responder e enterrar outra|fama8 t4|{c} pôs a caneca. A contagem do acervo, enfim, bateu.
`
}));
