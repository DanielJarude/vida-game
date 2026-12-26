/**
 * VIDA 71 · A DÍVIDA CARA COM O NOME DA ÉPOCA. O primeiro cartão do Brasil é o do Diners (1956), de poucos; o de banco, de 1968.
 * Antes, quem não fechava o mês comprava fiado e pedia emprestado. A conta é a mesma (`sistemas/dinheiro`); muda o que se diz.
 * Fontes: `docs/notas/FONTES-71-jovem.md` (os anos dos outros países são os que `anacronismos` já usava).
 */
import type { Vida } from '../../tipos';
import { mesHistoricoCorrente, paisHistoricoCorrente } from './moedas';

export const CARTAO_COMUM_BR = 1968;
const DESDE: Readonly<Record<string, number>> = { BR: CARTAO_COMUM_BR, US: 1950 };

const HOJE = {
  descricao: 'Cartão e cheque especial', rotulo: 'Cartão, cobrança', aberto: 'Rotativo',
  pago: 'Pago no cartão e no cheque especial', coberto: 'Coberto no cartão e no cheque especial (dívida nova)',
  semPagar: 'A fatura do cartão ficou sem pagar e o nome foi parar no cadastro de devedores.',
  zerou: 'Conseguiu zerar a dívida do cartão.', sozinha: 'O cartão se paga sozinho com o que sobra no ano.',
  comecou: (s: string) => `As contas não fecharam e o buraco foi para o cartão de crédito: ${s} rodando a juros altos.`,
  cresceu: (s: string) => `A dívida do cartão passou de ${s}. Os juros comem o salário antes dele chegar.`,
  apertos: [
    'O dinheiro não fechava. Saíram o lazer, a marca boa do supermercado, o que dava para cortar.',
    'De novo o mês maior que o salário: carne virou ovo, a assinatura de streaming foi cancelada.',
    'Voltou o tempo das contas na ponta do lápis. Nada de pedir comida, nada de sair no fim de semana.',
    'O aperto voltou. A lista do mercado encolheu e o cartão ficou na gaveta.'
  ]
};
const DE_ANTES: typeof HOJE = {
  descricao: 'Fiado e dinheiro emprestado', rotulo: 'Fiado, cobrança', aberto: 'Em aberto',
  pago: 'Pago do fiado e do dinheiro emprestado', coberto: 'Coberto com fiado e dinheiro emprestado (dívida nova)',
  semPagar: 'A conta no armazém ficou sem pagar e o nome foi parar no cadastro de devedores.',
  zerou: 'Conseguiu pagar tudo o que devia: o fiado e o dinheiro emprestado.', sozinha: 'O fiado se paga sozinho com o que sobra no ano.',
  comecou: s => `As contas não fecharam, e o jeito foi comprar fiado e pedir emprestado: ${s} de dívida, a juros altos.`,
  cresceu: s => `O fiado e os empréstimos passaram de ${s}. Os juros comem o salário antes dele chegar.`,
  apertos: [
    'O dinheiro não fechava. Saíram o passeio de domingo, a roupa nova, o que dava para cortar.',
    'De novo o mês maior que o salário: a carne virou ovo, e o jornal deixou de vir.',
    'Voltou o tempo das contas na ponta do lápis. Nada de cinema, nada de sair no fim de semana.',
    'O aperto voltou. A lista do armazém encolheu, e o sapato foi para o conserto mais uma vez.'
  ]
};

/** Os nomes da dívida cara no ano desta vida (vida de hoje: os de sempre). */
export function credito71(v: Vida): typeof HOJE {
  const t = mesHistoricoCorrente();
  return v.era && t !== null && Math.floor(t / 12) < (DESDE[paisHistoricoCorrente()] ?? 1966) ? DE_ANTES : HOJE;
}
/** É a dívida do dia a dia (o cartão, o fiado), e não uma cobrança que virou rotativo? */
export const eDoDiaADia = (descricao: string): boolean => descricao.startsWith('Cartão') || descricao === DE_ANTES.descricao;
/** O nome da dívida para a tela: a do dia a dia fala como o ano; as outras ficam como foram escritas. */
export const nomeDaDivida71 = (v: Vida, descricao: string): string => (descricao === HOJE.descricao || descricao === DE_ANTES.descricao ? credito71(v).descricao : descricao);
