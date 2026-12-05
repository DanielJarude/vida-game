/**
 * VIDA 40 · item 8 — AS CARREIRAS DO CRIME (catálogo puro). Cada carreira tem quatro degraus (com a gíria de quem está
 * dentro), os trabalhos de cada degrau (o QUÊ e o QUEM; nunca o como), o perigo que domina e, nas carreiras de época, os
 * anos e os lugares em que existiam.
 *
 * Fatos de época usados (conferidos): o jogo do bicho nasce em 1892 no zoológico de Vila Isabel (Rio); o cangaço vai até
 * 1940 (o grupo de Corisco, o último, acaba em 1940); a Lei Seca dos EUA vale de 17/1/1920 a 5/12/1933; a luta armada
 * contra a ditadura brasileira vai de 1966 a meados dos anos 1970 (o golpe é de 1964, o AI-5 de 13/12/1968, a Lei da
 * Anistia, 6.683, de 28/8/1979); o sequestro do embaixador dos EUA, Charles Burke Elbrick, foi em 4/9/1969, no Rio,
 * pela ALN e pelo MR-8, trocado por 15 presos políticos.
 */
import type { CategoriaIlicita } from '../../tipos';

export type CarreiraId40 =
  | 'assaltante' | 'matador' | 'traficante' | 'estelionatario' | 'ladrao_veiculos' | 'contrabandista' | 'agiota' | 'hacker'
  | 'lavador' | 'sequestrador' | 'miliciano' | 'bicheiro' | 'cangaceiro' | 'contrabando_bebida' | 'militante';

export type AlvoTipo40 = 'lugar' | 'pessoa' | 'famoso' | 'conhecido' | 'empresa' | 'carga';

export interface Trabalho40 { nome: string; alvo: AlvoTipo40; paga: number; risco: number; violencia: number; grande?: boolean }

export interface Carreira40 {
  id: CarreiraId40;
  nome: string;
  categoria: CategoriaIlicita;
  /** Carreira violenta: só a partir dos 18. As outras, a partir dos 16 (os furtos e a turma, desde os 14, ficam no Submundo de antes). */
  violenta: boolean;
  degraus: [string, string, string, string];
  perigo: string;
  trabalhos: [Trabalho40[], Trabalho40[], Trabalho40[], Trabalho40[]];
  /** Carreira de época: anos e países (e região, no Brasil). Ausente: a era atual (a partir de 1980). */
  epoca?: { de: number; ate: number; paises: string[]; regioes?: string[] };
}

const T = (nome: string, alvo: AlvoTipo40, paga: number, risco: number, violencia: number, grande?: boolean): Trabalho40 => ({ nome, alvo, paga, risco, violencia, ...(grande ? { grande } : {}) });

export const CARREIRAS40: readonly Carreira40[] = [
  {
    id: 'assaltante', nome: 'Assaltante', categoria: 'patrimonial', violenta: true,
    degraus: ['ladrão de rua', 'assaltante', 'gente do bando', 'cabeça de assalto grande'],
    perigo: 'A reação da vítima, a polícia no local, o parceiro que trai na partilha.',
    trabalhos: [
      [T('o assalto a um pedestre na saída do metrô', 'pessoa', 600, 0.25, 1), T('a farmácia de bairro no fim do expediente', 'lugar', 2500, 0.3, 2)],
      [T('a loja de celulares do shopping popular', 'lugar', 18000, 0.35, 2), T('o posto de gasolina da avenida', 'lugar', 9000, 0.3, 2)],
      [T('a carga de eletrônicos na rodovia', 'carga', 120000, 0.4, 2), T('a joalheria da rua do comércio', 'lugar', 90000, 0.45, 2)],
      [T('a transportadora de valores', 'empresa', 1500000, 0.55, 3, true), T('o cofre da agência bancária num feriado', 'empresa', 2500000, 0.6, 2, true)]
    ]
  },
  {
    id: 'matador', nome: 'Matador de aluguel', categoria: 'grupo', violenta: true,
    degraus: ['cobrador', 'capanga', 'matador', 'o nome que se contrata'],
    perigo: 'O alvo protegido, a cilada, o contratante que queima o arquivo, a família de quem morreu.',
    trabalhos: [
      [T('cobrar uma dívida atrasada de quem sumiu', 'pessoa', 2000, 0.2, 1), T('dar um recado a um comerciante que não pagou', 'pessoa', 3000, 0.2, 2)],
      [T('a segurança de um chefe numa reunião tensa', 'pessoa', 8000, 0.25, 2), T('acertar uma desavença por encomenda', 'pessoa', 15000, 0.3, 3)],
      [T('um contrato sobre um sócio que virou estorvo', 'pessoa', 60000, 0.4, 3), T('um contrato sobre alguém que você conhece', 'conhecido', 80000, 0.4, 3)],
      [T('um contrato sobre alguém poderoso', 'pessoa', 400000, 0.55, 3, true), T('um contrato sobre uma pessoa famosa', 'famoso', 1200000, 0.65, 3, true)]
    ]
  },
  {
    id: 'traficante', nome: 'Traficante', categoria: 'mercado', violenta: true,
    degraus: ['vapor', 'gerente de boca', 'frente do morro', 'dono do atacado'],
    perigo: 'A guerra por território, a apreensão, a dívida com o fornecedor, o X9.',
    trabalhos: [
      [T('um mês de plantão na boca', 'lugar', 3000, 0.2, 1), T('levar a encomenda de um lado da cidade ao outro', 'carga', 1500, 0.25, 0)],
      [T('a gerência da boca da praça', 'lugar', 25000, 0.3, 1), T('receber e dividir a carga da semana', 'carga', 18000, 0.3, 1)],
      [T('segurar o território na guerra com a facção rival', 'lugar', 120000, 0.45, 3), T('abrir uma boca nova numa área disputada', 'lugar', 90000, 0.4, 2)],
      [T('a rota que traz a carga de fora do estado', 'carga', 1200000, 0.5, 2, true), T('fechar o atacado de uma região inteira', 'carga', 2000000, 0.55, 3, true)]
    ]
  },
  {
    id: 'estelionatario', nome: 'Estelionatário', categoria: 'fraude', violenta: false,
    degraus: ['golpista de rua', 'golpista', 'fraudador de empresa', 'dono do esquema'],
    perigo: 'A vítima que reconhece, o processo, a fuga do país.',
    trabalhos: [
      [T('o golpe do bilhete premiado num aposentado', 'pessoa', 3000, 0.25, 0), T('o falso aluguel de temporada', 'pessoa', 4000, 0.2, 0)],
      [T('o golpe do falso parente pelo celular', 'pessoa', 12000, 0.25, 0), T('a venda de um imóvel que não é seu', 'pessoa', 60000, 0.35, 0)],
      [T('a nota fria numa empresa de médio porte', 'empresa', 200000, 0.35, 0), T('a licitação combinada da prefeitura', 'empresa', 350000, 0.4, 0)],
      [T('a pirâmide financeira com cara de investimento', 'empresa', 3000000, 0.5, 0, true), T('a fraude no fundo de pensão', 'empresa', 5000000, 0.55, 0, true)]
    ]
  },
  {
    id: 'ladrao_veiculos', nome: 'Ladrão de veículos', categoria: 'patrimonial', violenta: true,
    degraus: ['ladrão de carro', 'fornecedor do desmanche', 'dono do desmanche', 'dono da rota para fora'],
    perigo: 'O flagrante, o dono armado, a operação no desmanche.',
    trabalhos: [
      [T('um carro popular no estacionamento do mercado', 'lugar', 2500, 0.25, 0), T('uma moto na porta da faculdade', 'lugar', 1500, 0.2, 0)],
      [T('a encomenda de peças de um modelo específico', 'carga', 15000, 0.3, 1), T('a caminhonete da fazenda da região', 'lugar', 25000, 0.35, 1)],
      [T('um mês de movimento no desmanche', 'lugar', 120000, 0.35, 1), T('a frota de uma locadora', 'empresa', 200000, 0.4, 1)],
      [T('os carros de luxo que atravessam a fronteira', 'carga', 1500000, 0.5, 2, true), T('a carreta de caminhões novos', 'carga', 2200000, 0.5, 2, true)]
    ]
  },
  {
    id: 'contrabandista', nome: 'Contrabandista', categoria: 'mercado', violenta: false,
    degraus: ['sacoleiro', 'transportador', 'dono da rota', 'atacadista'],
    perigo: 'A apreensão, a extorsão na estrada, o sócio do outro lado da fronteira.',
    trabalhos: [
      [T('a muamba de eletrônicos no ônibus da fronteira', 'carga', 2500, 0.2, 0), T('o cigarro do Paraguai no porta-malas', 'carga', 3000, 0.25, 0)],
      [T('o caminhão de cigarro pela estrada de terra', 'carga', 30000, 0.3, 0), T('os remédios sem registro para as farmácias', 'carga', 25000, 0.3, 0)],
      [T('a rota inteira de um mês, com batedor', 'carga', 250000, 0.35, 1), T('o depósito na cidade da fronteira', 'lugar', 150000, 0.3, 0)],
      [T('o navio no porto com a carga trocada', 'carga', 3000000, 0.45, 1, true), T('o atacado do contrabando de uma região', 'carga', 2000000, 0.4, 1, true)]
    ]
  },
  {
    id: 'agiota', nome: 'Agiota', categoria: 'fraude', violenta: true,
    degraus: ['emprestador', 'agiota', 'dono da rede de cobrança', 'banco paralelo'],
    perigo: 'O devedor desesperado, a denúncia, a cobrança que sai do controle.',
    trabalhos: [
      [T('emprestar a juros para um vizinho apertado', 'pessoa', 1500, 0.15, 0), T('a carteira de pequenos devedores da feira', 'pessoa', 3000, 0.15, 1)],
      [T('o empréstimo ao comerciante que o banco recusou', 'pessoa', 15000, 0.2, 1), T('cobrar quem atrasou três meses', 'pessoa', 10000, 0.25, 2)],
      [T('a rede de cobradores de um bairro inteiro', 'lugar', 120000, 0.3, 2), T('tomar o comércio de quem não pagou', 'empresa', 150000, 0.35, 2)],
      [T('emprestar para a campanha de um político', 'pessoa', 1500000, 0.45, 1, true), T('o banco paralelo de uma cidade', 'empresa', 2500000, 0.45, 2, true)]
    ]
  },
  {
    id: 'hacker', nome: 'Hacker', categoria: 'fraude', violenta: false,
    degraus: ['golpista digital', 'invasor', 'sequestrador de dados', 'grupo internacional'],
    perigo: 'O rastreio que chega de uma vez, a extradição, o grupo que entrega o elo fraco.',
    trabalhos: [
      [T('as contas de uma loja virtual pequena', 'empresa', 4000, 0.15, 0), T('os cartões de um site mal protegido', 'empresa', 6000, 0.2, 0)],
      [T('a invasão do sistema de uma clínica', 'empresa', 30000, 0.25, 0), T('o desvio de um aplicativo de pagamento', 'empresa', 45000, 0.3, 0)],
      [T('o resgate dos dados de uma rede de hospitais', 'empresa', 500000, 0.35, 0), T('o vazamento de uma empresa listada', 'empresa', 400000, 0.35, 0)],
      [T('o ataque coordenado a um banco de outro país', 'empresa', 4000000, 0.45, 0, true), T('o resgate de um órgão público', 'empresa', 3000000, 0.5, 0, true)]
    ]
  },
  {
    id: 'lavador', nome: 'Lavador de dinheiro', categoria: 'fraude', violenta: false,
    degraus: ['laranja', 'contador do esquema', 'doleiro', 'o banco do crime'],
    perigo: 'A auditoria, a delação do cliente, o cliente que não perdoa perda.',
    trabalhos: [
      [T('emprestar o nome para uma conta', 'empresa', 2000, 0.15, 0), T('abrir uma empresa de fachada no seu nome', 'empresa', 5000, 0.2, 0)],
      [T('as contas de um posto que vende mais do que vende', 'empresa', 40000, 0.25, 0), T('o imóvel comprado por um valor que não é o real', 'empresa', 60000, 0.25, 0)],
      [T('o câmbio por fora de um cliente grande', 'empresa', 400000, 0.3, 0), T('a rede de empresas de fachada de uma facção', 'empresa', 500000, 0.35, 0)],
      [T('o dinheiro de um cartel atravessando três países', 'empresa', 5000000, 0.45, 0, true), T('a lavagem pelas suas empresas de verdade', 'empresa', 3000000, 0.4, 0, true)]
    ]
  },
  {
    id: 'sequestrador', nome: 'Sequestrador', categoria: 'grupo', violenta: true,
    degraus: ['vigia do cativeiro', 'negociador', 'gente do bando', 'chefe de sequestros'],
    perigo: 'A polícia antissequestro, o refém que reconhece, a família que não paga.',
    trabalhos: [
      [T('vigiar um cativeiro por duas semanas', 'lugar', 5000, 0.3, 2), T('levar a comida e os recados do cativeiro', 'lugar', 3000, 0.25, 1)],
      [T('o sequestro-relâmpago na saída de um restaurante', 'pessoa', 15000, 0.35, 2), T('negociar o resgate com uma família', 'pessoa', 25000, 0.35, 1)],
      [T('o sequestro de um empresário da região', 'pessoa', 300000, 0.45, 3), T('o filho de um fazendeiro', 'pessoa', 250000, 0.45, 3)],
      [T('o sequestro de uma pessoa famosa', 'famoso', 3000000, 0.6, 3, true), T('o banqueiro da capital', 'pessoa', 4000000, 0.6, 3, true)]
    ]
  },
  {
    id: 'miliciano', nome: 'Miliciano', categoria: 'grupo', violenta: true,
    degraus: ['segurança de rua', 'cobrador da taxa', 'chefe de área', 'dono da milícia'],
    perigo: 'A facção rival, a operação, a CPI, a própria corporação.',
    trabalhos: [
      [T('a ronda paga pelos comerciantes da rua', 'lugar', 3000, 0.15, 1), T('fechar a rua para a festa do chefe', 'lugar', 2000, 0.15, 1)],
      [T('cobrar a taxa de segurança do comércio', 'lugar', 20000, 0.25, 2), T('o gás e o sinal de TV vendidos por fora', 'lugar', 25000, 0.25, 1)],
      [T('o transporte alternativo da área', 'lugar', 150000, 0.3, 2), T('o loteamento irregular na beira da mata', 'lugar', 300000, 0.35, 1)],
      [T('expulsar a facção de uma comunidade inteira', 'lugar', 1500000, 0.5, 3, true), T('eleger o seu vereador', 'pessoa', 1000000, 0.4, 1, true)]
    ],
    epoca: { de: 2000, ate: 9999, paises: ['BR'] }
  },
  {
    id: 'bicheiro', nome: 'Bicheiro', categoria: 'mercado', violenta: false,
    degraus: ['apontador', 'gerente de banca', 'banqueiro do bicho', 'cúpula do bicho'],
    perigo: 'A operação contra o jogo, a guerra pelos pontos, a escola de samba que cobra.',
    trabalhos: [
      [T('anotar as apostas na esquina por um mês', 'lugar', 1500, 0.1, 0), T('levar o resultado para as bancas', 'lugar', 1000, 0.1, 0)],
      [T('a banca do bairro', 'lugar', 15000, 0.15, 0), T('cobrir a aposta grande de um cliente', 'pessoa', 20000, 0.2, 0)],
      [T('os pontos de uma zona da cidade', 'lugar', 150000, 0.25, 1), T('patrocinar a escola de samba do bairro', 'empresa', 100000, 0.2, 0)],
      [T('a guerra pela divisão dos pontos', 'lugar', 1500000, 0.45, 3, true), T('as máquinas caça-níquel de uma região', 'lugar', 1200000, 0.35, 1, true)]
    ],
    epoca: { de: 1892, ate: 9999, paises: ['BR'] }
  },
  {
    id: 'cangaceiro', nome: 'Cangaceiro', categoria: 'grupo', violenta: true,
    degraus: ['cabra do bando', 'cangaceiro', 'lugar-tenente', 'chefe de bando'],
    perigo: 'As volantes da polícia, a traição do coiteiro, a seca.',
    trabalhos: [
      [T('levar recado de coiteiro em coiteiro', 'lugar', 300, 0.25, 1), T('vigiar a estrada da caatinga', 'lugar', 200, 0.2, 1)],
      [T('cobrar o "imposto" de uma fazenda', 'lugar', 2000, 0.3, 2), T('o saque à feira de uma vila', 'lugar', 3000, 0.35, 2)],
      [T('o ataque a uma cidade pequena do sertão', 'lugar', 20000, 0.45, 3), T('escapar do cerco de uma volante', 'lugar', 5000, 0.45, 3)],
      [T('o ataque a uma cidade grande', 'lugar', 80000, 0.6, 3, true), T('o acordo com um coronel poderoso', 'pessoa', 50000, 0.4, 1, true)]
    ],
    epoca: { de: 1900, ate: 1940, paises: ['BR'], regioes: ['Nordeste'] }
  },
  {
    id: 'contrabando_bebida', nome: 'Contrabandista de bebida (Lei Seca)', categoria: 'mercado', violenta: true,
    degraus: ['entregador', 'motorista da rota', 'dono do speakeasy', 'chefe do contrabando'],
    perigo: 'Os agentes federais, as gangues rivais, o juiz que não aceita o envelope.',
    trabalhos: [
      [T('entregar caixas de uísque nos fundos de um restaurante', 'carga', 800, 0.2, 0), T('vigiar a porta de um bar clandestino', 'lugar', 600, 0.15, 1)],
      [T('a rota do Canadá até a cidade', 'carga', 8000, 0.3, 1), T('o caminhão que atravessa o lago', 'carga', 10000, 0.3, 1)],
      [T('abrir um speakeasy no centro', 'lugar', 60000, 0.3, 1), T('a guerra com a gangue do outro lado do rio', 'lugar', 80000, 0.5, 3)],
      [T('o contrabando de uma cidade inteira', 'carga', 800000, 0.45, 2, true), T('comprar a polícia de um distrito', 'pessoa', 400000, 0.4, 1, true)]
    ],
    epoca: { de: 1920, ate: 1933, paises: ['US'] }
  },
  {
    id: 'militante', nome: 'Militante da luta armada', categoria: 'grupo', violenta: true,
    degraus: ['simpatizante', 'militante', 'quadro da organização', 'comando'],
    perigo: 'A prisão pelo regime, a tortura nos porões, a morte, o exílio, a clandestinidade.',
    trabalhos: [
      [T('distribuir panfletos na porta da fábrica', 'lugar', 0, 0.2, 0), T('esconder um companheiro procurado', 'pessoa', 0, 0.3, 0)],
      [T('a expropriação de uma agência bancária', 'empresa', 30000, 0.45, 2), T('o treinamento no campo, longe da cidade', 'lugar', 0, 0.3, 1)],
      [T('organizar uma célula numa cidade nova', 'lugar', 0, 0.35, 0), T('apoiar a guerrilha rural', 'lugar', 0, 0.5, 2)],
      [T('o sequestro de um diplomata para trocar por presos políticos', 'pessoa', 0, 0.6, 2, true), T('a fuga do país pela fronteira', 'lugar', 0, 0.4, 1, true)]
    ],
    epoca: { de: 1966, ate: 1979, paises: ['BR'] }
  }
];

export const carreira40 = (id: string) => CARREIRAS40.find(c => c.id === id);

/** As organizações reais da luta armada (para o militante escolher; existiram no período). */
export const ORGANIZACOES_DA_LUTA40 = ['ALN (Ação Libertadora Nacional)', 'VPR (Vanguarda Popular Revolucionária)', 'VAR-Palmares', 'MR-8 (Movimento Revolucionário 8 de Outubro)', 'PCBR (Partido Comunista Brasileiro Revolucionário)'];

/**
 * O acontecimento real de que o militante pode participar (com o desfecho decidido pela vida): o sequestro do embaixador
 * Charles Burke Elbrick, em 4/9/1969, no Rio, pela ALN e pelo MR-8. Na história real, ele foi libertado depois que o
 * governo soltou 15 presos políticos, que foram para o México.
 */
export const SEQUESTRO_DO_EMBAIXADOR40 = { ano: 1969, mes: 9, titulo: 'O sequestro do embaixador americano', real: 'Na história de verdade, o embaixador foi solto depois que o governo libertou 15 presos políticos, levados para o México.' };

