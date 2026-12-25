/** VIDA 70 · o reality show: a porta, a temporada inteira, o emprego, a fama, a virada do ano, a sucessão e a simulação das duas frentes. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import { adulto } from './cenarios';
import type { Vida } from '../tipos';
import { rngDe } from '../rng';
import { avancarAno } from '../ano';
import { disponibilidade, executar } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { ocupacao } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { esperas58 } from '../sistemas/ganchos58';
import { exportarVida, importarVida } from '../save';
import { passarA70 } from '../sistemas/legado70';
import { portaReality70 } from '../sistemas/portas70';
import { curtos70, degrau70, dispDetetive70, HISTORIAS_70, ligacoes70, naMao70, oferta70 } from '../v70/detetive70';
import {
  chancesNaProva70, conviteAberto70, criarTemporada70, dispReality70, efeitoProposta70, efeitoR70, emCurso70, empregoNoReality70, formatosNoAno70, naCasa70, propostas70, situacao70, ultima70, type OpReality70
} from '../v70/reality70';
import { DEFESAS70, FORMATOS70, PROPOSTAS70, PROVAS_70, SITUACOES_R70 } from '../v70/dados/reality70dados';

const A = (op: object) => ({ tipo: 'personalizar', op: { o: 'reality70', ...op } } as never);
const agir = (v: Vida, op: object) => executar(v, A(op)).vida;
const base = (semente: number, i = 27): Vida => { const v = adulto(i, { semente, municipioId: 'sao-paulo-sp' }); v.momento = null; delete (v as { fila?: unknown }).fila; v.financas.conta = 20000; v.corpo.saude = 80; v.notoriedade = undefined; return v; };
const dentro = (semente: number, formato: keyof typeof FORMATOS70 = 'casa'): Vida => { const v = base(semente); v.trabalho.atual = undefined; v.reality70 = { passado: [], propostas: [], convite: { t: v.t, formato, famoso: false } }; v.corpo.saude = 80; v.processos = v.processos.filter(p => p.tipo !== 'gestacao'); const d = dispReality70(v, { o: 'reality70', acao: 'aceitar' }); if (!podeTentar(d)) throw new Error(`semente ${semente}: ${d.motivo}`); return agir(v, { acao: 'aceitar' }); };

describe('a porta', () => {
  it('é para adulto, de 2001 em diante; a inscrição é uma por ano e responde no ano seguinte', () => {
    const v = base(3);
    expect(portaReality70(v)).toBe(true); expect(portaReality70({ ...v, t: 1998 * 12, eu: { ...v.eu, tNasc: 1970 * 12 } } as Vida)).toBe(false);
    const r = agir(v, { acao: 'inscrever', formato: 'casa', video: 'verdade' });
    expect(r.reality70!.inscricao).toBeTruthy(); expect(dispReality70(r, { o: 'reality70', acao: 'inscrever', formato: 'ilha', video: 'graca' }).grau).toBe('requisito');
    expect(avancarAno(r).vida.reality70!.inscricao).toBeUndefined();
  });
  it('alguém é chamado, mas nem todos', () => {
    let sim = 0;
    for (let s = 1; s <= 24; s++) { let v = base(s, 24); v = agir(v, { acao: 'inscrever', formato: 'casa', video: 'verdade' }); v = avancarAno(v).vida; if (conviteAberto70(v)) sim++; }
    expect(sim).toBeGreaterThan(0); expect(sim).toBeLessThan(14);
  });
  it('o convite sem resposta passa', () => {
    const v = base(5); v.reality70 = { passado: [], propostas: [], convite: { t: v.t, famoso: true } };
    expect(esperas58(v).some(e => e.id.startsWith('reality70'))).toBe(true);
    expect(conviteAberto70(avancarAno(v).vida)).toBeUndefined();
  });
  it('o emprego dá licença ou se perde', () => {
    const v = base(6); contratar(v, rngDe('x', 'y'), ocupacao('ajudante_detetive'), 'curriculo');
    expect(empregoNoReality70(v).tipo).toBe('demissao');
    v.trabalho.atual!.tInicio = v.t - 60; v.trabalho.atual!.desempenho = 80;
    expect(empregoNoReality70(v)).toMatchObject({ tipo: 'licenca' });
    v.reality70 = { passado: [], propostas: [], convite: { t: v.t, famoso: false } };
    const conta = v.financas.conta, r = agir(v, { acao: 'aceitar', formato: 'casa' });
    expect(r.trabalho.atual).toBeTruthy(); expect(r.financas.conta).toBeLessThan(conta);
    v.trabalho.atual!.desempenho = 20; expect(agir(v, { acao: 'aceitar', formato: 'casa' }).trabalho.atual).toBeUndefined();
  });
});

describe('os dados', () => {
  it('há 40 situações ou mais, com três saídas que dizem o que mudam, e nenhum marcador sobra', () => {
    expect(SITUACOES_R70.length).toBeGreaterThanOrEqual(40); expect(new Set(SITUACOES_R70.map(s => s.id)).size).toBe(SITUACOES_R70.length);
    expect(SITUACOES_R70.filter(s => s.jeito || s.segredo || s.formato || s.quando).length).toBeGreaterThanOrEqual(25);
    const t = emCurso70(dentro(8))!, casa = naCasa70(t);
    for (const s of SITUACOES_R70) {
      expect(s.ops).toHaveLength(3); t.sit = { id: s.id, a: casa[0].id, b: casa[1].id };
      const x = situacao70(t)!;
      for (const y of [s.t, s.x, ...s.ops.flatMap(o => [o[0], o[2]])]) { expect(x.dizer(y), s.id).not.toMatch(/[{}]|undefined/); expect(y).not.toContain('—'); }
      for (const o of s.ops) expect(efeitoR70(t, o[1])).toMatch(/\.$/);
    }
    for (const f of Object.values(FORMATOS70)) for (const p of f.provas) expect(PROVAS_70[p], p).toBeTruthy();
    for (const p of PROPOSTAS70) for (const o of p.ops) expect(efeitoProposta70(base(1), o)).toMatch(/\.$/);
  });
  it('o elenco tem de 9 a 12 pessoas com você, sem nome repetido, e nasce sempre igual', () => {
    for (let s = 1; s <= 12; s++) { const v = base(s), t = criarTemporada70(v, 'ilha', false); expect(t.elenco.length + 1).toBeGreaterThanOrEqual(9); expect(t.elenco.length + 1).toBeLessThanOrEqual(12); expect(new Set(t.elenco.map(p => p.nome)).size).toBe(t.elenco.length); expect(criarTemporada70(v, 'ilha', false)).toEqual(t); }
  });
});

describe('a temporada', () => {
  it('a semana tem prova, casa com energia contada e votação; o líder está imune', () => {
    let v = dentro(9), t = emCurso70(v)!;
    const c = chancesNaProva70(v, t, 'calma'); expect(Object.values(c).reduce((a, b) => a + b, 0)).toBeCloseTo(1); expect(chancesNaProva70(v, t, 'tudo').eu).toBeGreaterThan(c.eu);
    v = agir(v, { acao: 'prova', como: 'calma' }); t = emCurso70(v)!;
    expect(t.fase).toBe('casa'); expect(t.energia).toBe(3); expect(t.sit).toBeTruthy();
    if (t.lider !== 'eu') expect(dispReality70(v, { o: 'reality70', acao: 'votar', quem: t.lider! }).grau).toBe('requisito');
    const q = naCasa70(t)[0], antes = q.conf;
    v = agir(v, { acao: 'fazer', que: 'conversar', quem: q.id }); expect(emCurso70(v)!.elenco[0].conf).toBeGreaterThan(antes);
    v = agir(v, { acao: 'fazer', que: 'cozinhar' }); v = agir(v, { acao: 'fazer', que: 'descansar' });
    expect(emCurso70(v)!.energia).toBe(0); expect(podeTentar(disponibilidade(v, A({ acao: 'fazer', que: 'cozinhar' })))).toBe(false);
    v = agir(v, { acao: 'votar', quem: naCasa70(t).find(p => p.id !== t.lider)!.id });
    const x = v.reality70!.temporada!; expect(x.fase === 'berlinda' || x.semana === 2 || x.fase === 'fim').toBe(true);
  });
  it('um segredo de verdade contado lá dentro vira público', () => {
    let v = dentro(11); v.segredos = [{ id: 's1', tipo: 'ilicito', t: v.t - 20, quemSabe: [] }];
    v = agir(v, { acao: 'prova', como: 'calma' }); v = agir(v, { acao: 'fazer', que: 'segredo', quem: naCasa70(emCurso70(v)!)[0].id });
    expect(v.segredos![0].publico).toBe(v.t);
  });
  it('o ano que passa por cima joga até o fim e conta', () => {
    const v = avancarAno(dentro(12)).vida;
    expect(emCurso70(v)).toBeUndefined(); expect(ultima70(v)).toBeTruthy(); expect(v.reality70!.temporada!.fim!.texto).toBeTruthy(); expect(v.biografia.some(e => e.texto.includes('Porta Trancada'))).toBe(true);
  });
  it('a fama cai sozinha; quem fica vira pessoa da vida; o save e a sucessão aguentam', () => {
    let v = agir(dentro(13), { acao: 'resto' });
    const nome = v.notoriedade!.valor; expect(nome).toBeGreaterThan(5); expect(propostas70(v).length).toBeGreaterThan(0);
    v.reality70!.ficou = [{ nome: 'Lia', genero: 'feminino', idade: 30, chave: 'k', como: 'amigo' }];
    const n = Object.keys(v.vinculos).length; v = agir(v, { acao: 'vida', chave: 'k', sim: true });
    expect(Object.keys(v.vinculos)).toHaveLength(n + 1); expect(Object.values(v.vinculos).some(x => x.estagio === 'amigo' && v.pessoas[x.pessoaId].nome === 'Lia')).toBe(true);
    const c = JSON.parse(JSON.stringify(v)) as Vida; expect(c.reality70).toEqual(v.reality70); passarA70(c, v, 'x', 'x', v.t); expect(c.reality70).toBeUndefined();
    v.mente.felicidade = 60; let w = v; for (let k = 0; k < 6 && !w.morte; k++) { w.momento = null; delete (w as { fila?: unknown }).fila; w = avancarAno(w).vida; }
    if (!w.morte) { expect(w.notoriedade!.valor).toBeLessThan(nome); expect(propostas70(w)).toEqual([]); }
  });
});

/** Uma temporada jogada ao acaso (`esperto`: conversa e se alia; senão, qualquer coisa). */
function jogar(v: Vida, esperto: boolean, s: number): Vida {
  const r = rngDe('teste', s);
  for (let k = 0; k < 200; k++) {
    const t = emCurso70(v); if (!t) return v;
    const casa = naCasa70(t), q = esperto ? [...casa].sort((a, b) => a.conf - b.conf)[r.int(0, Math.min(2, casa.length - 1))] : r.pick(casa);
    let op: object;
    if (t.fase === 'prova') op = { acao: 'prova', como: esperto ? 'tudo' : r.pick(['tudo', 'calma', 'ajudar']) };
    else if (t.fase !== 'casa') op = { acao: 'defesa', id: esperto ? (t.pub < 45 ? 'desculpa' : 'historia') : r.pick(DEFESAS70).id };
    else if (t.sit && !t.sit.feito) { const ops = situacao70(t)!.s.ops; const nota = (o: typeof ops[number]) => (o[1].pub ?? 0) * 1.5 + (o[1].a ?? 0) + (o[1].casa ?? 0) * 3; op = { acao: 'sit', op: esperto ? ops.indexOf([...ops].sort((a, b) => nota(b) - nota(a))[0]) : r.int(0, 2) }; }
    else if (t.energia > 0) { const al = casa.find(p => !p.alia && p.conf >= 50); op = esperto ? (al ? { acao: 'fazer', que: 'aliar', quem: al.id } : { acao: 'fazer', que: 'conversar', quem: q.id }) : { acao: 'fazer', que: r.pick(['conversar', 'confrontar', 'cozinhar', 'descansar', 'mentir', 'segredo']), quem: q.id, alvo: casa.find(p => p.id !== q.id)?.id }; if (!podeTentar(dispReality70(v, { o: 'reality70', ...op } as OpReality70))) op = { acao: 'fazer', que: 'cozinhar' }; }
    else op = { acao: 'votar', quem: casa.filter(p => p.id !== t.lider).sort((a, b) => (a.alia ? 99 : 0) + a.conf - (b.alia ? 99 : 0) - b.conf)[0].id };
    v = agir(v, op);
  }
  throw new Error('a temporada não termina');
}
describe('o equilíbrio', () => {
  it('jogar bem leva mais longe que jogar ao acaso, sem garantir nada', () => {
    const roda = (esperto: boolean) => { const l: number[] = [], pub: number[] = []; for (let s = 1; s <= 60; s++) { const v = jogar(dentro(s, (['casa', 'ilha', 'musica', 'cozinha'] as const)[s % 4]), esperto, s); l.push(ultima70(v)!.lugar); pub.push(ultima70(v)!.pub); } return { media: l.reduce((a, b) => a + b, 0) / l.length, venceu: l.filter(x => x === 1).length, primeiras: l.filter(x => x >= 8).length, pub: pub.reduce((a, b) => a + b, 0) / l.length }; };
    const bem = roda(true), acaso = roda(false);
    console.log('reality, 60 temporadas', { bem, acaso });
    expect(bem.media).toBeLessThan(acaso.media); expect(bem.venceu).toBeGreaterThan(5); expect(bem.venceu).toBeLessThan(33); expect(acaso.venceu).toBeLessThan(12);
  });
  it('20 vidas de 40 anos com as duas frentes, sem erro e com frequência boa', () => {
    let casos = 0, anosDet = 0, temporadas = 0, certos = 0; const repetiu: string[] = [];
    for (let s = 1; s <= 20; s++) {
      let v = base(s + 200, 22); const r = rngDe('vida', s);
      for (let ano = 0; ano < 40 && !v.morte; ano++) {
        v.momento = null; delete (v as { fila?: unknown }).fila;
        if (degrau70(v) < 0 && !v.justica?.prisao && !emCurso70(v)) contratar(v, r, ocupacao('detetive_particular'), 'proposta');
        const D = (op: object) => { v = executar(v, { tipo: 'personalizar', op: { o: 'detetive70', ...op } } as never).vida; };
        if (degrau70(v) >= 0) anosDet++;
        if (oferta70(v) && podeTentar(dispDetetive70(v, { o: 'detetive70', acao: 'pegar' }))) {
          const antes = v.detetive70?.feitos.map(f => f.id) ?? []; D({ acao: 'pegar' }); casos++;
          const c = v.detetive70!.caso!; if (antes.includes(c.id) && antes.length < HISTORIAS_70.length) repetiu.push(c.id);
          const ls = HISTORIAS_70.find(h => h.id === c.id)!.lugares.map(l => l.id).sort(() => r.next() - 0.5);
          for (const l of ls) if (v.detetive70!.caso!.dias > 0) D({ acao: 'ir', lugar: l });
          // Quem lê o quadro liga o que tem e acusa quem ele aponta; às vezes, chuta.
          const mao = new Set(naMao70(v.detetive70!.caso!).map(p => p.id)), tem = ligacoes70(v.detetive70!.caso!).filter(l => l.id.split('+').every(p => mao.has(p)));
          for (const l of tem) { const [a, b] = l.id.split('+'); D({ acao: 'ligar', a, b }); }
          if (r.chance(0.8)) { D({ acao: 'acusar', quem: tem.find(l => l.contra)?.quem ?? r.pick(['a', 'b', 'c']) }); if (v.detetive70!.caso!.fim?.como === 'certo') certos++; }
        }
        for (const x of curtos70(v)) if (r.chance(0.7)) D({ acao: 'curto', id: x.c.id, op: r.int(0, x.c.ops.length - 1) });
        for (const acao of ['pasta', 'escritorio', 'agencia', 'contratar']) if (r.chance(0.3)) D({ acao });
        D({ acao: 'passo', op: 0 });
        if (conviteAberto70(v)) { v = agir(v, { acao: 'aceitar' }); if (emCurso70(v)) { temporadas++; if (r.chance(0.5)) v = jogar(v, r.chance(0.5), s * 100 + ano); } }
        else if (r.chance(0.5)) v = agir(v, { acao: 'inscrever', formato: r.pick(formatosNoAno70(v).length ? formatosNoAno70(v) : ['casa']), video: 'verdade' });
        for (const x of propostas70(v)) if (!x.feito) v = agir(v, { acao: 'proposta', id: x.p.id, op: 0 });
        const f = v.reality70?.ficou?.find(y => !y.feito); if (f) v = agir(v, { acao: 'vida', chave: f.chave, sim: true });
        expect(Number.isFinite(v.financas.conta)).toBe(true);
        v = avancarAno(v).vida;
      }
    }
    console.log('simulação', { casos, anosDet, certos, temporadas });
    expect(repetiu).toEqual([]); expect(certos).toBeGreaterThan(casos * 0.3); expect(casos).toBeGreaterThan(anosDet * 0.7); expect(temporadas).toBeGreaterThan(5); expect(temporadas).toBeLessThanOrEqual(40);
  });
});
describe('o save', () => {
  it('exporta e importa com a temporada e o caso abertos, e os dois continuam', () => {
    let v = dentro(14); contratar(v, rngDe('a', 'b'), ocupacao('detetive_particular'), 'proposta');
    v = executar(v, { tipo: 'personalizar', op: { o: 'detetive70', acao: 'pegar' } } as never).vida;
    expect(v.detetive70!.caso).toBeTruthy();
    const l = importarVida(exportarVida(v)); expect('vida' in l && l.vida).toBeTruthy();
    const w = (l as { vida: Vida }).vida;
    expect(w.reality70).toEqual(v.reality70); expect(w.detetive70).toEqual(v.detetive70);
    expect(emCurso70(agir(w, { acao: 'prova', como: 'calma' }))!.fase).toBe('casa');
  });
});
