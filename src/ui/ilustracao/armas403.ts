/**
 * VIDA 40.3 — as armas desenhadas (antes, uma silhueta cinza igual para todas). Cada FORMA tem o seu desenho (o revólver
 * com o tambor, a pistola com o ferrolho, a espingarda de bomba com a telha, a de canos sobrepostos, o rifle de alavanca
 * com o aro, a carabina com a luneta...) e as cores vêm do ACABAMENTO escolhido na compra: o metal, a armação, a madeira.
 * Vista de lado, sem detalhe mecânico. Quadro de 160 × 60.
 */
import { cantos, circulo, clarear, escurecer, lembrar, ret, type Amostra, type Peca } from './nucleo';
import { ACABAMENTOS40, ARMAS40, type AcabId40, type ArmaId40 } from '../../motor/dados/armas40';

const VAZIO = '#1d1f22';
const amostra = (pecas: Peca[]): Amostra => ({ vb: [160, 60], pecas });
const guarda = (x: number, y: number, cor: string): Peca => ({ tipo: 'linha', d: `M${x} ${y}q0 9 9 9h6v-8`, larg: 1.6, cor });
const boca = (x: number, y: number, r = 1.3): Peca => ({ tipo: 'massa', d: circulo(x, y, r), cor: VAZIO, semVolume: true });
const brilho = (d: string): Peca => ({ tipo: 'linha', d, larg: 0.8, cor: '#ffffff', fino: true, attrs: { opacity: '0.35' } });

function pistola(metal: string, armacao: string, madeira: string, talas: boolean, longa: boolean): Peca[] {
  const x0 = longa ? 22 : 40;
  return [
    { tipo: 'massa', d: cantos([[x0 + 4, 28, 1], [116, 28, 1], [116, 35, 1], [98, 35, 2], [94, 37, 2], [62, 37, 2], [58, 35, 1], [x0 + 4, 35, 1]]), cor: armacao, marca: 'armacao' },
    { tipo: 'massa', d: cantos([[95, 30, 2], [117, 30, 2], [126, 55, 4], [104, 57, 4]]), cor: armacao, marca: 'empunhadura' },
    ...(talas ? [{ tipo: 'massa' as const, d: cantos([[100, 34, 2], [114, 34, 2], [120, 51, 3], [107, 52, 3]]), cor: madeira, marca: 'talas' }] : []),
    { tipo: 'massa', d: ret(x0, 14, 118 - x0, 14, 2), cor: metal, marca: 'ferrolho' },
    { tipo: 'linha', d: Array.from({ length: 5 }, (_, k) => `M${104 + k * 2.6} 16v10`).join(''), larg: 0.7, cor: escurecer(metal, 0.35), fino: true },
    brilho(`M${x0 + 3} 16.5H112`),
    guarda(76, 36, escurecer(armacao, 0.2)),
    { tipo: 'massa', d: ret(83, 37, 2.5, 6, 1), cor: escurecer(armacao, 0.3), semVolume: true },
    boca(x0 + 2, 21)
  ];
}

function revolver(metal: string, madeira: string, cano: number): Peca[] {
  const x0 = 72 - cano;
  return [
    { tipo: 'massa', d: ret(x0, 16, cano + 4, 8, 1.5), cor: metal, marca: 'cano' },
    { tipo: 'massa', d: ret(x0, 14, 6, 2.5, 1), cor: metal, semVolume: true },
    { tipo: 'massa', d: cantos([[72, 13, 2], [100, 13, 2], [104, 18, 2], [104, 32, 2], [96, 34, 2], [72, 32, 2]]), cor: escurecer(metal, 0.08), marca: 'armacao' },
    { tipo: 'massa', d: ret(74, 14, 22, 17, 5), cor: clarear(metal, 0.06), marca: 'tambor' },
    { tipo: 'linha', d: 'M80 15v15M87 15v15M93 16v13', larg: 0.8, cor: escurecer(metal, 0.4), fino: true },
    { tipo: 'massa', d: cantos([[98, 28, 3], [112, 24, 3], [124, 52, 5], [106, 56, 5]]), cor: madeira, marca: 'cabo' },
    { tipo: 'massa', d: cantos([[100, 10, 1], [106, 12, 1], [104, 16, 1]]), cor: escurecer(metal, 0.2), marca: 'cao' },
    guarda(80, 32, escurecer(metal, 0.25)),
    brilho(`M${x0 + 2} 17.5H70`),
    boca(x0 + 1, 20, 1.6)
  ];
}

function garrucha(metal: string, madeira: string): Peca[] {
  return [
    { tipo: 'massa', d: ret(26, 15, 62, 6, 2), cor: metal, marca: 'cano' },
    { tipo: 'massa', d: ret(26, 21, 62, 6, 2), cor: escurecer(metal, 0.08), marca: 'cano' },
    { tipo: 'massa', d: cantos([[86, 13, 2], [104, 14, 2], [106, 30, 2], [88, 32, 2]]), cor: escurecer(metal, 0.12), marca: 'armacao' },
    { tipo: 'massa', d: cantos([[100, 24, 4], [114, 22, 4], [130, 48, 8], [112, 54, 6]]), cor: madeira, marca: 'cabo' },
    { tipo: 'massa', d: cantos([[92, 9, 1], [97, 11, 1], [95, 15, 1]]), cor: escurecer(metal, 0.25) },
    { tipo: 'massa', d: cantos([[98, 9, 1], [103, 11, 1], [101, 15, 1]]), cor: escurecer(metal, 0.25) },
    boca(27, 18, 1.5), boca(27, 24, 1.5)
  ];
}

/** A coronha das armas longas (o desenho de "pescoço" fino e a soleira). */
const coronha = (x: number, cor: string, reta = false): Peca => ({
  tipo: 'massa', cor, marca: 'coronha',
  d: reta ? cantos([[x, 20, 2], [156, 20, 3], [156, 38, 3], [x + 14, 32, 3], [x, 30, 2]]) : cantos([[x, 21, 2], [x + 12, 22, 3], [156, 25, 3], [157, 43, 3], [148, 43, 3], [x + 10, 31, 4], [x, 30, 2]])
});

function longa(forma: string, metal: string, armacao: string, madeira: string, luneta: boolean): Peca[] {
  switch (forma) {
    case 'bomba': return [
      { tipo: 'massa', d: ret(4, 19, 98, 5, 1.5), cor: metal, marca: 'cano' },
      { tipo: 'massa', d: ret(30, 24.5, 70, 4, 1.5), cor: escurecer(metal, 0.1), marca: 'tubo' },
      { tipo: 'massa', d: ret(40, 23, 34, 8, 3), cor: madeira, marca: 'telha' },
      { tipo: 'linha', d: 'M44 25v4M48 25v4M52 25v4M56 25v4M60 25v4M64 25v4', larg: 0.7, cor: escurecer(madeira, 0.35), fino: true },
      { tipo: 'massa', d: ret(98, 17, 26, 13, 2), cor: metal, marca: 'caixa' },
      coronha(122, madeira), guarda(106, 30, escurecer(metal, 0.25)), brilho('M6 20.2H98'), boca(5, 21.5, 1.6)
    ];
    case 'dupla': return [
      { tipo: 'massa', d: ret(4, 16, 102, 4.5, 1.5), cor: metal, marca: 'cano' },
      { tipo: 'massa', d: ret(4, 20.5, 102, 4.5, 1.5), cor: escurecer(metal, 0.08), marca: 'cano' },
      { tipo: 'massa', d: ret(58, 24, 32, 6, 3), cor: madeira, marca: 'telha' },
      { tipo: 'massa', d: ret(104, 15, 20, 15, 3), cor: clarear(metal, 0.35), marca: 'caixa' },
      { tipo: 'linha', d: 'M108 19q4 4 10 0M108 24q4 4 10 0', larg: 0.6, cor: escurecer(metal, 0.2), fino: true },
      coronha(122, madeira), guarda(108, 30, escurecer(metal, 0.25)), brilho('M6 17H104'), boca(5, 18, 1.4), boca(5, 22.7, 1.4)
    ];
    case 'simples': return [
      { tipo: 'massa', d: ret(10, 19, 96, 4, 1.5), cor: metal, marca: 'cano' },
      { tipo: 'massa', d: ret(60, 22.5, 36, 5, 2.5), cor: madeira, marca: 'telha' },
      { tipo: 'massa', d: ret(104, 17, 18, 11, 2), cor: metal, marca: 'caixa' },
      { tipo: 'massa', d: cantos([[110, 13, 1], [115, 15, 1], [113, 18, 1]]), cor: escurecer(metal, 0.2) },
      coronha(120, madeira), guarda(108, 28, escurecer(metal, 0.25)), boca(11, 21, 1.3)
    ];
    case 'alavanca': return [
      { tipo: 'massa', d: ret(4, 17, 86, 5, 1.5), cor: metal, marca: 'cano' },
      { tipo: 'massa', d: ret(4, 22, 76, 3.5, 1.5), cor: escurecer(metal, 0.1), marca: 'tubo' },
      { tipo: 'massa', d: ret(46, 21, 32, 7, 3), cor: madeira, marca: 'telha' },
      { tipo: 'massa', d: ret(88, 15, 28, 15, 2.5), cor: armacao, marca: 'caixa' },
      { tipo: 'linha', d: 'M96 30q-2 10 8 12h10q6 0 4-8', larg: 2, cor: escurecer(metal, 0.1), marca: 'alavanca' },
      coronha(114, madeira, true), brilho('M6 18.2H88'), boca(5, 19.5, 1.5)
    ];
    case 'semi': return [
      { tipo: 'massa', d: ret(2, 21, 32, 3.5, 1), cor: escurecer(metal, 0.05), marca: 'cano' },
      { tipo: 'massa', d: ret(30, 17, 50, 11, 2), cor: armacao, marca: 'guarda-mao' },
      { tipo: 'linha', d: 'M34 19H78M34 26H78', larg: 0.6, cor: escurecer(armacao, 0.35), fino: true },
      { tipo: 'massa', d: ret(78, 15, 36, 11, 1.5), cor: metal, marca: 'caixa' },
      { tipo: 'massa', d: ret(84, 8, 14, 6, 2), cor: '#2b2826', marca: 'mira' },
      { tipo: 'vidro', d: circulo(86, 11, 1.8) },
      { tipo: 'massa', d: cantos([[86, 26, 1], [97, 26, 1], [101, 46, 2], [91, 47, 2]]), cor: escurecer(metal, 0.15), marca: 'carregador' },
      { tipo: 'massa', d: cantos([[104, 26, 1], [112, 26, 1], [117, 44, 2], [109, 45, 2]]), cor: armacao, marca: 'empunhadura' },
      { tipo: 'massa', d: ret(114, 17, 14, 5, 1.5), cor: escurecer(metal, 0.1) },
      { tipo: 'massa', d: cantos([[126, 15, 2], [154, 17, 2], [154, 34, 2], [140, 34, 2], [128, 24, 2]]), cor: armacao, marca: 'coronha' },
      guarda(98, 26, escurecer(armacao, 0.3)), boca(3, 22.7, 1.2)
    ];
    case 'pressao': return [
      { tipo: 'massa', d: ret(4, 18, 8, 7, 2), cor: escurecer(metal, 0.15), marca: 'freio' },
      { tipo: 'massa', d: ret(10, 19.5, 82, 4, 1.5), cor: metal, marca: 'cano' },
      { tipo: 'massa', d: ret(88, 17, 30, 9, 3), cor: metal, marca: 'cilindro' },
      coronha(70, madeira), guarda(110, 30, escurecer(metal, 0.25)), boca(5, 21.5, 1)
    ];
    case 'ar_olimpica': return [
      { tipo: 'massa', d: ret(4, 18, 72, 5, 2), cor: metal, marca: 'cano' },
      { tipo: 'massa', d: ret(30, 23, 46, 6, 2), cor: clarear(metal, 0.2), marca: 'cilindro' },
      { tipo: 'massa', d: ret(76, 14, 36, 12, 2), cor: escurecer(metal, 0.2), marca: 'caixa' },
      { tipo: 'massa', d: ret(100, 9, 10, 5, 1.5), cor: '#2b2826', marca: 'mira' },
      { tipo: 'massa', d: cantos([[74, 26, 3], [134, 24, 3], [140, 18, 3], [156, 18, 2], [156, 46, 2], [150, 46, 2], [134, 34, 3], [116, 36, 4], [112, 48, 3], [102, 48, 3], [102, 34, 3], [74, 32, 3]]), cor: armacao, marca: 'coronha' },
      { tipo: 'massa', d: ret(140, 10, 6, 9, 1.5), cor: escurecer(armacao, 0.25), marca: 'apoio' },
      boca(5, 20.5, 1.2)
    ];
    default: { // ferrolho
      return [
        { tipo: 'massa', d: ret(4, 19, 82, 4, 1.5), cor: metal, marca: 'cano' },
        { tipo: 'massa', cor: madeira, marca: 'coronha', d: cantos([[56, 21, 3], [120, 21, 2], [126, 22, 3], [156, 25, 3], [157, 43, 3], [148, 43, 3], [124, 31, 4], [104, 32, 3], [56, 27, 3]]) },
        { tipo: 'massa', d: ret(88, 16, 30, 6, 2), cor: metal, marca: 'caixa' },
        { tipo: 'massa', d: circulo(112, 26, 2.4), cor: escurecer(metal, 0.1), marca: 'ferrolho' },
        { tipo: 'linha', d: 'M110 22l2 4', larg: 1.4, cor: escurecer(metal, 0.1) },
        ...(luneta ? [
          { tipo: 'massa' as const, d: ret(82, 7, 42, 6, 3), cor: '#2b2826', marca: 'luneta' },
          { tipo: 'massa' as const, d: ret(78, 6, 7, 8, 2), cor: '#2b2826' },
          { tipo: 'massa' as const, d: ret(120, 6.5, 6, 7, 2), cor: '#2b2826' },
          { tipo: 'vidro' as const, d: ret(79, 7.5, 2, 5, 1) },
          { tipo: 'linha' as const, d: 'M92 13v3M112 13v3', larg: 1.4, cor: '#2b2826' }
        ] : []),
        guarda(106, 31, escurecer(metal, 0.25)), brilho('M6 20.2H86'), boca(5, 21, 1.2)
      ];
    }
  }
}

const cache = lembrar<Amostra>(200);
/** O desenho do modelo no acabamento. */
export function amostraDaArma403(id: ArmaId40, acab?: AcabId40): Amostra {
  const x = ARMAS40[id];
  const a = ACABAMENTOS40[acab ?? x.acabamentos[0]] ?? ACABAMENTOS40.oxidado;
  return cache(`${id}:${a.id}`, () => {
    switch (x.forma) {
      case 'pistola': return amostra(pistola(a.metal, a.armacao, a.madeira, !!x.madeira, false));
      case 'pistola_longa': return amostra(pistola(a.metal, a.armacao, '#6b3f22', true, true));
      case 'pistola_ar': return amostra(pistola(a.metal, a.armacao, a.madeira, false, true));
      case 'revolver': return amostra(revolver(a.metal, x.madeira ? a.madeira : '#2b2826', id === 'revolver_357' ? 44 : id === 'revolver_22' ? 38 : 30));
      case 'garrucha': return amostra(garrucha(a.metal, a.madeira));
      default: return amostra(longa(x.forma, a.metal, a.armacao, a.madeira, !!x.luneta));
    }
  });
}
