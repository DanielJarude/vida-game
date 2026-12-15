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
  | 'lavador' | 'sequestrador' | 'miliciano' | 'bicheiro' | 'cangaceiro' | 'contrabando_bebida' | 'militante' | 'ladrao';

export type AlvoTipo40 = 'lugar' | 'pessoa' | 'famoso' | 'conhecido' | 'empresa' | 'carga';

export interface Trabalho40 { nome: string; alvo: AlvoTipo40; paga: number; risco: number; violencia: number; grande?: boolean; /** VIDA 40.4: o ano em que o trabalho passa a existir (o que ele menciona: celular, shopping, metrô, cripto...). */ desde?: number }

/**
 * VIDA 40.4 · a época de cada trabalho, pelo que ele menciona. Marcos usados (Brasil, arredondados para o jogo): o primeiro
 * shopping do país (Iguatemi, São Paulo) é de 1966; o metrô de São Paulo abre em 1974; o celular se espalha a partir de
 * meados dos anos 1990; a internet comercial chega em 1995 e se populariza nos anos 2000; o bingo é legalizado pela Lei
 * Zico (8.672, de 1993); o crédito consignado em folha vem da Lei 10.820, de 2003; o bitcoin é de 2009 e as corretoras
 * de cripto se espalham depois de 2013. Simplificação deliberada: o ano é o mesmo em todos os países.
 */
const EPOCA_DO_TRABALHO: [RegExp, number][] = [
  [/cripto/, 2013], [/consignado/, 2004], [/on-line|internet|site|link|redes sociais|aplicativo|dados vazados|painel/, 2000], [/sistema|e-mail|servidores/, 1995],
  [/celular/, 1996], [/cart(ão|ões)/, 1995], [/bingo|caça-níquel/, 1993], [/delivery|vans/, 1990], [/motoboy/, 1985], [/metrô/, 1974],
  [/contêiner|carro-forte|transportadora de valores|agrotóxicos|eletrônicos|locadora|som de um carro/, 1970], [/shopping/, 1966]
];
const epocaDoTrabalho = (nome: string) => EPOCA_DO_TRABALHO.find(([re]) => re.test(nome))?.[1];

export interface Carreira40 {
  id: CarreiraId40;
  nome: string;
  categoria: CategoriaIlicita;
  /** Carreira violenta: só a partir dos 18. As outras, a partir dos 16 (os furtos e a turma, desde os 14, ficam no Submundo de antes). */
  violenta: boolean;
  /** VIDA 40.4: idade mínima própria (os furtos, desde os 14). Sem isto: 18 nas violentas, 16 nas outras. */
  idade?: number;
  degraus: [string, string, string, string];
  perigo: string;
  trabalhos: [Trabalho40[], Trabalho40[], Trabalho40[], Trabalho40[]];
  /** VIDA 40.4: o ano em que a carreira passa a existir no jogo (sem época própria). Ausente: 1980. */
  desde?: number;
  /** Carreira de época: anos e países (e região, no Brasil). Ausente: a era atual (a partir de `desde`). */
  epoca?: { de: number; ate: number; paises: string[]; regioes?: string[] };
}

function T(nome: string, alvo: AlvoTipo40, paga: number, risco: number, violencia: number, grande?: boolean): Trabalho40 {
  const desde = epocaDoTrabalho(nome);
  return { nome, alvo, paga, risco, violencia, ...(grande ? { grande } : {}), ...(desde ? { desde } : {}) };
}

/** O nome no meio (0–100) e os trabalhos que deram certo que cada degrau pede. */
export const LIMIAR_REP40 = [0, 22, 48, 74];
export const LIMIAR_TRAB40 = [0, 3, 7, 12];
/** VIDA 55: os anos de casa que cada degrau pede (subia-se de um para o outro no mesmo ano). */
export const ANOS_NO_CRIME40 = [0, 1, 4, 8];

export const CARREIRAS40: readonly Carreira40[] = [
  {
    id: 'ladrao', nome: 'Ladrão (furtos)', categoria: 'patrimonial', desde: 1940, violenta: false, idade: 14,
    degraus: ['ladrão de oportunidade', 'batedor de carteira', 'arrombador', 'ladrão de casa grande'],
    perigo: 'O dono que chega, o vizinho que filma, o receptador que entrega.',
    trabalhos: [
      [T('o celular esquecido na mesa do bar', 'lugar', 400, 0.15, 0), T('a bicicleta presa com cadeado fraco', 'lugar', 500, 0.15, 0), T('as roupas do varal de um prédio', 'lugar', 200, 0.12, 0), T('o chocolate e o perfume da farmácia, escondidos na mochila', 'lugar', 300, 0.2, 0)],
      [T('as carteiras no ônibus lotado da hora do rush', 'pessoa', 1500, 0.22, 0), T('a bolsa de um turista na praia', 'pessoa', 2000, 0.22, 0), T('os celulares no meio do bloco de carnaval', 'pessoa', 3500, 0.25, 0), T('o som de um carro estacionado', 'lugar', 1200, 0.2, 0)],
      [T('a casa de praia vazia no inverno', 'lugar', 12000, 0.28, 0), T('o depósito de uma loja de material de construção', 'lugar', 15000, 0.3, 0), T('os fios de cobre de uma subestação', 'lugar', 8000, 0.35, 0), T('o escritório vazio num fim de semana', 'lugar', 10000, 0.28, 0)],
      [T('a mansão de um condomínio fechado durante as férias', 'lugar', 120000, 0.38, 0, true), T('o cofre de uma joalheria num feriado prolongado', 'empresa', 250000, 0.42, 0, true), T('a coleção de arte de um apartamento de luxo', 'lugar', 300000, 0.4, 0, true), T('o galpão de eletrônicos de uma loja on-line', 'empresa', 200000, 0.4, 0, true)]
    ]
  },
  {
    id: 'assaltante', nome: 'Assaltante', categoria: 'patrimonial', desde: 1940, violenta: true,
    degraus: ['ladrão de rua', 'assaltante', 'gente do bando', 'cabeça de assalto grande'],
    perigo: 'A reação da vítima, a polícia no local, o parceiro que trai na partilha.',
    trabalhos: [
      [T('o assalto a um pedestre na saída do metrô', 'pessoa', 600, 0.25, 1), T('a farmácia de bairro no fim do expediente', 'lugar', 2500, 0.3, 2), T('o caixa de uma lanchonete na hora de fechar', 'lugar', 1800, 0.28, 2), T('o motoboy que leva o dinheiro do restaurante', 'pessoa', 1200, 0.25, 1)],
      [T('a loja de celulares do shopping popular', 'lugar', 18000, 0.35, 2), T('o posto de gasolina da avenida', 'lugar', 9000, 0.3, 2), T('a lotérica do centro em dia de pagamento', 'lugar', 22000, 0.38, 2), T('o supermercado do bairro numa noite de sábado', 'lugar', 15000, 0.33, 2)],
      [T('a carga de eletrônicos na rodovia', 'carga', 120000, 0.4, 2), T('a joalheria da rua do comércio', 'lugar', 90000, 0.45, 2), T('o caminhão de cigarros na saída da distribuidora', 'carga', 150000, 0.42, 2), T('a mansão de um empresário durante a viagem da família', 'lugar', 110000, 0.4, 1)],
      [T('a transportadora de valores', 'empresa', 1500000, 0.55, 3, true), T('o cofre da agência bancária num feriado', 'empresa', 2500000, 0.6, 2, true), T('o malote de um shopping inteiro em véspera de Natal', 'empresa', 1800000, 0.55, 2, true), T('o depósito de uma joalheria importadora', 'empresa', 2200000, 0.58, 2, true)]
    ]
  },
  {
    id: 'matador', nome: 'Matador de aluguel', categoria: 'grupo', desde: 1940, violenta: true,
    degraus: ['cobrador', 'capanga', 'matador', 'o nome que se contrata'],
    perigo: 'O alvo protegido, a cilada, o contratante que queima o arquivo, a família de quem morreu.',
    trabalhos: [
      [T('cobrar uma dívida atrasada de quem sumiu', 'pessoa', 2000, 0.2, 1), T('dar um recado a um comerciante que não pagou', 'pessoa', 3000, 0.2, 2), T('cobrar o aluguel atrasado de um ponto do bicho', 'pessoa', 1800, 0.18, 1), T('assustar quem testemunhou contra um chefe', 'pessoa', 4000, 0.25, 2)],
      [T('a segurança de um chefe numa reunião tensa', 'pessoa', 8000, 0.25, 2), T('acertar uma desavença por encomenda', 'pessoa', 15000, 0.3, 3), T('a proteção de um comerciante ameaçado', 'pessoa', 10000, 0.25, 2), T('dar um sumiço no carro de quem deve', 'pessoa', 9000, 0.25, 1)],
      [T('um contrato sobre um sócio que virou estorvo', 'pessoa', 60000, 0.4, 3), T('um contrato sobre alguém que você conhece', 'conhecido', 80000, 0.4, 3), T('um contrato sobre um agiota que virou concorrente', 'pessoa', 70000, 0.42, 3), T('um contrato sobre um policial que cobrava propina', 'pessoa', 120000, 0.5, 3)],
      [T('um contrato sobre alguém poderoso', 'pessoa', 400000, 0.55, 3, true), T('um contrato sobre uma pessoa famosa', 'famoso', 1200000, 0.65, 3, true), T('um contrato sobre um prefeito do interior', 'pessoa', 600000, 0.6, 3, true), T('um contrato sobre o chefe de uma facção rival', 'pessoa', 900000, 0.62, 3, true)]
    ]
  },
  {
    id: 'traficante', nome: 'Traficante', categoria: 'mercado', desde: 1970, violenta: true,
    degraus: ['vapor', 'gerente de boca', 'frente do morro', 'dono do atacado'],
    perigo: 'A guerra por território, a apreensão, a dívida com o fornecedor, o X9.',
    trabalhos: [
      [T('um mês de plantão na boca', 'lugar', 3000, 0.2, 1), T('levar a encomenda de um lado da cidade ao outro', 'carga', 1500, 0.25, 0), T('ser olheiro da entrada da comunidade', 'lugar', 2000, 0.18, 0), T('embalar a carga da semana no barraco', 'lugar', 2500, 0.2, 0)],
      [T('a gerência da boca da praça', 'lugar', 25000, 0.3, 1), T('receber e dividir a carga da semana', 'carga', 18000, 0.3, 1), T('cuidar do caixa da boca por um mês', 'lugar', 20000, 0.28, 1), T('o delivery para festas da zona sul', 'carga', 30000, 0.32, 0)],
      [T('segurar o território na guerra com a facção rival', 'lugar', 120000, 0.45, 3), T('abrir uma boca nova numa área disputada', 'lugar', 90000, 0.4, 2), T('negociar o arrego com a polícia da área', 'pessoa', 80000, 0.4, 1), T('a vingança pela boca tomada pelos rivais', 'lugar', 150000, 0.5, 3)],
      [T('a rota que traz a carga de fora do estado', 'carga', 1200000, 0.5, 2, true), T('fechar o atacado de uma região inteira', 'carga', 2000000, 0.55, 3, true), T('o avião que pousa numa pista de fazenda', 'carga', 2500000, 0.55, 2, true), T('o contêiner no porto com destino à Europa', 'carga', 4000000, 0.58, 1, true)]
    ]
  },
  {
    id: 'estelionatario', nome: 'Estelionatário', categoria: 'fraude', desde: 1940, violenta: false,
    degraus: ['golpista de rua', 'golpista', 'fraudador de empresa', 'dono do esquema'],
    perigo: 'A vítima que reconhece, o processo, a fuga do país.',
    trabalhos: [
      [T('o golpe do bilhete premiado num aposentado', 'pessoa', 3000, 0.25, 0), T('o falso aluguel de temporada', 'pessoa', 4000, 0.2, 0), T('o falso empréstimo consignado por telefone', 'pessoa', 3500, 0.22, 0), T('vender ingresso falso na porta do estádio', 'pessoa', 2000, 0.25, 0)],
      [T('o golpe do falso parente pelo celular', 'pessoa', 12000, 0.25, 0), T('a venda de um imóvel que não é seu', 'pessoa', 60000, 0.35, 0), T('o falso leilão de carros apreendidos', 'pessoa', 40000, 0.3, 0), T('a clonagem de cartões numa loja', 'empresa', 25000, 0.3, 0)],
      [T('a nota fria numa empresa de médio porte', 'empresa', 200000, 0.35, 0), T('a licitação combinada da prefeitura', 'empresa', 350000, 0.4, 0), T('a seguradora com o acidente que não houve', 'empresa', 250000, 0.35, 0), T('a empresa fantasma que vende para a prefeitura', 'empresa', 300000, 0.4, 0)],
      [T('a pirâmide financeira com cara de investimento', 'empresa', 3000000, 0.5, 0, true), T('a fraude no fundo de pensão', 'empresa', 5000000, 0.55, 0, true), T('o banco fictício que capta de investidores', 'empresa', 4000000, 0.55, 0, true), T('a fraude bilionária no balanço de uma empresa', 'empresa', 6000000, 0.6, 0, true)]
    ]
  },
  {
    id: 'ladrao_veiculos', nome: 'Ladrão de veículos', categoria: 'patrimonial', desde: 1960, violenta: true,
    degraus: ['ladrão de carro', 'fornecedor do desmanche', 'dono do desmanche', 'dono da rota para fora'],
    perigo: 'O flagrante, o dono armado, a operação no desmanche.',
    trabalhos: [
      [T('um carro popular no estacionamento do mercado', 'lugar', 2500, 0.25, 0), T('uma moto na porta da faculdade', 'lugar', 1500, 0.2, 0), T('o carro deixado aberto na porta da padaria', 'lugar', 2000, 0.2, 0), T('as rodas de um carro esportivo na rua', 'lugar', 1800, 0.2, 0)],
      [T('a encomenda de peças de um modelo específico', 'carga', 15000, 0.3, 1), T('a caminhonete da fazenda da região', 'lugar', 25000, 0.35, 1), T('o carro com documento clonado para revender', 'carga', 20000, 0.32, 0), T('as motos de entrega de uma lanchonete', 'empresa', 18000, 0.3, 0)],
      [T('um mês de movimento no desmanche', 'lugar', 120000, 0.35, 1), T('a frota de uma locadora', 'empresa', 200000, 0.4, 1), T('a carreta de grãos na beira da estrada', 'carga', 250000, 0.42, 1), T('os tratores de uma fazenda grande', 'lugar', 300000, 0.4, 1)],
      [T('os carros de luxo que atravessam a fronteira', 'carga', 1500000, 0.5, 2, true), T('a carreta de caminhões novos', 'carga', 2200000, 0.5, 2, true), T('a rede de oficinas que esquenta carros roubados', 'empresa', 1800000, 0.48, 1, true), T('o navio de carros desviados para a África', 'carga', 2500000, 0.52, 1, true)]
    ]
  },
  {
    id: 'contrabandista', nome: 'Contrabandista', categoria: 'mercado', desde: 1940, violenta: false,
    degraus: ['sacoleiro', 'transportador', 'dono da rota', 'atacadista'],
    perigo: 'A apreensão, a extorsão na estrada, o sócio do outro lado da fronteira.',
    trabalhos: [
      [T('a muamba de eletrônicos no ônibus da fronteira', 'carga', 2500, 0.2, 0), T('o cigarro do Paraguai no porta-malas', 'carga', 3000, 0.25, 0), T('as bebidas importadas sem nota para um bar', 'carga', 2000, 0.18, 0), T('os perfumes falsificados para a feira', 'carga', 2200, 0.2, 0)],
      [T('o caminhão de cigarro pela estrada de terra', 'carga', 30000, 0.3, 0), T('os remédios sem registro para as farmácias', 'carga', 25000, 0.3, 0), T('os agrotóxicos proibidos para as fazendas', 'carga', 40000, 0.35, 0), T('as peças de celular para a rua do comércio', 'carga', 22000, 0.28, 0)],
      [T('a rota inteira de um mês, com batedor', 'carga', 250000, 0.35, 1), T('o depósito na cidade da fronteira', 'lugar', 150000, 0.3, 0), T('comprar o fiscal do posto de fronteira', 'pessoa', 180000, 0.4, 0), T('a munição sem nota para as lojas do interior', 'carga', 200000, 0.42, 0)],
      [T('o navio no porto com a carga trocada', 'carga', 3000000, 0.45, 1, true), T('o atacado do contrabando de uma região', 'carga', 2000000, 0.4, 1, true), T('o contrabando de ouro de garimpo ilegal', 'carga', 3500000, 0.5, 1, true), T('a rede de lojas que vende só o que entrou por fora', 'empresa', 2500000, 0.45, 0, true)]
    ]
  },
  {
    id: 'agiota', nome: 'Agiota', categoria: 'fraude', desde: 1940, violenta: true,
    degraus: ['emprestador', 'agiota', 'dono da rede de cobrança', 'banco paralelo'],
    perigo: 'O devedor desesperado, a denúncia, a cobrança que sai do controle.',
    trabalhos: [
      [T('emprestar a juros para um vizinho apertado', 'pessoa', 1500, 0.15, 0), T('a carteira de pequenos devedores da feira', 'pessoa', 3000, 0.15, 1), T('emprestar ao colega de trabalho até o salário', 'pessoa', 1000, 0.12, 0), T('o empréstimo ao apostador de carteado', 'pessoa', 2500, 0.18, 1)],
      [T('o empréstimo ao comerciante que o banco recusou', 'pessoa', 15000, 0.2, 1), T('cobrar quem atrasou três meses', 'pessoa', 10000, 0.25, 2), T('ficar com o carro de quem não pagou', 'pessoa', 20000, 0.25, 1), T('o empréstimo a um vereador em campanha', 'pessoa', 25000, 0.22, 0)],
      [T('a rede de cobradores de um bairro inteiro', 'lugar', 120000, 0.3, 2), T('tomar o comércio de quem não pagou', 'empresa', 150000, 0.35, 2), T('comprar a dívida dos devedores de outro agiota', 'pessoa', 130000, 0.3, 1), T('a casa dada em garantia por um fazendeiro', 'pessoa', 200000, 0.32, 1)],
      [T('emprestar para a campanha de um político', 'pessoa', 1500000, 0.45, 1, true), T('o banco paralelo de uma cidade', 'empresa', 2500000, 0.45, 2, true), T('financiar o caixa de uma construtora quebrada', 'empresa', 2000000, 0.42, 1, true), T('emprestar ao clube de futebol da cidade', 'empresa', 1800000, 0.4, 0, true)]
    ]
  },
  {
    id: 'hacker', nome: 'Hacker', categoria: 'fraude', desde: 1995, violenta: false,
    degraus: ['golpista digital', 'invasor', 'sequestrador de dados', 'grupo internacional'],
    perigo: 'O rastreio que chega de uma vez, a extradição, o grupo que entrega o elo fraco.',
    trabalhos: [
      [T('as contas de uma loja virtual pequena', 'empresa', 4000, 0.15, 0), T('os cartões de um site mal protegido', 'empresa', 6000, 0.2, 0), T('as senhas de redes sociais vendidas por encomenda', 'pessoa', 3000, 0.15, 0), T('o golpe do link falso de entrega', 'pessoa', 5000, 0.18, 0)],
      [T('a invasão do sistema de uma clínica', 'empresa', 30000, 0.25, 0), T('o desvio de um aplicativo de pagamento', 'empresa', 45000, 0.3, 0), T('o painel de consulta de dados vazados', 'empresa', 40000, 0.28, 0), T('a invasão do e-mail de um diretor de empresa', 'empresa', 35000, 0.25, 0)],
      [T('o resgate dos dados de uma rede de hospitais', 'empresa', 500000, 0.35, 0), T('o vazamento de uma empresa listada', 'empresa', 400000, 0.35, 0), T('a carteira de criptomoedas de uma corretora', 'empresa', 600000, 0.38, 0), T('o sistema de uma prefeitura que para tudo', 'empresa', 450000, 0.4, 0)],
      [T('o ataque coordenado a um banco de outro país', 'empresa', 4000000, 0.45, 0, true), T('o resgate de um órgão público', 'empresa', 3000000, 0.5, 0, true), T('o ataque à rede de uma companhia aérea', 'empresa', 3500000, 0.48, 0, true), T('o roubo de criptomoedas de uma rede inteira', 'empresa', 5000000, 0.5, 0, true)]
    ]
  },
  {
    id: 'lavador', nome: 'Lavador de dinheiro', categoria: 'fraude', desde: 1975, violenta: false,
    degraus: ['laranja', 'contador do esquema', 'doleiro', 'o banco do crime'],
    perigo: 'A auditoria, a delação do cliente, o cliente que não perdoa perda.',
    trabalhos: [
      [T('emprestar o nome para uma conta', 'empresa', 2000, 0.15, 0), T('abrir uma empresa de fachada no seu nome', 'empresa', 5000, 0.2, 0), T('sacar um dinheiro grande em várias agências', 'empresa', 3000, 0.18, 0), T('o carro registrado no seu nome para outro', 'empresa', 4000, 0.18, 0)],
      [T('as contas de um posto que vende mais do que vende', 'empresa', 40000, 0.25, 0), T('o imóvel comprado por um valor que não é o real', 'empresa', 60000, 0.25, 0), T('a loja de roupas que vende para clientes que não existem', 'empresa', 50000, 0.25, 0), T('o gado comprado e vendido por preços de papel', 'empresa', 70000, 0.28, 0)],
      [T('o câmbio por fora de um cliente grande', 'empresa', 400000, 0.3, 0), T('a rede de empresas de fachada de uma facção', 'empresa', 500000, 0.35, 0), T('as obras de arte compradas por um valor inventado', 'empresa', 450000, 0.32, 0), T('a casa de câmbio que só funciona no papel', 'empresa', 600000, 0.35, 0)],
      [T('o dinheiro de um cartel atravessando três países', 'empresa', 5000000, 0.45, 0, true), T('a lavagem pelas suas empresas de verdade', 'empresa', 3000000, 0.4, 0, true), T('o clube de futebol usado para lavar transferências', 'empresa', 4000000, 0.45, 0, true), T('as criptomoedas que somem e voltam limpas', 'empresa', 4500000, 0.45, 0, true)]
    ]
  },
  {
    id: 'sequestrador', nome: 'Sequestrador', categoria: 'grupo', desde: 1970, violenta: true,
    degraus: ['vigia do cativeiro', 'negociador', 'gente do bando', 'chefe de sequestros'],
    perigo: 'A polícia antissequestro, o refém que reconhece, a família que não paga.',
    trabalhos: [
      [T('vigiar um cativeiro por duas semanas', 'lugar', 5000, 0.3, 2), T('levar a comida e os recados do cativeiro', 'lugar', 3000, 0.25, 1), T('vigiar a rotina de uma família rica', 'pessoa', 4000, 0.25, 0), T('arrumar a casa que vai servir de cativeiro', 'lugar', 3500, 0.25, 0)],
      [T('o sequestro-relâmpago na saída de um restaurante', 'pessoa', 15000, 0.35, 2), T('negociar o resgate com uma família', 'pessoa', 25000, 0.35, 1), T('o sequestro-relâmpago na saída de um banco', 'pessoa', 18000, 0.38, 2), T('a ligação do resgate a partir de um orelhão', 'pessoa', 15000, 0.3, 0)],
      [T('o sequestro de um empresário da região', 'pessoa', 300000, 0.45, 3), T('o filho de um fazendeiro', 'pessoa', 250000, 0.45, 3), T('o sequestro do dono de um supermercado', 'pessoa', 280000, 0.45, 3), T('o sequestro da mulher de um empresário', 'pessoa', 320000, 0.48, 3)],
      [T('o sequestro de uma pessoa famosa', 'famoso', 3000000, 0.6, 3, true), T('o banqueiro da capital', 'pessoa', 4000000, 0.6, 3, true), T('o sequestro do dono de uma rede de lojas', 'pessoa', 3500000, 0.6, 3, true), T('o sequestro de um político', 'pessoa', 2500000, 0.62, 3, true)]
    ]
  },
  {
    id: 'miliciano', nome: 'Miliciano', categoria: 'grupo', violenta: true,
    degraus: ['segurança de rua', 'cobrador da taxa', 'chefe de área', 'dono da milícia'],
    perigo: 'A facção rival, a operação, a CPI, a própria corporação.',
    trabalhos: [
      [T('a ronda paga pelos comerciantes da rua', 'lugar', 3000, 0.15, 1), T('fechar a rua para a festa do chefe', 'lugar', 2000, 0.15, 1), T('o recado ao comerciante que não pagou a taxa', 'pessoa', 2500, 0.18, 1), T('a cobrança do sinal de internet clandestino', 'lugar', 2000, 0.15, 0)],
      [T('cobrar a taxa de segurança do comércio', 'lugar', 20000, 0.25, 2), T('o gás e o sinal de TV vendidos por fora', 'lugar', 25000, 0.25, 1), T('o ponto das vans da comunidade', 'lugar', 25000, 0.28, 1), T('a venda de terrenos que não são seus', 'lugar', 30000, 0.28, 0)],
      [T('o transporte alternativo da área', 'lugar', 150000, 0.3, 2), T('o loteamento irregular na beira da mata', 'lugar', 300000, 0.35, 1), T('o prédio construído sem licença na beira do rio', 'lugar', 350000, 0.35, 0), T('expulsar os traficantes de uma rua', 'lugar', 200000, 0.45, 3)],
      [T('expulsar a facção de uma comunidade inteira', 'lugar', 1500000, 0.5, 3, true), T('eleger o seu vereador', 'pessoa', 1000000, 0.4, 1, true), T('as construtoras da milícia num bairro inteiro', 'empresa', 2000000, 0.45, 1, true), T('a guerra com a facção pela zona oeste', 'lugar', 1800000, 0.55, 3, true)]
    ],
    epoca: { de: 2000, ate: 9999, paises: ['BR'] }
  },
  {
    id: 'bicheiro', nome: 'Bicheiro', categoria: 'mercado', violenta: false,
    degraus: ['apontador', 'gerente de banca', 'banqueiro do bicho', 'cúpula do bicho'],
    perigo: 'A operação contra o jogo, a guerra pelos pontos, a escola de samba que cobra.',
    trabalhos: [
      [T('anotar as apostas na esquina por um mês', 'lugar', 1500, 0.1, 0), T('levar o resultado para as bancas', 'lugar', 1000, 0.1, 0), T('recolher o dinheiro das bancas no fim do dia', 'lugar', 1200, 0.1, 0), T('vender a pule no salão de beleza', 'lugar', 900, 0.1, 0)],
      [T('a banca do bairro', 'lugar', 15000, 0.15, 0), T('cobrir a aposta grande de um cliente', 'pessoa', 20000, 0.2, 0), T('a banca na porta da estação de trem', 'lugar', 18000, 0.15, 0), T('pagar o prêmio grande sem chamar atenção', 'pessoa', 12000, 0.18, 0)],
      [T('os pontos de uma zona da cidade', 'lugar', 150000, 0.25, 1), T('patrocinar a escola de samba do bairro', 'empresa', 100000, 0.2, 0), T('o acerto com o delegado da área', 'pessoa', 120000, 0.25, 0), T('a casa de bingo nos fundos de um clube', 'lugar', 160000, 0.3, 0)],
      [T('a guerra pela divisão dos pontos', 'lugar', 1500000, 0.45, 3, true), T('as máquinas caça-níquel de uma região', 'lugar', 1200000, 0.35, 1, true), T('o carnaval inteiro da sua escola de samba', 'empresa', 1500000, 0.3, 0, true), T('o jogo do bicho de um estado inteiro', 'lugar', 2000000, 0.4, 1, true)]
    ],
    epoca: { de: 1892, ate: 9999, paises: ['BR'] }
  },
  {
    id: 'cangaceiro', nome: 'Cangaceiro', categoria: 'grupo', violenta: true,
    degraus: ['cabra do bando', 'cangaceiro', 'lugar-tenente', 'chefe de bando'],
    perigo: 'As volantes da polícia, a traição do coiteiro, a seca.',
    trabalhos: [
      [T('levar recado de coiteiro em coiteiro', 'lugar', 300, 0.25, 1), T('vigiar a estrada da caatinga', 'lugar', 200, 0.2, 1), T('buscar munição com um coiteiro da serra', 'lugar', 250, 0.25, 1), T('cuidar dos cavalos do bando na fuga', 'lugar', 150, 0.2, 0)],
      [T('cobrar o "imposto" de uma fazenda', 'lugar', 2000, 0.3, 2), T('o saque à feira de uma vila', 'lugar', 3000, 0.35, 2), T('a fazenda de um coronel inimigo do bando', 'lugar', 2500, 0.35, 2), T('o resgate de um cabra preso na cadeia da vila', 'lugar', 1500, 0.4, 2)],
      [T('o ataque a uma cidade pequena do sertão', 'lugar', 20000, 0.45, 3), T('escapar do cerco de uma volante', 'lugar', 5000, 0.45, 3), T('a vingança contra quem entregou o bando', 'pessoa', 8000, 0.45, 3), T('a travessia do São Francisco com a volante atrás', 'lugar', 3000, 0.45, 2)],
      [T('o ataque a uma cidade grande', 'lugar', 80000, 0.6, 3, true), T('o acordo com um coronel poderoso', 'pessoa', 50000, 0.4, 1, true), T('o pacto com um governador para atacar o rival', 'pessoa', 60000, 0.45, 1, true), T('o bando inteiro na maior travessada do sertão', 'lugar', 40000, 0.55, 3, true)]
    ],
    epoca: { de: 1900, ate: 1940, paises: ['BR'], regioes: ['Nordeste'] }
  },
  {
    id: 'contrabando_bebida', nome: 'Contrabandista de bebida (Lei Seca)', categoria: 'mercado', violenta: true,
    degraus: ['entregador', 'motorista da rota', 'dono do speakeasy', 'chefe do contrabando'],
    perigo: 'Os agentes federais, as gangues rivais, o juiz que não aceita o envelope.',
    trabalhos: [
      [T('entregar caixas de uísque nos fundos de um restaurante', 'carga', 800, 0.2, 0), T('vigiar a porta de um bar clandestino', 'lugar', 600, 0.15, 1), T('engarrafar uísque falsificado no porão', 'lugar', 700, 0.18, 0), T('levar recados entre os bares clandestinos', 'lugar', 500, 0.15, 0)],
      [T('a rota do Canadá até a cidade', 'carga', 8000, 0.3, 1), T('o caminhão que atravessa o lago', 'carga', 10000, 0.3, 1), T('o barco que traz rum das ilhas', 'carga', 9000, 0.32, 1), T('a destilaria escondida numa fazenda', 'lugar', 7000, 0.3, 0)],
      [T('abrir um speakeasy no centro', 'lugar', 60000, 0.3, 1), T('a guerra com a gangue do outro lado do rio', 'lugar', 80000, 0.5, 3), T('o acordo com o vereador do distrito', 'pessoa', 50000, 0.3, 0), T('a rede de farmácias que vende uísque como remédio', 'empresa', 70000, 0.35, 0)],
      [T('o contrabando de uma cidade inteira', 'carga', 800000, 0.45, 2, true), T('comprar a polícia de um distrito', 'pessoa', 400000, 0.4, 1, true), T('a frota de caminhões que abastece três estados', 'carga', 900000, 0.48, 2, true), T('o cassino clandestino nos fundos do hotel', 'lugar', 600000, 0.42, 1, true)]
    ],
    epoca: { de: 1920, ate: 1933, paises: ['US'] }
  },
  {
    id: 'militante', nome: 'Militante da luta armada', categoria: 'grupo', violenta: true,
    degraus: ['simpatizante', 'militante', 'quadro da organização', 'comando'],
    perigo: 'A prisão pelo regime, a tortura nos porões, a morte, o exílio, a clandestinidade.',
    trabalhos: [
      [T('distribuir panfletos na porta da fábrica', 'lugar', 0, 0.2, 0), T('esconder um companheiro procurado', 'pessoa', 0, 0.3, 0), T('pichar contra o regime nos muros da cidade', 'lugar', 0, 0.22, 0), T('levar documentos de um aparelho a outro', 'lugar', 0, 0.28, 0)],
      [T('a expropriação de uma agência bancária', 'empresa', 30000, 0.45, 2), T('o treinamento no campo, longe da cidade', 'lugar', 0, 0.3, 1), T('roubar armas de um quartel para a organização', 'lugar', 0, 0.5, 2), T('a gráfica clandestina do jornal da organização', 'lugar', 0, 0.35, 0)],
      [T('organizar uma célula numa cidade nova', 'lugar', 0, 0.35, 0), T('apoiar a guerrilha rural', 'lugar', 0, 0.5, 2), T('tirar um companheiro do país com papéis falsos', 'pessoa', 0, 0.4, 0), T('a ação contra um carro-forte para financiar a luta', 'empresa', 80000, 0.55, 2)],
      [T('o sequestro de um diplomata para trocar por presos políticos', 'pessoa', 0, 0.6, 2, true), T('a fuga do país pela fronteira', 'lugar', 0, 0.4, 1, true), T('reorganizar a organização depois das quedas', 'lugar', 0, 0.5, 0, true), T('voltar clandestino do exílio para continuar', 'lugar', 0, 0.55, 0, true)]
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

