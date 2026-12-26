/**
 * VIDA 71 · uma regra só para o intercâmbio, e o que a adolescência jogada silencia. Folha (só lê a vida e guarda o
 * convite; não importa `v71/`): os sete convites antigos, o conteúdo do ano e a estrada leem daqui.
 */
import type { Pessoa, Vida } from '../tipos';
import type { AnoFora71, Via71 } from '../v71/intercambio71';
import { idade, idadePessoa } from '../nucleo';
import { anoDe } from '../tempo';

/** Morar com uma família de outro país, por programa, começa no pós-guerra (docs/notas/FONTES-71-jovem.md). */
export const DESDE_INTERCAMBIO71 = 1948;

/** Você está fora agora. */
export const fora71 = (v: Vida): AnoFora71 | undefined => (v.intercambio71?.atual && !v.justica?.prisao ? v.intercambio71.atual : undefined);
/** Já fez, de qualquer jeito que o jogo já tenha contado. */
export const jaFoi71 = (v: Vida): boolean => !!v.intercambio71?.feitos.length || v.fatos['fez_intercambio'] !== undefined || v.fatos['berco56_intercambio'] !== undefined;

/** A regra única: quem pode receber um convite agora. Na escola (15 a 17) ou na faculdade (18 a 28), uma vez na vida. */
export function podeIntercambio71(v: Vida): boolean {
  const i = idade(v), m = v.educacao.matricula;
  if (v.morte || v.justica?.prisao || v.viagem70?.atual || v.era || anoDe(v.t) < DESDE_INTERCAMBIO71 || jaFoi71(v) || v.intercambio71?.atual) return false;
  if (i >= 15 && i <= 17) return !!v.educacao.basica && !v.educacao.evadiu;
  return i >= 18 && i <= 28 && !!m && !m.trancado && m.mesesRestantes > 6;
}
/** Vale abrir um convite novo: pode, e ainda não respondeu a outro. */
export const cabeConvite71 = (v: Vida): boolean => {
  const nao = v.intercambio71?.disseNao;
  // Quem disse não na escola ainda pode ouvir a pergunta outra vez na faculdade.
  return podeIntercambio71(v) && !v.intercambio71?.convite && (nao === undefined || (idade(v) >= 18 && idade(v) - (v.t - nao) / 12 < 18));
};
/** O convite entra; o destino, quem paga e a ida ficam na tela do intercâmbio. */
export function convidar71(v: Vida, via: Via71): boolean {
  if (!podeIntercambio71(v)) return false;
  (v.intercambio71 ??= { feitos: [] }).convite = { t: v.t, via };
  v.intercambio71.disseNao = undefined;
  return true;
}

/** Um filho que pode ir: 15 a 17 anos, na escola, em casa, e que ainda não foi (nem o convite antigo já o mandou). */
export function filhoPode71(v: Vida, p: Pessoa | undefined): boolean {
  const vin = p ? v.vinculos[p.id] : undefined;
  if (!p?.vivo || !vin || (vin.parentesco !== 'filho' && vin.parentesco !== 'enteado') || v.justica?.prisao || v.era || anoDe(v.t) < DESDE_INTERCAMBIO71) return false;
  const i = idadePessoa(v, p), x = v.intercambio71;
  if (i < 15 || i > 17 || !vin.convivio.includes('casa') || p.vida?.parouDeEstudar) return false;
  return !x?.filho && !x?.foram?.includes(p.id) && v.fatos[`fora71_${p.id}`] === undefined;
}
export const cabeConviteDoFilho71 = (v: Vida, p: Pessoa | undefined): boolean => filhoPode71(v, p) && !v.intercambio71?.conviteFilho && !v.intercambio71?.naoFilhos?.includes(p!.id);
export function convidarFilho71(v: Vida, p: Pessoa): boolean {
  if (!filhoPode71(v, p)) return false;
  (v.intercambio71 ??= { feitos: [] }).conviteFilho = { t: v.t, id: p.id };
  return true;
}
export function recusar71(v: Vida): void { (v.intercambio71 ??= { feitos: [] }).convite = undefined; v.intercambio71.disseNao = v.t; }
export function negarFilho71(v: Vida, p: Pessoa): void { const x = (v.intercambio71 ??= { feitos: [] }); if (x.conviteFilho?.id === p.id) x.conviteFilho = undefined; if (!x.naoFilhos?.includes(p.id)) (x.naoFilhos ??= []).push(p.id); }
/** Cartas antigas que dizem a mesma coisa que a adolescência jogada: enquanto ela dura, ficam quietas (os saves as mantêm). */
const DA_ADOLESCENCIA: ReadonlySet<string> = new Set([
  'ado10_festa', 'ado30_primeira_festa', 'ado30_hora', 'ado_festa', 'ado_briga_pais', 'ado_rival', 'ado1241_banda', 'v52_banda_garagem', 'v52_namoro_escondido', 'v52_cola_vestibular', 'v52_primeira_bebida_ruim', 'vest_prova_decisiva'
]);
/** O conteúdo que se cala. */
export const calada71 = (v: Vida, id: string): boolean => !!v.jovem71 && v.jovem71.fim === undefined && DA_ADOLESCENCIA.has(id);
