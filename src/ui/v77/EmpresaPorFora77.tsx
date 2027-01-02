/**
 * VIDA 77 · A EMPRESA POR FORA: o lugar dela, desenhado com o que ela é hoje. O ramo escolhe o prédio; as unidades, o
 * tamanho; o público do ano, a gente na porta; a qualidade, a pintura; a crise, a obra e o fechamento, as portas.
 * Nada aqui é sorteado: muda quando a empresa muda. A mesma linguagem da casa por fora (`ilustracao/nucleo`).
 */
import type { Empresa } from '../../motor/tipos';
import { circulo, clarear, elipse, escurecer, Ilustracao, luminancia, misturar, ret, type Amostra, type Peca } from '../ilustracao/nucleo';
import './empresaFora77.css';

const CHAO = 132, W = 480;
type Predio = 'rua' | 'hotel' | 'museu' | 'zoo' | 'galpao' | 'torre' | 'obra' | 'hangar' | 'usina' | 'parque';
const PREDIO: Record<string, Predio> = {
  restaurante: 'rua', loja: 'rua', estudio: 'rua', academia: 'rua', clinica: 'rua', hotel: 'hotel', museu: 'museu', zoologico: 'zoo', parque: 'parque',
  agroindustria: 'galpao', laticinio: 'galpao', industria: 'galpao', montadora: 'galpao', semicondutores: 'galpao', tecnologia: 'torre', banco: 'torre',
  construtora: 'obra', infraestrutura: 'obra', aerea: 'hangar', aeroespacial: 'hangar', energia: 'usina'
};
const COR: Record<string, string> = {
  restaurante: '#b5533c', loja: '#4d7a8c', estudio: '#7a6a9c', academia: '#3f6f5f', clinica: '#e6e2d8', hotel: '#c9a26b', museu: '#d9cfbb', zoologico: '#6f8f55', parque: '#b5533c',
  agroindustria: '#a8553c', laticinio: '#dfe3e2', industria: '#8a8f94', montadora: '#5f7488', semicondutores: '#dfe6ea', tecnologia: '#4f7fa0', banco: '#7d7468',
  construtora: '#c98f4a', infraestrutura: '#b8a98c', aerea: '#9fb0ba', aeroespacial: '#c9ced2', energia: '#8fa39a'
};
const ROUPAS = ['#3d5a80', '#b5533c', '#4e7d5b', '#8a5a83', '#d0a24c', '#5b5f66', '#7c4a3a', '#2f6f73'];
const massa = (d: string, cor: string, marca?: string): Peca => ({ tipo: 'massa', d, cor, semVolume: true, ...(marca ? { marca } : {}) });
/** O fundo: sem o fio do contorno (o céu não é um objeto). */
const fundo = (d: string, cor: string, marca: string): Peca => ({ tipo: 'massa', d, cor, semVolume: true, semContorno: true, marca });
const PELES = ['#8d5a3b', '#d9a97c', '#5f3b28', '#e8c29e', '#b07d54'];

/** Quantas pessoas na porta: o público do ano, em ordem de grandeza; a empresa sem balcão mostra a equipe. */
export function genteNaPorta77(e: Empresa): number {
  if (e.estado === 'encerrada' || e.estado === 'interditada' || e.estado === 'abrindo') return 0;
  const n = e.ultimo && ['rua', 'hotel', 'museu', 'zoo', 'parque'].includes(PREDIO[e.tipo] ?? 'rua') ? e.ultimo.publico / 6000 : e.equipe / 60;
  const base = Math.max(1, Math.min(8, Math.round(1 + Math.log2(1 + Math.max(0, n)) * 1.7)));
  return e.estado === 'em_crise' ? Math.min(2, base) : base;
}
/** O tamanho do prédio (1 a 5), pelas unidades. */
export const tamanho77 = (e: Empresa): number => Math.max(1, Math.min(5, Math.round(1 + Math.log2(Math.max(1, e.unidades)) * 1.3)));

/** Na calçada, um passo à frente do prédio: a gente não tapa a placa nem a porta. */
const pessoa = (x: number, k: number): Peca[] => [{ tipo: 'grupo', t: 'translate(0 11)', pecas: [
  massa(ret(x - 2.6, CHAO - 9, 2.3, 9, 0.8) + ret(x + 0.3, CHAO - 9, 2.3, 9, 0.8), '#33363d'),
  massa(ret(x - 3.6, CHAO - 19, 7.2, 11, 2.4), ROUPAS[k % ROUPAS.length], 'gente'),
  massa(circulo(x, CHAO - 22.4, 3), PELES[(k * 3) % PELES.length])
] }];
const arvore = (x: number, h = 30): Peca[] => [massa(ret(x - 1.6, CHAO - h * 0.45, 3.2, h * 0.45, 0.6), '#6b4f38'), { tipo: 'massa', d: elipse(x, CHAO - h * 0.68, h * 0.34, h * 0.36), cor: '#5f8452' }];
/** As janelas de uma parede: `luz` diz quantas em cada cinco estão acesas. */
function janelas(x: number, y: number, cols: number, lins: number, passoX: number, passoY: number, l: number, a: number, luz: number): Peca[] {
  let on = '', off = '';
  for (let r = 0; r < lins; r++) for (let c = 0; c < cols; c++) { const d = ret(x + c * passoX, y + r * passoY, l, a, 0.8); if ((c * 2 + r * 3) % 5 < luz) on += d; else off += d; }
  return [...(off ? [massa(off, '#7d929e', 'janela')] : []), ...(on ? [massa(on, '#f6d98a', 'janela-acesa')] : [])];
}
const caminhao = (x: number, cor: string): Peca[] => [
  massa(ret(x, CHAO - 26, 38, 20, 1.5), cor, 'caminhao'), massa(ret(x + 39, CHAO - 20, 13, 14, 2.5), escurecer(cor, 0.25)), massa(ret(x + 44, CHAO - 18, 6.5, 6, 1), '#a9bcc6'),
  massa([x + 8, x + 28, x + 45].map(c => circulo(c, CHAO - 4, 4)).join(''), '#26272a')
];

function predio(e: Empresa, tipo: Predio, cor: string, luz: number): Peca[] {
  const t = tamanho77(e), esc = escurecer(cor, luminancia(cor) > 0.45 ? 0.58 : 0.28);
  const placa = e.nome.length > 22 ? `${e.nome.slice(0, 21).trimEnd()}…` : e.nome;
  const letreiro = (x: number, y: number, l: number, fundo = esc): Peca[] => [massa(ret(x - l / 2, y, l, 13, 2), fundo, 'placa'), { tipo: 'texto', x, y: y + 9.6, texto: placa, tam: Math.min(9, (l - 8) / (Math.max(6, placa.length) * 0.68)), cor: '#fbf6ea', peso: 700, marca: 'nome' }];
  switch (tipo) {
    case 'rua': {
      const l = 120 + t * 14, x = 240 - l / 2, and = Math.min(3, t - 1), alto = 44 + and * 20, y = CHAO - alto;
      const vit = (l - 46) / 2;
      const dentro: Peca[] = e.tipo === 'academia' ? [massa([0, 1, 2].map(k => ret(x + 14 + k * 17, CHAO - 15, 11, 2, 0.6) + ret(x + 12 + k * 17, CHAO - 19, 3, 10, 1) + ret(x + 24 + k * 17, CHAO - 19, 3, 10, 1)).join(''), '#3a3d42')]
        : e.tipo === 'clinica' ? [massa(ret(x + 10 + vit / 2 - 2.5, CHAO - 24, 5, 15, 0.6) + ret(x + 10 + vit / 2 - 7.5, CHAO - 19, 15, 5, 0.6), '#3c8a78')]
          : e.tipo === 'restaurante' ? [massa([0, 1, 2].map(k => ret(x + 15 + k * 18, CHAO - 14, 12, 1.8, 0.6) + ret(x + 20 + k * 18, CHAO - 13, 2, 9, 0.4)).join(''), '#6b4a33')]
            : [massa([0, 1, 2, 3].map(k => ret(x + 14 + k * 13, CHAO - 12 - (k % 2) * 6, 9, 8 + (k % 2) * 6, 1)).join(''), clarear(cor, 0.25))];
      return [
        { tipo: 'massa', d: ret(x, y, l, alto, 2), cor, marca: 'predio' }, massa(ret(x - 3, y - 4, l + 6, 5, 1), esc),
        ...(and ? janelas(x + 12, y + 7, Math.floor((l - 20) / 20), and, 20, 20, 11, 11, luz) : []),
        ...letreiro(240, CHAO - 45, l - 14),
        massa(ret(x + 8, CHAO - 28, vit, 24, 1) + ret(x + l - 8 - vit, CHAO - 28, vit, 24, 1), luz ? '#f4e3b4' : '#7d8890', 'vitrine'), ...(luz ? dentro : []),
        massa(ret(240 - 9, CHAO - 27, 18, 27, 1), escurecer(cor, 0.45), 'porta'),
        massa(Array.from({ length: Math.floor((l - 8) / 12) }, (_, k) => `M${x + 4 + k * 12} ${CHAO - 32}h6v5a3 3 0 0 1-6 0z`).join(''), '#f3ead8'), massa(Array.from({ length: Math.floor((l - 8) / 12) }, (_, k) => `M${x + 10 + k * 12} ${CHAO - 32}h6v5a3 3 0 0 1-6 0z`).join(''), esc, 'toldo')
      ];
    }
    case 'hotel': {
      const and = 2 + t, l = 128, x = 240 - l / 2, alto = 30 + and * 12, y = CHAO - alto;
      return [{ tipo: 'massa', d: ret(x, y, l, alto, 2), cor, marca: 'predio' }, massa(ret(x - 4, y - 4, l + 8, 5, 1), esc), ...janelas(x + 9, y + 5, 7, and - 1, 16.5, 12, 10, 8, luz && luz + 1),
        ...letreiro(240, CHAO - 38, 108), massa(ret(228, CHAO - 21, 24, 21, 1), '#5a4632', 'porta'), massa(ret(216, CHAO - 25, 48, 4, 1), '#8f2f2a', 'toldo'), ...arvore(x - 18, 34), ...arvore(x + l + 18, 34)];
    }
    case 'museu': {
      const n = 4 + t, l = 60 + n * 17, x = 240 - l / 2;
      return [{ tipo: 'massa', d: `M${x - 8} ${CHAO - 58}L240 ${CHAO - 88}L${x + l + 8} ${CHAO - 58}z`, cor, marca: 'predio' }, massa(ret(x - 8, CHAO - 58, l + 16, 16, 1), escurecer(cor, 0.08)), ...letreiro(240, CHAO - 56.5, l - 20, escurecer(cor, 0.5)),
        massa(ret(x, CHAO - 42, l, 36, 0), escurecer(cor, 0.35)), massa(ret(231, CHAO - 32, 18, 26, 1), luz ? '#f4e3b4' : '#4a4640', 'porta'),
        { tipo: 'massa', d: Array.from({ length: n }, (_, k) => { const c = x + 8 + k * ((l - 16) / (n - 1)); return Math.abs(c - 240) < 13 ? '' : ret(c - 4, CHAO - 42, 8, 36, 1.5); }).join(''), cor: clarear(cor, 0.3), marca: 'coluna' },
        massa(ret(x - 10, CHAO - 6, l + 20, 3, 0.5) + ret(x - 16, CHAO - 3, l + 32, 3, 0.5), clarear(cor, 0.15))];
    }
    case 'zoo': case 'parque':
      return [...[70, 104, 372, 410].slice(0, t + 1).flatMap((x, k) => arvore(x, 44 + (k % 2) * 12)), { tipo: 'massa', d: ret(150, CHAO - 62, 16, 62, 2) + ret(314, CHAO - 62, 16, 62, 2), cor: '#a98a62', marca: 'predio' }, massa(`M150 ${CHAO - 58}Q240 ${CHAO - 100} 330 ${CHAO - 58}L330 ${CHAO - 46}Q240 ${CHAO - 86} 150 ${CHAO - 46}z`, cor), ...letreiro(240, CHAO - 66, 118),
        ...(tipo === 'zoo' ? [massa(`M196 ${CHAO}v-22q0-5 5-5h16q4 0 4-4v-20q0-4 4-4h5q3 0 3 3v2h-4v24q0 8-6 9v17h-4v-15h-14v15z`, '#c8963e', 'bicho'), massa([[204, 20], [212, 23], [216, 15], [224, 34], [223, 42]].map(([x, h]) => circulo(x, CHAO - h, 1.7)).join(''), '#8a5a25'), massa(elipse(276, CHAO - 15, 17, 11) + ret(263, CHAO - 9, 6, 9, 1) + ret(283, CHAO - 9, 6, 9, 1) + circulo(294, CHAO - 20, 7) + `M299 ${CHAO - 20}q6 3 4 16h-3q1-9-4-11z`, '#8c9094', 'bicho')] : []),
        { tipo: 'linha', d: Array.from({ length: 12 }, (_, k) => `M${172 + k * 12} ${CHAO - 10}V${CHAO}`).join('') + `M166 ${CHAO - 8}H314`, larg: 1.2, cor: '#5d4a33' }];
    case 'galpao': {
      const n = 1 + t, l = n * 46, x = 236 - l / 2, limpo = e.tipo === 'semicondutores' || e.tipo === 'laticinio';
      return [...(limpo ? [] : [massa(ret(x + l - 22, CHAO - 92, 9, 50, 1) + (t > 2 ? ret(x + l - 38, CHAO - 82, 8, 40, 1) : ''), '#9a6b55', 'chamine'), ...(luz ? [massa(circulo(x + l - 14, CHAO - 100, 6) + circulo(x + l - 5, CHAO - 107, 8), '#d5d3cd', 'fumaca')] : [])]),
        ...(/agroindustria|laticinio/.test(e.tipo) ? [{ tipo: 'metal', d: ret(x - 26, CHAO - 66, 20, 66, 9) + (t > 1 ? ret(x - 48, CHAO - 56, 19, 56, 9) : ''), cor: '#c8ccce', marca: 'silo' } as Peca] : []),
        { tipo: 'massa', d: Array.from({ length: n }, (_, k) => `M${x + k * 46} ${CHAO - 46}L${x + k * 46} ${CHAO - 62}L${x + k * 46 + 46} ${CHAO - 46}z`).join(''), cor: esc, marca: 'telhado' },
        { tipo: 'massa', d: ret(x, CHAO - 46, l, 46, 0), cor, marca: 'predio' }, ...letreiro(x + l / 2, CHAO - 43, Math.min(l - 12, 150)),
        ...janelas(x + 10, CHAO - 25, Math.max(1, Math.floor((l - 62) / 22)), 1, 22, 0, 13, 9, luz && luz + 1), massa(ret(x + l - 44, CHAO - 26, 32, 26, 1), luz ? '#4b4f55' : '#6d7075', 'porta'), ...(luz ? caminhao(Math.min(x + l + 12, 406), e.tipo === 'laticinio' ? '#e9ecec' : '#c98f4a') : [])];
    }
    case 'torre': {
      const and = 3 + t, l = 74 + t * 6, x = 240 - l / 2, alto = 24 + and * 9.5, y = CHAO - alto;
      return [{ tipo: 'massa', d: ret(x + l - 6, CHAO - 36, 58, 36, 1), cor: misturar(cor, '#cfc8bb', 0.4), marca: 'anexo' }, ...janelas(x + l + 4, CHAO - 29, 3, 2, 15, 13, 9, 8, luz), { tipo: 'massa', d: ret(x, y, l, alto, 2), cor, marca: 'predio' }, ...janelas(x + 6, y + 6, Math.floor((l - 8) / 11), and - 1, 11, 9.5, 8, 6.4, luz && luz + 1),
        ...letreiro(240, CHAO - 29, l + 12), massa(ret(231, CHAO - 15, 18, 15, 1), luz ? '#f4e3b4' : '#3c4248', 'porta'), ...arvore(x - 20, 32), ...arvore(x - 46, 26)];
    }
    case 'obra': {
      const and = 2 + t, l = 92, x = 196, topo = CHAO - and * 13;
      return [{ tipo: 'linha', d: `M350 ${CHAO}V26M350 32H196M350 32H392M350 26L210 32M350 26L388 32M228 32V${topo - 14}`, larg: 2.4, cor: '#d09a2c', marca: 'guindaste' }, massa(ret(380, 32, 12, 9, 1), '#6d6a64'), massa(ret(218, topo - 14, 20, 5, 1), '#a8553c'),
        { tipo: 'massa', d: Array.from({ length: and + 1 }, (_, k) => ret(x, CHAO - k * 13 - 3, l, 3, 0.4)).join('') + [0, 1, 2, 3].map(k => ret(x + 2 + k * 28, topo, 4, and * 13, 0)).join(''), cor: '#b9b2a6', marca: 'predio' }, massa(Array.from({ length: Math.max(1, and - 2) }, (_, k) => ret(x + 6, CHAO - (k + 1) * 13 + 0.5, l - 12, 9, 0)).join(''), cor),
        ...(luz ? caminhao(96, '#d09a2c') : []), massa(ret(168, CHAO - 15, 148, 15, 0.6), '#e0cfa6', 'tapume'), ...letreiro(242, CHAO - 14, 126)];
    }
    case 'hangar':
      return [{ tipo: 'massa', d: `M128 ${CHAO}V${CHAO - 30}Q128 ${CHAO - 74} 214 ${CHAO - 74}Q300 ${CHAO - 74} 300 ${CHAO - 30}V${CHAO}z`, cor, marca: 'predio' }, massa(ret(144, CHAO - 38, 140, 38, 1), luz ? '#4b555c' : '#7c868c', 'porta'), ...letreiro(214, CHAO - 56, 118),
        ...(e.tipo === 'aeroespacial'
          ? [{ tipo: 'massa', d: `M360 ${CHAO - 6}V${CHAO - 78}Q360 ${CHAO - 96} 369 ${CHAO - 106}Q378 ${CHAO - 96} 378 ${CHAO - 78}V${CHAO - 6}z`, cor: '#eef0f0', marca: 'foguete' } as Peca, massa(`M360 ${CHAO - 26}l-9 20h9zM378 ${CHAO - 26}l9 20h-9z`, '#b5533c'), massa(circulo(369, CHAO - 78, 4), '#4f7fa0'), { tipo: 'linha', d: `M394 ${CHAO}V${CHAO - 92}M394 ${CHAO - 84}H379M394 ${CHAO - 50}H379`, larg: 2, cor: '#7b7f84' } as Peca]
          : Array.from({ length: Math.min(2, Math.ceil(t / 2)) }, (_, k): Peca => ({ tipo: 'grupo', t: `translate(${318 + k * 20} ${k * -34}) scale(${1 - k * 0.3})`, pecas: [{ tipo: 'massa', d: `M4 ${CHAO - 12}Q0 ${CHAO - 20} 8 ${CHAO - 21}L14 ${CHAO - 38}H23L27 ${CHAO - 22}H92Q108 ${CHAO - 21} 112 ${CHAO - 14}Q106 ${CHAO - 9} 92 ${CHAO - 9}H14Q6 ${CHAO - 9} 4 ${CHAO - 12}z`, cor: '#eceff0', marca: 'aviao' }, massa(`M44 ${CHAO - 13}H64L48 ${CHAO - 3}H38z`, '#b9c1c6'), massa(Array.from({ length: 8 }, (_, j) => circulo(36 + j * 7, CHAO - 17, 1.4)).join(''), '#4f6b7c'), massa(circulo(34, CHAO - 3, 3) + circulo(92, CHAO - 3, 3), '#26272a')] })))];
    default:
      return [...[90, 160, 320, 390].slice(0, t).flatMap((x, k): Peca[] => { const y = 40 + (k % 2) * 12; return [{ tipo: 'massa', d: `M${x - 1.6} ${y}L${x - 2.6} ${CHAO}H${x + 2.6}L${x + 1.6} ${y}z`, cor: '#e6e8e8', marca: 'turbina' }, massa([0, 120, 240].map(g => { const a = (g + k * 25 - 90) * Math.PI / 180, b = a + 0.16; return `M${x} ${y}L${(x + 12 * Math.cos(b)).toFixed(1)} ${(y + 12 * Math.sin(b)).toFixed(1)}L${(x + 31 * Math.cos(a)).toFixed(1)} ${(y + 31 * Math.sin(a)).toFixed(1)}z`; }).join(''), '#f2f3f2'), massa(circulo(x, y, 2.6), '#b8bcbd')]; }),
        { tipo: 'massa', d: ret(194, CHAO - 42, 92, 42, 2), cor, marca: 'predio' }, ...letreiro(240, CHAO - 38, 84), ...janelas(202, CHAO - 18, 2, 1, 16, 0, 11, 9, luz && luz + 1), massa(ret(250, CHAO - 20, 24, 20, 1), '#4b4f55', 'porta'),
        massa([300, 332].map(x => `M${x} ${CHAO - 4}l8-15h20l-8 15z`).join(''), '#2f4f73', 'painel')];
  }
}

export function amostraDaEmpresa77(e: Empresa): Amostra {
  const fechada = e.estado === 'encerrada' || e.estado === 'interditada', obra = e.estado === 'abrindo', crise = e.estado === 'em_crise';
  const suja = e.qualidade < 35, base = COR[e.tipo] ?? '#8a8f94', cor = suja || fechada ? misturar(base, '#8f887d', 0.45) : base;
  const gente = genteNaPorta77(e), tipo = PREDIO[e.tipo] ?? 'rua';
  // A calçada da esquerda primeiro; cada pessoa tem o seu lugar (nunca uma em cima da outra).
  const lugares = [186, 292, 168, 308, 150, 326, 204, 274];
  return {
    vb: [W, 150], pecas: [
      fundo(ret(0, 0, W, 150, 0), crise || fechada ? '#c9ced0' : '#cfe0e6', 'ceu'), ...(crise || fechada ? [fundo(elipse(110, 26, 40, 10) + elipse(360, 20, 52, 11), '#aeb4b6', 'nuvem')] : [fundo(circulo(428, 26, 12), '#f3cf73', 'sol'), fundo(elipse(92, 28, 30, 7), '#f2f5f4', 'nuvem')]),
      ...(['galpao', 'usina', 'zoo', 'parque', 'hangar'].includes(tipo) ? [fundo(`M0 ${CHAO}V${CHAO - 20}Q120 ${CHAO - 44} 240 ${CHAO - 22}T480 ${CHAO - 26}V${CHAO}z`, '#a9bd97', 'morro')] : [fundo([[0, 46, 40], [44, 50, 58], [378, 52, 50], [432, 48, 66]].map(([x, l, h]) => ret(x, CHAO - h, l, h, 1)).join(''), '#b9c2c2', 'cidade')]),
      fundo(ret(0, CHAO, W, 18, 0), tipo === 'usina' || tipo === 'zoo' ? '#8ea377' : '#a49c90', 'chao'),
      ...predio(e, tipo, cor, fechada || obra ? 0 : crise ? 1 : 3),
      ...(suja && !fechada ? [{ tipo: 'linha', d: `M206 ${CHAO - 34}l5 9-4 7 4 8M282 ${CHAO - 30}l-4 7 5 8`, larg: 1.3, cor: '#4a443d', marca: 'rachadura' } as Peca] : []),
      ...(fechada ? [massa(`M221 ${CHAO - 26}l36 20v6l-36-20zM257 ${CHAO - 26}l-36 20v6l36-20z`, '#9c7a4e', 'tabuas')] : []),
      ...(obra ? [{ tipo: 'linha', d: `M176 ${CHAO}V${CHAO - 52}M208 ${CHAO}V${CHAO - 52}M272 ${CHAO}V${CHAO - 52}M304 ${CHAO}V${CHAO - 52}M172 ${CHAO - 20}H308M172 ${CHAO - 40}H308`, larg: 2, cor: '#8a6a3f', marca: 'andaime' } as Peca] : []),
      ...lugares.slice(0, gente).flatMap((x, k) => pessoa(x, k))
    ]
  };
}

const LUGAR: Record<Predio, string> = { rua: 'um prédio na rua, com a placa e a vitrine', hotel: 'um hotel com a entrada coberta', museu: 'um prédio de colunas', zoo: 'a entrada, com os bichos atrás da cerca', parque: 'o portão de entrada', galpao: 'um galpão com a porta de carga', torre: 'um prédio de escritórios', obra: 'um canteiro com guindaste', hangar: 'um hangar', usina: 'uma usina com turbinas de vento e painéis solares' };
/** O que o desenho mostra, em palavras. */
export function descricaoDaEmpresa77(e: Empresa): string {
  const n = genteNaPorta77(e);
  const como = e.estado === 'encerrada' ? 'portas fechadas com tábuas' : e.estado === 'interditada' ? 'interditada, portas fechadas' : e.estado === 'abrindo' ? 'em obra, com andaimes' : e.estado === 'em_crise' ? 'quase sem movimento e com poucas luzes' : n >= 6 ? 'muita gente na frente' : n >= 3 ? 'algum movimento na frente' : 'pouco movimento na frente';
  return `${e.nome} por fora: ${LUGAR[PREDIO[e.tipo] ?? 'rua']}, ${como}${e.qualidade < 35 && e.estado !== 'encerrada' ? ', paredes malcuidadas' : ''}.`;
}
export function EmpresaPorFora77({ e }: { e: Empresa }) {
  return <Ilustracao a={amostraDaEmpresa77(e)} largura={480} rotulo={descricaoDaEmpresa77(e)} className="empresa-fora77" dados={{ 'data-tipo': e.tipo, 'data-estado': e.estado }} />;
}
