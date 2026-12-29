/**
 * VIDA 76 · A CONFERÊNCIA DAS CONQUISTAS. Só lê a vida: nunca escreve nela, nunca sorteia. Cada prova responde pelo que
 * aconteceu de verdade. As que são uma passagem (sair do cadastro de devedores) olham a vida de antes e a de agora.
 */
import type { Vida } from '../tipos';
import type { Estatisticas } from '../save';
import { idade, vinculosVivos } from '../nucleo';
import { paisDaVida, paisNatal } from '../mundo/vida';
import { converterEntrePaises } from '../mundo/moeda';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { modeloVeiculo } from '../dados/bens';
import { DESAFIOS70 } from '../dados/desafios70';
import { anoDe } from '../tempo';
import { anosDeCasamento70, anosSemCrime70, aposentado70, casado70, casaPropria70, livrosPublicados70, nFilhos70, nNetos70, notoriedade70, paisesVisitados70, patrimonio70, temNegocio70 } from '../sistemas/verificar70';
import { CONQUISTAS76, type Conquistadas76 } from '../dados76/conquistas76';

/** O que se sabe do aparelho, fora da vida aberta. */
export interface Aparelho76 { vidasJogadas: number; totalAnosVividos: number; maiorIdade: number; maiorPatrimonio: number; desafios: number; cedo: boolean }

/** O aparelho pelo que as estatísticas dele dizem (o dinheiro de cada vida, em reais). */
export function aparelho76(e: Estatisticas): Aparelho76 {
  return {
    vidasJogadas: e.vidasJogadas, totalAnosVividos: e.totalAnosVividos, maiorIdade: e.maiorIdade, desafios: e.desbloqueios?.length ?? 0,
    maiorPatrimonio: Math.max(0, ...e.historico.map(x => (x.pais ? converterEntrePaises(x.patrimonio, x.pais, 'BR') : x.patrimonio))),
    cedo: e.historico.some(x => x.idadeMorte < 30)
  };
}

const palmares = (v: Vida) => v.caminhos.palmares ?? [];
const mundial = (x: { competicao: string; competicaoId?: string; texto: string }) => /mundial|copa do mundo/i.test(`${x.competicao} ${x.competicaoId ?? ''} ${x.texto}`);
const olimpica = (x: { competicao: string; competicaoId?: string; texto: string }) => /ol[ií]mp|jogos (multiesportivos )?mundiais/i.test(`${x.competicao} ${x.competicaoId ?? ''} ${x.texto}`);
const todasAsOcupacoes = (v: Vida) => [...(v.trabalho.atual ? [v.trabalho.atual] : []), ...v.trabalho.historico];
const anosDeEmpresa = (v: Vida) => Math.max(0, ...(v.financas.empresas ?? []).filter(e => e.estado !== 'encerrada' && e.papel !== 'investidor').map(e => (v.t - e.tInicio) / 12), v.caminhos.negocio && v.caminhos.negocio.estado !== 'fechado' ? (v.t - v.caminhos.negocio.tInicio) / 12 : 0);
const MILHAO = 1_000_000;
/** O patrimônio em reais (a vida conta na moeda do país onde está: um milhão de ienes não é o milhão). */
const emReais = (v: Vida) => converterEntrePaises(patrimonio70(v), paisDaVida(v), 'BR');

/** Pela fotografia de cada ano: teve bastante, ficou com menos que nada e juntou de novo. */
function reergueu(v: Vida): boolean {
  let teve = false, perdeu = false;
  for (const f of v.financas.historico) { const p = f.ativos - f.obrigacoes; if (!teve) teve = p >= MILHAO / 2; else if (!perdeu) perdeu = p <= 0; }
  return perdeu && patrimonio70(v) >= MILHAO / 2;
}

const PROVAS: Record<string, (v: Vida, a: Aparelho76, antes?: Vida) => boolean> = {
  primeira_vida: () => true,
  primeira_morte: (v, a) => !!v.morte || a.vidasJogadas >= 1,
  segunda_vida: (v, a) => !v.morte && a.vidasJogadas >= 1,
  cinco_vidas: (_v, a) => a.vidasJogadas >= 5,
  dez_vidas: (_v, a) => a.vidasJogadas >= 10,
  quinhentos_anos: (v, a) => a.totalAnosVividos + (v.morte ? 0 : idade(v)) >= 500,
  fora_do_brasil: v => paisNatal(v) !== 'BR',
  outra_epoca: v => !!v.era,
  dezoito: v => idade(v) >= 18,
  sessenta: v => idade(v) >= 60,
  oitenta: v => idade(v) >= 80,
  cem: v => idade(v) >= 100,
  cedo: v => !!v.morte && idade(v) < 30,
  namoro: v => Object.values(v.vinculos).some(x => !!x.romance && ['namoro', 'morando_junto', 'casamento'].includes(x.romance.estagio)),
  casar: v => casado70(v),
  filho: v => nFilhos70(v) > 0,
  adotar: v => Object.keys(v.fatos).some(k => k.startsWith('adotado_') && v.vinculos[k.slice(8)]?.parentesco === 'filho'),
  neto: v => nNetos70(v) > 0,
  bodas: v => anosDeCasamento70(v) >= 50,
  amizade: v => vinculosVivos(v).some(x => !x.p.especie && !x.vin.parentesco && (x.vin.estagio === 'amigo' || x.vin.estagio === 'amigo_proximo') && v.t - x.vin.tInicio >= 480),
  bicho: v => Object.values(v.pessoas).some(p => !!p.especie && !p.vivo && p.pet?.tutor !== 'familia' && v.vinculos[p.id]?.parentesco === 'pet' && p.pet?.fugiu === undefined),
  primeiro_emprego: v => todasAsOcupacoes(v).length > 0,
  faculdade: v => v.educacao.concluidos.some(x => ['superior', 'pos', 'mestrado', 'doutorado', 'residencia'].includes(x.nivel)),
  doutorado: v => v.educacao.concluidos.some(x => x.nivel === 'doutorado'),
  intercambio: v => !!v.intercambio71?.feitos.length,
  topo: v => todasAsOcupacoes(v).some(e => (ocupacaoOuNula(e.ocupacaoId)?.nivel ?? 0) >= 5),
  empresa: v => temNegocio70(v),
  empresa_vinte: v => anosDeEmpresa(v) >= 20,
  aposentar: v => aposentado70(v),
  casa_propria: v => idade(v) >= 18 && casaPropria70(v) && v.financas.bens.some(b => b.tipo === 'imovel'),
  primeiro_carro: v => v.financas.bens.some(b => { if (b.tipo !== 'veiculo') return false; const k = modeloVeiculo(b.modeloId)?.categoria; return k === undefined || k === 'carro'; }),
  milhao: v => emReais(v) >= MILHAO,
  cem_milhoes: v => emReais(v) >= 100 * MILHAO,
  nome_limpo: (v, _a, antes) => !!antes && antes.financas.negativado && !v.financas.negativado && !v.morte,
  virada: v => v.origem.classe === 'vulneravel' && !v.linhagem && emReais(v) >= MILHAO,
  medalha: v => palmares(v).some(x => /medalha de/i.test(x.texto) && olimpica(x)),
  mundial: v => palmares(v).some(x => mundial(x) && !olimpica(x) && (x.tipo === 'titulo' || (x.tipo === 'selecao' && /^Campe(ão|ã)/.test(x.texto)) || /medalha de ouro/i.test(x.texto))),
  filme: v => !!v.dir71 && v.dir71.feitos.length + v.dir71.curtas.length > 0,
  obra: v => livrosPublicados70(v) > 0 || (v.caminhos.obras ?? []).some(o => o.linguagem === 'musica' || o.linguagem === 'escrita'),
  fama: v => notoriedade70(v) >= 60,
  presidente: v => !!v.caminhos.politica?.presidencia?.governo || (v.caminhos.politica?.presidencia?.mandatos.length ?? 0) > 0,
  espaco: v => (v.astro53?.missoes ?? []).some(m => !m.abortada),
  cinco_paises: v => paisesVisitados70(v).length >= 5,
  vinte_paises: v => paisesVisitados70(v).length >= 20,
  morar_fora: v => (v.mundo?.migracoes ?? []).length > 0,
  pandemia: v => (v.mundo14?.eventos ?? []).some(e => e.tipo === 'pandemia' && !!e.mods && (e.ate ?? e.ano) < anoDe(v.t) && e.ano >= anoDe(v.eu.tNasc) && !v.morte),
  depois_da_prisao: v => !v.morte && !v.justica?.prisao && v.caminhos.marcas.some(m => m.tipo === 'saida_prisao' && v.t - m.t >= 60) && anosSemCrime70(v) >= 5,
  reerguer: v => reergueu(v),
  um_desafio: (_v, a) => a.desafios >= 1,
  todos_desafios: (_v, a) => a.desafios >= DESAFIOS70.length
};
/** As que falam do aparelho, não da vida: valem em qualquer uma. */
const DO_APARELHO = new Set(['primeira_vida', 'primeira_morte', 'segunda_vida', 'cinco_vidas', 'dez_vidas', 'quinhentos_anos', 'um_desafio', 'todos_desafios']);

/**
 * O que esta vida acabou de conquistar e o aparelho ainda não tinha. Numa Vida Desafio, só conta o que aconteceu jogando: a
 * mansão, os filhos e os sessenta anos com que ela começa não são conquista de ninguém.
 */
export function novasConquistas76(v: Vida, a: Aparelho76, ja: Conquistadas76 | undefined, antes?: Vida): string[] {
  const mesma = antes?.id === v.id ? antes : undefined;
  return CONQUISTAS76.filter(({ id }) => {
    if (ja?.[id]) return false;
    try {
      if (!PROVAS[id](v, a, mesma)) return false;
      return DO_APARELHO.has(id) || !v.desafio70 || (!!mesma && !PROVAS[id](mesma, a));
    } catch { return false; } // um save antigo sem o campo não derruba o jogo: a conquista só não sai
  }).map(x => x.id);
}

/** O que as vidas passadas deste aparelho já provam (quem jogava antes das conquistas não começa do zero). */
export function conquistasDoPassado76(a: Aparelho76): string[] {
  const ok: Record<string, boolean> = {
    primeira_vida: a.vidasJogadas >= 1, primeira_morte: a.vidasJogadas >= 1, segunda_vida: a.vidasJogadas >= 2, cinco_vidas: a.vidasJogadas >= 5, dez_vidas: a.vidasJogadas >= 10, quinhentos_anos: a.totalAnosVividos >= 500,
    dezoito: a.maiorIdade >= 18, sessenta: a.maiorIdade >= 60, oitenta: a.maiorIdade >= 80, cem: a.maiorIdade >= 100, cedo: a.cedo, milhao: a.maiorPatrimonio >= MILHAO, cem_milhoes: a.maiorPatrimonio >= 100 * MILHAO,
    um_desafio: a.desafios >= 1, todos_desafios: a.desafios >= DESAFIOS70.length
  };
  return CONQUISTAS76.filter(x => ok[x.id]).map(x => x.id);
}
