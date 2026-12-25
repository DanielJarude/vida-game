/**
 * VIDA 70 · o que uma escolha muda, num lugar só: a casa dividida, a festa, quem trabalha em casa e a grande viagem
 * escrevem as opções com o mesmo `Efeito70`. O botão diz (`dizer70`) exatamente o que a escolha aplica (`aplicar70`).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp } from '../rng';
import { dinheiro as fmt, listaNatural } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { economiaLocal } from '../dados/lugares';
import { pagar, vereditoDePagar } from '../sistemas/dinheiro';
import { lancar } from '../sistemas/extrato';

export interface Efeito70 {
  /** O que sai (ou entra, se negativo), em valor de base: o custo da cidade multiplica. */
  custo?: number;
  feliz?: number; estresse?: number; saude?: number;
  /** O laço com a primeira e com a segunda pessoa da história, e com todos. */
  a?: number; b?: number; todos?: number;
}
export interface Nomes70 { a?: string; b?: string; todos?: string; /** Como se chama o laço ("O clima com", "O laço com"). */ laco: string }

export const redondo70 = (x: number): number => { const p = x >= 10000 ? 500 : x >= 1000 ? 50 : 10; return Math.max(p, Math.round(x / p) * p); };
/** O preço de base no lugar onde você mora. */
export const preco70 = (v: Vida, base: number): number => (base === 0 ? 0 : redondo70(Math.abs(base) * economiaLocal(v.moradia.municipioId).custo));

const sobe = (n: number) => (n > 0 ? 'sobe' : 'cai');
/** O efeito em palavras, para o botão. `custo`: o valor já convertido (a viagem paga da caixa dela). */
export function dizer70(e: Efeito70, n: Nomes70, custo: number): string {
  const out: string[] = [];
  if (e.custo) out.push(e.custo > 0 ? `Custa ${fmt(custo)}` : `Entram ${fmt(custo)}`);
  const lacos: { nome: string; valor: number }[] = [];
  if (e.a && n.a) lacos.push({ nome: n.a, valor: e.a });
  if (e.b && n.b) lacos.push({ nome: n.b, valor: e.b });
  if (e.todos) lacos.push({ nome: n.todos ?? 'todos', valor: e.todos });
  for (const sinal of [1, -1]) {
    const s = lacos.filter(l => Math.sign(l.valor) === sinal);
    if (s.length) out.push(`${n.laco} ${listaNatural(s.map(l => l.nome))} ${sinal > 0 ? 'melhora' : 'piora'}`);
  }
  if (e.feliz) out.push(`o ânimo ${sobe(e.feliz)} ${Math.abs(e.feliz)}`);
  if (e.estresse) out.push(`o estresse ${sobe(e.estresse)} ${Math.abs(e.estresse)}`);
  if (e.saude) out.push(`a saúde ${sobe(e.saude)} ${Math.abs(e.saude)}`);
  const t = out.join('; ');
  return t ? `${t.charAt(0).toUpperCase()}${t.slice(1)}.` : 'Nada muda agora.';
}
export const podePagar70 = (v: Vida, valor: number): Veredito => (valor <= 0 ? PERMITIDO : vereditoDePagar(v, valor));
/** O dinheiro com nome no extrato (positivo: sai). */
export function gastar70(v: Vida, rotulo: string, valor: number): void {
  if (!valor) return;
  lancar(v, rotulo, valor > 0 ? 'despesa' : 'renda', -valor);
  if (valor > 0) pagar(v, valor); else v.financas.conta += -valor;
}
export function humor70(v: Vida, e: Efeito70): void {
  if (e.feliz) v.mente.felicidade = clamp(v.mente.felicidade + e.feliz);
  if (e.estresse) v.mente.estresse = clamp(v.mente.estresse + e.estresse);
  if (e.saude) v.corpo.saude = clamp(v.corpo.saude + e.saude);
}
/** O laço de verdade com alguém da vida (a proximidade sobe ou cai; a queda vira atrito). */
export function laco70(v: Vida, id: string | undefined, n: number | undefined): void {
  const vin = id ? v.vinculos[id] : undefined;
  if (!vin || !n) return;
  vin.proximidade = clamp(vin.proximidade + n);
  if (n < 0) vin.tensao = clamp(vin.tensao - n);
  else { vin.tensao = clamp(vin.tensao - n); vin.tUltimoContato = v.t; }
}
export const presoOuMenor70 = (v: Vida, i: number, minimo: number): Veredito | undefined =>
  v.justica?.prisao ? bloqueio('incompativel', 'Na prisão, não.') : i < minimo ? bloqueio('impossivel', `A partir dos ${minimo} anos.`) : undefined;
/** Quem está vivo e na sua vida (a pessoa pode ter ido embora entre um passo e outro). */
export const viva70 = (v: Vida, id?: string): Pessoa | undefined => { const p = id ? v.pessoas[id] : undefined; return p?.vivo && v.vinculos[id!] ? p : undefined; };
/** Os menos vistos primeiro: nada se repete enquanto houver outro. */
export function semRepetir70<T extends { id: string }>(lista: readonly T[], vistos: readonly string[]): T[] {
  const vezes = (id: string) => vistos.filter(x => x === id).length;
  const min = Math.min(...lista.map(x => vezes(x.id)));
  return lista.filter(x => vezes(x.id) === min);
}
export const cap70 = (x: string): string => x.charAt(0).toUpperCase() + x.slice(1);
/** Quando a dupla é de duas mulheres, o texto diz "as duas". */
export function dupla70(texto: string, a?: Pessoa, b?: Pessoa): string {
  if (a?.genero !== 'feminino' || b?.genero !== 'feminino') return texto;
  return texto.replace(/\bos dois\b/g, 'as duas').replace(/\bOs dois\b/g, 'As duas').replace(/\bdos dois\b/g, 'das duas').replace(/\bDois que\b/g, 'Duas que').replace(/\bum deles\b/g, 'uma delas');
}
