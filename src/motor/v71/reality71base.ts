/**
 * VIDA 71 · o que os três programas têm em comum: o elenco, o sorteio (que não muda ao recarregar), a vida lá fora
 * (`dados/vidaNoReality71`) e o fim, que passa pelo mesmo caminho da VIDA 70 (dinheiro, fama e biografia uma vez só).
 */
import type { Genero, Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { amigos, filhos, idadePessoa, irmaos, moraCom, pais, parceiro, vinculosVivos } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, type Veredito } from '../plausibilidade';
import { paisDaVida, paisNatal } from '../mundo/vida';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { cap70, gastar70, humor70, laco70, podePagar70, preco70 } from '../v70/efeitos70';
import { dizer70, gente70, type Gente70 } from '../v70/dados/molde70';
import { fecharPrograma70 } from '../v70/reality70';
import { RELIQUIAS69 } from '../v69/reliquias69';
import { garantirFrente, habilidade } from '../sistemas/frentes';
import { somarAoNome } from '../sistemas/notoriedade';
import { retrato71, sortear71 } from './retrato71';
import { DEPOIS71, HAB71, type CtxDepois71, type EfDepois71 } from './dados/depois71';
import { CASOS_VIDA71, type CasoVida71, type CtxVida71, type EfVida71, type Programa71 } from './dados/vidaNoReality71';

export type { Programa71 };
export interface Gente71 { id: string; nome: string; genero: Genero; idade: number; /** O tipo, nos dados de cada programa. */ tipo: string; /** Quanto confia em você, 0 a 100. */ conf: number; fora?: number }
/** O caso da vida lá fora que está na mesa: `p` e `q` são da sua vida; `k`, do elenco. */
export interface DeFora71 { id: string; p?: string; q?: string; k: string; feito?: string }
export interface Comum71 {
  f: Programa71; n: number; ano: number; pais: string; famoso: boolean;
  /** Cada gesto soma um: o sorteio do próximo sai daqui. */ passo: number;
  elenco: Gente71[]; log: string[]; pub: number; /** O ofício e o que o emprego fez, de quando você entrou. */ oc?: string; emprego: string;
  /** O que a vida lá fora deixou para a próxima etapa. */ foco: number; tempo: number;
  fora?: DeFora71; /** `depois`: os casos do programa que ficaram na mesa. */ fim?: { lugar: number; de: number; texto: string; mudou: string[]; feito: string; depois: { id: string; op?: number }[] };
}


export const rng71 = (v: Vida, t: Pick<Comum71, 'f' | 'n' | 'ano' | 'passo'>, ...x: (string | number)[]): Rng => rngDe(v.id, 'r71', t.f, t.n, t.ano, t.passo, ...x);
export const vivos71 = (t: Comum71): Gente71[] => t.elenco.filter(p => p.fora === undefined);
export const de71 = (t: Comum71, id: string): Gente71 | undefined => t.elenco.find(p => p.id === id);
export const nome71 = (t: Comum71, id: string): string => (id === 'eu' ? 'você' : de71(t, id)?.nome ?? 'alguém');
export const lista71 = (xs: string[]): string => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
export const anota71 = (t: Comum71, texto: string): void => { t.log.unshift(texto); t.log.splice(18); };
export const confia71 = (p: Gente71 | undefined, n?: number): void => { if (p && n) p.conf = clamp(Math.round(p.conf + n)); };
export const publico71 = (t: Comum71, n?: number): void => { if (n) t.pub = clamp(Math.round(t.pub + n)); };
/** Tira alguns da lista, sem repetir, deixando por último os que a temporada passada usou. */
export function tirar71<T>(r: Rng, xs: readonly T[], n: number, chave: (x: T) => string, vistos: readonly string[]): T[] {
  const cartas = xs.map(x => ({ x, o: r.next() + (vistos.includes(chave(x)) ? 1 : 0) })).sort((a, b) => a.o - b.o);
  return cartas.slice(0, n).map(c => c.x);
}
export const vistas71 = (v: Vida): string[] => v.reality70?.vistas ?? [];
export function lembrar71(v: Vida, xs: string[]): void { const d = v.reality70; if (d) d.vistas = [...new Set([...(d.vistas ?? []), ...xs])].slice(-90); }

export function comum71<F extends Programa71>(v: Vida, f: F, famoso: boolean, trabalho: { oc?: string; tipo: string }, tipos: string[], conf: [number, number]): Comum71 & { f: F } {
  const n = (v.reality70?.passado.length ?? 0) + 1, ano = anoDe(v.t), pais = paisDaVida(v), r = rngDe(v.id, 'r71elenco', f, n, ano), usados = new Set([v.eu.nome]);
  // Nenhum nome da sua casa no elenco: o recado de "Marina" tem de ser da Marina certa.
  for (const { p } of vinculosVivos(v)) usados.add(p.nome);
  const elenco = tipos.map((tipo, k): Gente71 => { const g = gente70(r, pais, ano, r.int(20, 58), usados); return { id: `p${k}`, nome: g.nome, genero: g.genero, idade: g.idade, tipo, conf: r.int(conf[0], conf[1]) }; });
  return { f, n, ano, pais, famoso, passo: 0, elenco, log: [], pub: clamp(Math.round(famoso ? 46 + (v.notoriedade?.valor ?? 0) / 8 : 48)), ...(trabalho.oc ? { oc: trabalho.oc } : {}), emprego: trabalho.tipo, foco: 0, tempo: 0 };
}

/* ------------------------------------------------------------------ a vida lá fora */

export function ctxVida71(v: Vida, t: Comum71): CtxVida71 {
  const r = retrato71(v), meus = new Set([...filhos(v), ...vinculosVivos(v).filter(x => x.vin.parentesco === 'neto').map(x => x.p)].filter(p => p.vivo).map(p => p.id));
  const casa = r.mora.filter(m => !m.p.especie), par = parceiro(v)?.p, naCasa = new Set(moraCom(v).map(p => p.id));
  const doCuidado = casa.filter(m => meus.has(m.p.id)), perto = (p: Pessoa) => v.vinculos[p.id]?.proximidade ?? 0, maior = (xs: Pessoa[]) => [...xs].sort((a, b) => perto(b) - perto(a))[0];
  const adulto = (p: Pessoa) => p.vivo && !p.especie && idadePessoa(v, p) >= 18, ps = pais(v).filter(p => p.vivo && !naCasa.has(p.id)), irm = irmaos(v).filter(adulto), ams = amigos(v).filter(adulto), am = amigos(v, 'amigo_proximo').filter(adulto);
  const ex = vinculosVivos(v).find(x => x.vin.romance?.estagio === 'ex' && x.vin.romance.fim !== 'morte' && (x.vin.romance.tEstagio ?? 0) > v.t - 240)?.p;
  const saude = casa.find(m => m.fragil && m.p.id !== par?.id) ?? casa.find(m => m.fragil), oc = t.oc ? ocupacaoOuNula(t.oc) : undefined;
  const luto = [...v.luto].filter(l => v.t - l.t < 30 && (l.inicial ?? l.peso) >= 30).sort((a, b) => b.t - a.t)[0], perda = luto ? v.pessoas[luto.pessoaId] : undefined;
  const reliquia = v.reliquias69?.find(x => !x.com && !x.vendida), empresa = v.financas.empresas?.find(e => e.parte >= 0.4);
  const idosos = casa.filter(m => m.idade >= 75), bebe = doCuidado.find(m => m.bebe)?.p, ajuda = maior([...ps.filter(p => idadePessoa(v, p) < 75 && p.municipioId === v.moradia.municipioId), ...irm.filter(p => p.municipioId === v.moradia.municipioId && !naCasa.has(p.id)), ...am.filter(p => !naCasa.has(p.id))].filter(p => perto(p) >= 40));
  return {
    v, r, f: t.f, ...(oc ? { oc } : {}), emprego: t.emprego, bebe, crianca: doCuidado.find(m => !m.bebe && m.idade >= 4 && m.idade < 13)?.p, adolescente: doCuidado.find(m => m.idade >= 13 && m.idade < 18)?.p,
    filhoAdulto: maior(filhos(v).filter(adulto)), neto: maior(vinculosVivos(v).filter(x => x.vin.parentesco === 'neto' && idadePessoa(v, x.p) >= 5 && idadePessoa(v, x.p) < 14).map(x => x.p)),
    par, junto: !!par && naCasa.has(par.id), idoso: idosos.find(m => m.p.id !== par?.id)?.p, fragil: saude?.p, genitor: maior(ps), irmao: maior(irm), amigo: maior(ams), ...(ex ? { ex } : {}), bicho: r.bichos[0],
    ...(perda && !perda.vivo && !perda.especie ? { perda } : {}), gravida: v.processos.some(p => p.tipo === 'gestacao' && p.gestanteId === par?.id), ...(ajuda ? { ajuda } : {}),
    ...(reliquia ? { reliquia: `${RELIQUIAS69[reliquia.tipo].artigo} ${reliquia.nome}` } : {}), ...(empresa ? { empresa: empresa.nome } : {}), ...(v.educacao.matricula ? { estuda: v.educacao.matricula.instituicao } : {}),
    deve: v.financas.negativado || v.financas.dividas.length > 0, deFora: paisNatal(v) !== t.pais, segredo: (v.segredos ?? []).some(s => s.publico === undefined)
  };
}
export const caso71 = (id: string): CasoVida71 | undefined => CASOS_VIDA71.find(c => c.id === id);
export const opcoesDeFora71 = (caso: CasoVida71, c: CtxVida71) => caso.ops.map((o, k) => ({ o, k })).filter(({ o }) => !o.se || o.se(c));

/** Põe na mesa um caso que cabe nesta vida. Sem caso, segue o programa. */
export function chamarFora71(v: Vida, t: Comum71, onde: 'antes' | 'recado'): boolean {
  const c = ctxVida71(v, t), r = rng71(v, t, 'fora', onde), elenco = vivos71(t);
  const x = sortear71(v, 'reality', CASOS_VIDA71.filter(k => k.onde === onde && (!k.f || k.f.includes(t.f)) && opcoesDeFora71(k, c).length > 1), c, r);
  if (!x || !elenco.length) { t.fora = undefined; return false; }
  t.fora = { id: x.id, ...(x.p?.(c) ? { p: x.p(c)!.id } : {}), ...(x.q?.(c) ? { q: x.q(c)!.id } : {}), k: r.pick(elenco).id };
  return true;
}
/** O caso escrito com os nomes de verdade. */
export function dizerFora71(v: Vida, t: Comum71): { caso: CasoVida71; c: CtxVida71; dizer: (x: string) => string; ops: { k: number; r: string; efeito: string; custo: number }[] } | undefined {
  const caso = t.fora && caso71(t.fora.id);
  if (!caso || !t.fora) return undefined;
  const c = ctxVida71(v, t), gente: Record<string, Gente70> = {}, de = (p?: Pessoa): Gente70 | undefined => p && { nome: p.nome, sobrenome: p.sobrenome, genero: p.genero, idade: idadePessoa(v, p) };
  const p = de(v.pessoas[t.fora.p ?? '']), q = de(v.pessoas[t.fora.q ?? '']), k = de71(t, t.fora.k);
  if (p) gente.p = p; if (q) gente.q = q; if (k) gente.k = { ...k, sobrenome: '' };
  const dizer = (x: string) => cap70(dizer70(x, { gente, nomes: { empresa: c.empresa ?? 'empresa', reliquia: c.reliquia ?? '' }, ano: t.ano }));
  return { caso, c, dizer, ops: opcoesDeFora71(caso, c).map(({ o, k: n }) => ({ k: n, r: dizer(o.r), efeito: efeitoFora71(v, t, o.e, p?.nome, q?.nome), custo: o.e.d && o.e.d > 0 ? preco70(v, o.e.d) : 0 })) };
}
const GRUPO: Record<Programa71, string> = { cozinha: 'quem cozinha com você', ilha: 'o acampamento', musica: 'o elenco' };
const FOCO: Record<Programa71, [string, string]> = { cozinha: ['a sua próxima nota sobe um pouco', 'a sua próxima nota cai um pouco'], ilha: ['você dorme melhor e o corpo responde', 'você dorme mal e o corpo sente'], musica: ['a técnica sobe um pouco', 'a técnica cai um pouco'] };
const TEMPO: Record<Programa71, string> = { cozinha: 'você perde 5 minutos na próxima noite', ilha: 'você perde uma tarefa do próximo dia', musica: 'você perde um dia de ensaio' };
const temTrabalho = (v: Vida) => !!v.trabalho.atual;
export function efeitoFora71(v: Vida, t: Comum71, e: EfVida71, p?: string, q?: string): string {
  const o: string[] = [];
  if (e.d) o.push(e.d > 0 ? `custa ${fmt(preco70(v, e.d))}` : `entram ${fmt(preco70(v, e.d))}`);
  if (e.p && p) o.push(e.p > 0 ? `${p} fica mais perto de você` : `${p} sente`);
  if (e.q && q) o.push(e.q > 0 ? `${q} gosta` : `${q} não gosta`);
  if (e.foco) o.push(FOCO[t.f][e.foco > 0 ? 0 : 1]);
  if (e.tempo) o.push(TEMPO[t.f]);
  if (e.grupo) o.push(`${GRUPO[t.f]} ${e.grupo > 0 ? 'confia mais' : 'confia menos'} em você`);
  if (e.pub) o.push(e.pub > 0 ? 'o público gosta' : 'o público não gosta');
  if (e.job && temTrabalho(v)) o.push(t.emprego === 'conta' ? (e.job > 0 ? 'a clientela cresce' : 'a clientela diminui') : e.job > 0 ? 'o clima no trabalho melhora' : 'o clima no trabalho piora');
  if (e.feliz) o.push(`o ânimo ${e.feliz > 0 ? 'sobe' : 'cai'}`);
  if (e.e) o.push(`o estresse ${e.e > 0 ? 'sobe' : 'cai'}`);
  if (e.conta) o.push('o seu segredo deixa de ser segredo');
  return `${cap70(o.join('; ') || 'nada muda')}.`;
}
export function podeFora71(v: Vida, t: Comum71, op: number): Veredito {
  const x = t.fora && !t.fora.feito && dizerFora71(v, t)?.ops.find(o => o.k === op);
  return !x ? bloqueio('impossivel', 'Isso já passou.') : podePagar70(v, x.custo);
}
/** Aplica na vida e devolve o que vale para o programa (o grupo e o público já entram aqui). */
export function fazerFora71(v: Vida, t: Comum71, op: number): string {
  const d = dizerFora71(v, t)!, o = d.caso.ops[op], e = o.e;
  t.passo++;
  if (e.d) gastar70(v, `Durante o programa: ${d.dizer(d.caso.t)}`.slice(0, 60), e.d > 0 ? preco70(v, e.d) : -preco70(v, e.d));
  laco70(v, t.fora!.p, e.p); laco70(v, t.fora!.q, e.q);
  humor70(v, { ...(e.feliz ? { feliz: e.feliz } : {}), ...(e.e ? { estresse: e.e } : {}) });
  if (e.grupo) for (const p of vivos71(t)) confia71(p, e.grupo * 3);
  publico71(t, (e.pub ?? 0) * 4);
  const emp = v.trabalho.atual;
  if (e.job && emp) { if (t.emprego === 'conta') emp.clientela = clamp((emp.clientela ?? 50) + e.job); else emp.clima = clamp((emp.clima ?? 50) + e.job); }
  if (e.conta) { const s = (v.segredos ?? []).find(x => x.publico === undefined); if (s) s.publico = v.t; }
  t.foco += e.foco ?? 0; t.tempo += e.tempo ?? 0;
  t.fora!.feito = d.dizer(o.txt);
  anota71(t, `${d.dizer(d.caso.t)}. ${t.fora!.feito}`);
  return t.fora!.feito;
}

/* ------------------------------------------------------------------ o fim */


/** O lugar, o texto e o que muda na vida. O prêmio, o cachê, a fama e a biografia vêm da VIDA 70. */
export function encerrar71(v: Vida, t: Comum71, lugar: number, semana: number, texto: string, feito = ''): string {
  const r = fecharPrograma70(v, { n: t.n, formato: t.f, ano: t.ano, semana, pub: t.pub, famoso: t.famoso, elenco: t.elenco, texto }, lugar);
  t.fim = { lugar, de: t.elenco.length + 1, texto: r.texto, mudou: r.mudou, feito, depois: [] };
  const x = ctxDepois71(v, t), rr = rng71(v, t, 'depois'), bolsa = DEPOIS71.filter(d => d.f === t.f && d.quando(x));
  while (bolsa.length && t.fim.depois.length < 2) { const d = rr.weighted(bolsa, b => b.peso ?? 1)!; bolsa.splice(bolsa.indexOf(d), 1); t.fim.depois.push({ id: d.id }); }
  t.fora = undefined;
  anota71(t, texto);
  return texto;
}

export function ctxDepois71(v: Vida, t: Comum71): CtxDepois71 {
  const ord = [...t.elenco].sort((a, b) => b.conf - a.conf), ali = (t as { ali?: string[] }).ali ?? [];
  return { c: ctxVida71(v, t), lugar: t.fim?.lugar ?? 9, de: t.elenco.length + 1, pub: t.pub, perto: ord[0], longe: ord[ord.length - 1], alianca: ali.length > 0, feito: t.fim?.feito ?? '', saude: v.corpo.saude, hab: habilidade(v, HAB71[t.f]) };
}
export interface DepoisNaTela71 { id: string; t: string; x: string; feito?: string; ops: { k: number; r: string; efeito: string; custo: number }[] }
export function depois71(v: Vida, t: Comum71): DepoisNaTela71[] {
  if (!t.fim) return [];
  const x = ctxDepois71(v, t), diz = (s: string) => cap70(s.replace(/\{perto\}/g, x.perto?.nome ?? '').replace(/\{longe\}/g, x.longe?.nome ?? '').replace(/\{feito\}/g, x.feito));
  return t.fim.depois.flatMap(({ id, op }) => {
    const d = DEPOIS71.find(y => y.id === id && y.f === t.f);
    return d ? [{ id, t: diz(d.t), x: diz(d.x), ...(op !== undefined ? { feito: diz(d.ops[op].txt) } : {}), ops: d.ops.map((o, k) => ({ k, r: diz(o.r), efeito: efeitoDepois(v, t, o.e), custo: o.e.d && o.e.d > 0 ? preco70(v, o.e.d) : 0 })) }] : [];
  });
}
const APRENDE: Record<Programa71, string> = { cozinha: 'na cozinha', ilha: 'na água', musica: 'na música' };
function efeitoDepois(v: Vida, t: Comum71, e: EfDepois71): string {
  const o: string[] = [];
  if (e.d) o.push(`${e.d > 0 ? 'custa' : 'entram'} ${fmt(preco70(v, e.d))}`);
  if (e.nome) o.push(`o nome ${e.nome > 0 ? 'sobe' : 'cai'}`);
  if (e.h) o.push(`você melhora ${APRENDE[t.f]}`);
  if (e.saude) o.push('a saúde melhora');
  if (e.cria) o.push('a criança fica mais perto de você');
  if (e.job && temTrabalho(v)) o.push(`o trabalho ${e.job > 0 ? 'melhora' : 'piora'}`);
  if (e.feliz) o.push(`o ânimo ${e.feliz > 0 ? 'sobe' : 'cai'}`);
  if (e.e) o.push(`o estresse ${e.e > 0 ? 'sobe' : 'cai'}`);
  return `${cap70(o.join('; ') || 'nada muda')}.`;
}
export function podeDepois71(v: Vida, t: Comum71, id: string, op: number): Veredito {
  const x = depois71(v, t).find(d => d.id === id), o = x?.ops[op];
  return !x || !o || x.feito ? bloqueio('impossivel', 'Isso já se resolveu.') : podePagar70(v, o.custo);
}
export function fazerDepois71(v: Vida, t: Comum71, id: string, op: number): string {
  const e = DEPOIS71.find(d => d.id === id && d.f === t.f)!.ops[op].e, emp = v.trabalho.atual;
  if (e.d) gastar70(v, 'Depois do programa', e.d > 0 ? preco70(v, e.d) : -preco70(v, e.d));
  if (e.nome) somarAoNome(v, 'rede', e.nome);
  if (e.h) { const f = garantirFrente(v, HAB71[t.f]); f.habilidade = clamp(f.habilidade + e.h); f.auge = Math.max(f.auge, f.habilidade); }
  if (e.saude) v.corpo.saude = clamp(v.corpo.saude + e.saude);
  if (e.cria) { const c = ctxVida71(v, t); laco70(v, (c.crianca ?? c.neto)?.id, e.cria); }
  if (e.job && emp) { if (emp.clientela !== undefined) emp.clientela = clamp(emp.clientela + e.job); else emp.clima = clamp((emp.clima ?? 50) + e.job); }
  humor70(v, { ...(e.feliz ? { feliz: e.feliz } : {}), ...(e.e ? { estresse: e.e } : {}) });
  t.fim!.depois.find(d => d.id === id)!.op = op;
  return depois71(v, t).find(d => d.id === id)!.feito!;
}
