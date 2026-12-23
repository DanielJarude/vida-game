/**
 * VIDA 57 · fase 11 · A SAÚDE COM HISTÓRICO.
 *
 * O que já existia fica (`sistemas/saude`: sinal, diagnóstico, tratamento, abandono; `sistemas/lesoes`; a fila da rede
 * pública em `conteudo/sistemicos`). Aqui entra o que faltava:
 *
 *   o prontuário    a lista com data do que a saúde já registrou na vida (exame, diagnóstico, internação, cirurgia,
 *                   lesão, tratamento) e o que está em uso hoje. É LEITURA da biografia e das condições: nada novo no save.
 *   a etapa         o tratamento longo dito em etapas (a do câncer, a da pressão), com os meses de adesão.
 *   a fila          quantos meses a rede pública leva, dito em número (a mesma conta que abre o processo de tratamento).
 *                   No Brasil antes de 1990, quem não tem carteira assinada não é atendido pelo instituto: resta a
 *                   caridade, e a espera dobra (a regra da 56, no hospital, agora do lado do paciente).
 *   o plano         a carência para doença que já tinha nome (antes, contratar o plano tratava tudo na hora), o preço
 *                   de hoje e o da próxima faixa de idade, e a negativa de cobertura como caso com três saídas.
 *   a sequela       o que ficou no corpo e o que isso fecha: a articulação tira o atleta, a coluna tira o serviço
 *                   pesado, a voz tira o palco. O portão da vaga e o do teste dizem o motivo.
 *
 * Estado: `v.saude57` (opcional). Regras em `docs/VIDA57-FONTES.md`.
 */
import type { Condicao, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade, temFato } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { paisDaVida, perfilDaVida } from '../../mundo/vida';
import { lancar } from '../../sistemas/extrato';
import { planoDeSaudeMensal } from '../../sistemas/dinheiro';
import { redeDeSaude } from '../../sistemas/saude';
import { lesaoAtiva } from '../../sistemas/lesoes';
import { ocupacaoOuNula, type Ocupacao } from '../../dados/ocupacoes';
import { CORPO57 } from '../../sistemas/ganchos57';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import type { OpSaude57 } from '../ops57';

/* ------------------------------------------------------------------ estado */

export type Fecha57 = 'atleta' | 'bracal' | 'farda' | 'palco';
export interface Sequela57 { id: 'articulacao' | 'coluna' | 'voz'; parte: string; t: number }
export interface CasoSaude57 { id: 'negativa' | 'voz'; cond?: string; t: number }
export interface Saude57 {
  /** Quando o plano de hoje foi contratado, e as doenças que já tinham nome naquele dia (em carência). */
  planoDesde?: number;
  carencia?: string[];
  sequelas?: Sequela57[];
  /** A última lesão vista em aberto (a sequela, quando fica, é dela). */
  lesao?: { parte: string; gravidade: number; t: number };
  caso?: CasoSaude57;
  /** O ano do último caso (um a cada cinco anos, no máximo) e os que já vieram. */
  casoAno?: number;
  vistos?: string[];
  negativas?: number;
}

const st = (v: Vida): Saude57 => (v.saude57 ??= {});
const pl = (n: number, um: string, mais: string) => `${n} ${n === 1 ? um : mais}`;
const gasto = (v: Vida, rotulo: string, valor: number) => { if (valor <= 0) return; v.financas.conta -= valor; lancar(v, rotulo, 'despesa', -valor); };

/* ------------------------------------------------------------------ a sequela */

export const NOME_SEQUELA57: Record<Sequela57['id'], string> = { articulacao: 'Sequela de lesão', coluna: 'Coluna comprometida', voz: 'Voz comprometida' };
const FECHA: Record<Sequela57['id'], Fecha57[]> = { articulacao: ['atleta', 'farda'], coluna: ['bracal', 'farda'], voz: ['palco'] };
const NOME_FECHA: Record<Fecha57, string> = { atleta: 'o esporte de alto rendimento', bracal: 'o serviço pesado', farda: 'o teste físico das carreiras de farda', palco: 'cantar profissionalmente' };

const BRACAL = new Set(['ajudante_obras', 'pedreiro', 'pintor', 'trabalhador_rural', 'soldador']);
const FARDA = new Set(['aluno_bombeiro', 'bombeiro', 'soldado_ep', 'aluno_pm', 'aluno_sargento', 'cadete']);
const PALCO = new Set(['musico_noite', 'musico_profissional']);
/** O que cada ocupação pede do corpo (nenhuma, na maioria). */
export const pedeDoCorpo57 = (oc: Ocupacao): Fecha57 | undefined => (BRACAL.has(oc.id) ? 'bracal' : FARDA.has(oc.id) ? 'farda' : PALCO.has(oc.id) ? 'palco' : undefined);

export const sequelas57 = (v: Vida): Sequela57[] => v.saude57?.sequelas ?? [];
export const fechadoPorSequela57 = (v: Vida, o: Fecha57): Sequela57 | undefined => sequelas57(v).find(s => FECHA[s.id].includes(o));
/** O que esta sequela fecha, em palavras. */
export const oQueFecha57 = (s: Sequela57) => FECHA[s.id].map(f => NOME_FECHA[f]);

const motivo = (s: Sequela57, o: Fecha57) => (s.id === 'articulacao' ? `A lesão antiga (${s.parte}, ${anoDe(s.t)}) deixou sequela: ${o === 'atleta' ? 'o exame médico reprova para o esporte de alto rendimento' : 'o teste físico reprova'}.`
  : s.id === 'coluna' ? `A coluna ficou comprometida (${anoDe(s.t)}): ${o === 'bracal' ? 'o exame de admissão reprova para serviço pesado' : 'o teste físico reprova'}.`
    : `A voz ficou comprometida (${anoDe(s.t)}): não segura mais uma noite inteira de palco.`);

/** A vaga que a sequela fecha: o motivo, dito (ou nada). Lido por `trabalho.elegibilidade` e pelo teste no clube. */
export function sequelaNaVaga57(v: Vida, oc: Ocupacao): string | undefined {
  const o = pedeDoCorpo57(oc);
  const s = o && fechadoPorSequela57(v, o);
  return s && o ? motivo(s, o) : undefined;
}
export function sequelaNoEsporte57(v: Vida): string | undefined {
  const s = fechadoPorSequela57(v, 'atleta');
  return s ? motivo(s, 'atleta') : undefined;
}

function darSequela(v: Vida, id: Sequela57['id'], parte: string): void {
  const x = st(v);
  if (sequelas57(v).some(s => s.id === id)) return;
  (x.sequelas ??= []).push({ id, parte, t: v.t });
  const s = x.sequelas[x.sequelas.length - 1];
  escrever(v, { texto: `${id === 'articulacao' ? `Ficou sequela da lesão (${parte}): o corpo nunca mais foi o mesmo.` : id === 'coluna' ? 'Anos sem tratar, a coluna ficou comprometida de vez.' : 'A voz não voltou ao que era.'} Isso fecha ${oQueFecha57(s).join(' e ')}.`, relevancia: 'marco', tema: 'saude', tom: 'ruim', chave: `sequela57_${id}` });
}

/* ------------------------------------------------------------------ o tratamento em etapas */

export interface Etapa57 { nome: string; n: number; de: number; meses: number; proxima?: string }
const ETAPAS: Record<string, [number, string][]> = {
  cancer: [[6, 'Cirurgia e primeiros ciclos'], [18, 'Quimioterapia'], [60, 'Acompanhamento a cada três meses'], [Infinity, 'Controle anual']],
  hipertensao: [[12, 'Ajuste da dose'], [24, 'Remédio diário, a caminho do controle'], [Infinity, 'Controlada, com remédio diário']],
  diabetes: [[12, 'Ajuste do remédio e da dieta'], [24, 'A caminho do controle'], [Infinity, 'Controlado, com exame a cada seis meses']],
  depressao: [[6, 'Primeiros meses de acompanhamento'], [24, 'Acompanhamento regular'], [Infinity, 'Manutenção']],
  ansiedade: [[6, 'Primeiros meses de acompanhamento'], [24, 'Acompanhamento regular'], [Infinity, 'Manutenção']],
  coluna: [[6, 'Fisioterapia intensiva'], [Infinity, 'Fisioterapia de manutenção']]
};
/** VIDA 66: o que se decidiu no tratamento longo, dito junto da etapa (o trabalho, quem vai junto). */
const jornada66 = (v: Vida, c: Condicao): string => {
  const j = c.jornada66;
  if (!j) return '';
  const quem = j.quem ? v.pessoas[j.quem] : undefined;
  return `${j.trabalho ? ` No trabalho: ${j.trabalho === 'parou' ? 'pausa para se tratar' : j.trabalho === 'meio' ? 'ritmo menor nas semanas de sessão' : 'o mesmo ritmo de antes'}.` : ''}${quem?.vivo ? ` ${quem.nome} acompanha as sessões.` : ''}`;
};
/** A etapa do tratamento de hoje (só de condição crônica em tratamento). */
export function etapa57(v: Vida, c: Condicao): Etapa57 | undefined {
  if (!c.cronica || !c.tratando) return undefined;
  const meses = Math.max(0, v.t - (c.tTratamento ?? c.tDiagnostico ?? c.tInicio));
  const lista = ETAPAS[c.id] ?? [[12, 'Início do tratamento'], [Infinity, 'Acompanhamento']];
  const n = lista.findIndex(([ate]) => meses < ate);
  const falta = lista[n][0] === Infinity ? undefined : (lista[n][0] as number) - meses;
  return { nome: lista[n][1], n: n + 1, de: lista.length, meses, ...(falta !== undefined ? { proxima: `${lista[n + 1][1]} em ${pl(falta, 'mês', 'meses')}` } : {}) };
}

const EM_USO: Record<string, string> = {
  hipertensao: 'Remédio para a pressão, todo dia', diabetes: 'Remédio para o açúcar e dieta', depressao: 'Acompanhamento com psicólogo', ansiedade: 'Acompanhamento com psicólogo',
  cancer: 'Tratamento oncológico', coluna: 'Fisioterapia'
};

/* ------------------------------------------------------------------ a fila e o plano */

/** Tem vínculo que dá direito ao instituto da previdência (Brasil, antes de 1990)? */
const temCarteira = (v: Vida) => { const c = v.trabalho.atual?.contrato; return c === 'clt' || c === 'servidor' || c === 'militar' || c === 'eletivo' || !!v.trabalho.aposentadoria; };
export const semDireitoARede57 = (v: Vida) => paisDaVida(v) === 'BR' && anoDe(v.t) < 1990 && !temCarteira(v);

/** A espera da rede pública para tratar esta condição, em meses (a conta que abre o processo de tratamento). */
export function filaPublica57(v: Vida, condicaoId: string): { meses: number; porque: string } {
  const rede = redeDeSaude(v);
  const base = Math.round((condicaoId === 'cancer' ? 4 : 10) * rede.fatorEspera);
  if (semDireitoARede57(v)) return { meses: base * 2, porque: 'Sem carteira assinada, o instituto da previdência não atende: resta a santa casa, por caridade, e a espera dobra.' };
  return { meses: base, porque: rede.sistema === 'universal' ? `A rede é para todos, e a fila ${rede.do} anda.` : `É a fila ${rede.do} para o especialista.` };
}

/** A carência para doença que já tinha nome ao contratar. No Brasil antes da lei de 1998, o contrato excluía de vez. */
export function carenciaDoPlano57(v: Vida): number | 'nunca' {
  if (paisDaVida(v) === 'BR') return anoDe(v.t) < 1999 ? 'nunca' : 24;
  return 12;
}
const carenciaDoContrato = (v: Vida, desde: number): number | 'nunca' => (paisDaVida(v) === 'BR' ? (anoDe(desde) < 1999 ? 'nunca' : 24) : 12);

/** O que contratar o plano faz, dito antes: o que entra em carência e por quanto tempo. */
export function avisoDoPlano57(v: Vida): string {
  const pre = v.corpo.condicoes.filter(c => c.cronica && c.diagnosticada !== false);
  if (!pre.length) return 'Consulta, exame e internação cobertos desde o primeiro mês. O check-up anual pega cedo parte do que ainda não tem nome.';
  const k = carenciaDoPlano57(v);
  const nomes = pre.map(c => c.nome).join(', ');
  return k === 'nunca' ? `O contrato exclui doença que já existia: ${nomes} fica de fora, para sempre. O resto é coberto.` : `Doença que já tinha nome entra em carência: ${nomes} só passa a ser coberta em ${pl(k, 'mês', 'meses')}. O resto é coberto desde já.`;
}

/** Contratar: o plano cobre o que vier; o que já tinha nome e não estava em tratamento espera a carência. */
export function aoContratarPlano57(v: Vida): string {
  const x = st(v);
  const pre = v.corpo.condicoes.filter(c => c.cronica && c.diagnosticada !== false);
  const texto = avisoDoPlano57(v);
  x.planoDesde = v.t;
  x.carencia = pre.filter(c => !c.tratando).map(c => c.id);
  if (!x.carencia.length) delete x.carencia;
  return `Plano de saúde contratado. ${texto}`;
}

/** O preço de hoje e o da próxima faixa de idade (o reajuste que vem, dito antes). */
export function precoDoPlano57(v: Vida): { hoje: number; proxima?: { aos: number; valor: number } } {
  const i = idade(v);
  const k = perfilDaVida(v).saude.custoPlano;
  const faixas = [19, 34, 49, 59];
  const aos = faixas.find(f => f > i);
  return { hoje: Math.round(planoDeSaudeMensal(i) * k), ...(aos ? { proxima: { aos, valor: Math.round(planoDeSaudeMensal(aos) * k) } } : {}) };
}

/* ------------------------------------------------------------------ os casos */

export interface SaidaSaude57 { id: string; texto: string; efeito: string; custo?: number }
export interface CasoAberto57 { id: CasoSaude57['id']; titulo: string; texto: string; saidas: SaidaSaude57[] }

const precoParticular = (v: Vida, cond?: Condicao) => Math.round((cond?.id === 'cancer' ? 24000 : 6000) * redeDeSaude(v).fatorParticular);
const PRECO_DA_VOZ = 9000;

export function casoDaSaude57(v: Vida): CasoAberto57 | undefined {
  const c = v.saude57?.caso;
  if (!c) return undefined;
  if (c.id === 'negativa') {
    const cond = v.corpo.condicoes.find(x => x.id === c.cond);
    if (!cond) return undefined;
    const fila = filaPublica57(v, cond.id);
    const rede = redeDeSaude(v);
    const comLei = paisDaVida(v) !== 'BR' || anoDe(v.t) >= 1999;
    return {
      id: 'negativa', titulo: 'O plano negou',
      texto: `O plano de saúde negou a cobertura do tratamento de ${cond.nome}: diz que o procedimento não está no contrato. O tratamento está parado até você resolver.`,
      saidas: [
        { id: 'recorrer', texto: comLei ? 'Reclamar na agência reguladora e na Justiça' : 'Reclamar com a operadora e procurar um advogado', efeito: `${comLei ? 'Sete em dez' : 'Quatro em dez'} casos assim terminam com o plano obrigado a cobrir, em dois ou três meses. Se perder, o tratamento vai para a fila ${rede.do} (${pl(fila.meses, 'mês', 'meses')}).` },
        { id: 'pagar', texto: 'Pagar do bolso', custo: precoParticular(v, cond), efeito: `${dinheiro(precoParticular(v, cond))} agora. O tratamento não para um dia.` },
        { id: 'publica', texto: `Ir para a fila ${rede.do}`, efeito: `${pl(fila.meses, 'mês', 'meses')} de espera sem tratamento. ${fila.porque}` }
      ]
    };
  }
  return {
    id: 'voz', titulo: 'A voz falhou',
    texto: 'No meio da noite a voz sumiu. O médico olhou a garganta e deu o nome: calo nas cordas vocais, de anos cantando por cima do barulho.',
    saidas: [
      { id: 'parar', texto: 'Parar seis meses e tratar com fonoaudióloga', efeito: 'Seis meses sem palco: você perde metade do que ganha num ano. A voz volta.' },
      { id: 'operar', texto: 'Operar', custo: v.financas.planoDeSaude ? 0 : PRECO_DA_VOZ, efeito: `${v.financas.planoDeSaude ? 'O plano cobre.' : `${dinheiro(PRECO_DA_VOZ)} do bolso.`} Dois meses parado. Em uma de cada sete cirurgias a voz não volta ao que era.` },
      { id: 'seguir', texto: 'Seguir cantando', efeito: 'Não perde noite nenhuma. Em uma de cada duas vezes, a voz fica comprometida de vez, e o palco fecha.' }
    ]
  };
}

export function dispSaude57(v: Vida, o: OpSaude57): Veredito {
  const m = casoDaSaude57(v);
  if (!m) return bloqueio('impossivel', 'Não há nada por decidir na saúde.');
  const s = m.saidas.find(q => q.id === o.saida);
  if (!s) return bloqueio('impossivel', 'Essa saída não existe.');
  if (s.custo && v.financas.conta < s.custo) return bloqueio('requisito', `Custa ${dinheiro(s.custo)}, e você tem ${dinheiro(Math.max(0, v.financas.conta))} na conta.`);
  return PERMITIDO;
}

export function fazerSaude57(v: Vida, o: OpSaude57): string {
  const x = st(v);
  const m = casoDaSaude57(v)!;
  const s = m.saidas.find(q => q.id === o.saida)!;
  const caso = x.caso!;
  const r = rngDe(v.id, `saude57:${caso.id}`, caso.t);
  delete x.caso;
  (x.vistos ??= []).push(caso.id);
  const pagar = (rotulo: string) => gasto(v, rotulo, s.custo ?? 0);
  if (caso.id === 'negativa') {
    const cond = v.corpo.condicoes.find(c => c.id === caso.cond)!;
    x.negativas = (x.negativas ?? 0) + 1;
    const paraAFila = () => { const f = filaPublica57(v, cond.id); cond.tratando = false; v.processos.push({ tipo: 'tratamento', id: `trat${v.seq++}`, condicaoId: cond.id, tFim: v.t + f.meses, rede: 'sus' }); return f.meses; };
    if (o.saida === 'pagar') { pagar(`Tratamento particular (${cond.nome})`); cond.tratando = true; escrever(v, { texto: `O plano negou o tratamento de ${cond.nome}. Pagou do bolso para não parar.`, relevancia: 'biografia', tema: 'saude', tom: 'ruim', escolha: true }); return `Pago: ${dinheiro(s.custo ?? 0)}. O tratamento seguiu sem parar.`; }
    if (o.saida === 'publica') { const meses = paraAFila(); escrever(v, { texto: `O plano negou o tratamento de ${cond.nome}. Foi para a fila ${redeDeSaude(v).do}.`, relevancia: 'biografia', tema: 'saude', tom: 'ruim', escolha: true }); return `Na fila ${redeDeSaude(v).do}: ${pl(meses, 'mês', 'meses')} até o tratamento voltar.`; }
    const comLei = paisDaVida(v) !== 'BR' || anoDe(v.t) >= 1999;
    if (r.chance(comLei ? 0.7 : 0.4)) { cond.tratando = true; v.corpo.saude = clamp(v.corpo.saude - 1); escrever(v, { texto: `O plano negou o tratamento de ${cond.nome}. Reclamou, e em três meses o plano foi obrigado a cobrir.`, relevancia: 'biografia', tema: 'saude', tom: 'bom', escolha: true }); return 'Três meses de papel e espera, e o plano foi obrigado a cobrir. O tratamento voltou.'; }
    const meses = paraAFila();
    v.corpo.saude = clamp(v.corpo.saude - 2);
    escrever(v, { texto: `O plano negou o tratamento de ${cond.nome}. Reclamou e perdeu: foi para a fila ${redeDeSaude(v).do}.`, relevancia: 'biografia', tema: 'saude', tom: 'ruim', escolha: true });
    return `A reclamação não deu em nada. O tratamento foi para a fila ${redeDeSaude(v).do}: ${pl(meses, 'mês', 'meses')}.`;
  }
  // A voz.
  const salario = v.trabalho.atual?.salario ?? 0;
  if (o.saida === 'parar') { const perde = Math.round(salario * 6); gasto(v, 'Seis meses sem palco', perde); escrever(v, { texto: 'A voz falhou. Parou seis meses para tratar, e ela voltou.', relevancia: 'biografia', tema: 'saude', tom: 'neutro', escolha: true }); return `Seis meses sem palco${perde ? ` (${dinheiro(perde)} que deixaram de entrar)` : ''}. A voz voltou.`; }
  if (o.saida === 'operar') {
    pagar('Cirurgia das cordas vocais');
    gasto(v, 'Dois meses sem palco', Math.round(salario * 2));
    if (r.chance(1 / 7)) { darSequela(v, 'voz', 'a voz'); return 'A cirurgia não devolveu a voz de antes. Para o palco, não dá mais.'; }
    escrever(v, { texto: 'Operou as cordas vocais. Dois meses depois, a voz estava de volta.', relevancia: 'biografia', tema: 'saude', tom: 'bom', escolha: true });
    return 'A cirurgia deu certo: dois meses parado, e a voz voltou.';
  }
  if (r.chance(0.5)) { darSequela(v, 'voz', 'a voz'); return 'Você seguiu cantando, e a voz foi embora de vez. O palco fechou.'; }
  escrever(v, { texto: 'A voz falhou e seguiu cantando assim mesmo. Aguentou.', relevancia: 'cotidiano', tema: 'saude', tom: 'neutro', escolha: true });
  return 'Você seguiu cantando, e a voz aguentou.';
}

/* ------------------------------------------------------------------ o ano */

export function viradaDaSaude57(v: Vida): void {
  const temAlgo = v.saude57 || v.financas.planoDeSaude || v.corpo.condicoes.length || temFato(v, 'sequela_lesao');
  if (!temAlgo) return;
  const x = st(v);
  const ano = anoDe(v.t);
  // O plano: o de antes desta versão conta como antigo (sem carência por cumprir); cancelado, a carência se perde.
  if (!v.financas.planoDeSaude) { delete x.planoDesde; delete x.carencia; if (x.caso?.id === 'negativa') delete x.caso; }
  else if (x.planoDesde === undefined) x.planoDesde = v.t - 120;
  if (v.financas.planoDeSaude && x.carencia?.length) {
    const k = carenciaDoContrato(v, x.planoDesde!);
    x.carencia = x.carencia.filter(id => v.corpo.condicoes.some(c => c.id === id && !c.tratando));
    if (k !== 'nunca' && v.t - x.planoDesde! >= k) {
      for (const id of x.carencia) { const c = v.corpo.condicoes.find(q => q.id === id)!; c.tratando = true; c.tTratamento = v.t; v.processos = v.processos.filter(p => !(p.tipo === 'tratamento' && p.condicaoId === id)); escrever(v, { texto: `Acabou a carência do plano: o tratamento de ${c.nome} passou a ser coberto.`, relevancia: 'biografia', tema: 'saude', tom: 'bom' }); }
      delete x.carencia;
    }
    if (x.carencia && !x.carencia.length) delete x.carencia;
  }
  // A lesão em aberto fica anotada; a sequela, quando o corpo a guarda, é dela.
  const l = lesaoAtiva(v);
  if (l) x.lesao = { parte: l.lesao.parte, gravidade: l.lesao.gravidade, t: l.tInicio };
  if (temFato(v, 'sequela_lesao')) darSequela(v, 'articulacao', x.lesao?.parte ?? 'a articulação operada');
  const coluna = v.corpo.condicoes.find(c => c.id === 'coluna' && c.diagnosticada !== false && !c.tratando);
  if (coluna && v.t - (coluna.abandono?.t ?? coluna.tDiagnostico ?? coluna.tInicio) >= 60) darSequela(v, 'coluna', 'a coluna');
  // Quem segue no ofício que o corpo já não aguenta: o trabalho sente, e a vida diz por quê (uma vez).
  const oc = v.trabalho.atual ? ocupacaoOuNula(v.trabalho.atual.ocupacaoId) : undefined;
  const fecha = oc ? sequelaNaVaga57(v, oc) : undefined;
  if (fecha && v.trabalho.atual) {
    v.trabalho.atual.desempenho = clamp(v.trabalho.atual.desempenho - 12);
    escrever(v, { texto: `O corpo já não acompanha o ofício: ${fecha.charAt(0).toLowerCase()}${fecha.slice(1)} O rendimento no trabalho caiu.`, relevancia: 'biografia', tema: 'saude', tom: 'ruim', chave: `sequela57_oficio_${v.trabalho.atual.ocupacaoId}` });
  }
  // Os casos: um a cada cinco anos, no máximo; cada um uma vez na vida.
  if (x.caso || (x.casoAno !== undefined && ano - x.casoAno < 5) || idade(v) < 18) return;
  const r = rngDe(v.id, 'saude57:caso', v.t);
  const visto = (id: string) => x.vistos?.includes(id);
  // A negativa vem no meio de um tratamento que já corre há um ano ou mais (não no dia em que ele começa).
  const grave = v.corpo.condicoes.find(c => c.cronica && c.tratando && c.diagnosticada !== false && c.gravidade >= 2 && c.tTratamento !== undefined && v.t - c.tTratamento >= 12);
  if (v.financas.planoDeSaude && grave && !visto('negativa') && r.chance(0.12)) {
    grave.tratando = false;
    x.caso = { id: 'negativa', cond: grave.id, t: v.t }; x.casoAno = ano;
    return;
  }
  if (oc && PALCO.has(oc.id) && v.t - v.trabalho.atual!.tInicio >= 60 && !visto('voz') && !fechadoPorSequela57(v, 'palco') && r.chance(0.08)) { x.caso = { id: 'voz', t: v.t }; x.casoAno = ano; }
}

/* ------------------------------------------------------------------ o prontuário */

export type TipoDeRegistro57 = 'exame' | 'diagnostico' | 'internacao' | 'cirurgia' | 'lesao' | 'tratamento' | 'registro';
export const NOME_REGISTRO57: Record<TipoDeRegistro57, string> = { exame: 'Exame', diagnostico: 'Diagnóstico', internacao: 'Internação', cirurgia: 'Cirurgia', lesao: 'Lesão', tratamento: 'Tratamento', registro: 'Registro' };
export interface Registro57 { t: number; ano: number; idade: number; tipo: TipoDeRegistro57; texto: string }

const CLASSES: [TipoDeRegistro57, RegExp][] = [
  ['cirurgia', /cirurgia|operou|operad[oa]/i],
  ['internacao', /internad|pronto-socorro|hospital|UTI\b/i],
  ['lesao', /les[ãa]o|machucou|sentiu .* (num|no|na|jogando)|sarou|sequela|voltou a (jogar|treinar)/i],
  ['exame', /check-up|exame/i],
  ['tratamento', /tratamento|remiss[ãa]o|rem[ée]dio|fisioterapia|acompanhamento|fila|car[êe]ncia|controlad|sob controle/i],
  ['diagnostico', /diagn[óo]stic|deu nome|descobert|press[ãa]o alta|diabetes|c[âa]ncer|depress[ãa]o|ansiedade|h[ée]rnia/i]
];
export const classeDoRegistro57 = (texto: string): TipoDeRegistro57 => CLASSES.find(([, re]) => re.test(texto))?.[0] ?? 'registro';

export interface EmUso57 { id: string; nome: string; oQue: string; desde?: number; etapa?: Etapa57; estado: 'tratando' | 'na_fila' | 'carencia' | 'parado' | 'sem_nome'; nota: string }
export interface Prontuario57 {
  registros: Registro57[];
  emUso: EmUso57[];
  sequelas: (Sequela57 & { nome: string; fecha: string[] })[];
  plano?: { desde?: number; hoje: number; proxima?: { aos: number; valor: number }; carencia: { nome: string; ate?: number }[]; negativas: number };
  rede: { nome: string; semDireito: boolean };
}

/** O prontuário: tudo o que a saúde registrou, com data, e o que está em curso hoje. Só leitura. */
export function prontuario57(v: Vida): Prontuario57 {
  const x = v.saude57;
  // VIDA 59: o prontuário é da saúde. Uma entrada marcada com o tema e que só fala de trabalho ("vive de bicos")
  // não é registro médico: sem palavra de saúde no texto, fica na biografia e fora daqui.
  const eDeSaude = (texto: string) => classeDoRegistro57(texto) !== 'registro' || !/\b(bicos?|emprego|sal[áa]rio|demitid[oa]|aluguel)\b/i.test(texto) || /sa[úu]de|doen|\bdor|hospital|m[ée]dic|exame|cirurg|tratament|les[ãa]o|press[ãa]o|diagn|rem[ée]dio|interna/i.test(texto);
  const registros = v.biografia.filter(e => e.tema === 'saude' && eDeSaude(e.texto)).map(e => ({ t: e.t, ano: anoDe(e.t), idade: e.idade, tipo: classeDoRegistro57(e.texto), texto: e.texto })).sort((a, b) => b.t - a.t);
  const emUso: EmUso57[] = v.corpo.condicoes.filter(c => c.cronica && c.diagnosticada !== false).map(c => {
    const fila = v.processos.find(p => p.tipo === 'tratamento' && p.condicaoId === c.id);
    const naCarencia = !!x?.carencia?.includes(c.id) && v.financas.planoDeSaude;
    const estado: EmUso57['estado'] = c.tratando ? 'tratando' : fila ? 'na_fila' : naCarencia ? 'carencia' : 'parado';
    const etapa = etapa57(v, c);
    const k = x?.planoDesde !== undefined ? carenciaDoContrato(v, x.planoDesde) : 'nunca';
    const nota = estado === 'tratando' ? `${etapa!.nome} (etapa ${etapa!.n} de ${etapa!.de}), há ${pl(etapa!.meses, 'mês', 'meses')}.${etapa!.proxima ? ` Depois: ${etapa!.proxima}.` : ''}${jornada66(v, c)}`
      : estado === 'na_fila' && fila && fila.tipo === 'tratamento' ? `Na fila ${redeDeSaude(v).do}: ${pl(Math.max(1, fila.tFim - v.t), 'mês', 'meses')} até começar.`
        : estado === 'carencia' ? (k === 'nunca' ? 'O contrato do plano exclui esta doença. Dá para tratar pela rede pública ou do bolso.' : `Em carência do plano: coberta em ${pl(Math.max(1, x!.planoDesde! + k - v.t), 'mês', 'meses')}. Até lá, rede pública ou bolso.`)
          : c.abandono ? `Tratamento parado desde ${anoDe(c.abandono.t)}. Dá para retomar procurando atendimento.` : 'Sem tratamento. Procurar atendimento abre as saídas.';
    return { id: c.id, nome: c.nome, oQue: EM_USO[c.id] ?? 'Tratamento', desde: c.tDiagnostico !== undefined ? anoDe(c.tDiagnostico) : undefined, ...(etapa ? { etapa } : {}), estado, nota };
  });
  const preco = v.financas.planoDeSaude ? precoDoPlano57(v) : undefined;
  return {
    registros, emUso,
    sequelas: sequelas57(v).map(s => ({ ...s, nome: NOME_SEQUELA57[s.id], fecha: oQueFecha57(s) })),
    ...(preco ? { plano: { desde: x?.planoDesde !== undefined && v.t - x.planoDesde < 120 ? anoDe(x.planoDesde) : undefined, ...preco, carencia: (x?.carencia ?? []).map(id => ({ nome: v.corpo.condicoes.find(c => c.id === id)?.nome ?? id })), negativas: x?.negativas ?? 0 } } : {}),
    rede: { nome: redeDeSaude(v).o, semDireito: semDireitoARede57(v) }
  };
}

CORPO57.naVaga = sequelaNaVaga57;
CORPO57.noEsporte = sequelaNoEsporte57;
CORPO57.aoContratarPlano = aoContratarPlano57;
CORPO57.fila = filaPublica57;
registrarExtra38(['saude57'], dispSaude57 as never, fazerSaude57 as never);
registrarGanchoDoAno39(v => viradaDaSaude57(v));
