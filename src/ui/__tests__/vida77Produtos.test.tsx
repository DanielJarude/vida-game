// @vitest-environment jsdom
/** VIDA 77 · os produtos da empresa: lançar, ver o que cada um vendeu e deixou, melhorar e decidir continuar ou parar. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { criarRng } from '../../motor/rng';
import { adulto } from '../../motor/__tests__/cenarios';
import { executar } from '../../motor/acoes';
import { transacao } from '../../motor/nucleo';
import { abrirEmpresa, processarEmpresas } from '../../motor/sistemas/empresas';
import { produtosDoSetor13 } from '../../motor/sistemas/empresas13';
import { PRODUTOS_PEQUENOS_13 } from '../../motor/dados/produtos13';
import { SETORES_GRANDES } from '../../motor/dados/empresas129';
import { formaDoProduto77 } from '../v77/DesenhoProduto77';
import { rumo77, somaDosProdutos77 } from '../../motor/v77/produtos77';
import type { Empresa, Vida } from '../../motor/tipos';
import { PainelDaEmpresa129 } from '../jogo/Empresas129';

beforeEach(() => { localStorage.clear(); window.scrollTo = () => {}; const r = criarRng(77); vi.spyOn(Math, 'random').mockImplementation(() => r.next()); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
const passar = (v: Vida, n: number) => { for (let k = 0; k < n; k++) { v.t += 12; v.anoAtual = { acoes: [] }; v = transacao(v, (x, r) => processarEmpresas(x, r)).vida; } return v; };
function rica(): Vida { const v = adulto(40, { municipioId: 'sao-paulo-sp', semente: 41 }); v.financas.conta = 10e9; v.financas.dividas = []; v.financas.negativado = false; v.momento = null; delete v.fila; return v; }
const casa = (v: Vida): Empresa => v.financas.empresas![0];

describe('77 · os produtos da empresa', () => {
  it('na grande, cada produto guarda o que vendeu e o que deixou, e a soma fecha com a receita do ano', () => {
    let v = executar(rica(), { tipo: 'fundar129', setor: 'industria', item: 'biscoitos', comSocio: false }).vida;
    v = passar(v, 5);
    const e = casa(v), p = e.corp!.projetos.find(x => x.estado === 'ativo')!;
    expect(p.anos77!.length).toBeGreaterThanOrEqual(2);
    expect(p.anos77!.some(y => y.r > 0)).toBe(true);
    for (const y of p.anos77!) if (y.r > 0) expect(y.l).toBeLessThan(y.r);
    expect(Math.abs(somaDosProdutos77(e).vendas - e.ultimo!.receita)).toBeLessThan(e.ultimo!.receita * 0.02 + 2000);
    expect(new Set(p.anos77!.map(y => y.a)).size).toBe(p.anos77!.length);
  });

  it('na pequena, lança, conta o que o produto trouxe e para de vender (com a certeza antes)', () => {
    let v = rica();
    abrirEmpresa(v, 'restaurante', false);
    v = passar(v, 2);
    v = executar(v, { tipo: 'empresa129', empresaId: casa(v).id, oque: 'projeto', alvo: 'brunch' }).vida;
    v = passar(v, 3);
    const p = casa(v).projetos!.find(x => x.produto === 'brunch')!;
    expect(p.estado).toBe('ativo');
    expect(p.anos77!.length).toBeGreaterThanOrEqual(1);
    const agir = vi.fn(() => true);
    const { container } = render(<PainelDaEmpresa129 vida={v} agir={agir} e={casa(v)} parte="produtos" />);
    fireEvent.click(container.querySelector('.prod77__abre')!);
    fireEvent.click(screen.getByRole('tab', { name: 'Continuar ou parar' }));
    fireEvent.click(screen.getByRole('button', { name: 'Parar a produção…' }));
    expect(agir).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Parar a produção' }));
    expect(agir).toHaveBeenCalledWith({ tipo: 'empresa129', empresaId: casa(v).id, oque: 'descontinuar', alvo: p.id });
  });

  it('o rumo diz a verdade: prejuízo, queda, alta', () => {
    const p = (l: [number, number][]) => ({ id: 'x', item: 'x', nome: 'X', estado: 'ativo' as const, investido: 0, orcamento: 0, meses: 1, feitos: 1, tInicio: 0, anos77: l.map(([r, s], k) => ({ a: 2000 + k, r, l: s })) });
    expect(rumo77(p([[100, 30], [100, -4]]))).toBe('perda');
    expect(rumo77(p([[100, 30], [80, 24]]))).toBe('caindo');
    expect(rumo77(p([[100, 30], [130, 39]]))).toBe('forte');
    expect(rumo77(p([]))).toBe('novo');
    expect(rumo77(p([[0, 0]]))).toBe('parado');
  });

  it('todo produto do catálogo tem desenho próprio do ramo (nenhum cai na caixa sem nome)', () => {
    const semRamo = [...SETORES_GRANDES.flatMap(s => produtosDoSetor13(s.id).map(p => [s.id, p.id])), ...PRODUTOS_PEQUENOS_13.map(p => [p.tipo, p.id])].filter(([t, p]) => { const d = formaDoProduto77(t, p); return !d.f || !d.cor || (d.f === 'caixa' && t !== 'industria'); });
    expect(semRamo).toEqual([]);
  });
});
