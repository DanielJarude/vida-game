/**
 * VIDA 57 · fase 8: o calendário real da Copa do Mundo e dos Jogos Olímpicos. As sedes e os anos são os reais (fontes
 * em `docs/VIDA57-FONTES.md`); os resultados são os da vida jogada, como sempre. Catálogo puro: só dados e contas de data.
 */
import type { Dominio } from '../tipos';

export interface Sede57 { cidade: string; pais: string; onde: string }

/** A Copa do Mundo masculina (não houve em 1942 nem em 1946). */
export const COPAS57: Readonly<Record<number, Sede57>> = {
  1930: { cidade: 'Montevidéu', pais: 'UY', onde: 'Uruguai' }, 1934: { cidade: 'Roma', pais: 'IT', onde: 'Itália' }, 1938: { cidade: 'Paris', pais: 'FR', onde: 'França' },
  1950: { cidade: 'Rio de Janeiro', pais: 'BR', onde: 'Brasil' }, 1954: { cidade: 'Berna', pais: 'CH', onde: 'Suíça' }, 1958: { cidade: 'Estocolmo', pais: 'SE', onde: 'Suécia' },
  1962: { cidade: 'Santiago', pais: 'CL', onde: 'Chile' }, 1966: { cidade: 'Londres', pais: 'GB', onde: 'Inglaterra' }, 1970: { cidade: 'Cidade do México', pais: 'MX', onde: 'México' },
  1974: { cidade: 'Munique', pais: 'DE', onde: 'Alemanha Ocidental' }, 1978: { cidade: 'Buenos Aires', pais: 'AR', onde: 'Argentina' }, 1982: { cidade: 'Madri', pais: 'ES', onde: 'Espanha' },
  1986: { cidade: 'Cidade do México', pais: 'MX', onde: 'México' }, 1990: { cidade: 'Roma', pais: 'IT', onde: 'Itália' }, 1994: { cidade: 'Los Angeles', pais: 'US', onde: 'Estados Unidos' },
  1998: { cidade: 'Paris', pais: 'FR', onde: 'França' }, 2002: { cidade: 'Yokohama', pais: 'JP', onde: 'Coreia do Sul e Japão' }, 2006: { cidade: 'Berlim', pais: 'DE', onde: 'Alemanha' },
  2010: { cidade: 'Joanesburgo', pais: 'ZA', onde: 'África do Sul' }, 2014: { cidade: 'Rio de Janeiro', pais: 'BR', onde: 'Brasil' }, 2018: { cidade: 'Moscou', pais: 'RU', onde: 'Rússia' },
  2022: { cidade: 'Lusail', pais: 'QA', onde: 'Catar' }, 2026: { cidade: 'Nova Jersey', pais: 'US', onde: 'Estados Unidos, México e Canadá' },
  2030: { cidade: 'Madri', pais: 'ES', onde: 'Espanha, Portugal e Marrocos' }, 2034: { cidade: 'Riade', pais: 'SA', onde: 'Arábia Saudita' }
};
/** A Copa do Mundo feminina (a primeira é de 1991). */
export const COPAS_FEMININAS57: Readonly<Record<number, Sede57>> = {
  1991: { cidade: 'Cantão', pais: 'CN', onde: 'China' }, 1995: { cidade: 'Estocolmo', pais: 'SE', onde: 'Suécia' }, 1999: { cidade: 'Los Angeles', pais: 'US', onde: 'Estados Unidos' },
  2003: { cidade: 'Los Angeles', pais: 'US', onde: 'Estados Unidos' }, 2007: { cidade: 'Xangai', pais: 'CN', onde: 'China' }, 2011: { cidade: 'Frankfurt', pais: 'DE', onde: 'Alemanha' },
  2015: { cidade: 'Vancouver', pais: 'CA', onde: 'Canadá' }, 2019: { cidade: 'Lyon', pais: 'FR', onde: 'França' }, 2023: { cidade: 'Sydney', pais: 'AU', onde: 'Austrália e Nova Zelândia' },
  2027: { cidade: 'Rio de Janeiro', pais: 'BR', onde: 'Brasil' }
};
/** Os Jogos Olímpicos de verão, pelo ano em que foram DISPUTADOS (os de 2020 aconteceram em 2021). */
export const JOGOS57: Readonly<Record<number, Sede57 & { edicao?: number }>> = {
  1896: { cidade: 'Atenas', pais: 'GR', onde: 'Grécia' }, 1900: { cidade: 'Paris', pais: 'FR', onde: 'França' }, 1904: { cidade: 'St. Louis', pais: 'US', onde: 'Estados Unidos' },
  1908: { cidade: 'Londres', pais: 'GB', onde: 'Reino Unido' }, 1912: { cidade: 'Estocolmo', pais: 'SE', onde: 'Suécia' }, 1920: { cidade: 'Antuérpia', pais: 'BE', onde: 'Bélgica' },
  1924: { cidade: 'Paris', pais: 'FR', onde: 'França' }, 1928: { cidade: 'Amsterdã', pais: 'NL', onde: 'Países Baixos' }, 1932: { cidade: 'Los Angeles', pais: 'US', onde: 'Estados Unidos' },
  1936: { cidade: 'Berlim', pais: 'DE', onde: 'Alemanha' }, 1948: { cidade: 'Londres', pais: 'GB', onde: 'Reino Unido' }, 1952: { cidade: 'Helsinque', pais: 'FI', onde: 'Finlândia' },
  1956: { cidade: 'Melbourne', pais: 'AU', onde: 'Austrália' }, 1960: { cidade: 'Roma', pais: 'IT', onde: 'Itália' }, 1964: { cidade: 'Tóquio', pais: 'JP', onde: 'Japão' },
  1968: { cidade: 'Cidade do México', pais: 'MX', onde: 'México' }, 1972: { cidade: 'Munique', pais: 'DE', onde: 'Alemanha Ocidental' }, 1976: { cidade: 'Montreal', pais: 'CA', onde: 'Canadá' },
  1980: { cidade: 'Moscou', pais: 'RU', onde: 'União Soviética' }, 1984: { cidade: 'Los Angeles', pais: 'US', onde: 'Estados Unidos' }, 1988: { cidade: 'Seul', pais: 'KR', onde: 'Coreia do Sul' },
  1992: { cidade: 'Barcelona', pais: 'ES', onde: 'Espanha' }, 1996: { cidade: 'Atlanta', pais: 'US', onde: 'Estados Unidos' }, 2000: { cidade: 'Sydney', pais: 'AU', onde: 'Austrália' },
  2004: { cidade: 'Atenas', pais: 'GR', onde: 'Grécia' }, 2008: { cidade: 'Pequim', pais: 'CN', onde: 'China' }, 2012: { cidade: 'Londres', pais: 'GB', onde: 'Reino Unido' },
  2016: { cidade: 'Rio de Janeiro', pais: 'BR', onde: 'Brasil' }, 2021: { cidade: 'Tóquio', pais: 'JP', onde: 'Japão', edicao: 2020 }, 2024: { cidade: 'Paris', pais: 'FR', onde: 'França' },
  2028: { cidade: 'Los Angeles', pais: 'US', onde: 'Estados Unidos' }, 2032: { cidade: 'Brisbane', pais: 'AU', onde: 'Austrália' }
};
/** Os Jogos que não aconteceram, com o motivo. 2020: adiados para 2021. */
export const JOGOS_SEM57: Readonly<Record<number, string>> = {
  1916: 'a Primeira Guerra Mundial', 1940: 'a Segunda Guerra Mundial', 1944: 'a Segunda Guerra Mundial', 2020: 'a pandemia adiou os Jogos para 2021'
};
export const COPAS_SEM57: Readonly<Record<number, string>> = { 1942: 'a Segunda Guerra Mundial', 1946: 'a Segunda Guerra Mundial' };

/** Os boicotes: os países (do catálogo do jogo) que não mandaram delegação. */
export const BOICOTES57: Readonly<Record<number, { paises: string[]; motivo: string }>> = {
  1980: { paises: ['US', 'CA', 'DE', 'JP', 'CN', 'KR', 'AR', 'CL', 'NO', 'TR', 'KE', 'IL', 'EG', 'MA'], motivo: 'o boicote aos Jogos de Moscou, depois da invasão soviética do Afeganistão' },
  1984: { paises: ['RU', 'UA', 'PL', 'HU', 'CZ', 'CU', 'VN', 'AO'], motivo: 'o boicote do bloco soviético aos Jogos de Los Angeles' }
};

/** O ano em que cada modalidade entra nos Jogos (para homens e para mulheres) e as travas de época. */
export const OLIMPICO57: Partial<Record<Dominio, { m: number; f: number }>> = {
  natacao: { m: 1896, f: 1912 }, atletismo: { m: 1896, f: 1928 }, lutas: { m: 1896, f: 2004 }, tenis: { m: 1896, f: 1900 },
  volei: { m: 1964, f: 1964 }, basquete: { m: 1936, f: 1976 }, futebol: { m: 1908, f: 1996 }
};

/** Os Jogos e as Copas futuros, depois do que já tem sede: a cada quatro anos, numa sede plausível (dita como tal). */
const FUTURAS: Sede57[] = [
  { cidade: 'Londres', pais: 'GB', onde: 'Reino Unido' }, { cidade: 'Buenos Aires', pais: 'AR', onde: 'Argentina' }, { cidade: 'Tóquio', pais: 'JP', onde: 'Japão' },
  { cidade: 'Cidade do Cabo', pais: 'ZA', onde: 'África do Sul' }, { cidade: 'Berlim', pais: 'DE', onde: 'Alemanha' }, { cidade: 'Nova Délhi', pais: 'IN', onde: 'Índia' },
  { cidade: 'Roma', pais: 'IT', onde: 'Itália' }, { cidade: 'Sydney', pais: 'AU', onde: 'Austrália' }, { cidade: 'São Paulo', pais: 'BR', onde: 'Brasil' }, { cidade: 'Paris', pais: 'FR', onde: 'França' }
];
const futura = (ano: number, salto: number) => FUTURAS[(Math.floor(ano / 4) + salto) % FUTURAS.length];

/** Os Jogos Olímpicos disputados neste ano (com a sede), se houve. */
export function jogosDoAno57(ano: number): (Sede57 & { edicao: number }) | undefined {
  const j = JOGOS57[ano];
  if (j) return { ...j, edicao: j.edicao ?? ano };
  if (ano > 2032 && ano % 4 === 0) return { ...futura(ano, 3), edicao: ano };
  return undefined;
}
/** A Copa do Mundo deste ano, para homens ou para mulheres. */
export function copaDoAno57(ano: number, feminina: boolean): Sede57 | undefined {
  if (feminina) return COPAS_FEMININAS57[ano] ?? (ano > 2027 && ano % 4 === 3 ? futura(ano, 5) : undefined);
  return COPAS57[ano] ?? (ano > 2034 && ano % 4 === 2 ? futura(ano, 0) : undefined);
}
/** Por que não há Jogos (ou Copa) num ano em que o calendário os esperava. */
export const semJogos57 = (ano: number) => JOGOS_SEM57[ano];
export const semCopa57 = (ano: number) => COPAS_SEM57[ano];

/** A modalidade pode ir aos Jogos deste ano? Com o motivo, quando não pode. */
export function podeNosJogos57(d: Dominio, ano: number, feminino: boolean, pais: string, idadeAnos: number, jaJogouCopa: boolean): { ok: boolean; motivo?: string } {
  const o = OLIMPICO57[d];
  if (!o) return { ok: false, motivo: 'A modalidade não faz parte dos Jogos.' };
  const desde = feminino ? o.f : o.m;
  if (ano < desde) return { ok: false, motivo: `${feminino ? 'A prova feminina' : 'A modalidade'} só entra nos Jogos em ${desde}.` };
  if (d === 'tenis' && ano > 1924 && ano < 1988) return { ok: false, motivo: 'O tênis ficou fora dos Jogos de 1928 a 1984.' };
  const b = BOICOTES57[ano];
  if (b && b.paises.includes(pais)) return { ok: false, motivo: `O país não foi: ${b.motivo}.` };
  if (d === 'futebol' && !feminino) {
    // O amadorismo: até 1980, profissional não jogava. Em 1984 e 1988, só quem nunca tinha jogado Copa do Mundo.
    // De 1992 em diante, até 23 anos (com três mais velhos por seleção, de 1996 em diante).
    if (ano < 1984) return { ok: false, motivo: 'Até 1980 o futebol olímpico era só para amadores: profissional não jogava.' };
    if (ano < 1992 && jaJogouCopa) return { ok: false, motivo: 'Em 1984 e 1988, só podia ir aos Jogos quem nunca tinha jogado uma Copa do Mundo.' };
    if (ano >= 1992 && idadeAnos > 23 && ano < 1996) return { ok: false, motivo: 'Em 1992 o futebol olímpico passou a ser só para jogadores de até 23 anos.' };
  }
  return { ok: true };
}
