/** Quem joga os programas da VIDA 71 nos testes: ao acaso, ou lendo só o que a tela mostra. */
import type { Vida } from '../tipos';
import type { Rng } from '../rng';
import { podeTentar } from '../plausibilidade';
import { dispReality71, type OpReality71, type Reality71 } from '../v71/reality71';
import { dizerFora71 } from '../v71/reality71base';
import { CASOS_VIDA71 } from '../v71/dados/vidaNoReality71';
import { casoAtual71, pede71, pratoAtual71, pratos71, repartir71, type Coz71 } from '../v71/realityCozinha71';
import { IMPREVISTOS71 } from '../v71/dados/cozinha71dados';
import { oficio71, sitAtual71, tribo71, type Mata71 } from '../v71/realityIlha71';
import { SITUACOES71I } from '../v71/dados/ilha71dados';
import { curvaQueCabe71, ensaios71, folego71, musica71, somaDaCurva71, type Mus71 } from '../v71/realityMusica71';

const pode = (v: Vida, op: OpReality71) => podeTentar(dispReality71(v, op));
const pega = <T,>(r: Rng, xs: T[]) => xs[r.int(0, xs.length - 1)];

/** O próximo gesto de quem joga ao acaso ou lendo a tela com atenção. */
export function gesto(v: Vida, t: Reality71, bem: boolean, r: Rng): SemO {
  if (t.fase === 'fora') { if (t.fora!.feito) return { acao: 'depois' }; const ops = dizerFora71(v, t)!.ops.filter(o => pode(v, { o: 'reality71', acao: 'fora', op: o.k })); return { acao: 'fora', op: (bem ? [...ops].sort((a, b) => valorFora(t, b.k) - valorFora(t, a.k))[0] : pega(r, ops)).k }; }
  return t.f === 'cozinha' ? { acao: 'cozinha', op: naCozinha(v, t, bem, r) } : t.f === 'ilha' ? { acao: 'ilha', op: naIlha(v, t, bem, r) } : { acao: 'musica', op: naMusica(v, t, bem, r) };
}
type SemO = OpReality71 extends infer T ? T extends OpReality71 ? Omit<T, 'o'> : never : never;
const valorFora = (t: Reality71, k: number) => { const e = CASOS_VIDA71.find(c => c.id === t.fora!.id)!.ops[k].e; return (e.foco ?? 0) + (e.tempo ?? 0) + (e.grupo ?? 0) * 0.5 + (e.pub ?? 0) * 0.5; };
function naCozinha(v: Vida, t: Coz71, bem: boolean, r: Rng): Extract<OpReality71, { acao: 'cozinha' }>['op'] {
  const vivos = t.elenco.filter(p => p.fora === undefined);
  switch (t.fase) {
    case 'dupla': return { acao: 'dupla', quem: (bem ? [...vivos].sort((a, b) => b.conf - a.conf)[0] : pega(r, vivos)).id };
    case 'prato': { const ps = pratos71(v, t), nota = (k: number) => { const p = ps[k], tot = pede71(t, p).reduce((a, b) => a + b, 0); return p.v[0] + p.v[1] + p.v[2] - Math.max(0, tot - t.mins) / 5 * 1.6 + Math.min(10, Math.max(0, t.mins - tot)) * 0.06 + (p.mem ? 1 : 0); }; return { acao: 'prato', k: bem ? ps.map((_, k) => k).sort((a, b) => nota(b) - nota(a))[0] : r.int(0, ps.length - 1) }; }
    case 'tempo': { if (bem) return { acao: 'tempo', t: repartir71(t, pratoAtual71(v, t)!) }; const a = r.int(1, 5) * 5, b = r.int(1, 4) * 5; return { acao: 'tempo', t: [a, b, Math.max(5, Math.min(t.mins - a - b, r.int(1, 5) * 5))] }; }
    case 'caso': { const c = casoAtual71(v, t)!, ops = c.ops.filter(o => !o.nao), x = IMPREVISTOS71.find(i => i.id === t.caso!.id)!; const vale = (k: number) => { const o = x.ops[k], s = (y?: readonly number[]) => (y ?? []).reduce<number>((a, b) => a + b, 0); return s(o.soma) - (o.gasta ?? 0) * 0.12 + (o.sorte ? o.sorte.p * s(o.sorte.bem.soma) + (1 - o.sorte.p) * s(o.sorte.mal.soma) : 0) + (o.honesta ? 0.6 : 0) - (o.disfarce ? 1 : 0); }; return { acao: 'caso', op: (bem ? [...ops].sort((a, b) => vale(b.k) - vale(a.k))[0] : pega(r, ops)).k }; }
    default: return { acao: 'seguir' };
  }
}
function naIlha(v: Vida, t: Mata71, bem: boolean, r: Rng): Extract<OpReality71, { acao: 'ilha' }>['op'] {
  const g = tribo71(t);
  switch (t.fase) {
    case 'sit': { const ops = sitAtual71(v, t)!.ops, x = SITUACOES71I.find(s => s.id === t.sit!.id)!; const vale = (k: number) => { const e = x.ops[k].e ?? x.ops[k].sorte!.bem.e, m = x.ops[k].sorte?.p ?? 1; return m * ((e.k ?? 0) + (e.todos ?? 0) * 2.5 + (e.en ?? 0) * 0.6 + ((e.agua ?? 0) + (e.comida ?? 0) + (e.fogo ?? 0) + (e.abrigo ?? 0)) * 0.2); }; return { acao: 'sit', op: (bem ? [...ops].sort((a, b) => vale(b.k) - vale(a.k))[0] : pega(r, ops)).k }; }
    case 'campo': {
      if (t.ac < 1) return { acao: 'noite' };
      if (!bem) { const q = pega(r, g); return r.chance(0.3) && q ? (q.conf >= 58 && !t.ali.includes(q.id) ? { acao: 'aliar', quem: q.id } : { acao: 'conversar', quem: q.id }) : { acao: 'tarefa', que: pega(r, ['agua', 'fogo', 'pescar', 'abrigo', 'dormir'] as const) }; }
      const alia = [...g].sort((a, b) => b.conf - a.conf).find(q => q.conf >= 58 && !t.ali.includes(q.id)); if (alia) return { acao: 'aliar', quem: alia.id };
      if (t.fogo <= 0) return { acao: 'tarefa', que: 'fogo' }; if (t.agua < 28) return { acao: 'tarefa', que: 'agua' }; if (t.comida < 18) return { acao: 'tarefa', que: 'pescar' }; if (t.en < 40) return { acao: 'tarefa', que: 'dormir' };
      const of = oficio71(v, t);
      if (of && !t.feitas.includes('oficio') && !((of.e.comida ?? 0) > 0 && t.comida >= 45)) return { acao: 'tarefa', que: 'oficio' };
      const perto = [...g].filter(q => !t.ali.includes(q.id)).sort((a, b) => b.conf - a.conf)[0]; if (perto) return { acao: 'conversar', quem: perto.id };
      return { acao: 'tarefa', que: t.abrigo < 55 ? 'abrigo' : 'fogo' };
    }
    case 'noite': return { acao: 'irprova' };
    case 'prova': return { acao: 'prova', como: bem ? (t.en > 55 ? 'tudo' : 'calma') : pega(r, ['tudo', 'calma', 'poupar'] as const) };
    case 'resultado': return t.imune === 'tribo' ? { acao: 'adiante' } : { acao: 'conselho' };
    case 'conselho': { const ops = g.filter(q => q.id !== t.imune), ord = [...ops].sort((a, b) => a.conf + (t.ali.includes(a.id) ? 99 : 0) - b.conf - (t.ali.includes(b.id) ? 99 : 0)); return { acao: 'votar', quem: (bem ? ord[0] : pega(r, ops)).id, usa: t.amuleto && t.imune !== 'eu' }; }
    case 'votos': return { acao: 'adiante' };
    default: return { acao: 'juri', tom: bem ? (t.vitorias + t.ali.length >= 2 ? 'assume' : 'agradece') : pega(r, ['assume', 'agradece', 'acusa'] as const) };
  }
}
function naMusica(v: Vida, t: Mus71, bem: boolean, r: Rng): Extract<OpReality71, { acao: 'musica' }>['op'] {
  switch (t.fase) {
    case 'audicao': case 'batalha': case 'vivo': {
      const ks = t.musicas.map((_, k) => k).filter(k => !t.usadas.includes(k)), jeito = t.fase === 'batalha' ? { jeito: bem ? 'dividir' as const : pega(r, ['dividir', 'tomar', 'abrir'] as const) } : {};
      if (!bem) { const c = [1, 1, 1, 1].map(() => r.int(1, 3)) as [1, 1, 1, 1]; while (somaDaCurva71(c) > folego71(t)) { const k = r.int(0, 3); c[k] = Math.max(1, c[k] - 1) as 1; } return { acao: 'cantar', m: pega(r, ks), curva: c, ...jeito }; }
      const perde = (k: number) => somaDaCurva71(musica71(t, k).pede) - somaDaCurva71(curvaQueCabe71(t, k)), ag = (k: number) => musica71(t, k).pede.filter(n => n === 3).length, pub = (k: number) => Object.values(musica71(t, k).pub).reduce((a, b) => a + b!, 0)!;
      const m = [...ks].sort((a, b) => (perde(a) * 12 + ag(a) * 5 - (t.fase === 'vivo' ? pub(a) * 0.3 : 0)) - (perde(b) * 12 + ag(b) * 5 - (t.fase === 'vivo' ? pub(b) * 0.3 : 0)))[0];
      return { acao: 'cantar', m, curva: curvaQueCabe71(t, m), ...jeito };
    }
    case 'viraram': return t.virou.length ? { acao: 'tecnico', quem: bem ? t.virou[0] : pega(r, t.virou) } : t.segunda ? { acao: 'sair' } : { acao: 'segunda' };
    case 'treino': { if (t.ac < 1) return { acao: 'subir' }; const es = ensaios71(v, t).filter(e => !t.feitos.includes(e.id)), vale = (e: (typeof es)[number]) => (e.tec ?? 0) * 0.8 + (e.voz ?? 0) * (t.voz < 65 ? 0.7 : 0.15) + Object.values(e.pub ?? {}).reduce((a, b) => a + b!, 0)! * (t.r ? 0.7 : 0.4); return { acao: 'ensaio', id: (bem ? [...es].sort((a, b) => vale(b) - vale(a))[0] : pega(r, es)).id }; }
    case 'resBat': return { acao: t.venceu || t.salvo ? 'seguir' : 'sair' };
    default: return { acao: 'seguir' };
  }
}
