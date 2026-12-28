/** VIDA 74 · Produtora de cinema: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('produtora', {
lugares: `
set|O set|camera refletor cenario +claquete +trilho +camera +luz
roteiro|Mesa do roteiro|mesao lousa livros +poltrona +cafeteira +cartaz +luz
montagem|Sala de montagem|computador tela relogio +sofa +mesadesom +luz +computador
figurino|Figurino e cenário|arara costura espelho +manequim +estatua +poltrona +dino
estreia|Fora do set|cartaz poste carro +palco +barraca +trofeu +fachada
`,
papeis: ["produção", "direção e câmera", "roteiro"],
treino: "Roteiro|Câmera|Som|Atores|Montagem|Cenário|Figurino|Orçamento de filme|Festival|Documentário|Efeitos|Dormir pouco",
obras: `
set|O equipamento|camera||Comprar uma câmera de cinema|24|Tem nome, seguro e um guarda-chuva só dela.|qual6 mov2
set|O equipamento|trilho|camera|Comprar trilhos|7|A câmera anda como quem flutua. {a} empurra, bufando.|qual4
set|O equipamento|som|camera|Comprar som de verdade|10|Ouviram a geladeira do vizinho. Pediram licença e desligaram.|qual5
set|O galpão|galpao||Alugar um galpão|15|Já foi hospital, navio e Marte.|mov5 renda5
set|O galpão|mudo|galpao|Isolar do barulho da rua|11|O pamonheiro perdeu a participação nos filmes.|qual4
set|O galpão|chuva|galpao|Construir uma máquina de chuva|5|É a única chuva que obedece. Quase.|qual3 fama3
roteiro|A sala|parede||Forrar uma parede com cenas em papel|1|Um vento reescreveu o segundo ato. Ficou assim.|qual4
roteiro|A sala|roda|parede|Fazer leituras com o bairro|1|O açougueiro achou o furo da história. Vive achando.|qual5 fama3
roteiro|As ideias|gaveta||Comprar histórias de gente comum|3|"O homem que esperou o trem errado" veio numa carta.|mov4 qual3
roteiro|As ideias|serie|gaveta|Escrever uma série|7|São oito capítulos e uma vizinha que manda em todos.|renda8 mov4
montagem|A ilha|tela||Montar uma ilha de edição|12|O filme de quatro horas emagreceu para duas e ficou mais forte.|qual5
montagem|A ilha|sofa|tela|Pôr um sofá para quem espera|2|O diretor dorme ali. É quando se corta melhor.|t5 qual2
montagem|A ilha|musica|tela|Gravar música própria|6|O tema é tocado num serrote.|qual4 fama3
montagem|Os efeitos|efeito||Fazer efeitos em casa|9|O monstro é uma luva, uma lente e muita fé.|qual3 mov3
figurino|O figurino|acervo||Montar um acervo de roupas|7|A farda de general já foi porteiro, rei e pinguim.|perda-4 qual2
figurino|O figurino|costura|acervo|Contratar costura própria|6|Um vestido precisa rasgar igual em onze tomadas.|qual4
figurino|Os cenários|oficina||Fazer uma oficina de cenários|10|O castelo tem dois centímetros de espessura e muita personalidade.|qual4 perda-2
figurino|Os cenários|aluga|oficina|Alugar cenários a outros|3|Marte está alugado até agosto.|renda8
estreia|O público|praca||Passar filmes na praça|3|O lençol é grande. O vento atua.|fama8 mov2
estreia|O público|festival|praca|Criar um festival na cidade|9|Inscreveram-se noventa filmes e um cachorro.|fama10 mov4
estreia|O público|escola|praca|Dar um curso para jovens|4|O primeiro filme deles tem quatro minutos e nenhum adulto.|fama8 renda4
estreia|O dinheiro|publi||Fazer comerciais|3|Trinta segundos sobre um sabão pagam um ano de poesia.|renda9 cx3
estreia|O dinheiro|apoio|publi|Aprender a pedir apoio|2|São setenta páginas. A 71 é a que assina.|cx6 mov3
estreia|O dinheiro|carro|publi|Comprar um carro para a equipe|13|Cabem oito pessoas, uma grua e uma crise.|mov3 perda-3
estreia|O nome|cartaz||Fazer cartazes pintados à mão|2|Roubam os cartazes. É o melhor elogio.|fama6 mov2
`,
ano: {
set: ["No set", `
Filmar um plano de nove minutos sem cortar|No minuto oito, um cachorro entrou. É o melhor ator do filme.|qual6 fama3
Gravar uma cena de chuva no dia mais seco do ano|Os bombeiros vieram e pediram fala.|qual3 fama4
Filmar um beijo entre dois que se odeiam|Dezessete tomadas. Na última, algo mudou, e avisaram a produção.|fama5 t3
Trabalhar com uma atriz de noventa anos|Errou o texto. O texto dela era melhor.|qual5 fama4
Fazer uma explosão pequena|O fogo durou dois segundos; a sobrancelha de {b}, menos.|qual3 t-1
Filmar com uma vaca|Quarenta tomadas. Olhou para a câmera em todas, com reprovação.|cx-1 fama5
Gravar numa casa onde mora gente|A avó fez café para sessenta e entrou no terceiro ato.|fama6 qual2
Fazer um filme numa noite só|Começaram ao pôr do sol. O sol nasceu na última cena, sem cachê.|qual5 t3
Deixar um ator sem saber o que vai acontecer|O susto é verdadeiro. O tapa também foi.|qual4 t-1
Filmar de dentro de um caixão|{c} saiu dali com outra visão da vida.|qual3 t2
Filmar o silêncio de uma fábrica|As máquinas pararam por um minuto. Alguém tossiu, em estéreo.|qual4 fama3
Contratar o bairro como figurante|O dentista morreu quatro vezes, sempre para o mesmo lado.|fama7 mov2
Copiar uma cena famosa com crianças|O gângster tem sete anos e uma chupeta escondida.|fama6
Gravar debaixo d'água|A maquiagem subiu antes de todos.|qual4 cx-2
Comemorar a última tomada|"Valeu!" Ninguém foi embora por duas horas.|t9
Filmar o eclipse como cenário|Dois minutos para acertar. Acertaram em um e olharam no outro.|qual5 fama4
`],
roteiro: ["Na mesa do roteiro", `
Jogar fora metade de um roteiro|A metade que ficou respirou alto.|qual5
Escrever uma história a partir de uma lista de compras|"Leite, corda, flores." Ninguém dormiu.|qual4 mov2
Convidar um detetive aposentado|Riu do segundo ato e escreveu o terceiro.|qual4 fama2
Trocar o final|O de {c} era pior e mais verdadeiro. Ficou.|qual5
Ouvir conversas no ônibus por uma semana|A melhor fala do filme é de uma senhora com um pé de alface.|qual5
Escrever um papel para alguém que ninguém escala|Tem setenta anos, sotaque e o filme inteiro nas costas.|fama8 qual2
Ler o roteiro para presos|"Ninguém rouba assim." Corrigiram. De graça.|qual5 fama4
Fazer um roteiro sem nenhuma fala|São doze páginas de olhares.|qual4 fama4
Discutir uma vírgula até as duas|Tiraram a cena.|qual4 t1
Comprar os direitos de uma lenda local|A lenda está viva e quer opinar no elenco.|fama6 cx-1
Escrever a três, uma frase cada|Era um policial. Virou musical na página nove.|t6 mov2
Dar o roteiro a um crítico severo|Devolveu com uma só anotação: "sim".|fama5 qual3
Pôr humor num filme triste|Riram na página 40. Na 41, foi pior.|qual5
Pesquisar a vida de um farol|O faroleiro escrevia para um navio. O navio respondia.|qual4 fama3
Contar o filme inteiro em um minuto|O investidor assinou no segundo quarenta.|cx7 mov2
Achar o título|Era a primeira palavra do rascunho. Levou onze meses.|qual3 mov3
`],
montagem: ["Na montagem", `
Achar o filme dentro do filme|A história era a da irmã. Ninguém tinha visto, nem a irmã.|qual6
Cortar a cena preferida do diretor|Houve luto. O filme melhorou nove minutos.|qual5 t-1
Mostrar o filme sem som a uma criança|Contou a história certinha, e com um dragão.|qual4
Fazer o som de passos com cocos|São também cavalos, chuva e um coração.|qual3 t3
Gravar a trilha com a banda da cidade|A tuba chorou. Não era para chorar. Ficou.|fama7 qual2
Testar com uma plateia de desconhecidos|Riram num enterro. O enterro foi remontado.|qual5
Usar um erro como cena|A claquete caiu, a atriz riu. Está no trailer.|fama5 qual2
Fazer legendas em cinco línguas|Em uma delas, "saudade" ocupa a tela inteira.|mov4 fama3
Restaurar um filme antigo da cidade|Tem uma corrida de sacos e o avô do prefeito trapaceando.|fama9
Encontrar a cor do filme|Um amarelo que dói um pouco.|qual5
Trabalhar trinta horas seguidas|Na vigésima nona, cortaram o erro e meia parede.|mov3 t-3 qual2
Convidar um músico surdo|Pôs a mão na caixa de som e mudou o compasso.|fama8 qual3
Fazer um trailer melhor que o filme|Tiveram de melhorar o filme.|mov5 qual1
Trocar a ordem das cenas por sorteio|A do sorteio ficou em segundo lugar entre as versões.|qual3 t3
Salvar um filme com a voz de um narrador|A narradora é a padeira. Todos confiam nela.|qual4 fama4
Guardar os negativos com cuidado|Daqui a cem anos, alguém vai ver a sobrancelha de {b} sumir.|qual3 fama2
`],
figurino: ["Nos figurinos e cenários", `
Construir uma rua inteira|Um carteiro entregou uma carta lá.|qual5 fama3
Envelhecer uma jaqueta em um dia|Usaram lixa, chá e uma ladeira.|qual4 t2
Fazer neve em pleno verão|Era sabão. As crianças comeram um pouco. Estão bem.|qual3 fama4
Vestir cem figurantes de 1920|Quatro se recusaram a tirar.|cx-1 fama5 qual3
Montar o monstro|Assustou o guarda-noturno. Ótimo sinal, péssima noite.|qual4 t2
Usar a casa da avó de {a} como palácio|Só mudaram uma cortina. Ela mudou o jeito de sentar.|perda-3 fama4
Emprestar figurinos ao carnaval|Marte desfilou. Ganhou nota dez em alegoria.|fama7
Fazer sangue comestível|Morango. {c} morreu nove vezes, com prazer.|t5 qual1
Pintar um céu de doze metros|Um passarinho bateu nele. Pediram desculpas ao passarinho.|qual5 fama3
Achar um carro de 1950 que ande|Anda. Não para.|qual3 fama3
Construir um quarto que gira|O ator dança no teto. O almoço, também.|qual5 cx-2 fama3
Costurar um vestido com três finais|Um rasga, um queima e um chega intacto à estreia, com a costureira dentro.|qual4 t3
Guardar uma peça de cada filme|O museu tem uma colher muito importante.|fama5
Transformar o galpão em navio|Dois da equipe enjoaram. Em terra firme.|qual4 t2
Vestir um cachorro de detetive|Resolveu o caso antes do roteiro.|fama6 mov1
Fazer uma feira com o que sobrou|O trono foi para o banheiro de um dentista.|cx6 fama2
`],
estreia: ["Fora do set", `
Estrear numa cidade sem cinema|Projetaram na parede da igreja. O padre pediu bis de uma cena.|fama10
Levar o filme a um festival distante|Aplaudiram seis minutos. {b} contou, para não chorar.|fama10 cx-2
Mostrar o filme a quem o inspirou|"Eu não disse isso", disse ela. "Mas devia."|fama8
Fazer uma sessão às três da manhã|Lotou de padeiros, plantonistas e insones.|fama7 mov2
Responder a críticas ruins com flores|Um crítico viu de novo. Mudou meia opinião.|fama6
Pendurar cartazes em toda a cidade|Os bigodes desenhados combinam entre si. É um artista.|mov5
Dar uma sessão para cegos, com narrador|"Agora ela olha para a porta." O cinema inteiro olhou.|fama10
Filmar um comercial de colchões|O ator dormiu de verdade. Foi a melhor atuação do ano.|cx8
Fazer um filme sobre uma fábrica que fechou|Os operários foram à estreia de uniforme.|fama10 qual2
Convidar um cineasta famoso para o almoço|Quis lavar a louça e falou de fracassos.|fama5 qual3
Trocar filmes com um grupo de outro país|O deles não tinha legenda. Choraram na hora certa.|fama6 qual2
Vender pipoca na própria estreia|Deu mais lucro que o ingresso, como manda a tradição.|cx5
Fazer um documentário sobre o rio da cidade|O rio não assinou a autorização.|fama8
Perder um prêmio com elegância|O vencedor agradeceu a vocês, por engano ou não.|fama7
Exibir os filmes da turma jovem|A plateia era de mães. Críticas implacáveis e lanche.|fama8 mov1
Procurar o público que nunca vai ao cinema|"É caro?" "É grátis." "Tem cadeira?" Tinha.|fama9 cx-1
`]
},
tarefas: `
Pedir que {n} ache o lugar perfeito para a cena|Era a cozinha de {n}.|qual4 t2
Pedir que {n} convença o ator a sair do trailer|Não havia trailer. Saiu do banheiro.|qual3 fama2
Pedir que {n} escreva outra vez a cena sete|A sete virou a nove e a nove sumiu. Perfeito.|qual5
Pedir que {n} consiga um elefante para terça|Conseguiu para quarta. Mudaram a terça.|fama6 cx-1
Pedir que {n} alimente sessenta pessoas|Feijão, arroz e um plano de paz.|t8
Pedir que {n} segure o microfone o dia todo|Os braços tremem no filme, se souber ouvir.|qual3 eu-1
Pedir que {n} monte o cartaz|É um sapato e uma porta. Ninguém pergunta mais nada.|mov4
Pedir que {n} grave os sons da cidade|Um portão, um sino, uma briga com final feliz.|qual4
Pedir que {n} peça silêncio à rua|A rua obedeceu, exceto um sabiá, que foi creditado.|qual3 fama3
Pedir que {n} faça as contas do filme|Sobrou para a pipoca.|cx4 perda-2
Pedir que {n} atue numa cena|Só tinha que abrir a porta. Abriu com muita história.|t6 fama2
Pedir que {n} assista ao corte até o fim|Dormiu numa parte. Tiraram a parte.|qual5
Pedir que {n} ensaie com os novos|Fizeram uma árvore, um muro e uma saudade.|qual3 t3
Pedir que {n} leve o filme aos festivais|Vinte envelopes, sete "não", um "sim" manchado de café.|fama6
Pedir que {n} pinte o céu|Pôs uma nuvem com a forma da mãe. Só {n} sabe.|qual4 eu5
Pedir que {n} resolva a falta de luz|Usou os faróis de seis carros. É a cena mais bonita.|qual5
Pedir que {n} convença a prefeitura a fechar a rua|Fecharam a errada. O filme melhorou na errada.|fama3 qual2
Pedir que {n} filme o que quiser por um dia|Filmou sombras. Vão usar todas.|qual4 eu8
Pedir que {n} acalme a direção|Disse "corta" com carinho.|t5
Pedir que {n} escolha a música do fim|Ninguém se levantou durante os créditos.|qual4 fama3
`,
personas: `
Resolve o impossível até o meio-dia|"Preciso de um trem." "A vapor?" Trouxe o trem.|Tem no telefone um domador, um bispo e um vendedor de gelo.|Nunca viu um filme em cadeira.|Quer produzir um filme do próprio jeito.|Dar um filme pequeno|7|fama9 mov4 eu24|Foi feito em doze dias, com um trem. Na estreia, {n} sentou pela primeira vez. Levantou no meio, por hábito.
Escreve diálogos que parecem ouvidos atrás da porta|Muitos foram.|Fala as falas em voz alta no mercado.|Tem um arquivo de últimas frases.|Quer escrever sobre a própria família.|Dar seis meses|5|qual6 fama8 eu22|A família inteira viu. Silêncio nos créditos. Depois, a tia: "eu não sou tão magra". Estava tudo bem.
Enxerga em planos|Anda pela rua com os dedos em moldura. Já bateu num poste.|Conhece a luz de cada janela da cidade às quatro.|Filmou o próprio casamento de memória, depois.|Quer dirigir.|Entregar a direção|9|qual4 fama9 mov2 eu28|A mão tremeu na primeira ordem: "ação", quase um pedido. Todos obedeceram como a um trovão.
Costura uma época inteira em uma noite|Sabe quantos botões tinha 1912.|Vê um filme e só lembra das golas.|Já vestiu um cadáver que respirava. Pediu que não respirasse.|Quer um ateliê com luz e gente.|Montar o ateliê|7|qual5 renda4 eu22|O primeiro vestido de lá foi para uma cena cortada. Está na vitrine, como protagonista.
Ouve o que ninguém filma|Leva o gravador ao dentista.|Fez o mar com arroz e uma bacia. Um marinheiro enjoou.|Reconhece uma casa vazia pelo eco.|Quer gravar os sons que estão acabando.|Bancar a viagem|4|fama8 qual4 eu24|Tem um bonde, uma máquina de escrever, um amolador. No fim, alguém chamando os filhos para jantar da janela.
Já trabalhou no palco e desistiu|"Eu ia bem. Tinha medo de que me vissem."|Lê com o elenco como ninguém.|Decora o filme inteiro e sussurra junto.|Quer voltar, num papel pequeno.|Escrever o papel|1|fama8 qual3 eu32|É um porteiro. Três falas. Na estreia, a plateia bateu palmas quando ele abriu a porta.
`,
papo: `
Disse que todo filme é salvo por alguém que ninguém agradece.
Contou que chora em trailers. Em filmes, analisa.
Acha que a vida tem má iluminação e ótimos figurantes.
Perguntou que cena da sua vida você cortaria. E qual deixaria mais longa.
Sonhou com os créditos subindo. Faltava um nome, e acordou para lembrar qual.
Diz que a palavra mais bonita do ofício é "silêncio", gritada.
`,
sit: `
ator_p|O astro não sai do hotel|O ator principal brigou com o travesseiro e não vem. São sessenta pessoas esperando, a hora está correndo.|Filmar todas as cenas em que ele não está|qual3 cx2|Descobriram que o filme andava melhor sem ele. Ele veio correndo à tarde.|Ir ao hotel com um travesseiro|fama4 t3|Era o da mãe dele, mandado por táxi. Chorou, filmou, ganhou prêmio.
dinheiro_f|O filme pela metade|Acabou o dinheiro. Falta filmar o final e pagar o aluguel de Marte.|Mudar o final para caber no quintal|qual5 fama4|Dois personagens, um varal. Dizem que é o melhor final em anos.|Vender cotas ao bairro|fama9 cx3|Cento e oito produtores. Todos quiseram opinar no cartaz.
censura|A cena cortada|Um órgão do governo quer que você corte onze minutos.|Exibir onze minutos de tela preta|fama12 cx-3|O público ficou em silêncio até o fim. Foi a cena mais discutida do ano.|Cortar um e discutir dez|fama3 qual2|Tiraram um beijo que ninguém defendia. Os dez estão lá.
velho_cine>velho_cine2:3|O projecionista|O último projecionista da cidade quer se despedir com um filme. O cinema fecha na sexta.|Fazer um filme sobre ele|fama10 cx-1|Ele mesmo projetou. Na cena em que apagava a luz, apagou a luz.|Encher a sala uma última vez|fama9|Havia gente sentada nas escadas. Ele errou o foco de propósito, para demorar.
<velho_cine2|A chave do cinema|O cinema fechado está à venda. O projecionista aparece na porta com uma chave e um pano.|Comprar com o bairro|fama13 cx-9 mov5|Reabriu com o filme dele. O ingresso custa uma cadeira: cada um trouxe a sua.|Alugar uma vez por mês|fama9 cx-2 mov2|A primeira sexta do mês tem fila e cheiro de poeira boa.
urso_p|O dublê|A cena pede que alguém pule do trem. O dublê está com soluço.|Reescrever: ninguém pula|qual4 t4|Ele olha o vão, senta e tira o sapato. A plateia pula por dentro.|Esperar passar|cx-2 qual3|Levaram susto nele por três horas. Pulou às cinco, lindo, soluçando no ar.
premio_p|O prêmio internacional|Indicaram o seu filme a um prêmio enorme. A viagem custa mais que o filme.|Ir com a equipe inteira, de favor em favor|fama11 cx-3 t8|Perderam. Dançaram com os vencedores até as cinco.|Mandar uma pessoa só|fama8|Mandaram a costureira. Ela consertou a gola de uma estrela no banheiro. Estão ligadas para sempre.
real_p|A história de verdade|O filme é sobre um crime real. A mãe da vítima telefona: ninguém perguntou a ela.|Parar e ir até ela|fama10 cx-4 qual4|Mudaram quase tudo. O filme se chama agora como o filho dela.|Mostrar o filme a ela antes de todos|fama6 qual2|Pediu que tirassem uma cena. Tiraram. Era a mais forte, e estava errada.
incendio_p2|O cenário em chamas|O refletor caiu, o castelo pegou fogo. As câmeras estavam ligadas.|Salvar as pessoas e deixar a câmera|fama5 qual3 cx-5|Não se feriu ninguém. A cena está no filme: não havia no roteiro.|Apagar tudo e reconstruir|cx-7 t4|O segundo castelo tem três centímetros de espessura. Progresso.
sobrinha|A sobrinha do banqueiro|O banco paga o filme inteiro, desde que a sobrinha do dono seja a heroína.|Fazer um teste com ela, como com todos|qual4 fama4|Era péssima heroína e ótima vilã. O banco aceitou, com orgulho.|Recusar|fama6 qual3|Filmaram com a padeira. O banqueiro foi ver e assobiou.
animal_p|A vaca processa|O dono da vaca quer parte da bilheteria. Diz que ela foi a melhor do elenco.|Dar crédito e um saco de ração por sessão|fama8 cx-1|Tem o nome depois do protagonista e antes do diretor.|Pagar uma diária|cx-2 fama2|A vaca trabalhou com outro diretor depois. Dizem que mudou.
crianca_f|A atriz de oito anos|A atriz de oito anos está cansada. A mãe insiste que ela aguenta.|Parar por hoje e brincar no cenário|fama7 cx-2 qual2|No dia seguinte, fez em uma tomada. O castelo tinha virado casa.|Reduzir o papel|qual2 t3|Ficou menor e melhor. A mãe não agradeceu; a menina, sim, muitos anos depois.
pirata_p|O filme vendido na esquina|O filme ainda não estreou e já está à venda na calçada, em cópia tremida.|Comprar todas e autografar|fama8 cx-1|O vendedor pediu um cartaz. Faz a melhor propaganda da cidade.|Adiantar a estreia para hoje|mov6 fama4|Encheu. Na plateia, o vendedor, de graça, explicando o final aos amigos.
roteiro_r|O roteiro no lixo|{c} jogou fora um roteiro. {b} achou, leu e não consegue falar.|Pedir licença para filmar|qual6 t8 cx-3|É sobre um pai. {c} não foi à estreia. Foi à segunda sessão, no fundo.|Devolver sem dizer nada, com uma linha sublinhada|t7 qual3|Levou um ano. Voltou com o fim escrito.
critico|A crítica de uma palavra|O jornal publicou a crítica do filme novo: "Não."|Pôr no cartaz|fama9 mov5|"Não." Fila na porta para saber o quê.|Convidar o crítico para o próximo set|fama5 qual3|Segurou o microfone por nove horas. A crítica seguinte teve quatro páginas.
extra|O figurante 47|O figurante 47 aparece em todas as cenas. Ninguém o contratou.|Escrever um papel para ele|fama8 qual2|Era um viúvo que não queria ir para casa. Tem agenda agora, e agente.|Perguntar quem é|fama6|"Eu vim entregar uma pizza, na terça passada."
bairro_f@1|A novela do bairro|Uma emissora quer transformar a série em novela: cento e oitenta capítulos e um gêmeo malvado.|Aceitar, com o gêmeo|cx12 mov5 qual-2|O gêmeo é o preferido do país. A vizinha mandona ganhou fã-clube.|Continuar com oito capítulos|qual5 fama6|Reprisam todo ano. As pessoas reclamam que acaba.
robo_p@3|A atriz que não existe|Oferecem uma atriz feita por computador. Não come, não erra, não envelhece.|Recusar|fama5 t7 qual2|"E o que ela faz quando esquece a fala?", perguntou a de noventa anos.|Usar para rejuvenescer uma cena|cx-3 qual2 fama2|Vinte anos a menos em oito segundos. A atriz ficou olhando muito tempo.
som_p@1|A voz da mãe|Na gravação de uma praça, {b} reconheceu, ao fundo, a voz da própria mãe chamando alguém.|Deixar no filme|t8 qual3|Está aos 42 minutos. Quem sabe, espera por ela.|Dar a gravação a {b}|t9|São quatro segundos. Bastam.
aluno_p@3|O filme da turma jovem|O filme de quatro minutos da turma jovem foi escolhido por um festival. O de vocês, não.|Ir com eles|fama10 t6|Seguraram as mochilas e as gravatas. Ganharam uma menção e uma mala perdida.|Mandar flores e trabalhar|qual3 fama4|O filme seguinte de vocês tem quatro minutos a menos e nenhum adulto sábio.
estudio_p@4|O estúdio grande|Um estúdio enorme compra a produtora, se fizerem "o mesmo filme, só que cinco vezes".|Recusar|fama7 qual3 t4|Fizeram um filme sobre um homem que faz o mesmo filme cinco vezes.|Fazer um, com o nome deles|cx22 fama-3 qual-2|Tem carros, explosão e uma cena, aos 42 minutos, que é de vocês.
diretor_p@2|A briga no meio da rua|{a} e {b} discordam do final. Não se falam há nove dias. Falta filmar o final.|Filmar os dois|qual4 cx-2 t5|A plateia escolhe por sorteio. {a} e {b} vão a todas as sessões, torcer.|Trancar os dois na sala de montagem|t4 qual5|Saíram às quatro da manhã com um terceiro final e um sanduíche dividido.
restauro_p@5|A primeira bobina|Acharam o primeiro filme de vocês: três minutos, som ruim, um dedo na lente.|Exibir antes de cada estreia|fama8 t6|O dedo tem fãs.|Refazer igual, com tudo o que aprenderam|qual4 t7|Ficou perfeito e sem graça. Puseram o dedo.
noite_p@1|O set às quatro da manhã|São quatro da manhã, a cena não sai e a equipe está rindo de tudo. Já não é um riso bom.|Mandar todos dormir|t9 cx-2|Às duas da tarde, saiu na primeira. A claquete estava com marca de travesseiro.|Pedir mais uma, só mais uma|qual3 t-4|Saiu na décima primeira. {b} dormiu dentro do navio.
carta_p@2|A carta da espectadora|Uma mulher escreve: viu o seu filme, desceu do ônibus e voltou para falar com o irmão, depois de doze anos.|Ler no set, antes do primeiro "ação"|t10 qual2|Ninguém reclamou do café naquele dia.|Convidar os dois para a próxima estreia|fama8|Sentaram separados por um pacote de pipoca. Dividiram a pipoca.
homenagem@6|O nome na rua|A cidade quer dar o nome da produtora à rua onde filmaram o navio.|Pedir que seja o nome do projecionista|fama12|Ele inaugurou. Demorou para tirar o pano, por gosto do suspense.|Aceitar e filmar a inauguração|fama8 mov3|O sabiá entrou no quadro. Contrato vitalício.
fim_p@7|O filme que não fizeram|Há um roteiro que vocês adiam desde o começo. Nunca há dinheiro, tempo nem coragem.|Fazer agora|qual6 fama9 cx-8|Não é o melhor filme. É o que todos param quando está passando.|Ler em voz alta, a equipe inteira|t10 qual3|Foi como ver. {c} fez a chuva com arroz.
`
}));
