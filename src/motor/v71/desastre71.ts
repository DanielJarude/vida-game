/**
 * VIDA 71 · O DESASTRE DE PERTO: a hora, os dias, a noite fora de casa, a volta e o que fica. A casa, quem mora nela e o
 * que a pessoa tem decidem que jogo é (`desastre/ctx71`). Ninguém morre. Uma travessia completa a cada vinte anos; as
 * outras são curtas. Sem jogar, resolve-se sozinha antes do ano virar, sem levar nada querido.
 */
import type { Imovel, Pessoa, Vida } from '../tipos';
import type { Perigo } from '../dados14/mundo/catalogo';
import { rngDe } from '../rng';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { escrever, idade, idadePessoa, lembrarCom } from '../nucleo';
import { criarPessoa, vincular } from '../pessoas';
import { dinheiro as fmt, flex, listaNatural } from '../texto';
import { municipio } from '../dados/lugares';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { GASTOS_DO_MES, parcelaPrice } from '../sistemas/dinheiro';
import { alugar, custoDeEntrada, opcoesDeAluguel } from '../sistemas/moradia';
import { naEstrada70 } from '../sistemas/estrada70';
import { seusPets } from '../sistemas/pets';
import { DESASTRE71, houveDesastre71 } from '../sistemas/perigos71';
import { dizer70, gastar70, humor70, laco70, podePagar70, preco70, redondo70, type Efeito70 } from '../v70/efeitos70';
import { sortear71 } from './retrato71';
import { CENAS71, type Cena71, type Med71, type OpCena71 } from './dados/cenas71';
import { DESASTRES_REAIS71, type DesastreReal71 } from './dados/desastresReais71';
import { casa71, ctx71, eu71, forma71, itens71, NOME_DO_PERIGO71, perigosDaCasa71, quem71, Quem71, type Ctx71 } from './desastre/ctx71';
import { acoesDaHora71, avisoDaHora71, danoDaCasa71, FIM_DA_HORA71, marcosDoRelogio71, replica71, SAIDA_TEXTO71 } from './desastre/hora71';
import { acoesDoDia71, faltou71, gastoDoDia71, NOME_DO_TURNO71, pessoaDosDias71, reservasIniciais71, RESERVAS71, jogoDosDias71, TURNOS71 } from './desastre/dias71';
import type { Desastre71, Preparo71, Saida71, Travessia71 } from './desastre/tipos71';

export type { Desastre71 } from './desastre/tipos71';
export type OpDesastre71 = { o: 'desastre71'; acao: string };
/** Anos entre duas travessias completas. */
export const ESPACO71 = 20;

const estado = (v: Vida): Desastre71 => (v.desastre71 ??= { desde: v.t, passados: [] });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const imovel71 = (v: Vida): Imovel | undefined => v.financas.bens.find((b): b is Imovel => b.tipo === 'imovel' && b.id === v.moradia.imovelId);
const dizer = (x: Travessia71, s: string) => { if (s) { x.diario.push(s); if (x.diario.length > 24) x.diario.splice(0, x.diario.length - 24); } };
const pode71 = (v: Vida, n: number): boolean => podeTentar(podePagar70(v, n));
const limite = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

/* ------------------------------------------------------------------ abrir */

const podeViver = (v: Vida): boolean => !v.morte && idade(v) >= 5 && !v.justica?.prisao && !naEstrada70(v);
/** O desastre de verdade desta cidade neste ano. */
function real71(v: Vida, perigo?: Perigo): DesastreReal71 | undefined {
  const m = municipio(v.moradia.municipioId), ano = anoDe(v.t);
  return DESASTRES_REAIS71.find(d => d.ano === ano && d.pais === m.pais && (!perigo || d.perigo === perigo) && d.onde.some(o => o === m.uf || o === m.nome));
}
function abrir(v: Vida, perigo: Perigo, de: { regiao?: boolean; real?: string }): boolean {
  if (!podeViver(v) || v.desastre71?.atual) return false;
  if (!de.real && !perigosDaCasa71(v).includes(perigo)) return false;
  const e = estado(v), completa = !e.passados.some(p => !p.curta && v.t - p.t < ESPACO71 * 12), c0 = ctx71(v), forma = forma71(c0, perigo);
  const x: Travessia71 = {
    t: v.t, perigo, forma, casa: casa71(v), ...(de.real ? { real: de.real } : {}), ...(completa ? {} : { curta: true as const }), ...(c0.crianca ? { crianca: true as const } : {}),
    fase: ['agua', 'tremor', 'vento', 'fogo'].includes(forma) ? 'hora' : 'dias', rel: 0, turno: 0, feitosNoTurno: 0, feito: [], levou: [], alto: [], prontos: [], med: {}, cenas: [], dano: 0, feitoNaVolta: [], diario: []
  };
  e.atual = x;
  const r = rngDe(v.id, 'desastre71', v.t, 'viz');
  // O vizinho desta história é gente inteira, mas só entra na vida se vocês se aproximarem.
  if (!c0.crianca && !c0.sitio) {
    x.vizTipo = r.int(0, 2);
    const p = criarPessoa(v, r, { idade: x.vizTipo === 0 ? r.int(70, 81) : x.vizTipo === 1 ? r.int(27, 41) : r.int(24, 55), ...(x.vizTipo === 1 ? { genero: 'feminino' as const } : {}), municipioId: v.moradia.municipioId });
    delete v.pessoas[p.id];
    x.viz = p; x.vizAjuda = 0;
  }
  x.med = reservasIniciais71(ctx71(v));
  if (x.curta) { sortearCena(v, 'curta'); if (!x.cena) entrarNaVolta(v); }
  else sortearCena(v, x.fase === 'hora' ? 'inicio' : 'dias');
  return true;
}
DESASTRE71.abrir = (v, perigo, de) => abrir(v, perigo, { ...de, real: de.real ?? real71(v, perigo)?.id });
/** A chuva de rua que o conteúdo antigo sorteia: só vira travessia onde cabe e longe de outra. */
DESASTRE71.podeNaRua = v => podeViver(v) && perigosDaCasa71(v).includes('enchente') && !houveDesastre71(v, 12);

/* ------------------------------------------------------------------ as cenas */

function sortearCena(v: Vida, quando: 'inicio' | 'hora' | 'dias' | 'fora' | 'curta'): void {
  const x = v.desastre71!.atual!, c = ctx71(v);
  const pool = CENAS71.filter(k => k.em.includes(x.forma) && !x.cenas.includes(k.id) && (quando === 'curta' ? k.curta : k.fase === quando));
  const k = sortear71<Ctx71, Cena71>(v, 'desastre', pool, c, rngDe(v.id, 'desastre71', x.t, 'cena', quando, x.cenas.length));
  x.cena = k?.id;
  if (k) x.cenas.push(k.id);
}
export interface OpcaoCena71 { rotulo: string; efeito: string; nao?: string }
export interface CenaNaTela71 { id: string; titulo: string; texto: string; gente: Pessoa[]; opcoes: OpcaoCena71[] }
const noTempo = (x: Travessia71, min: number): number => (x.forma === 'vento' ? Math.max(0.5, Math.round(min / 7.5) / 2) : min);
const duracao = (x: Travessia71, n: number): string => (x.forma === 'vento' ? (n === 0.5 ? 'meia hora' : `${String(n).replace('.', ',')} ${n < 2 ? 'hora' : 'horas'}`) : n === 1 ? '1 minuto' : `${n} minutos`);
export const tempo71 = duracao;
const cenaDe = (c: Ctx71): Cena71 | undefined => { const k = c.x?.cena ? CENAS71.find(q => q.id === c.x!.cena) : undefined; return k && (!k.quando || k.quando(c)) ? k : undefined; };
const semBolso = (c: Ctx71, e: Efeito70 = {}): Efeito70 => (c.R.idade < 18 && e.custo ? { ...e, custo: 0 } : e);
/** O que muda nas reservas, em palavras. */
function reservas(c: Ctx71, med: Med71 = {}): string {
  const l = RESERVAS71[jogoDosDias71(c.x!.forma)].filter(k => med[k.id]).map((k, n) => `${n ? k.nome.charAt(0).toLowerCase() + k.nome.slice(1) : k.nome} ${med[k.id]! > 0 ? '+' : '−'}${Math.abs(med[k.id]!)}`);
  return l.length ? `${l.join('; ')}.` : '';
}
function efeitoDaCena(c: Ctx71, k: Cena71, o: OpCena71): string {
  const e = semBolso(c, o.e), a = k.a?.(c), b = k.b?.(c), x = c.x!;
  const diz = dizer70({ ...e, ...(a ? {} : { a: 0 }), ...(b ? {} : { b: 0 }) }, { a: a && quem71(c.v, a), b: b && quem71(c.v, b), laco: 'o laço com' }, preco70(c.v, e.custo ?? 0));
  return [`${o.sobre}.`.replace(/([?!])\.$/, '$1'), diz === 'Nada muda agora.' ? '' : diz, x.fase === 'dias' && !x.curta ? reservas(c, o.med) : '', o.min && x.fase === 'hora' && !x.curta ? `Leva ${duracao(x, noTempo(x, o.min))}.` : ''].filter(Boolean).join(' ');
}
export function cena71(v: Vida): CenaNaTela71 | undefined {
  const c = ctx71(v), k = c.x ? cenaDe(c) : undefined;
  if (!k) return undefined;
  return { id: `${c.x!.t}:${k.id}`, titulo: k.titulo(c), texto: k.texto(c), gente: [k.a?.(c), k.b?.(c)].filter((p): p is Pessoa => !!p), opcoes: k.ops(c).map(o => { const custo = semBolso(c, o.e).custo ?? 0, ver = podePagar70(v, custo > 0 ? preco70(v, custo) : 0); return { rotulo: o.rotulo, efeito: efeitoDaCena(c, k, o), nao: o.nao ?? (podeTentar(ver) ? undefined : 'O dinheiro não chega') }; }) };
}
function aplicar(v: Vida, e: Efeito70, rotulo: string, a?: Pessoa, b?: Pessoa): void {
  const custo = preco70(v, e.custo ?? 0) * Math.sign(e.custo ?? 0);
  if (custo) gastar70(v, rotulo, custo);
  humor70(v, e); laco70(v, a?.id, e.a); laco70(v, b?.id, e.b);
}
function somarReservas(x: Travessia71, m: Med71 = {}): void { for (const k of Object.keys(m)) if (x.med[k] !== undefined) x.med[k] = limite(x.med[k] + (m[k] ?? 0)); }

function responder(v: Vida, n: number): string {
  const c = ctx71(v), x = c.x!, k = cenaDe(c)!, o = k.ops(c)[n], a = k.a?.(c), e = semBolso(c, o.e);
  aplicar(v, e, 'O desastre em casa', a, k.b?.(c));
  if (a && (e.a ?? 0) >= 6) lembrarCom(v, a.id, `${cap(NOME_DO_PERIGO71(x.perigo, c.pais))} de ${c.ano}: ${o.conto}`);
  if (o.pronto && !x.prontos.includes(o.pronto)) x.prontos.push(o.pronto);
  if (o.salva) { const alto = o.salva.startsWith('+'), id = alto ? o.salva.slice(1) : o.salva; (alto ? x.alto : x.levou).push(id); }
  if (o.viz && x.viz) x.vizAjuda = (x.vizAjuda ?? 0) + o.viz;
  if (o.dano) x.dano += o.dano;
  somarReservas(x, o.med);
  x.cena = undefined;
  dizer(x, o.conto);
  if (x.curta) entrarNaVolta(v);
  else if (x.fase === 'hora' && o.min) andar(v, noTempo(x, o.min));
  return o.conto;
}

/* ------------------------------------------------------------------ o relógio */

function andar(v: Vida, min: number): void {
  const x = v.desastre71!.atual!, c = ctx71(v), de = x.rel;
  x.rel = Math.round((x.rel + min) * 2) / 2;
  for (const m of marcosDoRelogio71(c, de, x.rel)) { dizer(x, m.texto); humor70(v, { estresse: m.estresse, saude: m.saude }); if (m.dano) x.dano += m.dano; }
  if (x.forma === 'agua' && c.crianca && x.rel >= 45) return sair(v, c.doisAndares || !c.casa ? 'cima' : 'pe');
  if (x.rel < FIM_DA_HORA71(c)) return;
  if (x.forma === 'agua') sair(v, c.doisAndares || !c.casa ? 'cima' : 'telhado');
  else if (x.forma === 'fogo') sair(v, 'resgate');
  else sair(v, 'ficou');
}
function sair(v: Vida, saida: Saida71): void {
  const x = v.desastre71!.atual!, c = ctx71(v);
  // Quem é criança não guarda os papéis: isso é com o adulto da casa.
  if (c.crianca) for (const k of ['docs', 'remedio', 'bebe']) if (!x.levou.includes(k)) x.levou.push(k);
  x.saida = saida;
  dizer(x, SAIDA_TEXTO71[saida](c));
  if (saida === 'telhado') humor70(v, { saude: -5, estresse: 10 });
  const d = danoDaCasa71(c);
  x.dano = d.dano; if (d.cota !== undefined) x.cota = d.cota;
  perder(v);
  x.cena = undefined;
  if (saida === 'cima' || (x.forma === 'vento' && saida === 'ficou')) {
    if (x.forma === 'vento') dizer(x, c.casa ? 'O vento chegou com barulho de trem. Uma telha, depois dez. Quando passou, o quintal era outro.' : `No ${c.andar}º andar, o vento assobiou pelo ralo durante horas. Quando passou, a rua estava cheia de galho e de telhado alheio.`);
    x.fase = 'dias'; x.turno = 0; x.feitosNoTurno = 0; x.med = reservasIniciais71(ctx71(v));
    sortearCena(v, 'dias');
  } else {
    x.fase = 'fora';
    if (c.crianca) ficarEm(v, c.acolhe ? c.acolhe.id : 'abrigo');
  }
}
/** O que ficou para trás: a água leva o que estava baixo; o tremor, o vento e o fogo, um pouco de cada. */
function perder(v: Vida): void {
  const x = v.desastre71!.atual!, c = ctx71(v), r = rngDe(v.id, 'desastre71', x.t, 'perdas'), nomes: string[] = [];
  const chance = x.forma === 'agua' ? 0 : Math.max(0, x.dano / 100 * (x.forma === 'fogo' ? 0.9 : 0.55) - (x.forma === 'tremor' && c.preparo.estante ? 0.2 : 0));
  for (const i of itens71(c)) {
    const sorte = r.next();
    if (x.levou.includes(i.id) || x.alto.includes(i.id)) continue;
    if (x.forma === 'agua' ? i.cm >= (x.cota ?? 0) : sorte >= chance) continue;
    if (i.coisaId) { v.financas.coisas = (v.financas.coisas ?? []).filter(k => k.id !== i.coisaId); nomes.push(i.nome); }
    else if (i.id.startsWith('k:')) { const k = v.financas.colecao?.find(q => `k:${q.id}` === i.id); if (k) { k.valor = Math.round(k.valor / 2); dizer(x, `Estragou: ${i.nome}. Vale agora a metade.`); } }
    // O que é da família não some: volta marcado.
    else if (i.id.startsWith('r:') || i.id === 'fotos') { humor70(v, { feliz: -4 }); dizer(x, `${cap(i.nome)}: você achou no meio de tudo, com uma mancha que não vai sair.`); }
    else if (i.id === 'docs') { if (c.R.idade >= 18) gastar70(v, 'Segunda via dos documentos', preco70(v, 260)); humor70(v, { estresse: 4 }); dizer(x, 'Os documentos se perderam. Vieram as filas da segunda via.'); }
    else if (i.id === 'remedio' || i.id === 'meu_remedio' || i.id === 'bebe') { humor70(v, { estresse: 4 }); dizer(x, `Ficou em casa: ${i.nome}. O posto resolveu no dia seguinte.`); }
    else if (i.id === 'oficio') { if (i.valor && c.R.idade >= 18) gastar70(v, 'Repor as ferramentas do trabalho', preco70(v, i.valor * 0.6)); dizer(x, `Não se salvou ${i.nome}. Fez falta já na segunda-feira.`); }
  }
  x.perdidas = nomes;
  for (const b of c.R.bichos) if (!x.prontos.includes(b.id) && x.forma !== 'tremor' && x.saida !== 'cima' && x.saida !== 'ficou') { humor70(v, { feliz: -5, estresse: 5 }); dizer(x, `${b.nome} ficou para trás. ${flex(b.genero, 'Foi achado', 'Foi achada')} três dias depois, na casa de uma vizinha, com fome e sem nenhum arranhão.`); }
}

/* ------------------------------------------------------------------ os dias */

function virarODia(v: Vida): string {
  const x = v.desastre71!.atual!, c = ctx71(v);
  somarReservas(x, gastoDoDia71(c));
  let fala = `${NOME_DO_TURNO71(x.forma)} ${x.turno + 1}: passou.`;
  for (const k of RESERVAS71[jogoDosDias71(x.forma)]) if (x.med[k.id] <= 0) {
    const f = faltou71(c, k.id);
    aplicar(v, semBolso(c, f.e), 'O que faltou em casa', pessoaDosDias71(c));
    x.med[k.id] = f.repoe; dizer(x, f.texto); fala = f.texto;
  }
  x.turno++; x.feitosNoTurno = 0; x.cena = undefined;
  if (x.turno >= TURNOS71(c)) { dizer(x, FIM_DOS_DIAS[x.forma]?.(c) ?? ''); entrarNaVolta(v); }
  else sortearCena(v, 'dias');
  return fala;
}
/** O que fica na biografia de quem passou os dias dentro de casa. */
/** A travessia de que ninguém tirou nada da casa: o que ficou foi ter passado. */
const FIM_VAZIO: Partial<Record<Travessia71['forma'], (c: Ctx71) => string>> = {
  vento: c => (c.x!.saida === 'ficou' ? ' Você ouviu o vento inteiro no cômodo do meio.' : ' Na volta, a casa ainda estava no lugar.'),
  tremor: c => (c.R.so ? ' Tudo o que era de quebrar quebrou, menos você.' : ' Tudo o que era de quebrar quebrou, e todo mundo respondeu à chamada.'),
  fogo: () => ' O fogo chegou perto, e a rua inteira saiu a tempo.'
};
const FIM_CURTO: Partial<Record<Travessia71['forma'], (c: Ctx71) => string>> = {
  ilhado: c => (c.x!.curta ? '' : ` ${c.x!.real ? 'Dias inteiros' : 'Quatro dias'} no ${c.andar}º andar, sem luz e sem elevador.`),
  calor: c => (c.x!.curta ? '' : ` ${c.R.so ? 'Você passou' : 'A casa passou'} aqueles dias à sombra, contando copos de água.`),
  fumaca: () => ' O sol parecia uma moeda, e a janela ficou fechada.',
  seca: c => (c.x!.curta ? '' : c.x!.real ? ' Meses de balde, bacia e banho contado.' : ' Cinco meses de balde, bacia e banho contado.')
};
const FIM_DOS_DIAS: Partial<Record<Travessia71['forma'], (c: Ctx71) => string>> = {
  agua: () => 'A água foi embora de madrugada, sem barulho. Deixou no corrimão a altura exata em que esteve.',
  ilhado: c => `A luz voltou às quatro da tarde, e o prédio gritou como em final de campeonato. O elevador só voltou ${c.andar >= 4 ? 'uma semana depois, e as pernas aprenderam a escada' : 'uma semana depois'}.`,
  vento: () => 'A luz voltou num estalo. Todas as lâmpadas da casa estavam acesas, porque ninguém lembrava quais tinha deixado.',
  calor: () => 'Choveu às cinco da manhã. A rua inteira saiu na janela de pijama, para ver.',
  fumaca: () => 'O vento mudou. Uma manhã, o morro estava lá de novo, com cor.',
  seca: c => (c.sitio ? 'Choveu numa terça. Você ficou parado no meio do terreiro até encharcar, e ninguém chamou para dentro.'.replace('parado', eu71(c, 'parado', 'parada')) : 'A represa subiu, a torneira voltou a correr o dia todo, e a casa levou meses para voltar a deixá-la aberta.')
};

/* ------------------------------------------------------------------ fora de casa */

export interface Onde71 { id: string; rotulo: string; efeito: string; nao?: string }
export function ondes71(v: Vida): Onde71[] {
  const c = ctx71(v), x = c.x!, out: Onde71[] = [], hotel = preco70(v, 1300 + 250 * c.R.mora.filter(m => !m.p.especie).length);
  if (x.forma === 'tremor' && x.dano < 28) out.push({ id: 'casa', rotulo: 'Dormir em casa, de sapato', efeito: 'A parede rachou pouco. O estresse sobe 6.' });
  if (c.acolhe) out.push({ id: c.acolhe.id, rotulo: `Pedir a casa de ${quem71(v, c.acolhe)}`, efeito: `${c.R.mora.length ? 'Todo mundo na sala' : 'Um colchão na sala'}, do outro lado da cidade. O laço com ${quem71(v, c.acolhe)} melhora.` });
  if (c.longe && x.saida === 'carro') out.push({ id: c.longe.id, rotulo: `Seguir até ${quem71(v, c.longe)}, em ${municipio(c.longe.municipioId).nome}`, efeito: `Horas de estrada e uma cama de verdade. Custa ${fmt(preco70(v, 200))}; o laço com ${quem71(v, c.longe)} melhora.` });
  out.push({ id: 'abrigo', rotulo: c.sitio ? 'Ficar no salão da capela' : c.ano < 1950 ? 'Ficar no abrigo da igreja' : 'Ficar no ginásio da escola', efeito: `Colchão no chão, sopa quente, gente conhecida. O estresse sobe 4.` });
  if (x.forma === 'tremor') out.push({ id: 'rua', rotulo: c.carro ? `Dormir em ${c.carro.replace(/^o /, 'no ').replace(/^a /, 'na ')}, na praça` .replace('em no', 'no').replace('em na', 'na') : 'Dormir na praça, com a rua inteira', efeito: 'Sem teto em cima. A saúde cai 2.' });
  if (c.R.idade >= 18) out.push({ id: 'hotel', rotulo: c.ano < 1950 ? 'Pagar uma pensão' : 'Pagar um hotel', efeito: `Custa ${fmt(hotel)}. O estresse cai 3.`, nao: pode71(v, hotel) ? undefined : `Custa ${fmt(hotel)}, e o dinheiro não chega` });
  return out;
}
function ficarEm(v: Vida, id: string): string {
  const x = v.desastre71!.atual!, c = ctx71(v), p = v.pessoas[id];
  x.onde = id;
  let fala = '';
  if (id === 'hotel') { gastar70(v, 'Os dias fora de casa', preco70(v, 1300 + 250 * c.R.mora.filter(m => !m.p.especie).length)); humor70(v, { estresse: -3 }); fala = 'O chuveiro do hotel levou a lama do cabelo. O barulho da rua não foi junto.'; }
  else if (id === 'abrigo') { humor70(v, { estresse: 4 }); fala = 'Na porta, alguém anotou os nomes numa prancheta e entregou um cobertor para cada um.'; }
  else if (id === 'rua') { humor70(v, { saude: -2 }); fala = 'A praça tinha mais gente do que em dia de festa, e ninguém falava alto.'; }
  else if (id === 'casa') { humor70(v, { estresse: 6 }); fala = 'Você dormiu de sapato, com a porta aberta e a chave no bolso.'; }
  else if (p) {
    if (id === c.longe?.id && c.R.idade >= 18) gastar70(v, 'A estrada', preco70(v, 200));
    laco70(v, id, 5); lembrarCom(v, id, `Abriu a porta para você depois d${NOME_DO_PERIGO71(x.perigo, c.pais)}, em ${c.ano}.`);
    fala = `${Quem71(v, p)} abriu a porta antes da campainha e já tinha posto água para ferver.`;
  }
  dizer(x, fala);
  sortearCena(v, 'fora');
  if (!x.cena) entrarNaVolta(v);
  return fala;
}

/* ------------------------------------------------------------------ a volta: a conta e a rua */

/** A obra inteira, o que o seguro cobre e o que sobra. */
export function conta71(v: Vida): { obra: number; seguro: number; paga: number; coisas: number } {
  const x = v.desastre71!.atual!, im = imovel71(v), s = v.desastre71!.seguro, vale = !!s && s.casa === casa71(v) && s.t < x.t;
  const obra = im ? redondo70(im.valor * (x.dano / 100) * 0.22) : 0, cobre = vale ? Math.round(obra * 0.8) : 0;
  return { obra, seguro: cobre, paga: obra - cobre, coisas: vale && !im ? preco70(v, Math.min(12000, 900 * (x.perdidas?.length ?? 0))) : 0 };
}
/** O preparo que esta casa pede contra este perigo. */
const PREPARO_DO: Record<Travessia71['forma'], Preparo71> = { agua: 'ralo', ilhado: 'kit', tremor: 'estante', vento: 'janela', fogo: 'aceiro', fumaca: 'kit', calor: 'sombra', seca: 'cisterna' };
export const PREPARO71: Record<Preparo71, { nome: string; sobre: string; custo: number }> = {
  kit: { nome: 'Uma caixa de emergência', sobre: 'Água, lata, pilha, rádio e remédio: tudo começa mais cheio', custo: 260 },
  ralo: { nome: 'Válvula no ralo e tábua na porta', sobre: 'A água demora mais dez minutos', custo: 900 },
  estante: { nome: 'Prender armários e estantes na parede', sobre: 'Menos coisa quebra no tremor', custo: 350 },
  janela: { nome: 'Venezianas reforçadas', sobre: 'Fecham em meia hora, sem pregar tábua', custo: 2200 },
  aceiro: { nome: 'Uma faixa limpa em volta da casa', sobre: 'O fogo chega mais fraco', custo: 700 },
  cisterna: { nome: 'Uma cisterna para a chuva', sobre: 'A seca começa com a casa abastecida', custo: 2600 },
  sombra: { nome: 'Toldo e manta no telhado', sobre: 'A casa esquenta menos', custo: 1100 }
};
export interface Volta71 { id: string; rotulo: string; efeito: string; nao?: string }
export interface PassoVolta71 { id: 'casa' | 'marca'; titulo: string; texto: string; opcoes: Volta71[] }
const estragou = (x: Travessia71) => x.dano >= 6;
const naRua = (x: Travessia71) => !x.curta && !x.crianca && ['agua', 'vento', 'fogo', 'tremor'].includes(x.forma);
export function volta71(v: Vida): PassoVolta71 | undefined {
  const c = ctx71(v), x = c.x;
  if (!x || x.fase !== 'volta') return undefined;
  const fez = x.feitoNaVolta, k = conta71(v);
  if (estragou(x) && !fez.some(f => f.startsWith('casa:'))) {
    const texto = `${x.cota ? `A marca na parede está a ${x.cota} centímetros do chão. ` : x.forma === 'fogo' ? 'O fogo parou numa parede só. ' : x.forma === 'tremor' ? 'Uma rachadura sobe do rodapé ao teto. ' : 'Falta um pedaço do telhado, e o céu aparece na cozinha. '}${x.perdidas?.length ? `Não se salvou ${listaNatural(x.perdidas)}.` : 'O resto se limpa.'}`;
    const op: Volta71[] = [];
    if (c.dono && k.obra && c.R.idade >= 18) {
      const q = PREPARO71[PREPARO_DO[x.forma]], extra = preco70(v, q.custo), pode = (n: number) => (pode71(v, n) ? undefined : `Faltam ${fmt(n - Math.max(0, v.financas.conta))}`), seg = k.seguro ? ` O seguro paga ${fmt(k.seguro)}.` : '';
      op.push({ id: 'obra', rotulo: 'Consertar tudo', efeito: `A casa volta ao que era. Custa ${fmt(k.paga)}.${seg}`, nao: pode(k.paga) });
      if (!c.preparo[PREPARO_DO[x.forma]]) op.push({ id: 'obra_mais', rotulo: `Consertar e fazer: ${q.nome.charAt(0).toLowerCase()}${q.nome.slice(1)}`, efeito: `${q.sobre}. Custa ${fmt(k.paga + extra)}.${seg}`, nao: pode(k.paga + extra) });
      op.push({ id: 'prazo', rotulo: 'Consertar em 36 parcelas', efeito: `${fmt(Math.round(parcelaPrice(k.paga, 0.014, 36)))} por mês, por três anos.${seg}` });
      op.push({ id: 'basico', rotulo: 'Só o telhado e a luz, por enquanto', efeito: `Custa ${fmt(Math.round(k.paga * 0.25))}. A casa fica com as marcas e vale menos.`, nao: pode(Math.round(k.paga * 0.25)) });
      if (op.every(o => o.nao)) op.push({ id: 'nada', rotulo: 'Viver com o estrago', efeito: 'Não custa agora. A casa vale menos; o estresse sobe 6.' });
    } else if (c.inquilino && c.R.idade >= 18) {
      op.push({ id: 'esperar', rotulo: 'Esperar a dona do imóvel consertar', efeito: 'A obra é dela, no ritmo dela. O estresse sobe 6.' });
      const meio = preco70(v, 30 * x.dano);
      op.push({ id: 'descontar', rotulo: 'Consertar e descontar do aluguel', efeito: `Metade volta no aluguel. Para você, custa ${fmt(meio)}; o ânimo sobe 3.`, nao: pode71(v, meio) ? undefined : 'O dinheiro não chega' });
      const o = outraCasa(v);
      if (o) op.push({ id: 'mudar', rotulo: `Mudar para outra casa${o.o.bairro ? `, ${o.o.bairro}` : ''}`, efeito: `Aluguel de ${fmt(o.aluguel)} por mês. Entrada e mudança: ${fmt(custoDeEntrada(v, o.aluguel))}.` });
    } else {
      const p = c.responsavel ?? c.par ?? c.adultos[0], nome = p && quem71(v, p);
      op.push({ id: 'ajudar', rotulo: c.crianca ? 'Pintar a sua parede' : 'Pegar a pá e o balde', efeito: `${nome ? `O laço com ${nome} melhora; a` : 'A'} saúde cai ${c.crianca ? 1 : 3}.` });
      if (c.R.idade >= 18) { const n = preco70(v, 25 * x.dano); op.push({ id: 'dinheiro', rotulo: 'Pagar uma parte da obra', efeito: `Custa ${fmt(n)}.${nome ? ` O laço com ${nome} melhora.` : ''}`, nao: pode71(v, n) ? undefined : 'O dinheiro não chega' }); }
      else op.push({ id: 'coisas', rotulo: 'Arrumar primeiro o seu canto', efeito: 'O ânimo sobe 3.' });
    }
    return { id: 'casa', titulo: c.crianca ? 'A casa por dentro' : 'A volta para casa', texto, opcoes: op };
  }
  if (naRua(x) && !fez.some(f => f.startsWith('marca:'))) return {
    id: 'marca', titulo: 'O que fica na rua', texto: x.viz && (x.vizAjuda ?? 0) > 0 ? `${x.viz.nome} trouxe uma escada e uma ideia. A rua se reuniu na calçada${/^(agua|ilhado)$/.test(x.forma) ? ', ainda de bota' : ''}.` : `A rua se reuniu na calçada${/^(agua|ilhado)$/.test(x.forma) ? ', ainda de bota' : ''}. Cada um fala de um jeito de não passar por isso de novo.`,
    opcoes: [
      { id: 'aviso', rotulo: x.forma === 'agua' ? 'Uma sirene e uma lista de quem precisa de ajuda' : 'Uma lista de quem mora só e um ponto de encontro', efeito: `${x.forma === 'agua' ? 'Na próxima, a rua sabe doze minutos antes. ' : ''}O ânimo sobe 3.` },
      { id: 'risco', rotulo: x.forma === 'agua' ? 'Um risco na parede, com a data e a altura' : 'Uma placa com a data', efeito: 'Para ninguém dizer que era exagero. O ânimo sobe 4.' },
      { id: 'nada', rotulo: 'Pintar por cima e não falar mais nisso', efeito: 'O estresse cai 4.' }
    ]
  };
  return undefined;
}
function outraCasa(v: Vida) {
  const pets = seusPets(v).length, l = opcoesDeAluguel(v).filter(o => podeTentar(o.veredito) && (!pets || o.o.aceitaPet) && custoDeEntrada(v, o.aluguel) <= v.financas.conta && (o.o.modeloId !== v.moradia.modeloId || o.o.bairro !== v.moradia.bairro));
  return l.sort((a, b) => Math.abs(a.aluguel - v.moradia.aluguel) - Math.abs(b.aluguel - v.moradia.aluguel))[0];
}
function entrarNaVolta(v: Vida): void {
  const x = v.desastre71!.atual!, c = ctx71(v);
  x.cena = undefined; x.fase = 'volta';
  // A versão curta não teve relógio: o estrago é o menor, e nada querido se perde.
  if (x.curta && ['agua', 'tremor', 'vento', 'fogo'].includes(x.forma)) x.dano = limite(danoDaCasa71({ ...c, x: { ...x, dano: 0 } }).dano * 0.4);
  else if (['ilhado', 'fumaca', 'calor', 'seca'].includes(x.forma)) x.dano = 0;
  const im = imovel71(v);
  if (im && x.dano) im.estado = Math.max(12, Math.round(im.estado - x.dano * 0.6));
  const k = conta71(v);
  if (k.coisas) { gastar70(v, 'O seguro das coisas da casa', -k.coisas); dizer(x, `O seguro pagou ${fmt(k.coisas)} pelas coisas perdidas.`); }
  if (!volta71(v)) terminar(v);
}
function resolverVolta(v: Vida, id: string): string {
  const passo = volta71(v)!, x = v.desastre71!.atual!, c = ctx71(v), k = conta71(v), im = imovel71(v);
  let fala = '';
  if (passo.id === 'casa') {
    x.feitoNaVolta.push(`casa:${id}`);
    const inteira = () => { if (im) im.estado = limite(im.estado + x.dano * 0.6 + 4); };
    if (id === 'obra' || id === 'obra_mais') {
      gastar70(v, 'A obra depois do desastre', k.paga); inteira(); fala = 'A obra durou onze semanas. O pedreiro virou da família e saiu com um pote de doce.';
      if (id === 'obra_mais') { gastar70(v, PREPARO71[PREPARO_DO[x.forma]].nome, preco70(v, PREPARO71[PREPARO_DO[x.forma]].custo)); preparar(v, PREPARO_DO[x.forma]); }
    } else if (id === 'prazo') {
      v.financas.dividas.push({ id: `d${v.seq++}`, tipo: 'emprestimo', saldo: k.paga, jurosMes: 0.014, parcela: Math.round(parcelaPrice(k.paga, 0.014, 36)), descricao: 'A obra depois do desastre', tInicio: v.t, prazo: 36 });
      inteira(); fala = 'A parede secou antes da primeira parcela.';
    } else if (id === 'basico') { gastar70(v, 'O conserto do telhado e da luz', Math.round(k.paga * 0.25)); if (im) im.estado = limite(im.estado + x.dano * 0.15); fala = 'O telhado não pinga mais. A parede conta o resto para quem perguntar.'; }
    else if (id === 'nada') { humor70(v, { estresse: 6 }); fala = 'Você pôs um quadro na frente da rachadura.'; }
    else if (id === 'esperar') { humor70(v, { estresse: 6 }); fala = 'A dona veio três vezes, olhou três vezes e, na quarta, trouxe um pedreiro.'; }
    else if (id === 'descontar') { gastar70(v, 'O conserto da casa alugada', preco70(v, 30 * x.dano)); humor70(v, { feliz: 3 }); fala = 'Você escolheu a cor da parede pela primeira vez.'; }
    else if (id === 'mudar') { const o = outraCasa(v)!; alugar(v, o.o, 'depois do desastre', true); x.casa = casa71(v); fala = `As caixas nem chegaram a secar: a casa nova${v.moradia.bairro ? `, ${v.moradia.bairro},` : ''} tem outra janela.`; }
    else {
      const p = c.responsavel ?? c.par ?? c.adultos[0];
      if (id === 'ajudar') { humor70(v, { saude: c.crianca ? -1 : -3 }); laco70(v, p?.id, 6); fala = c.crianca ? 'Você pintou até onde a sua mão alcança. Quem visita a casa pergunta por que a parede tem duas cores.' : 'Foram quatro dias de pá. No fim, o chão apareceu, e era mais claro do que você lembrava.'; }
      else if (id === 'dinheiro') { gastar70(v, 'A obra da casa da família', preco70(v, 25 * x.dano)); laco70(v, p?.id, 5); fala = p ? `${Quem71(v, p)} contou o dinheiro, não disse o total e fez um café.` : 'A obra andou uma semana mais depressa.'; }
      else { humor70(v, { feliz: 3 }); fala = 'O seu canto ficou pronto antes da cozinha. Todo mundo foi comer lá.'; }
    }
  } else {
    x.feitoNaVolta.push(`marca:${id}`);
    if (id === 'aviso') { humor70(v, { feliz: 3 }); fala = 'A lista ficou presa na padaria, com letra grande. O seu nome está nela duas vezes: em quem ajuda e em quem avisa.'; }
    else if (id === 'risco') { humor70(v, { feliz: 4 }); fala = x.cota ? `Você riscou a parede a ${x.cota} centímetros e escreveu ${c.ano}. As crianças da rua se medem por ele.` : `A placa diz só o dia e ${c.ano}. Quem mora aqui não precisa do resto.`; }
    else { humor70(v, { estresse: -4 }); fala = 'Duas demãos de tinta. Você sabe onde está, e basta você saber.'; }
  }
  dizer(x, fala);
  if (!volta71(v)) terminar(v);
  return fala;
}
function terminar(v: Vida, sozinho = false): void {
  const e = v.desastre71!, x = e.atual!, c = ctx71(v), nome = NOME_DO_PERIGO71(x.perigo, c.pais), d = DESASTRES_REAIS71.find(k => k.id === x.real);
  let viz: string | undefined;
  if (x.viz && (x.vizAjuda ?? 0) >= 3) {
    v.pessoas[x.viz.id] = x.viz; viz = x.viz.nome;
    vincular(v, x.viz, { origem: 'vizinhanca', proximidade: 45, estagio: 'amigo', convivio: ['vizinhanca'] });
    lembrarCom(v, x.viz.id, `Vocês se conheceram n${nome} de ${c.ano}.`);
  }
  const onde = x.onde && v.pessoas[x.onde] ? ` Vocês dormiram na casa de ${quem71(v, v.pessoas[x.onde])}.`.replace('Vocês dormiram', c.R.so ? 'Você dormiu' : 'Vocês dormiram') : x.onde === 'abrigo' ? ' As noites foram no abrigo.' : '';
  const levou = itens71(c).filter(i => x.levou.includes(i.id) && (i.tipo === 'familia' || i.tipo === 'coisa')).slice(0, 2).map(i => i.nome);
  const fim = `${d ? d.titulo : cap(nome)}. ${c.cidade}, ${c.ano}.${sozinho ? '' : FIM_CURTO[x.forma]?.(c) ?? ''}${sozinho ? ' Passou, e a casa se virou como pôde.' : ''}${onde}${levou.length ? ` Na mochila: ${listaNatural(levou)}.` : ''}${x.cota ? ` A água chegou a ${x.cota} centímetros dentro de casa.` : ''}${viz ? ` De lá veio a amizade com ${viz}.` : ''}${!sozinho && !onde && !levou.length && !x.cota && !viz ? FIM_VAZIO[x.forma]?.(c) ?? '' : ''}`;
  const marca = x.feitoNaVolta.find(f => f.startsWith('marca:'))?.slice(6);
  e.passados.push({ t: x.t, perigo: x.perigo, forma: x.forma, municipioId: v.moradia.municipioId, ...(x.curta ? { curta: true as const } : {}), ...(x.real ? { real: x.real } : {}), ...(x.cota ? { cota: x.cota } : {}), ...(marca ? { marca } : {}), fim, ...(viz ? { viz } : {}) });
  if (e.passados.length > 8) e.passados.shift();
  e.atual = undefined;
  escrever(v, { texto: fim, relevancia: x.curta ? 'cotidiano' : 'biografia', tema: 'lugar', tom: 'neutro', chave: `desastre71:${x.t}`, ...(x.viz && viz ? { pessoas: [x.viz.id] } : {}) });
}
/** Ninguém jogou: a casa se salva sem perder nada querido, e o conserto é o mínimo. */
function sozinha(v: Vida): void {
  const x = v.desastre71!.atual!;
  if (x.casa === casa71(v) && podeViver(v)) {
    if (x.fase !== 'volta') { x.curta = x.curta ?? true; x.dano = 0; entrarNaVolta(v); }
    if (!v.desastre71!.atual) return;
    const k = conta71(v), im = imovel71(v);
    if (im && k.paga && idade(v) >= 18 && !x.feitoNaVolta.length) {
      const n = Math.min(Math.round(k.paga * 0.25), Math.round(Math.max(0, v.financas.conta) * 0.1));
      if (n > 0) { gastar70(v, 'Os consertos depois do desastre', n); im.estado = limite(im.estado + x.dano * 0.15); }
    }
  }
  terminar(v, true);
}

/* ------------------------------------------------------------------ o seguro e o preparo */

export function seguro71(v: Vida): { mes: number; sobre: string } | undefined {
  const R = ctx71(v), im = imovel71(v);
  if (R.ano < 1960 || R.R.idade < 18 || (!im && !R.inquilino)) return undefined;
  const mes = im ? Math.max(preco70(v, 30), Math.round(im.valor * 0.0003 / 10) * 10) : preco70(v, 25);
  return { mes, sobre: im ? 'Paga 80% da obra depois de um desastre' : `Paga as coisas perdidas, até ${fmt(preco70(v, 12000))}` };
}
export const temSeguro71 = (v: Vida): boolean => !!v.desastre71?.seguro && v.desastre71.seguro.casa === casa71(v);
GASTOS_DO_MES.push(v => { if (!temSeguro71(v)) return []; const s = seguro71(v); return s ? [{ rotulo: 'Seguro da casa', valor: s.mes, grupo: 'moradia' as const }] : []; });
function preparar(v: Vida, id: Preparo71): void {
  const e = estado(v), casa = casa71(v);
  if (e.preparo?.casa !== casa) e.preparo = { casa, itens: {} };
  e.preparo.itens[id] = v.t;
}
/** O que faz sentido preparar nesta casa, nesta cidade. */
export function preparos71(v: Vida): { id: Preparo71; nome: string; sobre: string; custo: number; feito: boolean }[] {
  const c = ctx71(v), out: Preparo71[] = ['kit'];
  if (c.R.idade < 18 || c.daFamilia) return [];
  for (const p of perigosDaCasa71(v)) {
    const q = PREPARO_DO[forma71(c, p)];
    if (['ralo', 'janela', 'aceiro', 'cisterna', 'sombra'].includes(q) && !(c.casa && c.dono)) continue;
    if (!out.includes(q)) out.push(q);
  }
  return out.map(id => ({ id, nome: PREPARO71[id].nome, sobre: PREPARO71[id].sobre, custo: preco70(v, PREPARO71[id].custo), feito: !!c.preparo[id] }));
}
export const perigosNaTela71 = (v: Vida): string[] => perigosDaCasa71(v).map(p => NOME_DO_PERIGO71(p, municipio(v.moradia.municipioId).pais));

/* ------------------------------------------------------------------ o que a tela pergunta e o despacho */

/** O nome do que está acontecendo, para o título. */
export function titulo71(v: Vida): string {
  const x = v.desastre71?.atual;
  if (!x) return '';
  return DESASTRES_REAIS71.find(d => d.id === x.real)?.titulo ?? cap(NOME_DO_PERIGO71(x.perigo, municipio(v.moradia.municipioId).pais));
}
const mudou = (v: Vida): boolean => !!v.desastre71?.atual && v.desastre71.atual.casa !== casa71(v);
export const mudouDeCasa71 = mudou;

const NAO = (t: string): Veredito => bloqueio('incompativel', t);
function disp(v: Vida, op: OpDesastre71): Veredito {
  const [k, ...resto] = op.acao.split(':'), id = resto.join(':'), x = v.desastre71?.atual;
  if (v.justica?.prisao) return NAO('Na prisão, não.');
  if (k === 'seguro') { if (temSeguro71(v)) return id === 'fim' ? PERMITIDO : NAO('A casa já tem seguro.'); return id === 'fim' ? NAO('Não há seguro.') : x ? NAO('Depois que o desastre começou, ninguém vende seguro.') : seguro71(v) ? PERMITIDO : NAO('Não há seguro para esta casa.'); }
  if (k === 'p') { const p = preparos71(v).find(q => q.id === id); return !p ? NAO('Não cabe nesta casa.') : p.feito ? NAO('Já está feito.') : x ? NAO('Agora não dá tempo.') : podePagar70(v, p.custo); }
  if (!x) return NAO('Não há nada acontecendo agora.');
  if (k === 'encerrar') return mudou(v) ? PERMITIDO : NAO('Você ainda mora lá.');
  if (mudou(v)) return NAO('Você já não mora naquela casa.');
  const cena = cena71(v);
  if (k === 'c') { const o = cena?.opcoes[Number(id)]; return !o ? NAO('Isso já passou.') : o.nao ? NAO(o.nao) : PERMITIDO; }
  if (cena) return NAO('Antes, há uma decisão esperando.');
  if (k === 'h' && x.fase === 'hora') { const a = acoesDaHora71(ctx71(v)).find(q => q.id === id); return !a ? NAO('Não dá mais tempo.') : a.nao ? NAO(a.nao) : PERMITIDO; }
  if (k === 'd' && x.fase === 'dias') { const a = acoesDoDia71(ctx71(v)).find(q => q.id === id); return !a ? NAO(x.forma === 'seca' ? 'Neste mês, não.' : 'Hoje, não.') : a.nao ? NAO(a.nao) : x.feitosNoTurno >= 2 ? NAO(x.forma === 'seca' ? 'O mês acabou.' : 'O dia acabou.') : podePagar70(v, a.e?.custo && a.e.custo > 0 ? preco70(v, a.e.custo) : 0); }
  if (k === 'virar') return x.fase === 'dias' ? PERMITIDO : NAO('Isso já passou.');
  if (k === 'o' && x.fase === 'fora' && !x.onde) { const o = ondes71(v).find(q => q.id === id); return !o ? NAO('Isso já não cabe.') : o.nao ? NAO(o.nao) : PERMITIDO; }
  if (k === 'v' && x.fase === 'volta') { const o = volta71(v)?.opcoes.find(q => q.id === id); return !o ? NAO('Isso já passou.') : o.nao ? NAO(o.nao) : PERMITIDO; }
  // Uma cena que deixou de caber não prende ninguém.
  if (k === 'seguir') return x.fase === 'fora' && !!x.onde ? PERMITIDO : NAO('Isso já passou.');
  return NAO('Isso já passou.');
}
function fazer(v: Vida, op: OpDesastre71): string {
  const [k, ...resto] = op.acao.split(':'), id = resto.join(':');
  if (k === 'seguro') { const e = estado(v); if (id === 'fim') { e.seguro = undefined; return 'O seguro foi cancelado.'; } e.seguro = { casa: casa71(v), t: v.t }; return 'O seguro começa a valer no mês que vem.'; }
  if (k === 'p') { const p = preparos71(v).find(q => q.id === id)!; gastar70(v, p.nome, p.custo); preparar(v, p.id); return `${p.nome}: pronto.`; }
  if (k === 'encerrar') { terminar(v, true); return 'Aquela casa ficou para trás.'; }
  const x = v.desastre71!.atual!;
  if (k === 'c') { const f = responder(v, Number(id)); if (v.desastre71?.atual === x && x.fase === 'fora') entrarNaVolta(v); return f; }
  if (k === 'seguir') { entrarNaVolta(v); return 'Chegou o dia de voltar.'; }
  if (k === 'v') return resolverVolta(v, id);
  if (k === 'o') return ficarEm(v, id);
  if (k === 'virar') return virarODia(v);
  const c = ctx71(v);
  if (k === 'd') {
    const a = acoesDoDia71(c).find(q => q.id === id)!;
    aplicar(v, semBolso(c, a.e), a.rotulo, pessoaDaAcao(c, a));
    somarReservas(x, a.med); x.feito.push(`d:${a.id}`, `d:${a.id}@${x.turno}`); x.feitosNoTurno++; dizer(x, a.conto);
    return a.conto;
  }
  const a = acoesDaHora71(c).find(q => q.id === id)!;
  if (a.grupo === 'sair') { sair(v, a.id.slice(3) as Saida71); return v.desastre71?.atual?.diario.slice(-1)[0] ?? 'Você saiu.'; }
  let fala = a.id === 'aviso' ? avisoDaHora71(c) : a.conto;
  if (a.grupo === 'levar') x.levou.push(a.id.slice(2));
  else if (a.grupo === 'subir') x.alto.push(a.id.slice(2));
  else { x.feito.push(a.id); if (a.id.startsWith('b:')) x.prontos.push(a.id.slice(2)); else if (['bebe', 'velho', 'gado'].includes(a.id)) x.prontos.push(a.id); if (a.id === 'viz') x.vizAjuda = (x.vizAjuda ?? 0) + 2; const p = ({ velho: c.velho, bebe: c.bebe, filho: c.criancas[0], parente: c.acolhe } as Record<string, Pessoa | undefined>)[a.id]; if (p) laco70(v, p.id, 3); }
  if (x.forma === 'tremor' && a.grupo === 'levar' && replica71(c)) { humor70(v, { saude: -3, estresse: 4 }); fala += ' Tremeu de novo com você lá dentro: um pedaço de reboco no ombro.'; }
  dizer(x, fala);
  andar(v, a.min);
  // Uma cena no caminho: depois da terceira e da sétima coisa feita.
  if (v.desastre71?.atual === x && x.fase === 'hora' && !x.cena && [3, 7].includes(x.feito.length + x.levou.length + x.alto.length)) sortearCena(v, 'hora');
  return fala;
}
const pessoaDaAcao = (c: Ctx71, { id, quem }: { id: string; quem?: Pessoa }): Pessoa | undefined => quem ?? ({ velho: c.velho, bebe: c.bebe, fralda: c.bebe, brincar: c.criancas[0], mangueira: c.criancas[0], jogo: c.criancas[0] } as Record<string, Pessoa | undefined>)[id] ?? c.par ?? c.responsavel;
/** O botão de uma ação do dia, com o que ela aplica. */
export function efeitoDoDia71(c: Ctx71, a: { id: string; sobre: string; med: Record<string, number>; e?: Efeito70; quem?: Pessoa }): string {
  const e = semBolso(c, a.e), p = pessoaDaAcao(c, a), t = dizer70(p ? e : { ...e, a: 0 }, { a: p && quem71(c.v, p), laco: 'o laço com' }, preco70(c.v, e.custo ?? 0));
  return [`${a.sobre}.`, reservas(c, a.med), t === 'Nada muda agora.' ? '' : t].filter(Boolean).join(' ');
}
/** Enquanto a travessia segue, o relógio da tela já diz o que houve (o último do diário): o aviso só vem no fim. */
registrarExtra38(['desastre71'], disp, (v: Vida, op: OpDesastre71) => { const fala = fazer(v, op); return v.desastre71?.atual ? '' : fala; });

/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => { if (v.desastre71?.atual) sozinha(v); });
registrarGanchoDoAno39(v => {
  if (v.morte) return;
  const d = real71(v);
  if (d && !v.desastre71?.atual && !v.desastre71?.passados.some(p => p.real === d.id)) {
    if (d.fato && idade(v) >= 5) escrever(v, { texto: d.fato, relevancia: 'biografia', tema: 'lugar', tom: 'ruim', chave: `real71:${d.id}` });
    abrir(v, d.perigo, { real: d.id });
  }
  ecoar(v);
});
/** O que volta anos depois: uma vez para cada travessia completa. */
function ecoar(v: Vida): void {
  const e = v.desastre71, p = e?.passados.find(k => !k.curta && !k.eco && v.t - k.t >= 12 && v.t - k.t <= 60);
  if (!e || !p || e.atual || !rngDe(v.id, 'desastre71', v.t, 'eco').chance(0.4)) return;
  const c = ctx71(v), viz = p.viz ? Object.values(v.pessoas).find(q => q.nome === p.viz && q.vivo && v.vinculos[q.id]) : undefined, filho = c.criancas[0] ?? c.jovens[0];
  p.eco = v.t;
  const ano = anoDe(p.t);
  const texto = viz ? `${viz.nome} apareceu com um bolo no dia em que ${NOME_DO_PERIGO71(p.perigo, c.pais)} de ${ano} fez aniversário. Ninguém cantou. Vocês comeram em pé, no portão.`
    : filho && idadePessoa(v, filho) - (anoDe(v.t) - ano) >= 3 ? `${filho.nome} ainda dorme com ${p.forma === 'agua' ? 'a bota ao lado da cama quando chove' : p.forma === 'tremor' ? 'o tênis amarrado ao pé da cama' : 'a mochila pronta atrás da porta'}. Você viu, e pôs ${p.forma === 'agua' ? 'a sua' : 'o seu'} ao lado.`.replace('pôs o seu ao lado', p.forma === 'tremor' ? 'pôs o seu ao lado' : 'pôs a sua ao lado')
      : p.forma === 'agua' || p.forma === 'ilhado' ? `Choveu forte a noite inteira. Você levantou três vezes para olhar a rua, como faz desde ${ano}.`
        : p.forma === 'tremor' ? `Um caminhão passou, o copo tremeu, e você já estava no batente da porta. Desde ${ano} é assim.`
          : p.forma === 'fogo' || p.forma === 'fumaca' ? `Alguém queimou folhas na rua. Você só voltou a respirar direito depois de ver de onde vinha a fumaça.`
            : p.forma === 'vento' ? `A janela assobiou, e você contou as velas da gaveta. São onze. Desde ${ano}, são sempre onze.`
              : p.forma === 'seca' ? `Alguém deixou a torneira aberta, e você atravessou a casa para fechar. Ficou de ${ano}.` : `No primeiro dia quente do ano, você já tinha garrafas no congelador. Ficou de ${ano}.`.replace('no congelador', c.geladeira ? 'no congelador' : 'na sombra');
  escrever(v, { texto, relevancia: 'cotidiano', tema: 'lugar', tom: viz ? 'bom' : 'neutro', ...(viz ? { pessoas: [viz.id] } : filho ? { pessoas: [filho.id] } : {}) });
  if (viz) laco70(v, viz.id, 5);
}
ESPERAS58.push(v => { const x = v.desastre71?.atual; return x ? { id: `desastre71:${x.t}`, titulo: `${titulo71(v)}: ${x.fase === 'volta' ? 'a volta para casa' : x.fase === 'fora' ? 'onde dormir' : 'o que fazer agora'}`, onde: 'Vida › Casa' } : undefined; });
