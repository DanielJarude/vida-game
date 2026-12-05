/**
 * VIDA 40 · item 3 — AS TORCIDAS ORGANIZADAS REAIS, por clube. Catálogo puro (sem lógica).
 *
 * Fontes consultadas em 4/12/2026:
 *   - CNN Brasil, "Torcidas organizadas do Brasil: conheça quais são as maiores" (cnnbrasil.com.br/esportes/maiores-torcidas-organizadas-do-brasil/)
 *   - A Hora do Esporte, "Qual a maior torcida organizada do Brasil?" (ahoradoesporte.com) — meses e anos de fundação
 *   - Esporte e Sociedade (UFF), artigos sobre as primeiras organizadas paulistas (1969) e a Força Jovem (1970)
 *   - Museu do Futebol, acervo (Geral do Grêmio, 2001)
 *   - Wikipedia: Torcida Jovem (Santos, 26/9/1969); Supporters of S.L. Benfica (No Name Boys, 4/3/1992); La Doce; lista de grupos ultras
 *   - Bahia Notícias e Lance! (2026): existência de Bamor, TUI, Os Fanáticos, Império Alviverde, Inferno Coral, Cearamor, Camisa 12 Inter, Young Flu
 *   - Itália: Wikipedia (Fossa dei Leoni, 1968; SS Lazio supporters: Irriducibili, 1987–2020) e libcom, "History of the Ultra movement in Italy" (Boys SAN, 1969)
 *   - Espanha: Wikipedia (Boixos Nois, 7/7/1981); Público e El Independiente (Ultras Sur, 1980; Biris Norte, 1975)
 *   - Alemanha: Sport1 (Schickeria München, 2002)
 *   - Uruguai: tese (repository.urosario.edu.co) e El Observador (La Barra Ámsterdam, Peñarol, 1970)
 *
 * `desde`: o ano de fundação conferido. `incerto`: a existência foi conferida, mas o ano de fundação não — o grupo só
 * aparece no jogo a partir de 2000 (escolha conservadora: nenhuma vida encontra um grupo antes de ele existir). Antes do
 * ano do grupo, quem entra na organizada do clube entra numa torcida uniformizada sem nome próprio (as uniformizadas
 * existem no Brasil desde os anos 1940; abstração assumida, nunca apresentada como um grupo real).
 */

export interface TorcidaReal40 {
  clube: string;
  pais: string;
  nome: string;
  desde: number;
  /** O ano em que o grupo acabou (dissolvido), quando acabou. */
  ate?: number;
  incerto?: boolean;
}

/** Ano a partir do qual o grupo de ano incerto aparece. */
export const ANO_SEGURO40 = 2000;
/** Antes disso não há torcida organizada no jogo (as uniformizadas brasileiras começam nos anos 1940). */
export const PRIMEIRA_ORGANIZADA40 = 1940;

const I = (clube: string, pais: string, nome: string): TorcidaReal40 => ({ clube, pais, nome, desde: ANO_SEGURO40, incerto: true });

export const TORCIDAS_REAIS40: readonly TorcidaReal40[] = [
  // Brasil — ano conferido
  { clube: 'Corinthians', pais: 'BR', nome: 'Gaviões da Fiel', desde: 1969 },
  { clube: 'Santos', pais: 'BR', nome: 'Torcida Jovem do Santos', desde: 1969 },
  { clube: 'Ponte Preta', pais: 'BR', nome: 'Torcida Jovem da Ponte', desde: 1969 },
  { clube: 'Vasco', pais: 'BR', nome: 'Força Jovem do Vasco', desde: 1970 },
  { clube: 'São Paulo', pais: 'BR', nome: 'Torcida Independente', desde: 1972 },
  { clube: 'Flamengo', pais: 'BR', nome: 'Raça Rubro-Negra', desde: 1977 },
  { clube: 'Cruzeiro', pais: 'BR', nome: 'Máfia Azul', desde: 1977 },
  { clube: 'Palmeiras', pais: 'BR', nome: 'Mancha Verde', desde: 1983 },
  { clube: 'Atlético Mineiro', pais: 'BR', nome: 'Galoucura', desde: 1984 },
  { clube: 'Botafogo', pais: 'BR', nome: 'Fúria Jovem do Botafogo', desde: 2001 },
  { clube: 'Grêmio', pais: 'BR', nome: 'Geral do Grêmio', desde: 2001 },
  // Brasil — existência conferida, ano não
  I('Fluminense', 'BR', 'Young Flu'),
  I('Athletico Paranaense', 'BR', 'Os Fanáticos'),
  I('Bahia', 'BR', 'Bamor'),
  I('Vitória', 'BR', 'Torcida Os Imbatíveis'),
  I('Coritiba', 'BR', 'Império Alviverde'),
  I('Santa Cruz', 'BR', 'Inferno Coral'),
  I('Ceará', 'BR', 'Cearamor'),
  I('Internacional', 'BR', 'Camisa 12'),
  I('Guarani', 'BR', 'Fúria Independente'),
  // Portugal
  { clube: 'Sporting', pais: 'PT', nome: 'Juventude Leonina', desde: 1976 },
  { clube: 'FC Porto', pais: 'PT', nome: 'Super Dragões', desde: 1986 },
  { clube: 'Benfica', pais: 'PT', nome: 'No Name Boys', desde: 1992 },
  // Argentina (as fontes divergem: La Doce entre 1965 e 1970; Los Borrachos, "fim dos anos 1960")
  { clube: 'Boca Juniors', pais: 'AR', nome: 'La Doce', desde: 1970 },
  { clube: 'River Plate', pais: 'AR', nome: 'Los Borrachos del Tablón', desde: 1970 },
  I('Racing Club', 'AR', 'La Guardia Imperial'),
  I('Independiente', 'AR', 'La Barra del Rojo'),
  // Uruguai
  { clube: 'Peñarol', pais: 'UY', nome: 'La Barra Ámsterdam', desde: 1970 },
  // Itália
  { clube: 'Milan', pais: 'IT', nome: 'Fossa dei Leoni', desde: 1968 },
  { clube: 'Inter de Milão', pais: 'IT', nome: 'Boys SAN', desde: 1969 },
  { clube: 'Lazio', pais: 'IT', nome: 'Irriducibili', desde: 1987, ate: 2019 },
  I('Juventus', 'IT', 'Drughi'),
  // Espanha
  { clube: 'Sevilla', pais: 'ES', nome: 'Biris Norte', desde: 1975 },
  { clube: 'Real Madrid', pais: 'ES', nome: 'Ultras Sur', desde: 1980 },
  { clube: 'Barcelona', pais: 'ES', nome: 'Boixos Nois', desde: 1981 },
  I('Atlético de Madrid', 'ES', 'Frente Atlético'),
  // Alemanha
  { clube: 'Bayern de Munique', pais: 'DE', nome: 'Schickeria', desde: 2002 },
  I('Borussia Dortmund', 'DE', 'The Unity'),
  I('VfB Stuttgart', 'DE', 'Commando Cannstatt')
];

/** O nome genérico (não é um grupo real): a palavra de cada lugar para a torcida organizada. */
export function nomeGenerico40(clube: string, pais: string, artigo: 'o' | 'a'): string {
  const de = artigo === 'a' ? 'da' : 'do';
  switch (pais) {
    case 'BR': return `Torcida Uniformizada ${de} ${clube}`;
    case 'AR': case 'UY': case 'CL': case 'CO': case 'PE': case 'PY': return `a barra ${de} ${clube}`;
    case 'PT': return `a claque ${de} ${clube}`;
    case 'IT': case 'ES': case 'DE': case 'FR': case 'GR': case 'TR': return `os ultras ${de} ${clube}`;
    default: return `a torcida organizada ${de} ${clube}`;
  }
}
