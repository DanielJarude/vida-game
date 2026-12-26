// @vitest-environment jsdom
/** VIDA 71 · as telas de quem está longe: a Casa sem casa, os clubes, a política e a fama sem porta que não abre. */
import type React from 'react';
import { act, cleanup, render, waitFor } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { disponibilidade, executar, type Acao } from '../../motor/acoes';
import '../../motor/sistemas/extrasCarregar40';
import '../../motor/sistemas/extrasCarregar70';
import { entrarNaPolitica, PARTIDOS } from '../../motor/sistemas/politica';
import type { Vida } from '../../motor/tipos';
import { adulto } from '../../motor/__tests__/cenarios';
import { precarregar } from '../App';
import { VidaConcreta } from '../jogo/VidaConcreta';
import { VidaPublica } from '../jogo/DivisoesCaminhos';
import { Clubes67 } from '../v67/Clubes67';
import { Fama13 } from '../jogo/Fama13';

beforeAll(async () => { await precarregar(); }, 120000);
afterEach(cleanup);
const nada = () => true;
const pronto = async (el: React.ReactElement) => { await act(async () => { render(el); await new Promise(r => setTimeout(r, 600)); }); };
const texto = () => document.body.textContent ?? '';
const mortos = () => [...document.querySelectorAll<HTMLButtonElement>('button')].filter(b => b.disabled || b.getAttribute('aria-disabled') === 'true').map(b => b.textContent);
function viajante(casa = 'entregar'): Vida {
  let v = adulto(34, { semente: 6, municipioId: 'sao-paulo-sp' }); v.momento = null; delete v.fila; v.justica = undefined; v.caminhos.politica = undefined; v.torcida40 = undefined;
  v.moradia = { ...v.moradia, tipo: 'aluguel', modeloId: 'apto_2q', aluguel: 2400, imovelId: undefined }; v.financas.conta = 300_000; v.notoriedade = { valor: 80 } as never;
  const faz = (a: unknown) => { const d = disponibilidade(v, a as Acao); if (d.grau === 'permitido') v = { ...executar(v, a as Acao).vida, momento: null }; };
  faz({ tipo: 'personalizar', op: { o: 'torcida40', acao: 'entrar', clube: 'Corinthians' } }); { const p = entrarNaPolitica(v, 'comunidade', 1); p.fase = 'filiado'; p.partido = PARTIDOS[0]; p.tFiliacao = v.t - 36; p.apoio = 40; p.reputacao = 45; p.desgaste = 20; }
  v.viagem70 = { desde: v.t, passadas: [], vistos: [], atual: { rota: 'andes', etapa: 1, desde: v.t, casa, quem: [], gente: [], diario: [], imprevistos: [], caixa: 90_000, anos: 1 } } as never;
  return v;
}

describe('longe de casa', { timeout: 120000 }, () => {
  it('a Casa diz que não há casa, sem o imóvel antigo nem aluguel', async () => {
    await pronto(<VidaConcreta vida={viajante()} agir={nada} secao="casa" irSecao={() => {}} irPara={() => {}} abrirPessoa={() => {}} />);
    await waitFor(() => expect(document.querySelector('[data-sem-casa71]')).toBeTruthy(), { timeout: 60000 }); expect(texto()).toMatch(/sem casa até a volta/); expect(texto()).not.toMatch(/Mora de aluguel|Alugado ·|Quem mora com você/);
  });
  it('quem continuou pagando vê a casa que espera', async () => {
    await pronto(<VidaConcreta vida={viajante('manter')} agir={nada} secao="casa" irSecao={() => {}} irPara={() => {}} abrirPessoa={() => {}} />);
    expect(document.querySelector('[data-sem-casa71]')).toBeNull(); expect(texto()).toMatch(/Espera a sua volta/);
  });
  it('os clubes: o que é seu, e só a saída', async () => {
    const v = viajante(); expect(v.torcida40).toBeTruthy();
    await pronto(<Clubes67 vida={v} agir={nada} />); await waitFor(() => expect(texto()).toContain(v.torcida40!.nome), { timeout: 60000 }); expect(texto()).toMatch(/Sair da torcida/); expect(mortos()).toEqual([]);
  });
  it('a política e a fama: nenhum botão que não abre', async () => {
    const v = viajante();
    await pronto(<VidaPublica vida={v} agir={nada} irPara={() => {}} />); await waitFor(() => expect(document.querySelector('[data-de-longe71="politica"]')).toBeTruthy(), { timeout: 60000 }); expect(mortos()).toEqual([]); cleanup();
    await pronto(<Fama13 vida={v} agir={nada} />); expect(texto()).toMatch(/cabem num telefonema|Convites deste ano|O que fazer com o nome/); expect(texto()).not.toMatch(/Ir a um evento/); expect(texto()).not.toMatch(/isso espera a volta/);
  });
});
