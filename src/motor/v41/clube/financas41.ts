/**
 * VIDA 41 · AS FINANÇAS DO CLUBE DE VERDADE. Antes, um teto fixo — a folha não podia passar de 70% da receita do último
 * ano — valia em qualquer país e em qualquer época, bloqueava a compra e ignorava o dinheiro que o dono punha: quase
 * nunca dava para contratar. Agora:
 *
 *   O CONTROLE DA ÉPOCA   só existe onde e quando existiu (docs/VIDA41-PESQUISA.md):
 *                         · UEFA, só para o clube que disputa as copas europeias (a elite, até o 6º lugar [A]):
 *                           2011–2022 o equilíbrio (o prejuízo de três anos não passa de um limite, e o aporte do dono
 *                           conta) e, a partir de 2023, o custo do elenco sobre a receita: 90%, 80% (2024) e 70% (2025+);
 *                         · Brasil, Séries A e B, Sistema de Sustentabilidade Financeira da CBF: 2026–2027 só advertência
 *                           (80%), 2028 o teto de 80% punido e, de 2029, 70% na Série A e 80% na B;
 *                         · antes disso e no resto do mundo, nenhum teto: só o caixa, a dívida e os juros.
 *   A PUNIÇÃO, NÃO O BLOQUEIO   passar do teto não impede a compra. No fim do ano o órgão julga: advertência, multa,
 *                         proibição de registrar jogadores na temporada seguinte (a única que impede contratar) e, na
 *                         reincidência, perda de pontos (a força da temporada cai).
 *   O AporTE CONTA        o dinheiro novo do dono entra na receita do controle até 30% dela [A].
 *   OUTRAS FORMAS DE CONTRATAR   a compra parcelada (40% agora, 30% em cada uma das duas temporadas seguintes), o
 *                         jogador livre (sem custo de transferência: só luvas e um salário um pouco maior) e o empréstimo
 *                         de um jovem de outro clube (taxa pequena, 60% do salário, volta no fim da temporada).
 *   A DÍVIDA RENEGOCIADA  no Brasil, a Timemania (Lei 11.345/2006) e o Profut (Lei 13.155/2015, que exige a folha até
 *                         80% da receita, ou o benefício cai); fora, o acordo com os credores. Os juros caem por anos.
 *
 * O custo do elenco, aqui, é a folha do elenco, o técnico e as parcelas de compras do ano [A: a UEFA amortiza o preço pelo
 * contrato; o jogo usa as parcelas]. Sorteios derivados (`rngDe`): o jogo da liga não muda.
 */
import type { Vida } from '../../tipos';
import type { Clube20, Jogador20, Setor20 } from '../../dados20/tipos20';
import { clamp, rngDe } from '../../rng';
import { escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiroDoClube as fmt } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { oClube } from '../../dados/clubes';
import { ligaDe, temporadaCorrente } from '../../sistemas/ligas';
import { GANCHOS_CLUBE41, mediaDoElenco, mercadoDoAno, novoJogador } from '../../v20/clubes/clubes20';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';

export interface Excesso41 { ano: number; razao: number; teto: number; regime: RegimeId41; punicao: string }
export interface Fin41 {
  /** As parcelas das compras (quem, quanto, em que ano vence). */
  parcelas: { quem: string; valor: number; ano: number }[];
  /** O dinheiro novo do dono, por ano. */
  aportes: Record<number, number>;
  /** As vezes em que o clube passou do teto (e a punição). */
  excessos: Excesso41[];
  /** Proibido de registrar jogadores até o fim deste ano. */
  proibidoAte?: number;
  /** A dívida renegociada: os juros e até quando; `profut`: a contrapartida da folha até 80% da receita. */
  reneg?: { nome: string; juros: number; ate: number; profut?: boolean; desde: number };
  /** Os emprestados de outros clubes (voltam no fim da temporada). */
  deFora?: { id: string; nome: string; ate: number }[];
  /** O ano em que as rendas de vários anos já entraram. */
  rendasAno?: number;
  /** O último julgamento (o texto que o painel mostra). */
  julgamento?: { ano: number; texto: string; tom: 'bom' | 'ruim' | 'neutro' };
}

export type RegimeId41 = 'nenhum' | 'uefa_equilibrio' | 'uefa_elenco' | 'cbf_educativo' | 'cbf';
export interface Regime41 { id: RegimeId41; nome: string; teto?: number; punitivo: boolean; texto: string }

/** Os países da UEFA no catálogo do jogo. */
const UEFA = new Set(['GB', 'ES', 'DE', 'IT', 'FR', 'PT', 'NL', 'BE', 'TR', 'GR', 'RU', 'UA', 'PL', 'SE', 'NO', 'DK', 'CH', 'AT', 'HR', 'RS', 'CZ', 'IE', 'SC', 'RO', 'HU']);

const ultima = (c: Clube20) => c.historico[c.historico.length - 1];
const nomeDo = (c: Clube20) => oClube(c.nome).replace(/^./, k => k.toUpperCase());
const garantir = (c: Clube20): Fin41 => (c.fin41 ??= { parcelas: [], aportes: {}, excessos: [] });
const arred = (x: number) => Math.round(x / 1e4) * 1e4;

/** A divisão de agora (4 = elite) e a última colocação — de onde sai se o clube joga as copas europeias. */
function situacao(v: Vida, c: Clube20): { div: number; pos?: number } {
  const h = ultima(c);
  return { div: ligaDe(v, c.pais).div[c.nome] ?? h?.divisao ?? 1, pos: h?.divisao === 4 ? h.posicao : undefined };
}

/** O controle financeiro que vale para este clube neste ano. */
export function regime41(v: Vida, c: Clube20, ano = anoDe(v.t)): Regime41 {
  const { div, pos } = situacao(v, c);
  if (UEFA.has(c.pais)) {
    const copas = div >= 4 && pos !== undefined && pos <= 6;
    if (ano < 2011) return { id: 'nenhum', nome: 'Sem controle financeiro', punitivo: false, texto: `Em ${ano}, a UEFA ainda não controlava as contas dos clubes: só o caixa e a dívida limitam.` };
    if (!copas) return { id: 'nenhum', nome: 'Fora das copas europeias', punitivo: false, texto: 'O controle financeiro da UEFA vale para quem disputa as copas europeias (aqui, a elite até o 6º lugar). Fora delas, só o caixa e a dívida limitam.' };
    if (ano <= 2022) return { id: 'uefa_equilibrio', nome: 'Fair play financeiro da UEFA (equilíbrio)', punitivo: true, texto: 'Desde 2011, quem joga as copas europeias não pode somar prejuízo grande em três anos (o aporte do dono conta como dinheiro novo).' };
    const teto = ano === 2023 ? 0.9 : ano === 2024 ? 0.8 : 0.7;
    return { id: 'uefa_elenco', nome: 'Sustentabilidade financeira da UEFA', teto, punitivo: true, texto: `O custo do elenco (salários, técnico, compras) não pode passar de ${Math.round(teto * 100)}% da receita.` };
  }
  if (c.pais === 'BR' && div >= 3 && ano >= 2026) {
    if (ano <= 2027) return { id: 'cbf_educativo', nome: 'Sustentabilidade Financeira da CBF (fase educativa)', teto: 0.8, punitivo: false, texto: 'Desde 2026, nas Séries A e B, a CBF acompanha o custo do elenco. Até 2027, quem passa de 80% da receita só leva advertência.' };
    const teto = ano === 2028 ? 0.8 : div >= 4 ? 0.7 : 0.8;
    return { id: 'cbf', nome: 'Sustentabilidade Financeira da CBF', teto, punitivo: true, texto: `O custo do elenco não pode passar de ${Math.round(teto * 100)}% da receita${ano >= 2029 ? (div >= 4 ? ' na Série A' : ' na Série B') : ''}. Quem passa é punido: advertência, multa, proibição de registrar jogadores, perda de pontos.` };
  }
  if (c.pais === 'BR') return { id: 'nenhum', nome: 'Sem controle financeiro', punitivo: false, texto: ano < 2026 ? `Em ${ano}, o futebol brasileiro não tinha controle das contas dos clubes: o limite é o caixa e a dívida — e os juros dela.` : 'O controle da CBF vale para as Séries A e B. Aqui, o limite é o caixa e a dívida.' };
  return { id: 'nenhum', nome: 'Sem controle financeiro', punitivo: false, texto: 'Nesta liga, o jogo não aplica controle das contas: o limite é o caixa e a dívida.' };
}

/** O custo do elenco no ano: salários do elenco, o técnico e as parcelas que vencem. */
export function custoDoElenco41(c: Clube20, ano: number, extraSalario = 0): number {
  return c.elenco.reduce((s, j) => s + j.salario, 0) + extraSalario + (c.tecnico31?.salario ?? 0) + (c.fin41?.parcelas ?? []).filter(p => p.ano === ano).reduce((s, p) => s + p.valor, 0);
}
/** A receita que o controle aceita: a da temporada, as vendas do ano e o aporte do dono até 30% dela. */
export function receitaRelevante41(c: Clube20, ano: number): number {
  const rec = ultima(c)?.receita ?? 0;
  const vendas = c.vendas.filter(x => x.ano === ano).reduce((s, x) => s + x.valor, 0);
  const aporte = Math.min((c.fin41?.aportes[ano] ?? 0) + (c.fin41?.aportes[ano - 1] ?? 0), rec * 0.3);
  return rec + vendas + aporte;
}

export interface Leitura41 { regime: Regime41; razao: number; com?: number; folga?: number; proibido: boolean; reneg?: Fin41['reneg']; parcelasDoAno: number; parcelasFuturas: number }
/** O que o painel mostra: a razão de hoje, a razão com um salário a mais, a folga até o teto. */
export function leituraFinanceira41(v: Vida, c: Clube20, extraSalario = 0): Leitura41 {
  const ano = anoDe(v.t);
  const regime = regime41(v, c, ano);
  const rel = receitaRelevante41(c, ano);
  const custo = custoDoElenco41(c, ano);
  const razao = rel > 0 ? custo / rel : 0;
  const com = extraSalario && rel > 0 ? (custo + extraSalario) / rel : undefined;
  const folga = regime.teto && rel > 0 ? Math.max(0, regime.teto * rel - custo) : undefined;
  const ps = c.fin41?.parcelas ?? [];
  return { regime, razao, com, folga, proibido: (c.fin41?.proibidoAte ?? -1) >= ano, reneg: c.fin41?.reneg, parcelasDoAno: ps.filter(p => p.ano <= ano).reduce((s, p) => s + p.valor, 0), parcelasFuturas: ps.filter(p => p.ano > ano).reduce((s, p) => s + p.valor, 0) };
}

/* ------------------------------------------------------------------ as outras formas de contratar */

/** Os jogadores livres do ano (o contrato acabou noutro clube): sem custo de transferência — luvas e salário maior. */
export function livres41(v: Vida): (Jogador20 & { luvas: number; de: string })[] {
  const c = v.clube20;
  if (!c) return [];
  const ano = anoDe(v.t);
  const r = rngDe(v.id, 'clube41_livres', c.nome, ano);
  const media = mediaDoElenco(c);
  const fake: Clube20 = { ...c, seq: 0 };
  const out: (Jogador20 & { luvas: number; de: string })[] = [];
  const posicoes: Setor20[] = ['GOL', 'DEF', 'MEI', 'ATA', r.pick(['DEF', 'MEI', 'ATA'] as Setor20[])];
  posicoes.forEach((p, k) => {
    const idade = 27 + r.int(0, 6);
    const j = novoJogador(v, fake, r, p, media - 2 + r.normal() * 3 + (idade <= 29 ? 1 : 0), idade);
    j.id = `l${ano}_${k}`;
    j.salario = Math.round(j.salario * 1.15 / 1000) * 1000;
    j.contratoAte = ano + (idade >= 31 ? 1 : 2);
    if (c.comprados.includes(j.id)) return;
    out.push({ ...j, luvas: arred(j.salario * 0.5), de: r.pick(['o contrato acabou no clube anterior', 'saiu de um clube do exterior', 'rescindiu com um clube em crise', 'voltou de uma lesão e está sem clube']) });
  });
  return out;
}

/** Quem do mercado aceita vir emprestado: até 24 anos, sem ser a estrela de fora. */
export const emprestaveis41 = (v: Vida) => mercadoDoAno(v).filter(j => anoDe(v.t) - anoDe(j.tNasc) <= 24 && !j.id.endsWith('_estrela'));
export const taxaDeEmprestimo41 = (preco: number) => arred(preco * 0.1);

/* ------------------------------------------------------------------ a dívida renegociada */

export interface Renegociacao41 { nome: string; juros: number; anos: number; texto: string; profut?: boolean; custoReputacao?: number }
/** O que existe para renegociar a dívida neste país e ano. */
export function renegociacaoPossivel41(v: Vida, c: Clube20): Renegociacao41 {
  const ano = anoDe(v.t);
  if (c.pais === 'BR' && ano >= 2015) return { nome: 'o Profut', juros: 0.05, anos: 10, profut: true, texto: 'O Profut (Lei 13.155/2015) parcela as dívidas federais do clube com juros baixos por anos — em troca, a folha não pode passar de 80% da receita. Se passar, o benefício cai.' };
  if (c.pais === 'BR' && ano >= 2006) return { nome: 'a Timemania', juros: 0.06, anos: 8, texto: 'A Timemania (Lei 11.345/2006) é a loteria cujo repasse paga as dívidas federais dos clubes que aderem: os juros caem.' };
  return { nome: 'um acordo com os credores', juros: 0.07, anos: 6, custoReputacao: 3, texto: 'Sentar com bancos e credores, alongar o prazo e baixar os juros: a dívida respira, mas a notícia não é boa para o nome do clube.' };
}

/* ------------------------------------------------------------------ as ações */

export type OpClube41 =
  | { o: 'clube41'; acao: 'livre'; id: string }
  | { o: 'clube41'; acao: 'emprestimo'; id: string }
  | { o: 'clube41'; acao: 'renegociar' };

export function disponibilidadeClube41(v: Vida, op: OpClube41): Veredito {
  const c = v.clube20;
  if (!c) return bloqueio('impossivel', 'Você não comanda um clube.');
  const ano = anoDe(v.t);
  if (c.conflito) return bloqueio('incompativel', 'A federação exige a venda do clube: nada mais está liberado.');
  if (op.acao === 'renegociar') {
    const rec = ultima(c)?.receita ?? 0;
    if (c.fin41?.reneg && c.fin41.reneg.ate >= ano) return bloqueio('incompativel', `A dívida já está renegociada (${c.fin41.reneg.nome}, até ${c.fin41.reneg.ate}).`);
    if (c.fin41?.reneg && ano - c.fin41.reneg.desde < 10) return bloqueio('incompativel', 'Uma renegociação por década: os credores lembram da última.');
    if (c.divida < Math.max(1e6, rec * 0.3)) return bloqueio('requisito', 'A dívida é pequena: não há o que renegociar.');
    return PERMITIDO;
  }
  const regra = GANCHOS_CLUBE41.regra?.(v, c);
  if (regra) return regra;
  if (c.elenco.length >= 30) return bloqueio('incompativel', 'O elenco está cheio (30).');
  if (op.acao === 'livre') {
    const j = livres41(v).find(x => x.id === op.id);
    if (!j) return bloqueio('impossivel', 'Esse jogador já acertou com outro clube.');
    return c.caixa >= j.luvas ? PERMITIDO : bloqueio('requisito', `As luvas são de ${fmt(j.luvas)}; o caixa do clube não tem.`);
  }
  const j = emprestaveis41(v).find(x => x.id === op.id);
  if (!j) return bloqueio('impossivel', 'Esse jogador já não está disponível.');
  const taxa = taxaDeEmprestimo41(j.preco);
  return c.caixa >= taxa ? PERMITIDO : bloqueio('requisito', `A taxa do empréstimo é de ${fmt(taxa)}; o caixa do clube não tem.`);
}

export function fazerClube41(v: Vida, op: OpClube41): string {
  const c = v.clube20!;
  const ano = anoDe(v.t);
  const f = garantir(c);
  if (op.acao === 'renegociar') {
    const r = renegociacaoPossivel41(v, c);
    f.reneg = { nome: r.nome, juros: r.juros, ate: ano + r.anos, profut: r.profut, desde: ano };
    if (r.custoReputacao) c.reputacao = clamp(c.reputacao - r.custoReputacao);
    escrever(v, { texto: `${nomeDo(c)} renegociou a dívida de ${fmt(c.divida)} por ${r.nome}: juros de ${Math.round(r.juros * 100)}% ao ano até ${ano + r.anos}${r.profut ? ', com a folha limitada a 80% da receita' : ''}.`, relevancia: 'biografia', tema: 'dinheiro', escolha: true });
    return `Dívida renegociada (${r.nome}): juros de ${Math.round(r.juros * 100)}% até ${ano + r.anos}.`;
  }
  if (op.acao === 'livre') {
    const j = livres41(v).find(x => x.id === op.id)!;
    c.caixa -= j.luvas;
    const { luvas: _l, de: _d, ...jog } = j; void _l; void _d;
    c.elenco.push(jog); c.comprados.push(j.id);
    (c.chegada31 ??= {})[j.id] = ano;
    escrever(v, { texto: `${nomeDo(c)} contratou ${j.nome} (${j.pos}, ${ano - anoDe(j.tNasc)} anos), que estava livre: sem custo de transferência, ${fmt(j.luvas)} de luvas.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
    return `${j.nome} chegou de graça (luvas de ${fmt(j.luvas)}).`;
  }
  const m = emprestaveis41(v).find(x => x.id === op.id)!;
  const taxa = taxaDeEmprestimo41(m.preco);
  c.caixa -= taxa;
  const { preco: _p, clube: de, ...jog } = m; void _p;
  jog.salario = Math.round(jog.salario * 0.6 / 1000) * 1000;
  c.elenco.push(jog); c.comprados.push(m.id);
  (c.chegada31 ??= {})[jog.id] = ano;
  (f.deFora ??= []).push({ id: jog.id, nome: jog.nome, ate: temporadaCorrente(v) });
  escrever(v, { texto: `${nomeDo(c)} pegou ${jog.nome} (${jog.pos}, ${ano - anoDe(jog.tNasc)} anos) emprestado ${de.startsWith('um ') ? `de ${de}` : `do ${de}`} até o fim da temporada: ${fmt(taxa)} de taxa e 60% do salário.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
  return `${jog.nome} chegou emprestado (taxa de ${fmt(taxa)}).`;
}

/* ------------------------------------------------------------------ o ano: parcelas, empréstimos, o julgamento */

export function anoDoClube41(v: Vida): void {
  const c = v.clube20;
  if (!c || v.morte) return;
  const ano = anoDe(v.t);
  const f = garantir(c);
  // As parcelas que venceram.
  const vencidas = f.parcelas.filter(p => p.ano <= ano);
  if (vencidas.length) {
    const total = vencidas.reduce((s, p) => s + p.valor, 0);
    c.caixa -= total;
    if (c.caixa < 0) { c.divida += -c.caixa; c.caixa = 0; }
    f.parcelas = f.parcelas.filter(p => p.ano > ano);
  }
  // Os emprestados de fora voltam ao clube de origem.
  if (f.deFora?.length) {
    const voltam = f.deFora.filter(x => x.ate < temporadaCorrente(v));
    for (const x of voltam) { const i = c.elenco.findIndex(j => j.id === x.id); if (i >= 0) c.elenco.splice(i, 1); if (c.capitao31 === x.id) c.capitao31 = undefined; }
    if (voltam.length) escrever(v, { texto: `Voltaram aos clubes de origem, no fim do empréstimo: ${voltam.map(x => x.nome).join(', ')}.`, relevancia: 'cotidiano', tema: 'trabalho' });
    f.deFora = f.deFora.filter(x => !voltam.includes(x));
  }
  // A dívida renegociada: vence, ou cai (Profut sem a contrapartida).
  const h = ultima(c);
  if (f.reneg && f.reneg.ate < ano) { escrever(v, { texto: `${nomeDo(c)}: terminou o prazo de ${f.reneg.nome}. A dívida volta aos juros de mercado.`, relevancia: 'cotidiano', tema: 'dinheiro' }); f.reneg = { ...f.reneg, juros: 0.11 }; }
  else if (f.reneg?.profut && h && h.ano === ano - 1 && c.elenco.reduce((s, j) => s + j.salario, 0) > h.receita * 0.8) {
    escrever(v, { texto: `${nomeDo(c)} foi excluído do Profut: a folha passou de 80% da receita. A dívida volta aos juros cheios, com multa.`, relevancia: 'biografia', tema: 'dinheiro', tom: 'ruim' });
    c.divida = arred(c.divida * 1.05); f.reneg = { ...f.reneg, juros: 0.11, ate: ano - 1 };
  }
  // As rendas e os custos que duram anos (o nome do estádio, o sócio-torcedor, a TV, o plano dos credores): uma vez por ano.
  if (f.rendasAno !== ano) {
    f.rendasAno = ano;
    for (const [k, a] of Object.entries(c.arcos41 ?? {})) {
      if (!k.startsWith('renda:')) continue;
      const ate = Number(a.dados?.ate ?? 0), valor = Number(a.dados?.valor ?? 0);
      if (ate < ano) { delete c.arcos41![k]; continue; }
      if (a.ano >= ano) continue;
      c.caixa += valor;
    }
    if (c.caixa < 0) { c.divida += -c.caixa; c.caixa = 0; }
  }
  // O julgamento da temporada que fechou (uma vez por temporada).
  if (!h || f.julgamento?.ano === h.ano) return;
  const reg = regime41(v, c, h.ano);
  const rec = h.receita;
  let passou = false, razao = 0, teto = reg.teto ?? 0;
  if (reg.id === 'uefa_equilibrio') {
    const tres = c.historico.slice(-3);
    const resultado = tres.reduce((s, x) => s + x.receita - x.despesa, 0) + tres.reduce((s, x) => s + (f.aportes[x.ano] ?? 0), 0);
    const media = tres.reduce((s, x) => s + x.receita, 0) / Math.max(1, tres.length);
    const limite = media * 0.15 * tres.length;
    razao = media > 0 ? -resultado / (media * tres.length) : 0; teto = 0.15;
    passou = resultado < -limite;
  } else if (reg.teto !== undefined) {
    const rel = rec + c.vendas.filter(x => x.ano === h.ano).reduce((s, x) => s + x.valor, 0) + Math.min(f.aportes[h.ano] ?? 0, rec * 0.3);
    razao = rel > 0 ? (c.elenco.reduce((s, j) => s + j.salario, 0) + (c.tecnico31?.salario ?? 0)) / rel : 0;
    passou = razao > reg.teto;
  }
  if (reg.id === 'nenhum') { f.julgamento = { ano: h.ano, texto: reg.texto, tom: 'neutro' }; return; }
  if (!passou) { f.julgamento = { ano: h.ano, texto: `${reg.nome}: as contas de ${h.ano} passaram (${reg.id === 'uefa_equilibrio' ? 'o prejuízo de três anos ficou dentro do limite' : `custo do elenco em ${Math.round(razao * 100)}% da receita, o teto é ${Math.round(teto * 100)}%`}).`, tom: 'bom' }; return; }
  const recentes = f.excessos.filter(e => e.ano >= h.ano - 3).length;
  let punicao: string;
  if (!reg.punitivo) punicao = 'advertência (fase educativa: sem multa)';
  else if (recentes === 0) { const multa = reg.id.startsWith('uefa') ? arred(rec * 0.01) : 0; c.caixa -= multa; punicao = multa ? `advertência e multa de ${fmt(multa)}` : 'advertência'; }
  else if (recentes === 1) { const multa = arred(rec * 0.03); c.caixa -= multa; punicao = `multa de ${fmt(multa)}`; }
  else if (recentes === 2) { f.proibidoAte = ano; punicao = `proibição de registrar jogadores até o fim de ${ano}`; }
  else {
    const multa = arred(rec * 0.03); c.caixa -= multa;
    const t = temporadaCorrente(v); if (c.forcaPorAno[t] !== undefined) c.forcaPorAno[t] = Math.round((c.forcaPorAno[t] - 0.3) * 100) / 100;
    c.reputacao = clamp(c.reputacao - 4);
    punicao = `perda de pontos na temporada e multa de ${fmt(multa)}`;
  }
  if (c.caixa < 0) { c.divida += -c.caixa; c.caixa = 0; }
  f.excessos.push({ ano: h.ano, razao: Math.round(razao * 100) / 100, teto, regime: reg.id, punicao });
  if (f.excessos.length > 12) f.excessos.splice(0, f.excessos.length - 12);
  const quanto = reg.id === 'uefa_equilibrio' ? 'o prejuízo de três anos passou do limite' : `o custo do elenco chegou a ${Math.round(razao * 100)}% da receita (teto de ${Math.round(teto * 100)}%)`;
  const texto = `${reg.nome}: em ${h.ano}, ${quanto}. Punição: ${punicao}.`;
  f.julgamento = { ano: h.ano, texto, tom: 'ruim' };
  escrever(v, { texto: `${nomeDo(c)} — ${texto}`, relevancia: recentes >= 2 ? 'biografia' : 'cotidiano', tema: 'dinheiro', tom: 'ruim' });
}

/* ------------------------------------------------------------------ registro */

GANCHOS_CLUBE41.regra = (v, c) => ((c.fin41?.proibidoAte ?? -1) >= anoDe(v.t) ? bloqueio('incompativel', `Punição do controle financeiro: o clube está proibido de registrar jogadores até o fim de ${c.fin41!.proibidoAte}.`) : undefined);
GANCHOS_CLUBE41.teto = (v, c) => { const r = regime41(v, c); return r.punitivo ? r.teto : undefined; };
GANCHOS_CLUBE41.juros = c => (c.fin41?.reneg && c.fin41.reneg.juros < 0.11 ? c.fin41.reneg.juros : 0.11);
GANCHOS_CLUBE41.parcelar = (v, c, preco, quem) => {
  const ano = anoDe(v.t);
  const f = garantir(c);
  const entrada = arred(preco * 0.4), resto = preco - entrada;
  f.parcelas.push({ quem, valor: arred(resto / 2), ano: ano + 1 }, { quem, valor: resto - arred(resto / 2), ano: ano + 2 });
  return entrada;
};
registrarExtra38(['clube41'], disponibilidadeClube41 as never, fazerClube41 as never);
registrarGanchoDoAno39(v => anoDoClube41(v));
