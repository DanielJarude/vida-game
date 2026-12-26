/** VIDA 71 · o financeiro de uma empresa: o caixa que não alcança o fim do mês, o número que o dono não quer ouvir, a aplicação que rende demais. */
import { A71 as A, P71 as P, tira71, type Pacote71 } from './tipos';

const ARCOS = [
  A('te_dezembro', 'O caixa de dezembro', 'o caixa de dezembro', 'Você fez a conta em julho: em dezembro o dinheiro acaba no dia 12. {c} acha que julho é cedo para falar de dezembro.', [
    P('Dia 12', 'A curva desce bonita até o dia 12 e some. Ninguém mais viu essa folha.', [
      ['Levar a folha a {c} já', 2, 0.7, '{c} pôs o dedo no dia 12 e perdeu a fome.', '{c} disse que dezembro sempre se resolve.', undefined, 'avisou'],
      ['Refazer a conta de outro jeito, para ter certeza', 1, 1, 'Agora acaba no dia 11.'],
      ['Procurar quem deve à empresa', 2, 0.65, 'Três clientes esqueceram de pagar em março. Dois se lembraram na hora.', 'Todos estavam esperando dezembro também.', { e: 2 }, 'cobrou']]),
    P('Outubro', '[avisou?{c} pede ideias.|{c} notou sozinh{c:o|a} e está pálid{c:o|a}.] Dá para vender estoque, pedir ao banco ou atrasar alguém.', [
      ['Vender o estoque parado com desconto', 2, 0.75, 'Saíram até os guarda-chuvas de uma cor só.', 'Parado ele estava, parado ficou.'],
      ['Pedir ao banco antes de precisar', 3, 0.7, 'Banco adora quem não precisa. Deram na mesma semana.', 'O banco também leu a curva.', { e: 2 }],
      ['Atrasar os fornecedores', 1, 1, 'O do papel mandou uma carta em papel ótimo.', undefined, undefined, 'atrasou']]),
    P('Dia 11 de dezembro', 'Faltam dois pagamentos e há dinheiro para um: os salários ou o maior fornecedor.', [
      ['Pagar os salários e visitar o fornecedor', 3, 0.8, '{a}, que fornece tudo, gostou da visita e deu dez dias.', '{a} gostou da visita e suspendeu a entrega.'],
      ['Pagar o fornecedor e metade dos salários', 0, 1, 'O corredor ficou muito quieto.', undefined, { c: -8 }],
      ['Pedir ao dono que ponha do próprio bolso', 2, 0.5, 'Ele pôs. Vendeu o segundo carro.', 'Ele disse que o bolso também acaba no dia 12.']])
  ], [
    [6, 'Dezembro passou. No dia 13, {c} deixou um panetone na sua mesa, sem bilhete.', { b: 10, c: 6, f: 4 }],
    [3, 'A empresa chegou a janeiro, um pouco mais magra.', { b: 6, c: 2 }],
    [0, 'Janeiro começou em fevereiro. Todos pedem para ver a sua próxima folha.', { b: 1, e: 4 }]]),
  A('te_dono', 'O número que o dono não quer ouvir', 'o número feio', 'O dono vai comprar a concorrente. Você fez as contas, e a concorrente deve mais do que vale.', [
    P('Três dias antes', 'O champanhe já está na geladeira da copa. {r} diz que é para você não estragar a festa.', [
      ['Conferir cada dívida da concorrente', 2, 1, 'Você achou mais uma: um processo na página 200.', undefined, { e: 3 }, 'pagina'],
      ['Mostrar a {p} e pedir que ache um erro seu', 2, 0.7, '{p} procurou dois dias e ficou do seu lado.', '{p} achou um erro pequeno e contou a {r}.', undefined, 'par'],
      ['Mandar por escrito e lavar as mãos', 1, 1, 'O envelope ficou fechado, embaixo do champanhe.']]),
    P('A sala do dono', 'Ele tem dez minutos e um charuto apagado. "Diga que está tudo certo."', [
      ['Dizer que não está, em uma frase só', 3, 0.7, 'Ele pôs o charuto na mesa e pediu a segunda frase.', 'Ele acendeu o charuto.', { e: 3 }, 'disse'],
      ['Mostrar o que daria para comprar com o mesmo dinheiro', 2, 0.65, 'Duas máquinas, um terreno e nenhuma dívida. Ele gostou do terreno.', 'Ele queria a concorrente desde menino.'],
      ['Dizer que está tudo certo', 0, 1, 'Ele deu um tapinha no seu ombro.', undefined, { c: 5 }, 'calou']])
  ], [
    ['calou', 'Compraram. As dívidas chegaram em caixas, e alguém achou a sua conta de antes.', { b: -6, e: 5 }],
    [4, 'Não compraram. A concorrente fechou no ano seguinte, e o dono manda servir champanhe quando alguém traz um número feio a tempo.', { b: 11, c: 5, f: 4 }],
    [2, 'Compraram, por muito menos do que ele ia pagar.', { b: 7, c: 2 }],
    [0, 'Compraram. Ele nunca mais perguntou a sua opinião, nem a de ninguém.', { b: -1, c: -3 }]]),
  A('te_milagre', 'O investimento que só sobe', 'o investimento milagroso', '{a} oferece uma aplicação que rende todo mês, sempre igual. {r} quer pôr nela a reserva da empresa.', [
    P('Sempre para cima', 'O gráfico é uma régua. {a} usa um relógio que vale mais que a sua mesa.', [
      ['Pedir para ver onde está o dinheiro', 3, 0.85, '{a} mostrou um prédio. O prédio era de outra pessoa.', '{a} mostrou papéis muito bonitos.', undefined, 'predio'],
      ['Pôr um pouquinho para testar', 1, 1, 'Rendeu exatamente o prometido. Isso deu mais medo.'],
      ['Perguntar a outra empresa que entrou', 2, 0.65, 'Tentaram sacar em maio. Ainda tentam.', 'Estão encantados. Entraram na semana passada.']]),
    P('A votação', '{r} tem uma apresentação com fogos de artifício. A diretoria sorri. Chegou a sua vez.', [
      ['Fazer uma pergunta só: quem perdeu até hoje?', 3, 0.7, 'Ninguém soube responder, e os sorrisos murcharam.', '{a} respondeu: "Ninguém!" Aplaudiram.', undefined, 'votou'],
      ['Propor esperar três meses', 2, 0.75, 'Em dois, o escritório de {a} virou uma loja de colchões.', '{r} disse que a porta fecha na sexta.'],
      ['Votar com {r}', -1, 1, 'Foi unânime.', undefined, undefined, 'junto']])
  ], [
    ['junto', 'Em novembro, a régua quebrou. A reserva virou uma pasta com o nome de {a}.', { b: -7, e: 6, f: -4 }],
    [4, 'A reserva ficou onde estava. {a} saiu nos jornais, de lado.', { b: 10, c: 4, f: 3 }],
    [2, 'Entraram com pouco e perderam pouco. {r} guardou os fogos.', { b: 5 }],
    [0, 'A empresa perdeu um terço da reserva. O seu aviso está na ata.', { b: 2, f: -3 }]], { quando: q => q.ano >= 1930 }),
  A('te_gaveta', 'Os recibos de {a}', 'os recibos de táxi', '{a}, a pessoa mais querida da empresa, entrega recibos que não combinam com lugar nenhum.', [
    P('Dois lugares ao mesmo tempo', 'Na quinta, {a} jantou em duas cidades. São valores pequenos, há muitos meses.', [
      ['Perguntar a {a}, a sós', 2, 0.75, '{a} chorou: paga o remédio do irmão e não sabia a quem pedir.', '{a} disse que ia procurar o recibo certo.', undefined, 'remedio'],
      ['Juntar tudo antes de falar', 2, 1, 'São onze meses. A soma dá um salário e meio.', undefined, { e: 2 }],
      ['Contar a {c} no mesmo dia', 1, 1, '{c} fechou a porta e perguntou quem mais sabe.', undefined, undefined, 'contou']]),
    P('O que fazer com {a}', '[remedio?Você sabe do remédio.|Você só sabe dos números.] A regra é clara. {c} espera a sua recomendação.', [
      ['Propor que devolva aos poucos e entregue o caixa', 3, 0.7, '{a} pagou a última parte com um dia de antecedência.', '{c} achou pouco e afastou {a} por um mês.'],
      ['Seguir a regra', 1, 1, '{a} esvaziou a mesa. Metade da empresa ajudou a carregar.', undefined, { f: -4, c: -4 }],
      ['Criar um fundo para quem precisa e abrir para todos', 3, 0.55, 'Descobriram mais quatro casos, sem recibo inventado nenhum.', 'A diretoria pediu para estudar no ano que vem.', { e: 2 }]])
  ], [
    [5, '{a} ficou. Hoje confere os recibos dos outros e acha tudo.', { b: 7, c: 7, f: 4 }],
    [3, 'O dinheiro voltou. {a} mudou de setor e cumprimenta de longe.', { b: 5 }],
    [0, 'A mesa de {a} ficou vazia uns meses. Ninguém quis sentar.', { b: 1, f: -3 }]]),
  A('te_planilha', 'A folha que só {a} entende', 'a folha do guarda-chuva', '{a} vai se aposentar em um ano. As contas da empresa cabem todas numa folha que só {a} sabe ler.', [
    P('Uma folha enorme', 'Há símbolos, setas e um desenho de guarda-chuva. {a} diz que "é simples".', [
      ['Sentar ao lado de {a} toda manhã', 2, 1, 'O guarda-chuva quer dizer imposto. Fez sentido.', undefined, { e: 2 }, 'guarda'],
      ['Refazer tudo do zero', 2, 0.55, 'A sua folha tem títulos. {a} achou pretensiosa e correta.', 'As duas folhas dão resultados diferentes.', { e: 4 }],
      ['Pedir que {a} escreva um manual', 1, 0.6, 'São quatro páginas, três delas sobre lápis.', 'O manual também tem o guarda-chuva.']]),
    P('Um erro de nove anos', 'Você achou um erro antigo na folha. Ele nunca prejudicou ninguém, e {a} se orgulha de jamais ter errado.', [
      ['Contar só a {a}', 3, 0.8, '{a} ficou olhando a folha. Depois riu e corrigiu à caneta, com a data.', '{a} parou de ir às manhãs.'],
      ['Corrigir sem dizer e seguir', 2, 1, 'O erro saiu como entrou. Ninguém viu.', undefined, undefined, 'calou'],
      ['Contar na reunião', 1, 1, 'O erro foi corrigido. {a} levou a caneca para casa.', undefined, { c: -4 }]]),
    P('O último dia', '{a} entrega a folha enrolada, com uma fita, e a primeira conta do mês dá diferente.', [
      ['Chamar {a} de volta por uma tarde, com café', 2, 0.85, '{a} achou em quatro minutos e ficou a tarde toda.', '{a} estava pescando.'],
      ['Refazer com calma', 2, 0.7, '[guarda?Era um guarda-chuva virado.|Era um sete com cara de um.]', 'Você fechou o mês no dia 9.'],
      ['Ligar para {a} a cada dúvida', 1, 1, 'Foram dezesseis ligações. {a} atendeu a todas no primeiro toque.']])
  ], [
    [6, 'A folha é sua. Você acrescentou um símbolo novo, e {n} já pergunta o que é.', { b: 9, c: 5, f: 4 }],
    [3, 'As contas fecham, com títulos e um guarda-chuva.', { b: 6 }],
    [0, 'Chamaram {a} de volta duas vezes por semana, com pagamento.', { b: 0 }]], { idades: [64, 40], quando: q => q.ano >= 1935 }),
  A('te_volta', '{a} precisa de um conselho', 'o conselho com torta', '{a}, de {antes}, abriu um negócio próprio e apareceu com uma caixa de papéis e uma torta.', [
    P('A caixa', 'O negócio vende bem e nunca sobra. {a} mistura o dinheiro da loja com o da casa, e com o da torta.', [
      ['Separar os papéis em duas caixas', 2, 1, 'A casa gasta pouco. A loja dá desconto até a quem não pede.', undefined, { e: 1 }, 'caixas'],
      ['Mandar {a} anotar tudo por um mês', 2, 0.7, '{a} anotou até as gorjetas. O mês mudou sozinho.', '{a} anotou nove dias, com muito capricho.'],
      ['Dizer a verdade: assim fecha em um ano', 2, 0.55, '{a} pousou o garfo e pediu lápis.', '{a} pousou o garfo e foi embora.']]),
    P('Oferta de sociedade', '{a} quer pagar com um pedaço da loja. O seu emprego não gosta de quem tem dois.', [
      ['Recusar e aceitar jantar grátis para sempre', 2, 1, 'Mesa do canto, toda sexta.', undefined, { f: 4 }, 'jantar'],
      ['Contar a {c} e perguntar se pode', 2, 0.6, '{c} deixou, e reservou mesa.', '{c} fez uma cara comprida.'],
      ['Cobrar pelo conselho e parar por aí', 1, 1, '{a} pagou em notas pequenas, muito bem dobradas.', undefined, { p: 0.5 }]])
  ], [
    [4, '{a} fechou o primeiro ano com sobra e mandou emoldurar a folha. Dois amigos de {a} já procuraram a sua empresa.', { b: 8, f: 5 }],
    [2, 'A loja de {a} paga as contas. A torta melhorou.', { b: 4, f: 3 }],
    [0, '{a} fechou a loja e continua fazendo a torta, para os amigos.', { b: 0, f: 1 }]], { volta: 'bem' }),
  A('te_banco', 'Três bancos e um empréstimo', 'o empréstimo da máquina', 'A empresa quer uma máquina que custa um ano de lucro. Três bancos querem emprestar, cada um com um sorriso.', [
    P('Três sorrisos', 'O primeiro banco cobra menos e quer tudo assinado hoje. O segundo oferece almoço. O terceiro faz perguntas.', [
      ['Ler os três contratos no fim de semana', 2, 1, 'O mais barato fica caro no terceiro ano. Estava num pé de página.', undefined, { e: 3 }, 'pe'],
      ['Contar a cada banco o que o outro ofereceu', 3, 0.6, 'Baixaram três vezes. O do almoço ofereceu jantar.', 'Os três gerentes jogam cartas juntos.'],
      ['Ficar com o que faz perguntas', 2, 0.75, 'As perguntas dele evitaram dois erros.', 'Ele fez perguntas até o preço da máquina subir.']]),
    P('A máquina parada', 'A máquina chegou e ninguém sabe ligar. A primeira parcela vence em vinte dias.', [
      ['Negociar com o banco um começo mais leve', 2, 0.75, '[pe?Você citou o pé de página, e cederam.|Deram três meses.]', 'O banco lembrou do sorriso e só do sorriso.'],
      ['Pagar um curso a dois operários', 3, 0.75, 'Na segunda semana, eles corrigiam o instrutor.', 'Um deles foi contratado pelo fabricante.', { e: 1 }],
      ['Alugar a máquina a outra empresa por um tempo', 2, 0.5, 'O aluguel pagou a parcela e um pouco mais.', 'Devolveram com um barulho novo.']])
  ], [
    [5, 'A máquina se pagou em três anos. {c} apresenta você a visitantes ao lado dela.', { b: 10, c: 4, f: 3 }],
    [3, 'A máquina se paga aos poucos, com barulho.', { b: 6 }],
    [0, 'A máquina foi vendida, ainda com o plástico em um dos lados.', { b: -2 }]], { rumo: 'credito', quando: q => q.ano >= 1920 }),
  A('te_preco', 'O preço do parafuso', 'o preço do parafuso', 'A empresa vende um parafuso há dez anos e ninguém sabe se ganha ou perde com ele.', [
    P('Quanto custa', 'Vendas diz que é o campeão. A fábrica diz que ele atrapalha tudo.', [
      ['Seguir um parafuso do começo ao fim', 3, 0.85, 'Ele passa por onze mãos, e uma delas só muda de caixa.', 'Você perdeu o parafuso na terceira máquina.', { e: 2 }, 'maos'],
      ['Dividir o custo por igual', 1, 1, 'Deu um número redondo. Números redondos dão sono.'],
      ['Perguntar a quem embala', 2, 0.65, '{a} pesou a caixa na mão: "Este dá prejuízo". Dava.', '{a} achou que era para um prêmio.']]),
    P('O campeão dá prejuízo', 'Cada parafuso vendido custa um pouco à empresa. O setor de vendas não acredita.', [
      ['Subir o preço devagar', 2, 0.7, 'Reclamou um cliente, por educação.', 'O maior cliente foi parafusar em outro lugar.'],
      ['Cortar [maos?a mão que só muda de caixa|um passo da fábrica]', 3, 0.65, 'Passou a dar lucro, e a pessoa da caixa virou inspetora.', 'Era o passo errado.'],
      ['Continuar vendendo e parar de comemorar', 0, 1, 'Tiraram o troféu do parafuso da parede.']])
  ], [
    [5, 'O parafuso dá lucro. Agora trazem a você cada produto, embrulhado, com a mesma pergunta.', { b: 10, c: 3 }],
    [3, 'O parafuso empata. É mais do que fazia antes.', { b: 6 }],
    [0, 'O parafuso segue campeão de vendas e de prejuízo.', { b: 1 }]], { rumo: 'custo' }),
  A('te_reserva', 'O dinheiro parado', 'a reserva parada', 'Sobrou dinheiro no fim do ano, coisa rara. Cada diretor já gastou na cabeça.', [
    P('Todo mundo tem uma ideia', '{c} quer um prédio. {r} quer ações de uma empresa de um amigo. O dono quer um barco "para clientes".', [
      ['Mostrar quantos meses a empresa vive sem vender', 3, 0.75, 'Dois meses. O barco afundou na mesma reunião.', 'Alguém perguntou de que tamanho era o barco.', undefined, 'meses'],
      ['Aplicar em três coisas diferentes', 2, 0.8, 'Uma subiu, uma desceu, uma dormiu.', 'As três resolveram descer de mãos dadas.'],
      ['Pôr nas ações do amigo de {r}', 2, 0.35, 'O amigo de {r} era bom mesmo.', 'O amigo de {r} mudou de telefone.']]),
    P('Um ano ruim', 'O ano seguinte veio fraco. A reserva [meses?que você defendeu|que sobrou] é o assunto do corredor.', [
      ['Usar para não mandar ninguém embora', 3, 0.8, 'Passaram o ano apertados e inteiros.', 'Durou até setembro.'],
      ['Guardar e cortar despesas pequenas', 2, 1, 'Descobriu-se quanto custa um cafezinho.', undefined, { c: -2 }],
      ['Aproveitar para comprar barato', 3, 0.5, 'Compraram a loja da esquina por metade do que valia.', 'Compraram barato e descobriram por quê.', { e: 2 }]])
  ], [
    [5, 'A empresa saiu do ano ruim maior do que entrou. O dono batizou um barquinho de papel com o seu nome.', { b: 10, c: 5, f: 4 }],
    [3, 'A reserva segurou o pior. No corredor já se fala de outra coisa.', { b: 6, c: 2 }],
    [0, 'A reserva acabou antes do ano. A sua próxima previsão será lida com atenção.', { b: -1 }]], { rumo: 'reserva' })
];
type C = [t: string, x: string, paga: [number, string], negocia: [number, string], segura: [number, string]];
const CONTAS: C[] = [
  ['Os salários', 'Vencem na sexta. São a maior conta do mês.', [1, 'pagos na sexta, às dez.'], [0.1, 'houve quem entendesse, por um dia.'], [0, 'na segunda, metade das mesas vazias.']],
  ['A conta de luz', 'Está no segundo aviso.', [0.8, 'paga. As lâmpadas nem piscaram.'], [0.6, 'dividiram em duas vezes.'], [0, 'reunião à luz de velas.']],
  ['O fornecedor único', 'Só ele faz a peça que falta, e ele sabe disso.', [1, 'entregou no mesmo dia, assobiando.'], [0.5, 'aceitou esperar e subiu o tom.'], [0, 'a fábrica parou por uma peça do tamanho de um dedo.']],
  ['A propaganda na rádio', 'Já foi ao ar. O dono da rádio joga bola com o seu diretor.', [0.4, 'o locutor caprichou no nome.'], [1, 'trocou a dívida por mercadoria.'], [0.3, 'o locutor passou a errar o nome.']],
  ['O imposto', 'Tem multa por dia de atraso.', [1, 'pago, com o recibo grampeado três vezes.'], [0.3, 'parcelado, com multa.'], [0, 'a multa cresceu quieta.']],
  ['A viagem da diretoria', 'Quatro passagens, "para estreitar laços".', [0.2, 'os laços estreitaram. O caixa também.'], [0.8, 'viajou um só, de ônibus.'], [1, 'ninguém perguntou duas vezes.']],
  ['O conserto do telhado', 'Pinga em cima do arquivo.', [0.8, 'arquivo seco.'], [1, 'o telhadista aceitou metade agora.'], [0, 'os documentos de março viraram papel machê.']],
  ['Uma cobrança em dobro', 'A mesma nota chegou duas vezes, com datas diferentes.', [0, 'pagaram duas vezes a mesma caneta.'], [1, 'era engano, e pediram desculpas.'], [0.5, 'chegou uma terceira.']],
  ['O bônus prometido', '{p} fechou o maior contrato do ano e espera desde maio.', [1, '{p} pôs o recibo na carteira, atrás da foto da família.'], [0.5, '{p} aceitou esperar mais um mês.'], [0, '{p} atualizou o currículo.']],
  ['Cadeiras novas', 'As velhas aguentam. Rangem em dó maior.', [0.2, 'silêncio na sala, buraco no caixa.'], [0.6, 'compraram só três.'], [1, 'continuam rangendo, afinadas.']],
  ['O aluguel do galpão', 'O dono do galpão é compreensivo há quatro meses.', [1, 'ele agradeceu com surpresa.'], [0.4, 'compreendeu mais uma vez, com esforço.'], [0, 'deixou de ser compreensivo.']],
  ['A assinatura do jornal', 'Ninguém lê. {r} usa para forrar a gaveta.', [0.1, 'gaveta bem informada.'], [0.5, 'só aos domingos.'], [1, 'ninguém notou, fora a gaveta.']]
];
export const TESOURARIA71: Pacote71 = {
  id: 'tesouraria', ocupacoes: ['analista_financeiro'], rotulo: 'As contas', titulo: 'As contas da casa', oque: 'O caixa, o conselho difícil e o que sobra',
  anda: { nome: 'A conta', mais: 'a conta melhora', muito: 'a conta melhora muito', menos: 'a conta piora', igual: 'a conta fica como está', niveis: ['no vermelho', 'apertada', 'quase fechando', 'fechada'] },
  nome: ['a sua avaliação sobe', 'a sua avaliação cai'], pega: 'Assumir a conta',
  rumos: [
    { id: 'credito', nome: 'Lidar com bancos', sobre: 'Empréstimos, contratos compridos e pés de página.' },
    { id: 'custo', nome: 'Descobrir quanto custa', sobre: 'Seguir a mercadoria pela fábrica e dizer o preço de verdade.' },
    { id: 'reserva', nome: 'Cuidar da reserva', sobre: 'O dinheiro que sobra, quem quer gastar e o ano ruim que vem depois.' }],
  arcos: ARCOS,
  ronda: (_r, _g, _q, n, fixo) => ({ t: 'As contas da semana', x: 'O caixa paga duas contas inteiras agora. As outras se negociam ou esperam.', lim: 2, un: ['pagamento', 'pagamentos'], botao: 'Fechar a semana',
    cartas: tira71(fixo, CONTAS, n, 4).map(c => ({ t: c[0], x: c[1], ops: ([['Pagar agora', 1, c[2]], ['Negociar', 0, c[3]], ['Deixar esperar', 0, c[4]]] as const).map(([r, custo, [vale, deu]]) => ({ r, custo, vale, deu })) })) })
};
