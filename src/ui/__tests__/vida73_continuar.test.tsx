// @vitest-environment jsdom
/** VIDA 73: tocar em "Continuar" antes de o jogo acabar de carregar abre a vida assim que dá (antes, o toque sumia). */
import { act, renderHook, waitFor } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { adulto } from '../../motor/__tests__/cenarios';
import { salvar } from '../../motor/save';

const porta = vi.hoisted(() => ({ abrir: () => {} }));
vi.mock('../motor', async original => {
  const real = await original<typeof import('../motor')>();
  const espera = new Promise<void>(ok => { porta.abrir = ok; });
  return { ...real, motorCarregado: () => null, carregarMotor: () => espera.then(() => real.carregarMotor()) };
});
import { useVida } from '../useVida';

it('o toque em Continuar durante a carga não se perde', async () => {
  const v = adulto(24, { semente: 73 });
  salvar(v, localStorage);
  const { result } = renderHook(() => useVida());
  expect(result.current.pronto).toBe(false);
  act(() => result.current.continuar());
  expect(result.current.tela).toBe('inicio');
  expect(result.current.aviso?.texto).toBe('Abrindo a sua vida…');
  await act(async () => { porta.abrir(); });
  await waitFor(() => expect(result.current.tela).toBe('jogo'), { timeout: 30000 });
  expect(result.current.vida?.eu.nome).toBe(v.eu.nome);
  expect(result.current.aviso).toBeNull();
}, 60000);
