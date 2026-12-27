/** VIDA 71.1 · a tela de dar e a oferta recebida. */
// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '../../motor/sistemas/extrasCarregar71';
import { DarBem711, Oferta711, Presentes711 } from '../v71/Presentes711';
import { adulto, comFilho, comParceiro, comParente } from '../../motor/__tests__/cenarios';
import type { Imovel } from '../../motor/tipos';

afterEach(cleanup);
const vida = () => { const v = adulto(45); v.financas.conta = 9_000_000; v.financas.dividas = []; v.presentes711 = undefined; return v; };
const casa = (v: ReturnType<typeof vida>): Imovel => { const b = { id: 'i_t', tipo: 'imovel', modeloId: 'apto_2q', nome: 'apartamento de dois quartos', valor: 300000, precoPago: 300000, tCompra: v.t, municipioId: v.moradia.municipioId, estado: 80, dono: 'eu' } as Imovel; v.financas.bens.push(b); return b; };

describe('Presentes711', () => {
  it('escolhe a casa, mostra a conta e entrega', () => {
    const v = vida(), { p } = comFilho(v, 26, { casa: true }), agir = vi.fn(() => true);
    render(<Presentes711 vida={v} p={p} agir={agir} lembrancas={<p>as lembranças</p>} />);
    expect(screen.getByText('as lembranças')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Casa' }));
    fireEvent.click(screen.getAllByRole('listitem')[0].querySelector('button')!);
    expect(screen.getByText('Sai da sua conta')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: `Dar a ${p.nome}` }));
    expect(agir).toHaveBeenCalledWith(expect.objectContaining({ op: expect.objectContaining({ o: 'presente711', fazer: 'dar', para: p.id }) }));
  });
  it('em Casa e bens, só aparece quem pode receber, e dá para pôr no nome dos dois', () => {
    const v = vida(), f = comFilho(v, 30), par = comParceiro(v), b = casa(v);
    render(<DarBem711 vida={v} agir={() => true} bem={b} />);
    expect(screen.getByRole('button', { name: new RegExp(`Pôr também no nome de ${par.p.nome}`) })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Dar de presente' }));
    fireEvent.change(screen.getByRole('combobox'), { target: { value: f.p.id } });
    expect(screen.getByRole('button', { name: `Dar a ${f.p.nome}` })).toBeTruthy();
  });
  it('a oferta tem as três respostas', () => {
    const v = vida(), { p } = comParente(v, 'pai', 74), b = casa(v);
    v.presentes711 = { dados: [], feitas: [], ditos: [], recebidos: [], oferta: { id: 'em_vida', de: p.id, t: v.t, tipo: 'imovel', nome: 'o apartamento de dois quartos', valor: 300000, preco: 0, bem: b } };
    render(<Oferta711 vida={v} agir={() => true} />);
    for (const t of ['Aceitar', 'Aceitar e pagar metade', 'Agradecer e recusar']) expect(screen.getAllByText(t).length).toBeGreaterThan(0);
  });
});
