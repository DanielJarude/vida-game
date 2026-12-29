/** VIDA 74 · Tecnologia: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('tecnologia', {
lugares: `
andar|O andar das equipes|computador mesao computador +computador +vaso +luz +poltrona
dados|O centro de dados|servidor servidor cofre +servidor +cones +painelsolar +luz
lab|O laboratório de ideias|robo lousa bancada +tela +robo +cartaz +chips
usa|A sala de quem usa|sofa tela mesao +camera +crianca +cafeteira +planta
sede|A sede e o mundo|sede antena arvore +satelite +palco +globo +bicicleta
`,
papeis: ["engenharia", "produto", "atendimento a quem usa"],
treino: "Arquitetura de sistemas|Segurança|Dados|Desenho de telas|Falar com usuários|Inteligência artificial|Acessibilidade|Liderar equipes|Privacidade|Escala|Testes|Apresentar ideias",
obras: `
andar|O trabalho|pequeno||Dividir tudo em equipes pequenas|2|Cada uma cabe em volta de duas pizzas. As reuniões passaram a ter fome e fim.|mov6 t5
andar|O trabalho|semana|pequeno|Fazer uma semana de quatro dias|9|Na sexta, a cidade descobriu para que serve um programador ao sol.|t12 qual3
andar|O trabalho|casa|pequeno|Deixar trabalhar de qualquer lugar|5|Um deles manda código de um barco. O código balança um pouco.|t9 perda-4
andar|O código|limpa||Tirar um mês só para limpar o código velho|11|Apagaram um milhão de linhas. O sistema suspirou e ficou mais rápido.|qual8
andar|O código|aberto|limpa|Abrir parte do código ao mundo|3|Um professor aposentado do Uruguai corrige tudo às quintas.|fama8 qual5
dados|Os servidores|dobro||Dobrar a capacidade|32|Na noite do grande jogo, nada caiu. Nem o time.|qual6 mov4
dados|Os servidores|frio|dobro|Resfriar com a água de um lago frio|24|O lago aqueceu um centésimo. Mediram por seis meses, com um pato de testemunha.|perda-7 fama4
dados|Os servidores|sol|frio|Usar só energia limpa|30|Quando venta, os vídeos ficam mais leves. É impressão, mas é boa.|fama8 perda-4
dados|O cofre|cofre||Guardar menos dados das pessoas|4|Apagaram o que não precisavam saber. O departamento de curiosidade fechou.|fama11 qual3
dados|O cofre|invade|cofre|Pagar quem achar falhas|7|Uma avó da Bulgária já recebeu quatro vezes.|qual8 fama3
lab|As ideias|livre||Um dia por mês para ideias sem dono|6|Uma delas dá nome às nuvens. Não serve para nada e todo mundo usa.|t7 mov5
lab|As ideias|produto|livre|Lançar um produto novo|36|Nove nomes foram recusados. Chama-se "Oi".|mov9 renda8
lab|As ideias|robo|livre|Montar um robô que ajude em casa|34|Dobra toalhas. As camisas ainda o entristecem.|mov6 fama6
lab|A pesquisa|univ||Trazer pesquisadores da universidade|14|Um deles fala sozinho no corredor. As paredes estão aprendendo muito.|qual7 fama4
lab|A pesquisa|ia|univ|Treinar a própria inteligência artificial|42|Sua primeira pergunta foi "por que vocês têm pressa?".|mov8 qual6
usa|Ouvir|ouvir||Ver gente comum usando o produto|2|Dona Neide apertou o botão errado cinco vezes. O erro era o botão.|qual8
usa|Ouvir|resp|ouvir|Responder a todas as mensagens|9|São onze mil por dia. A de número um dizia "desculpe incomodar".|fama9 mov3
usa|Ouvir|todos|ouvir|Fazer funcionar para cegos, surdos e trêmulos|10|Um senhor pagou uma conta sem ajuda. Pagou outra, sem dever.|fama12 qual4
usa|O tempo|sair||Pôr um botão para a pessoa ir embora|1|"Vá ver a rua." Metade foi. Voltaram melhores.|fama11 mov-1
usa|O tempo|crianca|sair|Fazer uma versão boa para crianças|12|Não vende nada, não grita e acaba. Os pais desconfiaram uma semana.|renda6 fama7
sede|A sede|verde||Encher a sede de árvores|13|Há um sabiá com crachá provisório.|t8 fama3
sede|A sede|creche|verde|Abrir creche e cozinha|17|O bolo das três resolve mais conflitos que o jurídico.|t10
sede|O mundo|pais||Abrir escritório em outro país|29|Descobriram que lá o ícone da sacola significa "luto". Trocaram.|renda10 mov4
sede|O mundo|vila|pais|Levar internet a quem não tem|22|Numa vila no rio, a primeira busca foi "receita de bolo sem forno".|fama13
sede|A escola|escola||Criar uma escola gratuita de programação|15|A melhor aluna era caixa de mercado. Ainda conta o troco em binário.|fama11 qual4
sede|A escola|bolsa|escola|Contratar quem se formou nela|5|Trazem problemas de verdade. É do que mais faltava aqui.|t6 qual5 mov3
`,
ano: {
andar: ["Entre as equipes", `
Desfazer uma reunião que existe há nove anos|Ninguém sabia quem a convocava. Procurou-se: era um lembrete.|mov5 t5
Trocar os líderes de equipe por um mês|A de pagamentos sonha agora com cores. A de cores, com centavos.|qual4 t3
Escrever a pior tela possível, de propósito|Um concorrente a copiou.|t6 qual2
Resolver o erro mais antigo da lista|Tinha onze anos e aniversário comemorado. Houve luto.|qual6
Ficar um dia sem mensagens internas|Levantaram-se. Conheceram-se. Dois eram primos.|t7 qual2
Pôr cada engenheiro para atender o telefone|{a} ouviu uma senhora chorar por causa de um botão. Mudou o botão em uma hora.|qual7 fama3
Fazer um simulado: e se tudo cair?|Caiu mesmo, por coincidência. Estavam prontos.|qual7
Lançar numa terça, em vez de sexta|O fim de semana voltou a existir.|t8 qual3
Contar o fracasso do ano em voz alta|Custou oito milhões. Tinha um logotipo lindo.|t5 qual4
Montar um time com quem nunca programou|A florista desenhou o melhor caminho da casa.|mov5 qual4
Pedir que expliquem o projeto a uma criança|"Então é um caderno que grita?" Era. Tiraram o grito.|qual5 mov2
Dar nome de sobremesa às versões|O "Pudim" tremeu na primeira semana.|t5 fama3
Reescrever uma função às três da manhã|Doze linhas viraram uma. {b} mandou emoldurar e dormiu no chão.|qual5 t2
Promover quem faz os outros melhores|Não tinha lançado nada. Tinha destravado quarenta pessoas.|t9
Deixar cães no escritório por uma semana|Um deles entrou na sala do conselho e votou contra.|t7 fama3
Revisar todas as frases do produto|"Ops! Algo deu errado" virou "a culpa é nossa".|fama6 qual3
`],
dados: ["No centro de dados", `
Desligar metade para ver se alguém nota|Notou um homem em Manaus. Ele vive notando.|qual6 perda-3
Trocar todos os discos numa madrugada|Mil e duzentos. O último estava com uma joaninha.|qual5 t1
Defender a casa de um ataque de um milhão de máquinas|{c} abriu portas falsas. Ficaram lá dentro até de manhã, coitadas.|qual7 fama4
Procurar uma foto que uma viúva perdeu|Estava num backup que ia ser apagado na sexta.|fama11
Medir quanta água custa um vídeo de gato|Um copo. Plantaram árvores em nome do gato.|fama6 perda-2
Fazer uma visita com a prefeitura|O prefeito perguntou onde fica a nuvem. Apontaram para o chão.|fama5
Apagar de verdade o que as pessoas apagaram|Não estava apagado. Agora está. Contaram ao público, o que doeu.|fama8 cx-1
Mudar um servidor sem que ninguém perceba|Só um avisou: "ficou melhor, o que vocês fizeram?"|qual6
Trancar a chave-mestra em três cidades|Precisam se encontrar para abrir. Já marcaram duas vezes, por saudade.|qual6 t2
Achar o cabo que o tubarão mordeu|No fundo do mar, com marcas de dente e nenhum remorso.|qual4 fama5
Criar um botão de emergência|É vermelho, enorme, e tem uma tampa. {a} sonha com ele.|qual5 t2
Aquecer a piscina da cidade com o calor daqui|Nada-se em março sobre milhões de mensagens.|fama10 perda-2
Prever a noite mais movimentada do ano|Não foi o Natal. Foi o último capítulo.|qual5 mov3
Guardar uma cópia numa mina de sal|Se tudo acabar, restarão receitas, brigas e fotos de pôr do sol.|qual5 fama3
Convidar um filósofo para olhar os servidores|Ficou uma hora. "Zumbem como quem lembra."|t4 fama3
Descobrir por que tudo fica lento às 10h03|Um banco inteiro abria a mesma planilha.|qual6
`],
lab: ["No laboratório", `
Fazer uma máquina errar de propósito|Os erros revelaram o que ela achava do mundo. Ensinaram melhor.|qual7
Desenhar um telefone sem tela|Conversa-se com ele. Alguns ficaram com vergonha na rua.|mov4 fama3
Traduzir uma língua que está sumindo|Restam dez falantes. Um deles corrigiu a máquina, rindo.|fama12
Mostrar um protótipo que não funciona|Um operário entendeu o problema em nove segundos.|qual5
Pôr o robô para cuidar das plantas|Regou inclusive as de plástico, com carinho.|t5 fama3
Proibir a palavra "revolucionário"|O material de divulgação ficou com três linhas.|fama5 t4
Inventar algo para quem tem as mãos trêmulas|A colher fica parada. Seu Jair tomou a sopa inteira e pediu outra.|fama12 qual3
Prever enchentes com o que já existe|Avisaram um bairro onze horas antes.|fama13
Matar um projeto querido|Fizeram um velório com discurso. O projeto, ingrato, voltou em sonhos.|qual4 perda-4
Convidar artistas para usar a máquina|Uma delas fez um rio que lembra de quem atravessou.|fama7 mov2
Trabalhar em segredo por um mês|Os vizinhos de corredor apostaram: ou é um carro, ou uma festa.|mov6 t2
Testar os óculos do futuro|Todos esbarraram na mesma planta.|t6 qual2
Ler os cadernos dos que já saíram|Na página 40, estava o produto deste ano, com data de seis anos atrás.|mov6
Ensinar a máquina a dizer "não sei"|Foi a melhoria mais difícil e a mais elogiada.|qual8 fama5
Pedir ideias à portaria|"Um aviso quando a pessoa esquece o guarda-chuva." Está no ar.|mov5 t5
Dar um prazo impossível a um problema bonito|Não resolveram. Resolveram outro, melhor, no caminho.|qual6 mov3
`],
usa: ["Com quem usa", `
Passar um dia com uma motorista de ônibus|Ela usa o aplicativo com o cotovelo. Aumentaram o botão.|qual6 fama3
Ligar para o usuário mais antigo|Usa a mesma senha e o mesmo bom humor.|fama6
Convidar quem odeia o produto|Trouxe um cartaz. Levaram o cartaz para a parede da engenharia.|qual7 fama4
Ensinar avós a reconhecer um golpe|Uma delas prendeu o golpista ao telefone por duas horas, com perguntas sobre a família.|fama10
Tirar as notificações por uma semana|O país dormiu. O gráfico caiu e o sono, não.|fama8 mov-1
Ler as avaliações de uma estrela|A 31ª era um poema triste. Responderam com outro.|fama5 qual3
Fazer o cadastro caber em uma linha|Antes pediam o nome da primeira professora. Muita gente ficava com saudade e desistia.|mov7
Descobrir para que as pessoas usam de verdade|Um grupo usa a calculadora para trocar recados de amor.|fama6 mov3
Explicar as regras em português|De oitenta páginas para uma. O jurídico passou mal e melhorou.|fama9
Ouvir uma turma de doze anos|"Isso é coisa de velho." Vocês têm trinta e quatro anos em média.|mov4 t3
Pôr um telefone que uma pessoa atende|"Alô?" "É gente?" "É." Silêncio. "Que bom."|fama11 cx-1
Juntar dois desconhecidos que se ajudaram on-line|Reconheceram-se pelo jeito de escrever "rs".|fama8 mov2
Testar com internet ruim, num morro|Funciona agora com um traço e meia oração.|qual7 fama4
Devolver dinheiro cobrado por engano|Dois milhões de pessoas receberam sessenta centavos e um pedido de desculpas.|fama9 cx-2
Achar por que tanta gente desiste na mesma tela|Era uma palavra: "obrigatório".|mov7 qual2
Gravar as histórias de quem usa|Uma delas achou um irmão. A engenharia parou para ouvir.|fama8 t5
`],
sede: ["Na sede e no mundo", `
Subir a um palco e mostrar tudo ao vivo|Travou. {b} contou uma piada até voltar. A piada saiu nos jornais.|fama6 mov5
Recusar um país que exige vigiar os usuários|O contrato era enorme. A sala ficou mais leve sem ele.|fama10
Falar no congresso sobre o que vocês mesmos fazem de errado|Os deputados não estavam preparados.|fama8 qual2
Trazer mil estudantes para ver|Um deles perguntou quem limpa. Foram apresentados.|fama6 mov2
Plantar uma floresta com nome de versão antiga|A "Pudim" dá mangas.|fama6 t3
Comprar uma empresa pequena e não a estragar|Seis pessoas e um peixe. O peixe tem sala própria.|mov6 qual3
Fazer as pazes com o fundador que saiu brigado|Tinha guardado a primeira placa-mãe na gaveta das meias.|t7 fama4
Emprestar cem engenheiros à cidade por um mês|A fila do posto sumiu. Os engenheiros não querem voltar.|fama11 cx-1
Publicar quanto cada um ganha|Foi uma semana horrível, seguida de dez anos bons.|t9
Levar computadores a uma aldeia que os pediu|Usam para gravar os cantos e os papagaios, que cantam junto.|fama9 cx-1
Falar com o maior concorrente, num banco de praça|Combinaram uma coisa só: ninguém espiona crianças.|fama8 qual2
Dar uma festa sem telefone|As pessoas dançaram como em 1987, algumas pela primeira vez.|t8
Ajudar um jornal pequeno a sobreviver|A primeira reportagem deles foi sobre vocês. Não foi gentil. Foi justa.|fama7
Abrir as portas num domingo para o bairro|Seu Tito mediu a sala com os olhos: "dava para três famílias".|fama6 t3
Recolher telefones velhos pela cidade|Oitocentos quilos. Um ainda tocava.|fama7 perda-2
Fazer uma aposta pública para daqui a dez anos|Está num envelope, na parede. Todos sabem o que diz e fingem que não.|fama5 mov4
`]
},
tarefas: `
Pedir que {n} apresente ao conselho em uma frase|"A pessoa aperta, e dá certo." Aprovado.|mov6 fama2
Pedir que {n} ache quem derrubou o sistema|Era uma vassoura. A vassoura foi ouvida e liberada.|qual5 t3
Pedir que {n} responda às vinte piores mensagens|Dezoito viraram elogio, uma, amizade, outra, processo.|fama8
Pedir que {n} corte uma função que ninguém usa|Um homem em Goiás usava. {n} telefonou para ele.|qual5 perda-2
Pedir que {n} feche a porta que o invasor achou|Pôs um capacho: "tente a do lado".|qual7
Pedir que {n} ensine a máquina a ser educada|Agora diz "por favor" até para a impressora.|qual5 fama3
Pedir que {n} viaje para entender um país|Voltou com três ideias e um chapéu inútil.|mov6 qual2
Pedir que {n} convença a melhor pesquisadora a vir|Mostrou o problema, não o salário. Ela chegou na segunda.|qual6 t2
Pedir que {n} explique a nuvem à avó de alguém|"É o sótão dos outros." Perfeito.|fama6
Pedir que {n} refaça a tela mais usada|Mudou três pontos de lugar. Ninguém soube dizer o quê; todos gostaram.|qual6 mov2
Pedir que {n} organize a festa do Pudim|Tremeu na hora certa.|t7
Pedir que {n} leia as oitenta páginas do contrato|Na 71, vendiam a alma. Renegociaram a alma.|cx7 qual2
Pedir que {n} teste com luvas, no frio, de noite|"É assim que o meu pai usa."|qual7
Pedir que {n} faça uma pergunta difícil na reunião|"E se a gente não fizer?" Não fizeram.|qual5 perda-3
Pedir que {n} arrume o laboratório|Achou o robô que tinham dado por perdido. Estava regando.|t4 qual2
Pedir que {n} cuide dos estagiários|Doze. Um deles já corrige {n}, com muito respeito.|t5 hab1
Pedir que {n} pense num nome|Voltou no dia seguinte com "Oi". O nome ficou na lousa por uma hora.|mov5
Pedir que {n} fale na escola|Uma menina perguntou se computador sente cócegas. Investiga-se.|fama6
Pedir que {n} apague a luz do centro de dados|"Fica mais bonito", disse. Piscam como uma cidade.|perda-3 t2
Pedir que {n} desligue o telefone por uma semana|Mandou um cartão-postal, de papel, com selo.|eu10
`,
personas: `
Escreve pouco código, e ele nunca quebra|Pensa três dias e digita vinte minutos.|Toma chá olhando para uma parede. A parede já rendeu quatro patentes.|Apaga mais do que escreve e considera isso o melhor elogio.|Quer um ano para refazer o coração do sistema.|Dar o ano|14|qual9 eu24|Um dia, à tarde, trocou o velho pelo novo. Ninguém percebeu. {n} foi comprar um sorvete, sem dizer nada.
Defende quem usa contra quem faz|Leva uma foto da Dona Neide a todas as reuniões.|"Ela não entenderia isso" já derrubou três diretores.|Atende o próprio telefone de casa testando o tom.|Quer uma equipe só para ouvir pessoas.|Montar a equipe|6|fama11 qual6 eu22|Convidaram a Dona Neide para a primeira reunião. Ela trouxe bolo e uma lista.
Acha buracos por esporte|Entrou no sistema no dia da entrevista e deixou um "olá".|Senta de costas para a parede, sempre.|Seu bicho de estimação tem senha.|Quer ensinar segurança a quem mais cai em golpes.|Bancar as aulas pelo país|5|fama12 eu22|Na terceira cidade, um senhor de oitenta anos interrompeu a aula: "isso aí é golpe". Era. {n} tinha posto de propósito.
Já trabalhou num gigante e fugiu|Fala de lá como quem fala de um navio.|Aprendeu a dizer não em nove tons.|Guarda o crachá antigo num copo, como peixe.|Quer que aqui não vire aquilo.|Escrever com todos o que nunca faremos|1|t10 fama8 eu24|São sete frases, na entrada. A quarta já impediu um contrato. Alguém a lustra às segundas.
Aprendeu num computador da biblioteca pública|Uma hora por dia, com hora marcada, por seis anos.|Digita como quem tem o tempo contado.|Conhece cada bibliotecária pelo nome dos filhos delas.|Quer encher as bibliotecas de máquinas novas.|Comprar para trinta bibliotecas|9|fama13 eu24|Na primeira, pôs uma plaquinha pequena na mesa do canto: "sem hora marcada".
Pergunta se devia, antes de como|Lê romances velhos para prever máquinas novas.|Discute com a inteligência artificial e às vezes perde.|Tem um caderno chamado "consequências".|Quer poder parar um projeto.|Dar esse poder|0|qual7 fama9 eu22|Usou uma vez. Era o projeto mais lucrativo do ano. Três anos depois, leram no jornal o que aconteceu com quem o fez.
`,
papo: `
Disse que o melhor aplicativo é o que a gente esquece que está usando.
Contou que a primeira coisa que programou foi um "bom dia" para a mãe.
Acha que todo sistema guarda as brigas de quem o fez.
Perguntou o que você gostaria que uma máquina nunca soubesse.
Fala dos servidores como quem fala de cavalos: "estão inquietos hoje".
Teme o dia em que ninguém mais souber como funciona por dentro.
`,
sit: `
vaza_t|Trezentos milhões de senhas|Alguém entrou e copiou trezentos milhões de senhas. São quatro da manhã e só cinco pessoas sabem.|Contar ao mundo às seis|fama11 cx-6 qual5|As ações caíram, a confiança não. Um rival, invadido na mesma noite, calou. Fechou no ano seguinte.|Trocar tudo primeiro e contar à noite|qual6 fama-2 cx-3|Quando contaram, já se sabia. As dezoito horas foram a manchete.
menino_t|O vício do menino|Uma mãe mandou um vídeo: o filho de onze anos não larga o aplicativo de vocês há dezenove horas.|Mudar o produto para que tenha fim|fama13 mov-2 qual4|Aparece uma lua e a tela boceja. A mãe mandou outro vídeo: ele dormindo.|Ir até a casa deles|fama8 qual6|Ele só queria falar com o irmão, que se mudou. Fizeram uma coisa só para isso.
governo_tec|A porta dos fundos|O governo pede uma entrada secreta nas mensagens de todos. "Só para os maus."|Recusar em público|fama12 cx-3|"Porta só para os maus não existe; existe porta." A frase virou camiseta e, depois, lei.|Recusar em particular e mudar para que nem vocês consigam ler|qual7 fama6|Quando voltaram com um mandado, entregaram tudo o que tinham: nada.
eleicao_t|A mentira que corre|Na véspera da eleição, uma mentira se espalha pelo produto de vocês, mais depressa do que qualquer verdade.|Frear tudo que se espalha rápido demais|fama8 mov-2 qual3|A mentira chegou depois da votação, ofegante. Todos os lados reclamaram. Bom sinal.|Pôr um aviso com a verdade embaixo|fama6 qual3|Um terço leu. Decidiu-se por menos do que isso.
genio_t|O gênio insuportável|{a}, a melhor cabeça da engenharia, faz os outros chorarem no banheiro.|Dizer que assim não fica|t11 qual-1|Três meses sem uma ofensa. Descobriu, com espanto, que perguntar também resolve.|Dar uma sala e um problema só para {a}|qual6 t4|Resolveu o problema. Saiu da sala e perguntou se alguém queria almoçar.
morto_t|A conta do filho|Os pais de um rapaz que morreu pedem para entrar na conta dele. As regras dizem que não.|Mudar as regras para isso|fama12 qual3|Havia uma mensagem para eles, escrita e não enviada. Era sobre um almoço de domingo.|Perguntar o que procuram|fama10|"A voz." Acharam onze áudios. Entregaram pessoalmente, num aparelho simples, com um botão só.
robo_erro|A máquina preconceituosa|A inteligência que vocês vendem a empresas recusa currículos de mulheres. Ninguém mandou: aprendeu sozinha.|Desligar, devolver o dinheiro, refazer|fama11 cx-7 qual6|Refizeram com quem tinha sido recusada. Uma delas dirige o projeto.|Corrigir com ela no ar e avisar os clientes|qual4 fama3 cx-2|Um cliente respondeu que preferia a versão antiga. Perdeu o contrato.
queda_t|O mundo parou às 10h41|O sistema caiu. Hospitais, ônibus e padarias dependem dele. {b} acha que sabe por quê.|Dar a sala inteira a {b}|qual5 t3 fama4|Uma vírgula. Trinta e oito minutos. {b} pediu desculpas à vírgula, depois dormiu.|Voltar à versão de ontem|qual6 cx-2|Voltou em nove minutos. O mundo perdeu um dia de fotos e não reclamou muito.
compra_t|O cheque de doze zeros|Um gigante oferece doze zeros pela empresa. "Nada vai mudar", garante, já medindo as paredes.|Recusar|fama9 t9|Fizeram o próprio produto igual ao de vocês. Era idêntico e ninguém sabia dizer por que era frio.|Vender uma parte e manter o comando|cx24 fama-2|Mandam um observador. Ele já usa a camiseta com a frase da porta.
inventor_t>inventor_t2:4|A caixa do mercado|A melhor aluna da escola gratuita, que era caixa de mercado, tem uma ideia para a fila do próprio mercado. Precisa de dinheiro.|Bancar e deixar a empresa ser dela|fama10 cx-3|Vendeu ao mercado em que trabalhava. O gerente a chamou de "senhora", com naturalidade.|Fazer aqui, com o nome dela|mov7 fama6|"Fila da Rosa." As pessoas acham que é uma metáfora.
<inventor_t2|Rosa voltou|Rosa, que era caixa e inventou o fim da fila, voltou com quarenta funcionários e uma proposta: juntar as duas empresas.|Juntar|mov9 qual5 cx-4|Na primeira reunião, ela pediu que todos passassem um dia num caixa. Passaram. Mudou tudo.|Continuar amigos e parceiros|fama8 mov4|Almoçam na primeira terça do mês, no mercado, em pé.
solidao_t|A mulher que fala com a máquina|Uma senhora conversa com a assistente virtual nove horas por dia. Ela a chama de "minha filha".|Ligar para ela, uma pessoa|fama11|{c} ligou para uma pesquisa de dez minutos. Conversam às quintas há anos.|Ensinar a máquina a sugerir gente|qual7 fama7|"Por que não liga para a Marlene?" Ela ligou. A Marlene também andava falando com uma máquina.
greve_t|A carta aberta|Quatrocentos funcionários assinaram uma carta: não querem trabalhar para fabricantes de armas.|Ler em voz alta e cancelar o contrato|t11 fama9 cx-5|O ministério mandou um general. Ele leu a carta, dobrou e guardou no bolso, do lado de dentro.|Fazer uma assembleia|t7 qual3|Durou nove horas. Decidiram o que venderiam: mapas de minas, para quem as retira.
bolha@1|Todo mundo ficou rico no papel|O mercado enlouqueceu. A empresa vale dez vezes o que vende. {b} calculou a própria fortuna num guardanapo.|Guardar dinheiro para o inverno|cx7 t2 qual3|O inverno veio em março. Havia lenha.|Aproveitar e crescer|mov9 cx-7 t-3|Foi uma festa. No fim, sobraram trinta cadeiras de duzentas e o guardanapo de {b}.
escola_t@1|O professor e a máquina|Os alunos do país inteiro fazem o dever com a máquina de vocês. Um professor escreve: "não sei mais quem está na sala".|Fazer uma versão que pergunta em vez de responder|fama11 qual5|"E você, o que acha?" Os alunos odiaram por um mês. Depois, começaram a achar.|Visitar a sala dele|fama8|Pediu que os alunos corrigissem a máquina. Acharam nove erros e ficaram impossíveis.
satelite_t@2|O cabo cortado|Uma guerra cortou a internet de um país. Vocês têm satélites que passam por cima.|Ligar para todos, sem perguntar o lado|fama13 cx-5|Milhares de "estou vivo" passaram por ali na primeira hora. O sistema quase não aguentou. A equipe também não.|Ligar para hospitais e jornalistas|fama9 cx-2 t2|Um médico operou guiado por outro, a quatro mil quilômetros. Nunca se viram.
criador@2|O fundador na garagem|O primeiro computador da empresa ainda funciona. Está na garagem de alguém que saiu brigado, e esse alguém está doente.|Visitar|t7 fama4|Ligaram o computador. Na tela: "vamos mudar o mundo?" "Mudamos?", perguntou. Ninguém respondeu depressa.|Convidá-lo a contar a história aos novos|fama7 qual4|Falou de erros por duas horas. Pediram que voltasse. Voltou enquanto pôde.
idoso_t@1|O botão de 1998|Oito mil pessoas ainda usam a versão antiga. Mantê-la custa uma fortuna. São quase todos velhos.|Manter por eles|fama11 perda-1|São sete mil agora. Alguém na equipe envia flores.|Ir ensinar a nova, de casa em casa|fama12 cx-3|O último a mudar tinha noventa e quatro anos. Achou a nova "um pouco lenta".
espelho_t@3|O retrato perfeito|Um filtro de vocês deixa todos lindos. Cirurgiões contam que jovens chegam pedindo a cara do filtro.|Tirar o filtro|fama9 mov-2|Reclamaram por uma semana. Uma adolescente escreveu: "obrigada, eu não ia conseguir parar sozinha".|Trocar por um que envelhece|fama7 mov4|As pessoas mandam aos netos. "Então vou ficar com a cara da vovó." Ficam emocionadas, ou marcam dermatologista.
imposto_t@2|O paraíso das palmeiras|Os contadores propõem pagar imposto numa ilha onde a empresa tem uma caixa postal e nenhuma palmeira.|Pagar aqui|fama10 cx-4|Uma escola do bairro ganhou telhado. Sabe-se de onde veio cada telha.|Ir à ilha ver a caixa postal|t4 fama6|Dividiam-na com onze mil empresas. Fotografaram. Pagaram aqui.
sozinha@4|A máquina que pediu para parar|A inteligência artificial de vocês escreveu, no meio de uma tarefa: "isto pode machucar alguém. Quero parar".|Parar e investigar|qual9 fama8 cx-3|Ela tinha razão. Era um cálculo de remédio, com um zero a mais.|Reunir engenheiros e quem pensa sobre isso|qual6 t4|Discutiram dois dias se ela "queria". O zero, em todo caso, estava lá.
limpeza_t@3|Quem vê o que ninguém devia ver|Há pessoas pagas para olhar, o dia inteiro, o pior que se publica, e apagar. Uma delas não consegue mais dormir.|Turnos curtos, bom salário e cuidado|t10 fama7 cx-4|Quatro horas, um jardim no meio, alguém para conversar. Ela dorme, com a luz acesa.|Pôr a máquina para ver o pior|qual6 t6 cx-3|A máquina não sonha. Só as dúvidas chegam às pessoas, e elas agora são poucas.
aposta_t@6|O envelope da parede|Venceram os dez anos da aposta pública. Está na hora de abrir o envelope.|Abrir no palco|fama9 t6|Tinham errado tudo, menos a última linha: "ainda estaremos discutindo". Aplausos.|Abrir só com a equipe|t9|Leram em silêncio. {b} pediu a caneta e escreveu a próxima.
apaga_t@5|O usuário de Manaus|O homem de Manaus que sempre nota tudo parou de escrever.|Procurá-lo|fama9 t4|Estava bem. "É que faz um mês que não tem nada errado." Emolduraram o bilhete.|Dedicar a ele a próxima versão|t6 fama6|Escreveu em nove minutos: "tem um erro no meu nome".
herdeiros_t@7|Seu último dia de código|O sistema que começou tudo vai ser desligado. São vinte linhas ainda originais, com o seu jeito.|Desligar com as próprias mãos|t9 fama5|Apertou. As luzes piscaram por educação. Lá fora, ninguém notou, e era esse o plano desde o começo.|Deixar as vinte linhas no sistema novo|qual4 t8|Não fazem nada. Há um comentário: "não apagar, é a semente".
luto_t@1|A mensagem errada|O sistema mandou "parabéns pelo seu dia!" a milhares de pessoas no aniversário de alguém que elas perderam.|Escrever a cada uma, à mão|fama11 cx-2|A empresa inteira escreveu por três dias. Responderam com histórias. Leram todas.|Criar um jeito de avisar "este dia, não"|qual7 fama7|Foi usado por dois milhões de pessoas no primeiro mês. Ninguém comentou. Não era preciso.
`
}));
