// @vitest-environment jsdom
/** VIDA 57 · fase 18 na tela: a vida aberta pelo link (só para ler), o link na tela final, o desafio na tela inicial. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { codificarVida57, decodificarVida57, type VidaLida57 as Lida } from '../../motor/v57/link/codigo57';
import { desafioDaSemana57, type Desafio57 as D } from '../../motor/v57/link/desafio57';
import { vidaParaLer57 } from '../../motor/v57/link/resumo57';
import { PortaDoLink57, VidaLida57, cenaDaVidaLida57 } from '../v57/VidaLida57';
import { Compartilhar57 } from '../v57/Compartilhar57';
import { Desafio57 } from '../v57/Desafio57';


afterEach(() => { cleanup(); history.replaceState(null, '', '/'); });
const EXEMPLO: Lida = { v: 1, nome: 'Conceição Araújo', nasc: 1950, morte: 2030, idade: 80, causa: 'de velhice, dormindo', natal: 'Juazeiro do Norte, CE', fim: 'São Paulo, SP', deixou: 412000, filhos: 3,
  trajetorias: [['Professora', '1972–2005', 'Trinta e três anos de sala de aula.']], fita: [[1950, 'Nasceu em Juazeiro do Norte.'], [1990, 'Virou diretora da escola.'], [2030, 'Morreu aos 80 anos.']] };

describe('VIDA 57 · a vida aberta pelo link', () => {
  it('mostra o mesmo que foi mandado, com a fita desenhada na proporção dos anos', () => {
    expect(cenaDaVidaLida57(EXEMPLO)).toEqual({ anos: 80, pontos: [{ ano: 1950, x: 0 }, { ano: 1990, x: 50 }, { ano: 2030, x: 100 }], marcas: [] });
    const { container } = render(<VidaLida57 vida={EXEMPLO} fechar={() => undefined} />);
    expect(container.querySelector('h1')!.textContent).toBe('Conceição Araújo');
    expect(container.querySelector('.lida57__datas')!.textContent).toBe('1950 — 2030');
    expect(container.textContent).toContain('Nasceu em Juazeiro do Norte, CE. Morreu aos 80 anos, de velhice, dormindo, em São Paulo, SP.');
    expect([...container.querySelectorAll('.lida57__numeros strong')].map(x => x.textContent)).toEqual(['80 anos', 'R$ 412.000', '3']);
    expect([...container.querySelectorAll('[data-ponto57]')].map(c => c.getAttribute('cx'))).toEqual(['10', '160', '310']);
    expect([...container.querySelectorAll('.lida57__lista li')].map(li => li.textContent)).toEqual(['1950Nasceu em Juazeiro do Norte.', '1990Virou diretora da escola.', '2030Morreu aos 80 anos.']);
    expect(container.querySelector('.lida57__trajetorias li')!.textContent).toBe('Professora 1972–2005Trinta e três anos de sala de aula.');
    expect(container.querySelectorAll('[data-marca57]').length).toBe(0);
    // Nada para clicar além de sair: é só leitura.
    expect([...container.querySelectorAll('button')].map(b => b.textContent)).toEqual(['Jogar a minha vida']);
  });

  it('a vida do modo dev, a rápida e a do desafio vão marcadas; texto de fora aparece como texto', () => {
    const marcada: Lida = { ...EXEMPLO, nome: '<img src=x onerror=alert(1)>', dev: 1, rapida: 1, desafio: { semana: '2026-S51', objetivo: 'oitenta', ok: 1 } };
    const { container } = render(<VidaLida57 vida={marcada} fechar={() => undefined} />);
    expect([...container.querySelectorAll('[data-marca57]')].map(li => li.getAttribute('data-marca57'))).toEqual(['dev', 'rapida', 'desafio']);
    expect(container.querySelector('[data-marca57="desafio"]')!.textContent).toBe('Desafio da semana 2026-S51: Chegue aos 80 anos. Cumprido.');
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('h1')!.textContent).toBe('<img src=x onerror=alert(1)>');
  });

  it('com o link no endereço, a vida abre no lugar do jogo (que nem é montado); "Jogar a minha vida" limpa o endereço e abre o jogo', async () => {
    // O jogo aqui é um marcador: o que se confere é a porta (o jogo de verdade busca dezenas de pacotes; os testes dele são outros).
    const jogo = <p data-jogo57="1">o jogo</p>;
    history.replaceState(null, '', `/#vida=${codificarVida57(EXEMPLO)}`);
    const { container } = render(<PortaDoLink57>{jogo}</PortaDoLink57>);
    expect(container.querySelector('[data-lida57]')).not.toBeNull();
    expect(container.querySelector('h1')!.textContent).toBe('Conceição Araújo');
    expect(container.querySelector('[data-jogo57]')).toBeNull();
    fireEvent.click(container.querySelector('.lida57__pe button')!);
    await waitFor(() => expect(container.querySelector('[data-lida57]')).toBeNull());
    expect(container.querySelector('[data-jogo57]')).not.toBeNull();
    expect(location.hash).toBe('');
    cleanup();
    // Um endereço estragado, ou sem vida, não abre vida nenhuma: é o jogo de sempre.
    for (const h of ['/#vida=isto-nao-abre', '/#outra=coisa', '/']) {
      history.replaceState(null, '', h);
      const r = render(<PortaDoLink57>{jogo}</PortaDoLink57>);
      expect(r.container.querySelector('[data-lida57]')).toBeNull();
      expect(r.container.querySelector('[data-jogo57]')).not.toBeNull();
      cleanup();
    }
  });
});

describe('VIDA 57 · o link na tela final e o desafio na inicial', () => {
  it('a tela final dá o endereço desta vida, e ele abre a mesma vida', () => {
    const v = transacao(adulto(70, { semente: 6071 }), x => { x.morte = { t: x.t, causa: 'do coração' } as never; x.desafio57 = { semana: '2026-S51', objetivo: 'casa' }; }).vida;
    const { container } = render(<Compartilhar57 vida={v} />);
    const url = (container.querySelector('.comp57__url') as HTMLInputElement).value;
    expect(url).toContain('#vida=');
    expect(Number(container.querySelector('[data-link57]')!.getAttribute('data-link57'))).toBe(url.length);
    expect(url.length).toBeLessThan(3700);
    const aberta = decodificarVida57(url.split('#vida=')[1])!;
    expect(aberta.nome).toBe(vidaParaLer57(v).nome);
    expect(aberta.idade).toBe(70);
    expect(aberta.causa).toBe('do coração');
    expect(aberta.desafio).toMatchObject({ semana: '2026-S51', objetivo: 'casa' });
    expect(container.querySelector('[data-desafio57]')!.textContent).toMatch(/^Desafio da semana 2026-S51: Morra com casa própria\. (Cumprido|Não cumprido)\.$/);
    expect(container.textContent).toContain('Nada vai para servidor nenhum.');
  });

  it('o desafio da tela inicial é o da semana da data, igual para todos, e o botão manda a largada inteira', () => {
    const hoje = new Date(Date.UTC(2026, 11, 18));
    const esperado = desafioDaSemana57('2026-S51');
    const pedidos: D[] = [];
    const { container } = render(<Desafio57 hoje={hoje} nascer={d => pedidos.push(d)} substitui="Rita" />);
    const s = container.querySelector('.des57')!;
    expect(s.getAttribute('data-semana57')).toBe('2026-S51');
    expect(s.getAttribute('data-objetivo57')).toBe(esperado.objetivo);
    expect(s.textContent).toContain(`${esperado.nome} ${esperado.sobrenome}`);
    expect(s.textContent).toContain(`em ${esperado.ano}`);
    expect(s.textContent).toContain('Nascer no desafio substitui a vida de Rita neste espaço.');
    fireEvent.click(s.querySelector('button')!);
    expect(pedidos).toEqual([esperado]);
    cleanup();
    // Outro aparelho, outro dia da mesma semana: o mesmo desafio.
    const outro = render(<Desafio57 hoje={new Date(Date.UTC(2026, 11, 14, 3))} nascer={() => undefined} />);
    expect(outro.container.querySelector('.des57')!.getAttribute('data-objetivo57')).toBe(esperado.objetivo);
    expect(outro.container.textContent).not.toContain('substitui');
  });
});
