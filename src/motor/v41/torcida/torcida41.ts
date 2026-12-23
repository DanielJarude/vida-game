/**
 * VIDA 41 · A TORCIDA COM PESO. A organizada da VIDA 40 tinha cargos e ações de uma vez por ano com efeito chapado. Aqui:
 *
 *   OS JOGOS      a temporada tem jogos de verdade: os clássicos contra os rivais da cidade (do estado, quando a cidade
 *                 só tem um clube) e os outros; em cada um, o que se faz (cantar, festa, protesto, provocar) muda o risco
 *   OS RIVAIS     cada rival tem memória: o ódio que sobe e desce, as brigas ganhas e perdidas, o último episódio, o pacto
 *   AS ALAS       a torcida não é uma só: bateria, velha guarda, a ala do bairro, a pista, os radicais — cada uma com líder,
 *                 tamanho e o apoio que dá a você; a eleição e a presidência dependem delas
 *   A CARAVANA    uma sequência de escolhas (a saída, a parada, a chegada, a volta), cada uma mudando o risco e a festa
 *   AS MARCAS     o que acontece fica: a lesão, o processo criminal de verdade, o afastamento do estádio (individual),
 *                 a torcida inteira banida (Lei 12.299/2010: até 3 anos; Lei Geral do Esporte, 2023: até 5) e a
 *                 indenização (a responsabilidade civil da organizada pelos danos dos membros, desde 2010)
 *   A ELEIÇÃO     campanha de verdade: visitar as alas, o debate na quadra, as promessas, o acordo com os radicais
 *
 * As leis e os anos estão em docs/VIDA41-PESQUISA.md. Sorteios derivados (`rngDe`): nada consome o acaso principal.
 */
import { ALVOS_TORCIDA66, type AlvoTorcida66 } from '../../v66/esporte/alvosTorcida66';
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { economiaLocal } from '../../dados/lugares';
import { artigoDoClube, clubePorNome, clubesDoPais, oClube } from '../../dados/clubes';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { pagar, vereditoDePagar } from '../../sistemas/dinheiro';
import { machucarNaBriga } from '../../sistemas/lesoes';
import { abrirProcesso } from '../../sistemas/justica';
import { sortearNome, sortearSobrenome } from '../../dados/nomes';
import { nomeGenerico40 } from '../../dados40/torcidas40';
import { GANCHOS_TORCIDA41, dadosDoGrupo40, gruposDoClube40, marcarTorcida54, torcidaAtiva40, type Torcida40 } from '../../sistemas/torcida40';
import { contarBriga60, linhaDaBriga60, NOME_DO_COMECO60, type Briga60, type ComoComecou60, type Vencedor60 } from '../../sistemas/briga60';
import { divisaoDoClube, tabelaDaUltimaTemporada } from '../../sistemas/ligas';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { fecharTemporadasAte, forcaNaTemporada19, inicioDaTemporada19, participantes19 } from '../../sistemas/ligas';
import { calendario, placarDaPartida, sorteioDaPartida } from '../../sistemas/jogosDaLiga';
import { INCIDENTES51, type Incidente51, type OpcaoIncidente51 } from './caravana51';

/* ------------------------------------------------------------------ tipos */

export type TipoAla41 = 'bateria' | 'velha' | 'bairro' | 'pista' | 'radicais';
export interface Ala41 { id: TipoAla41; nome: string; lider: string; /** 0..100: o apoio a você. */ apoio: number; /** o tamanho dentro da torcida (somam 100). */ peso: number; saiu?: number }
export interface Rival41 { clube: string; grupo: string; /** 0..100 */ odio: number; vencidas: number; perdidas: number; pactoAte?: number; ultimo?: { ano: number; texto: string } }
export type ModoJogo41 = 'cantar' | 'festa' | 'protesto' | 'provocar';
export interface Jogo41 {
  id: string; mes: number; adversario: string; casa: boolean; classico: boolean;
  feito?: { modo: ModoJogo41; placar: string; texto: string; briga?: boolean; gp?: number; gc?: number };
  /** VIDA 51: de onde vem o jogo — a liga de verdade (a mesma partida da tabela e das apostas), o estadual, um amistoso. */
  fonte?: 'liga' | 'estadual' | 'amistoso';
  /** VIDA 51: a divisão e a rodada da liga; o nome guardado do adversário (os sem catálogo levam `~`). */
  div?: number; rodada?: number; advId?: string; temp?: number;
  /** VIDA 51: o que está em jogo (a rodada que decide, o clássico que vale a liderança). */
  emJogo?: string;
}
export type TipoMarca41 = 'lesao' | 'detido' | 'processo' | 'afastado' | 'indenizacao' | 'grupo_banido' | 'cadastro' | 'racha' | 'acordo' | 'homenagem';
export interface Marca41 { tipo: TipoMarca41; ano: number; ate?: number; texto: string; valor?: number }
export interface Caravana41 {
  jogo: string; etapa: number; risco: number; festa: number; escolhas: string[]; organiza: boolean;
  /** VIDA 51: o imprevisto de cada etapa (ou nenhum) e o que ficou de cada escolha. */
  incidentes?: (string | null)[];
  ocorridos?: string[];
}
/** VIDA 51: as situações do ano da torcida (torcida51) e a memória do que já se viveu nesta vida. */
export interface S51 {
  /** O último ano em que cada situação (e cada imprevisto de caravana, `car:<id>`) apareceu. */
  vistas: Record<string, number>;
  /** O que ficou de uma escolha e pode voltar (o cambista, o político, o acordo): o ano em que ficou. */
  flags: Record<string, number>;
  ano?: number;
  abertas: { id: string; slot: number; feita?: string; texto?: string }[];
  hist: { ano: number; titulo: string; escolha: string; texto: string }[];
}
export interface Eleicao41 { ano: number; rival: string; pontos: number; feitos: string[] }
export interface T41 {
  alas: Ala41[];
  rivais: Rival41[];
  temporada?: { ano: number; jogos: Jogo41[] };
  marcas: Marca41[];
  caravana?: Caravana41;
  eleicao?: Eleicao41;
  /** A torcida inteira impedida de ir aos estádios até este ano (inclusive). */
  grupoBanidoAte?: number;
  /** O ano em que a torcida cadastrou os integrantes (a lei pede desde 2010). */
  cadastro?: number;
  /** Para a política: o tamanho da base que a torcida dá a quem a comandou (0..100). */
  base?: number;
  /** VIDA 51: as situações do ano e a memória delas. */
  s51?: S51;
  /** VIDA 60: as brigas contadas (como começou, quem saiu por cima, por quê), as últimas trinta. */
  brigas60?: Briga60[];
}

export type OpTorcida41 =
  | { o: 'torcida41'; acao: 'jogo'; id: string; modo: ModoJogo41 }
  | { o: 'torcida41'; acao: 'caravana'; id: string }
  | { o: 'torcida41'; acao: 'etapa'; escolha: string }
  | { o: 'torcida41'; acao: 'ala'; ala: TipoAla41; modo: 'aproximar' | 'enfrentar' }
  | { o: 'torcida41'; acao: 'rival'; clube: string; modo: 'pacto' | 'faixa' }
  | { o: 'torcida41'; acao: 'campanha'; modo: 'alas' | 'debate' | 'promessa' | 'radicais' }
  | { o: 'torcida41'; acao: 'advogado' }
  /** VIDA 60: a diretoria contra o rival: a escolta, o recado, o confronto marcado, a emboscada (e ir junto ou mandar). */
  | { o: 'torcida41'; acao: 'ofensiva'; modo: ModoOfensiva60; clube?: string; presenca?: 'ir' | 'mandar'; /** VIDA 66: contra o que vai a emboscada (sem dizer, a caravana). */ alvo?: AlvoTorcida66 }
  | { o: 'torcida41'; acao: 'cadastrar' };

/* ------------------------------------------------------------------ o regime da lei, por época */

export interface RegimeTorcida41 { id: 'nenhum' | 'estatuto' | 'lei12299' | 'lge'; nome: string; texto: string; banGrupo?: number; civil: boolean }
export function regimeTorcida41(ano: number, pais: string): RegimeTorcida41 {
  if (pais !== 'BR') return { id: 'nenhum', nome: 'A lei do país', texto: 'Fora do Brasil, a polícia prende quem briga e o clube pode proibir a entrada; a torcida inteira raramente responde.', civil: false };
  if (ano < 2003) return { id: 'nenhum', nome: 'Sem lei própria', texto: 'Antes do Estatuto do Torcedor (2003), quem briga responde pelo Código Penal como qualquer um: delegacia, às vezes processo. A torcida, como grupo, não responde.', civil: false };
  if (ano < 2010) return { id: 'estatuto', nome: 'Estatuto do Torcedor (Lei 10.671/2003)', texto: 'O Estatuto garante direitos ao torcedor e manda o clube zelar pela segurança. Quem briga pode ser afastado dos estádios.', civil: false };
  if (ano < 2023) return { id: 'lei12299', nome: 'Estatuto do Torcedor com a Lei 12.299/2010', texto: 'Desde 2010, a organizada responde civilmente, de forma objetiva e solidária, pelos danos que os membros causarem no estádio, nas imediações e no trajeto. A que promove tumulto pode ser impedida, com todos os membros, de ir aos jogos por até 3 anos. O cadastro dos integrantes é obrigatório.', banGrupo: 3, civil: true };
  return { id: 'lge', nome: 'Lei Geral do Esporte (Lei 14.597/2023)', texto: 'Desde junho de 2023, a Lei Geral do Esporte substituiu o Estatuto do Torcedor: a organizada responde pelos danos dos membros e pode ser impedida de ir aos jogos por até 5 anos.', banGrupo: 5, civil: true };
}

/* ------------------------------------------------------------------ as peças */

const anoV = (v: Vida) => anoDe(v.t);
const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
const arred = (x: number) => Math.round(x / 10) * 10;
const nota = (t: Torcida40, texto: string, quando: number) => { t.historico.push({ t: quando, texto }); if (t.historico.length > 40) t.historico.splice(0, t.historico.length - 40); };
const nomeNpc = (v: Vida, t: Torcida40, seed: string) => { const r = rngDe(v.id, 'torcida41_nome', t.nome, seed); return `${sortearNome(r, 'masculino', anoV(v) - r.int(22, 50), t.pais)} ${sortearSobrenome(r, t.pais)}`; };
const apelido = (n: string) => n.split(' ')[0];

const REGIOES = ['da Zona Norte', 'da Zona Leste', 'da Zona Sul', 'da Zona Oeste', 'do Centro', 'da Baixada', 'do Subúrbio'];
const RADICAIS = ['os Independentes', 'a Ala Linha de Frente', 'os Brutos', 'a Resistência', 'os Inimigos do Silêncio'];
const PISTA = ['a Pista', 'a Ala Jovem', 'a Geração Nova', 'a Rapaziada da Grade'];

/** As alas de uma torcida: as mesmas a cada leitura (derivadas do nome do grupo). */
export function alasIniciais41(v: Vida, t: Torcida40): Ala41[] {
  const r = rngDe('torcida41_alas', t.clube, t.nome);
  const pesos = [18 + r.int(0, 6), 16 + r.int(0, 8), 22 + r.int(0, 10), 18 + r.int(0, 8)];
  const resto = Math.max(8, 100 - pesos.reduce((s, x) => s + x, 0));
  const tipos: TipoAla41[] = ['bateria', 'velha', 'bairro', 'pista', 'radicais'];
  const nomes = ['a Bateria', 'a Velha Guarda', `a Ala ${r.pick(REGIOES)}`, r.pick(PISTA), r.pick(RADICAIS)];
  return tipos.map((id, k) => ({ id, nome: nomes[k], lider: nomeNpc(v, t, `ala_${id}`), apoio: 30 + r.int(0, 20), peso: k < 4 ? pesos[k] : resto }));
}

/** Os rivais de um clube: os outros clubes da mesma cidade (o clássico); sem eles, os do mesmo estado ou região. */
export function rivaisDoClube41(clube: string, pais: string): string[] {
  const c = clubePorNome(clube, pais);
  if (!c) return [];
  const todos = clubesDoPais(pais).filter(x => x.nome !== clube);
  const ordem = (xs: typeof todos) => [...xs].sort((a, b) => (b.porte === 'grande' ? 2 : b.porte === 'tradicional' ? 1 : 0) - (a.porte === 'grande' ? 2 : a.porte === 'tradicional' ? 1 : 0) || a.nome.localeCompare(b.nome));
  const mesmaCidade = ordem(todos.filter(x => x.cidade === c.cidade));
  if (mesmaCidade.length) return mesmaCidade.slice(0, 3).map(x => x.nome);
  const uf = c.cidade.split('-').pop();
  const mesmoEstado = uf && !c.cidade.includes(':') ? ordem(todos.filter(x => x.cidade.endsWith(`-${uf}`))) : [];
  return (mesmoEstado.length ? mesmoEstado : ordem(todos.filter(x => x.porte === c.porte))).slice(0, 2).map(x => x.nome);
}

/** O nome da organizada rival (a maior do clube no ano; antes dela, a uniformizada). */
export function grupoRival41(clube: string, pais: string, ano: number): string {
  const gs = gruposDoClube40(clube, pais, ano);
  const g = gs.find(x => x.porte === 'grande') ?? gs[0];
  return g ? g.nome : nomeGenerico40(clube, pais, artigoDoClube(clube));
}

/** O estado da torcida desta vida (criado na primeira leitura; as alas e os rivais nascem com ele). */
export function t41De(v: Vida, t: Torcida40): T41 {
  if (!t.t41) {
    const ano = anoV(v);
    t.t41 = { alas: alasIniciais41(v, t), rivais: rivaisDoClube41(t.clube, t.pais).map(c => ({ clube: c, grupo: grupoRival41(c, t.pais, ano), odio: 45, vencidas: 0, perdidas: 0 })), marcas: [] };
  }
  return t.t41;
}

/** A força do clube na liga (0..1), pela última tabela; sem tabela, meio a meio. */
function forcaRel(v: Vida, clube: string, pais: string): number {
  try {
    const nivel = divisaoDoClube(v, clube, pais);
    const tab = nivel >= 2 ? tabelaDaUltimaTemporada(v, pais, nivel) : undefined;
    const pos = tab ? tab.linhas.findIndex(l => l[0] === clube) + 1 : 0;
    return tab && pos > 0 ? 1 - (pos - 1) / Math.max(1, tab.linhas.length - 1) : 0.5;
  } catch { return 0.5; }
}

/** VIDA 51: o mês de uma rodada da liga (no Brasil, o estadual vai até março e a liga corre de abril a dezembro). */
const mesDaRodada51 = (k: number, n: number, pais: string) => (pais === 'BR' ? 4 + Math.floor((k * 9) / Math.max(1, n)) : 1 + Math.floor((k * 12) / Math.max(1, n)));
const nomeLimpo51 = (c: string) => c.replace(/^~/, '');
/** A temporada da liga que corre no ano da torcida (a que a virada do ano vai fechar). */
export const anoDaLiga51 = (v: Vida) => anoDe(v.t + 6);

/** VIDA 51: as partidas do clube na liga do ano — o calendário de verdade (o mesmo da tabela, das apostas e da Loteca). */
export function partidasDoClube51(v: Vida, clube: string, pais: string, ano: number): { div: number; total: number; jogos: { rodada: number; casa: boolean; adv: string; mes: number }[] } | undefined {
  try {
    const ini = inicioDaTemporada19(v, pais, ano);
    const div = ini.div[clube];
    if (!div || div < 2) return undefined;
    const nomes = participantes19(v, pais, ano, div, ini.div);
    if (!nomes.includes(clube)) return undefined;
    const cal = calendario([...nomes].sort(), rngDe(v.id, 'calendario19', pais, ano, div));
    const jogos: { rodada: number; casa: boolean; adv: string; mes: number }[] = [];
    cal.forEach((rd, k) => { for (const [a, b] of rd) if (a === clube || b === clube) jogos.push({ rodada: k, casa: a === clube, adv: a === clube ? b : a, mes: mesDaRodada51(k, cal.length, pais) }); });
    return { div, total: cal.length, jogos };
  } catch { return undefined; }
}

/** VIDA 51: o placar de verdade de uma partida da liga (a força de cada clube na temporada e o sorteio da partida). */
export function placarReal51(v: Vida, pais: string, ano: number, div: number, casa: string, fora: string): [number, number] {
  const forma = inicioDaTemporada19(v, pais, ano).forma;
  return placarDaPartida(sorteioDaPartida(v.id, pais, ano, div, casa, fora), forcaNaTemporada19(v, pais, ano, div, casa, forma), forcaNaTemporada19(v, pais, ano, div, fora, forma));
}

/**
 * Os jogos da temporada (oito). VIDA 51: quando o clube está numa liga simulada, são as partidas DELE no calendário da
 * liga — os clássicos que caem na mesma divisão (turno e returno), espalhados pelo ano até a última rodada — com o placar
 * de verdade (o que entra na tabela). O rival de outra divisão vira o clássico do estadual. Sem liga, como antes.
 */
export function jogosDoAno41(v: Vida, t: Torcida40): Jogo41[] {
  const x = t41De(v, t);
  const ano = anoV(v);
  if (x.temporada?.ano === ano) return x.temporada.jogos;
  const r = rngDe(v.id, 'torcida41_jogos', t.clube, ano);
  const rivais = x.rivais.map(y => y.clube);
  // A temporada da liga que o ano fecha (a mesma régua do atleta: a virada do ano fecha a temporada de `v.t + 6`).
  const anoL = anoDaLiga51(v);
  try { fecharTemporadasAte(v, t.pais, anoL - 1); } catch { /* país sem liga simulada */ }
  const liga = partidasDoClube51(v, t.clube, t.pais, anoL);
  if (liga) {
    const lista: Omit<Jogo41, 'id'>[] = [];
    const doLiga = (p: (typeof liga.jogos)[number], classico: boolean, emJogo?: string): Omit<Jogo41, 'id'> => ({ adversario: nomeLimpo51(p.adv), advId: p.adv, casa: p.casa, classico, mes: p.mes, fonte: 'liga', div: liga.div, rodada: p.rodada, temp: anoL, ...(emJogo ? { emJogo } : {}) });
    const usados = new Set<number>();
    for (const rv of rivais.slice(0, 2)) for (const p of liga.jogos.filter(y => y.adv === rv)) { lista.push(doLiga(p, true, 'O clássico da liga: três pontos e a cidade.')); usados.add(p.rodada); }
    // O clássico do estadual com o rival que está em outra divisão (no Brasil).
    if (t.pais === 'BR') for (const rv of rivais.slice(0, 2).filter(c => !liga.jogos.some(y => y.adv === c))) {
      if (lista.length >= 3) break;
      lista.push({ adversario: rv, advId: rv, casa: ano % 2 === 0, classico: true, mes: 2 + r.int(0, 1), fonte: 'estadual', emJogo: 'O clássico do estadual: a liga é outra, a rivalidade não.' });
    }
    // A última rodada: o jogo que fecha a tabela.
    const ultima = liga.jogos[liga.jogos.length - 1];
    const resto = liga.jogos.filter(p => !usados.has(p.rodada) && p !== ultima);
    const faltam = Math.max(0, 7 - lista.length);
    for (let k = 0; k < faltam && resto.length; k++) { const i = Math.min(resto.length - 1, Math.floor(((k + 0.5) * resto.length) / faltam)); lista.push(doLiga(resto[i], false)); }
    if (ultima && !usados.has(ultima.rodada)) lista.push(doLiga(ultima, rivais.includes(ultima.adv), 'A última rodada: é aqui que a tabela fecha.'));
    const jogos = lista.sort((a, b) => a.mes - b.mes || (a.rodada ?? -1) - (b.rodada ?? -1)).slice(0, 8);
    x.temporada = { ano, jogos: jogos.map((j, k) => ({ ...j, id: `${ano}_${k}` })) };
    return x.temporada.jogos;
  }
  const outros = clubesDoPais(t.pais).filter(c => c.nome !== t.clube && !rivais.includes(c.nome)).map(c => c.nome);
  const lista: Omit<Jogo41, 'id' | 'mes'>[] = [];
  for (const rv of rivais.slice(0, 2)) { lista.push({ adversario: rv, casa: true, classico: true }); lista.push({ adversario: rv, casa: false, classico: true }); }
  while (lista.length < 8 && outros.length) { const k = r.int(0, outros.length - 1); lista.push({ adversario: outros.splice(k, 1)[0], casa: lista.length % 2 === 0, classico: false }); }
  const meses = [...Array(lista.length)].map(() => r.int(1, 12)).sort((a, b) => a - b);
  const jogos = lista.map(j => ({ j, k: r.next() })).sort((a, b) => a.k - b.k).map(y => y.j);
  x.temporada = { ano, jogos: jogos.map((j, k) => ({ ...j, id: `${ano}_${k}`, mes: meses[k] })) };
  return x.temporada.jogos;
}

/**
 * VIDA 51: o momento do clube no ano — a tabela da liga até a rodada do último jogo que a torcida viveu (a mesma conta da
 * tabela que fecha o ano). Antes do primeiro jogo, o que o ano passado deixou.
 */
export interface Momento51 { rodada: number; total: number; pos: number; n: number; div: number; ultimos: ('v' | 'e' | 'd')[]; pontos: number; jogos: number }
const CACHE51 = new Map<string, Momento51 | undefined>();
export function momentoDoClube51(v: Vida, t: Torcida40): Momento51 | undefined {
  const x = t41De(v, t);
  const ano = anoV(v);
  const feitos = (x.temporada?.ano === ano ? x.temporada.jogos : []).filter(j => j.feito && j.fonte === 'liga');
  const ate = feitos.reduce((m, j) => Math.max(m, j.rodada ?? -1), -1);
  const anoL = feitos[0]?.temp ?? anoDaLiga51(v);
  const chave = `${v.id}|${t.clube}|${t.pais}|${anoL}|${ate}`;
  if (CACHE51.has(chave)) return CACHE51.get(chave);
  let m: Momento51 | undefined;
  try {
    const ini = inicioDaTemporada19(v, t.pais, anoL);
    const div = ini.div[t.clube];
    if (div && div >= 2 && ate >= 0) {
      const nomes = participantes19(v, t.pais, anoL, div, ini.div);
      const cal = calendario([...nomes].sort(), rngDe(v.id, 'calendario19', t.pais, anoL, div));
      const f = new Map(nomes.map(c => [c, forcaNaTemporada19(v, t.pais, anoL, div, c, ini.forma)]));
      const pts = new Map<string, [number, number, number]>(nomes.map(c => [c, [0, 0, 0]]));
      const meus: ('v' | 'e' | 'd')[] = [];
      for (let k = 0; k <= ate && k < cal.length; k++) for (const [a, b] of cal[k]) {
        const [ga, gb] = placarDaPartida(sorteioDaPartida(v.id, t.pais, anoL, div, a, b), f.get(a)!, f.get(b)!);
        const pa = pts.get(a)!, pb = pts.get(b)!;
        pa[0] += ga > gb ? 3 : ga === gb ? 1 : 0; pb[0] += gb > ga ? 3 : ga === gb ? 1 : 0;
        pa[1] += ga - gb; pb[1] += gb - ga; pa[2] += ga; pb[2] += gb;
        if (a === t.clube) meus.push(ga > gb ? 'v' : ga === gb ? 'e' : 'd');
        if (b === t.clube) meus.push(gb > ga ? 'v' : ga === gb ? 'e' : 'd');
      }
      const ordem = [...pts.entries()].sort((p, q) => q[1][0] - p[1][0] || q[1][1] - p[1][1] || q[1][2] - p[1][2]).map(e => e[0]);
      m = { rodada: ate + 1, total: cal.length, pos: ordem.indexOf(t.clube) + 1, n: nomes.length, div, ultimos: meus.slice(-5), pontos: pts.get(t.clube)![0], jogos: meus.length };
    }
  } catch { m = undefined; }
  if (CACHE51.size > 60) CACHE51.clear();
  CACHE51.set(chave, m);
  return m;
}

/* ------------------------------------------------------------------ VIDA 51: os imprevistos da caravana */

/** As escolhas de uma etapa: as do imprevisto, se houve um; senão, as de sempre. */
export function opcoesDaEtapa51(c: Caravana41, k: number, classico: boolean): (OpcaoIncidente51 | EtapaCaravana41['opcoes'][number])[] {
  const inc = c.incidentes?.[k] ? INCIDENTES51.find(i => i.id === c.incidentes![k]) : undefined;
  const ops = inc ? inc.opcoes : ETAPAS_CARAVANA41[k]?.opcoes ?? [];
  return ops.filter(o => (o.so === 'classico' ? classico : o.so === 'organiza' ? c.organiza : true));
}
export const incidenteDaEtapa51 = (c: Caravana41, k: number): Incidente51 | undefined => (c.incidentes?.[k] ? INCIDENTES51.find(i => i.id === c.incidentes![k]) : undefined);

function sortearIncidentes51(v: Vida, x: T41, j: Jogo41, organiza: boolean): (string | null)[] {
  const ano = anoV(v);
  const r = rngDe(v.id, 'caravana51', j.id, ano);
  const vistas = s51De(x).vistas;
  return [0, 1, 2, 3].map(k => {
    if (!r.chance(0.6)) return null;
    const pool = INCIDENTES51.filter(i => i.etapa === k && (!i.so || (i.so === 'classico' ? j.classico : organiza)) && ano >= (i.anoMin ?? 0) && ano <= (i.anoMax ?? 9999));
    // O que ainda não se viveu nesta vida vem antes; o já vivido volta só depois de uns anos.
    const novos = pool.filter(i => vistas[`car:${i.id}`] === undefined || ano - vistas[`car:${i.id}`] >= 3);
    const de = novos.length ? novos : pool;
    if (!de.length) return null;
    const i = de[r.int(0, de.length - 1)];
    vistas[`car:${i.id}`] = ano;
    return i.id;
  });
}

export function s51De(x: T41): S51 {
  return (x.s51 ??= { vistas: {}, flags: {}, abertas: [], hist: [] });
}

export const grupoBanido41 = (v: Vida, x?: T41) => (x?.grupoBanidoAte ?? -1) >= anoV(v);
const afastado = (v: Vida, t: Torcida40) => t.banidoAte !== undefined && v.t < t.banidoAte;

/* ------------------------------------------------------------------ as consequências */

/**
 * A briga e o que fica dela. `intensa`: a emboscada na estrada, o confronto marcado. A lei da época decide o que vem:
 * o afastamento individual, o processo criminal, a indenização (desde 2010) e a torcida inteira banida.
 *
 * VIDA 60: a briga é uma CENA (`sistemas/briga60`): como começou (a saída, a arquibancada, o posto, a emboscada deles, a
 * emboscada nossa, o confronto marcado), quantos eram, quem saiu por cima e por quê, os feridos dos dois lados. O que vem
 * da lei continua aqui. A ação planejada (a emboscada nossa, o confronto marcado) pesa mais na Justiça: quem arma responde.
 */
export interface OpcoesBriga60 { tipo?: ComoComecou60; /** Você estava lá (a diretoria pode mandar sem ir). */ presente?: boolean; /** O preparo de quem armou (0..1). */ preparo?: number }
const PORTE_DO_GRUPO60 = { grande: 1.35, media: 1, pequena: 0.65 } as const;
const POLICIA_POR_TIPO60: Record<ComoComecou60, number> = { saida: 0.75, arquibancada: 0.8, posto: 0.15, emboscada_deles: 0.1, emboscada_nossa: 0.1, marcada: 0.1 };
const ULTIMO60: Record<ComoComecou60, Record<Vencedor60, string>> = {
  saida: { nos: 'a confusão na saída que vocês dominaram', eles: 'a confusão na saída em que vocês correram', ninguem: 'a confusão na saída que a polícia separou' },
  arquibancada: { nos: 'a briga na arquibancada em que vocês levaram a melhor', eles: 'a briga na arquibancada em que vocês apanharam', ninguem: 'a briga na arquibancada que a polícia separou' },
  posto: { nos: 'o encontro no posto, em que vocês dominaram', eles: 'o encontro no posto, em que vocês apanharam', ninguem: 'o encontro no posto que a polícia separou' },
  emboscada_deles: { nos: 'a emboscada deles na estrada, que vocês reverteram', eles: 'a emboscada deles na estrada, em que vocês apanharam', ninguem: 'a emboscada deles na estrada, que a polícia interrompeu' },
  emboscada_nossa: { nos: 'a emboscada que vocês armaram e que deu certo', eles: 'a emboscada que vocês armaram e que deu errado', ninguem: 'a emboscada que vocês armaram e que a polícia interrompeu' },
  marcada: { nos: 'o confronto marcado em que vocês levaram a melhor', eles: 'o confronto marcado em que vocês apanharam', ninguem: 'o confronto marcado que a polícia dispersou' }
};
export function brigar41(v: Vida, t: Torcida40, rival: Rival41 | undefined, intensa: boolean, organizador: boolean, extra: OpcoesBriga60 = {}): string {
  const x = t41De(v, t);
  const ano = anoV(v);
  const r = rngDe(v.id, 'torcida41_briga', v.t, t.brigas, rival?.clube ?? '');
  const reg = regimeTorcida41(ano, t.pais);
  t.brigas++;
  const tipo = extra.tipo ?? (intensa ? 'posto' : 'saida');
  const presente = extra.presente !== false;
  const planejada = tipo === 'emboscada_nossa' || tipo === 'marcada';
  v.mente.estresse = clamp(v.mente.estresse + Math.round((intensa ? 10 : 6) * (presente ? 1 : 0.4)));
  const radicais = x.alas.find(a => a.id === 'radicais')?.apoio ?? 40;
  const escolta = v.fatos['torcida60:escolta'] === ano;
  const porte = rival ? PORTE_DO_GRUPO60[dadosDoGrupo40(rival.clube, rival.grupo)?.porte ?? 'media'] : 1;
  const { briga, cena } = contarBriga60({
    tipo, contra: rival?.grupo, socios: t.gestao?.socios ?? 800, porteDeles: porte, radicais, odio: rival?.odio ?? 40,
    preparo: clamp(0.4 + (extra.preparo ?? 0) + (escolta ? 0.2 : 0) + (v.fatos['torcida404:reuniao_pm'] === ano ? 0.08 : 0), 0, 1),
    escolta, policia: POLICIA_POR_TIPO60[tipo] * (ano < 1990 ? 0.6 : 1), ano, presente, r
  });
  const ganhou = briga.vencedor === 'nos';
  const partes: string[] = [...cena];
  if (rival) {
    rival.odio = clamp(rival.odio + (intensa ? 15 : 8));
    if (briga.vencedor === 'nos') rival.vencidas++; else if (briga.vencedor === 'eles') rival.perdidas++;
    rival.ultimo = { ano, texto: ULTIMO60[tipo][briga.vencedor] };
    delete rival.pactoAte;
  }
  // O que a briga deixa para o ano: quem perdeu pede troco; quem ganhou espera a resposta (`torcida51`: o troco, a emboscada deles).
  const flags = s51De(x).flags;
  if (briga.vencedor === 'eles') flags['perdeu_briga'] = ano; else if (briga.vencedor === 'nos') flags['ganhou_briga'] = ano;
  // Os radicais gostam de quem não corre; a velha guarda, não.
  for (const a of x.alas) if (a.id === 'radicais') a.apoio = clamp(a.apoio + (ganhou ? 6 : briga.vencedor === 'ninguem' ? 3 : 1)); else if (a.id === 'velha') a.apoio = clamp(a.apoio - (planejada ? 7 : 4));
  t.reputacao = clamp(t.reputacao + (ganhou ? 4 : briga.vencedor === 'ninguem' ? 2 : 1));
  // O corpo (só de quem estava lá).
  const lesao = presente ? machucarNaBriga(v, r, intensa ? 2 : 1) : undefined;
  if (lesao) { partes.push('Você voltou com as marcas no corpo.'); x.marcas.push({ tipo: 'lesao', ano, texto: `Machucado numa briga${rival ? ` com a ${rival.grupo}` : ''}.` }); }
  // A polícia (de quem estava lá: quem mandou de longe responde depois, se alguém falar).
  const detido = presente && r.chance((intensa ? 0.25 : 0.12) + (organizador ? 0.06 : 0) + (planejada ? 0.1 : 0));
  if (detido) {
    const anos = reg.id === 'nenhum' ? 0 : reg.id === 'estatuto' ? 1 : r.int(1, 3);
    if (anos) {
      t.banidoAte = Math.max(t.banidoAte ?? 0, v.t + anos * 12);
      x.marcas.push({ tipo: 'afastado', ano, ate: ano + anos, texto: `Afastado dos estádios por ${anos} ano${anos > 1 ? 's' : ''} (${reg.nome}).` });
      partes.push(`A polícia levou você; o juiz afastou você dos estádios por ${anos} ano${anos > 1 ? 's' : ''}.`);
    } else { x.marcas.push({ tipo: 'detido', ano, texto: 'Uma noite na delegacia depois de uma briga de torcida.' }); partes.push('Você passou a noite na delegacia.'); }
    // O processo criminal (adulto; o mais grave vira processo de verdade, com juiz, promotor e sentença).
    if (idade(v) >= 18 && r.chance(planejada ? 0.7 : intensa ? 0.5 : 0.2) && !v.justica?.processo && !v.justica?.prisao) {
      abrirProcesso(v, r, 'violencia');
      x.marcas.push({ tipo: 'processo', ano, texto: planejada ? 'Processo criminal por uma briga de torcida planejada.' : 'Processo criminal por lesão corporal numa briga de torcida.' });
      partes.push(planejada ? 'O Ministério Público ofereceu denúncia: a briga era planejada, e quem planeja responde por mais.' : 'O Ministério Público ofereceu denúncia: agora é processo.');
    }
    escrever(v, { texto: `Detido numa briga de torcida, ${t.nome}.${anos ? ` ${anos} ano${anos > 1 ? 's' : ''} longe dos estádios.` : ''}`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
  }
  // A responsabilidade civil da organizada (desde 2010): o dano é pago pela torcida — e por quem organizou.
  if (reg.civil && r.chance(planejada ? 0.8 : intensa ? 0.6 : 0.3)) {
    const valor = arred((intensa ? 40000 : 12000) * custo(v) * (0.6 + r.next()));
    if (t.gestao) t.gestao.caixa -= valor;
    if (organizador) { const parte = arred(valor * 0.3); pagar(v, parte); partes.push(`A Justiça mandou a torcida indenizar os feridos e o que foi quebrado; como organizador, você pagou ${dinheiro(parte)} da sua parte.`); }
    else partes.push('A Justiça mandou a torcida indenizar os feridos e o que foi quebrado.');
    x.marcas.push({ tipo: 'indenizacao', ano, valor, texto: `A torcida condenada a indenizar os danos de uma briga (${reg.nome}).` });
  }
  // A torcida inteira banida (só nas brigas graves, com a lei de 2010 em diante; o cadastro em dia ajuda na defesa).
  if (reg.banGrupo && intensa && r.chance((x.cadastro ? 0.12 : 0.22) + (planejada ? 0.1 : 0))) {
    const anos = r.int(1, reg.banGrupo);
    x.grupoBanidoAte = Math.max(x.grupoBanidoAte ?? 0, ano + anos - 1);
    x.marcas.push({ tipo: 'grupo_banido', ano, ate: ano + anos - 1, texto: `A ${t.nome} impedida de ir aos estádios por ${anos} ano${anos > 1 ? 's' : ''}, com todos os membros (${reg.nome}).` });
    if (t.gestao) { t.gestao.humor = clamp(t.gestao.humor - 15); t.gestao.socios = Math.round(t.gestao.socios * 0.8); }
    partes.push(`O Ministério Público pediu e a Justiça proibiu a ${t.nome} inteira de ir aos estádios por ${anos} ano${anos > 1 ? 's' : ''}.`);
    escrever(v, { texto: `A ${t.nome} foi banida dos estádios por ${anos} ano${anos > 1 ? 's' : ''} depois de uma briga.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
  }
  if (x.marcas.length > 40) x.marcas.splice(0, x.marcas.length - 40);
  // A cena fica guardada: a torcida lembra quem começou, quem levou a melhor e por quê.
  (x.brigas60 ??= []).push({ ...briga, ano, clube: rival?.clube, texto: partes.join(' ') });
  if (x.brigas60.length > 30) x.brigas60.splice(0, x.brigas60.length - 30);
  nota(t, linhaDaBriga60({ ...briga, ano, texto: '' }), v.t);
  if (intensa || planejada) escrever(v, { texto: `${NOME_DO_COMECO60[tipo].replace(/^./, c => c.toUpperCase())}${rival ? `, com a ${rival.grupo}` : ''}: ${ganhou ? 'a torcida levou a melhor' : briga.vencedor === 'eles' ? 'a torcida levou a pior' : 'a polícia separou os dois lados'}.`, relevancia: 'biografia', tema: 'escolha', tom: ganhou ? 'neutro' : 'ruim' });
  return partes.join(' ');
}

/* ------------------------------------------------------------------ os jogos */

export const MODOS41: Record<ModoJogo41, { nome: string; sobre: string; cargo: number }> = {
  cantar: { nome: 'Cantar o jogo inteiro', sobre: 'De pé, com a bateria: o que a torcida existe para fazer.', cargo: 0 },
  festa: { nome: 'Fazer a festa (bandeirão, sinalizador de papel, faixas)', sobre: 'Custa e dá nome; a arquibancada inteira sente.', cargo: 1 },
  protesto: { nome: 'Protestar contra a diretoria', sobre: 'Faixas e silêncio: se o time vai mal, a torcida aplaude; a diretoria do clube não esquece.', cargo: 0 },
  provocar: { nome: 'Provocar o rival', sobre: 'Só no clássico: os radicais adoram, o risco de briga dispara.', cargo: 0 }
};

function placar(r: Rng, forca: number, casa: boolean): { gp: number; gc: number } {
  const ataque = 0.9 + forca * 1.1 + (casa ? 0.35 : 0);
  const defesa = 1.5 - forca * 0.8 + (casa ? -0.2 : 0.15);
  const p = (m: number) => { let n = 0; let acc = Math.exp(-m), s = acc; const u = r.next(); while (u > s && n < 7) { n++; acc *= m / n; s += acc; } return n; };
  return { gp: p(Math.max(0.3, ataque)), gc: p(Math.max(0.3, defesa)) };
}

/* ------------------------------------------------------------------ a caravana em etapas */

export interface EtapaCaravana41 { id: string; titulo: string; opcoes: { id: string; nome: string; risco: number; festa: number; custo?: number; so?: 'classico' }[] }
export const ETAPAS_CARAVANA41: EtapaCaravana41[] = [
  { id: 'saida', titulo: 'A saída', opcoes: [
    { id: 'escolta', nome: 'No horário combinado com a PM, com escolta', risco: -0.06, festa: 0, custo: 1.2 },
    { id: 'madrugada', nome: 'De madrugada, por conta própria', risco: 0.05, festa: 1 },
    { id: 'vans', nome: 'Em vans, cada uma por um caminho', risco: 0.02, festa: -1, custo: 0.8 }
  ] },
  { id: 'parada', titulo: 'A parada na estrada', opcoes: [
    { id: 'posto', nome: 'No posto combinado, sem descer todo mundo', risco: -0.03, festa: 0 },
    { id: 'cidade', nome: 'Na cidade do rival, para cantar na porta', risco: 0.1, festa: 2, so: 'classico' },
    { id: 'direto', nome: 'Seguir direto, sem parar', risco: -0.02, festa: -1 }
  ] },
  { id: 'chegada', titulo: 'A chegada', opcoes: [
    { id: 'cedo', nome: 'Entrar cedo no setor visitante', risco: -0.03, festa: 0 },
    { id: 'cortejo', nome: 'Caminhar cantando até o estádio', risco: 0.05, festa: 2 },
    { id: 'bar', nome: 'Parar num bar perto do estádio', risco: 0.04, festa: 1 }
  ] },
  { id: 'volta', titulo: 'A volta', opcoes: [
    { id: 'esperar', nome: 'Esperar a escolta e sair junto', risco: -0.05, festa: 0 },
    { id: 'antes', nome: 'Sair antes do apito final', risco: -0.02, festa: -1 },
    { id: 'encarar', nome: 'Ficar e encarar quem aparecer', risco: 0.12, festa: 1 }
  ] }
];

/* ------------------------------------------------------------------ VIDA 60 · a diretoria contra o rival */

export type ModoOfensiva60 = 'escolta' | 'recado' | 'marcar' | 'emboscada';
/**
 * O que a diretoria pode fazer contra a torcida rival, dito antes (Manual §9): quem pode, o que custa, o que muda e o que
 * pode dar errado. Preço-base em reais de São Paulo (o custo local multiplica). A emboscada e o confronto marcado são da
 * vice-presidência em diante: o diretor reforça a escolta e manda o recado; quem arma a briga é quem responde por ela.
 */
export const OFENSIVAS60: Record<ModoOfensiva60, { nome: string; cargo: number; preco: number; minOdio: number; sobre: string; risco: string }> = {
  escolta: { nome: 'Reforçar a escolta da caravana', cargo: 3, preco: 2500, minOdio: 0, sobre: 'Os veteranos vão junto e a polícia é avisada do trajeto. Neste ano, o risco de briga na estrada cai e, se a rival armar uma emboscada, a caravana não está desprevenida.', risco: 'Não mexe no ódio. A velha guarda gosta; os radicais acham fraqueza.' },
  recado: { nome: 'Mandar um recado à rival', cargo: 3, preco: 800, minOdio: 30, sobre: 'Um grupo pequeno vai de madrugada ao bairro da rival, picha o muro e some. O ódio sobe e os radicais gostam.', risco: 'Em três de dez vezes alguém vê e vira confusão, com o seu grupo em desvantagem.' },
  marcar: { nome: 'Marcar o confronto', cargo: 4, preco: 3000, minOdio: 55, sobre: 'Dia, hora e lugar combinados com a rival, longe da polícia. Os dois lados levam muita gente: leva a melhor quem levar mais e chegar mais preparado.', risco: 'Quem organiza responde mais na Justiça (denúncia, indenização, a torcida banida). Dá para ir junto ou mandar.' },
  emboscada: { nome: 'Armar uma emboscada', cargo: 4, preco: 6000, minOdio: 60, sobre: 'Seguir o ônibus da rival e fechá-lo num trecho sem câmera. A surpresa dá uma vantagem grande, o ódio dispara e a rival vai querer o troco.', risco: 'A Justiça trata como briga planejada: a denúncia é mais provável e uma delação pode derrubar a diretoria. Dá para ir junto ou mandar.' }
};
export const precoOfensiva60 = (v: Vida, modo: ModoOfensiva60) => arred(OFENSIVAS60[modo].preco * custo(v));

/** O tipo da briga que vem do jogo: a caravana pode cair numa emboscada deles; a saída, na confusão de sempre. */
function tipoNatural60(v: Vida, j: Jogo41, rv: Rival41 | undefined, caravana: boolean, modo: ModoJogo41): ComoComecou60 {
  const r = rngDe(v.id, 'torcida60:tipo', j.id);
  if (caravana) return rv && rv.odio >= 50 && r.chance(v.fatos['torcida60:escolta'] === anoV(v) ? 0.25 : 0.45) ? 'emboscada_deles' : 'posto';
  if (modo === 'provocar') return r.chance(0.5) ? 'arquibancada' : 'saida';
  return r.chance(0.3) ? 'arquibancada' : 'saida';
}

/* ------------------------------------------------------------------ disponibilidade */

const CAMPANHA41 = { alas: 'Visitar as alas, uma por uma', debate: 'O debate na quadra', promessa: 'Prometer caravana de graça (do seu bolso)', radicais: 'Fechar com os radicais' } as const;
export const NOMES_CAMPANHA41 = CAMPANHA41;
export const anoDeEleicao41 = (ano: number) => ano % 2 === 0;
const precoJogo = (v: Vida) => arred(150 * custo(v));
const precoFesta = (v: Vida) => arred(400 * custo(v));
const precoCaravana = (v: Vida, organiza: boolean, k = 1) => arred((organiza ? 900 : 600) * custo(v) * k);
export const precoPromessa41 = (v: Vida) => arred(6000 * custo(v));
export const precoAdvogado41 = (v: Vida) => arred(5000 * custo(v));

export function disponibilidadeTorcida41(v: Vida, op: OpTorcida41): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const t = torcidaAtiva40(v);
  if (!t) return bloqueio('incompativel', 'Você não é de nenhuma torcida organizada.');
  const x = t41De(v, t);
  const ano = anoV(v);
  switch (op.acao) {
    case 'jogo': {
      const j = jogosDoAno41(v, t).find(y => y.id === op.id);
      if (!j) return bloqueio('impossivel', 'Esse jogo não está no calendário.');
      if (j.feito) return bloqueio('incompativel', 'Esse jogo já foi.');
      if (!j.casa) return bloqueio('incompativel', 'Fora de casa, vai-se de caravana.');
      if (afastado(v, t)) return bloqueio('incompativel', 'Você está afastado dos estádios por decisão da Justiça.');
      const m = MODOS41[op.modo];
      if (op.modo === 'provocar' && !j.classico) return bloqueio('incompativel', 'Provocação é coisa de clássico.');
      if (op.modo === 'festa' && grupoBanido41(v, x)) return bloqueio('incompativel', 'A torcida está banida: sem faixa, sem bandeirão, sem bateria.');
      if (t.cargo < m.cargo) return bloqueio('requisito', 'A festa quem puxa é a bateria e a diretoria.');
      return vereditoDePagar(v, op.modo === 'festa' ? precoFesta(v) : precoJogo(v), 'Custa');
    }
    case 'caravana': {
      if (x.caravana) return bloqueio('incompativel', 'Já há uma caravana na estrada: termine-a.');
      const j = jogosDoAno41(v, t).find(y => y.id === op.id);
      if (!j || j.casa) return bloqueio('impossivel', 'Caravana é para jogo fora de casa.');
      if (j.feito) return bloqueio('incompativel', 'Esse jogo já foi.');
      if (idade(v) < 16) return bloqueio('requisito', 'A caravana leva gente a partir dos 16.');
      if (afastado(v, t)) return bloqueio('incompativel', 'Você está afastado dos estádios por decisão da Justiça.');
      if (grupoBanido41(v, x)) return bloqueio('incompativel', 'A torcida está banida dos estádios: não há caravana oficial.');
      return vereditoDePagar(v, precoCaravana(v, t.cargo >= 2), t.cargo >= 2 ? 'O ônibus fretado (a sua parte) custa' : 'Ônibus, ingresso e comida custam');
    }
    case 'etapa': {
      if (!x.caravana) return bloqueio('incompativel', 'Não há caravana na estrada.');
      const j = x.temporada?.jogos.find(y => y.id === x.caravana!.jogo);
      const o = opcoesDaEtapa51(x.caravana, x.caravana.etapa, !!j?.classico).find(y => y.id === op.escolha);
      if (!o) return bloqueio('impossivel', 'Essa escolha não existe nesta etapa.');
      return PERMITIDO;
    }
    case 'ala': {
      const a = x.alas.find(y => y.id === op.ala && y.saiu === undefined);
      if (!a) return bloqueio('impossivel', 'Essa ala não existe (ou rachou).');
      if (t.cargo < 2) return bloqueio('requisito', 'Conversar de igual com o líder de uma ala é coisa de quem já organiza (do organizador de caravana em diante).');
      if (v.fatos[`torcida41:ala_${op.ala}`] === ano) return bloqueio('incompativel', 'Já se falou com essa ala este ano.');
      return PERMITIDO;
    }
    case 'rival': {
      const rv = x.rivais.find(y => y.clube === op.clube);
      if (!rv) return bloqueio('impossivel', 'Esse não é rival.');
      if (t.cargo < 3) return bloqueio('requisito', 'Falar em nome da torcida com o rival é coisa da diretoria.');
      if (v.fatos[`torcida41:rival_${op.clube}`] === ano) return bloqueio('incompativel', 'Este ano já se mexeu com esse rival.');
      if (op.modo === 'pacto' && (rv.pactoAte ?? -1) >= ano) return bloqueio('incompativel', 'O pacto está em vigor.');
      return PERMITIDO;
    }
    case 'ofensiva': {
      const o = OFENSIVAS60[op.modo];
      if (!o) return bloqueio('impossivel', 'Essa ação não existe.');
      if (t.cargo < o.cargo) return bloqueio('requisito', op.modo === 'escolta' || op.modo === 'recado' ? 'Isso é coisa da diretoria (do diretor em diante).' : 'Armar a briga é decisão da vice-presidência e da presidência: o diretor só reforça a escolta e manda o recado.');
      if (idade(v) < 18) return bloqueio('requisito', 'Só maior de idade responde por isso.');
      if (op.modo === 'escolta') {
        if (v.fatos['torcida60:escolta'] === ano) return bloqueio('incompativel', 'A escolta deste ano já está combinada.');
        return vereditoDePagar(v, precoOfensiva60(v, op.modo), 'A escolta (a sua parte) custa');
      }
      const rv = x.rivais.find(y => y.clube === op.clube);
      if (!rv) return bloqueio('impossivel', 'Escolha a rival.');
      if ((rv.pactoAte ?? -1) >= ano) return bloqueio('incompativel', `Há pacto de paz em vigor com a ${rv.grupo}: quebrar o pacto é outra decisão (o recado, a briga marcada e a emboscada não valem durante ele).`);
      if (op.alvo !== undefined && (op.modo !== 'emboscada' || !ALVOS_TORCIDA66[op.alvo])) return bloqueio('impossivel', 'Esse alvo não existe.');
      if (rv.odio < o.minOdio) return bloqueio('requisito', `O ódio entre as duas torcidas ainda não chegou lá (a ação pede ${o.minOdio}, está em ${Math.round(rv.odio)}).`);
      if (v.fatos[`torcida60:ofensiva_${op.clube}`] === ano) return bloqueio('incompativel', `Este ano já se mexeu pesado com a ${rv.grupo}.`);
      return vereditoDePagar(v, precoOfensiva60(v, op.modo), 'Custa');
    }
    case 'campanha': {
      if (t.cargo !== 4) return bloqueio('requisito', 'A campanha é de quem disputa a presidência (a vice).');
      if (!anoDeEleicao41(ano)) return bloqueio('incompativel', `A eleição da torcida é nos anos pares: a próxima é em ${ano + 1}.`);
      if (x.eleicao?.ano === ano && x.eleicao.feitos.includes(op.modo)) return bloqueio('incompativel', 'Isso já foi feito nesta campanha.');
      if (op.modo === 'promessa') return vereditoDePagar(v, precoPromessa41(v), 'A promessa sai do seu bolso:');
      return PERMITIDO;
    }
    case 'advogado': {
      const vivo = afastado(v, t) || grupoBanido41(v, x);
      if (!vivo) return bloqueio('incompativel', 'Não há afastamento para recorrer.');
      if (v.fatos['torcida41:advogado'] === ano) return bloqueio('incompativel', 'O recurso deste ano já foi.');
      return vereditoDePagar(v, precoAdvogado41(v), 'O advogado cobra');
    }
    case 'cadastrar': {
      if (t.cargo < 5) return bloqueio('requisito', 'O cadastro é decisão da presidência.');
      if (t.pais !== 'BR' || ano < 2010) return bloqueio('impossivel', 'A lei só exige o cadastro dos integrantes desde 2010.');
      if (x.cadastro !== undefined) return bloqueio('incompativel', `O cadastro está feito desde ${x.cadastro}.`);
      return PERMITIDO;
    }
  }
}

/* ------------------------------------------------------------------ fazer */

export function fazerTorcida41(v: Vida, op: OpTorcida41): string {
  const t = torcidaAtiva40(v)!;
  const x = t41De(v, t);
  const ano = anoV(v);
  switch (op.acao) {
    case 'jogo': {
      const j = jogosDoAno41(v, t).find(y => y.id === op.id)!;
      pagar(v, op.modo === 'festa' ? precoFesta(v) : precoJogo(v));
      // VIDA 54: a festa e o protesto aparecem na arquibancada desenhada.
      if (op.modo === 'festa') marcarTorcida54(t, 'festa', v.t);
      if (op.modo === 'protesto') marcarTorcida54(t, 'protesto', v.t);
      return jogar(v, t, x, j, op.modo, false, 0, 0);
    }
    case 'caravana': {
      const j = jogosDoAno41(v, t).find(y => y.id === op.id)!;
      const organiza = t.cargo >= 2;
      pagar(v, precoCaravana(v, organiza));
      x.caravana = { jogo: j.id, etapa: 0, risco: 0, festa: 0, escolhas: [], organiza, ocorridos: [] };
      x.caravana.incidentes = sortearIncidentes51(v, x, j, organiza);
      const inc0 = incidenteDaEtapa51(x.caravana, 0);
      return `${organiza ? 'Você organizou' : 'Você entrou n'}a caravana para ${j.classico ? 'o clássico contra ' : 'o jogo contra '}${oClube(j.adversario)}. ${organiza ? 'A lista de passageiros, o ônibus, quem responde por quem: agora é com você.' : 'O ônibus sai do bairro.'} ${inc0 ? inc0.texto : `Primeira decisão: ${ETAPAS_CARAVANA41[0].titulo.toLowerCase()}.`}`;
    }
    case 'etapa': {
      const c = x.caravana!;
      const e = ETAPAS_CARAVANA41[c.etapa];
      const jc = x.temporada!.jogos.find(y => y.id === c.jogo)!;
      const o = opcoesDaEtapa51(c, c.etapa, jc.classico).find(y => y.id === op.escolha)!;
      c.risco += o.risco; c.festa += o.festa; c.escolhas.push(o.id);
      if (o.custo && c.organiza) pagar(v, arred(200 * custo(v) * o.custo));
      // VIDA 51: o que a escolha deixou (a multa, a apreensão, a ala que lembra).
      let ficou = '';
      const ef = 'efeito' in o ? o.efeito : undefined;
      if (ef && rngDe(v.id, 'caravana51_ef', c.jogo, c.etapa).chance(ef.chance ?? 1)) {
        ficou = ` ${ef.texto}`;
        if (ef.dinheiro && c.organiza) pagar(v, arred(200 * custo(v) * ef.dinheiro));
        if (ef.rep) t.reputacao = clamp(t.reputacao + ef.rep);
        if (ef.ala) { const a = x.alas.find(y => y.id === ef.ala![0]); if (a) a.apoio = clamp(a.apoio + ef.ala[1]); }
        if (ef.estresse) v.mente.estresse = clamp(v.mente.estresse + ef.estresse);
        if (ef.marca) x.marcas.push({ tipo: 'detido', ano, texto: ef.marca });
        (c.ocorridos ??= []).push(ef.texto);
      }
      c.etapa++;
      if (c.etapa < ETAPAS_CARAVANA41.length) {
        const prox = incidenteDaEtapa51(c, c.etapa);
        return `${e.titulo}: ${o.nome.toLowerCase()}.${ficou} ${prox ? `${ETAPAS_CARAVANA41[c.etapa].titulo}: ${prox.texto}` : `Agora, ${ETAPAS_CARAVANA41[c.etapa].titulo.toLowerCase()}.`}`;
      }
      delete x.caravana;
      t.caravanas++;
      return `${ficou.trim() ? `${ficou.trim()} ` : ''}${jogar(v, t, x, jc, c.festa >= 3 ? 'festa' : 'cantar', true, c.risco, c.festa, c.organiza)}`;
    }
    case 'ala': {
      const a = x.alas.find(y => y.id === op.ala)!;
      v.fatos[`torcida41:ala_${op.ala}`] = ano;
      const r = rngDe(v.id, 'torcida41_ala', op.ala, ano);
      if (op.modo === 'aproximar') {
        const deu = r.chance(0.55 + t.reputacao / 300);
        a.apoio = clamp(a.apoio + (deu ? 12 : 3));
        // Quem chega perto dos radicais assusta a velha guarda (e vice-versa).
        const oposta = x.alas.find(y => y.id === (op.ala === 'radicais' ? 'velha' : op.ala === 'velha' ? 'radicais' : ''));
        if (oposta) oposta.apoio = clamp(oposta.apoio - 5);
        return deu ? `Uma noite inteira com ${apelido(a.lider)}, de ${a.nome}: cerveja, histórias antigas, um acordo de palavra. A ala passou a falar bem de você.` : `${apelido(a.lider)}, de ${a.nome}, ouviu, agradeceu e não prometeu nada.`;
      }
      // Enfrentar o líder: ganha respeito de quem está fora; a ala, se perder, vira inimiga.
      const ganhou = r.chance(0.35 + t.reputacao / 200);
      a.apoio = clamp(a.apoio + (ganhou ? 6 : -20));
      t.reputacao = clamp(t.reputacao + (ganhou ? 5 : -4));
      v.mente.estresse = clamp(v.mente.estresse + 5);
      nota(t, ganhou ? `Enfrentou ${a.lider}, de ${a.nome}, e saiu maior.` : `Comprou briga com ${a.lider}, de ${a.nome}.`, v.t);
      return ganhou ? `Você bateu de frente com ${apelido(a.lider)} na reunião de ${a.nome} — e a ala ficou do seu lado.` : `Você bateu de frente com ${apelido(a.lider)}, de ${a.nome}. A ala inteira fechou com ele.`;
    }
    case 'rival': {
      const rv = x.rivais.find(y => y.clube === op.clube)!;
      v.fatos[`torcida41:rival_${op.clube}`] = ano;
      const r = rngDe(v.id, 'torcida41_rival', op.clube, ano);
      const rad = x.alas.find(a => a.id === 'radicais');
      if (op.modo === 'pacto') {
        const aceitou = r.chance(0.7 - rv.odio / 200);
        if (rad) rad.apoio = clamp(rad.apoio - (aceitou ? 12 : 4));
        if (!aceitou) { nota(t, `A ${rv.grupo} recusou o pacto de paz.`, v.t); return `A ${rv.grupo} recusou a conversa: ${rv.ultimo ? `ainda lembram ${rv.ultimo.texto}` : 'o ódio é antigo demais'}. Os radicais da sua torcida acharam que você se rebaixou.`; }
        rv.pactoAte = ano + 1; rv.odio = clamp(rv.odio - 20);
        const velha = x.alas.find(a => a.id === 'velha'); if (velha) velha.apoio = clamp(velha.apoio + 6);
        nota(t, `Pacto de paz com a ${rv.grupo} até ${ano + 1}.`, v.t);
        escrever(v, { texto: `A ${t.nome} e a ${rv.grupo} assinaram um pacto de paz, com o Ministério Público de testemunha.`, relevancia: 'biografia', tema: 'escolha', tom: 'bom' });
        return `Pacto de paz com a ${rv.grupo} até ${ano + 1}: caminhos separados na chegada e na saída, faixas sem ofensa. A velha guarda aprovou; os radicais, não.`;
      }
      rv.odio = clamp(rv.odio + 10);
      if (rad) rad.apoio = clamp(rad.apoio + 8);
      t.reputacao = clamp(t.reputacao + 3);
      marcarTorcida54(t, 'faixa_rival', v.t, rv.grupo);
      return `A faixa provocando a ${rv.grupo} rodou a cidade inteira. Os radicais estão do seu lado; o próximo clássico vai ser quente.`;
    }
    case 'ofensiva': {
      const preco = precoOfensiva60(v, op.modo);
      pagar(v, preco);
      if (op.modo === 'escolta') {
        v.fatos['torcida60:escolta'] = ano;
        t.reputacao = clamp(t.reputacao + 1);
        for (const a of x.alas) if (a.id === 'velha') a.apoio = clamp(a.apoio + 3); else if (a.id === 'radicais') a.apoio = clamp(a.apoio - 2);
        nota(t, 'Escolta reforçada para as caravanas do ano.', v.t);
        return 'Os veteranos foram escalados para ir em todas as caravanas do ano, e a polícia ganhou o trajeto por escrito. A velha guarda gostou; um radical resmungou que a torcida virou excursão.';
      }
      const rv = x.rivais.find(y => y.clube === op.clube)!;
      v.fatos[`torcida60:ofensiva_${op.clube}`] = ano;
      const presente = op.presenca !== 'mandar';
      const r = rngDe(v.id, 'torcida60:ofensiva', op.modo, op.clube ?? '', ano);
      if (op.modo === 'recado') {
        if (!r.chance(0.3)) {
          rv.odio = clamp(rv.odio + 10);
          for (const a of x.alas) if (a.id === 'radicais') a.apoio = clamp(a.apoio + 5);
          t.reputacao = clamp(t.reputacao + 2);
          rv.ultimo = { ano, texto: 'o muro pichado por vocês' };
          marcarTorcida54(t, 'faixa_rival', v.t, rv.grupo);
          nota(t, `Recado pichado no bairro da ${rv.grupo}.`, v.t);
          return `De madrugada, um grupo pequeno foi ao bairro da ${rv.grupo}, pichou o muro da frente da sede e sumiu antes do dia clarear. A foto circulou na manhã seguinte; os radicais gostaram.`;
        }
        const txt = brigar41(v, t, rv, false, true, { tipo: 'emboscada_deles', presente: true, preparo: 0 });
        return `O grupo pequeno foi ao bairro da ${rv.grupo} pichar o muro e foi visto por quem vigiava. ${txt}`;
      }
      v.fatos['torcida60:planejou'] = ano;
      if (!presente) v.fatos['torcida60:mandou'] = ano;
      const abre = op.modo === 'marcar'
        ? `Você combinou o dia, a hora e o lugar com a ${rv.grupo}, longe da polícia${presente ? ', e foi junto' : ', e ficou longe, esperando o telefone tocar'}.`
        : (op.alvo ?? 'caravana') !== 'caravana'
          ? `Você decidiu com três da diretoria que o alvo seria ${op.alvo === 'material' ? `o material da ${rv.grupo}: as faixas e a bateria` : `quem manda na ${rv.grupo}`}${presente ? '. Foi junto' : '. Ficou longe, para não ter o nome no meio'}.`
          : `Você armou a emboscada com três da diretoria: o carro de apoio, o trecho sem câmera, a hora em que o ônibus da ${rv.grupo} passaria${presente ? '. Foi junto' : '. Ficou longe, para não ter o nome no meio'}.`;
      const alvo = ALVOS_TORCIDA66[op.alvo ?? 'caravana'];
      const txt = brigar41(v, t, rv, op.modo === 'marcar' || alvo.intensa, true, { tipo: op.modo === 'marcar' ? 'marcada' : 'emboscada_nossa', presente, preparo: op.modo === 'marcar' ? 0.1 : alvo.preparo });
      if (op.modo !== 'emboscada') return `${abre} ${txt}`;
      rv.odio = clamp(rv.odio + alvo.odio);
      // VIDA 66: cada alvo volta de um jeito nos anos seguintes (`torcida51`).
      const venceu = x.brigas60?.[x.brigas60.length - 1]?.vencedor === 'nos', qual = op.alvo ?? 'caravana';
      let depois = '';
      if (qual !== 'material' || venceu) s51De(x).flags[`alvo66_${qual}`] = ano;
      if (qual === 'material') { if (venceu) { marcarTorcida54(t, 'faixa_rival', v.t, rv.grupo); depois = ` As faixas da ${rv.grupo} foram parar no fundo da sua sede.`; } else depois = ' As faixas ficaram com os donos.'; }
      if (alvo.processo && r.chance(alvo.processo) && idade(v) >= 18 && !v.justica?.processo && !v.justica?.prisao) {
        abrirProcesso(v, r, 'violencia');
        x.marcas.push({ tipo: 'processo', ano, texto: `Processo criminal: ação planejada contra a diretoria da ${rv.grupo}.` });
        depois += ' Um deles reconheceu gente da sua diretoria e deu os nomes: virou processo.';
      }
      return `${abre} ${txt}${depois}`;
    }
    case 'campanha': {
      const e = x.eleicao?.ano === ano ? x.eleicao : (x.eleicao = { ano, rival: nomeNpc(v, t, `chapa_${ano}`), pontos: 0, feitos: [] });
      e.feitos.push(op.modo);
      const r = rngDe(v.id, 'torcida41_campanha', op.modo, ano);
      switch (op.modo) {
        case 'alas': { for (const a of x.alas) if (a.saiu === undefined) a.apoio = clamp(a.apoio + 4 + r.int(0, 4)); e.pontos += 6; return `Uma semana visitando cada ala: a bateria no ensaio, a velha guarda no bar de sempre, a pista na quadra. Todo mundo foi ouvido.`; }
        case 'debate': { const bem = r.chance(0.45 + t.reputacao / 250); e.pontos += bem ? 14 : -4; return bem ? `No debate na quadra, ${apelido(e.rival)} se enrolou nas contas da caravana. Você, não.` : `${apelido(e.rival)} levou a quadra no grito. A sua chapa saiu menor do debate.`; }
        case 'promessa': { pagar(v, precoPromessa41(v)); const p = x.alas.find(a => a.id === 'pista'); if (p) p.apoio = clamp(p.apoio + 12); e.pontos += 8; return 'A promessa: a primeira caravana do ano de graça, do seu bolso. A pista vibrou.'; }
        case 'radicais': {
          const rad = x.alas.find(a => a.id === 'radicais'); const velha = x.alas.find(a => a.id === 'velha');
          if (rad) rad.apoio = clamp(rad.apoio + 25); if (velha) velha.apoio = clamp(velha.apoio - 10);
          e.pontos += 4; v.fatos['torcida41:divida_radicais'] = ano;
          return `O acordo com ${rad ? apelido(rad.lider) : 'os radicais'}: o voto deles agora, o espaço deles na direção depois. Eles vão cobrar.`;
        }
      }
      return '';
    }
    case 'advogado': {
      pagar(v, precoAdvogado41(v));
      v.fatos['torcida41:advogado'] = ano;
      const r = rngDe(v.id, 'torcida41_adv', ano);
      if (r.chance(0.4)) {
        if (afastado(v, t)) { t.banidoAte = Math.max(v.t, (t.banidoAte ?? v.t) - 12); }
        else if (x.grupoBanidoAte !== undefined) x.grupoBanidoAte -= 1;
        nota(t, 'O recurso reduziu o afastamento.', v.t);
        return 'O advogado conseguiu reduzir o afastamento em um ano.';
      }
      return 'O recurso foi negado. O afastamento continua como estava.';
    }
    case 'cadastrar': {
      x.cadastro = ano;
      x.marcas.push({ tipo: 'cadastro', ano, texto: 'A torcida cadastrou os integrantes, como a lei pede desde 2010.' });
      const rad = x.alas.find(a => a.id === 'radicais'); if (rad) rad.apoio = clamp(rad.apoio - 10);
      if (t.gestao) t.gestao.diretoria = clamp(t.gestao.diretoria + 10, -100, 100);
      return 'A lista com nome, documento e foto de cada integrante foi para o clube e para a polícia. Menos punição para a torcida; os radicais chamaram de dedurar.';
    }
  }
}

/** Um jogo (no estádio ou depois da caravana): o placar, o que se fez, o risco, a memória do rival. */
function jogar(v: Vida, t: Torcida40, x: T41, j: Jogo41, modo: ModoJogo41, caravana: boolean, riscoExtra: number, festa: number, organiza = false): string {
  const ano = anoV(v);
  const r = rngDe(v.id, 'torcida41_jogo', j.id);
  // VIDA 51: o jogo da liga tem o placar de verdade (a partida da tabela); o estadual e o amistoso, o de sempre.
  let gp: number, gc: number;
  if (j.fonte === 'liga' && j.div && j.advId) {
    const aL = j.temp ?? anoDaLiga51(v);
    const [a, b] = j.casa ? placarReal51(v, t.pais, aL, j.div, t.clube, j.advId) : placarReal51(v, t.pais, aL, j.div, j.advId, t.clube);
    gp = j.casa ? a : b; gc = j.casa ? b : a;
  } else {
    const forca = forcaRel(v, t.clube, t.pais);
    const fAdv = forcaRel(v, j.adversario, t.pais);
    ({ gp, gc } = placar(r, clamp(0.5 + (forca - fAdv) * 0.6, 0.1, 0.9), j.casa));
  }
  const rv = x.rivais.find(y => y.clube === j.adversario);
  const pacto = rv && (rv.pactoAte ?? -1) >= ano;
  const regDe2010 = regimeTorcida41(ano, t.pais).civil;
  const escoltado = caravana && v.fatos['torcida60:escolta'] === ano;
  let risco = 0.04 + (j.classico ? 0.07 : 0) - (escoltado ? 0.05 : 0) + (rv ? rv.odio / 600 : 0) + (modo === 'provocar' ? 0.12 : 0) + (caravana ? 0.06 : 0) + riscoExtra
    - (pacto ? 0.07 : 0) - (x.cadastro && regDe2010 ? 0.02 : 0) - (v.fatos['torcida404:reuniao_pm'] === ano ? 0.03 : 0);
  risco = clamp(risco, 0.01, 0.6);
  const venceu = gp > gc, perdeu = gp < gc;
  const sp = `${gp} a ${gc}`;
  j.feito = { modo, placar: sp, texto: '', gp, gc };
  t.jogos++;
  if (t.ano?.ano === ano) { t.ano.jogos++; if (caravana) t.ano.caravanas++; } else t.ano = { ano, jogos: 1, caravanas: caravana ? 1 : 0, sede: false };
  // O que se fez na arquibancada.
  let rep = caravana ? 5 : 2;
  const partes: string[] = [];
  const contra = `${j.classico ? 'o clássico contra ' : ''}${oClube(j.adversario)}`;
  partes.push(`${j.casa ? 'Em casa' : 'Fora'}, ${contra}: ${venceu ? `vitória por ${sp}` : perdeu ? `derrota por ${sp}` : `empate em ${sp}`}.`);
  if (modo === 'festa' || festa >= 3) {
    rep += 3;
    const bat = x.alas.find(a => a.id === 'bateria'); if (bat) bat.apoio = clamp(bat.apoio + 3);
    partes.push(caravana ? 'O setor visitante, pequeno, fez mais barulho que o estádio inteiro.' : 'O bandeirão subiu atrás do gol e a arquibancada inteira tremeu.');
  } else if (modo === 'protesto') {
    rep += perdeu ? 3 : -2;
    const dono = v.clube20;
    if (dono && dono.nome === t.clube) { dono.torcida = clamp(dono.torcida - 3); }
    if (t.gestao) t.gestao.diretoria = clamp(t.gestao.diretoria - 8, -100, 100);
    partes.push(perdeu ? 'As faixas contra a diretoria viraram notícia; a arquibancada apoiou.' : 'Protestar num dia de vitória pegou mal: a própria arquibancada vaiou as faixas.');
  } else if (modo === 'provocar') {
    rep += 3;
    if (rv) rv.odio = clamp(rv.odio + 8);
    const rad = x.alas.find(a => a.id === 'radicais'); if (rad) rad.apoio = clamp(rad.apoio + 5);
    partes.push(`Os cantos contra a ${rv?.grupo ?? 'torcida rival'} não pararam um minuto.`);
  } else partes.push(venceu ? 'Noventa minutos de pé; na saída, ninguém tinha voz.' : perdeu ? 'Cantou-se até o fim, mesmo perdendo: é para isso que a torcida existe.' : 'Noventa minutos de pé, cantando.');
  // O resultado mexe com todo mundo — mais no clássico.
  v.mente.felicidade = clamp(v.mente.felicidade + (venceu ? (j.classico ? 6 : 3) : perdeu ? (j.classico ? -5 : -2) : 1));
  if (t.gestao) t.gestao.humor = clamp(t.gestao.humor + (venceu ? (j.classico ? 5 : 2) : perdeu ? (j.classico ? -5 : -2) : 0));
  t.reputacao = clamp(t.reputacao + rep);
  // A briga.
  let briga = false;
  if (r.chance(risco)) { briga = true; partes.push(brigar41(v, t, j.classico ? rv : undefined, caravana || modo === 'provocar', organiza, { tipo: tipoNatural60(v, j, j.classico ? rv : undefined, caravana, modo) })); }
  else if (caravana && organiza) { t.reputacao = clamp(t.reputacao + 3); partes.push('A caravana voltou inteira: ninguém preso, ninguém machucado. Quem organizou ganhou nome.'); }
  if (j.classico && rv && !briga) rv.ultimo = { ano, texto: venceu ? `a vitória por ${sp} no clássico` : perdeu ? `a derrota por ${sp} no clássico` : `o empate em ${sp} no clássico` };
  j.feito.texto = partes.join(' ');
  j.feito.briga = briga;
  if (j.classico) nota(t, `Clássico contra ${oClube(j.adversario)}: ${sp}${briga ? ', com briga' : ''}.`, v.t);
  return j.feito.texto;
}

/* ------------------------------------------------------------------ a eleição e o ano */

/** Quanto as alas, ponderadas pelo tamanho, apoiam você (0..1). */
export function apoioDasAlas41(x: T41): number {
  const vivas = x.alas.filter(a => a.saiu === undefined);
  const peso = vivas.reduce((s, a) => s + a.peso, 0) || 1;
  return vivas.reduce((s, a) => s + a.apoio * a.peso, 0) / peso / 100;
}

/** O que a campanha e as alas somam na chance da eleição (lido por `torcida40.candidatar`). */
function pesoNaEleicao41(v: Vida, t: Torcida40): number {
  const x = t41De(v, t);
  const ano = anoV(v);
  const camp = x.eleicao?.ano === ano ? x.eleicao.pontos / 100 : 0;
  return (apoioDasAlas41(x) - 0.4) * 0.6 + camp;
}

/** O ano: as marcas que vencem, o ódio que esfria, a dívida com os radicais, o racha, a base para a política. */
export function anoDaTorcida41(v: Vida): void {
  const t = torcidaAtiva40(v);
  if (!t) return;
  const x = t41De(v, t);
  const ano = anoV(v);
  const r = rngDe(v.id, 'torcida41_ano', ano);
  for (const rv of x.rivais) { rv.odio = clamp(rv.odio + (rv.pactoAte !== undefined && rv.pactoAte >= ano ? -5 : -2)); if (rv.pactoAte !== undefined && rv.pactoAte < ano) { delete rv.pactoAte; nota(t, `O pacto com a ${rv.grupo} venceu.`, v.t); } }
  // Os novos nomes dos rivais (o grupo que nasce no meio da vida).
  for (const rv of x.rivais) rv.grupo = grupoRival41(rv.clube, t.pais, ano);
  if (x.grupoBanidoAte !== undefined && x.grupoBanidoAte < ano) { nota(t, 'A torcida voltou aos estádios depois do banimento.', v.t); escrever(v, { texto: `A ${t.nome} voltou aos estádios. A primeira faixa dizia: "Nunca deixamos de estar aqui".`, relevancia: 'cotidiano', tema: 'lazer', tom: 'bom' }); delete x.grupoBanidoAte; }
  // A torcida banida esvazia.
  if (grupoBanido41(v, x) && t.gestao) { t.gestao.socios = Math.max(100, Math.round(t.gestao.socios * 0.9)); t.gestao.humor = clamp(t.gestao.humor - 5); }
  // A dívida com os radicais: quem fechou com eles para ganhar, paga com espaço na direção.
  const div = v.fatos['torcida41:divida_radicais'];
  if (div !== undefined && t.cargo === 5 && ano > div) {
    delete v.fatos['torcida41:divida_radicais'];
    const rad = x.alas.find(a => a.id === 'radicais');
    escrever(v, { texto: `${rad ? apelido(rad.lider) : 'O líder dos radicais'} veio cobrar o acordo da eleição: a diretoria de caravanas é deles agora. O risco nas estradas subiu.`, relevancia: 'cotidiano', tema: 'escolha', tom: 'ruim' });
    for (const rv of x.rivais) rv.odio = clamp(rv.odio + 6);
  }
  // O racha: na presidência, uma ala grande que não apoia você vai embora (e leva gente).
  if (t.cargo === 5 && t.gestao) {
    const brava = x.alas.filter(a => a.saiu === undefined && a.apoio < 20 && a.peso >= 12).sort((a, b) => a.apoio - b.apoio)[0];
    if (brava && r.chance(0.5)) {
      brava.saiu = ano;
      t.gestao.socios = Math.max(100, Math.round(t.gestao.socios * (1 - brava.peso / 100)));
      x.marcas.push({ tipo: 'racha', ano, texto: `${brava.nome.replace(/^./, c => c.toUpperCase())} rachou e fundou outra torcida, levando ${brava.peso}% da gente.` });
      escrever(v, { texto: `${brava.nome.replace(/^./, c => c.toUpperCase())}, de ${brava.lider}, rachou com a ${t.nome} e saiu para fundar outra torcida. A arquibancada ficou dividida.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
      nota(t, `Racha: ${brava.nome} saiu.`, v.t);
    }
  }
  // O apoio esfria um pouco a cada ano (ninguém fica do seu lado de graça).
  for (const a of x.alas) a.apoio = clamp(a.apoio + (a.apoio > 50 ? -3 : a.apoio < 30 ? 2 : 0));
  // A base para a política: o tamanho da torcida e o quanto ela segue você.
  const socios = t.gestao?.socios ?? 0;
  x.base = Math.round(clamp((t.cargo >= 3 ? 20 : 5) + t.cargo * 6 + apoioDasAlas41(x) * 30 + Math.min(20, socios / 500)));
  // O calendário do ano que vem é refeito na primeira leitura; uma caravana que ficou na estrada volta sem jogo.
  if (x.caravana) delete x.caravana;
}

GANCHOS_TORCIDA41.eleicao = pesoNaEleicao41;
GANCHOS_TORCIDA41.candidatura = v => (anoDeEleicao41(anoV(v)) ? undefined : bloqueio('incompativel', `A eleição da torcida é nos anos pares: a próxima é em ${anoV(v) + 1}.`));
registrarExtra38(['torcida41'], disponibilidadeTorcida41 as never, fazerTorcida41 as never);
registrarGanchoDoAno39(v => anoDaTorcida41(v));
