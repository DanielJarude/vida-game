// @vitest-environment jsdom
/** VIDA 71 · a tela do trabalho que dura: do pedido ao fim, pelos botões, com a mesa e o caminho. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { executar } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { criarRng } from '../../motor/rng';
import { adulto } from '../../motor/__tests__/cenarios';
import { ocupacao } from '../../motor/dados/ocupacoes';
import { contratar } from '../../motor/sistemas/trabalho';
import { PACOTES71 } from '../../motor/v71/dados/escritorio71/pacotes';
import { melhor71, mesa71 } from '../../motor/v71/escritorio71';
import { Palco71 } from '../v71/Palco71';
import { precarregar } from '../App';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); });
let ultima: Vida;
function Tela({ v0 }: { v0: Vida }) {
  const [v, setV] = useState(v0); ultima = v;
  return <><button type="button" onClick={() => { const n = structuredClone(v); n.t += 12; n.momento = null; setV(n); }}>Passa um ano</button>
    <Palco71 vida={v} agir={a => { const r = executar(v, a); if (r.vida !== v) setV(r.vida); return r.vida !== v; }} ver={() => <p>o emprego</p>} /></>;
}
const limpo = (c: HTMLElement) => expect(c.textContent).not.toMatch(/undefined|NaN|[{}[\]|]|\[object/);
const em = (oc: string): Vida => { const v = adulto(34, { semente: 9, ano: 1960 }); v.trabalho.atual = undefined; contratar(v, criarRng(2), ocupacao(oc), 'oportunidade'); v.trabalho.atual!.tInicio -= 30; v.financas.conta = 90000; v.momento = null; delete v.escritorio71; return v; };

describe('VIDA 71 · a tela do trabalho que dura', () => {
  for (const p of PACOTES71) it(`${p.rotulo}: pega, decide até o fim, distribui a mesa e escolhe o caminho`, () => {
    const { container } = render(<Tela v0={em(p.ocupacoes[Math.min(4, p.ocupacoes.length - 1)])} />); limpo(container);
    fireEvent.click(screen.getAllByRole('button', { name: p.pega })[0]); limpo(container);
    for (let k = 0; k < 8 && ultima.escritorio71!.trab; k++) { const b = container.querySelector<HTMLButtonElement>('.opcoes68 button:not([disabled])'); if (b) { fireEvent.click(b); limpo(container); } fireEvent.click(screen.getByRole('button', { name: 'Passa um ano' })); limpo(container); }
    expect(ultima.escritorio71!.livro).toHaveLength(1);
    const mesa = container.querySelector<HTMLElement>('.mesa71')!; expect(mesa).toBeTruthy();
    const m = mesa71(ultima, ultima.escritorio71!)!; melhor71(m).resp.forEach((o, k) => fireEvent.click(within(mesa.querySelectorAll<HTMLElement>('.carta71')[k]).getAllByRole('button')[o]));
    fireEvent.click(screen.getByRole('button', { name: m.botao })); expect(ultima.escritorio71!.ron!.resp).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: /O que já fiz/ })); limpo(container); expect(container.textContent).toContain('Trabalhos fechados');
    fireEvent.click(screen.getByRole('button', { name: new RegExp(p.rumos[0].nome) })); expect(ultima.escritorio71!.rumo).toBe(p.rumos[0].id);
  });
});
