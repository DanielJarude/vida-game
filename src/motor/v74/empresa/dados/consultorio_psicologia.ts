/** VIDA 74 · Consultório de psicologia: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('consultorio_psicologia', {
lugares: `
sala|Sala de atendimento|poltrona sofa relogio +planta +luz +quadro +janela
espera|Sala de espera|cadeiras balcao vaso +aquario +livros +radio +quadro
ludica|Sala das crianças|casinha mesao livros +quadro +cadeiras +barraca +gato
grupo|Sala dos grupos|cadeiras cadeiras lousa +piano +mesao +luz +cafeteira
jardim|Jardim|banco arvore canteiro +jardim +passaro +casinha +poste
`,
papeis: ["recepção", "atendimento", "grupos"],
treino: "Escuta|Silêncio|Crianças|Casais|Luto|Crise|Grupos|Guardar segredo|Ansiedade|Adolescentes|Anotar pouco|Não dar conselho",
obras: `
sala|As poltronas|iguais||Pôr duas poltronas da mesma altura|4|Ninguém fala de baixo para cima.|qual4 fama2
sala|As poltronas|manta|iguais|Deixar uma manta no braço|1|Metade se cobre quando chega no assunto.|fama4
sala|A sala|som||Isolar o som|8|O segredo agora é segredo até para o corredor.|qual6
sala|A sala|janela|som|Abrir uma janela para uma árvore|5|Há pausas que são só para ela.|qual3 fama3
sala|A sala|segunda|som|Montar uma segunda sala|14|Duas histórias ao mesmo tempo, sem se ouvirem.|renda8 mov4
sala|O relógio|lugar||Pôr o relógio onde só um dos dois vê|1|Olhavam as horas e perdiam a frase.|qual3
espera|A espera|saida||Fazer uma saída por outra porta|6|Quem chorou não precisa atravessar a sala.|fama8
espera|A espera|lenco|saida|Trocar os lenços ásperos|1|Foi a melhoria mais elogiada do ano. Sem palavras.|fama4
espera|A espera|livros|saida|Pôr livros que se pode levar|2|Voltam sublinhados. Os sublinhados conversam entre si.|fama6
espera|O horário|noite||Atender depois das seis|3|Muita gente só desaba depois do expediente.|mov6
espera|O horário|social|noite|Abrir horários a preço que se possa pagar|2|Uma senhora paga em ovos e chega dez minutos antes.|fama9 mov3 cx-1
espera|A distância|tela|noite|Atender por vídeo|5|Um paciente fala de dentro do carro, na garagem. É o quarto dele.|mov6 renda4
ludica|Os brinquedos|areia||Montar uma caixa de areia com bonecos|4|Um menino enterrou o pai, desenterrou, e sentou ao lado dele.|qual5
ludica|Os brinquedos|casa|areia|Comprar uma casa de bonecas|3|Todas as crianças começam pela cozinha, menos uma.|qual4 fama2
ludica|As paredes|parede||Deixar que desenhem na parede|1|Pintam de branco uma vez por ano. Fotografam antes.|fama6
ludica|As paredes|tenda|parede|Fazer uma tenda|1|Há coisas que só se dizem embaixo de um lençol.|qual4 fama3
grupo|Os grupos|roda||Abrir um grupo às quintas|2|Na primeira vez, falaram do tempo. Na quarta, do tempo que faltou.|mov5 fama3
grupo|Os grupos|luto|roda|Fazer um grupo para o luto|2|Trazem uma cadeira a mais. Ninguém explica, ninguém tira.|fama9
grupo|Os grupos|pais|roda|Fazer um grupo de pais|2|Descobriram que os adolescentes são todos o mesmo.|mov4 fama4
grupo|A sala grande|cafe||Pôr café e uma mesa redonda|2|O que não saiu na roda sai na xícara.|fama4 mov1
grupo|A sala grande|piano|cafe|Trazer um piano|7|Uma mulher que não falava tocou. A roda respondeu com silêncio.|fama6 qual2
jardim|O jardim|banco||Pôr um banco para conversas andando|1|Alguns só falam de lado.|qual3 fama2
jardim|O jardim|horta|banco|Fazer um canteiro para mexer na terra|2|Um viúvo plantou tomates. Falou deles por três meses e, depois, dela.|qual4 fama4
jardim|O jardim|agua|banco|Pôr uma fonte pequena|4|Cobre o que a parede deixa passar.|qual2 fama3
jardim|O estudo|super||Ter alguém que supervisione|4|Quem escuta também precisa ser escutado.|qual6 t7
jardim|O estudo|biblio|super|Montar uma biblioteca de casos e livros|5|O mais lido é um romance.|qual4
`,
ano: {
sala: ["Na sala", `
Ficar em silêncio numa sessão inteira|No fim, a pessoa disse: "foi a melhor conversa do ano".|qual5
Rever os casos parados|Um deles esperava só uma pergunta. Era simples e dava medo.|qual5 t2
Receber um casal que não se fala|Falaram por bilhetes. No quinto, riram do mesmo erro.|fama6 mov1
Mudar os móveis de lugar|Um paciente notou a poltrona e, por causa dela, o casamento.|qual3
Aceitar um caso fora do costume|Um homem com medo de elevador. Terminaram a terapia no décimo segundo andar.|fama6 qual2
Ouvir alguém que só quer contar uma história boa|Uma hora de alegria. Também conta.|fama5
Escrever menos durante as sessões|Descobriram os olhos.|qual4
Pedir que tragam um objeto|Uma chave, um botão, uma pedra. A pedra falou mais.|qual4 fama2
Atender uma família inteira de uma vez|Nove pessoas, um sofá. O bebê foi quem disse a verdade, chorando.|cx4 fama4
Receber quem acaba de se aposentar|"E agora?" Demoraram seis semanas para gostar da pergunta.|mov4 fama3
Fazer uma sessão caminhando até a ponte|Atravessaram. Era disso que se tratava.|fama7 qual2
Encerrar um processo com festa mínima|Um biscoito, um aperto de mão. A porta dos fundos rangeu bonito.|fama7
Recusar dar um conselho muito pedido|A pessoa ficou brava, pensou e fez melhor.|qual5
Atender à luz de vela durante um apagão|Contaram o que a luz atrapalhava.|fama5 qual1
Trocar "por quê" por "como foi"|Uma palavra a menos de acusação. Mudou tudo.|qual5
Aceitar presentes estranhos|Um pote de geleia escrito "raiva". Estava ótima.|fama4 t2
`],
espera: ["Na sala de espera", `
Tirar todas as revistas de gente perfeita|A sala respirou.|fama5
Pôr uma planta que precisa de cuidado de todos|Está enorme. Cada um acha que é o único que rega.|fama6
Deixar um quebra-cabeça começado|Doze desconhecidos montaram o mar. Falta uma peça: alguém levou, e tudo bem.|fama6
Ligar para quem parou de vir|Uma não vinha por vergonha de estar melhor.|mov4 fama4
Fazer um dia de portas abertas|Vieram perguntar se era aqui que "se deitava". Sentaram.|mov5
Explicar o que é terapia na feira|"É conversar?" "É. Mas de verdade."|mov5 fama4
Pôr uma música tão baixa que se duvida dela|Ninguém reclama, e todos param de mexer as pernas.|fama4 qual1
Colecionar perguntas numa caixa|"Dá para sentir saudade do que não aconteceu?" Há uma palestra sobre isso agora.|fama7
Atender quem não sabe por que veio|São os casos preferidos de {b}.|mov4 qual2
Aceitar que o gato do vizinho entre|Escolhe sempre o colo mais triste. Tem agenda própria.|fama6
Fazer cartões com telefones de socorro|Cabem na carteira. Três foram usados.|fama9
Oferecer chá em vez de café|A ansiedade agradeceu e trouxe a prima.|fama4 mov2
Mandar um bilhete no aniversário difícil de cada um|Não o de nascimento. O outro.|fama9
Reorganizar a agenda por ritmo, não por hora|Quem sai de um caso pesado tem dez minutos de janela.|qual4 t5
Deixar um caderno sem linhas|Tem desenhos, uma receita e um "eu consegui".|fama6
Aprender o nome de todos sem dizer em voz alta|Aqui, reconhecer é com os olhos.|fama5
`],
ludica: ["Com as crianças", `
Montar um teatro de meias|O lobo pediu desculpas. A avó aceitou, com condições.|fama6 qual1
Inventar um remédio para pesadelo|É um spray de água e autoridade. Funciona.|fama7
Dar a uma criança o papel de psicóloga|Sentou, cruzou as pernas e perguntou: "e o senhor, dorme bem?"|fama6 t2
Fazer um dia do monstro|Desenharam todos. Um deles só queria companhia.|qual4 fama3
Conversar pela boca de um urso|O urso tem mais intimidade do que a gente.|qual4
Construir uma cidade de caixas|Uma menina fez a casa sem porta. Na outra semana, desenhou uma.|qual5
Receber uma turma depois de uma perda na escola|Soltaram um balão. Um menino guardou o barbante.|fama9
Jogar bola no jardim com quem não quer falar|Falou no gol. Entre um chute e outro.|fama6 qual1
Ensinar os nomes das raivas|Há a vermelha, a de barriga e a que parece sono.|fama6 qual2
Fazer um álbum de coisas corajosas|"Dormi de luz apagada até o 14." O 14 é um número alto.|fama6
Ouvir irmãos em separado e depois juntos|Tinham o mesmo segredo.|qual4 fama3
Emprestar um boneco para levar para casa|Voltou lavado, com um curativo e um relatório.|fama6
Pintar com as mãos|Os pais esperavam papel. Receberam o filho verde e conversador.|fama5
Contar uma história sem fim|Cada criança pôs um. Nenhum era triste, e um era muito complicado.|fama5 qual1
Treinar o primeiro dia de aula|A mochila tinha um botão da mãe, costurado por dentro.|fama7
Fazer uma guerra de almofadas com regras|A regra um: avisar. Era o que faltava em casa.|qual3 fama3
`],
grupo: ["Nos grupos", `
Fazer uma roda sobre o medo de falar|Ninguém falou por vinte minutos. Depois, não parou mais.|fama6 mov2
Convidar um grupo de bombeiros|Riram muito. No fim, um tirou o capacete, e não havia capacete.|fama9
Fazer uma noite de cartas que não se mandam|Queimaram no jardim. Uma, a pessoa mandou.|fama7
Criar um grupo só de homens|Levaram três reuniões discutindo futebol. A quarta foi sobre os pais.|fama7 mov3
Tocar músicas de cada um|Um rapaz pôs o som de uma cozinha. Era a da avó.|fama6
Montar uma peça com a história do grupo|Trocaram os papéis. O marido fez a mulher. Entendeu.|qual4 fama5
Reunir quem cuida de doentes|"Quem pergunta por você?" Silêncio, e depois todos ao mesmo tempo.|fama8
Fazer uma roda na fábrica|O barulho parou por uma hora. O outro barulho saiu.|cx5 fama4
Cozinhar juntos, sem receita|O bolo não cresceu. A conversa, sim.|fama5 t2
Fazer um grupo de adolescentes à noite|Trouxeram pizza, desprezo e, lá pelas dez, verdades.|mov4 fama5
Aprender a discordar em roda|Discordaram. Saíram juntos para jantar.|qual4
Levar um grupo para ver o mar|Uma gritou para ele. O mar é ótimo ouvinte.|fama8 cx-1
Dar um curso de escuta para professores|"É só ficar quieto?" "É. Tente."|cx4 fama6
Fazer uma roda sem adultos|{c} ficou do lado de fora, ouvindo risos.|fama5
Comemorar um ano de um grupo|Cada um disse uma palavra. Uma delas foi "vim".|fama7
Encerrar um grupo na hora certa|Continuam se encontrando, na padaria, sem precisar.|fama6 qual3
`],
jardim: ["No jardim e na cidade", `
Conversar com as avós na praça|Fazem isso há décadas, de graça e com crochê.|fama6 qual1
Atender depois de uma tragédia na cidade|Foram os últimos a sair do ginásio. Alguém varreu o chão com eles.|fama10 cx-1
Falar na rádio, uma vez por semana|As cartas chegam sem remetente. Respondem a todas.|fama8 mov3
Plantar bulbos no outono com os pacientes|Em setembro, alguém ligou, só para dizer: "saiu".|fama7
Visitar o asilo com perguntas|"Qual foi o melhor beijo?" O asilo não dormiu.|fama8
Dar uma palestra sobre dormir|Dois dormiram. Consideraram sucesso.|fama5 mov2
Ensinar os policiais a conversar com quem está em crise|Um deles usou a frase numa ponte. Funcionou.|fama10
Fazer silêncio por uma manhã na praça|Quarenta pessoas sentadas. Um cachorro foi o primeiro a bocejar.|fama6
Pôr um banco com a frase "sente se quiser conversar"|Quase sempre há alguém dos dois lados.|fama9
Caminhar com quem não consegue sair de casa|Primeiro até o portão. Depois, a esquina. Em junho, a feira.|fama8
Reunir psicólogos da cidade para um dia grátis|Vieram duzentos. Alguns só para dizer uma coisa.|fama8 cx-1
Escrever um livrinho sobre tristeza|A capa é amarela, por teimosia.|fama6 cx2
Visitar uma escola depois do bullying|O menino que batia chorou primeiro.|fama8
Aprender jardinagem com um paciente|Ele ensinou a podar: "corta onde dói menos, perto do olho".|qual4 fama3
Ouvir quem trabalha no cemitério|Tem humor, tem insônia e sabe muito de flores.|fama5 qual2
Tirar uma semana sem ouvir ninguém|O jardim falou bastante.|t8 qual2
`]
},
tarefas: `
Pedir que {n} receba quem chega chorando|Não perguntou nada. Trouxe água e sentou longe, mas à vista.|fama7
Pedir que {n} leia sobre um caso novo|Voltou com três livros e uma dúvida ótima.|qual4
Pedir que {n} cuide da sala das crianças|Achou no castelo de areia um bilhete: "volto".|fama4 qual1
Pedir que {n} organize a agenda|O horário das três ficou para quem não dorme à noite.|mov3
Pedir que {n} conduza uma roda|Falou quatro frases. Foram suficientes.|qual4 hab2
Pedir que {n} acalme alguém no telefone|Contaram juntos as cores da sala. Chegaram até quarenta.|fama8
Pedir que {n} negocie com um convênio|Saiu com um acordo e um funcionário querendo marcar hora.|cx4 mov2
Pedir que {n} fale numa escola|As perguntas vieram em papéis dobrados. Um tinha só um telefone.|fama7
Pedir que {n} regue a planta de todos|Encontrou-a encharcada de carinho.|fama3 qual1
Pedir que {n} descubra por que a sala três é fria|Não era a temperatura. Mudaram o quadro.|qual3 fama2
Pedir que {n} acompanhe um paciente ao hospital|Sentou no corredor até o nome ser chamado.|fama7
Pedir que {n} revise as anotações|Queimou o que não precisava existir.|qual4
Pedir que {n} converse com um pai bravo|O pai baixou a voz sem notar, imitando a de {n}.|fama6
Pedir que {n} compre brinquedos|Voltou com um dragão, um curativo e um telefone sem fio, literalmente.|qual2 fama2
Pedir que {n} observe os grupos|Percebeu quem muda de cadeira. Era importante.|qual5
Pedir que {n} atenda um caso com supervisão|Tremeu antes. Durante, não.|hab2 qual2
Pedir que {n} faça a sala parecer casa|Uma manta, uma luz baixa e um quadro levemente torto.|fama5
Pedir que {n} escreva aos pacientes antigos|"Só para saber." Responderam quase todos, bem.|fama6 mov2
Pedir que {n} encontre um lugar para quem não pode pagar|Achou quatro horas na semana que ninguém via.|fama8
Pedir que {n} tire um dia de descanso|Obedeceu mal. Voltou melhor.|eu8 t2
`,
personas: `
Escuta com o corpo inteiro|Inclina a cabeça dois graus. É o bastante para que contem.|Lembra uma frase dita há um ano, e a devolve no dia certo.|Em casa, prefere que falem os outros. O gato fala bastante.|Quer se especializar em luto.|Pagar a formação|5|qual6 fama4 eu18|Na primeira roda, uma mulher trouxe os sapatos do filho. {n} pôs uma cadeira para eles.
Faz qualquer criança falar|Senta no chão e perde sempre no jogo da memória. Sempre?|Tem uma coleção de narizes de palhaço por estado de espírito.|Aprendeu a esperar com um menino que demorou um ano para dizer "oi".|Quer uma sala das crianças de verdade.|Reformar a sala inteira|6|qual4 mov4 fama4 eu20|Tem túnel, tenda e uma porta de um metro. Os adultos entram de joelhos, o que ajuda.
Guarda segredos como quem guarda pão|Nunca disse a ninguém o que sabe. Nem que sabe.|Cumprimenta pacientes na rua só se eles cumprimentarem antes.|Tem um olhar que diz "pode ir, está tudo certo".|Quer trocar o sistema de fichas por um cofre.|Comprar o cofre e mudar tudo|3|qual5 eu22|A chave tem duas metades. Uma fica com você. Ninguém falou mais disso.
Leva o trabalho para casa sem querer|Sonha com os sonhos dos outros.|Cozinha quando está triste. Cozinha muito bem, ultimamente.|Diz que está tudo ótimo, com três segundos de atraso.|Precisa de alguém que cuide de quem cuida.|Pagar a terapia de {n}|3|eu44|Às terças, sai às quatro. Na quarta, a comida do almoço passou a ser simples.
Acredita em rodas|Põe cadeiras em círculo até na própria cozinha.|Já fez uma torcida adversária conversar. Durou o intervalo.|Diz que ninguém sara de costas para os outros.|Quer levar rodas aos bairros.|Bancar as rodas de rua|3|fama10 mov3 eu20|São sete praças. Numa delas, as cadeiras vieram das casas e nunca mais foram embora.
Ri em horas certas|Fez um homem rir no pior dia. Ele voltou por causa disso.|Usa meias com desenhos, visíveis só para quem olha para baixo.|Tem um dossiê de piadas sobre psicólogos, organizado por escola.|Quer dar um curso de humor para enlutados.|Abrir o curso|2|fama8 qual2 eu20|No quarto encontro, alguém contou a última piada do marido. A sala veio abaixo, das duas maneiras.
`,
papo: `
Disse que ninguém chega atrasado: chega no quanto aguentou.
Contou que aprende mais nos últimos cinco minutos, com a mão na maçaneta.
Acha que saudade devia ter plural só para uso médico.
Perguntou como você está. E não aceitou a primeira resposta.
Falou do cansaço bom e do outro. "Hoje foi do outro."
Sabe quando vai chover pelo tipo de assunto.
`,
sit: `
segredo|O marido na porta|Um homem quer saber o que a mulher conta aqui. Trouxe dinheiro e um sorriso.|Dizer que nem confirma que a conhece|qual5 fama6|Foi embora sem o sorriso. Ela, que esperava na outra sala, respirou.|Chamar a segurança do prédio|fama4 qual3|{a} acompanhou-a pela porta dos fundos. Foi quando ela contou por que vinha.
risco|A frase dita na saída|Com a mão na maçaneta, um rapaz diz: "acho que não venho na semana que vem. Nem em nenhuma".|Fechar a porta e ficar|fama9 qual3|Três horas. Ligaram juntos para o irmão. Ele veio na semana seguinte, e na outra.|Chamar a família e não o deixar só|fama8|Foram todos para o hospital, no mesmo carro. Hoje ele traz o café da roda de quinta.
tribunal|O papel do juiz|Um juiz pede as anotações de uma paciente para um processo de guarda.|Recusar e ir explicar|qual5 fama5|O juiz entendeu. Disse que nunca tinham ido explicar.|Entregar só o que a lei exige|qual3 fama1|Meia página. Ela leu antes. Mudaram uma palavra.
paixao|A carta apaixonada|Uma paciente escreveu a {b} uma carta de amor de nove páginas.|{b} fala sobre isso na sessão|qual5 fama3|Era para outra pessoa, de outro tempo. A nona página já sabia.|Passar o caso para um colega|qual4 t2|Houve mágoa, e depois um bilhete: "obrigada por não ter sido fácil".
famoso_p|O técnico do time|O técnico do time da cidade quer terapia escondido. Na véspera da final.|Atender na cozinha|cx3 fama4|Falou do pai. Escalou o reserva. Ganharam.|Marcar para depois do jogo|qual3 fama3|Perderam. Veio na segunda, com menos pressa e mais assunto.
crianca_ps|O desenho sem boca|Uma menina desenha a família inteira sem boca.|Chamar um por um|qual5 fama5|Havia um assunto que todos tinham proibido. O avô falou primeiro.|Dar a ela um lápis vermelho|qual4 fama3|Demorou. A primeira boca foi a dela.
receita_p|O comprimido da felicidade|Os pacientes perguntam se não é mais rápido um comprimido.|Trabalhar junto com um médico|qual5 mov3|Às vezes é. Às vezes são os dois. Às vezes é mudar de emprego.|Explicar o tempo das coisas|qual3 fama4|"Não é rápido. É para sempre." Alguns foram; quase todos voltaram.
incendio_ps|Depois do incêndio|Um prédio queimou. Há oitenta pessoas num ginásio, sem falar.|Levar cobertor, caderno e tempo|fama11 cx-1|Um menino perguntou se a casa sentiu dor. Pararam todos para responder.|Mandar a equipe em turnos por um mês|fama10 t-1|No último dia, jogaram futebol. O goleiro foi o síndico.
programa|O convite da televisão|Um programa quer {a} dando diagnósticos de famosos, ao vivo.|Recusar|qual4 fama3|Chamaram outro, que errou três vezes, com gravata.|Aceitar, para falar de outra coisa|fama8 mov4|Falou de dormir, de perguntar, de pedir ajuda. Os telefones tocaram uma semana.
vizinho_p|O vizinho barulhento|O bar de baixo começou a ensaiar bateria às quatro da tarde.|Convidar o baterista para uma conversa|fama5 qual1|Ele ensaia de manhã e vem às quintas. O pai dele também batia.|Mudar os horários|qual2 mov-1|Às quatro, atendem quem gosta de bateria. São três.
gato_p|O gato que não veio|O gato do vizinho, que recebia os tristes, sumiu. A sala pergunta por ele.|Pôr a perda na roda|fama6 qual2|Falaram do gato e de mais uma dúzia de coisas que não voltaram.|Adotar outro|fama5 cx-1|No terceiro mês, o antigo apareceu na janela. Agora há uma escala.
dinheiro_p|O homem que paga dobrado|Um empresário quer pagar o dobro para passar na frente da lista.|Recusar|qual4 fama4|Esperou dois meses. Disse que foi a primeira coisa útil que fez: esperar.|Usar para dar horas a quem não pode pagar|fama6 mov2|Ele soube e quadruplicou. Com o recibo no nome da mãe.
silencio_p>silencio_p2:2|A menina que não fala|Uma menina de oito anos parou de falar no Natal. Ninguém sabe por quê.|Esperar com ela, uma hora por semana|qual5 fama4|Dezoito semanas de silêncio, lápis e gato.|Conversar por desenhos|qual4 fama3|Desenhou uma porta. Todas as semanas, a mesma, um pouco mais aberta.
<silencio_p2|A primeira palavra|A menina que não falava parou no jardim, olhou a flor do canteiro e disse: "essa é minha".|Responder só: "é"|fama9 t5|Falou o caminho inteiro. A mãe dirigiu chorando, sem interromper.|Dar a ela o canteiro|fama8 qual2|Tem uma placa. Agora manda em todos nós, em voz alta.
rival_p|A cura em três dias|Um hotel vende "cura total da mente em três dias, com piscina".|Continuar devagar|qual3 fama4|Os curados chegaram na segunda, bronzeados e iguais.|Escrever um artigo|fama7 mov2|Tem uma linha que todo mundo recorta: "piscina ajuda. Três dias, não".
guerra_p@1|O soldado que cozinha|Um ex-soldado não consegue ouvir panela cair. Trabalha numa cozinha.|Ir trabalhar com ele uma noite|fama9 qual3|{c} derrubou a primeira de propósito, avisando. A décima caiu sozinha, e ele riu.|Atender na cozinha da casa|qual4 fama4|Fez um risoto. Contou enquanto mexia, sem olhar.
erro_p@1|O paciente que piorou|Alguém que {b} atendia piorou muito. {b} acha que a culpa é sua.|Rever o caso inteiro com outro colega|t8 qual5|Havia um remédio que ninguém tinha mencionado. E havia limites. Aprenderam os dois.|Dar uma semana e companhia|t9 cx-1|Caminhou muito. Na volta, pôs outra pergunta na lista: "o que você está tomando?"
app_p@3|A terapia do robô|Um aplicativo promete um terapeuta de máquina, dia e noite, de graça.|Estudar e explicar aos pacientes|qual4 fama4|"Ele responde rápido", disse um deles. "O senhor demora. É isso que me ajuda."|Oferecer ao aplicativo os telefones de socorro|fama8|Aceitaram. Na primeira semana, a máquina soube a hora de chamar gente.
juiza@2|A poltrona vazia|Uma paciente antiga morreu dormindo, aos noventa. Deixou para o consultório a poltrona dela.|Pôr na sala de espera|fama7 t3|Os mais aflitos escolhem essa, sem saber.|Usar na sala dos grupos|fama7|É a cadeira a mais. Agora tem estofado.
livro_ps@4|O livro que {a} escreveu|{a} escreveu sobre o trabalho. É lindo. Alguns pacientes podem se reconhecer.|Pedir licença a cada um|qual5 fama7|Todos deram. Dois pediram para mudar o nome para o próprio nome.|Transformar em ficção|fama6 cx3|Virou romance. A cidade inteira acha que o padeiro é o padeiro.
empresa_p@2|O contrato da fábrica|Uma fábrica quer que vocês atendam os operários e contem à chefia quem está "fraco".|Aceitar sem contar nada, por escrito|fama8 mov5 cx3|Leram a cláusula três vezes. Assinaram. O chefe foi o quinto a marcar hora.|Recusar|qual4 fama3|Chamaram outra. Seis operários vieram por conta própria.
sucessor_p@3|O menino da tenda|Um rapaz bate à porta. Aos sete anos, morava dentro da nossa tenda, uma hora por semana.|Mostrar que ela ainda está lá|fama8 t4|Tentou entrar. Coube a cabeça. Disse que ainda cheira a biscoito.|Perguntar como foi|fama7|"Fui embora porque tinha acabado. Voltei para dizer que tinha acabado bem."
rede_ps@4|As doze salas idênticas|Uma empresa quer comprar o consultório e abrir doze iguais, com sessões de vinte e cinco minutos.|Recusar|qual4 t7|"E os outros vinte e cinco?", perguntou {b}. Ninguém tinha pensado.|Vender o nome e ficar com o jardim|cx18 fama-5 t-5|Trocaram a tenda por um tablet. O jardim enche mais do que nunca.
onda_p@1|O mês em que todos sonharam igual|Quatro pacientes que não se conhecem contaram o mesmo sonho: uma casa com água.|Contar na supervisão|qual4 t2|A cidade tinha tido enchente no ano em que eles nasceram.|Não dizer nada e anotar|qual3|No mês seguinte, choveu. Vieram os quatro, mais leves.
aniversario_p@5|A lista das saídas|{a} contou: já saíram daqui, pela porta dos fundos, duzentas e trinta pessoas que não precisaram voltar.|Plantar uma flor para cada|fama8 t6|O jardim ficou pequeno. Transbordou para a calçada.|Brindar com chá|t9|Ninguém disse nada por um tempo. São bons nisso.
prefeita_p@2|A escola inteira|A prefeitura quer ajuda para as escolas. Verba para um; precisam de dez.|Formar professores que escutem|fama10 cx-1|São noventa. Cada um tem agora uma cadeira do lado da mesa.|Atender os casos mais graves|fama7 mov2 t-1|Foram trinta e dois. O trigésimo terceiro ficou esperando, e {c} arrumou uma hora.
`
}));
