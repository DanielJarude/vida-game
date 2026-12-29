/** VIDA 76: a mesma notícia dita de outro jeito — escolhe entre a frase original e as outras a que está há mais tempo sem ser lida. */
import { CENAS76 } from '../dados76/cenas76';
import { flex } from '../texto';
import type { Pessoa, Vida } from '../tipos';
import { escolher76 } from './lido76';

/** Troca só o trecho que casa com a entrada: a cena que quase toda vida tem chega de outro jeito (`dados76/cenas76`). */
export function cena76(v: Vida, id: string, texto: string): string {
  const i = (CENAS76[id] ?? []).findIndex(x => x.re.test(texto));
  if (i < 0) return texto;
  const x = CENAS76[id][i], e = escolher76(v, `cena:${id}:${i}`, ['', ...x.outras]);
  return e ? texto.replace(x.re, e) : texto;
}

export interface Variavel76 { re: RegExp; outras: string[] }
export function variar76(v: Vida, grupo: string, tabela: readonly Variavel76[], texto: string, p?: Pessoa): string {
  const i = tabela.findIndex(x => x.re.test(texto));
  if (i < 0) return texto;
  const m = tabela[i].re.exec(texto)!, e = escolher76(v, `${grupo}${i}`, [texto, ...tabela[i].outras]);
  if (e === texto) return texto;
  return e.replace(/\$(\d)/g, (_t, n) => m[Number(n)] ?? '').replace(/\{po\}/g, p ? flex(p.genero, 'o', 'a', 'e') : 'o').replace(/\{o\}/g, flex(v.eu.genero, 'o', 'a', 'e'));
}
