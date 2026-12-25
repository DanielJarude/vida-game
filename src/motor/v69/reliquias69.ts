/**
 * VIDA 69 · OBJETOS COM HISTÓRIA. O relógio do avô, o anel da avó: um objeto que passa de mão em mão e guarda quem usou e
 * o que viveu com ele. Enquanto você usa, os marcos da sua vida ficam escritos no objeto. Dá para entregar a um filho em
 * vida, deixar para a herança ou vender (e a família não esquece).
 *
 * O objeto de família não é um bem do inventário: vale pela história. Estado: `v.reliquias69` (opcional).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom } from '../nucleo';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { economiaLocal } from '../dados/lugares';
import { itemEstilo } from '../dados/estilo';
import { lancar } from '../sistemas/extrato';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';

export type TipoReliquia69 = 'relogio' | 'anel' | 'broche' | 'caneta' | 'medalha' | 'camera';
export interface Dono69 { nome: string; de: number; ate?: number }
export interface Reliquia69 {
  id: string; tipo: TipoReliquia69; nome: string; preco: number;
  /** De quem foi, do primeiro ao de agora (os anos do calendário). */
  donos: Dono69[];
  /** O que o objeto viu. */
  viu: { ano: number; com: string; texto: string }[];
  usando?: boolean;
  /** Já entregue a um filho: a pessoa. */
  com?: string;
  vendida?: number;
}
export type OpReliquia69 = { o: 'reliquia69'; acao: 'usar' | 'guardar' | 'vender'; id: string } | { o: 'reliquia69'; acao: 'entregar'; id: string; pessoa: string } | { o: 'reliquia69'; acao: 'marcar'; item: string };

export const RELIQUIAS69: Record<TipoReliquia69, { nome: string; artigo: 'o' | 'a'; preco: number; desde: number; veio: string }> = {
  relogio: { nome: 'relógio de pulso', artigo: 'o', preco: 1800, desde: 1925, veio: 'comprado com o primeiro salário' },
  anel: { nome: 'anel de pedra azul', artigo: 'o', preco: 2400, desde: 1700, veio: 'presente de casamento' },
  broche: { nome: 'broche de prata', artigo: 'o', preco: 700, desde: 1700, veio: 'comprado numa viagem' },
  caneta: { nome: 'caneta-tinteiro', artigo: 'a', preco: 600, desde: 1890, veio: 'presente de formatura' },
  medalha: { nome: 'medalha de prata', artigo: 'a', preco: 500, desde: 1700, veio: 'ganha ainda na infância' },
  camera: { nome: 'câmera fotográfica antiga', artigo: 'a', preco: 1500, desde: 1930, veio: 'comprada em segunda mão' }
};
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const o = (x: Reliquia69) => `${RELIQUIAS69[x.tipo].artigo} ${x.nome}`;
/** As que estão com você. */
export const reliquias69De = (v: Vida): Reliquia69[] => (v.reliquias69 ?? []).filter(x => !x.com && x.vendida === undefined);
export const reliquiasEntregues69 = (v: Vida): Reliquia69[] => (v.reliquias69 ?? []).filter(x => !!x.com && x.vendida === undefined);
/** Vale mais com os anos e com as mãos por que passou, sem virar fortuna. */
export const valorDaReliquia69 = (v: Vida, x: Reliquia69): number => Math.round(x.preco * economiaLocal(v.moradia.municipioId).custo * (1 + Math.min(1.5, (anoDe(v.t) - x.donos[0].de) / 100)) / 10) * 10;
export const herdeirosDaReliquia69 = (v: Vida): Pessoa[] => filhos(v).filter(p => p.vivo && idadePessoa(v, p) >= 12 && !v.vinculos[p.id]?.ruptura);
/** O acessório seu, com dez anos de uso, que pode virar objeto de família. */
export const candidatos69 = (v: Vida): { id: string; nome: string }[] => (v.eu.estilo?.itens ?? []).filter(i => itemEstilo(i.itemId)?.categoria === 'acessorio' && /rel[oó]gio|anel|colar|alian[cç]a|pulseira|brinco|broche/i.test(itemEstilo(i.itemId)!.nome) && (v.t - i.t >= 120 || i.memoria?.origem === 'heranca')).slice(0, 6).map(i => ({ id: i.id, nome: itemEstilo(i.itemId)!.nome }));

export function dispReliquia69(v: Vida, op: OpReliquia69): Veredito {
  if (op.acao === 'marcar') return !candidatos69(v).some(c => c.id === op.item) ? bloqueio('impossivel', 'Precisa ser um acessório seu há dez anos ou herdado.') : reliquias69De(v).length >= 6 ? bloqueio('incompativel', 'Seis objetos de família já é muito para cuidar.') : PERMITIDO;
  const x = reliquias69De(v).find(y => y.id === op.id);
  if (!x) return bloqueio('impossivel', 'Esse objeto não está com você.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  if (op.acao === 'usar') return x.usando ? bloqueio('incompativel', 'Você já usa.') : PERMITIDO;
  if (op.acao === 'guardar') return x.usando ? PERMITIDO : bloqueio('incompativel', 'Já está na gaveta.');
  if (op.acao === 'vender') return idade(v) < 18 ? bloqueio('impossivel', 'A partir dos 18.') : PERMITIDO;
  const para = 'pessoa' in op ? op.pessoa : '';
  return herdeirosDaReliquia69(v).some(p => p.id === para) ? PERMITIDO : bloqueio('impossivel', 'Só para um filho ou uma filha a partir dos 12 anos.');
}

export function fazerReliquia69(v: Vida, op: OpReliquia69): string {
  const ano = anoDe(v.t);
  if (op.acao === 'marcar') {
    const itens = v.eu.estilo!.itens, i = itens.find(y => y.id === op.item)!, it = itemEstilo(i.itemId)!, antes = i.memoria?.origem === 'heranca' ? i.memoria.de : undefined;
    v.eu.estilo!.itens = itens.filter(y => y.id !== i.id);
    const x: Reliquia69 = { id: `r69_${i.id}`, tipo: /rel[oó]gio/i.test(it.nome) ? 'relogio' : /anel|alian/i.test(it.nome) ? 'anel' : 'broche', nome: it.nome.toLowerCase(), preco: Math.max(100, i.preco || it.preco), donos: [...(antes ? [{ nome: antes, de: anoDe(i.t), ate: ano }] : []), { nome: v.eu.nome, de: antes ? ano : anoDe(i.t) }], viu: [] };
    (v.reliquias69 ??= []).push(x);
    return `${cap(x.nome)}: agora é da família, e guarda o que viver com você.`;
  }
  const x = reliquias69De(v).find(y => y.id === op.id)!;
  switch (op.acao) {
    case 'usar': for (const y of reliquias69De(v)) if (y.tipo === x.tipo) y.usando = undefined; x.usando = true; return `Você passou a usar ${o(x)}${x.donos.length > 1 ? ` que foi de ${x.donos[x.donos.length - 2].nome}` : ''}.`;
    case 'guardar': x.usando = undefined; return `${cap(o(x))} foi para a gaveta.`;
    case 'vender': {
      const valor = valorDaReliquia69(v, x), dono = x.donos[x.donos.length - 1];
      x.vendida = v.t; x.usando = undefined; dono.ate = ano;
      v.financas.conta += valor; lancar(v, `Venda: ${x.nome}`, 'escolha', valor);
      const antigos = x.donos.length > 1;
      if (antigos) for (const p of filhos(v)) if (p.vivo && idadePessoa(v, p) >= 12 && v.vinculos[p.id]) { v.vinculos[p.id].tensao = clamp(v.vinculos[p.id].tensao + 6); lembrarCom(v, p.id, `Você vendeu ${o(x)} da família.`, 'conflito', 2); }
      escrever(v, { texto: `Vendeu ${o(x)}${antigos ? ` que foi de ${x.donos[0].nome}` : ''}.`, relevancia: 'biografia', tema: 'familia', tom: (antigos ? 'ruim' : 'neutro') });
      return antigos ? 'Vendido. Quem comprou não perguntou de quem era.' : 'Vendido.';
    }
    case 'entregar': {
      const p = v.pessoas[op.pessoa];
      x.com = p.id; x.usando = undefined; x.donos[x.donos.length - 1].ate = ano; x.donos.push({ nome: p.nome, de: ano });
      const vin = v.vinculos[p.id];
      vin.proximidade = clamp(vin.proximidade + 8); vin.confianca = clamp(vin.confianca + 4);
      lembrarCom(v, p.id, `Recebeu de você ${o(x)} da família.`, 'apoio', 3);
      escrever(v, { texto: `Entregou a ${p.nome} ${o(x)}${x.donos.length > 2 ? ` que foi de ${x.donos[0].nome}` : ''}.`, relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [p.id] });
      return `${p.nome} ficou um tempo olhando antes de agradecer.`;
    }
  }
}

function receber(v: Vida, p: Pessoa, tipo: TipoReliquia69, morreu: boolean): void {
  const d = RELIQUIAS69[tipo], ano = anoDe(v.t), nasceu = anoDe(p.tNasc);
  const inicio = Math.max(d.desde, nasceu + (tipo === 'medalha' ? 8 : 22));
  const x: Reliquia69 = { id: `r69_${v.t}_${tipo}`, tipo, nome: d.nome, preco: d.preco, donos: [{ nome: p.nome, de: Math.min(ano, inicio), ate: ano }, { nome: v.eu.nome, de: ano }], viu: [{ ano: Math.min(ano, inicio), com: p.nome, texto: `${cap(d.veio)}.` }] };
  (v.reliquias69 ??= []).push(x);
  v.fatos['reliquia69'] = v.t;
  escrever(v, { texto: morreu ? `${p.nome} deixou para você ${o(x)}.` : `${p.nome} deu a você ${o(x)}: "Fica melhor em você."`, relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [p.id] });
  if (!morreu) { v.vinculos[p.id].proximidade = clamp(v.vinculos[p.id].proximidade + 4); lembrarCom(v, p.id, `Deu a você ${o(x)}.`, 'apoio', 2); }
}

export function anoDasReliquias69(v: Vida): void {
  const r = rngDe(v.id, 'reliquias69', v.t), ano = anoDe(v.t);
  // A primeira vem de um avô, de uma avó, da mãe ou do pai: em vida, quando a idade chega; ou como lembrança.
  if (v.fatos['reliquia69'] === undefined && idade(v) >= 12) {
    const velhos = Object.values(v.vinculos).filter(x => ['avo', 'mae', 'pai'].includes(x.parentesco ?? '') && x.proximidade >= 40 && !x.ruptura && !!v.pessoas[x.pessoaId]);
    const tipos = (Object.keys(RELIQUIAS69) as TipoReliquia69[]);
    for (const x of velhos) {
      const p = v.pessoas[x.pessoaId], morreu = !p.vivo && p.tMorte !== undefined && v.t - p.tMorte <= 12;
      if (morreu || (p.vivo && idadePessoa(v, p) >= 68 && x.proximidade >= 55 && idade(v) >= 15 && r.chance(0.2))) { receber(v, p, r.pick(tipos), morreu); break; }
    }
  }
  for (const x of v.reliquias69 ?? []) {
    if (x.vendida !== undefined) continue;
    // Quem recebeu morreu antes de você: o objeto volta.
    if (x.com && v.pessoas[x.com] && !v.pessoas[x.com].vivo) {
      const p = v.pessoas[x.com];
      x.com = undefined; x.donos[x.donos.length - 1].ate = ano; x.donos.push({ nome: v.eu.nome, de: ano });
      escrever(v, { texto: `${cap(o(x))} que você tinha dado a ${p.nome} voltou para as suas mãos.`, relevancia: 'biografia', tema: 'familia', tom: 'ruim', pessoas: [p.id] });
      continue;
    }
    if (!x.usando || x.com) continue;
    const marco = v.biografia.filter(e => e.relevancia === 'marco' && e.t > v.t - 12 && e.t <= v.t).pop();
    if (marco && x.viu.length < 24 && !x.viu.some(y => y.texto === marco.texto)) x.viu.push({ ano: anoDe(marco.t), com: v.eu.nome, texto: marco.texto });
  }
}

registrarExtra38(['reliquia69'], dispReliquia69 as never, fazerReliquia69 as never);
registrarGanchoDoAno39(anoDasReliquias69);
