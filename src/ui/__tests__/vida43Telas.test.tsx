// @vitest-environment jsdom
/** VIDA 43 · as telas: o banco do técnico (o plano, o intervalo, o placar; o elenco, a mesa), a campanha e o ano da empresa. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar40';
import '../../motor/sistemas/extrasCarregar41';
import '../../motor/sistemas/extrasCarregar42';
import '../../motor/sistemas/extrasCarregar43';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState, type ComponentType } from 'react';
import { Tecnico43 } from '../v43/Tecnico43';
import { Campanha43 } from '../v43/Campanha43';
import { Empresa43 } from '../v43/Empresa43';
import { adulto } from '../../motor/__tests__/cenarios';
import { executar, type Acao } from '../../motor/acoes';
import { carregarMundo } from '../../motor/mundo/carregar';
import { definirPaisCorrente } from '../../motor/mundo/moeda';
import { transacao } from '../../motor/nucleo';
import { criarRng } from '../../motor/rng';
import { garantirFrente } from '../../motor/sistemas/frentes';
import { contratar } from '../../motor/sistemas/trabalho';
import { ocupacao } from '../../motor/dados/ocupacoes';
import { aceitarPropostaDeTecnico, passagemAtual, processarTecnico } from '../../motor/sistemas/tecnico';
import { entrarNaPolitica, proximaEleicao, registrarCandidatura } from '../../motor/sistemas/politica';
import { abrirNegocio } from '../../motor/sistemas/negocio';
import { garantirMesa43 } from '../../motor/v43/mesa43';
import { empresasAtivas43 } from '../../motor/v43/empresa/empresa43';
import '../../motor/v74/empresa/dados/comum';
import '../../motor/v74/empresa/dados/lanchonete';
import type { Vida } from '../../motor/tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
afterEach(() => cleanup());
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };

function tecnico(): Vida {
  return transacao(noAno(adulto(46, { semente: 4361, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), 2021), (x, r) => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined; x.caminhos.oportunidades = [];
    garantirFrente(x, 'futebol');
    x.trabalho.experiencia['treino'] = 48;
    contratar(x, r, ocupacao('tecnico_futebol'), 'oportunidade');
    processarTecnico(x, r);
    const pr = x.caminhos.tecnico?.proposta;
    if (!passagemAtual(x) && pr) aceitarPropostaDeTecnico(x, r, pr.id);
    Object.assign(passagemAtual(x)!, { clube: 'Flamengo', municipioId: 'rio-de-janeiro-rj', nivel: 4, pressao: 0, vestiario: 62, contratoAte: x.t + 120 });
    x.momento = null;
    garantirMesa43(x);
  }).vida;
}
function candidato(): Vida {
  return transacao(noAno(adulto(42, { semente: 4362, municipioId: 'recife-pe' }), 2019), x => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    const p = entrarNaPolitica(x, 'comunidade');
    p.partido = 'PSD'; p.tFiliacao = x.t - 60; p.apoio = 55; p.reputacao = 48; p.desgaste = 8; p.fase = 'filiado';
    const e = proximaEleicao(x.t, 'municipal');
    const i = x.t - x.eu.tNasc; x.t = e.t - 4; x.eu.tNasc = x.t - i;
    registrarCandidatura(x, 'vereador', e.t);
    x.momento = null;
  }).vida;
}
function dono(): Vida {
  return transacao(noAno(adulto(44, { semente: 4363, municipioId: 'belo-horizonte-mg' }), 2021), x => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    x.financas.conta += 300_000;
    abrirNegocio(x, criarRng(4363), 'lanchonete');
    x.momento = null;
  }).vida;
}
function palco(v: Vida, C: ComponentType<{ vida: Vida; agir: (a: Acao) => boolean; chave: string }>, chave = "") {
  function Palco() { const [x, setX] = useState(v); return <C vida={x} chave={chave} agir={(a: Acao) => { const r = executar(x, a); setX(r.vida); return r.vida !== x; }} />; }
  render(<Palco />);
}
const clicar = (sel: string) => act(() => { fireEvent.click(document.querySelector(sel) as HTMLElement); });

describe('VIDA 43 · as telas', () => {
  it('o técnico: o plano, depois o intervalo, e o placar aparece; elenco, torcida, mesa', () => {
    palco(tecnico(), Tecnico43);
    expect(screen.getByRole('heading', { name: /O banco · Flamengo/ })).toBeTruthy();
    expect(document.querySelectorAll('.jogos42__jogo')).toHaveLength(5);
    clicar('.jogos42__jogo--proximo .jogos42__escolhas button');
    clicar('.jogos42__jogo--proximo .jogos42__escolhas button');
    expect(document.querySelectorAll('.jogos42__jogo--feito')).toHaveLength(1);
    expect(document.querySelector('.placar43')).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: /O elenco/ }));
    expect(document.querySelectorAll('.grupo42__pessoa').length).toBeGreaterThanOrEqual(18);
    fireEvent.click(screen.getByRole('tab', { name: /A torcida/ }));
    fireEvent.click(screen.getByRole('tab', { name: /A mesa/ }));
    const antes = document.querySelectorAll('.mesa42__assunto').length;
    expect(antes).toBeGreaterThan(0);
    clicar('.mesa42__assunto .opcoes68 button');
    expect(document.querySelectorAll('.mesa42__assunto').length).toBe(antes - 1);
  });

  it('a campanha: a pesquisa, as cinco datas, e a próxima feita', () => {
    palco(candidato(), Campanha43);
    expect(screen.getByRole('heading', { name: /A campanha ·/ })).toBeTruthy();
    expect(screen.getByRole('img', { name: /A pesquisa/ })).toBeTruthy();
    expect(document.querySelectorAll('.jogos42__jogo')).toHaveLength(5);
    clicar('.jogos42__jogo--proximo .jogos42__escolhas button');
    expect(document.querySelectorAll('.jogos42__jogo--feito')).toHaveLength(1);
    fireEvent.click(screen.getByRole('tab', { name: /A equipe/ }));
    expect(document.querySelectorAll('.grupo42__pessoa').length).toBeGreaterThanOrEqual(3);
  });

  it('a empresa: responder hoje, mexer num lugar, e o tamanho', () => {
    const v = dono();
    palco(v, Empresa43, empresasAtivas43(v)[0].chave);
    const antes = document.querySelectorAll('.hoje74 .mesa42__assunto').length;
    expect(antes).toBeGreaterThan(0);
    clicar('.hoje74 .mesa42__assunto .opcoes68 button');
    expect(document.querySelectorAll('.feito74 li').length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('tab', { name: /Os lugares/ }));
    expect(document.querySelectorAll('.lugares74 button')).toHaveLength(5);
    expect(screen.getByText(/Uma por ano/)).toBeTruthy();
    clicar('.lista74 button:not([disabled])');
    expect(screen.queryByText(/Uma por ano/)).toBeNull();
    fireEvent.click(screen.getByRole('tab', { name: /A equipe/ }));
    fireEvent.click(screen.getByRole('tab', { name: /O tamanho/ }));
    expect(screen.getByText(/Microempreendedor individual/)).toBeTruthy();
  });
});
