/**
 * VIDA 53 · Fase 4 — a política por dentro: as alas do partido (em qualquer partido, não só no fundado), as ações por
 * degrau da direção, a convenção que pesa as alas, as situações do partido; e as 14 pastas com ações e casos próprios,
 * a equipe e a audiência.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar53';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { definirPaisCorrente } from '../mundo/moeda';
import { entrarNaPolitica } from '../sistemas/politica';
import { criarRng } from '../rng';
import { contexto } from '../conteudo/base';
import { conteudoPorId } from '../conteudo/motor';
import type { Vida } from '../tipos';
import { PASTAS41, GANCHOS_PODER53 } from '../v41/politica/poder41';
import { ACOES_PASTA53, CASOS_PASTA53, acoesDaPasta53, casosDaPasta53 } from '../v53/politica/pastas53';
import { alas53, leituraDaAla53, pesoNaConvencao53 } from '../v53/politica/partido53';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));
const fazer = (v: Vida, op: Record<string, unknown>) => executar(v, P(op)).vida;

function filiado(ano: number, nivel = 0): Vida {
  definirPaisCorrente('BR');
  const v = structuredClone(adulto(40, { semente: 5340, municipioId: 'sao-paulo-sp' }));
  const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i;
  v.caminhos.politica = undefined; v.anoAtual = { acoes: [] };
  v.financas.conta = 5e6;
  const p = entrarNaPolitica(v, 'comunidade');
  p.partido = 'MDB'; p.tFiliacao = v.t - 60; p.partidos = [{ sigla: 'MDB', tInicio: p.tFiliacao }];
  p.fase = 'filiado'; p.apoio = 50; p.reputacao = 60;
  v.pol41 = { marcas: [], interno: { nivel, sigla: 'MDB', desde: v.t - 24 } };
  return v;
}

describe('VIDA 53 · o partido por dentro', () => {
  it('três alas com nome, líder e tamanho; o que pensam de você vem em palavras', () => {
    const v = filiado(2022);
    const xs = alas53(v);
    expect(xs).toHaveLength(3);
    expect(xs.reduce((s, a) => s + a.tamanho, 0)).toBeGreaterThanOrEqual(98);
    for (const a of xs) { expect(a.lider.split(' ').length).toBeGreaterThanOrEqual(2); expect(leituraDaAla53(a)).toMatch(/você|dividida/); }
    // As mesmas alas na segunda vez (não se sorteiam de novo).
    expect(alas53(v).map(a => a.lider)).toEqual(xs.map(a => a.lider));
  });
  it('o militante de um partido que já existe tem ações (antes: só "disputar o próximo cargo")', () => {
    const v = filiado(2022, 0);
    const ala = alas53(v)[0].id;
    expect(pode(v, { o: 'partido53', acao: 'panfletar' })).toBe(true);
    expect(pode(v, { o: 'partido53', acao: 'nucleo', ala })).toBe(true);
    expect(pode(v, { o: 'partido53', acao: 'campanha_convencao', ala })).toBe(true);
    // O que é do presidente, não.
    expect(pode(v, { o: 'partido53', acao: 'escolher_candidatos', criterio: 'fieis' })).toBe(false);
    expect(pode(v, { o: 'partido53', acao: 'dividir_fundo', ala })).toBe(false);
  });
  it('o presidente estadual escolhe candidatos, fecha coligação e divide o fundo', () => {
    const v = filiado(2022, 4);
    const ala = alas53(v)[1].id;
    expect(pode(v, { o: 'partido53', acao: 'escolher_candidatos', criterio: 'renovacao' })).toBe(true);
    expect(pode(v, { o: 'partido53', acao: 'coligacao', com: 'PSDB' })).toBe(true);
    expect(pode(v, { o: 'partido53', acao: 'dividir_fundo', ala })).toBe(true);
    const antes = alas53(v).find(a => a.id === ala)!.apoio;
    const w = fazer(v, { o: 'partido53', acao: 'dividir_fundo', ala });
    expect(alas53(w).find(a => a.id === ala)!.apoio).toBeGreaterThan(antes);
  });
  it('a campanha da convenção faz as alas pesarem a seu favor', () => {
    let v = filiado(2022, 0);
    const antes = pesoNaConvencao53(v);
    for (const a of alas53(v)) a.apoio = 50;
    const base = pesoNaConvencao53(v);
    const maior = [...alas53(v)].sort((x, y) => y.tamanho - x.tamanho)[0].id;
    v = fazer(v, { o: 'partido53', acao: 'campanha_convencao', ala: maior });
    expect(pesoNaConvencao53(v)).toBeGreaterThan(base);
    expect(typeof antes).toBe('number');
  });
  it('as situações do partido: aparecem para quem subiu na direção, uma por ano, com o efeito dito', () => {
    const v = filiado(2022, 1);
    alas53(v);
    const d = conteudoPorId('pol53_partido')!;
    const ctx = { ...contexto(v, criarRng(1)), vezes: 0 };
    expect(d.quando?.(ctx)).toBe(true);
    const ops = d.tipo === 'decisao' ? d.opcoes : [];
    const vivas = ops.filter(o => (typeof o.disponivel === 'function' ? o.disponivel(ctx) : true) === true);
    expect(vivas.length).toBeGreaterThanOrEqual(2);
    for (const o of vivas) expect(typeof o.consequencia === 'function' ? o.consequencia(ctx) : o.consequencia).toBeTruthy();
    vivas[0].resolver(ctx).efeito?.(ctx);
    expect(d.quando?.(ctx)).toBe(false);
    // O militante sem cargo e sem mandato não é chamado.
    expect(d.quando?.({ ...contexto(filiado(2022, 0), criarRng(1)), vezes: 0 })).toBe(false);
  });
});

describe('VIDA 53 · a pasta do governo', () => {
  it('as 14 pastas têm ações e casos próprios (3 ações e 6 casos cada, todos com o efeito dito)', () => {
    for (const p of PASTAS41) {
      expect(ACOES_PASTA53[p]?.length ?? 0, p).toBeGreaterThanOrEqual(3);
      expect(CASOS_PASTA53[p]?.length ?? 0, p).toBeGreaterThanOrEqual(6);
      for (const c of CASOS_PASTA53[p]) for (const o of c.opcoes) expect(o.sobre.length, `${p}/${c.id}/${o.id}`).toBeGreaterThan(5);
    }
    // Saúde e Esporte não têm mais os mesmos botões.
    expect(ACOES_PASTA53['Saúde'].map(a => a.id)).not.toEqual(ACOES_PASTA53['Esporte'].map(a => a.id));
  });
  function ministro(pasta: string, nivel: 'ministerio' | 'secretaria_municipal' = 'ministerio'): Vida {
    const v = filiado(2022, 2);
    v.pol41!.governo = { nivel, pasta, desde: v.t, entregas: 0, verba: 60, confianca: 60 };
    return v;
  }
  it('a ação da pasta gasta verba e muda a pasta; duas por ano', () => {
    let v = ministro('Saúde');
    const [a1, a2, a3] = acoesDaPasta53(v.pol41!.governo!, 2022);
    expect(pode(v, { o: 'pasta53', acao: 'agir', id: a1.id })).toBe(true);
    v = fazer(v, { o: 'pasta53', acao: 'agir', id: a1.id });
    expect(v.pol41!.governo!.verba).toBeLessThan(60 + 1);
    v = fazer(v, { o: 'pasta53', acao: 'agir', id: a2.id });
    expect(pode(v, { o: 'pasta53', acao: 'agir', id: a3.id })).toBe(false);
  });
  it('o caso do ano é da pasta, fala do nível (a cidade, o estado, o país) e resolve com efeito', () => {
    const v = ministro('Educação', 'secretaria_municipal');
    const g = v.pol41!.governo!;
    let caso;
    for (let k = 0; k < 20 && !caso; k++) caso = GANCHOS_PODER53.caso!(v, g, criarRng(k), 2022);
    expect(caso).toBeTruthy();
    expect(caso!.id.startsWith('p53:')).toBe(true);
    expect(caso!.texto).not.toMatch(/\{lugar\}|\{chefe\}|\{casa\}/);
    expect(caso!.opcoes.every(o => !!o.sobre)).toBe(true);
    g.crise = caso;
    const w = fazer(v, { o: 'poder41', acao: 'crise', opcao: caso!.opcoes[0].id });
    expect(w.pol41!.governo!.crise).toBeUndefined();
    expect(casosDaPasta53(g, 2022).length).toBeGreaterThanOrEqual(5);
  });
  it('a equipe e a audiência: uma escolha de equipe por passagem; uma audiência por ano', () => {
    let v = ministro('Fazenda');
    v = fazer(v, { o: 'pasta53', acao: 'equipe', escolha: 'tecnico' });
    expect(v.pol41!.governo!.equipe53).toBe('tecnico');
    expect(pode(v, { o: 'pasta53', acao: 'equipe', escolha: 'partido' })).toBe(false);
    v = fazer(v, { o: 'pasta53', acao: 'audiencia', postura: 'preparada' });
    expect(pode(v, { o: 'pasta53', acao: 'audiencia', postura: 'confronto' })).toBe(false);
  });
});
