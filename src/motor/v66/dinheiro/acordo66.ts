/**
 * VIDA 66 · O ACORDO DA DÍVIDA CARA. Antes, "renegociar" era um botão só: 48 parcelas, sem dizer o total. Agora são três
 * caminhos, com a conta inteira antes da escolha:
 *
 *   À VISTA   desconto maior quanto mais velha a cobrança; paga e acabou
 *   CURTO     12 parcelas, um pouco de desconto, juro menor
 *   LONGO     48 parcelas, sem desconto (o acordo de sempre)
 *
 * Três parcelas sem pagar quebram o acordo: o desconto cai, o que falta volta para a cobrança e o nome suja de novo
 * (`sistemas/obrigacoes`). Os descontos e juros são estimativa do jogo.
 */
import type { Divida, Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { escrever } from '../../nucleo';
import { dinheiro as fmt } from '../../texto';
import { pagar, parcelaPrice, rendaPropriaMensal, vereditoDePagar } from '../../sistemas/dinheiro';
import type { ModoAcordo66 } from './regras66';

export const dividasCaras66 = (v: Vida): Divida[] => v.financas.dividas.filter(d => d.tipo === 'cartao' && d.saldo > 0);
const recente = (v: Vida) => v.fatos['ultimo_acordo'] !== undefined && v.t - v.fatos['ultimo_acordo'] < 24;

export interface OpcaoAcordo66 { modo: ModoAcordo66; devido: number; desconto: number; paga: number; parcela: number; meses: number; total: number }

/** O desconto à vista: 5% com o nome limpo; com o nome sujo, 25% e mais 7 pontos por ano de cobrança, até 55%. */
export function descontoAVista66(v: Vida): number {
  if (recente(v)) return 0;
  if (!v.financas.negativado) return 0.05;
  return Math.min(0.55, 0.25 + 0.07 * Math.max(0, (v.t - (v.fatos['negativado_desde'] ?? v.t)) / 12));
}

export function opcoesDoAcordo66(v: Vida): OpcaoAcordo66[] {
  const devido = Math.round(dividasCaras66(v).reduce((s, d) => s + d.saldo, 0));
  if (!devido) return [];
  const dv = descontoAVista66(v);
  const faz = (modo: ModoAcordo66, desconto: number, juros: number, meses: number): OpcaoAcordo66 => {
    const paga = Math.round(devido * (1 - desconto));
    const parcela = meses ? Math.round(parcelaPrice(paga, juros, meses)) : 0;
    return { modo, devido, desconto, paga, parcela, meses, total: meses ? parcela * meses : paga };
  };
  return [faz('vista', dv, 0, 0), faz('curto', dv * 0.4, 0.015, 12), faz('longo', 0, 0.022, 48)];
}

export function dispAcordo66(v: Vida, modo: ModoAcordo66): Veredito {
  const o = opcoesDoAcordo66(v).find(x => x.modo === modo);
  if (!o) return bloqueio('incompativel', 'Não há dívida cara para acertar.');
  if (modo === 'vista') return vereditoDePagar(v, o.paga, 'À vista sai por');
  if (recente(v)) return bloqueio('incompativel', 'Já houve um acordo há menos de dois anos: agora, só à vista.');
  const renda = rendaPropriaMensal(v);
  if (renda <= 0) return bloqueio('requisito', 'Sem renda, o banco não parcela.');
  if (o.parcela > renda * 0.35) return bloqueio('requisito', `A parcela passa de 35% da sua renda (${fmt(Math.round(renda * 0.35))}). O banco não fecha acordo que vai quebrar.`);
  return PERMITIDO;
}

export function fazerAcordo66(v: Vida, modo: ModoAcordo66): string {
  const f = v.financas;
  const o = opcoesDoAcordo66(v).find(x => x.modo === modo)!;
  const sujo = f.negativado;
  const caras = dividasCaras66(v);
  f.dividas = f.dividas.filter(d => !caras.includes(d));
  f.negativado = false;
  delete v.fatos['negativado_desde'];
  const vezes = (v.fatos['acordos'] = (v.fatos['acordos'] ?? 0) + 1);
  if (modo === 'vista') {
    pagar(v, o.paga);
    escrever(v, { texto: `Pagou à vista ${fmt(o.paga)} de uma dívida de ${fmt(o.devido)}${sujo ? ' e limpou o nome' : ''}.`, relevancia: vezes === 1 ? 'biografia' : 'cotidiano', tema: 'dinheiro', tom: 'bom', escolha: true });
    return `Dívida quitada por ${fmt(o.paga)}${o.desconto ? `: ${fmt(o.devido - o.paga)} a menos do que se cobrava` : ''}.${sujo ? ' O nome está limpo.' : ''}`;
  }
  v.fatos['ultimo_acordo'] = v.t;
  f.dividas.push({
    id: `d${v.seq++}`, tipo: 'acordo', saldo: o.paga, jurosMes: modo === 'curto' ? 0.015 : 0.022, parcela: o.parcela, descricao: modo === 'curto' ? 'Acordo curto (12 parcelas)' : 'Acordo longo (48 parcelas)',
    tInicio: v.t, prazo: o.meses, atraso: 0, acordo66: { modo, perdoado: o.devido - o.paga, total: o.total }
  });
  escrever(v, { texto: `${vezes === 1 ? 'Fechou um acordo' : 'Fechou mais um acordo'} para uma dívida de ${fmt(o.devido)}: ${o.meses} parcelas de ${fmt(o.parcela)}.`, relevancia: vezes === 1 ? 'biografia' : 'cotidiano', tema: 'dinheiro', escolha: true });
  return `Acordo fechado: ${o.meses} parcelas de ${fmt(o.parcela)}, ${fmt(o.total)} no total.${sujo ? ' O nome sai do cadastro agora; três parcelas sem pagar, e ele volta.' : ''}`;
}
