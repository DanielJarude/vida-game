// @vitest-environment jsdom
/** VIDA 57 · fase 19 na tela: o modo rápido anda sozinho, para com o resumo de três linhas, deixa parar e sair; os botões moram na barra que fica sempre à vista. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { useCallback, useState } from 'react';
import { carregarMotor } from '../motor';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { passoRapido57 } from '../../motor/v57/rapido/rapido57';
import type { Vida } from '../../motor/tipos';
import { BarraRapida57, ResumoDoTrecho57, cenaDoTrecho57, useRapido57, type Parada57 } from '../v57/Rapido57';
import { Fim } from '../telas/Fim';

// Só o motor (a barra do modo rápido fala com ele); o resto do jogo não é buscado aqui.
beforeAll(async () => { await carregarMotor(); });
afterEach(cleanup);

/** A barra com um controle de mentira e o motor de verdade (a decisão que para é respondida pelo teste). */
let ultima: Vida;
function Banco({ inicio }: { inicio: Vida }) {
  const [vida, setVida] = useState(inicio);
  ultima = vida;
  const passo = useCallback((anos: number) => { const r = passoRapido57(vida, anos); if (r.vida !== vida) setVida(r.vida); return r; }, [vida]);
  const r = useRapido57({ vida, passoRapido57: passo });
  return <div className="avancar avancar--rapido57"><BarraRapida57 r={r} ocupado={!!vida.momento || !!vida.desfecho13} idade={0} /><button type="button" className="avancar__botao">Viver mais um ano</button></div>;
}

describe('VIDA 57 · o modo rápido na tela', () => {
  it('liga, anda sozinho e para com o resumo do trecho; "Sair" volta ao ritmo normal com a mesma vida', async () => {
    const v0 = adulto(30, { semente: 57301 });
    const { container } = render(<Banco inicio={v0} />);
    const barra = () => container.querySelector('[data-rapido57]')!;
    expect(barra().getAttribute('data-rapido57')).toBe('desligado');
    // Os botões do modo moram na barra de "Viver mais um ano" (a que fica sempre à vista).
    expect(barra().closest('.avancar')).not.toBeNull();
    expect(container.querySelector('.avancar .avancar__botao')).not.toBeNull();
    // VIDA 58 · item 25: o primeiro toque pergunta; "Agora não" desfaz sem andar; "Ligar" anda.
    fireEvent.click(barra().querySelector('button')!);
    expect(barra().getAttribute('data-rapido57')).toBe('confirmar');
    expect(barra().textContent).toContain('Ligar o modo rápido?');
    expect([...barra().querySelectorAll('button')].map(x => x.textContent)).toEqual(['Ligar', 'Agora não']);
    fireEvent.click([...barra().querySelectorAll('button')].find(x => x.textContent === 'Agora não')!);
    expect(barra().getAttribute('data-rapido57')).toBe('desligado');
    expect(ultima).toBe(v0);
    fireEvent.click(barra().querySelector('button')!);
    fireEvent.click([...barra().querySelectorAll('button')].find(x => x.textContent === 'Ligar')!);
    await waitFor(() => expect(barra().getAttribute('data-rapido57')).toBe('parado'), { timeout: 240000, interval: 50 });
    expect(ultima.t).toBeGreaterThan(v0.t);
    expect(ultima.rapido57!.anos).toBeGreaterThan(0);
    expect(ultima.rapido57!.paradas).toBe(1);
    // Parou numa decisão (a folha da decisão leva o resumo) ou numa parada livre (o resumo está na barra).
    if (ultima.momento) {
      expect(barra().textContent).toContain('Responda à decisão para seguir.');
      expect((barra().querySelector('.botao--principal') as HTMLButtonElement).disabled).toBe(true);
    } else {
      const resumo = barra().querySelector('.rapido57__resumo')!;
      expect(resumo.getAttribute('data-de57')).toBe('30');
      expect(Number(resumo.getAttribute('data-ate57'))).toBe(30 + ultima.rapido57!.anos);
      expect(resumo.querySelectorAll('.rapido57__linhas li').length).toBeLessThanOrEqual(3);
      expect(resumo.querySelectorAll('[data-ano57]').length).toBe(ultima.rapido57!.anos + 1);
      expect((barra().querySelector('.botao--principal') as HTMLButtonElement).disabled).toBe(false);
    }
    expect([...barra().querySelectorAll('button')].map(b => b.textContent)).toEqual(['Seguir no modo rápido', 'Sair do modo rápido']);
    const naParada = ultima;
    fireEvent.click([...barra().querySelectorAll('button')].find(b => b.textContent === 'Sair do modo rápido')!);
    expect(barra().getAttribute('data-rapido57')).toBe('desligado');
    expect(ultima).toBe(naParada);
  }, 300000);

  it('"Parar" no meio do caminho para na hora, sem perder a vida', async () => {
    const v0 = adulto(22, { semente: 57302 });
    const { container } = render(<Banco inicio={v0} />);
    const barra = () => container.querySelector('[data-rapido57]')!;
    fireEvent.click(barra().querySelector('button')!);
    fireEvent.click([...barra().querySelectorAll('button')].find(x => x.textContent === 'Ligar')!);
    expect(barra().getAttribute('data-rapido57')).toBe('andando');
    expect(barra().textContent).toContain('Andando sozinho');
    fireEvent.click(barra().querySelector('button')!);
    expect(barra().getAttribute('data-rapido57')).toBe('parado');
    const t = ultima.t;
    await new Promise(r => setTimeout(r, 300));
    expect(ultima.t).toBe(t);
  }, 120000);

  it('o resumo desenha o trecho (uma marca por ano) e diz por que parou; o texto é texto', () => {
    const p: Parada57 = { motivo: 'idade', de: 12, ate: 15, linhas: ['Passou de ano.', '<b>Mudou</b> de escola.', 'Fez um amigo.'], texto: 'Você fez 15 anos: uma boa hora de olhar a vida.' };
    expect(cenaDoTrecho57(p)).toEqual({ marcas: 3, de: 12, ate: 15 });
    const { container } = render(<ResumoDoTrecho57 parada={p} />);
    expect(container.querySelector('.rapido57__olho')!.textContent).toBe('Modo rápido · dos 12 aos 15 anos');
    expect([...container.querySelectorAll('[data-ano57]')].map(c => c.getAttribute('data-ano57'))).toEqual(['12', '13', '14', '15']);
    expect(container.querySelector('svg')!.getAttribute('aria-label')).toBe('3 anos andaram neste trecho');
    expect([...container.querySelectorAll('.rapido57__linhas li')].map(li => li.textContent)).toEqual(p.linhas);
    expect(container.querySelector('.rapido57__linhas b')).toBeNull();
    expect(container.querySelector('.rapido57__motivo')!.textContent).toBe(p.texto);
    cleanup();
    const vazio = render(<ResumoDoTrecho57 parada={{ ...p, de: 15, linhas: [] }} />);
    expect(vazio.container.querySelector('.rapido57__olho')!.textContent).toBe('Modo rápido · aos 15 anos');
    expect(vazio.container.textContent).toContain('Nada de novo entrou na sua história neste trecho.');
  });

  it('em tela estreita o resumo rola por dentro e os botões não saem da barra (a regra do estilo)', () => {
    const css = readFileSync('src/ui/v57/rapido57.css', 'utf8');
    expect(css).toMatch(/\.rapido57__resumo \{[^}]*max-height: 34vh;[^}]*overflow-y: auto;/);
    expect(css).toMatch(/\.rapido57__botao \{[^}]*min-height: 40px;/);
    expect(css).toMatch(/\.rapido57 \{[^}]*width: min\(420px, 100%\)/);
  });

  it('a tela final marca a vida como rápida', async () => {
    const morta = (rapida: boolean) => transacao(adulto(70, { semente: 57303 }), x => { x.morte = { t: x.t, causa: 'do coração', heranca: { liquido: 0, partes: [] } } as never; if (rapida) x.rapido57 = { anos: 41, paradas: 19 }; }).vida;
    const c = { recomecar: () => undefined, setTela: () => undefined, decidirHeranca: () => undefined, continuarComo: () => undefined, encerrar: () => undefined, avisar: () => undefined, estatisticas: null } as never;
    const sim = render(<Fim vida={morta(true)} c={c} />);
    expect(sim.container.querySelector('[data-rapida57]')!.textContent).toBe('Vida jogada no modo rápido: 41 anos andaram sozinhos, com 19 paradas para decidir.');
    // VIDA 70: o link mora dentro do Livro da vida, que chega sob demanda.
    await waitFor(() => expect(sim.container.querySelector('.livro70 .comp57')).toBeTruthy(), { timeout: 8000 });
    expect(sim.container.querySelector('.comp57')!.textContent).toContain('Vai marcada como vida do modo rápido.');
    cleanup();
    expect(render(<Fim vida={morta(false)} c={c} />).container.querySelector('[data-rapida57]')).toBeNull();
  });
});
