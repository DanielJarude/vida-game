/**
 * VIDA 69 · NEGOCIAR O VEÍCULO. Três tentativas de baixar o preço (pedir pouco costuma passar; pedir muito rende uma
 * contraproposta), o test drive, que revela o defeito do usado antes da compra, e o seu usado na troca
 * (`comprar_veiculo.troca`, em `acoes`). O piso é do anúncio e melhora um pouco com jeito para conversa.
 */
import type { Vida } from '../tipos';
import { rngDe } from '../rng';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { modeloVeiculo } from '../dados/bens';
import { ofertaDeVeiculo } from '../sistemas/mercado';
import { defeitoDoUsado69, negocioDe69, type Negocio69 } from '../sistemas/negocio69';

export const TENTATIVAS69 = 3;
export type OpCarro69 = { o: 'carro69'; fazer: 'pedir'; ofertaId: string; menos: number } | { o: 'carro69'; fazer: 'testar'; ofertaId: string };

const cem = (x: number) => Math.round(x / 100) * 100;
/** O menor preço a que o vendedor chega. Nunca aparece na tela. */
export function pisoDoVendedor69(v: Vida, o: { id: string; usado: boolean }, tabela: number): number {
  const s = rngDe(v.id, 'piso69', o.id, v.moradia.municipioId).next();
  return tabela * (o.usado ? 0.84 + s * 0.08 : 0.93 + s * 0.04);
}

function dispCarro69(v: Vida, op: OpCarro69): Veredito {
  const o = ofertaDeVeiculo(v, op.ofertaId);
  if (!o) return bloqueio('impossivel', 'Esse veículo já foi vendido.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const n = negocioDe69(v, op.ofertaId);
  if (op.fazer === 'testar') {
    if (n?.teste) return bloqueio('incompativel', 'Você já fez o test drive.');
    const m = modeloVeiculo(o.modeloId);
    return m.cnh && !v.trabalho.licencas.includes('cnh') ? bloqueio('requisito', 'Para dirigir no test drive, precisa de carteira.') : PERMITIDO;
  }
  if (n?.fim) return bloqueio('incompativel', 'A conversa sobre o preço já terminou.');
  return op.menos > 0 && op.menos <= 0.3 ? PERMITIDO : bloqueio('impossivel', 'Esse pedido não faz sentido.');
}

function fazerCarro69(v: Vida, op: OpCarro69): string {
  const o = ofertaDeVeiculo(v, op.ofertaId)!;
  // Só a cidade e o ano de hoje: as conversas de outros anúncios já não valem.
  const ano = op.ofertaId.split('-')[2];
  const todos = (v.negocios69 = Object.fromEntries(Object.entries(v.negocios69 ?? {}).filter(([id, x]) => id.split('-')[2] === ano && x.cidade === v.moradia.municipioId)));
  const n: Negocio69 = (todos[o.id] ??= { cidade: v.moradia.municipioId, tabela: o.preco, preco: o.preco, rodadas: 0 });
  if (op.fazer === 'testar') {
    n.teste = defeitoDoUsado69(v, o) ? 'defeito' : 'bom';
    if (n.teste === 'defeito') n.preco = cem(n.preco * 0.95);
    return '';
  }
  const piso = pisoDoVendedor69(v, o, n.tabela);
  const quer = n.tabela * (1 - op.menos);
  n.rodadas++;
  if (quer >= piso) { n.preco = Math.min(n.preco, cem(quer)); n.fala = '“Fechado. Mas é hoje, hein?”'; n.fim = true; return ''; }
  if (n.rodadas >= TENTATIVAS69) { n.fala = '“Já fiz o que dava. É esse o preço.”'; n.fim = true; return ''; }
  const novo = Math.min(n.preco, cem(Math.max(piso, (quer + n.preco) / 2)));
  n.fala = novo >= n.preco ? '“Menos que isso eu não consigo.”' : op.menos > 0.12 ? '“Assim você me quebra. Consigo chegar nisto aqui.”' : '“Tudo isso não dá, mas posso melhorar um pouco.”';
  n.preco = novo;
  return '';
}
registrarExtra38(['carro69'], dispCarro69, fazerCarro69);
