/**
 * VIDA 71 · O CAMINHO DO ESTUDO EM CADA ÉPOCA, NO BRASIL (dados puros: só o ano entra).
 *
 * O instituto federal é de 2008, a universidade federal com esse nome é de 1965, o SENAI é de 1942. Antes deles havia outra
 * porta, com outro nome: o liceu de artes e ofícios, a escola de aprendizes artífices, a faculdade oficial. Quem quer
 * estudar continua podendo; muda o nome da casa e o da prova. Datas e fontes: `docs/notas/FONTES-71-jovem.md`.
 */
import type { Vida } from '../../tipos';
import { mesHistoricoCorrente, paisHistoricoCorrente } from './moedas';

/** O ano da vida de época brasileira que o motor (ou a tela) está processando; undefined na vida de hoje e nos outros países. */
export function anoBrasileiroAgora(): number | undefined {
  const t = mesHistoricoCorrente();
  return t === null || paisHistoricoCorrente() !== 'BR' ? undefined : Math.floor(t / 12);
}

/* ------------------------------------------------------------ As casas de ensino */

/** A universidade pública. As primeiras são dos anos 1920 e 1930; "federal" no nome, só com a Lei 4.759/1965. */
export const universidadeNoAno = (ano: number) => (ano < 1934 ? 'a faculdade oficial' : ano < 1966 ? 'a universidade pública' : 'a universidade federal');
/** A escola de ofício pública: 1909, 1937, 1942, 1965 e 2008, os anos das leis. */
export const escolaTecnicaNoAno = (ano: number) => (ano < 1910 ? 'o liceu de artes e ofícios' : ano < 1937 ? 'a escola de aprendizes artífices' : ano < 1942 ? 'o liceu industrial'
  : ano < 1966 ? 'a escola técnica' : ano < 2009 ? 'a escola técnica federal' : 'o instituto federal');
/** O curso gratuito de ofício: o liceu; o SENAI (1942); com o SENAC (1946); o apelido "Sistema S" é recente (aproximação). */
export const cursoGratuitoNoAno = (ano: number) => (ano < 1942 ? 'um curso gratuito do liceu de artes e ofícios' : ano < 1946 ? 'um curso gratuito do SENAI' : ano < 1990 ? 'um curso gratuito do SENAI ou do SENAC' : 'um curso gratuito do Sistema S');

/** Universidades com nome conferido em fonte, por cidade: [a partir de, nome]. As outras ficam com o nome genérico do ano. */
const UNIVERSIDADES: Readonly<Record<string, readonly (readonly [number, string])[]>> = {
  'rio-de-janeiro-rj': [[1920, 'a Universidade do Rio de Janeiro'], [1937, 'a Universidade do Brasil'], [1966, 'a Universidade Federal do Rio de Janeiro']],
  'sao-paulo-sp': [[1934, 'a Universidade de São Paulo']],
  'belo-horizonte-mg': [[1949, 'a Universidade de Minas Gerais'], [1966, 'a Universidade Federal de Minas Gerais']],
  'brasilia-df': [[1962, 'a Universidade de Brasília']], 'campinas-sp': [[1966, 'a Universidade Estadual de Campinas']],
  'porto-alegre-rs': [[1966, 'a Universidade Federal do Rio Grande do Sul']], 'florianopolis-sc': [[1966, 'a Universidade Federal de Santa Catarina']],
  'curitiba-pr': [[1966, 'a Universidade Federal do Paraná']], 'recife-pe': [[1966, 'a Universidade Federal de Pernambuco']],
  'salvador-ba': [[1966, 'a Universidade Federal da Bahia']], 'fortaleza-ce': [[1966, 'a Universidade Federal do Ceará']]
};
export const universidadeDaCidade = (ano: number, municipioId: string): string | undefined => [...(UNIVERSIDADES[municipioId] ?? [])].reverse().find(([desde]) => ano >= desde)?.[1];

/** O caminho que leva o ofício e o secundário juntos, com o nome do ano. */
export const viaTecnicaNoAno = (ano: number) => (ano < 1942 ? 'o curso de ofícios' : ano < 1972 ? 'o curso técnico' : ano < 1997 ? 'o 2º grau técnico' : 'o médio integrado ao técnico');

/** "do Rio de Janeiro", "de Recife". */
export const deCidade71 = (nome: string) => (nome.startsWith('Rio de Janeiro') ? `do ${nome}` : `de ${nome}`);
/** O nome de uma escola técnica pública de uma cidade, no ano (`k`: o índice dela; `variada`: a de muitas áreas). */
export function escolaTecnicaPublica(ano: number, nomeDaCidade: string, variada: boolean, k: number): string {
  const cidade = deCidade71(nomeDaCidade);
  if (ano < 1910) return `Liceu de Artes e Ofícios ${cidade}`;
  if (ano < 1937) return variada || k === 0 ? `Escola de Aprendizes Artífices ${cidade}` : `Liceu de Artes e Ofícios ${cidade}`;
  if (ano < 1942) return variada || k === 0 ? `Liceu Industrial ${cidade}` : `Liceu de Artes e Ofícios ${cidade}`;
  if (variada) return ano < 1966 ? `Escola Técnica ${cidade}` : `Escola Técnica Federal ${cidade}`;
  return k % 2 ? `Escola Técnica Estadual ${cidade}` : `Escola Industrial ${cidade}`;
}
/** A particular: a de ofício, a de comércio. O nome "da indústria" e "do comércio" vem com o SENAI (1942) e o SENAC (1946). */
export function escolaTecnicaParticular(ano: number, cidade: string, tipo: 'industria' | 'comercio' | 'outra'): string {
  if (tipo === 'comercio') return ano < 1946 ? `Escola de comércio (${cidade})` : `Escola técnica do comércio (${cidade})`;
  if (tipo === 'industria') return ano < 1942 ? `Escola particular de ofícios (${cidade})` : `Escola técnica da indústria (${cidade})`;
  return ano < 1942 ? `Colégio particular de ofícios ${deCidade71(cidade)}` : `Colégio técnico particular ${deCidade71(cidade)}`;
}

/* ------------------------------------------------------------ A prova */

/** Exame de admissão (Decreto 8.659/1911 e antes); vestibular a partir da reforma de 1915. */
export const VESTIBULAR_DESDE = 1915;
/** Antes do vestibular classificatório (Lei 5.540/1968, Decreto 68.908/1971), passava quem tirasse a nota mínima. */
export const CORTE_DESDE = 1969;

const MINIMA: readonly (readonly [RegExp, string])[] = [
  [/Corte de referência/g, 'Nota mínima de referência'], [/\bcorte (~|\d)/g, 'mínima $1'], [/\bao corte\b/g, 'à nota mínima'], [/\bdo corte\b/g, 'da nota mínima'], [/\bDo corte\b/g, 'Da nota mínima'],
  [/\bno corte\b/g, 'na nota mínima'], [/\bNo corte\b/g, 'Na nota mínima'], [/\bo corte\b/g, 'a nota mínima'], [/\bO corte\b/g, 'A nota mínima'], [/, corte$/g, ', nota mínima']
];
/** Um texto SOBRE A PROVA, com as palavras do ano (a "nota de corte" antes do vestibular classificatório era a nota mínima). */
export function falaDoExame(texto: string): string {
  const ano = anoBrasileiroAgora();
  if (ano === undefined || ano >= CORTE_DESDE) return texto;
  return MINIMA.reduce((s, [de, para]) => s.replace(de, para), texto);
}

/* ------------------------------------------------------------ O que a escola oferecia */

const OFERTA_DESDE: Readonly<Record<string, number>> = { olimpiada: 1977, iniciacao: 1951, empresa_junior: 1988 };
/** A olimpíada de matemática (1977), a iniciação científica (o CNPq é de 1951) e a empresa júnior (1988), só depois de existirem. */
export const ofertaExisteAgora = (oferta: string): boolean => { const ano = anoBrasileiroAgora(); return ano === undefined || ano >= (OFERTA_DESDE[oferta] ?? 0); };

/* ------------------------------------------------------------ O catálogo de faculdades (`sistemas/estudos129`) */

/** O catálogo com nome e processo próprios começa com a Fuvest (1976, prova de 1977); antes, só as vias gerais da época. */
export const CATALOGO_DESDE = 1977;
const FUNDADA: Readonly<Record<string, number>> = { insper: 1987 };
/** Os campi abertos depois de 2000 pelas federais e a Lorena da USP: até 2009, só a sede (aproximação). */
export const campusNaEpoca = (ano: number, inst: { id: string; tipo: string; campi: readonly { id: string; municipioId: string }[] }, campus: { id: string; municipioId: string }) =>
  ano >= (FUNDADA[inst.id] ?? 0) && (inst.tipo === 'federal' ? campus.municipioId === inst.campi[0].municipioId : !(inst.id === 'usp' && campus.id === 'lorena'));
/** As provas que existiam: nada que use o ENEM ou o SISU antes de 2010, nem a avaliação seriada; sem prova própria, o vestibular. */
const DE_HOJE = new Set(['sisu', 'enem_publica', 'enem_privada', 'pas_unb', 'provao_paulista']);
const PROVA_DESDE: Readonly<Record<string, number>> = { comvest: 1986, vunesp: 1980 };
export function processosNaEpoca<T extends string>(ano: number, ingresso: readonly T[], publica: boolean): (T | 'vestibular' | 'vestibular_privada')[] {
  const xs = ingresso.filter(p => !DE_HOJE.has(p) && ano >= (PROVA_DESDE[p] ?? 0));
  return xs.length ? xs : [publica ? 'vestibular' : 'vestibular_privada'];
}

/** O ano de uma vida de época no Brasil, enquanto as regras de hoje ainda não valem (até 2009). */
export const anoDaEpocaBR = (v: Vida): number | undefined => { const ano = Math.floor(v.t / 12); return v.era && ano < 2010 && anoBrasileiroAgora() !== undefined ? ano : undefined; };
