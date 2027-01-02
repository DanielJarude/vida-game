/**
 * Save.
 *
 * A `Vida` é JSON puro, então salvar é serializar. O cuidado está em LER:
 * validar a forma, migrar saves antigos (v1–v5 do motor anterior) e nunca
 * corromper silenciosamente — um save que não pode ser lido é guardado em
 * backup e o jogo começa do zero com aviso, em vez de travar.
 *
 * MIGRAÇÃO v5 → v6 (melhor esforço):
 *   - personagem, cidade, classe, atributos e personalidade: preservados;
 *   - família e rede social: viram pessoas com vínculo (tipo → parentesco/estágio/romance);
 *   - escolaridade, curso em andamento e cursos concluídos: mapeados para o catálogo novo;
 *   - emprego atual e histórico: mapeados para as ocupações novas (experiência por trilha);
 *   - dinheiro, investimentos, dívidas e bens: preservados em valor;
 *   - Linha da Vida: preservada inteira, com relevância e tema mapeados;
 *   - NÃO migra: evento aberto (o catálogo antigo não existe mais) e histórico
 *     de eventos (os ids mudaram) — marcos de infância já vividos são marcados
 *     para não se repetirem.
 */

import { casou77 } from './v77/casaram77';
import { LIMITE_LIDOS76, lidosParaAProxima76 } from './v76/lido76';
import { pecasValidas70 } from './dados/desafios70';
import { conquistadasValidas76, type Conquistadas76, type Feita76 } from './dados76/conquistas76';
import { igualarTrisal69 } from './sistemas/combinados69';
import { ALIMENTACOES24, composicaoValida, METODOS24, OBJETIVOS24, REGIOES24, REGIOES_DE_PELO24 } from './v24/corpo/corpo24';
import { normalizarEra } from './eras/base/contexto';
import { normalizarEscolas71 } from './sistemas/formacao';
import { normalizarLocais } from './sistemas/personalizacao';
import { sincronizarVisual } from './sistemas/estilo';
import { indiceDoBairro } from './sistemas/mercado';
import { garantirSetor } from './sistemas/setores';
import { normalizarSubmundo } from './sistemas/submundo';
import { garantirCarreira } from './sistemas/carreiraCriminal';
import { garantirCidade } from './sistemas/faccoes';
import { conteudoPorId } from './conteudo/motor';
import { ehEspecialidadeMedica } from './dados/especialidades';
import { derivarPredisposicoes } from './sistemas/pessoa';
import { OCUPACOES_DE_ATLETA, posicaoSugerida } from './sistemas/esporte';
import { clubePorNome } from './dados/clubes';
import { fixarEstatura } from './sistemas/modalidades';
import { corpo23Valido, marcasValidas } from './v23/corpo/corpo23';
import { normalizarTatuagens } from './sistemas/tatuagens';
import { normalizarVida129Economia } from './sistemas/empresas129';
import { normalizarVida13Empresas } from './sistemas/empresas13';
import { normalizarVida14Empresas } from './v14/empresas/empresas14';
import { normalizarVida129Presidencia } from './sistemas/presidencia129';
import { normalizarVida14Politica } from './v14/politica/politica14';
import { normalizarPodios73 } from './sistemas/podio73';
import { normalizarMedalhas73 } from './sistemas/medalhas73';
import { normalizarVida14Viagens } from './v14/viagens/viagens14';
import { normalizarVida14Conquistas } from './v14/conquistas/conquistas';
import { normalizarVida14Justica } from './v14/justica/justica14';
import { normalizarVida14Crencas } from './v14/crencas/crencas';
import { normalizarVida14Dependencias, semVicioNaInfancia } from './v14/crencas/dependencias14';
import { normalizarVida20Auto } from './v20/automobilismo/automobilismo20';
import { normalizarVida25Esports } from './v25/esports/esports25';
import { normalizarAtributos26 } from './sistemas/atributosEsportivos';
import { normalizarLuta26 } from './v26/lutas/luta26';
import { normalizarVida20Clube } from './v20/clubes/clubes20';
import { normalizarVida32Org } from './v31/esports/org31';
import { normalizarEquipes33 } from './v32/equipes/equipe32';
import { normalizarEspolio21 } from './v21/crime/espolio21';
import { normalizarVida14Moveis } from './v14/moveis/moveis14';
import { normalizarVida13Acoes } from './sistemas/desfecho13';
import { normalizarVida13Aparencia } from './sistemas/aparencia13';
import { normalizarVida14Aparencia } from './v14/aparencia/normalizar14';
import { normalizarVida13Fama } from './sistemas/reconhecimento13';
import { normalizarVida14Mundo } from './v14/mundo/mundo14';
import { normalizarCelular15 } from './v15/celular/celular15';
import { normalizarOficio16 } from './v16/oficios/oficios16';
import { normalizarReligiao16 } from './v16/religiao/religiao16';
import { normalizarRural18 } from './v18/rural/fazenda18';
import { normalizarApostas18 } from './v18/apostas/estado18';
import { alvoDaNotoriedade } from './sistemas/notoriedade';
import type { Financas,
  Classe, Dominio, Entrada, Escolaridade, EstiloDeVida, Genero, Marco, Parentesco, Pessoa, Relevancia, TabelaEmCurso, Tema, Vida, Vinculo
} from './tipos';
import { anoDe, tDe, idadeEm } from './tempo';
import { existeMunicipio, municipioPorNome, MUNICIPIOS, paisDaCidade } from './dados/lugares';
import { existePais } from './mundo/registro';
import { CURSOS, cursoOuNulo } from './dados/cursos';
import { ocupacaoOuNula } from './dados/ocupacoes';
import { modeloVeiculo, VEICULO_ANTIGO } from './dados/bens';
import { economiaInicial } from './sistemas/economia';
import { MARCOS_DA_INFANCIA, temperamentoAleatorio } from './nucleo';
import { criarRng } from './rng';
import { visualAleatorio } from './pessoas';
import { areaDaPos, capitalDoEstado, nivelEsc, nomeDaFormacao } from './sistemas/escola';
import { aptidao, MATERIAS } from './sistemas/frentes';
import { modeloRotina } from './sistemas/rotinas';
import { CURSOS_NPC } from './sistemas/filhos';
import { estrategiaPadrao, tipoNegocio } from './dados/negocios';
import { atribuirVersoesAosVeiculos } from './sistemas/versoesVeiculo';
import { bairroDeOrigem, reservaInicial } from './sistemas/origem';
import { normalizarRedes } from './sistemas/redesBase';
import { FATOR_PARALELA, tetoDosTrabalhosMiudos, unificarCarreiraArtistica } from './sistemas/trabalho';
import { vistosEntreVidas53 } from './v53/vistos53';

export const VERSAO_SAVE = 20;
export const CHAVE_SAVE = 'VIDA_GAME_SAVE_V1';
export const CHAVE_BACKUP = 'VIDA_GAME_SAVE_BACKUP';
export const CHAVE_ESTATISTICAS = 'VIDA_GLOBAL_STATS_V1';

export interface Armazenamento {
  getItem(k: string): string | null;
  setItem(k: string, v: string): void;
  removeItem(k: string): void;
}

function armazenamentoPadrao(): Armazenamento | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

export function salvar(v: Vida, s: Armazenamento | null = armazenamentoPadrao()): boolean {
  if (!s) return false;
  try {
    s.setItem(CHAVE_SAVE, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}

export function apagarSave(s: Armazenamento | null = armazenamentoPadrao()): void {
  try { s?.removeItem(CHAVE_SAVE); } catch { /* sem armazenamento */ }
}

export type Leitura =
  | { tipo: 'vazio' }
  | { tipo: 'ok'; vida: Vida; migrado: boolean }
  | { tipo: 'invalido'; motivo: string };

export function ler(s: Armazenamento | null = armazenamentoPadrao()): Leitura {
  if (!s) return { tipo: 'vazio' };
  let bruto: string | null = null;
  try { bruto = s.getItem(CHAVE_SAVE); } catch { return { tipo: 'vazio' }; }
  if (!bruto) return { tipo: 'vazio' };
  const res = interpretar(bruto);
  if (res.tipo === 'invalido') {
    try { s.setItem(CHAVE_BACKUP, bruto); } catch { /* sem espaço */ }
  }
  if (res.tipo === 'ok' && res.migrado) {
    try { s.setItem(CHAVE_BACKUP, bruto); s.setItem(CHAVE_SAVE, JSON.stringify(res.vida)); } catch { /* segue em memória */ }
  }
  return res;
}

/**
 * Lê um save (qualquer versão aceita). REWORK 7.5: toda leitura que dá certo — da v20 ou migrada de qualquer versão —
 * passa pela mesma normalização na saída (`normalizarRework75`), uma porta só: nenhum caminho de migração escapa dela.
 */
export function interpretar(bruto: string): Leitura {
  const r = interpretarSemNormalizar(bruto);
  if (r.tipo === 'ok') { normalizarRework75(r.vida); normalizarRework97(r.vida); normalizarRework106(r.vida); normalizarRework11Relacoes(r.vida); normalizarRework11Esportes(r.vida); normalizarRework11Artes(r.vida); normalizarRework115(r.vida); normalizarRework12(r.vida); normalizarRework122(r.vida); normalizarRework125(r.vida); normalizarRework123(r.vida); normalizarRework1235(r.vida); normalizarRework124(r.vida); normalizarHotfix1151(r.vida); normalizarVida126(r.vida); normalizarVida23(r.vida); fixarEstatura(r.vida, true); }
  if (r.tipo === 'ok') normalizarVida129Economia(r.vida);
  if (r.tipo === 'ok') normalizarVida13Empresas(r.vida);
  if (r.tipo === 'ok') normalizarVida14Empresas(r.vida);
  if (r.tipo === 'ok') normalizarVida129Presidencia(r.vida);
  if (r.tipo === 'ok') normalizarVida14Politica(r.vida);
  if (r.tipo === 'ok') normalizarVida14Viagens(r.vida);
  if (r.tipo === 'ok') { normalizarPodios73(r.vida); normalizarMedalhas73(r.vida); } // VIDA 73
  if (r.tipo === 'ok') normalizarVida14Conquistas(r.vida);
  if (r.tipo === 'ok') normalizarVida14Justica(r.vida);
  if (r.tipo === 'ok') normalizarVida14Crencas(r.vida);
  if (r.tipo === 'ok') normalizarVida14Dependencias(r.vida);
  // VIDA 20: os estados novos (a carreira nas pistas, o clube) e a regra dos vícios (nenhum antes dos 14).
  if (r.tipo === 'ok') { normalizarVida20Auto(r.vida); normalizarVida25Esports(r.vida); normalizarLuta26(r.vida); for (const e of [...(r.vida.caminhos.carreirasEsportivas ?? []), ...(r.vida.caminhos.esporte ? [r.vida.caminhos.esporte] : [])]) normalizarAtributos26(e); normalizarVida20Clube(r.vida); normalizarVida32Org(r.vida); normalizarEquipes33(r.vida); semVicioNaInfancia(r.vida); normalizarEspolio21(r.vida); }
  if (r.tipo === 'ok') normalizarVida14Moveis(r.vida);
  if (r.tipo === 'ok') normalizarVida13Acoes(r.vida);
  if (r.tipo === 'ok') normalizarVida13Aparencia(r.vida);
  if (r.tipo === 'ok') normalizarVida14Aparencia(r.vida);
  if (r.tipo === 'ok') normalizarVida13Fama(r.vida);
  if (r.tipo === 'ok') normalizarVida14Mundo(r.vida);
  if (r.tipo === 'ok') normalizarCelular15(r.vida);
  if (r.tipo === 'ok') { normalizarOficio16(r.vida); normalizarReligiao16(r.vida); }
  if (r.tipo === 'ok') { normalizarRural18(r.vida); normalizarApostas18(r.vida); }
  if (r.tipo === 'ok') normalizarEra(r.vida); // ERAS HISTÓRICAS (só confere a forma; saves antigos não ganham época)
  if (r.tipo === 'ok') normalizarEscolas71(r.vida); // VIDA 71: a escola de um save de época continua com o nome que tinha
  return r;
}

function interpretarSemNormalizar(bruto: string): Leitura {
  let dados: unknown;
  try { dados = JSON.parse(bruto); } catch { return { tipo: 'invalido', motivo: 'O save não é um JSON válido.' }; }
  if (!dados || typeof dados !== 'object') return { tipo: 'invalido', motivo: 'Formato desconhecido.' };
  const d = dados as Record<string, unknown>;
  if (d.versao === VERSAO_SAVE) {
    const erro = validar(d);
    if (erro) return { tipo: 'invalido', motivo: erro };
    // FIX pós-REWORK 4: a conta do "Mural" (REWORK 4) é a do Instagram — mesma versão, só o nome da plataforma.
    normalizarRedes(d as unknown as Vida);
    return { tipo: 'ok', vida: d as unknown as Vida, migrado: false };
  }
  // v19 → v20 (o mundo): nascer, ter nacionalidade e morar viram três coisas. Toda vida anterior nasceu e mora no
  // Brasil e é brasileira; a migração só escreve isso. A versão sobe porque um jogo v19 não sabe ler uma cidade de
  // outro país nem converter a moeda — e não pode abrir uma vida v20 como se fosse dele.
  if (d.versao === 19) {
    const erro19 = validar(d, 19);
    if (erro19) return { tipo: 'invalido', motivo: erro19 };
    return depoisDeMigrar(() => migrarV19(d as unknown as Vida));
  }
  // v18 → v19 (sucessão): a vida pode ser de uma geração seguinte (linhagem, posses de quem não é o protagonista,
  // parentescos de sobrinho e cunhado). Os campos novos são opcionais; a versão sobe porque um jogo v18 não sabe
  // ler esses parentescos nem a herança aplicada a menores — e não pode abrir um save v19 como se fosse dele.
  if (d.versao === 18) {
    const erro18 = validar(d, 18);
    if (erro18) return { tipo: 'invalido', motivo: erro18 };
    try {
      const v = migrarV19(migrarV18(d as unknown as Vida));
      const erro = validar(v as unknown as Record<string, unknown>);
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  // v17 → v18 (REWORK 3): a casa de origem com reserva e bairro, as vivências da formação, o estilo.
  if (d.versao === 17) {
    const erro17 = validar(d, 17);
    if (erro17) return { tipo: 'invalido', motivo: erro17 };
    try {
      const v = migrarV19(migrarV18(migrarV17(d as unknown as Vida)));
      const erro = validar(v as unknown as Record<string, unknown>);
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  // Toda versão anterior passa pela cadeia até a v16 e, dali, pelas migrações do FIX pós-REWORK 2 e do REWORK 3.
  const ate16 = interpretarAte16(d);
  if (ate16.tipo !== 'ok') return ate16;
  try {
    const v = migrarV19(migrarV18(migrarV17(migrarV16(ate16.vida))));
    const erro = validar(v as unknown as Record<string, unknown>);
    return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
  } catch (e) {
    return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
  }
}

function interpretarAte16(d: Record<string, unknown>): Leitura {
  if (d.versao === 16) {
    const erro = validar(d, 16);
    return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: d as unknown as Vida, migrado: false };
  }
  if (d.versao === 15) {
    // v15 → v16: predisposições (da semente), aparência de nascença, preparação para o vestibular.
    const erro15 = validar(d, 15);
    if (erro15) return { tipo: 'invalido', motivo: erro15 };
    try {
      const v = migrarV15(d as unknown as Vida);
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  if (d.versao === 14) {
    // v14 → v15: pós, mestrado e doutorado com a área que carregam ("Doutorado em Nutrição").
    const erro14 = validar(d, 14);
    if (erro14) return { tipo: 'invalido', motivo: erro14 };
    try {
      const v = migrarV15(migrarV14(d as unknown as Vida));
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  if (d.versao === 13) {
    // v13 → v14: veículos com marca e modelo reais, a história dos partidos por onde passou.
    const erro13 = validar(d, 13);
    if (erro13) return { tipo: 'invalido', motivo: erro13 };
    try {
      const v = migrarV15(migrarV14(migrarV13(d as unknown as Vida)));
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  if (d.versao === 12) {
    // v12 → v13: negócio paralelo ou integral, jeitos de vender por tipo, sócio com parte, compromissos pendentes, espécies de bicho.
    const erro12 = validar(d, 12);
    if (erro12) return { tipo: 'invalido', motivo: erro12 };
    try {
      const v = migrarV15(migrarV14(migrarV13(migrarV12(d as unknown as Vida))));
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  if (d.versao === 11) {
    // v11 → v12: vida profissional (ritmo, clima, empresa com caixa, porte e equipe, atleta com contrato).
    const erro11 = validar(d, 11);
    if (erro11) return { tipo: 'invalido', motivo: erro11 };
    try {
      const v = migrarV15(migrarV14(migrarV13(migrarV12(migrarV11(d as unknown as Vida)))));
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  if (d.versao === 10) {
    // v10 → v11: caminhos de vida (carreira militar, campo, justiça, cuidado, MEI, ondas do trabalho).
    const erro10 = validar(d, 10);
    if (erro10) return { tipo: 'invalido', motivo: erro10 };
    try {
      const v = migrarV15(migrarV14(migrarV13(migrarV12(migrarV11(migrarV10(d as unknown as Vida))))));
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  if (d.versao === 9) {
    // v9 → v10: vida material (aplicações por produto, economia do país, bens com história, pets com cuidado).
    const erro9 = validar(d, 9);
    if (erro9) return { tipo: 'invalido', motivo: erro9 };
    try {
      const v = migrarV15(migrarV14(migrarV13(migrarV12(migrarV11(migrarV10(migrarV9(d as unknown as Vida)))))));
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  if (d.versao === 8) {
    // v8 → v9: estado pessoal com causas (abalos, histórico), processos seletivos em etapas, devolutivas.
    const erro8 = validar(d, 8);
    if (erro8) return { tipo: 'invalido', motivo: erro8 };
    try {
      const v = migrarV15(migrarV14(migrarV13(migrarV12(migrarV11(migrarV10(migrarV9(migrarV8(d as unknown as Vida))))))));
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  if (d.versao === 7) {
    // v7 → v8: caminhos de vida (frentes, marcas, oportunidades, concurso, esporte, arte, negócio).
    const erro7 = validar(d, 7);
    if (erro7) return { tipo: 'invalido', motivo: erro7 };
    try {
      const v = migrarV15(migrarV14(migrarV13(migrarV12(migrarV11(migrarV10(migrarV9(migrarV8(migrarV7(d as unknown as Vida)))))))));
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  if (d.versao === 6) {
    // v6 → v7: o modelo social ganhou confiança, história estruturada, árvore da família e luto.
    const erro6 = validarBase(d);
    if (erro6) return { tipo: 'invalido', motivo: erro6 };
    try {
      const v = migrarV15(migrarV14(migrarV13(migrarV12(migrarV11(migrarV10(migrarV9(migrarV8(migrarV7(migrarV6(d as unknown as Vida))))))))));
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
    }
  }
  if (typeof d.versao === 'number' && d.versao < 6 || d.personagem) {
    try {
      const v5 = migrarV5(d);
      if (!v5) return { tipo: 'invalido', motivo: 'Esta vida já tinha terminado.' };
      const v = migrarV15(migrarV14(migrarV13(migrarV12(migrarV11(migrarV10(migrarV9(migrarV8(migrarV7(migrarV6(v5))))))))));
      const erro = validar(v as unknown as Record<string, unknown>, 16); // (a cadeia antiga vai até a v16; a v20 é validada no fim)
      return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
    } catch (e) {
      return { tipo: 'invalido', motivo: `Não foi possível migrar o save antigo (${(e as Error).message}).` };
    }
  }
  return { tipo: 'invalido', motivo: 'Versão de save desconhecida.' };
}

/** Os tipos de vínculo social que um save pode ter (Relações 2.0 acrescentou o ex-amigo e o rival, opcionais na v20). */
const ESTAGIOS_VALIDOS = new Set(['conhecido', 'colega', 'amigo', 'amigo_proximo', 'afastado', 'ex_amigo', 'rival']);

function validarBase(d: Record<string, unknown>): string | null {
  const obrig = ['eu', 'corpo', 'mente', 'pessoas', 'vinculos', 'moradia', 'educacao', 'trabalho', 'financas', 'biografia'];
  for (const k of obrig) if (!d[k] || typeof d[k] !== 'object') return `Campo ausente: ${k}.`;
  if (typeof d.t !== 'number' || !Number.isFinite(d.t)) return 'Tempo inválido.';
  const eu = d.eu as Record<string, unknown>;
  if (typeof eu.nome !== 'string' || typeof eu.tNasc !== 'number') return 'Personagem inválido.';
  if (!Array.isArray(d.biografia)) return 'Linha da Vida inválida.';
  const vinculos = d.vinculos as Record<string, { pessoaId: string }>;
  const pessoas = d.pessoas as Record<string, unknown>;
  for (const vin of Object.values(vinculos)) if (!vin || !pessoas[vin.pessoaId]) return 'Vínculo aponta para pessoa inexistente.';
  return null;
}

const finito = (x: unknown) => typeof x === 'number' && Number.isFinite(x);
/**
 * Os números próprios de cada modalidade numa temporada (FIX final da generalização): opcionais — temporadas
 * antigas não os têm —, mas, quando vêm, têm de ser números de verdade (o vôlei, a prova, o cartel, os pontos do
 * ranking do tênis).
 */
function numerosDaModalidadeValidos(x: object): boolean {
  const t = x as Record<string, unknown>;
  const ok = (o: unknown, chaves: string[]) => !!o && typeof o === 'object' && chaves.every(k => finito((o as Record<string, unknown>)[k]));
  if (t.pontosRanking !== undefined && !finito(t.pontosRanking)) return false;
  if (t.volei !== undefined && !ok(t.volei, ['sets', 'pontos', 'bloqueios', 'aces', 'levantamentos', 'defesas'])) return false;
  if (t.prova !== undefined && (!ok(t.prova, ['marca', 'finais', 'podios', 'vitorias']) || typeof (t.prova as { nome?: unknown }).nome !== 'string' || !['s', 'm'].includes((t.prova as { unidade?: string }).unidade ?? ''))) return false;
  if (t.luta !== undefined && (!ok(t.luta, ['lutas', 'vitorias', 'derrotas', 'antesDoTempo', 'titulos', 'podios', 'sequencia']) || typeof (t.luta as { categoria?: unknown }).categoria !== 'string')) return false;
  return true;
}

/**
 * Validação do save v7. Relações corrompidas não entram: um save que passa
 * por aqui tem vínculos com números válidos, história em lista e uma árvore
 * da família que só aponta para quem existe.
 */
function validar(d: Record<string, unknown>, versao = VERSAO_SAVE): string | null {
  const base = validarBase(d);
  if (base) return base;
  if (versao >= 8) {
    const c = d.caminhos as Vida['caminhos'] | undefined;
    if (!c || typeof c !== 'object' || !c.frentes || typeof c.frentes !== 'object' || !Array.isArray(c.marcas) || !Array.isArray(c.oportunidades) || !c.concurso || !finito(c.concurso.meses) || !c.ultimas) return 'Caminhos inválidos.';
    for (const f of Object.values(c.frentes)) if (!f || !finito(f.habilidade) || !finito(f.interesse) || !finito(f.meses)) return 'Frente com valores inválidos.';
    if (!Array.isArray(d.rotinas)) return 'Rotinas inválidas.';
  }
  if (versao >= 9) {
    const m = d.mente as Vida['mente'];
    if (!Array.isArray(m.abalos) || !Array.isArray(m.historico)) return 'Estado pessoal inválido.';
    if (m.abalos.some(a => !a || !finito(a.t) || !finito(a.humor) || !finito(a.cabeca) || typeof a.texto !== 'string')) return 'Abalo inválido.';
    const c = d.caminhos as Vida['caminhos'];
    if (!c.entrevistas || !Array.isArray(c.entrevistas.recentes) || !finito(c.entrevistas.feitas) || !Array.isArray(c.devolutivas)) return 'Processos seletivos inválidos.';
    if (c.processo && (!Array.isArray(c.processo.etapas) || !finito(c.processo.atual))) return 'Processo seletivo em andamento inválido.';
  }
  if (versao >= 10) {
    const f = d.financas as Vida['financas'];
    if (!Array.isArray(f.investimentos) || !Array.isArray(f.dividas) || !Array.isArray(f.bens) || !Array.isArray(f.historico) || !finito(f.conta)) return 'Finanças inválidas.';
    if (f.investimentos.some(a => !a || !finito(a.valor) || !finito(a.aportado) || typeof a.produto !== 'string' || !Array.isArray(a.historico))) return 'Aplicação inválida.';
    if (f.dividas.some(x => !x || !finito(x.saldo) || !finito(x.parcela) || !finito(x.jurosMes))) return 'Dívida inválida.';
    if (f.bens.some(b => !b || !finito(b.valor) || (b.tipo !== 'veiculo' && b.tipo !== 'imovel'))) return 'Bem inválido.';
    const e = d.economia as Vida['economia'];
    if (!e || typeof e !== 'object' || !finito(e.semente) || !finito(e.juroReal) || !finito(e.imoveis) || !finito(e.bolsa) || !finito(e.precos) || typeof e.fase !== 'string' || !Array.isArray(e.historico)) return 'Economia inválida.';
  }
  if (versao >= 11) {
    const j = d.justica as Vida['justica'];
    if (j !== undefined && (typeof j !== 'object' || !Array.isArray(j.antecedentes) || (j.prisao && (!finito(j.prisao.tInicio) || !finito(j.prisao.tFim))))) return 'Justiça inválida.';
    const c = d.caminhos as Vida['caminhos'];
    if (c.militar && (typeof c.militar.forca !== 'string' || !finito(c.militar.tIngresso) || !Array.isArray(c.militar.cursos))) return 'Carreira militar inválida.';
    if (c.envolvimento && (!finito(c.envolvimento.exposicao) || !finito(c.envolvimento.nivel))) return 'Envolvimento inválido.';
    const t = d.trabalho as Vida['trabalho'];
    if (t.pausa && (!finito(t.pausa.tInicio) || typeof t.pausa.motivo !== 'string')) return 'Pausa inválida.';
    // A intenção profissional declarada (opcional; saves antigos não têm).
    if (t.intencao !== undefined && (!t.intencao || (t.intencao.quer !== 'procurar' && t.intencao.quer !== 'nao_procurar') || !finito(t.intencao.t))) return 'Intenção profissional inválida.';
  }
  if (versao >= 12) {
    const e = (d.trabalho as Vida['trabalho']).atual;
    if (e && ((e.clima !== undefined && !finito(e.clima)) || (e.estrutura !== undefined && !finito(e.estrutura)) || (e.ritmo !== undefined && e.ritmo !== 'leve' && e.ritmo !== 'puxado'))) return 'Emprego inválido.';
    const n = (d.caminhos as Vida['caminhos']).negocio;
    if (n && (!finito(n.caixa) || !finito(n.porte) || !finito(n.unidades) || !finito(n.reputacao) || !Array.isArray(n.equipe))) return 'Negócio inválido.';
    if (n?.equipe?.some(f => !f || typeof f.pessoaId !== 'string' || !finito(f.salario) || !(d.pessoas as Record<string, unknown>)[f.pessoaId])) return 'Equipe do negócio aponta para pessoa inexistente.';
    const es = (d.caminhos as Vida['caminhos']).esporte;
    if (es && es.contratoAte !== undefined && !finito(es.contratoAte)) return 'Carreira esportiva inválida.';
    const pol = (d.caminhos as Vida['caminhos']).politica;
    if (pol && (typeof pol.fase !== 'string' || !finito(pol.reputacao) || !finito(pol.apoio) || !finito(pol.desgaste) || !Array.isArray(pol.historico) || (pol.mandato && (!finito(pol.mandato.tFim) || !finito(pol.mandato.aprovacao))))) return 'Vida política inválida.';
  }
  if (versao >= 13) {
    const n = (d.caminhos as Vida['caminhos']).negocio;
    if (n && n.dedicacao !== undefined && n.dedicacao !== 'integral' && n.dedicacao !== 'paralela') return 'Dedicação do negócio inválida.';
    if (n?.melhorias !== undefined && !Array.isArray(n.melhorias)) return 'Negócio inválido.';
    const pend = (d.caminhos as Vida['caminhos']).pendente;
    if (pend && !pendenteValido(pend)) return 'Escolha pendente inválida.';
    const pol = (d.caminhos as Vida['caminhos']).politica;
    if (pol?.prioridade !== undefined && !PRIORIDADES_VALIDAS.includes(pol.prioridade)) return 'Bandeira política inválida.';
  }
  if (versao >= 16) {
    const pr = d.predisposicoes as Vida['predisposicoes'] | undefined;
    if (!pr || !finito(pr.cognitiva) || !finito(pr.fisica) || !finito(pr.artistica)) return 'Predisposições inválidas.';
    if (!finito((d.corpo as Vida['corpo']).aparenciaBase)) return 'Aparência inválida.';
    const e = d.educacao as Vida['educacao'];
    if (e.preparo !== undefined && !finito(e.preparo.meses)) return 'Preparação inválida.';
    if (e.objetivo !== undefined && (typeof e.objetivo.cursoId !== 'string' || !finito(e.objetivo.t))) return 'Objetivo de estudo inválido.';
    for (const vin of Object.values(d.vinculos as Record<string, Vinculo>)) if (vin.chamado && (typeof vin.chamado.tipo !== 'string' || !finito(vin.chamado.t) || typeof vin.chamado.texto !== 'string')) return 'Chamado inválido.';
  }
  if (versao >= 17) {
    const n = d.notoriedade as Vida['notoriedade'];
    if (n !== undefined && (!finito(n.valor) || !finito(n.pico))) return 'Notoriedade inválida.';
    const m = (d.mente as Vida['mente']).sobrecarga;
    if (m !== undefined && !finito(m.anos)) return 'Sobrecarga inválida.';
    const es = (d.caminhos as Vida['caminhos'] | undefined)?.esporte;
    if (es?.temporadas !== undefined && (!Array.isArray(es.temporadas) || es.temporadas.some(t => !finito(t.nota) || !finito(t.partidas) || !numerosDaModalidadeValidos(t)))) return 'Temporadas inválidas.';
    for (const c of (d.corpo as Vida['corpo']).condicoes) if (c.lesao && (!finito(c.lesao.tFim) || ![1, 2, 3].includes(c.lesao.gravidade))) return 'Lesão inválida.';
  }
  if (versao >= 18) {
    const o = d.origem as Vida['origem'];
    if (!o || typeof o !== 'object' || (o.reserva !== undefined && !finito(o.reserva)) || (o.apoios !== undefined && (!Array.isArray(o.apoios) || o.apoios.some(a => !a || !finito(a.valor) || !finito(a.t))))) return 'Origem inválida.';
    const viv = (d.educacao as Vida['educacao']).vivencias;
    if (viv !== undefined && (!Array.isArray(viv) || viv.some(x => !x || typeof x.tipo !== 'string' || !finito(x.t) || !finito(x.anos)))) return 'Vivências da formação inválidas.';
    const est = (d.eu as Vida['eu']).estilo;
    if (est !== undefined && (typeof est !== 'object' || !Array.isArray(est.itens) || est.itens.some(x => !x || typeof x.itemId !== 'string' || !finito(x.preco)))) return 'Estilo inválido.';
    // FIX pós-REWORK 3 (campos opcionais na mesma v18: saves antigos não os têm, e continuam válidos).
    const t = d.trabalho as Vida['trabalho'];
    if (t.paralela !== undefined && (typeof t.paralela !== 'object' || typeof t.paralela.ocupacaoId !== 'string' || !finito(t.paralela.salario))) return 'Trajetória paralela inválida.';
    if (t.pausadas !== undefined && (!Array.isArray(t.pausadas) || t.pausadas.some(x => !x || !x.emprego || typeof x.emprego.ocupacaoId !== 'string' || !finito(x.t)))) return 'Trajetória pausada inválida.';
    const cam = d.caminhos as Vida['caminhos'];
    if (cam.objetivos !== undefined && (!Array.isArray(cam.objetivos) || cam.objetivos.some(x => !x || typeof x.id !== 'string' || !finito(x.tentativas)))) return 'Objetivos inválidos.';
    if (cam.curriculo !== undefined && (!Array.isArray(cam.curriculo) || cam.curriculo.some(x => !x || typeof x.titulo !== 'string' || !finito(x.t)))) return 'Currículo inválido.';
    // FIX 3.1: a especialidade médica (na residência concluída e na matrícula) e a faixa salarial do emprego.
    if ((d.educacao as Vida['educacao']).concluidos.some(x => x.especialidade !== undefined && !ehEspecialidadeMedica(x.especialidade))) return 'Especialidade médica inválida.';
    { const mat = (d.educacao as Vida['educacao']).matricula; if (mat?.especialidade !== undefined && !ehEspecialidadeMedica(mat.especialidade)) return 'Especialidade da residência inválida.'; }
    if ([t.atual, t.paralela].some(e => e?.faixa !== undefined && (!finito(e.faixa) || e.faixa <= 0))) return 'Faixa salarial inválida.';
    { const av = cam.audiovisual; if (av !== undefined && (typeof av !== 'object' || !Array.isArray(av.contratos) || av.contratos.some(x => !x || typeof x.id !== 'string' || typeof x.status !== 'string' || !finito(x.bruto) || !finito(x.comissao) || !finito(x.despesas)) || (av.agente !== undefined && (typeof av.agente.nome !== 'string' || !finito(av.agente.comissao))))) return 'Audiovisual inválido.'; }
    if (cam.academia !== undefined && (typeof cam.academia !== 'object' || !Array.isArray(cam.academia.orientandos) || !finito(cam.academia.publicacoes))) return 'Vida acadêmica inválida.';
    // Pacote pós-playtest (campos opcionais na mesma v18): proposta de clube, seleção, palmarés, situações de carreira,
    // origem do nome, contexto e fases das relações, a história interna das atividades.
    const esp = cam.esporte;
    if (esp?.proposta !== undefined && (typeof esp.proposta !== 'object' || typeof esp.proposta.clube !== 'string' || typeof esp.proposta.municipioId !== 'string' || ![1, 2, 3, 4].includes(esp.proposta.nivel) || !finito(esp.proposta.salario) || !finito(esp.proposta.salarioTitular) || !finito(esp.proposta.meses) || !finito(esp.proposta.validaAte))) return 'Proposta de clube inválida.';
    if (esp?.clausulaTitular !== undefined && !finito(esp.clausulaTitular)) return 'Contrato inválido.';
    if (esp?.selecao !== undefined && (typeof esp.selecao !== 'object' || !finito(esp.selecao.convocacoes) || !finito(esp.selecao.jogos) || !finito(esp.selecao.gols) || !Array.isArray(esp.selecao.torneios))) return 'Seleção inválida.';
    if (cam.palmares !== undefined && (!Array.isArray(cam.palmares) || cam.palmares.some(x => !x || typeof x.tipo !== 'string' || !finito(x.ano) || !finito(x.t) || typeof x.texto !== 'string'))) return 'Palmarés inválido.';
    // Generalização de carreiras e legado (campos opcionais na mesma v18): empréstimo, carreiras esportivas arquivadas,
    // anos de palco, postos dentro de um emprego, guarnições, safras, obra acadêmica, marcos de mandato, prêmios de obras.
    if (esp?.emprestimo !== undefined && (typeof esp.emprestimo !== 'object' || typeof esp.emprestimo.clube !== 'string' || typeof esp.emprestimo.municipioId !== 'string' || ![1, 2, 3, 4].includes(esp.emprestimo.nivel) || !finito(esp.emprestimo.ate) || !finito(esp.emprestimo.desde))) return 'Empréstimo inválido.';
    if (esp?.origem !== undefined && esp.origem !== 'base' && esp.origem !== 'amador') return 'Origem da carreira esportiva inválida.';
    if (cam.carreirasEsportivas !== undefined && (!Array.isArray(cam.carreirasEsportivas) || cam.carreirasEsportivas.some(x => !x || typeof x.modalidade !== 'string' || typeof x.fase !== 'string' || typeof x.clube !== 'string' || (x.temporadas !== undefined && (!Array.isArray(x.temporadas) || x.temporadas.some(t => !t || !numerosDaModalidadeValidos(t))))))) return 'Carreira esportiva arquivada inválida.';
    if (cam.palcos !== undefined && (!Array.isArray(cam.palcos) || cam.palcos.some(x => !x || !finito(x.ano) || !finito(x.apresentacoes) || !finito(x.bruto)))) return 'Histórico de palco inválido.';
    if ([t.atual, t.paralela, ...t.historico].some(e => e?.postos !== undefined && (!Array.isArray(e.postos) || e.postos.some(x => !x || typeof x.ocupacaoId !== 'string' || !finito(x.t))))) return 'Postos de trabalho inválidos.';
    if (cam.militar?.guarnicoes !== undefined && (!Array.isArray(cam.militar.guarnicoes) || cam.militar.guarnicoes.some(x => !x || typeof x.municipioId !== 'string' || !finito(x.t)))) return 'Guarnições inválidas.';
    if (cam.rural?.safras !== undefined && (!Array.isArray(cam.rural.safras) || cam.rural.safras.some(x => !x || !finito(x.ano) || !['boa', 'normal', 'ruim'].includes(x.resultado)))) return 'Safras inválidas.';
    if (cam.academia?.producao !== undefined && (!Array.isArray(cam.academia.producao) || cam.academia.producao.some(x => !x || typeof x.tipo !== 'string' || typeof x.titulo !== 'string' || !finito(x.t)))) return 'Obra acadêmica inválida.';
    if (cam.politica?.mandato?.marcos !== undefined && (!Array.isArray(cam.politica.mandato.marcos) || cam.politica.mandato.marcos.some(x => typeof x !== 'string'))) return 'Marcos do mandato inválidos.';
    if ([...(cam.curriculo ?? []), ...(cam.obras ?? [])].some(x => x.premio !== undefined && (typeof x.premio !== 'object' || typeof x.premio.nome !== 'string' || typeof x.premio.venceu !== 'boolean'))) return 'Prêmio de obra inválido.';
    if (cam.situacao !== undefined && (typeof cam.situacao !== 'object' || typeof cam.situacao.id !== 'string' || !finito(cam.situacao.t) || !cam.situacao.dados || typeof cam.situacao.dados !== 'object')) return 'Situação de carreira inválida.';
    if (cam.situacoes !== undefined && (!Array.isArray(cam.situacoes) || cam.situacoes.some(x => !x || typeof x.id !== 'string' || !finito(x.t) || !['otimo', 'bom', 'ruim', 'pessimo'].includes(x.desfecho) || typeof x.texto !== 'string'))) return 'Momentos da carreira inválidos.';
    { const n = d.notoriedade as Vida['notoriedade']; if (n?.origens !== undefined && (typeof n.origens !== 'object' || Object.values(n.origens).some(x => !finito(x)))) return 'Origem do nome inválida.'; }
    for (const vin of Object.values(d.vinculos as Record<string, Vinculo>)) {
      if (vin.contexto !== undefined && (typeof vin.contexto !== 'object' || typeof vin.contexto.via !== 'string' || !finito(vin.contexto.abertura) || (vin.contexto.quimica !== undefined && !finito(vin.contexto.quimica)))) return 'Contexto de relação inválido.';
      if (vin.fases !== undefined && (!Array.isArray(vin.fases) || vin.fases.some(f => !f || typeof f.fase !== 'string' || !finito(f.t)))) return 'Trajetória de relação inválida.';
    }
    if ((viv ?? []).some(x => (x.etapa !== undefined && typeof x.etapa !== 'string') || (x.marcos !== undefined && (!Array.isArray(x.marcos) || x.marcos.some(m => !m || !finito(m.t) || typeof m.texto !== 'string'))))) return 'História de atividade inválida.';
  }
  if (versao >= 19) {
    const lin = d.linhagem as Vida['linhagem'];
    if (lin !== undefined && (typeof lin !== 'object' || !Array.isArray(lin.geracoes) || lin.geracoes.some(g => !g || typeof g.pessoaId !== 'string' || typeof g.nome !== 'string' || !finito(g.tNasc) || !finito(g.tMorte) || !Array.isArray(g.biografia) || !g.heranca || !Array.isArray(g.heranca.partes)))) return 'Linhagem inválida.';
    for (const p of Object.values(d.pessoas as Record<string, Pessoa>)) {
      const pos = p.posses;
      if (pos !== undefined && (typeof pos !== 'object' || !finito(pos.dinheiro) || !Array.isArray(pos.bens) || pos.bens.some(b => !b || !finito(b.valor)) || !Array.isArray(pos.historia))) return 'Patrimônio de pessoa inválido.';
      // Condições de saúde de quem não é o protagonista (opcional: ausente = ainda não acompanhada).
      if (p.condicoes !== undefined && (!Array.isArray(p.condicoes) || p.condicoes.some(c => !c || typeof c.id !== 'string' || !finito(c.tInicio) || ![1, 2, 3].includes(c.gravidade)
        || typeof c.diagnosticada !== 'boolean' || typeof c.tratando !== 'boolean' || (c.tDiagnostico !== undefined && !finito(c.tDiagnostico))))) return 'Condição de saúde de pessoa inválida.';
    }
    const o = d.origem as Vida['origem'];
    if (o.reservaDe !== undefined && !(d.pessoas as Record<string, Pessoa>)[o.reservaDe]) return 'Reserva da família aponta para pessoa inexistente.';
    if (o.responsavelId !== undefined && !(d.pessoas as Record<string, Pessoa>)[o.responsavelId]) return 'Guarda aponta para pessoa inexistente.';
    if ((d.financas as Vida['financas']).investimentos.some(a => a.tutelaAte !== undefined && !finito(a.tutelaAte))) return 'Aplicação sob tutela inválida.';
    if ((d.financas as Vida['financas']).dividas.some(x => x.principal !== undefined && (!finito(x.principal) || x.principal < 0))) return 'Dívida inválida.';
    const mo = d.morte as Vida['morte'];
    if (mo?.decisoes !== undefined && (typeof mo.decisoes !== 'object' || (mo.decisoes.disponivel !== undefined && (!Array.isArray(mo.decisoes.disponivel) || mo.decisoes.disponivel.some(x => !x || typeof x.pessoaId !== 'string' || !finito(x.fracao)))) || (mo.decisoes.doacao !== undefined && !finito(mo.decisoes.doacao.fracao)))) return 'Decisões de herança inválidas.';
    // Carreira de técnico 2.0: as passagens e as temporadas (J = V + E + D é invariante do motor; aqui, só a forma).
    const tec = (d.caminhos as Vida['caminhos']).tecnico;
    if (tec !== undefined && (typeof tec !== 'object' || !finito(tec.tInicio) || !finito(tec.reputacao) || !Array.isArray(tec.passagens)
      || tec.passagens.some(p => !p || typeof p.clube !== 'string' || !finito(p.desde) || !finito(p.contratoAte) || !finito(p.pressao) || !finito(p.vestiario) || ![1, 2, 3, 4].includes(p.nivel) || !Array.isArray(p.temporadas)
        || p.temporadas.some(t => !t || !finito(t.ano) || !finito(t.jogos) || !finito(t.v) || !finito(t.e) || !finito(t.d)))
      || (tec.proposta !== undefined && (typeof tec.proposta.id !== 'string' || typeof tec.proposta.clube !== 'string' || !finito(tec.proposta.salario))))) return 'Carreira de técnico inválida.';
    // Contratação no meio da temporada (campos opcionais): a tabela do dia e de onde se pegou o time.
    if (tec !== undefined && ((tec.proposta?.meioDeTemporada !== undefined && !tabelaEmCursoValida(tec.proposta.meioDeTemporada))
      || tec.passagens.some(p => (p.retomada !== undefined && !tabelaEmCursoValida(p.retomada))
        || (p.meioDeTemporada !== undefined && (typeof p.meioDeTemporada !== 'object' || !finito(p.meioDeTemporada.rodada) || !finito(p.meioDeTemporada.rodadas) || !finito(p.meioDeTemporada.posicao)))
        || p.temporadas.some(t => t.desdeRodada !== undefined && !finito(t.desdeRodada))))) return 'Contratação de técnico no meio da temporada inválida.';
  }
  if (versao >= 20) {
    const eu = d.eu as Vida['eu'];
    if (!Array.isArray(eu.nacionalidades) || !eu.nacionalidades.length || eu.nacionalidades.some(n => typeof n !== 'string' || !existePais(n))) return 'Nacionalidade inválida.';
    // Uma cidade de outro país só existe se o pacote do mundo daquela região chegou (a interface carrega o mundo antes de ler).
    const lugares = [eu.municipioNatal, (d.moradia as Vida['moradia']).municipioId];
    if (lugares.some(id => typeof id !== 'string' || !existeMunicipio(id))) return 'A vida mora ou nasceu num lugar que este aparelho ainda não conhece (o pacote do mundo não foi carregado).';
    const mu = d.mundo as Vida['mundo'];
    if (mu !== undefined && (typeof mu !== 'object' || !Array.isArray(mu.migracoes) || !finito(mu.adaptacao) || !Array.isArray(mu.idiomas)
      || mu.migracoes.some(m => !m || !finito(m.t) || typeof m.de !== 'string' || typeof m.para !== 'string' || typeof m.motivo !== 'string' || typeof m.via !== 'string')
      || (mu.naturalizacao !== undefined && (typeof mu.naturalizacao.pais !== 'string' || !finito(mu.naturalizacao.t))))) return 'Vida no mundo inválida.';
    for (const p of Object.values(d.pessoas as Record<string, Pessoa>)) {
      if (p.nacionalidades !== undefined && (!Array.isArray(p.nacionalidades) || p.nacionalidades.some(n => typeof n !== 'string' || !existePais(n)))) return 'Nacionalidade de pessoa inválida.';
    }
  }
  for (const vin of Object.values(d.vinculos as Record<string, Vinculo>)) if (vin.parentesco !== undefined && !PARENTESCOS_VALIDOS.has(vin.parentesco)) return 'Parentesco inválido.';
  // As coisas da vida (opcional na v20): se vierem, cada uma com o seu número.
  const coisas = (d.financas as Financas | undefined)?.coisas;
  if (coisas !== undefined && (!Array.isArray(coisas) || coisas.some(c => !c || typeof c.id !== 'string' || typeof c.coisaId !== 'string' || !finito(c.t) || !finito(c.preco) || !finito(c.estado)))) return 'Coisas inválidas.';
  // REWORK 4 (campos opcionais da v20): se vierem, vêm inteiros. Saves sem eles abrem como antes.
  { const r4 = validarVidaVivida(d); if (r4) return r4; }
  { const rh = validarPlaytestHumano(d); if (rh) return rh; }
  { const r5 = validarRework5(d); if (r5) return r5; }
  { const r75 = validarRework75(d); if (r75) return r75; }
  if (!Array.isArray(d.luto)) return 'Luto inválido.';
  const pessoas = d.pessoas as Record<string, Pessoa>;
  for (const vin of Object.values(d.vinculos as Record<string, Vinculo>)) {
    if (!finito(vin.proximidade) || !finito(vin.tensao) || !finito(vin.confianca)) return 'Vínculo com valores inválidos.';
    if (!Array.isArray(vin.historia) || !Array.isArray(vin.convivio)) return 'Vínculo sem história.';
    if (vin.romance && (!finito(vin.romance.envolvimento) || typeof vin.romance.estagio !== 'string')) return 'Relacionamento inválido.';
    // Relações 2.0 (campos opcionais da v20): se vierem, vêm inteiros.
    if (vin.estagio !== undefined && !ESTAGIOS_VALIDOS.has(vin.estagio)) return 'Estágio de relação inválido.';
    if (vin.conflito !== undefined && (!finito(vin.conflito.t) || typeof vin.conflito.assunto !== 'string' || ![1, 2, 3].includes(vin.conflito.gravidade))) return 'Conflito inválido.';
    if (vin.ruptura !== undefined && (!finito(vin.ruptura.t) || typeof vin.ruptura.porque !== 'string')) return 'Ruptura inválida.';
    if ((vin.reconciliacao !== undefined && !finito(vin.reconciliacao)) || (vin.proxAno !== undefined && !finito(vin.proxAno))) return 'Vínculo com valores inválidos.';
  }
  for (const p of Object.values(pessoas)) {
    if (p.genitores && p.genitores.some(g => g !== 'eu' && !pessoas[g])) return 'Árvore da família aponta para pessoa inexistente.';
  }
  { const r70 = validarFamilia70(d as unknown as Vida); if (r70) return r70; }
  return null;
}

/** VIDA 70: gêmeos, origem e o álbum. Ausentes, tudo certo; presentes, inteiros. Quem não está mais na vida é tolerado. */
function validarFamilia70(d: Vida): string | null {
  const g = d.gemeos70, o = d.origem70, obj = (x: unknown) => !!x && typeof x === 'object' && !Array.isArray(x);
  if (g !== undefined) {
    if (!obj(g) || !Array.isArray(g.pares)) return 'Gêmeos inválidos.';
    for (const p of g.pares) if (!p || typeof p.a !== 'string' || typeof p.b !== 'string' || !finito(p.va) || !finito(p.vb) || !finito(p.laco) || !obj(p.feitos)) return 'Gêmeos inválidos.';
    if (g.eu !== undefined && (!obj(g.eu) || !finito(g.eu.laco) || !finito(g.eu.proprio) || !obj(g.eu.feitos))) return 'Gêmeos inválidos.';
  }
  if (o !== undefined) {
    if (!obj(o) || !finito(o.etapa) || !Array.isArray(o.pistas) || !Array.isArray(o.achados) || !Array.isArray(o.livro) || !obj(o.feitos)) return 'Busca pela origem inválida.';
    if (o.achados.some(a => !a || typeof a.id !== 'string' || typeof a.modo !== 'string')) return 'Busca pela origem inválida.';
  }
  for (const x of [d.eu, ...Object.values(d.pessoas)]) {
    if (x.gemeoDe !== undefined && typeof x.gemeoDe !== 'string') return 'Gêmeos inválidos.';
    if (x.biologicos !== undefined && (!Array.isArray(x.biologicos) || x.biologicos.some(b => typeof b !== 'string'))) return 'Busca pela origem inválida.';
  }
  for (const x of d.linhagem?.geracoes ?? []) if (x.familia !== undefined && (!Array.isArray(x.familia) || x.familia.some(f => !f || typeof f.id !== 'string' || typeof f.nome !== 'string' || !finito(f.tNasc) || !finito(f.nivel)))) return 'Álbum da família inválido.';
  return null;
}

/* ================================================================== v11 → v12 */

/**
 * Migra um save v11 (caminhos de vida) para v12 (vida profissional), sem
 * inventar passado:
 *  - negócio aberto ganha caixa vazio (o que sobrou até aqui já foi para a
 *    sua conta, como era a regra), porte pequeno, uma unidade, nenhuma
 *    equipe registrada (o motor antigo não tinha funcionários) e reputação
 *    igual ao movimento de hoje (é o que se sabia dele);
 *  - quem é atleta profissional ganha o espaço no time pelo que joga hoje e
 *    um contrato que vence no próximo biênio contado desde a estreia;
 *  - ritmo, clima, estrutura e preço começam ausentes (= o de sempre).
 */
const textos = (x: unknown) => Array.isArray(x) && x.every(t => typeof t === 'string');

/** Uma escolha de trajetória em aberto, inteira: o que chega (com ids que existem), por que conflita, e cada plano com o que acontece. */
function pendenteValido(p: unknown): boolean {
  if (!p || typeof p !== 'object') return false;
  const x = p as Vida['caminhos']['pendente'] & Record<string, unknown>;
  const n = x!.novo as Record<string, unknown> | undefined;
  if (!n || typeof n !== 'object' || typeof x!.oferta !== 'string' || !textos(x!.conflitos) || !Array.isArray(x!.planos) || !x!.planos.length) return false;
  if (x!.planos.some(q => !q || typeof q.texto !== 'string' || !textos(q.larga) || !textos(q.consequencias))) return false;
  switch (n.tipo) {
    case 'base': return typeof n.dominio === 'string' && typeof n.clube === 'string' && typeof n.municipioId === 'string' && existeMunicipio(n.municipioId);
    case 'contrato_esporte': return finito(n.nivel);
    case 'emprego': return typeof n.ocupacaoId === 'string' && !!ocupacaoOuNula(n.ocupacaoId) && typeof n.via === 'string';
    case 'negocio': return typeof n.negocioId === 'string' && !!tipoNegocio(n.negocioId);
    case 'dedicar_negocio': case 'servico_militar': return true;
    case 'curso': return typeof n.cursoId === 'string' && !!cursoOuNulo(n.cursoId) && typeof n.municipioId === 'string' && existeMunicipio(n.municipioId) && (n.modalidade === 'presencial' || n.modalidade === 'ead') && typeof n.instituicao === 'string';
    default: return false;
  }
}

/** A liga no dia da contratação no meio da temporada: 20 pontuações e 20 forças, rodada dentro da tabela. */
function tabelaEmCursoValida(x: unknown): boolean {
  if (!x || typeof x !== 'object') return false;
  const t = x as TabelaEmCurso;
  const vinte = (a: unknown) => Array.isArray(a) && a.length === 20 && a.every(finito);
  return finito(t.rodada) && finito(t.rodadas) && t.rodada >= 0 && t.rodada < t.rodadas && finito(t.posicao) && finito(t.esperada) && vinte(t.pontos) && vinte(t.forcas);
}

const PARENTESCOS_VALIDOS = new Set<string>(['mae', 'pai', 'madrasta', 'padrasto', 'irmao', 'meio_irmao', 'avo', 'tio', 'primo', 'filho', 'enteado', 'neto', 'bisneto', 'genro', 'sogro', 'sobrinho', 'cunhado', 'pet']);

const PRIORIDADES_VALIDAS = ['saude', 'educacao', 'mobilidade', 'emprego', 'seguranca', 'ambiente', 'contas', 'cultura'];

/**
 * v12 → v13. O negócio ganha dedicação (é o trabalho de todo dia quando o
 * emprego é o de dono; senão, fica nas horas vagas — antes, fecharia sozinho
 * no ano seguinte), melhorias, jeito de vender válido para o tipo e a parte do
 * sócio (metade, como era). Quem trabalha no negócio passa a conviver no lugar
 * do negócio. Bandeira política sem valor válido volta a "nenhuma". Nada
 * da Linha da Vida muda.
 */
export function migrarV12(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 13;
  const n = x.caminhos.negocio;
  if (n) {
    n.melhorias ??= [];
    if (n.estado !== 'fechado') {
      const dono = x.trabalho.atual?.ocupacaoId === n.ocupacaoId;
      n.dedicacao ??= dono && !n.passivo ? 'integral' : 'paralela';
      const t = tipoNegocio(n.tipo);
      if (t && (!n.estrategia || !t.estrategias.includes(n.estrategia))) n.estrategia = n.estrategia === 'online' && t.presenca === 'online' ? 'marca' : estrategiaPadrao(t);
      const chave = `negocio:${n.nome}:${n.tInicio}`;
      for (const f of n.equipe ?? []) { const vin = x.vinculos[f.pessoaId]; if (vin) vin.ambiente = chave; }
      if (n.socioId && x.vinculos[n.socioId]?.convivio.includes('trabalho')) x.vinculos[n.socioId].ambiente = chave;
    }
    if (n.socioId) n.parteSocio ??= 0.5;
  }
  const pol = x.caminhos.politica;
  if (pol && pol.prioridade !== undefined && !PRIORIDADES_VALIDAS.includes(pol.prioridade)) delete pol.prioridade;
  // Um momento aberto de um catálogo que mudou (opção que não existe mais) fica resolvível: sem ele, o ano segue.
  if (x.momento?.situacaoId === 'neg_estrategia' && n && tipoNegocio(n.tipo)?.presenca === 'online') x.momento = null;
  return x;
}

/**
 * v13 → v14 (FIX #4). Cada veículo ganha a marca e o modelo reais do
 * catálogo (escolhidos pela própria identidade do veículo: sempre o mesmo);
 * valor, estado e história não mudam. Quem é filiado ganha a história de
 * partidos começando pelo atual. O resto do FIX #4 (retirada do negócio,
 * deslocamento, fatores da eleição, segredos) é derivado ou opcional: saves
 * antigos seguem válidos sem nada a preencher. A Linha da Vida não muda.
 */
export function migrarV13(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 14;
  atribuirVersoesAosVeiculos(x);
  const pol = x.caminhos.politica;
  if (pol?.partido && !pol.partidos) pol.partidos = [{ sigla: pol.partido, tInicio: pol.tFiliacao ?? pol.tInicio }];
  // Morando de favor com um irmão: a casa é dele (sem isso, a "mudança" para a casa dele se repetia todo ano).
  if (x.moradia.tipo === 'parente' && !x.moradia.anfitriaoId) {
    const irmao = Object.values(x.vinculos).find(w => (w.parentesco === 'irmao' || w.parentesco === 'meio_irmao') && w.convivio.includes('casa') && x.pessoas[w.pessoaId]?.vivo);
    if (irmao) x.moradia.anfitriaoId = irmao.pessoaId;
  }
  // Filhos adotados chegavam sem pais registrados: a rede não os via (quem os perde, de quem são netos).
  for (const k of Object.keys(x.fatos)) {
    if (!k.startsWith('adotado_')) continue;
    const f = x.pessoas[k.slice('adotado_'.length)];
    if (!f || f.genitores?.length) continue;
    const quando = x.fatos[k];
    const par = Object.values(x.vinculos).find(w => w.romance && (w.romance.estagio === 'casamento' || w.romance.estagio === 'morando_junto' || (w.romance.estagio === 'ex' && w.romance.tEstagio >= quando && w.historia.some(h => h.tipo === 'casa' || h.tipo === 'casamento'))) && (w.romance.tInicio ?? w.tInicio) <= quando);
    f.genitores = ['eu', ...(par && x.pessoas[par.pessoaId] ? [par.pessoaId] : [])];
  }
  return x;
}

/**
 * v14 → v15 (REWORK Caminhos, Agência e UX): a pós-graduação que o catálogo
 * oferece a qualquer formado (especialização, mestrado, doutorado) passa a
 * carregar a área em que se apoia — "Doutorado em Nutrição". Nos saves
 * antigos, a área é deduzida da formação anterior, em ordem cronológica (o
 * doutorado herda o mestrado; o mestrado, a graduação), e o nome ganha a
 * área. O curso em andamento também. Idempotente; a Linha da Vida não muda.
 * O resto do rework (foco de estudo, devolutivas com nível, indicação de
 * militar) é opcional: saves antigos seguem válidos sem nada a preencher.
 */
export function migrarV14(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 15;
  const e = x.educacao;
  const ordem = [...e.concluidos].sort((a, b) => a.tFim - b.tFim);
  for (const c of ordem) {
    const cc = cursoOuNulo(c.cursoId);
    if (!cc || cc.area !== 'qualquer' || c.area !== 'qualquer' || c.cursoId === 'mba') continue;
    const antes = ordem.filter(o => o.tFim <= c.tFim && o !== c);
    const base = (niveis: string[]) => [...antes].reverse().find(o => niveis.includes(o.nivel) && o.area !== 'qualquer')?.area;
    const area = (c.nivel === 'doutorado' ? base(['mestrado']) : undefined) ?? base(['superior']);
    if (!area) continue;
    c.area = area;
    c.nome = nomeDaFormacao(cc, area);
  }
  if (e.matricula && !e.matricula.area) {
    const cc = cursoOuNulo(e.matricula.cursoId);
    if (cc) { const a = areaDaPos(x, cc); if (a && a !== cc.area) e.matricula.area = a; }
  }
  return x;
}

/**
 * v15 → v16 (REWORK 2 — pessoa, corpo, mente e relações). Tudo derivado,
 * sem acaso: as predisposições vêm da semente (o id da vida), a aparência
 * de nascença é a aparência de hoje (a melhor estimativa que o save tem), e
 * quem estava no cursinho ganha um ano de preparação (o que o cursinho do ano
 * já dava na prova). Condições antigas continuam diagnosticadas; chamados e
 * objetivo começam vazios. Idempotente; a Linha da Vida não muda.
 */
export function migrarV15(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 16;
  if (!x.predisposicoes || !finito(x.predisposicoes.cognitiva) || !finito(x.predisposicoes.fisica) || !finito(x.predisposicoes.artistica)) x.predisposicoes = derivarPredisposicoes(x.id);
  if (!finito(x.corpo.aparenciaBase)) x.corpo.aparenciaBase = x.corpo.aparencia;
  if (!x.educacao.preparo) {
    if (x.educacao.cursinho) x.educacao.preparo = { meses: 12, tUltimo: x.t };
  }
  return x;
}

/**
 * v16 → v17 (FIX pós-REWORK 2: integração, relações, carreiras vivas).
 *   - atleta profissional: o treino de base sai do tempo livre (é do clube);
 *     posição derivada da semente (a mesma que o jogo sugeriria); reputação
 *     derivada do que já se sabe (técnica, divisão, espaço); o salário do
 *     contrato fica como está (é o que foi assinado);
 *   - notoriedade: derivada do estado (sem sorteio, sem inventar passado);
 *   - sobrecarga, aproximação, distância, temporadas, obras: começam vazias
 *     (nenhuma história retroativa é inventada).
 * Determinística e idempotente.
 */
export function migrarV16(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 17;
  const e = x.caminhos?.esporte;
  if (e?.fase === 'profissional') {
    x.rotinas = x.rotinas.filter(r => r.id !== e.modalidade);
    if (e.modalidade === 'futebol' && !e.posicao) e.posicao = posicaoSugerida(x);
    if (!finito(e.reputacao)) {
      const h = x.caminhos.frentes[e.modalidade]?.habilidade ?? 60;
      e.reputacao = Math.round(Math.max(5, Math.min(80, 14 + (h - 70) * 1.4 + (e.nivel - 1) * 7 + (e.espaco === 'titular' ? 8 : 0))));
    }
  }
  if (!x.notoriedade) {
    const n = alvoDaNotoriedade(x);
    if (n.valor >= 1) x.notoriedade = { valor: Math.round(n.valor * 10) / 10, pico: Math.round(n.valor * 10) / 10, fonte: n.fonte, t: x.t };
  }
  return x;
}

/**
 * v17 → v18 (REWORK 3). Determinística e idempotente:
 *   - a casa de origem ganha a reserva (do ponto de partida, pela semente) e
 *     o bairro (texto estável); o jeito de contribuir em casa é o combinado;
 *   - as vivências da formação que o estado já registrava viram vivências
 *     (a medalha da olimpíada, o grêmio, o clube de ciências) — nada é
 *     inventado além do que os fatos dizem;
 *   - aparência e estilo: o visual continua o mesmo; o estilo começa vazio.
 */
export function migrarV17(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 18;
  const o = x.origem;
  if (!finito(o.reserva)) o.reserva = reservaInicial(x.id, o.classe);
  o.bairro ??= bairroDeOrigem(x.id, o.classe, x.eu.municipioNatal);
  const e = x.educacao;
  if (!e.vivencias) {
    const viv: NonNullable<Vida['educacao']['vivencias']> = [];
    const chave = 'escola:migrada';
    if (x.fatos['medalha_obmep'] !== undefined) viv.push({ tipo: 'olimpiada', t: x.fatos['medalha_obmep'], anos: 1, instituicao: chave, area: 'exatas', feito: 'medalha na olimpíada de matemática', tFim: x.fatos['medalha_obmep'] });
    const gremio = x.rotinas.find(r => r.id === 'gremio');
    if (gremio || x.fatos['gremio_eleito'] !== undefined) viv.push({ tipo: 'gremio', t: gremio?.tInicio ?? x.fatos['gremio_eleito'], anos: gremio ? Math.max(1, Math.floor((x.t - gremio.tInicio) / 12)) : 1, instituicao: chave, ...(x.fatos['gremio_eleito'] !== undefined ? { feito: 'presidência do grêmio' } : {}), ...(gremio ? {} : { tFim: x.fatos['gremio_eleito'] }) });
    const clube = x.rotinas.find(r => r.id === 'clube_ciencias');
    if (clube) viv.push({ tipo: 'ciencias', t: clube.tInicio, anos: Math.max(1, Math.floor((x.t - clube.tInicio) / 12)), instituicao: chave, area: 'ciencias' });
    e.vivencias = viv;
  }
  return x;
}

/**
 * v18 → v19 (sucessão). Nada a converter: tudo o que a sucessão acrescenta é
 * opcional (linhagem, posses, guarda, tutela, decisões de herança). Uma vida
 * v18 é a primeira geração de uma família; uma vida v18 já morta abre na tela
 * do legado e pode continuar com um filho, como qualquer outra.
 */
export function migrarV18(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 19;
  return x;
}

/**
 * v19 → v20 (o mundo). Toda vida anterior é brasileira, nasceu e mora no
 * Brasil (as cidades dela são as do catálogo brasileiro): a nacionalidade de
 * nascença passa a ser escrita. As pessoas do mundo dela ficam sem o campo —
 * ausente quer dizer "do país onde nasceu", o Brasil. Nenhum valor muda: a
 * unidade do motor continua sendo o real de poder de compra brasileiro.
 */
export function migrarV19(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 20;
  if (!Array.isArray(x.eu.nacionalidades) || !x.eu.nacionalidades.length) x.eu.nacionalidades = ['BR'];
  return x;
}

/** Roda uma migração e valida o resultado (o mesmo envelope de erro de todas). */
function depoisDeMigrar(f: () => Vida): Leitura {
  try {
    const v = f();
    const erro = validar(v as unknown as Record<string, unknown>);
    return erro ? { tipo: 'invalido', motivo: erro } : { tipo: 'ok', vida: v, migrado: true };
  } catch (e) {
    return { tipo: 'invalido', motivo: `Não foi possível atualizar o save (${(e as Error).message}).` };
  }
}

/* ------------------------------------------------------------------ Exportar */

/** O formato do arquivo exportado: um envelope com a vida dentro (JSON puro — nada executável). */
export interface ArquivoDeVida { formato: 'vida-save'; versao: number; exportadoEm: string; nome: string; vida: Vida }

export function exportarVida(v: Vida, agora = new Date()): string {
  const arq: ArquivoDeVida = { formato: 'vida-save', versao: v.versao, exportadoEm: agora.toISOString(), nome: `${v.eu.nome} ${v.eu.sobrenome}`, vida: v };
  return JSON.stringify(arq);
}

/** Tamanho máximo aceito na importação (uma vida longa passa de 1 MB; 12 MB é folga, não convite). */
export const LIMITE_IMPORTACAO = 12 * 1024 * 1024;

/**
 * Lê um arquivo exportado (ou um save cru): valida, migra se for de versão
 * anterior e devolve a vida — ou um motivo compreensível. Nunca executa nada:
 * é JSON.parse e checagem de forma.
 */
export function importarVida(texto: string): Leitura {
  if (typeof texto !== 'string' || !texto.trim()) return { tipo: 'invalido', motivo: 'O arquivo está vazio.' };
  if (texto.length > LIMITE_IMPORTACAO) return { tipo: 'invalido', motivo: 'O arquivo é grande demais para ser uma vida do VIDA.' };
  let dados: unknown;
  try { dados = JSON.parse(texto); } catch { return { tipo: 'invalido', motivo: 'Esse arquivo não é uma vida exportada do VIDA (não é um JSON válido).' }; }
  if (!dados || typeof dados !== 'object' || Array.isArray(dados)) return { tipo: 'invalido', motivo: 'Esse arquivo não parece uma vida exportada do VIDA.' };
  const d = dados as Record<string, unknown>;
  const miolo = d.formato === 'vida-save' ? d.vida : d;
  if (!miolo || typeof miolo !== 'object') return { tipo: 'invalido', motivo: 'O arquivo não traz uma vida dentro.' };
  const m = miolo as Record<string, unknown>;
  if (typeof m.versao === 'number' && m.versao > VERSAO_SAVE) return { tipo: 'invalido', motivo: `Essa vida foi salva numa versão mais nova do jogo (${m.versao}); esta aceita até a ${VERSAO_SAVE}.` };
  if ((m as { morte?: unknown }).morte) return { tipo: 'invalido', motivo: 'Essa vida já terminou: não há o que continuar.' };
  const r = interpretar(JSON.stringify(miolo));
  if (r.tipo === 'ok' && typeof r.vida.rng !== 'number') return { tipo: 'invalido', motivo: 'Falta o estado do acaso da vida (o arquivo está incompleto).' };
  return r;
}

export function migrarV11(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 12;
  const n = x.caminhos.negocio;
  if (n) {
    n.caixa ??= 0;
    n.porte ??= 1;
    n.unidades ??= n.estado === 'fechado' ? 0 : 1;
    n.equipe ??= [];
    n.reputacao ??= Math.round(Math.max(10, Math.min(80, n.clientela)));
  }
  const es = x.caminhos.esporte;
  if (es?.fase === 'profissional') {
    const h = x.caminhos.frentes[es.modalidade]?.habilidade ?? 60;
    es.espaco ??= h >= 76 ? 'titular' : 'reserva';
    if (es.contratoAte === undefined) { let fim = es.tFase + 24; while (fim <= x.t) fim += 24; es.contratoAte = fim; }
  }
  return x;
}

/* ================================================================== v10 → v11 */

const QUADRO_V10: Record<string, 'temporario' | 'praca' | 'oficial'> = { soldado_ep: 'temporario', cabo_ep: 'temporario', aluno_sargento: 'praca', sargento: 'praca', subtenente: 'praca', cadete: 'oficial', tenente: 'oficial', capitao: 'oficial', major: 'oficial' };

/**
 * Migra um save v10 (ATT 3) para v11 (caminhos de vida), sem inventar
 * passado:
 *  - quem está nas Forças Armadas ganha a carreira militar: Exército (o
 *    único que existia), o quadro pelo posto, o ingresso pelo primeiro
 *    posto militar da história, a guarnição onde mora hoje, nenhuma
 *    transferência; majores já contam com o curso de aperfeiçoamento
 *    (sem ele não teriam chegado lá);
 *  - quem produz no campo ganha a vida rural: terra da família se algum
 *    parente vive disso, senão arrendada; cultura pela região;
 *  - justiça, envolvimento, pausa de cuidado, MEI: começam vazios (o
 *    motor antigo não tinha nada disso).
 */
export function migrarV10(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 11;
  const e = x.trabalho.atual;
  if (e && QUADRO_V10[e.ocupacaoId] && !x.caminhos.militar) {
    const militares = [...x.trabalho.historico, e].filter(h => QUADRO_V10[h.ocupacaoId]);
    const tIngresso = Math.min(...militares.map(h => h.tInicio));
    x.caminhos.militar = { forca: 'exercito', quadro: QUADRO_V10[e.ocupacaoId], tIngresso, guarnicao: x.moradia.municipioId, tGuarnicao: x.t, cursos: e.ocupacaoId === 'major' ? ['aperfeicoamento'] : [], transferencias: 0 };
  }
  // O registro de contador (CRC) passou a existir como licença: quem se formou em Contábeis já o tinha.
  if (x.educacao.concluidos.some(c => c.area === 'contabilidade' && c.nivel === 'superior') && !x.trabalho.licencas.includes('crc')) x.trabalho.licencas.push('crc');
  if (e?.ocupacaoId === 'produtor_rural' && !x.caminhos.rural) {
    const rural = Object.values(x.pessoas).some(p => p.vivo && p.ocupacaoId && ['trabalhador_rural', 'produtor_rural', 'operador_maquinas', 'gerente_fazenda'].includes(p.ocupacaoId) && x.vinculos[p.id]?.parentesco);
    const regiao = municipioPorId(x.moradia.municipioId)?.regiao;
    x.caminhos.rural = { terra: rural ? 'familia' : 'arrendada', cultura: regiao === 'Sul' || regiao === 'Centro-Oeste' ? 'lavoura' : regiao === 'Sudeste' ? 'leite' : 'misto', cooperativa: false, tInicio: e.tInicio, anosRuins: 0 };
  }
  return x;
}

const municipioPorId = (id: string) => MUNICIPIOS.find(m => m.id === id);

/* =================================================================== v9 → v10 */

/** As finanças como eram até o save v9. */
type FinancasV9 = Omit<Vida['financas'], 'investimentos' | 'historico'> & { reserva: number; acoes: number; investimentos?: Vida['financas']['investimentos']; historico?: Vida['financas']['historico'] };

/**
 * Migra um save v9 (FIX pós-playtest 2) para v10 (ATT 3, vida material),
 * sem inventar patrimônio:
 *  - reserva e ações viram aplicações (o que foi posto é desconhecido: a
 *    base de custo começa igual ao valor de hoje — sem ganho nem perda
 *    fictícios);
 *  - a economia do país começa "estável" hoje (ou em crise, se o save
 *    estava no meio de uma recessão), com semente derivada da vida;
 *  - veículos antigos ganham o modelo de hoje (o "carro popular usado" vira
 *    um compacto usado de cinco anos antes da compra), preço pago = valor;
 *  - dívidas ganham prazo (o que falta pela parcela atual) e nenhum atraso;
 *  - o renegociado vira "acordo";
 *  - pets ganham porte, tutor (quem mora com eles) e um limite de vida que
 *    nunca é menor que a idade atual + 1;
 *  - a moradia alugada aceita animais (o save não sabia).
 */
export function migrarV9(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 10;
  const f = x.financas as unknown as FinancasV9;
  const invest: Vida['financas']['investimentos'] = Array.isArray(f.investimentos) ? f.investimentos : [];
  const reserva = Number.isFinite(f.reserva) ? f.reserva : 0;
  const acoes = Number.isFinite(f.acoes) ? f.acoes : 0;
  if (reserva > 0) invest.push({ id: 'apl_reserva', produto: 'reserva', aportado: Math.round(reserva), valor: Math.round(reserva), tInicio: x.t, historico: [Math.round(reserva)], pico: Math.round(reserva) });
  if (acoes > 0) invest.push({ id: 'apl_acoes', produto: 'acoes', aportado: Math.round(acoes), valor: Math.round(acoes), tInicio: x.t, historico: [Math.round(acoes)], pico: Math.round(acoes) });
  delete (f as Partial<FinancasV9>).reserva;
  delete (f as Partial<FinancasV9>).acoes;
  f.investimentos = invest;
  if (!Array.isArray(f.historico)) f.historico = [];
  if (!x.economia) {
    x.economia = economiaInicial(hashTexto(x.id) + 17, x.t);
    if ((x.fatos['recessao_ate'] ?? 0) > x.t) { x.economia.fase = 'crise'; x.economia.tFase = x.t; }
  }
  for (const b of f.bens) {
    if (b.tipo === 'veiculo') {
      const antigo = VEICULO_ANTIGO[b.modeloId];
      if (antigo) { b.modeloId = antigo.id; b.usado = antigo.usado; }
      b.nome = modeloVeiculo(b.modeloId).nome;
      b.anoFabricacao ??= anoDe(b.tCompra) - (b.usado ? 5 : 0);
      b.precoPago ??= b.valor;
      b.historia ??= [{ t: b.tCompra, texto: 'Comprado.' }];
      b.dono ??= 'eu';
    } else {
      b.precoPago ??= b.valor;
      b.tManutencao ??= b.tCompra;
      b.historia ??= [{ t: b.tCompra, texto: 'Comprado.' }];
      b.dono ??= 'eu';
    }
  }
  for (const d of f.dividas) {
    if (d.tipo === 'emprestimo' && d.descricao === 'Acordo de renegociação') d.tipo = 'acordo';
    d.atraso ??= 0;
    if (d.parcela > 0 && d.prazo === undefined) {
      const j = d.jurosMes;
      const q = 1 - d.saldo * j / d.parcela;
      d.prazo = q <= 0 ? 360 : Math.max(1, Math.ceil(-Math.log(q) / Math.log(1 + j)));
      d.tInicio = x.t;
    }
  }
  if ((x.moradia.tipo === 'aluguel' || x.moradia.tipo === 'republica') && x.moradia.aceitaPet === undefined) x.moradia.aceitaPet = true;
  for (const p of Object.values(x.pessoas)) {
    if (!p.especie || p.pet) continue;
    const vin = x.vinculos[p.id];
    const idadeP = Math.floor((x.t - p.tNasc) / 12);
    const emCasa = !!vin?.convivio.includes('casa');
    const naFamilia = x.moradia.tipo === 'pais' || x.moradia.tipo === 'parente';
    p.pet = { porte: p.especie === 'gato' ? 'pequeno' : 'medio', origem: 'familia', tChegada: vin?.tInicio ?? x.t, tutor: emCasa && !naFamilia ? 'eu' : 'familia', jeito: p.especie === 'gato' ? 'dono da casa' : 'fiel', vidaMax: Math.max(idadeP + 1, p.especie === 'gato' ? 16 : 13) };
  }
  return x;
}

/* =================================================================== v8 → v9 */

/**
 * Migra um save v8 (ATT 2) para v9 (FIX pós-playtest 2), sem inventar nada:
 *  - o estado pessoal ganha o registro de abalos (vazio: os acontecimentos
 *    antigos não tinham nome) e o histórico (começa com o estado de hoje,
 *    então a tendência aparece depois do próximo ano);
 *  - os processos seletivos ganham memória de perguntas (vazia) e as
 *    devolutivas começam vazias; as tentativas antigas continuam na
 *    Linha da Vida e nas marcas do caminho;
 *  - uma entrevista antiga aberta no momento do save (formato de uma
 *    pergunta só) continua funcionando: o momento aberto é o mesmo.
 */
export function migrarV8(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 9;
  const m = x.mente as Partial<Vida['mente']> & Vida['mente'];
  if (!Array.isArray(m.abalos)) m.abalos = [];
  if (!Array.isArray(m.historico)) m.historico = [{ t: x.t, humor: m.felicidade, cabeca: m.estresse, saude: x.corpo.saude }];
  const c = x.caminhos as Partial<Vida['caminhos']> & Vida['caminhos'];
  if (!c.entrevistas) c.entrevistas = { recentes: [], feitas: 0 };
  if (!Array.isArray(c.devolutivas)) c.devolutivas = [];
  return x;
}

/* =================================================================== v7 → v8 */

/** Intensidade de cada rotina antiga (o motor da ATT 1 não tinha níveis). */
const NIVEL_ANTIGO: Record<string, 1 | 2> = { musica: 2, ingles: 2, danca: 1, estudar_concurso: 2, futebol: 1 };

/**
 * Migra um save v7 (ATT 1) para v8 (melhor esforço, sem inventar conquista):
 *  - cada rotina ganha intensidade (as pagas, "regular");
 *  - as frentes praticadas nascem da rotina e do tempo que ela já durava
 *    (anos de violão viram meses de prática e alguma habilidade — nenhuma
 *    peneira, banda ou medalha é criada);
 *  - as matérias da escola nascem do desempenho e da escolaridade;
 *  - o preparo para concurso nasce do tempo de estudo que já havia;
 *  - o emprego guarda desde quando está no posto;
 *  - marcas estruturadas só para o que a biografia já registra com clareza
 *    (primeiro emprego, formaturas, aprovações).
 */
export function migrarV7(v: Vida): Vida {
  const x = v;
  (x as { versao: number }).versao = 8;
  if (!x.caminhos) x.caminhos = { frentes: {}, marcas: [], oportunidades: [], concurso: { meses: 0, tentativas: 0, aprovacoes: 0 }, ultimas: {}, entrevistas: { recentes: [], feitas: 0 }, devolutivas: [] };
  const idadeAgora = idadeEm(x.eu.tNasc, x.t);
  for (const r of x.rotinas ?? []) {
    if (r.nivel === undefined) r.nivel = NIVEL_ANTIGO[r.id] ?? 1;
    const m = modeloRotina(r.id);
    if (!m?.pratica) continue;
    const anos = Math.max(0, (x.t - r.tInicio) / 12);
    const peso = r.nivel === 2 ? 1 : 0.5;
    for (const [d, w] of Object.entries(m.pratica) as [Dominio, number][]) {
      const apt = aptidao(x, d);
      const hab = Math.round(Math.min(72, anos * 6 * peso * w * (1 + apt * 0.45)));
      x.caminhos.frentes[d] = { interesse: 55, meses: Math.round(anos * 12 * peso * w), habilidade: hab, tInicio: r.tInicio, tUltimo: x.t, retomadas: 0, auge: hab };
    }
  }
  // Matérias: da nota de hoje (ou da escolaridade, para adultos) e da cabeça em geral.
  const nota = x.educacao.basica?.desempenho ?? Math.min(80, 35 + nivelEsc(x.educacao.escolaridade) * 5);
  if (idadeAgora >= 7) {
    for (const d of MATERIAS) {
      if (x.caminhos.frentes[d]) continue;
      const hab = Math.round(Math.max(5, Math.min(90, nota * 0.7 + (x.mente.cognicao - 50) * 0.3 + aptidao(x, d) * 12)));
      x.caminhos.frentes[d] = { interesse: 45, meses: Math.min(12, idadeAgora - 6) * 9, habilidade: hab, tInicio: x.eu.tNasc + 72, tUltimo: x.educacao.basica ? x.t : x.t - 12, retomadas: 0, auge: hab };
    }
  }
  const estudo = (x.rotinas ?? []).find(r => r.id === 'estudar_concurso');
  if (estudo && !x.caminhos.concurso.meses) x.caminhos.concurso.meses = Math.round(Math.min(48, (x.t - estudo.tInicio) / 12 * 12));
  const reprovacoes = Object.entries(x.fatos).filter(([k]) => k.startsWith('concurso_')).reduce((s2, [, n]) => s2 + (n as number), 0);
  x.caminhos.concurso.tentativas = Math.max(x.caminhos.concurso.tentativas, reprovacoes);
  for (const e of [x.trabalho.atual, ...x.trabalho.historico]) if (e && e.tPosto === undefined) e.tPosto = e.tInicio;
  if (x.trabalho.historico.length || x.trabalho.atual) {
    const primeiro = x.trabalho.historico[0] ?? x.trabalho.atual!;
    if (!x.caminhos.marcas.some(m => m.tipo === 'primeiro_emprego')) {
      x.caminhos.marcas.push({ t: primeiro.tInicio, tipo: 'primeiro_emprego', texto: `Primeiro trabalho, aos ${idadeEm(x.eu.tNasc, primeiro.tInicio)}.`, peso: 2, ocupacaoId: primeiro.ocupacaoId });
    }
  }
  for (const c of x.educacao.concluidos) {
    if (!x.caminhos.marcas.some(m => m.tipo === 'formacao' && m.t === c.tFim)) x.caminhos.marcas.push({ t: c.tFim, tipo: 'formacao', texto: `Concluiu ${c.nome}.`, peso: c.nivel === 'superior' || c.nivel === 'tecnico' ? 3 : 2 });
  }
  x.caminhos.marcas.sort((a, b) => a.t - b.t);
  // O curso pendente de um filho (decisão da particular) apontava para a lista antiga de 8 cursos.
  const ANTIGOS = ['direito', 'enfermagem', 'eng_civil', 'administracao', 'pedagogia', 'computacao', 'psicologia', 'contabeis'];
  for (const k of Object.keys(x.fatos)) {
    if (!k.startsWith('fil_curso_')) continue;
    const novo = CURSOS_NPC.indexOf(ANTIGOS[x.fatos[k]] ?? 'administracao');
    x.fatos[k] = novo >= 0 ? novo : 0;
  }
  return x;
}

/* =================================================================== v6 → v7 */

const TIPO_ANTIGO: [RegExp, Marco['tipo'], number][] = [
  [/^Casaram-se/, 'casamento', 3], [/^Foram morar juntos/, 'casa', 3], [/^Começaram a namorar/, 'romance', 2], [/^Começaram a sair/, 'romance', 1],
  [/^Nasceu/, 'inicio', 2], [/^Viraram amigos de verdade/, 'amizade', 3], [/^Viraram amigos/, 'amizade', 2],
  [/^Divorciaram-se|^Terminaram/, 'conflito', 2], [/hospital|esteve lá/i, 'apoio', 2]
];

/**
 * Migra um save v6 (melhor esforço, sem inventar história):
 *  - confiança nasce do afeto e do atrito que já havia;
 *  - a história compartilhada ganha tipo e peso pelo texto;
 *  - quem morreu enquanto era parceria deixa de ser "ex": vira viuvez;
 *  - filhos ganham genitores (o jogador e a parceria da época do nascimento);
 *  - netos ganham o filho de quem são filhos (pelo sobrenome e cidade);
 *  - o luto começa vazio (perdas antigas já foram vividas).
 */
export function migrarV6(v: Vida): Vida {
  const x = v as Vida & { versao: number };
  (x as { versao: number }).versao = 7;
  if (!Array.isArray(x.luto)) x.luto = [];
  for (const vin of Object.values(x.vinculos)) {
    const p = x.pessoas[vin.pessoaId];
    if (!finito(vin.confianca)) vin.confianca = Math.max(0, Math.min(100, Math.round((vin.parentesco ? 45 + vin.proximidade * 0.4 : 20 + vin.proximidade * 0.3) - vin.tensao / 3)));
    vin.historia = (Array.isArray(vin.historia) ? vin.historia : []).filter(h => h && typeof h.texto === 'string' && finito(h.t)).map(h => {
      if (h.tipo) return h;
      const m = TIPO_ANTIGO.find(([re]) => re.test(h.texto));
      return { ...h, tipo: m?.[1] ?? 'antigo', peso: m?.[2] ?? 1 };
    });
    const rom = vin.romance;
    if (rom) {
      if (rom.tInicio === undefined) rom.tInicio = vin.historia.find(h => h.tipo === 'romance')?.t ?? vin.tInicio;
      if (rom.estagio === 'ex' && !rom.fim) {
        const viuvo = p && !p.vivo && x.biografia.some(e => e.pessoas?.includes(p.id) && /Viúv/.test(e.texto));
        if (viuvo) {
          rom.estagio = casou77(vin) ? 'casamento' : vin.historia.some(h => h.tipo === 'casa') ? 'morando_junto' : 'namoro';
          rom.fim = 'morte';
        } else {
          rom.fim = x.biografia.some(e => e.pessoas?.includes(vin.pessoaId) && /divórcio/.test(e.texto)) ? 'divorcio' : 'termino';
        }
      }
    }
    if ((vin.parentesco === 'filho' || vin.parentesco === 'enteado') && p && vin.presenca === undefined) {
      vin.presenca = Math.round(vin.convivio.includes('casa') ? vin.proximidade * 0.6 : vin.proximidade * 0.35);
    }
  }
  // Árvore: filhos do jogador.
  const parcerias = Object.values(x.vinculos).filter(vin => vin.romance && vin.romance.estagio !== 'interesse');
  for (const vin of Object.values(x.vinculos)) {
    const p = x.pessoas[vin.pessoaId];
    if (!p || p.genitores || vin.parentesco !== 'filho') continue;
    const naEpoca = parcerias
      .filter(pr => (pr.romance!.tInicio ?? pr.tInicio) <= p.tNasc && (x.pessoas[pr.pessoaId]?.tMorte ?? Infinity) >= p.tNasc - 9)
      .sort((a, b) => (b.romance!.tInicio ?? b.tInicio) - (a.romance!.tInicio ?? a.tInicio))[0];
    p.genitores = ['eu', ...(naEpoca && x.fatos[`outro_genitor_${p.id}`] !== 0 ? [naEpoca.pessoaId] : [])];
  }
  // Árvore: netos (o motor antigo não guardava de quem eram filhos).
  const filhosVivos = Object.values(x.vinculos).filter(vin => vin.parentesco === 'filho').map(vin => x.pessoas[vin.pessoaId]).filter(Boolean);
  for (const vin of Object.values(x.vinculos)) {
    const n = x.pessoas[vin.pessoaId];
    if (!n || n.genitores || vin.parentesco !== 'neto') continue;
    const pai = filhosVivos.find(f => f.sobrenome === n.sobrenome && f.municipioId === n.municipioId && f.tNasc + 16 * 12 <= n.tNasc)
      ?? filhosVivos.find(f => f.tNasc + 16 * 12 <= n.tNasc);
    if (pai) n.genitores = [pai.id];
  }
  // Referências soltas nunca entram no save novo.
  for (const p of Object.values(x.pessoas)) {
    if (p.genitores) p.genitores = p.genitores.filter(g => g === 'eu' || x.pessoas[g]);
    if (p.parceiroId && p.parceiroId !== 'fora' && !x.pessoas[p.parceiroId]) p.parceiroId = undefined;
  }
  return x;
}

/* =================================================================== v5 → v6 */

/** O v5 é convertido para o formato atual e depois passa pela migração v6 → v7. */

type Antigo = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const CLASSE: Record<string, Classe> = {
  vulneravel: 'vulneravel', trabalhadora: 'trabalhadora', classe_media_baixa: 'media_baixa', classe_media: 'media', classe_alta: 'alta'
};
const ESCOLARIDADE: Record<string, Escolaridade> = {
  nenhuma: 'nenhuma', fundamental_incompleto: 'fundamental_incompleto', fundamental_completo: 'fundamental',
  medio_incompleto: 'medio_incompleto', medio_completo: 'medio', tecnico: 'tecnico',
  superior_incompleto: 'superior_incompleto', superior_completo: 'superior', pos_graduacao: 'pos'
};
const CURSO_POR_NOME: [RegExp, string][] = [
  [/medicina/i, 'medicina'], [/direito/i, 'direito'], [/software|computa/i, 'computacao'], [/civil/i, 'eng_civil'],
  [/administra/i, 'administracao'], [/enfermagem/i, 'enfermagem'], [/psicolog/i, 'psicologia'], [/pedagog|licencia/i, 'pedagogia'],
  [/design/i, 'design'], [/f[ií]sica/i, 'ed_fisica'], [/econ/i, 'economia'], [/mba/i, 'mba'], [/resid|especializa/i, 'residencia'],
  [/desenvolvimento de sistemas|inform/i, 'tec_informatica'], [/eletrot/i, 'tec_eletrotecnica']
];
const OCUPACAO: Record<string, string> = {
  jovem_aprendiz: 'jovem_aprendiz', estagiario: 'estagio_adm', atendente: 'atendente', garcom: 'garcom', vendedor: 'vendedor',
  gerente_comercial: 'gerente_loja', aux_eletrica: 'aux_manutencao', eletricista: 'eletricista', mecanico: 'mecanico',
  tec_suporte_ti: 'suporte_ti', aux_adm: 'aux_adm', analista_jr: 'analista_adm', analista_pleno: 'analista_adm',
  gerente_corporativo: 'gerente_adm', diretor_operacoes: 'gerente_adm', dev_junior: 'dev_jr', dev_pleno: 'dev_pleno',
  dev_senior: 'dev_senior', tech_lead: 'tech_lead', tec_enfermagem_job: 'tec_enfermagem', enfermeiro_chefe: 'enfermeiro_chefe',
  psicologo_clinico: 'psicologo_clinico', medico_geral: 'medico', medico_especialista: 'medico_especialista',
  eng_civil_jr: 'eng_jr', eng_civil_pleno: 'eng_pleno', gerente_obras: 'gerente_obras', advogado_jr: 'advogado_jr',
  advogado_senior: 'advogado', concurso_tecnico: 'tecnico_publico', concurso_analista: 'analista_judiciario',
  concurso_auditor: 'auditor_fiscal', professor_fundamental: 'professor_fund', professor_medio: 'professor_fund',
  professor_universitario: 'professor_univ', mestre_obras: 'mestre_obras'
};
const ESTILO: Record<string, EstiloDeVida> = { modesto: 'modesto', confortavel: 'confortavel', luxuoso: 'folgado' };

const RELEVANCIA: Record<string, Relevancia> = { marco: 'marco', normal: 'biografia', textura: 'cotidiano' };
const TEMA: Record<string, Tema> = {
  geral: 'infancia', familia: 'familia', amizade: 'amizade', lazer: 'lazer', escola: 'escola', carreira: 'trabalho',
  amor: 'amor', saude: 'saude', financas: 'dinheiro', evento: 'escolha', morte: 'morte', cotidiano: 'infancia'
};

function hashTexto(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function generoNovo(g: unknown): Genero {
  return g === 'feminino' ? 'feminino' : g === 'masculino' ? 'masculino' : 'nao_binario';
}

export function migrarV5(a: Antigo): Vida | null {
  if (a.morto) return null;
  const p = a.personagem;
  if (!p || typeof p.nome !== 'string') throw new Error('sem personagem');
  const r = criarRng(hashTexto(String(p.id ?? p.nome)));
  const anoAtual = Number(p.anoAtual) || 2026;
  const idadeAtual = Number(p.idade) || 0;
  const t = tDe(anoAtual, 0);
  const tNasc = t - idadeAtual * 12;
  const municipio = municipioPorNome(p.cidade, p.estado)?.id
    ?? MUNICIPIOS.find(m => m.uf === p.estado && m.capital)?.id
    ?? (p.estado ? capitalDoEstado(MUNICIPIOS.find(m => m.uf === p.estado)?.id ?? 'sao-paulo-sp') : 'sao-paulo-sp');
  const genero = generoNovo(p.genero);
  const classe = CLASSE[p.classeSocial] ?? 'trabalhadora';
  const tracos = { empatia: 0, generosidade: 0, disciplina: 0, impulsividade: 0, coragem: 0, sociabilidade: 0, independencia: 0, familia: 0 };
  for (const k of Object.keys(tracos) as (keyof typeof tracos)[]) {
    const val = a.personalidade?.tracos?.[k];
    if (typeof val === 'number' && Number.isFinite(val)) tracos[k] = Math.max(-100, Math.min(100, Math.round(val)));
  }

  const v: Vida = {
    versao: 7 as unknown as 20,
    caminhos: undefined as unknown as Vida['caminhos'],
    luto: [],
    id: `vida-migrada-${hashTexto(String(p.id ?? p.nome)).toString(36)}`,
    rng: r.estado(),
    seq: 5000,
    t,
    eu: {
      nome: p.nome, sobrenome: p.sobrenome ?? '', genero, tNasc, municipioNatal: municipio, nacionalidades: ['BR'],
      visual: visualAleatorio(r, genero)
    },
    corpo: {
      saude: num(p.stats?.saude, 80), forma: num(p.hiddenStats?.condicionamentoFisico, 50), aparencia: num(p.stats?.aparencia, 55),
      aparenciaBase: undefined as unknown as number, // preenchida na v16 (`migrarV15`)
      condicoes: [], habitos: { fuma: false, bebe: 'nao', sedentario: false }, podeGestar: genero === 'feminino'
    },
    mente: { felicidade: num(p.stats?.felicidade, 70), estresse: num(p.hiddenStats?.estresse, 20), cognicao: num(p.stats?.inteligencia, 55), abalos: [], historico: [] },
    predisposicoes: undefined as unknown as Vida['predisposicoes'], // v16
    personalidade: { tracos, evidencias: [] },
    pessoas: {},
    vinculos: {},
    origem: { classe, arranjo: 'pais_juntos' },
    moradia: { tipo: 'pais', municipioId: municipio, aluguel: 0, padrao: 3, tInicio: t },
    educacao: { escolaridade: ESCOLARIDADE[a.educacao?.nivelAtual] ?? 'nenhuma', evadiu: false, concluidos: [], enem: [], postura: 'normal', cursinho: false },
    trabalho: { historico: [], experiencia: {}, candidaturas: [], contribuicao: 0, licencas: [], horasExtras: false },
    financas: {
      conta: num(a.economia?.dinheiro, 0, -1e9, 1e12), reserva: 0, acoes: 0, dividas: [], bens: [],
      estilo: ESTILO[a.economia?.padraoDeVida] ?? 'modesto', planoDeSaude: classe === 'media' || classe === 'alta', negativado: false, razao: []
    } as unknown as Vida['financas'],
    economia: undefined as unknown as Vida['economia'],
    processos: [],
    rotinas: [],
    fatos: {},
    biografia: [],
    momento: null,
    ocorrencias: [],
    anoAtual: { acoes: [] }
  };

  // Família e rede social
  let temPais = false;
  for (const m of Array.isArray(a.familia) ? a.familia : []) {
    if (!m || typeof m.nome !== 'string') continue;
    const tipo = String(m.tipo);
    const pessoa: Pessoa = {
      id: String(m.id ?? `p${v.seq++}`), nome: m.nome, sobrenome: m.sobrenome ?? '', genero: generoNovo(m.genero),
      tNasc: t - num(m.idade, 30, 0, 120) * 12, vivo: m.vivo !== false, temperamento: temperamentoAleatorio(r),
      ocupacao: m.profissao, renda: num(m.renda, 0, 0, 1e6), municipioId: municipio, saude: 80,
      especie: tipo === 'pet' ? 'cachorro' : undefined, visual: tipo === 'pet' ? undefined : visualAleatorio(r, generoNovo(m.genero))
    };
    const vin: Vinculo = {
      pessoaId: pessoa.id, origem: 'familia', tInicio: t, proximidade: num(m.relacionamento, 50), confianca: 50, tensao: 0,
      convivio: [], tUltimoContato: t, historia: []
    };
    const parentesco: Record<string, Parentesco> = { pai: 'pai', mae: 'mae', irmao: 'irmao', irma: 'irmao', filho: 'filho', filha: 'filho', pet: 'pet' };
    if (parentesco[tipo]) {
      vin.parentesco = parentesco[tipo];
      if (tipo === 'pai' || tipo === 'mae') temPais = temPais || pessoa.vivo;
    } else if (['namorado', 'namorada', 'noivo', 'noiva', 'esposo', 'esposa'].includes(tipo)) {
      vin.origem = 'romance';
      vin.estagio = 'amigo';
      vin.romance = { estagio: tipo.startsWith('espos') ? 'casamento' : 'namoro', tEstagio: t - 12, envolvimento: num(m.relacionamento, 60), planoFilhos: 'evitando' };
      if (tipo.startsWith('noiv')) v.fatos[`noivado_${pessoa.id}`] = t;
      pessoa.atracao = 'ambos';
    } else {
      vin.origem = (m.origemSocial as Vinculo['origem']) ?? 'apresentado';
      vin.estagio = tipo === 'colega' ? 'colega' : tipo === 'rival' ? 'conhecido' : m.ativo === false ? 'afastado' : 'amigo';
      if (tipo === 'rival') vin.tensao = 60;
      if (tipo === 'paixao') vin.romance = { estagio: 'interesse', tEstagio: t, envolvimento: 45 };
    }
    v.pessoas[pessoa.id] = pessoa;
    v.vinculos[pessoa.id] = vin;
  }

  // Moradia: adulto com imóvel mora nele; criança e jovem com pais moram com eles.
  const imoveis = (Array.isArray(a.economia?.propriedades) ? a.economia.propriedades : []).filter((x: Antigo) => x.tipo === 'imovel');
  const casado = Object.values(v.vinculos).some(x => x.romance?.estagio === 'casamento');
  if (idadeAtual >= 18 && (imoveis.length > 0 || casado || !temPais)) {
    v.moradia = imoveis.length
      ? { tipo: 'propria', municipioId: municipio, aluguel: 0, padrao: 3, tInicio: t, modeloId: 'apto_2q' }
      : { tipo: 'aluguel', municipioId: municipio, aluguel: 1300, padrao: 3, tInicio: t, modeloId: 'apto_2q' };
  }
  for (const vin of Object.values(v.vinculos)) {
    const pessoa = v.pessoas[vin.pessoaId];
    if (!pessoa.vivo) continue;
    const idadeP = idadeEm(pessoa.tNasc, t);
    if (v.moradia.tipo === 'pais' && ['mae', 'pai', 'irmao', 'pet'].includes(vin.parentesco ?? '')) vin.convivio = ['casa'];
    if (v.moradia.tipo !== 'pais' && (vin.romance?.estagio === 'casamento' || (vin.parentesco === 'filho' && idadeP < 18) || vin.parentesco === 'pet')) vin.convivio = ['casa'];
  }

  // Educação
  const edu = a.educacao ?? {};
  if (edu.emCurso && (edu.tipoCurso === 'fundamental' || edu.tipoCurso === 'medio')) {
    const serie = edu.tipoCurso === 'medio' ? Math.max(1, Math.min(3, idadeAtual - 14)) : Math.max(1, Math.min(9, idadeAtual - 5));
    v.educacao.basica = { etapa: edu.tipoCurso === 'medio' ? 'medio' : serie <= 5 ? 'fundamental1' : 'fundamental2', serie, rede: edu.isPublica === false ? 'privada' : 'publica', desempenho: num(edu.desempenho, 60), reprovacoes: 0 };
  } else if (edu.emCurso && edu.nomeCurso) {
    const cursoId = CURSO_POR_NOME.find(([re]) => re.test(edu.nomeCurso))?.[1];
    const c = cursoId ? cursoOuNulo(cursoId) : undefined;
    if (c) {
      const restantesSem = Math.max(1, num(edu.totalSemestres, c.meses / 6) - num(edu.semestreAtual, 1) + 1);
      v.educacao.matricula = {
        cursoId: c.id, instituicao: edu.instituicao ?? 'a faculdade', rede: edu.isPublica ? 'publica' : 'privada', modalidade: 'presencial',
        tInicio: t - 12, mesesRestantes: restantesSem * 6, mensalidade: edu.isPublica ? 0 : num(edu.mensalidade, c.mensalidade),
        desempenho: num(edu.desempenho, 60), trancado: false, municipioId: municipio
      };
    }
  } else if (idadeAtual >= 4 && idadeAtual <= 17 && v.educacao.escolaridade !== 'medio') {
    const serie = idadeAtual <= 5 ? 0 : idadeAtual <= 14 ? idadeAtual - 5 : idadeAtual - 14;
    v.educacao.basica = { etapa: idadeAtual <= 5 ? 'pre' : idadeAtual <= 10 ? 'fundamental1' : idadeAtual <= 14 ? 'fundamental2' : 'medio', serie, rede: 'publica', desempenho: 60, reprovacoes: 0 };
  }
  for (const c of Array.isArray(edu.cursosConcluidos) ? edu.cursosConcluidos : []) {
    const id = CURSO_POR_NOME.find(([re]) => re.test(String(c.nome)))?.[1];
    const novo = id ? cursoOuNulo(id) : undefined;
    if (!novo) continue;
    v.educacao.concluidos.push({ cursoId: novo.id, nome: novo.nome, nivel: novo.nivel, area: novo.area, tFim: tDe(num(c.anoConclusao, anoAtual), 0), instituicao: 'a faculdade' });
    const lic: Record<string, string> = { medicina: 'crm', enfermagem: 'coren', psicologia: 'crp', engenharia_civil: 'crea' };
    if (novo.nivel === 'superior' && lic[novo.area]) v.trabalho.licencas.push(lic[novo.area]);
    if (novo.area === 'direito' && novo.nivel === 'superior') v.trabalho.licencas.push('oab');
  }

  // Trabalho
  const car = a.carreira ?? {};
  if (car.empregado && car.cargoAtual) {
    const oc = ocupacaoOuNula(OCUPACAO[car.cargoAtual.id] ?? '') ?? ocupacaoOuNula('aux_adm')!;
    v.trabalho.atual = {
      ocupacaoId: oc.id, empregador: 'uma empresa da cidade', contrato: oc.contrato, salario: num(car.cargoAtual.salarioMensal, oc.salario, 0, 1e6),
      tInicio: t - num(car.anosNoCargo, 0, 0, 60) * 12, desempenho: num(car.desempenhoTrabalho, 60), municipioId: municipio, carga: oc.carga
    };
    v.trabalho.experiencia[oc.trilha] = num(car.anosNoCargo, 0, 0, 60) * 12;
  }
  for (const h of Array.isArray(car.historicoEmpregos) ? car.historicoEmpregos : []) {
    const anos = Math.max(0, num(h.anoFim, anoAtual) - num(h.anoInicio, anoAtual));
    v.trabalho.contribuicao += anos * 12;
    const oc = ocupacaoOuNula('aux_adm')!;
    v.trabalho.historico.push({ ocupacaoId: oc.id, empregador: String(h.empresa ?? 'um emprego anterior'), contrato: 'clt', salario: num(h.salario, 0, 0, 1e6), tInicio: tDe(num(h.anoInicio, anoAtual), 0), tFim: tDe(num(h.anoFim, anoAtual), 0), desempenho: 60, municipioId: municipio, carga: 'integral', motivo: String(h.motivoSaida ?? '') });
  }
  if (car.aposentado) v.trabalho.aposentadoria = { t, beneficio: num(car.rendaAposentadoria, 1620, 0, 1e6) };

  // Dinheiro e bens
  for (const inv of Array.isArray(a.economia?.investimentos) ? a.economia.investimentos : []) {
    const saldo = num(inv.saldo, 0, 0, 1e12);
    const fv9 = v.financas as unknown as FinancasV9;
    if (inv.tipo === 'acoes_b3' || inv.tipo === 'cripto') fv9.acoes += saldo; else fv9.reserva += saldo;
  }
  const divida = num(a.economia?.dividas, 0, 0, 1e9);
  if (divida > 0) v.financas.dividas.push({ id: 'dm', tipo: 'cartao', saldo: divida, jurosMes: 0.045, parcela: 0, descricao: 'Dívida antiga' });
  for (const b of Array.isArray(a.economia?.propriedades) ? a.economia.propriedades : []) {
    const valor = num(b.valorAtual, 0, 0, 1e9);
    if (b.tipo === 'veiculo') {
      const modeloId = valor < 8000 ? 'bike_eletrica' : valor < 25000 ? 'moto_usada' : valor < 60000 ? 'carro_usado' : valor < 120000 ? 'carro_novo' : 'carro_suv';
      v.financas.bens.push({ id: String(b.id), tipo: 'veiculo', modeloId, nome: modeloVeiculo(modeloId).nome, valor, tCompra: tDe(num(b.anoCompra, anoAtual), 0), estado: 70 });
    } else {
      v.financas.bens.push({ id: String(b.id), tipo: 'imovel', modeloId: 'apto_2q', nome: String(b.nome ?? 'imóvel'), valor, tCompra: tDe(num(b.anoCompra, anoAtual), 0), municipioId: municipio, estado: 80 });
    }
  }
  if (v.moradia.tipo === 'propria') v.moradia.imovelId = v.financas.bens.find(b => b.tipo === 'imovel')?.id;

  // Linha da Vida
  for (const e of Array.isArray(a.timeline) ? a.timeline : []) {
    if (!e || typeof e.texto !== 'string') continue;
    const entrada: Entrada = {
      id: `e${v.seq++}`,
      t: tDe(num(e.ano, anoAtual), 0),
      idade: num(e.idade, 0, 0, 130),
      texto: e.texto,
      relevancia: RELEVANCIA[e.relevancia] ?? (e.tipo === 'importante' ? 'marco' : e.categoria === 'cotidiano' ? 'cotidiano' : 'biografia'),
      tema: TEMA[e.categoria] ?? 'infancia'
    };
    v.biografia.push(entrada);
  }
  v.biografia.push({ id: `e${v.seq++}`, t, idade: idadeAtual, texto: 'A partir daqui, esta vida continua numa versão nova do mundo.', relevancia: 'tecnico', tema: 'escolha' });

  // Marcos de infância já vividos não se repetem.
  const hist: string[] = Array.isArray(a.historicoEventosDisparados) ? a.historicoEventosDisparados : [];
  const equivalentes: Record<string, string> = { inf_primeiros_passos: 'bb_primeiros_passos', bb_primeira_palavra: 'bb_primeira_palavra', inf_primeiro_dia_escola: 'inf_primeiro_dia_aula' };
  for (const [antigo, novo] of Object.entries(equivalentes)) {
    if (hist.includes(antigo) || idadeAtual > 7) v.ocorrencias.push({ id: novo, t, idade: idadeAtual });
  }
  if (idadeAtual > 8) v.ocorrencias.push({ id: 'inf_alfabetizacao', t, idade: idadeAtual });
  return v;
}

function num(x: unknown, padrao: number, min = 0, max = 100): number {
  const n = typeof x === 'number' && Number.isFinite(x) ? x : padrao;
  return Math.max(min, Math.min(max, n));
}

/* ------------------------------------------------------------ Estatísticas */

export interface VidaPassada {
  id: string;
  nome: string;
  idadeMorte: number;
  lugar: string;
  profissao: string;
  patrimonio: number;
  causa: string;
  ano: number;
  /** O país onde morreu (o patrimônio é contado na moeda de lá). Ausente: o Brasil. */
  pais?: string;
  /** REWORK 10.5 · EVT-05: os acontecimentos e cenas que esta vida viveu (ids, até 200) — a memória entre vidas. */
  vistos?: string[];
}

/** REWORK 11 · EVT-11.1: o teto da memória de uma vida (era 120, cortado do lado errado). */
export const LIMITE_VISTOS = 260;

/**
 * REWORK 10.5 · EVT-05: o que uma vida viveu (as decisões e acontecimentos, as cenas de carreira), para a próxima lembrar.
 * REWORK 11 · EVT-11.1: a INFÂNCIA vem primeiro e nunca é cortada (é onde a repetição entre vidas se sente: "a primeira
 * palavra", "o passarinho"); o resto entra do mais recente para trás até o teto. Antes, `slice(-120)` sobre os ids em
 * ordem de primeira ocorrência: numa vida longa, os primeiros a sair eram justamente os da infância.
 */
export function vistosDaVida(v: Vida): string[] {
  const infancia = [...new Set(v.ocorrencias.filter(o => o.idade <= 12).map(o => o.id))];
  const ja = new Set(infancia);
  const resto = [...new Set([...v.ocorrencias.filter(o => o.idade > 12).map(o => o.id), ...(v.caminhos.situacoes ?? []).map(x => x.id)])].filter(id => !ja.has(id));
  // VIDA 52: as versões de cena vistas (`<chave>#<n>`) vêm logo depois da infância: a próxima vida conta de outro jeito.
  // VIDA 53: os assuntos dos sistemas novos (`pool:id`) também passam para a próxima vida.
  const variantes = [...(v.variantes52 ?? []).slice(-60), ...vistosEntreVidas53(v, 60)].filter(x => !ja.has(x));
  const cabe = Math.max(0, LIMITE_VISTOS - infancia.length - variantes.length);
  return [...infancia, ...variantes, ...(cabe ? resto.slice(-cabe) : [])].slice(0, LIMITE_VISTOS);
}

/**
 * A memória das duas vidas anteriores (para nascer de novo com variedade) — e, REWORK 11 · EVT-11.1, a da vida que foi
 * RECOMEÇADA (abandonada antes de terminar): quem recomeça depois da infância não volta a ver "a primeira palavra" com a
 * mesma chance de quem nunca jogou.
 */
export function memoriaDasUltimasVidas(e: Estatisticas): string[] {
  // VIDA 52: até cinco vidas (as duas recomeçadas e as três últimas jogadas), cada uma com os seus ids sem repetir — a
  // lista guarda a repetição ENTRE vidas: quem apareceu em quatro delas pesa bem menos que quem apareceu em uma.
  const vidas = [...(e.recomecadas ?? []).slice(0, 2).map(x => x.vistos), ...e.historico.slice(0, 3).map(x => x.vistos ?? [])];
  return vidas.flatMap(xs => [...new Set(xs)]).slice(0, 1400);
}

/**
 * REWORK 11 · EVT-11.1: a vida recomeçada (o jogador apagou para começar outra) entra na memória entre vidas — só na
 * memória (não conta como vida jogada, nem nos recordes). As duas mais recentes.
 */
export function registrarVidaRecomecada(vistos: string[], s: Armazenamento | null = armazenamentoPadrao()): void {
  if (!vistos.length) return;
  const e = lerEstatisticas(s);
  e.recomecadas = [{ vistos: vistos.slice(0, LIMITE_VISTOS) }, ...(e.recomecadas ?? [])].slice(0, 2);
  try { s?.setItem(CHAVE_ESTATISTICAS, JSON.stringify(e)); } catch { /* sem espaço */ }
}

/** VIDA 72: as conversas e cenas com pessoas que esta vida mostrou, somadas às de antes (do mais antigo ao mais novo). */
export function conversasVistas72(v: Vida, antes: string[] = v.pessoas72?.antes ?? []): string[] {
  const g = v.pessoas72, desta = [...new Set([...Object.values(g?.conv ?? {}).flat(), ...Object.values(g?.fez ?? {}).flat().map(x => x.r), ...(g?.rec ?? [])])], ja = new Set(desta);
  return [...antes.filter(x => !ja.has(x)), ...desta].slice(-LIMITE_CONVERSAS72);
}
const LIMITE_CONVERSAS72 = 900;
/** Quem termina ou recomeça uma vida leva para a próxima o que já conversou: lá, o inédito vem primeiro. */
export function registrarConversas72(v: Vida, s: Armazenamento | null = armazenamentoPadrao()): void {
  const e = lerEstatisticas(s), l = conversasVistas72(v, e.conversas72);
  if (!l.length) return;
  e.conversas72 = l;
  try { s?.setItem(CHAVE_ESTATISTICAS, JSON.stringify(e)); } catch { /* sem espaço */ }
}

/** VIDA 76: o que esta vida leu (frases e situações) passa para a próxima deste aparelho. */
export function registrarLidos76(v: Vida, s: Armazenamento | null = armazenamentoPadrao()): void {
  const e = lerEstatisticas(s), l = lidosParaAProxima76(v, e.lidos76 ?? v.lidos76?.antes);
  if (!l.length) return;
  e.lidos76 = l;
  try { s?.setItem(CHAVE_ESTATISTICAS, JSON.stringify(e)); } catch { /* sem espaço */ }
}

export interface Estatisticas {
  /** VIDA 76: as frases e situações já lidas em todas as vidas deste aparelho (chaves curtas). */
  lidos76?: string[];
  /** VIDA 72: o que já se conversou em todas as vidas deste aparelho (ids). */
  conversas72?: string[];
  vidasJogadas: number;
  totalAnosVividos: number;
  maiorIdade: number;
  maiorPatrimonio: number;
  historico: VidaPassada[];
  /** REWORK 11 · EVT-11.1: o que as vidas recomeçadas (abandonadas) viram — só para a memória entre vidas (até 2). */
  recomecadas?: { vistos: string[] }[];
  /** VIDA 70: as peças que as Vidas Desafio cumpridas liberaram neste aparelho (`dados/desafios70`). */
  desbloqueios?: string[];
  /** VIDA 76: as conquistas feitas neste aparelho (`dados76/conquistas76`). */
  conquistas76?: Conquistadas76;
}

/** VIDA 76: guarda as conquistas novas (a primeira vez é a que fica). */
export function registrarConquistas76(ids: readonly string[], de: Feita76, s: Armazenamento | null = armazenamentoPadrao()): void {
  const e = lerEstatisticas(s), xs: Conquistadas76 = { ...e.conquistas76 };
  for (const id of ids) xs[id] ??= { ...de };
  const ok = conquistadasValidas76(xs);
  if (!ok) return;
  try { s?.setItem(CHAVE_ESTATISTICAS, JSON.stringify({ ...e, conquistas76: ok })); } catch { /* sem espaço */ }
}

/** VIDA 70: libera uma peça (uma vez só). */
export function registrarDesbloqueio70(peca: string, s: Armazenamento | null = armazenamentoPadrao()): void {
  const e = lerEstatisticas(s);
  const xs = pecasValidas70([...(e.desbloqueios ?? []), peca]);
  if (xs.length === (e.desbloqueios?.length ?? 0)) return;
  try { s?.setItem(CHAVE_ESTATISTICAS, JSON.stringify({ ...e, desbloqueios: xs })); } catch { /* sem espaço */ }
}

export function lerEstatisticas(s: Armazenamento | null = armazenamentoPadrao()): Estatisticas {
  const vazio: Estatisticas = { vidasJogadas: 0, totalAnosVividos: 0, maiorIdade: 0, maiorPatrimonio: 0, historico: [] };
  try {
    const bruto = s?.getItem(CHAVE_ESTATISTICAS);
    if (!bruto) return vazio;
    const d = JSON.parse(bruto);
    const c76 = conquistadasValidas76(d.conquistas76);
    return {
      ...(c76 ? { conquistas76: c76 } : {}),
      vidasJogadas: num(d.vidasJogadas, 0, 0, 1e9),
      totalAnosVividos: num(d.totalAnosVividos, 0, 0, 1e9),
      maiorIdade: num(d.maiorIdade, 0, 0, 200),
      maiorPatrimonio: num(d.maiorPatrimonio, 0, -1e12, 1e12),
      ...(pecasValidas70(d.desbloqueios).length ? { desbloqueios: pecasValidas70(d.desbloqueios) } : {}),
      ...(Array.isArray(d.recomecadas) ? { recomecadas: d.recomecadas.filter((x: { vistos?: unknown }) => x && Array.isArray(x.vistos)).slice(0, 2).map((x: { vistos: unknown[] }) => ({ vistos: x.vistos.filter((y): y is string => typeof y === 'string').slice(0, LIMITE_VISTOS) })) } : {}),
      ...(Array.isArray(d.conversas72) ? { conversas72: d.conversas72.filter((y: unknown): y is string => typeof y === 'string').slice(-LIMITE_CONVERSAS72) } : {}),
      ...(Array.isArray(d.lidos76) ? { lidos76: d.lidos76.filter((y: unknown): y is string => typeof y === 'string').slice(-LIMITE_LIDOS76) } : {}),
      historico: Array.isArray(d.historico) ? d.historico.slice(0, 50).map((x: VidaPassada) => (x && Array.isArray(x.vistos) ? { ...x, vistos: x.vistos.filter(y => typeof y === 'string').slice(0, LIMITE_VISTOS) } : x)) : Array.isArray(d.historicoVidas)
        ? d.historicoVidas.slice(0, 50).map((x: Antigo) => ({ id: String(x.id), nome: String(x.nome), idadeMorte: num(x.idadeMorte, 0, 0, 200), lugar: `${x.cidade}, ${x.estado}`, profissao: String(x.profissao ?? ''), patrimonio: num(x.patrimonio, 0, -1e12, 1e12), causa: String(x.causaMorte ?? ''), ano: 0 }))
        : []
    };
  } catch {
    return vazio;
  }
}

export function registrarVidaPassada(p: VidaPassada, s: Armazenamento | null = armazenamentoPadrao()): void {
  const e = lerEstatisticas(s);
  e.vidasJogadas += 1;
  e.totalAnosVividos += p.idadeMorte;
  e.maiorIdade = Math.max(e.maiorIdade, p.idadeMorte);
  e.maiorPatrimonio = Math.max(e.maiorPatrimonio, p.patrimonio);
  // REWORK 10.5 · EVT-05: a memória do que se viveu fica só nas três vidas mais recentes (o resto do histórico, sem ela).
  e.historico = [p, ...e.historico].slice(0, 50).map((x, k) => (k < 3 || !x.vistos ? x : { ...x, vistos: undefined }));
  // A vida recomeçada mais antiga sai da memória quando uma vida termina (fica só a mais recente, se houver).
  if (e.recomecadas?.length) e.recomecadas = e.recomecadas.slice(0, 1);
  try { s?.setItem(CHAVE_ESTATISTICAS, JSON.stringify(e)); } catch { /* sem espaço */ }
}

/* ================================================================== REWORK 4 */

const ehTexto = (x: unknown) => typeof x === 'string';
const opcional = (x: unknown, ok: (y: unknown) => boolean) => x === undefined || ok(x);
const listaDe = (x: unknown, ok: (y: Record<string, unknown>) => boolean) => Array.isArray(x) && x.every(y => !!y && typeof y === 'object' && ok(y as Record<string, unknown>));
const numeros = (x: unknown) => !!x && typeof x === 'object' && Object.values(x as object).every(finito);

/** Os campos novos do REWORK 4 (todos opcionais): identidade, áreas da carreira, conhecimento, rede, formação, bens. */
function validarVidaVivida(d: Record<string, unknown>): string | null {
  const eu = d.eu as Record<string, unknown>;
  if (!opcional(eu.ancestralidade, numeros) || !opcional(eu.tradicao, ehTexto) || !opcional(eu.semente, ehTexto)) return 'Identidade inválida.';
  const t = d.trabalho as Record<string, unknown>;
  if (!opcional(t.areas, x => listaDe(x, f => ehTexto(f.oficio) && ehTexto(f.area) && finito(f.tInicio) && opcional(f.tFim, finito)))) return 'Áreas da carreira inválidas.';
  for (const e of [t.atual, ...((t.historico as unknown[]) ?? [])] as (Record<string, unknown> | undefined)[]) if (e && !opcional(e.orgId, ehTexto)) return 'Organização do emprego inválida.';
  if (!opcional(d.organizacoes, x => !!x && typeof x === 'object' && Object.values(x as object).every((o: Record<string, unknown>) => ehTexto(o.id) && ehTexto(o.nome) && ehTexto(o.setor) && ehTexto(o.municipioId)))) return 'Organizações inválidas.';
  for (const vin of Object.values(d.vinculos as Record<string, Record<string, unknown>>)) {
    if (!opcional(vin.sabe, x => listaDe(x, s => ehTexto(s.k) && finito(s.t) && ehTexto(s.v)))) return 'Conhecimento sobre pessoa inválido.';
    if (!opcional(vin.digital, x => !!x && typeof x === 'object' && Object.values(x as object).every(y => typeof y === 'boolean' || finito(y) || y === undefined))) return 'Contato digital inválido.';
  }
  if (!opcional(d.lidos76, x => { const l = x as Record<string, unknown>; return !!x && typeof x === 'object' && Array.isArray(l.aqui) && l.aqui.every(ehTexto) && opcional(l.antes, y => Array.isArray(y) && y.every(ehTexto)); })) return 'Memória de leitura inválida.';
  // VIDA 72: listas de ids e índices; o que vier torto não abre a ficha com texto quebrado.
  if (!opcional(d.pessoas72, x => {
    const g = x as Record<string, unknown>, porPessoa = (y: unknown, ok: (z: unknown) => boolean) => opcional(y, m => !!m && typeof m === 'object' && Object.values(m as object).every(ok));
    return !!x && typeof x === 'object' && porPessoa(g.conv, l => Array.isArray(l) && l.every(ehTexto)) && opcional(g.rec, l => Array.isArray(l) && l.every(ehTexto)) && opcional(g.antes, l => Array.isArray(l) && l.every(ehTexto))
      && porPessoa(g.mem, l => listaDe(l, m => ehTexto(m.r) && Array.isArray(m.c) && m.c.every(finito) && finito(m.t))) && porPessoa(g.fez, l => listaDe(l, m => ehTexto(m.r) && finito(m.k) && finito(m.t)))
      && opcional(g.vis, l => listaDe(l, m => ehTexto(m.p) && ehTexto(m.r))) && opcional(g.ent, l => listaDe(l, m => ehTexto(m.r) && ehTexto(m.a) && ehTexto(m.b) && finito(m.t)))
      && porPessoa(g.cost, m => !!m && ehTexto((m as Record<string, unknown>).c)) && opcional(g.ab, m => !!m && ehTexto((m as Record<string, unknown>).p) && ehTexto((m as Record<string, unknown>).r) && Array.isArray((m as Record<string, unknown>).c));
  })) return 'Relações inválidas.';
  if (!opcional(d.presentes711, x => !!x && typeof x === 'object' && ['feitas', 'ditos', 'recebidos'].every(k => Array.isArray((x as Record<string, unknown>)[k])) && listaDe((x as Record<string, unknown>).dados, g => ehTexto(g.para) && ehTexto(g.nome) && finito(g.t) && finito(g.valor)))) return 'Presentes inválidos.';
  for (const p of Object.values(d.pessoas as Record<string, Record<string, unknown>>)) {
    if (!opcional(p.ancestralidade, numeros) || !opcional(p.tradicao, ehTexto)) return 'Identidade de pessoa inválida.';
    if (!opcional(p.ganhou, x => listaDe(x, g => ehTexto(g.coisaId) && finito(g.t)))) return 'Presentes inválidos.';
  }
  const redes = d.redes as { contas?: Record<string, Record<string, unknown>> } | undefined;
  if (redes !== undefined && (typeof redes !== 'object' || !redes.contas || typeof redes.contas !== 'object'
    || Object.values(redes.contas).some(c => !ehTexto(c.plataforma) || !ehTexto(c.arroba) || !finito(c.seguidores) || !finito(c.credibilidade) || !finito(c.tCriada)
      || !listaDe(c.publicacoes, x => ehTexto(x.id) && finito(x.t) && ehTexto(x.tema) && ehTexto(x.texto) && finito(x.alcance))
      // FIX pós-REWORK 4 (opcionais): engajamento, verificação, suspensão, toxicidade, totais, celebridades, quem descobriu.
      || ![c.engajamento, c.verificada, c.pedidoVerificacao, c.recusaVerificacao, c.suspensaAte, c.advertencias, c.toxicidade, c.monetizada, c.comprados, c.apagada].every(x => x === undefined || finito(x))
      || !opcional(c.selo, x => x === 'pago')
      || !opcional(c.totais, x => !!x && typeof x === 'object' && Object.values(x as object).every(finito))
      || !opcional(c.celebridades, x => Array.isArray(x) && x.every(ehTexto)) || !opcional(c.descobriram, x => Array.isArray(x) && x.every(ehTexto))
      || !opcional(c.ecos, x => Array.isArray(x) && x.length <= 6 && x.every(ehTexto))))) return 'Rede social inválida.';
  const mente = d.mente as Record<string, unknown>;
  if (!opcional(mente.estresseAlto, x => !!x && finito((x as Record<string, unknown>).anos) && finito((x as Record<string, unknown>).t))) return 'Estresse inválido.';
  const edu = d.educacao as Record<string, unknown>;
  if (!opcional(edu.trajetoria, x => listaDe(x, m => finito(m.t) && finito(m.idade) && ehTexto(m.instituicao) && ehTexto(m.tipo) && ehTexto(m.texto)))) return 'História da formação inválida.';
  const fin = d.financas as Record<string, unknown>;
  if (!opcional(fin.coisas, x => listaDe(x, c => opcional(c.cor, ehTexto) && opcional(c.acabamento, ehTexto)))) return 'Coisas inválidas.';
  if (!listaDe(fin.bens, b => opcional(b.cor, ehTexto) && opcional(b.corNome, ehTexto))) return 'Bens inválidos.';
  if (!listaDe(d.biografia, e => opcional(e.fato, f => !!f && typeof f === 'object' && ehTexto((f as Record<string, unknown>).tipo) && typeof (f as Record<string, unknown>).dados === 'object'))) return 'Linha da Vida inválida.';
  return null;
}

/* ====================================================== FIX pós-playtest humano */

/** Os campos novos do FIX pós-playtest humano (todos opcionais): a escola técnica, a genética, o corpo adquirido, as
 *  cenas recentes de cada relação, o interesse romântico declarado. */
function validarPlaytestHumano(d: Record<string, unknown>): string | null {
  const edu = d.educacao as Record<string, unknown>;
  const b = edu.basica as Record<string, unknown> | undefined;
  if (b && !opcional(b.integradoInst, ehTexto)) return 'Escola técnica inválida.';
  const textos = (x: unknown) => !!x && typeof x === 'object' && Object.values(x as object).every(y => y === undefined || typeof y === 'string' || typeof y === 'boolean' || finito(y));
  const eu = d.eu as Record<string, unknown>;
  if (!opcional(eu.genes, textos)) return 'Genética inválida.';
  if (!opcional(eu.procedimentos, x => listaDe(x, q => ehTexto(q.id) && finito(q.t) && ehTexto(q.resultado)))) return 'Procedimentos inválidos.';
  for (const p of Object.values(d.pessoas as Record<string, Record<string, unknown>>)) if (!opcional(p.genes, textos)) return 'Genética de pessoa inválida.';
  for (const vin of Object.values(d.vinculos as Record<string, Record<string, unknown>>)) {
    if (!opcional(vin.cenas, x => Array.isArray(x) && x.length <= 8 && x.every(ehTexto))) return 'Cenas da relação inválidas.';
  }
  return null;
}

/**
 * REWORK 5 — o que é novo é opcional (saves antigos seguem válidos, sem migração): a pena jogável, a fuga, a experiência
 * do ano, a transferência com taxa, os totais da carreira esportiva, os filhos do amigo. Quando existe, tem forma.
 */
function validarRework5(d: Record<string, unknown>): string | null {
  const j = d.justica as Record<string, unknown> | undefined;
  const pr = j?.prisao as Record<string, unknown> | undefined;
  if (pr) {
    for (const k of ['penaMeses', 'disciplina', 'remidos', 'tPendente', 'assistencia', 'preparouSaida']) if (!opcional(pr[k], finito)) return 'Pena inválida.';
    if (!opcional(pr.faccao, x => x === 'dentro' || x === 'recusou')) return 'Pena inválida.';
    if (!opcional(pr.pendente, x => x === 'faccao' || x === 'briga' || x === 'motim')) return 'Pena inválida.';
  }
  const f = j?.foragido as Record<string, unknown> | undefined;
  if (f !== undefined && (typeof f !== 'object' || !finito(f.t) || !finito(f.restante))) return 'Fuga inválida.';
  const t = d.trabalho as Record<string, unknown>;
  const ea = t.expAno as Record<string, unknown> | undefined;
  if (ea !== undefined && (typeof ea !== 'object' || !finito(ea.ano) || typeof ea.m !== 'object' || !Object.values(ea.m as object).every(finito))) return 'Experiência do ano inválida.';
  const es = (d.caminhos as Record<string, unknown>)?.esporte as Record<string, unknown> | undefined;
  if (es) {
    const tot = es.totais as Record<string, unknown> | undefined;
    if (tot !== undefined && (typeof tot !== 'object' || !['temporadas', 'partidas', 'gols', 'assistencias', 'minutos'].every(k => finito(tot[k])))) return 'Totais da carreira inválidos.';
    if (!opcional(es.transferencias, x => listaDe(x, q => finito(q.t) && ehTexto(q.de) && ehTexto(q.para) && finito(q.taxa)))) return 'Transferências inválidas.';
  }
  for (const p of Object.values(d.pessoas as Record<string, Record<string, unknown>>)) if (!opcional(p.nFilhos, finito)) return 'Pessoa inválida.';
  return null;
}

/* ============================================================ REWORK 7.5 */

/**
 * Os campos novos do REWORK 7.5 (todos opcionais na v20): a consequência de uma entrada da Linha da Vida e de uma
 * decisão aberta (`segue`), o tamanho inicial e a reativação de um luto, quem ajudou quem num marco (`de`). Saves sem
 * eles abrem como antes.
 */
function validarRework75(d: Record<string, unknown>): string | null {
  if (Array.isArray(d.biografia) && (d.biografia as Record<string, unknown>[]).some(e => !e || !opcional(e.segue, ehTexto))) return 'Linha da Vida inválida.';
  const m = d.momento as Record<string, unknown> | null | undefined;
  if (m && !opcional(m.segue, ehTexto)) return 'Decisão inválida.';
  if (Array.isArray(d.luto) && (d.luto as Record<string, unknown>[]).some(l => !l || !opcional(l.inicial, finito) || !opcional(l.reativado, finito))) return 'Luto inválido.';
  for (const vin of Object.values((d.vinculos ?? {}) as Record<string, Record<string, unknown>>)) {
    if (Array.isArray(vin?.historia) && (vin.historia as Record<string, unknown>[]).some(h => !h || !opcional(h.de, x => x === 'eu' || x === 'ela' || x === 'juntos'))) return 'Vínculo com história inválida.';
  }
  return null;
}

/**
 * REWORK 7.5 — ao abrir uma vida salva antes: a idade com que alguém morreu, nos textos já escritos, passa a ser a
 * de `tMorte` (o motor contava até o fim do ano: "morreu aos 76" na história de vocês, "aos 75" na ficha). Só se
 * corrige o número quando ele é exatamente o do erro (um a mais que a idade verdadeira) — nada mais é reescrito.
 */
/**
 * REWORK 9.7 · NPC-02: os irmãos de partida não sabiam de quem eram filhos (`genitores`): a herança real os deixava de
 * fora e a história de saúde da família não chegava a eles. Ganham os pais da vida — os mesmos do jogador.
 */
export function normalizarRework97(v: Vida): void {
  const pais = Object.entries(v.vinculos ?? {}).filter(([, x]) => x.parentesco === 'mae' || x.parentesco === 'pai').map(([id]) => id).filter(id => v.pessoas?.[id]);
  if (!pais.length) return;
  for (const [id, x] of Object.entries(v.vinculos ?? {})) {
    const p = v.pessoas?.[id];
    if (x.parentesco === 'irmao' && p && !p.genitores?.length) p.genitores = [...pais];
  }
}

/**
 * REWORK 10.6 · CAR-15: a vida salva com a mesma carreira artística em duas fichas (o ator principal e o ator conhecido
 * em paralelo, cada um com a sua renda) abre com uma só — o degrau mais alto, desde o início mais antigo; a outra ficha
 * vai para o histórico. Nada do currículo some. (A agenda com dois compromissos no mesmo horário se reconcilia no ano
 * seguinte, dita na Linha da Vida — `agenda.reconciliarObrigacoes`; até lá, a agenda mostra o conflito com as saídas.)
 */
export function normalizarRework106(v: Vida): void {
  if (v.trabalho?.atual && v.trabalho.paralela) unificarCarreiraArtistica(v);
  // A formação dos parentes de partida guardada pelo id do curso ('eng_civil') vira o nome, como em todo o resto.
  for (const p of Object.values(v.pessoas ?? {})) { if (!p.formacao || CURSOS.some(c => c.nome === p.formacao)) continue; const c = CURSOS.find(x => x.id === p.formacao); if (c) p.formacao = c.nome; }
}

/**
 * REWORK 11 · Fase H: (1) o vínculo de fora DENTRO de um acordo aberto era gravado como caso escondido (`secreto`): vira
 * `paralelo` (consentido, à vista). (2) O noivado vira estado do romance (`Romance.noivado`); o fato `noivado_<id>` que
 * sobreviveu a um casamento ou a um término (o bug antigo) é apagado. Idempotente; nada mais muda.
 */
export function normalizarRework11Relacoes(v: Vida): void {
  igualarTrisal69(v); // VIDA 69: o trisal das vidas de antes ganha os papéis iguais
  const vins = Object.values(v.vinculos ?? {});
  const principal = vins.find(x => x.romance && ['namoro', 'morando_junto', 'casamento'].includes(x.romance.estagio) && !x.romance.secreto && !x.romance.paralelo && v.pessoas?.[x.pessoaId]?.vivo);
  if (principal?.romance?.acordo === 'aberto' || principal?.romance?.acordo === 'poliamor') {
    for (const x of vins) if (x !== principal && x.romance?.secreto && x.romance.estagio !== 'ex') { delete x.romance.secreto; x.romance.paralelo = true; }
  }
  for (const k of Object.keys(v.fatos ?? {})) {
    if (!k.startsWith('noivado_')) continue;
    const rom = v.vinculos?.[k.slice('noivado_'.length)]?.romance;
    if (!rom || rom.estagio === 'casamento' || rom.estagio === 'ex') { delete v.fatos[k]; if (rom) delete rom.noivado; continue; }
    rom.noivado ??= { t: v.fatos[k] };
  }
}

/**
 * REWORK 11 · Fase C (esportes) — as vidas salvas antes: (1) cada temporada ganha o país em que foi jogada (pelo clube
 * no catálogo; senão, o do clube de agora) — a liga certa no histórico depois de transferências entre países; (2) cada
 * taxa de transferência, o país do comprador (a moeda); (3) o atleta que estava sem clube (o contrato acabou, nenhuma
 * renovação) ganha a marca explícita de "sem clube" com o último clube. Só campos opcionais; nada é reescrito.
 */
export function normalizarRework11Esportes(v: Vida): void {
  const cs = [v.caminhos?.esporte, ...(v.caminhos?.carreirasEsportivas ?? [])].filter((x): x is NonNullable<typeof x> => !!x);
  for (const e of cs) {
    const aqui = existeMunicipio(e.municipioId) ? paisDaCidade(e.municipioId) : 'BR';
    for (const t of e.temporadas ?? []) {
      if (t.pais) continue;
      const c = e.modalidade === 'futebol' ? clubePorNome(t.clube, aqui) : undefined;
      t.pais = c ? paisDaCidade(c.cidade) : aqui;
    }
    for (const x of e.transferencias ?? []) { if (x.pais) continue; const c = clubePorNome(x.para, aqui); x.pais = c ? paisDaCidade(c.cidade) : aqui; }
    const atleta = !!v.trabalho?.atual && OCUPACOES_DE_ATLETA.includes(v.trabalho.atual.ocupacaoId);
    if (e === v.caminhos.esporte && e.fase === 'profissional' && !atleta && !e.ultimoClube && v.fatos?.['esp_sem_clube'] !== undefined) e.ultimoClube = { clube: e.clube, municipioId: e.municipioId, nivel: e.nivel, ate: v.fatos['esp_sem_clube'] };
  }
}

/**
 * REWORK 11 · ATR-01: o ator salvo com o "salário" de palco (a temporada que virava salário, até milhões por ano) abre
 * com o salário dos trabalhos miúdos (com teto na tabela do lugar); o cachê de cada produção segue sendo a renda. O
 * último ano de palco do ator (sem grupo de teatro ativo) não vira "shows e apresentações" por fora.
 */
export function normalizarRework11Artes(v: Vida): void {
  const t = v.trabalho;
  if (!t) return;
  for (const e of [t.atual, t.paralela]) {
    const oc = e ? ocupacaoOuNula(e.ocupacaoId) : undefined;
    if (!e || !oc || oc.trilha !== 'cena' || !v.moradia) continue;
    const teto = tetoDosTrabalhosMiudos(v, oc) * (e === t.paralela ? FATOR_PARALELA : 1);
    if (e.salario > teto) e.salario = Math.round(teto / 10) * 10;
  }
  const atuaSemGrupo = [t.atual, t.paralela].some(e => e && ocupacaoOuNula(e.ocupacaoId)?.trilha === 'cena') && !(v.caminhos?.arte?.ativo && v.caminhos.arte.linguagem === 'teatro');
  if (atuaSemGrupo && v.caminhos?.palco?.linguagem === 'teatro') delete v.caminhos.palco;
}

export function normalizarRework75(v: Vida): void {
  for (const p of Object.values(v.pessoas ?? {})) {
    if (p.vivo || p.tMorte === undefined) continue;
    const certa = Math.floor((p.tMorte - p.tNasc) / 12);
    const errada = `aos ${certa + 1} anos`;
    const vin = v.vinculos?.[p.id];
    if (vin) for (const h of vin.historia) if (h.tipo === 'perda' && h.texto === `Morreu, ${errada}.`) h.texto = `Morreu, aos ${certa} anos.`;
    for (const e of v.biografia ?? []) {
      if (e.evento?.pessoaId !== p.id || (e.evento.tipo !== 'morte' && e.evento.tipo !== 'viuvez')) continue;
      if (e.texto.includes(errada) && !e.texto.includes(`aos ${certa} anos`)) e.texto = e.texto.replace(errada, `aos ${certa} anos`);
    }
  }
}

/**
 * REWORK 11.5 — as vidas salvas antes: (1) o envolvimento ganha o ramo da sua categoria (com a prática dos anos que já
 * tinha) e as fichas dos contatos que já existiam (`submundo.normalizarSubmundo`); (2) a fila do ano perde o que não
 * existe mais no catálogo. Só campos opcionais; nada é reescrito. Idempotente.
 */
export function normalizarRework115(v: Vida): void {
  normalizarSubmundo(v);
  if (v.fila) { v.fila = v.fila.filter(x => conteudoPorId(x.id)?.tipo === 'decisao'); if (!v.fila.length) delete v.fila; }
}

/**
 * REWORK 12 — idempotente, só campos opcionais (o save continua v20): o índice do bairro dos imóveis já comprados
 * (pelo texto do bairro, como a oferta dizia), o veículo "guardado" na cidade onde a pessoa já mora volta a estar com
 * ela, o veículo principal que não existe mais é esquecido. Nada é apagado; nenhum valor é reescrito.
 */
/**
 * REWORK 12.2 — o que é próprio do ramo de cada empresa (o cardápio, os quartos, as obras, os animais) nasce do estado
 * que a empresa já tinha (o bem-estar do zoológico, a conservação do acervo), sempre igual para a mesma empresa: ler
 * duas vezes não muda nada. Nada sai: os campos antigos ficam (e passam a ser lidos do acervo). Bens comprados antes
 * (os itens de estilo) já estavam no save — só não apareciam em Objetos; não há o que recuperar.
 */
/**
 * REWORK 12.25: o Submundo vivo num save antigo — a carreira (a prática geral sai da dos ramos), as organizações do caminho
 * passam a existir no mundo (o mesmo id e o mesmo nome: "o pessoal dos Soares" continua sendo o pessoal dos Soares), e os
 * estados que se contradiziam (largou o caminho, mas a frente seguia ativa; parou, mas "saindo") ficam coerentes.
 * Idempotente: nada é apagado, nada é reescrito duas vezes.
 */
export function normalizarRework125(v: Vida): void {
  const e = v.caminhos?.envolvimento;
  if (!e) return;
  garantirCarreira(e);
  if (e.parou !== undefined) {
    delete e.saindo;
    for (const s of Object.values(e.especializacoes ?? {})) if (s && s.largou === undefined) s.largou = e.parou;
  }
  garantirCidade(v);
}

/**
 * REWORK 12.3 · F1: os marcos de uma vez só passam a morar na pessoa. Num save antigo, eles saem do que a vida já registrou:
 * os fatos dos filhos (`palavra_<id>`, `passos_<id>`, `escola_<id>`), os acontecimentos da infância de quem é jogado, e —
 * para quem continua uma história (sucessão) já dentro da janela de um marco — o marco que a vida anterior pode ter narrado
 * (não há como saber: na dúvida, ele não se repete). Idempotente.
 */
const MARCOS_DE_FATO: [string, string][] = [['palavra_', 'primeira_palavra'], ['passos_', 'primeiros_passos'], ['escola_', 'primeiro_dia_de_aula']];
export function normalizarRework123(v: Vida): void {
  for (const [k, t] of Object.entries(v.fatos ?? {})) {
    const m = MARCOS_DE_FATO.find(([pre]) => k.startsWith(pre));
    const p = m ? v.pessoas[k.slice(m[0].length)] : undefined;
    if (m && p) (p.marcos ??= {})[m[1]] ??= t;
  }
  for (const [id, chave] of MARCOS_DA_INFANCIA) {
    const o = v.ocorrencias.find(x => x.id === id);
    if (o) (v.eu.marcos ??= {})[chave] ??= o.t;
  }
  const ultima = v.linhagem?.geracoes[v.linhagem.geracoes.length - 1];
  if (ultima) {
    const idadeNaSucessao = Math.floor((ultima.tMorte - v.eu.tNasc) / 12);
    for (const [, chave, desde] of MARCOS_DA_INFANCIA) if (idadeNaSucessao >= desde) (v.eu.marcos ??= {})[chave] ??= ultima.tMorte;
  }
}

/**
 * REWORK 12.35 · D6: o posto do ramo organizado (11.5) e o nível da organização (12.25) eram dois; agora o nível é a fonte
 * única. Num save antigo, quem subiu pelo ramo traz o posto para o nível (uma vez: o maior dos dois). Idempotente.
 */
/**
 * REWORK 12.4 — nada obrigatório (todos os campos novos são opcionais: o save continua v20). Na carga, os lugares dos
 * objetos são conferidos (um lugar que deixou de existir vira "em casa") e um objeto repetido por id fica uma vez só.
 */
export function normalizarRework124(v: Vida): void {
  normalizarLocais(v);
}

/**
 * HOTFIX 11.5.1 — nada obrigatório (campos novos opcionais: tabelas e histórico das ligas, o futebol do mundo, as
 * tatuagens, o modelo dos óculos e do chapéu). Na carga, o visual relê o que está em uso: quem já usava o Juliet ou o
 * chapéu de couro passa a ver o modelo desenhado, sem precisar trocar de peça.
 */
/**
 * VIDA 12.6 — as tatuagens antigas (só a parte grande) ganham a região precisa e o lugar dentro dela, sem apagar nada
 * (`sistemas/tatuagens.normalizarTatuagens`). Idempotente; nenhum campo obrigatório novo.
 */
/**
 * VIDA 23: o corpo de quem joga (a constituição, as marcas, os pelos) saneado ao abrir — campo estranho some, nada se
 * inventa: quem não tinha, continua sem (o corpo de antes, sem marcas).
 */
export function normalizarVida23(v: Vida): void {
  const vis = v.eu?.visual;
  if (!vis) return;
  if (vis.corpo23 !== undefined && !corpo23Valido(vis.corpo23)) delete vis.corpo23;
  if (vis.marcas23 !== undefined) { const m = marcasValidas(vis.marcas23); if (m) vis.marcas23 = m; else delete vis.marcas23; }
  if (vis.pelos23 !== undefined) { const p = Math.round(Number(vis.pelos23)); if (p >= 1 && p <= 3) vis.pelos23 = p; else delete vis.pelos23; }
  normalizarVida24(v);
}

/** VIDA 24: os campos novos só se conferem (nada é criado ao abrir: a composição nasce no primeiro ano jogado). */
export function normalizarVida24(v: Vida): void {
  const c = v.corpo, vis = v.eu?.visual;
  if (c?.composicao24 !== undefined && !composicaoValida(c.composicao24)) delete c.composicao24;
  if (c?.composicao24?.h && !Array.isArray(c.composicao24.h)) delete c.composicao24.h;
  if (c?.plano24 !== undefined) {
    const p = c.plano24;
    if (!p || typeof p !== 'object') delete c.plano24;
    else {
      if (p.objetivo && !(p.objetivo in OBJETIVOS24)) delete p.objetivo;
      if (p.regiao && !(p.regiao in REGIOES24)) delete p.regiao;
      if (p.alimentacao && !(p.alimentacao in ALIMENTACOES24)) delete p.alimentacao;
      if (!p.objetivo && !p.alimentacao) delete c.plano24;
    }
  }
  if (c?.nasc24 !== undefined && !['heranca', 'escolher', 'acaso'].includes(c.nasc24)) delete c.nasc24;
  if (vis?.pelos24 !== undefined) {
    const q = vis.pelos24;
    const regs = Array.isArray(q?.regioes) ? q.regioes.filter(x => x in REGIOES_DE_PELO24) : [];
    if (!q || !(q.metodo in METODOS24) || !regs.length || !Number.isFinite(q.desde)) delete vis.pelos24; else q.regioes = regs;
  }
  if (vis?.laser24 !== undefined) { const l = Array.isArray(vis.laser24) ? vis.laser24.filter(x => x in REGIOES_DE_PELO24) : []; if (l.length) vis.laser24 = l; else delete vis.laser24; }
}

export function normalizarVida126(v: Vida): void {
  normalizarTatuagens(v);
}

export function normalizarHotfix1151(v: Vida): void {
  if (v.eu.estilo?.itens?.some(x => x.usando)) sincronizarVisual(v);
}

export function normalizarRework1235(v: Vida): void {
  const e = v.caminhos.envolvimento;
  const posto = e?.especializacoes?.organizado?.posto;
  // Uma vez só: depois do 12.35, o posto é espelho do nível (e o espelho é do último nível mexido — não volta a mandar).
  if (!e || !posto || e.postoUnificado) return;
  const rels = (e.organizacoes ?? []).filter(o => o.relacao === 'membro' && !o.propria && o.especialidade === 'organizado');
  const mudam = rels.filter(o => (o.nivel ?? 0) < posto - 1);
  if (!mudam.length) return;
  for (const o of mudam) o.nivel = posto - 1;
  e.postoUnificado = true;
}

export function normalizarRework122(v: Vida): void {
  for (const e of v.financas.empresas ?? []) if (e.estado !== 'encerrada') garantirSetor(v, e);
  if (v.pecasUnicas && !Object.keys(v.pecasUnicas).length) delete v.pecasUnicas;
}

export function normalizarRework12(v: Vida): void {
  const f = v.financas;
  for (const b of f.bens) {
    if (b.tipo === 'imovel' && b.indiceBairro === undefined && b.bairro) { const i = indiceDoBairro(b.bairro); if (i !== 1) b.indiceBairro = i; }
    if (b.tipo === 'veiculo' && b.local && b.local === v.moradia.municipioId) delete b.local;
  }
  if (f.veiculoPrincipal && !f.bens.some(b => b.id === f.veiculoPrincipal)) delete f.veiculoPrincipal;
  if (f.colecao && !f.colecao.length) delete f.colecao;
}
