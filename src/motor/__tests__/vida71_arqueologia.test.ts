/** VIDA 71 · a arqueologia: oito casas, oito conversas antes de partir; os onze sítios jogados até o fim; a peça nunca vira posse; o tempo resolve sozinho. */
import { beforeAll, describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { carregarMundo } from '../mundo/carregar';
import { cidadesDoPais } from '../dados/lugares';
import { adulto, comFilho, comParceiro, comParente, pessoaNova, sozinho } from './cenarios';
import { responderTudo, nova, viverAte } from './ajuda';
import type { Vida } from '../tipos';
import { carregarEras } from '../eras/paises/carregar';
import { anoDe } from '../tempo';
import { criarRng, rngDe } from '../rng';
import { avancarAno } from '../ano';
import { disponibilidade, executar } from '../acoes';
import { curso, CURSOS } from '../dados/cursos';
import { ocupacao } from '../dados/ocupacoes';
import { CURSOS_NO_TEMPO, OCUPACOES_DESDE } from '../eras/base/profissoes';
import { contratar, elegibilidade, encerrarEmprego } from '../sistemas/trabalho';
import { adotarPet } from '../sistemas/pets';
import { vincular } from '../pessoas';
import { esperas58 } from '../sistemas/ganchos58';
import { casaVista71, ctxArq71, destinos71, escolhas71, estadoArq71, faltaPartir71, ofertasArq71, pecaDe71, proximoArq71, terminado71, type Exp71 } from '../v71/arqueologia71';
import { CASA71, LIGA71 } from '../v71/dados/casaArq71';
import { emQ71, SITIOS71, sitio71 } from '../v71/dados/sitios71';
import { dizer70 } from '../v70/dados/molde70';
import { DEGRAUS_ARQ71 } from '../dados/ocupacoes71';

beforeAll(async () => { await carregarMundo(); await carregarEras(); }, 120000);
const op = (o: object) => ({ tipo: 'personalizar', op: { o: 'arqueologia71', ...o } } as never);
const agir = (v: Vida, o: object) => executar(v, op(o)).vida;
const pode = (v: Vida, o: object) => ['permitido', 'improvavel', 'irregular'].includes(disponibilidade(v, op(o)).grau);
const ano = (v: Vida) => { const t = v.t; for (let k = 0; k < 6 && v.t === t; k++) v = responderTudo(avancarAno(v).vida); v.momento = null; return v; };
const arq = (s: number, i = 38, degrau = 2, area: 'arqueologia' | 'historia' = 'arqueologia', cidade = 'sao-paulo-sp'): Vida => {
  const v = adulto(i, { semente: s, municipioId: cidade }); sozinho(v); for (const x of Object.values(v.vinculos)) x.convivio = x.convivio.filter(c => c !== 'casa');
  v.momento = null; delete (v as { fila?: unknown }).fila; v.financas.conta = 400000; v.trabalho.experiencia['arqueologia'] = 160;
  v.educacao.escolaridade = 'superior'; v.educacao.concluidos.push({ cursoId: area, nome: area, nivel: 'superior', area, tFim: v.t - 24, instituicao: 'x' } as never);
  contratar(v, rngDe(v.id, 'teste'), ocupacao(DEGRAUS_ARQ71[degrau]), 'oportunidade'); return v;
};
/** Quem já coordena, numa época. */
const antiga = (anoV: number, s = 21): Vida => {
  let v = viverAte(nova({ semente: s, municipioId: 'sao-paulo-sp', ano: anoV - 40, era: true }), 40); while (v.morte) v = viverAte(nova({ semente: ++s, municipioId: 'sao-paulo-sp', ano: anoV - 40, era: true }), 40); sozinho(v); for (const x of Object.values(v.vinculos)) x.convivio = x.convivio.filter(c => c !== 'casa'); // VIDA 77: viva, e sem ninguém em casa (como em `arq`)
  v.momento = null; delete (v as { fila?: unknown }).fila; v.financas.conta = 400000; v.trabalho.experiencia['arqueologia'] = 160;
  v.educacao.escolaridade = 'superior'; v.educacao.concluidos.push({ cursoId: 'historia', nome: 'História', nivel: 'superior', area: 'historia', tFim: v.t - 24, instituicao: 'x' } as never);
  contratar(v, rngDe(v.id, 'teste'), ocupacao(DEGRAUS_ARQ71[2]), 'oportunidade'); return v;
};
const casa = (v: Vida, modeloId: string, tipo = 'aluguel') => { v.moradia = { ...v.moradia, tipo: tipo as never, modeloId }; return v; };
const amigo = (v: Vida) => { const p = pessoaNova(v, 40, 'feminino'); vincular(v, p, { origem: 'trabalho', proximidade: 75, estagio: 'amigo' }); return p; };
const pet = (v: Vida, especie: 'cachorro' | 'gato', nome: string) => adotarPet(v, criarRng(1), { especie, nome, genero: 'masculino', idade: 3, porte: 'medio', jeito: 'calmo', historia: '' } as never, 'abrigo');
const VIDAS: Record<string, () => Vida> = {
  so: () => casa(arq(1), 'casa_2q', 'propria'), soComCao: () => { const v = casa(arq(2), 'casa_2q'); pet(v, 'cachorro', 'Thor'); amigo(v); return v; }, soComGato: () => { const v = casa(arq(3), 'kitnet'); pet(v, 'gato', 'Mimo'); return v; },
  casalBebe: () => { const v = casa(arq(4), 'casa_2q'); comParceiro(v); comFilho(v, 1); return v; }, maeSo: () => { const v = casa(arq(5), 'apto_2q'); comFilho(v, 1); return v; },
  crianca: () => { const v = casa(arq(6), 'casa_3q'); comParceiro(v); comFilho(v, 8); return v; }, jovem: () => { const v = casa(arq(7, 45), 'apto_2q'); comFilho(v, 15); return v; },
  casal: () => { const v = casa(arq(8), 'casa_2q'); comParceiro(v); return v; }, avo: () => { const v = casa(arq(9), 'casa_2q'); comParente(v, 'avo', 86, 'feminino').vin.convivio = ['casa']; return v; }, velha: () => casa(arq(10, 61), 'casa_2q', 'propria')
};
const RUIM = /[{}—]|undefined|NaN/;
const aceita = (v: Vida, s?: string) => { v = agir(v, { acao: 'aceitar', s: s ?? ofertasArq71(v)[0].id }); expect(v.arqueologia71?.exp).toBeTruthy(); return v; };
function prepara(v: Vida, verba = 'edital', eq = ['chao', 'aj']): Vida {
  v = agir(v, { acao: 'verba', k: verba }); v = agir(v, { acao: 'licenca', op: 0 }); const c = casaVista71(v, 'casa'); if (c) v = agir(v, { acao: 'casa', op: c.ops[0].i });
  for (const k of eq) v = agir(v, { acao: 'equipe', k }); expect(faltaPartir71(v)).toEqual([]); v = agir(v, { acao: 'partir' }); expect(v.arqueologia71!.exp!.et).toBe(1); return v;
}
const exp = (v: Vida): Exp71 => v.arqueologia71!.exp!;
/** Cava onde há sinal, com a ferramenta que não quebra; responde o que chega. */
function escava(v: Vida): Vida {
  for (let n = 0; n < 60; n++) {
    const x = exp(v), S = sitio71(x.s)!;
    if (x.ev) { const l = x.ev === 'liga' ? casaVista71(v, 'liga')!.ops.map(o => o.i) : escolhas71(v).map((_, k) => k); const k = l.find(i => pode(v, { acao: 'evento', op: i })); expect(k, `${x.s} ${x.ev}`).toBeDefined(); v = agir(v, { acao: 'evento', op: k }); expect(exp(v).ev).not.toBe(x.ev); continue; }
    if (x.dias <= 0) break;
    const alvo = Array.from({ length: 12 }, (_, q) => q).filter(q => !terminado71(x, q)).map(q => ({ q, id: emQ71(S, q, x.fundo[q]) })).sort((a, b) => +!!b.id - +!!a.id)[0]; if (!alvo) break;
    const f = Math.min(x.dias, alvo.id ? S.ACH[alvo.id].dur : 1); v = agir(v, { acao: 'cavar', q: alvo.q, f });
  }
  return v;
}
function termina(v: Vida, dest: string[], certo = true): Vida {
  v = agir(v, { acao: 'fechar' }); const S = sitio71(exp(v).s)!;
  for (const p of S.PERG) { const x = exp(v), h = certo ? p.certa : p.ops.find(o => o[0] !== p.certa && o[0] !== 'nao')![0]; v = agir(v, { acao: 'escrever', p: p.id, h, pr: p.vale.filter(k => x.tem[k]).slice(0, 3) }); expect(exp(v).escrito[p.id]).toBeTruthy(); }
  v = agir(v, { acao: 'fechar' }); v = agir(v, { acao: 'visitar', k: S.dono }); v = agir(v, { acao: 'visitar', k: Object.keys(S.gente).find(k => k !== S.dono && k !== S.rico) });
  const d = dest.find(k => pode(v, { acao: 'destino', k }))!; v = agir(v, { acao: 'destino', k: d }); const x = exp(v);
  return agir(v, { acao: 'abrir', sala: S.PERG.map(p => p.vale.find(k => x.tem[k])).filter((k, i, l): k is string => !!k && l.indexOf(k) === i) });
}

describe('os sítios', () => {
  it('onze lugares em dez países, sem duas coisas no mesmo quadrado e sem texto quebrado', () => {
    expect(SITIOS71).toHaveLength(11); expect(new Set(SITIOS71.map(s => s.pais)).size).toBe(10);
    for (const S of SITIOS71) {
      const lugares = [...Object.values(S.ACH).map(a => `${a.q}-${a.c}`), ...Object.keys(S.FALSOS), `${S.esp.q}-${S.esp.c}`]; expect(new Set(lugares).size, S.id).toBe(lugares.length);
      for (const a of Object.values(S.ACH)) if (a.dur > 1) expect(a.mal, `${S.id} ${a.n}`).toBeTruthy();
      expect([...S.ordem].sort().every(k => S.ACH[k]), S.id).toBe(true); for (const k of [S.meio.perde[0], S.meio.mal2[0]]) expect(S.ACH[k], S.id).toBeTruthy();
      expect(Object.keys(S.gente).every(k => S.nomes[k])).toBe(true); expect(S.nomes[S.aj.k]).toBeTruthy(); expect(Object.keys(S.gente)).toHaveLength(3);
      for (const p of S.PERG) { expect(p.vale.every(k => S.ACH[k])).toBe(true); expect(p.ops.some(o => o[0] === p.certa)).toBe(true); for (const o of p.ops) if (o[0] !== p.certa && o[0] !== 'nao') expect(p.errada[o[0]], `${S.id} ${p.id}`).toBeTruthy(); }
      for (const y of [S.desde, 1961, 2026]) expect(dizer70(JSON.stringify(S).replace(/[{}](?![0-9])/g, m => (m === '{' ? '(' : ')')).replace(/\{(\d{4}\?[^)]*)\)/g, '{$1}'), { gente: {}, ano: y })).not.toMatch(/—|undefined|\{/);
      for (const e of [...S.esp.ops, ...S.meio.ops]) expect(e.msg !== undefined && e.log).toBeTruthy(); expect(S.esp.ops.some(e => e.dias <= 1 && !e.pede)).toBe(true);
    }
  });
});

describe('a época dos sítios', () => {
  const ids = (anoV: number, feitas: string[] = []) => { const v = antiga(anoV); v.arqueologia71 = { ...estadoArq71(v), feitas: feitas.map(s => ({ s, t: v.t - 60, bem: true, conf: 50, hist: 50, sala: [], tem: {}, temas: 0, gasto: 0, verba: 'edital' as const })) }; return ofertasArq71(v).map(s => s.id); };
  it('de 1936 a 1965 há convite de fora; na guerra, não; e a carta de época não chega hoje', () => {
    expect(ids(1937)).toEqual(['barra', 'brejo']); expect(ids(1942)).toEqual(['barra']); expect(ids(1942, ['barra'])).toEqual([]);
    expect(new Set(ids(1956, ['barra', 'serra']))).toEqual(new Set(['brejo', 'cinza'])); expect(ids(1964, ['barra', 'serra', 'brejo', 'cinza'])).toEqual(['cais']);
    const hoje = arq(8); for (const S of SITIOS71.filter(s => s.ate)) expect(anoDe(hoje.t)).toBeGreaterThan(S.ate!); expect(ofertasArq71(hoje).some(s => s.ate)).toBe(false);
  });
});

describe('a carreira', () => {
  it('o curso próprio e o de História abrem a vaga; a época vale', () => {
    expect(CURSOS.some(c => c.id === 'arqueologia')).toBe(true); expect(curso('historia').area).toBe('historia'); expect(CURSOS_NO_TEMPO.arqueologia.desde).toBe(1975); expect(OCUPACOES_DESDE.arqueologo.desde).toBe(1935);
    for (const a of ['arqueologia', 'historia'] as const) expect(JSON.stringify(elegibilidade(arq(1, 30, 0, a), ocupacao('arqueologo')))).toContain('"permitido"');
    const v = adulto(30, { semente: 3 }); expect(elegibilidade(v, ocupacao('arqueologo')).grau).not.toBe('permitido'); expect(pode(v, { acao: 'aceitar', s: 'barra' })).toBe(false); expect(ofertasArq71(arq(1, 30, 0))).toEqual([]);
  });
  it('quem acabou de se formar dirige perto; quem coordena vai longe; em outro país, o de casa vem primeiro', () => {
    expect(ofertasArq71(arq(1, 30, 1)).map(s => s.pais)).toEqual(['BR']); const l = ofertasArq71(arq(1)); expect(l).toHaveLength(2);
    const mx = arq(4, 38, 1, 'arqueologia', cidadesDoPais('MX')[0].id); expect(ofertasArq71(mx)[0].id).toBe('lago');
    const cedo = arq(1); cedo.t -= (Math.floor(cedo.t / 12) - 1940) * 12; cedo.eu.tNasc = cedo.t - 38 * 12; expect(ofertasArq71(cedo).every(s => s.desde <= 1941)).toBe(true);
  });
});

describe('oito casas, oito conversas', () => {
  it('a pergunta antes de partir nasce de quem mora ali, e nenhuma escolha é impossível', () => {
    const vistos: Record<string, string> = {};
    for (const [k, f] of Object.entries(VIDAS)) { const v = aceita(f()), c = casaVista71(v, 'casa'); expect(c, k).toBeTruthy(); vistos[k] = exp(v).casa!.id; for (const t of [c!.titulo, c!.sobre, c!.texto, ...c!.ops.flatMap(o => [o.rotulo, o.ef])]) expect(t, k).not.toMatch(RUIM); for (const o of c!.ops) expect(pode(v, { acao: 'casa', op: o.i }), `${k} ${o.rotulo}`).toBe(true); }
    expect(new Set(Object.values(vistos)).size).toBeGreaterThanOrEqual(7);
    expect(vistos.maeSo).toBe('bebe_so'); expect(vistos.so).not.toMatch(/bebe|amor|crianca|cachorro/); expect(['cachorro_so', 'lingua', 'velho_longe']).toContain(vistos.soComCao); expect(vistos.casal).not.toMatch(/bebe|crianca|so$/);
  });
  it('cada situação do catálogo só vale na vida dela, com ao menos duas escolhas, e o texto fecha', () => {
    let testadas = 0;
    for (const [k, b] of Object.entries(VIDAS).map(([k, f]) => [k, aceita(f())] as const)) for (const [qual, l] of [['casa', CASA71], ['liga', LIGA71]] as const) for (const d of l) {
      const v = structuredClone(b), c = ctxArq71(v, sitio71(exp(v).s)); if ((d.quando && !d.quando(c)) || (d.quem && !d.quem(c))) continue;
      const q = d.quem?.(c)?.id; exp(v)[qual] = { id: d.id, ...(q ? { q } : {}) }; const x = casaVista71(v, qual)!; testadas++;
      expect(x.ops.length, `${k} ${d.id}`).toBeGreaterThanOrEqual(2); for (const t of [x.titulo, x.sobre, x.texto, ...x.ops.flatMap(o => [o.rotulo, o.ef])]) expect(t, `${k} ${d.id}`).not.toMatch(RUIM);
      if (/amor|_par/.test(d.id)) expect(c.amor, `${k} ${d.id}`).toBeTruthy(); if (!c.amigo) expect(x.ops.map(o => o.rotulo).join()).not.toMatch(/(^|\s)m(\s|$)/);
      for (const o of x.ops) { const w = structuredClone(v); exp(w)[qual]!.op = o.i; expect(casaVista71(w, qual)!.dito, `${k} ${d.id}`).not.toMatch(RUIM); }
    }
    expect(testadas).toBeGreaterThan(25);
  });
  it('levar alguém muda a temporada e fica na lembrança', () => {
    let v = aceita(VIDAS.jovem()); const filho = ctxArq71(v).jovem!; exp(v).casa = { id: 'jovem_vem', q: filho.id }; const p = v.vinculos[filho.id].proximidade, conta = v.financas.conta;
    v = agir(v, { acao: 'casa', op: 0 }); expect(exp(v).leva).toBe(filho.id); expect(v.vinculos[filho.id].proximidade).toBeGreaterThan(p); expect(v.financas.conta).toBeLessThan(conta); expect(exp(v).mais).toBe(1);
    v = prepara(v); expect(['l_jovem_sitio', undefined, 'l_bolo']).toContain(exp(v).liga?.id); v = termina(escava(v), ['perto', 'dois', 'capital']); expect(v.arqueologia71!.feitas).toHaveLength(1);
  });
});

describe('do convite à sala', () => {
  it('os onze sítios jogados até o fim, um por um', () => {
    for (const S of SITIOS71) {
      let v = S.ate ? antiga(S.desde + 1) : arq(8); if (!S.ate) comParceiro(v); const bens = v.financas.bens.length; v.arqueologia71 = { ...estadoArq71(v), feitas: [] }; v = structuredClone(v);
      if (!ofertasArq71(v).some(s => s.id === S.id)) v.arqueologia71!.feitas = SITIOS71.filter(s => s.id !== S.id).map(s => ({ s: s.id, t: v.t - 60, bem: false, conf: 40, hist: 0, sala: [], tem: {}, temas: 0, gasto: 0, verba: 'edital' as const }));
      const n = v.arqueologia71!.feitas.length; v = escava(prepara(aceita(v, S.id), 'rico')); expect(Object.keys(exp(v).tem).length, S.id).toBeGreaterThanOrEqual(4); expect(pecaDe71(exp(v))).toBeTruthy(); expect(esperas58(v).some(e => e.id.startsWith('arqueologia71'))).toBe(true);
      v = termina(v, ['perto', 'dois', 'capital']); const f = v.arqueologia71!.feitas; expect(f, S.id).toHaveLength(n + 1); expect(v.arqueologia71!.exp).toBeUndefined(); expect(f[n].bem, `${S.id} ${JSON.stringify([f[n].hist, f[n].conf, f[n].temas])}`).toBe(true);
      expect(v.financas.bens.length).toBe(bens); expect(ofertasArq71(v)).toEqual([]);
    }
  }, 400000);
  it('errar tudo e emprestar a quem paga dá processo; sem ouvir, o caminho não abre', () => {
    let v = escava(prepara(aceita(arq(8)), 'rico')); const nome = v.arqueologia71!.nome; v = agir(v, { acao: 'fechar' }); const S = sitio71(exp(v).s)!;
    for (const p of S.PERG) v = agir(v, { acao: 'escrever', p: p.id, h: 'nao', pr: [] }); v = agir(v, { acao: 'fechar' });
    expect(destinos71(v).filter(d => d.nao).map(d => d.k)).toEqual(['perto', 'dois']); expect(pode(v, { acao: 'destino', k: 'perto' })).toBe(false); expect(disponibilidade(v, op({ acao: 'destino', k: 'rico' })).grau).toBe('irregular');
    v = agir(v, { acao: 'destino', k: 'rico' }); v = agir(v, { acao: 'abrir', sala: [pecaDe71(exp(v))!] }); expect(v.arqueologia71!.feitas[0].bem).toBe(false); expect(v.arqueologia71!.nome).toBeLessThan(nome + 6);
  });
  it('a ferramenta rápida quebra o delicado; quem está sepultado nunca vira peça', () => {
    let v = prepara(aceita(arq(8, 38, 1))); const S = sitio71(exp(v).s)!; const k = Object.keys(S.ACH).find(a => S.ACH[a].dur > 1 && S.ACH[a].c === 0)!; v = agir(v, { acao: 'cavar', q: S.ACH[k].q, f: 1 }); expect(exp(v).tem[k]).toBe('mal');
    const B = sitio71('barra')!; expect(Object.keys(B.ACH).join()).not.toMatch(/repouso|osso|cranio/); expect(B.esp.naSala).toMatch(/não entra na sala/);
  });
});

describe('o tempo passa', () => {
  it('sem jogar, a equipe termina no ano seguinte e conta; o convite parado vai para outra pessoa', () => {
    let v = prepara(aceita(VIDAS.avo())); v = agir(v, { acao: 'cavar', q: 2, f: 2 }); v = ano(v); expect(v.arqueologia71!.exp).toBeUndefined(); expect(v.arqueologia71!.feitas).toHaveLength(1); expect(v.arqueologia71!.feitas[0].dest).not.toBe('rico'); expect(v.biografia.some(b => /A sua equipe terminou a escavação/.test(b.texto))).toBe(true);
    let w = aceita(VIDAS.so()); w = ano(ano(ano(w))); expect(w.arqueologia71!.exp).toBeUndefined(); expect(w.arqueologia71!.feitas).toHaveLength(0);
  });
  it('sair do emprego encerra; subir exige expedição boa; as conversas de casa não se repetem em dezesseis anos', () => {
    let v = prepara(aceita(VIDAS.so())); encerrarEmprego(v, 'pediu' as never); v.trabalho.atual = null as never; v = ano(v); expect(v.arqueologia71!.exp).toBeUndefined();
    let w = VIDAS.casal(); expect(proximoArq71(w)!.pode).toBe(false); expect(pode(w, { acao: 'subir' })).toBe(false); w = termina(escava(prepara(aceita(w))), ['perto', 'dois', 'capital']); expect(proximoArq71(w)!.pode).toBe(true); expect(JSON.stringify(disponibilidade(w, op({ acao: 'subir' })))).toContain('"permitido"'); w = agir(w, { acao: 'subir' }); expect(w.trabalho.atual!.ocupacaoId).toBe('arqueologo_missao');
    const ids: string[] = []; let y = VIDAS.casal(); for (let n = 0; n < 6; n++) { y.arqueologia71 = { ...estadoArq71(y), exp: undefined, feitas: [] }; y = aceita(y); const c = exp(y).casa?.id; y = structuredClone(y); if (c) { expect(ids).not.toContain(c); ids.push(c); } y.t += 24; } expect(ids.length).toBeGreaterThan(1);
  });
});

describe('o emprego tem a cara do ofício', () => {
  it('quem contrata é museu, instituto ou empresa de escavação, nunca escola', () => {
    for (const s of [1, 2, 3, 4, 5, 6, 7, 8]) expect(arq(s).trabalho.atual!.empregador).toMatch(/museu|arqueologia|escavaç/i);
  });
});
