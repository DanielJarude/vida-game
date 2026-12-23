/**
 * VIDA 66 · MAIS CARROS, MOTOS, BARCOS E AERONAVES, E CINCO TIPOS NOVOS (motorhome, quadriciclo, patinete elétrico, barco de
 * pesca, catamarã). Modelos reais, cada um com o ano em que chegou às lojas do Brasil (`DESDE_66`: a vida histórica só o
 * vê a partir dali, e nenhum usado é mais velho que o próprio modelo).
 *
 * PREÇOS (reais de 2026, cidade de custo 1,0): os do Tera, do Kardian, da Hornet, da Transalp, da V-Strom e da Speed 400
 * partem de preço anunciado; os outros são ESTIMATIVA pela faixa do modelo. Os anos são os de lançamento no Brasil
 * (APROXIMAÇÃO quando a geração mudou o carro). As fontes estão em `docs/VIDA66-REPORT.md`.
 *
 * O motorhome sobre van anda com a carteira B: a lei 12.452/2011 permite até 6 toneladas. O patinete não pede carteira nem
 * placa (Resolução Contran 996/2023). O quadriciclo é de trilha e de sítio (`foraDaRua`): não leva ninguém ao trabalho.
 */
import type { ModeloVeiculo, VersaoVeiculo } from './bens';

export const CLASSES_66: readonly ModeloVeiculo[] = [
  { id: 'motorhome', nome: 'motorhome', categoria: 'carro', preco: 520000, usoMensal: 1300, taxaAnual: 0.045, idadeMin: 18, cnh: true, lugares: 4, conforto: 4, fragilidade: 1.2, descricao: 'Cama, cozinha e banheiro sobre rodas: a pousada vai junto. Na cidade, não cabe em vaga nenhuma.', usado: false, fatorConserto: 1.6, pesoUsado: 0 },
  { id: 'quadriciclo', nome: 'quadriciclo', categoria: 'moto', foraDaRua: true, preco: 52000, usoMensal: 180, taxaAnual: 0.015, idadeMin: 18, cnh: false, lugares: 1, conforto: 2, fragilidade: 1.1, descricao: 'Quatro pneus de cravo para a trilha e o sítio. Não é para a rua: vai até a trilha na carretinha.', usado: false, fatorConserto: 1.3, pesoUsado: 0 },
  { id: 'patinete', nome: 'patinete elétrico', categoria: 'bicicleta', preco: 3200, usoMensal: 20, taxaAnual: 0, idadeMin: 16, cnh: false, lugares: 1, conforto: 1, fragilidade: 1, descricao: 'Dobra, cabe embaixo da mesa e resolve o trajeto curto. Pede capacete, e a bateria um dia cansa.', usado: false, fatorConserto: 1, pesoUsado: 0, eletrica: true },
  { id: 'barco_pesca', nome: 'barco de pesca', categoria: 'embarcacao', preco: 38000, usoMensal: 350, taxaAnual: 0.03, idadeMin: 18, cnh: false, habilitacao: 'nautica', raro: true, lugares: 4, conforto: 2, fragilidade: 0.9, descricao: 'Casco simples, motor de popa e silêncio: é barco de madrugada, de isca e de conversa baixa.', usado: true, fatorConserto: 1.2, pesoUsado: 0.6 },
  { id: 'catamara', nome: 'catamarã', categoria: 'embarcacao', preco: 3900000, usoMensal: 15000, taxaAnual: 0.035, idadeMin: 18, cnh: false, habilitacao: 'nautica', raro: true, lugares: 10, conforto: 5, fragilidade: 1, descricao: 'Dois cascos e um salão no meio: balança pouco, encalha na praia rasa e dorme a família inteira.', usado: true, fatorConserto: 2.8, pesoUsado: 0.15 }
];

type V = VersaoVeiculo;
const AS: V['mercados'] = ['america_sul'];
export const VERSOES_66: readonly V[] = [
  // Carros
  { id: 'vw_tcross', classe: 'carro_suv', marca: 'Volkswagen', modelo: 'T-Cross', dica: 'SUV compacto', faixa: 'intermediaria', preco: 145000, artigo: 'o', pesoUsado: 2, forma: 'suv' },
  { id: 'vw_tera', classe: 'carro_suv', marca: 'Volkswagen', modelo: 'Tera', dica: 'SUV compacto de entrada', faixa: 'intermediaria', preco: 105000, artigo: 'o', pesoUsado: 1, forma: 'suv', mercados: AS },
  { id: 'vw_taos', classe: 'carro_suv', marca: 'Volkswagen', modelo: 'Taos', dica: 'SUV médio', faixa: 'alta', preco: 205000, artigo: 'o', pesoUsado: 1, forma: 'suv_medio' },
  { id: 'vw_amarok', classe: 'carro_suv_grande', marca: 'Volkswagen', modelo: 'Amarok', acabamento: 'V6 diesel', dica: 'picape média', faixa: 'alta', preco: 315000, artigo: 'a', pesoUsado: 1, lugares: 5, forma: 'picape' },
  { id: 'fiat_pulse', classe: 'carro_suv', marca: 'Fiat', modelo: 'Pulse', dica: 'SUV compacto', faixa: 'intermediaria', preco: 112000, artigo: 'o', pesoUsado: 1.5, forma: 'suv', mercados: AS },
  { id: 'fiat_fastback', classe: 'carro_suv', marca: 'Fiat', modelo: 'Fastback', dica: 'SUV cupê', faixa: 'intermediaria', preco: 135000, artigo: 'o', pesoUsado: 1.2, forma: 'suv', mercados: AS },
  { id: 'fiat_cronos', classe: 'carro_sedan', marca: 'Fiat', modelo: 'Cronos', dica: 'sedã compacto', faixa: 'intermediaria', preco: 107000, artigo: 'o', pesoUsado: 2, forma: 'seda', mercados: AS },
  { id: 'renault_kardian', classe: 'carro_suv', marca: 'Renault', modelo: 'Kardian', dica: 'SUV compacto', faixa: 'intermediaria', preco: 112690, artigo: 'o', pesoUsado: 0.8, forma: 'suv', mercados: AS },
  { id: 'renault_duster', classe: 'carro_suv', marca: 'Renault', modelo: 'Duster', dica: 'SUV compacto', faixa: 'intermediaria', preco: 138000, artigo: 'o', pesoUsado: 2, forma: 'suv' },
  { id: 'honda_hrv', classe: 'carro_suv', marca: 'Honda', modelo: 'HR-V', dica: 'SUV compacto', faixa: 'alta', preco: 165000, artigo: 'o', pesoUsado: 2, forma: 'suv' },
  { id: 'nissan_kicks', classe: 'carro_suv', marca: 'Nissan', modelo: 'Kicks', dica: 'SUV compacto', faixa: 'intermediaria', preco: 150000, artigo: 'o', pesoUsado: 2, forma: 'suv' },
  { id: 'nissan_frontier', classe: 'carro_suv_grande', marca: 'Nissan', modelo: 'Frontier', acabamento: '2.3 diesel 4x4', dica: 'picape média', faixa: 'alta', preco: 265000, artigo: 'a', pesoUsado: 1, lugares: 5, forma: 'picape' },
  { id: 'peugeot_2008', classe: 'carro_suv', marca: 'Peugeot', modelo: '2008', dica: 'SUV compacto', faixa: 'intermediaria', preco: 140000, artigo: 'o', pesoUsado: 1.2, forma: 'suv' },
  { id: 'chevrolet_montana', classe: 'utilitario', marca: 'Chevrolet', modelo: 'Montana', acabamento: '1.2 turbo cabine dupla', dica: 'picape intermediária', faixa: 'intermediaria', preco: 145000, artigo: 'a', pesoUsado: 0, lugares: 5, forma: 'picape', mercados: AS },
  { id: 'ford_maverick_22', classe: 'utilitario', marca: 'Ford', modelo: 'Maverick', acabamento: 'Lariat', dica: 'picape intermediária', faixa: 'alta', preco: 245000, artigo: 'a', pesoUsado: 0, lugares: 5, forma: 'picape', mercados: ['america_norte', 'america_sul'] },
  { id: 'mitsubishi_triton', classe: 'carro_suv_grande', marca: 'Mitsubishi', modelo: 'Triton', acabamento: '2.4 diesel 4x4', dica: 'picape média', faixa: 'alta', preco: 295000, artigo: 'a', pesoUsado: 1, lugares: 5, forma: 'picape' },
  { id: 'chery_tiggo7', classe: 'carro_suv', marca: 'Caoa Chery', modelo: 'Tiggo 7', dica: 'SUV médio', faixa: 'alta', preco: 170000, artigo: 'o', pesoUsado: 1, forma: 'suv_medio', mercados: AS },
  { id: 'byd_dolphin_mini', classe: 'carro_compacto', marca: 'BYD', modelo: 'Dolphin Mini', dica: 'compacto elétrico', faixa: 'intermediaria', preco: 119000, artigo: 'o', pesoUsado: 0.6, forma: 'compacto' },
  { id: 'byd_song_plus', classe: 'carro_suv', marca: 'BYD', modelo: 'Song Plus', acabamento: 'híbrido plug-in', dica: 'SUV médio híbrido', faixa: 'alta', preco: 245000, artigo: 'o', pesoUsado: 0.8, forma: 'suv_medio' },
  { id: 'byd_seal', classe: 'carro_sedan', marca: 'BYD', modelo: 'Seal', dica: 'sedã elétrico', faixa: 'alta', preco: 299000, artigo: 'o', pesoUsado: 0.4, forma: 'seda' },
  { id: 'gwm_haval_h6', classe: 'carro_suv', marca: 'GWM', modelo: 'Haval H6', acabamento: 'híbrido', dica: 'SUV médio híbrido', faixa: 'alta', preco: 220000, artigo: 'o', pesoUsado: 0.8, forma: 'suv_medio' },
  { id: 'volvo_ex30', classe: 'carro_suv', marca: 'Volvo', modelo: 'EX30', dica: 'SUV elétrico compacto', faixa: 'alta', preco: 239000, artigo: 'o', pesoUsado: 0.4, forma: 'suv' },
  { id: 'bmw_x1', classe: 'carro_suv', marca: 'BMW', modelo: 'X1', dica: 'SUV compacto de luxo', faixa: 'alta', preco: 325000, artigo: 'o', pesoUsado: 1, forma: 'suv' },
  { id: 'audi_q3', classe: 'carro_suv', marca: 'Audi', modelo: 'Q3', dica: 'SUV compacto de luxo', faixa: 'alta', preco: 330000, artigo: 'o', pesoUsado: 1, forma: 'suv' },
  { id: 'tesla_model_y', classe: 'carro_suv', marca: 'Tesla', modelo: 'Model Y', acabamento: 'elétrico, importação independente', dica: 'SUV elétrico', faixa: 'alta', preco: 390000, artigo: 'o', pesoUsado: 0.3, forma: 'suv_medio' },
  // Motos
  { id: 'honda_adv160', classe: 'moto_pequena', marca: 'Honda', modelo: 'ADV 160', dica: 'scooter 160 cc aventureira', faixa: 'intermediaria', preco: 24500, artigo: 'a', pesoUsado: 1, forma: 'scooter' },
  { id: 'yamaha_crosser', classe: 'moto_pequena', marca: 'Yamaha', modelo: 'Crosser 150', dica: 'moto 150 cc trail', faixa: 'intermediaria', preco: 21500, artigo: 'a', pesoUsado: 1.5, forma: 'trail', mercados: AS },
  { id: 'yamaha_xmax', classe: 'moto_media', marca: 'Yamaha', modelo: 'XMax 250', dica: 'scooter 250 cc', faixa: 'intermediaria', preco: 34500, artigo: 'a', pesoUsado: 0.8, usoMensal: 270, forma: 'scooter' },
  { id: 'bajaj_dominar400', classe: 'moto_media', marca: 'Bajaj', modelo: 'Dominar 400', dica: 'moto 373 cc de estrada', faixa: 'intermediaria', preco: 25500, artigo: 'a', pesoUsado: 0.8, usoMensal: 260, forma: 'street' },
  { id: 'triumph_speed400', classe: 'moto_media', marca: 'Triumph', modelo: 'Speed 400', dica: 'moto 398 cc clássica', faixa: 'intermediaria', preco: 29990, artigo: 'a', pesoUsado: 0.6, usoMensal: 260, forma: 'street' },
  { id: 'royal_enfield_meteor', classe: 'moto_media', marca: 'Royal Enfield', modelo: 'Meteor 350', dica: 'moto 350 cc custom', faixa: 'intermediaria', preco: 26500, artigo: 'a', pesoUsado: 0.8, usoMensal: 240, forma: 'cruiser' },
  { id: 'honda_hornet750', classe: 'moto_media', marca: 'Honda', modelo: 'CB 750 Hornet', dica: 'moto 755 cc naked', faixa: 'alta', preco: 53694, artigo: 'a', pesoUsado: 0.6, usoMensal: 350, forma: 'street' },
  { id: 'kawasaki_versys650', classe: 'moto_media', marca: 'Kawasaki', modelo: 'Versys 650', dica: 'moto 650 cc de estrada', faixa: 'alta', preco: 52000, artigo: 'a', pesoUsado: 0.7, usoMensal: 340, forma: 'trail' },
  { id: 'honda_transalp', classe: 'moto_media', marca: 'Honda', modelo: 'XL 750 Transalp', dica: 'moto 755 cc de aventura', faixa: 'alta', preco: 65545, artigo: 'a', pesoUsado: 0.5, usoMensal: 360, forma: 'trail' },
  { id: 'suzuki_vstrom800', classe: 'moto_media', marca: 'Suzuki', modelo: 'V-Strom 800DE', dica: 'moto 776 cc de aventura', faixa: 'alta', preco: 63800, artigo: 'a', pesoUsado: 0.5, usoMensal: 360, forma: 'trail' },
  { id: 'triumph_tiger900', classe: 'moto_grande', marca: 'Triumph', modelo: 'Tiger 900 Rally Pro', dica: 'moto 888 cc de aventura', faixa: 'intermediaria', preco: 84000, artigo: 'a', pesoUsado: 0.8, forma: 'trail' },
  { id: 'ducati_monster', classe: 'moto_grande', marca: 'Ducati', modelo: 'Monster', dica: 'moto 937 cc naked', faixa: 'intermediaria', preco: 79000, artigo: 'a', pesoUsado: 0.6, forma: 'street' },
  { id: 'suzuki_hayabusa', classe: 'moto_grande', marca: 'Suzuki', modelo: 'Hayabusa', dica: 'moto 1340 cc esportiva', faixa: 'alta', preco: 128000, artigo: 'a', pesoUsado: 0.5, forma: 'esportiva' },
  { id: 'ducati_diavel', classe: 'moto_grande', marca: 'Ducati', modelo: 'Diavel V4', dica: 'moto 1158 cc power cruiser', faixa: 'alta', preco: 158000, artigo: 'a', pesoUsado: 0.4, forma: 'street' },
  { id: 'bmw_r18', classe: 'moto_grande', marca: 'BMW', modelo: 'R 18', dica: 'moto 1802 cc custom', faixa: 'alta', preco: 142000, artigo: 'a', pesoUsado: 0.4, forma: 'cruiser' },
  // Os tipos novos
  { id: 'ducato_motorhome', classe: 'motorhome', marca: 'Fiat', modelo: 'Ducato motorhome', acabamento: 'van convertida, cama de casal', dica: 'motorhome sobre van', faixa: 'intermediaria', preco: 460000, artigo: 'o', pesoUsado: 0, lugares: 3, forma: 'motorhome' },
  { id: 'sprinter_motorhome', classe: 'motorhome', marca: 'Mercedes-Benz', modelo: 'Sprinter motorhome', acabamento: 'casa montada, cama sobre a cabine', dica: 'motorhome de casa montada', faixa: 'alta', preco: 890000, artigo: 'o', pesoUsado: 0, lugares: 4, usoMensal: 1700, forma: 'motorhome' },
  { id: 'honda_fourtrax', classe: 'quadriciclo', marca: 'Honda', modelo: 'FourTrax 420', dica: 'quadriciclo de trabalho e trilha', faixa: 'intermediaria', preco: 48000, artigo: 'o', pesoUsado: 0, forma: 'quadriciclo' },
  { id: 'canam_outlander', classe: 'quadriciclo', marca: 'Can-Am', modelo: 'Outlander', dica: 'quadriciclo de trilha', faixa: 'alta', preco: 82000, artigo: 'o', pesoUsado: 0, usoMensal: 240, forma: 'quadriciclo' },
  { id: 'xiaomi_patinete', classe: 'patinete', marca: 'Xiaomi', modelo: 'Electric Scooter 4', dica: 'patinete elétrico', faixa: 'economica', preco: 2900, artigo: 'o', pesoUsado: 0, forma: 'patinete' },
  { id: 'segway_g2', classe: 'patinete', marca: 'Segway', modelo: 'Ninebot Max G2', dica: 'patinete elétrico de longo alcance', faixa: 'alta', preco: 7200, artigo: 'o', pesoUsado: 0, forma: 'patinete' },
  { id: 'barco_aluminio', classe: 'barco_pesca', marca: 'Barco de alumínio', modelo: 'de 5 metros', acabamento: 'motor de popa de 25 hp', dica: 'barco de pesca de rio', faixa: 'economica', preco: 32000, artigo: 'o', pesoUsado: 1, forma: 'barco_pesca' },
  { id: 'traineira_8m', classe: 'barco_pesca', marca: 'Traineira de madeira', modelo: 'de 8 metros', acabamento: 'motor a diesel, casa de leme', dica: 'barco de pesca de mar', faixa: 'intermediaria', preco: 145000, artigo: 'a', pesoUsado: 0.6, usoMensal: 900, forma: 'barco_pesca' },
  { id: 'lagoon_42', classe: 'catamara', marca: 'Lagoon', modelo: '42', dica: 'catamarã a vela', faixa: 'alta', preco: 4600000, artigo: 'o', pesoUsado: 1, forma: 'catamara' },
  { id: 'fp_isla40', classe: 'catamara', marca: 'Fountaine Pajot', modelo: 'Isla 40', dica: 'catamarã a vela', faixa: 'intermediaria', preco: 3900000, artigo: 'o', pesoUsado: 1, forma: 'catamara' },
  // Na água
  { id: 'kawasaki_ultra310', classe: 'jetski', marca: 'Kawasaki', modelo: 'Ultra 310', dica: 'moto aquática de alto desempenho', faixa: 'alta', preco: 145000, artigo: 'a', pesoUsado: 0.5, forma: 'jetski' },
  { id: 'focker_272', classe: 'lancha', marca: 'Fibrafort', modelo: 'Focker 272', dica: 'lancha cabinada de 27 pés', faixa: 'intermediaria', preco: 620000, artigo: 'a', pesoUsado: 0.8, forma: 'lancha' },
  { id: 'nx_290', classe: 'lancha', marca: 'NX Boats', modelo: 'NX 290', dica: 'lancha de proa aberta de 29 pés', faixa: 'alta', preco: 890000, artigo: 'a', pesoUsado: 0.5, forma: 'lancha' },
  { id: 'oceanis_40', classe: 'veleiro', marca: 'Beneteau', modelo: 'Oceanis 40.1', dica: 'veleiro de cruzeiro de 40 pés', faixa: 'alta', preco: 2100000, artigo: 'o', pesoUsado: 0.3, usoMensal: 6500, forma: 'veleiro' },
  { id: 'ferretti_720', classe: 'iate', marca: 'Ferretti Yachts', modelo: '720', dica: 'iate de 72 pés', faixa: 'alta', preco: 26000000, artigo: 'o', pesoUsado: 0.4, usoMensal: 62000, forma: 'iate' },
  // No ar
  { id: 'cirrus_sr22', classe: 'monomotor', marca: 'Cirrus', modelo: 'SR22', dica: 'monomotor de asa baixa com paraquedas balístico', faixa: 'alta', preco: 5800000, artigo: 'o', pesoUsado: 0.8, forma: 'asa_baixa' },
  { id: 'diamond_da62', classe: 'bimotor', marca: 'Diamond', modelo: 'DA62', dica: 'bimotor a pistão', faixa: 'alta', preco: 8900000, artigo: 'o', pesoUsado: 0.5, forma: 'bimotor' },
  { id: 'embraer_phenom300', classe: 'jato', marca: 'Embraer', modelo: 'Phenom 300E', dica: 'jato executivo leve', faixa: 'alta', preco: 62000000, artigo: 'o', pesoUsado: 0.5, usoMensal: 95000, forma: 'jato' },
  { id: 'hondajet', classe: 'jato', marca: 'Honda Aircraft', modelo: 'HondaJet Elite', dica: 'jato executivo com os motores sobre as asas', faixa: 'alta', preco: 38000000, artigo: 'o', pesoUsado: 0.4, forma: 'jato' },
  { id: 'gulfstream_g650', classe: 'jato', marca: 'Gulfstream', modelo: 'G650ER', dica: 'jato executivo de longo alcance', faixa: 'alta', preco: 390000000, artigo: 'o', pesoUsado: 0.05, usoMensal: 420000, forma: 'jato' },
  { id: 'airbus_h125', classe: 'helicoptero', marca: 'Airbus', modelo: 'H125 Esquilo', dica: 'helicóptero a turbina de seis lugares', faixa: 'alta', preco: 21000000, artigo: 'o', pesoUsado: 0.5, usoMensal: 48000, forma: 'helicoptero' }
];

/** O ano de chegada às lojas do Brasil. */
export const DESDE_66: Readonly<Record<string, number>> = {
  vw_tcross: 2019, vw_tera: 2025, vw_taos: 2021, vw_amarok: 2010, fiat_pulse: 2021, fiat_fastback: 2022, fiat_cronos: 2018, renault_kardian: 2024, renault_duster: 2011,
  honda_hrv: 2015, nissan_kicks: 2016, nissan_frontier: 2017, peugeot_2008: 2015, chevrolet_montana: 2023, ford_maverick_22: 2022, mitsubishi_triton: 2012, chery_tiggo7: 2019,
  byd_dolphin_mini: 2024, byd_song_plus: 2022, byd_seal: 2023, gwm_haval_h6: 2023, volvo_ex30: 2024, bmw_x1: 2010, audi_q3: 2012, tesla_model_y: 2022,
  honda_adv160: 2023, yamaha_crosser: 2014, yamaha_xmax: 2020, bajaj_dominar400: 2022, triumph_speed400: 2024, royal_enfield_meteor: 2021, honda_hornet750: 2025,
  kawasaki_versys650: 2010, honda_transalp: 2024, suzuki_vstrom800: 2024, triumph_tiger900: 2020, ducati_monster: 2021, suzuki_hayabusa: 2021, ducati_diavel: 2023, bmw_r18: 2020,
  ducato_motorhome: 2006, sprinter_motorhome: 2002, honda_fourtrax: 2007, canam_outlander: 2010, xiaomi_patinete: 2018, segway_g2: 2023, barco_aluminio: 1960, traineira_8m: 1950,
  lagoon_42: 2016, fp_isla40: 2021, kawasaki_ultra310: 2014, focker_272: 2016, nx_290: 2018, oceanis_40: 2019, ferretti_720: 2019,
  cirrus_sr22: 2001, diamond_da62: 2015, embraer_phenom300: 2009, hondajet: 2016, gulfstream_g650: 2012, airbus_h125: 1990
};
