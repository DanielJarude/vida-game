/** VIDA 74 · Semicondutores: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('semicondutores', {
lugares: `
fab|A fábrica branca|wafer robo esteirar +wafer +robo +luz +wafer
projeto|A sala dos circuitos|computador lousa mesao +computador +chips +vaso +cafeteira
teste|O laboratório de testes|chips microscopio bancada +chips +balanca +luz +computador
quimica|A água e os gases|tanque barril cones +tanque +bomba +silo +planta
porta|A portaria do mundo|galpao caminhao caixas +aviao +onibus +arvore +globo
`,
papeis: ["sala limpa", "projeto de chips", "testes"],
treino: "Fotolitografia|Química pura|Sala limpa|Projeto de circuitos|Microscópio|Água ultrapura|Robôs|Estatística|Óptica|Materiais|Segurança química|Paciência fina",
obras: `
fab|A sala|ar||Trocar o ar seiscentas vezes por hora|28|Um hospital, perto daqui, parece uma feira.|qual9
fab|A sala|roupa|ar|Fazer roupas que não soltem fio|9|Todos parecem fantasmas educados.|qual7 t3
fab|A sala|trilho2|ar|Trilhos no teto para levar as lâminas|36|As lâminas passam por cima da cabeça das pessoas, como pensamentos.|mov8 perda-4
fab|As máquinas|luz||Comprar uma máquina que desenha com luz|50|Veio em quarenta caixas, três aviões e um técnico que não sorri.|qual10 mov5
fab|As máquinas|extra|luz|Desenhar ainda menor|49|Cabem agora vinte bilhões de peças numa unha. Pediram uma unha para conferir.|qual10 renda8
fab|As máquinas|treme|luz|Isolar o chão da rua|22|O caminhão do lixo deixou de estragar processadores às terças.|qual9
projeto|Os projetos|prop||Desenhar um chip próprio|38|Levou dois anos, onze pizzas por noite e um divórcio, reconciliado.|mov9 qual5
projeto|Os projetos|barato|prop|Fazer um chip simples e muito barato|19|Está em geladeiras, brinquedos e num par de sapatos que ninguém pediu.|renda10 mov4
projeto|Os projetos|ouvido|prop|Um chip para aparelhos de surdez|24|Um menino ouviu a chuva. Perguntou quem estava fazendo aquilo.|fama16
projeto|Os projetos|ia|prop|Um chip que aprende|45|Reconhece um gato em qualquer posição. Os gatos estão tomando providências.|mov9 renda7
projeto|O estudo|univ||Montar um curso com a universidade|14|Formaram-se trinta. Vinte e nove ficaram. O outro toca trombone.|qual7 fama6
teste|Os testes|todos||Testar chip por chip, no frio e no quente|17|Alguns falham por timidez.|qual9
teste|Os testes|micro|todos|Um microscópio que vê átomos|37|São redondos. {b} respirou melhor, sem saber por quê.|qual10
teste|Os testes|mapa|todos|Fazer um mapa dos defeitos|8|Formavam um desenho: era a digital de alguém.|qual9 perda-4
teste|O aproveitamento|resto|mapa|Vender os imperfeitos para brinquedos|6|Um urso fala com atraso. As crianças gostam mais dele.|perda-7 mov3
teste|O aproveitamento|areia|resto|Reciclar as lâminas quebradas|13|Viram painéis de sol. Uma lâmina ruim dá uma ótima janela.|perda-6 fama5
quimica|A água|pura||Purificar a água até ela não ser quase nada|26|É tão limpa que tira sais de quem bebe. Ninguém bebe. {c} provou: "falta conversa".|qual9
quimica|A água|volta|pura|Reaproveitar nove em cada dez litros|31|O rio perguntou se estávamos bem.|perda-7 fama9
quimica|Os gases|sensor||Sensores em cada canto|16|Um deles apitou por causa do almoço de peixe. Melhor assim.|qual7 t7
quimica|Os gases|limpo|sensor|Tratar tudo o que sai pela chaminé|27|Só sai vapor. Uma andorinha se instalou na beira.|fama11
quimica|Os gases|bosque|limpo|Plantar um bosque em volta|10|Na hora do almoço, trezentos fantasmas de branco comem sob as árvores.|t8 fama6
porta|A entrega|estoque||Guardar um estoque de segurança|20|O dia em que faltou no mundo, não faltou aqui.|mov7 qual3
porta|A entrega|direto|estoque|Vender direto aos inventores pequenos|7|Um rapaz de garagem comprou onze. No ano seguinte, onze milhões.|mov6 fama7
porta|A entrega|seg|estoque|Uma segunda fábrica, longe dos terremotos|51|São gêmeas. Quando uma espirra, a outra trabalha.|renda12 qual4
porta|A gente|creche||Uma creche que funciona nos três turnos|15|Às três da manhã, alguém canta para doze berços.|t12 fama6
porta|A gente|escola|creche|Uma escola técnica no bairro|18|As mães aprenderam primeiro.|fama12 qual4
`,
ano: {
fab: ["Na sala branca", `
Caçar uma partícula de pó por nove horas|Era de giz. A professora visitante pediu perdão.|qual9
Fazer um dia inteiro sem um defeito|Desconfiaram dos aparelhos. Os aparelhos ofenderam-se.|qual9 t4
Reconhecer os colegas só pelo jeito de andar|{a} anda como quem carrega sopa.|t7
Trocar uma lâmpada especial|Do preço de uma casa. Doze pessoas a carregaram sem falar.|qual8
Desenhar um poema de quatro versos numa lâmina|Dá para ler com um microscópio e um pouco de vontade.|fama8 t5
Receber o técnico que não sorri|No nono dia, sorriu. Foi fotografado.|qual6 t6
Parar tudo por um minuto e ouvir a máquina|Ela faz "tsc" como quem corrige.|qual8
Refazer dez mil lâminas por causa de um rio que subiu|A umidade sabe entrar por onde ninguém convidou.|qual7 cx-1
Ajustar a luz até um átomo de folga|{b} ajustou, conferiu, ajustou, foi buscar a mãe no aeroporto, conferiu.|qual10
Treinar os robôs para esperar uns pelos outros|"Depois de você." "Imagine." Perderam nove segundos por gentileza.|mov5 t3
Fazer um chip com os nomes de todos os que trabalham aqui|Quatro mil nomes no espaço de um grão de arroz.|t11 fama4
Descobrir por que a terça rende menos|É o dia do lixo. O mundo treme um pouquinho.|qual9
Deixar uma turma ver pela janela|"São astronautas?" "Mais ou menos."|fama7 t4
Fazer as pazes com a poeira|Descobriram que a daqui de fora também é bonita, contra a luz.|t6
Bater o recorde de lâminas por hora|O trilho do teto parecia o céu no dia da migração.|mov9
Desligar tudo pela primeira vez em seis anos|O silêncio assustou o segurança do outro lado da rua.|qual7 perda-4
`],
projeto: ["Na sala dos circuitos", `
Encurtar um caminho em três milionésimos|O computador do mundo ficou um tantinho mais rápido e ninguém agradeceu.|qual9
Desenhar um circuito que parece uma cidade|{c} acha a própria rua, no canto esquerdo.|qual6 t5
Achar um erro na véspera da produção|Um fio que ia de nada a lugar nenhum.|qual10
Usar o mapa do metrô como inspiração|Deu certo, com baldeação.|qual6 t4
Fazer um chip que gasta quase nada|Um relógio de parede promete andar cento e dez anos. Quem vai conferir?|mov7 fama5
Convidar um músico a ouvir o circuito|"Aqui atropela." Atropelava.|qual7 fama4
Refazer um projeto de vinte anos atrás|Era melhor em duas coisas. Copiaram as duas e o bom humor.|qual7
Explicar um transistor a uma avó|"É uma torneirinha." Os engenheiros adotaram.|fama7 t4
Trabalhar uma noite com as luzes apagadas|Vinte rostos azuis e um cheiro de pizza fria.|qual6 t3
Dar um nome a cada chip|Os rápidos têm nome de vento; os baratos, de passarinho.|mov5 fama3
Resolver no papel o que a máquina não resolveu|Guardanapo, meia hora, um risco. Emolduraram o molho.|qual8 perda-3
Esconder um desenho minúsculo no canto do circuito|Um tatu. Só o acha quem olha com carinho e quarenta mil vezes de aumento.|t8 fama5
Fazer um concurso de menor circuito do mundo|Venceu uma estudante. Chamou-o de "Quase".|fama9
Ajudar um brinquedo a cantar afinado|O urso com atraso faz agora a segunda voz.|mov5 fama4
Provar que a ideia mais elegante estava errada|A feia funciona. Aprenderam a gostar dela.|qual8 t3
Trocar ideias com um rival, num elevador parado|Quarenta minutos. Saíram com um padrão mundial.|mov7 fama5
`],
teste: ["No laboratório de testes", `
Fritar um chip num ovo|O ovo ficou pronto. O chip pediu demissão.|t5 qual5
Achar o defeito que só aparece às quatro da tarde|O sol entrava por uma fresta e pousava nele.|qual10
Congelar um processador|A menos cento e noventa, pensa com clareza invejável.|qual8
Separar os bons dos ótimos|Os ótimos vão para satélites. Os bons, para salvar receitas de bolo.|qual6 cx4
Reprovar um lote de um milhão|O gerente fechou a porta da sala, gritou, abriu, assinou.|qual10 cx-1
Ver um átomo fora do lugar|"Ali." "Onde?" "Ali." Levaram quatro horas para concordar.|qual9
Testar com o celular da mãe de {a}|Se aguenta a mãe de {a}, aguenta o mundo.|qual7 t5
Rodar o mesmo cálculo por um ano|Deu sempre o mesmo. Foi muito emocionante, garantem.|qual9
Comparar com o do concorrente, às cegas|Escolheram o do concorrente. Foi uma semana produtiva.|qual8 t2
Fazer um chip falhar com elegância|Avisa, guarda tudo, apaga a luz e sai.|qual8 fama4
Dar aos alunos um lote de defeituosos|Fizeram um mosaico da cidade. Os queimados viraram a noite.|fama8
Achar um fóssil dentro de um chip|Era uma partícula do início dos trabalhos, com data.|qual5 t4
Medir quanto pensa um chip numa pizza|O bastante para prever a próxima pizza.|qual6 t4
Escutar um chip com um rádio velho|Canta quando faz conta difícil.|t5 qual5
Confiar na mão de quem testa há trinta anos|"Este não." Os aparelhos concordaram no dia seguinte.|qual9
Fazer um exame num chip de 1971|Ainda soma. Devagar e com muito respeito por cada parcela.|fama7
`],
quimica: ["Entre a água e os gases", `
Provar que a água que sai é mais limpa do que a que entra|{c} encheu um aquário. Os peixes estão gordos e filosóficos.|fama10
Trocar um gás perigoso por um sem graça|O sem graça é o herói do ano.|t9 qual6
Fazer um treino de vazamento|Quatrocentos fantasmas no bosque, contando-se. Faltava um: estava no banheiro, muito calmo.|t7 qual5
Guardar água para o mês seco|Emprestaram metade à cidade em setembro.|fama13
Procurar o cheiro que ninguém devia sentir|Era a marmita. De novo.|t5 qual4
Mostrar aos bombeiros cada tubo|São noventa quilômetros. Eles decoraram com uma música.|qual6 fama5
Fazer um acordo com os agricultores do vale|Primeiro o arroz, depois os chips. Em outubro, inverte.|fama12
Trocar a tubulação num fim de semana|Segunda, às seis, ninguém percebeu. Era o plano, e doeu.|qual7 perda-3
Comprar areia de uma praia certa|É a mais pura do mundo. A praia não sabe e brinca com ela.|qual7 cx-1
Medir o ar do bairro e publicar todo dia|Colam na porta da padaria, ao lado do preço do sonho.|fama9
Descobrir que o ácido do vizinho era mais puro|Compraram dele. Ele nunca tinha recebido elogio por ácido.|qual6 fama3
Limpar a chaminé com uma andorinha dentro|Esperaram agosto.|fama8 t4
Reaproveitar o calor para aquecer a escola|Em julho, ninguém falta.|fama11 perda-3
Fechar um poço e abrir outro, mais fundo|A água de lá tinha onze mil anos e nenhum gosto por pressa.|qual6
Levar a água pura a um hospital, numa urgência|Quarenta barris antes do amanhecer.|fama12
Trocar o óleo das bombas ouvindo rádio|A bomba quatro prefere futebol. Vibra menos.|qual6 t4
`],
porta: ["Na portaria", `
Embarcar uma fortuna dentro de uma maleta|Cabia tudo num colo. O dono do colo não respirou de Campinas a Tóquio.|cx11
Salvar uma fábrica de respiradores que parou por falta de um chip|Faltavam nove mil. Acharam, testaram, foram de táxi.|fama16
Receber um presidente vestido de fantasma|Foi a primeira vez que ninguém lhe viu a gravata.|fama7 t4
Atender o rapaz da garagem|Pagou com moedas. Hoje manda flores.|fama7 mov4
Dizer aos clientes que haverá pouco para todos|Dividiram com régua. Primeiro, hospitais.|fama11 mov3
Descobrir que falsificam os seus chips|Os falsos nem falham direito.|perda-6 fama4
Trocar chips por trigo com um país em crise|O trigo ficou no refeitório por meses. Sabem hoje quarenta receitas.|fama9 t5
Ver um filme em que o vilão quer roubar a fábrica|Riram: ele entrou sem touca.|t7 fama4
Vender para os dois lados de uma disputa|Jantaram duas vezes na mesma noite, com igual conversa.|cx10
Convencer alguém famoso a voltar para o país|Queria a praia, a mãe e o microscópio. Tinham os três.|qual8 fama5
Mandar chips para uma escola que faz robôs|O robô deles varre, dança e pede desculpas.|fama9
Fazer um jantar para as famílias do turno da noite|Conheceram enfim o Sol e uns aos outros, nessa ordem.|t10
Contar os prédios que têm um pedaço daqui|Todos. {b} parou de contar no elevador.|fama6 t4
Atender um relojoeiro que precisava de um só|Um. Embalaram com laço.|fama7
Fazer a mudança de uma máquina de cento e oitenta toneladas|Fecharam a estrada. As crianças acenaram como a um rei.|qual6 fama5
Abrir as contas aos vizinhos|"Vocês gastam isso tudo de água?" Gastavam. Hoje, um décimo.|fama9 perda-3
`]
},
tarefas: `
Pedir que {n} encontre o átomo teimoso|"Pronto. Está no lugar." Ninguém mais viu. O chip, sim.|qual10
Pedir que {n} vista a roupa em menos de dez minutos|Nove e quarenta. Do avesso.|t6 qual3
Pedir que {n} fale com o técnico que não sorri|Trocaram três palavras. Ele mandou um cartão de Natal.|qual7 t3
Pedir que {n} desenhe um caminho mais curto|Economizou dois elétrons. Eles agradecem.|qual9
Pedir que {n} vá buscar areia|Voltou com areia, bronzeado e um contrato.|perda-5 t3
Pedir que {n} acalme o cliente que quer tudo ontem|"Ontem, não. Quinta, sim." Quinta, sim.|cx8 fama3
Pedir que {n} explique o que se faz aqui na escola|"Eu faço a parte do telefone que pensa." Pediram autógrafo.|fama8
Pedir que {n} cace o defeito das quatro da tarde|Colou um papel na fresta. Prêmio nacional.|qual10
Pedir que {n} ache gente boa em cidade pequena|Trouxe uma consertadora de rádios. Ouve transistor.|qual7 t4
Pedir que {n} revise a tubulação do gás dois|Achou um aperto a menos. Apertou. Sentou-se um pouco.|qual8 t4
Pedir que {n} conte as lâminas do mês|Onze mil, duzentas e uma. A uma era a do poema.|qual5
Pedir que {n} negocie a máquina nova|Conseguiu um desconto do tamanho de um prédio.|perda-9
Pedir que {n} cuide dos berços na madrugada|Cantou baixinho por engano no rádio da fábrica. Pediram bis.|t9
Pedir que {n} escolha o próximo projeto|"O do menino da chuva." Escolheram.|fama8 mov3
Pedir que {n} leia o relatório de trezentas páginas|Na 212, uma vírgula custava milhões.|perda-7 qual3
Pedir que {n} meça a chuva para o tanque|Mediu, bebeu, aprovou.|perda-4 fama2
Pedir que {n} defenda o prazo da equipe|"Se for para amanhã, fica pronto amanhã e errado."|t9 qual4
Pedir que {n} dê um nome ao chip novo|"Minuano." Passa rápido e não pede licença.|mov6
Pedir que {n} mostre a fábrica ao concorrente|Mostrou o bosque, demoradamente.|qual4 t5
Pedir que {n} tire a touca e vá para casa|Foi. Tinha esquecido a cor do próprio cabelo.|eu9
`,
personas: `
Enxerga o que o microscópio insinua|Tem os olhos mais disputados do laboratório e usa óculos de farmácia.|Cata grãos de arroz para relaxar.|Reconheceu um defeito pelo contorno, como se reconhece um primo.|Quer um microscópio de átomos.|Comprar um só para isso|16|qual12 eu24|Na primeira noite, escreveu com nove átomos uma letra. Ninguém pergunta de quem é a inicial.
Desenha circuitos como quem borda|Risca com lápis de cor; os computadores se conformam.|Faz toalhas de crochê com o mapa dos próprios chips.|Põe sempre um tatu escondido.|Quer um chip que qualquer inventor do mundo possa copiar.|Dar o projeto de graça|7|fama16 mov4 eu22|Já o usam em três mil invenções. Uma delas é uma colher que avisa que a sopa está quente. {n} tem doze.
Cuida da água como de um rio pequeno|Sabe de onde veio cada litro.|Cresceu num lugar em que se esperava o caminhão-pipa.|Fecha as torneiras dos outros, em restaurantes.|Quer que a fábrica devolva toda a água que usa.|Bancar o projeto da água|12|fama14 perda-6 eu24|No dia em que o hidrômetro ficou parado, {n} deu duas batidinhas no vidro e foi olhar o rio.
Trabalha à noite por escolha|Diz que a madrugada tem menos partículas.|Conhece as corujas do bosque e um taxista.|Escreve cartas às quatro e as manda às oito, se ainda concordar.|Quer que o turno da noite tenha a mesma vida que o do dia.|Médico, comida quente e escola às três da manhã|8|t14 fama5 eu22|Abriram uma turma de violão das quatro às cinco. O bosque inteiro sabe a mesma música.
Voltou de longe com uma ideia na mala|Trabalhou onze anos onde se fazem os melhores.|Sente falta de neve às quartas.|Fala dormindo em três línguas, todas técnicas.|Quer provar que dá para fazer aqui.|Dar a linha mais difícil|20|qual11 mov5 eu22|O primeiro lote perfeito saiu numa terça, sem vento. Mandou um para o antigo chefe, num envelope, sem bilhete.
Conserta robôs ouvindo-os|"Este está triste do cotovelo."|Começou com o rádio do avô, que ainda toca.|Tem nos bolsos quatro parafusos que não são de lugar nenhum.|Quer ensinar eletrônica a quem conserta coisas na rua.|Montar a oficina no bairro|5|fama12 qual4 eu22|Apareceram trinta, com três televisões e um liquidificador. No fim do ano, um deles achou um defeito que a fábrica não achava.
`,
papo: `
Disse que passa o dia fazendo cidades onde ninguém vai morar.
Contou que, quando o telefone cai no chão, ouve quatro mil pessoas prendendo a respiração.
Acha que o pó é só o mundo querendo entrar.
Perguntou qual foi a menor coisa que já mudou a sua vida.
Reparou que, com a roupa branca, as pessoas passam a sorrir com os olhos.
Diz que o segredo é areia, luz e teimosia. "Muita areia, muita luz."
`,
sit: `
falta_s|O mundo sem chips|Faltam chips no mundo inteiro. Pagam dez vezes mais. Hospitais, brinquedos e um exército ligam ao mesmo tempo.|Hospitais primeiro, preço de sempre|fama17 mov3|Um diretor de hospital apareceu com um bolo e nove enfermeiros. O exército esperou na fila, atrás dos ursos.|Vender a quem paga mais|cx20 fama-7|Entrou uma fortuna. {a} leu no jornal sobre um respirador parado, dobrou a página e guardou.
terrem_s|O chão da fábrica|A terra tremeu às 5h12. Há cem mil lâminas no meio do processo e três mil pessoas lá dentro.|Todos para o bosque|t11 fama7 cx-7|Perderam as lâminas. Contaram três mil fantasmas, três mil e um: a andorinha.|Um grupo pequeno salva o que der|qual6 t-2 cx-3|Vinte voluntários e cinquenta mil lâminas. {c} jura que não faria de novo, e faria.
espiao_s|A mala do engenheiro|Um engenheiro está no aeroporto com os desenhos do seu melhor chip costurados no forro do paletó.|Deixar a polícia cuidar|qual5 perda-4|O forro foi aberto. Dentro havia também uma foto dos filhos e uma dívida.|Ligar para ele antes do embarque|fama6 t5|Atendeu. Ficou mudo. Voltou de táxi. Hoje costura outra coisa.
agua_s|A seca|Não chove há um ano. A cidade tem água três horas por dia e a fábrica gasta por vinte mil casas.|Parar uma linha e abrir as torneiras|fama16 cx-6|Mandaram à portaria um garrafão vazio, com flores dentro.|Reaproveitar tudo, já|fama10 perda-5 cx-5|Fizeram em nove semanas o que levaria dois anos. Dormiam ao lado das bombas, que ouviam futebol.
doenca_s|A tosse das mulheres da linha três|Várias pessoas que trabalharam na linha três, há anos, adoeceram. {b} juntou os nomes num caderno.|Investigar tudo e tratar todas|t13 fama10 cx-8|Era um solvente, já proibido. O caderno de {b} virou lei.|Chamar médicos de fora|t9 fama8 cx-4|Confirmaram. Pediram desculpas em pé, num auditório cheio, sem advogado na mesa.
guerra_s|Os dois gigantes|Dois países enormes brigam. Cada um diz: ou vende para mim, ou para o outro.|Vender só para uso civil, aos dois|fama10 qual4 cx-2|Os dois reclamaram. As geladeiras dos dois agradeceram.|Escolher o que respeita quem trabalha|fama8 cx-4 t5|Perderam metade das vendas e nenhum sono. A outra metade veio aos poucos, de países pequenos.
poeira|O grão que parou tudo|A produção caiu pela metade e ninguém sabe por quê. É a sexta semana. {a} mandou uma lista de quatrocentas causas.|Testar uma por uma, todos juntos|qual12 cx-2|A 397: a caneta nova do supervisor. Soltava uma tinta que não se vê. Enterraram-na no bosque.|Pedir ajuda ao técnico que não sorri|qual9 cx-3|Olhou por um minuto. Apontou para o bolso do supervisor. Sorriu, pela segunda vez.
menino_s>menino_s2:5|O rapaz da garagem|O rapaz da garagem quer onze chips, mas de um tipo que não existe.|Desenhar com ele|fama8 qual5|Sabia o que queria, não o nome. Batizaram no fim: "o do Davi".|Mostrar qual dos existentes serve|fama6 cx1|Serviu, com um jeitinho. Mandou uma foto: funcionava, e a garagem pegava um pouco de fogo.
<menino_s2|O pedido de onze milhões|O rapaz da garagem, que comprou onze chips, quer agora onze milhões. Concorrentes ofereceram mais barato.|Fazer preço de amigo|mov10 cx9|Na assinatura, pôs na mesa os onze primeiros, numa caixinha de fósforos.|Pedir para ele escolher pela qualidade|qual6 cx8|Escolheu vocês, pelo laço na caixa. Lembrava do laço.
lixo_s|A montanha de telefones|Uma praia distante virou um lixão de aparelhos com chips de vocês. Crianças os derretem para tirar o ouro.|Ir buscar e reciclar|fama15 cx-6|Contrataram os pais. As crianças têm escola, com um computador que funciona. É feito do que havia na praia.|Fazer chips que se possam tirar inteiros|qual9 fama8 cx-4|Um aparelho morto dá agora três vivos. O tatu passa de um para outro.
preco_s|O preço desabou|Todos construíram fábricas ao mesmo tempo. O chip que valia dez vale um.|Fazer o que ninguém mais sabe fazer|qual11 cx-4|O do menino da chuva, o dos satélites, o do coração. Ninguém pechincha com um coração.|Baixar custo sem demitir|perda-7 t8|A ideia de reciclar a água pagou o ano. O hidrômetro virou mascote.
robo_s@1|A fábrica sem gente|Já dá para rodar a fábrica com quarenta pessoas em vez de quatro mil.|Treinar todos para projetar e consertar|t13 qual6 cx-8|A consertadora de rádios dá aula de defeito. A sala está sempre cheia.|Abrir outra fábrica com os que sobram|mov9 cx-9 fama8|São gêmeas de verdade: têm o mesmo bosque e corujas aparentadas.
mundo_s@1|O pedido do inimigo|Do outro lado de uma guerra, um hospital pede um chip para incubadoras. A lei proíbe vender.|Mandar por uma entidade de médicos|fama16 cx-1|Doze incubadoras. Sabem os nomes de nove dos doze. Estão numa folha, na creche dos três turnos.|Pedir ao governo uma exceção|fama10 t4|Demorou onze dias. O funcionário que assinou tinha um filho prematuro e não contou a ninguém.
menor_s@2|O limite do pequeno|{b} trouxe um gráfico: não dá para ficar menor. Um átomo é um átomo.|Empilhar para cima|qual12 mov6 cx-5|Cidades com prédios, em vez de casinhas. O tatu mora no quarto andar.|Fazer mais simples, e não menor|qual8 perda-6|Um engenheiro chorou de alívio. A avó da torneirinha tinha razão.
mae_s@1|Os olhos de quem testa|Quem testa há trinta anos, com a mão, está perdendo a visão.|Pôr alguém ao lado, para ser os olhos|t11 qual6|Uma vê, a outra sabe. Acertam mais do que qualquer uma sozinha.|Gravar o que os dedos sentem|qual9 t5 cx-2|Fizeram um chip com isso. Está em mãos de borracha, em quem perdeu as suas.
nome_s@2|O chip com porta dos fundos|Uma agência quer uma entrada secreta em cada chip. Paga por isso e pede silêncio.|Recusar|qual7 fama9 t6|No lugar da porta, há um tatu. Quem olhar bem vê que ele ri.|Publicar o desenho inteiro para qualquer um conferir|fama14 qual5|Conferiram. Milhares. Uma aluna achou um erro bobo e ganhou um emprego.
cerebro_s@3|O chip dentro da cabeça|Um laboratório quer um chip que se liga ao cérebro. Um homem que não fala há dez anos quer ser o primeiro.|Fazer, com muito cuidado|fama17 qual5 cx-4|A primeira palavra na tela foi o nome da esposa. A segunda foi uma piada, bem ruim. Ela riu e chorou.|Esperar por mais testes|qual9 fama6|Ele esperou dois anos. "Cheguei", escreveu. Havia uma multidão na sala, de touca.
rival_s@3|O roubo do técnico|O técnico que não sorri recebeu proposta de um rival. Dizem que lhe ofereceram uma ilha.|Perguntar o que ele quer|t8 qual6|"Que me convidem para almoçar." Ninguém nunca tinha convidado.|Deixar ir, com festa|t7 fama5|Foi. Voltou em oito meses. "Na ilha, há muita areia. Mal aproveitada."
verde_s@2|A conta de luz|A fábrica gasta tanta energia quanto uma cidade média. A cidade média descobriu.|Fazer um campo de sol e vento|fama12 perda-8 cx-8|Nos domingos de vento, sobra. A cidade média liga o ar-condicionado e perdoa.|Projetar chips que gastem metade|qual10 mov7 cx-3|O mundo inteiro economizou uma usina. Não há placa. Deveria haver.
menina_s@4|O menino da chuva|O menino que ouviu a chuva pela primeira vez com um chip de vocês quer visitar a fábrica. Tem agora doze anos.|Mostrar o chip dele|fama13 t8|Pediu silêncio na sala mais silenciosa do país. "Aqui dá para ouvir a roupa", disse.|Fazer uma versão nova com ele|qual9 fama10 cx-2|Escolheu o que queria ouvir melhor: "passarinho e a minha irmã, mas ela tem que poder desligar".
patente_s@4|A guerra das patentes|Um gigante diz que o tatu é dele: foi achado um igual num chip antigo da empresa.|Mostrar quem desenhou o tatu|fama9 t6|Era o primeiro emprego de {b}. O gigante retirou o processo e pediu uma foto com o tatu.|Fazer um acordo e trocar patentes|mov7 perda-4|Os chips dos dois têm agora um tatu e uma capivara. Dizem que conversam.
creche_s@5|Os berços da madrugada|Os doze primeiros bebês da creche dos três turnos já são adolescentes. Querem fazer um trabalho sobre "onde a gente dormia".|Abrir a fábrica a eles, de noite|fama11 t9|Ouviram a mesma canção no rádio. Alguns sabiam a letra sem saber de onde.|Dar o primeiro emprego a quem quiser|t8 qual6|Três ficaram. Um deles nina a máquina que desenha com luz. Funciona.
ouro_s@5|O último lote da linha um|A linha um, a primeira de todas, vai ser desligada. Ainda faz um chip para marcapassos antigos.|Fazer todos os que ainda vão precisar|fama15 cx-3|Calcularam quantos corações. Fizeram o dobro. Estão num cofre, com um laço em cada caixa.|Trocar os aparelhos dos pacientes de graça|fama16 cx-5|Foram onze mil. O mais velho, de cento e um, perguntou se o novo fazia chamadas.
relog_s@6|O relógio de cento e dez anos|O relógio de parede que prometia andar cento e dez anos parou na recepção.|Abrir e ver|qual8 t5|Era a pilha do ponteiro. O chip continua, imperturbável, pensando nas horas.|Deixar parado|t4 fama3|Marca a hora em que alguém finalmente olhou para ele.
visita_s@7|O poema da lâmina|Um museu quer a lâmina com o poema de quatro versos. Ninguém lembra quem o escreveu.|Procurar a autora ou o autor|fama11 t8|Era de quem limpava a sala, no turno da noite. Leu em voz alta, no museu, sem óculos, de cor.|Doar com o microscópio|fama10|As pessoas fazem fila para ler. Alguns saem repetindo. É sobre areia.
corte_s@1|O escuro de dois segundos|Faltou luz por dois segundos. Parece pouco. {c} se sentou no chão: eram três meses de produção.|Recomeçar com todos|t8 qual5 cx-7|Ninguém foi para casa cedo por um mês, e ninguém pediu isso. As corujas estranharam.|Pôr baterias do tamanho de um prédio|qual9 cx-9|Faltou luz de novo em julho. A cidade inteira escureceu, menos um prédio branco, zumbindo.
`
}));
