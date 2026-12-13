/**
 * VIDA 53 · A GARAGEM COMO UM TODO. Antes, cada veículo pedia o seu clique na oficina, um de cada vez, e não havia
 * como cuidar da frota inteira. Agora:
 *
 *   CONSERTAR TODOS   o que está pendente na garagem, numa conta só (o total dito antes)
 *   REVISAR TODOS     a revisão do ano de cada um que pode fazer
 *   O PLANO           uma mensalidade: a revisão do ano de todos, automática; peças pequenas cobertas; quebra menos
 *   O MECÂNICO        para quem tem frota (três ou mais, ou avião, barco, superesportivo): salário fixo; revisa tudo,
 *                     resolve o pequeno e o médio na hora, segura o desgaste
 *   A GARANTIA        a de fábrica (novo, três anos) paga o conserto do que não é desgaste; a estendida, mais dois anos
 *
 * Um seguro de carro de verdade cobre batida e roubo, não quebra mecânica: por isso a garantia, e não o seguro.
 */
import type { Veiculo, Vida } from '../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { vereditoDePagar } from '../sistemas/dinheiro';
import { dinheiro as fmt } from '../texto';
import { rngDe } from '../rng';
import { sortearNome } from '../dados/nomes';
import { paisDaVida } from '../mundo/vida';
import { anoDe } from '../tempo';
import {
  cabeMecanico53, custoDoMecanico53, custoDoPlano53, custoRevisao, disponibilidadeVeiculo, emGarantia53, executarVeiculo,
  precoGarantiaEstendida53, textoVeiculo, veiculos, veiculosAtivos53
} from '../sistemas/veiculos';

export type OpGaragem53 =
  | { o: 'garagem53'; acao: 'consertar_todos' | 'revisar_todos' | 'plano' | 'cancelar_plano' | 'mecanico' | 'dispensar_mecanico' }
  | { o: 'garagem53'; acao: 'garantia'; bemId: string };

/** O que entra no "consertar todos": o que tem conserto pendente e está com você. */
const paraConsertar = (v: Vida) => veiculos(v).filter(b => b.problema && !b.local);
const paraRevisar = (v: Vida) => veiculos(v).filter(b => disponibilidadeVeiculo(v, b, 'revisao').ok);

export const custoConsertarTodos53 = (v: Vida) => paraConsertar(v).reduce((s, b) => s + (b.problema?.custo ?? 0), 0);
export const custoRevisarTodos53 = (v: Vida) => paraRevisar(v).reduce((s, b) => s + custoRevisao(v, b), 0);

export interface LeituraGaragem53 {
  consertar: { n: number; custo: number };
  revisar: { n: number; custo: number };
  plano: { ativo: boolean; mensal: number };
  mecanico: { ativo: boolean; cabe: boolean; mensal: number; nome?: string };
  garantias: { id: string; nome: string; tipo: 'fabrica' | 'estendida' | undefined; ate?: number; preco?: number }[];
}

export function leituraGaragem53(v: Vida): LeituraGaragem53 {
  const g = v.financas.garagem53;
  return {
    consertar: { n: paraConsertar(v).length, custo: custoConsertarTodos53(v) },
    revisar: { n: paraRevisar(v).length, custo: custoRevisarTodos53(v) },
    plano: { ativo: g?.plano !== undefined, mensal: custoDoPlano53(v) },
    mecanico: { ativo: g?.mecanico !== undefined, cabe: cabeMecanico53(v), mensal: custoDoMecanico53(v), nome: g?.nomeMecanico },
    garantias: veiculosAtivos53(v).map(b => ({ id: b.id, nome: textoVeiculo(b), tipo: emGarantia53(v, b), ate: b.garantiaAte, preco: podeEstender(v, b) ? precoGarantiaEstendida53(v, b) : undefined }))
  };
}

const podeEstender = (v: Vida, b: Veiculo) => emGarantia53(v, b) === 'fabrica' && b.garantiaAte === undefined;

export function disponibilidadeGaragem53(v: Vida, op: OpGaragem53): Veredito {
  const g = v.financas.garagem53;
  switch (op.acao) {
    case 'consertar_todos': {
      const n = paraConsertar(v).length;
      if (n < 1) return bloqueio('incompativel', 'Nada para consertar.');
      return vereditoDePagar(v, custoConsertarTodos53(v), 'Consertar tudo custa');
    }
    case 'revisar_todos': {
      if (!paraRevisar(v).length) return bloqueio('incompativel', 'Nenhum veículo pode fazer revisão agora (já fizeram este ano, ou estão parados ou na oficina).');
      return vereditoDePagar(v, custoRevisarTodos53(v), 'As revisões custam');
    }
    case 'plano':
      if (g?.mecanico !== undefined) return bloqueio('incompativel', 'O mecânico da casa já faz isso.');
      if (g?.plano !== undefined) return bloqueio('incompativel', 'O plano já está ativo.');
      if (!veiculosAtivos53(v).length) return bloqueio('requisito', 'Sem veículo rodando, não há o que manter.');
      return PERMITIDO;
    case 'cancelar_plano': return g?.plano !== undefined ? PERMITIDO : bloqueio('incompativel', 'Não há plano ativo.');
    case 'mecanico':
      if (g?.mecanico !== undefined) return bloqueio('incompativel', 'Já há um mecânico da casa.');
      if (!cabeMecanico53(v)) return bloqueio('requisito', 'Um mecânico só seu faz sentido com uma frota: três veículos ou mais (ou um avião, um barco, um superesportivo).');
      return PERMITIDO;
    case 'dispensar_mecanico': return g?.mecanico !== undefined ? PERMITIDO : bloqueio('incompativel', 'Não há mecânico da casa.');
    case 'garantia': {
      const b = veiculos(v).find(x => x.id === op.bemId);
      if (!b) return bloqueio('impossivel', 'Veículo não encontrado.');
      if (!podeEstender(v, b)) return bloqueio('requisito', 'A garantia estendida só se compra enquanto vale a de fábrica (novo, até três anos).');
      return vereditoDePagar(v, precoGarantiaEstendida53(v, b), 'A garantia estendida custa');
    }
  }
}

export function fazerGaragem53(v: Vida, op: OpGaragem53): string {
  const g = (v.financas.garagem53 ??= {});
  switch (op.acao) {
    case 'consertar_todos': {
      const xs = paraConsertar(v);
      const total = custoConsertarTodos53(v);
      for (const b of xs) executarVeiculo(v, b, 'consertar');
      return xs.length === 1 ? `Consertado: ${textoVeiculo(xs[0])}, ${fmt(total)}.` : `Os ${xs.length} veículos saíram da oficina: ${fmt(total)} no total.`;
    }
    case 'revisar_todos': {
      const xs = paraRevisar(v);
      const total = custoRevisarTodos53(v);
      for (const b of xs) executarVeiculo(v, b, 'revisao');
      return xs.length === 1 ? `Revisão feita: ${textoVeiculo(xs[0])}, ${fmt(total)}.` : `Revisão do ano em ${xs.length} veículos: ${fmt(total)}. Menos chance de surpresa.`;
    }
    case 'plano':
      g.plano = v.t;
      return `Plano de manutenção contratado: ${fmt(custoDoPlano53(v))} por mês. A revisão do ano de cada veículo é automática, as peças pequenas estão cobertas, e eles quebram menos.`;
    case 'cancelar_plano':
      delete g.plano;
      return 'Plano cancelado. A revisão volta a ser por sua conta, um de cada vez.';
    case 'mecanico': {
      const r = rngDe(v.id, 'mecanico53', v.t);
      const nome = sortearNome(r, r.chance(0.85) ? 'masculino' : 'feminino', anoDe(v.t) - r.int(28, 55), paisDaVida(v));
      g.mecanico = v.t; g.nomeMecanico = nome; delete g.plano;
      return `${nome} agora cuida da sua garagem: ${fmt(custoDoMecanico53(v))} por mês. Revisa tudo, resolve o pequeno e o médio antes de virar grande, e os carros duram mais.`;
    }
    case 'dispensar_mecanico': {
      const nome = g.nomeMecanico;
      delete g.mecanico; delete g.nomeMecanico;
      return `${nome ?? 'O mecânico'} foi dispensado. A garagem volta a ser com você.`;
    }
    case 'garantia': {
      const b = veiculos(v).find(x => x.id === op.bemId)!;
      const preco = precoGarantiaEstendida53(v, b);
      v.financas.conta -= preco;
      b.garantiaAte = b.tCompra + 60;
      (b.historia ??= []).push({ t: v.t, texto: `Garantia estendida até cinco anos de uso (${fmt(preco)}).` });
      return `Garantia estendida para ${textoVeiculo(b)}: mais dois anos (${fmt(preco)}).`;
    }
  }
}

registrarExtra38(['garagem53'], disponibilidadeGaragem53 as never, fazerGaragem53 as never);
