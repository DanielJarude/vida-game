/**
 * VIDA 58 · lote A: o texto que lê o contexto. O apelido da torcida combina com a posição; a contagem de netos e
 * bisnetos é uma só; o transporte de uma viagem nunca custa zero.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto, comFilho } from './cenarios';
import { transacao } from '../nucleo';
import type { Posicao, Vida } from '../tipos';
import { apelidoDeTeste58 } from '../v42/esporte/torcida42';
import { netosEmPalavras58, netosQueFicaram58, retrospectiva } from '../sistemas/retrospectiva';
import { destinosDaVida57, meios57 } from '../v57/viagem/viagem57';
import { ocupacaoDaCrianca58, processarDescendentes } from '../sistemas/filhos';
import { criarRng } from '../rng';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;

describe('VIDA 58 · o apelido da torcida', () => {
  const naPosicao = (pos: Posicao | undefined, genero: 'masculino' | 'feminino' = 'masculino') => com(adulto(24, { semente: 5811 }), x => {
    x.eu.genero = genero;
    (x.caminhos as unknown as { esporte: unknown }).esporte = pos ? { posicao: pos } : {};
  });
  const todos = (v: Vida) => new Set(Array.from({ length: 200 }, (_, k) => apelidoDeTeste58(v, k)));

  it('quem ataca não vira Muralha, Paredão nem Xerife', () => {
    for (const pos of ['atacante', 'ponta', 'meia', 'lateral'] as Posicao[]) {
      const nomes = [...todos(naPosicao(pos))];
      expect(nomes.some(a => /Muralha|Pared|Xerife/.test(a)), pos).toBe(false);
      expect(nomes.length).toBeGreaterThan(8);
    }
    expect([...todos(naPosicao('atacante', 'feminino'))].some(a => /Muralha|Pared|Xerife/.test(a))).toBe(false);
  });

  it('quem defende pode ser Muralha, e não vira Matador', () => {
    for (const pos of ['goleiro', 'zagueiro', 'volante'] as Posicao[]) {
      const nomes = [...todos(naPosicao(pos))];
      expect(nomes.some(a => /Muralha|Pared|Xerife/.test(a)), pos).toBe(true);
      expect(nomes.some(a => /Matador|Foguete/.test(a)), pos).toBe(false);
    }
  });

  it('sem posição (fora do futebol), a lista inteira vale', () => {
    const nomes = [...todos(naPosicao(undefined))];
    expect(nomes.some(a => /Muralha/.test(a))).toBe(true);
    expect(nomes.some(a => /Matador/.test(a))).toBe(true);
  });
});

describe('VIDA 58 · os netos que ficaram, numa contagem só', () => {
  it('neto e bisneto contam à parte, com o gênero, e só quem está vivo', () => {
    const v = com(adulto(80, { semente: 5812 }), x => {
      for (const id of Object.keys(x.vinculos)) if (['filho', 'neto', 'bisneto'].includes(x.vinculos[id].parentesco ?? '')) delete x.vinculos[id];
      comFilho(x, 50, { casa: false, genero: 'feminino' });
      const neta = comFilho(x, 25, { casa: false, genero: 'feminino' }); x.vinculos[neta.p.id].parentesco = 'neto';
      const bis = comFilho(x, 2, { casa: false, genero: 'masculino' }); x.vinculos[bis.p.id].parentesco = 'bisneto';
      const morto = comFilho(x, 20, { casa: false }); x.vinculos[morto.p.id].parentesco = 'neto'; morto.p.vivo = false; morto.p.tMorte = x.t - 12;
    });
    const q = netosQueFicaram58(v);
    expect(q.netos).toHaveLength(1);
    expect(q.bisnetos).toHaveLength(1);
    expect(netosEmPalavras58(v)).toBe('uma neta e um bisneto');
    // A retrospectiva usa a mesma frase (antes: "2 netas", somando o bisneto).
    const frase = retrospectiva(com(v, x => { x.morte = { t: x.t, causa: 'causas naturais' } as never; })).find(t => /^Deixou /.test(t));
    if (frase) { expect(frase).toContain('uma neta e um bisneto'); expect(frase).not.toMatch(/2 net/); }
  });

  it('sem netos, a frase é vazia', () => {
    const v = com(adulto(40, { semente: 5813 }), x => { for (const id of Object.keys(x.vinculos)) if (['neto', 'bisneto'].includes(x.vinculos[id].parentesco ?? '')) delete x.vinculos[id]; });
    expect(netosEmPalavras58(v)).toBe('');
  });
});

describe('VIDA 58 · o transporte da viagem', () => {
  it('nenhum meio de nenhum destino custa zero (antes, o ônibus de uma viagem curta saía a R$ 0)', () => {
    const v = adulto(30, { semente: 5814 });
    let vistos = 0;
    for (const d of destinosDaVida57(v)) for (const m of meios57(v, d)) { expect(m.transporte, `${d.id} · ${m.meio}`).toBeGreaterThan(0); vistos++; }
    expect(vistos).toBeGreaterThan(100);
  });
});

describe('VIDA 58 · a escola do filho, num marco só', () => {
  it('pré-escola dos 4 aos 5, estudante dos 6 aos 17; quem largou não consta como estudante', () => {
    expect(ocupacaoDaCrianca58(3, false)).toBeUndefined();
    expect(ocupacaoDaCrianca58(4, false)).toBe('na pré-escola');
    expect(ocupacaoDaCrianca58(5, false)).toBe('na pré-escola');
    expect(ocupacaoDaCrianca58(6, false)).toBe('estudante');
    expect(ocupacaoDaCrianca58(17, false)).toBe('estudante');
    expect(ocupacaoDaCrianca58(17, true, 'estudante')).toBeUndefined();
    expect(ocupacaoDaCrianca58(17, true, 'atendente')).toBe('atendente');
  });

  it('o filho de 4 anos passa um ano e continua na pré-escola; aos 6, vira estudante', () => {
    const v = com(adulto(35, { semente: 5815 }), x => { comFilho(x, 4, { casa: true }); });
    const id = Object.values(v.vinculos).filter(x => x.parentesco === 'filho').map(x => x.pessoaId).find(p => v.pessoas[p].ocupacao === 'na pré-escola')!;
    expect(id).toBeTruthy();
    const depois = com(v, x => { processarDescendentes(x, criarRng(3)); });
    expect(depois.pessoas[id].ocupacao).toBe('na pré-escola');
    const aos6 = com(v, x => { x.pessoas[id].tNasc -= 24; processarDescendentes(x, criarRng(3)); });
    expect(aos6.pessoas[id].ocupacao).toBe('estudante');
  });
});
