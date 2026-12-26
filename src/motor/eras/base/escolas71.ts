/**
 * VIDA 71 · OS NOMES DA ESCOLA BRASILEIRA EM CADA ÉPOCA (dados puros: só o ano entra).
 *
 * Duas perguntas: como a escola se chamava (grupo escolar, ginásio, colégio, escola de 1º grau) e quem podia dar nome a
 * ela. Uma escola homenageia quem já morreu ou já foi reconhecido: cada patrono tem o ano a partir do qual cabe.
 * As datas e as fontes estão em `docs/notas/FONTES-71-jovem.md`.
 */

/** Patrono → o ano a partir do qual uma escola pode ter o nome (o ano seguinte à morte, ou o do reconhecimento oficial). */
export const PATRONOS_DESDE: Readonly<Record<string, number>> = {
  // Os de hoje, na mesma ordem da lista de sempre.
  'Castro Alves': 1872, 'Cecília Meireles': 1965, 'Anísio Teixeira': 1972, 'Paulo Freire': 1998, 'Machado de Assis': 1909, 'Rui Barbosa': 1924,
  'Santos Dumont': 1933, 'Monteiro Lobato': 1949, 'Carlos Drummond de Andrade': 1988, 'Chico Mendes': 1989, 'Zumbi dos Palmares': 1997, 'Nise da Silveira': 2000,
  'Darcy Ribeiro': 1998, 'Oswaldo Cruz': 1918, 'Carolina Maria de Jesus': 1978, 'Tiradentes': 1890, 'Dom Pedro II': 1911, 'Clarice Lispector': 1978,
  'Vital Brazil': 1951, 'Maria Quitéria': 1953, 'Joaquim Nabuco': 1911, 'Graciliano Ramos': 1954, 'Anita Garibaldi': 1890, 'Luiz Gonzaga': 1990,
  // Os que as escolas da primeira metade do século mais usavam.
  'José de Alencar': 1878, 'Gonçalves Dias': 1865, 'Duque de Caxias': 1881, 'José Bonifácio': 1839, 'Prudente de Morais': 1903, 'Barão do Rio Branco': 1913,
  'Olavo Bilac': 1919, 'Euclides da Cunha': 1910, 'Carlos Gomes': 1897, 'José do Patrocínio': 1906
};

const COLEGIOS_ANTIGOS = ['Colégio São José', 'Colégio Santa Maria', 'Colégio São Luís', 'Colégio Sagrado Coração de Jesus', 'Colégio Santo Antônio', 'Externato São José', 'Colégio Nossa Senhora da Conceição', 'Externato Santa Teresa'];
/** Os nomes modernos de colégio particular (Horizonte, Vértice, Integração): aproximação, a partir dos anos 1970. */
export const COLEGIOS_MODERNOS_DESDE = 1970;

export type GrupoDaEscola = 'fund1' | 'fund2' | 'medio';

export interface EscolaDaEpoca { /** "grupo escolar", "escola de 1º grau": em minúsculas, sem artigo. */ tipo: string; /** O começo do nome próprio ("Grupo Escolar"). */ nome: string }

/** Como a escola pública brasileira se chamava. Grupo escolar: de 1893 à lei de 1971. Ginásio e colégio: Decreto-Lei 4.244/1942. */
export function escolaPublicaNoAno(ano: number, g: GrupoDaEscola): EscolaDaEpoca {
  if (ano >= 1997) return g === 'medio' ? { tipo: 'escola estadual', nome: 'Escola Estadual' } : { tipo: 'escola municipal', nome: 'Escola Municipal' };
  if (ano >= 1972) return g === 'medio' ? { tipo: 'escola estadual de 2º grau', nome: 'Escola Estadual de 2º Grau' } : { tipo: 'escola municipal de 1º grau', nome: 'Escola Municipal de 1º Grau' };
  if (g === 'fund1') return { tipo: 'grupo escolar', nome: 'Grupo Escolar' };
  if (g === 'medio' && ano >= 1942) return { tipo: 'colégio estadual', nome: 'Colégio Estadual' };
  return { tipo: 'ginásio estadual', nome: 'Ginásio Estadual' };
}

/** "o grupo escolar", "a escola municipal": o gênero sai da primeira palavra. */
export const escolaMasculina = (nome: string) => /^(grupo|ginásio|colégio|liceu|externato|instituto|curso)\b/i.test(nome);

/**
 * O nome próprio da escola em que se entra num ano. `sorte(x)` é o hash estável da vida para o texto `x`: ganha o candidato
 * de menor número, então a lista que cresce com os anos quase nunca troca o nome já escolhido.
 */
export function nomeDaEscolaNaEpoca(ano: number, g: GrupoDaEscola, privada: boolean, sorte: (x: string) => number, modernos: readonly string[]): string {
  const menor = (xs: readonly string[], chave: string) => xs.reduce((a, b) => (sorte(`${chave}:${b}`) < sorte(`${chave}:${a}`) ? b : a));
  if (privada) return menor(ano < COLEGIOS_MODERNOS_DESDE ? COLEGIOS_ANTIGOS : modernos, 'particular');
  // Antes de 1942, os anos finais do secundário eram no próprio ginásio; de 1972 em diante, o 1º grau inteiro é uma escola só.
  const casa = ano >= 1972 ? (g === 'medio' ? 'medio' : 'fund') : ano < 1942 && g === 'medio' ? 'fund2' : g;
  return `${escolaPublicaNoAno(ano, g).nome} ${menor(Object.keys(PATRONOS_DESDE).filter(p => PATRONOS_DESDE[p] <= ano), casa)}`;
}
