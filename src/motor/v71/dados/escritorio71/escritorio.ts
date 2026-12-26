/** VIDA 71 · o escritório, do aprendiz ao gerente: o projeto, a disputa, quem leva o crédito. {c} chefia, {p} parceria, {r} quem disputa a vaga, {n} quem acabou de chegar. */
import { A71 as A, embaralha71, P71 as P, tira71, type Pacote71 } from './tipos';

const ARCOS = [
  A('es_porao', 'O arquivo do porão', 'o arquivo do porão', 'Mandaram você organizar o porão: vinte anos de pastas, uma lâmpada e nenhuma pressa. {c} chama isso de oportunidade.', [
    P('Vinte anos de papel', 'As pastas estão em ordem de altura. Alguém fez isso de propósito e se aposentou.', [
      ['Ler antes de arrumar', 2, 1, 'Na terceira tarde, você achou um contrato que a empresa paga há nove anos e ninguém usa.', undefined, { e: 2 }, 'contrato'],
      ['Arrumar por ano e acabar logo', 1, 1, 'Ficou bonito. {c} abriu a porta, viu e fechou.'],
      ['Procurar quem se aposentou', 2, 0.6, '{a} riu ao telefone: a ordem de altura tinha sentido, e explicou qual.', '{a} mudou de cidade e levou a explicação junto.', undefined, 'dono']]),
    P('Alguém desce a escada', '{r} soube do que você anda achando e desceu com dois cafés e muitas perguntas.', [
      ['Contar tudo e aceitar o café', 0, 1, 'O café estava bom. {r} subiu a escada de dois em dois degraus.', undefined, undefined, 'contou'],
      ['Dizer que só tem poeira', 1, 1, '{r} espirrou para confirmar.'],
      ['Pedir ajuda com as caixas pesadas', 2, 0.6, '{r} carregou onze caixas e largou o assunto na décima segunda.', '{r} lembrou de uma reunião.']]),
    P('Subir com a pasta', '[contrato?O contrato inútil está debaixo do seu braço.|Você tem uma lista do que dá para jogar fora.] {c} tem cinco minutos.', [
      ['Mostrar só uma folha, com a conta feita', 2, 1, '{c} leu duas vezes e pediu para você sentar.'],
      ['Contar a história toda desde a primeira caixa', 1, 0.5, 'Passaram vinte minutos, e {c} perguntou o que havia na caixa nove.', 'O telefone tocou na caixa quatro.'],
      ['Entregar por escrito e esperar', 1, 1, 'A resposta veio em três semanas: "Bom trabalho". Sublinhado.']])
  ], [
    [5, 'A empresa cancelou o contrato [contrato?que você achou|e outras três despesas esquecidas]. No porão agora há uma placa com o seu nome, meio de brincadeira.', { b: 9, c: 6, f: 4 }],
    [3, 'O porão virou o lugar onde se acha tudo, e você, quem sabe onde.', { b: 6, c: 3 }],
    [0, '{r} apresentou o achado na reunião. Você sabia de cor cada linha.', { b: 1, f: -3 }]], { quando: q => q.nivel <= 2 }),
  A('es_ideia', 'A ideia na boca de {r}', 'a ideia roubada', 'Na reunião, {r} apresentou a sua ideia com voz firme e um gráfico bonito. {c} adorou.', [
    P('O elogio errado', '{c} aperta a mão de {r}. {p}, do outro lado da mesa, olha para você e levanta uma sobrancelha.', [
      ['Completar a ideia ali mesmo, com o que {r} não sabe', 3, 0.65, 'Você explicou a parte difícil. {c} olhou de um para o outro e entendeu.', 'A voz saiu baixa, e alguém arrastou uma cadeira.', { e: 2 }, 'falou'],
      ['Esperar e conversar com {r} no corredor', 1, 0.6, '{r} disse que ia contar, claro que ia. Ficou da cor da parede.', '{r} disse que grandes ideias se parecem.', undefined, 'corredor'],
      ['Guardar para si e juntar os rascunhos', 1, 1, 'Você achou onze folhas com data, uma delas com marca de xícara.', undefined, undefined, 'rascunho']]),
    P('Quem vai fazer', 'A ideia virou projeto. {c} pôs {r} à frente e você "para ajudar". {r} não sabe por onde começar.', [
      ['Fazer a parte difícil e assinar cada folha', 2, 1, 'O seu nome aparece no canto de quarenta e duas páginas.', undefined, { e: 3 }, 'assinou'],
      ['Propor dividir por escrito, metade e metade', 2, 0.65, '{r} aceitou depressa, com alívio.', '{r} disse que papel é coisa de quem desconfia.'],
      ['Deixar {r} se virar', 1, 1, '{r} marcou quatro reuniões para decidir a cor da capa.']]),
    P('O dia da entrega', 'A diretoria quer ouvir quem fez. {r} pergunta, baixinho, se você fala ou se fala {r}.', [
      ['Falar você', 2, 0.75, 'Você falou doze minutos sem olhar o papel.', 'Você falou bem, e a luz acabou no minuto três.', { e: 2 }],
      ['Falar os dois, cada um a sua parte', 2, 1, '{r} fez a abertura e disse, em voz alta, de quem era a ideia.'],
      ['Deixar {r} falar', 0, 1, '{r} respondeu a primeira pergunta. Na segunda, procurou você com os olhos.']])
  ], [
    [6, 'O projeto saiu com o seu nome na primeira linha. {r} passou a dizer "como a gente pensou".', { b: 9, c: 4, f: 4 }],
    [3, 'O projeto saiu com dois nomes. {p} sabe a ordem certa deles.', { b: 5, c: 3 }],
    [0, '{r} ganhou uma sala. Você ganhou o hábito de datar rascunhos.', { b: 0, f: -4 }]], { quando: q => q.nivel >= 1 }),
  A('es_andar', 'A mudança de andar', 'a mudança de andar', 'A empresa vai do segundo para o quinto andar em um mês. Alguém precisa decidir onde senta cada um, e {c} olhou para você.', [
    P('O mapa das mesas', 'São trinta e uma pessoas, nove janelas e um banheiro com fama. {r} já marcou um lugar com o casaco.', [
      ['Perguntar a cada um o que não suporta', 2, 1, 'Saiu uma lista ótima: vento, cheiro de laranja, a risada do {1960?setor de vendas|balcão}.', undefined, { e: 3 }, 'lista'],
      ['Sortear na frente de todos', 1, 1, 'Ninguém gostou e ninguém pôde reclamar.', undefined, undefined, 'sorteio'],
      ['Dar as janelas a quem tem mais tempo de casa', 1, 0.7, 'Os antigos choraram de luz.', 'Dois antigos preferiam a parede.']]),
    P('Sobrou um armário', 'Na véspera, apareceu um armário trancado que não consta em lista nenhuma. {p} acha que é melhor não abrir.', [
      ['Abrir com {c} por perto', 2, 1, 'Dentro havia as fichas da primeira turma da empresa e um chapéu.', undefined, { f: 2 }, 'chapeu'],
      ['Levar fechado', 1, 1, 'Subiu pela escada, com quatro homens e uma opinião cada um.'],
      ['Perguntar em voz alta de quem é', 1, 0.5, '{a}, da portaria, tinha a chave no molho desde sempre.', 'Três pessoas disseram que era delas.']]),
    P('Segunda-feira, quinto andar', 'Metade da sala bate sol na cara, e o banheiro novo fica longe. Todos chegam ao mesmo tempo.', [
      ['Receber na porta com o mapa na mão', 2, 0.8, 'Em vinte minutos, todos sentados. {c} achou que seria até quinta.', 'O mapa estava de cabeça para baixo.'],
      ['Pôr café no meio da sala e deixar rodar', 2, 0.7, 'As mesas trocaram de dono sozinhas, e ficou melhor.', 'O café acabou antes de chegar o pessoal do fundo.'],
      ['Combinar uma troca geral daqui a três meses', 1, 1, 'Saber que muda acalmou até {r}.']])
  ], [
    [5, 'Em um mês, ninguém lembrava do segundo andar. [chapeu?O chapéu ficou na parede, e dá sorte em reunião.|{c} pede a você tudo o que precisa dar certo na segunda-feira.]', { b: 8, c: 8, f: 3 }],
    [3, 'Mudança feita, com dois ofendidos e uma planta perdida.', { b: 5, c: 3 }],
    [0, 'Metade voltou para as cadeiras velhas. O casaco de {r} continua na janela.', { b: 1, c: -4 }]], { quando: q => q.nivel >= 1 && q.nivel <= 3 && q.ano >= 1930 }),
  A('es_festa', 'A festa com pouco dinheiro', 'a festa da empresa', 'Pediram a você a festa de fim de ano. O dinheiro dá para sanduíche e meia banda.', [
    P('Meia banda', '{n} conhece um trio que toca de graça se puder dormir na sala de reunião. {r} sugere uma palestra.', [
      ['Aceitar o trio', 2, 0.65, 'Eram muito bons e roncavam em três vozes.', 'Eram dois, e um só tocava triângulo.', undefined, 'trio'],
      ['Perguntar quem sabe tocar alguma coisa', 2, 1, 'O tesoureiro toca acordeão. Ninguém fazia ideia.', undefined, undefined, 'tesoureiro'],
      ['Pedir mais dinheiro a {c}', 1, 0.4, '{c} abriu a carteira própria e pediu segredo.', '{c} sugeriu menos sanduíche.']]),
    P('O discurso', 'O dono avisou que vai discursar. No ano passado, durou uma hora e dez.', [
      ['Marcar o discurso para antes da comida', 2, 0.7, 'Fome ajuda a resumir: foram nove minutos.', 'Uma hora e quinze. Alguém comeu a toalha.'],
      ['Pedir a {a}, que trabalha com o dono, para cortar o texto', 2, 0.6, '{a} cortou quatro páginas e pôs uma piada.', '{a} achou curto e acrescentou uma poesia.'],
      ['Dar o microfone também ao pessoal da limpeza', 3, 0.6, 'A faxineira agradeceu em três frases e foi aplaudida de pé.', 'Ninguém quis falar depois do dono.', undefined, 'limpeza']])
  ], [
    [4, 'Falam da festa até junho. [tesoureiro?O tesoureiro foi convidado para dois casamentos.|{c} já perguntou o que você pensa para o ano que vem.]', { b: 5, c: 10, f: 5 }],
    [2, 'Foi uma boa festa, e sobrou sanduíche.', { b: 3, c: 5 }],
    [0, 'A festa acabou às nove. Os sanduíches duraram até quarta.', { b: 0, c: -2 }]], { quando: q => q.nivel <= 2 }),
  A('es_zero', 'O zero a mais', 'as cinco mil cadeiras', 'Era para comprar quinhentas cadeiras. Chegaram cinco mil, e a fila de caminhões dá a volta no quarteirão.', [
    P('De quem é o zero', 'No pedido há três rubricas: a de {r}, a de {n} e a sua. O zero foi escrito com outra caneta.', [
      ['Resolver os caminhões primeiro', 2, 1, 'Um galpão de escola ficou com oitocentas por um mês. A rua reabriu.', undefined, { e: 4 }],
      ['Procurar a caneta', 1, 0.6, 'Era a caneta do balcão. Qualquer um assinaria com ela.', 'Todo mundo escondeu a caneta.'],
      ['Assumir na frente de todos', 2, 1, 'Fez-se um silêncio. {n} respirou pela primeira vez no dia.', undefined, { c: 5 }, 'assumiu']]),
    P('{n} confessa', '{n} procura você na escada: o zero era {n:dele|dela}, por engano, às sete da noite, na segunda semana de trabalho.', [
      ['Ir junto contar a {c}', 2, 0.8, '{c} contou o próprio zero, de quando começou. Eram geladeiras.', '{c} ouviu sem piscar e pediu para fechar a porta.', undefined, 'junto'],
      ['Guardar segredo', 1, 1, '{n} passou a chegar antes de você todos os dias.', undefined, undefined, 'segredo'],
      ['Mandar {n} contar sem você', 1, 1, '{n} foi, voltou e lavou o rosto.']]),
    P('Quatro mil e quinhentas cadeiras', 'O fabricante aceita de volta metade. O resto é da empresa.', [
      ['Vender para escolas e igrejas', 3, 0.65, 'Uma paróquia levou trezentas e rezou por vocês.', 'Escola compra em fevereiro. Era agosto.', { e: 2 }],
      ['Alugar para festas', 2, 0.6, 'Toda sexta saem cadeiras e voltam cadeiras com confete.', 'Voltaram com chiclete.'],
      ['Devolver metade e guardar o resto', 1, 1, 'O depósito virou uma plateia vazia.']])
  ], [
    [6, 'A empresa lucrou com o erro. {n} hoje confere os zeros de todo mundo, e o seu nome abre portas.', { b: 9, c: 8, f: 4 }],
    [3, 'O prejuízo ficou pequeno. Ninguém mais compra nada em pé.', { b: 5, c: 4 }],
    [0, 'Ainda há cadeiras no corredor. Quem vem de fora elogia.', { b: 0, c: -3 }]], { quando: q => q.nivel >= 2 && q.ano >= 1930 }),
  A('es_vaga', 'Uma vaga, dois nomes', 'a disputa da vaga', 'Vai abrir uma vaga acima da sua. Na lista de {c} há dois nomes: o seu e o de {r}.', [
    P('A lista de {c}', '{c} avisa que decide em um ano e que prefere não ver briga. {r} já trocou de corte de cabelo.', [
      ['Pedir a {c} que diga o que falta em você', 2, 1, '{c} foi {c:franco|franca}: você resolve tudo e não conta a ninguém.', undefined, undefined, 'falta'],
      ['Propor a {r} uma disputa limpa', 1, 0.7, '{r} apertou a sua mão, surpres{r:o|a}.', '{r} apertou a sua mão e contou a história a {c} de outro jeito.', undefined, 'limpa'],
      ['Ficar até mais tarde todos os dias', 1, 1, 'A luz da sua mesa virou referência no corredor.', undefined, { e: 5 }]]),
    P('Um tropeço de {r}', '{r} perdeu o prazo de um cliente grande. Só você e {p} sabem, e a segunda-feira vem aí.', [
      ['Ajudar a refazer no fim de semana', 2, 0.8, 'Terminaram no domingo à noite, com pizza na calculadora.', 'Terminaram, e o cliente já tinha notado.', { e: 3 }, 'ajudou'],
      ['Não fazer nada', 1, 1, 'O cliente ligou para {c} às oito e cinco.'],
      ['Contar a {c}', 1, 0.45, '{c} agradeceu e anotou.', '{c} agradeceu e anotou também o seu nome.', undefined, 'contou']]),
    P('A última conversa', '[falta?Desta vez você tem o que contar.|{c} pede que você fale de si por dez minutos.] {r} espera do lado de fora.', [
      ['Falar do que o grupo fez, com nomes', 2, 0.75, '{c} notou quantos nomes você sabia.', '{c} perguntou: "E você, onde estava?"'],
      ['Mostrar resultados, número por número', 2, 0.65, 'Os números falaram mais alto que o corte de cabelo.', 'Na quarta tabela, {c} olhou a janela.'],
      ['Dizer o que você mudaria no cargo', 3, 0.5, '{c} pediu para repetir a segunda parte, com caneta na mão.', '{c} gosta do cargo como é. Foi {c:ele|ela} quem criou.']])
  ], [
    ['contou', 'A vaga ficou aberta mais um ano. {c} disse que falta confiança no andar.', { b: 1, c: -8 }],
    [5, '{c} vai propor o seu nome na próxima promoção. [ajudou?{r} foi quem primeiro deu parabéns.|{r} pediu transferência de mesa.]', { b: 11, c: 5, f: 5 }],
    [3, '{c} ficou em dúvida até o fim. O seu nome continua na lista.', { b: 6, c: 2 }],
    [0, '{r} ficou com a preferência de {c}. O corte de cabelo ajudou.', { b: 0, f: -4 }]], { quando: q => q.nivel >= 1 && q.nivel <= 3, peso: 2 }),
  A('es_cliente', 'Só fala com você', 'o cliente difícil', '{a} grita com todo mundo, menos com você. É {a:o|a} maior cliente da empresa, e ninguém entende.', [
    P('Todo dia às dez', '{a} chama você por qualquer motivo: o prazo, a cor do papel, o tempo. {c} está encantad{c:o|a}.', [
      ['Ouvir até descobrir o motivo de verdade', 2, 1, '{a} perdeu dinheiro uma vez porque alguém disse "deixa comigo".', undefined, { e: 3 }, 'motivo'],
      ['Marcar um horário fixo por semana', 2, 0.65, 'Quintas, às dez. {a} passou a trazer uma lista.', 'Quintas às dez, e também nos outros dias.', { e: -1 }],
      ['Passar {a} para {p}', 0, 0.4, '{p} é do mesmo time. Conversam de tudo.', '{a} pediu você de volta em onze minutos.']]),
    P('O erro que {a} ainda não viu', 'A conta de {a} saiu errada por três meses. A empresa recebeu a mais. {c} sugere esperar que {a} perceba.', [
      ['Contar antes que {a} veja', 3, 0.75, '{a} ficou em silêncio e disse: "Finalmente alguém".', '{a} gritou com você pela primeira vez.', { e: 2 }, 'contou'],
      ['Convencer {c} a devolver', 2, 0.6, '{c} assinou a devolução e pôs a culpa na máquina.', '{c} disse que ia pensar e pensou um mês.'],
      ['Esperar', 0, 1, '{a} chegou na quinta com três recibos na mão.']])
  ], [
    [4, '{a} renovou por cinco anos e [motivo?mandou dizer que com você pode ser "deixa comigo".|pôs o seu nome no contrato.]', { b: 10, c: 6, f: 3 }],
    [2, '{a} continua cliente e grita um pouco menos com os outros.', { b: 5, c: 2 }],
    [0, '{a} foi gritar em outra empresa.', { b: -2, c: -3 }]]),
  A('es_novato', '{n} na mesa do lado', 'os primeiros meses de quem chegou', 'Pediram que você ensine {n}. Ninguém ensinou você, então não há modelo a seguir.', [
    P('A primeira semana', '{n} anota tudo, inclusive o que você resmunga.', [
      ['Dar uma tarefa inteira, pequena e de verdade', 2, 0.75, '{n} fez, errou no fim e achou o próprio erro.', '{n} fez a tarefa da mesa ao lado.', undefined, 'inteira'],
      ['Explicar tudo em dois dias', 1, 1, 'O caderno de {n} acabou na quarta-feira.', undefined, { e: 2 }],
      ['Mandar observar', 0, 1, '{n} sabe exatamente quantas vezes você toma café.']]),
    P('{n} descobre um atalho', '{n} faz em uma hora o que você faz em um dia. Mostrou primeiro a você, um pouco sem jeito.', [
      ['Aprender o atalho e dizer de quem é', 3, 0.9, 'Você contou na reunião, com o nome de {n} na primeira frase.', 'O atalho funcionava só na mesa de {n}.', undefined, 'disse'],
      ['Pedir a {n} para não espalhar por enquanto', 0, 1, '{n} concordou e parou de mostrar as coisas.'],
      ['Testar um mês antes de contar', 2, 1, 'Funcionou em 29 dias. No trigésimo também.']]),
    P('Uma proposta para {n}', 'Outra empresa chamou {n}. {n} pergunta a você, e só a você, se deve ir.', [
      ['Dizer com franqueza o que {n} teria aqui', 2, 1, 'Vocês fizeram duas colunas num guardanapo.', undefined, undefined, 'guardanapo'],
      ['Pedir a {c} que cubra a proposta', 2, 0.5, '{c} cobriu metade e deu um título comprido.', '{c} disse que ninguém é insubstituível, olhando para você.'],
      ['Dizer que fique', 1, 1, '{n} ficou. De vez em quando, olha pela janela.']])
  ], [
    [6, '{n} cresceu depressa e conta para todo mundo com quem aprendeu.', { b: 8, c: 8, f: 5 }],
    [3, '{n} já não pergunta nada. Você sente um pouco de falta.', { b: 5, c: 4 }],
    [0, '{n} foi embora numa sexta e deixou o caderno.', { b: 1, f: -2 }]], { quando: q => q.nivel >= 2 }),
  A('es_filial', 'Três meses para abrir uma filial', 'a filial nova', 'A empresa vai abrir uma filial e mandou você montar tudo: a sala, a equipe e o primeiro mês.', [
    P('Uma sala vazia', 'A sala tem uma tomada, uma goteira e {a}, que veio com o aluguel e sabe tudo sobre a cidade.', [
      ['Contratar {a} no primeiro dia', 2, 0.8, '{a} arrumou mesa, pintor e três clientes até a sexta.', '{a} arrumou três primos.', undefined, 'local'],
      ['Copiar a matriz, mesa por mesa', 1, 1, 'Ficou igual, até a planta torta.'],
      ['Abrir a porta logo, com o que tem', 2, 0.5, 'O primeiro cliente segurou a escada para trocar a lâmpada.', 'O primeiro cliente perguntou se já tinham aberto.', { e: 3 }]]),
    P('A matriz liga', '{c} quer resultado no segundo mês. A filial ainda está aprendendo os nomes das ruas.', [
      ['Mandar os números crus e pedir mais um mês', 2, 0.65, '{c} leu, suspirou e deu o mês.', '{c} mandou {r} para "ajudar".', undefined, 'cru'],
      ['Enfeitar o relatório', 1, 1, 'O relatório ficou melhor que a filial.', undefined, { e: 3 }, 'enfeite'],
      ['Convidar {c} para passar dois dias', 3, 0.55, '{c} vendeu para um cliente pessoalmente e voltou contando.', 'Choveu na mesa em que puseram {c}.']]),
    P('Quem fica no comando', 'Chegou a hora de voltar. A filial precisa de alguém, e há dois nomes: {a} e {b}, que a matriz mandou.', [
      ['Defender {a}', 2, 0.75, '{a} ganhou a chave que já tinha.', 'A matriz achou {a} "local demais".'],
      ['Defender {b}', 1, 1, '{b} pediu um mapa e a senha do cofre.'],
      ['Pôr os dois, um para dentro e outro para fora', 3, 0.6, '{b} cuida do papel, {a} cuida da porta. Funciona.', 'Os dois passaram a cuidar um do outro.']])
  ], [
    ['enfeite', 'A filial abriu bem no papel. No ano seguinte alguém comparou os dois, e perguntou por você.', { b: -3, c: -4 }],
    [5, 'A filial fechou o ano no azul. Na parede há uma foto da goteira, com o seu nome embaixo.', { p: 1.2, b: 10, c: 4, f: 5 }],
    [3, 'A filial anda. Devagar, mas com porta própria.', { p: 0.6, b: 6 }],
    [0, 'A filial fechou no inverno. {a} continua sabendo tudo sobre a cidade.', { b: -2, f: -3 }]], { quando: q => q.nivel >= 3 }),
  A('es_corte', 'Dois nomes até sexta', 'a lista de dois nomes', 'A empresa precisa cortar dois empregos do seu setor. {c} quer os nomes na sexta e pede que não vaze.', [
    P('A conta', 'Nove pessoas. Você sabe o nome dos filhos de seis.', [
      ['Procurar onde mais dá para cortar', 3, 0.6, 'Duas viagens, um aluguel e a assinatura de uma revista que ninguém lê: quase dois salários.', 'Você cortou o café e só fez inimigos.', { e: 4 }, 'cortou'],
      ['Escrever a lista e não dormir', 1, 1, 'Você reescreveu os nomes onze vezes, sempre a lápis.', undefined, { e: 7 }],
      ['Devolver a pergunta: por que dois?', 2, 0.5, '{c} foi ver e voltou com um.', '{c} respondeu que a conta era de outra pessoa.']]),
    P('Alguém adivinhou', '{p} viu a sua cara e perguntou sem rodeio: "Sou eu?".', [
      ['Dizer o que pode e o que não pode contar', 2, 1, '{p} agradeceu e não contou a ninguém.', undefined, undefined, 'claro'],
      ['Desconversar', 0, 1, 'Na manhã seguinte, nove pessoas estavam limpando gavetas.', undefined, { c: -5 }],
      ['Abrir a situação para a equipe toda', 3, 0.45, 'Quatro aceitaram trabalhar menos horas. Ninguém saiu.', '{c} ouviu pela porta.', { e: 3 }, 'abriu']]),
    P('Sexta-feira', '[abriu?A equipe espera do lado de fora.|A sua porta está fechada.] {c} estende a mão para receber o papel.', [
      ['Entregar o plano sem nomes', 3, 0.55, '{c} leu até o fim e guardou na pasta de cima.', '{c} pediu os nomes outra vez, mais devagar.'],
      ['Entregar os nomes e brigar por um bom acerto', 2, 1, 'Os dois saíram com meses pagos e uma carta sua.', undefined, { f: -4 }, 'nomes'],
      ['Entregar os nomes', 1, 1, 'Levou quatro minutos.', undefined, { f: -7, c: -4 }, 'nomes']])
  ], [
    ['nomes', 'Dois saíram. Um deles arranjou emprego com a carta que você escreveu, e mandou um cartão.', { b: 3, f: -2 }],
    [6, 'Ninguém saiu. A empresa copiou o plano em outros setores e esqueceu de dizer de quem era. A sua equipe não esqueceu.', { b: 8, c: 12, f: 6 }],
    [3, 'Saiu uma pessoa, que já queria sair.', { b: 4, c: 3 }],
    [0, 'Os nomes vieram de cima, na segunda-feira. Um deles era de alguém que confiava em você.', { b: -2, c: -8 }]], { quando: q => q.nivel >= 4 }),
  A('es_volta', '{a} do outro lado da mesa', 'a negociação de antes', 'A empresa vai negociar com outra, e quem representa a outra é {a}, que conhece você: {antes}.', [
    P('O aperto de mão', '{a} abre um sorriso grande demais para uma reunião. {c} percebe e fica com a testa franzida.', [
      ['Contar a {c} de onde se conhecem', 2, 1, '{c} relaxou a testa: "Então use isso direito".', undefined, undefined, 'contou'],
      ['Tratar {a} como qualquer um', 1, 1, '{a} entendeu na segunda frase e entrou no jogo.'],
      ['Combinar um café antes da próxima reunião', 2, 0.55, 'No café, {a} disse qual é o número que não pode passar.', 'Alguém da outra empresa tomava café na mesa de trás.', undefined, 'cafe']]),
    P('O último número', 'Faltam poucos números para fechar. {a} baixou o que podia. {c} quer mais um pouco.', [
      ['Defender o que {a} já ofereceu', 2, 0.75, '{c} fez a conta de novo e viu que era bom.', '{c} perguntou de que lado da mesa você estava.'],
      ['Pedir mais um pouco, por educação', 2, 0.5, '{a} riu e deu meio ponto.', '{a} parou de rir.'],
      ['Trocar preço por prazo', 3, 0.65, 'Os dois lados acharam que ganharam. É o melhor tipo de acordo.', 'O prazo era justamente o problema.']])
  ], [
    [4, 'Fecharam. {a} mandou uma garrafa com um cartão: "Como nos velhos tempos".', { p: 0.8, b: 9, c: 3, f: 3 }],
    [2, 'Fecharam no preço de sempre, com menos reunião que de costume.', { b: 5 }],
    [0, 'A outra empresa fechou com outra pessoa. {a} mandou lembranças.', { b: 0 }]], { volta: 'bem', quando: q => q.nivel >= 2 }),
  A('es_amigo', '{x} quer a vaga', 'a vaga de alguém seu', 'Abriu uma vaga no seu setor. {x} pediu que você fale bem.', [
    P('O pedido', '{x} faz falta em qualquer festa e chega atrasad{x:o|a} em tudo há anos. Precisa do emprego de verdade.', [
      ['Falar a {c} o bom e o ruim', 2, 1, '{c} riu do ruim e marcou a conversa.', undefined, { x: 2 }, 'franco'],
      ['Falar só o bom', 2, 0.7, '{c} marcou para as nove. {x} chegou às nove.', '{c} marcou para as nove. {x} chegou às dez.', { x: 5 }],
      ['Dizer a {x} que prefere não misturar', 0, 1, '{x} disse que entendia, sem entender.', undefined, { x: -7 }, 'fora']]),
    P('[fora?{x} entrou sem você|A primeira segunda-feira]', '[fora?{x} se inscreveu por conta própria e passou. Agora|Deu certo, e agora] {x} senta a quatro mesas da sua e {c} olha o relógio às nove e quinze.', [
      ['Buscar {x} em casa por um mês', 3, 0.8, 'No mês seguinte, era {x} quem buzinava na sua porta.', 'Agora chegam atrasados os dois.', { e: 3, x: 3 }],
      ['Deixar que {c} resolva', 1, 1, '{c} teve uma conversa curta. {x} comprou um despertador.'],
      ['Avisar que a próxima é com você', 2, 0.6, '{x} levou a sério, pela primeira vez desde a escola.', '{x} riu, e {c} estava atrás.', { x: -3 }]])
  ], [
    [4, '{x} virou uma das melhores pessoas do setor e ainda anima a sexta-feira.', { b: 7, c: 6, x: 8, f: 4 }],
    [2, '{x} se ajeitou. Almoçam juntos às quartas.', { b: 3, x: 4 }],
    [0, '{x} saiu depois de quatro meses. Ficou um silêncio entre vocês, dos que passam.', { b: -2, x: -6 }]], { vida: 'amigo', quando: q => q.nivel >= 2 }),
  A('es_equipes', 'Duas salas que não se falam', 'as duas salas', 'Vendas e entregas não se falam desde um almoço de 6 anos atrás. Os pedidos passam por baixo da porta.', [
    P('O almoço', 'Cada sala conta o almoço de um jeito. Nas duas versões há uma travessa de peixe.', [
      ['Ouvir uma pessoa de cada sala, em separado', 2, 1, 'O peixe era de {a}, de vendas. {b}, de entregas, comeu achando que era da casa.', undefined, { e: 2 }, 'peixe'],
      ['Juntar todos numa reunião', 1, 0.4, 'Alguém riu, e foi contagioso.', 'Sentaram em lados opostos, por setor e por peso.'],
      ['Trocar duas mesas de sala', 2, 0.65, 'Em duas semanas, os trocados eram espiões dos dois lados, e muito úteis.', 'Os trocados almoçam sozinhos.']]),
    P('Um pedido urgente', 'Um cliente grande precisa das duas salas trabalhando juntas até quinta.', [
      ['Pôr {a} e {b} na mesma mesa', 3, 0.6, 'Às onze da noite, {b} foi buscar comida. Trouxe peixe.', 'Trabalharam em silêncio, de costas.'],
      ['Ficar no meio, levando recado', 2, 1, 'Você andou onze quilômetros sem sair do prédio.', undefined, { e: 5 }],
      ['Pedir prazo ao cliente', 0, 1, 'O cliente deu dois dias e um conselho.']])
  ], [
    [4, 'Derrubaram a parede entre as salas. No almoço de sexta, cada um leva o próprio peixe.', { b: 9, c: 9, f: 4 }],
    [2, 'Já se cumprimentam. Os pedidos passam pela porta aberta.', { b: 5, c: 4 }],
    [0, 'O vão embaixo da porta foi alargado.', { b: 0, c: -2 }]], { rumo: 'gente' }),
  A('es_conta', 'A conta que ninguém confere', 'a conta de sempre', 'Todo mês sai uma despesa chamada "diversos", com o mesmo valor redondo. Ela é mais velha que você na empresa.', [
    P('Diversos', '{c} diz que sempre foi assim. {a}, da tesouraria, assina sem olhar.', [
      ['Pedir os papéis dos três últimos anos', 2, 0.75, 'Vieram trinta e seis recibos de um depósito que não existe mais.', 'Vieram os papéis de outro prédio.', undefined, 'recibos'],
      ['Seguir o dinheiro até o endereço', 3, 0.6, 'No endereço há uma padaria. O padeiro recebe o dinheiro e nunca soube por quê.', 'O endereço era um terreno com uma cabra.', { e: 2 }, 'padaria'],
      ['Cortar a despesa e ver quem reclama', 2, 0.55, 'Ninguém reclamou. Esse foi o problema.', 'Reclamou o dono, em pessoa.']]),
    P('Quem abriu a conta', 'A primeira assinatura é do fundador, já falecido. O sobrinho dele é seu diretor.', [
      ['Levar a história inteira à diretoria', 2, 0.65, 'O sobrinho riu: o tio devia pão fiado desde a guerra e nunca esqueceu.', 'O sobrinho fechou a pasta com muito cuidado.'],
      ['Levar a {c} e deixar que {c} decida', 1, 1, '{c} agradeceu e apresentou como descoberta do setor.'],
      ['Propor transformar em doação às claras', 3, 0.7, 'O "diversos" virou o pão da creche, com nome e recibo.', 'Pediram um estudo sobre o pão.']])
  ], [
    [5, 'A conta fechou certa pela primeira vez em trinta anos. Agora mandam a você tudo o que não fecha.', { b: 9, c: 3, f: 3 }],
    [3, 'A despesa acabou. O padeiro mandou uma torta.', { b: 6, f: 2 }],
    [0, 'O "diversos" continua. Mudou de nome para "outros".', { b: 1 }]], { rumo: 'numeros' }),
  A('es_galpao', 'O galpão de quinta-feira', 'o galpão', 'Toda quinta, o galpão para por três horas e ninguém explica. A diretoria quer saber o motivo e escolheu você.', [
    P('Quinta, às duas', 'Às duas em ponto, os carregadores sentam. {a}, que manda ali, diz que é "manutenção".', [
      ['Passar a quinta inteira no galpão', 2, 1, 'O único elevador esquenta e precisa esfriar. Pediram outro há quatro anos.', undefined, { e: 2 }, 'elevador'],
      ['Perguntar na hora do lanche', 2, 0.65, 'Entre um pão e outro, contaram do elevador e do pedido engavetado.', 'O lanche ficou muito silencioso.', undefined, 'elevador'],
      ['Cronometrar e escrever o relatório', 1, 1, 'Três horas e quatro minutos. O relatório não diz por quê.']]),
    P('Elevador ou gente', '[elevador?O elevador novo custa caro.|A diretoria pensa em trocar a equipe.] Há quem prefira contratar menos gente e exigir mais.', [
      ['Provar quanto custam as quintas paradas', 3, 0.7, 'As quintas de um ano pagavam o elevador e sobrava troco.', 'Alguém somou de outro jeito.'],
      ['Mudar a ordem do trabalho para o elevador descansar', 2, 0.75, 'O pesado de manhã, o leve à tarde. Pararam quarenta minutos.', 'O pesado chega sempre à tarde.'],
      ['Levar o diretor para subir as caixas uma quinta', 3, 0.5, 'Ele subiu quatro e assinou o pedido no chão.', 'Ele mandou o motorista.']])
  ], [
    [5, 'Elevador novo, com fita na inauguração. {a} cortou a fita e pôs a tesoura na sua mão.', { b: 9, c: 7, f: 4 }],
    [3, 'As quintas têm uma hora parada, e todo mundo sabe o motivo.', { b: 5, c: 3 }],
    [0, 'O elevador parou de vez numa segunda-feira.', { b: 0, c: -3 }]], { rumo: 'operacao', quando: q => q.ano >= 1930 })
];

type C = [t: string, x: string, ja: [number, string], amanha: [number, string], pergunta: [number, string]];
/** A pilha de quem está começando: três cabem hoje. */
const PILHA: C[] = [
  ['Um bilhete sem nome', '"Preciso disso para ontem." Sem assinatura, sem dizer o quê.', [0.1, 'você fez uma coisa. Era outra.'], [0.2, 'ninguém cobrou.'], [1, 'a letra era de {p}, e "isso" era um carimbo.']],
  ['A sala da reunião das três', 'Faltam cadeiras, e {c} recebe visita.', [1, 'cadeiras no lugar às duas e cinquenta.'], [0, 'a visita sentou no braço do sofá.'], [0.3, 'enquanto você perguntava, deu três horas.']],
  ['As pastas do ano passado', '{r} disse que é urgente. As pastas esperam desde janeiro.', [0.3, 'ficaram lindas. Ninguém abriu.'], [1, 'ninguém notou, nem {r}.'], [0.5, '{r} admitiu que não era tão urgente.']],
  ['O troco do correio', 'Sobrou dinheiro, e o recibo diz outro valor.', [1, 'você achou a diferença: um selo trocado.'], [0.2, 'no dia seguinte, ninguém lembrava.'], [0.7, '{p} mostrou onde o recibo costuma errar.']],
  ['Uma encomenda na portaria', 'Está em nome de alguém que saiu da empresa.', [0.3, 'você carregou até o terceiro andar, e de volta.'], [0.4, 'ficou atravessada na portaria.'], [1, 'a portaria tinha o endereço novo.']],
  ['O relógio da parede', 'Está vinte minutos adiantado, e todos saem por ele.', [0.6, 'acertado. Você perdeu alguns amigos.'], [0.7, 'mais um dia de vinte minutos.'], [0.4, '{c} não sabia. Agora sabe.']],
  ['Uma ligação para {c}', 'Uma pessoa nervosa insiste em falar agora. {c} pediu para não ser incomodad{c:o|a}.', [0.3, '{c} atendeu com cara de quem anota nomes.'], [0, 'a pessoa apareceu pessoalmente.'], [1, 'você perguntou o assunto: era a filha de {c}.']],
  ['Duzentos envelopes', 'Precisam sair hoje, e falta metade dos endereços.', [0.8, 'saíram cem hoje e cem na confiança.'], [0, 'o correio fechou às cinco.'], [1, '{p} tinha a outra metade da lista na gaveta.']],
  ['A planta do corredor', 'Alguém deixou um recado: "regar". A terra está encharcada.', [0, 'ela não resistiu a tanto carinho.'], [1, 'a planta agradeceu a folga.'], [0.6, 'seis pessoas regavam, uma por dia.']],
  ['A cópia do contrato', 'O cliente chega em uma hora. A cópia tem uma página repetida e uma faltando.', [1, 'você achou a página sete dentro da oito.'], [0, 'o cliente leu a página repetida duas vezes.'], [0.4, '{c} disse: "Resolva".']],
  ['Um elogio por escrito', 'Um cliente agradeceu {n}, que nem ficou sabendo.', [0.9, 'você pregou no mural, e {n} ficou da cor do mural.'], [0.4, 'o elogio chegou um pouco frio.'], [0.5, '{p} achou que devia ser lido em voz alta.']],
  ['A chave que não abre', 'Uma chave sem etiqueta, na sua mesa, desde segunda.', [0.2, 'você testou dezenove portas.'], [0.6, 'na quinta, alguém perguntou por ela.'], [1, 'era do armário de {n}, que estava sem almoço.']]
];
const DOTES: { d: string; diz: string; t: string; x: string; bom: string; mau: string }[] = [
  { d: 'numero', diz: 'soma de cabeça e confere três vezes', t: 'A conta que não bate', x: 'Faltam centavos em quarenta páginas.', bom: 'achou os centavos na página 31.', mau: 'achou outros centavos, a mais.' },
  { d: 'conversa', diz: 'faz amizade até com quem veio reclamar', t: 'O cliente furioso', x: 'Está na sala de espera e já dobrou três revistas.', bom: 'desceu com o cliente, os dois rindo.', mau: 'respondeu com um regulamento.' },
  { d: 'texto', diz: 'escreve cartas que os outros guardam', t: 'A carta de desculpas', x: 'Vai para duzentos clientes e precisa parecer sincera.', bom: 'escreveu oito linhas. Vinte clientes responderam.', mau: 'escreveu três páginas e culpou o tempo.' },
  { d: 'ordem', diz: 'sabe onde está tudo, até o que perderam', t: 'O estoque de cabeça para baixo', x: 'Ninguém acha nada desde a chuva.', bom: 'etiquetou até a escada.', mau: 'mudou o caos de lugar.' },
  { d: 'coragem', diz: 'diz não sem levantar a voz', t: 'O fornecedor que sempre sobe o preço', x: 'Vem na quinta, com um sorriso e uma tabela nova.', bom: 'manteve o preço e ainda ganhou um calendário.', mau: 'aceitou a tabela e comprou o dobro.' },
  { d: 'novidade', diz: 'aprende qualquer máquina em uma tarde', t: 'A máquina que chegou sem manual', x: 'Pisca, apita e já engoliu uma folha.', bom: 'fez a máquina funcionar e devolver a folha.', mau: 'desligou e disse que era defeito.' }
];
export const ESCRITORIO71: Pacote71 = {
  id: 'escritorio', ocupacoes: ['jovem_aprendiz', 'estagio_adm', 'recepcionista', 'aux_adm', 'assistente_adm', 'analista_adm', 'analista_rh', 'coordenador_adm', 'gerente_adm'], rotulo: 'O projeto', titulo: 'O seu projeto', oque: 'O que está nas suas mãos, e quem leva o crédito',
  anda: { nome: 'O projeto', mais: 'o projeto anda', muito: 'o projeto anda muito', menos: 'o projeto recua', igual: 'o projeto fica como está', niveis: ['no papel', 'andando', 'bem encaminhado', 'quase pronto'] },
  nome: ['a sua avaliação sobe', 'a sua avaliação cai'],
  pega: 'Ficar com isto',
  rumos: [
    { id: 'gente', nome: 'Cuidar de gente', sobre: 'Brigas antigas, equipes novas, quem entra e quem sai.' },
    { id: 'numeros', nome: 'Cuidar dos números', sobre: 'Despesas sem dono, contas redondas demais e o que ninguém confere.' },
    { id: 'operacao', nome: 'Fazer a coisa andar', sobre: 'Galpão, entrega, prazo e o elevador que esquenta.' }],
  arcos: ARCOS,
  ronda: (r, g, q, n, fixo) => {
    if (q.nivel <= 1) return { t: 'A sua pilha de hoje', x: 'Quatro coisas na mesa e tempo para duas agora. O resto fica para amanhã ou volta com uma pergunta.', lim: 2, un: ['tarefa', 'tarefas'], botao: 'Começar o dia',
      cartas: tira71(fixo, PILHA, n, 4).map(c => ({ t: c[0], x: c[1], ops: ([['Fazer agora', 1, c[2]], ['Deixar para amanhã', 0, c[3]], ['Perguntar a alguém', 0, c[4]]] as const).map(([rr, custo, [vale, deu]]) => ({ r: rr, custo, vale, deu })) })) };
    const d = embaralha71(r, DOTES).slice(0, 3), quem = embaralha71(r, ['p', 'r', 'n']); for (const k of quem) g(k);
    return { t: 'Quem faz o quê', x: 'Três trabalhos chegaram juntos. {p}, {r} e {n} esperam. Um para cada.', unico: true, botao: 'Distribuir',
      mesa: quem.map((k, i) => `{${k}} ${d[i].diz}.`),
      cartas: embaralha71(r, d).map(x => ({ t: x.t, x: x.x, ops: ['p', 'r', 'n'].map(k => { const certo = d[quem.indexOf(k)] === x; return { r: `{${k}}`, custo: 0, vale: certo ? 1 : 0, deu: `{${k}} ${certo ? x.bom : x.mau}` }; }) })) };
  }
};
