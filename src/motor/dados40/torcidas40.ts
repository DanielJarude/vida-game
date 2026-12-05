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
 * VIDA 40.3 (várias organizadas por clube), fontes consultadas em 5/12/2026:
 *   - TUP, 1970: artigos acadêmicos (periodicos.pucminas.br; ufmg.br/fulia); Mancha Verde, 11/1/1983, da fusão de
 *     Império Verde, Inferno Verde e Grêmio Alviverde (CNN Brasil); Pork's Alviverde: existência (Lance!, 2019)
 *   - Charanga Rubro-Negra, 11/10/1942, de Jayme de Carvalho, a primeira organizada do Brasil (flamengo.com.br; UFF);
 *     Torcida Jovem do Flamengo, 6/12/1967 (Esporte e Sociedade, UFF)
 *   - Dragões da Real, junho de 1984 (site da torcida; a escola de samba é de 2000)
 *   - Pavilhão Nove, 1990, nascida do time de futebol de um pavilhão da antiga Casa de Detenção (UFSC, 2024);
 *     Camisa 12, Estopim da Fiel, Coringão Chopp, Fiel Macabra: existência (meutimao.com.br; Lance!, 2025)
 *   - Jovem do Sport → Jovem do Leão em 2023, depois da ordem de extinção das principais organizadas de Pernambuco
 *   Demais grupos novos: existência conhecida, ano não conferido (aparecem a partir de 2000, como os outros incertos).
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
  /** VIDA 40.3: o tamanho relativo dentro do clube (a maior puxa mais sócios; a pequena sobe mais rápido por dentro). */
  porte?: 'grande' | 'media' | 'pequena';
  /** VIDA 40.3: um fato conferido sobre o grupo (só os que têm fonte). */
  nota?: string;
  /** VIDA 40.3: quando o grupo acaba trocando de nome, o grupo que continua (quem era dele passa para ele). */
  sucessora?: string;
}

/** Ano a partir do qual o grupo de ano incerto aparece. */
export const ANO_SEGURO40 = 2000;
/** Antes disso não há torcida organizada no jogo (as uniformizadas brasileiras começam nos anos 1940). */
export const PRIMEIRA_ORGANIZADA40 = 1940;

const I = (clube: string, pais: string, nome: string, porte?: TorcidaReal40['porte']): TorcidaReal40 => ({ clube, pais, nome, desde: ANO_SEGURO40, incerto: true, porte });

export const TORCIDAS_REAIS40: readonly TorcidaReal40[] = [
  // Brasil — ano conferido
  { clube: 'Flamengo', pais: 'BR', nome: 'Charanga Rubro-Negra', desde: 1942, porte: 'pequena', nota: 'A primeira torcida organizada do Brasil: a banda de Jayme de Carvalho, em outubro de 1942.' },
  { clube: 'Flamengo', pais: 'BR', nome: 'Torcida Jovem do Flamengo', desde: 1967, porte: 'grande', nota: 'Fundada em dezembro de 1967: a primeira das "torcidas jovens" no Brasil.' },
  { clube: 'Flamengo', pais: 'BR', nome: 'Raça Rubro-Negra', desde: 1977, porte: 'grande' },
  { clube: 'Corinthians', pais: 'BR', nome: 'Gaviões da Fiel', desde: 1969, porte: 'grande', nota: 'Fundada em julho de 1969 no Bom Retiro; virou também escola de samba.' },
  { clube: 'Corinthians', pais: 'BR', nome: 'Pavilhão Nove', desde: 1990, porte: 'media', nota: 'Nasceu em 1990 do time de futebol de um pavilhão da antiga Casa de Detenção.' },
  { clube: 'Santos', pais: 'BR', nome: 'Torcida Jovem do Santos', desde: 1969, porte: 'grande' },
  { clube: 'Ponte Preta', pais: 'BR', nome: 'Torcida Jovem da Ponte', desde: 1969, porte: 'grande' },
  { clube: 'Palmeiras', pais: 'BR', nome: 'Torcida Uniformizada do Palmeiras (TUP)', desde: 1970, porte: 'media', nota: 'A uniformizada mais antiga do Palmeiras entre as que seguem na arquibancada, de 1970.' },
  { clube: 'Palmeiras', pais: 'BR', nome: 'Mancha Verde', desde: 1983, porte: 'grande', nota: 'Nasceu em janeiro de 1983 da união de três torcidas: Império Verde, Inferno Verde e Grêmio Alviverde.' },
  { clube: 'Vasco', pais: 'BR', nome: 'Força Jovem do Vasco', desde: 1970, porte: 'grande' },
  { clube: 'São Paulo', pais: 'BR', nome: 'Torcida Independente', desde: 1972, porte: 'grande' },
  { clube: 'São Paulo', pais: 'BR', nome: 'Dragões da Real', desde: 1984, porte: 'media', nota: 'Fundada em junho de 1984; a escola de samba com o mesmo nome veio em 2000.' },
  { clube: 'Cruzeiro', pais: 'BR', nome: 'Máfia Azul', desde: 1977, porte: 'grande' },
  { clube: 'Atlético Mineiro', pais: 'BR', nome: 'Galoucura', desde: 1984, porte: 'grande' },
  { clube: 'Botafogo', pais: 'BR', nome: 'Fúria Jovem do Botafogo', desde: 2001, porte: 'grande' },
  { clube: 'Grêmio', pais: 'BR', nome: 'Geral do Grêmio', desde: 2001, porte: 'grande' },
  // Brasil — existência conferida, ano não
  I('Palmeiras', 'BR', 'Savóia', 'pequena'),
  I('Palmeiras', 'BR', "Pork's Alviverde", 'pequena'),
  I('Corinthians', 'BR', 'Camisa 12', 'media'),
  I('Corinthians', 'BR', 'Estopim da Fiel', 'pequena'),
  I('Corinthians', 'BR', 'Coringão Chopp', 'pequena'),
  I('Corinthians', 'BR', 'Fiel Macabra', 'pequena'),
  I('Santos', 'BR', 'Sangue Jovem', 'media'),
  I('Vasco', 'BR', 'Guerreiros do Almirante', 'media'),
  I('Fluminense', 'BR', 'Young Flu', 'grande'),
  I('Fluminense', 'BR', 'Força Flu', 'media'),
  I('Botafogo', 'BR', 'Torcida Jovem do Botafogo', 'media'),
  I('Atlético Mineiro', 'BR', 'Movimento 105 Minutos', 'media'),
  I('Grêmio', 'BR', 'Super Raça Gremista', 'media'),
  I('Internacional', 'BR', 'Camisa 12', 'grande'),
  I('Internacional', 'BR', 'Guarda Popular', 'media'),
  I('Athletico Paranaense', 'BR', 'Os Fanáticos', 'grande'),
  I('Coritiba', 'BR', 'Império Alviverde', 'grande'),
  I('Bahia', 'BR', 'Bamor', 'grande'),
  I('Vitória', 'BR', 'Torcida Os Imbatíveis', 'grande'),
  I('Santa Cruz', 'BR', 'Inferno Coral', 'grande'),
  { ...I('Sport', 'BR', 'Torcida Jovem do Sport', 'grande'), ate: 2022, sucessora: 'Jovem do Leão' },
  { clube: 'Sport', pais: 'BR', nome: 'Jovem do Leão', desde: 2023, porte: 'grande', nota: 'O novo nome da Torcida Jovem do Sport depois que a Justiça de Pernambuco mandou extinguir as principais organizadas do estado, em 2023.' },
  I('Náutico', 'BR', 'Fanáutico', 'grande'),
  I('Ceará', 'BR', 'Cearamor', 'grande'),
  I('Fortaleza', 'BR', 'Torcida Uniformizada do Fortaleza (TUF)', 'grande'),
  I('Goiás', 'BR', 'Força Jovem Goiás', 'grande'),
  I('Paysandu', 'BR', 'Terror Bicolor', 'grande'),
  I('Remo', 'BR', 'Remoçada', 'grande'),
  I('Guarani', 'BR', 'Fúria Independente', 'grande'),
  // Portugal
  { clube: 'Sporting', pais: 'PT', nome: 'Juventude Leonina', desde: 1976 },
  I('Sporting', 'PT', 'Directivo Ultras XXI', 'pequena'),
  I('FC Porto', 'PT', 'Colectivo Ultras 95', 'pequena'),
  I('Benfica', 'PT', 'Diabos Vermelhos', 'media'),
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
  I('Real Madrid', 'ES', 'Grada Fans', 'pequena'),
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
