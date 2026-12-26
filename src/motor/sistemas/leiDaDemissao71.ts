/**
 * VIDA 71 · o que a lei mandava pagar na demissão, em cada época (fontes em `docs/notas/FONTES-71-profissoes.md`).
 * O perfil do país guarda a lei de hoje: uma vida que passa por 1950 não pode receber o que só veio depois. Onde a data
 * não foi pesquisada, antes de 2000 vale um acerto simples, sem nome de lei e sem seguro.
 */
import type { PerfilTrabalhista } from '../mundo/tipos';

type Trabalho = PerfilTrabalhista;
export interface LeiDaDemissao71 { nome: string; /** Quantos salários ao todo, para estes anos de casa. */ meses: number; seguro?: Trabalho['seguroDesemprego'] }

/** Primeiro ano em que alguém recebeu o seguro-desemprego do país. */
const SEGURO_DESDE71: Record<string, number> = { BR: 1986, GB: 1912, IT: 1920, DE: 1927, US: 1938, CA: 1941, JP: 1948, FR: 1959, ES: 1962, PT: 1975, AR: 1992, TR: 2002, AE: 2023 };
/** Sem data pesquisada, a lei de hoje só vale daqui em diante. */
const SEM_FONTE71 = 2000;

export function leiDaDemissao71(pais: string, lei: Trabalho, ano: number, anos: number): LeiDaDemissao71 {
  const seguro = ano >= (SEGURO_DESDE71[pais] ?? SEM_FONTE71) ? lei.seguroDesemprego : undefined;
  if (pais === 'BR') {
    if (ano < 1935) return { nome: '', meses: 0, seguro };
    if (ano < 1967) return { nome: 'indenização por tempo de casa', meses: anos, seguro };
    // Depósitos de 8% ao mês; a multa era de 10% e passou a 40% com a Constituição de outubro de 1988.
    return { nome: lei.rescisao.nome, meses: (ano < 1989 ? 0.96 * 1.1 : lei.rescisao.mesesPorAno) * anos, seguro };
  }
  if (ano < SEM_FONTE71) return { nome: 'acerto de contas', meses: lei.rescisao.mesesPorAno > 0 ? 1 : 0, seguro };
  return { nome: lei.rescisao.nome, meses: lei.rescisao.mesesPorAno * anos, seguro };
}
