/** VIDA 40.3 · a farda viva: corporação e nomes por país, unidades, missões com escolhas, cursos, envios, a escolha da Força. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { contratar, nomeOcupacao } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { criarRng } from '../rng';
import { cidadesDoPais } from '../dados/lugares';
import { nomeDaFarda403 } from '../dados/fardaNomes403';
import { MISSOES403, UNIDADES403 } from '../v40/farda/dadosFarda403';
import { anoDaFarda403, corpAtual403, enviosPossiveis403, farda403, missoesDaUnidade403, nomeCorporacao403, nomeUnidade403, unidade403, type OpFarda403 } from '../v40/farda/farda403';
import { aoEntrarNasForcas } from '../sistemas/militar';
import type { Vida } from '../tipos';

const op = (o: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'farda403', ...o } as OpFarda403 });
const fazer = (v: Vida, a: Acao) => executar(v, a).vida;
const com = (oc: string, municipioId = 'sao-paulo-sp', i = 30): Vida => { const v = adulto(i, { semente: 5, municipioId }); contratar(v, criarRng(2), ocupacao(oc), 'concurso'); const e = v.trabalho.atual!; e.formacaoAte = undefined; v.financas.conta = 100000; return v; };

describe('VIDA 40.3 · a farda viva', () => {
  it('o catálogo é coerente: toda unidade aponta para missões que existem; toda corporação tem unidade inicial', () => {
    for (const u of UNIDADES403) for (const m of u.missoes) expect(MISSOES403[m], `${u.id}→${m}`).toBeTruthy();
    for (const c of ['ostensiva', 'investigativa', 'federal', 'municipal', 'penal', 'pericia', 'bombeiros', 'exercito', 'marinha', 'aeronautica'] as const) expect(UNIDADES403.some(u => u.corp.includes(c) && u.inicial), c).toBe(true);
    for (const m of Object.values(MISSOES403)) { expect(m.sucesso.length).toBeGreaterThan(0); expect(m.falha.length).toBeGreaterThan(0); }
  });

  it('fora do Brasil a polícia de rua tem o posto do país; no Brasil, a PM; o bombeiro de fora não é "militar"', () => {
    expect(nomeDaFarda403('policial', false, 'US')).toMatch(/police officer/);
    expect(nomeDaFarda403('policial', true, 'PT')).toBe('agente da PSP');
    expect(nomeDaFarda403('policial', false, 'CL')).toBe('carabineiro');
    expect(nomeDaFarda403('policial', false, 'KE')).toMatch(/constable/);
    expect(nomeDaFarda403('bombeiro', true, 'FR')).toMatch(/sapadora-bombeira/);
    expect(nomeDaFarda403('bombeiro', false, 'BR')).toBeUndefined();
    expect(ocupacao('policial').paises).not.toContain('BR');
    expect(ocupacao('soldado_pm').paises).toEqual(['BR']);
  });

  it('o PM de São Paulo começa na radiopatrulha e vê a ROTA e o GATE pelo nome', () => {
    const v = com('soldado_pm');
    expect(corpAtual403(v)).toBe('ostensiva');
    const f = farda403(v)!;
    expect(f.unidade).toBe('patrulha');
    expect(nomeCorporacao403(v, 'ostensiva')).toBe('a Polícia Militar');
    expect(nomeUnidade403(v, unidade403('tatica')!, 'ostensiva')).toMatch(/ROTA/);
    expect(nomeUnidade403(v, unidade403('especial')!, 'ostensiva')).toMatch(/GATE/);
    expect(missoesDaUnidade403(v).map(m => m.id)).toContain('propina');
  });

  it('missão com escolha exige a escolha; feita, conta no ano e muda o desempenho', () => {
    let v = com('soldado_pm');
    farda403(v);
    expect(disponibilidade(v, op({ acao: 'missao', missao: 'perseguicao' })).grau).not.toBe('permitido');
    expect(disponibilidade(v, op({ acao: 'missao', missao: 'refens', escolha: 'negociar' })).grau).not.toBe('permitido'); // não é da patrulha
    const antes = v.trabalho.atual!.desempenho;
    v = fazer(v, op({ acao: 'missao', missao: 'ronda' }));
    expect(v.farda403!.missoes).toBe(1);
    expect(v.trabalho.atual!.desempenho).not.toBe(antes);
    v = fazer(v, op({ acao: 'missao', missao: 'ronda' }));
    expect(disponibilidade(v, op({ acao: 'missao', missao: 'ronda' })).grau).not.toBe('permitido');
  });

  it('o envelope: dinheiro por fora, e às vezes a corregedoria', () => {
    let pegos = 0, total = 0;
    for (let s = 0; s < 30; s++) {
      let v = adulto(30, { semente: 100 + s, municipioId: 'sao-paulo-sp' });
      contratar(v, criarRng(s), ocupacao('soldado_pm'), 'concurso'); v.trabalho.atual!.formacaoAte = undefined;
      v = fazer(v, op({ acao: 'missao', missao: 'propina', escolha: 'aceitar' }));
      total++; if (v.farda403!.pad > 0) pegos++;
      expect(v.farda403!.porFora).toBeGreaterThan(0);
    }
    expect(pegos).toBeGreaterThan(0);
    expect(pegos).toBeLessThan(total);
  });

  it('a unidade de elite pede anos e curso; o curso reprova a maioria', () => {
    const v = com('soldado_pm');
    farda403(v);
    expect(disponibilidade(v, op({ acao: 'unidade', unidade: 'especial' })).grau).toBe('requisito');
    v.farda403!.tCorp -= 12 * 6;
    v.corpo.forma = 70;
    expect(disponibilidade(v, op({ acao: 'unidade', unidade: 'especial' })).grau).toBe('permitido');
    let passaram = 0;
    for (let s = 0; s < 40; s++) {
      let w = com('soldado_pm'); farda403(w); w.farda403!.tCorp -= 72; w.corpo.forma = 70; w = { ...w, id: `${w.id}-${s}` };
      w = fazer(w, op({ acao: 'unidade', unidade: 'especial' }));
      if (w.farda403!.unidade === 'especial') passaram++;
    }
    expect(passaram).toBeGreaterThan(0);
    expect(passaram).toBeLessThan(25);
  });

  it('a Força escolhida vale no concurso de carreira', () => {
    let v = adulto(18, { semente: 7, municipioId: 'recife-pe' });
    v = fazer(v, op({ acao: 'forca', forca: 'marinha' }));
    contratar(v, criarRng(3), ocupacao('aluno_sargento'), 'concurso');
    aoEntrarNasForcas(v, criarRng(4), ocupacao('aluno_sargento'));
    expect(v.caminhos.militar?.forca).toBe('marinha');
    expect(nomeOcupacao(v, ocupacao('sargento'))).toMatch(/Marinha/);
  });

  it('envios: a FEB em 1944 para o Exército; a Guerra Colonial em Portugal', () => {
    const v = com('sargento', 'recife-pe');
    v.caminhos.militar = { forca: 'exercito', quadro: 'praca', tIngresso: v.t - 60, guarnicao: 'recife-pe', tGuarnicao: v.t, cursos: [], transferencias: 0 };
    v.t = 1944 * 12 + 2;
    expect(enviosPossiveis403(v).map(x => x.id)).toContain('feb');
    let foi = 0;
    for (let s = 0; s < 20; s++) { const w = { ...structuredClone(v), id: `feb${s}` }; farda403(w); anoDaFarda403(w); if (w.farda403!.envios.length) foi++; }
    expect(foi).toBeGreaterThan(0);
    const lisboa = cidadesDoPais('PT')[0].id;
    const p = com('sargento', lisboa);
    p.caminhos.militar = { forca: 'exercito', quadro: 'praca', tIngresso: p.t - 60, guarnicao: lisboa, tGuarnicao: p.t, cursos: [], transferencias: 0 };
    p.t = 1968 * 12;
    expect(enviosPossiveis403(p).map(x => x.id)).toContain('pt_colonial');
  });
});
