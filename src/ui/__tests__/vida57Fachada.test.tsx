// @vitest-environment jsdom
/** VIDA 57 · fase 5: a fachada muda com o porte, a equipe, o assunto à espera e o aperto; nada nela é botão. */
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Fachada57, cenaDaFachada57 } from '../v57/Fachada57';
import type { Alvo43 } from '../../motor/v43/empresa/empresa43';
import type { Vida } from '../../motor/tipos';

const vida = { t: 2024 * 12, moradia: { municipioId: 'campinas-sp' }, economia: { fase: 'estavel' } } as unknown as Vida;
const emp = (fat: number, equipe: number, estado = 'firme'): Alvo43 =>
  ({ chave: 'neg:1', nome: 'Padaria Lima', n: { tipo: 'padaria', nome: 'Padaria Lima', faturamentoAno: fat, capital: 1, clientela: 50, estado, equipe: Array.from({ length: equipe }, (_, k) => ({ pessoaId: `p${k}`, tInicio: 0, funcao: 'x', salario: 1 })) } } as unknown as Alvo43);

describe('VIDA 57 · a fachada da empresa', () => {
  it('o porte muda o degrau do desenho (a porta, a loja, o prédio, a sede)', () => {
    const degraus = [50000, 200000, 2000000, 50000000, 900000000].map(f => cenaDaFachada57(vida, emp(f, 2), 0).degrau);
    expect(degraus).toEqual([0, 1, 2, 3, 4]);
  });
  it('contratar põe uma pessoa a mais no desenho; perder tira', () => {
    expect(cenaDaFachada57(vida, emp(200000, 0), 0).gente).toBe(0);
    expect(cenaDaFachada57(vida, emp(200000, 3), 0).gente).toBe(3);
    const { container, rerender } = render(<Fachada57 vida={vida} alvo={emp(200000, 3)} abertos={0} />);
    expect(container.querySelectorAll('.fachada57__pessoa').length).toBe(3);
    rerender(<Fachada57 vida={vida} alvo={emp(200000, 4)} abertos={0} />);
    expect(container.querySelectorAll('.fachada57__pessoa').length).toBe(4);
    rerender(<Fachada57 vida={vida} alvo={emp(200000, 2)} abertos={0} />);
    expect(container.querySelectorAll('.fachada57__pessoa').length).toBe(2);
  });
  it('o envelope aparece com assunto à espera e some quando a mesa esvazia', () => {
    const { container, rerender } = render(<Fachada57 vida={vida} alvo={emp(200000, 1)} abertos={2} />);
    expect(container.querySelector('.fachada57__envelope')).toBeTruthy();
    expect(container.textContent).toMatch(/2 assuntos à espera na mesa/);
    rerender(<Fachada57 vida={vida} alvo={emp(200000, 1)} abertos={0} />);
    expect(container.querySelector('.fachada57__envelope')).toBeNull();
  });
  it('a faixa na porta aparece com as contas apertadas ou em tempo de crise', () => {
    expect(cenaDaFachada57(vida, emp(200000, 1), 0).faixa).toBeUndefined();
    expect(cenaDaFachada57(vida, emp(200000, 1, 'apertado'), 0).faixa).toBe('Contas apertadas');
    expect(cenaDaFachada57({ ...vida, economia: { fase: 'crise' } } as unknown as Vida, emp(200000, 1), 0).faixa).toBe('Tempo de crise');
  });
  it('é desenho com legenda: nada clicável, e a legenda diz o porte e o ramo', () => {
    const { container } = render(<Fachada57 vida={vida} alvo={emp(200000, 1)} abertos={1} />);
    expect(container.querySelectorAll('button, a, [role="button"], [tabindex]').length).toBe(0);
    expect(container.querySelector('svg')!.getAttribute('role')).toBe('img');
    expect(container.querySelector('figcaption')!.textContent).toMatch(/Empresa pequena.*comida e bebida.*uma pessoa na equipe.*um assunto à espera/);
    expect(container.querySelector('svg')!.getAttribute('aria-label')).toMatch(/Padaria Lima, Microempresa/);
  });
});
