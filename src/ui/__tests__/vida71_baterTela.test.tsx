// @vitest-environment jsdom
/** VIDA 71 · as portas em que dá para bater: a lista em Oportunidades, a ficha da profissão e o botão que faz o que diz. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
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
  it('sem nenhuma porta, a seção não aparece; a ficha diz o que falta', () => {
    const v = quemEscreve(30);
    const { container } = render(<Palco v0={v} />); expect(container.textContent).not.toMatch(/editoras/); cleanup();
    const f = render(<Palco v0={v} oc="escritor" />); expect(f.container.textContent).toMatch(/técnica 72; a sua é 30/); expect(f.container.textContent).not.toMatch(/undefined|NaN/);
  });
});
