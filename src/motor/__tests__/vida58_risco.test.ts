/**
 * VIDA 58 · fase 9: a morte jovem lê a vida. Dos 15 aos 34, a parte externa do risco (trânsito e violência) pesa o
 * que a pessoa faz; a causa segue os mesmos pesos; e o jogo avisa antes.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { morreEsteAno } from '../sistemas/corpo';
import { causaExterna58, riscoExterno58 } from '../sistemas/risco58';
import type { Veiculo, Vida } from '../tipos';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
/** Uma vida de 25 anos sem nenhum comportamento de risco. */
function calma(genero: 'masculino' | 'feminino' = 'masculino', semente = 5841): Vida {
  return com(adulto(25, { semente, genero }), x => {
    x.financas.bens = x.financas.bens.filter(b => b.tipo !== 'veiculo');
    x.corpo.habitos.bebe = 'nao';
    x.dependencias14 = undefined;
    x.caminhos.envolvimento = undefined;
    x.estrada57 = undefined;
    x.corpo.saude = 85; x.corpo.condicoes = [];
    x.mente.estresseAlto = undefined as never;
  });
}
const comMoto = (v: Vida) => com(v, x => { x.financas.bens.push({ id: 'm58', tipo: 'veiculo', modeloId: 'moto_pequena', nome: 'moto pequena', valor: 12000, tCompra: x.t - 12, estado: 80 } as Veiculo); });
const noCrime = (v: Vida) => com(v, x => { x.caminhos.envolvimento = { categoria: 'trafico', nivel: 2, tInicio: x.t - 24, exposicao: 40, ganhos: 0 } as never; });
/** Quantas vezes a vida morre em N anos sorteados (o mesmo ano, N sementes), e de quê. */
function mortes(v: Vida, n = 60000): { total: number; causas: Record<string, number> } {
  const causas: Record<string, number> = {};
  let total = 0;
  // Uma cópia só, já avisada (o aviso é a única coisa que a conta escreve): os sorteios não mexem nela.
  const x = structuredClone(v);
  x.fatos['risco58_aviso'] = x.t;
  for (let s = 1; s <= n; s++) {
    const c = morreEsteAno(x, criarRng(s));
    if (c) { total++; causas[c] = (causas[c] ?? 0) + 1; }
  }
  return { total, causas };
}

describe('VIDA 58 · o risco externo lê a vida', () => {
  it('sem comportamento de risco, o fator é 0,85 e não há sinal; cada comportamento soma e tem nome', () => {
    const v = calma();
    expect(riscoExterno58(v)).toMatchObject({ fator: 0.85, sinais: [] });
    expect(riscoExterno58(comMoto(v)).fator).toBeCloseTo(1.65, 5);
    expect(riscoExterno58(comMoto(v)).sinais).toEqual(['a moto no trânsito de todo dia']);
    expect(riscoExterno58(noCrime(v)).fator).toBeCloseTo(2.05, 5);
    expect(riscoExterno58(com(v, x => { x.corpo.habitos.bebe = 'muito'; })).sinais).toEqual(['a bebida']);
    // Quem saiu do crime deixa de carregar esse peso.
    expect(riscoExterno58(com(noCrime(v), x => { x.caminhos.envolvimento!.parou = x.t; })).fator).toBe(0.85);
  });

  it('a causa segue o que a pessoa faz: a moto puxa o trânsito, o crime puxa a violência', () => {
    const v = calma();
    const parte = (x: Vida) => { let n = 0; for (let k = 0; k < 1000; k++) if (causaExterna58(x, (k + 0.5) / 1000) === 'violência urbana') n++; return n / 1000; };
    expect(parte(comMoto(v))).toBeLessThan(parte(v));
    expect(parte(noCrime(v))).toBeGreaterThan(0.7);
    expect(parte(calma('feminino'))).toBeLessThan(parte(v));
  });

  it('em 60 mil anos sorteados, quem vive no risco morre mais de causa externa do que quem não vive', () => {
    const v = calma();
    const a = mortes(v), b = mortes(noCrime(comMoto(v)));
    const ext = (m: { causas: Record<string, number> }) => (m.causas['violência urbana'] ?? 0) + (m.causas['acidente de trânsito'] ?? 0);
    // A conta antiga dava 0,0018 de risco externo ao homem: ~108 em 60 mil. Sem risco, 0,85 disso (~92); com moto e
    // crime, 2,85 (~308).
    expect(ext(a)).toBeGreaterThan(55);
    expect(ext(a)).toBeLessThan(130);
    expect(ext(b)).toBeGreaterThan(ext(a) * 2.2);
    expect(b.total).toBeGreaterThan(a.total);
  });

  it('avisa antes: a linha do ano diz o que está pondo a vida em risco, uma vez a cada cinco anos', () => {
    const v = noCrime(comMoto(calma()));
    const r = transacao(v, x => { morreEsteAno(x, criarRng(7)); });
    expect(r.vida.fatos['risco58_aviso']).toBe(v.t);
    const texto = JSON.stringify(r.vida).match(/Você anda perto demais do perigo: [^"]+/)?.[0] ?? '';
    expect(texto).toMatch(/moto/);
    expect(texto).toMatch(/crime/);
    const de_novo = transacao(r.vida, x => { x.t += 12; morreEsteAno(x, criarRng(8)); }).vida;
    expect(de_novo.fatos['risco58_aviso']).toBe(v.t);
    // Sem risco, nenhum aviso.
    expect(transacao(calma(), x => { morreEsteAno(x, criarRng(7)); }).vida.fatos['risco58_aviso']).toBeUndefined();
  });

  it('fora dos 15 aos 34, nada muda', () => {
    const v = com(noCrime(comMoto(calma())), x => { x.eu.tNasc = x.t - 40 * 12; });
    expect(transacao(v, x => { morreEsteAno(x, criarRng(7)); }).vida.fatos['risco58_aviso']).toBeUndefined();
  });
});

describe('VIDA 58 · a média do risco numa amostra de vidas', () => {
  it('em 24 vidas de 24 anos, a média do fator fica entre 0,85 (ninguém em risco) e 1,4', () => {
    const fatores: number[] = [];
    for (let s = 0; s < 24; s++) fatores.push(riscoExterno58(adulto(24, { semente: 7000 + s * 13, genero: s % 2 ? 'masculino' : 'feminino' })).fator);
    const media = fatores.reduce((a, b) => a + b, 0) / fatores.length;
    const comRisco = fatores.filter(f => f > 0.851).length;
    // O número medido vai para o relatório da versão.
    console.log(`[vida58] fator médio do risco externo em 24 vidas: ${media.toFixed(3)} (${comRisco} com algum comportamento de risco)`);
    expect(media).toBeGreaterThanOrEqual(0.849);
    expect(media).toBeLessThanOrEqual(1.4);
  });
});
