// @vitest-environment jsdom
/** VIDA 71 · atuar e dirigir por botões: o convite, o papel, a cena; e o curta, do roteiro em branco à estreia. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { executar } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { adulto } from '../../motor/__tests__/cenarios';
import { emprego, limpa, umAno } from '../../motor/__tests__/palco71';
import { garantirFrente } from '../../motor/sistemas/frentes';
import { novaProposta } from '../../motor/sistemas/audiovisual';
import { palcoDoOficio71 } from '../../motor/sistemas/portas71';
import { Ator71 } from '../v71/Ator71';
import { Diretor71 } from '../v71/Diretor71';
import { precarregar } from '../App';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); });
let ultima: Vida;
function Tela({ v0, T }: { v0: Vida; T: typeof Ator71 | typeof Diretor71 }) {
  const [v, setV] = useState(v0); ultima = v;
  return <T vida={v} agir={a => { const r = executar(v, a); if (r.vida !== v) setV(r.vida); return r.vida !== v; }} />;
}
const limpo = (c: HTMLElement) => expect(c.textContent).not.toMatch(/undefined|NaN|[{}]|\[object|—/);
const parte = (n: RegExp) => fireEvent.click([...screen.queryAllByRole('tab', { name: n }), ...screen.queryAllByRole('button', { name: n })][0]);
const cena = (v: Vida) => { const f = garantirFrente(v, 'teatro'); f.habilidade = 66; f.interesse = 80; f.meses = 60; v.financas.conta = 90_000; return limpa(v); };

describe('VIDA 71 · as telas de atuar e dirigir', () => {
  it('atuar: aceita o convite, escolhe de onde vem o papel e faz as cenas', () => {
    const v = cena(adulto(29, { semente: 24 })); v.educacao.matricula = undefined; v.trabalho.atual = undefined; emprego(v, 'ator'); limpa(v);
    novaProposta(v, { tipo: 'teatro', porte: 1, papel: 'protagonista', casa: 'um teatro do centro', titulo: 'A Ilha Calada' });
    expect(palcoDoOficio71(v)).toBe(true);
    const { container } = render(<Tela v0={v} T={Ator71} />); limpo(container);
    parte(/^Convites/); const bt = screen.getByRole('button', { name: /^Aceitar/ }) as HTMLButtonElement; expect(bt.disabled, bt.closest('.acao')?.textContent ?? '').toBe(false); fireEvent.click(bt); expect(ultima.ator71!.em.length).toBe(1);
    parte(/^Em cena/); limpo(container);
    for (let k = 0; k < 8 && (!ultima.ator71!.em[0].prep || ultima.ator71!.em[0].cenas.some(c => c.op === undefined)); k++) { fireEvent.click(container.querySelector('.opcoes68 button:not(:disabled)')!); limpo(container); }
    expect(ultima.ator71!.em[0].prep).toBeTruthy(); expect(ultima.ator71!.em[0].cenas.every(c => c.op !== undefined)).toBe(true);
    for (const n of [/^Fora de cena/, /^Carreira/, /^Convites/]) { parte(n); limpo(container); }
    cleanup(); const w = umAno(ultima); const t2 = render(<Tela v0={w} T={Ator71} />); parte(/^Carreira/); limpo(t2.container); expect(t2.container.textContent).toMatch(/Crítica/);
  }, 400000);
  it('dirigir sem emprego nem convite: o curta sai do papel e estreia', () => {
    let v = cena(adulto(24, { semente: 25 }));
    for (let a = 0; a < 6 && !v.dir71?.feitos.length; a++) {
      const { container } = render(<Tela v0={v} T={Diretor71} />); limpo(container);
      const curta = screen.queryByRole('button', { name: /Fazer um curta/ }); if (curta) fireEvent.click(curta);
      for (let k = 0; k < 30 && ultima.dir71?.filme; k++) {
        limpo(container); const m = ultima.dir71.filme, antes = JSON.stringify(ultima.dir71);
        const b = screen.queryByRole('button', { name: /Fechar a conta/ }) ?? container.querySelector<HTMLButtonElement>(m.passo === 'elenco' ? '.elenco71 button:not(:disabled)' : '.opcoes68 button:not(:disabled)');
        if (!b) break; fireEvent.click(b); if (JSON.stringify(ultima.dir71) === antes) break;
      }
      v = ultima; cleanup(); if (!v.dir71?.feitos.length) v = umAno(v);
    }
    expect(v.dir71!.feitos[0]).toMatchObject({ curto: true });
    const { container } = render(<Tela v0={v} T={Diretor71} />); parte(/^Os filmes/); limpo(container); expect(container.textContent).toContain(v.dir71!.feitos[0].titulo);
  }, 400000);
});
