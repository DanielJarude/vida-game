/**
 * VIDA 66 · A CONTRAPROPOSTA NOS E-SPORTS. A proposta, o aceite e a recusa seguem em `v25/esports`; aqui, um pedido só por
 * proposta (salário, prazo ou vaga de titular), com três respostas possíveis: topam, mantêm o que ofereceram, ou desistem.
 */
import type { Vida } from '../../tipos';
import type { Esports25, Proposta25 } from '../../v25/esports/tipos25';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { clamp, rngDe } from '../../rng';
import { escrever } from '../../nucleo';
import { dinheiro } from '../../texto';
import { nivelDeJogo25 } from '../../v25/esports/esports25';
import { registrarExtra38 } from '../../sistemas/extras38';
import { rodizio53 } from '../../v53/vistos53';

export type Pedido66 = 'salario' | 'prazo' | 'vaga';
export type OpContra66 = { o: 'contra66'; pede: Pedido66 };

export const mesaEsports66 = (v: Vida): { e: Esports25; p: Proposta25 } | undefined => { const e = v.esports25, p = e?.proposta; return e && p && e.fase !== 'encerrada' && v.t <= p.validaAte ? { e, p } : undefined; };

/** O que o pedido muda na proposta, dito antes. */
export function pedido66(p: Proposta25, q: Pedido66): { rotulo: string; muda: Partial<Proposta25> } {
  if (q === 'salario') { const s = Math.round(p.salario * 1.25 / 10) * 10; return { rotulo: `Pedir ${dinheiro(s)} por mês`, muda: { salario: s } }; }
  if (q === 'prazo') return { rotulo: `Pedir contrato de ${p.meses + 12} meses`, muda: { meses: p.meses + 12 } };
  return { rotulo: 'Pedir a vaga de titular no contrato', muda: { titular: true } };
}
/** Quem joga acima da equipe e tem nome pede mais; a proposta de peneira é a mais fácil de perder. */
export function chances66(e: Esports25, p: Proposta25, q: Pedido66): { sim: number; desiste: number } {
  const folga = (nivelDeJogo25(e) - p.forca) / 40 + (e.reputacao - 40) / 220;
  const sim = clamp((q === 'prazo' ? 0.5 : q === 'salario' ? 0.42 : 0.35) + folga, 0.08, 0.8);
  const desiste = clamp((p.origem === 'peneira' ? 0.25 : p.origem === 'mercado' ? 0.12 : 0.18) + (q === 'vaga' ? 0.05 : 0) - folga / 2, 0.05, 0.45) * (1 - sim * 0.4);
  const d = Math.round(desiste * 100) / 100;
  return { sim: Math.round(Math.min(sim, 1 - d - 0.05) * 100) / 100, desiste: d };
}

export function dispContra66(v: Vida, op: OpContra66): Veredito {
  const m = mesaEsports66(v);
  if (!m) return bloqueio('impossivel', 'Não há proposta na mesa.');
  if (m.p.contra66) return bloqueio('incompativel', 'A contraproposta já foi: agora é aceitar ou recusar.');
  if (op.pede === 'salario') return m.p.salario > 0 ? PERMITIDO : bloqueio('impossivel', 'Essa equipe não paga salário.');
  if (op.pede === 'vaga') return m.p.titular ? bloqueio('impossivel', 'A vaga de titular já está na proposta.') : PERMITIDO;
  return op.pede === 'prazo' ? PERMITIDO : bloqueio('impossivel', 'Esse pedido não existe.');
}

export function fazerContra66(v: Vida, op: OpContra66): string {
  const { e, p } = mesaEsports66(v)!, c = chances66(e, p, op.pede), x = rngDe(v.id, 'contra66', p.equipe, op.pede, v.t).next();
  if (x < c.sim) {
    Object.assign(p, pedido66(p, op.pede).muda);
    p.contra66 = { pediu: op.pede, resposta: 'sim' };
    return `${rodizio53(v, 'contra66_sim', [`A ${p.equipe} respondeu em uma hora: fechado.`, `O dono da ${p.equipe} reclamou, riu e aceitou.`, `A ${p.equipe} pediu um dia. No outro, mandou o contrato corrigido.`])} A proposta mudou; falta a sua resposta.`;
  }
  if (x < c.sim + c.desiste) {
    e.proposta = undefined;
    escrever(v, { texto: `Pediu mais à ${p.equipe}, e a equipe desistiu da contratação.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim', escolha: true });
    return rodizio53(v, 'contra66_nao', [`A ${p.equipe} agradeceu e fechou com outro nome no mesmo dia.`, `"A gente vai seguir outro caminho", escreveu a ${p.equipe}. A proposta saiu da mesa.`]);
  }
  p.contra66 = { pediu: op.pede, resposta: 'manteve' };
  return `A ${p.equipe} não cedeu, mas também não foi embora: a proposta vale como estava.`;
}

registrarExtra38(['contra66'], dispContra66 as never, fazerContra66 as never);
