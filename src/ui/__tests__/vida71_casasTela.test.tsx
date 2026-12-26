// @vitest-environment jsdom
/** VIDA 71 · a tela das duas casas: a porta, montar a semana, propor, o processo, o dinheiro, as datas, quem mora onde. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar71';
import { executar, type Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { separados } from '../../motor/__tests__/casas71Vidas';
import { adulto, sozinho } from '../../motor/__tests__/cenarios';
import { arco71, casasDe71 } from '../../motor/v71/casas71';
import { partesDePessoas71 } from '../jogo/Pessoas';
import { resolverDestino } from '../navegacao';
import { filaAgora64 } from '../v64/fila64';
import { Casas71 } from '../v71/Casas71';

afterEach(cleanup);
let agora: Vida;
function Tela({ v }: { v: Vida }) {
  const [vida, setVida] = useState(v); agora = vida;
  return <Casas71 vida={vida} agir={(a: Acao) => { const r = executar(vida, a); setVida(r.vida); return true; }} />;
}
const aba = (n: RegExp) => fireEvent.click(screen.getByRole('tab', { name: n }));

describe('VIDA 71 · a tela das duas casas', () => {
  it('a parte só existe para quem tem duas casas, e o Hoje leva até ela', () => {
    const s = structuredClone(adulto(30)); sozinho(s);
    expect(partesDePessoas71(s).some(p => p.id === 'casas')).toBe(false);
    const { v, ex, fs } = separados();
    expect(partesDePessoas71(v).some(p => p.id === 'casas')).toBe(true);
    expect(resolverDestino('duas_casas')).toEqual({ area: 'pessoas', pessoas: 'casas' });
    casasDe71(v).arcos = [{ ...arco71(v, ex.id)!, processo: { t: v.t, pede: { semana: { [fs[0].id]: 'lllllll', [fs[1].id]: 'lllllll' } } } }];
    expect(filaAgora64(v).find(x => x.id === 'casas71')).toMatchObject({ destino: { tipo: 'ir', aba: 'duas_casas' } });
  });
  it('trocar noites, propor e fechar', () => {
    const { v, ex, fs } = separados(); render(<Tela v={v} />);
    expect(screen.queryByRole('button', { name: /Propor/ })).toBeNull();
    for (const f of fs) fireEvent.click(within(screen.getByRole('group', { name: `A semana de ${f.nome}` })).getByRole('button', { name: /No domingo/ }));
    fireEvent.click(screen.getByRole('button', { name: /Propor a Rafael/ }));
    expect(arco71(agora, ex.id)!.resp!.tipo).toBe('sim');
    fireEvent.click(screen.getByRole('button', { name: /Fechar esta semana/ }));
    expect(arco71(agora, ex.id)!.semana[fs[0].id]).toBe('cccclll');
  });
  it('o processo aparece primeiro, com três saídas', () => {
    const { v, ex, fs } = separados();
    casasDe71(v).arcos = [{ ...arco71(v, ex.id)!, processo: { t: v.t, pede: { semana: { [fs[0].id]: 'lllllll', [fs[1].id]: 'lllllll' } } } }];
    render(<Tela v={v} />);
    expect(screen.getAllByText(/foi à Justiça pela semana/).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: /Aceitar o que pede/ }));
    expect(agora.vinculos[fs[0].id].convivio).not.toContain('casa');
  });
  it('dinheiro, datas e quem mora onde abrem e agem', () => {
    const { v, ex } = separados(); render(<Tela v={v} />);
    aba(/Dinheiro/); expect(screen.getByText(/Rafael deposita por mês/)).toBeTruthy();
    aba(/Datas/); fireEvent.click(within(screen.getByRole('group', { name: 'Os aniversários' })).getByRole('button', { name: /Sempre com você/ }));
    expect(arco71(agora, ex.id)!.datas.aniversario).toBe('c');
    aba(/Quem mora onde/); expect(screen.getByRole('heading', { name: 'Na casa de Rafael' })).toBeTruthy();
    aba(/O ano/); expect(screen.getByRole('heading', { name: 'O que cada um diz' })).toBeTruthy();
  });
  it('em outra cidade não há noites para trocar: há fins de semana', () => {
    render(<Tela v={separados({ cidadeEx: 'pt:lisboa' }).v} />);
    expect(screen.queryByRole('button', { name: /No domingo/ })).toBeNull();
    expect(screen.getAllByRole('combobox').length).toBe(2);
  });
});
