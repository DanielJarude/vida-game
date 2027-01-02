// @vitest-environment jsdom
/** VIDA 70: as quatro telas compridas em partes. Nada some: o que estava na página está numa das partes. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar70';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { adulto } from '../../motor/__tests__/cenarios';
import type { Vida } from '../../motor/tipos';
import { VidaConcreta } from '../jogo/VidaConcreta';
import { Tempo } from '../jogo/Tempo';
import { Historia } from '../jogo/Historia';
import { resolverDestino } from '../navegacao';

afterEach(cleanup);
const nada = () => {};
const abas = (nome: string) => [...screen.getByRole('tablist', { name: nome }).querySelectorAll('[role=tab]')].map(x => x.textContent!.trim());
const vida = (secao: 'dinheiro' | 'viagens', v: Vida) => render(<VidaConcreta vida={v} agir={() => true} secao={secao} irSecao={nada} irPara={nada} abrirPessoa={nada} />);

describe('VIDA 70 · as telas compridas em partes', () => {
  it('Dinheiro: o mês abre primeiro; as contas e a família ficam ao lado', () => {
    vida('dinheiro', adulto(30, { semente: 11 }));
    expect(abas('Partes do Dinheiro').slice(0, 4)).toEqual(['O mês', 'As contas', 'O ano', 'A família']); // VIDA 77: o ano entrou
    expect(screen.queryByText('Os números, um a um')).toBeNull();
    fireEvent.click(screen.getByRole('tab', { name: 'As contas' }));
    expect(screen.getByText('Os números, um a um')).toBeTruthy();
    expect(screen.getByRole('button', { name: /plano de saúde/ })).toBeTruthy();
  });
  it('Viagens: destinos, a grande viagem, programas, experiências e passaporte', () => {
    const v = adulto(30, { semente: 12 }); v.financas.conta = 300000;
    vida('viagens', v);
    const a = abas('Partes de Viagens');
    expect(a[0]).toBe('Para onde ir');
    for (const x of ['A grande viagem', 'Eventos e programas', 'Passaporte']) expect(a).toContain(x);
  });
  it('Sair e ver gente: com quem, atividades, ajudar a cidade', () => {
    render(<Tempo vida={adulto(30, { semente: 13 })} agir={() => true} aba="gente" irAba={nada} irPara={nada} abrirPessoa={nada} />);
    expect(abas('Partes de Sair e ver gente')).toEqual(['Com quem', 'Atividades', 'Ajudar a cidade']);
  });
  it('Biografia: ano a ano, as escolhas e as conquistas, sem o fio repetido', () => {
    render(<Historia vida={adulto(30, { semente: 14 })} marca={0} parte="biografia" irParte={nada} irPara={nada} abrirPessoa={nada} />);
    expect(abas('Partes da Biografia')).toEqual(['Ano a ano', 'Suas escolhas', 'Conquistas']);
    expect(screen.queryByRole('button', { name: 'Conquistas' })).toBeNull();
    fireEvent.click(screen.getByRole('tab', { name: 'Suas escolhas' }));
    expect(document.querySelector('.memoria-escolhas__lista, .nota')).toBeTruthy();
  });
  it('as partes novas têm endereço', () => {
    expect(resolverDestino('conquistas')).toEqual({ area: 'linha', historia: 'biografia', sub: 'conquistas' });
    expect(resolverDestino('grande_viagem').sub).toBe('grande');
    expect(resolverDestino('brincar').aba).toBe('atividades');
  });
});
