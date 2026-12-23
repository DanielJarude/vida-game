/**
 * VIDA 66 — OS CAMINHÕES E OS ÔNIBUS NO DESENHO, na mesma língua dos carros (`nucleo`: massa, vidro, metal, pneu, luz) e
 * virados para o mesmo lado. O que separa um do outro é o que se vê na estrada:
 *
 *   leve        cabine baixa e baú curto, um eixo atrás
 *   toco        cabine alta e carroceria de madeira, um eixo atrás
 *   truck       cabine alta e baú comprido, dois eixos atrás
 *   carreta     o cavalo mecânico, o engate à vista e o semirreboque de três eixos
 *   van         o bico curto e inclinado, a porta de correr
 *   micro       o ônibus pequeno: uma porta, seis janelas
 *   urbano      duas portas largas, as janelas grandes, o letreiro da linha
 *   rodoviario  alto, as janelas em cima e as portas do bagageiro embaixo
 *
 * O de antes de 1980 é o de antes: o caminhão bicudo (o motor na frente da cabine) e o ônibus de cantos redondos.
 */
import type { Carroceria57 } from '../../motor/dados57/pesados57';
import { cantos, circulo, escurecer, hash, lembrar, ret, valida, type Amostra, type Peca } from './nucleo';

const CHAO = 122, BRANCO = '#efece5', PRETO = '#2b2826', CHASSI = '#4b4845', MADEIRA = '#a9794a', LUZ = '#f2ead2', LANTERNA = '#c8372d';
/** O comprimento de cada um no quadro de 240 (a carreta ocupa o quadro inteiro). */
export const COMPRIMENTO66: Record<Carroceria57, number> = { leve: 124, toco: 152, truck: 184, carreta: 232, van: 116, micro: 144, urbano: 196, rodoviario: 220 };
const GENTE: readonly Carroceria57[] = ['van', 'micro', 'urbano', 'rodoviario'];
/** A faixa do baú e do ônibus: branca sobre branco sumiria. */
const faixaDe = (cor: string) => (cor === BRANCO ? '#7d8a94' : cor);
/** As cores de fábrica (sem semente, a primeira de cada tipo). */
const CORES66 = ['#b8352b', '#2c5c9e', '#efece5', '#2f7a4d', '#d8902a', '#5d6a75'];
const DE_VITRINE: Record<Carroceria57, string> = { leve: '#efece5', toco: '#2c5c9e', truck: '#b8352b', carreta: '#d8902a', van: '#efece5', micro: '#2f7a4d', urbano: '#b8352b', rodoviario: '#2c5c9e' };
export const corDoPesado66 = (modelo: Carroceria57, semente?: string) => (semente ? CORES66[hash(semente) % CORES66.length] : DE_VITRINE[modelo]);

const roda = (cx: number, r: number): Peca => ({ tipo: 'pneu', cx, cy: CHAO - r, r, aro: 'calota', marca: 'roda' });

/** A cabine, com a frente em `x1`: a cara chata de hoje ou o bico de antes. */
function cabine(x1: number, topo: number, larg: number, cor: string, antigo: boolean): Peca[] {
  const base = CHAO - 11, atras = x1 - larg, vidroY = topo + 7, vidroB = topo + 25;
  if (antigo) {
    const pb = x1 - 25;
    return [
      { tipo: 'massa', d: cantos([[atras - 4, topo + 6, 6], [pb - 6, topo + 6, 7], [pb, vidroB + 4, 2], [x1 - 5, vidroB + 8, 8], [x1, base - 6, 4], [x1, base, 2], [atras - 4, base, 2]]), cor, marca: 'cabine' },
      { tipo: 'vidro', d: cantos([[atras + 2, vidroY + 6, 2], [pb - 9, vidroY + 6, 2], [pb - 5, vidroB + 3, 1], [atras + 2, vidroB + 3, 1]]), claro: true, marca: 'janela' },
      { tipo: 'massa', d: cantos([[x1 - 27, base, 2], [x1 - 22, base - 14, 6], [x1 - 6, base - 14, 6], [x1 + 1, base - 1, 2]]), cor: escurecer(cor, 0.18), marca: 'paralama' },
      { tipo: 'linha', d: `M${x1 - 19} ${vidroB + 12}h12M${x1 - 19} ${vidroB + 16}h13`, larg: 1, marca: 'respiro' },
      { tipo: 'luz', d: circulo(x1 - 2, base - 15, 3), cor: LUZ, marca: 'farol' },
      { tipo: 'metal', d: ret(x1 - 4, base - 3, 7, 5, 1), cor: '#d9d6d0', marca: 'para-choque' }
    ];
  }
  return [
    { tipo: 'massa', d: cantos([[atras, topo, 4], [x1 - 7, topo, 7], [x1, vidroB, 4], [x1 + 1, base, 3], [atras, base, 2]]), cor, marca: 'cabine' },
    // O para-brisa de lado (a faixa na frente) e a janela da porta.
    { tipo: 'vidro', d: cantos([[x1 - 9, vidroY - 2, 2], [x1 - 6, vidroY - 1, 2], [x1 - 1, vidroB, 1], [x1 - 9, vidroB, 1]]), marca: 'para-brisa' },
    { tipo: 'vidro', d: cantos([[atras + 8, vidroY, 2], [x1 - 13, vidroY, 2], [x1 - 13, vidroB, 1], [atras + 8, vidroB, 2]]), claro: true, marca: 'janela' },
    { tipo: 'linha', d: `M${atras + 6} ${vidroY - 3}V${base - 14}M${x1 - 11} ${vidroY - 3}V${base - 14}M${atras + 9} ${vidroB + 7}h5`, larg: 0.9, marca: 'porta' },
    { tipo: 'massa', d: ret(x1 - 2, vidroY + 1, 3.4, 13, 1.5), cor: PRETO, marca: 'retrovisor' },
    { tipo: 'massa', d: ret(x1 - 12, base - 6, 15, 8, 2), cor: escurecer(cor, 0.35), marca: 'para-choque' },
    { tipo: 'luz', d: ret(x1 - 5, base - 11, 6, 4.4, 1.4), cor: LUZ, marca: 'farol' },
    { tipo: 'metal', d: ret(atras + 3, base - 3, 9, 3, 1), cor: '#8d8983', marca: 'degrau' }
  ];
}

function bau(x0: number, x1: number, topo: number, base: number, cor: string): Peca[] {
  return [
    { tipo: 'massa', d: ret(x0, topo, x1 - x0, base - topo, 1.6), cor: BRANCO, marca: 'bau' },
    { tipo: 'massa', d: ret(x0 + 1, topo + (base - topo) * 0.56, x1 - x0 - 2, 6, 0.5), cor: faixaDe(cor), semVolume: true, marca: 'faixa' },
    { tipo: 'linha', d: Array.from({ length: Math.floor((x1 - x0) / 14) - 1 }, (_, k) => `M${x0 + 14 * (k + 1)} ${topo + 3}V${base - 3}`).join(''), larg: 0.6, fino: true, marca: 'nervuras' },
    { tipo: 'luz', d: ret(x0 - 1, base - 6, 2.4, 5, 0.6), cor: LANTERNA, marca: 'lanterna' }
  ];
}
function carroceriaDeMadeira(x0: number, x1: number, topo: number, base: number): Peca[] {
  const n = Math.max(3, Math.round((x1 - x0) / 17)), passo = (x1 - x0) / n;
  return [
    { tipo: 'massa', d: ret(x0, topo, x1 - x0, base - topo, 1), cor: MADEIRA, marca: 'carroceria' },
    { tipo: 'linha', d: [1, 2, 3].map(k => `M${x0 + 1} ${topo + ((base - topo) / 4) * k}H${x1 - 1}`).join(''), larg: 0.9, cor: '#6f4c2a', marca: 'tabuas' },
    { tipo: 'metal', d: Array.from({ length: n + 1 }, (_, k) => ret(x0 + passo * k - 1.2, topo - 2, 2.4, base - topo + 2, 0.4)).join(''), cor: '#6d5a48', marca: 'fueiros' },
    { tipo: 'luz', d: ret(x0 - 1, base - 5, 2.4, 4.4, 0.6), cor: LANTERNA, marca: 'lanterna' }
  ];
}

function caminhao(c: Carroceria57, cor: string, antigo: boolean): Peca[] {
  const L = COMPRIMENTO66[c], x0 = 120 - L / 2, x1 = 120 + L / 2;
  const leve = c === 'leve', r = leve ? 9.5 : 11.5, base = CHAO - 15;
  const topo = leve ? 62 : 48, larg = leve ? 34 : 38;
  const tras = x1 - larg - 5, chassi: Peca = { tipo: 'metal', d: ret(x0 + 2, base, L - 12, 5, 1), cor: CHASSI, marca: 'chassi' };
  const eixoD = x1 - (antigo ? 14 : 17);
  if (c === 'carreta') {
    const fimSemi = x1 - larg - 9, inicio = x1 - larg - 30;
    return [
      { tipo: 'metal', d: ret(inicio, base, 64, 5, 1), cor: CHASSI, marca: 'chassi' },
      { tipo: 'metal', d: ret(x0 + 2, base - 2, fimSemi - x0 - 14, 4, 1), cor: CHASSI, marca: 'chassi-semirreboque' },
      ...bau(x0, fimSemi, 38, base - 2, cor),
      // O engate (a quinta roda) e as mangueiras entre o cavalo e o semirreboque; os pés de apoio.
      { tipo: 'metal', d: ret(fimSemi - 24, base - 2, 14, 4, 1), cor: '#8d8983', marca: 'engate' },
      { tipo: 'linha', d: `M${fimSemi} 76q4 8 9 2M${fimSemi} 82q4 8 9 2`, larg: 1.2, cor: LANTERNA, marca: 'mangueiras' },
      { tipo: 'metal', d: ret(fimSemi - 46, base + 1, 3, 13, 0.6), cor: '#8d8983', marca: 'pe-de-apoio' },
      { tipo: 'metal', d: ret(x1 - larg - 2, 40, 3, 60, 1), cor: '#c9c4bb', marca: 'escapamento' },
      ...cabine(x1, topo, larg, cor, antigo),
      ...[x0 + 20, x0 + 45, x0 + 70, fimSemi - 22, fimSemi + 2, eixoD].map(x => roda(x, r))
    ];
  }
  return [
    chassi,
    ...(c === 'toco' ? carroceriaDeMadeira(x0, tras, 74, base) : bau(x0, tras, leve ? 56 : 42, base, cor)),
    ...(c === 'toco' ? [] : [{ tipo: 'metal' as const, d: ret(x1 - larg - 30, base + 5, 20, 6, 2), cor: '#8d8983', marca: 'tanque' }]),
    ...cabine(x1, topo, larg, cor, antigo),
    ...(c === 'truck' ? [x0 + 22, x0 + 47] : [x0 + (leve ? 22 : 30)]).map(x => roda(x, r)), roda(eixoD, r)
  ];
}

function deGente(c: Carroceria57, cor: string, antigo: boolean): Peca[] {
  const L = COMPRIMENTO66[c], x0 = 120 - L / 2, x1 = 120 + L / 2, base = CHAO - 9;
  if (c === 'van') {
    const topo = 72;
    return [
      { tipo: 'massa', d: cantos([[x0, topo, 6], [x1 - 34, topo, 8], [x1 - 17, topo + 21, 4], [x1, topo + 27, 6], [x1 + 1, base, 4], [x0, base, 3]]), cor, marca: 'carroceria' },
      ...[0, 1, 2].map(k => ({ tipo: 'vidro' as const, d: ret(x0 + 6 + k * 24, topo + 6, 21, 14, 2), claro: true, marca: 'janela' })),
      { tipo: 'vidro', d: cantos([[x1 - 36, topo + 5, 2], [x1 - 32, topo + 5, 3], [x1 - 20, topo + 20, 1], [x1 - 36, topo + 20, 1]]), marca: 'para-brisa' },
      { tipo: 'linha', d: `M${x0 + 51} ${topo + 4}V${base - 4}M${x0 + 76} ${topo + 4}V${base - 4}M${x0 + 24} ${topo + 24}H${x0 + 76}M${x1 - 37} ${topo + 4}V${base - 4}`, larg: 0.9, marca: 'porta-de-correr' },
      { tipo: 'massa', d: ret(x1 - 26, topo + 15, 4, 8, 1.6), cor: PRETO, marca: 'retrovisor' },
      { tipo: 'massa', d: ret(x1 - 16, base - 6, 18, 6, 2), cor: '#4a4743', semVolume: true, marca: 'para-choque' },
      { tipo: 'luz', d: ret(x1 - 7, topo + 30, 7, 4, 1.5), cor: LUZ, marca: 'farol' }, { tipo: 'luz', d: ret(x0 - 0.6, topo + 20, 2.6, 9, 1), cor: LANTERNA, marca: 'lanterna' },
      roda(x0 + 22, 9), roda(x1 - 20, 9)
    ];
  }
  const alto = c === 'rodoviario', topo = alto ? 46 : c === 'micro' ? 66 : 57, canto = antigo ? 14 : 5;
  const jan = alto ? [topo + 7, 19] : [topo + 8, 17];
  const portas = c === 'urbano' ? [x1 - 30, x0 + L * 0.44] : [x1 - 30];
  const n = c === 'micro' ? 5 : c === 'urbano' ? 8 : 8, ini = x0 + 7, fim = x1 - 34, passo = (fim - ini) / n;
  const janelas = Array.from({ length: n }, (_, k) => ini + passo * k).filter(x => alto || !portas.slice(1).some(p => x + passo > p - 1 && x < p + 17));
  return [
    { tipo: 'massa', d: cantos([[x0, topo, canto], [x1 - 3, topo, canto + 2], [x1 + 1, topo + 28, 5], [x1 + 1, base, 4], [x0, base, 4]]), cor: BRANCO, marca: 'carroceria' },
    { tipo: 'massa', d: cantos([[x0 + 0.5, jan[0] + jan[1] + 5, 0], [x1, jan[0] + jan[1] + 5, 0], [x1, jan[0] + jan[1] + (alto ? 13 : 12), 0], [x0 + 0.5, jan[0] + jan[1] + (alto ? 20 : 16), 0]]), cor: faixaDe(cor), semVolume: true, marca: 'faixa' },
    ...janelas.map(x => ({ tipo: 'vidro' as const, d: ret(x, jan[0], passo - 2.4, jan[1], antigo ? 4 : 1.6), claro: !alto, marca: 'janela' })),
    { tipo: 'vidro', d: cantos([[x1 - 10, topo + 5, 3], [x1 - 5, topo + 6, 4], [x1 - 0.5, topo + 28, 1], [x1 - 10, topo + 28, 1]]), marca: 'para-brisa' },
    // As portas do bagageiro (o rodoviário); o letreiro da linha (o urbano).
    ...(alto ? [{ tipo: 'linha' as const, d: Array.from({ length: 4 }, (_, k) => ret(x0 + 50 + k * 27, base - 23, 25, 17, 1)).join(''), larg: 0.9, marca: 'bagageiro' }] : []),
    ...(c === 'urbano' ? [{ tipo: 'massa' as const, d: ret(x1 - 52, topo + 1.6, 20, 5, 1), cor: PRETO, semVolume: true, marca: 'letreiro' }, { tipo: 'linha' as const, d: `M${x1 - 49} ${topo + 4}h13`, larg: 1.6, cor: '#f0a83a', marca: 'linha-acesa' }] : []),
    ...portas.flatMap(p => [{ tipo: 'vidro' as const, d: ret(p, topo + 9, 16, base - topo - 12, 1.6), marca: 'porta' }, { tipo: 'linha' as const, d: `M${p + 8} ${topo + 10}V${base - 4}`, larg: 1.2, cor: '#c9c4bb', marca: 'folha-da-porta' }]),
    { tipo: 'massa', d: ret(x1 - 1, topo + 8, 4, 12, 1.8), cor: PRETO, marca: 'retrovisor' },
    { tipo: 'massa', d: ret(x1 - 12, base - 5, 14, 6, 2), cor: '#4a4743', semVolume: true, marca: 'para-choque' },
    { tipo: 'luz', d: antigo ? circulo(x1 - 3, base - 11, 3) : ret(x1 - 6, base - 13, 6.4, 5, 1.6), cor: LUZ, marca: 'farol' }, { tipo: 'luz', d: ret(x0 - 0.6, base - 20, 2.6, 9, 1), cor: LANTERNA, marca: 'lanterna' },
    ...(alto ? [x0 + 28, x0 + 51] : [x0 + (c === 'micro' ? 26 : 36)]).map(x => roda(x, c === 'micro' ? 9.5 : 11)), roda(x1 - (c === 'micro' ? 40 : 46), c === 'micro' ? 9.5 : 11)
  ];
}

const DESENHOS = lembrar<Amostra>(80);
/** O desenho de um caminhão, van ou ônibus: o tipo, a cor e o ano em que foi feito. */
export function amostraDoPesado66(modelo: Carroceria57, cor?: string, anoFab?: number): Amostra {
  const antigo = anoFab !== undefined && anoFab < 1980 && modelo !== 'van', tinta = valida(cor, DE_VITRINE[modelo]);
  return DESENHOS(`${modelo}|${tinta}|${antigo}`, () => ({
    vb: [240, 132], chao: CHAO, sombra: [120, COMPRIMENTO66[modelo] / 2 - 2],
    pecas: GENTE.includes(modelo) ? deGente(modelo, tinta, antigo) : caminhao(modelo, tinta, antigo)
  }));
}
