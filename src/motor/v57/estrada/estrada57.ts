/**
 * VIDA 57 · fase 6: O ANO DE ESTRADA. O caminhão e o ônibus deixam de ser só um emprego: dá para ter o veículo, tirar a
 * habilitação certa (C, D, E), escolher o frete do ano com a conta dita antes (diesel, pedágio, comida, o que sobra),
 * cuidar do veículo (revisão, pneus) e pagar o preço de não cuidar (a quebra custa o frete).
 *
 * O dinheiro é o de sempre: o frete entra na conta, o conserto sai dela, o financiamento é uma dívida comum, e o veículo
 * conta no patrimônio pelo mesmo valor por que se vende (`PESADOS_DO_PATRIMONIO` em `sistemas/dinheiro`).
 *
 * Quem tem emprego de motorista de caminhão por conta própria deixa de receber, nos meses de frete, o que ganharia
 * rodando para os outros: a conta do frete mostra essa linha, para o dinheiro não contar duas vezes.
 */
import { regrasDaVida } from '../../mundo/regras';
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro as fmt } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { paisDaVida } from '../../mundo/vida';
import { converterEntrePaises } from '../../mundo/moeda';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { disponivel, pagar, parcelaPrice, vereditoDePagar, PESADOS_DO_PATRIMONIO } from '../../sistemas/dinheiro';
import { registrarExtra38 } from '../../sistemas/extras38';
import { lancar } from '../../sistemas/extrato';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { CATEGORIA_DA_VAGA58, ESPERAS58 } from '../../sistemas/ganchos58';
import { CARGAS57, CATEGORIA57, LICENCA57, PESADOS57, REGRAS_BR57, ROTAS57, SERVICOS57, diesel57, modeloPesado57, type Carroceria57, type Cat57, type ModeloPesado57 } from '../../dados57/pesados57';
import type { OpEstrada57 } from '../ops57';
import { naFrota66 } from '../../v66/dinheiro/regras66';
import { CASOS_ESTRADA57, type CasoEstrada57, type CtxCaso57, type Mao57 } from './casosEstrada57';

/**
 * VIDA 66: a tabela dos veículos está em reais do Brasil; quem vive fora lê (e paga) na moeda de lá. Sem isto, o caminhão
 * de R$ 700 mil virava 700 mil dólares ao mudar de país.
 */
const cambio57 = (v: Vida) => converterEntrePaises(1, 'BR', paisDaVida(v));

export interface Pesado57 {
  id: string;
  modelo: Carroceria57;
  anoFab: number;
  tCompra: number;
  /** Quilômetros rodados, desde novo. */
  km: number;
  /** 0..100: o que resta dos pneus e do motor. */
  pneus: number;
  motor: number;
  /** A última revisão: em que quilometragem e em que mês. */
  kmRevisao: number;
  tRevisao: number;
  /** Parado no acostamento ou na oficina até pagar o conserto. */
  quebrado?: { custo: number };
  /** VIDA 66: na frota do seu negócio (continua seu; não pega frete por fora). */
  frota66?: import('../../v66/dinheiro/regras66').NaFrota66;
}
export interface Frete57 { id: string; veiculoId: string; carga: string; rota: string; meses: number; km: number; bruto: number; diesel: number; pedagio: number; comida: number; deixa: number }
export interface Estrada57 {
  veiculos: Pesado57[];
  ano: number;
  /** Meses do ano já ocupados com frete. */
  meses: number;
  /** As rotas do ano (o mapa): o que se levou, por onde, e se chegou. */
  rotas: { carga: string; rota: string; ok: boolean }[];
  livro: { ano: number; fretes: number; km: number; liquido: number; quebras: number }[];
  /** O caso à espera de resposta (com o frete que ele interrompeu, quando há). */
  caso?: { id: string; frete?: Frete57 };
  /** A conta do ano em curso. */
  parcial: { fretes: number; km: number; liquido: number; quebras: number };
  n: number;
}
export type { OpEstrada57 } from '../ops57';

export const estrada57De = (v: Vida): Estrada57 | undefined => v.estrada57;
function estado(v: Vida): Estrada57 {
  const e = v;
  if (!e.estrada57) e.estrada57 = { veiculos: [], ano: anoDe(v.t), meses: 0, rotas: [], livro: [], parcial: { fretes: 0, km: 0, liquido: 0, quebras: 0 }, n: 0 };
  return e.estrada57;
}
const R10 = (x: number) => Math.round(x / 10) * 10;
const br = (v: Vida) => paisDaVida(v) === 'BR';

/* ------------------------------------------------------------------ a habilitação */

export const temCat57 = (v: Vida, c: Cat57) => v.trabalho.licencas.includes(LICENCA57[c]);
/** Há quantos meses a pessoa tem a carteira comum (quem a tirou antes desta versão conta desde os dezoito anos). */
export function mesesDeCarteira57(v: Vida): number {
  if (!v.trabalho.licencas.includes('cnh')) return 0;
  const t = v.fatos['cnh57_t'] ?? Math.min(v.t, v.eu.tNasc + 18 * 12);
  return Math.max(0, v.t - t);
}
export const custoDaCat57 = (v: Vida, c: Cat57) => R10((CATEGORIA57[c].custo + (br(v) && anoDe(v.t) >= REGRAS_BR57.toxicologico ? 180 : 0)) * cambio57(v));
/** De cada dez que fazem a prova, quantos passam (depende da cabeça de quem faz). */
export const chanceDaCat57 = (v: Vida) => clamp(0.65 + (v.mente.cognicao - 50) / 200 - (v.mente.estresse > 65 ? 0.08 : 0), 0.4, 0.9);

/** O que falta para cada categoria, no formato do portão (fase 2): o que se tem e o que se pede, em número. */
export function faltasDaCat57(v: Vida, c: Cat57): { o: string; tem?: number | string; precisa?: number | string; como?: string }[] {
  const k = CATEGORIA57[c], out: { o: string; tem?: number | string; precisa?: number | string; como?: string }[] = [];
  if (!v.trabalho.licencas.includes('cnh')) out.push({ o: 'Carteira de motorista comum', como: v.era && !regrasDaVida(v).direcao.autoescolaObrigatoria ? 'tira-se com aulas de direção e a prova' : 'tira-se na autoescola' });
  if (idade(v) < k.idade) out.push({ o: 'Idade', tem: idade(v), precisa: k.idade });
  const m = mesesDeCarteira57(v);
  // A categoria D aceita um ano na C no lugar dos dois anos de carteira (CTB, art. 145).
  const tNaC = v.fatos['cnh57_c_t'];
  const pelaC = k.ouMesesNaC !== undefined && temCat57(v, 'C') && tNaC !== undefined && v.t - tNaC >= k.ouMesesNaC;
  if (v.trabalho.licencas.includes('cnh') && m < k.mesesDeCarteira && !pelaC) out.push({ o: 'Meses de carteira', tem: m, precisa: k.mesesDeCarteira, como: k.ouMesesNaC ? `conta sozinho, com o tempo (ou ${k.ouMesesNaC} meses na categoria C)` : 'conta sozinho, com o tempo' });
  if (k.requer) {
    const tC = v.fatos[`cnh57_${k.requer.toLowerCase()}_t`];
    if (!temCat57(v, k.requer)) out.push({ o: `A ${CATEGORIA57[k.requer].nome}`, como: 'tira-se antes desta' });
    else if (tC !== undefined && v.t - tC < (k.mesesNaAnterior ?? 0)) out.push({ o: `Meses na ${CATEGORIA57[k.requer].nome}`, tem: v.t - tC, precisa: k.mesesNaAnterior });
  }
  return out;
}

/* ------------------------------------------------------------------ o veículo */

export const pesados57 = (v: Vida) => estrada57De(v)?.veiculos ?? [];
export const idadeDoPesado57 = (v: Vida, p: Pesado57) => Math.max(0, anoDe(v.t) - p.anoFab);
/** A revisão vence com 40 mil quilômetros ou com 14 meses, o que vier antes. */
export const revisaoVencida57 = (v: Vida, p: Pesado57) => p.km - p.kmRevisao > 40000 || v.t - p.tRevisao > 14;
/** O que o veículo vale hoje: é por quanto se vende e é o que conta no patrimônio. */
export function valorDoPesado57(v: Vida, p: Pesado57): number {
  const m = modeloPesado57(p.modelo);
  const tempo = Math.max(0.1, Math.pow(0.88, idadeDoPesado57(v, p)));
  const uso = 1 - Math.min(0.25, p.km / 2400000);
  const saude = 0.55 + 0.45 * (p.motor / 100);
  return Math.round(Math.max(4000, m.preco * tempo * uso * saude * (p.quebrado ? 0.7 : 1)) * cambio57(v) / 100) * 100;
}
/** O veículo de `idade` anos à venda: o preço, e o estado em que vem. */
export function ofertaDeCompra57(v: Vida, modelo: Carroceria57, anos: 0 | 6 | 14): { preco: number; km: number; motor: number; pneus: number; entrada: number; parcela: number } {
  const m = modeloPesado57(modelo);
  const km = anos * 70000, motor = anos === 0 ? 100 : anos === 6 ? 78 : 55, pneus = anos === 0 ? 100 : 60;
  const fake: Pesado57 = { id: '', modelo, anoFab: anoDe(v.t) - anos, tCompra: v.t, km, pneus, motor, kmRevisao: km, tRevisao: v.t };
  const preco = anos === 0 ? Math.round(m.preco * cambio57(v) / 100) * 100 : Math.round(valorDoPesado57(v, fake) * 1.06 / 100) * 100;
  const entrada = Math.round(preco * 0.25 / 100) * 100;
  return { preco, km, motor, pneus, entrada, parcela: R10(parcelaPrice(preco - entrada, 0.014, 48)) };
}
/** VIDA 66: o que ainda se deve do financiamento deste veículo. Sai da venda antes de qualquer dinheiro cair na conta. */
export const dividaDoPesado57 = (v: Vida, p: Pesado57) => v.financas.dividas.find(d => d.id === `fin_${p.id}` && d.saldo > 0);
export const custoDosPneus57 = (v: Vida, p: Pesado57) => R10(modeloPesado57(p.modelo).pneus * cambio57(v));
export const custoDaRevisao57 = (v: Vida, p: Pesado57) => R10(modeloPesado57(p.modelo).revisao * cambio57(v) * (1 + idadeDoPesado57(v, p) * 0.03));
/** De cada dez fretes como este, quantos acabam em quebra: sobe com revisão vencida, motor cansado, pneu no fim e idade. */
export function chanceDeQuebra57(v: Vida, p: Pesado57, meses = 3): number {
  const base = 0.03 + (revisaoVencida57(v, p) ? 0.15 : 0) + ((100 - p.motor) / 100) * 0.25 + (p.pneus < 20 ? 0.15 : 0) + idadeDoPesado57(v, p) * 0.004;
  return clamp(base * Math.sqrt(meses / 3), 0.02, 0.8);
}

/* ------------------------------------------------------------------ o frete */

const naEstrada = (v: Vida) => { const e = v.trabalho.atual; const o = e && ocupacaoOuNula(e.ocupacaoId); return !!o && o.trilha === 'estrada'; };
const autonomoDaEstrada = (v: Vida) => naEstrada(v) && v.trabalho.atual!.contrato === 'autonomo';
export const integralFora = (v: Vida) => { const e = v.trabalho.atual; const o = e && ocupacaoOuNula(e.ocupacaoId); return !!o && o.trilha !== 'estrada' && o.carga === 'integral'; };

/** Os fretes à escolha neste ano para um veículo: três, um de cada distância, com a conta inteira. Sempre os mesmos enquanto o ano não vira. */
export function fretesDoAno57(v: Vida, p: Pesado57): Frete57[] {
  const m = modeloPesado57(p.modelo), ano = anoDe(v.t), noBr = br(v), k57 = cambio57(v);
  const lista = (m.uso === 'carga' ? CARGAS57 : SERVICOS57).filter(c => (!c.so || c.so.includes(m.id)) && (c.desde ?? 0) <= ano);
  return ROTAS57.map((rota, k) => {
    const r = rngDe(v.id, 'frete57', ano, p.id, k);
    const carga = lista[r.int(0, lista.length - 1)];
    // O mercado do ano: dez por cento para cima ou para baixo. Com o piso do frete (Brasil, de 2018 em diante), não cai abaixo da tabela.
    let mercado = 0.9 + r.next() * 0.2;
    if (noBr && ano >= REGRAS_BR57.pisoDoFrete && m.uso === 'carga') mercado = Math.max(1, mercado);
    const km = rota.kmMes * rota.meses;
    const bruto = R10(km * m.tarifaKm * carga.fator * mercado * k57);
    const dieselV = R10(km / m.kmLitro * diesel57(ano) * k57);
    const pedagio = noBr && ano >= REGRAS_BR57.valePedagio && m.uso === 'carga' ? 0 : R10(km * m.pedagioKm * k57);
    const comida = R10(rota.meses * 24 * (rota.id === 'regiao' ? 60 : rota.id === 'estado' ? 110 : 130) * k57);
    const deixa = autonomoDaEstrada(v) ? R10(v.trabalho.atual!.salario * rota.meses) : 0;
    return { id: `${p.id}:${ano}:${k}`, veiculoId: p.id, carga: carga.id, rota: rota.id, meses: rota.meses, km, bruto, diesel: dieselV, pedagio, comida, deixa };
  });
}
export const sobraDoFrete57 = (f: Frete57) => f.bruto - f.diesel - f.pedagio - f.comida - f.deixa;
export const nomeDaCarga57 = (id: string) => [...CARGAS57, ...SERVICOS57].find(c => c.id === id)?.nome ?? id;
export const nomeDaRota57 = (id: string) => ROTAS57.find(r => r.id === id)?.nome ?? id;
/** O gasto de pneu do frete, em pontos (o jogo de pneus dura o que o preço dele dividido pelo custo por quilômetro dá). */
export const pneuDoFrete57 = (m: ModeloPesado57, km: number) => Math.round(km / (m.pneus / m.pneuKm) * 100);

function acharFrete(v: Vida, id: string): { p: Pesado57; f: Frete57 } | undefined {
  for (const p of pesados57(v)) { const f = fretesDoAno57(v, p).find(x => x.id === id); if (f) return { p, f }; }
  return undefined;
}

/* ------------------------------------------------------------------ os casos */

// VIDA 58 · fase 3: todo dinheiro da estrada tem nome no extrato do ano (antes, o frete, o conserto e a venda do
// caminhão mexiam na conta sem linha: a conta "saltava" e o fechamento do ano não sabia dizer por quê).
const sai58 = (v: Vida, valor: number, rotulo: string) => { const n = Math.round(valor); if (n <= 0) return; pagar(v, n); lancar(v, rotulo, 'despesa', -n); };
const entra58 = (v: Vida, valor: number, rotulo: string, tipo: 'renda' | 'acontecimento' | 'escolha' = 'renda') => { const n = Math.round(valor); if (!n) return; if (n < 0) { sai58(v, -n, rotulo); return; } v.financas.conta += n; lancar(v, rotulo, tipo, n); };

const ctxDoCaso = (v: Vida, f?: Frete57, p?: Pesado57): CtxCaso57 => {
  const m = p ? modeloPesado57(p.modelo) : undefined;
  return { ano: anoDe(v.t), br: br(v), bruto: f?.bruto ?? 0, salario: v.trabalho.atual?.salario ?? 0, revisao: R10((m?.revisao ?? 3000) * cambio57(v)), pneus: R10((m?.pneus ?? 12000) * cambio57(v)), carga: f?.carga, uso: m?.uso };
};
const cabe = (k: CasoEstrada57, c: CtxCaso57) => (k.desde ?? 0) <= c.ano && (k.ate ?? 9999) >= c.ano && (!k.br || c.br) && (!k.cargas || (!!c.carga && k.cargas.includes(c.carga)));
export const casoAberto57 = (v: Vida): { caso: CasoEstrada57; ctx: CtxCaso57 } | undefined => {
  const x = estrada57De(v);
  const k = x?.caso && CASOS_ESTRADA57.find(c => c.id === x.caso!.id);
  if (!x?.caso || !k) return undefined;
  const p = x.caso.frete ? x.veiculos.find(q => q.id === x.caso!.frete!.veiculoId) : undefined;
  return { caso: k, ctx: ctxDoCaso(v, x.caso.frete, p) };
};

/** Fecha o frete: paga o que sobra (com o ajuste do caso), gasta o veículo, anota a rota. */
function fecharFrete(v: Vida, x: Estrada57, p: Pesado57 | undefined, f: Frete57, ajuste: number): number {
  const paga = Math.round(f.bruto * (1 + ajuste)) - f.diesel - f.pedagio - f.comida - f.deixa;
  entra58(v, paga, `${p && modeloPesado57(p.modelo).uso !== 'carga' ? 'Viagem' : 'Frete'}: ${nomeDaCarga57(f.carga).toLowerCase()}, ${nomeDaRota57(f.rota)}`);
  x.parcial.fretes++; x.parcial.km += f.km; x.parcial.liquido += paga;
  x.rotas.push({ carga: f.carga, rota: f.rota, ok: ajuste > -0.99 });
  if (p) gastar(v, p, f.km);
  return paga;
}
function gastar(v: Vida, p: Pesado57, km: number): void {
  const m = modeloPesado57(p.modelo), vencida = revisaoVencida57(v, p);
  p.km += km;
  p.pneus = clamp(p.pneus - pneuDoFrete57(m, km));
  p.motor = clamp(p.motor - (km / 9000) * (vencida ? 2 : 1));
}

/* ------------------------------------------------------------------ pode? */

export function dispEstrada57(v: Vida, o: OpEstrada57): Veredito {
  if (v.justica?.prisao) return bloqueio('impossivel', 'Não enquanto cumpre pena.');
  const x = estrada57De(v), ano = anoDe(v.t);
  if (o.acao === 'tirar') {
    if (temCat57(v, o.cat)) return bloqueio('incompativel', `Você já tem a ${CATEGORIA57[o.cat].nome}.`);
    const f = faltasDaCat57(v, o.cat);
    if (f.length) return bloqueio('requisito', f.map(q => `${q.o}${q.tem !== undefined ? `: ${q.tem} de ${q.precisa}` : ''}`).join('; ') + '.');
    return vereditoDePagar(v, custoDaCat57(v, o.cat), 'O curso e a prova custam');
  }
  if (o.acao === 'comprar') {
    const m = modeloPesado57(o.modelo);
    if (ano - o.idade < m.desde) return bloqueio('impossivel', `${m.artigo === 'a' ? 'A' : 'O'} ${m.nome} ${o.idade ? `de ${o.idade} anos ` : ''}só existe à venda a partir de ${m.desde + o.idade}.`);
    if (idade(v) < 18) return bloqueio('requisito', 'A partir dos 18.');
    // VIDA 66: dá para ter por gosto (eram três, o que uma pessoa toca sozinha; quem limita o trabalho são os doze meses do ano).
    if (pesados57(v).length >= 8) return bloqueio('requisito', 'O pátio cabe oito veículos grandes. Venda um para abrir lugar.');
    const of = ofertaDeCompra57(v, o.modelo, o.idade);
    if (o.financiar && v.financas.negativado) return bloqueio('requisito', 'Com o nome sujo, nenhum banco financia.');
    return vereditoDePagar(v, o.financiar ? of.entrada : of.preco, o.financiar ? 'A entrada custa' : 'Custa');
  }
  if (o.acao === 'caso') {
    const k = casoAberto57(v);
    return k && k.caso.o.some(s => s.id === o.saida) ? PERMITIDO : bloqueio('impossivel', 'Não há nada à espera de resposta.');
  }
  if (o.acao === 'frete') {
    const a = acharFrete(v, o.id);
    if (!a || !x) return bloqueio('impossivel', 'Esse frete não está mais à escolha.');
    const m = modeloPesado57(a.p.modelo);
    if (x.caso) return bloqueio('requisito', 'Há um caso da estrada à espera de resposta.');
    if (naFrota66(v, a.p)) return bloqueio('requisito', 'Está na frota do seu negócio: tire da frota para pegar frete por fora.');
    if (a.p.quebrado) return bloqueio('requisito', `${m.artigo === 'a' ? 'A' : 'O'} ${m.nome} está parad${m.artigo} à espera do conserto.`);
    if (!temCat57(v, m.cat)) return bloqueio('requisito', `Dirigir ${m.artigo} ${m.nome} pede a ${CATEGORIA57[m.cat].nome}.`);
    if (integralFora(v)) return bloqueio('requisito', 'O frete pede a estrada: com emprego de tempo integral em outra coisa, não dá.');
    if (x.meses + a.f.meses > 12) return bloqueio('requisito', `O ano tem doze meses: ${x.meses} já foram na estrada, e este frete pede ${a.f.meses}.`);
    return PERMITIDO;
  }
  const p = x?.veiculos.find(q => q.id === o.id);
  if (!p) return bloqueio('impossivel', 'Esse veículo não é seu.');
  const m = modeloPesado57(p.modelo);
  if (o.acao === 'vender' || o.acao === 'transportadora') {
    if (naFrota66(v, p)) return bloqueio('requisito', 'Está na frota do seu negócio: tire da frota antes.');
    if (x!.caso?.frete?.veiculoId === p.id) return bloqueio('requisito', `Há um frete em andamento com el${m.artigo === 'a' ? 'a' : 'e'}.`);
    const deve = dividaDoPesado57(v, p)?.saldo ?? 0, vale = valorDoPesado57(v, p);
    if (deve > vale + disponivel(v)) return bloqueio('requisito', `O que vale (${fmt(vale)}) não cobre o que falta do financiamento (${fmt(deve)}).`);
    if (o.acao === 'vender') return PERMITIDO;
  }
  if (o.acao === 'consertar') return p.quebrado ? vereditoDePagar(v, p.quebrado.custo, 'O conserto custa') : bloqueio('incompativel', 'Não há nada quebrado.');
  if (p.quebrado) return bloqueio('requisito', 'Primeiro, o conserto.');
  if (o.acao === 'revisar') return vereditoDePagar(v, custoDaRevisao57(v, p), 'A revisão custa');
  if (o.acao === 'pneus') return p.pneus >= 90 ? bloqueio('incompativel', 'Os pneus estão novos.') : vereditoDePagar(v, custoDosPneus57(v, p), 'O jogo de pneus custa');
  if (o.acao === 'transportadora') {
    if (v.caminhos.negocio && v.caminhos.negocio.estado !== 'fechado') return bloqueio('requisito', 'Você já tem um negócio aberto.');
    return PERMITIDO;
  }
  return bloqueio('impossivel', 'Isso não existe.');
}

/* ------------------------------------------------------------------ fazer */

/** Quem vende o veículo financiado quita o banco com o dinheiro da venda (antes, a dívida ficava e o dinheiro também). */
function quitarPesado(v: Vida, p: Pesado57, m: ModeloPesado57): number {
  const d = dividaDoPesado57(v, p);
  if (!d) return 0;
  const saldo = Math.round(d.saldo);
  v.financas.dividas = v.financas.dividas.filter(x => x !== d);
  sai58(v, saldo, `Financiamento d${m.artigo} ${m.nome} quitado`);
  return saldo;
}

export function fazerEstrada57(v: Vida, o: OpEstrada57): string {
  const x = estado(v), ano = anoDe(v.t);
  if (o.acao === 'tirar') {
    const k = CATEGORIA57[o.cat];
    sai58(v, custoDaCat57(v, o.cat), `Habilitação: ${k.nome}`);
    const r = rngDe(v.id, 'cat57', o.cat, v.t, x.n++);
    if (!r.chance(chanceDaCat57(v))) return `Reprovou na prova prática da ${k.nome}: a baliza com o veículo grande não perdoa. A taxa foi paga; dá para tentar de novo.`;
    v.trabalho.licencas.push(LICENCA57[o.cat]);
    v.fatos[`cnh57_${o.cat.toLowerCase()}_t`] = v.t;
    escrever(v, { texto: `Tirou a ${k.nome} da habilitação: agora pode dirigir ${k.serve}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    return `Aprovado. A ${k.nome} vale para ${k.serve}.`;
  }
  if (o.acao === 'comprar') {
    const m = modeloPesado57(o.modelo), of = ofertaDeCompra57(v, o.modelo, o.idade);
    const p: Pesado57 = { id: `pes${v.t}_${x.n++}`, modelo: o.modelo, anoFab: ano - o.idade, tCompra: v.t, km: of.km, pneus: of.pneus, motor: of.motor, kmRevisao: of.km, tRevisao: v.t };
    if (o.financiar) {
      sai58(v, of.entrada, `Entrada d${m.artigo} ${m.nome}`);
      v.financas.dividas.push({ id: `fin_${p.id}`, tipo: 'emprestimo', saldo: of.preco - of.entrada, jurosMes: 0.014, parcela: of.parcela, descricao: `o financiamento d${m.artigo} ${m.nome}`, tInicio: v.t, prazo: 48 });
    } else sai58(v, of.preco, `Compra d${m.artigo} ${m.nome}`);
    x.veiculos.push(p);
    escrever(v, { texto: `Comprou ${m.artigo === 'a' ? 'uma' : 'um'} ${m.nome}${o.idade ? ` de ${o.idade} anos de uso` : ' zero quilômetro'}.`, relevancia: 'biografia', tema: 'dinheiro', tom: 'bom' });
    return `${m.artigo === 'a' ? 'A' : 'O'} ${m.nome} é su${m.artigo === 'a' ? 'a' : 'o'}${o.financiar ? `: ${fmt(of.entrada)} de entrada e 48 parcelas de ${fmt(of.parcela)}` : `, por ${fmt(of.preco)}`}.${temCat57(v, m.cat) ? '' : ` Para dirigir, falta a ${CATEGORIA57[m.cat].nome}.`}`;
  }
  if (o.acao === 'caso') {
    const k = casoAberto57(v)!, s = k.caso.o.find(q => q.id === o.saida)!;
    const f = x.caso!.frete, p = f ? x.veiculos.find(q => q.id === f.veiculoId) : undefined;
    let ajuste = 0;
    const mao: Mao57 = {
      dinheiro: d => { entra58(v, d, `Na estrada: ${k.caso.t.toLowerCase()}`, 'acontecimento'); x.parcial.liquido += Math.round(d); },
      frete: fr => { ajuste += fr; },
      estresse: d => { v.mente.estresse = clamp(v.mente.estresse + d); },
      feliz: d => { v.mente.felicidade = clamp(v.mente.felicidade + d); },
      saude: d => { v.corpo.saude = clamp(v.corpo.saude + d); },
      desempenho: d => { if (v.trabalho.atual) v.trabalho.atual.desempenho = clamp(v.trabalho.atual.desempenho + d); },
      motor: d => { if (p) p.motor = clamp(p.motor + d); },
      pneus: d => { if (p) p.pneus = clamp(p.pneus + d); },
      quebrar: custo => { if (p) { p.quebrado = { custo: R10(custo) }; x.parcial.quebras++; } }
    };
    const texto = s.fazer(mao, k.ctx, rngDe(v.id, 'caso57', k.caso.id, v.t, x.n++));
    x.caso = undefined;
    if (!f) return texto;
    const paga = fecharFrete(v, x, p, f, Math.max(-1, ajuste));
    return `${texto} ${ajuste <= -0.99 ? `O frete não foi pago: as despesas da viagem (${fmt(-paga)}) ficaram com você.` : `O frete fechou em ${fmt(paga)} depois das despesas.`}`;
  }
  if (o.acao === 'frete') {
    const { p, f } = acharFrete(v, o.id)!;
    const m = modeloPesado57(p.modelo);
    const r = rngDe(v.id, 'frete57_ida', v.t, x.n++);
    x.meses += f.meses;
    v.mente.estresse = clamp(v.mente.estresse + f.meses * 1.5);
    if (r.chance(chanceDeQuebra57(v, p, f.meses))) {
      // A quebra custa o frete: nada entra, metade do diesel e da comida já foi gasta, e o veículo fica parado.
      const gasto = R10((f.diesel + f.comida) * 0.5);
      sai58(v, gasto, 'Frete perdido na quebra (diesel e comida)');
      gastar(v, p, f.km * 0.5);
      p.motor = clamp(p.motor - 12);
      p.quebrado = { custo: R10(m.revisao * cambio57(v) * (1.5 + (100 - p.motor) / 40)) };
      x.parcial.quebras++; x.parcial.liquido -= gasto; x.parcial.km += f.km * 0.5;
      x.rotas.push({ carga: f.carga, rota: f.rota, ok: false });
      return `${m.artigo === 'a' ? 'A' : 'O'} ${m.nome} quebrou no meio do caminho${revisaoVencida57(v, p) ? ', com a revisão vencida' : ''}. O frete foi para outro, e ${fmt(gasto)} de diesel e de comida já estavam gastos. O conserto custa ${fmt(p.quebrado.custo)}.`;
    }
    const c = ctxDoCaso(v, f, p);
    const cabem = CASOS_ESTRADA57.filter(k => k.para === m.uso && cabe(k, c));
    if (cabem.length && r.chance(0.55)) {
      const k = r.pick(cabem);
      x.caso = { id: k.id, frete: f };
      return `No meio do frete: ${k.t.toLowerCase()}. A viagem espera a sua decisão.`;
    }
    const paga = fecharFrete(v, x, p, f, 0);
    return `Frete entregue: ${nomeDaCarga57(f.carga)}, ${nomeDaRota57(f.rota)}. Sobrou ${fmt(paga)}, como estava na conta.`;
  }
  const p = x.veiculos.find(q => q.id === o.id)!, m = modeloPesado57(p.modelo);
  const O = m.artigo === 'a' ? 'A' : 'O';
  if (o.acao === 'vender') {
    const valor = valorDoPesado57(v, p);
    entra58(v, valor, `Venda d${m.artigo} ${m.nome}`, 'escolha');
    x.veiculos = x.veiculos.filter(q => q !== p);
    const quitou = quitarPesado(v, p, m);
    return `Vendeu ${m.artigo} ${m.nome} por ${fmt(valor)}.${quitou ? ` ${fmt(quitou)} quitaram o financiamento.` : ''}`;
  }
  if (o.acao === 'consertar') { sai58(v, p.quebrado!.custo, `Conserto d${m.artigo} ${m.nome}`); p.quebrado = undefined; p.motor = clamp(p.motor + 8); return `${O} ${m.nome} voltou a rodar.`; }
  if (o.acao === 'revisar') { sai58(v, custoDaRevisao57(v, p), `Revisão d${m.artigo} ${m.nome}`); p.kmRevisao = p.km; p.tRevisao = v.t; p.motor = clamp(p.motor + 6); return `Revisão feita: óleo, filtros, freios e o que mais estava no limite. A próxima vence em 40 mil quilômetros ou em 14 meses.`; }
  if (o.acao === 'pneus') { sai58(v, custoDosPneus57(v, p), `Pneus d${m.artigo} ${m.nome}`); p.pneus = 100; return `Jogo de pneus novo n${m.artigo} ${m.nome}.`; }
  // A transportadora (ou a empresa de ônibus) aberta com o veículo: ele entra como capital, pelo que vale.
  const valor = valorDoPesado57(v, p);
  entra58(v, valor, `${O} ${m.nome}, como capital do negócio`, 'escolha');
  x.veiculos = x.veiculos.filter(q => q !== p);
  const quitou = quitarPesado(v, p, m);
  return `${O} ${m.nome} entrou como capital, por ${fmt(valor)}${quitou ? `, com ${fmt(quitou)} para quitar o financiamento` : ''}: o dinheiro está na conta para abrir ${m.uso === 'carga' ? 'a transportadora' : 'a empresa de ônibus'} em Negócio próprio.`;
}

/* ------------------------------------------------------------------ o ano */

function anoDaEstrada57(v: Vida, r: Rng): void {
  if (v.trabalho.licencas.includes('cnh') && v.fatos['cnh57_t'] === undefined) v.fatos['cnh57_t'] = Math.min(v.t, Math.max(v.eu.tNasc + 18 * 12, v.t - 12));
  const empregado = naEstrada(v) && v.trabalho.atual!.contrato !== 'autonomo';
  let x = estrada57De(v);
  if (!x && !empregado) return;
  x = estado(v);
  const ano = anoDe(v.t);
  if (x.ano !== ano) {
    if (x.parcial.fretes || x.parcial.quebras) x.livro.push({ ano: x.ano, ...x.parcial });
    if (x.livro.length > 40) x.livro.shift();
    x.ano = ano; x.meses = 0; x.rotas = []; x.parcial = { fretes: 0, km: 0, liquido: 0, quebras: 0 };
    // O licenciamento e o seguro obrigatório de cada veículo: dois por cento do que ele vale, uma vez por ano.
    for (const p of x.veiculos) sai58(v, R10(valorDoPesado57(v, p) * 0.02), `Licenciamento e seguro d${modeloPesado57(p.modelo).artigo} ${modeloPesado57(p.modelo).nome}`);
  }
  // O caso do ano de quem dirige o veículo dos outros.
  if (empregado && !x.caso && r.chance(0.5)) {
    const o = ocupacaoOuNula(v.trabalho.atual!.ocupacaoId);
    const para = o?.id === 'motorista_onibus' ? 'emp_onibus' : 'emp_caminhao';
    const c = ctxDoCaso(v);
    const cabem = CASOS_ESTRADA57.filter(k => k.para === para && cabe(k, c));
    if (cabem.length) x.caso = { id: r.pick(cabem).id };
  }
}

PESADOS_DO_PATRIMONIO.de = v => pesados57(v).map(p => { const m = modeloPesado57(p.modelo); return { id: p.id, nome: `${m.artigo} ${m.nome}`, valor: valorDoPesado57(v, p) }; });
registrarExtra38(['estrada57'], dispEstrada57 as never, fazerEstrada57 as never);
registrarGanchoDoAno39(anoDaEstrada57);
ESPERAS58.push(v => { const k = casoAberto57(v); return k ? { id: `estrada:${k.caso.id}:${estrada57De(v)?.ano ?? ''}`, titulo: k.caso.t, onde: 'Carreira › Trabalho › A estrada' } : undefined; });
// VIDA 58 · item 35: a vaga de motorista de ônibus pede a categoria D (quem tem a E também serve).
CATEGORIA_DA_VAGA58.push((v, id) => id === 'motorista_onibus' ? { nome: CATEGORIA57.D.nome, tem: temCat57(v, 'D') || temCat57(v, 'E') } : undefined);

export { PESADOS57 };
