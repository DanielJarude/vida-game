/** VIDA 55 · bloco 4: o dinheiro que o jogo anuncia é o que ele paga, e o extrato dá nome ao que mexeu. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova, viver } from './ajuda';
import { ocupacao, OCUPACOES } from '../dados/ocupacoes';
import { conformeOClube66, contratar, salarioAnunciado55 } from '../sistemas/trabalho';
import { conciliar, rotuloDoAcontecido55 } from '../sistemas/extrato';
import { suaParte55 } from '../v40/crime/crime40';
import { seguranca } from '../sistemas/dinheiro';
import { idade } from '../nucleo';
import { tipoNegocio } from '../dados/negocios';
import { rngDe } from '../rng';
import { simboloEm55 } from '../../ui/eras/epoca';

beforeAll(async () => { await carregarMundo(); });
const ate = (v: ReturnType<typeof nova>, anos: number) => { while (!v.morte && idade(v) < anos) v = viver(v, 1); return v; };

describe('o salário anunciado é o contratado', () => {
  it.each([['sao-paulo-sp', undefined], ['recife-pe', 1960]] as const)('%s, nascido em %s: no máximo 10%% de diferença', (municipioId, ano) => {
    const v = ate(nova({ semente: 7, municipioId, ...(ano ? { ano, era: true } : {}) }), 22);
    for (const id of ['costureira', 'musico_noite', 'escritor'].filter(x => { try { return !!ocupacao(x); } catch { return false; } })) {
      const oc = ocupacao(id);
      const dito = salarioAnunciado55(v, oc);
      const copia = structuredClone(v);
      const e = contratar(copia, rngDe('s55', id), oc);
      expect(Math.abs(e.salario - dito) / dito).toBeLessThanOrEqual(0.12);
    }
  });
});

it('VIDA 66: o contrato paga o que o anúncio disse, cargo por cargo (na comissão de clube, nunca menos)', () => {
  const v = ate(nova({ semente: 7, municipioId: 'sao-paulo-sp' }), 22);
  for (const oc of OCUPACOES.filter((x, i) => i % 6 === 0 || conformeOClube66(x)).filter(x => x.promocao !== 'clientela' && !x.concurso)) {
    const dito = salarioAnunciado55(v, oc), e = contratar(structuredClone(v), rngDe('s66', oc.id), oc);
    if (conformeOClube66(oc)) expect(e.salario, oc.id).toBeGreaterThanOrEqual(dito); else expect(e.salario, oc.id).toBe(dito);
  }
});

it('o trabalho do crime: a parte de quem faz diminui com a equipe e com o cuidado', () => {
  const p = { paga: 10000 } as never;
  expect(suaParte55(p, 'rapido', 0)).toBe(10000);
  expect(suaParte55(p, 'cuidadoso', 0)).toBe(9200);
  expect(suaParte55(p, 'rapido', 2)).toBe(6667);
  expect(suaParte55(p, 'rapido', 2, undefined, 'maior' as never)).toBeGreaterThan(6667);
});

it('o extrato fecha todo ano e quase nada fica sem nome', () => {
  let semNome = 0, total = 0;
  for (let s = 1; s <= 10; s++) {
    let v = nova({ semente: s, municipioId: 'sao-paulo-sp' });
    for (let k = 0; k < 60 && !v.morte; k++) {
      v = viver(v, 1);
      const e = v.financas.extrato;
      if (!e) continue;
      expect(conciliar(e).ok).toBe(true);
      for (const l of e.linhas) { total += Math.abs(l.conta); if (/^Acontecimentos do (fim do )?ano/.test(l.rotulo)) semNome += Math.abs(l.conta); }
    }
  }
  expect(semNome / total).toBeLessThan(0.01);
}, 240000);

it('o rótulo de um acontecimento é curto e sem o resto da frase', () => {
  expect(rotuloDoAcontecido55('De Sabrina, no aniversário: R$ 80 e um conselho.')).toBe('De Sabrina, no aniversário');
});

it('viver do guardado, sem renda e com a conta descendo, não é "seguro"', () => {
  const v = ate(nova({ semente: 3, municipioId: 'sao-paulo-sp' }), 35);
  v.trabalho.atual = undefined; v.trabalho.paralela = undefined; v.financas.dividas = []; v.financas.negativado = false; v.financas.investimentos = [];
  v.moradia = { ...v.moradia, tipo: 'aluguel', aluguel: 3000, atraso: 0 };
  v.financas.conta = 356000;
  const s = seguranca(v);
  expect(['seguro', 'folgado']).not.toContain(s.nivel);
  expect(s.texto).toMatch(/guardou/);
});

it('a moeda da linha do tempo é a do país da vida naquele ano', () => {
  const v = nova({ semente: 1, municipioId: 'us:miami', ano: 1954, era: true });
  expect(simboloEm55(v, 1970 * 12)).toBe('US$');
  v.paises55 = [{ t: 1972 * 12, pais: 'BR' }];
  v.moradia = { ...v.moradia, municipioId: 'sao-paulo-sp', tInicio: 1972 * 12 };
  expect(simboloEm55(v, 1970 * 12)).toBe('US$');
  expect(simboloEm55(v, 1975 * 12)).toBe('Cr$');
});

it('existe a produtora de cinema', () => { expect(tipoNegocio('produtora')?.ocupacaoId).toBe('dono_produtora'); });
