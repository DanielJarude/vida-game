/**
 * VIDA 71 · PRIMEIRA NOTA: a audição às cegas, a batalha, a semifinal e a final. Você desenha a curva da voz em cada
 * trecho; o fôlego limita, a técnica decide se o agudo sai limpo, e três públicos votam.
 */
import type { Vida } from '../tipos';
import { clamp, type Rng } from '../rng';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { habilidade } from '../sistemas/frentes';
import { anota71, chamarFora71, comum71, confia71, ctxVida71, de71, encerrar71, lembrar71, lista71, nome71, rng71, tirar71, vistas71, type Comum71, type Gente71 } from './reality71base';
import { CLASSE71, ENSAIOS71, FINAIS71, generoDe71, MEUS71, RIVAIS71M, RUA71, SEMIS71, TECNICOS71, TITULOS71, type Classe71, type Curva71, type Ensaio71, type Pub71, type Volta71 } from './dados/musica71dados';

export type Jeito71 = 'dividir' | 'tomar' | 'abrir';
/** A canção em números: a classe, o título e a curva, por posição nos dados. */
export type MusicaId71 = [classe: Classe71, titulo: number, curva: number];
export interface Mus71 extends Comum71 {
  f: 'musica'; fase: 'fora' | 'audicao' | 'viraram' | 'treino' | 'batalha' | 'resBat' | 'vivo' | 'resVivo' | 'fim'; r: number; voz: number; tec: number; p3: Record<Pub71, number>;
  musicas: MusicaId71[]; usadas: number[]; jurados: Gente71[]; virou: string[]; tecnico: string; ac: number; ruas: string[]; feitos: string[]; segunda?: true; semi: string; final: string;
  ultima?: { m: number; curva: Curva71; falhas: number[]; nota: number; dif: number }; aviso: string; votos: { q: string; n: number }[]; salvo: string; venceu?: true; rivais: string[];
}
export interface Musica71 { n: string; g: string; pede: Curva71; diz: string; pub: Partial<Record<Pub71, number>> }
export const TRECHOS71 = ['Começo', 'Refrão', 'Ponte', 'Final'];

export function abrirMusica71(v: Vida, famoso: boolean, trabalho: { oc?: string; tipo: string }): Mus71 {
  const c = comum71(v, 'musica', famoso, trabalho, Array.from({ length: 11 }, () => ''), [40, 54]), r = rng71(v, c, 'abrir'), vi = vistas71(v), h = habilidade(v, 'musica');
  const tipos = tirar71(r, Object.keys(RIVAIS71M), 8, x => `mr:${x}`, vi), cad = tirar71(r, Object.keys(TECNICOS71), 3, x => `mj:${x}`, vi);
  const classes = Object.keys(CLASSE71) as Classe71[], extra = r.pick(classes), musicas: MusicaId71[] = [];
  for (const cl of [...classes, extra]) { const ti = tirar71(r, TITULOS71[cl].map((_, k) => k).filter(k => !musicas.some(m => m[0] === cl && m[1] === k)), 1, k => `mt:${cl}${k}`, vi)[0], usada = musicas.find(m => m[0] === cl)?.[2]; musicas.push([cl, ti, tirar71(r, [0, 1, 2].filter(k => k !== usada), 1, k => `mc:${cl}${k}`, vi)[0]]); }
  const semi = tirar71(r, SEMIS71, 1, x => `ms:${x.id}`, vi)[0].id, final = tirar71(r, FINAIS71, 1, x => `mf:${x.id}`, vi)[0].id;
  lembrar71(v, [...tipos.slice(0, 4).map(x => `mr:${x}`), ...cad.map(x => `mj:${x}`), ...musicas.flatMap(m => [`mt:${m[0]}${m[1]}`, `mc:${m[0]}${m[2]}`]), `ms:${semi}`, `mf:${final}`]);
  const base = clamp(Math.round(30 + (c.pub - 48) * 0.5));
  const t: Mus71 = { ...c, elenco: c.elenco.slice(0, 8).map((p, k) => ({ ...p, tipo: tipos[k] })), jurados: c.elenco.slice(8).map((p, k) => ({ ...p, id: `j${k}`, tipo: cad[k] })), fase: 'fora', r: 0, voz: 82, tec: clamp(Math.round(46 + h * 0.3)), p3: { jov: base, fam: base, ent: base }, musicas, usadas: [], virou: [], tecnico: '', ac: 2, ruas: [], feitos: [], semi, final, aviso: '', votos: [], salvo: '', rivais: ['p1', 'p2', 'p3'] };
  if (!chamarFora71(v, t, 'antes')) seguirMusica(v, t);
  return t;
}
/** O que a vida lá fora deixou entra aqui, e a etapa começa. */
function seguirMusica(v: Vida, t: Mus71): void {
  t.fora = undefined; t.tec = clamp(t.tec + t.foco * 4); for (const k of ['jov', 'fam', 'ent'] as Pub71[]) t.p3[k] = clamp(t.p3[k] + Math.round((t.pub - 48) * 0.12));
  t.foco = 0;
  if (!t.tecnico) { t.fase = 'audicao'; if (t.tempo < 0) t.voz = clamp(t.voz + t.tempo * 6); t.tempo = 0; return; }
  t.fase = 'treino'; t.ac = Math.max(1, 2 + t.tempo); t.tempo = 0; t.feitos = []; t.aviso = '';
  t.ruas = tirar71(rng71(v, t, 'ruas'), RUA71, 2, x => x.id, t.ruas).map(x => x.id);
}
export const depoisDeForaMusica71 = seguirMusica;

/* ------------------------------------------------------------------ ler */

export function musica71(t: Mus71, k: number): Musica71 {
  const [cl, ti, cu] = t.musicas[k], C = CLASSE71[cl], [pede, diz] = C.curvas[cu];
  return { n: TITULOS71[cl][ti], g: generoDe71(t.pais, cl), pede, diz, pub: C.pub };
}
export const volta71 = (t: Mus71): Volta71 | undefined => (t.r === 1 ? SEMIS71.find(x => x.id === t.semi) : t.r === 2 ? FINAIS71.find(x => x.id === t.final) : undefined);
const da = (t: Mus71) => { const j = t.jurados.find(x => x.id === t.tecnico); return j ? TECNICOS71[j.tipo].da : undefined; };
export const folego71 = (t: Mus71): number => 5 + Math.round(t.voz / 20) + (da(t) === 'folego' ? 1 : 0) + (volta71(t)?.folego ?? 0);
export const limpo71 = (t: Mus71): number => clamp(Math.round(18 + t.tec * 0.6 + t.voz * 0.32 + (volta71(t)?.limpo ?? 0)), 20, 92);
export const somaDaCurva71 = (c: readonly number[]): number => c.reduce((a, b) => a + b, 0);
/** O técnico risca o caminho da música; na audição, ninguém ajuda. */
export const temGuia71 = (t: Mus71): boolean => !!t.tecnico;

export interface EnsaioNaTela71 extends Ensaio71 { p?: string }
export function ensaios71(v: Vida, t: Mus71): EnsaioNaTela71[] {
  const c = ctxVida71(v, t), meus = MEUS71.filter(m => m.cabe(c) && !t.feitos.includes(m.id)), meu = meus.length ? meus[(t.r + t.n + t.ano) % meus.length] : undefined, p = meu?.p?.(c)?.nome;
  const d = da(t), base = ENSAIOS71.map(e => (e.id === 'tecnico' && d === 'tec' ? { ...e, tec: 18, ef: 'A técnica sobe muito; a voz gasta' } : e.id === 'silencio' && d === 'voz' ? { ...e, voz: 32, ef: 'A voz volta quase inteira' } : e));
  return [...base, ...RUA71.filter(x => t.ruas.includes(x.id)), ...(meu ? [{ ...meu, r: meu.r.replace(/\{p\}/g, p ?? ''), txt: meu.txt.replace(/\{p\}/g, p ?? '') }] : [])];
}

/* ------------------------------------------------------------------ o que dá para fazer */

export type OpMus71 = { acao: 'cantar'; m: number; curva: Curva71; jeito?: Jeito71 } | { acao: 'tecnico'; quem: string } | { acao: 'segunda' } | { acao: 'sair' } | { acao: 'ensaio'; id: string } | { acao: 'subir' } | { acao: 'seguir' };
const NAO = bloqueio('impossivel', 'Agora não.');
export function podeMus71(v: Vida, t: Mus71, op: OpMus71): Veredito {
  switch (op.acao) {
    case 'cantar':
      if (!['audicao', 'batalha', 'vivo'].includes(t.fase) || !t.musicas[op.m] || t.usadas.includes(op.m)) return NAO;
      if (op.curva.length !== 4 || op.curva.some(x => ![1, 2, 3].includes(x)) || somaDaCurva71(op.curva) > folego71(t)) return bloqueio('requisito', 'Falta fôlego para tanto.');
      return t.fase === 'batalha' && !op.jeito ? bloqueio('requisito', `Escolha como cantar com ${nome71(t, 'p0')}.`) : PERMITIDO;
    case 'tecnico': return t.fase === 'viraram' && t.virou.includes(op.quem) ? PERMITIDO : NAO;
    case 'segunda': return t.fase === 'viraram' && !t.virou.length && !t.segunda ? PERMITIDO : NAO;
    case 'sair': return (t.fase === 'viraram' && !t.virou.length) || (t.fase === 'resBat' && !t.venceu && !t.salvo) ? PERMITIDO : NAO;
    case 'ensaio': return t.fase === 'treino' && t.ac > 0 && !t.feitos.includes(op.id) && ensaios71(v, t).some(e => e.id === op.id) ? PERMITIDO : NAO;
    case 'subir': return t.fase === 'treino' && t.ac < 1 ? PERMITIDO : NAO;
    case 'seguir': return t.fase === 'resVivo' || (t.fase === 'resBat' && (!!t.venceu || !!t.salvo)) ? PERMITIDO : NAO;
    default: return NAO;
  }
}
function cantar(t: Mus71, m: number, curva: Curva71, r: Rng, extra = 0) {
  const M = musica71(t, m), V = volta71(t), falhas = curva.flatMap((n, k) => (n === 3 && r.next() * 100 > limpo71(t) ? [k] : [])), dif = curva.reduce<number>((a, n, k) => a + Math.abs(n - M.pede[k]), 0);
  const nota = clamp(Math.round(88 - dif * 12 - falhas.length * 15 + (t.tec - 50) * (V?.tec ? 0.6 : 0.3) + extra + (r.next() * 6 - 3)));
  t.voz = clamp(t.voz - Math.max(0, somaDaCurva71(curva) - 4) * 3); t.usadas.push(m); t.ultima = { m, curva: [...curva], falhas, nota, dif };
  return { M, falhas, dif, nota };
}
function agrada(t: Mus71, M: Musica71, nota: number, mais = 0): void {
  const V = volta71(t);
  for (const k of ['jov', 'fam', 'ent'] as Pub71[]) t.p3[k] = clamp(Math.round(t.p3[k] + (nota - 60) * 0.35 + ((M.pub[k] ?? 0) * nota) / 80 + mais + (V?.pub?.[k] ?? 0)));
  t.pub = clamp(Math.round((t.p3.jov + t.p3.fam + t.p3.ent) / 3 * 0.75 + 18));
}
const comenta = (c: { falhas: number[]; dif: number }) => (c.falhas.length ? `A voz quebrou no trecho "${TRECHOS71[c.falhas[0]].toLowerCase()}".` : c.dif === 0 ? 'Nenhuma nota fora do lugar. O estúdio segurou o ar.' : c.dif <= 2 ? 'Bonito, com um trecho que pedia outra coisa.' : 'Bem cantado, mas parecia outra música.');
const acaba = (v: Vida, t: Mus71, lugar: number, texto: string): string => { t.fase = 'fim'; return encerrar71(v, t, lugar, [2, 4, 7, 10][lugar > 8 ? 0 : lugar === 7 ? 1 : lugar === 4 && t.r === 1 ? 2 : 3], texto, musica71(t, t.ultima?.m ?? 0).n); };

export function fazerMus71(v: Vida, t: Mus71, op: OpMus71): string {
  t.passo++;
  const r = rng71(v, t, op.acao);
  switch (op.acao) {
    case 'cantar': return t.fase === 'audicao' ? audicao(t, op.m, op.curva, r) : t.fase === 'batalha' ? batalha(t, op.m, op.curva, op.jeito!, r) : aoVivo(t, op.m, op.curva, r);
    case 'tecnico': {
      t.tecnico = op.quem; t.r = 0;
      const d = da(t); if (d === 'pub') { t.p3.jov = clamp(t.p3.jov + 9); t.p3.fam = clamp(t.p3.fam + 8); t.p3.ent = clamp(t.p3.ent + 4); } else if (d === 'ent') t.p3.ent = clamp(t.p3.ent + 16);
      if (chamarFora71(v, t, 'recado')) t.fase = 'fora'; else seguirMusica(v, t);
      return `Agora você é do time de ${t.jurados.find(j => j.id === op.quem)!.nome}.`;
    }
    case 'segunda': t.segunda = true; t.fase = 'audicao'; return `${t.jurados[0].nome} pediu outra música. É a última chance.`;
    case 'sair': return t.fase === 'resBat' ? acaba(v, t, 7, 'Você saiu do "Primeira Nota" na batalha, cantando bem. É o pior jeito e o melhor jeito de sair.') : acaba(v, t, 9, t.segunda ? 'Duas músicas no "Primeira Nota" e três cadeiras de costas. Na saída, alguém do som disse que chorou na segunda.' : 'Você agradeceu às costas de três cadeiras no "Primeira Nota". Uma delas, depois, disse que se arrependeu.');
    case 'ensaio': {
      const e = ensaios71(v, t).find(x => x.id === op.id)!;
      t.voz = clamp(t.voz + (e.voz ?? 0)); t.tec = clamp(t.tec + (e.tec ?? 0)); for (const [k, n] of Object.entries(e.pub ?? {})) t.p3[k as Pub71] = clamp(t.p3[k as Pub71] + n);
      t.feitos.push(e.id); t.ac--; t.aviso = e.txt; return e.txt;
    }
    case 'subir': t.fase = t.r === 0 ? 'batalha' : 'vivo'; t.aviso = ''; return t.r === 0 ? 'A batalha.' : volta71(t)!.t;
    case 'seguir': return adiante(v, t);
    default: return '';
  }
}
function audicao(t: Mus71, m: number, curva: Curva71, r: Rng): string {
  const c = cantar(t, m, curva, r), cl = t.musicas[m][0], agudos = curva.filter(n => n === 3).length;
  t.virou = t.jurados.filter(j => {
    switch (TECNICOS71[j.tipo].vira) {
      case 'final': return curva[3] === 3 && !c.falhas.includes(3) && c.dif <= 4;
      case 'exato': return c.dif <= 1 && !c.falhas.length;
      case 'risco': return (agudos >= 2 || !!c.M.pub.jov) && c.nota > 52;
      case 'raiz': return (cl === 'raiz' || cl === 'cancao') && c.dif <= 2 && !c.falhas.length;
      case 'baixo': return curva.filter(n => n === 1).length >= 2 && c.dif <= 3 && !c.falhas.length;
      default: return c.nota > 70 || (t.famoso && c.nota > 55);
    }
  }).map(j => j.id);
  t.fase = 'viraram'; t.aviso = comenta(c);
  const nomes = t.jurados.filter(j => t.virou.includes(j.id)).map(j => j.nome);
  anota71(t, `Audição com "${c.M.n}": ${nomes.length ? `${lista71(nomes)} ${nomes.length > 1 ? 'viraram' : 'virou'}` : 'ninguém virou'}.`);
  return t.aviso;
}
const JEITOS: Record<Jeito71, { nota: number; pub: number; conf: number; txt: string }> = {
  dividir: { nota: 0, pub: 2, conf: 9, txt: 'Vocês dividiram os versos.' }, tomar: { nota: 9, pub: -7, conf: -26, txt: 'Você entrou no refrão de {k}.' }, abrir: { nota: -4, pub: 9, conf: 26, txt: 'Você fez a segunda voz e deixou {k} brilhar.' }
};
function batalha(t: Mus71, m: number, curva: Curva71, jeito: Jeito71, r: Rng): string {
  const J = JEITOS[jeito], c = cantar(t, m, curva, r, J.nota + (da(t) === 'duelo' ? 6 : 0)), rival = de71(t, 'p0')!, dele = Math.round(68 + r.next() * 28 + (RIVAIS71M[rival.tipo].forca - 82) * 0.2);
  agrada(t, c.M, c.nota, J.pub); confia71(rival, J.conf);
  const outro = t.virou.find(q => q !== t.tecnico) ?? '';
  if (c.nota >= dele) t.venceu = true; else { t.salvo = outro; if (outro) t.tecnico = outro; }
  t.votos = [{ q: 'eu', n: c.nota }, { q: 'p0', n: dele }]; t.fase = 'resBat'; t.aviso = `${comenta(c)} ${J.txt.replace('{k}', rival.nome)}`;
  anota71(t, `Batalha com ${rival.nome}: ${t.venceu ? 'você venceu' : outro ? `você perdeu e ${t.jurados.find(j => j.id === outro)!.nome} levou você para o time` : 'você perdeu'}.`);
  return t.aviso;
}
function aoVivo(t: Mus71, m: number, curva: Curva71, r: Rng): string {
  const c = cantar(t, m, curva, r); agrada(t, c.M, c.nota);
  const meu = (t.p3.jov + t.p3.fam + t.p3.ent) / 3 + c.nota * 0.35, bruto = [{ q: 'eu', n: meu }, ...t.rivais.map(q => ({ q, n: RIVAIS71M[de71(t, q)!.tipo].forca + 23 + (t.r - 1) * 21 + (r.next() * 18 - 9) }))], s = bruto.reduce((a, x) => a + x.n ** 2, 0);
  t.votos = bruto.map(x => ({ q: x.q, n: Math.round((x.n ** 2 / s) * 100) })).sort((a, b) => b.n - a.n || (a.q === 'eu' ? -1 : 1)); t.fase = 'resVivo'; t.aviso = comenta(c);
  anota71(t, `${t.r === 1 ? 'Semifinal' : 'Final'} com "${c.M.n}": ${t.votos.find(x => x.q === 'eu')!.n}% dos votos.`);
  return t.aviso;
}
function adiante(v: Vida, t: Mus71): string {
  if (t.fase === 'resBat') {
    if (t.venceu) de71(t, 'p0')!.fora = 1;
    for (const q of ['p4', 'p5', 'p6', 'p7']) de71(t, q)!.fora = 1;
    t.r = 1;
  } else {
    const meu = t.votos.findIndex(x => x.q === 'eu') + 1, sai = t.votos[t.votos.length - 1].q, M = musica71(t, t.ultima!.m).n;
    if (t.r === 2) return acaba(v, t, meu, meu === 1 ? `Você venceu o "Primeira Nota" com "${M}". O país ainda estava cantando quando apagaram as luzes.` : `${nome71(t, t.votos[0].q)} venceu o "Primeira Nota" com ${t.votos[0].n}%. Você cantou "${M}" com o estúdio de pé.`);
    if (sai === 'eu') return acaba(v, t, 4, `A menor votação da semifinal do "Primeira Nota" foi a sua. Você saiu com a voz rouca e "${M}" na boca do povo.`);
    de71(t, sai)!.fora = 2; t.rivais = t.rivais.filter(q => q !== sai); t.r = 2;
  }
  t.votos = []; t.aviso = '';
  if (t.r === 1 && chamarFora71(v, t, 'recado')) t.fase = 'fora'; else seguirMusica(v, t);
  return t.r === 2 ? 'Você está na final.' : 'Você está na semifinal.';
}

/** A curva que a música pede, cortada até caber no fôlego. */
export function curvaQueCabe71(t: Mus71, m: number): Curva71 {
  const c = [...musica71(t, m).pede] as Curva71;
  for (let g = 0; g < 8 && somaDaCurva71(c) > folego71(t); g++) { const k = c.lastIndexOf(Math.max(...c) as 1 | 2 | 3); c[k] = Math.max(1, c[k] - 1) as 1 | 2 | 3; }
  return c;
}
/** Uma etapa sem as suas escolhas. */
export function correrMusica71(v: Vida, t: Mus71): string {
  let s = '';
  for (let g = 0; g < 10 && t.fase !== 'fim'; g++) {
    if (t.fase === 'audicao' || t.fase === 'batalha' || t.fase === 'vivo') { const m = t.musicas.map((_, k) => k).filter(k => !t.usadas.includes(k)).sort((a, b) => somaDaCurva71(musica71(t, a).pede) - somaDaCurva71(musica71(t, b).pede))[0]; s = fazerMus71(v, t, { acao: 'cantar', m, curva: curvaQueCabe71(t, m), ...(t.fase === 'batalha' ? { jeito: 'dividir' as const } : {}) }); }
    else if (t.fase === 'viraram') { if (t.virou.length) return `${s} ${fazerMus71(v, t, { acao: 'tecnico', quem: t.virou[0] })}`.trim(); s = fazerMus71(v, t, { acao: t.segunda ? 'sair' : 'segunda' }); }
    else if (t.fase === 'treino') s = t.ac > 0 ? fazerMus71(v, t, { acao: 'ensaio', id: !t.feitos.includes('silencio') && t.voz < 70 ? 'silencio' : ensaios71(v, t).find(e => !t.feitos.includes(e.id))!.id }) : fazerMus71(v, t, { acao: 'subir' });
    else if (t.fase === 'resBat') return fazerMus71(v, t, { acao: t.venceu || t.salvo ? 'seguir' : 'sair' });
    else if (t.fase === 'resVivo') return fazerMus71(v, t, { acao: 'seguir' });
    else break;
  }
  return s;
}
