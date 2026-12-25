// @vitest-environment jsdom
/**
 * A tela do legado (sucessão): a morte mostra o que ficou, a partilha e a
 * escolha — encerrar ou continuar a família com quem o JOGADOR escolher.
 * A tela lê o mesmo motor: a partilha mostrada é a que será feita.
 */
import { beforeAll, afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { App, precarregar } from '../App';
import { ler, salvar } from '../../motor/save';
import { adulto, comFilho, comParceiro, reneEFrankie } from '../../motor/__tests__/cenarios';
import { calcularHeranca } from '../../motor/sistemas/partilha';
import { partilhar } from '../../motor/sistemas/sucessao';
import { dinheiro } from '../../motor/texto';
import type { Vida } from '../../motor/tipos';

beforeAll(async () => { await precarregar(); });
beforeEach(() => { localStorage.clear(); window.scrollTo = () => {}; window.confirm = () => true; });
afterEach(() => cleanup());

function morta(): { v: Vida; a: string; b: string } {
  const v = adulto(66, { semente: 11, genero: 'masculino' });
  // A família do cenário é a única descendência (a vida sorteada até os 66 pode ter tido filhos: saem da conta).
  // (E a descendência deles: o neto que a vida sorteada às vezes já deu apontaria para um filho que saiu.)
  const fora = new Set<string>(['eu']);
  for (let mudou = true; mudou;) { mudou = false; for (const p of Object.values(v.pessoas)) if (!fora.has(p.id) && p.genitores?.some(g => fora.has(g))) { fora.add(p.id); mudou = true; } }
  for (const id of fora) if (id !== 'eu') { delete v.pessoas[id]; delete v.vinculos[id]; }
  for (const [id, vin] of Object.entries(v.vinculos)) if (vin.parentesco === 'filho' || vin.parentesco === 'neto' || vin.parentesco === 'enteado') { delete v.vinculos[id]; delete v.pessoas[id]; }
  const { p: mae } = comParceiro(v, { idade: 63, estagio: 'casamento', anos: 35, genero: 'feminino' });
  const { p: a } = comFilho(v, 33, { outroId: mae.id, casa: false, genero: 'masculino' });
  const { p: b } = comFilho(v, 28, { outroId: mae.id, casa: false, genero: 'feminino' });
  a.renda = 3900; b.renda = 5200; a.ocupacao = 'professor'; b.ocupacao = 'arquiteta';
  v.financas.conta = 120000;
  // VIDA 12.9: a vida sorteada até os 66 pode terminar endividada (a economia cobra de verdade); o cenário é o da partilha.
  v.financas.dividas = []; v.financas.negativado = false;
  v.morte = { t: v.t, causa: 'infarto', heranca: calcularHeranca(v) };
  return { v, a: a.nome, b: b.nome };
}

function abrir(): void {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Voltar ao legado de/ }));
}

describe('tela do legado', () => {
  it('mostra o que ficou, a partilha do motor e os dois filhos — sem escolher por ninguém', () => {
    const { v, a, b } = morta();
    salvar(v);
    abrir();
    expect(screen.getByRole('heading', { name: 'O que ficou' })).toBeTruthy();
    const p = partilhar(v);
    expect(screen.getAllByText(dinheiro(p.heranca)).length).toBeGreaterThan(0);
    const lista = screen.getByRole('list', { name: 'Quem recebe' });
    expect(within(lista).getByText(a)).toBeTruthy();
    expect(screen.getByRole('button', { name: new RegExp(`${a}, `) })).toBeTruthy();
    expect(screen.getByRole('button', { name: new RegExp(`${b}, `) })).toBeTruthy();
    // Nada está escolhido até o jogador escolher.
    expect(screen.queryByRole('button', { name: /^Continuar como/ })).toBeNull();
    expect(screen.getByRole('button', { name: 'Encerrar esta história' })).toBeTruthy();
  });

  it('a vida morta fica salva: a decisão da partilha persiste no reload', () => {
    const { v, b } = morta();
    salvar(v);
    abrir();
    fireEvent.click(screen.getByText('Decidir o destino do patrimônio'));
    const grupo = screen.getByRole('group', { name: `Parte disponível para ${b}` });
    fireEvent.click(within(grupo).getByRole('button', { name: '100%' }));
    const r = ler();
    expect(r.tipo).toBe('ok');
    expect((r as { vida: Vida }).vida.morte!.decisoes!.disponivel![0].fracao).toBe(1);
  });

  it('continuar como a filha: o jogo segue com ela, e o álbum da família mostra quem veio antes', async () => {
    const { v, b } = morta();
    salvar(v);
    abrir();
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`${b}, `) }));
    fireEvent.click(screen.getByRole('button', { name: `Continuar como ${b}` }));
    const r = ler();
    expect(r.tipo).toBe('ok');
    const nova = (r as { vida: Vida }).vida;
    expect(nova.eu.nome).toBe(b);
    expect(nova.morte).toBeUndefined();
    // VIDA 70: "Quem veio antes" mora no Álbum da família, em Pessoas (antes, no fim de Eu).
    fireEvent.click(screen.getAllByRole('button', { name: 'Pessoas' })[0]);
    fireEvent.click(screen.getByRole('tab', { name: 'Álbum da família' }));
    fireEvent.click(await screen.findByRole('tab', { name: 'As vidas de antes' }));
    expect(screen.getByRole('heading', { name: 'Quem veio antes' })).toBeTruthy();
  });

  it('a saúde dela aparece na escolha (só o que tem nome) e vai junto: "Você" mostra os sinais do que não tem nome', () => {
    const { v, b } = morta();
    // A filha (não alguém com o mesmo nome na família).
    const filha = Object.values(v.pessoas).find(p => p.nome === b && p.genitores?.includes('eu'))!;
    filha.condicoes = [
      { id: 'hipertensao', tInicio: v.t - 60, gravidade: 1, diagnosticada: true, tDiagnostico: v.t - 48, tratando: true },
      { id: 'diabetes', tInicio: v.t - 6, gravidade: 2, diagnosticada: false, tratando: false }
    ];
    salvar(v);
    abrir();
    const botao = screen.getByRole('button', { name: new RegExp(`${b}, `) });
    expect(within(botao).getByText('Saúde: pressão alta (em tratamento).')).toBeTruthy();
    expect(within(botao).queryByText(/diabetes/)).toBeNull();
    fireEvent.click(botao);
    fireEvent.click(screen.getByRole('button', { name: `Continuar como ${b}` }));
    const nova = (ler() as { vida: Vida }).vida;
    expect(nova.corpo.condicoes.map(c => c.id).sort()).toEqual(['diabetes', 'hipertensao']);
    // O diabetes que ninguém nomeou continua sem nome: na tela "Você", são os sinais do corpo dela.
    fireEvent.click(screen.getAllByRole('button', { name: 'Eu' })[0]); // VIDA 31: Você virou Eu
    // VIDA 31: a área abre na página inicial; a seção abre pela aba (ou pelo Explorar).
    fireEvent.click(screen.getByRole('tab', { name: 'Resumo' }));
    expect(within(screen.getByRole('region', { name: 'Sinais do corpo' })).getByText(/muita sede/i)).toBeTruthy();
  });

  it('encerrar a história registra a partilha e oferece outra vida', () => {
    const { v } = morta();
    salvar(v);
    abrir();
    fireEvent.click(screen.getByRole('button', { name: 'Encerrar esta história' }));
    expect(screen.getByRole('button', { name: 'Viver outra vida' })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Continuar a família' })).toBeNull();
  });
});

describe('REWORK 12.05 · filha adotiva menor, sem adulto da família', () => {
  it('Frankie aparece escolhível, com a explicação da guarda; "Continuar como Frankie" segue a vida dela aos 15', () => {
    const { v } = reneEFrankie();
    salvar(v);
    abrir();
    const botao = screen.getByRole('button', { name: /Frankie, 15 · filha adotiva/ }) as HTMLButtonElement;
    expect(botao.disabled).toBe(false);
    expect(botao.textContent).toContain('a guarda, ela será decidida pela Justiça');
    expect(screen.queryByText(/quem decidiria seria a Justiça/)).toBeNull();
    // Encerrar continua possível para quem quiser.
    expect(screen.getByRole('button', { name: 'Encerrar esta história' })).toBeTruthy();
    fireEvent.click(botao);
    fireEvent.click(screen.getByRole('button', { name: 'Continuar como Frankie' }));
    const r = ler();
    expect(r.tipo).toBe('ok');
    const nova = (r as { vida: Vida }).vida;
    expect(nova.eu.nome).toBe('Frankie');
    expect(nova.morte).toBeUndefined();
    expect(Math.floor((nova.t - nova.eu.tNasc) / 12)).toBe(15);
    expect(nova.moradia.acolhimento).toBe(true);
  });
});
