/**
 * VIDA 70 · os textos com gente sorteada . Uma frase escrita uma vez serve a qualquer elenco:
 *   {a}            o primeiro nome de quem faz o papel `a`
 *   {a+}           nome e sobrenome
 *   {a:o|a}        concorda com quem faz o papel (ele | ela)
 *   {1995?novo|antigo}   muda com o ano da história
 *   {rua}, {bairro}…     nomes de lugar guardados com a história
 */
import type { Genero, Visual } from '../../tipos';
import { rngDe, type Rng } from '../../rng';
import { visualAleatorio } from '../../pessoas';
import { identidadeInicial } from '../../sistemas/identidade';
import { sortearNome, sortearSobrenome } from '../../dados/nomes';

export interface Gente70 { nome: string; sobrenome: string; genero: Genero; idade: number }
export interface Elenco70 { gente: Record<string, Gente70>; nomes?: Record<string, string>; ano: number }

const g2 = (g: Genero, m: string, f: string) => (g === 'feminino' ? f : m);
export function dizer70(texto: string, e: Elenco70): string {
  return texto.replace(/\{([^{}]+)\}/g, (_, x: string) => {
    const era = /^(\d{4})\?([^|]*)\|(.*)$/.exec(x);
    if (era) return e.ano >= +era[1] ? era[2] : era[3];
    const flexao = /^(\w+):([^|]*)\|(.*)$/.exec(x);
    if (flexao) return e.gente[flexao[1]] ? g2(e.gente[flexao[1]].genero, flexao[2], flexao[3]) : flexao[2];
    const p = e.gente[x.replace('+', '')];
    if (p) return x.endsWith('+') ? `${p.nome} ${p.sobrenome}` : p.nome;
    return e.nomes?.[x] ?? x;
  });
}

/** Uma pessoa do lugar e da época, com nome que não repete os que já estão em cena. */
export function gente70(r: Rng, pais: string, ano: number, idade: number, usados: Set<string>, genero?: Genero, sobrenome?: string): Gente70 {
  const g: Genero = genero ?? (r.chance(0.5) ? 'feminino' : 'masculino');
  let nome = sortearNome(r, g, ano - idade, pais);
  for (let k = 0; k < 20 && usados.has(nome); k++) nome = sortearNome(r, g, ano - idade, pais);
  usados.add(nome);
  return { nome, sobrenome: sobrenome ?? sortearSobrenome(r, pais, undefined, g), genero: g, idade };
}

/** O rosto de quem só existe na história: sempre o mesmo para a mesma semente, com as feições comuns no país. */
export function rosto70(semente: string, genero: Genero, pais: string): Visual {
  return identidadeInicial(semente, pais, genero, visualAleatorio(rngDe(semente, 'rosto70'), genero)).visual;
}
