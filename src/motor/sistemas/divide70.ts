/**
 * VIDA 70 · quem divide a casa, só a leitura (folha: a conta do mês, as ofertas e as telas leem daqui; quem mexe é
 * `v70/casa70`). O desconto do aluguel sai de quem mora de verdade: se a pessoa morre, muda de cidade, casa ou rompe com
 * você, ela não conta mais, na hora. Numa vida salva antes da 70, os moradores vêm do fato `divide_com_<id>`.
 */
import type { Pessoa, Vida } from '../tipos';
import { modeloMoradia } from '../dados/bens';

/** Ainda mora aqui? Devolve o motivo de não morar mais, ou nada. */
export type Saida70 = 'morte' | 'cidade' | 'casou' | 'briga' | 'sumiu';
export function porqueSaiu70(v: Vida, id: string): Saida70 | undefined {
  const p = v.pessoas[id], vin = v.vinculos[id];
  if (!p || !vin) return 'sumiu';
  if (!p.vivo) return 'morte';
  if (p.municipioId !== v.moradia.municipioId) return 'cidade';
  if (p.parceiroId === 'fora' || (p.parceiroId && p.npc19?.uniao && p.npc19.uniao.tipo !== 'namoro')) return 'casou';
  if (vin.ruptura) return 'briga';
  return undefined;
}
/** A casa de agora é a mesma em que os moradores entraram? */
export const mesmaCasa70 = (v: Vida): boolean => !!v.casa70 && v.casa70.tCasa === v.moradia.tInicio && v.casa70.cidade === v.moradia.municipioId;

/** Os ids de quem entrou nesta casa (sem conferir se ainda estão). */
export function entraram70(v: Vida): string[] {
  if (v.moradia.tipo !== 'aluguel' && v.moradia.tipo !== 'republica') return [];
  if (mesmaCasa70(v)) return v.casa70!.moradores.map(m => m.id);
  if (v.moradia.tipo === 'republica' || !(v.moradia.divide ?? 0)) return [];
  return Object.keys(v.fatos).filter(k => k.startsWith('divide_com_') && v.fatos[k] >= v.moradia.tInicio).map(k => k.slice('divide_com_'.length));
}
export const moradores70 = (v: Vida): Pessoa[] => entraram70(v).filter(id => !porqueSaiu70(v, id)).map(id => v.pessoas[id]);

/** VIDA 71: quem casou, mudou ou brigou no fim da virada já não divide a casa este ano (a despedida é contada no ano seguinte). */
export function contarQuemDivide71(v: Vida): void { if (v.moradia.tipo === 'aluguel' && mesmaCasa70(v)) v.moradia.divide = moradores70(v).length || undefined; }

/** Quantos quartos sobram para gente de fora (o seu não conta; no máximo três moradores além de você). */
export function quartosParaDividir70(v: Vida): number {
  if (v.moradia.tipo === 'republica') return 3;
  if (v.moradia.tipo !== 'aluguel' || !v.moradia.modeloId) return 0;
  return Math.min(3, modeloMoradia(v.moradia.modeloId).quartos - 1);
}
/** A sua parte do aluguel e das contas (0 a 1). Na república o aluguel já é o do seu quarto. */
export function suaParte70(v: Vida, minhaRenda?: number): number {
  if (v.moradia.tipo !== 'aluguel') return 1;
  const gente = moradores70(v);
  if (!gente.length) return 1;
  const igual = 1 / (1 + gente.length);
  if (!mesmaCasa70(v) || v.casa70!.regras.contas !== 'renda' || minhaRenda === undefined) return igual;
  const deles = gente.reduce((s, p) => s + Math.max(0, p.renda), 0);
  return Math.min(igual * 1.5, Math.max(igual * 0.6, Math.max(0, minhaRenda) / Math.max(1, deles + Math.max(0, minhaRenda))));
}
