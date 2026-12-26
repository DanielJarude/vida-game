/**
 * VIDA 71 · QUEM ENSINA: o personal, a sala de dança, a aula de música e a escolinha de futebol.
 *
 *   os alunos     dois por vez, com nome, meta e vontade (`fio71`); cada história é da pessoa e daquele ofício
 *   o jogo do ano  personal: a carga de cada um, e o que a turma de janeiro traz · dança: o espetáculo (tema, ensaio, quem
 *                 vai na frente) · música: o recital (a altura da peça de cada um) · escolinha: o campeonato
 *   o rumo        com quem se trabalha: muda quem bate na porta
 *
 * O dinheiro e a freguesia são os do emprego. A turma da escolinha é a da VIDA 30 (`oficio30`): o talento sai de lá.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { habilidade } from '../sistemas/frentes';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ofTurma71, type OfTurma71 } from '../sistemas/portas71';
import { sortear71 } from './retrato71';
import { aberto71, anoDosFios71, aplicaEf71, chance71, ctxFio71, despede71, dizFio71, efeitoOp71, encheFios71, escolheRumo71, lim71, novaLida71, pendentes71, podeRumo71, responde71, type Cfg71, type Fio71, type Lida71, type Op71 } from './fio71';
import { CASOS_TREINO, FIOS_TREINO, RUMOS_TREINO } from './dados/alunos71';
import { FIOS_DANCA, RUMOS_DANCA, TEMAS_DANCA } from './dados/danca71';
import { FIOS_MUSICA, PECAS71, RECITAL_BEM, RECITAL_MAL, RUMOS_MUSICA } from './dados/musica71aulas';
import { FIOS_BOLA, JOGOS71, RUMOS_BOLA } from './dados/bola71';

export interface Feito71 { ano: number; t: string; n: number }
export interface Turma71 extends Lida71 {
  of: OfTurma71;
  /** O jogo do ano: `ops` são as três ofertas (dança) ou o caso (personal) ou o jogo decisivo (escolinha). */
  ano: { t: number; ofertas: string[]; jeito?: number; feito?: string; nota?: number; linhas?: string[] };
  feitos: Feito71[];
}
export type OpTurma71 =
  | { o: 'turma71'; acao: 'comecar' }
  | { o: 'turma71'; acao: 'aluno'; i: number; op: number }
  | { o: 'turma71'; acao: 'carga'; i: number; c: number }
  | { o: 'turma71'; acao: 'rumo'; id: string }
  | { o: 'turma71'; acao: 'caso' | 'jogo'; op: number }
  | { o: 'turma71'; acao: 'jeito'; j: number }
  | { o: 'turma71'; acao: 'espetaculo'; tema: string; foco: number; frente: number }
  | { o: 'turma71'; acao: 'recital'; esc: number[] };

/* ------------------------------------------------------------------ o que é de cada ofício */

export const CARGAS71 = [
  { t: 'Leve', x: 'Anda devagar, e a vontade sobe.' },
  { t: 'Na medida', x: 'Anda no passo da pessoa.' },
  { t: 'Puxada', x: 'Anda mais, a vontade cai, e corpo frágil pode sentir.' }
] as const;
const treinoBase: Cfg71['base'] = (x, d, r) => {
  const c = x.c ?? 1;
  if (c === 2 && d.fragil && r.chance(0.42)) return { p: -8, q: -6, t: 'A carga puxada cobrou: {a} passou dez dias sem treinar, com dor.' };
  return c === 0 ? { p: 0, q: 5 } : c === 1 ? { p: 4, q: 0 } : { p: 9, q: -8 };
};
const base = { lugares: 2, base: () => ({ p: 3, q: 0 }) };
export const CFG_TURMA71: Record<OfTurma71, Cfg71> = {
  treino: { ...base, id: 'treino', meta: 'a meta', vontade: 'a vontade', fios: FIOS_TREINO, rumos: RUMOS_TREINO, hab: v => 50 + Math.min(35, (v.trabalho.experiencia['educacao_fisica'] ?? 0) / 6), base: treinoBase, pagamento: 'Aulas à parte' },
  danca: { ...base, id: 'danca', meta: 'a dança', vontade: 'a vontade', fios: FIOS_DANCA, rumos: RUMOS_DANCA, hab: v => habilidade(v, 'danca'), pagamento: 'Aulas à parte' },
  musica: { ...base, id: 'musica', meta: 'a música', vontade: 'a vontade', fios: FIOS_MUSICA, rumos: RUMOS_MUSICA, hab: v => habilidade(v, 'musica'), pagamento: 'Aulas à parte' },
  bola: { ...base, id: 'bola', meta: 'o jogo', vontade: 'a vontade', fios: FIOS_BOLA, rumos: RUMOS_BOLA, hab: v => habilidade(v, 'futebol'), pagamento: 'Aulas à parte' }
};
export const turmaDe71 = (v: Vida): Turma71 | undefined => (v.turma71 && v.turma71.of === ofTurma71(v) ? v.turma71 : undefined);
export const cfgTurma71 = (h: Turma71): Cfg71 => CFG_TURMA71[h.of];

/* ------------------------------------------------------------------ o jogo do ano */

function abreAno(v: Vida, h: Turma71): void {
  const cfg = cfgTurma71(h);
  encheFios71(v, h, cfg);
  if (h.of === 'bola') oTalento(v, h);
  const c = ctxFio71(v, h, cfg), r = rngDe(v.id, 'anoturma71', h.of, v.t), ofertas: string[] = [];
  if (h.of === 'treino') { const casos = (outro: boolean, espera: number) => sortear71(v, 'casotreino', CASOS_TREINO.filter(k => !k.rumo || k.rumo === h.rumo || outro).map(k => ({ id: k.id, quando: k.quando, peso: k.rumo ? 2 : 1, regra: { espera } })), c, r), x = casos(false, 9) ?? casos(true, 9) ?? casos(true, 4); if (x) ofertas.push(x.id); }
  if (h.of === 'danca') for (let k = 0; k < 3; k++) { const x = sortear71(v, 'temadanca', TEMAS_DANCA.filter(t => !ofertas.includes(t.id) && (!t.rumo || t.rumo === h.rumo)).map(t => ({ id: t.id, quando: t.quando, peso: t.rumo ? 2 : 1, regra: { espera: 5 } })), c, r) ?? TEMAS_DANCA.find(t => !t.rumo && !t.quando && !ofertas.includes(t.id) && !h.feitos.slice(0, 3).some(y => y.t === t.t)); if (x) ofertas.push(x.id); }
  h.ano = { t: v.t, ofertas };
}
/** O melhor da turma da VIDA 30 é o talento desta história: o mesmo nome, a mesma idade. */
function oTalento(v: Vida, h: Turma71): void {
  const x = h.fios.find(y => y.id === 'b_talento' && y.k === 0 && y.t0 === v.t), a = (v.oficio30?.alunos ?? []).filter(y => !y.destino && y.indicado === undefined).sort((p, q) => q.talento - p.talento)[0];
  if (!x || !a) return;
  const [nome, ...resto] = a.nome.split(' '), i = anoDe(v.t) - a.nasc;
  if (i < 9 || i > 15) return;
  x.g = { nome, sobrenome: resto.join(' '), genero: nome.endsWith('a') ? 'feminino' : 'masculino', idade: i };
}
export interface EscolhaTela71 { op: number; r: string; ef: string }
/** Personal: o caso do ano. Escolinha: o jogo que decide. */
export function casoTurma71(v: Vida, h: Turma71): { t: string; x: string; ops: EscolhaTela71[] } | undefined {
  const cfg = cfgTurma71(h), c = ctxFio71(v, h, cfg);
  if (h.ano.feito) return undefined;
  if (h.of === 'treino') { const k = CASOS_TREINO.find(x => x.id === h.ano.ofertas[0]); return k && { t: k.t, x: k.x, ops: k.ops.map((o, op) => ({ op, r: o.r, ef: efeitoOp71(v, cfg, c, k, o, h) })) }; }
  if (h.of !== 'bola' || h.ano.jeito === undefined) return undefined;
  const j = JOGOS71.find(x => x.id === h.ano.ofertas[0]), q = quemJoga(h);
  return j && { t: 'O jogo que decide o ano', x: dizFio71(v, q, j.x), ops: j.ops.map((o, op) => ({ op, r: dizFio71(v, q, o.r), ef: `${Math.round(chanceJogo71(v, h, o) * 100)}% de chance de vencer.${o.m.q ? ` A vontade de ${q.g.nome} ${o.m.q > 0 ? 'sobe' : 'cai'}.` : ''}${o.m.rep ? ' Mais gente procura você.' : ''}${o.m.e ? ' O estresse sobe.' : ''}${o.m.f ? ' O ânimo sobe.' : ''}` })) };
}
const quemJoga = (h: Turma71): Fio71 => [...h.fios].sort((a, b) => a.p - b.p)[0];
export const chanceJogo71 = (v: Vida, h: Turma71, o: Op71): number => (o.ch === undefined ? 0 : clamp(o.ch + [-0.1, 0.1, 0][h.ano.jeito ?? 2] + (CFG_TURMA71.bola.hab(v) - 55) / 300 + Math.min(0.12, h.anos * 0.012), 0.1, 0.9));

/** Música: a altura que cada um aguenta. */
export const ALTURA71 = ['Fácil', 'No limite', 'Acima do que toca'] as const;
export const chancePeca71 = (v: Vida, x: Fio71, k: number): number => clamp(0.62 + (x.p - [6, 34, 62][k]) / 85 + (habilidade(v, 'musica') - 60) / 300, 0.08, 0.95);
export const peca71 = (v: Vida, x: Fio71, k: number): string => { const l = PECAS71[k]; return l[Math.floor(rngDe(v.id, 'peca71', x.id, x.t0, anoDe(v.t), k).next() * l.length)]; };
/** Dança: o que pesa na noite. */
export function notaEspetaculo71(v: Vida, h: Turma71, tema: string, foco: number, frente: number): number {
  const t = TEMAS_DANCA.find(x => x.id === tema)!, a = frente >= 0 ? h.fios[frente] : undefined;
  return lim71(34 + (foco === t.pede ? 20 : 3) + habilidade(v, 'danca') * 0.16 + Math.min(8, h.anos) + (a ? (a.p - 30) * 0.3 : 5) + rngDe(v.id, 'noite71', v.t).normal() * 7);
}

/* ------------------------------------------------------------------ as ações */

export function dispTurma71(v: Vida, op: OpTurma71): Veredito {
  const of = ofTurma71(v), h = turmaDe71(v);
  if (!of) return bloqueio('requisito', 'Só para quem dá aula.');
  if (op.acao === 'comecar') return h ? bloqueio('incompativel', 'As aulas já começaram.') : PERMITIDO;
  if (!h) return bloqueio('requisito', 'As aulas ainda não começaram.');
  const cfg = cfgTurma71(h), jaFoi = h.ano.feito ? bloqueio('requisito', 'Isso já foi, neste ano.') : PERMITIDO;
  switch (op.acao) {
    case 'aluno': { const x = h.fios[op.i], s = x && aberto71(v, cfg, x); return s?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Isso já passou.'); }
    case 'carga': return h.of === 'treino' && h.fios[op.i] && CARGAS71[op.c] ? PERMITIDO : bloqueio('impossivel', 'Essa carga não existe.');
    case 'rumo': return !cfg.rumos.some(r => r.id === op.id) ? bloqueio('impossivel', 'Esse rumo não existe.') : h.rumo === op.id ? bloqueio('incompativel', 'É o seu rumo de agora.') : podeRumo71(v, h) ? PERMITIDO : bloqueio('requisito', `Você mudou há pouco. Dá para mudar de novo em ${anoDe(h.tRumo! + 36)}.`);
    case 'caso': return h.of !== 'treino' || !casoTurma71(v, h)?.ops[op.op] ? bloqueio('impossivel', 'Isso já passou.') : jaFoi;
    case 'jeito': return h.of !== 'bola' || ![0, 1, 2].includes(op.j) ? bloqueio('impossivel', 'Isso não existe.') : !h.fios.length ? bloqueio('requisito', 'Falta gente no time.') : h.ano.jeito !== undefined ? bloqueio('requisito', 'O campeonato já começou.') : jaFoi;
    case 'jogo': return h.of !== 'bola' || !casoTurma71(v, h)?.ops[op.op] ? bloqueio('requisito', 'O campeonato ainda não chegou aí.') : jaFoi;
    case 'espetaculo': return h.of !== 'danca' || !h.ano.ofertas.includes(op.tema) || ![0, 1, 2].includes(op.foco) || (op.frente >= 0 && !h.fios[op.frente]) ? bloqueio('impossivel', 'Falta escolher o tema, o ensaio e quem vai na frente.') : jaFoi;
    case 'recital': return h.of !== 'musica' || !h.fios.length || op.esc.length !== h.fios.length || op.esc.some(k => ![0, 1, 2].includes(k)) ? bloqueio('impossivel', 'Falta escolher a peça de alguém.') : jaFoi;
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}
const guarda = (v: Vida, h: Turma71, t: string, n: number) => { h.feitos = [{ ano: anoDe(v.t), t, n }, ...h.feitos].slice(0, 12); };

export function fazerTurma71(v: Vida, op: OpTurma71): string {
  if (op.acao === 'comecar') {
    const e = v.trabalho.atual!;
    v.turma71 = { ...novaLida71(v, `${ofTurma71(v)}:${e.tInicio}`), of: ofTurma71(v)!, ano: { t: v.t, ofertas: [] }, feitos: [] };
    // Quem já ensina há anos não começa do zero.
    v.turma71.anos = Math.min(12, Math.floor((v.t - e.tInicio) / 12));
    abreAno(v, v.turma71);
    const [a, b] = v.turma71.fios;
    return a ? `${a.g.nome}${b ? ` e ${b.g.nome}` : ''}: ${b ? 'os nomes estão' : 'o nome está'} na primeira folha do caderno.` : 'O caderno está aberto, à espera do primeiro nome.';
  }
  const h = turmaDe71(v)!, cfg = cfgTurma71(h), c = ctxFio71(v, h, cfg);
  switch (op.acao) {
    case 'aluno': { const x = h.fios[op.i], t = responde71(v, h, cfg, op.i, op.op); if (x.id === 'b_talento' && !h.fios.includes(x) && h.antes[0]?.n === 0) indica(v, x); return t; }
    case 'carga': h.fios[op.i].c = op.c; return '';
    case 'rumo': return escolheRumo71(v, h, cfg, op.id);
    case 'caso': {
      const k = CASOS_TREINO.find(x => x.id === h.ano.ofertas[0])!, o = k.ops[op.op], bem = o.ch === undefined || rngDe(v.id, 'caso71t', k.id, v.t, op.op).chance(chance71(c, k, o));
      aplicaEf71(v, h, cfg, bem ? o.m : o.m2 ?? {});
      return (h.ano.feito = bem ? o.t : o.t2 ?? o.t);
    }
    case 'jeito': {
      h.ano.jeito = op.j;
      for (const x of h.fios) x.q = lim71(x.q + [6, -4, 2][op.j], 4);
      const x = sortear71(v, 'jogobola', JOGOS71.map(j => ({ id: j.id, quando: j.quando, regra: { espera: 9 } })), c, rngDe(v.id, 'jogo71', v.t));
      h.ano.ofertas = [x?.id ?? JOGOS71[h.anos % JOGOS71.length].id];
      return ['O time inteiro na folha, com os minutos divididos na régua.', 'Onze nomes na folha. O décimo segundo perguntou se a folha tinha verso.', 'A folha é a da chamada. Quem não veio, viu.'][op.j];
    }
    case 'jogo': {
      const j = JOGOS71.find(x => x.id === h.ano.ofertas[0])!, o = j.ops[op.op], q = quemJoga(h), bem = o.ch !== undefined && rngDe(v.id, 'res71', j.id, v.t, op.op).chance(chanceJogo71(v, h, o));
      const t = dizFio71(v, q, o.ch === undefined || bem ? o.t : o.t2 ?? o.t), antes = lim71(rngDe(v.id, 'camp71', v.t).next() * 3 + 2, 2, 5), lugar = bem ? 1 : antes;
      q.q = lim71(q.q + (o.m.q ?? 0), 4);
      for (const x of h.fios) x.p = lim71(x.p + (bem ? 5 : 2));
      aplicaEf71(v, h, cfg, { ...(bem ? { rep: 4, f: 5 } : { rep: 0, f: -1 }), ...(o.m.rep ? { rep: o.m.rep } : {}), ...(o.m.e ? { e: o.m.e } : {}) });
      h.ano.nota = lugar; h.ano.feito = `${t} ${bem ? 'Campeões do ano.' : `O ano terminou em ${lugar}º lugar.`}`;
      guarda(v, h, bem ? 'Campeões' : `${lugar}º lugar`, bem ? 90 : 60 - lugar * 6);
      if (bem) escrever(v, { texto: `A turma da escolinha foi campeã do ano. ${t}`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
      return h.ano.feito;
    }
    case 'espetaculo': {
      const t = TEMAS_DANCA.find(x => x.id === op.tema)!, n = notaEspetaculo71(v, h, op.tema, op.foco, op.frente), a = op.frente >= 0 ? h.fios[op.frente] : undefined, bom = n >= 62;
      if (a) { a.p = lim71(a.p + (bom ? 14 : 6)); a.q = lim71(a.q + (bom ? 14 : -8), 4); }
      for (const x of h.fios) if (x !== a) x.p = lim71(x.p + 4);
      aplicaEf71(v, h, cfg, bom ? { rep: 4, f: 5, d: 0.3 } : { rep: -1, f: -1, d: 0.15 });
      h.ano.nota = n;
      h.ano.feito = `${bom ? t.bom : t.mau}${a ? ` ${bom ? `${a.g.nome}, na frente, segurou o olhar da sala.` : `${a.g.nome}, na frente, saiu de cena depressa.`}` : ''}`;
      guarda(v, h, t.t, n);
      if (n >= 80) escrever(v, { texto: `O espetáculo "${t.t}" fechou o ano da sua sala de dança. ${t.bom}`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
      return h.ano.feito;
    }
    case 'recital': {
      const usados = new Set<string>(), linhas = h.fios.map((x, i) => {
        const k = op.esc[i], bem = rngDe(v.id, 'recital71', x.id, x.t0, v.t, k).chance(chancePeca71(v, x, k)), l = (bem ? RECITAL_BEM : RECITAL_MAL)[k];
        let j = Math.floor(rngDe(v.id, 'dito71', x.id, v.t).next() * l.length); while (usados.has(l[j]) && usados.size < l.length) j = (j + 1) % l.length;
        // O mesmo comentário não volta em dois recitais seguidos.
        if (h.ano.linhas?.includes(l[j])) j = (j + 1) % l.length;
        usados.add(l[j]);
        x.p = lim71(x.p + (bem ? [4, 10, 17][k] : [0, -2, -3][k])); x.q = lim71(x.q + (bem ? [3, 8, 12][k] : [-4, -8, -12][k]), 4);
        return { t: dizFio71(v, x, l[j].replace(/\{p\}/g, peca71(v, x, k))), bem, k };
      });
      const n = Math.round(linhas.reduce((s, x) => s + (x.bem ? 64 + x.k * 14 : 30 + x.k * 8), 0) / linhas.length);
      aplicaEf71(v, h, cfg, n >= 64 ? { rep: 4, f: 5, d: 0.2 } : n >= 45 ? { rep: 1, f: 1, d: 0.2 } : { rep: -1, f: -2, d: 0.1 });
      h.ano.nota = n; h.ano.linhas = linhas.map(x => x.t); h.ano.feito = linhas.map(x => x.t).join(' ');
      guarda(v, h, h.fios.map((x, i) => `${x.g.nome}, ${peca71(v, x, op.esc[i])}`).join('; '), n);
      return h.ano.feito;
    }
    default: return '';
  }
}
/** A peneira que deu certo entra na conta da VIDA 30: em alguns anos, o clube assina e a notícia volta. */
function indica(v: Vida, x: Fio71): void {
  const a = v.oficio30?.alunos?.find(y => y.nome === `${x.g.nome} ${x.g.sobrenome}`);
  if (a && a.indicado === undefined) { a.indicado = v.t; a.talento = clamp(a.talento + 8); }
}
/** Quantas coisas esperam por você. */
export const pedeTurma71 = (v: Vida): number => { const h = turmaDe71(v); return h ? pendentes71(v, h, cfgTurma71(h)).length + (h.ano.feito ? 0 : 1) : 0; };

registrarExtra38(['turma71'], dispTurma71, fazerTurma71);

registrarGanchoAntesDoAno43(v => {
  const h = v.turma71;
  if (!h) return;
  if (h.of !== ofTurma71(v)) { despede71(v, h, n => `Você deixou de dar aula, e ${n} ${n.includes(' e ') ? 'ficaram' : 'ficou'} com outra pessoa. O caderno com os nomes veio junto.`); v.turma71 = undefined; return; }
  if (h.mun !== v.moradia.municipioId) { despede71(v, h, n => `${n} ${n.includes(' e ') ? 'ficaram' : 'ficou'} na cidade de antes. Você deixou por escrito o que cada um precisava fazer.`); h.mun = v.moradia.municipioId; }
  anoDosFios71(v, h, cfgTurma71(h));
  // O ano sem espetáculo, sem recital ou sem campeonato jogado: aconteceu, sem você escolher. Não rende e não tira.
  if (!h.ano.feito && h.ano.t < v.t) h.novas.push({ treino: '', danca: 'O espetáculo do ano foi uma aula aberta, com as cadeiras da sala.', musica: 'O recital do ano ficou para depois.', bola: 'O campeonato do ano foi jogado sem você no banco: meio da tabela.' }[h.of]);
  h.novas = h.novas.filter(Boolean).slice(0, 3);
  abreAno(v, h);
});
