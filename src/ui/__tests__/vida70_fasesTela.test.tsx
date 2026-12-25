// @vitest-environment jsdom
/** VIDA 70 · as telas da infância, da memória, da lista, da autobiografia e a escolha do Menu. */
import '../../motor/sistemas/extrasCarregar70';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useState, type ComponentType } from 'react';
import { executar, type Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { adulto, comFilho, comParceiro } from '../../motor/__tests__/cenarios';
import { nova, responderTudo, viverAte } from '../../motor/__tests__/ajuda';
import { MODELOS70 } from '../../motor/v70/dadosLista70';
import { resolverDestino, type Aba } from '../navegacao';
import { cargasAssentadas } from '../util/sobDemanda';
import { Diario69 } from '../v69/Diario69';
import { Infancia70 } from '../v70/Infancia70';
import { Lista70 } from '../v70/Lista70';
import { Livro70 } from '../v70/Livro70';
import { Memoria70 } from '../v70/Memoria70';
import { CopiarMemoria70, MenuMemoria70 } from '../v70/MenuMemoria70';

let atual: Vida;
type T = ComponentType<{ vida: Vida; agir: (a: Acao) => boolean; pessoa?: string }>;
function Palco({ v0, Tela, pessoa }: { v0: Vida; Tela: T; pessoa?: string }) {
  const [v, setV] = useState(v0);
  atual = v;
  return <Tela vida={v} pessoa={pessoa} agir={a => { const r = executar(v, a); setV(r.vida); return r.vida !== v; }} />;
}
const crianca = (i: number) => { const v = responderTudo(viverAte(nova({ semente: 77 }), i)); v.momento = null; return v; };
beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe('VIDA 70 · as fases na tela', () => {
  it('a infância: desce para brincar, resolve um caso e abre um pacotinho', () => {
    render(<Palco v0={crianca(7)} Tela={Infancia70} />);
    fireEvent.click(screen.getByRole('button', { name: /Descer para brincar/ }));
    expect(screen.getByText('Hoje na rua')).toBeTruthy();
    fireEvent.click(document.querySelector<HTMLButtonElement>('.opcoes68 button')!);
    expect(atual.infancia70!.hoje!.casos.filter(c => c.feito)).toHaveLength(1);
    fireEvent.click(screen.getByRole('tab', { name: /Figurinhas/ }));
    fireEvent.click(screen.getByRole('button', { name: /Abrir pacotinho/ }));
    expect(atual.infancia70!.album!.abertos).toBe(1);
    fireEvent.click(screen.getByRole('tab', { name: /Amigo imaginário/ }));
    fireEvent.change(screen.getByLabelText('O nome dele'), { target: { value: 'Bento' } });
    fireEvent.click(screen.getByRole('button', { name: 'Chamar pelo nome' }));
    expect(screen.getByRole('heading', { name: 'Bento' })).toBeTruthy();
  });
  it('a memória: a névoa só na tela, a ajuda clareia, e a ficha de outra pessoa', () => {
    const v = adulto(80, { semente: 5 }); const par = comParceiro(v, { idade: 78 }).p; comFilho(v, 50); comFilho(v, 48);
    v.memoria70 = { desde: v.t, casos: [{ id: 'eu', desde: v.t, fase: 0, passo: 24, prox: v.t + 24, dec: {}, vistos: [] }, { id: par.id, desde: v.t, fase: 1, passo: 24, prox: v.t + 24, dec: {}, vistos: [] }] };
    const { unmount } = render(<Palco v0={v} Tela={Memoria70} />);
    expect(document.querySelectorAll('.nevoa70')).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: /Ouvir música antiga/ }));
    expect(document.querySelectorAll('.nevoa70')).toHaveLength(0);
    unmount();
    render(<Palco v0={v} Tela={Memoria70} pessoa={par.id} />);
    expect(screen.getByRole('region', { name: `A memória de ${par.nome}` })).toBeTruthy();
    expect(document.querySelector('.nevoa70')).toBeNull();
  });
  it('a lista: escreve, vive uma cena; todo destino existe', () => {
    for (const m of MODELOS70) if (m.ir !== 'cena' && m.ir !== 'pessoa') expect(resolverDestino(m.ir as Aba).area, m.id).toBeTruthy();
    const v = adulto(66, { semente: 6 }); v.financas.conta = 90000;
    v.lista70 = { desde: v.t, itens: [{ id: 'sol', texto: 'Ver o sol nascer do alto', sobre: '', base: 0 }] };
    render(<Palco v0={v} Tela={Lista70} />);
    fireEvent.click(screen.getByRole('button', { name: 'Ir atrás disso' }));
    fireEvent.click(screen.getByRole('button', { name: /Subir devagar/ }));
    expect(atual.lista70!.itens[0].feito).toBeTruthy();
    expect(screen.getByText('1 de 1 já foi.')).toBeTruthy();
  });
  it('o livro: capítulos, título, impressão; e mora no Diário a partir dos 60', async () => {
    const v = responderTudo(viverAte(nova({ semente: 91 }), 30)); v.momento = null; v.eu.tNasc -= 40 * 12; v.financas.conta = 90000; comFilho(v, 30);
    const { unmount } = render(<Palco v0={v} Tela={Livro70} />);
    expect(document.querySelectorAll('.caps70 > li').length).toBeGreaterThanOrEqual(3);
    fireEvent.click(screen.getAllByRole('button', { name: 'Deixar fora' })[0]);
    expect(document.querySelectorAll('.caps70__fora').length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getAllByRole('button', { name: 'Contar' })[0]);
    fireEvent.click(screen.getByRole('tab', { name: /Título/ }));
    fireEvent.click(screen.getByRole('button', { name: /Dez cópias/ }));
    expect(atual.livro70!.livros[0].situacao).toBe('familia');
    unmount();
    render(<Palco v0={v} Tela={Diario69} />);
    fireEvent.click(screen.getByRole('tab', { name: /A sua história/ }));
    await act(async () => { await cargasAssentadas(); });
    expect(await screen.findByRole('tab', { name: /Capítulos/ })).toBeTruthy();
  });
  it('o Menu desliga para o aparelho, e outra vida aberta segue a escolha', () => {
    const { unmount } = render(<Palco v0={adulto(70, { semente: 8 })} Tela={MenuMemoria70 as T} />);
    fireEvent.click(screen.getByRole('checkbox')); expect(atual.memoria70!.desligada).toBe(true);
    unmount();
    const { unmount: fim } = render(<Palco v0={adulto(40, { semente: 9 })} Tela={CopiarMemoria70 as T} />);
    expect(atual.memoria70!.desligada).toBe(true); fim();
    render(<Palco v0={atual} Tela={MenuMemoria70 as T} />); fireEvent.click(screen.getByRole('checkbox'));
    expect(atual.memoria70!.desligada).toBeUndefined();
  });
});
