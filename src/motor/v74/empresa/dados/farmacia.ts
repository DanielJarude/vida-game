/** VIDA 74 · Farmácia: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('farmacia', {
lugares: `
balcao|Balcão|balcao remedios relogio +caixa +sino +balanca +placa
formulas|Fórmulas|bancada microscopio prateleirinha +balanca +remedios +lousa +quadro
sala|Salinha|maca arquivo diploma +poltrona +planta +relogio +espelho
estoque|Estoque|remedios caixas +geladeira +arquivo +estante +balanca
rua|Rua|fachada poste +bicicleta +banco +canteiro +moto
`,
papeis: ["balcão", "manipulação", "entregas"],
treino: "Ler receita de médico|Fórmulas|Aplicar injeção|Medir pressão|Genéricos|Primeiros socorros|Estoque|Cosméticos|Orientar idosos|Validade|Bebês|Guardar segredo",
obras: `
balcao|O balcão|baixo||Fazer uma parte baixa no balcão|4|As conversas ficaram mais sinceras sentadas.|fama5
balcao|O balcão|reservado|baixo|Fazer um cantinho para falar baixo|5|Descobriram que metade da cidade tem a mesma micose.|fama6 mov3
balcao|O balcão|sino||Pôr uma campainha para a noite|1|Na primeira noite, era um bêbado pedindo um remédio para a sogra. Dela mesmo.|mov2
balcao|As prateleiras|ordem||Arrumar por dor, e não por marca|3|"Cabeça, barriga, coração." O corredor do coração vive cheio.|mov4 fama2
balcao|As prateleiras|bebe|ordem|Montar um canto de recém-nascidos|7|Pais de primeira viagem passam mal ali. Há uma cadeira para eles.|mov5
balcao|As prateleiras|cheiro|ordem|Vender perfumes e sabonetes|6|Um senhor compra lavanda toda terça. Mora só. Perfuma a casa.|renda5 mov2
formulas|A bancada|balanca||Comprar uma balança de precisão|8|Pesou um cílio. Está anotado.|qual4
formulas|A bancada|potes|balanca|Usar vidros escuros com rótulo à mão|3|As pessoas devolvem os vidros. Com flores dentro.|fama4
formulas|A bancada|creme|balanca|Criar um creme da casa|7|Serve para as mãos. Juram que serve para tristeza.|renda7 fama2
formulas|O laboratório|coifa||Pôr ventilação no laboratório|9|O cheiro de cânfora deixou de decidir o almoço de todos.|qual3 t3
formulas|O laboratório|janela|coifa|Abrir um vidro para verem as fórmulas|5|Uma menina assiste todo dia. Já corrige.|fama5
sala|A salinha|porta||Fazer uma sala para injeções|6|Tem uma porta grossa e um pote de balas.|qual2 mov2
sala|A salinha|pressao|porta|Medir a pressão de graça|2|Formou-se um clube de hipertensos. São animados demais.|mov5 fama4
sala|A salinha|sofa|porta|Pôr um divã para quem desmaia|3|Quase sempre é o acompanhante.|fama3
sala|Os cadernos|ficha||Fazer uma ficha por cliente|2|Impediram duas misturas perigosas no primeiro mês.|qual5
sala|Os cadernos|aniv|ficha|Lembrar quem está sem remédio|3|"O senhor não veio na quinta." Ele tinha esquecido até o dia.|fama7 mov2
estoque|O frio|geladeira||Comprar uma geladeira só de remédios|7|Alguém tentou guardar o almoço. Só uma vez.|qual3
estoque|O frio|gerador|geladeira|Ter um gerador|13|No apagão, a farmácia era a única luz da rua. Vieram até sem doença.|qual2 fama5
estoque|As gavetas|gaveta||Mandar fazer gavetas de madeira|8|São cento e vinte. Uma delas ninguém consegue abrir.|perda-3 fama2
estoque|As gavetas|validade|gaveta|Um calendário de validades|1|Os que vencem primeiro ficam na frente. Como na vida.|perda-4
rua|A frente|cruz||Pôr a cruz iluminada|5|Marinheiros e namorados usam como referência.|mov3
rua|A frente|rampa|cruz|Fazer uma rampa|4|O primeiro a usar foi um menino de patinete. O segundo agradeceu.|fama5
rua|A frente|sombra|cruz|Um banco na sombra, para quem espera|2|Muita gente melhora ali.|fama4
rua|A entrega|bici||Entregar remédio em casa|4|Já tomaram {c} por alguém da família. Aceitou.|renda5 mov3
rua|A entrega|plantao|bici|Fazer plantão de madrugada|8|Às quatro da manhã, a cidade é feita de pais assustados.|mov4 fama6
rua|A entrega|interior|bici|Levar remédio aos sítios uma vez por mês|6|Voltam com ovos, cartas e uma lista de dores.|fama8 cx-1
`,
ano: {
balcao: ["Uma ideia no balcão", `
Traduzir as bulas para gente|"Pode dar sono" ficou "não discuta com a sogra depois".|fama6
Explicar por que o remédio é amargo|Uma criança propôs que os médicos provassem.|fama3
Fazer um dia só de perguntas|Oitenta e uma. Doze eram sobre amor.|fama5
Trocar cigarros por balas de hortelã|Encheram uma caixa. {b} contou: eram três mil cigarros.|fama6
Montar uma caixinha de viagem|"Enjoo, febre, saudade." Para saudade, um cartão-postal.|cx5 mov1
Vender só o que a pessoa precisa|Um homem saiu com menos da metade e contou para a cidade inteira.|fama7 cx-1
Atender um grupo de surdos com desenhos|O desenho de "tomar com água" virou cartaz.|fama6
Dar uma flor com cada antibiótico|Terminaram os sete dias. Era a ideia.|fama4 qual1
Fazer a semana da tosse|O concurso não era a sério. Houve um campeão.|fama3 cx2
Guardar óculos esquecidos|São dezoito. Emprestam para ler bula.|fama4
Separar os comprimidos da semana para os avós|Uma caixinha por dia. O domingo leva uma bala.|fama7 mov2
Falar a verdade sobre um tônico famoso|O vendedor chorou. O tônico era caldo de cana.|qual2 fama3
Ouvir quem vem só para conversar|{a} já sabe quando a dor é nas costas e quando é na casa.|fama6
Fazer um painel com chás que funcionam|São quatro. Tinham trazido noventa.|qual2 fama2
Atender de fantasia no dia das crianças|A injeção foi dada por um urso. Ninguém chorou, menos o urso.|fama5
Pesar os bebês do bairro aos sábados|Todos ganharam peso. As mães, sono atrasado.|mov4 fama3
`],
formulas: ["Uma experiência nas fórmulas", `
Fazer xarope com gosto de fruta|Duas crianças fingiram tosse.|mov4 cx1
Refazer uma receita de cem anos atrás|Levava rosas e uma quantidade alarmante de vinho.|fama4
Criar um repelente|Funciona em mosquito e em vendedor.|cx5 mov1
Fazer pomada para as mãos dos pedreiros|A obra inteira cheira a camomila.|fama6 cx1
Acertar uma fórmula que ninguém acertava|Foram onze tentativas. O menino voltou a dormir a noite toda.|fama8 qual2
Perfumar o álcool|A clínica ao lado encomendou vinte litros.|cx4
Ensinar química com bolhas de sabão|Trinta crianças e um chão muito limpo.|fama5
Fazer uma pasta de dente de menta de verdade|Um cliente espirrou de frescor.|mov2 fama1
Testar o creme na própria equipe|{b} está com as mãos de quinze anos e a cara de sempre.|qual2 t2
Trocar corante por beterraba|O rosa ficou mais honesto.|qual2 fama2
Fazer um sabonete para bebês|Cheira a nada. Demorou meses para chegar a nada.|cx4 qual2
Pesar tudo duas vezes por um mês|Acharam um erro de um grão. Um.|qual4
Ajudar o veterinário com uma dose pequena|O paciente era um canário. Cantou na quinta.|fama5
Fazer velas contra insônia|Dormiram. Duas apagaram a vela antes.|cx3 fama1
Escrever à mão cada rótulo|"Para a dona Zilda, com calma." Ela guardou todos.|fama5
Convidar um professor para revisar as fórmulas|Mudou uma vírgula. A vírgula era importante.|qual4 cx-1
`],
sala: ["Na salinha", `
Vacinar a rua inteira num sábado|Trezentas picadas e um desmaio, do repórter.|fama8 cx-1
Ensinar a medir febre com a mão|As avós riram e deram a aula.|fama4
Fazer um curso de primeiros socorros|Em maio, um aluno salvou o professor de violão.|fama8
Medir a pressão antes e depois de um jogo|Proibiram um torcedor de ver a final sem companhia.|fama4 mov1
Ouvir corações com as crianças|"O meu fala mais rápido porque tem pressa."|fama5
Furar orelhas sem choro|Funcionou com as meninas. Os pais precisaram de água.|cx4
Fazer uma tarde para os cuidadores|Vieram os que nunca vêm: os que levam os outros.|fama7
Oferecer escalda-pés aos carteiros|Dois dormiram. As cartas atrasaram, felizes.|fama5
Tirar farpas de graça|Uma era de um navio, segundo o dono.|fama3
Montar uma cadeira de escutar|Quem senta fala; quem está em pé, cala. Vive ocupada.|fama6
Receber um médico às quintas|A fila chegou cedo e trouxe bolo.|mov5 fama3
Dar aula de dormir|"Primeiro, deite." O resto foi mais difícil.|fama3
Fazer um dia dos diabéticos|Provaram nove sobremesas sem açúcar. Uma era boa.|fama5 mov2
Ensinar as crianças a escovar os dentes|Escovaram também um cachorro. Bem.|fama4
Receber gestantes para uma conversa|Entraram oito e já saíram amigas. Nasceram seis no mesmo mês.|mov4 fama4
Fazer curativos com desenho|Um estivador pediu o de borboleta.|fama4
`],
estoque: ["Atrás das prateleiras", `
Trocar de distribuidor e comparar|O antigo mandou uma cesta. O preço também amoleceu.|cx5
Achar o remédio que ninguém tem|Estava a quatro cidades. {c} foi e voltou no mesmo dia.|fama8 cx-1
Doar o que vence daqui a três meses|O posto mandou uma carta assinada pela fila.|fama6 perda-2
Contar comprimido por comprimido|Um a mais. Procuram até hoje de quem é.|perda-2 qual1
Comprar em grupo com outras farmácias|Sentaram cinco concorrentes na mesma mesa. Dividiram o preço e a sobremesa.|cx6
Abrir a gaveta que não abre|Dentro, uma receita de amor, sem assinatura, com dosagem.|fama4 t3
Guardar soro para a estiagem|Usaram tudo. Faltou para ninguém.|fama6
Fazer um inventário com música|Terminaram no refrão.|t3 perda-1
Comprar menos e mais vezes|Sobrou espaço para uma cadeira. {a} ocupou.|perda-3
Trazer um remédio novo e estudar antes|A equipe leu quarenta páginas. O cliente fez duas perguntas; sabiam as duas.|qual4
Aceitar devolução de embalagens|Têm uma parede de vidrinhos. A luz da tarde passa neles.|fama3
Separar o que parece igual e não é|Dois nomes quase gêmeos ficaram em paredes opostas.|qual4
Visitar o laboratório de onde vem tudo|Usaram touca, máscara e uma humildade enorme.|qual2 t2
Montar maletas de emergência para as escolas|Uma foi usada na primeira semana. Joelho.|fama6 cx1
Etiquetar em letra grande|Um senhor leu sem óculos e quase dançou.|fama5
Fazer uma feira do que está parado|Venderam onze bolsas de água quente em pleno verão.|cx4
`],
rua: ["A farmácia na rua", `
Fazer a caminhada das seis da manhã|Começaram em quatro. Hoje param o trânsito.|fama6 mov2
Levar filtro solar à praia|As crianças ficaram brancas como fantasmas e muito satisfeitas.|cx3 fama3
Falar na rádio sobre remédio errado|Uma ouvinte desligou o fogão e jogou fora o chá.|fama6
Cuidar dos pés dos romeiros|Trezentos pés. Um deles tinha andado nove dias.|fama8 cx-1
Montar uma barraca de saúde na festa|Atenderam bolhas, soluços e uma paixão não correspondida.|fama5
Recolher remédio velho das casas|Encheram um carro. Havia pílulas da guerra.|fama6
Distribuir água no dia mais quente|O termômetro da porta desistiu às duas.|fama5
Visitar quem saiu do hospital|{b} levou os remédios e lavou a louça.|fama7
Ensinar os taxistas a socorrer|Um já fez dois partos. Cobra tarifa normal.|fama6
Fazer uma feira de óculos usados|Uma senhora viu o rosto do marido depois de anos. Gostou.|fama8
Trocar vitrine com a livraria|Os livros ficaram com cheiro de eucalipto.|mov2 fama3
Plantar um canteiro de ervas|A placa diz para que serve cada uma. A arruda não quis comentar.|fama4 qual1
Correr atrás do circo que passou mal|Era a lona nova. Ninguém respirava. Agora entram de graça para sempre.|fama5
Patrocinar o time dos veteranos|O maior gasto é com pomada.|fama4 cx-1
Pintar uma amarelinha até a porta|Os adultos pulam quando acham que ninguém vê.|fama4 mov1
Fazer uma noite de portas abertas para os insones|Conversaram até as três. Foram dormir de cansaço.|fama5 mov2
`]
},
tarefas: `
Pedir que {n} decifre a pior receita do ano|O médico confirmou por telefone: também não sabia.|fama4 qual1
Pedir que {n} ligue para os clientes que sumiram|Dois tinham sarado. Um precisava muito daquela ligação.|fama6 mov1
Pedir que {n} organize os xaropes|Por cor, depois por gosto, depois por arrependimento.|mov2
Pedir que {n} fique com o plantão do feriado|Atendeu um noivo com soluço. Resolveu com um susto.|fama4 cx2 eu-2
Pedir que {n} ensine a aplicar injeção|Treinaram em laranjas. As laranjas não sentiram nada.|t3 hab2
Pedir que {n} vigie as misturas perigosas|Barrou uma. Ninguém soube. {n} dormiu mal e orgulhosamente.|qual5
Pedir que {n} faça a vitrine do inverno|Um boneco de algodão, espirrando.|mov3
Pedir que {n} negocie com o laboratório|Baixou o preço de um remédio que muita gente toma.|cx3 fama3
Pedir que {n} leve o remédio de quem não anda|Levou o remédio e trouxe uma história de navio.|fama5
Pedir que {n} acalme o pai de primeira viagem|O bebê estava ótimo. O pai, menos.|fama5
Pedir que {n} revise as fichas|Achou três alergias iguais. São primos e não sabiam.|qual3 fama1
Pedir que {n} fale com o médico teimoso|O médico ouviu, resmungou e mudou a dose.|qual4
Pedir que {n} prove o xarope novo|Fez a cara. Mudaram a receita pela cara.|qual2
Pedir que {n} monte a caixa de primeiros socorros|Pôs um chocolate. "Nunca se sabe."|fama3 t2
Pedir que {n} visite a escola|Quarenta e duas crianças agora lavam as mãos cantando.|fama5
Pedir que {n} descubra o que falta no bairro|Faltava onde comprar fralda aos domingos.|mov4
Pedir que {n} arrume o laboratório|Achou a tampa de um frasco perdido em outra década.|qual2 perda-1
Pedir que {n} atenda a cliente que discute bulas|Ela leu mais que todos aqui. Viraram colegas.|fama3 hab2
Pedir que {n} faça o creme em dobro|Fez em triplo. Vendeu em metade do tempo.|cx5
Pedir que {n} fique ao lado de quem recebeu notícia ruim|Ficou. Não disse quase nada. Era isso.|fama7
`,
personas: `
Lê letra de médico como quem lê jornal|Decifrou um bilhete de amor que três pessoas tinham lido como receita.|Desconfia de quem diz "é só uma gripe".|Tem os remédios da vizinhança na cabeça, com horários.|Quer estudar mais, à noite.|Pagar o curso|6|hab14 qual3 eu16|Formou-se numa terça. Na quarta, estava no balcão, explicando melhor a mesma coisa.
Faz creme como quem faz doce|Mexe sempre para o mesmo lado. Diz que o creme percebe.|Inventou um cheiro de chuva. Está num vidro sem rótulo.|Tem as mãos mais macias da rua. É a melhor propaganda.|Quer lançar um perfume com o cheiro de chuva.|Fazer cem vidros|7|mov4 fama8 eu22|Uma cliente abriu o vidro, fechou os olhos e disse o nome de uma cidade.
Aplica injeção sem que percebam|"Já foi." Ninguém acredita, e olham o braço.|Conta de trás para a frente e fura no quatro.|Tem medo de agulha. Só da dos outros nela.|Quer ir às casas de quem não consegue vir.|Dar as tardes de quarta|2|fama9 eu20|Tem as chaves de cinco casas. Em uma, chega antes do café.
Pedala com remédio e pressa|Conhece todos os cachorros pelo nome e pelo dente.|Já chegou antes do telefone desligar.|Leva os recados de um casal que não se fala há um mês. Está dando certo.|Quer uma capa de chuva que funcione.|Comprar uma capa boa e outra bicicleta|4|mov3 eu26|Na primeira chuva, entregou tudo seco, cantando. Entregou até o que não era para aquele dia.
Escuta mais do que fala|As pessoas contam o que têm e, depois, o que têm de verdade.|Sabe a diferença entre insônia e saudade pelo horário em que entram.|Vai ao enterro dos clientes. Senta no fundo.|Quer uma tarde por semana para os viúvos.|Ceder a salinha às quintas|1|fama8 eu22|Começou com três e silêncio. Agora jogam cartas, e trapaceiam.
Confere três vezes e ri na quarta|Anota a temperatura da geladeira como quem escreve diário.|Achou um erro do laboratório, da fábrica inteira. Agradeceram por carta.|Dança enquanto conta comprimidos. A conta sai certa.|Quer um arquivo decente, com chave.|Mandar fazer o arquivo|5|qual5 perda-2 eu18|As fichas dormem trancadas. {n} fica com a chave num cordão, junto com um dente de leite, sem explicar.
`,
papo: `
Disse que a doença mais comum da cidade é não ter com quem falar.
Contou que um homem compra algodão todo mês e não diz para quê. Tem hipóteses.
Perguntou se você toma os seus remédios. Olhou nos seus olhos. Esperou.
Acha que os rótulos deviam ter o nome de quem fez.
Lembrou de uma noite de tempestade em que atenderam à luz de vela, e ninguém tomou o errado.
Tem uma lista de palavras bonitas de bula. "Drágea" é a primeira.
`,
sit: `
troca_f|O vidro trocado|{b} percebeu, às dez da noite, que dois vidros saíram trocados.|Ir de casa em casa até achar|qual4 fama6|Chegaram na segunda casa com a colher no ar. Ninguém dormiu, mas ninguém tomou.|Pôr a rádio para avisar|fama4 qual2|O locutor leu o nome dos remédios como quem lê gols. Os dois ligaram em cinco minutos.
epidemia|A gripe da semana|Metade da cidade está de cama. A fila dá a volta, e o xarope acaba às onze.|Fazer xarope a noite toda|cx6 fama6 t-1|Quatrocentos vidros e uma equipe que cheira a hortelã até hoje.|Limitar um por casa|fama4|Dividiram as colheradas. As crianças, com régua.
menino_f|Doze anos e uma receita|Um menino veio buscar o remédio da mãe. Contou as moedas duas vezes. Faltam muitas.|Entregar e dizer que estava em promoção|fama7 cx-1|Ele perguntou até quando ia a promoção. "Enquanto precisar."|Levar o remédio e ver a mãe|fama6 t2|Ela precisava de mais que o remédio. {a} organizou três vizinhas.
falso|O remédio barato demais|Um vendedor oferece uma marca conhecida pela metade do preço. A caixa é perfeita. O cheiro, não.|Denunciar|fama7 cx-1|Era giz. Prenderam onze pessoas. O giz foi doado à escola.|Só não comprar|qual1|Compraram do outro lado da rua. Uma semana depois, vocês estavam ajudando os clientes de lá.
rede_f|A farmácia de vidro|Abriu uma grande em frente. Aberta dia e noite, com luz de hospital e desconto.|Fazer o que ela não faz: conversar|fama7 mov1|Compram lá o que é barato e aqui o que importa.|Entrar na guerra de preço|cx-8 mov5|Dois meses vendendo aspirina a preço de bala. Eles cansaram primeiro.
velho_doutor>velho_doutor2:3|O médico que se engana|O doutor mais querido da cidade anda errando as doses. Tem oitenta anos e treme.|Ligar para ele a cada erro, com jeito|qual4 fama3|Ele agradece sempre. Na quinta vez, disse: "então é você que me segura".|Falar com a família|t2 fama2|Fechou o consultório com uma festa. Dançou com todas as pacientes.
<velho_doutor2|A maleta|O velho doutor mandou a maleta de couro para vocês, com um bilhete: "ela conhece o caminho".|Usar nas entregas|fama7 t4|Abrem portas para ela. As pessoas mais velhas encostam a mão no couro.|Pôr na vitrine|fama6|Há quem entre só para contar o que saiu dali.
noite_f|Três da manhã|Batem na porta. Um pai, um bebê roxo de chorar, uma chuva.|Abrir e ficar com eles|fama8 t2|Era cólica. O pai dormiu no banco, o bebê no colo de {a}.|Mandar ao hospital com alguém junto|fama6|{c} foi segurando o guarda-chuva por dentro do táxi.
fiscal_f|A gaveta trancada|A fiscal quer ver a gaveta que não abre. A gaveta não abre.|Chamar o marceneiro na frente dela|qual2 fama3|Estava vazia, com cheiro de jasmim. A fiscal escreveu isso no relatório.|Jurar que não há nada|cx-1|Ela acreditou, multou por precaução e pediu um sabonete.
dor|A dor inventada|Um rapaz aparece toda semana com uma dor diferente. Sempre quando {b} está.|Avisar {b}|t6|Tomaram um sorvete. A dor mudou de lugar: agora é de barriga, de nervoso.|Vender vitamina e esperar|cx1 fama2|Na nona semana, trouxe flores e disse: "não dói nada".
curandeira|A mulher das ervas|Uma benzedeira do bairro manda gente para vocês, e vocês, sem querer, para ela.|Convidar para conversar|qual3 fama5|Ela conhece plantas que não estão nos livros. E sabe quais não prestam.|Alertar os clientes|fama-2 qual1|Ela alertou os dela também. Ficaram quites e curiosos.
preco_f|O reajuste|O remédio do coração dobrou de preço. São cinquenta clientes.|Vender sem lucro|fama8 cx-5|Uma das cinquenta tricotou um coração para cada um da equipe.|Procurar outro que faça o mesmo|qual4 fama4|{a} achou, estudou, convenceu os médicos. Custa um terço.
roubo_f|O cadeado quebrado|Arrombaram de noite e levaram só uma coisa: insulina.|Avisar a polícia e deixar um bilhete na porta|fama7|"Da próxima vez, bata." Bateu. Era para o irmão.|Trocar as trancas|cx-4 qual1|As trancas são ótimas. {b} deixa uma caixa separada, por via das dúvidas.
bula|A bula errada|{b} achou um erro na bula de um remédio de grande fábrica.|Escrever para eles|fama6 qual2|Responderam em três linhas e uma caixa de canetas. A bula mudou no país todo.|Corrigir à mão em cada caixa|fama4 t2|Oitocentas caixas, uma caneta, uma letra linda.
viciado|O frequentador da noite|Um homem compra xarope demais. Educado, magro, sempre com a mesma desculpa.|Dizer não e oferecer ajuda|fama7|Foi embora bravo. Voltou em maio, com oito quilos a mais e um bolo.|Parar de vender a todos sem receita|qual3 fama-1|Reclamaram muito. Um agradeceu pelo olhar.
parto_f|O nome do bebê|Um casal quer pôr no filho o nome do remédio que o salvou. É um nome horrível.|Convencer do segundo nome|fama6 t2|Chama-se Pedro. O segundo nome só a farmácia sabe.|Assinar como testemunhas|fama5|Tem sete anos hoje. Vende limonada na sua porta com o nome inteiro.
aprendiz_f@2|A menina do vidro|A menina que assiste às fórmulas pelo vidro já tem idade para entrar.|Deixar pesar o primeiro pó|fama6 t5|Prendeu a respiração. Acertou no grão.|Dar um livro de química|fama5|Leu em quatro dias. Voltou com um erro achado na página 90.
cheia_f|A água no estoque|O rio subiu. Há dois palmos de água e quarenta caixas flutuando.|Salvar os remédios primeiro|cx-5 qual2|Fizeram uma corrente de gente. No fim da corrente estava um desconhecido, de terno.|Abrir de barco para atender|fama9 cx-4|{c} remando, {a} com a lista. Atenderam trinta janelas.
receita_amor|A receita da gaveta|Um senhor pergunta se ainda têm uma gaveta de madeira, a do canto. Pôs um papel ali há cinquenta anos.|Abrir com ele|fama8|Era para a moça do balcão da época. Casou com outra. Riu. Dobrou de novo.|Deixar o papel e a gaveta com ele|fama7 cx-1|Levou a gaveta inteira debaixo do braço, como um pão.
premio_f@3|O prêmio do creme|O creme da casa ganhou um concurso. Uma fábrica quer comprar a fórmula.|Vender|cx20 fama-2|Aparece em revistas. Dizem que não é a mesma coisa. Não é.|Fazer aqui, e só aqui|renda7 fama4|Vem gente com mala pequena, para levar.
idoso_f@1|Os comprimidos no bolso|Um cliente de noventa anos esconde os comprimidos no bolso. Diz à filha que tomou.|Perguntar a ele por quê|fama6|"Fico tonto e perco o jogo." Mudaram o horário. Ganha no dominó.|Contar à filha|fama3 t-1|Brigaram. Fizeram as pazes no balcão, com {a} no meio.
formatura_f@5|Uma turma de jalecos|A faculdade pede para mandar estudantes aprenderem aqui.|Receber dois por ano|t4 qual3 mov1|Chegam sabendo tudo. Saem sabendo escutar.|Dar uma aula lá|fama6|{b} falou de gavetas, de medo e de letra feia. Ficaram depois da hora.
gemeos_f|Os gêmeos e a febre|Dois irmãos idênticos. Um tem febre, o outro toma o remédio.|Pintar a unha de um|fama5|Azul é o doente. No dia seguinte, os dois estavam de azul.|Dar um termômetro a cada um|fama4 cx-1|Um deles estava com febre de mentira, de solidariedade.
aniversario_f@6|A primeira ficha|{a} achou a primeira ficha que vocês fizeram. A cliente ainda vem.|Fazer um chá com ela|fama6 t4|Contou o que tinha naquele dia. Não estava na ficha. Agora está.|Emoldurar|t3 fama3|Ela leu na parede: "tosse e pressa". Continua com as duas.
sono_f@4|Quem cuida de quem|{b} anda sem cor, come em pé e diz que é a luz.|Mandar ao médico, com hora marcada|t8 cx-1|Era anemia. Tomou o remédio daqui, pagou, e pediu desconto.|Dar uma semana|t6|Dormiu quatro dias. No quinto, ligou para saber das fichas.
patente@7|O laboratório bate à porta|Um laboratório grande quer comprar a farmácia inteira e pôr o nome dele na cruz.|Recusar|fama6 t6|Um cliente soube e trouxe um cadeado de presente. Simbólico.|Vender só o ponto do depósito|cx18 perda1|Sobrou aperto e dinheiro. Do aperto, nasceu uma escada.
`
}));
