/**
 * Nomes por país e por geração. Uma avó nascida em 1955 não se chama
 * Valentina, e um bebê de 2030 raramente se chama Francisca — em Recife ou
 * em Osaka. As listas moram nos perfis dos países (`mundo/paises/*`); um
 * país pode ter vários grupos (as línguas e as regiões dele), e quem nasce
 * numa divisão onde um grupo é comum tende a nascer nele, sem que ninguém
 * vire carimbo: há mistura.
 */

import { mesHistoricoCorrente } from '../eras/base/moedas';
import type { Genero } from '../tipos';
import type { Rng } from '../rng';
import type { Geracao, GrupoDeNomes } from '../mundo/tipos';
import { PAIS_PADRAO, perfilDoPais, temPerfil } from '../mundo/registro';

const perfilNomes = (pais: string) => perfilDoPais(temPerfil(pais) ? pais : PAIS_PADRAO).nomes;

function geracao(pais: string, anoNasc: number): Geracao {
  const [a, b] = perfilNomes(pais).cortes ?? [1972, 2004];
  if (anoNasc < a) return 'antiga';
  if (anoNasc < b) return 'meio';
  return 'nova';
}

/** O grupo de nomes de quem nasce numa divisão do país (a maioria no grupo do lugar; alguns em outro). */
export function grupoDeNomes(r: Rng, pais: string, divisao?: string): GrupoDeNomes {
  const grupos = perfilNomes(pais).grupos;
  if (grupos.length === 1) return grupos[0];
  // `peso` é a parcela NACIONAL do grupo. Dentro das divisões dele, a parcela local é muito maior: ×60 aproxima
  // "parcela nacional ÷ peso da região na população" (uma região típica tem 1–3% do país); fora delas, quase ninguém
  // nasce com os nomes de lá (×0,05). Os grupos nacionais (sem `divisoes`) valem o próprio peso em todo lugar.
  // ERAS v3: numa vida histórica, os grupos que chegaram com a imigração recente ainda não existem (os trabalhadores
  // turcos na Alemanha a partir de 1961; a imigração do sul da Ásia no Reino Unido a partir dos anos 1950). O sorteio é o
  // mesmo (um só), só o peso muda: a vida contemporânea não sente.
  const mh = mesHistoricoCorrente();
  const existe = (g: GrupoDeNomes) => mh === null || Math.floor(mh / 12) >= (GRUPO_DESDE[g.id] ?? -Infinity);
  return r.weighted(grupos, g => (existe(g) ? 1 : 0) * g.peso * (divisao && g.divisoes ? (g.divisoes.includes(divisao) ? 60 : 0.05) : 1))!;
}
/** O ano em que o grupo de nomes passa a existir no país (Bundesamt für Migration und Flüchtlinge; Office for National Statistics). */
const GRUPO_DESDE: Readonly<Record<string, number>> = { de_turco: 1961, sul_asiatico: 1950 };

/** VIDA 68: o feminino de um sobrenome que muda com o gênero (o que não muda volta igual). */
function noFeminino(s: string, flexao: NonNullable<GrupoDeNomes['flexao']>): string {
  if (flexao === 'ru') return /(ov|ev|iov|in|yn)$/.test(s) ? `${s}a` : /sky$/.test(s) ? s.replace(/sky$/, 'skaya') : s;
  // VIDA 77: Černý → Černá; Hájek → Hájková; Němec → Němcová; Kučera → Kučerová; Krejčí não muda.
  if (flexao === 'cz') return /í$/.test(s) ? s : /ý$/.test(s) ? s.replace(/ý$/, 'á') : /[eě]k$/.test(s) && s !== 'Marek' ? s.replace(/[eě]k$/, 'ková') : /ec$/.test(s) ? s.replace(/ec$/, 'cová') : `${s.replace(/a$/, '')}ová`;
  return /os$/.test(s) ? s.replace(/os$/, 'ou') : /[ai]s$/.test(s) ? s.slice(0, -1) : s;
}
const contem = (g: GrupoDeNomes, sobrenome: string) => { const p = sobrenome.split(' '); return g.sobrenomes.some(s => p.includes(s) || (!!g.flexao && p.includes(noFeminino(s, g.flexao)))); };
const grupoPorSobrenome = (pais: string, sobrenome?: string) =>
  sobrenome ? perfilNomes(pais).grupos.find(g => contem(g, sobrenome)) : undefined;

/** VIDA 68: o sobrenome da família na forma do gênero de quem o usa (Ivanov, Ivanova). Fora desses países, o mesmo. */
export function sobrenomeNoGenero(sobrenome: string, genero: Genero, pais: string): string {
  const g = grupoPorSobrenome(pais, sobrenome);
  if (!g?.flexao) return sobrenome;
  const base = g.sobrenomes.find(s => s === sobrenome || noFeminino(s, g.flexao!) === sobrenome);
  return !base ? sobrenome : genero === 'feminino' ? noFeminino(base, g.flexao) : base;
}

/**
 * Um prenome. `pais` e `divisao` dizem onde a pessoa nasce; `sobrenome`, se
 * já se sabe, puxa o grupo da família (o filho de uma família tâmil em
 * Mumbai tende a ter nome tâmil).
 */
export function sortearNome(r: Rng, genero: Genero, anoNasc: number, pais = PAIS_PADRAO, divisao?: string, sobrenome?: string): string {
  const perfil = perfilNomes(pais);
  if (genero === 'nao_binario' && perfil.neutros?.length) return r.pick(perfil.neutros);
  const grupo = grupoPorSobrenome(pais, sobrenome) ?? grupoDeNomes(r, pais, divisao);
  // Um pouco de mistura entre gerações vizinhas — nome não é regra.
  let g = geracao(pais, anoNasc);
  if (r.chance(0.08)) {
    if (g === 'antiga' || g === 'nova') g = 'meio';
    else g = anoNasc < (perfil.cortes?.[1] ?? 2004) - 9 ? 'antiga' : 'nova';
  }
  return r.pick(genero === 'feminino' ? grupo.fem[g] : grupo.masc[g]);
}

/** Um sobrenome de família do país (dois, onde se usam dois: "García López"). */
export function sortearSobrenome(r: Rng, pais = PAIS_PADRAO, divisao?: string, genero?: Genero): string {
  const grupo = grupoDeNomes(r, pais, divisao);
  if (grupo.sobrenome === 'dois') {
    const a = r.pick(grupo.sobrenomes);
    let b = r.pick(grupo.sobrenomes);
    for (let k = 0; k < 4 && b === a; k++) b = r.pick(grupo.sobrenomes);
    return `${a} ${b}`;
  }
  const s = r.pick(grupo.sobrenomes);
  return genero === 'feminino' && grupo.flexao ? noFeminino(s, grupo.flexao) : s;
}

/**
 * O sobrenome de quem nasce, pelo costume do lugar onde nasce:
 *  - onde se usam dois (o mundo hispânico), o primeiro do pai e o primeiro da mãe;
 *  - nos demais (inclusive o costume luso, em que a família já usa o nome
 *    que passa), o da família: o do pai, ou o da mãe quando não há pai.
 */
export function sobrenomeDeQuemNasce(pais: string, doPai?: string, daMae?: string, semente?: string): string | undefined {
  const base = doPai || daMae;
  if (!base) return undefined;
  const grupo = grupoPorSobrenome(pais, base) ?? perfilNomes(pais).grupos[0];
  if (grupo.sobrenome === 'dois' && doPai && daMae) return `${doPai.split(' ')[0]} ${daMae.split(' ')[0]}`;
  // REWORK 4 — o costume luso (Brasil, Portugal): muitas famílias dão os dois, o último da mãe e depois o do pai
  // ("Souza Lima"); outras, só o da família. A escolha é de cada casal (estável pela semente: o mesmo bebê, o mesmo nome).
  if (perfilNomes(pais).grupos.some(g => g.sobrenome === 'luso') && doPai && daMae && semente !== undefined) {
    let h = 0;
    for (const ch of semente) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    if (h % 10 < 6) {
      const m = daMae.split(' ').pop()!, p = doPai.split(' ').pop()!;
      return m === p ? p : `${m} ${p}`;
    }
  }
  return base;
}

/** O país dá dois sobrenomes a quem nasce (o primeiro do pai e o primeiro da mãe)? */
export const usaDoisSobrenomes = (pais: string) => perfilNomes(pais).grupos.some(g => g.sobrenome === 'dois');

export const NOMES_PET_CACHORRO = ['Pipoca', 'Thor', 'Mel', 'Bidu', 'Luna', 'Paçoca', 'Bob', 'Pretinha', 'Nina', 'Scooby', 'Belinha', 'Fred'];
export const NOMES_PET_GATO = ['Frajola', 'Mingau', 'Salem', 'Mia', 'Tom', 'Nala', 'Garfield', 'Amora', 'Chico', 'Jade'];
