/**
 * VIDA 69 · os momentos do "E se?", num banco à parte do save ("VIDA_ESE"): a vida como estava em cada decisão que pesa, e o
 * diário do que se fez. Separado de propósito: um save nunca fica maior nem mais lento por causa disto, e apagar este banco
 * não toca em vida nenhuma. Sem IndexedDB, o "E se?" simplesmente não aparece.
 *
 * Limites: 24 momentos por vida (saem os de menor peso) e as 4 vidas mais recentes.
 */
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import type { Momento69, Passo69 } from '../../motor/v69/eSe69';

const BANCO = 'VIDA_ESE', LOJA = 'ese';
export const LIMITE_MOMENTOS69 = 24;
export const LIMITE_VIDAS69 = 4;

/** Quem é esta vida (o mesmo save passa de uma geração a outra: a data de nascimento separa). */
export const chaveDaVida69 = (v: Vida): string => `${v.id}~${v.eu.tNasc}~${v.ramo69 ?? ''}`;
interface Indice { id: string; em: number; momentos: { k: string; peso: number; t: number }[] }

let banco: Promise<IDBDatabase | null> | null = null;
function abrir(): Promise<IDBDatabase | null> {
  return (banco ??= new Promise(ok => {
    if (typeof indexedDB === 'undefined') { ok(null); return; }
    const prazo = setTimeout(() => ok(null), 4000);
    try {
      const r = indexedDB.open(BANCO, 1);
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(LOJA)) r.result.createObjectStore(LOJA); };
      r.onsuccess = () => { clearTimeout(prazo); r.result.onversionchange = () => { r.result.close(); banco = null; }; ok(r.result); };
      r.onerror = () => { clearTimeout(prazo); ok(null); };
    } catch { clearTimeout(prazo); ok(null); }
  }));
}
const ler = <T>(r: IDBRequest<T>): Promise<T> => new Promise((ok, falha) => { r.onsuccess = () => ok(r.result); r.onerror = () => falha(r.error); });
const fim = (tx: IDBTransaction): Promise<void> => new Promise((ok, falha) => { tx.oncomplete = () => ok(); tx.onabort = () => falha(tx.error); tx.onerror = () => falha(tx.error); });
const faixa = (tipo: 'm' | 'd', c: string) => IDBKeyRange.bound(`${tipo}|${c}|`, `${tipo}|${c}|\uffff`);

let fila: Promise<unknown> = Promise.resolve();
let ordem = 0;
/** Guarda (na fila, sem segurar o jogo) o que acabou de ser feito; se a decisão pesa, guarda também a vida de antes dela. */
export function guardarPasso69(antes: Vida, a: Acao): Promise<void> {
  const n = ordem++;
  const p = fila.then(async () => {
    const db = await abrir();
    if (!db) return;
    const { momentoDe69, passoDe69 } = await import('../../motor/v69/eSe69');
    const c = chaveDaVida69(antes), m = momentoDe69(antes, a);
    const tx = db.transaction(LOJA, 'readwrite'), loja = tx.objectStore(LOJA);
    const pronto = fim(tx);
    loja.put(passoDe69(antes, a), `d|${c}|${String(antes.t).padStart(6, '0')}|${Date.now()}|${String(n).padStart(6, '0')}`);
    if (m) {
      const indices = (await ler(loja.get('indice')) as Indice[] | undefined) ?? [];
      const eu = indices.find(x => x.id === c) ?? { id: c, em: 0, momentos: [] };
      const k = `m|${c}|${m.id}`;
      loja.put(m, k);
      eu.em = Date.now();
      eu.momentos = [...eu.momentos.filter(x => x.k !== k), { k, peso: m.peso, t: m.t }];
      while (eu.momentos.length > LIMITE_MOMENTOS69) {
        const menor = eu.momentos.reduce((x, y) => (y.peso < x.peso ? y : x));
        eu.momentos.splice(eu.momentos.indexOf(menor), 1);
        loja.delete(menor.k);
      }
      const todos = [eu, ...indices.filter(x => x.id !== c)].sort((x, y) => y.em - x.em);
      for (const velha of todos.slice(LIMITE_VIDAS69)) { loja.delete(faixa('m', velha.id)); loja.delete(faixa('d', velha.id)); }
      loja.put(todos.slice(0, LIMITE_VIDAS69), 'indice');
    }
    await pronto;
  }).catch(() => { /* sem espaço ou banco fechado: a vida segue, só não há este "E se?" */ });
  fila = p;
  return p;
}

/** Os momentos e o diário desta vida, na ordem em que aconteceram. */
export async function lerMomentos69(v: Vida): Promise<{ momentos: Momento69[]; diario: Passo69[] }> {
  await fila;
  try {
    const db = await abrir();
    if (!db) return { momentos: [], diario: [] };
    const loja = db.transaction(LOJA, 'readonly').objectStore(LOJA), c = chaveDaVida69(v);
    const [momentos, diario] = await Promise.all([ler(loja.getAll(faixa('m', c))) as Promise<Momento69[]>, ler(loja.getAll(faixa('d', c))) as Promise<Passo69[]>]);
    return { momentos: momentos.sort((a, b) => a.t - b.t), diario };
  } catch { return { momentos: [], diario: [] }; }
}
