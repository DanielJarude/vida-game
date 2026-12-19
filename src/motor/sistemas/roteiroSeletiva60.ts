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
