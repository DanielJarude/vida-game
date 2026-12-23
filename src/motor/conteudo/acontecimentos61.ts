/**
 * VIDA 61 · A APOSENTADORIA COMO TRAVESSIA. Antes, aposentar era um clique e uma linha na biografia; o que vinha depois
 * era o mesmo jogo sem trabalho. Agora o primeiro ano e a conta têm conversa:
 *
 *   apos61_vazio   nos primeiros meses depois de aposentar: o despertador ainda toca às seis e a rotina sumiu.
 *                  Voluntariar, cuidar dos netos, viajar, um bico ou ficar em casa. Cada um diz o que muda.
 *   apos61_conta   um ou dois anos depois: o benefício é bem menor que o último salário e o mês fecha apertado.
 *                  Cortar gastos, um trabalho por hora, ajuda dos filhos ou aguentar.
 *   neto61_escola   a casa com dinheiro e o neto em idade de escola: o avô paga a escola, o pai decide, ou fica de fora.
 *   neto61_ferias   as férias de julho com o neto, na casa de praia ou na viagem: custa, e aproxima.
 *   saude61_cirurgia  a cirurgia que o médico indicou: pelo plano, pela fila da rede pública ou adiada.
 *   saude61_plano      o reajuste do plano de saúde aos 50 anos: pagar, negociar ou trocar por um plano menor.
 *   neg61_franquia  o negócio firme e bem falado recebe um pedido para abrir uma unidade com o seu nome, em outra cidade.
 *   neg61_proposta  um comprador faz uma oferta pelo negócio inteiro: vender, negociar ou ficar.
 * Nenhuma das duas tira o negócio do prumo: quem fica, fica como estava; os ganhos e custos vêm ditos em cada opção.
 *
 * O que se escolhe fica em `fatos['apos61_rotina']` (1 voluntariar, 2 netos, 3 viagem, 4 bico, 5 casa). Valores e
 * chances são abstração do jogo (`docs/VIDA61-FONTES.md`).
 */
import type { Conteudo } from './base';
import type { Vida } from '../tipos';
import * as P from './papeis';
import { custa, dinheiro, estresse, feliz, forma, local, prox, saude } from './efeitos';
import { dinheiro as moeda } from '../texto';
import { idadePessoa, vinculosVivos } from '../nucleo';
import { faixaDaCasa58 } from '../sistemas/posse58';
import { abrirConta59, PRECO_DA_CONTA59 } from '../sistemas/familiaDaCasa59';
import { clamp } from '../rng';
import { rngDe } from '../rng';
import { negocioAberto, valorDoNegocio, venderNegocio } from '../sistemas/negocio';

const aposentou = (v: Vida) => v.trabalho.aposentadoria;
const mesesDepois = (v: Vida) => (aposentou(v) ? v.t - aposentou(v)!.t : -1);
const ultimoSalario = (v: Vida) => Math.max(0, ...v.trabalho.historico.slice(-3).map(h => h.salario), v.trabalho.atual?.salario ?? 0);
const netosPerto = (v: Vida) => P.neto(0, 14)(v);
const filhosVivos = (v: Vida) => vinculosVivos(v).filter(x => x.vin.parentesco === 'filho');

export const ACONTECIMENTOS_61: Conteudo[] = [
  {
    id: 'apos61_vazio', tipo: 'decisao', idade: [48, 105], tema: 'trabalho', prioritario: true, repetir: 0,
    quando: c => mesesDepois(c.v) >= 3 && mesesDepois(c.v) <= 18 && c.v.fatos['apos61_rotina'] === undefined,
    titulo: () => 'A segunda-feira sem horário',
    texto: c => `Faz uns meses que você se aposentou e o corpo ainda acorda cedo. O dinheiro do benefício cai (${moeda(aposentou(c.v)!.beneficio)} por mês), mas o dia ficou comprido e sem dono. Todo mundo pergunta o que você vai fazer agora, e você ainda não sabe.`,
    opcoes: [
      { id: 'voluntariar', texto: 'Dar aulas ou ajudar numa associação do bairro',
        consequencia: () => 'Uma manhã por semana de compromisso, sem salário. Sobe o ânimo (+8), e a rotina volta a ter hora.',
        resolver: c => ({ texto: 'Você passou a ir toda terça de manhã. Em um mês, alguém já perguntava por você quando faltava.', memoria: 'Depois de se aposentar, achou um jeito de continuar útil.', efeito: () => { c.v.fatos['apos61_rotina'] = 1; feliz(c, 8); } }) },
      { id: 'netos', texto: 'Ficar com os netos duas tardes por semana', disponivel: c => (netosPerto(c.v).length > 0 ? true : 'Não há neto pequeno por perto.'),
        consequencia: () => 'A relação com a família sobe (+5 com os filhos) e o ânimo também (+6), mas cansa: o estresse sobe 4 e o corpo sente o ritmo.',
        resolver: c => ({ texto: 'As tardes de quarta e quinta passaram a ser dos netos. A casa ficou barulhenta de novo, e você, mais cansado e mais feliz.', memoria: 'Virou o avô das tardes de quarta e quinta.', efeito: () => { c.v.fatos['apos61_rotina'] = 2; feliz(c, 6); estresse(c, 4); for (const f of filhosVivos(c.v)) { const x = c.v.vinculos[f.p.id]; if (x) x.proximidade = Math.min(100, x.proximidade + 5); } } }) },
      { id: 'viajar', texto: c => `Fazer a viagem que ficou para depois (${moeda(local(c, 14000))})`, disponivel: c => custa(c, local(c, 14000) * 2, 'Não há dinheiro para a viagem.'),
        consequencia: c => `${moeda(local(c, 14000))} saem da conta, uma vez. O ânimo sobe (+10) e a forma também (+2) com o passeio; a rotina de depois continua em aberto.`,
        resolver: c => ({ texto: 'Foram três semanas fora, as primeiras sem relógio em muitos anos. Na volta, a pergunta de o que fazer agora ainda estava lá.', memoria: 'Gastou a primeira folga da aposentadoria numa viagem longa.', efeito: () => { c.v.fatos['apos61_rotina'] = 3; dinheiro(c, -local(c, 14000)); feliz(c, 10); forma(c, 2); } }) },
      { id: 'bico', texto: 'Aceitar um trabalho por hora, sem registro',
        consequencia: c => `Entram ${moeda(local(c, 6000))} de uma vez agora (o que dá de uns meses de bico). O estresse sobe 3 e o ânimo (+3) sobe pouco: é dinheiro, não é sentido.`,
        resolver: c => ({ texto: 'Um conhecido precisava de alguém de confiança três dias por semana. O dinheiro extra chegou; a sensação de ter sobrado tempo, pouco mudou.', memoria: null, efeito: () => { c.v.fatos['apos61_rotina'] = 4; dinheiro(c, local(c, 6000)); estresse(c, 3); feliz(c, 3); } }) },
      { id: 'casa', texto: 'Descansar, ficar em casa e ver o que vem',
        consequencia: () => 'Nada entra nem sai. O primeiro ano de quem fica parado pesa: o ânimo cai 5 e o corpo perde um pouco (-2 de forma).',
        resolver: c => ({ texto: 'Você levou o resto do ano em casa, de pijama até tarde, com a televisão ligada. O dia passava, e você, junto.', memoria: 'Passou o primeiro ano da aposentadoria sem fazer nada de propósito.', efeito: () => { c.v.fatos['apos61_rotina'] = 5; feliz(c, -5); forma(c, -2); } }) }
    ]
  },
  {
    id: 'apos61_conta', tipo: 'decisao', idade: [50, 105], tema: 'dinheiro', prioritario: true, repetir: 0,
    quando: c => mesesDepois(c.v) >= 12 && mesesDepois(c.v) <= 36 && c.v.fatos['apos61_conta'] === undefined && aposentou(c.v)!.beneficio < ultimoSalario(c.v) * 0.7 && c.v.financas.conta < aposentou(c.v)!.beneficio * 8,
    titulo: () => 'O mês que não fecha',
    texto: c => `O benefício é de ${moeda(aposentou(c.v)!.beneficio)} por mês; o último salário era de ${moeda(ultimoSalario(c.v))}. As contas continuaram como eram, e o mês começou a fechar no vermelho. Dá para cortar, trabalhar ou pedir.`,
    opcoes: [
      { id: 'cortar', texto: 'Cortar gastos e reorganizar o mês',
        consequencia: () => 'Nada de dinheiro entra, mas o mês passa a fechar. O ânimo cai 3: cortar dói, e a vida fica menor.',
        resolver: c => ({ texto: 'Você sentou com as contas em cima da mesa e cortou o que dava. O mês voltou a fechar, mais curto.', memoria: 'Aprendeu a viver com o benefício.', efeito: () => { c.v.fatos['apos61_conta'] = c.v.t; feliz(c, -3); } }) },
      { id: 'trabalhar', texto: 'Voltar a trabalhar meio período',
        consequencia: c => `Entram ${moeda(local(c, 9000))} agora (alguns meses de trabalho). O estresse sobe 5 e a forma cai 2.`,
        resolver: c => ({ texto: 'Voltou a bater ponto três dias por semana. Pagou as contas atrasadas, e voltou o cansaço que você tinha largado.', memoria: 'Voltou a trabalhar depois de se aposentar, por conta do dinheiro.', efeito: () => { c.v.fatos['apos61_conta'] = c.v.t; dinheiro(c, local(c, 9000)); estresse(c, 5); forma(c, -2); } }) },
      { id: 'filhos', texto: 'Pedir ajuda aos filhos', disponivel: c => (filhosVivos(c.v).length > 0 ? true : 'Não há filho a quem pedir.'),
        consequencia: c => `Entram ${moeda(local(c, 5000))} de uma vez. A proximidade com os filhos cai 4 (o pedido pesa) e o ânimo cai 4.`,
        resolver: c => ({ texto: 'Foi difícil pedir. Eles ajudaram sem fazer pergunta, e mesmo assim ficou um silêncio no almoço.', memoria: 'Pediu ajuda aos filhos pela primeira vez.', efeito: () => { c.v.fatos['apos61_conta'] = c.v.t; dinheiro(c, local(c, 5000)); feliz(c, -4); for (const f of filhosVivos(c.v)) { const x = c.v.vinculos[f.p.id]; if (x) x.proximidade = Math.max(0, x.proximidade - 4); } } }) },
      { id: 'aguentar', texto: 'Seguir como está e ver',
        consequencia: () => 'Nada muda agora. O vermelho continua, e a conta vai pesando no mês seguinte (-6 de ânimo, +4 de estresse).',
        resolver: c => ({ texto: 'Você empurrou a conversa com o orçamento para o mês seguinte. O cartão virou o complemento da aposentadoria.', memoria: null, efeito: () => { c.v.fatos['apos61_conta'] = c.v.t; feliz(c, -6); estresse(c, 4); } }) }
    ]
  }
];

const firme = (v: Vida) => { const n = negocioAberto(v); return n && n.estado === 'firme' && v.t - n.tInicio >= 36 && (n.reputacao ?? 0) >= 50 ? n : undefined; };

export const ACONTECIMENTOS_61_NEGOCIO: Conteudo[] = [
  {
    id: 'neg61_franquia', tipo: 'decisao', idade: [22, 85], tema: 'trabalho', prioritario: true, repetir: 0,
    quando: c => !!firme(c.v) && c.v.fatos['neg61_franquia'] === undefined,
    titulo: c => `Alguém quer abrir ${negocioAberto(c.v)!.nome} em outra cidade`,
    texto: c => `Um cliente antigo, que mudou para o interior, escreveu: quer abrir uma unidade com o nome de ${negocioAberto(c.v)!.nome} e o seu jeito de fazer, e paga pelo direito de usar a marca. Dá trabalho de ensinar, e a qualidade lá fora passa a ser sua responsabilidade.`,
    opcoes: [
      { id: 'aceitar', texto: 'Aceitar e vender o direito de usar a marca',
        consequencia: c => `Entram ${moeda(local(c, 12000))} no caixa do negócio agora. O estresse sobe 4 (treinar, fiscalizar) e a fama sobe 3. Depois, uma vez por ano, a unidade manda royalties de uns ${moeda(local(c, 3000))} para o caixa (em um ano fraco, vem a metade), enquanto você tiver o negócio.`,
        resolver: c => ({ texto: 'O contrato foi assinado com o manual do jeito de fazer em anexo. A primeira semana foi na outra cidade, ensinando como se atende, como se fecha o caixa e como se fala com o cliente.', memoria: 'Vendeu o direito de usar o nome do negócio para uma unidade em outra cidade.', efeito: () => { c.v.fatos['neg61_franquia'] = 1; c.v.fatos['neg61_franquia_t'] = c.v.t; const n = negocioAberto(c.v); if (n) { n.caixa = (n.caixa ?? 0) + local(c, 12000); n.reputacao = Math.min(100, (n.reputacao ?? 40) + 3); } estresse(c, 4); } }) },
      { id: 'piloto', texto: c => `Abrir você mesmo uma segunda unidade lá, como teste (${moeda(local(c, 8000))})`,
        disponivel: c => custa(c, local(c, 8000), 'Não há dinheiro para a unidade-teste.'),
        consequencia: c => `${moeda(local(c, 8000))} saem da conta. O ânimo sobe 3 (negócio crescendo) e o estresse, 5 (duas frentes). Se a freguesia nova gostar, a fama sobe; se não, nada além do que foi gasto.`,
        resolver: c => ({ texto: 'Você alugou um ponto pequeno, levou um funcionário de confiança e abriu num sábado. O primeiro mês foi só para entender a cidade.', memoria: 'Abriu uma unidade-teste em outra cidade.', efeito: () => { c.v.fatos['neg61_franquia'] = 2; c.v.financas.conta -= local(c, 8000); feliz(c, 3); estresse(c, 5); const n = negocioAberto(c.v); if (n && rngDe(c.v.id, 'neg61f', c.v.t).chance(0.55)) n.reputacao = Math.min(100, (n.reputacao ?? 40) + 4); } }) },
      { id: 'recusar', texto: 'Agradecer e recusar: o negócio é seu e fica aqui',
        consequencia: () => 'Nada entra nem sai. O ânimo sobe 2: a decisão foi tomada com calma, e o negócio daqui segue como estava.',
        resolver: c => ({ texto: 'Você respondeu com carinho e sem pressa. O cliente entendeu, e abriu outro com um nome diferente.', memoria: null, efeito: () => { c.v.fatos['neg61_franquia'] = 3; feliz(c, 2); } }) }
    ]
  },
  {
    id: 'neg61_royalties', tipo: 'acontecimento', idade: [22, 95], tema: 'dinheiro', repetir: 1, prioritario: true,
    // só em agosto: a condição não pode ser verdadeira todo mês (cada mês verdadeiro custa uma avaliação do patrimônio)
    quando: c => c.v.fatos['neg61_franquia'] === 1 && !!negocioAberto(c.v) && !negocioAberto(c.v)!.franquia66 && c.v.t - (c.v.fatos['neg61_franquia_t'] ?? c.v.t) >= 12 && c.v.t % 12 === 7,
    narrar: c => {
      const forte = c.r.chance(0.75); const valor = Math.round(local(c, 3000) * (forte ? 1 : 0.5));
      return {
        texto: forte ? `A unidade de fora fechou o ano bem e mandou os royalties: ${moeda(valor)} no caixa do negócio.` : `A unidade de fora teve um ano fraco, e os royalties vieram pela metade: ${moeda(valor)} no caixa do negócio.`,
        tom: forte ? 'bom' : 'neutro', relevancia: 'cotidiano',
        efeito: () => { const n = negocioAberto(c.v); if (n) n.caixa = (n.caixa ?? 0) + valor; }
      };
    }
  },
  {
    id: 'neg61_proposta', tipo: 'decisao', idade: [30, 90], tema: 'dinheiro', prioritario: true, repetir: 0,
    quando: c => !!firme(c.v) && c.v.t - negocioAberto(c.v)!.tInicio >= 60 && c.v.fatos['neg61_proposta'] === undefined,
    titulo: c => `Querem comprar ${negocioAberto(c.v)!.nome}`,
    texto: c => `Um empresário do ramo apareceu com uma proposta pelo negócio inteiro, com a equipe, a freguesia e o nome: ${moeda(Math.round(valorDoNegocio(c.v, negocioAberto(c.v)!) * 1.15 / 1000) * 1000)}, um pouco acima do que vale hoje. Ele diz que pode esperar até o fim do mês.`,
    opcoes: [
      { id: 'vender', texto: 'Aceitar e vender',
        consequencia: c => `Você recebe ${moeda(Math.round(valorDoNegocio(c.v, negocioAberto(c.v)!) * 1.15 / 1000) * 1000)} mais o caixa do negócio. O negócio deixa de ser seu e a profissão de dono também: você fica sem trabalho. O ânimo sobe 2 (alívio).`,
        resolver: c => ({ texto: 'A assinatura foi num escritório, com o advogado dele e o seu. Na saída, a sensação era de ter largado uma mochila pesada e, ao mesmo tempo, de ter perdido o chão.', memoria: null, efeito: () => { c.v.fatos['neg61_proposta'] = 1; const n = negocioAberto(c.v); if (n) { venderNegocio(c.v, Math.round(valorDoNegocio(c.v, n) * 1.15 / 1000) * 1000); feliz(c, 2); } } }) },
      { id: 'negociar', texto: 'Pedir mais: negociar um valor maior',
        consequencia: () => 'Metade das vezes ele aceita um valor 30% acima do justo e o negócio é vendido; na outra metade, ele desiste e o negócio fica com você, sem perda. O ânimo cai 1 se ele desistir.',
        resolver: c => {
          const n = negocioAberto(c.v);
          const ok = !!n && rngDe(c.v.id, 'neg61p', c.v.t).chance(0.5);
          return { texto: ok ? 'Ele coçou a cabeça, ligou para o sócio e voltou com um valor maior. A venda foi fechada na semana seguinte.' : 'Ele agradeceu, disse que o valor era aquele e sumiu. O negócio continua seu, como estava.', memoria: null, efeito: () => { c.v.fatos['neg61_proposta'] = ok ? 2 : 3; if (ok && n) { venderNegocio(c.v, Math.round(valorDoNegocio(c.v, n) * 1.3 / 1000) * 1000); feliz(c, 4); } else feliz(c, -1); } };
        } },
      { id: 'ficar', texto: 'Recusar: o negócio não está à venda',
        consequencia: () => 'Nada muda no caixa. O ânimo sobe 2 e a fama também sobe 1: quem é procurado para vender, vê o próprio negócio valorizado.',
        resolver: c => ({ texto: 'Você agradeceu a visita e disse que ainda não era a hora. Ele deixou o cartão em cima do balcão.', memoria: null, efeito: () => { c.v.fatos['neg61_proposta'] = 4; feliz(c, 2); const n = negocioAberto(c.v); if (n) n.reputacao = Math.min(100, (n.reputacao ?? 40) + 1); } }) }
    ]
  }
];

const ele61 = (c: { p: Record<string, { genero?: string }> }, f: string, m: string, n: string) => (c.p['neto']?.genero === 'feminino' ? f : c.p['neto']?.genero === 'masculino' ? m : n);

export const ACONTECIMENTOS_61_NETOS: Conteudo[] = [
  {
    id: 'neto61_escola', tipo: 'decisao', idade: [50, 105], tema: 'filhos', prioritario: true, repetir: 0,
    papeis: { neto: P.neto(5, 7) },
    quando: c => faixaDaCasa58(c.v) >= 3 && c.v.fatos[`neto61_escola_${c.p.neto.id}`] === undefined,
    titulo: c => `A escola de ${c.p.neto.nome}`,
    texto: c => `${c.p.neto.nome} faz ${idadePessoa(c.v, c.p.neto) + 1} anos e vai começar a escola. Os pais comentaram que a particular do bairro é boa e que pesa no orçamento deles. Num almoço de domingo, o assunto ficou no ar e todo mundo olhou para você.`,
    opcoes: [
      { id: 'pagar', texto: c => `Pagar a escola particular (${moeda(local(c, PRECO_DA_CONTA59.escola))} por mês)`, disponivel: c => custa(c, local(c, PRECO_DA_CONTA59.escola) * 6, 'A mensalidade não cabe na conta.'),
        consequencia: c => `${moeda(local(c, PRECO_DA_CONTA59.escola))} entram no orçamento todo mês, até os 17 anos de ${c.p.neto.nome} (dá para encerrar em Dinheiro). A relação com os pais sobe (+4) e a com ${ele61(c, 'ela', 'ele', 'elu')}, também (+3). O jeito ${ele61(c, 'dela', 'dele', 'delu')} para o estudo sobe um pouco (+0,08 numa escala de −1 a 1).`,
        resolver: c => ({ texto: `${c.p.neto.nome} foi de uniforme novo, com a mochila quase do tamanho ${ele61(c, 'dela', 'dele', 'delu')}. Na saída, a primeira coisa que contou foi o nome da professora.`, memoria: `Pagou a escola particular de ${c.p.neto.nome}.`, efeito: () => {
          c.v.fatos[`neto61_escola_${c.p.neto.id}`] = 1; abrirConta59(c.v, { tipo: 'escola', pessoa: c.p.neto.id, mes: PRECO_DA_CONTA59.escola, ate: c.p.neto.tNasc + 18 * 12 });
          if (c.p.neto.vida) c.p.neto.vida.aptidao = clamp(c.p.neto.vida.aptidao + 0.08, -1, 1);
          prox(c, 'neto', 3); for (const f of vinculosVivos(c.v).filter(x => x.vin.parentesco === 'filho')) { const vin = c.v.vinculos[f.p.id]; if (vin) vin.proximidade = Math.min(100, vin.proximidade + 4); } } }) },
      { id: 'metade', texto: c => `Pagar metade e deixar o resto com os pais (${moeda(local(c, PRECO_DA_CONTA59.escola / 2))} por mês)`, disponivel: c => custa(c, local(c, PRECO_DA_CONTA59.escola / 2) * 6, 'A mensalidade não cabe na conta.'),
        consequencia: c => `${moeda(local(c, PRECO_DA_CONTA59.escola / 2))} entram no orçamento todo mês, até os 17 anos de ${c.p.neto.nome}. A relação com os pais sobe 2. O estudo ${ele61(c, 'dela', 'dele', 'delu')} sobe pouco (+0,05).`,
        resolver: c => ({ texto: 'Você combinou com os pais: metade de cada um, sem cerimônia. Eles agradeceram sem dizer que ainda ia pesar.', memoria: `Dividiu com os pais a escola de ${c.p.neto.nome}.`, efeito: () => {
          c.v.fatos[`neto61_escola_${c.p.neto.id}`] = 2; abrirConta59(c.v, { tipo: 'escola', pessoa: c.p.neto.id, mes: PRECO_DA_CONTA59.escola / 2, ate: c.p.neto.tNasc + 18 * 12 });
          if (c.p.neto.vida) c.p.neto.vida.aptidao = clamp(c.p.neto.vida.aptidao + 0.05, -1, 1);
          for (const f of vinculosVivos(c.v).filter(x => x.vin.parentesco === 'filho')) { const vin = c.v.vinculos[f.p.id]; if (vin) vin.proximidade = Math.min(100, vin.proximidade + 2); } } }) },
      { id: 'deixar', texto: 'Deixar os pais decidirem, sem se meter',
        consequencia: () => 'Nada entra no orçamento. A relação com os pais sobe 1: respeitar a decisão deles.',
        resolver: c => ({ texto: 'Você disse que a decisão era deles e que confiava no que escolhessem. O assunto mudou para o futebol.', memoria: null, efeito: () => { c.v.fatos[`neto61_escola_${c.p.neto.id}`] = 0; for (const f of vinculosVivos(c.v).filter(x => x.vin.parentesco === 'filho')) { const vin = c.v.vinculos[f.p.id]; if (vin) vin.proximidade = Math.min(100, vin.proximidade + 1); } } }) }
    ]
  },
  {
    id: 'neto61_ferias', tipo: 'decisao', idade: [50, 105], tema: 'filhos', prioritario: true, repetir: 0,
    papeis: { neto: P.neto(6, 13) },
    quando: c => faixaDaCasa58(c.v) >= 3 && c.v.fatos[`neto61_ferias_${c.p.neto.id}`] === undefined,
    titulo: c => `As férias de julho com ${c.p.neto.nome}`,
    texto: c => `Chegaram as férias de julho e ${c.p.neto.nome} pergunta, sem rodeio, se pode passar uns dias na sua casa. Os pais acham ótimo e já ofereceram a mala.`,
    opcoes: [
      { id: 'viagem', texto: c => `Levar ${c.p.neto.nome} numa viagem só dos dois (${moeda(local(c, 9000))})`, disponivel: c => custa(c, local(c, 9000) * 2, 'A viagem não cabe na conta.'),
        consequencia: c => `${moeda(local(c, 9000))} saem da conta, uma vez. A relação com ${ele61(c, 'ela', 'ele', 'elu')} sobe 8 e o ânimo, 6. O estresse sobe 3 e a forma cai 1: é cansativo.`,
        resolver: c => ({ texto: `Foram dez dias de rua, sorvete e perguntas. Na volta, ${c.p.neto.nome} já contava a viagem para quem aparecesse.`, memoria: `Viajou com ${c.p.neto.nome}, só os dois.`, efeito: () => { c.v.fatos[`neto61_ferias_${c.p.neto.id}`] = 1; c.v.financas.conta -= local(c, 9000); prox(c, 'neto', 8); feliz(c, 6); estresse(c, 3); forma(c, -1); } }) },
      { id: 'casa', texto: 'Receber em casa, sem programa', 
        consequencia: () => 'Não custa nada. A relação com o neto sobe 4 e o ânimo, 3; o estresse sobe 2.',
        resolver: c => ({ texto: 'A casa ficou cheia de brinquedo fora do lugar e de risada. Ninguém foi a lugar nenhum, e foi melhor assim.', memoria: null, efeito: () => { c.v.fatos[`neto61_ferias_${c.p.neto.id}`] = 2; prox(c, 'neto', 4); feliz(c, 3); estresse(c, 2); } }) },
      { id: 'recusar', texto: 'Dizer que não dá desta vez',
        consequencia: () => 'Nada muda no orçamento. A relação com o neto cai 3: ele esperava.',
        resolver: c => ({ texto: 'Você explicou que não era uma boa hora. Ele disse "tá bom", e você ficou com a voz dele na cabeça o resto da tarde.', memoria: null, efeito: () => { c.v.fatos[`neto61_ferias_${c.p.neto.id}`] = 3; prox(c, 'neto', -3); } }) }
    ]
  }
];

export const ACONTECIMENTOS_61_SAUDE: Conteudo[] = [
  {
    id: 'saude61_cirurgia', tipo: 'decisao', idade: [40, 100], tema: 'saude', prioritario: true, repetir: 0,
    // Só se avalia num mês do ano (junho): a decisão consulta o patrimônio e, avaliada todo mês, deixava a simulação lenta.
    quando: c => c.v.corpo.saude < 55 && c.v.t % 12 === 5 && c.v.fatos['saude61_cirurgia'] === undefined,
    titulo: () => 'A cirurgia que o médico indicou',
    texto: c => `Depois de tanta consulta e exame, o médico foi claro: o problema não se resolve com remédio, e a cirurgia é o caminho. ${c.v.financas.planoDeSaude ? 'O plano cobre a internação, mas a equipe e o quarto têm um valor a acertar.' : 'Sem plano, a escolha é entre pagar do bolso ou entrar na fila da rede pública.'} Ele não fala em urgência, mas também não diz que dá para esperar.`,
    opcoes: [
      { id: 'agora', texto: c => `Operar agora, com a equipe particular (${moeda(local(c, c.v.financas.planoDeSaude ? 9000 : 28000))})`, disponivel: c => custa(c, local(c, c.v.financas.planoDeSaude ? 9000 : 28000), 'Não há dinheiro para a cirurgia.'),
        consequencia: c => `${moeda(local(c, c.v.financas.planoDeSaude ? 9000 : 28000))} saem da conta, uma vez. A saúde sobe 10 depois da recuperação; durante ela, a forma cai 3 e o estresse sobe 3.`,
        resolver: c => ({ texto: 'A internação foi de dois dias e a recuperação, de seis semanas: andar pouco, não pegar peso, voltar ao médico a cada quinzena. No fim, o corpo respondeu.', memoria: 'Operou sem esperar, e a recuperação foi longa e deu certo.', efeito: () => { c.v.fatos['saude61_cirurgia'] = 1; c.v.financas.conta -= local(c, c.v.financas.planoDeSaude ? 9000 : 28000); saude(c, 10); forma(c, -3); estresse(c, 3); } }) },
      { id: 'fila', texto: 'Entrar na fila da rede pública',
        consequencia: () => 'Nada sai da conta. A espera é de meses: o estresse sobe 5 e a forma cai 2. A saúde cai 3 até lá, e quando a vaga vem sobe 8: no fim, +5.',
        resolver: c => ({ texto: 'Foi preciso voltar ao posto três vezes para conferir o lugar na fila. A data chegou depois do carnaval, e a cirurgia foi boa, com uma equipe cansada e atenciosa.', memoria: 'Esperou a vez na rede pública e foi operado.', efeito: () => { c.v.fatos['saude61_cirurgia'] = 2; saude(c, 5); estresse(c, 5); forma(c, -2); } }) },
      { id: 'adiar', texto: 'Adiar: o trabalho não deixa e ainda dá para segurar',
        consequencia: () => 'Nada sai da conta. A saúde cai 6 e o estresse sobe 2: o problema segue ali, e a conversa volta no ano que vem.',
        resolver: c => ({ texto: 'Você disse ao médico que voltava depois do fim do ano. Ele anotou "paciente informado" e deu o retorno em seis meses.', memoria: null, efeito: () => { c.v.fatos['saude61_cirurgia'] = 3; saude(c, -6); estresse(c, 2); } }) }
    ]
  },
  {
    id: 'saude61_plano', tipo: 'decisao', idade: [50, 105], tema: 'saude', prioritario: true, repetir: 0,
    quando: c => c.v.financas.planoDeSaude && c.v.fatos['saude61_plano'] === undefined,
    titulo: () => 'O reajuste do plano de saúde',
    texto: () => 'A carta do plano chegou com o reajuste da faixa dos cinquenta: bem acima da inflação. O valor novo pesa na conta do mês, e o atendente avisa que ainda dá para trocar de plano ou conversar com a operadora.',
    opcoes: [
      { id: 'pagar', texto: c => `Pagar o reajuste (${moeda(local(c, 4000))} a mais no ano)`,
        consequencia: c => `${moeda(local(c, 4000))} saem da conta, uma vez. O plano segue o mesmo.`,
        resolver: c => ({ texto: 'Você assinou o boleto novo, com o resmungo de sempre. A carteirinha continuou valendo.', memoria: null, efeito: () => { c.v.fatos['saude61_plano'] = 1; c.v.financas.conta -= local(c, 4000); } }) },
      { id: 'negociar', texto: 'Negociar com a operadora o valor do reajuste',
        consequencia: c => `Metade das vezes o desconto sai e o reajuste custa só ${moeda(local(c, 2000))}; na outra metade, a operadora não cede e custa ${moeda(local(c, 4000))}, e o estresse sobe 1.`,
        resolver: c => {
          const ok = rngDe(c.v.id, 'saude61p', c.v.t).chance(0.5);
          return { texto: ok ? 'Depois de duas ligações e um e-mail, a operadora ofereceu um valor menor "como cortesia".' : 'A operadora ouviu com paciência e repetiu o valor da carta.', memoria: null, efeito: () => { c.v.fatos['saude61_plano'] = ok ? 2 : 3; c.v.financas.conta -= local(c, ok ? 2000 : 4000); if (!ok) estresse(c, 1); } };
        } },
      { id: 'trocar', texto: 'Cancelar o plano e ficar com a rede pública',
        consequencia: () => 'Você deixa de ter plano e para de pagar a mensalidade. O estresse sobe 3 (a insegurança); a saúde cai 2 pela consulta que fica mais longe.',
        resolver: c => ({ texto: 'O cancelamento foi num balcão, com um formulário. Na volta para casa, a carteirinha ficou na gaveta.', memoria: 'Cancelou o plano de saúde depois de um reajuste.', efeito: () => { c.v.fatos['saude61_plano'] = 4; c.v.financas.planoDeSaude = false; estresse(c, 3); saude(c, -2); } }) }
    ]
  }
];
