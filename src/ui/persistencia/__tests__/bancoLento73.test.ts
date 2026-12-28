// @vitest-environment jsdom
/** VIDA 73 · o celular lento: o banco que demora não vira "Espaço vazio"; o que não abre é dito. */
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { IDBFactory } from 'fake-indexeddb';
import { Persistencia } from '../index';
import { CHAVE_BANCO73 } from '../armazens';

const nova = (indexedDB: IDBFactory | null) => new Persistencia({ validar: () => null, indexedDB: indexedDB as never, localStorage, pedirPersistencia: false });
/** O mesmo banco, que só responde depois de `ms` (Infinity: nunca). */
const lento = (real: IDBFactory, ms: number) => ({ open: (nome: string, v?: number) => {
  const falso: Record<string, unknown> = {};
  if (ms !== Infinity) setTimeout(() => { const r = real.open(nome, v); r.onupgradeneeded = e => { falso.result = r.result; (falso.onupgradeneeded as (e: unknown) => void)?.(e); }; r.onsuccess = e => { falso.result = r.result; (falso.onsuccess as (e: unknown) => void)?.(e); }; }, ms);
  return falso;
} }) as unknown as IDBFactory;

beforeEach(() => localStorage.clear());
afterEach(() => vi.useRealTimers());

it('o banco que leva 48 segundos ainda entrega a vida (antes, 4 segundos e "vazio")', async () => {
  const real = new IDBFactory(), p = nova(real);
  await p.salvar('{"vida":1}');
  expect(localStorage.getItem(CHAVE_BANCO73)).toBe('1');
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  const c = nova(lento(real, 48_000)).carregar();
  await vi.advanceTimersByTimeAsync(48_000);
  vi.useRealTimers();
  expect(await c).toMatchObject({ principal: '{"vida":1}', armazem: 'indexeddb' });
  expect((await c).bancoMudo).toBeUndefined();
});

it('o banco conhecido que nunca responde: cai na reserva e avisa que as vidas não são só as que se veem', async () => {
  localStorage.setItem(CHAVE_BANCO73, '1');
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  const c = nova(lento(new IDBFactory(), Infinity)).carregar();
  await vi.advanceTimersByTimeAsync(90_000);
  vi.useRealTimers();
  expect(await c).toMatchObject({ principal: null, armazem: 'localstorage', bancoMudo: true });
});

it('o navegador em que o banco nunca abriu usa a reserva em 20 segundos, sem aviso', async () => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  const c = nova(lento(new IDBFactory(), Infinity)).carregar();
  await vi.advanceTimersByTimeAsync(20_000);
  vi.useRealTimers();
  expect((await c).bancoMudo).toBeUndefined();
});
