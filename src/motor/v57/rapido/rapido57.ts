/**
 * VIDA 57 · fase 19 · O MODO RÁPIDO.
 *
 * O jogo anda sozinho até a próxima decisão que pesa. O que é pequeno se resolve pelo caminho mais comum (a primeira
 * opção livre, que não manda tirar dinheiro das aplicações). O MOTOR É O MESMO: cada ano passa por `avancarAno` e cada
 * resposta por `executar`, exatamente como no ritmo normal; nenhum sistema é desligado. A vida só ganha a marca
 * `rapido57` (quantos anos e quantas paradas), que a tela final e o link mostram.
 */
import type { Entrada, Momento, Tema, Vida } from '../../tipos';
import { idade, transacao } from '../../nucleo';
import { avancarAno } from '../../ano';
import { executar } from '../../acoes';
import { esperas58 } from '../../sistemas/ganchos58';

/** Os temas em que uma decisão pesa: o jogo para e espera o jogador. */
export const TEMAS_QUE_PESAM57: readonly Tema[] = ['amor', 'filhos', 'trabalho', 'estudo', 'morte', 'perda', 'casa', 'saude'];
/** O dia a dia que não para o jogo mesmo num tema que pesa (a situação comum do trabalho, a conta do mês, o par distante, o bicho, a tarefa de casa). Medido em dez vidas: eram elas que levavam uma vida a 50 paradas. */
export const ROTINA57 = /^(car_situacao|eco|soc_parceiro_distante|mat_pet|pet_|par_tarefas|adu_vizinho)/;
/** As idades em que o jogo para de qualquer jeito (a escola, a adolescência, a maioridade, a velhice). */
export const IDADES_DE_PARADA57: readonly number[] = [6, 12, 15, 18, 60];
/** O maior trecho sem parada, em anos. */
export const TRECHO57 = 8;

export type Motivo57 = 'decisao' | 'idade' | 'trecho' | 'morte' | 'aviso' | 'espera';

/** Esta decisão pesa (o modo rápido para nela)? */
export function pesa57(m: Momento): boolean {
  // VIDA 59: a conversa dos parentes (tema família) compromete dez anos de orçamento: também para.
  // VIDA 64: o que compromete dinheiro, o negócio ou o mandato para em qualquer tema (a sociedade com o amigo, a candidatura).
  return (TEMAS_QUE_PESAM57.includes(m.tema) && !ROTINA57.test(m.situacaoId)) || /^fam59_/.test(m.situacaoId) || comprometeMuito64(m);
}

/** As situações que são política, sociedade, dívida ou pedido de família, pelo código da situação. */
export const SITUACAO_QUE_COMPROMETE64 = /^(pol_|neg\d*_|socio|divida|emprest|pedido|fiador|heran)/;
/** O que a escolha de sempre promete, dito antes de escolher: sociedade, candidatura, dívida, ou dinheiro grande saindo. */
export const TEXTO_QUE_COMPROMETE64 = /(s[óo]ci[oa]|sociedade|candidat|concorrer|elei[çc][ãa]o|campanha|empr[ée]stimo|financi|d[ií]vida|fiador|avalista|investir|aplicar tudo|emprestar)|R\$\s?\d{1,3}(\.\d{3})+/i;
export function comprometeMuito64(m: Momento): boolean {
  if (SITUACAO_QUE_COMPROMETE64.test(m.situacaoId)) return true;
  const o = m.opcoes.find(x => x.id === caminhoComum57(m));
  return !!o && TEXTO_QUE_COMPROMETE64.test(`${o.texto} ${o.detalhe ?? ''}`);
}

/** O caminho mais comum de uma decisão pequena: a primeira opção livre que não pede resgate. */
export function caminhoComum57(m: Momento): string | undefined {
  return (m.opcoes.find(o => !o.bloqueio && !o.resgate) ?? m.opcoes.find(o => !o.bloqueio))?.id;
}

const marcar = (v: Vida, anos: number, paradas: number): Vida => transacao(v, x => { const r = x.rapido57 ?? { anos: 0, paradas: 0 }; x.rapido57 = { ...r, anos: r.anos + anos, paradas: r.paradas + paradas }; }).vida;
/** A idade de parada chegou e a vida está livre (a decisão pequena do ano já se resolveu)? */
const idadeDeParar = (v: Vida): boolean => !v.momento && IDADES_DE_PARADA57.includes(idade(v)) && v.rapido57?.paradaAos !== idade(v);
/** Para pela idade: o resultado de uma escolha automática não fica na tela (ele está na biografia). */
const pararPelaIdade = (v: Vida): Vida => transacao(v, x => { const r = x.rapido57 ?? { anos: 0, paradas: 0 }; x.rapido57 = { ...r, paradas: r.paradas + 1, paradaAos: idade(x) }; delete x.desfecho13; }).vida;

/**
 * Um passo do modo rápido: resolve uma decisão pequena OU vive um ano. Devolve por que parou, quando parou. A tela chama
 * um passo de cada vez (para o botão de sair responder sempre).
 */
export function passoRapido57(v: Vida, anosNoTrecho = 0, trecho = TRECHO57): { vida: Vida; parou?: Motivo57; aviso?: string; viveu?: boolean } {
  if (v.morte) return { vida: v, parou: 'morte' };
  if (v.momento && !v.desfecho13) {
    const id = pesa57(v.momento) ? undefined : caminhoComum57(v.momento);
    if (!id) return { vida: marcar(v, 0, 1), parou: 'decisao' };
    const r = executar(v, { tipo: 'decidir', opcaoId: id });
    // A resposta não entrou (a regra do jogo recusou): a decisão fica para o jogador.
    if (r.vida === v) return { vida: marcar(v, 0, 1), parou: 'decisao' };
    // VIDA 64: o que o modo resolveu sozinho fica registrado, com a escolha (a vida diz o que foi do modo rápido).
    const escolha = v.momento.opcoes.find(o => o.id === id)?.texto ?? '';
    const titulo = v.momento.titulo;
    r.vida = transacao(r.vida, x => { const m = x.rapido57 ?? { anos: 0, paradas: 0 }; x.rapido57 = { ...m, auto: [...(m.auto ?? []), { t: v.t, titulo, escolha }].slice(-40) }; }).vida;
    if (idadeDeParar(r.vida)) return { vida: pararPelaIdade(r.vida), parou: 'idade' };
    return { vida: r.vida };
  }
  // VIDA 58: o que espera resposta fora da folha de decisão (o pedido do filho, a crise do casal, o caso da estrada)
  // para o modo uma vez. Seguir sem responder é escolha do jogador, e a espera continua aberta.
  const espera = esperas58(v).find(e => !v.rapido57?.esperas?.includes(e.id));
  if (espera) {
    const vida = transacao(v, x => { const m = x.rapido57 ?? { anos: 0, paradas: 0 }; x.rapido57 = { ...m, paradas: m.paradas + 1, esperas: [...(m.esperas ?? []), espera.id].slice(-40) }; }).vida;
    return { vida, parou: 'espera', aviso: `${espera.titulo}: espera a sua resposta em ${espera.onde}.` };
  }
  const r = avancarAno(v);
  if (r.aviso) {
    // O ano não andou: ou abriu a decisão que esperava a vez (o próximo passo cuida dela), ou o jogo pede algo.
    if (r.vida !== v) return { vida: r.vida };
    return { vida: v, parou: 'aviso', aviso: r.aviso.texto };
  }
  let vida = marcar(r.vida, 1, 0);
  if (vida.morte) return { vida, parou: 'morte', viveu: true };
  if (idadeDeParar(vida)) return { vida: pararPelaIdade(vida), parou: 'idade', viveu: true };
  // O trecho chegou ao tamanho máximo sem nada que pedisse o jogador: para mesmo assim.
  if (!vida.momento && anosNoTrecho + 1 >= trecho) { vida = marcar(vida, 0, 1); return { vida, parou: 'trecho', viveu: true }; }
  return { vida, viveu: true };
}

/** Um trecho inteiro, de uma vez (os testes e a medida usam; a tela vai passo a passo). */
export function correrTrecho57(v: Vida, trecho = TRECHO57): { vida: Vida; parou: Motivo57; aviso?: string; anos: number } {
  let anos = 0;
  for (let k = 0; k < 400; k++) {
    const p = passoRapido57(v, anos, trecho);
    v = p.vida;
    if (p.viveu) anos++;
    if (p.parou) return { vida: v, parou: p.parou, aviso: p.aviso, anos };
  }
  return { vida: v, parou: 'aviso', aviso: 'O trecho não terminou.', anos };
}

const PESO: Record<Entrada['relevancia'], number> = { marco: 3, biografia: 2, cotidiano: 1, tecnico: 0 };
const cortar = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

/** O resumo do trecho em até três linhas: o que mais pesou do que entrou na biografia desde `desde`, na ordem em que aconteceu. */
export function resumoDoTrecho57(v: Vida, desde: number): string[] {
  const novas = v.biografia.slice(desde).map((e, k) => ({ e, k })).filter(x => PESO[x.e.relevancia] > 0);
  return [...novas].sort((a, b) => PESO[b.e.relevancia] - PESO[a.e.relevancia] || b.k - a.k).slice(0, 3).sort((a, b) => a.k - b.k).map(x => cortar(x.e.texto, 160));
}

/** Por que parou, em palavras. */
export function motivoEmPalavras57(m: Motivo57, v: Vida, aviso?: string): string {
  switch (m) {
    case 'decisao': return `Uma decisão que pesa: ${v.momento?.titulo ?? 'a sua vez'}.`;
    case 'idade': return `Você fez ${idade(v)} anos: uma boa hora de olhar a vida.`;
    case 'trecho': return `Passaram ${TRECHO57} anos sem nada que pedisse você: uma parada para olhar a vida.`;
    case 'morte': return 'A vida terminou.';
    case 'aviso': return aviso ?? 'O jogo pede a sua atenção.';
    case 'espera': return aviso ?? 'Alguém espera a sua resposta.';
  }
}
