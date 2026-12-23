/**
 * VIDA 66 · O INQUILINO. Antes, "alugar" punha alguém sem rosto no imóvel. Agora há dois ou três interessados por ano, cada
 * um com renda, risco, valor, prazo e reajuste; o contrato vence e se renova conversando. Quem prefere não escolher segue
 * com o aluguel de sempre (`executarImovel 'alugar'`), e os imóveis já alugados não mudam.
 */
import type { Imovel, Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { rngDe } from '../../rng';
import { anoDe } from '../../tempo';
import { escrever } from '../../nucleo';
import { dinheiro as fmt } from '../../texto';
import { sortearNome } from '../../dados/nomes';
import { nivelDeOferta } from '../../dados/lugares';
import { paisDaCidade } from '../../dados/lugares';
import { aluguelDeMercado, aluguelLiquido } from '../../sistemas/imoveis';
import { lancar } from '../../sistemas/extrato';
import { ESPERAS58 } from '../../sistemas/ganchos58';
import { contrato66, GANCHOS66, type Inquilino66, type Renovar66 } from './regras66';

export type Candidato66 = Pick<Inquilino66, 'nome' | 'genero' | 'quem' | 'renda' | 'risco' | 'bruto' | 'sobreMercado' | 'reajuste' | 'prazo'> & { id: string; liquido: number };

const R10 = (x: number) => Math.round(x / 10) * 10;
const comImobiliaria = (b: Imovel) => (b.administracao ?? 'imobiliaria') === 'imobiliaria';
/** A imobiliária confere os papéis e segura a maior parte do calote. */
export const riscoReal66 = (b: Imovel, risco: number) => risco * (comImobiliaria(b) ? 0.25 : 1);
export const nomeDoReajuste66 = (r: Inquilino66['reajuste']) => r === 'inflacao' ? 'sobe com a inflação' : r === 'mercado' ? 'acompanha o preço do bairro' : 'sem reajuste (a inflação come um pouco por ano)';
const daCasa = (b: Imovel) => /^(casa|kitnet)/.test(b.nome) ? `da ${b.nome}` : `do ${b.nome}`;

const PERFIS: { id: string; quem: [string, string][]; fator: [number, number]; renda: [number, number]; risco: number; prazo: number; reajuste: Inquilino66['reajuste'] }[] = [
  { id: 'a', quem: [['servidor público, mora só', 'servidora pública, mora só'], ['professor, com a família', 'professora, com a família'], ['aposentado, com a esposa', 'aposentada, com o marido']], fator: [0.9, 0.96], renda: [4, 5.5], risco: 0.03, prazo: 36, reajuste: 'inflacao' },
  { id: 'b', quem: [['vendedor, com um filho', 'vendedora, com um filho'], ['enfermeiro, divide com um irmão', 'enfermeira, divide com uma irmã'], ['técnico de manutenção, recém-casado', 'técnica de manutenção, recém-casada']], fator: [0.98, 1.04], renda: [2.9, 3.6], risco: 0.08, prazo: 24, reajuste: 'mercado' },
  { id: 'c', quem: [['trabalha por conta, sem renda fixa', 'trabalha por conta, sem renda fixa'], ['abriu um comércio há pouco', 'abriu um comércio há pouco'], ['recém-chegado à cidade, em contrato de experiência', 'recém-chegada à cidade, em contrato de experiência']], fator: [1.08, 1.16], renda: [2, 2.5], risco: 0.18, prazo: 12, reajuste: 'nenhum' }
];

/** Os interessados deste ano: sempre os mesmos até o ano virar. */
export function candidatos66(v: Vida, b: Imovel): Candidato66[] {
  if (b.rural || b.alugadoPor || v.moradia.imovelId === b.id) return [];
  const r = rngDe(v.id, 'inquilino66', b.id, anoDe(v.t));
  const mercado = aluguelDeMercado(v, b);
  const quais = nivelDeOferta(b.municipioId) >= 2 || r.chance(0.35) ? PERFIS : PERFIS.filter((_, k) => k !== r.int(0, 2));
  return quais.map(p => {
    const genero = r.chance(0.5) ? 'feminino' as const : 'masculino' as const;
    const fator = p.fator[0] + r.next() * (p.fator[1] - p.fator[0]);
    const bruto = Math.max(10, R10(mercado * fator));
    return {
      id: p.id, genero, nome: sortearNome(r, genero, anoDe(v.t) - r.int(26, 60), paisDaCidade(b.municipioId)), quem: r.pick(p.quem)[genero === 'feminino' ? 1 : 0],
      renda: R10(bruto * (p.renda[0] + r.next() * (p.renda[1] - p.renda[0]))), risco: p.risco, bruto, sobreMercado: fator, reajuste: p.reajuste, prazo: p.prazo, liquido: aluguelLiquido(b, bruto)
    };
  });
}

export function dispInquilino66(v: Vida, b: Imovel | undefined, qual: string): Veredito {
  if (!b) return bloqueio('impossivel', 'Imóvel não encontrado.');
  if (b.alugadoPor) return bloqueio('incompativel', 'Já está alugado.');
  if (b.bloqueio) return bloqueio('impossivel', 'O imóvel está bloqueado pela Justiça.');
  return candidatos66(v, b).some(c => c.id === qual) ? PERMITIDO : bloqueio('impossivel', 'Esse interessado não está mais à procura.');
}
export function fazerInquilino66(v: Vida, b: Imovel, qual: string): string {
  const { id: _id, liquido, ...c } = candidatos66(v, b).find(x => x.id === qual)!;
  b.inquilino66 = { ...c, t: v.t, ate: v.t + c.prazo };
  b.alugadoPor = liquido;
  b.vago66 = undefined;
  b.calote = undefined;
  (b.historia ??= []).push({ t: v.t, texto: `Alugado para ${c.nome} por ${fmt(c.bruto)} por mês, contrato de ${c.prazo} meses.` });
  escrever(v, { texto: `Alugou ${/^(casa|kitnet)/.test(b.nome) ? 'a' : 'o'} ${b.nome} para ${c.nome}, por ${fmt(c.bruto)} por mês.`, relevancia: 'cotidiano', tema: 'dinheiro', escolha: true });
  return `${c.nome} assinou por ${c.prazo} meses. Entram ${fmt(liquido)} por mês${comImobiliaria(b) ? ', já sem a taxa da imobiliária' : ''}; o contrato ${nomeDoReajuste66(c.reajuste)}.`;
}

/* ------------------------------------------------------------------ a renovação */

export interface OpcaoRenovar66 { como: Renovar66; bruto: number; aceita: number }
export function opcoesDeRenovar66(v: Vida, b: Imovel): OpcaoRenovar66[] {
  const c = contrato66(b);
  if (!c || c.vencido === undefined) return [];
  const mercado = R10(aluguelDeMercado(v, b)), alto = R10(Math.max(mercado, c.bruto) * 1.1);
  const chance = (novo: number) => Math.min(0.97, Math.max(0.15, 0.97 - Math.max(0, novo / c.bruto - 1) * 2 - Math.max(0, novo / mercado - 1) * 2.5));
  return [
    { como: 'manter', bruto: c.bruto, aceita: 1 },
    ...(Math.abs(mercado - c.bruto) >= 20 ? [{ como: 'mercado' as const, bruto: mercado, aceita: chance(mercado) }] : []),
    { como: 'aumentar', bruto: alto, aceita: chance(alto) },
    { como: 'encerrar', bruto: 0, aceita: 1 }
  ];
}
export function dispRenovar66(v: Vida, b: Imovel | undefined, como: Renovar66): Veredito {
  const c = b && contrato66(b);
  if (!b || !c || c.vencido === undefined) return bloqueio('incompativel', 'O contrato não está em renovação.');
  if (b.calote) return bloqueio('requisito', 'Primeiro, o aluguel atrasado.');
  return opcoesDeRenovar66(v, b).some(o => o.como === como) ? PERMITIDO : bloqueio('impossivel', 'Essa proposta não existe.');
}
function esvaziar(v: Vida, b: Imovel): void { b.alugadoPor = undefined; b.inquilino66 = undefined; b.calote = undefined; b.vago66 = v.t; }
export function fazerRenovar66(v: Vida, b: Imovel, como: Renovar66): string {
  const c = contrato66(b)!, o = opcoesDeRenovar66(v, b).find(x => x.como === como)!;
  const nome = c.nome;
  if (como === 'encerrar') { esvaziar(v, b); (b.historia ??= []).push({ t: v.t, texto: `${nome} entregou as chaves no fim do contrato.` }); return `O contrato terminou e ${nome} entregou as chaves. O imóvel está vazio: já dá para escolher outra pessoa.`; }
  if (!rngDe(v.id, 'renovar66', b.id, v.t).chance(o.aceita)) {
    esvaziar(v, b);
    (b.historia ??= []).push({ t: v.t, texto: `${nome} não aceitou ${fmt(o.bruto)} e saiu.` });
    escrever(v, { texto: `${nome} não aceitou pagar ${fmt(o.bruto)} e devolveu as chaves ${daCasa(b)}.`, relevancia: 'cotidiano', tema: 'dinheiro', tom: 'ruim' });
    return `${nome} fez as contas e não ficou. O imóvel está vazio.`;
  }
  c.bruto = o.bruto; c.sobreMercado = o.bruto / Math.max(1, aluguelDeMercado(v, b));
  c.t = v.t; c.ate = v.t + c.prazo; c.vencido = undefined; c.renovacoes = (c.renovacoes ?? 0) + 1;
  b.alugadoPor = aluguelLiquido(b, c.bruto);
  (b.historia ??= []).push({ t: v.t, texto: `Contrato renovado com ${nome}: ${fmt(c.bruto)} por mês, mais ${c.prazo} meses.` });
  return `${nome} renovou por mais ${c.prazo} meses, a ${fmt(c.bruto)} por mês.`;
}

/* ------------------------------------------------------------------ o ano */

function anoDoInquilino66(v: Vida, b: Imovel, inflacao: number): void {
  const c = contrato66(b)!;
  const r = rngDe(v.id, 'ano_inquilino66', b.id, v.t);
  if (b.calote) return;
  // O dinheiro do jogo é o de hoje: o que sobe com a inflação fica igual; o que não sobe perde um pouco.
  if (c.reajuste === 'mercado') c.bruto = R10(aluguelDeMercado(v, b) * c.sobreMercado);
  else if (c.reajuste === 'nenhum') c.bruto = R10(c.bruto / (1 + inflacao));
  b.alugadoPor = aluguelLiquido(b, c.bruto);
  if (r.chance(riscoReal66(b, c.risco))) { b.calote = 1; return; }
  if (c.vencido === undefined && v.t < c.ate && r.chance(0.04)) {
    const multa = Math.round(c.bruto * 2);
    v.financas.conta += multa;
    lancar(v, 'Multa do inquilino que saiu antes', 'renda', multa);
    escrever(v, { texto: `${c.nome} saiu ${daCasa(b)} antes do fim do contrato e pagou ${fmt(multa)} de multa. O imóvel está vazio.`, relevancia: 'cotidiano', tema: 'dinheiro' });
    esvaziar(v, b);
    return;
  }
  if (c.vencido !== undefined) {
    // Um ano sem resposta: o contrato segue como estava, por mais um ano.
    if (v.t - c.vencido >= 12) { c.vencido = undefined; c.ate = v.t + 12; }
  } else if (v.t >= c.ate) c.vencido = v.t;
}
GANCHOS66.inquilino = anoDoInquilino66;

const ONDE = 'Dinheiro e lugares › Patrimônio › Imóveis';
const imoveis = (v: Vida) => v.financas.bens.filter((b): b is Imovel => b.tipo === 'imovel');
ESPERAS58.push(v => { const b = imoveis(v).find(x => contrato66(x)?.vencido !== undefined && !x.calote); return b ? { id: `contrato66:${b.id}:${b.inquilino66!.vencido}`, titulo: `O contrato de ${b.inquilino66!.nome} venceu`, onde: ONDE } : undefined; });
ESPERAS58.push(v => { const b = imoveis(v).find(x => x.vago66 !== undefined && v.t - x.vago66 < 12 && !x.alugadoPor && x.id !== v.moradia.imovelId); return b ? { id: `vago66:${b.id}:${b.vago66}`, titulo: `Há gente querendo alugar ${/^(casa|kitnet)/.test(b.nome) ? 'a' : 'o'} ${b.nome}`, onde: ONDE } : undefined; });
