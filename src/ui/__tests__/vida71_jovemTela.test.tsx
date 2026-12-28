// @vitest-environment jsdom
/** VIDA 71 · as telas da adolescência e do intercâmbio: jogadas pelos botões, do começo ao fim. */
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useState, type ReactNode } from 'react';
import { executar, type Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import * as C from '../../motor/__tests__/cenarios';
import { comAvo, duasCasas, jovem71 } from '../../motor/__tests__/vida71_jovemAjuda';
import { festival71 } from '../../motor/v71/jovem71';
import { convidar71 } from '../../motor/sistemas/fora71';
import { filaAgora64 } from '../v64/fila64';
import { resolverDestino, type Aba } from '../navegacao';
import { cargasAssentadas } from '../util/sobDemanda';
import { Estudos } from '../jogo/Estudos';
import { ondeEstaAgora71 } from '../jogo/RetratoDaVida';
import { FilhoFora71, Intercambio71 } from '../v71/Intercambio71';
import { Jovem71 } from '../v71/Jovem71';

let atual: Vida;
function Palco({ v0, tela }: { v0: Vida; tela: (v: Vida, agir: (a: Acao) => boolean) => ReactNode }) {
  const [v, setV] = useState(v0); atual = v;
  return <>{tela(v, a => { const r = executar(v, a); setV(r.vida); return r.vida !== v; })}</>;
}
const abrir = (v0: Vida, tela: (v: Vida, agir: (a: Acao) => boolean) => ReactNode) => render(<Palco v0={v0} tela={tela} />);
const toca = (rx: RegExp | string) => fireEvent.click(screen.getByRole('button', { name: rx }));
const primeira = () => fireEvent.click(document.querySelector<HTMLButtonElement>('.lugar74, .opcoes68 button, .dec68 button:not([aria-expanded])')!);
beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe('VIDA 71 · a adolescência na tela', () => {
  it('começa, responde, usa a tarde e vê a turma e a hora', () => {
    abrir(comAvo(jovem71(14, { semente: 210 })), (v, agir) => <Jovem71 vida={v} agir={agir} />);
    toca('Chegar perto');
    expect(screen.getByText('Este ano')).toBeTruthy();
    toca('Passar a tarde com uma pessoa'); fireEvent.click(screen.getByText('Com quem?').closest('section')!.querySelector<HTMLButtonElement>('.opcoes68 button')!);
    expect(atual.jovem71!.hoje!.tarde).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: 'A turma' })); expect(screen.getByRole('group', { name: /A turma, mais perto/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: 'A confiança' })); expect(screen.getByText(/Em casa até|Sem sair/)).toBeTruthy();
  });
  it('o festival: inscreve, troca quem toca o quê e chega ao palco', () => {
    let k = 0; const v = jovem71(16, { semente: 220 }); while (!v.educacao.basica && k++ < 9) Object.assign(v, jovem71(16, { semente: 220 + k * 5 }));
    abrir(v, (w, agir) => <Jovem71 vida={w} agir={agir} />);
    toca('Chegar perto'); toca(/Entrar com a turma/);
    const lugares = document.querySelectorAll<HTMLButtonElement>('.palco71 button'); expect(lugares).toHaveLength(4);
    fireEvent.click(lugares[1]); fireEvent.click(document.querySelector<HTMLButtonElement>('.escolhe71 button[aria-pressed="false"]')!);
    toca('Entregar a inscrição');
    expect(festival71(atual)!.banda!.p).toHaveLength(4); expect(new Set(festival71(atual)!.banda!.p).size).toBe(4);
    expect(screen.getByText(/Faltam 7 semanas/)).toBeTruthy();
  });
  it('em duas casas, a tarde com o pai fala do pai, e não de alguém da turma', () => {
    const v = duasCasas(jovem71(14, { semente: 211 }));
    for (const x of Object.values(v.vinculos)) if (!['mae', 'pai'].includes(x.parentesco ?? '')) x.convivio = x.convivio.filter(c => c !== 'casa');
    abrir(v, (w, agir) => <Jovem71 vida={w} agir={agir} />); toca('Chegar perto');
    expect(screen.getByRole('button', { name: /Passar a tarde com o seu pai/ }).textContent).toContain('Você se aproxima do seu pai');
  });
});
describe('VIDA 71 · o intercâmbio na tela', () => {
  it('escolhe, faz a mala, embarca e joga o ano inteiro', () => {
    const v = jovem71(16, { semente: 230 }); convidar71(v, 'escola'); v.intercambio71!.convite!.sim = ['bolsa'];
    abrir(v, (w, agir) => <Intercambio71 vida={w} agir={agir} />);
    toca(/^Verona/); toca(/Uma bolsa inteira/);
    const mala = [...document.querySelectorAll<HTMLButtonElement>('fieldset[aria-label="A mala"] button')]; expect(mala.length).toBeGreaterThanOrEqual(3);
    mala.slice(0, 3).forEach((_, i) => fireEvent.click(document.querySelectorAll<HTMLButtonElement>('fieldset[aria-label="A mala"] button')[i]));
    toca(/Embarcar para Verona/);
    expect(ondeEstaAgora71(atual)).toMatch(/^Verona, Itália · na casa de .+, em intercâmbio$/); expect(atual.intercambio71!.atual!.dest).toBe('verona'); expect(document.querySelectorAll('.borrao71').length).toBeGreaterThan(0);
    const cobertas = document.querySelectorAll('.borrao71').length; toca(/falar de novo/); expect(document.querySelectorAll('.borrao71').length).toBeLessThan(cobertas);
    for (let i = 0; i < 20 && !atual.intercambio71!.atual!.pronto; i++) primeira();
    expect(screen.getByText('O ano acabou')).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: 'O diário' })); expect(document.querySelectorAll('.diario71 li')).toHaveLength(5);
  });
  it('em Formação e no Hoje: o convite aparece, com endereço que existe', async () => {
    const v = jovem71(16, { semente: 231 }); convidar71(v, 'escola');
    const itens = filaAgora64(v).filter(x => x.id === 'convite71'); expect(itens).toHaveLength(1);
    const d = itens[0].destino; expect(d.tipo).toBe('ir'); if (d.tipo === 'ir') expect(resolverDestino(d.aba as Aba)).toMatchObject({ area: 'caminhos', parte: 'agora' });
    await act(async () => { abrir(v, (w, agir) => <Estudos vida={w} agir={agir} parte="agora" />); await cargasAssentadas(); });
    expect(await screen.findByText('Um ano fora')).toBeTruthy();
  });
  it('o filho: o folheto, o país, quem paga e a notícia', () => {
    const v = C.adulto(43, { semente: 240 }); const { p } = C.comFilho(v, 16); v.financas.conta = 90_000_000;
    abrir(v, (w, agir) => <FilhoFora71 vida={w} agir={agir} p={w.pessoas[p.id]} />);
    toca('Pôr o folheto na mesa'); toca(/^Iwata/); toca(/Pagar tudo/);
    expect(atual.intercambio71!.filho!.dest).toBe('iwata'); expect(screen.getByText('Chegou notícia')).toBeTruthy();
    fireEvent.click(document.querySelector<HTMLButtonElement>('.opcoes68 button, .dec68__opcoes button')!); expect(atual.intercambio71!.filho!.contatos[0].feito).toBeTruthy();
  });
});
