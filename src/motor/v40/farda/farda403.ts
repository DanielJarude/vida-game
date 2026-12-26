/**
 * VIDA 40.3 · A FARDA VIVA — polícia, bombeiros e Forças Armadas deixam de ser "um emprego com outro nome".
 *
 *   A CORPORAÇÃO  a do país e do cargo: no Brasil, a PM, a Polícia Civil, a PF, a PRF, a Polícia Penal, a Guarda, a
 *                 Polícia Científica, o Corpo de Bombeiros Militar; fora, a polícia do país (com os postos de lá,
 *                 `dados/fardaNomes403`), os bombeiros civis, as Forças com o nome do país
 *   A UNIDADE     cada um serve numa: começa na de todo mundo (a patrulha, a delegacia do bairro, o combate a incêndio, a
 *                 infantaria, o navio, a base aérea) e pede outra com os anos — as de elite pedem um CURSO de seleção, em
 *                 que a maioria não passa (a forma física e o desempenho pesam). Os nomes são os do país (ROTA, BOPE,
 *                 GATE, COT, SWAT, GIGN, GEO, Royal Marines...)
 *   AS MISSÕES    cada unidade tem as suas, com o risco dito antes e, muitas, uma ESCOLHA que pesa: entrar ou esperar,
 *                 negociar ou invadir, recusar o envelope ou pegar. O sucesso dá elogio, nome e medalha; o fracasso,
 *                 estresse e às vezes ferida (o colete ajuda); o atalho, dinheiro por fora — e a corregedoria; o excesso,
 *                 processo administrativo. Três processos podem custar a farda
 *   OS ENVIOS     quem é das Forças pode ser enviado: as missões de paz e as guerras de verdade do país e da época (a FEB,
 *                 o Batalhão Suez, o Haiti, o Líbano; as Malvinas, a Guerra Colonial, o 25 de Abril; o Golfo, o Iraque...)
 *   A FORÇA       antes do concurso ou do alistamento, a pessoa diz qual Força quer — Exército, Marinha ou Aeronáutica
 *                 (antes, o concurso sorteava)
 *
 * Sorteios derivados (`rngDe`): nada aqui consome o acaso principal. O jogo nunca ensina procedimento algum.
 */
import type { Forca, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { escrever, idade, marcarFato, parceiro } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro as fmt, flex } from '../../texto';
import { economiaLocal, paisDaCidade } from '../../dados/lugares';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { OCUPACOES_DAS_FORCAS, forcaExisteAgora, nomeDaForca } from '../../dados/forcas';
import { perfilDoPais, temPerfil } from '../../mundo/registro';
import { abrirProcesso } from '../../sistemas/justica';
import { machucarNaBriga } from '../../sistemas/lesoes';
import { movimentoPorFora } from '../../sistemas/porFora';
import { encerrarEmprego } from '../../sistemas/trabalho';
import { guerrasDoPais } from '../../eras/base/sociedade';
import { enviosDoConflito68 } from '../../v68/conflitos68';
import { temEquip40 } from '../equipamentos40';
import {
  ENVIOS403, MISSOES403, UNIDADES403, nomeDaCorporacao403, nomeDaUnidade403, type Corp403, type Escolha403, type Missao403, type Unidade403
} from './dadosFarda403';

export interface Farda403 {
  corp: Corp403;
  /** Desde quando está nesta corporação (meses). */
  tCorp: number;
  unidade: string;
  tUnidade: number;
  /** Os cursos de seleção feitos (os ids das unidades). */
  cursos: string[];
  missoes: number;
  sucessos: number;
  elogios: number;
  feridas: number;
  medalhas: { ano: number; nome: string }[];
  /** Processos administrativos (corregedoria, excesso). */
  pad: number;
  /** O que entrou por fora (o envelope, o agrado). */
  porFora: number;
  feito?: { ano: number; ids: string[] };
  curso?: { ano: number; unidade: string; passou: boolean };
  envios: { ano: number; id: string; nome: string; guerra?: boolean }[];
  /** Pediu para ir numa missão de paz (no ano). */
  voluntario?: number;
  afastadoAte?: number;
  historico: { t: number; texto: string }[];
}

export type OpFarda403 =
  | { o: 'farda403'; acao: 'missao'; missao: string; escolha?: string }
  | { o: 'farda403'; acao: 'unidade'; unidade: string }
  | { o: 'farda403'; acao: 'forca'; forca: Forca }
  | { o: 'farda403'; acao: 'voluntariar' };

const ano = (v: Vida) => anoDe(v.t);
const pais = (v: Vida) => paisDaCidade(v.moradia.municipioId).toUpperCase();
const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
const arred = (n: number) => Math.round(n / 10) * 10;
const MISSOES_POR_ANO = 8;
const FORCAS: Forca[] = ['exercito', 'marinha', 'aeronautica'];

const TRILHA_CORP: Record<string, Corp403> = {
  pm: 'ostensiva', pm_oficial: 'ostensiva', policia: 'ostensiva', policia_civil: 'investigativa', federal: 'federal', guarda: 'municipal',
  penal: 'penal', pericia: 'pericia', bombeiro: 'bombeiros'
};

/** A corporação do emprego de hoje (ou nada: não é farda). */
export function corpAtual403(v: Vida): Corp403 | undefined {
  const e = v.trabalho.atual;
  if (!e) return undefined;
  if (OCUPACOES_DAS_FORCAS.has(e.ocupacaoId)) return v.caminhos.militar?.forca ?? 'exercito';
  const oc = ocupacaoOuNula(e.ocupacaoId);
  return oc ? TRILHA_CORP[oc.trilha] : undefined;
}
export const emFormacao403 = (v: Vida) => !!v.trabalho.atual?.formacaoAte && v.t < v.trabalho.atual.formacaoAte;
const oficial = (v: Vida) => {
  const e = v.trabalho.atual;
  if (!e) return false;
  if (OCUPACOES_DAS_FORCAS.has(e.ocupacaoId)) return v.caminhos.militar?.quadro === 'oficial';
  return (ocupacaoOuNula(e.ocupacaoId)?.nivel ?? 0) >= 4;
};

/** O estado da farda (criado ou refeito quando muda a corporação; medalhas, envios e a história ficam). */
export function farda403(v: Vida): Farda403 | undefined {
  const corp = corpAtual403(v);
  if (!corp) return undefined;
  const f = v.farda403;
  if (f && f.corp === corp) return f;
  const ini = unidadesDaCorp403(v, corp).find(u => u.inicial) ?? unidadesDaCorp403(v, corp)[0];
  const novo: Farda403 = {
    corp, tCorp: v.t, unidade: ini?.id ?? '', tUnidade: v.t, cursos: [], missoes: 0, sucessos: 0, elogios: f?.elogios ?? 0, feridas: f?.feridas ?? 0,
    medalhas: f?.medalhas ?? [], pad: 0, porFora: f?.porFora ?? 0, envios: f?.envios ?? [], historico: f?.historico ?? []
  };
  v.farda403 = novo;
  return novo;
}
const nota = (f: Farda403, t: number, texto: string) => { f.historico.push({ t, texto }); if (f.historico.length > 40) f.historico.splice(0, f.historico.length - 40); };

/** As unidades da corporação que existem no ano (e para o cargo de hoje). */
export function unidadesDaCorp403(v: Vida, corp = corpAtual403(v)): Unidade403[] {
  if (!corp) return [];
  const a = ano(v);
  const oc = v.trabalho.atual?.ocupacaoId;
  return UNIDADES403.filter(u => u.corp.includes(corp) && (!u.desde || a >= u.desde) && (!u.ocupacoes || (oc && u.ocupacoes.includes(oc))))
    // a PRF tem as rodovias como casa: a fronteira é da PF
    .filter(u => !(corp === 'federal' && oc === 'policial_rodoviario' && u.id === 'fronteira') && !(corp === 'federal' && oc !== 'policial_rodoviario' && u.id === 'rodovias'));
}
export const unidade403 = (id: string) => UNIDADES403.find(u => u.id === id);
export const nomeUnidade403 = (v: Vida, u: Unidade403, corp: Corp403) => nomeDaUnidade403(u, corp, pais(v), v.moradia.municipioId, ano(v));
export function nomeCorporacao403(v: Vida, corp: Corp403): string {
  if (corp === 'exercito' || corp === 'marinha' || corp === 'aeronautica') return nomeDaForca(corp, pais(v));
  const p = pais(v);
  return nomeDaCorporacao403(corp, p, temPerfil(p) ? perfilDoPais(p).militar.policia : 'a polícia', v.trabalho.atual?.ocupacaoId);
}
/** O estado da farda SÓ se for da corporação de hoje (leitura, sem criar nada). */
export function estado403(v: Vida): Farda403 | undefined {
  const c = corpAtual403(v);
  return c && v.farda403?.corp === c ? v.farda403 : undefined;
}
/** A unidade de hoje: a guardada, ou a inicial da corporação (quem acabou de entrar). */
export function unidadeAtual403(v: Vida): Unidade403 | undefined {
  const f = estado403(v);
  if (f) return unidade403(f.unidade);
  const us = unidadesDaCorp403(v);
  return us.find(u => u.inicial) ?? us[0];
}
/** As missões da unidade de hoje que existem no ano. */
export function missoesDaUnidade403(v: Vida): Missao403[] {
  const u = unidadeAtual403(v);
  if (!u) return [];
  const a = ano(v);
  return u.missoes.map(id => MISSOES403[id]).filter(m => m && (!m.desde || a >= m.desde));
}
export const palavraDoRisco403 = (r: number) => (r >= 0.55 ? 'risco alto' : r >= 0.35 ? 'risco médio' : r >= 0.2 ? 'risco baixo' : 'rotina');

/* ------------------------------------------------------------------------------------------------ disponibilidade */

export function disponibilidadeFarda403(v: Vida, op: OpFarda403): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  if (op.acao === 'forca') {
    if (!FORCAS.includes(op.forca)) return bloqueio('impossivel', 'Essa Força não existe.');
    if (!forcaExisteAgora(op.forca)) return bloqueio('impossivel', 'Essa Força ainda não existe.');
    if (idade(v) < 14 || idade(v) > 35) return bloqueio('impossivel', 'É escolha de quem ainda vai servir.');
    const m = v.caminhos.militar;
    if (m && m.quadro !== 'temporario' && corpAtual403(v) === m.forca) return bloqueio('incompativel', `Você já é de carreira: ${nomeDaForca(m.forca, pais(v))}.`);
    if (preferencia403(v) === op.forca) return bloqueio('incompativel', 'Já é a sua escolha.');
    return PERMITIDO;
  }
  const corp = corpAtual403(v);
  if (!corp) return bloqueio('requisito', 'É coisa de quem é da polícia, dos bombeiros ou das Forças.');
  if (emFormacao403(v)) return bloqueio('incompativel', 'Ainda na formação: primeiro, o curso.');
  const f = estado403(v);
  if (f?.afastadoAte !== undefined && v.t < f.afastadoAte) return bloqueio('incompativel', 'Afastado para se recuperar.');
  switch (op.acao) {
    case 'missao': {
      const m = MISSOES403[op.missao];
      if (!m || !missoesDaUnidade403(v).some(x => x.id === m.id)) return bloqueio('impossivel', 'Isso não é trabalho da sua unidade.');
      if (m.escolhas && !m.escolhas.some(e => e.id === op.escolha)) return bloqueio('impossivel', 'Escolha o que fazer.');
      const feito = f?.feito?.ano === ano(v) ? f.feito.ids : [];
      if (feito.length >= MISSOES_POR_ANO) return bloqueio('incompativel', `Já foram ${MISSOES_POR_ANO} ocorrências marcantes este ano — o resto é rotina.`);
      if (feito.filter(x => x === m.id).length >= 2) return bloqueio('incompativel', 'Duas dessas no ano já é bastante.');
      return PERMITIDO;
    }
    case 'unidade': {
      const u = unidade403(op.unidade);
      if (!u || !unidadesDaCorp403(v, corp).some(x => x.id === u.id)) return bloqueio('impossivel', 'Essa unidade não existe aqui.');
      if (unidadeAtual403(v)?.id === u.id) return bloqueio('incompativel', 'Você já serve nela.');
      const anos = f ? (v.t - f.tCorp) / 12 : 0;
      if (u.anos && anos < u.anos) return bloqueio('requisito', `Pede ${u.anos} ${u.anos === 1 ? 'ano' : 'anos'} de corporação.`);
      if (u.oficial && !oficial(v)) return bloqueio('requisito', 'É para oficiais.');
      if (f && v.t - f.tUnidade < 12 && !u.curso) return bloqueio('incompativel', 'Mudou de unidade há pouco: um ano antes de pedir de novo.');
      if (u.curso && f?.curso?.ano === ano(v)) return bloqueio('incompativel', 'Um curso de seleção por ano.');
      if (u.curso && f?.cursos.includes(u.id)) return PERMITIDO;
      if (u.curso && v.corpo.forma < 35) return bloqueio('requisito', `O ${u.curso.nome} pede preparo físico (o teste de entrada reprova quem está fora de forma).`);
      return PERMITIDO;
    }
    case 'voluntariar': {
      if (!(corp === 'exercito' || corp === 'marinha' || corp === 'aeronautica')) return bloqueio('requisito', 'Missão de paz é para quem é das Forças.');
      if (f?.voluntario === ano(v)) return bloqueio('incompativel', 'O seu nome já está na lista.');
      if (!enviosPossiveis403(v).some(e => !e.guerra)) return bloqueio('impossivel', 'Não há missão de paz aberta para a sua Força agora.');
      return PERMITIDO;
    }
  }
}

/* ------------------------------------------------------------------------------------------------ a escolha da Força */

export function preferencia403(v: Vida): Forca | undefined {
  const n = v.fatos['forca_pref403'];
  return n === undefined ? undefined : FORCAS[n];
}

/* ------------------------------------------------------------------------------------------------ fazer */

export function fazerFarda403(v: Vida, op: OpFarda403): string {
  if (op.acao === 'forca') {
    v.fatos['forca_pref403'] = FORCAS.indexOf(op.forca);
    return `Se for servir, ${nomeDaForca(op.forca, pais(v))}: é ela que vai no concurso e no alistamento.`;
  }
  const f = farda403(v)!;
  const r = rngDe(v.id, 'farda403', op.acao, v.t, f.missoes, f.historico.length);
  if (op.acao === 'voluntariar') {
    f.voluntario = ano(v);
    nota(f, v.t, 'Pôs o nome na lista da missão de paz.');
    return 'Você pôs o seu nome na lista dos voluntários para a missão de paz. Se vier, vem com o ano.';
  }
  if (op.acao === 'unidade') {
    const u = unidade403(op.unidade)!;
    const nome = nomeUnidade403(v, u, f.corp);
    if (u.curso && !f.cursos.includes(u.id)) {
      const e = v.trabalho.atual;
      const chance = clamp(u.curso.chance + (v.corpo.forma - 55) / 140 + ((e?.desempenho ?? 60) - 60) / 300 + (v.mente.estresse > 70 ? -0.08 : 0), 0.04, 0.9);
      const passou = r.chance(chance);
      f.curso = { ano: ano(v), unidade: u.id, passou };
      v.mente.estresse = clamp(v.mente.estresse + 8);
      v.corpo.forma = clamp(v.corpo.forma + 3);
      if (!passou) {
        nota(f, v.t, `Não passou no ${u.curso.nome}.`);
        return `${u.curso.nome.replace(/^./, c => c.toUpperCase())}: semanas de privação de sono, frio e cobrança. Você não chegou ao fim — como a maioria. O ano que vem existe.`;
      }
      f.cursos.push(u.id);
      if (e) e.desempenho = clamp((e.desempenho ?? 60) + 6);
      escrever(v, { texto: `Concluiu o ${u.curso.nome} e entrou ${/^(a|o|os|as) /i.test(nome) ? 'n' + nome : `na unidade: ${nome}`}. Poucos da turma chegaram ao fim.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
      marcarFato(v, `curso403_${u.id}`);
    }
    f.unidade = u.id; f.tUnidade = v.t;
    nota(f, v.t, `Passou a servir em ${nome}.`);
    return `Agora você serve em ${nome}. ${u.sobre}`;
  }
  // a missão
  const m = MISSOES403[op.missao];
  const esc: Escolha403 | undefined = m.escolhas?.find(e => e.id === op.escolha);
  const tipo = esc?.tipo ?? 'normal';
  f.feito = f.feito?.ano === ano(v) ? f.feito : { ano: ano(v), ids: [] };
  f.feito.ids.push(m.id);
  f.missoes++;
  const e = v.trabalho.atual;
  const risco = clamp(m.risco + (esc?.risco ?? 0), 0, 1);
  v.mente.estresse = clamp(v.mente.estresse + 1 + Math.round(risco * 8));
  if (tipo === 'corrupcao') {
    const valor = arred((800 + r.int(0, 4) * 900) * custo(v) * (m.id === 'lavagem' ? 12 : m.id === 'laudo' ? 6 : 1));
    movimentoPorFora(v, 'corrupcao', valor);
    f.porFora += valor;
    v.mente.estresse = clamp(v.mente.estresse + 4);
    if (r.chance(0.15 + Math.min(0.2, f.porFora / (60000 * custo(v)) * 0.05))) {
      f.pad++;
      if (e) e.desempenho = clamp((e.desempenho ?? 60) - 15);
      abrirProcesso(v, r, 'corrupcao');
      const texto = `${m.nome}: ${fmt(valor)} por fora — e a corregedoria já sabia. Processo administrativo e processo na Justiça.`;
      nota(f, v.t, texto);
      escrever(v, { texto: `Pego pela corregedoria recebendo por fora (${m.nome.toLowerCase()}).`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
      return texto;
    }
    nota(f, v.t, `${m.nome}: aceitou por fora.`);
    return `${m.nome}: ${fmt(valor)} no bolso, por fora. Ninguém viu — por enquanto. Na corporação, essas coisas sempre aparecem um dia.`;
  }
  const experiencia = Math.min(0.1, ((v.t - f.tUnidade) / 12) * 0.02);
  const chance = clamp(0.8 - risco * 0.55 + ((e?.desempenho ?? 60) - 60) / 250 + (v.corpo.forma - 50) / 400 + experiencia + (temEquip40(v, 'lanterna') ? 0.02 : 0)
    // VIDA 40.3: quem treina no clube de tiro chega mais preparado (polícia e Forças).
    + (f.corp !== 'bombeiros' && f.corp !== 'pericia' && (v.armas40?.mira ?? 0) >= 40 ? 0.03 : 0), 0.12, 0.95);
  const deu = r.chance(chance);
  const sucesso = r.pick(m.sucesso), falha = r.pick(m.falha);
  if (deu) {
    f.sucessos++;
    if (e) e.desempenho = clamp((e.desempenho ?? 60) + 2 + Math.round(risco * 6));
    v.mente.felicidade = clamp(v.mente.felicidade + 2);
    let extra = '';
    const elogio = tipo === 'heroi' ? r.chance(0.7) : r.chance(0.12 + risco * 0.3);
    if (elogio) { f.elogios++; extra = ' Elogio em boletim.'; }
    if (tipo === 'heroi' && risco >= 0.5 && r.chance(0.3)) {
      const med = ehForca(f.corp) ? 'uma medalha por ato de bravura' : 'a medalha de bravura da corporação';
      f.medalhas.push({ ano: ano(v), nome: med });
      extra += ` E ${med}.`;
      escrever(v, { texto: `${m.nome}: ${sucesso} Recebeu ${med}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    } else if (risco >= 0.45) escrever(v, { texto: `${m.nome}: ${sucesso}`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    medalhaDeMerito(v, f);
    if (tipo === 'excesso' && r.chance(0.18)) { f.pad++; extra += ' Mas alguém filmou a parte que não precisava: processo administrativo.'; if (e) e.desempenho = clamp(e.desempenho - 6); }
    nota(f, v.t, `${m.nome}: deu certo.`);
    return `${sucesso}${extra}`;
  }
  if (e) e.desempenho = clamp((e.desempenho ?? 60) - 2);
  v.mente.estresse = clamp(v.mente.estresse + 4);
  let extra = '';
  if (tipo === 'excesso' && r.chance(0.35)) {
    f.pad++;
    if (e) e.desempenho = clamp(e.desempenho - 8);
    extra = ' Processo administrativo pelo excesso.';
    if (r.chance(0.3)) { abrirProcesso(v, r, 'violencia'); extra += ' E a denúncia virou processo na Justiça.'; }
  }
  const colete = temEquip40(v, 'colete') || ['ostensiva', 'federal', 'penal', 'exercito'].includes(f.corp) && ano(v) >= 1990;
  if (r.chance(m.ferir * (colete ? 0.6 : 1))) {
    const lesao = machucarNaBriga(v, r, risco >= 0.5 ? 2 : 1);
    if (lesao) {
      f.feridas++;
      f.afastadoAte = v.t + (risco >= 0.5 ? 4 : 2);
      extra += ` Você saiu ${flex(v.eu.genero, 'ferido', 'ferida', 'feride')} e ficou ${flex(v.eu.genero, 'afastado', 'afastada', 'afastade')} para se recuperar.`;
      const par = parceiro(v);
      if (par) par.vin.tensao = clamp(par.vin.tensao + 5);
      escrever(v, { texto: `${m.nome}: ${falha} Saiu ${flex(v.eu.genero, 'ferido', 'ferida', 'feride')} em serviço.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
    }
  }
  nota(f, v.t, `${m.nome}: deu errado.`);
  return `${falha}${extra}`;
}

const ehForca = (c: Corp403) => c === 'exercito' || c === 'marinha' || c === 'aeronautica';
/** Três, sete e doze elogios: a medalha de mérito. */
function medalhaDeMerito(v: Vida, f: Farda403): void {
  for (const n of [3, 7, 12]) {
    const nome = `medalha de mérito (${n} elogios)`;
    if (f.elogios >= n && !f.medalhas.some(m => m.nome === nome)) {
      f.medalhas.push({ ano: ano(v), nome });
      escrever(v, { texto: `Recebeu a ${nome} ${nomeCorporacao403(v, f.corp).replace(/^o /, 'do ').replace(/^a /, 'da ').replace(/^os /, 'dos ')}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    }
  }
}

/* ------------------------------------------------------------------------------------------------ envios */

/** Os envios abertos para a Força de hoje no país e no ano (os do catálogo e as guerras da época do país). */
export function enviosPossiveis403(v: Vida): { id: string; nome: string; texto: string; chance: number; guerra?: boolean }[] {
  const f = corpAtual403(v);
  if (!f || !ehForca(f)) return [];
  const p = pais(v), a = ano(v);
  const out: { id: string; nome: string; texto: string; chance: number; guerra?: boolean }[] = ENVIOS403
    .filter(x => (x.paises.includes(p) || x.paises.includes('*')) && x.forcas.includes(f as Forca) && a >= x.de && a <= x.ate)
    .map(x => ({ id: x.id, nome: x.nome, texto: x.texto, chance: x.chance, guerra: x.guerra }));
  // VIDA 68: os conflitos do país onde se serve (os reais, com data; os do futuro deste mundo) e as coalizões.
  if (!out.some(x => x.guerra)) out.push(...enviosDoConflito68(v, p, a));
  // As guerras da época do país (o pacote das eras) que o catálogo não conta.
  if (p !== 'BR' && !out.some(x => x.guerra)) {
    for (const g of guerrasDoPais(p)) {
      if (a >= g.de[0] && a <= g.ate[0]) out.push({ id: g.id, nome: g.nome, texto: `Enviado para ${g.nome}. O que se viu lá não cabe em carta.`, chance: 0.45, guerra: true });
    }
  }
  return out;
}

function enviar(v: Vida, f: Farda403, r: ReturnType<typeof rngDe>, x: { id: string; nome: string; texto: string; guerra?: boolean }): void {
  const a = ano(v);
  f.envios.push({ ano: a, id: x.id, nome: x.nome, guerra: x.guerra });
  const par = parceiro(v);
  if (par) par.vin.tensao = clamp(par.vin.tensao + (x.guerra ? 10 : 5));
  const e = v.trabalho.atual;
  if (e) e.desempenho = clamp((e.desempenho ?? 60) + 5);
  marcarFato(v, `envio403_${x.id}`);
  if (!x.guerra) {
    v.mente.felicidade = clamp(v.mente.felicidade + 2);
    v.financas.conta += arred(9000 * custo(v));
    if (x.id !== 'pt_abril') f.medalhas.push({ ano: a, nome: `medalha da missão (${x.nome})` });
    escrever(v, { texto: x.texto, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    nota(f, v.t, `Enviado: ${x.nome}.`);
    return;
  }
  marcarFato(v, 'veterano_guerra403');
  v.mente.estresse = clamp(v.mente.estresse + 15);
  v.mente.felicidade = clamp(v.mente.felicidade - 6);
  const ferido = r.chance(0.22) ? machucarNaBriga(v, r, 2) : undefined;
  if (ferido) { f.feridas++; f.afastadoAte = v.t + 6; }
  f.medalhas.push({ ano: a, nome: `medalha de campanha (${x.nome})` });
  escrever(v, { texto: `${x.texto}${ferido ? ` Voltou ${flex(v.eu.genero, 'ferido', 'ferida', 'feride')} — e voltou, o que muitos não fizeram.` : ` Voltou ${flex(v.eu.genero, 'inteiro', 'inteira', 'inteire')} por fora. Por dentro, levou tempo.`}`, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
  nota(f, v.t, `Enviado para ${x.nome}${ferido ? ` (${flex(v.eu.genero, 'ferido', 'ferida', 'feride')})` : ''}.`);
}

/* ------------------------------------------------------------------------------------------------ o ano */

export function anoDaFarda403(v: Vida): void {
  const f = farda403(v);
  if (!f) return;
  const a = ano(v);
  const r = rngDe(v.id, 'farda403:ano', a);
  if (f.afastadoAte !== undefined && v.t >= f.afastadoAte) f.afastadoAte = undefined;
  // Tempo de serviço: as medalhas de dez, vinte e trinta anos.
  const anos = Math.floor((v.t - (ehForca(f.corp) ? v.caminhos.militar?.tIngresso ?? f.tCorp : f.tCorp)) / 12);
  const metal = ['bronze', 'prata', 'ouro'];
  for (const [k, n] of [10, 20, 30].entries()) {
    const nome = ehForca(f.corp) && pais(v) === 'BR' ? `Medalha Militar de ${metal[k]} (${n} anos)` : `medalha de ${n} anos de serviço`;
    if (anos >= n && !f.medalhas.some(m => m.nome === nome)) {
      f.medalhas.push({ ano: a, nome });
      escrever(v, { texto: `${n} anos de farda: ${nome}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    }
  }
  // Três processos administrativos: a farda em jogo.
  if (f.pad >= 3 && r.chance(0.45)) {
    const corp = nomeCorporacao403(v, f.corp);
    encerrarEmprego(v, 'exclusão por processo administrativo');
    escrever(v, { texto: `Depois de ${f.pad} processos administrativos, foi excluído ${corp.replace(/^o /, 'do ').replace(/^a /, 'da ').replace(/^os /, 'dos ')}.`, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
    nota(f, v.t, 'Excluído por processo administrativo.');
    return;
  }
  // Os envios das Forças (não na formação).
  if (ehForca(f.corp) && !emFormacao403(v) && !f.envios.some(x => x.ano === a)) {
    const abertos = enviosPossiveis403(v);
    const voluntario = f.voluntario === a - 1 || f.voluntario === a;
    for (const x of abertos) {
      if (f.envios.some(y => y.id === x.id) && !x.guerra && x.id !== 'onu') continue;
      const ch = !x.guerra && voluntario ? 0.75 : x.chance;
      if (r.chance(ch)) { enviar(v, f, r, x); if (voluntario && !x.guerra) f.voluntario = undefined; break; }
    }
  }
}

import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
registrarExtra38(['farda403'], disponibilidadeFarda403 as never, fazerFarda403 as never);
registrarGanchoDoAno39(v => anoDaFarda403(v));
