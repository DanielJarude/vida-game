/**
 * VIDA 66 · os tipos novos no desenho: o motorhome (a van convertida e a casa montada, com a cama por cima da cabine), o
 * quadriciclo (os quatro pneus de cravo, visto de lado: dois), o patinete elétrico (a prancha, a coluna alta, a roda
 * miúda), o barco de pesca (o de alumínio, baixo, com as varas; a traineira de madeira, com a casa de leme) e o catamarã
 * (os dois cascos, o salão no meio, o mastro).
 */
import { cantos, circulo, elipse, escurecer, membro, ret, suave, type Amostra, type Peca } from './nucleo';

const BRANCO = '#efece5', PRETO = '#2b2826', CINZA = '#8d8983', COURO = '#2f2a27', LUZ = '#f2ead2', MADEIRA = '#a9794a';
const CHAO = 122, AGUA = 110;
const agua: Peca = { tipo: 'linha', d: `M4 ${AGUA + 6}q8 -3 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0`, larg: 1.4, cor: '#6f93ad', marca: 'agua' };

/** O que vira casa por cima do desenho da van (a frente fica à direita; as rodas e o para-choque continuam os dela). */
export function comCasa66(a: Amostra, cor: string, montada: boolean): Amostra {
  const casa: Peca[] = montada ? [
    // A casa montada: o módulo branco e alto, que avança por cima da cabine.
    { tipo: 'massa', d: cantos([[4, 8, 5], [196, 8, 8], [208, 34, 5], [160, 38, 3], [160, 88, 2], [4, 88, 3]]), cor: BRANCO, marca: 'casa' },
    { tipo: 'massa', d: cantos([[4.6, 66, 0], [159.4, 58, 0], [159.4, 65, 0], [4.6, 76, 0]]), cor, semVolume: true, marca: 'faixa' },
    { tipo: 'vidro', d: ret(172, 17, 22, 10, 2), claro: true, marca: 'janela-da-cama' },
    { tipo: 'vidro', d: ret(102, 24, 34, 18, 3), claro: true, marca: 'janela' }, { tipo: 'vidro', d: ret(14, 24, 34, 18, 3), claro: true, marca: 'janela' },
    { tipo: 'massa', d: ret(64, 21, 25, 65, 2), cor: '#e2ddd2', marca: 'porta-da-casa' }, { tipo: 'vidro', d: ret(68, 26, 17, 17, 2), claro: true },
    { tipo: 'metal', d: ret(12, 13, 140, 4, 1.8), cor: '#5d6a75', marca: 'toldo' },
    { tipo: 'massa', d: ret(98, 1, 34, 7, 3), cor: '#dcd8ce', marca: 'ar-condicionado' }, { tipo: 'metal', d: ret(24, 4, 46, 4, 1), cor: '#2f3f5a', marca: 'placa-solar' }
  ] : [
    // A van convertida: a lateral fechada, as janelas da casa, a porta de correr, o toldo recolhido e o ar no teto.
    { tipo: 'massa', d: cantos([[9, 22, 6], [122, 22, 1], [122, 66, 1], [8, 66, 2]]), cor: BRANCO, semVolume: true, semContorno: true, marca: 'casa' },
    { tipo: 'vidro', d: ret(22, 32, 36, 17, 4), claro: true, marca: 'janela' }, { tipo: 'vidro', d: ret(80, 32, 34, 17, 4), claro: true, marca: 'janela' },
    { tipo: 'linha', d: 'M70 26V92M122 26V92', larg: 0.9, marca: 'porta-de-correr' },
    { tipo: 'massa', d: cantos([[9, 66, 1], [150, 58, 1], [156, 64, 1], [8, 76, 1]]), cor, semVolume: true, marca: 'faixa' },
    { tipo: 'metal', d: ret(18, 23, 102, 5, 2), cor: '#5d6a75', marca: 'toldo' },
    { tipo: 'massa', d: ret(52, 11, 36, 8, 3), cor: '#dcd8ce', marca: 'ar-condicionado' }
  ];
  return { ...a, pecas: [...a.pecas, ...casa] };
}

const cravo = (cx: number, r: number): Peca => ({ tipo: 'pneu', cx, cy: CHAO - r, r, aro: 'cravos', marca: 'roda' });

export function quadriciclo66(cor: string, versaoId?: string): Amostra {
  const forte = versaoId === 'canam_outlander', r = forte ? 25 : 23;
  return {
    vb: [240, 132], chao: CHAO, sombra: [122, 84],
    pecas: [
      { tipo: 'metal', d: membro([[72, CHAO - r], [112, 86], [172, CHAO - r]], [7, 9, 7]), cor: '#4a4743', marca: 'chassi' },
      { tipo: 'massa', d: cantos([[96, 74, 4], [142, 74, 4], [146, 98, 6], [92, 98, 6]]), cor: '#5d5a56', marca: 'motor' },
      cravo(66, r), cravo(178, r),
      // Os para-lamas largos sobre as rodas, o corpo no meio, o banco e o tanque.
      { tipo: 'massa', d: suave([[30, 76], [44, 56], [92, 56], [106, 74], [94, 80], [78, 68], [52, 68], [38, 82]], true, 0.35), cor, marca: 'carroceria' },
      { tipo: 'massa', d: suave([[140, 74], [152, 54], [196, 54], [212, 74], [204, 82], [190, 68], [164, 68], [148, 80]], true, 0.35), cor, marca: 'para-lama' },
      { tipo: 'massa', d: suave([[104, 66], [118, 50], [150, 48], [158, 60], [140, 74], [108, 76]], true, 0.35), cor: escurecer(cor, 0.14), marca: 'tanque' },
      { tipo: 'massa', d: suave([[58, 52], [74, 44], [112, 46], [120, 54], [104, 60], [62, 58]], true, 0.4), cor: COURO, marca: 'banco' },
      { tipo: 'metal', d: membro([[158, 60], [150, 30]], [5, 4]), cor: PRETO, marca: 'coluna' },
      { tipo: 'linha', d: 'M138 30l14 -3l10 4', larg: 3.4, cor: PRETO, marca: 'guidao' },
      { tipo: 'metal', d: ret(28, 50, 40, 3, 1) + ret(172, 48, 40, 3, 1) + ret(34, 50, 2.4, 9, 1) + ret(204, 48, 2.4, 9, 1), cor: '#3a3733', marca: 'grade' },
      { tipo: 'luz', d: ret(202, 60, 9, 7, 2), cor: LUZ, marca: 'farol' }, { tipo: 'luz', d: ret(29, 64, 5, 5, 1.4), cor: '#c8372d', marca: 'lanterna' },
      ...(forte ? [{ tipo: 'metal' as const, d: membro([[196, 90], [214, 84], [214, 70]], [4, 4, 4]), cor: '#3a3733', marca: 'para-choque' }, { tipo: 'massa' as const, d: cantos([[148, 30, 2], [164, 26, 3], [166, 42, 3], [156, 46, 2]]), cor: PRETO, marca: 'painel' }] : [])
    ]
  };
}

export function patinete66(cor: string, versaoId?: string): Amostra {
  const longo = versaoId === 'segway_g2', r = longo ? 14 : 12, eT = 62, eD = 184, cy = CHAO - r, deck = CHAO - r - 3;
  return {
    vb: [240, 132], chao: CHAO, sombra: [122, 72],
    pecas: [
      { tipo: 'pneu', cx: eT, cy, r, aro: 'calota', marca: 'roda' }, { tipo: 'pneu', cx: eD, cy, r, aro: 'calota', marca: 'roda' },
      { tipo: 'massa', d: suave([[eT - 18, cy - 6], [eT - 6, cy - r - 5], [eT + 14, cy - r], [eT + 18, cy - 2]], true, 0.35), cor: '#3a3733', marca: 'para-lama' },
      { tipo: 'massa', d: cantos([[eT + 10, deck - 6, 3], [164, deck - 6, 3], [172, deck + (longo ? 7 : 4), 4], [eT + 14, deck + (longo ? 8 : 5), 4]]), cor: '#34383c', marca: 'prancha' },
      { tipo: 'massa', d: ret(eT + 14, deck - 8, 88, 3, 1), cor, semVolume: true, marca: 'lixa' },
      { tipo: 'massa', d: membro([[160, deck], [178, deck - 12]], [8, 8]), cor: '#34383c', semVolume: true },
      { tipo: 'massa', d: membro([[eD - 2, cy - 4], [168, 20]], [longo ? 8 : 6.5, 5.5]), cor: '#34383c', marca: 'coluna' },
      { tipo: 'massa', d: membro([[178, 74], [174, 48]], [2.6, 2.6]), cor, semVolume: true, marca: 'filete' },
      { tipo: 'linha', d: 'M152 20l22 -3', larg: 4, cor: PRETO, marca: 'guidao' },
      { tipo: 'luz', d: circulo(173, 27, 3), cor: LUZ, marca: 'farol' }, { tipo: 'luz', d: ret(eT - 17, cy - 9, 4, 4, 1), cor: '#c8372d', marca: 'lanterna' }
    ]
  };
}

export function barcoDePesca66(cor: string, versaoId?: string): Amostra {
  if (versaoId === 'traineira_8m') return {
    vb: [240, 132], pecas: [
      { tipo: 'metal', d: membro([[112, 74], [112, 12]], [4, 2.4]), cor: MADEIRA, marca: 'mastro' }, { tipo: 'linha', d: 'M112 16L30 66M112 16L206 62', larg: 0.9, marca: 'cabos' },
      { tipo: 'massa', d: suave([[18, 74], [60, 80], [150, 78], [204, 66], [224, 56], [206, 100], [188, 114], [40, 114], [24, 100]], true, 0.28), cor, marca: 'casco' },
      { tipo: 'linha', d: 'M22 82Q110 92 216 68M24 92Q110 102 212 82', larg: 0.9, marca: 'tabuas' },
      { tipo: 'massa', d: cantos([[120, 40, 3], [168, 40, 3], [172, 78, 1], [116, 80, 1]]), cor: BRANCO, marca: 'casa-de-leme' },
      { tipo: 'massa', d: ret(114, 36, 60, 5, 2), cor: escurecer(cor, 0.25), marca: 'teto' },
      { tipo: 'vidro', d: ret(148, 47, 17, 12, 1.5), claro: true, marca: 'janela' }, { tipo: 'vidro', d: ret(126, 47, 14, 12, 1.5), claro: true, marca: 'janela' },
      { tipo: 'massa', d: suave([[44, 80], [50, 66], [80, 64], [90, 80]], true, 0.4), cor: '#5f8f86', marca: 'rede' }, { tipo: 'massa', d: circulo(190, 76, 5), cor: '#d8902a', marca: 'boia' },
      agua
    ]
  };
  return {
    vb: [240, 132], pecas: [
      { tipo: 'linha', d: 'M70 88L36 22M92 88L74 16', larg: 1.8, cor: '#6d4a2a', marca: 'varas' }, { tipo: 'linha', d: 'M36 22Q16 60 10 112M74 16Q52 60 46 112', larg: 0.6, marca: 'linhas-de-pesca' },
      { tipo: 'massa', d: cantos([[34, 86, 2], [176, 84, 4], [214, 72, 5], [196, 112, 8], [40, 114, 3]]), cor, marca: 'casco' },
      { tipo: 'metal', d: cantos([[33, 84, 1], [176, 82, 3], [215, 70, 3], [214, 75, 3], [176, 87, 3], [33, 89, 1]]), cor: '#c9c6bf', marca: 'borda' },
      { tipo: 'linha', d: 'M60 90V112M92 90V113M124 89V113M156 88V112', larg: 0.8, marca: 'nervuras' },
      { tipo: 'massa', d: ret(84, 76, 24, 8, 2) + ret(136, 75, 24, 8, 2), cor: MADEIRA, marca: 'bancos' },
      { tipo: 'massa', d: cantos([[14, 66, 5], [32, 66, 5], [32, 84, 2], [18, 84, 3]]), cor: PRETO, marca: 'motor' }, { tipo: 'metal', d: ret(22, 84, 6, 30, 1), cor: CINZA, marca: 'rabeta' },
      { tipo: 'massa', d: ret(114, 76, 16, 9, 1.6), cor: '#3d6fa5', marca: 'caixa-termica' },
      agua
    ]
  };
}

export function catamara66(cor: string, versaoId?: string): Amostra {
  const menor = versaoId === 'fp_isla40', x0 = menor ? 26 : 16, x1 = menor ? 212 : 222, m = 128;
  return {
    vb: [240, 132], pecas: [
      { tipo: 'metal', d: ret(m - 1.6, 4, 3.2, 62, 1), cor: '#b9b6b0', marca: 'mastro' },
      { tipo: 'massa', d: `M${m - 3} 7L${m - 3} 58L${x0 + 26} 58Q${x0 + 44} 24 ${m - 3} 7Z`, cor: BRANCO, marca: 'vela' }, { tipo: 'massa', d: `M${m + 3} 12L${x1 - 8} 80L${m + 3} 66Z`, cor: '#e6e2d8', marca: 'buja' },
      // O casco de trás (mais escuro, um pouco acima), a ponte e o casco da frente.
      { tipo: 'massa', d: cantos([[x0 + 12, 84, 3], [x1 - 6, 80, 5], [x1 - 14, 104, 6], [x0 + 18, 104, 4]]), cor: '#c9c5bb', marca: 'casco-de-tras' },
      { tipo: 'massa', d: cantos([[x0 + 30, 82, 3], [x0 + 38, 62, 7], [m + 26, 60, 9], [m + 46, 82, 3]]), cor: BRANCO, marca: 'salao' },
      { tipo: 'vidro', d: cantos([[x0 + 48, 77, 2], [x0 + 52, 67, 3], [m + 22, 66, 4], [m + 34, 77, 2]]), marca: 'janela' },
      { tipo: 'massa', d: cantos([[x0, 86, 3], [x1 - 18, 84, 5], [x1, 80, 4], [x1 - 14, 112, 7], [x0 + 10, 114, 4]]), cor: BRANCO, marca: 'casco' },
      { tipo: 'massa', d: cantos([[x0 + 3, 98, 1], [x1 - 9, 95, 2], [x1 - 12, 101, 2], [x0 + 6, 104, 1]]), cor, semVolume: true, marca: 'faixa' },
      ...Array.from({ length: menor ? 3 : 4 }, (_, k): Peca => ({ tipo: 'vidro', d: elipse(x0 + 44 + k * 30, 91, 7, 2.6), marca: 'escotilha' })),
      { tipo: 'linha', d: `M${x1 - 44} 80V70H${x1 - 8}V78M${x1 - 26} 70V80`, larg: 1, marca: 'guarda-mancebo' },
      agua
    ]
  };
}
