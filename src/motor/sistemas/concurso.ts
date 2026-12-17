/**
 * Concurso público: um PROCESSO, não um clique.
 *
 *   EDITAL     os concursos abrem em anos diferentes (a prefeitura quase todo
 *              ano; a Receita, de tempos em tempos). Não dá para prestar o que
 *              não abriu.
 *   PREPARO    meses de estudo acumulados (a rotina "Estudar para concurso",
 *              em ritmo leve, firme ou de concurseiro). Esfria quando para.
 *   PROVA      a chance depende de quanto preparo o cargo pede, das matérias
 *              que ele cobra (português e raciocínio para tribunal; exatas
 *              para fiscal), da concorrência — e um pouco de sorte no dia.
 *              Polícias e Forças Armadas têm teste físico.
 *   RESULTADO  aprovado nas vagas (nomeação), aprovado fora delas (cadastro
 *              reserva: pode ser chamado depois) ou reprovado — com a
 *              distância dita em palavras. Reprovar não fecha a porta.
 */

import { nomeDaMateria } from '../mundo/materias';
import { paisDaVida, perfilDaVida } from '../mundo/vida';
import type { Rng } from '../rng';
import { clamp, hashMisturado } from '../rng';
import type { FocoConcurso, Vida } from '../tipos';
import type { Ocupacao } from '../dados/ocupacoes';
import { OCUPACOES, existeNoPais, ocupacao } from '../dados/ocupacoes';
import { escrever, idade, marcarFato } from '../nucleo';
import { municipio } from '../dados/lugares';
import { habilidade } from './frentes';
import { marcar } from './marcas';
import { nomeOcupacao } from './trabalho';
import { anoDe } from '../tempo';
import { flex, ge } from '../texto';
import { registrarDevolutiva } from './devolutivas';
import { abalar } from './abalo';

const NOME_DA_PROVA: Record<string, string> = { exatas: 'matemática e raciocínio lógico', get linguagens() { return nomeDaMateria('linguagens'); }, humanas: 'conhecimentos gerais e legislação', ciencias: 'conhecimentos específicos', idiomas: 'língua estrangeira', musica: 'a prova prática' };

interface PerfilConcurso {
  /** Meses de estudo sério que a aprovação costuma pedir. */
  preparo: number;
  /** Teto de chance para quem está bem preparado (concorrência). */
  teto: number;
  /** Chance de abrir edital num ano. */
  frequencia: number;
  /** Matérias que pesam. */
  materias: ('exatas' | 'linguagens' | 'humanas' | 'ciencias' | 'musica')[];
  /** Esfera (para dizer quem abriu). */
  esfera: 'municipal' | 'estadual' | 'federal';
}

const PERFIS: Record<string, PerfilConcurso> = {
  agente_saude: { preparo: 5, teto: 0.22, frequencia: 0.4, materias: ['linguagens'], esfera: 'municipal' },
  guarda_municipal: { preparo: 8, teto: 0.15, frequencia: 0.3, materias: ['linguagens', 'humanas'], esfera: 'municipal' },
  tecnico_publico: { preparo: 14, teto: 0.12, frequencia: 0.6, materias: ['linguagens', 'exatas'], esfera: 'municipal' },
  escriturario_banco: { preparo: 16, teto: 0.1, frequencia: 0.35, materias: ['linguagens', 'exatas'], esfera: 'federal' },
  professor_concursado: { preparo: 14, teto: 0.16, frequencia: 0.5, materias: ['linguagens', 'humanas'], esfera: 'estadual' },
  aluno_pm: { preparo: 12, teto: 0.18, frequencia: 0.4, materias: ['linguagens', 'humanas'], esfera: 'estadual' },
  aluno_policia: { preparo: 10, teto: 0.2, frequencia: 0.45, materias: ['linguagens', 'humanas'], esfera: 'estadual' },
  aluno_bombeiro: { preparo: 14, teto: 0.14, frequencia: 0.3, materias: ['linguagens', 'exatas'], esfera: 'estadual' },
  aluno_sargento: { preparo: 16, teto: 0.14, frequencia: 1, materias: ['linguagens', 'exatas', 'humanas'], esfera: 'federal' },
  cadete: { preparo: 26, teto: 0.07, frequencia: 1, materias: ['exatas', 'linguagens'], esfera: 'federal' },
  policial_civil: { preparo: 20, teto: 0.12, frequencia: 0.25, materias: ['linguagens', 'humanas'], esfera: 'estadual' },
  analista_judiciario: { preparo: 30, teto: 0.1, frequencia: 0.3, materias: ['linguagens', 'humanas'], esfera: 'federal' },
  delegado: { preparo: 40, teto: 0.07, frequencia: 0.2, materias: ['linguagens', 'humanas'], esfera: 'estadual' },
  auditor_fiscal: { preparo: 48, teto: 0.06, frequencia: 0.15, materias: ['exatas', 'linguagens'], esfera: 'federal' },
  professor_univ: { preparo: 14, teto: 0.22, frequencia: 0.3, materias: ['linguagens'], esfera: 'federal' },
  musico_orquestra: { preparo: 6, teto: 0.25, frequencia: 0.12, materias: ['musica'], esfera: 'estadual' },
  professor_substituto: { preparo: 3, teto: 0.45, frequencia: 0.8, materias: ['linguagens'], esfera: 'estadual' },
  pesquisador_instituto: { preparo: 12, teto: 0.14, frequencia: 0.2, materias: ['ciencias', 'linguagens'], esfera: 'federal' },
  policial_penal: { preparo: 10, teto: 0.18, frequencia: 0.35, materias: ['linguagens', 'humanas'], esfera: 'estadual' },
  perito_criminal: { preparo: 26, teto: 0.09, frequencia: 0.2, materias: ['ciencias', 'exatas', 'linguagens'], esfera: 'estadual' },
  policial_rodoviario: { preparo: 24, teto: 0.08, frequencia: 0.2, materias: ['linguagens', 'humanas', 'exatas'], esfera: 'federal' },
  aluno_oficial_pm: { preparo: 22, teto: 0.09, frequencia: 0.3, materias: ['linguagens', 'humanas'], esfera: 'estadual' },
  aluno_oficial_tecnico: { preparo: 18, teto: 0.12, frequencia: 0.8, materias: ['ciencias', 'linguagens'], esfera: 'federal' },
  // VIDA 54: as carreiras da Justiça — os concursos mais duros do país (preparo longo, poucas vagas, edital a cada dois ou três anos).
  juiz_formacao: { preparo: 60, teto: 0.04, frequencia: 0.35, materias: ['linguagens', 'humanas'], esfera: 'estadual' },
  promotor_formacao: { preparo: 55, teto: 0.045, frequencia: 0.35, materias: ['linguagens', 'humanas'], esfera: 'estadual' },
  defensor_formacao: { preparo: 45, teto: 0.06, frequencia: 0.3, materias: ['linguagens', 'humanas'], esfera: 'estadual' }
};

/**
 * VIDA 54 · a Defensoria Pública está na Constituição desde 1988 (art. 134), mas cada estado a criou num ano: São Paulo
 * em 2006 (LC 988), Santa Catarina em 2012 (LC 575), Paraná em 2011 e Goiás em 2005 (as datas mais tardias, onde as
 * fontes divergem); os demais, o jogo trata como existentes desde 1990 [abstração]. Antes disso, não há concurso.
 */
const DEFENSORIA_DESDE: Record<string, number> = { SP: 2006, SC: 2012, PR: 2011, GO: 2005 };
export const defensoriaDesde = (uf: string) => DEFENSORIA_DESDE[uf] ?? 1990;
/** Os meses de atividade jurídica (EC 45/2004): a advocacia, o tribunal, a delegacia, a própria carreira da Justiça. */
const TRILHAS_JURIDICAS = ['direito', 'judiciario', 'policia_civil', 'magistratura', 'ministerio_publico', 'defensoria'];
export const atividadeJuridicaDe = (v: Vida) => TRILHAS_JURIDICAS.reduce((s, t) => s + (t === 'policia_civil' ? 0 : v.trabalho.experiencia[t] ?? 0), 0) + (v.trabalho.atual?.ocupacaoId === 'delegado' ? v.trabalho.experiencia.policia_civil ?? 0 : 0);

const PADRAO: PerfilConcurso = { preparo: 10, teto: 0.35, frequencia: 0.3, materias: ['linguagens'], esfera: 'estadual' };
import { propor } from './compromissos';
import { pesoDaProducao } from './academia';

export const perfilConcurso = (id: string) => PERFIS[id] ?? PADRAO;


/** O edital deste cargo está aberto neste ano, para quem mora aqui? (Estável: o mundo, não a pessoa.) */
export function editalAberto(v: Vida, oc: Ocupacao): boolean {
  if (!oc.concurso) return false;
  // Onde o serviço público não entra por concurso de provas (o perfil do país), não há edital.
  if (!perfilDaVida(v).trabalho.concurso) return false;
  if (!existeNoPais(oc, paisDaVida(v))) return false;
  const p = perfilConcurso(oc.id);
  const m = municipio(v.moradia.municipioId);
  if (oc.trilha === 'defensoria' && !oc.foraDe && anoDe(v.t) < defensoriaDesde(m.uf)) return false;
  // O edital federal é do país onde se mora (no Brasil, a chave de sempre: 'BR').
  const onde = p.esfera === 'municipal' ? m.id : p.esfera === 'estadual' ? m.uf : paisDaVida(v);
  // REWORK 9.7: com a mistura final — sem ela, o ano no fim da chave quase não mudava o número (edital aberto 10 anos seguidos).
  return hashMisturado(`edital:${oc.id}:${onde}:${anoDe(v.t)}`) < p.frequencia;
}

/**
 * REWORK 12.3 · E10.3/E10.4: o EDITAL do ano — quantas vagas e quantos se inscreveram (estável: o mesmo cargo, no mesmo
 * lugar e ano, tem o mesmo edital). A concorrência muda de um ano para outro: o edital com mais vagas por inscrito é mais
 * fácil (nunca garantido); o muito disputado, mais difícil (nunca impossível). Seleção simplificada (prova de títulos,
 * contrato temporário) é "processo seletivo", não concurso de carreira.
 */
export interface Edital { vagas: number; inscritos: number; porVaga: number; esfera: PerfilConcurso['esfera']; modalidade: 'concurso' | 'processo_seletivo'; fator: number }
const SELETIVOS = new Set(['professor_substituto', 'agente_saude']);
export function editalDe(v: Vida, oc: Ocupacao): Edital {
  const p = perfilConcurso(oc.id);
  const m = municipio(v.moradia.municipioId);
  const onde = p.esfera === 'municipal' ? m.id : p.esfera === 'estadual' ? m.uf : paisDaVida(v);
  const h = (k: string) => hashMisturado(`edital:${k}:${oc.id}:${onde}:${anoDe(v.t)}`);
  const vagas = Math.max(1, Math.round((p.esfera === 'municipal' ? 4 + h('v') * 40 : p.esfera === 'estadual' ? 20 + h('v') * 300 : 40 + h('v') * 900) * (p.teto >= 0.2 ? 1.5 : 1)));
  // A concorrência de referência do cargo sai do teto (o cargo muito disputado tem muita gente por vaga); a do ano varia.
  const base = Math.round(9 / p.teto);
  const porVaga = Math.max(2, Math.round(base * (0.55 + h('c') * 1.1)));
  const fator = clamp(Math.sqrt(base / porVaga), 0.72, 1.35);
  return { vagas, inscritos: vagas * porVaga, porVaga, esfera: p.esfera, modalidade: SELETIVOS.has(oc.id) ? 'processo_seletivo' : 'concurso', fator };
}
export const NOME_DA_ESFERA = { municipal: 'municipal', estadual: 'estadual', federal: 'federal' } as const;

/** Editais abertos agora (para a interface dizer "saiu o edital"). */
export function editaisAbertos(v: Vida): Ocupacao[] {
  return OCUPACOES.filter(oc => oc.concurso && editalAberto(v, oc));
}

/* ------------------------------------------------------------- Foco */

/** A área de cada edital (o que o estudo dirigido cobre). */
export const FOCO_DO_CARGO: Record<string, FocoConcurso> = {
  juiz_formacao: 'administrativo', promotor_formacao: 'administrativo', defensor_formacao: 'administrativo',
  aluno_pm: 'policial', aluno_policia: 'policial', aluno_bombeiro: 'policial', aluno_sargento: 'policial', cadete: 'policial', policial_civil: 'policial', delegado: 'policial',
  policial_penal: 'policial', perito_criminal: 'policial', policial_rodoviario: 'policial', aluno_oficial_pm: 'policial', aluno_oficial_tecnico: 'policial', guarda_municipal: 'policial',
  tecnico_publico: 'administrativo', analista_judiciario: 'administrativo', auditor_fiscal: 'fiscal', escriturario_banco: 'bancario',
  professor_concursado: 'educacao', professor_substituto: 'educacao', agente_saude: 'saude', professor_univ: 'academico', pesquisador_instituto: 'academico'
};

export const NOME_FOCO: Record<FocoConcurso, string> = {
  policial: 'carreiras policiais e militares', administrativo: 'prefeitura e tribunais', fiscal: 'área fiscal (Receita)', bancario: 'bancos públicos',
  educacao: 'magistério público', saude: 'saúde pública', academico: 'universidade e pesquisa'
};

/**
 * O que a vida já traz para cada área: anos de farda contam no edital de
 * polícia (a rotina, a legislação, o teste físico); o Direito conta no de
 * tribunal e de delegado; Contábeis e Economia, no fiscal; a estrada no
 * banco, no bancário. Não é atalho: é a mesma coisa que um examinador vê.
 */
const TRAJETORIA_DO_FOCO: Record<FocoConcurso, { trilhas: string[]; areas: string[]; rotulo: string }> = {
  policial: { trilhas: ['pm', 'pm_oficial', 'policia', 'bombeiro', 'guarda', 'penal', 'vigilancia', 'exercito_praca', 'exercito_sargento', 'exercito_oficial', 'policia_civil', 'pericia', 'federal', 'inteligencia'], areas: ['direito'], rotulo: 'farda' },
  administrativo: { trilhas: ['publico', 'judiciario', 'administrativo'], areas: ['direito', 'administracao'], rotulo: 'serviço público' },
  fiscal: { trilhas: ['contabil', 'financas', 'fiscal'], areas: ['contabilidade', 'economia', 'direito'], rotulo: 'contas' },
  bancario: { trilhas: ['financas', 'administrativo', 'atendimento'], areas: ['economia', 'administracao', 'contabilidade'], rotulo: 'banco' },
  educacao: { trilhas: ['educacao', 'ensino_tecnico', 'idiomas'], areas: ['educacao', 'letras'], rotulo: 'sala de aula' },
  saude: { trilhas: ['saude_publica', 'enfermagem', 'cuidado'], areas: ['enfermagem'], rotulo: 'saúde' },
  academico: { trilhas: ['academia', 'pesquisa', 'docencia_superior'], areas: [], rotulo: 'pesquisa' }
};

/** O que a biografia soma a este edital, em meses equivalentes de estudo — e dito em palavras. */
export function trajetoriaParaConcurso(v: Vida, oc: Ocupacao): { meses: number; motivos: string[] } {
  const foco = FOCO_DO_CARGO[oc.id];
  if (!foco) return { meses: 0, motivos: [] };
  const t = TRAJETORIA_DO_FOCO[foco];
  const motivos: string[] = [];
  let meses = 0;
  const anos = t.trilhas.reduce((s, x) => s + (v.trabalho.experiencia[x] ?? 0), 0) / 12;
  if (anos >= 2) {
    const m = Math.min(18, Math.round(anos * 1.5));
    meses += m;
    const atual = v.trabalho.atual && t.trilhas.includes(ocupacao(v.trabalho.atual.ocupacaoId).trilha) ? nomeOcupacao(v, ocupacao(v.trabalho.atual.ocupacaoId)) : undefined;
    // Anos de vigilância privada são segurança, não farda: o texto diz de onde a estrada veio.
    const maior = t.trilhas.reduce((a, x) => ((v.trabalho.experiencia[x] ?? 0) > (v.trabalho.experiencia[a] ?? 0) ? x : a), t.trilhas[0]);
    const rotulo = foco === 'policial' && maior === 'vigilancia' ? 'segurança privada' : t.rotulo;
    motivos.push(atual ? `Seus ${Math.floor(anos)} anos de ${rotulo}, hoje como ${atual}, contam: a rotina e a matéria da prova não são novidade.` : `Os ${Math.floor(anos)} anos de ${rotulo} contam: boa parte da matéria você já viveu.`);
  }
  // Concurso acadêmico (universidade, instituto): a prova de títulos pesa — o doutorado, o mestrado, a produção.
  if (foco === 'academico') {
    const tem = (n: string) => v.educacao.concluidos.some(c => c.nivel === n);
    if (tem('doutorado')) { meses += 12; motivos.push('O doutorado é o título que esse concurso mais pesa: conta como boa parte do preparo.'); }
    else if (tem('mestrado')) { meses += 5; motivos.push('O mestrado conta na prova de títulos; o doutorado contaria bem mais.'); }
    const prod = pesoDaProducao(v);
    if (prod >= 0.1) { meses += Math.round(prod * 10); motivos.push('A produção (artigos, orientações, projetos) soma na prova de títulos.'); }
  }
  const formacao = v.educacao.concluidos.find(c => t.areas.includes(c.area) && ['superior', 'pos', 'mestrado', 'doutorado'].includes(c.nivel));
  if (formacao) { meses += 8; motivos.push(`${formacao.nivel === 'superior' ? `A formação em ${formacao.nome}` : `${formacao.nivel === 'pos' ? 'A' : 'O'} ${formacao.nome.charAt(0).toLowerCase()}${formacao.nome.slice(1)}`} pesa a favor: é o conteúdo específico deste edital.`); }
  if (oc.forma && v.corpo.forma >= oc.forma + 10) motivos.push('O preparo físico está acima do que o teste pede.');
  else if (oc.forma && v.corpo.forma < oc.forma) motivos.push('O teste físico ainda não passaria: corrida e academia entram no preparo.');
  return { meses, motivos };
}

/** O preparo efetivo para um cargo: meses de estudo (dirigido ou não), as matérias, e o que a vida já traz. */
export function preparoPara(v: Vida, oc: Ocupacao): number {
  const p = perfilConcurso(oc.id);
  const c = v.caminhos.concurso;
  const materias = p.materias.map(d => habilidade(v, d)).reduce((s, x) => s + x, 0) / p.materias.length;
  const foco = FOCO_DO_CARGO[oc.id];
  // Estudo dirigido para esta área rende mais que o geral; o geral rende o de sempre; o dirigido para outra área, pouco mais da metade.
  const noFoco = c.foco && foco === c.foco ? Math.min(c.meses, c.mesesFoco ?? 0) : 0;
  const resto = c.meses - noFoco;
  const fator = !c.foco || c.foco === foco ? 1 : 0.65;
  const estudo = noFoco * 1.15 + resto * fator;
  // Matéria boa rende o estudo; matéria fraca come o estudo.
  return estudo * (0.55 + materias / 110) + Math.max(0, materias - 55) / 4 + trajetoriaParaConcurso(v, oc).meses;
}

/** Chance de aprovação (0..1). Sem preparo, quase nenhuma. Com todo o preparo, ainda há concorrência. */
export function chanceNoConcurso(v: Vida, oc: Ocupacao): number {
  const p = perfilConcurso(oc.id);
  const prep = preparoPara(v, oc);
  const x = (prep - p.preparo) / Math.max(4, p.preparo * 0.45);
  const curva = 1 / (1 + Math.exp(-x * 1.6));
  // Quem traz estrada da área passa mais vezes das etapas que não são prova (título, físico, investigação social).
  const teto = tetoDoConcurso(v, oc);
  let c = 0.01 + (teto - 0.01) * curva;
  // REWORK 12.3 · E10.3: a concorrência deste edital (mais gente por vaga, menos chance — dentro de limites).
  if (oc.concurso && editalAberto(v, oc)) c *= editalDe(v, oc).fator;
  if (oc.id === 'musico_orquestra') c = clamp(0.01 + (habilidade(v, 'musica') - 76) / 40, 0.01, p.teto);
  return clamp(c, 0.01, Math.min(0.6, teto * 1.35));
}

/**
 * O teto (a concorrência): nem o mais preparado passa sempre. Quem traz
 * estrada da área passa mais das etapas que não são prova; no concurso
 * acadêmico, o doutor disputa numa faixa acima (o título está no preparo E
 * aqui — é dito na leitura, não escondido depois da conta).
 */
export function tetoDoConcurso(v: Vida, oc: Ocupacao): number {
  const p = perfilConcurso(oc.id);
  const doutor = FOCO_DO_CARGO[oc.id] === 'academico' && v.educacao.concluidos.some(x => x.nivel === 'doutorado');
  return p.teto + (trajetoriaParaConcurso(v, oc).meses >= 12 ? 0.04 : 0) + (doutor ? 0.06 : 0);
}

/** Em que ponto está o preparo para um edital, do jeito que a vida fala (0 sem preparo … 4 muito competitivo). */
export const PALAVRA_PREPARO = ['sem preparo', 'começando', 'em construção', 'competitivo', 'muito competitivo'] as const;

export function nivelDoPreparo(v: Vida, oc: Ocupacao): number {
  const p = perfilConcurso(oc.id);
  const r = preparoPara(v, oc) / p.preparo;
  return r < 0.3 ? 0 : r < 0.65 ? 1 : r < 0.95 ? 2 : r < 1.3 ? 3 : 4;
}

export interface LeituraPreparo {
  nivel: number;
  palavra: string;
  /** A frase principal. */
  frase: string;
  /** O que pesa (a favor e contra), em palavras. */
  fatores: string[];
  /** Comparação com a última vez que tentou este edital (ou um da mesma área). */
  desde?: string;
}

/** A leitura completa: onde está, o que pesa, o que mudou desde a última tentativa. */
export function lerPreparo(v: Vida, oc: Ocupacao): LeituraPreparo {
  const p = perfilConcurso(oc.id);
  const nivel = nivelDoPreparo(v, oc);
  const c = v.caminhos.concurso;
  const foco = FOCO_DO_CARGO[oc.id];
  const fatores: string[] = [];
  if (foco && c.foco === foco && (c.mesesFoco ?? 0) >= 6) fatores.push(`O estudo está dirigido para ${NOME_FOCO[foco]}: rende mais aqui.`);
  else if (foco && c.foco && c.foco !== foco) fatores.push(`O estudo está dirigido para ${NOME_FOCO[c.foco]}; este edital cobra outra coisa — o preparo rende bem menos.`);
  else if (c.meses >= 6 && foco) fatores.push(`Estudo geral: serve, mas dirigir para ${NOME_FOCO[foco]} renderia mais.`);
  fatores.push(...trajetoriaParaConcurso(v, oc).motivos);
  const fraca = [...p.materias].sort((a, b) => habilidade(v, a) - habilidade(v, b))[0];
  if (fraca && habilidade(v, fraca) < 50) fatores.push(`A matéria mais fraca é ${NOME_DA_PROVA[fraca] ?? fraca}: é onde o estudo mais falta.`);
  const teto = tetoDoConcurso(v, oc);
  const disputa = teto <= 0.1 ? ' Mesmo bem preparado, a maioria não passa: é um dos editais mais disputados.' : teto <= 0.16 ? ' A concorrência é grande: costuma levar mais de uma tentativa.' : foco === 'academico' ? ' São poucas vagas por área: mesmo bem preparado, pode levar mais de uma tentativa.' : '';
  const frase = nivel === 0 ? 'Sem preparo, é quase um bilhete de loteria.'
    : nivel === 1 ? 'O estudo começou, mas ainda falta bastante para a nota de corte.'
      : nivel === 2 ? 'Preparo em construção: perto do que esse concurso costuma pedir.'
        : nivel === 3 ? `Preparo competitivo para ${nomeOcupacao(v, oc)}.${disputa}`
          : `Preparo muito competitivo: está entre os mais preparados.${disputa}`;
  const antes = [...v.caminhos.devolutivas].reverse().find(d => d.tipo === 'concurso' && d.nivel !== undefined && (d.ocupacaoId === oc.id || (foco && FOCO_DO_CARGO[d.ocupacaoId ?? ''] === foco)));
  const desde = antes ? (antes.nivel! < nivel ? `Desde a última tentativa (${anoDe(antes.t)}), o preparo subiu de "${PALAVRA_PREPARO[antes.nivel!]}" para "${PALAVRA_PREPARO[nivel]}".` : antes.nivel! > nivel ? `Desde a última tentativa (${anoDe(antes.t)}), o preparo esfriou: era "${PALAVRA_PREPARO[antes.nivel!]}", agora "${PALAVRA_PREPARO[nivel]}".` : `Desde a última tentativa (${anoDe(antes.t)}), o preparo segue "${PALAVRA_PREPARO[nivel]}".`) : undefined;
  return { nivel, palavra: PALAVRA_PREPARO[nivel], frase, fatores, desde };
}

/** Palavras para o preparo (a frase curta de antes, agora com o que pesa). */
export function leituraDoPreparo(v: Vida, oc: Ocupacao): string {
  const l = lerPreparo(v, oc);
  return [l.frase, l.fatores[0]].filter(Boolean).join(' ');
}

/** Mudar a direção do estudo: o que já se estudou não some, mas passa a render menos para a área nova. */
export function dirigirEstudo(v: Vida, foco: FocoConcurso | undefined): void {
  const c = v.caminhos.concurso;
  if (c.foco === foco) return;
  c.foco = foco;
  c.mesesFoco = 0;
}

/* ------------------------------------------------------------- Inscrição */

export function inscrever(v: Vida, oc: Ocupacao): void {
  const c = v.caminhos.concurso;
  // Voltar a tentar depois de reprovar é comportamento: persistência.
  if (c.tentativas > c.aprovacoes && c.ultimaTentativa !== undefined) marcarFato(v, 'persistiu_concurso');
  const ed = editalDe(v, oc);
  v.trabalho.candidaturas.push({ id: `c${v.seq++}`, ocupacaoId: oc.id, tInicio: v.t, tResultado: v.t + 6, chance: chanceNoConcurso(v, oc), concurso: true, edital: { vagas: ed.vagas, inscritos: ed.inscritos } });
  escrever(v, { texto: `Inscreveu-se no ${ed.modalidade === 'processo_seletivo' ? 'processo seletivo' : 'concurso'} para ${nomeOcupacao(v, oc)} (${ed.vagas} ${ed.vagas === 1 ? 'vaga' : 'vagas'}, uns ${ed.inscritos.toLocaleString('pt-BR')} inscritos).`, relevancia: 'tecnico', tema: 'trabalho', escolha: true });
}

/* ------------------------------------------------------------- O ano */

export function processarConcursos(v: Vida, r: Rng): void {
  const c = v.caminhos.concurso;
  // O preparo esfria sem estudo.
  if (!v.rotinas.some(x => x.id === 'estudar_concurso') && c.meses > 0) { c.meses = Math.max(0, Math.round(c.meses * 0.85 - 2)); if (c.mesesFoco) c.mesesFoco = Math.min(c.meses, Math.max(0, Math.round(c.mesesFoco * 0.85 - 2))); }

  for (const cand of [...v.trabalho.candidaturas]) {
    if (cand.tResultado > v.t) continue;
    v.trabalho.candidaturas = v.trabalho.candidaturas.filter(x => x.id !== cand.id);
    const oc = ocupacao(cand.ocupacaoId);
    c.tentativas += 1;
    c.ultimaTentativa = v.t;
    // A chance é a do dia da prova (o preparo até lá conta).
    const chance = Math.max(cand.chance, chanceNoConcurso(v, oc));
    const tentativas = (v.fatos[`concurso_${oc.id}`] ?? 0) + 1;
    if (oc.forma && v.corpo.forma < oc.forma) {
      v.fatos[`concurso_${oc.id}`] = tentativas;
      escrever(v, { texto: `Passou na prova escrita para ${nomeOcupacao(v, oc)}, mas não no teste físico.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
      registrarDevolutiva(v, { tipo: 'concurso', titulo: `Concurso para ${nomeOcupacao(v, oc)}`, passou: false, perto: true, falta: 'fisico', ocupacaoId: oc.id, nivel: nivelDoPreparo(v, oc), texto: 'A prova escrita passou; o teste físico, não. O estudo estava lá — falta o corpo: corrida e academia, com tempo, resolvem.' });
      marcar(v, 'reprovacao', `${flex(ge(v), 'Reprovado', 'Reprovada', 'Reprovade')} no teste físico: ${nomeOcupacao(v, oc)}.`, 1, { ocupacaoId: oc.id });
      continue;
    }
    const sorte = r.next();
    // REWORK 12.3 · E10.4: a classificação — a posição sai do mesmo sorteio (dentro das vagas, na reserva, ou fora).
    const ed = cand.edital;
    const posicao = ed ? (sorte < chance ? Math.max(1, Math.ceil(ed.vagas * sorte / chance)) : sorte < chance * 1.6 ? ed.vagas + Math.max(1, Math.ceil(ed.vagas * (sorte - chance) / (chance * 0.6))) : Math.min(ed.inscritos, ed.vagas * 2 + Math.ceil((ed.inscritos - ed.vagas * 2) * (sorte - chance * 1.6) / Math.max(0.01, 1 - chance * 1.6)))) : undefined;
    const lugar = ed && posicao ? ` (${posicao}º lugar, para ${ed.vagas} ${ed.vagas === 1 ? 'vaga' : 'vagas'})` : '';
    if (sorte < chance) {
      c.aprovacoes += 1;
      escrever(v, { texto: `${flex(ge(v), 'Aprovado', 'Aprovada', 'Aprovade')} no concurso para ${nomeOcupacao(v, oc)}${lugar}${tentativas > 1 ? `, na ${tentativas}ª tentativa` : ''}. Falta a convocação e a posse.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
      // Aprovado não é empossado: se houver o que largar (um emprego, a base, o negócio), a posse é escolha.
      propor(v, r, { tipo: 'emprego', ocupacaoId: oc.id, via: 'concurso' });
      continue;
    }
    v.fatos[`concurso_${oc.id}`] = tentativas;
    if (sorte < chance * 1.6 && !c.reserva) {
      c.reserva = { ocupacaoId: oc.id, tAte: v.t + 24, ...(ed && posicao ? { posicao, vagas: ed.vagas } : {}) };
      escrever(v, { texto: `${flex(ge(v), 'Aprovado', 'Aprovada', 'Aprovade')} no concurso para ${nomeOcupacao(v, oc)}, mas fora das vagas${lugar}: ficou no cadastro reserva.`, relevancia: 'biografia', tema: 'trabalho' });
      marcar(v, 'reprovacao', `Cadastro reserva: ${nomeOcupacao(v, oc)}.`, 2, { ocupacaoId: oc.id });
      continue;
    }
    const perto = sorte < chance * 2.5 && chance > 0.1;
    escrever(v, {
      texto: tentativas === 1
        ? `Não passou no concurso para ${nomeOcupacao(v, oc)}${lugar ? lugar.replace(' (', ' (ficou em ') : ''}${perto ? ' — a poucas questões da nota de corte' : ''}.`
        : `Mais uma reprovação no concurso para ${nomeOcupacao(v, oc)} — a ${tentativas}ª${perto ? ', agora mais perto' : ''}.`,
      relevancia: tentativas === 1 || tentativas % 3 === 0 || perto ? 'cotidiano' : 'tecnico', tema: 'trabalho', tom: 'ruim'
    });
    marcar(v, 'reprovacao', `${flex(ge(v), 'Reprovado', 'Reprovada', 'Reprovade')} no concurso para ${nomeOcupacao(v, oc)} (${tentativas}ª vez).`, 1, { ocupacaoId: oc.id });
    // O resultado vem com a nota: dá para saber o que pesou.
    const p = perfilConcurso(oc.id);
    const fraca = [...p.materias].sort((a, b) => habilidade(v, a) - habilidade(v, b))[0];
    const falta = preparoPara(v, oc) < p.preparo ? 'preparo' : 'concorrencia';
    const nomeFraca = fraca ? NOME_DA_PROVA[fraca] ?? fraca : undefined;
    const leitura = lerPreparo(v, oc);
    const trajetoria = trajetoriaParaConcurso(v, oc).motivos[0];
    registrarDevolutiva(v, {
      tipo: 'concurso', titulo: `Concurso para ${nomeOcupacao(v, oc)}`, passou: false, perto, falta, ocupacaoId: oc.id, nivel: leitura.nivel,
      texto: [
        falta === 'preparo' ? `Faltou preparo (${leitura.palavra})${nomeFraca ? `; a nota mais baixa foi em ${nomeFraca}` : ''}.${perto ? ' Ficou perto da nota de corte.' : ''}` : `O preparo era ${leitura.palavra}, mas a concorrência foi maior${perto ? ' — ficou a poucas questões' : ''}.`,
        leitura.desde,
        falta === 'preparo' && FOCO_DO_CARGO[oc.id] && v.caminhos.concurso.foco !== FOCO_DO_CARGO[oc.id] ? `Dirigir o estudo para ${NOME_FOCO[FOCO_DO_CARGO[oc.id]]} faria o preparo render mais.` : undefined,
        trajetoria
      ].filter(Boolean).join(' ')
    });
    abalar(v, `a reprovação no concurso`, perto ? -3 : -4, 2);
  }

  // Cadastro reserva: às vezes chamam.
  if (c.reserva) {
    const oc = ocupacao(c.reserva.ocupacaoId);
    if (v.t > c.reserva.tAte) {
      c.reserva = undefined;
      escrever(v, { texto: `O concurso para ${nomeOcupacao(v, oc)} venceu sem que chamassem o cadastro reserva.`, relevancia: 'cotidiano', tema: 'trabalho' });
    } else if (r.chance(c.reserva.posicao && c.reserva.vagas ? clamp(0.6 - (c.reserva.posicao - c.reserva.vagas) / c.reserva.vagas * 0.5, 0.1, 0.6) : 0.35) && v.trabalho.atual?.ocupacaoId !== oc.id && !v.trabalho.aposentadoria && idade(v) < 70) {
      c.reserva = undefined;
      c.aprovacoes += 1;
      escrever(v, { texto: `Chamaram o cadastro reserva do concurso para ${nomeOcupacao(v, oc)}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
      propor(v, r, { tipo: 'emprego', ocupacaoId: oc.id, via: 'reserva' });
    }
  }
}
