/**
 * VIDA 70 · GÊMEOS, a parte que o motor base usa: a chance de vir dois, o segundo bebê e como a dupla é lida. As
 * situações, com escolhas, moram em `v70/gemeos70`. Os sorteios têm gerador próprio: uma gravidez de um só não gasta
 * nenhum número do gerador da vida, e a vida sem gêmeos continua igual à de antes.
 *
 * A chance (aproximação): idênticos, 0,4% das gestações, igual para todo mundo; não idênticos, 0,8%, mais alta entre os
 * 30 e os 39 anos de quem gesta e com gêmeos não idênticos na família dela.
 */
import type { Genero, Pessoa, Vida, Visual } from '../tipos';
import { rngDe, type Rng } from '../rng';
import { anoDe, idadeEm } from '../tempo';
import { criarPessoa, visualHerdado, type NovaPessoa } from '../pessoas';
import { sortearNome } from '../dados/nomes';
import { paisDaCidade } from '../dados/lugares';
import { emAnos, flex } from '../texto';

export interface Gestacao70 { bebes?: 2; identicos?: boolean }

/** Quem gesta tem gêmeos não idênticos entre os seus: ela mesma, os irmãos ou os filhos dela. */
function historiaNaFamilia(v: Vida, gestante: string): boolean {
  const eu = gestante === 'eu';
  const p = eu ? v.eu : v.pessoas[gestante];
  if (!p) return false;
  if (p.gemeoDe && !p.identico70) return true;
  if (p.adotado70) return false;
  const pais = eu ? Object.values(v.vinculos).filter(x => x.parentesco === 'mae' || x.parentesco === 'pai').map(x => x.pessoaId) : v.pessoas[gestante].genitores ?? [];
  return Object.values(v.pessoas).some(x => !!x.gemeoDe && !x.identico70 && (x.genitores ?? []).some(g => g === gestante || pais.includes(g)));
}

export function chanceDeGemeos70(v: Vida, gestante: string, t = v.t): { identicos: number; diferentes: number } {
  const p = gestante === 'eu' ? v.eu : v.pessoas[gestante];
  const i = p ? idadeEm(p.tNasc, t) : 28;
  const idade = i >= 40 ? 1.3 : i >= 35 ? 1.7 : i >= 30 ? 1.3 : i < 20 ? 0.6 : 1;
  return { identicos: 0.004, diferentes: 0.008 * idade * (historiaNaFamilia(v, gestante) ? 2.2 : 1) };
}

/** Sorteia na concepção se são dois. Devolve os campos da gestação (vazio: um bebê só). */
export function sortearGemeos70(v: Vida, gestante: string, chave: string | number): Gestacao70 {
  const c = chanceDeGemeos70(v, gestante), x = rngDe(v.id, 'gemeos70', gestante, chave).next();
  return x < c.identicos ? { bebes: 2, identicos: true } : x < c.identicos + c.diferentes ? { bebes: 2 } : {};
}

/** Antes do ultrassom de rotina, os dois só se descobrem no parto. */
export const sabeQueSaoDois70 = (v: Vida, g: Gestacao70 | undefined): boolean => g?.bebes === 2 && anoDe(v.t) >= 1982;
/** "um bebê" ou "gêmeos", como a família sabe hoje. */
export const oQueVem70 = (v: Vida, g: Gestacao70 | undefined): string => (sabeQueSaoDois70(v, g) ? 'gêmeos' : 'um bebê');

type Criar = (v: Vida, r: Rng, n: NovaPessoa) => Pessoa;
/**
 * O segundo bebê, a partir do primeiro (os mesmos pais, o mesmo dia). Os idênticos têm o mesmo rosto; o temperamento e a
 * saúde são sempre de cada um. Quem chama faz o vínculo.
 */
export function segundoGemeo70(v: Vida, a: Pessoa, identicos: boolean, genes: [Visual?, Visual?], criar: Criar = criarPessoa): Pessoa {
  const r = rngDe(v.id, 'gemeos70', 'parto', a.id);
  const genero: Genero = identicos ? a.genero : r.chance(0.5) ? 'masculino' : 'feminino';
  const visual = identicos && a.visual ? structuredClone(a.visual) : visualHerdado(r, genero, genes[0], genes[1], a.ancestralidade);
  const b = criar(v, r, { genero, idade: 0, municipioId: a.municipioId, sobrenome: a.sobrenome, visual, familia: { ancestralidade: a.ancestralidade, tradicao: a.tradicao } });
  for (let k = 0; k < 12 && b.nome === a.nome; k++) b.nome = sortearNome(r, genero, anoDe(a.tNasc), paisDaCidade(a.municipioId), undefined, a.sobrenome);
  b.tNasc = a.tNasc;
  if (a.genitores) b.genitores = [...a.genitores];
  if (a.municipioNatal) b.municipioNatal = a.municipioNatal;
  if (a.nacionalidades) b.nacionalidades = [...a.nacionalidades];
  if (a.reconhecidoPor) b.reconhecidoPor = a.reconhecidoPor;
  if (a.origemSabida) b.origemSabida = [...a.origemSabida];
  a.gemeoDe = b.id; b.gemeoDe = a.id;
  b.minutos70 = r.int(3, 28);
  if (identicos) { a.identico70 = true; b.identico70 = true; }
  return b;
}

/** O outro da dupla, se ainda está no mundo da vida (vivo ou não). */
export const gemeoDe70 = (v: Vida, p: Pessoa): Pessoa | undefined => (p.gemeoDe && p.gemeoDe !== 'eu' ? v.pessoas[p.gemeoDe] : undefined);
/** A dupla na ordem em que nasceu. */
export const emOrdem70 = (a: Pessoa, b: Pessoa): [Pessoa, Pessoa] => (a.minutos70 !== undefined && b.minutos70 === undefined ? [b, a] : [a, b]);
/** "duas meninas", "dois meninos", "uma menina e um menino". */
export const quaisSao70 = (a: Pessoa, b: Pessoa): string => (a.genero !== b.genero ? 'uma menina e um menino' : a.genero === 'feminino' ? 'duas meninas' : 'dois meninos');
/** O gênero gramatical da dupla ("as duas", "os dois"). */
export const generoDaDupla70 = (a: { genero: Genero }, b: { genero: Genero }): Genero => (a.genero === 'feminino' && b.genero === 'feminino' ? 'feminino' : 'masculino');
export const idadeDaDupla70 = (n: number): string => (n < 1 ? 'recém-nascidos' : emAnos(n));

const EXTENSO = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'];
export const minutos70 = (n: number): string => `${EXTENSO[n] ?? n} ${n === 1 ? 'minuto' : 'minutos'}`;
/** "Gêmea idêntica de Nina, sete minutos mais velha." (vazio: não é gêmeo ou o outro não está mais no registro) */
export function linhaDoGemeo70(v: Vida, p: Pessoa): string {
  const eu = p.gemeoDe === 'eu', o = eu ? undefined : gemeoDe70(v, p);
  if (!p.gemeoDe || (!eu && !o)) return '';
  const deles = p.minutos70 ?? (eu ? v.eu.minutos70 : o!.minutos70);
  const quem = eu ? flex(p.genero, 'Seu gêmeo', 'Sua gêmea', 'Sue gêmee') : `${flex(p.genero, 'Gêmeo', 'Gêmea', 'Gêmee')}`;
  return `${quem}${p.identico70 ? flex(p.genero, ' idêntico', ' idêntica', ' idêntique') : ''}${eu ? '' : ` de ${o!.nome}`}${deles ? `, ${minutos70(deles)} mais ${p.minutos70 !== undefined ? flex(p.genero, 'novo', 'nova', 'nove') : flex(p.genero, 'velho', 'velha', 'velhe')}` : ''}.`;
}
