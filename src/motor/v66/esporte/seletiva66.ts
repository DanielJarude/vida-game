/**
 * VIDA 66 · AS SITUAÇÕES DA SELETIVA. O roteiro de cada esporte e a posição continuam em `sistemas/roteiroSeletiva60`. Aqui:
 * a posição do futebol (que ficou de fora na 61), as aberturas de quem já tentou antes, e uma situação por etapa (a chuva,
 * o colega que não passa a bola, a prova atrasada) que favorece um jeito de se apresentar e pesa contra outro.
 *
 * A situação anda com a tentativa: a mesma vida não a repete até passar por todas. Folha pura: só importa tipos.
 */
import type { Dominio, Posicao } from '../../tipos';

export interface PosicaoNaPeneira66 { rotulo: string; comeco: string; fim: string }
export const FUTEBOL66: Record<Posicao, PosicaoNaPeneira66> = {
  goleiro: { rotulo: 'goleiro', comeco: 'Você foi chamado como goleiro: um treinador só para os goleiros, bola rasteira nos dois cantos, saída pelo alto e reposição com o pé.', fim: 'No jogo-treino, o seu time quase não é atacado; quando for, vai ser uma bola só, e é ela que contam.' },
  lateral: { rotulo: 'lateral', comeco: 'Você foi chamado como lateral: ida e volta pelo corredor, cruzamento em movimento e um contra um na defesa.', fim: 'No jogo-treino, o corredor é seu nos dois sentidos, e a prancheta anota se você volta.' },
  zagueiro: { rotulo: 'zagueiro', comeco: 'Você foi chamado como zagueiro: bola aérea, antecipação e o primeiro passe saindo de trás.', fim: 'No jogo-treino, o centroavante de lá é um palmo maior, e a comissão quer ver quem chega antes.' },
  volante: { rotulo: 'volante', comeco: 'Você foi chamado como volante: cobertura, desarme em pé e passe curto com alguém nas costas.', fim: 'No jogo-treino, a bola perdida pelos outros cai toda no seu setor.' },
  meia: { rotulo: 'meia', comeco: 'Você foi chamado como meia: receber de costas, virar o jogo e achar o passe que ninguém viu.', fim: 'No jogo-treino, todo ataque passa por você; se o time para, é para você que olham.' },
  ponta: { rotulo: 'ponta', comeco: 'Você foi chamado como ponta: arrancada, drible para dentro e finalização com a perna trocada.', fim: 'No jogo-treino, o lateral de lá já entendeu o seu drible, e você precisa de outro.' },
  atacante: { rotulo: 'atacante', comeco: 'Você foi chamado como atacante: finalização de primeira, cabeceio e movimentação entre os zagueiros.', fim: 'No jogo-treino, a chance clara demora a vir, e ninguém promete que venha outra.' }
};

/** Quem já tentou não lê a mesma abertura: a segunda peneira, a terceira... (a primeira é a de sempre). */
const ABERTURAS: ((lugar: string) => string)[] = [
  l => `${l}, sete e meia. A fila já dobra a esquina, e você reconhece dois ou três da outra peneira. Colete, número nas costas, três treinadores.`,
  l => `${l}, campo de grama sintética, nove da manhã. Desta vez dividiram por idade: quarenta por grupo, dez minutos para cada um aparecer.`,
  l => `${l}, oito da manhã, portão fechado para os pais. Um treinador lê as regras em voz alta: dois toques, sem parar, sem reclamar.`,
  l => `${l}, tarde de sol. Quem organiza avisa que hoje há observador de outro clube no alambrado, e todo mundo arruma a meia.`,
  l => `${l}, seis e quarenta da manhã. Você chegou cedo o bastante para ver marcarem as linhas do campo com cal.`
];
export const aberturaDoFutebol66 = (tentativa: number, lugar: string): string | undefined => (tentativa < 1 ? undefined : ABERTURAS[(tentativa - 1) % ABERTURAS.length](lugar));
const NAO = [
  'Leram dezoito nomes. Você contou até o fim, para ter certeza.',
  'O treinador agradeceu a todos e dobrou a lista. O seu nome não tinha saído dela.',
  'Chamaram o da fila ao lado e o de trás. Você já sabia antes de acabar.',
  'A lista foi colada no portão. Você leu duas vezes, a segunda mais devagar.'
];
export const naoPassouNoFutebol66 = (tentativa: number): string | undefined => (tentativa < 1 ? undefined : NAO[(tentativa - 1) % NAO.length]);

export interface Situacao66 { id: string; texto: string; ajuda: string; pesa: string }
type Etapas = { comeco: Situacao66[]; final: Situacao66[] };
const s = (id: string, ajuda: string, pesa: string, texto: string): Situacao66 => ({ id, ajuda, pesa, texto });

const CAMPO: Etapas = {
  comeco: [
    s('chuva', 'simples', 'arriscar', 'Choveu a noite toda: a bola corre mais no meio e morre perto das laterais.'),
    s('nome', 'arriscar', 'simples', 'São tantos coletes iguais que os treinadores chamam pelo número. Quem não faz algo diferente some.'),
    s('fominha', 'intensidade', 'familia', 'O seu grupo tem dois que não passam a bola. Ou você vai buscar, ou assiste.'),
    s('atraso', 'familia', 'intensidade', 'A sua turma entra só depois de duas horas de espera em pé, e o nervosismo teve tempo de crescer.'),
    s('fundamento', 'simples', 'intensidade', 'O treinador avisa que hoje só anota erro de passe. O resto, disse, vê depois.'),
    s('curto', 'intensidade', 'simples', 'Encurtaram o tempo: seis minutos por grupo, sem segunda chance.'),
    s('conhecido', 'arriscar', 'familia', 'O marcador do seu lado é o melhor da turma, e todos os olhos estão nele. Passar por ele é ser visto.')
  ],
  final: [
    s('calor', 'poupar', 'chamar', 'O sol do meio-dia bate de frente, e metade do time já anda.'),
    s('empate', 'chamar', 'poupar', 'O jogo-treino está empatado, e a comissão avisa que o próximo gol encerra.'),
    s('trocado', 'coletivo', 'chamar', 'Trocaram metade do seu time no intervalo: ninguém sabe o nome de ninguém.'),
    s('falha', 'coletivo', 'poupar', 'Um colega falhou no gol e baixou a cabeça. O grupo está em silêncio.'),
    s('alongou', 'poupar', 'coletivo', 'Os vinte minutos viraram quarenta: querem ver quem ainda corre no fim.'),
    s('reserva', 'chamar', 'coletivo', 'Você entrou só nos últimos dez minutos, com a prancheta quase cheia.')
  ]
};
const QUADRA: Etapas = {
  comeco: [
    s('piso', 'simples', 'intensidade', 'O piso está úmido perto da linha, e já houve dois escorregões.'),
    s('barulho', 'familia', 'arriscar', 'O ginásio está cheio, e cada erro ganha um "uh" da arquibancada.'),
    s('altos', 'arriscar', 'simples', 'O seu grupo é o mais forte do dia. Fazer só o certo, ali, é ficar igual a todos.'),
    s('rodizio', 'intensidade', 'familia', 'Rodízio rápido: três minutos em quadra, seis no banco. Quem entra frio, sai frio.'),
    s('fundamento', 'simples', 'arriscar', 'A primeira hora é só fundamento, repetido até alguém errar.')
  ],
  final: [
    s('folego', 'poupar', 'chamar', 'É a quarta partida seguida, e as pernas respondem com atraso.'),
    s('ponto', 'chamar', 'poupar', 'Placar colado, última posse. O técnico cruza os braços e não pede tempo.'),
    s('desfalque', 'coletivo', 'chamar', 'Um dos seus torceu o pé, e o time se rearruma sem reserva.'),
    s('discussao', 'coletivo', 'poupar', 'Dois do seu time discutem em voz alta. Alguém precisa pôr a bola em jogo.'),
    s('entrada', 'chamar', 'coletivo', 'Você só entrou no fim, e há mais nomes do que vagas na folha.')
  ]
};
const PROVA: Etapas = {
  comeco: [
    s('raia', 'simples', 'arriscar', 'Você caiu na pior posição de largada, e forçar cedo ali costuma custar caro.'),
    s('corte', 'arriscar', 'simples', 'Anunciaram corte depois da primeira série: só metade segue para a tarde.'),
    s('series', 'intensidade', 'familia', 'As séries estão esvaziadas por faltas, e o técnico quer ver esforço mesmo sem adversário.'),
    s('espera', 'familia', 'intensidade', 'O cronômetro eletrônico quebrou. Uma hora de espera, com o corpo esfriando.'),
    s('tecnica', 'simples', 'intensidade', 'O técnico guarda o cronômetro no bolso e diz que, primeiro, quer ver o gesto.')
  ],
  final: [
    s('vento', 'poupar', 'chamar', 'O tempo virou, e as marcas de todos pioraram. Quem dosar chega inteiro.'),
    s('centesimo', 'chamar', 'poupar', 'A diferença entre o último classificado e você é mínima, e é a última tentativa.'),
    s('plano', 'coletivo', 'chamar', 'O treinador passa um plano diferente do que você treina e quer ver se você ouve.'),
    s('seguida', 'poupar', 'coletivo', 'O intervalo entre as provas caiu pela metade. O corpo ainda não voltou da anterior.')
  ]
};
const LUTA: Etapas = {
  comeco: [
    s('maior', 'simples', 'arriscar', 'O parceiro que te deram é mais pesado do que devia. Errar contra ele dói.'),
    s('fila', 'arriscar', 'simples', 'São dois minutos por dupla, e o treinador olha três duplas ao mesmo tempo.'),
    s('ritmo', 'intensidade', 'familia', 'O aquecimento já eliminou quatro. O treinador não disse que era teste, mas anotou.'),
    s('conhecido', 'familia', 'intensidade', 'Você vai fazer dupla com alguém da sua academia, e os dois sabem os truques um do outro.')
  ],
  final: [
    s('terceira', 'poupar', 'chamar', 'É a terceira luta seguida, contra alguém que descansou.'),
    s('pontos', 'chamar', 'poupar', 'A luta está empatada, e falta menos de um minuto.'),
    s('plano', 'coletivo', 'chamar', 'O treinador grita uma instrução da borda. Quer ver se você muda no meio da luta.'),
    s('provoca', 'coletivo', 'poupar', 'O adversário provoca e abre a guarda de propósito. Perder a cabeça é o que ele quer.')
  ]
};
const RAQUETE: Etapas = {
  comeco: [
    s('vento', 'simples', 'arriscar', 'Venta de lado, e a bola que ia na linha está saindo.'),
    s('cabeca', 'arriscar', 'simples', 'O seu primeiro adversário é o favorito do torneio. Trocar bola com ele é perder devagar.'),
    s('quadra3', 'intensidade', 'familia', 'Puseram você na quadra mais longe dos treinadores. Alguém precisa ter motivo para andar até lá.'),
    s('espera', 'familia', 'intensidade', 'O jogo antes do seu passou de duas horas, e você já amarrou o tênis quatro vezes.')
  ],
  final: [
    s('longo', 'poupar', 'chamar', 'O set foi a um jogo longo, e o seu braço sabe disso.'),
    s('ponto', 'chamar', 'poupar', 'Ponto de set, segundo saque do outro lado.'),
    s('instrucao', 'coletivo', 'chamar', 'O treinador pede que você jogue o tempo todo no lado fraco do adversário, mesmo perdendo pontos.'),
    s('caibra', 'poupar', 'coletivo', 'A panturrilha avisa que a próxima corrida pode ser a última.')
  ]
};
const DE: Partial<Record<Dominio, Etapas>> = { futebol: CAMPO, futsal: QUADRA, volei: QUADRA, basquete: QUADRA, natacao: PROVA, atletismo: PROVA, lutas: LUTA, tenis: RAQUETE };

const hash = (t: string) => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
export const PESO_SITUACAO66 = 0.035;
/** A situação desta tentativa: começa num ponto sorteado pela vida e anda uma a cada tentativa. */
export function situacaoDaSeletiva66(d: Dominio, vidaId: string, tentativa: number, etapa: 'comeco' | 'final'): Situacao66 | undefined {
  const l = DE[d]?.[etapa];
  return l ? l[(hash(`${vidaId}:${d}:${etapa}:66`) + tentativa) % l.length] : undefined;
}
/** O que a situação soma (ou tira) para quem respondeu assim. */
export const pesoDaSituacao66 = (x: Situacao66 | undefined, resposta: string) => (!x ? 0 : resposta === x.ajuda ? PESO_SITUACAO66 : resposta === x.pesa ? -PESO_SITUACAO66 : 0);
export const avisoDaSituacao66 = (x: Situacao66 | undefined, resposta: string): string | undefined => (!x ? undefined : resposta === x.ajuda ? 'Combina com o que está acontecendo: ajuda no teste.' : resposta === x.pesa ? 'Contra o que está acontecendo: pesa um pouco no teste.' : undefined);
