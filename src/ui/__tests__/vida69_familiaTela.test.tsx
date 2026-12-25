// @vitest-environment jsdom
/** VIDA 69 · as telas do diário e das cartas, das tradições e dos objetos de família, e as lojas novas (abrigo, animais, armas). */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar69';
import { executar, type Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { adulto } from '../../motor/__tests__/cenarios';
import { Diario69 } from '../v69/Diario69';
import { Reliquias69 } from '../v69/Reliquias69';
import { Tradicoes69 } from '../v69/Tradicoes69';
import { Abrigo69, LojaDeAnimais69 } from '../v69/loja/Bichos69';
import { animaisParaVoce } from '../../motor/sistemas/relevancia';
import { abrirProduto69, abrirSecao69, cartoes69, verTodos69 } from './lojas69';
import { precarregar } from '../App';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); });
const base = () => { const v = adulto(35, { semente: 21, municipioId: 'sao-paulo-sp' }); v.momento = null; delete v.fila; v.financas.conta = 50_000; return v; };
let ultima: Vida;
function Palco({ v0, T }: { v0: Vida; T: (p: { vida: Vida; agir: (a: Acao) => boolean }) => React.ReactNode }) {
  const [v, setV] = useState(v0); ultima = v;
  return <T vida={v} agir={a => { setV(executar(v, a).vida); return true; }} />;
}

describe('VIDA 69 · família', () => {
  it('escreve a página e a carta; a carta que chegou mostra os dois lados e se guarda', () => {
    const v = base();
    v.cartas69 = { diario: [], cartas: [{ id: 'c1', t: v.t - 240, aos: 35, texto: 'Você ainda desenha?', foto: { idade: 15, lugar: 'Recife', felicidade: 80 }, chegou: true }] };
    render(<Palco v0={v} T={Diario69} />);
    expect(screen.getByRole('region', { name: 'A carta dos seus 15 anos' }).textContent).toMatch(/Você ainda desenha\?.*Recife.*Hoje.*São Paulo/s);
    fireEvent.click(screen.getByRole('button', { name: 'Guardar a carta' }));
    expect(ultima.cartas69!.cartas[0].lida).toBe('guardar');
    fireEvent.change(screen.getByLabelText(/O que você quer lembrar/), { target: { value: 'Um ano bom.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Escrever no diário' }));
    expect(screen.getByText('Um ano bom.')).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Abrir aos'), { target: { value: '60' } });
    fireEvent.change(screen.getByLabelText('Para você, aos 60'), { target: { value: 'Oi.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Fechar a carta' }));
    expect(screen.getByText('Escrita aos 35. Abre aos 60.')).toBeTruthy();
  });
  it('o objeto mostra de quem foi; vender pede um segundo passo', () => {
    const v = base();
    v.reliquias69 = [{ id: 'r1', tipo: 'relogio', nome: 'relógio de pulso', preco: 1800, donos: [{ nome: 'Antônio', de: 1958, ate: 2010 }, { nome: v.eu.nome, de: 2010 }], viu: [] }];
    render(<Palco v0={v} T={Reliquias69} />);
    expect(screen.getByText('Antônio').closest('li')!.textContent).toBe('Antônio 1958 a 2010');
    fireEvent.click(screen.getByRole('button', { name: 'Levar com você' }));
    expect(ultima.reliquias69![0].usando).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Vender' }));
    expect(ultima.reliquias69![0].vendida).toBeUndefined();
    fireEvent.click(screen.getByRole('button', { name: /^Vender por/ }));
    expect(ultima.reliquias69![0].vendida).toBe(ultima.t);
  });
  it('a tradição aparece com quem cuida, e dá para aprender', () => {
    const v = base(), id = Object.keys(v.vinculos).find(k => v.vinculos[k].parentesco && v.pessoas[k].vivo && !v.pessoas[k].especie)!;
    v.tradicoes69 = [{ id: 'receita', desde: 0, dona: id, de: v.pessoas[id].nome, forca: 65, sabem: [id], vezes: {}, levaram: [], geracoes: 1 }];
    render(<Palco v0={v} T={Tradicoes69} />);
    expect(screen.getByRole('heading', { name: `Receita de ${v.pessoas[id].nome}` })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: `Aprender com ${v.pessoas[id].nome}` }));
    expect(ultima.tradicoes69![0].sabem).toContain('eu');
  });
});

describe('VIDA 69 · os bichos na forma comum', () => {
  it('o abrigo mostra todos, sem preço, e a página adota', () => {
    const v = base(), todos = animaisParaVoce(v);
    render(<Palco v0={v} T={Abrigo69} />);
    abrirSecao69(document.body); verTodos69(document.body);
    expect(cartoes69(document.body).length).toBe(todos.para.length + todos.resto.length);
    expect(document.body.textContent).toContain('Adoção');
    expect(document.body.textContent).not.toMatch(/R\$\s*0\b/);
    expect(abrirProduto69(document.body, [...todos.para.map(x => x.item), ...todos.resto][0].id).textContent).toMatch(/Adotar/);
  });
  it('a loja de animais abre', () => {
    render(<Palco v0={base()} T={LojaDeAnimais69} />);
    expect(document.body.textContent).toMatch(/Aqui só se vende o que a lei permite|Nada à venda/);
  });
});
