/**
 * VIDA 20 — COMPRAR E ADMINISTRAR UM CLUBE.
 *
 * Todo clube em que a vida pode jogar (o catálogo de cada país carregado: `dados/clubes` e os perfis do mundo) está à
 * venda. O preço sai do que o clube é NESTA vida: a divisão em que está na liga do país (`sistemas/ligas`), o porte
 * (a torcida, as receitas), a forma recente e as dívidas — o comprador assume as dívidas; paga pelo resto.
 *
 * Uma simulação só: o clube comprado disputa a MESMA temporada da liga do país, jogada partida a partida
 * (`jogosDaLiga`); a diferença é que a força dele deixa de ser a do porte e passa a ser a do ELENCO que o dono montou
 * (registrada em `ligas.FORCA_DO_DONO`, por temporada — a temporada jogada não muda depois). Acesso, rebaixamento,
 * título e tabela são os da liga. Os outros clubes não têm elenco nominal: os jogadores do mercado são deste mundo e,
 * comprados, passam a existir num lugar só (o seu clube); vendidos, saem dele. Nenhum atleta em dois clubes.
 *
 * Abstrações de jogo (não são dados reais de nenhum clube): receitas por divisão e porte (ordem de grandeza do futebol
 * brasileiro de 2025–26: a elite fatura de ~R$ 150 mi a mais de R$ 1 bi; a Série B, dezenas de milhões; as de acesso e
 * os estaduais, poucos milhões), folha, valores de jogador e de obra. Ligas de outros países escalam pelo mercado
 * (as grandes ligas europeias faturam várias vezes mais).
 *
 * Conflito de interesses: quem joga ou treina um clube do mesmo país não compra outro (e, se a carreira o levar a um
 * rival do mesmo país, a federação exige a venda). Dono do clube em que joga: o contrato de atleta segue as regras de
 * sempre (nenhuma vaga de titular comprada, nenhum salário escolhido pelo dono).
 */
import { clamp, rngDe, type Rng } from '../../rng';
import type { Vida } from '../../tipos';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiroDoClube as fmt } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { pagar } from '../../sistemas/dinheiro';
import { lancar } from '../../sistemas/extrato';
import { clubePorNome, clubesDoPais, oClube, type Clube } from '../../dados/clubes';
import { existeMunicipio, paisDaCidade } from '../../dados/lugares';
import { paisesVivenciaveis } from '../../mundo/registro';
import { divisaoDoClube, fecharTemporadasAte, FORCA_DO_DONO, formaNaLiga, ligaDe, temporadaCorrente, ultimaTemporadaDoPais } from '../../sistemas/ligas';
import { registrarMotivoDoNome } from '../../sistemas/notoriedade';
import { doClubeParaVida } from '../../mundo/moeda';
import { paisDaVida } from '../../mundo/vida';
import { sortearNome, sortearSobrenome } from '../../dados/nomes';
import type { Clube20, Jogador20, Setor20, TemporadaDoClube20 } from '../../dados20/tipos20';
import type { FaseDeCopa } from '../../tipos';
import { quimicaDoElenco } from './perfil31';
import { CARGOS_CLUBE40, candidatos40, disponibilidadeDiretoria40, efeito40, escolherNoMercado40, executarDiretoria40, folhaDaDiretoria40, leituraDoDiretor40, type Cargo40, type OpDiretoria40 } from '../../v40/diretoria40';
import { anotarCopaNoHistorico, copaContinental, copaNacional, estadualDoAno, mundialDeClubes, nomeDaCompeticao, ufDoClube } from '../../sistemas/competicoes';
import { municipio as municipioDe } from '../../dados/lugares';
import { forcaNaLiga as forcaNaLigaLiga, vagasContinentais } from '../../sistemas/ligas';
import { abrirMesa31, opcaoValida31, responderMesa31, type Ferramentas31 } from './mesa31';
import { normalizarIdentidade33, type Identidade33 } from '../../v33/dono/identidade33';
import { contratoAntigo33, normalizarComercial33, novoComercial33, type Contexto33 } from '../../v33/dono/patrocinio33';
import { normalizarLoja33 } from '../../v33/dono/loja33';
import { executarDono33, fecharAnoDono33, problemaDono33, type OpDono33 } from '../../v33/dono/dono33';

export type { Clube20, Jogador20 };

/**
 * VIDA 41 · pontos de extensão do clube (preenchidos por `v41/clube/financas41`, no pacote próprio da VIDA 41):
 *   regra    o controle financeiro da época e do lugar — o que impede contratar (só a punição de proibição de registro) e o
 *            teto de custo do elenco que a diretoria de futebol respeita sozinha;
 *   juros    a taxa da dívida (a renegociada é menor);
 *   pago     a compra parcelada (a entrada agora, o resto nas temporadas seguintes).
 * Sem a VIDA 41 carregada, nenhum teto e os juros de sempre (11% ao ano).
 */
export const GANCHOS_CLUBE41: {
  regra?: (v: Vida, c: Clube20) => Veredito | undefined;
  teto?: (v: Vida, c: Clube20) => number | undefined;
  juros?: (c: Clube20) => number;
  parcelar?: (v: Vida, c: Clube20, preco: number, quem: string) => number;
} = {};

/** Um valor das contas do clube na conta de quem é dono (a moeda da vida, pelo câmbio). Os `valor` das ações vêm nas contas do clube. */
const naConta = (v: Vida, valor: number) => Math.round(doClubeParaVida(valor, paisDaVida(v)));

/* ------------------------------------------------------------------ a régua */

/** A força na liga (a mesma régua de `ligas.forcaNaLiga`: regional 2,2 · tradicional 3,4 · grande 4,5) ↔ a média do elenco. */
// Acima de um elenco de elite grande (média 76), cada ponto pesa menos: o melhor elenco do país ganha mais, não sempre.
export const forcaDaMedia = (media: number) => (media <= 76 ? 1.5 + (media - 55) / 7 : 4.5 + (media - 76) / 18);
export const mediaDaForca = (f: number) => (f <= 4.5 ? 55 + (f - 1.5) * 7 : 76 + (f - 4.5) * 18);
const FORCA_PORTE: Record<Clube['porte'], number> = { grande: 4.5, tradicional: 3.4, regional: 2.2 };
/** O mercado do país (as ligas grandes faturam várias vezes mais; calibração de jogo). */
const MERCADO: Record<string, number> = { GB: 5, ES: 3.2, DE: 3.2, IT: 3, FR: 2.4, PT: 1.2, NL: 1.4, US: 2.2, MX: 1.2, AR: 0.6, JP: 1.3, SA: 2 };
const mercado = (pais: string) => MERCADO[pais] ?? 0.8;
const RECEITA_DIVISAO = [0, 3e6, 12e6, 50e6, 130e6];
const RECEITA_PORTE: Record<Clube['porte'], number> = { grande: 2.6, tradicional: 1.4, regional: 1 };
const TORCIDA_PORTE: Record<Clube['porte'], number> = { grande: 88, tradicional: 58, regional: 24 };

/** A receita de um ano: a divisão (cotas de TV), a torcida (bilheteria, sócio, camisa) com o estádio, a reputação. */
export function receitaDoAno(divisao: number, torcida: number, estadio: number, reputacao: number, pais: string): number {
  const base = RECEITA_DIVISAO[clamp(divisao, 1, 4)];
  return Math.round(base * (0.55 + torcida / 90) * (0.85 + estadio * 0.07) * (0.85 + reputacao / 300) * mercado(pais) / 1e5) * 1e5;
}

export const valorDoJogador = (j: Jogador20, ano: number): number => {
  const i = ano - anoDe(j.tNasc);
  const idadeF = i <= 21 ? 1.4 : i <= 25 ? 1.25 : i <= 29 ? 1 : i <= 32 ? 0.55 : 0.2;
  const pot = Math.max(0, j.potencial - j.forca) * (i <= 23 ? 0.06 : 0.01);
  return Math.round(Math.pow(1.13, j.forca - 50) * 400000 * idadeF * (1 + pot) / 10000) * 10000;
};

/* ------------------------------------------------------------------ comprar */

export interface ClubeAVenda { nome: string; pais: string; cidade: string; porte: Clube['porte']; divisao: number; receita: number; divida: number; valor: number; preco: number }

const porteDe = (nome: string, pais: string): Clube['porte'] => clubePorNome(nome, pais)?.porte ?? 'regional';
/** O tamanho da torcida de cada clube (estável, pelo nome — abstração de jogo, não pesquisa de torcida): o porte ± um pouco. */
const torcidaDe = (nome: string, porte: Clube['porte']) => { let h = 0; for (const ch of nome) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return clamp(Math.round(TORCIDA_PORTE[porte] * (0.8 + (h % 1000) / 2500))); };

/** O que um clube vale e custa agora (a divisão, a forma e a dívida desta vida). */
export function avaliarClube(v: Vida, nome: string, pais: string): ClubeAVenda | undefined {
  const c = clubePorNome(nome, pais);
  if (!c) return undefined;
  const div = divisaoDoClube(v, nome, pais);
  const porte = c.porte;
  const receita = receitaDoAno(div, torcidaDe(nome, porte), porte === 'grande' ? 4 : porte === 'tradicional' ? 3 : 2, 50 + formaNaLiga(v, pais, nome) * 30, pais) * RECEITA_PORTE[porte];
  const r = rngDe(v.id, 'clube20_divida', pais, nome);
  const divida = Math.round(receita * (0.25 + r.next() * 0.9) / 1e5) * 1e5;
  const valor = Math.round(receita * 1.6 / 1e5) * 1e5;
  const preco = Math.max(Math.round(valor * 0.3 / 1e5) * 1e5, Math.round((valor - divida) / 1e5) * 1e5);
  return { nome, pais, cidade: c.cidade, porte, divisao: div, receita, divida, valor, preco };
}

/** Todos os clubes à venda: os de cada país do mundo carregado (os mesmos em que se pode jogar). */
export function clubesAVenda(v: Vida, pais?: string): ClubeAVenda[] {
  const paises = pais ? [pais] : paisesVivenciaveis().map(p => p.id);
  return paises.flatMap(p => clubesDoPais(p).map(c => avaliarClube(v, c.nome, p)).filter((x): x is ClubeAVenda => !!x));
}

/** O conflito de interesses de comprar este clube (a carreira de atleta ou de técnico noutro clube do mesmo país). */
export function conflitoDeInteresses(v: Vida, nome: string, pais: string): string | undefined {
  const e = v.caminhos.esporte;
  if (e && e.fase === 'profissional' && e.modalidade === 'futebol' && paisDaCidade(e.municipioId) === pais && e.clube !== nome)
    return `Você joga ${e.clube.startsWith('Seleção') ? 'por outra equipe' : `no ${e.clube}`}: o regulamento proíbe ser dono de outro clube da mesma liga.`;
  const ps = v.caminhos.tecnico?.passagens ?? [];
  const p = ps[ps.length - 1];
  if (p && p.ate === undefined && !p.selecao && paisDaCidade(p.municipioId) === pais && p.clube !== nome) return `Você comanda o ${p.clube}: treinar um clube e ser dono de outro da mesma liga é conflito de interesses.`;
  return undefined;
}

export type OqueClube20 =
  | { op: 'comprar'; nome: string; pais: string; financiar?: boolean }
  // VIDA 32 · fundar um clube do zero (entra no campeonato estadual — a última divisão do país)
  | { op: 'fundar'; nome: string; municipioId: string; investimento?: number; foco?: Foco33; identidade?: Identidade33 }
  | { op: 'vender_clube' }
  | { op: 'aportar'; valor: number }
  | { op: 'dividendos' }
  | { op: 'contratar'; id: string; parcelar?: boolean }
  | { op: 'vender'; id: string }
  | { op: 'renovar'; id: string }
  | { op: 'promover'; id: string }
  | { op: 'dispensar'; id: string }
  | { op: 'obra'; qual: 'estadio' | 'ct' | 'base' }
  | { op: 'base'; nivel: 0 | 1 | 2 }
  | { op: 'objetivo'; qual: NonNullable<Clube20['objetivo']> }
  // VIDA 31 · o comando do clube
  | { op: 'capitao'; id: string }
  | { op: 'tecnico'; i: number }
  | { op: 'demitir_tecnico' }
  | { op: 'emprestar'; id: string }
  | { op: 'ingresso'; nivel: 0 | 1 | 2 }
  | { op: 'dono'; sub: OpDono33 }
  | { op: 'responder'; id: string; opcao: string }
  /** VIDA 40: a diretoria (contratar, demitir, o pedido ao diretor de futebol). */
  | { op: 'diretoria'; sub: OpDiretoria40 };

export const custoDaObra = (c: Clube20, qual: 'estadio' | 'ct' | 'base') => Math.round((qual === 'estadio' ? 40e6 : qual === 'ct' ? 15e6 : 6e6) * Math.pow(1.9, c[qual] - 1) * mercado(c.pais) / 1e5) * 1e5;

/** VIDA 40 · a escala dos salários da diretoria: a receita do clube (um diretor custa de 0,2% a 0,8% dela). */
// VIDA 49: logo depois da compra (sem temporada fechada), a régua é a receita esperada da divisão — antes caía num clube
// pequeno de 20 milhões, e o diretor contratado no primeiro ano saía barato demais.
const escalaDiretoria40 = (v: Vida, c: Clube20) => Math.max(80_000, (c.historico.slice(-1)[0]?.receita ?? receitaDoAno(ligaDe(v, c.pais).div[c.nome] ?? 2, c.torcida, c.estadio, c.reputacao, c.pais) * RECEITA_PORTE[porteDe(c.nome, c.pais)]) * 0.004);
export const candidatosDiretoria40 = (v: Vida, c: Clube20, cargo: Cargo40) => candidatos40(v, `clube:${c.nome}`, cargo, escalaDiretoria40(v, c), c.pais);
const efDir40 = (c: Clube20, cargo: Cargo40) => efeito40(c.diretoria40?.diretores[cargo]);

export function disponibilidadeClube20(v: Vida, o: OqueClube20): Veredito {
  if (idade(v) < 18) return bloqueio('requisito', 'Só quem é maior de idade compra um clube.');
  const c = v.clube20;
  if (o.op === 'fundar') {
    if (c) return bloqueio('incompativel', `Você já é dono ${oClube(c.nome).replace(/^o /, 'do ').replace(/^a /, 'da ')}: venda antes de fundar outro.`);
    const erro = problemaNoNome32(v, o.nome, o.municipioId);
    if (erro) return bloqueio('requisito', erro);
    const custo = custoDeFundar32(paisDaCidade(o.municipioId)) + Math.max(0, Math.round(o.investimento ?? 0));
    if (v.financas.conta < naConta(v, custo)) return bloqueio('requisito', `Fundar ${o.investimento ? 'com esse investimento ' : ''}custa ${fmt(custo)} (registro, uniforme, um campo alugado e um elenco de começo${o.investimento ? ', mais o investimento' : ''}).`);
    return PERMITIDO;
  }
  if (o.op === 'comprar') {
    if (c) return bloqueio('incompativel', `Você já é dono ${oClube(c.nome).replace(/^o /, 'do ').replace(/^a /, 'da ')}: venda antes de comprar outro.`);
    const x = avaliarClube(v, o.nome, o.pais);
    if (!x) return bloqueio('impossivel', 'Clube não encontrado.');
    const conf = conflitoDeInteresses(v, o.nome, o.pais);
    if (conf) return bloqueio('incompativel', conf);
    const entrada = o.financiar ? Math.round(x.preco * 0.4) : x.preco;
    if (v.financas.conta < naConta(v, entrada)) return bloqueio('requisito', `${o.financiar ? 'A entrada' : 'A compra'} custa ${fmt(entrada)} em dinheiro (patrimônio não é liquidez).`);
    if (o.financiar && naConta(v, x.preco * 0.6) > Math.max(0, v.financas.conta) * 3 + 1) return bloqueio('requisito', 'O banco não financia uma compra tão maior do que o que você tem.');
    return PERMITIDO;
  }
  if (!c) return bloqueio('impossivel', 'Você não é dono de clube.');
  if (c.conflito && o.op !== 'vender_clube') return bloqueio('incompativel', c.conflito);
  const ano = anoDe(v.t);
  // VIDA 41: o presidente eleito não é dono — o clube não é dele para vender, nem o caixa para tirar ou pôr.
  if (c.modo41 === 'presidente' && (o.op === 'vender_clube' || o.op === 'aportar' || o.op === 'dividendos')) return bloqueio('incompativel', o.op === 'vender_clube' ? 'Você é o presidente eleito, não o dono: o clube é dos sócios. Para sair, renuncie (na aba Sócios e conselho).' : 'Presidente de clube associativo não põe nem tira dinheiro do próprio bolso: o caixa é do clube.');
  switch (o.op) {
    case 'vender_clube': return PERMITIDO;
    case 'aportar': return o.valor > 0 && v.financas.conta >= naConta(v, o.valor) ? PERMITIDO : bloqueio('requisito', 'Não há esse dinheiro na conta.');
    case 'dividendos': return dividendosPossiveis(c) > 0 ? PERMITIDO : bloqueio('requisito', 'O caixa do clube não tem sobra (com dívida ou abaixo da reserva de um terço da receita).');
    case 'contratar': {
      const m = mercadoDoAno(v).find(j => j.id === o.id);
      if (!m) return bloqueio('impossivel', 'Esse jogador já não está no mercado.');
      if (c.elenco.length >= 30) return bloqueio('incompativel', 'O elenco está cheio (30).');
      // VIDA 41: o "fair play" deixou de ser um teto fixo de 70% em qualquer país e época. O controle financeiro é o da
      // época e do lugar (`v41/clube/financas41`): passar do teto não impede a compra, gera punição no fim do ano — só a
      // proibição de registrar jogadores, quando aplicada, impede. A compra pode ser parcelada (40% agora).
      const regra = GANCHOS_CLUBE41.regra?.(v, c);
      if (regra) return regra;
      const entrada = o.parcelar ? Math.round(m.preco * 0.4 / 1e4) * 1e4 : m.preco;
      return c.caixa >= entrada ? PERMITIDO : bloqueio('requisito', o.parcelar ? `A entrada (40%) é de ${fmt(entrada)}; o caixa do clube não tem.` : `O clube não tem ${fmt(m.preco)} em caixa: parcele a compra, faça um aporte ou venda alguém.`);
    }
    case 'vender': case 'dispensar': return c.elenco.some(j => j.id === o.id) ? (c.elenco.length <= 16 ? bloqueio('incompativel', 'O elenco ficaria curto demais (mínimo 16).') : PERMITIDO) : bloqueio('impossivel', '');
    case 'renovar': { const j = c.elenco.find(x => x.id === o.id); return j ? (j.contratoAte > ano + 1 ? bloqueio('incompativel', 'O contrato ainda vai longe.') : PERMITIDO) : bloqueio('impossivel', ''); }
    case 'promover': return c.juniores.some(j => j.id === o.id) ? PERMITIDO : bloqueio('impossivel', '');
    case 'obra': {
      if (c.obra) return bloqueio('incompativel', 'Já há uma obra em andamento.');
      if (c[o.qual] >= 5) return bloqueio('incompativel', 'Já é de ponta.');
      const custo = custoDaObra(c, o.qual);
      return c.caixa >= custo ? PERMITIDO : bloqueio('requisito', `A obra custa ${fmt(custo)}; o caixa do clube não tem.`);
    }
    case 'base': case 'objetivo': case 'ingresso': return PERMITIDO;
    case 'responder': return opcaoValida31(c, o.id, o.opcao) ? PERMITIDO : bloqueio('impossivel', 'Esse assunto já foi resolvido.');
    case 'diretoria': return disponibilidadeDiretoria40(c.diretoria40, o.sub, c.caixa, CARGOS_CLUBE40.map(x => x.id), cg => candidatosDiretoria40(v, c, cg), 'futebol');
    case 'capitao': return c.elenco.some(j => j.id === o.id) ? (c.capitao31 === o.id ? bloqueio('incompativel', 'Ele já é o capitão.') : PERMITIDO) : bloqueio('impossivel', '');
    case 'tecnico': {
      const t = tecnicosDisponiveis(v)[o.i];
      if (!t) return bloqueio('impossivel', 'Esse técnico já não está disponível.');
      if (c.tecnico31?.nome === t.nome) return bloqueio('incompativel', 'Ele já é o técnico.');
      const multa = c.tecnico31 ? Math.round(c.tecnico31.salario * 0.5) : 0;
      return c.caixa >= multa + t.salario * 0.25 ? PERMITIDO : bloqueio('requisito', `O caixa não cobre ${multa ? 'a multa do técnico de agora e ' : ''}as luvas (${fmt(multa + Math.round(t.salario * 0.25))}).`);
    }
    case 'demitir_tecnico': return c.tecnico31 ? (c.caixa >= Math.round(c.tecnico31.salario * 0.5) ? PERMITIDO : bloqueio('requisito', `A multa da demissão é de ${fmt(Math.round(c.tecnico31.salario * 0.5))}; o caixa não tem.`)) : bloqueio('impossivel', 'O clube não tem técnico contratado por você.');
    case 'emprestar': {
      const j = c.elenco.find(x => x.id === o.id);
      if (!j) return bloqueio('impossivel', '');
      if (ano - anoDe(j.tNasc) > 23) return bloqueio('incompativel', 'Empréstimo é para jovem ganhar minutos (até 23 anos).');
      if ([...c.elenco].sort((a, b) => b.forca - a.forca).slice(0, 11).includes(j)) return bloqueio('incompativel', 'Ele é titular: emprestar enfraquece o time.');
      if (c.elenco.length <= 18) return bloqueio('incompativel', 'O elenco ficaria curto demais (mínimo 18 com os emprestados fora).');
      return PERMITIDO;
    }
    case 'dono': { const p = problemaDono33(contextoClube33(v), c, o.sub, c.caixa, anoDe(c.desde)); return p ? bloqueio('requisito', p) : PERMITIDO; }
  }
}

export function executarClube20(v: Vida, o: OqueClube20): { texto: string; tom?: 'bom' | 'ruim' | 'neutro' } {
  const ano = anoDe(v.t);
  if (o.op === 'comprar') return comprar(v, o.nome, o.pais, !!o.financiar);
  if (o.op === 'fundar') return fundar32(v, o.nome.trim(), o.municipioId, o.investimento ?? 0, o.foco ?? 'equilibrado', o.identidade);
  const c = v.clube20!;
  switch (o.op) {
    case 'vender_clube': {
      const valor = Math.max(0, Math.round((c.valor - c.divida) / 1e5) * 1e5);
      v.financas.conta += naConta(v, valor);
      lancar(v, `Venda do clube (${c.nome})`, 'renda', naConta(v, valor));
      escrever(v, { texto: `Vendeu ${oClube(c.nome)} depois de ${Math.max(1, ano - anoDe(c.desde))} ano(s) como dono: ${fmt(valor)} pela sua parte, com as dívidas do clube passando ao comprador.`, relevancia: 'marco', tema: 'dinheiro', escolha: true });
      v.clube20 = undefined;
      return { texto: `Clube vendido por ${fmt(valor)}.`, tom: 'neutro' };
    }
    case 'dividendos': {
      const valor = dividendosPossiveis(c);
      c.caixa -= valor; v.financas.conta += naConta(v, valor); lancar(v, `Dividendos do clube (${c.nome})`, 'renda', naConta(v, valor));
      c.reputacao = clamp(c.reputacao - 2);
      escrever(v, { texto: `Tirou ${fmt(valor)} do caixa ${oClube(c.nome).replace(/^o /, 'do ').replace(/^a /, 'da ')} em dividendos. A torcida não gostou.`, relevancia: 'biografia', tema: 'dinheiro', escolha: true });
      return { texto: `${fmt(valor)} em dividendos.`, tom: 'neutro' };
    }
    case 'aportar': {
      pagar(v, naConta(v, o.valor)); lancar(v, `Aporte no clube (${c.nome})`, 'despesa', -naConta(v, o.valor));
      c.caixa += o.valor; c.valor += Math.round(o.valor * 0.5);
      // VIDA 41: o aporte do ano conta como dinheiro novo no controle financeiro (até um limite).
      const f41 = (c.fin41 ??= { parcelas: [], aportes: {}, excessos: [] }); f41.aportes[ano] = (f41.aportes[ano] ?? 0) + o.valor;
      return { texto: `Aportou ${fmt(o.valor)} no caixa do clube.`, tom: 'neutro' };
    }
    case 'contratar': {
      const m = mercadoDoAno(v).find(j => j.id === o.id)!;
      c.caixa -= o.parcelar && GANCHOS_CLUBE41.parcelar ? GANCHOS_CLUBE41.parcelar(v, c, m.preco, m.nome) : m.preco;
      c.comprados.push(m.id);
      if (c.comprados.length > 200) c.comprados.splice(0, c.comprados.length - 200);
      const { preco: _p, clube: de, ...j } = m; void _p;
      c.elenco.push(j);
      (c.chegada31 ??= {})[j.id] = ano;
      escrever(v, { texto: `${oClube(c.nome).replace(/^./, x => x.toUpperCase())} contratou ${j.nome} (${j.pos}, ${ano - anoDe(j.tNasc)} anos), que estava no ${de}, por ${fmt(m.preco)}${o.parcelar ? ' (40% agora, o resto em duas temporadas)' : ''}.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
      return { texto: `${j.nome} contratado.`, tom: 'bom' };
    }
    case 'vender': {
      const i = c.elenco.findIndex(j => j.id === o.id);
      const j = c.elenco[i];
      const r = rngDe(v.id, 'clube20_venda', j.id, ano);
      const valor = Math.round(valorDoJogador(j, ano) * (0.85 + r.next() * 0.35) / 10000) * 10000;
      const para = compradorDe(c, r);
      c.elenco.splice(i, 1);
      c.caixa += valor;
      c.vendas.unshift({ nome: j.nome, para, valor, ano });
      if (c.vendas.length > 20) c.vendas.length = 20;
      escrever(v, { texto: `Vendeu ${j.nome} para ${para.startsWith('um ') ? para : `o ${para}`} por ${fmt(valor)}${j.daBase ? ' — formado na base do clube' : ''}.`, relevancia: j.daBase && valor > 20e6 ? 'biografia' : 'cotidiano', tema: 'trabalho', escolha: true });
      return { texto: `${j.nome} vendido por ${fmt(valor)}.`, tom: 'neutro' };
    }
    case 'dispensar': { const i = c.elenco.findIndex(j => j.id === o.id); const j = c.elenco.splice(i, 1)[0]; const multa = Math.round(j.salario * Math.max(0, j.contratoAte - ano) * 0.5); c.caixa -= multa; return { texto: `${j.nome} foi dispensado${multa ? ` (rescisão de ${fmt(multa)})` : ''}.`, tom: 'neutro' }; }
    case 'renovar': {
      const j = c.elenco.find(x => x.id === o.id)!;
      const i = ano - anoDe(j.tNasc);
      j.contratoAte = ano + (i >= 31 ? 1 : 3);
      j.salario = salarioDe(j.forca, c.pais);
      return { texto: `${j.nome} renovou até ${j.contratoAte} (${fmt(j.salario)} por ano).`, tom: 'bom' };
    }
    case 'promover': {
      const i = c.juniores.findIndex(j => j.id === o.id);
      const j = c.juniores.splice(i, 1)[0];
      j.salario = salarioDe(j.forca, c.pais) * 0.6; j.contratoAte = ano + 3;
      c.elenco.push(j);
      (c.chegada31 ??= {})[j.id] = ano;
      return { texto: `${j.nome} subiu da base para o elenco principal.`, tom: 'bom' };
    }
    case 'obra': {
      const custo = custoDaObra(c, o.qual);
      c.caixa -= custo;
      c.obra = { qual: o.qual, ate: ano + (o.qual === 'estadio' ? 2 : 1) };
      escrever(v, { texto: `Começou a obra ${o.qual === 'estadio' ? 'do estádio' : o.qual === 'ct' ? 'do centro de treinamento' : 'das categorias de base'} ${oClube(c.nome).replace(/^o /, 'do ').replace(/^a /, 'da ')}: ${fmt(custo)}.`, relevancia: 'biografia', tema: 'trabalho', escolha: true });
      return { texto: 'Obra contratada.', tom: 'bom' };
    }
    case 'base': c.investimentoBase = o.nivel; return { texto: o.nivel === 2 ? 'A base recebe investimento forte: mais olheiros, mais estrutura.' : o.nivel === 1 ? 'A base recebe o investimento de sempre.' : 'A base ficou com o mínimo.', tom: 'neutro' };
    case 'objetivo': c.objetivo = o.qual; return { texto: 'Objetivo da temporada definido.', tom: 'neutro' };
    case 'responder': return responderMesa31(v, c, o.id, o.opcao, FERRAMENTAS31);
    case 'capitao': { const j = c.elenco.find(x => x.id === o.id)!; c.capitao31 = j.id; return { texto: `${j.nome} é o novo capitão: a braçadeira é dele.`, tom: 'bom' }; }
    case 'tecnico': {
      const t = tecnicosDisponiveis(v)[o.i];
      const multa = c.tecnico31 ? Math.round(c.tecnico31.salario * 0.5) : 0;
      const luvas = Math.round(t.salario * 0.25);
      c.caixa -= multa + luvas;
      const antes = c.tecnico31?.nome;
      c.tecnico31 = { ...t, desde: ano };
      c.humorTecnico31 = 65;
      escrever(v, { texto: `${oClube(c.nome).replace(/^./, x => x.toUpperCase())} tem técnico novo: ${t.nome} (${t.estilo}, ${['', 'iniciante', 'de divisão de acesso', 'experiente', 'de elite', 'renomado'][t.nivel]})${antes ? `, no lugar de ${antes}` : ''}.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
      return { texto: `${t.nome} contratado como técnico.`, tom: 'bom' };
    }
    case 'demitir_tecnico': {
      const t = c.tecnico31!; const multa = Math.round(t.salario * 0.5);
      c.caixa -= multa; c.tecnico31 = undefined; c.humorTecnico31 = undefined;
      escrever(v, { texto: `Demitiu o técnico ${t.nome} ${oClube(c.nome).replace(/^o /, 'do ').replace(/^a /, 'da ')} (multa de ${fmt(multa)}). A comissão interina assume.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
      return { texto: `${t.nome} demitido.`, tom: 'neutro' };
    }
    case 'emprestar': {
      const i = c.elenco.findIndex(x => x.id === o.id);
      const j = c.elenco.splice(i, 1)[0];
      const para = compradorDe(c, rngDe(v.id, 'clube20_emprestimo', j.id, ano));
      (c.emprestados31 ??= []).push({ jogador: j, para, ate: ano });
      if (c.capitao31 === j.id) c.capitao31 = undefined;
      return { texto: `${j.nome} emprestado a ${para.startsWith('um ') ? para : oClube(para)} até o fim da temporada: joga, e o salário fica com eles.`, tom: 'neutro' };
    }
    case 'ingresso': c.ingresso31 = o.nivel; return { texto: o.nivel === 0 ? 'Ingresso popular: estádio cheio, a torcida agradece; a bilheteria rende menos.' : o.nivel === 2 ? 'Ingresso caro: rende mais por jogo, mas a torcida reclama e vai menos.' : 'Ingresso no preço de sempre.', tom: 'neutro' };
    case 'diretoria': {
      const texto = executarDiretoria40(v, c, o.sub, x => { c.caixa -= x; }, cg => candidatosDiretoria40(v, c, cg), cg => CARGOS_CLUBE40.find(x => x.id === cg)?.nome ?? cg, oClube(c.nome).replace(/^./, k => k.toUpperCase()));
      return { texto, tom: 'neutro' };
    }
    case 'dono': {
      const x = executarDono33(contextoClube33(v), c, o.sub, rngDe(v.id, 'clube33_dono', c.nome, ano, c.comercial33?.seq ?? 0, c.comercial33?.buscas.n ?? 0), anoDe(c.desde));
      c.caixa -= x.custo;
      if (x.fama) c.torcida = clamp(c.torcida + x.fama);
      if (o.sub.op === 'comercial' && o.sub.sub.acao === 'aceitar' && x.tom === 'bom') escrever(v, { texto: `${oClube(c.nome).replace(/^./, k => k.toUpperCase())}: ${x.texto}`, relevancia: 'cotidiano', tema: 'dinheiro', escolha: true });
      return { texto: x.texto, tom: x.tom };
    }
  }
}

function comprar(v: Vida, nome: string, pais: string, financiar: boolean): { texto: string; tom: 'bom' } {
  const x = avaliarClube(v, nome, pais)!;
  const ano = anoDe(v.t);
  const entrada = financiar ? Math.round(x.preco * 0.4) : x.preco;
  pagar(v, naConta(v, entrada));
  lancar(v, `Compra do clube (${nome})`, 'despesa', -naConta(v, entrada));
  if (financiar) {
    const saldo = naConta(v, x.preco - entrada), prazo = 120, j = 0.011;
    const parcela = Math.round(saldo * j / (1 - Math.pow(1 + j, -prazo)));
    v.financas.dividas.push({ id: `clube20_${v.t}`, tipo: 'emprestimo', saldo, jurosMes: j, parcela, descricao: `Financiamento da compra ${oClube(nome).replace(/^o /, 'do ').replace(/^a /, 'da ')}`, tInicio: v.t, prazo });
  }
  montarClube20(v, nome, pais, x.preco);
  escrever(v, { texto: `Comprou ${oClube(nome)} (${x.divisao === 4 ? 'elite' : `${x.divisao}ª força`} do país) por ${fmt(x.preco)}${financiar ? `, ${fmt(entrada)} de entrada e o resto financiado` : ''}. As dívidas do clube (${fmt(x.divida)}) vieram junto.`, relevancia: 'marco', tema: 'dinheiro', tom: 'bom', escolha: true });
  void ano;
  return { texto: `Agora você é dono ${oClube(nome).replace(/^o /, 'do ').replace(/^a /, 'da ')}.`, tom: 'bom' };
}

/** VIDA 41: o clube como ele é nesta vida (o elenco, a base, as dívidas) — para o dono que compra e para o presidente eleito. */
export function montarClube20(v: Vida, nome: string, pais: string, preco: number, modo41?: 'presidente'): Clube20 {
  const x = avaliarClube(v, nome, pais)!;
  const r = rngDe(v.id, 'clube20_compra', pais, nome);
  const porte = x.porte;
  const media = mediaDaForca(FORCA_PORTE[porte] + formaNaLiga(v, pais, nome));
  const c: Clube20 = {
    nome, pais, cidade: x.cidade, desde: v.t, preco, caixa: Math.round(x.receita * 0.05 / 1e5) * 1e5, divida: x.divida,
    torcida: torcidaDe(nome, porte), reputacao: porte === 'grande' ? 75 : porte === 'tradicional' ? 55 : 30,
    estadio: porte === 'grande' ? 4 : porte === 'tradicional' ? 3 : 2, ct: porte === 'grande' ? 4 : porte === 'tradicional' ? 2 : 1, base: porte === 'grande' ? 3 : 2,
    investimentoBase: 1, elenco: [], juniores: [], historico: [], forcaPorAno: {}, seq: 0, comprados: [], vendas: [], valor: x.valor
  };
  const pos: Setor20[] = ['GOL', 'GOL', 'GOL', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'MEI', 'MEI', 'MEI', 'MEI', 'MEI', 'MEI', 'MEI', 'ATA', 'ATA', 'ATA', 'ATA', 'ATA', 'ATA'];
  for (const p of pos) c.elenco.push(novoJogador(v, c, r, p, media + r.normal() * 5, 18 + Math.floor(r.next() * 15)));
  for (let k = 0; k < 6; k++) c.juniores.push(novoJovem(v, c, r));
  c.forcaPorAno[temporadaCorrente(v)] = forcaDaMedia(media);
  if (modo41) c.modo41 = modo41;
  v.clube20 = c;
  // VIDA 31: o primeiro assunto da mesa (a torcida quer ouvir o novo dono).
  abrirMesa31(v, c, FERRAMENTAS31, 1);
  return c;
}

/* ------------------------------------------------------------------ VIDA 32 · fundar um clube */

/** O custo de fundar (registro, uniforme, um campo alugado e um elenco de começo), no mercado do país. */
export const custoDeFundar32 = (pais: string) => Math.round(2.5e6 * mercado(pais) / 1e5) * 1e5;

/** O nome do clube novo: sem repetir um clube que já existe no país (nem o de outra vida). */
export function problemaNoNome32(v: Vida, nome: string, municipioId: string): string | undefined {
  const n = nome.trim();
  if (n.length < 3) return 'Dê um nome ao clube (pelo menos 3 letras).';
  if (n.length > 32) return 'O nome é comprido demais (até 32 letras).';
  if (!existeMunicipio(municipioId)) return 'Cidade não encontrada.';
  const pais = paisDaCidade(municipioId);
  const igual = (a: string) => a.toLowerCase() === n.toLowerCase();
  if (clubesDoPais(pais).some(c => igual(c.nome)) || Object.keys(ligaDe(v, pais).div).some(igual)) return 'Já existe um clube com esse nome no país.';
  return undefined;
}

/** Onde vai o investimento inicial: no elenco, na estrutura (base, CT, estádio) ou meio a meio; um quinto sempre fica no caixa. */
export type Foco33 = 'elenco' | 'equilibrado' | 'estrutura';
const DIVISAO_FOCO: Record<Foco33, [number, number]> = { elenco: [0.8, 0], equilibrado: [0.5, 0.3], estrutura: [0.2, 0.6] };
export interface PreviaFundacao33 { custo: number; investimento: number; media: number; forca: number; estadio: number; ct: number; base: number; caixa: number; folha: number; divisaoAlvo: string }
/**
 * O que o investimento compra na fundação. O clube sempre nasce na última divisão (o estadual) — dinheiro não pula
 * divisão —, mas um elenco forte sobe rápido. A parte do elenco compra contratações (+6 de média a cada vez que o valor
 * dobra, até +24: um elenco de Série A); a da estrutura constrói base, CT e estádio pelo preço das obras; o resto é caixa.
 * Elenco forte custa caro todo ano: a folha estimada vem junto.
 */
export function previaDaFundacao33(pais: string, investimento: number, foco: Foco33): PreviaFundacao33 {
  const custo = custoDeFundar32(pais);
  const inv = Math.max(0, Math.round(investimento));
  const [fe, fs] = DIVISAO_FOCO[foco];
  const media = Math.round((mediaDaForca(1.7) + Math.min(24, 6 * Math.log2(1 + inv * fe / custo))) * 10) / 10;
  let obras = inv * fs;
  const niveis = { estadio: 1, ct: 1, base: 1 };
  const preco = (q: 'estadio' | 'ct' | 'base') => Math.round((q === 'estadio' ? 40e6 : q === 'ct' ? 15e6 : 6e6) * Math.pow(1.9, niveis[q] - 1) * mercado(pais) / 1e5) * 1e5;
  for (let k = 0; k < 12; k++) {
    const q = (['base', 'ct', 'estadio'] as const).filter(x => niveis[x] < 5).sort((a, b) => preco(a) - preco(b))[0];
    if (!q || preco(q) > obras) break;
    obras -= preco(q); niveis[q] += 1;
  }
  const caixa = Math.round((custo * 0.3 + inv * (1 - fe - fs) + obras) / 1e5) * 1e5;
  const folha = 18 * salarioDe(media, pais);
  const f = forcaDaMedia(media);
  const divisaoAlvo = f >= 4.3 ? 'nível de primeira divisão' : f >= 3.3 ? 'nível de segunda divisão' : f >= 2.4 ? 'nível de terceira divisão' : 'nível de estadual';
  return { custo: custo + inv, investimento: inv, media, forca: Math.round(f * 100) / 100, ...niveis, caixa, folha: Math.round(folha / 1e5) * 1e5, divisaoAlvo };
}

function fundar32(v: Vida, nome: string, municipioId: string, investimento = 0, foco: Foco33 = 'equilibrado', identidade?: Identidade33): { texto: string; tom: 'bom' } {
  const pais = paisDaCidade(municipioId);
  const p = previaDaFundacao33(pais, investimento, foco);
  pagar(v, naConta(v, p.custo));
  lancar(v, `Fundação do clube (${nome})`, 'despesa', -naConta(v, p.custo));
  const r = rngDe(v.id, 'clube20_fundar', nome);
  // O clube nasce no fundo: a última divisão (o estadual); o investimento decide o elenco e a estrutura com que ele começa.
  const media = p.media;
  const c: Clube20 = {
    nome, pais, cidade: municipioId, desde: v.t, preco: p.custo, caixa: p.caixa, divida: 0,
    torcida: 4 + Math.min(8, Math.round(Math.log2(1 + p.investimento / 1e6))), reputacao: 8, estadio: p.estadio, ct: p.ct, base: p.base, investimentoBase: 1, elenco: [], juniores: [], historico: [], forcaPorAno: {}, seq: 0, comprados: [], vendas: [],
    valor: Math.round((custoDeFundar32(pais) * 0.6 + p.investimento * 0.55) / 1e5) * 1e5,
    fundado32: { municipioId, t: v.t }, comercial33: novoComercial33()
  };
  const id = normalizarIdentidade33(identidade);
  if (id) c.identidade33 = id;
  const pos: Setor20[] = ['GOL', 'GOL', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'MEI', 'MEI', 'MEI', 'MEI', 'MEI', 'MEI', 'ATA', 'ATA', 'ATA', 'ATA'];
  for (const s of pos) c.elenco.push(novoJogador(v, c, r, s, media + r.normal() * 4, (p.investimento > 0 ? 21 : 18) + Math.floor(r.next() * (p.investimento > 0 ? 11 : 14))));
  for (let k = 0; k < 4; k++) c.juniores.push(novoJovem(v, c, r));
  c.forcaPorAno[temporadaCorrente(v)] = forcaDaMedia(media);
  ligaDe(v, pais).div[nome] = 1;
  v.clube20 = c;
  abrirMesa31(v, c, FERRAMENTAS31, 1);
  escrever(v, { texto: p.investimento > 0
    ? `Fundou ${oClube(nome)}, em ${municipioDe(municipioId).nome}, com ${fmt(p.custo)} de investimento: começa no campeonato estadual, mas com um elenco de ${p.divisaoAlvo}. A cobrança já nasce grande.`
    : `Fundou ${oClube(nome)}, em ${municipioDe(municipioId).nome}, por ${fmt(p.custo)}: começa no campeonato estadual, com um elenco de várzea e a torcida da família. O sonho é subir.`, relevancia: 'marco', tema: 'dinheiro', tom: 'bom', escolha: true });
  return { texto: `${nome} foi fundado: agora é subir divisão por divisão.`, tom: 'bom' };
}

/** O contexto do dono (patrocínios, loja) para o ano. */
export function contextoClube33(v: Vida, ano = anoDe(v.t)): Contexto33 {
  const c = v.clube20!;
  const div = ligaDe(v, c.pais).div[c.nome] ?? 1;
  return { tipo: 'futebol', ano, receitaBase: receitaDoAno(div, c.torcida, c.estadio, c.reputacao, c.pais) * RECEITA_PORTE[porteDe(c.nome, c.pais)], fama: c.torcida, reputacao: c.reputacao, noTopo: div >= 4, temCasa: c.estadio >= 3 };
}

/** O que dá para tirar do clube: só sem dívida e acima de uma reserva de um terço da receita do último ano. */
export function dividendosPossiveis(c: Clube20): number {
  if (c.divida > 0) return 0;
  const rec = c.historico.slice(-1)[0]?.receita ?? 0;
  return Math.max(0, Math.round((c.caixa - rec / 3) / 1e5) * 1e5);
}

/* ------------------------------------------------------------------ jogadores */

export const salarioDe = (forca: number, pais: string) => Math.round(Math.pow(1.17, forca - 50) * 30000 * mercado(pais) / 1000) * 1000;

export function novoJogador(v: Vida, c: Clube20, r: Rng, pos: Setor20, forca: number, idadeJ: number): Jogador20 {
  const ano = anoDe(v.t);
  const tNasc = (ano - idadeJ) * 12 + Math.floor(r.next() * 12);
  const f = clamp(Math.round(forca), 35, 94);
  const pot = clamp(Math.round(f + Math.max(0, 27 - idadeJ) * (0.5 + r.next())), f, Math.max(f, r.chance(0.05) ? 93 : 89));
  c.seq += 1;
  return { id: `c${c.seq}`, nome: `${sortearNome(r, 'masculino', ano - idadeJ, c.pais)} ${sortearSobrenome(r, c.pais)}`, tNasc, pos, forca: f, potencial: pot, salario: salarioDe(f, c.pais), contratoAte: ano + 1 + Math.floor(r.next() * 3) };
}

function novoJovem(v: Vida, c: Clube20, r: Rng): Jogador20 {
  const media = mediaDoElenco(c);
  const j = novoJogador(v, c, r, r.pick(['GOL', 'DEF', 'DEF', 'MEI', 'MEI', 'ATA'] as Setor20[]), media - 16 + r.normal() * 5, 15 + Math.floor(r.next() * 3));
  // A base boa revela mais: o potencial sobe com a estrutura e o investimento (a joia rara existe em qualquer base).
  j.potencial = clamp(Math.round(j.forca + 8 + c.base * 2 + c.investimentoBase * 2 + Math.max(0, r.normal()) * 8), j.forca, r.chance(0.04) ? 94 : 88);
  j.daBase = true; j.salario = Math.round(j.salario * 0.2);
  return j;
}

/** A média dos 18 melhores (onze titulares e o banco que joga): o que entra em campo. */
export function mediaDoElenco(c: Clube20): number {
  const xs = c.elenco.map(j => j.forca).sort((a, b) => b - a).slice(0, 18);
  if (!xs.length) return 40;
  // Um elenco sem goleiro ou sem ataque não joga como a média diz.
  const falta = (['GOL', 'DEF', 'MEI', 'ATA'] as Setor20[]).filter(p => !c.elenco.some(j => j.pos === p)).length;
  return xs.reduce((s, x) => s + x, 0) / xs.length - falta * 4;
}

/**
 * O mercado do ano (estável no ano; quem foi comprado sai). VIDA 31: em faixas — antes, só apareciam jogadores do nível do
 * elenco ou abaixo, e não havia como melhorar o time pelo mercado:
 *   reforços   acima da média do elenco (até onde o nome e a divisão do clube conseguem atrair, e um pouco além);
 *   do nível   para completar o grupo;
 *   apostas    jovens baratos, com potencial;
 *   estrela    às vezes, um jogador de fora bem acima do teto — caro, com salário de estrela.
 */
export function mercadoDoAno(v: Vida): (Jogador20 & { preco: number; clube: string })[] {
  const c = v.clube20;
  if (!c) return [];
  const ano = anoDe(v.t);
  const r = rngDe(v.id, 'clube20_mercado', c.pais, ano);
  const outros = clubesDoPais(c.pais).filter(x => x.nome !== c.nome);
  const media = mediaDoElenco(c);
  const div = ligaDe(v, c.pais).div[c.nome] ?? 1;
  // Quem aceita vir depende do clube: a divisão e o nome dele (os melhores do país saem cedo para as ligas mais ricas).
  const teto = 50 + div * 5 + c.reputacao / 12 + Math.min(8, (mercado(c.pais) - 1) * 3);
  const alvoReforco = Math.max(media + 7, Math.min(teto + 9, media + 12));
  const lista: (Jogador20 & { preco: number; clube: string })[] = [];
  const fake: Clube20 = { ...c, seq: 0 };
  const faixas: { forca: () => number; idade: () => number; pos?: Setor20 }[] = [
    ...(['GOL', 'DEF', 'DEF', 'MEI', 'MEI', 'ATA', 'ATA'] as Setor20[]).map(p => ({ pos: p, forca: () => alvoReforco - r.next() * 5, idade: () => 22 + Math.floor(r.next() * 9) })),
    ...[0, 1, 2, 3, 4].map(() => ({ forca: () => media + r.normal() * 2.5, idade: () => 19 + Math.floor(r.next() * 14) })),
    ...[0, 1, 2, 3].map(() => ({ forca: () => media - 9 + r.normal() * 3, idade: () => 17 + Math.floor(r.next() * 4) }))
  ];
  for (const [k, fx] of faixas.entries()) {
    const idadeJ = fx.idade();
    const j = novoJogador(v, fake, r, fx.pos ?? r.pick(['GOL', 'DEF', 'DEF', 'MEI', 'MEI', 'ATA', 'ATA'] as Setor20[]), fx.forca(), idadeJ);
    j.id = `m${ano}_${k}`;
    j.contratoAte = ano + 2 + Math.floor(r.next() * 3);
    if (idadeJ <= 20) j.potencial = clamp(Math.max(j.potencial, j.forca + 10 + Math.round(r.next() * 10)), j.forca, 92);
    const de = outros.length ? outros[Math.floor(r.next() * outros.length)].nome : 'um clube do exterior';
    if (c.comprados.includes(j.id)) continue;
    lista.push({ ...j, preco: Math.round(valorDoJogador(j, ano) * 1.15 / 10000) * 10000, clube: de });
  }
  // A estrela de fora (um ano sim, outro não): bem acima do que o clube costuma atrair — o preço e o salário dizem quanto.
  if (r.chance(0.55)) {
    const j = novoJogador(v, fake, r, r.pick(['MEI', 'ATA', 'ATA', 'DEF'] as Setor20[]), Math.max(teto + 8, media + 10) + r.next() * 4, 26 + Math.floor(r.next() * 6));
    j.id = `m${ano}_estrela`;
    j.contratoAte = ano + 2;
    j.salario = Math.round(j.salario * 1.4 / 1000) * 1000;
    if (!c.comprados.includes(j.id)) lista.push({ ...j, preco: Math.round(valorDoJogador(j, ano) * 1.5 / 10000) * 10000, clube: r.pick(['um clube de Portugal', 'um clube da Espanha', 'um clube da Itália', 'um clube do México', 'um clube da Arábia Saudita']) });
  }
  return lista;
}

/** As ferramentas que a mesa do presidente usa (sem ciclo de módulos). */
const FERRAMENTAS31: Ferramentas31 = { mercado: v => mercadoDoAno(v), valor: (j, ano) => valorDoJogador(j, ano), media: c => mediaDoElenco(c), comprador: (c, r) => compradorDe(c, r) };

function compradorDe(c: Clube20, r: Rng): string {
  const outros = clubesDoPais(c.pais).filter(x => x.nome !== c.nome && x.porte !== 'regional');
  return r.chance(0.3) || !outros.length ? r.pick(['um clube da Europa', 'um clube da Arábia Saudita', 'um clube do Japão', 'um clube dos Estados Unidos']) : outros[Math.floor(r.next() * outros.length)].nome;
}

/* ------------------------------------------------------------------ VIDA 31 · o comando do clube */

const NOMES_DE_TECNICO = ['Abel', 'Renato', 'Dorival', 'Tite', 'Cuca', 'Mano', 'Fernando', 'Rogério', 'Luís', 'Jorge', 'Marcelo', 'Paulo', 'Vanderlei', 'Roger'];
/** Os técnicos disponíveis no ano (estáveis no ano): o nível que aceita vir depende da divisão e do nome do clube. */
export function tecnicosDisponiveis(v: Vida): NonNullable<Clube20['tecnico31']>[] {
  const c = v.clube20;
  if (!c) return [];
  const ano = anoDe(v.t);
  const r = rngDe(v.id, 'clube20_tecnicos', c.nome, ano);
  const div = ligaDe(v, c.pais).div[c.nome] ?? 1;
  const teto = clamp(Math.round(div + c.reputacao / 40), 1, 5);
  const estilos = ['ofensivo', 'equilibrado', 'defensivo'] as const;
  return [0, 1, 2].map(k => {
    const nivel = clamp(teto - (k === 0 ? 0 : k === 1 ? r.int(0, 1) : r.int(1, 2)), 1, 5);
    const nome = `${NOMES_DE_TECNICO[r.int(0, NOMES_DE_TECNICO.length - 1)]} ${sortearSobrenome(r, c.pais)}`;
    return { nome, estilo: estilos[(k + r.int(0, 2)) % 3], nivel, salario: Math.round([0, 0.4e6, 0.9e6, 2e6, 4.5e6, 9e6][nivel] * mercado(c.pais) / 1e4) * 1e4, desde: ano };
  });
}
/** O que o técnico soma à média do elenco (o interino da casa é nível 2: abaixo dele, tira). */
export const bonusDoTecnico = (c: Clube20) => (c.tecnico31 ? (c.tecnico31.nivel - 2) * 1.1 + ((c.humorTecnico31 ?? 60) - 60) / 40 * 0.6 : 0);

/* ------------------------------------------------------------------ o ano do clube */

FORCA_DO_DONO.f = (v, pais, ano, clube) => {
  const c = v.clube20;
  if (!c || c.nome !== clube || c.pais !== pais) return undefined;
  const anos = Object.keys(c.forcaPorAno).map(Number).filter(a => a <= ano).sort((a, b) => b - a);
  return anos.length ? c.forcaPorAno[anos[0]] : undefined;
};

/** VIDA 49: o setor do elenco mais fraco (a média dos três melhores de cada um; o gol, o melhor). */
function setorMaisFraco49(c: Clube20): string {
  const media = (p: Setor20) => { const xs = c.elenco.filter(j => j.pos === p).map(j => j.forca).sort((a, b) => b - a).slice(0, p === 'GOL' ? 1 : 3); return xs.length ? xs.reduce((t, x) => t + x, 0) / xs.length : 0; };
  return (['GOL', 'DEF', 'MEI', 'ATA'] as Setor20[]).sort((a, b) => media(a) - media(b))[0];
}

const PREMIO49: Record<string, Partial<Record<FaseDeCopa, number>>> = {
  nacional: { campeão: 0.12, vice: 0.06, semifinal: 0.03, quartas: 0.015 },
  cont: { campeão: 0.25, vice: 0.12, semifinal: 0.06, quartas: 0.03, oitavas: 0.015 },
  mundial: { campeão: 0.15, vice: 0.07, semifinal: 0.03 }
};
const tipoDaCopa49 = (id: string) => (id.startsWith('cont:') ? 'cont' : id.startsWith('mundial') ? 'mundial' : 'nacional');
/** O que a campanha vale em torcida e nome (o título continental vale mais que o nacional). */
export function bonusDaCopa49(x: { id: string; fase: FaseDeCopa }): { torcida: number; rep: number } {
  const t = tipoDaCopa49(x.id);
  if (x.fase === 'campeão') return t === 'cont' ? { torcida: 6, rep: 8 } : t === 'mundial' ? { torcida: 5, rep: 6 } : { torcida: 4, rep: 4 };
  if (x.fase === 'vice') return t === 'nacional' ? { torcida: 1, rep: 1 } : { torcida: 2, rep: 3 };
  return { torcida: 0, rep: 0 };
}

/**
 * VIDA 49 · AS COPAS DO CLUBE DO DONO. A mesma disputa que o atleta e o técnico jogam (`competicoes`): a copa nacional
 * (quem está nas divisões nacionais), a continental (quem se classificou na temporada anterior) e o Mundial (quem ganhou a
 * continental) — com a força do elenco do dono (a diferença para a régua do porte entra como ajuste). A premiação é uma
 * parte da receita do ano, maior quanto mais longe.
 */
export function copasDoDono49(v: Vida, c: Clube20, ano: number, nivel: number, receitaBase: number): NonNullable<TemporadaDoClube20['copas49']> {
  const anosF = Object.keys(c.forcaPorAno).map(Number).filter(a => a <= ano).sort((a, b) => b - a);
  const fDono = anosF.length ? c.forcaPorAno[anosF[0]] : forcaDaMedia(mediaDoElenco(c));
  const out: NonNullable<TemporadaDoClube20['copas49']> = [];
  const advDaFinal = new Map<string, string>();
  const add = (x: ReturnType<typeof copaNacional>) => {
    if (!x) return;
    if (x.final && !/^(um|uma|o |a )/.test(x.final.adversario)) advDaFinal.set(x.id, x.final.adversario);
    const premio = Math.round(receitaBase * (PREMIO49[tipoDaCopa49(x.id)][x.fase] ?? 0.005) / 1e4) * 1e4;
    out.push({ id: x.id, fase: x.fase, premio, ...(x.final ? { final: `contra ${x.final.adversario.startsWith('um') || x.final.adversario.startsWith('o ') ? x.final.adversario : oClube(x.final.adversario)}, ${x.final.placar}` } : {}) });
  };
  try {
    add(copaNacional(v, c.pais, ano, c.nome, nivel, fDono - forcaNaLigaLiga(c.nome, c.pais, nivel)));
    const antes = c.historico.find(h => h.ano === ano - 1);
    const classificado = !!antes && antes.divisao === 4 && !!antes.posicao && antes.posicao <= vagasContinentais(c.pais);
    const cont = copaContinental(v, c.pais, ano, c.nome, fDono - forcaNaLigaLiga(c.nome, c.pais, 4), classificado);
    add(cont);
    if (cont?.fase === 'campeão') add(mundialDeClubes(v, c.pais, ano, c.nome, fDono - forcaNaLigaLiga(c.nome, c.pais, 4)));
  } catch { /* um país sem futebol de clubes no catálogo: sem copas */ }
  // A tabela de campeões do país lê daqui: o clube do dono campeão é o campeão; o que perdeu a final, perdeu para o
  // adversário da final; o que caiu antes não pode sair campeão no sorteio de quem não estava lá.
  for (const x of out) anotarCopaNoHistorico(v, c.pais, ano, x.id, c.nome, x.fase, advDaFinal.get(x.id));
  return out;
}

export function processarClube20(v: Vida): void {
  const c = v.clube20;
  if (!c || v.morte) return;
  const ano = anoDe(v.t);
  const r = rngDe(v.id, 'clube20_ano', ano);
  c.conflito = conflitoDeInteresses(v, c.nome, c.pais);
  if (c.conflito) escrever(v, { texto: `A federação notificou: ${c.conflito} O clube precisa ser vendido.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
  // 1. A temporada que fechou: a liga do país joga (a mesma simulação de todos), e o clube lê onde terminou.
  // VIDA 31.2: a MESMA temporada que a carreira de atleta ou de técnico fecha neste ano (elas fecham antes, com o resultado
  // de quem joga ou treina — e aqui só se lê).
  fecharTemporadasAte(v, c.pais, temporadaCorrente(v));
  const liga = ligaDe(v, c.pais);
  const u = ultimaTemporadaDoPais(v, c.pais);
  const jaContada = c.historico.some(h => h.ano === u?.ano);
  let posicao: number | undefined, divJogada = liga.div[c.nome] ?? 1;
  if (u && !jaContada && anoDe(c.desde) <= u.ano) {
    for (const n of [4, 3, 2] as const) { const k = u.tabelas?.[n]?.findIndex(l => l[0] === c.nome) ?? -1; if (k >= 0) { posicao = k + 1; divJogada = n; } }
    if (posicao === undefined && u.subiram.includes(c.nome)) divJogada = (liga.div[c.nome] ?? 2) - 1;
    const titulo = posicao === 1 && u.campeoes[divJogada as 1 | 2 | 3 | 4] === c.nome;
    const acesso = u.subiram.includes(c.nome), queda = u.cairam.includes(c.nome);
    // 2. O dinheiro do ano.
    const receitaBase = receitaDoAno(divJogada, c.torcida, c.estadio, c.reputacao, c.pais) * RECEITA_PORTE[porteDe(c.nome, c.pais)];
    const premio = posicao ? Math.round(receitaBase * Math.max(0, (21 - posicao) / 20) * 0.15) : 0;
    // VIDA 31: o preço do ingresso (a bilheteria). VIDA 33: os patrocínios (as cotas) e a loja fecham o ano do dono.
    // VIDA 49: as copas do ano (a nacional; a continental, para quem se classificou; o Mundial, para o campeão continental),
    // jogadas com a força do elenco do dono — antes só a liga (e o estadual) contavam para o clube de quem é dono.
    const copas49 = copasDoDono49(v, c, u.ano, divJogada, receitaBase);
    const premioCopas = copas49.reduce((t, x) => t + x.premio, 0);
    const res33 = { titulo: !!titulo, subiu: acesso, caiu: queda, topo: !!posicao && posicao <= 4, internacional: copas49.some(x => x.id.startsWith('cont:') || x.id.startsWith('mundial')) };
    const dono = fecharAnoDono33({ ...contextoClube33(v, u.ano), receitaBase }, contextoClube33(v, ano), c, res33, rngDe(v.id, 'clube33_fechar', c.nome, u.ano));
    for (const t of dono.textos) escrever(v, { texto: `${oClube(c.nome).replace(/^./, k => k.toUpperCase())}: ${t}`, relevancia: 'cotidiano', tema: 'dinheiro' });
    // VIDA 40: o financeiro e o marketing mexem na receita (o competente soma; o fraco perde).
    const multDir = 1 + 0.08 * efDir40(c, 'financeiro') + 0.05 * efDir40(c, 'marketing');
    const semDir = (receitaBase + premio) * [0.93, 1, 1.08][c.ingresso31 ?? 1];
    const receita = Math.round((semDir * multDir + premioCopas + dono.receita) / 1e5) * 1e5;
    const folha = c.elenco.reduce((s, j) => s + j.salario, 0) + c.juniores.reduce((s, j) => s + j.salario, 0);
    // Além da folha: a operação (comissão, viagens, impostos, o futebol feminino e o social), ~40% da receita.
    // VIDA 41: cada parcela da despesa com nome (o demonstrativo do ano); os juros da dívida renegociada são menores.
    const juros = GANCHOS_CLUBE41.juros?.(c) ?? 0.11;
    const linhasD: [string, number][] = [['Salários do elenco e da base', folha], ['Diretoria', folhaDaDiretoria40(c.diretoria40)], ['Técnico', c.tecnico31?.salario ?? 0], ['Operação: viagens, comissão, impostos, futebol feminino e social', receita * 0.5 * (1 - 0.08 * efDir40(c, 'financeiro'))], ['Manutenção do estádio e do CT', (c.estadio + c.ct) * receita * 0.02], ['Categorias de base', receita * [0.01, 0.03, 0.06][c.investimentoBase]], [`Juros da dívida (${Math.round(juros * 100)}% ao ano)`, c.divida * juros], ['Patrocínios e loja: custos', dono.despesa]];
    const despesa = Math.round(linhasD.reduce((s0, [, x]) => s0 + x, 0));
    const linhasR: [string, number][] = [['Cotas de TV, bilheteria e sócios', receitaBase * [0.93, 1, 1.08][c.ingresso31 ?? 1]], ['Premiação pela campanha', premio * [0.93, 1, 1.08][c.ingresso31 ?? 1]], ['Premiação das copas', premioCopas], ['O que o financeiro e o marketing trouxeram', semDir * (multDir - 1)], ['Patrocínios e loja', dono.receita]];
    // VIDA 49: o que a diretoria entregou no ano (a receita a mais, a operação mais barata) — o dono compara com a folha.
    const entregue49 = { receita: Math.round(semDir * (multDir - 1)), economia: Math.round(receita * 0.5 * 0.08 * efDir40(c, 'financeiro')) };
    const contas41 = { receitas: linhasR.filter(([, x]) => Math.round(x) !== 0).map(([rotulo, x]) => ({ rotulo, valor: Math.round(x) })), despesas: linhasD.filter(([, x]) => Math.round(x) !== 0).map(([rotulo, x]) => ({ rotulo, valor: Math.round(x) })) };
    c.caixa += receita - despesa;
    if (c.caixa < 0) { c.divida += -c.caixa; c.caixa = 0; }
    else if (c.divida > 0 && c.caixa > receita * 0.2) { const amort = Math.min(c.divida, Math.round((c.caixa - receita * 0.2) * 0.5)); c.divida -= amort; c.caixa -= amort; }
    // 3. A torcida e o nome andam com o resultado.
    const alvoTorcida = TORCIDA_PORTE[porteDe(c.nome, c.pais)] + (divJogada - 3) * 6 + (titulo ? 8 : 0);
    c.torcida = clamp(Math.round(c.torcida * 0.85 + alvoTorcida * 0.15 + (acesso ? 3 : 0) - (queda ? 4 : 0) + [2, 0, -2][c.ingresso31 ?? 1] + 3 * efDir40(c, 'marketing') + copas49.reduce((t, x) => t + bonusDaCopa49(x).torcida, 0)));
    if (dono.rep) c.reputacao = clamp(c.reputacao + dono.rep);
    c.reputacao = clamp(Math.round(c.reputacao + copas49.reduce((t, x) => t + bonusDaCopa49(x).rep, 0) + (titulo ? 8 : 0) + (acesso ? 5 : 0) - (queda ? 7 : 0) + (posicao ? (10 - posicao) * 0.4 : 0)));
    c.historico.push({ ano: u.ano, divisao: divJogada, posicao, receita, despesa, caixa: c.caixa, forca: Math.round(forcaDaMedia(mediaDoElenco(c)) * 10) / 10, ...(titulo ? { titulo } : {}), ...(acesso ? { acesso } : {}), ...(queda ? { queda } : {}), ...(copas49.length ? { copas49 } : {}), contas41 });
    for (const x of copas49) {
      if (x.fase !== 'campeão' && x.fase !== 'vice') continue;
      const nomeC = nomeDaCompeticao(x.id);
      escrever(v, { texto: x.fase === 'campeão' ? `${oClube(c.nome).replace(/^./, k => k.toUpperCase())}, o seu clube, é campeão da ${nomeC} de ${u.ano}${x.final ? ` (final ${x.final})` : ''}. Premiação de ${fmt(x.premio)}.` : `${oClube(c.nome).replace(/^./, k => k.toUpperCase())} chegou à final da ${nomeC} de ${u.ano} e perdeu${x.final ? ` (${x.final})` : ''}. O vice rendeu ${fmt(x.premio)}.`, relevancia: x.fase === 'campeão' ? 'marco' : 'biografia', tema: 'trabalho', tom: x.fase === 'campeão' ? 'bom' : undefined });
    }
    if (c.diretoria40) c.diretoria40.entregue49 = { ano: u.ano, ...entregue49, forca: 0, lesoesEvitadas: 0, potencial: 0, torcida: Math.round(3 * efDir40(c, 'marketing')), contratados: 0, folha: folhaDaDiretoria40(c.diretoria40) };
    for (const h0 of c.historico.slice(0, -3)) delete h0.contas41;
    // VIDA 32: o estadual do ano (Brasil), com a força do elenco do dono — título com troféu próprio.
    if (c.pais === 'BR') {
      let uf: string | undefined;
      try { uf = ufDoClube(c.nome) ?? (c.fundado32 ? municipioDe(c.fundado32.municipioId).uf : undefined); } catch { uf = undefined; }
      const anosF = Object.keys(c.forcaPorAno).map(Number).filter(a => a <= u.ano).sort((a, b) => b - a);
      const fDono = anosF.length ? c.forcaPorAno[anosF[0]] : forcaDaMedia(mediaDoElenco(c));
      const camp = uf ? estadualDoAno(v, uf, u.ano, c.nome, fDono - forcaNaLigaLiga(c.nome, 'BR')) : undefined;
      if (camp) {
        c.historico[c.historico.length - 1].estadual = camp.fase;
        if (camp.fase === 'campeão') {
          c.torcida = clamp(c.torcida + 3); c.reputacao = clamp(c.reputacao + 2);
          escrever(v, { texto: `${oClube(c.nome).replace(/^./, x => x.toUpperCase())}, o seu clube, é campeão do ${nomeDaCompeticao(camp.id)} de ${u.ano}${camp.final ? ` (final: ${camp.final.placar})` : ''}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
        }
      }
    }
    if (c.historico.length > 40) c.historico.splice(0, c.historico.length - 40);
    const nomeDiv = ['', 'o estadual', 'a terceira divisão', 'a segunda divisão', 'a elite'][divJogada];
    const frase = titulo ? `Campeão! ${oClube(c.nome).replace(/^./, x => x.toUpperCase())}, o seu clube, venceu ${nomeDiv} de ${u.ano}.` : acesso ? `${oClube(c.nome).replace(/^./, x => x.toUpperCase())} subiu de divisão em ${u.ano}.` : queda ? `${oClube(c.nome).replace(/^./, x => x.toUpperCase())} foi rebaixado em ${u.ano}. A torcida protestou na porta do clube.` : `${oClube(c.nome).replace(/^./, x => x.toUpperCase())} terminou ${posicao ? `em ${posicao}º` : 'a temporada'} n${nomeDiv.slice(0, 1) === 'a' ? 'a' : 'o'} ${nomeDiv.replace(/^(o|a|as) /, '')} de ${u.ano}. Receita de ${fmt(receita)}, despesa de ${fmt(despesa)}.`;
    escrever(v, { texto: frase, relevancia: titulo || acesso || queda ? 'marco' : 'cotidiano', tema: 'trabalho', tom: titulo || acesso ? 'bom' : queda ? 'ruim' : undefined });
    // O objetivo da temporada cobrado: a torcida sabe o que foi prometido.
    if (c.objetivo === 'titulo' && !titulo || c.objetivo === 'acesso' && !acesso && !titulo || c.objetivo === 'permanencia' && queda) c.reputacao = clamp(c.reputacao - 3);
  }
  // A diretoria: a folha que não cabe na receita encolhe (sai quem ganha mais); a sobra grande de caixa vira reforço.
  const recAno = c.historico.slice(-1)[0]?.receita ?? 0;
  // VIDA 41: a diretoria só corta a folha sozinha na crise de verdade (sem caixa e com a dívida acima de uma vez e meia a
  // receita) — antes cortava todo ano em que a folha passava de 55%, desfazendo as contratações do dono.
  const crise41 = c.caixa <= 0 && c.divida > recAno * 1.5;
  if (recAno > 0) {
    const ordem = [...c.elenco].sort((a, b) => b.salario - a.salario);
    let folhaAgora = c.elenco.reduce((x, j) => x + j.salario, 0);
    const cortados: string[] = [];
    if (crise41) for (const j of ordem) { if (folhaAgora <= recAno * 0.55 || c.elenco.length <= 18) break; c.elenco.splice(c.elenco.indexOf(j), 1); folhaAgora -= j.salario; cortados.push(j.nome); }
    if (cortados.length) escrever(v, { texto: `${oClube(c.nome).replace(/^./, k => k.toUpperCase())} em crise: sem caixa e com a dívida alta, a diretoria rescindiu com ${cortados.slice(0, 3).join(', ')}${cortados.length > 3 ? ` e mais ${cortados.length - 3}` : ''} para pagar os salários em dia.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
    if (c.caixa > recAno * 1.2 && !c.conflito) {
      for (const m of mercadoDoAno(v).sort((a, b) => b.forca - a.forca).slice(0, 2)) {
        if (c.caixa - m.preco < recAno * 0.6 || c.elenco.length >= 28) break;
        c.caixa -= m.preco; c.comprados.push(m.id);
        const { preco: _p, clube: _c, ...j } = m; void _p; void _c;
        c.elenco.push(j);
      }
    }
  }
  // O assédio de fora: quem passa muito do nível que o clube consegue segurar recebe proposta de uma liga mais rica — e,
  // na maioria das vezes, vai (é o que equilibra as contas de quase todo clube). A venda entra no caixa.
  {
    const div = liga.div[c.nome] ?? 1;
    const segura = 50 + div * 5 + c.reputacao / 12 + Math.min(8, (mercado(c.pais) - 1) * 3) + 2;
    for (const j of [...c.elenco].filter(x => x.forca > segura).sort((a, b) => b.forca - a.forca).slice(0, 3)) {
      if (!r.chance(0.55) || c.elenco.length <= 18) continue;
      const valor = Math.round(valorDoJogador(j, ano) * (1 + r.next() * 0.3) / 10000) * 10000;
      const para = compradorDe(c, r);
      c.elenco.splice(c.elenco.indexOf(j), 1); c.caixa += valor;
      c.vendas.unshift({ nome: j.nome, para, valor, ano }); if (c.vendas.length > 20) c.vendas.length = 20;
      escrever(v, { texto: `${j.nome} foi vendido para ${para.startsWith('um ') ? para : `o ${para}`} por ${fmt(valor)}: a proposta de fora foi grande demais para recusar.`, relevancia: valor > 30e6 ? 'biografia' : 'cotidiano', tema: 'trabalho' });
    }
  }
  // VIDA 40: o diretor de futebol cumpre o pedido do dono no mercado (o setor, o perfil e a verba).
  const relatorio40: string[] = [];
  {
    const d = c.diretoria40?.diretores.futebol;
    // VIDA 49: sem pedido do dono, o diretor de futebol não fica parado — reforça onde o elenco está mais fraco, com uma
    // verba prudente (um décimo da receita, até metade do caixa). O pedido do dono, quando há, manda.
    const m = c.diretoria40?.mandato ?? (d ? { alvo: setorMaisFraco49(c), perfil: 'titular' as const, verba: Math.min(c.caixa * 0.5, (c.historico.slice(-1)[0]?.receita ?? 0) * 0.1) } : undefined);
    if (d && m && m.verba > 0 && !c.conflito) {
      const rec = c.historico.slice(-1)[0]?.receita ?? 0;
      const lista = mercadoDoAno(v).map(j => ({ ...j, alvo: j.pos as string, idade: ano - anoDe(j.tNasc) }));
      const desconto = 1 - 0.06 * efDir40(c, 'financeiro');
      const escolhidos = escolherNoMercado40(v, d, m, lista, c.caixa, mediaDoElenco(c), c.nome);
      const trazidos: string[] = [];
      for (const x of escolhidos) {
        const preco = Math.round(x.preco * desconto / 1e4) * 1e4;
        if (c.elenco.length >= 28 || c.caixa < preco) break;
        const teto41 = GANCHOS_CLUBE41.teto?.(v, c);
        if (rec > 0 && teto41 !== undefined && c.elenco.reduce((t, j) => t + j.salario, 0) + x.salario > rec * teto41) continue;
        c.caixa -= preco; c.comprados.push(x.id);
        const { preco: _p, clube: de, alvo: _a, idade: _i, ...j } = x; void _p; void _a; void _i;
        c.elenco.push(j);
        trazidos.push(`${j.nome} (${j.pos}, força ${j.forca}, ${de.startsWith('um') ? `de ${de}` : `do ${de}`}, ${fmt(preco)})`);
      }
      const porConta = !c.diretoria40?.mandato;
      relatorio40.push(trazidos.length ? `${d.nome}, do futebol${porConta ? ' (sem pedido seu, reforçou o setor mais fraco)' : ''}: trouxe ${trazidos.join('; ')}.` : `${d.nome}, do futebol: não achou ninguém do perfil ${porConta ? 'que o elenco pedia' : 'pedido'} dentro da verba.`);
      if (c.diretoria40) (c.diretoria40.entregue49 ??= { ano, receita: 0, economia: 0, forca: 0, lesoesEvitadas: 0, potencial: 0, torcida: 0, contratados: 0, folha: 0 }).contratados = trazidos.length;
      if (trazidos.length) escrever(v, { texto: `${oClube(c.nome).replace(/^./, k => k.toUpperCase())}: a diretoria de futebol foi ao mercado — ${trazidos.join('; ')}.`, relevancia: 'cotidiano', tema: 'trabalho' });
    }
  }
  // VIDA 31: os emprestados voltam no fim da temporada — com minutos nas pernas (crescem mais do que no banco).
  if (c.emprestados31?.length) {
    for (const e of c.emprestados31.filter(x => x.ate < ano)) {
      const j = e.jogador;
      j.forca = clamp(Math.round(j.forca + Math.max(1, (j.potencial - j.forca) * 0.25) + r.next() * 2), 30, Math.max(j.forca, j.potencial));
      c.elenco.push(j);
      escrever(v, { texto: `${j.nome} voltou do empréstimo ${e.para.startsWith('um ') ? `a ${e.para}` : `ao ${e.para}`} mais rodado: força ${j.forca}.`, relevancia: 'cotidiano', tema: 'trabalho' });
    }
    c.emprestados31 = c.emprestados31.filter(x => x.ate >= ano);
  }
  // 4. Os jogadores: um ano mais velhos, evoluem (o CT ajuda os jovens), caem com a idade, saem no fim do contrato.
  const evoluir = (j: Jogador20) => {
    const i = ano - anoDe(j.tNasc);
    if (i <= 23) j.forca = clamp(Math.round(j.forca + Math.max(0, (j.potencial - j.forca) * (0.12 + c.ct * 0.03)) + r.normal() * 1.5), 30, j.potencial);
    else if (i <= 29) j.forca = clamp(Math.round(j.forca + Math.max(0, (j.potencial - j.forca) * 0.08) + r.normal()), 30, 97);
    else j.forca = clamp(Math.round(j.forca - (i - 29) * 0.9 + r.normal()), 30, 97);
    // o que a carreira mostrou vira o novo teto (ninguém fica acima do próprio potencial)
    if (j.forca > j.potencial) j.potencial = j.forca;
  };
  c.elenco.forEach(evoluir); c.juniores.forEach(evoluir);
  // A diretoria renova quem é útil e ainda tem lenha (o dono decide o resto); quem sobra sai no fim do contrato.
  const mediaAntes = mediaDoElenco(c);
  for (const j of c.elenco) if (j.contratoAte < ano && ano - anoDe(j.tNasc) <= 31 && j.forca >= mediaAntes - 5 && r.chance(0.75)) { j.contratoAte = ano + 2; j.salario = salarioDe(j.forca, c.pais); }
  // Os juniores prontos sobem sozinhos quando o elenco precisa (a comissão técnica os chama).
  for (const j of [...c.juniores]) if (ano - anoDe(j.tNasc) >= 18 && j.forca >= mediaAntes - 6 && c.elenco.length < 26) { c.juniores.splice(c.juniores.indexOf(j), 1); j.salario = salarioDe(j.forca, c.pais) * 0.6; j.contratoAte = ano + 3; c.elenco.push(j); }
  // A folha que não cabe na receita: a diretoria não renova os mais caros (o clube não quebra por conta própria).
  const ultRec = c.historico.slice(-1)[0]?.receita ?? 0;
  if (crise41 && ultRec > 0 && c.elenco.reduce((x, j) => x + j.salario, 0) > ultRec * 0.6) for (const j of [...c.elenco].sort((a, b) => b.salario - a.salario).slice(0, 3)) if (j.contratoAte <= ano + 1 && c.elenco.length > 20) j.contratoAte = ano - 1;
  const saem = c.elenco.filter(j => j.contratoAte < ano || ano - anoDe(j.tNasc) >= 37);
  if (saem.length) {
    c.elenco = c.elenco.filter(j => !saem.includes(j));
    escrever(v, { texto: `Deixaram o clube no fim do contrato: ${saem.slice(0, 4).map(j => j.nome).join(', ')}${saem.length > 4 ? ` e mais ${saem.length - 4}` : ''}.`, relevancia: 'cotidiano', tema: 'trabalho' });
  }
  // O elenco curto se completa com jogadores livres (mais fracos) — nunca um time sem gente.
  // (com o nível que a divisão e o caixa do clube conseguem trazer de graça: um pouco abaixo do que saiu)
  while (c.elenco.length < 22) { const pos = (['GOL', 'DEF', 'MEI', 'ATA'] as Setor20[]).find(p => c.elenco.filter(j => j.pos === p).length < (p === 'GOL' ? 2 : 6)) ?? 'MEI'; c.elenco.push(novoJogador(v, c, r, pos, Math.min(mediaAntes - 3, 56 + (liga.div[c.nome] ?? 1) * 5) + r.normal() * 3, 23 + Math.floor(r.next() * 8))); }
  // 5. A base revela: novos juniores (a estrutura e o investimento dizem quantos e quão bons); os de 20 sobem ou saem.
  // VIDA 40: o diretor de base bom acha mais garotos e melhores (o ruim, piores).
  const efBase = efDir40(c, 'base');
  const novos = 2 + c.base + c.investimentoBase - 1 + (efBase > 0.3 ? 1 : 0);
  for (let k = 0; k < novos; k++) { const j = novoJovem(v, c, r); if (efBase) j.potencial = clamp(Math.round(j.potencial + 6 * efBase), j.forca, 97); c.juniores.push(j); }
  const craque = c.juniores.find(j => j.potencial >= 85 && !c.historico.some(h => h.ano === ano * 1000));
  if (craque && r.chance(0.5)) escrever(v, { texto: `Na base, ${craque.nome}, ${ano - anoDe(craque.tNasc)} anos, chama a atenção dos olheiros: potencial de seleção.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'bom' });
  c.juniores = c.juniores.filter(j => ano - anoDe(j.tNasc) <= 19).sort((a, b) => b.potencial - a.potencial).slice(0, 12);
  // 6. As obras ficam prontas.
  if (c.obra && c.obra.ate <= ano) { c[c.obra.qual] = Math.min(5, c[c.obra.qual] + 1); escrever(v, { texto: `Ficou pronta a obra ${c.obra.qual === 'estadio' ? 'do estádio' : c.obra.qual === 'ct' ? 'do centro de treinamento' : 'da base'}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' }); c.obra = undefined; }
  // 7. A força para a temporada que começa (a liga lê daqui) e o valor do clube (o patrimônio lê daqui).
  // VIDA 31: a mesa do presidente — os assuntos novos da temporada (o que ficou sem resposta cobra o seu preço).
  abrirMesa31(v, c, FERRAMENTAS31, c.historico.slice(-1)[0]?.titulo || c.historico.slice(-1)[0]?.queda ? 3 : 2);
  // VIDA 31: o técnico (e o humor dele), a química do elenco (os perfis dos que jogam) e o clima do vestiário entram na força.
  const mediaNova = mediaDoElenco(c);
  // VIDA 40: o departamento médico deixa o time mais inteiro (menos gente machucada ao longo do ano).
  const efMed = efDir40(c, 'medico');
  c.forcaPorAno[temporadaCorrente(v)] = Math.round(forcaDaMedia(mediaNova + bonusDoTecnico(c) + quimicaDoElenco(c, ano, mediaNova) + (c.moral31 ?? 0) + 3 * efMed) * 100) / 100;
  if (c.diretoria40) {
    const dir = c.diretoria40.diretores;
    // VIDA 49: cada um diz o que entregou em número (e quanto isso pesa contra o que custa).
    const ent = (c.diretoria40.entregue49 ??= { ano, receita: 0, economia: 0, forca: 0, lesoesEvitadas: 0, potencial: 0, torcida: 0, contratados: 0, folha: 0 });
    const lesoes = Math.max(1, Math.round(c.elenco.length * 0.22 * (1 - 0.5 * efMed))), lesoesSem = Math.round(c.elenco.length * 0.22);
    ent.forca = Math.round(3 * efMed * 10) / 10; // em pontos de média do elenco (a régua que o dono vê no Elenco)
    ent.lesoesEvitadas = lesoesSem - lesoes;
    ent.potencial = Math.round(6 * efBase) + (efBase > 0.3 ? 100 : 0);
    ent.folha = folhaDaDiretoria40(c.diretoria40);
    const sinal = (x: number) => (x >= 0 ? `+${x}` : `${x}`);
    if (dir.medico) relatorio40.push(`${dir.medico.nome}, médico (${leituraDoDiretor40(v, dir.medico)}): ${lesoes} jogadores passaram pelo departamento médico (sem ele, uns ${lesoesSem}); o time entra na temporada ${sinal(Math.round(3 * efMed * 10) / 10)} na média do elenco disponível.`);
    if (dir.base) relatorio40.push(`${dir.base.nome}, da base (${leituraDoDiretor40(v, dir.base)}): ${novos} garotos novos${efBase > 0.3 ? ' (um a mais pelos olheiros dele)' : ''}, com potencial ${sinal(Math.round(6 * efBase))} do que a base acharia sozinha; o melhor tem potencial ${Math.max(...c.juniores.map(j => j.potencial))}.`);
    if (dir.financeiro) relatorio40.push(`${dir.financeiro.nome}, financeiro (${leituraDoDiretor40(v, dir.financeiro)}): ${ent.economia >= 0 ? `economizou ${fmt(ent.economia)} na operação` : `a operação custou ${fmt(-ent.economia)} a mais`}; caixa de ${fmt(c.caixa)} e dívida de ${fmt(c.divida)}.`);
    if (dir.marketing) relatorio40.push(`${dir.marketing.nome}, marketing (${leituraDoDiretor40(v, dir.marketing)}): torcida ${sinal(Math.round(3 * efDir40(c, 'marketing')))} no ano (agora em ${c.torcida}).`);
    if ((dir.financeiro || dir.marketing) && ent.receita) relatorio40.push(`Financeiro e marketing juntos: ${ent.receita >= 0 ? `${fmt(ent.receita)} a mais` : `${fmt(-ent.receita)} a menos`} na receita do ano.`);
    c.diretoria40.relatorio = { ano, linhas: relatorio40 };
  }
  // O clima do vestiário passa: metade fica para o ano seguinte.
  if (c.moral31) c.moral31 = Math.round(c.moral31 * 5) / 10;
  const chaves = Object.keys(c.forcaPorAno).map(Number).sort((a, b) => a - b);
  for (const k of chaves.slice(0, Math.max(0, chaves.length - 6))) delete c.forcaPorAno[k];
  const div = liga.div[c.nome] ?? 1;
  const receitaAgora = receitaDoAno(div, c.torcida, c.estadio, c.reputacao, c.pais) * RECEITA_PORTE[porteDe(c.nome, c.pais)];
  const elenco = c.elenco.reduce((s, j) => s + valorDoJogador(j, ano), 0);
  c.valor = Math.round((receitaAgora * 1.2 + elenco * 0.6 + (c.estadio + c.ct + c.base) * 4e6 * mercado(c.pais)) / 1e5) * 1e5;
}

/* ------------------------------------------------------------------ fama */
registrarMotivoDoNome(v => {
  const c = v.clube20;
  if (!c) return undefined;
  const titulos = c.historico.filter(h => h.titulo && h.divisao === 4).length;
  return { valor: Math.min(70, c.torcida / 4 + c.reputacao / 6 + titulos * 6), fonte: 'negocio' };
});

/** Saves: o estado é opcional; o que vier quebrado sai. */
export function normalizarVida20Clube(v: Vida): void {
  const c = v.clube20;
  if (!c) return;
  if (typeof c !== 'object' || !Array.isArray(c.elenco) || typeof c.nome !== 'string') { delete v.clube20; return; }
  c.juniores ??= []; c.historico ??= []; c.forcaPorAno ??= {}; c.comprados ??= []; c.vendas ??= [];
  // VIDA 33: o patrocínio master único vira a cota master do departamento comercial; identidade e loja validadas.
  c.comercial33 = normalizarComercial33(c.comercial33) ?? novoComercial33();
  const antigo = contratoAntigo33(c.patrocinio31, anoDe(v.t));
  if (antigo && !c.comercial33.contratos.some(x => x.cota === 'master' && x.ate >= antigo.ate)) c.comercial33.contratos.push(antigo);
  delete c.patrocinio31;
  const id = normalizarIdentidade33(c.identidade33); if (id) c.identidade33 = id; else delete c.identidade33;
  const loja = normalizarLoja33(c.loja33, anoDe(v.t)); if (loja) c.loja33 = loja; else delete c.loja33;
  // VIDA 31: o clube comprado antes da mesa do presidente já abre com assuntos (sem esperar a temporada fechar).
  if (c.mesa31 === undefined && c.mesaHist31 === undefined && v.t !== undefined) abrirMesa31(v, c, FERRAMENTAS31, 2);
}
