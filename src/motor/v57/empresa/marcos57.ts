/**
 * VIDA 57 · fase 5: os marcos do ano com o verbo do ramo. O plano do começo do ano e o mês forte do fim do ano eram
 * iguais para toda empresa; agora o restaurante decide o cardápio, a loja faz a compra da estação, a transportadora
 * fecha as rotas. As escolhas e os efeitos de cada marco continuam os de `v43/empresa/empresa43`: muda o que se lê.
 */
import { RAMO_NOS_MARCOS43, type Alvo43 } from '../../v43/empresa/empresa43';
import { familia57, type Familia57 } from './ramo57';

interface Verbo57 { plano: [titulo: string, intro: (n: string) => string]; alta: [titulo: string, intro: (n: string, ano: number, br: boolean) => string] }

export const VERBOS_DO_RAMO57: Partial<Record<Familia57, Verbo57>> = {
  comida: {
    plano: ['O cardápio do ano', n => `Começo de ano em ${n}: o que entra no cardápio, o que sai e onde pôr o pouco que sobra.`],
    alta: ['As festas de fim de ano', n => `Dezembro em ${n}: encomendas, confraternizações e a casa cheia toda noite. É o mês que paga o ano, ou o mês em que a cozinha não dá conta.`]
  },
  loja: {
    plano: ['A compra da estação', n => `Começo de ano em ${n}: quanto comprar para a estação, de quem, e onde pôr o pouco que sobra.`],
    alta: ['O Natal', (n, ano, br) => `${ano >= 2010 && br ? 'A Black Friday e o Natal' : 'O Natal'} em ${n}: o mês que paga o ano, ou que deixa o estoque encalhado.`]
  },
  transporte: {
    plano: ['As rotas do ano', n => `Começo de ano em ${n}: que rotas manter, que contratos renovar e onde pôr o pouco que sobra.`],
    alta: ['A safra e o fim de ano', n => `Fim de ano em ${n}: sobra carga e falta veículo. É quando o frete vale mais, e quando qualquer quebra custa o contrato.`]
  },
  saude: {
    plano: ['A agenda do ano', n => `Começo de ano em ${n}: que horários abrir, que convênios manter e onde pôr o pouco que sobra.`],
    alta: ['Antes das férias', n => `Fim de ano em ${n}: todo mundo quer resolver antes das férias o que adiou o ano inteiro. A agenda não tem mais onde encaixar.`]
  },
  servico: {
    plano: ['A tabela do ano', n => `Começo de ano em ${n}: quanto cobrar, quantos clientes pegar e onde pôr o pouco que sobra.`],
    alta: ['Todo mundo quer para antes das festas', n => `Fim de ano em ${n}: todo cliente quer o serviço pronto antes das festas. É o mês que paga o ano, ou o mês das promessas que não se cumprem.`]
  },
  oficina: {
    plano: ['As ferramentas do ano', n => `Começo de ano em ${n}: que equipamento comprar, que curso fazer e onde pôr o pouco que sobra.`],
    alta: ['A revisão antes da viagem', n => `Fim de ano em ${n}: todo mundo quer o serviço pronto antes de viajar. A fila dobra a esquina, e a pressa é inimiga do serviço bem feito.`]
  },
  obra: {
    plano: ['As obras do ano', n => `Começo de ano em ${n}: que obras pegar, com que equipe, e onde pôr o pouco que sobra.`],
    alta: ['A entrega antes das festas', n => `Fim de ano em ${n}: todo cliente quer a obra pronta antes das festas, e as chuvas já começaram.`]
  },
  online: {
    plano: ['O catálogo do ano', n => `Começo de ano em ${n}: o que entra no catálogo, quanto pôr em anúncio e onde pôr o pouco que sobra.`],
    alta: ['As vendas de fim de ano', (n, ano, br) => `${ano >= 2010 && br ? 'A Black Friday e o Natal' : 'O Natal'} em ${n}: o mês que paga o ano, se o estoque e a entrega aguentarem.`]
  },
  industria: {
    plano: ['A linha do ano', n => `Começo de ano em ${n}: o que produzir, para quem, e onde pôr o pouco que sobra.`],
    alta: ['As encomendas de fim de ano', n => `As encomendas de fim de ano de ${n} têm de sair da fábrica até novembro. É o mês em que as máquinas não param, e em que qualquer atraso vira multa.`]
  },
  hospedagem: {
    plano: ['Os pacotes da temporada', n => `Começo de ano em ${n}: que pacotes montar, a que preço, e onde pôr o pouco que sobra.`],
    alta: ['A alta temporada', n => `A alta temporada de ${n}: os meses que pagam o ano inteiro, se o tempo e a procura ajudarem.`]
  },
  veiculos: {
    plano: ['O pátio do ano', n => `Começo de ano em ${n}: que veículos comprar para o pátio, com que financeiras trabalhar e onde pôr o pouco que sobra.`],
    alta: ['O fim de ano no pátio', (n, _ano, br) => `Fim de ano em ${n}: ${br ? 'com o décimo terceiro no bolso, ' : ''}quem vinha adiando a troca aparece para negociar. É o mês que esvazia o pátio, ou que mostra o que não vende.`]
  },
  combustivel: {
    plano: ['A pista do ano', n => `Começo de ano em ${n}: o contrato com a distribuidora, o que arrumar na pista e onde pôr o pouco que sobra.`],
    alta: ['As férias na estrada', n => `Fim de ano em ${n}: a estrada enche e a pista não para. É o mês que paga o ano, se não faltar combustível nem gente no turno.`]
  }
};

/** Liga os verbos aos marcos. Chamar duas vezes não muda nada. */
export function instalarMarcos57(): void {
  const de = (a: Alvo43) => VERBOS_DO_RAMO57[familia57(a)];
  RAMO_NOS_MARCOS43.titulo = (a, tipo) => (tipo === 'plano' ? de(a)?.plano[0] : tipo === 'alta' ? de(a)?.alta[0] : undefined);
  RAMO_NOS_MARCOS43.intro = (a, tipo, ano, br) => (tipo === 'plano' ? de(a)?.plano[1](a.nome) : tipo === 'alta' ? de(a)?.alta[1](a.nome, ano, br) : undefined);
}

instalarMarcos57();
