/**
 * Retrato procedural.
 *
 * Local, sem assets, modular. As proporções mudam com a idade — o bebê tem
 * cabeça grande, olhos baixos e quase nenhum cabelo; a criança, rosto
 * redondo; o adolescente alonga; o adulto define o queixo; o idoso ganha
 * rugas, cabelos brancos e, às vezes, entradas. Gênero muda mandíbula,
 * sobrancelha, cílios, lábios e o repertório de cabelo, sem caricatura.
 */

import { CAES_77, GATOS_77 } from './bichos77';
import { BrincoDoRetrato, ColarDoRetrato } from './joias20';
import { BrincoNovo, PiercingsDoRosto } from './piercings';
import { TINTAS_73 } from '../../motor/dados/aparencia73';
import { Batom, Blush, Delineado, Mechas, SombraDosOlhos, cabeloCobreOrelha, temBigode } from './identidade13';
import { misturar } from './cores';
import { MarcasDoRosto } from './marcas23';
import { lerCorpo23 } from '../../motor/v23/corpo/corpo23';
import { Cilios14, Pinta14, Sobrancelhas14 } from '../v14/aparencia/sobrancelhas';
import { desenharCabelo, estagioDaCalvicie } from './cabelos';
import { memo, useId, type ReactElement } from 'react';
import type { Especie } from '../../motor/tipos';
import { animal, palavraDoBicho } from '../../motor/dados/animais';
import { FiguraCao, FiguraGato, morfologiaCao, morfologiaGato, type Porte } from './caesEGatos';
import type { Genero, Visual } from '../../motor/tipos';
import { pecasDoItem, type Peca } from './pecas';

/** A cor da pele e a da sombra (a figura de corpo inteiro pinta o corpo com as mesmas). */
export const corDaPele = (pele: string): [string, string] => PELE[pele] ?? PELE.p3;
export const tomDaPele74 = (p: string): string => (PELE[p] ?? PELE.p3)[0];
export const corDoCabelo = (nome: string): string => CABELO[nome] ?? CABELO.castanho;
const TINTAS_RETRATO40 = ['platinado', 'vermelho', 'azul', 'rosa', 'grisalho', 'verde', 'roxo', 'cobre', 'mel', 'prata', ...Object.keys(TINTAS_73)];

const PELE: Record<string, [string, string]> = {
  p1: ['#f3d7c2', '#e2b99f'], p2: ['#e9c09d', '#d4a27e'], p3: ['#d49f75', '#bd8559'],
  p4: ['#b27b52', '#98643f'], p5: ['#8b5b3a', '#74482c'], p6: ['#5f3c27', '#4b2e1d']
};
export const CABELO: Record<string, string> = {
  preto: '#1c1917', castanho_escuro: '#35251c', castanho: '#563a28', castanho_claro: '#86603f', loiro: '#caa25e', ruivo: '#a24a27',
  // Tinta (a partir da adolescência) e o grisalho assumido.
  platinado: '#e6e0cf', vermelho: '#a8232f', azul: '#2f5f9e', rosa: '#d9829e', grisalho: '#a9a39b',
  // VIDA 13: mais tintas (o cobre e o mel são tinta; o natural é o ruivo e o loiro).
  verde: '#2f7a52', roxo: '#6a3f9a', cobre: '#b8582a', mel: '#c08a3e', prata: '#c4c8cc',
  ...Object.fromEntries(Object.entries(TINTAS_73).map(([id, [, tom]]) => [id, tom]))
};
const OLHOS: Record<string, string> = {
  castanho_escuro: '#2f1d14', castanho: '#553620', mel: '#86662b', verde: '#56764a', azul: '#4b75a0'
};
/**
 * O fundo do retrato: escolhido para contrastar AO MESMO TEMPO com o cabelo
 * e com a pele (cabelo preto não some no escuro; loiro e grisalho não somem
 * no claro). Entre os que contrastam bem, a semente escolhe — variedade.
 */
const FUNDOS = ['#efe4cf', '#e3ebe2', '#f0dcd6', '#dfe6f0', '#b8c7d4', '#c9b8cf', '#b9ccb8', '#d6bfa5', '#4a5c68', '#5b4b60', '#4a6052', '#6b5642'];
function luminancia(h: string): number {
  const c = [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16) / 255).map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const contraste = (a: string, b: string) => { const [x, y] = [luminancia(a), luminancia(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
/**
 * HOTFIX 11.5.1 — o fundo da FIGURA de corpo inteiro: ali a pele é grande (braços, pernas, rosto), então ela pesa mais
 * que o cabelo — a pele clara nunca fica sobre o fundo claro (antes, com o critério do retrato, o p1 podia cair num
 * creme quase igual a ela). Exige contraste mínimo de 1,9 com a pele; entre os que passam, a semente escolhe.
 */
export function fundoDaFigura(cabelo: string, pele: string, semente: number): string {
  const nota = FUNDOS.map(f => ({ f, n: Math.min(contraste(f, pele), contraste(f, cabelo) * 1.6) }));
  const ok = nota.filter(x => contraste(x.f, pele) >= 1.9);
  const lista = ok.length ? ok : nota;
  const melhor = Math.max(...lista.map(x => x.n));
  const bons = lista.filter(x => x.n >= melhor * 0.85);
  return bons[semente % bons.length].f;
}
/** O contraste entre duas cores (WCAG). */
export const contrasteEntre = (a: string, b: string) => contraste(a, b);

export function fundoDoRetrato(cabelo: string, pele: string, semente: number): string {
  const nota = FUNDOS.map(f => ({ f, n: Math.min(contraste(f, cabelo) * 1.15, contraste(f, pele)) }));
  const melhor = Math.max(...nota.map(x => x.n));
  const bons = nota.filter(x => x.n >= melhor * 0.9);
  return bons[semente % bons.length].f;
}

const ROUPA = ['#4b5a6b', '#6b4f5a', '#4f6b5a', '#7a6248', '#5a5470', '#3f5f66', '#735a4a', '#556048'];
/** O jeito de vestir escolhido muda a paleta e o recorte da roupa (sem virar figurino). */
const ROUPA_ESTILO: Record<string, string[]> = {
  social: ['#2c3440', '#3b3b46', '#29384a'], esportiva: ['#2f6f8f', '#b0493c', '#3f7a52'], alternativa: ['#8a5a2b', '#6b3f73', '#2f6b66'], elegante: ['#1d1f24', '#3a2430', '#1f2d3a']
};

type Fase = 'bebe' | 'crianca' | 'pre' | 'adol' | 'adulto' | 'meia' | 'idoso';

function faseDe(i: number): Fase {
  if (i <= 2) return 'bebe';
  if (i <= 8) return 'crianca';
  if (i <= 12) return 'pre';
  if (i <= 17) return 'adol';
  if (i <= 44) return 'adulto';
  if (i <= 64) return 'meia';
  return 'idoso';
}


function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

interface Props {
  visual?: Visual;
  genero: Genero;
  idade: number;
  /** Semente estável para detalhes (cor de roupa, pequenas assimetrias). */
  semente?: string;
  tamanho?: number;
  rotulo?: string;
  especie?: Especie;
  falecido?: boolean;
  /**
   * Como a pessoa está (do estado real, não sorteado): muda boca,
   * sobrancelha, pálpebra e cor do rosto — o mesmo rosto, noutro dia.
   */
  expressao?: Expressao;
  /** Pet: o porte (de `pessoa.pet.porte`) — entra na morfologia do cão. */
  porte?: Porte;
  /** 12.4.1: só a cabeça (sem o busto, o pescoço e o fundo) — a figura de corpo inteiro desenha o resto. */
  soCabeca?: boolean;
  /**
   * VIDA 17: a camada das tatuagens do rosto (quem chama passa `tatuagensNaPele.TatuagensDoRosto` — o retrato não carrega
   * a biblioteca dos desenhos): recebe a geometria viva do rosto, a pele, o contorno do rosto e um id único.
   */
  camadaDoRosto?: (g: { cx: number; cy: number; w: number; hh: number; olhoY: number; esp: number; queixo: number }, pele: string, rosto: string, uid: string) => ReactElement | null;
  /** VIDA 66: as tatuagens do pescoço (a mesma ideia): por cima da pele do pescoço, por baixo da gola, da joia e do rosto. */
  camadaDoPescoco?: (g: GeoDoPescoco, pele: string, pescoco: string, uid: string) => ReactElement | null;
}

export interface GeoDoPescoco { cx: number; queixo: number; w: number }

export type Expressao = 'bem' | 'neutro' | 'cansado' | 'abatido' | 'tenso' | 'doente';

export const Retrato = memo(function Retrato({ visual, genero, idade, semente = '', tamanho = 64, rotulo, especie, falecido, expressao = 'neutro', porte, soCabeca, camadaDoRosto, camadaDoPescoco }: Props) {
  const uid = useId().replace(/:/g, '');
  if (especie) return <RetratoPet especie={especie} tamanho={tamanho} rotulo={rotulo} semente={semente} porte={porte} />;
  const v: Visual = visual ?? { pele: 'p3', cabelo: 'curto', corCabelo: 'castanho', olhos: 'castanho' };
  const f = faseDe(idade);
  const fem = genero === 'feminino';
  const masc = genero === 'masculino';
  const h = hash(semente || v.pele + v.cabelo);
  const [peleBase, sombraBase] = PELE[v.pele] ?? PELE.p3;
  // Doença tira a cor do rosto; um pouco, sem virar caricatura.
  const pele = expressao === 'doente' ? misturar(peleBase, '#b7b3ab', 0.22) : peleBase;
  const sombra = expressao === 'doente' ? misturar(sombraBase, '#9d978e', 0.2) : sombraBase;
  const x = expressao;

  // Cabelo envelhece (a tinta, não: quem pinta, pinta a raiz também)
  let cor = CABELO[v.corCabelo] ?? CABELO.castanho;
  const tinta = TINTAS_RETRATO40.includes(v.corCabelo);
  if (f === 'meia' && !tinta) cor = misturar(cor, '#b8b2aa', idade >= 55 ? 0.45 : 0.22);
  if (f === 'idoso' && !tinta) cor = misturar(cor, '#ddd8d0', idade >= 78 ? 0.9 : 0.7);
  if (f === 'bebe' || f === 'crianca') cor = misturar(cor, '#caa25e', v.corCabelo === 'preto' || v.corCabelo === 'castanho_escuro' ? 0.05 : 0.2);
  // VIDA 40: a barba pode ter cor própria (tinta ou outra cor natural); sem ela, a do cabelo, como sempre.
  const tintaBarba = !!v.corBarba && TINTAS_RETRATO40.includes(v.corBarba);
  let corBarba = v.corBarba ? CABELO[v.corBarba] ?? cor : cor;
  if (v.corBarba && !tintaBarba && f === 'meia') corBarba = misturar(corBarba, '#b8b2aa', idade >= 55 ? 0.45 : 0.22);
  if (v.corBarba && !tintaBarba && f === 'idoso') corBarba = misturar(corBarba, '#ddd8d0', idade >= 78 ? 0.9 : 0.7);

  // Geometria por fase
  const G = {
    bebe:    { w: 46, hh: 44, cy: 52, jaw: 0.34, olho: 3.9, olhoY: 3.5, esp: 9.5, corpo: 0.62 },
    crianca: { w: 42, hh: 46, cy: 48, jaw: 0.3, olho: 3.2, olhoY: 1.5, esp: 8.6, corpo: 0.75 },
    pre:     { w: 39, hh: 47, cy: 46, jaw: 0.26, olho: 2.8, olhoY: 0.5, esp: 8.2, corpo: 0.85 },
    adol:    { w: 36, hh: 47, cy: 45, jaw: 0.22, olho: 2.6, olhoY: -0.5, esp: 7.8, corpo: 0.95 },
    adulto:  { w: 35, hh: 46, cy: 44, jaw: 0.2, olho: 2.5, olhoY: -1, esp: 7.6, corpo: 1 },
    meia:    { w: 35.5, hh: 46, cy: 44, jaw: 0.21, olho: 2.4, olhoY: -1, esp: 7.6, corpo: 1 },
    idoso:   { w: 35.5, hh: 45.5, cy: 45, jaw: 0.22, olho: 2.3, olhoY: -0.5, esp: 7.6, corpo: 0.98 }
  }[f];
  const adultoOuAdol = f === 'adol' || f === 'adulto' || f === 'meia' || f === 'idoso';
  // REWORK 4: os traços modulares herdados (rosto, olhos, nariz, boca, sobrancelha). Ausentes: o desenho de sempre.
  const ro = v.rosto;
  const fw = ro === 'redondo' ? 1.07 : ro === 'longo' ? 0.92 : ro === 'coracao' ? 1.03 : ro === 'quadrado' ? 1.03 : 1;
  const fh = ro === 'longo' ? 1.08 : ro === 'redondo' ? 0.95 : 1;
  const fj = ro === 'quadrado' ? 1.35 : ro === 'redondo' ? 1.2 : ro === 'coracao' ? 0.72 : ro === 'longo' ? 0.9 : 1;
  // VIDA 17: a bichectomia afina o rosto (só o que se vê; a genética fica).
  const w = G.w * (adultoOuAdol && masc ? 1.04 : adultoOuAdol && fem ? 0.97 : 1) * (f === 'bebe' ? 1 : fw) * (v.bochecha17 && adultoOuAdol ? 0.965 : 1);
  const hh = G.hh * (f === 'bebe' ? 1 : fh);
  const cx = 50;
  const cy = G.cy;
  const topo = cy - hh / 2;
  const queixo = cy + hh / 2;
  const fq = f === 'bebe' ? 1 : v.queixo === 'marcado' ? 1.12 : v.queixo === 'suave' ? 0.9 : 1;
  const jaw = w * (adultoOuAdol ? (masc ? G.jaw + 0.07 : fem ? G.jaw - 0.02 : G.jaw + 0.02) : G.jaw) * (f === 'bebe' ? 1 : fj) * fq;
  const formaOlho = f === 'bebe' ? undefined : v.olhosForma;
  const olhoRx = formaOlho === 'puxado' ? 1.22 : formaOlho === 'redondo' ? 1.08 : 1.15;
  const olhoRy = formaOlho === 'puxado' ? 0.62 : formaOlho === 'redondo' ? 1.1 : formaOlho === 'caido' ? 0.88 : 0.95;
  const grossura = v.sobrancelha === 'fina' ? 0.7 : v.sobrancelha === 'grossa' ? 1.45 : 1;
  // FIX pós-playtest humano (Aparência 2.0): os traços universais herdados — todos visíveis.
  const bebe = f === 'bebe';
  const tamOlho = bebe ? 1 : v.olhosTam === 'pequenos' ? 0.8 : v.olhosTam === 'grandes' ? 1.22 : 1;
  const distOlho = bebe ? 0 : v.olhosDist === 'proximos' ? -1.3 : v.olhosDist === 'afastados' ? 1.4 : 0;
  const arco = v.sobrancelhaForma === 'arqueada' ? 1.2 : v.sobrancelhaForma === 'reta' ? -0.9 : 0;
  const angulo = v.sobrancelhaForma === 'angulosa';
  const largBoca = v.bocaLarg === 'estreita' ? 0.76 : v.bocaLarg === 'larga' ? 1.25 : 1;
  const orelhaRx = v.orelhas === 'de_abano' ? 3.5 : v.orelhas === 'coladas' ? 2.1 : 2.6;
  const orelhaFora = v.orelhas === 'de_abano' ? 1.6 : v.orelhas === 'coladas' ? -0.3 : 0;

  const rosto = `M ${cx - w / 2} ${cy}
    C ${cx - w / 2} ${cy - hh * 0.63} ${cx + w / 2} ${cy - hh * 0.63} ${cx + w / 2} ${cy}
    C ${cx + w / 2} ${cy + hh * 0.3} ${cx + jaw} ${queixo} ${cx} ${queixo}
    C ${cx - jaw} ${queixo} ${cx - w / 2} ${cy + hh * 0.3} ${cx - w / 2} ${cy} Z`;

  // 12.4.1: a peça de cima em uso (o casaco por cima, o vestido, a blusa), com a cor e a gola dela — antes, cinco
  // "jeitos de vestir" com a mesma silhueta; camiseta, camisa e moletom saíam quase iguais.
  const sup = f !== 'bebe' && v.superior ? (() => { const [item, id] = v.superior.split('#'); const c = pecasDoItem(item, id ?? item); return c.casaco ?? c.inteira ?? c.cima; })() : undefined;
  const roupa = f === 'bebe' ? ['#c9d6e3', '#e3cdd6', '#d7e0c8', '#e6dcc4'][h % 4] : sup && 'cor' in sup ? (sup.cor as string) : v.roupa && ROUPA_ESTILO[v.roupa] ? ROUPA_ESTILO[v.roupa][h % ROUPA_ESTILO[v.roupa].length] : ROUPA[h % ROUPA.length];
  // VIDA 23: a constituição muda o busto também (os ombros e a estrutura, o pescoço) — de leve, para o rosto mandar.
  const c23 = v.corpo23 && adultoOuAdol ? lerCorpo23(v.corpo23) : undefined;
  const ombro = 30 * G.corpo * (adultoOuAdol && masc ? 1.12 : 1) * (c23 ? 1 + 0.035 * c23.ombros + 0.025 * c23.estrutura + 0.015 * c23.musculo : 1);
  const pescocoW = f === 'bebe' ? 0 : w * (masc && adultoOuAdol ? 0.36 : 0.3);
  const corpoTopo = queixo + (f === 'bebe' ? -2 : 4);

  const olhoY = cy + G.olhoY;
  const esp = G.esp + distOlho;
  const olho = G.olho * tamOlho;
  const iris = OLHOS[v.olhos] ?? OLHOS.castanho;
  // VIDA 17: debaixo do boné ou do chapéu, o que fica no alto da cabeça (o coque, o moicano) não atravessa a copa.
  const COBRE_O_ALTO: Record<string, string> = { coque: 'rabo', dois_coques: 'meio_preso', moicano: 'curto_lado', topo_reto: 'degrade', moicano_baixo: 'curto', twists: 'crespo_curto', rabo_alto: 'rabo', coque_solto: 'rabo', espetado: 'curto', topete_lado: 'degrade', moicano_crespo: 'crespo_curto', locs_curtos: 'crespo_curto', puff: 'rabo', dois_puffs: 'rabo_baixo', rabo_bolhas: 'rabo', tranca_coroa: 'rabo_baixo', trancas_coque: 'trancas', coque_bailarina: 'rabo', laco: 'longo_liso' };
  const estilo = f === 'bebe' ? 'bebe' : v.chapeu && v.cabelo && COBRE_O_ALTO[v.cabelo] ? COBRE_O_ALTO[v.cabelo] : v.cabelo;
  // A calvície é HERDADA (Aparência 2.0: `calvicie` — passa de pai para filho); quem veio de antes, o sorteio antigo.
  const estagio = estagioDaCalvicie(v.calvicie, masc, idade, v.transplante);
  const calvo = estagio === undefined ? (f === 'idoso' && masc && (h % 3 !== 0) || (f === 'meia' && masc && h % 5 === 0)) : estagio === 2;
  const entradas = estagio === 1 && !bebe;
  // O lifting apaga as rugas por uns dez anos (depois, o tempo volta).
  const rugas = v.lifting !== undefined && idade - v.lifting < 10 ? 0.35 : v.botox17 !== undefined && idade - v.botox17 < 1 ? 0.5 : 1;

  // REWORK 6: o cabelo é uma forma só (atrás e na frente), com a textura herdada e a calvície no próprio desenho da testa.
  const cabelo = desenharCabelo({ estilo: calvo && !bebe ? 'calvo' : estilo, cor, cx, cy, w, hh, fase: f, linha: v.linhaCabelo, textura: v.textura, estagio: entradas ? 1 : 0, pele });
  // VIDA 13: as mechas — a forma do mesmo cabelo, em branco, recorta as luzes (qualquer corte, qualquer comprimento).
  const comMechas = !!v.mechas && !calvo && f !== 'bebe' && f !== 'crianca';
  const mascara = comMechas ? desenharCabelo({ estilo, cor: '#ffffff', cx, cy, w, hh, fase: f, linha: v.linhaCabelo, textura: v.textura, estagio: entradas ? 1 : 0, pele: '#000000' }) : undefined;
  // VIDA 28: os brincos (desenhados antes do cabelo da frente — ou depois dele, quando o cabelo cobre a orelha).
  const brincoPorCima = !!v.cabelo && cabeloCobreOrelha(v.cabelo);
  const brincos = f !== 'bebe' && (v.joia === 'brincos' || v.brincos) && [-1, 1].map(s => {
        const x = cx + s * (w / 2 - 0.4 + orelhaFora), y = olhoY + 7.6;
        const m = v.modeloBrincos;
        // VIDA 13: os brincos novos (pérola, argola grande, gota, cruz, alargador).
        const j20 = BrincoDoRetrato({ modelo: m, x, y, s });
        if (j20) return <g key={s}>{j20}</g>;
        const novo = BrincoNovo({ modelo: m, x, y, s });
        if (novo) return <g key={s}>{novo}</g>;
        return m === 'brincos_diamante'
          ? <g key={s} className="retrato__joia" data-brinco="diamante"><circle cx={x} cy={y} r={2.6} fill="#dff3ff" opacity={0.45} /><path d={`M ${x} ${y - 1.9} L ${x + 1.4} ${y} L ${x} ${y + 1.9} L ${x - 1.4} ${y} Z`} fill="#f4fbff" stroke="#5f8aa8" strokeWidth={0.45} /></g>
          : m === 'brincos_ouro'
            ? <circle key={s} className="retrato__joia" data-brinco="ouro" cx={x} cy={y + 1.2} r={1.8} fill="none" stroke="#d8b45a" strokeWidth={0.8} />
            : <circle key={s} className="retrato__joia" data-brinco="simples" cx={x} cy={y + 0.8} r={1.4} fill="none" stroke="#8d939b" strokeWidth={0.8} />;
      });
  const corMecha = comMechas ? (CABELO[v.mechas!] ?? CABELO.loiro) : '';
  const maquiada = f !== 'bebe' && f !== 'crianca';
  const geoOlhos = { cx, olhoY: cy + G.olhoY, esp: G.esp + distOlho, olho: G.olho * tamOlho, rx: G.olho * tamOlho * olhoRx, ry: G.olho * tamOlho * (f === 'idoso' ? 0.8 : olhoRy) };
  const fundo = fundoDoRetrato(cor, pele, h);
  // A boca muda de curva: sorriso, reta de quem aperta os dentes, canto que cai. (A barba usa a mesma geometria.)
  const larg = (fem ? 3.6 : 3.8) * (x === 'tenso' ? 0.85 : x === 'bem' ? 1.08 : 1);
  const curva = x === 'bem' ? (fem ? 3.4 : 2.8) : x === 'tenso' ? 0.3 : x === 'abatido' ? -1.6 : x === 'doente' ? -0.7 : x === 'cansado' ? 0.8 : fem ? 2.4 : 1.6;
  const cantos = olhoY + 12.2 + (x === 'abatido' ? 0.8 : 0);
  const lb = (v.boca === 'fina' ? 0.92 : v.boca === 'cheia' ? 1.08 : 1) * largBoca;
  return (
    <svg
      className={`retrato retrato--${f}${falecido ? ' retrato--falecido' : ''} retrato--${expressao}`}
      viewBox="10 8 80 80" width={tamanho} height={tamanho} style={soCabeca ? undefined : { background: fundo }}
      role="img" aria-label={rotulo ?? 'Retrato'} data-so-cabeca={soCabeca || undefined}
    >
      {/* Cabelo de trás */}
      {/* As camadas do cabelo marcadas (a auditoria geométrica dos retratos mede o que é cabelo — playtest/cabelos.mjs). */}
      {cabelo.atras && <g className="retrato__cabelo retrato__cabelo--atras">{cabelo.atras}</g>}
      {cabelo.atras && mascara?.atras && <Mechas id={`${uid}-ma`} forma={mascara.atras} cor={corMecha} estilo={v.mechasEstilo} cx={cx} cy={cy} w={w} hh={hh} />}

      {!soCabeca && (<>
      {/* Corpo */}
      <path d={`M ${cx - ombro} 101 C ${cx - ombro} ${corpoTopo + 10} ${cx - ombro * 0.55} ${corpoTopo + 3} ${cx} ${corpoTopo + 3}
               C ${cx + ombro * 0.55} ${corpoTopo + 3} ${cx + ombro} ${corpoTopo + 10} ${cx + ombro} 101 Z`} fill={roupa} />
      {pescocoW > 0 && (
        <path d={`M ${cx - pescocoW / 2} ${queixo - 6} L ${cx - pescocoW / 2} ${corpoTopo + 5} Q ${cx} ${corpoTopo + 9} ${cx + pescocoW / 2} ${corpoTopo + 5} L ${cx + pescocoW / 2} ${queixo - 6} Z`} fill={sombra} />
      )}
      {camadaDoPescoco && adultoOuAdol && camadaDoPescoco({ cx, queixo, w: pescocoW }, sombra, `M ${cx - pescocoW / 2} ${queixo - 6} L ${cx - pescocoW / 2} ${corpoTopo + 5} Q ${cx} ${corpoTopo + 9} ${cx + pescocoW / 2} ${corpoTopo + 5} L ${cx + pescocoW / 2} ${queixo - 6} Z`, uid)}
      {f !== 'bebe' && !sup && (
        <path d={fem ? `M ${cx - pescocoW * 0.9} ${corpoTopo + 4} Q ${cx} ${corpoTopo + 14} ${cx + pescocoW * 0.9} ${corpoTopo + 4}` : `M ${cx - pescocoW * 0.75} ${corpoTopo + 3.5} L ${cx} ${corpoTopo + 10} L ${cx + pescocoW * 0.75} ${corpoTopo + 3.5}`}
          fill="none" stroke={misturar(roupa, '#000000', 0.25)} strokeWidth={1.4} strokeLinejoin="round" />
      )}
      {/* Gola de camisa (social, elegante) e a faixa do agasalho (esportiva). */}
      {f !== 'bebe' && sup && <DetalheDoBusto peca={sup} cx={cx} topo={corpoTopo} ombro={ombro} pescoco={pescocoW} cor={roupa} fem={fem} />}
      {f !== 'bebe' && !sup && (v.roupa === 'social' || v.roupa === 'elegante') && (
        <path d={`M ${cx - pescocoW * 0.95} ${corpoTopo + 3} L ${cx - 1.5} ${corpoTopo + 11} L ${cx - pescocoW * 0.2} ${corpoTopo + 3} Z M ${cx + pescocoW * 0.95} ${corpoTopo + 3} L ${cx + 1.5} ${corpoTopo + 11} L ${cx + pescocoW * 0.2} ${corpoTopo + 3} Z`} fill="#eeeae2" opacity={0.92} />
      )}
      {f !== 'bebe' && !sup && v.roupa === 'esportiva' && (
        <path d={`M ${cx - ombro * 0.62} ${corpoTopo + 12} L ${cx - ombro * 0.62} 101 M ${cx + ombro * 0.62} ${corpoTopo + 12} L ${cx + ombro * 0.62} 101`} stroke="#f2efe8" strokeWidth={1.6} opacity={0.8} />
      )}

      {/* A joia no pescoço (a corrente), quando é o que está em uso. */}
      {/* VIDA 20: o modelo comprado (a gargantilha, a grumet, o ponto de luz com a pedra) no metal dele. */}
      {f !== 'bebe' && f !== 'crianca' && v.modeloJoia && (v.joia === 'corrente' || v.joia === 'corrente_ouro') && <ColarDoRetrato modelo={v.modeloJoia} cx={cx} y0={corpoTopo - 1.2} meia={pescocoW * 0.86} fundo={corpoTopo + 5.8} />}
      {f !== 'bebe' && f !== 'crianca' && !v.modeloJoia && (v.joia === 'corrente' || v.joia === 'corrente_ouro') && (
        <path className="retrato__joia" d={`M ${cx - pescocoW * 0.72} ${corpoTopo + 3.6} Q ${cx} ${corpoTopo + 11.5} ${cx + pescocoW * 0.72} ${corpoTopo + 3.6}`} fill="none" stroke={v.joia === 'corrente_ouro' ? '#c9a14a' : '#c9ccd1'} strokeWidth={0.9} strokeLinecap="round" />
      )}

      </>)}

      {/* Orelhas */}
      <ellipse cx={cx - w / 2 + 0.6 - orelhaFora} cy={olhoY + 3} rx={orelhaRx} ry={4} fill={sombra} transform={orelhaFora > 1 ? `rotate(-12 ${cx - w / 2} ${olhoY + 3})` : undefined} />
      <ellipse cx={cx + w / 2 - 0.6 + orelhaFora} cy={olhoY + 3} rx={orelhaRx} ry={4} fill={sombra} transform={orelhaFora > 1 ? `rotate(12 ${cx + w / 2} ${olhoY + 3})` : undefined} />

      {/* Rosto */}
      <path d={rosto} fill={pele} />
      {/* Brincos: um ponto de luz na ponta da orelha. */}
      {/* VIDA 12.7: no lóbulo de verdade (na ponta da orelha, fora do rosto), e cada modelo com a sua forma. */}
      {/* VIDA 28: com cabelo que cobre a orelha, o brinco vai por cima do cabelo (abaixo) — antes, o cabelo da frente o
          cobria e todo brinco virava a mesma ponta: a vitrine (de cabelo preso) mostrava a forma; o corpo, não. */}
      {!brincoPorCima && brincos}
      {(f === 'bebe' || f === 'crianca') && (
        <>
          <ellipse cx={cx - esp - 2} cy={olhoY + 7} rx={4} ry={2.6} fill="#e8889a" opacity={0.22} />
          <ellipse cx={cx + esp + 2} cy={olhoY + 7} rx={4} ry={2.6} fill="#e8889a" opacity={0.22} />
        </>
      )}

      {/* Sardas (herdadas; mais visíveis na pele clara). */}
      {!bebe && v.sardas && v.sardas !== 'nao' && (
        <g fill={misturar(sombra, '#6a3a1e', 0.6)} opacity={0.75}>
          {(v.sardas === 'muitas' ? [[-9, 6], [-7, 7.6], [-10.5, 7.8], [-5.5, 6.2], [-8, 9.2], [9, 6], [7, 7.6], [10.5, 7.8], [5.5, 6.2], [8, 9.2], [-1.6, 4.8], [1.6, 4.8]] : [[-8, 6.4], [-6, 7.6], [-9.6, 8], [8, 6.4], [6, 7.6], [9.6, 8]]).map(([dx, dy], k) => <circle key={k} cx={cx + dx} cy={olhoY + dy} r={0.6} />)}
        </g>
      )}

      {/* VIDA 23: as marcas naturais do rosto (a pinta, as sardas, a cicatriz, a mancha, as covinhas), na pele. */}
      {!bebe && v.marcas23 && <MarcasDoRosto lista={v.marcas23} g={{ cx, cy, w, hh, olhoY, esp, queixo }} pele={pele} rosto={rosto} uid={uid} idade={idade} />}
      {/* VIDA 17: as tatuagens do rosto, na pele (o olho, a sobrancelha, a barba e os óculos vêm por cima). */}
      {camadaDoRosto && f !== 'bebe' && f !== 'crianca' && camadaDoRosto({ cx, cy, w, hh, olhoY, esp, queixo }, pele, rosto, uid)}
      {/* VIDA 13: a maquiagem que vai por baixo — o blush nas maçãs e a sombra na pálpebra (o olho fica por cima). */}
      {maquiada && <Blush cor={v.blush} g={geoOlhos} />}
      {maquiada && <SombraDosOlhos cor={v.sombraOlhos} g={geoOlhos} />}

      {/* Sobrancelhas */}
      {/* Sobrancelha: o canto de dentro sobe na tristeza, desce na tensão; a forma é herdada (reta, arqueada, angulosa).
          VIDA 14: o desenho escolhido por cima da herdada e os riscos (cortes de verdade no traço) — `v14/aparencia`. */}
      {f !== 'bebe' && (
        <Sobrancelhas14 v={v} cx={cx} esp={esp} olhoY={olhoY} x={x} base={(masc && adultoOuAdol ? 1.9 : 1.25) * grossura} pele={pele}
          cor={f === 'idoso' ? misturar(cor, '#8a8580', 0.3) : misturar(cor, '#000000', 0.15)} arco={arco} angulo={angulo} uid={uid} tamanho={tamanho} />
      )}
      {maquiada && <Pinta14 pinta={v.pinta} g={geoOlhos} sombra={sombra} />}

      {/* Olhos */}
      {[-1, 1].map(lado => (
        <g key={lado}>
          <ellipse className="retrato__olho" cx={cx + lado * esp} cy={olhoY} rx={olho * olhoRx} ry={olho * (f === 'idoso' ? 0.8 : olhoRy)} fill="#f7f2ea" />
          <circle cx={cx + lado * esp} cy={olhoY + 0.2} r={olho * Math.min(0.72, olhoRy * 0.82)} fill={iris} />
          <circle cx={cx + lado * esp} cy={olhoY + 0.2} r={olho * Math.min(0.36, olhoRy * 0.42)} fill="#141110" />
          <circle cx={cx + lado * esp + olho * 0.28} cy={olhoY - olho * 0.3 * olhoRy} r={olho * 0.22} fill="#ffffff" opacity={0.85} />
          {/* A pálpebra: puxada (a linha de cima mais longa e reta), caída (o canto de fora desce). */}
          {formaOlho === 'puxado' && <path d={`M ${cx + lado * esp - olho * 1.3} ${olhoY - olho * 0.45} Q ${cx + lado * esp} ${olhoY - olho * 0.9} ${cx + lado * esp + olho * 1.35} ${olhoY - olho * 0.6}`} fill="none" stroke={misturar(sombra, '#000000', 0.35)} strokeWidth={0.7} strokeLinecap="round" />}
          {formaOlho === 'caido' && <path d={`M ${cx + lado * esp - lado * olho * 0.4} ${olhoY - olho * 0.95} Q ${cx + lado * esp + lado * olho * 0.6} ${olhoY - olho * 0.95} ${cx + lado * esp + lado * olho * 1.3} ${olhoY - olho * 0.2}`} fill="none" stroke={misturar(sombra, '#000000', 0.3)} strokeWidth={0.7} strokeLinecap="round" />}
          {fem && adultoOuAdol && (
            <path d={`M ${cx + lado * (esp + olho * 1.05)} ${olhoY - 0.6} l ${lado * 1.6} -1.4`} stroke="#1c1917" strokeWidth={0.9} strokeLinecap="round" />
          )}
        </g>
      ))}

      {/* VIDA 13: o delineado (por cima do olho). */}
      {maquiada && <Delineado tipo={v.delineado} g={geoOlhos} />}
      {maquiada && <Cilios14 cilios={v.cilios} g={geoOlhos} />}

      {/* Cansaço: pálpebra caída e olheira. */}
      {f !== 'bebe' && (x === 'cansado' || x === 'doente' || x === 'abatido') && [-1, 1].map(lado => (
        <g key={`p${lado}`}>
          <path d={`M ${cx + lado * esp - olho * 1.25} ${olhoY - olho * 0.2} Q ${cx + lado * esp} ${olhoY - olho * (x === 'abatido' ? 1.05 : 1.3)} ${cx + lado * esp + olho * 1.25} ${olhoY - olho * 0.2} L ${cx + lado * esp + olho * 1.25} ${olhoY - olho * 1.3} L ${cx + lado * esp - olho * 1.25} ${olhoY - olho * 1.3} Z`} fill={pele} />
          <path d={`M ${cx + lado * esp - olho * 1.05} ${olhoY + olho * 1.15} q ${olho * 1.05} ${olho * 0.7} ${olho * 2.1} 0`} fill="none" stroke={misturar(sombra, '#4a3a4a', 0.35)} strokeWidth={0.7} opacity={x === 'abatido' ? 0.35 : 0.6} strokeLinecap="round" />
        </g>
      ))}

      {/* Rugas e marcas do tempo */}
      {(f === 'meia' || f === 'idoso') && (
        <g stroke={misturar(sombra, '#000000', 0.2)} strokeWidth={0.6} fill="none" opacity={(f === 'idoso' ? 0.75 : 0.45) * rugas} strokeLinecap="round">
          <path d={`M ${cx - esp - 5.5} ${olhoY + 1.5} q -1.5 1.2 -1.4 2.8`} />
          <path d={`M ${cx + esp + 5.5} ${olhoY + 1.5} q 1.5 1.2 1.4 2.8`} />
          {f === 'idoso' && <path d={`M ${cx - 7} ${topo + hh * 0.2} q 7 -1.6 14 0`} />}
          <path d={`M ${cx - 6.5} ${olhoY + 9} q -1.2 3 0.2 5.5`} />
          <path d={`M ${cx + 6.5} ${olhoY + 9} q 1.2 3 -0.2 5.5`} />
        </g>
      )}

      {/* Nariz */}
      <path d={f === 'bebe' || f === 'crianca'
        ? `M ${cx - 1.6 * (v.nariz === 'largo' ? 1.3 : v.nariz === 'fino' ? 0.8 : 1)} ${olhoY + 6.2} q ${1.6 * (v.nariz === 'largo' ? 1.3 : v.nariz === 'fino' ? 0.8 : 1)} 1.4 ${3.2 * (v.nariz === 'largo' ? 1.3 : v.nariz === 'fino' ? 0.8 : 1)} 0`
        : v.nariz === 'largo' ? `M ${cx - 0.4} ${olhoY + 1.5} L ${cx - 1.4} ${olhoY + 6.6} Q ${cx - 3.4} ${olhoY + 7.6} ${cx - 2.2} ${olhoY + 8.6} Q ${cx} ${olhoY + 9.4} ${cx + 2.2} ${olhoY + 8.6} Q ${cx + 3.4} ${olhoY + 7.6} ${cx + 1.6} ${olhoY + 6.8}`
          : v.nariz === 'fino' ? `M ${cx - 0.3} ${olhoY + 1.5} L ${cx - 1.1} ${olhoY + 7.8} Q ${cx} ${olhoY + 8.6} ${cx + 1.2} ${olhoY + 7.8}`
            : v.nariz === 'arrebitado' ? `M ${cx - 0.4} ${olhoY + 2.5} Q ${cx - 1.8} ${olhoY + 6.4} ${cx - 1.5} ${olhoY + 7.2} Q ${cx} ${olhoY + 7.4} ${cx + 1.7} ${olhoY + 6.6}`
              // Curvo: o dorso com a curva no meio; pequeno: curto, a ponta alta.
              : v.nariz === 'curvo' ? `M ${cx - 0.2} ${olhoY + 1.2} Q ${cx - 2.4} ${olhoY + 4.2} ${cx - 1.6} ${olhoY + 6.4} Q ${cx - 2.6} ${olhoY + 8.6} ${cx - 0.6} ${olhoY + 8.8} Q ${cx + 1.2} ${olhoY + 9} ${cx + 2} ${olhoY + 7.8}`
                : v.nariz === 'pequeno' ? `M ${cx - 0.3} ${olhoY + 3.2} L ${cx - 1.1} ${olhoY + 6.6} Q ${cx} ${olhoY + 7.2} ${cx + 1.1} ${olhoY + 6.6}`
              : `M ${cx - 0.4} ${olhoY + 1.5} L ${cx - 1.6} ${olhoY + 7.6} Q ${cx} ${olhoY + 8.8} ${cx + 1.8} ${olhoY + 7.6}`}
        fill="none" stroke={misturar(sombra, '#000000', 0.22)} strokeWidth={1.15} strokeLinecap="round" strokeLinejoin="round" />

      {/* Boca */}
      {f === 'bebe'
        ? <ellipse cx={cx} cy={olhoY + 11} rx={2.4} ry={1.4} fill="#c7707a" />
        : (() => {
            const traco = (fem && adultoOuAdol ? (curva > 1 ? 0.8 : 1.2) : 1.3) * (v.boca === 'fina' ? 0.75 : v.boca === 'cheia' ? 1.15 : 1);
            return (
              <>
                {/* A boca cheia: o lábio de baixo aparece, em qualquer rosto. */}
                {v.boca === 'cheia' && <path d={`M ${cx - larg * lb * 0.8} ${cantos + 0.6} Q ${cx} ${cantos + Math.max(curva, 0.4) + 2.4} ${cx + larg * lb * 0.8} ${cantos + 0.6}`} fill={misturar(sombra, '#a0505a', 0.35)} opacity={0.55} />}
                <path d={`M ${cx - larg * lb} ${cantos} Q ${cx} ${cantos + curva} ${cx + larg * lb} ${cantos}`}
                  fill={fem && adultoOuAdol && curva > 1 ? '#b9606b' : 'none'} stroke={fem && adultoOuAdol ? '#a85460' : misturar(sombra, '#6a2e2e', 0.45)} strokeWidth={traco} strokeLinecap="round" />
              </>
            );
          })()}

      {/* VIDA 13: o batom (os dois lábios, com a curva da expressão). */}
      {maquiada && <Batom cor={v.batom} cx={cx} cantos={cantos} larg={larg * lb} curva={curva} cheia={v.boca === 'cheia'} />}

      {/* O queixo marcado: a sombra do queixo (herdada). */}
      {!bebe && v.queixo === 'marcado' && <path d={`M ${cx - jaw * 0.55} ${queixo - 2.6} Q ${cx} ${queixo - 1.2} ${cx + jaw * 0.55} ${queixo - 2.6}`} fill="none" stroke={misturar(sombra, '#000000', 0.18)} strokeWidth={0.7} opacity={0.6} strokeLinecap="round" />}

      {/* Barba e bigode: de quem tem (a escolha é da pessoa; a barba aparece do fim da adolescência em diante) */}
      {!fem && (f === 'adol' && idade >= 16 || f === 'adulto' || f === 'meia' || f === 'idoso') && v.barba && (
        <Barba tipo={v.barba} bigode={v.bigode !== false} textura={v.textura} rala={idade < 19} pele={pele}
          cor={f === 'idoso' && !tintaBarba ? misturar(corBarba, '#e6e2dc', 0.3) : misturar(corBarba, '#000000', 0.05)}
          g={{ cx, cy, hh, w, jaw, queixo, olhoY, boca: { larg: larg * lb, cantos, curva, cheia: v.boca === 'cheia' } }} />
      )}

      {/* VIDA 12.9: os piercings, cada um no seu furo (depois da barba: o labret fica por cima). */}
      {f !== 'bebe' && f !== 'crianca' && <PiercingsDoRosto ids={v.piercings} g={{ cx, olhoY, esp, w, orelhaFora, orelhaRx, boca: larg * lb, cantos, bigode: temBigode(v, genero, idade) }} />}

      {/* Óculos: os escolhidos; sem escolha, parte dos idosos usa os de leitura */}
      {v.oculos ? <Oculos tipo={v.oculos} modelo={v.modeloOculos} cx={cx} olhoY={olhoY} esp={esp} w={w} uid={uid} /> : f === 'idoso' && h % 2 === 0 && <Oculos tipo="grau" cx={cx} olhoY={olhoY} esp={esp} />}

      {/* Cabelo da frente */}
      {cabelo.frente && <g className="retrato__cabelo retrato__cabelo--frente">{cabelo.frente}</g>}
      {brincoPorCima && brincos}
      {cabelo.frente && mascara?.frente && <Mechas id={`${uid}-mf`} forma={mascara.frente} cor={corMecha} estilo={v.mechasEstilo} cx={cx} cy={cy} w={w} hh={hh} />}

      {/* O que vai na cabeça */}
      {v.chapeu && f !== 'bebe' && <Chapeu tipo={v.chapeu} modelo={v.modeloChapeu} cx={cx} cy={cy} w={w} hh={hh} semente={h} />}
    </svg>
  );
});

/**
 * 12.4.1 — a peça de cima no busto: a gola e o que a distingue (o colarinho e a carcela da camisa, o capuz e o cordão do
 * moletom, a gola polo, o V, a canoa; as listras, o xadrez, o escudo da camisa de time; o casaco aberto com a lapela).
 */
function DetalheDoBusto({ peca, cx, topo, ombro, pescoco, cor, fem }: { peca: Peca; cx: number; topo: number; ombro: number; pescoco: number; cor: string; fem: boolean }) {
  const escuro = misturar(cor, '#000000', 0.28);
  const claro = misturar(cor, '#ffffff', 0.55);
  const c2 = 'cor2' in peca && peca.cor2 ? peca.cor2 : claro;
  const gola = 'gola' in peca ? peca.gola : undefined;
  const estampa = 'estampa' in peca ? peca.estampa : undefined;
  const corpo = `M ${cx - ombro} 101 C ${cx - ombro} ${topo + 10} ${cx - ombro * 0.55} ${topo + 3} ${cx} ${topo + 3} C ${cx + ombro * 0.55} ${topo + 3} ${cx + ombro} ${topo + 10} ${cx + ombro} 101 Z`;
  const id = `b${Math.round(cx * 7 + topo * 13 + ombro)}${peca.parte}${'forma' in peca ? peca.forma : ''}`;
  return (
    <g className="retrato__peca" data-peca={'forma' in peca ? peca.forma : peca.parte}>
      {(estampa === 'listras' || estampa === 'xadrez') && (
        <>
          <clipPath id={id}><path d={corpo} /></clipPath>
          <g clipPath={`url(#${id})`} stroke={c2} strokeWidth={estampa === 'listras' ? 1.6 : 1.1} opacity={estampa === 'listras' ? 0.9 : 0.55}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map(k => <line key={k} x1={cx - ombro} x2={cx + ombro} y1={topo + 8 + k * 3.6} y2={topo + 8 + k * 3.6} />)}
            {estampa === 'xadrez' && [-3, -2, -1, 0, 1, 2, 3].map(k => <line key={`v${k}`} x1={cx + k * 7} x2={cx + k * 7} y1={topo} y2={101} />)}
          </g>
        </>
      )}
      {estampa === 'time' && <><path d={`M ${cx - ombro * 0.75} ${topo + 9} L ${cx - ombro * 0.75} 101`} stroke={c2} strokeWidth={2.6} opacity={0.85} /><circle cx={cx + ombro * 0.35} cy={topo + 15} r={2.4} fill={c2} stroke={escuro} strokeWidth={0.4} /></>}
      {estampa === 'banda' && <path d={`M ${cx - 6} ${topo + 14} l 4 -3 l 2 4 l 4 -5 l 2 6 l -6 4 Z`} fill={c2} opacity={0.9} />}
      {estampa === 'logo' && <rect x={cx - 4} y={topo + 13} width={8} height={2.6} rx={0.6} fill={c2} />}
      {(estampa === 'wax' || estampa === 'floral' || estampa === 'chita') && [[-10, 14], [6, 12], [-3, 20], [12, 21], [-14, 24]].map(([dx, dy], k) => <circle key={k} cx={cx + dx} cy={topo + dy} r={estampa === 'chita' ? 2.4 : 1.5} fill={c2} opacity={0.85} />)}
      {peca.parte === 'casaco' ? (
        <>
          {/* O casaco aberto: a camisa clara no meio e a lapela. */}
          <path d={`M ${cx - pescoco * 0.8} ${topo + 3} L ${cx} ${topo + 18} L ${cx + pescoco * 0.8} ${topo + 3} L ${cx + 4} 101 L ${cx - 4} 101 Z`} fill={'cor2' in peca && peca.cor2 ? peca.cor2 : '#efeae0'} />
          {peca.lapela && <path d={`M ${cx - pescoco * 0.85} ${topo + 3} L ${cx - 5} ${topo + 17} L ${cx - 2} ${topo + 22} M ${cx + pescoco * 0.85} ${topo + 3} L ${cx + 5} ${topo + 17} L ${cx + 2} ${topo + 22}`} fill="none" stroke={escuro} strokeWidth={1.2} strokeLinejoin="round" />}
          {peca.ziper && <path d={`M ${cx + 4.4} ${topo + 14} L ${cx + 4.4} 101`} stroke={misturar(cor, '#ffffff', 0.4)} strokeWidth={0.6} />}
        </>
      ) : gola === 'colarinho' || gola === 'polo' ? (
        <>
          <path d={`M ${cx - pescoco * 0.95} ${topo + 3} L ${cx - 1.4} ${topo + 10} L ${cx - pescoco * 0.15} ${topo + 3} Z M ${cx + pescoco * 0.95} ${topo + 3} L ${cx + 1.4} ${topo + 10} L ${cx + pescoco * 0.15} ${topo + 3} Z`} fill={misturar(cor, '#ffffff', 0.12)} stroke={escuro} strokeWidth={0.6} strokeLinejoin="round" />
          <path d={`M ${cx} ${topo + 9} L ${cx} ${gola === 'polo' ? topo + 16 : 101}`} stroke={escuro} strokeWidth={0.6} />
          {[0, 1, 2].slice(0, gola === 'polo' ? 2 : 3).map(k => <circle key={k} cx={cx} cy={topo + 12 + k * 5} r={0.55} fill={escuro} />)}
        </>
      ) : gola === 'capuz' ? (
        <>
          <path d={`M ${cx - pescoco * 1.15} ${topo + 4} Q ${cx} ${topo + 13} ${cx + pescoco * 1.15} ${topo + 4}`} fill="none" stroke={escuro} strokeWidth={2.2} strokeLinecap="round" />
          <path d={`M ${cx - 2.2} ${topo + 8} l 0 7 M ${cx + 2.2} ${topo + 8} l 0 7`} stroke={claro} strokeWidth={0.6} strokeLinecap="round" />
        </>
      ) : gola === 'v' ? (
        <path d={`M ${cx - pescoco * 0.75} ${topo + 3.5} L ${cx} ${topo + (fem ? 13 : 11)} L ${cx + pescoco * 0.75} ${topo + 3.5}`} fill="none" stroke={escuro} strokeWidth={1.3} strokeLinejoin="round" />
      ) : gola === 'alta' ? (
        <>
          <path d={`M ${cx - pescoco * 0.7} ${topo - 1} L ${cx - pescoco * 0.7} ${topo + 5} L ${cx + pescoco * 0.7} ${topo + 5} L ${cx + pescoco * 0.7} ${topo - 1} Z`} fill={cor} stroke={escuro} strokeWidth={0.6} />
          <path d={`M ${cx} ${topo + 4} L ${cx} 101`} stroke={claro} strokeWidth={0.6} />
          {peca.parte === 'cima' && peca.cor2 && <path d={`M ${cx - ombro * 0.62} ${topo + 12} L ${cx - ombro * 0.62} 101 M ${cx + ombro * 0.62} ${topo + 12} L ${cx + ombro * 0.62} 101`} stroke={peca.cor2} strokeWidth={1.6} opacity={0.85} />}
        </>
      ) : gola === 'canoa' ? (
        <path d={`M ${cx - pescoco * 1.1} ${topo + 4.5} Q ${cx} ${topo + 8} ${cx + pescoco * 1.1} ${topo + 4.5}`} fill="none" stroke={escuro} strokeWidth={1.2} strokeLinecap="round" />
      ) : peca.parte === 'cima' && peca.forma === 'regata' || peca.parte === 'inteira' && peca.manga === 'sem' ? null : (
        <path d={`M ${cx - pescoco * 0.9} ${topo + 4} Q ${cx} ${topo + (fem ? 12 : 10)} ${cx + pescoco * 0.9} ${topo + 4}`} fill="none" stroke={escuro} strokeWidth={1.3} />
      )}
    </g>
  );
}

/**
 * Os óculos. HOTFIX 11.5.1: cada modelo comprado tem a sua forma (antes, todo óculos escuro era o mesmo retângulo):
 *   Juliet       a lente que abraça o rosto, de canto externo em ponta, armação de metal em X, lente espelhada
 *                iridescente (laranja → azul) e a ponte dupla;
 *   aviador      a gota, armação fina dourada, ponte dupla, a lente degradê;
 *   grife        grande, de acetato grosso, cantos levantados (gatinho), o detalhe dourado na dobradiça;
 *   escuro       o clássico de acetato: trapézio, a parte de cima mais grossa;
 *   grau         metal fino retangular; o de acetato, grosso e tartaruga; o redondo, de aro redondo.
 */
function Oculos({ tipo, modelo, cx, olhoY, esp, w = 30, uid = 'r' }: { tipo: 'grau' | 'redondo' | 'sol'; modelo?: string; cx: number; olhoY: number; esp: number; w?: number; uid?: string }) {
  const m = modelo ?? (tipo === 'sol' ? 'oculos_sol' : tipo === 'redondo' ? 'oculos_redondo' : 'oculos_grau');
  const lados = [-1, 1] as const;
  if (m === 'oculos_juliet') {
    const gid = `${uid}-juliet`;
    return (
      <g data-oculos="juliet">
        <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f08a2c" /><stop offset="0.45" stopColor="#e9c24a" /><stop offset="1" stopColor="#3a6fd1" /></linearGradient></defs>
        {lados.map(s => { const x = cx + s * esp; const o = s * 5.6, i = -s * 4.2; return (
          <g key={s}>
            <path d={`M ${x + i} ${olhoY - 3.4} L ${x + o} ${olhoY - 4.6} Q ${x + o + s * 1.2} ${olhoY - 1} ${x + o - s * 0.6} ${olhoY + 3.6} Q ${x} ${olhoY + 4.8} ${x + i} ${olhoY + 2.6} Z`} fill={`url(#${gid})`} stroke="#7d868f" strokeWidth={1.1} strokeLinejoin="round" />
            <path d={`M ${x + i + s * 1} ${olhoY - 2.4} L ${x + o - s * 1.2} ${olhoY + 2.4} M ${x + o - s * 1.2} ${olhoY - 3.4} L ${x + i + s * 1.6} ${olhoY + 2}`} stroke="#aab2ba" strokeWidth={0.55} opacity={0.75} />
            <path d={`M ${x + o} ${olhoY - 4.4} Q ${cx + s * (w / 2 + 1.5)} ${olhoY - 3.8} ${cx + s * (w / 2 + 2)} ${olhoY - 1.6}`} fill="none" stroke="#7d868f" strokeWidth={1.4} />
          </g>); })}
        <path d={`M ${cx - esp + 4.2} ${olhoY - 2.6} L ${cx + esp - 4.2} ${olhoY - 2.6} M ${cx - esp + 4.4} ${olhoY - 0.4} Q ${cx} ${olhoY - 1.6} ${cx + esp - 4.4} ${olhoY - 0.4}`} fill="none" stroke="#7d868f" strokeWidth={0.9} />
      </g>
    );
  }
  // VIDA 17: os óculos novos — gatinho, quadrado grosso, esportivo envolvente, redondo de metal.
  if (m === 'oculos_gatinho') return (
    <g data-oculos="gatinho">
      {lados.map(s => { const x = cx + s * esp; return <path key={s} d={`M ${x - s * 4.4} ${olhoY - 2} Q ${x} ${olhoY - 3.6} ${x + s * 5.8} ${olhoY - 5.2} Q ${x + s * 5.4} ${olhoY + 3} ${x + s * 0.6} ${olhoY + 3.6} Q ${x - s * 4.2} ${olhoY + 3} ${x - s * 4.4} ${olhoY - 2} Z`} fill="#3a2418" fillOpacity={0.82} stroke="#6b3f22" strokeWidth={1.3} />; })}
      {lados.map(s => <circle key={`p${s}`} cx={cx + s * esp + s * 2.4} cy={olhoY - 1.4} r={0.7} fill="#c98a4a" opacity={0.7} />)}
      <path d={`M ${cx - esp + 4.4} ${olhoY - 2} Q ${cx} ${olhoY - 3} ${cx + esp - 4.4} ${olhoY - 2}`} fill="none" stroke="#6b3f22" strokeWidth={1.2} />
    </g>
  );
  if (m === 'oculos_quadrado') return (
    <g data-oculos="quadrado" fill="none" stroke="#141416" strokeWidth={1.7}>
      {lados.map(s => { const x = cx + s * esp; return <rect key={s} x={x - 4.6} y={olhoY - 3.6} width={9.2} height={7} rx={1.2} fill="#cfe2ee" fillOpacity={0.18} />; })}
      <path d={`M ${cx - esp + 4.6} ${olhoY - 1.4} L ${cx + esp - 4.6} ${olhoY - 1.4}`} />
      {lados.map(s => <path key={`h${s}`} d={`M ${cx + s * (esp + 4.6)} ${olhoY - 2.4} L ${cx + s * (w / 2 + 2)} ${olhoY - 2}`} />)}
    </g>
  );
  if (m === 'oculos_esportivo') {
    const gid = `${uid}-esportivo`;
    return (
      <g data-oculos="esportivo">
        <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1d4fa3" /><stop offset="0.5" stopColor="#7cc4e4" /><stop offset="1" stopColor="#c8102e" /></linearGradient></defs>
        <path d={`M ${cx - esp - 6} ${olhoY - 3} Q ${cx} ${olhoY - 5.4} ${cx + esp + 6} ${olhoY - 3} Q ${cx + esp + 5.4} ${olhoY + 3.4} ${cx + esp} ${olhoY + 3.6} Q ${cx + 2} ${olhoY + 3.4} ${cx} ${olhoY + 1.2} Q ${cx - 2} ${olhoY + 3.4} ${cx - esp} ${olhoY + 3.6} Q ${cx - esp - 5.4} ${olhoY + 3.4} ${cx - esp - 6} ${olhoY - 3} Z`} fill={`url(#${gid})`} fillOpacity={0.88} stroke="#1b1b1d" strokeWidth={0.9} />
        {lados.map(s => <path key={s} d={`M ${cx + s * (esp + 6)} ${olhoY - 3} L ${cx + s * (w / 2 + 2)} ${olhoY - 2.2}`} stroke="#1b1b1d" strokeWidth={1.6} />)}
      </g>
    );
  }
  if (m === 'oculos_redondo_metal') return (
    <g data-oculos="redondo_metal" fill="none" stroke="#c9a14a" strokeWidth={0.75}>
      {lados.map(s => <circle key={s} cx={cx + s * esp} cy={olhoY} r={3.9} fill="#fff6e0" fillOpacity={0.12} />)}
      <path d={`M ${cx - esp + 3.9} ${olhoY - 0.6} Q ${cx} ${olhoY - 2.2} ${cx + esp - 3.9} ${olhoY - 0.6} M ${cx - esp + 3.6} ${olhoY - 2} L ${cx + esp - 3.6} ${olhoY - 2}`} />
      {lados.map(s => <path key={`h${s}`} d={`M ${cx + s * (esp + 3.9)} ${olhoY - 0.4} L ${cx + s * (w / 2 + 2)} ${olhoY - 1.4}`} />)}
    </g>
  );
  if (m === 'oculos_aviador') {
    const gid = `${uid}-aviador`;
    return (
      <g data-oculos="aviador">
        <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b2a28" stopOpacity="0.95" /><stop offset="1" stopColor="#6f6a5e" stopOpacity="0.7" /></linearGradient></defs>
        {lados.map(s => { const x = cx + s * esp; return <path key={s} d={`M ${x - s * 4} ${olhoY - 3.2} L ${x + s * 4.6} ${olhoY - 3.2} Q ${x + s * 5.2} ${olhoY + 2.4} ${x + s * 1.6} ${olhoY + 4.6} Q ${x - s * 3.6} ${olhoY + 4.4} ${x - s * 4.2} ${olhoY} Z`} fill={`url(#${gid})`} stroke="#c9a14a" strokeWidth={0.7} />; })}
        <path d={`M ${cx - esp + 4} ${olhoY - 3.2} L ${cx + esp - 4} ${olhoY - 3.2} M ${cx - esp + 4.1} ${olhoY - 1} Q ${cx} ${olhoY - 2} ${cx + esp - 4.1} ${olhoY - 1}`} fill="none" stroke="#c9a14a" strokeWidth={0.7} />
      </g>
    );
  }
  if (m === 'oculos_grife') return (
    <g data-oculos="grife" fill="#141416" fillOpacity={0.88} stroke="#0c0c0d" strokeWidth={2}>
      {lados.map(s => { const x = cx + s * esp; return <path key={s} d={`M ${x - s * 5} ${olhoY - 3.6} L ${x + s * 5.6} ${olhoY - 5.4} Q ${x + s * 6.2} ${olhoY + 3.6} ${x + s * 2} ${olhoY + 4.8} L ${x - s * 3.6} ${olhoY + 4.6} Q ${x - s * 5.4} ${olhoY + 1} ${x - s * 5} ${olhoY - 3.6} Z`} />; })}
      <path d={`M ${cx - esp + 5} ${olhoY - 2.2} Q ${cx} ${olhoY - 3.4} ${cx + esp - 5} ${olhoY - 2.2}`} fill="none" />
      {lados.map(s => <rect key={`d${s}`} x={cx + s * (esp + 5.6) - 0.9} y={olhoY - 5.2} width={1.8} height={1.6} fill="#d8b45a" stroke="none" />)}
    </g>
  );
  // 12.7: titânio e ouro — armação finíssima dourada, lente degradê (do escuro em cima ao claro embaixo), ponte dupla.
  if (m === 'oculos_ouro') {
    const gid = `${uid}-ouro`;
    return (
      <g data-oculos="ouro">
        <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2a1e" stopOpacity="0.9" /><stop offset="1" stopColor="#c9a46a" stopOpacity="0.35" /></linearGradient></defs>
        {lados.map(s => <path key={s} d={`M ${cx + s * esp - 4.8} ${olhoY - 3} Q ${cx + s * esp} ${olhoY - 4.2} ${cx + s * esp + 4.8} ${olhoY - 3} Q ${cx + s * esp + 5} ${olhoY + 3.4} ${cx + s * esp} ${olhoY + 4} Q ${cx + s * esp - 5} ${olhoY + 3.4} ${cx + s * esp - 4.8} ${olhoY - 3} Z`} fill={`url(#${gid})`} stroke="#d8b45a" strokeWidth={0.6} />)}
        <path d={`M ${cx - esp + 4.6} ${olhoY - 2.6} L ${cx + esp - 4.6} ${olhoY - 2.6} M ${cx - esp + 4.8} ${olhoY - 0.8} Q ${cx} ${olhoY - 2} ${cx + esp - 4.8} ${olhoY - 0.8}`} fill="none" stroke="#d8b45a" strokeWidth={0.6} />
        {lados.map(s => <circle key={`p${s}`} cx={cx + s * (esp + 4.8)} cy={olhoY - 3} r={0.7} fill="#f2dc8a" />)}
      </g>
    );
  }
  if (m === 'oculos_redondo') return (
    <g data-oculos="redondo" fill="none" stroke="#2a2522" strokeWidth={1.1} opacity={0.95}>
      <circle cx={cx - esp} cy={olhoY} r={4.4} /><circle cx={cx + esp} cy={olhoY} r={4.4} />
      <path d={`M ${cx - esp + 4.4} ${olhoY - 0.6} Q ${cx} ${olhoY - 2} ${cx + esp - 4.4} ${olhoY - 0.6}`} />
    </g>
  );
  if (m === 'oculos_grau_acetato') return (
    <g data-oculos="acetato" fill="none" stroke="#5a3a22" strokeWidth={1.7} opacity={0.97}>
      {lados.map(s => <rect key={s} x={cx + s * esp - 4.6} y={olhoY - 3.4} width={9.2} height={6.6} rx={1.6} />)}
      <path d={`M ${cx - esp + 4.6} ${olhoY - 1} Q ${cx} ${olhoY - 2.2} ${cx + esp - 4.6} ${olhoY - 1}`} />
      {lados.map(s => <path key={`t${s}`} d={`M ${cx + s * (esp + 3.8)} ${olhoY - 2.6} l ${s * 1.2} 0`} stroke="#8a5f3a" strokeWidth={0.8} />)}
    </g>
  );
  if (m === 'oculos_sol') return (
    <g data-oculos="sol" fill="#1e2227" fillOpacity={0.85} stroke="#151719" strokeWidth={1.1}>
      {lados.map(s => { const x = cx + s * esp; return <path key={s} d={`M ${x - 4.8} ${olhoY - 3.6} L ${x + 4.8} ${olhoY - 3.6} L ${x + 4} ${olhoY + 3.2} Q ${x} ${olhoY + 4.2} ${x - 4} ${olhoY + 3.2} Z`} />; })}
      {lados.map(s => <path key={`t${s}`} d={`M ${cx + s * esp - 4.8} ${olhoY - 3.2} L ${cx + s * esp + 4.8} ${olhoY - 3.2}`} strokeWidth={2.1} />)}
      <path d={`M ${cx - esp + 4.6} ${olhoY - 1.4} Q ${cx} ${olhoY - 2.4} ${cx + esp - 4.6} ${olhoY - 1.4}`} fill="none" />
    </g>
  );
  // O de grau de metal fino (e o padrão dos saves antigos).
  return (
    <g data-oculos="grau" fill="none" stroke="#2a2522" strokeWidth={0.9} opacity={0.95}>
      <rect x={cx - esp - 4.5} y={olhoY - 3.5} width={9} height={6.6} rx={2} /><rect x={cx + esp - 4.5} y={olhoY - 3.5} width={9} height={6.6} rx={2} />
      <path d={`M ${cx - esp + 4.4} ${olhoY - 0.6} Q ${cx} ${olhoY - 2} ${cx + esp - 4.4} ${olhoY - 0.6}`} />
    </g>
  );
}

function Chapeu({ tipo, modelo, cx, cy, w, hh, semente }: { tipo: 'bone' | 'chapeu' | 'gorro' | 'lenco'; modelo?: string; cx: number; cy: number; w: number; hh: number; semente: number }) {
  const topo = cy - hh / 2;
  // HOTFIX 11.5.1: os modelos que o tipo genérico apagava — o boné de aba reta (coroa alta, aba plana de frente), o
  // chapéu de palha (aba larga, a trama), o chapéu de couro do vaqueiro (a aba virada para cima na frente, os
  // pespontos, a estrela), o turbante (alto, em voltas, de estampa forte).
  if (modelo === 'bone_aba_reta') {
    const c = ['#1b1b1d', '#c8102e', '#1d4fa3', '#f2f0ea'][semente % 4], e = misturar(c, '#000000', 0.3);
    return (
      <g data-chapeu="aba_reta">
        <path d={`M ${cx - w / 2 - 1.5} ${topo + hh * 0.22} L ${cx - w / 2} ${topo - 5} Q ${cx} ${topo - 9} ${cx + w / 2} ${topo - 5} L ${cx + w / 2 + 1.5} ${topo + hh * 0.22} Z`} fill={c} stroke={e} strokeWidth={0.6} />
        <path d={`M ${cx - w / 2 - 3} ${topo + hh * 0.2} L ${cx + w / 2 + 3} ${topo + hh * 0.2} L ${cx + w / 2 + 2} ${topo + hh * 0.27} L ${cx - w / 2 - 2} ${topo + hh * 0.27} Z`} fill={e} />
        <rect x={cx - 4} y={topo - 3} width={8} height={4.4} rx={0.8} fill={misturar(c, '#ffffff', c === '#f2f0ea' ? 0 : 0.75)} stroke={e} strokeWidth={0.4} />
        <circle cx={cx + w / 2 - 6} cy={topo + hh * 0.235} r={1.3} fill="#d8b45a" />
      </g>
    );
  }
  // VIDA 17: os bonés e chapéus novos — cada um com a sua forma (a copa, a aba, o material), não só outra cor.
  if (modelo === 'bone_trucker') {
    const c = ['#c8102e', '#1d4fa3', '#1b1b1d', '#2f6a4a'][semente % 4], e = misturar(c, '#000000', 0.3);
    return (
      <g data-chapeu="trucker">
        <path d={`M ${cx - w / 2 - 1.5} ${topo + hh * 0.21} C ${cx - w / 2 - 1} ${topo - 7} ${cx + w / 2 + 1} ${topo - 7} ${cx + w / 2 + 1.5} ${topo + hh * 0.21} Z`} fill="#f2efe8" stroke={e} strokeWidth={0.5} />
        {[-2, -1, 0, 1, 2].map(k => <path key={k} d={`M ${cx + k * 4.4} ${topo - 5} L ${cx + k * 5.4} ${topo + hh * 0.2}`} stroke={c} strokeWidth={0.45} opacity={0.6} />)}
        <path d={`M ${cx - w / 2 + 3} ${topo + hh * 0.2} C ${cx - w / 2 + 3} ${topo - 6.4} ${cx + w / 2 - 3} ${topo - 6.4} ${cx + w / 2 - 3} ${topo + hh * 0.2} Z`} fill={c} />
        <path d={`M ${cx - w / 2 - 1} ${topo + hh * 0.2} Q ${cx - w * 0.2} ${topo + hh * 0.27} ${cx - w / 2 - 12} ${topo + hh * 0.29} Q ${cx - w / 2 - 6} ${topo + hh * 0.16} ${cx - w / 2 - 1} ${topo + hh * 0.2} Z`} fill={e} />
        <rect x={cx - 4.4} y={topo - 2.6} width={8.8} height={3.6} rx={1.6} fill="#f2efe8" />
      </g>
    );
  }
  if (modelo === 'bone_dad') {
    const c = ['#c7b59a', '#5d6b4f', '#7b2d3a', '#2d3e5c'][semente % 4], e = misturar(c, '#000000', 0.26);
    return (
      <g data-chapeu="dad">
        <path d={`M ${cx - w / 2 - 0.8} ${topo + hh * 0.21} C ${cx - w / 2} ${topo - 2.6} ${cx + w / 2} ${topo - 2.6} ${cx + w / 2 + 0.8} ${topo + hh * 0.21} Z`} fill={c} stroke={e} strokeWidth={0.45} />
        <path d={`M ${cx} ${topo - 1} L ${cx} ${topo + hh * 0.2}`} stroke={e} strokeWidth={0.4} opacity={0.7} />
        <path d={`M ${cx - w / 2 - 0.8} ${topo + hh * 0.21} Q ${cx - w * 0.15} ${topo + hh * 0.28} ${cx - w / 2 - 10} ${topo + hh * 0.3} Q ${cx - w / 2 - 5} ${topo + hh * 0.18} ${cx - w / 2 - 0.8} ${topo + hh * 0.21} Z`} fill={misturar(c, '#000000', 0.12)} stroke={e} strokeWidth={0.4} />
        <path d={`M ${cx - 2} ${topo + 2.6} q 2 -1.4 4 0`} stroke={misturar(c, '#ffffff', 0.6)} strokeWidth={0.8} fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (modelo === 'bone_grife') {
    const c = '#1b1b1d', e = '#000000';
    return (
      <g data-chapeu="grife">
        <path d={`M ${cx - w / 2 - 1} ${topo + hh * 0.2} C ${cx - w / 2} ${topo - 5.4} ${cx + w / 2} ${topo - 5.4} ${cx + w / 2 + 1} ${topo + hh * 0.2} Z`} fill={c} stroke={e} strokeWidth={0.4} />
        <path d={`M ${cx - w / 2 - 1} ${topo + hh * 0.2} Q ${cx - w * 0.2} ${topo + hh * 0.26} ${cx - w / 2 - 12} ${topo + hh * 0.28} Q ${cx - w / 2 - 6} ${topo + hh * 0.16} ${cx - w / 2 - 1} ${topo + hh * 0.2} Z`} fill="#2b2b2e" />
        <path d={`M ${cx - 3} ${topo + 1.6} l 1.5 -4 l 1.5 2.6 l 1.5 -2.6 l 1.5 4`} fill="none" stroke="#d8b45a" strokeWidth={0.8} strokeLinejoin="round" />
        <circle cx={cx} cy={topo - 3.4} r={1} fill="#d8b45a" />
      </g>
    );
  }
  if (modelo === 'viseira') {
    const c = ['#f2efe8', '#1d4fa3', '#c8102e'][semente % 3], e = misturar(c, '#000000', 0.3);
    return (
      <g data-chapeu="viseira">
        <path d={`M ${cx - w / 2 - 1} ${topo + hh * 0.12} Q ${cx} ${topo + hh * 0.04} ${cx + w / 2 + 1} ${topo + hh * 0.12} L ${cx + w / 2 + 1} ${topo + hh * 0.2} Q ${cx} ${topo + hh * 0.12} ${cx - w / 2 - 1} ${topo + hh * 0.2} Z`} fill={c} stroke={e} strokeWidth={0.5} />
        <path d={`M ${cx - w / 2 - 1} ${topo + hh * 0.2} Q ${cx - w * 0.2} ${topo + hh * 0.27} ${cx - w / 2 - 11} ${topo + hh * 0.29} Q ${cx - w / 2 - 6} ${topo + hh * 0.16} ${cx - w / 2 - 1} ${topo + hh * 0.2} Z`} fill={e} />
      </g>
    );
  }
  if (modelo === 'bucket') {
    const c = ['#1b1b1d', '#c9b48a', '#2f6a4a', '#e8e2d4'][semente % 4], e = misturar(c, '#000000', 0.28);
    return (
      <g data-chapeu="bucket">
        <path d={`M ${cx - w / 2 - 6} ${topo + hh * 0.26} Q ${cx} ${topo + hh * 0.34} ${cx + w / 2 + 6} ${topo + hh * 0.26} L ${cx + w / 2 + 1} ${topo + hh * 0.12} L ${cx - w / 2 - 1} ${topo + hh * 0.12} Z`} fill={misturar(c, '#000000', 0.1)} stroke={e} strokeWidth={0.5} />
        <path d={`M ${cx - w / 2 - 1} ${topo + hh * 0.14} C ${cx - w / 2 + 1} ${topo - 7} ${cx + w / 2 - 1} ${topo - 7} ${cx + w / 2 + 1} ${topo + hh * 0.14} Z`} fill={c} stroke={e} strokeWidth={0.5} />
        <path d={`M ${cx - w / 2 - 3} ${topo + hh * 0.22} Q ${cx} ${topo + hh * 0.29} ${cx + w / 2 + 3} ${topo + hh * 0.22}`} fill="none" stroke={misturar(c, '#ffffff', 0.4)} strokeWidth={0.4} strokeDasharray="1 0.8" />
      </g>
    );
  }
  if (modelo === 'fedora') {
    const c = ['#3b3a40', '#5a4636', '#2e3b4e'][semente % 3], e = misturar(c, '#000000', 0.35);
    return (
      <g data-chapeu="fedora">
        <path d={`M ${cx - w / 2 - 8} ${topo + hh * 0.17} Q ${cx} ${topo + hh * 0.24} ${cx + w / 2 + 8} ${topo + hh * 0.13} Q ${cx} ${topo + hh * 0.1} ${cx - w / 2 - 8} ${topo + hh * 0.17} Z`} fill={e} />
        <path d={`M ${cx - w / 2 + 3} ${topo + hh * 0.15} C ${cx - w / 2 + 2} ${topo - 8} ${cx - 3} ${topo - 10} ${cx} ${topo - 7} C ${cx + 3} ${topo - 10} ${cx + w / 2 - 2} ${topo - 8} ${cx + w / 2 - 3} ${topo + hh * 0.15} Z`} fill={c} stroke={e} strokeWidth={0.5} />
        <path d={`M ${cx - w / 2 + 3.2} ${topo + hh * 0.08} L ${cx + w / 2 - 3.2} ${topo + hh * 0.08}`} stroke="#1b1b1d" strokeWidth={1.8} />
        <path d={`M ${cx - 2} ${topo - 6.4} Q ${cx} ${topo - 2.8} ${cx + 2} ${topo - 6.4}`} fill="none" stroke={e} strokeWidth={0.6} />
      </g>
    );
  }
  if (modelo === 'boina') {
    const c = ['#7b2d3a', '#1b1b1d', '#5d6b4f', '#2d3e5c'][semente % 4], e = misturar(c, '#000000', 0.3);
    return (
      <g data-chapeu="boina">
        <path d={`M ${cx - w / 2 - 2} ${topo + hh * 0.16} C ${cx - w / 2 - 4} ${topo - 6} ${cx + w / 2 + 8} ${topo - 9} ${cx + w / 2 + 6} ${topo + hh * 0.06} Q ${cx + w / 2 + 2} ${topo + hh * 0.18} ${cx} ${topo + hh * 0.2} Q ${cx - w / 2} ${topo + hh * 0.2} ${cx - w / 2 - 2} ${topo + hh * 0.16} Z`} fill={c} stroke={e} strokeWidth={0.5} />
        <path d={`M ${cx - w / 2 - 1.5} ${topo + hh * 0.17} Q ${cx} ${topo + hh * 0.23} ${cx + w / 2 + 3} ${topo + hh * 0.14}`} fill="none" stroke={e} strokeWidth={1.1} />
        <path d={`M ${cx + 3} ${topo - 5.6} l 0.4 -1.8`} stroke={e} strokeWidth={1} strokeLinecap="round" />
      </g>
    );
  }
  if (modelo === 'gorro_pompom') {
    const c = ['#c84b31', '#2f4f7a', '#e8e2d4', '#5d6b3a'][semente % 4], e = misturar(c, '#000000', 0.25);
    return (
      <g data-chapeu="pompom">
        <path d={`M ${cx - w / 2 - 1.5} ${topo + hh * 0.22} C ${cx - w / 2 - 1} ${topo - 9} ${cx + w / 2 + 1} ${topo - 9} ${cx + w / 2 + 1.5} ${topo + hh * 0.22} Z`} fill={c} />
        {[-3, -2, -1, 0, 1, 2, 3].map(k => <path key={k} d={`M ${cx + k * 4.2} ${topo - 4.6} L ${cx + k * 4.8} ${topo + hh * 0.15}`} stroke={e} strokeWidth={0.4} opacity={0.5} />)}
        <rect x={cx - w / 2 - 2} y={topo + hh * 0.12} width={w + 4} height={5.4} rx={2.2} fill={e} />
        {[-2, -1, 0, 1, 2].map(k => <path key={`r${k}`} d={`M ${cx + k * 6} ${topo + hh * 0.12 + 0.6} l 0 4.2`} stroke={misturar(c, '#000000', 0.42)} strokeWidth={0.5} />)}
        <circle cx={cx} cy={topo - 9.4} r={3.6} fill={misturar(c, '#ffffff', 0.35)} stroke={e} strokeWidth={0.4} />
      </g>
    );
  }
  if (modelo === 'touca_cetim') {
    const c = ['#1b1b1d', '#5a2a6b', '#7b1e2b', '#c9a14a'][semente % 4], e = misturar(c, '#ffffff', 0.25);
    return (
      <g data-chapeu="durag">
        <path d={`M ${cx - w / 2 - 0.8} ${topo + hh * 0.24} C ${cx - w / 2 - 1} ${topo - 5} ${cx + w / 2 + 1} ${topo - 5} ${cx + w / 2 + 0.8} ${topo + hh * 0.24} Q ${cx} ${topo + hh * 0.17} ${cx - w / 2 - 0.8} ${topo + hh * 0.24} Z`} fill={c} />
        <path d={`M ${cx - w / 2 + 2} ${topo + 2} Q ${cx} ${topo - 4} ${cx + w / 2 - 2} ${topo + 2}`} fill="none" stroke={e} strokeWidth={0.7} opacity={0.6} />
        <path d={`M ${cx} ${topo - 3.6} L ${cx} ${topo + hh * 0.18}`} stroke={misturar(c, '#000000', 0.3)} strokeWidth={0.5} />
        {[-1, 1].map(s => <path key={s} d={`M ${cx + s * (w / 2 + 0.4)} ${topo + hh * 0.22} q ${s * 3} 6 ${s * 1.4} 14`} fill="none" stroke={c} strokeWidth={2.2} strokeLinecap="round" />)}
      </g>
    );
  }
  if (modelo === 'chapeu_floppy') {
    const c = '#e6d3a8', e = '#b89a64';
    return (
      <g data-chapeu="floppy">
        <path d={`M ${cx - w / 2 - 18} ${topo + hh * 0.2} Q ${cx - w / 2 - 10} ${topo + hh * 0.08} ${cx} ${topo + hh * 0.1} Q ${cx + w / 2 + 10} ${topo + hh * 0.08} ${cx + w / 2 + 18} ${topo + hh * 0.2} Q ${cx + w / 2 + 6} ${topo + hh * 0.28} ${cx} ${topo + hh * 0.24} Q ${cx - w / 2 - 6} ${topo + hh * 0.28} ${cx - w / 2 - 18} ${topo + hh * 0.2} Z`} fill={c} stroke={e} strokeWidth={0.6} />
        <path d={`M ${cx - w / 2 + 3} ${topo + hh * 0.14} C ${cx - w / 2 + 2} ${topo - 8} ${cx + w / 2 - 2} ${topo - 8} ${cx + w / 2 - 3} ${topo + hh * 0.14} Z`} fill={c} stroke={e} strokeWidth={0.6} />
        <path d={`M ${cx - w / 2 + 3.2} ${topo + hh * 0.07} L ${cx + w / 2 - 3.2} ${topo + hh * 0.07}`} stroke="#1b1b1d" strokeWidth={1.6} />
      </g>
    );
  }
  if (modelo === 'chapeu_palha') {
    const c = '#d9bd7a', e = '#a98a47';
    return (
      <g data-chapeu="palha">
        <ellipse cx={cx} cy={topo + hh * 0.14} rx={w / 2 + 15} ry={4} fill={c} stroke={e} strokeWidth={0.6} />
        <path d={`M ${cx - w / 2 + 2} ${topo + hh * 0.14} C ${cx - w / 2 + 2} ${topo - 10} ${cx + w / 2 - 2} ${topo - 10} ${cx + w / 2 - 2} ${topo + hh * 0.14} Z`} fill={c} stroke={e} strokeWidth={0.6} />
        {[-6, -2, 2, 6].map(k => <path key={k} d={`M ${cx + k * 2.4} ${topo - 5} L ${cx + k * 2.6} ${topo + hh * 0.12}`} stroke={e} strokeWidth={0.5} opacity={0.7} />)}
        {[-1, 1].map(s => <path key={s} d={`M ${cx + s * (w / 2 + 4)} ${topo + hh * 0.15} L ${cx + s * (w / 2 + 13)} ${topo + hh * 0.14}`} stroke={e} strokeWidth={0.5} opacity={0.7} />)}
        <path d={`M ${cx - w / 2 + 2.5} ${topo + hh * 0.06} L ${cx + w / 2 - 2.5} ${topo + hh * 0.06}`} stroke="#7b2d3a" strokeWidth={2.2} />
      </g>
    );
  }
  // 12.7: o Panamá superfino — palha clara e lisa (a trama é tão fina que quase não se vê), copa com vinco, fita preta.
  if (modelo === 'chapeu_panama') {
    const c = '#efe3c2', e = '#c9b47e';
    return (
      <g data-chapeu="panama">
        <ellipse cx={cx} cy={topo + hh * 0.14} rx={w / 2 + 10} ry={3.2} fill={c} stroke={e} strokeWidth={0.5} />
        <path d={`M ${cx - w / 2 + 3} ${topo + hh * 0.14} C ${cx - w / 2 + 2} ${topo - 9} ${cx + w / 2 - 2} ${topo - 9} ${cx + w / 2 - 3} ${topo + hh * 0.14} Z`} fill={c} stroke={e} strokeWidth={0.5} />
        <path d={`M ${cx - 5} ${topo - 6} Q ${cx} ${topo - 3} ${cx + 5} ${topo - 6}`} fill="none" stroke={e} strokeWidth={0.6} />
        <path d={`M ${cx - w / 2 + 3} ${topo + hh * 0.07} L ${cx + w / 2 - 3} ${topo + hh * 0.07}`} stroke="#1b1b1d" strokeWidth={2} />
      </g>
    );
  }
  if (modelo === 'chapeu_couro') {
    const c = '#7a4a26', e = '#4a2a14';
    return (
      <g data-chapeu="couro">
        <path d={`M ${cx - w / 2 - 12} ${topo + hh * 0.1} Q ${cx - w / 2 - 6} ${topo + hh * 0.2} ${cx} ${topo + hh * 0.2} Q ${cx + w / 2 + 6} ${topo + hh * 0.2} ${cx + w / 2 + 12} ${topo + hh * 0.1} Q ${cx + w / 2} ${topo - 1} ${cx} ${topo - 3} Q ${cx - w / 2} ${topo - 1} ${cx - w / 2 - 12} ${topo + hh * 0.1} Z`} fill={c} stroke={e} strokeWidth={0.7} />
        <path d={`M ${cx - w / 2 + 3} ${topo + hh * 0.12} C ${cx - w / 2 + 2} ${topo - 11} ${cx + w / 2 - 2} ${topo - 11} ${cx + w / 2 - 3} ${topo + hh * 0.12} Z`} fill={misturar(c, '#ffffff', 0.08)} stroke={e} strokeWidth={0.7} />
        <path d={`M ${cx - w / 2 - 9} ${topo + hh * 0.1} Q ${cx} ${topo + hh * 0.05} ${cx + w / 2 + 9} ${topo + hh * 0.1}`} fill="none" stroke="#e6d3b0" strokeWidth={0.5} strokeDasharray="1 1" />
        <path d={`M ${cx} ${topo - 6.5} l 1 2 l 2.2 0.3 l -1.6 1.5 l 0.4 2.2 l -2 -1.1 l -2 1.1 l 0.4 -2.2 l -1.6 -1.5 l 2.2 -0.3 Z`} fill="#e6d3b0" />
      </g>
    );
  }
  if (modelo === 'turbante') {
    const c = ['#c84b31', '#1f5c7a', '#d9a520'][semente % 3], c2 = ['#f2c200', '#e8862b', '#2f6b4f'][semente % 3], e = misturar(c, '#000000', 0.3);
    return (
      <g data-chapeu="turbante">
        <path d={`M ${cx - w / 2 - 2} ${topo + hh * 0.22} Q ${cx - w / 2 - 4} ${topo - 14} ${cx} ${topo - 16} Q ${cx + w / 2 + 4} ${topo - 14} ${cx + w / 2 + 2} ${topo + hh * 0.22} Q ${cx} ${topo + hh * 0.1} ${cx - w / 2 - 2} ${topo + hh * 0.22} Z`} fill={c} stroke={e} strokeWidth={0.6} />
        <path d={`M ${cx - w / 2} ${topo + 2} Q ${cx} ${topo - 10} ${cx + w / 2} ${topo - 2} M ${cx - w / 2 + 1} ${topo + 8} Q ${cx + 2} ${topo - 3} ${cx + w / 2 - 1} ${topo + 6}`} fill="none" stroke={e} strokeWidth={0.8} />
        {[0, 1, 2, 3, 4].map(k => <circle key={k} cx={cx - w / 3 + k * (w / 6)} cy={topo - 6 + (k % 2) * 6} r={1.4} fill={c2} />)}
        <path d={`M ${cx + 2} ${topo - 14} q 6 -4 7 2 q -4 -2 -7 -2 Z`} fill={c} stroke={e} strokeWidth={0.5} />
      </g>
    );
  }
  const cores = { bone: ['#2f4f7a', '#8a2f2f', '#2f6a4a', '#1f1f24'], chapeu: ['#b89a64', '#5a4636', '#2e2a28'], gorro: ['#7a3b3b', '#3b4f7a', '#5d6b3a'], lenco: ['#b0543c', '#3c6e8f', '#8f3c6e'] }[tipo];
  const c = cores[semente % cores.length];
  const escuro = misturar(c, '#000000', 0.25);
  if (tipo === 'bone') return (
    <g>
      <path d={`M ${cx - w / 2 - 1} ${topo + hh * 0.2} C ${cx - w / 2} ${topo - 5} ${cx + w / 2} ${topo - 5} ${cx + w / 2 + 1} ${topo + hh * 0.2} Z`} fill={c} />
      <path d={`M ${cx - w / 2 - 1} ${topo + hh * 0.2} Q ${cx - w * 0.2} ${topo + hh * 0.26} ${cx - w / 2 - 12} ${topo + hh * 0.28} Q ${cx - w / 2 - 6} ${topo + hh * 0.16} ${cx - w / 2 - 1} ${topo + hh * 0.2} Z`} fill={escuro} />
      <circle cx={cx} cy={topo - 2.6} r={1.2} fill={escuro} />
    </g>
  );
  if (tipo === 'chapeu') return (
    <g>
      <ellipse cx={cx} cy={topo + hh * 0.14} rx={w / 2 + 11} ry={3.4} fill={escuro} />
      <path d={`M ${cx - w / 2 + 3} ${topo + hh * 0.14} C ${cx - w / 2 + 3} ${topo - 9} ${cx + w / 2 - 3} ${topo - 9} ${cx + w / 2 - 3} ${topo + hh * 0.14} Z`} fill={c} />
      <path d={`M ${cx - w / 2 + 3.5} ${topo + hh * 0.06} L ${cx + w / 2 - 3.5} ${topo + hh * 0.06}`} stroke={escuro} strokeWidth={2} />
    </g>
  );
  if (tipo === 'gorro') return (
    <g>
      <path d={`M ${cx - w / 2 - 1.5} ${topo + hh * 0.22} C ${cx - w / 2 - 1} ${topo - 9} ${cx + w / 2 + 1} ${topo - 9} ${cx + w / 2 + 1.5} ${topo + hh * 0.22} Z`} fill={c} />
      <rect x={cx - w / 2 - 2} y={topo + hh * 0.14} width={w + 4} height={4.6} rx={2} fill={escuro} />
    </g>
  );
  return (
    <g>
      <path d={`M ${cx - w / 2 - 1} ${topo + hh * 0.24} C ${cx - w / 2} ${topo - 6} ${cx + w / 2} ${topo - 6} ${cx + w / 2 + 1} ${topo + hh * 0.24} Q ${cx} ${topo + hh * 0.12} ${cx - w / 2 - 1} ${topo + hh * 0.24} Z`} fill={c} />
      <path d={`M ${cx + w / 2} ${topo + hh * 0.2} q 5 2 4 8 q -3 -3 -5 -4 Z`} fill={escuro} />
    </g>
  );
}

/**
 * Barba e bigode (HOTFIX barbas). A barba é UMA massa: as costeletas nascem debaixo do cabelo, na altura da orelha,
 * seguem a mandíbula do próprio rosto (a mesma curva do contorno, empurrada para fora pelo volume) e fecham no
 * queixo; por dentro, a linha da bochecha desce até o canto da boca, onde encontra o bigode — a boca fica numa
 * abertura do tamanho dela, nunca numa ilha de pele. O bigode senta entre o nariz e o lábio de cima e acompanha a
 * largura da boca e a expressão (não cobre a boca de quem está abatido). O tipo de cabelo muda a borda (o crespo e o
 * cacheado têm borda em cachinhos); o fio claro (grisalho, loiro) ganha um contorno para não sumir na pele clara; no
 * fim da adolescência, a barba é rala.
 */
interface GeoBarba { cx: number; cy: number; hh: number; w: number; jaw: number; queixo: number; olhoY: number; boca: { larg: number; cantos: number; curva: number; cheia: boolean } }
type Pt = [number, number];

/** Um ponto da mandíbula direita (t = 0 na altura da orelha, 1 no queixo) e a normal para fora — a curva do contorno do rosto. */
function mandibula(g: GeoBarba, t: number): [number, number, number, number] {
  const p = [[g.cx + g.w / 2, g.cy], [g.cx + g.w / 2, g.cy + g.hh * 0.3], [g.cx + g.jaw, g.queixo], [g.cx, g.queixo]];
  const u = 1 - t;
  const b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  const d = [-3 * u * u, 3 * u * u - 6 * u * t, 6 * u * t - 3 * t * t, 3 * t * t];
  const x = b.reduce((s, k, i) => s + k * p[i][0], 0), y = b.reduce((s, k, i) => s + k * p[i][1], 0);
  const dx = d.reduce((s, k, i) => s + k * p[i][0], 0), dy = d.reduce((s, k, i) => s + k * p[i][1], 0);
  const n = Math.hypot(dx, dy) || 1;
  return [x, y, dy / n, -dx / n];
}
/** Contorno fechado e suave por pontos de controle (B-spline quadrática: passa pelos meios). */
function suave(p: Pt[]): string {
  const m = (a: Pt, b: Pt) => `${((a[0] + b[0]) / 2).toFixed(2)} ${((a[1] + b[1]) / 2).toFixed(2)}`;
  let d = `M ${m(p[p.length - 1], p[0])}`;
  p.forEach((a, i) => { d += ` Q ${a[0].toFixed(2)} ${a[1].toFixed(2)} ${m(a, p[(i + 1) % p.length])}`; });
  return d + ' Z';
}
const espelho = (g: GeoBarba, p: Pt[]): Pt[] => p.map(([x, y]) => [2 * g.cx - x, y] as Pt).reverse();

/** Volume (para fora, no queixo), o quanto desce além do queixo e a cor de cada barba. */
const FORMA_BARBA: Record<string, { vol: number; desce: number }> = {
  por_fazer: { vol: 0.25, desce: 0 }, curta: { vol: 0.9, desce: 0.4 }, cheia: { vol: 2.3, desce: 1.6 }, longa: { vol: 2.7, desce: 10 },
  // VIDA 13: a desenhada (curta, contorno marcado) e a de lenhador (a mais longa e cheia).
  desenhada: { vol: 0.8, desce: 0.3 }, lenhador: { vol: 3.4, desce: 13 },
  // VIDA 40: a média, a cheia de base reta e a em ponta; a rala com falhas usa a forma da curta.
  media: { vol: 1.5, desce: 0.9 }, quadrada: { vol: 2.6, desce: 3.2 }, ponta: { vol: 1.9, desce: 7 }, falhada: { vol: 0.9, desce: 0.4 },
  // VIDA 73
  barba_degrade: { vol: 1.4, desce: 0.9 }, garibaldi: { vol: 3.1, desce: 4.6 }, verdi: { vol: 2, desce: 2.2 }, bifurcada: { vol: 2.4, desce: 8 }, trancada: { vol: 2.2, desce: 1.8 }
};

function Barba({ tipo, cor: corFio, pele, textura, rala, g, bigode: comBigode = true }: { tipo: string; cor: string; pele: string; textura?: string; rala?: boolean; g: GeoBarba; bigode?: boolean }) {
  const { cx, olhoY, queixo, boca } = g;
  const cor = rala ? misturar(corFio, pele, 0.38) : corFio;
  const contorno = misturar(cor, '#000000', 0.32);
  const borda = { stroke: contorno, strokeWidth: 0.45, strokeOpacity: 0.5, strokeLinejoin: 'round' as const };
  const ml = boca.larg;
  // A folga debaixo do lábio de baixo (o sorriso desce o meio da boca; a boca cheia tem lábio).
  const sob = boca.cantos + Math.max(boca.curva, 0) * 0.5 + (boca.cheia ? 1.5 : 0.9) + 1.3;
  const cachos = textura === 'crespo' || textura === 'cacheado' ? 0.55 : textura === 'encaracolado' ? 0.35 : 0;
  const topoCosteleta = olhoY - 2.6;

  const Bigode = ({ grosso = false, largo = false, corB = cor }: { grosso?: boolean; largo?: boolean; corB?: string }) => {
    const m = ml + (largo ? 2.8 : grosso ? 2 : 1.3);
    const topo = olhoY + (largo ? 9.2 : grosso ? 9.5 : 9.9);
    const base = boca.cantos + Math.min(0, boca.curva / 2) - 0.65;
    const ponta = boca.cantos + (largo ? 1.2 : grosso ? 2.8 : 0.8);
    return <path className="retrato__bigode" d={`M ${cx - m} ${ponta} Q ${cx - m * 0.8} ${topo + 0.5} ${cx - 1.3} ${topo} Q ${cx} ${topo + 0.8} ${cx + 1.3} ${topo} Q ${cx + m * 0.8} ${topo + 0.5} ${cx + m} ${ponta} Q ${cx + m * 0.55} ${base + 0.2} ${cx} ${base} Q ${cx - m * 0.55} ${base + 0.2} ${cx - m} ${ponta} Z`} fill={corB} {...borda} />;
  };

  // A boca marcada (a auditoria `playtest/barbas.mjs` confere que a barba não a cobre): cantos e o meio.
  const marca = { 'data-boca': [cx - ml, boca.cantos, cx, boca.cantos + boca.curva / 2, cx + ml, boca.cantos].map(n => n.toFixed(2)).join(',') };
  // VIDA 73: as pontas viradas para cima (o Verdi e o imperial; o Dalí é mais fino e sobe mais).
  const Pontas = ({ sobe = 2.8, grossura = 1 }: { sobe?: number; grossura?: number }) => {
    const m = ml + 1.6, topo = olhoY + 11.1 - 0.9 * grossura, base = boca.cantos + Math.min(0, boca.curva / 2) - 0.6;
    const lado = (l: 1 | -1) => `M ${cx} ${topo + 0.2} Q ${cx + l * m * 0.6} ${topo - 0.4 * grossura} ${cx + l * m} ${boca.cantos - 0.7} Q ${cx + l * (m + 1.7)} ${boca.cantos - 1} ${cx + l * (m + 2.2)} ${boca.cantos - sobe} Q ${cx + l * (m + 2.7)} ${boca.cantos - 0.2} ${cx + l * (m + 0.4)} ${boca.cantos + 0.4 * grossura} Q ${cx + l * m * 0.5} ${base + 0.3 * grossura} ${cx} ${base} Z`;
    return <path className="retrato__bigode" d={`${lado(-1)} ${lado(1)}`} fill={cor} {...borda} />;
  };
  if (tipo === 'bigode_dali') return <g className="retrato__barba" {...marca}><Pontas sobe={6.4} grossura={0.35} /></g>;
  if (tipo === 'imperial') return <g className="retrato__barba" {...marca}><Pontas sobe={3.8} /><path d={`M ${cx - 1.2} ${sob + 0.1} Q ${cx} ${sob - 0.3} ${cx + 1.2} ${sob + 0.1} L ${cx + 0.5} ${queixo + 0.6} L ${cx} ${queixo + 1.8} L ${cx - 0.5} ${queixo + 0.6} Z`} fill={cor} {...borda} /></g>;
  if (tipo === 'bigode_lapis') return <g className="retrato__barba" {...marca}>{[-1, 1].map(l => <path key={l} className="retrato__bigode" d={`M ${cx + l * 0.9} ${olhoY + 11} Q ${cx + l * ml * 0.6} ${olhoY + 10.9} ${cx + l * (ml + 0.7)} ${boca.cantos - 0.8}`} fill="none" stroke={cor} strokeWidth={0.75} strokeLinecap="round" />)}</g>;
  if (tipo === 'bigode' || tipo === 'bigodao') return <g className="retrato__barba" {...marca}><Bigode grosso={tipo === 'bigodao'} /></g>;

  if (tipo === 'cavanhaque') {
    // Com bigode: o cavanhaque fechado (o círculo em volta da boca). Sem: só o tufo do queixo.
    const direita: Pt[] = comBigode
      ? [[cx + ml + 0.9, boca.cantos + 0.3], [cx + ml + 1.4, boca.cantos + 3.2], [cx + ml * 0.75, queixo - 0.4], [cx + 1.5, queixo + 1.1]]
      : [[cx + 2.3, sob + 0.1], [cx + 2.9, queixo - 1.2], [cx + 1.2, queixo + 1]];
    const queixoPt: Pt = [cx, queixo + 1.3];
    const dentro: Pt[] = comBigode ? [[cx - ml - 0.1, boca.cantos + 0.9], [cx - ml * 0.45, sob], [cx + ml * 0.45, sob], [cx + ml + 0.1, boca.cantos + 0.9]] : [[cx - 1.4, sob - 0.3], [cx + 1.4, sob - 0.3]];
    const pts: Pt[] = [...direita, queixoPt, ...espelho(g, direita), ...dentro];
    return (
      <g className="retrato__barba" {...marca}>
        <path d={suave(pts)} fill={cor} {...borda} />
        {comBigode && <Bigode />}
      </g>
    );
  }

  if (tipo === 'costeletas') {
    const direita: Pt[] = [[cx + g.w / 2 + 0.3, topoCosteleta], ...[0, 0.12, 0.24, 0.32].map(t => { const [x, y, nx, ny] = mandibula(g, t); return [x + nx * 0.4, y + ny * 0.4] as Pt; }),
      ...[0.3, 0.14, 0].map(t => { const [x, y, nx, ny] = mandibula(g, t); return [x - nx * (2.4 + t * 2), y - ny * 2.2] as Pt; }), [cx + g.w / 2 - 2.4, topoCosteleta]];
    return (
      <g className="retrato__barba" fill={cor} {...borda} {...marca}>
        <path d={suave(direita)} /><path d={suave(espelho(g, direita))} />
        {comBigode && <Bigode />}
      </g>
    );
  }

  // VIDA 13 — os bigodes com desenho próprio: o fino (um traço sobre o lábio), o guidão (as pontas viradas para cima) e
  // a ferradura (desce pelos cantos da boca até a linha do queixo).
  if (tipo === 'bigode_fino' || tipo === 'bigode_guidao' || tipo === 'ferradura') {
    const topo = olhoY + 10.2, base = boca.cantos + Math.min(0, boca.curva / 2) - 0.6;
    if (tipo === 'bigode_fino') return <g className="retrato__barba" {...marca}><path className="retrato__bigode" d={`M ${cx - ml - 0.4} ${boca.cantos - 0.7} Q ${cx - ml * 0.5} ${topo + 0.9} ${cx - 0.9} ${topo + 0.6} L ${cx + 0.9} ${topo + 0.6} Q ${cx + ml * 0.5} ${topo + 0.9} ${cx + ml + 0.4} ${boca.cantos - 0.7} Q ${cx + ml * 0.5} ${base - 0.2} ${cx} ${base - 0.3} Q ${cx - ml * 0.5} ${base - 0.2} ${cx - ml - 0.4} ${boca.cantos - 0.7} Z`} fill={cor} {...borda} /></g>;
    if (tipo === 'bigode_guidao') {
      const m = ml + 1.6;
      const lado = (l: 1 | -1) => `M ${cx} ${topo + 0.2} Q ${cx + l * m * 0.6} ${topo - 0.4} ${cx + l * m} ${boca.cantos - 0.6} Q ${cx + l * (m + 1.6)} ${boca.cantos - 0.9} ${cx + l * (m + 1.9)} ${boca.cantos - 3} Q ${cx + l * (m + 2.5)} ${boca.cantos - 0.2} ${cx + l * (m + 0.4)} ${boca.cantos + 0.5} Q ${cx + l * m * 0.5} ${base + 0.4} ${cx} ${base} Z`;
      return <g className="retrato__barba" {...marca}><path className="retrato__bigode" d={`${lado(-1)} ${lado(1)}`} fill={cor} {...borda} /></g>;
    }
    const lado = (l: 1 | -1) => `M ${cx} ${topo - 0.2} Q ${cx + l * ml * 0.8} ${topo} ${cx + l * (ml + 1.4)} ${boca.cantos - 0.4} L ${cx + l * (ml + 1.6)} ${queixo - 1.2} L ${cx + l * (ml + 0.4)} ${queixo - 1} L ${cx + l * (ml + 0.2)} ${boca.cantos + 0.6} Q ${cx + l * ml * 0.5} ${base} ${cx} ${base} Z`;
    return <g className="retrato__barba" {...marca}><path className="retrato__bigode" d={`${lado(-1)} ${lado(1)}`} fill={cor} {...borda} /></g>;
  }
  // VIDA 40 — os bigodes e as barbas de desenho próprio.
  if (tipo === 'chevron') return <g className="retrato__barba" {...marca}><Bigode largo /></g>;
  if (tipo === 'morsa') {
    // A morsa: o bigode grosso que cai por cima do lábio de cima e passa dos cantos (a boca de baixo continua aparecendo).
    const m = ml + 2.4, topo = olhoY + 9, base = boca.cantos + Math.min(0, boca.curva / 2) - 0.1;
    return <g className="retrato__barba" {...marca}><path className="retrato__bigode" d={`M ${cx - m} ${boca.cantos + 2.6} Q ${cx - m} ${topo + 1} ${cx - 1.2} ${topo} Q ${cx} ${topo + 0.6} ${cx + 1.2} ${topo} Q ${cx + m} ${topo + 1} ${cx + m} ${boca.cantos + 2.6} Q ${cx + m * 0.6} ${base + 0.6} ${cx} ${base} Q ${cx - m * 0.6} ${base + 0.6} ${cx - m} ${boca.cantos + 2.6} Z`} fill={cor} {...borda} /></g>;
  }
  if (tipo === 'balbo' || tipo === 'ancora') {
    // Balbo: a barba do queixo larga, sem costeleta, e o bigode solto. Âncora: o queixo em ponta, subindo pela mandíbula.
    const ancora = tipo === 'ancora';
    const pts: Pt[] = ancora
      ? [[cx + ml + 2.4, boca.cantos + 2.2], [cx + ml + 1.6, queixo - 1.6], [cx + 0.8, queixo + 2.8], [cx, queixo + 3.6], [cx - 0.8, queixo + 2.8], [cx - ml - 1.6, queixo - 1.6], [cx - ml - 2.4, boca.cantos + 2.2], [cx - ml * 0.5, sob + 0.6], [cx, sob + 0.2], [cx + ml * 0.5, sob + 0.6]]
      : [[cx + ml + 1.6, sob + 0.2], [cx + ml + 2, queixo - 1], [cx + ml * 0.6, queixo + 1.8], [cx, queixo + 2.1], [cx - ml * 0.6, queixo + 1.8], [cx - ml - 2, queixo - 1], [cx - ml - 1.6, sob + 0.2], [cx, sob - 0.2]];
    return <g className="retrato__barba" {...marca}><path d={suave(pts)} fill={cor} {...borda} /><Bigode /></g>;
  }
  if (tipo === 'cavanhaque_longo') {
    // O cavanhaque que desce além do queixo, afinando.
    const direita: Pt[] = comBigode
      ? [[cx + ml + 0.9, boca.cantos + 0.3], [cx + ml + 1.4, boca.cantos + 3.2], [cx + ml * 0.75, queixo], [cx + 1.6, queixo + 4.5]]
      : [[cx + 2.3, sob + 0.1], [cx + 2.9, queixo - 1], [cx + 1.6, queixo + 4.5]];
    const dentro: Pt[] = comBigode ? [[cx - ml - 0.1, boca.cantos + 0.9], [cx - ml * 0.45, sob], [cx + ml * 0.45, sob], [cx + ml + 0.1, boca.cantos + 0.9]] : [[cx - 1.4, sob - 0.3], [cx + 1.4, sob - 0.3]];
    const pts: Pt[] = [...direita, [cx, queixo + 7], ...espelho(g, direita), ...dentro];
    return <g className="retrato__barba" {...marca}><path d={suave(pts)} fill={cor} {...borda} />{comBigode && <Bigode />}</g>;
  }
  if (tipo === 'costeletas_bigode') {
    // Costeletas largas que descem pela bochecha e se ligam ao bigode; o queixo fica limpo.
    const direita: Pt[] = [[cx + g.w / 2 + 0.3, topoCosteleta], ...[0, 0.14, 0.3, 0.44].map(t => { const [x, y, nx, ny] = mandibula(g, t); return [x + nx * 0.6, y + ny * 0.6] as Pt; }),
      [cx + ml + 1.6, boca.cantos + 2.4], [cx + ml + 1.2, boca.cantos - 0.4], [cx + g.w / 2 - 4.6, olhoY + 6.6], [cx + g.w / 2 - 2.6, topoCosteleta]];
    return <g className="retrato__barba" fill={cor} {...borda} {...marca}><path d={suave(direita)} /><path d={suave(espelho(g, direita))} /><Bigode grosso /></g>;
  }
  // A mosca: só o tufo embaixo do lábio de baixo.
  if (tipo === 'mosca') return <g className="retrato__barba" {...marca}><path d={`M ${cx - 1.1} ${sob + 0.1} Q ${cx} ${sob - 0.3} ${cx + 1.1} ${sob + 0.1} L ${cx} ${sob + 2.6} Z`} fill={cor} {...borda} />{comBigode && <Bigode />}</g>;
  // O Van Dyke: o cavanhaque em ponta no queixo, solto do bigode (a pele aparece entre os dois).
  if (tipo === 'van_dyke') {
    const pts: Pt[] = [[cx + ml * 0.75, sob + 0.4], [cx + ml * 0.85, queixo - 1.4], [cx + 0.6, queixo + 2.6], [cx, queixo + 3.2], [cx - 0.6, queixo + 2.6], [cx - ml * 0.85, queixo - 1.4], [cx - ml * 0.75, sob + 0.4], [cx, sob - 0.2]];
    return <g className="retrato__barba" {...marca}><path d={suave(pts)} fill={cor} {...borda} /><Bigode /></g>;
  }
  // A barba de queixo: uma faixa fina que segue a mandíbula, da costeleta ao queixo.
  if (tipo === 'queixo') {
    const fora: Pt[] = [[cx + g.w / 2 + 0.3, topoCosteleta], ...[0.06, 0.25, 0.45, 0.65, 0.85, 1].map(t => { const [x, y, nx, ny] = mandibula(g, t); return [x + nx * 0.5, y + ny * 0.5] as Pt; })];
    const dentro: Pt[] = [1, 0.85, 0.65, 0.45, 0.25, 0.06].map(t => { const [x, y, nx, ny] = mandibula(g, t); return [x - nx * 1.7, y - ny * 1.7] as Pt; });
    const meio: Pt[] = [...fora, ...espelho(g, fora).slice(1), ...espelho(g, dentro.slice().reverse()).reverse(), ...dentro.slice(1)];
    return <g className="retrato__barba" {...marca}><path d={suave(meio)} fill={cor} {...borda} />{comBigode && <Bigode />}</g>;
  }

  // Por fazer, curta, cheia, longa (e a desenhada e a de lenhador): a massa inteira.
  const forma = FORMA_BARBA[tipo] ?? FORMA_BARBA.curta;
  const vol = forma.vol * (rala ? 0.6 : 1);
  const desce = rala ? Math.min(forma.desce, 3) : forma.desce;
  const N = 11;
  const fora: Pt[] = [[cx + g.w / 2 + 0.3, topoCosteleta]];
  for (let k = 0; k < N; k++) {
    const t = k / N;
    const [x, y, nx, ny] = mandibula(g, t);
    const queda = Math.max(0, (t - 0.45) / 0.55) ** 2;
    const o = 0.25 + vol * t ** 1.4 + (cachos && tipo !== 'por_fazer' && k > 1 ? (k % 2 ? cachos : -cachos * 0.3) : 0);
    // A barba longa desce e afina para o meio (ponta arredondada).
    fora.push([cx + (x + nx * o - cx) * (1 - (tipo === 'garibaldi' ? 0.05 : 0.3) * queda * Math.min(1, desce / 6)), y + ny * o + desce * queda]);
  }
  // A bifurcada sobe no meio: ficam duas pontas.
  const fundo: Pt = [cx, queixo + 0.25 + vol + (tipo === 'bifurcada' ? desce * 0.12 : desce) + (cachos && tipo !== 'por_fazer' ? cachos : 0)];
  // A linha da bochecha: desce da costeleta até o canto da boca, onde o bigode encontra a barba.
  // A desenhada tem a linha da bochecha mais baixa e reta (o contorno feito na navalha).
  const des = tipo === 'desenhada';
  const bochecha: Pt[] = [[cx + g.w / 2 - 2.6, topoCosteleta], [cx + g.w / 2 - (des ? 2.4 : 3.1), olhoY + (des ? 5.6 : 3)], [cx + g.w / 2 - (des ? 3.6 : 4.3), olhoY + (des ? 9.2 : 7.6)], [cx + ml + 2.4, boca.cantos - (des ? 0.6 : 1.4)]];
  const labio: Pt[] = [[cx + ml + 1.1, boca.cantos + 1], [cx + ml * 0.45, sob], [cx - ml * 0.45, sob], [cx - ml - 1.1, boca.cantos + 1]];
  const pts: Pt[] = [...fora, fundo, ...espelho(g, fora), ...espelho(g, bochecha.slice().reverse()), ...labio.slice().reverse(), ...bochecha.slice().reverse()];
  const d = suave(pts);

  if (tipo === 'por_fazer') {
    // A sombra da barba que nasce, com os pontinhos dos fios.
    const pontos: Pt[] = [];
    for (const t of [0.12, 0.3, 0.48, 0.64, 0.78, 0.9]) for (const p of [1.1, 2.6]) { const [x, y, nx, ny] = mandibula(g, t); pontos.push([x - nx * p, y - ny * p]); }
    const ps = [...pontos, ...pontos.map(([x, y]) => [2 * cx - x, y] as Pt), [cx - 1.6, sob + 0.9], [cx + 1.6, sob + 0.9], [cx, sob + 2.2]];
    return (
      <g className="retrato__barba" {...marca}>
        <path d={d} fill={misturar(pele, cor, 0.3)} />
        <g fill={cor} opacity={0.55}>{ps.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={0.28} />)}</g>
        {comBigode && <Bigode corB={misturar(pele, cor, 0.5)} />}
      </g>
    );
  }
  // O degradê: rente (quase pele) na costeleta e cada vez mais cheio até o queixo. O id leva tudo o que muda a cor e o lugar.
  const idDegrade = `barba-${[cx, topoCosteleta, queixo].map(n => n.toFixed(1)).join('-')}-${cor}-${pele}`.replace(/[^\w-]/g, '_');
  const curta = tipo === 'curta' || des || tipo === 'falhada';
  const massa = tipo === 'curta' ? misturar(cor, pele, 0.28) : tipo === 'falhada' ? misturar(cor, pele, 0.48) : cor;
  // Os fios: traços curtos no comprimento, mais escuros (no fio escuro, mais claros).
  const fio = luminancia(massa) < 0.06 ? misturar(massa, '#ffffff', 0.22) : misturar(massa, '#000000', 0.3);
  return (
    <g className="retrato__barba" {...marca}>
      {tipo === 'barba_degrade' ? <><defs><linearGradient id={idDegrade} gradientUnits="userSpaceOnUse" x1={0} y1={topoCosteleta} x2={0} y2={queixo}><stop offset="0" stopColor={cor} stopOpacity={0.12} /><stop offset="0.45" stopColor={cor} stopOpacity={0.5} /><stop offset="0.75" stopColor={cor} /></linearGradient></defs><path d={d} fill={`url(#${idDegrade})`} /></> : <path d={d} fill={massa} {...borda} {...(des ? { strokeOpacity: 0.9, strokeWidth: 0.55 } : {})} />}
      {tipo === 'trancada' && Array.from({ length: 5 }, (_, k) => <path key={k} d={`M ${cx - 1.9 + k * 0.2} ${queixo + 3 + k * 2.1} Q ${cx} ${queixo + 2 + k * 2.1} ${cx + 1.9 - k * 0.2} ${queixo + 3 + k * 2.1} Q ${cx + 1.5} ${queixo + 5 + k * 2.1} ${cx} ${queixo + 5.6 + k * 2.1} Q ${cx - 1.5} ${queixo + 5 + k * 2.1} ${cx - 1.9 + k * 0.2} ${queixo + 3 + k * 2.1} Z`} fill={k % 2 ? misturar(cor, '#ffffff', 0.12) : cor} {...borda} />)}
      {tipo === 'trancada' && <rect x={cx - 1.2} y={queixo + 13} width={2.4} height={1.5} rx={0.5} fill="#c9a24a" stroke="#6b4a2a" strokeWidth={0.3} />}
      {!curta && (
        <g stroke={fio} strokeWidth={0.45} strokeLinecap="round" fill="none" opacity={0.55}>
          {[0.55, 0.7, 0.84, 0.96].flatMap(t => {
            const [x, y, nx, ny] = mandibula(g, t);
            const q = Math.max(0, (t - 0.45) / 0.55) ** 2;
            const a: Pt = [x - nx * 0.8, y - ny * 0.8], b: Pt = [x + nx * (vol * 0.7), y + ny * (vol * 0.7) + desce * q * 0.8];
            return [-1, 1].map(lado => <path key={`${t}${lado}`} d={`M ${cx + lado * (a[0] - cx)} ${a[1]} Q ${cx + lado * (a[0] - cx) + lado * 0.6} ${(a[1] + b[1]) / 2} ${cx + lado * (b[0] - cx)} ${b[1]}`} />);
          })}
          {desce > 4 && <path d={`M ${cx} ${sob + 2} Q ${cx + 0.6} ${queixo + desce * 0.5} ${cx} ${queixo + desce * 0.9}`} />}
        </g>
      )}
      {tipo === 'verdi' ? <Pontas sobe={3.2} /> : comBigode && <Bigode corB={curta ? misturar(cor, pele, 0.15) : cor} />}
    </g>
  );
}

/* ------------------------------------------------------------------ Pets */

/**
 * Os bichos têm a sua própria linguagem, por família, e NUNCA um rosto de
 * gente: nada de dois olhos e uma boca num círculo chapado. O cão e o gato
 * vêm de corpo inteiro, de perfil, montados por morfologia (`caesEGatos`:
 * porte, corpo, perna, focinho, orelha, cauda, pelagem); os pequenos
 * mamíferos, de perfil (focinho, olho do lado, orelha no lugar certo); o
 * hamster é uma bola sem pescoço, de bochechas cheias e patinhas; o
 * porquinho-da-índia, um pão comprido sem pescoço nem rabo; as aves, de
 * perfil num poleiro, cada uma com o seu bico, cauda e marca; os répteis e
 * os peixes, pela silhueta. A semente varia a pelagem (e, no cão e no gato, a forma),
 * nunca a espécie. Sem gradiente, cor contida, olho de conta com um brilho.
 */
const ESCURO = '#141110';
const ROSA = '#d99a94';
/** Olho de conta com brilho; na pelagem escura, um aro claro para não sumir. */
function Olho({ x, y, r = 2.8, aro }: { x: number; y: number; r?: number; aro?: string }) {
  return <g>{aro && <circle cx={x} cy={y} r={r + 0.9} fill={aro} />}<circle cx={x} cy={y} r={r} fill={ESCURO} /><circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.32} fill="#ffffff" /></g>;
}
const Sombra = ({ y = 88, rx = 32 }: { y?: number; rx?: number }) => <ellipse cx="50" cy={y} rx={rx} ry="4" fill="#000000" opacity="0.08" />;
const Bigodes = ({ x, y, lado = 1, comp = 14 }: { x: number; y: number; lado?: 1 | -1; comp?: number }) => (
  <path d={`M ${x} ${y} l ${lado * comp} -3 M ${x} ${y + 1.5} l ${lado * comp} 1 M ${x} ${y + 3} l ${lado * (comp - 2)} 4`} stroke={ESCURO} strokeWidth="0.6" opacity="0.55" fill="none" />
);
const aroSe = (pelo: string) => (luminancia(pelo) < 0.06 ? misturar(pelo, '#ffffff', 0.45) : undefined);
const escolha = <T,>(xs: readonly T[], semente: string, sal = 0): T => xs[(hash(semente) >>> sal) % xs.length];

const FUNDO_PET: Record<string, string> = { cao: '#dfe6f0', gato: '#e6e0ea', roedor: '#e9e2d4', mamifero: '#e9e2d4', coelho: '#e3ebe2', ave: '#e8e4d2', peixe: '#cfe3ea', reptil: '#dfe8d4', primata: '#dfe8d4' };

/**
 * REWORK 4: o fundo do retrato do bicho é escolhido pelo CONTRASTE com a pelagem (o gato branco não some mais num
 * fundo quase branco; o cachorro preto não some num fundo escuro) — a mesma ideia do retrato das pessoas. E um
 * contorno discreto segura a silhueta em qualquer cor.
 */
const FUNDOS_PET = ['#dfe6f0', '#e6e0ea', '#e9e2d4', '#c9d6c4', '#b8c7d4', '#4a5c68', '#5b4b60', '#4a6052', '#6b5642', '#39424a'];
export function fundoDoPet(cor: string | undefined, grupo: string, semente: string): string {
  if (!cor || !/^#[0-9a-f]{6}$/i.test(cor)) return FUNDO_PET[grupo] ?? '#dfe6f0';
  const nota = FUNDOS_PET.map(f => ({ f, n: contraste(f, cor) }));
  const melhor = Math.max(...nota.map(x => x.n));
  const bons = nota.filter(x => x.n >= Math.max(2.2, melhor * 0.82));
  return (bons.length ? bons : nota.sort((x, y) => y.n - x.n).slice(0, 1))[hash(semente) % Math.max(1, bons.length)]?.f ?? FUNDO_PET[grupo];
}

function RetratoPet({ especie, tamanho, rotulo, semente, porte }: { especie: Especie; tamanho: number; rotulo?: string; semente: string; porte?: Porte }) {
  const a = animal(especie);
  const Desenho = DESENHO_PET[especie] ?? DESENHO_PET[a.grupo === 'gato' ? 'gato' : 'cachorro'];
  // 12.8: a cacatua é branca — o fundo é escolhido pelo contraste com ela (como no gato branco).
  const cor = a.grupo === 'gato' ? morfologiaGato(semente, GATOS_77[semente]).cor : a.grupo === 'cao' ? morfologiaCao(semente, porte, CAES_77[semente]).cor : especie === 'cacatua' ? '#f2efe8' : undefined;
  const fundo = fundoDoPet(cor, a.grupo, semente);
  const claro = cor ? luminancia(cor) > 0.45 : false;
  return (
    <svg className="retrato retrato--pet" viewBox="0 0 100 100" width={tamanho} height={tamanho} style={{ background: fundo }} role="img" aria-label={rotulo ?? palavraDoBicho(especie, 'masculino', false)} data-especie={especie} data-fundo={fundo}>
      <g style={{ filter: `drop-shadow(0 0 0.7px ${claro ? 'rgba(20,16,12,0.75)' : 'rgba(255,250,240,0.55)'})` }}>
        <Desenho semente={semente} porte={porte} />
      </g>
    </svg>
  );
}

type DesenhoBicho = (p: { semente: string; porte?: Porte }) => ReactElement;

/**
 * Cão e gato: o corpo inteiro, por morfologia (porte, corpo, perna, focinho,
 * orelha, cauda, pelagem — ver `caesEGatos`). A cor é variação dentro da
 * forma; dois vira-latas caramelo não saem iguais.
 */
const Cao: DesenhoBicho = ({ semente, porte }) => <FiguraCao m={morfologiaCao(semente, porte, CAES_77[semente])} />;
const Gato: DesenhoBicho = ({ semente }) => <FiguraGato m={morfologiaGato(semente, GATOS_77[semente])} />;

/** Hamster: uma bola sem pescoço, bochechas estufadas, orelhinhas redondas no alto, patinhas no peito. */
const Hamster: DesenhoBicho = ({ semente }) => {
  const c = escolha(['#d9a35f', '#c98a43', '#8a7f74', '#efe6d8'], semente);
  const claro = '#f4ece0', escuro = misturar(c, '#000000', 0.3);
  return (
    <g>
      <Sombra y={90} rx={30} />
      <ellipse cx="50" cy="62" rx="30" ry="28" fill={c} />
      <ellipse cx="27" cy="62" rx="12.5" ry="11.5" fill={c} /><ellipse cx="73" cy="62" rx="12.5" ry="11.5" fill={c} />
      <ellipse cx="29" cy="65" rx="9" ry="8" fill={claro} /><ellipse cx="71" cy="65" rx="9" ry="8" fill={claro} />
      <ellipse cx="50" cy="78" rx="17" ry="12" fill={claro} />
      <circle cx="31" cy="37" r="7" fill={escuro} /><circle cx="69" cy="37" r="7" fill={escuro} />
      <circle cx="31" cy="38" r="3.8" fill={ROSA} /><circle cx="69" cy="38" r="3.8" fill={ROSA} />
      <ellipse cx="50" cy="58" rx="7.5" ry="6" fill={claro} />
      <Olho x={37} y={49} r={3.2} /><Olho x={63} y={49} r={3.2} />
      <ellipse cx="50" cy="54.5" rx="2.4" ry="1.7" fill="#c9707a" />
      <path d="M 50 56 V 58.5 M 50 58.5 l -1.8 1.4 M 50 58.5 l 1.8 1.4" stroke={ESCURO} strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <Bigodes x={44} y={56} lado={-1} comp={12} /><Bigodes x={56} y={56} lado={1} comp={12} />
      <ellipse cx="44.5" cy="72" rx="3.2" ry="2.3" fill={ROSA} /><ellipse cx="55.5" cy="72" rx="3.2" ry="2.3" fill={ROSA} />
      <ellipse cx="38" cy="89" rx="5" ry="2.4" fill={ROSA} /><ellipse cx="62" cy="89" rx="5" ry="2.4" fill={ROSA} />
    </g>
  );
};

/** Porquinho-da-índia: de perfil, um pão comprido, sem pescoço e sem rabo, focinho rombudo, orelha de pétala, malhado. */
const Porquinho: DesenhoBicho = ({ semente }) => {
  const [c, mancha] = escolha([['#efe6d8', '#a8642f'], ['#c98a43', '#efe6d8'], ['#2b2622', '#efe6d8'], ['#d9c3a0', '#8a5a32'], ['#a8642f', '#2b2622']] as const, semente);
  const corpo = 'M 11 72 C 11 52 30 40 54 40 C 72 40 84 47 88 59 C 91 69 86 79 75 80 H 21 C 14 80 11 77 11 72 Z';
  return (
    <g>
      <Sombra y={82} rx={40} />
      <path d={corpo} fill={c} />
      <path d="M 11 72 C 11 52 30 40 46 40 C 40 54 38 68 42 80 H 21 C 14 80 11 77 11 72 Z" fill={mancha} />
      {hash(semente) % 2 === 0 && <path d="M 72 41 C 78 46 80 52 79 60 C 84 60 88 62 89 64 C 90 56 86 46 72 41 Z" fill={mancha} opacity="0.9" />}
      <path d="M 62 44 C 60 36 68 32 72 38 C 73 42 68 46 62 44 Z" fill={misturar(c === '#2b2622' ? '#6b5a50' : c, '#c97a6a', 0.45)} />
      <Olho x={75} y={52} r={3} aro={aroSe(c)} />
      <ellipse cx="88" cy="63" rx="1.8" ry="1.4" fill="#8a5a5a" />
      <path d="M 88 65 Q 86 68 82 67.5" stroke={ESCURO} strokeWidth="0.8" fill="none" />
      <Bigodes x={85} y={63} lado={1} comp={11} />
      <ellipse cx="28" cy="80.5" rx="4.5" ry="2" fill={ROSA} /><ellipse cx="72" cy="80.5" rx="4" ry="2" fill={ROSA} />
    </g>
  );
};

/** Coelho: de perfil, sentado, orelhas compridas em pé, rabo de algodão. */
const Coelho: DesenhoBicho = ({ semente }) => {
  const c = escolha(['#8a7a66', '#efe6d8', '#2b2622', '#c9a37a', '#7d7a78'], semente);
  const escuro = misturar(c, '#000000', 0.25), claro = c === '#efe6d8' ? '#ffffff' : misturar(c, '#ffffff', 0.45);
  return (
    <g>
      <Sombra y={88} rx={34} />
      <ellipse cx="47" cy="25" rx="6" ry="19" fill={escuro} transform="rotate(-18 47 25)" />
      <path d="M 17 86 C 9 72 15 52 33 50 C 46 48 57 54 61 63 C 65 73 62 83 56 87 H 24 Z" fill={c} />
      <ellipse cx="64" cy="51" rx="15" ry="13" fill={c} />
      <ellipse cx="57" cy="24" rx="6.5" ry="20" fill={c} transform="rotate(-8 57 24)" />
      <ellipse cx="57.5" cy="25" rx="2.8" ry="15" fill={ROSA} transform="rotate(-8 57 24)" opacity="0.8" />
      <ellipse cx="73" cy="56" rx="6" ry="4.5" fill={claro} />
      <Olho x={67} y={47} r={3} aro={aroSe(c)} />
      <ellipse cx="78.5" cy="53" rx="1.6" ry="1.3" fill="#c9707a" />
      <Bigodes x={76} y={55} lado={1} comp={12} />
      <circle cx="15" cy="72" r="6.5" fill={claro} />
      <ellipse cx="62" cy="87" rx="6.5" ry="3" fill={c} />
    </g>
  );
};

/** Chinchila: sentada, cinza denso, orelhas grandes e redondas, olho grande, rabo felpudo para cima. */
const Chinchila: DesenhoBicho = ({ semente }) => {
  const c = escolha(['#8e8c8a', '#a8a29a', '#c9bfb2'], semente);
  const escuro = misturar(c, '#000000', 0.25), claro = '#efebe4';
  return (
    <g>
      <Sombra y={90} rx={30} />
      <path d="M 34 84 C 18 84 8 70 11 54 C 13 42 22 38 27 44 C 30 48 26 52 25 58 C 24 68 30 76 40 78 Z" fill={escuro} />
      <path d="M 14 50 l -3 -2 M 13 58 l -4 0 M 15 66 l -4 2" stroke={escuro} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="46" cy="68" rx="22" ry="22" fill={c} />
      <ellipse cx="55" cy="74" rx="10" ry="13" fill={claro} />
      <ellipse cx="49" cy="23" rx="10" ry="12.5" fill={escuro} /><ellipse cx="49" cy="24" rx="6" ry="8.5" fill="#d9b8b0" />
      <ellipse cx="60" cy="45" rx="17" ry="15" fill={c} />
      <ellipse cx="67" cy="22" rx="10" ry="12.5" fill={c} /><ellipse cx="67" cy="23" rx="6" ry="8.5" fill="#e3c4bc" />
      <Olho x={67} y={44} r={3.6} />
      <ellipse cx="77" cy="50" rx="1.6" ry="1.2" fill="#c9707a" />
      <Bigodes x={74} y={51} lado={1} comp={18} />
      <ellipse cx="61" cy="64" rx="3.6" ry="2.6" fill={claro} />
      <ellipse cx="40" cy="89" rx="6" ry="2.4" fill={escuro} /><ellipse cx="58" cy="89" rx="5" ry="2.4" fill={escuro} />
    </g>
  );
};

/**
 * Ave: de perfil num poleiro. O mesmo corpo para todas; o que muda é o que se
 * reconhece — o bico (curvo e grande no papagaio, curvo e pequeno com cera no
 * periquito, cônico no canário), a crista e a bochecha laranja da calopsita,
 * a máscara amarela do papagaio, o barrado do periquito, o comprimento da cauda.
 */
interface Plumagem { corpo: string; cabeca: string; asa: string; cauda: 'longa' | 'curta' | 'media'; escala: number; bico: 'gancho' | 'gancho_pequeno' | 'conico' }
const Ave = ({ p, children, enfeite }: { p: Plumagem; children?: ReactElement; enfeite?: ReactElement }) => {
  const caudaD = p.cauda === 'longa' ? 'M 40 70 L 20 100 L 29 100 L 47 76 Z' : p.cauda === 'curta' ? 'M 40 70 L 31 90 L 37 89 L 40 93 L 48 76 Z' : 'M 40 70 L 26 96 L 35 96 L 48 76 Z';
  const bico = p.bico === 'gancho' ? <><path d="M 67 28 C 80 27 85 38 79 48 C 78 43 75 40 69 41 Z" fill="#3a3430" /><path d="M 69 41 L 76 44 L 70 47 Z" fill="#2b2622" /></>
    : p.bico === 'gancho_pequeno' ? <path d="M 68 31 C 75 31 77 37 73 42 C 72 39 70 38 68 38 Z" fill="#cdb98e" />
    : <path d="M 68 33 L 78 36.5 L 68 40 Z" fill="#e0b080" />;
  return (
    <g>
      <path d="M 6 85 H 94" stroke="#7a5a3a" strokeWidth="4.5" strokeLinecap="round" />
      <g transform={`translate(50 84) scale(${p.escala}) translate(-50 -84)`}>
        <path d={caudaD} fill={misturar(p.asa, '#000000', 0.12)} />
        <ellipse cx="51" cy="59" rx="16" ry="23" fill={p.corpo} transform="rotate(18 51 59)" />
        <path d="M 46 45 C 34 52 34 72 40 82 C 49 76 54 62 52 49 Z" fill={p.asa} />
        <circle cx="58" cy="35" r="13" fill={p.cabeca} />
        {children}
        {bico}
        <Olho x={61} y={32} r={2.4} />
        {enfeite}
        <path d="M 48 79 V 86 M 55 78 V 86" stroke="#8a6a4a" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  );
};
const Papagaio: DesenhoBicho = () => (
  <Ave p={{ corpo: '#3f9b4a', cabeca: '#3f9b4a', asa: '#2f7a3a', cauda: 'curta', escala: 1.05, bico: 'gancho' }}
    enfeite={<circle cx="61" cy="32" r="4.2" fill="none" stroke="#f4ece0" strokeWidth="1.6" />}>
    <g><path d="M 52 23 C 56 20 63 21 67 26 L 58 28 Z" fill="#4a78c8" /><ellipse cx="63" cy="39" rx="7" ry="6" fill="#e8c43a" /><ellipse cx="42" cy="54" rx="4" ry="5" fill="#c8402a" /></g>
  </Ave>
);
const Periquito: DesenhoBicho = ({ semente }) => {
  const azul = hash(semente) % 2 === 1;
  const corpo = azul ? '#5f8fd0' : '#6fb55a';
  return (
    <Ave p={{ corpo, cabeca: azul ? '#f0eee6' : '#ecd85a', asa: misturar(corpo, '#000000', 0.15), cauda: 'longa', escala: 0.92, bico: 'gancho_pequeno' }}
      enfeite={<><ellipse cx="68" cy="31" rx="2.2" ry="1.6" fill={azul ? '#8a6a4a' : '#4a6ac8'} /><circle cx="60" cy="45" r="1.1" fill={ESCURO} /><circle cx="65" cy="45" r="1.1" fill={ESCURO} /></>}>
      <path d="M 47 30 q 3 -2 6 0 M 46 35 q 3 -2 6 0 M 47 40 q 3 -2 6 0 M 41 54 q 4 -2 8 0 M 39 60 q 4 -2 8 0 M 39 66 q 4 -2 8 0 M 40 72 q 3 -2 6 0" stroke={ESCURO} strokeWidth="1.1" fill="none" opacity="0.6" />
    </Ave>
  );
};
const Calopsita: DesenhoBicho = () => (
  <Ave p={{ corpo: '#a8a49c', cabeca: '#ecd85a', asa: '#8e8a82', cauda: 'longa', escala: 0.98, bico: 'gancho_pequeno' }}
    enfeite={<circle cx="63" cy="40" r="4.4" fill="#e0764a" />}>
    <g><path d="M 52 25 C 47 15 49 6 56 1 C 54 9 57 17 61 23 Z" fill="#ecd85a" /><path d="M 56 24 C 54 15 58 8 63 5 C 60 12 62 18 64 24 Z" fill="#d9c44a" /><ellipse cx="45" cy="57" rx="3.4" ry="7.5" fill="#efebe4" transform="rotate(12 45 57)" /></g>
  </Ave>
);
const Canario: DesenhoBicho = () => <Ave p={{ corpo: '#e8c43a', cabeca: '#ecca3e', asa: '#c9a62e', cauda: 'curta', escala: 0.85, bico: 'conico' }} />;

/** Iguana: de perfil, crista de espinhos no dorso, papada sob o queixo, escama redonda na face, rabo comprido anelado. */
const Iguana: DesenhoBicho = () => {
  const c = '#6f9a44', escuro = '#4a6e2c', claro = '#a8c870';
  const espinhos = Array.from({ length: 10 }, (_, k) => { const t = k / 9, x = 64 - t * 40, y = 43 + t * 16; return `L ${x.toFixed(1)} ${(y - 6 + t * 2).toFixed(1)} L ${(x - 2).toFixed(1)} ${(y + 1).toFixed(1)}`; }).join(' ');
  return (
    <g>
      <Sombra y={92} rx={40} />
      <path d="M 26 66 C 8 68 4 90 24 92 C 46 95 72 90 94 80 L 94 85 C 72 96 44 100 22 98 C 0 96 2 64 26 62 Z" fill={c} />
      <path d="M 30 93 l 2 5 M 44 93 l 2 5 M 58 90 l 2 5 M 72 86 l 2 5 M 13 82 l -5 2" stroke={escuro} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 22 66 C 30 54 50 50 64 52 L 66 64 C 52 70 36 72 22 70 Z" fill={c} />
      <path d={`M 66 44 ${espinhos} L 22 62 Z`} fill={escuro} />
      <path d="M 60 44 C 66 36 80 36 88 44 C 92 48 90 54 84 56 L 64 58 Z" fill={c} />
      <path d="M 66 56 C 67 70 75 74 82 56 Z" fill={claro} stroke={escuro} strokeWidth="0.8" />
      <circle cx="70" cy="50" r="3.8" fill={claro} />
      <path d="M 88 50 L 72 53" stroke={escuro} strokeWidth="1" />
      <Olho x={78} y={44} r={2.2} />
      <path d="M 58 62 L 63 74 L 68 76 M 63 74 L 60 78 M 32 70 L 28 80 L 33 83 M 28 80 L 24 82" stroke={c} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
};

/** Jabuti: casco alto em domo com os escudos marcados, cabeça e patas de coluna com as manchas vermelhas. */
const Jabuti: DesenhoBicho = () => {
  const pele = '#4a3c2c', mancha = '#c8502a', casco = '#3a2e22', areola = '#c9922a';
  return (
    <g>
      <Sombra y={86} rx={40} />
      <rect x="21" y="70" width="11" height="14" rx="4" fill={pele} /><rect x="62" y="70" width="11" height="14" rx="4" fill={pele} />
      <circle cx="25" cy="76" r="1.6" fill={mancha} /><circle cx="28" cy="80" r="1.4" fill={mancha} /><circle cx="66" cy="76" r="1.6" fill={mancha} /><circle cx="69" cy="80" r="1.4" fill={mancha} />
      <path d="M 74 70 C 79 64 83 61 88 61 C 94 61 96 66 94 70 C 92 73 86 73 82 72 L 76 74 Z" fill={pele} />
      <circle cx="86" cy="68" r="1.7" fill={mancha} /><circle cx="91" cy="69" r="1.3" fill={mancha} />
      <Olho x={89} y={64.5} r={1.8} />
      <path d="M 12 74 C 12 44 30 31 47 31 C 64 31 80 44 80 74 Z" fill={casco} />
      <path d="M 12 74 H 80" stroke="#5a4632" strokeWidth="3.5" strokeLinecap="round" />
      {([[46, 41, 7, 5], [32, 50, 6, 5], [60, 50, 6, 5], [46, 57, 7, 5], [22, 64, 5, 4], [36, 66, 5, 4], [56, 66, 5, 4], [70, 64, 5, 4]] as const).map(([x, y, rx, ry], k) => <ellipse key={k} cx={x} cy={y} rx={rx} ry={ry} fill={areola} opacity="0.85" />)}
      <path d="M 38 36 L 39 46 L 53 46 L 55 36 M 39 46 L 25 56 M 53 46 L 67 56 M 39 46 L 39 61 L 53 61 L 53 46 M 39 61 L 29 72 M 53 61 L 63 72 M 25 56 L 15 62 M 67 56 L 77 62" stroke="#1e1812" strokeWidth="1.2" fill="none" opacity="0.6" />
    </g>
  );
};

/** Peixinho-dourado: corpo redondo laranja, cauda dupla em leque. */
const Peixe: DesenhoBicho = () => (
  <g>
    <Aquario />
    <path d="M 66 52 C 76 36 90 34 93 41 C 87 47 87 57 93 63 C 90 70 76 68 66 52 Z" fill="#f0a850" />
    <path d="M 36 40 C 42 27 56 28 60 40 Z" fill="#f0a850" />
    <ellipse cx="47" cy="52" rx="22" ry="15" fill="#e8892a" />
    <path d="M 40 42 Q 35 52 40 62" stroke="#c46a1e" strokeWidth="1.4" fill="none" />
    <path d="M 46 60 C 48 68 54 70 56 64 Z" fill="#f0a850" />
    <Olho x={34} y={49} r={3.2} />
    <path d="M 25.5 54 q 2 1.5 4 0" stroke="#8a4a1a" strokeWidth="1" fill="none" />
  </g>
);
/** Betta: corpo fino, nadadeiras enormes caindo como véu. */
const Betta: DesenhoBicho = ({ semente }) => {
  const c = escolha(['#2f4aa8', '#b8323a', '#6a3fa0', '#2b8a8a'], semente);
  const veu = misturar(c, '#ffffff', 0.18);
  return (
    <g>
      <Aquario />
      <path d="M 58 46 C 72 22 96 30 94 50 C 96 72 74 82 58 56 Z" fill={veu} />
      <path d="M 70 40 L 88 36 M 72 50 L 92 50 M 70 60 L 86 68" stroke={c} strokeWidth="1" opacity="0.6" />
      <path d="M 32 43 C 38 26 56 26 60 44 Z" fill={veu} />
      <path d="M 34 57 C 38 76 56 80 62 56 Z" fill={veu} />
      <ellipse cx="45" cy="50" rx="18" ry="8.5" fill={c} />
      <Olho x={32} y={48.5} r={2.6} />
    </g>
  );
};
const Aquario = () => (
  <g>
    <path d="M 22 100 C 18 90 26 84 22 74 M 30 100 C 34 92 28 86 32 78 M 74 100 C 70 92 78 88 74 80" stroke="#5f8f3a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <circle cx="26" cy="30" r="2.2" fill="none" stroke="#ffffff" strokeWidth="0.9" /><circle cx="21" cy="20" r="1.6" fill="none" stroke="#ffffff" strokeWidth="0.9" />
  </g>
);


/* REWORK 12.2 — os exóticos, cada um com a sua silhueta. */
const Arara: DesenhoBicho = () => (
  <Ave p={{ corpo: '#2f6db3', cabeca: '#2f6db3', asa: '#2a5a96', cauda: 'longa', escala: 1.08, bico: 'gancho' }}
    enfeite={<ellipse cx="64" cy="36" rx="5" ry="3.4" fill="#f4ece0" />}>
    <ellipse cx="54" cy="58" rx="9" ry="12" fill="#e8b830" />
  </Ave>
);
const Furao: DesenhoBicho = ({ semente }) => {
  const c = escolha(['#8a6a4a', '#d9c7a8', '#4a3a2c'], semente);
  return (
    <g>
      <Sombra y={84} rx={40} />
      <path d="M 12 74 C 18 60 40 58 62 62 C 74 64 80 70 84 76 C 70 84 40 84 18 82 Z" fill={c} />
      <path d="M 12 74 C 4 70 2 62 8 58" stroke={c} strokeWidth="6" strokeLinecap="round" fill="none" />
      <ellipse cx="80" cy="66" rx="12" ry="9" fill={c} />
      <path d="M 70 62 C 76 58 86 58 92 64 C 88 70 78 70 70 66 Z" fill="#f2ebe0" />
      <circle cx="74" cy="57" r="3.4" fill={c} /><circle cx="86" cy="57" r="3.4" fill={c} />
      <Olho x={79} y={63} r={1.8} /><Olho x={87} y={63} r={1.8} />
      <circle cx="93" cy="67" r="1.6" fill="#3a2a2a" />
      <path d="M 28 82 v6 M 44 83 v6 M 62 82 v6 M 74 80 v6" stroke={c} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
};
const Ourico: DesenhoBicho = () => (
  <g>
    <Sombra y={84} rx={34} />
    <path d="M 18 82 C 14 56 34 38 58 40 C 76 42 84 58 84 82 Z" fill="#7a6a58" />
    <path d={Array.from({ length: 14 }, (_, k) => { const a = Math.PI * (1.05 + k * 0.065); return `M ${50 + 30 * Math.cos(a)} ${80 + 34 * Math.sin(a)} l ${(-4 * Math.cos(a + 0.4)).toFixed(1)} ${(-6 * Math.sin(a + 0.2) - 3).toFixed(1)}`; }).join(' ')} stroke="#4a3a2c" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M 76 66 C 86 64 94 70 96 78 C 88 82 80 80 74 78 Z" fill="#efe2cc" />
    <Olho x={84} y={70} r={1.8} /><circle cx="96" cy="77" r="1.8" fill="#2b2826" />
  </g>
);
const Lagarto = ({ c, escuro, barba }: { c: string; escuro: string; barba?: boolean }) => (
  <g>
    <Sombra y={88} rx={40} />
    <path d="M 18 76 C 8 78 4 88 20 90 C 40 92 60 88 70 82 L 70 74 C 54 74 34 72 18 76 Z" fill={c} />
    <path d="M 20 72 C 30 62 52 60 68 64 L 70 78 C 54 80 34 80 20 78 Z" fill={c} />
    <path d="M 64 62 C 70 54 84 54 92 62 C 94 68 90 72 82 72 L 66 74 Z" fill={c} />
    {barba && <path d="M 66 72 C 70 80 80 82 86 72 Z" fill={escuro} />}
    <path d="M 30 66 l 4 -4 M 40 64 l 4 -5 M 50 63 l 4 -5 M 60 63 l 3 -4" stroke={escuro} strokeWidth="2" strokeLinecap="round" />
    <Olho x={82} y={62} r={2.2} />
    <path d="M 58 78 L 62 88 L 66 90 M 30 80 L 26 90 L 30 92" stroke={c} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </g>
);
const Gecko: DesenhoBicho = () => (
  <g><Lagarto c="#e8c45a" escuro="#5a4a2a" />
    {[[30, 72], [44, 70], [54, 74], [70, 66], [86, 66], [38, 82], [58, 84]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1.8" fill="#3a2e22" />)}</g>
);
const DragaoBarbudo: DesenhoBicho = () => <Lagarto c="#c9a06a" escuro="#7a5a32" barba />;
const Piton: DesenhoBicho = () => (
  <g>
    <Sombra y={86} rx={38} />
    <path d="M 20 78 C 20 62 44 56 58 64 C 72 72 76 84 60 88 C 44 92 28 88 26 80 C 24 72 40 70 50 74" stroke="#7a5a32" strokeWidth="13" strokeLinecap="round" fill="none" />
    <path d="M 20 78 C 20 62 44 56 58 64 C 72 72 76 84 60 88 C 44 92 28 88 26 80" stroke="#c9a06a" strokeWidth="5" strokeDasharray="6 7" strokeLinecap="round" fill="none" />
    <path d="M 50 74 C 58 70 66 64 74 58 C 80 54 88 54 90 60 C 90 66 82 68 76 66 Z" fill="#7a5a32" />
    <Olho x={84} y={58} r={1.8} />
  </g>
);
const Disco: DesenhoBicho = () => (
  <g>
    <Aquario />
    <circle cx="48" cy="52" r="22" fill="#3a8ec8" />
    <path d="M 34 38 Q 48 52 34 66 M 44 32 Q 58 52 44 72 M 54 31 Q 66 52 54 73" stroke="#e8892a" strokeWidth="2.4" fill="none" opacity="0.8" />
    <path d="M 68 52 L 80 42 L 80 62 Z" fill="#3a8ec8" />
    <Olho x={34} y={50} r={2.8} />
  </g>
);
const Palhaco: DesenhoBicho = () => (
  <g>
    <Aquario />
    <ellipse cx="48" cy="52" rx="22" ry="13" fill="#e8742a" />
    <path d="M 36 40 C 33 48 33 56 36 64 L 41 64 C 38 56 38 48 41 40 Z M 52 39 C 49 47 49 57 52 65 L 57 65 C 54 57 54 47 57 39 Z" fill="#f4f1ea" stroke="#2b2826" strokeWidth="0.8" />
    <path d="M 68 52 C 76 42 86 42 88 48 C 84 52 84 54 88 58 C 86 64 76 62 68 52 Z" fill="#e8742a" stroke="#2b2826" strokeWidth="0.8" />
    <Olho x={30} y={50} r={2.6} />
  </g>
);


/* VIDA 12.8 — a cacatua, o tucano, a jiboia, a raposa-do-deserto e os primatas: cada um com a sua silhueta. */
const Cacatua: DesenhoBicho = () => (
  <Ave p={{ corpo: '#f2efe8', cabeca: '#f4f1ea', asa: '#e2ddd2', cauda: 'curta', escala: 1.06, bico: 'gancho' }}
    enfeite={<circle cx="61" cy="32" r="4" fill="none" stroke="#cfd6dc" strokeWidth="1.4" />}>
    <g data-peca="crista"><path d="M 50 26 C 42 14 44 4 52 0 C 51 9 54 16 58 23 Z" fill="#f0cc3a" /><path d="M 54 24 C 50 12 54 4 61 1 C 58 10 60 17 63 23 Z" fill="#e8c034" /><path d="M 58 23 C 58 13 63 7 70 6 C 65 12 65 18 66 24 Z" fill="#f0cc3a" /></g>
  </Ave>
);
const Tucano: DesenhoBicho = () => (
  <g>
    <path d="M 6 85 H 94" stroke="#7a5a3a" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M 36 70 L 22 98 L 32 98 L 44 76 Z" fill="#1d1a19" />
    <ellipse cx="44" cy="60" rx="15" ry="22" fill="#1f1c1b" transform="rotate(16 44 60)" />
    <path d="M 40 46 C 32 54 32 72 38 80 C 46 74 50 62 48 50 Z" fill="#2b2826" />
    <ellipse cx="50" cy="44" rx="10" ry="8" fill="#f4f1ea" />
    <circle cx="50" cy="33" r="11" fill="#1f1c1b" />
    <path data-peca="bico" d="M 58 27 C 74 24 92 30 96 38 C 86 40 72 42 58 40 Z" fill="#f0902a" />
    <path d="M 58 40 C 72 42 86 40 96 38 C 92 42 78 46 58 43 Z" fill="#e8742a" />
    <path d="M 90 32 C 93 34 95 36 96 38 C 93 37 91 35 90 32 Z" fill="#1f1c1b" />
    <circle cx="54" cy="31" r="4.2" fill="#6fa8d8" />
    <Olho x={54} y={31} r={2} />
    <path d="M 44 79 V 86 M 51 78 V 86" stroke="#4a6ac8" strokeWidth="2" strokeLinecap="round" />
  </g>
);
const Jiboia: DesenhoBicho = () => (
  <g>
    <Sombra y={88} rx={40} />
    <path d="M 16 80 C 14 62 42 58 58 66 C 74 74 78 86 60 90 C 42 94 24 90 24 82 C 24 72 40 72 52 76" stroke="#a88a5a" strokeWidth="14" strokeLinecap="round" fill="none" />
    <path d="M 16 80 C 14 62 42 58 58 66 C 74 74 78 86 60 90 C 42 94 24 90 24 82" stroke="#6e4a2e" strokeWidth="7" strokeDasharray="5 9" strokeLinecap="round" fill="none" />
    <path d="M 52 76 C 60 72 68 64 74 56 C 80 50 90 50 92 56 C 92 64 82 66 76 64 Z" fill="#a88a5a" />
    <path d="M 80 52 L 92 56" stroke="#6e4a2e" strokeWidth="1.4" />
    <Olho x={86} y={55} r={1.8} />
  </g>
);
const RaposaDoDeserto: DesenhoBicho = () => (
  <g>
    <Sombra y={88} rx={30} />
    <path d="M 26 84 C 22 66 34 54 50 54 C 64 54 72 64 72 84 Z" fill="#e3c99a" />
    <path d="M 70 78 C 86 78 94 70 92 60 C 86 68 78 70 70 70 Z" fill="#e3c99a" />
    <path d="M 90 60 C 92 58 94 60 92 64 C 91 63 90 62 90 60 Z" fill="#3a2a22" />
    <path data-peca="orelhas" d="M 34 36 L 22 2 L 46 28 Z M 66 36 L 78 2 L 54 28 Z" fill="#e3c99a" />
    <path d="M 34 32 L 26 10 L 42 28 Z M 66 32 L 74 10 L 58 28 Z" fill="#f3d9d0" />
    <ellipse cx="50" cy="42" rx="17" ry="14" fill="#e8d0a2" />
    <path d="M 40 46 C 44 56 56 56 60 46 C 56 50 44 50 40 46 Z" fill="#f6efe2" />
    <circle cx="50" cy="51" r="2.2" fill={ESCURO} />
    <Olho x={43} y={41} r={2.4} /><Olho x={57} y={41} r={2.4} />
    <path d="M 38 84 v4 M 60 84 v4" stroke="#d9be8c" strokeWidth="5" strokeLinecap="round" />
  </g>
);
const Primata = ({ pelo, rosto, capuz, tufos, cauda }: { pelo: string; rosto: string; capuz?: string; tufos?: boolean; cauda: 'aneis' | 'lisa' }) => (
  <g>
    <path d="M 6 86 H 94" stroke="#7a5a3a" strokeWidth="4.5" strokeLinecap="round" />
    <path d={cauda === 'aneis' ? 'M 62 80 C 84 82 92 66 86 50 C 82 42 74 44 76 52' : 'M 62 80 C 82 84 90 70 86 56'} stroke={pelo} strokeWidth="5" strokeLinecap="round" fill="none" />
    {cauda === 'aneis' && <path d="M 66 81 l 2 -4 M 74 80 l 2 -4 M 82 74 l 3 -3 M 87 64 l 4 -1 M 86 54 l 4 1" stroke={misturar(pelo, '#000000', 0.4)} strokeWidth="2.4" strokeLinecap="round" />}
    <ellipse cx="48" cy="68" rx="18" ry="17" fill={pelo} />
    <path d="M 34 76 C 30 84 34 88 40 86 M 62 76 C 66 84 62 88 56 86" stroke={pelo} strokeWidth="6" strokeLinecap="round" fill="none" />
    <path d="M 36 60 C 30 66 30 74 36 78 M 60 60 C 66 66 66 74 60 78" stroke={misturar(pelo, '#000000', 0.12)} strokeWidth="5" strokeLinecap="round" fill="none" />
    <circle cx="48" cy="38" r="17" fill={pelo} />
    {tufos && <g data-peca="tufos"><path d="M 30 34 C 20 26 18 38 26 44 Z M 66 34 C 76 26 78 38 70 44 Z" fill="#f4f1ea" /></g>}
    {capuz && <path data-peca="capuz" d="M 33 32 C 36 18 60 18 63 32 C 56 26 40 26 33 32 Z" fill={capuz} />}
    <ellipse cx="48" cy="42" rx="11" ry="12" fill={rosto} />
    <Olho x={43.5} y={39} r={2.2} /><Olho x={52.5} y={39} r={2.2} />
    <path d="M 46 47 q 2 1.6 4 0" stroke={ESCURO} strokeWidth="1" fill="none" />
  </g>
);
const MacacoPrego: DesenhoBicho = () => <Primata pelo="#7a5638" rosto="#d9b48a" capuz="#2f2419" cauda="lisa" />;
const Sagui: DesenhoBicho = () => <g transform="translate(50 86) scale(0.86) translate(-50 -86)"><Primata pelo="#8b8478" rosto="#d8c6ae" tufos cauda="aneis" /></g>;

const DESENHO_PET: Record<string, DesenhoBicho> = {
  cachorro: Cao, gato: Gato, hamster: Hamster, porquinho: Porquinho, coelho: Coelho, chinchila: Chinchila,
  papagaio: Papagaio, periquito: Periquito, calopsita: Calopsita, canario: Canario, iguana: Iguana, jabuti: Jabuti, peixe: Peixe, betta: Betta,
  arara: Arara, furao: Furao, ourico: Ourico, gecko: Gecko, dragao_barbudo: DragaoBarbudo, piton_bola: Piton, acara_disco: Disco, peixe_palhaco: Palhaco,
  cacatua: Cacatua, tucano: Tucano, jiboia: Jiboia, raposa_do_deserto: RaposaDoDeserto, macaco_prego: MacacoPrego, sagui: Sagui
};
