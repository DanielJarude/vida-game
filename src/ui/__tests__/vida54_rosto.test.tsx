// @vitest-environment jsdom
/**
 * VIDA 54 · Nascer: rosto e corpo. Puxar os pais ou escolher o rosto traço por traço (com a miniatura de cada opção);
 * "sortear tudo" e "voltar ao dos pais"; o que se escolhe é de nascença: nasce assim, fica nos genes, passa aos filhos.
 */
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { precarregar } from '../App';
import { criarRng } from '../../motor/rng';
import { criarVida } from '../../motor/criacao';
import { geneticaDe } from '../../motor/sistemas/identidade';
import type { Visual } from '../../motor/tipos';
import { Criacao } from '../telas/Criacao';
import type { ControleVida } from '../useVida';

beforeAll(async () => { await precarregar(); });
beforeEach(() => { localStorage.clear(); const r = criarRng(54054); vi.spyOn(Math, 'random').mockImplementation(() => r.next()); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function tela() {
  const nascidos: { visual?: Visual; herdarCores?: boolean }[] = [];
  const c = { setTela: () => {}, nascer: (o: { visual?: Visual; herdarCores?: boolean }) => { nascidos.push(o); } } as unknown as ControleVida;
  render(<Criacao c={c} />);
  fireEvent.click(screen.getByRole('tab', { name: 'Aparência' })); // VIDA 67: a criação em partes
  return nascidos;
}

describe('VIDA 54 · rosto e corpo', () => {
  it('escolher o rosto: cada traço tem as opções em miniatura; o escolhido é com o que se nasce', () => {
    const nascidos = tela();
    fireEvent.click(screen.getByRole('radio', { name: 'Escolher o rosto' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Nariz e boca' }));
    const nariz = screen.getByRole('radiogroup', { name: 'Nariz' });
    expect(within(nariz).getAllByRole('radio')).toHaveLength(6);
    expect(nariz.querySelectorAll('svg').length).toBe(6);
    fireEvent.click(within(nariz).getByRole('radio', { name: /Arrebitado/ }));
    fireEvent.click(within(screen.getByRole('radiogroup', { name: 'Lábios' })).getByRole('radio', { name: /Carnuda/ }));
    fireEvent.click(screen.getByRole('tab', { name: 'Rosto' }));
    fireEvent.click(within(screen.getByRole('radiogroup', { name: 'Orelhas' })).getByRole('radio', { name: /De abano/ }));
    fireEvent.click(within(screen.getByRole('radiogroup', { name: 'Pele' })).getAllByRole('radio')[5]);
    fireEvent.click(screen.getByRole('button', { name: 'Nascer' }));
    const o = nascidos[0];
    expect(o.herdarCores).toBe(false);
    expect(o.visual).toMatchObject({ nariz: 'arrebitado', boca: 'cheia', orelhas: 'de_abano', pele: 'p6' });
    // Nasce assim, e é genética (os filhos podem puxar).
    const v = criarVida({ nome: 'Lia', sobrenome: 'Melo', genero: 'feminino', municipioId: 'recife-pe', semente: 3, visual: o.visual, herdarCores: false });
    expect(v.eu.visual).toMatchObject({ nariz: 'arrebitado', boca: 'cheia', orelhas: 'de_abano', pele: 'p6' });
    expect(geneticaDe({ visual: v.eu.visual })).toMatchObject({ nariz: 'arrebitado', orelhas: 'de_abano' });
  });

  it('escolher começa do rosto dos pais; "sortear tudo" muda; "voltar ao dos pais" desfaz', () => {
    const nascidos = tela();
    fireEvent.click(screen.getByRole('radio', { name: 'Escolher o rosto' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nascer' }));
    const dosPais = nascidos[0].visual!;
    fireEvent.click(screen.getByRole('button', { name: 'Sortear tudo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nascer' }));
    const sorteado = nascidos[1].visual!;
    const campos = ['pele', 'olhos', 'corCabelo', 'nariz', 'boca', 'rosto', 'olhosForma', 'queixo'] as const;
    expect(campos.some(k => sorteado[k] !== dosPais[k])).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Voltar ao dos pais' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nascer' }));
    for (const k of campos) expect(nascidos[2].visual![k]).toBe(dosPais[k]);
  });

  it('puxar os pais: a família aparece; escolher o rosto: a família sai da prévia', () => {
    tela();
    expect(screen.getByText('De quem vêm os traços')).toBeTruthy();
    fireEvent.click(screen.getByRole('radio', { name: 'Escolher o rosto' }));
    expect(screen.queryByText('De quem vêm os traços')).toBeNull();
    fireEvent.click(screen.getByRole('radio', { name: 'Puxar os pais' }));
    expect(screen.getByText('De quem vêm os traços')).toBeTruthy();
  });
});
