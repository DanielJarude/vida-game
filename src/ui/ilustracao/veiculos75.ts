/** VIDA 75 · O DESENHO de cada veículo novo (`motor/dados/veiculos75`): as medidas da ficha técnica, arredondadas, e o que é só dele. */
import type { Modelo13 } from './carros13';
import type { PerfilModerna } from './motos13';
import type { PerfilClassica } from './motosClassicas1291';
import type { PerfilBike, PerfilMoto } from './duasRodas';
import type { PerfilAviao, PerfilBarco } from './aguaEAr';

const PT = '#2b2826', DOURADO = '#c9a23a';
export const CARROS_75: Record<string, Modelo13> = {
  kwid_etech: { m: { L: 3734, H: 1500, W: 2423, D: 560, bf: 680 }, a: 'compacto', o: { nariz: 0.6, tT: 0.93, vao: 185 }, j: { farol: 'fino', rodas: 'calota', lanterna: 'bloco', cava: true } },
  gwm_ora03: { m: { L: 4235, H: 1603, W: 2650, D: 660, bf: 820 }, a: 'hatch', o: { curva: 1.3, nariz: 0.54, tT: 0.88 }, j: { farol: 'redondo', raios: 5, lanterna: 'bloco' } },
  geely_ex2: { m: { L: 4135, H: 1570, W: 2650, D: 620, bf: 760 }, a: 'hatch', o: { curva: 1.3, nariz: 0.5, tT: 0.93 }, j: { farol: 'gota', raios: 5, lanterna: 'fina', tetoCor: PT } },
  fiat_500e: { m: { L: 3632, H: 1527, W: 2322, D: 610, bf: 720 }, a: 'compacto', o: { curva: 1.7, nariz: 0.55, tT: 0.84, tras: 0.66 }, j: { farol: 'redondo', raios: 10, lanterna: 'bloco', portas: 2, colunas: [0.62] } },
  fiat_panda: { m: { L: 3653, H: 1551, W: 2300, D: 580, bf: 700 }, a: 'compacto', o: { curva: 1.1, nariz: 0.62, tT: 0.95, tras: 0.64 }, j: { farol: 'alto', rodas: 'calota', lanterna: 'vertical', rack: true, paraChoque: 'preto' } },
  vw_id3: { m: { L: 4261, H: 1568, W: 2770, D: 690, bf: 790 }, a: 'hatch', o: { nariz: 0.5, pb: 0.24, tT: 0.9 }, j: { farol: 'fino', raios: 5, lanterna: 'fina', tetoCor: PT } },
  honda_nbox: { m: { L: 3395, H: 1790, W: 2520, D: 540, bf: 500 }, a: 'suv', o: { cint: 0.55, nariz: 0.5, pb: 0.15, para: 0.1, tT: 0.985, tras: 0.55, vao: 145, curva: 0.7, folga: 2.6 }, j: { farol: 'quadrado', rodas: 'calota', lanterna: 'vertical', colunas: [0.45, 0.8] } },
  mini_cooper_s: { m: { L: 3858, H: 1432, W: 2495, D: 630, bf: 750 }, a: 'compacto', o: { nariz: 0.62, cint: 0.66, para: 0.13, tT: 0.93, curva: 1.2, vao: 125 }, j: { farol: 'redondo', raios: 5, lanterna: 'bloco', portas: 2, tetoCor: '#f0eee8', ponteiras: 2, moldura: 'cromo' } },
  byd_king: { m: { L: 4780, H: 1495, W: 2718, D: 650, bf: 960 }, a: 'seda', o: { nariz: 0.53, tT: 0.73, tras: 0.71 }, j: { farol: 'fino', raios: 10, lanterna: 'barra', portas: 4, moldura: 'cromo' } },
  nissan_sentra: { m: { L: 4646, H: 1456, W: 2712, D: 650, bf: 920 }, a: 'seda', o: { nariz: 0.54, curva: 0.9 }, j: { farol: 'gota', raios: 5, lanterna: 'vertical', portas: 4, tetoCor: PT } },
  skoda_octavia: { m: { L: 4689, H: 1470, W: 2686, D: 650, bf: 910 }, a: 'fastback', o: { tT: 0.7, tras: 0.71, cauda: 110, curva: 0.9 }, j: { farol: 'fino', raios: 6, lanterna: 'bloco', portas: 4, moldura: 'cromo' } },
  toyota_prius: { m: { L: 4599, H: 1420, W: 2750, D: 660, bf: 930 }, a: 'fastback', o: { nariz: 0.46, pb: 0.24, para: 0.25, tT: 0.62, tras: 0.72, cauda: 110 }, j: { farol: 'fino', raios: 10, lanterna: 'barra', portas: 4 } },
  honda_accord: { m: { L: 4971, H: 1450, W: 2830, D: 670, bf: 980 }, a: 'fastback', o: { nariz: 0.57, tT: 0.66, tras: 0.7, cauda: 110 }, j: { farol: 'fino', raios: 5, lanterna: 'barra', portas: 4, moldura: 'cromo' } },
  citroen_basalt: { m: { L: 4343, H: 1585, W: 2645, D: 650, bf: 810 }, a: 'suv_cupe', o: { nariz: 0.62, tT: 0.72, tras: 0.67, cauda: 80 }, j: { farol: 'alto', raios: 5, lanterna: 'bloco', cava: true, paraChoque: 'preto' } },
  toyota_yaris_cross: { m: { L: 4310, H: 1655, W: 2620, D: 670, bf: 870 }, a: 'suv', o: { tT: 0.91, nariz: 0.6, curva: 0.8 }, j: { farol: 'fino', raios: 10, lanterna: 'barra', cava: true, rack: true, tetoCor: PT } },
  honda_wrv: { m: { L: 4325, H: 1650, W: 2650, D: 660, bf: 850 }, a: 'suv', o: { tT: 0.96, nariz: 0.65, curva: 0.6 }, j: { farol: 'fino', raios: 5, lanterna: 'bloco', cava: true, rack: true, grade: true } },
  byd_yuan_pro: { m: { L: 4310, H: 1675, W: 2620, D: 670, bf: 850 }, a: 'suv', o: { tT: 0.9, nariz: 0.57, curva: 1.3 }, j: { farol: 'gota', raios: 5, lanterna: 'barra', rack: true } },
  kia_sportage: { m: { L: 4660, H: 1660, W: 2755, D: 710, bf: 930 }, a: 'suv', o: { tT: 0.93, nariz: 0.6, tras: 0.64 }, j: { farol: 'alto', raios: 6, lanterna: 'barra', rack: true, cava: true, colunas: [0.42, 0.78] } },
  peugeot_3008: { m: { L: 4542, H: 1641, W: 2739, D: 710, bf: 900 }, a: 'suv_cupe', o: { nariz: 0.62, tT: 0.76, tras: 0.66, cauda: 90 }, j: { farol: 'fino', raios: 10, lanterna: 'fina', cava: true, tetoCor: PT } },
  hyundai_ioniq5: { m: { L: 4635, H: 1605, W: 3000, D: 740, bf: 850 }, a: 'hatch', o: { curva: 0.4, nariz: 0.55, pb: 0.24, tT: 0.86, tras: 0.68, vao: 160 }, j: { farol: 'quadrado', raios: 10, lanterna: 'barra', cava: true } },
  subaru_outback: { m: { L: 4870, H: 1675, W: 2745, D: 700, bf: 970 }, a: 'suv', o: { cint: 0.62, nariz: 0.57, tT: 0.94, tras: 0.62, vao: 213 }, j: { farol: 'gota', raios: 5, lanterna: 'bloco', cava: true, rack: true, paraChoque: 'preto', colunas: [0.45, 0.73] } },
  kia_carnival: { m: { L: 5155, H: 1775, W: 3090, D: 710, bf: 950 }, a: 'suv', o: { cint: 0.57, nariz: 0.52, pb: 0.22, para: 0.19, tT: 0.96, vao: 170, folga: 2.8 }, j: { farol: 'fino', raios: 10, lanterna: 'barra', rack: true, moldura: 'cromo', colunas: [0.4, 0.7] } },
  gwm_haval_h9: { m: { L: 4950, H: 1930, W: 2850, D: 780, bf: 900 }, a: 'jipe', o: { nariz: 0.62, para: 0.1, tT: 0.97 }, j: { farol: 'redondo', raios: 6, lanterna: 'vertical', rack: true, estribo: true, cava: true, colunas: [0.45, 0.75] } },
  ram_rampage: { m: { L: 5028, H: 1780, W: 2994, D: 740, bf: 900 }, a: 'picape', o: { nariz: 0.64, vol: 0.64, tT: 0.62 }, j: { farol: 'fino', raios: 5, lanterna: 'bloco', grade: true, cava: true, colunas: [0.5], corAro: PT } },
  renault_oroch: { m: { L: 4719, H: 1634, W: 2829, D: 680, bf: 830 }, a: 'picape', o: { nariz: 0.62, vol: 0.68, tT: 0.66 }, j: { farol: 'alto', raios: 5, lanterna: 'vertical', rack: true, cava: true, paraChoque: 'preto', colunas: [0.48] } },
  vw_id_buzz: { m: { L: 4712, H: 1937, W: 2988, D: 740, bf: 800 }, a: 'suv', o: { cint: 0.54, nariz: 0.5, pb: 0.1, para: 0.13, tT: 0.98, tras: 0.54, curva: 1, vao: 150, folga: 2.4 }, j: { farol: 'fino', raios: 5, lanterna: 'barra', tetoCor: '#f0eee8', colunas: [0.36, 0.68] } },
  tesla_cybertruck: { m: { L: 5683, H: 1795, W: 3635, D: 880, bf: 850 }, a: 'fastback', o: { curva: 0.1, cint: 0.66, nariz: 0.55, pb: 0.1, para: 0.35, tT: 0.47, tras: 0.67, cauda: 20, vao: 220, folga: 4 }, j: { farol: 'fino', raios: 6, lanterna: 'barra', cava: true, colunas: [0.5], portas: 4 } },
  troller_t4: { m: { L: 4095, H: 1966, W: 2585, D: 790, bf: 600 }, a: 'jipe', o: { nariz: 0.62 }, j: { farol: 'redondo', rodas: 'cravos', lanterna: 'vertical', portas: 2, tomada: true, tetoCor: PT, estribo: true, cava: true } },
  lexus_es300h: { m: { L: 4975, H: 1445, W: 2870, D: 670, bf: 1000 }, a: 'luxo', o: { nariz: 0.55, tT: 0.7 }, j: { farol: 'gota', raios: 10, lanterna: 'fina', portas: 4, moldura: 'cromo', grade: true } },
  alfa_giulia: { m: { L: 4643, H: 1436, W: 2820, D: 670, bf: 800 }, a: 'luxo', o: { nariz: 0.54, curva: 1.3, tT: 0.71 }, j: { farol: 'gota', raios: 5, lanterna: 'fina', portas: 4, ponteiras: 2, perfilBaixo: true } },
  audi_rs6: { m: { L: 4995, H: 1487, W: 2929, D: 730, bf: 920 }, a: 'hatch', o: { nariz: 0.58, pb: 0.31, tT: 0.93, tras: 0.68, vao: 115 }, j: { farol: 'fino', raios: 10, lanterna: 'barra', rack: true, perfilBaixo: true, ponteiras: 2, difusor: true, colunas: [0.47, 0.72] } },
  porsche_panamera: { m: { L: 5049, H: 1423, W: 2950, D: 710, bf: 900 }, a: 'traseiro', o: { pb: 0.33, tT: 0.72, tras: 0.66, curva: 1.2, colCb: 300, cauda: 160 }, j: { farol: 'redondo', raios: 5, lanterna: 'barra', portas: 4, colunas: [0.55], perfilBaixo: true, ponteiras: 2 } },
  bmw_m2: { m: { L: 4580, H: 1403, W: 2747, D: 690, bf: 820 }, a: 'gt', o: { nariz: 0.57, pb: 0.37, tT: 0.74, curva: 0.6, cauda: 60 }, j: { farol: 'quadrado', raios: 10, lanterna: 'bloco', portas: 2, perfilBaixo: true, ponteiras: 4, saia: true, difusor: true } },
  maserati_mc20: { m: { L: 4669, H: 1221, W: 2700, D: 710, bf: 980 }, a: 'central', o: { nariz: 0.43, curva: 1.6, tT: 0.58, vol: 0.82 }, j: { farol: 'gota', raios: 5, lanterna: 'fina', portas: 2, perfilBaixo: true, difusor: true, tetoCor: PT } },
  audi_r8: { m: { L: 4426, H: 1240, W: 2650, D: 700, bf: 930 }, a: 'central', o: { nariz: 0.46, tT: 0.63 }, j: { farol: 'quadrado', raios: 10, lanterna: 'bloco', portas: 2, perfilBaixo: true, entrada: true, saia: true, ponteiras: 2 } },
  kombi_1969: { m: { L: 4280, H: 1940, W: 2400, D: 650, bf: 960 }, a: 'suv', o: { cint: 0.55, nariz: 0.53, pb: 0.05, para: 0.07, tT: 0.97, tras: 0.55, curva: 1, vao: 200, folga: 2.4 }, j: { farol: 'redondo', rodas: 'calota', lanterna: 'redonda', paraChoque: 'cromo', moldura: 'cromo', faixaBranca: true, colunas: [0.28, 0.5, 0.74] } },
  karmann_ghia_1968: { m: { L: 4140, H: 1330, W: 2400, D: 620, bf: 830 }, a: 'gt', o: { pb: 0.33, para: 0.13, tT: 0.6, tras: 0.6, nariz: 0.5, curva: 1.2, cauda: 200 }, j: { farol: 'redondo', rodas: 'calota', lanterna: 'redonda', paraChoque: 'cromo', moldura: 'cromo', espelho: 'cromo', portas: 2, faixaBranca: true } },
  gurgel_x12_1979: { m: { L: 3310, H: 1580, W: 2040, D: 640, bf: 620 }, a: 'jipe', o: { nariz: 0.55, curva: 0.6 }, j: { farol: 'redondo', rodas: 'cravos', lanterna: 'redonda', paraChoque: 'preto', portas: 2, capota: '#3a3633' } }
};

export const MOTOS_75: Record<string, PerfilModerna> = {
  yamaha_r15: { tipo: 'esportiva', motor: 'mono', quadro: 'viga', quadroCor: PT, garfo: 'invertido', garfoCor: DOURADO, farol: 'duplo', escape: 'curto', radiador: true, pequena: true, mola: '#3f6fb8', faixa: '#ecebe6' },
  voltz_evs: { tipo: 'naked', motor: 'mono', quadro: 'viga', quadroCor: '#7b7e83', farol: 'redondo', escape: 'curto', radiador: false, abas: true, pequena: true, mola: '#3d7a3a', faixa: '#3d7a3a' },
  bmw_g310gs: { tipo: 'aventura', motor: 'mono', quadro: 'tubular', quadroCor: '#a8281f', garfo: 'invertido', garfoCor: DOURADO, farol: 'anguloso', escape: 'lateral', rodas: 'liga', radiador: true, r: [22.5, 24], bico: true, bagageiro: true, mola: '#ecebe6', faixa: '#ecebe6' },
  triumph_scrambler400: { tipo: 'trail', motor: 'mono', quadro: 'tubular', garfo: 'invertido', garfoCor: DOURADO, farol: 'redondo', escape: 'duplo', rodas: 'liga', radiador: true, r: [22.5, 24], protetor: true, mola: PT, faixa: '#ecebe6' },
  honda_nc750x: { tipo: 'aventura', motor: 'bi', quadro: 'tubular', farol: 'anguloso', escape: 'curto', rodas: 'liga', radiador: true, r: [22.5, 22.5], parabrisa: true, bagageiro: true, mola: PT, faixa: PT },
  honda_cb1000r: { tipo: 'naked', motor: 'quatro', quadro: 'viga', quadroCor: '#3a3633', garfo: 'invertido', garfoCor: DOURADO, farol: 'redondo', escape: 'duplo', radiador: true, abas: false, mola: '#c8372d', faixa: '#a9a59e' },
  kawasaki_zx10r: { tipo: 'esportiva', motor: 'quatro', quadro: 'viga', quadroCor: PT, garfo: 'invertido', garfoCor: '#3a3633', farol: 'duplo', escape: 'lateral', radiador: true, asas: true, mola: '#3d7a3a', faixa: PT },
  harley_pan_america: { tipo: 'aventura', motor: 'v2', quadro: 'tubular', garfo: 'invertido', garfoCor: '#3a3633', farol: 'rasgo', escape: 'lateral', rodas: 'raios', radiador: true, r: [23, 24.5], parabrisa: true, protetor: true, malas: true, mola: '#e07b2c', faixa: '#e07b2c' }
};
export const RETRO_75: Record<string, PerfilClassica & { disco?: boolean; asaDeMorcego?: boolean; alforjes?: boolean; bagageiro?: boolean }> = {
  kawasaki_eliminator: { motor: 'paralelo', guidao: 'reto', tanque: 'longo', banco: 'duplo', escape: 'peixe', rodas: 'liga', motorCor: PT, faixa: '#3a3633', r: 21.5, disco: true },
  royal_enfield_gt650: { motor: 'paralelo', guidao: 'baixo', tanque: 'longo', banco: 'cafe', escape: 'dois', rodas: 'raios', motorCor: '#d9d6d0', faixa: '#ecebe6', r: 22.5, disco: true }
};
export const SCOOTERS_75: Record<string, PerfilMoto> = { honda_elite125: { bagageiro: true } };
export const BIKES_75: Record<string, PerfilBike> = { specialized_tarmac: { semCesta: true, aero: true }, soul_gravel: { garrafa: true, semCesta: true }, caloi_ceci: { base: 'cruiser', semDisco: true, garupa: true }, cannondale_topstone: { base: 'mtb', eletrica: true, garrafa: true, semCesta: true } };
export const BARCOS_75: Record<string, PerfilBarco> = { seadoo_gtx: { longo: true, targa: true }, focker_330: { cabine: true, longo: true, targa: true }, bavaria_c42: { longo: true, leme: true } };
export const AVIOES_75: Record<string, PerfilAviao> = { beech_bonanza: { narizLongo: true, janelaExtra: true }, praetor_600: { janelas: 8, winglet: true } };
