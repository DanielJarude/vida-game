/**
 * VIDA 70 · O REALITY SHOW: a inscrição (ou o convite), a temporada semana a semana e a fama que sobe e cai depois.
 *
 *   a semana     a prova do líder; a casa (três energias e uma situação); a votação (o líder indica uma pessoa, a casa
 *                vota em outra); o público tira uma das duas. Com três pessoas, é a final.
 *   o elenco     de 8 a 11 pessoas, só do programa: jeito, estratégia, segredo e, às vezes, a semana em que vão trair,
 *                tudo fixado na estreia. Só quem fica na sua vida depois vira `Pessoa`.
 *   os números   `conf` (quanto a pessoa confia em você) decide votos; `pub` (o público) decide quem sai. Os dois aparecem.
 *   o ano        a temporada que o ano atravessa se joga sozinha até o fim, com texto. A inscrição responde no ano seguinte.
 *
 * Estado: `v.reality70` (opcional). O convite a artistas nasce na mesa da arte (`v42/mesa42`), que escreve `convite`.
 */
import type { Genero, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idade, lembrarCom, parceiro } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { paisDaVida } from '../mundo/vida';
import { criarPessoa, vincular } from '../pessoas';
import { habilidade } from '../sistemas/frentes';
import { encerrarEmprego } from '../sistemas/trabalho';
import { registrarMotivoDoNome, somarAoNome } from '../sistemas/notoriedade';
import { portaReality70 } from '../sistemas/portas70';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { gastar70, preco70 } from './efeitos70';
import { dizer70, gente70, rosto70 } from './dados/molde70';
import {
  DEFESAS70, ESTRATEGIAS70, FORMATOS70, JEITOS_R70, PROPOSTAS70, PROVAS_70, SEGREDOS_R70, SITUACOES_R70, type EfeitoR70, type Formato70, type Proposta70, type SituacaoR70
} from './dados/reality70dados';

export interface Participante70 {
  id: string; nome: string; genero: Genero; idade: number; jeito: string; estrategia: string; segredo: string; base: number;
  conf: number; pub: number; alia?: true; trai?: number; desconfia?: true; sabe?: true; sabeEstrategia?: true; fora?: number;
}
export interface Temporada70 {
  n: number; formato: Formato70; ano: number; semana: number; fase: 'prova' | 'casa' | 'berlinda' | 'final' | 'fim'; famoso: boolean;
  elenco: Participante70[]; pub: number; energia: number; descansou?: true; lider?: string; prova: string; sit?: { id: string; a: string; b: string; feito?: string };
  vistas: string[]; ind: string[]; odio: Record<string, number>; log: { s: number; texto: string }[]; contou?: true; trocou?: string;
  fim?: { lugar: number; texto: string; mudou: string[] };
}
export interface Ficou70 { nome: string; genero: Genero; idade: number; chave: string; como: 'amigo' | 'rival'; feito?: 'sim' | 'nao' }
export interface Passagem70 { formato: Formato70; ano: number; t: number; lugar: number; de: number; pub: number; fama: number; ganho: number; famoso: boolean }
export interface Reality70 {
  inscricao?: { t: number; formato: Formato70; video: Video70 };
  convite?: { t: number; formato?: Formato70; famoso: boolean };
  temporada?: Temporada70; passado: Passagem70[]; ficou?: Ficou70[]; /** As situações da temporada anterior (a próxima começa pelas outras). */ vistas?: string[]; propostas: { id: string; t: number; op: number; texto: string }[]; recusou?: number;
}
export type Video70 = 'verdade' | 'graca' | 'choro';
export type Gesto70 = 'conversar' | 'aliar' | 'confrontar' | 'cozinhar' | 'descansar' | 'mentir' | 'segredo';
export type OpReality70 =
  | { o: 'reality70'; acao: 'inscrever'; formato: Formato70; video: Video70 }
  | { o: 'reality70'; acao: 'aceitar'; formato?: Formato70 }
  | { o: 'reality70'; acao: 'recusar' | 'correr' | 'resto' }
  | { o: 'reality70'; acao: 'prova'; como: 'tudo' | 'calma' | 'ajudar' }
  | { o: 'reality70'; acao: 'sit'; op: number }
  | { o: 'reality70'; acao: 'fazer'; que: Gesto70; quem?: string; alvo?: string }
  | { o: 'reality70'; acao: 'votar'; quem: string }
  | { o: 'reality70'; acao: 'defesa'; id: string }
  | { o: 'reality70'; acao: 'proposta'; id: string; op: number }
  | { o: 'reality70'; acao: 'vida'; chave: string; sim: boolean };

export const ENERGIA70 = 3, PARA_ALIAR70 = 50, ANOS_DE_FAMA70 = 4;
const est = (v: Vida): Reality70 => { const x = (v.reality70 ??= { passado: [], propostas: [] }); x.passado ??= []; x.propostas ??= []; return x; };
/** A temporada em curso (a encerrada fica guardada até o ano virar, para reler). */
export const emCurso70 = (v: Vida): Temporada70 | undefined => { const t = v.reality70?.temporada; return t && t.fase !== 'fim' ? t : undefined; };
/** VIDA 71: a cozinha, a ilha e a música têm motor próprio (`v71/reality71`), que se inscreve aqui; sem ele, vale o desta página. */
export const ABRIR71: Partial<Record<Formato70, (v: Vida, famoso: boolean, trabalho: { oc?: string; tipo: string }) => void>> = {};
/** Há uma temporada em curso, em qualquer motor. */
export const ocupado70 = (v: Vida): boolean => !!emCurso70(v) || (!!v.reality71 && !v.reality71.fim);
export const naCasa70 = (t: Temporada70): Participante70[] => t.elenco.filter(p => p.fora === undefined);
const nomeDe = (t: Temporada70, id: string) => (id === 'eu' ? 'você' : t.elenco.find(p => p.id === id)?.nome ?? 'alguém');
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
export const publicoEmPalavras70 = (x: number): string => (x >= 75 ? 'O público ama você' : x >= 58 ? 'O público gosta de você' : x >= 42 ? 'O público observa' : x >= 25 ? 'O público não gosta de você' : 'O público quer ver você fora');
export const confiancaEmPalavras70 = (x: number): string => (x >= 75 ? 'Confia muito em você' : x >= PARA_ALIAR70 ? 'Confia em você' : x >= 32 ? 'Ainda não decidiu' : 'Votaria em você');

/* ------------------------------------------------------------------ entrar */

export const formatosNoAno70 = (v: Vida): Formato70[] => (Object.keys(FORMATOS70) as Formato70[]).filter(f => anoDe(v.t) >= FORMATOS70[f].desde && (f !== 'casais' || !parceiro(v)));
/** O que acontece com o emprego: quem trabalha por conta ou no serviço público sai e volta; o resto depende da casa. */
export function empregoNoReality70(v: Vida): { tipo: 'livre' | 'conta' | 'licenca' | 'demissao' | 'impossivel'; perde: number; texto: string } {
  const e = v.trabalho.atual;
  if (!e) return { tipo: 'livre', perde: 0, texto: 'Você não tem emprego para combinar.' };
  if (e.contrato === 'militar' || e.formacaoAte) return { tipo: 'impossivel', perde: 0, texto: 'A farda não libera ninguém para isso.' };
  if (e.contrato === 'eletivo') return { tipo: 'impossivel', perde: 0, texto: 'Com um mandato, você não pode sumir por três meses.' };
  const perde = Math.max(10, Math.round(e.salario * 0.8 * 3 / 10) * 10);
  if (e.contrato === 'autonomo' || e.contrato === 'informal') return { tipo: 'conta', perde, texto: `Você fecha por três meses e deixa de ganhar cerca de ${fmt(perde)}.` };
  if (e.contrato === 'servidor' || (v.t - e.tInicio >= 24 && e.desempenho >= 55)) return { tipo: 'licenca', perde, texto: `Dão licença sem salário: são três meses, cerca de ${fmt(perde)}.` };
  return { tipo: 'demissao', perde: 0, texto: 'Não dão licença. Para entrar, você perde o emprego.' };
}
const gravidez = (v: Vida) => v.processos.some(p => p.tipo === 'gestacao' && p.gestanteId === 'eu');
function impedido(v: Vida): Veredito | undefined {
  if (!portaReality70(v)) return bloqueio('requisito', idade(v) < 18 ? 'Só a partir dos 18 anos.' : 'Aqui e agora não há programa assim.');
  if (ocupado70(v)) return bloqueio('requisito', 'Você já está dentro de um programa.');
  if (gravidez(v)) return bloqueio('requisito', 'A produção não aceita gestantes no confinamento.');
  if (v.corpo.saude < 30) return bloqueio('requisito', 'O exame médico da produção barra você agora.');
  const e = empregoNoReality70(v);
  return e.tipo === 'impossivel' ? bloqueio('requisito', e.texto) : undefined;
}
export const conviteAberto70 = (v: Vida) => { const c = v.reality70?.convite; return c && v.t - c.t < 12 && !ocupado70(v) ? c : undefined; };
export const chanceDaInscricao70 = (v: Vida, f: Formato70, video: Video70): number => {
  const d = FORMATOS70[f].dominio;
  return clamp((video === 'verdade' ? 14 : video === 'graca' ? 10 + habilidade(v, 'teatro') / 4 : 11 + (v.mente.felicidade < 45 ? 6 : 0)) + (d ? habilidade(v, d) / 5 : 0) + (v.notoriedade?.valor ?? 0) / 4, 5, 45) / 100;
};

/** Quem entra com você. Tudo o que é verdade sobre eles nasce aqui. */
export function criarTemporada70(v: Vida, formato: Formato70, famoso: boolean): Temporada70 {
  const n = est(v).passado.length + 1, r = rngDe(v.id, 'reality70', v.t, n), pais = paisDaVida(v), ano = anoDe(v.t), usados = new Set([v.eu.nome]);
  const tira = <T,>(xs: T[]) => xs.splice(r.int(0, xs.length - 1), 1)[0];
  const jeitos: string[] = [], segredos = Object.keys(SEGREDOS_R70), quantos = r.int(8, 11);
  const elenco = Array.from({ length: quantos }, (_, k): Participante70 => {
    if (!jeitos.length) jeitos.push(...Object.keys(JEITOS_R70));
    const g = gente70(r, pais, ano, r.int(20, 52), usados), jeito = tira(jeitos);
    const trai = r.chance(jeito === 'amigo' || jeito === 'jogador' ? 0.5 : 0.2) ? r.int(3, 6) : undefined;
    return { id: `p${k}`, nome: g.nome, genero: g.genero, idade: g.idade, jeito, estrategia: r.pick(Object.keys(ESTRATEGIAS70)), segredo: tira(segredos) ?? 'saudade', base: r.int(-10, 12), conf: r.int(34, 52), pub: clamp(r.int(38, 60) + JEITOS_R70[jeito].pub), ...(trai ? { trai } : {}) };
  });
  // Nos casais, a dupla sorteada já começa do seu lado.
  if (formato === 'casais') { elenco[0].conf = 66; elenco[0].alia = true; }
  const t: Temporada70 = { n, formato, ano, semana: 1, fase: 'prova', famoso, elenco, pub: clamp(famoso ? 46 + (v.notoriedade?.valor ?? 0) / 8 : 50), energia: ENERGIA70, prova: '', vistas: [...(est(v).vistas ?? [])], ind: [], odio: {}, log: [] };
  t.prova = r.pick(FORMATOS70[formato].provas);
  return t;
}

/* ------------------------------------------------------------------ a prova */

const peso = (x: number) => (Math.max(12, x) / 50) ** 2;
function minhaForca(v: Vida, t: Temporada70): number {
  const p = PROVAS_70[t.prova], dom = Math.max(0, ...p.dominios.map(d => habilidade(v, d)));
  const corpo = p.forca === 'corpo' ? (v.corpo.forma - 45) * 0.45 - Math.max(0, idade(v) - 45) * 0.4 : p.forca === 'gente' ? (t.pub - 45) * 0.25 : 0;
  return 44 + dom * 0.4 + corpo + (t.descansou ? 8 : 0);
}
const forcaDe = (p: Participante70, prova: string) => 44 + p.base + (JEITOS_R70[p.jeito].forca === PROVAS_70[prova].forca ? 16 : 0);
/** Quem você ajudaria a ganhar: a aliança primeiro, depois quem mais confia em você. */
export const quemAjudar70 = (t: Temporada70): Participante70 => [...naCasa70(t)].sort((a, b) => (b.alia ? 100 : 0) + b.conf - (a.alia ? 100 : 0) - a.conf)[0];
export function chancesNaProva70(v: Vida, t: Temporada70, como: 'tudo' | 'calma' | 'ajudar'): Record<string, number> {
  const ajudado = quemAjudar70(t).id, w: Record<string, number> = { eu: peso(minhaForca(v, t)) * (como === 'tudo' ? 1.6 : como === 'ajudar' ? 0.35 : 1) };
  for (const p of naCasa70(t)) w[p.id] = peso(forcaDe(p, t.prova)) * (como === 'ajudar' && p.id === ajudado ? 3 : 1);
  const s = Object.values(w).reduce((a, b) => a + b, 0);
  return Object.fromEntries(Object.entries(w).map(([k, x]) => [k, x / s]));
}

/* ------------------------------------------------------------------ a casa */

function situacaoDaSemana(v: Vida, t: Temporada70): Temporada70['sit'] {
  const r = rngDe(v.id, 'sit70', t.n, t.semana, t.ano), casa = naCasa70(t);
  const cabe = (s: SituacaoR70): Participante70[] => {
    if (s.formato && !s.formato.includes(t.formato)) return [];
    const q = s.quando;
    if (q === 'lider' && t.lider !== 'eu') return [];
    if (q === 'final' && casa.length > 4) return [];
    if (q === 'inicio' && t.semana > 2) return [];
    if (q === 'malvisto' && casa.filter(p => p.conf < 35).length < 2) return [];
    if (q === 'querido' && t.pub < 65) return [];
    return casa.filter(p => (!s.jeito || p.jeito === s.jeito) && (!s.segredo || p.segredo === s.segredo) && (q !== 'aliado' || p.alia) && (q !== 'malvisto' || p.conf < 45));
  };
  const cartas = SITUACOES_R70.map(s => ({ s, quem: cabe(s) })).filter(c => c.quem.length);
  const novas = cartas.filter(c => !t.vistas.includes(c.s.id));
  const c = r.weighted(novas.length ? novas : cartas, x => (x.s.quando || x.s.jeito || x.s.segredo || x.s.formato ? 2 : 1));
  if (!c) return undefined;
  const a = r.pick(c.quem), b = r.pick(casa.filter(p => p.id !== a.id));
  t.vistas.push(c.s.id);
  return { id: c.s.id, a: a.id, b: b.id };
}
export function situacao70(t: Temporada70): { s: SituacaoR70; dizer: (x: string) => string } | undefined {
  const s = t.sit && SITUACOES_R70.find(x => x.id === t.sit!.id);
  if (!s || !t.sit) return undefined;
  const g = (id: string) => { const p = t.elenco.find(x => x.id === id)!; return { nome: p.nome, sobrenome: '', genero: p.genero, idade: p.idade }; };
  const e = { gente: { a: g(t.sit.a), b: g(t.sit.b) }, ano: t.ano };
  return { s, dizer: x => dizer70(x, e) };
}
/** O efeito no botão, com os nomes de quem está na cena. */
export function efeitoR70(t: Temporada70, m: EfeitoR70): string {
  const o: string[] = [], a = t.sit && nomeDe(t, t.sit.a), b = t.sit && nomeDe(t, t.sit.b);
  const diz = (quem: string | undefined, n?: number) => { if (n && quem) o.push(`${quem} confia ${Math.abs(n) >= 10 ? 'bem ' : ''}${n > 0 ? 'mais' : 'menos'} em você`); };
  diz(a, m.a); diz(b, m.b); diz('a casa', m.casa);
  if (m.pub) o.push(m.pub > 0 ? 'o público gosta' : 'o público não gosta');
  if (m.f) o.push(m.f > 0 ? 'o ânimo sobe' : 'o ânimo cai');
  if (m.e) o.push(m.e > 0 ? 'o estresse sobe' : 'o estresse cai');
  return o.length ? `${cap(o.join('; '))}.` : 'Nada muda.';
}
/** Quem já é querido ganha menos com o próximo elogio; o tropeço pesa sempre igual. */
const publico = (t: Temporada70, n: number) => { t.pub = clamp(Math.round(t.pub + (n > 0 ? n * Math.max(0.15, (92 - t.pub) / 60) : n))); };
const mexe = (p: Participante70 | undefined, n?: number) => { if (p && n) p.conf = clamp(p.conf + n); };
function aplicar(v: Vida, t: Temporada70, m: EfeitoR70, a?: string, b?: string): void {
  mexe(t.elenco.find(p => p.id === a), m.a); mexe(t.elenco.find(p => p.id === b), m.b);
  if (m.casa) for (const p of naCasa70(t)) mexe(p, m.casa);
  if (m.pub) publico(t, m.pub);
  v.mente.felicidade = clamp(v.mente.felicidade + (m.f ?? 0)); v.mente.estresse = clamp(v.mente.estresse + (m.e ?? 0));
}
/** O segredo de verdade que você pode contar (o que a sua vida guarda), se houver. */
const segredoMeu = (v: Vida) => (v.segredos ?? []).find(s => s.publico === undefined);

/* ------------------------------------------------------------------ a votação */

function quemQuerFora(v: Vida, t: Temporada70, p: Participante70, podem: string[], r: Rng, meuVoto?: string): string {
  const traiu = p.trai !== undefined && t.semana >= p.trai;
  if (p.alia && !traiu && meuVoto && podem.includes(meuVoto) && r.chance(0.65)) return meuVoto;
  const nota = (q: string) => {
    if (q === 'eu') return (p.alia ? (traiu ? 26 : p.conf + 45) : p.conf) + (p.estrategia === 'forte' ? (50 - t.pub) / 4 : 0);
    const alvo = t.elenco.find(x => x.id === q)!;
    return rngDe(v.id, 'laco70', t.n, p.id, q).int(26, 74) - (t.odio[`${p.id}>${q}`] ?? 0) - (p.estrategia === 'forte' ? (alvo.pub - 50) / 3 : 0);
  };
  return podem.filter(q => q !== p.id).map(q => ({ q, x: nota(q) + r.int(-10, 10) })).sort((a, b) => a.x - b.x)[0].q;
}
const anota = (t: Temporada70, texto: string) => { t.log.unshift({ s: t.semana, texto }); t.log.splice(24); };

function votacao(v: Vida, t: Temporada70, meu: string): string {
  const r = rngDe(v.id, 'voto70', t.n, t.semana, t.ano), casa = naCasa70(t), todos = ['eu', ...casa.map(p => p.id)], podem = todos.filter(q => q !== t.lider);
  const lider = casa.find(p => p.id === t.lider);
  const indicado = lider ? quemQuerFora(v, t, lider, podem, r) : meu;
  const resta = podem.filter(q => q !== indicado), votos: Record<string, number> = {};
  const poe = (q: string) => { votos[q] = (votos[q] ?? 0) + 1; };
  if (lider && meu !== indicado) poe(meu);
  const traidores: string[] = [];
  for (const p of casa) {
    if (p.id === t.lider) { if (indicado === 'eu' && p.alia) traidores.push(p.nome); continue; }
    const q = quemQuerFora(v, t, p, resta.length > 1 ? resta : podem, r, meu);
    if (resta.includes(q)) poe(q);
    if (q === 'eu' && p.alia) { traidores.push(p.nome); p.alia = undefined; p.conf = clamp(p.conf - 15); }
  }
  if (lider && indicado === 'eu' && lider.alia) lider.alia = undefined;
  const mais = resta.sort((a, b) => (votos[b] ?? 0) - (votos[a] ?? 0))[0];
  t.ind = [indicado, mais];
  const contra = votos.eu ?? 0;
  const texto = `${lider ? `${lider.nome} indicou ${nomeDe(t, indicado)}` : `Você indicou ${nomeDe(t, indicado)}`}. A casa votou em ${nomeDe(t, mais)}.${contra ? ` Contra você, ${contra} ${contra === 1 ? 'voto' : 'votos'}.` : ' Ninguém votou em você.'}${traidores.length ? ` ${traidores.join(' e ')}, da sua aliança, ${traidores.length > 1 ? 'foram' : 'foi'} contra você.` : ''}`;
  anota(t, texto);
  if (!lider) mexe(t.elenco.find(p => p.id === indicado), -25);
  if (t.ind.includes('eu')) { t.fase = 'berlinda'; return texto; }
  return `${texto} ${paredao(v, t)}`;
}
/** O público tira uma das duas pessoas indicadas. */
function paredao(v: Vida, t: Temporada70): string {
  const r = rngDe(v.id, 'publico70', t.n, t.semana, t.ano);
  const nota = (q: string) => (q === 'eu' ? t.pub + (t.semana <= 2 ? 8 : 0) : t.elenco.find(p => p.id === q)!.pub) + r.int(0, 24);
  const [a, b] = t.ind, x = nota(a), y = nota(b), sai = x === y ? (a === 'eu' ? b : a) : x < y ? a : b;
  const pct = clamp(52 + Math.round(Math.abs(x - y) * 0.9), 51, 94);
  const texto = `O público tirou ${nomeDe(t, sai)}, com ${pct}% dos votos.`;
  anota(t, texto);
  if (sai === 'eu') return `${texto} ${acabou(v, t, naCasa70(t).length + 1)}`;
  t.elenco.find(p => p.id === sai)!.fora = t.semana;
  if (t.ind.includes('eu')) publico(t, 4);
  proxima(v, t);
  return texto;
}
function proxima(v: Vida, t: Temporada70): void {
  const r = rngDe(v.id, 'semana70', t.n, t.semana, t.ano);
  for (const p of naCasa70(t)) p.pub = clamp(p.pub + r.int(-3, 5));
  t.pub = clamp(Math.round(t.pub + (50 - t.pub) * 0.08));
  t.ind = []; t.lider = undefined; t.sit = undefined; t.semana++;
  if (naCasa70(t).length <= 2) { t.fase = 'final'; return; }
  t.fase = 'prova'; t.energia = ENERGIA70;
  const provas = FORMATOS70[t.formato].provas.filter(p => p !== t.prova);
  t.prova = r.pick(provas);
}

/* ------------------------------------------------------------------ a final e a fama */

const POSTO = ['', 'primeiro', 'segundo', 'terceiro'];
/** O que o fim de qualquer programa precisa saber: o mesmo dinheiro, a mesma fama e a mesma biografia para todos os motores. */
export interface Fecho70 { n: number; formato: Formato70; ano: number; semana: number; pub: number; famoso: boolean; elenco: Pick<Participante70, 'id' | 'nome' | 'genero' | 'idade' | 'conf'>[]; /** O texto do fim, quando o programa tem o seu. */ texto?: string }
export function fecharPrograma70(v: Vida, t: Fecho70, lugar: number): { lugar: number; texto: string; mudou: string[] } {
  const d = est(v), de = t.elenco.length + 1, nome = FORMATOS70[t.formato].nome;
  const premio = preco70(v, lugar === 1 ? 300000 : lugar === 2 ? 30000 : lugar === 3 ? 12000 : 0), cache = preco70(v, 900 * t.semana * (t.famoso ? 4 : 1)), ganho = (lugar <= 3 ? premio : 0) + cache;
  gastar70(v, `Reality show "${nome}"`, -ganho);
  const semanas = t.semana, fama = Math.round(clamp(8 + semanas * 1.6 + Math.abs(t.pub - 50) * 0.3 + (lugar === 1 ? 16 : lugar <= 3 ? 7 : 0), 6, 55));
  const antes = v.notoriedade?.valor ?? 0;
  somarAoNome(v, 'rede', Math.max(2, Math.round(antes < fama ? fama - antes * 0.6 : 3)));
  const cancelado = t.pub < 30, amado = t.pub >= 68;
  if (cancelado) v.fatos['vis_polemica'] = v.t; else if (amado) v.fatos['vis_boa'] = v.t;
  v.mente.felicidade = clamp(v.mente.felicidade + (lugar === 1 ? 14 : cancelado ? -8 : 3)); v.mente.estresse = clamp(v.mente.estresse + (cancelado ? 10 : -2));
  d.passado = [...d.passado, { formato: t.formato, ano: t.ano, t: v.t, lugar, de, pub: t.pub, fama, ganho, famoso: t.famoso }].slice(-6);
  const chave = (p: { id: string }) => `r${t.n}-${t.ano}-${p.id}`, ord = [...t.elenco].sort((a, b) => b.conf - a.conf);
  const vira = (p: Fecho70['elenco'][number], como: 'amigo' | 'rival'): Ficou70 => ({ nome: p.nome, genero: p.genero, idade: p.idade, chave: chave(p), como });
  d.ficou = [...ord.filter(p => p.conf >= 60).slice(0, 2).map(p => vira(p, 'amigo')), ...ord.reverse().filter(p => p.conf <= 18).slice(0, 1).map(p => vira(p, 'rival'))];
  const texto = t.texto ?? (lugar === 1 ? `Você ganhou o "${nome}". Choveu papel picado, e alguém achou papel no seu cabelo por três dias.`
    : lugar <= 3 ? `Você terminou o "${nome}" em ${POSTO[lugar]} lugar. Foram ${semanas} semanas.`
      : cancelado ? `Você saiu do "${nome}" na semana ${semanas}. Do lado de fora havia mais câmeras que abraços.`
        : amado ? `Você saiu do "${nome}" na semana ${semanas}. Na rua, um desconhecido chamou você pelo apelido.` : `Você saiu do "${nome}" na semana ${semanas}. O telefone demorou a parar de tocar.`);
  const fim = { lugar, texto, mudou: [`Você recebeu ${fmt(ganho)}${lugar <= 3 ? ', com o prêmio' : ' de cachê'}.`, 'Mais gente conhece o seu nome.', cancelado ? 'A sua imagem saiu arranhada.' : amado ? 'O público saiu gostando de você.' : 'O público ainda não sabe o que pensar de você.', ...(d.ficou.length ? [`${d.ficou.map(f => f.nome).join(' e ')} ${d.ficou.length > 1 ? 'podem' : 'pode'} continuar na sua vida.`] : [])] };
  escrever(v, { texto: lugar === 1 ? `Venceu o reality show "${nome}".` : `Participou do reality show "${nome}" e ficou em ${lugar}º lugar entre ${de} pessoas.`, relevancia: lugar === 1 ? 'marco' : 'biografia', tema: 'lazer', tom: lugar === 1 || amado ? 'bom' : cancelado ? 'ruim' : 'neutro' });
  return fim;
}
function acabou(v: Vida, t: Temporada70, lugar: number): string {
  t.fim = fecharPrograma70(v, t, lugar);
  t.fase = 'fim';
  est(v).vistas = [...t.vistas];
  anota(t, t.fim.texto);
  return t.fim.texto;
}
function final(v: Vida, t: Temporada70): string {
  const r = rngDe(v.id, 'final70', t.n, t.ano);
  const ordem = [{ q: 'eu', x: t.pub + r.int(0, 28) }, ...naCasa70(t).map(p => ({ q: p.id, x: p.pub + r.int(0, 28) }))].sort((a, b) => b.x - a.x);
  const lugar = ordem.findIndex(o => o.q === 'eu') + 1;
  anota(t, `Final: ${ordem.map((o, k) => `${k + 1}º ${nomeDe(t, o.q)}`).join(', ')}.`);
  return acabou(v, t, lugar);
}
// O nome feito no programa cai sozinho com os anos.
registrarMotivoDoNome(v => {
  const p = v.reality70?.passado?.[v.reality70.passado.length - 1];
  return p ? { valor: p.fama * 0.6 ** Math.max(0, (v.t - p.t) / 12), fonte: 'rede' } : undefined;
});

export const ultima70 = (v: Vida): Passagem70 | undefined => v.reality70?.passado?.[v.reality70.passado.length - 1];
/** As propostas do ano, enquanto lembram do programa. Puro; a respondida fica com a resposta. */
export function propostas70(v: Vida): { p: Proposta70; feito?: string }[] {
  const u = ultima70(v), d = v.reality70;
  if (!u || !d || ocupado70(v) || v.t - u.t >= ANOS_DE_FAMA70 * 12 || idade(v) < 18 || v.justica?.prisao) return [];
  const antes = d.propostas.filter(x => x.t !== v.t).map(x => x.id), anos = Math.floor((v.t - u.t) / 12);
  const lista = PROPOSTAS70.filter(p => !antes.includes(p.id) && (p.quando === 'todos' || (p.quando === 'amado' ? u.pub >= 55 : u.pub < 45)) && (p.id !== 'esquecido' || anos >= 2));
  const r = rngDe(v.id, 'proposta70', v.t), out: Proposta70[] = [], resta = [...lista];
  while (resta.length && out.length < (anos < 2 ? 2 : 1)) out.push(resta.splice(r.int(0, resta.length - 1), 1)[0]);
  return out.map(p => { const f = d.propostas.find(x => x.id === p.id && x.t === v.t); return { p, ...(f ? { feito: f.texto } : {}) }; });
}
export const valorDaProposta70 = (v: Vida, d: number): number => { const u = ultima70(v); return preco70(v, d * 0.75 ** Math.floor((v.t - (u?.t ?? v.t)) / 12)); };
export function efeitoProposta70(v: Vida, o: Proposta70['ops'][number]): string {
  const diz: string[] = [];
  if (o.d) diz.push(`recebe ${fmt(valorDaProposta70(v, o.d))}`);
  if (o.n) diz.push(o.n > 0 ? 'o nome sobe' : 'o nome cai');
  if (o.f) diz.push(o.f > 0 ? 'o ânimo sobe' : 'o ânimo cai');
  if (o.e) diz.push(o.e > 0 ? 'o estresse sobe' : 'o estresse cai');
  return `${cap(diz.join('; ') || 'nada muda')}.${o.chance ? ` ${Math.round(o.chance * 10)} chances em 10 de dar certo.` : ''}`;
}

/* ------------------------------------------------------------------ o que dá para fazer */

export function dispReality70(v: Vida, op: OpReality70): Veredito {
  if (v.justica?.prisao) return bloqueio('impossivel', 'Da prisão, não.');
  const d = v.reality70, t = emCurso70(v), pes = (id?: string) => t && naCasa70(t).find(p => p.id === id);
  switch (op.acao) {
    case 'inscrever': {
      const x = impedido(v);
      if (x) return x;
      if (conviteAberto70(v)) return bloqueio('requisito', 'Você já tem um convite para responder.');
      if (d?.inscricao) return bloqueio('requisito', 'A resposta chega no ano que vem.');
      const u = ultima70(v);
      if (u && v.t - u.t < 60) return bloqueio('requisito', 'A produção não chama a mesma pessoa em menos de cinco anos.');
      if ((d?.passado.length ?? 0) >= 2) return bloqueio('requisito', 'Duas temporadas já bastam, diz a produção.');
      return formatosNoAno70(v).includes(op.formato) ? PERMITIDO : bloqueio('requisito', op.formato === 'casais' ? 'Só para quem está sem parceria.' : 'Esse programa ainda não existe.');
    }
    case 'aceitar': return conviteAberto70(v) ? impedido(v) ?? PERMITIDO : bloqueio('impossivel', 'Não há convite.');
    case 'recusar': return conviteAberto70(v) ? PERMITIDO : bloqueio('impossivel', 'Não há convite.');
    case 'correr': case 'resto': return t ? PERMITIDO : bloqueio('impossivel', 'Não há temporada em curso.');
    case 'prova': return t?.fase === 'prova' ? PERMITIDO : bloqueio('impossivel', 'Não é hora de prova.');
    case 'sit': return t?.fase === 'casa' && t.sit && !t.sit.feito && situacao70(t)?.s.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Isso já passou.');
    case 'fazer': {
      if (t?.fase !== 'casa') return bloqueio('impossivel', 'Agora não dá.');
      if (t.energia < 1) return bloqueio('requisito', 'A energia da semana acabou.');
      if (op.que === 'cozinhar' || op.que === 'descansar') return PERMITIDO;
      if (op.que === 'segredo') return t.contou ? bloqueio('requisito', 'Você já contou o que tinha para contar.') : pes(op.quem) ? PERMITIDO : bloqueio('requisito', 'Escolha para quem.');
      const p = pes(op.quem);
      if (!p) return bloqueio('impossivel', 'Essa pessoa já saiu.');
      if (op.que === 'aliar') return p.alia ? bloqueio('requisito', 'Vocês já são aliados.') : p.conf < PARA_ALIAR70 ? bloqueio('requisito', `${p.nome} ainda não confia em você para isso.`) : PERMITIDO;
      if (op.que === 'mentir') return op.alvo && op.alvo !== op.quem && pes(op.alvo) ? PERMITIDO : bloqueio('requisito', 'Escolha sobre quem mentir.');
      return PERMITIDO;
    }
    case 'votar':
      if (t?.fase !== 'casa') return bloqueio('impossivel', 'Não é hora de votar.');
      return op.quem !== t.lider && pes(op.quem) ? PERMITIDO : bloqueio('requisito', 'Quem é líder está imune.');
    case 'defesa': return t && (t.fase === 'berlinda' || t.fase === 'final') && DEFESAS70.some(x => x.id === op.id) ? PERMITIDO : bloqueio('impossivel', 'O microfone está desligado.');
    case 'proposta': { const x = propostas70(v).find(y => y.p.id === op.id); return !x || !x.p.ops[op.op] ? bloqueio('impossivel', 'A proposta já não vale.') : x.feito ? bloqueio('requisito', 'Você já respondeu.') : PERMITIDO; }
    case 'vida': { const f = d?.ficou?.find(x => x.chave === op.chave); return f && !f.feito ? PERMITIDO : bloqueio('impossivel', 'Isso já se resolveu.'); }
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}

/* ------------------------------------------------------------------ fazer */

function entrar(v: Vida, formato: Formato70, famoso: boolean): string {
  const e = empregoNoReality70(v), nome = FORMATOS70[formato].nome, oc = v.trabalho.atual?.ocupacaoId;
  if (e.tipo === 'demissao') encerrarEmprego(v, 'entrou num reality show');
  else if (e.perde) gastar70(v, 'Três meses sem trabalhar (reality show)', Math.min(e.perde, Math.max(0, v.financas.conta)));
  const abrir = ABRIR71[formato];
  if (abrir) { est(v).temporada = undefined; abrir(v, famoso, { ...(oc ? { oc } : {}), tipo: e.tipo }); } else est(v).temporada = criarTemporada70(v, formato, famoso);
  escrever(v, { texto: `Entrou no reality show "${nome}".${e.tipo === 'licenca' ? ' O emprego deu licença sem salário.' : ''}`, relevancia: 'biografia', tema: 'lazer', escolha: true });
  return `A porta fechou atrás de você. São ${(est(v).temporada ?? v.reality71)!.elenco.length + 1} pessoas no "${nome}".`;
}
function fazerProva(v: Vida, t: Temporada70, como: 'tudo' | 'calma' | 'ajudar'): string {
  const ch = chancesNaProva70(v, t, como), r = rngDe(v.id, 'prova70', t.n, t.semana, t.ano, como), p = PROVAS_70[t.prova], amigo = quemAjudar70(t);
  const ganhou = r.weighted(Object.keys(ch), k => ch[k])!;
  t.lider = ganhou; t.descansou = undefined;
  t.energia = como === 'tudo' ? ENERGIA70 - 1 : ENERGIA70;
  if (como === 'ajudar') mexe(amigo, 9);
  t.fase = 'casa'; t.sit = situacaoDaSemana(v, t);
  if (ganhou === 'eu') publico(t, 3);
  const texto = `${p.nome}: ${ganhou === 'eu' ? 'você venceu, é líder e está imune' : `${nomeDe(t, ganhou)} venceu e é líder`}.`;
  anota(t, texto);
  return texto;
}
function gesto(v: Vida, t: Temporada70, op: Extract<OpReality70, { acao: 'fazer' }>): string {
  t.energia--;
  const p = t.elenco.find(x => x.id === op.quem)!, r = rngDe(v.id, 'gesto70', t.n, t.semana, t.energia, op.que, op.quem ?? '');
  let s = '';
  switch (op.que) {
    case 'conversar': {
      mexe(p, r.int(7, 11));
      if (p.alia && p.trai !== undefined && !p.desconfia && r.chance(0.6)) { p.desconfia = true; s = `${p.nome} mudou de assunto quando você falou de voto. Há alguma coisa ali.`; }
      else if (!p.sabeEstrategia) { p.sabeEstrategia = true; s = `Você percebeu: ${p.nome} ${ESTRATEGIAS70[p.estrategia]}.`; }
      else if (!p.sabe && p.conf >= 55) { p.sabe = true; s = `${p.nome} contou um segredo: ${SEGREDOS_R70[p.segredo]}.`; }
      else s = r.pick([`Você e ${p.nome} falaram de comida por uma hora.`, `${p.nome} mostrou uma cicatriz e contou três versões dela.`, `Você e ${p.nome} deram nome às formigas da varanda.`, `${p.nome} ouviu mais do que falou.`]);
      break;
    }
    case 'aliar': p.alia = true; mexe(p, 6); s = `Você e ${p.nome} combinaram proteger um ao outro.`; break;
    case 'confrontar':
      mexe(p, -16);
      if (p.sabe) { publico(t, 7); p.pub = clamp(p.pub - 10); for (const x of naCasa70(t)) if (x.id !== p.id) mexe(x, -3); s = `Você contou a todos que ${p.nome} ${SEGREDOS_R70[p.segredo]}. A casa ficou muda.`; }
      else if (JEITOS_R70[p.jeito].pub < 0 || p.pub < 45) { publico(t, 6); p.pub = clamp(p.pub - 5); s = `Você disse a ${p.nome} o que muita gente pensava. O público gostou.`; }
      else { publico(t, -6); s = `Você discutiu com ${p.nome}, que o público adora. Não pegou bem.`; }
      break;
    case 'cozinhar': { const bom = habilidade(v, 'cozinha') >= 25 || r.chance(0.6); for (const x of naCasa70(t)) mexe(x, bom ? 4 : 1); if (bom) publico(t, 1); s = bom ? 'Você cozinhou para todos. Rasparam a panela.' : 'Queimou no fundo. Comeram por educação.'; break; }
    case 'descansar': t.descansou = true; v.mente.estresse = clamp(v.mente.estresse - 4); s = 'Você dormiu a tarde inteira. Na próxima prova, isso ajuda.'; break;
    case 'mentir': {
      const alvo = t.elenco.find(x => x.id === op.alvo)!;
      if (r.chance(0.35)) { mexe(p, -13); mexe(alvo, -13); publico(t, -6); s = `${p.nome} foi conferir com ${alvo.nome}. Agora os dois sabem que você mentiu.`; }
      else { mexe(p, 5); t.odio[`${p.id}>${alvo.id}`] = (t.odio[`${p.id}>${alvo.id}`] ?? 0) + 30; s = `${p.nome} acreditou. Agora olha torto para ${alvo.nome}.`; }
      break;
    }
    case 'segredo': {
      t.contou = true; mexe(p, 16); publico(t, 5);
      const x = segredoMeu(v);
      if (x) { x.publico = v.t; s = `Você contou a ${p.nome} o que escondia de todos. As câmeras ouviram, e lá fora já sabem.`; } else s = `Você contou a ${p.nome} uma coisa que nunca tinha dito em voz alta.`;
      break;
    }
  }
  anota(t, s);
  return s;
}
function defender(v: Vida, t: Temporada70, id: string): string {
  const r = rngDe(v.id, 'defesa70', t.n, t.semana, t.ano), media = naCasa70(t).reduce((s, p) => s + p.conf, 0) / Math.max(1, naCasa70(t).length);
  const outro = t.elenco.find(p => p.id === t.ind.find(q => q !== 'eu'));
  if (id === 'historia') publico(t, media >= 45 ? 7 : 2);
  else if (id === 'desculpa') publico(t, t.pub < 45 ? 9 : 1);
  else if (r.chance(0.5)) { if (outro) outro.pub = clamp(outro.pub - 12); else publico(t, 5); } else publico(t, -8);
  return t.fase === 'final' ? final(v, t) : paredao(v, t);
}
/** Uma semana sem escolhas suas: a prova na calma, duas conversas, um descanso e o voto em quem menos confia em você. */
function correr(v: Vida, t: Temporada70): string {
  let s = '';
  if (t.fase === 'prova') fazerProva(v, t, 'calma');
  if (t.fase === 'casa') {
    while (t.energia > 1) gesto(v, t, { o: 'reality70', acao: 'fazer', que: 'conversar', quem: [...naCasa70(t)].sort((a, b) => a.conf - b.conf)[0].id });
    if (t.energia > 0) gesto(v, t, { o: 'reality70', acao: 'fazer', que: 'descansar' });
    s = votacao(v, t, naCasa70(t).filter(p => p.id !== t.lider).sort((a, b) => (a.alia ? 99 : 0) + a.conf - (b.alia ? 99 : 0) - b.conf)[0].id);
  }
  if (t.fase === 'berlinda' || t.fase === 'final') s = `${s} ${defender(v, t, 'historia')}`.trim();
  return s;
}
function ateOFim(v: Vida, t: Temporada70): string { let s = ''; for (let k = 0; k < 20 && t.fase !== 'fim'; k++) s = correr(v, t); return t.fim?.texto ?? s; }

export function fazerReality70(v: Vida, op: OpReality70): string {
  const d = est(v), t = emCurso70(v)!;
  switch (op.acao) {
    case 'inscrever': d.inscricao = { t: v.t, formato: op.formato, video: op.video }; return `Você mandou o vídeo para o "${FORMATOS70[op.formato].nome}". A resposta chega no ano que vem.`;
    case 'aceitar': {
      const c = d.convite!, podem = formatosNoAno70(v), f = (op.formato && podem.includes(op.formato) ? op.formato : undefined) ?? (c.formato && podem.includes(c.formato) ? c.formato : undefined) ?? podem[0] ?? 'casa';
      d.convite = undefined; d.inscricao = undefined; d.ficou = undefined;
      return entrar(v, f, c.famoso);
    }
    case 'recusar': d.convite = undefined; d.recusou = v.t; return 'Você disse não. A produção já ligava para a próxima pessoa da lista.';
    case 'correr': return correr(v, t);
    case 'resto': return ateOFim(v, t);
    case 'prova': return fazerProva(v, t, op.como);
    case 'sit': {
      const x = situacao70(t)!, [, m, texto] = x.s.ops[op.op];
      aplicar(v, t, m, t.sit!.a, t.sit!.b);
      t.sit!.feito = x.dizer(texto); anota(t, `${x.dizer(x.s.t)}: ${t.sit!.feito}`);
      return t.sit!.feito;
    }
    case 'fazer': return gesto(v, t, op);
    case 'votar': return votacao(v, t, op.quem);
    case 'defesa': return defender(v, t, op.id);
    case 'proposta': {
      const o = propostas70(v).find(y => y.p.id === op.id)!.p.ops[op.op];
      const bem = o.chance === undefined || rngDe(v.id, 'sorteR70', v.t, op.id).chance(o.chance), texto = bem ? o.txt : o.txt2 ?? o.txt, n = bem ? o.n : o.n2;
      if (o.d) gastar70(v, 'Contratos da fama', -valorDaProposta70(v, o.d));
      if (n) somarAoNome(v, 'rede', n);
      v.mente.felicidade = clamp(v.mente.felicidade + (o.f ?? 0)); v.mente.estresse = clamp(v.mente.estresse + (o.e ?? 0));
      d.propostas = [...d.propostas, { id: op.id, t: v.t, op: op.op, texto }].slice(-30);
      return texto;
    }
    case 'vida': {
      const f = d.ficou!.find(x => x.chave === op.chave)!;
      f.feito = op.sim ? 'sim' : 'nao';
      if (!op.sim) return `Você e ${f.nome} prometeram marcar alguma coisa. Ninguém marcou.`;
      const p = criarPessoa(v, rngDe(v.id, 'vida70', f.chave), { genero: f.genero, idade: f.idade, municipioId: v.moradia.municipioId, nome: f.nome, visual: rosto70(`${v.id}-${f.chave}`, f.genero, paisDaVida(v)) });
      vincular(v, p, { origem: 'apresentado', proximidade: f.como === 'amigo' ? 52 : 14, confianca: f.como === 'amigo' ? 55 : 12, estagio: f.como });
      lembrarCom(v, p.id, `Você e ${f.nome} se conheceram num reality show${f.como === 'rival' ? ' e saíram sem se falar' : ''}.`, undefined, 2);
      return f.como === 'amigo' ? `${f.nome} agora faz parte da sua vida, sem câmera.` : `${f.nome} deu uma entrevista sobre você. Você respondeu. Agora há uma rivalidade.`;
    }
    default: return '';
  }
}
registrarExtra38(['reality70'], dispReality70, fazerReality70);

/** O Hoje mostra, e o modo rápido para, na temporada em curso e no convite. */
ESPERAS58.push(v => {
  const t = emCurso70(v), ano = anoDe(v.t);
  if (t) return { id: `reality70:temporada:${ano}`, titulo: `Você está no "${FORMATOS70[t.formato].nome}", na semana ${t.semana}`, onde: 'Carreira' };
  return conviteAberto70(v) ? { id: `reality70:convite:${ano}`, titulo: 'Um reality show quer você no elenco', onde: 'Carreira' } : undefined;
});

/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => {
  const d = v.reality70, r = rngDe(v.id, 'anoReality70', v.t);
  if (d) {
    const t = emCurso70(v);
    if (t && !v.justica?.prisao) ateOFim(v, t);
    else if (t) d.temporada = undefined;
    else if (d.temporada && !d.temporada.fim) d.temporada = undefined;
    else if (d.temporada && d.temporada.ano < anoDe(v.t)) d.temporada = undefined;
    d.ficou = d.ficou?.filter(f => !f.feito && v.t - (ultima70(v)?.t ?? v.t) < 12);
    if (d.convite && v.t - d.convite.t >= 12) { d.convite = undefined; escrever(v, { texto: 'O convite do reality show passou sem resposta.', relevancia: 'cotidiano', tema: 'lazer' }); }
    const i = d.inscricao;
    if (i) {
      d.inscricao = undefined;
      if (portaReality70(v)) {
        if (r.chance(chanceDaInscricao70(v, i.formato, i.video))) { d.convite = { t: v.t, formato: i.formato, famoso: false }; escrever(v, { texto: `A produção do "${FORMATOS70[i.formato].nome}" chamou: há uma vaga para você.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom' }); }
        else escrever(v, { texto: `O "${FORMATOS70[i.formato].nome}" estreou sem você. A inscrição não passou.`, relevancia: 'cotidiano', tema: 'lazer', tom: 'neutro' });
      }
    }
  }
  // Quem é conhecido por outro motivo recebe o convite aqui; quem vive de arte, na mesa da arte (`mesa42`).
  const n = v.notoriedade?.valor ?? 0;
  if (n >= 25 && n < 72 && portaReality70(v) && !v.caminhos.arte?.ativo && !d?.convite && !ocupado70(v) && !(d?.passado?.length) && v.t - (d?.recusou ?? -999) >= 60 && idade(v) <= 60 && r.chance(0.1)) {
    est(v).convite = { t: v.t, famoso: true };
  }
});
