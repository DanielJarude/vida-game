/** VIDA 71 · o banco: emprestar o dinheiro dos outros. Quem pede, o que o papel não diz, e o que volta. */
import { dinheiro as fmt } from '../../../texto';
import { economiaLocal } from '../../../dados/lugares';
import { A71 as A, embaralha71, P71 as P, type Pacote71 } from './tipos';

const ARCOS = [
  A('ba_padaria', 'O forno de {a}', 'o forno da padaria', '{a} quer dinheiro para um forno novo. O papel diz que não. O cheiro que entra pela porta do banco diz que sim.', [
    P('O papel diz não', 'A padaria abriu há oito meses, sem lucro no papel. {a} trouxe um caderno de vendas a lápis e um pão.', [
      ['Conferir o caderno, dia por dia', 2, 1, 'As vendas caem às terças e crescem todo mês. {a} anotou até os pães dados.', undefined, { e: 2 }, 'caderno'],
      ['Visitar a padaria às seis da manhã', 2, 0.75, 'Havia fila, no escuro, com chuva.', 'Era feriado, e só o gato estava na porta.', undefined, 'fila'],
      ['Seguir o papel', 0, 1, 'Você explicou. {a} deixou o pão assim mesmo.']]),
    P('Quanto emprestar', '{a} pede o forno grande. O pequeno custa metade e dá conta de hoje.', [
      ['Emprestar para o pequeno', 2, 0.85, 'O forno pequeno não esfria nunca.', 'Em três meses, o pequeno já não bastava.'],
      ['Emprestar para o grande', 3, 0.55, 'O forno grande acendeu e a rua inteira soube.', 'Metade do forno trabalha. A outra metade custa.', { e: 2 }, 'grande'],
      ['Emprestar em duas partes', 2, 1, 'A segunda parte sai se a primeira for paga em dia.']]),
    P('Três parcelas atrasadas', '{a} parou de pagar em março. Obra na rua, ninguém passa. A chefia manda executar a dívida.', [
      ['Ir à rua ver a obra', 2, 0.8, 'Faltavam três semanas de obra. Você fotografou a placa com a data.', 'A placa dizia "em breve" desde o Natal.'],
      ['Esticar o prazo e assinar embaixo', 3, 0.65, 'A obra acabou, a fila voltou, e o seu nome estava no papel certo.', 'A obra acabou, e {a} precisou de mais um mês.', { e: 3 }],
      ['Executar', -1, 1, 'Levaram o forno numa quarta-feira. Ainda estava morno.', undefined, { f: -5 }, 'executou']])
  ], [
    ['executou', 'O banco recebeu metade. O forno está num depósito, entre outros fornos.', { b: 2, f: -3 }],
    [6, 'Tudo pago, com um mês de sobra. {a} abriu a segunda padaria e exige que o contrato passe pela sua mesa.', { p: 1, b: 9, f: 5 }],
    [3, 'Tudo pago, devagar. No último dia, {a} trouxe um pão com o seu nome.', { p: 0.5, b: 6, f: 3 }],
    [0, 'A padaria fechou. O caderno a lápis ficou na sua gaveta.', { b: -2, f: -3 }]]),
  A('ba_cofre', 'A caixa 114', 'a caixa 114', 'A caixa 114 do cofre não é aberta há trinta anos. O aluguel dela é pago todo mês, por alguém.', [
    P('Quem paga', 'O pagamento vem de uma conta com um nome só: {a}. A assinatura muda a cada dez anos.', [
      ['Escrever para o endereço da ficha', 2, 0.7, 'Respondeu uma neta, com a mesma letra no envelope.', 'A carta voltou com o carimbo de um correio que fechou.', undefined, 'carta'],
      ['Comparar as assinaturas', 2, 1, 'Três pessoas, uma letra ensinada em casa: o mesmo A, com a mesma volta.', undefined, undefined, 'letra'],
      ['Deixar como está', 0, 1, 'O aluguel caiu na conta, no dia certo.']]),
    P('{b} aparece com a chave', '{b} trouxe a chave da 114 e nenhum documento. Diz que é família e que hoje faz trinta anos.', [
      ['Pedir um dia e ajudar a achar os papéis', 2, 0.85, 'A certidão estava numa lata de biscoito.', 'Um dia virou uma semana, e {b} desconfiou.'],
      ['Abrir na sua presença, sem deixar levar nada', 1, 0.5, 'Havia cartas de amor, em ordem. {b} leu uma e fechou a caixa.', 'O gerente chegou no meio da leitura.', undefined, 'cartas'],
      ['Negar', 1, 1, '{b} guardou a chave no pescoço e agradeceu a seriedade.']])
  ], [
    [4, 'Os papéis bateram. Na caixa havia cartas e um anel, e {b} usou os dois no mesmo ano.', { b: 8, f: 5 }],
    [2, 'A caixa mudou de nome na ficha. O aluguel continua chegando.', { b: 5 }],
    [0, 'A 114 segue fechada. Você passou a olhar para ela.', { b: 1 }]], { quando: q => q.ano >= 1930 }),
  A('ba_meta', 'O produto da semana', 'o produto da semana', 'A matriz mandou vender um investimento comprido, com letra miúda. {a}, de 71 anos, confia em você e em mais ninguém.', [
    P('A letra miúda', 'O dinheiro fica preso por dez anos. {c} pôs um quadro na parede com o nome de cada um e quantos vendeu.', [
      ['Ler tudo antes de vender o primeiro', 2, 1, 'Na página doze está a multa. Ninguém da agência tinha chegado à página doze.', undefined, { e: 2 }, 'leu'],
      ['Vender a quem pode esperar dez anos', 2, 0.65, 'Um casal de vinte e poucos achou perfeito.', 'Quem pode esperar não tem o dinheiro.'],
      ['Vender a quem pedir', 1, 1, 'O seu nome subiu no quadro.', undefined, { c: 4 }, 'vendeu']]),
    P('{a} quer pôr tudo', '{a} viu o cartaz e quer colocar as economias de uma vida. "Se você diz que é bom, eu assino."', [
      ['Dizer que para {a} não serve, e por quê', 3, 1, '{a} ouviu, dobrou o cartaz e perguntou o que serve.', undefined, { c: -3 }, 'disse'],
      ['Sugerir só uma parte pequena', 2, 0.8, '{a} pôs um décimo e foi viajar com o resto.', '{a} pôs um décimo e precisou dele no inverno.'],
      ['Deixar {a} assinar', 0, 1, '{a} assinou e agradeceu. O quadro ganhou uma estrela.', undefined, { c: 5, f: -5 }, 'assinou']]),
    P('O quadro na parede', '[disse?O seu nome é o último do quadro.|O seu nome está no meio do quadro.] {c} quer saber o que houve.', [
      ['Mostrar a página doze', 3, 0.6, '{c} leu em pé, depois sentou e leu de novo. O quadro saiu da parede na sexta.', '{c} disse que também sabe ler.', undefined, 'pagina'],
      ['Mostrar quantos clientes voltaram este ano', 2, 0.7, 'Os seus voltam. Isso não cabia no quadro.', '{c} apontou para o quadro.'],
      ['Prometer vender mais', 0, 1, '{c} pôs um asterisco ao lado do seu nome.']])
  ], [
    ['assinou', '{a} precisou do dinheiro para uma cirurgia e pagou a multa. Mandou lembranças a você.', { b: -1, f: -8, e: 4 }],
    [6, 'A matriz mudou a regra: ninguém mais vende sem ler a página doze em voz alta. {a} trouxe quatro amigas.', { b: 9, c: 5, f: 4 }],
    [3, 'O produto saiu de moda. Os seus clientes, não.', { b: 5 }],
    [0, 'O quadro foi renovado. Você também, por pouco.', { b: -2, c: -2 }]], { quando: q => q.ano >= 1970, idades: [71, 40] }),
  A('ba_noite', 'A diferença de dezessete moedas', 'as dezessete moedas', 'O caixa não fecha. Sobram dezessete moedas, e ninguém vai para casa antes de saber de quem são.', [
    P('Oito da noite', '{p} já contou quatro vezes. {n} chora baixinho no balcão três. {c} tirou o paletó.', [
      ['Refazer o dia, cliente por cliente', 2, 1, 'Às dez e vinte, apareceu: um senhor de chapéu recebeu a menos.', undefined, { e: 3 }, 'chapeu'],
      ['Sentar com {n} e contar junto', 2, 0.7, 'Era um depósito escrito com dois números trocados.', 'Na quinta contagem, sobravam dezoito.', undefined, 'junto'],
      ['Pôr dezessete moedas a menos e fechar', 1, 1, 'O caixa fechou. {p} viu e não disse nada.', undefined, undefined, 'fechou']]),
    P('Na manhã seguinte', '[chapeu?O senhor de chapéu mora a doze quilômetros e não tem telefone.|Uma mulher pergunta no balcão se ontem não faltou nada para ela.]', [
      ['Levar as moedas pessoalmente', 3, 0.85, 'Você ganhou um saco de laranjas e uma história de guerra.', 'O endereço era de um primo.', { e: 2 }],
      ['Chamar e devolver com um pedido de desculpas', 2, 1, 'A pessoa contou as moedas e passou a guardar tudo aqui.'],
      ['Esperar que reclamem', 0, 1, 'Não reclamaram. Mudaram de banco.']])
  ], [
    ['fechou', 'Três meses depois, uma conferência achou as dezessete moedas. Era pouco dinheiro e muita pergunta.', { b: -5, e: 4 }],
    [4, '{c} conta a história das dezessete moedas a cada pessoa que entra, com você no papel principal.', { b: 8, c: 6, f: 3 }],
    [2, 'O caixa fechou certo. {n} aprendeu a escrever o sete com um risco.', { b: 5, c: 3 }],
    [0, 'As moedas ficaram num envelope, com um ponto de interrogação.', { b: 0 }]], { quando: q => q.oc === 'escriturario_banco' || q.ano < 1980 }),
  A('ba_volta', '{a} quer mais uma chance', 'a segunda chance', '{a} voltou à sua mesa depois de {antes}, com um plano novo e a mesma pasta debaixo do braço.', [
    P('O plano novo', '{a} quer comprar o ponto do lado. O histórico é bom. O plano tem um buraco que {a} ainda não viu.', [
      ['Mostrar o buraco e mandar refazer', 2, 1, '{a} voltou em nove dias, sem buraco e com olheiras.', undefined, undefined, 'refez'],
      ['Aprovar pelo histórico', 2, 0.55, 'O buraco não chegou a aparecer.', 'O buraco apareceu em agosto.'],
      ['Chamar outro cliente que entende do ramo', 3, 0.6, 'Os dois saíram sócios da sua sala.', 'O outro cliente passou a querer o ponto.', undefined, 'socios']]),
    P('A matriz recusa', 'A matriz acha arriscado. {a} espera a resposta tomando água devagar.', [
      ['Defender o caso por telefone', 2, 0.65, 'Você falou da pessoa, e só depois dos números. Aprovaram.', 'Mandaram ligar no mês que vem.', { e: 2 }],
      ['Pedir uma garantia maior a {a}', 2, 0.8, '{a} pôs a casa. Dormiu mal até a última parcela.', '{a} não quis pôr a casa.'],
      ['Dizer que não deu', 0, 1, '{a} agradeceu, guardou os papéis e foi ao banco da frente.']])
  ], [
    [4, '[socios?A sociedade abriu três lojas. Os dois brigam muito e pagam em dia.|{a} comprou o ponto e derrubou a parede.] A matriz pediu cópia do caso para mostrar aos outros.', { p: 0.8, b: 9, f: 4 }],
    [2, '{a} comprou o ponto e paga um pouco por vez.', { b: 6 }],
    [0, '{a} abriu a loja com o dinheiro do banco da frente. Vai bem.', { b: -1 }]], { volta: 'bem' }),
  A('ba_parente', '{x} na fila do crédito', 'o pedido de alguém seu', '{x} entrou na agência, esperou a vez como todo mundo e foi direto à sua mesa.', [
    P('O pedido', '{x} quer um empréstimo. As contas de {x} você conhece desde os almoços de domingo, e elas não fecham.', [
      ['Passar o pedido para {p}, sem comentar', 2, 1, '{p} analisou e emprestou metade. {x} achou você distante.', undefined, { x: -3 }, 'passou'],
      ['Sentar com {x} em casa e arrumar as contas antes', 3, 0.75, 'Em quatro meses, o pedido passou sem favor nenhum.', '{x} disse que veio pedir dinheiro, e não aula.', { x: 4, e: 2 }, 'casa'],
      ['Aprovar', 1, 0.4, '{x} pagou, com atraso e com bolo.', '{x} parou de pagar em julho.', { x: 7 }, 'aprovou']]),
    P('No almoço de domingo', 'A família já sabe. Uns acham que você devia ajudar mais. {x} olha para o prato.', [
      ['Mudar de assunto e piscar para {x}', 1, 1, '{x} riu com a boca cheia.', undefined, { x: 5 }],
      ['Explicar como funciona, uma vez só', 2, 0.7, 'Um tio entendeu e explicou aos outros, com garfos.', 'A explicação durou até a sobremesa.'],
      ['Emprestar do seu próprio bolso', 2, 1, 'Foi por fora, em silêncio e sem juros.', undefined, { p: -1, x: 9 }]])
  ], [
    ['aprovou', 'A auditoria viu o sobrenome no contrato e fez perguntas. Você respondeu a todas, com calor no rosto.', { b: -5, e: 5 }],
    [4, '{x} resolveu a vida financeira e agora dá conselho aos outros no almoço.', { b: 5, x: 6, f: 3 }],
    [2, 'Deu certo, com alguma distância e muita sobremesa.', { b: 4, x: 1 }],
    [0, '{x} pegou o empréstimo em outro lugar, mais caro.', { b: 2, x: -4 }]], { vida: 'parente' }),
  A('ba_porta', 'A agência que vai fechar', 'a agência ameaçada', 'A matriz tem uma lista de agências para fechar no fim do ano. A sua está em quarto lugar.', [
    P('A lista', '{c} mostrou a lista e pediu segredo. {a}, que guarda a porta há vinte anos, já sabia.', [
      ['Descobrir por que a sua está na lista', 2, 1, 'A conta da matriz esquece os aposentados, que vêm todo dia cinco e enchem a calçada.', undefined, { e: 2 }, 'conta'],
      ['Buscar clientes novos na rua', 2, 0.65, 'Você entrou em cinquenta lojas e saiu com dezenove contas e um corte de cabelo.', 'Todos já tinham banco, e o banco era o de sempre.', { e: 3 }],
      ['Pedir uma explicação à matriz', 1, 0.4, 'Mandaram a fórmula. A fórmula tem um erro de sinal.', 'Mandaram um folheto.']]),
    P('A visita', '{b}, da matriz, vem passar um dia. Chega às dez, no dia cinco, no meio da fila.', [
      ['Pôr {b} para atender a fila', 3, 0.75, '{b} atendeu quarenta e uma pessoas e soube de quarenta e um netos.', '{b} pediu uma cadeira e um café.', { e: 2 }],
      ['Mostrar os números na sala', 2, 0.8, '[conta?O número dos aposentados fez {b} tirar o casaco.|{b} anotou dois números e sublinhou um.]', 'O ventilador levou a folha principal.'],
      ['Deixar {a} fazer a visita', 3, 0.65, '{a} mostrou a porta, o cofre e onde cada um gosta de sentar.', '{a} contou também do assalto de anos atrás.']])
  ], [
    [4, 'A agência saiu da lista. {b} pediu a sua conta do dia cinco para usar nas outras três.', { b: 9, c: 8, f: 5 }],
    [2, 'A agência fica mais dois anos, com metade do horário.', { b: 6, c: 2 }],
    [0, 'A agência vai virar farmácia. Você e a equipe foram para a de outro bairro, e os aposentados foram atrás.', { b: 2, c: -3, f: -3 }]], { quando: q => q.ano >= 1940 }),
  A('ba_fabrica', 'A fábrica que deve a todos', 'a fábrica endividada', 'A maior fábrica da cidade deve a três bancos. O seu é o menor, e {a}, que é {a:dono|dona}, pede mais um empréstimo.', [
    P('Dentro da fábrica', 'As máquinas são boas e metade está parada. {a} diz que falta um pedido. O contador olha para o chão.', [
      ['Conversar com o contador a sós', 2, 0.75, 'O problema tem nome: um cliente que paga em seis meses.', 'O contador só fala na frente de {a}.', undefined, 'cliente'],
      ['Conversar com quem opera as máquinas', 2, 1, 'Eles consertam uma com peça da outra e sabem qual daria lucro.', undefined, undefined, 'maquina'],
      ['Olhar só o balanço', 1, 1, 'O balanço é um romance, com final em aberto.']]),
    P('Os outros dois bancos', 'Um dos bancos grandes quer fechar a fábrica e vender o terreno. Precisa da sua assinatura.', [
      ['Não assinar e propor um plano', 3, 0.65, '[maquina?O plano começa pelas duas máquinas que dão lucro.|O plano cabe em uma folha.] O outro banco topou.', 'O banco grande perguntou se você tinha certeza, duas vezes.', { e: 4 }, 'plano'],
      ['Assinar com uma condição: pagar os salários antes', 2, 0.75, 'Pagaram. Trezentas famílias dormiram um pouco melhor.', 'Pagaram a metade.', undefined, 'salarios'],
      ['Assinar', 1, 1, 'O portão ganhou uma corrente nova.', undefined, { f: -5 }]]),
    P('A conta final', '{a} vem pessoalmente. Há um comprador para uma parte da fábrica, e {a} não consegue decidir qual vender.', [
      ['Ajudar a escolher, com lápis na mão', 2, 0.75, 'Venderam o galpão velho e ficaram com as máquinas.', 'Escolheram a parte que o comprador não queria.'],
      ['Emprestar para segurar até o próximo pedido', 3, 0.45, 'O pedido chegou, enorme, numa quinta-feira.', 'O pedido chegou para a concorrente.', { e: 3 }],
      ['Cobrar o que é do banco e sair', 1, 1, 'O banco recebeu. {a} não apertou a sua mão.']])
  ], [
    [7, 'A fábrica apita de novo às sete. A cidade acerta o relógio por ela, e o banco grande pediu para ver o seu plano.', { p: 1.6, b: 10, f: 6 }],
    [4, 'Metade da fábrica se salvou, e o seu banco recebeu tudo.', { p: 0.8, b: 6 }],
    [0, 'A fábrica fechou. [salarios?Os salários saíram antes.|No terreno há um estacionamento.]', { b: 0, f: -4 }]], { rumo: 'empresa', quando: q => q.ano >= 1920 }),
  A('ba_safra', 'A safra de {a}', 'a safra', '{a} pede dinheiro em agosto para pagar em março, com a chuva no meio.', [
    P('Terra seca', '{a} plantou milho três anos seguidos. Dois foram bons. O vizinho plantou feijão e riu nos três.', [
      ['Ir ver a terra', 2, 1, 'A terra é boa, o poço é fundo e {a} fala com o milho.', undefined, { e: 1 }, 'poco'],
      ['Emprestar para milho e feijão, meio a meio', 2, 0.8, '{a} resmungou e plantou os dois.', 'O feijão pegou praga e sobrou o milho.', undefined, 'meio'],
      ['Emprestar tudo para milho', 3, 0.5, 'O milho passou da cabeça de {a}.', 'O milho parou no joelho.']]),
    P('Fevereiro sem chuva', 'São quarenta dias de céu limpo. {a} quer mais um pouco de dinheiro, para água.', [
      ['Emprestar para a bomba [poco?do poço que você viu|de um poço]', 3, 0.75, 'A bomba fez barulho a noite inteira. Ninguém reclamou.', 'A bomba chegou com a chuva.'],
      ['Adiar o pagamento e não emprestar mais', 1, 1, '{a} rezou, xingou e regou à mão a parte de baixo.'],
      ['Juntar os vizinhos num poço só', 3, 0.55, 'O vizinho do feijão entrou com a corda e com a risada.', 'Cada um queria o poço no próprio lado da cerca.', { e: 2 }, 'vizinhos']])
  ], [
    [5, 'A safra pagou tudo. {a} trouxe um saco de milho à agência, e a fila inteira saiu com espiga.', { p: 0.8, b: 9, f: 4 }],
    [3, 'Safra magra, dívida paga em duas vezes.', { b: 5 }],
    [0, 'Não deu milho. {a} pediu mais um ano, e o banco deu.', { b: 0, f: -2 }]], { rumo: 'interior' }),
  A('ba_casa', 'A primeira casa de {a} e {b}', 'a casa do casal dos recibos', '{a} e {b} querem financiar uma casa. Ganham pouco e guardam recibo de tudo, até de sorvete.', [
    P('Os recibos', 'A caixa de sapatos está em ordem de data. Eles gastam menos do que qualquer pessoa que você já atendeu.', [
      ['Montar o pedido com os recibos anexados', 2, 0.8, 'A matriz ligou para perguntar do sorvete e aprovou.', 'A matriz devolveu a caixa de sapatos.', undefined, 'recibos'],
      ['Sugerir uma casa menor', 2, 1, 'Acharam uma com um quarto e um limoeiro.', undefined, undefined, 'limoeiro'],
      ['Pedir que esperem um ano', 1, 1, 'Eles esperaram e trouxeram outra caixa.']]),
    P('Um bebê no meio', 'No segundo ano chegou um bebê, e {b} parou de trabalhar. A parcela continua do mesmo tamanho.', [
      ['Alongar o prazo antes que atrase', 3, 0.85, 'A parcela encolheu. O bebê, não.', 'A matriz aceitou alongar a partir do ano que vem.'],
      ['Deixar atrasar dois meses sem cobrar', 1, 0.5, 'Eles pagaram os três juntos.', 'A carta de cobrança saiu sozinha.'],
      ['Mandar a cobrança', 0, 1, '{a} respondeu com um recibo e uma foto do bebê.']])
  ], [
    [4, 'Eles quitaram antes do prazo. O último recibo está numa moldura, na sala[limoeiro?, com vista para o limoeiro|].', { b: 8, f: 5 }],
    [2, 'Continuam pagando, um mês depois do outro.', { b: 5, f: 2 }],
    [0, 'Venderam a casa e devolveram a chave numa caixa de sapatos.', { b: 0, f: -4 }]], { rumo: 'familia', idades: [27, 26], quando: q => q.ano >= 1964 })
];

const VIDAS = [
  ['uma lavadora nova para a lavanderia', 'A lavadora chegou em março.'], ['um táxi', 'O táxi roda até de madrugada.'], ['consertar o telhado', 'O telhado aguentou a primeira chuva.'],
  ['abrir um salão', 'O salão abriu com três cadeiras.'], ['um casamento com duzentos convidados', 'Vieram trezentos.'], ['pagar outra dívida', 'A outra dívida acabou.'],
  ['comprar gado', 'O gado engordou.'], ['a faculdade da filha', 'A filha passou de ano.'], ['uma máquina de costura industrial', 'A máquina não para.'], ['um barco de pesca', 'O barco voltou cheio.'], ['reformar a loja', 'A loja ganhou vitrine.'], ['uma viagem para ver a mãe', 'A mãe chorou no portão.']
];
export const BANCO71: Pacote71 = {
  id: 'banco', ocupacoes: ['escriturario_banco', 'gerente_banco'], rotulo: 'A sua mesa', titulo: 'Quem pede dinheiro', oque: 'O dinheiro é dos outros, e a assinatura é sua',
  anda: { nome: 'O caso', mais: 'o caso melhora', muito: 'o caso melhora muito', menos: 'o caso piora', igual: 'o caso fica como está', niveis: ['no escuro', 'mais claro', 'bem amarrado', 'seguro'] },
  nome: ['a sua avaliação sobe', 'a sua avaliação cai'], pega: 'Atender',
  rumos: [
    { id: 'familia', nome: 'Atender famílias', sobre: 'Casa própria, recibos em caixa de sapatos e parcelas compridas.' },
    { id: 'empresa', nome: 'Atender empresas', sobre: 'Fábricas, dívidas grandes e decisões que mexem com a cidade.' },
    { id: 'interior', nome: 'Agência do interior', sobre: 'Safra, chuva, poço e gente que paga em março.' }],
  arcos: ARCOS,
  ronda: (r, g, q) => {
    const ks = ['h', 'i', 'j'], coisas = embaralha71(r, VIDAS).slice(0, 3), perfis = embaralha71(r, ['bom', 'aperta', 'ruim'] as const);
    return { t: 'Três pedidos na mesa', x: 'O dinheiro da agência dá para um empréstimo inteiro e um menor. Uma parcela que passa de um terço da renda costuma apertar.', lim: 3, un: ['parte', 'partes'], botao: 'Assinar as respostas',
      mesa: ['Emprestar tudo ocupa 2 partes do dinheiro. Emprestar metade ocupa 1.'],
      cartas: ks.map((k, i) => {
        const p = perfis[i], renda = Math.max(100, Math.round(r.int(14, 40) * economiaLocal(q.r.municipioId).custo) * 100), frac = p === 'bom' ? r.int(14, 26) : p === 'aperta' ? r.int(40, 52) : r.int(22, 30), parcela = Math.round(renda * frac / 1000) * 10, nome = g(k);
        const sinal = p === 'bom' ? r.pick(['Está há nove anos no mesmo endereço.', 'Pagou o último empréstimo um mês antes.', 'Trouxe os recibos em ordem.']) : p === 'aperta' ? r.pick(['Nunca atrasou nada.', 'Tem o mesmo emprego há seis anos.', 'Sempre pagou em dia.']) : r.pick(['Deixou dois empréstimos pela metade.', 'Não lembra o nome do último patrão.', 'Pede para ninguém ligar para a família.']);
        const ops: [string, number, number, string][] = p === 'bom' ? [['Emprestar tudo', 2, 1, `pagou em dia. ${coisas[i][1]}`], ['Emprestar metade', 1, 0.5, 'pagou em dia e pegou o resto em outro banco.'], ['Dizer não', 0, 0, 'foi ao banco da frente, e o banco da frente agradeceu.']]
          : p === 'aperta' ? [['Emprestar tudo', 2, 0.2, 'atrasou no quinto mês.'], ['Emprestar metade', 1, 1, `coube no bolso. ${coisas[i][1]}`], ['Dizer não', 0, 0.3, 'agradeceu e continuou juntando.']]
          : [['Emprestar tudo', 2, 0, 'mudou de endereço em abril.'], ['Emprestar metade', 1, 0.2, 'pagou duas parcelas e um abraço.'], ['Dizer não', 0, 1, 'saiu sem se despedir. Dois bancos da rua ainda procuram.']];
        return { t: nome, x: `Quer dinheiro para ${coisas[i][0]}. Renda de ${fmt(renda)}, parcela de ${fmt(parcela)}. ${sinal}`, ops: ops.map(([rr, custo, vale, deu]) => ({ r: rr, custo, vale, deu })) };
      }) };
  }
};
