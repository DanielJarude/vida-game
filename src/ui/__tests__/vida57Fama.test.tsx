// @vitest-environment jsdom
/** VIDA 57 · fases 9 e 10 na tela: "Quero jogar em..." e o nome com os contratos. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { clubesDoPais } from '../../motor/dados/clubes';
import { divisaoDoClube } from '../../motor/sistemas/ligas';
import { viradaDosContratos57 } from '../../motor/v57/fama/contratos57';
import { nomeEmPalavras57 } from '../../motor/v57/fama/nome57';
import { CUSTO_DO_PEDIDO57, faltaEmPalavras57 } from '../../motor/v57/esporte/alvo57';
import { Alvo57, listaDoAlvo57 } from '../v57/Alvo57';
import { Nome57, cenaDoNome57 } from '../v57/Nome57';
import type { CarreiraEsportiva, Vida } from '../../motor/tipos';

const agir = () => true;
beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const BASE = adulto(26, { semente: 63, genero: 'masculino', municipioId: 'sao-paulo-sp' });
function jogador(id: string, valor: number, reputacao = 45, nivel: 1 | 2 | 3 | 4 = 3): Vida {
  return transacao(BASE, x => {
    x.id = id; x.t = 2024 * 12 + 3; x.eu.tNasc = x.t - 26 * 12; x.financas.conta = 3000000; x.financas.negativado = false; x.momento = null;
    const clube = (clubesDoPais('BR').find(c => divisaoDoClube(x, c.nome, 'BR') === nivel && c.cidade !== 'sao-paulo-sp') ?? clubesDoPais('BR')[0]);
    x.notoriedade = { valor, pico: valor, fonte: 'esporte', t: x.t, origens: { esporte: valor } };
    x.caminhos.esporte = { modalidade: 'futebol', fase: 'profissional', clube: clube.nome, nivel, tInicio: x.t - 72, tFase: x.t - 60, lesoes: 0, municipioId: clube.cidade, reputacao, espaco: 'titular', contratoAte: x.t + 18, posicao: 'meia', temporadas: [2022, 2023].map(ano => ({ ano, clube: clube.nome, nivel, nota: 6.6, partidas: 30, titular: 28, gols: 5, assistencias: 3 })) } as unknown as CarreiraEsportiva;
    x.trabalho.atual = { ocupacaoId: 'jogador_futebol', empregador: clube.nome, contrato: 'clt', salario: 20000, tInicio: x.t - 60, desempenho: 70, municipioId: clube.cidade, carga: 'integral' } as Vida['trabalho']['atual'];
    x.contratos57 = undefined; x.alvo57 = undefined;
  }).vida;
}

describe('VIDA 57 · "Quero jogar em..." na tela', () => {
  it('fechada, mostra só o botão; aberta, diz o custo e lista os clubes por divisão com o interesse de cada um', () => {
    const v = jogador('u57:alvo', 40);
    const { container, getByText } = render(<Alvo57 vida={v} agir={agir} />);
    expect(container.querySelector('[data-alvo57="fechada"]')).toBeTruthy();
    expect(container.querySelectorAll('[data-clube57]').length).toBe(0);
    fireEvent.click(getByText('Escolher um clube e pedir para ir'));
    expect(container.textContent).toContain(CUSTO_DO_PEDIDO57);
    const l = listaDoAlvo57(v);
    const brasil = l.grupos.filter(g => g.pais === 'BR');
    expect(container.querySelectorAll('[data-clube57]').length).toBe(brasil.reduce((s, g) => s + g.clubes.length, 0));
    expect(container.querySelectorAll('[data-divisao57]').length).toBe(brasil.length);
    for (const li of container.querySelectorAll('[data-clube57]')) expect(li.textContent).toMatch(/Interesse (alto|médio|baixo)|Sem interesse hoje/);
  });
  it('o clube aberto diz o que falta em número antes do pedido', () => {
    const v = jogador('u57:alvo2', 40);
    const { container, getByText } = render(<Alvo57 vida={v} agir={agir} />);
    fireEvent.click(getByText('Escolher um clube e pedir para ir'));
    const grande = listaDoAlvo57(v).grupos.filter(g => g.pais === 'BR').flatMap(g => g.clubes).find(c => c.porte === 'grande' && c.resposta.grau === 'agora_nao')!;
    const li = container.querySelector(`[data-clube57="BR:${grande.clube}"]`)!;
    expect(li.getAttribute('data-grau57')).toBe('agora_nao');
    fireEvent.click(li.querySelector('button')!);
    for (const m of grande.resposta.motivos) expect(li.textContent).toContain(faltaEmPalavras57(m));
    expect(li.textContent).toMatch(/Hoje a resposta seria "agora não"\. O que falta:/);
    expect(li.textContent).toContain(`Pedir para jogar em ${grande.clube}`);
  });
  it('sem clube, a porta diz o caminho em vez de sumir', () => {
    const v = transacao(jogador('u57:alvo3', 40), x => { x.trabalho.atual = undefined; }).vida;
    const { container } = render(<Alvo57 vida={v} agir={agir} />);
    expect(container.querySelector('[data-alvo57="porta"]')!.textContent).toMatch(/Sem clube, quem procura é o empresário/);
  });
});

describe('VIDA 57 · o nome e os contratos na tela', () => {
  it('o mapa acende até a camada de hoje, e a tela diz o que falta para a próxima', () => {
    const v = jogador('u57:nome', 40);
    expect(cenaDoNome57(v)).toMatchObject({ camada: 'cidade', acesas: ['bairro', 'cidade'], marcas: [] });
    const { container } = render(<Nome57 vida={v} agir={agir} />);
    expect(container.querySelector('[data-camada57]')!.textContent).toContain(nomeEmPalavras57(v));
    expect([...container.querySelectorAll('[data-aceso57="1"]')].map(c => c.getAttribute('data-anel57')).sort()).toEqual(['bairro', 'cidade']);
    expect(container.querySelector('[data-proxima57="pais"]')!.textContent).toMatch(/Reconhecimento: 40 de 50/);
    expect(container.querySelector('[data-sem57]')).toBeTruthy();
  });
  it('quem ninguém conhece lê o número que falta, sem botão de entrevista', () => {
    const v = jogador('u57:anon', 6);
    const { container } = render(<Nome57 vida={v} agir={agir} />);
    expect(container.querySelector('[data-nome57="ninguem"]')).toBeTruthy();
    expect(container.textContent).toMatch(/Reconhecimento: 6 de 10/);
    expect(container.textContent).not.toMatch(/Dar uma entrevista/);
    expect(container.querySelector('[data-sem57]')!.textContent).toMatch(/reconhecimento: 6 de 28/);
  });
  it('com contrato: a marca na camisa, o que falta entregar, o aviso e a manchete só no ano', () => {
    let v = transacao(jogador('u57:contrato', 78, 80, 4), x => { viradaDosContratos57(x); }).vida;
    const cena = cenaDoNome57(v);
    expect(cena.marcas.length).toBeGreaterThanOrEqual(1);
    const r = render(<Nome57 vida={v} agir={agir} />);
    expect([...r.container.querySelectorAll('[data-marca57]')].map(t => t.textContent)).toEqual(cena.marcas.slice(0, 4));
    expect(r.container.querySelectorAll('[data-contrato57]').length).toBe(cena.marcas.length);
    expect(r.container.querySelector('[data-contrato57]')!.textContent).toMatch(/Pede por ano: .*Falta neste ano: .*Bônus por título, Copa ou medalha: R\$/);
    expect(r.container.querySelector('[data-aviso57="1"]')).toBeNull();
    expect(r.container.querySelector('[data-manchete57]')).toBeNull();
    cleanup();
    // Um ano sem entregar: o aviso aparece no contrato.
    v = transacao(v, x => { x.t += 12; viradaDosContratos57(x); }).vida;
    const r2 = render(<Nome57 vida={v} agir={agir} />);
    expect(r2.container.querySelectorAll('[data-aviso57="1"]').length).toBe(cenaDoNome57(v).avisos.length);
    expect(cenaDoNome57(v).avisos.length).toBeGreaterThanOrEqual(1);
    expect(r2.container.textContent).toMatch(/Aviso no contrato: um ano sem entregar/);
    cleanup();
    // A condenação: a manchete na banca, no ano; no seguinte, some.
    v = transacao(v, x => { x.t += 12; const j = (x.justica ??= { antecedentes: [] } as never) as { antecedentes: unknown[] }; (j.antecedentes ??= []).push({ t: x.t - 1, categoria: 'patrimonial', desfecho: 'alternativa' }); for (const c of x.contratos57!.contratos) { c.feito = { ...c.pede }; c.avisos = 0; c.meses = 60; } viradaDosContratos57(x); }).vida;
    expect(cenaDoNome57(v).manchete).toBe('Marcas abandonam o nome depois da condenação');
    const r3 = render(<Nome57 vida={v} agir={agir} />);
    expect(r3.container.querySelector('[data-manchete57]')!.textContent).toContain('Marcas abandonam o nome depois da condenação');
    expect(r3.container.querySelectorAll('[data-contrato57]').length).toBe(0);
    const depois = transacao(v, x => { x.t += 12; viradaDosContratos57(x); }).vida;
    expect(anoDe(depois.t)).toBe(anoDe(v.t) + 1);
    expect(cenaDoNome57(depois).manchete).toBeUndefined();
  });
});
