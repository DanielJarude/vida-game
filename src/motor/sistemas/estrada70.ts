/**
 * VIDA 70 · a estrada: quando a pessoa está na grande viagem, o que espera a volta. Folha (só lê a vida; não importa
 * `v70/`), porque o motor base (o conteúdo do ano, as ações, o orçamento) precisa saber disso.
 */
import type { Vida } from '../tipos';
import type { NaEstrada70 } from '../v70/viagem70';
import { bloqueio, type Veredito } from '../plausibilidade';
import { fora71 } from './fora71';

/** A viagem em curso (a que ainda não terminou, com você livre para estar nela). */
export const estrada70 = (v: Vida): NaEstrada70 | undefined => (v.viagem70?.atual && !v.justica?.prisao ? v.viagem70.atual : undefined);
/** Longe de casa: na grande viagem ou no ano de intercâmbio (VIDA 71). */
export const naEstrada70 = (v: Vida): boolean => !!estrada70(v) || !!fora71(v);

/** VIDA 71: as chaves foram entregues: até a volta, nenhuma casa (o endereço antigo só serve para procurar outro igual). */
export const semCasa70 = (v: Vida): boolean => estrada70(v)?.casa === 'entregar';

/** Do conteúdo do ano, só o que alcança quem está longe: as mortes, as perdas e os nascimentos. */
const CHEGA_LONGE: ReadonlySet<string> = new Set(['perda', 'morte', 'nascimento']);
export const cabeNaEstrada70 = (v: Vida, tema: string): boolean => !naEstrada70(v) || CHEGA_LONGE.has(tema);

/** O que pede estar em casa, na cidade ou no trabalho. */
const PEDEM_ESTAR_AQUI: ReadonlySet<string> = new Set([
  'sair_de_casa', 'trocar_moradia', 'voltar_pais', 'mudar_cidade', 'migrar', 'naturalizar', 'comprar_veiculo', 'comprar_imovel', 'veiculo', 'usar_veiculo',
  'usar_casa', 'adotar', 'adotar_pet', 'comprar_pet', 'levar_pet', 'entregar_pet', 'veterinario', 'pet65', 'cnh', 'cnh_preparar', 'cnh_prova', 'habilitacao',
  'enem', 'matricular', 'confirmar_matricula', 'destrancar', 'voltar_a_estudar', 'experiencia', 'abrir_negocio', 'empresa_abrir', 'fundar129', 'mei', 'candidatar',
  'oportunidade', 'voltar_mercado', 'rotina', 'encontro', 'conhecer_alguem', 'fazer_amizade', 'em_casa', 'cuidar', 'cuidar_da_casa', 'moveis14', 'comprar_coisa',
  'comprar_item', 'exotico_comprar', 'instalacao_comprar', 'colecao_comprar', 'paralelo', 'clandestino', 'submundo', 'crime', 'margem', 'facultativo', 'futsal14',
  'luta26', 'auto20', 'esports25', 'pet_ao_zoo', 'estetica', 'crianca'
]);
/**
 * VIDA 71: os clubes, a fama e a política. Nos primeiros (`SO_DE_LONGE`), quase tudo pede presença: a lista é o que ainda dá
 * para fazer de longe (sair, renunciar, escrever). Nos outros (`SO_AQUI`), quase tudo se resolve por telefone: a lista é o
 * que não dá.
 */
const l = (...x: string[]): ReadonlySet<string> => new Set(x);
const SO_DE_LONGE: Readonly<Record<string, ReadonlySet<string>>> = {
  atelie71: l('estilo'), torcida40: l('sair'), torcida404: l(), torcida41: l('advogado'), torcida51: l(), torcida54: l(), carnaval53: l('sair'), armas40: l('sair', 'postura'),
  socio41: l('sair', 'renunciar', 'recusar_convite', 'deixar_pasta'), semclube66: l('descer'), capitao66: l(), campanha43: l(), mandato41: l(),
  poder41: l('recusar_governo', 'deixar_governo', 'stf_recusar', 'stf_aposentar'), partido53: l('dividir_fundo', 'expulsar_infiel'),
  partido41: l('coletar_redes', 'passar_presidencia', 'expulsar', 'ficar', 'exilio', 'cautela')
};
const SO_AQUI: Readonly<Record<string, ReadonlySet<string>>> = {
  contratos57: l('aparecer'), reality70: l('inscrever', 'aceitar'), circo71: l('entrar'), humor71: l('comecar', 'subir', 'estrada'), chef71: l('comecar', 'abrir'),
  turma71: l('comecar', 'aluno', 'caso', 'jeito', 'jogo', 'espetaculo', 'recital'), forno71: l('comecar', 'aluno', 'fornada', 'sabado', 'provar'),
  escritorio71: l('pegar', 'passo', 'mesa')
};
const OQUE_SO_AQUI: Readonly<Record<string, ReadonlySet<string>>> = {
  visibilidade: l('evento', 'projeto', 'politica'), alianca: l('formar', 'cumprir'),
  politica: l('aproximar', 'filiar', 'indicacao', 'comunidade', 'negociar', 'candidatura', 'trocar_partido', 'bases', 'propostas', 'paz_partido', 'cargo', 'governo129', 'reforma4')
};
const pedePresenca71 = (a: { tipo: string; oque?: unknown }, op?: { o?: string; acao?: string }): boolean => {
  if (a.tipo !== 'personalizar') return !!OQUE_SO_AQUI[a.tipo]?.has(String(a.oque));
  const longe = SO_DE_LONGE[op?.o ?? ''];
  return longe ? !longe.has(op?.acao ?? '') : !!SO_AQUI[op?.o ?? '']?.has(op?.acao ?? '');
};
/** Os convites da agenda pública que cabem num telefonema (o resto pede estar lá). */
export const CONVITES_DE_LONGE71: ReadonlySet<string> = l('jornal', 'podcast', 'radio', 'economica');

const OPS_AQUI: ReadonlySet<string> = new Set(['usar_comodo', 'reforma_externa', 'passear', 'voluntariar', 'bico', 'casa70', 'festa70', 'cultural']);
export function bloqueioDaEstrada70(v: Vida, a: { tipo: string; op?: unknown; oque?: unknown }): Veredito | undefined {
  if (!naEstrada70(v)) return undefined;
  const op = a.op as { o?: string; acao?: string } | undefined;
  const aqui = PEDEM_ESTAR_AQUI.has(a.tipo) || (a.tipo === 'personalizar' && !!op?.o && (OPS_AQUI.has(op.o) || (op.o === 'viagem57' && op.acao === 'ir'))) || pedePresenca71(a, op);
  return aqui ? bloqueio('incompativel', fora71(v) ? 'Você está fora, no intercâmbio: isso espera a volta.' : 'Você está na estrada: isso espera a volta.') : undefined;
}

/** Com quem ficou, da estrada só cabe telefonar e escrever. */
const POR_TELEFONE: ReadonlySet<string> = new Set(['conversar', 'desabafar', 'desculpas', 'contar_verdade', 'ligar', 'ligar_par', 'chamado_sim', 'chamado_nao', 'reconciliar', 'apoiar', 'aconselhar', 'ex_conversar', 'ex_filhos', 'terminar', 'duvidas', 'afastar', 'perguntar_vida', 'agradecer_professor', 'futuro_casal', 'dinheiro_casal', 'carinho']);
export function interacaoNaEstrada70(v: Vida, id: string, interacao: string): Veredito | undefined {
  const f = fora71(v);
  if (f) return f.gente.includes(id) || POR_TELEFONE.has(interacao) ? undefined : bloqueio('incompativel', 'De tão longe, só por telefone ou por carta.');
  const e = estrada70(v);
  if (!e || e.quem.includes(id) || POR_TELEFONE.has(interacao)) return undefined;
  return bloqueio('incompativel', 'Da estrada, só por telefone ou por carta.');
}
