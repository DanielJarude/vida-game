/** VIDA 75 · OS DESENHOS das vinte e oito coisas novas (`motor/dados75/coisas75`): o quadro e as peças de `objetos66`. */
import { cantos, circulo, clarear, elipse, escurecer, membro, ret, suave, type Amostra, type Peca } from './nucleo';

const PRETO = '#2b2826', METAL = '#b8b4ad', BRANCO = '#ece9e4', MADEIRA = '#b9773f', VERDE = '#4f8a4a';
const noChao = (pecas: Peca[], meia = 44, cx = 60): Amostra => ({ vb: [120, 120], chao: 110, sombra: [cx, meia], pecas });
const M = (d: string, cor: string, marca?: string): Peca => ({ tipo: 'massa', d, cor, ...(marca ? { marca } : {}) });
const P = (d: string, cor: string, marca?: string): Peca => ({ tipo: 'massa', d, cor, semVolume: true, ...(marca ? { marca } : {}) });
const Mt = (d: string, marca?: string): Peca => ({ tipo: 'metal', d, cor: METAL, ...(marca ? { marca } : {}) });
const L = (d: string, larg = 0.9, cor?: string): Peca => ({ tipo: 'linha', d, larg, ...(cor ? { cor } : {}) });
const V = (d: string, marca?: string): Peca => ({ tipo: 'vidro', d, ...(marca ? { marca } : {}) });
const Lz = (d: string, cor: string): Peca => ({ tipo: 'luz', d, cor });

export const OBJETOS_75: Record<string, (cor: string) => Amostra> = {
  oculos_vr: cor => noChao([
    L('M22 66C24 34 96 34 98 66', 6, escurecer(cor, 0.35)), L('M60 42V58', 5, escurecer(cor, 0.3)), M(cantos([[18, 58, 12], [102, 58, 12], [104, 92, 14], [76, 98, 6], [60, 88, 6], [44, 98, 6], [16, 92, 14]]), cor, 'visor'),
    P(cantos([[28, 64, 8], [92, 64, 8], [92, 82, 10], [28, 82, 10]]), PRETO, 'frente'), P(circulo(38, 73, 3) + circulo(82, 73, 3) + circulo(60, 69, 2.4), '#55606c', 'cameras'), Lz(circulo(60, 78, 1.6), '#6ab7e8'), M(ret(104, 88, 10, 21, 5), escurecer(cor, 0.12), 'controle'), L(circulo(109, 86, 7), 1.6, cor)
  ], 50),
  videogame_portatil: cor => noChao([
    M(cantos([[4, 56, 14], [30, 56, 2], [30, 106, 2], [4, 106, 14]]), cor, 'controle-esq'), M(cantos([[90, 56, 2], [116, 56, 14], [116, 106, 14], [90, 106, 2]]), cor === '#d8402f' ? '#2f8fd0' : cor, 'controle-dir'),
    M(ret(29, 56, 62, 50, 2), PRETO, 'corpo'), V(ret(33, 60, 54, 42, 1), 'tela'), P('M33 102V90L46 80L56 90L68 74L87 94V102z', '#5fae5a', 'jogo'), Lz(circulo(74, 68, 4), '#ffd75a'), P(circulo(17, 70, 5) + circulo(103, 88, 5), PRETO, 'alavancas'),
    P(circulo(103, 65, 2.4) + circulo(97, 71, 2.4) + circulo(109, 71, 2.4) + circulo(103, 77, 2.4), PRETO, 'botoes'), P(ret(14, 84, 6, 14, 1) + ret(10, 88, 14, 6, 1), PRETO, 'direcional')
  ], 56),
  leitor_digital: cor => noChao([
    M(cantos([[84, 26, 3], [96, 32, 3], [88, 109, 2], [74, 109, 2]]), escurecer(cor, 0.2), 'capa'), M(cantos([[30, 20, 5], [86, 20, 5], [82, 109, 5], [26, 109, 5]]), cor, 'corpo'), P(cantos([[36, 27, 1], [79, 27, 1], [76, 96, 1], [33, 96, 1]]), '#efece0', 'tela'),
    L('M41 36H74M41 43H74M40 50H73M40 57H73M40 64H60M40 74H72M39 81H72M39 88H66', 1.2, '#7a766c'), P(circulo(54, 102.5, 2), clarear(cor, 0.3))
  ], 36),
  camera_instantanea: cor => noChao([
    M(cantos([[16, 44, 8], [104, 44, 8], [106, 96, 12], [14, 96, 12]]), cor, 'corpo'), M(ret(28, 34, 26, 12, 4), escurecer(cor, 0.2), 'flash'), V(ret(32, 37, 18, 7, 2)), M(circulo(64, 70, 21), escurecer(cor, 0.12), 'aro'), P(circulo(64, 70, 15), PRETO, 'lente'), V(circulo(64, 70, 9)), P(circulo(60, 66, 2.6), '#ffffff'),
    P(ret(84, 50, 12, 9, 2), PRETO, 'visor'), M(circulo(26, 58, 4.5), '#e0663a', 'botao'), P(ret(36, 96, 48, 13, 1), '#fbf8f0', 'foto'), P(ret(41, 96, 38, 8, 0.5), '#7fb0cf')
  ], 46),
  radio_ondas: cor => noChao([
    L('M94 42L112 6', 2, METAL), Mt(circulo(112, 6, 2.2)), L('M30 42C34 28 78 28 82 42', 4, PRETO), M(ret(8, 42, 104, 66, 6), cor, 'corpo'), P(ret(14, 50, 44, 50, 3), escurecer(cor, 0.35), 'alto-falante'), L('M18 56H54M18 62H54M18 68H54M18 74H54M18 80H54M18 86H54M18 92H54', 1, clarear(cor, 0.2)),
    P(ret(64, 50, 42, 20, 2), '#f2e8c8', 'mostrador'), L('M68 56H102M68 63H102M72 54v4M80 54v4M88 54v4M96 54v4', 0.8, '#6a5a3a'), L('M85 51V69', 1.4, '#c8372d'), Mt(circulo(74, 88, 8) + circulo(96, 88, 8), 'botoes'), L('M74 88V81M96 88L101 83', 1.4, PRETO)
  ], 54),
  fritadeira_ar: cor => noChao([
    M(suave([[24, 104], [20, 60], [34, 24], [86, 24], [100, 60], [96, 104], [60, 108]], true, 0.35), cor, 'corpo'), P(ret(42, 32, 36, 15, 4), '#1a1f26', 'painel'), Lz(ret(48, 37, 10, 4, 1) + ret(62, 37, 10, 4, 1), '#7fd6f2'), M(cantos([[26, 60, 4], [94, 60, 4], [90, 96, 6], [30, 96, 6]]), escurecer(cor, 0.18), 'cesto'),
    M(ret(50, 68, 20, 22, 6), PRETO, 'cabo'), P(ret(55, 72, 10, 12, 3), escurecer(cor, 0.4)), L('M28 60H92', 1.2, METAL), Mt(ret(30, 105, 14, 4, 1) + ret(76, 105, 14, 4, 1))
  ], 42),
  liquidificador: cor => noChao([
    M(cantos([[36, 78, 3], [84, 78, 3], [92, 108, 4], [28, 108, 4]]), cor, 'base'), Mt(circulo(60, 94, 6.5), 'botao'), L('M60 94V88.6', 1.4, PRETO), V(cantos([[34, 20, 2], [86, 20, 2], [78, 78, 2], [42, 78, 2]]), 'copo'), P(cantos([[37, 42, 1], [83, 42, 1], [78, 77, 2], [42, 77, 2]]), '#e79ab0', 'vitamina'),
    P(elipse(60, 42, 23, 3), '#f4c4d0'), L('M86 28C102 30 100 60 82 62', 4.4, escurecer(cor, 0.2)), M(ret(32, 13, 56, 8, 3), escurecer(cor, 0.25), 'tampa'), M(ret(52, 6, 16, 8, 2), escurecer(cor, 0.35)), L('M40 50h6M41 58h6M42 66h6', 0.9, '#8a5a68')
  ], 36),
  ventilador: cor => noChao([
    M(elipse(60, 106, 28, 4), cor, 'base'), Mt(ret(57.5, 60, 5, 46, 1), 'coluna'), M(ret(52, 62, 16, 14, 3), escurecer(cor, 0.2), 'motor'), P(circulo(60, 36, 31), '#dfe6ea', 'fundo'), P('M60 36C52 20 62 8 70 12C78 18 70 30 60 36zM60 36C78 34 88 44 82 52C74 60 64 48 60 36zM60 36C52 52 38 54 34 46C32 36 48 32 60 36z', '#8fb3cf', 'helice'),
    L(circulo(60, 36, 31), 2.6, cor), L(circulo(60, 36, 22) + circulo(60, 36, 13) + 'M60 5V67M29 36H91M38 14L82 58M82 14L38 58', 0.8, cor), M(circulo(60, 36, 5.5), cor, 'miolo')
  ], 32),
  filtro_barro: cor => noChao([
    M(suave([[34, 108], [30, 84], [34, 62], [86, 62], [90, 84], [86, 108]], true, 0.25), cor, 'reservatorio'), M(suave([[34, 62], [30, 40], [36, 22], [84, 22], [90, 40], [86, 62]], true, 0.25), clarear(cor, 0.08), 'filtro'), L('M33 62H87', 2.4, escurecer(cor, 0.3)), M(elipse(60, 21, 27, 5), escurecer(cor, 0.12), 'tampa'), M(circulo(60, 14, 5), cor),
    L('M36 32H84M36 74H84', 1, escurecer(cor, 0.2)), Mt(ret(55, 92, 10, 5, 1), 'torneira'), P(ret(57.6, 96, 5, 7, 1), '#2f6db3'), V(cantos([[94, 88, 1], [110, 88, 1], [108, 109, 1], [96, 109, 1]]), 'copo'), P(cantos([[95, 95, 0], [109, 95, 0], [108, 109, 1], [96, 109, 1]]), '#a8d8ea')
  ], 40),
  kit_cerveja: cor => noChao([
    M(cantos([[8, 48, 2], [62, 48, 2], [58, 108, 4], [12, 108, 4]]), cor, 'balde'), M(ret(5, 42, 60, 8, 3), escurecer(cor, 0.2), 'tampa'), V(ret(31, 26, 8, 16, 2), 'valvula'), Mt(ret(54, 94, 14, 5, 1), 'torneira'), L('M16 62H36M16 72H32M16 82H36', 1, '#7a766c'),
    ...[78, 98].map(x => M(cantos([[x - 4, 40, 1], [x + 4, 40, 1], [x + 4, 58, 3], [x + 9, 70, 3], [x + 9, 109, 2], [x - 9, 109, 2], [x - 9, 70, 3], [x - 4, 58, 3]]), '#6b3f1c', 'garrafa')), Mt(ret(73, 36, 10, 5, 1) + ret(93, 36, 10, 5, 1), 'tampinhas'), P(ret(69.5, 78, 17, 16, 1) + ret(89.5, 78, 17, 16, 1), '#f0dca8', 'rotulos'), P(circulo(78, 86, 4) + circulo(98, 86, 4), VERDE)
  ], 54),
  carrinho_bar: cor => noChao([
    L('M18 34V98M102 34V98M18 34C18 24 8 24 8 32', 3, cor), M(ret(14, 52, 92, 5, 2), cor, 'bandeja'), M(ret(14, 86, 92, 5, 2), cor, 'bandeja'), P(ret(18, 50, 84, 2.4, 1), '#cfe0e4', 'espelho'), M(cantos([[26, 24, 1], [32, 24, 1], [32, 32, 2], [37, 38, 2], [37, 51, 1], [21, 51, 1], [21, 38, 2], [26, 32, 2]]), '#3f7a52', 'garrafa'), M(cantos([[44, 28, 1], [50, 28, 1], [51, 38, 2], [54, 42, 1], [54, 51, 1], [40, 51, 1], [40, 42, 1], [43, 38, 2]]), '#8a4a22', 'garrafa'),
    Mt(cantos([[64, 28, 2], [74, 28, 2], [77, 51, 1], [61, 51, 1]]), 'coqueteleira'), Mt(ret(65, 22, 8, 7, 2)), V('M84 34H98L91 43V50H95V51H87V50H91V43z', 'taca'), V(ret(28, 72, 10, 14, 1) + ret(42, 72, 10, 14, 1) + ret(56, 72, 10, 14, 1), 'copos'), M(ret(74, 74, 22, 12, 2), '#9fb3bf', 'balde-de-gelo'), P(circulo(22, 104, 5.5) + circulo(98, 104, 5.5), PRETO, 'rodas'), L('M18 91V99M102 91V99', 2, cor)
  ], 50),
  composteira: cor => noChao([
    ...[0, 1, 2].map(k => M(ret(26, 32 + k * 25, 68, 24, 3), k % 2 ? escurecer(cor, 0.12) : cor, 'caixa')), M(ret(22, 25, 76, 8, 3), escurecer(cor, 0.25), 'tampa'), L([0, 1, 2].map(k => `M34 ${40 + k * 25}h4M44 ${40 + k * 25}h4M54 ${40 + k * 25}h4M64 ${40 + k * 25}h4M74 ${40 + k * 25}h4M84 ${40 + k * 25}h2`).join(''), 1.8, clarear(cor, 0.35)), Mt(ret(91, 98, 12, 5, 1), 'torneira'),
    P('M40 25C38 12 48 8 52 14C56 6 66 10 62 25z', VERDE, 'folhas'), P('M66 25C68 16 80 14 82 22L78 25z', '#e8b23c', 'casca'), L('M40 64q4-4 8 0t8 0', 1.6, '#d98a8a')
  ], 42),
  tabela_basquete: cor => noChao([
    M(cantos([[70, 100, 3], [112, 100, 3], [116, 109, 2], [66, 109, 2]]), PRETO, 'base'), M(membro([[92, 102], [92, 44], [70, 30]], [6, 6, 5]), '#5a5f66', 'poste'), M(ret(8, 6, 70, 46, 3), BRANCO, 'tabela'), L('M10 8H76V50H10z', 2.4, cor), L('M30 24H56V44H30z', 2, cor), L(elipse(43, 50, 15, 3.6), 2.6, '#e0663a'),
    L('M28 51L34 72M36 53L38 73M43 54V73M50 53L48 73M58 51L52 72M30 60C38 64 48 64 56 60M32 67C40 70 46 70 54 67', 0.9, '#8d8983'), M(circulo(30, 97, 12), '#d8742c', 'bola'), L('M18 97H42M30 85V109M21 89C27 94 27 100 21 105M39 89C33 94 33 100 39 105', 1, PRETO)
  ], 56),
  tapete_yoga: cor => noChao([
    M(cantos([[34, 98, 1], [112, 98, 1], [118, 109, 1], [28, 109, 1]]), clarear(cor, 0.1), 'tapete'), M(ret(8, 84, 78, 25, 12), cor, 'rolo'), P(circulo(20, 96.5, 12.4), escurecer(cor, 0.12)), L('M20 96.5m-9 0a9 9 0 1 1 9 9M20 96.5m-5.5 0a5.5 5.5 0 1 1 5.5 5.5M20 96.5m-2 0a2 2 0 1 1 2 2', 1.4, escurecer(cor, 0.4)), P(ret(40, 84, 5, 25, 1) + ret(64, 84, 5, 25, 1), escurecer(cor, 0.35), 'alcas'), M(ret(88, 84, 24, 13, 2), '#c98a5a', 'bloco'), M(suave([[92, 84], [90, 66], [94, 60], [94, 54], [102, 54], [102, 60], [106, 66], [104, 84]], true, 0.3), '#8fb3cf', 'garrafa')
  ], 54),
  corda_pular: cor => noChao([
    L('M30 40C6 70 14 106 48 102C84 98 104 108 102 88C100 72 64 92 58 74C54 58 90 60 90 40', 3.4, cor), M(cantos([[25, 12, 4], [35, 12, 4], [33.5, 42, 2], [26.5, 42, 2]]), PRETO, 'cabo'), M(cantos([[85, 12, 4], [95, 12, 4], [93.5, 42, 2], [86.5, 42, 2]]), PRETO, 'cabo'), P(ret(25.4, 20, 9.2, 4, 1) + ret(85.4, 20, 9.2, 4, 1), clarear(cor, 0.2)), P(ret(25.8, 29, 8.4, 3, 1) + ret(85.8, 29, 8.4, 3, 1), clarear(cor, 0.2))
  ], 46),
  arco_flecha: cor => noChao([
    M(membro([[56, 60], [38, 109]], [4, 4]) + membro([[84, 60], [102, 109]], [4, 4]), MADEIRA, 'suporte'), M(circulo(70, 46, 36), '#e6d6a8', 'alvo'), P(circulo(70, 46, 32), '#f4f1ea'), P(circulo(70, 46, 26), PRETO), P(circulo(70, 46, 20), '#3a8fd0'), P(circulo(70, 46, 13.5), '#d8402f'), P(circulo(70, 46, 7), '#f2c53d'),
    L('M73 44L102 24M62 52L92 40', 1.8, '#5a4632'), P('M100 22l8-4-3 8zM90 38l8-2-4 6z', cor, 'penas'), L('M14 14C34 40 34 84 14 108', 4.4, cor), L('M14 14V108', 0.9, '#7a766c'), M(ret(24, 54, 7, 16, 3), PRETO, 'punho')
  ], 54),
  tacos_golfe: cor => noChao([
    L('M46 40L36 12M54 40L52 8M62 40L68 10M70 42L84 16', 2.4, METAL), Mt(cantos([[28, 8, 2], [38, 10, 1], [37, 16, 1], [26, 14, 2]]) + cantos([[66, 6, 1], [78, 4, 2], [78, 10, 2], [67, 12, 1]]), 'ferros'), M(elipse(50, 8, 8, 5.4), '#33302d', 'madeira'), M(elipse(88, 14, 8, 5.4), '#7a4526', 'madeira'),
    M(cantos([[38, 38, 4], [78, 38, 4], [74, 108, 5], [42, 108, 5]]), cor, 'bolsa'), P(ret(37, 38, 42, 8, 3), escurecer(cor, 0.3)), M(ret(47, 66, 22, 30, 4), escurecer(cor, 0.15), 'bolso'), L('M50 72H66', 1.2, METAL), L('M42 50C28 60 30 82 45 94', 3, escurecer(cor, 0.35)), M(circulo(98, 105, 4.4), '#fbf8f0', 'bola'), L('M74 92L88 109M72 92L78 109', 1.8, METAL)
  ], 42),
  slackline: cor => noChao([
    M(cantos([[9, 14, 1], [20, 14, 1], [23, 109, 1], [6, 109, 1]]) + cantos([[100, 14, 1], [111, 14, 1], [114, 109, 1], [97, 109, 1]]), '#8a5a34', 'troncos'), P(elipse(15, 14, 13, 12) + elipse(25, 19, 9, 8) + elipse(105, 14, 13, 12) + elipse(95, 19, 9, 8), VERDE, 'copas'), P(ret(6, 70, 18, 9, 2) + ret(96, 70, 18, 9, 2), '#e4d7bb', 'protecao'), L('M22 74Q60 84 98 74', 4.4, cor), L('M22 74Q60 84 98 74', 1, clarear(cor, 0.5)), Mt(ret(80, 71, 13, 9, 2), 'catraca'), P('M26 109C28 102 32 102 33 109zM52 109C54 101 58 101 60 109zM78 109C80 103 84 103 85 109z', '#6aa84f', 'grama')
  ], 54),
  kit_mergulho: cor => noChao([
    ...[[30, -1], [58, 1]].map(([x]) => M(cantos([[x - 7, 109, 3], [x + 7, 109, 3], [x + 9, 88, 3], [x + 14, 44, 5], [x, 40, 3], [x - 14, 44, 5], [x - 9, 88, 3]]), cor, 'nadadeira')), L('M23 84L20 48M30 84V46M37 84L40 48M51 84L48 48M58 84V46M65 84L68 48', 1.2, escurecer(cor, 0.3)), P(elipse(30, 98, 5, 6) + elipse(58, 98, 5, 6), PRETO),
    L('M108 88C116 60 108 40 108 14', 5, cor), P(ret(105, 8, 6, 10, 1), '#e0663a'), M(cantos([[74, 78, 7], [112, 78, 7], [110, 102, 9], [98, 104, 3], [93, 97, 2], [88, 104, 3], [76, 102, 9]]), PRETO, 'mascara'), V(cantos([[79, 83, 4], [107, 83, 4], [105, 97, 5], [98, 98, 2], [93, 91, 2], [88, 98, 2], [81, 97, 5]]), 'vidro')
  ], 54),
  gaita: cor => noChao([
    M(ret(8, 76, 104, 12, 5), clarear(cor, 0.1), 'tampa'), M(ret(12, 86, 96, 12, 1), MADEIRA, 'pente'), P(Array.from({ length: 10 }, (_, k) => ret(16 + k * 9, 88, 6, 8, 0.6)).join(''), PRETO, 'furos'), M(ret(8, 96, 104, 12, 5), cor, 'tampa'), L('M30 80H90', 1, escurecer(cor, 0.35)), Mt(circulo(15, 82, 1.6) + circulo(105, 82, 1.6) + circulo(15, 102, 1.6) + circulo(105, 102, 1.6)),
    L('M34 58V34L50 30V54', 2.2, PRETO), P(elipse(30, 58, 5, 3.8) + elipse(46, 54, 5, 3.8), PRETO, 'notas'), L('M76 60V40C82 42 84 46 82 52', 2, PRETO), P(elipse(72, 60, 4.6, 3.4), PRETO)
  ], 54),
  flauta: cor => noChao([
    M(membro([[10, 104], [108, 24]], [7, 7]), cor, 'tubo'), M(membro([[94, 35.5], [110, 22.5]], [9, 9]), clarear(cor, 0.12), 'bocal'), P(elipse(97, 32, 4, 2.4), PRETO), L('M30 80L74 44', 2, escurecer(cor, 0.3)), Mt([0, 1, 2, 3, 4, 5, 6].map(k => circulo(26 + k * 8.6, 90 - k * 7, 4)).join(''), 'chaves'), P([0, 1, 2, 3, 4, 5, 6].map(k => circulo(26 + k * 8.6, 90 - k * 7, 1.6)).join(''), escurecer(cor, 0.35)), M(membro([[8, 105.6], [18, 97.5]], [9, 9]), clarear(cor, 0.12), 'pe'),
    M(ret(66, 92, 46, 17, 3), '#3a2f4a', 'estojo'), L('M66 100H112', 1), Mt(ret(76, 97, 6, 5, 1) + ret(96, 97, 6, 5, 1))
  ], 52),
  baixo_eletrico: cor => noChao([
    M(ret(56, 14, 8, 60, 1), '#5a3a22', 'braco'), M(cantos([[54, 2, 2], [70, 6, 3], [66, 18, 1], [55, 18, 1]]), '#c98a4a', 'mao'), Mt(circulo(72, 5, 2) + circulo(71, 9, 2) + circulo(70, 13, 2) + circulo(68, 17, 2), 'tarraxas'), M(suave([[52, 70], [40, 56], [36, 68], [40, 82], [34, 98], [48, 109], [70, 108], [84, 98], [80, 82], [86, 66], [78, 58], [68, 72]], true, 0.42), cor, 'corpo'),
    M(suave([[58, 74], [72, 76], [74, 94], [60, 98], [54, 86]], true, 0.4), BRANCO, 'escudo'), P(ret(52, 80, 16, 4, 1) + ret(52, 88, 16, 4, 1), PRETO, 'captadores'), Mt(ret(51, 98, 18, 5, 1), 'ponte'), L('M57.6 14V100M59.4 14V100M61.2 14V100M63 14V100', 0.6, METAL), L('M56 24h8M56 34h8M56 43h8M56 51h8M56 58h8M56 64h8', 0.8, METAL), Mt(circulo(74, 100, 2.4) + circulo(79, 94, 2.4))
  ], 30),
  trompete: cor => noChao([
    L('M10 58H84', 5, cor), M('M82 55C94 54 102 48 114 34V84C102 68 94 62 82 61z', cor, 'campana'), P(elipse(113, 59, 3.4, 24), escurecer(cor, 0.35), 'boca'), L('M30 58C16 58 16 86 30 86H78C92 86 92 60 78 60', 4.4, cor), M(cantos([[4, 53, 2], [12, 56, 1], [12, 60, 1], [4, 63, 2]]), clarear(cor, 0.2), 'bocal'),
    ...[44, 56, 68].map(x => M(ret(x - 5, 48, 10, 46, 2), clarear(cor, 0.1), 'pistao')), Mt(ret(42.6, 38, 3, 11, 0.6) + ret(54.6, 38, 3, 11, 0.6) + ret(66.6, 38, 3, 11, 0.6)), P(ret(39, 34, 10, 5, 2) + ret(51, 34, 10, 5, 2) + ret(63, 34, 10, 5, 2), BRANCO, 'botoes'), L('M39 60H73M39 80H73', 1, escurecer(cor, 0.3)), M(ret(28, 100, 64, 9, 2), '#4a2c3a', 'base')
  ], 48),
  atabaque: cor => noChao([
    M(suave([[34, 20], [28, 44], [36, 80], [42, 108], [78, 108], [84, 80], [92, 44], [86, 20]], true, 0.22), cor, 'corpo'), L('M46 24C40 52 48 84 52 107M60 24V107M74 24C80 52 72 84 68 107', 1, escurecer(cor, 0.25)), Mt(ret(29, 52, 62, 4, 1) + ret(39, 92, 42, 4, 1), 'aros'), L('M34 24L40 50L46 26L53 52L60 27L67 52L74 26L80 50L86 24', 2, '#efe6d0'), M(elipse(60, 18, 28, 8), '#efe0bc', 'couro'), L(elipse(60, 20, 29, 8.6), 2, '#d8c49a'), P(elipse(60, 17, 14, 3.6), '#dcc797')
  ], 30),
  quebra_cabeca: cor => noChao([
    M(cantos([[6, 58, 2], [66, 50, 2], [70, 100, 2], [10, 109, 2]]), '#8a5a34', 'caixa'), P(cantos([[10, 61, 1], [62, 54, 1], [66, 97, 1], [14, 104, 1]]), cor, 'figura'), P('M12 90L28 72L38 82L50 66L64 82L66 97L14 104z', escurecer(cor, 0.25)), P(circulo(52, 63, 4), '#f7dc7a'), L('M23 60L27 102M36 58L40 100M49 56L53 98M11 75L64 68M12 90L65 83', 0.8, BRANCO),
    ...[[76, 30, 0], [92, 70, 1], [82, 92, 2]].map(([x, y, k]) => M(`M${x} ${y}h8c-2-6 8-6 6 0h8v7c6-2 6 8 0 6v7h-22z`, k === 1 ? escurecer(cor, 0.2) : k ? '#6aa84f' : clarear(cor, 0.2), 'peca'))
  ], 54),
  blocos_montar: cor => {
    const bloco = (x: number, y: number, n: number, c: string): Peca[] => [P(Array.from({ length: n }, (_, k) => ret(x + 4 + k * 12, y - 4, 7, 5, 1)).join(''), escurecer(c, 0.1), 'pinos'), M(ret(x, y, n * 12 + 2, 15, 1.4), c, 'bloco')];
    return noChao([...bloco(28, 94, 5, cor), ...bloco(28, 79, 2, '#f2c53d'), ...bloco(66, 79, 2, clarear(cor, 0.2)), ...bloco(28, 64, 5, cor), ...bloco(34, 49, 1, '#d8402f'), ...bloco(48, 49, 2, '#4f9a5a'), ...bloco(74, 49, 1, '#d8402f'), ...bloco(48, 34, 2, cor), P('M61 30V12L76 18L61 24', '#d8402f', 'bandeira'), ...bloco(4, 94, 1, '#3a8fd0'), ...bloco(98, 94, 1, '#f2c53d')], 56);
  },
  kit_croche: cor => noChao([
    M('M10 72H86L78 106C76 109 20 109 18 106z', '#c39a68', 'cesto'), L('M12 80H84M14 88H82M16 96H80M24 73L28 107M38 73V108M52 73V108M66 73L64 108', 1, '#8a6238'), M(circulo(32, 60, 17), cor, 'novelo'), M(circulo(62, 62, 14), clarear(cor, 0.35), 'novelo'), L('M18 54C28 48 40 50 48 62M16 62C28 54 40 60 44 72M24 46C30 56 34 66 32 76M50 56C58 52 68 56 74 66M52 68C60 60 70 60 76 60', 1.2, escurecer(cor, 0.25)),
    L('M44 60L74 14M52 62L30 10', 2.6, '#d8c49a'), M(circulo(74, 13, 3) + circulo(30, 9, 3), '#7a4a2a'), M(cantos([[82, 78, 1], [112, 82, 1], [108, 109, 1], [80, 109, 1]]), cor, 'trico'), L('M84 84l4 3 4-3 4 3 4-3 4 3 4-3M83 91l4 3 4-3 4 3 4-3 4 3 4-3M83 98l4 3 4-3 4 3 4-3 4 3 3-3', 1, clarear(cor, 0.4)), L('M74 70C80 66 86 70 88 78', 1.4, cor)
  ], 54),
  quadrinhos: cor => noChao([
    ...[[20, 34, '#f2c53d'], [34, 28, '#d8402f'], [48, 33, '#3a8fd0'], [62, 27, '#5fae5a'], [76, 34, '#8a5aa6']].map(([x, y, k]) => M(cantos([[x as number, y as number, 1], [(x as number) + 24, (y as number) + 3, 1], [(x as number) + 24, 76, 0], [x as number, 76, 0]]), k as string, 'revista')), P(ret(23, 39, 15, 5, 1) + ret(37, 33, 15, 5, 1) + ret(51, 38, 15, 5, 1) + ret(65, 32, 15, 5, 1) + ret(79, 39, 15, 5, 1), '#fbf8f0', 'titulos'),
    M(cantos([[8, 58, 2], [112, 58, 2], [108, 109, 3], [12, 109, 3]]), cor, 'caixa'), P(ret(48, 68, 24, 8, 4), escurecer(cor, 0.45), 'alca'), P(ret(28, 84, 64, 16, 1), '#fbf8f0', 'etiqueta'), L('M34 90H86M34 95H70', 1.4, '#5a5f66')
  ], 54)
};
