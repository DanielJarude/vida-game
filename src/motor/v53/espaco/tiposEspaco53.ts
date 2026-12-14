/**
 * VIDA 53 · Fase 7.1 — os tipos do astronauta e os programas espaciais por país e época (puro: o catálogo e a tela leem
 * daqui). As datas e as regras estão em docs/VIDA53-FONTES.md.
 */

export interface Programa53 { agencia: string; desde: number; soPilotos?: boolean; cooperacao?: string; vagas: number }

/** O programa de cada país (sem programa: ninguém voa daqui). A Rússia não é jogável; o Brasil voa por cooperação. */
export function programaDoPais53(pais: string, ano: number): Programa53 | undefined {
  const P: Record<string, Programa53> = {
    US: { agencia: 'a NASA', desde: 1959, vagas: 1 },
    CA: { agencia: 'a Agência Espacial Canadense', desde: 1983, vagas: 0.4 },
    JP: { agencia: ano >= 2003 ? 'a JAXA' : 'a NASDA', desde: 1985, vagas: 0.4 },
    CN: { agencia: 'o programa espacial chinês', desde: 1998, soPilotos: ano < 2010, vagas: 0.6 },
    IN: { agencia: 'a ISRO (o programa Gaganyaan)', desde: 2019, soPilotos: true, vagas: 0.3 },
    BR: { agencia: 'a Agência Espacial Brasileira', desde: 1998, cooperacao: ano >= 2003 ? 'a agência russa' : 'a NASA', vagas: 0.08 },
    FR: { agencia: 'a ESA (Agência Espacial Europeia)', desde: 1978, vagas: 0.3 }, DE: { agencia: 'a ESA (Agência Espacial Europeia)', desde: 1978, vagas: 0.3 },
    IT: { agencia: 'a ESA (Agência Espacial Europeia)', desde: 1978, vagas: 0.3 }, ES: { agencia: 'a ESA (Agência Espacial Europeia)', desde: 1978, vagas: 0.2 },
    GB: { agencia: 'a ESA (Agência Espacial Europeia)', desde: 1978, vagas: 0.2 }, PT: { agencia: 'a ESA (Agência Espacial Europeia)', desde: 2000, vagas: 0.1 }
  };
  const p = P[pais];
  return p && ano >= p.desde ? p : undefined;
}

export interface Missao53 { nome: string; etapa: number; /** O risco somado (por mil). */ risco: number; feitos: string[]; inicio: number; abortada?: boolean }
export interface Astro53 {
  /** 0 = em treinamento; 1 = qualificado; 2 = especialista de missão (ou comandante); 3 = chefe dos astronautas. */
  degrau: number;
  desde: number;
  piloto: boolean;
  agencia: string;
  cooperacao?: string;
  missoes: { nome: string; ano: number; texto: string; caminhada?: boolean; abortada?: boolean }[];
  missao?: Missao53;
  livro: { ano: number; texto: string }[];
  /** A missão cancelada, o colega perdido (os anos em que já vieram). */
  vistos: Record<string, number>;
}
