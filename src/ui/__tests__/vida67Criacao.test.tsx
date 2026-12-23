// @vitest-environment jsdom
/** VIDA 67 · nascer em partes; e as abas: dois níveis nunca com a mesma cara, ícone em todas as seções. */
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { precarregar } from '../App';
import { Criacao } from '../telas/Criacao';
import type { ReactNode } from 'react';
import type { ControleVida } from '../useVida';
import { Abas67 } from '../v67/Abas67';
import { Partes67 } from '../v67/Partes67';
import { nomeDoIcone67 } from '../v67/icones67';
import { DIVISOES_CAMINHOS, PARTES_DA_DIVISAO, SECOES_TEMPO, SECOES_VIDA } from '../navegacao';

beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const nada = () => undefined;
const abrir = () => { const nascidos: Record<string, unknown>[] = []; render(<Criacao c={{ setTela: nada, nascer: (o: Record<string, unknown>) => { nascidos.push(o); } } as unknown as ControleVida} />); return nascidos; };

describe('VIDA 67 · nascer em partes', () => {
  it('uma parte por vez, com "Nascer" sempre à mão; próxima e anterior andam na ordem', () => {
    abrir();
    const partes = within(screen.getByRole('tablist', { name: 'Partes do nascimento' })).getAllByRole('tab').map(x => x.textContent);
    expect(partes).toEqual(['Você', 'Onde e quando', 'Família', 'Aparência', 'Corpo', 'Atributos']);
    for (const p of partes.slice(1)) {
      expect(screen.getByRole('button', { name: 'Nascer' })).toBeTruthy();
      fireEvent.click(screen.getByRole('button', { name: `Próxima parte: ${p}` }));
      expect(screen.getByRole('tab', { name: p!, selected: true })).toBeTruthy();
    }
    expect(screen.queryByRole('button', { name: /Próxima parte/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Parte anterior: Corpo' }));
    expect(screen.getByRole('tab', { name: 'Corpo', selected: true })).toBeTruthy();
  });

  it('o que se escolheu numa parte continua valendo nas outras, aparece na ficha e é com o que se nasce', () => {
    const nascidos = abrir();
    fireEvent.change(screen.getByRole('textbox', { name: 'Nome' }), { target: { value: 'Rosa' } });
    fireEvent.change(screen.getByRole('textbox', { name: 'Sobrenome' }), { target: { value: 'Melo' } });
    fireEvent.click(screen.getByRole('tab', { name: 'Família' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Rica' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Atributos' }));
    const ficha = screen.getByRole('complementary', { name: 'Quem vai nascer' });
    expect(ficha.textContent).toMatch(/Rosa Melo/);
    expect(ficha.textContent).toMatch(/rica/);
    fireEvent.click(screen.getByRole('tab', { name: 'Você' }));
    expect((screen.getByRole('textbox', { name: 'Nome' }) as HTMLInputElement).value).toBe('Rosa');
    fireEvent.click(screen.getByRole('button', { name: 'Nascer' }));
    expect(nascidos[0]).toMatchObject({ nome: 'Rosa', sobrenome: 'Melo', classe: 'alta' });
  });

  it('Enter num campo não faz nascer', () => {
    const nascidos = abrir();
    fireEvent.submit(document.querySelector('.criacao__form')!);
    expect(nascidos).toHaveLength(0);
  });
});

describe('VIDA 67 · as abas', () => {
  it('uma aba dentro de outra desce de nível sozinha', () => {
    const itens = [{ id: 'a', rotulo: 'Resumo' }, { id: 'b', rotulo: 'Imóveis' }];
    render(<Partes67 chave="t" rotulo="Fora" padrao="a" partes={[{ id: 'a', rotulo: 'Resumo', ver: () => <Abas67 rotulo="Dentro" itens={itens} atual="a" aoMudar={nada} /> }, { id: 'b', rotulo: 'Imóveis', ver: () => null }]} />);
    expect(screen.getByRole('navigation', { name: 'Fora' }).className).toMatch(/abas67--n2/);
    expect(screen.getByRole('navigation', { name: 'Dentro' }).className).toMatch(/abas67--n3/);
  });
  it('no fim da parte, a anterior e a próxima pelo nome (e só nas partes de verdade, não nas de dentro)', () => {
    const p = (id: string, rotulo: string, ver = () => <p>tela {id}</p>) => ({ id, rotulo, ver: ver as () => ReactNode });
    render(<Partes67 chave="s" rotulo="Fora" padrao="b" partes={[p('a', 'Resumo'), p('b', 'Imóveis', () => <Partes67 chave="d" rotulo="Dentro" padrao="x" partes={[p('x', 'Um'), p('y', 'Dois')]} />), p('c', 'Garagem')]} />);
    expect(screen.getAllByRole('button', { name: /^(Parte anterior|Próxima parte)/ }).map(x => x.getAttribute('aria-label'))).toEqual(['Parte anterior: Resumo', 'Próxima parte: Garagem']);
    fireEvent.click(screen.getByRole('button', { name: 'Próxima parte: Garagem' }));
    expect(screen.getByText('tela c')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /^Próxima parte/ })).toBeNull();
  });
  it('toda seção e parte das áreas tem ícone', () => {
    const nomes = [...SECOES_TEMPO, ...SECOES_VIDA, ...DIVISOES_CAMINHOS, ...PARTES_DA_DIVISAO.estudos, ...PARTES_DA_DIVISAO.trabalho].map(x => x.rotulo);
    expect(nomes.filter(n => !nomeDoIcone67(n))).toEqual([]);
  });
});
