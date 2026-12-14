/** VIDA 53 · Fase 7.2 — os tipos da escola de samba. */

export type CargoCarnaval53 = 'componente' | 'passista' | 'ritmista' | 'mestre_bateria' | 'puxador' | 'mestre_sala' | 'porta_bandeira' | 'compositor' | 'carnavalesco' | 'presidente';

export interface Ciclo53 {
  ano: number;
  /** A etapa do ciclo (0 = o enredo … 5 = a apuração; 6 = acabou). */
  etapa: number;
  enredo?: { id: string; titulo: string };
  /** 0–100: o que o ano fez da escola (o samba, o barracão, os ensaios, a avenida). */
  forca: number;
  /** Os quesitos que o ano mexeu (somam na apuração). */
  quesitos: Record<string, number>;
  marcas: string[];
}

export interface Carnaval53 {
  escola: string;
  cidade: 'rio' | 'sp';
  /** 0 = o grupo especial; 1 = o primeiro grupo de acesso; 2 = o segundo. */
  grupo: number;
  cargo: CargoCarnaval53;
  desde: number;
  ciclo?: Ciclo53;
  historico: { ano: number; grupo: number; colocacao: number; nota: number; texto: string; subiu?: boolean; caiu?: boolean }[];
  /** Os cargos que tentou (o teste, a disputa): uma vez por ano cada. */
  tentativas: Record<string, number>;
  livro: { ano: number; texto: string }[];
  /** Saiu da escola (o ano). */
  saiu?: number;
}

/** As cidades do carnaval de escola de samba no jogo (Rio e São Paulo; as outras ficam para depois). */
export const cidadeDoCarnaval53 = (municipioId: string): 'rio' | 'sp' | undefined => (municipioId === 'rio-de-janeiro-rj' ? 'rio' : municipioId === 'sao-paulo-sp' ? 'sp' : undefined);

/** A escola do bairro (nomes inventados: nenhuma escola real fala pelo jogo). */
export function escolaDoBairro53(vidaId: string, municipioId: string): string {
  const sp = cidadeDoCarnaval53(municipioId) === 'sp';
  const nomes = sp ? ['Unidos do Jardim Esperança', 'Acadêmicos da Vila Nova Aurora', 'Império da Zona Norte', 'Rosas da Freguesia'] : ['Unidos do Morro da Fé', 'Acadêmicos da Serra Verde', 'Império da Vila Estrela', 'Mocidade do Cais'];
  let h = 2166136261;
  for (const ch of vidaId) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return nomes[(h >>> 0) % nomes.length];
}
