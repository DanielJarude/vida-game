/**
 * VIDA 66 · "VER ONDE FOI": de qual lugar do jogo veio cada aviso guardado. O destino sai da própria ação (o tipo dela diz a
 * tela); quando a ação mora em mais de um lugar, ou o lugar deixou de existir nesta vida, não há destino, e não há botão.
 */
import type { Vida } from '../../../motor/tipos';
import type { Acao } from '../../../motor/acoes';
import { temCelular15 } from '../../../motor/v15/celular/celular15';
import { temAcesso } from '../../../motor/eras/base/contexto';
import { antesDasRedes66, meioDaVida } from '../../eras/epoca';
import { resolverDestino, rotuloDoLugar, type Aba, type Lugar } from '../../navegacao';

/** O que fica guardado com o aviso (opcional: os avisos antigos não têm). */
export interface Onde66 { lugar?: Lugar; pessoaId?: string }

const GARAGEM: Lugar = { area: 'vida', secao: 'pertences', patrimonio: 'garagem' };
const EMPRESAS: Lugar = { area: 'vida', secao: 'pertences', patrimonio: 'empresas', empresas: 'minhas' };
const COLECAO: Lugar = { area: 'vida', secao: 'pertences', patrimonio: 'colecao' };
const APARENCIA: Lugar = { area: 'voce', voce: 'aparencia' };
const TATUAGENS: Lugar = { ...APARENCIA, aparencia: 'tatuagens' };
const VEICULOS: Lugar = { area: 'vida', secao: 'compras', segmento: 'veiculos' };

const LUGAR: Partial<Record<Acao['tipo'], Lugar | Aba>> = {
  // Estudos
  matricular: 'faculdade', confirmar_matricula: 'estudos', trancar: 'estudos', destrancar: 'estudos', abandonar_curso: 'estudos', largar_escola: 'estudos', voltar_a_estudar: 'estudos',
  postura: 'estudos', enem: 'estudos', estudos129: 'estudos', objetivo_estudo: 'estudos',
  // Trabalho
  candidatar: 'vagas', pedir_demissao: 'trabalho', pedir_aumento: 'trabalho', horas_extras: 'trabalho', aposentar: 'minha_carreira', oficio: 'trabalho', oficio16: 'trabalho',
  tatica: 'trabalho', tecnico32: 'trabalho', politica: 'vida_publica', religiao16: 'outros_caminhos', esports25: 'outros_caminhos', submundo: 'submundo', crime: 'submundo',
  // Dinheiro e lugares
  investir: 'dinheiro', resgatar: 'dinheiro', amortizar: 'dinheiro', emprestimo: 'dinheiro', renegociar: 'dinheiro', renegociar_financiamento: 'dinheiro', estilo: 'dinheiro', plano_saude: 'dinheiro', justica14: 'dinheiro',
  aposta: 'apostas', aposta18: 'apostas', rural18: 'campo', agro19: 'campo', haras19: 'campo',
  mudar_cidade: 'cidade', migrar: 'cidade', voltar_pais: 'cidade', sair_de_casa: 'casa', trocar_moradia: 'casa', usar_casa: 'casa', em_casa: 'casa', cuidar_da_casa: 'casa', moveis14: 'casa',
  veiculo: GARAGEM, usar_veiculo: GARAGEM, comprar_veiculo: GARAGEM, cnh: VEICULOS, cnh_preparar: VEICULOS, cnh_prova: VEICULOS,
  comprar_imovel: { area: 'vida', secao: 'pertences', patrimonio: 'imoveis' }, imovel: { area: 'vida', secao: 'pertences', patrimonio: 'imoveis' },
  comprar_coisa: 'pertences', usar_coisa: 'pertences', vender_coisa: 'pertences', pedir_compra: 'compras',
  colecao_comprar: COLECAO, colecao_vender: COLECAO, colecao_ceder: COLECAO, colecao_servico: COLECAO, colecao_proposta: COLECAO,
  empresa: EMPRESAS, empresa_abrir: EMPRESAS, empresa_delegar: EMPRESAS, empresa129: EMPRESAS, fundar129: EMPRESAS, setor: EMPRESAS,
  // Semana
  rotina: 'semana', agenda: 'semana', deslocamento: 'semana', instrumento: 'atividades', luta26: 'corpo', encontro: 'gente', conhecer_alguem: 'gente', fazer_amizade: 'gente', rede: 'redes',
  // Eu
  cuidar: 'prontuario', parar_tratamento: 'prontuario', aparencia: APARENCIA, rosto14: APARENCIA, piercing14: APARENCIA, estetica: APARENCIA, comprar_item: APARENCIA, usar_item: APARENCIA,
  remover_tatuagem: TATUAGENS, retocar_tatuagem: TATUAGENS, ressignificar_tatuagem: TATUAGENS, compor_tatuagens: TATUAGENS, naturalizar: { area: 'voce', voce: 'mundo' }
};

const doCelular = (app: string): Lugar => ({ area: 'pessoas', celular: app });

/** O destino de uma ação, na hora em que ela acontece (`pessoaId`: a pessoa de quem o resultado fala). */
export function ondeFoi66(antes: Vida, a: Acao, pessoaId?: string): Onde66 | undefined {
  if (a.tipo === 'resgatar_e') return ondeFoi66(antes, a.acao, pessoaId);
  if (a.tipo === 'celular15') {
    const q = a.oque;
    if (q.op === 'responder') return { lugar: doCelular('mensagens') };
    if (q.op === 'escrever') return { lugar: doCelular('mensagens') };
    return q.op.startsWith('namoro') || q.op === 'curtir' ? { lugar: doCelular('namoro') } : undefined;
  }
  if (a.tipo === 'oportunidade') return { lugar: doCelular('email') };
  if (a.tipo === 'pessoa' || a.tipo === 'presentear' || a.tipo === 'memoria') return { pessoaId: a.pessoaId };
  if (a.tipo === 'usar_coisa' && a.pessoaId) return { pessoaId: a.pessoaId };
  if (a.tipo === 'rede' && 'pessoaId' in a.op) return { pessoaId: a.op.pessoaId };
  const d = LUGAR[a.tipo];
  if (d) return { lugar: typeof d === 'string' ? resolverDestino(d) : d };
  return pessoaId ? { pessoaId } : undefined;
}

/** O destino que ainda vale, com o nome dele; senão, nada (e a tela não mostra botão). */
export function ondeAinda66(v: Vida, onde: Onde66 | undefined): { rotulo: string; lugar?: Lugar; pessoaId?: string } | undefined {
  if (!onde || typeof onde !== 'object') return undefined;
  if (onde.pessoaId) {
    const p = v.pessoas[onde.pessoaId];
    return p && v.vinculos[onde.pessoaId] ? { rotulo: `Ficha de ${p.nome}`, pessoaId: onde.pessoaId } : undefined;
  }
  const l = onde.lugar;
  if (!l?.area) return undefined;
  if (l.celular) {
    if (!temCelular15(v) || v.justica?.prisao) return undefined;
    if (l.celular === 'email' && v.era && !temAcesso(v, 'email')) return undefined;
    if (l.celular === 'namoro' && v.era && (meioDaVida(v) !== 'smartphone' || !temAcesso(v, 'app_namoro'))) return undefined;
    const nome = l.celular === 'email' ? 'E-mail' : l.celular === 'namoro' ? 'Namoro' : l.celular === 'mensagens' ? 'Mensagens' : undefined;
    return nome ? { rotulo: `Celular · ${nome}`, lugar: l } : undefined;
  }
  if (l.aba === 'redes' && antesDasRedes66(v)) return undefined;
  // O que vem do navegador pode ter sido mexido: um lugar que o jogo não conhece não vira botão.
  try { return { rotulo: rotuloDoLugar(l), lugar: l }; } catch { return undefined; }
}
