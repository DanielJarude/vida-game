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

/**
 * VIDA 40.3 · mais modelos, com calibre, época, uso e ACABAMENTO (as cores de verdade: oxidado, inox, niquelado, bicolor,
 * areia, verde-oliva, cerakote; coronha de nogueira ou de madeira clara). Fontes adicionais (5/12/2026):
 *   - Decreto 9.785/2019 (energia até 1.620 J como uso permitido: 9 mm, .40, .45 e .357 passam a permitidos) e Decreto
 *     11.615/2023 (volta o limite de 407 J: 9 mm, .40 e .45 voltam a ser de uso restrito — quem já tinha mantém a posse,
 *     sem porte para elas; Polícia Federal, "dúvidas frequentes", e nota técnica do Instituto Sou da Paz, 2023)
 *   - Reino Unido: Firearms (Amendment) Act 1988 (semiautomáticos de fogo central e espingardas de bomba saem do civil) e
 *     Firearms (Amendment) Act 1997 (armas curtas proibidas ao civil)
 *   - Austrália: National Firearms Agreement de 1996 (semiautomáticos e espingardas de bomba fora do alcance do civil comum)
 *   - Japão: arma curta proibida ao civil; espingarda e carabina de ar só com licença rigorosa
 *   - "Papo-amarelo": o nome que o sertão brasileiro deu ao rifle de alavanca Winchester 1873 (latão no receptor)
 *   - Polímero na armação de pistolas: a partir de 1982; o cerakote (acabamento cerâmico colorido): anos 2000
 * Abstração: os preços (em reais de hoje), os bônus no jogo e a lista resumida de modelos (sem marca: o tipo, o calibre
 * e a época dizem o que cada um é).
 */
export type ArmaId40 = 'revolver' | 'revolver_357' | 'revolver_22' | 'garrucha' | 'pistola' | 'pistola_9' | 'pistola_40' | 'pistola_45' | 'pistola_22'
  | 'espingarda' | 'espingarda_dupla' | 'espingarda_36' | 'carabina' | 'carabina_22' | 'papo_amarelo' | 'fuzil_semi' | 'mauser'
  | 'pressao' | 'pistola_pressao' | 'carabina_ar';
export type ClasseArma40 = 'curta' | 'longa' | 'pressao';
/** A forma do desenho. */
export type FormaArma40 = 'revolver' | 'pistola' | 'pistola_longa' | 'garrucha' | 'bomba' | 'dupla' | 'simples' | 'ferrolho' | 'alavanca' | 'semi' | 'pressao' | 'pistola_ar' | 'ar_olimpica';
/** As modalidades do tiro esportivo. */
export type Modalidade40 = 'prato' | 'precisao' | 'pratico' | 'ar';
export const NOMES_MODALIDADE40: Record<Modalidade40, string> = { prato: 'tiro ao prato', precisao: 'tiro de precisão', pratico: 'tiro prático', ar: 'carabina e pistola de ar' };

export interface Arma40 {
  id: ArmaId40;
  nome: string;
  classe: ClasseArma40;
  calibre: string;
  forma: FormaArma40;
  sobre: string;
  /** Preço base da arma (sem a papelada), em reais de hoje. */
  preco: number;
  /** O ano em que o modelo se compra novo (antes: não existe). */
  desde: number;
  /** Serve para caçar: bicho pequeno ou grande (o javali). */
  caca?: 'pequena' | 'grande';
  /** As modalidades do clube em que ela rende. */
  modalidades: Modalidade40[];
  /** Boa para ter em casa (defesa): a arma curta e a espingarda. */
  defesa?: boolean;
  /** No Brasil, calibre de uso restrito (fora de 2019–2022, só com o CR de atirador). */
  restritoBR?: boolean;
  /** Só com o CR de colecionador (a peça histórica): valoriza com os anos. */
  colecao?: boolean;
  /** Tem luneta de fábrica. */
  luneta?: boolean;
  /** Com madeira (a coronha, a empunhadura). */
  madeira?: boolean;
  /** Os acabamentos oferecidos (o primeiro é o padrão). */
  acabamentos: AcabId40[];
}

/** Os acabamentos: as cores do metal, da armação e da madeira. */
export type AcabId40 = 'oxidado' | 'inox' | 'niquelado' | 'bicolor' | 'fde' | 'oliva' | 'grafite' | 'cerakote_azul' | 'cerakote_vermelho' | 'cerakote_bronze' | 'nogueira' | 'clara' | 'latao';
export interface Acabamento40 { id: AcabId40; nome: string; metal: string; armacao: string; madeira: string; mult: number; desde?: number }
export const ACABAMENTOS40: Record<AcabId40, Acabamento40> = {
  oxidado: { id: 'oxidado', nome: 'oxidado (preto azulado)', metal: '#363b44', armacao: '#2f333a', madeira: '#6b3f22', mult: 1 },
  inox: { id: 'inox', nome: 'inox escovado', metal: '#b9bcc0', armacao: '#a9adb2', madeira: '#2b2826', mult: 1.12 },
  niquelado: { id: 'niquelado', nome: 'niquelado brilhante', metal: '#d9dcde', armacao: '#cfd3d6', madeira: '#e8e0cf', mult: 1.08 },
  bicolor: { id: 'bicolor', nome: 'bicolor (ferrolho inox, armação preta)', metal: '#b9bcc0', armacao: '#2b2826', madeira: '#2b2826', mult: 1.1, desde: 1982 },
  fde: { id: 'fde', nome: 'areia (FDE)', metal: '#2f333a', armacao: '#b59a6d', madeira: '#b59a6d', mult: 1.05, desde: 1990 },
  oliva: { id: 'oliva', nome: 'verde-oliva', metal: '#2f333a', armacao: '#5d6440', madeira: '#5d6440', mult: 1.05, desde: 1990 },
  grafite: { id: 'grafite', nome: 'cinza-grafite', metal: '#55595f', armacao: '#3d4147', madeira: '#3d4147', mult: 1.03, desde: 1982 },
  cerakote_azul: { id: 'cerakote_azul', nome: 'cerakote azul', metal: '#3d5a80', armacao: '#2b2826', madeira: '#2b2826', mult: 1.18, desde: 2005 },
  cerakote_vermelho: { id: 'cerakote_vermelho', nome: 'cerakote vermelho', metal: '#8e2b2b', armacao: '#2b2826', madeira: '#2b2826', mult: 1.18, desde: 2005 },
  cerakote_bronze: { id: 'cerakote_bronze', nome: 'cerakote bronze', metal: '#9c6b3c', armacao: '#2b2826', madeira: '#2b2826', mult: 1.18, desde: 2005 },
  nogueira: { id: 'nogueira', nome: 'oxidado com coronha de nogueira', metal: '#363b44', armacao: '#363b44', madeira: '#6b3f22', mult: 1.06 },
  clara: { id: 'clara', nome: 'oxidado com madeira clara', metal: '#363b44', armacao: '#363b44', madeira: '#b9773f', mult: 1 },
  latao: { id: 'latao', nome: 'receptor de latão e nogueira', metal: '#363b44', armacao: '#c9a24a', madeira: '#7a4a28', mult: 1.1 }
};

const POLIMERO: AcabId40[] = ['oxidado', 'bicolor', 'fde', 'oliva', 'grafite', 'cerakote_azul', 'cerakote_vermelho', 'cerakote_bronze'];
const ACO: AcabId40[] = ['oxidado', 'inox', 'niquelado', 'cerakote_bronze'];

export const ARMAS40: Record<ArmaId40, Arma40> = {
  // Curtas
  revolver: { id: 'revolver', nome: 'Revólver .38', classe: 'curta', calibre: '.38 SPL', forma: 'revolver', sobre: 'A arma de casa por gerações: simples, seis tiros, pouca manutenção. O niquelado foi moda no interior.', preco: 5200, desde: 1900, modalidades: ['precisao'], defesa: true, madeira: true, acabamentos: ['oxidado', 'inox', 'niquelado'] },
  revolver_357: { id: 'revolver_357', nome: 'Revólver .357 Magnum', classe: 'curta', calibre: '.357 Magnum', forma: 'revolver', sobre: 'O revólver forte, de cano longo: tiro de precisão e caça de pistola onde a lei deixa.', preco: 8900, desde: 1935, modalidades: ['precisao'], defesa: true, restritoBR: true, madeira: true, acabamentos: ['inox', 'oxidado'] },
  revolver_22: { id: 'revolver_22', nome: 'Revólver .22', classe: 'curta', calibre: '.22 LR', forma: 'revolver', sobre: 'Coice quase nenhum, munição barata: a arma de aprender no clube.', preco: 3800, desde: 1900, modalidades: ['precisao'], madeira: true, acabamentos: ['oxidado', 'inox'] },
  garrucha: { id: 'garrucha', nome: 'Garrucha de dois canos', classe: 'curta', calibre: '.32 (antiga)', forma: 'garrucha', sobre: 'A arma do bolso do colete do avô, do sertão e das fazendas. Hoje, peça de coleção.', preco: 6500, desde: 1900, modalidades: [], colecao: true, madeira: true, acabamentos: ['oxidado', 'niquelado'] },
  pistola: { id: 'pistola', nome: 'Pistola .380', classe: 'curta', calibre: '.380 ACP', forma: 'pistola', sobre: 'A pistola do civil brasileiro por décadas: compacta, calibre de uso permitido.', preco: 6800, desde: 1910, modalidades: ['pratico', 'precisao'], defesa: true, acabamentos: ['oxidado', 'inox', 'bicolor', 'grafite', 'fde', 'cerakote_azul', 'cerakote_vermelho', 'cerakote_bronze'] },
  pistola_9: { id: 'pistola_9', nome: 'Pistola 9 mm de polímero', classe: 'curta', calibre: '9 mm', forma: 'pistola', sobre: 'A pistola de armação de polímero: leve, muitas munições, a do tiro prático e de muitas polícias.', preco: 8500, desde: 1982, modalidades: ['pratico'], defesa: true, restritoBR: true, acabamentos: POLIMERO },
  pistola_40: { id: 'pistola_40', nome: 'Pistola .40', classe: 'curta', calibre: '.40 S&W', forma: 'pistola', sobre: 'O calibre que muitas polícias brasileiras adotaram a partir do fim dos anos 1990.', preco: 8200, desde: 1990, modalidades: ['pratico'], defesa: true, restritoBR: true, acabamentos: POLIMERO },
  pistola_45: { id: 'pistola_45', nome: 'Pistola .45 de aço', classe: 'curta', calibre: '.45 ACP', forma: 'pistola', sobre: 'O desenho clássico de 1911, toda de aço, com talas de madeira: pesada, precisa, cheia de história.', preco: 11500, desde: 1911, modalidades: ['pratico', 'precisao'], defesa: true, restritoBR: true, madeira: true, acabamentos: ACO },
  pistola_22: { id: 'pistola_22', nome: 'Pistola esportiva .22', classe: 'curta', calibre: '.22 LR', forma: 'pistola_longa', sobre: 'Cano longo, empunhadura anatômica: a pistola das provas de precisão (e das Olimpíadas).', preco: 7200, desde: 1950, modalidades: ['precisao'], madeira: true, acabamentos: ['oxidado', 'inox'] },
  // Longas
  espingarda: { id: 'espingarda', nome: 'Espingarda calibre 12 (bomba)', classe: 'longa', calibre: '12', forma: 'bomba', sobre: 'Cano liso, ação de bomba: a do sítio, da defesa da fazenda e do javali.', preco: 4800, desde: 1900, caca: 'grande', modalidades: ['prato'], defesa: true, madeira: true, acabamentos: ['nogueira', 'oliva', 'fde', 'oxidado'] },
  espingarda_dupla: { id: 'espingarda_dupla', nome: 'Espingarda de canos sobrepostos', classe: 'longa', calibre: '12', forma: 'dupla', sobre: 'Dois canos, um sobre o outro, coronha de nogueira: a arma do tiro ao prato e das caçadas de antigamente.', preco: 14000, desde: 1926, caca: 'pequena', modalidades: ['prato'], madeira: true, acabamentos: ['nogueira', 'clara'] },
  espingarda_36: { id: 'espingarda_36', nome: 'Espingarda .36 de um tiro', classe: 'longa', calibre: '.36 (.410)', forma: 'simples', sobre: 'Leve, barata, um tiro só: a espingardinha do sítio, contra o gambá do galinheiro.', preco: 2200, desde: 1900, caca: 'pequena', modalidades: [], madeira: true, acabamentos: ['clara', 'nogueira'] },
  carabina: { id: 'carabina', nome: 'Carabina de ferrolho com luneta', classe: 'longa', calibre: '.308', forma: 'ferrolho', sobre: 'Cano raiado e luneta: precisão a distância — caça grande e tiro de precisão.', preco: 9500, desde: 1950, caca: 'grande', modalidades: ['precisao'], luneta: true, madeira: true, acabamentos: ['nogueira', 'oliva', 'fde', 'grafite'] },
  carabina_22: { id: 'carabina_22', nome: 'Carabina .22 de repetição', classe: 'longa', calibre: '.22 LR', forma: 'ferrolho', sobre: 'A primeira arma de muita gente no clube: leve, precisa, quase sem coice.', preco: 3200, desde: 1900, caca: 'pequena', modalidades: ['precisao'], madeira: true, acabamentos: ['clara', 'nogueira', 'oliva'] },
  papo_amarelo: { id: 'papo_amarelo', nome: 'Rifle de alavanca ("papo-amarelo")', classe: 'longa', calibre: '.44-40', forma: 'alavanca', sobre: 'O rifle de alavanca com o receptor de latão que o sertão chamou de papo-amarelo. Peça de coleção.', preco: 22000, desde: 1900, caca: 'grande', modalidades: [], colecao: true, madeira: true, acabamentos: ['latao', 'nogueira'] },
  mauser: { id: 'mauser', nome: 'Fuzil Mauser de ferrolho (modelo antigo)', classe: 'longa', calibre: '7 mm', forma: 'ferrolho', sobre: 'O fuzil das Forças Armadas de antigamente, de madeira inteira, comprado de colecionador. Peça histórica.', preco: 12000, desde: 1950, modalidades: [], colecao: true, madeira: true, acabamentos: ['clara', 'nogueira'] },
  fuzil_semi: { id: 'fuzil_semi', nome: 'Carabina semiautomática .223', classe: 'longa', calibre: '.223', forma: 'semi', sobre: 'Coronha regulável, trilhos, mira holográfica: a arma das provas de tiro prático com carabina. No Brasil, calibre restrito.', preco: 18000, desde: 1965, modalidades: ['pratico'], restritoBR: true, acabamentos: ['oxidado', 'fde', 'oliva', 'grafite', 'cerakote_bronze'] },
  // Pressão (não é arma de fogo)
  pressao: { id: 'pressao', nome: 'Carabina de pressão', classe: 'pressao', calibre: '5,5 mm (chumbinho)', forma: 'pressao', sobre: 'Ar comprimido, chumbinho: tiro ao alvo no quintal ou no clube. Não é arma de fogo.', preco: 900, desde: 1930, modalidades: ['ar'], madeira: true, acabamentos: ['clara', 'oxidado'] },
  pistola_pressao: { id: 'pistola_pressao', nome: 'Pistola de pressão', classe: 'pressao', calibre: '4,5 mm', forma: 'pistola_ar', sobre: 'A pistolinha de ar do tiro ao alvo no fundo do quintal.', preco: 600, desde: 1950, modalidades: ['ar'], acabamentos: ['oxidado', 'grafite'] },
  carabina_ar: { id: 'carabina_ar', nome: 'Carabina de ar olímpica (10 m)', classe: 'pressao', calibre: '4,5 mm', forma: 'ar_olimpica', sobre: 'A carabina das provas olímpicas de 10 metros: coronha ajustável, precisão de relojoeiro.', preco: 16000, desde: 1970, modalidades: ['ar', 'precisao'], madeira: true, acabamentos: ['clara', 'cerakote_azul', 'cerakote_vermelho'] }
};

/** O que impede o civil daqui e de agora de comprar este modelo (ou nada). */
export function proibidoAqui40(id: ArmaId40, pais: string, ano: number, cr: readonly string[]): string | undefined {
  const x = ARMAS40[id];
  if (ano < x.desde) return 'Esse modelo ainda não existe.';
  if (x.colecao && !cr.includes('colecionador') && pais === 'BR') return 'Peça de coleção: pede o CR de colecionador.';
  if (pais === 'BR' && x.restritoBR) {
    if (id === 'fuzil_semi') return ano >= 2019 && ano <= 2022 && cr.includes('atirador') ? undefined : 'Calibre de uso restrito: só para atirador com CR, entre 2019 e 2022.';
    if (!(ano >= 2019 && ano <= 2022) && !cr.includes('atirador')) return 'Calibre de uso restrito no Brasil nesta época: só com o CR de atirador.';
  }
  if (pais === 'GB') {
    if (x.classe === 'curta' && ano >= 1997) return 'No Reino Unido, arma curta é proibida ao civil desde 1997.';
    if ((x.forma === 'semi' || x.forma === 'bomba') && ano >= 1988) return 'No Reino Unido, semiautomáticos e espingardas de bomba saíram do civil em 1988.';
  }
  if (pais === 'AU' && ano >= 1996 && (x.forma === 'semi' || x.forma === 'bomba')) return 'Na Austrália, depois do acordo nacional de 1996, isso não é para o civil comum.';
  if (pais === 'JP' && (x.classe === 'curta' || x.forma === 'semi')) return 'No Japão, isso é proibido ao civil.';
  return undefined;
}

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
