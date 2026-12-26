/** VIDA 71 · a carteira de quem vende imóvel: a casa que ninguém quer, o dono que não solta a chave, quem volta para comprar de novo. */
import { A71 as A, embaralha71, P71 as P, type Pacote71 } from './tipos';

const ARCOS = [
  A('im_ladeira', 'A casa da ladeira', 'a casa da ladeira', 'Está à venda há quatro anos. Três corretores desistiram, e a placa já tem ninho de passarinho.', [
    P('Por que ninguém compra', 'A casa é boa e o preço é justo. Quem visita elogia a sala, vai até a cozinha e volta calado.', [
      ['Passar uma tarde inteira lá dentro', 2, 1, 'Às quatro e dez, a fábrica de trás solta um apito que treme as xícaras. Era isso.', undefined, { e: 2 }, 'apito'],
      ['{1935?Ligar para|Procurar} quem já visitou', 2, 0.7, 'A quinta pessoa contou: às quatro da tarde, alguma coisa treme tudo.', 'Todos disseram que iam pensar. Dois nem lembravam da casa.', undefined, 'apito'],
      ['Baixar o preço e anunciar de novo', 1, 1, 'Vieram mais visitas. Foram embora na mesma hora, todas às quatro.']]),
    P('{a} não quer ouvir', '{a} nasceu naquela casa e diz que defeito é invenção de quem quer desconto. [apito?Você já sabe a hora do apito.|Você ainda não sabe o que espanta as visitas.]', [
      ['Tomar café com {a} às quatro e dez', 2, 0.75, 'As xícaras dançaram. {a} riu até chorar: "Eu nem escuto mais!" E aceitou pôr janela dupla.', 'Naquele dia a fábrica estava de folga. O café estava ótimo.'],
      ['Propor desconto e pôr o motivo no anúncio', 1, 1, '{a} ficou uma semana sem falar com você. Depois assinou.'],
      ['Marcar as visitas só de manhã', 1, 1, 'As visitas passaram a sair sorrindo.', undefined, undefined, 'esconde']]),
    P('Uma tuba na sala', '{b} toca tuba e procura um lugar onde ninguém reclame de barulho. Gostou de tudo e pergunta se falta saber alguma coisa.', [
      ['Contar do apito antes da assinatura', 2, 0.8, '"Que nota?", perguntou {b}. Era um si bemol.', '{b} pediu um mês para pensar, e o mês foi comprido.'],
      ['Responder que a rua é tranquila', 2, 1, '{b} assinou no mesmo dia.', undefined, undefined, 'calou'],
      ['Pedir que {b} volte às quatro, com a tuba', 3, 0.55, 'O apito tocou, {b} respondeu com a tuba, e a vizinha aplaudiu da janela.', 'A tuba não passou na porta da cozinha.']])
  ], [
    ['calou', 'Vendida. Na primeira tarde o apito e a tuba se encontraram, e {b} foi à sua porta. A comissão entrou; as indicações, não.', { p: 1.6, b: -4 }],
    [5, 'Vendida. {b} afina a tuba pelo apito, e {a} foi à festa de mudança.', { p: 2.2, b: 8, f: 4 }],
    [3, 'Vendida com desconto. {a} tirou a placa e deixou o ninho num galho.', { p: 1.4, b: 5 }],
    [0, '{a} desistiu de vender. O ninho continua na placa.', { b: 1 }]]),
  A('im_irmaos', 'Três irmãos e um sobrado', 'o sobrado dos três irmãos', 'A mãe morreu e deixou um sobrado para três filhos. Um quer vender, um quer alugar e um não atende.', [
    P('A primeira reunião', '{a}, que quer vender, já escolheu até o carro. {b} levou as fotos da infância. A terceira cadeira ficou vazia.', [
      ['Ouvir {b} contar cada cômodo', 2, 1, 'Levou três horas. No fim, {b} disse que quer guardar só a porta da cozinha, a que tem as alturas marcadas a lápis.', undefined, { e: 2 }, 'porta'],
      ['Mostrar quanto cada um receberia', 1, 1, '{a} sorriu. {b} guardou as fotos devagar.'],
      ['Ir atrás do irmão que não atende', 2, 0.6, 'Ele mora no fundo de uma oficina e só queria que alguém fosse até lá.', 'Você deixou quatro recados com um cachorro muito simpático.', undefined, 'terceiro']]),
    P('Quem fica com a chave', 'A chave sumiu do prego. {a} acusa {b}. O comprador que você arranjou chega em uma hora.', [
      ['Receber o comprador na calçada e contar a história da casa', 2, 0.65, 'Quando a chave apareceu, no bolso de {a}, a pessoa já estava de coração comprado.', 'Choveu. Ninguém compra história debaixo de chuva.'],
      ['Chamar um chaveiro e resolver', 1, 1, 'A porta abriu. Os irmãos ficaram um de cada lado dela.'],
      ['Desmarcar e juntar os três na mesma mesa', 2, 0.6, 'Eles brigaram, riram de um tombo de 30 anos atrás e a chave apareceu.', 'Vieram dois. Um deles saiu no meio.']]),
    P('Faltam três assinaturas', 'Há uma proposta de verdade. [porta?Quem compra aceitou deixar a porta da cozinha.|{b} pergunta se dá para levar uma porta.] {a} quer assinar hoje.', [
      ['Marcar para daqui a um mês, com calma', 2, 0.7, 'No dia, os três chegaram juntos no mesmo carro.', 'Em um mês, quem comprava comprou outra.'],
      ['Assinar hoje com quem estiver presente e buscar o resto', 1, 1, 'Você rodou a cidade com a pasta no colo até a última assinatura.', undefined, { e: 4 }],
      ['Pôr a porta da cozinha no contrato', 2, 0.8, 'A porta saiu carregada por dois irmãos, com as alturas a lápis e tudo.', 'O comprador achou estranho e pediu desconto pela porta.']])
  ], [
    [5, 'Vendido. Na foto da assinatura há três irmãos, uma porta e você no canto.', { p: 2, b: 8, f: 4 }],
    [3, 'Vendido. {b} chorou na escada, {a} comprou o carro, e o terceiro mandou um abraço por escrito.', { p: 1.6, b: 5 }],
    [0, 'Não venderam. Mudaram para lá os três, e brigam pelo quarto da frente.', { b: 1, f: 2 }]]),
  A('im_volta', '{a} de volta', 'a segunda mudança', '{a} conhece você de outro negócio: {antes}. Agora a vida mudou de tamanho, e {1935?a primeira ligação|a primeira carta} foi para você.', [
    P('O que mudou', '{a} descreve a casa que quer: menor, mais perto, sem lembranças. Enquanto fala, elogia o tempo todo a casa de agora.', [
      ['Perguntar o que aconteceu', 2, 1, 'Os filhos saíram, e sobraram quatro pratos na pia por hábito. {a} quer uma casa onde um prato só não pareça pouco.', undefined, undefined, 'soube'],
      ['Mostrar cinco casas menores no mesmo dia', 1, 0.6, 'A quarta tinha uma varanda. {a} sentou nela sem pedir licença.', 'Na terceira, {a} pediu para parar e tomar um café.'],
      ['Sugerir reformar a que já tem', 1, 1, '{a} riu: "Você vive de vender e me diz para ficar?" Passou a confiar mais.', undefined, { f: 2 }, 'franco']]),
    P('Vender uma para comprar outra', 'O dinheiro da casa nova depende da venda da antiga, e as duas datas não combinam por seis semanas.', [
      ['Convencer os dois lados a esperar', 2, 0.65, '{1935?Você fez onze ligações e um bolo.|Você fez onze visitas e um bolo.} As datas se encontraram no meio.', 'Um lado esperou. O outro só ouviu.'],
      ['Guardar os móveis na sua garagem', 2, 1, 'Durante seis semanas, você teve dois sofás e um piano.', undefined, { e: 3 }, 'piano'],
      ['Procurar outra casa que possa esperar', 1, 1, 'Achou uma com menos sol e mais paciência.']])
  ], [
    [4, '{a} mudou. [piano?O piano desafinou na sua garagem, e {a} disse que ficou melhor.|Na estante nova cabem exatamente quatro pratos.] Já indicou você a três pessoas.', { p: 1.6, b: 9, f: 3 }],
    [2, '{a} mudou, com uma semana de hotel no meio.', { p: 1.2, b: 5 }],
    [0, '{a} ficou onde estava e mandou pintar a cozinha.', { b: 2 }]], { volta: 'bem' }),
  A('im_queixa', 'A queixa de {a}', 'a queixa antiga', '{a} não esqueceu {antes}. Mora hoje ao lado de um prédio que você precisa vender, e conversa com cada visita na calçada.', [
    P('A cadeira na calçada', '{a} pôs uma cadeira na calçada. Quem chega para ver o prédio ouve a história inteira, com data e hora.', [
      ['Levar outra cadeira e ouvir até o fim', 2, 1, 'Foram quarenta minutos. Em trinta e cinco, {a} tinha razão.', undefined, { e: 3 }, 'ouviu'],
      ['Receber as visitas pela porta de trás', 1, 0.5, 'Funcionou com quem não gosta de conversa.', '{a} mudou a cadeira de lugar.'],
      ['Pedir desculpa por escrito e deixar na porta', 1, 0.7, '{a} leu a carta em voz alta para a rua. Na segunda leitura, gostou.', '{a} corrigiu a carta de caneta vermelha e devolveu.']]),
    P('O que dá para consertar', '{a} quer uma coisa só: que alguém resolva o problema que ficou daquela vez.', [
      ['Consertar do seu bolso', 3, 1, 'O pedreiro levou dois dias. {a} fez almoço nos dois.', undefined, { p: -0.4 }],
      ['Achar quem devia ter consertado', 2, 0.55, 'Depois de nove telefonemas, a pessoa certa ficou com vergonha e foi.', 'A empresa mudou de nome e de telefone.'],
      ['Explicar que o prazo já passou', 0, 1, '{a} concordou com a cabeça e pôs mais uma cadeira na calçada.']])
  ], [
    [4, 'Na semana da venda, quem estava na cadeira recomendou você ao comprador. Era {a}.', { p: 1.6, b: 9, f: 4 }],
    [2, 'O prédio foi vendido. {a} ainda conta a história, agora com um final melhor.', { p: 1.2, b: 4 }],
    [0, 'O prédio ficou com outro corretor. A cadeira também.', { b: -3 }]], { volta: 'mal' }),
  A('im_sem_teto', 'A oferta redonda', 'a venda do casarão', 'Um casarão no centro, uma comissão de fazer conta duas vezes e uma compradora que só marca reunião de noite.', [
    P('A comissão no papel', 'Se fechar, são {$4} para você. {a}, que vende, já foi a três jantares. {b}, que compra, elogia tudo e assina nada.', [
      ['Pedir um sinal antes do próximo jantar', 2, 0.6, '{b} pagou o sinal com uma cara de quem perdeu uma aposta.', '{b} se ofendeu e sumiu por dois meses.', undefined, 'sinal'],
      ['Perguntar a outros vendedores sobre {b}', 2, 1, '{b} visita casarões há seis anos. Comprou dois. Desistiu de onze.', undefined, undefined, 'sabe'],
      ['Continuar indo aos jantares', 1, 1, 'A comida era excelente.', undefined, { f: 2, e: 2 }]]),
    P('Outro interessado', 'Um casal quer o casarão para abrir uma escola de música. Oferece menos, mas tem o dinheiro. {b} pede "só mais uma semana".', [
      ['Contar a {b} que há outra proposta', 2, 0.55, '{b} parou de comer no meio da sobremesa e pediu a caneta.', '{b} disse que não gosta de pressa e pediu a conta.'],
      ['Levar a proposta do casal a {a}', 2, 1, '{a} perguntou que instrumentos eles ensinam.', undefined, undefined, 'escola'],
      ['Dar a semana', 1, 0.4, 'Na sexta, {b} apareceu.', 'A semana virou três.']]),
    P('Na mesa de {a}', '[escola?{a} quer ouvir a escola tocar antes de decidir.|{a} está cansad{a:o|a} e quer um sim, de quem for.] É a última conversa.', [
      ['Defender a proposta menor e certa', 2, 1, 'Você cortou a própria comissão com a mão firme.', undefined, undefined, 'certa'],
      ['Apostar em {b} até o fim', 4, 0.35, '{b} assinou às onze da noite, com a caneta do restaurante.', '{b} encontrou um casarão maior.', { e: 4 }, 'aposta'],
      ['Pôr um prazo de dois dias para todos', 2, 0.6, 'Prazo faz milagre: chegaram duas propostas na mesma manhã.', 'Ninguém gosta de prazo. O telefone ficou quieto.']])
  ], [
    ['aposta', 'O casarão foi vendido pelo preço cheio. {b} já quer trocar as janelas.', { p: 4, b: 5, f: 5 }],
    [5, 'O casarão virou escola. {a} vai às terças ouvir as crianças errarem.', { p: 2.6, b: 8, f: 4 }],
    [3, 'Vendido, por menos do que se sonhou nos jantares.', { p: 1.8, b: 4 }],
    [0, 'Ninguém comprou. {a} fechou as janelas e você cancelou os jantares.', { b: -1, f: -3 }]]),
  A('im_mudo', 'O apartamento do vizinho barulhento', 'o apartamento do trombone', 'O apartamento é claro, barato e fica embaixo de {b}, que sapateia por saúde.', [
    P('Dois andares, um teto', '{a} quer vender e não aguenta mais. {b} sapateia às sete da manhã, por conselho médico, e mostra a receita a quem pedir.', [
      ['Subir e conhecer {b}', 2, 1, '{b} sapateia muito bem. Aceita mudar de hora se alguém assistir de vez em quando.', undefined, { f: 2 }, 'amizade'],
      ['Mostrar o apartamento só depois das nove', 1, 1, 'Silêncio absoluto. Dava para ouvir a consciência.', undefined, undefined, 'esconde'],
      ['Pedir um tapete grosso ao prédio', 1, 0.6, 'O tapete chegou. O sapateado virou chuva fina.', 'A reunião do prédio durou três horas e tratou da lixeira.']]),
    P('Quem moraria ali', 'Três pessoas querem visitar: uma enfermeira da noite, um professor de dança e um aposentado que gosta de silêncio.', [
      ['Levar primeiro o professor de dança', 3, 0.7, 'Ele ouviu o teto e corrigiu o compasso.', 'Ele achou o piso ruim para girar.'],
      ['Levar primeiro a enfermeira', 1, 0.5, 'Ela chega às oito, quando o sapateado acabou.', 'Naquele dia {b} atrasou o ensaio.'],
      ['Contar tudo aos três e ver quem volta', 2, 1, 'Voltou um só, e voltou com fita métrica.']])
  ], [
    ['esconde', 'Vendido. Na primeira manhã, às sete, {1935?o seu telefone tocou|bateram à sua porta}.', { p: 1, b: -3 }],
    [4, 'Vendido. Às quintas, o andar de baixo e o de cima ensaiam juntos.', { p: 1.4, b: 7, f: 4 }],
    [2, 'Vendido, com o horário do sapateado anexado ao contrato.', { p: 1.2, b: 4 }],
    [0, '{a} desistiu de vender e matriculou-se no sapateado.', { b: 1, f: 3 }]], { quando: q => q.ano >= 1950 }),
  A('im_parente', 'A casa de {x}', 'a casa de alguém seu', '{x} vai vender a casa e não quer outra pessoa cuidando disso. Também não quer ouvir quanto ela vale.', [
    P('O preço do coração', '{x} pede um terço a mais que qualquer casa da rua. "Você sabe o que esta casa tem", diz. Você sabe: a umidade do corredor.', [
      ['Mostrar o preço das vizinhas, uma por uma', 2, 0.6, '{x} fez as contas à mão e baixou o preço.', '{x} disse que as vizinhas não têm a sua mangueira.', { x: -3 }],
      ['Anunciar pelo preço de {x} por três meses', 1, 1, 'Três meses, duas visitas, um silêncio educado.', undefined, { x: 3 }, 'esperou'],
      ['Dar um jeito no corredor antes de tudo', 2, 1, 'Vocês pintaram juntos um fim de semana inteiro.', undefined, { p: -0.2, x: 6 }, 'pintou']]),
    P('A proposta na mesa da cozinha', 'Chegou uma oferta boa, abaixo do que {x} queria. {x} pergunta o que você faria.', [
      ['Dizer que aceitaria', 2, 0.75, '{x} olhou o teto, respirou e pediu a caneta.', '{x} ouviu e resolveu esperar o Natal.'],
      ['Voltar ao comprador e pedir um pouco mais', 2, 0.5, 'Subiu um pouco. {x} contou para a família inteira.', 'O comprador não gostou de voltar ao assunto.'],
      ['Responder que a decisão é só de {x}', 1, 1, '{x} levou nove dias e escreveu as razões num caderno.', undefined, { x: 2 }]]),
    P('A sua parte', 'Na hora da comissão, a família se divide: uns acham que você nem devia cobrar.', [
      ['Cobrar metade', 1, 1, 'Ninguém reclamou, o que na sua família é aplauso.', undefined, { p: 0.7, x: 2 }],
      ['Cobrar o de sempre', 1, 1, 'Trabalho é trabalho. O almoço de domingo ficou curto.', undefined, { p: 1.4, x: -7 }],
      ['Não cobrar', 2, 1, '{x} pagou de outro jeito: apareceu na sua casa com a cadeira de que você sempre gostou.', undefined, { x: 10, f: 3 }]])
  ], [
    [4, '{x} entregou a chave e pediu para ficar cinco minutos lá dentro. Você esperou no portão.', { b: 5, x: 5 }],
    [2, 'A casa foi vendida. {x} ainda passa na frente e conta as mudanças.', { b: 3 }],
    [0, '{x} desistiu. Vocês têm um corredor para pintar.', { x: 2 }]], { vida: 'parente' }),
  A('im_aluguel', 'O prédio de aluguel de {a}', 'o prédio dos doze aluguéis', '{a} herdou doze apartamentos alugados e um caderno. Quer alguém que cuide de todos.', [
    P('O caderno', 'No caderno há doze nomes, onze pagamentos e um desenho de peixe ao lado do apartamento 7.', [
      ['Bater na porta do 7', 2, 1, '{b} paga em peixe desde sempre. O pai de {a} adorava o acordo.', undefined, undefined, 'peixe'],
      ['Mandar uma carta igual para todos', 1, 1, 'Onze responderam. Do 7 veio um embrulho gelado.'],
      ['Subir todos os aluguéis de uma vez', 1, 0.4, 'Nove aceitaram, de cara feia.', 'Quatro avisaram que iam embora.', undefined, 'subiu']]),
    P('O telhado', 'Choveu dentro do 11 e do 12. {a} quer dividir o conserto entre os moradores.', [
      ['Convencer {a} a pagar', 2, 0.65, '{a} subiu no telhado, viu o céu por um buraco e entendeu.', '{a} disse que no tempo do pai não chovia.'],
      ['Pedir três orçamentos e mostrar a todos', 2, 1, 'O mais barato era do morador do 3, que é telhadista e ninguém sabia.'],
      ['Dividir o conserto, como {a} quer', 0, 1, 'Pagaram. Dois começaram a procurar outro lugar.']]),
    P('Um ano depois', '[subiu?Há apartamentos vazios.|O prédio está cheio.] {a} recebeu uma oferta para vender tudo a quem quer derrubar.', [
      ['Mostrar quanto os aluguéis rendem em dez anos', 2, 0.65, '{a} fez a conta três vezes e guardou a oferta numa gaveta.', '{a} só olhava o número grande.'],
      ['Procurar quem compre com os moradores dentro', 3, 0.5, 'Apareceu uma cooperativa. {b} fez parte da primeira reunião e levou peixe.', 'Ninguém quis comprar doze vizinhos.'],
      ['Cuidar da venda, com prazo para todos saírem', 1, 1, 'Você arranjou lugar para sete famílias.', undefined, { e: 3, p: 0.6 }]])
  ], [
    [5, '{a} ficou com o prédio e deu a você os doze contratos. O 7 continua pagando em peixe.', { p: 1.6, b: 9 }],
    [3, 'O prédio segue de pé e você cuida de metade dele.', { p: 1.1, b: 5 }],
    [0, 'O prédio foi vendido. O caderno ficou com você.', { p: 0.6, b: 1 }]], { rumo: 'aluguel' }),
  A('im_mansao', 'A casa que ninguém pode ver', 'a casa do portão alto', 'Uma casa enorme atrás de um portão alto. {a} quer vender sem placa, sem anúncio e sem que a rua saiba.', [
    P('Segredo com piscina', '{a} dá uma lista de quem não pode saber: a rua, os primos, o jornal. Sobra pouca gente com dinheiro.', [
      ['Levar pessoalmente a três nomes', 2, 0.7, 'Um deles pediu a planta antes de sentar.', 'Os três são primos de {a}. Você descobriu na terceira porta.'],
      ['Pedir que {a} corte a lista pela metade', 1, 1, '{a} riscou os primos. Manteve o jornal.', undefined, undefined, 'primos'],
      ['Convidar arquitetos para um lanche', 2, 0.6, 'Um deles tinha uma cliente que sonhava com aquele portão.', 'Vieram dezoito, comeram tudo e elogiaram o portão.']]),
    P('A visita de {b}', '{b} chega de carro emprestado, sapato gasto e perguntas muito boas. {a} quer que você dispense.', [
      ['Insistir em mostrar a casa toda', 3, 0.7, '{b} sabia o nome da árvore do jardim. Fez a oferta em pé.', '{b} queria só ver a biblioteca.'],
      ['Perguntar com educação se {b} pode pagar', 1, 1, '{b} riu e deixou o telefone do banco.'],
      ['Dispensar, como {a} pediu', 0, 1, 'Na semana seguinte, {b} comprou a casa do lado.']]),
    P('O detalhe do contrato', '{a} quer vender com uma condição: a árvore do jardim fica. [primos?Os primos já sabem, claro.|A rua já desconfia do movimento.]', [
      ['Pôr a árvore no contrato', 2, 0.8, 'Página quatro: uma mangueira, com nome e altura.', 'O comprador achou a árvore ótima e a cláusula péssima.'],
      ['Combinar de boca e apertar a mão', 1, 0.6, 'A palavra valeu.', 'Palavra não faz sombra.'],
      ['Convencer {a} a levar uma muda', 2, 0.6, '{a} saiu da casa com um vaso no colo.', 'A muda morreu na mudança.']])
  ], [
    [5, 'Vendida em silêncio. A rua só soube quando a piscina ganhou música.', { p: 3.4, b: 7, f: 3 }],
    [3, 'Vendida, com metade da rua no portão.', { p: 2.2, b: 4 }],
    [0, '{a} tirou a casa da sua mão. A rua soube na mesma tarde.', { b: -2, e: 3 }]], { rumo: 'alto' }),
  A('im_terra', 'O terreno sem canto', 'o terreno das três cercas', 'Um terreno barato, grande, com vista. Tem três cercas e quatro vizinhos que discordam de todas.', [
    P('Onde termina', 'A escritura fala de "uma pedra branca". Há onze pedras brancas.', [
      ['Contratar uma medição', 3, 1, 'A pedra certa era a que {b} usa de banco.', undefined, { p: -0.3 }, 'medido'],
      ['Perguntar ao vizinho mais velho', 2, 0.6, '{b} apontou sem levantar da pedra: "É esta."', '{b} lembrava de duas pedras e de um cavalo.'],
      ['Anunciar com "área aproximada"', 1, 1, 'Choveram perguntas. A primeira era sempre a mesma.']]),
    P('O banco de pedra', '{b} senta naquela pedra há quarenta anos para ver o sol cair. {a}, que vende, quer cercar tudo antes da venda.', [
      ['Deixar a pedra do lado de fora da cerca', 2, 0.75, 'Perdeu-se um metro e ganhou-se um vizinho.', '{a} contou o metro em dinheiro e não gostou.'],
      ['Combinar com {b} o direito de sentar', 2, 1, 'Virou papel assinado: das cinco às sete, todos os dias.', undefined, undefined, 'banco'],
      ['Cercar de uma vez', 0, 1, '{b} passou a sentar em cima da cerca.', undefined, { e: 2 }]]),
    P('Quem quer uma vista', 'Um casal quer construir. Uma empresa quer pôr um depósito. [medido?A medição está na mesa.|Os dois perguntam onde termina o terreno.]', [
      ['Defender o casal junto a {a}', 2, 0.7, '{a} lembrou que também começou com um terreno e uma barraca.', '{a} perguntou quem pagava mais.'],
      ['Fazer os dois lados disputarem', 3, 0.45, 'A empresa subiu, o casal também, e {a} pediu um copo de água.', 'Os dois cansaram no mesmo dia.'],
      ['Fechar com a empresa', 2, 1, 'O depósito tem uma janela só, virada para a estrada.', undefined, { f: -2 }]])
  ], [
    [5, 'Vendido. [banco?Na escritura nova há um banco de pedra com horário.|A escritura nova fala em metros, e ninguém mais conta pedras.]', { p: 2, b: 7 }],
    [3, 'Vendido, com uma cerca no lugar certo e duas por hábito.', { p: 1.5, b: 4 }],
    [0, 'Não se vendeu. O sol continua caindo de graça.', { b: 0 }]], { rumo: 'terra' })
];

const PEDE: { q: string; tem: string; diz: string[] }[] = [
  { q: 'terrea', tem: 'nenhum degrau', diz: ['traz a mãe, que não sobe mais escada', 'anda de bengala desde uma queda'] },
  { q: 'quintal', tem: 'quintal com muro', diz: ['tem dois cachorros que ninguém aceita', 'quer plantar couve e não aceita vaso'] },
  { q: 'silencio', tem: 'rua sem saída', diz: ['trabalha à noite e dorme de dia', 'acorda com qualquer barulho'] },
  { q: 'sol', tem: 'sol a manhã inteira', diz: ['tem um filho que tosse em parede úmida', 'lava roupa para fora e precisa secar'] },
  { q: 'galpao', tem: 'um galpão nos fundos', diz: ['conserta móveis em casa', 'está construindo um barco há nove anos'] },
  { q: 'escola', tem: 'escola na mesma calçada', diz: ['tem três filhos e sai às seis da manhã', 'leva a neta a pé para a aula'] },
  { q: 'quartos', tem: 'quatro quartos pequenos', diz: ['são seis em casa, com a sogra', 'prometeu um quarto a cada filho'] },
  { q: 'feira', tem: 'feira e padaria na porta', diz: ['faz tudo a pé e compra comida todo dia', 'cozinha para fora e sempre esquece um ingrediente'] }
];
const LUGAR = ['O da esquina', 'O da praça', 'O do fim da rua', 'O de portão azul', 'O perto da ponte', 'O atrás da igreja'];

export const IMOVEIS71: Pacote71 = {
  id: 'imoveis', ocupacoes: ['corretor_imoveis'], rotulo: 'A carteira', titulo: 'A sua carteira', oque: 'O imóvel difícil, quem volta e a comissão grande',
  anda: { nome: 'O negócio', mais: 'o negócio esquenta', muito: 'o negócio esquenta muito', menos: 'o negócio esfria', igual: 'o negócio fica como está', niveis: ['frio', 'morno', 'quente', 'perto de fechar'] },
  nome: ['a sua freguesia cresce', 'a sua freguesia encolhe'],
  pega: 'Pegar este imóvel',
  rumos: [
    { id: 'aluguel', nome: 'Cuidar de aluguéis', sobre: 'Prédios com inquilinos, telhados e donos ausentes. Paga menos por vez e dura anos.' },
    { id: 'alto', nome: 'Vender casas caras', sobre: 'Poucos negócios, donos difíceis e segredo. Quando fecha, a comissão é grande.' },
    { id: 'terra', nome: 'Terrenos e sítios', sobre: 'Cercas tortas, vizinhos antigos e papéis que falam de pedras.' }],
  arcos: ARCOS,
  ronda: (r, g) => {
    const needs = embaralha71(r, PEDE), nomes = embaralha71(r, LUGAR), ks = ['h', 'i', 'j'] as const;
    const pede = ks.map((_, k) => [needs[k * 2], needs[k * 2 + 1]]), sobra = needs.slice(6);
    const ordem = embaralha71(r, [0, 1, 2]), casas = ordem.map((c, k) => ({ tem: embaralha71(r, [...pede[c], k === 0 ? pede[(c + 1) % 3][0] : k === 1 ? pede[(c + 2) % 3][1] : sobra[0]]), nome: nomes[k] }));
    return {
      t: 'Três visitas, três chaves', x: 'Três pessoas procuram casa nesta semana, e você tem três chaves. Cada uma vê um imóvel só.', unico: true, botao: 'Marcar as visitas',
      mesa: casas.map(c => `${c.nome}: ${c.tem.map(t => t.tem).join(', ')}.`),
      cartas: ks.map((k, i) => ({ t: g(k), x: `${g(k)} ${r.pick(pede[i][0].diz)} e ${r.pick(pede[i][1].diz)}.`, ops: casas.map(c => {
        const n = pede[i].filter(p => c.tem.includes(p)).length;
        return { r: c.nome, custo: 0, vale: n === 2 ? 1 : n ? 0.3 : 0, deu: n === 2 ? r.pick(['fechou na segunda visita.', 'mediu a sala com passos e pediu a chave.', 'ligou para a família ali mesmo.']) : n ? r.pick(['gostou, mas faltava uma coisa.', 'voltou para ver de novo e não fechou.']) : r.pick(['agradeceu antes de entrar na cozinha.', 'olhou o relógio duas vezes.']) };
      }) }))
    };
  }
};
