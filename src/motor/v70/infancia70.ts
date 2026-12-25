/**
 * VIDA 70 · A INFÂNCIA, dos 3 aos 12 anos: a turma, as travessuras, o clubinho, as figurinhas e o amigo que só você vê.
 *
 *   a turma       de três a cinco crianças de verdade (quem já é da sua vida vem primeiro). Começa quando você desce para
 *                 brincar; antes disso nada muda no mundo. Aos 13 a turma se desfaz, e quem ficou perto continua amigo.
 *   hoje na rua   duas situações por ano. O que você não resolve se resolve sozinho na virada.
 *   as marcas     o que você fez fica: aparece de novo na vida adulta, no máximo uma vez a cada quatro anos.
 *
 * Estado: `v.infancia70` (opcional). A verdade de cada situação (quem está nela) é fixada quando ela nasce.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { avos, escrever, filhos, idade, idadePessoa, lembrarCom, mae, moraCom, pai, vinculosVivos } from '../nucleo';
import { flex, ge } from '../texto';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { municipio, pertoDaAgua } from '../dados/lugares';
import { sortearNome } from '../dados/nomes';
import { paisDaVida } from '../mundo/vida';
import { criarPessoa, vincular } from '../pessoas';
import { aplicarPersonalidade } from '../personalidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import {
  BRINCADEIRAS70, CASOS_AMIGO70, DESPEDIDAS_AMIGO70, FORMAS_AMIGO70, JEITOS70, LUGARES_CLUBE70, MANIAS_AMIGO70, MARCAS70, MORADAS_AMIGO70, REGRAS_CLUBE70, REUNIOES70, SEGREDOS_CLUBE70, SITUACOES70, TEMAS70,
  type Brincadeira70, type Efeito70, type Marca70, type Situacao70, type Tema70
} from './dadosInfancia70';

export interface CasoDaRua70 { id: string; a?: string; b?: string; feito?: { op: number; texto: string } }
export interface Album70 { tema: string; desde: number; tem: number[]; rep: number[]; pacotes: number; abertos: number; trocas: { t: number; com: string }[]; ajudou?: number; completo?: number }
export interface Imaginario70 { nome: string; forma: number; mora: string; mania: string; t: number; vistos: string[]; caso?: { t: number; id: string; feito?: string }; foi?: { t: number; texto: string }; voltou?: number }
export interface Infancia70 {
  desde: number;
  turma: { id: string; jeito: string }[];
  viz: string;
  feitas: string[];
  hoje?: { t: number; casos: CasoDaRua70[] };
  marcas: { id: Marca70; t: number; com?: string; voltou?: number }[];
  brincou?: { t: number; ids: string[]; texto?: string };
  clube?: { lugar: string; regra: 'todos' | 'senha' | 'prova'; segredo: string; t: number; reuniu?: { t: number; texto: string }; vezes: number; fim?: number; voltou?: number };
  album?: Album70;
  albuns?: { tema: string; ano: number; premio?: string }[];
  amigo?: Imaginario70;
  fim?: number;
}
export type OpInfancia70 =
  | { o: 'infancia70'; acao: 'descer' | 'reunir' | 'pacote' | 'ajudar' }
  | { o: 'infancia70'; acao: 'brincar'; id: string }
  | { o: 'infancia70'; acao: 'caso'; id: string; op: number }
  | { o: 'infancia70'; acao: 'clube'; lugar: string; regra: 'todos' | 'senha' | 'prova'; segredo: string }
  | { o: 'infancia70'; acao: 'trocar'; com: string; quer: number }
  | { o: 'infancia70'; acao: 'amigo'; nome: string }
  | { o: 'infancia70'; acao: 'amigoCaso'; op: number };

export const LIMITE_NOME70 = 16, CARTAS70 = 12, BRINCAR_NO_ANO70 = 2;
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const pequeno = (v: Vida) => idade(v) >= 3 && idade(v) <= 12;

/* ------------------------------------------------------------------ quem é quem */

/** As crianças da turma que ainda estão na sua vida e na sua cidade. */
export const turmaDe70 = (v: Vida): { p: Pessoa; jeito: string }[] => (v.infancia70?.turma ?? [])
  .map(x => ({ p: v.pessoas[x.id], jeito: JEITOS70.find(j => j.id === x.jeito)?.f ?? '' }))
  .filter(x => !!x.p?.vivo && !!v.vinculos[x.p.id] && x.p.municipioId === v.moradia.municipioId);

/** Quem cuida de você, em palavras de criança ("sua mãe", "sua avó"). */
export function quemCuida70(v: Vida): { nome: string; id?: string } {
  const casa = new Set(moraCom(v).map(p => p.id));
  const m = mae(v), p = pai(v), a = avos(v).find(x => casa.has(x.id));
  if (m && casa.has(m.id)) return { nome: 'sua mãe', id: m.id };
  if (p && casa.has(p.id)) return { nome: 'seu pai', id: p.id };
  if (a) return { nome: flex(a.genero, 'seu avô', 'sua avó', 'sua avó'), id: a.id };
  const outro = moraCom(v).find(x => idadePessoa(v, x) >= 18);
  return outro ? { nome: outro.nome, id: outro.id } : { nome: 'quem cuida de você' };
}

/** A frase da cena, com os nomes e a concordância. */
export function frase70(v: Vida, texto: string, a?: string, b?: string, n?: string): string {
  const pa = a ? v.pessoas[a] : undefined, pb = b ? v.pessoas[b] : undefined;
  const fim = (p?: Pessoa) => flex(p?.genero ?? 'nao_binario', 'o', 'a', 'e'), pron = (p?: Pessoa) => flex(p?.genero ?? 'nao_binario', 'ele', 'ela', 'elu');
  const casa = quemCuida70(v).nome;
  const t = texto
    .replace(/\{a\}/g, pa?.nome ?? 'alguém da rua').replace(/\{b\}/g, pb?.nome ?? 'outra criança').replace(/\{oa\}/g, fim(pa)).replace(/\{ob\}/g, fim(pb)).replace(/\{elea\}/g, pron(pa)).replace(/\{eleb\}/g, pron(pb))
    .replace(/\{viz\}/g, v.infancia70?.viz ?? 'a vizinha').replace(/\{n\}/g, n ?? '').replace(/\{o\}/g, flex(ge(v), 'o', 'a', 'e'))
    .replace(/(^|[.!?] )\{casa\}/g, (_m, antes: string) => `${antes}${cap(casa)}`).replace(/\{casa\}/g, casa);
  return cap(t);
}

const lugarServe = (v: Vida, l?: string): boolean => {
  if (!l) return true;
  const m = municipio(v.moradia.municipioId);
  if (l === 'agua') return pertoDaAgua(m.id);
  if (l === 'pequena') return m.perfil === 'pequena' || m.perfil === 'polo';
  if (l === 'neve') return ['CA', 'RU', 'NO', 'SE', 'PL', 'UA', 'CH'].includes(m.pais);
  return m.perfil !== 'pequena';
};
const epocaServe = (v: Vida, x: { desde?: number; fim?: number }) => anoDe(v.t) >= (x.desde ?? 0) && anoDe(v.t) <= (x.fim ?? 9999);

/* ------------------------------------------------------------------ a turma */

/** Traz crianças de verdade: primeiro quem já é da sua vida; o que faltar, gente nova da rua. */
function juntarTurma(v: Vida, e: Infancia70, alvo: number): Pessoa[] {
  const i = idade(v), r = rngDe(v.id, 'infancia70', 'turma', v.t);
  const ja = new Set(turmaDe70(v).map(x => x.p.id));
  e.turma = e.turma.filter(x => ja.has(x.id));
  const chegaram: Pessoa[] = [];
  const conhecidas = vinculosVivos(v)
    .filter(x => !x.p.especie && !!x.p.nome && !ja.has(x.p.id) && idadePessoa(v, x.p) >= 3 && Math.abs(idadePessoa(v, x.p) - i) <= 2 && x.p.municipioId === v.moradia.municipioId && !x.vin.ruptura && !x.vin.convivio.includes('casa'))
    .sort((a, b) => b.vin.proximidade - a.vin.proximidade || (a.p.id < b.p.id ? -1 : 1));
  for (const x of conhecidas) if (e.turma.length + chegaram.length < alvo && (x.vin.proximidade >= 20 || chegaram.length < 2)) chegaram.push(x.p);
  while (e.turma.length + chegaram.length < alvo) {
    const p = criarPessoa(v, r, { idade: Math.max(3, i + r.int(-1, 1)), municipioId: v.moradia.municipioId });
    p.ocupacao = idadePessoa(v, p) >= 6 ? 'estudante' : undefined;
    const vin = vincular(v, p, { origem: 'vizinhanca', proximidade: r.int(26, 40), convivio: ['vizinhanca'], estagio: 'colega' });
    vin.ambiente = `vizinhanca:${v.moradia.municipioId}:${v.moradia.tInicio}`;
    chegaram.push(p);
  }
  for (const p of chegaram) {
    const usados = new Set(e.turma.map(x => x.jeito));
    const jeito = JEITOS70.filter(j => !usados.has(j.id)).sort((a, b) => b.nota(p.temperamento) - a.nota(p.temperamento))[0].id;
    e.turma.push({ id: p.id, jeito });
    v.vinculos[p.id].proximidade = clamp(Math.max(28, v.vinculos[p.id].proximidade));
    lembrarCom(v, p.id, 'Brincavam na mesma rua.', 'inicio', 2);
  }
  return chegaram;
}

function sortearCasos(v: Vida, e: Infancia70): void {
  const i = idade(v), r = rngDe(v.id, 'infancia70', 'casos', v.t), turma = turmaDe70(v).map(x => x.p.id);
  const marcas = new Set(e.marcas.map(m => m.id));
  const serve = (s: Situacao70) => i >= s.de && i <= s.ate && epocaServe(v, s) && lugarServe(v, s.lugar) && s.n <= turma.length && (!s.pede || marcas.has(s.pede));
  let pool = SITUACOES70.filter(s => serve(s) && !e.feitas.includes(s.id));
  if (pool.length < 2) pool = [...pool, ...SITUACOES70.filter(s => serve(s) && !s.pede && !pool.includes(s)).sort((a, b) => e.feitas.indexOf(a.id) - e.feitas.indexOf(b.id)).slice(0, 2 - pool.length)];
  const casos: CasoDaRua70[] = [];
  for (let k = 0; k < 2 && pool.length; k++) {
    const s = r.weighted(pool, x => (x.pede ? 3 : 1))!;
    pool = pool.filter(x => x !== s && !(s.pede && x.pede));
    const a = s.n >= 1 ? r.pick(turma) : undefined, b = s.n >= 2 ? r.pick(turma.filter(x => x !== a)) : undefined;
    casos.push({ id: s.id, ...(a ? { a } : {}), ...(b ? { b } : {}) });
  }
  e.hoje = { t: v.t, casos };
}

export const situacao70 = (id: string): Situacao70 | undefined => SITUACOES70.find(s => s.id === id);

function marcar(v: Vida, e: Infancia70, id: Marca70, com?: string): void {
  if (!e.marcas.some(m => m.id === id)) e.marcas.push({ id, t: v.t, ...(com ? { com } : {}) });
}

function aplicar(v: Vida, e: Infancia70, f: Efeito70, a?: string, b?: string): void {
  if (f.h) v.mente.felicidade = clamp(v.mente.felicidade + f.h);
  if (f.s) v.mente.estresse = clamp(v.mente.estresse + f.s);
  const mexe = (id: string | undefined, d: number | undefined) => { const vin = id ? v.vinculos[id] : undefined; if (!vin || !d) return; vin.proximidade = clamp(vin.proximidade + d); vin.confianca = clamp(vin.confianca + Math.sign(d) * Math.ceil(Math.abs(d) / 2)); if (d < -4) vin.tensao = clamp(vin.tensao - d); vin.tUltimoContato = v.t; };
  mexe(a, f.a); mexe(b, f.b);
  const casa = quemCuida70(v).id, vc = casa ? v.vinculos[casa] : undefined;
  if (vc && f.casa) { vc.tensao = clamp(vc.tensao + f.casa); if (f.casa < 0) vc.proximidade = clamp(vc.proximidade - f.casa); }
  if (f.jeito) aplicarPersonalidade(v, 'a infância na rua', f.jeito);
  if (f.l && a && v.vinculos[a]) lembrarCom(v, a, frase70(v, f.l[0], a, b), f.l[1], f.l[1] === 'traicao' || (f.a ?? 0) >= 9 ? 2 : 1);
  if (f.tira) e.marcas = e.marcas.filter(m => m.id !== f.tira);
  if (f.marca) marcar(v, e, f.marca, a);
}

/* ------------------------------------------------------------------ o que a tela lê */

/** As brincadeiras deste ano, da época e do lugar. */
export function brincadeiras70(v: Vida): Brincadeira70[] {
  const i = idade(v), pais = paisDaVida(v), r = rngDe(v.id, 'infancia70', 'brincar', v.t);
  const pool = BRINCADEIRAS70.filter(b => i >= b.de && i <= b.ate && epocaServe(v, b) && lugarServe(v, b.lugar) && (!b.pais || b.pais === pais));
  const out: Brincadeira70[] = [];
  while (out.length < 4 && pool.length) out.push(pool.splice(Math.floor(r.next() * pool.length), 1)[0]);
  return out;
}
export const brincadasNoAno70 = (v: Vida): number => (v.infancia70?.brincou?.t === v.t ? v.infancia70.brincou.ids.length : 0);
export const tema70 = (id?: string): Tema70 | undefined => TEMAS70.find(t => t.id === id);
/** O nome do que se cola, conforme a época. */
export const nomeDaFigurinha70 = (v: Vida): string => (anoDe(v.t) < 1950 ? 'estampas' : 'figurinhas');

function abrirAlbum(v: Vida, e: Infancia70): void {
  const pais = paisDaVida(v), feitos = new Set((e.albuns ?? []).map(a => a.tema)), r = rngDe(v.id, 'infancia70', 'album', v.t);
  const pool = TEMAS70.filter(t => epocaServe(v, t) && (!t.pais || t.pais === pais) && !feitos.has(t.id));
  if (!pool.length) { e.album = undefined; return; }
  e.album = { tema: r.pick(pool).id, desde: v.t, tem: [], rep: [], pacotes: 4, abertos: 0, trocas: [] };
}

/** O que cada um da turma tem repetido este ano e falta a você. */
export function ofertas70(v: Vida): { p: Pessoa; carta: number }[] {
  const a = v.infancia70?.album;
  if (!a || a.completo !== undefined) return [];
  const out: { p: Pessoa; carta: number }[] = [];
  for (const { p } of turmaDe70(v)) {
    if (idadePessoa(v, p) < 5 || a.trocas.some(x => x.t === v.t && x.com === p.id)) continue;
    const r = rngDe(v.id, 'infancia70', 'repetidas', a.tema, p.id, v.t);
    const dele = Array.from({ length: 6 }, () => r.int(0, CARTAS70 - 1));
    const c = dele.find(x => !a.tem.includes(x) && !out.some(y => y.carta === x));
    if (c !== undefined) out.push({ p, carta: c });
  }
  return out;
}
export const marcasDaInfancia70 = (v: Vida): { id: Marca70; nome: string }[] => (v.infancia70?.marcas ?? []).map(m => ({ id: m.id, nome: MARCAS70[m.id].nome }));
export const casoDoAmigo70 = (v: Vida) => { const a = v.infancia70?.amigo; return a && !a.foi && a.caso?.t === v.t ? { caso: CASOS_AMIGO70.find(c => c.id === a.caso!.id)!, feito: a.caso.feito } : undefined; };

/* ------------------------------------------------------------------ as ações */

export function dispInfancia70(v: Vida, op: OpInfancia70): Veredito {
  const i = idade(v), e = v.infancia70;
  if (!pequeno(v)) return bloqueio('impossivel', i < 3 ? 'A partir dos 3 anos.' : 'Isso ficou na infância.');
  if (op.acao === 'descer') return turmaDe70(v).length >= 3 ? bloqueio('incompativel', 'A turma já está completa.') : PERMITIDO;
  if (op.acao === 'amigo') {
    if (i > 7) return bloqueio('impossivel', 'Um amigo assim aparece até os 7 anos.');
    if (e?.amigo) return bloqueio('incompativel', e.amigo.foi ? `${e.amigo.nome} já foi embora.` : `${e.amigo.nome} já está aqui.`);
    return limparNome(op.nome) ? PERMITIDO : bloqueio('incompativel', 'Ele precisa de um nome.');
  }
  if (!e) return bloqueio('requisito', 'Desça para brincar primeiro.');
  switch (op.acao) {
    case 'amigoCaso': { const c = casoDoAmigo70(v); return !c || !c.caso.ops[op.op] ? bloqueio('impossivel', 'Hoje, não.') : c.feito ? bloqueio('incompativel', 'Isso já foi resolvido.') : PERMITIDO; }
    case 'caso': { const c = e.hoje?.t === v.t ? e.hoje.casos.find(x => x.id === op.id) : undefined; return !c || !situacao70(op.id)?.ops[op.op] ? bloqueio('impossivel', 'Isso já passou.') : c.feito ? bloqueio('incompativel', 'Isso já foi resolvido.') : PERMITIDO; }
    case 'brincar': return !turmaDe70(v).length ? bloqueio('requisito', 'Falta a turma.') : !brincadeiras70(v).some(b => b.id === op.id) ? bloqueio('impossivel', 'Essa não é deste ano.') : e.brincou?.t === v.t && e.brincou.ids.includes(op.id) ? bloqueio('incompativel', 'Vocês já brincaram disso.') : brincadasNoAno70(v) >= BRINCAR_NO_ANO70 ? bloqueio('incompativel', 'Escureceu. Agora, só no ano que vem.') : PERMITIDO;
    case 'clube': return i < 6 ? bloqueio('impossivel', 'O clubinho é a partir dos 6 anos.') : e.clube ? bloqueio('incompativel', 'Vocês já têm um clubinho.') : turmaDe70(v).length < 2 ? bloqueio('requisito', 'Um clubinho precisa de pelo menos três sócios.') : LUGARES_CLUBE70.some(l => l[0] === op.lugar) && REGRAS_CLUBE70.some(x => x.id === op.regra) && SEGREDOS_CLUBE70.some(s => s.id === op.segredo) ? PERMITIDO : bloqueio('incompativel', 'Falta escolher.');
    case 'reunir': return !e.clube ? bloqueio('impossivel', 'Não há clubinho.') : !turmaDe70(v).length ? bloqueio('requisito', 'Não há sócios por perto.') : e.clube.reuniu?.t === v.t ? bloqueio('incompativel', 'A reunião deste ano já aconteceu.') : PERMITIDO;
    default: {
      const a = e.album;
      if (!a) return bloqueio('impossivel', i < 6 ? 'O álbum chega aos 6 anos.' : 'Não há álbum este ano.');
      if (a.completo !== undefined) return bloqueio('incompativel', 'O álbum está completo.');
      if (op.acao === 'pacote') return a.pacotes > 0 ? PERMITIDO : bloqueio('incompativel', 'Acabaram os pacotinhos deste ano.');
      if (op.acao === 'ajudar') return a.ajudou === v.t ? bloqueio('incompativel', 'Você já ajudou este ano.') : PERMITIDO;
      if (op.acao === 'trocar') return !a.rep.length ? bloqueio('requisito', 'Você não tem repetida para trocar.') : ofertas70(v).some(o => o.p.id === op.com && o.carta === op.quer) ? PERMITIDO : bloqueio('impossivel', 'Essa troca já não existe.');
      return bloqueio('impossivel', 'Isso não existe.');
    }
  }
}
const limparNome = (x: string) => String(x ?? '').replace(/[\u0000-\u001f<>{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, LIMITE_NOME70);

function novoEstado(v: Vida): Infancia70 {
  const r = rngDe(v.id, 'infancia70', 'viz', v.eu.tNasc);
  return { desde: v.t, turma: [], viz: sortearNome(r, 'feminino', anoDe(v.t) - 58, paisDaVida(v)), feitas: [], marcas: [] };
}
function colar(v: Vida, e: Infancia70, cartas: number[]): boolean {
  const a = e.album!;
  for (const c of cartas) if (a.tem.includes(c)) a.rep.push(c); else a.tem.push(c);
  if (a.tem.length < CARTAS70 || a.completo !== undefined) return false;
  const t = tema70(a.tema)!;
  a.completo = v.t; (e.albuns ??= []).push({ tema: a.tema, ano: anoDe(v.t), premio: t.premio });
  marcar(v, e, 'colecao');
  v.mente.felicidade = clamp(v.mente.felicidade + 6);
  escrever(v, { texto: `Completou o álbum “${t.nome}”. O prêmio veio pelo correio: ${t.premio}.`, relevancia: 'biografia', tema: 'infancia', tom: 'bom' });
  return true;
}

export function fazerInfancia70(v: Vida, op: OpInfancia70): string {
  if (op.acao === 'descer') {
    const primeira = !v.infancia70, e = (v.infancia70 ??= novoEstado(v));
    const r = rngDe(v.id, 'infancia70', 'tamanho', v.t);
    const novos = juntarTurma(v, e, r.int(3, 5));
    if (e.hoje?.t !== v.t) sortearCasos(v, e);
    if (idade(v) >= 6 && !e.album) abrirAlbum(v, e);
    if (primeira) escrever(v, { texto: `Desceu para brincar e achou a sua turma: ${novos.map(p => p.nome).join(', ')}.`, relevancia: 'biografia', tema: 'infancia', tom: 'bom', pessoas: novos.map(p => p.id) });
    return `${novos.map(p => p.nome).join(', ')}. ${novos.length > 1 ? 'Ninguém combinou nada, e todo mundo apareceu.' : 'Chegou perguntando se podia brincar.'}`;
  }
  if (op.acao === 'amigo') {
    const e = (v.infancia70 ??= novoEstado(v)), r = rngDe(v.id, 'infancia70', 'imaginario');
    const nome = limparNome(op.nome);
    e.amigo = { nome, forma: r.int(0, FORMAS_AMIGO70.length - 1), mora: r.pick(MORADAS_AMIGO70), mania: r.pick(MANIAS_AMIGO70), t: v.t, vistos: [] };
    casoNovoDoAmigo(v, e.amigo);
    v.mente.felicidade = clamp(v.mente.felicidade + 3);
    marcar(v, e, 'amigo_invisivel');
    escrever(v, { texto: `Ganhou um amigo que só você via. O nome era ${nome}.`, relevancia: 'biografia', tema: 'infancia', tom: 'bom' });
    return `${nome} ${e.amigo.mora} e ${e.amigo.mania}.`;
  }
  const e = v.infancia70!;
  switch (op.acao) {
    case 'caso': {
      const c = e.hoje!.casos.find(x => x.id === op.id)!, [, , texto, f] = situacao70(op.id)!.ops[op.op];
      aplicar(v, e, f, c.a, c.b);
      const t = frase70(v, texto, c.a, c.b);
      c.feito = { op: op.op, texto: t };
      e.feitas = [...e.feitas.filter(x => x !== op.id), op.id];
      return t;
    }
    case 'brincar': {
      const b = BRINCADEIRAS70.find(x => x.id === op.id)!, turma = turmaDe70(v), r = rngDe(v.id, 'infancia70', 'cena', v.t, op.id);
      if (e.brincou?.t !== v.t) e.brincou = { t: v.t, ids: [] };
      e.brincou.ids.push(op.id);
      v.mente.felicidade = clamp(v.mente.felicidade + 2); v.mente.estresse = clamp(v.mente.estresse - 2);
      if (b.forma) v.corpo.forma = clamp(v.corpo.forma + b.forma);
      for (const { p } of turma) { const vin = v.vinculos[p.id]; vin.proximidade = clamp(vin.proximidade + 4); vin.tUltimoContato = v.t; }
      return (e.brincou.texto = frase70(v, r.pick(b.cenas), r.pick(turma).p.id));
    }
    case 'clube': {
      const regra = REGRAS_CLUBE70.find(x => x.id === op.regra)!;
      e.clube = { lugar: op.lugar, regra: op.regra, segredo: op.segredo, t: v.t, vezes: 0 };
      if (op.regra === 'todos') { marcar(v, e, 'junta'); if (turmaDe70(v).length < 5) juntarTurma(v, e, turmaDe70(v).length + 1); }
      if (op.regra === 'senha') { marcar(v, e, 'segredo'); for (const { p } of turmaDe70(v)) v.vinculos[p.id].proximidade = clamp(v.vinculos[p.id].proximidade + 5); }
      if (op.regra === 'prova') { marcar(v, e, 'coragem'); aplicarPersonalidade(v, 'o clubinho', { coragem: 1 }); for (const { p } of turmaDe70(v)) if (p.temperamento.estabilidade < -0.1) v.vinculos[p.id].proximidade = clamp(v.vinculos[p.id].proximidade - 4); }
      v.mente.felicidade = clamp(v.mente.felicidade + 4);
      const socios = turmaDe70(v).map(x => x.p);
      for (const p of socios) lembrarCom(v, p.id, 'Fundaram um clubinho.', 'amizade', 2);
      escrever(v, { texto: `Fundou um clubinho com ${socios.map(p => p.nome).join(', ')}.`, relevancia: 'biografia', tema: 'infancia', tom: 'bom', pessoas: socios.map(p => p.id) });
      return regra.texto;
    }
    case 'reunir': {
      const turma = turmaDe70(v), r = rngDe(v.id, 'infancia70', 'reuniao', v.eu.tNasc);
      const ordem = [...REUNIOES70].map(x => ({ x, n: r.next() })).sort((a, b) => a.n - b.n).map(y => y.x);
      const texto = frase70(v, ordem[e.clube!.vezes % ordem.length], turma[e.clube!.vezes % turma.length].p.id);
      e.clube!.vezes++; e.clube!.reuniu = { t: v.t, texto };
      for (const { p } of turma) v.vinculos[p.id].proximidade = clamp(v.vinculos[p.id].proximidade + (e.clube!.regra === 'senha' ? 5 : 3));
      v.mente.felicidade = clamp(v.mente.felicidade + 2);
      return texto;
    }
    case 'pacote': {
      const a = e.album!, r = rngDe(v.id, 'infancia70', 'pacote', a.tema, a.abertos), t = tema70(a.tema)!;
      const cartas = [0, 1, 2].map(() => r.int(0, CARTAS70 - 1));
      a.pacotes--; a.abertos++;
      const fim = colar(v, e, cartas);
      return `Vieram ${cartas.map(c => t.f[c]).join(', ')}.${fim ? ` Era a que faltava! O prêmio é ${t.premio}.` : ''}`;
    }
    case 'ajudar': {
      const a = e.album!, c = quemCuida70(v);
      a.ajudou = v.t; a.pacotes += 2;
      if (c.id && v.vinculos[c.id]) v.vinculos[c.id].proximidade = clamp(v.vinculos[c.id].proximidade + 2);
      return `Você ajudou em casa a semana toda. ${cap(c.nome)} trouxe dois pacotinhos.`;
    }
    case 'trocar': {
      const a = e.album!, p = v.pessoas[op.com], t = tema70(a.tema)!, dei = a.rep.shift()!;
      a.trocas = [...a.trocas.filter(x => x.t === v.t), { t: v.t, com: p.id }];
      v.vinculos[p.id].proximidade = clamp(v.vinculos[p.id].proximidade + 3);
      const fim = colar(v, e, [op.quer]);
      return `${p.nome} deu ${t.f[op.quer]} pela sua ${t.f[dei]}.${fim ? ` Era a que faltava! O prêmio é ${t.premio}.` : ''}`;
    }
    default: {
      const am = e.amigo!, c = casoDoAmigo70(v)!.caso, [, , texto, f] = c.ops[(op as { op: number }).op];
      aplicar(v, e, f);
      am.vistos.push(c.id);
      return (am.caso!.feito = frase70(v, texto, undefined, undefined, am.nome));
    }
  }
}

function casoNovoDoAmigo(v: Vida, a: Imaginario70): void {
  const pool = CASOS_AMIGO70.filter(c => !a.vistos.includes(c.id) && (c.id !== 'escola' || idade(v) >= 5));
  if (pool.length) a.caso = { t: v.t, id: rngDe(v.id, 'infancia70', 'amigo', v.t).pick(pool).id };
}

/* ------------------------------------------------------------------ o ano */

export function anoDaInfancia70(v: Vida): void {
  const e = v.infancia70;
  if (!e || v.morte) return;
  const i = idade(v), r = rngDe(v.id, 'infancia70', v.t);
  if (e.fim === undefined) {
    // O que ninguém resolveu se resolve sozinho.
    if (e.hoje && e.hoje.t < v.t) for (const c of e.hoje.casos) {
      const s = situacao70(c.id);
      if (c.feito || !s) continue;
      const op = r.int(0, s.ops.length - 1), f = s.ops[op][3];
      aplicar(v, e, { ...f, marca: undefined, tira: undefined, h: Math.min(0, f.h ?? 0), jeito: undefined }, c.a, c.b);
      e.feitas = [...e.feitas.filter(x => x !== c.id), c.id];
      escrever(v, { texto: `${frase70(v, s.t, c.a, c.b)}${/[?!.]$/.test(s.t) ? '' : '.'} ${frase70(v, s.ops[op][2], c.a, c.b)}`, relevancia: 'cotidiano', tema: 'infancia', tom: 'neutro', pessoas: [c.a, c.b].filter((x): x is string => !!x) });
    }
    if (e.amigo && !e.amigo.foi) {
      const a = e.amigo;
      if (i >= 10 || (i >= 7 && r.chance(0.35))) {
        const texto = r.pick(DESPEDIDAS_AMIGO70).replace(/\{n\}/g, a.nome);
        a.foi = { t: v.t, texto }; a.caso = undefined;
        escrever(v, { texto, relevancia: 'biografia', tema: 'infancia', tom: 'neutro' });
      } else casoNovoDoAmigo(v, a);
    }
    if (i > 12) { fimDaInfancia(v, e); return; }
    if (e.turma.length) {
      const antes = e.turma.length;
      e.turma = e.turma.filter(x => turmaDe70(v).some(y => y.p.id === x.id));
      if (antes && !e.turma.length) {
        escrever(v, { texto: 'A turma ficou na outra rua. Aqui, ninguém ainda sabe o seu nome.', relevancia: 'cotidiano', tema: 'infancia', tom: 'ruim' });
        if (e.clube) e.clube.fim ??= v.t;
      }
      sortearCasos(v, e);
    }
    if (i >= 6 && (!e.album || e.album.completo !== undefined || v.t - e.album.desde >= 36)) abrirAlbum(v, e);
    else if (e.album) e.album.pacotes = Math.min(8, e.album.pacotes + 4);
    return;
  }
  voltas(v, e);
}

function fimDaInfancia(v: Vida, e: Infancia70): void {
  e.fim = v.t; e.hoje = undefined; e.album = undefined;
  if (e.clube) e.clube.fim ??= v.t;
  const turma = e.turma.map(x => ({ p: v.pessoas[x.id], vin: v.vinculos[x.id] })).filter(x => x.p?.vivo && x.vin);
  const ficaram = turma.filter(x => !x.vin.parentesco && x.vin.proximidade >= 55 && !x.vin.ruptura).sort((a, b) => b.vin.proximidade - a.vin.proximidade).slice(0, 2);
  for (const x of ficaram) {
    if (x.vin.estagio !== 'amigo_proximo') x.vin.estagio = x.vin.proximidade >= 75 ? 'amigo_proximo' : 'amigo';
    x.vin.confianca = clamp(x.vin.confianca + 8);
    lembrarCom(v, x.p.id, 'A amizade atravessou a infância.', 'amizade', 3);
  }
  if (turma.length) escrever(v, { texto: ficaram.length ? `A turma da rua foi se espalhando. ${ficaram.map(x => x.p.nome).join(' e ')} ${ficaram.length > 1 ? 'ficaram' : 'ficou'}.` : 'A turma da rua foi se espalhando, e um dia ninguém desceu para brincar.', relevancia: 'biografia', tema: 'infancia', tom: ficaram.length ? 'bom' : 'neutro', pessoas: ficaram.map(x => x.p.id) });
}

/** O que a infância deixou aparece na vida adulta: no máximo uma vez a cada quatro anos. */
function voltas(v: Vida, e: Infancia70): void {
  const i = idade(v), r = rngDe(v.id, 'infancia70', 'volta', v.t);
  if (i < 22) return;
  // O amigo imaginário muda de casa: a vez é do filho pequeno.
  const am = e.amigo;
  if (am && am.voltou === undefined) {
    const f = filhos(v).find(p => !!p.nome && idadePessoa(v, p) >= 3 && idadePessoa(v, p) <= 6 && v.vinculos[p.id].convivio.includes('casa'));
    if (f && r.chance(0.3)) {
      am.voltou = v.t; v.mente.felicidade = clamp(v.mente.felicidade + 4);
      const vin = v.vinculos[f.id]; vin.proximidade = clamp(vin.proximidade + 4);
      lembrarCom(v, f.id, `Pôs um prato para ${am.nome}.`, 'descoberta', 2);
      escrever(v, { texto: `${f.nome} pediu um prato a mais, para um amigo que ninguém via. Você perguntou o nome. Era ${am.nome}.`, relevancia: 'biografia', tema: 'filhos', tom: 'bom', pessoas: [f.id] });
      return;
    }
  }
  const ultima = Math.max(0, ...e.marcas.map(m => m.voltou ?? 0), e.clube?.voltou ?? 0);
  if ((ultima && v.t - ultima < 48) || !r.chance(0.16)) return;
  const cl = e.clube, socio = e.turma.map(x => v.pessoas[x.id]).find(p => p?.vivo && v.vinculos[p.id] && !v.vinculos[p.id].ruptura);
  if (cl && socio && cl.voltou === undefined && i >= 30 && r.chance(0.5)) {
    const s = SEGREDOS_CLUBE70.find(x => x.id === cl.segredo)!, vin = v.vinculos[socio.id];
    cl.voltou = v.t; vin.proximidade = clamp(vin.proximidade + 10); vin.tUltimoContato = v.t; v.mente.felicidade = clamp(v.mente.felicidade + 4);
    lembrarCom(v, socio.id, `Lembrou ${s.volta}.`, 'antigo', 2);
    escrever(v, { texto: `${socio.nome} apareceu e a primeira coisa que disse foi sobre ${s.volta}. Fazia ${Math.floor((v.t - cl.t) / 12)} anos.`, relevancia: 'biografia', tema: 'amizade', tom: 'bom', pessoas: [socio.id] });
    return;
  }
  const pend = e.marcas.filter(m => m.voltou === undefined && MARCAS70[m.id].volta?.length);
  if (!pend.length) return;
  const m = r.pick(pend), d = MARCAS70[m.id], com = m.com ? v.pessoas[m.com] : undefined;
  m.voltou = v.t;
  if (d.h) v.mente.felicidade = clamp(v.mente.felicidade + d.h);
  if (d.s) v.mente.estresse = clamp(v.mente.estresse + d.s);
  if (d.jeito) aplicarPersonalidade(v, 'o que veio da infância', d.jeito);
  const perto = com?.vivo && v.vinculos[com.id] && !v.vinculos[com.id].parentesco && !v.vinculos[com.id].ruptura ? com : undefined;
  if (perto) v.vinculos[perto.id].proximidade = clamp(v.vinculos[perto.id].proximidade + 3);
  const texto = r.pick(d.volta!).replace(/\{casa\}/g, 'Quem criou você');
  escrever(v, { texto: `${texto}${perto ? ` Pensou em ${perto.nome}.` : ''}`, relevancia: 'biografia', tema: 'infancia', tom: d.s && !d.h ? 'neutro' : 'bom', ...(perto ? { pessoas: [perto.id] } : {}) });
}

registrarExtra38(['infancia70'], dispInfancia70 as never, fazerInfancia70 as never);
registrarGanchoDoAno39(anoDaInfancia70);
