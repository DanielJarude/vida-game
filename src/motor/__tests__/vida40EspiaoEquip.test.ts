/** VIDA 40 · itens 10 e 11 — o espião (a agência, as missões, a cobertura, o agente duplo) e os equipamentos (a lei do país). */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { criarRng } from '../rng';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { agencia40, anoDoEspiao40, type OpEspiao40 } from '../v40/espiao40';
import { equipamentosDisponiveis40, type OpEquip40 } from '../v40/equipamentos40';
import type { Vida } from '../tipos';

const E = (op: OpEspiao40): Acao => ({ tipo: 'personalizar', op });
const Q = (op: OpEquip40): Acao => ({ tipo: 'personalizar', op });
const espiao = (oc = 'agente_campo'): Vida => { const v = adulto(32, { semente: 9 }); contratar(v, criarRng(1), ocupacao(oc), 'concurso'); return v; };

describe('VIDA 40 · espião', () => {
  it('as ocupações existem na carreira de segurança e a agência tem o nome do país e da época', () => {
    expect(ocupacao('oficial_inteligencia').concurso).toBe(true);
    const v = espiao();
    v.t = 1975 * 12;
    if (v.moradia.municipioId.endsWith('-sp') || v.moradia.municipioId.endsWith('-rj')) expect(agencia40(v)).toMatch(/SNI/);
    v.t = 2010 * 12;
    expect(agencia40(v).length).toBeGreaterThan(5);
  });

  it('missões: uma de cada por ano; a operação no exterior é só para o chefe de estação', () => {
    let v = espiao('agente_campo');
    expect(disponibilidade(v, E({ o: 'espiao40', acao: 'missao', missao: 'exterior', cobertura: true })).grau).toBe('requisito');
    v = executar(v, E({ o: 'espiao40', acao: 'missao', missao: 'recrutar', cobertura: true })).vida;
    expect(v.espiao40!.missoes).toBe(1);
    expect(disponibilidade(v, E({ o: 'espiao40', acao: 'missao', missao: 'recrutar', cobertura: true })).grau).toBe('incompativel');
  });

  it('quem não é do serviço não tem missões', () => {
    const v = adulto(32, { semente: 9 });
    expect(disponibilidade(v, E({ o: 'espiao40', acao: 'missao', missao: 'analise', cobertura: true })).grau).toBe('requisito');
  });

  it('a proposta de outro país pode chegar; aceitar dá dinheiro por fora e marca o agente duplo', () => {
    let v = espiao('agente_campo');
    for (let k = 0; k < 40 && v.espiao40?.proposta === undefined; k++) { v = executar(v, E({ o: 'espiao40', acao: 'missao', missao: 'analise', cobertura: true })).vida; v.t += 12; anoDoEspiao40(v); }
    if (v.espiao40?.proposta === undefined) return;
    const conta = v.financas.conta;
    v = executar(v, E({ o: 'espiao40', acao: 'proposta', aceitar: true })).vida;
    expect(v.espiao40!.duplo).toBeDefined();
    expect(v.financas.conta).toBeGreaterThan(conta);
  });
});

describe('VIDA 40 · equipamentos', () => {
  it('fora do crime, só o legal; no crime, também o mercado ilegal', () => {
    const v = adulto(30, { semente: 4 });
    expect(equipamentosDisponiveis40(v, false)).not.toContain('arma_ilegal');
    expect(equipamentosDisponiveis40(v, true)).toContain('arma_ilegal');
  });

  it('no Brasil, a arma registrada é a partir dos 25; o ilegal pede contato do crime', () => {
    const v = adulto(22, { semente: 4, municipioId: 'sao-paulo-sp' }); v.financas.conta = 100000;
    expect(disponibilidade(v, Q({ o: 'equip40', acao: 'comprar', item: 'arma_registrada' })).grau).toBe('requisito');
    expect(disponibilidade(v, Q({ o: 'equip40', acao: 'comprar', item: 'arma_ilegal' })).grau).toBe('requisito');
    const w = adulto(30, { semente: 4, municipioId: 'sao-paulo-sp' }); w.financas.conta = 100000; w.justica = undefined;
    const n = executar(w, Q({ o: 'equip40', acao: 'comprar', item: 'cameras' })).vida;
    expect(n.equip40?.cameras).toBeDefined();
  });
});
