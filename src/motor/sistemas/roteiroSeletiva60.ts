/**
 * VIDA 60 · a seletiva de cada esporte, com a cena do esporte.
 *
 * Antes, só o futebol (a peneira) e, em parte, o basquete e o tênis tinham texto próprio: nos outros esportes a cena era
 * "dezenas de atletas, cronômetro na mão dos técnicos", a "bateria de testes técnicos" e "dar tudo na última volta" —
 * para um jogador de vôlei, uma lutadora ou um nadador. Aqui cada esporte tem a sua cena (o lugar, o que se testa, o
 * que os olhos do técnico procuram), as quatro formas de abordar o começo, as três de abordar o fim, o elogio e a crítica
 * de cada aspecto e a linha da lista no fim do dia.
 *
 * É uma folha: só importa o tipo `Dominio`. Os textos descrevem, de modo geral, como esses testes costumam ser; nenhum
 * é a descrição de uma federação ou de um clube real (abstração do jogo, Manual §12).
 */
import type { Dominio } from '../tipos';

export type AspectoDaSeletiva = 'tecnica' | 'fisico' | 'leitura' | 'nervos';

export interface RoteiroDaSeletiva {
  /** A cena do começo: o lugar da seletiva entra na frente (`${lugar}, ...`). */
  comeco: (lugar: string) => string;
  /** As quatro formas de abordar o começo (os ids são os da etapa: simples, arriscar, intensidade, familia). */
  opcoesComeco: { simples: string; arriscar: string; intensidade: string; familia: string };
  /** A cena do fim. */
  fim: string;
  /** As três formas de abordar o fim (poupar, chamar, coletivo). */
  opcoesFim: { poupar: string; chamar: string; coletivo: string };
  /** O que o treinador elogia ("do seu saque") e critica ("o ataque ainda não passa pelo bloqueio"). */
  elogio: Record<AspectoDaSeletiva, string>;
  critica: Record<AspectoDaSeletiva, string>;
  /** A cena do teste do time de cima (a rota amadora): o começo e o fim. */
  adulto: { comeco: string; fim: string };
  /** "o nome" ou "a marca": como a lista chama quem fica. */
  lista: { passou: string; naoPassou: string; volta: string };
  /** O resumo para o convite ("Dezenas de atletas, poucas vagas"). */
  concorrencia: string;
  /** Quem indica, na frase do convite ("viu você jogar e indicou para a seletiva"). */
  viu: string;
}

const ROTEIROS: Partial<Record<Dominio, RoteiroDaSeletiva>> = {
  volei: {
    comeco: l => `${l}, ginásio, oito da manhã. Quatro quadras armadas, trinta meninos e meninas por rede, os técnicos de prancheta atrás da linha. Primeiro, fundamentos: recepção de saque, levantamento, ataque na entrada.`,
    opcoesComeco: { simples: 'Receber bem e levantar certo, sem inventar', arriscar: 'Sacar forte e atacar a bola difícil para aparecer', intensidade: 'Mergulhar em toda bola, mostrar vontade', familia: 'Olhar para a arquibancada, onde alguém de casa veio junto, e jogar tranquilo' },
    fim: 'Set de treino, 20 a 20. As pernas pesam, a rede parece mais alta; os técnicos começam a riscar nomes na prancheta.',
    opcoesFim: { poupar: 'Poupar o braço e o salto para o fim do set', chamar: 'Pedir a bola no ponto decisivo', coletivo: 'Jogar para o time: cobrir o bloqueio, levantar para quem está melhor' },
    elogio: { tecnica: 'do seu saque e da sua recepção', fisico: 'do seu salto, que não caiu no fim', leitura: 'da sua leitura do bloqueio', nervos: 'da sua calma nos pontos finais' },
    critica: { tecnica: 'a recepção ainda não está no nível da equipe', fisico: 'o salto caiu no fim do set', leitura: 'faltou jogo de competição: você chegou tarde na cobertura', nervos: 'o nervosismo apareceu nos primeiros saques' },
    adulto: { comeco: 'Primeiro treino com o elenco adulto: a rede é a mesma, a bola vem mais rápido. As atletas e os atletas do clube olham de lado: mais um que veio da liga amadora. Recepção, levantamento, ataque.', fim: 'Set de treino contra o time reserva, no último dia. A comissão técnica olha a recepção e o ataque no pé da rede.' },
    lista: { passou: 'No fim do dia, o técnico leu os nomes que ficavam na lista. O seu estava lá.', naoPassou: 'Leram a lista dos que ficavam e o seu nome não estava. Você juntou a mochila e a bola e foi.', volta: 'Na volta, a bola de vôlei no colo pesou mais do que na ida.' },
    concorrencia: 'Dezenas de atletas por vaga na equipe de base',
    viu: 'viu você jogar'
  },
  basquete: {
    comeco: l => `${l}, quadra coberta, oito da manhã. Quarenta garotos de colete, três técnicos e uma fita métrica na porta. Medem a altura, o alcance, depois vêm os fundamentos: drible, passe de peito, arremesso parado e em movimento.`,
    opcoesComeco: { simples: 'Fazer o fundamento certo: passe limpo, arremesso sem pressa', arriscar: 'Tentar a bandeja difícil e o arremesso de longe para aparecer', intensidade: 'Correr a quadra toda e brigar por todo rebote', familia: 'Olhar para a arquibancada, onde alguém de casa veio junto, e jogar tranquilo' },
    fim: 'Rachão de cinco contra cinco, últimos dez minutos. As pernas pesam, a bola escorrega; os técnicos riscam nomes na prancheta.',
    opcoesFim: { poupar: 'Guardar fôlego para a defesa do fim', chamar: 'Pedir a bola no ataque e decidir a posse', coletivo: 'Jogar para o time: passar, bloquear, fechar o garrafão' },
    elogio: { tecnica: 'do seu arremesso e do seu drible', fisico: 'do seu fôlego e da sua presença no garrafão', leitura: 'da sua leitura de jogo na quadra', nervos: 'da sua calma com a bola na mão' },
    critica: { tecnica: 'o arremesso e o drible ainda não estão no nível da equipe', fisico: 'você perdeu intensidade na defesa no fim', leitura: 'faltou jogo competitivo: a rotação da defesa chegou tarde', nervos: 'o nervosismo apareceu nos primeiros arremessos' },
    adulto: { comeco: 'Primeiro treino com o elenco adulto: o jogo é mais físico, o contato é de verdade. Os jogadores do clube olham de lado: mais um que veio da liga amadora. Arremessos, bloqueios, transição.', fim: 'Rachão contra os reservas, no último dia. A comissão técnica olha a defesa e a tomada de decisão.' },
    lista: { passou: 'No fim da manhã, o técnico chamou os nomes que ficavam. O seu estava na lista.', naoPassou: 'O técnico leu a lista dos que ficavam e o seu nome não veio. Você pegou a bola debaixo do braço e foi embora.', volta: 'Na volta, a quadra ficou na cabeça: cada arremesso que não entrou.' },
    concorrencia: 'Dezenas de garotos para poucas vagas na equipe de base',
    viu: 'viu você jogar'
  },
  natacao: {
    comeco: l => `${l}, piscina de 25 metros, seis da manhã. Água fria, raias numeradas, o cronômetro na mão dos técnicos na borda. Primeiro, a bateria: 50 metros livre, 50 de costas, 50 de peito, cada um com o tempo anotado.`,
    opcoesComeco: { simples: 'Nadar cada prova no ritmo, sem queimar a largada', arriscar: 'Sair forte na largada para marcar um tempo que chame atenção', intensidade: 'Dar tudo em todas as baterias, mostrar vontade', familia: 'Olhar para a arquibancada, onde alguém de casa veio junto, e nadar tranquilo' },
    fim: 'A prova final: 100 metros livre, raia de dentro. O ombro e a coxa já sentem a manhã inteira; os técnicos descem para a borda para ver a virada.',
    opcoesFim: { poupar: 'Poupar os primeiros 50 para ter o que gastar no fim', chamar: 'Sair na frente e segurar a liderança até a parede', coletivo: 'Seguir o plano que o técnico passou: parcial, virada, finalização' },
    elogio: { tecnica: 'da sua braçada e da sua virada', fisico: 'do seu fôlego, que aguentou até a parede', leitura: 'de como você dividiu a prova', nervos: 'da sua calma na largada' },
    critica: { tecnica: 'a braçada e a virada ainda não estão no nível da equipe', fisico: 'o último 50 caiu: faltou resistência', leitura: 'você gastou tudo no começo da prova e faltou ritmo', nervos: 'o nervosismo apareceu na largada' },
    adulto: { comeco: 'Primeiro treino com a equipe adulta: a série é o dobro da que você nada, a raia é dividida com quem tem tempo de campeonato. Aquecimento de 1.500 metros e depois séries curtas com o técnico na borda.', fim: 'A prova final no último dia, contra o tempo da equipe. A comissão técnica olha o tempo e a técnica da virada.' },
    lista: { passou: 'No fim da manhã, afixaram a lista dos tempos e dos nomes que ficavam. O seu estava nela.', naoPassou: 'Afixaram a lista na parede da piscina; o seu tempo não bastou. Você enxugou o cabelo e foi para casa.', volta: 'Na volta, o cheiro de cloro ficou na pele e o tempo na cabeça.' },
    concorrencia: 'Dezenas de nadadores para poucas vagas na equipe de base',
    viu: 'viu o seu tempo'
  },
  atletismo: {
    comeco: l => `${l}, pista de atletismo, sete da manhã. Piso molhado de orvalho, números presos na camiseta, os técnicos com cronômetro e trena na borda. Primeiro, as provas de velocidade e de salto: largada, 100 metros, salto em distância.`,
    opcoesComeco: { simples: 'Correr a prova com a técnica certa, sem forçar a passada', arriscar: 'Sair forte na largada e atacar a marca para chamar atenção', intensidade: 'Dar tudo em todas as provas, mostrar vontade', familia: 'Olhar para a arquibancada, onde alguém de casa veio junto, e correr tranquilo' },
    fim: 'A prova final, na prova principal. O corpo já sente a manhã inteira; os técnicos se aproximam da pista com a prancheta.',
    opcoesFim: { poupar: 'Poupar o corpo e guardar o melhor para a última tentativa', chamar: 'Ir para a marca máxima na última tentativa', coletivo: 'Seguir o plano que o técnico passou: ritmo, passada, chegada' },
    elogio: { tecnica: 'da sua largada e da sua passada', fisico: 'do seu fôlego, que aguentou até a chegada', leitura: 'de como você dosou a prova', nervos: 'da sua calma na largada' },
    critica: { tecnica: 'a largada e a passada ainda não estão no nível da equipe', fisico: 'você perdeu velocidade no fim da prova', leitura: 'faltou experiência de competição: você gastou tudo antes da curva', nervos: 'o nervosismo apareceu na largada' },
    adulto: { comeco: 'Primeiro treino com a equipe adulta: a série de tiros é maior, a pista é dividida com quem tem índice de campeonato. Aquecimento, educativos e tiros com o técnico de cronômetro.', fim: 'A prova no último dia, contra a marca da equipe. A comissão técnica olha a marca e a regularidade.' },
    lista: { passou: 'No fim da manhã, o técnico anotou os nomes que ficavam, ao lado das marcas. O seu estava na lista.', naoPassou: 'Leram as marcas e os nomes que ficavam, e o seu não estava. Você desamarrou a sapatilha e foi embora.', volta: 'Na volta, a marca ficou rodando na cabeça: décimos que não vieram.' },
    concorrencia: 'Dezenas de atletas para poucas vagas na equipe de base',
    viu: 'viu a sua marca'
  },
  lutas: {
    comeco: l => `${l}, tatame, oito da manhã. Pesagem na entrada, kimono ou luva conforme a luta, os técnicos sentados ao lado do tatame. Primeiro, o aquecimento e os fundamentos: postura, distância, golpes e quedas, rolas com um colega do seu peso.`,
    opcoesComeco: { simples: 'Fazer o fundamento certo: guarda fechada, distância, sem pressa', arriscar: 'Atacar primeiro, com a técnica mais difícil, para aparecer', intensidade: 'Pressionar o tempo todo, mostrar vontade', familia: 'Olhar para a lateral, onde alguém de casa veio junto, e lutar tranquilo' },
    fim: 'A luta de avaliação, rounds finais contra um candidato do seu peso. O corpo pesa, a respiração aperta; os técnicos começam a anotar.',
    opcoesFim: { poupar: 'Poupar fôlego e defender até o fim do round', chamar: 'Ir para cima e tentar fechar a luta antes do gongo', coletivo: 'Seguir o plano do treinador: distância, entrada, saída' },
    elogio: { tecnica: 'da sua técnica de golpe e de queda', fisico: 'do seu fôlego, que aguentou o round', leitura: 'de como você leu o adversário', nervos: 'da sua calma sob pressão' },
    critica: { tecnica: 'a técnica ainda não está no nível da equipe', fisico: 'o fôlego caiu no último round', leitura: 'faltou experiência de luta: você entrou na distância errada', nervos: 'o nervosismo apareceu nos primeiros segundos' },
    adulto: { comeco: 'Primeiro treino com a equipe adulta: o treino é mais pesado, a rola é com quem já lutou campeonato. Os atletas da equipe olham de lado: mais um que veio do torneio aberto. Aquecimento, técnica e rolas.', fim: 'Luta de avaliação contra um atleta da equipe, no último dia. A comissão técnica olha a técnica e a cabeça.' },
    lista: { passou: 'No fim da manhã, o técnico chamou os nomes que ficavam na equipe. O seu estava entre eles.', naoPassou: 'O técnico chamou os nomes que ficavam, e o seu não veio. Você enrolou a faixa e foi embora.', volta: 'Na volta, a luta ficou passando de novo na cabeça: o que poderia ter sido diferente.' },
    concorrencia: 'Dezenas de lutadores para poucas vagas na equipe',
    viu: 'viu você lutar'
  },
  tenis: {
    comeco: l => `${l}, quadras de saibro, oito da manhã. Dez tenistas por quadra, os treinadores de bloco na mão atrás do alambrado. Primeiro, a bateria técnica: saque, devolução, forehand, backhand, voleio.`,
    opcoesComeco: { simples: 'Jogar a bola dentro, sem tentar nada além do que sabe', arriscar: 'Bater forte e buscar a linha para aparecer', intensidade: 'Correr em todas as bolas, mostrar vontade', familia: 'Olhar para o alambrado, onde alguém de casa veio junto, e jogar tranquilo' },
    fim: 'O jogo-treino, set único contra outro candidato. O braço pesa, a perna pede água; os treinadores se aproximam da quadra.',
    opcoesFim: { poupar: 'Poupar as pernas e construir o ponto com paciência', chamar: 'Ir para cima e fechar os pontos na rede', coletivo: 'Seguir o plano combinado com o treinador: direção, profundidade, paciência' },
    elogio: { tecnica: 'do seu saque e da sua direita', fisico: 'do seu fôlego, que aguentou o set', leitura: 'de como você construiu os pontos', nervos: 'da sua calma nos pontos importantes' },
    critica: { tecnica: 'o saque e a devolução ainda não estão no nível do alto rendimento', fisico: 'o fôlego caiu no fim do set', leitura: 'faltou jogo de torneio: você errou a escolha da bola no ponto importante', nervos: 'o nervosismo apareceu nos primeiros games' },
    adulto: { comeco: 'Primeiro treino com a equipe adulta: a bola vem mais rápida, os pontos são mais curtos. Aquecimento, bateria de saques e devoluções com o treinador de bloco na mão.', fim: 'Set de avaliação contra um jogador da equipe, no último dia. A comissão técnica olha a regularidade e a cabeça nos pontos importantes.' },
    lista: { passou: 'No fim da manhã, o treinador chamou os que ficavam para a semana de testes e depois para o grupo. O seu nome estava entre eles.', naoPassou: 'O treinador chamou os que ficavam, e o seu nome não veio. Você guardou a raquete na capa e foi embora.', volta: 'Na volta, os pontos que escaparam ficaram na cabeça.' },
    concorrencia: 'Dezenas de tenistas para poucas vagas no grupo de alto rendimento',
    viu: 'viu você jogar'
  },
  futsal: {
    comeco: l => `${l}, quadra de futsal, oito da manhã. Trinta garotos de colete, dois treinadores de prancheta. Primeiro, fundamentos de quadra: passe curto, domínio no espaço pequeno, finalização, marcação.`,
    opcoesComeco: { simples: 'Fazer o simples bem feito: toque curto, sem inventar', arriscar: 'Tentar o drible e a finalização difícil para aparecer', intensidade: 'Correr em todas, marcar forte, mostrar vontade', familia: 'Olhar para a arquibancada, onde alguém de casa veio junto, e jogar tranquilo' },
    fim: 'Jogo-treino, últimos dez minutos de quadra. O ritmo é alto, as pernas pesam; os treinadores começam a anotar nomes.',
    opcoesFim: { poupar: 'Guardar fôlego para a transição do fim', chamar: 'Pedir a bola e chamar o jogo', coletivo: 'Jogar para o time: tocar, trocar de posição, fechar o espaço' },
    elogio: { tecnica: 'do seu domínio no espaço pequeno', fisico: 'do seu fôlego, que aguentou a rotação', leitura: 'da sua leitura de quadra', nervos: 'da sua calma com a bola nos pés' },
    critica: { tecnica: 'a técnica no espaço pequeno ainda não está no nível da base', fisico: 'você perdeu intensidade na transição no fim', leitura: 'faltou jogo competitivo: a marcação chegou tarde', nervos: 'o nervosismo apareceu nos primeiros toques' },
    adulto: { comeco: 'Primeiro treino com o elenco adulto: o ritmo é maior e o espaço, menor. Os jogadores do clube olham de lado: mais um que veio da liga amadora. Rodas de passe, finalização, jogada ensaiada.', fim: 'Jogo-treino contra os reservas, no último dia. A comissão técnica olha a marcação e o jogo coletivo.' },
    lista: { passou: 'No fim da manhã, o treinador chamou os nomes que ficavam. O seu foi um deles.', naoPassou: 'O treinador chamou os nomes que ficavam, e o seu não estava. Você pegou a chuteira de salão e foi embora.', volta: 'Na volta, a bola pesada da quadra ficou na cabeça.' },
    concorrencia: 'Dezenas de garotos para poucas vagas na equipe de base',
    viu: 'viu você jogar'
  }
};

/** O roteiro do esporte, ou `undefined` no futebol (que tem o texto de sempre). */
export const roteiroDaSeletiva60 = (d: Dominio): RoteiroDaSeletiva | undefined => ROTEIROS[d];

/* ------------------------------------------------------------------ VIDA 61 · a posição ou a prova de cada um */

/**
 * VIDA 61: dentro de cada esporte, a seletiva muda conforme a posição, a prova ou a categoria com que a pessoa foi chamada
 * (o levantador não é testado como o líbero; o nadador de 50 metros não faz a bateria do de 400). Cada vida sorteia uma,
 * sempre a mesma para a mesma chave (a vida e a seletiva), e a cena do começo e a do fim falam dela. Abstração do jogo.
 */
export interface VariacaoDaSeletiva61 { id: string; rotulo: string; comeco: string; fim: string }

const VARIANTES61: Partial<Record<Dominio, VariacaoDaSeletiva61[]>> = {
  volei: [
    { id: 'levantador', rotulo: 'levantador', comeco: 'Você foi chamado como levantador: o técnico quer ver a sua distribuição e a velocidade da bola na mão do atacante.', fim: 'No jogo-treino, a bola passa pela sua mão em quase toda jogada, e o técnico anota a cada levantamento.' },
    { id: 'ponteiro', rotulo: 'ponteiro', comeco: 'Você foi chamado como ponteiro: recepção de saque e ataque pela entrada de rede são o que os técnicos olham primeiro.', fim: 'No jogo-treino, a bola vem para você quando o set aperta, e o ataque não pode falhar.' },
    { id: 'central', rotulo: 'central', comeco: 'Você foi chamado como central: o tempo de ataque, o bloqueio e a velocidade do deslocamento na rede entram na planilha deles.', fim: 'No jogo-treino, a rede é sua: bloquear o ponteiro de lá e chegar a tempo na bola rápida.' },
    { id: 'libero', rotulo: 'líbero', comeco: 'Você foi chamado como líbero: defesa, recepção e leitura do ataque adversário são o teste inteiro, sem direito a atacar.', fim: 'No jogo-treino, cada bola na quadra do fundo é sua, e o técnico conta as que você não deixou cair.' }
  ],
  natacao: [
    { id: 'velocidade', rotulo: 'prova de velocidade', comeco: 'Você foi inscrito nas provas de velocidade: o 50 livre e o 50 de costas decidem, e um centésimo muda a ordem da lista.', fim: 'Na última bateria, o 50 livre: largada, virada curta e nada de respirar no fim.' },
    { id: 'tecnica', rotulo: 'costas e peito', comeco: 'Você foi inscrito nas provas de técnica: costas e peito, onde o treinador olha o braço, a pernada e a virada tanto quanto o tempo.', fim: 'Na última bateria, o 100 de peito: o treinador acompanha a sua pernada da borda, descalço, com a prancheta molhada.' },
    { id: 'borboleta', rotulo: 'borboleta', comeco: 'Você foi inscrito no borboleta: ombro e ondulação são a prova inteira, e a resistência aparece cedo.', fim: 'Na última bateria, o 100 borboleta: os últimos 25 metros mostram quem tinha fôlego de verdade.' },
    { id: 'fundo', rotulo: 'prova de fundo', comeco: 'Você foi inscrito nas provas de fundo: 400 e 800 livre, onde o ritmo constante vale mais que a largada.', fim: 'Na última bateria, os 800 livre: dezesseis piscinas contadas pelo juiz da raia, no mesmo ritmo.' }
  ],
  lutas: [
    { id: 'leve', rotulo: 'categoria leve', comeco: 'Você pesou na categoria leve: velocidade, esquiva e fôlego contam mais que força, e o adversário costuma ser mais rápido que você.', fim: 'No último combate de teste, o ritmo não cai: o técnico quer ver se você ainda se mexe no terceiro round.' },
    { id: 'medio', rotulo: 'categoria média', comeco: 'Você pesou na categoria média: a que mais tem gente na seletiva, e por isso a mais disputada.', fim: 'No último combate de teste, o técnico escolhe um adversário do seu peso que já ganhou duas e quer ver o que você faz.' },
    { id: 'pesado', rotulo: 'categoria pesada', comeco: 'Você pesou na categoria pesada: poucos na lista, golpes que contam e o teste de resistência pesa mais que nos outros.', fim: 'No último combate de teste, o desafio é não se desgastar nos primeiros minutos: o técnico olha a sua respiração.' },
    { id: 'base', rotulo: 'categoria de base', comeco: 'Você entrou pela categoria de base: o técnico avalia o que você pode ser daqui a dois anos mais do que o que você é hoje.', fim: 'No último combate de teste, o técnico não conta pontos: ele observa como você aprende a cada troca.' }
  ],
  atletismo: [
    { id: 'velocidade', rotulo: 'velocidade', comeco: 'Você foi inscrito na velocidade: 100 e 200 metros, e a largada e a reação ao tiro são o primeiro corte.', fim: 'Na última prova, o 200 metros: a curva decide, e os técnicos ficam na reta final com cronômetro e trena.' },
    { id: 'saltos', rotulo: 'saltos', comeco: 'Você foi inscrito nos saltos: distância e altura, com a passada de aproximação medida e remarcada duas vezes.', fim: 'Na última prova, as três tentativas do salto em distância: o técnico anota a aproximação de cada uma.' },
    { id: 'meiofundo', rotulo: 'meio-fundo', comeco: 'Você foi inscrito no meio-fundo: 800 e 1.500 metros, onde a estratégia da prova pesa tanto quanto o fôlego.', fim: 'Na última prova, os 1.500 metros: o ritmo da primeira volta e a decisão do último giro dizem tudo.' },
    { id: 'arremesso', rotulo: 'arremessos', comeco: 'Você foi inscrito nos arremessos: peso e dardo, onde a técnica de giro e o apoio valem mais que a força bruta.', fim: 'Na última prova, as tentativas do peso: o técnico mede, remede e anota o apoio dos pés em cada uma.' }
  ],
  basquete: [
    { id: 'armador', rotulo: 'armador', comeco: 'Você foi chamado como armador: condução de bola, passe e leitura da defesa são o teste inteiro.', fim: 'No jogo-treino, a bola começa em você e o técnico conta as assistências, mais que os pontos.' },
    { id: 'ala', rotulo: 'ala', comeco: 'Você foi chamado como ala: arremesso, velocidade na transição e defesa no perímetro entram na planilha.', fim: 'No jogo-treino, a bola vem em transição e o técnico quer ver você decidir rápido, sem forçar.' },
    { id: 'pivo', rotulo: 'pivô', comeco: 'Você foi chamado como pivô: rebote, posicionamento no garrafão e proteção de aro são o que os olhos procuram.', fim: 'No jogo-treino, o garrafão é seu: cada rebote ofensivo e cada toco entram na conta do técnico.' }
  ],
  tenis: [
    { id: 'saibro', rotulo: 'jogo de fundo', comeco: 'Você joga de fundo de quadra: paciência, trocas longas e fôlego são o que mais contam no saibro da seletiva.', fim: 'No último set de teste, o ponto longo: quem erra primeiro perde, e o técnico espera para ver quem é.' },
    { id: 'rapida', rotulo: 'jogo agressivo', comeco: 'Você joga de ataque: saque forte, primeira bola agressiva e ida à rede, em quadra rápida.', fim: 'No último set de teste, cada game de saque é uma pequena prova de nervos, e o técnico conta os aces e as duplas-faltas.' },
    { id: 'completo', rotulo: 'jogo completo', comeco: 'Você joga sem um ponto forte e nem um fraco: o técnico quer ver se o seu jogo se adapta ao que o adversário faz.', fim: 'No último set de teste, o adversário muda de tática no meio e o técnico anota como você reage.' }
  ],
  futsal: [
    { id: 'fixo', rotulo: 'fixo', comeco: 'Você foi chamado como fixo: marcação, saída de bola e leitura de jogo na defesa são o que contam.', fim: 'No jogo-treino, a saída de bola passa por você, e o técnico conta o que você não deixou passar.' },
    { id: 'ala', rotulo: 'ala', comeco: 'Você foi chamado como ala: velocidade, drible curto e a descida pelos lados da quadra pequena.', fim: 'No jogo-treino, a bola corre pelos lados e o técnico quer ver o último passe, mais que o gol.' },
    { id: 'pivo', rotulo: 'pivô', comeco: 'Você foi chamado como pivô: segurar a bola de costas e finalizar sob marcação são o teste inteiro.', fim: 'No jogo-treino, a bola chega de costas para o gol, e o técnico conta o que você faz com ela.' },
    { id: 'goleiro', rotulo: 'goleiro', comeco: 'Você foi chamado como goleiro: reflexo, saída do gol e jogo com os pés, que no futsal vale como um jogador a mais.', fim: 'No jogo-treino, os chutes de perto e a reposição com a mão: o técnico olha cada saída de bola sua.' }
  ]
};

const hash61 = (t: string) => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

/** A posição ou a prova desta vida nesta seletiva (futebol: nenhuma). Sempre a mesma para a mesma chave. */
export function variacaoDaSeletiva61(d: Dominio, chave: string): VariacaoDaSeletiva61 | undefined {
  const l = VARIANTES61[d];
  return l ? l[hash61(`${d}:${chave}`) % l.length] : undefined;
}
