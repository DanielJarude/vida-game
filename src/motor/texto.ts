/**
 * Texto com concordância.
 *
 * O jogo nunca escreve "promovido(a)" nem assume masculino. Todo adjetivo ou
 * particípio que se refere a uma pessoa passa por `flex`, que escolhe a forma
 * pelo gênero. Para pessoas não binárias usa-se a forma neutra quando dada;
 * sem ela, a forma em "e" derivada da masculina (promovido → promovide).
 */

import type { Genero, Pessoa } from './tipos';
import { palavraDoBicho } from './dados/animais';
import { doClubeParaVida, formatarDinheiro, formatarDinheiroCurto } from './mundo/moeda';

/** Gênero gramatical usado para falar do personagem (escolha do jogador). */
export const ge = (v: { eu: { genero: Genero; tratamento?: Genero } }): Genero => v.eu.tratamento ?? v.eu.genero;

export function flex(genero: Genero, masc: string, fem: string, neutro?: string): string {
  if (genero === 'masculino') return masc;
  if (genero === 'feminino') return fem;
  return neutro ?? neutroDe(masc);
}

function neutroDe(masc: string): string {
  if (masc.endsWith('o')) return masc.slice(0, -1) + 'e';
  if (masc.endsWith('os')) return masc.slice(0, -2) + 'es';
  return masc;
}

/** Artigo definido ("o", "a", "e") para uma pessoa. */
/**
 * REWORK 12.25: as contrações do português quando um nome que começa com artigo entra numa frase ("a família Vieira",
 * "o centro"): de + a = da, em + o = no, a + a = à, por + o = pelo. Usada nos textos do Submundo, onde os nomes de
 * organização e de região levam artigo; não é aplicada a todo texto (lá, "antes de a festa começar" é correto).
 */
export function contrair(texto: string): string {
  const T: Record<string, Record<string, string>> = { de: { o: 'do', a: 'da', os: 'dos', as: 'das' }, em: { o: 'no', a: 'na', os: 'nos', as: 'nas' }, a: { o: 'ao', a: 'à', os: 'aos', as: 'às' }, por: { o: 'pelo', a: 'pela', os: 'pelos', as: 'pelas' } };
  return texto.replace(/(^|[\s(—])(de|em|a|por|De|Em|A|Por) (os|as|o|a) (?=\p{L})/gu, (_m, antes: string, prep: string, art: string) => {
    const c = T[prep.toLowerCase()][art];
    return `${antes}${prep[0] === prep[0].toUpperCase() ? c.charAt(0).toUpperCase() + c.slice(1) : c} `;
  });
}

export const artigo = (g: Genero) => flex(g, 'o', 'a', 'e');
/** Contração "do/da/de". */
export const doDa = (g: Genero) => flex(g, 'do', 'da', 'de');
/** "seu/sua" concordando com a pessoa. */
export const seuSua = (g: Genero) => flex(g, 'seu', 'sua', 'sue');
/** "ele/ela/elu". */
export const pronome = (g: Genero) => flex(g, 'ele', 'ela', 'elu');
export const dele = (g: Genero) => flex(g, 'dele', 'dela', 'delu');

/** Rótulo de parentesco concordado ("seu irmão", "sua irmã"). */
export function rotuloParentesco(p: Pessoa, parentesco: string): string {
  const g = p.genero;
  const mapa: Record<string, [string, string, string]> = {
    mae: ['mãe', 'mãe', 'mãe'],
    pai: ['pai', 'pai', 'pai'],
    madrasta: ['madrasta', 'madrasta', 'madrasta'],
    padrasto: ['padrasto', 'padrasto', 'padrasto'],
    irmao: ['irmão', 'irmã', 'irmane'],
    meio_irmao: ['meio-irmão', 'meia-irmã', 'meie-irmane'],
    avo: ['avô', 'avó', 'avó'],
    tio: ['tio', 'tia', 'tie'],
    primo: ['primo', 'prima', 'prime'],
    filho: ['filho', 'filha', 'filhe'],
    enteado: ['enteado', 'enteada', 'enteade'],
    neto: ['neto', 'neta', 'nete'],
    bisneto: ['bisneto', 'bisneta', 'bisnete'],
    genro: ['genro', 'nora', 'genre'],
    sogro: ['sogro', 'sogra', 'sogre'],
    pet: [palavraDoBicho(p.especie, 'masculino', false), palavraDoBicho(p.especie, 'feminino', false), palavraDoBicho(p.especie, 'masculino', false)]
  };
  const f = mapa[parentesco];
  if (!f) return parentesco;
  return flex(g, f[0], f[1], f[2]);
}

export function listaNatural(itens: string[]): string {
  if (itens.length <= 1) return itens[0] ?? '';
  return `${itens.slice(0, -1).join(', ')} e ${itens[itens.length - 1]}`;
}

/** Um valor do motor na moeda do país em que a vida corre agora ("R$ 1.234", "US$ 512", "€ 980" — `mundo/moeda`). */
export function dinheiro(v: number): string {
  return formatarDinheiro(v);
}

/** Um valor das contas de um clube, time ou organização (`mundo/moeda.doClubeParaVida`), na moeda da vida. */
export const dinheiroDoClube = (v: number): string => formatarDinheiro(Math.round(doClubeParaVida(v)));

/** Por alto, para a fala ("uns R$ 18 mil", "uns € 3 mil"). */
export const dinheiroCurto = (v: number): string => formatarDinheiroCurto(v);

/** Por alto e por extenso, para tetos e regras ("R$ 81 mil", "R$ 4,8 milhões", "€ 1 milhão"). */
export const dinheiroPorExtenso = (v: number): string => formatarDinheiroCurto(v).replace(/,0 (mi|bi|tri)$/, ' $1').replace(/ (mi|bi|tri)$/, (_m, u: string, i: number, s: string) => {
  const um = /(^|\s)1(,\d)?$/.test(s.slice(0, i));
  return ` ${u === 'tri' ? 'trilh' : u === 'bi' ? 'bilh' : 'milh'}${um ? 'ão' : 'ões'}`;
});

export function capitalizar(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * REWORK 10.5 · UX-21: a preposição contraída com o artigo do que vem depois ("de" + "a família" = "da família";
 * "em" + "o trabalho" = "no trabalho"). Sem artigo, a preposição fica solta ("de uma fase difícil").
 */
export function comPreposicao(p: 'de' | 'em' | 'por', s: string): string {
  if (s.startsWith('a Lojas ')) return comPreposicao(p, `a rede ${s.slice(2)}`); // o emprego guardado antes da VIDA 71
  if (p === 'em' && s.startsWith('por ')) return s; // "por conta própria", e não "em por conta própria"
  const m = /^(o|a|os|as) /.exec(s);
  if (!m) return `${p} ${s}`;
  const art = m[1];
  return `${p === 'de' ? 'd' : p === 'em' ? 'n' : 'pel'}${art} ${s.slice(m[0].length)}`;
}

/**
 * VIDA 66: os textos prontos das mesas e da seletiva dizem "você foi chamado"; na vida de uma mulher (ou de quem usa o
 * neutro), a concordância acompanha. Só mexe no particípio logo depois de "você foi/é/está/saiu…" e nas posições do jogo.
 */
export function concordarVoce(g: Genero, texto: string): string {
  if (g === 'masculino') return texto;
  const fim = g === 'feminino' ? 'a' : 'e';
  return texto
    .replace(/\b([Vv]ocê (?:foi|é|está|ficou|saiu|voltou|chegou|estava|entrou|seguiu|continua) )([a-zà-ú]+(?:ad|id)|inscrit|expuls|eleit)o(?![a-zà-ú])/g, (_m, a: string, b: string) => `${a}${b}${fim}`)
    .replace(/\bcomo (o )?(levantador|armador|goleiro|zagueiro|ponteiro)(?![a-zà-ú])/g, (_m, art: string | undefined, p: string) => (g === 'feminino' ? `como ${art ? 'a ' : ''}${p.endsWith('r') ? `${p}a` : `${p.slice(0, -1)}a`}` : `como ${art ?? ''}${p}`));
}

/** VIDA 66: "1 ano", "7 anos" (e nunca "0 anos": menos de um ano conta como um). */
export const emAnos = (n: number): string => { const x = Math.max(1, Math.round(n)); return `${x} ${x === 1 ? 'ano' : 'anos'}`; };
