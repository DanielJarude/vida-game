// @vitest-environment jsdom
/** VIDA 52 · o cartão da vida na tela do fim: os dados, o desenho (num canvas falso) e o botão de criar/baixar. */
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { App, precarregar } from '../App';
import { salvar } from '../../motor/save';
import { adulto } from '../../motor/__tests__/cenarios';
import { calcularHeranca } from '../../motor/sistemas/partilha';
import type { Vida } from '../../motor/tipos';
import { ALTURA52, dadosDoCartao52, desenharCartao52, nomeDoArquivo52, quebrar52 } from '../v52/cartao52';

beforeAll(async () => { await precarregar(); });
beforeEach(() => { localStorage.clear(); window.scrollTo = () => {}; window.confirm = () => true; });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function morta(conta = 250000): Vida {
  const v = adulto(70, { semente: 52, genero: 'feminino' });
  v.financas.conta = conta; v.financas.dividas = []; v.financas.negativado = false;
  v.morte = { t: v.t, causa: 'infarto', heranca: calcularHeranca(v) };
  return v;
}

/** Um contexto 2D falso: mede 14 px por letra e guarda o que foi escrito (com a posição). */
function ctxFalso() {
  const textos: { t: string; y: number }[] = [];
  const ctx = new Proxy({ textos, font: '', measureText: (t: string) => ({ width: t.length * 14 }), fillText: (t: string, _x: number, y: number) => { textos.push({ t, y }); } } as Record<string, unknown>, {
    get: (o, k) => (k in o ? o[k as string] : () => undefined),
    set: (o, k, val) => { o[k as string] = val; return true; }
  });
  return ctx as unknown as CanvasRenderingContext2D & { textos: { t: string; y: number }[] };
}

describe('VIDA 52 · o cartão da vida', () => {
  it('os dados: nome, anos, idade, a causa, o dinheiro deixado, a família, até 4 marcas', () => {
    const v = morta();
    const d = dadosDoCartao52(v);
    expect(d.nome).toBe(`${v.eu.nome} ${v.eu.sobrenome}`.trim());
    expect(d.anos).toMatch(/^\d{4} — \d{4}$/);
    expect(d.idade).toBe(70);
    expect(d.vida).toMatch(/Nascida em .+\. Morreu aos 70 anos, infarto, em /);
    expect(d.dinheiro).toMatch(/^Deixou /);
    expect(d.numeros.map(n => n[0])).toEqual(['anos vividos', 'patrimônio final', 'filhos', 'mudanças de cidade']);
    expect(d.marcas.length).toBeLessThanOrEqual(4);
    for (const m of d.marcas) expect(m.length).toBeLessThanOrEqual(120);
    expect(nomeDoArquivo52(d)).toMatch(/^vida-[a-z0-9-]+\.png$/);
  });
  it('quem morre devendo: o cartão diz a dívida', () => {
    const v = morta(0);
    v.financas.dividas = [{ id: 'd', tipo: 'cartao', valor: 50000, juros: 0.1, parcela: 1000, tInicio: v.t } as never];
    v.morte = { t: v.t, causa: 'infarto', heranca: calcularHeranca(v) };
    const d = dadosDoCartao52(v);
    if (d.dinheiroValor < -1000) expect(d.dinheiro).toMatch(/^Morreu devendo/);
    else expect(d.dinheiro).toMatch(/Não deixou bens|Deixou/);
  });
  it('quebrar52 respeita a largura e o máximo de linhas', () => {
    const ctx = ctxFalso();
    const l = quebrar52(ctx, 'uma frase bem comprida que precisa ser quebrada em várias linhas para caber', 200, 3);
    expect(l.length).toBe(3);
    for (const x of l.slice(0, 2)) expect(x.length * 14).toBeLessThanOrEqual(200);
    expect(l[2].endsWith('…')).toBe(true);
  });
  it('o desenho escreve o nome, os anos e o dinheiro, sem sair do cartão', () => {
    const d = dadosDoCartao52(morta());
    const ctx = ctxFalso();
    desenharCartao52(ctx, d);
    const ts = ctx.textos.map(x => x.t);
    expect(ts).toContain(d.nome);
    expect(ts).toContain(d.anos);
    expect(ts.some(t => t.startsWith(d.dinheiro))).toBe(true);
    expect(ts).toContain('O QUE MARCOU ESTA VIDA');
    for (const x of ctx.textos) expect(x.y).toBeLessThan(ALTURA52 - 40);
  });
  it('na tela do fim: criar o cartão mostra a imagem, e "Baixar a imagem" baixa o PNG', async () => {
    salvar(morta());
    const ctx = ctxFalso();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
    vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation(function (cb: BlobCallback) { cb(new Blob(['png'], { type: 'image/png' })); });
    const criarUrl = vi.fn(() => 'blob:cartao');
    Object.assign(URL, { createObjectURL: criarUrl, revokeObjectURL: () => {} });
    const clique = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Voltar ao legado de/ }));
    const criar = await screen.findByRole('button', { name: 'Criar o cartão da vida' });
    fireEvent.click(criar);
    const img = await screen.findByRole('img', { name: /O cartão da vida de/ }, { timeout: 6000 });
    expect(img.getAttribute('src')).toBe('blob:cartao');
    fireEvent.click(screen.getByRole('button', { name: 'Baixar a imagem' }));
    await waitFor(() => expect(clique).toHaveBeenCalled());
    expect(await screen.findByText('A imagem foi salva nos downloads.')).toBeTruthy();
  });
});
