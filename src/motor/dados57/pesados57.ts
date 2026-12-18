/**
 * VIDA 57 · fase 6: o caminhão e o ônibus como ferramenta de trabalho. Aqui ficam os DADOS: os oito veículos (quatro de
 * carga, quatro de gente), a habilitação que cada um pede, a conta por quilômetro e as regras de época do Brasil.
 * Os valores são em termos reais (como todo dinheiro do jogo) e as fontes estão em `docs/VIDA57-FONTES.md`.
 *
 * Os nomes são genéricos de propósito ("caminhão toco", "ônibus rodoviário"): o que muda com a época é a frase que
 * descreve o veículo (`descricaoDaEpoca57`), e não uma marca.
 */

export type Cat57 = 'C' | 'D' | 'E';
export type Carroceria57 = 'leve' | 'toco' | 'truck' | 'carreta' | 'van' | 'micro' | 'urbano' | 'rodoviario';
export type Uso57 = 'carga' | 'gente';

export interface ModeloPesado57 {
  id: Carroceria57;
  nome: string;
  /** "o" ou "a": o caminhão, a van, a carreta. */
  artigo: 'o' | 'a';
  uso: Uso57;
  cat: Cat57;
  /** Preço do zero quilômetro. */
  preco: number;
  /** O que leva: toneladas (carga) ou lugares (gente). */
  capacidade: number;
  /** O que o frete paga por quilômetro rodado. */
  tarifaKm: number;
  /** Quilômetros por litro de diesel. */
  kmLitro: number;
  /** Pedágio e pneu, por quilômetro. */
  pedagioKm: number;
  pneuKm: number;
  /** O jogo de pneus novo e a revisão completa. */
  pneus: number;
  revisao: number;
  /** O ano em que esse tipo de veículo passa a existir à venda. */
  desde: number;
  descricao: string;
}

export const PESADOS57: ModeloPesado57[] = [
  { id: 'leve', nome: 'caminhão leve', artigo: 'o', uso: 'carga', cat: 'C', preco: 260000, capacidade: 4, tarifaKm: 2.6, kmLitro: 7, pedagioKm: 0.12, pneuKm: 0.1, pneus: 9000, revisao: 2600, desde: 1950, descricao: 'Entrega na cidade e na região: mudança, hortifruti, carga fracionada.' },
  { id: 'toco', nome: 'caminhão toco', artigo: 'o', uso: 'carga', cat: 'C', preco: 380000, capacidade: 8, tarifaKm: 3.2, kmLitro: 5, pedagioKm: 0.18, pneuKm: 0.15, pneus: 14000, revisao: 3600, desde: 1950, descricao: 'Dois eixos: o caminhão de quem começa na estrada.' },
  { id: 'truck', nome: 'caminhão truck', artigo: 'o', uso: 'carga', cat: 'C', preco: 520000, capacidade: 14, tarifaKm: 4.2, kmLitro: 4, pedagioKm: 0.25, pneuKm: 0.22, pneus: 22000, revisao: 4800, desde: 1955, descricao: 'Três eixos: leva o dobro do toco e paga mais em cada pedágio.' },
  { id: 'carreta', nome: 'carreta', artigo: 'a', uso: 'carga', cat: 'E', preco: 950000, capacidade: 30, tarifaKm: 6, kmLitro: 2.6, pedagioKm: 0.45, pneuKm: 0.4, pneus: 46000, revisao: 8200, desde: 1960, descricao: 'O cavalo mecânico com a carreta: a carga longa, a safra, o porto.' },
  { id: 'van', nome: 'van', artigo: 'a', uso: 'gente', cat: 'D', preco: 290000, capacidade: 15, tarifaKm: 2.4, kmLitro: 9, pedagioKm: 0.08, pneuKm: 0.07, pneus: 5200, revisao: 2200, desde: 1957, descricao: 'Quinze lugares: o transporte escolar, o fretamento curto.' },
  { id: 'micro', nome: 'micro-ônibus', artigo: 'o', uso: 'gente', cat: 'D', preco: 520000, capacidade: 28, tarifaKm: 3.4, kmLitro: 5.5, pedagioKm: 0.16, pneuKm: 0.14, pneus: 13000, revisao: 3800, desde: 1960, descricao: 'Vinte e oito lugares: a excursão, o fretamento de fábrica.' },
  { id: 'urbano', nome: 'ônibus urbano', artigo: 'o', uso: 'gente', cat: 'D', preco: 780000, capacidade: 80, tarifaKm: 4.6, kmLitro: 2.8, pedagioKm: 0.05, pneuKm: 0.24, pneus: 22000, revisao: 5600, desde: 1950, descricao: 'A linha da cidade: roda o dia inteiro, cheio na ida e na volta do trabalho.' },
  { id: 'rodoviario', nome: 'ônibus rodoviário', artigo: 'o', uso: 'gente', cat: 'D', preco: 1200000, capacidade: 46, tarifaKm: 5.2, kmLitro: 3.3, pedagioKm: 0.3, pneuKm: 0.26, pneus: 30000, revisao: 7400, desde: 1955, descricao: 'A viagem longa e o turismo: poltrona reclinável, bagageiro, estrada.' }
];
export const modeloPesado57 = (id: string) => PESADOS57.find(m => m.id === id) ?? PESADOS57[1];

/** A frase da época (o que se via na estrada naquele tempo). */
export function descricaoDaEpoca57(m: ModeloPesado57, anoFab: number): string {
  if (m.uso === 'carga') {
    if (anoFab < 1975) return 'cabine de aço, sem direção hidráulica, motor que se ouve de longe';
    if (anoFab < 1995) return 'cabine simples, câmbio seco, o rádio PX no painel';
    if (anoFab < 2012) return 'direção hidráulica, tacógrafo de disco, cabine com cama';
    return 'motor eletrônico, tacógrafo digital, rastreador e câmbio automatizado';
  }
  if (anoFab < 1975) return 'carroceria sobre chassi de caminhão, bancos de madeira ou de napa';
  if (anoFab < 1995) return 'motor dianteiro, catraca de ferro, janelas de correr';
  if (anoFab < 2012) return 'motor traseiro, suspensão a ar, bilhetagem eletrônica chegando';
  return 'piso baixo ou elevador de acessibilidade, ar-condicionado, câmeras';
}

/** O que a habilitação pede (Código de Trânsito Brasileiro; fora do Brasil, a regra é parecida e o jogo usa a mesma). */
export const CATEGORIA57: Record<Cat57, { nome: string; serve: string; idade: number; mesesDeCarteira: number; /** Os meses na categoria C que valem no lugar dos meses de carteira (CTB, art. 145). */ ouMesesNaC?: number; requer?: Cat57; mesesNaAnterior?: number; custo: number }> = {
  C: { nome: 'categoria C', serve: 'caminhão', idade: 19, mesesDeCarteira: 12, custo: 2400 },
  D: { nome: 'categoria D', serve: 'van, micro-ônibus e ônibus', idade: 21, mesesDeCarteira: 24, ouMesesNaC: 12, custo: 2900 },
  E: { nome: 'categoria E', serve: 'carreta', idade: 21, mesesDeCarteira: 12, requer: 'C', mesesNaAnterior: 12, custo: 3400 }
};
export const LICENCA57: Record<Cat57, string> = { C: 'cnh_c', D: 'cnh_d', E: 'cnh_e' };

/** O preço do diesel por litro, em termos reais (os dois choques do petróleo e a alta de 2021-22 pesam). */
export function diesel57(ano: number): number {
  if (ano < 1973) return 4.2;
  if (ano < 1986) return 6.4;
  if (ano < 2000) return 5;
  if (ano < 2021) return 5.6;
  return 6.2;
}

/** As regras de época do Brasil que mudam a conta e o caso (fontes no documento da versão). */
export const REGRAS_BR57 = {
  /** Lei 9.503/1997 (o Código de Trânsito): o tacógrafo obrigatório nos pesados. */
  tacografo: 1998,
  /** Lei 10.209/2001: o vale-pedágio obrigatório — quem paga o pedágio é quem embarca a carga. */
  valePedagio: 2001,
  /** Lei 12.619/2012 (e, depois, a Lei 13.103/2015): o descanso obrigatório do motorista. */
  descanso: 2012,
  /** Lei 13.103/2015: o exame toxicológico para as categorias C, D e E. */
  toxicologico: 2016,
  /** A paralisação de maio de 2018 e a Lei 13.703/2018: o piso mínimo do frete. */
  pisoDoFrete: 2018
} as const;

export interface CargaFrete57 { id: string; nome: string; fator: number; risco: 'baixo' | 'medio' | 'alto'; so?: Carroceria57[]; desde?: number }
/** O que se leva. `fator` multiplica a tarifa; `risco` é o de roubo ou de perda. */
export const CARGAS57: CargaFrete57[] = [
  { id: 'graos', nome: 'grãos da safra', fator: 1, risco: 'baixo', so: ['truck', 'carreta'] },
  { id: 'seca', nome: 'carga seca (caixas e fardos)', fator: 1, risco: 'medio' },
  { id: 'hortifruti', nome: 'frutas e verduras', fator: 1.08, risco: 'baixo', so: ['leve', 'toco', 'truck'] },
  { id: 'mudanca', nome: 'mudanças', fator: 1.12, risco: 'baixo', so: ['leve', 'toco'] },
  { id: 'frigorifica', nome: 'carga frigorífica', fator: 1.18, risco: 'medio', so: ['toco', 'truck', 'carreta'], desde: 1965 },
  { id: 'eletronicos', nome: 'eletrônicos', fator: 1.3, risco: 'alto', desde: 1975 },
  { id: 'combustivel', nome: 'combustível', fator: 1.25, risco: 'medio', so: ['truck', 'carreta'] },
  { id: 'conteiner', nome: 'contêiner do porto', fator: 1.1, risco: 'medio', so: ['carreta'], desde: 1970 }
];
export const SERVICOS57: CargaFrete57[] = [
  { id: 'escolar', nome: 'transporte escolar', fator: 1.05, risco: 'baixo', so: ['van', 'micro'] },
  { id: 'fretamento', nome: 'fretamento de fábrica', fator: 1, risco: 'baixo', so: ['van', 'micro', 'urbano', 'rodoviario'] },
  { id: 'turismo', nome: 'excursões e turismo', fator: 1.2, risco: 'medio', so: ['van', 'micro', 'rodoviario'] },
  { id: 'linha', nome: 'linha da cidade, por concessão', fator: 0.95, risco: 'medio', so: ['urbano'] },
  { id: 'rodoviaria', nome: 'linha entre cidades', fator: 1.05, risco: 'medio', so: ['rodoviario'] },
  { id: 'romaria', nome: 'romarias', fator: 1.1, risco: 'baixo', so: ['micro', 'rodoviario'] }
];

export interface Rota57 { id: string; nome: string; kmMes: number; meses: number }
/** A distância: perto de casa, a região, o país de ponta a ponta. */
export const ROTAS57: Rota57[] = [
  { id: 'regiao', nome: 'na região, voltando para casa toda semana', kmMes: 3200, meses: 2 },
  { id: 'estado', nome: 'entre estados, quinze dias fora de cada vez', kmMes: 4200, meses: 3 },
  { id: 'longa', nome: 'de ponta a ponta do país, um mês fora de cada vez', kmMes: 5200, meses: 4 }
];
