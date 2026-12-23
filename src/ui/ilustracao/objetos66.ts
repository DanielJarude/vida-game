/**
 * VIDA 66 — os desenhos das quinze coisas novas (`v66/dados/coisas66`), no mesmo quadro e nas mesmas peças de
 * `objetosDaCasa`: 120 × 120, chão em y = 110, a cor do material escolhido, a forma reconhecível antes de ler o nome.
 */
import { cantos, circulo, clarear, elipse, escurecer, membro, ret, suave, type Amostra, type Peca } from './nucleo';

const PRETO = '#2b2826', METAL = '#b8b4ad', BRANCO = '#ece9e4', MADEIRA = '#b9773f', VERDE = '#4f8a4a';
const noChao = (pecas: Peca[], meia = 44, cx = 60): Amostra => ({ vb: [120, 120], chao: 110, sombra: [cx, meia], pecas });
const M = (d: string, cor: string, marca?: string): Peca => ({ tipo: 'massa', d, cor, ...(marca ? { marca } : {}) });
const P = (d: string, cor: string, marca?: string): Peca => ({ tipo: 'massa', d, cor, semVolume: true, ...(marca ? { marca } : {}) });
const Mt = (d: string, marca?: string): Peca => ({ tipo: 'metal', d, cor: METAL, ...(marca ? { marca } : {}) });
const L = (d: string, larg = 0.9, cor?: string): Peca => ({ tipo: 'linha', d, larg, ...(cor ? { cor } : {}) });
const V = (d: string, marca?: string): Peca => ({ tipo: 'vidro', d, ...(marca ? { marca } : {}) });
const Lz = (d: string, cor: string): Peca => ({ tipo: 'luz', d, cor });

export const OBJETOS_66: Record<string, (cor: string) => Amostra> = {
  telescopio: cor => noChao([
    M(membro([[60, 62], [32, 109]], [4, 3]) + membro([[60, 62], [90, 109]], [4, 3]), MADEIRA, 'tripe'), M(membro([[60, 62], [62, 109]], [4, 3]), escurecer(MADEIRA, 0.2)), Mt(ret(54, 54, 12, 12, 3), 'montagem'),
    M(cantos([[24, 64, 2], [92, 14, 2], [102, 28, 2], [34, 78, 2]]), cor, 'tubo'), M(cantos([[88, 14, 1], [97, 8, 2], [109, 25, 2], [100, 31, 1]]), escurecer(cor, 0.3), 'boca'), V(elipse(103, 16.5, 3, 9), 'lente'),
    M(cantos([[14, 72, 2], [25, 65, 1], [31, 74, 1], [21, 81, 2]]), PRETO, 'ocular'), M(cantos([[44, 40, 1], [66, 24, 1], [70, 30, 1], [48, 46, 1]]), PRETO, 'buscador')
  ], 36),
  drone_camera: cor => noChao([
    M(membro([[60, 62], [22, 48]], [6, 4]) + membro([[60, 62], [98, 48]], [6, 4]) + membro([[60, 68], [14, 78]], [6, 4]) + membro([[60, 68], [106, 78]], [6, 4]), escurecer(cor, 0.15), 'bracos'),
    P(elipse(22, 42, 20, 3) + elipse(98, 42, 20, 3), '#8e9aa3', 'helices'), Mt(ret(19, 42, 6, 9, 1) + ret(95, 42, 6, 9, 1)),
    M(suave([[38, 62], [48, 50], [72, 50], [82, 62], [78, 78], [42, 78]], true, 0.4), cor, 'corpo'), P(ret(50, 54, 20, 4, 2), escurecer(cor, 0.35)),
    P(elipse(14, 72, 22, 3.4) + elipse(106, 72, 22, 3.4), '#7d8a94', 'helices'), Mt(ret(11, 72, 6, 9, 1) + ret(103, 72, 6, 9, 1)),
    M(ret(50, 78, 20, 14, 4), PRETO, 'camera'), V(circulo(60, 85, 5), 'lente'), L('M42 78L34 106H46M78 78L86 106H74', 2.4, PRETO), Lz(circulo(44, 68, 2), '#e53935'), Lz(circulo(76, 68, 2), '#66bb6a')
  ], 40),
  impressora_3d: cor => noChao([
    M(ret(16, 92, 88, 16, 3), cor, 'base'), M(ret(20, 14, 8, 80, 2) + ret(92, 14, 8, 80, 2) + ret(20, 12, 80, 8, 2), escurecer(cor, 0.1), 'portico'), Mt(ret(26, 42, 68, 4, 1), 'eixo'),
    M(ret(52, 36, 18, 16, 2), PRETO, 'cabeca'), P(cantos([[57, 52, 0.5], [65, 52, 0.5], [62, 59, 0.5], [60, 59, 0.5]]), '#c9a23a', 'bico'), Mt(ret(32, 88, 56, 5, 1), 'mesa'),
    M(cantos([[50, 88, 1], [72, 88, 1], [72, 72, 0.5], [68, 72, 0.5], [68, 67, 0.5], [64, 67, 0.5], [64, 72, 0.5], [58, 72, 0.5], [58, 60, 0.5], [50, 60, 0.5]]), '#e0843a', 'peca'), L('M50 64h8M50 68h8M50 76h22M50 80h22M50 84h22', 0.5),
    M(circulo(104, 30, 13), '#e0843a', 'carretel'), P(circulo(104, 30, 5), PRETO), L('M96 20C84 4 66 14 61 36', 1.2, '#e0843a'), V(ret(24, 96, 22, 8, 1)), Lz(circulo(92, 100, 2.4), '#66bb6a')
  ], 48),
  maquina_costura: cor => noChao([
    M(ret(6, 92, 108, 16, 3), MADEIRA, 'base'), M(ret(14, 84, 92, 9, 2), escurecer(cor, 0.12), 'leito'),
    M(suave([[24, 34], [40, 26], [88, 28], [102, 36], [102, 84], [80, 84], [80, 56], [42, 54], [40, 64], [24, 64]], true, 0.18), cor, 'corpo'), M(circulo(104, 48, 10), escurecer(cor, 0.25), 'volante'), Mt(circulo(104, 48, 4)),
    Mt(ret(30, 64, 4, 13, 1), 'agulha'), L('M32 76V86', 1.4, METAL), Mt(ret(26, 78, 12, 3, 1), 'calcador'), M(ret(66, 12, 12, 15, 2), '#c8372d', 'linha'), Mt(ret(70, 8, 4, 5, 1)), L('M66 18C48 10 40 18 33 28V64', 0.8, '#c8372d'),
    P(cantos([[4, 80, 2], [50, 82, 1], [48, 86, 1], [22, 87, 1], [18, 106, 2], [2, 104, 2]]), '#7fa8c9', 'tecido'), P(circulo(90, 44, 4), escurecer(cor, 0.35))
  ], 54),
  batedeira: cor => noChao([
    M(cantos([[18, 102, 4], [92, 102, 4], [96, 109, 2], [14, 109, 2]]), escurecer(cor, 0.12), 'base'), M(suave([[74, 104], [72, 60], [78, 44], [98, 44], [100, 70], [92, 104]], true, 0.3), cor, 'coluna'),
    M(suave([[22, 40], [30, 26], [70, 20], [100, 26], [106, 40], [98, 52], [40, 54], [24, 50]], true, 0.4), cor, 'cabeca'), P(circulo(104, 38, 3), METAL), L('M34 34C52 28 74 28 96 32', 1.2, clarear(cor, 0.3)),
    Mt(ret(42, 54, 6, 8, 1)), Mt(cantos([[20, 66, 2], [70, 66, 2], [62, 100, 8], [28, 100, 8]]), 'tigela'), L('M20 68H70', 1.6), L('M45 60V66', 2)
  ], 44),
  aquario: cor => noChao([
    M(ret(14, 72, 92, 36, 2), cor, 'movel'), L('M60 74V106', 1), Mt(circulo(55, 90, 1.6) + circulo(65, 90, 1.6)), M(ret(12, 22, 96, 7, 2), PRETO, 'tampa'),
    P(ret(15, 29, 90, 43, 1), '#8fd0e6', 'agua'), P(suave([[15, 72], [15, 64], [40, 66], [70, 62], [105, 65], [105, 72]], true, 0.2), '#d8bd86', 'areia'),
    M(suave([[72, 66], [74, 54], [86, 50], [96, 58], [98, 66]], true, 0.4), '#7d7a78', 'pedra'), P('M26 66C22 54 32 50 26 38C36 48 32 56 32 66zM38 66C36 58 44 54 40 46C48 52 46 60 43 66z', VERDE, 'planta'),
    P(elipse(56, 44, 8, 4.4) + 'M48.5 44L42 39V49z', '#f0803c', 'peixe'), P(elipse(84, 38, 6, 3.4) + 'M89.5 38L95 34V42z', '#2f5db3', 'peixe'), P(elipse(62, 57, 5, 3) + 'M57.5 57L53 54V60z', '#f2c53d', 'peixe'),
    P(circulo(53, 43, 0.9) + circulo(81, 37, 0.8) + circulo(65, 56.5, 0.7), PRETO), L(circulo(100, 48, 1.6) + circulo(98, 41, 1.2) + circulo(101, 35, 1), 0.7, BRANCO), L('M15 29V72H105V29', 1.2)
  ], 48),
  rede: cor => noChao([
    M(membro([[12, 109], [16, 24]], [6, 5]) + membro([[108, 109], [104, 24]], [6, 5]), MADEIRA, 'postes'), L('M16 30L30 48M16 30L28 54M16 30L30 60M104 30L90 48M104 30L92 54M104 30L90 60', 1, '#d8c8a8'),
    M('M28 46C42 84 78 84 92 46C94 54 94 62 90 68C76 98 44 98 30 68C26 62 26 54 28 46z', cor, 'pano'), P('M31 60C44 90 76 90 89 60L89 65C76 94 44 94 31 65z', clarear(cor, 0.45), 'listra'), L('M40 84v8M46 87v8M52 89v8M58 90v8M64 90v8M70 88v8M76 86v8M82 82v8', 1.1, '#e3d5b8')
  ], 50),
  horta: cor => noChao([
    M(ret(8, 78, 104, 30, 2), cor, 'caixote'), L('M8 88H112M8 98H112M34 78V108M86 78V108', 1), P(elipse(60, 78, 50, 4), '#5a3d28', 'terra'),
    ...[20, 40].map(x => P(suave([[x - 9, 76], [x - 11, 64], [x - 4, 58], [x + 4, 58], [x + 11, 64], [x + 9, 76]], true, 0.45), '#7cb950', 'alface')), L('M20 76V62M40 76V62M14 66l6 5 6-5M34 66l6 5 6-5', 0.8, '#d6ecb8'),
    L('M66 78V22M84 78V30', 1.8, '#a07a4a'), P('M66 72C56 66 58 58 66 62C58 50 60 44 66 50C60 38 62 32 66 36C72 30 74 38 66 46C76 44 74 54 66 58C76 58 74 68 66 72z', VERDE, 'tomateiro'), P('M84 74C76 68 76 60 84 64C77 54 78 46 84 50C90 44 92 52 84 58C93 60 91 70 84 74z', VERDE), P(circulo(61, 54, 3.8) + circulo(71, 63, 3.8) + circulo(79, 66, 3.8), '#d8402f', 'tomate'),
    P('M100 78C94 66 96 58 100 56C104 58 106 66 102 78z', '#3f7a3f'), M(ret(98, 84, 12, 9, 1), BRANCO, 'plaquinha')
  ], 54),
  patins: cor => noChao([
    ...[[34, 0], [78, 6]].flatMap(([x, y]) => [
      M(cantos([[x - 16, 18 + y, 5], [x + 6, 18 + y, 4], [x + 8, 56 + y, 4], [x + 26, 66 + y, 7], [x + 28, 82 + y, 3], [x - 18, 82 + y, 3]]), cor, 'bota'), L(`M${x + 2} ${26 + y}l8 3M${x + 2} ${34 + y}l8 3M${x + 3} ${42 + y}l8 3M${x + 5} ${50 + y}l8 3`, 1.4, escurecer(cor, 0.45)),
      Mt(ret(x - 18, 82 + y, 46, 5, 1), 'chassi'), P(circulo(x - 10, 94 + y, 7) + circulo(x + 19, 94 + y, 7), '#e07b2c', 'rodas'), Mt(circulo(x - 10, 94 + y, 2.4) + circulo(x + 19, 94 + y, 2.4))
    ])
  ], 50),
  skate: cor => noChao([
    M('M6 74C8 66 14 70 24 76H96C106 70 112 66 114 74C112 82 104 84 96 84H24C16 84 8 82 6 74z', cor, 'shape'), P('M9 73C12 69 16 72 24 76H96C104 72 108 69 111 73C104 74 100 79 95 79H25C20 79 16 74 9 73z', PRETO, 'lixa'),
    Mt(cantos([[28, 84, 1], [40, 84, 1], [37, 94, 1], [31, 94, 1]]) + cantos([[80, 84, 1], [92, 84, 1], [89, 94, 1], [83, 94, 1]]), 'eixos'), M(circulo(34, 100, 9) + circulo(86, 100, 9), BRANCO, 'rodas'), Mt(circulo(34, 100, 3) + circulo(86, 100, 3))
  ], 46),
  caiaque: cor => noChao([
    M('M2 86C22 74 98 74 118 86C104 106 16 106 2 86z', cor, 'casco'), P('M8 88C30 96 90 96 112 88C100 104 20 104 8 88z', escurecer(cor, 0.22)), M(elipse(58, 83, 19, 5), PRETO, 'cockpit'), P(ret(47, 70, 8, 13, 3), '#5a5f66', 'encosto'),
    L('M20 80L34 78M86 78L100 81', 1.2, PRETO), L('M20 66L100 34', 3, '#4a4f57'), M(suave([[10, 74], [6, 66], [16, 60], [24, 62], [22, 70]], true, 0.4), BRANCO, 'pa'), M(suave([[96, 38], [98, 28], [110, 22], [114, 30], [106, 38]], true, 0.4), BRANCO, 'pa')
  ], 56),
  prancha_sup: cor => noChao([
    M(suave([[44, 3], [58, 18], [63, 50], [60, 92], [52, 108], [36, 108], [28, 92], [25, 50], [30, 18]], true, 0.42), BRANCO, 'prancha'), M(suave([[44, 10], [54, 22], [58, 50], [56, 60], [32, 60], [30, 50], [34, 22]], true, 0.35), cor, 'cor'),
    P(ret(31, 64, 26, 34, 5), escurecer(cor, 0.35), 'antiderrapante'), L('M31 72H57M31 80H57M31 88H57', 0.7), L('M36 14L44 26L52 14M36 22L44 34L52 22', 0.9, PRETO), M(membro([[88, 14], [86, 82]], [3.4, 3.4]), '#4a4f57', 'remo'), M(ret(80, 9, 16, 5, 2.4), PRETO), M(suave([[86, 78], [94, 86], [92, 104], [85, 109], [78, 103], [79, 86]], true, 0.4), cor, 'pa')
  ], 40),
  vara_pesca: cor => noChao([
    L('M30 106L98 6', 3, cor), L('M98 6C110 28 106 52 104 66', 0.8, '#7a8a96'), M(membro([[24, 109], [38, 90]], [6, 5.4]), '#b98a5a', 'cabo'), Mt(circulo(50, 84, 9), 'molinete'), P(circulo(50, 84, 4), PRETO), L('M58 88l8 5', 2, PRETO), Mt(circulo(62, 60, 2.2) + circulo(76, 39, 1.9) + circulo(88, 21, 1.6)),
    P(elipse(104, 70, 4, 6), '#d8402f', 'boia'), P('M100 70a4 6 0 0 0 8 0z', BRANCO), L('M104 76v9q0 5-4 3', 1.1, '#5a5f66'), M(ret(66, 88, 44, 20, 3), escurecer(cor, 0.05), 'caixa'), L('M66 95H110', 1), Mt(ret(84, 92, 8, 6, 1)), L('M80 88q8-8 16 0', 1.8, PRETO)
  ], 48),
  ukulele: cor => noChao([
    M(ret(56, 22, 9, 46, 1.5), escurecer(cor, 0.35), 'braco'), M(cantos([[53, 6, 3], [68, 6, 3], [66, 23, 1], [55, 23, 1]]), escurecer(cor, 0.35), 'cabeca'), Mt(circulo(50, 10, 2) + circulo(50, 17, 2) + circulo(71, 10, 2) + circulo(71, 17, 2), 'tarraxas'),
    M(suave([[60, 54], [74, 58], [77, 68], [74, 75], [83, 86], [80, 102], [60, 108], [40, 102], [37, 86], [46, 75], [43, 68], [46, 58]], true, 0.5), cor, 'corpo'), P(circulo(60, 73, 6), PRETO, 'boca'), L(circulo(60, 73, 7.6), 1, BRANCO),
    P(ret(50, 92, 20, 3.6, 1), escurecer(cor, 0.5), 'cavalete'), L('M57.5 22V93M59.5 22V93M61.5 22V93M63.5 22V93', 0.5, BRANCO), L('M56 30h9M56 38h9M56 46h9', 0.8, METAL)
  ], 26),
  maquina_escrever: cor => noChao([
    P(cantos([[34, 8, 1], [86, 8, 1], [86, 48, 0.5], [34, 48, 0.5]]), '#fbf8f0', 'papel'), L('M40 16H80M40 22H76M40 28H80M40 34H62', 0.9, '#6a6a6a'), M(ret(10, 42, 100, 11, 5), PRETO, 'rolo'), Mt(circulo(10, 47.5, 5) + circulo(110, 47.5, 5)), L('M12 40l-6-9', 2, METAL),
    M(cantos([[20, 52, 5], [100, 52, 5], [104, 76, 2], [16, 76, 2]]), cor, 'corpo'), P('M44 58C50 70 70 70 76 58z', PRETO, 'tipos'), L('M48 59l8 8M54 59l4 9M60 59v9M66 59l-4 9M72 59l-8 8', 0.7, METAL),
    M(cantos([[16, 76, 2], [104, 76, 2], [114, 108, 4], [6, 108, 4]]), escurecer(cor, 0.12), 'frente'),
    ...[0, 1, 2].map(l => M(Array.from({ length: 9 }, (_, k) => circulo(24 + k * 9 - l * 1.4 + (k * l) * 0.35, 82 + l * 7.5, 3)).join(''), BRANCO, 'teclas')), M(ret(36, 101, 48, 4.4, 2), BRANCO, 'espaco')
  ], 54)
};
