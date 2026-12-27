/**
 * VIDA 72 · O ROTEIRO: como se escreve e se lê uma conversa (ou um momento) com alguém. Os textos moram em `dados/`, num
 * formato curto, uma linha por fala:
 *
 *   ## id | Assunto | condições | o que se vê antes de entrar
 *   - a primeira fala da pessoa (várias linhas `-`: cada pessoa abre do jeito dela)
 *   1 tom | o que você diz            (nível 1; `2` responde à última do nível 1; `3`, à última do nível 2)
 *   = o que ela responde              (`=s`: a versão de quem é mais seco)
 *   ~ o que acontece em volta
 *   * o que ela guarda de você | como isso volta, anos depois
 *   $ custo de base    # efeito de verdade    > o que aconteceu um ano depois     (só nos momentos)
 *
 * No texto: [masculino|feminino] concorda com a pessoa, <masculino|feminino> com você, {coisa} é um fato da vida. Um fato
 * que não existe (o filho de quem não tem filho) tira a conversa da lista: nada é inventado. O que não existia na época
 * também a tira (`anacronismosNoTexto`).
 */
import type { Pessoa, Vida, Vinculo } from '../tipos';
import { filhos, idade, idadePessoa, irmaos, mae, pai, parceiro } from '../nucleo';
import { flex, ge } from '../texto';
import { anoDe } from '../tempo';
import { hashMisturado } from '../rng';
import { municipio } from '../dados/lugares';
import { paisDaVida } from '../mundo/vida';
import { anacronismosNoTexto } from '../eras/base/anacronismos';
import { gostosDaPessoa, tem } from '../sistemas/jeito';
import { moraJunto } from '../sistemas/vinculos';
import { faixaDaCasa58 } from '../sistemas/posse58';
import { situacaoDoParente72 } from '../sistemas/parentes72';

export type Tom72 = 'ouvir' | 'abrir' | 'brincar' | 'franco' | 'apoiar' | 'limite' | 'cobrar' | 'desviar' | 'perdoar' | 'agradecer';
export const NOME_TOM72: Record<Tom72, string> = {
  ouvir: 'Escutar', abrir: 'Se abrir', brincar: 'Brincar', franco: 'Ser franco', apoiar: 'Apoiar', limite: 'Pôr um limite', cobrar: 'Cobrar', desviar: 'Mudar de assunto', perdoar: 'Deixar para trás', agradecer: 'Agradecer'
};
export type Efeito72 = 'paga' | 'curso' | 'emprego' | 'negocio' | 'porta' | 'mesada' | 'rompe' | 'paz' | 'visita' | 'saude';
export interface Ramo72 { tom: Tom72; diz: string; sobre?: string; resp: string[]; seca: string[]; cena: string[]; guarda?: string; eco?: string; custo?: number; efeito?: Efeito72; depois?: string; filhos: Ramo72[] }
export interface Roteiro72 { id: string; grupo: string; assunto: string; cond: string[]; sobre: string; abre: string[]; ramos: Ramo72[]; crus: string[] }

export function lerRoteiros72(grupo: string, texto: string): Roteiro72[] {
  const out: Roteiro72[] = [];
  let r: Roteiro72 | undefined, pilha: Ramo72[] = [];
  texto.split('\n').forEach((cru, linha) => {
    const l = cru.trim();
    if (!l) return;
    const erro = (m: string): never => { throw new Error(`roteiro ${grupo}, linha ${linha + 1}: ${m}: ${l}`); };
    if (l.startsWith('## ')) {
      const [id, assunto, cond, sobre] = l.slice(3).split(' | ').map(x => x.trim());
      if (!id || !assunto || sobre === undefined) erro('cabeçalho');
      r = { id: `${grupo}_${id}`, grupo, assunto, cond: cond ? cond.split(/\s+/) : [], sobre, abre: [], ramos: [], crus: [assunto, sobre] };
      out.push(r); pilha = [];
      return;
    }
    if (!r) return erro('fora de um roteiro');
    const marca = l.split(' ')[0], resto = l.slice(marca.length + 1).trim();
    r.crus.push(resto);
    if (marca === '-') { r.abre.push(resto); return; }
    if (/^[1-3]$/.test(marca)) {
      const n = +marca, [tom, diz, sobre] = resto.split(' | ').map(x => x.trim());
      if (!(tom in NOME_TOM72) || !diz || pilha.length < n - 1) erro('ramo');
      const novo: Ramo72 = { tom: tom as Tom72, diz, ...(sobre ? { sobre } : {}), resp: [], seca: [], cena: [], filhos: [] };
      pilha = pilha.slice(0, n - 1);
      (n === 1 ? r.ramos : pilha[n - 2].filhos).push(novo);
      pilha.push(novo);
      return;
    }
    const atual = pilha[pilha.length - 1];
    if (!atual) return erro('sem ramo');
    if (marca === '=') atual.resp.push(resto);
    else if (marca === '=s') atual.seca.push(resto);
    else if (marca === '~') atual.cena.push(resto);
    else if (marca === '*') { const [g, e] = resto.split(' | '); atual.guarda = g.trim(); if (e) atual.eco = e.trim(); }
    else if (marca === '$') atual.custo = +resto;
    else if (marca === '#') atual.efeito = resto as Efeito72;
    else if (marca === '>') atual.depois = resto;
    else erro('marca');
  });
  return out;
}

/* ------------------------------------------------------------------ os fatos */

const NEUTRO: Record<string, string> = { ele: 'elu', Ele: 'Elu', dele: 'delu', nele: 'nelu', o: 'e', do: 'de', no: 'ne', seu: 'sue', meu: 'mi', filho: 'filhe', pai: 'mãe', vô: 'vó', 'o primeiro': 'e primeire', 'o prefeito': 'e prefeite', 'o preferido': 'e preferide', 'O preferido': 'E preferide' };
const ALEATORIO = (s: string, n: number) => Math.floor(hashMisturado(s) * n) % Math.max(1, n);

/** O fato pedido, ou nada. */
export function fato72(v: Vida, p: Pessoa, vin: Vinculo, k: string): string | undefined {
  const nome = (x?: Pessoa) => (x?.vivo && x.nome && x.id !== p.id ? x.nome : undefined);
  switch (k) {
    case 'n': return p.nome;
    case 'eu': return v.eu.nome;
    case 'cidade': return municipio(v.moradia.municipioId)?.nome;
    case 'cidadeD': return municipio(p.municipioId)?.nome;
    case 'oficio': return p.renda > 0 && p.ocupacao && !/aposentad|estudante|desempregad/.test(p.ocupacao) ? p.ocupacao : undefined;
    case 'filho': return nome(filhos(v).filter(f => f.vivo).sort((a, b) => b.tNasc - a.tNasc).find(f => f.id !== p.id));
    case 'par': return nome(parceiro(v)?.p);
    case 'mae': return nome(mae(v));
    case 'pai': return nome(pai(v));
    case 'irmao': return nome(irmaos(v).filter(x => x.vivo && x.id !== p.id)[0]);
    case 'gosto': return gostosDaPessoa(p)[0];
    case 'anos': { const n = Math.floor((v.t - vin.tInicio) / 12); return n >= 3 ? String(n) : undefined; }
    case 'parD': return p.parceiroId ? nome(v.pessoas[p.parceiroId]) : undefined;
    case 'filhoD': return nome(Object.values(v.pessoas).filter(x => x.vivo && !x.especie && x.genitores?.includes(p.id) && !x.genitores.includes('eu')).sort((a, b) => b.tNasc - a.tNasc)[0]);
    case 'bicho': return Object.keys(v.vinculos).map(id => v.pessoas[id]).find(x => x?.vivo && x.especie && v.vinculos[x.id].convivio.includes('casa'))?.nome;
  }
  return undefined;
}

export function texto72(v: Vida, p: Pessoa, vin: Vinculo, t: string): string {
  const s = t.replace(/\{(\w+)\}/g, (_, k: string) => fato72(v, p, vin, k) ?? '')
    .replace(/\[([^\]|]*)\|([^\]]*)\]/g, (_, m: string, f: string) => flex(p.genero, m, f, NEUTRO[m] ?? undefined))
    .replace(/<([^>|]*)\|([^>]*)>/g, (_, m: string, f: string) => flex(ge(v), m, f, NEUTRO[m] ?? undefined));
  return s;
}

/* ------------------------------------------------------------------ quando cabe */

const luto = (v: Vida) => v.luto.some(l => v.t - (v.pessoas[l.pessoaId]?.tMorte ?? -999) <= 24);
export function cabe72(v: Vida, p: Pessoa, vin: Vinculo, r: Roteiro72): boolean {
  const ip = idadePessoa(v, p), i = idade(v), ano = anoDe(v.t);
  for (const c of r.cond) {
    const nega = c.startsWith('!'), k = nega ? c.slice(1) : c;
    const m = /^(p|e|ano|prox|dif)([+-])(\d+)$/.exec(k);
    let ok: boolean;
    if (m) {
      const x = { p: ip, e: i, ano, prox: vin.proximidade, dif: Math.abs(ip - i) }[m[1] as 'p'];
      ok = m[2] === '+' ? x >= +m[3] : x <= +m[3];
    } else ok = marca72(v, p, vin, k);
    if (ok === nega) return false;
  }
  const tudo = r.crus.join(' '), pais = paisDaVida(v), k = `${ano}:${pais}`;
  let f = FATOS.get(tudo); if (!f) FATOS.set(tudo, f = [...new Set([...tudo.matchAll(/\{(\w+)\}/g)].map(m => m[1]))]);
  if (f.some(x => !fato72(v, p, vin, x))) return false;
  // A peneira da época é a parte cara, e só depende do ano e do país.
  if (EPOCA.k !== k) EPOCA = { k, ok: new Map() };
  let ok = EPOCA.ok.get(tudo); if (ok === undefined) EPOCA.ok.set(tudo, ok = anacronismosNoTexto(tudo.replace(/[[\]<>|]/g, ' '), ano, pais).length === 0);
  return ok;
}
const FATOS = new Map<string, string[]>();
let EPOCA: { k: string; ok: Map<string, boolean> } = { k: '', ok: new Map() };
function marca72(v: Vida, p: Pessoa, vin: Vinculo, k: string): boolean {
  const n = p.npc19;
  switch (k) {
    case 'longe': return p.municipioId !== v.moradia.municipioId;
    case 'casa': return moraJunto(vin);
    case 'trab': return !!v.trabalho.atual;
    case 'aposentado': return /aposentad/.test(p.ocupacao ?? '');
    case 'trabalha': return !!fato72(v, p, vin, 'oficio');
    case 'desempregado': return /desempregad/.test(p.ocupacao ?? '');
    case 'anos': return !!fato72(v, p, vin, 'anos');
    case 'temfilho': return filhos(v).some(f => f.vivo);
    case 'par': return !!parceiro(v);
    case 'ele': return p.genero === 'masculino';
    case 'ela': return p.genero === 'feminino';
    case 'viuvo': return !p.parceiroId && ip72(v, p) >= 50 && Object.values(v.pessoas).some(x => !x.vivo && !x.especie && (p.genitores ?? []).indexOf(x.id) < 0 && mesmosFilhos(v, p, x));
    case 'doente': return p.saude < 45 || (p.condicoes ?? []).some(c => c.diagnosticada && c.gravidade >= 2);
    case 'luto': return luto(v);
    case 'tenso': return vin.tensao >= 30 || !!vin.conflito;
    case 'rica': return faixaDaCasa58(v) >= 3;
    case 'apertada': return faixaDaCasa58(v) === 0;
    case 'pobre': return situacaoDoParente72(v, p) === 'aperto';
    case 'folgado': return situacaoDoParente72(v, p) === 'folga';
    case 'divida': return (n?.divida ?? 0) > 0 && p.aperto?.tipo === 'dinheiro' && !p.aperto.resolvido;
    case 'negocio': return !!n?.negocio;
    case 'solteiro': return !p.parceiroId && !(vin.romance && vin.romance.estagio !== 'ex');
    case 'pai': return Object.values(v.pessoas).some(x => x.genitores?.includes(p.id) && x.vivo);
    case 'separado': return p.aperto?.tipo === 'separacao' && v.t - p.aperto.t <= 36;
    case 'orgulhoso': return tem(p, 'reservado') || tem(p, 'rancoroso') || p.temperamento.responsabilidade > 0.35;
    case 'casados': return vin.romance?.estagio === 'casamento';
  }
  if (k.startsWith('meta:')) return n?.meta === k.slice(5);
  if (k.startsWith('gosto:')) return (gostosDaPessoa(p) as string[]).includes(k.slice(6));
  if (k.startsWith('traco:')) return tem(p, k.slice(6) as never);
  throw new Error(`condição desconhecida: ${k}`);
}
const ip72 = idadePessoa;
const mesmosFilhos = (v: Vida, a: Pessoa, b: Pessoa) => a.id !== b.id && Object.values(v.pessoas).some(x => x.genitores?.includes(a.id) && x.genitores.includes(b.id));

/* ------------------------------------------------------------------ ler uma conversa */

/** Quem é mais seco responde na versão seca, quando há. */
export const seco72 = (p: Pessoa) => p.temperamento.afabilidade < -0.05;
export interface Fala72 { q: 'eu' | 'pessoa' | 'cena'; t: string }
const escolhe = (l: string[], s: string) => l[ALEATORIO(s, l.length)];

export function abertura72(v: Vida, p: Pessoa, vin: Vinculo, r: Roteiro72): Fala72[] {
  return r.abre.length ? [{ q: 'pessoa', t: texto72(v, p, vin, escolhe(r.abre, `${p.id}:${r.id}`)) }] : [];
}
export function respostaDo72(v: Vida, p: Pessoa, vin: Vinculo, r: Roteiro72, ramo: Ramo72): Fala72[] {
  const l = ramo.seca.length && (seco72(p) || !ramo.resp.length) ? ramo.seca : ramo.resp;
  return [...(l.length ? [{ q: 'pessoa' as const, t: texto72(v, p, vin, escolhe(l, `${p.id}:${r.id}:${ramo.diz}`)) }] : []), ...ramo.cena.map(t => ({ q: 'cena' as const, t: texto72(v, p, vin, t) }))];
}
/** O ramo a que o caminho leva (`[1, 0]`: a segunda opção, depois a primeira). */
export function ramoEm72(r: Roteiro72, caminho: readonly number[]): Ramo72 | undefined {
  let l = r.ramos, x: Ramo72 | undefined;
  for (const k of caminho) { x = l[k]; if (!x) return undefined; l = x.filhos; }
  return x;
}
