/** VIDA 74 · Oficina: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('oficina', {
lugares: `
patio|Pátio|elevador carrob ferramentas luz +carro +cones +caminhao +radio
bancada|Bancada|bancada torno ferramentas +prensa +computador +relogio +lousa
pecas|Peças|prateleira caixas +barril +estante +balanca +placa
balcao|Balcão|recepcao cadeiras relogio +cafeteira +planta +quadro +tv
rua|Rua|galpao poste +carro +barraca +arvore +banco
`,
papeis: ["chefe da oficina","mecânica","atendimento"],
treino: "Motores a diesel|Alinhamento|Explicar orçamento|Carro elétrico|Freios|Seguro|Câmbio automático|Elétrica|Agenda|Comandar gente|Pintura|Lidar com reclamação|Diagnóstico|Segurança|Outra língua|Orçamento|Pneus|Garantia|Carros antigos|Injeção|Vender sem empurrar|Solda|Torno|Computador",
obras: `
patio|Os elevadores|piso||Refazer o piso|9|O óleo de trinta anos saiu. Embaixo havia um desenho de amarelinha.|sf2
patio|Os elevadores|fosso|piso|Reformar o fosso antigo|7|Acharam nele onze chaves, um sapato e um bilhete de amor.|qf2 fama2
patio|Os elevadores|guincho|piso|Comprar um guincho|24|A primeira chamada foi para buscar o próprio guincho.|renda9 fama3
patio|Os elevadores|vagas|guincho|Alugar o terreno ao lado|12|Veio com um cavalo. O cavalo ficou até março.|mesas4
patio|A lavagem|lava||Montar uma lavagem|10|Descobriram a cor de vários carros.|renda5
patio|A lavagem|chuva|lava|Guardar a água da chuva|6|O carro sai limpo, e a conta também.|renda3
patio|A lavagem|cera|lava|Oferecer polimento|4|Um cliente voltou para reclamar do reflexo. Era ele.|renda4
patio|O cachorro da oficina|casinha||Fazer uma casinha para o cachorro|1|É feita de um capô. Tem farol.|t6 fama2
patio|O cachorro da oficina|crachá|casinha|Dar um crachá ao cachorro|0|Cargo: vistoria. Só reprova gatos.|fama3 t2
bancada|As ferramentas|jogo||Comprar um jogo de chaves decente|6|A chave dez voltou a existir. Sumiu na quinta-feira.|qf2 t3
bancada|As ferramentas|torno|jogo|Comprar um torno|18|Agora fazem a peça que ninguém mais fabrica.|qf3 renda3
bancada|As ferramentas|compressor|jogo|Trocar o compressor|8|O antigo fazia tanto barulho que a rua acordou com o silêncio.|t6 sf1
bancada|As ferramentas|impressora|torno|Comprar uma impressora de peças|15|A primeira peça impressa foi um suporte de xícara. Ninguém se arrepende.|qf2 renda3
bancada|O livro dos consertos|livro||Anotar cada conserto|0|Descobriram que consertam o mesmo carro há doze anos.|qf2
bancada|O livro dos consertos|garantia|livro|Dar garantia de um ano|3|Dá medo. Funciona.|fama7
bancada|O livro dos consertos|foto|livro|Fotografar o antes e o depois|2|Os clientes choram no "antes".|fama3 sf1
bancada|O carro do fundo|velho||Descobrir o que há embaixo da lona|0|Um carro de 1958, sem motor e com um ninho.|t4
bancada|O carro do fundo|restaurar|velho|Restaurar o carro da lona|16|Dois anos, quarenta fornecedores e um ninho transferido com cuidado.|fama9 qf2
bancada|O carro do fundo|noivas|restaurar|Alugar o carro para casamentos|1|Já levou trinta noivas e buscou uma arrependida.|renda7
pecas|As prateleiras|caixas||Organizar por carro, e não por sorte|1|Havia peça de um carro que nunca existiu.|perdaf1
pecas|As prateleiras|codigo|caixas|Pôr código em cada peça|4|O sistema diz que há menos um filtro. Procuram o filtro negativo.|perdaf1 sf1
pecas|As prateleiras|loja|codigo|Vender peças no balcão|7|Quem conserta em casa compra aqui e volta no dia seguinte, com o carro.|renda7
pecas|O que sobra|sucata||Vender a sucata|0|O sucateiro pagou e ainda agradeceu.|cx4 renda1
pecas|O que sobra|escultura|sucata|Fazer esculturas com peças velhas|3|O dinossauro de escapamento parou o trânsito.|fama6
pecas|O que sobra|oleo_velho|sucata|Reciclar o óleo|2|Virou sabão. O sabão limpa o óleo. Alguém ficou filosófico.|renda2 fama2
balcao|A espera|cafe||Comprar uma cafeteira boa|2|Há quem traga o carro só para tomar café.|sf1 fama2
balcao|A espera|brinquedo|cafe|Fazer um canto para crianças|3|Tem um volante preso na parede. Os adultos fazem fila.|fama4
balcao|A espera|janela|cafe|Abrir uma janela para o pátio|5|O cliente vê o conserto. O mecânico penteia o bigode.|fama4 sf1
balcao|A conversa|orcamento||Escrever o orçamento em português|0|"Trocar o que range." Aprovaram na hora.|sf3
balcao|A conversa|aviso|orcamento|Avisar por mensagem quando ficar pronto|2|A mensagem vai com foto. O carro sai sempre bem.|sf2
balcao|A conversa|parcela|aviso|Aceitar pagamento em partes|1|Um pagou a última parcela com flores a mais.|renda4 fama2
balcao|A conversa|frota|aviso|Cuidar da frota de uma empresa|5|São vinte furgões iguais. Deram nome a todos.|renda10
rua|A frente|placa||Trocar a placa torta|3|Estava torta desde a inauguração. Veio gente perguntar se mudou de dono.|fama3
rua|A frente|boneco|placa|Pôr um boneco de ar que dança|2|O cachorro o odeia. As crianças vêm pelos dois.|fama4
rua|A frente|bomba|placa|Pôr ar grátis para pneus|3|Bicicletas, carrinhos de bebê e uma cadeira de rodas, toda terça.|fama5
rua|O bairro|escola||Receber alunos da escola técnica|2|São quatro. Um já corrige a chefia.|qf2 fama3
rua|O bairro|onibus|escola|Consertar o ônibus da escola de graça|5|Desenharam a oficina. O elevador tem asas.|fama8 t4
rua|O bairro|corrida|escola|Organizar uma corrida de rolimã|3|Houve vistoria oficial. Dois carrinhos foram reprovados.|fama6 t4
`,
ano: {
patio: ["Um dia diferente no pátio", `
Revisão de graça para motoristas de ambulância|Um ficou emocionado e ligou a sirene. Susto geral.|fama6 cx-3
Mutirão de sábado|Trinta carros, dez pizzas e um motor que ninguém sabe de onde é.|cx7 t2
Ensinar a trocar pneu|O recorde é de uma professora de setenta anos.|fama5
Encontro de carros antigos|Todos lindos. Nenhum foi embora sem empurrão.|fama6 cx2
Cinema de dentro do carro|O filme era de corrida. Três ligaram o motor no final.|fama5 cx3
Leilão de carros abandonados|Um tinha um violino no porta-malas.|cx9
Pintar o muro com spray|O artista era o rapaz que pichava o muro.|fama4
Dia do rock no volume máximo|Descobriram dois escapamentos soltos na própria oficina.|t7
Aula de mecânica para adolescentes|Perguntaram se dá para consertar gente.|fama4
Lavagem solidária|A água correu preta por uma hora e rendeu um telhado para a creche.|fama6
Campeonato de baliza|O campeão dirige um caminhão de mudança.|fama4 cx2
Testar freios numa rua fechada|A rua inteira gritou "agora!".|q3 fama2
Almoço embaixo do elevador|Ninguém relaxou, mas a carne estava boa.|t6
Pesar os carros|Um tinha quarenta quilos de moedas nas frestas.|fama3 cx1
Uma tarde de kart|A chefia bateu na chefia.|t8 cx-1
Abrir o pátio para um casamento|A noiva chegou de guincho, por escolha.|cx5 fama3
Noite dos taxistas|Contaram histórias até as cinco. Duas eram verdade.|fama5
Consertar bicicletas do bairro|Quarenta. Uma era sua, roubada em 2011.|fama5
Competição de estacionar de ré|Houve choro, aplauso e um retrovisor.|fama4 cx-1
Fotografar cada carro com o dono|Os donos se parecem com os carros. É perturbador.|fama5
`],
bancada: ["Um desafio na bancada", `
Fazer andar um carro dado como morto|Andou. O dono ligou para quem o tinha enterrado.|fama5 q2
Achar um barulho que ninguém acha|Era uma aliança dentro da porta. O casal ainda está junto.|fama6
Desmontar um motor de olhos vendados|Montaram de olhos abertos. Sobrou uma mola.|t4 q2
Converter um carro a gás de cozinha antigo|Não recomendam. Mas andou.|t3 q1
Consertar a caixinha de música de uma cliente|É só um motor pequeno, disseram. Tocou valsa.|fama5
Fazer uma cadeira de rodas motorizada|O dono passou pela porta a dez por hora, gritando.|fama7 cx-3
Consertar o relógio da igreja|A cidade descobriu que vivia quatro minutos atrasada.|fama6
Montar um carro só com o que sobrou|Tem quatro cores e um nome comprido.|t5 apelo2
Refazer um carburador de 1950|A peça que faltava foi feita de uma colher.|q4
Inventar uma ferramenta|Serve para uma coisa só. Que alívio quando ela acontece.|q3
Gravar os sons de cem defeitos|O disco é horrível e muito útil.|q4
Baixar o consumo do táxi mais velho da cidade|O taxista achou que o marcador tinha quebrado.|fama4 apelo2
Arrumar um trator no campo|Pagaram em milho. Muito milho.|cx3 t3
Preparar um carro para o deserto|Voltou com areia e um cartão-postal.|fama4 apelo3
Fazer um elevador de brinquedo|A creche testou além da garantia.|fama4 t2
Consertar o carro alegórico|Ficou pronto na avenida, andando.|fama5 t3
Reviver uma moto da guerra|Uma senhora veio só para ouvir o barulho.|fama5
Tirar o carro de um lago|O dono procurava desde 2016. O peixe, não.|cx4 fama3
Regular um motor pelo cheiro|O nariz acertou, o aparelho confirmou.|q3 t2
Trocar uma embreagem em menos de uma hora|Cinquenta e oito minutos, com torcida.|t6 fama2
`],
pecas: ["Atrás de peça", `
Ir ao desmanche da serra|Acharam a peça e um fusca que merecia coisa melhor.|cx4
Trocar peças com outra oficina|Trocaram também dois segredos.|q3
Garimpar um galpão fechado|Havia peças de três marcas que faliram.|cx5
Comprar um lote às cegas|Eram quatrocentas maçanetas.|cx-3 t5
Mandar fundir uma peça|O fundidor cobrou em conversa.|q3 cx-1
Visitar a fábrica de pneus|Todos voltaram com um chaveiro que quica.|t4 apelo2
Importar uma peça rara|Veio pelo mundo todo e parou três semanas a duas ruas daqui.|q3 cx-2
Comprar o estoque de quem se aposentou|Junto veio o caderno dele. O caderno vale mais.|q4 cx-2
Testar dez marcas de pastilha|A pior era a mais cara. Avisaram a rua.|fama5
Montar um kit de emergência para viagem|Tem um chocolate. É a parte mais elogiada.|cx5
Fazer inventário de madrugada|Assustaram o vigia, e o vigia os assustou.|perdaf0 t3
Achar o dono das peças esquecidas|Um volante voltou para casa depois de seis anos.|fama4
Leiloar o que não serve|Um artista levou tudo e agradeceu chorando.|cx5
Procurar óleo melhor|Provaram com os dedos, os ouvidos e um pão. O pão foi engano.|q3
Alugar ferramentas raras|Foram e voltaram. Uma voltou mais limpa.|cx4
Comprar um motor de avião|Ninguém sabe por quê. Está lindo na recepção.|cx-4 fama6
Fazer amizade com o despachante|A peça saiu em um dia. Ninguém pergunta.|s4
Criar uma troca de peças entre vizinhos|O padeiro tinha um alternador.|fama4
Separar parafusos por uma semana|São nove mil. Um é de ouro, ou parece.|t-1 q3
Comprar um caminhão de sucata|Dentro havia um carro inteiro.|cx6
`],
balcao: ["Uma ideia de atendimento", `
Ligar para clientes de dez anos atrás|Metade ainda tem o carro. Um ainda deve.|cx4 fama2
Dizer "não precisa trocar"|O cliente contou para o prédio inteiro.|fama7 cx-1
Mostrar a peça velha na mão do cliente|Um pediu para guardar. Está na estante dele.|fama4
Prometer um prazo e cumprir na frente de todos|Tocou o sino. Agora existe um sino.|s4 t2
Emprestar um carro enquanto conserta|Devolveram com o tanque cheio.|fama5 cx-1
Fazer um cartão de fidelidade|A décima troca é grátis. Um cliente troca todo mês, por esporte.|cx4
Atender uma noite inteira|Às quatro, chegou um casal com um pneu e uma discussão.|cx5 t-2
Perguntar o nome do carro|Quase todos têm. Um chama-se "Doutor".|fama4
Explicar cada conta em voz alta|Descobriram um erro contra a casa. Riram e pagaram.|fama4 cx1
Escrever um guia de barulhos|"Clac: venha hoje. Nhéc: pode terminar o café."|fama5
Oferecer revisão antes das férias|Ninguém ligou da estrada. Sentiram falta.|cx5 fama2
Fazer o cliente apertar um parafuso|Ele conta que "consertou o carro com a equipe".|fama4
Dar uma flor com a conta|A conta doeu igual, mas cheirava bem.|fama3
Aceitar fiado por um mês|Voltaram todos, menos um. Mandou a mãe.|fama5 cx-2
Ouvir as reclamações num sábado|A fila era para elogiar. Ninguém estava preparado.|t6
Avisar quando chove|"Troque a palheta." Trocaram duzentas.|cx5
Contratar uma voz de rádio para o telefone|Os clientes ligam duas vezes.|fama3 cx1
Fazer uma tabela de preços na parede|O concorrente veio copiar. Ofereceram café.|fama5
Entregar o carro em casa|A avó do cliente fez o ajudante entrar e comer.|fama4 s2
Dar nota aos próprios serviços|O chefe se deu sete. Discutiram uma semana.|q3
`],
rua: ["A oficina lá fora", `
Plantão na estrada no feriado|Quarenta carros, um parto e uma melancia.|fama7 cx3
Desfilar com o guincho enfeitado|Rebocaram o carro do prefeito, a pedido dele.|fama5
Patrocinar um piloto|Ele chegou. Era essa a meta.|fama4 cx-3
Programa de rádio "Que barulho é esse?"|O ouvinte imita, a oficina adivinha. A audiência é enorme.|fama8
Consertar o carrossel do parque|O cavalo azul andava para trás. Preferiram assim.|fama6
Vistoria grátis na feira|Um carrinho de feira foi reprovado.|fama4
Aula na escola: como funciona um motor|Uma criança perguntou como ele dorme.|fama4 t2
Vender camisetas da oficina|Vêm com a mancha de óleo impressa. A de verdade custa mais.|cx5
Atravessar o estado num carro velho|Quebrou onze vezes. Era o objetivo.|fama6 t4 cx-2
Consertar as cadeiras do hospital|Nenhuma mais puxa para a esquerda.|fama6
Carreata dos clientes|Tinha um trator. Aplaudiram o trator.|fama5
Montar presentes no fim de ano|Oitenta carrinhos de lata. Todos passaram na vistoria.|fama5 t4
Levar a lavagem ao asilo|Um senhor contou de cada carro que teve. Foram quinze e um amor.|fama4 t4
Desafio: empurrar um ônibus|Venceu a equipe da padaria.|fama4
Fazer um museu de peças estranhas|A preferida é a que ninguém reconhece.|fama5
Ajudar numa mudança do bairro|O guincho levou um piano. O piano chegou afinado.|fama4
Competir numa feira de invenções|O abridor de latas a pedal ficou em segundo.|fama5
Dar uma palestra sobre segurança|Ninguém dormiu, por causa das fotos.|fama4
Puxar o trenó do Papai Noel|O trenó furou o pneu. Trenó não tem pneu.|fama5 t3
Trocar de oficina por um dia com o concorrente|Cada um achou a do outro uma bagunça.|t4 q2
`]
},
tarefas: `
Pedir que ouça um carro pela janela|"Terceira vela", disse {n}, sem se levantar.|fama4
Pedir um diagnóstico sem aparelho|Acertou antes de o aparelho ligar. O aparelho pareceu ofendido.|q3 eu5
Pedir que ensine a solda|Todos os guarda-chuvas da rua foram soldados.|t4 hab2
Pedir que recuse um serviço malfeito|O cliente saiu bravo e voltou com o carro da mãe.|fama5
Pedir que refaça o plano do pátio|Desenhou no chão com giz. A chuva respeitou.|s4
Pedir que escolha a próxima máquina|Pediu catálogo, café e três dias.|eu6 q2
Pedir que atenda ao telefone por uma manhã|Disse "não" a oito pessoas. Sete vieram mesmo assim.|s-1 fama3
Pedir uma lista do que está gasto|Pôs a oficina inteira e, no fim, você.|t4
Pedir que prepare um carro de corrida|É rápido em linha reta. A pista tem curvas.|hab4 fama2
Pedir que conte o pior erro da carreira|Era um trem. Ninguém falou por um minuto.|t6
Pedir que visite um cliente que não sai de casa|Consertou o carro, a torneira e o rádio.|fama5
Pedir que teste um carro elétrico|{n} esperou o barulho. Ainda espera.|hab5
Pedir que corte o custo de um conserto|Reaproveitou uma peça e uma piada.|cx6
Pedir que escreva um manual|Tem uma página: "Escute".|q3
Pedir que avalie o carro de um amigo seu|A amizade resistiu. O carro, não.|eu3 fama2
Pedir que escolha quem vai suceder|Entregou a chave de 1980 a alguém e saiu para tomar ar.|t5
Pedir que conserte a sua cadeira|Agora ela reclina, gira e tem marcha.|eu5 t2
Pedir um orçamento às cegas|Errou por doze reais e pediu revisão do resultado.|hab3
Pedir que feche a oficina por um dia para limpar|Acharam o chão. É vermelho.|q3 t2
Pedir que cuide de um carro de museu|Trabalhou de luvas e em silêncio. O curador também.|fama6 hab3
Pôr {n} para limpar o fosso|Saiu de outra cor, com um relógio na mão.|cx1 hab2
Pedir que desmonte um motor inteiro|Desmontou. Montar é na terça.|hab5
Mandar {n} buscar uma peça a pé|Voltou de carona, com a peça e um novo cliente.|fama3
Pedir que alinhe dez carros|O décimo ficou mais reto que a rua.|hab4 s1
Pedir que organize os parafusos|Levou três dias e sonha com eles.|perdaf1
Deixar {n} dar o orçamento|Esqueceu a mão de obra. O cliente lembrou.|fama3 hab2
Pedir que dirija o guincho|Fez a curva em nove tempos, com aplausos.|hab3 t2
Pôr {n} para polir um carro preto|Polia e aparecia mais trabalho. Uma lição.|hab3
Pedir que grave os barulhos|Gravou também o ronco da chefia.|t5
Pedir que cuide do cachorro da oficina|Aprendeu a sentar. {n}, no caso.|t4 eu4
Pedir que pinte um para-choque|O acabamento ficou melhor que o resto do carro.|hab4
Pedir que procure a chave dez|Achou três. Nenhuma é a nossa.|t4
Pôr {n} para trocar óleo a semana inteira|Cheira a óleo até no domingo. Diz que é perfume.|cx4 hab2
Pedir uma ideia para o pátio|Sugeriu um espelho na saída. Acabaram as raspadas.|sf1 eu5
Mandar {n} a um curso de pneus|Agora julga os pneus de todos na rua, em voz baixa.|hab5
Pedir que ajude um concorrente em apuros|Voltou com um bolo e um convite para trabalhar lá. Recusou.|fama4 eu4
Pedir que teste o freio de mão na ladeira|Segurou. O coração de todos, menos.|hab3 t2
Deixar {n} fechar um serviço sem ajuda|Apertou cada parafuso duas vezes e o último, três.|hab5 eu6
Pedir que faça uma placa de "volto já"|"Volto já, se o carro deixar."|fama3
Pedir que varra o pátio no fim do dia|Varre de dentro para fora, assobiando. Virou o sinal de fechar.|t4
Pedir que dê uma notícia cara com jeito|O cliente saiu consolando {n}.|s3 fama2
Pedir que cobre quem deve|Recebeu tudo e um convite de batizado.|cx7
Pedir que ligue para saber se o carro vai bem|Dezessete disseram que ninguém nunca ligou.|fama5
Pedir que arrume a agenda da semana|Coube tudo, até o almoço. Ninguém sabia que havia almoço.|s4 t3
Pedir que atenda o cliente que sabe tudo|Concordou com ele até ele pedir ajuda.|fama4
Pedir que negocie com o seguro|Usou a palavra "conforme" onze vezes e venceu.|cx7
Pedir que escreva as etiquetas dos carros|"Reclama na segunda marcha, como o dono."|t4 s2
Pedir que descubra por que não voltam|Era o cheiro da sala. Era um sanduíche.|sf1
Pedir que ofereça a revisão completa|Vendeu nove, inclusive ao carteiro, que anda a pé.|cx6
Pôr {n} para testar os carros prontos|Achou um defeito que não era do carro: era da rua.|q3
Pedir que explique o motor a uma criança|Usou um ventilador e um hamster. Ficou claro.|fama4
Pedir que decore as placas|Cumprimenta o carro antes do dono.|hab4
Pedir que faça uma lista de espera|Os da lista ficaram amigos e fundaram um grupo.|fama4
Pedir que receba um cliente furioso|Quarenta minutos depois, trocavam receitas.|fama5
Pedir que arrume a vitrine|Pôs um pistão num pedestal. Perguntaram o preço.|fama3 cx1
Pedir que cuide do café|O consumo triplicou. O dos vizinhos também.|fama3 cx-1
Pedir que registre tudo no computador|O computador agora sabe que o carro do Sr. Ari se chama Ari.|sf1
Pedir que ache um dono de carro esquecido|Estava em Portugal. Mandou bacalhau e o dinheiro.|cx5
Pedir que ensine a equipe a sorrir ao telefone|Dá para ouvir. É assustador e eficiente.|s4
Pedir que se despeça de um carro vendido|Houve discurso. O dono pediu cópia.|fama4 t2
`,
personas: `
Ouve o motor de olhos fechados|Diagnosticou um carro da calçada, sem levantar da cadeira.|Deita embaixo do carro e, às vezes, cochila. Diz que está pensando.|Guarda a primeira chave que ganhou. Não serve em quase nada.|Quer terminar um carro velho que está parado há anos.|Ceder um canto do pátio ao carro|4|fama8 eu32|Pegou num domingo. {n} deu uma volta no quarteirão com o rádio ligado e não falou até segunda-feira.
Pergunta o nome de cada peça|Dá nome aos carros. Hoje entrou o "Adalberto".|Veio de bicicleta debaixo de chuva para não perder a troca de uma embreagem.|Errou o óleo e contou, sem ninguém perguntar. Tremia.|Quer aprender a dirigir caminhão.|Pagar a carteira|3|hab6 eu38|Passou na quarta tentativa. Nas três primeiras, consertou o caminhão da prova.
Traduz "rebimboca" para português|Explicou um diferencial com duas laranjas e um guardanapo.|Sabe quando um cliente não pode pagar. Oferece café antes do preço.|Está escrevendo um dicionário de barulhos: "nhéc" tem duas páginas.|Quer publicar o dicionário de barulhos.|Imprimir o dicionário|4|fama10 apelo4 eu12|Os clientes agora chegam e dizem: "página onze".
Desmonta primeiro, explica depois|Aprendeu num trator. Acha carro uma miniatura.|Um cliente quis "falar com quem entende". {n} falou. Longamente.|Está montando um motor em casa. Está na sala. Janta-se em volta.|Quer dar um curso de mecânica para o bairro, aos sábados.|Abrir a oficina aos sábados|3|fama10 apelo5 eu12|A primeira turma tinha seis. A terceira tem lista de espera e trocou o seu pneu em quatro minutos.
Força de guindaste|Levanta uma roda como quem levanta um gato.|Pinta calotas em casa. Trouxe uma de presente.|Dormiu dentro de um carro de cliente. O carro era muito confortável.|Quer aprender elétrica.|Pagar o curso de elétrica|5|hab18 eu12|Levou um choque no primeiro dia. No último, deu um no professor, sem querer.
Promete pouco e entrega antes|Diz que vender carro tira o sono e consertar devolve.|Tem um caderno com a data em que cada carro passou aqui.|Tem um fraco por uma pessoa cujo carro nunca quebra.|Quer avisar os clientes antes de o carro quebrar.|Deixar que cuide dos avisos|2|apelo9 hab8 eu12|Avisou a pessoa do carro que não quebra. Ela veio mesmo assim.
Não deixa marca de dedo|Organiza os parafusos por som. Funciona, e ninguém entende.|Conserta relógio nas horas vagas. Acha os carros grandes demais.|Perdeu um parafuso há três meses. Ainda procura.|Quer um quadro com o contorno de cada ferramenta.|Mandar fazer o quadro|3|perda-6 eu12|Falta uma só, e o contorno vazio incomoda a oficina inteira.
Faz rápido, às vezes demais|Montou tudo em metade do tempo e sobraram três parafusos.|Corre de carrinho de rolimã aos domingos. Não ganha, mas ninguém esquece.|Em casa, queriam que fosse dentista. Mostrou as mãos: é parecido.|Quer montar um carro de corrida da oficina.|Montar o carro de corrida|12|fama11 eu26|Chegou em nono. O nome da oficina ficou na foto do primeiro.
Ninguém sai sem pagar, nem sem lanche|Conhece todo mundo da rua, inclusive o guarda que multa aqui na frente.|Desconfia de quem buzina.|Joga na loteria a placa do primeiro carro do dia.|Quer uma cadeira de balanço na recepção.|Pôr a cadeira|1|fama3 eu34|Cliente nervoso senta ali e esquece por que estava nervoso.
`,
papo: `
Perguntou se carro sente. Você disse que não. {n} pediu que falasse baixo.
Limpa as unhas há vinte minutos e não vai conseguir.
Contou que nunca teve carro. "Eu sei como eles são."
Reconhece o carro de cada vizinho pelo jeito de subir a ladeira.
Diz que o melhor cheiro do mundo é pneu novo. Tem uma vela disso.
Achou uma foto antiga embaixo de um banco. Procura o rosto na rua.
Quer fazer uma viagem longa num carro consertado aqui. Não disse qual, nem com quem.
Apertou o mesmo parafuso duas vezes por carinho.
Tem uma lista de músicas para cada marca de carro.
Perguntou quantos quilômetros você acha que já andou a pé dentro da oficina.
Falou de um carro que não conseguiu salvar. Lembra a placa.
Mostrou a mão: cada marca é um modelo.
Acha que todo carro vermelho mente sobre a revisão.
Prefere trabalhar com chuva no telhado. Diz que o motor ouve melhor.
Desmontou o rádio de casa para "ver uma coisa". A coisa era curiosidade.
Quer que o cachorro da oficina tenha sobrenome.
Contou o que já achou nos carros: um dente, um diploma, um bilhete de loteria vencido.
Diz que sabe se um casal vai durar pelo jeito como discutem o orçamento.
Explicou como se escuta um rolamento: com uma chave de fenda no ouvido.
Fez uma aposta com o vendedor de peças. Agora tem duzentas arruelas.
`,
sit: `
noiva|A noiva no guincho|Uma noiva chegou de guincho, com o carro fumegando. O casamento é em quarenta minutos.|Levar a noiva no guincho até a igreja|fama8|Entrou com graxa na barra do vestido. Está em todas as fotos, de propósito.|Consertar em vinte minutos|q4 t3 cx2|{a} conseguiu em dezenove. Entrou na lista de convidados e dançou de macacão.
fusca|O carro do avô|Três irmãos herdaram um carro só. Cada um quer uma cor.|Pintar cada parte de uma cor|cx4 fama5|É horrível. São muito felizes.|Achar a cor original|fama5 q2|Era verde. Ficaram quietos. O avô usava muito verde.
recall>recall2:3|O defeito de fábrica|O mesmo modelo quebrou aqui seis vezes, sempre na mesma peça. A fábrica diz que é coincidência.|Avisar todos os donos|fama9 cx-3|Eram quarenta e um. A fábrica chamou os carros de volta e nunca citou vocês.|Guardar a peça e trocar em silêncio|cx6 fama-3|Um dia, perguntaram desde quando vocês sabiam.
<recall2|A carta da fábrica|A fábrica escreveu, enfim. Quer que a oficina teste os carros novos antes de todo mundo.|Aceitar|cx16 fama5|O primeiro teste durou seis minutos. Eles tomaram nota.|Pedir que comecem pelo pedido de desculpas|fama9|Veio, por escrito, em três línguas. Está na recepção.
segredo|O que estava no porta-malas|No porta-malas do carro do Sr. Ari há uma mala, roupas de mulher e quarenta cartas.|Fechar e não dizer nada|t3 fama3|Ele viu que vocês viram. Contou: eram da esposa. Leva para passear aos domingos.|Perguntar|fama2 t4|Falou por duas horas. {c} fechou a porta para ninguém interromper.
policia|O carro procurado|A polícia quer saber por que um carro roubado está no seu elevador.|Abrir os livros|fama3|Estava tudo anotado, com hora. O delegado deixou a viatura para revisão.|Chamar um advogado|cx-6|Resolveu. Ele também deixou o carro, e cobrou menos.
autoescola|A autoescola|A autoescola da rua quer um acordo: onze carros, todos com a embreagem no fim da vida.|Fechar o contrato|cx10 t-3|Os alunos agora param aqui para agradecer e, às vezes, para bater.|Ensinar os instrutores a poupar a embreagem|fama6 cx2|Duram o dobro. Perderam dinheiro com muito orgulho.
enchente|Depois da chuva|A enchente trouxe vinte e seis carros cheios de água. Um trouxe um peixe.|Trabalhar dia e noite, pelo custo|fama12 t-4 cx-4|Salvaram vinte e dois. O peixe está no aquário da recepção.|Um de cada vez, pelo preço certo|cx14 fama1|Levou três meses. Ninguém reclamou, e ninguém agradeceu.
ator@1|O carro do cinema|Uma filmagem precisa que um carro exploda sem estragar.|Aceitar o desafio|cx9 fama5|Explodiu lindamente. Voltou andando.|Emprestar só a oficina de cenário|cx6 t4|{b} aparece por dois segundos. Já viram onze vezes.
concorrente>concorrente2:4@1|A rede chegou|Abriu na avenida uma oficina de rede, com ar-condicionado e um brinde na entrada.|Baixar preços|cx-10 fama3|O brinde deles era um chaveiro. Vieram abrir a lata aqui.|Escrever "aqui a gente escuta o carro"|fama8|A rede mandou um carro para vocês escutarem.|Visitar|q3|Ofereceram emprego a você. Você ofereceu a {a} um aumento, no mesmo minuto.
<concorrente2|A rede foi embora|Fecharam. O gerente deixou quatro elevadores e um pedido de emprego.|Comprar um elevador deles|cx-10 mesas4|Ainda tem o adesivo da rede. Cobriram com o cachorro.|Mandar os clientes deles entrarem na fila|cx5 fama5|Perguntavam pelo brinde. Agora ganham café.
bebe>bebe2:8|Uma pressa muito grande|Um casal parou na porta. O carro morreu, e o bebê não vai esperar.|Levar no carro de um cliente|fama9 t5|O cliente é o padrinho.|Chamar a ambulância e ferver água|t7 fama6|Nasceu ao lado do compressor. O segundo nome é o da oficina. Pobre criança.
<bebe2|Ela voltou|Uma menina de oito anos quer ver onde nasceu. Trouxe um desenho e um triciclo quebrado.|Consertar com ela|t10 fama4|Apertou o último parafuso sozinha e perguntou quanto era.|Pôr uma placa no lugar|fama7|"Aqui nasceu Helena, com pressa." Ela corrigiu a vírgula.
oleo|A mancha|Um tonel virou, e uma poça de óleo desce a rua em direção à feira.|Correr com serragem|cx-2 t5|Pararam a dois metros das alfaces. O feirante deu uma a cada um.|Fechar a rua e chamar ajuda|cx-7 fama4|Vieram os bombeiros, a escola e um rapaz com um rodo muito bom.
caminhao|O caminhoneiro|Um caminhoneiro ficou parado na porta por nove dias, à espera de uma peça. Mora na cabine.|Oferecer o chuveiro e a mesa|fama5 t6|Cozinhou para todos no oitavo dia. Manda foto de cada estrada.|Fabricar a peça aqui|q5 cx-2 fama3|Durou mais que a original. Ele voltou só para contar.
velocimetro|Um pedido feio|Um vendedor de carros quer que vocês voltem a quilometragem de doze carros. Paga bem.|Recusar|fama4 t5|Ele procurou outro. O outro saiu no jornal.|Recusar e avisar os compradores|fama10 cx-2|Um deles era a mãe de {c}.|Aceitar|cx18 fama-14 t-9|{b} fez o serviço sem olhar para você.
aposta|A subida do morro|Dizem que nenhum carro de mil cilindradas sobe a ladeira do mirante com cinco pessoas.|Preparar um e tentar|fama8 cx-3|Subiu. Desceram duas pessoas no meio, mas subiu.|Cobrar ingresso|cx6 fama3|Não subiu. Ninguém pediu o dinheiro de volta.
cego|O cliente que ouve|Um cliente cego trouxe o carro da filha e disse, na porta, qual era o defeito. Estava certo.|Contratar para os diagnósticos difíceis|cx-5 q8 fama5|Vem às quartas. {a} aprendeu a calar a boca às quartas.|Pedir que ensine a equipe|q4 t5|A aula foi no escuro. Acharam até o defeito do ventilador.
formula|O piloto|Um piloto famoso parou para calibrar o pneu e viu {b} trabalhar.|Deixar {b} passar uma semana na equipe dele|t8 s-3 fama6|Voltou com um boné e uma velocidade irritante.|Pedir que ele dê uma volta no seu carro|t8|Voltou em dois minutos. O carro precisou de três dias.
velho|O último carro do Sr. Otávio|Ele tem noventa e um anos e não pode mais dirigir. Os filhos pediram que vocês digam que o carro não tem conserto.|Mentir, como pediram|t-4|Ele agradeceu e olhou bem para você. Sabia.|Contar a verdade e oferecer passeios|fama7 t7|Vai no banco do lado, às quintas. Critica todas as curvas.
greve_onibus|Sem ônibus|Os ônibus pararam, e a rua inteira tenta fazer andar o carro da garagem.|Abrir às cinco da manhã|cx11 t-4|Trinta e quatro baterias mortas. Uma era de brinquedo.|Organizar caronas com os clientes|fama10|Duas amizades, uma sociedade e um namoro no banco de trás.
fumaca|O elevador parou no alto|O elevador travou lá em cima, com o carro da juíza.|Trocar o sistema inteiro|cx-18 q3|A juíza esperou lendo. Absolveu vocês.|Descer na mão|t-4 q-4 fama2|Quarenta minutos, seis pessoas e uma reza em três religiões.
radio|O rádio que só pega uma estação|Uma cliente quer que consertem o rádio do carro, mas sem mudar a estação. Era a do marido.|Consertar assim|fama6 t3|A estação fechou há anos. {a} gravou as músicas e pôs lá dentro.|Explicar que não dá|fama1|Ela entendeu. Levou o rádio no colo.
cobra|Tem algo no motor|Uma cobra mora no motor de uma caminhonete e não reconhece o orçamento.|Chamar os bombeiros|fama3|Levaram a cobra. O bombeiro deixou o carro dele.|Tirar com um cabo de vassoura|t5 fama5|Foi {c}. Voltou ao balcão e perguntou: "próximo?".
aprendiz_dono@7|O convite|{b} vai abrir uma oficina a três ruas daqui. Veio contar antes de todo mundo.|Dar um elevador de presente|cx-9 fama9 t7|O nome da oficina nova é uma homenagem. Um pouco torta, como a sua placa.|Desejar sorte|fama3 t2|Mandam clientes um para o outro. Os piores, claro.
eletrico@5|O silêncio|Metade da rua está trocando por carro elétrico. Não tem óleo, não tem vela, não tem barulho.|Preparar a equipe toda|cx-14 apelo10 q3|{a} pôs a mão no capô e disse: "ele está tímido".|Virar a casa dos carros que fazem barulho|fama8 apelo4|Vêm de longe. Há fila para ouvir um V8 ligar.
ponto@1|O terreno|O dono do terreno morreu, e os filhos querem vender. Vocês têm trinta dias.|Comprar|cx-70 renda12|Assinaram em cima de um capô. O aluguel acabou.|Negociar um aluguel mais longo|cx-12 t3|Dez anos, com firma reconhecida e uma mancha de graxa.
banco|A conta não fecha|O gerente do banco trouxe o carro e uma proposta. O carro está em ordem.|Pegar o empréstimo|cx18|Ele buscou o carro no mesmo dia. Pagou à vista, para dar exemplo.|Vender o que está parado|cx13 perda-2|Foi embora um motor que ninguém lembrava ter comprado.
jornal|A repórter e o defeito falso|Uma repórter levou o mesmo carro, sem defeito, a dez oficinas. A sua é a sétima.|Dizer que não há nada|fama12|Só três disseram. A foto de {c} saiu grande.|Procurar melhor|fama5 q2|{a} achou um defeito que ela não sabia que tinha. Ela agradeceu e mudou a matéria.
musico|A banda sem van|A van de uma banda morreu aqui. O show é hoje, em outra cidade, e só têm instrumentos para pagar.|Levar a banda no guincho|fama7 t5|Tocaram com o macacão da oficina. Agora é o figurino.|Fazer o show no pátio|cx5 fama8|A buzina de um caminhão entrou no tom. Gravaram assim.
crianca>crianca2:11|O carrinho de pedal|Um menino estacionou um carrinho de pedal no pátio e pediu orçamento. Sério.|Abrir uma ficha|fama5 t6|Freio, buzina e seguro. Pagou com quatro figurinhas, uma repetida.|Fazer uma revisão completa|t8 cx-1|Saiu com faixas de corrida. O pai pediu iguais.
<crianca2|A ficha número mil|Um rapaz trouxe o primeiro carro. Pediu que olhassem a ficha antiga dele. Existe.|Fazer pelo mesmo preço|fama8 t9|Trouxe as quatro figurinhas. A repetida também.|Pedir que aperte o último parafuso|t9 fama4|Apertou duas vezes. {a} aprovou com a cabeça.
vinte@18|A buzina das seis|Às seis em ponto, a rua inteira buzinou. Você saiu para reclamar.|Ficar na porta|t15 fama8|Era cada carro que passou por aqui e ainda anda. Não cabiam na rua.|Entrar e buzinar também|t14 fama8|A do guincho calou todas. O cachorro uivou no tom.
`
}));
