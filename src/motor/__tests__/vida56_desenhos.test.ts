/**
 * VIDA 56 · fase 5, o desenho que muda: cada um dos sete desenhos das seis áreas da auditoria muda quando o estado que
 * a decisão altera muda; nenhum parece botão; e a decisão de verdade (a ação do jogo) chega ao desenho.
 */
import '../sistemas/extrasCarregar38';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { Arquibancada56, Carteira56, Estacao56, Planta56, Prancheta56, Quadro56, Rua56, type NoCampo56, type Planta56Props, type Rua56Props } from '../../ui/v56/Desenhos56';
import { adulto } from './cenarios';
import { executar } from '../acoes';
import type { Vida } from '../tipos';
const ok = (v: Vida, a: Parameters<typeof executar>[1]) => executar(v, a).vida;
import { feitosDoAnoLetivo56, verbosDaFormacao } from '../sistemas/naFormacao';

const h = <P extends object>(c: (p: P) => unknown, p: P) => renderToStaticMarkup(createElement(c as never, p as never));
const semBotao = (s: string) => expect(s).not.toMatch(/<button|onclick|cursor:\s*pointer|role="button"/i);

describe('VIDA 56 · o desenho que muda', () => {
  it('o técnico: o desenho tático, a braçadeira, o escalado à mão, o garoto e o barrado aparecem na prancheta', () => {
    const time = (def: number, meio: number, ata: number): NoCampo56[] => [
      { id: 'g', nome: 'Gil', posicao: 'goleiro' },
      ...Array.from({ length: def }, (_, k) => ({ id: `d${k}`, nome: `Zé ${k}`, posicao: 'defesa' as const })),
      ...Array.from({ length: meio }, (_, k) => ({ id: `m${k}`, nome: `Meia ${k}`, posicao: 'meio' as const })),
      ...Array.from({ length: ata }, (_, k) => ({ id: `a${k}`, nome: `Nove ${k}`, posicao: 'ataque' as const }))
    ];
    const a = h(Prancheta56, { desenho: '4-3-3', onze: time(4, 3, 3), barrados: [], banco: 7 });
    const b = h(Prancheta56, { desenho: '3-5-2', onze: time(3, 5, 2), barrados: [], banco: 7 });
    expect(a).toContain('data-prancheta56="4-3-3"');
    expect(b).toContain('data-prancheta56="3-5-2"');
    expect(a).not.toBe(b);
    const t = time(4, 3, 3); t[2].capitao = true; t[6].escalado = true; t[9].garoto = true;
    const c = h(Prancheta56, { desenho: '4-3-3', onze: t, barrados: ['Tonho Silva'], banco: 6 });
    expect(c).toContain('data-capitao56="d1"');
    expect(c).toContain('data-escalados56="1"');
    expect(c).toContain('data-garotos56="1"');
    expect(c).toContain('data-barrados56="1"');
    expect(c).toContain('Tonho');
    expect(a).toContain('data-capitao56=""');
    semBotao(c);
    const f = h(Arquibancada56, { status: 'fica', gritos: 4, vaias: 0 }), x = h(Arquibancada56, { status: 'burro', gritos: 0, vaias: 5 });
    expect(f).toContain('FICA, PROFESSOR!'); expect(x).toContain('FORA!');
    expect(h(Arquibancada56, { status: 'paciente', gritos: 0, vaias: 0 })).not.toContain('<text');
    semBotao(f);
  });

  it('os e-sports: o foco de treino, a equipe, os troféus e a rotina mudam a estação', () => {
    const base = { profissional: false, titulos: 0, intensidade: 1, encerrada: false };
    const focos = (['mecanica', 'estrategia', 'equipe', 'mental', 'descanso'] as const).map(foco => h(Estacao56, { ...base, foco }));
    expect(new Set(focos).size).toBe(5);
    expect(h(Estacao56, base)).toContain('data-estacao56="sem"');
    expect(h(Estacao56, { ...base, equipe: 'Os Lobos', titular: false })).toContain('data-equipe56="reserva"');
    expect(h(Estacao56, { ...base, equipe: 'Os Lobos', titular: true })).toContain('data-equipe56="titular"');
    expect(h(Estacao56, { ...base, titulos: 3 })).toContain('data-trofeus56="3"');
    expect(h(Estacao56, { ...base, intensidade: 0 })).toContain('poeira no teclado');
    expect(h(Estacao56, { ...base, profissional: true })).toContain('data-pro56="1"');
    expect(h(Estacao56, { ...base, encerrada: true, titulos: 2 })).toContain('estação desligada');
    semBotao(focos[0]);
  });

  it('o ofício (v16): cada cartão vai para a coluna do estado dele; o clipe do preparo, o recurso e o combinado do ano aparecem', () => {
    const q = h(Quadro56, { cartoes: [
      { id: '1', estado: 'aberto' }, { id: '2', estado: 'aceito' }, { id: '3', estado: 'andamento', preparo: true },
      { id: '4', estado: 'resolvido', bom: true }, { id: '5', estado: 'resolvido', bom: false, recurso: true }, { id: '6', estado: 'recusado' }
    ], plano: 'exigente', feitosBons: 4, feitosMaus: 1 });
    for (const x of ['data-abertos56="1"', 'data-andamento56="2"', 'data-bem56="1"', 'data-mal56="1"', 'data-recusados56="1"', 'data-preparo56="1"', 'data-plano56="exigente"']) expect(q).toContain(x);
    expect(q).toContain('este ano: exigente');
    const vazio = h(Quadro56, { cartoes: [], feitosBons: 0, feitosMaus: 0 });
    expect(vazio).toContain('o quadro do ano vazio');
    expect(vazio).toContain('ainda sem combinado');
    semBotao(q);
  });

  it('os estudos: a dedicação, a nota e cada coisa feita no ano letivo aparecem na carteira', () => {
    const d = (p: Partial<Parameters<typeof Carteira56>[0]>) => h(Carteira56, { postura: 'normal', desempenho: 60, feitos: [], faculdade: false, ...p });
    expect(d({ postura: 'dedicada' })).toContain('5 livros');
    expect(d({ postura: 'relaxada' })).toContain('1 livro ');
    expect(d({ desempenho: 90 })).toContain('data-nota56="A"');
    expect(d({ desempenho: 30 })).toContain('data-nota56="D"');
    const todos = ['estudar', 'professor', 'festa', 'matar', 'colar', 'grupo', 'projeto', 'congresso', 'bolsa_atleta'] as const;
    const um = todos.map(f => d({ feitos: [f] }));
    expect(new Set(um).size).toBe(todos.length);
    for (const x of um) expect(x.length).toBeGreaterThan(d({}).length);
    expect(d({ feitos: ['matar'] })).toContain('FALTA');
    expect(d({ faculdade: true })).toContain('na faculdade');
    semBotao(um[0]);
  });

  it('os estudos, de ponta a ponta: a ação do ano letivo chega ao desenho', () => {
    const v = adulto(15, { semente: 44 });
    expect(feitosDoAnoLetivo56(v)).toEqual([]);
    expect(verbosDaFormacao(v).map(x => x.oque)).toContain('estudar');
    const y = ok(v, { tipo: 'formacao', oque: 'estudar' });
    expect(feitosDoAnoLetivo56(y)).toEqual(['estudar']);
    const antes = h(Carteira56, { postura: v.educacao.postura, desempenho: v.educacao.basica!.desempenho, feitos: feitosDoAnoLetivo56(v), faculdade: false });
    const depois = h(Carteira56, { postura: y.educacao.postura, desempenho: y.educacao.basica!.desempenho, feitos: feitosDoAnoLetivo56(y), faculdade: false });
    expect(depois).toContain('data-letivo56="estudar"');
    expect(depois).not.toBe(antes);
    // No ano seguinte a marca some: vale o ano letivo.
    y.t = (Math.floor(y.t / 12) + 1) * 12;
    expect(feitosDoAnoLetivo56(y)).toEqual([]);
  });

  it('o submundo: o calor, a exposição, o nome, a equipe, as dívidas e o medo mudam a rua', () => {
    const base: Rua56Props = { calor: 0, medo: 0, exposicao: 0, rep: 0, soltos: 0, presos: 0, dividas: 0, investigado: false, preso: false };
    const d = (p: Partial<Rua56Props>) => h(Rua56, { ...base, ...p });
    expect(d({})).toContain('data-viaturas56="0"');
    expect(d({ calor: 30 })).toContain('data-viaturas56="1"');
    expect(d({ calor: 80 })).toContain('data-viaturas56="3"');
    expect(d({ exposicao: 50 })).toContain('data-janelas56="4"');
    expect(d({ rep: 80 })).toContain('data-muro56="3"');
    expect(d({ soltos: 3, presos: 1 })).toContain('data-presos56="1"');
    expect(d({ dividas: 2 })).toContain('data-dividas56="2"');
    expect(d({ medo: 70 })).toContain('data-cortina56="fechada"');
    expect(d({ investigado: true })).toContain('carro descaracterizado');
    expect(d({ preso: true })).toContain('data-rua56="cela"');
    const todos = [d({}), d({ calor: 30 }), d({ exposicao: 50 }), d({ rep: 80 }), d({ soltos: 3 }), d({ dividas: 2 }), d({ medo: 70 }), d({ investigado: true }), d({ preso: true })];
    expect(new Set(todos).size).toBe(todos.length);
    semBotao(todos[1]);
  });

  it('as empresas: as unidades, as linhas, a qualidade, o preço, a diretoria, a dívida e a crise mudam a planta', () => {
    const base: Planta56Props = { unidades: 1, nomeUnidade: 'fábrica', ativos: 1, emDesenvolvimento: 0, qualidade: 50, preco: 'medio', diretoria: [], gestao: 'propria', delegado: false, divida: false, caixa: 1000, estado: 'operando', obras: 0 };
    const d = (p: Partial<Planta56Props>) => h(Planta56, { ...base, ...p });
    const variantes = [d({}), d({ unidades: 3 }), d({ ativos: 4 }), d({ emDesenvolvimento: 2 }), d({ qualidade: 85 }), d({ preco: 'alto' }), d({ preco: 'popular' }), d({ diretoria: ['finanças'] }), d({ gestao: 'contratada' }), d({ delegado: true }), d({ divida: true }), d({ caixa: -5 }), d({ estado: 'em_crise' }), d({ estado: 'encerrada' }), d({ obras: 1 })];
    expect(new Set(variantes).size).toBe(variantes.length);
    expect(d({ unidades: 3 })).toContain('3 fábricas');
    expect(d({ qualidade: 85 })).toContain('data-estrelas56="3"');
    expect(d({ gestao: 'contratada' })).toContain('a sua cadeira vazia');
    expect(d({ divida: true })).toContain('data-divida56="1"');
    expect(d({ unidades: 9 })).toContain('desenhadas seis');
    semBotao(variantes[3]);
  });
});
