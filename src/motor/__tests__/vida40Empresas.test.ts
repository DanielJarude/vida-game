/** VIDA 40 · item 5 — a empresa passa ao sucessor (inteira ou em parte), segue na vida de quem continua, e tem história. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import { describe, expect, it } from 'vitest';
import { adulto, comFilho } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { abrirEmpresa, unidadesEfetivas40 } from '../sistemas/empresas';
import { continuarComo, partilhar } from '../sistemas/sucessao';
import { calcularHeranca } from '../sistemas/partilha';
import { candidatosASucessor40, marcosDoAno40 } from '../sistemas/empresas40';
import type { Vida } from '../tipos';

const sucessor = (empresaId: string, pessoaId: string): Acao => ({ tipo: 'personalizar', op: { o: 'empresa_sucessor40', empresaId, pessoaId } });

function dono(valor: number): { v: Vida; filho: string; empresa: string } {
  const v = adulto(60, { semente: 21, genero: 'masculino' });
  for (const [id, vin] of Object.entries(v.vinculos)) if (vin.parentesco === 'filho' || vin.parentesco === 'neto' || vin.parentesco === 'enteado') { delete v.vinculos[id]; delete v.pessoas[id]; }
  for (const vin of Object.values(v.vinculos)) if (vin.romance) vin.romance = undefined;
  const { p } = comFilho(v, 30, { casa: false, genero: 'feminino' });
  v.financas.dividas = []; v.financas.conta = 2_000_000; v.financas.investimentos = []; v.financas.bens = [];
  abrirEmpresa(v, 'loja', false);
  const e = v.financas.empresas![v.financas.empresas!.length - 1];
  e.avaliacao = valor; e.estado = 'operando';
  return { v, filho: p.id, empresa: e.id };
}

describe('VIDA 40 · empresas: sucessão, história, crescimento', () => {
  it('em vida, escolhe-se o sucessor entre quem herda; outra pessoa não pode', () => {
    const { v, filho, empresa } = dono(800_000);
    expect(candidatosASucessor40(v).some(c => c.id === filho)).toBe(true);
    expect(disponibilidade(v, sucessor(empresa, 'ninguem')).grau).toBe('impossivel');
    const n = executar(v, sucessor(empresa, filho)).vida;
    expect(n.financas.empresas!.find(e => e.id === empresa)!.sucessor40).toBe(filho);
    expect(n.financas.empresas!.find(e => e.id === empresa)!.historia!.some(h => /suceder/.test(h.texto))).toBe(true);
  });

  it('na herança, a empresa vai em espécie para o sucessor — e segue na vida de quem continua', () => {
    const { v, filho, empresa } = dono(800_000);
    let n = executar(v, sucessor(empresa, filho)).vida;
    n.morte = { t: n.t, causa: 'infarto', heranca: calcularHeranca(n) };
    const p = partilhar(n, n.morte.decisoes);
    expect(p.erros).toEqual([]);
    const q = p.quinhoes.find(x => x.pessoaId === filho)!;
    expect(q.bens.some(b => b.tipo === 'empresa')).toBe(true);
    expect(p.vendidos.some(b => b.tipo === 'empresa')).toBe(false);
    n = continuarComo(n, filho).vida;
    const herdada = n.financas.empresas?.find(e => e.id === empresa);
    expect(herdada).toBeTruthy();
    expect(herdada!.historia![herdada!.historia!.length - 1].texto).toMatch(/Herdada/);
  });

  it('sem sucessor, a parte é vendida no inventário; a empresa que vale mais que o quinhão passa em parte', () => {
    const a = dono(800_000);
    a.v.morte = { t: a.v.t, causa: 'infarto', heranca: calcularHeranca(a.v) };
    expect(partilhar(a.v, a.v.morte.decisoes).vendidos.some(b => b.tipo === 'empresa')).toBe(true);
    const b = dono(50_000_000);
    const n = executar(b.v, sucessor(b.empresa, b.filho)).vida;
    n.morte = { t: n.t, causa: 'infarto', heranca: calcularHeranca(n) };
    const p = partilhar(n, n.morte.decisoes);
    const item = p.quinhoes.find(x => x.pessoaId === b.filho)!.bens.find(x => x.tipo === 'empresa')!;
    expect(item.fracao).toBeGreaterThan(0);
    expect(item.fracao).toBeLessThan(1);
    const c = continuarComo(n, b.filho).vida.financas.empresas!.find(e => e.id === b.empresa)!;
    expect(c.parte).toBeLessThan(1);
    expect(c.papel).toBe('socio');
  });

  it('os marcos de valor entram na história (uma vez cada)', () => {
    const { v, empresa } = dono(12_000_000);
    marcosDoAno40(v); marcosDoAno40(v);
    const h = v.financas.empresas!.find(e => e.id === empresa)!.historia!.filter(x => /Passou a valer/.test(x.texto));
    expect(h.length).toBe(1);
  });

  it('a cidade satura: a décima unidade rende menos que a primeira', () => {
    expect(unidadesEfetivas40(2)).toBe(2);
    expect(unidadesEfetivas40(10)).toBeLessThan(10);
    expect(unidadesEfetivas40(10) - unidadesEfetivas40(9)).toBeLessThan(unidadesEfetivas40(3) - unidadesEfetivas40(2));
  });
});
