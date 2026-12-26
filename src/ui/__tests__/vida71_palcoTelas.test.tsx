// @vitest-environment jsdom
/** VIDA 71 · as telas do restaurante (dono e empregado) e do circo, do começo ao fim por botões. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { executar } from '../../motor/acoes';
import type { Empresa, Vida } from '../../motor/tipos';
import { adulto } from '../../motor/__tests__/cenarios';
import { emprego, limpa, umAno } from '../../motor/__tests__/palco71';
import { garantirSetor } from '../../motor/sistemas/setores';
import { dispCirco71 } from '../../motor/v71/circo71';
import { Chef71 } from '../v71/Chef71';
import { Circo71 } from '../v71/Circo71';
import { Palco71 } from '../v71/Palco71';
import { Oficio48 } from '../v44/Oficio48';
import { ofi48De } from '../../motor/v44/oficio/oficio48';
import { palcoDoOficio71 } from '../../motor/sistemas/portas71';
import { precarregar } from '../App';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); });
let ultima: Vida;
const podeEntrar = (v: Vida) => dispCirco71(v, { o: 'circo71', acao: 'entrar' }).grau === 'permitido';
function Palco({ v0, T }: { v0: Vida; T: typeof Circo71 }) {
  const [v, setV] = useState(v0); ultima = v;
  return <T vida={v} agir={a => { const r = executar(v, a); if (r.vida !== v) setV(r.vida); return r.vida !== v; }} />;
}
const limpo = (c: HTMLElement) => expect(c.textContent).not.toMatch(/undefined|NaN|[{}]|\[object/);
const parte = (n: RegExp) => fireEvent.click([...screen.queryAllByRole('tab', { name: n }), ...screen.queryAllByRole('button', { name: n })][0]);

describe('VIDA 71 · as telas do palco', () => {
  it('o circo: entra, escolhe a praça, prepara e faz o número', () => {
    const v = limpa(adulto(24, { semente: 21 })); for (let a = 0; a < 25 && !podeEntrar(v); a++) { umAno(v); }
    const { container } = render(<Palco v0={v} T={Circo71} />); limpo(container);
    fireEvent.click(screen.getByRole('button', { name: /Pedir para ir/ })); limpo(container);
    for (let p = 0; p < 2; p++) {
      fireEvent.click(container.querySelector('.opcoes68 button')!); expect(ultima.circo71!.fase).toBe('terreno'); limpo(container);
      fireEvent.click(container.querySelector('.opcoes68 button')!); expect(ultima.circo71!.fase).toBe('dias'); limpo(container);
      for (let k = 0; k < 6 && ultima.circo71!.dias > 0; k++) fireEvent.click(screen.getByRole('button', { name: p ? /Ensaiar a caixa/ : /Treinar no trapézio/ }));
      fireEvent.click(screen.getByRole('button', { name: p ? /Fazer a caixa/ : /com rede/ })); expect(ultima.circo71!.fase).toBe('show');
      for (let k = 0; k < 20 && ultima.circo71!.fase === 'show'; k++) { limpo(container); const b = screen.queryByRole('button', { name: /Contar a bilheteria/ }) ?? (p ? screen.queryByRole('button', { name: /Fazer agora|Arriscar agora|na cara/ }) : k > 2 ? screen.queryByRole('button', { name: /Descer/ }) : null) ?? container.querySelector<HTMLButtonElement>('.opcoes68 button:not(:disabled)')!; fireEvent.click(b); }
      expect(ultima.circo71!.fase).toBe('depois'); limpo(container); fireEvent.click(screen.getByRole('button', { name: /Pegar a estrada|Guardar o circo/ }));
    }
    expect(ultima.circo71!.fase).toBe('chuvas'); for (const n of [/^A trupe/, /^Carreira/, /^A estrada/]) { parte(n); limpo(container); }
  }, 400000);
  it.each(['dono', 'empregado'])('o restaurante de quem é %s: abre, manda e fecha a noite', quem => {
    const v = limpa(adulto(34, { semente: 22 }));
    if (quem === 'dono') { const e = { id: 'emp-t', tipo: 'restaurante', nome: 'Quintal', municipioId: v.moradia.municipioId, tInicio: v.t - 36, papel: 'dono', parte: 1, investido: 200000, caixa: 60000, ativos: 200000, unidades: 1, qualidade: 60, reputacao: 50, equipe: 8, preco: 'medio', gestao: { quem: 'voce' }, distribuir: false, anosNoVermelho: 0, estado: 'operando' } as unknown as Empresa; (v.financas.empresas ??= []).push(e); garantirSetor(v, e); } else { emprego(v, 'chef'); limpa(v); }
    const { container } = render(<Palco v0={v} T={Chef71} />); limpo(container);
    if (!ultima.chef71) fireEvent.click(screen.getAllByRole('button')[0]);
    expect(ultima.chef71).toBeTruthy(); limpo(container); if (quem === 'empregado') expect(container.textContent).not.toMatch(/aluguel/i);
    const r = executar(ultima, { tipo: 'personalizar', op: { o: 'chef71', acao: 'abrir', d: 0 } as never }); expect(r.vida).not.toBe(ultima); cleanup();
    const t2 = render(<Palco v0={r.vida} T={Chef71} />);
    for (let k = 0; k < 40 && ultima.chef71!.noite; k++) { limpo(t2.container); const b = t2.container.querySelector<HTMLButtonElement>('.opcoes68 button:not(:disabled)'); if (ultima.chef71!.noite!.ev && b) fireEvent.click(b); else { const m = [...t2.container.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')].filter(x => /Soltar os pratos|Deixar todos|Esperar a próxima/i.test(x.textContent ?? '')); expect(m.length, t2.container.textContent ?? '').toBeGreaterThan(0); fireEvent.click(m[m.length - 1]); } }
    expect(ultima.chef71!.noite).toBeUndefined(); limpo(t2.container);
  });
  it('o Trabalho do chef empregado: uma fila só de partes, e os colegas são a equipe da cozinha', () => {
    const v = limpa(adulto(34, { semente: 22 })); emprego(v, 'chef'); limpa(v); const w = executar(v, { tipo: 'personalizar', op: { o: 'chef71', acao: 'comecar' } as never }).vida, h = w.chef71!, o = ofi48De(w)!;
    expect(palcoDoOficio71(w)).toBe(true); expect(o.colegas.map(c => c.nome)).toEqual([h.manda!, h.eq.a.g, h.eq.b.g, h.eq.c.g].map(g => `${g.nome} ${g.sobrenome}`));
    const { container } = render(<Palco71 vida={w} agir={() => true} ver={p => (p === 'emprego' ? <Oficio48 vida={w} agir={() => true} /> : <p>dia</p>)} />);
    parte(/^O emprego/); expect(container.textContent).toMatch(/O que a casa pede/); expect(container.textContent).not.toMatch(/Os colegas|por dentro/); limpo(container);
  });
});
