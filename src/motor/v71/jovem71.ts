/**
 * VIDA 71 · A ADOLESCÊNCIA, dos 13 aos 17: a turma, a casa que cria, a hora de voltar, quem você gosta e o festival.
 *
 *   a turma      quatro pessoas de verdade. Vem da infância quando houve uma; depois, de quem já está na vida; o resto
 *                aparece na escola, no trabalho ou na rua. O laço é o do vínculo: não há número próprio.
 *   a confiança  é a do vínculo com quem cria, e vira hora de voltar. No acolhimento a regra é da casa.
 *   o ano        duas situações que cabem nesta vida (`dados/jovemCasos71`) e uma tarde.
 *   o festival   uma vez, aos 15 ou 16, para quem está na escola: oito semanas jogadas dentro do ano, sem o tempo passar.
 *   as mentiras  ficam pendentes e voltam.
 *
 * Estado: `v.jovem71` (opcional). Sem começar, nada muda no mundo.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade, idadePessoa, lembrarCom, pais, parceiro, saindoCom, vinculosVivos } from '../nucleo';
import { dinheiro, flex, listaNatural } from '../texto';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { cidadesDoPais, municipio } from '../dados/lugares';
import { criarPessoa, vincular } from '../pessoas';
import { interesseInicial, mudarEstagio, podeTerRomance } from '../sistemas/romance';
import { habilidade, praticar } from '../sistemas/frentes';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { fora71 } from '../sistemas/fora71';
import { paisDaVida } from '../mundo/vida';
import { gastar70, preco70 } from '../v70/efeitos70';
import { sortear71 } from './retrato71';
import { cap71, chama71, ctxJ71, cuidam71, dita71, horaDe71, lar71, MARCAS_J71, type CtxJ71, type EfeitoJ71, type MarcaJ71, type Mentira71, type OpcaoJ71, type SituacaoJ71, type TipoJ71 } from './dados/jovemBase71';
import { SITUACOES_J71 } from './dados/jovemCasos71';
import { ajudaEmCasa71, ATOS71, conjunto71, festa71, GESTOS71, JEITOS_J71, jeitoJ71, MUSICAS71, ondeEnsaia71, ondeToca71, recebe71, sabe71, saida71, SHOW71, tardes71, type Ato71, type CtxPalco71, type Festa71, type Gesto71 } from './dados/jovemTurma71';

export interface CasoJ71 { id: string; a?: string; b?: string; feito?: { op: string; t: string; texto: string } }
export type Show71 = 'otimo' | 'bom' | 'ruim' | 'plateia';
export interface Festival71 {
  t: number; sem: number; fase: 'semana' | 'formar' | 'palco' | 'fim';
  caso?: CasoJ71;
  /** Quem toca o quê, na ordem do conjunto ('eu' é você). */
  banda?: { p: string[]; mus: 'cover' | 'nossa' };
  inscrito?: boolean; pronta: number; pontos: number;
  atos: { id: string; op?: string; texto?: string }[];
  show?: Show71; diario: string[];
}
export interface Jovem71 {
  desde: number;
  turma: { id: string; jeito: string }[];
  /** A confiança de quem cria, quando não há vínculo para guardá-la (acolhimento, ninguém em casa). */
  conf: number;
  hoje?: { t: number; casos: CasoJ71[]; tarde?: string };
  fest?: Festival71; festT?: number; show?: Show71;
  amor?: { id: string; passo: number; gestos: Gesto71[] };
  briga?: [string, string];
  mentiras: Mentira71[];
  marcas: { id: MarcaJ71; t: number }[];
  /** Quem vai mudar de cidade na virada. */
  vai?: string;
  foto?: { t: number; com: string };
  fim?: number; voltou?: number;
}
export type OpJovem71 =
  | { o: 'jovem71'; acao: 'comecar' }
  | { o: 'jovem71'; acao: 'caso'; id: string; op: string }
  | { o: 'jovem71'; acao: 'tarde'; oque: 'estudar' | 'casa' | 'saida' | 'ensaiar' }
  | { o: 'jovem71'; acao: 'tarde'; oque: 'gente'; com: string }
  | { o: 'jovem71'; acao: 'tarde'; oque: 'gesto'; gesto: Gesto71 }
  | { o: 'jovem71'; acao: 'inscrever'; vai: boolean }
  | { o: 'jovem71'; acao: 'banda'; p: string[]; mus: 'cover' | 'nossa' }
  | { o: 'jovem71'; acao: 'ato'; op: string }
  | { o: 'jovem71'; acao: 'foto'; com: string };

export const SEMANAS71 = 8;
/** A festa em que esta vida sobe ao palco (se a escola ficou para trás no meio, o nome continua o do festival). */
export const festaDe71 = (v: Vida): Festa71 => festa71(contextoJ71(v)) ?? { o: 'o', curto: 'festival', nome: 'O festival', onde: 'na praça', premio: true };
const jovem = (v: Vida) => idade(v) >= 13 && idade(v) <= 17;
const naEscola = (v: Vida) => !!v.educacao.basica && !v.educacao.evadiu;

/* ------------------------------------------------------------------ quem é quem */

export const turmaJ71 = (v: Vida): { p: Pessoa; jeito: string; perto: number }[] => (v.jovem71?.turma ?? [])
  .map(x => ({ p: v.pessoas[x.id], jeito: x.jeito, perto: v.vinculos[x.id]?.proximidade ?? 0 }))
  .filter(x => !!x.p?.vivo && !!v.vinculos[x.p.id] && !v.vinculos[x.p.id].ruptura && x.p.municipioId === v.moradia.municipioId);
export function confianca71(v: Vida): number {
  const cs = cuidam71(v).map(p => v.vinculos[p.id]?.confianca ?? 50);
  return cs.length ? Math.round(cs.reduce((s, x) => s + x, 0) / cs.length) : v.jovem71?.conf ?? 55;
}
export function contextoJ71(v: Vida, a?: string, b?: string): CtxJ71 {
  const j = v.jovem71, am = j?.amor ? v.pessoas[j.amor.id] : undefined;
  return ctxJ71(v, { conf: confianca71(v), turma: turmaJ71(v).map(x => x.p), marcas: (j?.marcas ?? []).map(m => m.id), mentiras: j?.mentiras ?? [], briga: !!j?.briga, amor: am?.vivo ? am : undefined, amorPasso: j?.amor?.passo ?? 0 }, a, b);
}

function juntar(v: Vida, j: Jovem71): Pessoa[] {
  const i = idade(v), r = rngDe(v.id, 'jovem71', 'turma', v.t), aqui = new Set(turmaJ71(v).map(x => x.p.id));
  j.turma = j.turma.filter(x => aqui.has(x.id));
  const daInfancia = new Set((v.infancia70?.turma ?? []).map(x => x.id)), chegam: Pessoa[] = [];
  const serve = vinculosVivos(v).filter(x => !x.p.especie && !!x.p.nome && !x.vin.parentesco && !aqui.has(x.p.id) && Math.abs(idadePessoa(v, x.p) - i) <= 2 && idadePessoa(v, x.p) >= 12 && x.p.municipioId === v.moradia.municipioId && !x.vin.ruptura && !x.vin.convivio.includes('casa') && x.vin.proximidade >= 22)
    .sort((x, y) => (daInfancia.has(y.p.id) ? 30 : 0) + y.vin.proximidade - (daInfancia.has(x.p.id) ? 30 : 0) - x.vin.proximidade || (x.p.id < y.p.id ? -1 : 1));
  // Sempre sobra um lugar para alguém que acabou de chegar.
  for (const x of serve) if (j.turma.length + chegam.length < 3) chegam.push(x.p);
  const separada = naEscola(v) && !contextoJ71(v).mista;
  while (j.turma.length + chegam.length < 4) {
    // Escola só de moças ou só de rapazes: metade da turma vem de lá, a outra metade vem da rua.
    const deLa = separada && [...j.turma.map(x => v.pessoas[x.id]), ...chegam].filter(p => p?.genero === v.eu.genero).length >= 2;
    const onde = naEscola(v) && !deLa ? 'escola' as const : separada ? 'vizinhanca' as const : v.trabalho.atual ? 'trabalho' as const : 'vizinhanca' as const;
    const p = criarPessoa(v, r, { ...(separada && v.eu.genero !== 'nao_binario' ? { genero: deLa ? (v.eu.genero === 'feminino' ? 'masculino' as const : 'feminino' as const) : v.eu.genero } : {}), idade: Math.max(13, Math.min(18, i + r.int(-1, 1))), municipioId: v.moradia.municipioId, ocupacao: onde === 'escola' ? 'estudante' : undefined });
    const vin = vincular(v, p, { origem: onde, proximidade: r.int(28, 44), convivio: [onde], estagio: 'colega' });
    if (onde === 'vizinhanca') vin.ambiente = `vizinhanca:${v.moradia.municipioId}:${v.moradia.tInicio}`;
    chegam.push(p);
  }
  for (const p of chegam) {
    const usados = new Set(j.turma.map(x => x.jeito));
    j.turma.push({ id: p.id, jeito: JEITOS_J71.filter(x => !usados.has(x.id)).sort((x, y) => y.nota(p.temperamento) - x.nota(p.temperamento))[0].id });
    v.vinculos[p.id].tUltimoContato = v.t;
  }
  return chegam;
}

/* ------------------------------------------------------------------ as situações */

/** Quem você poderia gostar: da turma, dos dois lados possível, e nunca com um namoro em curso. */
export function gostaveis71(v: Vida): Pessoa[] {
  if (idade(v) < 14 || parceiro(v) || saindoCom(v).length || v.jovem71?.amor) return [];
  return turmaJ71(v).filter(x => podeTerRomance(v, x.p, v.vinculos[x.p.id]) && v.fatos[`recusa_romance_${x.p.id}`] === undefined).map(x => x.p);
}
const QUEM: SituacaoJ71 = {
  id: 'amor_quem', tipo: 'amor', peso: 3, quando: c => gostaveis71(c.v).length > 0, t: () => 'Você anda olhando para alguém',
  p: c => (c.escola ? !c.mista ? 'Aconteceu na calçada, na saída da escola, com a rua inteira passando no meio.' : c.ano < 1945 ? 'Aconteceu no recreio, na fila da bica.' : 'Aconteceu na aula de química, sem nenhum experimento.' : c.trabalho ? 'Aconteceu na hora do almoço, com a marmita aberta.' : 'Aconteceu na rua de sempre, num dia igual aos outros.'),
  ops: c => [...gostaveis71(c.v).map((p): OpcaoJ71 => { const d = dita71(c.v, p), perto = c.v.vinculos[p.id].proximidade; return { id: p.id, r: p.nome, ef: { feliz: 3 }, sobre: perto >= 60 ? `${d.Ele} sempre esteve ali` : perto >= 42 ? `${d.Ele} riu de uma coisa que você disse` : `${d.Ele} ainda não sabe direito o seu nome`, t: `Você escreveu "${p.nome}" na última página de um caderno e depois ${c.ano < 1970 ? 'virou o caderno de cabeça para baixo' : 'colou um adesivo por cima'}.` }; }),
    { id: 'ninguem', r: 'Ninguém, por enquanto', ef: { estr: -2 }, t: 'Você olhou em volta com calma. Ninguém. Que alívio.' }]
};
const TODAS: readonly SituacaoJ71[] = [...SITUACOES_J71, QUEM];
export const situacaoJ71 = (id: string): SituacaoJ71 | undefined => TODAS.find(s => s.id === id);

function novoCaso(v: Vida, tipos?: TipoJ71[], fora: readonly string[] = []): CasoJ71 | undefined {
  const turma = turmaJ71(v).map(x => x.p), c = contextoJ71(v), r = rngDe(v.id, 'jovem71', 'caso', v.t, v.jovem71?.fest?.sem ?? 0, fora.length, tipos?.join() ?? '');
  // Na escola separada, quem está na sala com você é do mesmo gênero: a turma da rua fica fora das cenas de aula.
  const daSala = c.escola && !c.mista ? turma.filter(p => p.genero === v.eu.genero) : turma, quais = (s: SituacaoJ71) => (s.tipo === 'escola' && v.eu.genero !== 'nao_binario' ? daSala : turma);
  const cabe = TODAS.filter(s => (!tipos || tipos.includes(s.tipo)) && !fora.includes(s.id) && (s.n ?? 0) <= quais(s).length && (!s.quem || s.quem(c).length > 0));
  const s = sortear71(v, 'jovem', cabe, c, r);
  if (!s) return undefined;
  const a = s.quem ? r.pick(s.quem(c)) : (s.n ?? 0) >= 1 || s.id === 'volta_mentira' ? r.pick(quais(s)) : undefined;
  const b = (s.n ?? 0) >= 2 ? r.pick(quais(s).filter(p => p.id !== a?.id)) : undefined;
  return { id: s.id, ...(a ? { a: a.id } : {}), ...(b ? { b: b.id } : {}) };
}
/** A situação ainda cabe (a vida pode ter mudado no meio do ano)? */
function valido(v: Vida, k: CasoJ71): { s: SituacaoJ71; c: CtxJ71 } | undefined {
  const s = situacaoJ71(k.id);
  if (!s || [k.a, k.b].some(id => id && (!v.pessoas[id]?.vivo || !v.vinculos[id]))) return undefined;
  const c = contextoJ71(v, k.a, k.b);
  return !s.quando || s.quando(c) ? { s, c } : undefined;
}
export interface Vista71 { caso: CasoJ71; t: string; p?: string; ops: OpcaoJ71[] }
export function verCaso71(v: Vida, k?: CasoJ71): Vista71 | undefined {
  if (!k) return undefined;
  if (k.feito) return { caso: k, t: k.feito.t, ops: [] };
  const x = valido(v, k);
  return x ? { caso: k, t: x.s.t(x.c), p: x.s.p(x.c), ops: x.s.ops(x.c) } : undefined;
}
export const casosDoAno71 = (v: Vida): Vista71[] => { const h = v.jovem71?.hoje; return h?.t === v.t ? h.casos.map(k => verCaso71(v, k)).filter((x): x is Vista71 => !!x) : []; };

/* ------------------------------------------------------------------ o que cada escolha faz */

const grau = (n: number) => `${n > 0 ? 'sobe' : 'cai'}${Math.abs(n) >= 9 ? ' muito' : Math.abs(n) <= 2 ? ' pouco' : ''}`;
/** O efeito em palavras: o mesmo objeto que `aplicarJ71` aplica. */
export function dizerJ71(c: CtxJ71, e: EfeitoJ71, sobre?: string): string {
  const out: string[] = [], v = c.v;
  const mais: string[] = [], menos: string[] = [];
  const laco = (n: number | undefined, nome: string) => { if (n) (n > 0 ? mais : menos).push(nome); };
  laco(e.a, c.a.n); laco(e.b, c.b.n); laco(e.turma, 'a turma'); if (c.cuida.length) laco(e.laco, c.q); else if (c.lar === 'alojamento') laco(e.laco, 'a família');
  if (e.conf && (c.cuida.length || c.lar === 'acolhimento' || c.lar === 'alojamento')) out.push(`a confiança ${c.cuida.length ? c.dq : 'da casa'} ${grau(e.conf)}`);
  if (mais.length) out.push(`você se aproxima de ${listaNatural(mais)}`.replace(/de a /g, 'da ').replace(/de o /g, 'do '));
  if (menos.length) out.push(`você se afasta de ${listaNatural(menos)}`.replace(/de a /g, 'da ').replace(/de o /g, 'do '));
  if (e.briga) out.push('a briga fica no ar');
  if (e.mentira) out.push('fica uma mentira pendente');
  if (e.limpa) out.push('a mentira acaba aqui');
  if (e.nota && c.escola) out.push(`a escola ${e.nota > 0 ? 'melhora' : 'piora'}`);
  if (e.musica) out.push('você treina música');
  if (e.ganho) out.push(e.ganho > 0 ? `entra ${moeda(v, e.ganho)}` : `sai ${moeda(v, Math.min(Math.max(0, v.financas.conta), preco70(v, -e.ganho)), true)}`);
  if (e.familia) out.push(`a família gasta ${moeda(v, e.familia)}`);
  if (e.feliz) out.push(`o ânimo ${e.feliz > 0 ? 'sobe' : 'cai'}`);
  if (e.estr) out.push(`o estresse ${e.estr > 0 ? 'sobe' : 'cai'}`);
  const t = out.join('; ');
  return [sobre, t && cap71(t)].filter(Boolean).join('. ') || 'Nada muda agora';
}
const moeda = (v: Vida, base: number, pronto = false) => dinheiro(pronto ? Math.round(base) : preco70(v, base));

function perto(v: Vida, id: string | undefined, n: number | undefined): void {
  const vin = id ? v.vinculos[id] : undefined;
  if (!vin || !n) return;
  vin.proximidade = clamp(vin.proximidade + n); vin.tUltimoContato = v.t;
  if (!vin.parentesco) vin.confianca = clamp(vin.confianca + Math.sign(n) * Math.ceil(Math.abs(n) / 3));
  if (n <= -6) vin.tensao = clamp(vin.tensao - n); else if (n > 0) vin.tensao = clamp(vin.tensao - Math.ceil(n / 2));
}
function mudaConf(v: Vida, j: Jovem71, n?: number): void {
  if (!n) return;
  const cs = cuidam71(v);
  if (cs.length) for (const p of cs) v.vinculos[p.id].confianca = clamp(v.vinculos[p.id].confianca + n);
  else j.conf = clamp(j.conf + n);
}
const marcar = (v: Vida, j: Jovem71, id?: MarcaJ71) => { if (id && !j.marcas.some(m => m.id === id)) j.marcas.push({ id, t: v.t }); };
export function aplicarJ71(v: Vida, j: Jovem71, e: EfeitoJ71, a?: string, b?: string): void {
  perto(v, a, e.a); perto(v, b, e.b);
  if (e.turma) for (const x of turmaJ71(v)) perto(v, x.p.id, e.turma);
  if (e.laco) for (const p of (lar71(v) === 'alojamento' ? pais(v) : cuidam71(v)).slice(0, 1)) perto(v, p.id, e.laco);
  mudaConf(v, j, e.conf);
  if (e.feliz) v.mente.felicidade = clamp(v.mente.felicidade + e.feliz);
  if (e.estr) v.mente.estresse = clamp(v.mente.estresse + e.estr);
  if (e.nota && v.educacao.basica) v.educacao.basica.desempenho = clamp(v.educacao.basica.desempenho + e.nota);
  if (e.musica) praticar(v, rngDe(v.id, 'jovem71', 'musica', v.t, j.fest?.sem ?? 0), 'musica', e.musica * 0.12);
  if (e.ganho) { if (e.ganho > 0) gastar70(v, 'Serviço de adolescente', -preco70(v, e.ganho)); else gastar70(v, 'Horas a menos no serviço', Math.min(Math.max(0, v.financas.conta), preco70(v, -e.ganho))); }
  if (e.familia) v.origem.reserva = Math.max(0, (v.origem.reserva ?? 0) - preco70(v, e.familia));
  if (e.limpa) j.mentiras = [];
  if (e.mentira) j.mentiras = [...j.mentiras, e.mentira].slice(-3);
  if (e.briga && a && b) j.briga = [a, b];
  if (e.paz) j.briga = undefined;
  marcar(v, j, e.marca);
}

/* ------------------------------------------------------------------ o festival */

export const festival71 = (v: Vida): Festival71 | undefined => { const f = v.jovem71?.fest; return f && f.t === v.t && f.fase !== 'fim' ? f : undefined; };
/** Que assunto cabe em cada semana (a primeira é a inscrição; a oitava, o palco). */
const DA_SEMANA: Record<number, TipoJ71[]> = { 2: ['festa'], 3: ['amor', 'rua'], 4: ['escola', 'trabalho'], 5: ['amigo'], 6: ['volta', 'casa'], 7: ['amigo', 'rua', 'casa', 'trabalho'] };
function abrirSemana(v: Vida, f: Festival71): void {
  if (f.sem >= SEMANAS71) { f.fase = 'palco'; f.caso = undefined; f.atos = []; proximoAto(v, f); return; }
  let tipos = DA_SEMANA[f.sem];
  if (f.sem === 6 && v.jovem71!.mentiras.length) tipos = ['volta'];
  f.caso = novoCaso(v, tipos) ?? novoCaso(v, ['casa', 'rua', 'amigo', 'festa']);
}
const comecarFestival = (v: Vida, j: Jovem71) => { j.festT = v.t; j.hoje = undefined; j.fest = { t: v.t, sem: 1, fase: 'semana', pronta: 12, pontos: 0, atos: [], diario: [] }; };
/** O ano do festival: 15 ou 16, sempre o mesmo para a mesma vida. */
export const anoDoFestival71 = (v: Vida): number => 15 + (rngDe(v.id, 'jovem71', 'festival').chance(0.5) ? 0 : 1);
const cabeFestival = (v: Vida, j: Jovem71) => j.festT === undefined && !!festa71(contextoJ71(v)) && !fora71(v) && idade(v) >= anoDoFestival71(v) && idade(v) <= 16 && turmaJ71(v).length >= 4;

export function palco71(v: Vida): CtxPalco71 {
  const f = v.jovem71!.fest!, c = contextoJ71(v), banda = f.banda?.p ?? [], falta = banda.map(id => v.pessoas[id]).find(p => p && (v.vinculos[p.id]?.proximidade ?? 0) < 32);
  const toca = banda.filter(id => id !== 'eu').map(id => v.pessoas[id]).filter((p): p is Pessoa => !!p?.vivo);
  return { ...c, a: toca[0] ? dita71(v, toca[Math.min(1, toca.length - 1)]) : c.a, naBanda: banda, pronta: f.pronta, falta: falta ? dita71(v, falta) : undefined, hora: horaDe71(c)[0].h, toco: banda.includes('eu'), briga: !!v.jovem71!.briga && v.jovem71!.briga.every(id => banda.includes(id)) };
}
function proximoAto(v: Vida, f: Festival71): void {
  if (!f.banda) return;
  const k = f.atos.length, r = rngDe(v.id, 'jovem71', 'ato', v.t, k), c = palco71(v);
  const cabe = ATOS71.filter(a => a.ato === k && (!a.quando || a.quando(c)));
  const a = r.weighted(cabe, x => x.peso ?? 1) ?? cabe[0];
  if (a) f.atos.push({ id: a.id });
}
export const ato71 = (v: Vida): { a: Ato71; c: CtxPalco71 } | undefined => { const f = festival71(v), k = f?.atos[f.atos.length - 1]; const a = f?.fase === 'palco' && k && !k.op ? ATOS71.find(x => x.id === k.id) : undefined; return a ? { a, c: palco71(v) } : undefined; };
const media = (v: Vida, f: Festival71) => { const j = v.jovem71!, inst = conjunto71(anoDe(f.t), paisDaVida(v)).i; return f.banda ? f.banda.p.reduce((s, id, k) => s + sabe71(v, id, inst[k].id, j.turma.find(x => x.id === id)?.jeito), 0) / f.banda.p.length : 0; };
/** O que falta para um ensaio, ou por que não dá. */
export function ensaio71(v: Vida): { ganho: number; meio: boolean; falta?: Pessoa; briga: boolean; veredito: Veredito } {
  const j = v.jovem71!, f = j.fest!, p = palco71(v), h = p.hora, falta = p.falta?.p, meio = p.toco && h !== undefined && h > 0 && h <= 20;
  const ganho = Math.max(4, (8 + media(v, f) / 9 - (p.briga ? 7 : 0) - (falta ? 6 : 0)) * (meio ? 0.6 : 1));
  return { ganho, meio, falta, briga: p.briga, veredito: p.toco && h === 0 ? bloqueio('incompativel', 'Você está sem sair.') : PERMITIDO };
}
function fecharFestival(v: Vida, j: Jovem71, f: Festival71): void {
  const c = contextoJ71(v), r = rngDe(v.id, 'jovem71', 'show', f.t);
  if (!f.banda) f.show = 'plateia';
  else { const nota = f.pronta + f.pontos + (media(v, f) - 45) * 0.35 - (MUSICAS71[f.banda.mus].pede - 44) * 0.5 + (f.banda.mus === 'nossa' && f.pronta >= 60 ? 14 : 0) + r.int(-4, 4); f.show = nota >= 78 ? 'otimo' : nota >= 48 ? 'bom' : 'ruim'; }
  j.show = f.show; f.fase = 'fim';
  const cj = conjunto71(anoDe(f.t), paisDaVida(v)), fe = festaDe71(v), outros = (f.banda?.p ?? []).filter(id => id !== 'eu' && v.pessoas[id]?.vivo);
  const texto = f.show === 'plateia' ? `Viu ${fe.nome.charAt(0).toLowerCase()}${fe.nome.slice(1)} da plateia, com a turma. Alguém tocou mal, e vocês aplaudiram de pé.` : `Tocou n${fe.o} ${fe.curto} com ${listaNatural(outros.map(id => v.pessoas[id].nome))}, ${ondeToca71(c)}. ${SHOW71[f.show](c)}`.replace(/^Tocou/, f.banda!.p.includes('eu') ? 'Tocou' : 'Pôs a banda no palco');
  const d = { otimo: 8, bom: 5, ruim: 3, plateia: 2 }[f.show];
  v.mente.felicidade = clamp(v.mente.felicidade + d);
  for (const id of outros) { perto(v, id, d); lembrarCom(v, id, `Fizeram ${cj.nome} d${fe.o} ${fe.curto}.`, 'amizade', f.show === 'ruim' ? 2 : 3); }
  if (f.banda?.p.includes('eu')) praticar(v, r, 'musica', 0.8);
  escrever(v, { texto, relevancia: 'biografia', tema: 'amizade', tom: 'bom', pessoas: outros });
  f.diario = [texto]; f.caso = undefined;
}

/* ------------------------------------------------------------------ as ações */

const JA = bloqueio('incompativel', 'Isso já foi resolvido.');
function dispGesto(v: Vida, g: Gesto71): Veredito {
  const am = v.jovem71!.amor;
  if (!am || !v.pessoas[am.id]?.vivo) return bloqueio('requisito', 'Você não anda olhando para ninguém.');
  if (parceiro(v) || saindoCom(v).length) return bloqueio('incompativel', 'Vocês já estão juntos. O resto é com vocês.');
  if (v.pessoas[am.id].municipioId !== v.moradia.municipioId) return bloqueio('incompativel', `${v.pessoas[am.id].nome} mora em outra cidade.`);
  return am.gestos.includes(g) ? bloqueio('incompativel', 'Isso você já fez.') : PERMITIDO;
}
export function dispJovem71(v: Vida, op: OpJovem71): Veredito {
  const j = v.jovem71;
  if (!jovem(v)) return bloqueio('impossivel', idade(v) < 13 ? 'A partir dos 13 anos.' : 'Isso ficou na adolescência.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Agora, não.');
  if (fora71(v)) return bloqueio('incompativel', 'Você está fora: a turma espera a sua volta.');
  if (op.acao === 'comecar') return j && turmaJ71(v).length >= 3 ? bloqueio('incompativel', 'A turma já está junta.') : PERMITIDO;
  if (!j || j.fim !== undefined) return bloqueio('requisito', 'Procure a turma primeiro.');
  const f = festival71(v);
  switch (op.acao) {
    case 'caso': {
      const k = f ? (f.caso?.id === op.id ? f.caso : undefined) : j.hoje?.t === v.t ? j.hoje.casos.find(x => x.id === op.id) : undefined;
      if (!k) return bloqueio('impossivel', 'Isso já passou.');
      if (k.feito) return JA;
      const o = verCaso71(v, k)?.ops.find(x => x.id === op.op);
      return !o ? bloqueio('impossivel', 'Isso já passou.') : o.nao ? bloqueio('incompativel', o.nao) : PERMITIDO;
    }
    case 'inscrever': return f && f.sem === 1 && f.fase === 'semana' && f.inscrito === undefined ? PERMITIDO : bloqueio('impossivel', 'A inscrição já fechou.');
    case 'banda': {
      if (f?.fase !== 'formar') return bloqueio('impossivel', 'A inscrição já fechou.');
      const pode = new Set(['eu', ...turmaJ71(v).map(x => x.p.id)]);
      return op.p.length === 4 && new Set(op.p).size === 4 && op.p.every(x => pode.has(x)) && !!MUSICAS71[op.mus] ? PERMITIDO : bloqueio('incompativel', 'Falta gente em algum lugar.');
    }
    case 'ato': { if (f?.fase !== 'palco') return bloqueio('impossivel', 'Ainda não é a hora.'); if (!f.banda) return op.op === 'ver' ? PERMITIDO : bloqueio('impossivel', 'Você está na plateia.'); const a = ato71(v); return a?.a.ops(a.c).some(o => o.id === op.op) ? PERMITIDO : bloqueio('impossivel', 'Isso já passou.'); }
    case 'foto': return idade(v) !== 17 ? bloqueio('impossivel', 'No último ano.') : j.foto ? JA : op.com === 'ninguem' || turmaJ71(v).some(x => x.p.id === op.com) || cuidam71(v).some(p => p.id === op.com) ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa não está aqui.');
    default: {
      if (f) {
        if (f.fase !== 'semana' || (f.sem === 1 && f.inscrito === undefined)) return bloqueio('incompativel', 'Primeiro, a inscrição.');
        if (f.caso && !f.caso.feito && verCaso71(v, f.caso)) return bloqueio('incompativel', 'Primeiro, o que está esperando resposta.');
      } else if (j.hoje?.t === v.t && j.hoje.tarde) return bloqueio('incompativel', 'A tarde deste ano já foi.');
      const h = horaDe71(contextoJ71(v))[0].h;
      if (op.oque === 'gente') return turmaJ71(v).some(x => x.p.id === op.com) ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa não está aqui.');
      if (op.oque === 'gesto') return dispGesto(v, op.gesto);
      if (op.oque === 'estudar') return naEscola(v) ? PERMITIDO : bloqueio('requisito', 'Você não está na escola.');
      if (op.oque === 'saida') return h === 0 ? bloqueio('incompativel', 'Você está sem sair.') : turmaJ71(v).length ? PERMITIDO : bloqueio('requisito', 'A turma não está por perto.');
      if (op.oque === 'ensaiar') return f?.banda ? ensaio71(v).veredito : bloqueio('requisito', 'Não há banda.');
      return PERMITIDO;
    }
  }
}

function gesto(v: Vida, j: Jovem71, g: Gesto71): string {
  const am = j.amor!, p = v.pessoas[am.id], d = dita71(v, p), vin = v.vinculos[p.id], [pts, texto] = recebe71(j.turma.find(x => x.id === p.id)?.jeito ?? '', g, d, contextoJ71(v)), longe = vin.proximidade < 38;
  am.gestos.push(g);
  perto(v, p.id, pts ? 6 + pts * 3 : -4);
  if (!longe) am.passo += pts;
  const t = longe && pts ? `${p.nome} agradeceu com educação. Vocês mal se conhecem, e deu para sentir.` : texto;
  if (am.passo >= 3 || am.gestos.length >= 3) {
    const quer = am.passo >= 3 && podeTerRomance(v, p, vin) && interesseInicial(v, p) + (vin.proximidade - 45) * 0.5 >= 38;
    if (quer) {
      if (!v.eu.atracao) v.eu.atracao = flex(p.genero, 'homens', 'mulheres', 'ambos') as 'homens' | 'mulheres' | 'ambos';
      mudarEstagio(v, vin, 'saindo');
      lembrarCom(v, p.id, 'De mãos dadas pela primeira vez.', 'romance', 3);
      escrever(v, { texto: `O primeiro amor foi ${p.nome}. Andaram de mãos dadas até a esquina, e a esquina ficou perto demais.`, relevancia: 'biografia', tema: 'amor', tom: 'bom', pessoas: [p.id] });
      j.amor = undefined;
      return `${t} Na volta, vocês deram a mão até a esquina.`;
    }
    v.fatos[`recusa_romance_${p.id}`] = v.t; j.amor = undefined;
    v.mente.felicidade = clamp(v.mente.felicidade - 5);
    lembrarCom(v, p.id, 'Preferiu a amizade, e disse isso com cuidado.', 'amizade', 2);
    return `${t} Depois ${p.nome} disse, com cuidado, que gosta de você como amig${flex(v.eu.tratamento ?? v.eu.genero, 'o', 'a', 'e')}. Doeu do tamanho certo.`;
  }
  return t;
}

export function fazerJovem71(v: Vida, op: OpJovem71): string {
  if (op.acao === 'comecar') {
    const primeira = !v.jovem71, j = (v.jovem71 ??= { desde: v.t, turma: [], conf: 55, mentiras: [], marcas: [] });
    const novos = juntar(v, j);
    if (primeira) escrever(v, { texto: `A turma da adolescência: ${listaNatural(turmaJ71(v).map(x => x.p.nome))}.`, relevancia: 'biografia', tema: 'amizade', tom: 'bom', pessoas: turmaJ71(v).map(x => x.p.id) });
    abrirAno(v, j);
    return `${listaNatural(novos.map(p => p.nome))}. ${novos.length > 1 ? `Ninguém escolheu ninguém. Foi ${naEscola(v) ? (anoDe(v.t) < 1950 ? 'o banco' : 'a mesa') : 'a esquina'} que sobrou.` : 'Sentou perto e ficou.'}`;
  }
  const j = v.jovem71!, f = festival71(v);
  const anota = (t: string) => { if (f) f.diario = [t, ...f.diario].slice(0, 8); return t; };
  switch (op.acao) {
    case 'caso': {
      const k = f ? f.caso! : j.hoje!.casos.find(x => x.id === op.id)!, x = verCaso71(v, k)!, o = x.ops.find(y => y.id === op.op)!;
      if (k.id === 'amor_quem') { if (op.op !== 'ninguem') j.amor = { id: op.op, passo: 0, gestos: [] }; }
      aplicarJ71(v, j, o.ef, k.a, k.b);
      if (k.id === 'amigo_muda') j.vai = k.a;
      k.feito = { op: o.id, t: x.t, texto: o.t };
      if (k.a && Math.abs(o.ef.a ?? 0) >= 9 && v.vinculos[k.a]) lembrarCom(v, k.a, o.t.length > 150 ? `${o.t.slice(0, 149).replace(/\s+\S*$/, '')}…` : o.t, (o.ef.a ?? 0) > 0 ? 'amizade' : 'conflito', 2);
      return anota(o.t);
    }
    case 'inscrever': {
      f!.inscrito = op.vai;
      if (op.vai) { f!.fase = 'formar'; return `Vai ser ${ondeEnsaia71(contextoJ71(v))}. Falta decidir quem toca o quê.`; }
      const t = turmaJ71(v)[0]; perto(v, t.p.id, -8);
      return anota(`${t.p.nome} riscou o seu nome com força. O papel rasgou um pouco.`);
    }
    case 'banda': {
      const fora = ['eu', ...turmaJ71(v).map(x => x.p.id)].find(id => !op.p.includes(id));
      f!.banda = { p: [...op.p], mus: op.mus }; f!.fase = 'semana';
      for (const id of op.p) if (id !== 'eu') perto(v, id, 4);
      if (fora && fora !== 'eu') perto(v, fora, -11);
      return anota(fora === 'eu' || !fora ? `Inscrição entregue. Você ficou com ${anoDe(v.t) < 1950 ? 'as cadeiras' : 'o som'}, o cartaz e as brigas, que é o trabalho mais difícil.` : `Inscrição entregue. ${v.pessoas[fora].nome} disse que tudo bem, com uma voz que não era de tudo bem.`);
    }
    case 'ato': {
      if (!f!.banda) { fecharFestival(v, j, f!); return f!.diario[0]; }
      const { a, c } = ato71(v)!, o = a.ops(c).find(x => x.id === op.op)!, k = f!.atos[f!.atos.length - 1];
      k.op = o.id; k.texto = o.t; f!.pontos += o.pts;
      if (o.ef) aplicarJ71(v, j, o.ef);
      if (f!.atos.length >= 3) fecharFestival(v, j, f!); else proximoAto(v, f!);
      return o.t;
    }
    case 'foto': {
      j.foto = { t: v.t, com: op.com };
      const p = v.pessoas[op.com], cria = cuidam71(v).some(x => x.id === op.com), esc = naEscola(v) || v.fatos['concluiu_medio'] !== undefined;
      const texto = !p ? (esc ? 'Na foto da formatura, você está sem ninguém do lado, com o canudo de papelão vazio e um sorriso inteiro.' : anoDe(v.t) < 1955 ? 'Na última noite da turma, o fotógrafo da praça juntou todo mundo. Você saiu na ponta, meio fora do papel.' : 'Na última noite da turma, você tirou a foto dos outros. Dá para ver o seu dedo no canto.')
        : cria ? `Na foto ${esc ? 'da formatura' : 'dos dezessete'}, ${chama71(v, p)} segura o seu braço com as duas mãos, como quem segura uma coisa que vai embora.`
          : `Na foto ${esc ? 'da formatura' : 'da última noite da turma'}, você e ${p.nome} saíram de olhos fechados. Ficou sendo a oficial.`;
      if (p) { perto(v, p.id, 8); lembrarCom(v, p.id, esc ? 'Na foto da formatura, um do lado do outro.' : 'Na foto dos dezessete anos.', 'antigo', 3); }
      v.mente.felicidade = clamp(v.mente.felicidade + 4);
      escrever(v, { texto, relevancia: 'biografia', tema: esc ? 'escola' : 'amizade', tom: 'bom', pessoas: p ? [p.id] : [] });
      return texto;
    }
    default: {
      const t = tarde(v, j, op);
      if (f) { anota(t); f.sem++; abrirSemana(v, f); } else { (j.hoje ??= { t: v.t, casos: [] }).t = v.t; j.hoje.tarde = t; }
      return t;
    }
  }
}
function tarde(v: Vida, j: Jovem71, op: Extract<OpJovem71, { acao: 'tarde' }>): string {
  const c = contextoJ71(v), f = festival71(v), r = rngDe(v.id, 'jovem71', 'tarde', v.t, f?.sem ?? 0);
  switch (op.oque) {
    case 'gente': { const x = turmaJ71(v).find(y => y.p.id === op.com)!; aplicarJ71(v, j, { a: 10, feliz: 2 }, op.com); return r.pick(tardes71(x.jeito, dita71(v, x.p), c.ano)); }
    case 'gesto': return gesto(v, j, op.gesto);
    case 'estudar': aplicarJ71(v, j, { nota: 5, estr: 1 }); return r.pick([`Você estudou ${c.casa.quartos >= 2 ? 'com a porta fechada' : 'na mesa da cozinha, entre duas panelas'}. Entendeu a parte que tinha pulado em março.`, 'Você fez os exercícios do fim do capítulo, os difíceis. Errou três e descobriu por quê.', c.menores[0] ? `Você explicou a matéria para ${c.menores[0].p.nome}, que não entendeu nada. Você, sim.` : 'Você leu em voz alta, andando. No terceiro parágrafo, fez sentido.']);
    case 'casa': { const x = ajudaEmCasa71(c)!; aplicarJ71(v, j, x.ef, c.outro?.id); return x.t; }
    case 'saida': { aplicarJ71(v, j, { turma: 4, feliz: 3, ...(c.cuida.length ? { conf: -1 } : {}) }); return saida71(c).t; }
    default: {
      const e = ensaio71(v), f2 = j.fest!;
      const antes = f2.pronta; f2.pronta = clamp(Math.round(f2.pronta + e.ganho));
      aplicarJ71(v, j, { conf: c.cuida.length ? -2 : 0 });
      for (const id of f2.banda!.p) if (id !== 'eu') perto(v, id, 2);
      if (f2.banda!.p.includes('eu')) praticar(v, r, 'musica', 0.3);
      return e.meio ? 'Você saiu no meio para chegar na hora. Da calçada, ainda ouvia os outros tentando sem você.' : e.falta ? `${e.falta.nome} não apareceu. Vocês ensaiaram em volta do buraco.` : e.briga ? `${v.pessoas[j.briga![0]].nome} tocou de costas para ${v.pessoas[j.briga![1]].nome}. O volume subiu por causa disso.` : antes < 32 ? 'Terminaram juntos pela primeira vez. Por acaso, mas juntos.' : antes < 56 ? `O refrão encaixou. ${c.casa.bichos[0] ? `${c.casa.bichos[0].nome} parou de reclamar.` : 'O cachorro do vizinho parou de latir.'}` : 'Tocaram inteira, sem parar, e ninguém falou nada por um tempo.';
    }
  }
}
registrarExtra38(['jovem71'], dispJovem71 as never, fazerJovem71 as never);

/* ------------------------------------------------------------------ o ano */

function abrirAno(v: Vida, j: Jovem71): void {
  if (cabeFestival(v, j)) { comecarFestival(v, j); return; }
  if (j.hoje?.t === v.t || festival71(v)) return;
  const casos: CasoJ71[] = [];
  for (let k = 0; k < 2; k++) { const x = novoCaso(v, undefined, casos.map(y => y.id)); if (x) casos.push(x); }
  // Duas situações do mesmo tipo no mesmo ano cansam: a segunda dá lugar a outra, quando há.
  j.hoje = { t: v.t, casos };
}
export function anoDoJovem71(v: Vida): void {
  if (v.morte) return;
  const i = idade(v);
  let j = v.jovem71;
  if (!j) {
    // Quem teve a turma da rua continua sem precisar procurar.
    if (!jovem(v) || !v.infancia70?.turma.length || v.justica?.prisao) return;
    j = v.jovem71 = { desde: v.t, turma: [], conf: 55, mentiras: [], marcas: [] };
    juntar(v, j); abrirAno(v, j); return;
  }
  if (j.fim !== undefined) { volta(v, j); return; }
  // O que ficou por jogar: o festival acontece sem você escolher; o resto passou, sem mentira e sem marca.
  if (j.fest && j.fest.fase !== 'fim' && j.fest.t < v.t) fecharFestival(v, j, j.fest);
  if (j.vai && v.pessoas[j.vai]?.vivo) {
    const p = v.pessoas[j.vai], m = municipio(p.municipioId), r = rngDe(v.id, 'jovem71', 'vai', p.id), op = cidadesDoPais(m.pais).filter(x => x.id !== m.id);
    if (op.length) { p.municipioId = r.pick(op).id; v.vinculos[p.id].convivio = []; escrever(v, { texto: `${p.nome} se mudou para ${municipio(p.municipioId).nome}. A turma ficou com um lugar vago.`, relevancia: 'cotidiano', tema: 'amizade', tom: 'ruim', pessoas: [p.id] }); }
  }
  j.vai = undefined;
  if (j.fest?.fase === 'fim') j.fest = undefined;
  if (j.amor) { const p = v.pessoas[j.amor.id]; if (!p?.vivo || !v.vinculos[p.id] || p.municipioId !== v.moradia.municipioId || p.parceiroId || parceiro(v)) j.amor = undefined; }
  if (j.briga && rngDe(v.id, 'jovem71', 'paz', v.t).chance(0.5)) j.briga = undefined;
  j.hoje = undefined;
  if (i > 17) { fim(v, j); return; }
  if (v.justica?.prisao || fora71(v)) return;
  if (turmaJ71(v).length < 3) { const antes = j.turma.length, novos = juntar(v, j); if (antes && novos.length >= 3) escrever(v, { texto: `Outra cidade, outra mesa: agora a turma é ${listaNatural(turmaJ71(v).map(x => x.p.nome))}.`, relevancia: 'cotidiano', tema: 'amizade', tom: 'neutro' }); }
  abrirAno(v, j);
}
function fim(v: Vida, j: Jovem71): void {
  j.fim = v.t; j.fest = undefined; j.amor = undefined; j.briga = undefined; j.mentiras = [];
  const ficam = j.turma.map(x => ({ p: v.pessoas[x.id], vin: v.vinculos[x.id] })).filter(x => x.p?.vivo && x.vin && !x.vin.ruptura && x.vin.proximidade >= 58).sort((a, b) => b.vin.proximidade - a.vin.proximidade).slice(0, 3);
  for (const x of ficam) if (!x.vin.parentesco && !x.vin.romance) { x.vin.estagio = x.vin.proximidade >= 76 ? 'amigo_proximo' : 'amigo'; lembrarCom(v, x.p.id, 'Ficou, quando a turma se espalhou.', 'amizade', 3); }
  if (j.turma.length) escrever(v, { texto: ficam.length ? `A turma se espalhou. ${listaNatural(ficam.map(x => x.p.nome))} ${ficam.length > 1 ? 'ficaram' : 'ficou'}.` : 'A turma se espalhou, e ninguém marcou de se ver. Cada um achou que o outro ia marcar.', relevancia: 'biografia', tema: 'amizade', tom: ficam.length ? 'bom' : 'neutro', pessoas: ficam.map(x => x.p.id) });
}
/** Uma vez na vida adulta, alguém da turma volta com a história que vocês viveram (e não outra). */
function volta(v: Vida, j: Jovem71): void {
  const i = idade(v), r = rngDe(v.id, 'jovem71', 'volta', v.t);
  if (j.voltou !== undefined || i < 27 || !r.chance(0.1)) return;
  const quem = j.turma.map(x => v.pessoas[x.id]).filter((p): p is Pessoa => !!p?.vivo && !!v.vinculos[p.id] && !v.vinculos[p.id].ruptura);
  const p = quem.find(x => x.id === j.foto?.com) ?? (quem.length ? r.pick(quem) : undefined);
  if (!p) return;
  const anos = Math.floor((v.t - j.desde) / 12), t = j.foto?.com === p.id ? `${p.nome} mandou a foto dos dezessete anos, vocês dois de olhos fechados. Atrás, a lápis: "ainda não abri".`
    : j.show && j.show !== 'plateia' ? `${p.nome} contou a noite em que vocês tocaram para um grupo de desconhecidos. ${j.show === 'ruim' ? 'Na versão de hoje, o palco pegou fogo.' : 'Na versão de hoje, vocês ganharam.'}`
      : `${p.nome} encontrou você por acaso e começou a conversa pelo meio, como se ela tivesse parado ontem.`;
  j.voltou = v.t; perto(v, p.id, 9); v.mente.felicidade = clamp(v.mente.felicidade + 4);
  lembrarCom(v, p.id, 'Relembraram a turma dos dezessete.', 'antigo', 2);
  escrever(v, { texto: `${t} Fazia ${anos} anos.`, relevancia: 'biografia', tema: 'amizade', tom: 'bom', pessoas: [p.id] });
}
registrarGanchoDoAno39(v => anoDoJovem71(v));
// O modo rápido só para no festival em que você se inscreveu: as situações comuns passam sozinhas.
ESPERAS58.push(v => { const f = festival71(v); return f?.inscrito && jovem(v) && !fora71(v) ? { id: `jovem71_${f.t}`, titulo: f.fase === 'palco' ? `É o dia d${festaDe71(v).o} ${festaDe71(v).curto}` : `Faltam ${SEMANAS71 - f.sem} semanas para ${festaDe71(v).o} ${festaDe71(v).curto}`, onde: 'Semana › Hobbies › A turma' } : undefined; });

export { ajudaEmCasa71, conjunto71, GESTOS71, habilidade, horaDe71, jeitoJ71, lar71, MARCAS_J71, MUSICAS71, ondeEnsaia71, ondeToca71, podeTentar, sabe71, saida71, SHOW71 };
export type { Gesto71, OpcaoJ71 };
