/**
 * ERAS HISTÓRICAS · leituras de tela (sem estado): a década visual, o nome do aparelho, a moeda do mês.
 * Vida contemporânea: nada (as telas ficam como sempre).
 */
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { meioDeComunicacao } from '../../motor/eras/base/contexto';
import { PLATAFORMAS_DESDE } from '../../motor/eras/base/tecnologias';
import { padraoEm } from '../../motor/eras/base/moedas';
import { moedaNoMes, pacoteDaEra } from '../../motor/eras/base/pacote';
import { ladoDaVida, paisDaVida } from '../../motor/mundo/vida';
import { paisDaCidade } from '../../motor/dados/lugares';
import type { MeioDeComunicacao } from '../../motor/eras/base/tecnologias';

/** A década que dá o tom da tela (depois de 2025, a vida histórica fica no tom dos anos 2020). */
export function decadaVisual(v: Vida): number | undefined {
  if (!v.era) return undefined;
  return Math.max(1900, Math.min(2020, Math.floor(anoDe(v.t) / 10) * 10));
}

export const NOME_DO_APARELHO: Record<MeioDeComunicacao, string> = { cartas: 'Cartas', fixo: 'Telefone', celular: 'Celular', smartphone: 'Celular' };
export const GUARDAR_O_APARELHO: Record<MeioDeComunicacao, string> = { cartas: 'Guardar as cartas', fixo: 'Pôr o fone no gancho', celular: 'Guardar o celular', smartphone: 'Guardar o celular' };
export const ICONE_DO_APARELHO: Record<MeioDeComunicacao, string> = {
  cartas: 'M3 6h18v12H3zM3 6l9 7 9-7',
  fixo: 'M5 9c0-3 3-5 7-5s7 2 7 5l-2 2c-1-1-3-2-5-2s-4 1-5 2zM6 13h12l1 7H5z',
  celular: 'M9 1v4M8 5h8a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM9 8h6v4H9zM9 15h1M12 15h1M15 15h0M9 18h1M12 18h1',
  smartphone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2'
};

/** VIDA 66: na vida histórica, antes da primeira rede social não há aba de redes (em 1916, "Redes sociais" e "o celular" apareciam na Semana). */
export const antesDasRedes66 = (v: Vida): boolean => !!v.era && anoDe(v.t) < Math.min(...Object.values(PLATAFORMAS_DESDE));

/** VIDA 66: a rede já existe no ano da vida (em 2012 o celular mostrava o TikTok, que só chega em 2018). */
export const redeExiste66 = (v: Vida, rede: string): boolean => !v.era || anoDe(v.t) >= (PLATAFORMAS_DESDE[rede] ?? 0);

export const meioDaVida = (v: Vida): MeioDeComunicacao => meioDeComunicacao(v);

/** O símbolo da moeda do mês (vida histórica até 2025); senão, nada. */
export const simboloDaEpoca = (v: Vida): string | undefined => simboloEm55(v, v.t);

/** VIDA 55: o país em que a vida estava no mês `t` (as mudanças registradas; num save antigo, o natal até a moradia de agora). */
export function paisEm55(v: Vida, t: number): string {
  const mud = v.paises55 ?? [];
  const natal = paisDaCidade(v.eu.municipioNatal);
  if (!mud.length) return t >= v.moradia.tInicio || natal === paisDaVida(v) ? paisDaVida(v) : natal;
  return mud.filter(m => m.t <= t).pop()?.pais ?? natal;
}
/** A moeda do mês `t`, no país em que a vida estava (antes, a linha do tempo mostrava sempre a moeda do Brasil). */
export function simboloEm55(v: Vida, t: number): string | undefined {
  if (!v.era || anoDe(t) > 2025) return undefined;
  // ERAS v3: a moeda do país onde a vida está (o Brasil pela cadeia da v1; os outros pelos pacotes).
  const pais = paisEm55(v, t);
  if (pais === 'BR') return padraoEm(t).simbolo;
  const p = pacoteDaEra(pais);
  return p ? moedaNoMes(p, t, ladoDaVida(v)).simbolo : undefined;
}

/** ERAS v3: o país da época como selo (nome curto) — fora do Brasil e quando o Estado tem outro nome no período. */
export function nomeDoPaisNaEpoca(v: Vida): string | undefined {
  if (!v.era || anoDe(v.t) > 2025) return undefined;
  const pais = paisDaVida(v);
  const p = pacoteDaEra(pais);
  if (!p) return undefined;
  const lado = ladoDaVida(v);
  if (p.divisao && lado === 'leste') return 'Alemanha Oriental';
  if (pais === 'DE' && p.divisao && anoDe(v.t) >= p.divisao.de[0] && anoDe(v.t) < p.divisao.ate[0] + (v.t % 12 >= 9 ? 1 : 0)) return 'Alemanha Ocidental';
  return undefined;
}

/**
 * ERAS MODERNAS: o nome curto de uma rede no ano da vida — o X se chamava Twitter até julho de 2023 (a mudança de nome).
 * Vida contemporânea, ou depois disso: o nome de sempre.
 */
export function nomeDaRedeNaEpoca(v: Vida, id: string, nome: string): string {
  return id === 'x' && v.era && v.t < 2023 * 12 + 6 ? 'Twitter' : nome;
}
