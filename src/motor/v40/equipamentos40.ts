/**
 * VIDA 40 · item 11 — OS EQUIPAMENTOS ESPECIAIS (para o dia a dia e para o crime). O jogo nunca descreve como se usa
 * coisa alguma: o equipamento existe, custa, tem regra (a lei do país) e muda o que acontece.
 *
 *   A LEI        a arma registrada segue a lei do lugar. No Brasil (Estatuto do Desarmamento, Lei 10.826/2003): posse em
 *                casa a partir dos 25 anos, sem antecedentes, com comprovação de capacidade técnica e aptidão
 *                psicológica, registro na Polícia Federal; o porte (andar armado) é exceção. Nos EUA, a regra é estadual;
 *                no jogo, a partir dos 21 anos e sem antecedentes. No resto do mundo, a posse civil é restrita: o jogo
 *                não oferece a compra legal. Colete balístico e carro blindado no Brasil pedem autorização do Exército
 *                (produto controlado) — no jogo, um custo de regularização.
 *   O ILEGAL     a arma sem registro e o colete sem autorização vêm do mercado do crime (só para quem tem a porta aberta):
 *                mais exposição, e ser pego com eles é processo
 *   O EFEITO     a arma: um pouco mais de chance no trabalho violento — e mais gravidade quando dá errado; o colete: a morte
 *                no crime cai pela metade; o blindado: a vingança e o assalto chegam menos; as câmeras e o alarme: a casa
 *                protegida (o recado na porta); o rádio e o celular descartável: menos calor em cada trabalho; o
 *                cofre: numa busca da polícia, levam menos do dinheiro de casa
 */
import type { Vida } from '../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { escrever, idade } from '../nucleo';
import { dinheiro as fmt } from '../texto';
import { economiaLocal, paisDaCidade } from '../dados/lugares';
import { vereditoDePagar, pagar } from '../sistemas/dinheiro';

export type Equip40 = 'arma_registrada' | 'arma_ilegal' | 'colete' | 'colete_ilegal' | 'blindado' | 'cameras' | 'cofre' | 'radio' | 'descartavel';
export interface ItemEquip40 { id: Equip40; nome: string; sobre: string; preco: number; ilegal?: boolean; crime?: boolean }

export const EQUIPAMENTOS40: Record<Equip40, ItemEquip40> = {
  arma_registrada: { id: 'arma_registrada', nome: 'Arma registrada (posse em casa)', sobre: 'Com registro, exame técnico e psicológico. Fica em casa: andar armado é outra autorização.', preco: 7000 },
  arma_ilegal: { id: 'arma_ilegal', nome: 'Arma sem registro', sobre: 'Do mercado do crime. Ser pego com ela é processo.', preco: 5000, ilegal: true, crime: true },
  colete: { id: 'colete', nome: 'Colete balístico (com autorização)', sobre: 'Produto controlado: o preço já inclui a regularização.', preco: 6000 },
  colete_ilegal: { id: 'colete_ilegal', nome: 'Colete sem autorização', sobre: 'Do mercado do crime: metade do risco de morte no trabalho violento.', preco: 3500, ilegal: true, crime: true },
  blindado: { id: 'blindado', nome: 'Blindagem do carro', sobre: 'A vingança e o assalto na rua chegam menos.', preco: 80000 },
  cameras: { id: 'cameras', nome: 'Câmeras e alarme em casa', sobre: 'Quem quer deixar recado na porta pensa duas vezes.', preco: 4000 },
  cofre: { id: 'cofre', nome: 'Cofre em casa', sobre: 'Guarda documentos e dinheiro; numa busca da polícia, o que está nele não fica à vista.', preco: 2500 },
  radio: { id: 'radio', nome: 'Rádios comunicadores para a equipe', sobre: 'A equipe se fala sem celular: menos rastro em cada trabalho.', preco: 2000, crime: true },
  descartavel: { id: 'descartavel', nome: 'Celulares descartáveis', sobre: 'Troca-se de número a cada trabalho: menos calor.', preco: 1500, crime: true }
};

export const temEquip40 = (v: Vida, id: Equip40) => !!v.equip40?.[id];
const pais = (v: Vida) => paisDaCidade(v.moradia.municipioId).toUpperCase();
const preco = (v: Vida, id: Equip40) => Math.round(EQUIPAMENTOS40[id].preco * economiaLocal(v.moradia.municipioId).custo / 10) * 10;
export const precoEquip40 = preco;

/** O que aparece para a pessoa: o legal (se a lei do lugar deixa) e, para quem está no crime, o mercado ilegal. */
export function equipamentosDisponiveis40(v: Vida, noCrime: boolean): Equip40[] {
  const p = pais(v);
  const legaisArma = p === 'BR' || p === 'US';
  return (Object.keys(EQUIPAMENTOS40) as Equip40[]).filter(id => {
    const x = EQUIPAMENTOS40[id];
    if (x.crime && !noCrime) return false;
    if (id === 'arma_registrada' && !legaisArma) return false;
    return true;
  });
}

export type OpEquip40 = { o: 'equip40'; acao: 'comprar' | 'desfazer'; item: Equip40 };

export function disponibilidadeEquip40(v: Vida, op: OpEquip40): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const x = EQUIPAMENTOS40[op.item];
  if (!x) return bloqueio('impossivel', 'Isso não existe.');
  if (op.acao === 'desfazer') return temEquip40(v, op.item) ? PERMITIDO : bloqueio('incompativel', 'Você não tem isso.');
  if (temEquip40(v, op.item)) return bloqueio('incompativel', 'Você já tem.');
  const i = idade(v);
  if (i < 18) return bloqueio('impossivel', 'Coisa de adulto.');
  if (x.ilegal && !(v.crime40?.contato || v.caminhos.envolvimento)) return bloqueio('requisito', 'Isso só se consegue com gente do crime.');
  if (op.item === 'arma_registrada') {
    const p = pais(v);
    if (p === 'BR' && i < 25) return bloqueio('requisito', 'No Brasil, a posse de arma é a partir dos 25 anos (Estatuto do Desarmamento).');
    if (p === 'US' && i < 21) return bloqueio('requisito', 'A partir dos 21 anos.');
    if (v.justica?.antecedentes?.some(a => a.desfecho !== 'absolvicao') || v.justica?.processo) return bloqueio('requisito', 'Com antecedentes ou processo, o registro é negado.');
  }
  return vereditoDePagar(v, preco(v, op.item), 'Custa');
}

export function fazerEquip40(v: Vida, op: OpEquip40): string {
  const x = EQUIPAMENTOS40[op.item];
  const eq = (v.equip40 ??= {});
  if (op.acao === 'desfazer') {
    delete eq[op.item];
    return `${x.nome}: você se desfez.${x.ilegal ? ' Sem rastro, espera-se.' : ''}`;
  }
  const valor = preco(v, op.item);
  pagar(v, valor);
  eq[op.item] = v.t;
  if (x.ilegal) { const env = v.caminhos.envolvimento; if (env) env.exposicao = Math.min(100, env.exposicao + 4); }
  if (op.item === 'arma_registrada') escrever(v, { texto: 'Registrou uma arma para ter em casa. A família tem opiniões a respeito.', relevancia: 'cotidiano', tema: 'casa', escolha: true });
  return `${x.nome}: ${fmt(valor)}. ${x.sobre}`;
}

import { registrarExtra38 } from '../sistemas/extras38';
registrarExtra38(['equip40'], disponibilidadeEquip40 as never, fazerEquip40 as never);
