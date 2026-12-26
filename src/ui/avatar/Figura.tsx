/**
 * 12.4.1 — A FIGURA DE CORPO INTEIRO. A cabeça é o próprio `Retrato` (o mesmo rosto, cabelo, barba, óculos e chapéu,
 * só sem o busto); daqui para baixo, o corpo com as proporções da idade e do tipo de corpo (`motor/sistemas/silhueta`),
 * e por cima dele cada peça em uso — a de cima, a de baixo (ou a inteira), o casaco, os calçados, o relógio, a
 * pulseira, o anel, a corrente. Nada é sorteado: sem peça comprada, a roupa de sempre (a camiseta, a calça, o tênis).
 *
 * Linguagem: a do retrato. Formas chapadas, uma sombra (o mesmo `misturar` com preto), costuras finas, sombra no chão
 * (direção A+B do REWORK 8). Nível de detalhe por tamanho: abaixo de 110 px de largura, sem estampa miúda nem costura —
 * só silhueta e cor, que é o que se lê numa miniatura.
 */

import { roupaDaDecada } from '../eras/modaDaDecada';
import { PiercingDoUmbigo } from './piercings';
import { CabeloDeCostas } from './identidade13';
import { memo, useId, type ReactElement, type ReactNode } from 'react';
import type { Genero, Visual } from '../../motor/tipos';
import type { TipoDeCorpo } from '../../motor/sistemas/silhueta';
import { lerCorpo23, REGIOES_DO_ROSTO23, type Constituicao } from '../../motor/v23/corpo/corpo23';
import { MarcasNaPele, PelosEMusculo, VolumeDoPeito } from './corpo23';
import { fatorDosPelos24, pelosDaIdade24, type RegiaoDePelo24 } from '../../motor/v24/corpo/corpo24';
import { AnelNoCorpo23, ColarNoCorpo23, PulseiraNoCorpo23 } from './joias23';
import { ColarDoRetrato } from './joias20';
import { AnelAntigo24, ColarAntigo24, PulseiraAntiga24, RelogioNoCorpo24 } from './joiasAntigas24';
import { Retrato, contrasteEntre, corDaPele, corDoCabelo, fundoDaFigura } from './Retrato';
import { ehDoRosto } from './rosto17';
import { caixaDaRegiao, TatuagensDoRosto, FundoNaPele, ladoNaTela, MapaDoCorpo, TatuagemNaPele, visivelNaVista, type ComposicaoNaFigura } from './tatuagensNaPele';
import type { TatuagemParaFigura } from '../../motor/sistemas/tatuagens';
import { REGIOES, type Lado, type LocalDeTatuagem, type RegiaoDeTatuagem } from '../../motor/dados/tatuagens';
import { misturar } from './cores';
import { BolsaDeCostas, ChapeuDeCostas, COBRE_O_ALTO_COSTAS } from './costas18';
import { acessorioDoItem, pecasDoItem, type Conjunto, type Peca } from './pecas';
import { segmentoDaMarca } from '../../motor/sistemas/perfilDaMarca';

/** VIDA 22: o acabamento (1 econômico … 5 ultraluxo) que a marca dá ao desenho da peça; sem marca, o de sempre. */
export const acabamentoDaMarca = (marca?: string): number | undefined => (marca ? segmentoDaMarca(marca) : undefined);

type P<K extends Peca['parte']> = Extract<Peca, { parte: K }>;

/** A peça em uso: `variante` (12.9) é a semente das cores escolhida na loja; sem ela, o id. */
/** VIDA 22: `marca` — a marca da peça (o acabamento que ela dá aparece no desenho: a vitrine, o provador e o corpo iguais). */
export interface PecaEmUso { itemId: string; id: string; variante?: string; marca?: string }
/** HOTFIX 11.5.1 / VIDA 12.6: uma tatuagem na figura (`sistemas/tatuagens.tatuagensNaFigura`). */
export type TatuagemNaFigura = TatuagemParaFigura;

interface Props {
  visual: Visual;
  genero: Genero;
  idade: number;
  semente?: string;
  /** A condição (`silhueta.tipoDeCorpo`) — ou, VIDA 23, a condição com a estatura de verdade e a constituição
   *  (`silhueta.corpoDaFigura`). Sem constituição aqui, vale a do `visual` (`corpo23`). */
  corpo: CorpoFig;
  /** As peças em uso (do inventário). */
  pecas: PecaEmUso[];
  /** Largura em px (a altura é o dobro). */
  largura?: number;
  rotulo?: string;
  /** Sem fundo (para pôr sobre outra superfície). */
  semFundo?: boolean;
  /** HOTFIX 11.5.1: as tatuagens (na pele, por baixo da roupa). */
  tatuagens?: TatuagemNaFigura[];
  /** De costas (o estúdio de tatuagem mostra as costas). */
  vista?: 'frente' | 'costas';
  /** Sem a parte de cima (o estúdio mostra o tronco). */
  semCima?: boolean;
  /** VIDA 12.5: o recorte (em unidades da figura) — a lupa do estúdio de tatuagem aproxima a parte do corpo escolhida. */
  foco?: Foco;
  /** VIDA 12.5: um retângulo tracejado por cima (na figura inteira, onde a lupa está olhando). */
  destaque?: Foco;
  /** VIDA 12.6: as composições (o fundo que une as tatuagens de uma parte). */
  composicoes?: ComposicaoNaFigura[];
  /** VIDA 12.6: pés descalços (o estúdio mostra o pé e o tornozelo). */
  descalco?: boolean;
  /** VIDA 12.6: o mapa do corpo — cada região vira um botão (o estúdio escolhe onde tatuar tocando no corpo). */
  aoEscolherRegiao?: (r: RegiaoDeTatuagem, lado?: Lado) => void;
  regiaoEscolhida?: { regiao: RegiaoDeTatuagem; lado?: Lado };
}

/** VIDA 12.5: um recorte da figura (x, y, largura, altura), nas unidades do viewBox (a figura tem 120 de largura). */
export interface Foco { x: number; y: number; w: number; h: number }

/* ------------------------------------------------------------------ geometria */

interface Geo {
  cx: number; pesc: number; topo: number; ombro: number; peito: number; cintura: number; quadril: number;
  yCint: number; yQuad: number; yVirilha: number; yJoelho: number; yTorn: number; yChao: number;
  braco: number; antebraco: number; coxa: number; panturrilha: number; tornozelo: number; barriga: number; busto: number;
  /** VIDA 23: a definição do músculo (0 a 2) — as linhas do braço, do peito e do abdômen na pele à mostra. */
  def: number;
}

/**
 * VIDA 23 — o corpo da figura: a condição (a vida), a estatura (desvios da média) e a constituição (`corpo23`, os doze
 * eixos). Aceita só a condição (como antes da VIDA 23).
 */
export type CorpoFig = TipoDeCorpo | { tipo: TipoDeCorpo; estatura?: number; c?: string; comp?: CompDaFigura };
/** VIDA 24: a composição (gordura `g`, músculo `m`, as regiões treinadas `r`) — a figura desenha o corpo contínuo. */
export interface CompDaFigura { g: number; m: number; r?: Partial<Record<string, number>> }
interface CorpoLido { tipo: TipoDeCorpo; c: Constituicao; z: number; comp?: CompDaFigura }
function lerCorpo(corpo: CorpoFig, visual?: Visual): CorpoLido {
  const o = typeof corpo === 'string' ? { tipo: corpo } : corpo;
  const c = lerCorpo23(o.c ?? visual?.corpo23);
  return { tipo: o.tipo, c, z: o.estatura ?? c.estatura, comp: 'comp' in o ? o.comp : undefined };
}

type Delta = Partial<Record<keyof Geo, number>>;
/** As cinco condições de antes, como deltas sobre a base (as âncoras da composição — `v24/corpo.ANCORAS24`). */
const AJUSTE: Record<TipoDeCorpo, Delta> = {
  magro: { ombro: -3, peito: -3.6, cintura: -3.6, quadril: -2.6, braco: -1.3, antebraco: -1, coxa: -2.8, panturrilha: -1.7, pesc: -0.6 },
  mediano: {},
  atletico: { ombro: 3, peito: 2, cintura: -1.6, braco: 1.1, antebraco: 0.6, coxa: 1, panturrilha: 0.7, def: 1 },
  musculoso: { ombro: 6.6, peito: 5.2, cintura: 0.4, quadril: 0.6, braco: 3.2, antebraco: 1.9, coxa: 2.6, panturrilha: 1.5, pesc: 2, def: 2 },
  acima_do_peso: { ombro: 2.6, peito: 5.4, cintura: 9, quadril: 6.6, braco: 2.6, antebraco: 1.5, coxa: 4.4, panturrilha: 2.6, barriga: 5, pesc: 1.3 }
};
const somar = (a: Delta, b: Delta, k = 1): Delta => { const o: Delta = { ...a }; for (const [x, y] of Object.entries(b) as [keyof Geo, number][]) o[x] = (o[x] ?? 0) + y * k; return o; };
/** A gordura: abaixo da média, o "magro" proporcional; acima, o "acima do peso" — distribuído pela constituição. */
function deltaDaGordura(gord: number, c?: Constituicao): Delta {
  if (gord <= 0) return somar({}, AJUSTE.magro, -gord / 1.5);
  const d = somar({}, AJUSTE.acima_do_peso, gord / 2.2);
  if (!c) return d;
  // Onde acumula: a "maçã" (barriga e cintura), a "pera" (quadril e coxas), os braços, as panturrilhas.
  const maca = 1 + 0.2 * (c.barriga + c.cintura * 0.6), pera = 1 + 0.2 * (c.coxas + c.quadril * 0.4);
  return { ...d, cintura: d.cintura! * maca, barriga: d.barriga! * maca, quadril: d.quadril! * pera, coxa: d.coxa! * pera, braco: d.braco! * (1 + 0.2 * c.bracos), antebraco: d.antebraco! * (1 + 0.15 * c.bracos), panturrilha: d.panturrilha! * (1 + 0.15 * c.panturrilhas) };
}
const M1 = somar(AJUSTE.atletico, deltaDaGordura(-0.5), -1), M2 = somar(AJUSTE.musculoso, deltaDaGordura(-0.3), -1);
/** O músculo: até 1, o "atlético" (sem a parte da gordura); de 1 a 2,2, até o "musculoso". Abaixo de 0, mais fino. */
function deltaDoMusculo(m: number): Delta {
  if (m <= 0) { const d = somar({}, M1, m * 0.6); d.def = 0; return d; }
  if (m <= 1) return somar({}, M1, m);
  return somar(somar({}, M1), somar(M2, M1, -1), (m - 1) / 1.2);
}
/** O músculo a mais de cada região treinada com foco. */
const REGIAO_DO_MUSCULO: Record<string, Delta> = {
  bracos: { braco: 1, antebraco: 0.5 }, ombros: { ombro: 1.8 }, peito: { peito: 1.4 }, costas: { ombro: 1, peito: 0.5 },
  abdomen: { def: 0.6 }, pernas: { coxa: 1.3, panturrilha: 0.8 }, gluteos: { quadril: 1.1, coxa: 0.3 }
};

/**
 * O corpo adulto: a base do gênero, a CONSTITUIÇÃO (VIDA 23: cada eixo soma na largura ou no comprimento certo — a
 * estrutura alarga tudo um pouco; as pernas descem o joelho, o tornozelo e o chão), a CONDIÇÃO e a idade. Depois, os
 * limites que impedem deformação. Constituição na base e condição sem composição: exatamente o corpo de antes.
 *
 * VIDA 24: com a COMPOSIÇÃO (`comp`), a condição é contínua — a gordura (com a distribuição da constituição: os eixos de
 * cintura, barriga, coxas, braços e panturrilhas pesam mais quanto mais gordura houver) e o músculo (o eixo do músculo
 * não desenha músculo pronto: é a facilidade de ganhar; o músculo é o da composição). E a CRIANÇA tem corpo de criança:
 * até a puberdade, a constituição e a composição aparecem só em parte, sem cintura marcada nem músculo desenhado.
 */
function geometria(genero: Genero, tipo: TipoDeCorpo, idade: number, c?: Constituicao, comp?: CompDaFigura): Geo {
  const fem = genero === 'feminino', masc = genero === 'masculino';
  const g: Geo = {
    cx: 60, pesc: masc ? 6.4 : 5.4, topo: 66, ombro: masc ? 23 : fem ? 19.5 : 21, peito: masc ? 21 : fem ? 18.5 : 19.5,
    cintura: masc ? 16.5 : fem ? 13.6 : 15, quadril: masc ? 18 : fem ? 20.5 : 19, yCint: 108, yQuad: 124, yVirilha: 133,
    yJoelho: 178, yTorn: 222, yChao: 232, braco: masc ? 4.4 : 3.8, antebraco: masc ? 3.6 : 3.1, coxa: masc ? 8.6 : 9, panturrilha: masc ? 5.8 : 5.4, tornozelo: 3.2, barriga: 0, busto: fem ? 1 : 0, def: 0
  };
  const neutra = !c || Object.values(c).every(x => x === 0);
  const novo = !!comp;
  // A gordura da composição pesa a distribuição de nascença (com pouca gordura, quase não aparece).
  const kd = novo ? Math.max(0.25, Math.min(1.4, 0.55 + 0.35 * comp!.g)) : 1;
  if (c && !neutra) {
    const f = 1 + 0.06 * c.estrutura;
    for (const k of ['pesc', 'ombro', 'peito', 'cintura', 'quadril', 'braco', 'antebraco', 'coxa', 'panturrilha', 'tornozelo'] as const) g[k] *= f;
    g.ombro += 2.4 * c.ombros; g.peito += 0.7 * c.ombros;
    g.peito += 1.5 * c.peito; g.busto = Math.max(0, g.busto + (fem ? 0.6 : 0.35) * c.peito);
    g.cintura += 2.1 * c.cintura * kd;
    g.quadril += 2.3 * c.quadril; g.coxa += 0.45 * c.quadril;
    g.braco += 0.95 * c.bracos * kd; g.antebraco += 0.55 * c.bracos * kd;
    g.coxa += 1.6 * c.coxas * kd;
    g.panturrilha += 1.0 * c.panturrilhas * (novo ? 0.8 : 1); g.tornozelo += 0.2 * c.panturrilhas;
    if (c.barriga > 0) { g.barriga += 2.6 * c.barriga * kd; g.cintura += 0.8 * c.barriga * kd; } else g.cintura += 0.6 * c.barriga * kd;
    if (!novo) { g.braco += 0.5 * c.musculo; g.antebraco += 0.3 * c.musculo; g.panturrilha += 0.35 * c.musculo; g.coxa += 0.45 * c.musculo; g.ombro += 0.5 * c.musculo; g.def = Math.max(0, c.musculo); }
    // O comprimento das pernas: o joelho, o tornozelo e o chão descem (ou sobem); o tronco fica.
    const L = c.pernas * 5;
    g.yVirilha += L * 0.12; g.yJoelho += L * 0.55; g.yTorn += L; g.yChao += L;
  }
  let d: Delta;
  if (novo) {
    d = somar(deltaDaGordura(comp!.g, c && !neutra ? c : undefined), deltaDoMusculo(comp!.m));
    for (const [reg, x] of Object.entries(comp!.r ?? {})) if (REGIAO_DO_MUSCULO[reg] && x) d = somar(d, REGIAO_DO_MUSCULO[reg], x);
    // A definição aparece com pouca gordura (a mesma conta de `v24/corpo.definicao24`).
    d.def = Math.max(0, (d.def ?? 0) * (comp!.g <= 0 ? 1 : Math.max(0, 1 - comp!.g * 0.8)));
  } else d = AJUSTE[tipo];
  for (const [k, x] of Object.entries(d) as [keyof Geo, number][]) g[k] += x;
  // Na velhice os ombros caem um pouco e a cintura alarga.
  if (idade >= 65) { g.ombro -= 1; g.cintura += 1.4; g.barriga += 1; }
  if (!neutra || novo) {
    // Os limites (só para a constituição/composição novas — o corpo de antes fica idêntico): nada fino demais, a cintura
    // nunca muito além do peito e do quadril, os ombros nunca dentro do peito, a barriga com um teto, o braço proporcional.
    g.def = Math.min(2, g.def);
    g.peito = Math.max(14, g.peito); g.quadril = Math.max(13.5, g.quadril); g.ombro = Math.max(g.peito - 0.5, 15, g.ombro);
    g.cintura = Math.min(Math.max(10.5, g.cintura), Math.max(g.peito, g.quadril) + (novo ? 3.5 : 9));
    g.barriga = Math.min(10, Math.max(0, g.barriga));
    g.braco = Math.min(Math.max(2.6, g.braco), g.ombro * 0.38); g.antebraco = Math.min(Math.max(2.2, g.antebraco), g.braco);
    g.coxa = Math.min(Math.max(5.6, g.coxa), g.quadril * 0.78); g.panturrilha = Math.min(Math.max(3.6, g.panturrilha), g.coxa * 0.86);
    g.tornozelo = Math.min(Math.max(2.4, g.tornozelo), g.panturrilha * 0.7); g.pesc = Math.max(4.2, g.pesc);
  }
  // O corpo de antes (constituição na base, sem composição) não ganha desenho novo: a definição só com a VIDA 23/24.
  g.def = neutra && !novo ? 0 : Math.min(2, g.def);
  if (idade < 15 && (novo || !neutra)) corpoDeCrianca(g, genero, idade);
  return g;
}

/**
 * VIDA 24 — a criança não é um adulto pequeno: até a puberdade o tronco é mais reto (a cintura quase na largura do
 * peito e do quadril), ombros e quadril quase iguais nos gêneros, sem busto nem músculo desenhado; o que a constituição
 * e a composição pedem aparece aos poucos, inteiro aos 15.
 */
function corpoDeCrianca(g: Geo, genero: Genero, idade: number): void {
  const k = Math.max(0, Math.min(1, (idade - 6) / 9));
  const base = geometria(genero, 'mediano', 30);
  const media = { ombro: 20.5, peito: 19.4, cintura: 16.6, quadril: 18.6, braco: 3.7, antebraco: 3.1, coxa: 8, panturrilha: 5.4, pesc: 5.4 } as const;
  for (const key of Object.keys(media) as (keyof typeof media)[]) {
    const crianca = media[key] + (base[key] - media[key]) * k * 0.6;
    g[key] = crianca + (g[key] - base[key]) * (0.35 + 0.65 * k);
  }
  g.cintura = Math.max(g.cintura, Math.min(g.peito, g.quadril) - 2.5 * k);
  g.barriga *= 0.35 + 0.65 * k;
  g.busto = idade >= 12 ? g.busto * Math.min(1, (idade - 11) / 4) : 0;
  g.def = idade >= 13 ? g.def * Math.min(1, (idade - 12) / 3) : 0;
}

/** A escala do corpo pela idade (a cabeça fica do mesmo tamanho: a criança tem cabeça grande para o corpo). */
function escalaDaIdade(i: number): number {
  if (i <= 4) return 0.5;
  if (i <= 8) return 0.56 + (i - 5) * 0.035;
  if (i <= 12) return 0.7 + (i - 9) * 0.045;
  if (i <= 16) return 0.88 + (i - 13) * 0.03;
  return 1;
}
/**
 * VIDA 23: a escala do corpo (abaixo do pescoço) pela idade E pela estatura — cada desvio da média, uns 3,2% (a pessoa
 * de 1,90 m é ~7% maior que a média; a cabeça é a mesma: o alto tem a cabeça menor para o corpo). Na criança, a
 * estatura entra aos poucos, com o crescimento.
 */
function escalaDoCorpo(idade: number, z: number): number {
  const cresce = Math.max(0, Math.min(1, (idade - 4) / 13));
  return escalaDaIdade(idade) * (1 + 0.042 * Math.max(-2.2, Math.min(2.2, z)) * cresce);
}
/** O corpo montado (a geometria e a escala) — o mesmo para a figura, as lupas e as miniaturas. */
function montar(genero: Genero, corpo: CorpoFig, idade: number, visual?: Visual): { g: Geo; esc: number; tipo: TipoDeCorpo } {
  const k = lerCorpo(corpo, visual);
  return { g: geometria(genero, k.tipo, idade, k.c, k.comp), esc: escalaDoCorpo(idade, k.z), tipo: k.tipo };
}

const lado = (g: Geo, s: 1 | -1, dx: number) => g.cx + s * dx;
/** O mesmo hash do `Retrato` (a cor do chapéu de costas é a da frente). */
function hashDoRetrato(s: string): number { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

/** A altura da figura inteira (o viewBox), pela idade. */
function alturaDaFigura(g: Geo, esc: number): number {
  return Math.max(150, Math.ceil(g.topo + (g.yChao + 4 - g.topo) * esc + 4));
}

/**
 * VIDA 12.5 — A LUPA DO ESTÚDIO: o recorte que mostra a parte do corpo escolhida com o entorno que dá a referência (o
 * peito com os ombros; o braço inteiro, do ombro ao pulso; a perna, da virilha ao tornozelo; as costas inteiras; o
 * pescoço com a cabeça). É a MESMA geometria das tatuagens (`areaDaParte`): a lupa só muda o viewBox, então a
 * anatomia, a escala e o lugar de cada desenho são os de verdade. `perto` aproxima mais (1 = a região; 2 = o dobro),
 * sempre em torno da área tatuável da parte. O recorte tem sempre a proporção 3 : 4, para a moldura não pular.
 */
/**
 * 12.7 — o recorte que mostra uma PEÇA (a vitrine e o guarda-roupa): a parte de cima, a de baixo, o corpo inteiro (o
 * vestido, o terno), os pés, o pulso e a mão, o pescoço. A mesma geometria da figura: a miniatura é a peça de verdade
 * no corpo de quem vai usar, só mais perto.
 */
export function focoDaPeca(genero: Genero, corpo: CorpoFig, idade: number, lugar: string): Foco {
  const { g, esc } = montar(genero, corpo, idade);
  const H = alturaDaFigura(g, esc);
  const ty = (y: number) => g.topo + (y - g.topo) * esc;
  const caixa: Record<string, [number, number, number, number]> = {
    tronco: [g.cx, g.topo - 14, g.yQuad + 8, (g.ombro + 14) * 2], casaco: [g.cx, g.topo - 14, g.yQuad + 26, (g.ombro + 16) * 2],
    pernas: [g.cx, g.yCint - 6, g.yTorn + 4, (g.quadril + 14) * 2], corpo: [g.cx, 4, g.yChao + 2, (g.ombro + 16) * 2],
    // O relógio no pulso esquerdo da pessoa (à direita de quem olha); a pulseira e o anel, no outro.
    pes: [g.cx, g.yTorn - 4, g.yChao + 4, 38], pulso: [g.cx + g.ombro + 2.6, 124, 150, 24], pulseira: [g.cx - g.ombro - 2.6, 124, 150, 24],
    anel: [g.cx - g.ombro - 2.7, 132, 158, 22], joia: [g.cx, g.topo - 8, g.topo + 30, 54],
    // VIDA 20: a aliança (na outra mão) e a tornozeleira (o tornozelo esquerdo da pessoa).
    alianca: [g.cx + g.ombro + 2.7, 132, 158, 22], tornozelo: [g.cx + g.quadril * 0.44, g.yTorn - 16, g.yTorn + 8, 30],
    // VIDA 17: a bolsa (o tronco e a mão: cabe a cruzada, a sacola e a de mão).
    bolsa: [g.cx, g.topo - 6, 166, (g.ombro + 18) * 2],
    // 12.9: o umbigo (o piercing), a barriga em volta.
    umbigo: [g.cx, g.yCint - 10, g.yCint + 14, 34]
  };
  const r = caixa[lugar] ?? caixa.corpo;
  const cy = ty((r[1] + r[2]) / 2);
  let h = (r[2] - r[1]) * esc, w = r[3] * esc;
  const cx = g.cx + (r[0] - g.cx) * esc;
  if (w / h < 0.75) w = h * 0.75; else h = w / 0.75;
  let x = cx - w / 2, y = cy - h / 2;
  if (w <= 120) x = Math.min(Math.max(0, x), 120 - w);
  if (h <= H) y = Math.min(Math.max(0, y), H - h);
  return { x: +x.toFixed(2), y: +y.toFixed(2), w: +w.toFixed(2), h: +h.toFixed(2) };
}

export function focoDaParte(genero: Genero, corpo: CorpoFig, idade: number, local: LocalDeTatuagem | 'inteiro', ladoT: Lado | undefined, vista: 'frente' | 'costas', perto = 1): Foco {
  const { g, esc } = montar(genero, corpo, idade);
  const H = alturaDaFigura(g, esc);
  // O corpo inteiro na mesma moldura 3 : 4 (a lupa não muda de tamanho ao afastar).
  if (local === 'inteiro') { const w = Math.max(120, H * 0.75); return { x: +((120 - w) / 2).toFixed(2), y: 0, w: +w.toFixed(2), h: +(w / 0.75).toFixed(2) }; }
  const s: 1 | -1 = (ladoT === 'e') !== (vista === 'costas') ? 1 : -1;
  const caixa = (cx: number, y0: number, y1: number, w: number) => ({ cx, cy: (y0 + y1) / 2, w, h: y1 - y0 });
  const r = (() => {
    switch (local) {
      case 'braco': return caixa(lado(g, s, g.ombro + 1), g.topo - 4, 150, 34);
      case 'antebraco': return caixa(lado(g, s, g.ombro + 2.4), 100, 154, 30);
      case 'ombro': return caixa(lado(g, s, g.ombro - 3), g.topo - 12, g.topo + 30, 40);
      case 'mao': return caixa(lado(g, s, g.ombro + 2.7), 128, 158, 26);
      case 'peito': return caixa(g.cx, g.topo - 10, g.topo + 34, (g.ombro + 9) * 2);
      case 'abdomen': return caixa(g.cx, g.topo + 12, g.yQuad + 6, (Math.max(g.peito, g.quadril) + 10) * 2);
      case 'costas': return caixa(g.cx, g.topo - 8, g.yQuad + 4, (g.ombro + 9) * 2);
      case 'pescoco': return caixa(g.cx, 14, g.topo + 14, 52);
      // VIDA 17: o rosto (a cabeça não escala com a idade).
      case 'rosto': return caixa(g.cx, 12, 62, 44);
      case 'coxa': return caixa(lado(g, s, g.quadril * 0.5), g.yQuad - 8, g.yJoelho + 10, 40);
      case 'panturrilha': return caixa(lado(g, s, g.quadril * 0.44), g.yJoelho - 14, g.yTorn + 10, 34);
    }
  })();
  // Os membros e o tronco vivem no corpo escalado pela idade e pela estatura (a partir da base do pescoço); a cabeça, não.
  const cabeca = local === 'pescoco' || local === 'rosto';
  const ty = (y: number) => cabeca ? y : g.topo + (y - g.topo) * esc;
  const cy = ty(r.cy);
  let h = r.h * (cabeca ? 1 : esc), w = r.w * (cabeca ? 1 : esc);
  const cx = cabeca ? r.cx : g.cx + (r.cx - g.cx) * esc;
  // A proporção fixa (3 : 4) e o quanto aproximar.
  if (w / h < 0.75) w = h * 0.75; else h = w / 0.75;
  const z = Math.max(1, perto);
  w /= z; h /= z;
  // Nunca olhar para fora da figura (desliza o recorte para dentro, quando cabe).
  let x = cx - w / 2, y = cy - h / 2;
  if (w <= 120) x = Math.min(Math.max(0, x), 120 - w);
  if (h <= H) y = Math.min(Math.max(0, y), H - h);
  return { x: +x.toFixed(2), y: +y.toFixed(2), w: +w.toFixed(2), h: +h.toFixed(2) };
}

/** O tronco (do pescoço ao quadril), com folga para a roupa. */
/**
 * VIDA 18: `mod` muda a modelagem — `caixa` (a cintura quase na largura do peito: a camiseta reta), `ajustada` (marca a
 * cintura), `ampla` (folgada no corpo todo), `tunica` (abre do peito para baixo) — e `curva` faz a barra da camisa (mais
 * longa no meio, subindo nas laterais).
 */
function tronco(g: Geo, folga = 0, ate = g.yQuad, alarga = 1, mod?: { modelo?: string; curva?: boolean }): string {
  const o = g.ombro + folga, p = g.peito + folga;
  const m = mod?.modelo;
  let c = (g.cintura + folga) * alarga, q = (g.quadril + folga) * alarga;
  if (m === 'caixa') { c = Math.max(c, (p * 0.62 + q * 0.38)); q = Math.max(q, p * 0.98); }
  else if (m === 'ajustada') { c = Math.max(g.cintura + folga * 0.4, c - 1.2); }
  else if (m === 'ampla') { c = Math.max(c, p + 0.4); q = Math.max(q, p + 1.6); }
  else if (m === 'tunica') { c = Math.max(c, p - 0.4); q = q * 1.12 + 1.5; }
  else if (m === 'fluida') { c = Math.max(c, (p + c) / 2); q = q * 1.04 + 1; }
  const yA = g.topo + 18;
  const ombro = (s: 1 | -1) => `${lado(g, s, o)} ${g.topo + 6}`;
  const fimLado = Math.min(ate, g.yQuad);
  const perf = perfilDoTronco(g, p, c, q, g.barriga, fimLado);
  // A barra: na largura em que o lado parou (a peça curta para antes do quadril).
  const wb = perf[perf.length - 1][0];
  const esq = perf.map(([w, y]) => [lado(g, -1, w), y] as [number, number]);
  const dir = perf.map(([w, y]) => [lado(g, 1, w), y] as [number, number]).reverse();
  return `M ${lado(g, -1, g.pesc + 1)} ${g.topo} C ${lado(g, -1, o * 0.7)} ${g.topo + 0.5} ${lado(g, -1, o)} ${g.topo + 2} ${ombro(-1)}
    L ${lado(g, -1, p)} ${yA}${curva(esq)}
    L ${lado(g, -1, wb)} ${mod?.curva ? ate - 3 : ate} ${mod?.curva ? `Q ${g.cx} ${ate + 4.5} ${lado(g, 1, wb)} ${ate - 3}` : `L ${lado(g, 1, wb)} ${ate}`} L ${lado(g, 1, wb)} ${fimLado}${curva(dir)}
    L ${ombro(1)} C ${lado(g, 1, o)} ${g.topo + 2} ${lado(g, 1, o * 0.7)} ${g.topo + 0.5} ${lado(g, 1, g.pesc + 1)} ${g.topo} Z`;
}

const n2f = (x: number) => Math.round(x * 100) / 100;
/** VIDA 24: uma curva suave (Catmull-Rom em Bézier) pelos pontos — as transições do corpo sem quinas nem pontas. Começa no
 *  primeiro ponto (que já é o ponto atual do caminho). */
function curva(pts: [number, number][]): string {
  let d = '';
  for (let k = 0; k < pts.length - 1; k++) {
    const p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(pts.length - 1, k + 2)];
    d += ` C ${n2f(p1[0] + (p2[0] - p0[0]) / 6)} ${n2f(p1[1] + (p2[1] - p0[1]) / 6)} ${n2f(p2[0] - (p3[0] - p1[0]) / 6)} ${n2f(p2[1] - (p3[1] - p1[1]) / 6)} ${n2f(p2[0])} ${n2f(p2[1])}`;
  }
  return d;
}

/**
 * VIDA 24 — o lado do tronco, da axila ao quadril (meia-largura × altura): as costelas, a cintura, a barriga (a gordura
 * da barriga e dos flancos é mais larga em volta do umbigo e desce suave até o quadril — um volume arredondado, nunca a
 * ponta que a curva antiga fazia na cintura), o alto do quadril e o quadril. Para no `ate` (a barra de uma peça curta).
 */
function perfilDoTronco(g: Geo, p: number, c: number, q: number, b: number, ate: number): [number, number][] {
  const yA = g.topo + 18;
  const pts: [number, number][] = [
    [p, yA],
    [Math.max(c, p - 0.6 - Math.max(0, p - c) * 0.3) + b * 0.15, (yA + g.yCint) / 2],
    [Math.min(c + b * 0.32, Math.max(p, q) + 3.5), g.yCint - 1],
    [Math.min(c + (q - c) * 0.55 + b * 0.22, Math.max(p, q) + 3), g.yCint + 8],
    [q + b * 0.08, g.yQuad - 1.5],
    [q, g.yQuad]
  ];
  const out: [number, number][] = [];
  for (let k = 0; k < pts.length; k++) {
    const [w, y] = pts[k];
    if (y < ate - 0.01) { out.push([w, y]); continue; }
    const [w0, y0] = pts[k - 1] ?? pts[0];
    out.push([y === y0 ? w : w0 + (w - w0) * (ate - y0) / (y - y0), ate]);
    break;
  }
  return out;
}

/** Um braço (do ombro ao pulso) com folga; `ate` corta (a manga curta). */
function braco(g: Geo, s: 1 | -1, folga = 0, ate = 140): string {
  const ox = g.ombro - 1.5, ex = g.ombro + 2.2, wx = g.ombro + 2.6;
  const yE = 108, yW = 140;
  const b = g.braco + folga, a = g.antebraco + folga;
  const pts: [number, number, number][] = [[g.topo + 5, ox + b * 0.35, b], [yE, ex, b * 0.86], [yW, wx, a * 0.85]];
  const corte = Math.min(ate, yW);
  const em = (y: number): [number, number] => {
    for (let k = 1; k < pts.length; k++) {
      const [y0, x0, w0] = pts[k - 1], [y1, x1, w1] = pts[k];
      if (y <= y1) { const t = (y - y0) / (y1 - y0); return [x0 + (x1 - x0) * t, w0 + (w1 - w0) * t]; }
    }
    return [pts[2][1], pts[2][2]];
  };
  const ys = [g.topo + 5, Math.min(yE, corte), corte].filter((y, k, a) => k === 0 || y > a[k - 1]);
  const fora = ys.map(y => { const [x, w] = em(y); return [lado(g, s, x + w), y] as [number, number]; });
  const dentro = ys.map(y => { const [x, w] = em(y); return [lado(g, s, x - w), y] as [number, number]; }).reverse();
  return `M ${lado(g, s, g.ombro - 3)} ${g.topo + 1} Q ${lado(g, s, g.ombro + b * 0.9)} ${g.topo + 1.5} ${fora[0][0]} ${fora[0][1]}${curva(fora)} L ${dentro[0][0]} ${dentro[0][1]}${curva(dentro)} L ${lado(g, s, g.peito - 1)} ${g.topo + 18} Z`;
}

/** Uma perna (do quadril até `ate`), com largura de calça (`larga` multiplica a coxa e a barra). */
function perna(g: Geo, s: 1 | -1, folga = 0, ate = g.yTorn, larga = 1, barra?: number): string {
  const xq = g.quadril * 0.52;
  const xc = g.quadril * 0.5, xj = g.quadril * 0.44, xt = g.quadril * 0.42;
  const pts: [number, number, number][] = [[g.yQuad - 2, xq, g.quadril * 0.5 + folga], [g.yVirilha + 6, xc, (g.coxa + folga) * larga], [g.yJoelho, xj, (g.panturrilha + 0.8 + folga) * Math.max(1, larga * 0.92)], [g.yTorn, xt, barra ?? (g.tornozelo + folga) * larga]];
  const em = (y: number): [number, number] => {
    for (let k = 1; k < pts.length; k++) {
      const [y0, x0, w0] = pts[k - 1], [y1, x1, w1] = pts[k];
      if (y <= y1) { const t = (y - y0) / (y1 - y0); return [x0 + (x1 - x0) * t, w0 + (w1 - w0) * t]; }
    }
    return [pts[3][1], pts[3][2]];
  };
  const ys = [g.yQuad - 2, g.yVirilha + 6, g.yJoelho, g.yTorn].filter(y => y < ate).concat([ate]);
  // VIDA 24: os lados em curva suave (o volume da coxa vira no joelho sem quina).
  const fora = ys.map(y => { const [x, w] = em(y); return [lado(g, s, x + w), y] as [number, number]; });
  const dentro = ys.map(y => { const [x, w] = em(y); return [lado(g, s, Math.max(0.4, x - w)), y] as [number, number]; }).reverse();
  return `M ${fora[0][0]} ${fora[0][1]}${curva(fora)} L ${dentro[0][0]} ${dentro[0][1]}${curva(dentro)} Z`;
}

/* ------------------------------------------------------------------ peças */

function Estampa({ id, tipo, cor, cor2 }: { id: string; tipo: string; cor: string; cor2: string }) {
  const W = tipo === 'xadrez' ? 7 : tipo === 'listras' ? 4 : tipo === 'listrasV' ? 7 : tipo === 'chita' ? 14 : 9;
  return (
    <pattern id={id} patternUnits="userSpaceOnUse" width={W} height={W}>
      <rect width={W} height={W} fill={cor} />
      {tipo === 'listras' && <rect y={0} width={W} height={1.6} fill={cor2} />}
      {tipo === 'listrasV' && <rect x={0} width={W / 2} height={W} fill={cor2} />}
      {tipo === 'xadrez' && <><rect width={W} height={2.6} fill={cor2} opacity={0.6} /><rect width={2.6} height={W} fill={cor2} opacity={0.6} /><rect x={4.6} width={0.6} height={W} fill="#f1e6cf" opacity={0.75} /><rect y={4.6} width={W} height={0.6} fill="#f1e6cf" opacity={0.75} /></>}
      {tipo === 'floral' && <><circle cx={2.5} cy={2.5} r={1.1} fill={cor2} /><circle cx={7} cy={6.5} r={0.9} fill={misturar(cor2, '#ffffff', 0.4)} /><circle cx={2.5} cy={2.5} r={0.35} fill={cor} /></>}
      {tipo === 'chita' && <><circle cx={4} cy={4} r={2.8} fill={cor2} /><circle cx={4} cy={4} r={1.1} fill="#1d4fa3" /><circle cx={11} cy={11} r={2} fill="#f4f1ea" /><path d="M 9 4 q 2 -2 4 0" stroke="#2f7a3c" strokeWidth={0.9} fill="none" /></>}
      {tipo === 'wax' && <><circle cx={4.5} cy={4.5} r={3.2} fill={cor2} /><circle cx={4.5} cy={4.5} r={1.6} fill="#f2c200" /><path d={`M 0 ${W} L ${W / 2} ${W - 2} L ${W} ${W}`} fill="#7a2d1a" /></>}
      {tipo === 'tachas' && <circle cx={W / 2} cy={W / 2} r={0.7} fill="#d0d4d8" />}
      {/* ERAS v2: a estampa geométrica dos anos 1980–1990 (triângulo, ziguezague, ponto). */}
      {tipo === 'geometrica' && <><path d={`M 1 ${W - 1} L 3.5 1.5 L 6 ${W - 1} Z`} fill={cor2} /><path d={`M 0 3 l 2 -2 l 2 2 l 2 -2 l 2 2 l 1 -1`} stroke="#2bd4e6" strokeWidth={0.7} fill="none" transform={`translate(0 ${W / 2})`} /><circle cx={W - 1.5} cy={1.8} r={0.9} fill="#f2c200" /></>}
    </pattern>
  );
}

/** VIDA 17: a textura do tecido (`pecas.materialDe`), num padrão com a cor da peça por baixo. */
function MaterialDaPeca({ id, mat, cor }: { id: string; mat: string; cor: string }) {
  const claro = misturar(cor, '#ffffff', 0.22), escuro = misturar(cor, '#000000', 0.18);
  if (mat === 'couro' || mat === 'seda' || mat === 'veludo') return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor={misturar(cor, '#ffffff', mat === 'couro' ? 0.16 : mat === 'seda' ? 0.26 : 0.08)} />
      <stop offset="0.38" stopColor={cor} />
      <stop offset="0.62" stopColor={mat === 'seda' ? misturar(cor, '#ffffff', 0.14) : cor} />
      <stop offset="1" stopColor={misturar(cor, '#000000', mat === 'veludo' ? 0.3 : 0.16)} />
    </linearGradient>
  );
  const W = mat === 'trico' ? 3 : mat === 'linho' ? 2.6 : mat === 'moletom' ? 2.2 : 2.4;
  return (
    <pattern id={id} patternUnits="userSpaceOnUse" width={W} height={W}>
      <rect width={W} height={W} fill={cor} />
      {(mat === 'jeans' || mat === 'sarja') && <path d={`M 0 ${W} L ${W} 0`} stroke={mat === 'jeans' ? claro : escuro} strokeWidth={mat === 'jeans' ? 0.5 : 0.3} opacity={mat === 'jeans' ? 0.55 : 0.5} />}
      {mat === 'trico' && <path d={`M 0 0.6 L ${W / 2} 2 L ${W} 0.6`} fill="none" stroke={escuro} strokeWidth={0.35} opacity={0.6} />}
      {mat === 'linho' && <><path d={`M 0 0.8 H ${W}`} stroke={claro} strokeWidth={0.3} opacity={0.6} /><path d={`M 1.6 0 V ${W}`} stroke={escuro} strokeWidth={0.2} opacity={0.4} /></>}
      {mat === 'moletom' && <circle cx={1.1} cy={1.1} r={0.35} fill={escuro} opacity={0.35} />}
    </pattern>
  );
}

const sombraDe = (c: string, t = 0.24) => misturar(c, '#000000', t);
/** A camisa de time listrada (vertical) ou lisa com mangas de contraste — pela cor (estável para a mesma peça). */
const camisaListrada = (cor: string) => parseInt(cor.slice(1, 3), 16) % 2 === 0;

function preenchimento(p: { cor?: unknown; estampa?: string; material?: string }, idEstampa: string, detalhe: boolean): string {
  const cor = p.cor as string;
  // VIDA 17: sem estampa, o tecido (o padrão do material, definido junto das estampas).
  if (!p.estampa && p.material && detalhe) return `url(#${idEstampa}-mat)`;
  if (p.estampa === 'time') return camisaListrada(cor) ? `url(#${idEstampa})` : cor;
  return detalhe && p.estampa && ['listras', 'xadrez', 'floral', 'chita', 'wax', 'tachas', 'geometrica'].includes(p.estampa) ? `url(#${idEstampa})` : cor;
}

/**
 * VIDA 22 · A CONSTRUÇÃO DA PEÇA DE CIMA — os detalhes que fazem duas peças lisas da mesma cor serem peças diferentes:
 * a ribana da gola (larga no algodão encorpado, fina na malha leve), a costura do ombro (o encorpado), a dobra do caimento
 * (o leve), as costuras da manga raglan, os recortes laterais (o técnico), a carcela de botões (henley), o bolso no peito,
 * a barra de costura dupla, o bordado pequeno, o friso de contraste e — pelo acabamento da marca — o pesponto de
 * contraste e a etiqueta na barra (premium em diante). Só com detalhe (figura ≥ 110 px); a miniatura fica na silhueta.
 */
function ConstrucaoDaPeca({ g, p, cor, esc, ate, folga, detalhe }: { g: Geo; p: P<'cima'>; cor: string; esc: string; ate: number; folga: number; detalhe: boolean }) {
  const q = g.quadril + folga * 0.9;
  const claro = misturar(cor, '#ffffff', 0.35);
  const ac = p.acabamento ?? 0;
  const pesponto = ac >= 4 ? (ac >= 5 ? '#c9a14a' : misturar(cor, ac >= 4 && parseInt(cor.slice(1, 3), 16) < 100 ? '#ffffff' : '#000000', 0.35)) : undefined;
  return (
    <g className="figura__construcao">
      {p.golaRib && (p.gola === 'redonda' || p.gola === 'v') && (p.gola === 'redonda'
        ? <path d={`M ${lado(g, -1, g.pesc + 0.8)} ${g.topo} Q ${g.cx} ${g.topo + 5.5} ${lado(g, 1, g.pesc + 0.8)} ${g.topo}`} fill="none" stroke={sombraDe(cor, 0.12)} strokeWidth={p.golaRib} data-gola-rib={p.golaRib} />
        : <path d={`M ${lado(g, -1, g.pesc + 0.6)} ${g.topo} L ${g.cx} ${g.topo + 10} L ${lado(g, 1, g.pesc + 0.6)} ${g.topo}`} fill="none" stroke={sombraDe(cor, 0.12)} strokeWidth={p.golaRib} strokeLinejoin="miter" data-gola-rib={p.golaRib} />)}
      {p.tecido === 'encorpado' && p.manga !== 'sem' && ([-1, 1] as const).map(s => <path key={`co${s}`} d={`M ${lado(g, s, g.pesc + 1.4)} ${g.topo + 0.4} L ${lado(g, s, g.ombro - 0.6)} ${g.topo + 3.2}`} stroke={esc} strokeWidth={0.45} opacity={0.8} />)}
      {p.tecido === 'leve' && detalhe && <path d={`M ${lado(g, -1, g.cintura * 0.4)} ${g.yCint - 6} q 3 5 1 11 M ${lado(g, 1, g.cintura * 0.55)} ${g.yCint - 2} q -2 4 0 8`} stroke={esc} strokeWidth={0.35} opacity={0.55} fill="none" data-caimento="leve" />}
      {p.tecido === 'canelado' && detalhe && Array.from({ length: 9 }, (_, k) => <path key={`cn${k}`} d={`M ${lado(g, -1, g.peito * 0.8) + (g.peito * 1.6) * (k + 0.5) / 9} ${g.topo + 8} L ${lado(g, -1, g.cintura * 0.85) + (g.cintura * 1.7) * (k + 0.5) / 9} ${ate - 1}`} stroke={esc} strokeWidth={0.3} opacity={0.5} />)}
      {p.raglan && ([-1, 1] as const).map(s => <path key={`rg${s}`} d={`M ${lado(g, s, g.pesc + 1.2)} ${g.topo + 0.6} L ${lado(g, s, g.peito - 0.6)} ${g.topo + 17}`} stroke={esc} strokeWidth={0.6} data-raglan />)}
      {p.recorte === 'lateral' && ([-1, 1] as const).map(s => <path key={`rl${s}`} d={`M ${lado(g, s, g.peito - 0.4)} ${g.topo + 18} C ${lado(g, s, g.peito - 2.4)} ${g.yCint - 8} ${lado(g, s, g.cintura - 1.4)} ${g.yCint} ${lado(g, s, q - 2.6)} ${ate} L ${lado(g, s, q)} ${ate} L ${lado(g, s, g.peito + 0.6)} ${g.topo + 18} Z`} fill={p.cor2 ?? sombraDe(cor, 0.2)} opacity={0.9} data-recorte />)}
      {p.carcela && <g data-carcela={p.carcela}><path d={`M ${g.cx - 1.1} ${g.topo + 1} L ${g.cx - 1.1} ${g.topo + 4 + p.carcela * 3.4} L ${g.cx + 1.1} ${g.topo + 4 + p.carcela * 3.4} L ${g.cx + 1.1} ${g.topo + 1}`} fill="none" stroke={esc} strokeWidth={0.55} />{Array.from({ length: p.carcela }, (_, k) => <circle key={k} cx={g.cx} cy={g.topo + 3.6 + k * 3.4} r={0.55} fill={claro} stroke={esc} strokeWidth={0.2} />)}</g>}
      {p.bolsoPeito && <g data-bolso-peito><rect x={lado(g, 1, g.peito * 0.45) - 3} y={g.topo + 12} width={6} height={6.2} rx={0.5} fill={sombraDe(cor, 0.06)} stroke={esc} strokeWidth={0.5} /><path d={`M ${lado(g, 1, g.peito * 0.45) - 3} ${g.topo + 13.2} h 6`} stroke={esc} strokeWidth={0.35} /></g>}
      {p.logoPeito && <path d={`M ${lado(g, 1, g.peito * 0.45) - 1.6} ${g.topo + 14} q 1.6 -1.8 3.2 0 q -1.6 1.8 -3.2 0 Z`} fill={p.cor2 ?? claro} data-logo-peito />}
      {p.friso && p.gola === 'polo' && <path d={`M ${lado(g, -1, g.pesc + 2)} ${g.topo - 0.2} L ${g.cx - 1.4} ${g.topo + 5} M ${lado(g, 1, g.pesc + 2)} ${g.topo - 0.2} L ${g.cx + 1.4} ${g.topo + 5}`} stroke={p.friso} strokeWidth={0.7} data-friso />}
      {p.friso && p.manga === 'curta' && ([-1, 1] as const).map(s => { const x = lado(g, s, g.ombro + 1.4); const hw = g.braco + 1.2; return <path key={`fr${s}`} d={`M ${x - hw} ${g.topo + 29.2} h ${hw * 2}`} stroke={p.friso} strokeWidth={0.6} />; })}
      {p.barraDupla && detalhe && <path d={`M ${lado(g, -1, q)} ${ate - 1.1} L ${lado(g, 1, q)} ${ate - 1.1} M ${lado(g, -1, q)} ${ate - 2} L ${lado(g, 1, q)} ${ate - 2}`} stroke={esc} strokeWidth={0.3} strokeDasharray="0.9 0.6" opacity={0.85} data-barra-dupla />}
      {/* O acabamento da marca: o pesponto de contraste na barra e no ombro, e a etiqueta tecida na lateral da barra. */}
      {pesponto && detalhe && <g data-acabamento={ac}>
        <path d={`M ${lado(g, -1, q - 0.3)} ${ate - 0.8} L ${lado(g, 1, q - 0.3)} ${ate - 0.8}`} stroke={pesponto} strokeWidth={0.35} strokeDasharray="0.8 0.5" />
        {p.manga !== 'sem' && ([-1, 1] as const).map(s => <path key={`ps${s}`} d={`M ${lado(g, s, g.pesc + 1.6)} ${g.topo + 1.2} L ${lado(g, s, g.ombro - 0.8)} ${g.topo + 4}`} stroke={pesponto} strokeWidth={0.3} strokeDasharray="0.8 0.5" />)}
        <rect x={lado(g, 1, q - 3.4)} y={ate - 3.4} width={1.8} height={2.4} fill={ac >= 5 ? '#1b1b1d' : '#f2efe8'} stroke={pesponto} strokeWidth={0.2} />
      </g>}
    </g>
  );
}

function Cima({ g, p, ide, detalhe, pele }: { g: Geo; p: P<'cima'>; ide: string; detalhe: boolean; pele: string }) {
  const cor = p.cor as string, esc = sombraDe(cor);
  // VIDA 22: o acabamento da marca mexe no caimento (o econômico mais solto, o premium e o luxo mais justos).
  const ac = p.acabamento ?? 0;
  const folga = 0.8 + ((p.folga ?? 1) - 1) * 18 + (ac && ac <= 1 ? 0.35 : ac >= 4 ? -0.25 : 0);
  const curta = (p.forma === 'blusa' && (p.folga ?? 1) < 1) || p.comprimentoCima === 'curto';
  const ate = curta ? g.yCint - 2 : p.comprimentoCima === 'longo' ? g.yQuad + 8 : p.modelo === 'tunica' ? g.yQuad + 12 : p.forma === 'moletom' || p.forma === 'agasalho' ? g.yQuad + 2 : p.forma === 'camisa' || p.forma === 'bata' ? g.yQuad + 4 : g.yQuad;
  const fill = preenchimento(p, ide, detalhe);
  // VIDA 22: o peso do tecido no traço (o encorpado tem contorno firme; o leve, fino).
  const traco = p.tecido === 'encorpado' ? 0.85 : p.tecido === 'leve' ? 0.38 : 0.5;
  const corManga = p.raglan && p.cor2 ? p.cor2 : fill;
  // VIDA 18: a manga dobrada (linho) vai até o cotovelo; o ombro caído desce a costura e alarga a manga; a manga bispo abre no punho.
  const mangaAte = p.manga === 'curta' ? g.topo + (p.ombroCaido ? 33 : 30) + (p.comprimentoCima === 'longo' ? 3 : 0) : p.manga34 ? 122 : p.dobrada ? 112 : 141;
  const folgaManga = 1 + (folga - 0.8) * 0.4 + (p.ombroCaido ? 0.9 : 0) + (p.bispo ? 1.2 : 0);
  const mod = { modelo: p.modelo, curva: p.barra === 'curva' };
  return (
    <g data-peca={p.forma} className="figura__cima">
      {p.manga !== 'sem' && ([-1, 1] as const).map(s => <path key={s} d={braco(g, s, folgaManga, mangaAte)} fill={corManga} stroke={esc} strokeWidth={traco} />)}
      {/* VIDA 18: o acabamento da manga — o punho, a barra dobrada, a costura do ombro caído. */}
      {p.manga !== 'sem' && p.punho && ([-1, 1] as const).map(s => { const x = lado(g, s, g.ombro + (p.manga === 'curta' ? 1.4 : 2.6)); const y = mangaAte - (p.manga === 'curta' ? 1.6 : 3.4); const hw = (p.manga === 'curta' ? g.braco : g.antebraco) + 1.2; return <rect key={`pu${s}`} x={x - hw} y={y} width={hw * 2} height={p.manga === 'curta' ? 1.6 : 3.4} rx={0.6} fill={sombraDe(cor, 0.1)} stroke={esc} strokeWidth={0.4} />; })}
      {p.dobrada && ([-1, 1] as const).map(s => { const x = lado(g, s, g.ombro + 2.2); const hw = g.braco * 0.86 + 1.6; return <rect key={`do${s}`} x={x - hw} y={mangaAte - 4} width={hw * 2} height={4} rx={1} fill={misturar(cor, '#ffffff', 0.12)} stroke={esc} strokeWidth={0.45} />; })}
      {p.ombroCaido && p.manga !== 'sem' && ([-1, 1] as const).map(s => <path key={`oc${s}`} d={`M ${lado(g, s, g.ombro - 1.4)} ${g.topo + 3} Q ${lado(g, s, g.ombro + 2.6)} ${g.topo + 9} ${lado(g, s, g.ombro + 0.4)} ${g.topo + 15}`} fill="none" stroke={esc} strokeWidth={0.45} opacity={0.75} />)}
      {p.bispo && p.manga === 'longa' && ([-1, 1] as const).map(s => { const x = lado(g, s, g.ombro + 2.6); return <rect key={`bi${s}`} x={x - g.antebraco - 0.6} y={137.5} width={(g.antebraco + 0.6) * 2} height={3} rx={0.8} fill={sombraDe(cor, 0.12)} stroke={esc} strokeWidth={0.4} />; })}
      {p.forma === 'regata' && p.alcas
        // VIDA 22: o top de alças (finas: o corpo começa no busto; nadador: as alças se juntam nas costas, abertas na frente).
        ? <g data-alcas={p.alcas}>
            <path d={`M ${lado(g, -1, g.peito - 0.4)} ${g.topo + (p.alcas === 'finas' ? 11 : 8)} Q ${g.cx} ${g.topo + (p.alcas === 'finas' ? 13 : 9)} ${lado(g, 1, g.peito - 0.4)} ${g.topo + (p.alcas === 'finas' ? 11 : 8)} L ${lado(g, 1, g.peito + 0.4)} ${g.topo + 20} L ${lado(g, 1, g.quadril + 0.6)} ${ate} L ${lado(g, -1, g.quadril + 0.6)} ${ate} L ${lado(g, -1, g.peito + 0.4)} ${g.topo + 20} Z`} fill={fill} stroke={esc} strokeWidth={traco} />
            {([-1, 1] as const).map(s => <path key={`al${s}`} d={p.alcas === 'finas' ? `M ${lado(g, s, g.peito - 2.2)} ${g.topo + 11} L ${lado(g, s, g.pesc + 2.6)} ${g.topo + 0.5}` : `M ${lado(g, s, g.peito - 1.6)} ${g.topo + 8.5} Q ${lado(g, s, g.pesc + 3)} ${g.topo + 4} ${lado(g, s, g.pesc + 1.2)} ${g.topo}`} stroke={p.alcas === 'finas' ? esc : fill} strokeWidth={p.alcas === 'finas' ? 0.8 : 3} strokeLinecap="round" fill="none" />)}
          </g>
        : p.forma === 'regata'
        ? <path d={`M ${lado(g, -1, g.pesc + 1.5)} ${g.topo} L ${lado(g, -1, g.ombro - (p.cava === 'funda' ? 8 : 6))} ${g.topo + 1} Q ${lado(g, -1, g.peito - (p.cava === 'funda' ? 5 : 2))} ${g.topo + (p.cava === 'funda' ? 18 : 12)} ${lado(g, -1, g.peito + 0.6)} ${g.topo + (p.cava === 'funda' ? 27 : 20)} L ${lado(g, -1, g.quadril + 0.8 + (folga - 0.8) * 0.5)} ${ate} L ${lado(g, 1, g.quadril + 0.8 + (folga - 0.8) * 0.5)} ${ate} L ${lado(g, 1, g.peito + 0.6)} ${g.topo + (p.cava === 'funda' ? 27 : 20)} Q ${lado(g, 1, g.peito - (p.cava === 'funda' ? 5 : 2))} ${g.topo + (p.cava === 'funda' ? 18 : 12)} ${lado(g, 1, g.ombro - (p.cava === 'funda' ? 8 : 6))} ${g.topo + 1} L ${lado(g, 1, g.pesc + 1.5)} ${g.topo} Q ${g.cx} ${g.topo + 9} ${lado(g, -1, g.pesc + 1.5)} ${g.topo} Z`} fill={fill} stroke={esc} strokeWidth={traco} data-cava={p.cava} />
        : <path d={tronco(g, folga, ate, p.forma === 'bata' ? 1.06 : 1, mod)} fill={fill} stroke={esc} strokeWidth={traco} />}
      <ConstrucaoDaPeca g={g} p={p} cor={cor} esc={esc} ate={ate} folga={folga} detalhe={detalhe} />
      {/* VIDA 18: a barra — canelada (o punho do moletom e do suéter, mais justa que o corpo), com fendas (polo, bata). */}
      {p.barra === 'canelada' && (() => { const q = g.quadril + folga - 0.6; return <g><rect x={lado(g, -1, q)} y={ate - 4.2} width={q * 2} height={4.2} rx={0.8} fill={sombraDe(cor, 0.08)} stroke={esc} strokeWidth={0.45} />{detalhe && Array.from({ length: 13 }, (_, k) => <path key={k} d={`M ${lado(g, -1, q) + (q * 2) * (k + 0.5) / 13} ${ate - 3.8} v 3.4`} stroke={esc} strokeWidth={0.3} opacity={0.6} />)}</g>; })()}
      {p.barra === 'fenda' && ([-1, 1] as const).map(s => <path key={`fe${s}`} d={`M ${lado(g, s, g.quadril + folga * (p.modelo === 'tunica' ? 1.5 : 1) + (p.modelo === 'tunica' ? 2 : 0))} ${ate} l ${-s * 0.8} -5`} stroke={esc} strokeWidth={0.7} />)}
      {p.barra === 'reta' && detalhe && p.forma !== 'regata' && !curta && <path d={`M ${lado(g, -1, g.quadril + folga * 0.9)} ${ate - 1.4} L ${lado(g, 1, g.quadril + folga * 0.9)} ${ate - 1.4}`} stroke={esc} strokeWidth={0.35} strokeDasharray="1 0.7" opacity={0.7} />}
      {p.bolsosPeito && ([-1, 1] as const).map(s => <g key={`bp${s}`}><rect x={lado(g, s, g.peito * 0.45) - 3.4} y={g.topo + 13} width={6.8} height={6.4} rx={0.6} fill="none" stroke={esc} strokeWidth={0.5} /><path d={`M ${lado(g, s, g.peito * 0.45) - 3.6} ${g.topo + 13} h 7.2 l -0.4 2.4 h -6.4 Z`} fill={sombraDe(cor, 0.08)} stroke={esc} strokeWidth={0.4} /></g>)}
      {/* A gola */}
      {p.gola === 'colarinho' && !p.golao && <path d={`M ${lado(g, -1, g.pesc + 1.6)} ${g.topo - 1.5} L ${g.cx - 1} ${g.topo + 7} L ${lado(g, -1, 1)} ${g.topo} Z M ${lado(g, 1, g.pesc + 1.6)} ${g.topo - 1.5} L ${g.cx + 1} ${g.topo + 7} L ${lado(g, 1, 1)} ${g.topo} Z`} fill={misturar(cor, '#ffffff', 0.15)} stroke={esc} strokeWidth={0.5} />}
      {/* ERAS v2: o golão dos anos 1970 — as pontas do colarinho descem compridas, abertas sobre o peito. */}
      {p.gola === 'colarinho' && p.golao && <path d={`M ${lado(g, -1, g.pesc + 2.2)} ${g.topo - 1.5} L ${lado(g, -1, g.pesc + 6)} ${g.topo + 15} L ${g.cx - 0.6} ${g.topo + 6} Z M ${lado(g, 1, g.pesc + 2.2)} ${g.topo - 1.5} L ${lado(g, 1, g.pesc + 6)} ${g.topo + 15} L ${g.cx + 0.6} ${g.topo + 6} Z`} fill={p.cor2 ?? misturar(cor, '#ffffff', 0.35)} stroke={esc} strokeWidth={0.5} data-golao />}
      {p.gola === 'polo' && <path d={`M ${lado(g, -1, g.pesc + 2)} ${g.topo - 1} L ${g.cx - 1.4} ${g.topo + 5} L ${g.cx} ${g.topo + 2} L ${g.cx + 1.4} ${g.topo + 5} L ${lado(g, 1, g.pesc + 2)} ${g.topo - 1}`} fill={misturar(cor, '#ffffff', 0.1)} stroke={esc} strokeWidth={0.6} />}
      {p.gola === 'v' && <path d={`M ${lado(g, -1, g.pesc + 0.6)} ${g.topo} L ${g.cx} ${g.topo + 10} L ${lado(g, 1, g.pesc + 0.6)} ${g.topo}`} fill={pele} stroke={esc} strokeWidth={0.6} />}
      {(p.gola === 'redonda' || p.gola === 'canoa') && p.forma !== 'regata' && <path d={`M ${lado(g, -1, g.pesc + (p.gola === 'canoa' ? 4 : 0.8))} ${g.topo} Q ${g.cx} ${g.topo + (p.gola === 'canoa' ? 4 : 5.5)} ${lado(g, 1, g.pesc + (p.gola === 'canoa' ? 4 : 0.8))} ${g.topo}`} fill={pele} stroke={esc} strokeWidth={0.8} />}
      {p.gola === 'capuz' && <path d={`M ${lado(g, -1, g.pesc + 3.5)} ${g.topo + 1} Q ${g.cx} ${g.topo + 9} ${lado(g, 1, g.pesc + 3.5)} ${g.topo + 1} Q ${g.cx} ${g.topo - 4} ${lado(g, -1, g.pesc + 3.5)} ${g.topo + 1} Z`} fill={sombraDe(cor, 0.12)} stroke={esc} strokeWidth={0.6} />}
      {p.gola === 'alta' && <path d={`M ${lado(g, -1, g.pesc + 0.8)} ${g.topo - 4} L ${lado(g, -1, g.pesc + 1.2)} ${g.topo + 2} L ${lado(g, 1, g.pesc + 1.2)} ${g.topo + 2} L ${lado(g, 1, g.pesc + 0.8)} ${g.topo - 4} Z`} fill={cor} stroke={esc} strokeWidth={0.6} />}
      {/* O que distingue a peça */}
      {p.botoes && <><path d={`M ${g.cx} ${g.topo + 6} L ${g.cx} ${ate}`} stroke={esc} strokeWidth={0.6} />{detalhe && [0, 1, 2, 3, 4].map(k => <circle key={k} cx={g.cx + 0.9} cy={g.topo + 12 + k * 11} r={0.6} fill={esc} />)}</>}
      {p.gola === 'polo' && detalhe && <><circle cx={g.cx} cy={g.topo + 7} r={0.55} fill={esc} /><circle cx={g.cx} cy={g.topo + 11} r={0.55} fill={esc} /></>}
      {p.gola === 'capuz' && <path d={`M ${g.cx - 2.6} ${g.topo + 4} l -0.4 9 M ${g.cx + 2.6} ${g.topo + 4} l 0.4 9`} stroke={misturar(cor, '#ffffff', 0.55)} strokeWidth={0.7} strokeLinecap="round" />}
      {p.bolso && <path d={`M ${g.cx - 9} ${g.yQuad - 14} L ${g.cx + 9} ${g.yQuad - 14} L ${g.cx + 11} ${g.yQuad - 3} L ${g.cx - 11} ${g.yQuad - 3} Z`} fill="none" stroke={esc} strokeWidth={0.7} />}
      {(p.forma === 'moletom' || p.forma === 'sueter' || p.forma === 'agasalho') && <path d={`M ${lado(g, -1, g.quadril + folga)} ${ate - 3} L ${lado(g, 1, g.quadril + folga)} ${ate - 3}`} stroke={esc} strokeWidth={1.2} opacity={0.6} />}
      {p.forma === 'agasalho' && <><path d={`M ${g.cx} ${g.topo + 2} L ${g.cx} ${ate}`} stroke={misturar(cor, '#ffffff', 0.5)} strokeWidth={0.6} />{p.cor2 && ([-1, 1] as const).map(s => <path key={s} d={`M ${lado(g, s, g.ombro + 2.6)} ${g.topo + 6} L ${lado(g, s, g.ombro + 4.6)} 139`} stroke={p.cor2} strokeWidth={1.4} />)}</>}
      {p.estampa === 'time' && (() => {
        // HOTFIX 11.5.1 — a camisa de jogo de verdade: a gola V com friso, as mangas raglan de contraste (na lisa), os
        // punhos, o escudo bordado no peito esquerdo, a marca do fabricante no direito, o patrocínio no peito.
        const c2 = p.cor2 ?? '#f4f4f2';
        const listrada = camisaListrada(cor);
        const escudo = lado(g, 1, g.peito * 0.42);
        return <>
          {!listrada && ([-1, 1] as const).map(s => <path key={`r${s}`} d={`M ${lado(g, s, g.pesc + 2.2)} ${g.topo - 0.4} L ${lado(g, s, g.ombro + 2)} ${g.topo + 4} L ${lado(g, s, g.ombro + 4.6)} ${g.topo + 28} L ${lado(g, s, g.ombro - 1.6)} ${g.topo + 30} L ${lado(g, s, g.peito - 2.2)} ${g.topo + 15} Z`} fill={c2} opacity={0.95} />)}
          {p.manga === 'curta' && ([-1, 1] as const).map(s => { const [x, hw] = [g.ombro + 2.4, g.braco + 1.4]; return <path key={`p${s}`} d={`M ${lado(g, s, x - hw)} ${g.topo + 28.5} L ${lado(g, s, x + hw)} ${g.topo + 27} L ${lado(g, s, x + hw + 0.2)} ${g.topo + 30} L ${lado(g, s, x - hw)} ${g.topo + 31.4} Z`} fill={listrada ? cor : c2} />; })}
          <path d={`M ${lado(g, -1, g.pesc + 1.4)} ${g.topo - 0.6} L ${g.cx} ${g.topo + 10.6} L ${lado(g, 1, g.pesc + 1.4)} ${g.topo - 0.6}`} fill="none" stroke={listrada ? esc : c2} strokeWidth={1.6} strokeLinejoin="round" />
          {detalhe && <path d={`M ${g.cx - 7} ${g.topo + 23} h 14 v 4.2 h -14 Z`} fill={listrada ? '#f4f4f2' : c2} opacity={0.92} />}
          <path d={`M ${escudo - 1.8} ${g.topo + 11} h 3.6 v 3 q -1.8 2.6 -3.6 0 Z`} fill={c2} stroke={esc} strokeWidth={0.45} />
          {detalhe && <path d={`M ${escudo - 0.9} ${g.topo + 12.2} h 1.8`} stroke={esc} strokeWidth={0.5} />}
          {detalhe && <path d={`M ${lado(g, -1, g.peito * 0.48) - 1.4} ${g.topo + 13.4} q 1.6 1 3 -1.2`} fill="none" stroke={listrada ? esc : c2} strokeWidth={0.7} strokeLinecap="round" />}
        </>;
      })()}
      {p.estampa === 'banda' && detalhe && <g transform={`translate(${g.cx - 6} ${g.topo + 18})`}><circle cx={6} cy={5} r={5} fill={p.cor2} /><path d="M 3.6 4 l 1.2 0 M 7.2 4 l 1.2 0 M 4 7.4 q 2 1.4 4 0" stroke={cor} strokeWidth={0.9} strokeLinecap="round" /></g>}
      {p.estampa === 'logo' && <rect x={g.cx - 5} y={g.topo + 16} width={10} height={3} rx={0.8} fill={p.cor2} />}
    </g>
  );
}

function Baixo({ g, p, ide, detalhe, pele }: { g: Geo; p: P<'baixo'>; ide: string; detalhe: boolean; pele: string }) {
  const cor = p.cor as string, esc = sombraDe(cor);
  const fill = preenchimento(p, ide, detalhe);
  if (p.forma === 'saia') {
    const fim = p.corte === 'curta' ? g.yVirilha + 22 : p.corte === 'lapis' ? g.yJoelho + 4 : g.yJoelho + 22;
    const abre = p.corte === 'lapis' ? -1 : p.corte === 'curta' ? 7 : 9;
    return (
      <g data-peca={`saia_${p.corte}`} className="figura__baixo">
        <path d={`M ${lado(g, -1, g.cintura + 0.6)} ${g.yCint} C ${lado(g, -1, g.quadril + 1)} ${g.yQuad - 6} ${lado(g, -1, g.quadril + 1.2)} ${g.yQuad} ${lado(g, -1, g.quadril + abre)} ${fim} L ${lado(g, 1, g.quadril + abre)} ${fim} C ${lado(g, 1, g.quadril + 1.2)} ${g.yQuad} ${lado(g, 1, g.quadril + 1)} ${g.yQuad - 6} ${lado(g, 1, g.cintura + 0.6)} ${g.yCint} Z`} fill={fill} stroke={esc} strokeWidth={0.5} />
        {p.corte === 'midi' && detalhe && [-6, 0, 6].map(dx => <path key={dx} d={`M ${g.cx + dx * 0.6} ${g.yQuad + 4} L ${g.cx + dx * 1.4} ${fim - 1}`} stroke={esc} strokeWidth={0.5} opacity={0.6} />)}
        {p.corte === 'lapis' && <path d={`M ${g.cx} ${fim - 9} L ${g.cx} ${fim}`} stroke={esc} strokeWidth={0.7} />}
        {/* VIDA 18: a saia pregueada (a do uniforme, a de xadrez): as pregas abrem da cintura à barra. */}
        {p.pregas && Array.from({ length: 7 }, (_, k) => { const t = (k + 1) / 8; const x0 = lado(g, -1, g.cintura + 0.6) + (g.cintura + 0.6) * 2 * t; const x1 = lado(g, -1, g.quadril + abre) + (g.quadril + abre) * 2 * t; return <path key={k} d={`M ${x0} ${g.yCint + 3} L ${x1} ${fim}`} stroke={esc} strokeWidth={0.6} opacity={0.8} />; })}
        <path d={`M ${lado(g, -1, g.cintura + 0.6)} ${g.yCint + 1.5} L ${lado(g, 1, g.cintura + 0.6)} ${g.yCint + 1.5}`} stroke={esc} strokeWidth={0.8} />
      </g>
    );
  }
  // ERAS v2: a boca de sino (justa até o joelho, abrindo até cobrir o sapato), a cenoura (larga no quadril, afunilando),
  // o baggy (largo até a barra, que embola sobre o tênis).
  const ate = p.forma === 'short' ? g.yVirilha + 8 : p.forma === 'bermuda' ? g.yJoelho - 4 : p.corte === 'bombacha' ? g.yTorn - 6 : p.corte === 'flare' || p.corte === 'baggy' ? g.yTorn + 2.5 : g.yTorn;
  const larga = p.corte === 'larga' ? 1.3 : p.corte === 'bombacha' ? 1.55 : p.corte === 'justa' ? 0.86 : p.corte === 'flare' ? 0.82 : p.corte === 'cenoura' ? 1.75 : p.corte === 'baggy' ? 1.8 : 1.06;
  const barra = p.corte === 'bombacha' ? g.tornozelo + 0.8 : p.forma === 'legging' ? g.tornozelo + 0.1 : p.corte === 'flare' ? (g.tornozelo + 1) * 3.3 : p.corte === 'cenoura' ? g.tornozelo + 0.5 : p.corte === 'baggy' ? (g.tornozelo + 1) * 2.3 : undefined;
  const cos = p.cos === 'alto' ? -4.5 : p.cos === 'baixo' ? 3 : 0;
  return (
    <g data-peca={`${p.forma}_${p.corte}`} className="figura__baixo">
      <path d={`M ${lado(g, -1, g.cintura + 0.8 - cos * 0.12)} ${g.yCint + cos} L ${lado(g, 1, g.cintura + 0.8 - cos * 0.12)} ${g.yCint + cos} L ${lado(g, 1, g.quadril + 1)} ${g.yQuad} L ${lado(g, -1, g.quadril + 1)} ${g.yQuad} Z`} fill={fill} />
      {([-1, 1] as const).map(s => <path key={s} d={perna(g, s, p.corte === 'cenoura' || p.corte === 'baggy' ? 3.2 : 1, ate, larga, barra)} fill={fill} stroke={esc} strokeWidth={0.5} />)}
      <path d={`M ${lado(g, -1, g.cintura + 0.8 - cos * 0.12)} ${g.yCint + 2 + cos} L ${lado(g, 1, g.cintura + 0.8 - cos * 0.12)} ${g.yCint + 2 + cos}`} stroke={esc} strokeWidth={cos < 0 ? 1.6 : 1} data-cos={p.cos} />
      {p.estribo && ([-1, 1] as const).map(s => <path key={`es${s}`} d={`M ${lado(g, s, g.quadril * 0.42 - g.tornozelo)} ${g.yTorn} q ${s * g.tornozelo} 4 ${s * g.tornozelo * 2} 0`} stroke={fill.startsWith('url') ? esc : fill} strokeWidth={1.1} fill="none" data-estribo />)}
      {detalhe && p.costura && <>
        {([-1, 1] as const).map(s => <path key={s} d={`M ${lado(g, s, g.cintura - 5)} ${g.yCint + 3} Q ${lado(g, s, g.cintura - 1)} ${g.yCint + 10} ${lado(g, s, g.quadril)} ${g.yCint + 9}`} fill="none" stroke={p.costura} strokeWidth={0.5} />)}
        <path d={`M ${g.cx} ${g.yCint + 3} L ${g.cx} ${g.yVirilha - 2}`} stroke={p.costura} strokeWidth={0.5} />
      </>}
      {p.vinco && ([-1, 1] as const).map(s => <path key={s} d={`M ${lado(g, s, g.quadril * 0.5)} ${g.yQuad + 2} L ${lado(g, s, g.quadril * 0.43)} ${ate - 1}`} stroke={misturar(cor, '#ffffff', 0.18)} strokeWidth={0.6} />)}
      {p.bolsos && p.corte === 'larga' && ([-1, 1] as const).map(s => <rect key={s} x={lado(g, s, g.quadril * 0.5 + g.coxa * 1.1) - (s > 0 ? 6 : 0)} y={g.yVirilha + 14} width={6} height={9} rx={0.8} fill={sombraDe(cor, 0.1)} stroke={esc} strokeWidth={0.5} />)}
      {p.listra && ([-1, 1] as const).map(s => <path key={s} d={`M ${lado(g, s, g.quadril + 0.6)} ${g.yQuad} L ${lado(g, s, g.quadril * 0.42 + (g.tornozelo + 1) * larga)} ${ate - 1}`} stroke={p.listra} strokeWidth={1.2} />)}
      {p.forma === 'short' && detalhe && !p.fendaLateral && ([-1, 1] as const).map(s => <path key={s} d={`M ${lado(g, s, g.quadril * 0.5 - g.coxa)} ${ate} l 1 1.4 l 1 -1.4 l 1 1.4 l 1 -1.4`} stroke={misturar(cor, '#ffffff', 0.5)} strokeWidth={0.5} fill="none" />)}
      {/* VIDA 18: o cordão do elástico (tactel, short de corrida), os passadores do cinto, a fenda do short de corrida. */}
      {p.cordao && <path d={`M ${g.cx - 1.4} ${g.yCint + 2} q -0.8 4 -1.6 6 M ${g.cx + 1.4} ${g.yCint + 2} q 0.8 4 1.6 6`} stroke={misturar(cor, '#ffffff', 0.6)} strokeWidth={0.6} fill="none" strokeLinecap="round" />}
      {p.passadores && [-0.8, -0.35, 0.35, 0.8].map(t => <rect key={t} x={g.cx + t * (g.cintura + 0.8) - 0.6} y={g.yCint - 0.2} width={1.2} height={3.6} fill={sombraDe(cor, 0.15)} />)}
      {p.fendaLateral && ([-1, 1] as const).map(s => <path key={`fl${s}`} d={`M ${lado(g, s, g.quadril * 0.5 + g.coxa + 0.6)} ${ate} l ${-s * 1.6} -4 l ${-s * 1.6} 4`} fill={pele} stroke={esc} strokeWidth={0.4} />)}
      {/* VIDA 22: a barra dobrada (italiana), o jeans rasgado no joelho, o pesponto de contraste do acabamento premium. */}
      {p.barraDobrada && ate > g.yJoelho && ([-1, 1] as const).map(s => { const w = (g.tornozelo + 1) * larga + 0.6; return <rect key={`bd${s}`} x={lado(g, s, g.quadril * 0.42) - w} y={ate - 3} width={w * 2} height={3} rx={0.5} fill={misturar(cor, '#ffffff', 0.1)} stroke={esc} strokeWidth={0.4} data-barra-dobrada />; })}
      {p.rasgado && ([-1, 1] as const).map(s => <path key={`rs${s}`} d={`M ${lado(g, s, g.quadril * 0.45) - 2} ${g.yJoelho - 2} h 4 M ${lado(g, s, g.quadril * 0.45) - 1.6} ${g.yJoelho} h 3.4 M ${lado(g, s, g.quadril * 0.45) - 1.8} ${g.yJoelho + 2} h 3.6`} stroke="#f2efe8" strokeWidth={0.7} data-rasgado />)}
      {(p.acabamento ?? 0) >= 4 && detalhe && ([-1, 1] as const).map(s => <path key={`pb${s}`} d={`M ${lado(g, s, g.quadril + 0.4)} ${g.yQuad} L ${lado(g, s, g.quadril * 0.42 + (g.tornozelo + 1) * larga - 0.4)} ${ate - 1}`} stroke={(p.acabamento ?? 0) >= 5 ? '#c9a14a' : misturar(cor, '#ffffff', 0.4)} strokeWidth={0.3} strokeDasharray="0.8 0.5" data-acabamento={p.acabamento} />)}
      {pele && null}
    </g>
  );
}

function Inteira({ g, p, ide, detalhe, pele }: { g: Geo; p: P<'inteira'>; ide: string; detalhe: boolean; pele: string }) {
  const cor = p.cor as string, esc = sombraDe(cor);
  const fill = preenchimento(p, ide, detalhe);
  if (p.forma === 'terno') {
    return (
      <g data-peca="terno" className="figura__inteira">
        <Baixo g={g} p={{ parte: 'baixo', forma: 'calca', corte: 'reta', cor, vinco: true }} ide={ide} detalhe={detalhe} pele={pele} />
        <Cima g={g} p={{ parte: 'cima', forma: 'camisa', cor: p.cor2 ?? '#f4f6f8', manga: 'longa', gola: 'colarinho' }} ide={ide} detalhe={detalhe} pele={pele} />
        {/* VIDA 22: o colete por baixo (o três-peças) e o paletó do terno (trespassado, lapela de bico, lenço no bolso). */}
        {p.colete && <path d={`M ${lado(g, -1, g.peito - 1)} ${g.topo + 8} L ${g.cx} ${g.topo + 20} L ${lado(g, 1, g.peito - 1)} ${g.topo + 8} L ${lado(g, 1, g.cintura + 1)} ${g.yCint + 4} L ${g.cx} ${g.yCint + 7} L ${lado(g, -1, g.cintura + 1)} ${g.yCint + 4} Z`} fill={sombraDe(cor, 0.1)} stroke={sombraDe(cor)} strokeWidth={0.5} data-colete />}
        <Casaco g={g} p={{ parte: 'casaco', forma: 'blazer', comprimento: 'quadril', cor, lapela: true, ...(p.trespassado ? { modelo: 'trespassado', cor2: sombraDe(cor, 0.35) } : {}), lapelaBico: p.lapelaBico, acabamento: p.acabamento }} detalhe={detalhe} gravata />
        {p.lenco && <path d={`M ${lado(g, 1, g.peito * 0.5) - 2.6} ${g.topo + 15} l 1.3 -2.2 l 1.3 1.4 l 1.3 -1.8 l 0.8 2.6 Z`} fill={p.lenco} data-lenco />}
      </g>
    );
  }
  if (p.forma === 'macacao') {
    return (
      <g data-peca="macacao" className="figura__inteira">
        {([-1, 1] as const).map(s => <path key={s} d={perna(g, s, 1.2, g.yTorn, 1.15)} fill={fill} stroke={esc} strokeWidth={0.5} />)}
        <path d={`M ${lado(g, -1, g.peito - 2)} ${g.topo + 14} L ${lado(g, 1, g.peito - 2)} ${g.topo + 14} L ${lado(g, 1, g.cintura + 1.2)} ${g.yCint} L ${lado(g, 1, g.quadril + 1.2)} ${g.yQuad + 2} L ${lado(g, -1, g.quadril + 1.2)} ${g.yQuad + 2} L ${lado(g, -1, g.cintura + 1.2)} ${g.yCint} Z`} fill={fill} stroke={esc} strokeWidth={0.5} />
        {([-1, 1] as const).map(s => <path key={`a${s}`} d={`M ${lado(g, s, g.peito - 4)} ${g.topo + 15} L ${lado(g, s, g.pesc + 4)} ${g.topo + 1}`} stroke={fill} strokeWidth={2.6} strokeLinecap="round" />)}
        <rect x={g.cx - 5} y={g.topo + 19} width={10} height={8} rx={1} fill="none" stroke={esc} strokeWidth={0.6} />
      </g>
    );
  }
  const fim = p.comprimento === 'curto' ? g.yVirilha + 18 : p.comprimento === 'joelho' ? g.yJoelho + 2 : p.comprimento === 'midi' ? g.yJoelho + 24 : g.yTorn + 6;
  // VIDA 18: o molde do vestido — evasê (o de sempre), rodado (a saia de roda, franzida), coluna (reto, rente ao corpo),
  // sereia (justo até o joelho, abre embaixo), de baile (a saia armada desde a cintura), império (a cintura alta, sob o busto).
  const modelo = p.modelo ?? 'evase';
  const abre = modelo === 'rodado' ? 17 : modelo === 'coluna' ? 2.2 : modelo === 'sereia' ? 13 : modelo === 'baile' ? 26 : modelo === 'imperio' ? 10 : p.comprimento === 'longo' ? 11 : 9;
  const yCintura = modelo === 'imperio' ? g.topo + 21 : g.yCint;
  // Os pontos da lateral da saia (da cintura até onde a curva termina; dali, reta até a barra).
  const wx = modelo === 'imperio' ? g.peito - 0.6 : g.cintura + 0.7;
  const lateral: Record<string, [number, number, number, number, number, number]> = {
    sereia: [g.quadril + 1.6, g.yQuad + 6, g.quadril * 0.62, g.yJoelho - 4, g.quadril * 0.66, g.yJoelho + 4],
    coluna: [g.quadril + 1.6, g.yQuad + 6, g.quadril + 1.8, g.yJoelho, g.quadril + 1.8, g.yJoelho + 6],
    baile: [g.quadril + 9, g.yCint + 3, g.quadril + 16, g.yQuad + 10, g.quadril + 21, g.yJoelho],
    rodado: [g.quadril + 5, g.yCint + 4, g.quadril + 9, g.yQuad + 6, g.quadril + 12, g.yQuad + 18],
    imperio: [g.peito + 1, g.yCint - 2, g.quadril + 3, g.yQuad + 6, g.quadril + 4.5, g.yQuad + 12],
    evase: [g.quadril + 2, g.yQuad - 4, g.quadril + 3, g.yQuad + 6, g.quadril + 4, g.yQuad + 10]
  };
  const [a1, b1, a2, b2, a3, b3] = lateral[modelo] ?? lateral.evase;
  const fimLado = Math.min(b3, fim);
  const ida = `M ${lado(g, -1, wx)} ${yCintura} C ${lado(g, -1, a1)} ${b1} ${lado(g, -1, a2)} ${b2} ${lado(g, -1, a3)} ${fimLado} L ${lado(g, -1, g.quadril + abre)} ${fim}`;
  const barra = modelo === 'rodado'
    ? Array.from({ length: 6 }, (_, k) => { const x0 = lado(g, -1, g.quadril + abre) + ((g.quadril + abre) * 2) * (k / 6), x1 = lado(g, -1, g.quadril + abre) + ((g.quadril + abre) * 2) * ((k + 1) / 6); return `Q ${(x0 + x1) / 2} ${fim + 3.4} ${x1} ${fim}`; }).join(' ')
    : `Q ${g.cx} ${fim + 2.5} ${lado(g, 1, g.quadril + abre)} ${fim}`;
  const volta = `L ${lado(g, 1, a3)} ${fimLado} C ${lado(g, 1, a2)} ${b2} ${lado(g, 1, a1)} ${b1} ${lado(g, 1, wx)} ${yCintura} Z`;
  return (
    <g data-peca={`vestido_${p.comprimento}`} className="figura__inteira">
      {p.manga !== 'sem' && ([-1, 1] as const).map(s => <path key={s} d={braco(g, s, 1.2, p.manga === 'curta' ? g.topo + 26 : 141)} fill={fill} stroke={esc} strokeWidth={0.5} />)}
      <path d={`${tronco(g, 0.7, yCintura + 2)}`} fill={fill} stroke={esc} strokeWidth={0.5} />
      {p.manga === 'sem' && <path d={`M ${lado(g, -1, g.pesc + 1)} ${g.topo} L ${lado(g, -1, g.ombro + 0.5)} ${g.topo + 4} L ${lado(g, -1, g.peito - 2.5)} ${g.topo + 14} M ${lado(g, 1, g.pesc + 1)} ${g.topo} L ${lado(g, 1, g.ombro + 0.5)} ${g.topo + 4} L ${lado(g, 1, g.peito - 2.5)} ${g.topo + 14}`} stroke={pele} strokeWidth={3.4} strokeLinecap="round" fill="none" />}
      <path data-modelo={modelo} d={`${ida} ${barra} ${volta}`} fill={fill} stroke={esc} strokeWidth={0.5} />
      {modelo === 'rodado' && Array.from({ length: 9 }, (_, k) => <path key={`fr${k}`} d={`M ${lado(g, -1, g.cintura) + (g.cintura * 2) * (k + 0.5) / 9} ${g.yCint + 1} l 0 3`} stroke={esc} strokeWidth={0.4} opacity={0.6} />)}
      {modelo === 'baile' && detalhe && [-14, -7, 0, 7, 14].map(dx => <path key={`bl${dx}`} d={`M ${g.cx + dx * 0.25} ${g.yCint + 3} Q ${g.cx + dx * 0.8} ${g.yQuad + 14} ${g.cx + dx * 1.6} ${fim - 1}`} stroke={esc} strokeWidth={0.5} opacity={0.5} fill="none" />)}
      {p.arte70 === 'estrelas' && <g data-arte70="estrelas" fill="#f4e6b0">{[[-6, 14, 1], [5, 20, 0.8], [-3, 30, 0.7], [-10, 56, 1.1], [7, 62, 1.3], [-2, 74, 0.9], [15, 82, 1], [-17, 88, 1.2], [4, 96, 1.1], [-8, 108, 0.9], [18, 112, 1.2], [-22, 118, 1], [9, 126, 0.9]].filter(([, y]) => g.topo + y < fim - 4).map(([x, y, q], k) => <circle key={k} cx={g.cx + x} cy={g.topo + y} r={q} />)}<path d={`M ${g.cx - 10} ${g.topo + 56} L ${g.cx + 7} ${g.topo + 62} L ${g.cx - 2} ${g.topo + 74} L ${g.cx + 15} ${g.topo + 82}`} stroke="#f4e6b0" strokeWidth={0.35} fill="none" /></g>}
      {p.fenda && <path d={`M ${lado(g, -1, g.quadril * 0.5)} ${fim} L ${lado(g, -1, g.quadril * 0.42)} ${g.yJoelho - 6}`} stroke={pele} strokeWidth={1.4} />}
      {p.gola === 'v' && <path d={`M ${lado(g, -1, g.pesc + 0.6)} ${g.topo} L ${g.cx} ${g.topo + 12} L ${lado(g, 1, g.pesc + 0.6)} ${g.topo}`} fill={pele} />}
      {(p.gola === 'redonda' || p.gola === 'canoa') && <path d={`M ${lado(g, -1, g.pesc + (p.gola === 'canoa' ? 5 : 1))} ${g.topo} Q ${g.cx} ${g.topo + 5} ${lado(g, 1, g.pesc + (p.gola === 'canoa' ? 5 : 1))} ${g.topo}`} fill={pele} />}
      {p.cinto && <rect x={lado(g, -1, (modelo === 'imperio' ? g.peito - 0.6 : g.cintura) + 0.8)} y={yCintura - 1.4} width={((modelo === 'imperio' ? g.peito - 0.6 : g.cintura) + 0.8) * 2} height={2.4} fill={p.cinto} />}
      {modelo === 'imperio' && !p.cinto && <path d={`M ${lado(g, -1, g.peito - 0.6)} ${yCintura + 0.6} L ${lado(g, 1, g.peito - 0.6)} ${yCintura + 0.6}`} stroke={esc} strokeWidth={1} />}
      {detalhe && p.comprimento !== 'curto' && (modelo === 'evase' || modelo === 'imperio') && [-1, 1].map(s => <path key={s} d={`M ${g.cx + s * 3} ${g.yQuad + 4} L ${g.cx + s * 8} ${fim - 2}`} stroke={esc} strokeWidth={0.5} opacity={0.5} />)}
    </g>
  );
}

function Casaco({ g, p, detalhe, gravata, ide }: { g: Geo; p: P<'casaco'>; detalhe: boolean; gravata?: boolean; ide?: string }) {
  const cor = p.cor as string, esc = sombraDe(cor, 0.3);
  const tecido = ide ? preenchimento(p as { cor?: unknown; material?: string }, ide, detalhe) : cor;
  const fim = p.comprimento === 'cintura' ? g.yCint + 8 : p.comprimento === 'quadril' ? g.yQuad + 8 : g.yJoelho + 6;
  // VIDA 18: a modelagem — o blazer acinturado marca a cintura; o trespassado cruza a frente (abre menos); o anoraque é largo.
  const cint = p.modelo === 'acinturado' ? 0.6 : p.modelo === 'anoraque' ? 3.6 : p.modelo === 'trespassado' ? 1.4 : 2;
  const lado_ = (s: 1 | -1) => {
    const o = g.ombro + (p.ombreira ? 4.2 : 1.8), q = g.quadril + 2.4 + (p.comprimento === 'joelho' ? (p.modelo === 'reto' ? 3 : 4) : 0) + (p.modelo === 'anoraque' ? 1.6 : 0);
    const abre = p.modelo === 'trespassado' ? -1.8 : p.forma === 'jaqueta' || p.forma === 'corta_vento' ? 2.2 : 3.4;
    return `M ${lado(g, s, g.pesc + 1.4)} ${g.topo - 1} C ${lado(g, s, o * 0.7)} ${g.topo - 0.5} ${lado(g, s, o)} ${g.topo + 1.5} ${lado(g, s, o)} ${g.topo + 6}
      L ${lado(g, s, g.peito + 1.8)} ${g.topo + 18}${curva(perfilDoTronco(g, g.peito + 1.8, g.cintura + cint, q, g.barriga, Math.min(fim, g.yQuad)).map(([w, y]) => [lado(g, s, w), y] as [number, number]))}
      ${fim > g.yQuad ? `L ${lado(g, s, q)} ${fim}` : ''}
      L ${lado(g, s, abre * 0.4)} ${fim} L ${lado(g, s, abre)} ${g.topo + 22} L ${lado(g, s, g.pesc - 0.6)} ${g.topo + 3} Z`;
  };
  const claro = misturar(cor, '#ffffff', 0.4);
  return (
    <g data-peca={p.forma} className="figura__casaco">
      {([-1, 1] as const).map(s => <path key={`m${s}`} d={braco(g, s, 1.9, 142)} fill={p.arte70 === 'retalhos' ? (s < 0 ? '#c4502f' : '#7a4b9a') : p.arte70 === 'metades' && s > 0 ? '#b8352f' : tecido} stroke={esc} strokeWidth={0.5} />)}
      {gravata && <path d={`M ${g.cx - 1.6} ${g.topo + 6} L ${g.cx + 1.6} ${g.topo + 6} L ${g.cx + 2.2} ${g.topo + 30} L ${g.cx} ${g.topo + 33} L ${g.cx - 2.2} ${g.topo + 30} Z`} fill="#7b2d3a" />}
      {([-1, 1] as const).map(s => <path key={s} d={lado_(s)} fill={p.arte70 === 'retalhos' ? (s < 0 ? '#3c8d5a' : cor) : p.arte70 === 'metades' && s > 0 ? '#b8352f' : tecido} stroke={esc} strokeWidth={0.5} />)}
      {/* VIDA 70: os retalhos costurados e o número no peito (as peças das Vidas Desafio). */}
      {p.arte70 === 'retalhos' && ([-1, 1] as const).map(s => <g key={`rt${s}`} data-arte70="retalhos" strokeWidth={0.6} strokeDasharray="1.6 1.2" stroke="#fff6e0"><rect x={lado(g, s, g.peito * 0.56) - 5} y={g.topo + 12} width={10} height={10} fill={s < 0 ? '#e0b34a' : '#c4502f'} /><rect x={lado(g, s, g.cintura * 0.56) - 4.5} y={g.yCint - 9} width={9} height={11} fill={s < 0 ? '#26345f' : '#3c8d5a'} /></g>)}
      {p.arte70 === 'metades' && <g data-arte70="metades" strokeWidth={0.7} fill="none">{[8, 16, 24, 32].map(y => <path key={y} d={`M ${lado(g, 1, 5)} ${g.topo + y + 14} H ${lado(g, 1, g.peito)}`} stroke="#f4d9a8" />)}{([-1, 1] as const).map(s => <g key={s} stroke={s < 0 ? '#f0b64a' : '#f3ead6'}><circle cx={lado(g, s, g.cintura * 0.55) - 2} cy={g.yCint + 2} r={1.5} /><path d={`M ${lado(g, s, g.cintura * 0.55) - 0.5} ${g.yCint + 2} h 4.500 v 1.800`} /></g>)}</g>}
      {p.arte70 === 'camisa10' && <text data-arte70="camisa10" x={lado(g, 1, g.peito * 0.55)} y={g.topo + 27} textAnchor="middle" fontSize={11} fontWeight={800} fill="#7a5404">10</text>}
      {p.lapela && ([-1, 1] as const).map(s => <path key={`l${s}`} d={`M ${lado(g, s, g.pesc - 0.4)} ${g.topo + 3} L ${lado(g, s, g.pesc + 5.5)} ${g.topo + 10} L ${lado(g, s, g.pesc + 2.2)} ${g.topo + 13} L ${lado(g, s, 3.6)} ${g.topo + 22}`} fill="none" stroke={esc} strokeWidth={0.8} strokeLinejoin="round" />)}
      {p.gola === 'alta' && <path d={`M ${lado(g, -1, g.pesc + 1.6)} ${g.topo - 4} L ${lado(g, -1, g.pesc + 2)} ${g.topo + 3} L ${lado(g, 1, g.pesc + 2)} ${g.topo + 3} L ${lado(g, 1, g.pesc + 1.6)} ${g.topo - 4} Z`} fill={cor} stroke={esc} strokeWidth={0.5} />}
      {p.gola === 'camisa' && ([-1, 1] as const).map(s => <path key={`g${s}`} d={`M ${lado(g, s, g.pesc + 1.2)} ${g.topo - 1.5} L ${lado(g, s, g.pesc + 6.5)} ${g.topo + 4} L ${lado(g, s, 2.6)} ${g.topo + 9} Z`} fill={misturar(cor, '#ffffff', 0.1)} stroke={esc} strokeWidth={0.5} />)}
      {p.ziper && ([-1, 1] as const).map(s => <path key={`z${s}`} d={`M ${lado(g, s, 2.4)} ${g.topo + 22} L ${lado(g, s, 1)} ${fim}`} stroke={claro} strokeWidth={0.7} />)}
      {p.forma === 'jaqueta_jeans' && detalhe && ([-1, 1] as const).map(s => <path key={`b${s}`} d={`M ${lado(g, s, 6)} ${g.topo + 17} l ${s * 8} 0 l 0 6 l ${-s * 8} 0 Z`} fill="none" stroke="#c99a4a" strokeWidth={0.6} />)}
      {p.forma === 'corta_vento' && p.cor2 && ([-1, 1] as const).map(s => <path key={`f${s}`} d={`M ${lado(g, s, g.ombro + 1.8)} ${g.topo + 10} L ${lado(g, s, g.peito + 1.8)} ${g.topo + 24}`} stroke={p.cor2} strokeWidth={2.2} />)}
      {(p.forma === 'blazer' || p.forma === 'sobretudo' || p.forma === 'casaco') && detalhe && <><circle cx={g.cx - 2.6} cy={g.yCint + 1} r={0.8} fill={esc} />{p.comprimento === 'joelho' && <circle cx={g.cx - 2.6} cy={g.yCint + 14} r={0.8} fill={esc} />}</>}
      {p.forma === 'jaqueta' && detalhe && p.modelo !== 'perfecto' && <path d={`M ${lado(g, -1, g.cintura + 2.2)} ${fim - 3} L ${lado(g, 1, g.cintura + 2.2)} ${fim - 3}`} stroke={claro} strokeWidth={0.6} opacity={0.6} />}
      {/* VIDA 18 · a perfecto: o zíper atravessado (do ombro esquerdo à barra do outro lado), a lapela larga com botões de pressão, o cinto na barra. */}
      {p.modelo === 'perfecto' && <>
        <path d={`M ${lado(g, 1, g.pesc + 4)} ${g.topo + 6} L ${lado(g, -1, 3.2)} ${fim - 1}`} stroke={claro} strokeWidth={0.9} />
        {([-1, 1] as const).map(s => <path key={`pl${s}`} d={`M ${lado(g, s, g.pesc)} ${g.topo + 2} L ${lado(g, s, g.pesc + 7.5)} ${g.topo + 9} L ${lado(g, s, g.pesc + 4)} ${g.topo + 14}`} fill="none" stroke={esc} strokeWidth={1} strokeLinejoin="round" />)}
        {([-1, 1] as const).map(s => <circle key={`ps${s}`} cx={lado(g, s, g.pesc + 6.2)} cy={g.topo + 9.4} r={0.6} fill={claro} />)}
      </>}
      {p.cinto && <g><rect x={lado(g, -1, (p.comprimento === 'joelho' ? g.cintura + cint + 0.6 : g.cintura + cint + 0.2))} y={(p.comprimento === 'joelho' ? g.yCint : fim - 3.4) - 1.2} width={(p.comprimento === 'joelho' ? g.cintura + cint + 0.6 : g.cintura + cint + 0.2) * 2} height={2.6} fill={sombraDe(cor, 0.12)} stroke={esc} strokeWidth={0.4} /><rect x={g.cx - 1.8} y={(p.comprimento === 'joelho' ? g.yCint : fim - 3.4) - 1.6} width={3.6} height={3.4} rx={0.4} fill="none" stroke={p.cor2 ?? '#c9ccd1'} strokeWidth={0.7} /></g>}
      {/* O trespassado: duas fileiras de botões. */}
      {p.modelo === 'trespassado' && [-1, 1].flatMap(s => [0, 1, 2].map(k => <circle key={`tb${s}${k}`} cx={g.cx + s * 4.4} cy={g.topo + 24 + k * 8} r={0.9} fill={p.cor2 ?? esc} />))}
      {p.modelo === 'reto' && [0, 1, 2].map(k => <circle key={`rb${k}`} cx={g.cx - 2.6} cy={g.topo + 24 + k * 10} r={0.85} fill={esc} />)}
      {p.bolsosFaca && ([-1, 1] as const).map(s => <path key={`bf${s}`} d={`M ${lado(g, s, g.cintura - 3)} ${g.yQuad - 4} l ${s * 7} 0 l ${-s * 0.3} 2 l ${-s * 7} 0 Z`} fill={sombraDe(cor, 0.12)} stroke={esc} strokeWidth={0.4} />)}
      {/* O anoraque: o capuz atrás do pescoço, o punho de elástico, o cordão da barra. */}
      {p.capuz && <path d={`M ${lado(g, -1, g.pesc + 6)} ${g.topo + 1} Q ${lado(g, -1, g.pesc + 7)} ${g.topo - 8} ${g.cx} ${g.topo - 9} Q ${lado(g, 1, g.pesc + 7)} ${g.topo - 8} ${lado(g, 1, g.pesc + 6)} ${g.topo + 1} Q ${g.cx} ${g.topo - 3} ${lado(g, -1, g.pesc + 6)} ${g.topo + 1} Z`} fill={sombraDe(cor, 0.1)} stroke={esc} strokeWidth={0.5} />}
      {p.punhoElastico && ([-1, 1] as const).map(s => { const x = lado(g, s, g.ombro + 2.6); return <rect key={`pe${s}`} x={x - g.antebraco - 1.4} y={137} width={(g.antebraco + 1.4) * 2} height={3.6} rx={1.2} fill={sombraDe(cor, 0.15)} stroke={esc} strokeWidth={0.4} />; })}
      {p.cordao && ([-1, 1] as const).map(s => <g key={`co${s}`}><path d={`M ${lado(g, s, 5)} ${fim - 1} q ${s * 0.6} 3 ${s * 0.2} 5`} stroke={p.cor2 ?? claro} strokeWidth={0.6} fill="none" /><rect x={lado(g, s, 5) + s * 0.2 - 0.8} y={fim + 3.6} width={1.6} height={2} rx={0.5} fill={esc} /></g>)}
      {p.modelo === 'trucker' && <><path d={`M ${lado(g, -1, g.cintura + 2.2)} ${fim - 4} L ${lado(g, 1, g.cintura + 2.2)} ${fim - 4}`} stroke="#c99a4a" strokeWidth={0.6} />{[0, 1, 2, 3].map(k => <circle key={`tk${k}`} cx={g.cx + 1.4} cy={g.topo + 14 + k * 7} r={0.75} fill="#c9ccd1" />)}</>}
      {/* VIDA 22: a bomber (a ribana na gola e na barra, o bolso de zíper na manga); a jaqueta de corrida (as faixas nos braços e no peito); a lapela de bico. */}
      {p.ribana && <g data-ribana><rect x={lado(g, -1, g.cintura + cint + 0.6)} y={fim - 3.6} width={(g.cintura + cint + 0.6) * 2} height={3.6} rx={0.8} fill={p.cor2 && !p.faixas ? p.cor2 : sombraDe(cor, 0.12)} stroke={esc} strokeWidth={0.4} />{detalhe && Array.from({ length: 14 }, (_, k) => <path key={k} d={`M ${lado(g, -1, g.cintura + cint + 0.6) + (g.cintura + cint + 0.6) * 2 * (k + 0.5) / 14} ${fim - 3.2} v 2.8`} stroke={esc} strokeWidth={0.25} opacity={0.6} />)}</g>}
      {p.bolsoManga && <g data-bolso-manga><rect x={lado(g, 1, g.ombro + 2.4) - 2} y={g.topo + 14} width={4} height={5} rx={0.5} fill={sombraDe(cor, 0.08)} stroke={esc} strokeWidth={0.4} /><path d={`M ${lado(g, 1, g.ombro + 2.4) - 1.6} ${g.topo + 15} h 3.2`} stroke={claro} strokeWidth={0.5} /></g>}
      {p.faixas && p.cor2 && <g data-faixas>{([-1, 1] as const).map(s => <path key={`fx${s}`} d={`M ${lado(g, s, g.ombro + 2.6)} ${g.topo + 3} L ${lado(g, s, g.ombro + 4.4)} 138`} stroke={p.cor2} strokeWidth={1.6} />)}<path d={`M ${lado(g, -1, g.peito + 1)} ${g.topo + 16} L ${lado(g, 1, g.peito + 1)} ${g.topo + 16}`} stroke={p.cor2} strokeWidth={2.4} /><path d={`M ${lado(g, -1, g.peito + 1)} ${g.topo + 19} L ${lado(g, 1, g.peito + 1)} ${g.topo + 19}`} stroke={misturar(p.cor2, '#ffffff', 0.5)} strokeWidth={0.8} /></g>}
      {p.lapelaBico && ([-1, 1] as const).map(s => <path key={`lb${s}`} d={`M ${lado(g, s, g.pesc + 5.5)} ${g.topo + 10} L ${lado(g, s, g.pesc + 7.6)} ${g.topo + 7.4} L ${lado(g, s, g.pesc + 6.6)} ${g.topo + 11.4}`} fill={sombraDe(cor, 0.06)} stroke={esc} strokeWidth={0.7} strokeLinejoin="round" data-lapela="bico" />)}
      {(p.acabamento ?? 0) >= 4 && p.lapela && detalhe && ([-1, 1] as const).map(s => <path key={`pp${s}`} d={`M ${lado(g, s, g.pesc + 0.4)} ${g.topo + 4} L ${lado(g, s, g.pesc + 4.8)} ${g.topo + 10.2} L ${lado(g, s, 3.9)} ${g.topo + 21}`} fill="none" stroke={(p.acabamento ?? 0) >= 5 ? '#c9a14a' : claro} strokeWidth={0.3} strokeDasharray="0.8 0.5" data-acabamento={p.acabamento} />)}
    </g>
  );
}

/** VIDA 12.6: o pé descalço (o estúdio de tatuagem), de cima: o peito do pé, os dedos para fora. */
function peDescalco(g: Geo, s: 1 | -1): string {
  const x = lado(g, s, g.quadril * 0.42), y = g.yTorn - 1, ch = g.yChao;
  return `M ${x - s * 3.2} ${y} L ${x + s * 3.2} ${y} Q ${x + s * 4.4} ${ch - 4} ${x + s * 7.4} ${ch - 2.2} Q ${x + s * 8.4} ${ch - 0.4} ${x + s * 6} ${ch} L ${x - s * 3} ${ch} Q ${x - s * 4} ${ch - 3} ${x - s * 3.2} ${y} Z`;
}

function Pes({ g, p, pele, detalhe }: { g: Geo; p: P<'pes'>; pele: string; detalhe: boolean }) {
  const cor = p.cor as string, esc = sombraDe(cor, 0.35);
  return (
    <g data-peca={p.forma} className="figura__pes">
      {([-1, 1] as const).map(s => {
        const x = lado(g, s, g.quadril * 0.42), y = g.yTorn, ch = g.yChao;
        const bico = s * 6.5; // o pé aponta um pouco para fora
        const cano = p.forma === 'coturno' ? 16 : p.forma === 'botina' ? 9 : p.forma === 'tenis_cano' ? 8 : 0;
        const alto = p.forma === 'salto';
        const sola = p.forma === 'tenis_corrida' ? 3 : p.forma === 'tenis' || p.forma === 'tenis_cano' || p.forma === 'tenis_lona' ? 2.2 : p.forma === 'coturno' || p.forma === 'botina' ? 2.4 : 1.2;
        const larg = p.forma === 'coturno' || p.forma === 'botina' ? 4.6 : 4;
        const corpo = `M ${x - s * larg} ${y - cano} L ${x + s * larg} ${y - cano} L ${x + s * (larg + 0.4)} ${ch - sola - 3} Q ${x + bico + s * 1.6} ${ch - sola - 3.4} ${x + bico + s * 2} ${ch - sola} L ${x - s * (larg + 0.6)} ${ch - sola} Z`;
        if (p.forma === 'chinelo' || p.forma === 'sandalia') {
          return (
            <g key={s}>
              <path d={`M ${x - s * 3.6} ${y - 1} L ${x + s * 3.6} ${y - 1} L ${x + s * 4} ${ch - 4} Q ${x + bico + s * 1.4} ${ch - 4.4} ${x + bico + s * 1.8} ${ch - 1.6} L ${x - s * 4.2} ${ch - 1.6} Z`} fill={pele} />
              <path d={`M ${x - s * 4.6} ${ch - 1.6} L ${x + bico + s * 2.2} ${ch - 1.6} L ${x + bico + s * 2.2} ${ch} L ${x - s * 4.6} ${ch} Z`} fill={p.sola} />
              {p.forma === 'chinelo'
                ? <path d={`M ${x - s * 3.4} ${ch - 5.2} L ${x + s * 4.6} ${ch - 5.6} L ${x + s * 5} ${ch - 2} L ${x - s * 3.6} ${ch - 2} Z`} fill={cor} />
                : <path d={`M ${x - s * 3.4} ${ch - 3} L ${x + bico} ${ch - 3.4} M ${x - s * 3.2} ${y + 3} L ${x + s * 3.6} ${y + 3}`} stroke={cor} strokeWidth={1.2} />}
            </g>
          );
        }
        return (
          <g key={s}>
            {alto && <path d={`M ${x - s * 3.4} ${y - 1} L ${x + s * 3.4} ${y - 1} L ${x + s * 4} ${ch - 6} L ${x - s * 3.6} ${ch - 6} Z`} fill={pele} />}
            <path d={alto ? `M ${x - s * 4} ${ch - 7} Q ${x + s * 1} ${ch - 7.6} ${x + bico + s * 2} ${ch - 1} L ${x - s * 2.6} ${ch - 1} L ${x - s * 3.4} ${ch} L ${x - s * 4.4} ${ch} L ${x - s * 4.4} ${ch - 6.4} Z` : corpo} fill={cor} stroke={esc} strokeWidth={0.5} />
            {!alto && <path d={`M ${x - s * (larg + 0.8)} ${ch - sola} L ${x + bico + s * 2.4} ${ch - sola} Q ${x + bico + s * 2.8} ${ch} ${x + bico + s * 1.6} ${ch} L ${x - s * (larg + 0.8)} ${ch} Z`} fill={p.sola} stroke={sombraDe(p.sola, 0.2)} strokeWidth={0.3} />}
            {detalhe && (p.forma === 'tenis' || p.forma === 'tenis_corrida' || p.forma === 'tenis_cano' || p.forma === 'tenis_lona' || p.forma === 'coturno') && [0, 1, 2].map(k => <path key={k} d={`M ${x - s * 2} ${ch - sola - 4.4 - k * 2.2} l ${s * 3.4} 0`} stroke={p.forma === 'coturno' ? (p.detalhe ?? '#c9c3b6') : misturar(cor, '#ffffff', 0.55)} strokeWidth={0.5} />)}
            {p.detalhe && (p.forma === 'tenis_corrida' || p.forma === 'tenis_cano') && <path d={`M ${x - s * 3} ${ch - sola - 2} Q ${x + s * 2} ${ch - sola - 5} ${x + bico} ${ch - sola - 1.6}`} stroke={p.detalhe} strokeWidth={1.1} fill="none" />}
            {p.forma === 'tenis_lona' && <path d={`M ${x + bico - s * 1.6} ${ch - sola - 2.8} q ${s * 2} 0 ${s * 3} ${2.6}`} stroke={p.sola} strokeWidth={1.4} fill="none" />}
            {p.forma === 'mocassim' && <path d={`M ${x} ${ch - sola - 3.2} q ${s * 3} -1 ${s * 5} 0`} stroke={esc} strokeWidth={0.6} fill="none" />}
            {p.forma === 'sapato' && detalhe && <path d={`M ${x + s * 1.6} ${ch - sola - 3.6} q ${s * 2} 1.2 ${s * 4.6} 0.4`} stroke={misturar(cor, '#ffffff', 0.4)} strokeWidth={0.4} fill="none" />}
            {p.forma === 'sapatilha' && <circle cx={x + s * 3.6} cy={ch - 3.4} r={0.9} fill={misturar(cor, '#ffffff', 0.3)} />}
          </g>
        );
      })}
    </g>
  );
}

/* ------------------------------------------------------------------ as tatuagens */

/**
 * VIDA 12.6 — a lupa por REGIÃO: o recorte em volta da caixa da região (a mesma de `tatuagensNaPele.caixaDaRegiao`),
 * com folga para o entorno dar a referência; `perto` aproxima. A proporção é a da lupa (3 : 4).
 */
export function focoDaRegiao(genero: Genero, corpo: CorpoFig, idade: number, regiao: RegiaoDeTatuagem, ladoT: Lado | undefined, vista: 'frente' | 'costas', perto = 1): Foco {
  const { g, esc } = montar(genero, corpo, idade);
  const H = alturaDaFigura(g, esc);
  const s = REGIOES[regiao].lados ? ladoNaTela(ladoT, vista === 'costas') : 1;
  const k = caixaDaRegiao(g, regiao, s);
  const naCabeca = regiao === 'pescoco' || regiao === 'nuca';
  const ty = (y: number) => (naCabeca ? y : g.topo + (y - g.topo) * esc);
  const cx = naCabeca ? k.x : g.cx + (k.x - g.cx) * esc, cy = ty(k.y);
  let w = Math.max(26, k.w * 2.6) * (naCabeca ? 1 : esc), h = Math.max(30, k.h * 1.9) * (naCabeca ? 1 : esc);
  if (w / h < 0.75) w = h * 0.75; else h = w / 0.75;
  const z = Math.max(1, perto);
  w /= z; h /= z;
  let x = cx - w / 2, y = cy - h / 2;
  if (w <= 120) x = Math.min(Math.max(0, x), 120 - w);
  if (h <= H) y = Math.min(Math.max(0, y), H - h);
  return { x: +x.toFixed(2), y: +y.toFixed(2), w: +w.toFixed(2), h: +h.toFixed(2) };
}

/** As tatuagens de uma vista: o fundo das composições por baixo; cada desenho com o seu respiro de pele por cima do fundo. */
function Tatuagens({ g, lista, comps, pele, ide, costas, detalhe, idade }: { g: Geo; lista: TatuagemNaFigura[]; comps: ComposicaoNaFigura[]; pele: string; ide: (k: string) => string; costas: boolean; detalhe: boolean; idade: number }) {
  const vis = lista.filter(t => visivelNaVista(t.regiao, costas));
  const comFundo = new Set(comps.filter(c => c.fundo !== 'nenhum').map(c => c.id));
  return (
    <g className="figura__tatuagens">
      {comps.map(c => <FundoNaPele key={c.id} g={g} c={c} pele={pele} ide={ide} costas={costas} idade={idade} />)}
      {vis.map(t => <TatuagemNaPele key={t.id} g={g} t={t} pele={pele} ide={ide} costas={costas} detalhe={detalhe} halo={!!t.conjunto && comFundo.has(t.conjunto)} />)}
    </g>
  );
}
const NA_MAO = new Set<RegiaoDeTatuagem>(['mao', 'dedos']);

/* ------------------------------------------------------------------ a figura */

const PADRAO_CIMA = ['#4b5a6b', '#6b4f5a', '#4f6b5a', '#7a6248', '#5a5470', '#3f5f66', '#735a4a', '#556048'];

export const Figura = memo(function Figura({ visual, genero, idade, semente = 'eu', corpo, pecas, largura = 160, rotulo, semFundo, tatuagens = [], vista = 'frente', semCima, foco, destaque, composicoes = [], descalco, aoEscolherRegiao, regiaoEscolhida }: Props) {
  const uid = useId().replace(/:/g, '');
  const { g, esc, tipo: tipoDoCorpo } = montar(genero, corpo, idade, visual);
  // VIDA 17: o que as cirurgias do corpo mudam e se vê (a cintura da lipo, o abdômen, o volume do peito).
  if (visual.contorno17) { g.cintura -= 1.8; g.barriga = Math.max(0, g.barriga - 2); }
  if (visual.abdomen17) g.barriga = Math.max(0, g.barriga - 2.6);
  if (visual.busto17 === 'maior') { g.peito += 1.4; g.busto += 0.8; } else if (visual.busto17 === 'menor') { g.peito -= 1; g.busto = Math.max(0, g.busto - 0.6); }
  const [pele, sombraPele] = corDaPele(visual.pele);
  const detalhe = largura >= 110;
  // As peças em uso, cada uma no seu lugar (a última que chegou, se houver duas).
  const conj: Conjunto = {};
  const acess: Record<string, ReturnType<typeof acessorioDoItem>> = {};
  const idDoAcessorio: Record<string, string> = {};
  for (const x of pecas) {
    const c = pecasDoItem(x.itemId, x.variante ?? x.id, acabamentoDaMarca(x.marca));
    for (const k of ['cima', 'baixo', 'inteira', 'casaco', 'pes'] as const) if (c[k]) conj[k] = c[k];
    if (c.inteira) { delete conj.cima; delete conj.baixo; }
    if ((c.cima || c.baixo) && !c.inteira) delete conj.inteira;
    const a = acessorioDoItem(x.itemId);
    if (a) { acess[a.parte] = a; idDoAcessorio[a.parte] = x.itemId; }
  }
  // Sem nada comprado: a roupa de sempre (a camiseta numa cor da semente, a calça, o tênis — a criança, bermuda).
  let h = 0;
  for (let k = 0; k < semente.length; k++) h = (h * 31 + semente.charCodeAt(k)) >>> 0;
  // ERAS v2: numa vida histórica, a roupa de todo dia da década (`ui/eras/modaDaDecada`).
  const daDecada = !conj.inteira ? roupaDaDecada(h, idade, genero) : undefined;
  // ERAS v3: antes de 1970, a roupa da década pode ser inteira (o vestido, o terno) — só quando nada de cima e de baixo foi comprado.
  if (daDecada?.inteira && !conj.cima && !conj.baixo) { conj.inteira = daDecada.inteira; if (!conj.pes) conj.pes = daDecada.pes; }
  else if (daDecada) { if (!conj.cima) conj.cima = daDecada.cima; if (!conj.baixo) conj.baixo = daDecada.baixo; if (!conj.pes) conj.pes = daDecada.pes; }
  if (!conj.inteira && !conj.cima) conj.cima = { parte: 'cima', forma: 'camiseta', cor: PADRAO_CIMA[h % PADRAO_CIMA.length], manga: 'curta', gola: 'redonda' };
  if (!conj.inteira && !conj.baixo) conj.baixo = idade < 12 ? { parte: 'baixo', forma: 'bermuda', corte: 'reta', cor: ['#3d5a80', '#5d6b4f', '#7a6248'][h % 3] } : { parte: 'baixo', forma: 'calca', corte: 'reta', cor: ['#3d5a80', '#2b2f36', '#5b6470'][h % 3], bolsos: true, costura: h % 3 === 0 ? '#c99a4a' : undefined };
  if (!conj.pes) conj.pes = { parte: 'pes', forma: idade >= 70 ? 'sapato' : 'tenis', cor: idade >= 70 ? '#3a2a20' : ['#f4f4f2', '#2b2f36', '#7d8590'][h % 3], sola: idade >= 70 ? '#1b1515' : '#f4f4f2' };
  // O estúdio de tatuagem mostra o tronco: sem a parte de cima (o vestido vira a parte de baixo de sempre).
  // VIDA 12.5: e um short curto (na cor da peça de baixo), para a coxa e a panturrilha aparecerem na prévia.
  if (semCima) {
    const corDeBaixo = conj.inteira ? '#3d5a80' : ((conj.baixo as { cor?: string } | undefined)?.cor ?? '#3d5a80');
    delete conj.inteira; delete conj.cima; delete conj.casaco;
    conj.baixo = { parte: 'baixo', forma: 'short', corte: 'curta', cor: corDeBaixo };
  }

  // HOTFIX 11.5.1 — contraste: o fundo pesa a pele (a pele clara nunca sobre o fundo claro); sem fundo, um halo de
  // estúdio atrás do corpo, claro para a pele escura e escuro para a clara; e o contorno de cada parte de pele (o braço
  // se separa do tronco; a perna, da outra).
  const fundo = semFundo ? undefined : fundoDaFigura(corDoCabelo(visual.corCabelo), pele, h);
  const halo = semFundo ? (contrasteEntre(pele, '#f4efe6') < 1.9 ? '#6f7c88' : '#e7dfd2') : undefined;
  const contorno = misturar(sombraPele, '#2a1810', contrasteEntre(pele, '#ffffff') < 1.6 ? 0.55 : 0.4);
  const costas = vista === 'costas';
  // VIDA 23: as marcas do corpo (as do rosto, o retrato desenha) que já apareceram nesta idade; os pelos depois da puberdade.
  const marcasCorpo = (visual.marcas23 ?? []).filter(m => !REGIOES_DO_ROSTO23.has(m.r) && (m.d ?? 0) <= idade);
  // VIDA 24: os pelos aparecem com a puberdade (nada antes dos 11, inteiros aos 19) e seguem os cuidados (aparar, raspar, laser).
  const idadeDosPelos = pelosDaIdade24(idade);
  const pelos = idadeDosPelos > 0 ? Math.max(0, Math.min(3, visual.pelos23 ?? 0)) : 0;
  const fatorDePelo = (r: RegiaoDePelo24) => fatorDosPelos24(visual.pelos24, visual.laser24, r, visual.pelos24?.desde ?? 0);
  const barrigaNaPele = g.barriga >= 3 && !costas;
  const estampas: ReactNode[] = [];
  const ide = (k: string) => `${uid}-${k}`;
  for (const k of ['cima', 'baixo', 'inteira', 'casaco'] as const) {
    const p = conj[k] as { estampa?: string; cor?: string; cor2?: string; material?: string } | undefined;
    if (p && !p.estampa && p.material && detalhe) { estampas.push(<MaterialDaPeca key={`${k}m`} id={`${ide(k)}-mat`} mat={p.material} cor={p.cor as string} />); continue; }
    if (k === 'casaco') continue;
    if (p?.estampa === 'time') { if (camisaListrada(p.cor as string)) estampas.push(<Estampa key={k} id={ide(k)} tipo="listrasV" cor={p.cor as string} cor2={p.cor2 ?? '#f4f1ea'} />); continue; }
    if (p?.estampa && detalhe) estampas.push(<Estampa key={k} id={ide(k)} tipo={p.estampa} cor={p.cor as string} cor2={p.cor2 ?? '#f4f1ea'} />);
  }
  const relogio = acess.pulso as P<'pulso'> | undefined, pulseira = acess.pulseira as P<'pulseira'> | undefined, anel = acess.anel as P<'anel'> | undefined, colar = acess.pescoco as P<'pescoco'> | undefined;
  const bolsa = acess.bolsa as P<'bolsa'> | undefined;
  // VIDA 20: a aliança (no anelar da esquerda) e a tornozeleira; a forma e a pedra das joias novas.
  const alianca = acess.alianca as { cor: string; pedra?: string; brilho: string } | undefined, tornozelo = acess.tornozelo as { cor: string; forma: string; brilho: string } | undefined;
  const fx = (x: unknown) => x as { forma?: string; pedra?: string; brilho?: string } | undefined;
  const pernaAMostra = !!conj.inteira && ['curto', 'joelho', 'midi'].includes(String((conj.inteira as { comprimento?: string }).comprimento)) || ['short', 'bermuda', 'saia'].includes(String((conj.baixo as { forma?: string } | undefined)?.forma)) || semCima;
  // O pulso esquerdo da pessoa fica à direita de quem olha.
  const pulso = (s: 1 | -1) => ({ x: lado(g, s, g.ombro + 2.6), y: 137 });
  const metalDe = (x: unknown) => (x as { metal?: string } | undefined)?.metal;
  const colar23 = colar && metalDe(colar) ? ColarNoCorpo23({ forma: fx(colar)!.forma!, metal: metalDe(colar)!, pedra: (colar as { pedraId?: string }).pedraId, cx: g.cx, y0: g.topo, meia: g.pesc }) : null;
  const pulseira23 = pulseira && metalDe(pulseira) ? PulseiraNoCorpo23({ forma: fx(pulseira)!.forma!, metal: metalDe(pulseira)!, x: pulso(-1).x, y: pulso(-1).y, hw: g.antebraco }) : null;
  const anel23 = anel && metalDe(anel) ? AnelNoCorpo23({ forma: fx(anel)!.forma!, metal: metalDe(anel)!, pedra: (anel as { pedraId?: string }).pedraId, x: lado(g, -1, g.ombro + 2.7), y: 149.5 }) : null;
  // A escala pela idade, a partir da base do pescoço (a cabeça não encolhe).
  const corpoT = esc === 1 ? undefined : `translate(${g.cx} ${g.topo}) scale(${esc}) translate(${-g.cx} ${-g.topo})`;
  const altura = (g.topo + (g.yChao + 4 - g.topo) * esc);
  const pecasRotulo = [conj.inteira, conj.cima, conj.baixo, conj.casaco, conj.pes].filter(Boolean).map(p => ('forma' in p! ? p!.forma : '')).join(', ');
  return (
    <svg className="figura" viewBox={foco ? `${foco.x} ${foco.y} ${foco.w} ${foco.h}` : `0 0 120 ${Math.max(150, Math.ceil(altura + 4))}`} width={largura} height={Math.round(largura * (foco ? foco.h / foco.w : Math.max(150, Math.ceil(altura + 4)) / 120))}
      role="img" aria-label={rotulo ?? 'Corpo inteiro'} data-corpo={tipoDoCorpo} data-constituicao={visual.corpo23 ?? undefined} data-marcas={marcasCorpo.length || undefined} data-pecas={pecasRotulo} data-vista={vista} data-foco={foco ? 'sim' : undefined} data-tatuagens={tatuagens.length || undefined} style={fundo ? { background: fundo } : undefined}>
      <defs>
        {estampas}
        {(tatuagens.length > 0 || descalco || marcasCorpo.length > 0 || pelos > 0 || g.def > 0 || barrigaNaPele) && <>
          {([-1, 1] as const).map(s => <clipPath key={`cb${s}`} id={ide(`cb${s}`)}><path d={braco(g, s, 0, 141)} /></clipPath>)}
          {([-1, 1] as const).map(s => <clipPath key={`cp${s}`} id={ide(`cp${s}`)}><path d={perna(g, s, 0, g.yTorn + 2)} /></clipPath>)}
          {([-1, 1] as const).map(s => <clipPath key={`cm${s}`} id={ide(`cm${s}`)}><ellipse cx={lado(g, s, g.ombro + 2.7)} cy={145.5} rx={g.antebraco * 0.95} ry={5.2} /></clipPath>)}
          <clipPath id={ide('ct')}><path d={tronco(g, 0, g.yQuad)} /></clipPath>
          <clipPath id={ide('cn')}><rect x={g.cx - g.pesc} y={g.topo - 12} width={g.pesc * 2} height={14} /></clipPath>
          {([-1, 1] as const).map(s => <clipPath key={`cpe${s}`} id={ide(`cpe${s}`)}><path d={peDescalco(g, s)} /></clipPath>)}
        </>}
      </defs>
      {halo && <ellipse cx={g.cx} cy={(g.topo + altura) / 2 - 18} rx={36} ry={(altura - g.topo) / 2 + 30} fill={halo} opacity={0.42} />}
      {/* A sombra no chão (direção A+B). */}
      <ellipse cx={g.cx} cy={altura - 1} rx={20 * Math.max(0.6, esc)} ry={3} fill="#000000" opacity={0.16} />
      <g transform={corpoT}>
        {/* O corpo (a pele aparece onde a roupa não cobre), com o contorno de cada parte. */}
        <path d={`M ${g.cx - g.pesc} ${g.topo - 12} L ${g.cx - g.pesc} ${g.topo + 2} L ${g.cx + g.pesc} ${g.topo + 2} L ${g.cx + g.pesc} ${g.topo - 12} Z`} fill={sombraPele} stroke={contorno} strokeWidth={0.6} />
        {([-1, 1] as const).map(s => <path key={`b${s}`} d={braco(g, s, 0, 141)} fill={pele} stroke={contorno} strokeWidth={0.7} strokeLinejoin="round" />)}
        {([-1, 1] as const).map(s => <ellipse key={`m${s}`} cx={lado(g, s, g.ombro + 2.7)} cy={145.5} rx={g.antebraco * 0.95} ry={5.2} fill={pele} stroke={contorno} strokeWidth={0.6} />)}
        <path d={tronco(g, 0, g.yQuad)} fill={pele} stroke={contorno} strokeWidth={0.7} strokeLinejoin="round" />
        {/* A sombra da axila e do lado do tronco: o braço não se funde ao corpo. */}
        {([-1, 1] as const).map(s => <path key={`ax${s}`} d={`M ${lado(g, s, g.peito - 0.6)} ${g.topo + 14} Q ${lado(g, s, g.peito - 1.6)} ${g.yCint - 14} ${lado(g, s, Math.min(g.cintura + g.barriga * 0.32, Math.max(g.peito, g.quadril) + 3.5) - 0.6)} ${g.yCint - 2}`} fill="none" stroke={sombraPele} strokeWidth={1.6} opacity={0.7} />)}
        {([-1, 1] as const).map(s => <path key={`p${s}`} d={perna(g, s, 0, g.yTorn + 2)} fill={pele} stroke={contorno} strokeWidth={0.7} strokeLinejoin="round" />)}
        {/* HOTFIX 11.5.1: as tatuagens, na pele (a roupa vem por cima e cobre o que cobre). */}
        {tatuagens.length > 0 && <Tatuagens g={g} lista={tatuagens.filter(t => !NA_MAO.has(t.regiao) && t.regiao !== 'pe' && !ehDoRosto(t.regiao))} comps={composicoes} pele={pele} ide={ide} costas={costas} detalhe={detalhe} idade={idade} />}
        {/* VIDA 23: as marcas naturais (pintas, sardas, manchas, cicatrizes, estrias), os pelos e o desenho do músculo — na
            pele, por baixo da roupa (a roupa cobre o que cobre). */}
        {marcasCorpo.length > 0 && <MarcasNaPele g={g} lista={marcasCorpo.filter(m => !NA_MAO.has(m.r) && (m.r !== 'pe' || !!descalco))} pele={pele} ide={ide} costas={costas} detalhe={detalhe} />}
        {(pelos > 0 || g.def > 0 || barrigaNaPele) && <PelosEMusculo g={g} pelos={pelos} def={g.def} cabelo={corDoCabelo(visual.corCabelo)} pele={pele} sombra={sombraPele} ide={ide} costas={costas} detalhe={detalhe} semente={semente} idadeK={idadeDosPelos} fator={fatorDePelo} />}
        {/* VIDA 12.9: o piercing do umbigo (só com o tronco à mostra; a roupa de cima cobre). */}
        {!costas && !conj.cima && !conj.inteira && idade >= 16 && <PiercingDoUmbigo ids={visual.piercings} x={g.cx} y={g.yCint - 3} />}
        {/* O que se veste, de dentro para fora. */}
        {conj.inteira ? <Inteira g={g} p={conj.inteira as P<'inteira'>} ide={ide('inteira')} detalhe={detalhe} pele={pele} /> : <>
          <Baixo g={g} p={conj.baixo as P<'baixo'>} ide={ide('baixo')} detalhe={detalhe} pele={pele} />
          {conj.cima && <Cima g={g} p={conj.cima as P<'cima'>} ide={ide('cima')} detalhe={detalhe} pele={pele} />}
        </>}
        {!costas && idade >= 12 && !!visual.corpo23 && <VolumeDoPeito g={g} coberto={!!(conj.cima || conj.inteira)} pele={sombraPele} />}
        {descalco ? <g className="figura__pes figura__pes--descalco">{([-1, 1] as const).map(s => <path key={s} d={peDescalco(g, s)} fill={pele} stroke={contorno} strokeWidth={0.6} strokeLinejoin="round" />)}
          {tatuagens.some(t => t.regiao === 'pe') && !costas && <Tatuagens g={g} lista={tatuagens.filter(t => t.regiao === 'pe')} comps={[]} pele={pele} ide={ide} costas={costas} detalhe={detalhe} idade={idade} />}</g>
          : <Pes g={g} p={conj.pes as P<'pes'>} pele={pele} detalhe={detalhe} />}
        {conj.casaco && <Casaco g={g} p={conj.casaco as P<'casaco'>} detalhe={detalhe} ide={ide('casaco')} />}
        {/* As mãos por cima das mangas longas (com o contorno, e a tatuagem da mão por cima delas). */}
        {([-1, 1] as const).map(s => <ellipse key={`mm${s}`} cx={lado(g, s, g.ombro + 2.7)} cy={145.5} rx={g.antebraco * 0.95} ry={5.2} fill={pele} stroke={contorno} strokeWidth={0.6} />)}
        {marcasCorpo.some(m => NA_MAO.has(m.r)) && <MarcasNaPele g={g} lista={marcasCorpo.filter(m => NA_MAO.has(m.r))} pele={pele} ide={ide} costas={costas} detalhe={detalhe} />}
        {tatuagens.some(t => NA_MAO.has(t.regiao)) && <Tatuagens g={g} lista={tatuagens.filter(t => NA_MAO.has(t.regiao))} comps={[]} pele={pele} ide={ide} costas={costas} detalhe={detalhe} idade={idade} />}
        {aoEscolherRegiao && <MapaDoCorpo g={g} costas={costas} escolhida={regiaoEscolhida} aoEscolher={aoEscolherRegiao} ocupadas={new Set(tatuagens.filter(t => t.id !== 'previa').map(t => `${t.regiao}:${t.lado ?? ''}`))} />}
        {/* VIDA 23: as formas novas (cubana, pérolas, camadas, colar longo, cordão; bracelete largo, pérolas, corrente dupla;
            bandão, anel duplo, pérola) com o acabamento do metal; as de antes, como eram. */}
        {/* VIDA 24: as correntes de antes com a construção de cada uma (elos, gargantilha, guias, pérolas, riviera, medalha). */}
        {!colar23 && colar && idade >= 8 && !metalDe(colar) && <ColarAntigo24 p={colar} cx={g.cx} y0={g.topo - 1} meia={g.pesc + 0.6} yf={g.topo + 5.8} detalhe={detalhe} />}
        {idade >= 8 && (colar as { arte70?: string } | undefined)?.arte70 === 'sol' && <g data-arte70="sol" transform={`translate(${g.cx} ${g.topo + 12.5})`}>{Array.from({ length: 10 }, (_, k) => <path key={k} transform={`rotate(${k * 36})`} d="M-1-3L0-5.600L1-3z" fill={k % 2 ? '#e9c46a' : '#c4602e'} />)}<circle r={3.300} fill="#d9803c" stroke="#8a3d1c" strokeWidth={0.4} /><path d="M-1.400-0.600h0.800M0.600-0.600h0.800M-1.300 0.900q1.300 1.300 2.600 0" stroke="#5a230f" strokeWidth={0.5} fill="none" strokeLinecap="round" /></g>}
        {/* VIDA 24: os pingentes do catálogo novo (coração, inicial, medalha, gota, ponto de luz) com o mesmo desenho da vitrine. */}
        {!colar23 && colar && idade >= 8 && !!metalDe(colar) && idDoAcessorio.pescoco?.startsWith('j20_') && <g className="figura__colar" data-acessorio="pescoco" data-forma={fx(colar)?.forma}><ColarDoRetrato modelo={idDoAcessorio.pescoco} cx={g.cx} y0={g.topo - 1} meia={g.pesc + 0.6} fundo={g.topo + 5.8} /></g>}
        {colar23 && idade >= 8 ? colar23 : colar && (idade >= 8) && !!metalDe(colar) && !idDoAcessorio.pescoco?.startsWith('j20_') && <g className="figura__colar" data-acessorio="pescoco">
          <path d={`M ${g.cx - g.pesc - 0.6} ${g.topo - 1} Q ${g.cx} ${g.topo + (fx(colar)?.forma === 'choker' ? 5 : colar.grossa ? 11 : 12.5)} ${g.cx + g.pesc + 0.6} ${g.topo - 1}`} fill="none" stroke={colar.cor} strokeWidth={colar.grossa ? 1.6 : 0.8} strokeLinecap="round" />
          {colar.contas && detalhe && [0, 1, 2, 3, 4, 5, 6].map(k => { const t = (k + 1) / 8; const x = g.cx - g.pesc + (2 * g.pesc) * t; const y = g.topo - 1 + Math.sin(Math.PI * t) * 12; return <circle key={k} cx={x} cy={y} r={0.9} fill={colar.contas![k % colar.contas!.length]} />; })}
          {colar.pingente && !colar.cruz && fx(colar)?.forma !== 'gota' && fx(colar)?.forma !== 'riviera' && <circle cx={g.cx} cy={g.topo + 11.4} r={1.3} fill={colar.pingente} />}
          {colar.cruz && <path d={`M ${g.cx} ${g.topo + 10.6} v 5.4 M ${g.cx - 1.7} ${g.topo + 12.2} h 3.4`} stroke={colar.pingente ?? colar.cor} strokeWidth={1.1} strokeLinecap="round" />}
          {fx(colar)?.forma === 'riviera' && [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8].map(t => <circle key={t} cx={g.cx - g.pesc + 2 * g.pesc * t} cy={g.topo - 1 + Math.sin(Math.PI * t) * 12.5} r={0.7} fill={fx(colar)!.pedra} stroke={colar.cor} strokeWidth={0.2} />)}
          {fx(colar)?.forma === 'gota' && <path d={`M ${g.cx} ${g.topo + 11.4} q 1.6 2.4 0 3.6 q -1.6 -1.2 0 -3.6 z`} fill={fx(colar)!.pedra} stroke={colar.cor} strokeWidth={0.3} />}
        </g>}
        {relogio && <RelogioNoCorpo24 r={relogio} x={pulso(1).x} y={pulso(1).y} hw={g.antebraco} detalhe={detalhe} />}
        {pulseira && !pulseira23 && pulseira.tipo && <PulseiraAntiga24 p={pulseira} x={pulso(-1).x} y={pulso(-1).y} hw={g.antebraco} />}
        {pulseira && pulseira23 ? pulseira23 : pulseira && !pulseira.tipo && (() => { const w = pulso(-1); return (
          <g className="figura__pulseira" data-acessorio="pulseira">
            <path d={`M ${w.x - g.antebraco - 0.4} ${w.y} Q ${w.x} ${w.y + 1.6} ${w.x + g.antebraco + 0.4} ${w.y}`} fill="none" stroke={pulseira.cor} strokeWidth={pulseira.grossa ? 1.8 : 1.1} strokeLinecap="round" />
            {pulseira.contas && [-2, 0, 2].map((dx, k) => <circle key={k} cx={w.x + dx} cy={w.y + 0.9} r={0.9} fill={pulseira.contas![k]} />)}
            {fx(pulseira)?.forma === 'riviera_pulso' && [-2.4, -1.2, 0, 1.2, 2.4].map(dx => <circle key={dx} cx={w.x + dx} cy={w.y + 0.8 - Math.abs(dx) * 0.12} r={0.55} fill={fx(pulseira)!.pedra} stroke={pulseira.cor} strokeWidth={0.2} />)}
            {fx(pulseira)?.forma === 'berloques' && [-1.8, 0.2, 2].map((dx, k) => <circle key={dx} cx={w.x + dx} cy={w.y + 2.2} r={0.7} fill={k === 1 ? '#c84b6a' : pulseira.cor} />)}
            {fx(pulseira)?.forma === 'rigida' && <path d={`M ${w.x - g.antebraco} ${w.y - 0.2} Q ${w.x} ${w.y + 1.2} ${w.x + g.antebraco} ${w.y - 0.2}`} fill="none" stroke={fx(pulseira)!.brilho} strokeWidth={0.4} />}
          </g>); })()}
        {/* VIDA 17: a bolsa — cruzada no peito, na mão, nas costas (as alças na frente), na cintura. */}
        {bolsa && !costas && (() => {
          const fer = bolsa.ferragem ?? '#c9ccd1', alca = bolsa.alca ?? misturar(bolsa.cor, '#000000', 0.3), esc2 = misturar(bolsa.cor, '#000000', 0.3);
          if (bolsa.forma === 'transversal') { const bx = lado(g, -1, g.quadril - 1), by = g.yQuad - 2; return (
            <g className="figura__bolsa" data-acessorio="bolsa" data-forma="transversal">
              <path d={`M ${lado(g, 1, g.ombro - 3)} ${g.topo + 1} L ${bx + 3} ${by - 4}`} stroke={alca} strokeWidth={1.3} strokeLinecap="round" />
              <rect x={bx - 6} y={by - 4.5} width={12} height={9} rx={1.8} fill={bolsa.cor} stroke={esc2} strokeWidth={0.5} />
              <path d={`M ${bx - 6} ${by - 1.6} h 12`} stroke={esc2} strokeWidth={0.5} /><rect x={bx - 1.2} y={by - 2.4} width={2.4} height={1.6} rx={0.4} fill={fer} />
            </g>); }
          if (bolsa.forma === 'tote') { const m = { x: lado(g, 1, g.ombro + 2.7), y: 146 }; return (
            <g className="figura__bolsa" data-acessorio="bolsa" data-forma="tote">
              <path d={`M ${m.x - 3.6} ${m.y + 2} Q ${m.x} ${m.y - 5} ${m.x + 3.6} ${m.y + 2}`} fill="none" stroke={alca} strokeWidth={1} />
              <path d={`M ${m.x - 8} ${m.y + 2} L ${m.x + 8} ${m.y + 2} L ${m.x + 7} ${m.y + 18} L ${m.x - 7} ${m.y + 18} Z`} fill={bolsa.cor} stroke={esc2} strokeWidth={0.5} />
              <path d={`M ${m.x - 7.6} ${m.y + 5} h 15.2`} stroke={esc2} strokeWidth={0.4} opacity={0.6} />
            </g>); }
          if (bolsa.forma === 'mochila') return (
            <g className="figura__bolsa" data-acessorio="bolsa" data-forma="mochila">
              {([-1, 1] as const).map(s => <path key={s} d={`M ${lado(g, s, g.pesc + 3)} ${g.topo} C ${lado(g, s, g.peito * 0.62)} ${g.topo + 8} ${lado(g, s, g.peito * 0.7)} ${g.topo + 20} ${lado(g, s, g.peito * 0.74)} ${g.yCint - 6}`} fill="none" stroke={alca} strokeWidth={2.2} strokeLinecap="round" />)}
              {([-1, 1] as const).map(s => <rect key={`f${s}`} x={lado(g, s, g.peito * 0.7) - 1.4} y={g.topo + 15} width={2.8} height={2} rx={0.5} fill={fer} />)}
              {([-1, 1] as const).map(s => <path key={`o${s}`} d={`M ${lado(g, s, g.ombro - 1)} ${g.topo - 2} q ${s * 3} -1 ${s * 4} 3`} fill="none" stroke={bolsa.cor} strokeWidth={2.4} strokeLinecap="round" />)}
            </g>);
          if (bolsa.forma === 'pochete') return (
            <g className="figura__bolsa" data-acessorio="bolsa" data-forma="pochete">
              <path d={`M ${lado(g, -1, g.cintura + 1)} ${g.yCint + 3} Q ${g.cx} ${g.yCint + 5.6} ${lado(g, 1, g.cintura + 1)} ${g.yCint + 3}`} fill="none" stroke={alca} strokeWidth={1.2} />
              <path d={`M ${g.cx - 7} ${g.yCint + 2} Q ${g.cx} ${g.yCint} ${g.cx + 7} ${g.yCint + 2} Q ${g.cx + 8} ${g.yCint + 9} ${g.cx} ${g.yCint + 10} Q ${g.cx - 8} ${g.yCint + 9} ${g.cx - 7} ${g.yCint + 2} Z`} fill={bolsa.cor} stroke={esc2} strokeWidth={0.5} />
              <path d={`M ${g.cx - 6} ${g.yCint + 4.6} Q ${g.cx} ${g.yCint + 3.4} ${g.cx + 6} ${g.yCint + 4.6}`} fill="none" stroke={fer} strokeWidth={0.6} />
            </g>);
          const m = { x: lado(g, 1, g.ombro + 2.7), y: 144 };
          return (
            <g className="figura__bolsa" data-acessorio="bolsa" data-forma="clutch">
              <rect x={m.x - 6.5} y={m.y - 1.5} width={13} height={7} rx={1.4} fill={bolsa.cor} stroke={esc2} strokeWidth={0.5} />
              <path d={`M ${m.x - 6.5} ${m.y + 1.4} L ${m.x} ${m.y + 3.4} L ${m.x + 6.5} ${m.y + 1.4}`} fill="none" stroke={esc2} strokeWidth={0.5} /><circle cx={m.x} cy={m.y + 3.2} r={0.9} fill={fer} />
            </g>);
        })()}
        {/* VIDA 18: a bolsa de costas — a mochila nas costas, a transversal cruzando, a pochete atrás, a tote e a clutch na outra mão. */}
        {bolsa && costas && idade >= 6 && <BolsaDeCostas g={g} bolsa={bolsa} lado={(s2, d) => lado(g, s2, d)} />}
        {anel && !anel23 && anel.tipo && <AnelAntigo24 p={anel} x={lado(g, -1, g.ombro + 2.7)} y={149.5} />}
        {anel && anel23 ? anel23 : anel && !anel.tipo && <g className="figura__anel" data-acessorio="anel"><circle cx={lado(g, -1, g.ombro + 2.7)} cy={149.5} r={1.2} fill="none" stroke={anel.cor} strokeWidth={0.9} />{anel.pedra && <circle cx={lado(g, -1, g.ombro + 2.7)} cy={148.4} r={0.7} fill={anel.pedra} />}</g>}
        {anel && !anel23 && fx(anel)?.forma && fx(anel)!.forma !== 'aro' && <g className="figura__anel-forma" data-forma={fx(anel)!.forma}>{fx(anel)!.forma === 'sinete' ? <rect x={lado(g, -1, g.ombro + 2.7) - 1} y={147.4} width={2} height={1.3} rx={0.3} fill={anel.cor} stroke={fx(anel)!.brilho} strokeWidth={0.2} /> : fx(anel)!.forma === 'aparador' ? [-0.8, 0, 0.8].map(dx => <circle key={dx} cx={lado(g, -1, g.ombro + 2.7) + dx} cy={148.5} r={0.35} fill={fx(anel)!.pedra} />) : fx(anel)!.forma === 'coquetel' ? <circle cx={lado(g, -1, g.ombro + 2.7)} cy={148.2} r={1.1} fill={fx(anel)!.pedra} stroke={anel.cor} strokeWidth={0.3} /> : null}</g>}
        {alianca && <g className="figura__alianca" data-acessorio="alianca"><circle cx={lado(g, 1, g.ombro + 2.7) + 0.6} cy={149.8} r={1.15} fill="none" stroke={alianca.cor} strokeWidth={1} />{alianca.pedra && <circle cx={lado(g, 1, g.ombro + 2.7) + 0.6} cy={148.7} r={0.4} fill={alianca.pedra} />}</g>}
        {tornozelo && pernaAMostra && !costas && (() => { const x = lado(g, 1, g.quadril * 0.44), y = g.yTorn - 1.5, w = g.tornozelo + 0.8; return (
          <g className="figura__tornozeleira" data-acessorio="tornozelo" data-forma={tornozelo.forma}>
            <path d={`M ${x - w} ${y} Q ${x} ${y + 1.8} ${x + w} ${y}`} fill="none" stroke={tornozelo.cor} strokeWidth={0.7} strokeLinecap="round" />
            {tornozelo.forma === 'tornozeleira_bolinhas' && [-1.6, 0, 1.6].map(dx => <circle key={dx} cx={x + dx} cy={y + 0.9} r={0.55} fill={tornozelo.cor} stroke={tornozelo.brilho} strokeWidth={0.15} />)}
            {tornozelo.forma === 'tornozeleira_contas' && [-2, -1, 0, 1, 2].map((dx, k) => <circle key={dx} cx={x + dx} cy={y + 0.9 - Math.abs(dx) * 0.15} r={0.5} fill={['#c84b31', '#f2c200', '#2f5a3c', '#3d6ab3', '#f4f1ea'][k]} />)}
          </g>); })()}
      </g>
      {/* A cabeça: o mesmo retrato (rosto, cabelo, barba, óculos, chapéu), sem o busto. */}
      {costas ? (
        // De costas: a nuca e o cabelo (o rosto não aparece).
        <g className="figura__cabeca figura__cabeca--costas">
          <ellipse cx={60} cy={40} rx={16.5} ry={19.5} fill={pele} stroke={contorno} strokeWidth={0.6} />
          {([-1, 1] as const).map(s => <ellipse key={s} cx={60 + s * 17} cy={42} rx={2.4} ry={4} fill={sombraPele} />)}
          {/* VIDA 13: o comprimento e o volume de cada corte de costas (o que fica preso, os cordões, as mechas); o chapéu. */}
          {/* VIDA 18: com chapéu, o coque e o moicano ficam presos por baixo (como na frente). */}
          <CabeloDeCostas cabelo={idade <= 2 ? 'raspado' : visual.chapeu && COBRE_O_ALTO_COSTAS[visual.cabelo] ? COBRE_O_ALTO_COSTAS[visual.cabelo] : visual.cabelo} cor={corDoCabelo(visual.corCabelo)} mechas={visual.mechas && idade >= 13 ? corDoCabelo(visual.mechas) : undefined} />
          {/* VIDA 18: o chapéu de cada modelo visto por trás, na cor da frente (antes: a mesma meia-lua cinza para todos). */}
          {visual.chapeu && idade > 2 && <ChapeuDeCostas tipo={visual.chapeu} modelo={visual.modeloChapeu} semente={hashDoRetrato(semente || visual.pele + visual.cabelo)} cabelo={visual.cabelo} />}
        </g>
      ) : (
        <g transform="translate(20 0)" className="figura__cabeca">
          {/* A figura é sempre de gente (o bicho tem o seu retrato): espécie nenhuma. */}
          <Retrato visual={visual} genero={genero} idade={idade} semente={semente} tamanho={80} soCabeca rotulo="" especie={undefined} camadaDoRosto={tatuagens.some(t => ehDoRosto(t.regiao)) ? (gr, pl, ro, id) => <TatuagensDoRosto lista={tatuagens} g={gr} pele={pl} rosto={ro} uid={id} /> as ReactElement : undefined} />
        </g>
      )}
      {/* VIDA 17: as regiões do rosto, por cima da cabeça (o estúdio escolhe nelas também). */}
      {aoEscolherRegiao && !costas && <MapaDoCorpo g={g} costas={costas} escolhida={regiaoEscolhida} aoEscolher={aoEscolherRegiao} rosto ocupadas={new Set(tatuagens.filter(t => t.id !== 'previa').map(t => `${t.regiao}:${t.lado ?? ''}`))} />}
      {destaque && <rect className="figura__destaque" x={destaque.x} y={destaque.y} width={destaque.w} height={destaque.h} rx={2} fill="none" stroke="currentColor" strokeWidth={1.4} strokeDasharray="3 2" vectorEffect="non-scaling-stroke" />}
    </svg>
  );
}, iguaisNaFigura);

/** O memo da figura: o `corpo` pode vir como objeto novo a cada desenho (`corpoDaFigura`) — compara pelo valor. */
function iguaisNaFigura(a: Props, b: Props): boolean {
  for (const k of Object.keys({ ...a, ...b }) as (keyof Props)[]) {
    if (a[k] === b[k]) continue;
    if (k === 'corpo' && typeof a.corpo === 'object' && typeof b.corpo === 'object' && a.corpo.tipo === b.corpo.tipo && a.corpo.estatura === b.corpo.estatura && a.corpo.c === b.corpo.c && JSON.stringify(a.corpo.comp ?? null) === JSON.stringify(b.corpo.comp ?? null)) continue;
    return false;
  }
  return true;
}
