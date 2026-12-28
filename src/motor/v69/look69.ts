/** VIDA 69 · COMPRAR O LOOK: tudo o que está no provador, de uma vez e numa conta só (ou nada, se não der para pagar). */
import type { Vida } from '../tipos';
import { bloqueio, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { comprarItem, disponibilidadeComprarItem, temItem } from '../sistemas/estilo';
import { precoNaLoja } from '../sistemas/lojas';
import { vereditoDePagar } from '../sistemas/dinheiro';

/** `loja` (VIDA 73): a peça vem de outra loja — o setor inteiro num provador só. */
export interface PecaDoLook69 { itemId: string; variante?: string; marca?: string; loja?: string }
export type OpLook69 = { o: 'look69'; loja: string; pecas: PecaDoLook69[] };

/** As peças que faltam (a que já é sua não se paga de novo) e a soma delas. */
export function contaDoLook69(v: Vida, loja: string, pecas: PecaDoLook69[]): { faltam: PecaDoLook69[]; total: number } {
  const faltam = pecas.filter((p, k) => !temItem(v, p.itemId) && pecas.findIndex(x => x.itemId === p.itemId) === k);
  return { faltam, total: faltam.reduce((s, p) => s + precoNaLoja(v, { tipo: 'item', id: p.itemId }, p.marca, p.loja ?? loja), 0) };
}
registrarExtra38(['look69'], (v: Vida, op: OpLook69): Veredito => {
  const { faltam, total } = contaDoLook69(v, op.loja, op.pecas);
  if (!faltam.length || op.pecas.length > 12) return bloqueio('incompativel', 'Essas peças já são suas.');
  for (const p of faltam) { const d = disponibilidadeComprarItem(v, p.itemId, p.marca, p.loja ?? op.loja); if (d.grau !== 'permitido' && !d.dinheiro) return d; }
  return vereditoDePagar(v, total);
}, (v: Vida, op: OpLook69) => {
  const { faltam } = contaDoLook69(v, op.loja, op.pecas);
  const antes = v.eu.estilo?.itens.length ?? 0;
  for (const p of faltam) comprarItem(v, p.itemId, false, p.marca, p.loja ?? op.loja, p.variante);
  const n = (v.eu.estilo?.itens.length ?? 0) - antes;
  return `${n === 1 ? 'Uma peça comprada' : `${n} peças compradas`}, e você já saiu vestindo.`;
});
