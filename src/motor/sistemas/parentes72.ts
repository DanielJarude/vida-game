/**
 * VIDA 72 · A FAMÍLIA E O SEU DINHEIRO. Folha do motor base.
 *
 * Antes, o irmão adulto recebia um cargo só pela escolaridade sorteada: a casa de onde os dois vieram e a vida de quem
 * joga não entravam na conta, e uma pessoa milionária podia ter um irmão catador sem motivo nenhum.
 *
 *   A CASA DE ORIGEM   quem cresceu na mesma casa estuda e começa perto do que ela permitia (`empregarParente72`).
 *   A SUA VIDA         com a sua casa rica, o irmão próximo não fica anos no ofício mais mal pago: o seu nome abre
 *                      portas (`anoDosParentes72`). Nada sai do seu bolso sem você escolher (isso é dos momentos da ficha).
 *   O MOTIVO           quem fica no aperto mesmo assim tem um porquê registrado, que a ficha mostra: a briga, a
 *                      distância, o orgulho, a doença, o começo de vida. Sem porquê, não fica.
 */
import type { Pessoa, Vida, Vinculo } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idadePessoa, lembrarCom, vinculosVivos } from '../nucleo';
import { flex } from '../texto';
import { ocupacao, ocupacoesDaClasse, OCUPACOES_POR_CLASSE } from '../dados/ocupacoes';
import { liquido, salarioLocal } from './renda';
import { paisDaCidade } from '../dados/lugares';
import { salarioMinimoDoPais } from '../mundo/economia';
import { faixaDaCasa58 } from './posse58';
import { tem } from './jeito';
import { garantirVida } from './filhos';
import { montandoDesafio72 } from './ganchosDoAno39';

export type Porque72 = 'briga' | 'longe' | 'orgulho' | 'saude' | 'comeco' | 'recusou' | 'indicado' | 'ajuda' | 'proprio';
const IRMAOS = new Set(['irmao', 'meio_irmao']);

/** Aperto, normal ou folga: a renda da pessoa diante do salário mínimo de onde ela mora. */
export function situacaoDoParente72(_v: Vida, p: Pessoa): 'aperto' | 'normal' | 'folga' {
  const sm = Math.max(1, salarioMinimoDoPais(paisDaCidade(p.municipioId)));
  const r = p.renda / sm;
  return r < 1.6 ? 'aperto' : r >= 7 ? 'folga' : 'normal';
}
/** Por que a pessoa segue no aperto com você bem de vida. */
export function motivoDoAperto72(v: Vida, p: Pessoa, vin: Vinculo): Porque72 {
  if (vin.ruptura && !vin.reconciliacao || vin.conflito || vin.tensao >= 55) return 'briga';
  if (p.saude < 40) return 'saude';
  if (v.pessoas72?.porque?.[p.id]?.k === 'recusou') return 'recusou';
  if (idadePessoa(v, p) < 23) return 'comeco';
  if (vin.proximidade < 35) return 'longe';
  return 'orgulho';
}
export function fraseDoPorque72(v: Vida, p: Pessoa, vin: Vinculo): string | undefined {
  const reg = v.pessoas72?.porque?.[p.id];
  const ele = flex(p.genero, 'ele', 'ela', 'elu');
  if (faixaDaCasa58(v) >= 3 && situacaoDoParente72(v, p) === 'aperto' && idadePessoa(v, p) >= 18) {
    switch (motivoDoAperto72(v, p, vin)) {
      case 'briga': return `Vive no aperto, e não aceita nada seu enquanto vocês estiverem assim.`;
      case 'saude': return `A saúde não deixa trabalhar como antes. A renda caiu junto.`;
      case 'recusou': return `Você ofereceu ajuda e ${ele} não quis. Prefere viver com pouco e por conta própria.`;
      case 'comeco': return `Está começando a vida. Ganha o que se ganha no começo.`;
      case 'longe': return `Vive no aperto e não contou a você. Vocês quase não se falam.`;
      default: return `Sabe que você tem dinheiro e não toca no assunto. Vive com o que ganha.`;
    }
  }
  if (!reg) return undefined;
  if (reg.k === 'indicado') return `Chegou ao trabalho de hoje por uma porta que o seu nome abriu.`;
  if (reg.k === 'ajuda') return `Mudou de vida com uma ajuda sua, e com o trabalho ${flex(p.genero, 'dele', 'dela', 'delu')}.`;
  if (reg.k === 'proprio') return `Subiu por conta própria.`;
  return undefined;
}

export function marcarPorque72(v: Vida, id: string, k: Porque72): void {
  const e = (v.pessoas72 ??= {});
  (e.porque ??= {})[id] = { k, t: v.t };
}

/** Um trabalho melhor de verdade: o cargo, o nome dele e a renda mudam juntos. */
export function subirDeTrabalho72(v: Vida, p: Pessoa, classe: 'trabalhadora' | 'media_baixa' | 'media', semente: string): boolean {
  const i = idadePessoa(v, p), pais = paisDaCidade(p.municipioId);
  const opcoes = ocupacoesDaClasse(classe, pais).map(id => ocupacao(id)).filter(o => i >= o.idadeMin && !o.concurso && !o.area && (!o.escolaridade || o.escolaridade !== 'superior' || p.vida?.escolaridade === 'superior') && !o.id.startsWith('dono_'))
    .map(o => ({ o, r: liquido(salarioLocal(o, p.municipioId), o.contrato, pais) })).filter(x => x.r > p.renda * 1.15);
  if (!opcoes.length) return false;
  const { o, r } = rngDe(v.id, semente, p.id, v.t).pick(opcoes);
  p.ocupacaoId = o.id; p.ocupacao = flex(p.genero, o.nome[0], o.nome[1]); p.renda = r;
  if (p.vida) { p.vida.tCargo = v.t; p.vida.trajetoria.push({ t: v.t, texto: `Começou a trabalhar como ${p.ocupacao}.`, tipo: 'trabalho' }); }
  return true;
}

const NOTICIA = [
  (n: string, oc: string) => `${n} mudou de trabalho: agora é ${oc}. A conversa começou com alguém que conhece você.`,
  (n: string, oc: string) => `Alguém reconheceu o sobrenome de ${n} numa entrevista. Agora é ${oc}, e faz questão de dizer que passou no teste.`,
  (n: string, oc: string) => `${n} largou o serviço antigo. Um conhecido seu precisava de gente, e agora ${n} é ${oc}.`
];

/** O ano: com a sua casa rica, irmão próximo no ofício mais mal pago encontra uma porta. No máximo um por ano. */
export function anoDosParentes72(v: Vida): void {
  if (montandoDesafio72() || v.morte || faixaDaCasa58(v) < 3) return;
  const pobres = new Set(OCUPACOES_POR_CLASSE.vulneravel);
  for (const { p, vin } of vinculosVivos(v)) {
    if (p.especie || !IRMAOS.has(vin.parentesco ?? '')) continue;
    const i = idadePessoa(v, p);
    if (i < 21 || i > 60 || !(p.ocupacaoId && pobres.has(p.ocupacaoId)) && !/desempregad/.test(p.ocupacao ?? '')) continue;
    const m = motivoDoAperto72(v, p, vin);
    if (m !== 'orgulho') continue;
    const r = rngDe(v.id, 'parentes72', p.id, v.t);
    if (!r.chance(clamp(0.45 + vin.proximidade / 400 - (tem(p, 'reservado') || tem(p, 'rancoroso') ? 0.25 : 0), 0.15, 0.7))) continue;
    if (!subirDeTrabalho72(v, p, r.chance(0.5) ? 'media_baixa' : 'trabalhadora', 'porta72')) continue;
    marcarPorque72(v, p.id, 'indicado');
    lembrarCom(v, p.id, 'O seu nome abriu uma porta no trabalho.', 'apoio', 1);
    escrever(v, { texto: r.pick(NOTICIA)(p.nome, p.ocupacao!), relevancia: 'cotidiano', tema: 'familia', tom: 'bom', pessoas: [p.id] });
    return;
  }
}

/**
 * O estudo de quem cresceu na mesma casa que você. Casa de posses não é garantia (uma parte larga a escola), mas o
 * irmão de uma casa rica não sai dela só com o fundamental, como saía quando a sorte era a mesma para todo mundo.
 */
export function escolaridadeDaCasa72(v: Vida, p: Pessoa): void {
  if (montandoDesafio72() || p.formacao || p.estudo) return;
  const faixa = Math.max(faixaDaCasa58(v) as number, { vulneravel: 0, trabalhadora: 0, media_baixa: 1, media: 2, alta: 3 }[v.origem.classe]);
  if (faixa < 2) return;
  const vida = garantirVida(p), r = rngDe(v.id, 'escola72', p.id);
  const x = r.weighted([['medio', faixa >= 3 ? 0.2 : 0.35], ['tecnico', 0.2], ['superior', faixa >= 3 ? 0.6 : 0.45]] as ['medio' | 'tecnico' | 'superior', number][], q => q[1])![0];
  const ordem = ['fundamental', 'medio', 'tecnico', 'superior'];
  if (ordem.indexOf(x) > ordem.indexOf(vida.escolaridade)) vida.escolaridade = x;
}
