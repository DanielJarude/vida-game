// @vitest-environment jsdom
/** VIDA 71 · o Trabalho dos sete ofícios em partes: o serviço primeiro, e nada do que havia na página antiga se perde. */
import { cleanup, configure, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar56';
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { adulto } from '../../motor/__tests__/cenarios';
import { emprego, limpa } from '../../motor/__tests__/palco71';
import { executar } from '../../motor/acoes';
import { criarRng } from '../../motor/rng';
import { abrirNegocio } from '../../motor/sistemas/negocio';
import { palcoDoOficio71 } from '../../motor/sistemas/portas71';
import type { Vida } from '../../motor/tipos';
import { precarregar } from '../App';
import { PaginaCaminhos } from '../jogo/CaminhosDaVida';

configure({ asyncUtilTimeout: 30000 }); // as telas chegam sob demanda
afterEach(cleanup);
beforeAll(async () => { await precarregar(); });
const de = (oc: string, semente = 22) => { const v = limpa(adulto(34, { semente })); v.trabalho.licencas.push('cnh', 'cnh_c', 'cnh_d', 'cnh_e'); emprego(v, oc); return limpa(v); };
const abre = (v: Vida) => render(<PaginaCaminhos vida={v} agir={() => true} irPara={() => {}} divisao="trabalho" parte="agora" irParte={() => {}} />).container;
const abas = (c: HTMLElement) => [...c.querySelectorAll('[id^="ofi7167-aba-"]')].map(x => x.id.slice(12));
const parte = (c: HTMLElement, id: string) => fireEvent.click(c.querySelector(`#ofi7167-aba-${id}`)!);

describe('VIDA 71 · o Trabalho dos ofícios em partes', () => {
  it.each(['mecanico', 'marceneiro', 'pedreiro', 'eletricista', 'encanador', 'motorista_caminhao', 'motorista_onibus'])('%s', async oc => {
    const v = de(oc), estrada = /^motorista/.test(oc); expect(palcoDoOficio71(v)).toBe(true);
    const c = abre(v); await waitFor(() => expect(abas(c)).toEqual(['servico', ...(estrada ? ['estrada'] : []), 'emprego', 'dia']));
    expect(screen.getByRole('button', { name: /Pegar o primeiro|Pegar a primeira|Começar a reparar|Visitar o primeiro|Visitar a primeira|Atender o primeiro/ })).toBeTruthy();
    if (estrada) { parte(c, 'estrada'); await waitFor(() => expect(c.querySelectorAll('[data-estrada57]')).toHaveLength(1)); if (oc === 'motorista_onibus') expect(c.querySelector('[data-linha59]')).toBeTruthy(); }
    parte(c, 'emprego'); await waitFor(() => expect(c.querySelector('.ficha-trabalho')).toBeTruthy()); expect(c.querySelector('[data-estrada57]')).toBeNull();
    parte(c, 'dia'); await waitFor(() => expect(c.textContent).toMatch(/O que dá para fazer agora/)); expect(c.querySelector('[data-estrada57]')).toBeNull(); expect(c.querySelector('.ficha-trabalho')).toBeNull();
  }, 300000);
  it('quem é do sindicato tem o sindicato numa parte; quem não é acha a porta em O emprego', async () => {
    let v = de('motorista_onibus'); let c = abre(v); await waitFor(() => expect(abas(c)).toContain('emprego'));
    parte(c, 'emprego'); await waitFor(() => expect(c.querySelector('details .sind56')).toBeTruthy()); cleanup();
    v = executar(v, { tipo: 'personalizar', op: { o: 'sindicato56', acao: 'filiar' } } as never).vida; expect(v.sind56).toBeTruthy(); v.momento = null;
    c = abre(v); await waitFor(() => expect(abas(c)).toEqual(['servico', 'estrada', 'sindicato', 'emprego', 'dia']));
    parte(c, 'sindicato'); await waitFor(() => expect(c.querySelectorAll('.sind56')).toHaveLength(1)); parte(c, 'emprego'); expect(c.querySelector('.sind56')).toBeNull();
  }, 300000);
  it('quem abriu a própria marcenaria: o negócio fica numa parte só', async () => {
    const v = de('marceneiro'); v.financas.conta = 400000; abrirNegocio(v, criarRng(4), 'marcenaria'); limpa(v);
    expect(v.trabalho.atual?.ocupacaoId).toBe('dono_marcenaria');
    const c = abre(v); await waitFor(() => expect(abas(c)).toEqual(['servico', 'negocio', 'contas', 'emprego', 'dia']));
    parte(c, 'contas'); const nome = v.caminhos.negocio!.nome; await waitFor(() => expect(c.textContent).toContain(`Dar outro nome a ${nome}`));
    parte(c, 'negocio'); await waitFor(() => expect(c.textContent).toMatch(/O ano da empresa/));
    parte(c, 'dia'); await waitFor(() => expect(c.textContent).toMatch(/O que dá para fazer agora/)); expect(c.textContent).not.toMatch(/O ano da empresa/); expect(c.textContent).not.toContain(`Dar outro nome a ${nome}`);
  }, 300000);
});
