/**
 * REWORK 11 · ESP-11.3/11.4 — AS COMPETIÇÕES do futebol, com id estável.
 *
 * Antes, o jogador só disputava a liga (o nome dela, lido do país de HOJE), e o resto era genérico: "o torneio
 * mundial de seleções", "copa nacional" (sem fases), nenhuma copa continental. Agora:
 *
 *   CompeticaoId       o id que fica gravado (temporada, palmarés): `liga:BR:4`, `copa:ES`, `cont:CONMEBOL`,
 *                      `sel:mundial`, `sel:UEFA`. O NOME é apresentação (`nomeDaCompeticao`): renomear um torneio não
 *                      mexe em nada guardado.
 *   liga nacional      os nomes reais das divisões do perfil do país (já existiam).
 *   copa nacional      mata-mata com todos os clubes do país (o catálogo e os de fora dele), da primeira fase à final.
 *   continental        a copa de clubes da confederação (Libertadores, Champions League — só onde o nome é
 *                      inequívoco; senão, dita pelo que é). A vaga sai da colocação na elite do ano ANTERIOR
 *                      (`ligas.vagasContinentais`).
 *   seleções           a Copa do Mundo e o torneio continental (Copa América, Eurocopa...), com a força do país.
 *
 * As campanhas são JOGADAS fase a fase: cada adversário tem força (a mesma régua da liga, `ligas.forcaNaLiga`, + a
 * força da liga do país dele nas copas continentais), e cada jogo sai da diferença de forças (`partida`). O acaso das
 * copas da vida vem de `rngDe` (o gerador principal não muda por causa delas). Nenhuma marca ou emblema é usado.
 */

import { clamp, rngDe, type Rng } from '../rng';
import type { Dominio, FaseDeCopa, Vida } from '../tipos';
import { clubesDoPais, divisaoDoNivel } from '../dados/clubes';
import { paisDoCatalogo, temPerfil, perfilDoPais } from '../mundo/registro';
import { forcaNaLiga, ligaDe } from './ligas';
import { nomeSemCatalogo, SEM_CATALOGO } from './tabelaDaLiga';
import { cidadesDoPais, municipio } from '../dados/lugares';
import { nomeCompeticaoFutsal, POPULARIDADE_FUTSAL } from '../dados14/esportes/futsal';

export type CompeticaoId = string;
export type Confederacao = 'CONMEBOL' | 'UEFA' | 'CONCACAF' | 'CAF' | 'AFC' | 'OFC';

export const idDaLiga = (pais: string, nivel: number): CompeticaoId => `liga:${pais}:${nivel}`;
export const idDaCopa = (pais: string): CompeticaoId => `copa:${pais}`;
export const idContinental = (c: Confederacao): CompeticaoId => `cont:${c}`;
export const idDaSelecao = (tipo: 'mundial' | Confederacao): CompeticaoId => `sel:${tipo}`;
/** VIDA 31: o título mundial de clubes — a Copa Intercontinental (1960–2004, a final entre os campeões da América do Sul e da Europa) e o Mundial de Clubes (de 2005 em diante, com os campeões de todas as confederações). */
/** VIDA 32: os campeonatos estaduais, cada um com o seu nome (o id leva a UF: `est:BR:SP`). */
export const NOME_DO_ESTADUAL: Record<string, string> = {
  SP: 'Campeonato Paulista', RJ: 'Campeonato Carioca', MG: 'Campeonato Mineiro', RS: 'Campeonato Gaúcho', PR: 'Campeonato Paranaense', SC: 'Campeonato Catarinense',
  BA: 'Campeonato Baiano', PE: 'Campeonato Pernambucano', CE: 'Campeonato Cearense', GO: 'Campeonato Goiano', PA: 'Campeonato Paraense', AL: 'Campeonato Alagoano',
  MA: 'Campeonato Maranhense', RN: 'Campeonato Potiguar', PB: 'Campeonato Paraibano', AM: 'Campeonato Amazonense', MT: 'Campeonato Mato-Grossense',
  MS: 'Campeonato Sul-Mato-Grossense', ES: 'Campeonato Capixaba', DF: 'Campeonato Brasiliense', SE: 'Campeonato Sergipano', PI: 'Campeonato Piauiense',
  TO: 'Campeonato Tocantinense', RO: 'Campeonato Rondoniense', AC: 'Campeonato Acriano', AP: 'Campeonato Amapaense', RR: 'Campeonato Roraimense'
};
export const idDoEstadual = (uf: string): CompeticaoId => `est:BR:${uf}`;
/** A UF do clube (pela cidade dele no catálogo), ou nada. */
export function ufDoClube(nome: string): string | undefined {
  const c = clubesDoPais('BR').find(x => x.nome === nome);
  try { return c ? municipio(c.cidade).uf : undefined; } catch { return undefined; }
}
/** O nome do estadual de uma cidade (o campeonato do estado onde o clube joga). */
export const nomeDoEstadualDaCidade = (municipioId: string): string => { try { return NOME_DO_ESTADUAL[municipio(municipioId).uf] ?? 'campeonato estadual'; } catch { return 'campeonato estadual'; } };

export const idMundialDeClubes = (ano: number): CompeticaoId => (ano < 2005 ? 'mundial:intercontinental' : 'mundial:clubes');

/** A confederação do país (pela região do catálogo; a Austrália joga na Ásia). */
export function confederacaoDe(pais: string): Confederacao {
  if (pais === 'AU') return 'AFC';
  // VIDA 68: Israel e Turquia são da Ásia no catálogo da ONU e jogam na UEFA (Israel desde 1994; a Turquia desde 1962).
  if (pais === 'IL' || pais === 'TR') return 'UEFA';
  const reg = paisDoCatalogo(pais)?.regiao;
  return reg === 'america_sul' ? 'CONMEBOL' : reg === 'europa' ? 'UEFA' : reg === 'america_norte' || reg === 'america_central_caribe' ? 'CONCACAF' : reg === 'africa' ? 'CAF' : reg === 'asia' ? 'AFC' : 'OFC';
}

/** Os nomes das copas nacionais onde o nome é inequívoco (o resto: "a copa nacional"). */
const COPAS: Record<string, string> = { BR: 'Copa do Brasil', ES: 'Copa del Rey', IT: 'Coppa Italia', GB: 'FA Cup', DE: 'DFB-Pokal', FR: 'Coupe de France', PT: 'Taça de Portugal', AR: 'Copa Argentina', US: 'U.S. Open Cup', JP: 'Copa do Imperador' };
const CONTINENTAIS: Partial<Record<Confederacao, string>> = { CONMEBOL: 'Copa Libertadores', UEFA: 'Champions League' };
const SELECOES: Record<'mundial' | Confederacao, string> = { mundial: 'Copa do Mundo', CONMEBOL: 'Copa América', UEFA: 'Eurocopa', CONCACAF: 'Copa Ouro', CAF: 'Copa Africana de Nações', AFC: 'Copa da Ásia', OFC: 'torneio continental de seleções da Oceania' };

/** O nome de uma competição (sem artigo): a apresentação do id. */
export function nomeDaCompeticao(id: CompeticaoId): string {
  const [tipo, a, b] = id.split(':');
  if (tipo === 'liga') return divisaoDoNivel(Number(b), a) || 'liga nacional';
  if (b === 'futsal' || a === 'futsal') return nomeCompeticaoFutsal(tipo, a === 'futsal' ? b : a);
  // REWORK 11.5 · ESP-02: as copas de quadra levam a modalidade no id (`copa:BR:volei`, `cont:CONMEBOL:basquete`).
  if (tipo === 'copa' && (b === 'basquete' || b === 'volei')) return COPAS_DE_QUADRA[b][a] ?? `copa nacional de ${NOME_QUADRA[b]}`;
  if (tipo === 'cont' && (b === 'basquete' || b === 'volei')) return `torneio continental de clubes de ${NOME_QUADRA[b]}`;
  if (tipo === 'copa') return COPAS[a] ?? 'copa nacional';
  if (tipo === 'cont') return CONTINENTAIS[a as Confederacao] ?? `copa continental de clubes da ${a}`;
  if (tipo === 'sel') return SELECOES[a as 'mundial' | Confederacao] ?? 'torneio de seleções';
  if (tipo === 'mundial') return a === 'intercontinental' ? 'Copa Intercontinental' : 'Mundial de Clubes';
  if (tipo === 'est') return NOME_DO_ESTADUAL[b] ?? 'campeonato estadual';
  return id;
}
/** Com artigo ("a Copa do Brasil", "o torneio continental..."). Todas as copas nomeadas são femininas. */
export const aCompeticaoId = (id: CompeticaoId) => { const n = nomeDaCompeticao(id); return /^(torneio|campeonato|mundial)/i.test(n) ? `o ${n}` : `a ${n}`; };
export const daCompeticaoId = (id: CompeticaoId) => aCompeticaoId(id).replace(/^o /, 'do ').replace(/^a /, 'da ');
export const naCompeticaoId = (id: CompeticaoId) => aCompeticaoId(id).replace(/^o /, 'no ').replace(/^a /, 'na ');

/** O torneio de seleções de futebol do ano (no calendário de sempre: o mundial nos anos pares não múltiplos de 4; o continental nos múltiplos de 4). */
export function torneioDeSelecoes(pais: string, ano: number): CompeticaoId | undefined {
  return ano % 4 === 2 ? idDaSelecao('mundial') : ano % 4 === 0 ? idDaSelecao(confederacaoDe(pais)) : undefined;
}

/* ------------------------------------------------------------ O jogo */

/**
 * Uma partida pela diferença de forças (na escala da tabela: 1 = uma divisão inteira de diferença). A mesma curva do
 * banco do técnico (`tecnico.partida`: 3 pontos de "força de jogo" por divisão), com o empate mais provável entre iguais.
 */
export function partidaDeCopa(r: Rng, dif: number): 'v' | 'e' | 'd' {
  const x = dif * 3;
  // No mata-mata contra um time muito mais fraco, o favorito quase sempre passa (o empate fica raro); entre iguais, é
  // a moeda de sempre.
  const pE = 0.28 - 0.18 * Math.min(1, Math.abs(x) / 10);
  const pV = (1 - pE) / (1 + Math.exp(-x / 3));
  const u = r.next();
  return u < pV ? 'v' : u < pV + pE ? 'e' : 'd';
}
/** No mata-mata, o empate vai aos pênaltis (um pouco a favor de quem é melhor). */
const passaNosPenaltis = (r: Rng, dif: number) => r.chance(clamp(0.5 + dif * 0.05, 0.35, 0.65));

/** A força de um clube numa copa: a régua da liga (o porte), e — nas continentais — a força da liga do país dele. */
const FORCA_DA_LIGA: Record<string, number> = { GB: 0.6, ES: 0.6, DE: 0.5, IT: 0.5, FR: 0.3, PT: 0.15, BR: 0.3, AR: 0.2, MX: 0, US: -0.1, CO: -0.1, UY: -0.15, CL: -0.2, PE: -0.35, JP: -0.1, KR: -0.15, CN: -0.3, MA: -0.2 };
export const forcaDaLigaDoPais = (pais: string) => FORCA_DA_LIGA[pais] ?? -0.5;

export interface Campanha { id: CompeticaoId; fase: FaseDeCopa; jogos: number; v: number; e: number; d: number; final?: { adversario: string; placar: string }; adversarios: string[] }

const FASES: FaseDeCopa[] = ['primeira fase', 'oitavas', 'quartas', 'semifinal', 'vice', 'campeão'];

/**
 * VIDA 50 · os jogos de copa que a vida JOGOU (um momento do ano): o resultado de cada fase fica guardado e a campanha
 * o respeita ('g' o grupo; '0'..'4' o mata-mata; 'm:<fase>' e 'm:final' o Mundial). Com fixos, o sorteio é consumido
 * sempre do mesmo jeito — os adversários do caminho não mudam com o resultado.
 */
export type Fixos50 = Record<string, 'v' | 'd'>;
export const chaveCopa50 = (id: CompeticaoId, ano: number, clube: string) => `${id}|${ano}|${clube}`;
const FORCADO50: { fixo?: Fixos50 } = {};
const fixosDe50 = (v: Vida, id: CompeticaoId, ano: number, clube: string): Fixos50 | undefined => FORCADO50.fixo ?? v.copas50?.[chaveCopa50(id, ano, clube)];
/** Roda `fn` com estes fixos no lugar dos guardados (para saber o caminho de uma copa antes de jogá-la). */
export function comFixos50<T>(fixo: Fixos50, fn: () => T): T { const a = FORCADO50.fixo; FORCADO50.fixo = fixo; try { return fn(); } finally { FORCADO50.fixo = a; } }
const decidir50 = (x: 'v' | 'e' | 'd', f?: 'v' | 'd'): 'v' | 'e' | 'd' => (!f ? x : f === 'v' ? (x === 'd' ? 'v' : x) : x === 'v' ? 'd' : x);

/** Um adversário da fase `k` (0 = primeira fase): no começo, quem estiver no caminho; perto da final, os mais fortes. */
export function sortearAdversarioDeCopa(r: Rng, lista: { nome: string; forca: number }[], k: number, ja: Set<string>, anonimo: () => { nome: string; forca: number }): { nome: string; forca: number } {
  return adversario(r, lista, k, ja, anonimo);
}
function adversario(r: Rng, lista: { nome: string; forca: number }[], k: number, ja: Set<string>, anonimo: () => { nome: string; forca: number }): { nome: string; forca: number } {
  const livres = lista.filter(x => !ja.has(x.nome));
  // Uma copa nacional tem dezenas de times fora do catálogo: nas primeiras fases, quase sempre um deles.
  if (!livres.length || r.chance([0.8, 0.6, 0.35, 0.15, 0.05][k] ?? 0)) return anonimo();
  const pesos = livres.map(x => Math.exp(x.forca * k * 0.7));
  let u = r.next() * pesos.reduce((s, p) => s + p, 0);
  for (let i = 0; i < livres.length; i++) { u -= pesos[i]; if (u <= 0) return livres[i]; }
  return livres[livres.length - 1];
}

/** O placar de um jogo já decidido (coerente com v/e/d), para o texto não afirmar o que não houve. */
export function placarDe(r: Rng, res: 'v' | 'e' | 'd'): [number, number] {
  const a = r.int(0, 2), b = r.int(0, 2);
  if (res === 'e') return [a, a];
  const lo = Math.min(a, b), hi = Math.max(a, b) + (a === b ? 1 : 0);
  return res === 'v' ? [hi, lo] : [lo, hi];
}

/**
 * Uma campanha de mata-mata (jogo único por fase; a fase de grupos, nas continentais, são três jogos e passa quem
 * soma quatro pontos — ou três, com sorte no saldo). `forca`: a do clube da vida naquele ano.
 */
function jogarCampanha(r: Rng, id: CompeticaoId, forca: number, lista: { nome: string; forca: number }[], comGrupos: boolean, anonimo: () => { nome: string; forca: number }, fixo?: Fixos50): Campanha {
  const c: Campanha = { id, fase: 'primeira fase', jogos: 0, v: 0, e: 0, d: 0, adversarios: [] };
  const ja = new Set<string>();
  const conta = (x: 'v' | 'e' | 'd') => { c.jogos++; c[x]++; };
  if (comGrupos) {
    let pts = 0;
    for (let k = 0; k < 3; k++) { const a = adversario(r, lista, 0, ja, anonimo); ja.add(a.nome); const x = partidaDeCopa(r, forca - a.forca); conta(x); pts += x === 'v' ? 3 : x === 'e' ? 1 : 0; }
    const sorte = fixo ? r.chance(0.4) : undefined;
    if (!(fixo?.g ? fixo.g === 'v' : pts >= 4 || (pts === 3 && (sorte ?? r.chance(0.4))))) return c;
  }
  for (let k = comGrupos ? 1 : 0; k <= 4; k++) {
    const a = adversario(r, lista, k, ja, anonimo);
    ja.add(a.nome);
    c.adversarios.push(a.nome);
    const f = fixo?.[String(k)];
    const x0 = partidaDeCopa(r, forca - a.forca);
    const pen = fixo ? passaNosPenaltis(r, forca - a.forca) : undefined;
    const x = decidir50(x0, f);
    conta(x);
    const passou = f ? f === 'v' : x === 'v' || (x === 'e' && (pen ?? passaNosPenaltis(r, forca - a.forca)));
    if (k === 4) {
      const [p, q] = placarDe(r, x);
      c.final = { adversario: a.nome, placar: `${p} a ${q}${x === 'e' ? `, ${passou ? 'vitória' : 'derrota'} nos pênaltis` : ''}` };
      c.fase = passou ? 'campeão' : 'vice';
      return c;
    }
    if (!passou) { c.fase = FASES[k]; return c; }
    c.fase = FASES[k + 1];
  }
  return c;
}

/** Os clubes do país com a força de cada um na copa nacional (os da elite, os de acesso, os regionais). */
function clubesNaCopa(v: Vida, pais: string, excluir: string): { nome: string; forca: number }[] {
  const liga = ligaDe(v, pais);
  return clubesDoPais(pais).filter(c => c.nome !== excluir).map(c => ({ nome: c.nome, forca: forcaNaLiga(c.nome, pais, liga.div[c.nome] ?? 2) }));
}

/**
 * A copa nacional do clube da vida no ano (quem joga as divisões nacionais: nível ≥ 2). `ajuste`: a contribuição de
 * quem joga (a mesma da liga). Devolve a campanha (ou nada, se o país não tem futebol de clubes no jogo).
 */
export function copaNacional(v: Vida, pais: string, ano: number, clube: string, nivel: number, ajuste: number): Campanha | undefined {
  if (nivel < 2 || !clubesDoPais(pais).length) return undefined;
  const r = rngDe(v.id, 'copa', pais, ano, clube);
  const forca = forcaNaLiga(clube, pais, nivel) + ajuste + r.normal() * 0.35;
  return jogarCampanha(r, idDaCopa(pais), forca, clubesNaCopa(v, pais, clube), false, () => ({ nome: 'um time das divisões de baixo', forca: 1 + r.next() }), fixosDe50(v, idDaCopa(pais), ano, clube));
}

/**
 * Por que o clube está (ou não) na copa continental deste ano — VIDA 64. As vagas são as do mundo real: as primeiras
 * colocações da elite, o CAMPEÃO DA COPA NACIONAL (a Copa do Brasil dá vaga na Libertadores) e o CAMPEÃO CONTINENTAL do ano
 * anterior (o atual campeão joga de novo). Antes valia só a colocação, e só se a tabela do ano anterior fosse a última que o
 * país tinha fechado: o campeão da copa ficava de fora, e quem tinha a temporada fechada por outra carreira (o dono, o
 * técnico) perdia a vaga que ganhou na tabela.
 */
export function vagaContinental64(v: Vida, pais: string, ano: number, clube: string): { vaga: boolean; por?: 'liga' | 'copa' | 'continental' | 'tabela' } {
  const liga = ligaDe(v, pais);
  const u = liga.ultima;
  const h = liga.historico?.find(y => y.ano === ano - 1);
  if (h?.cont === clube) return { vaga: true, por: 'continental' };
  if (h?.copa === clube) return { vaga: true, por: 'copa' };
  if (h?.liga === clube || (u?.ano === ano - 1 && u.campeoes[4] === clube)) return { vaga: true, por: 'liga' };
  if ((liga.vagas?.[ano - 1] ?? []).includes(clube) || (u?.ano === ano - 1 && (u.classificados ?? []).includes(clube))) return { vaga: true, por: 'tabela' };
  return { vaga: false };
}

/** O clube foi à copa continental deste ano? */
export function classificadoParaContinental(v: Vida, pais: string, ano: number, clube: string): boolean {
  return vagaContinental64(v, pais, ano, clube).vaga;
}

/** Os adversários continentais: os clubes fortes dos outros países da mesma confederação (o catálogo carregado). */
function clubesDoContinente(conf: Confederacao, paisDoClube: string): { nome: string; forca: number }[] {
  const out: { nome: string; forca: number }[] = [];
  for (const p of ['BR', 'AR', 'UY', 'CL', 'CO', 'PE', 'ES', 'IT', 'GB', 'DE', 'FR', 'PT', 'MX', 'US', 'CA', 'CR', 'DO', 'MA', 'ZA', 'NG', 'AO', 'KE', 'JP', 'KR', 'CN', 'IN', 'AU', 'NZ', 'SA', 'AE', 'QA', 'IL', 'TR', 'IR', 'IQ', 'EG', 'NL', 'BE', 'PL', 'UA', 'RU', 'GR', 'HR', 'CH', 'SE', 'NO', 'PY', 'EC', 'BO', 'JM', 'SN', 'GH', 'CI', 'CM', 'SG', 'ID', 'TH', 'PH', 'PK', 'DK', 'IE', 'AT', 'CZ', 'RS', 'MZ', 'CV', 'DZ', 'ET', 'VN', 'MY', 'PA']) {
    if (p === paisDoClube || !temPerfil(p) || confederacaoDe(p) !== conf) continue;
    for (const c of clubesDoPais(p).filter(x => x.porte !== 'regional')) out.push({ nome: c.nome, forca: forcaNaLiga(c.nome, p) + forcaDaLigaDoPais(p) });
  }
  // Os do próprio país também jogam (as outras vagas da liga).
  for (const c of clubesDoPais(paisDoClube).filter(x => x.porte === 'grande')) out.push({ nome: c.nome, forca: forcaNaLiga(c.nome, paisDoClube) + forcaDaLigaDoPais(paisDoClube) });
  return out;
}

/** A copa continental de clubes do ano (só quem se classificou na temporada anterior). */
export function copaContinental(v: Vida, pais: string, ano: number, clube: string, ajuste: number, classificado?: boolean): Campanha | undefined {
  // VIDA 49: o clube do dono sabe pela própria campanha anterior (a liga só guarda a última temporada fechada).
  if (!(classificado ?? classificadoParaContinental(v, pais, ano, clube))) return undefined;
  const conf = confederacaoDe(pais);
  const r = rngDe(v.id, 'continental', pais, ano, clube);
  const forca = forcaNaLiga(clube, pais, 4) + forcaDaLigaDoPais(pais) + ajuste + r.normal() * 0.35;
  const lista = clubesDoContinente(conf, pais).filter(x => x.nome !== clube);
  return jogarCampanha(r, idContinental(conf), forca, lista, true, () => ({ nome: 'um campeão de uma liga menor do continente', forca: 3 + forcaDaLigaDoPais('') + r.next() }), fixosDe50(v, idContinental(conf), ano, clube));
}

/* ------------------------------------------------------------ VIDA 32: o estadual */

/**
 * O campeonato estadual do clube no ano (Brasil): a primeira fase (três jogos contra clubes do estado) e o mata-mata
 * (quartas, semifinal e final), contra os clubes do mesmo estado no catálogo — com a força de cada um. O acaso é o de
 * `rngDe` (o sorteio do jogo não muda). Sem clubes do estado no catálogo, nada.
 */
export function estadualDoAno(v: Vida, uf: string, ano: number, clube: string, ajuste: number): Campanha | undefined {
  const rivais = clubesDoPais('BR').filter(c => c.nome !== clube && (() => { try { return municipio(c.cidade).uf === uf; } catch { return false; } })());
  if (!rivais.length) return undefined;
  const r = rngDe(v.id, 'estadual', uf, ano, clube);
  const forca = forcaNaLiga(clube, 'BR', 2) + ajuste + r.normal() * 0.35;
  const lista = rivais.map(c => ({ nome: c.nome, forca: forcaNaLiga(c.nome, 'BR') }));
  const anonimo = () => ({ nome: 'um time do interior', forca: 1.8 + r.next() * 0.8 });
  const c: Campanha = { id: idDoEstadual(uf), fase: 'primeira fase', jogos: 0, v: 0, e: 0, d: 0, adversarios: [] };
  const ja = new Set<string>();
  let pts = 0;
  for (let k = 0; k < 3; k++) { const a = adversario(r, lista, 0, ja, anonimo); ja.add(a.nome); const x = partidaDeCopa(r, forca - a.forca); c.jogos++; c[x]++; pts += x === 'v' ? 3 : x === 'e' ? 1 : 0; }
  if (!(pts >= 5 || (pts >= 4 && r.chance(0.6)))) return c;
  const fases: FaseDeCopa[] = ['quartas', 'semifinal', 'vice'];
  for (let k = 0; k < 3; k++) {
    const a = adversario(r, lista, k + 2, ja, anonimo);
    ja.add(a.nome); c.adversarios.push(a.nome);
    const x = partidaDeCopa(r, forca - a.forca);
    c.jogos++; c[x]++;
    const passou = x === 'v' || (x === 'e' && passaNosPenaltis(r, forca - a.forca));
    if (k === 2) {
      const [p, q] = placarDe(r, x);
      c.final = { adversario: a.nome, placar: `${p} a ${q}${x === 'e' ? `, ${passou ? 'vitória' : 'derrota'} nos pênaltis` : ''}` };
      c.fase = passou ? 'campeão' : 'vice';
      return c;
    }
    if (!passou) { c.fase = fases[k]; return c; }
    c.fase = fases[k + 1];
  }
  return c;
}

/* ------------------------------------------------------------ VIDA 31: o Mundial de Clubes */

/** O campeão continental de outra confederação (para o Mundial): um clube forte do catálogo dela — ou dito pelo que é. */
function campeaoDe(r: Rng, conf: Confederacao, excluir: string): { nome: string; forca: number } {
  const lista = clubesDoContinente(conf, '').filter(x => x.nome !== excluir);
  const base = conf === 'UEFA' ? 4.4 : conf === 'CONMEBOL' ? 4 : 3;
  return sortearAdversarioDeCopa(r, lista, 4, new Set(), () => ({ nome: conf === 'UEFA' ? 'o campeão europeu' : conf === 'CONMEBOL' ? 'o campeão sul-americano' : `o campeão da ${conf}`, forca: base + r.next() * 0.6 }));
}

/**
 * VIDA 31 · O MUNDIAL DE CLUBES de quem ganhou a copa continental no ano. Até 2004, a Copa Intercontinental: uma final só,
 * entre os campeões da América do Sul e da Europa (só eles a jogam). De 2005 em diante, o Mundial: os campeões da América
 * do Sul e da Europa entram na semifinal (contra um campeão de outra confederação) e se encontram, quase sempre, na final;
 * os campeões das outras confederações começam uma fase antes. Jogo único por fase, pênaltis no empate. Antes de 1960,
 * nada (não havia a disputa). O acaso é o de `rngDe` (o gerador principal não muda).
 */
export function mundialDeClubes(v: Vida, pais: string, ano: number, clube: string, ajuste: number): Campanha | undefined {
  if (ano < 1960) return undefined;
  const conf = confederacaoDe(pais);
  const id = idMundialDeClubes(ano);
  const grande = conf === 'CONMEBOL' || conf === 'UEFA';
  if (id === 'mundial:intercontinental' && !grande) return undefined;
  const r = rngDe(v.id, 'mundial-clubes', pais, ano, clube);
  const forca = forcaNaLiga(clube, pais, 4) + forcaDaLigaDoPais(pais) + ajuste + r.normal() * 0.35;
  const outra: Confederacao = conf === 'UEFA' ? 'CONMEBOL' : 'UEFA';
  const menores: Confederacao[] = (['CONCACAF', 'AFC', 'CAF', 'OFC'] as Confederacao[]).filter(x => x !== conf);
  // As fases desta campanha: as rodadas de quem não é da América do Sul nem da Europa; depois a semifinal; a final.
  const rodadas: { fase: FaseDeCopa; rival: { nome: string; forca: number } }[] = [];
  if (id === 'mundial:clubes') {
    if (!grande) rodadas.push({ fase: 'quartas', rival: campeaoDe(r, menores[r.int(0, menores.length - 1)], clube) });
    rodadas.push({ fase: 'semifinal', rival: grande ? campeaoDe(r, menores[r.int(0, menores.length - 1)], clube) : campeaoDe(r, r.chance(0.5) ? 'UEFA' : 'CONMEBOL', clube) });
  }
  const c: Campanha = { id, fase: rodadas[0]?.fase ?? 'semifinal', jogos: 0, v: 0, e: 0, d: 0, adversarios: [] };
  const fixo = fixosDe50(v, id, ano, clube);
  for (const x of rodadas) {
    const f = fixo?.[`m:${x.fase}`];
    const res = decidir50(partidaDeCopa(r, forca - x.rival.forca), f);
    const pen = fixo ? passaNosPenaltis(r, forca - x.rival.forca) : undefined;
    c.jogos++; c[res]++; c.adversarios.push(x.rival.nome);
    const passou = f ? f === 'v' : res === 'v' || (res === 'e' && (pen ?? passaNosPenaltis(r, forca - x.rival.forca)));
    if (!passou) { c.fase = x.fase; return c; }
  }
  // A final: contra o campeão da outra grande (o europeu, para o sul-americano — e vice-versa); às vezes, a zebra de outra confederação.
  const fin = grande && id === 'mundial:clubes' && r.chance(0.2) ? campeaoDe(r, menores[r.int(0, menores.length - 1)], clube) : campeaoDe(r, grande ? outra : 'UEFA', clube);
  const ff = fixo?.['m:final'];
  const res = decidir50(partidaDeCopa(r, forca - fin.forca), ff);
  const penF = fixo ? passaNosPenaltis(r, forca - fin.forca) : undefined;
  c.jogos++; c[res]++; c.adversarios.push(fin.nome);
  const venceu = ff ? ff === 'v' : res === 'v' || (res === 'e' && (penF ?? passaNosPenaltis(r, forca - fin.forca)));
  const [a, b] = placarDe(r, res);
  c.final = { adversario: fin.nome, placar: `${a} a ${b}${res === 'e' ? `, ${venceu ? 'vitória' : 'derrota'} nos pênaltis` : ''}` };
  c.fase = venceu ? 'campeão' : 'vice';
  return c;
}

/* ------------------------------------------------------------ REWORK 11.5 · ESP-02: as copas de quadra */

/*
 * O basquete e o vôlei não copiam o futebol: a copa nacional é dos OITO melhores da elite na temporada anterior
 * (quartas, semifinal e final — o formato das copas de quadra), e o torneio continental é dos que terminaram em cima
 * (os dois primeiros no basquete; o campeão no vôlei), com grupo e fase final. Sem catálogo de equipes, os adversários
 * são ditos pelo que são (uma equipe da elite, o campeão de outro país), com a força da posição deles.
 */
export type Quadra = 'basquete' | 'volei';
const NOME_QUADRA: Record<Quadra, string> = { basquete: 'basquete', volei: 'vôlei' };
/** Só onde o nome é inequívoco (o resto: dita pelo que é). */
const COPAS_DE_QUADRA: Record<Quadra, Record<string, string>> = { basquete: { BR: 'Copa Super 8' }, volei: { BR: 'Copa Brasil de Vôlei' } };
export const idDaCopaDeQuadra = (m: Quadra, pais: string): CompeticaoId => `copa:${pais}:${m}`;
export const idContinentalDeQuadra = (m: Quadra, c: Confederacao): CompeticaoId => `cont:${c}:${m}`;

function mataMata(r: Rng, id: CompeticaoId, forca: number, de: number, rival: (k: number) => { nome: string; forca: number }, grupos = false, fixo?: Fixos50): Campanha {
  const c: Campanha = { id, fase: FASES[de], jogos: 0, v: 0, e: 0, d: 0, adversarios: [] };
  const conta = (x: 'v' | 'e' | 'd') => { c.jogos++; c[x]++; };
  if (grupos) {
    let pts = 0;
    for (let k = 0; k < 3; k++) { const x = partidaDeCopa(r, forca - rival(0).forca); conta(x); pts += x === 'v' ? 3 : x === 'e' ? 1 : 0; }
    const sorte = fixo ? r.chance(0.4) : undefined;
    if (!(fixo?.g ? fixo.g === 'v' : pts >= 4 || (pts === 3 && (sorte ?? r.chance(0.4))))) { c.fase = 'primeira fase'; return c; }
  }
  for (let k = de; k <= 4; k++) {
    const a = rival(k);
    c.adversarios.push(a.nome);
    // Na quadra não há empate: decide quem faz mais (o empate da curva vira um jogo apertado, pela força).
    const f = fixo?.[String(k)];
    let x = partidaDeCopa(r, forca - a.forca);
    const pen = fixo ? passaNosPenaltis(r, forca - a.forca) : undefined;
    if (x === 'e') x = (pen ?? passaNosPenaltis(r, forca - a.forca)) ? 'v' : 'd';
    if (f) x = f;
    conta(x);
    if (k === 4) { c.fase = x === 'v' ? 'campeão' : 'vice'; c.final = { adversario: a.nome, placar: x === 'v' ? 'vitória' : 'derrota' }; return c; }
    if (x !== 'v') { c.fase = FASES[k]; return c; }
    c.fase = FASES[k + 1];
  }
  return c;
}

/**
 * As copas de quadra do ano para a equipe da vida: a nacional (quem terminou entre os oito da elite na temporada
 * anterior) e a continental (os de cima). `colocacaoAnterior`: a colocação na elite no ano anterior (ou nada).
 */
export function copasDeQuadra(v: Vida, m: Quadra, pais: string, ano: number, clube: string, nivel: number, colocacaoAnterior: number | undefined, ajuste: number): Campanha[] {
  if (nivel < 4 || colocacaoAnterior === undefined) return [];
  const out: Campanha[] = [];
  const base = 4 + ajuste + (8.5 - Math.min(20, colocacaoAnterior)) * 0.06;
  if (colocacaoAnterior <= 8) {
    const r = rngDe(v.id, 'copa_quadra', m, pais, ano, clube);
    const forca = base + r.normal() * 0.3;
    // Os rivais ficam mais fortes a cada fase (as quartas contra um dos oito; a final, quase sempre contra um dos de cima).
    out.push(mataMata(r, idDaCopaDeQuadra(m, pais), forca, 2, k => ({ nome: k >= 4 ? 'uma das equipes de cima da liga' : 'uma equipe da elite', forca: 3.9 + (k - 2) * 0.15 + r.normal() * 0.25 }), false, fixosDe50(v, idDaCopaDeQuadra(m, pais), ano, clube)));
  }
  if (colocacaoAnterior <= (m === 'basquete' ? 2 : 1)) {
    const r = rngDe(v.id, 'cont_quadra', m, pais, ano, clube);
    const conf = confederacaoDe(pais);
    const forca = base + forcaDaLigaDoPais(pais) * 0.6 + r.normal() * 0.3;
    out.push(mataMata(r, idContinentalDeQuadra(m, conf), forca, 3, k => ({ nome: k >= 4 ? 'o campeão de outro país do continente' : 'uma equipe de outro país', forca: 4 + (k - 2) * 0.12 + r.normal() * 0.35 }), true, fixosDe50(v, idContinentalDeQuadra(m, conf), ano, clube)));
  }
  return out;
}

/* ------------------------------------------------------------ Seleções */

/**
 * A força de uma seleção no futebol (na escala da tabela): onde o esporte é forte e popular, mais gente boa — a régua
 * de `selecao.concorrenciaNoPais` (popularidade × tamanho), de ~1 (um país pequeno sem tradição) a ~4,8.
 */
export function forcaDaSelecao(pais: string, d: Dominio = 'futebol'): number {
  const pop = temPerfil(pais) ? perfilDoPais(pais).esporte.popularidade[d] ?? (d === 'futsal' ? POPULARIDADE_FUTSAL[pais] ?? 0.6 : 1) : 0.7;
  const tamanho = Math.log10(Math.max(1, paisDoCatalogo(pais)?.populacao ?? 30) / 1000);
  return Math.round(clamp(1.2 + (pop - 0.6) * 3.2 + tamanho * 0.45, 0.8, 4.8) * 100) / 100;
}

/**
 * A campanha de uma seleção num torneio (três jogos de grupo e o mata-mata), pela força do país contra a do campo do
 * torneio — o Brasil e San Marino não têm a mesma chance. `extra`: o quanto quem joga acrescenta (ninguém ganha sozinho).
 */
export function campanhaDaSelecao(r: Rng, id: CompeticaoId, pais: string, extra: number, d: Dominio = 'futebol', passaDoGrupo?: boolean): Campanha {
  const mundial = id === idDaSelecao('mundial') || id.endsWith(':mundial');
  const forca = forcaDaSelecao(pais, d) + extra + r.normal() * 0.3;
  // O campo do torneio: no mundial, o mundo inteiro (a média sobe a cada fase); no continental, o continente.
  const media = mundial ? 3.1 : confederacaoDe(pais) === 'UEFA' || confederacaoDe(pais) === 'CONMEBOL' ? 3.2 : 2.6;
  const campo = (k: number) => ({ nome: 'uma seleção', forca: media - 0.6 + k * 0.35 + r.normal() * 0.5 });
  const c: Campanha = { id, fase: 'primeira fase', jogos: 0, v: 0, e: 0, d: 0, adversarios: [] };
  const conta = (x: 'v' | 'e' | 'd') => { c.jogos++; c[x]++; };
  let pts = 0;
  for (let k = 0; k < 3; k++) { const x = partidaDeCopa(r, forca - campo(0).forca); conta(x); pts += x === 'v' ? 3 : x === 'e' ? 1 : 0; }
  // VIDA 53: o jogo que decide o grupo, jogado pelo técnico na tela, manda (vencer classifica; perder elimina).
  if (!(passaDoGrupo ?? (pts >= 4 || (pts === 3 && r.chance(0.5))))) return c;
  for (let k = 1; k <= 4; k++) {
    const a = campo(k);
    const x = partidaDeCopa(r, forca - a.forca);
    conta(x);
    const passou = x === 'v' || (x === 'e' && passaNosPenaltis(r, forca - a.forca));
    if (k === 4) { c.fase = passou ? 'campeão' : 'vice'; return c; }
    if (!passou) { c.fase = FASES[k]; return c; }
    c.fase = FASES[k + 1];
  }
  return c;
}

/** A fase em palavras ("caiu nas quartas", "foi campeã") — o texto da campanha de uma seleção. */
export const faseDaSelecaoEmPalavras = (f: FaseDeCopa) => ({ 'primeira fase': 'caiu na fase de grupos', oitavas: 'caiu nas oitavas', quartas: 'caiu nas quartas', semifinal: 'caiu na semifinal', vice: 'perdeu a final', campeão: 'foi campeã' } as Record<FaseDeCopa, string>)[f];
/** A fase em palavras para um clube ("parou nas quartas", "vice", "campeão"). */
export const faseDoClubeEmPalavras = (f: FaseDeCopa) => ({ 'primeira fase': 'caiu na primeira fase', oitavas: 'parou nas oitavas', quartas: 'parou nas quartas', semifinal: 'parou na semifinal', vice: 'chegou à final e perdeu', campeão: 'foi campeão' } as Record<FaseDeCopa, string>)[f];

/** Um id estável de troféu (a galeria do REWORK 11.5 lê por ele): a competição, o ano e o clube. */
export const trofeuIdDe = (competicaoId: CompeticaoId, ano: number, clube?: string) => `${competicaoId}:${ano}${clube ? `:${clube.replace(/[^A-Za-z0-9]+/g, '-').toLowerCase()}` : ''}`;

/** Um nome de competição antigo (string) → o id, quando dá para saber (o palmarés dos saves de antes). */
export function idPeloNome(pais: string, nome: string): CompeticaoId | undefined {
  for (let n = 4; n >= 1; n--) if (divisaoDoNivel(n, pais) === nome) return idDaLiga(pais, n);
  return undefined;
}


/* ------------------------------------------------------------ HOTFIX 11.5.1: os campeões do mundo da vida */

/**
 * Anota no histórico do país quem ganhou uma copa do ano em que o clube da vida a disputou: o próprio clube (campeão), o
 * adversário da final (vice), ou — eliminado antes — o clube fica em `fora` (o campeão sorteado nunca é ele).
 */
export function anotarCopaNoHistorico(v: Vida, pais: string, ano: number, id: CompeticaoId, clube: string, fase: FaseDeCopa, campeao?: string): void {
  const tipo = id.startsWith('cont:') ? 'cont' : id.startsWith('copa:') && id.split(':').length === 2 ? 'copa' : undefined;
  if (!tipo) return;
  const liga = ligaDe(v, pais);
  const h = (liga.historico ??= []);
  let x = h.find(y => y.ano === ano);
  if (!x) { x = { ano }; h.push(x); h.sort((a, b) => a.ano - b.ano); if (h.length > 30) h.splice(0, h.length - 30); }
  if (fase === 'campeão') x[tipo] = clube;
  else {
    if (campeao) x[tipo] = campeao;
    if (!(x.fora ??= []).includes(clube)) x.fora.push(clube);
  }
}

/** Um sorteio pesado pela força (o grande ganha mais; o tradicional às vezes; a zebra, raramente). */
function pelaForca(r: Rng, lista: { nome: string; forca: number }[]): string | undefined {
  if (!lista.length) return undefined;
  const pesos = lista.map(x => Math.exp(x.forca * 1.5));
  let u = r.next() * pesos.reduce((s, p) => s + p, 0);
  for (let i = 0; i < lista.length; i++) { u -= pesos[i]; if (u <= 0) return lista[i].nome; }
  return lista[lista.length - 1].nome;
}

/** O campeão da copa nacional do país no ano (o anotado; senão, o sorteio estável do mundo, sem os clubes da vida que caíram). */
export function campeaoDaCopaNoAno(v: Vida, pais: string, ano: number): string | undefined {
  const x = v.caminhos.ligas?.[pais]?.historico?.find(y => y.ano === ano);
  if (x?.copa) return x.copa;
  if (!clubesDoPais(pais).length) return undefined;
  const r = rngDe(v.id, 'copa-campeao', pais, ano);
  if (r.chance(0.06)) return SEM_CATALOGO + nomeSemCatalogo(pais, cidadesDoPais(pais).map(m => m.nome), 2, ano * 20 + 19, new Set(clubesDoPais(pais).map(c => c.nome)));
  return pelaForca(r, clubesDoPais(pais).filter(c => !x?.fora?.includes(c.nome)).map(c => ({ nome: c.nome, forca: forcaNaLiga(c.nome, pais) })));
}

/** O campeão continental de clubes da confederação do país no ano (o anotado; senão, o sorteio estável da confederação). */
export function campeaoContinentalNoAno(v: Vida, pais: string, ano: number): string | undefined {
  const x = v.caminhos.ligas?.[pais]?.historico?.find(y => y.ano === ano);
  if (x?.cont) return x.cont;
  const conf = confederacaoDe(pais);
  const lista = clubesDoContinente(conf, '').filter(c => !x?.fora?.includes(c.nome));
  return pelaForca(rngDe(v.id, 'cont-campeao', conf, ano), lista);
}

/** O histórico de campeões do país (as temporadas que a vida viu), do mais recente ao mais antigo. */
export function campeoesDoPais(v: Vida, pais: string): { ano: number; liga?: string; copa?: string; cont?: string }[] {
  return [...(v.caminhos.ligas?.[pais]?.historico ?? [])].reverse().map(x => ({ ano: x.ano, liga: x.liga, copa: campeaoDaCopaNoAno(v, pais, x.ano), cont: campeaoContinentalNoAno(v, pais, x.ano) }));
}

/** Grava os campeões do ano (copa e continental) quando a vida o viveu: a leitura depois não depende do que está carregado. */
export function fixarCampeoesDoAno(v: Vida, pais: string, ano: number): void {
  const x = ligaDe(v, pais).historico?.find(y => y.ano === ano);
  if (!x) return;
  x.copa ??= campeaoDaCopaNoAno(v, pais, ano);
  x.cont ??= campeaoContinentalNoAno(v, pais, ano);
  if (!x.copa) delete x.copa;
  if (!x.cont) delete x.cont;
}
