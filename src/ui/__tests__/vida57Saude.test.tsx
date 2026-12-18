// @vitest-environment jsdom
/** VIDA 57 · fase 11 na tela: o histórico de saúde (a ficha, o que está em curso, o plano, a sequela desenhada, o caso). */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { escrever, transacao } from '../../motor/nucleo';
import type { Acao } from '../../motor/acoes';
import type { Condicao, Vida } from '../../motor/tipos';
import { viradaDaSaude57 } from '../../motor/v57/saude/prontuario57';
import { Prontuario57, cenaDoProntuario57 } from '../v57/Prontuario57';

beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const BASE = adulto(44, { semente: 5780 });
const cond = (v: Vida, id: string, nome: string, o: Partial<Condicao> = {}): Condicao => ({ id, nome, tInicio: v.t - 24, cronica: true, gravidade: 2, tratando: false, diagnosticada: true, tDiagnostico: v.t - 12, ...o });
const vida = (fn: (x: Vida) => void) => transacao(BASE, x => { x.biografia = x.biografia.filter(e => e.tema !== 'saude'); x.corpo.condicoes = []; x.processos = []; x.financas.planoDeSaude = false; x.saude57 = undefined; x.financas.conta = 50000; fn(x); }).vida;

describe('VIDA 57 · o histórico de saúde na tela', () => {
  it('sem nada registrado, sem condição e sem plano, o painel não aparece', () => {
    const v = vida(() => {});
    const { container } = render(<Prontuario57 vida={v} agir={() => true} />);
    expect(container.querySelector('.pront57')).toBeNull();
  });

  it('a ficha traz data, idade e tipo; o tratamento mostra a etapa; o plano diz o preço de hoje e o da próxima faixa', () => {
    const v = vida(x => {
      x.financas.planoDeSaude = true;
      x.corpo.condicoes = [cond(x, 'cancer', 'câncer', { gravidade: 3, tratando: true, tTratamento: x.t - 8 })];
      escrever(x, { texto: 'Um check-up mostrou a pressão no limite.', relevancia: 'cotidiano', tema: 'saude', t: x.t - 30 });
      escrever(x, { texto: 'Os sinais não passaram e vieram os exames: câncer.', relevancia: 'marco', tema: 'saude', t: x.t - 12 });
    });
    const { container, getByText } = render(<Prontuario57 vida={v} agir={() => true} />);
    expect(cenaDoProntuario57(v)).toMatchObject({ marcas: [], registros: 2, emCurso: ['cancer:tratando'] });
    const linhas = [...container.querySelectorAll('.pront57__ficha li')];
    expect(linhas.length).toBe(2);
    expect(linhas[0].textContent).toMatch(/\d{4} · 43 anos/);
    expect(linhas[0].textContent).toMatch(/câncer/);
    expect(linhas[1].getAttribute('data-tipo57')).toBe('exame');
    expect(container.querySelector('[data-estado57="tratando"]')!.textContent).toMatch(/Quimioterapia \(etapa 2 de 4\), há 8 meses/);
    expect(container.querySelectorAll('.pront57__etapas i[data-feita57="1"]').length).toBe(2);
    expect(getByText(/por mês\. Aos 49 anos sobe para R\$/)).toBeTruthy();
    expect(container.querySelector('svg')!.getAttribute('aria-label')).toBe('O corpo, sem sequela');
    expect(container.querySelectorAll('.pront57__marca').length).toBe(0);
  });

  it('a sequela fica marcada no corpo desenhado e diz o que fechou; a carência aparece com os meses', () => {
    const v = transacao(vida(x => {
      x.fatos['sequela_lesao'] = x.t;
      x.saude57 = { lesao: { parte: 'o ligamento do joelho rompido', gravidade: 3, t: x.t - 20 }, planoDesde: x.t - 6, carencia: ['diabetes'] };
      x.financas.planoDeSaude = true;
      x.corpo.condicoes = [cond(x, 'diabetes', 'diabetes')];
    }), x => { viradaDaSaude57(x); }).vida;
    const { container } = render(<Prontuario57 vida={v} agir={() => true} />);
    expect(cenaDoProntuario57(v).marcas).toEqual(['articulacao']);
    expect(container.querySelector('.pront57')!.getAttribute('data-pront57')).toBe('articulacao');
    expect(container.querySelectorAll('.pront57__marca[data-marca57="articulacao"]').length).toBe(1);
    expect(container.querySelector('.pront57__sequela')!.textContent).toMatch(/Sequela de lesão \(o ligamento do joelho rompido, desde \d{4}\)\. Fecha o esporte de alto rendimento e o teste físico das carreiras de farda\./);
    expect(container.querySelector('[data-estado57="carencia"]')!.textContent).toMatch(/Em carência do plano: coberta em 18 meses/);
    expect(container.textContent).toMatch(/Em carência: diabetes\./);
  });

  it('o caso por decidir mostra as três saídas com o efeito antes, e o botão manda a escolha certa', () => {
    const v = vida(x => {
      x.financas.planoDeSaude = true;
      x.corpo.condicoes = [cond(x, 'diabetes', 'diabetes')];
      x.saude57 = { planoDesde: x.t - 60, caso: { id: 'negativa', cond: 'diabetes', t: x.t } };
    });
    const mandadas: Acao[] = [];
    const { container, getByText } = render(<Prontuario57 vida={v} agir={a => { mandadas.push(a); return true; }} />);
    expect(container.querySelector('[data-caso57="negativa"]')).toBeTruthy();
    expect(container.querySelectorAll('[data-caso57="negativa"] button').length).toBe(3);
    expect(container.querySelector('[data-caso57="negativa"]')!.textContent).toMatch(/Sete em dez casos assim terminam com o plano obrigado a cobrir/);
    expect(container.querySelector('[data-caso57="negativa"]')!.textContent).toMatch(/10 meses de espera sem tratamento/);
    fireEvent.click(getByText('Pagar do bolso'));
    expect(mandadas).toEqual([{ tipo: 'personalizar', op: { o: 'saude57', acao: 'caso', saida: 'pagar' } }]);
  });
});
