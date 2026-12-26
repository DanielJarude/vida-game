/**
 * VIDA 71 · manter contato sem ir de ficha em ficha. Folha: só lê a vida e mexe no contato (a ação é de `v71/amigos71`).
 *
 * O ano anda doze meses de uma vez: quem falou com a pessoa neste ano está, na virada, a exatos doze meses da última
 * conversa. Só depois de um ano INTEIRO sem notícia (24 meses) alguém entra na lista.
 */
import type { Pessoa, Vida, Vinculo } from '../tipos';
import { idade, idadePessoa, vinculosVivos } from '../nucleo';
import { celularNaEpoca, tecnologia } from '../eras/base/contexto';
import { rngDe } from '../rng';

export interface Amigos71 { /** Mandar notícia todo ano, sem precisar pedir. */ sempre?: true; /** Quem fica de fora do contato de todo ano. */ fora?: string[] }
export type Par71 = { p: Pessoa; vin: Vinculo };

const ehAmigo = (vin: Vinculo) => vin.estagio === 'amigo' || vin.estagio === 'amigo_proximo';
/** Dá para mandar notícia: sem briga aberta, sem distância pedida, e a pessoa não mora com você. */
function alcanca(v: Vida, { p, vin }: Par71): boolean {
  return !p.especie && !!p.nome && idadePessoa(v, p) >= 8 && !vin.romance && !vin.convivio.includes('casa') && !vin.conflito && !vin.ruptura && vin.tensao < 40
    && vin.digital?.bloqueado === undefined && !(vin.distancia !== undefined && v.t - vin.distancia < 60);
}
const podeEscrever = (v: Vida) => idade(v) >= 12 && !v.justica?.prisao && !v.morte;

/** Os amigos com quem dá para manter contato. */
export const amigosAoAlcance71 = (v: Vida): Par71[] => (podeEscrever(v) ? vinculosVivos(v).filter(x => ehAmigo(x.vin) && !x.vin.parentesco && alcanca(v, x)) : []);

/** Quem passou pelo menos um ano inteiro sem notícia sua: amigos e, depois de três anos, pais, irmãos e filhos adultos. */
export function semNoticia71(v: Vida): Par71[] {
  if (!podeEscrever(v)) return [];
  return vinculosVivos(v).filter(x => {
    if (!alcanca(v, x) || x.vin.convivio.length) return false;
    const m = v.t - x.vin.tUltimoContato;
    if (m > 180) return false;
    if (!x.vin.parentesco) return ehAmigo(x.vin) && m >= 24;
    const pais = ['mae', 'pai', 'irmao', 'meio_irmao'].includes(x.vin.parentesco);
    // O pai que nunca esteve por perto não é o amigo esquecido.
    if (pais && (x.vin.presenca ?? 50) < 30 && x.vin.proximidade < 45) return false;
    return m >= 36 && (pais || (x.vin.parentesco === 'filho' && idadePessoa(v, x.p) >= 18));
  }).sort((a, b) => b.vin.proximidade - a.vin.proximidade);
}

export type Via71 = 'mensagem' | 'telefone' | 'carta';
/** Como se manda notícia nesta época. */
export const via71 = (v: Vida): Via71 => (celularNaEpoca(v) ? 'mensagem' : tecnologia(v, 'telefone_fixo') !== 'indisponivel' ? 'telefone' : 'carta');

/**
 * Na virada do ano: o contato combinado de todo ano, e o amigo que procura você (quem é próximo e puxa assunto, mais).
 * Segura o que existe; aproximar continua pedindo tempo junto. Sorteio próprio: a sequência do ano não muda.
 */
export function noticiasDoAno71(v: Vida): void {
  const a = v.amigos71;
  for (const { p, vin } of amigosAoAlcance71(v)) {
    if (a?.sempre && !a.fora?.includes(p.id)) { (vin.digital ??= {}).mensagem = v.t; vin.tUltimoContato = v.t; continue; }
    if (vin.convivio.length || vin.proximidade < 45 || v.t - vin.tUltimoContato < 12) continue;
    const chance = 0.2 + (vin.estagio === 'amigo_proximo' ? 0.3 : 0) + Math.max(0, p.temperamento.extroversao) * 0.15 + Math.max(0, vin.confianca - 50) / 250;
    if (rngDe(v.id, 'amigo71', p.id, v.t).chance(chance)) vin.tUltimoContato = v.t - 6;
  }
}
