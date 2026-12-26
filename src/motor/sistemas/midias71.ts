/**
 * VIDA 71 · O QUE EXISTE PARA QUEM ATUA E DIRIGE, no ano e no país da vida. Fonte única: o teste, a proposta, a agenda do
 * ano, o convite direto, a casa que contrata e o nome do prêmio perguntam aqui (antes, cada um tinha a sua lista, e uma
 * vida de 1984 recebia proposta de "uma plataforma de streaming").
 *
 * As datas da televisão e do streaming são as da época (`eras/base/contexto`); as da produção local são aproximações
 * ditas em `docs/notas/FONTES-71-palco.md`.
 */
import type { ItemCurriculo, Vida } from '../tipos';
import { datasNoPais, existeNoPais } from '../eras/base/contexto';
import { paisDaVida } from '../mundo/vida';
import { anoDe } from '../tempo';

type Tipo = ItemCurriculo['tipo'];

/** O ano em que cada país passou a fazer telenovela (capítulos diários ou quase). Fora da lista, a TV faz série e teatro filmado. */
const NOVELA_DESDE: Record<string, number> = {
  BR: 1963, MX: 1958, AR: 1960, VE: 1960, CO: 1963, PE: 1960, CL: 1967, UY: 1965, EC: 1967, PY: 1980, BO: 1975, CU: 1960, PR: 1955, DO: 1970, PT: 1982, PH: 1963, AO: 2004
};
/** O ano em que as plataformas passaram a produzir elenco local (o serviço chega antes da primeira série do país). */
const STREAMING_FAZ: Record<string, number> = { US: 2013, CA: 2014, GB: 2015, BR: 2016 };
/** O ano em que os canais pagos passaram a produzir séries. */
const ASSINATURA_FAZ: Record<string, number> = { US: 1983, GB: 1995, BR: 2004, AR: 2000, MX: 2003 };

/** A vida sem a camada das eras também pergunta às datas do país (sem isso, 1931 tinha teste para série de TV). As transmissões
 * experimentais dos anos 1930 não contratavam elenco: a televisão que chama ator começa em 1948. */
export const haTV = (v: Vida) => existeNoPais(v, 'tv') && anoDe(v.t) >= Math.max(1948, datasNoPais(paisDaVida(v), 'tv')?.chega ?? 1950);
export const haNovela = (v: Vida) => { const de = NOVELA_DESDE[paisDaVida(v)]; return de !== undefined && anoDe(v.t) >= de && haTV(v); };
export const haPlataforma = (v: Vida) => anoDe(v.t) >= (STREAMING_FAZ[paisDaVida(v)] ?? 2017) && existeNoPais(v, 'streaming');
export const haCanalPago = (v: Vida) => anoDe(v.t) >= (ASSINATURA_FAZ[paisDaVida(v)] ?? 2002);

/** Os tipos de produção que chamam em cada porte (0 pequena … 3 grande), só com o que existe. */
export function tiposDoPorte(v: Vida, porte: number): Tipo[] {
  const base: Tipo[][] = [['teatro', 'curta'], ['teatro', 'curta', 'serie'], ['serie', 'filme', 'teatro'], ['novela', 'filme', 'serie']];
  const out = (base[porte] ?? base[0]).map((t): Tipo => (t === 'novela' && !haNovela(v) ? (haTV(v) ? 'serie' : 'teatro') : t === 'serie' && !haTV(v) ? 'teatro' : t === 'curta' && anoDe(v.t) < 1950 ? 'teatro' : t));
  return [...new Set(out)];
}

/** Quem produz cada tipo, na época. */
export function casasDoTipo(v: Vida, tipo: Tipo): string[] {
  switch (tipo) {
    case 'serie': return [...(haPlataforma(v) ? ['uma plataforma de streaming'] : []), ...(haCanalPago(v) ? ['um canal por assinatura'] : []), ...(haPlataforma(v) ? [] : ['uma emissora de TV aberta'])];
    case 'novela': return ['uma emissora de TV aberta'];
    case 'publicidade': return ['uma agência de publicidade'];
    case 'curta': return ['uma produtora independente'];
    case 'filme': return [anoDe(v.t) < 1960 ? 'um estúdio de cinema' : 'uma produtora de cinema'];
    case 'festival': return ['um festival da capital'];
    case 'show': return ['uma casa de shows'];
    case 'espetaculo': return ['uma companhia de dança'];
    case 'edital': return ['um edital de cultura'];
    default: return ['um teatro do centro', 'uma sala independente', 'o teatro municipal'];
  }
}

/** O anúncio que a época grava: na tela, com televisão; no rádio, antes dela. */
export const nomeDoAnuncio = (v: Vida) => (haTV(v) ? 'Comercial' : 'Anúncio de rádio');
/** O prêmio (fictício) da tela, pelo que há para premiar no ano. */
export const premioDaTela = (v: Vida) => (haPlataforma(v) ? 'o Troféu Antena (televisão e streaming)' : 'o Troféu Antena (televisão)');
