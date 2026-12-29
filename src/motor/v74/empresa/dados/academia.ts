/** VIDA 74 · Academia: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('academia', {
lugares: `
salao|Salão dos pesos|halteres barras espelho relogio +barras +halteres +luz +cartaz
esteiras|Esteiras e bicicletas|corrida corrida janela +corrida +tv +vaso +bicicleta
aulas|Sala das aulas|bolas espelho radio +bolas +luz +palco +bandeira
recepcao|Recepção e vestiário|recepcao cadeiras lavatorio +sofa +vitrine +balanca +planta
rua|Na rua e na praça|arvore banco poste +barras +barraca +bicicleta +jardim
`,
papeis: ["treinos", "recepção", "manutenção"],
treino: "Musculação|Postura|Primeiros socorros|Alongamento|Idosos|Reabilitação|Dança|Lutas|Nutrição básica|Aparelhos|Acolher iniciante|Corrida",
obras: `
salao|Os pesos|pares||Completar os pares de halteres|5|O de doze quilos vivia sozinho desde a inauguração. Está mudado.|qual3 t2
salao|Os pesos|estante|pares|Pôr cada peso no seu lugar|2|Desenharam o contorno. Agora ninguém tropeça no de vinte, só no próprio orgulho.|qual3 perda-2
salao|Os aparelhos|novos||Trocar os aparelhos mais velhos|18|O antigo gemia mais que os alunos.|qual5 mov3
salao|Os aparelhos|oleo|novos|Fazer revisão todo mês|3|O silêncio da puxada assustou. Todos olharam para cima.|qual4 perda-3
salao|O chão|borracha||Forrar o chão de borracha|7|O vizinho de baixo mandou flores. Ele dorme às nove.|fama4 qual2
esteiras|As esteiras|mais||Comprar mais duas esteiras|14|Acabou a fila das sete. Acabou também um namoro que vivia da fila.|mov5
esteiras|As esteiras|janela|mais|Virar as esteiras para a janela|1|Corre-se melhor em direção a uma árvore.|fama4 t2
esteiras|O ar|vento||Pôr ventilação de verdade|8|O cheiro de sábado foi embora no domingo.|qual4 mov2
esteiras|O ar|luz|vento|Ligar as bicicletas às lâmpadas|6|Se todos param, escurece. Ninguém quer ser o primeiro a parar.|fama6 perda-2
aulas|As aulas|danca||Abrir uma turma de dança|3|O mecânico tem quadril de profissional. Está em choque.|renda6 mov4
aulas|As aulas|luta|danca|Abrir uma turma de luta|5|A melhor aluna mede um metro e meio e pede desculpas a cada queda.|renda6 mov3
aulas|As aulas|velhos|danca|Abrir uma turma para quem passou dos setenta|2|Chegam vinte minutos antes e saem uma hora depois.|fama8 renda4
aulas|A sala|piso||Trocar o piso da sala|9|O joelho da turma inteira escreveu agradecendo.|qual4
aulas|A sala|som|piso|Comprar um som decente|4|Antes, a música saía de um balde.|mov3 t3
aulas|A sala|crianca|piso|Fazer aula para crianças|3|É metade ginástica, metade negociação.|renda5 fama4
recepcao|O vestiário|ducha||Reformar os chuveiros|11|Quente é quente, frio é frio. Era pedir muito, até ontem.|qual4 fama3
recepcao|O vestiário|chave|ducha|Pôr portas com chave|3|O tênis esquerdo de alguém finalmente está seguro.|qual2 fama3
recepcao|A chegada|conversa||Conversar com cada aluno novo|0|"O que você quer?" "Subir a escada de casa." Isso se treina.|qual5 fama4
recepcao|A chegada|ficha|conversa|Refazer as fichas a cada três meses|1|Uma delas pedia "braço para segurar o neto". Está segurando.|qual5 mov2
recepcao|Os planos|sair||Deixar sair do plano sem multa|0|Saíram seis. Voltaram onze.|fama9 mov2
recepcao|Os planos|hora|sair|Fazer um preço para as horas vazias|1|Às três da tarde há agora aposentados, padeiros e um violinista.|renda6 mov4
rua|A praça|barra||Pôr barras de ginástica na praça|6|As crianças usam ao contrário. Está certo também.|fama7
rua|A praça|manha|barra|Dar aula aberta aos domingos|1|Começou com nove pessoas e um cachorro. O cachorro alonga melhor.|fama7 mov4
rua|A rua|corrida||Montar um grupo de corrida|2|O último chega sempre com o melhor humor.|mov5 fama3
rua|A rua|prova|corrida|Organizar uma corrida no bairro|7|Cinco quilômetros. O padeiro distribuiu pão no quarto.|renda5 fama6
rua|A rua|medico|manha|Combinar com o posto de saúde|2|O médico receita: "duas vezes por semana, com {a}".|mov5 fama6
`,
ano: {
salao: ["No salão dos pesos", `
Ensinar a levantar uma caixa sem quebrar as costas|O carteiro chorou de raiva pelos vinte anos anteriores.|fama6 qual2
Proibir gemidos por uma tarde|Ouviu-se, pela primeira vez, o relógio.|t4 fama2
Medir a força de um aperto de mão por profissão|Ganhou a lavadeira. O leão de academia pediu revisão.|fama5
Pôr espelho nenhum por uma semana|Levantaram melhor sem plateia.|qual5
Festejar o primeiro levantamento de alguém|Eram dez quilos. O salão parou como se fossem duzentos.|fama7 t2
Tirar do canto o aparelho que ninguém entende|Nem o fabricante sabia. Virou cabide oficial.|perda-3 t2
Fazer um treino às escuras|Descobriram músculos e uma mesinha.|t5 qual1
Ajudar quem saiu de uma cirurgia|Três meses para dobrar um joelho. No dia, dobrou também quem olhava.|fama9
Trocar treinos por sorteio|{c} pegou o de uma senhora de oitenta e não terminou.|t6 qual1
Contar quantas toneladas o salão levanta num dia|Um navio pequeno. Ninguém pediu o navio.|fama5
Convidar uma levantadora de peso|Falou de medo por meia hora e levantou a mesa da recepção.|fama6 qual2
Corrigir a postura de todo mundo num só dia|A turma saiu dois centímetros mais alta.|qual5
Dizer a alguém que está treinando demais|Ouviu calado. No dia seguinte, foi pescar.|fama6
Consertar um banco com a turma da manhã|Nove pessoas para quatro parafusos. Sobraram dois.|perda-2 t4
Ensinar a cair|É a aula mais útil do ano, disse uma avó, do chão.|fama8
Fazer uma aula só de respirar|Acharam fácil por um minuto e meio.|qual4 t3
`],
esteiras: ["Nas esteiras", `
Atravessar o país sem sair do lugar|Somaram os quilômetros de todos. Chegaram ao mar numa quinta.|fama6 mov2
Passar um filme inteiro para quem corre|Na perseguição, a esteira quatro bateu o próprio recorde.|mov4 fama2
Fazer uma corrida de esteiras em silêncio|Só passos. Parecia chuva.|qual3 t2
Limpar por dentro dos motores|Um brinco, um botão e o anel de um noivado que deu certo assim mesmo.|perda-3 fama3
Treinar alguém para a primeira corrida|Chegou em penúltimo e avisou a família inteira.|fama7
Ensinar a caminhar direito|Um senhor pisava torto desde uma bota da infância.|fama6 qual2
Marcar uma pedalada até a cidade vizinha|Foram pedalando e voltaram de caminhão, com queijo.|t6 fama2
Desligar a televisão por um mês|Começaram a conversar. Saiu dali uma sociedade de empadas.|fama5 mov1
Medir o coração de quem quiser|Um deles batia fora do compasso. Foi ao médico a tempo.|fama10
Trocar a música pela escolha da mais velha|Bolero a nove por hora. Funciona.|t5 fama3
Fazer revezamento de vinte e quatro horas|Às quatro da manhã corria um padeiro, já a caminho.|fama7 t-1
Pôr um mapa do mundo na parede das bicicletas|Alguém parou na Itália e não quis sair.|mov3 fama2
Convidar a escola para uma manhã|Trinta crianças, oito esteiras, nenhuma na velocidade certa.|fama5
Descobrir por que todos somem em março|Era a catraca, que mordia. Trocaram a catraca.|mov6
Dar um prêmio a quem veio na chuva|Eram quatro. Ganharam uma toalha e respeito.|fama5 t2
Aposentar com honras a esteira número um|Andou onze mil quilômetros. Pararam ao lado dela um instante.|t4 fama2
`],
aulas: ["Na sala das aulas", `
Deixar um aluno dar a aula|O contador inventou um passo e o chamou de "imposto".|t5 mov2
Ensinar dança de salão a desconhecidos|Dois se pisaram a noite inteira e marcaram a próxima.|fama6 mov2
Fazer uma aula para quem trabalha em pé|Doze garçons deitados no chão, sorrindo para o teto.|fama7
Montar uma apresentação de fim de ano|A coreografia tinha dezesseis tempos. Usaram onze.|fama5 t4
Ensinar defesa pessoal|A lição um é gritar. A sala tremeu e ninguém quis parar.|fama8
Convidar um mestre de tai chi|Moveu um braço em quatro minutos. Ninguém piscou.|qual4 fama3
Dar aula com música ao vivo|O sanfoneiro acelerou por maldade.|fama5 mov2
Fazer alongamento com a equipe da limpeza|{a} descobriu quem é realmente forte na casa.|t7
Adaptar uma aula para cadeira de rodas|A turma inteira sentou para acompanhar. Foi a mais pesada do mês.|fama10
Transformar a sala em baile|Chamaram de "aula especial". Durou até uma da manhã.|t5 mov4
Ensinar equilíbrio com um livro na cabeça|O dicionário caiu. O romance, não.|t4 qual2
Reunir quem quer parar de fumar|Correm juntos quando dá vontade. Correm muito.|fama8
Montar uma aula para quem não dorme|Terminou em ronco coletivo. Nota máxima.|fama6 qual2
Fazer um teste de flexibilidade|{b} tocou o pé. Era o pé de outra pessoa.|t5
Juntar avós e netos numa aula|Os netos cansaram primeiro.|fama7 mov2
Refazer a grade de horários com os alunos|O das seis da manhã era ideia de alguém que nunca veio.|mov4 qual2
`],
recepcao: ["Na recepção", `
Ligar para quem sumiu, sem cobrar|"Perdi o emprego." Ficou vindo de graça até achar outro.|fama9
Devolver tudo dos achados e perdidos|Vinte e três garrafas, nove meias e um diploma.|fama5 perda-1
Aprender o nome de todos|Duzentos e onze. {c} erra só os gêmeos.|fama7
Tirar a balança da entrada|Entraram mais pessoas e menos caras fechadas.|fama6 mov2
Escrever um cartaz contra dietas malucas|A vizinha da sopa de alho leu até o fim.|fama6
Atender uma pessoa com muita vergonha|Veio às dez da noite por um mês. Agora vem ao meio-dia.|fama8
Guardar bilhetes de incentivo nas portas do vestiário|"Você já veio. O resto é detalhe."|fama5 mov2
Fazer café para depois do treino|Metade dos alunos treina para tomar o café.|mov4 t2
Fechar um acordo com uma fábrica|Trinta operários na segunda e um torneio de queda de braço na terça.|cx7 mov2
Entregar uma medalha por presença|O campeão veio 291 vezes. Em uma delas, só sentou.|fama5
Atender o fiscal da vigilância|Elogiou os chuveiros e perguntou o preço do plano.|qual4 cx1
Dar um mês a quem trouxe um amigo|Um deles trouxe o ex-chefe. Conversam na bicicleta.|mov6
Montar uma troca de tênis usados|Os do gigante serviram a dois irmãos. Um pé cada.|fama6
Perguntar o que cada um consegue agora e não conseguia|"Amarrar o sapato." "Rir sem tossir." Encheram um mural.|fama8 qual1
Vender camisetas feitas pela turma|A frase é "amanhã dói". Esgotou.|cx6 fama2
Organizar o aniversário da casa|O bolo tinha forma de halter. Pesava como um.|t6 fama3
`],
rua: ["Na rua", `
Limpar a pista do parque|Tiraram oito sacos de lixo e uma peruca.|fama7
Levar uma aula ao asilo|Bola de meia, cadeira e uma rivalidade antiga entre dois quartos.|fama9
Fazer uma escadaria virar treino|Cento e doze degraus. No topo, venderam água e perdão.|mov4 fama3
Levar o grupo para nadar no rio|A água estava gelada; os gritos, não.|t5 fama2
Ajudar numa mudança do bairro|Um piano, três andares, quinze alunos orgulhosos.|fama7
Montar um jogo contra a academia vizinha|Perderam na corda e ganharam no lanche.|fama4 mov2
Pedalar com um grupo de cegos, em bicicletas de dois|Quem ia atrás descrevia melhor o caminho.|fama10
Fazer uma aula na feira|Levantaram melancias. Compraram as que caíram.|fama6 mov2
Dar aula aos bombeiros|Eles deram outra, de volta. A deles foi pior.|fama6 qual2
Marcar uma caminhada ao nascer do sol|Ninguém falou até a padaria.|t6 fama2
Treinar o time da escola|Continuam perdendo, agora com fôlego.|fama6
Correr por uma causa|Cada volta valia um cobertor. Deram trezentas.|fama9
Levar halteres de areia ao morro|Encheram na hora, com a areia de lá.|fama8
Pintar marcas de distância na calçada|"100 m até o pastel."|fama5 mov2
Ajudar alguém a subir a própria ladeira|Seu Dário não ia ao mirante havia nove anos. Ficou lá até a noite.|fama9
Fazer um piquenique depois da corrida|Recuperaram em calorias e juros.|t7
`]
},
tarefas: `
Pedir que {n} acolha quem veio pela primeira vez|"O aparelho não morde. Aquele ali, talvez."|fama6
Pedir que {n} revise os cabos das máquinas|Um estava por um fio. Literalmente, por um fio.|qual5
Pedir que {n} dê a aula das seis|Acordou nove pessoas e um prédio.|mov4
Pedir que {n} corrija quem levanta errado|Com jeito. O homem agradeceu na terceira vez.|qual4
Pedir que {n} organize os pesos espalhados|Em ordem crescente. Durou nove minutos, e que minutos.|qual2 t1
Pedir que {n} acompanhe um senhor de oitenta e dois anos|Trocaram dois exercícios por uma história da Marinha.|fama7
Pedir que {n} convença alguém a descansar|"Músculo cresce dormindo." Dormiu no colchonete.|qual3 fama2
Pedir que {n} monte um treino para um pianista|Dedos, ombros e uma pausa de mínima.|qual4 fama2
Pedir que {n} limpe os espelhos|Descobriu a marca de um beijo. De alguém em si.|t4 qual1
Pedir que {n} puxe a corrida de domingo|Errou a rua e fizeram oito em vez de cinco.|t3 mov2
Pedir que {n} faça a música da semana|Tinha uma valsa no meio do agachamento.|t4 mov1
Pedir que {n} venda dez planos|Vendeu sete e deu bons conselhos aos outros três.|cx5 fama2
Pedir que {n} fale com quem monopoliza o aparelho|"Você mora aqui?" Riram. Levantou.|fama4 t2
Pedir que {n} aprenda primeiros socorros|Usou na semana seguinte, na padaria.|qual5 hab2
Pedir que {n} conserte a esteira que acelera sozinha|Tinha vontade de ir. Agora tem freio.|qual4 perda-2
Pedir que {n} mude a decoração|Tirou o cartaz do homem brilhante e pôs o do Seu Dário no mirante.|fama6
Pedir que {n} faça a avaliação da turma|Todos melhoraram em algo. Um, só em pontualidade.|qual4
Pedir que {n} cuide do vestiário na segunda|Achou meia dúzia de meias. Ímpares, por milagre.|qual2 perda-1
Pedir que {n} dê aula na fábrica|Os torneiros pediram bis para as costas.|cx4 fama3
Pedir que {n} treine também|Foi. No dia seguinte, sentar era um projeto.|eu7
`,
personas: `
Conta as repetições sem abrir a boca|Levanta as sobrancelhas: uma, duas, doze.|Sabe quem dormiu mal pelo jeito de pegar o peso.|Alonga enquanto espera o ônibus. O ponto inteiro já faz junto.|Quer trabalhar com quem se recupera de acidente.|Pagar a especialização|6|qual6 fama5 eu20|O primeiro paciente deu dois passos entre as barras e pediu mais dois. {n} foi tomar água por muito tempo.
Dança com o rodo|Limpa o salão em compasso de samba.|Tem o corpo da pessoa mais quieta e o ritmo de uma escola inteira.|Já deu aula escondida, no vestiário, para quatro.|Quer uma turma com o próprio nome.|Dar a turma das oito|1|renda5 mov5 eu24|Vieram seis na estreia. Hoje a fila dobra a esquina, dançando para passar o tempo.
Detesta academia e adora gente|"Exercício é a desculpa para vocês aparecerem."|Lembra a cirurgia, a prova e o cachorro de cada aluno.|Come pão com manteiga na recepção, sem culpa e sem pressa.|Quer um cantinho de convivência.|Montar o cantinho|3|fama9 mov3 eu18|Tem dominó, café e um grupo que nunca treinou. São os mais assíduos.
Carrega o mundo e larga devagar|Põe o peso no chão como quem deita uma criança.|Aprendeu a força descarregando caminhão.|Fala baixo com quem está começando, para ninguém mais ouvir.|Quer competir uma vez.|Bancar a inscrição e a viagem|4|fama8 t4 eu26|Ficou em quarto. Na foto, está mais feliz que o primeiro.
Desconfia de tudo que promete milagre|Lê rótulos em voz alta e com pausas dramáticas.|Fez uma tabela de mentiras de academia. Tem duas páginas.|Come batata-doce porque gosta. Faz questão de esclarecer.|Quer ensinar o bairro a comer bem.|Montar uma cozinha de aulas|5|fama9 qual3 eu20|A primeira receita foi feijão. Uma moça pediu para repetir a parte do "pode comer".
Corre desde antes de o sol acordar|Conhece os padeiros, os vigias e os gatos da madrugada.|Tem um par de tênis para cada humor.|Nunca olha o tempo no relógio, só na cor do céu.|Quer levar jovens para correr.|Comprar tênis para a turma|4|fama11 eu22|Doze pares. Um dos meninos dormiu com os dele. Correu no dia seguinte, com cadarço e tudo, atrás de um futuro.
`,
papo: `
Disse que o corpo perdoa quase tudo, mas manda a conta com data.
Contou que ninguém entra aqui pelo motivo que escreve na ficha.
Acha que janeiro é um mês de mentiras bem-intencionadas.
Perguntou qual é a coisa mais pesada que você já carregou. Não era sobre peso.
Falou de um aluno que só vem para usar o chuveiro, e de que ninguém comenta.
Diz que a força aparece no dia em que ninguém está contando.
`,
sit: `
seringa|A bolsa no vestiário|Acharam ampolas numa bolsa. O dono é o aluno mais forte e mais admirado da casa.|Conversar com ele, com um médico junto|qual4 fama5|O exame do fígado falou mais alto. Diminuiu de tamanho e voltou a dormir.|Proibir na casa inteira|qual5 mov-1 fama3|Onze foram embora, muito largos. Entraram vinte, de largura normal.
desmaio|Caiu na esteira três|Um homem caiu na esteira três. Não respira. {a} já está de joelhos ao lado dele.|Ajudar na massagem até chegar socorro|fama12 qual2|Onze minutos, revezando. Ele voltou em abril, a pé, com um bolo de laranja.|Correr ao posto buscar o médico|fama8|O médico veio de chinelos e jaleco. Chegaram a tempo por uma quadra.
pesagem|O concurso do emagrecimento|Um patrocinador paga bem por um concurso: quem perder mais peso em um mês leva uma moto.|Trocar por quem vier mais vezes|fama9 cx3|A moto foi para uma costureira. Vem de moto, agora, todos os dias.|Recusar|fama5 qual3|Noutra academia, o vencedor foi direto ao hospital, com a chave na mão.
rede_a|A gigante do outro lado da rua|Uma rede abriu em frente: enorme, barata, com neon e nenhum professor à vista.|Apostar no nome de cada um|fama7 qual4|Lá, a catraca diz "bem-vindo, aluno". Aqui, {b} pergunta do cachorro.|Baixar o preço das horas vazias|mov7 cx-3|O violinista trouxe a orquestra. Às três, há um naipe de cordas nos pesos.
espelho_a|A menina e o espelho|Uma menina de dezesseis anos treina três horas por dia e quase não come. Diz que está ótima.|Falar com ela e chamar a família|fama9|Demorou um ano. Hoje ela treina uma hora e divide o lanche.|Pedir ajuda a uma psicóloga amiga|fama7 qual3|A psicóloga passou a treinar no mesmo horário. Conversam na bicicleta, sem marcar.
padre_a|O padre quer músculos|O padre quer treinar em segredo. Vai carregar o andor sozinho, por promessa.|Abrir às cinco só para ele|fama6 cx2|Carregou. O andor nem balançou. A paróquia desconfia de milagre e de {a}.|Sugerir que divida o peso|fama7|"Dividir o peso" virou o sermão. Oito homens entraram para a academia.
roubo_a|Os tênis que somem|Somem tênis do vestiário. Sempre número trinta e nove.|Conversar no mural, sem acusar|fama6|Apareceram três pares, limpos, e um bilhete: "eram para o meu irmão".|Trancar tudo e vigiar|qual3 t-2|Pararam os sumiços. O irmão de alguém voltou a andar de chinelo.
briga_a|O último banco|Dois grandalhões disputam o mesmo banco há vinte minutos. O salão parou para ver.|Sentar no banco|t5 fama4|Ninguém soube o que fazer. Levantaram você, com banco e tudo, juntos.|Propor que um ajude o outro|fama6 qual2|Treinam em dupla até hoje. Disputam agora quem paga o suco.
vovo_a>vovo_a2:3|Dona Ivone quer competir|Dona Ivone tem setenta e oito anos e quer entrar num campeonato de levantamento de peso.|Treiná-la de verdade|fama9 qual3|Quarenta quilos. O juiz pediu a identidade duas vezes.|Pedir liberação do médico antes|qual4 fama6|O médico liberou e pediu para assistir.
<vovo_a2|O recorde de Dona Ivone|Dona Ivone bateu um recorde da categoria. Era a única na categoria. Está furiosa: quer rivais.|Abrir uma turma para formar rivais|fama11 mov4|São nove. Dona Ivone perdeu uma, no outono, e nunca esteve tão feliz.|Procurar rivais pelo país|fama9 cx-1|Achou uma, de oitenta e um, no Sul. Escrevem-se com ameaças carinhosas.
noite_a|Quem dorme aqui|{c} descobriu que um aluno dorme no colchonete da sala das aulas. Perdeu a casa.|Dar o quartinho e um trabalho|fama8 t6 cx-1|É quem abre às cinco. Nunca atrasou: mora a doze passos.|Ajudar a achar um lugar|fama8|A turma da manhã fez a mudança. Era uma mala. Vieram vinte.
po_a|O pó que faz crescer|Um vendedor deixa comissão alta se vocês indicarem um pó milagroso.|Mandar analisar|qual5 fama6|Farinha de arroz e corante. O bairro soube na feira.|Recusar|fama4 qual2|Ele tentou a farmácia. A farmácia também frequenta a academia.
gravida|O treino para dois|Uma aluna grávida quer continuar treinando. Metade do salão tem opinião.|Montar um treino com o médico dela|qual5 fama6|A bebê nasceu num sábado. Na segunda, o salão já queria a ficha dela.|Abrir uma turma só para gestantes|renda5 fama7|Quando uma respira fundo, todas olham o relógio.
enchente_a|A água no salão|A água subiu e boiam colchonetes. Os pesos, ao menos, ficaram onde estavam.|Chamar os alunos para salvar os aparelhos|t6 fama5 cx-2|Fizeram fila. Foi o melhor treino do ano.|Ceder a sala das aulas aos desabrigados|fama12 cx-3|Quarenta pessoas por oito dias. Uma delas é a sua melhor professora de dança hoje.
lesao|O joelho do aluno|Um aluno se machucou num exercício que {b} passou. {b} não consegue olhar para ele.|Pagar o tratamento e assumir|fama8 cx-4 t4|Ele voltou e pediu {b} de novo. {b} contou as repetições com a voz falhando.|Rever todas as fichas da casa|qual6 t2|Mudaram trinta. Uma delas evitou outro joelho, e ninguém saberá qual.
famoso_a@1|O ator precisa de músculos|Um ator tem doze semanas para virar um guerreiro. Detesta acordar cedo e adora pudim.|Aceitar e dizer a verdade sobre o prazo|cx9 fama4|Ficou forte o bastante. O resto, resolveram com luz lateral.|Aceitar e abrir a porta à imprensa|cx7 fama6 t-2|Fotografaram o pudim. Vendeu mais que o filme.
video_a@3|A gravação sem licença|Um aluno grava os outros e ri deles na internet.|Tirar o vídeo e pedir que se retrate|fama7 qual2|Pediu desculpas a cada um. Um deles o ensinou a agachar.|Proibir gravações no salão|qual4 fama4|O salão respirou. Descobriram que metade prendia a barriga havia meses.
app_a@3|O treinador de bolso|Um aplicativo monta treinos sozinho e corrige a postura pelo telefone.|Usar para as fichas, com gente ao lado|qual4 mov4 cx-3|Ele vê o ângulo do joelho. {a} vê que hoje é o dia ruim da Marta.|Seguir no papel|t5 fama3|O papel não vibra, não cobra e nunca ficou sem bateria.
campeao@2|O menino da corrida|Um dos meninos dos tênis novos corre mais que todo mundo do estado. Não tem como viajar para a prova.|Levar, com a família|fama11 cx-3|Chegou em segundo. Queria ligar para casa, e a casa estava na arquibancada.|Fazer uma rifa no bairro|fama10 mov2|Rifaram um presunto. Chegou à prova com quatrocentos torcedores, todos com cheiro de presunto.
casamento_a@1|O casal da bicicleta sete|Dois alunos que se conheceram nas bicicletas querem casar aqui dentro, entre os halteres.|Enfeitar o salão|fama9 cx-1 t4|Os padrinhos ergueram o arco de flores. Pesava sessenta quilos.|Fazer o cortejo de bicicleta|fama8 mov2|A noiva chegou na frente, por três rodas.
socio_a@4|A proposta da rede|A rede do outro lado da rua quer comprar a casa, os alunos e o sorriso de {b}.|Recusar|t8 fama5|{b} perguntou quanto valia o sorriso. Era o item mais caro do contrato.|Vender os aparelhos velhos a eles|cx9 qual2|Compraram o cabide oficial. Ainda estão tentando entender como se usa.
costas@2|As costas de {c}|{c} ensina os outros a cuidar das costas e não consegue levantar da cadeira.|Um mês de tratamento, sem desconto|t10 cx-2|Voltou e pôs um cartaz: "eu também não me ouvia".|Trocar as funções por um tempo|t7 qual2|Descobriu que atende bem no balcão. Fica lá às quintas, por gosto.
dario@5|O mirante sem Seu Dário|Seu Dário, que subiu a ladeira depois de nove anos, morreu dormindo. O armário dele tem um tênis e uma foto do mirante.|Subir todos juntos no domingo|fama10 t4|Foram cento e sessenta. Os últimos chegaram de noite, com lanternas.|Dar o tênis a quem precise|fama8|Serviu num rapaz que tinha medo de altura. Ele foi até lá para agradecer.
aparelho_a@6|A volta do cabide|Um colecionador reconheceu o cabide oficial: é um aparelho raríssimo, de noventa anos.|Vender|cx13 fama2|No lugar, puseram um cabide de verdade. Ninguém usa.|Restaurar e deixar no salão|fama8 qual2|Era para alongar jóqueis. O carteiro jura que cresceu.
ficha@5|A primeira ficha|{a} achou a primeira ficha da casa: "objetivo: subir a escada de casa". A aluna se mudou há anos.|Procurá-la|fama8 t5|Mora num quarto andar. Atendeu a porta sem ofegar, e fez questão de descer junto.|Emoldurar na entrada|fama6 qual2|Os novatos leem e riscam o que tinham escrito.
corte_l@2|A luz cortada|A luz do bairro caiu às sete da noite, com o salão cheio e escuro.|Pedalar para acender|fama8 t4|Vinte ciclistas, doze lâmpadas. Quem estava no chuveiro aplaudiu do escuro.|Acender velas e fazer alongamento|t6 fama4|Durou duas horas. Pediram que faltasse luz toda quinta.
inverno|O salão vazio de agosto|Está frio e ninguém vem. {b} deu bom-dia ao halter de doze.|Ir treinar na casa de quem falta|fama8 mov3|Usaram sacos de arroz, uma escada e um sofá com avó.|Servir sopa às seis|mov5 cx-2 fama3|Treinam dez minutos para merecer. {b} serve antes, por via das dúvidas.
`
}));
