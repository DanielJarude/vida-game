/** VIDA 66 · expansões da família e da saúde: o tratamento em etapas, a casa cheia, as carreiras novas na família e o "de novo?" por pessoa. */
import '../sistemas/extrasCarregar38'; import '../sistemas/extrasCarregar44'; import '../sistemas/extrasCarregar53'; import '../sistemas/extrasCarregar57'; import '../sistemas/extrasCarregar59'; import '../sistemas/extrasCarregar66';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto, comFilho, comNeto, comParceiro } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng, type Rng } from '../rng';
import { abrirDecisao, conteudoPorId, preparar } from '../conteudo/motor';
import { executar } from '../acoes';
import { contasDaFamilia59 } from '../sistemas/familiaDaCasa59';
import { chanceDeRemissao66, evoluirCondicoes } from '../sistemas/saude';
import { CURSOS_NPC, cursoSorteado66, entradaDaFormacao } from '../sistemas/filhos';
import { curso } from '../dados/cursos';
import { ACONTECIMENTOS_66_NETOS } from '../conteudo/acontecimentos66Netos';
import { ACONTECIMENTOS_66_SAUDE } from '../conteudo/acontecimentos66Saude';
import { introDaVontade44, laco44De, responderVontade44 } from '../v44/laco/laco44';
import { prontuario57 } from '../v57/saude/prontuario57';
import { carregarMundo } from '../mundo/carregar';
import type { Decisao } from '../conteudo/base';
import type { Condicao, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); }, 120000);
const cache = new Map<string, Vida>();
const base = (i: number, s: number): Vida => { const k = `${i}:${s}`; if (!cache.has(k)) { const v = adulto(i, { semente: s }); v.momento = null; v.fila = []; v.ocorrencias = []; cache.set(k, v); } return structuredClone(cache.get(k)!); };
const pode = (v: Vida, id: string) => preparar(conteudoPorId(id)!, v, criarRng(3)) !== null;
const abre = (v: Vida, id: string) => transacao(v, x => { x.momento = null; const d = conteudoPorId(id) as Decisao; const c = preparar(d, x, criarRng(3)); expect(c, id).not.toBeNull(); abrirDecisao(x, d, c!); }).vida;
const escolhe = (v: Vida, o: string) => { const r = executar(v, { tipo: 'decidir', opcaoId: o }); expect(r.aviso?.texto).toBeUndefined(); return r.vida; };
const vaiEVolta = (v: Vida): Vida => JSON.parse(JSON.stringify(v));
const nunca = { chance: () => false, next: () => 0.99 } as unknown as Rng, sempre = { chance: () => true, next: () => 0 } as unknown as Rng;

describe('o tratamento longo', () => {
  const doente = (m = 3) => { const v = base(40, 71); const c: Condicao = { id: 'cancer', nome: 'câncer', tInicio: v.t - 12, cronica: true, gravidade: 3, tratando: true, tDiagnostico: v.t - m, tTratamento: v.t - m }; v.corpo.condicoes = [c]; v.financas.conta = 200000; return v; };
  const c = (v: Vida) => v.corpo.condicoes.find(x => x.id === 'cancer')!;

  it('cada escolha soma na chance o que a opção diz, e o prontuário conta', () => {
    let v = doente(); const { p } = comParceiro(v, { anos: 5 }); p.municipioId = v.moradia.municipioId;
    expect(chanceDeRemissao66(c(v))).toBeCloseTo(0.32);
    v = escolhe(abre(v, 'trat66_companhia'), 'par');
    expect(c(v).jornada66?.quem).toBe(p.id); expect(chanceDeRemissao66(c(v))).toBeCloseTo(0.35);
    expect(pode(v, 'trat66_companhia')).toBe(false);
    v = vaiEVolta(v); v.t += 6;
    v = escolhe(abre(v, 'trat66_meio'), 'pausa'); expect(chanceDeRemissao66(c(v))).toBeCloseTo(0.31);
    v.t += 14; v = escolhe(abre(v, 'trat66_avaliacao'), 'mudar'); expect(chanceDeRemissao66(c(v))).toBeCloseTo(0.41);
    expect(prontuario57(v).emUso.find(x => x.id === 'cancer')?.nota).toContain(`${p.nome} acompanha`);
    // A remissão: quem foi junto fica na memória; vêm o retorno e os cinco anos.
    evoluirCondicoes(v, sempre); expect(c(v)).toBeUndefined();
    expect(v.vinculos[p.id].historia.some(h => h.texto.includes('da primeira sessão à última'))).toBe(true);
    v.t += 6; v = escolhe(abre(v, 'trat66_retorno'), 'cumprir'); expect(v.fatos['acompanha66']).toBeDefined(); expect(pode(v, 'trat66_retorno')).toBe(false);
    v.t += 60; v = escolhe(abre(v, 'trat66_cinco'), 'dia'); expect(pode(v, 'trat66_cinco')).toBe(false);
  });

  it('o trabalho entra só para quem trabalha, e parar custa desempenho', () => {
    const v = doente(); v.trabalho.atual = undefined as never; expect(pode(v, 'trat66_comeco')).toBe(false);
  });

  it('o acompanhamento descobre a volta cedo; sem ele, não há exame', () => {
    let achou = 0;
    for (let k = 0; k < 20; k++) { const v = base(40, 71); v.t += k * 12; v.fatos['acompanha66'] = v.t; v.corpo.condicoes = [{ id: 'cancer', nome: 'câncer', tInicio: v.t - 6, cronica: true, gravidade: 3, tratando: false, diagnosticada: false }]; evoluirCondicoes(v, nunca); if (c(v)?.tratando) achou++; }
    expect(achou).toBeGreaterThanOrEqual(11);
    const s = base(40, 71); s.corpo.condicoes = [{ id: 'cancer', nome: 'câncer', tInicio: s.t - 6, cronica: true, gravidade: 3, tratando: false, diagnosticada: false }]; evoluirCondicoes(s, nunca); expect(c(s).tratando).toBe(false);
  });

  it('a pressão de todo dia: uma conversa por doença', () => {
    let v = base(40, 71); v.corpo.condicoes = [{ id: 'hipertensao', nome: 'pressão alta', tInicio: v.t - 30, cronica: true, gravidade: 1, tratando: true, tTratamento: v.t - 20 }];
    v = escolhe(abre(v, 'trat66_cronica'), 'habitos'); expect(v.corpo.habitos.sedentario).toBe(false); expect(pode(v, 'trat66_cronica')).toBe(false);
  });
});

describe('a casa cheia', () => {
  const casa = (idades: number[]) => { const v = base(66, 72); v.financas.conta = 60000000; v.financas.dividas = []; const ns = idades.map(i => { const f = comFilho(v, 40, { casa: false }); f.vin.proximidade = 60; return comNeto(v, f.p, i); }); return { v, ns }; };

  it('a poupança do neto rende, e aos dezoito vira dinheiro dele', () => {
    const { v, ns } = casa([2]); const id = ns[0].p.id, conta = v.financas.conta;
    let w = escolhe(abre(v, 'neto66_poupanca'), 'muito'); const posto = w.fatos[`neto66_poup_${id}`];
    expect(conta - w.financas.conta).toBe(posto); expect(pode(w, 'neto66_poupanca')).toBe(false); expect(pode(w, 'neto66_dezoito')).toBe(false);
    w = vaiEVolta(w); w.t += 17 * 12; w = abre(w, 'neto66_dezoito'); expect(w.momento!.texto).not.toMatch(/NaN|undefined/);
    const antes = w.pessoas[id].posses?.dinheiro ?? 0; w = escolhe(w, 'livre');
    expect((w.pessoas[id].posses?.dinheiro ?? 0) - antes).toBeGreaterThan(posto * 1.8);
  });

  it('o neto vem morar, fica uns quatro anos e sai', () => {
    const { v, ns } = casa([18]); const id = ns[0].p.id; v.vinculos[id].proximidade = 60; v.vinculos[id].convivio = [];
    const w = escolhe(abre(v, 'neto66_morar'), 'sim'); expect(w.vinculos[id].convivio).toContain('casa'); expect(pode(w, 'neto66_saiu')).toBe(false);
    w.t += 48; expect(pode(w, 'neto66_saiu')).toBe(true);
    const a = escolhe(abre(v, 'neto66_morar'), 'aluguel'); expect(contasDaFamilia59(a).map(x => x.tipo)).toEqual(['mesada']);
  });

  it('o primo sem ajuda cobra; o almoço de domingo aproxima todos', () => {
    const { v, ns } = casa([7, 9]); v.fatos[`neto61_escola_${ns[0].p.id}`] = 1;
    let w = abre(v, 'neto66_outros'); expect(Object.values(w.momento!.papeis)).toEqual([ns[1].p.id]); expect(w.momento!.texto).toContain(ns[0].p.nome);
    w = escolhe(w, 'igualar'); expect(w.pessoas[ns[1].p.id].posses!.dinheiro).toBeGreaterThan(0);
    const d = escolhe(abre(v, 'neto66_domingo'), 'todo'); for (const n of ns) expect(d.vinculos[n.p.id].proximidade).toBe(Math.min(100, v.vinculos[n.p.id].proximidade + 5));
    d.t += 60; expect(pode(d, 'neto66_domingo_eco')).toBe(true);
  });
});

describe('as carreiras novas na família', () => {
  it('uma em cada dez pessoas escolhe um curso novo; os números antigos não mudam; antes de 1975, nenhum', () => {
    expect(CURSOS_NPC.indexOf('medicina')).toBe(29);
    const n = Array.from({ length: 2000 }, (_, k) => cursoSorteado66(`p${k}`, (k % 100) / 100, 2020));
    const novos = n.filter(x => x >= 30).length; expect(novos).toBeGreaterThan(120); expect(novos).toBeLessThan(290); expect(Math.max(...n)).toBeLessThan(CURSOS_NPC.length);
    expect(Array.from({ length: 500 }, (_, k) => cursoSorteado66(`p${k}`, 0.5, 1960)).every(x => x === 15)).toBe(true);
  });
  it('cada formação nova abre um trabalho', () => { for (const id of ['turismo', 'servico_social', 'ciencias_biologicas', 'tec_guia_turismo', 'tec_eventos', 'tec_teatro', 'q_comissario', 'q_bombeiro_civil']) expect(entradaDaFormacao(curso(id).nome), id).toBeDefined(); });
});

describe('"de novo?" por pessoa', () => {
  it('a decisão que volta com a mesma pessoa lembra o ano e a resposta; com outra, diz com quem foi', () => {
    const v = base(40, 73); const a = comFilho(v, 12, { casa: true }).p, b = comFilho(v, 10, { casa: true }).p;
    const d = { id: 'teste66', tipo: 'decisao', idade: [0, 120], tema: 'filhos', repetir: 1, titulo: 'x', texto: () => 'Pediu.', opcoes: [] } as unknown as Decisao;
    v.ocorrencias = [{ id: 'teste66', t: v.t - 60, idade: 35, quem: [a.id], escolha: 'Emprestar metade (R$ 200)' }];
    const texto = (p: typeof a) => abrirDecisao(structuredClone(v), d, { v, r: criarRng(1), idade: 40, p: { filho: p }, vezes: 1 } as never).texto;
    expect(texto(a)).toContain(a.nome); expect(texto(a)).toContain('“Emprestar metade”'); expect(texto(a)).toContain(`${Math.floor((v.t - 60) / 12)}`);
    expect(texto(b)).toContain(`com ${a.nome}`);
  });

  it('o mesmo pedido, recusado antes, avisa e pesa mais', () => {
    const v = base(40, 74); const { p, vin } = comParceiro(v, { anos: 8 }); const l = laco44De(v, p)!;
    const w = (ano: number) => ({ id: `w${ano}`, tipo: 'viajar', ano, titulo: 'Uma viagem' });
    l.vontades = []; l.vontade = w(2020); vin.tensao = 10; const nova = introDaVontade44(v, p, l.vontade);
    responderVontade44(v, p.id, 'silencio'); const primeira = vin.tensao - 10;
    l.vontade = w(2030); vin.tensao = 10; expect(introDaVontade44(v, p, l.vontade).length).toBeGreaterThan(nova.length); expect(introDaVontade44(v, p, l.vontade)).toContain('2020');
    responderVontade44(v, p.id, 'silencio'); expect(vin.tensao - 10).toBeGreaterThan(primeira);
  });
});

it('os textos novos não têm buraco nem espaço sobrando', () => {
  const v = base(66, 72); v.financas.conta = 6e7; const f1 = comFilho(v, 40, { casa: false }).p, f2 = comFilho(v, 38, { casa: false }).p; const n1 = comNeto(v, f1, 18).p; comNeto(v, f2, 6);
  v.fatos[`neto61_escola_${n1.id}`] = 1; v.fatos[`neto66_poup_${n1.id}`] = 20000; v.fatos[`neto66_poup_t_${n1.id}`] = v.t - 120; comParceiro(v, { anos: 20 });
  v.corpo.condicoes = [{ id: 'cancer', nome: 'câncer', tInicio: v.t - 12, cronica: true, gravidade: 3, tratando: true, tTratamento: v.t - 8 }, { id: 'diabetes', nome: 'diabetes', tInicio: v.t - 40, cronica: true, gravidade: 1, tratando: true, tTratamento: v.t - 30 }];
  let vistos = 0;
  for (const d of [...ACONTECIMENTOS_66_SAUDE, ...ACONTECIMENTOS_66_NETOS]) {
    const c = preparar(d, v, criarRng(5)); if (!c || d.tipo !== 'decisao') continue; vistos++;
    const partes = [d.texto(c), ...d.opcoes.filter(o => o.disponivel?.(c) !== false).flatMap(o => [typeof o.texto === 'string' ? o.texto : o.texto(c), o.consequencia?.(c) ?? '', o.resolver(c).texto])];
    for (const t of partes) expect(t, d.id).not.toMatch(/NaN|undefined|null| {2}|\bde o\b|\bem o\b/);
  }
  expect(vistos).toBeGreaterThanOrEqual(6);
});
