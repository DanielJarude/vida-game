// @vitest-environment jsdom
/** VIDA 71 · as telas de quem ensina e de quem cozinha: abre, responde, joga o ano e escolhe o rumo, por botões. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { executar } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { adulto } from '../../motor/__tests__/cenarios';
import { emprego, limpa } from '../../motor/__tests__/palco71';
import { palcoDoOficio71 } from '../../motor/sistemas/portas71';
import { filaAgora64 } from '../v64/fila64';
import { Palco71 } from '../v71/Palco71';
import { precarregar } from '../App';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); });
let ultima: Vida;
function Tela({ v0 }: { v0: Vida }) { const [v, setV] = useState(v0); ultima = v; return <Palco71 vida={v} agir={a => { const r = executar(v, a); if (r.vida !== v) setV(r.vida); return r.vida !== v; }} ver={() => <p>extra</p>} />; }
const limpo = (c: HTMLElement) => expect(c.textContent).not.toMatch(/undefined|NaN|[{}]|\[object|—/);
const aba = (n: RegExp) => fireEvent.click([...screen.queryAllByRole('tab', { name: n }), ...screen.queryAllByRole('button', { name: n })][0]);

describe('VIDA 71 · as telas de quem ensina e de quem cozinha', () => {
  it.each([
    ['personal', /^A academia/, () => fireEvent.click(document.querySelector('.opcoes68 button')!), () => ultima.turma71!.ano.feito],
    ['professor_danca', /^O espetáculo/, () => { fireEvent.click(screen.getByRole('button', { name: 'Todo mundo junto' })); fireEvent.click(screen.getByRole('button', { name: 'Abrir a cortina' })); }, () => ultima.turma71!.ano.feito],
    ['professor_musica', /^O recital/, () => { fireEvent.click(screen.getAllByRole('button', { name: /^No limite/ })[0]); fireEvent.click(screen.getByRole('button', { name: 'Marcar o recital' })); }, () => ultima.turma71!.ano.feito],
    ['treinador_escolinha', /^O campeonato/, () => { fireEvent.click(document.querySelector('.opcoes68 button')!); fireEvent.click(document.querySelector('.opcoes68 button')!); }, () => ultima.turma71!.ano.feito],
    ['cozinheiro', /^O caderno/, () => { fireEvent.click(screen.getByRole('button', { name: /Cozinhar e dar/ })); fireEvent.click(screen.getByRole('button', { name: 'Pôr no caderno' })); fireEvent.click(screen.getByRole('button', { name: /Mostrar à chefia/ })); }, () => ultima.forno71!.mostrou],
    ['padeiro', /^A fornada/, () => { fireEvent.click(screen.getByRole('button', { name: /^Pão de sal/ })); fireEvent.click(screen.getByRole('button', { name: /^Sonho/ })); fireEvent.click(screen.getByRole('button', { name: 'Pôr no forno' })); }, () => ultima.forno71!.feito],
    ['confeiteiro', /^O sábado/, () => { fireEvent.click(document.querySelector('.caderno71 button')!); fireEvent.click(screen.getByRole('button', { name: /Aceitar e ligar/ })); }, () => ultima.forno71!.feito]
  ] as [string, RegExp, () => void, () => unknown][])('%s', (job, ano, jogar, feito) => {
    const v = limpa(adulto(28, { semente: 31 })); emprego(v, job); limpa(v); expect(palcoDoOficio71(v)).toBeTruthy();
    const { container } = render(<Tela v0={v} />); limpo(container); fireEvent.click(container.querySelector('.bl71 button')!);
    expect(ultima.turma71 ?? ultima.forno71).toBeTruthy(); limpo(container);
    expect(filaAgora64(ultima).some(x => x.id === 'fio71')).toBe(true);
    const n = container.querySelectorAll('.dec68__item').length; expect(n).toBeGreaterThan(0);
    fireEvent.click(container.querySelector('.opcoes68 button')!); limpo(container); expect(container.querySelector('.dec68__resultado')).toBeTruthy();
    aba(ano); limpo(container); jogar(); expect(feito()).toBeTruthy(); limpo(container);
    aba(/^O rumo/); limpo(container); fireEvent.click(screen.getAllByRole('button', { name: 'Ir por aqui' })[0]); expect((ultima.turma71 ?? ultima.forno71)!.rumo).toBeTruthy(); limpo(container);
  }, 400000);
});
