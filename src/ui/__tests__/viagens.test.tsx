// @vitest-environment jsdom
/**
 * VIDA 73 · uma lista só de viagens, na forma das lojas: cada lugar uma vez, com os motivos dentro da página; confirmar
 * executa a mesma ação do motor de antes, com o mesmo preço. (Antes eram três catálogos, e Paris aparecia em três.)
 */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { executar, type Acao } from '../../motor/acoes';
import { lugaresParaIr73 } from '../../motor/v73/viagens73';
import { destinosDaVida57 } from '../../motor/v57/viagem/viagem57';
import { catalogoViagens14, custoDaViagem14, destinos14 } from '../../motor/v14/viagens/viagens14';
import { ParaOndeIr73 } from '../v73/ParaOndeIr73';
import { VidaConcreta } from '../jogo/VidaConcreta';
import type { Vida } from '../../motor/tipos';

beforeAll(async () => { await precarregar(); });
beforeEach(() => { localStorage.clear(); sessionStorage.clear(); window.scrollTo = () => {}; });
afterEach(cleanup);
const aos = (anos: number, ano = 2024, conta = 500000): Vida => transacao(adulto(Math.max(18, anos), { semente: 741, municipioId: 'campinas-sp' }), x => { x.id = `viagens73-${anos}-${ano}`; x.t = ano * 12; x.eu.tNasc = x.t - anos * 12; x.financas.conta = conta; }).vida;
const buscar = (c: HTMLElement, texto: string) => fireEvent.change(c.querySelector('input[type="search"], .loja69 input')!, { target: { value: texto } });

describe('VIDA 73 · para onde ir', () => {
  it('nenhum lugar repetido, e nada dos três catálogos se perdeu', () => {
    const v = aos(34); v.trabalho.atual ??= { ocupacaoId: 'vendedor', empregador: 'a loja', contrato: 'clt', salario: 4000, tInicio: v.t - 24, desempenho: 60, municipioId: 'campinas-sp', carga: 'integral' } as never; // VIDA 77: viagem a trabalho pede trabalho
    const ls = lugaresParaIr73(v);
    expect(new Set(ls.map(l => l.id)).size).toBe(ls.length);
    expect(new Set(ls.map(l => l.nome)).size).toBe(ls.length);
    expect(ls.filter(l => /Paris/.test(l.nome))).toHaveLength(1);
    expect(ls.find(l => l.id === 'eu_paris')!.programas.map(p => p.motivo)).toEqual(['ferias', 'trabalho', 'luxo']);
    for (const d of destinosDaVida57(v)) expect(ls.some(l => l.id === d.id), d.id).toBe(true);
    for (const d of catalogoViagens14(v).flatMap(g => g.destinos)) expect(ls.some(l => l.programas.some(p => p.via === 'v14' && p.destino === d.id)), d.id).toBe(true);
    expect(ls.some(l => l.nome === 'Buenos Aires')).toBe(true);
  });
  it('a aba mostra uma lista só, com regiões; a busca acha o lugar e a página tem os motivos', () => {
    const v = aos(34);
    const { container } = render(<ParaOndeIr73 vida={v} agir={() => true} />);
    expect(container.textContent).toContain('Europa');
    expect(container.textContent).toContain('Brasil · litoral');
    buscar(container, 'paris');
    fireEvent.click(container.querySelector('[data-destino73="eu_paris"] button, button[data-destino73="eu_paris"]')!);
    expect(screen.getByRole('radio', { name: 'Férias' })).toBeTruthy();
    fireEvent.click(screen.getByRole('radio', { name: /^Luxo/ }));
    const preco = custoDaViagem14(v, destinos14(v).find(d => d.id === 'lux_paris')!, 4, 'so');
    expect(container.querySelector('.viagens73__dias')!.textContent).toContain('4 dias');
    const r = executar(v, { tipo: 'viagem14', destino: 'lux_paris', dias: 4, com: 'so' } as Acao);
    expect(v.financas.conta - r.vida.financas.conta).toBe(preco);
  });
  it('em Viagens, os catálogos antigos não aparecem mais', () => {
    const { container } = render(<VidaConcreta vida={aos(34)} agir={() => true} secao="viagens" irSecao={() => {}} irPara={() => {}} abrirPessoa={() => {}} />);
    expect(container.textContent).not.toContain('Uma viagem para fora do país');
    expect(container.textContent).not.toContain('Mais viagens');
  });
  it('sem idade, diz o que falta em vez de sumir; na pandemia, o lugar fechado diz o motivo e quando reabre', () => {
    const a = render(<ParaOndeIr73 vida={aos(16)} agir={() => true} />);
    expect(a.container.querySelector('[data-viagens73="porta"]')!.textContent).toMatch(/18 anos/);
    cleanup();
    const { container } = render(<ParaOndeIr73 vida={aos(34, 2020)} agir={() => true} />);
    buscar(container, 'paris');
    const c = container.querySelector('[data-destino73="eu_paris"]')!;
    expect(c.getAttribute('data-fechado73')).toBe('1');
    expect(c.textContent).toMatch(/Reabre em 2021/);
  });
});
