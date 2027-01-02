/** VIDA 77 — os 12 países novos: o perfil fecha, as leis aparecem e uma vida cabe em cada um. */
import { describe, expect, it } from 'vitest';
import { criarVida } from '../criacao';
import { cidadesDoPais } from '../dados/lugares';
import { clubesDoPais } from '../dados/clubes';
import { sobrenomeNoGenero } from '../dados/nomes';
import { regrasDoPais } from '../dados/sucessao';
import { DISTRIBUICAO14 } from '../dados14/crencas/crencas';
import { LEIS_DO_ABORTO15 } from '../dados15/saude/aborto';
import { casamentoImpedidoHoje, regrasDaVida } from '../mundo/regras';
import { idDaCidade, perfilDoPais } from '../mundo/registro';
import { entrarNaVida } from '../mundo/vida';
import { confederacaoDe } from '../sistemas/competicoes';
import { convocadoPorLei } from '../sistemas/militar';
import { cargosDoPais } from '../sistemas/politica';
import { conflitoNoAno68 } from '../v68/conflitos68';
import { daCaixa71 } from '../v71/dados/pratos71';
import { CATALOGO } from '../conteudo/catalogo';
import { contexto } from '../conteudo/base';
import { criarRng } from '../rng';
import { viverAte } from './ajuda';

const NOVOS = ['DK', 'IE', 'AT', 'CZ', 'RS', 'MZ', 'CV', 'DZ', 'ET', 'VN', 'MY', 'PA'];
const cidade = (p: string) => (cidadesDoPais(p).find(m => m.perfil === 'metropole') ?? cidadesDoPais(p)[0]).id;
const nascer = (p: string, genero: 'masculino' | 'feminino' = 'masculino', semente = 42) => {
  const v = criarVida({ nome: 'Teste', sobrenome: 'Teste', genero, municipioId: cidade(p), semente });
  entrarNaVida(v);
  return v;
};

describe('os perfis', () => {
  for (const p of NOVOS) {
    it(`${p}: divisões, cidades, clubes, nomes, crenças e fontes fecham`, () => {
      const x = perfilDoPais(p);
      const div = new Set(x.divisao.lista.map(d => d.codigo));
      expect(div.size).toBe(x.divisao.lista.length);
      for (const [nome, d] of x.cidades) expect(div.has(d), `${nome}: divisão ${d}`).toBe(true);
      for (const d of div) expect(x.cidades.some(c => c[1] === d), `divisão sem cidade: ${d}`).toBe(true);
      expect(new Set(x.cidades.map(c => idDaCidade(p, c))).size).toBe(x.cidades.length);
      expect(x.cidades.filter(c => (c[3] ?? '').split('|').includes('capital')).length).toBe(1);
      const nomes = new Set(x.cidades.map(c => c[0]));
      for (const c of x.esporte.clubes) expect(nomes.has(c.cidade), `${c.nome} em ${c.cidade}`).toBe(true);
      expect(new Set(x.esporte.clubes.map(c => c.nome)).size).toBe(x.esporte.clubes.length);
      expect(x.esporte.clubes.filter(c => c.porte === 'grande').length).toBeGreaterThanOrEqual(3);
      expect(clubesDoPais(p).length).toBeGreaterThanOrEqual(10);
      for (const c of x.cidades) { const m = /metro:([^|]+)/.exec(c[3] ?? ''); if (m) expect(nomes.has(m[1]), m[1]).toBe(true); }
      expect(Object.values(x.economia.classes).reduce((a, b) => a + b, 0)).toBe(100);
      for (const g of x.nomes.grupos) {
        for (const d of g.divisoes ?? []) expect(div.has(d)).toBe(true);
        for (const l of [g.masc, g.fem]) for (const e of ['antiga', 'meio', 'nova'] as const) expect(l[e].length, `${g.id} ${e}`).toBeGreaterThanOrEqual(6);
        expect(new Set(g.sobrenomes).size, g.id).toBe(g.sobrenomes.length);
      }
      expect(Object.values(DISTRIBUICAO14[p]).reduce((a, b) => a + (b ?? 0), 0)).toBeCloseTo(100, 0);
      expect(x.fontes.length).toBeGreaterThanOrEqual(3);
      expect(regrasDoPais(p).pais).toBe(p);
      expect(LEIS_DO_ABORTO15[p]).toBeDefined();
      expect(daCaixa71(p).length).toBeGreaterThan(3);
      expect(conflitoNoAno68('m', p, 2026)).toBeUndefined();
    });
    it(`${p}: uma vida chega aos 45 sem erro`, () => {
      const v = viverAte(nascer(p, NOVOS.indexOf(p) % 2 ? 'feminino' : 'masculino', 11), 45);
      expect(v.biografia.length).toBeGreaterThan(10);
      expect(JSON.stringify(v)).not.toMatch(/NaN|undefined/);
      expect(Number.isFinite(v.financas.conta)).toBe(true);
    }, 400000);
  }
});

describe('as leis', () => {
  it('Dinamarca, Irlanda e Áustria casam pessoas do mesmo gênero; nos outros, a lei de hoje não permite', () => {
    for (const p of NOVOS) expect(!casamentoImpedidoHoje(nascer(p), 'feminino', 'feminino'), p).toBe(['DK', 'IE', 'AT'].includes(p));
  });
  it('a farda: a Áustria e a Argélia chamam os homens; a Irlanda e o Panamá não chamam ninguém', () => {
    const a = CATALOGO.find(x => x.id === 'mil_alistamento')!;
    expect(['AT', 'DZ', 'IE', 'PA'].map(p => { const v = nascer(p); v.t = v.eu.tNasc + perfilDoPais(p).militar.idade * 12 + 1; return !!a.quando!(contexto(v, criarRng(1))); })).toEqual([true, true, false, false]);
    expect(convocadoPorLei(nascer('AT', 'feminino'))).toBe(false);
    expect(perfilDoPais('DK').militar.femininoObrigatorioDesde).toBe(2025);
  });
  it('na Argélia casal só mora junto casado, e a bebida é restrita', () => {
    for (const p of NOVOS) expect(!!regrasDaVida(nascer(p)).semMorarJunto, p).toBe(p === 'DZ');
    expect(regrasDaVida(nascer('DZ')).alcool).toBe('restrito');
  });
  it('os cargos são os que existem: a Tchéquia tem Senado; a Malásia não elege vereador', () => {
    expect(cargosDoPais('CZ')).toContain('senador');
    expect(cargosDoPais('MY')).not.toContain('vereador');
  });
  it('o sobrenome tcheco muda com o gênero', () => {
    expect(['Novák', 'Černý', 'Hájek', 'Němec', 'Kučera', 'Krejčí'].map(s => sobrenomeNoGenero(s, 'feminino', 'CZ'))).toEqual(['Nováková', 'Černá', 'Hájková', 'Němcová', 'Kučerová', 'Krejčí']);
    expect(sobrenomeNoGenero('Nováková', 'masculino', 'CZ')).toBe('Novák');
  });
  it('cada um na sua confederação', () => {
    expect(NOVOS.map(confederacaoDe)).toEqual(['UEFA', 'UEFA', 'UEFA', 'UEFA', 'UEFA', 'CAF', 'CAF', 'CAF', 'CAF', 'AFC', 'AFC', 'CONCACAF']);
  });
});
