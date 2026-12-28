/**
 * VIDA 73 — OS NOMES QUE O JOGADOR ESCREVE: o do filho ou da filha, os dos gêmeos e os da família em que se nasce.
 * Folha pura (sem imports): a tela e o motor limpam o nome do mesmo jeito.
 */
export const TAMANHO_DO_NOME73 = 30;

/** O nome limpo (só letras, espaço, hífen, apóstrofo e ponto; a primeira letra maiúscula), ou vazio quando não sobra letra nenhuma. */
export function limparNome73(x: unknown): string {
  if (typeof x !== 'string') return '';
  const s = x.normalize('NFC').replace(/[^\p{L}\p{M}\s'’.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, TAMANHO_DO_NOME73).trim();
  if (!/\p{L}/u.test(s)) return '';
  return s.charAt(0).toLocaleUpperCase('pt-BR') + s.slice(1);
}

/** Quem da família pode ter o nome escolhido na tela Nascer (a posição na família; cada um só vale se a vida tiver essa pessoa). */
export type Parente73 = 'mae' | 'pai' | 'avo_materna' | 'avo_materno' | 'avo_paterna' | 'avo_paterno' | 'gemeo' | `irmao${number}`;
export type NomesDaFamilia73 = Partial<Record<Parente73, string>>;
