/**
 * Partidos políticos registrados no TSE (situação em 2026). Fonte: lista
 * de partidos com registro no TSE e notícias oficiais do tribunal (registro
 * do Missão em 4/11/2025; PMB renomeado Democrata em 2/12/2025). Ver o
 * relatório do FIX #3.
 *
 * NEUTRALIDADE — o jogo usa só o nome e a sigla. Nenhuma ideologia, nenhum
 * programa, nenhum bônus: o tamanho do diretório que convida a pessoa é LOCAL
 * e sorteado por cidade (num lugar o diretório de um partido é grande; em
 * outro, pequeno), nunca derivado do tamanho nacional do partido. Eleições,
 * mandatos, crises e escândalos do jogo são simulação do universo do
 * personagem — nada disso é atribuído a partido real.
 */

import { PARTIDO_NO_TEMPO, nomeNoAno } from '../eras/base/partidos';
import { mesHistoricoCorrente } from '../eras/base/moedas';
import { partidoDaEpoca } from '../eras/base/sociedade4';

export interface Partido {
  sigla: string;
  nome: string;
  /** Como o partido costuma ser chamado ("o PT", "a Rede", "o Novo"). */
  chamado: string;
  artigo: 'o' | 'a';
}

export const PARTIDOS_REAIS: readonly Partido[] = [
  { sigla: 'AGIR', nome: 'Agir', chamado: 'Agir', artigo: 'o' },
  { sigla: 'AVANTE', nome: 'Avante', chamado: 'Avante', artigo: 'o' },
  { sigla: 'CIDADANIA', nome: 'Cidadania', chamado: 'Cidadania', artigo: 'o' },
  { sigla: 'DC', nome: 'Democracia Cristã', chamado: 'DC', artigo: 'a' },
  { sigla: 'DEMOCRATA', nome: 'Democrata', chamado: 'Democrata', artigo: 'o' },
  { sigla: 'MDB', nome: 'Movimento Democrático Brasileiro', chamado: 'MDB', artigo: 'o' },
  { sigla: 'MISSÃO', nome: 'Partido Missão', chamado: 'Missão', artigo: 'o' },
  { sigla: 'MOBILIZA', nome: 'Mobilização Nacional', chamado: 'Mobiliza', artigo: 'o' },
  { sigla: 'NOVO', nome: 'Partido Novo', chamado: 'Novo', artigo: 'o' },
  { sigla: 'PCB', nome: 'Partido Comunista Brasileiro', chamado: 'PCB', artigo: 'o' },
  { sigla: 'PCdoB', nome: 'Partido Comunista do Brasil', chamado: 'PCdoB', artigo: 'o' },
  { sigla: 'PCO', nome: 'Partido da Causa Operária', chamado: 'PCO', artigo: 'o' },
  { sigla: 'PDT', nome: 'Partido Democrático Trabalhista', chamado: 'PDT', artigo: 'o' },
  { sigla: 'PL', nome: 'Partido Liberal', chamado: 'PL', artigo: 'o' },
  { sigla: 'PODE', nome: 'Podemos', chamado: 'Podemos', artigo: 'o' },
  { sigla: 'PP', nome: 'Progressistas', chamado: 'PP', artigo: 'o' },
  { sigla: 'PRD', nome: 'Partido Renovação Democrática', chamado: 'PRD', artigo: 'o' },
  { sigla: 'PRTB', nome: 'Partido Renovador Trabalhista Brasileiro', chamado: 'PRTB', artigo: 'o' },
  { sigla: 'PSB', nome: 'Partido Socialista Brasileiro', chamado: 'PSB', artigo: 'o' },
  { sigla: 'PSD', nome: 'Partido Social Democrático', chamado: 'PSD', artigo: 'o' },
  { sigla: 'PSDB', nome: 'Partido da Social Democracia Brasileira', chamado: 'PSDB', artigo: 'o' },
  { sigla: 'PSOL', nome: 'Partido Socialismo e Liberdade', chamado: 'PSOL', artigo: 'o' },
  { sigla: 'PSTU', nome: 'Partido Socialista dos Trabalhadores Unificado', chamado: 'PSTU', artigo: 'o' },
  { sigla: 'PT', nome: 'Partido dos Trabalhadores', chamado: 'PT', artigo: 'o' },
  { sigla: 'PV', nome: 'Partido Verde', chamado: 'PV', artigo: 'o' },
  { sigla: 'REDE', nome: 'Rede Sustentabilidade', chamado: 'Rede', artigo: 'a' },
  { sigla: 'REPUBLICANOS', nome: 'Republicanos', chamado: 'Republicanos', artigo: 'o' },
  { sigla: 'SOLIDARIEDADE', nome: 'Solidariedade', chamado: 'Solidariedade', artigo: 'o' },
  { sigla: 'UNIÃO', nome: 'União Brasil', chamado: 'União Brasil', artigo: 'o' },
  { sigla: 'UP', nome: 'Unidade Popular', chamado: 'UP', artigo: 'a' }
];

/**
 * FORA DO BRASIL o jogo não usa partido real (escolher alguns nomes de outros
 * países seria um juízo; usá-los numa simulação de escândalos, pior). Os
 * partidos são descritos pela posição no espectro, sem nome próprio e sem
 * programa: "o partido de centro-esquerda". A posição não dá bônus nem pena.
 */
export const PARTIDOS_GENERICOS: readonly Partido[] = [
  { sigla: '~esquerda', nome: 'partido de esquerda', chamado: 'partido de esquerda', artigo: 'o' },
  { sigla: '~centro_esquerda', nome: 'partido de centro-esquerda', chamado: 'partido de centro-esquerda', artigo: 'o' },
  { sigla: '~centro', nome: 'partido de centro', chamado: 'partido de centro', artigo: 'o' },
  { sigla: '~centro_direita', nome: 'partido de centro-direita', chamado: 'partido de centro-direita', artigo: 'o' },
  { sigla: '~direita', nome: 'partido de direita', chamado: 'partido de direita', artigo: 'o' },
  { sigla: '~verde', nome: 'partido verde', chamado: 'partido verde', artigo: 'o' },
  { sigla: '~regional', nome: 'partido regional', chamado: 'partido regional', artigo: 'o' }
];

/** O partido pelo que está guardado na vida (sigla; saves antigos guardam o nome fictício, que continua valendo como está). */
export const partidoDe = (x: string | undefined): Partido | undefined => (x ? (emVidaHistorica() ? daHistoria(x) : undefined) ?? PARTIDOS_REAIS.find(p => p.sigla === x) ?? daHistoria(x) ?? PARTIDOS_GENERICOS.find(p => p.sigla === x) ?? PARTIDOS_FUNDADOS41.get(x) ?? { sigla: x, nome: x, chamado: x, artigo: 'o' } : undefined);
/** VIDA 41: os partidos que a vida fundou (registrados quando a vida é lida). */
export const PARTIDOS_FUNDADOS41 = new Map<string, Partido>();

const emVidaHistorica = () => { const mh = mesHistoricoCorrente(); return mh !== null && mh < 2026 * 12; };

/** ERAS HISTÓRICAS: um partido que já não existe com esse nome (o PFL, o PMDB), com o nome que tinha no ano corrente. */
function daHistoria(id: string): Partido | undefined {
  // ERAS v4: os partidos de outros países na época (`eras/paises/<id>/sociedade`), pelo id.
  const p = PARTIDO_NO_TEMPO.get(id) ?? partidoDaEpoca(id);
  if (!p) return undefined;
  const mh = mesHistoricoCorrente();
  const n = nomeNoAno(p, mh !== null ? Math.floor(mh / 12) : 2026);
  return { sigla: p.sigla, nome: n.nome, chamado: n.chamado, artigo: p.artigo };
}

/** "o PT", "a Rede". */
export const oPartido = (x: string | undefined) => { const p = partidoDe(x); return p ? `${p.artigo} ${p.chamado}` : 'o partido'; };
/** "ao PT", "à Rede". */
export const aoPartido = (x: string | undefined) => { const p = partidoDe(x); return p ? `${p.artigo === 'a' ? 'à' : 'ao'} ${p.chamado}` : 'ao partido'; };
/** "pelo PT", "pela Rede". */
export const peloPartido = (x: string | undefined) => { const p = partidoDe(x); return p ? `${p.artigo === 'a' ? 'pela' : 'pelo'} ${p.chamado}` : 'pelo partido'; };
/** "PT (Partido dos Trabalhadores)" — para a ficha. */
export const nomeCompletoPartido = (x: string | undefined) => { const p = partidoDe(x); return p ? (p.chamado === p.nome ? p.nome : `${p.chamado} (${p.nome})`) : ''; };
