/**
 * VIDA 59 · O ANO DO MOTORISTA DE ÔNIBUS (modelo Temporada). A 57 deu ao motorista empregado um caso por ano e nada
 * mais: a vaga existia, a categoria D existia, e não havia o que dirigir. Aqui o ano tem a LINHA (onde se roda), a
 * ESCALA (a que horas) e, na virada, o resultado: a lotação, a pontualidade, o que entrou a mais e o que o corpo pagou.
 *
 * O que é regra de verdade (Brasil): o adicional noturno é de 20% sobre a hora diurna (CLT, art. 73) e a hora extra
 * paga no mínimo 50% a mais (CLT, art. 59, § 1º, e Constituição, art. 7º, XVI). O resto (a lotação de cada linha, os
 * pontos de pontualidade, o peso no estresse) é abstração do jogo: ver `docs/VIDA59-FONTES.md`.
 *
 * Estado: `v.onibus59` (opcional). O dinheiro passa pelo extrato, com nome.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { lancar } from '../sistemas/extrato';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';

export type Linha59 = 'bairro' | 'centro' | 'corredor';
export type Escala59 = 'dia' | 'noite' | 'dobra';
export interface AnoDeLinha59 { ano: number; linha: Linha59; escala: Escala59; lotacao: number; pontualidade: number; extra: number; escolhido: boolean }
export interface Onibus59 {
  ano: number;
  linha?: Linha59;
  escala?: Escala59;
  /** Desde quando dirige ônibus neste emprego (os anos de casa abrem o corredor). */
  desde: number;
  livro: AnoDeLinha59[];
}
export type OpOnibus59 = { o: 'onibus59'; acao: 'linha'; id: Linha59 } | { o: 'onibus59'; acao: 'escala'; id: Escala59 };

export const LINHAS59: Record<Linha59, { nome: string; oQue: string; lotacao: number; atraso: number; estresse: number; anosDeCasa: number }> = {
  bairro: { nome: 'a linha de bairro', oQue: 'Rua estreita, os mesmos passageiros todo dia, pouco trânsito.', lotacao: 60, atraso: 4, estresse: 1, anosDeCasa: 0 },
  centro: { nome: 'a linha do centro', oQue: 'Lotada do primeiro ao último ponto, e o trânsito decide o horário.', lotacao: 95, atraso: 12, estresse: 5, anosDeCasa: 0 },
  corredor: { nome: 'a linha do corredor', oQue: 'Faixa só de ônibus e veículo maior: cheia, mas anda. A garagem só entrega a quem tem casa.', lotacao: 85, atraso: 5, estresse: 3, anosDeCasa: 3 }
};
export const ESCALAS59: Record<Escala59, { nome: string; oQue: string; adicional: number; estresse: number; saude: number }> = {
  dia: { nome: 'a escala do dia', oQue: 'Sai da garagem antes das cinco e entrega o carro à tarde.', adicional: 0, estresse: 1, saude: 0 },
  noite: { nome: 'a escala da noite', oQue: 'Roda até a última viagem. Paga o adicional noturno.', adicional: 0.2, estresse: 3, saude: -2 },
  dobra: { nome: 'a escala com dobras', oQue: 'Fica para a segunda pegada quando falta gente. Paga hora extra.', adicional: 0.18, estresse: 6, saude: -1 }
};

export const onibus59De = (v: Vida): Onibus59 | undefined => v.onibus59;
/** Dirige ônibus de empresa (empregado), hoje. */
export const dirigeOnibus59 = (v: Vida): boolean => v.trabalho.atual?.ocupacaoId === 'motorista_onibus' && v.trabalho.atual.contrato !== 'autonomo';
function estado(v: Vida): Onibus59 { return (v.onibus59 ??= { ano: anoDe(v.t), desde: v.trabalho.atual?.tInicio ?? v.t, livro: [] }); }
export const anosDeCasa59 = (v: Vida): number => Math.max(0, Math.floor((v.t - (onibus59De(v)?.desde ?? v.trabalho.atual?.tInicio ?? v.t)) / 12));
/** O que a escala paga a mais no ano inteiro, sobre o salário de hoje. */
export const extraDaEscala59 = (v: Vida, e: Escala59): number => Math.round((v.trabalho.atual?.salario ?? 0) * 12 * ESCALAS59[e].adicional / 10) * 10;
/** A pontualidade esperada (0..100) com o desempenho e a cabeça de hoje, antes do sorteio do ano (que mexe dois pontos). */
export function pontualidadeEsperada59(v: Vida, l: Linha59, e: Escala59): number {
  const d = v.trabalho.atual?.desempenho ?? 50;
  return Math.round(clamp(98 - LINHAS59[l].atraso + (d - 50) / 10 - (v.mente.estresse > 70 ? 3 : 0) - (e === 'dobra' ? 2 : 0), 60, 99));
}

export function dispOnibus59(v: Vida, o: OpOnibus59): Veredito {
  if (!dirigeOnibus59(v)) return bloqueio('requisito', 'Isto é de quem dirige ônibus de empresa.');
  const x = onibus59De(v);
  if (o.acao === 'linha') {
    const l = LINHAS59[o.id];
    if (!l) return bloqueio('impossivel', 'Essa linha não existe.');
    if (x?.linha === o.id && x.ano === anoDe(v.t)) return bloqueio('incompativel', 'É a sua linha neste ano.');
    if (anosDeCasa59(v) < l.anosDeCasa) return bloqueio('requisito', `A garagem entrega ${l.nome} a quem tem ${l.anosDeCasa} anos de casa. Você tem ${anosDeCasa59(v)}.`);
    return PERMITIDO;
  }
  if (!ESCALAS59[o.id]) return bloqueio('impossivel', 'Essa escala não existe.');
  if (x?.escala === o.id && x.ano === anoDe(v.t)) return bloqueio('incompativel', 'É a sua escala neste ano.');
  return PERMITIDO;
}

export function fazerOnibus59(v: Vida, o: OpOnibus59): string {
  const x = estado(v);
  if (x.ano !== anoDe(v.t)) { x.ano = anoDe(v.t); x.linha = undefined; x.escala = undefined; }
  if (o.acao === 'linha') { x.linha = o.id; return `Você pediu ${LINHAS59[o.id].nome}, e a garagem deu. ${LINHAS59[o.id].oQue}`; }
  x.escala = o.id;
  const extra = extraDaEscala59(v, o.id);
  return `Ficou com ${ESCALAS59[o.id].nome}. ${ESCALAS59[o.id].oQue}${extra ? ` No fim do ano, são ${fmt(extra)} a mais.` : ''}`;
}

/** Fecha o ano que passou: a lotação, a pontualidade, o dinheiro a mais e o que isso fez com o emprego e com o corpo. */
function fecharAno(v: Vida, x: Onibus59): void {
  const escolhido = !!x.linha || !!x.escala;
  // Quem não pediu nada roda onde a garagem põe: o bairro, de dia.
  const linha = x.linha ?? 'bairro', escala = x.escala ?? 'dia';
  const L = LINHAS59[linha], E = ESCALAS59[escala];
  const r = rngDe(v.id, 'onibus59', x.ano);
  const pontualidade = Math.round(clamp(pontualidadeEsperada59(v, linha, escala) + (r.next() * 4 - 2), 55, 99));
  const lotacao = Math.round(clamp(L.lotacao + (r.next() * 10 - 5), 30, 100));
  const extra = extraDaEscala59(v, escala);
  if (extra > 0) { v.financas.conta += extra; lancar(v, escala === 'noite' ? 'Adicional noturno do ano' : 'Horas extras do ano (as dobras)', 'renda', extra); }
  v.mente.estresse = clamp(v.mente.estresse + L.estresse + E.estresse);
  v.corpo.saude = clamp(v.corpo.saude + E.saude);
  const e = v.trabalho.atual!;
  e.desempenho = clamp(e.desempenho + (pontualidade >= 92 ? 3 : pontualidade < 85 ? -4 : 0));
  x.livro.push({ ano: x.ano, linha, escala, lotacao, pontualidade, extra, escolhido });
  if (x.livro.length > 40) x.livro.shift();
  const nota = pontualidade >= 92 ? 'A garagem anotou: no horário, quase sempre.' : pontualidade < 85 ? 'Vieram advertências pelos atrasos.' : '';
  escrever(v, { texto: `O ano n${L.nome.replace(/^a /, 'a ')}, n${E.nome.replace(/^a /, 'a ')}: ${lotacao}% de lotação, ${pontualidade}% das viagens no horário${extra ? `, e ${fmt(extra)} a mais no fim do ano` : ''}.${nota ? ` ${nota}` : ''}`, relevancia: 'cotidiano', tema: 'trabalho', tom: pontualidade >= 92 ? 'bom' : pontualidade < 85 ? 'ruim' : undefined });
}

function anoDoOnibus59(v: Vida): void {
  const x = onibus59De(v);
  if (!dirigeOnibus59(v)) { if (x) { x.linha = undefined; x.escala = undefined; x.ano = anoDe(v.t); x.desde = v.t; } return; }
  const ano = anoDe(v.t);
  const y = estado(v);
  // Quem já dirigia sem nunca ter pedido linha: o ano que passou foi onde a garagem pôs.
  if (!x) y.ano = ano - 1;
  // Emprego novo de ônibus: os anos de casa recomeçam.
  if (v.trabalho.atual!.tInicio > y.desde) y.desde = v.trabalho.atual!.tInicio;
  if (y.ano === ano) return;
  // Só fecha o ano em que a pessoa já dirigia (o primeiro ano de quem acabou de entrar começa agora).
  if (v.trabalho.atual!.tInicio <= v.t - 6) fecharAno(v, y);
  y.ano = ano; y.linha = undefined; y.escala = undefined;
}

registrarExtra38(['onibus59'], dispOnibus59 as never, fazerOnibus59 as never);
registrarGanchoDoAno39(v => anoDoOnibus59(v));
