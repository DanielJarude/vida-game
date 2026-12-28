/**
 * Como a interface LÊ o estado da pessoa: em palavras, com causa, e no rosto.
 *
 * Tudo aqui é derivado do motor (`sistemas/estado`): os fatores que o
 * equilíbrio anual usa são os mesmos que aparecem como "tem ajudado" e
 * "tem pesado". Nenhum número de humor, cabeça ou saúde chega à tela.
 */

import { foraAgora74 } from './v71/agora74';
import type { Dominio, Vida } from '../motor/tipos';
import { modeloFrente } from '../motor/dados/frentes';
import type { Acao } from '../motor/acoes';
import { disponibilidade } from '../motor/acoes';
import { idade } from '../motor/nucleo';
import { flex, listaNatural } from '../motor/texto';
import { leituraDoEstado, tendencia, type Dimensao, type Fator, type Tendencia } from '../motor/sistemas/estado';
import { sugestoes, type Sugestao } from '../motor/sistemas/cuidados';
import type { Expressao } from './avatar/Retrato';
import { palavraEstresse, palavraHumor, palavraSaude } from './apresentar';
import { causasDoCondicionamento, CONSUMIDORES, fatoresPessoais, NOME_PESSOAL, nivelPessoal, palavraAparencia, palavraAprendizado, palavraCondicionamento, tendenciaPessoal, valorPessoal, type DimensaoPessoal } from '../motor/sistemas/pessoa';

/** O rosto do dia: do estado real, com prioridade para o que mais pesa. */
export function expressaoDe(v: Vida): Expressao {
  const { felicidade: h, estresse: e } = v.mente;
  if (v.corpo.saude < 40 || v.corpo.condicoes.some(c => c.gravidade >= 3 && !c.tratando)) return 'doente';
  if (e >= 70) return 'tenso';
  if (h < 36) return 'abatido';
  if (e >= 55) return 'cansado';
  if (h >= 70 && e < 45) return 'bem';
  return 'neutro';
}

/** Nível 1..5 (para a escala visual): 5 é o melhor em todas as dimensões. */
export function nivel(v: Vida, d: Dimensao): number {
  const x = d === 'humor' ? v.mente.felicidade : d === 'cabeca' ? 100 - v.mente.estresse : v.corpo.saude;
  return x >= 80 ? 5 : x >= 62 ? 4 : x >= 45 ? 3 : x >= 28 ? 2 : 1;
}

export function palavra(v: Vida, d: Dimensao): string {
  return d === 'humor' ? palavraHumor(v.mente.felicidade) : d === 'cabeca' ? palavraEstresse(v.mente.estresse) : palavraSaude(v.corpo.saude);
}

/** O humor é a FELICIDADE (`mente.felicidade`) — REWORK 9.6: o nome do atributo em todas as telas (antes, "Bem-estar"). */
export const NOME_DIMENSAO: Record<Dimensao, string> = { humor: 'Felicidade', cabeca: 'Cabeça', saude: 'Saúde' };

export function palavraTendencia(t: Tendencia): string | undefined {
  return t === 'melhorando' ? 'vem melhorando' : t === 'piorando' ? 'vem piorando' : t === 'estavel' ? 'estável' : undefined;
}

/**
 * REWORK 5 — o que cada dimensão MUDA na vida (o motor de verdade a lê; não há atributo decorativo): a mesma ideia de
 * `CONSUMIDORES` das dimensões pessoais.
 */
export const USO_DIMENSAO: Record<Dimensao, string> = {
  humor: 'Pesa na vontade de praticar e estudar, no rendimento no trabalho e no jeito com as pessoas.',
  cabeca: 'Cabeça cheia por muito tempo cobra do corpo, derruba o desempenho e aumenta as brigas em casa.',
  saude: 'Decide quanto o corpo aguenta: treino, jornada, risco de doença — e quanto tempo se vive.'
};

/**
 * A TRAJETÓRIA de uma dimensão (REWORK 5): o registro anual que o motor já guarda (`mente.historico`, os últimos 8
 * aniversários) mais o agora — 0..100, "mais alto é melhor" (a cabeça vem invertida). A tela desenha a linha; nenhum
 * número aparece.
 */
export function trajetoria(v: Vida, d: Dimensao | 'forma' | 'cognicao' | 'aparencia'): number[] {
  const h = v.mente.historico ?? [];
  const de = (x: { humor: number; cabeca: number; saude: number; forma?: number; cognicao?: number; aparencia?: number }) =>
    d === 'humor' ? x.humor : d === 'cabeca' ? 100 - x.cabeca : d === 'saude' ? x.saude : x[d];
  const agora = d === 'humor' ? v.mente.felicidade : d === 'cabeca' ? 100 - v.mente.estresse : d === 'saude' ? v.corpo.saude : d === 'forma' ? v.corpo.forma : d === 'cognicao' ? v.mente.cognicao : v.corpo.aparencia;
  const pontos = h.filter(x => x.t < v.t).map(de).filter((x): x is number => typeof x === 'number');
  return [...pontos, agora].map(x => Math.max(0, Math.min(100, x)));
}

export interface LeituraDimensao {
  d: Dimensao;
  nome: string;
  palavra: string;
  nivel: number;
  tendencia: Tendencia;
  ajudando: Fator[];
  pesando: Fator[];
  cuidados: Sugestao[];
}

export function lerDimensao(v: Vida, d: Dimensao): LeituraDimensao {
  const l = leituraDoEstado(v, d);
  return {
    d, nome: NOME_DIMENSAO[d], palavra: palavra(v, d), nivel: nivel(v, d), tendencia: tendencia(v, d),
    ajudando: l.ajudando, pesando: l.pesando,
    cuidados: sugestoes(v, d, (vv, a: Acao) => disponibilidade(vv, a))
  };
}


/**
 * O momento, numa frase: o que mais marca a pessoa agora, com a causa.
 * Descreve o estado; nunca diz o que ela decidiu sentir ou fazer.
 */
export function momentoAtual(v: Vida): string {
  const i = idade(v);
  const g = v.eu.tratamento ?? v.eu.genero;
  const o = flex(g, 'o', 'a', 'e');
  if (i < 3) return 'Os primeiros anos: comer, dormir, descobrir o mundo.';
  const cab = leituraDoEstado(v, 'cabeca', 2);
  const hum = leituraDoEstado(v, 'humor', 2);
  const sau = leituraDoEstado(v, 'saude', 2);
  const causa = (f?: Fator) => (f ? `: ${f.texto}` : '');
  if (v.mente.estresse >= 70) return `No limite${causa(cab.pesando[0])}.`;
  if (v.mente.estresse >= 55) return `Anda sobrecarregad${o}${causa(cab.pesando[0])}.`;
  if (v.mente.felicidade < 36) return `Um tempo difícil${causa(hum.pesando[0])}.`;
  if (v.corpo.saude < 45) return `O corpo tem pedido atenção${causa(sau.pesando[0])}.`;
  // REWORK 7: o mesmo corte da palavra ("para baixo" é abaixo de 45 — `palavraHumor`): a frase e o cartão dizem o mesmo.
  if (v.mente.felicidade < 45) return `Anda para baixo${causa(hum.pesando[0])}.`;
  // REWORK 7: a frase não contradiz a palavra ao lado — "a cabeça vem enchendo" ao lado de "Cabeça: tranquilo" lia como
  // erro. Com a cabeça ainda tranquila, é o começo de pesar; só depois é "vem enchendo".
  if (tendencia(v, 'cabeca') === 'piorando' && cab.pesando[0]) return v.mente.estresse < 35 ? `A cabeça segue tranquila, mas ${cab.pesando[0].texto} começa a pesar.` : `A cabeça vem enchendo${causa(cab.pesando[0])}.`;
  if (tendencia(v, 'humor') === 'piorando' && hum.pesando[0]) return v.mente.felicidade >= 62 ? `Anda bem, mas ${hum.pesando[0].texto} começa a pesar.` : `O humor vem caindo${causa(hum.pesando[0])}.`;
  // Saúde ainda boa que desce não é "cobrança": é o começo de pedir cuidado.
  if (tendencia(v, 'saude') === 'piorando' && sau.pesando[0]) return v.corpo.saude >= 75 ? `A saúde segue boa, mas começa a pedir cuidado${causa(sau.pesando[0])}.` : `A saúde vem pesando${causa(sau.pesando[0])}.`;
  // VIDA 59: o Resumo não diz "um bom momento" com uma doença de nome e sem tratamento (a Saúde dizia o contrário).
  const semTratar = v.corpo.condicoes.find(c => !c.tratando && c.diagnosticada !== false && c.gravidade >= 2);
  if (semTratar) return `Com ${semTratar.nome.toLowerCase()}, sem tratamento.`;
  const la = foraAgora74(v);
  if (la) return `Um ano em ${la.cidade}, longe de casa.`;
  if (v.mente.felicidade >= 70 && v.mente.estresse < 40) return `Um bom momento${causa(hum.ajudando[0])}.`;
  if (tendencia(v, 'humor') === 'melhorando' && hum.ajudando[0]) return `As coisas vêm melhorando${causa(hum.ajudando[0])}.`;
  const bom = hum.ajudando[0];
  return bom ? `Anda ${palavraHumor(v.mente.felicidade)}, com ${bom.texto}.` : 'Levando a vida, um ano de cada vez.';
}

/** O estado pede atenção? (Para o painel "Agora" — um sinal, não uma tarefa.) */
export function sinalPessoal(v: Vida): string | undefined {
  // REWORK 10.5 · SAU-02: o sinal do corpo vale para a criança também (o caminho dela é pedir aos responsáveis).
  if (idade(v) >= 4 && idade(v) < 10 && v.corpo.condicoes.some(c => c.diagnosticada === false || (c.cronica && !c.tratando))) return 'O corpo tem dado sinais.';
  if (idade(v) < 10) return undefined;
  if (v.mente.estresse >= 60) return 'A cabeça anda cheia.';
  if (v.mente.felicidade < 40) return 'Você anda para baixo.';
  if (v.corpo.condicoes.some(c => c.diagnosticada === false)) return 'O corpo tem dado sinais.';
  if (v.corpo.condicoes.some(c => c.cronica && !c.tratando)) return 'Uma condição de saúde sem tratamento.';
  if (v.corpo.saude < 45) return 'A saúde tem pedido atenção.';
  return undefined;
}

/* ------------------------------------------------ Corpo e aprendizado */

export interface LeituraPessoal {
  d: DimensaoPessoal;
  nome: string;
  palavra: string;
  tendencia: 'melhorando' | 'piorando' | 'estavel' | 'sem_dado';
  ajuda: string[];
  pesa: string[];
  /**
   * As causas numa frase (ou duas), na ordem que a tendência pede: quem vem
   * piorando lê primeiro o que pesa; quem vem melhorando, o que ajuda. É
   * ESTA frase que a tela mostra — nunca as listas soltas com sinais.
   */
  causas: string;
  /** Quem usa isso no motor, em palavras. */
  uso: string;
  /** Onde se mexe nisso. */
  ir?: { aba: 'tempo' | 'estudos' | 'trabalho'; rotulo: string };
}

/**
 * Condicionamento, aparência e aprendizado em palavras — com as MESMAS
 * causas que o motor usa no desenvolvimento do ano (`sistemas/pessoa`).
 */
export function lerPessoal(v: Vida, d: DimensaoPessoal): LeituraPessoal {
  const fatores = fatoresPessoais(v, d);
  const i = idade(v);
  const valor = valorPessoal(v, d);
  const palavra = d === 'condicionamento' ? palavraCondicionamento(valor) : d === 'aparencia' ? palavraAparencia(valor) : palavraAprendizado(valor);
  const tend = tendenciaPessoal(v, d);
  let ajuda: string[];
  let pesa: string[];
  if (d === 'condicionamento') {
    // A mesma fonte do motor: causas coerentes com a direção medida (a lesão que já sarou, o fim da infância).
    const c = causasDoCondicionamento(v);
    ajuda = c.aFavor;
    pesa = c.contra;
  } else {
    ajuda = fatores.filter(f => f.efeito > 0).sort((a, b) => b.efeito - a.efeito).map(f => f.texto);
    pesa = fatores.filter(f => f.efeito < 0).sort((a, b) => a.efeito - b.efeito).map(f => f.texto);
    if (d === 'aprendizado' && !fatores.some(f => f.id === 'estimulo') && i >= 10) pesa.push('nada que exercite a cabeça fora da obrigação');
  }
  ajuda = ajuda.slice(0, 2);
  pesa = pesa.slice(0, 2);
  const ir = d === 'aprendizado' ? { aba: 'tempo' as const, rotulo: 'Ler, xadrez, estudar — na Semana' } : d === 'condicionamento' ? (v.caminhos.esporte?.fase === 'profissional' ? { aba: 'trabalho' as const, rotulo: 'O treino do clube — em Carreira' } : { aba: 'tempo' as const, rotulo: 'Treino e movimento — na Semana' }) : undefined;
  return { d, nome: NOME_PESSOAL[d], palavra, tendencia: tend, ajuda, pesa, causas: fraseDasCausas(tend, ajuda, pesa), uso: CONSUMIDORES[d], ir };
}

/**
 * A frase das causas, montada aqui (e não na tela, com "+" e ";" soltos):
 * cada lista vira uma oração com rótulo, e a ordem segue a tendência.
 */
export function fraseDasCausas(t: LeituraPessoal['tendencia'], ajuda: string[], pesa: string[]): string {
  const a = ajuda.length ? `O que ajuda: ${listaNatural(ajuda)}.` : '';
  if (t === 'piorando') return [pesa.length ? `O que pesa: ${listaNatural(pesa)}.` : '', ajuda.length ? `O que segura: ${listaNatural(ajuda)}.` : ''].filter(Boolean).join(' ');
  if (t === 'melhorando') return [a, pesa.length ? `O que pesa agora: ${listaNatural(pesa)}.` : ''].filter(Boolean).join(' ');
  return [a, pesa.length ? `O que pesa: ${listaNatural(pesa)}.` : ''].filter(Boolean).join(' ');
}

/* ------------------------------------------------ No que a pessoa é boa */

/**
 * "Em que essa pessoa é naturalmente, e hoje, boa?" — derivado do que o
 * motor já tem, sem fonte nova e sem barra: o que ela faz bem (as frentes
 * praticadas, pela habilidade de hoje), o jeito natural para alguma coisa
 * (as predisposições, só quando marcantes, em palavras), a cabeça para
 * aprender (cognição) separada do diploma (escolaridade), o corpo separado
 * do condicionamento e da técnica. Cada linha diz de onde vem.
 */
export function noQueEBom(v: Vida): { rotulo: string; texto: string }[] {
  const out: { rotulo: string; texto: string }[] = [];
  const i = idade(v);
  if (i < 5) return out;
  const fortes = Object.entries(v.caminhos.frentes)
    .filter(([, f]) => f && f.habilidade >= 45 && v.t - f.tUltimo < 36)
    .sort((a, b) => b[1]!.habilidade - a[1]!.habilidade)
    .slice(0, 3);
  for (const [d, f] of fortes) {
    const nome = modeloFrente(d as Dominio).nome;
    out.push({ rotulo: nome.charAt(0).toUpperCase() + nome.slice(1), texto: `${f!.habilidade >= 75 ? 'muito bom' : f!.habilidade >= 60 ? 'bom de verdade' : 'se vira bem'} — técnica de hoje, feita de prática.` });
  }
  const p = v.predisposicoes;
  if (p) {
    if (p.cognitiva >= 0.3) out.push({ rotulo: 'Jeito para aprender', texto: 'aprende rápido o que é novo (é de nascença — o diploma é outra coisa).' });
    if (p.fisica >= 0.3) out.push({ rotulo: 'Jeito para o esporte', texto: 'o corpo responde ao treino mais do que o da maioria (aptidão; técnica e fôlego vêm do treino).' });
    if (p.artistica >= 0.3) out.push({ rotulo: 'Jeito para a arte', texto: 'ouvido, olho, mão — uma facilidade que a prática transforma em ofício.' });
  }
  if (i >= 12) {
    const c = v.mente.cognicao;
    const esc = v.educacao.escolaridade;
    const diploma = ['superior', 'pos', 'mestrado', 'doutorado'].includes(esc);
    if (c >= 68 && !diploma) out.push({ rotulo: 'Cabeça boa', texto: 'raciocina rápido — sem diploma superior, o que não diz nada sobre a capacidade.' });
    else if (c < 40 && diploma) out.push({ rotulo: 'Formação', texto: 'o diploma está lá; o aprendizado, hoje, anda mais lento (cansaço, cabeça cheia, a idade).' });
  }
  return out.slice(0, 5);
}

/**
 * REWORK 6 — OS SINAIS: a leitura curta de cada dimensão que existe no motor (bem-estar, cabeça, saúde e, com a idade,
 * condicionamento, aprendizado e aparência), para o painel compacto da Linha da Vida e do alto de Você. Cada sinal é
 * a mesma palavra, o mesmo nível e a mesma tendência que a leitura detalhada usa — nada calculado de novo, nada
 * inventado. Antes da idade em que uma dimensão aparece em Você, ela também não aparece aqui.
 */
export interface Sinal { id: Dimensao | DimensaoPessoal; nome: string; palavra: string; nivel: number; tendencia: Tendencia }
export function sinaisDaVida(v: Vida): Sinal[] {
  const i = idade(v);
  const dims: Dimensao[] = i >= 10 ? ['humor', 'cabeca', 'saude'] : ['humor', 'saude'];
  const pessoais: DimensaoPessoal[] = [...(i >= 6 ? ['condicionamento' as const] : []), ...(i >= 7 ? ['aprendizado' as const] : []), ...(i >= 14 ? ['aparencia' as const] : [])];
  return [
    ...dims.map(d => ({ id: d, nome: NOME_DIMENSAO[d], palavra: palavra(v, d), nivel: nivel(v, d), tendencia: tendencia(v, d) })),
    // REWORK 9.6: os nomes dos atributos (Físico, Inteligência, Beleza).
    ...pessoais.map(d => ({ id: d, nome: d === 'condicionamento' ? 'Físico' : d === 'aprendizado' ? 'Inteligência' : 'Beleza', palavra: d === 'condicionamento' ? palavraCondicionamento(valorPessoal(v, d)) : d === 'aparencia' ? palavraAparencia(valorPessoal(v, d)) : palavraAprendizado(valorPessoal(v, d)), nivel: nivelPessoal(v, d), tendencia: tendenciaPessoal(v, d) }))
  ];
}

/** REWORK 10.5 · SAU-02: o sinal pessoal de agora é de saúde (o destino é o prontuário, com o médico — não o Resumo). */
export const sinalDeSaude = (v: Vida) => { const s = sinalPessoal(v); return !!s && /corpo|saúde/.test(s); };
