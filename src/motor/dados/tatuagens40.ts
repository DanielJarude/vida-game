/**
 * VIDA 40 — MAIS PROJETOS DE TATUAGEM. São mais de quinhentos desenhos e eram poucos projetos (a maioria de um estilo
 * só). Estes juntam desenhos que já existem em conjuntos que os estúdios fazem: a fauna brasileira, o cosmos, a noite em
 * blackwork, a geometria sagrada, o japonês clássico, a rua, o surreal, o deserto. Folha pura (só tipos).
 */
import type { ModeloDeComposicao } from './tatuagens';

const P = (regiao: ModeloDeComposicao['pecas'][number]['regiao'], desenho: string, tamanho: 1 | 2 | 3, lado?: 'e' | 'd') => ({ regiao, desenho, tamanho, ...(lado ? { lado } : {}) });
const manga = (id: string, nome: string, fundo: ModeloDeComposicao['fundo'], cor: ModeloDeComposicao['cor'], descricao: string, [o, b, t, a, ae]: string[]): ModeloDeComposicao =>
  ({ id, nome, tipo: 'manga', fundo, cor, descricao, pecas: [P('ombro', o, 2), P('biceps', b, 3), P('triceps', t, 3), P('antebraco', a, 2), P('antebraco_externo', ae, 2)] });
const meia = (id: string, nome: string, fundo: ModeloDeComposicao['fundo'], cor: ModeloDeComposicao['cor'], descricao: string, [o, b, t]: string[]): ModeloDeComposicao =>
  ({ id, nome, tipo: 'meia_manga', fundo, cor, descricao, pecas: [P('ombro', o, 2), P('biceps', b, 3), P('triceps', t, 2)] });
const peito = (id: string, nome: string, fundo: ModeloDeComposicao['fundo'], cor: ModeloDeComposicao['cor'], descricao: string, centro: string, lados: string): ModeloDeComposicao =>
  ({ id, nome, tipo: 'peito', fundo, cor, descricao, pecas: [P('centro_peito', centro, 2), P('peitoral', lados, 3, 'e'), P('peitoral', lados, 3, 'd')] });
const costas = (id: string, nome: string, fundo: ModeloDeComposicao['fundo'], cor: ModeloDeComposicao['cor'], descricao: string, [a, m, b]: string[]): ModeloDeComposicao =>
  ({ id, nome, tipo: 'costas', fundo, cor, descricao, pecas: [P('costas_alta', a, 3), P('costas_media', m, 3), P('costas_baixa', b, 2)] });
const perna = (id: string, nome: string, fundo: ModeloDeComposicao['fundo'], cor: ModeloDeComposicao['cor'], descricao: string, [c, j, ca, pa]: string[]): ModeloDeComposicao =>
  ({ id, nome, tipo: 'perna', fundo, cor, descricao, pecas: [P('coxa', c, 3), P('joelho', j, 2), P('canela', ca, 2), P('panturrilha', pa, 3)] });

export const MODELOS_40: readonly ModeloDeComposicao[] = [
  manga('manga_fauna_brasileira', 'Manga fauna brasileira', 'folhagem', 'colorida', 'Onça-pintada, tucano, tatu-bola, mico-leão e bicho-preguiça, ligados por folhagem.', ['tatu_bola', 'onca_pintada', 'tucano', 'mico_leao', 'bicho_preguica']),
  manga('manga_cosmos', 'Manga cosmos', 'pontilhado', 'colorida', 'A galáxia no ombro, o astronauta à deriva, Saturno e o olho com o universo dentro.', ['galaxia_espiral', 'astronauta_flutuando', 'saturno', 'olho_galaxia', 'sistema_solar']),
  manga('manga_marinheiro_neo', 'Manga do marinheiro', 'ondas', 'colorida', 'O navio na garrafa, o kraken, o farol, a âncora e o tubarão.', ['navio_na_garrafa', 'kraken', 'farol', 'ancora', 'tubarao']),
  manga('manga_noite', 'Manga da noite', 'blackwork', 'preta', 'Morcego, lobo uivando, mariposa-caveira, as fases da lua e o olho na lua, fechados em preto.', ['morcego', 'lobo_uivando', 'mariposa_caveira', 'fases_da_lua', 'olho_na_lua']),
  manga('manga_geometria_sagrada', 'Manga geometria sagrada', 'geometrico', 'preta', 'Cubo de Metatron, urso e raposa geométricos, dodecaedro e círculos concêntricos.', ['cubo_de_metatron', 'urso_geometrico', 'raposa_geometrica', 'dodecaedro', 'circulos_concentricos']),
  manga('manga_japonesa_classica', 'Manga japonesa clássica', 'ondas', 'colorida', 'Crisântemo, tigre, garça em voo, a máscara de kitsune e a lanterna.', ['crisantemo', 'tigre', 'garca_em_voo', 'mascara_kitsune', 'lanterna_japonesa']),
  manga('manga_misterios', 'Manga dos mistérios', 'pontilhado', 'preta', 'O olho de Hórus, o escaravelho, a árvore da vida, a chave antiga e o lótus.', ['olho_de_horus', 'escaravelho', 'arvore_da_vida', 'chave_antiga', 'lotus']),
  manga('manga_da_rua', 'Manga da rua', 'nenhum', 'colorida', 'A pipa na laje, São Jorge, o morro, o microfone do rap e a lata de spray.', ['pipa_laje', 'sao_jorge', 'favela_morro', 'microfone_rap', 'lata_spray']),
  manga('manga_sonhos', 'Manga dos sonhos', 'nuvens', 'colorida', 'A casa no balão, a lâmpada com o oceano, o peixe no céu, a mão com olho e o rosto que é janela.', ['casa_no_balao', 'lampada_com_oceano', 'peixe_no_ceu', 'mao_com_olho', 'rosto_de_janela']),
  meia('meia_noite_estrelada', 'Meia manga noite estrelada', 'nuvens', 'colorida', 'O cometa, a lua com rosto e a constelação.', ['cometa', 'lua_com_rosto', 'constelacao']),
  meia('meia_jardim_fino', 'Meia manga jardim em traço fino', 'nenhum', 'preta', 'Flor, ramo e ginkgo em linha fina, soltos.', ['flor_fina', 'ramo_fino', 'ginkgo']),
  meia('meia_floresta_aquarela', 'Meia manga floresta em aquarela', 'folhagem', 'colorida', 'Pinheiros, cogumelos e a aurora boreal em aquarela.', ['pinheiros_aquarela', 'cogumelos', 'aurora_boreal']),
  meia('meia_sorte', 'Meia manga da sorte', 'nenhum', 'colorida', 'Dados, o ás de espadas e a ferradura do old school.', ['dados', 'as_de_espadas', 'ferradura']),
  meia('meia_samurai_noir', 'Meia manga oriental noir', 'blackwork', 'preta', 'O portal, o dragão e o bambu, em preto sólido.', ['portal_torii', 'dragao_oriental', 'bambu']),
  meia('meia_conceitual', 'Meia manga das ideias soltas', 'nenhum', 'preta', 'A gaiola aberta, os pássaros saindo do código e a lâmpada que vira planta.', ['gaiola_aberta', 'codigo_passaros', 'lampada_planta']),
  meia('meia_pacifico', 'Meia manga tribal do Pacífico', 'nenhum', 'preta', 'A lua tribal, a máscara tiki e a arraia.', ['lua_tribal', 'mascara_tiki', 'arraia_tribal']),
  peito('peito_aguias', 'Peito das águias', 'nenhum', 'colorida', 'O coração sagrado no esterno e uma águia em cada peitoral.', 'coracao_sagrado', 'aguia_tradicional'),
  peito('peito_corvos', 'Peito dos corvos', 'blackwork', 'preta', 'A mariposa-caveira no meio e um corvo de cada lado.', 'mariposa_caveira', 'corvo'),
  peito('peito_mandalas', 'Peito mandalas', 'pontilhado', 'preta', 'A flor da vida no esterno e uma mandala em cada peitoral.', 'flor_da_vida', 'mandala'),
  peito('peito_fe', 'Peito da fé', 'nuvens', 'cinza', 'As mãos rezando no meio e as rosas realistas dos lados.', 'maos_rezando', 'rosa_realista'),
  peito('peito_da_rua', 'Peito da rua', 'nenhum', 'colorida', 'O amor de mãe no meio e as pombas com o ramo dos lados.', 'amor_de_mae', 'pomba_ramo'),
  costas('costas_dragao_tigre', 'Costas dragão e tigre', 'ondas', 'colorida', 'O tigre no alto, o dragão no meio e as ondas na base.', ['tigre', 'dragao_oriental', 'onda']),
  costas('costas_cosmos', 'Costas cosmos', 'pontilhado', 'colorida', 'A galáxia, o astronauta e a lua sobre o mar.', ['galaxia_espiral', 'astronauta_flutuando', 'lua_sobre_o_mar']),
  costas('costas_floresta_negra', 'Costas floresta negra', 'blackwork', 'preta', 'O lobo uivando, o cervo-caveira e a montanha.', ['lobo_uivando', 'cervo_caveira', 'montanha']),
  costas('costas_realismo', 'Costas em realismo', 'nuvens', 'cinza', 'A estátua grega, o leão e a ampulheta em preto e cinza.', ['estatua_grega', 'leao_realista', 'ampulheta']),
  costas('costas_brasil', 'Costas Brasil', 'folhagem', 'colorida', 'A arara, a onça-pintada e a vitória-régia.', ['arara', 'onca_pintada', 'vitoria_regia']),
  perna('perna_oriental', 'Perna oriental', 'ondas', 'colorida', 'A carpa na coxa, o crisântemo no joelho, o bambu na canela e o tigre na panturrilha.', ['carpa', 'crisantemo', 'bambu', 'tigre']),
  perna('perna_floral', 'Perna floral', 'folhagem', 'colorida', 'Peônia, lótus, lavanda e girassol subindo pela perna.', ['peonia', 'lotus', 'lavanda', 'girassol']),
  perna('perna_geometrica', 'Perna geométrica', 'geometrico', 'preta', 'O lobo geométrico, a mandala, os triângulos e a colmeia.', ['lobo_geometrico', 'mandala', 'triangulos', 'hexagonos']),
  perna('perna_deserto', 'Perna do deserto', 'nenhum', 'colorida', 'O cacto, o sol nascendo, o escorpião e o cavalo a galope.', ['cacto', 'sol_nascendo', 'escorpiao', 'cavalo_galope']),
  perna('perna_surreal', 'Perna surreal', 'nuvens', 'colorida', 'O relógio derretendo, o círculo zen, a escada para a lua e a baleia nas nuvens.', ['relogio_derretendo', 'enso', 'escada_para_a_lua', 'baleia_nas_nuvens'])
];
