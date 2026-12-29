/**
 * REWORK 8 (Fase B) — o que anda na água e no ar, na mesma língua dos carros.
 *
 *   moto aquática  o casco curto, o banco em fila, o guidão, o jato de espuma atrás (a de três lugares é mais longa)
 *   lancha         o casco branco, o convés, o para-brisa e o motor de popa (a de 30 pés tem cabine e escotilhas)
 *   veleiro        o casco, o mastro, a vela grande e a buja (o de 31 pés tem cabine)
 *   aviões         ultraleve (asa alta, tubo leve), monomotor de asa alta (o 172: a asa em cima, a escora), de asa baixa
 *                  (o Archer), bimotor (as naceles com as hélices nas asas) e jato executivo (sem hélice, o motor na
 *                  cauda, as janelinhas, a cauda em T)
 *
 * Na água não há sombra no chão: há a linha d'água e o reflexo.
 */
import { cantos, circulo, elipse, ret, suave, type Amostra, type Peca } from './nucleo';
import { AVIOES_75, BARCOS_75 } from './veiculos75';

const AGUA = 110;
const BRANCO = '#efece5', PRETO = '#2b2826', CINZA = '#8d8983';
const agua = (x0: number, _x1: number): Peca => ({ tipo: 'linha', d: `M${x0} ${AGUA + 6}q8 -3 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0`, larg: 1.4, cor: '#6f93ad', marca: 'agua' });

export interface PerfilBarco { cabine?: boolean; longo?: boolean; /** VIDA 66 */ baixo?: boolean; targa?: boolean; leme?: boolean; tresConveses?: boolean }
export const MODELOS_BARCO: Record<string, PerfilBarco> = {
  ...BARCOS_75,
  seadoo_spark: {}, yamaha_vx: { longo: true },
  focker_242: {}, schaefer_303: { cabine: true, longo: true },
  delta_26: {}, fast_310: { cabine: true, longo: true },
  azimut_60: {}, schaefer_v66: { longo: true },
  // VIDA 66
  kawasaki_ultra310: { longo: true, baixo: true }, focker_272: { cabine: true }, nx_290: { longo: true, targa: true }, oceanis_40: { cabine: true, longo: true, leme: true }, ferretti_720: { longo: true, tresConveses: true }
};

export function barco(forma: 'jetski' | 'lancha' | 'veleiro' | 'iate', cor: string, versaoId?: string): Amostra {
  const m = (versaoId && MODELOS_BARCO[versaoId]) || {};
  const pecas: Peca[] = [];
  if (forma === 'jetski') {
    const x0 = m.longo ? 40 : 56, x1 = m.longo ? 200 : 190;
    pecas.push(
      // O casco: a popa baixa e reta, o bico que sobe; por cima, o convés branco, o banco em fila e o painel.
      { tipo: 'massa', d: cantos([[x0, AGUA - 14, 3], [x1 - 34, AGUA - 18, 10], [x1, AGUA - 30, 4], [x1 - 10, AGUA - 8, 8], [x1 - 44, AGUA + 3, 8], [x0 + 6, AGUA + 3, 3]]), cor, marca: 'casco' },
      { tipo: 'massa', d: cantos([[x0 + 2, AGUA - 14, 2], [x1 - 36, AGUA - 18, 8], [x1 - 6, AGUA - 28, 3], [x1 - 14, AGUA - 22, 4], [x0 + 4, AGUA - 9, 2]]), cor: BRANCO, semVolume: true, marca: 'conves' },
      { tipo: 'massa', d: suave([[x0 + 12, AGUA - 16], [x0 + 18, AGUA - 26], [x1 - 74, AGUA - 28], [x1 - 68, AGUA - 19]], true, 0.4), cor: PRETO, marca: 'banco' },
      { tipo: 'massa', d: suave([[x1 - 70, AGUA - 19], [x1 - 60, AGUA - 36], [x1 - 46, AGUA - 34], [x1 - 40, AGUA - 20]], true, 0.4), cor },
      { tipo: 'linha', d: `M${x1 - 56} ${AGUA - 40}l-6 -12h12`, larg: 2.4, marca: 'guidao' },
      { tipo: 'massa', d: suave([[x0 - 30, AGUA - 2], [x0 - 10, AGUA - 10], [x0 + 4, AGUA - 2], [x0 - 12, AGUA + 4]], true, 0.4), cor: '#dfe9ee', semVolume: true, opacidade: 0.9, marca: 'espuma' },
      agua(10, 230)
    );
  } else if (forma === 'iate') {
    // REWORK 12.4 — o iate: o casco alto e comprido, dois conveses (o salão e o flybridge em cima), a fileira de janelas.
    const x0 = 12, x1 = m.longo ? 232 : 224;
    pecas.push(
      { tipo: 'massa', d: cantos([[x0, AGUA - 30, 4], [x1 - 40, AGUA - 32, 10], [x1, AGUA - 40, 6], [x1 - 26, AGUA + 4, 8], [x0 + 8, AGUA + 4, 3]]), cor: BRANCO, marca: 'casco' },
      { tipo: 'massa', d: cantos([[x0 + 4, AGUA - 10, 2], [x1 - 18, AGUA - 12, 3], [x1 - 24, AGUA - 4, 2], [x0 + 8, AGUA - 3, 2]]), cor, semVolume: true, marca: 'faixa' },
      { tipo: 'massa', d: cantos([[x0 + 30, AGUA - 30, 3], [x1 - 64, AGUA - 32, 3], [x1 - 44, AGUA - 52, 8], [x0 + 40, AGUA - 54, 6]]), cor: BRANCO, marca: 'salao' },
      { tipo: 'massa', d: cantos([[x0 + 56, AGUA - 54, 3], [x1 - 90, AGUA - 54, 3], [x1 - 80, AGUA - 70, 6], [x0 + 64, AGUA - 70, 5]]), cor: BRANCO, marca: 'flybridge' },
      { tipo: 'vidro', d: cantos([[x0 + 44, AGUA - 36, 2], [x1 - 70, AGUA - 37, 2], [x1 - 60, AGUA - 47, 3], [x0 + 48, AGUA - 47, 2]]), marca: 'janelas' },
      { tipo: 'linha', d: `M${x0 + 70} ${AGUA - 72}v-14`, larg: 1.6, marca: 'antena' },
      agua(2, 238)
    );
  } else if (forma === 'lancha') {
    const x0 = 24, x1 = m.longo ? 222 : 206;
    pecas.push(
      { tipo: 'massa', d: cantos([[x0, AGUA - 22, 4], [x1 - 30, AGUA - 24, 10], [x1, AGUA - 30, 6], [x1 - 22, AGUA + 4, 8], [x0 + 6, AGUA + 4, 3]]), cor: BRANCO, marca: 'casco' },
      { tipo: 'massa', d: cantos([[x0 + 2, AGUA - 8, 2], [x1 - 14, AGUA - 10, 3], [x1 - 20, AGUA - 3, 2], [x0 + 6, AGUA - 2, 2]]), cor, semVolume: true, marca: 'faixa' },
      m.cabine
        ? { tipo: 'massa', d: cantos([[x0 + 40, AGUA - 24, 3], [x1 - 70, AGUA - 24, 3], [x1 - 50, AGUA - 46, 8], [x0 + 52, AGUA - 48, 6]]), cor: BRANCO, marca: 'cabine' }
        : { tipo: 'vidro', d: cantos([[x1 - 80, AGUA - 24, 1], [x1 - 64, AGUA - 40, 2], [x1 - 50, AGUA - 40, 2], [x1 - 58, AGUA - 24, 1]]), claro: true, marca: 'parabrisa' },
      ...(m.cabine ? [0, 1, 2].map(k => ({ tipo: 'vidro' as const, d: circulo(x0 + 66 + k * 18, AGUA - 34, 4), marca: 'escotilha' })) : []),
      { tipo: 'massa', d: ret(x0 - 10, AGUA - 30, 12, 26, 3), cor: PRETO, marca: 'motor' },
      { tipo: 'metal', d: ret(x0 - 6, AGUA - 6, 4, 12, 1), cor: CINZA },
      agua(4, 236)
    );
  } else {
    const x0 = 32, x1 = m.longo ? 214 : 200, mastro = (x0 + x1) / 2 + 6;
    pecas.push(
      { tipo: 'massa', d: cantos([[x0, AGUA - 14, 4], [x1, AGUA - 18, 6], [x1 - 22, AGUA + 4, 8], [x0 + 12, AGUA + 4, 4]]), cor, marca: 'casco' },
      ...(m.cabine ? [{ tipo: 'massa' as const, d: cantos([[x0 + 46, AGUA - 14, 2], [x1 - 64, AGUA - 15, 2], [x1 - 70, AGUA - 26, 5], [x0 + 52, AGUA - 26, 5]]), cor: BRANCO, marca: 'cabine' }, ...[0, 1].map(k => ({ tipo: 'vidro' as const, d: ret(x0 + 60 + k * 26, AGUA - 22, 14, 4, 1.5), marca: 'janela' }))] : []),
      { tipo: 'metal', d: ret(mastro - 1.4, 6, 2.8, AGUA - 20, 1), cor: '#b9b6b0', marca: 'mastro' },
      // A vela grande atrás do mastro e a buja na frente (o triângulo duplo é o veleiro).
      { tipo: 'massa', d: `M${mastro - 3} 10L${mastro - 3} ${AGUA - 22}L${x0 + 18} ${AGUA - 22}Z`, cor: BRANCO, marca: 'vela' },
      { tipo: 'massa', d: `M${mastro + 3} 14L${x1 - 8} ${AGUA - 20}L${mastro + 3} ${AGUA - 20}Z`, cor: '#e6e2d8', marca: 'buja' },
      agua(4, 236)
    );
  }
  // VIDA 66: o que é de cada modelo novo (o encosto e o difusor da moto aquática de alto desempenho, o arco da lancha de
  // proa aberta, a capota e a roda de leme do veleiro de cruzeiro, o terceiro convés do iate).
  if (m.baixo) pecas.push({ tipo: 'massa', d: suave([[50, AGUA - 27], [54, AGUA - 40], [68, AGUA - 38], [70, AGUA - 27]], true, 0.35), cor: PRETO, marca: 'encosto' }, { tipo: 'massa', d: cantos([[150, AGUA - 20, 1], [186, AGUA - 24, 2], [180, AGUA - 14, 2], [150, AGUA - 12, 1]]), cor: PRETO, semVolume: true, marca: 'faixa-lateral' });
  if (m.targa) pecas.push({ tipo: 'metal', d: cantos([[92, AGUA - 23, 1], [100, AGUA - 54, 4], [146, AGUA - 54, 4], [140, AGUA - 23, 1], [134, AGUA - 23, 1], [138, AGUA - 48, 3], [105, AGUA - 48, 3], [98, AGUA - 23, 1]]), cor: '#d8d5cd', marca: 'targa' });
  if (m.leme) pecas.push({ tipo: 'massa', d: suave([[54, AGUA - 14], [56, AGUA - 34], [82, AGUA - 34], [88, AGUA - 24], [86, AGUA - 14]], true, 0.3), cor: '#2f4a6b', marca: 'capota' }, { tipo: 'linha', d: circulo(46, AGUA - 22, 6), larg: 1.4, marca: 'roda-de-leme' });
  if (m.tresConveses) pecas.push({ tipo: 'massa', d: cantos([[84, AGUA - 70, 2], [138, AGUA - 70, 2], [144, AGUA - 82, 5], [90, AGUA - 83, 4]]), cor: BRANCO, marca: 'terceiro-conves' }, { tipo: 'vidro', d: cantos([[20, AGUA - 24, 1], [150, AGUA - 25, 1], [148, AGUA - 18, 1], [20, AGUA - 17, 1]]), marca: 'janelas-do-casco' });
  return { vb: [240, 132], pecas };
}

/* ------------------------------------------------------------------ Aviões */

const CHAO_AR = 106;
const helice = (x: number, y: number, r = 13): Peca[] => [
  { tipo: 'massa', d: ret(x - 1.4, y - r, 2.8, 2 * r, 1.4), cor: '#3a3633', semVolume: true, marca: 'helice' },
  { tipo: 'metal', d: elipse(x + 2, y, 4, 4.4), cor: '#d0ccc4', marca: 'spinner' }
];
const tremPequeno = (x: number, y: number): Peca[] => [
  { tipo: 'linha', d: `M${x} ${y}L${x - 3} ${CHAO_AR - 8}`, larg: 2 },
  { tipo: 'pneu', cx: x - 3, cy: CHAO_AR - 5, r: 5, aro: 'calota' }
];

/**
 * REWORK 9 — o mesmo tipo de avião, modelos diferentes: o que se vê de perfil e muda de um para o outro (o Excel tem a
 * asa embaixo, o P1 em cima; o Baron, o nariz comprido; o Seneca, a cabine com uma janela a mais; o Phenom e o Citation,
 * quantas janelinhas). Pouco — mas é o avião que a pessoa comprou.
 */
export interface PerfilAviao { asaBaixa?: boolean; narizLongo?: boolean; janelaExtra?: boolean; janelas?: number; /** VIDA 66 */ limpo?: boolean; winglet?: boolean; motorNaAsa?: boolean; oval?: boolean }
export const MODELOS_AVIAO: Record<string, PerfilAviao> = {
  ...AVIOES_75,
  inpaer_excel: { asaBaixa: true }, paradise_p1: {},
  piper_seneca: { janelaExtra: true }, beech_baron: { narizLongo: true },
  embraer_phenom100: { janelas: 4 }, cessna_citation_m2: { janelas: 6 },
  // VIDA 66
  cirrus_sr22: { janelaExtra: true, limpo: true }, diamond_da62: { narizLongo: true, janelaExtra: true }, embraer_phenom300: { janelas: 7, winglet: true }, hondajet: { janelas: 5, motorNaAsa: true }, gulfstream_g650: { janelas: 9, winglet: true, oval: true }
};

export function aviao(forma: 'ultraleve' | 'monomotor' | 'asa_baixa' | 'bimotor' | 'jato' | 'helicoptero', cor: string, versaoId?: string): Amostra {
  const m = (versaoId && MODELOS_AVIAO[versaoId]) || {};
  const fus = BRANCO;
  const pecas: Peca[] = [];
  if (forma === 'helicoptero') {
    // REWORK 12.4 — o helicóptero: a cabine em bolha, o cone de cauda fino com o rotor pequeno, o rotor grande em cima,
    // os esquis no chão (a turbina, no de cinco lugares, faz a cabine mais longa).
    const longo = versaoId === 'bell_505' || versaoId === 'airbus_h125';
    const xc = versaoId === 'airbus_h125' ? 144 : longo ? 150 : 156;
    pecas.push(
      { tipo: 'massa', d: suave([[xc - 50, 60], [xc - 10, 44], [xc + 30, 50], [xc + 44, 72], [xc + 30, 90], [xc - 46, 90]], true, 0.45), cor, marca: 'cabine' },
      { tipo: 'vidro', d: suave([[xc + 4, 50], [xc + 30, 54], [xc + 40, 72], [xc + 10, 74]], true, 0.4), marca: 'parabrisa' },
      { tipo: 'massa', d: cantos([[xc - 48, 64, 2], [30, 66, 2], [30, 72, 2], [xc - 48, 78, 2]]), cor, marca: 'cauda' },
      { tipo: 'massa', d: cantos([[24, 50, 2], [34, 50, 2], [36, 74, 2], [26, 74, 2]]), cor, marca: 'deriva' },
      { tipo: 'massa', d: elipse(30, 62, 3, 12), cor: '#3a3633', semVolume: true, marca: 'rotor-cauda' },
      { tipo: 'metal', d: ret(xc - 6, 34, 10, 12, 2), cor: '#9c9890', marca: 'mastro' },
      { tipo: 'massa', d: ret(xc - 92, 30, 176, 4, 2), cor: '#3a3633', semVolume: true, marca: 'rotor' },
      { tipo: 'linha', d: `M${xc - 30} 90l-4 10M${xc + 16} 90l4 10`, larg: 2 },
      { tipo: 'metal', d: ret(xc - 52, CHAO_AR - 6, 96, 4, 2), cor: '#8d8983', marca: 'esqui' }
    );
  } else if (forma === 'jato') {
    pecas.push(
      // A fuselagem longa, o nariz fino, a cauda em T, o motor colado na cauda, a fileira de janelinhas.
      { tipo: 'massa', d: suave([[20, 74], [40, 62], [180, 60], [222, 70], [228, 78], [200, 86], [40, 86], [22, 80]], true, 0.38), cor: fus, marca: 'fuselagem' },
      { tipo: 'massa', d: cantos([[24, 62, 2], [36, 24, 2], [46, 24, 2], [50, 64, 2]]), cor: fus, marca: 'cauda' },
      { tipo: 'massa', d: ret(22, 20, 36, 6, 3), cor: fus, marca: 'cauda-t' },
      m.motorNaAsa
        ? { tipo: 'massa', d: suave([[92, 60], [122, 52], [134, 60], [98, 68]], true, 0.4), cor: '#d8d4cb', marca: 'motor' }
        : { tipo: 'massa', d: suave([[44, 56], [76, 50], [84, 60], [50, 64]], true, 0.4), cor: '#d8d4cb', marca: 'motor' },
      ...(m.winglet ? [{ tipo: 'massa' as const, d: cantos([[90, 78, 1], [98, 78, 1], [100, 95, 1], [92, 95, 1]]), cor, marca: 'winglet' }] : []),
      { tipo: 'massa', d: cantos([[96, 82, 2], [150, 80, 2], [120, 96, 2], [92, 94, 2]]), cor: fus, marca: 'asa' },
      { tipo: 'massa', d: ret(60, 72, 150, 3, 1.5), cor, semVolume: true, marca: 'faixa' },
      ...Array.from({ length: m.janelas ?? 6 }, (_, k) => ({ tipo: 'vidro' as const, d: m.oval ? elipse(92 + k * (96 / (m.janelas ?? 6)), 68, 4, 2.8) : circulo(92 + k * (96 / (m.janelas ?? 6)), 68, 3.2), marca: 'janela' })),
      { tipo: 'vidro', d: suave([[200, 66], [214, 64], [220, 70], [206, 72]], true, 0.4), marca: 'cabine' },
      ...tremPequeno(186, 86), ...tremPequeno(110, 92)
    );
  } else {
    const baixa = forma === 'asa_baixa' || forma === 'bimotor' || !!m.asaBaixa;
    const leve = forma === 'ultraleve';
    const nariz = m.narizLongo ? 10 : 0;
    const yAsa = baixa ? 88 : 50;
    pecas.push(
      // A fuselagem com a cabine, a deriva e o profundor; a asa (em cima ou embaixo) e, no alto, a escora.
      { tipo: 'massa', d: suave(leve ? [[30, 70], [70, 66], [150, 60], [196, 66], [204, 78], [150, 88], [70, 80], [32, 76]] : [[24, 70], [60, 64], [150, 56], [200 + nariz, 62], [212 + nariz, 74], [200 + nariz, 88], [150, 92], [60, 82], [26, 78]], true, 0.38), cor: fus, marca: 'fuselagem' },
      { tipo: 'massa', d: cantos([[26, 66, 2], [34, 30, 2], [46, 30, 2], [54, 66, 2]]), cor, marca: 'deriva' },
      { tipo: 'massa', d: ret(18, 70, 40, 5, 2.5), cor: fus, marca: 'profundor' },
      { tipo: 'vidro', d: suave(baixa ? [[150, 58], [176, 54], [192, 64], [160, 66]] : [[150, 62], [182, 58], [196, 70], [156, 70]], true, 0.4), claro: leve, marca: 'cabine' },
      // A asa de perfil: a baixa aparece por baixo da fuselagem; a alta, em cima da cabine.
      { tipo: 'massa', d: cantos(baixa ? [[106, yAsa, 3], [178, yAsa - 3, 3], [182, yAsa + 3, 3], [104, yAsa + 8, 3]] : [[100, yAsa, 3], [192, yAsa - 2, 3], [192, yAsa + 7, 2], [100, yAsa + 7, 2]]), cor, marca: 'asa', attrs: { 'data-y': String(yAsa) } },
      { tipo: 'massa', d: ret(70, 74, 120, 3, 1.5), cor, semVolume: true, marca: 'faixa' }
    );
    if (m.limpo) pecas.push({ tipo: 'massa', d: suave([[74, 84], [80, 80], [92, 82], [88, 96], [74, 98]], true, 0.4), cor: fus, marca: 'polaina' });
    if (m.janelaExtra) pecas.push({ tipo: 'vidro', d: suave([[126, 62], [142, 60], [144, 68], [126, 69]], true, 0.4), marca: 'janela' });
    if (!baixa) pecas.push({ tipo: 'linha', d: `M${forma === 'ultraleve' ? 130 : 140} ${yAsa + 6}L${forma === 'ultraleve' ? 150 : 162} 82`, larg: 1.6, marca: 'escora' });
    if (forma === 'bimotor') {
      // As naceles nas asas, cada uma com a sua hélice; o nariz sem hélice.
      pecas.push({ tipo: 'massa', d: suave([[132, 80], [180, 78], [188, 84], [180, 90], [132, 90]], true, 0.4), cor: fus, marca: 'nacele' });
      pecas.push(...helice(190, 84, 12));
      pecas.push({ tipo: 'massa', d: suave([[214 + nariz, 72], [222 + nariz, 74], [214 + nariz, 80]], true, 0.4), cor: fus, marca: 'nariz' });
    } else {
      pecas.push(...helice(leve ? 206 : 214, 74, leve ? 11 : 13));
    }
    pecas.push(...tremPequeno(170, 90), ...tremPequeno(80, 82));
  }
  return { vb: [240, 132], chao: CHAO_AR, sombra: [118, 80], pecas };
}

