/**
 * VIDA 57 · fase 10: as marcas que patrocinam. Marcas da vida real, por categoria, cada uma só na época e no país em
 * que existe (decisão do dono do jogo; as lojas do jogo já usam marcas reais). O ano de fundação e o de chegada a cada
 * país estão em `docs/VIDA57-FONTES.md`, com o grau de certeza. Nenhum contrato real é reproduzido: quem assina com
 * quem, por quanto e o que acontece depois é da vida jogada. Catálogo puro: só dados e contas de data.
 */

export type Categoria57 = 'material' | 'banco' | 'bebida' | 'cerveja' | 'carro' | 'moda' | 'tecnologia' | 'aposta' | 'cigarro';
export const NOME_CATEGORIA57: Record<Categoria57, string> = {
  material: 'material esportivo', banco: 'banco e cartão', bebida: 'bebida', cerveja: 'cerveja', carro: 'carro', moda: 'moda', tecnologia: 'tecnologia e telefonia', aposta: 'casa de apostas', cigarro: 'cigarro'
};

export interface Marca57 {
  id: string;
  nome: string;
  cat: Categoria57;
  /** O ano em que a marca passa a existir. */
  desde: number;
  /** Os países onde patrocina (ausente: o mundo inteiro). */
  paises?: string[];
  /** O ano em que chega a um país, quando é depois do ano de fundação. */
  chega?: Record<string, number>;
}

export const MARCAS57: readonly Marca57[] = [
  // Material esportivo.
  { id: 'adidas', nome: 'Adidas', cat: 'material', desde: 1949 }, { id: 'puma', nome: 'Puma', cat: 'material', desde: 1948 },
  { id: 'nike', nome: 'Nike', cat: 'material', desde: 1972, chega: { BR: 1988 } }, { id: 'umbro', nome: 'Umbro', cat: 'material', desde: 1924 },
  { id: 'topper', nome: 'Topper', cat: 'material', desde: 1975, paises: ['BR', 'AR'] }, { id: 'penalty', nome: 'Penalty', cat: 'material', desde: 1970, paises: ['BR'] },
  { id: 'olympikus', nome: 'Olympikus', cat: 'material', desde: 1975, paises: ['BR'] }, { id: 'rainha', nome: 'Rainha', cat: 'material', desde: 1934, paises: ['BR'] },
  { id: 'mizuno', nome: 'Mizuno', cat: 'material', desde: 1906, paises: ['JP'], chega: {} }, { id: 'asics', nome: 'Asics', cat: 'material', desde: 1977 },
  { id: 'diadora', nome: 'Diadora', cat: 'material', desde: 1948, paises: ['IT', 'ES', 'FR', 'DE', 'GB', 'PT', 'BR', 'AR'], chega: { BR: 1990, AR: 1990 } },
  { id: 'lecoq', nome: 'Le Coq Sportif', cat: 'material', desde: 1882, paises: ['FR', 'ES', 'IT', 'AR', 'BR', 'GB', 'PT'], chega: { BR: 1980, AR: 1978 } },
  { id: 'reebok', nome: 'Reebok', cat: 'material', desde: 1958, chega: { BR: 1990 } }, { id: 'newbalance', nome: 'New Balance', cat: 'material', desde: 1906, paises: ['US'] },
  { id: 'underarmour', nome: 'Under Armour', cat: 'material', desde: 1996, chega: { BR: 2014 } },
  // Banco e cartão.
  { id: 'bb', nome: 'Banco do Brasil', cat: 'banco', desde: 1808, paises: ['BR'] }, { id: 'caixa', nome: 'Caixa Econômica Federal', cat: 'banco', desde: 1861, paises: ['BR'] },
  { id: 'bradesco', nome: 'Bradesco', cat: 'banco', desde: 1943, paises: ['BR'] }, { id: 'itau', nome: 'Itaú', cat: 'banco', desde: 1945, paises: ['BR', 'AR', 'UY', 'CL', 'PY'], chega: { AR: 1995, UY: 2007, CL: 2007, PY: 1996 } },
  { id: 'nubank', nome: 'Nubank', cat: 'banco', desde: 2013, paises: ['BR', 'MX', 'CO'], chega: { MX: 2019, CO: 2020 } },
  { id: 'santander', nome: 'Santander', cat: 'banco', desde: 1857, paises: ['ES', 'PT', 'GB', 'BR', 'AR', 'MX', 'CL', 'UY', 'US', 'DE', 'PL'], chega: { BR: 1997, AR: 1997, MX: 1997, CL: 1996, UY: 1997, GB: 2004, US: 2009, DE: 1987, PL: 2011, PT: 1988 } },
  { id: 'barclays', nome: 'Barclays', cat: 'banco', desde: 1896, paises: ['GB'] }, { id: 'deutsche', nome: 'Deutsche Bank', cat: 'banco', desde: 1870, paises: ['DE'] },
  { id: 'visa', nome: 'Visa', cat: 'banco', desde: 1976 }, { id: 'mastercard', nome: 'Mastercard', cat: 'banco', desde: 1979 },
  // Bebida sem álcool.
  { id: 'cocacola', nome: 'Coca-Cola', cat: 'bebida', desde: 1886, chega: { BR: 1942 } }, { id: 'pepsi', nome: 'Pepsi', cat: 'bebida', desde: 1898, chega: { BR: 1953 } },
  { id: 'guarana', nome: 'Guaraná Antarctica', cat: 'bebida', desde: 1921, paises: ['BR'] }, { id: 'gatorade', nome: 'Gatorade', cat: 'bebida', desde: 1965, chega: { BR: 1988 } },
  { id: 'redbull', nome: 'Red Bull', cat: 'bebida', desde: 1987, chega: { BR: 1999, US: 1997 } },
  // Cerveja.
  { id: 'brahma', nome: 'Brahma', cat: 'cerveja', desde: 1888, paises: ['BR'] }, { id: 'antarctica', nome: 'Antarctica', cat: 'cerveja', desde: 1885, paises: ['BR'] },
  { id: 'skol', nome: 'Skol', cat: 'cerveja', desde: 1967, paises: ['BR'] }, { id: 'heineken', nome: 'Heineken', cat: 'cerveja', desde: 1873, chega: { BR: 1990 } },
  { id: 'budweiser', nome: 'Budweiser', cat: 'cerveja', desde: 1876, paises: ['US', 'GB', 'CA', 'BR', 'CN'], chega: { BR: 2011, GB: 1984, CN: 1995, CA: 1980 } },
  { id: 'quilmes', nome: 'Quilmes', cat: 'cerveja', desde: 1890, paises: ['AR'] }, { id: 'superbock', nome: 'Super Bock', cat: 'cerveja', desde: 1927, paises: ['PT'] },
  // Carro.
  { id: 'vw', nome: 'Volkswagen', cat: 'carro', desde: 1937, chega: { BR: 1953 } }, { id: 'fiat', nome: 'Fiat', cat: 'carro', desde: 1899, chega: { BR: 1976 } },
  { id: 'chevrolet', nome: 'Chevrolet', cat: 'carro', desde: 1911, chega: { BR: 1925 } }, { id: 'ford', nome: 'Ford', cat: 'carro', desde: 1903, chega: { BR: 1919 } },
  { id: 'toyota', nome: 'Toyota', cat: 'carro', desde: 1937, chega: { BR: 1958 } }, { id: 'hyundai', nome: 'Hyundai', cat: 'carro', desde: 1967, chega: { BR: 1992 } },
  { id: 'renault', nome: 'Renault', cat: 'carro', desde: 1899, chega: { BR: 1998 } }, { id: 'honda', nome: 'Honda', cat: 'carro', desde: 1948, chega: { BR: 1971 } },
  { id: 'mercedes', nome: 'Mercedes-Benz', cat: 'carro', desde: 1926, chega: { BR: 1956 } },
  // Moda.
  { id: 'hering', nome: 'Hering', cat: 'moda', desde: 1880, paises: ['BR'] }, { id: 'riachuelo', nome: 'Riachuelo', cat: 'moda', desde: 1947, paises: ['BR'] },
  { id: 'havaianas', nome: 'Havaianas', cat: 'moda', desde: 1962, paises: ['BR'] }, { id: 'cea', nome: 'C&A', cat: 'moda', desde: 1841, paises: ['NL', 'DE', 'BR', 'FR', 'ES', 'PT', 'MX'], chega: { BR: 1976, MX: 1999, ES: 1983, PT: 1991, FR: 1972 } },
  { id: 'lacoste', nome: 'Lacoste', cat: 'moda', desde: 1933 }, { id: 'levis', nome: "Levi's", cat: 'moda', desde: 1873, chega: { BR: 1972 } },
  { id: 'zara', nome: 'Zara', cat: 'moda', desde: 1975, chega: { BR: 1999, PT: 1988, US: 1989, FR: 1990 } }, { id: 'hm', nome: 'H&M', cat: 'moda', desde: 1947, chega: { BR: 2025, US: 2000, GB: 1976, DE: 1980 } },
  { id: 'rayban', nome: 'Ray-Ban', cat: 'moda', desde: 1937 },
  // Tecnologia e telefonia.
  { id: 'philips', nome: 'Philips', cat: 'tecnologia', desde: 1891, chega: { BR: 1924 } }, { id: 'sony', nome: 'Sony', cat: 'tecnologia', desde: 1958, chega: { BR: 1972 } },
  { id: 'samsung', nome: 'Samsung', cat: 'tecnologia', desde: 1969, chega: { BR: 1986 } }, { id: 'motorola', nome: 'Motorola', cat: 'tecnologia', desde: 1947, chega: { BR: 1992 } },
  { id: 'apple', nome: 'Apple', cat: 'tecnologia', desde: 1976 }, { id: 'vivo', nome: 'Vivo', cat: 'tecnologia', desde: 2003, paises: ['BR'] },
  { id: 'tim', nome: 'TIM', cat: 'tecnologia', desde: 1995, paises: ['IT', 'BR'], chega: { BR: 1998 } }, { id: 'claro', nome: 'Claro', cat: 'tecnologia', desde: 2003, paises: ['BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'PY', 'EC'] },
  { id: 'vodafone', nome: 'Vodafone', cat: 'tecnologia', desde: 1985, paises: ['GB', 'DE', 'IT', 'ES', 'PT', 'NL', 'IE', 'GR', 'TR', 'EG', 'ZA', 'AU', 'IN'], chega: { DE: 2000, IT: 2001, ES: 2001, PT: 2001 } },
  // Casa de apostas.
  { id: 'bet365', nome: 'Bet365', cat: 'aposta', desde: 2000 }, { id: 'sportingbet', nome: 'Sportingbet', cat: 'aposta', desde: 1998 },
  { id: 'betfair', nome: 'Betfair', cat: 'aposta', desde: 2000 }, { id: 'betano', nome: 'Betano', cat: 'aposta', desde: 2016, paises: ['GR', 'PT', 'DE', 'BR', 'CZ', 'CL', 'PE', 'AR', 'MX'], chega: { BR: 2019, PT: 2019, DE: 2019, CL: 2021, PE: 2022, AR: 2023, MX: 2023, CZ: 2021 } },
  { id: 'bwin', nome: 'bwin', cat: 'aposta', desde: 1997, paises: ['AT', 'DE', 'IT', 'ES', 'PT', 'FR', 'GR', 'GB'] }, { id: 'pixbet', nome: 'Pixbet', cat: 'aposta', desde: 2014, paises: ['BR'] },
  // Cigarro.
  { id: 'hollywood', nome: 'Hollywood', cat: 'cigarro', desde: 1931, paises: ['BR'] }, { id: 'minister', nome: 'Minister', cat: 'cigarro', desde: 1955, paises: ['BR'] },
  { id: 'marlboro', nome: 'Marlboro', cat: 'cigarro', desde: 1924 }, { id: 'camel', nome: 'Camel', cat: 'cigarro', desde: 1913 }, { id: 'gitanes', nome: 'Gitanes', cat: 'cigarro', desde: 1910, paises: ['FR'] }
];

/**
 * As travas de época e de país por categoria (com o motivo, para a tela dizer):
 * · cigarro: o patrocínio acaba no Brasil em 2001 (Lei 10.167/2000) e, no resto do mundo do jogo, em 2005;
 * · casa de apostas: no Brasil, só depois da Lei 13.756/2018 (de 2019 em diante);
 * · cerveja: na França, a lei de 1991 tira a bebida alcoólica do esporte;
 * · menor de idade não assina com cigarro, cerveja nem aposta.
 */
export function categoriaFechada57(cat: Categoria57, ano: number, pais: string, idadeAnos: number): string | undefined {
  if ((cat === 'cigarro' || cat === 'cerveja' || cat === 'aposta') && idadeAnos < 18) return 'Menor de idade não assina com essa categoria.';
  if (cat === 'cigarro' && ano >= (pais === 'BR' ? 2001 : 2005)) return pais === 'BR' ? 'A lei de 2000 proibiu a propaganda e o patrocínio de cigarro.' : 'O patrocínio de cigarro foi proibido.';
  if (cat === 'aposta' && pais === 'BR' && ano < 2019) return 'No Brasil, as casas de apostas só puderam patrocinar depois da lei de 2018.';
  if (cat === 'cerveja' && pais === 'FR' && ano >= 1991) return 'Na França, a lei de 1991 tirou a bebida alcoólica do patrocínio esportivo.';
  return undefined;
}

/** A marca existe neste país neste ano? */
export function marcaExiste57(m: Marca57, ano: number, pais: string): boolean {
  if (m.paises && !m.paises.includes(pais)) return false;
  return ano >= Math.max(m.desde, m.chega?.[pais] ?? m.desde);
}
/** As marcas de uma categoria que podem assinar neste país, neste ano, com alguém desta idade. */
export function marcasDaCategoria57(cat: Categoria57, ano: number, pais: string, idadeAnos: number): Marca57[] {
  if (categoriaFechada57(cat, ano, pais, idadeAnos)) return [];
  return MARCAS57.filter(m => m.cat === cat && marcaExiste57(m, ano, pais));
}
export const marca57 = (id: string) => MARCAS57.find(m => m.id === id);

/** De 2010 em diante o contrato pede publicações na rede; antes, o anúncio é de jornal, revista, rádio e televisão. */
export const temRedeSocial57 = (ano: number) => ano >= 2010;
