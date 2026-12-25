/**
 * VIDA 69 · A LISTA DE DESEJOS. O que você quer e ainda não comprou: peças, coisas e veículos, até trinta. Dá para
 * deixar a dica com a família; no aniversário, alguém que gosta de você e pode pagar às vezes aparece com o presente.
 * O que já é seu sai da lista sozinho. Estado: `v.desejos69` (opcional).
 */
import type { Pessoa, Vida, Vinculo } from '../tipos';
import type { Rng } from '../rng';
import { escrever, idade, idadePessoa, lembrarCom, vinculosVivos } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { itemEstilo } from '../dados/estilo';
import { coisa } from '../dados/coisas';
import { comprarItem, precoDoItem, temItem } from '../sistemas/estilo';
import { precoDaCoisa, receberCoisa, temCoisa } from '../sistemas/coisas';
import { precoNaLoja } from '../sistemas/lojas';
import { rendaDaOrigem } from '../sistemas/origem';
import { moraComFamiliaDeOrigem } from '../sistemas/domicilio';

export type TipoDeDesejo69 = 'item' | 'coisa' | 'veiculo';
export interface Desejo69 {
  tipo: TipoDeDesejo69;
  /** A peça, a coisa ou a versão do veículo. */
  id: string;
  t: number;
  /** De onde veio: a loja e a marca vistas (o presente vem igual). */
  loja?: string; marca?: string; variante?: string;
  /** Quando deixou a dica com a família. */
  dica?: number;
}
export type OpDesejo69 =
  | { o: 'desejo69'; fazer: 'guardar'; tipo: TipoDeDesejo69; id: string; loja?: string; marca?: string; variante?: string }
  | { o: 'desejo69'; fazer: 'tirar' | 'dica'; tipo: TipoDeDesejo69; id: string };
export const LIMITE_DE_DESEJOS69 = 30;

const meu = (v: Vida, d: Pick<Desejo69, 'tipo' | 'id'>) => d.tipo === 'item' ? temItem(v, d.id) : d.tipo === 'coisa' ? temCoisa(v, d.id)
  : v.financas.bens.some(b => b.tipo === 'veiculo' && (b.versaoId ?? b.modeloId) === d.id);
/** A lista de hoje: sem o que já é seu. */
export const desejosDe69 = (v: Vida): Desejo69[] => (v.desejos69 ?? []).filter(d => !meu(v, d));
export const desejado69 = (v: Vida, tipo: TipoDeDesejo69, id: string): boolean => (v.desejos69 ?? []).some(d => d.tipo === tipo && d.id === id);

export function precoDoDesejo69(v: Vida, d: Desejo69): number | undefined {
  if (d.tipo === 'veiculo') return undefined;
  const p = { tipo: d.tipo, id: d.id } as const;
  if (d.loja) { try { return precoNaLoja(v, p, d.marca, d.loja); } catch { /* a loja não existe mais aqui */ } }
  return d.tipo === 'item' ? precoDoItem(v, d.id) : precoDaCoisa(v, d.id);
}

const FAMILIA = new Set<string>(['mae', 'pai', 'madrasta', 'padrasto', 'irmao', 'meio_irmao', 'avo', 'tio', 'filho', 'enteado', 'neto', 'sogro']);
const daFamilia = (x: { p: Pessoa; vin: Vinculo }) => FAMILIA.has(x.vin.parentesco ?? '') || ['namoro', 'morando_junto', 'casamento'].includes(x.vin.romance?.estagio ?? '');
/** Quem pode dar o presente: adulto da família (ou o amor), próximo e de bem com você. */
export const quemPodeDar69 = (v: Vida): { p: Pessoa; vin: Vinculo }[] => vinculosVivos(v)
  .filter(x => !x.p.especie && daFamilia(x) && !x.vin.ruptura && x.vin.proximidade >= 40 && idadePessoa(v, x.p) >= 18)
  .sort((a, b) => b.vin.proximidade - a.vin.proximidade || a.p.id.localeCompare(b.p.id));

function dispDesejo69(v: Vida, op: OpDesejo69): Veredito {
  if (op.fazer === 'guardar') {
    if (op.tipo === 'item' ? !itemEstilo(op.id) : op.tipo === 'coisa' ? !coisa(op.id) : !op.id) return bloqueio('impossivel', 'Isso não existe na loja.');
    if (desejado69(v, op.tipo, op.id)) return bloqueio('incompativel', 'Já está na lista.');
    if (desejosDe69(v).length >= LIMITE_DE_DESEJOS69) return bloqueio('incompativel', `A lista guarda até ${LIMITE_DE_DESEJOS69} desejos. Tire um para pôr outro.`);
    return PERMITIDO;
  }
  const d = (v.desejos69 ?? []).find(x => x.tipo === op.tipo && x.id === op.id);
  if (!d) return bloqueio('impossivel', 'Isso não está na lista.');
  if (op.fazer === 'dica') {
    if (d.tipo === 'veiculo') return bloqueio('impossivel', 'Um veículo é demais para uma dica.');
    if (d.dica !== undefined && v.t - d.dica < 12) return bloqueio('incompativel', 'A dica já foi dada este ano.');
    if (!quemPodeDar69(v).length) return bloqueio('requisito', 'Não há ninguém próximo da família para ouvir a dica.');
  }
  return PERMITIDO;
}

function fazerDesejo69(v: Vida, op: OpDesejo69): string {
  const outros = desejosDe69(v).filter(x => !(x.tipo === op.tipo && x.id === op.id));
  if (op.fazer === 'guardar') v.desejos69 = [{ tipo: op.tipo, id: op.id, t: v.t, ...(op.loja ? { loja: op.loja } : {}), ...(op.marca ? { marca: op.marca } : {}), ...(op.variante ? { variante: op.variante } : {}) }, ...outros];
  else if (op.fazer === 'tirar') v.desejos69 = outros.length ? outros : undefined;
  else v.desejos69!.find(x => x.tipo === op.tipo && x.id === op.id)!.dica = v.t;
  return '';
}

/** O aniversário: no máximo um presente por ano, de quem ouviu a dica no último ano. */
export function anoDosDesejos69(v: Vida, r: Rng): void {
  if (!v.desejos69?.length) return;
  const lista = desejosDe69(v);
  v.desejos69 = lista.length ? lista : undefined;
  const ditos = lista.filter(d => d.dica !== undefined && v.t - d.dica <= 12);
  if (!ditos.length || v.morte || v.justica?.prisao) return;
  const gente = quemPodeDar69(v);
  if (!gente.length) return;
  // Até onde a família vai: parte da renda de quem dá, com um mínimo que cabe num presente simples.
  const quem = gente[0];
  const teto = Math.max(300, (quem.p.renda || 0) * 0.15, moraComFamiliaDeOrigem(v) ? rendaDaOrigem(v) * 0.12 : 0);
  const cabe = ditos.filter(d => (precoDoDesejo69(v, d) ?? Infinity) <= teto && !(d.tipo === 'coisa' && coisa(d.id)?.daCasa && moraComFamiliaDeOrigem(v)));
  if (!cabe.length) return;
  const d = r.pick(cabe);
  if (!r.chance(0.35 + quem.vin.proximidade / 250)) return;
  const preco = precoDoDesejo69(v, d)!;
  const nome = d.tipo === 'item' ? itemEstilo(d.id)!.nome.toLowerCase() : coisa(d.id)!.nome;
  if (d.tipo === 'item') comprarItem(v, d.id, true, d.marca, d.loja, d.variante);
  else { const c = receberCoisa(v, d.id, preco, true); if (d.marca) c.marca = d.marca; }
  v.desejos69 = desejosDe69(v);
  if (!v.desejos69.length) v.desejos69 = undefined;
  quem.vin.proximidade = Math.min(100, quem.vin.proximidade + 3);
  lembrarCom(v, quem.p.id, `Acertou o presente dos seus ${idade(v)} anos.`);
  escrever(v, { texto: `No aniversário de ${idade(v)} anos, ganhou de ${quem.p.nome} o que estava na lista de desejos: ${nome}.`, relevancia: 'cotidiano', tema: 'familia', pessoas: [quem.p.id] });
}
registrarExtra38(['desejo69'], dispDesejo69, fazerDesejo69);
registrarGanchoDoAno39(anoDosDesejos69);
