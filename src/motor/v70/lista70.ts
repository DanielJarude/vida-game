/**
 * VIDA 70 · A LISTA ANTES DE MORRER: a partir dos 60, ou diante de uma doença grave. Os itens saem da vida real e se
 * riscam sozinhos quando acontecem (`sistemas/verificar70`). Alguns levam a um lugar do jogo; outros abrem uma cena.
 * O que ficar por fazer pode passar a um filho, que cumpre depois.
 *
 * Estado: `v.lista70` (opcional).
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, vinculosVivos } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { economiaLocal } from '../dados/lugares';
import { dinheiro } from '../texto';
import { pagar, vereditoDePagar } from '../sistemas/dinheiro';
import { lancar } from '../sistemas/extrato';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { PASSA_NA_LISTA70 } from '../sistemas/legado70';
import { doencaGrave70 } from '../sistemas/verificar70';
import { modelo70, MODELOS70, type ItemLista70, type Modelo70, type OpCena70 } from './dadosLista70';

export type { ItemLista70 } from './dadosLista70';
export interface Lista70 {
  desde: number; itens: ItemLista70[];
  /** Quem vai cumprir o que ficar por fazer. */
  passa?: string;
  /** As cenas vividas no ano. */
  cenas?: { t: number; n: number };
  completa?: number;
  /** O que alguém da família deixou por fazer. */
  herdada?: { de: string; itens: { texto: string; feito?: number }[] };
}
export type OpLista70 =
  | { o: 'lista70'; acao: 'comecar' }
  | { o: 'lista70'; acao: 'escrever'; id: string }
  | { o: 'lista70'; acao: 'riscar'; id: string }
  | { o: 'lista70'; acao: 'viver'; id: string; op: number }
  | { o: 'lista70'; acao: 'passar'; pessoa: string }
  | { o: 'lista70'; acao: 'cumprir'; n: number };

export const MAXIMO70 = 7, CENAS_NO_ANO70 = 2, INICIO70 = 60;
export const podeLista70 = (v: Vida): boolean => !v.morte && (idade(v) >= INICIO70 || (idade(v) >= 12 && doencaGrave70(v)));

/** O que ainda cabe nesta vida, na ordem em que a lista propõe. */
export function propostas70(v: Vida): { m: Modelo70; texto: string; alvo?: string }[] {
  const ja = new Set(v.lista70?.itens.map(i => i.id)), r = rngDe(v.id, 'lista70', 'ordem', v.eu.tNasc);
  return MODELOS70.map(m => ({ m, n: r.next() - (m.alvo ? 0.25 : 0) - (m.id === 'pazes' ? 1 : 0) }))
    .filter(({ m }) => !ja.has(m.id) && m.quando(v)).sort((a, b) => a.n - b.n)
    .flatMap(({ m }) => { const p = m.alvo?.(v); return m.alvo && !p ? [] : [{ m, texto: m.texto(v, p!), ...(p ? { alvo: p.id } : {}) }]; });
}
function novo(v: Vida, x: { m: Modelo70; texto: string; alvo?: string }): ItemLista70 {
  return { id: x.m.id, texto: x.texto, sobre: x.m.sobre, base: x.m.base?.(v) ?? 0, ...(x.alvo ? { alvo: x.alvo } : {}) };
}
/** Feito de verdade: já riscado, ou o estado de agora confirma. */
export const feito70 = (v: Vida, i: ItemLista70): boolean => !!i.feito || !!modelo70(i.id)?.feito?.(v, i);
/** Não dá mais: a pessoa do item já não está. */
export const perdido70 = (v: Vida, i: ItemLista70): boolean => !feito70(v, i) && !!i.alvo && !v.pessoas[i.alvo]?.vivo;
export const abertos70 = (v: Vida): ItemLista70[] => (v.lista70?.itens ?? []).filter(i => !feito70(v, i) && !perdido70(v, i));
export const custoDaCena70 = (v: Vida, o: OpCena70): number => Math.round(o.custo * economiaLocal(v.moradia.municipioId).custo / 10) * 10;
export const efeitoDaCena70 = (v: Vida, o: OpCena70): string => {
  const c = custoDaCena70(v, o);
  return [c ? dinheiro(c) : 'De graça', `ânimo +${o.h}`, ...(o.s ? [`estresse −${Math.abs(o.s)}`] : []), ...(o.prox ? [`${o.todos ? 'laço com a família' : 'laço'} +${o.prox}`] : [])].join(' · ');
};
export const cenaDe70 = (i: ItemLista70) => modelo70(i.id)?.cena;
/** Quem pode receber o que ficar por fazer. */
export const quemCumpre70 = (v: Vida) => filhos(v).filter(p => !!p.nome && idadePessoa(v, p) >= 16 && !v.vinculos[p.id].ruptura && v.vinculos[p.id].proximidade >= 25);
export const passaveis70 = (v: Vida): ItemLista70[] => abertos70(v).filter(i => !!PASSA_NA_LISTA70[i.id]);

export function dispLista70(v: Vida, op: OpLista70): Veredito {
  const l = v.lista70;
  if (op.acao === 'cumprir') {
    const x = l?.herdada?.itens[op.n];
    return !x ? bloqueio('impossivel', 'Isso não está na lista.') : x.feito !== undefined ? bloqueio('incompativel', 'Já está feito.') : idade(v) < 16 ? bloqueio('impossivel', 'A partir dos 16 anos.') : v.justica?.prisao ? bloqueio('impossivel', 'Daqui de dentro, não dá.') : l!.herdada!.itens.some(y => y.feito === v.t) ? bloqueio('incompativel', 'Um por ano. O próximo fica para o ano que vem.') : PERMITIDO;
  }
  if (!podeLista70(v)) return bloqueio('impossivel', `A partir dos ${INICIO70} anos.`);
  if (op.acao === 'comecar') return l?.itens.length ? bloqueio('incompativel', 'A lista já existe.') : PERMITIDO;
  if (!l) return bloqueio('requisito', 'Comece a lista primeiro.');
  if (op.acao === 'escrever') return abertos70(v).length >= MAXIMO70 ? bloqueio('incompativel', `Já são ${MAXIMO70} por fazer. Risque um antes.`) : propostas70(v).some(x => x.m.id === op.id) ? PERMITIDO : bloqueio('impossivel', 'Isso já não cabe na lista.');
  if (op.acao === 'passar') return !passaveis70(v).length ? bloqueio('requisito', 'Nada do que falta pode ser feito por outra pessoa.') : l.passa === op.pessoa ? bloqueio('incompativel', 'Já está combinado.') : quemCumpre70(v).some(p => p.id === op.pessoa) ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa não pode.');
  const i = l.itens.find(x => x.id === op.id);
  if (!i) return bloqueio('impossivel', 'Isso não está na lista.');
  if (feito70(v, i)) return bloqueio('incompativel', 'Já está feito.');
  if (op.acao === 'riscar') return PERMITIDO;
  const o = cenaDe70(i)?.ops[op.op];
  if (!o) return bloqueio('impossivel', 'Isso não se resolve aqui.');
  if (perdido70(v, i)) return bloqueio('impossivel', `${v.pessoas[i.alvo!]?.nome ?? 'Essa pessoa'} já não está aqui.`);
  if (v.justica?.prisao) return bloqueio('impossivel', 'Daqui de dentro, não dá.');
  if (l.cenas?.t === v.t && l.cenas.n >= CENAS_NO_ANO70) return bloqueio('incompativel', 'Por este ano, já foram duas. O resto fica para o próximo.');
  const c = custoDaCena70(v, o);
  return c ? vereditoDePagar(v, c) : PERMITIDO;
}

function riscar(v: Vida, i: ItemLista70, como?: string): void {
  i.feito = { t: v.t, ...(como ? { como } : {}) };
  escrever(v, { texto: `Da lista: ${i.texto.charAt(0).toLowerCase()}${i.texto.slice(1)}. ${como ?? 'Feito.'}`, relevancia: 'biografia', tema: 'escolha', tom: 'bom', ...(i.alvo && v.pessoas[i.alvo] ? { pessoas: [i.alvo] } : {}) });
  const l = v.lista70!;
  if (l.completa === undefined && l.itens.length >= 3 && l.itens.every(x => !!x.feito)) {
    l.completa = v.t; v.mente.felicidade = clamp(v.mente.felicidade + 6);
    escrever(v, { texto: 'Riscou o último item da lista. O papel ficou na gaveta, dobrado em quatro.', relevancia: 'marco', tema: 'escolha', tom: 'bom' });
  }
}

export function fazerLista70(v: Vida, op: OpLista70): string {
  if (op.acao === 'comecar') {
    const l = (v.lista70 ??= { desde: v.t, itens: [] });
    l.desde = v.t; l.itens = propostas70(v).slice(0, 4).map(x => novo(v, x));
    escrever(v, { texto: 'Escreveu, à mão, uma lista do que ainda queria fazer.', relevancia: 'biografia', tema: 'escolha', tom: 'neutro', escolha: true });
    return 'Quatro linhas, para começar. Dá para riscar e escrever outras.';
  }
  const l = v.lista70!;
  switch (op.acao) {
    case 'escrever': { const x = propostas70(v).find(y => y.m.id === op.id)!; l.itens.push(novo(v, x)); l.completa = undefined; return `Está escrito: ${x.texto}.`; }
    case 'riscar': { const i = l.itens.find(x => x.id === op.id)!; l.itens = l.itens.filter(x => x !== i); return `${i.texto}: saiu da lista.`; }
    case 'passar': {
      const p = v.pessoas[op.pessoa], vin = v.vinculos[op.pessoa];
      l.passa = op.pessoa; vin.proximidade = clamp(vin.proximidade + 4);
      lembrarCom(v, p.id, 'Prometeu terminar a sua lista.', 'promessa', 3);
      return `${p.nome} leu a lista, dobrou e guardou no bolso. O que faltar, fica com ${p.nome}.`;
    }
    case 'cumprir': {
      const h = l.herdada!, x = h.itens[op.n];
      x.feito = v.t; v.mente.felicidade = clamp(v.mente.felicidade + 6); v.mente.estresse = clamp(v.mente.estresse - 3);
      const fim = h.itens.every(y => y.feito !== undefined);
      const t = `Fez por ${h.de}: ${x.texto.charAt(0).toLowerCase()}${x.texto.slice(1)}.${fim ? ` Não falta mais nada na lista de ${h.de}.` : ''}`;
      escrever(v, { texto: t, relevancia: fim ? 'marco' : 'biografia', tema: 'familia', tom: 'bom', escolha: true });
      return t;
    }
    default: {
      const i = l.itens.find(x => x.id === op.id)!, o = cenaDe70(i)!.ops[op.op], c = custoDaCena70(v, o);
      if (c) { pagar(v, c); lancar(v, 'A sua lista', 'escolha', -c); }
      l.cenas = { t: v.t, n: (l.cenas?.t === v.t ? l.cenas.n : 0) + 1 };
      v.mente.felicidade = clamp(v.mente.felicidade + o.h); v.mente.estresse = clamp(v.mente.estresse + (o.s ?? 0));
      const com = i.alvo ? [i.alvo] : o.todos ? vinculosVivos(v).filter(x => !x.p.especie && !x.vin.ruptura && (x.vin.parentesco === 'filho' || x.vin.parentesco === 'neto' || x.vin.romance?.estagio === 'casamento')).map(x => x.p.id) : [];
      for (const id of com) { const vin = v.vinculos[id]; vin.proximidade = clamp(vin.proximidade + (o.prox ?? 0)); vin.tUltimoContato = v.t; }
      if (i.alvo) lembrarCom(v, i.alvo, `${i.texto}.`, 'ritual', 3);
      riscar(v, i, o.texto);
      return o.texto;
    }
  }
}

export function anoDaLista70(v: Vida): void {
  const l = v.lista70;
  if (!l || v.morte) return;
  for (const i of l.itens) if (!i.feito && modelo70(i.id)?.feito?.(v, i)) { v.mente.felicidade = clamp(v.mente.felicidade + 4); riscar(v, i); }
  if (l.passa && !quemCumpre70(v).some(p => p.id === l.passa)) l.passa = undefined;
}

registrarExtra38(['lista70'], dispLista70 as never, fazerLista70 as never);
registrarGanchoDoAno39(anoDaLista70);
