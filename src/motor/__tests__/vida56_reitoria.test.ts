/**
 * VIDA 56 · a reitoria: a escada dos cargos (chefe, diretor, pró-reitor, reitor), a regra de cada época (lista sêxtupla
 * sem recondução de 1977 a 1995; lista tríplice com 70% para os docentes e uma recondução depois), a campanha, a mesa do
 * cargo sem repetição, a gratificação que entra e sai do salário, e o campus que muda com as obras e com a greve.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar56';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { rngDe } from '../rng';
import { ocupacao } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { rodarGanchosDoAno39 } from '../sistemas/ganchosDoAno39';
import { CASOS56, faltaPara56, montarAnoReit56, regraDoReitor56, reit56De, tituloReitor56, formaDaEscolha56 } from '../v56/reitoria/reitoria56';
import { Campus56 } from '../../ui/v56/Reitoria56';
import type { Vida } from '../tipos';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function professor(ano: number, anosDeCasa = 6): Vida {
  const v = noAno(adulto(42, { semente: 56 }), ano);
  v.educacao.concluidos.push({ cursoId: 'doutorado', nome: 'Doutorado', nivel: 'doutorado', area: 'educacao', tFim: v.t - 120, instituicao: 'x' });
  const e = contratar(v, rngDe('t56r', ano), ocupacao('professor_univ'), 'oportunidade');
  e.tInicio = v.t - anosDeCasa * 12;
  return v;
}
const virarAno = (v: Vida): void => { v.t += 12; rodarGanchosDoAno39(v, rngDe('t56r_ano', v.t)); };

describe('VIDA 56 · a reitoria', () => {
  it('a regra da escolha do reitor muda com a época e com o país', () => {
    const r80 = regraDoReitor56('BR', 1980);
    expect(r80.lista).toBe(6);
    expect(r80.mandatos).toBe(1);
    expect(r80.consulta).toBe(false);
    const r2000 = regraDoReitor56('BR', 2000);
    expect(r2000.lista).toBe(3);
    expect(r2000.peso.doc).toBeCloseTo(0.7);
    expect(r2000.mandatos).toBe(2);
    expect(regraDoReitor56('BR', 1970).desvio).toBeGreaterThan(r2000.desvio);
    expect(formaDaEscolha56('US')).toBe('conselho');
    expect(formaDaEscolha56('AR')).toBe('eleicao');
    expect(regraDoReitor56('AR', 2000).lista).toBe(0);
    expect(tituloReitor56('GB', 'feminino')).toBe('vice-chanceler');
    expect(tituloReitor56('BR', 'feminino')).toBe('reitora');
  });

  it('só o professor concursado da universidade tem os cargos; a chefia pede três anos de casa, e a reitoria, ter dirigido', () => {
    const fora = noAno(adulto(42, { semente: 56 }), 2010);
    expect(podeTentar(disponibilidade(fora, P({ o: 'reitoria56', acao: 'candidatar', id: 'chefe' })))).toBe(false);
    const novo = professor(2010, 1);
    expect(faltaPara56(novo, reit56De(novo)!, 'chefe').join(' ')).toMatch(/de casa/);
    const v = professor(2010);
    const x = reit56De(v)!;
    expect(faltaPara56(v, x, 'chefe')).toEqual([]);
    expect(faltaPara56(v, x, 'diretor').join(' ')).toMatch(/chefiado/);
    expect(faltaPara56(v, x, 'reitor').join(' ')).toMatch(/dirigido/);
    expect(podeTentar(disponibilidade(v, P({ o: 'reitoria56', acao: 'candidatar', id: 'reitor' })))).toBe(false);
  });

  it('a campanha tem três frentes, a eleição é no fim do ano, e o cargo põe (e tira) a gratificação do salário', () => {
    let v = professor(2010);
    reit56De(v)!.doc = 85; reit56De(v)!.nome = 80;
    const base = v.trabalho.atual!.salario;
    v = executar(v, P({ o: 'reitoria56', acao: 'candidatar', id: 'chefe' })).vida;
    expect(v.reit56!.cand?.a).toBe('chefe');
    for (const id of ['docentes', 'programa', 'tecnicos']) v = executar(v, P({ o: 'reitoria56', acao: 'campanha', id })).vida;
    expect(podeTentar(disponibilidade(v, P({ o: 'reitoria56', acao: 'campanha', id: 'estudantes' })))).toBe(false);
    expect(podeTentar(disponibilidade(v, P({ o: 'reitoria56', acao: 'campanha', id: 'docentes' })))).toBe(false);
    virarAno(v);
    const x = v.reit56!;
    expect(x.eleicao?.cargo).toBe('chefe');
    expect(x.cargo).toBe('chefe');
    expect(x.ate).toBe(2013);
    expect(v.trabalho.atual!.salario).toBeGreaterThan(base);
    expect(x.casos.length).toBeGreaterThanOrEqual(2);
    // O fim do mandato devolve à sala de aula, e o salário volta ao que era.
    virarAno(v); virarAno(v);
    expect(v.reit56!.cargo).toBe('docente');
    expect(v.trabalho.atual!.salario).toBe(base);
    expect(v.reit56!.foi).toContain('chefe');
  });

  it('a reitoria: lista sêxtupla sem recondução em 1985; lista tríplice e uma recondução em 2005', () => {
    for (const [ano, lista] of [[1985, 6], [2005, 3]] as const) {
      let v = professor(ano, 15);
      const x = reit56De(v)!;
      x.foi = ['chefe', 'diretor']; x.doc = 95; x.tec = 90; x.est = 90; x.nome = 95; x.reitor.ate = ano;
      v = executar(v, P({ o: 'reitoria56', acao: 'candidatar', id: 'reitor' })).vida;
      virarAno(v);
      const y = v.reit56!;
      expect(y.eleicao?.lista).toBe(lista);
      expect(y.eleicao?.lugar).toBe(1);
      // Primeiro da lista: ou é nomeado, ou o governo escolheu outro (e o texto diz isso).
      if (y.eleicao!.nomeado) {
        expect(y.cargo).toBe('reitor');
        y.ate = anoAtual(v);
        const falta = faltaPara56(v, y, 'reitor').join(' ');
        if (lista === 6) expect(falta).toMatch(/recondução/); else expect(falta).not.toMatch(/recondução|mandatos/);
      } else expect(y.eleicao!.texto).toMatch(/governo nomeou/);
    }
  });

  it('a mesa: casos do cargo e da época, nada repete antes de oito anos; quem só dá aula não tem mesa', () => {
    expect(CASOS56.filter(c => (c.peso ?? 1) > 0).length).toBeGreaterThanOrEqual(26);
    const doc = professor(2000);
    montarAnoReit56(doc, reit56De(doc)!);
    expect(doc.reit56!.casos).toEqual([]);
    const v = professor(1972, 12);
    const x = reit56De(v)!;
    x.cargo = 'reitor'; x.ate = 1990; x.foi = ['chefe', 'diretor', 'reitor'];
    const vistos = new Set<string>();
    for (let a = 1972; a < 1980; a++) {
      v.t = a * 12 + 1;
      montarAnoReit56(v, x);
      expect(x.casos.length).toBeGreaterThanOrEqual(2);
      for (const id of x.casos) {
        const c = CASOS56.find(y => y.id === id)!;
        expect((c.desde === undefined || a >= c.desde) && (c.fim === undefined || a <= c.fim), `${id} em ${a}`).toBe(true);
        expect(vistos.has(id), `${id} repetido`).toBe(false);
        vistos.add(id); x.vistos[id] = a;
      }
      x.casos = [];
    }
    // O decreto que manda desligar estudantes só existe de 1969 a 1979, e só no Brasil.
    const decreto = CASOS56.find(c => c.id === 'r_decreto')!;
    expect([decreto.desde, decreto.fim, decreto.br]).toEqual([1969, 1979, true]);
    expect(vistos.has('r_cotas') || vistos.has('r_remoto') || vistos.has('r_ia')).toBe(false);
  });

  it('decidir um caso tira da mesa, escreve no livro e mexe no apoio; a greve põe a faixa no campus', () => {
    let v = professor(1995, 12);
    const x = reit56De(v)!;
    x.cargo = 'diretor'; x.ate = 1999; x.foi = ['chefe', 'diretor']; x.ano = 1995; x.casos = ['r_greve'];
    const antes = x.doc;
    v = executar(v, P({ o: 'reitoria56', acao: 'caso', id: 'r_greve', escolha: 'apoiar' })).vida;
    expect(v.reit56!.casos).not.toContain('r_greve');
    expect(v.reit56!.doc).toBeGreaterThan(antes);
    expect(v.reit56!.greve).toBe(1995);
    expect(v.reit56!.livro[0].texto).toMatch(/greve/i);
    expect(v.reit56!.seguir?.some(s => s.id === 'r_greve_fim')).toBe(true);
    expect(renderToStaticMarkup(createElement(Campus56, { obras: [], greve: true, ocupada: false, antigo: false }))).toContain('data-greve56="1"');
  });

  it('a obra entregue custa do caixa da universidade e fica no desenho do campus', () => {
    let v = professor(2012, 12);
    const x = reit56De(v)!;
    x.cargo = 'reitor'; x.ate = 2016; x.foi = ['chefe', 'diretor', 'reitor']; x.caixa = 6;
    const antes = renderToStaticMarkup(createElement(Campus56, { obras: x.obras, greve: false, ocupada: false, antigo: false }));
    expect(podeTentar(disponibilidade(v, P({ o: 'reitoria56', acao: 'obra', id: 'campus' })))).toBe(true);
    v = executar(v, P({ o: 'reitoria56', acao: 'obra', id: 'restaurante' })).vida;
    expect(v.reit56!.caixa).toBe(3);
    expect(v.reit56!.obras).toEqual(['restaurante']);
    const depois = renderToStaticMarkup(createElement(Campus56, { obras: v.reit56!.obras, greve: false, ocupada: false, antigo: false }));
    expect(antes).toContain('data-obras56="0"');
    expect(depois).toContain('data-obras56="1"');
    expect(depois).toContain('data-obra56="restaurante"');
    // Uma obra a cada dois anos, e nunca a mesma.
    expect(podeTentar(disponibilidade(v, P({ o: 'reitoria56', acao: 'obra', id: 'biblioteca' })))).toBe(false);
  });

  it('toda saída de todo caso roda e devolve um texto', () => {
    const bases = new Map<number, Vida>();
    for (const c of CASOS56) for (const o of c.opcoes) {
      const ano = c.fim !== undefined && c.fim < 2005 ? c.fim : Math.max(c.desde ?? 2005, 2005);
      if (!bases.has(ano)) { const b = professor(ano); const x = reit56De(b)!; x.cargo = 'reitor'; x.ate = ano + 3; bases.set(ano, b); }
      let v = structuredClone(bases.get(ano)!);
      v.reit56!.casos = [c.id]; v.reit56!.ano = ano;
      const acao = P({ o: 'reitoria56', acao: 'caso', id: c.id, escolha: o.id });
      expect(podeTentar(disponibilidade(v, acao)), `${c.id}/${o.id}`).toBe(true);
      v = executar(v, acao).vida;
      const x = v.reit56!;
      expect(x.casos, `${c.id}/${o.id}`).not.toContain(c.id);
      expect(x.livro[0].texto.length, `${c.id}/${o.id}`).toBeGreaterThan(20);
    }
  }, 120000);
});

function anoAtual(v: Vida): number { return Math.floor(v.t / 12); }
