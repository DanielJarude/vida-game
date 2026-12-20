// @vitest-environment jsdom
/** VIDA 63 · Cartas e presentes: se todos os presentes estão barrados pelo mesmo motivo, o motivo aparece uma vez. */
import '../../motor/sistemas/extrasCarregar38';
import { describe, expect, it } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { adulto } from '../../motor/__tests__/cenarios';
import { CartasEPresentes } from '../v38/Cotidiano38';

describe('Cartas e presentes sem dinheiro', () => {
  it('diz "na conta há" uma vez, e não uma por pessoa', () => {
    const v = adulto(35, { semente: 6340 });
    v.financas.conta = -90000; v.financas.investimentos = [];
    const ids = Object.keys(v.vinculos).filter(id => v.pessoas[id]);
    expect(ids.length).toBeGreaterThan(2);
    for (const id of ids) v.vinculos[id].convivio = [];
    render(<CartasEPresentes vida={v} agir={() => true} />);
    expect(screen.getAllByRole('button', { name: /Mandar um presente/ }).length).toBeGreaterThan(2);
    expect(screen.getAllByText(/na conta há/).length).toBe(1);
    cleanup();
  }, 120_000);
});
