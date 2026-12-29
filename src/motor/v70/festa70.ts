/**
 * VIDA 70 · A FESTA QUE VOCÊ ORGANIZA. O motivo sai da vida (os quinze anos, o casamento do filho, as bodas, a turma, a
 * formatura, o aniversário ou nenhum); os convidados são as pessoas de verdade, com o que há entre elas; e o que acontece
 * no dia nasce das mesas. As pazes e as brigas do dia mudam os vínculos.
 *
 * O planejamento mora na tela e chega inteiro em `fazer` (o motor confere tudo). Uma festa por ano.
 * Estado: `v.festa70` (opcional). `passadas` é lido pelo álbum da família.
 */
import type { Pessoa, Vida, Vinculo } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, moraCom, parceiro, temFato, vinculosVivos } from '../nucleo';
import { listaNatural } from '../texto';
import { bloqueio, type Veredito } from '../plausibilidade';
import { naEstrada70 } from '../sistemas/estrada70';
import { registrarExtra38 } from '../sistemas/extras38';
import type { FestaAberta70, Motivo70 } from '../sistemas/festaAberta70';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { reconciliar, romper } from '../sistemas/lacos';
import { paisDaCidade } from '../dados/lugares';
import { CENAS70, EXTRAS70, LUGARES70, POR_PESSOA70, type CtxFesta70, type ExtraDaFesta70, type Lugar70, type OpcaoFesta70 } from './dadosFesta70';
import { cap70, dizer70, dupla70, gastar70, humor70, laco70, podePagar70, preco70, presoOuMenor70, semRepetir70, viva70 } from './efeitos70';

export interface CenaViva70 { id: string; a?: string; b?: string; feito?: string }
export interface DiaDaFesta70 { t: number; motivo: string; tipo: Motivo70; lugar: Lugar70; extras: ExtraDaFesta70[]; vieram: string[]; faltaram: string[]; mesas: string[][]; cenas: CenaViva70[]; ficou: string[]; custo: number }
export interface Festa70 {
  desde: number;
  /** O álbum da família lê isto. */
  passadas: { t: number; motivo: string; pessoas: string[] }[];
  vistas: string[];
  aberta?: FestaAberta70;
  dia?: DiaDaFesta70;
  /** Os motivos de uma vez só que já viraram festa ("filho:p12"). */
  usados?: string[];
}
export type OpFesta70 =
  | { o: 'festa70'; acao: 'fazer'; motivo: string; lugar: Lugar70; extras: ExtraDaFesta70[]; mesas: string[][] }
  | { o: 'festa70'; acao: 'cena'; id: string; opcao: string };

/* ------------------------------------------------------------------ os motivos */

export interface MotivoNaTela70 { chave: string; tipo: Motivo70; quem?: string; titulo: string; sobre: string; verba: number }
const estado = (v: Vida): Festa70 => (v.festa70 ??= { desde: v.t, passadas: [], vistas: [] });
const anosDe = (v: Vida, p: Pessoa) => idadePessoa(v, p);
const daTurma = (vin: Vinculo) => vin.origem === 'escola' || vin.origem === 'faculdade' || /^(escola|faculdade):/.test(vin.ambiente ?? '');
export const turma70 = (v: Vida): Pessoa[] => vinculosVivos(v).filter(x => !x.p.especie && !x.vin.parentesco && daTurma(x.vin)).map(x => x.p);
const usado = (v: Vida, chave: string) => (v.festa70?.usados ?? []).includes(chave);

export function motivosDaFesta70(v: Vida): MotivoNaTela70[] {
  const out: MotivoNaTela70[] = [], i = idade(v), ab = v.festa70?.aberta;
  const m = (tipo: Motivo70, titulo: string, sobre: string, quem?: string, unica = true) => {
    const chave = quem ? `${tipo}:${quem}` : tipo, verba = ab?.motivo === tipo && ab.quem === quem ? ab.verba : 0;
    if (!verba && unica && usado(v, chave)) return;
    if (!out.some(x => x.chave === chave)) out.push({ chave, tipo, quem, titulo, sobre, verba });
  };
  if (ab) {
    const q = viva70(v, ab.quem);
    if (ab.motivo === 'meus15') m('meus15', 'Os seus quinze anos', 'A família já separou o dinheiro');
    if (ab.motivo === 'bodas' && q) m('bodas', `As bodas com ${q.nome}`, 'A verba da festa já está paga', q.id);
    if (ab.motivo === 'filho' && q) m('filho', `O casamento de ${q.nome}`, 'A verba da festa já está paga', q.id);
  }
  if (i >= 16) {
    for (const f of filhos(v)) {
      if (!f.vivo || !f.nome) continue;
      const n = anosDe(v, f);
      if (n === 15) m('quinze', `Os 15 anos de ${f.nome}`, 'Uma vez na vida', f.id);
      const estudo = f.vida?.trajetoria.find(x => x.tipo === 'estudo' && v.t - x.t < 12 && /form(ou|atura)/i.test(x.texto));
      if (estudo && n >= 17) m('formatura', `A formatura de ${f.nome}`, 'O diploma chegou este ano', f.id);
    }
    const par = parceiro(v);
    if (par?.vin.romance?.estagio === 'casamento') {
      const anos = Math.floor((v.t - par.vin.romance.tEstagio) / 12), marco = [10, 25, 40, 50].find(x => anos >= x && anos < x + 2);
      if (marco && !temFato(v, `bodas_${par.p.id}_${marco}`)) m('bodas', `${marco} anos de casados`, `Você e ${par.p.nome}`, par.p.id, false);
    }
    // As bodas dos pais: contam do primeiro filho que a vida conhece (você ou um irmão mais velho).
    const casal = vinculosVivos(v).filter(x => (x.vin.parentesco === 'mae' || x.vin.parentesco === 'pai') && !x.vin.ruptura);
    if (casal.length === 2 && casal[0].p.parceiroId === casal[1].p.id) {
      const primeiro = Math.min(v.eu.tNasc, ...vinculosVivos(v).filter(x => x.vin.parentesco === 'irmao').map(x => x.p.tNasc));
      const anos = Math.floor((v.t - primeiro) / 12) + 1, marco = [25, 40, 50, 60].find(x => anos >= x && anos < x + 2);
      if (marco) m('bodas_pais', `Os ${marco} anos dos seus pais`, listaNatural(casal.map(x => x.p.nome)), String(marco));
    }
    for (const c of v.educacao.concluidos) if (c.nivel !== 'livre' && v.t - c.tFim < 12) m('formatura', 'A sua formatura', c.nome, 'eu' + c.cursoId);
    if (i >= 25 && turma70(v).length >= 3 && (v.t - (v.fatos['festa70_turma'] ?? -999)) >= 60) m('turma', 'O reencontro da turma', `${turma70(v).length} pessoas da escola e da faculdade ainda na sua vida`, undefined, false);
  }
  if (i >= 16) {
    m('aniversario', `Os seus ${i} anos`, i % 10 === 0 ? 'Número redondo' : 'Um ano a mais', undefined, false);
    if (v.moradia.tipo !== 'pais' && v.moradia.tipo !== 'parente' && v.t - v.moradia.tInicio < 12) m('casa', 'A casa nova', 'Todo mundo quer ver', String(v.moradia.tInicio));
    m('nada', 'Sem motivo nenhum', 'Juntar gente já basta', undefined, false);
  }
  return out;
}

/* ------------------------------------------------------------------ quem convidar, e o que há entre eles */

const eEx = (vin?: Vinculo) => !!vin?.romance && (vin.romance.fim === 'termino' || vin.romance.fim === 'divorcio' || vin.romance.estagio === 'ex');
export const comigo70 = (v: Vida, p: Pessoa): 'briga' | 'ex' | undefined => { const x = v.vinculos[p.id]; return !x ? undefined : x.ruptura || (x.conflito && x.tensao >= 45) || x.tensao >= 65 ? 'briga' : eEx(x) ? 'ex' : undefined; };
const lacoEntre = (a: Pessoa, b: Pessoa) => a.npc19?.lacos?.find(l => l.id === b.id) ?? b.npc19?.lacos?.find(l => l.id === a.id);
export const brigados70 = (v: Vida, a: Pessoa, b: Pessoa): boolean => { const l = lacoEntre(a, b); return !!v.festa70 && v.fatos[`festa70_briga_${[a.id, b.id].sort().join('_')}`] !== undefined || (!!l && (l.tipo === 'rivalidade' || l.forca <= -20)); };
export function exs70(v: Vida, a: Pessoa, b: Pessoa): boolean {
  const l = lacoEntre(a, b), va = v.vinculos[a.id]?.parentesco, vb = v.vinculos[b.id]?.parentesco;
  return l?.tipo === 'ex' || ((va === 'mae' || va === 'pai') && (vb === 'mae' || vb === 'pai') && a.parceiroId !== b.id);
}
const livrePara = (v: Vida, p: Pessoa) => anosDe(v, p) >= 18 && !p.parceiroId && !(v.vinculos[p.id]?.romance && !eEx(v.vinculos[p.id]));

/** Quem dá para chamar, os mais de casa primeiro. Inclui quem brigou com você: convidar também é um gesto. */
export function convidaveis70(v: Vida, tipo?: Motivo70): Pessoa[] {
  const pais = paisDaCidade(v.moradia.municipioId), turma = tipo === 'turma' ? new Set(turma70(v).map(p => p.id)) : undefined;
  const nota = ({ p, vin }: { p: Pessoa; vin: Vinculo }) => (vin.convivio.includes('casa') ? 60 : 0) + (vin.parentesco ? 40 : 0) + (vin.romance && !eEx(vin) ? 80 : 0) + vin.proximidade + (turma?.has(p.id) ? 200 : 0);
  return vinculosVivos(v).filter(({ p, vin }) => !p.especie && !!p.nome && anosDe(v, p) >= 1 && !vin.romance?.secreto && paisDaCidade(p.municipioId) === pais
    && (!!vin.parentesco || !!vin.ruptura || (!!vin.romance) || vin.proximidade >= (turma?.has(p.id) ? 0 : 35)) && (p.municipioId === v.moradia.municipioId || !!vin.parentesco || vin.proximidade >= 50 || !!turma?.has(p.id)))
    .sort((a, b) => nota(b) - nota(a)).map(x => x.p).slice(0, 24);
}
/** O que dizer de cada convidado: o que há com você e com os outros da lista. */
export function sobreConvidado70(v: Vida, p: Pessoa, lista: Pessoa[]): string {
  const out: string[] = [], c = comigo70(v, p), par = parceiro(v)?.p;
  if (c === 'briga') out.push('brigou com você');
  if (c === 'ex') out.push('já namorou você');
  const briga = lista.find(o => o.id !== p.id && brigados70(v, p, o)), ex = lista.find(o => o.id !== p.id && exs70(v, p, o));
  if (briga) out.push(`não fala com ${briga.nome}`);
  if (ex) out.push(`já foi casal com ${ex.nome}`);
  if (par?.id === p.id) out.push('sua parceria');
  if (anosDe(v, p) >= 75) out.push(`${anosDe(v, p)} anos, cansa cedo`);
  if (anosDe(v, p) < 13) out.push(`${anosDe(v, p)} anos`);
  if (p.municipioId !== v.moradia.municipioId) out.push('vem de outra cidade');
  return cap70(out.join('; ')) || (v.vinculos[p.id].parentesco ? 'Família' : 'Amizade');
}
/** Uma lista de partida: a família de perto e os amigos, sem quem está brigado. */
export const sugeridos70 = (v: Vida, tipo?: Motivo70): string[] => convidaveis70(v, tipo).filter(p => !comigo70(v, p)).slice(0, 8).map(p => p.id);
/** Três mesas, em roda. */
export const distribuir70 = (ids: string[]): string[][] => [0, 1, 2].map(m => ids.filter((_, k) => k % 3 === m));

/** Quem da família de perto vai saber da festa por outra pessoa. */
export const esquecidos70 = (v: Vida, ids: string[], tipo?: Motivo70): Pessoa[] => tipo === 'nada' ? [] : (tipo === 'turma' ? turma70(v) : convidaveis70(v, tipo)).filter(p => !ids.includes(p.id) && v.vinculos[p.id].proximidade >= 45 && (['mae', 'pai', 'filho', 'irmao'].includes(v.vinculos[p.id].parentesco ?? '') || v.vinculos[p.id].romance?.estagio === 'casamento' || v.vinculos[p.id].estagio === 'amigo_proximo')).slice(0, 4);
export function avisosDasMesas70(v: Vida, mesas: string[][], extras: ExtraDaFesta70[]): string[] {
  const out: string[] = [], par = parceiro(v)?.p;
  mesas.forEach((ids, k) => {
    const g = ids.map(id => v.pessoas[id]).filter(Boolean);
    for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) {
      if (brigados70(v, g[i], g[j])) out.push(`${g[i].nome} e ${g[j].nome} não se falam e estão na mesma mesa.`);
      else if (exs70(v, g[i], g[j])) out.push(`${g[i].nome} e ${g[j].nome} já foram um casal e estão na mesma mesa.`);
      else if (par && ((g[i].id === par.id && comigo70(v, g[j]) === 'ex') || (g[j].id === par.id && comigo70(v, g[i]) === 'ex'))) out.push(`${par.nome} vai sentar com quem já namorou você.`);
    }
    if (k === 2 && extras.includes('banda')) for (const p of g) if (anosDe(v, p) >= 70) out.push(`${p.nome} vai ficar ao lado da banda.`);
  });
  return out;
}

export const custoDaFesta70 = (v: Vida, lugar: Lugar70, extras: ExtraDaFesta70[], gente: number): number => preco70(v, LUGARES70[lugar].preco + gente * POR_PESSOA70 + extras.reduce((s, x) => s + EXTRAS70[x].preco, 0));
export const lugaresDaFesta70 = (v: Vida): Lugar70[] => (Object.keys(LUGARES70) as Lugar70[]).filter(l => l !== 'casa' || v.moradia.tipo !== 'republica');

/* ------------------------------------------------------------------ as ações */

export function dispFesta70(v: Vida, op: OpFesta70): Veredito {
  const nao = presoOuMenor70(v, idade(v), 14);
  if (nao) return nao;
  const x = v.festa70;
  if (op.acao === 'cena') {
    const c = x?.dia?.cenas.find(k => k.id === op.id && !k.feito), o = c && opcoesDaCena(v, x!.dia!, c).find(k => k.id === op.opcao);
    if (!o) return bloqueio('impossivel', 'A festa já seguiu.');
    return podePagar70(v, (o.e.custo ?? 0) > 0 ? preco70(v, o.e.custo!) : 0);
  }
  if (x?.dia?.t === v.t || x?.passadas.some(p => p.t === v.t)) return bloqueio('incompativel', 'Uma festa por ano.');
  if (naEstrada70(v)) return bloqueio('incompativel', 'Você está na estrada.');
  const m = motivosDaFesta70(v).find(k => k.chave === op.motivo);
  if (!m) return bloqueio('impossivel', 'Esse motivo já passou.');
  const l = LUGARES70[op.lugar], ids = op.mesas.flat();
  if (!l || !lugaresDaFesta70(v).includes(op.lugar) || op.extras.some(e => !EXTRAS70[e]) || op.mesas.length > 3) return bloqueio('impossivel', 'Escolha o lugar da festa.');
  const podem = new Set(convidaveis70(v, m.tipo).map(p => p.id));
  if (new Set(ids).size !== ids.length || ids.some(id => !podem.has(id))) return bloqueio('impossivel', 'Alguém da lista não pode mais ser convidado.');
  if (ids.length < 3) return bloqueio('requisito', 'Falta gente: pelo menos 3 pessoas.');
  if (ids.length > l.cabem) return bloqueio('requisito', `${l.nome}, cabem ${l.cabem} pessoas.`);
  return podePagar70(v, Math.max(0, custoDaFesta70(v, op.lugar, op.extras, ids.length) - m.verba));
}

function contexto(v: Vida, d: DiaDaFesta70, a?: string, b?: string): CtxFesta70 {
  const P = (id: string) => v.pessoas[id], pa = a ? P(a) : undefined, pb = b ? P(b) : undefined, vieram = d.vieram.map(P).filter(p => p?.vivo);
  return {
    v, a: pa, b: pb, A: pa?.nome ?? '', B: pb?.nome ?? '', vieram, mesas: d.mesas.map(m => m.filter(id => d.vieram.includes(id)).map(P).filter(p => p?.vivo)), lugar: d.lugar, extras: d.extras,
    motivo: d.motivo.charAt(0).toLowerCase() + d.motivo.slice(1), brigados: (x, y) => brigados70(v, x, y), exs: (x, y) => exs70(v, x, y), comigo: p => comigo70(v, p), anos: p => anosDe(v, p), familia: p => !!v.vinculos[p.id]?.parentesco || moraCom(v).includes(p),
    par: parceiro(v)?.p, livre: p => livrePara(v, p)
  };
}
const modelo = (id: string) => CENAS70.find(c => c.id === id);
const opcoesDaCena = (v: Vida, d: DiaDaFesta70, c: CenaViva70): OpcaoFesta70[] => modelo(c.id)?.opcoes(contexto(v, d, c.a, c.b)) ?? [];
const FALA_X = (c: CtxFesta70, x: NonNullable<OpcaoFesta70['x']>): string => ({
  pazes: `${c.A} e você podem voltar a se falar, ou não.`, paz_ab: `${c.A} e ${c.B} podem se acertar, ou não.`, briga: `Você e ${c.A} rompem.`, briga_ab: `${c.A} e ${c.B} ficam mais longe.`, par_ab: `${c.A} e ${c.B} começam a sair.`
})[x];

export interface CenaNaTela70 { id: string; titulo: string; texto: string; quem: Pessoa[]; feito?: string; opcoes: { id: string; rotulo: string; efeito: string }[] }
export function cenasDaFesta70(v: Vida): CenaNaTela70[] {
  const d = v.festa70?.dia;
  if (!d) return [];
  return d.cenas.flatMap(k => {
    const m = modelo(k.id), c = contexto(v, d, k.a, k.b);
    if (!m || (k.a && !c.a) || (k.b && !c.b)) return [];
    const D = (x: string) => dupla70(x, c.a, c.b);
    return [{ id: k.id, titulo: D(m.titulo), texto: D(m.texto(c)), quem: [c.a, c.b].filter((p): p is Pessoa => !!p), feito: k.feito, opcoes: k.feito ? [] : m.opcoes(c).map(o => ({ id: o.id, rotulo: D(o.rotulo), efeito: `${o.x && !o.e.a && !o.e.b && !o.e.feliz && !o.e.estresse ? '' : `${dizer70(o.e, { a: c.A, b: c.B, todos: 'todos', laco: 'o laço com' }, preco70(v, o.e.custo ?? 0))} `}${o.x ? FALA_X(c, o.x) : ''}`.trim() })) }];
  });
}

function entreEles(v: Vida, a: Pessoa, b: Pessoa, n: number, ultimo: string): void {
  for (const [p, q] of [[a, b], [b, a]]) { const l = p.npc19?.lacos?.find(k => k.id === q.id); if (l) { l.forca = Math.max(-100, Math.min(100, l.forca + n)); if (l.forca > 0 && l.tipo === 'rivalidade') l.tipo = 'colega'; l.ultimo = ultimo; l.tUltimo = v.t; } }
}

export function fazerFesta70(v: Vida, op: OpFesta70): string {
  const x = estado(v);
  if (op.acao === 'cena') {
    const d = x.dia!, k = d.cenas.find(y => y.id === op.id)!, c = contexto(v, d, k.a, k.b), o = opcoesDaCena(v, d, k).find(y => y.id === op.opcao)!;
    const texto = aplicarCena(v, d, k, c, o);
    if (d.cenas.every(y => y.feito)) fechar(v);
    return texto;
  }
  const m = motivosDaFesta70(v).find(k => k.chave === op.motivo)!, ids = op.mesas.flat(), r = rngDe(v.id, 'festa70', v.t);
  const custo = Math.max(0, custoDaFesta70(v, op.lugar, op.extras, ids.length) - m.verba);
  gastar70(v, `Festa: ${m.titulo.charAt(0).toLowerCase()}${m.titulo.slice(1)}`, custo);
  const falta = (id: string) => { const p = v.pessoas[id]; return p.saude < 25 || r.chance(comigo70(v, p) === 'briga' ? 0.45 : p.municipioId !== v.moradia.municipioId ? 0.15 : 0.05); };
  const vieram = ids.filter(id => !falta(id));
  for (const id of ids) if (vieram.length < 2 && !vieram.includes(id)) vieram.push(id);
  const d: DiaDaFesta70 = { t: v.t, motivo: m.titulo, tipo: m.tipo, lugar: op.lugar, extras: [...new Set(op.extras)], vieram, faltaram: ids.filter(id => !vieram.includes(id)), mesas: op.mesas.map(k => [...k]), cenas: [], ficou: [], custo };
  x.dia = d; x.aberta = undefined;
  (x.usados ??= []).push(m.chave);
  if (m.tipo === 'turma') v.fatos['festa70_turma'] = v.t;
  if (m.tipo === 'bodas' && m.quem) { const anos = Math.floor((v.t - (v.vinculos[m.quem].romance?.tEstagio ?? v.t)) / 12), marco = [50, 40, 25, 10].find(k => anos >= k); if (marco) v.fatos[`bodas_${m.quem}_${marco}`] = v.t; }
  // Quem é de casa e ficou de fora fica sabendo.
  for (const p of esquecidos70(v, ids, m.tipo)) { laco70(v, p.id, -3); lembrarCom(v, p.id, 'Soube da sua festa por outra pessoa.', 'distancia', 1); d.ficou.push(`${p.nome} soube da festa por outra pessoa.`); }
  // O que acontece no dia: primeiro o que as mesas armaram, depois a festa em si. No máximo três.
  const c = contexto(v, d), cabem = CENAS70.flatMap(k => { const q = k.quem(c); return q ? [{ id: k.id, mesa: !!k.mesa, ...q }] : []; });
  const usadas = new Set<string>();
  const pegar = (lista: typeof cabem) => { const l = lista.filter(k => !d.cenas.some(y => y.id === k.id) && !(k.a && usadas.has(k.a))); if (!l.length) return; const k = r.pick(semRepetir70(l, x.vistas)); d.cenas.push({ id: k.id, a: k.a, b: k.b }); if (k.a) usadas.add(k.a); if (k.b) usadas.add(k.b); x.vistas = [...x.vistas, k.id].slice(-60); };
  // VIDA 74: a sua briga vem primeiro (a tela avisou ao montar a mesa); só há duas vagas, e outra cena podia tomar o lugar.
  pegar(cabem.filter(k => k.id === 'eu_mesa'));
  for (let k = d.cenas.length; k < 2; k++) pegar(cabem.filter(x => x.mesa));
  pegar(cabem.filter(k => !k.mesa));
  if (d.cenas.length < 2) pegar(cabem.filter(k => !k.mesa));
  const faltou = d.faltaram.map(id => v.pessoas[id].nome);
  return `A festa começou ${LUGARES70[op.lugar].onde}. ${faltou.length ? `${listaNatural(faltou)} não ${faltou.length > 1 ? 'vieram' : 'veio'}.` : 'Veio todo mundo.'}`;
}

function aplicarCena(v: Vida, d: DiaDaFesta70, k: CenaViva70, c: CtxFesta70, o: OpcaoFesta70): string {
  const r = rngDe(v.id, 'festa70', 'cena', k.id, v.t);
  if (o.e.custo) gastar70(v, 'Festa: um imprevisto', preco70(v, o.e.custo));
  humor70(v, o.e); laco70(v, k.a, o.e.a); laco70(v, k.b, o.e.b);
  if (o.e.todos) for (const id of d.vieram) laco70(v, id, o.e.todos);
  let texto = o.diz;
  if (o.x === 'pazes' && c.a) {
    const vin = v.vinculos[c.a.id];
    if (vin.ruptura ? reconciliar(v, r, c.a, vin) : r.chance(0.7)) {
      if (vin.ruptura) vin.ruptura = undefined;
      vin.conflito = undefined; vin.tensao = clamp(Math.min(vin.tensao, 30)); vin.proximidade = clamp(vin.proximidade + 5);
      d.ficou.push(`Você e ${c.A} voltaram a se falar.`);
    } else { texto = o.senao ?? texto; d.ficou.push(`${c.A} veio. As pazes ainda não.`); }
  }
  if ((o.x === 'paz_ab' || o.x === 'briga_ab') && c.a && c.b) {
    const par = `festa70_briga_${[c.a.id, c.b.id].sort().join('_')}`;
    if (o.x === 'briga_ab') { v.fatos[par] = v.t; entreEles(v, c.a, c.b, -20, 'brigaram na sua festa'); d.ficou.push(`${c.A} e ${c.B} brigaram de vez.`); }
    else if (r.chance(0.6)) { delete v.fatos[par]; entreEles(v, c.a, c.b, 60, 'fizeram as pazes na sua festa'); laco70(v, c.a.id, 4); laco70(v, c.b.id, 4); d.ficou.push(`${c.A} e ${c.B} voltaram a se falar.`); }
    else texto = o.senao ?? texto;
  }
  if (o.x === 'briga' && c.a) { const vin = v.vinculos[c.a.id]; if (!vin.ruptura) romper(v, c.a, vin, 'Brigaram no meio da festa.', 'ambos'); d.ficou.push(`Você e ${c.A} brigaram na frente de todos.`); }
  if (o.x === 'par_ab' && c.a && c.b) { d.ficou.push(`${c.A} e ${c.B} começaram a sair.`); lembrarCom(v, c.a.id, `Conheceu ${c.B} na sua festa.`, 'apoio', 1); lembrarCom(v, c.b.id, `Conheceu ${c.A} na sua festa.`, 'apoio', 1); }
  k.feito = dupla70(texto, c.a, c.b);
  return k.feito;
}

/** O fim: o que a festa deixou em quem veio e em você. */
function fechar(v: Vida): void {
  const x = estado(v), d = x.dia;
  if (!d || x.passadas.some(p => p.t === d.t)) return;
  const gente = d.vieram.filter(id => viva70(v, id)), nomes = gente.map(id => v.pessoas[id].nome);
  humor70(v, { feliz: 3 + (d.extras.includes('bolo') ? 2 : 0) + (d.extras.includes('banda') ? 1 : 0), estresse: -2 });
  for (const id of gente) {
    laco70(v, id, 2 + (d.extras.includes('telao') && v.vinculos[id].parentesco ? 2 : 0));
    if (d.extras.includes('foto')) lembrarCom(v, id, `Uma foto da festa: ${d.motivo.charAt(0).toLowerCase()}${d.motivo.slice(1)}.`, 'ritual', 1, d.t);
  }
  x.passadas = [...x.passadas, { t: d.t, motivo: d.motivo, pessoas: gente }].slice(-40);
  escrever(v, { t: d.t, texto: `Deu uma festa ${LUGARES70[d.lugar].onde}: ${d.motivo.charAt(0).toLowerCase()}${d.motivo.slice(1)}. ${nomes.length > 4 ? `Vieram ${nomes.length} pessoas` : `${nomes.length > 1 ? 'Vieram' : 'Veio'} ${listaNatural(nomes)}`}.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom', pessoas: gente.slice(0, 6), escolha: true });
}

/** O dia que ficou no meio e a festa paga que ninguém montou se resolvem sozinhos. */
registrarGanchoAntesDoAno43(v => {
  const x = v.festa70;
  if (!x) return;
  const hoje = v.t;
  if (x.dia && x.dia.t < hoje) {
    v.t = hoje - 12;
    for (const k of x.dia.cenas) if (!k.feito) { k.feito = 'A festa seguiu, e isso se resolveu sem você.'; laco70(v, k.a, -2); }
    fechar(v);
    v.t = hoje; x.dia = undefined;
  }
  const a = x.aberta;
  if (a && a.t < hoje) {
    // Com a verba paga e sem lista, a família monta a festa do jeito dela.
    const q = a.quem ? v.pessoas[a.quem] : undefined, perto = sugeridos70(v).filter(id => v.vinculos[id].parentesco || v.vinculos[id].romance).slice(0, 8);
    const motivo = a.motivo === 'meus15' ? 'Os seus quinze anos' : a.motivo === 'bodas' ? `As bodas com ${q?.nome ?? 'a família'}` : `O casamento de ${q?.nome ?? 'alguém da família'}`;
    x.passadas = [...x.passadas, { t: hoje - 12, motivo, pessoas: perto }].slice(-40);
    (x.usados ??= []).push(a.quem ? `${a.motivo}:${a.quem}` : a.motivo);
    for (const id of perto) laco70(v, id, 2);
    escrever(v, { t: hoje - 12, texto: `A família montou a festa do jeito dela: ${motivo.charAt(0).toLowerCase()}${motivo.slice(1)}.`, relevancia: 'cotidiano', tema: 'familia', tom: 'bom', pessoas: perto.slice(0, 6) });
    x.aberta = undefined;
  }
});
registrarExtra38(['festa70'], dispFesta70 as never, fazerFesta70 as never);
