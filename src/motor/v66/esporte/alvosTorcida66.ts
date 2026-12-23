/**
 * VIDA 66 · contra o que vai a emboscada da diretoria (`v41/torcida/torcida41`, ofensiva). Só o que cada escolha traz: o
 * ódio, a Justiça e o que volta nos anos seguintes (`torcida51`: t66_faixas, t66_cerco, t66_onibus). Folha pura.
 */
export type AlvoTorcida66 = 'caravana' | 'material' | 'lideranca';
export const ALVOS_TORCIDA66: Record<AlvoTorcida66, { nome: string; sobre: string; risco: string; odio: number; preparo: number; intensa: boolean; processo: number }> = {
  caravana: { nome: 'A caravana', sobre: 'O ônibus inteiro, com quem briga e com quem só foi ver o jogo.', risco: 'Muitos feridos dos dois lados; a torcida toda pode ser banida. Quem não brigava vai bater à sua porta depois.', odio: 10, preparo: 0.3, intensa: true, processo: 0 },
  material: { nome: 'As faixas e a bateria', sobre: 'O que mais dói numa organizada sem ser gente. Menos feridos, e a Justiça costuma tratar como confusão menor.', risco: 'A rival não descansa enquanto não tiver as faixas de volta.', odio: 6, preparo: 0.2, intensa: false, processo: 0 },
  lideranca: { nome: 'A diretoria deles', sobre: 'Os nomes que mandam do lado de lá. Os radicais aplaudem.', risco: 'Vira assunto pessoal: em três de dez vezes, processo mesmo sem prisão no dia, e no ano seguinte eles vêm atrás de você.', odio: 18, preparo: 0.15, intensa: true, processo: 0.3 }
};
