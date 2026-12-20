/**
 * VIDA 64 · AS CONTAS DO CLUBE PARA QUEM VOTA. O conselheiro votava "aprovar" ou "reprovar" as contas sem ver conta
 * nenhuma, e o voto não dependia do estado do clube. Agora o conselho tem o relatório da gestão (receita, despesa,
 * resultado, dívida, o que isso pesa na receita, a campanha esportiva) e o voto é pesado contra ele: aprovar contas ruins
 * ou reprovar contas boas custa prestígio, e o texto diz por quê.
 *
 * [A] abstração de jogo: o catálogo de clubes tem receita e dívida por porte e divisão (`avaliarClube`); o resultado do
 * ano é o dessa receita, mexido pela campanha na tabela (título e vaga continental ajudam, queda pesa) e por um acaso
 * estável (`rngDe`: o mesmo relatório toda vez que se abre). Não é o balanço de nenhum clube real.
 */
import type { Vida } from '../tipos';
import { rngDe, clamp } from '../rng';
import { avaliarClube } from '../v20/clubes/clubes20';
import { tabelaDaUltimaTemporada, vagasContinentais, ligaDe } from '../sistemas/ligas';
import { anoDe } from '../tempo';

export type VeredictoContas64 = 'saudavel' | 'apertada' | 'ruim';

export interface RelatorioDoClube64 {
  /** A temporada a que as contas se referem (a última fechada). */
  ano: number;
  divisao: number;
  posicao?: number;
  de?: number;
  campeao: boolean;
  vagaContinental: boolean;
  caiu: boolean;
  receita: number;
  despesa: number;
  resultado: number;
  divida: number;
  /** Dívida ÷ receita do ano. */
  razaoDaDivida: number;
  valor: number;
  veredicto: VeredictoContas64;
  /** O que votar faz sentido, em uma frase (a leitura, não a ordem). */
  leitura: string;
}

export function relatorioDoClube64(v: Vida, clube: string, pais: string): RelatorioDoClube64 | undefined {
  const x = avaliarClube(v, clube, pais);
  if (!x) return undefined;
  const liga = ligaDe(v, pais);
  const u = liga.ultima;
  const ano = u?.ano ?? anoDe(v.t) - 1;
  const tab = tabelaDaUltimaTemporada(v, pais, x.divisao);
  const posicao = tab ? tab.linhas.findIndex(l => l[0] === clube) + 1 || undefined : undefined;
  const de = tab?.linhas.length;
  const campeao = posicao === 1;
  const vagaContinental = x.divisao === 4 && !!posicao && posicao <= vagasContinentais(pais);
  const caiu = !!u?.cairam.includes(clube);
  const r = rngDe(v.id, 'contas64', clube, ano);
  // Resultado: o miolo da tabela fica perto de zero; o título e a vaga ajudam (bilheteria, premiação, patrocínio); a queda pesa.
  const base = posicao && de ? (de / 2 - posicao) / de * 0.16 : 0;
  const campanha = (campeao ? 0.05 : 0) + (vagaContinental ? 0.03 : 0) - (caiu ? 0.08 : 0);
  const margem = clamp(base + campanha + (r.next() - 0.5) * 0.1 - 0.02, -0.25, 0.22);
  const receita = x.receita;
  const resultado = Math.round(receita * margem / 1e5) * 1e5;
  const despesa = receita - resultado;
  const razaoDaDivida = receita > 0 ? x.divida / receita : 0;
  const veredicto: VeredictoContas64 = resultado >= 0 && razaoDaDivida < 0.9 ? 'saudavel' : resultado >= 0 || razaoDaDivida < 1.2 ? 'apertada' : 'ruim';
  const leitura = veredicto === 'saudavel'
    ? 'As contas fecham e a dívida cabe na receita: reprovar sem motivo é briga política, e o conselho percebe.'
    : veredicto === 'apertada'
      ? 'As contas não estão boas nem são um desastre: dá para aprovar com ressalva ou cobrar um plano.'
      : 'O resultado é negativo e a dívida pesa: aprovar sem cobrar nada é aceitar a gestão como está.';
  return { ano, divisao: x.divisao, ...(posicao ? { posicao } : {}), ...(de ? { de } : {}), campeao, vagaContinental, caiu, receita, despesa, resultado, divida: x.divida, razaoDaDivida, valor: x.valor, veredicto, leitura };
}

/**
 * O peso do voto nas contas: positivo quando o voto bate com o que o relatório mostra (aprovar o que fecha, reprovar o
 * que não fecha), negativo quando não. O texto diz por quê.
 */
export function pesoDoVotoNasContas64(rel: RelatorioDoClube64 | undefined, aprova: boolean): { delta: number; frase: string } {
  if (!rel) return { delta: 0, frase: '' };
  if (rel.veredicto === 'saudavel') return aprova ? { delta: 2, frase: ' As contas fechavam e a dívida cabia na receita: o voto foi lido como responsável.' } : { delta: -3, frase: ' As contas fechavam: reprovar pareceu briga política, e parte do conselho disse isso.' };
  if (rel.veredicto === 'ruim') return aprova ? { delta: -3, frase: ' O resultado era negativo e a dívida pesava: aprovar sem cobrar nada custou credibilidade.' } : { delta: 3, frase: ' O resultado era negativo e a dívida pesava: a cobrança teve base nos números.' };
  return { delta: 0, frase: ' As contas estavam no meio do caminho: ninguém achou o voto errado.' };
}
