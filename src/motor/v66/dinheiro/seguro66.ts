/** VIDA 66 · O SEGURO DE CADA VEÍCULO: nenhum, contra roubo ou completo. O preço e o que cobre são ditos antes. */
import type { Veiculo, Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { modeloVeiculo } from '../../dados/bens';
import { economiaLocal } from '../../dados/lugares';
import { dinheiro as fmt } from '../../texto';
import { gv, textoVeiculo } from '../../sistemas/veiculos';
import { contaDaBatida66, impostoDaTaxa66, PAGA_NO_ROUBO66, premioDoSeguro66, type Seguro66 } from './regras66';

export const SEGUROS66: Seguro66[] = ['nenhum', 'roubo', 'completo'];
export const NOME_DO_SEGURO66: Record<Seguro66, string> = { nenhum: 'Sem seguro', roubo: 'Contra roubo', completo: 'Completo' };

/** Só o que anda na rua com placa: a moto, o carro, o motorhome. Barco e avião têm o seguro na marina e no hangar. */
export const aceitaSeguro66 = (b: Veiculo): boolean => { const m = modeloVeiculo(b.modeloId); return (m.categoria === 'carro' || m.categoria === 'moto') && !m.foraDaRua && !m.pista; };

export interface LeituraSeguro66 { id: Seguro66; nome: string; mensal: number; cobre: string; atual: boolean }
export function leituraDoSeguro66(v: Vida, b: Veiculo): { hoje: string; opcoes: LeituraSeguro66[] } | undefined {
  if (!aceitaSeguro66(b)) return undefined;
  const m = modeloVeiculo(b.modeloId), base = 1800 * economiaLocal(v.moradia.municipioId).custo;
  const roubo = Math.round(b.valor * PAGA_NO_ROUBO66 / 100) * 100;
  const opcoes = SEGUROS66.map(id => {
    const k = contaDaBatida66(b.valor, base, id);
    return {
      id, nome: NOME_DO_SEGURO66[id], atual: b.seguro66 === id,
      mensal: Math.round(b.valor * premioDoSeguro66(m.categoria, m.taxaAnual ?? 0, id) / 12 / 10) * 10,
      cobre: id === 'nenhum' ? `Roubo: você perde tudo. Batida: uns ${fmt(k.seu)} do seu bolso.`
        : id === 'roubo' ? `Roubo: paga ${fmt(roubo)} (90% do valor). Batida: uns ${fmt(k.seu)} do seu bolso.`
          : `Roubo: paga ${fmt(roubo)} (90% do valor). Batida: você paga até ${fmt(k.seu)}, e o seguro, o resto.`
    };
  });
  const hoje = b.seguro66 ? `${NOME_DO_SEGURO66[b.seguro66]}.`
    : m.categoria === 'carro' ? `Ainda sem escolha: vale o seguro comum, que já está no custo do mês (uns ${fmt(Math.round(b.valor * ((m.taxaAnual ?? 0) - impostoDaTaxa66(m.taxaAnual ?? 0)) / 12 / 10) * 10)}) e paga 90% em caso de roubo.`
      : 'Ainda sem escolha: a moto roda sem seguro garantido.';
  return { hoje, opcoes };
}

export function dispSeguro66(b: Veiculo | undefined, s: Seguro66): Veredito {
  if (!b) return bloqueio('impossivel', 'Veículo não encontrado.');
  if (!aceitaSeguro66(b)) return bloqueio('impossivel', 'Este não tem seguro à parte.');
  if (b.seguro66 === s) return bloqueio('incompativel', 'Já é este.');
  return PERMITIDO;
}
export function fazerSeguro66(v: Vida, b: Veiculo, s: Seguro66): string {
  const o = leituraDoSeguro66(v, b)!.opcoes.find(x => x.id === s)!;
  b.seguro66 = s;
  (b.historia ??= []).push({ t: v.t, texto: s === 'nenhum' ? 'Ficou sem seguro.' : `Seguro ${s === 'roubo' ? 'contra roubo' : 'completo'} contratado (${fmt(o.mensal)} por mês).` });
  const nome = textoVeiculo(b);
  return s === 'nenhum' ? `${nome.charAt(0).toUpperCase()}${nome.slice(1)} ficou sem seguro. ${o.cobre}` : `Seguro d${gv(b, 'o', 'a')}${nome.slice(1)}: ${fmt(o.mensal)} por mês. ${o.cobre}`;
}
