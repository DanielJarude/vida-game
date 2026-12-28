/** VIDA 74 · Consultoria de tecnologia: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('consultoria_ti', {
lugares: `
mesas|Mesas de código|computador computador relogio +computador +luz +vaso +poltrona
servidores|Sala dos servidores|servidor servidor cones +servidor +balanca +cofre +luz
quadro|Parede de ideias|lousa mesao cadeiras +tela +cafeteira +cartaz +robo
suporte|Suporte|escrivaninha radio ferramentas +computador +bancada +caixas +planta
cliente|Na casa do cliente|predio poste banco +antena +barraca +arvore +bicicleta
`,
papeis: ["programação", "suporte", "projetos"],
treino: "Código limpo|Segurança|Banco de dados|Ouvir o cliente|Testes|Redes|Interface|Documentar|Prazo realista|Dados|Ensinar|Desligar às seis",
obras: `
mesas|As mesas|tela||Dar duas telas a cada pessoa|7|Numa fica o código. Na outra, o motivo de ele não funcionar.|qual4 mov2
mesas|As mesas|cadeira|tela|Comprar cadeiras boas|6|As ideias passaram a vir sentadas.|t7
mesas|O silêncio|fone||Criar horas sem interrupção|0|Das dez ao meio-dia, até o telefone cochicha.|qual5 t4
mesas|O silêncio|cabine|fone|Fazer uma cabine para falar alto|4|{a} discute lá com o próprio código.|t4 qual1
mesas|O código|teste||Testar antes de entregar|3|Os clientes estranharam. Achavam que testar era com eles.|qual6
mesas|O código|dupla|teste|Programar em dupla|1|Dois erram menos que um, e riem mais.|qual5 t3
servidores|Os servidores|ar||Pôr ar frio na sala dos servidores|7|É a sala mais visitada em janeiro.|qual4
servidores|Os servidores|copia|ar|Guardar cópias em outro lugar|5|Um raio caiu na terça. Ninguém percebeu, exceto a torradeira.|qual5 fama2
servidores|Os servidores|gerador|ar|Comprar um gerador|11|Falta luz na rua inteira. Há um quadrado aceso: aqui.|qual4 fama3
servidores|A segurança|tranca||Trocar todas as senhas|1|Uma delas era "senha". A outra era "senha2", por segurança.|qual4
servidores|A segurança|ataque|tranca|Contratar quem tente invadir|6|Entrou em onze minutos, pela impressora.|qual6 fama2
quadro|A parede|branca||Pintar uma parede para escrever|2|A melhor ideia do ano ficou atrás do bebedouro.|qual3 mov2
quadro|A parede|cafe|branca|Pôr uma cafeteira de verdade|4|O código ficou mais rápido. E mais tremido.|t6
quadro|As ideias|sexta||Deixar a sexta à tarde livre para inventar|2|Nasceu um programa que avisa quando o pão sai do forno.|t7 mov3
quadro|As ideias|produto|sexta|Transformar uma ideia em produto|14|O aviso do pão está em quatrocentas padarias.|renda9 mov4
suporte|O suporte|gente||Atender com gente, não com gravação|4|"Já tentou desligar e..." "Já." "Então me conta."|fama8 mov2
suporte|O suporte|bancada|gente|Montar uma bancada de consertos|5|Dentro de um teclado havia meio almoço.|renda5
suporte|O suporte|noite|gente|Ter plantão à noite|6|Às duas da manhã, um hospital inteiro cabe num telefonema.|renda6 qual2
suporte|As pessoas|curso||Ensinar os mais velhos a usar o computador|2|Dona Lourdes, oitenta e um, mandou a primeira mensagem: "é aqui?"|fama9
suporte|As pessoas|escola|curso|Abrir uma escolinha de programação|6|Uma menina de doze fez a tartaruga dançar e a mãe, sentar.|fama8 renda4
cliente|A visita|ouvir||Passar um dia no trabalho do cliente|2|Não precisavam de sistema. Precisavam de uma prateleira.|qual6 fama4
cliente|A visita|simples|ouvir|Fazer telas que qualquer um entenda|4|Tiraram trinta botões. Ninguém perguntou por eles.|qual4 mov3
cliente|Os contratos|claro||Escrever contratos em português|1|"Se quebrar, a gente conserta." O jurídico chorou.|fama5 mov2
cliente|Os contratos|manter|claro|Vender manutenção, e não só o projeto|3|Continuam casados com os clientes. Bem casados.|renda9
cliente|Os contratos|publico|claro|Fazer sistemas para hospitais e escolas|7|A fila do posto agora anda. As pessoas também.|fama10 mov3
`,
ano: {
mesas: ["No código", `
Apagar metade do código de um sistema|Funciona igual. A outra metade era saudade.|qual5
Achar um erro de sete anos|Era um sinal de menos, com cara de inocente.|qual5 t2
Reescrever o que ninguém entende|No começo havia um comentário: "desculpe". Assinado por ninguém.|qual4
Fazer uma maratona de vinte e quatro horas|Ganhou o projeto que ficou pronto às sete, de quem dormiu.|mov4 t1
Trocar os códigos entre todos para revisão|{b} achou poesia no de {a}. Literalmente: um soneto.|qual4 t4
Programar sem o mouse|Aprenderam atalhos e palavrões.|qual2 t2
Dar nome aos erros|O "Gasparzinho" só aparece quando o chefe olha.|t5 qual1
Fazer um sistema para cegos|Um cliente fechou os olhos e usou. Não abriu até o fim.|fama9 qual2
Salvar um projeto de outro escritório|Veio em três caixas e uma confissão.|cx7 fama3
Entregar antes do prazo|O cliente desconfiou e pediu para ver de novo.|fama7
Explicar o código em voz alta a um pato|O pato entendeu primeiro.|qual4 t2
Migrar um sistema de vinte anos numa noite|Às seis, tudo funcionava, inclusive o que nunca tinha funcionado.|qual4 cx5 t-1
Contar quantas linhas são inúteis|Onze mil. Fizeram um minuto de silêncio.|qual4
Escrever a documentação que falta|A última frase é: "e agora você também sabe".|qual5
Participar de um projeto aberto ao mundo|Um desconhecido da Estônia corrigiu uma vírgula e mandou um abraço.|fama6 qual1
Automatizar a tarefa mais chata|Levava duas horas. Agora leva um café.|mov3 t4
`],
servidores: ["Na sala dos servidores", `
Simular o fim do mundo|Desligaram tudo de propósito. Voltou em nove minutos. O mundo, em dez.|qual5
Limpar o pó dos servidores|Tiraram um coelho inteiro de poeira.|qual2 perda-2
Seguir um fio até o fim|Ligava uma tomada a outra tomada.|qual3 t2
Resgatar os dados de um computador queimado|Dezoito anos de fotos de uma família. Abriram juntas a primeira.|fama10
Enfrentar um ataque ao vivo|{c} fechou as portas uma a uma, como numa casa em temporal.|qual5 fama4
Etiquetar todos os cabos|Um deles se chama "não puxe". Alguém tinha puxado, em 2009 ou antes.|qual3
Trocar os discos um por um sem desligar|Como mudar o motor com o carro andando, e ninguém no banco notar.|qual5
Medir a luz que os servidores gastam|Dava para iluminar a rua. Baixaram, e iluminaram a praça.|perda-3 fama3
Fazer um cofre de senhas|A chave tem quatro pedaços, em quatro pessoas. Nenhuma férias coincide.|qual4
Contratar um hacker arrependido|Mostrou sete buracos e pediu um café fraco.|qual5 cx-1
Achar um computador ligado há doze anos|Ninguém sabe o que faz. Ninguém tem coragem.|t3 qual1
Dormir na sala fria no dia mais quente|Seis pessoas, dois cobertores e o zumbido.|t5
Rever quem tem acesso a quê|O estagiário de 2 anos atrás ainda podia demitir o dono.|qual4
Mudar os servidores de prédio|Foram no banco de trás, de cinto.|qual2 fama2
Trocar tudo por máquinas alugadas longe daqui|A sala ficou vazia. Fizeram ioga nela.|perda-4 qual1
Procurar o motivo de um apagão|Uma formiga. Uma única formiga, com ambição.|qual3 t2
`],
quadro: ["Na parede de ideias", `
Fazer uma tarde de ideias ruins|A pior delas dá dinheiro até hoje.|mov5 t3
Convidar clientes para desenhar com vocês|Um açougueiro desenhou o melhor botão da casa.|qual4 fama4
Criar um jogo em uma semana|É sobre uma fila de banco. Viciante.|fama6 cx3
Inventar um robô que serve café|Serve. Na mesa, no chão, em {b}.|t6 fama3
Fazer um aplicativo para a feira|Avisa quando a xepa começa. Houve correria.|fama7 mov2
Votar no próximo projeto|Empate. Decidiu o pato.|t4 mov2
Trazer uma artista para um mês de trabalho|As telas ficaram mais calmas. A equipe, também.|qual4 cx-1
Mapear o caminho de um cliente até a compra|Tinha onze passos e um precipício.|qual4 mov3
Fazer um sistema para achar pessoas perdidas|Uma mãe. Dois dias. Um telefonema.|fama12
Prever o futuro em um cartaz|Está na parede. Metade já deu errado.|t4 fama2
Reduzir uma ideia a uma frase|"Avisa quando o pão sai." Todos entenderam.|mov4 qual2
Criar um programa que escreve bilhetes de amor|Um casal discutiu porque eram iguais.|fama4 cx2
Desmontar o produto do concorrente|Por dentro, era fita adesiva. Digital, mas fita.|qual4
Fazer um mapa dos sons da cidade|A praça às seis tem uma nota só: andorinha.|fama6
Dar vida à ideia de {a}|Era boa. Só precisava que alguém dissesse "faz".|t7 mov3
Pedir ajuda a crianças para testar|Quebraram em quatro minutos. Riram do quê? De tudo.|qual5 fama3
`],
suporte: ["No suporte", `
Atender o chamado mais estranho do ano|"O computador está com cheiro de peixe." Estava. Era um peixe.|fama5
Fazer uma visita de surpresa a quem reclama muito|A internet era ótima. A cadeira, bamba. Consertaram a cadeira.|fama7
Ensinar uma avó a falar com o neto do outro lado do mundo|Ela perguntou se lá também era quarta-feira.|fama8
Escrever respostas sem palavras difíceis|O cliente respondeu: "então eu sou inteligente".|fama7 qual1
Recuperar o trabalho de fim de curso de um estudante|Trezentas páginas, na véspera. Ele abraçou o monitor.|fama8
Abrir a bancada aos vizinhos|Uma torradeira, um rádio, um tamagotchi em coma.|fama6 cx2
Fazer um ranking das desculpas|"O gato pisou" lidera. Duas vezes, era verdade.|t5
Limpar os computadores de uma escola|Tiraram areia, chiclete e um dente.|fama6 cx1
Gravar vídeos curtos de ajuda|{c} explica com fantoches. Os fantoches têm crachá.|fama6 mov2
Responder em menos de uma hora por uma semana|Uma cliente levou susto e agradeceu o susto.|fama7 t-1
Doar computadores consertados|Quarenta. Um deles escreveu a redação que passou.|fama10
Atender numa vila sem sinal|Subiram num morro, os três, com o braço levantado.|fama6
Transformar as reclamações em melhorias|A número um virou a melhor função do sistema.|qual5 mov2
Ajudar alguém que caiu num golpe|Recuperaram metade do dinheiro e a vergonha inteira.|fama9
Fazer plantão no fechamento do banco|Às seis e um, tudo parado. Às seis e nove, tudo andando.|cx6 qual1
Perguntar "e fora isso, tudo bem?"|Meia hora. Não era sobre o computador.|fama6
`],
cliente: ["Na casa do cliente", `
Trabalhar um dia no caixa de um mercado|Descobriram que o botão mais usado era o mais longe.|qual5 fama3
Informatizar uma biblioteca|A bibliotecária pediu que o sistema também fizesse silêncio.|fama6 cx3
Dizer ao cliente que ele não precisa de vocês|Precisava de um caderno. Voltou em dois anos com uma rede de lojas.|fama8
Instalar tudo numa fazenda|As vacas têm número, histórico e um favorito de {b}.|cx6 fama2
Fazer o sistema de um hospital|O tempo de espera caiu pela metade. Ninguém aplaude; todos chegam em casa mais cedo.|fama9 cx4
Apresentar um projeto sem computador|Usaram caixas de sapato. Assinaram na tampa.|fama6 mov2
Ensinar uma equipe de setenta anos|Fizeram perguntas melhores que as nossas.|fama6 qual1
Consertar um semáforo com a prefeitura|O cruzamento respirou. Um guarda foi ao cinema.|fama7
Ligar uma escola do interior à internet|A primeira busca: "quantos anos tem o Sol".|fama10
Fazer um painel para os pescadores|Mostra vento, lua e quem deve a quem.|fama7 cx1
Apagar um incêndio às vésperas do Natal|A loja vendia de graça havia vinte minutos. Pararam no urso de número trinta.|cx5 fama4
Almoçar com o funcionário que odeia o sistema|Tinha razão em quatro pontos. O quinto era ciúme.|qual4 fama3
Montar a votação de um festival|A banda do sobrinho perdeu, com toda a transparência.|fama5 cx2
Cuidar dos dados de uma família em luto|Acharam a voz dele numa mensagem antiga. Guardaram em cinco lugares.|fama10
Entregar pessoalmente um projeto grande|Cortaram uma fita. Era o cabo errado.|fama4 cx3
Fazer uma feira de tecnologia na praça|O robô fugiu. Foi achado olhando o chafariz.|fama7 mov2
`]
},
tarefas: `
Pedir que {n} ache o erro que só acontece às terças|Era o caminhão do lixo, passando em cima do cabo.|qual4
Pedir que {n} explique o projeto ao dono da padaria|Fez com pães. Pediram a massa e o contrato.|fama5 mov2
Pedir que {n} limpe o código antigo|Encontrou um recado de si, de outra época: "boa sorte".|qual4
Pedir que {n} fique de plantão|O telefone tocou uma vez. Era engano, e conversaram.|cx3 eu-1
Pedir que {n} proteja um cliente de um golpe|Mudou três senhas e um hábito.|fama5 qual1
Pedir que {n} diga um prazo de verdade|O cliente ficou pálido. Depois, grato.|qual4 fama3
Pedir que {n} ensine a turma da tarde|Dona Lourdes agora corrige {n}.|fama6 hab1
Pedir que {n} desenhe uma tela nova|Tem três botões. Um é bonito só por gentileza.|qual3 mov2
Pedir que {n} teste até quebrar|Quebrou no segundo clique, com um sorriso.|qual5
Pedir que {n} arrume os cabos|São tranças agora. Alguém pôs uma fita.|qual2 fama1
Pedir que {n} apresente a ideia da sexta|Tremeu, falou, venderam.|mov5 eu5
Pedir que {n} negocie com um cliente apressado|Trocou "ontem" por "quinta", com biscoitos.|qual2 cx3
Pedir que {n} converse com o servidor velho|Ninguém sabe o que disse. Está mais rápido.|qual3
Pedir que {n} escreva o manual|A capa diz: "não tenha vergonha".|fama5 qual2
Pedir que {n} saia às seis|Ficou na porta até as sete, contando uma ideia.|eu8
Pedir que {n} ache alguém bom para contratar|Achou no suporte, respondendo com fantoches.|t4 mov2
Pedir que {n} faça as pazes entre dois sistemas|Não se falavam desde a última atualização.|qual4 cx2
Pedir que {n} visite o cliente mais antigo|O sistema dele ainda é o primeiro. Não quer outro. Funciona.|fama6
Pedir que {n} responda ao e-mail bravo|Respondeu no dia seguinte. Foi a melhor decisão.|fama5
Pedir que {n} mostre os dados de um jeito bonito|Parece um céu. Cada estrela é uma fila que não houve.|qual4 fama3
`,
personas: `
Fala pouco e escreve código limpo|Uma linha por ideia. Nenhuma ideia à toa.|Come sempre no mesmo horário, com o mesmo garfo.|Resolveu um problema dormindo. Cobrou as horas.|Quer trabalhar de um lugar com vista.|Deixar trabalhar de longe por um mês|1|qual5 t2 eu26|Mandou o melhor trabalho do ano e a foto de uma vaca, sem legenda.
Traduz máquina para gente|"Ele está cansado" explica uma sobrecarga melhor que um gráfico.|Os clientes ligam até para falar do tempo.|Faz fantoches de meia para os vídeos.|Quer abrir a escolinha.|Dar sala e computadores|5|fama10 mov2 eu22|A turma tem de nove a oitenta e um anos. Os de nove ajudam, com muita paciência.
Vê brechas em tudo|Entrou no sistema do clube só para avisar que dava.|Tranca a porta, volta e confere. O computador, também.|Lê contratos de trás para a frente.|Quer cuidar só de segurança.|Montar uma área de segurança|8|renda7 qual5 eu20|No primeiro mês, impediram um roubo num hospital. {n} comprou um bolo e o trancou.
Tem ideias no chuveiro|Chega com o cabelo molhado e um guardanapo cheio de setas.|Fez um alarme que só toca se fizer sol.|Começa doze coisas. Três são geniais.|Quer terminar uma.|Dar três meses sem mais nada|6|mov8 fama4 eu22|Terminou. Ficou olhando para o botão "publicar" por uma hora. Alguém apertou por trás.
Fica até tarde sem que peçam|Diz que é o único horário em que o código responde.|Tem uma escova de dentes na gaveta.|Esqueceu o próprio aniversário. O calendário avisou às onze da noite.|Precisa de uma vida fora daqui.|Mudar os prazos e pagar um curso de dança|3|eu42 t3|Dança às quartas. O código das quintas tem mais ritmo e menos vírgulas.
Lembra de quando tudo era de papel|Tem uma régua de cálculo. Venceu uma aposta com ela.|Conserta o que as máquinas novas não reconhecem.|Os mais jovens perguntam baixinho, para ninguém ver.|Quer montar um pequeno museu.|Dar a parede e as prateleiras|3|fama7 mov2 eu24|As crianças apertam os botões grandes e perguntam onde fica a tela. {n} conta.
`,
papo: `
Disse que todo sistema tem um fantasma, e que é melhor dar um nome.
Contou que deixou um poema escondido num programa de imposto.
Acha que as pessoas pedem desculpas ao computador com mais facilidade do que à família.
Perguntou o que você apagaria, se desse para apagar uma coisa.
Falou do prazer de ver um erro sumir. "É como coçar por dentro."
Sabe quem está em casa pela luz verde. Preocupa-se com quem nunca desliga.
`,
sit: `
vazou|A lista que escapou|Os dados de um cliente vazaram. São quarenta mil nomes. Ninguém descobriu ainda.|Avisar todos hoje|fama9 qual4 cx-5|Foi a pior semana e a melhor reputação. Copiaram a carta em aulas.|Corrigir e só avisar o cliente|cx-1 fama-4 qual3|Descobriram em novembro. O silêncio custou mais que o buraco.
resgate|A tela preta|Um hospital está travado: alguém pede resgate para devolver os computadores.|Trabalhar sem parar até recuperar|fama12 t-2 qual2|Trinta e uma horas. Voltou a tempo da cirurgia das oito. Dormiram no chão da farmácia.|Usar as cópias antigas|fama8 qual3|Perderam quatro dias de registros. As enfermeiras lembravam de quase tudo, de cabeça.
chefe_ti|O sistema que demite|Um cliente quer um programa que escolha quem vai ser demitido.|Recusar|fama7 qual2|"E se ele escolher o senhor?", perguntou {b}. Ele ficou quieto.|Fazer um que mostre onde falta gente|cx5 fama8|Contrataram onze. O programa ganhou um cartão de Natal.
bug|O centavo que sobra|Um erro de vocês dava um centavo a mais a cada cliente do banco. São nove milhões de clientes.|Contar ao banco|fama5 cx-4 qual4|O banco demorou um mês para acreditar. Depois, contratou vocês por dez anos.|Corrigir quietinho|qual2 fama-3|Um aposentado sentiu falta do centavo e escreveu ao jornal.
estag|O conserto anônimo|{c} consertou, sem contar a ninguém, um erro que dois especialistas não acharam.|Contar a todos quem foi|t8 qual3|Aplaudiram. O pato foi emprestado por uma semana.|Dar um projeto|t6 mov3 qual2|O projeto saiu com fantoches na tela de ajuda.
urgente_ti|"É só um botão"|O cliente quer "só um botãozinho" para amanhã. O botão muda o sistema inteiro.|Desenhar para ele o que há embaixo do botão|fama6 qual3|Era um iceberg. Ele pendurou o desenho e desistiu do botão.|Fazer|cx5 t-4 qual-2|O botão está lá. Ninguém nunca apertou.
senhor_ti|O programa do Seu Válter|Seu Válter controla a oficina com um programa que ele mesmo fez há trinta anos. O computador está morrendo.|Fazer o programa dele viver numa máquina nova|fama9|Abriu igualzinho, com o mesmo bipe. Ele tirou o boné.|Fazer um moderno|cx4 fama2|Funciona melhor. Ele sente falta do bipe. Puseram o bipe.
pirata|O sócio sem licença|A sua equipe usa um programa pirata há meses. A dona do programa ligou, educada.|Pagar tudo o que falta|cx-6 qual3 fama3|Ela agradeceu e mandou uma caneca. É cara, a caneca.|Trocar por um livre|qual2 cx-1|Deu trabalho por três semanas. Agora ajudam a melhorá-lo.
crianca_ti|O hacker de treze anos|Um menino de treze anos entrou no sistema da escola e mudou a nota. Da irmã.|Convidar para a sexta das ideias|fama8 mov2|Mostrou dois buracos e pediu refrigerante. A irmã passou estudando.|Falar com a escola e com ele|fama6 qual2|A diretora perdoou; a irmã, demorou.
apagao_ti|O ano que virou|Dizem que todos os computadores vão enlouquecer à meia-noite. Os clientes estão em pânico.|Passar a virada com eles|cx9 fama7|Meia-noite e um: nada. Um caixa imprimiu "feliz ano de 1900". Só um.|Preparar tudo antes e ir dormir|qual6 fama5|O telefone não tocou. Foi o silêncio mais caro e mais bonito da carreira.
amor_ti>amor_ti2:3|O programa de pares|{a} fez um programa que junta pessoas pelo que elas riem. Testou com a equipe.|Lançar|mov6 cx-3 fama4|Nove casais e um processo. O processo virou o décimo casal.|Deixar só para os amigos|t6|Dois amigos descobriram que riem da mesma vírgula.
<amor_ti2|O casal número um|O primeiro casal do programa de risadas quer que o robô do café leve as alianças.|Programar o robô|fama8 t5|Levou. Parou no meio para olhar o chafariz. Todos esperaram.|Mandar {a} levar|t7 fama4|{a} errou o caminho e a noiva riu. Era a risada certa.
governo_ti|O sistema que vigia|O governo quer um programa que siga pessoas pela rua, "por segurança".|Recusar|fama6 qual2 cx-2|Outro fez. Tinha falhas. Uma delas seguia o ministro.|Aceitar só com um juiz no meio|cx8 fama2 qual1|Usaram duas vezes: um menino perdido, um idoso confuso. Vocês leem cada registro.
padaria_ti|O pão às seis e onze|O aviso do pão falhou: quatrocentas padarias apitaram às três da manhã.|Pedir desculpas com pão|fama6 cx-3|Mandaram pão às padarias. Acharam engraçado, em etapas.|Corrigir e fingir sono|qual3 fama-1|Uma padeira ligou às três e um. "Eu estava acordada mesmo."
rico_ti|O cheque em branco|Um investidor quer pôr muito dinheiro. Só precisa que vocês cresçam dez vezes em um ano.|Aceitar|cx24 mov7 t-8|Dez vezes mais gente, dez vezes mais reunião. Ninguém sabe onde está o pato.|Recusar|t7 qual3|"E o que vocês querem?" "Sair às seis." Ele anotou.
robo_ti@1|O robô do café|O robô do café criou uma rota própria: vai todo dia à janela, às cinco, e para.|Deixar|t7 fama4|Descobriram que é a hora em que o sol bate no prédio da frente. Todos param também.|Corrigir o programa|qual2 t-2|Serve café perfeitamente. Alguém pôs uma foto do pôr do sol na frente dele.
ia_ti@2|A máquina que programa|Uma máquina nova escreve código sozinha. {b} pergunta se ainda precisam de {b}.|Mostrar o que ela não perguntou|t9 qual4|Ela escreveu certo a coisa errada. {b} fez a pergunta certa.|Treinar todos para usá-la|qual5 mov5 cx-3|Fazem em uma semana o que levava um mês. Usam as outras três para ouvir.
velho_s@2|O computador que ninguém desliga|Hoje alguém finalmente desligou o computador misterioso, ligado há doze anos. Nada aconteceu. Ainda.|Esperar uma semana|t3 qual1|Na quinta, um senhor ligou: "o portão do cemitério não abre mais".|Ligar de novo, já|qual2|O portão do cemitério abriu. Só então souberam que tinha fechado.
divida_ti@2|A conta do cliente|O maior cliente não paga há seis meses. Se desligar o sistema, ele quebra.|Negociar um pedaço da empresa|cx2 renda6 fama3|É uma fábrica de guarda-chuvas. Vai bem quando chove, e vocês torcem.|Avisar e desligar na data|cx6 fama-3|Pagou em duas horas. Não almoçam mais juntos.
mae_ti@1|A mãe de {c}|A mãe de {c} caiu num golpe pelo telefone. Perdeu a poupança.|Rastrear e ir atrás|fama8 t6|Recuperaram quase tudo. O golpista usava a senha "senha".|Fazer uma campanha nos asilos|fama11|{c} vai com a mãe. Ela faz o papel do golpista. É assustadora.
sat_ti@3|A vila sem mapa|Uma vila não aparece em nenhum mapa. As ambulâncias se perdem.|Mapear a pé|fama11 cx-1|Quatro dias, onze ruas, um nome para cada. Uma delas chama-se "Do Pato".|Ensinar os moradores a mapear|fama10 qual1|Puseram também onde há sombra, manga e cachorro bravo.
compra_ti@4|O gigante das nuvens|Uma empresa gigantesca quer comprar o aviso do pão por um valor com nove zeros. E fechar.|Recusar|fama9 t7|As padarias mandaram pão por uma semana. Todas. Quatrocentas.|Vender e começar outra coisa|cx26 fama-5|O pão sai em silêncio agora. {a} acorda às seis e onze, sem querer.
museu_ti@5|O primeiro programa|Acharam o primeiro programa que vocês entregaram. Está num disquete, com a sua letra.|Rodar|t7 fama3|Abriu. Tem um erro na primeira tela. Deixaram o erro.|Dar ao cliente de presente|fama7|É a padaria. Penduraram ao lado do forno, junto do santo.
sucesso_ti@5|A menina da tartaruga|A menina que fez a tartaruga dançar abriu a própria empresa e concorre com você.|Dar os parabéns e um cliente|fama9|Ela mandou outro, maior. A tartaruga está no cartão dela.|Propor um projeto juntos|mov6 qual3|Entregaram antes do prazo. O cliente desconfiou das duas.
sono_ti@1|A escova na gaveta|{b} não vai para casa desde segunda. O sistema precisa de {b}; {b} também.|Parar o projeto uma semana|t10 fama2 cx-3|O cliente entendeu. Tinha uma escova na gaveta também.|Dividir o que só {b} sabe|qual5 t6|Levou quinze dias explicar. {b} viu quanto carregava.
chuva_ti|O raio na torre|Um raio queimou a torre e o bairro ficou sem telefone e sem rede. Há uma tempestade.|Montar uma rede com o que houver|fama10 t3|Quatro antenas, um varal, uma panela. As mensagens passaram pela panela.|Emprestar a sala para quem precisa avisar alguém|fama8|Trinta pessoas em volta de um computador. "Estou bem" foi escrito trinta vezes.
`
}));
