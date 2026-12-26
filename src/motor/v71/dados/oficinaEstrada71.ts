/**
 * VIDA 71 · a estrada. Uma viagem tem paradas com horas entre elas e camas boas, ruins ou nenhuma; o prazo é em horas.
 * No caminho, duas coisas daquela carga e uma ligação de casa, que depende de quem ficou lá. Nenhum lugar tem nome de
 * verdade: o jogo tem 59 países. {c} contratou a viagem, {m} é quem roda com você há anos, {p} serve o café da reta.
 */
import type { Pessoa } from '../../tipos';
import type { Caso71x, Ctx71, Op71 } from '../oficinaBase71';

export type RumoCam71 = 'tudo' | 'perto' | 'viva' | 'fragil' | 'grande';
export const RUMOS_CAM71: Record<RumoCam71, { nome: string; oque: string }> = {
  tudo: { nome: 'O que aparecer', oque: 'Chega carga de todo tipo, e o prazo vem com duas horas a mais.' },
  perto: { nome: 'Rotas curtas', oque: 'Viagens de um dia ou dois. Menos noites fora.' },
  viva: { nome: 'Carga viva', oque: 'Bicho, abelha, peixe. O prazo deles tem três horas a mais, porque confiam em você.' },
  fragil: { nome: 'Carga delicada', oque: 'Vidro, flor, remédio. O prazo delas tem três horas a mais.' },
  grande: { nome: 'Carga fora de medida', oque: 'O que não cabe na faixa. O prazo tem três horas a mais, com batedor.' }
};
/** nome da parada, horas até ela, a cama (0 nenhuma, 1 ruim, 2 boa) */
export type Parada71 = [string, number, 0 | 1 | 2];
export interface EventoV71 { em: number; t: string; ops: Op71[] }
export interface Viagem71 {
  id: string; desde?: number; ate?: number; rumo?: RumoCam71; t: string; quem: [number, number]; oficio: string; corpo: 'leve' | 'toco' | 'truck' | 'carreta';
  chega: string; prazo: number; paradas: Parada71[]; ev: [EventoV71, EventoV71]; bom: string; tarde: string; mal: string; volta: { t: string; q?: (c: Ctx71) => Pessoa | undefined; ops: Op71[] };
}
export const VIAGENS71: Viagem71[] = [
  { id: 'flores', rumo: 'fragil', t: 'Oito mil rosas para o Dia das Mães', quem: [40, 60], oficio: 'cultiva flores', corpo: 'truck', prazo: 36,
    chega: '{c} fecha a porta do baú com cuidado, como quem fecha um berço. As flores saem na quinta e precisam estar abertas no sábado, não antes.',
    paradas: [['O portão da estufa', 0, 0], ['O posto da curva', 5, 1], ['A cidade do mercado velho', 5, 2], ['O pé da serra', 6, 1], ['O armazém das floristas', 6, 0]],
    ev: [{ em: 1, t: 'O baú está quente, e as rosas da frente começaram a abrir antes da hora.', ops: [
      ['Molhar o piso e viajar de noite', { h: 2, cg: 10 }, 'De noite, a estrada cheira a jardim. Um cachorro de posto seguiu você por um quilômetro.'],
      ['Comprar gelo e pôr nos corredores', { k: -0.05, cg: 14 }, 'O gelo durou até a cidade. As rosas também.'],
      ['Seguir com a janela aberta', { cg: -15 }, 'Chegou vento, poeira e uma borboleta.']] },
    { em: 3, t: 'Uma barreira de terra fechou metade da serra. Um rapaz com um buquê do seu baú na mira pergunta quanto custa uma rosa: é o aniversário da namorada.', ops: [
      ['Dar uma e entrar na fila', { h: 1, f: 4 }, 'Ele correu ladeira acima. Você viu os dois do retrovisor.'],
      ['Contornar pela estrada velha', { h: 3, cg: -5 }, 'Mais comprida, mais bonita e com buraco.'],
      ['Esperar no carro e dormir um pouco', { h: 2, s: -4 }, 'Acordou com a buzina de trás e um café do vizinho de fila.']] }],
    bom: 'As floristas abriram as caixas na calçada. Às oito, já havia mãe chorando em três bairros.', tarde: 'Chegaram na tarde de sábado. Sobrou rosa para o Dia das Mães do vizinho, que é domingo de outro mês.', mal: 'Metade abriu na estrada. As floristas fizeram arranjos de pétalas, com cara de quem não gostou.',
    volta: { t: '{c} liga em outubro: quer levar crisântemos para o Dia de Finados, e desta vez são três caminhões. Pergunta quem mais você indica.', ops: [
      ['Indicar {m} e coordenar a fila', { k: 0.2, n: 3, e: 2 }, 'Três caminhões, uma nuvem de perfume. {m} espirrou o caminho inteiro.'], ['Levar tudo em três viagens', { k: 0.3, e: 6 }, 'Você ficou com crisântemo na roupa até novembro.'], ['Passar o contato e sair', { n: 1 }, 'Quem levou contou que {c} perguntou por você.']] } },
  { id: 'abelhas', rumo: 'viva', t: 'Duzentas colmeias mudam de flor', quem: [35, 66], oficio: 'cria abelhas', corpo: 'toco', prazo: 22,
    chega: 'As abelhas de {c} vão para um laranjal que floresce esta semana. Só se viaja com elas de noite ou sem parar: com sol e caminhão parado, elas saem para ver onde estão.',
    paradas: [['O apiário', 0, 0], ['A balança da reta', 4, 0], ['O posto do eucalipto', 4, 1], ['A cidade das sete pontes', 5, 2], ['O laranjal', 4, 0]],
    ev: [{ em: 1, t: 'O fiscal da balança quer abrir a lona. Você explica o que há embaixo. Ele acha que é desculpa.', ops: [
      ['Pedir que encoste o ouvido na lona', { h: 1, f: 3 }, 'Ele encostou, ficou reto e carimbou a nota a três metros de distância.'],
      ['Mostrar a guia dos animais', { n: 1 }, 'Estava tudo em ordem. Ele agradeceu por você não ter aberto.'],
      ['Abrir uma ponta', { h: 2, cg: -12, e: 4 }, 'A balança fechou por quarenta minutos. Ninguém reclamou, de longe.']] },
    { em: 2, t: 'Amanheceu com sol forte e há colmeia zumbindo mais alto. O dono do posto olha para você, para a lona e para a porta.', ops: [
      ['Molhar a lona e estacionar na sombra', { h: 1, cg: 10 }, 'O zumbido baixou um tom. O dono do posto voltou a respirar.'],
      ['Seguir logo, com vento nelas', { cg: 4, s: 2 }, 'Em movimento, elas sossegam. É o contrário de você.'],
      ['Deixar tomar um solzinho', { cg: -20, e: 5 }, 'O café do posto foi servido por debaixo da porta.']] }],
    bom: 'As caixas foram abertas ao amanhecer. O laranjal ficou com som.', tarde: 'A flor já caía quando elas chegaram. {c} vai ter mel, mas pouco.', mal: 'Várias caixas chegaram quietas demais. {c} tirou o chapéu e não disse nada.',
    volta: { t: '{c} manda um pote de mel com o seu nome no rótulo e uma pergunta: aceita ficar com duas colmeias no quintal?', ops: [
      ['Aceitar as duas', { f: 5, k: -0.05 }, 'Os vizinhos ficaram desconfiados até o primeiro pote.', c => c.r.casa], ['Pedir para deixar no terreno de {m}', { f: 2, n: 1 }, '{m} agora anda devagar no próprio quintal.'], ['Ficar só com o mel', { f: 3 }, 'O pote acabou numa semana, sem culpado.']] } },
  { id: 'pa', desde: 2006, rumo: 'grande', t: 'Uma pá de turbina com setenta metros', quem: [30, 45], oficio: 'monta parque de vento', corpo: 'carreta', prazo: 38,
    chega: '{c} mostra o mapa: cada curva tem uma ficha. Numa delas, vão tirar uma placa, girar a pá e pôr a placa de volta.',
    paradas: [['O porto', 0, 0], ['O recuo dos batedores', 5, 1], ['A cidade da rotatória', 5, 2], ['O viaduto baixo', 5, 0], ['A serra dos ventos', 6, 1]],
    ev: [{ em: 2, t: 'A cidade inteira saiu para ver a pá passar na rotatória. Um carro foi estacionado bem onde a ponta precisa girar.', ops: [
      ['Achar o dono, pelo alto-falante da igreja', { h: 1, f: 4 }, 'Era o noivo de um casamento. Ele tirou o carro de fraque, sob aplausos.'],
      ['Esperar o guincho', { h: 3 }, 'O guincho veio com quatro crianças em cima, que diziam ser da equipe.'],
      ['Tentar passar por fora', { cg: -18, h: 1, e: 5 }, 'Passou, menos dez centímetros de tinta e uma lixeira.']] },
    { em: 3, t: 'O viaduto tem dois centímetros a menos do que diz a placa. Alguém recapeou a pista e não mediu.', ops: [
      ['Murchar os pneus e passar a passo de gente', { h: 2, cg: 6, e: 3 }, 'Um palmo de cada vez, com {c} no chão do asfalto, medindo o ar.'],
      ['Voltar e dar a volta', { h: 6 }, 'Seis horas de volta, com batedor, escolta e um enterro que entrou no comboio por engano.'],
      ['Arriscar: placa sempre exagera', { cg: -35, e: 6 }, 'A placa não exagerava.']] }],
    bom: 'A pá subiu no fim da tarde. Quando girou, você ficou olhando feito quem viu o próprio filho andar.', tarde: 'O guindaste foi embora na véspera e só volta na outra semana. {c} mastigou a tampa da caneta.', mal: 'A pá vai voltar para o conserto. São setenta metros de volta.',
    volta: { t: 'A usina ficou pronta e batizou as torres com nome de quem levou as peças. {c} pergunta se pode usar o seu.', ops: [
      ['Pode, e quero ver', { f: 6, k: -0.04 }, 'A sua torre é a terceira da direita. Gira um pouco mais devagar, com personalidade.'], ['Pôr o nome de {m}', { f: 3, n: 1 }, '{m} mandou fazer um boné.'], ['Pedir outra viagem em vez do nome', { k: 0.2, n: 1 }, 'Vieram duas. O viaduto já foi medido.']] } },
  { id: 'carrossel', rumo: 'grande', t: 'Um carrossel inteiro, com cavalos e tudo', quem: [50, 74], oficio: 'tem um parquinho que viaja', corpo: 'truck', prazo: 28,
    chega: '{c} vendeu a casa e ficou com o carrossel. São vinte e quatro cavalos de madeira, cada um com nome e lugar certo na carroceria.',
    paradas: [['A praça que ficou para trás', 0, 0], ['O posto do sapo', 5, 1], ['A vila da ponte de madeira', 5, 2], ['O trevo sem sombra', 5, 0], ['A festa do padroeiro', 5, 0]],
    ev: [{ em: 1, t: 'Um cavalo caiu na curva: o número onze, Relâmpago, perdeu uma orelha. {c} vai no carro de trás e ainda não viu.', ops: [
      ['Achar a orelha no acostamento', { h: 2, cg: 12 }, 'Estava dentro de um sapato velho. Nenhum dos dois tinha par.'],
      ['Contar na próxima parada', { n: 2 }, '{c} suspirou e tirou outra orelha da bolsa. "Eu ando com reserva."'],
      ['Virar o cavalo para o outro lado', { cg: -10, e: 3 }, 'Visto da esquerda, Relâmpago está ótimo.']] },
    { em: 2, t: 'A ponte de madeira aguenta metade do peso. As crianças da vila já descobriram o que há embaixo da lona.', ops: [
      ['Atravessar em duas viagens, com as crianças ajudando', { h: 3, f: 5, cg: 4 }, 'Cada criança levou um cavalo pela rédea. A ponte nunca viu desfile igual.'],
      ['Dar a volta pelo vau', { h: 4, cg: -4 }, 'Os cavalos beberam água pela primeira vez em sessenta anos.'],
      ['Passar devagar e rezar', { cg: -22, e: 6 }, 'A ponte disse uma coisa bem feia e segurou.']] }],
    bom: 'Às seis da tarde, a música começou. {c} deu a primeira volta e apontou para você.', tarde: 'A procissão já tinha passado. O carrossel rodou de madrugada, para os músicos da banda.', mal: 'Faltaram cinco cavalos. As crianças montaram nos bancos e não reclamaram, o que doeu mais.',
    volta: { t: '{c} quer parar de viajar e procura quem compre o carrossel. Primeiro pergunta a você.', ops: [
      ['Ficar com Relâmpago, o da orelha', { k: -0.15, f: 6 }, 'Ele mora na sua sala. As visitas sentam nele antes de perguntar.'], ['Ajudar a achar comprador na estrada', { n: 3, k: 0.08 }, 'Uma prefeitura ficou com ele. Agora tem praça, dono e horário.'], ['Convencer {c} a rodar mais um ano', { f: 3 }, 'Rodou mais quatro.']] } },
  { id: 'mudanca', t: 'A mudança da família de seis', quem: [34, 50], oficio: 'vai morar perto do mar', corpo: 'toco', prazo: 25,
    chega: '{c} mostra o que não pode quebrar: o armário da avó, um aquário vazio e uma caixa escrita "NÃO ABRIR, É DO PAULO".',
    paradas: [['A casa vazia', 0, 0], ['O posto do milho', 5, 1], ['A cidade do rio parado', 5, 2], ['A descida do nevoeiro', 5, 1], ['A casa azul', 4, 0]],
    ev: [{ em: 1, t: 'O armário da avó está miando.', ops: [
      ['Abrir devagar, com uma sardinha', { h: 1, f: 5 }, 'Era o gato da família, dado como desaparecido desde a véspera. Fez o resto da viagem no seu colo.'],
      ['Ligar para {c} antes de abrir', { h: 1, n: 2 }, 'Seis pessoas gritaram ao mesmo tempo. Você abriu com o telefone longe da orelha.'],
      ['Seguir: ele entrou, ele sai', { cg: -14, e: 2 }, 'Saiu, sim. Pela gaveta das toalhas.']] },
    { em: 3, t: 'No nevoeiro, você ouve alguma coisa rolar lá atrás. Pode ser o aquário.', ops: [
      ['Encostar e amarrar tudo de novo', { h: 2, cg: 12 }, 'Era a caixa do Paulo. Dentro, bolinhas de gude. Umas quatrocentas.'],
      ['Diminuir e ir ouvindo', { h: 1 }, 'Rolou para um lado e voltou, até o mar.'],
      ['Aumentar a música', { cg: -16 }, 'O nevoeiro acabou antes da música, e o aquário, um pouco depois.']] }],
    bom: 'A família estava na calçada, contando as caixas em voz alta. O gato entrou primeiro.', tarde: 'Dormiram a primeira noite no chão, com casaco. A avó disse que já dormiu pior, e contou onde.', mal: 'O armário chegou em pedaços, com uma toalha em cima, por respeito.',
    volta: { t: '{c} manda a foto da casa azul. Quer trazer a avó, que ficou para trás: só ela, a cama e um papagaio que fala de política.', ops: [
      ['Levar os três, com calma', { k: 0.15, f: 4 }, 'A avó escolheu a música. O papagaio discordou de tudo.'], ['Levar só a cama e pagar o ônibus dela', { k: 0.08, n: 1 }, 'Ela chegou antes da cama e já tinha mudado os móveis de lugar.'], ['Indicar uma empresa de mudança', { n: -1 }, 'O papagaio voltou contando tudo.']] } },
  { id: 'vacina', desde: 1974, rumo: 'fragil', t: 'Vacinas até a última vila', quem: [29, 52], oficio: 'coordena postos de saúde', corpo: 'leve', prazo: 26,
    chega: 'As caixas têm um termômetro do lado de fora. {c} aponta dois riscos: entre eles, serve. Fora deles, vira água cara.',
    paradas: [['O depósito frio', 0, 0], ['O posto da bomba azul', 4, 1], ['O hospital da região', 5, 2], ['A balsa', 5, 0], ['A última vila', 5, 0]],
    ev: [{ em: 1, t: 'O termômetro encosta no risco de cima. O gerador do posto só liga às dez.', ops: [
      ['Trocar o gelo das caixas agora', { h: 1, cg: 14 }, 'Seus dedos ficaram roxos. O termômetro ficou feliz.'],
      ['Pedir a geladeira do restaurante', { h: 1, cg: 8, f: 2 }, 'As vacinas dormiram entre a manteiga e o pudim.'],
      ['Seguir até o hospital', { cg: -14, e: 3 }, 'Cinco horas olhando mais para o termômetro do que para a estrada.']] },
    { em: 3, t: 'A balsa quebrou. Do outro lado do rio, já se vê a fila: mães, crianças, um padre e um jogo de futebol parado.', ops: [
      ['Passar as caixas em canoa', { h: 1, cg: -4, f: 6 }, 'Foram quatro canoas. Você remou na segunda, mal, e ganhou palmas.'],
      ['Ajudar a consertar a balsa', { h: 3, n: 2 }, 'O motor da balsa era igual ao de um caminhão velho. {m} explicou pelo rádio.'],
      ['Dar a volta pela ponte', { h: 7, cg: -8 }, 'Sete horas para andar duzentos metros.']] }],
    bom: 'Antes do almoço, a fila tinha acabado. Uma menina de cinco anos mostrou o braço para você, com orgulho.', tarde: 'Vacinaram à luz de lampião. Ninguém tinha ido embora.', mal: 'O termômetro passou do risco. {c} jogou fora caixa por caixa, anotando os números.',
    volta: { t: '{c} vai repetir a campanha todo ano e precisa de alguém que já saiba onde a balsa quebra.', ops: [
      ['Ir de novo, pelo preço do diesel', { k: -0.05, n: 3, f: 6 }, 'A menina de cinco anos agora tem seis e lembra do seu nome.'], ['Ir pelo preço normal', { k: 0.2, n: 1 }, 'A balsa quebrou no mesmo dia. Você levou a peça.'], ['Desenhar o mapa para outra pessoa', { n: 1 }, 'No mapa, você marcou a manteiga e o pudim.']] } },
  { id: 'melancia', t: 'Dez toneladas de melancia', quem: [44, 70], oficio: 'planta melancia', corpo: 'truck', prazo: 24,
    chega: '{c} bate em cada uma com o nó do dedo antes de carregar. "Essa vai, essa vai, essa você come no caminho."',
    paradas: [['A lavoura', 0, 0], ['A subida do vento', 4, 0], ['O posto da reta', 5, 2], ['O trevo das frutas', 5, 1], ['O mercado, às cinco da manhã', 4, 0]],
    ev: [{ em: 1, t: 'Na subida, a tampa de trás abriu. Vinte e duas melancias descem a estrada em fila, com calma.', ops: [
      ['Parar o trânsito e buscar uma por uma', { h: 2, cg: 8, f: 3 }, 'Catorze estavam inteiras. As outras viraram lanche de três famílias e um ciclista.'],
      ['Fechar a tampa e seguir', { cg: -10 }, 'Um motorista atrás piscou o farol, comendo.'],
      ['Vender ali mesmo as que rolaram', { h: 1, k: 0.05, cg: -6 }, 'Promoção de descida: leve duas, escolha a menos rachada.']] },
    { em: 3, t: 'No trevo, um atravessador oferece levar tudo agora, por setenta por cento do preço. {c} deixou a decisão com você.', ops: [
      ['Seguir até o mercado', { n: 2 }, 'Ele deu de ombros. "Às cinco da manhã, todo mundo chora igual."'],
      ['Ligar para {c} antes', { h: 1, n: 1 }, '"Setenta? Fala para ele plantar."'],
      ['Vender metade e aliviar o peso', { k: 0.1, cg: -10, h: 1 }, 'O caminhão subiu a última ladeira assobiando.']] }],
    bom: 'Às cinco e dez, só sobrava a que {c} mandou você comer. Estava ótima.', tarde: 'Às oito, o mercado já almoçava. Vendeu por menos e trouxe três de volta.', mal: 'O fundo da carga virou suco. Você descobriu pela sola do sapato.',
    volta: { t: '{c} colheu a maior melancia da região: quarenta e um quilos. Quer que ela chegue inteira ao concurso, a duzentos quilômetros.', ops: [
      ['Levar no banco da frente, com cinto', { k: 0.05, f: 6 }, 'Segundo lugar. A vencedora veio de avião, o que deveria ser proibido.'], ['Levar no caminhão, num ninho de palha', { k: 0.08, n: 1 }, 'Chegou inteira e com um passarinho morando nela.'], ['Mandar por {m}', { n: 1 }, '{m} parou para fotografar em nove lugares. A viagem levou dois dias.']] } },
  { id: 'egua', rumo: 'viva', t: 'A égua que vai ganhar potro', quem: [38, 63], oficio: 'cria cavalos', corpo: 'toco', prazo: 22,
    chega: 'Aurora está prenha de dez meses e precisa ir para o haras da irmã de {c}. "Se ela deitar, você para. Se ela suar, você para. Se ela te olhar, você conversa."',
    paradas: [['O curral', 0, 0], ['A sombra da figueira', 3, 0], ['O posto do laço', 5, 2], ['A ponte comprida', 4, 0], ['O haras da irmã', 5, 0]],
    ev: [{ em: 1, t: 'Aurora sua e bate o casco. O sol está a pino.', ops: [
      ['Parar duas horas na sombra, com água', { h: 2, cg: 14 }, 'Ela bebeu dois baldes e encostou a cabeça no seu ombro. Pesa muito, uma cabeça.'],
      ['Molhar o pescoço dela e seguir devagar', { h: 1, cg: 5 }, 'Você dirigiu de janela aberta, conversando. Ela preferiu a parte do futebol.'],
      ['Acelerar para acabar logo', { cg: -18, e: 4 }, 'Cada freada era um coice na madeira.']] },
    { em: 3, t: 'A ponte balança, e Aurora trava as quatro patas. Atrás de você, onze carros.', ops: [
      ['Descer e atravessar a pé com ela', { h: 1, cg: 10, f: 4 }, 'Ela foi atrás de você, passo a passo. Os onze carros desligaram o motor.'],
      ['Vendar os olhos dela', { h: 1, cg: 2 }, 'Deu certo. Você também fechou os seus por um segundo.'],
      ['Tocar o caminhão', { cg: -20, e: 5 }, 'A ponte inteira ouviu.']] }],
    bom: 'Aurora desceu calma. Quatro dias depois, chegou a notícia: um potro, com uma estrela na testa.', tarde: 'O potro nasceu na mesma noite, meia hora depois da chegada. A irmã de {c} serviu o jantar no estábulo.', mal: 'Aurora chegou machucada. Ficou bem, mas {c} não atende mais as suas ligações na primeira.',
    volta: { t: 'O potro da estrela já anda atrás de todo mundo. {c} pôs nele o apelido do seu caminhão e quer que você o leve à primeira exposição.', ops: [
      ['Levar os dois, mãe e filho', { k: 0.15, f: 5 }, 'Ele dormiu a viagem inteira. Ela ficou olhando a estrada por você.'], ['Ir só ver, num domingo', { f: 6, k: -0.03 }, 'Ele comeu o seu chapéu.'], ['Cobrar e levar', { k: 0.22, n: 1 }, 'Ganhou uma fita azul, que também comeu.']] } },
  { id: 'livros', desde: 1935, t: 'Uma biblioteca para uma cidade sem livraria', quem: [46, 71], oficio: 'deu aula por quarenta anos', corpo: 'toco', prazo: 26,
    chega: '{c} juntou nove mil livros na garagem. Vão para a cidade onde aprendeu a ler, que hoje tem quatro farmácias e nenhuma livraria.',
    paradas: [['A garagem de {c}', 0, 0], ['O posto do carimbo', 4, 1], ['A cidade da chuva', 5, 2], ['A estrada de terra', 5, 0], ['A escola velha', 5, 0]],
    ev: [{ em: 2, t: 'Chove, e a lona tem um furo do tamanho de uma moeda, bem em cima da letra M.', ops: [
      ['Descarregar a letra M dentro do hotel', { h: 2, cg: 14 }, 'O hotel inteiro leu até tarde. Faltou um livro na manhã seguinte e apareceu outro.'],
      ['Remendar com a sua capa', { h: 1, cg: 6 }, 'A letra M ficou seca. Você, não.'],
      ['Pôr um balde', { cg: -14 }, 'O balde ficou seco. Era o único.']] },
    { em: 3, t: 'O caminhão atolou. Um menino com uma enxada oferece ajuda em troca de um livro "que tenha bicho".', ops: [
      ['Procurar o melhor livro de bicho', { h: 2, f: 6 }, 'Levou uma hora para escolher e dez minutos para desatolar.'],
      ['Dar o primeiro que aparecer', { h: 1, f: 2 }, 'Era sobre impostos. Ele devolveu, com educação.'],
      ['Esperar um trator', { h: 4 }, 'O trator veio. O menino leu a capa de todos os que caíram.']] }],
    bom: 'A cidade fez uma corrente de mãos do caminhão até a estante. {c} pôs o primeiro livro no lugar.', tarde: 'A banda já tinha ido embora, mas voltou de pijama.', mal: 'A letra M virou uma massa só. {c} separou as páginas com uma faca de pão, uma por uma.',
    volta: { t: 'A biblioteca tem 311 leitores e um pedido: um caminhão que leve livros aos sítios, uma vez por mês.', ops: [
      ['Fazer a primeira volta de graça', { k: -0.06, n: 3, f: 6 }, 'No terceiro sítio, o menino da enxada esperava com o livro de bicho debaixo do braço.'], ['Fazer por meio frete', { k: 0.08, n: 2 }, 'Virou rotina: primeira quarta do mês, estante sobre rodas.'], ['Ensinar alguém da cidade a dirigir', { n: 2, f: 3 }, 'A bibliotecária tirou a carteira e agora entrega romance em marcha reduzida.']] } },
  { id: 'sino', rumo: 'grande', t: 'Um sino de duas toneladas', quem: [55, 76], oficio: 'cuida de uma igreja', corpo: 'truck', prazo: 22,
    chega: 'O sino rachou em 1890, foi refundido e agora volta para a torre. {c} vai junto, na cabine, e não confia em amarração.',
    paradas: [['A fundição', 0, 0], ['O posto do pastel', 4, 1], ['A cidade das ladeiras', 5, 2], ['O descampado', 4, 0], ['A igreja', 4, 0]],
    ev: [{ em: 1, t: 'A cada buraco, o sino responde. No posto, já perguntaram a que horas é a missa.', ops: [
      ['Embrulhar o badalo com o seu cobertor', { cg: 8, f: 3 }, 'O sino calou. De noite, você sentiu falta do cobertor.'],
      ['Tirar o badalo e levar na cabine', { h: 1, cg: 14 }, 'Vocês viajaram os três: você, {c} e o badalo, que ficou com a janela.'],
      ['Deixar tocar', { f: 4, e: 2 }, 'Em cada povoado, gente na porta fazendo o sinal da cruz.']] },
    { em: 2, t: 'Na ladeira mais íngreme, uma das cintas estala. {c} reza alto. A cinta é nova; a outra, não.', ops: [
      ['Parar, calçar e refazer as quatro', { h: 2, cg: 14 }, 'Refez as quatro. {c} disse que a reza também ajudou, e você não discutiu.'],
      ['Subir de ré, com calma', { h: 1, cg: 3 }, 'O peso ficou contra a cabine. A rua inteira deu palpite.'],
      ['Terminar a subida no embalo', { cg: -28, e: 6 }, 'O sino andou um palmo. Você ouviu, a cidade ouviu.']] }],
    bom: 'Tocou às seis. Havia gente que não o escutava desde criança.', tarde: 'Chegou depois da missa. Subiram o sino com lanterna, e ele tocou uma vez só, sem querer.', mal: 'Ganhou uma lasca na borda. {c} diz que o som ficou mais humano.',
    volta: { t: '{c} pede ajuda com outro peso: o órgão da igreja, com 612 tubos, precisa ir ao restaurador e voltar.', ops: [
      ['Levar com um tubo por caixa', { k: 0.25, e: 3, n: 2 }, 'Seiscentas e doze caixas numeradas. Voltaram 612. Você contou três vezes.'], ['Levar o restaurador até o órgão', { k: 0.08, n: 3 }, 'Ideia sua. {c} chamou de milagre logístico.'], ['Passar a {m}', { n: 1 }, 'Chegaram 611. O último estava no bolso da porta.']] } },
  { id: 'sorvete', desde: 1962, rumo: 'fragil', t: 'Sorvete no dia mais quente do ano', quem: [30, 55], oficio: 'faz sorvete artesanal', corpo: 'leve', prazo: 16,
    chega: 'São quatro mil potes a dezoito graus abaixo de zero e trinta e nove acima, do lado de fora. {c} entrega a chave e um pote "para emergências".',
    paradas: [['A fábrica', 0, 0], ['O posto do cata-vento', 4, 1], ['A cidade do ventilador', 4, 2], ['A praia', 4, 0]],
    ev: [{ em: 1, t: 'O motor de frio parou. O silêncio atrás de você é a pior música do mundo.', ops: [
      ['Trocar a correia ali mesmo', { h: 1, k: -0.03, cg: 12 }, 'Quarenta minutos, com o relógio pingando. Voltou a zumbir.'],
      ['Pedir gelo seco ao pesqueiro', { h: 1, cg: 8 }, 'O sorvete chegou perfeito, com um leve ar de oceano.'],
      ['Acelerar até a cidade', { cg: -20, e: 4 }, 'O de morango não quis esperar.']] },
    { em: 2, t: 'Uma escola inteira está parada no calor: o ônibus da excursão ferveu. Quarenta crianças olham para o desenho no seu baú.', ops: [
      ['Ligar para {c} e pedir quarenta potes', { h: 1, n: 3, f: 6 }, '"Dá cinquenta." As professoras também contam.'],
      ['Vender com desconto', { h: 1, k: 0.04, f: 2 }, 'O troco veio em moeda quente.'],
      ['Tapar o desenho e seguir', { f: -3 }, 'Quarenta narizes no vidro, no retrovisor.']] }],
    bom: 'Às duas da tarde, a praia inteira fazia fila. {c} chorou, ou era suor.', tarde: 'O sol já baixava. Venderam metade, para quem jantava sorvete.', mal: 'Quatro mil potes de milk-shake. {c} mudou a placa na hora.',
    volta: { t: '{c} criou um sabor com o seu nome e quer saber do que ele é.', ops: [
      ['De café com estrada: café, castanha e sal', { f: 5, n: 1 }, 'É o terceiro mais vendido. O primeiro é chocolate, e contra chocolate não se luta.'], ['Deixar {m} escolher', { f: 3 }, '{m} escolheu milho. Vende muito bem na sua família.'], ['Pedir um frete por semana no lugar', { k: 0.25, e: 2 }, 'De dezembro a março, toda terça.']] } },
  { id: 'alevino', desde: 1948, rumo: 'viva', t: 'Trinta mil peixes do tamanho de um dedo', quem: [27, 49], oficio: 'repovoa rios', corpo: 'toco', prazo: 16,
    chega: 'São tanques com água, trinta mil filhotes de peixe e um cilindro de ar. {c} explica: se a água esquentar ou parar, eles sobem para respirar. E aí você tem uma hora.',
    paradas: [['Os tanques', 0, 0], ['O posto da caixa d’água', 4, 1], ['A cidade do coreto', 4, 2], ['A margem do rio', 5, 0]],
    ev: [{ em: 1, t: 'Os peixinhos do segundo tanque estão todos na superfície, de boca aberta.', ops: [
      ['Trocar um terço da água, com balde', { h: 1, cg: 14 }, 'Trinta e oito baldes. Os peixes desceram um por um, sem agradecer.'],
      ['Abrir mais o ar', { cg: 6, k: -0.02 }, 'Funcionou. O cilindro desceu à metade.'],
      ['Achar que é fome e jogar ração', { cg: -20 }, 'Não era fome.']] },
    { em: 2, t: 'Crianças pedem para ver. Um senhor pede para comprar "uns quinhentos" para o açude dele.', ops: [
      ['Mostrar às crianças e recusar a venda', { h: 1, n: 2, f: 4 }, 'Uma menina deu nome a onze antes de ir embora.'],
      ['Dar a ele o telefone de {c}', { n: 1 }, 'O açude recebeu peixe certo, na época certa.'],
      ['Vender os quinhentos', { k: 0.08, n: -3, cg: -4 }, 'Eram do rio. {c} contou na chegada.']] }],
    bom: 'Você abriu a comporta. Por um minuto, o rio ficou prateado.', tarde: 'Soltaram no escuro. {c} iluminou com o farol do caminhão, e eles foram atrás da luz.', mal: 'Menos da metade nadou. {c} ficou na margem até a água ficar lisa.',
    volta: { t: '{c} mandou um envelope molhado: um pescador pegou um dos seus peixes, agora com quatro quilos, e devolveu ao rio. Há um convite para a soltura do ano.', q: c => c.filho ?? c.amor, ops: [
      ['Levar os peixes e a família', { f: 6, l: 5, k: -0.03 }, '{q} abriu a comporta com você.', c => !!(c.filho ?? c.amor)], ['Levar os peixes, frete cheio', { k: 0.18, n: 1 }, 'Trinta e cinco mil, desta vez. Nenhum de boca aberta.'], ['Pendurar a carta na cabine', { f: 4 }, 'Ela balança nas curvas, ao lado do terço de {m}.']] } },
  { id: 'palco', desde: 1976, rumo: 'grande', t: 'O palco de uma turnê', quem: [28, 47], oficio: 'monta shows', corpo: 'carreta', prazo: 18,
    chega: 'O show é amanhã às nove da noite, em outra cidade. {c} ainda está desmontando a luz enquanto você liga o motor.',
    paradas: [['O estádio vazio', 0, 0], ['O posto dos insones', 5, 1], ['A cidade do meio', 4, 2], ['O outro estádio', 5, 0]],
    ev: [{ em: 1, t: 'O ônibus da banda está parado no mesmo posto. O baterista quer ir com você: brigou com o cantor.', ops: [
      ['Levar o baterista', { f: 5, s: -2 }, 'Ele tocou no painel até o amanhecer. Você não sentiu sono nenhum.'],
      ['Fazer os dois tomarem um café', { h: 1, n: 3 }, 'A briga era por causa de um sanduíche. Voltaram abraçados.'],
      ['Dizer que carona é proibida', {}, 'É mesmo. Ele foi no bagageiro do ônibus, por orgulho.']] },
    { em: 2, t: 'Falta uma peça: a caixa 14 ficou no outro estádio. Sem ela, o palco não tem escada.', ops: [
      ['Achar uma serralheria aberta', { h: 2, k: -0.04, cg: 8 }, 'O serralheiro cobrou em ingressos. Levou sete.'],
      ['Pedir a {m}, que está perto', { h: 1, cg: 6 }, '{m} trouxe a caixa, um pão com ovo e um sermão.'],
      ['Contar a {c} quando chegar', { cg: -18, e: 3 }, 'O cantor entrou no palco pulando. A plateia achou que fazia parte.']] }],
    bom: 'Às oito e meia, acendeu tudo. Você viu o show do alto da cabine.', tarde: 'O show começou às onze. O público cantou sozinho por duas horas, e bem.', mal: 'Metade da luz ficou no escuro. A crítica elogiou "o clima intimista".',
    volta: { t: '{c} ligou: a turnê do ano que vem tem sessenta cidades. Querem você em todas.', q: c => c.amor ?? c.filho, ops: [
      ['Fazer a metade perto de casa', { k: 0.3, e: 3, l: 1 }, 'Trinta cidades. Nas outras, {m} mandou cartão-postal do banheiro de cada estádio.'], ['Fazer as sessenta', { k: 0.6, e: 9, l: -8 }, 'Você sabe todas as músicas. Em casa, demoraram para reconhecer a sua voz.'], ['Agradecer e pedir dois ingressos', { f: 4, l: 3 }, 'Os lugares eram ótimos. O palco, você avaliou com olhar técnico.']] } },
  { id: 'correio', ate: 1968, t: 'O correio da estrada de terra', quem: [48, 65], oficio: 'chefia a agência do correio', corpo: 'leve', prazo: 22,
    chega: 'Nove malotes para sete povoados. {c} avisa que num deles vai a resposta de um pedido de casamento, e que o povoado inteiro sabe.',
    paradas: [['A agência', 0, 0], ['A venda do cruzeiro', 4, 1], ['A pensão da ponte', 5, 2], ['O povoado do pedido', 4, 0], ['O fim da linha', 4, 0]],
    ev: [{ em: 1, t: 'Na venda, um homem pede para ver se há carta para ele. Está há seis meses esperando notícia do filho.', ops: [
      ['Abrir o malote dele e procurar', { h: 1, f: 5 }, 'Havia. Ele pediu que você lesse, porque estava sem óculos. Não usava óculos.'],
      ['Pedir que vá à agência amanhã', { n: 1 }, 'Regra é regra. Ele chegou lá antes de abrir.'],
      ['Levar o homem junto até a agência seguinte', { h: 1, f: 3, n: 2 }, 'Ele foi segurando o malote no colo.']] },
    { em: 3, t: 'O noivo está na estrada, de banho tomado, há dois dias. A carta está aberta: a cola não resistiu à umidade. Você vê que é um "não".', ops: [
      ['Entregar em particular, longe do povo', { h: 1, n: 2, f: 1 }, 'Ele leu, dobrou e agradeceu por você ter saído da estrada.'],
      ['Entregar e ficar para o café', { h: 2, f: 3 }, 'Ele contou tudo. No fim, riu de uma parte. A do cavalo.'],
      ['Entregar e acelerar', { e: 4 }, 'Pelo retrovisor, o povoado inteiro foi chegando perto.']] }],
    bom: 'Os nove malotes chegaram secos. No fim da linha, uma senhora beijou o envelope e depois o caminhão.', tarde: 'O povoado leu as cartas à luz de vela, em voz alta, trocando as partes ruins.', mal: 'Três malotes molharam. {c} pendurou as cartas num varal, e a cidade inteira fingiu que não lia.',
    volta: { t: 'O noivo do "não" casou com a moça da venda. {c} trouxe o convite: você vai de padrinho de estrada.', ops: [
      ['Ir e levar os noivos no caminhão enfeitado', { f: 7, k: -0.03 }, 'Latas, fitas e uma galinha que não era do enfeite.'], ['Mandar um presente pelo próximo malote', { k: -0.05, f: 2 }, 'O presente chegou inteiro. Quem levou foi você, afinal.'], ['Pedir a parte do cavalo de novo', { f: 4 }, 'Contada no brinde, foi melhor ainda.']] } },
  { id: 'piano', rumo: 'fragil', t: 'O piano que não pode sentir a estrada', quem: [58, 77], oficio: 'afina pianos', corpo: 'leve', prazo: 23,
    chega: '{c} encosta a mão no piano como num bicho. "Ele tem cento e dez anos. Não gosta de umidade, de buraco e de gente que assobia fora do tom."',
    paradas: [['A oficina de {c}', 0, 0], ['O posto do assobio', 4, 1], ['A cidade da névoa', 4, 2], ['A estrada de pedra', 4, 0], ['O teatro', 5, 0]],
    ev: [{ em: 2, t: 'Garoa. O baú é bom, mas o ar está molhado. {c} abre a tampa, cheira e faz uma cara.', ops: [
      ['Pôr sacos de arroz dentro do baú', { k: -0.02, cg: 10 }, 'O arroz bebeu a umidade. Vocês jantaram arroz.'],
      ['Esperar a névoa subir', { h: 3, cg: 12 }, 'Às dez, o sol. {c} tocou uma escala, na calçada, e parou o trânsito.'],
      ['Cobrir com mais uma manta', { cg: -4 }, 'A manta estava úmida.']] },
    { em: 3, t: 'Dez quilômetros de pedra. A cada solavanco, o piano solta uma nota, e {c} diz o nome dela.', ops: [
      ['Baixar a pressão dos pneus e ir a vinte por hora', { h: 2, cg: 14 }, 'Um si bemol em dez quilômetros. {c} chamou de concerto.'],
      ['Procurar o caminho dos carros de boi', { h: 1, cg: 6 }, 'Liso e cheio de vacas. Nenhuma assobiou.'],
      ['Ir na média, contando as notas', { cg: -16, e: 2 }, 'Quarenta e quatro. Meia sonata, com raiva.']] }],
    bom: 'No teatro, afinou em vinte minutos. {c} tocou uma valsa para a sala vazia e para você.', tarde: 'O concerto começou com o afinador ainda no palco. O público aplaudiu a chave.', mal: 'A tábua rachou. {c} fechou a tampa e sentou ao lado, no banquinho.',
    volta: { t: '{c} está com as mãos tremendo e quer dar o piano menor a alguém que o leve com carinho. Pensou em você.', ops: [
      ['Aceitar e pôr na sala', { f: 7, k: -0.05 }, 'Ninguém em casa toca. Todo mundo aperta uma tecla ao passar.', c => c.r.quartos >= 2], ['Levar para a escola do bairro', { n: 3, f: 5 }, 'Na sexta, dezenove crianças tocaram ao mesmo tempo. {c} adorou.'], ['Pedir que toque mais uma vez antes', { f: 5 }, 'Tocou. A mão não tremeu.']] } },
  { id: 'pao', rumo: 'perto', t: 'O pão das onze escolas', quem: [33, 57], oficio: 'faz merenda', corpo: 'leve', prazo: 7,
    chega: 'Onze escolas, um forno só e um sinal que toca às nove e meia. {c} põe as cestas na ordem e avisa: a quarta escola tem um cachorro que abre cesta.',
    paradas: [['O forno, às quatro e meia', 0, 0], ['As escolas do morro', 2, 0], ['As escolas da estrada', 2, 0], ['A última escola', 2, 0]],
    ev: [{ em: 1, t: 'O cachorro da quarta escola já espera no portão, sentado, com cara de aluno.', ops: [
      ['Levar um pão só para ele', { k: -0.01, f: 4 }, 'Ele acompanhou você até a cesta e montou guarda.'],
      ['Entregar pela janela da cozinha', { cg: 6 }, 'Ele deu a volta. Você ganhou por meio corredor.'],
      ['Deixar a cesta e correr', { cg: -14 }, 'Faltaram trinta pães e um pano de prato.']] },
    { em: 2, t: 'Uma professora falta, e a turma do terceiro ano está sozinha no pátio. A diretora pergunta se você sabe contar uma história.', ops: [
      ['Contar a do sino, ou a das abelhas', { h: 1, f: 6, n: 2 }, 'Pediram outra. E outra. Na sexta, perguntaram se você "vai dar aula de novo".'],
      ['Mostrar o caminhão por dentro', { h: 1, f: 4 }, 'Vinte e seis buzinadas. Uma cada um.'],
      ['Explicar que o pão não espera', { cg: 4 }, 'O pão chegou quente às outras sete.']] }],
    bom: 'Às nove e vinte, a última cesta. O sinal tocou, e o pátio cheirou a pão.', tarde: 'Tocou o sinal, e nada de pão. Quando você chegou, a escola inteira estava na grade, em silêncio.', mal: 'Pão frio e cesta furada. Comeram assim mesmo, o que é pior.',
    volta: { t: '{c} quer trocar o pão branco por um que ninguém conhece ainda. Precisa de alguém isento para provar onze receitas.', ops: [
      ['Provar as onze', { f: 5, sd: -1 }, 'A sete. Era a sete. Você chegou nela com esforço.'], ['Levar amostras às escolas e fazer votação', { n: 3 }, 'Ganhou a do milho, por três votos e um latido.'], ['Defender o pão branco', { f: 2 }, 'O pão branco agradece. A diretora, não.']] } },
  { id: 'feira', rumo: 'perto', desde: 1930, t: 'A feira que muda de bairro todo dia', quem: [41, 64], oficio: 'organiza feirantes', corpo: 'toco', prazo: 8,
    chega: 'Barraca, balança, caixote e feirante: você leva tudo. {c} combinou com sete pessoas que não combinam entre si.',
    paradas: [['O pátio, de madrugada', 0, 0], ['A casa do peixeiro', 2, 0], ['O sítio das verduras', 3, 1], ['A rua da feira', 2, 0]],
    ev: [{ em: 1, t: 'O peixeiro quer ir na frente. A moça das flores também, e não quer ir ao lado do peixe.', ops: [
      ['Flores na cabine, peixe atrás, com gelo', { cg: 8, n: 1 }, 'A cabine cheirou a jasmim. O peixeiro cantou o caminho inteiro, lá atrás.'],
      ['Sortear', { f: 3 }, 'Deu peixe. A moça das flores abriu a janela e deixou a cabeça para fora.'],
      ['Mandar os dois se entenderem', { h: 1, e: 2 }, 'Entenderam-se. Contra você.']] },
    { em: 2, t: 'As verduras ainda estão na terra: o sítio dormiu demais.', ops: [
      ['Descer e colher junto', { h: 1, n: 2, f: 3 }, 'Alface com orvalho e a barra da calça com lama. Vendeu tudo antes das oito.'],
      ['Levar só o que está pronto', { cg: -10 }, 'A barraca abriu com três maços e muita conversa.'],
      ['Buzinar até alguém acordar', { e: 3, h: 1 }, 'Acordou o sítio, os cachorros e um galo com atraso.']] }],
    bom: 'Às seis, a rua virou feira. Você ganhou pastel de quatro pessoas diferentes.', tarde: 'A primeira freguesa já ia embora, com a sacola vazia e um comentário.', mal: 'O tomate chegou molho. {c} mudou o preço e o nome.',
    volta: { t: 'A feira quer um ponto fixo aos domingos, e {c} precisa de alguém em quem os sete confiem para negociar com a prefeitura.', ops: [
      ['Ir à reunião com os sete', { n: 4, e: 4 }, 'Cada um falou por três minutos. O peixeiro falou por onze. Conseguiram a praça.'], ['Ir sem ninguém e contar depois', { n: 2, e: 2 }, 'Você voltou com a praça e sete versões do que deveria ter dito.'], ['Ficar só com o frete', { k: 0.12 }, 'Conseguiram uma rua sem sombra.']] } }
];

/** Ligaram de casa: uma por viagem, e só de quem existe. As horas (h) saem do prazo. */
export const LIGA_ESTRADA71: Caso71x[] = [
  { id: 'l_dente', peso: 3, quando: c => !!c.filho, q: c => c.filho, t: '{q} perdeu um dente e quer saber se você viu', s: 'O dente está num copo. Ninguém pode mexer até você chegar.', ops: [
    ['Cantar o parabéns do dente pelo telefone', { l: 4, f: 3 }, 'O posto inteiro cantou junto. {q} pediu bis.'], ['Desviar e dar um beijo de boa-noite', { h: 4, l: 9, s: -2 }, 'Você chegou às dez, saiu às dez e meia. O copo agora tem uma moeda.'], ['Prometer um presente da estrada', { k: -0.03, l: 1 }, 'Um chaveiro de caminhão. {q} não tem chave nenhuma.']] },
  { id: 'l_prova', peso: 3, quando: c => !!c.filho && c.r.mora.some(m => m.p === c.filho && m.idade >= 9), q: c => c.filho, t: '{q} tem prova amanhã e só entende a matéria quando você explica', s: 'A matéria é fração. Você está num orelhão, ou quase.', ops: [
    ['Explicar com o caminhão: metade do tanque, um quarto de carga', { h: 1, l: 7 }, 'Tirou oito. O dois que faltou foi por desenhar o caminhão na prova.'], ['Pedir que {m} explique pelo rádio', { l: 3, f: 3 }, '{m} explicou fração com pizza. Agora todos têm fome.'], ['Dizer que é só estudar', { l: -4 }, '{q} disse "tá". Um "tá" bem curto.']] },
  { id: 'l_silencio', peso: 2, quando: c => !!c.amor && !c.filho, q: c => c.amor, t: '{q} atende e fica em silêncio um pouco mais do que o normal', s: '"Não é nada. É que hoje eu fiz comida para dois."', ops: [
    ['Ficar na linha enquanto {q} janta', { h: 1, l: 7 }, 'Você jantou um sanduíche do outro lado. Foi quase uma mesa.'], ['Convidar para a próxima viagem', { l: 6, f: 3 }, '{q} disse sim antes de perguntar para onde.'], ['Dizer que falta pouco', { l: -2 }, 'Faltam três dias. {q} sabe contar.']] },
  { id: 'l_vazam', peso: 2, quando: c => !!c.amor, q: c => c.amor, t: 'A torneira da cozinha estourou, e {q} está com uma panela em cada mão', s: 'O registro fica atrás da geladeira. Só você sabe disso.', ops: [
    ['Guiar passo a passo até o registro', { h: 1, l: 5 }, '"Mais para a esquerda. A outra esquerda." A água parou, e vocês riram.'], ['Mandar chamar alguém', { k: -0.06, l: 1 }, 'O encanador levou dez minutos e duas panelas de susto.'], ['Pedir que ligue mais tarde', { l: -7 }, 'Mais tarde, a cozinha era um lago pequeno.']] },
  { id: 'l_remedio', peso: 4, quando: c => !!c.idoso, q: c => c.idoso, t: '{q} ligou para dizer que está ótimo. Três vezes, na mesma tarde', s: 'Quem está ótimo não costuma ligar três vezes.', ops: [
    ['Perguntar com calma o que houve', { h: 1, l: 6 }, 'Um tombo no quintal, sem machucar. O susto queria companhia.'], ['Pedir a uma vizinha que passe lá', { l: 3, k: -0.02 }, 'A vizinha levou bolo e ficou para a novela.'], ['Voltar uma parte do caminho para ver', { h: 5, l: 9, e: 2 }, '{q} abriu a porta: "Mas eu disse que estava ótimo." E já tinha posto dois pratos.']] },
  { id: 'l_cao', peso: 2, quando: c => !!c.bicho, q: c => c.bicho, t: '{q} está há dois dias sem sair da porta', s: 'Puseram o telefone perto da orelha.', ops: [
    ['Falar o nome, daquele jeito', { f: 6 }, 'Do outro lado, um barulho de rabo no chão.'], ['Levar na próxima viagem', { f: 4, k: -0.02 }, '{q} já tem lugar na cabine: o seu.'], ['Mandar deixar uma camisa sua na porta', { f: 2 }, 'Dormiu em cima dela. A camisa era a boa.']] },
  { id: 'l_so', peso: 3, quando: c => c.r.so && !c.bicho, t: 'Ninguém ligou', s: 'Você está há quatro dias sem dizer uma frase que não termine em "completa, por favor".', ops: [
    ['Sentar no balcão em vez da mesa', { h: 1, f: 6, e: -3 }, 'Ficou uma hora falando de futebol com {p}. Você nem gosta tanto de futebol.'], ['Ligar para alguém de quem você gosta', { f: 4 }, '"Aconteceu alguma coisa?" Nada. Foi por isso que você ligou.', c => !!c.amigo], ['Aumentar o rádio e cantar', { f: 2, s: -1 }, 'A dupla da rádio agora é um trio.']] },
  { id: 'l_planta', peso: 1, quando: c => c.r.so, t: 'O vizinho avisa que a sua luz da sala está acesa há cinco dias', s: 'Ele perguntou se podia entrar para apagar. Também disse que a planta "já era".', ops: [
    ['Deixar entrar: a chave está no vaso', { f: 1, k: 0.01 }, 'Apagou a luz, levou a planta e devolveu com duas folhas novas.'], ['Deixar acesa: parece que há gente', { k: -0.03 }, 'A conta de luz veio com saudade.'], ['Pedir que converse com a planta', { f: 4 }, 'Ele conversou. Vocês nunca tinham trocado mais que bom-dia.']] },
  { id: 'l_casamento', peso: 2, quando: c => !!c.amigo, q: c => c.amigo, t: '{q} vai se mudar no sábado e contava com você', s: 'Não pelo caminhão. Quer dizer, também pelo caminhão.', ops: [
    ['Apertar a viagem para chegar no sábado', { h: 2, l: 7, s: 3 }, 'Você chegou às seis da manhã, com o caminhão e quatro cafés.'], ['Mandar {m}, que está por lá', { l: 3, n: 1 }, '{m} carregou a geladeira sem ajuda e ficou para o almoço.'], ['Mandar um abraço', { l: -5 }, 'O abraço não carrega sofá.']] },
  { id: 'l_bebe', peso: 5, quando: c => c.r.mora.some(m => m.bebe), q: c => c.r.mora.find(m => m.bebe)?.p, t: '{q} deu os primeiros passos', s: 'Foram três, da mesa até o sofá. Todo mundo ficou calado por um segundo antes de ligar para você.', ops: [
    ['Encostar o caminhão e chorar um pouco', { h: 1, f: 5, l: 3 }, 'Um motorista bateu no vidro para ver se estava tudo bem. Você contou. Ele também chorou.'], ['Voltar por casa, sem dormir na próxima cidade', { h: 5, l: 9, s: 4 }, 'Às três da manhã, {q} dormia. Às seis, andou até você: quatro passos.'], ['Pedir que contem tudo, com detalhe', { l: 2, f: 3 }, 'O primeiro passo foi com o pé esquerdo. Você anotou na nota do frete.']] },
  { id: 'l_janta', peso: 2, quando: c => c.r.mora.length >= 2, t: 'Em casa, inventaram a cadeira vazia: quem senta no seu lugar tem de imitar você', s: 'Puseram o telefone na mesa para você ouvir.', ops: [
    ['Corrigir a imitação', { f: 5 }, 'Ninguém fala assim. Todos juraram que você fala assim.'], ['Imitar cada um de volta', { h: 1, f: 6, e: -3 }, 'A ligação caiu no meio da melhor, e eles ligaram de novo.'], ['Dizer que está com sono', { f: -3, s: -1 }, 'Alguém imitou isso também.']] },
  { id: 'l_aniver', peso: 3, quando: c => !!c.amor, q: c => c.amor, t: 'O aniversário de {q} é na sexta, e a entrega também', s: '{q} disse que tudo bem comemorar na segunda. Disse devagar.', ops: [
    ['Rodar a volta por casa na quinta à noite', { h: 5, l: 9, s: 2 }, 'Bolo às onze da noite, estrada à uma. {q} foi até o portão de meia.'], ['Mandar flores por alguém da cidade', { k: -0.06, l: 4 }, 'As flores chegaram às oito, com o cartão trocado: "Feliz aposentadoria".'], ['Comemorar na segunda', { l: -3 }, 'Na segunda, o bolo já era de ontem.']] }
];

/** Entre uma viagem e outra. */
export const CASOS_CAM71: Caso71x[] = [
  { id: 'c_radio', t: 'No rádio, uma voz: "Você aí do para-choque engraçado, tem alguém no posto da reta?"', s: 'É {m}, que roda por essas estradas há mais tempo que o asfalto.', quando: c => c.anos < 4, ops: [
    ['Parar e dividir a mesa', { f: 4, n: 2 }, '{m} sabe onde o banho é quente, onde o pastel é ruim e onde a polícia para. Agora você também.'], ['Combinar de rodar em dupla', { n: 3, e: -3 }, 'Um dorme, o outro olha. As noites ficaram menores.'], ['Responder que está com pressa', { e: 2 }, '"Pressa é o nome do buraco", disse a voz.']] },
  { id: 'c_calendario', t: '{p} tem um caderno: quem deve café, quem sumiu, quem não pode comer pimenta', s: 'O seu nome está na página 12, com uma observação que a mão tapa.', ops: [
    ['Pedir para ler', { f: 3 }, '"Come devagar, deve estar triste." Você pediu mais um pastel, para confundir o caderno.'], ['Trazer para {p} um doce de cada cidade', { k: -0.05, n: 2, f: 4 }, 'O balcão virou um mapa em compota.'], ['Pagar tudo o que está pendurado na página', { k: -0.08, f: 5 }, 'Eram quatro cafés seus e onze de um rapaz novo, que não ficou sabendo.']] },
  { id: 'c_paracho', t: 'O seu para-choque está sem frase', s: 'Na estrada, isso é como sair sem calça.', ops: [
    ['Escrever uma de amor', { f: 4, k: -0.02 }, '"Saudade não paga pedágio." Um carro buzinou de acordo.'], ['Escrever uma engraçada', { f: 4, k: -0.02, n: 1 }, '"Não me siga, também me perdi." Seguiram.'], ['Deixar {m} escolher', { f: 3, k: -0.02 }, 'Você só leu o que estava escrito três cidades depois.']] },
  { id: 'c_exame', quando: c => c.r.idade >= 38, t: 'As costas travaram na hora de descer da cabine', s: 'Foram quatro minutos para chegar ao chão. {m} aplaudiu no fim.', ops: [
    ['Trocar o banco por um bom', { k: -0.35, sd: 4, e: -3 }, 'O banco respira, sobe e perdoa.'], ['Fazer os alongamentos de {m}', { sd: 2, f: 3 }, 'São sete, numa ordem que só faz sentido em cima de um pneu. Funcionam.'], ['Descer mais devagar', { sd: -2 }, 'Agora são seis minutos.']] },
  { id: 'c_novato', quando: c => c.anos >= 5, t: 'Uma pessoa de vinte e um anos, primeira viagem, pede para seguir as suas luzes na serra', s: 'As mãos dela não largam o volante nem parada.', ops: [
    ['Ir na frente, devagar, piscando nas curvas', { n: 3, f: 5 }, 'No pé da serra, ela desceu e abraçou o seu retrovisor.'], ['Explicar o freio motor, com um desenho', { n: 2, e: -1 }, 'O desenho continua no quebra-sol dela.'], ['Dizer que cada um aprende do seu jeito', { n: -2, f: -2 }, 'Você olhou o retrovisor a descida inteira.']] },
  { id: 'c_parcela', peso: 4, quando: c => !!c.deve, t: 'A parcela do caminhão vence no dia 10, e o frete só paga no dia 25', s: 'O banco não conhece o dia 25.', ops: [
    ['Pedir um adiantamento a quem contratou', { n: -1, e: 1 }, 'Adiantaram metade. A outra metade veio no dia 25, como todo mundo sabia.'], ['Pegar um frete curto no fim de semana', { k: 0.15, e: 4, l: -3 }, 'Pagou a parcela com areia. Você, com sono.'], ['Atrasar e pagar a multa', { k: -0.08, e: 3 }, 'O banco agora conhece o dia 25. Cobrou por isso.']] },
  { id: 'c_proprio', peso: 4, quando: c => !c.temCam && c.anos >= 3, t: '{m} vai trocar de caminhão e oferece ensinar você a fazer a conta de ter um', s: 'Num guardanapo: parcela, pneu, diesel, revisão. O guardanapo não deu.', ops: [
    ['Fazer a conta inteira, em três guardanapos', { n: 2, f: 2 }, 'Sobra, se o pneu durar. Os caminhões à venda estão no pátio, aqui embaixo.'], ['Ir ver um com {m}, no sábado', { f: 4, k: -0.01 }, 'Era lindo e tinha um segredo no diferencial. {m} ouviu da calçada.'], ['Ficar com o caminhão dos outros', { e: -4 }, 'Quando quebra, você liga e dorme.']] },
  { id: 'c_carona', t: 'Um senhor de mala de papelão pede carona até onde a estrada acaba', s: 'Vai conhecer um irmão. Os dois têm mais de setenta e se acharam este mês.', ops: [
    ['Levar', { f: 7 }, 'No portão, os dois tinham o mesmo nariz e o mesmo jeito de não saber o que fazer com as mãos.'], ['Pagar a passagem do ônibus dele', { k: -0.03, f: 3 }, 'Ele acenou da janela até a curva.'], ['Dizer que a empresa não deixa', { f: -3 }, 'Outro caminhão parou trinta metros à frente.']] },
  { id: 'c_banho', t: 'O posto da reta foi vendido e vai virar outra coisa', s: '{p} já embrulhou as xícaras em jornal.', quando: c => c.anos >= 8, ops: [
    ['Juntar os motoristas e ajudar {p} a alugar outro ponto', { k: -0.1, n: 4, f: 5 }, 'Vinte e três caminhões na inauguração. O caderno veio junto.'], ['Ficar com uma xícara', { f: 3 }, 'É a lascada. Você pediu essa.'], ['Aprender outro caminho', { f: -4 }, 'O café do novo é bom. Ninguém sabe que você não pode com pimenta.']] }
];
