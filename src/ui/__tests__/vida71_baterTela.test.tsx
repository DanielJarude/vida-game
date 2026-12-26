// @vitest-environment jsdom
/** VIDA 71 · as portas em que dá para bater: a lista em Oportunidades, a ficha da profissão e o botão que faz o que diz. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar53';
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { executar } from '../../motor/acoes';
import { garantirFrente } from '../../motor/sistemas/frentes';
import type { Vida } from '../../motor/tipos';
import { adulto } from '../../motor/__tests__/cenarios';
import { ComoEntra71, PortasParaBater71 } from '../v71/Bater71';
import { Trabalho } from '../jogo/Trabalho';
import { contratar } from '../../motor/sistemas/trabalho';
import { ocupacao } from '../../motor/dados/ocupacoes';
import { criarRng } from '../../motor/rng';

afterEach(cleanup);
let ultima: Vida;
function Palco({ v0, oc }: { v0: Vida; oc?: string }) {
  const [v, setV] = useState(v0); ultima = v;
  const agir = (a: Parameters<typeof executar>[1]) => { const r = executar(v, a); if (r.vida !== v) setV(r.vida); return r.vida !== v; };
  return oc ? <ComoEntra71 vida={v} agir={agir} oc={oc} /> : <PortasParaBater71 vida={v} agir={agir} />;
}
const quemEscreve = (h: number) => { const v = adulto(33, { semente: 41, ano: 1990 }); v.momento = null; delete v.fila; const f = garantirFrente(v, 'escrita'); f.habilidade = f.auge = h; f.meses = 60; f.tUltimo = v.t; return v; };

describe('VIDA 71 · bater na porta', () => {
  it('a porta aberta aparece com o botão, que manda o original e registra a tentativa', () => {
    render(<Palco v0={quemEscreve(84)} />);
    fireEvent.click(screen.getByRole('button', { name: /Mandar o original às editoras/ }));
    expect(ultima.fatos['bater71_escritor']).toBe(ultima.t);
    expect(screen.queryByRole('button', { name: /Mandar o original às editoras/ })).toBeNull();
  });
  it.each(['escritor', 'musico_orquestra', 'bailarino'])('%s: o painel do trabalho não mede freguesia e diz o próximo passo', id => {
    const v = quemEscreve(84); v.trabalho.atual = undefined; contratar(v, criarRng(1), ocupacao(id), 'oportunidade');
    const { container } = render(<Trabalho vida={v} agir={() => true} irPara={() => {}} parte="agora" />);
    const painel = container.querySelector('.painel--freguesia'); expect(painel).not.toBeNull();
    expect(painel!.textContent).not.toMatch(/pouca|Formalização|é o topo|undefined|NaN/); expect(painel!.textContent).toMatch(/próximo passo/);
  });
  it.each(['escritor', 'bailarino'])('%s: um painel de obra só, com a agenda e a gente do ofício nas abas dele', async id => {
    const v = quemEscreve(84); v.trabalho.atual = undefined; contratar(v, criarRng(1), ocupacao(id), 'oportunidade');
    const { container } = render(<Trabalho vida={v} agir={() => true} irPara={() => {}} parte="agora" />);
    await waitFor(() => expect(container.querySelector('#obra53-titulo')).not.toBeNull(), { timeout: 20000 });
    expect(container.querySelectorAll('#obra53-titulo').length).toBe(1); expect(container.querySelector('#art42-titulo')).toBeNull();
    fireEvent.click(screen.getByRole('tab', { name: /A agenda/ })); expect(container.querySelector('.jogos42__jogo')).not.toBeNull();
    fireEvent.click(screen.getByRole('tab', { name: id === 'escritor' ? /A editora/ : /A companhia/ })); expect(screen.getAllByRole('button', { name: /Chegar junto/ }).length).toBeGreaterThan(0);
  }, 400000);
  it('as portas: duas à vista e o resto recolhido, com os nomes no título', () => {
    const v = quemEscreve(84); v.trabalho.experiencia.treino = 72; v.trabalho.experiencia.comunicacao = 72;
    const { container } = render(<Palco v0={v} />); const total = container.querySelectorAll('.lista-vagas .vaga').length, d = container.querySelector('details');
    expect(total).toBeGreaterThan(2); expect(d!.open).toBe(false); expect(d!.querySelectorAll('.vaga').length).toBe(total - 2); expect(d!.querySelector('summary')!.textContent).toMatch(/Mais/);
  });
  it('sem nenhuma porta, a seção não aparece; a ficha diz o que falta', () => {
    const v = quemEscreve(30);
    const { container } = render(<Palco v0={v} />); expect(container.textContent).not.toMatch(/editoras/); cleanup();
    const f = render(<Palco v0={v} oc="escritor" />); expect(f.container.textContent).toMatch(/técnica 72; a sua é 30/); expect(f.container.textContent).not.toMatch(/undefined|NaN/);
  });
});
