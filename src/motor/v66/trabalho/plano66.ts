/**
 * VIDA 66 · A PROMOÇÃO COM PLANO. A conversa de sempre (`trab_promocao`) ganhou uma saída com prazo: a chefia topa, você
 * escolhe a meta aqui, os verbos do ofício (`sistemas/noOficio`) são o caminho para cumpri-la, e a virada do ano confere.
 * A promoção continua sendo a do motor (`proximoDegrau`, `subirDeCargo`): o plano só decide quando ela é cobrada.
 */
import type { Emprego, Vida } from '../../tipos';
import type { MetaPlano66, Plano66 } from './tiposPlano66';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { clamp, rngDe } from '../../rng';
import { emRecessao, escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro, flex, ge } from '../../texto';
import { ocupacao, ocupacaoOuNula } from '../../dados/ocupacoes';
import { nomeOcupacao, proximoDegrau, subirDeCargo, tetoSalarial } from '../../sistemas/trabalho';
import { chefiaAtual, climaDe, mexerNoClima } from '../../sistemas/profissao';
import type { OqueOficio } from '../../sistemas/noOficio';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { rodizio53 } from '../../v53/vistos53';
import { cap66 } from '../esporte/comum66';

export type OpPlano66 = { o: 'plano66'; acao: 'meta'; meta: MetaPlano66 } | { o: 'plano66'; acao: 'desistir' };

/** Os verbos do ofício que cumprem o primeiro passo de cada meta (o cartão os oferece ali mesmo). */
export const VERBOS: Record<MetaPlano66, OqueOficio[]> = { entrega: ['projeto'], equipe: ['colega', 'chefia'], formacao: ['capacitacao'] };
const alvoDe = (p: Plano66, m: MetaPlano66) => (m === 'entrega' ? clamp(Math.max(66, p.antes.desempenho + 5), 0, 88) : m === 'equipe' ? clamp(Math.max(58, p.antes.clima + 5), 0, 85) : clamp(Math.max(60, p.antes.desempenho), 0, 85));
const feitoDesde = (v: Vida, verbo: string, t: number) => Object.entries(v.fatos).some(([k, x]) => k.startsWith(`oficio:${verbo}:`) && typeof x === 'number' && x >= t);

export interface Passo66 { texto: string; ok: boolean }
/** O que a chefia vai conferir: sempre dois passos, com o número de hoje e o que falta. */
export function passos66(v: Vida, p: Plano66, m: MetaPlano66): Passo66[] {
  const e = v.trabalho.atual;
  const alvo = Math.round(alvoDe(p, m)), des = Math.round(e?.desempenho ?? 0), cli = Math.round(e ? climaDe(e) : 0);
  const acao = VERBOS[m].some(x => feitoDesde(v, x, p.t));
  const feito = m === 'entrega' ? 'Assumir um projeto ou caso difícil' : m === 'equipe' ? 'Ajudar um colega, ou almoçar com a chefia' : 'Fazer uma capacitação';
  const n = m === 'equipe' ? cli : des;
  return [{ texto: feito, ok: acao }, { texto: `${m === 'equipe' ? 'Clima com a equipe' : 'Desempenho'} em ${alvo} ou mais (hoje, ${n})`, ok: n >= alvo }];
}
export const METAS66: Record<MetaPlano66, { nome: string; sobre: string }> = {
  entrega: { nome: 'Entregar um trabalho difícil', sobre: 'A que mais convence. O projeto pode dar errado e baixar o desempenho.' },
  equipe: { nome: 'Virar referência na equipe', sobre: 'Depende do clima, não do desempenho.' },
  formacao: { nome: 'Fazer a capacitação e manter o nível', sobre: 'A mais segura; pesa menos quando a vaga abre.' }
};
const PESO: Record<MetaPlano66, number> = { entrega: 0.12, equipe: 0.05, formacao: 0 };

/** A chance de a vaga abrir na virada, com a meta cumprida (o que se tem hoje). */
export function chanceDaVaga66(v: Vida, e: Emprego, m: MetaPlano66): number {
  return Math.round(clamp(0.3 + PESO[m] + (e.desempenho - 60) / 150 + ((v.trabalho.reputacao ?? 50) - 50) / 250 - (emRecessao(v) ? 0.2 : 0), 0.1, 0.8) * 100) / 100;
}

/** O plano do emprego de agora (o de outro emprego não vale). */
export function planoDe66(v: Vida): Plano66 | undefined {
  const p = v.plano66, e = v.trabalho.atual;
  return p && e && e.tInicio === p.tEmprego ? p : undefined;
}
export const aberto66 = (p?: Plano66) => !!p && (p.estado === 'escolher' || p.estado === 'andando');

export function dispPlano66(v: Vida, op: OpPlano66): Veredito {
  const p = planoDe66(v);
  if (!p || !aberto66(p)) return bloqueio('requisito', 'Não há plano combinado: ele nasce da conversa sobre promoção.');
  if (op.acao === 'desistir') return PERMITIDO;
  if (!METAS66[op.meta]) return bloqueio('impossivel', 'Essa meta não existe.');
  return p.estado === 'escolher' ? PERMITIDO : bloqueio('incompativel', 'A meta já foi combinada.');
}

export function fazerPlano66(v: Vida, op: OpPlano66): string {
  const p = planoDe66(v)!;
  if (op.acao === 'desistir') {
    p.estado = 'sem_efeito'; mexerNoClima(v, -2); delete v.fatos['promocao_pedida'];
    p.fim = { t: v.t, texto: `Você avisou ${p.chefia} que este ano não ia dar. Melhor agora do que no prazo, foi a resposta.` };
    return p.fim.texto;
  }
  p.meta = op.meta; p.estado = 'andando';
  escrever(v, { texto: `Combinou com ${p.chefia} um plano para chegar a ${nomeAlvo(v, p)}: ${METAS66[op.meta].nome.toLowerCase()} até ${anoDe(p.prazo)}.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
  return `${cap66(rodizio53(v, 'plano66_meta', [`${p.chefia} anotou na agenda, com data.`, `${p.chefia} mandou o combinado por escrito, em três linhas.`, `${p.chefia} repetiu a meta em voz alta, para não haver dúvida.`]))} Em ${anoDe(p.prazo)}, a conversa volta.`;
}
const nomeAlvo = (v: Vida, p: Plano66) => { const o = ocupacaoOuNula(p.alvo); return o ? nomeOcupacao(v, o) : 'o cargo de cima'; };
export const nomeDoAlvo66 = nomeAlvo;

/** O que a chefia comenta no meio do caminho (dito no cartão): muda com o que já foi feito. */
export function lembrete66(v: Vida, p: Plano66): string {
  if (!p.meta) return `${p.chefia} espera você dizer com o que se compromete.`;
  const n = passos66(v, p, p.meta).filter(x => x.ok).length;
  return n === 2 ? `${p.chefia} já comentou que o combinado está de pé.` : n === 1 ? `${p.chefia} perguntou pela outra metade do combinado.` : `${p.chefia} lembrou, no corredor, que o ano corre.`;
}

function fechar(v: Vida, p: Plano66, estado: Plano66['estado'], frase: string, tom?: 'bom' | 'ruim'): void {
  const texto = cap66(frase);
  p.estado = estado; p.fim = { t: v.t, texto };
  escrever(v, { texto, relevancia: estado === 'promovido' || estado === 'cumprido' ? 'biografia' : 'cotidiano', tema: 'trabalho', tom });
}

const contar = (v: Vida, e: Emprego, p: Plano66, m: MetaPlano66) => ({ t: v.t, ok: passos66(v, p, m).filter(x => x.ok).length, chance: chanceDaVaga66(v, e, m) });
/** Antes de o ano mexer no desempenho e no clima: a conta que o cartão mostrava é a que vale. */
function vesperaDoPlano66(v: Vida): void {
  normalizarPlano66(v);
  const p = planoDe66(v);
  if (p?.meta && p.estado === 'andando' && v.t >= p.prazo) p.conta = contar(v, v.trabalho.atual!, p, p.meta);
}

export function anoDoPlano66(v: Vida): void {
  const p = v.plano66;
  if (!p) return;
  const e = v.trabalho.atual;
  if (!e || e.tInicio !== p.tEmprego) { delete v.plano66; return; }
  if (!aberto66(p)) { if (p.fim && v.t - p.fim.t >= 24) delete v.plano66; return; }
  // A vaga abriu antes da conta: o motor já promoveu.
  if (e.ocupacaoId !== p.de) return fechar(v, p, 'promovido', `O cargo veio antes do prazo: ${p.chefia} disse que o plano tinha pesado.`, 'bom');
  if (v.t < p.prazo) return;
  const agora = chefiaAtual(v)?.nome;
  // A frase pode começar por quem combinou: "a chefia" ganha a maiúscula na saída (`fechar`).
  const quem = agora && agora !== p.chefia ? `${agora}, que herdou o combinado de ${p.chefia},` : p.chefia;
  if (!p.meta) { mexerNoClima(v, -3); return fechar(v, p, 'nao_cumprido', `O plano de promoção ficou só na conversa. ${cap66(quem)} parou de perguntar.`, 'ruim'); }
  const conta = p.conta?.t === v.t ? p.conta : contar(v, e, p, p.meta);
  const ok = conta.ok;
  if (ok === 2) {
    v.fatos['promocao_pedida'] = v.t;
    v.trabalho.reputacao = clamp((v.trabalho.reputacao ?? 50) + 2);
    const oc = ocupacao(e.ocupacaoId), prox = proximoDegrau(v, e, oc);
    if (prox && rngDe(v.id, 'plano66_vaga', p.t, v.t).chance(conta.chance)) {
      fechar(v, p, 'promovido', `${quem.replace(/,$/, '')} conferiu a meta e cumpriu o combinado: a vaga era sua.`, 'bom');
      subirDeCargo(v, e, oc, prox);
      return;
    }
    const novo = Math.min(Math.max(e.salario, tetoSalarial(e)), Math.round(e.salario * 1.05 / 10) * 10);
    const subiu = novo > e.salario;
    if (subiu) { e.salario = novo; v.fatos['ultimo_aumento'] = v.t; }
    return fechar(v, p, 'cumprido', `Meta cumprida, vaga fechada. ${subiu ? `${cap66(quem.replace(/,$/, ''))} conseguiu um aumento: ${dinheiro(novo)} por mês.` : `${cap66(quem.replace(/,$/, ''))} reconheceu por escrito.`} Por dois anos, o seu nome é ${flex(ge(v), 'o primeiro', 'a primeira', 'o primeiro')} da lista.`, 'bom');
  }
  if (ok === 1 && !p.esticou) {
    p.esticou = true; p.prazo = v.t + 12;
    escrever(v, { texto: `${cap66(quem)} viu metade do plano pronta e deu mais um ano, o último.`, relevancia: 'cotidiano', tema: 'trabalho' });
    return;
  }
  mexerNoClima(v, -5); delete v.fatos['promocao_pedida'];
  fechar(v, p, 'nao_cumprido', rodizio53(v, 'plano66_falhou', [`${quem} abriu a anotação do ano passado e leu a meta em voz alta. Não havia o que responder.`, `O prazo do plano venceu sem a meta. ${cap66(quem.replace(/,$/, ''))} disse que a próxima conversa é você quem marca.`]), 'ruim');
}

/** O save que volta com o plano quebrado perde só o plano. */
export function normalizarPlano66(v: Vida): void {
  const p = v.plano66;
  if (p && (typeof p !== 'object' || !Number.isFinite(p.t) || !Number.isFinite(p.prazo) || typeof p.de !== 'string' || !p.antes || !Number.isFinite(p.antes.desempenho))) delete v.plano66;
}

registrarExtra38(['plano66'], dispPlano66 as never, fazerPlano66 as never);
registrarGanchoAntesDoAno43(vesperaDoPlano66);
registrarGanchoDoAno39(anoDoPlano66);
