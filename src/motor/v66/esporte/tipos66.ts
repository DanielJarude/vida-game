/** VIDA 66 · o que a carreira do atleta guarda a mais (tudo opcional: saves de antes abrem sem nada disto). */

export interface SemClube66 {
  /** A mesma data de `fatos.esp_sem_clube`: outra data é outra espera, e o registro recomeça. */
  desde: number;
  /** A forma de jogo, 0..100 (cai sem treino; segura o prazo e pesa no teste). */
  forma: number;
  /** O ano em que cada ação foi feita pela última vez (o treino, a divisão menor). */
  feitas: Record<string, number>;
  testes: { clube: string; nivel: number; t: number; passou: boolean }[];
  ultimo?: { t: number; texto: string };
}

export type Meta66 = 'segura' | 'justa' | 'alta';
export interface Emprestimo66 {
  /** Onde se joga e quem é o dono do contrato. */
  clube: string;
  dono: string;
  desde: number;
  /** A meta combinada, em jogos como titular (e de quantos). */
  meta?: { qual: Meta66; jogos: number; de: number };
  ligou?: { t: number; resposta: 'sincero' | 'prometer' | 'reclamar'; texto: string };
  pedido?: { t: number; o: 'voltar' | 'ficar'; aceito?: boolean; texto: string };
  fim?: { t: number; cumpriu?: boolean; titular: number; texto: string };
}

export interface Faixa66 {
  clube: string;
  desde: number;
  /** O ano de cada ação de capitão. */
  feitas: Record<string, number>;
  historia: { ano: number; texto: string }[];
  /** A briga em aberto: quem ficou contrariado cobra no ano seguinte. */
  contra?: { id: string; nome: string; ano: number };
  /** O prêmio por campanha que a diretoria aceitou para o ano. */
  premio?: { ano: number; valor: number };
  /** O salário que o clube não pagou: o seu, em dinheiro, e quantos meses do elenco. */
  atraso?: { ano: number; meses: number; valor: number };
}

export interface Esp66 { semClube?: SemClube66; emprestimo?: Emprestimo66; faixa?: Faixa66 }

/** Os clubes de verdade que a `v57` conhece, entregues por registro: importar a `v57` daqui fechava o ciclo dos pacotes extras 53 e 57. */
type FonteDeClubes66 = (v: import('../../tipos').Vida, e: import('../../tipos').CarreiraEsportiva) => { clube: string; municipioId: string; pais: string; nivel: 1 | 2 | 3 | 4 }[];
let fonte: FonteDeClubes66 = () => [];
export const registrarClubes66 = (f: FonteDeClubes66): void => { fonte = f; };
export const clubesDaFonte66: FonteDeClubes66 = (v, e) => fonte(v, e);
