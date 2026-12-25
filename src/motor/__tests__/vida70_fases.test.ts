/** VIDA 70 · a infância, a memória, a lista, a autobiografia e o verificador. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import type { Acao } from '../acoes';
import { disponibilidade, executar } from '../acoes';
import { avancarAno as andar } from '../ano';
import { filhos, idade } from '../nucleo';
import { podeTentar } from '../plausibilidade';
import { clamp, criarRng, hashMisturado } from '../rng';
import { exportarVida, importarVida } from '../save';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { PASSA_NA_LISTA70, passarA70 } from '../sistemas/legado70';
import * as V from '../sistemas/verificar70';
import type { Vida } from '../tipos';
import { BRINCADEIRAS70, CASOS_AMIGO70, MARCAS70, SITUACOES70, TEMAS70 } from '../v70/dadosInfancia70';
import { anoDaInfancia70, brincadeiras70, ofertas70, turmaDe70 } from '../v70/infancia70';
import { MODELOS70 } from '../v70/dadosLista70';
import { abertos70, anoDaLista70, feito70, propostas70 } from '../v70/lista70';
import { anoDoLivro70, capitulos70, dentro70, modo70 } from '../v70/livro70';
import { abertas70, ajudas70, anoDaMemoria70, casoDe70, chance70, quemDecide70 } from '../v70/memoria70';
import { nova as novaBase, responderTudo, viverAte } from './ajuda';
import * as C from './cenarios';

const avancarAno = (v: Vida) => andar(v).vida;
const num = (s: string) => hashMisturado(s) % 1000000;
const nova = (s: string) => novaBase({ semente: num(s) });
const adulto = (i: number, o: { semente: string }) => C.adulto(i, { semente: num(o.semente) });
const comParceiro = (v: Vida, i: number) => { C.comParceiro(v, { idade: i }); return v; };
const comFilho = (v: Vida, i: number) => { C.comFilho(v, i); return v; };

const op = (o: string, x: object): Acao => ({ tipo: 'personalizar', op: { o, ...x } } as unknown as Acao);
const faz = (v: Vida, o: string, x: object): Vida => { const d = disponibilidade(v, op(o, x)); if (!podeTentar(d)) throw new Error(`${JSON.stringify(x)}: ${d.motivo}`); return executar(v, op(o, x)).vida; };
const pode = (v: Vida, o: string, x: object) => podeTentar(disponibilidade(v, op(o, x)));
const crianca = (i: number, semente = 'fases') => { const v = responderTudo(viverAte(nova(semente), i)); v.momento = null; return v; };
const doente = (v: Vida, id: string, fase: 0 | 1 | 2 = 0) => { v.memoria70 = { desde: v.t, casos: [{ id, desde: v.t, fase, passo: 24, prox: v.t + 24, dec: {}, vistos: [] }] }; return v; };

describe('A infância', () => {
  it('tem situações bastantes, com marcas que existem e sem lacuna de texto', () => {
    expect(SITUACOES70.length).toBeGreaterThanOrEqual(30);
    expect(SITUACOES70.filter(s => s.ate <= 6).length).toBeGreaterThanOrEqual(10);
    expect(new Set(SITUACOES70.map(s => s.id)).size).toBe(SITUACOES70.length);
    for (const s of SITUACOES70) {
      expect(s.ops.length).toBeGreaterThanOrEqual(2);
      const usa = JSON.stringify([s.t, s.sobre, s.ops]);
      if (s.n < 1) expect(usa).not.toMatch(/\{a\}|\{oa\}/);
      if (s.n < 2) expect(usa).not.toMatch(/\{b\}|\{ob\}/);
      for (const o of s.ops) if (o[3].marca) expect(MARCAS70[o[3].marca]).toBeTruthy();
    }
    for (const t of TEMAS70) expect(t.f).toHaveLength(12);
    expect(CASOS_AMIGO70.length).toBeGreaterThanOrEqual(6);
  });
  it('em qualquer idade e época há brincadeiras', () => {
    for (const ano of [1900, 1935, 1960, 1990, 2015]) for (let i = 3; i <= 12; i++) expect(BRINCADEIRAS70.filter(b => !b.lugar && !b.pais && i >= b.de && i <= b.ate && ano >= (b.desde ?? 0) && ano <= (b.fim ?? 9999)).length, `${ano}/${i}`).toBeGreaterThanOrEqual(3);
  });
  it('sem descer para brincar, nada muda; descendo, vêm de 3 a 5 crianças de verdade', () => {
    const v0 = crianca(6);
    const copia = structuredClone(v0); anoDaInfancia70(copia); expect(copia).toEqual(v0);
    const v = faz(v0, 'infancia70', { acao: 'descer' });
    const turma = turmaDe70(v);
    expect(turma.length).toBeGreaterThanOrEqual(3); expect(turma.length).toBeLessThanOrEqual(5);
    expect(new Set(turma.map(x => x.jeito)).size).toBe(turma.length);
    expect(v.infancia70!.hoje!.casos).toHaveLength(2);
    expect(pode(v, 'infancia70', { acao: 'descer' })).toBe(false);
  });
  it('resolve o caso uma vez, brinca duas por ano, funda o clubinho e troca figurinhas', () => {
    let v = faz(crianca(7), 'infancia70', { acao: 'descer' });
    const c = v.infancia70!.hoje!.casos[0];
    v = faz(v, 'infancia70', { acao: 'caso', id: c.id, op: 0 });
    expect(v.infancia70!.hoje!.casos[0].feito!.texto).not.toMatch(/[{}]/);
    expect(pode(v, 'infancia70', { acao: 'caso', id: c.id, op: 1 })).toBe(false);
    const b = brincadeiras70(v);
    v = faz(v, 'infancia70', { acao: 'brincar', id: b[0].id }); v = faz(v, 'infancia70', { acao: 'brincar', id: b[1].id });
    expect(pode(v, 'infancia70', { acao: 'brincar', id: b[2].id })).toBe(false);
    v = faz(v, 'infancia70', { acao: 'clube', lugar: 'arvore', regra: 'senha', segredo: 'caixa' });
    v = faz(v, 'infancia70', { acao: 'reunir' }); expect(pode(v, 'infancia70', { acao: 'reunir' })).toBe(false);
    for (let k = 0; k < 4; k++) v = faz(v, 'infancia70', { acao: 'pacote' });
    expect(pode(v, 'infancia70', { acao: 'pacote' })).toBe(false);
    const a = v.infancia70!.album!; expect(a.tem.length + a.rep.length).toBe(12);
    const o = ofertas70(v)[0];
    if (o && a.rep.length) { const n = a.tem.length; v = faz(v, 'infancia70', { acao: 'trocar', com: o.p.id, quer: o.carta }); expect(v.infancia70!.album!.tem.length).toBe(n + 1); }
  });
  it('o amigo imaginário tem o nome dado e vai embora até os 10', () => {
    let v = faz(crianca(4), 'infancia70', { acao: 'amigo', nome: '  Bento <b>  ' });
    expect(v.infancia70!.amigo!.nome).toBe('Bento b');
    v = faz(v, 'infancia70', { acao: 'amigoCaso', op: 0 });
    for (let k = 0; k < 6; k++) v = responderTudo(avancarAno(v));
    expect(idade(v)).toBe(10); expect(v.infancia70!.amigo!.foi).toBeTruthy();
  });
  it('aos 13 fecha, e as marcas voltam na vida adulta, espaçadas', () => {
    const v = faz(crianca(11), 'infancia70', { acao: 'descer' });
    v.infancia70!.marcas = [{ id: 'assume', t: v.t }, { id: 'junta', t: v.t }, { id: 'curioso', t: v.t }];
    for (const { p } of turmaDe70(v)) v.vinculos[p.id].proximidade = 80;
    v.t += 24; anoDaInfancia70(v);
    expect(v.infancia70!.fim).toBe(v.t); expect(v.infancia70!.hoje).toBeUndefined();
    const voltas: number[] = [];
    for (let k = 0; k < 60; k++) { v.t += 12; anoDaInfancia70(v); for (const m of v.infancia70!.marcas) if (m.voltou === v.t) voltas.push(v.t); }
    expect(voltas.length).toBeGreaterThanOrEqual(1);
    for (let k = 1; k < voltas.length; k++) expect(voltas[k] - voltas[k - 1]).toBeGreaterThanOrEqual(48);
  });
});

describe('A memória que falha', () => {
  it('é rara antes dos 75 e gradual', () => {
    expect(chance70(60)).toBe(0); expect(chance70(72)).toBeLessThan(0.01); expect(chance70(92)).toBeLessThanOrEqual(0.1);
    let com = 0; const base = adulto(65, { semente: 'mem' });
    for (let k = 0; k < 300; k++) { const v = { ...structuredClone(base), id: `mem${k}` }; for (let a = 0; a < 25; a++) { v.t += 12; anoDaMemoria70(v); } if (casoDe70(v, 'eu')) com++; }
    expect(com / 300).toBeGreaterThan(0.12); expect(com / 300).toBeLessThan(0.55);
  });
  it('nunca entra nas condições de saúde nem mexe na biografia que já existia', () => {
    const v = doente(comParceiro(adulto(80, { semente: 'mb' }), 78), 'eu');
    const antes = structuredClone(v.biografia), cond = structuredClone(v.corpo.condicoes);
    for (let a = 0; a < 8; a++) { v.t += 12; anoDaMemoria70(v); }
    expect(v.biografia.slice(0, antes.length)).toEqual(antes); expect(v.corpo.condicoes).toEqual(cond);
    expect(casoDe70(v, 'eu')!.fase).toBe(2);
  });
  it('o que você deixou por escrito vale, e a tela sabe quem decidiu e por quê', () => {
    let v = doente(comFilho(comParceiro(adulto(80, { semente: 'me' }), 78), 45), 'eu');
    const f = filhos(v)[0]; v.vinculos[f.id].proximidade = 60;
    v = faz(v, 'memoria70', { acao: 'decidir', caso: 'eu', chave: 'quem', op: f.id });
    v = faz(v, 'memoria70', { acao: 'decidir', caso: 'eu', chave: 'escrito', op: 'perto' });
    expect(quemDecide70(v)).toMatchObject({ porque: 'Você deixou isso por escrito.' });
    for (let a = 0; a < 5; a++) { v.t += 12; anoDaMemoria70(v); }
    const d = casoDe70(v, 'eu')!.dec.casa;
    expect(d).toMatchObject({ op: 'perto', por: f.id }); expect(d.porque).toContain('tinha escrito');
    expect(abertas70(v, casoDe70(v, 'eu')!)).toHaveLength(0);
  });
  it('sem ninguém, quem decide é dito também', () => {
    const v = doente(adulto(82, { semente: 'so' }), 'eu', 2);
    for (const id of Object.keys(v.vinculos)) delete v.vinculos[id];
    v.t += 12; anoDaMemoria70(v);
    expect(casoDe70(v, 'eu')!.dec.casa).toMatchObject({ por: 'assistencia' });
  });
  it('ajuda três vezes por ano, com o que existe', () => {
    let v = doente(comParceiro(adulto(80, { semente: 'aj' }), 78), 'eu');
    v.cartas69 = { diario: [{ t: v.t - 120, idade: 70, texto: 'Choveu e a gente dançou.' }], cartas: [] };
    const ids = ajudas70(v, casoDe70(v, 'eu')!).map(a => a.id);
    expect(ids).toContain('diario'); expect(ids).not.toContain('objeto');
    for (const id of ids.slice(0, 3)) v = faz(v, 'memoria70', { acao: 'ajudar', caso: 'eu', id });
    expect(pode(v, 'memoria70', { acao: 'ajudar', caso: 'eu', id: ids[0] })).toBe(false);
  });
  it('com a mãe: a cuidadora entra nas contas; desligar para tudo sem apagar a biografia', () => {
    let v = adulto(50, { semente: 'mae' });
    const m = C.comParente(v, 'mae', 80, 'feminino', 70).p;
    doente(v, m.id, 1);
    expect(ESPERAS58.some(f => f(v)?.id.startsWith('memoria70:'))).toBe(true);
    v = faz(v, 'memoria70', { acao: 'decidir', caso: m.id, chave: 'cuida', op: 'cuidadora' });
    expect(v.fatos[`paga_cuidadora_${m.id}`]).toBe(v.t);
    const n = v.biografia.length;
    v = faz(v, 'memoria70', { acao: 'desligar' });
    expect(v.memoria70).toMatchObject({ desligada: true, casos: [] }); expect(v.fatos[`paga_cuidadora_${m.id}`]).toBeUndefined(); expect(v.biografia.length).toBeGreaterThanOrEqual(n);
    for (let a = 0; a < 40; a++) { v.t += 12; anoDaMemoria70(v); } expect(v.memoria70!.casos).toHaveLength(0);
    v = faz(v, 'memoria70', { acao: 'ligar' }); expect(v.memoria70!.desligada).toBeUndefined();
  });
});

describe('A lista antes de morrer', () => {
  it('tem 30 modelos ou mais, e o que passa ao filho existe nos dois lados', () => {
    expect(MODELOS70.length).toBeGreaterThanOrEqual(30); expect(new Set(MODELOS70.map(m => m.id)).size).toBe(MODELOS70.length);
    for (const id of Object.keys(PASSA_NA_LISTA70)) expect(MODELOS70.some(m => m.id === id), id).toBe(true);
    for (const m of MODELOS70) expect(m.ir === 'cena' ? !!m.cena : !!m.feito, m.id).toBe(true);
  });
  it('abre aos 60, propõe da vida e risca sozinha o que aconteceu', () => {
    expect(pode(adulto(59, { semente: 'l0' }), 'lista70', { acao: 'comecar' })).toBe(false);
    let v = faz(adulto(66, { semente: 'l1' }), 'lista70', { acao: 'comecar' });
    expect(v.lista70!.itens).toHaveLength(4);
    v.lista70!.itens = [{ id: 'pais_novo', texto: 'Conhecer um país novo', sobre: '', base: V.paisesVisitados70(v).length }];
    expect(feito70(v, v.lista70!.itens[0])).toBe(false);
    v.viagens14 = { paises: { IT: v.t } }; v.t += 12; anoDaLista70(v);
    expect(v.lista70!.itens[0].feito).toBeTruthy();
    v = faz(v, 'lista70', { acao: 'escrever', id: propostas70(v)[0].m.id }); expect(abertos70(v)).toHaveLength(1);
  });
  it('a cena cumpre o item, custa o que diz e tem limite no ano', () => {
    let v = faz(adulto(70, { semente: 'l2' }), 'lista70', { acao: 'comecar' });
    v.financas.conta = 50000;
    v.lista70!.itens = ['sol', 'leitura', 'doar'].map(id => ({ id, texto: id, sobre: '', base: 0 }));
    const antes = v.financas.conta;
    v = faz(v, 'lista70', { acao: 'viver', id: 'sol', op: 0 }); expect(v.financas.conta).toBeLessThan(antes);
    v = faz(v, 'lista70', { acao: 'viver', id: 'leitura', op: 0 });
    expect(pode(v, 'lista70', { acao: 'viver', id: 'doar', op: 0 })).toBe(false);
  });
  it('o que faltou passa a quem prometeu', () => {
    let v = faz(comFilho(adulto(70, { semente: 'l3' }), 40), 'lista70', { acao: 'comecar' });
    const f = filhos(v)[0]; v.vinculos[f.id].proximidade = 70;
    v.lista70!.itens = [{ id: 'arvore', texto: 'Plantar uma árvore', sobre: '', base: 0 }, { id: 'cantar', texto: 'x', sobre: '', base: 0 }];
    v = faz(v, 'lista70', { acao: 'passar', pessoa: f.id });
    const h = structuredClone(adulto(40, { semente: 'l3h' })); passarA70(h, v, f.id, 'Rosa', v.t);
    expect(h.lista70!.herdada).toEqual({ de: 'Rosa', itens: [{ texto: 'Plantar uma árvore' }] });
    const x = faz(h, 'lista70', { acao: 'cumprir', n: 0 }); expect(x.biografia.some(b => b.texto.includes('Fez por Rosa'))).toBe(true);
    const outro = structuredClone(adulto(40, { semente: 'l3h' })); passarA70(outro, v, 'ninguem', 'Rosa', v.t); expect(outro.lista70).toBeUndefined();
  });
});

describe('A autobiografia', () => {
  const autora = () => {
    let v = responderTudo(viverAte(nova('livro'), 24)); v.momento = null;
    comParceiro(v, 24);
    const f = C.comFilho(v, 3).p; C.comNeto(v, f, 1);
    v.eu.tNasc -= 45 * 12; for (const p of Object.values(v.pessoas)) p.tNasc -= 30 * 12;
    v.financas.conta = 90000; return v;
  };
  it('os capítulos têm chave estável; os segredos começam de fora', () => {
    const v = autora(), f = filhos(v)[0];
    v.segredos69 = [{ id: 'sx', t: v.t - 60, tema: 'divida', de: 'eu', sabem: {}, naoDevia: f.id, estado: 'guardado' }];
    const a = capitulos70(v), b = capitulos70(structuredClone(v));
    expect(a.map(c => c.chave)).toEqual(b.map(c => c.chave)); expect(new Set(a.map(c => c.chave)).size).toBe(a.length); expect(a.length).toBeLessThanOrEqual(14);
    expect(modo70(v, a.find(c => c.segredo)!)).toBe('fora');
  });
  it('segredo contado vale como descoberto, e quem está no livro reage', () => {
    let v = autora(); const f = filhos(v)[0];
    v.segredos69 = [{ id: 'sx', t: v.t - 60, tema: 'divida', de: 'eu', sabem: {}, naoDevia: f.id, estado: 'guardado' }];
    v = faz(v, 'livro70', { acao: 'capitulo', chave: 's69:sx', modo: 'contar' });
    expect(dentro70(v).length).toBeGreaterThanOrEqual(3);
    v = faz(v, 'livro70', { acao: 'titulo', titulo: 'Tudo o que ficou' });
    const conta = v.financas.conta;
    v = faz(v, 'livro70', { acao: 'familia' });
    const l = v.livro70!.livros[0];
    expect(l.titulo).toBe('Tudo o que ficou'); expect(v.financas.conta).toBeLessThan(conta);
    expect(v.segredos69![0]).toMatchObject({ estado: 'encerrado' }); expect(v.segredos69![0].sabem[f.id]).toBeTruthy();
    expect(l.reacoes.some(r => r.id === f.id)).toBe(true);
    // Passa na sucessão, e quem herda lê.
    const h = structuredClone(adulto(30, { semente: 'lh' })); passarA70(h, v, 'x', 'Rosa', v.t);
    expect(h.livro70!.familia![0]).toMatchObject({ titulo: 'Tudo o que ficou', de: 'Rosa' });
    expect(faz(h, 'livro70', { acao: 'ler', n: 0 }).livro70!.familia![0].li).toBeTruthy();
  });
  it('a editora responde no ano seguinte, com recusa e com sucesso modesto', () => {
    let sim = 0, nao = 0;
    const base = autora();
    for (let k = 0; k < 40; k++) {
      const v = faz({ ...structuredClone(base), id: `ed${k}` }, 'livro70', { acao: 'editora' });
      expect(pode(v, 'livro70', { acao: 'familia' })).toBe(false);
      v.t += 12; anoDoLivro70(v); const l = v.livro70!.livros[0];
      if (l.situacao === 'publicado') { sim++; expect(l.exemplares).toBeLessThanOrEqual(12000); } else { expect(l.situacao).toBe('recusado'); nao++; }
    }
    expect(sim).toBeGreaterThan(3); expect(nao).toBeGreaterThan(8);
  });
  it('mudar os nomes tira o nome da pessoa do texto', () => {
    let v = autora(); const c = capitulos70(v).find(x => x.pessoas.length)!, nome = v.pessoas[c.pessoas[0]].nome;
    v = faz(faz(v, 'livro70', { acao: 'capitulo', chave: c.chave, modo: 'nomes' }), 'livro70', { acao: 'familia' });
    const t = v.livro70!.livros[0].caps.find(x => x.modo === 'nomes')!; expect(`${t.titulo} ${t.texto}`).not.toContain(nome);
  });
});

describe('O verificador', () => {
  it('lê o estado de verdade', () => {
    const v = adulto(40, { semente: 'vf' });
    expect(V.anosSemCrime70(v)).toBe(28); expect(V.tituloEsportivo70(v)).toBe(false); expect(V.paisesVisitados70(v)).toEqual([]);
    v.viagens14 = { paises: { FR: v.t, BR: v.t } }; expect(V.paisesVisitados70(v)).toEqual(['FR']);
    v.financas.dividas = []; v.financas.conta = 10; expect(V.dividasZeradas70(v)).toBe(true); v.financas.conta = -10; expect(V.dividasZeradas70(v)).toBe(false);
  });
});

describe('Save e simulação', () => {
  it('exporta e importa com tudo; a vida antiga sem os campos segue', () => {
    let v = faz(crianca(6), 'infancia70', { acao: 'descer' }); v = faz(v, 'infancia70', { acao: 'amigo', nome: 'Zu' });
    const r = importarVida(exportarVida(v)); if (r.tipo !== 'ok') throw new Error(r.tipo); const w = r.vida;
    expect(w.infancia70).toEqual(v.infancia70);
    const x = responderTudo(avancarAno(adulto(70, { semente: 'velha' }))); expect(x.lista70).toBeUndefined(); expect(x.livro70).toBeUndefined();
  });
  it('vidas com escolhas ao acaso não quebram e não deixam lacuna no texto', () => {
    const usos: Record<string, number> = {};
    for (let s = 0; s < 14; s++) {
      const r = criarRng(num(`acaso${s}`)), velho = s % 2 === 1;
      let v = velho ? comFilho(comParceiro(adulto(62, { semente: `sim${s}` }), 60), 35) : crianca(3, `sim${s}`);
      for (let ano = 0; ano < (velho ? 25 : 16) && !v.morte; ano++) {
        for (let k = 0; k < 8; k++) {
          const e = v.infancia70, ops: [string, object][] = velho ? [['lista70', { acao: 'comecar' }], ['livro70', { acao: r.chance(0.5) ? 'familia' : 'editora' }]] : [['infancia70', { acao: 'descer' }], ['infancia70', { acao: 'amigo', nome: 'Lua' }], ['infancia70', { acao: 'clube', lugar: 'escada', regra: r.pick(['todos', 'senha', 'prova']), segredo: 'jura' }], ['infancia70', { acao: 'pacote' }], ['infancia70', { acao: 'reunir' }], ['infancia70', { acao: 'amigoCaso', op: r.int(0, 1) }]];
          for (const c of e?.hoje?.casos ?? []) ops.push(['infancia70', { acao: 'caso', id: c.id, op: r.int(0, 1) }]);
          for (const i of v.lista70?.itens ?? []) ops.push(['lista70', { acao: 'viver', id: i.id, op: r.int(0, 1) }]);
          for (const c of v.memoria70?.casos ?? []) { for (const d of abertas70(v, c)) ops.push(['memoria70', { acao: 'decidir', caso: c.id, chave: d.chave, op: r.pick(d.ops).id }]); ops.push(['memoria70', { acao: 'dia', caso: c.id, op: r.int(0, 1) }]); }
          if (velho) for (const c of capitulos70(v)) ops.push(['livro70', { acao: 'capitulo', chave: c.chave, modo: r.pick(['contar', 'nomes', 'fora']) }]);
          const [o, x] = r.pick(ops);
          if (pode(v, o, x)) { v = executar(v, op(o, x)).vida; usos[o] = (usos[o] ?? 0) + 1; }
        }
        v = responderTudo(avancarAno(v));
      }
      const tudo = JSON.stringify([v.infancia70, v.memoria70, v.lista70, v.livro70, v.biografia]);
      expect(tudo).not.toMatch(/\{(a|b|n|o|oa|ob|casa|viz|p|ele)\}|undefined|NaN/);
      expect(clamp(v.mente.felicidade)).toBe(v.mente.felicidade);
    }
    expect(usos.infancia70).toBeGreaterThan(50); expect(usos.lista70).toBeGreaterThan(10); expect(usos.livro70).toBeGreaterThan(10);
  }, 240000);
});
