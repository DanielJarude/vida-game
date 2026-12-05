// @vitest-environment jsdom
/** VIDA 40.4 — a Central do Crime, a vitrine da loja de armas e a central de concursos, com cliques de verdade. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar40';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { useState, type ReactElement } from 'react';
import { criarRng } from '../../motor/rng';
import { adulto } from '../../motor/__tests__/cenarios';
import { executar, type Acao } from '../../motor/acoes';
import { transacao } from '../../motor/nucleo';
import { entrar } from '../../motor/sistemas/ilicito';
import type { Vida } from '../../motor/tipos';
import { CentralDoCrime404 } from '../v40/CentralDoCrime404';
import { LojaDeArmas40 } from '../v40/Arsenal40';
import { CentralDeConcursos404 } from '../v40/Concursos404';

beforeEach(() => { localStorage.clear(); window.scrollTo = () => {}; const r = criarRng(404); vi.spyOn(Math, 'random').mockImplementation(() => r.next()); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function Palco({ inicial, Tela }: { inicial: Vida; Tela: (p: { vida: Vida; agir: (a: Acao) => boolean }) => ReactElement | null }) {
  const [v, setV] = useState(inicial);
  return <main><Tela vida={v} agir={a => { setV(executar(v, a).vida); return true; }} /></main>;
}

describe('VIDA 40.4 · Central do Crime', () => {
  it('uma navegação só: carreiras, trabalhos, equipe e o Submundo de sempre — sem as frentes genéricas', () => {
    let v = adulto(30, { semente: 41, municipioId: 'sao-paulo-sp' }); v.financas.conta = 500000;
    v = transacao(v, (x, r) => { entrar(x, 'patrimonial', undefined, r); }).vida;
    render(<Palco inicial={v} Tela={CentralDoCrime404} />);
    const nomes = screen.getAllByRole('tab').map(t => t.querySelector('.svivo15-nav__rotulo')?.textContent?.replace(/\d+$/, ''));
    expect(nomes).toEqual(expect.arrayContaining(['Visão geral', 'Carreiras', 'Trabalhos', 'Equipe', 'Contatos', 'Organização', 'Justiça', 'Ficha']));
    expect(document.body.textContent).not.toMatch(/Topar um serviço/);
    // As frentes antigas viram carreiras com nome (um botão, com o que vai acontecer dito antes).
    fireEvent.click(screen.getByRole('tab', { name: /^Carreiras/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Assumir as carreiras' }));
    expect(screen.getByRole('list', { name: /Degraus de/ })).toBeTruthy();
  });

  it('o trabalho grande se planeja em etapas: informação, equipe, plano, o dia', () => {
    const v = adulto(30, { semente: 5 }); v.financas.conta = 500000;
    v.crime40 = { carreiras: { assaltante: { id: 'assaltante', degrau: 3, rep: 60, trabalhos: 12, desde: v.t - 60 } }, calor: 10, medo: 5, codigo: [], propostas: [{ id: 'g', carreira: 'assaltante', nome: 'a transportadora de valores', paga: 1_500_000, risco: 0.55, violencia: 3, grande: true, onde: 'o centro, em São Paulo', ano: Math.floor(v.t / 12) }], inimigos: [], dividas: [], equipe: [], ficha: [], contato: 'x' };
    render(<Palco inicial={v} Tela={CentralDoCrime404} />);
    fireEvent.click(screen.getByRole('tab', { name: /^Trabalhos/ }));
    expect(screen.getByText('o centro, em São Paulo')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Planejar em etapas' }));
    const passos = screen.getByRole('list', { name: 'Etapas do plano' });
    expect(within(passos).getAllByRole('button').map(b => b.textContent)).toEqual(['1. Informação', '2. Equipe', '3. Plano', '4. O dia']);
    for (let k = 0; k < 3; k++) fireEvent.click(screen.getByRole('button', { name: 'Próxima etapa →' }));
    fireEvent.click(screen.getByLabelText(/Num feriado/));
    expect(screen.getByRole('button', { name: 'Executar o plano' })).toBeTruthy();
  });
});

describe('VIDA 40.4 · loja de armas navegável', () => {
  it('busca e filtros reduzem a vitrine; a contagem acompanha', () => {
    const v = adulto(30, { semente: 8, municipioId: 'sao-paulo-sp' }); v.financas.conta = 500000;
    render(<Palco inicial={v} Tela={LojaDeArmas40} />);
    const total = document.querySelectorAll('.loja404-cartao').length;
    expect(total).toBeGreaterThan(5);
    fireEvent.click(screen.getByRole('button', { name: /^Curtas/ }));
    const curtas = document.querySelectorAll('.loja404-cartao').length;
    expect(curtas).toBeLessThan(total);
    expect(screen.getByText(/limpar filtros/)).toBeTruthy();
    fireEvent.click(screen.getByText(/limpar filtros/));
    fireEvent.change(screen.getByPlaceholderText(/Buscar por nome ou calibre/), { target: { value: 'zzz-nada' } });
    expect(screen.getByText('Nenhuma arma com esses filtros.')).toBeTruthy();
    fireEvent.change(screen.getByPlaceholderText(/Buscar por nome ou calibre/), { target: { value: '' } });
  });
});

describe('VIDA 40.4 · central de concursos', () => {
  it('quatro partes; o edital diz quem abriu, as vagas e o preparo; a preparação tem o estudo e o mapa dos cargos', () => {
    const v = adulto(26, { semente: 12, municipioId: 'sao-paulo-sp' });
    render(<Palco inicial={v} Tela={p => <CentralDeConcursos404 {...p} irPara={() => {}} />} />);
    expect(screen.getAllByRole('tab').map(t => t.querySelector('.conc404-parte__rotulo')?.textContent?.replace(/\d+$/, ''))).toEqual(['Editais', 'Preparação', 'Inscrições', 'Resultados']);
    const editais = document.querySelectorAll('.conc404-edital');
    if (editais.length) {
      expect(editais[0].querySelector('.conc404-edital__orgao')?.textContent?.length).toBeGreaterThan(3);
      expect(within(editais[0] as HTMLElement).getByRole('meter')).toBeTruthy();
      expect(within(editais[0] as HTMLElement).getByRole('button', { name: /Inscrever-se/ })).toBeTruthy();
    }
    fireEvent.click(screen.getByRole('tab', { name: /Preparação/ }));
    expect(screen.getByRole('heading', { name: 'Os cargos e o seu preparo' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Começar a estudar para concurso' })).toBeTruthy();
  });
});
