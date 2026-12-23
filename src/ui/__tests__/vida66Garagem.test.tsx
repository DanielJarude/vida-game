// @vitest-environment jsdom
/** VIDA 66: comprar um caminhão ou um ônibus só para ter, vê-lo na garagem, e as portas da agência e da estrada fora do meio das carreiras. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { beforeAll, describe, expect, it } from 'vitest';
import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { executar, disponibilidade, type Acao } from '../../motor/acoes';
import { podeTentar } from '../../motor/plausibilidade';
import { ocupacao } from '../../motor/dados/ocupacoes';
import { transacao } from '../../motor/nucleo';
import { criarRng, rngDe } from '../../motor/rng';
import { garantirFrente } from '../../motor/sistemas/frentes';
import { entrarNaBase, profissionalizar } from '../../motor/sistemas/esporte';
import { contratar } from '../../motor/sistemas/trabalho';
import { pesados57 } from '../../motor/v57/estrada/estrada57';
import { atletaEmAtividade66, viveDaEstrada66 } from '../../motor/v66/rumo66';
import { PESADOS57 } from '../../motor/dados57/pesados57';
import { amostraDoPesado66 } from '../ilustracao/pesados66';
import { amostraDaFachada } from '../ilustracao/lugares';
import { fachadaDoLugar } from '../jogo/Compras';
import { Lugar } from '../jogo/material/Lugares';
import { Patrimonio } from '../jogo/Patrimonio';
import { Trabalho } from '../jogo/Trabalho';
import type { Vida } from '../../motor/tipos';

const E = (o: Record<string, unknown>) => ({ tipo: 'personalizar', op: { o: 'estrada57', ...o } }) as unknown as Acao;
const rico = (v: Vida) => transacao(v, x => { x.financas.conta = 5000000; x.financas.negativado = false; }).vida;
const semNada = () => rico(transacao(adulto(30, { semente: 661, municipioId: 'campinas-sp' }), x => { x.trabalho.atual = undefined; x.trabalho.licencas = []; }).vida);
const atletaPro = (): Vida => transacao(adulto(24, { semente: 6601, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), x => {
  garantirFrente(x, 'futebol');
  Object.assign(x.caminhos.frentes.futebol!, { habilidade: 92, interesse: 95, meses: 140, auge: 100 });
  x.trabalho.atual = undefined; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
  entrarNaBase(x, 'futebol', x.moradia.municipioId, 'Flamengo');
  profissionalizar(x, criarRng(6601), 4);
}).vida;
const nada = () => undefined;
beforeAll(async () => { await precarregar(); });

describe('VIDA 66 · o caminhão e o ônibus só para ter', () => {
  it('a loja abre direto nos veículos, com desenho e preço, e vende a quem não tem nem carteira', async () => {
    let v = semNada();
    const agir = (a: Acao) => { const r = executar(v, a); v = r.vida; return true; };
    const { container, getAllByText } = render(<Lugar vida={v} agir={agir} qual="pesados" aoFechar={nada} trocar={nada} />);
    await waitFor(() => expect(container.ownerDocument.querySelector('[data-loja66]')).toBeTruthy());
    const doc = container.ownerDocument;
    expect(doc.querySelectorAll('.pesados66__tipo [data-pesado66]').length).toBe(8);
    expect(doc.body.textContent).toMatch(/Para ter na garagem ou para trabalhar/);
    fireEvent.click(doc.querySelector('.pesados66__tipo [data-pesado66="rodoviario"]')!.closest('button')!);
    expect(doc.querySelector('[data-escolhido66]')!.getAttribute('data-escolhido66')).toBe('rodoviario');
    act(() => { fireEvent.click(getAllByText(/Comprar à vista/)[0]); });
    expect(pesados57(v).map(p => p.modelo)).toEqual(['rodoviario']);
    expect(doc.body.textContent).toMatch(/já está na sua garagem/);
  });
  it('comprado, aparece na garagem com o desenho certo; vendido, some', async () => {
    let v = executar(semNada(), E({ acao: 'comprar', modelo: 'carreta', idade: 6 })).vida;
    const r = render(<Patrimonio vida={v} agir={() => true} abrir={nada} parte="garagem" />);
    await waitFor(() => expect(r.container.querySelector('[data-garagem66="1"] [data-pesado66="carreta"]')).toBeTruthy());
    expect(r.container.textContent).not.toMatch(/A garagem está vazia/);
    expect(r.container.querySelector('#patrimonio-aba-garagem')!.textContent).toMatch(/1/);
    v = executar(v, E({ acao: 'vender', id: pesados57(v)[0].id })).vida;
    r.rerender(<Patrimonio vida={v} agir={() => true} abrir={nada} parte="garagem" />);
    expect(r.container.querySelector('[data-garagem66]')).toBeNull();
    expect(r.container.textContent).toMatch(/A garagem está vazia/);
  });
  it('dá para ter mais de três', () => {
    let v = rico(semNada());
    for (const modelo of ['leve', 'toco', 'van', 'micro']) v = executar(rico(v), E({ acao: 'comprar', modelo, idade: 14 })).vida;
    expect(pesados57(v).length).toBe(4);
  });
  it('a loja tem a fachada dela, e cada tipo o seu desenho (o de antes de 1980 é outro)', () => {
    expect(fachadaDoLugar('pesados')).toBe('pesados');
    expect(JSON.stringify(amostraDaFachada('pesados'))).toMatch(/CAMINHÕES E ÔNIBUS/);
    expect(new Set(PESADOS57.map(m => JSON.stringify(amostraDoPesado66(m.id, '#b8352b').pecas))).size).toBe(PESADOS57.length);
    expect(amostraDoPesado66('toco', undefined, 1970)).not.toEqual(amostraDoPesado66('toco', undefined, 2010));
  });
});

describe('VIDA 66 · as portas fora do meio das carreiras', () => {
  const jogador = () => rico(transacao(atletaPro(), x => { if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh'); }).vida);
  // Os painéis carregam sob demanda: espera chegarem antes de dizer que algo NÃO aparece.
  const tela = async (v: Vida, parte: 'agora' | 'oportunidades') => {
    await Promise.all([import('../v57/Estrada57'), import('../v54/Empresario54')]);
    const { container } = render(<Trabalho vida={v} agir={() => true} irPara={nada} parte={parte} explorar="negocio" divisao />);
    await act(async () => { await new Promise(r => setTimeout(r, 60)); });
    return container;
  };
  it('o jogador não vê a agência nem a estrada, em lugar nenhum de Trabalho, nem com um caminhão na garagem', async () => {
    const v = executar(jogador(), E({ acao: 'comprar', modelo: 'toco', idade: 0 })).vida;
    expect(atletaEmAtividade66(v)).toBe(true);
    for (const parte of ['agora', 'oportunidades'] as const) {
      const c = (await tela(v, parte));
      expect(c.textContent).not.toMatch(/agência de atletas/);
      expect(c.querySelector('[data-estrada57]')).toBeNull();
    }
    expect(podeTentar(disponibilidade(v, { tipo: 'personalizar', op: { o: 'empresario54', acao: 'abrir' } } as unknown as Acao))).toBe(false);
  });
  it('quem tem outro emprego não vê a estrada em Agora, mas acha a porta em Negócio próprio', async () => {
    const v = transacao(semNada(), x => { x.trabalho.licencas.push('cnh'); contratar(x, rngDe('t66'), ocupacao('atendente'), 'curriculo'); }).vida;
    expect((await tela(v, 'agora')).querySelector('[data-estrada57]')).toBeNull();
    expect((await tela(v, 'oportunidades')).querySelector('[data-estrada57="porta"]')).toBeTruthy();
  });
  it('quem ficou sem emprego e tem o caminhão vê a estrada em Agora; quem parou de jogar acha a agência na procura', async () => {
    const v = executar(semNada(), E({ acao: 'comprar', modelo: 'toco', idade: 0 })).vida;
    expect(viveDaEstrada66(v)).toBe(true);
    expect((await tela(v, 'agora')).querySelector('[data-patio57]')).toBeTruthy();
    const ex = transacao(jogador(), x => { x.caminhos.esporte!.fase = 'encerrada'; x.trabalho.atual = undefined; }).vida;
    expect((await tela(ex, 'agora')).textContent).not.toMatch(/Abrir uma agência de atletas/);
    expect((await tela(ex, 'oportunidades')).textContent).toMatch(/Abrir uma agência de atletas/);
  });
});
