/**
 * VIDA 40 · item 2 — CARTÕES NO FUTEBOL E NO FUTSAL. Antes, a temporada do atleta tinha partidas, gols, assistências e
 * minutos, e nenhum cartão. Agora cada temporada tem amarelos e vermelhos, as suspensões que eles dão e o que um vermelho
 * marcante deixa na biografia e no nome.
 *
 *   QUANTOS    por jogo jogado, pela posição (o zagueiro e o volante levam mais que o atacante; o goleiro, quase nenhum),
 *              pelo temperamento (a impulsividade construída nas escolhas) e pelo perfil (o Marrento compra briga)
 *   SUSPENSÃO  a regra do campeonato: três amarelos tiram um jogo; o vermelho tira um ou dois (o tribunal julga o lance)
 *   PESO       o vermelho custa um pouco de nome no mercado; o primeiro da carreira e o vermelho de quem já vinha
 *              colecionando entram na biografia
 *
 * Taxas de referência (aproximadas, ordem de grandeza das ligas nacionais): cerca de 4 a 5 amarelos e 0,2 vermelho por
 * jogo somando os dois times — um titular de defesa leva perto de 0,25 amarelo por jogo; um atacante, perto de 0,12.
 * Abstração assumida: os cartões saem por temporada, não lance a lance.
 *
 * Sorteio derivado (`rngDe`): não consome o acaso da temporada — gols, notas e colocações seguem iguais.
 */
import type { CarreiraEsportiva, Posicao, Temporada, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { peloClube } from '../dados/clubes';

/** Amarelos esperados por jogo inteiro jogado, pela posição. */
const AMARELO: Record<Posicao, number> = { goleiro: 0.04, zagueiro: 0.24, lateral: 0.2, volante: 0.27, meia: 0.16, ponta: 0.13, atacante: 0.12 };
/** Vermelhos por jogo inteiro, pela posição. */
const VERMELHO: Record<Posicao, number> = { goleiro: 0.006, zagueiro: 0.016, lateral: 0.012, volante: 0.017, meia: 0.008, ponta: 0.008, atacante: 0.007 };

export interface CartoesDoAno40 { amarelos: number; vermelhos: number; suspensao: number }

/** O temperamento em campo: 0,6 (sereno) a 1,8 (pavio curto). */
export function temperamentoEmCampo40(v: Vida, e: CarreiraEsportiva): number {
  const imp = v.personalidade?.tracos?.impulsividade ?? 0;
  const marrento = e.perfil28?.principal === 'marrento' || e.perfil28?.secundarios?.includes('marrento');
  return clamp(1 + imp / 160 + (marrento ? 0.3 : 0), 0.6, 1.8);
}

const poisson = (l: number, u: () => number) => { let k = 0, p = Math.exp(-l), s = p; const x = u(); while (x > s && k < 40) { k++; p *= l / k; s += p; } return k; };

/** Os cartões de uma temporada de futebol ou futsal (só lê; quem aplica é `aplicarCartoes40`). */
export function cartoesDaTemporada40(v: Vida, e: CarreiraEsportiva, t: Temporada): CartoesDoAno40 {
  if (e.modalidade !== 'futebol' && e.modalidade !== 'futsal') return { amarelos: 0, vermelhos: 0, suspensao: 0 };
  const pos: Posicao = t.posicao ?? (e.modalidade === 'futsal' ? (e.futsal?.funcao === 'goleiro' ? 'goleiro' : 'meia') : 'meia');
  // O jogo "inteiro" equivalente: o titular joga quase tudo; quem entra, um pedaço.
  const jogos = t.titular + Math.max(0, t.partidas - t.titular) * 0.3;
  const r = rngDe(v.id, 'cartoes40', e.clube, t.ano);
  const u = () => r.next();
  const temp = temperamentoEmCampo40(v, e);
  // No futsal, o jogo é curto e a falta acumula para o time: um pouco menos de amarelo por jogo, o mesmo vermelho.
  const fAm = e.modalidade === 'futsal' ? 0.8 : 1;
  const amarelos = poisson(jogos * AMARELO[pos] * fAm * temp, u);
  const vermelhos = Math.min(3, poisson(jogos * VERMELHO[pos] * temp * temp, u));
  let suspensao = Math.floor(amarelos / 3);
  for (let i = 0; i < vermelhos; i++) suspensao += u() < 0.7 ? 1 : 2;
  return { amarelos, vermelhos, suspensao };
}

/**
 * Aplica os cartões na temporada que está fechando: grava os números, tira os jogos de suspensão das partidas (e dos
 * minutos), soma aos totais e devolve as frases que a biografia deve guardar.
 */
export function aplicarCartoes40(v: Vida, e: CarreiraEsportiva, t: Temporada): string[] {
  const c = cartoesDaTemporada40(v, e, t);
  if (!c.amarelos && !c.vermelhos) return [];
  t.amarelos = c.amarelos;
  t.vermelhos = c.vermelhos;
  const fora = Math.min(c.suspensao, Math.max(0, t.partidas - 1));
  if (fora > 0) {
    t.suspensao = fora;
    const doTitular = Math.min(fora, t.titular);
    t.titular -= doTitular;
    t.partidas -= fora;
    if (t.minutos !== undefined) t.minutos = Math.max(0, t.minutos - doTitular * 85 - (fora - doTitular) * 20);
  }
  // Os totais da carreira (a mesma forma que `fecharTemporada` cria logo depois; aqui só se garante que existem).
  const tot = (e.totais ??= { temporadas: 0, partidas: 0, gols: 0, assistencias: 0, minutos: 0 });
  const antes = tot.vermelhos ?? 0;
  tot.amarelos = (tot.amarelos ?? 0) + c.amarelos; tot.vermelhos = antes + c.vermelhos;
  if (c.vermelhos) e.reputacao = Math.round(clamp((e.reputacao ?? 30) - c.vermelhos));
  const frases: string[] = [];
  if (c.vermelhos && antes === 0) frases.push(`O primeiro cartão vermelho da carreira, em ${t.ano}, ${peloClube(t.clube)}: o caminho do vestiário sozinho, o estádio inteiro olhando.`);
  else if (c.vermelhos >= 2) frases.push(`${c.vermelhos} expulsões em ${t.ano}: a imprensa passou a falar mais do seu pavio do que do seu futebol.`);
  if (c.amarelos >= 12) frases.push(`${c.amarelos} amarelos em ${t.ano}: o técnico pediu calma, e a suspensão chegou mais de uma vez.`);
  return frases;
}
