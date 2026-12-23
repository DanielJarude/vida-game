/**
 * VIDA 66 · A FROTA. O caminhão (ou o ônibus) entra na transportadora (ou na empresa de ônibus) e roda com motorista
 * contratado: a capacidade, a conta e o risco de quebra aparecem no painel do negócio.
 *
 * O veículo NÃO vira dinheiro nem muda de dono: continua em `estrada57.veiculos`, marcado como "na frota". Por isso conta
 * uma vez só no patrimônio, e volta para você quando o negócio fecha ou é vendido. O motorista é da equipe do negócio (o
 * salário já está na folha); o que o veículo rende entra na conta do ano (`contaDoAno`, pelo gancho).
 */
import type { Funcionario, Negocio, Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { clamp, criarRng, rngDe } from '../../rng';
import { anoDe } from '../../tempo';
import { escrever } from '../../nucleo';
import { dinheiro as fmt } from '../../texto';
import { paisDaVida } from '../../mundo/vida';
import { converterEntrePaises } from '../../mundo/moeda';
import { CATEGORIA57, diesel57, modeloPesado57 } from '../../dados57/pesados57';
import { chanceDeQuebra57, custoDaRevisao57, estrada57De, idadeDoPesado57, pesados57, temCat57, type Pesado57 } from '../../v57/estrada/estrada57';
import { cabeNoCaixaEBolso, contratarFuncionario, dedicacaoDe, em, EQUIPE_MAXIMA, negocioAberto, pagarPeloCaixa, salarioDaFuncao, tamanhoDaEquipe, tipoDoNegocio } from '../../sistemas/negocio';
import { GANCHOS66, naFrota66 } from './regras66';

const R100 = (x: number) => Math.round(x / 100) * 100;
/** O que a empresa carrega: carga na transportadora, gente na empresa de ônibus. */
export const usoDaFrota66 = (n: Negocio | undefined): 'carga' | 'gente' | undefined => n?.tipo === 'transportadora' ? 'carga' : n?.tipo === 'empresa_onibus' ? 'gente' : undefined;
export const frotaDe66 = (v: Vida): Pesado57[] => pesados57(v).filter(p => naFrota66(v, p));
/** Os seus veículos que cabem na empresa e ainda estão fora dela. */
export const foraDaFrota66 = (v: Vida): Pesado57[] => { const uso = usoDaFrota66(negocioAberto(v)); return uso ? pesados57(v).filter(p => !naFrota66(v, p) && modeloPesado57(p.modelo).uso === uso) : []; };

const EU = 'eu';
export const motoristaDe66 = (v: Vida, n: Negocio, p: Pesado57): string | undefined => {
  const m = p.frota66?.motorista;
  if (m === EU) return podeDirigir(v, n, p) ? 'você' : undefined;
  return m && (n.equipe ?? []).some(f => f.pessoaId === m) && v.pessoas[m]?.vivo ? v.pessoas[m].nome : undefined;
};
const podeDirigir = (v: Vida, n: Negocio, p: Pesado57) => dedicacaoDe(n) === 'integral' && !n.passivo && v.trabalho.atual?.ocupacaoId === n.ocupacaoId && temCat57(v, modeloPesado57(p.modelo).cat);
export const roda66 = (v: Vida, n: Negocio, p: Pesado57) => !p.quebrado && !!motoristaDe66(v, n, p);
/** Quanto do ano o veículo roda cheio: depende do movimento do negócio. */
export const ocupacao66 = (n: Negocio) => clamp(0.4 + n.clientela / 100 * 0.55, 0.4, 0.95);

export interface ContaDaFrota66 { bruto: number; diesel: number; estrada: number; manutencao: number; sobra: number; km: number; ocupacao: number }
/** A conta de um veículo num ano, com contrato fixo (onze meses, carga na ida e na volta) e a ocupação de hoje. */
export function contaDoVeiculo66(v: Vida, n: Negocio, p: Pesado57): ContaDaFrota66 {
  const m = modeloPesado57(p.modelo), k = converterEntrePaises(1, 'BR', paisDaVida(v)), oc = ocupacao66(n), km = Math.round(55000 * oc);
  const bruto = R100(km * m.tarifaKm * 1.25 * k), diesel = R100(km / m.kmLitro * diesel57(anoDe(v.t)) * k), estrada = R100((km * m.pedagioKm + 29000 * oc) * k);
  const manutencao = R100(custoDaRevisao57(v, p) * Math.max(1, km / 40000) + km * m.pneuKm * k);
  return { bruto, diesel, estrada, manutencao, sobra: bruto - diesel - estrada - manutencao, km, ocupacao: oc };
}
/** O motorista custa isto por ano (salário, 13º, férias e encargos): entra na folha do negócio. */
export const custoDoMotorista66 = (v: Vida, n: Negocio) => R100(salarioDaFuncao(v, tipoDoNegocio(n)!) * 13.33 * 1.3);
/** A chance de quebrar num ano de empresa: a mesma conta da estrada, com a revisão em dia (a empresa faz). */
export const chanceNaFrota66 = (v: Vida, p: Pesado57) => clamp(0.05 + (100 - p.motor) / 100 * 0.35 + idadeDoPesado57(v, p) * 0.008, 0.05, 0.6);

const ehMotorista = (f: Funcionario) => /motorista/.test(f.funcao);
const ocupados = (v: Vida) => new Set(frotaDe66(v).map(p => p.frota66!.motorista));
export const motoristaLivre66 = (v: Vida, n: Negocio): Funcionario | undefined => { const oc = ocupados(v); return (n.equipe ?? []).find(f => ehMotorista(f) && !oc.has(f.pessoaId)); };

export type ComoFrota66 = 'por' | 'tirar' | 'motorista' | 'dirigir' | 'sem_motorista' | 'consertar';
export function dispFrota66(v: Vida, id: string, como: ComoFrota66): Veredito {
  const n = negocioAberto(v), p = pesados57(v).find(x => x.id === id), uso = usoDaFrota66(n);
  if (!p) return bloqueio('impossivel', 'Esse veículo não é seu.');
  if (!n || !uso) return bloqueio('impossivel', 'Pede uma transportadora ou uma empresa de ônibus aberta.');
  const m = modeloPesado57(p.modelo), dentro = naFrota66(v, p);
  if (v.justica?.prisao) return bloqueio('impossivel', 'Não enquanto cumpre pena.');
  if (como === 'por') {
    if (dentro) return bloqueio('incompativel', 'Já está na frota.');
    if (m.uso !== uso) return bloqueio('impossivel', uso === 'carga' ? 'A transportadora leva carga, não gente.' : 'A empresa de ônibus leva gente, não carga.');
    if (n.ficouEm) return bloqueio('requisito', 'O negócio ficou em outra cidade.');
    if (estrada57De(v)?.caso?.frete?.veiculoId === p.id) return bloqueio('requisito', 'Há um frete em andamento com ele.');
    return PERMITIDO;
  }
  if (!dentro) return bloqueio('incompativel', 'Não está na frota.');
  if (como === 'consertar') return !p.quebrado ? bloqueio('incompativel', 'Não há nada quebrado.') : cabeNoCaixaEBolso(v, n, p.quebrado.custo) ? PERMITIDO : bloqueio('requisito', `O conserto custa ${fmt(p.quebrado.custo)}, mais do que há no caixa e com você.`);
  if (como === 'motorista') {
    if (motoristaDe66(v, n, p)) return bloqueio('incompativel', 'Já tem quem dirija.');
    if (motoristaLivre66(v, n)) return PERMITIDO;
    const max = EQUIPE_MAXIMA[n.porte ?? 1];
    return tamanhoDaEquipe(n) >= max ? bloqueio('requisito', `A equipe está completa (${max}): ampliar o negócio abre vaga.`) : PERMITIDO;
  }
  if (como === 'dirigir') {
    if (motoristaDe66(v, n, p)) return bloqueio('incompativel', 'Já tem quem dirija.');
    if (!temCat57(v, m.cat)) return bloqueio('requisito', `Dirigir ${m.artigo} ${m.nome} pede a ${CATEGORIA57[m.cat].nome}.`);
    if (!podeDirigir(v, n, p)) return bloqueio('requisito', 'Só para quem se dedica ao negócio por inteiro.');
    if (frotaDe66(v).some(x => x !== p && x.frota66!.motorista === EU)) return bloqueio('requisito', 'Você já dirige outro da frota.');
    return PERMITIDO;
  }
  if (como === 'sem_motorista') return p.frota66!.motorista ? PERMITIDO : bloqueio('incompativel', 'Já está sem motorista.');
  return PERMITIDO;
}

export function fazerFrota66(v: Vida, id: string, como: ComoFrota66): string {
  const n = negocioAberto(v)!, p = pesados57(v).find(x => x.id === id)!, m = modeloPesado57(p.modelo), O = m.artigo === 'a' ? 'A' : 'O';
  switch (como) {
    case 'por': {
      p.frota66 = { negocio: n.tInicio, t: v.t };
      const livre = motoristaLivre66(v, n);
      if (livre) p.frota66.motorista = livre.pessoaId;
      escrever(v, { texto: `${O} ${m.nome} entrou para a frota ${em(n.nome).replace(/^n/, 'd')}.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
      return `${O} ${m.nome} agora é da frota. ${livre ? `${v.pessoas[livre.pessoaId].nome}, da equipe, vai dirigir.` : 'Falta quem dirija: sem motorista, fica no pátio.'}`;
    }
    case 'tirar': p.frota66 = undefined; return `${O} ${m.nome} saiu da frota e voltou para o seu pátio. A equipe continua a mesma.`;
    case 'sem_motorista': p.frota66!.motorista = undefined; return `${O} ${m.nome} ficou sem motorista: não roda, e a equipe continua na folha.`;
    case 'dirigir': p.frota66!.motorista = EU; v.mente.estresse = clamp(v.mente.estresse + 4); return `Quem vai ao volante é você. Não há salário a pagar, e a semana fica mais pesada.`;
    case 'consertar': { const custo = p.quebrado!.custo; pagarPeloCaixa(v, n, custo); p.quebrado = undefined; p.motor = clamp(p.motor + 8); return `${O} ${m.nome} voltou a rodar. ${fmt(custo)} de conserto, pagos pelo caixa do negócio.`; }
    case 'motorista': {
      const livre = motoristaLivre66(v, n);
      const f = livre ?? contratarFuncionario(v, criarRng(Math.floor(rngDe(v.id, 'motorista66', p.id, v.t).next() * 2 ** 31)), 'experiente', undefined, 0);
      if (!f) return 'Ninguém apareceu para a vaga.';
      p.frota66!.motorista = f.pessoaId;
      const nome = v.pessoas[f.pessoaId].nome;
      return livre ? `${nome}, da equipe, passou a dirigir ${m.artigo} ${m.nome}.` : `${nome} assumiu ${m.artigo} ${m.nome}, por ${fmt(f.salario)} por mês. O salário entra na folha do negócio.`;
    }
  }
}

/* ------------------------------------------------------------------ o ano */

GANCHOS66.frota = (v, n) => {
  let faturamento = 0, custo = 0;
  if (usoDaFrota66(n)) for (const p of frotaDe66(v)) if (roda66(v, n, p)) { const k = contaDoVeiculo66(v, n, p); faturamento += k.bruto; custo += k.bruto - k.sobra; }
  return { faturamento, custo };
};

/** Depois do ano do negócio: a quilometragem, a manutenção e a quebra (que desfaz metade do que o veículo deixou). */
export function anoDaFrota66(v: Vida): void {
  const n = negocioAberto(v);
  for (const p of pesados57(v)) {
    if (!p.frota66) continue;
    if (!n || !naFrota66(v, p)) { p.frota66 = undefined; continue; }
    if (p.frota66.motorista && p.frota66.motorista !== EU && !motoristaDe66(v, n, p)) p.frota66.motorista = motoristaLivre66(v, n)?.pessoaId;
    if (!roda66(v, n, p) || v.t - p.frota66.t < 6) continue;
    const m = modeloPesado57(p.modelo), k = contaDoVeiculo66(v, n, p), chance = chanceNaFrota66(v, p);
    p.km += k.km; p.kmRevisao = p.km; p.tRevisao = v.t; p.pneus = Math.max(p.pneus, 70); p.motor = clamp(p.motor - k.km / 9000);
    const quebrou = rngDe(v.id, 'frota66', p.id, v.t).chance(chance);
    let deixou = k.sobra;
    if (quebrou) {
      const perdeu = Math.min(Math.max(0, R100(k.sobra * 0.5)), Math.max(0, n.caixa ?? 0));
      n.caixa = (n.caixa ?? 0) - perdeu;
      deixou -= perdeu;
      p.motor = clamp(p.motor - 10);
      p.quebrado = { custo: R100(custoDaRevisao57(v, p) * (1.5 + (100 - p.motor) / 40)) };
      escrever(v, { texto: `${m.artigo === 'a' ? 'A' : 'O'} ${m.nome} da frota ${em(n.nome).replace(/^n/, 'd')} quebrou na estrada. O conserto custa ${fmt(p.quebrado.custo)}, e ${m.uso === 'carga' ? 'a carga atrasada' : 'a viagem perdida'} tirou ${fmt(perdeu)} do caixa.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim' });
    }
    p.frota66.ultimo = { ano: anoDe(v.t), quebrou, deixou };
  }
}
export { chanceDeQuebra57 };
