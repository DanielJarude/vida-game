/**
 * VIDA 75 · MAIS CARROS, MOTOS, BICICLETAS, BARCOS E AERONAVES. Modelos reais que faltavam, cada um com desenho próprio
 * (`ui/ilustracao`), o mercado onde se vende e o ano em que chegou às lojas (`DESDE_75`: a vida histórica só o vê a partir
 * dali, e nenhum usado é mais velho que o modelo).
 *
 * Preços (reais de 2026, cidade de custo 1,0) e anos: ESTIMATIVAS pela faixa e pela geração de cada modelo.
 */
import type { VersaoVeiculo } from './bens';

type V = VersaoVeiculo;
const AS: V['mercados'] = ['america_sul'], EU: V['mercados'] = ['europa'], NA: V['mercados'] = ['america_norte'], JP: V['mercados'] = ['asia'];
const EU_NA: V['mercados'] = ['europa', 'america_norte', 'oceania'];

export const VERSOES_75: readonly V[] = [
  // Compactos e sedãs
  { id: 'kwid_etech', classe: 'carro_compacto', marca: 'Renault', modelo: 'Kwid E-Tech', dica: 'subcompacto elétrico', faixa: 'economica', preco: 99990, artigo: 'o', pesoUsado: 0.6, forma: 'compacto', mercados: AS },
  { id: 'gwm_ora03', classe: 'carro_compacto', marca: 'GWM', modelo: 'Ora 03', dica: 'hatch elétrico de linhas redondas', faixa: 'alta', preco: 159000, artigo: 'o', pesoUsado: 0.5, forma: 'hatch' },
  { id: 'geely_ex2', classe: 'carro_compacto', marca: 'Geely', modelo: 'EX2', dica: 'hatch elétrico', faixa: 'intermediaria', preco: 123800, artigo: 'o', pesoUsado: 0.3, forma: 'hatch' },
  { id: 'fiat_500e', classe: 'carro_compacto', marca: 'Fiat', modelo: '500e', dica: 'subcompacto elétrico de duas portas', faixa: 'alta', preco: 215000, artigo: 'o', pesoUsado: 0.4, lugares: 4, forma: 'compacto' },
  { id: 'fiat_panda', classe: 'carro_compacto', marca: 'Fiat', modelo: 'Panda', dica: 'compacto alto e quadradinho', faixa: 'economica', preco: 88000, artigo: 'o', pesoUsado: 2.5, forma: 'compacto', mercados: EU },
  { id: 'vw_id3', classe: 'carro_compacto', marca: 'Volkswagen', modelo: 'ID.3', dica: 'hatch elétrico', faixa: 'alta', preco: 198000, artigo: 'o', pesoUsado: 0.8, forma: 'hatch', mercados: EU },
  { id: 'honda_nbox', classe: 'carro_compacto', marca: 'Honda', modelo: 'N-Box', dica: 'carrinho kei, alto como uma caixa', faixa: 'economica', preco: 82000, artigo: 'o', pesoUsado: 3, lugares: 4, forma: 'compacto', mercados: ['JP'] },
  { id: 'mini_cooper_s', classe: 'carro_compacto', marca: 'Mini', modelo: 'Cooper S', dica: 'hatch esportivo de duas portas', faixa: 'alta', preco: 259000, artigo: 'o', pesoUsado: 0.6, lugares: 4, forma: 'hatch' },
  { id: 'byd_king', classe: 'carro_sedan', marca: 'BYD', modelo: 'King', acabamento: 'híbrido plug-in', dica: 'sedã médio híbrido', faixa: 'intermediaria', preco: 169800, artigo: 'o', pesoUsado: 0.6, forma: 'seda' },
  { id: 'nissan_sentra', classe: 'carro_sedan', marca: 'Nissan', modelo: 'Sentra', dica: 'sedã médio', faixa: 'intermediaria', preco: 168000, artigo: 'o', pesoUsado: 1.2, forma: 'seda' },
  { id: 'skoda_octavia', classe: 'carro_sedan', marca: 'Škoda', modelo: 'Octavia', dica: 'sedã de porta-malas enorme', faixa: 'intermediaria', preco: 172000, artigo: 'o', pesoUsado: 2, forma: 'seda', mercados: EU },
  { id: 'toyota_prius', classe: 'carro_sedan', marca: 'Toyota', modelo: 'Prius', dica: 'híbrido de perfil em cunha', faixa: 'alta', preco: 205000, artigo: 'o', pesoUsado: 1, forma: 'seda' },
  { id: 'honda_accord', classe: 'carro_sedan', marca: 'Honda', modelo: 'Accord', dica: 'sedã grande híbrido', faixa: 'alta', preco: 318000, artigo: 'o', pesoUsado: 0.8, forma: 'seda' },
  // SUVs e picapes
  { id: 'citroen_basalt', classe: 'carro_suv', marca: 'Citroën', modelo: 'Basalt', dica: 'SUV cupê de entrada', faixa: 'economica', preco: 99000, artigo: 'o', pesoUsado: 1, forma: 'suv', mercados: AS },
  { id: 'toyota_yaris_cross', classe: 'carro_suv', marca: 'Toyota', modelo: 'Yaris Cross', acabamento: 'híbrido', dica: 'SUV compacto', faixa: 'intermediaria', preco: 166000, artigo: 'o', pesoUsado: 0.6, forma: 'suv' },
  { id: 'honda_wrv', classe: 'carro_suv', marca: 'Honda', modelo: 'WR-V', dica: 'SUV compacto', faixa: 'intermediaria', preco: 147000, artigo: 'o', pesoUsado: 0.6, forma: 'suv' },
  { id: 'byd_yuan_pro', classe: 'carro_suv', marca: 'BYD', modelo: 'Yuan Pro', dica: 'SUV compacto elétrico', faixa: 'alta', preco: 182800, artigo: 'o', pesoUsado: 0.5, forma: 'suv' },
  { id: 'kia_sportage', classe: 'carro_suv', marca: 'Kia', modelo: 'Sportage', dica: 'SUV médio', faixa: 'alta', preco: 235000, artigo: 'o', pesoUsado: 1, forma: 'suv_medio' },
  { id: 'peugeot_3008', classe: 'carro_suv', marca: 'Peugeot', modelo: '3008', dica: 'SUV médio de traseira inclinada', faixa: 'alta', preco: 249000, artigo: 'o', pesoUsado: 0.8, forma: 'suv_medio' },
  { id: 'hyundai_ioniq5', classe: 'carro_suv', marca: 'Hyundai', modelo: 'Ioniq 5', dica: 'elétrico de linhas retas', faixa: 'alta', preco: 345000, artigo: 'o', pesoUsado: 0.5, forma: 'suv_medio' },
  { id: 'subaru_outback', classe: 'carro_suv', marca: 'Subaru', modelo: 'Outback', dica: 'perua alta de tração integral', faixa: 'alta', preco: 262000, artigo: 'a', pesoUsado: 1, forma: 'suv_medio', mercados: EU_NA },
  { id: 'kia_carnival', classe: 'carro_suv_grande', marca: 'Kia', modelo: 'Carnival', dica: 'minivan de oito lugares', faixa: 'alta', preco: 395000, artigo: 'a', pesoUsado: 0.6, lugares: 8, forma: 'suv_grande' },
  { id: 'gwm_haval_h9', classe: 'carro_suv_grande', marca: 'GWM', modelo: 'Haval H9', acabamento: 'diesel 4x4', dica: 'SUV grande de sete lugares', faixa: 'alta', preco: 319000, artigo: 'o', pesoUsado: 0.5, lugares: 7, forma: 'suv_grande' },
  { id: 'ram_rampage', classe: 'utilitario', marca: 'RAM', modelo: 'Rampage', acabamento: 'R/T', dica: 'picape média esportiva', faixa: 'alta', preco: 275000, artigo: 'a', pesoUsado: 0, lugares: 5, forma: 'picape', mercados: AS },
  { id: 'renault_oroch', classe: 'utilitario', marca: 'Renault', modelo: 'Oroch', dica: 'picape intermediária', faixa: 'intermediaria', preco: 118000, artigo: 'a', pesoUsado: 0, lugares: 5, forma: 'picape', mercados: AS },
  { id: 'vw_id_buzz', classe: 'utilitario', marca: 'Volkswagen', modelo: 'ID. Buzz', dica: 'a Kombi elétrica', faixa: 'alta', preco: 480000, artigo: 'a', pesoUsado: 0, lugares: 7, forma: 'suv_grande' },
  { id: 'tesla_cybertruck', classe: 'picape_grande', marca: 'Tesla', modelo: 'Cybertruck', dica: 'picape elétrica de aço em chapas retas', faixa: 'alta', preco: 640000, artigo: 'a', pesoUsado: 0, lugares: 5, forma: 'picape', mercados: NA },
  { id: 'troller_t4', classe: 'offroad', marca: 'Troller', modelo: 'T4', dica: 'jipe brasileiro de duas portas', faixa: 'intermediaria', preco: 175000, artigo: 'o', pesoUsado: 0, lugares: 4, forma: 'suv', mercados: AS },
  // Luxo, esportivos e clássicos
  { id: 'lexus_es300h', classe: 'carro_luxo', marca: 'Lexus', modelo: 'ES 300h', dica: 'sedã híbrido silencioso', faixa: 'intermediaria', preco: 399000, artigo: 'o', pesoUsado: 0.6, forma: 'seda' },
  { id: 'alfa_giulia', classe: 'carro_luxo', marca: 'Alfa Romeo', modelo: 'Giulia', dica: 'sedã esportivo italiano', faixa: 'intermediaria', preco: 410000, artigo: 'o', pesoUsado: 0.8, forma: 'seda', mercados: EU_NA },
  { id: 'audi_rs6', classe: 'carro_luxo', marca: 'Audi', modelo: 'RS 6 Avant', dica: 'perua de 600 cavalos', faixa: 'alta', preco: 1290000, artigo: 'a', pesoUsado: 0.2, forma: 'seda' },
  { id: 'porsche_panamera', classe: 'carro_luxo', marca: 'Porsche', modelo: 'Panamera', dica: 'esportivo de quatro portas', faixa: 'alta', preco: 1050000, artigo: 'o', pesoUsado: 0.3, lugares: 4, forma: 'esportivo' },
  { id: 'bmw_m2', classe: 'carro_luxo', marca: 'BMW', modelo: 'M2', dica: 'cupê compacto de tração traseira', faixa: 'alta', preco: 680000, artigo: 'o', pesoUsado: 0.3, lugares: 4, forma: 'esportivo' },
  { id: 'maserati_mc20', classe: 'superesportivo', marca: 'Maserati', modelo: 'MC20', dica: 'V6 central e portas que sobem', faixa: 'alta', preco: 3400000, artigo: 'o', pesoUsado: 0, lugares: 2, forma: 'esportivo' },
  { id: 'audi_r8', classe: 'superesportivo', marca: 'Audi', modelo: 'R8 V10', dica: 'V10 aspirado, motor central', faixa: 'intermediaria', preco: 1650000, artigo: 'o', pesoUsado: 0, lugares: 2, forma: 'esportivo' },
  { id: 'kombi_1969', classe: 'classico', marca: 'Volkswagen', modelo: 'Kombi Corujinha', dica: 'clássica de 1969', faixa: 'economica', preco: 135000, artigo: 'a', pesoUsado: 2, ano: 1969, lugares: 9, forma: 'suv_grande', usoMensal: 420 },
  { id: 'karmann_ghia_1968', classe: 'classico', marca: 'Volkswagen', modelo: 'Karmann-Ghia', dica: 'cupê clássico de 1968', faixa: 'intermediaria', preco: 145000, artigo: 'o', pesoUsado: 1.5, ano: 1968, lugares: 4, forma: 'esportivo', usoMensal: 420 },
  { id: 'gurgel_x12_1979', classe: 'classico', marca: 'Gurgel', modelo: 'X-12', dica: 'jipinho brasileiro de 1979', faixa: 'economica', preco: 58000, artigo: 'o', pesoUsado: 1.5, ano: 1979, lugares: 4, forma: 'suv', usoMensal: 340, mercados: AS },
  // Motos
  { id: 'honda_elite125', classe: 'moto_pequena', marca: 'Honda', modelo: 'Elite 125', dica: 'scooter 125 cc de entrada', faixa: 'economica', preco: 13900, artigo: 'a', pesoUsado: 2, forma: 'scooter', mercados: AS },
  { id: 'yamaha_r15', classe: 'moto_pequena', marca: 'Yamaha', modelo: 'YZF-R15', dica: 'esportiva 155 cc', faixa: 'intermediaria', preco: 20500, artigo: 'a', pesoUsado: 1, forma: 'esportiva' },
  { id: 'voltz_evs', classe: 'moto_pequena', marca: 'Voltz', modelo: 'EVS', dica: 'moto elétrica urbana', faixa: 'intermediaria', preco: 21900, artigo: 'a', pesoUsado: 0.4, usoMensal: 70, forma: 'street', mercados: AS },
  { id: 'bmw_g310gs', classe: 'moto_media', marca: 'BMW', modelo: 'G 310 GS', dica: 'aventureira 313 cc', faixa: 'intermediaria', preco: 38900, artigo: 'a', pesoUsado: 0.8, usoMensal: 290, forma: 'trail' },
  { id: 'triumph_scrambler400', classe: 'moto_media', marca: 'Triumph', modelo: 'Scrambler 400 X', dica: 'scrambler 398 cc', faixa: 'intermediaria', preco: 33990, artigo: 'a', pesoUsado: 0.6, usoMensal: 270, forma: 'trail' },
  { id: 'kawasaki_eliminator', classe: 'moto_media', marca: 'Kawasaki', modelo: 'Eliminator 450', dica: 'custom leve de 451 cc', faixa: 'intermediaria', preco: 39990, artigo: 'a', pesoUsado: 0.5, usoMensal: 290, forma: 'cruiser' },
  { id: 'royal_enfield_gt650', classe: 'moto_media', marca: 'Royal Enfield', modelo: 'Continental GT 650', dica: 'café racer 648 cc', faixa: 'intermediaria', preco: 34500, artigo: 'a', pesoUsado: 0.7, usoMensal: 290, forma: 'street' },
  { id: 'honda_nc750x', classe: 'moto_media', marca: 'Honda', modelo: 'NC 750X', dica: 'crossover 745 cc com porta-capacete', faixa: 'alta', preco: 57500, artigo: 'a', pesoUsado: 0.8, usoMensal: 330, forma: 'trail' },
  { id: 'honda_cb1000r', classe: 'moto_grande', marca: 'Honda', modelo: 'CB 1000R', dica: 'naked 998 cc de farol redondo', faixa: 'intermediaria', preco: 82000, artigo: 'a', pesoUsado: 0.6, forma: 'street' },
  { id: 'kawasaki_zx10r', classe: 'moto_grande', marca: 'Kawasaki', modelo: 'Ninja ZX-10R', dica: 'superesportiva 998 cc', faixa: 'alta', preco: 119000, artigo: 'a', pesoUsado: 0.5, forma: 'esportiva' },
  { id: 'harley_pan_america', classe: 'moto_grande', marca: 'Harley-Davidson', modelo: 'Pan America 1250', dica: 'big trail americana', faixa: 'alta', preco: 129000, artigo: 'a', pesoUsado: 0.4, forma: 'trail' },
  // Bicicletas, patinete, quadriciclo
  { id: 'specialized_tarmac', classe: 'bike', marca: 'Specialized', modelo: 'Tarmac SL7', dica: 'bicicleta de corrida em carbono', faixa: 'alta', preco: 32000, artigo: 'a', pesoUsado: 0.3, forma: 'estrada' },
  { id: 'soul_gravel', classe: 'bike', marca: 'Soul', modelo: 'Gravel', dica: 'guidão de corrida e pneu de terra', faixa: 'alta', preco: 7900, artigo: 'a', pesoUsado: 0.6, forma: 'estrada' },
  { id: 'caloi_ceci', classe: 'bike', marca: 'Caloi', modelo: 'Ceci', dica: 'bicicleta de passeio com cestinha', faixa: 'economica', preco: 1190, artigo: 'a', pesoUsado: 1.5, forma: 'urbana', mercados: AS },
  { id: 'cannondale_topstone', classe: 'bike_eletrica', marca: 'Cannondale', modelo: 'Topstone Neo', dica: 'bicicleta elétrica de longa distância', faixa: 'alta', preco: 34000, artigo: 'a', pesoUsado: 0.3, forma: 'eletrica' },
  // Na água e no ar
  { id: 'seadoo_gtx', classe: 'jetski', marca: 'Sea-Doo', modelo: 'GTX Limited', dica: 'moto aquática de passeio para três', faixa: 'alta', preco: 158000, artigo: 'a', pesoUsado: 0.4, forma: 'jetski' },
  { id: 'focker_330', classe: 'lancha', marca: 'Fibrafort', modelo: 'Focker 333', dica: 'lancha de 33 pés com dois camarotes', faixa: 'alta', preco: 1250000, artigo: 'a', pesoUsado: 0.4, forma: 'lancha' },
  { id: 'bavaria_c42', classe: 'veleiro', marca: 'Bavaria', modelo: 'C42', dica: 'veleiro de 42 pés, popa larga', faixa: 'alta', preco: 2350000, artigo: 'o', pesoUsado: 0.3, usoMensal: 7000, forma: 'veleiro' },
  { id: 'beech_bonanza', classe: 'monomotor', marca: 'Beechcraft', modelo: 'Bonanza G36', dica: 'monomotor de seis lugares', faixa: 'alta', preco: 6900000, artigo: 'o', pesoUsado: 0.6, forma: 'asa_baixa' },
  { id: 'praetor_600', classe: 'jato', marca: 'Embraer', modelo: 'Praetor 600', dica: 'jato executivo que cruza o oceano', faixa: 'alta', preco: 118000000, artigo: 'o', pesoUsado: 0.2, usoMensal: 170000, forma: 'jato' }
];

/** O ano de chegada às lojas. */
export const DESDE_75: Readonly<Record<string, number>> = {
  kwid_etech: 2022, gwm_ora03: 2023, geely_ex2: 2025, fiat_500e: 2021, fiat_panda: 2012, vw_id3: 2020, honda_nbox: 2011, mini_cooper_s: 2014, byd_king: 2024, nissan_sentra: 2023, skoda_octavia: 2013,
  toyota_prius: 2016, honda_accord: 2018, citroen_basalt: 2024, toyota_yaris_cross: 2025, honda_wrv: 2025, byd_yuan_pro: 2024, kia_sportage: 2022, peugeot_3008: 2017, hyundai_ioniq5: 2021, subaru_outback: 2015,
  kia_carnival: 2021, gwm_haval_h9: 2025, ram_rampage: 2023, renault_oroch: 2015, vw_id_buzz: 2023, tesla_cybertruck: 2024, troller_t4: 2015, lexus_es300h: 2019, alfa_giulia: 2016, audi_rs6: 2020, porsche_panamera: 2017,
  bmw_m2: 2023, maserati_mc20: 2021, audi_r8: 2015, honda_elite125: 2019, yamaha_r15: 2023, voltz_evs: 2021, bmw_g310gs: 2017, triumph_scrambler400: 2024, kawasaki_eliminator: 2024, royal_enfield_gt650: 2020,
  honda_nc750x: 2014, honda_cb1000r: 2019, kawasaki_zx10r: 2011, harley_pan_america: 2021, specialized_tarmac: 2020, soul_gravel: 2019, caloi_ceci: 1972, cannondale_topstone: 2020, seadoo_gtx: 2018, focker_330: 2020,
  bavaria_c42: 2020, beech_bonanza: 2006, praetor_600: 2019
};
