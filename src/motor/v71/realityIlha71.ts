/**
 * VIDA 71 · MARÉ ALTA: quinze dias numa ilha, em cinco voltas. Em cada volta há três tarefas, uma situação do acampamento,
 * a noite, a prova e, quando se perde, o conselho. No sexto dia as tribos se juntam. No fim, quem saiu decide.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { filhos, idade } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { habilidade } from '../sistemas/frentes';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { cap70 } from '../v70/efeitos70';
import { sortear71 } from './retrato71';
import { anota71, chamarFora71, comum71, confia71, de71, encerrar71, lembrar71, lista71, nome71, publico71, rng71, tirar71, vistas71, vivos71, type Comum71, type Gente71 } from './reality71base';
import { FORCA71, LUGARES71, OFICIOS71I, PROVAS71, SITUACOES71I, TIPOS71I, type Clima71, type CtxSit71, type EfSit71, type Prova71i, type Sit71, type Tarefa71 } from './dados/ilha71dados';

export interface Mata71 extends Comum71 {
  f: 'ilha'; fase: 'fora' | 'campo' | 'sit' | 'noite' | 'prova' | 'resultado' | 'conselho' | 'votos' | 'juri' | 'fim'; r: number; ac: number;
  lugar: string; climas: Clima71[]; provas: string[]; agua: number; fogo: number; comida: number; abrigo: number; en: number;
  /** Quem ainda está na outra tribo. */ outra: string[]; junta: boolean; ali: string[]; amuleto: boolean; vitorias: number; imune: string; sit?: { id: string; k: string }; feitas: Tarefa71[];
  aviso: string[]; votos: { de: string; em: string }[]; sai: string; anulou?: true; juri: { q: string; em: string }[];
}
const MED = ['agua', 'fogo', 'comida', 'abrigo', 'en'] as const;

/** O que a vida da pessoa leva para a ilha: o corpo (forma, saúde e idade), a água, as mãos (com o ofício) e quanto cada tarefa cansa. */
export interface Preparo71 { corpo: number; nada: number; mao: number; cansa: number }
export function preparo71(v: Vida, oc?: string): Preparo71 {
  const o = oc ? ocupacaoOuNula(oc) : undefined, corpo = clamp(Math.round(v.corpo.forma * 0.6 + v.corpo.saude * 0.3 + 10 - Math.max(0, idade(v) - 42) * 0.8));
  const mao = Math.max(habilidade(v, 'manual'), ['construcao', 'manutencao', 'engenharia', 'agro'].includes(o?.setor ?? '') ? 55 : 0);
  return { corpo, nada: habilidade(v, 'natacao'), mao, cansa: Math.max(0.8, Math.min(1.4, 0.95 - (corpo - 60) * 0.009)) };
}
const gasta = (v: Vida, t: Mata71, n: number) => -Math.round(n * preparo71(v, t.oc).cansa);
/** Quem faz bem feito é notado: a confiança que o trabalho traz. */
const notam = (n: number) => (n >= 25 ? 2 : 0);
export const cansa71 = (v: Vida, t: Mata71): string => { const c = preparo71(v, t.oc).cansa; return c < 0.86 ? 'Cansa pouco.' : c > 1.14 ? 'Cansa muito.' : 'Cansa.'; };
/** Em uma linha, na chegada: o que ajuda e o que atrapalha. */
export function bagagem71(v: Vida, t: Mata71): string[] {
  const p = preparo71(v, t.oc), x: string[] = [];
  x.push(p.corpo >= 72 ? 'O seu corpo aguenta bem: cada tarefa cansa menos.' : p.corpo < 48 ? `${idade(v) >= 60 ? 'A idade pesa' : v.corpo.saude < 50 ? 'A saúde pesa' : 'Falta preparo'}: cada tarefa cansa mais.` : 'O seu corpo aguenta o normal.');
  if (p.nada >= 30) x.push('Você nada bem: traz mais comida do mar e leva vantagem nas provas de água.'); else if (p.nada < 15) x.push('Você quase não nada: do mar vem menos, e prova de água vai ser difícil.');
  if (p.mao >= 30) x.push('Você sabe usar as mãos: fogo e abrigo rendem mais, e os outros reparam.');
  return x;
}

export function abrirIlha71(v: Vida, famoso: boolean, trabalho: { oc?: string; tipo: string }): Mata71 {
  const c = comum71(v, 'ilha', famoso, trabalho, Array.from({ length: 7 }, () => ''), [40, 52]), r = rng71(v, c, 'abrir'), vi = vistas71(v);
  const tipos = tirar71(r, Object.keys(TIPOS71I), 7, x => `it:${x}`, vi), lugar = tirar71(r, Object.keys(LUGARES71), 1, x => `il:${x}`, vi)[0], bolsa = [...LUGARES71[lugar].climas];
  const climas = Array.from({ length: 5 }, () => bolsa.splice(r.int(0, bolsa.length - 1), 1)[0]);
  const provas = [...tirar71(r, PROVAS71.filter(p => p.grupo), 2, p => `ip:${p.id}`, vi), ...tirar71(r, PROVAS71.filter(p => !p.grupo), 3, p => `ip:${p.id}`, vi)].map(p => p.id);
  lembrar71(v, [...tipos.map(x => `it:${x}`), `il:${lugar}`, ...provas.map(p => `ip:${p}`)]);
  const elenco = c.elenco.map((p, k): Gente71 => ({ ...p, tipo: tipos[k], conf: k < 3 ? p.conf + 2 : p.conf - 7 }));
  const t: Mata71 = { ...c, elenco, fase: 'fora', r: 0, ac: 3, lugar, climas, provas, agua: 45, fogo: 0, comida: 40, abrigo: 10, en: clamp(Math.round(80 + (preparo71(v, trabalho.oc).corpo - 60) * 0.3), 45, 100), outra: elenco.slice(3).map(p => p.id), junta: false, ali: [], amuleto: false, vitorias: 0, imune: '', feitas: [], aviso: [], votos: [], sai: '', juri: [] };
  if (!chamarFora71(v, t, 'antes')) comecarVolta(t);
  return t;
}
function comecarVolta(t: Mata71): void {
  t.fora = undefined; t.fase = 'campo'; t.ac = Math.max(1, 3 + t.tempo); t.en = clamp(t.en + t.foco * 7); t.tempo = 0; t.foco = 0;
}
export const depoisDeForaIlha71 = comecarVolta;

/* ------------------------------------------------------------------ ler */

export const clima71 = (t: Mata71): Clima71 => t.climas[Math.min(t.r, 4)];
export const prova71 = (t: Mata71): Prova71i => PROVAS71.find(p => p.id === t.provas[Math.min(t.r, 4)])!;
/** Quem está no mesmo fogo que você. */
export const tribo71 = (t: Mata71): Gente71[] => vivos71(t).filter(p => !t.outra.includes(p.id));
const laco = (v: Vida, t: Mata71, a: string, b: string) => rngDe(v.id, 'r71laco', t.n, t.ano, a, b).int(50, 76);
const todos = (t: Mata71, n: number) => { for (const p of tribo71(t)) confia71(p, n); };
export function ctxSit71(v: Vida, t: Mata71, k?: Gente71): CtxSit71 {
  const oc = t.oc ? ocupacaoOuNula(t.oc) : undefined;
  return { r: t.r, lugar: t.lugar, clima: clima71(t), agua: t.agua, fogo: t.fogo, comida: t.comida, abrigo: t.abrigo, en: t.en, junta: t.junta, gente: tribo71(t).length + 1, alianca: t.ali.length > 0, amuleto: t.amuleto, tipoK: k?.tipo ?? '', confK: k?.conf ?? 50, aliadoK: !!k && t.ali.includes(k.id), idade: idade(v), ...(oc ? { setor: oc.setor, trilha: oc.trilha } : {}), nada: habilidade(v, 'natacao'), manual: habilidade(v, 'manual'), cozinha: habilidade(v, 'cozinha'), filhos: filhos(v).some(p => p.vivo), medida: 0 };
}
export const oficio71 = (v: Vida, t: Mata71) => { const c = ctxSit71(v, t); return OFICIOS71I.find(o => o.cabe(c)); };
const sabe71 = (v: Vida, t: Mata71, p: Prova71i): number => Math.max(...FORCA71[p.forca].ajuda.map(x => habilidade(v, x)), p.forca === 'mao' ? preparo71(v, t.oc).mao : 0);
/** Como a pessoa chega à prova de hoje. */
export const jeito71 = (v: Vida, t: Mata71): string => { const p = prova71(t), n = sabe71(v, t, p); return n >= 30 ? 'e nisso você vai bem' : n < 15 ? 'e isso não é o seu forte' : 'e você se vira'; };
export function chance71(v: Vida, t: Mata71, d: number): number {
  const p = prova71(t), sabe = sabe71(v, t, p), corpo = p.forca === 'cabeca' || p.forca === 'mao' ? 0 : (preparo71(v, t.oc).corpo - 60) * 0.25;
  const forte = t.junta ? tribo71(t).reduce((s, x) => s + TIPOS71I[x.tipo].forte, 0) / Math.max(1, tribo71(t).length) : 0;
  return clamp(Math.round((t.junta ? -5 : 18) + t.en * 0.36 + (sabe - 20) * PESO_SABER + corpo - forte + d), 5, 92);
}
const dizer = (t: Mata71, x: string) => cap70(x.replace(/\{k\}/g, nome71(t, t.sit?.k ?? '')));
const QUE: [keyof EfSit71, string][] = [['agua', 'água'], ['fogo', 'fogo'], ['comida', 'comida'], ['abrigo', 'abrigo'], ['en', 'corpo']];
export function efeitoSit71(t: Mata71, e: EfSit71): string {
  const mais = QUE.filter(([k]) => (e[k] ?? 0) > 0).map(([, n]) => n), menos = QUE.filter(([k]) => (e[k] ?? 0) < 0).map(([, n]) => n), o: string[] = [];
  if (mais.length) o.push(`melhora: ${lista71(mais)}`);
  if (menos.length) o.push(`gasta: ${lista71(menos)}`);
  if (e.k) o.push(`${nome71(t, t.sit?.k ?? '')} confia ${e.k > 0 ? 'mais' : 'menos'} em você`);
  if (e.todos) o.push(`o acampamento ${e.todos > 0 ? 'gosta' : 'não gosta'}`);
  if (e.pub) o.push(`o público ${e.pub > 0 ? 'gosta' : 'não gosta'}`);
  return `${cap70(o.join('; ') || 'nada muda')}.`;
}
export function sitAtual71(v: Vida, t: Mata71): { t: string; x: string; ops: { k: number; r: string; ef: string }[] } | undefined {
  const s = t.sit && SITUACOES71I.find(x => x.id === t.sit!.id);
  if (!s) return undefined;
  const c = ctxSit71(v, t, de71(t, t.sit!.k));
  return { t: dizer(t, s.t), x: dizer(t, s.x), ops: s.ops.map((o, k) => ({ o, k })).filter(({ o }) => !o.se || o.se(c)).map(({ o, k }) => ({ k, r: dizer(t, o.r), ef: o.sorte ? `${Math.round(o.sorte.p * 100)}% de dar certo. Se der: ${efeitoSit71(t, o.sorte.bem.e).toLowerCase().slice(0, -1).replace(nome71(t, t.sit!.k).toLowerCase(), nome71(t, t.sit!.k))}.` : efeitoSit71(t, o.e ?? {}) })) };
}

/* ------------------------------------------------------------------ o que dá para fazer */

export type OpIlha71 = { acao: 'tarefa'; que: Tarefa71 } | { acao: 'conversar' | 'aliar'; quem: string } | { acao: 'sit'; op: number } | { acao: 'noite' } | { acao: 'irprova' } | { acao: 'prova'; como: 'tudo' | 'calma' | 'poupar' } | { acao: 'conselho' } | { acao: 'votar'; quem: string; usa: boolean } | { acao: 'adiante' } | { acao: 'juri'; tom: 'assume' | 'agradece' | 'acusa' };
const NAO = bloqueio('impossivel', 'Agora não.');
const PESO_SABER = 0.22;
export const PARA_ALIAR71 = 58;
export function podeIlha71(v: Vida, t: Mata71, op: OpIlha71): Veredito {
  const da = (id: string) => tribo71(t).find(p => p.id === id);
  switch (op.acao) {
    case 'tarefa': return t.fase !== 'campo' || t.ac < 1 ? NAO : op.que === 'amuleto' && t.amuleto ? bloqueio('requisito', 'Está no seu bolso.') : op.que === 'oficio' && (!oficio71(v, t) || t.feitas.includes('oficio')) ? bloqueio('requisito', 'Isso você já fez hoje.') : PERMITIDO;
    case 'conversar': return t.fase === 'campo' && t.ac > 0 && da(op.quem) ? PERMITIDO : NAO;
    case 'aliar': { const p = da(op.quem); return t.fase !== 'campo' || t.ac < 1 || !p ? NAO : t.ali.includes(p.id) ? bloqueio('requisito', 'Vocês já são aliados.') : p.conf < PARA_ALIAR71 ? bloqueio('requisito', `${p.nome} ainda não confia em você para isso.`) : PERMITIDO; }
    case 'sit': return t.fase === 'sit' && sitAtual71(v, t)?.ops.some(o => o.k === op.op) ? PERMITIDO : NAO;
    case 'noite': return t.fase === 'campo' && t.ac < 1 ? PERMITIDO : NAO;
    case 'irprova': return t.fase === 'noite' ? PERMITIDO : NAO;
    case 'prova': return t.fase === 'prova' ? PERMITIDO : NAO;
    case 'conselho': return t.fase === 'resultado' && t.imune !== 'tribo' ? PERMITIDO : NAO;
    case 'votar': return t.fase !== 'conselho' ? NAO : op.usa && (!t.amuleto || t.imune === 'eu') ? bloqueio('requisito', 'Você não precisa do amuleto hoje.') : da(op.quem) && op.quem !== t.imune ? PERMITIDO : bloqueio('requisito', 'Essa pessoa está imune.');
    case 'adiante': return t.fase === 'votos' || (t.fase === 'resultado' && t.imune === 'tribo') ? PERMITIDO : NAO;
    case 'juri': return t.fase === 'juri' ? PERMITIDO : NAO;
    default: return NAO;
  }
}
function mexe(t: Mata71, e: EfSit71): void {
  for (const k of MED) if (e[k]) t[k] = clamp(Math.round(t[k] + e[k]!));
  if (e.k && t.sit) confia71(de71(t, t.sit.k), e.k);
  if (e.todos) todos(t, e.todos);
  publico71(t, e.pub);
}
const diz = (t: Mata71, x: string) => { t.aviso.unshift(x); anota71(t, x); return x; };
/** Dia do programa: cada volta são três. */
export const dia71 = (t: Mata71): number => Math.min(15, t.r * 3 + 1);
function saiu(v: Vida, t: Mata71, lugar: number, texto: string): string { t.fase = 'fim'; return encerrar71(v, t, lugar, 2 + t.r * 2 + (lugar <= 3 ? 1 : 0), texto); }
const caiu = (v: Vida, t: Mata71, texto: string) => { v.corpo.saude = clamp(v.corpo.saude - 3); return saiu(v, t, vivos71(t).length + 1, texto); };

export function fazerIlha71(v: Vida, t: Mata71, op: OpIlha71): string {
  t.passo++;
  switch (op.acao) {
    case 'tarefa': return tarefa(v, t, op.que);
    case 'conversar': confia71(de71(t, op.quem), 14); return gastou(v, t, `Você e ${nome71(t, op.quem)} conversaram até a maré subir.`);
    case 'aliar': t.ali.push(op.quem); confia71(de71(t, op.quem), 8); return gastou(v, t, `Aliança com ${nome71(t, op.quem)}, selada com meia caneca de água.`);
    case 'sit': {
      const o = SITUACOES71I.find(x => x.id === t.sit!.id)!.ops[op.op], b = o.sorte ? (rng71(v, t, 'sit').chance(o.sorte.p) ? o.sorte.bem : o.sorte.mal) : { e: o.e ?? {}, txt: o.txt ?? '' };
      mexe(t, b.e);
      const x = diz(t, dizer(t, b.txt)); t.sit = undefined; t.fase = 'campo';
      return t.en <= 0 ? caiu(v, t, 'O corpo pediu para parar antes de você. O médico do programa não discutiu: barco, soro, casa.') : x;
    }
    case 'noite': return noite(v, t);
    case 'irprova': t.fase = 'prova'; t.aviso = []; return prova71(t).t;
    case 'prova': return provar(v, t, op.como);
    case 'conselho': t.fase = 'conselho'; return 'Cada um pegou uma tocha.';
    case 'votar': return votar(v, t, op.quem, op.usa);
    case 'adiante': return adiante(v, t);
    case 'juri': return julgar(v, t, op.tom);
    default: return '';
  }
}
/** Uma tarefa a menos; antes da última, pode acontecer alguma coisa no acampamento. */
function gastou(v: Vida, t: Mata71, texto: string): string {
  t.ac--; diz(t, texto);
  if (t.en <= 0) return caiu(v, t, 'Você desmaiou carregando água. O médico do programa não discutiu: barco, soro, casa.');
  if (t.ac === 1) {
    const r = rng71(v, t, 'qual'), k = r.pick(tribo71(t).length ? tribo71(t) : vivos71(t)), s = sortear71<CtxSit71, Sit71>(v, 'ilha', SITUACOES71I, ctxSit71(v, t, k), r);
    if (s) { t.sit = { id: s.id, k: k.id }; t.fase = 'sit'; }
  }
  return texto;
}
function tarefa(v: Vida, t: Mata71, que: Tarefa71): string {
  const L = LUGARES71[t.lugar], r = rng71(v, t, 'tarefa', que), q = preparo71(v, t.oc), mao = Math.round(q.mao * 0.18), c = (n: number) => gasta(v, t, n);
  t.feitas.push(que);
  switch (que) {
    case 'agua': mexe(t, { agua: L.agua + Math.round((q.corpo - 60) * 0.2), en: c(10), todos: q.corpo >= 72 ? 2 : 0 }); return gastou(v, t, 'Você voltou com o balde quase cheio.');
    case 'fogo': { const novo = t.fogo <= 0; mexe(t, novo ? { fogo: 46 + mao, en: c(9), todos: 5 + notam(q.mao) } : { fogo: 34 + mao, en: c(9) }); return gastou(v, t, novo ? 'Quarenta minutos de graveto. Quando pegou, até a câmera gritou.' : 'Lenha seca empilhada até a cintura.'); }
    case 'pescar': { const n = r.int(L.comida[0], L.comida[1]) + Math.round((q.nada - 15) * 0.18); mexe(t, { comida: Math.max(2, n), en: c(9), todos: notam(q.nada) }); return gastou(v, t, n > 36 ? 'O bastante para dois jantares. Você chegou andando devagar, para todos verem.' : n > 18 ? 'O jantar está garantido, sem sobremesa.' : 'Cabia tudo na palma da mão.'); }
    case 'abrigo': mexe(t, { abrigo: 28 + mao, en: c(11), todos: notam(q.mao) }); return gastou(v, t, `Mais uma camada de ${L.folha}. Já dá para chamar de teto.`);
    case 'dormir': { const cansado = t.en < 45; mexe(t, { en: 26, ...(cansado ? {} : { todos: -4 }) }); return gastou(v, t, cansado ? 'Você dormiu duas horas e acordou gente.' : 'Você dormiu. Ouviu cochichos e fingiu que não.'); }
    case 'amuleto': { const ok = r.chance(0.38); if (ok) t.amuleto = true; mexe(t, { en: c(5), todos: -2 }); return gastou(v, t, ok ? `Embaixo de uma pedra torta: ${L.amuleto}. O amuleto é seu, e ninguém sabe.` : 'Três buracos no chão e nada dentro.'); }
    case 'oficio': { const o = oficio71(v, t)!; mexe(t, { ...o.e, ...(o.e.en && o.e.en < 0 ? { en: c(-o.e.en) } : {}) }); return gastou(v, t, o.txt); }
    default: return '';
  }
}
function noite(v: Vida, t: Mata71): string {
  const c = clima71(t), L = LUGARES71[t.lugar], a: string[] = [];
  // A tribo também trabalha: um pouco de cada coisa chega sem você.
  let { agua, fogo, comida, abrigo, en } = t; agua += 12; fogo += fogo > 0 ? 8 : 0; comida += 10; abrigo += 5;
  if (c === 'chuva') { if (abrigo < 50) { fogo -= 60; en -= 14; a.push('Choveu dentro do abrigo. Ninguém dormiu.'); } else { fogo -= 15; agua += 20; a.push('Choveu a noite inteira, do lado de fora. O balde encheu.'); } }
  if (c === 'vento') { abrigo -= 28; a.push(abrigo < 35 ? 'O vento levou quase todo o teto.' : 'O vento arrancou uma parte, mas o abrigo ficou em pé.'); if (abrigo < 35) en -= 10; }
  if (c === 'frio') { if (fogo < 45) { en -= 13; a.push('O frio entrou por baixo da porta, e não há porta.'); } else { fogo -= 12; a.push('Fez muito frio longe do fogo. Ninguém saiu de perto dele.'); } }
  if (c === 'sol') agua -= 10;
  agua -= 32 + L.sede; comida -= 26; fogo -= 25 + L.brasa;
  if (agua < 0) { en -= 16; a.push('A água acabou antes de o sol nascer.'); } else if (fogo <= 0) { en -= 9; a.push('Sem fogo, a água foi bebida sem ferver. Barriga ruim.'); }
  if (comida < 0) { en -= 11; todos(t, -4); a.push('Não teve jantar. Todo mundo ficou menos simpático.'); }
  if (agua >= 0 && comida >= 0 && fogo > 0) { en += 8; todos(t, 3); a.push('Jantar quente, água fervida, história contada. Uma noite boa.'); }
  Object.assign(t, { agua: clamp(Math.round(agua)), fogo: clamp(Math.round(fogo)), comida: clamp(Math.round(comida)), abrigo: clamp(Math.round(abrigo)), en: clamp(Math.round(en)), fase: 'noite', aviso: a });
  anota71(t, `Noite ${t.r * 3 + 3}: ${a[0] ?? 'tudo quieto.'}`);
  return t.en <= 0 ? caiu(v, t, 'O corpo pediu para parar antes de você. O barco veio de manhã.') : a[0] ?? '';
}
function provar(v: Vida, t: Mata71, como: 'tudo' | 'calma' | 'poupar'): string {
  const r = rng71(v, t, 'prova', como), P = prova71(t), gente = tribo71(t);
  const mostra = (x: string) => { t.fase = 'resultado'; t.aviso = [x]; return x; };
  if (t.junta && como === 'poupar') {
    t.vitorias = Math.max(0, t.vitorias - 1); todos(t, 5); t.imune = r.pick(gente).id; anota71(t, `${P.t}: você soltou logo.`);
    return mostra(`Você soltou primeiro, com cara de pena. ${nome71(t, t.imune)} está imune.`);
  }
  const d = como === 'tudo' ? 16 : como === 'poupar' ? -14 : 0, ganhou = r.next() * 100 < chance71(v, t, d), dito = como === 'tudo' ? 'Você foi até o fim da força.' : como === 'calma' ? 'Você dosou.' : 'Você ficou atrás.';
  t.en = clamp(t.en - (como === 'poupar' ? 2 : -gasta(v, t, como === 'tudo' ? 20 : 8)), 4, 100);
  if (!t.junta) {
    if (!ganhou) { t.imune = ''; anota71(t, `${P.t}: derrota.`); return mostra(`${dito} Não bastou. Hoje a sua tribo vai ao conselho.`); }
    const s = r.pick(t.outra); t.outra = t.outra.filter(q => q !== s); de71(t, s)!.fora = t.r + 1; t.imune = 'tribo'; todos(t, 5); publico71(t, 2); anota71(t, `${P.t}: vitória. ${nome71(t, s)} saiu da outra tribo.`);
    return mostra(`${dito} A sua tribo venceu. A outra mandou ${nome71(t, s)} para casa.`);
  }
  if (ganhou) { t.vitorias++; t.imune = 'eu'; publico71(t, 3); } else t.imune = r.weighted(gente, p => 4 + Math.max(0, TIPOS71I[p.tipo].forte))!.id;
  anota71(t, `${P.t}: ${ganhou ? 'você venceu' : `${nome71(t, t.imune)} venceu`}.`);
  return mostra(ganhou ? `${dito} Você está imune esta noite.` : `${dito} ${nome71(t, t.imune)} aguentou mais e está imune.`);
}
function votar(v: Vida, t: Mata71, alvo: string, usa: boolean): string {
  const r = rng71(v, t, 'voto', alvo), gente = tribo71(t), casa = [...gente.map(p => p.id), 'eu'], votos = [{ de: 'eu', em: alvo }];
  for (const p of gente) {
    const pode = casa.filter(x => x !== p.id && x !== t.imune), aliado = t.ali.includes(p.id);
    const nota = (x: string) => (x === 'eu' ? p.conf - t.vitorias * 9 + (aliado ? 22 : 0) : laco(v, t, p.id, x)) + (r.next() * 18 - 9);
    votos.push({ de: p.id, em: aliado && p.id !== alvo ? alvo : pode.map(x => ({ x, n: nota(x) })).sort((a, b) => a.n - b.n)[0].x });
  }
  const conta: Record<string, number> = {};
  for (const x of votos) if (!(usa && x.em === 'eu')) conta[x.em] = (conta[x.em] ?? 0) + 1;
  const max = Math.max(...Object.values(conta)), emp = Object.keys(conta).filter(k => conta[k] === max);
  // No empate, os olhos vão para quem não é você: na dúvida, a tribo tira quem a dividiu.
  t.sai = emp.length > 1 && emp.includes('eu') ? emp.find(x => x !== 'eu')! : emp[0];
  t.votos = votos; t.fase = 'votos'; if (usa) { t.anulou = true; t.amuleto = false; publico71(t, 5); }
  confia71(de71(t, alvo), -13);
  const texto = t.sai === 'eu' ? 'A tribo tirou você.' : `${nome71(t, t.sai)} saiu.`;
  anota71(t, `Conselho: ${texto}`);
  return texto;
}
function adiante(v: Vida, t: Mata71): string {
  if (t.fase === 'votos') {
    if (t.sai === 'eu') { const quem = t.votos.filter(x => x.em === 'eu').map(x => nome71(t, x.de)); return saiu(v, t, vivos71(t).length + 1, `${lista71(quem)} ${quem.length > 1 ? 'escreveram' : 'escreveu'} o seu nome. Você apagou a tocha sem tremer.`); }
    de71(t, t.sai)!.fora = t.r + 1; t.ali = t.ali.filter(q => q !== t.sai);
  }
  t.r++; t.votos = []; t.sai = ''; t.imune = ''; t.anulou = undefined; t.aviso = []; t.feitas = []; t.sit = undefined;
  if (t.r === 2) { t.junta = true; t.outra = []; t.agua = clamp(t.agua + 15); t.comida = clamp(t.comida + 15); diz(t, 'As duas tribos viraram uma. Um acampamento só, e agora é cada um por si.'); }
  if (t.r >= 5 || (t.junta && tribo71(t).length <= 2)) { t.fase = 'juri'; return 'Quem saiu voltou para decidir.'; }
  if ((t.r === 1 || t.r === 3) && chamarFora71(v, t, 'recado')) t.fase = 'fora'; else comecarVolta(t);
  return `Dia ${dia71(t)}.`;
}
/** Os cinco últimos a sair. */
export const jurados71 = (t: Mata71): Gente71[] => t.elenco.filter(p => p.fora !== undefined).sort((a, b) => a.fora! - b.fora!).slice(-5);
function julgar(v: Vida, t: Mata71, tom: 'assume' | 'agradece' | 'acusa'): string {
  const r = rng71(v, t, 'juri', tom), fin = ['eu', ...tribo71(t).map(p => p.id)];
  t.juri = jurados71(t).map(p => {
    const nota = (x: string) => (x === 'eu' ? p.conf + (t.pub - 50) * 0.1 + (tom === 'assume' ? (t.vitorias + t.ali.length) * 5 : tom === 'agradece' ? 8 : p.conf > 50 ? 10 : -14) : laco(v, t, p.id, x) + 7) + (r.next() * 20 - 10);
    return { q: p.id, em: fin.map(x => ({ x, n: nota(x) })).sort((a, b) => b.n - a.n)[0].x };
  });
  const n = (x: string) => t.juri.filter(j => j.em === x).length, ord = [...fin].sort((a, b) => n(b) - n(a) || (a === 'eu' ? -1 : b === 'eu' ? 1 : 0)), lugar = ord.indexOf('eu') + 1;
  return saiu(v, t, lugar, lugar === 1 ? `Você venceu o "Maré Alta" com ${n('eu')} de ${t.juri.length} votos. Saiu de lá com nove quilos a menos e o prêmio.` : `${nome71(t, ord[0])} levou o "Maré Alta", com ${n(ord[0])} votos. Você ficou até a última tocha.`);
}

/** Uma volta sem as suas escolhas: o que falta primeiro, uma conversa, a prova no ritmo e o voto em quem menos confia. */
export function correrIlha71(v: Vida, t: Mata71): string {
  let s = '';
  for (let g = 0; g < 14 && t.fase !== 'fim'; g++) {
    if (t.fase === 'sit') s = fazerIlha71(v, t, { acao: 'sit', op: sitAtual71(v, t)!.ops[0].k });
    else if (t.fase === 'campo' && t.ac > 0) {
      const k = t.r === 0 && t.fogo <= 0 ? 'fogo' : t.agua < 35 ? 'agua' : t.comida < 25 ? 'pescar' : t.fogo < 25 ? 'fogo' : t.abrigo < 50 ? 'abrigo' : undefined;
      s = k ? fazerIlha71(v, t, { acao: 'tarefa', que: k }) : fazerIlha71(v, t, { acao: 'conversar', quem: [...tribo71(t)].sort((a, b) => a.conf - b.conf)[0].id });
    } else if (t.fase === 'campo') s = fazerIlha71(v, t, { acao: 'noite' });
    else if (t.fase === 'noite') s = fazerIlha71(v, t, { acao: 'irprova' });
    else if (t.fase === 'prova') s = fazerIlha71(v, t, { acao: 'prova', como: 'calma' });
    else if (t.fase === 'resultado') { s = t.aviso[0] ?? ''; if (t.imune === 'tribo') return `${s} ${fazerIlha71(v, t, { acao: 'adiante' })}`; fazerIlha71(v, t, { acao: 'conselho' }); }
    else if (t.fase === 'conselho') s = fazerIlha71(v, t, { acao: 'votar', quem: tribo71(t).filter(p => p.id !== t.imune).sort((a, b) => (t.ali.includes(a.id) ? 99 : 0) + a.conf - (t.ali.includes(b.id) ? 99 : 0) - b.conf)[0].id, usa: t.amuleto && t.imune !== 'eu' });
    else if (t.fase === 'votos') { const x = s; const y = fazerIlha71(v, t, { acao: 'adiante' }); return t.fim ? y : `${x} ${y}`; }
    else if (t.fase === 'juri') return fazerIlha71(v, t, { acao: 'juri', tom: 'agradece' });
    else break;
  }
  return s;
}
