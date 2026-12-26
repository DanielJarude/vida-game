/** VIDA 71 · o fórum, do lado de quem prepara o processo: ler, achar o que falta, escrever para quem decide. Quem julga é {c}. */
import { A71 as A, P71 as P, tira71, type Pacote71 } from './tipos';

const ARCOS = [
  A('ju_muro', 'O muro de quarenta centímetros', 'o muro', '{a} e {b} brigam por um muro há dezessete anos. O processo tem mais páginas que tijolos.', [
    P('Dezessete anos de papel', 'Há quatro perícias, cada uma com uma medida. {c} quer julgar até o fim do ano e pediu um resumo de uma folha.', [
      ['Ler tudo desde a primeira página', 2, 1, 'Na página 212 há uma foto antiga: os dois sentados no muro, crianças.', undefined, { e: 4 }, 'foto'],
      ['Comparar só as quatro perícias', 2, 0.75, 'Três medem do lado de fora. A quarta mede do lado de dentro. É o mesmo muro.', 'As quatro se contradizem até na cor.', undefined, 'medida'],
      ['Resumir o último ano e seguir', 0, 1, 'O último ano fala só de um limoeiro.']]),
    P('Ir ver o muro', '{c} aceita uma visita ao lugar e leva você. {a} e {b} esperam, cada um no seu portão.', [
      ['Pôr [foto?a foto das crianças|a planta] em cima do muro', 3, 0.75, '{a} pegou primeiro. {b} pediu para ver. Ninguém falou por um tempo.', 'O vento levou para o quintal do vizinho errado.'],
      ['Medir com a trena, na frente dos dois', 2, 1, 'Trinta e oito centímetros. Brigavam por quarenta.'],
      ['Ouvir um de cada vez', 1, 1, 'Contaram a mesma história com os nomes trocados.']]),
    P('O papel final', '{c} pede que você prepare duas versões: uma decide quem ganha, a outra propõe um acordo.', [
      ['Caprichar no acordo', 3, 0.7, 'O muro fica, o limoeiro é dos dois, e quem colhe avisa.', '{b} quis incluir a sombra do limoeiro.'],
      ['Caprichar na decisão', 2, 1, 'Curta, clara, sem uma palavra em latim.'],
      ['Entregar as duas iguais', 0, 1, '{c} devolveu com um ponto de interrogação enorme.']])
  ], [
    [6, 'Fizeram o acordo. Na saída, {a} deu carona a {b}, que mora na casa ao lado.', { b: 9, f: 6 }],
    [3, 'Julgado. Um ganhou dois centímetros, o outro ganhou o limoeiro.', { b: 6, f: 2 }],
    [0, 'Pediram a quinta perícia.', { b: 0 }]]),
  A('ju_engano', 'Uma pessoa com o nome de outra', 'o caso do nome trocado', '{a} está na cadeia há quatro meses. Diz que tem o nome de outra pessoa, e que a outra pessoa é que fez.', [
    P('Dois nomes iguais', 'O nome é o mesmo e a cidade também. O processo passou por cinco mesas. A sua é a sexta.', [
      ['Conferir data de nascimento e nome da mãe', 3, 0.85, 'A mãe de quem fez tem um nome. A de {a} tem outro.', 'Uma das fichas está sem o nome da mãe.', undefined, 'mae'],
      ['Pedir as digitais das duas fichas', 3, 0.7, 'Não se parecem nem de longe.', 'O pedido volta daqui a um mês.', { e: 2 }, 'digital'],
      ['Seguir a fila, que é longa', 0, 1, 'O processo desceu um centímetro na pilha.', undefined, { f: -4 }]]),
    P('Hoje, antes das seis', '{c} já vai embora. O caso [mae?tem uma prova simples|tem uma dúvida séria] e uma pessoa esperando.', [
      ['Bater na porta e pedir cinco minutos', 3, 0.85, '{c} tirou o casaco, leu e assinou em pé.', '{c} já tinha descido a escada.'],
      ['Deixar tudo pronto para a primeira hora', 2, 1, 'Às oito e cinco estava assinado.', undefined, { e: 2 }],
      ['Esperar a vez', 0, 1, 'A vez chegou numa quinta-feira, onze dias depois.', undefined, { f: -4 }]])
  ], [
    [5, '{a} saiu no mesmo dia. No portão, disse o próprio nome bem devagar, como quem confere.', { b: 10, f: 7 }],
    [2, '{a} saiu, semanas depois do que devia. O fórum passou a conferir o nome da mãe em tudo.', { b: 6, f: 2 }],
    [0, 'Outra pessoa achou o engano, meses mais tarde.', { b: -4, f: -7 }]], { idades: [33, 40], quando: q => q.ano >= 1920, peso: 2 }),
  A('ju_guarda', 'Com quem mora a menina', 'a guarda da menina', 'Uma menina de 9 anos, dois adultos que a amam e 300 páginas dizendo o contrário.', [
    P('O que ela desenhou', 'No meio do processo há um desenho: duas casas, um caminho e um cachorro no meio.', [
      ['Destacar o desenho no resumo', 2, 0.8, '{c} olhou o desenho mais tempo que o resto.', '{c} perguntou se o cachorro era parte do processo.', undefined, 'desenho'],
      ['Pedir que a assistente social visite as duas casas', 3, 0.85, 'Nas duas há uma cama feita e um copo com o nome dela.', 'A visita ficou para depois das férias.', undefined, 'visita'],
      ['Listar as acusações de cada lado', 1, 1, 'Deu empate, com catorze para cada um.']]),
    P('A audiência', '{a} e {b} não se olham. {c} deixa você sugerir a ordem das conversas.', [
      ['Começar pelo que os dois concordam', 3, 0.7, 'Concordam no dentista, na escola e no cachorro. Já eram três coisas.', 'Discordaram do dentista.'],
      ['Ouvir a menina primeiro, numa sala com brinquedos', 2, 0.85, 'Ela contou que tem saudade dos dois ao mesmo tempo, o tempo todo.', 'Ela preferiu falar do cachorro.'],
      ['Ouvir os advogados primeiro', 0, 1, 'Falaram duas horas. Um deles errou o nome dela.']]),
    P('Como escrever isso', 'A decisão vai ser lida por ela um dia.', [
      ['Escrever de um jeito que ela possa ler', 3, 1, '{c} mudou uma vírgula e guardou uma cópia.', undefined, { e: 2 }, 'carta'],
      ['Escrever do jeito de sempre', 1, 1, 'Correto, com treze "outrossim".']])
  ], [
    [6, 'Duas casas, um caminho combinado e o cachorro que vai junto. Ela mandou outro desenho, com gente nas janelas.', { b: 9, f: 7 }],
    [3, 'A decisão divide os dias. No começo, dói; depois, vira calendário.', { b: 6, f: 2 }],
    [0, 'O caso voltou no ano seguinte, com mais 200 páginas.', { b: 0, f: -4 }]], { quando: q => q.ano >= 1978 }),
  A('ju_pilha', 'Os processos embaixo da escada', 'a pilha da escada', 'Embaixo da escada do fórum há oitocentos processos parados. {c} descobriu quando tropeçou em um.', [
    P('Oitocentos', '{r} propõe contratar alguém. {n} propõe rezar. {c} olha para você.', [
      ['Separar por assunto antes de abrir', 3, 0.85, 'Seiscentos são sobre a mesma coisa: uma taxa de água.', 'Ninguém concorda sobre o que é "assunto".', { e: 2 }, 'agua'],
      ['Começar pelo mais antigo', 1, 1, 'O mais antigo pede a devolução de uma mula.', undefined, undefined, 'mula'],
      ['Dividir por igual entre todos', 2, 0.7, 'Duzentos cada um. {n} terminou primeiro.', '{r} devolveu a parte que recebeu fora de ordem.']]),
    P('O mesmo erro, seiscentas vezes', '[agua?Uma decisão só pode resolver os seiscentos.|Você notou que muitos se repetem.] A companhia de água não quer conversa.', [
      ['Escrever um modelo que sirva a todos', 3, 0.8, 'Trocava-se o nome e estava pronto. {n} trocou seiscentos nomes.', 'No caso 90, o modelo não serviu.'],
      ['Chamar a companhia para um acordo geral', 3, 0.55, 'Vieram três diretores e uma jarra de água, por ironia.', 'Mandaram uma carta com a conta de luz do fórum.'],
      ['Fazer um por um', 1, 1, 'Você sonha com hidrômetros.', undefined, { e: 5 }]])
  ], [
    [5, 'Embaixo da escada agora há um vaso. [mula?O dono da mula recebeu, com juros, e veio agradecer de carro.|Seiscentas famílias pagaram a conta certa.]', { b: 11, c: 5, f: 5 }],
    [3, 'Sobraram cento e poucos. Já cabem num armário.', { b: 7, c: 2 }],
    [0, 'Mudaram a pilha para baixo de outra escada.', { b: 0, c: -3 }]]),
  A('ju_palavra', 'A decisão que ninguém entendeu', 'a frase torta', 'Uma decisão saiu com uma frase torta. Cada lado leu que ganhou, e a rua festejou dos dois lados.', [
    P('Uma vírgula', 'A frase é sua, de um rascunho das onze da noite. {c} assinou. {r} notou primeiro.', [
      ['Ir a {c} e dizer que a vírgula é sua', 3, 0.85, '{c} respirou: "Assinei também. Vamos arrumar".', '{c} ficou muito tempo olhando a vírgula.', undefined, 'disse'],
      ['Preparar logo a correção', 2, 1, 'Em meia folha, a vírgula voltou para casa.'],
      ['Esperar que alguém reclame', 0, 1, 'Reclamaram os dois lados, com bandeirinhas.', undefined, { e: 3 }]]),
    P('Os dois lados', '{a} já gastou o dinheiro que achou que ganhou. {b} já demitiu o advogado.', [
      ['Explicar pessoalmente, no balcão', 3, 0.75, '{a} ouviu, fez uma conta nos dedos e aceitou pagar em partes.', '{a} trouxe a família para ouvir também.'],
      ['Publicar a correção com uma explicação simples', 2, 0.9, 'Qualquer um entendeu, o que surpreendeu os advogados.', 'Publicaram com outra vírgula.'],
      ['Publicar só a correção', 1, 1, 'Entenderam na terceira leitura.']])
  ], [
    [5, '{c} mandou pregar na parede: "Leia em voz alta antes de assinar". Você lê, e os outros também.', { b: 8, c: 5, f: 3 }],
    [3, 'A vírgula foi corrigida. {r} ainda faz piada em dezembro.', { b: 5 }],
    [0, 'O caso subiu para outro tribunal, com vírgula e tudo.', { b: -2, c: -3 }]]),
  A('ju_volta', '{a} na sala de espera', 'a visita ao fórum', 'Na sala de espera, você reconheceu {a}, de {antes}. Desta vez o processo é outro, e a cara de susto é a mesma.', [
    P('O que se pode fazer', '{a} pergunta se você "dá uma olhadinha". O processo está na sua pilha, no lugar dele.', [
      ['Dizer que vai na ordem, e explicar a ordem', 2, 1, '{a} contou nos dedos e viu que faltava pouco.', undefined, undefined, 'ordem'],
      ['Passar o processo para {p}, por conhecer {a}', 3, 0.9, '{p} tratou como qualquer outro. É o melhor que se pode dar a alguém.', '{p} estava de férias, e demorou.', undefined, 'passou'],
      ['Puxar para cima', 1, 0.35, 'Ninguém notou.', '{r} notou a pilha fora de ordem.', { e: 3 }, 'furou']]),
    P('O dia de {a}', '{a} não entendeu o papel que recebeu e tem vergonha de dizer.', [
      ['Ler junto, em voz baixa, no corredor', 3, 1, '"Então eu ganhei?", perguntou {a}, duas vezes.', undefined, { f: 3 }],
      ['Chamar quem atende o público', 2, 0.8, 'Explicaram com um desenho. O desenho foi para casa com {a}.', 'O balcão tinha acabado de fechar.'],
      ['Sorrir de longe', 0, 1, '{a} sorriu também, com o papel ao contrário.']])
  ], [
    ['furou', '{c} soube da pilha fora de ordem e teve com você uma conversa curta. Foi tudo refeito.', { b: -6, c: -5, e: 3 }],
    [4, '{a} guardou o papel e a explicação. Nunca mais assinou nada sem ler.', { b: 7, f: 5 }],
    [2, 'O caso terminou no tempo dele.', { b: 5 }],
    [0, '{a} saiu sem saber se ganhou. Tinha ganhado.', { b: 1, f: -2 }]], { volta: 'bem' }),
  A('ju_familia', 'A herança do piano', 'o piano da herança', 'Cinco irmãos dividiram tudo em paz: a casa, o sítio, as panelas. Falta um piano, e ninguém toca.', [
    P('Cinco irmãos', '{a} diz que a mãe prometeu. {b} também. Os outros três têm bilhetes.', [
      ['Pedir para ver os bilhetes', 2, 0.85, 'A mãe prometeu o piano aos cinco. Nos cinco bilhetes, com a mesma ternura.', 'Dois bilhetes estão escritos em guardanapo de um lugar que abriu no ano passado.', undefined, 'bilhete'],
      ['Mandar avaliar o piano', 2, 1, 'Vale menos do que custou a avaliação.', undefined, undefined, 'barato'],
      ['Marcar uma audiência para o piano', 1, 1, 'Vieram dezenove parentes.']]),
    P('Quem sabe tocar', 'Uma neta de 7 anos, filha do quarto irmão, sentou no piano durante a visita e tocou com um dedo só.', [
      ['Sugerir que o piano fique onde ela puder tocar', 3, 0.8, 'Os cinco concordaram. Foi a primeira vez desde o enterro.', 'Apareceram outros netos, todos músicos de repente.'],
      ['Sugerir um ano em cada casa', 2, 0.65, 'O piano passou a conhecer a cidade, com festa em cada mudança.', 'Na segunda mudança, faltou uma perna.'],
      ['Propor vender e dividir', 1, 1, 'Deu para cinco jantares simples.']])
  ], [
    [4, 'A neta toca, já com as duas mãos. [bilhete?Os cinco bilhetes estão numa moldura em cima do piano.|Os cinco irmãos vão aos domingos.]', { b: 9, f: 6 }],
    [2, 'O piano achou lugar. Os irmãos voltaram a dividir a sobremesa.', { b: 6, f: 2 }],
    [0, 'O piano está num depósito judicial, entre um barco e dois cofres.', { b: 0 }]], { rumo: 'familia' }),
  A('ju_adocao', 'O irmão que ficou na outra fila', 'os dois irmãos', 'Um casal quer adotar uma menina de 4 anos. Na mesma casa mora o irmão dela, de 11, em outra pasta.', [
    P('Duas pastas', '{a} e {b} nem sabem que existe um irmão. As pastas estão em armários diferentes.', [
      ['Juntar as duas pastas e avisar {c}', 3, 1, '{c} pôs as duas embaixo do braço e saiu da sala.', undefined, undefined, 'juntou'],
      ['Conversar com quem cuida das crianças', 2, 0.85, 'Todo dia, às seis, ele amarra o sapato dela.', 'Quem cuidava dos dois mudou de turno.', undefined, 'sapato'],
      ['Seguir só com a pasta dela', 0, 1, 'O papel está em ordem. Você, menos.', undefined, { f: -5 }]]),
    P('{a} e {b}', 'O casal planejou um quarto, uma cama, uma criança. Você está na sala quando contam sobre o menino.', [
      ['Dar tempo, e marcar um dia para os quatro', 3, 0.75, 'No parque, ele perguntou se cabia uma bicicleta na casa. Cabia.', 'O casal pediu mais um mês.'],
      ['Contar do sapato', 3, 0.7, '{b} ficou em silêncio e foi comprar outra cama.', '{b} chorou, e ainda não sabia responder.'],
      ['Deixar que {c} conduza', 1, 1, '{c} falou pouco e bem.']])
  ], [
    [5, 'Saíram quatro pela porta da frente. Ele carregava a mochila dela.', { b: 10, f: 9 }],
    [2, 'Demorou quase dois anos, e saíram os quatro.', { b: 7, f: 5 }],
    [0, 'Ela foi. Ele visita aos domingos, porque alguém brigou por isso.', { b: 3, f: -4 }]], { rumo: 'familia', idades: [38, 39], quando: q => q.ano >= 1980 }),
  A('ju_testemunha', 'A testemunha de 82 anos', 'a testemunha da janela', 'Só {a} viu o que houve naquela noite, da janela. Tem 82 anos e ninguém perguntou nada.', [
    P('A janela', 'O nome de {a} aparece numa nota de rodapé. A audiência é em três semanas.', [
      ['Ligar para confirmar e avisar os dois lados', 3, 0.85, '{a} atendeu: "Até que enfim. Eu anotei a hora".', 'O número era de uma quitanda.', undefined, 'hora'],
      ['Pôr a nota de rodapé no alto do resumo', 2, 1, '{c} leu e marcou o nome a lápis.'],
      ['Deixar que os advogados achem', 0, 1, 'Não acharam.']]),
    P('Alguém tenta desmentir', 'Um dos advogados diz que daquela janela não se vê nada. {a} põe os óculos.', [
      ['Sugerir uma visita à janela, de noite', 3, 0.8, 'Via-se tudo, até a hora no relógio da igreja.', 'Naquela noite faltou luz na rua.'],
      ['Pedir a planta da rua', 2, 0.8, 'A planta mostra: uma linha reta, sem árvore.', 'A planta é de antes da igreja.'],
      ['Registrar a dúvida e seguir', 0, 1, '{a} tirou os óculos.']])
  ], [
    [5, 'A verdade daquela noite veio da janela de {a}. Quem não tinha culpa foi para casa.', { b: 10, f: 5 }],
    [3, 'O depoimento pesou. {a} pediu uma cópia para mostrar às amigas.', { b: 7, f: 2 }],
    [0, 'O caso fechou por falta de prova. {a} continua na janela.', { b: 1, f: -3 }]], { rumo: 'crime', idades: [82, 40], quando: q => q.ano >= 1930 }),
  A('ju_carta', 'Uma carta da cadeia', 'a carta da cadeia', 'Chegou uma carta escrita a lápis. {a} diz que já cumpriu a pena e que ninguém fez a conta.', [
    P('A conta', 'São papéis de três cidades. Cada uma conta os dias de um jeito.', [
      ['Refazer a conta, dia por dia', 3, 0.9, '{a} tinha razão. Por quarenta e um dias.', 'Falta um papel de uma das cidades.', { e: 2 }, 'conta'],
      ['Pedir a conta às três cidades', 2, 0.65, 'Uma respondeu em dois dias, com um pedido de desculpas.', 'As três pediram que você esperasse as outras.'],
      ['Responder que o pedido foi recebido', 0, 1, '{a} respondeu: "Eu também recebo muitas coisas".', undefined, { f: -2 }]]),
    P('Quarenta e uma cartas', '[conta?A notícia correu, e chegaram mais quarenta e uma cartas.|Chegaram outras cartas iguais.] Todas pedem a mesma conta.', [
      ['Montar uma tabela que faça a conta sozinha', 3, 0.8, 'Nove tinham razão. Um deles já devia estar em casa no Natal.', 'A tabela errou nos anos bissextos.', { e: 2 }],
      ['Dividir as cartas com {p} e {n}', 2, 1, '{n} descobriu que gosta de contas. Ninguém previu.'],
      ['Responder uma por semana', 1, 1, 'Você terminou em dez meses.']])
  ], [
    [5, 'O fórum faz a conta todo mês, sem ninguém pedir. {a} escreveu de novo, agora de casa.', { b: 10, f: 6 }],
    [3, '{a} saiu. As outras cartas continuam andando.', { b: 7, f: 2 }],
    [0, '{a} saiu no dia que o papel dizia, com quarenta e um dias a mais.', { b: 0, f: -5 }]], { rumo: 'crime', quando: q => q.ano >= 1940 }),
  A('ju_rio', 'O rio que mudou de cor', 'o rio verde', 'O rio ficou verde numa terça-feira. Quarenta pescadores processaram uma fábrica de tinta.', [
    P('Verde', 'A fábrica diz que é "alga". {a}, que pesca há trinta anos, trouxe um vidro com água de cada semana.', [
      ['Pedir que alguém independente examine os vidros', 3, 0.85, 'Alga nenhuma. Verde número 7, do catálogo da fábrica.', 'O laboratório perdeu dois vidros.', undefined, 'sete'],
      ['Organizar os vidros por data', 2, 1, 'O rio clareia nos domingos e nos feriados.', undefined, undefined, 'domingo'],
      ['Esperar o laudo da fábrica', 0, 1, 'O laudo é bonito. Fala muito de algas.']]),
    P('Quarenta pescadores', 'A fábrica oferece um pouco a cada um, para acabar logo. Metade precisa do dinheiro hoje.', [
      ['Sugerir a {c} um pagamento já, sem encerrar o caso', 3, 0.75, 'Receberam para o mês, e o processo continuou de pé.', 'A fábrica recorreu do almoço deles.'],
      ['Explicar a eles o que assinariam', 2, 0.85, 'Trinta e um dobraram o papel e guardaram.', 'Doze já tinham assinado.'],
      ['Homologar a oferta', 1, 1, 'Receberam. O rio seguiu verde.', undefined, { f: -3 }]])
  ], [
    [5, 'A fábrica pagou, parou e limpou. {a} mandou um vidro de água transparente, com rótulo.', { b: 11, f: 6 }],
    [3, 'Pagaram os pescadores. O rio clareia, sem pressa.', { b: 7, f: 2 }],
    [0, 'O rio está verde às terças. O recurso está em outra cidade.', { b: 0, f: -3 }]], { rumo: 'coletivo', quando: q => q.ano >= 1985 }),
  A('ju_onibus', 'A linha que acabou no domingo', 'a linha de domingo', 'Um bairro inteiro reclama: aos domingos, o ônibus deixou de passar. A empresa diz que ninguém usa.', [
    P('Ninguém usa', '{a} juntou duzentas assinaturas, uma receita médica e a escala de uma maternidade.', [
      ['Mandar contar as pessoas no ponto, num domingo', 3, 0.8, 'Cento e doze pessoas esperaram um ônibus que não vinha.', 'Choveu. Contaram guarda-chuvas.', undefined, 'conta'],
      ['Comparar com o contrato da empresa', 3, 0.7, 'No contrato, domingo aparece duas vezes, sublinhado.', 'O contrato está em obras.', { e: 2 }],
      ['Resumir as duzentas assinaturas', 1, 1, 'Muita gente assinou com a profissão do lado. Metade trabalha aos domingos.']]),
    P('A resposta da empresa', 'A empresa aceita pôr um ônibus às cinco da manhã e outro às onze da noite.', [
      ['Mostrar os horários da maternidade', 3, 0.8, 'Quatro ônibus, nas horas em que se nasce e se troca de turno.', 'A empresa perguntou se os bebês não podiam esperar.'],
      ['Sugerir um teste de três meses', 2, 0.85, 'No segundo mês, o ônibus andava cheio.', 'O teste começou nas férias.'],
      ['Aceitar os dois ônibus', 1, 1, 'O das cinco leva os padeiros e o motorista.']])
  ], [
    [5, 'O ônibus de domingo voltou. {a} foi na primeira viagem, só para ver a cidade passar.', { b: 10, f: 5 }],
    [3, 'Voltaram três ônibus. O bairro pede o quarto.', { b: 7, f: 2 }],
    [0, 'O domingo continua a pé.', { b: 0, f: -2 }]], { rumo: 'coletivo', quando: q => q.ano >= 1988 })
];
type C = [t: string, x: string, hoje: [number, string], semana: [number, string], falta: [number, string]];
const PILHA: C[] = [
  ['O remédio de uma criança', 'Pede que o remédio saia antes do fim de semana. Os papéis estão completos.', [1, 'assinado às três. O remédio chegou à noite.'], [0.1, 'chegou na segunda. Alguém fez falta no fim de semana.'], [0, 'os papéis já estavam completos.']],
  ['Dois sócios e uma marca', 'Brigam pelo nome de uma sorveteria. Cada petição tem trinta páginas.', [0.3, 'você resolveu a sorveteria e atrasou o resto.'], [1, 'uma semana a mais não derreteu ninguém.'], [0.4, 'chegaram mais trinta páginas.']],
  ['Uma pessoa presa há seis meses', 'Aguarda uma decisão simples. Está tudo lá.', [1, 'decidido hoje.'], [0.2, 'esperou mais uma semana.'], [0, 'nada faltava, e o tempo passou.']],
  ['A cobrança de um banco', 'Falta o contrato. O banco diz que manda depois.', [0, 'sem o contrato, voltou tudo.'], [0.4, 'na semana que vem também não havia contrato.'], [1, 'o contrato chegou, com outro valor.']],
  ['A aposentadoria de {h}, 79 anos', 'Entrou no fórum há seis anos. {h} liga às segundas.', [1, '{h} ligou na segunda, desta vez para agradecer.'], [0.4, '{h} ligou na segunda.'], [0.1, '{h} já mandou os papéis quatro vezes.']],
  ['A multa de um caminhão', 'O dono jura que o caminhão estava na garagem. Não mandou prova.', [0.2, 'decidiu-se no escuro.'], [0.5, 'esperou, sem pressa de ninguém.'], [1, 'mandou uma foto: o caminhão, a garagem e o jornal do dia.']],
  ['A pensão que parou em maio', 'Três crianças, dois meses sem dinheiro.', [1, 'o dinheiro voltou na sexta.'], [0.2, 'mais uma semana de feira fiada.'], [0.1, 'a certidão estava na página dois.']],
  ['O nome errado na certidão', '{i} quer corrigir uma letra. Casa-se no sábado.', [1, 'corrigido, com letra e tudo, na quinta.'], [0, 'casou-se com o nome de outra pessoa.'], [0.2, 'faltava só a boa vontade.']],
  ['O papagaio de dois donos', 'O papagaio chama os dois pelo nome. Há um pedido para ouvi-lo.', [0.2, 'o papagaio falou, e não ajudou.'], [1, 'na semana seguinte, os donos já dividiam os dias.'], [0.4, 'pediram um intérprete.']],
  ['Um vizinho e uma bateria', 'Toca às terças. Há quatro anos.', [0.3, 'decidido, numa terça, com fundo musical.'], [1, 'esperou até quarta.'], [0.4, 'mandaram uma gravação. É boa.']],
  ['A casa que vai a leilão amanhã', 'A família diz que pagou. O recibo está grampeado atrás.', [1, 'leilão suspenso, recibo na frente.'], [0, 'na semana que vem, a casa já era de outro.'], [0.1, 'o recibo estava lá o tempo todo.']],
  ['O testamento sem página três', 'Vai da dois para a quatro. Ninguém tinha notado.', [0.1, 'decidiram sem a três, e a três apareceu.'], [0.3, 'continuou faltando.'], [1, 'a página três estava com o cartório.']]
];
export const JUDICIARIO71: Pacote71 = {
  id: 'judiciario', ocupacoes: ['analista_judiciario'], rotulo: 'O processo', titulo: 'O processo na sua mesa', oque: 'Um caso do começo ao fim, e a pilha',
  anda: { nome: 'O caso', mais: 'o caso fica mais claro', muito: 'o caso fica muito mais claro', menos: 'o caso se complica', igual: 'o caso fica como está', niveis: ['confuso', 'começando a abrir', 'claro', 'pronto para julgar'] },
  nome: ['o seu nome no fórum sobe', 'o seu nome no fórum cai'], pega: 'Abrir a pasta',
  rumos: [
    { id: 'familia', nome: 'Vara de família', sobre: 'Guardas, heranças, adoções. Muito choro e algum desenho.' },
    { id: 'crime', nome: 'Vara criminal', sobre: 'Testemunhas, contas de pena e a pressa de quem espera preso.' },
    { id: 'coletivo', nome: 'Causas de muita gente', sobre: 'Um rio, um bairro, uma linha de ônibus.' }],
  arcos: ARCOS,
  ronda: (_r, g, _q, n, fixo) => { g('h', 79); g('i', 27); return { t: 'O que vai hoje para a mesa de {c}', x: 'Quatro processos na pilha. {c} assina dois hoje. Nos outros, pode faltar alguma coisa ou sobrar tempo.', lim: 2, un: ['processo', 'processos'], botao: 'Levar a pilha',
    cartas: tira71(fixo, PILHA, n, 4).map(c => ({ t: c[0], x: c[1], ops: ([['Hoje', 1, c[2]], ['Semana que vem', 0, c[3]], ['Pedir o que falta', 0, c[4]]] as const).map(([r, custo, [vale, deu]]) => ({ r, custo, vale, deu })) })) }; }
};
