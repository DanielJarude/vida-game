/**
 * VIDA 66 · O BARCO E O MOTORHOME ALUGADOS POR TEMPORADA. A renda, o desgaste e o risco de dano são ditos antes; o acerto
 * vem na virada do ano (o dinheiro na conta, o estado gasto e, às vezes, um estrago para consertar).
 */
import type { Veiculo, Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { modeloVeiculo } from '../../dados/bens';
import { dinheiro as fmt } from '../../texto';
import { lancar } from '../../sistemas/extrato';
import { gv, textoVeiculo, veiculoUtil } from '../../sistemas/veiculos';
import type { PlanoTemporada66, ViaTemporada66 } from './regras66';

export const aceitaTemporada66 = (b: Veiculo): boolean => { const m = modeloVeiculo(b.modeloId); return m.id === 'motorhome' || m.categoria === 'embarcacao'; };

export interface ContaTemporada66 { plano: PlanoTemporada66; via: ViaTemporada66; semanas: number; bruto: number; taxa: number; limpeza: number; liquido: number; desgaste: number; chance: number; dano: number }
/** A conta de um plano, em fração do valor do veículo (estimativa do jogo). */
export function contaDaTemporada66(b: Veiculo, plano: PlanoTemporada66, via: ViaTemporada66): ContaTemporada66 {
  const semanas = plano === 'ferias' ? 8 : 22;
  const bruto = Math.round(b.valor * (plano === 'ferias' ? 0.075 : 0.16) * (0.6 + b.estado / 250) * (b.valor > 3_000_000 ? 0.6 : 1) / 100) * 100;
  const taxa = via === 'site' ? Math.round(bruto * 0.2 / 10) * 10 : 0, limpeza = Math.round(bruto * 0.12 / 10) * 10;
  // Pelo site, a proteção paga quatro quintos do estrago; com o seguro completo do motorhome, também. Direto, é tudo seu.
  const protege = via === 'site' || b.seguro66 === 'completo';
  return { plano, via, semanas, bruto, taxa, limpeza, liquido: bruto - taxa - limpeza, desgaste: plano === 'ferias' ? 5 : 13, chance: (plano === 'ferias' ? 0.1 : 0.22) * (via === 'direto' ? 1.4 : 1) + (b.estado < 50 ? 0.05 : 0), dano: Math.round(b.valor * 0.06 * (protege ? 0.2 : 1) / 100) * 100 };
}
export const PLANOS_TEMPORADA66: [PlanoTemporada66, ViaTemporada66][] = [['ferias', 'site'], ['ferias', 'direto'], ['ano', 'site'], ['ano', 'direto']];

export function dispTemporada66(v: Vida, b: Veiculo | undefined): Veredito {
  if (!b) return bloqueio('impossivel', 'Veículo não encontrado.');
  if (!aceitaTemporada66(b)) return bloqueio('impossivel', 'Não se aplica.');
  if (idade(v) < 18) return bloqueio('requisito', 'A partir dos 18.');
  if (b.temporada66) return bloqueio('incompativel', 'Já está anunciado: o acerto vem na virada do ano.');
  if (b.bloqueio) return bloqueio('impossivel', 'Está bloqueado pela Justiça.');
  if (!veiculoUtil(b)) return bloqueio('requisito', b.parado ? 'Está parado: volte a usar antes.' : 'Precisa de conserto antes.');
  if (b.estado < 35) return bloqueio('requisito', 'Está gasto demais: ninguém aluga assim.');
  return PERMITIDO;
}
export function fazerTemporada66(v: Vida, b: Veiculo, plano: PlanoTemporada66, via: ViaTemporada66): string {
  b.temporada66 = { plano, via, t: v.t };
  const k = contaDaTemporada66(b, plano, via);
  return `Anúncio no ar: ${plano === 'ferias' ? 'as oito semanas de férias' : 'o ano inteiro, quando houver procura'}. O acerto vem na virada, uns ${fmt(k.liquido)} se tudo correr bem.`;
}

const ESTRAGOS: Record<'mar' | 'casa', string[]> = {
  mar: ['o casco riscado numa pedra', 'a hélice torta', 'o estofado do convés rasgado', 'a parte elétrica molhada'],
  casa: ['a lateral amassada num portão', 'o encanamento entupido', 'o toldo rasgado pelo vento', 'a cozinha queimada']
};
export function anoDaTemporada66(v: Vida): void {
  for (const b of v.financas.bens) {
    if (b.tipo !== 'veiculo' || !b.temporada66) continue;
    const { plano, via, t } = b.temporada66;
    if (t >= v.t) continue;
    b.temporada66 = undefined;
    if (b.problema && b.problema.gravidade === 3) { escrever(v, { texto: `O aluguel ${gv(b, 'do', 'da')} ${textoVeiculo(b).slice(2)} parou na primeira semana: estava sem condição de rodar.`, relevancia: 'tecnico', tema: 'dinheiro' }); continue; }
    const k = contaDaTemporada66(b, plano, via), r = rngDe(v.id, 'temporada66', b.id, v.t);
    const veio = Math.round(k.liquido * (0.8 + r.next() * 0.35) / 10) * 10;
    v.financas.conta += veio;
    lancar(v, `Aluguel por temporada: ${textoVeiculo(b).slice(2)}`, 'renda', veio);
    b.estado = clamp(b.estado - k.desgaste);
    let texto = `${textoVeiculo(b).charAt(0).toUpperCase()}${textoVeiculo(b).slice(1)} rendeu ${fmt(veio)} de aluguel ${plano === 'ferias' ? 'nas férias' : 'ao longo do ano'}`;
    if (r.chance(k.chance)) {
      const oque = r.pick(ESTRAGOS[modeloVeiculo(b.modeloId).categoria === 'embarcacao' ? 'mar' : 'casa']);
      if (!b.problema) b.problema = { id: `pb${v.seq++}`, texto: oque, custo: Math.max(100, k.dano), desde: v.t, gravidade: 2, adiado: 0 };
      else b.problema.custo += k.dano;
      texto += ` e voltou com ${oque}: a sua parte do conserto é de ${fmt(k.dano)}`;
    }
    (b.historia ??= []).push({ t: v.t, texto: `${texto}.` });
    escrever(v, { texto: `${texto}.`, relevancia: 'cotidiano', tema: 'dinheiro', tom: b.problema ? 'neutro' : 'bom' });
  }
}
