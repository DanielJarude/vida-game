/**
 * VIDA 38 · bloco 3 — dependências além do jogo (álcool e cigarro). Cada uso custa dinheiro e dá um alívio de hora,
 * mas sobe o nível de dependência (guardado em `fatos`), e nível alto pesa na saúde a cada uso. Só diminui quando a
 * pessoa para — e parar com nível alto dá abstinência (estresse). Não há recaída automática: é escolha a cada vez.
 */
import type { Vida } from '../tipos';
import { TEXTOS38 } from '../dados/textos38';
import { clamp, rngDe } from '../rng';
import { escrever, idade, moraCom } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { economiaLocal } from '../dados/lugares';
import { vereditoDePagar, pagar } from './dinheiro';
import { regrasDaVida } from '../mundo/regras';

export type Substancia38 = 'alcool' | 'cigarro';
export type OpVicio38 = { o: 'vicio'; substancia: Substancia38; acao: 'usar' | 'parar' };

const CUSTO: Record<Substancia38, number> = { alcool: 40, cigarro: 30 };
const NOME: Record<Substancia38, string> = { alcool: 'bebida', cigarro: 'cigarro' };
const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
const nivelDe = (v: Vida, s: Substancia38) => v.fatos[`vicio:${s}`] ?? 0;
const LIMITE_ALTO = 50;

/** VIDA 40 — antes dos 14, nada; até a idade legal do lugar (beber: a da vida noturna; fumar: a maioridade), só escondido. */
export const IDADE_MINIMA_VICIO40 = 14;
export function idadeLegalVicio40(v: Vida, s: Substancia38): number {
  const r = regrasDaVida(v);
  return s === 'alcool' ? r.vidaNoturna : Math.max(18, r.maioridade);
}
const escondido = (v: Vida, s: Substancia38) => idade(v) < idadeLegalVicio40(v, s);

export function disponibilidadeVicio38(v: Vida, op: OpVicio38): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  if (op.acao === 'parar') return nivelDe(v, op.substancia) > 0 ? PERMITIDO : bloqueio('incompativel', TEXTOS38.t16);
  if (idade(v) < IDADE_MINIMA_VICIO40) return bloqueio('impossivel', 'Coisa de gente mais velha.');
  const pagavel = vereditoDePagar(v, Math.round(CUSTO[op.substancia] * custo(v) / 10) * 10, 'Custa');
  if (pagavel.grau !== 'permitido' || !escondido(v, op.substancia)) return pagavel;
  return { grau: 'irregular', motivo: `Aqui, só a partir dos ${idadeLegalVicio40(v, op.substancia)}. Dá para conseguir escondido — e alguém pode descobrir.` };
}

/** O que acontece quando quem é menor de idade usa escondido: os pais podem descobrir. Devolve a frase, se houve. */
function descobertaDosPais40(v: Vida, s: Substancia38): string | null {
  const pais = moraCom(v).filter(p => ['mae', 'pai', 'madrasta', 'padrasto'].includes(v.vinculos[p.id]?.parentesco ?? ''));
  if (!pais.length || rngDe(v.id, 'vicio40:descoberta', s, v.t).next() >= 0.3) return null;
  for (const p of pais) { const vin = v.vinculos[p.id]; vin.tensao = clamp(vin.tensao + 12); vin.confianca = clamp(vin.confianca - 6); }
  v.mente.estresse = clamp(v.mente.estresse + 4);
  const quem = pais.length > 1 ? 'Seus pais' : pais[0].nome;
  const texto = `${quem} ${pais.length > 1 ? 'descobriram' : 'descobriu'} ${s === 'alcool' ? 'a bebida' : 'o cigarro'} escondido. Teve conversa séria, castigo e um olhar diferente por um tempo.`;
  escrever(v, { texto, relevancia: 'biografia', tema: 'familia', tom: 'ruim', escolha: true });
  return texto;
}

/** Os hábitos de sempre (`corpo.habitos`) acompanham o nível de dependência — a saúde, o médico e os acontecimentos leem deles. */
function sincronizarHabitos40(v: Vida, s: Substancia38): void {
  const n = nivelDe(v, s), h = v.corpo.habitos;
  if (s === 'cigarro') { if (n >= 20) h.fuma = true; else if (n === 0) h.fuma = false; return; }
  if (n >= LIMITE_ALTO) h.bebe = 'muito';
  else if (n > 0) { if (h.bebe === 'nao') h.bebe = 'social'; } else h.bebe = 'nao';
}

export function fazerVicio38(v: Vida, op: OpVicio38): string {
  const s = op.substancia, chave = `vicio:${s}`;
  if (op.acao === 'parar') {
    const antes = nivelDe(v, s);
    const alto = antes >= LIMITE_ALTO;
    v.fatos[chave] = clamp(antes - 20, 0, 100);
    sincronizarHabitos40(v, s);
    if (alto) v.mente.estresse = clamp(v.mente.estresse + 5);
    const texto = alto
      ? `Você parou de ${s === 'alcool' ? 'beber' : 'fumar'}. Os primeiros dias foram duros, e a vontade veio em ondas.`
      : `Você diminuiu ${s === 'alcool' ? 'a bebida' : 'o cigarro'} e sentiu a diferença no dia a dia.`;
    escrever(v, { texto, relevancia: 'biografia', tema: 'saude', escolha: true });
    return texto;
  }
  pagar(v, Math.round(CUSTO[s] * custo(v) / 10) * 10);
  const antes = nivelDe(v, s);
  const menor = escondido(v, s);
  // Quem começa cedo se prende mais rápido.
  const depois = clamp(antes + (menor ? 11 : 8), 0, 100);
  v.fatos[chave] = depois;
  sincronizarHabitos40(v, s);
  v.mente.felicidade = clamp(v.mente.felicidade + 2);
  v.mente.estresse = clamp(v.mente.estresse - 1);
  if (depois >= LIMITE_ALTO) v.corpo.saude = clamp(v.corpo.saude - 2);
  if (antes < LIMITE_ALTO && depois >= LIMITE_ALTO) {
    escrever(v, { texto: `Você percebeu que ${NOME[s] === 'bebida' ? 'bebia' : 'fumava'} sem vontade de parar, quase todo dia.`, relevancia: 'biografia', tema: 'saude', escolha: true });
  }
  if (menor) {
    const pego = descobertaDosPais40(v, s);
    if (pego) return pego;
    return s === 'alcool' ? 'Uma bebida escondida, com a turma. Ninguém em casa ficou sabendo — desta vez.' : 'Um cigarro escondido, atrás da escola. O cheiro na roupa quase entregou.';
  }
  return `Um ${NOME[s]} depois do outro: o alívio dura pouco, e o hábito fica.`;
}

import { registrarExtra38 } from './extras38';
registrarExtra38(['vicio'], disponibilidadeVicio38 as never, fazerVicio38 as never);
