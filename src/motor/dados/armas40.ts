/**
 * VIDA 40 · ARMAS NA VIDA LEGAL — catálogo puro (sem lógica de jogo): as armas que se compram numa loja autorizada, a
 * lei de cada lugar e época, o clube de tiro e a caça. O jogo nunca descreve como se usa coisa alguma: a arma existe,
 * custa, tem papelada (a lei do lugar) e muda o que acontece.
 *
 * Fontes consultadas em 5/12/2026:
 *   - Lei 9.437/1997 (planalto.gov.br/ccivil_03/leis/l9437.htm): cria o SINARM; registro obrigatório; vedada a compra a
 *     menor de 21 anos. Decreto 2.222/1997: o registro passa pela Polícia Civil com autorização do SINARM.
 *   - Lei 10.826/2003 (Estatuto do Desarmamento): posse a partir dos 25 anos, capacidade técnica e aptidão psicológica,
 *     registro na Polícia Federal; porte é exceção; entrega voluntária indenizada (arts. 31 e 32).
 *   - Referendo de 23/10/2005 (TSE): 63,94% "não" à proibição do comércio de armas; o "sim" perdeu em todos os estados.
 *   - Decretos de 2019 (9.785, 9.797 e seguintes — planalto.gov.br): ampliação de posse, porte e das regras de CAC.
 *   - Decreto 11.615/2023 (planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11615.htm): CR de tiro desportivo a
 *     partir de 18 anos por entidade de tiro; menores a partir de 14 frequentam clubes com arma do responsável ou do
 *     clube; clubes a mais de 1 km de escolas (art. 38, alterado pelo Decreto 12.345/2024).
 *   - Lei 5.197/1967 (proteção à fauna) e IN Ibama 3/2013 (controle do javali em todo o território), complementada pela
 *     IN Ibama 12/2019 (cadastro e relatórios no SIMAF). Caça amadora regulada no Rio Grande do Sul até meados dos anos
 *     2000 (temporada de 2004 documentada em ação no TRF4).
 *   - EUA: Gun Control Act de 1968 (atf.gov, "Minimum age for gun sales and transfers"): loja licenciada não vende arma
 *     curta a menor de 21 nem arma longa a menor de 18.
 *   - Tiro esportivo olímpico desde 1896; o primeiro ouro olímpico do Brasil foi no tiro (Guilherme Paraense, Antuérpia 1920).
 *
 * ABSTRAÇÕES ASSUMIDAS (não são números da lei): os limites de quantas armas cada um tem no jogo; os preços (em reais de
 * hoje, ajustados pelo custo do lugar); antes de 1941 e de 1997, a regra brasileira resumida a "loja autorizada e registro
 * na polícia do estado, aos 21"; fora de BR e EUA, uma regra geral de licença (clube de tiro ou caça).
 */

export type ArmaId40 = 'revolver' | 'pistola' | 'espingarda' | 'carabina' | 'pressao';
export type ClasseArma40 = 'curta' | 'longa' | 'pressao';

export interface Arma40 {
  id: ArmaId40;
  nome: string;
  classe: ClasseArma40;
  sobre: string;
  /** Preço base da arma (sem a papelada), em reais de hoje. */
  preco: number;
  /** Serve para caçar. */
  caca?: boolean;
  /** Serve para o tiro esportivo no clube. */
  esporte?: boolean;
}

export const ARMAS40: Record<ArmaId40, Arma40> = {
  revolver: { id: 'revolver', nome: 'Revólver', classe: 'curta', sobre: 'A arma de casa por gerações: simples, seis tiros, pouca manutenção.', preco: 5200, esporte: true },
  pistola: { id: 'pistola', nome: 'Pistola', classe: 'curta', sobre: 'A arma curta de hoje — a do tiro prático e a da maioria das polícias.', preco: 6800, esporte: true },
  espingarda: { id: 'espingarda', nome: 'Espingarda', classe: 'longa', sobre: 'Arma longa de cano liso: a do sítio, a do tiro ao prato, a da caça.', preco: 4800, caca: true, esporte: true },
  carabina: { id: 'carabina', nome: 'Carabina de caça', classe: 'longa', sobre: 'Arma longa de cano raiado, com luneta: precisão a distância — caça e tiro de precisão.', preco: 9500, caca: true, esporte: true },
  pressao: { id: 'pressao', nome: 'Arma de pressão', classe: 'pressao', sobre: 'Ar comprimido, chumbinho: tiro ao alvo no quintal ou no clube. Não é arma de fogo.', preco: 900, esporte: true }
};

/** O regime de cada lugar e época. */
export type Regime40 = 'br_livre' | 'br_contravencao' | 'br_sinarm' | 'br_estatuto' | 'br_estatuto_2019' | 'br_estatuto_2023' | 'eua' | 'eua_1968' | 'licenca';

export interface Lei40 {
  regime: Regime40;
  nome: string;
  resumo: string;
  /** Idade mínima para comprar arma curta e arma longa. */
  idadeCurta: number;
  idadeLonga: number;
  /** Toda arma de fogo pede uma licença antes (ser sócio de clube de tiro ou ter licença de caça). */
  licencaPrevia?: boolean;
  /** O que a papelada pede (exames, certidões, o registro) e quanto custa, em reais de hoje. */
  papelada: string;
  custoPapelada: number;
  /** Quantas armas de fogo a pessoa comum tem para defesa (abstração do jogo; o CR de atirador amplia). */
  limite: number;
  /** O porte (andar armado): oferecido ao civil? */
  porteCivil: boolean;
  porteSobre: string;
  /** Existe o registro de colecionador, atirador e caçador (CR do Exército). */
  cr: boolean;
  /** Idade para o CR (quando existe). */
  idadeCr: number;
  /** A entrega voluntária indenizada (campanha do desarmamento). */
  entrega?: boolean;
}

const BR_SINARM = 'Lei 9.437/1997 (SINARM)';
export function leiDoLugar40(pais: string, ano: number): Lei40 {
  if (pais === 'BR') {
    if (ano < 1941) return { regime: 'br_livre', nome: 'Antes da Lei das Contravenções', resumo: 'A arma se compra em loja autorizada, com registro na polícia do estado. Andar armado ainda não é contravenção.', idadeCurta: 21, idadeLonga: 21, papelada: 'Registro na polícia do estado.', custoPapelada: 150, limite: 3, porteCivil: true, porteSobre: 'Licença da polícia do estado.', cr: false, idadeCr: 21 };
    if (ano < 1997) return { regime: 'br_contravencao', nome: 'Lei das Contravenções Penais (1941)', resumo: 'Compra em loja autorizada e registro na polícia do estado; andar armado sem licença é contravenção (art. 19).', idadeCurta: 21, idadeLonga: 21, papelada: 'Registro na polícia do estado, sem antecedentes.', custoPapelada: 300, limite: 3, porteCivil: true, porteSobre: 'Licença de porte na Secretaria de Segurança do estado.', cr: ano >= 1965, idadeCr: 21 };
    if (ano < 2004) return { regime: 'br_sinarm', nome: BR_SINARM, resumo: 'O Sistema Nacional de Armas: registro obrigatório, autorizado pelo SINARM e feito na Polícia Civil; a compra só depois da autorização.', idadeCurta: 21, idadeLonga: 21, papelada: 'Autorização do SINARM, registro na Polícia Civil, sem antecedentes.', custoPapelada: 600, limite: 3, porteCivil: true, porteSobre: 'Porte pela Polícia Civil, com justificativa.', cr: true, idadeCr: 21 };
    if (ano < 2019) return { regime: 'br_estatuto', nome: 'Estatuto do Desarmamento (2003)', resumo: 'Posse em casa a partir dos 25, com exame técnico e psicológico, declaração de necessidade e registro na Polícia Federal. Andar armado é exceção.', idadeCurta: 25, idadeLonga: 25, papelada: 'Curso e exame de tiro, laudo psicológico, certidões, declaração de necessidade, registro na PF.', custoPapelada: 2400, limite: 2, porteCivil: false, porteSobre: 'Porte para civil só em casos excepcionais (o jogo não oferece).', cr: true, idadeCr: 25, entrega: true };
    if (ano < 2023) return { regime: 'br_estatuto_2019', nome: 'Estatuto com os decretos de 2019', resumo: 'Mesmo Estatuto, regras mais largas: a necessidade passa a ser presumida, mais armas por pessoa, CAC facilitado.', idadeCurta: 25, idadeLonga: 25, papelada: 'Curso e exame de tiro, laudo psicológico, certidões, registro na PF.', custoPapelada: 1900, limite: 4, porteCivil: false, porteSobre: 'Porte ampliado a várias categorias profissionais; para o civil comum, segue excepcional.', cr: true, idadeCr: 25, entrega: true };
    return { regime: 'br_estatuto_2023', nome: 'Estatuto com o Decreto 11.615/2023', resumo: 'Volta a restrição: posse para defesa limitada, CAC mais controlado, clubes longe das escolas.', idadeCurta: 25, idadeLonga: 25, papelada: 'Curso e exame de tiro, laudo psicológico, certidões, declaração de necessidade, registro na PF.', custoPapelada: 2600, limite: 2, porteCivil: false, porteSobre: 'Porte para civil só em casos excepcionais (o jogo não oferece).', cr: true, idadeCr: 18, entrega: true };
  }
  if (pais === 'US') {
    if (ano < 1968) return { regime: 'eua', nome: 'Lei estadual', resumo: 'Cada estado tem a sua regra; a loja vende ao adulto.', idadeCurta: 18, idadeLonga: 18, papelada: 'Formulário da loja.', custoPapelada: 40, limite: 8, porteCivil: true, porteSobre: 'Licença de porte do condado (regra do estado).', cr: false, idadeCr: 18 };
    return { regime: 'eua_1968', nome: 'Gun Control Act (1968) e lei estadual', resumo: 'Loja licenciada: arma curta aos 21, longa aos 18; o resto, a lei do estado.', idadeCurta: 21, idadeLonga: 18, papelada: 'Formulário federal e checagem de antecedentes na loja.', custoPapelada: 60, limite: 8, porteCivil: true, porteSobre: 'Licença de porte velado do estado, aos 21.', cr: false, idadeCr: 18 };
  }
  return { regime: 'licenca', nome: 'Licença de armas', resumo: 'A arma de fogo pede uma licença antes: ser sócio de um clube de tiro ou ter licença de caça.', idadeCurta: 18, idadeLonga: 18, licencaPrevia: true, papelada: 'Licença da polícia, exames e o comprovante do clube ou da caça.', custoPapelada: 800, limite: 3, porteCivil: false, porteSobre: 'Porte para civil é raríssimo.', cr: false, idadeCr: 18 };
}

/** A caça legal de cada lugar e época. */
export interface Caca40 { pode: boolean; nome: string; sobre: string; licenca: number; /** O CR de caçador é exigido (Brasil, javali). */ crCacador?: boolean }
export function cacaDoLugar40(pais: string, municipioId: string, ano: number): Caca40 {
  if (pais === 'BR') {
    if (ano < 1967) return { pode: true, nome: 'Caça amadora com licença', sobre: 'Antes da Lei de Proteção à Fauna: licença de caça e temporada.', licenca: 200 };
    if (ano <= 2004 && /-rs$/.test(municipioId)) return { pode: true, nome: 'Temporada de caça amadora no Rio Grande do Sul', sobre: 'Temporada regulada, com cota e calendário — até acabar, em meados dos anos 2000.', licenca: 400 };
    if (ano >= 2013) return { pode: true, nome: 'Controle do javali (Ibama)', sobre: 'O javali é espécie exótica invasora: o controle é autorizado em todo o país (IN Ibama 3/2013), com cadastro, relatório e CR de caçador.', licenca: 300, crCacador: true };
    return { pode: false, nome: 'Caça proibida', sobre: 'A Lei de Proteção à Fauna (1967) proíbe a caça; aqui e agora não há exceção.', licenca: 0 };
  }
  if (pais === 'US') return { pode: true, nome: 'Licença de caça do estado', sobre: 'Temporada, cota e licença do estado (com curso de segurança para quem tira a primeira).', licenca: 250 };
  return { pode: true, nome: 'Licença de caça', sobre: 'Exame de caçador, licença e temporada.', licenca: 500 };
}

/** O clube de tiro: competições (o jogo abstrai as federações). */
export type NivelProva40 = 'clube' | 'estadual' | 'nacional' | 'internacional';
export const PROVAS_DE_TIRO40: Record<NivelProva40, { nome: string; mira: number; premio: number; inscricao: number }> = {
  clube: { nome: 'Etapa do clube', mira: 0, premio: 0, inscricao: 150 },
  estadual: { nome: 'Campeonato estadual', mira: 35, premio: 1500, inscricao: 400 },
  nacional: { nome: 'Campeonato nacional', mira: 60, premio: 6000, inscricao: 900 },
  internacional: { nome: 'Copa internacional', mira: 80, premio: 20000, inscricao: 3000 }
};
export const MODALIDADES40 = ['tiro ao prato', 'tiro de precisão', 'tiro prático', 'carabina de ar'] as const;
