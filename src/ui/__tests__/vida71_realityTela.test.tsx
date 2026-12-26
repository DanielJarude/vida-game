// @vitest-environment jsdom
/** VIDA 71 · a tela dos três programas: do convite ao fim pelos botões, com os minutos e a curva da voz escolhidos na tela. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { executar } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { adulto } from '../../motor/__tests__/cenarios';
import type { Formato70 } from '../../motor/v70/dados/reality70dados';
import { Reality70 } from '../v70/Reality70';
import { precarregar } from '../App';
import { cargasAssentadas } from '../util/sobDemanda';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); await import('../v71/Reality71'); });
let ultima: Vida;
function Palco({ v0 }: { v0: Vida }) { const [v, setV] = useState(v0); ultima = v; return <Reality70 vida={v} agir={a => { setV(executar(v, a).vida); return true; }} />; }
const base = (f: Formato70, s = 9) => { const v = adulto(31, { semente: s, municipioId: 'sao-paulo-sp' }); v.momento = null; delete v.fila; v.financas.conta = 40_000; v.corpo.saude = 80; v.processos = v.processos.filter(p => p.tipo !== 'gestacao'); v.reality70 = { passado: [], propostas: [], convite: { t: v.t, formato: f, famoso: false } }; return v; };
const acha = (n: RegExp) => screen.queryAllByRole('button', { name: n }).find(b => !(b as HTMLButtonElement).disabled);

describe('VIDA 71 · a tela do reality', () => {
  for (const [f, nome] of [['cozinha', 'Fogo Baixo'], ['ilha', 'Maré Alta'], ['musica', 'Primeira Nota']] as [Formato70, string][]) it(`${nome}: do convite ao fim pelos botões`, async () => {
    const { container } = render(<Palco v0={base(f)} />);
    fireEvent.click(acha(new RegExp(`Entrar no "${nome}"`))!); await cargasAssentadas(); await screen.findByText('O programa até aqui');
    const fases = new Set<string>();
    for (let g = 0; g < 140 && !ultima.reality71!.fim; g++) {
      const t = ultima.reality71!, antes = JSON.stringify(t); fases.add(t.fase);
      expect(container.textContent, t.fase).not.toMatch(/undefined|NaN|[{}—]/); expect(container.querySelectorAll('.reality71 h3').length + container.querySelectorAll('.alto71').length).toBeGreaterThan(0);
      if (t.f === 'cozinha' && t.fase === 'tempo') { fireEvent.click(acha(/^Menos 5 minutos de Montagem/)!); fireEvent.click(acha(/^Mais 5 minutos de Fogo/)!); fireEvent.click(acha(/^Valendo/)!); expect((ultima.reality71 as typeof t).t[1]).toBeGreaterThanOrEqual(5); }
      else if (t.f === 'musica' && ['audicao', 'batalha', 'vivo'].includes(t.fase)) { fireEvent.click(container.querySelector('.escolhas71 button')!); if (t.fase === 'batalha') fireEvent.click(acha(/^Dividir os versos/)!); else fireEvent.click(acha(/^Voz cheia/)!); fireEvent.click(acha(/^Seguir o caminho riscado/) ?? acha(/^Voz cheia/)!); fireEvent.click(acha(/^Cantar( |$)/)!); }
      else { const b = [...container.querySelectorAll<HTMLButtonElement>('.reality71 .opcoes68 .botao:not(:disabled), .reality71 .segue71 .botao:not(:disabled)')][0]; expect(b, t.fase).toBeTruthy(); fireEvent.click(b); }
      expect(JSON.stringify(ultima.reality71), `parou em ${t.fase}`).not.toBe(antes);
    }
    expect(ultima.reality71!.fim).toBeTruthy(); expect(fases.size).toBeGreaterThanOrEqual(3);
    const limpo = () => expect(container.textContent).not.toMatch(/undefined|NaN|[{}—]/), aba = (n: RegExp) => fireEvent.click(screen.getByRole('tab', { name: n }));
    expect(screen.queryByText('O que mudou')).toBeNull(); limpo(); aba(/^O que fica/); expect(screen.getByText('O que mudou')).toBeTruthy(); limpo(); aba(/^As propostas/); expect(screen.getAllByText('Depois do programa').length).toBe(1); limpo();
    fireEvent.click(container.querySelector<HTMLButtonElement>('.dec68 .opcoes68 .botao:not(:disabled)')!); expect(ultima.reality71!.fim!.depois.some(d => d.op !== undefined)).toBe(true);
  });
});
