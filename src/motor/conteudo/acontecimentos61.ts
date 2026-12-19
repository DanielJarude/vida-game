/**
 * VIDA 61 · A APOSENTADORIA COMO TRAVESSIA. Antes, aposentar era um clique e uma linha na biografia; o que vinha depois
 * era o mesmo jogo sem trabalho. Agora o primeiro ano e a conta têm conversa:
 *
 *   apos61_vazio   nos primeiros meses depois de aposentar: o despertador ainda toca às seis e a rotina sumiu.
 *                  Voluntariar, cuidar dos netos, viajar, um bico ou ficar em casa. Cada um diz o que muda.
 *   apos61_conta   um ou dois anos depois: o benefício é bem menor que o último salário e o mês fecha apertado.
 *                  Cortar gastos, um trabalho por hora, ajuda dos filhos ou aguentar.
 *
 * O que se escolhe fica em `fatos['apos61_rotina']` (1 voluntariar, 2 netos, 3 viagem, 4 bico, 5 casa). Valores e
 * chances são abstração do jogo (`docs/VIDA61-FONTES.md`).
 */
import type { Conteudo } from './base';
import type { Vida } from '../tipos';
import * as P from './papeis';
import { custa, dinheiro, estresse, feliz, forma, local } from './efeitos';
import { dinheiro as moeda } from '../texto';
import { vinculosVivos } from '../nucleo';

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
