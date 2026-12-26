/** VIDA 71 · a adolescência: as situações cabem na vida, a decisão muda, o festival é um só e o ano sem jogar passa bem. */
import { describe, expect, it } from 'vitest';
import { avancarAno } from '../ano';
import { idade } from '../nucleo';
import { exportarVida, importarVida } from '../save';
import { portaJovem71 } from '../sistemas/portas71';
import { esperas58 } from '../sistemas/ganchos58';
import type { Vida } from '../tipos';
import { SITUACOES_J71 } from '../v71/dados/jovemCasos71';
import { ATOS71, JEITOS_J71 } from '../v71/dados/jovemTurma71';
import { dita71, lar71, horaDe71 } from '../v71/dados/jovemBase71';
import { anoDoFestival71, aplicarJ71, ato71, casosDoAno71, contextoJ71, dizerJ71, festival71, palco71, SEMANAS71, situacaoJ71, turmaJ71, verCaso71 } from '../v71/jovem71';
import { responderTudo } from './ajuda';
import { faz71, jovem71, pode71, SUJO71, VIDAS71, VIDAS_RARAS71 } from './vida71_jovemAjuda';

const J = 'jovem71', faz = (v: Vida, x: object) => faz71(v, J, x), pode = (v: Vida, x: object) => pode71(v, J, x);
const ano = (v: Vida) => responderTudo(avancarAno(v).vida);
/** Joga o festival até o fim (`vai`: na banda). */
function jogarFestival(v: Vida, vai: boolean): Vida {
  v = faz(v, { acao: 'inscrever', vai });
  if (vai) v = faz(v, { acao: 'banda', p: ['eu', ...turmaJ71(v).slice(0, 3).map(x => x.p.id)], mus: 'nossa' });
  for (let k = 0; k < 40 && festival71(v); k++) {
    const f = festival71(v)!;
    if (f.fase === 'palco') { const a = ato71(v); v = faz(v, { acao: 'ato', op: a ? a.a.ops(a.c)[0].id : 'ver' }); continue; }
    const c = verCaso71(v, f.caso);
    if (c && !c.caso.feito) { v = faz(v, { acao: 'caso', id: c.caso.id, op: c.ops.find(o => !o.nao)!.id }); continue; }
    const t = vai && pode(v, { acao: 'tarde', oque: 'ensaiar' }) ? { oque: 'ensaiar' } : pode(v, { acao: 'tarde', oque: 'casa' }) ? { oque: 'casa' } : { oque: 'gente', com: turmaJ71(v)[0].p.id };
    v = faz(v, { acao: 'tarde', ...t });
  }
  return v;
}

describe('A adolescência', () => {
  it('em vidas bem diferentes, os textos saem inteiros, as decisões mudam e nada é impossível', () => {
    const oferta = new Map<string, Set<string>>(), vistos = new Set<string>(), erros: string[] = [];
    for (const [nome, fazer] of [...VIDAS71, ...VIDAS_RARAS71]) {
      const ids = new Set<string>();
      for (const i of [13, 15, 17]) {
        let v = fazer(i); v = faz(v, { acao: 'comecar' });
        const t = turmaJ71(v).map(x => x.p);
        expect(t.length, nome).toBeGreaterThanOrEqual(4);
        // Com a vida cheia: uma briga, alguém de quem se gosta e uma mentira pendente.
        const cheia = structuredClone(v); cheia.jovem71!.briga = [t[0].id, t[1].id]; cheia.jovem71!.amor = { id: t[2].id, passo: i === 15 ? 2 : 1, gestos: [] }; cheia.jovem71!.mentiras = [{ disse: 'dormiu na casa de uma amiga', verdade: 'estava na festa' }];
        for (const w of [v, cheia]) {
          const x = contextoJ71(w, t[0].id, t[1].id);
          for (const h of horaDe71(x)) if (SUJO71.test(`${h.de} ${h.porque}`)) erros.push(`${nome} hora: ${h.de} ${h.porque}`);
          for (const s of SITUACOES_J71) {
            if (s.quando && !s.quando(x)) continue;
            if (s.quem && !s.quem(x).length) continue;
            const c = s.quem ? contextoJ71(w, s.quem(x)[0].id, t[1].id) : x;
            const ops = s.ops(c); ids.add(s.id); vistos.add(s.id);
            if (ops.filter(o => !o.nao).length < 2) erros.push(`${nome}/${i} ${s.id}: menos de duas saídas`);
            if (new Set(ops.map(o => o.id)).size !== ops.length) erros.push(`${s.id}: ids repetidos`);
            for (const txt of [s.t(c), s.p(c), ...ops.flatMap(o => [o.r, o.t, dizerJ71(c, o.ef, o.sobre)])]) if (SUJO71.test(txt) || !txt.trim() || txt.length > 420) erros.push(`${nome}/${i} ${s.id}: ${txt}`);
            for (const o of ops) { const y = structuredClone(w); aplicarJ71(y, y.jovem71!, o.ef, c.a.p.id, c.b.p.id); expect(Number.isFinite(y.mente.felicidade + y.financas.conta), s.id).toBe(true); }
          }
        }
        for (const j of JEITOS_J71) for (const txt of [j.f(dita71(v, t[0])), ...j.tarde(dita71(v, t[0])), ...Object.values(j.amor).map(a => a[1](dita71(v, t[0])))]) if (SUJO71.test(txt)) erros.push(`${j.id}: ${txt}`);
        v.jovem71!.fest = { t: v.t, sem: 8, fase: 'palco', pronta: 50, pontos: 0, atos: [], diario: [], banda: { p: ['eu', t[0].id, t[1].id, t[2].id], mus: 'nossa' }, inscrito: true };
        for (const w of [v, (() => { const y = structuredClone(v); y.jovem71!.briga = [t[0].id, t[1].id]; return y; })()]) { const c = palco71(w); for (const a of ATOS71) if (!a.quando || a.quando(c)) for (const txt of [typeof a.t === 'string' ? a.t : a.t(c), a.p(c), ...a.ops(c).flatMap(o => [o.r, o.t, o.sobre ?? ''])]) if (SUJO71.test(txt)) erros.push(`ato ${a.id}: ${txt}`); }
      }
      oferta.set(nome, ids);
    }
    expect(erros).toEqual([]);
    // Cada vida tem um conjunto próprio de situações, e quase todas as escritas aparecem em alguma.
    expect(new Set([...oferta.values()].map(s => [...s].sort().join())).size).toBeGreaterThanOrEqual(14);
    // As de época (ep_) têm o próprio teste, com vidas nascidas naqueles anos: vida71_jovemEpoca.
    const faltou = SITUACOES_J71.map(s => s.id).filter(id => !id.startsWith('ep_') && !vistos.has(id));
    expect(faltou.length, faltou.join()).toBeLessThanOrEqual(2);
  }, 120000);
  it('quem cria muda a hora de voltar', () => {
    const regra = VIDAS71.slice(0, 7).map(([, f]) => { const v = faz(f(15), { acao: 'comecar' }); return `${lar71(v)}: ${horaDe71(contextoJ71(v)).map(h => h.porque.length).join()}`; });
    expect(new Set(regra).size).toBeGreaterThanOrEqual(5);
  });
  it('cinco anos jogados: nada se repete, o festival é um só, e a turma se espalha aos 18', () => {
    for (const k of [0, 2, 7]) {
      let v = faz(VIDAS71[k][1](13), { acao: 'comecar' }), festivais = 0;
      const vistas: string[] = [];
      while (idade(v) < 18 && !v.morte) {
        const f = festival71(v);
        if (f) { festivais++; expect(idade(v)).toBeGreaterThanOrEqual(15); expect(idade(v)).toBeLessThanOrEqual(16); v = jogarFestival(v, true); expect(v.jovem71!.show).toBeTruthy(); }
        else if (portaJovem71(v)) {
          for (const c of casosDoAno71(v)) { vistas.push(c.caso.id); v = faz(v, { acao: 'caso', id: c.caso.id, op: c.ops.find(o => !o.nao)!.id }); }
          if (pode(v, { acao: 'tarde', oque: 'saida' })) v = faz(v, { acao: 'tarde', oque: 'saida' });
          expect(pode(v, { acao: 'tarde', oque: 'saida' })).toBe(false);
        }
        if (idade(v) === 17 && !v.jovem71!.foto && pode(v, { acao: 'foto', com: 'ninguem' })) v = faz(v, { acao: 'foto', com: turmaJ71(v)[0]?.p.id ?? 'ninguem' });
        v = ano(v);
      }
      expect(festivais).toBeLessThanOrEqual(1);
      expect(new Set(vistas).size, vistas.join()).toBe(vistas.length);
      expect(vistas.length).toBeGreaterThanOrEqual(6);
      expect(v.jovem71!.fim).toBeDefined(); expect(portaJovem71(v)).toBe(false);
    }
  });
  it('o festival: na banda e na plateia, dentro do mesmo ano, e chama no modo rápido só quem se inscreveu', () => {
    let v = jovem71(15, { semente: 120 }); for (let k = 1; anoDoFestival71(v) !== 15 || !v.educacao.basica; k++) v = jovem71(15, { semente: 120 + k * 7 });
    v = faz(v, { acao: 'comecar' });
    const t0 = v.t, f = festival71(v)!;
    expect(f.sem).toBe(1); expect(pode(v, { acao: 'tarde', oque: 'saida' })).toBe(false);
    expect(esperas58(v).some(e => e.id.startsWith('jovem71'))).toBe(false);
    const dentro = faz(v, { acao: 'inscrever', vai: true });
    expect(esperas58(dentro).some(e => e.id.startsWith('jovem71'))).toBe(true);
    const a = jogarFestival(v, true), b = jogarFestival(v, false);
    expect(a.t).toBe(t0); expect(['otimo', 'bom', 'ruim']).toContain(a.jovem71!.show); expect(b.jovem71!.show).toBe('plateia');
    expect(a.jovem71!.fest!.sem).toBe(SEMANAS71);
    // Quem se inscreve e avança o ano sem jogar: aconteceu, sem pegar a pessoa numa mentira.
    const c = ano(dentro); expect(c.jovem71!.show).toBeTruthy(); expect(festival71(c)).toBeUndefined();
  });
  it('sem procurar a turma nada muda; o ano sem jogar passa; save vai e volta; preso, a porta some', () => {
    let v = jovem71(14, { semente: 130 }); v.infancia70 = undefined;
    const w = ano(v); expect(w.jovem71).toBeUndefined();
    v = faz(v, { acao: 'comecar' });
    const x = ano(v); expect(x.jovem71!.hoje === undefined || x.jovem71!.hoje.t === x.t).toBe(true); expect(x.jovem71!.mentiras).toHaveLength(0);
    const volta = importarVida(exportarVida(v)); expect((volta as unknown as { vida: Vida }).vida.jovem71).toEqual(v.jovem71);
    expect(JSON.stringify(v.jovem71).length).toBeLessThan(2500);
    v.justica = { ...(v.justica ?? {}), prisao: { t: v.t } } as never; expect(portaJovem71(v)).toBe(false); expect(pode(v, { acao: 'tarde', oque: 'saida' })).toBe(false);
  });
  it('os ids das situações são únicos e a de quem se gosta existe', () => { expect(new Set(SITUACOES_J71.map(s => s.id)).size).toBe(SITUACOES_J71.length); expect(situacaoJ71('amor_quem')).toBeTruthy(); });
});
