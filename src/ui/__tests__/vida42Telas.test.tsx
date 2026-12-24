// @vitest-environment jsdom
/** VIDA 42 · as telas: a temporada vivida do atleta (as abas, jogar o próximo, a torcida, a mesa) e a arte a fundo. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar40';
import '../../motor/sistemas/extrasCarregar41';
import '../../motor/sistemas/extrasCarregar42';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { Esporte42 } from '../v42/Esporte42';
import { Arte42 } from '../v42/Arte42';
import { adulto } from '../../motor/__tests__/cenarios';
import { executar, type Acao } from '../../motor/acoes';
import { carregarMundo } from '../../motor/mundo/carregar';
import { definirPaisCorrente } from '../../motor/mundo/moeda';
import { transacao } from '../../motor/nucleo';
import { criarRng } from '../../motor/rng';
import { entrarNaBase, profissionalizar } from '../../motor/sistemas/esporte';
import { garantirFrente } from '../../motor/sistemas/frentes';
import { contratar } from '../../motor/sistemas/trabalho';
import { ocupacao } from '../../motor/dados/ocupacoes';
import { clubesDoPais } from '../../motor/dados/clubes';
import type { Vida } from '../../motor/tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
afterEach(() => cleanup());

function jogador(): Vida {
  return transacao(adulto(22, { semente: 4241, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), x => {
    garantirFrente(x, 'futebol');
    Object.assign(x.caminhos.frentes.futebol!, { habilidade: 88, interesse: 95, meses: 140, auge: 100 });
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    entrarNaBase(x, 'futebol', x.moradia.municipioId, clubesDoPais('BR').find(c => c.nome === 'Flamengo')!.nome);
    profissionalizar(x, criarRng(4241), 4);
  }).vida;
}
function musica(): Vida {
  return transacao(adulto(30, { semente: 4242, genero: 'feminino', municipioId: 'sao-paulo-sp' }), x => {
    garantirFrente(x, 'musica');
    Object.assign(x.caminhos.frentes.musica!, { habilidade: 82, interesse: 95, meses: 120, auge: 90 });
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    contratar(x, criarRng(4242), ocupacao('musico_profissional'), 'convite');
    x.financas.conta = 500000;
  }).vida;
}
function palco(v: Vida, C: typeof Esporte42) {
  function Palco() { const [x, setX] = useState(v); return <C vida={x} agir={(a: Acao) => { const r = executar(x, a); setX(r.vida); return r.vida !== x; }} />; }
  render(<Palco />);
}

describe('VIDA 42 · as telas', () => {
  it('o atleta: joga o próximo marcante, e a linha do ano mostra a nota; torcida, vestiário, mesa, livro', () => {
    palco(jogador(), Esporte42);
    expect(screen.getByRole('heading', { name: /A temporada vivida/ })).toBeTruthy();
    // VIDA 50: os cinco jogos da liga e, quando há, a fase da copa (jogada uma a uma).
    expect(document.querySelectorAll('.jogos42__jogo').length).toBeGreaterThanOrEqual(5);
    const botao = document.querySelector('.jogos42__jogo--proximo .jogos42__escolhas button') as HTMLButtonElement;
    act(() => { fireEvent.click(botao); });
    expect(document.querySelectorAll('.jogos42__jogo--feito')).toHaveLength(1);
    fireEvent.click(screen.getByRole('tab', { name: /A torcida/ }));
    expect(screen.getByRole('img', { name: /Você e a torcida/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: /O vestiário/ }));
    expect(document.querySelectorAll('.grupo42__pessoa').length).toBeGreaterThanOrEqual(5);
    fireEvent.click(screen.getByRole('tab', { name: /A mesa/ }));
    const assunto = document.querySelector('.mesa42__assunto');
    expect(assunto).toBeTruthy();
    const antes = document.querySelectorAll('.mesa42__assunto').length;
    act(() => { fireEvent.click(assunto!.querySelector('.opcoes68 button')!); });
    expect(document.querySelectorAll('.mesa42__assunto').length).toBe(antes - 1);
    fireEvent.click(screen.getByRole('tab', { name: /A carreira/ }));
    expect(screen.getByText(/As regras da época/)).toBeTruthy();
  });

  it('a artista: a agenda, o projeto em etapas com o trilho, a banda', () => {
    palco(musica(), Arte42 as typeof Esporte42);
    expect(screen.getByRole('heading', { name: /A arte a fundo · música/ })).toBeTruthy();
    expect(document.querySelectorAll('.jogos42__jogo')).toHaveLength(5);
    fireEvent.click(screen.getByRole('tab', { name: /O projeto/ }));
    act(() => { fireEvent.click(screen.getByRole('button', { name: /Começar o álbum/ })); });
    expect(screen.getByRole('img', { name: /0 de 4 etapas/ })).toBeTruthy();
    act(() => { fireEvent.click(document.querySelector('.proj42 .jogos42__escolhas button') as HTMLButtonElement); });
    expect(screen.getByRole('img', { name: /1 de 4 etapas/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: /A banda/ }));
    expect(document.querySelectorAll('.grupo42__pessoa').length).toBeGreaterThanOrEqual(4);
  });
});
