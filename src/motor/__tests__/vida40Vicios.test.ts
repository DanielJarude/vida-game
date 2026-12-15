/** VIDA 40 · item 1 — bebida e cigarro respeitam a idade: criança não pode; adolescente só escondido, com risco; adulto livre. */
import '../sistemas/extrasCarregar38';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { idadeLegalVicio40 } from '../sistemas/vicios38';

const p = (op: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op });
const beber = p({ o: 'vicio', substancia: 'alcool', acao: 'usar' });
const fumar = p({ o: 'vicio', substancia: 'cigarro', acao: 'usar' });

describe('idade para beber e fumar (VIDA 40)', () => {
  it('criança de 8 anos não pode beber nem fumar (some da tela)', () => {
    const v = adulto(8, { semente: 3 });
    v.financas.conta = 1000;
    expect(disponibilidade(v, beber).grau).toBe('impossivel');
    expect(disponibilidade(v, fumar).grau).toBe('impossivel');
  });

  it('aos 15, é escondido: irregular, com o motivo da idade legal', () => {
    const v = adulto(15, { semente: 3 });
    v.financas.conta = 1000;
    const d = disponibilidade(v, beber);
    expect(d.grau).toBe('irregular');
    expect(d.motivo).toContain(String(idadeLegalVicio40(v, 'alcool')));
  });

  it('adolescente se prende mais rápido e o hábito acompanha o nível', () => {
    let v = adulto(16, { semente: 4 });
    v.financas.conta = 5000;
    for (let i = 0; i < 2; i++) v = executar(v, fumar).vida;
    expect(v.fatos['vicio:cigarro']).toBe(22);
    expect(v.corpo.habitos.fuma).toBe(true);
  });

  it('adulto continua livre', () => {
    const v = adulto(30, { semente: 2 });
    v.financas.conta = 1000; // (VIDA 54: a vida-base chega aos 30 sem dinheiro; o teste é da idade.)
    expect(disponibilidade(v, beber).grau).toBe('permitido');
  });

  it('quem já tem o hábito pode parar em qualquer idade, e parar de vez limpa o hábito', () => {
    let v = adulto(15, { semente: 5 });
    v.fatos['vicio:alcool'] = 10;
    v.corpo.habitos.bebe = 'social';
    expect(disponibilidade(v, p({ o: 'vicio', substancia: 'alcool', acao: 'parar' })).grau).toBe('permitido');
    v = executar(v, p({ o: 'vicio', substancia: 'alcool', acao: 'parar' })).vida;
    expect(v.fatos['vicio:alcool']).toBe(0);
    expect(v.corpo.habitos.bebe).toBe('nao');
  });
});
