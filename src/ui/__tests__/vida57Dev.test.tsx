// @vitest-environment jsdom
/** VIDA 57 · fase 4: o painel do modo dev só existe com ?dev=1; monta a vida e a entrega pelo caminho do save. */
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { carregarMotor } from '../motor';
import { modoDev57 } from '../v57/modoDev57';
import Dev57 from '../v57/Dev57';
import { Inicio } from '../telas/Inicio';
import type { ControleVida } from '../useVida';

const controle = (o: Partial<ControleVida>): ControleVida => ({ pronto: true, espaco: 1, espacos: [null, null, null], estatisticas: { vidasJogadas: 0 }, salva: null, avisoSave: null, setTela: () => {}, ...o } as unknown as ControleVida);

describe('VIDA 57 · o painel do modo dev', () => {
  it('sem ?dev=1 não há modo dev, nem na tela inicial', () => {
    window.history.replaceState(null, '', '/');
    expect(modoDev57()).toBe(false);
    const { container } = render(<Inicio c={controle({})} />);
    expect(container.querySelector('[data-dev57]')).toBeNull();
    expect(container.textContent).not.toMatch(/modo dev/i);
  });

  it('com ?dev=1 o painel mostra as sete largadas, monta a vida e a entrega à conferência de save', async () => {
    window.history.replaceState(null, '', '/?dev=1');
    expect(modoDev57()).toBe(true);
    const motor = await carregarMotor();
    let recebida = '';
    const importar = vi.fn((t: string) => { recebida = t; return true; });
    const { container } = render(<Dev57 c={controle({ importar })} />);
    await waitFor(() => expect(container.querySelectorAll('[data-largada57]').length).toBe(7), { timeout: 60000 });
    fireEvent.click(container.querySelector('[data-largada57="medico"]')!);
    fireEvent.click(container.querySelector('[data-montar57]')!);
    await waitFor(() => expect(importar).toHaveBeenCalled(), { timeout: 240000 });
    const lida = motor.importarVida(recebida);
    expect(lida.tipo).toBe('ok');
    expect(lida.tipo === 'ok' && lida.vida.dev57?.largada).toBe('medico');
    expect(lida.tipo === 'ok' && lida.vida.trabalho.atual?.ocupacaoId).toBe('medico_hospital');
    expect(screen.queryByRole('alert')).toBeNull();
    window.history.replaceState(null, '', '/');
  }, 300000);
});
