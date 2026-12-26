/** VIDA 71 · os três programas novos do reality: jogar do começo ao fim, a vida que entra neles, temporadas diferentes, a virada do ano e o equilíbrio. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto } from './cenarios';
import type { Vida } from '../tipos';
import { rngDe } from '../rng';
import { avancarAno } from '../ano';
import { disponibilidade, executar } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { criarPessoa, vincular } from '../pessoas';
import { ocupacao } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { garantirFrente } from '../sistemas/frentes';
import { esperas58 } from '../sistemas/ganchos58';
import { exportarVida, importarVida } from '../save';
import { ABRIR71, conviteAberto70, criarTemporada70, propostas70, ultima70 } from '../v70/reality70';
import { fazerReality71, type OpReality71 } from '../v71/reality71';
import { ctxVida71, depois71, dizerFora71, opcoesDeFora71, type Programa71 } from '../v71/reality71base';
import { CASOS_VIDA71 } from '../v71/dados/vidaNoReality71';
import { casoAtual71 } from '../v71/realityCozinha71';
import { IMPREVISTOS71, JURADOS71, NOITES71, RIVAIS71 } from '../v71/dados/cozinha71dados';
import { PAISES_COM_PRATOS71, pratoDe71 } from '../v71/dados/pratos71';
import { bagagem71, chance71, oficio71, preparo71, sitAtual71, type Mata71 } from '../v71/realityIlha71';
import { PROVAS71, SITUACOES71I } from '../v71/dados/ilha71dados';
import { gesto } from './jogadorReality71';
import { DEPOIS71 } from '../v71/dados/depois71';

const FS: Programa71[] = ['cozinha', 'ilha', 'musica'];
const DOM = { cozinha: 'cozinha', ilha: 'natacao', musica: 'musica' } as const;
const A = (op: object) => ({ tipo: 'personalizar', op: { o: 'reality71', ...op } } as never);
const pode = (v: Vida, op: object) => podeTentar(disponibilidade(v, A(op)));
const agir = (v: Vida, op: object): Vida => { const d = disponibilidade(v, A(op)); if (!podeTentar(d)) throw new Error(`${JSON.stringify(op)}: ${d.motivo}`); return executar(v, A(op)).vida; };
const base = (s: number, i = 30, mun = 'sao-paulo-sp'): Vida => { const v = adulto(i, { semente: s, municipioId: mun }); v.momento = null; delete (v as { fila?: unknown }).fila; v.financas.conta = 30000; v.corpo.saude = 80; v.notoriedade = undefined; v.processos = v.processos.filter(p => p.tipo !== 'gestacao'); return v; };
const entrar = (v: Vida, f: Programa71, famoso = false): Vida => { v.reality70 = { ...(v.reality70 ?? { passado: [], propostas: [] }), convite: { t: v.t, formato: f, famoso } }; const op = { tipo: 'personalizar', op: { o: 'reality70', acao: 'aceitar', formato: f } } as never, d = disponibilidade(v, op); if (!podeTentar(d)) throw new Error(d.motivo); return executar(v, op).vida; };
function jogar(v: Vida, bem: boolean, s = 1, ver?: (v: Vida) => void): Vida { const r = rngDe('teste71', s, String(bem)); for (let g = 0; g < 160 && !v.reality71!.fim; g++) { ver?.(v); v = agir(v, gesto(v, v.reality71!, bem, r)); } if (!v.reality71!.fim) throw new Error(`não acabou: ${v.reality71!.fase}`); return v; }
const SUJO = /[{}]|undefined|NaN|\[object|—/;

describe('os dados', () => {
  it('ids únicos, frases limpas, e todo país com prato em todos os papéis', () => {
    for (const xs of [CASOS_VIDA71, IMPREVISTOS71, NOITES71, PROVAS71, SITUACOES71I, DEPOIS71]) expect(new Set(xs.map(x => x.id)).size).toBe(xs.length);
    expect(JSON.stringify([CASOS_VIDA71, IMPREVISTOS71, SITUACOES71I, DEPOIS71, RIVAIS71, JURADOS71])).not.toContain('—');
    for (const p of PAISES_COM_PRATOS71) for (const papel of ['dia', 'festa', 'salao', 'salao2', 'longo', 'doce', 'mao'] as const) expect(pratoDe71(p, papel), `${p} ${papel}`).toBeTruthy();
    for (const x of SITUACOES71I) expect(x.ops.length).toBeGreaterThanOrEqual(2);
  });
});

describe('a temporada', () => {
  it('cada programa se joga inteiro pelos botões, sem texto quebrado, e fecha pela VIDA 70 uma vez só', () => {
    for (const f of FS) for (let s = 1; s <= 6; s++) {
      let v = entrar(base(s), f); expect(v.reality70!.temporada).toBeUndefined(); expect(v.reality71!.f).toBe(f); expect(esperas58(v).some(e => e.titulo.startsWith('Você está no'))).toBe(true); expect(conviteAberto70(v)).toBeUndefined();
      const conta = v.financas.conta; v = jogar(v, s % 2 === 0, s, x => { const t = x.reality71!; const d = t.fase === 'fora' ? dizerFora71(x, t)! : undefined; const xs = d ? [d.dizer(d.caso.t), d.dizer(d.caso.x), ...d.ops.flatMap(o => [o.r, o.efeito])] : t.f === 'cozinha' && t.fase === 'caso' ? [JSON.stringify(casoAtual71(x, t))] : t.f === 'ilha' && t.fase === 'sit' ? [...sitAtual71(x, t)!.ops.flatMap(o => [o.r, o.ef]), sitAtual71(x, t)!.t] : []; for (const y of xs) expect(y.replace(/^\{"t"[\s\S]*$/, z => z.replace(/[{}[\]]/g, '')), t.fase).not.toMatch(SUJO); });
      const t = v.reality71!; for (const l of t.log) expect(l).not.toMatch(SUJO); expect(ultima70(v)!.formato).toBe(f); expect(v.reality70!.passado).toHaveLength(1); expect(t.fim!.lugar).toBeGreaterThanOrEqual(1); expect(v.financas.conta).not.toBe(conta);
      const ds = depois71(v, t); expect(ds.length).toBeGreaterThanOrEqual(1); for (const d of ds) { expect(`${d.t} ${d.x} ${d.ops.map(o => o.r + o.efeito).join(' ')}`).not.toMatch(SUJO); const k = d.ops.find(o => pode(v, { acao: 'apos', id: d.id, op: o.k }))!.k; v = agir(v, { acao: 'apos', id: d.id, op: k }); expect(pode(v, { acao: 'apos', id: d.id, op: k })).toBe(false); }
      expect(propostas70(v).length).toBeGreaterThan(0);
    }
  });
  it('recarregar no meio não muda o resultado, e o save volta igual', () => {
    for (const f of FS) { let v = entrar(base(9), f); const r = rngDe('salva', f); for (let k = 0; k < 7 && !v.reality71!.fim; k++) v = agir(v, gesto(v, v.reality71!, true, r)); const l = importarVida(exportarVida(v)); if (l.tipo !== 'ok') throw new Error('não abriu'); const w = l.vida; expect(w.reality71).toEqual(v.reality71); expect(jogar(w, true, 3).reality71!.fim).toEqual(jogar(v, true, 3).reality71!.fim); }
  });
  it('sem jogar, termina com texto; preso, é encerrada; no ano seguinte, a mesa está limpa', () => {
    for (const f of FS) {
      const v = entrar(base(12), f), w = avancarAno(v).vida; expect(w.reality70!.passado).toHaveLength(1); expect(w.reality71?.fim ?? 'limpa').toBeTruthy(); w.momento = null; delete (w as { fila?: unknown }).fila; const z = avancarAno(w).vida; expect(z.t, 'o ano não andou').toBeGreaterThan(w.t); expect(z.reality71).toBeUndefined();
      const x = agir(v, { acao: 'resto' }); expect(x.reality71!.fim).toBeTruthy(); let y = v; for (let k = 0; k < 24 && !y.reality71!.fim; k++) y = agir(y, { acao: 'correr' }); expect(y.reality71!.fim).toBeTruthy();
    }
  });
  it('a temporada antiga já aberta termina no motor velho', () => {
    const v = base(14); v.reality70 = { passado: [], propostas: [], temporada: criarTemporada70(v, 'ilha', false) }; const w = executar(v, { tipo: 'personalizar', op: { o: 'reality70', acao: 'resto' } } as never).vida; expect(w.reality71).toBeUndefined(); expect(w.reality70!.passado).toHaveLength(1);
  });
  it('a segunda temporada do mesmo programa não se parece com a primeira', () => {
    for (const f of FS) for (let s = 21; s <= 24; s++) {
      let v = jogar(entrar(base(s), f), true, s); const a = v.reality71!; v.t += 72; v.reality71 = undefined; v.momento = null; v.corpo.saude = 80; v.processos = v.processos.filter(p => p.tipo !== 'gestacao'); v = entrar(v, f); const b = v.reality71!, comum = (x: string[], y: string[]) => x.filter(z => y.includes(z)).length;
      if (a.f === 'cozinha' && b.f === 'cozinha') { expect(comum(a.noites, b.noites)).toBe(0); expect(comum(a.jurados.map(j => j.tipo), b.jurados.map(j => j.tipo))).toBe(0); expect(comum(a.elenco.map(p => p.tipo), b.elenco.map(p => p.tipo))).toBe(0); }
      if (a.f === 'ilha' && b.f === 'ilha') { expect(b.lugar).not.toBe(a.lugar); expect(comum(a.provas, b.provas)).toBe(0); expect(comum(a.elenco.map(p => p.tipo), b.elenco.map(p => p.tipo))).toBeLessThanOrEqual(2); }
      if (a.f === 'musica' && b.f === 'musica') { expect(comum(a.musicas.map(m => `${m[0]}${m[1]}`), b.musicas.map(m => `${m[0]}${m[1]}`))).toBe(0); expect(b.semi).not.toBe(a.semi); expect(comum(a.jurados.map(j => j.tipo), b.jurados.map(j => j.tipo))).toBe(0); }
    }
  });
});

describe('a vida entra no programa', () => {
  const gente = (v: Vida, k: string, parentesco: 'filho' | 'mae' | 'irmao' | 'avo' | undefined, i: number, casa: boolean, mais: object = {}) => { const p = criarPessoa(v, rngDe(v.id, k), { genero: 'feminino', idade: i, municipioId: v.moradia.municipioId }); vincular(v, p, { origem: 'familia', ...(parentesco ? { parentesco } : {}), proximidade: 70, confianca: 70, convivio: casa ? ['casa'] : [], ...mais } as never); return p; };
  const limpa = (s: number, i: number, mun?: string): Vida => { const v = base(s, i, mun); v.vinculos = {}; v.trabalho.atual = undefined; v.luto = []; v.segredos = []; v.reliquias69 = undefined; v.financas.dividas = []; v.financas.negativado = false; v.financas.empresas = undefined; v.educacao.matricula = undefined; v.caminhos.arte = undefined; return v; };
  /** Só a porta do motor, sem passar pela inscrição (aqui interessa a vida, não o caminho). */
  const abrir = (v: Vida, f: Programa71): Vida => { v.reality70 = { passado: [], propostas: [] }; ABRIR71[f]!(v, false, { ...(v.trabalho.atual ? { oc: v.trabalho.atual.ocupacaoId } : {}), tipo: v.trabalho.atual ? 'licenca' : 'livre' }); return v; };
  const VIDAS: [string, () => Vida][] = [
    ['só, sem ninguém', () => limpa(31, 33)], ['com bebê e sem par', () => { const v = limpa(32, 28); gente(v, 'b', 'filho', 1, true); return v; }], ['com adolescente', () => { const v = limpa(33, 44); gente(v, 'a', 'filho', 15, true); return v; }],
    ['com a mãe idosa em casa', () => { const v = limpa(34, 52); gente(v, 'm', 'mae', 81, true); return v; }], ['enfermagem', () => { const v = limpa(35, 36); contratar(v, rngDe('e'), ocupacao('enfermeiro'), 'curriculo'); v.trabalho.atual!.tInicio = v.t - 70; v.trabalho.atual!.desempenho = 80; return v; }],
    ['professor', () => { const v = limpa(36, 41); contratar(v, rngDe('p'), ocupacao('professor_fund'), 'curriculo'); v.trabalho.atual!.tInicio = v.t - 70; v.trabalho.atual!.desempenho = 80; return v; }], ['com cachorro', () => { const v = limpa(37, 30); const p = gente(v, 'c', undefined, 3, true); p.especie = 'cachorro' as never; return v; }],
    ['com irmã e dívida', () => { const v = limpa(38, 29); gente(v, 'i', 'irmao', 26, false); v.financas.negativado = true; return v; }], ['idosa com neta', () => { const v = limpa(39, 68); gente(v, 'f', 'filho', 40, false); return v; }]
  ];
  it('nove vidas: as decisões que cabem em cada uma são outras, e nenhuma impossível aparece', () => {
    const cabe = VIDAS.map(([nome, faz]) => { const v = abrir(faz(), 'cozinha'), c = ctxVida71(v, v.reality71!); return { nome, ids: CASOS_VIDA71.filter(k => (!k.f || k.f.includes('cozinha')) && (!k.quando || k.quando(c)) && opcoesDeFora71(k, c).length > 1).map(k => k.id) }; });
    for (const x of cabe) expect(x.ids.length, x.nome).toBeGreaterThanOrEqual(3);
    for (const a of cabe) for (const b of cabe) if (a !== b) expect(a.ids.join(), `${a.nome} x ${b.nome}`).not.toBe(b.ids.join());
    const so = cabe[0].ids; for (const id of so) { const k = CASOS_VIDA71.find(x => x.id === id)!, v = abrir(VIDAS[0][1](), 'cozinha'); expect(k.p?.(ctxVida71(v, v.reality71!)), id).toBeUndefined(); expect(`${k.t}${k.x}`, id).not.toMatch(/\{[pq]/); }
    // Todo caso que fala de alguém tem esse alguém.
    for (const [, faz] of VIDAS) for (const f of FS) { const v = abrir(faz(), f), c = ctxVida71(v, v.reality71!); for (const k of CASOS_VIDA71) if ((!k.quando || k.quando(c)) && (!k.f || k.f.includes(f))) { const txt = [k.t, k.x, ...opcoesDeFora71(k, c).flatMap(({ o }) => [o.r, o.txt])].join(' '); if (/\{p[:}]/.test(txt)) expect(k.p?.(c), `${k.id} p`).toBeTruthy(); if (/\{q[:}]/.test(txt)) expect(k.q?.(c), `${k.id} q`).toBeTruthy(); if (/\{empresa/.test(txt)) expect(c.empresa, k.id).toBeTruthy(); if (/\{reliquia/.test(txt)) expect(c.reliquia, k.id).toBeTruthy(); } }
  }, 400000);
  it('os pratos e as músicas são do país; o ofício muda o que se faz na ilha', () => {
    const pratos = ['sao-paulo-sp', 'belem-pa'].map(m => { const v = entrar(base(41, 30, m), 'cozinha'); return pratoDe71('BR', 'dia', m === 'belem-pa' ? 'Norte' : 'Sudeste') + v.reality71!.pais; }); expect(pratos[0]).not.toBe(pratos[1]);
    const a = entrar(VIDAS[0][1](), 'ilha'), b = entrar(VIDAS[4][1](), 'ilha'); expect(oficio71(b, b.reality71 as Mata71)?.id).toBe('saude'); expect(oficio71(a, a.reality71 as Mata71)?.id).not.toBe('saude');
  });
  it('duas temporadas na mesma vida não repetem caso, situação nem imprevisto', () => {
    for (const f of FS) { let v = entrar(VIDAS[2][1](), f); const vistos: string[] = [], olha = (x: Vida) => { const t = x.reality71!; const id = t.fora && !t.fora.feito && t.fase === 'fora' ? t.fora.id : t.f === 'ilha' && t.sit ? `s${t.sit.id}` : t.f === 'cozinha' && t.fase === 'caso' ? `c${t.caso!.id}` : ''; if (id && vistos[vistos.length - 1] !== id) vistos.push(id); }; v = jogar(v, true, 2, olha); v.t += 61; v.reality71 = undefined; v.corpo.saude = 80; v = jogar(entrar(v, f), true, 3, olha); expect(new Set(vistos).size, vistos.join()).toBe(vistos.length); }
  });
});

/** A habilidade da medida; na ilha ela é a vida ativa inteira: nado, mãos, fôlego e forma. */
function preparar(v: Vida, f: Programa71, h: number): void { for (const d of f === 'ilha' ? ['natacao', 'manual', 'atletismo'] as const : [DOM[f]]) garantirFrente(v, d).habilidade = h; if (f === 'ilha') v.corpo.forma = 35 + h / 2; }
describe('a ilha lê o corpo e o ofício', () => {
  it('forma, idade, saúde, nado e mãos mudam o cansaço, a chance e o que a tela diz', () => {
    const faz = (m: (v: Vida) => void) => { const v = base(77, 34); v.corpo.forma = 55; m(v); const w = entrar(v, 'ilha'); return { v: w, t: w.reality71 as Mata71 }; };
    const comum = faz(() => {}), forte = faz(v => preparar(v, 'ilha', 75)), idosa = faz(v => { v.eu.tNasc = v.t - 68 * 12; v.corpo.saude = 45; }), obra = faz(v => { contratar(v, rngDe('o'), ocupacao('pedreiro'), 'curriculo'); });
    expect(preparo71(forte.v).cansa).toBeLessThan(preparo71(comum.v).cansa); expect(preparo71(idosa.v).cansa).toBeGreaterThan(preparo71(comum.v).cansa); expect(forte.t.en).toBeGreaterThan(idosa.t.en);
    const agua = PROVAS71.find(p => p.forca === 'agua')!.id; for (const x of [comum, forte, idosa]) { x.t.provas = [agua]; x.t.en = 80; }
    expect(chance71(forte.v, forte.t, 0)).toBeGreaterThan(chance71(comum.v, comum.t, 0) + 10); expect(chance71(idosa.v, idosa.t, 0)).toBeLessThan(chance71(comum.v, comum.t, 0));
    expect(preparo71(obra.v, obra.t.oc).mao).toBeGreaterThanOrEqual(55); expect(new Set([comum, forte, idosa, obra].map(x => bagagem71(x.v, x.t).join())).size).toBe(4);
  });
});

describe('o equilíbrio', () => {
  it('quem lê a tela vence perto de 4 em 10 com habilidade média; ao acaso, quase nunca; a habilidade ajuda sem decidir', () => {
    const N = 90, bases = [1, 2, 3, 4, 5, 6].map(k => base(100 + k)), taxa = (f: Programa71, bem: boolean, h: number) => { let n = 0, soma = 0; for (let s = 1; s <= N; s++) { const v = structuredClone(bases[s % 6]); v.id = `eq${s}`; preparar(v, f, h); const w = entrar(v, f), r = rngDe('eq71', s, String(bem)); for (let g = 0; g < 200 && !w.reality71!.fim; g++) fazerReality71(w, { o: 'reality71', ...gesto(w, w.reality71!, bem, r) } as OpReality71); if (w.reality71!.fim!.lugar === 1) n++; soma += w.reality71!.fim!.lugar; } return { v: n / N, m: +(soma / N).toFixed(1) }; };
    const m = Object.fromEntries(FS.map(f => [f, { acaso: taxa(f, false, 25), zero: taxa(f, true, 0), media: taxa(f, true, 30), alta: taxa(f, true, 75) }])); console.log(JSON.stringify(m));
    for (const f of FS) { expect(m[f].acaso.v, `${f} acaso`).toBeLessThanOrEqual(0.12); expect(m[f].media.v, `${f} media`).toBeGreaterThanOrEqual(0.25); expect(m[f].media.v, `${f} media`).toBeLessThanOrEqual(0.55); expect(m[f].alta.v, `${f} alta`).toBeLessThanOrEqual(0.8); }
    expect(m.ilha.alta.v).toBeGreaterThan(m.ilha.media.v + 0.05);
  }, 400000);
});
