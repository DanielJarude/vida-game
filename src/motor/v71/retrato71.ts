/**
 * VIDA 71 · O RETRATO DA CASA e o sorteio que respeita a vida.
 *
 * O pedido que guia a 71: nada genérico. Uma situação só aparece se cabe nesta casa e nesta gente, e quem escreve a
 * situação lê daqui com quem se mora, a idade e a limitação de cada um, os bichos, o andar, de quem é a casa, o carro.
 */
import type { Pessoa, Veiculo, Vida } from '../tipos';
import { rngDe, type Rng } from '../rng';
import { idade, idadePessoa, moraCom, vinculosVivos } from '../nucleo';
import { anoDe } from '../tempo';
import { paisDaVida } from '../mundo/vida';
import { modeloMoradia } from '../dados/bens';
import { marcarVisto53, sortear53, type Regra53 } from '../v53/vistos53';

export interface Morador71 { p: Pessoa; idade: number; bebe: boolean; crianca: boolean; idoso: boolean; /** Tem doença grave já descoberta: precisa de remédio, de tempo ou de ajuda para sair. */ fragil: boolean }
export interface Retrato71 {
  ano: number; pais: string; municipioId: string; idade: number;
  /** De quem é a casa: decide quem paga a obra e quem perde só as coisas. */
  posse: 'propria' | 'aluguel' | 'familia' | 'favor' | 'republica';
  modeloId?: string; casa: boolean; quartos: number; /** 0 é o térreo; toda casa é térrea. O mesmo apartamento tem sempre o mesmo andar. */ andar: number;
  mora: Morador71[]; so: boolean; bichos: Pessoa[]; veiculos: Veiculo[]; carro?: Veiculo;
  /** Você mesmo tem uma condição grave. */
  fragil: boolean; dinheiro: number;
}

export function retrato71(v: Vida): Retrato71 {
  const m = v.moradia.modeloId ? modeloMoradia(v.moradia.modeloId) : undefined;
  const casa = m ? m.casa : v.moradia.tipo !== 'republica';
  const mora = moraCom(v).map(p => {
    const i = idadePessoa(v, p);
    return { p, idade: i, bebe: i < 3, crianca: i < 12, idoso: i >= 70, fragil: !!p.condicoes?.some(c => c.diagnosticada && c.gravidade >= 3) };
  });
  const veiculos = v.financas.bens.filter((b): b is Veiculo => b.tipo === 'veiculo');
  const t = v.moradia.tipo;
  return {
    ano: anoDe(v.t), pais: paisDaVida(v), municipioId: v.moradia.municipioId, idade: idade(v),
    posse: t === 'propria' ? 'propria' : t === 'aluguel' ? 'aluguel' : t === 'republica' ? 'republica' : t === 'pais' ? 'familia' : 'favor',
    modeloId: v.moradia.modeloId, casa, quartos: m?.quartos ?? 2,
    andar: casa ? 0 : rngDe(v.id, v.moradia.municipioId, v.moradia.tInicio, 'andar71').int(0, 9),
    mora, so: mora.length === 0, bichos: vinculosVivos(v).filter(x => x.p.especie && x.vin.convivio.includes('casa')).map(x => x.p),
    veiculos, carro: veiculos.find(b => !b.parado), fragil: v.corpo.condicoes.some(c => c.gravidade >= 3), dinheiro: v.financas.conta
  };
}

/** Uma situação da 71: `quando` diz em que vida ela cabe; quanto mais particular, maior o `peso`. */
export interface Caso71<C> { id: string; quando?: (c: C) => boolean; peso?: number; regra?: Regra53 }
/** O que cabe agora, com a memória da vida e a das vidas anteriores. Sem candidato, `undefined`: melhor nada que o mesmo de novo. */
export function sortear71<C, T extends Caso71<C>>(v: Vida, pool: string, casos: readonly T[], c: C, r: Rng, marcar = true): T | undefined {
  return sortear53(v, `71${pool}`, casos.filter(x => !x.quando || x.quando(c)), x => x.id, r, anoDe(v.t), { peso: x => x.peso ?? 1, regra: x => x.regra ?? {}, marcar });
}
/** Oferta que ainda não foi escolhida não conta como vista: marca-se só a que a pessoa pegou. */
export const marcar71 = (v: Vida, pool: string, id: string): void => marcarVisto53(v, `71${pool}`, id, anoDe(v.t));
