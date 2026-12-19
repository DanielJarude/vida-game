/**
 * A peneira (ou a seletiva): um teste em dois momentos, não um dado.
 *
 *   o treino do começo (fundamentos, primeiros minutos)
 *   → o jogo-treino (os últimos minutos, quando o cansaço aparece)
 *   → a lista dos nomes chamados
 *
 * O que decide, nessa ordem de peso: a TÉCNICA construída (anos de prática
 * × intensidade × facilidade), o FÍSICO (forma, e se ela aguentou o jeito de
 * jogar escolhido), a LEITURA de jogo (tempo de prática competitiva), a
 * CABEÇA (nervos) e a idade na janela certa. A abordagem escolhida em cada
 * momento pesa conforme quem a pessoa é: arriscar a jogada difícil ajuda
 * quem tem técnica e afunda quem não tem; correr em todas é bom para quem
 * tem fôlego. E o dia conta — há centenas de garotos e poucas vagas.
 *
 * Quem não passa sai com uma devolutiva (o treinador gostou disto, faltou
 * aquilo), com prática acumulada e, se ficou perto, com a porta de tentar de
 * novo mais cedo.
 */

import type { Rng } from '../rng';
import { clamp } from '../rng';
import type { Devolutiva, Dominio, Vida } from '../tipos';
import { idade } from '../nucleo';
import { habilidade } from './frentes';
import { estruturaEsportiva } from '../dados/mercado';
import { anoDe, idadeEm } from '../tempo';
import { predisposicao } from './predisposicao';
import { vantagemDeEstatura } from './modalidades';
import { roteiroDaSeletiva60 } from './roteiroSeletiva60';

export type Aspecto = 'tecnica' | 'fisico' | 'leitura' | 'nervos';

export interface OpcaoPeneira { id: string; texto: (d: Dominio) => string; ajuste: (a: Aspectos) => number }
export interface EtapaPeneira { id: 'comeco' | 'final'; texto: (d: Dominio, lugar: string) => string; opcoes: OpcaoPeneira[] }

export interface Aspectos { tecnica: number; fisico: number; leitura: number; nervos: number; h: number; forma: number }

const futebol = (d: Dominio) => d === 'futebol';

export const ETAPAS_PENEIRA: EtapaPeneira[] = [
  {
    id: 'comeco',
    // VIDA 60: cada esporte tem a sua cena (`roteiroSeletiva60`); o futebol segue com a de sempre.
    texto: (d, lugar) => (futebol(d)
      ? `${lugar}, oito da manhã. Duzentos garotos de colete, três treinadores de prancheta. Primeiro, fundamentos: passe, domínio, finalização.`
      : roteiroDaSeletiva60(d)?.comeco(lugar) ?? `${lugar}, sete da manhã. Dezenas de atletas, os técnicos com a prancheta na mão. Primeiro, a bateria de testes técnicos.`),
    opcoes: [
      { id: 'simples', texto: d => (futebol(d) ? 'Fazer o simples bem feito, sem inventar' : roteiroDaSeletiva60(d)?.opcoesComeco.simples ?? 'Executar com calma, sem pressa'), ajuste: a => (a.h >= 62 ? 0.25 : 0.4) },
      { id: 'arriscar', texto: d => (futebol(d) ? 'Arriscar a jogada difícil para aparecer' : roteiroDaSeletiva60(d)?.opcoesComeco.arriscar ?? 'Forçar o ritmo para marcar um bom resultado'), ajuste: a => (a.h >= 70 ? 0.7 : a.h >= 62 ? 0 : -0.6) },
      { id: 'intensidade', texto: d => (futebol(d) ? 'Correr em todas, mostrar vontade' : roteiroDaSeletiva60(d)?.opcoesComeco.intensidade ?? 'Dar tudo em todas as provas, mostrar vontade'), ajuste: a => (a.forma >= 60 ? 0.5 : -0.25) },
      // Ter alguém de casa na arquibancada acalma quem está nervoso.
      { id: 'familia', texto: d => (futebol(d) ? 'Olhar para a arquibancada, onde alguém de casa veio junto, e jogar tranquilo' : roteiroDaSeletiva60(d)?.opcoesComeco.familia ?? 'Olhar para a arquibancada, onde alguém de casa veio junto, e ficar tranquilo'), ajuste: a => (a.nervos < 0 ? 0.35 : 0.1) }
    ]
  },
  {
    id: 'final',
    texto: d => (futebol(d)
      ? 'Jogo-treino, últimos vinte minutos. As pernas pesam; os treinadores começam a anotar nomes.'
      : roteiroDaSeletiva60(d)?.fim ?? 'A prova final. O corpo já sente o dia inteiro; os técnicos se aproximam para anotar.'),
    opcoes: [
      { id: 'poupar', texto: d => (futebol(d) ? 'Guardar fôlego para o fim' : roteiroDaSeletiva60(d)?.opcoesFim.poupar ?? 'Guardar fôlego para o fim'), ajuste: a => (a.forma < 55 ? 0.45 : -0.2) },
      { id: 'chamar', texto: d => (futebol(d) ? 'Pedir a bola e chamar o jogo' : roteiroDaSeletiva60(d)?.opcoesFim.chamar ?? 'Dar tudo no final'), ajuste: a => (a.h >= 68 && a.nervos >= -0.1 ? 0.6 : a.h < 60 ? -0.4 : 0.05) },
      { id: 'coletivo', texto: d => (futebol(d) ? 'Jogar para o time: tocar, se movimentar, marcar' : roteiroDaSeletiva60(d)?.opcoesFim.coletivo ?? 'Seguir a estratégia combinada com o treinador'), ajuste: a => (a.leitura >= 0.2 ? 0.5 : 0.2) }
    ]
  }
];

/**
 * Como a pessoa chega à peneira (antes do dia). Cada aspecto tem uma fonte:
 *   técnica  a habilidade DA MODALIDADE (só a prática dela a constrói);
 *   físico   o condicionamento (academia, treino), a predisposição física
 *            (o corpo que responde) e a saúde — é modificador, não técnica;
 *   leitura  anos de prática competitiva, a regularidade (quem parou e
 *            voltou perde ritmo de jogo) e a idade em que começou;
 *   nervos   a cabeça do momento e as peneiras que já fez (quem já passou
 *            por uma sabe como é).
 */
export function aspectos(v: Vida, d: Dominio, anteriores = v.fatos[`peneiras_${d}`] ?? 0): Aspectos {
  const h = habilidade(v, d);
  const f = v.caminhos.frentes[d];
  const anosDePratica = (f?.meses ?? 0) / 12;
  const inicio = f ? idadeEm(v.eu.tNasc, f.tInicio) : idade(v);
  const cedo = inicio <= 9 ? 0.08 : inicio >= 15 ? -0.08 : 0;
  const retomadas = Math.min(3, f?.retomadas ?? 0);
  const saude = Math.max(0, 60 - v.corpo.saude) / 40 + v.corpo.condicoes.filter(c => c.id === 'coluna' && !c.tratando).length * 0.2;
  const tentativas = Math.min(2, anteriores);
  return {
    h,
    forma: v.corpo.forma,
    tecnica: (h - 66) / 20,
    // No basquete, a estatura entra no físico (a seletiva mede na entrada): ajuda muito o alto, cobra do baixo.
    fisico: (v.corpo.forma - 45) / 40 + predisposicao(v, 'fisica') * 0.15 - saude + (d === 'basquete' ? vantagemDeEstatura(v) : 0),
    leitura: Math.min(1, anosDePratica / 6) - 0.35 + ((v.rotinas.find(x => x.id === d)?.nivel ?? 1) >= 2 ? 0.1 : 0) + cedo - retomadas * 0.05,
    nervos: clamp(-(v.mente.estresse - 40) / 60 + tentativas * 0.08, -0.6, 0.45)
  };
}

export interface ResultadoPeneira {
  passou: boolean;
  perto: boolean;
  forte: Aspecto;
  fraco: Aspecto;
  falta: NonNullable<Devolutiva['falta']>;
  pontos: number;
}

/**
 * O resultado: técnica pesa mais; físico, leitura e cabeça completam; as
 * abordagens ajustam; a idade fora do melhor momento e a concorrência da
 * cidade pesam; o dia (acaso) decide o que está na margem.
 */
export function avaliarPeneira(v: Vida, r: Rng, d: Dominio, municipioId: string, notas: { comeco?: string; final?: string }, bonus: number, amador = false): ResultadoPeneira {
  // A tentativa de agora já foi contada: as anteriores são as outras.
  const a = aspectos(v, d, Math.max(0, (v.fatos[`peneiras_${d}`] ?? 1) - 1));
  // O teste do time de cima (rota amadora): a régua é a técnica de quem joga o estadual (a barra da divisão),
  // e a idade não é desconto — o clube pequeno quer quem joga hoje. Não há bônus por ter começado tarde.
  if (amador) a.tecnica = (a.h - 74) / 14;
  // Correr em todas cobra a conta no fim de quem não tem fôlego.
  const fisico = a.fisico - (notas.comeco === 'intensidade' && a.forma < 60 ? 0.25 : 0);
  const ajustes = ETAPAS_PENEIRA.map(e => e.opcoes.find(o => o.id === notas[e.id])?.ajuste(a) ?? 0);
  const abordagem = ajustes.reduce((s, x) => s + x, 0) / ajustes.length;
  const i = idade(v);
  // REWORK 9.7 · FUT-02: no teste do time de cima, a idade pesa aos poucos depois dos 21 (antes: −0,1 de uma vez aos 24,
  // e a porta fechava aos 24).
  const idadeAjuste = amador ? (i <= 21 ? 0 : -Math.min(0.22, (i - 21) * 0.05)) : futebol(d) ? (i <= 12 ? -0.05 : i >= 17 ? -0.15 : 0) : i >= 18 ? -0.1 : 0;
  const concorrencia = !amador && estruturaEsportiva(municipioId) >= 2 ? 0.06 : 0;
  const dia = r.normal() * 0.14;
  const pontos = 0.5 * a.tecnica + 0.14 * fisico + 0.14 * a.leitura + 0.06 * a.nervos + 0.18 * abordagem + idadeAjuste + bonus + dia;
  // REWORK 2: o limiar era 0,28 com o físico inflado (quem jogava chegava a forma 100). Com o condicionamento
  // realista, 0,21 mantém a promessa da tela: quem está "no nível de uma base" costuma ser chamado; o físico só não compensa a técnica.
  const limiar = 0.21 + concorrencia;
  const valores: Record<Aspecto, number> = { tecnica: a.tecnica, fisico, leitura: a.leitura, nervos: a.nervos * 1.5 };
  const ordem = (Object.entries(valores) as [Aspecto, number][]).sort((x, y) => y[1] - x[1]);
  const forte = ordem[0][0];
  const fraco = ordem[ordem.length - 1][0];
  const passou = pontos >= limiar;
  const falta: ResultadoPeneira['falta'] = !passou && idadeAjuste <= -0.15 && a.tecnica > 0 ? 'idade' : !passou && pontos > limiar - 0.08 && a.tecnica > 0.2 ? 'concorrencia' : fraco;
  return { passou, perto: !passou && pontos >= limiar - 0.14, forte, fraco, falta, pontos };
}

const ELOGIO: Record<Aspecto, (d: Dominio) => string> = {
  tecnica: d => (futebol(d) ? 'do seu domínio de bola' : roteiroDaSeletiva60(d)?.elogio.tecnica ?? 'da sua técnica'),
  fisico: d => (futebol(d) ? 'do seu fôlego' : roteiroDaSeletiva60(d)?.elogio.fisico ?? 'do seu fôlego'),
  leitura: d => (futebol(d) ? 'da sua leitura de jogo' : roteiroDaSeletiva60(d)?.elogio.leitura ?? 'de como você lê a prova'),
  nervos: d => (futebol(d) ? 'da sua calma' : roteiroDaSeletiva60(d)?.elogio.nervos ?? 'da sua calma')
};
const CRITICA: Record<Aspecto, (d: Dominio) => string> = {
  tecnica: d => (futebol(d) ? 'a técnica ainda não está no nível da base' : roteiroDaSeletiva60(d)?.critica.tecnica ?? 'a técnica ainda não está no nível da equipe'),
  fisico: d => (futebol(d) ? 'você perdeu intensidade no fim do teste' : roteiroDaSeletiva60(d)?.critica.fisico ?? 'você perdeu intensidade no fim do teste'),
  leitura: d => (futebol(d) ? 'faltou experiência de jogo competitivo' : roteiroDaSeletiva60(d)?.critica.leitura ?? 'faltou experiência de competição'),
  nervos: d => (futebol(d) ? 'o nervosismo apareceu nas primeiras bolas' : roteiroDaSeletiva60(d)?.critica.nervos ?? 'o nervosismo apareceu no começo')
};

/* ---------------------------------------------------- A técnica, em palavras */

/**
 * A régua da técnica de quem quer uma base — em palavras, nunca número. Os
 * cortes seguem a conta da peneira: a técnica pesa metade, e quem passa
 * costuma estar "no nível de uma base" (o dia, o físico e a leitura de jogo
 * decidem a margem).
 */
export const NIVEL_TECNICA = ['começando', 'de escolinha', 'ainda longe do nível de uma base', 'perto do nível de uma base', 'no nível de uma base', 'acima do que uma base pede'] as const;
export const nivelTecnico = (h: number) => (h < 50 ? 0 : h < 60 ? 1 : h < 66 ? 2 : h < 70 ? 3 : h < 76 ? 4 : 5);

export interface LeituraTecnica {
  nivel: number;
  palavra: string;
  /** O que o treino fez no último ano. */
  ano?: string;
  /** Desde a última peneira. */
  desde?: string;
  /** Faz sentido tentar agora? */
  tentar: string;
}

/** Onde está a técnica, o que o treino fez, o que mudou desde a última peneira — e se vale tentar. */
export function lerTecnica(v: Vida, d: Dominio): LeituraTecnica {
  const h = habilidade(v, d);
  const nivel = nivelTecnico(h);
  const antes = v.fatos[`tec_${d}_antes`];
  const agora = v.fatos[`tec_${d}`];
  const ano = antes !== undefined && agora !== undefined ? (agora - antes >= 2.5 ? 'O treino do último ano apareceu: a técnica subiu bem.' : agora - antes >= 0.8 ? 'O treino do último ano rendeu um pouco.' : agora - antes <= -1 ? 'Sem treino firme, a técnica caiu no último ano.' : 'No último ano, a técnica ficou onde estava: o treino de manutenção não faz subir.') : undefined;
  const ultima = [...v.caminhos.devolutivas].reverse().find(x => x.tipo === 'peneira' && x.dominio === d && x.nivel !== undefined);
  const desde = ultima ? (ultima.nivel! < nivel ? `Desde a última peneira (${anoDe(ultima.t)}), a técnica evoluiu: de "${NIVEL_TECNICA[ultima.nivel!]}" para "${NIVEL_TECNICA[nivel]}".` : ultima.nivel! > nivel ? `Desde a última peneira (${anoDe(ultima.t)}), a técnica caiu: era "${NIVEL_TECNICA[ultima.nivel!]}".` : `Desde a última peneira (${anoDe(ultima.t)}), a técnica ainda não mudou de patamar: segue "${NIVEL_TECNICA[nivel]}".`) : undefined;
  const tentar = nivel >= 4 ? 'No nível de quem é chamado: agora pesam o dia, o físico e a leitura de jogo.' : nivel === 3 ? 'Perto: um teste agora é possível; mais um ano de treino firme aumentaria a chance.' : nivel === 2 ? 'Ainda longe: o teste é possível, mas o mais provável é ouvir que a técnica não está no nível. Treino dobrado encurta a distância.' : 'Muito cedo para um teste: é a fase de treinar.';
  return { nivel, palavra: NIVEL_TECNICA[nivel], ano, desde, tentar };
}

/** A fala do treinador, em uma frase — sem fórmula. */
export function falaDoTreinador(d: Dominio, res: ResultadoPeneira, anterior?: Aspecto): string {
  if (res.passou) return anterior ? `O treinador gostou ${ELOGIO[res.forte](d)}. O que pesou da outra vez já não apareceu.` : `O treinador gostou ${ELOGIO[res.forte](d)}.`;
  if (anterior && anterior === res.fraco && res.falta === res.fraco) return `De novo, ${CRITICA[res.fraco](d)} — o que ${ELOGIO[res.forte](d).replace(/^d[oa] /, m => (m === 'do ' ? 'o ' : 'a '))} não compensou.`;
  if (res.falta === 'idade') return `O treinador gostou ${ELOGIO[res.forte](d)}, mas disse que, nessa idade, a base procura quem já está pronto.`;
  if (res.falta === 'concorrencia') return `O treinador gostou ${ELOGIO[res.forte](d)}; ficou entre os últimos cortados. Eram poucas vagas.`;
  if (res.forte === res.fraco) return `O treinador disse que ${CRITICA[res.fraco](d)}.`;
  return `O treinador gostou ${ELOGIO[res.forte](d)}, mas ${CRITICA[res.fraco](d)}.`;
}
