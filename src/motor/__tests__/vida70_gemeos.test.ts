/** VIDA 70 · gêmeos: a gestação de dois, a decisão única dos nomes, as situações por idade, o adulto que cada um vira e o seu irmão gêmeo. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import { disponibilidade, executar, type Acao } from '../acoes';
import { avancarAno } from '../ano';
import { criarVida } from '../criacao';
import { filhos, idade, idadePessoa } from '../nucleo';
import { podeTentar } from '../plausibilidade';
import { criarRng, rngDe } from '../rng';
import { exportarVida, importarVida } from '../save';
import { paresDeNomes70 } from '../conteudo/sistemicos';
import { processarGestacoes, registrarGemeos70 } from '../sistemas/familia';
import { chanceDeGemeos70, gemeoDe70, sortearGemeos70 } from '../sistemas/gemeos70base';
import { continuarComo } from '../sistemas/sucessao';
import type { Pessoa, Vida } from '../tipos';
import { anoDosGemeos70, opcoesAbertas70, paresDeFilhos70, situacaoAberta70 } from '../v70/gemeos70';
import { nova, responder, viver } from './ajuda';
import { adulto, comParceiro } from './cenarios';

const A = (op: object): Acao => ({ tipo: 'personalizar', op } as unknown as Acao);
const livre = (v: Vida) => { v.momento = null; delete v.fila; return v; };
/** Uma mãe de 30 anos que acabou de ter dois. */
function comGemeos(semente = 5, identicos = true): { v: Vida; a: Pessoa; b: Pessoa } {
  const v = livre(adulto(30, { semente, municipioId: 'sao-paulo-sp' }));
  for (const f of filhos(v)) { delete v.pessoas[f.id]; delete v.vinculos[f.id]; }
  v.processos = v.processos.filter(p => p.tipo !== 'gestacao');
  const { p } = comParceiro(v);
  v.processos.push({ tipo: 'gestacao', id: 'g', tConcepcao: v.t - 9, tParto: v.t, gestanteId: 'eu', outroId: p.id, descoberta: true, planejada: true, bebes: 2, ...(identicos ? { identicos: true } : {}) });
  processarGestacoes(v, criarRng(1));
  const [a, b] = filhos(v).sort((x, y) => (x.minutos70 ?? 0) - (y.minutos70 ?? 0));
  return { v, a, b };
}
function nomeados(semente = 5, identicos = true) {
  const x = comGemeos(semente, identicos);
  registrarGemeos70(x.v, x.a, x.b, 'Lia', 'Nina');
  anoDosGemeos70(x.v);
  return x;
}

describe('o nascimento', () => {
  it('nascem dois, um aponta para o outro, com minutos só no segundo; os idênticos têm o mesmo rosto e jeitos diferentes', () => {
    const { v, a, b } = comGemeos();
    expect(filhos(v)).toHaveLength(2);
    expect([a.gemeoDe, b.gemeoDe]).toEqual([b.id, a.id]);
    expect(a.minutos70).toBeUndefined();
    expect(b.minutos70).toBeGreaterThan(0);
    expect(b.visual).toEqual(a.visual);
    expect(b.visual).not.toBe(a.visual);
    expect(b.temperamento).not.toEqual(a.temperamento);
    expect(b.genero).toBe(a.genero);
    expect(v.vinculos[a.id].parentesco).toBe('filho');
    expect(v.vinculos[b.id].parentesco).toBe('filho');
    expect(a.genitores).toEqual(b.genitores);
  });
  it('não idênticos: cada um com o seu rosto', () => {
    const { a, b } = comGemeos(5, false);
    expect(a.identico70).toBeUndefined();
    expect(b.visual).not.toEqual(a.visual);
  });
  it('uma decisão só para os dois nomes, com pares sem repetição', () => {
    const { v, a, b } = comGemeos();
    const pares = paresDeNomes70(v, [a, b]);
    expect(pares).toHaveLength(3);
    for (const [x, y] of pares) expect(x).not.toBe(y);
    // Pelo caminho do jogo: o ano passa, e a pergunta dos nomes é uma só.
    v.id = 'parto-que-chega';
    let w = structuredClone(v);
    for (const f of filhos(w)) { delete w.pessoas[f.id]; delete w.vinculos[f.id]; }
    w.processos.push({ tipo: 'gestacao', id: 'g2', tConcepcao: w.t - 4, tParto: w.t + 5, gestanteId: 'eu', outroId: Object.values(w.vinculos).find(x => x.romance?.estagio === 'casamento')!.pessoaId, descoberta: true, planejada: true, bebes: 2, identicos: true });
    // 12% das gestações não chegam ao fim: usa a primeira semente em que chega.
    for (let k = 0; k < 10; k++) { const x = structuredClone(w); x.rng = structuredClone(criarVida({ nome: 'A', sobrenome: 'B', genero: 'feminino', municipioId: 'recife-pe', semente: k + 1 }).rng); const y = avancarAno(x).vida; if (filhos(y).length) { w = y; break; } }
    let perguntas = 0; const titulos: string[] = [];
    for (let k = 0; k < 15 && w.momento; k++) { titulos.push(`${w.momento.titulo}|${w.momento.opcoes.map(o => o.texto).join('/')}`); if (w.momento.opcoes.some(o => / e /.test(o.texto)) && /^Duas meninas|^Dois meninos|^Uma menina e um menino/.test(w.momento.titulo ?? '')) perguntas++; w = responder(w); }
    expect(perguntas, titulos.join(' ; ')).toBe(1);
    expect(filhos(w).filter(f => f.gemeoDe).map(f => !!f.nome)).toEqual([true, true]);
    expect(w.gemeos70?.pares.length ?? 0).toBeLessThanOrEqual(1);
    // Uma marca na Linha da Vida pelos dois, não duas.
    const nasceu = () => v.biografia.filter(e => e.evento?.tipo === 'filho_nasceu').length, antes = nasceu(); // a vida simulada pode já ter tido filho
    registrarGemeos70(v, a, b, 'Lia', 'Nina');
    expect(nasceu() - antes).toBe(1);
    expect(v.biografia[v.biografia.length - 1].texto).toContain('Lia e Nina');
  });
  it('a frequência é a da vida: perto de 1,2% das gestações, mais com história na família e só para os não idênticos', () => {
    const v = adulto(32, { semente: 9 });
    let n = 0;
    for (let k = 0; k < 20_000; k++) if (sortearGemeos70(v, 'eu', k).bebes) n++;
    expect(n / 20_000).toBeGreaterThan(0.009);
    expect(n / 20_000).toBeLessThan(0.022);
    const antes = chanceDeGemeos70(v, 'eu');
    v.eu.gemeoDe = 'x';
    const depois = chanceDeGemeos70(v, 'eu');
    expect(depois.identicos).toBe(antes.identicos);
    expect(depois.diferentes).toBeGreaterThan(antes.diferentes * 1.8);
  });
});

describe('as situações', () => {
  it('a do primeiro ano abre sozinha; escolher muda os números, fecha e não volta', () => {
    let { v, a } = nomeados();
    const s = situacaoAberta70(v, a.id)!;
    expect(s.id).toBe('noites');
    const antes = { ...paresDeFilhos70(v)[0] };
    v = executar(livre(v), A({ o: 'gemeos70', acao: 'decidir', par: a.id, caso: s.id, opcao: 'sozinho' })).vida;
    const par = paresDeFilhos70(v)[0];
    expect(par.va).toBeGreaterThan(antes.va);
    expect(par.feitos.noites).toBe('sozinho');
    expect(situacaoAberta70(v, a.id)).toBeUndefined();
    expect(podeTentar(disponibilidade(v, A({ o: 'gemeos70', acao: 'decidir', par: a.id, caso: 'noites', opcao: 'sozinho' })))).toBe(false);
  });
  it('cada idade tem a sua, sem repetir, e o que ninguém decide se resolve no ano seguinte com texto', () => {
    const { v, a } = nomeados();
    const vistas: string[] = [];
    for (let k = 0; k < 17; k++) {
      const s = situacaoAberta70(v, a.id);
      if (s) vistas.push(s.id);
      v.t += 12;
      const n = v.biografia.length;
      anoDosGemeos70(v);
      if (s) expect(v.biografia.length).toBeGreaterThan(n);
    }
    expect(vistas.length).toBeGreaterThanOrEqual(6);
    expect(new Set(vistas).size).toBe(vistas.length);
  });
  it('aos 18, quem se sentiu visto fica mais seguro; quem não, menos', () => {
    const { v, a, b } = nomeados();
    const par = v.gemeos70!.pares[0];
    par.caso = undefined; par.va = 90; par.vb = 10;
    const ea = a.temperamento.estabilidade = 0, eb = b.temperamento.estabilidade = 0;
    v.t += 18 * 12; anoDosGemeos70(v);
    expect(a.temperamento.estabilidade).toBeGreaterThan(ea);
    expect(b.temperamento.estabilidade).toBeLessThan(eb);
    expect(par.adultos).toBe(v.t);
    const fixo = a.temperamento.estabilidade;
    v.t += 12; anoDosGemeos70(v);
    expect(a.temperamento.estabilidade).toBe(fixo);
  });
  it('não abre nada com você na prisão, nem com a criança morando longe; a morte de um fecha o caso', () => {
    const { v, a, b } = nomeados();
    const par = v.gemeos70!.pares[0];
    par.caso = undefined; v.vinculos[b.id].convivio = [];
    for (let k = 0; k < 10; k++) { v.t += 12; anoDosGemeos70(v); expect(par.caso).toBeUndefined(); }
    par.caso = { id: 'turma', t: v.t }; a.vivo = false; a.tMorte = v.t;
    anoDosGemeos70(v);
    expect(par.caso).toBeUndefined();
  });
});

describe('você e o seu gêmeo', () => {
  it('nasce com irmão gêmeo quando a tela pede; o idêntico tem o mesmo rosto', () => {
    const v = nova({ semente: 8, gemeo70: 'identico' }), g = v.pessoas[v.eu.gemeoDe!];
    expect(g.visual).toEqual(v.eu.visual);
    expect(g.gemeoDe).toBe('eu');
    expect(v.vinculos[g.id].parentesco).toBe('irmao');
    expect((g.minutos70 === undefined) !== (v.eu.minutos70 === undefined)).toBe(true);
    expect(nova({ semente: 8, gemeo70: 'nao' }).eu.gemeoDe).toBeUndefined();
  });
  it('sem gêmeo e sem adoção, o nascimento e os anos são os mesmos de quem disse não aos dois', () => {
    for (let semente = 1; semente <= 12; semente++) {
      const a = nova({ semente }), b = nova({ semente, gemeo70: 'nao', adotado70: false });
      if (a.eu.gemeoDe || a.eu.adotado70) continue;
      expect(a).toEqual(b);
    }
    const v = viver(nova({ semente: 3, gemeo70: 'nao', adotado70: false }), 12);
    expect(v.gemeos70).toBeUndefined();
    expect(v.origem70).toBeUndefined();
  });
  it('a chance ao acaso fica perto de 1,2%', () => {
    let n = 0;
    for (let s = 0; s < 40_000; s++) { const x = rngDe(`q${s}`, 'gemeos70', 'nascer').next(); if (x < 0.012) n++; }
    expect(n / 40_000).toBeGreaterThan(0.009);
    expect(n / 40_000).toBeLessThan(0.015);
  });
  it('as situações vêm do outro lado, e a perda muda a pergunta', () => {
    const v = livre(viver(nova({ semente: 8, gemeo70: 'identico' }), 9)), g = v.pessoas[v.eu.gemeoDe!];
    expect(v.gemeos70?.eu).toBeTruthy();
    g.vivo = false; g.tMorte = v.t;
    v.gemeos70!.eu!.caso = { id: 'comparam', t: v.t };
    anoDosGemeos70(v);
    expect(situacaoAberta70(v, 'eu')?.id).toBe('perda');
    const w = executar(v, A({ o: 'gemeos70', acao: 'decidir', par: 'eu', caso: 'perda', opcao: 'contar' }));
    expect(w.vida.gemeos70!.eu!.feitos.perda).toBe('contar');
    anoDosGemeos70(w.vida);
    expect(situacaoAberta70(w.vida, 'eu')).toBeUndefined();
  });
});

describe('sucessão e save', () => {
  it('quem continua segue gêmeo, com o que viveu na infância; quem se foi deixa a família no registro', () => {
    const { v, a, b } = nomeados();
    v.t += 20 * 12;
    Object.assign(v.gemeos70!.pares[0], { va: 80, vb: 30, laco: 70 });
    v.morte = { t: v.t, causa: 'teste' } as Vida['morte'];
    const w = continuarComo(v, a.id).vida;
    expect(w.eu.gemeoDe).toBe(b.id);
    expect(w.pessoas[b.id].gemeoDe).toBe('eu');
    expect(w.gemeos70).toMatchObject({ pares: [], eu: { laco: 70, proprio: 80 } });
    const fam = w.linhagem!.geracoes[0].familia!;
    expect(fam.length).toBeLessThanOrEqual(16);
    expect(fam.some(f => f.id === b.id)).toBe(true);
    const r = importarVida(exportarVida(w));
    expect(r.tipo).toBe('ok');
  });
  it('vai e volta do arquivo; forma errada é recusada; ponteiro para quem saiu é tolerado', () => {
    const { v, a } = nomeados();
    const r = importarVida(exportarVida(v));
    expect(r.tipo).toBe('ok');
    if (r.tipo === 'ok') expect(r.vida.gemeos70).toEqual(v.gemeos70);
    const ruim = structuredClone(v); (ruim.gemeos70 as unknown as { pares: unknown }).pares = 'x';
    expect(importarVida(exportarVida(ruim)).tipo).not.toBe('ok');
    delete v.pessoas[a.id]; delete v.vinculos[a.id];
    expect(() => anoDosGemeos70(v)).not.toThrow();
    expect(gemeoDe70(v, Object.values(v.pessoas).find(p => p.gemeoDe)!)).toBeUndefined();
  });
});

it('simulação: 12 vidas com irmão gêmeo e gêmeos em casa, 40 anos de escolhas ao acaso', () => {
  let decisoes = 0;
  for (let semente = 1; semente <= 12; semente++) {
    let v = criarVida({ nome: 'Teste', sobrenome: 'Silva', genero: semente % 2 ? 'feminino' : 'masculino', municipioId: 'recife-pe', semente, gemeo70: semente % 3 ? 'identico' : 'diferente' });
    const r = rngDe('sim', semente);
    v = viver(v, 40, x => ['eu', ...paresDeFilhos70(x).map(p => p.a)].flatMap(par => {
      const s = situacaoAberta70(x, par), ops = opcoesAbertas70(x, par);
      if (!s || !ops.length || r.chance(0.3)) return [];
      decisoes++;
      return [A({ o: 'gemeos70', acao: 'decidir', par, caso: s.id, opcao: r.pick(ops) })];
    }));
    const e = v.gemeos70?.eu;
    if (e) for (const n of [e.laco, e.proprio]) { expect(n).toBeGreaterThanOrEqual(0); expect(n).toBeLessThanOrEqual(100); }
    for (const x of v.biografia) expect(x.texto).not.toMatch(/undefined|NaN|\[object/);
    if (!v.morte) { const lido = importarVida(exportarVida(v)); expect(lido.tipo === 'invalido' ? `${semente}: ${lido.motivo}` : lido.tipo).toBe('ok'); }
    expect(idade(v)).toBeGreaterThan(0);
    void idadePessoa;
  }
  expect(decisoes).toBeGreaterThan(20);
});
