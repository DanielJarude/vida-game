/** VIDA 71 · a fiscalização de uma empresa, do primeiro papel estranho ao fim. Sem prazo nem lei na tela: cada país tem os seus. */
import { A71 as A, embaralha71, P71 as P, type Pacote71 } from './tipos';

const ARCOS = [
  A('fi_padaria', 'A padaria que não vende pão', 'a padaria sem pão', 'Uma padaria declara que quase não vende. Compra farinha para um bairro inteiro.', [
    P('Farinha demais', 'São duzentos sacos por mês. No papel, saíram trinta pães por dia.', [
      ['Comprar pão lá, cedo, sem dizer quem é', 2, 1, 'Havia fila e nenhum recibo. O pão era excelente, o que complicou tudo.', undefined, undefined, 'fila'],
      ['Pedir as notas do moinho', 2, 0.8, 'O moinho anota tudo, até o humor do motorista.', 'O moinho mandou as notas de outro cliente.', undefined, 'moinho'],
      ['Chamar {a} para explicar', 1, 1, '{a} disse que a farinha estraga muito.']]),
    P('Dentro da padaria', '{a} mostra os livros, limpos demais. A pessoa do caixa olha para uma gaveta e desvia o olhar.', [
      ['Pedir para ver a gaveta', 3, 0.75, 'Havia um segundo livro, com manchas de manteiga e números de verdade.', 'Na gaveta havia fermento.', { e: 2 }, 'livro'],
      ['Contar as fornadas de um dia inteiro', 2, 1, 'Onze fornadas. Você saiu com farinha na testa.', undefined, { e: 3 }],
      ['Conferir só os livros limpos', 0, 1, 'Batem perfeitamente. Uns com os outros.']]),
    P('O que cobrar', '{a} admite uma parte e pergunta quanto falta para fechar as portas. São nove empregados.', [
      ['Cobrar tudo e explicar como parcelar', 3, 0.85, '{a} leu cada linha e assinou o parcelamento.', '{a} contratou um advogado com pasta de couro.', undefined, 'parcela'],
      ['Cobrar só o que está provado', 2, 1, 'Menos do que era, mais do que {a} esperava.'],
      ['Aceitar a conversa da farinha estragada', 0, 1, 'Estragam-se duzentos sacos por mês, diz agora um papel oficial.']])
  ], [
    [6, 'Tudo cobrado, nada fechado. {a} dá recibo até do pão de cortesia.', { b: 9, f: 4 }],
    [3, 'A padaria pagou uma parte e aprendeu a palavra "recibo".', { b: 6 }],
    [0, 'O caso foi arquivado. A fila continua, e o cheiro também.', { b: 0 }]]),
  A('fi_fantasma', 'A empresa que mora num terreno baldio', 'a empresa do terreno', 'Uma empresa vende para meia cidade. No endereço dela há mato, uma cabra e um sofá.', [
    P('O sofá', 'Quinze empresas compraram dela no ano passado. Ninguém nunca viu um caminhão chegar.', [
      ['Conversar com o vizinho do terreno', 2, 0.8, 'Todo mês, {b} vem buscar as cartas e dá capim à cabra.', 'O vizinho só fala da cabra.', undefined, 'cartas'],
      ['Seguir o dinheiro dos quinze compradores', 3, 0.6, 'O dinheiro dá uma volta e chega a três das quinze.', 'Dá tantas voltas que você enjoou.', { e: 3 }, 'volta'],
      ['Mandar uma carta e esperar', 1, 1, 'A carta voltou assinada. A cabra não assina.']]),
    P('{b} abre a porta', '{b} emprestou o nome por um salário e nunca soube de empresa nenhuma. Tem medo e um filho pequeno.', [
      ['Ouvir {b} com calma, com tudo por escrito', 3, 0.85, '{b} guardou os bilhetes de quem mandava. Todos.', '{b} travou na segunda pergunta.', undefined, 'bilhetes'],
      ['Avisar o que pode acontecer se mentir', 2, 0.55, '{b} contou tudo de uma vez, sem respirar.', '{b} pediu para ir ao banheiro e não voltou.', { e: 2 }],
      ['Culpar {b}, que assinou', 0, 1, 'O nome no papel é o {b:dele|dela}. Só o nome.', undefined, { f: -5 }, 'laranja']]),
    P('Quem mandava', '[bilhetes?Os bilhetes têm a letra de {a}.|Falta ligar tudo a uma pessoa: {a}.] {a} recebe você com café e um sorriso de gente importante.', [
      ['Pôr os papéis na mesa em silêncio', 3, 0.75, '{a} leu o terceiro e pediu o telefone do advogado.', '{a} leu e elogiou a sua letra.'],
      ['Passar o caso à polícia e à promotoria', 2, 1, 'Virou um processo com muitas páginas. Uma delas é sua.'],
      ['Cobrar das quinze empresas', 2, 0.65, 'Doze pagaram para não aparecer.', 'As quinze disseram que acreditavam na cabra.']])
  ], [
    ['laranja', 'O caso fechou com o nome de {b}. {a} abriu outra empresa, em outro terreno.', { b: 1, f: -5 }],
    [7, '{a} respondeu por tudo, e {b} foi {b:ouvido|ouvida} como testemunha. O terreno virou horta. A cabra aprovou.', { b: 11, f: 5 }],
    [4, 'Metade do dinheiro voltou. A empresa do terreno acabou.', { b: 7 }],
    [0, 'O papel sumiu entre duas repartições. O sofá também.', { b: -1, f: -2 }]], { quando: q => q.ano >= 1935 }),
  A('fi_grande', 'A empresa que manda na cidade', 'a grande empresa', 'A maior empresa da cidade paga menos imposto que a sorveteria da praça. Está tudo nos papéis, com carimbo.', [
    P('Quarenta caixas', 'Você pediu os documentos. Chegaram quarenta caixas, fora de ordem, e um bilhete gentil.', [
      ['Abrir as quarenta', 3, 0.8, 'Na trinta e sete, uma pasta foi posta por engano. Ou por alguém.', 'Na vinte, você esqueceu o que procurava.', { e: 5 }, 'pasta'],
      ['Procurar primeiro o que falta', 2, 1, 'Faltam os meses de junho. De todos os anos.', undefined, { e: 1 }, 'junho'],
      ['Pedir ajuda à equipe', 2, 0.7, 'Quatro pessoas, dez caixas cada uma, um fim de semana.', 'Deram a você {n}, que tem alergia a papel.']]),
    P('Um telefonema para o seu chefe', 'Alguém importante ligou perguntando se o trabalho "ainda demora". {c} repete a pergunta sem olhar para você.', [
      ['Pedir que {c} pergunte por escrito', 3, 0.75, '{c} pensou, sorriu e não perguntou mais.', '{c} escreveu. Com cópia.', { e: 3 }, 'escrito'],
      ['Dizer uma data e cumprir', 2, 1, 'Trabalhar com data assusta mais que trabalhar com raiva.'],
      ['Reduzir o tamanho do caso', 0, 1, 'Trinta caixas voltaram fechadas.', undefined, { c: 5 }, 'reduziu']]),
    P('A reunião com onze advogados', 'São onze do lado de lá. {a}, que manda na empresa, propõe pagar uma parte para acabar hoje.', [
      ['Mostrar [pasta?a pasta da caixa 37|os meses de junho]', 3, 0.7, 'Os advogados pediram um intervalo de quarenta minutos.', 'Um advogado provou que junho é complicado.'],
      ['Manter o valor inteiro e seguir o caminho longo', 3, 0.55, 'Levou anos. Confirmaram cada linha.', 'Levou anos. Mudaram duas linhas.', { e: 3 }],
      ['Aceitar a parte', 1, 1, 'Foi rápido, e {a} pagou o café.']])
  ], [
    ['reduziu', 'A empresa pagou o equivalente a uma sorveteria. {c} ficou {c:aliviado|aliviada}.', { b: 1, f: -3 }],
    [7, 'A empresa pagou tudo. Com o dinheiro, a cidade asfaltou a rua da sorveteria, e ninguém sabe que foi você.', { b: 12, f: 6 }],
    [4, 'Pagou boa parte e aprendeu a mandar as caixas em ordem.', { b: 7, f: 2 }],
    [0, 'Os onze advogados ganharam. Um deles mandou um cartão educado.', { b: 0, f: -3 }]], { peso: 2 }),
  A('fi_vizinho', 'Uma denúncia sem assinatura', 'a carta anônima', 'Chegou uma carta anônima com letra caprichada: a oficina de {a} "não paga nada e ainda canta alto".', [
    P('Quem escreveu', 'A carta erra o nome da rua e acerta o horário em que {a} canta. É de alguém muito próximo.', [
      ['Conferir a oficina como qualquer outra', 2, 1, '{a} paga tudo, com uma semana de atraso e um bolero.', undefined, undefined, 'limpo'],
      ['Procurar {b}, que mora em frente', 1, 0.6, '{b} serviu café e disse que não escreve cartas. Havia papel igual na mesa.', '{b} fechou a cortina.', undefined, 'papel'],
      ['Arquivar a carta', 0, 1, 'Chegou outra na semana seguinte, com menos erros.']]),
    P('A sétima carta', '[limpo?A oficina está em dia.|Você ainda não sabe se a oficina está em dia.] As cartas continuam. A última reclama só da música.', [
      ['Responder à carta, no mural da rua', 2, 0.7, '"A oficina está em ordem. Canto não é assunto nosso." A rua inteira leu.', 'Responderam no mural também, com caneta mais grossa.'],
      ['Fazer {a} e {b} conversarem', 3, 0.6, '{a} passou a cantar só até as oito. {b} pediu um bolero de vez em quando.', 'Conversaram alto, até as oito.'],
      ['Pedir que {a} conserte um papel atrasado', 1, 1, 'Era um papel pequeno. {a} fez cantando.']])
  ], [
    [4, 'As cartas pararam. Meses depois veio uma, assinada: era um elogio.', { b: 7, f: 5 }],
    [2, 'O caso fechou com um papel em dia e um horário para cantar.', { b: 5 }],
    [0, 'As cartas têm hoje uma pasta própria. {n} lê em voz alta às sextas.', { b: 1, f: 2 }]]),
  A('fi_colega', 'O carimbo de {p}', 'o carimbo do colega', 'Três empresas com problemas foram aprovadas no mesmo mês. O carimbo é de {p}, que senta ao seu lado.', [
    P('Três carimbos', '{p} trabalha com você há anos e sabe como você toma café. Pode ser erro. Pode ser outra coisa.', [
      ['Refazer as três contas em silêncio', 2, 1, 'Duas são engano. A terceira não tem explicação fácil.', undefined, { e: 3 }, 'contas'],
      ['Perguntar a {p}', 2, 0.6, '{p} ficou branc{p:o|a}: assinou sem ler, na semana em que a mãe foi internada.', '{p} riu e mudou de assunto.', { c: -2 }, 'mae'],
      ['Levar a {c} na hora', 1, 1, '{c} agradeceu e pediu para você não comentar.', undefined, undefined, 'levou']]),
    P('A terceira empresa', '[mae?{p} se ofereceu para refazer tudo.|{p} evita os seus olhos.] A terceira empresa pertence a um conhecido de {c}.', [
      ['Escrever um relatório com as três e assinar', 3, 0.7, 'O relatório passou por seis mesas e chegou inteiro à sétima.', 'O relatório parou na segunda mesa.', { e: 4 }, 'relatorio'],
      ['Propor que outra equipe reveja o mês', 3, 0.75, 'A outra equipe achou o mesmo, e ninguém apontou ninguém.', 'A outra equipe é prima da primeira.'],
      ['Corrigir as três e não falar mais nisso', 1, 1, 'Pagaram. {p} deixou um bombom na sua mesa.']])
  ], [
    [5, 'Tudo refeito às claras. {p} passou a ler antes de carimbar, e a equipe inteira também.', { b: 9, c: 2, f: 3 }],
    [3, 'As três empresas pagaram. No café, ficou um assunto que ninguém toca.', { b: 6, c: -2 }],
    [0, 'O carimbo mudou de mesa. As perguntas, não.', { b: 1, c: -4 }]]),
  A('fi_volta', '{a} pede para falar com você', 'a visita à repartição', '{a} você conhece bem: {antes}. Apareceu na repartição sem ninguém chamar, com uma pasta e uma dúvida.', [
    P('A dúvida', '{a} descobriu que o próprio sócio esconde vendas. Se contar, a multa cai também sobre {a}.', [
      ['Explicar o que muda para quem conta antes', 3, 0.85, '{a} fez uma lista de tudo no verso da pasta.', '{a} pediu uma semana e levou três.', undefined, 'lista'],
      ['Pedir a pasta ali mesmo', 2, 0.55, '{a} entregou, com as duas mãos.', '{a} segurou a pasta contra o peito.'],
      ['Mandar procurar um advogado primeiro', 1, 1, '{a} voltou com um, muito novo e muito sério.']]),
    P('O sócio', '{b}, que divide a empresa com {a}, nega tudo e acusa {a} de querer a empresa.', [
      ['Conferir os dois lados com o mesmo rigor', 3, 0.8, 'As vendas escondidas estavam só na metade de {b}.', 'As duas metades se confundem desde a fundação.', { e: 2 }],
      ['Acreditar em {a}', 1, 0.6, 'Era verdade.', 'Era verdade, faltando um pedaço.'],
      ['Sugerir que resolvam entre eles', 0, 1, 'Resolveram aos gritos, com a porta aberta.']])
  ], [
    [5, '{a} ficou com a empresa e com as contas em dia. Mandou pintar na parede: "Aqui se dá recibo".', { b: 9, f: 4 }],
    [3, 'A empresa pagou, os dois se separaram, e o recibo é da época em que se falavam.', { b: 6 }],
    [0, 'Os dois venderam a empresa a um terceiro, que também não dá recibo.', { b: 0 }]], { volta: 'bem' }),
  A('fi_porto', 'O contêiner de bonecas', 'as bonecas do porto', 'Chegaram onze mil bonecas ao porto. Pesam o dobro do que bonecas pesam.', [
    P('Uma boneca na balança', '{a}, que cuida do depósito, jura que a boneca é "de qualidade".', [
      ['Abrir uma', 3, 0.8, 'Dentro havia peças de relógio, embrulhadas uma a uma.', 'Dentro havia areia. Boneca de qualidade.', undefined, 'relogio'],
      ['Comparar com a carga do ano passado', 2, 1, 'No ano passado as bonecas eram leves e custavam o mesmo.', undefined, undefined, 'peso'],
      ['Liberar metade e segurar metade', 1, 1, 'A metade liberada sumiu em duas horas.']]),
    P('Quem vem buscar', 'O dono da carga some. {b}, que é despachante, aparece todo dia e pergunta como vai a sua saúde.', [
      ['Seguir os papéis de {b} até o começo', 3, 0.7, 'São cinco cargas em cinco nomes, todas com a mesma caneta verde.', '{b} tem papel para tudo, inclusive para a caneta.', { e: 2 }],
      ['Avisar que a carga fica até o dono vir', 2, 0.75, 'O dono veio. Era {b}, de gravata.', 'Ninguém veio, e o depósito cobra por dia.'],
      ['Leiloar as bonecas', 1, 1, 'Foram para creches, sem os relógios.', undefined, { f: 3 }]])
  ], [
    [5, 'As cinco cargas foram achadas. No porto, a balança de bonecas ganhou o seu apelido.', { b: 10, f: 4 }],
    [3, 'A carga foi multada e liberada. As bonecas ficaram leves de novo.', { b: 6 }],
    [0, 'A carga saiu numa madrugada, com todos os papéis em ordem.', { b: 0 }]], { rumo: 'fronteira', quando: q => q.ano >= 1960 }),
  A('fi_ponte', 'O caminhão de uma laranja só', 'o caminhão de laranjas', 'O mesmo caminhão cruza a divisa toda semana com "laranjas". Nunca pinga suco.', [
    P('Laranjas', 'O motorista, {a}, é muito simpático e oferece uma laranja. É sempre a mesma laranja.', [
      ['Pedir para ver o fundo da carga', 3, 0.75, 'Atrás de uma fileira de laranjas havia rádios, pilhas e um piano desmontado.', 'Atrás das laranjas havia laranjas.', undefined, 'fundo'],
      ['Anotar os dias e voltar à paisana', 2, 0.8, 'Às terças, o caminhão para num sítio antes da divisa.', 'Na terça você furou o pneu.', undefined, 'sitio'],
      ['Aceitar a laranja e deixar passar', 0, 1, 'Estava seca.']]),
    P('{a} quer conversar', '{a} dirige por necessidade e não sabe o nome de quem paga. Sabe o endereço.', [
      ['Ir ao endereço com a equipe', 3, 0.7, 'Era uma garagem com quarenta rádios ligados na mesma estação.', 'Era uma garagem vazia, ainda quente.', { e: 3 }],
      ['Pedir que {a} conte tudo por escrito', 2, 0.8, '{a} escreveu seis páginas e desenhou um mapa.', '{a} desenhou só o mapa.'],
      ['Multar {a} e encerrar', 1, 1, 'O caminhão mudou de motorista.', undefined, { f: -2 }]])
  ], [
    [5, 'A garagem fechou, e {a} dirige agora um caminhão com laranjas de verdade. Trouxe uma caixa.', { b: 10, f: 4 }],
    [3, 'A carga foi cobrada. A laranja ficou na sua mesa, de lembrança.', { b: 6 }],
    [0, 'O caminhão passou a cruzar a divisa às quintas.', { b: 1 }]], { rumo: 'fronteira', quando: q => q.ano >= 1930 }),
  A('fi_loja', 'Vinte lojas, uma caixa registradora', 'as vinte lojas', 'Vinte lojas do mesmo dono declaram vender exatamente o mesmo valor, todos os meses.', [
    P('Gêmeas', 'São vinte números iguais até nos centavos. {a}, que administra, chama isso de "padrão de qualidade".', [
      ['Visitar três lojas no mesmo dia', 2, 1, 'Uma estava lotada, uma vazia e uma em obras havia um ano.', undefined, { e: 2 }, 'obras'],
      ['Pedir as contas de luz das vinte', 3, 0.8, 'A loja em obras gasta luz de festa.', 'Vieram vinte contas iguais.', undefined, 'luz'],
      ['Perguntar a uma vendedora', 2, 0.65, 'Ela vende o triplo e aprendeu a não contar em voz alta.', 'Ela chamou {a}.']]),
    P('Uma só conta de verdade', '{a} propõe corrigir "daqui para a frente". Do passado, prefere não falar.', [
      ['Falar do passado', 3, 0.75, '{a} respirou fundo e abriu o armário das notas.', '{a} esqueceu o passado, com atestado.'],
      ['Aceitar a correção com visita todo mês', 2, 1, 'Todo mês, vinte números diferentes. Que beleza.'],
      ['Multar uma loja como exemplo', 1, 1, 'Dezenove lojas mandaram flores para ela.']])
  ], [
    [5, 'As vinte pagaram o que deviam. Os números delas, agora, têm cada um a sua cara.', { b: 10 }],
    [3, 'Do presente em diante, tudo certo. Do passado, um pouco.', { b: 6 }],
    [0, 'As vinte viraram vinte e uma, iguais.', { b: 0 }]], { rumo: 'comercio' }),
  A('fi_feira', 'A feira que nunca pagou', 'a feira', 'Mandaram regularizar uma feira de cento e doze barracas. Ela é mais antiga que a repartição.', [
    P('Cento e doze barracas', '{a} vende ervas e fala por todos. Diz que já pagaram a quatro prefeitos, e nenhum deu recibo.', [
      ['Passar um sábado inteiro na feira', 3, 0.85, 'Você saiu com um mapa, três quilos de manga e a confiança de {a}.', 'Choveu, e desmontaram às nove.', undefined, 'mapa'],
      ['Mandar um aviso a cada barraca', 1, 1, 'Os avisos embrulharam peixe até o fim do mês.'],
      ['Procurar os recibos antigos', 2, 0.6, 'Um dos prefeitos deu recibo, sim. Estava numa lata de chá.', 'Havia uma lata de chá, com chá.', undefined, 'recibo']]),
    P('Quanto cobrar', 'Cobrar como loja fecha metade das barracas. Não cobrar deixa tudo como está.', [
      ['Criar um valor pequeno e igual, com recibo', 3, 0.8, '{a} pagou primeiro e pendurou o recibo entre as ervas.', '{c} disse que valor pequeno dá muito trabalho.'],
      ['Cobrar só das barracas grandes', 2, 0.7, 'As grandes pagaram. As médias encolheram um pouco.', 'De repente, todas eram pequenas.'],
      ['Cobrar como loja', 0, 1, 'No sábado seguinte, havia sessenta barracas.', undefined, { f: -4 }]])
  ], [
    [5, 'Cento e doze recibos por mês. A feira ganhou luz, banheiro e uma barraca que vende capa para recibo.', { b: 10, f: 5 }],
    [3, 'A maioria paga. O resto promete, com desconto na fruta.', { b: 6, f: 2 }],
    [0, 'A feira mudou de rua num sábado. A lei ficou na antiga.', { b: 0, f: -1 }]], { rumo: 'comercio' }),
  A('fi_heranca', 'O milionário que era pobre', 'o milionário pobre', 'Um homem morreu pobre no papel. A família briga por dois prédios, um haras e um quadro.', [
    P('Um pobre com cavalos', '{a}, da família, quer que tudo apareça. {b}, também da família, diz que o haras é "emprestado".', [
      ['Perguntar aos cavalos: quem paga a ração', 3, 0.75, 'O dono da ração tem um caderno e uma memória enorme.', 'A ração também era emprestada.', undefined, 'racao'],
      ['Conversar com cada um da família', 2, 0.65, 'Cada um entregou os bens do outro.', 'Todos ficaram pobres de repente.', { e: 2 }],
      ['Procurar o nome dele nos registros', 1, 1, 'Nada. Nem o cachorro estava no nome dele.']]),
    P('O quadro', 'O quadro da sala vale mais que os prédios. Está sem moldura, atrás da porta.', [
      ['Chamar quem entenda', 3, 0.8, 'A perita pôs os óculos, tirou os óculos e pediu uma cadeira.', 'O perito achou "simpático".', undefined, 'quadro'],
      ['Pôr na lista pelo que disserem', 1, 1, 'A família disse que vale um almoço.'],
      ['Perguntar por que está atrás da porta', 2, 0.6, '{a} contou que o morto conversava com o quadro.', 'Bate sol, disse {b}.']])
  ], [
    [5, 'Tudo foi para a lista. [quadro?O quadro está num museu, com uma plaquinha.|O haras pagou por todos.]', { b: 10, f: 3 }],
    [3, 'Os prédios apareceram. O haras continua emprestado.', { b: 6 }],
    [0, 'Morreu pobre, confirma o processo. Os cavalos seguem bem alimentados.', { b: 0 }]], { rumo: 'fortunas' }),
  A('fi_artista', 'O cantor que mora no avião', 'o cantor viajante', 'Um cantor famoso diz que não mora em lugar nenhum e, por isso, não paga em lugar nenhum.', [
    P('Onde ele dorme', '{a}, que cuida dos negócios dele, manda um mapa com quarenta cidades e um coração em cada.', [
      ['Contar as noites, uma por uma', 3, 0.8, 'Duzentas e doze noites na mesma casa, com piscina.', 'O mapa também tem noites repetidas.', { e: 2 }, 'noites'],
      ['Perguntar onde mora o cachorro', 3, 0.65, 'O cachorro mora na casa da piscina, com veterinário e poltrona.', 'O cachorro viaja junto.', undefined, 'cao'],
      ['Aceitar o mapa', 0, 1, 'O coração ficou bonito na pasta.']]),
    P('O show na sua cidade', 'Ele vem cantar no sábado. {a} oferece dois ingressos na primeira fila.', [
      ['Recusar e marcar reunião na segunda', 3, 0.8, 'Ele foi em pessoa, rouco, e assinou.', 'Mandaram {a}, com outro mapa.'],
      ['Comprar o próprio ingresso e ver de longe', 2, 1, 'Ele agradeceu "à cidade onde moro". Trinta mil testemunhas.', undefined, { p: -0.05, f: 4 }],
      ['Publicar a cobrança antes do show', 1, 0.5, 'Ele pagou no dia seguinte.', 'Ele fez uma música sobre a repartição. É boa.']])
  ], [
    [5, 'Ele paga aqui, onde o cachorro mora. A música nova tem um verso sobre recibos.', { b: 10, f: 4 }],
    [3, 'Ele pagou dois anos e saiu em turnê.', { b: 6 }],
    [0, 'Ele continua morando no avião. O cachorro mandou lembranças.', { b: 0 }]], { rumo: 'fortunas', quando: q => q.ano >= 1965 })
];
const RAMOS: [string, string, string, string][] = [['Uma sorveteria', 'leite', 'do leite', 'sorvete'], ['Uma lavanderia', 'sabão', 'do sabão', 'serviço'], ['Um restaurante', 'gás', 'do gás', 'almoço'], ['Uma gráfica', 'papel', 'do papel', 'impresso'], ['Uma oficina', 'óleo', 'do óleo', 'conserto'], ['Uma fábrica de velas', 'cera', 'da cera', 'vela'], ['Uma loja de doces', 'açúcar', 'do açúcar', 'doce'], ['Uma marcenaria', 'madeira', 'da madeira', 'móvel'], ['Uma confecção', 'tecido', 'do tecido', 'camisa'], ['Uma serralheria', 'ferro', 'do ferro', 'portão']];
export const FISCAL71: Pacote71 = {
  id: 'fiscal', ocupacoes: ['auditor_fiscal'], rotulo: 'A fiscalização', titulo: 'O caso na sua mesa', oque: 'Uma empresa, do primeiro papel ao fim',
  anda: { nome: 'As provas', mais: 'as provas crescem', muito: 'as provas crescem muito', menos: 'as provas enfraquecem', igual: 'as provas ficam como estão', niveis: ['quase nada', 'um indício', 'boas', 'sólidas'] },
  nome: ['o seu nome na repartição sobe', 'o seu nome na repartição cai'], pega: 'Abrir o caso',
  rumos: [
    { id: 'fronteira', nome: 'Porto e divisa', sobre: 'Cargas, balanças e laranjas que não pingam.' },
    { id: 'comercio', nome: 'Lojas e feiras', sobre: 'Muita gente, muito recibo e a rua inteira olhando.' },
    { id: 'fortunas', nome: 'Grandes fortunas', sobre: 'Heranças, famosos e quem é pobre só no papel.' }],
  arcos: ARCOS,
  ronda: r => {
    const ramos = embaralha71(r, RAMOS).slice(0, 4), tipos = embaralha71(r, ['esconde', 'esconde', 'certo', 'perdido'] as const);
    return { t: 'Quem visitar primeiro', x: 'Quatro empresas chamaram atenção, e há tempo para duas visitas. Compare o que cada uma comprou com o que diz ter vendido.', lim: 2, un: ['visita', 'visitas'], botao: 'Sair para a rua',
      cartas: ramos.map(([nome, insumo, doInsumo, prod], i) => {
        const t = tipos[i], a = r.int(2, 4), txt = t === 'esconde' ? r.pick([`Comprou ${a} vezes mais ${insumo} que no ano passado e declarou vender a mesma quantidade.`, `Dobrou o número de empregados e diz que vendeu menos ${prod}.`]) : t === 'certo' ? r.pick([`Comprou metade ${doInsumo} e vendeu metade. Houve obra na rua.`, 'Vendeu menos e dispensou dois empregados.']) : r.pick(['Entregou os papéis no mês errado, com um pedido de desculpas.', 'Preencheu tudo a lápis e somou duas vezes a mesma página.']);
        const ops: [string, number, number, string][] = t === 'esconde' ? [['Visitar', 1, 1, r.pick(['havia um segundo caderno embaixo do balcão.', 'o depósito contou outra história.'])], ['Pedir papéis', 0, 0.4, 'os papéis vieram lindos e falsos.'], ['Arquivar', 0, 0, 'ninguém ficou sabendo, e esse é o problema.']]
          : t === 'certo' ? [['Visitar', 1, 0.3, 'estava tudo certo, e serviram café.'], ['Pedir papéis', 0, 0.7, 'os papéis batem.'], ['Arquivar', 0, 1, 'era mesmo um ano ruim.']]
          : [['Visitar', 1, 0.4, 'o contador quase desmaiou.'], ['Pedir papéis', 0, 1, 'corrigiram em três dias, com letra caprichada.'], ['Arquivar', 0, 0.2, 'o erro voltou no ano seguinte, maior.']];
        return { t: nome, x: txt, ops: ops.map(([rr, custo, vale, deu]) => ({ r: rr, custo, vale, deu })) };
      }) };
  }
};
