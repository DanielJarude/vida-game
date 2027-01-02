/**
 * Vida social.
 *
 * Toda relação não familiar nasce num AMBIENTE concreto — esta turma, este
 * emprego, este time de futebol — e se mantém enquanto há convivência. Sem
 * convivência, esfria; em outra cidade, esfria mais rápido. A proximidade
 * cresce com compatibilidade (temperamento da pessoa × traços que o jogador
 * construiu) e com o tempo que o jogador decide dedicar a ela.
 *
 * Estágios: conhecido → colega → amigo → amigo próximo (ou afastado).
 * Nada disso é uma barra para farmar: o jogador não vê números, e o que
 * mais pesa é estar junto ao longo dos anos.
 */

import { ondeDaRotina, ROTINAS_SOCIAIS } from './rotinasSociais';
import { emComum, gostosDoProtagonista } from './jeito';
import type { Rng } from '../rng';
import { noticiasDoAno71 } from './amigos71';
import { familiaLiga55, contatoReal, desgasteSemConvivio, soReacao } from './desgaste';
import { clamp } from '../rng';
import type { Convivio, Pessoa, Vida, Vinculo } from '../tipos';
import { escrever, idade, idadePessoa, lembrarCom, vinculosVivos, foraDaParceria } from '../nucleo';
import { criarPessoa, vincular } from '../pessoas';
import { cidadeJaExiste55, cidadesDoPais, municipio, paisDaCidade } from '../dados/lugares';
import { moraComFamiliaDeOrigem } from './domicilio';
import { academiaEmCasa } from './lar';
import { flex } from '../texto';
import { rngDe } from '../rng';
import { carreiraDeAdulto, empregarAdulto } from './filhos';
import { registrarFase } from './relacoes';
import { ehAmizade, romper } from './lacos';
import { livreParaRomance } from './estadoConjugal';

/** Quem tem carreira acompanhada de perto: a parceria (até a de namoro), o amigo próximo, quem é muito próximo. */
export const importaParaCarreira = (vin: Vinculo) => (!!vin.romance && ['namoro', 'morando_junto', 'casamento'].includes(vin.romance.estagio)) || vin.estagio === 'amigo_proximo' || vin.proximidade >= 60;

/* ------------------------------------------------------------ Ambientes */

export interface Ambiente {
  chave: string;
  tipo: Convivio;
  /** Faixa de idade das pessoas desse ambiente. */
  idade: [number, number];
  /** Quantas pessoas novas aparecem por ano ali. */
  fluxo: number;
  descricao: string;
}

function grupoEscolar(etapa: string): string {
  return etapa === 'creche' || etapa === 'pre' ? 'infantil' : etapa === 'medio' ? 'medio' : etapa === 'fundamental1' ? 'fund1' : 'fund2';
}

export function ambientesAtuais(v: Vida): Ambiente[] {
  const out: Ambiente[] = [];
  const i = idade(v);
  const cidade = v.moradia.municipioId;
  const b = v.educacao.basica;
  if (b) {
    const g = grupoEscolar(b.etapa);
    out.push({
      chave: `escola:${cidade}:${b.rede}:${g}`, tipo: 'escola',
      idade: [i - 1, i + 1], fluxo: g === 'infantil' ? 1 : 2,
      descricao: g === 'medio' ? 'no ensino médio' : g === 'infantil' ? 'na escolinha' : 'na escola'
    });
  }
  const m = v.educacao.matricula;
  if (m && m.modalidade === 'presencial' && !m.trancado) {
    out.push({ chave: `faculdade:${m.cursoId}:${m.tInicio}`, tipo: 'faculdade', idade: [Math.max(17, i - 3), i + 6], fluxo: 2, descricao: 'na faculdade' });
  }
  const e = v.trabalho.atual;
  if (e && e.contrato !== 'informal') {
    out.push({ chave: `trabalho:${e.empregador}:${e.tInicio}`, tipo: 'trabalho', idade: [Math.max(18, i - 15), Math.min(66, i + 20)], fluxo: 1.5, descricao: 'no trabalho' });
  }
  for (const rot of v.rotinas) {
    const social = ROTINAS_SOCIAIS[rot.id];
    if (!social) continue;
    // VIDA 12.8: quem treina na academia de casa não conhece ninguém na academia.
    if (rot.id === 'academia' && academiaEmCasa(v)) continue;
    // Criança faz amizade com criança: na igreja há adultos, mas o amigo de uma criança de 6 anos tem 6 anos.
    const amplitude = i < 14 ? Math.min(2, social.amplitude) : i < 18 ? Math.min(4, social.amplitude) : social.amplitude;
    out.push({ chave: `rotina:${rot.id}:${cidade}`, tipo: 'rotina', idade: [Math.max(i < 18 ? 3 : 16, i - amplitude), i + amplitude], fluxo: social.fluxo, descricao: ondeDaRotina(v, rot.id) ?? social.onde });
  }
  if (i >= 4 && i <= 16 && moraComFamiliaDeOrigem(v)) {
    out.push({ chave: `vizinhanca:${cidade}:${v.moradia.tInicio}`, tipo: 'vizinhanca', idade: [i - 2, i + 2], fluxo: 0.6, descricao: 'na rua de casa' });
  }
  return out;
}

/** Rotinas que colocam o jogador em contato com gente (preenchido por `rotinas`). */
export { ROTINAS_SOCIAIS };

/* ---------------------------------------------------------- Compatibilidade */

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 1000) / 1000;
}

/** −1..1: o quanto o jeito da pessoa combina com o jeito que o jogador vem sendo. */
/** Os gostos do protagonista, lidos uma vez por instante (a compatibilidade é calculada para muita gente no mesmo ano). */
const cacheDeGostos = new WeakMap<Vida, { t: number; n: number; g: ReturnType<typeof gostosDoProtagonista> }>();
function gostosEmCache(v: Vida) {
  const c = cacheDeGostos.get(v);
  if (c && c.t === v.t && c.n === v.biografia.length) return c.g;
  const g = gostosDoProtagonista(v);
  cacheDeGostos.set(v, { t: v.t, n: v.biografia.length, g });
  return g;
}

export function compatibilidade(v: Vida, p: Pessoa): number {
  const t = v.personalidade.tracos;
  const tp = p.temperamento;
  const norm = (x: number) => Math.max(-1, Math.min(1, x / 40));
  const parecido = (a: number, b: number) => 1 - Math.abs(a - b); // 1..-1
  let c = 0;
  c += parecido(norm(t.sociabilidade), tp.extroversao) * 0.25;
  c += (norm(t.empatia) * 0.5 + 0.5) * tp.afabilidade * 0.25; // gente afável se dá bem com quem é empático
  c += parecido(norm(t.disciplina - t.impulsividade), tp.responsabilidade) * 0.2;
  c += tp.afabilidade * 0.1 + tp.estabilidade * 0.05;
  const quimica = hash(v.id + p.id) * 2 - 1; // afinidade que não se explica
  // VIDA 12.6: o que os dois gostam de fazer (os gostos dela que você pratica) aproxima — um gosto em comum vale um pouco.
  const comum = idade(v) >= 10 ? emComum(v, p, gostosEmCache(v)).length : 0;
  return Math.max(-1, Math.min(1, c * 0.6 + quimica * 0.55 + comum * 0.07));
}

/* ------------------------------------------------------------- Convívio */

export function recalcularConvivio(v: Vida): void {
  // Na prisão não há casa, escola nem trabalho de fora: só as visitas (que são contato, não convívio).
  if (v.justica?.prisao) { for (const { vin } of vinculosVivos(v)) vin.convivio = []; return; }
  const chaves = new Map(ambientesAtuais(v).map(a => [a.chave, a.tipo]));
  const naCasaDosPais = moraComFamiliaDeOrigem(v);
  const cidade = v.moradia.municipioId;
  for (const { p, vin } of vinculosVivos(v)) {
    const conv: Convivio[] = [];
    // Casa
    if (moraJunto(v, p, vin, naCasaDosPais)) conv.push('casa');
    // Ambiente de origem ainda frequentado — por quem ainda está na cidade (ou online).
    if (vin.ambiente && chaves.has(vin.ambiente) && (p.municipioId === cidade || chaves.get(vin.ambiente) === 'online')) conv.push(chaves.get(vin.ambiente)!);
    // Mesma cidade, família: contato de fim de semana
    if (!conv.includes('casa') && vin.parentesco && p.municipioId === cidade && vin.parentesco !== 'pet') conv.push('vizinhanca');
    vin.convivio = conv;
  }
}

function moraJunto(v: Vida, p: Pessoa, vin: Vinculo, naCasaDosPais: boolean): boolean {
  const par = vin.parentesco;
  // Casal mora junto — a não ser que um dos dois esteja em outra cidade (relação à distância).
  if (vin.romance && (vin.romance.estagio === 'morando_junto' || vin.romance.estagio === 'casamento') && !foraDaParceria(vin.romance)) return p.municipioId === v.moradia.municipioId;
  if (naCasaDosPais) {
    // Na casa de um irmão, ele é o dono da casa: continua morando junto (antes, perdia a "casa" todo ano e a mudança se repetia).
    if (v.moradia.tipo === 'parente' && v.moradia.anfitriaoId === p.id) return p.municipioId === v.moradia.municipioId;
    if (vin.convivio.includes('casa')) return p.municipioId === v.moradia.municipioId && !saiuDeCasa(v, p, vin);
    return false;
  }
  if (par === 'filho' || par === 'enteado') return vin.convivio.includes('casa') && !saiuDeCasa(v, p, vin);
  if (par === 'pet') return vin.convivio.includes('casa');
  return false;
}

/** Irmãos e filhos crescem e saem de casa. */
function saiuDeCasa(v: Vida, p: Pessoa, vin: Vinculo): boolean {
  if (vin.parentesco !== 'irmao' && vin.parentesco !== 'meio_irmao' && vin.parentesco !== 'filho' && vin.parentesco !== 'enteado') return false;
  return v.fatos[`saiu_de_casa_${p.id}`] !== undefined;
}

/** Um momento difícil passa (ou deixa de ser "recente"). */
export function limparApertos(v: Vida): void {
  for (const p of Object.values(v.pessoas)) if (p.aperto && v.t - p.aperto.t > 36) p.aperto = undefined;
}

/* ------------------------------------------------------ Gente nova */

function populacaoAtiva(v: Vida): number {
  return vinculosVivos(v).filter(x => !x.vin.parentesco && x.vin.estagio !== 'afastado').length;
}

export function conhecerGente(v: Vida, r: Rng): void {
  const i = idade(v);
  if (i < 2) return;
  for (const amb of ambientesAtuais(v)) {
    const jaTem = vinculosVivos(v).filter(x => x.vin.ambiente === amb.chave).length;
    const primeiraVez = jaTem === 0;
    let n = primeiraVez ? Math.ceil(amb.fluxo * 1.6) : r.chance(amb.fluxo % 1) ? Math.ceil(amb.fluxo) : Math.floor(amb.fluxo);
    if (populacaoAtiva(v) > 30) n = Math.min(n, 1);
    if (jaTem >= 8) n = 0;
    for (let k = 0; k < n; k++) {
      const idadeP = Math.max(amb.tipo === 'escola' ? 2 : 0, r.int(amb.idade[0], amb.idade[1]));
      const p = criarPessoa(v, r, { idade: idadeP, municipioId: v.moradia.municipioId });
      p.ocupacao = idadeP < 18 || amb.tipo === 'escola' || amb.tipo === 'faculdade' ? 'estudante' : undefined;
      if (amb.tipo === 'trabalho') p.renda = 2500;
      vincular(v, p, { origem: amb.tipo, proximidade: r.int(8, 20), convivio: [amb.tipo], estagio: 'conhecido' });
      v.vinculos[p.id].ambiente = amb.chave;
    }
  }
  podarDesconhecidos(v);
}

/** Gente que nunca chegou a importar e não convive mais sai da memória do jogo. */
function podarDesconhecidos(v: Vida): void {
  const citados = new Set(v.biografia.flatMap(e => e.pessoas ?? []));
  for (const { p, vin } of vinculosVivos(v)) {
    if (vin.parentesco || vin.romance) continue;
    if (vin.convivio.length > 0 || citados.has(p.id)) continue;
    if ((vin.estagio === 'conhecido' || vin.estagio === 'colega') && vin.historia.length === 0 && vin.proximidade < 25) {
      delete v.vinculos[p.id];
      delete v.pessoas[p.id];
    }
  }
}

/* ------------------------------------------------------ Evolução */

const ORDEM: Record<string, number> = { conhecido: 0, colega: 1, amigo: 2, amigo_proximo: 3, afastado: -1, ex_amigo: -2, rival: 0 };

const proximosAtuais = (v: Vida) => vinculosVivos(v).filter(x => !x.vin.parentesco && x.vin.estagio === 'amigo_proximo').length;

export function limiteDeAmigos(v: Vida): number {
  const s = v.personalidade.tracos.sociabilidade;
  const i = idade(v);
  const base = i < 6 ? 2 : i < 30 ? 5 : i < 60 ? 4 : 3;
  return Math.max(1, Math.round(base + s / 30));
}

export function processarSocial(v: Vida, r: Rng): void {
  const i = idade(v);
  const cidade = v.moradia.municipioId;
  const linhas: { prioridade: number; fazer: () => void }[] = [];
  noticiasDoAno71(v);

  for (const { p, vin } of vinculosVivos(v)) {
    if (p.especie) continue;
    // A proximidade do começo do ano: é por ela que se diz se a relação se aproxima ou esfria (`lacos.estadoDaRelacao`).
    vin.proxAno = vin.proximidade;
    // VIDA 77: quem convive, e quem está num romance de agora, falou com você este ano. O registro ficava só no ramo dos
    // amigos e da família: o cônjuge de uma vida inteira, ao virar ex, "reaparecia" depois de 49 anos sem se falar.
    if (vin.convivio.length > 0 || (vin.romance && vin.romance.estagio !== 'ex')) vin.tUltimoContato = v.t;
    vin.tensao = Math.round(vin.tensao * 0.65);
    // O conflito aberto: o tempo esfria o que não era grave; o que segue fervendo entre amigos endurece em ruptura.
    const conf = vin.conflito;
    if (conf) {
      if (v.t - conf.t >= 36 && vin.tensao < 30) vin.conflito = undefined;
      else if (ehAmizade(vin) && vin.tensao >= 60 && vin.proximidade < 30 && !vin.ruptura) romper(v, p, vin, `Depois da briga sobre ${conf.assunto}, nenhum dos dois procurou o outro — e a amizade acabou.`, 'ambos');
    }

    if (vin.parentesco && ['filho', 'enteado', 'neto', 'bisneto'].includes(vin.parentesco)) continue; // sistema de filhos
    if (vin.parentesco) {
      // Família: proximidade anda devagar; distância pesa pouco, ausência de contato pesa.
      if (vin.parentesco === 'mae' || vin.parentesco === 'pai' || vin.parentesco === 'irmao' || vin.parentesco === 'meio_irmao') familiaLiga55(v, vin);
      const junto = vin.convivio.length > 0;
      const contatoRecente = contatoReal(v, vin, 24);
      const alvo = junto ? 70 : contatoRecente ? 55 : 40;
      vin.proximidade = clamp(Math.round(vin.proximidade + (alvo - vin.proximidade) * 0.08 + r.normal() * 1.5));
      if (junto) vin.tUltimoContato = v.t;
      continue;
    }
    if (vin.romance && vin.romance.estagio !== 'ex') continue; // romance tem seu próprio sistema

    const c = compatibilidade(v, p);
    const junto = vin.convivio.length > 0;
    const outraCidade = p.municipioId !== cidade;
    // Conviver cria a CHANCE de uma amizade; o gesto correspondido (seu ou da pessoa) é que a faz acontecer.
    // Criança faz amigo brincando; adolescente, quase; adulto, só quando alguém dá o passo e o outro vem.
    const gesto = vin.aproximacao !== undefined && v.t - vin.aproximacao <= 24;
    const distante = vin.distancia !== undefined && v.t - vin.distancia < 60;
    const antesEst = vin.estagio ?? 'conhecido';
    const aindaNaoAmigo = antesEst === 'conhecido' || antesEst === 'colega' || antesEst === 'afastado';
    let delta: number;
    if (junto) {
      // Bem-estar é disposição para gente: quem anda muito para baixo se recolhe um pouco (sem romper nada).
      delta = 3 + c * 11 + v.personalidade.tracos.sociabilidade / 25 + clamp((v.mente.felicidade - 50) / 20, -2, 1.5) + r.normal() * 4;
      vin.tUltimoContato = v.t;
      if (c < -0.35 && r.chance(0.25)) vin.tensao = clamp(vin.tensao + 25);
    } else {
      // REWORK 4: o desgaste é contextual (contato, digital incluído; distância; história; confiança; temperamento).
      delta = desgasteSemConvivio(v, p, vin);
      if (soReacao(v, vin)) vin.confianca = clamp(vin.confianca - 2);
    }
    // Sem gesto, a convivência vira familiaridade, não amizade: o afeto de quem só divide o lugar cresce devagar.
    // (Com muita afinidade, a familiaridade cresce um pouco mais depressa — é o que às vezes vira amizade sem que ninguém "decida".)
    if (junto && aindaNaoAmigo && !gesto && i >= 12) delta = Math.min(delta, i < 18 ? 5 : c > 0.45 ? 5 : 3);
    // Quem tomou distância (ou pôs limites) não se aproxima por conviver — e o que havia esfria.
    if (distante) delta = Math.min(delta, ORDEM[antesEst] >= 2 ? -5 : 0);
    delta -= vin.tensao / 12;
    vin.proximidade = clamp(Math.round(vin.proximidade + clamp(delta, -15, 10)));
    // Colega é colega: o afeto de quem ainda não virou amigo tem teto.
    if ((vin.estagio === 'colega' || vin.estagio === 'conhecido') && vin.proximidade > 58) vin.proximidade = 58;
    if (junto && vin.tensao < 30) vin.confianca = clamp(Math.round(vin.confianca + ((vin.estagio === 'amigo_proximo' ? 80 : vin.estagio === 'amigo' ? 65 : 40) - vin.confianca) * 0.08));

    const conhecidosHa = (v.t - vin.tInicio) / 12;
    const antes = vin.estagio ?? 'conhecido';
    // Ex-amigo e rival não mudam por conviver: a ex-amizade só volta pela reconciliação (de um lado e do outro);
    // a rivalidade se desfaz quando a convivência acaba.
    if (antes === 'ex_amigo') { vin.proximidade = Math.min(vin.proximidade, 45); continue; }
    if (antes === 'rival') {
      if (!junto && v.t - vin.tUltimoContato >= 36) { vin.estagio = 'conhecido'; registrarFase(v, vin, 'conhecido'); }
      continue;
    }
    // A implicância que virou briga de verdade, entre quem convive e não se dá: rivalidade (escola, trabalho, esporte).
    if ((antes === 'colega' || antes === 'conhecido') && junto && c < -0.2 && i >= 10 && (vin.conflito || vin.historia.filter(h => h.tipo === 'conflito').length >= 2)) {
      vin.estagio = 'rival';
      registrarFase(v, vin, 'rival');
      lembrarCom(v, p.id, `A implicância com ${p.nome} virou rivalidade ${descricaoOrigem(v, vin)}.`, 'conflito', 2);
      continue;
    }
    let depois = antes;
    const amigosAtuais = vinculosVivos(v).filter(x => !x.vin.parentesco && (x.vin.estagio === 'amigo' || x.vin.estagio === 'amigo_proximo')).length;
    // O passo de colega para amigo: na infância, basta conviver; na adolescência, às vezes basta;
    // depois, precisa de um gesto correspondido nos últimos dois anos.
    // Raro, entre adultos: anos lado a lado com muita afinidade às vezes viram amizade sem gesto marcado.
    const podeVirarAmigo = !distante && (i < 12 || gesto || (i < 18 && r.chance(0.4)) || (junto && c > 0.45 && conhecidosHa >= 3 && r.chance(0.2)));
    // Amigo próximo: tempo, afeto e uma história que não é só de convivência (apoio, confidência, costume).
    const historiaFunda = vin.historia.some(h => h.tipo === 'apoio' || h.tipo === 'ritual' || h.tipo === 'descoberta' || h.tipo === 'reconciliacao' || (h.tipo === 'amizade' && !h.texto.startsWith('Viraram amigos')));
    const podeAprofundar = !distante && (i < 18 ? conhecidosHa >= 5 : gesto && historiaFunda);
    if (antes === 'afastado') {
      if (junto && vin.proximidade >= 45 && podeVirarAmigo) depois = 'amigo';
    } else if (vin.proximidade < 28 && ORDEM[antes] >= 2) {
      depois = 'afastado';
    } else if (antes === 'conhecido' && junto && vin.proximidade >= 20) {
      depois = 'colega';
    } else if (antes === 'colega' && vin.proximidade >= 45 && conhecidosHa >= 1 && amigosAtuais < limiteDeAmigos(v) && podeVirarAmigo) {
      depois = 'amigo';
    } else if (antes === 'amigo' && vin.proximidade >= 75 && conhecidosHa >= 4 && proximosAtuais(v) < 3 && podeAprofundar) {
      depois = 'amigo_proximo';
    } else if (antes === 'colega' && !junto && vin.proximidade < 20) {
      depois = 'conhecido';
    }
    if (depois !== antes) {
      vin.estagio = depois;
      registrarFase(v, vin, depois === 'amigo' && antes === 'afastado' ? 'reconciliacao' : depois);
      const onde = descricaoOrigem(v, vin);
      if (depois === 'amigo' && antes !== 'afastado') {
        linhas.push({ prioridade: 2, fazer: () => {
          escrever(v, { texto: textoNovaAmizade(v, p, onde), relevancia: 'biografia', tema: 'amizade', tom: 'bom', pessoas: [p.id], evento: { tipo: 'amizade', pessoaId: p.id, peso: 20 } });
          lembrarCom(v, p.id, `Viraram amigos ${onde}.`, 'amizade', 2);
          // REWORK 11 · NPC-11.1: a amizade que nasceu só da convivência ganha o costume que a fez (antes, 11% das
          // amizades não tinham nada vivido junto além do "viraram amigos": a ficha ficava vazia de verdade).
          if (!vin.historia.some(h => h.tipo !== 'inicio' && h.tipo !== 'amizade' && !/anos de amizade/.test(h.texto))) lembrarCom(v, p.id, costumeDaAmizade(v, vin, p.id), 'ritual', 1);
        } });
      } else if (depois === 'amigo' && antes === 'afastado') {
        linhas.push({ prioridade: 2, fazer: () => { escrever(v, { texto: `A amizade com ${p.nome} voltou a ser o que era.`, relevancia: 'biografia', tema: 'amizade', tom: 'bom', pessoas: [p.id], evento: { tipo: 'reconciliacao', pessoaId: p.id, peso: 20 } }); lembrarCom(v, p.id, 'A amizade voltou.', 'reconciliacao', 2); } });
      } else if (depois === 'amigo_proximo') {
        linhas.push({ prioridade: 3, fazer: () => {
          escrever(v, { texto: variante(v, 'proximo', [
            `${p.nome} passou a ser das pessoas mais próximas da sua vida.`,
            ...(idade(v) < 13 ? [`Quando acontece alguma coisa, boa ou ruim, você corre para contar a ${p.nome}.`] : [`Em algum momento, sem aviso, ${p.nome} virou a primeira pessoa para quem você liga.`]),
            `${p.nome} já sabia das coisas antes de você contar para qualquer outra pessoa.`,
            `A amizade com ${p.nome} virou daquelas que não precisam de explicação.`,
            ...(idade(v) < 13 ? [
              `${p.nome} já tem escova de dente na sua casa.`,
              `Na lista de emergência da sua cabeça, ${p.nome} vem logo depois da família.`,
              `Você contou a ${p.nome} o que não tinha contado a ninguém. Era sobre um medo, e ${flex(p.genero, 'ele', 'ela', 'elu')} tinha o mesmo.`,
              `Quando perguntam pelos seus irmãos, você quase conta ${p.nome} junto.`
            ] : [`${p.nome} entrou para a lista curta de quem você chamaria às três da manhã.`])
          ]), relevancia: 'biografia', tema: 'amizade', tom: 'bom', pessoas: [p.id], evento: { tipo: 'amizade', pessoaId: p.id, peso: 35 } });
          lembrarCom(v, p.id, 'Viraram amigos de verdade.', 'amizade', 3);
        } });
      } else if (depois === 'afastado' && antes === 'amigo_proximo') {
        linhas.push({ prioridade: 3, fazer: () => { escrever(v, { texto: textoAfastamento(v, p, outraCidade), relevancia: 'biografia', tema: 'amizade', tom: 'ruim', pessoas: [p.id], evento: { tipo: 'amizade_fim', pessoaId: p.id, peso: 25 } }); lembrarCom(v, p.id, outraCidade ? 'A distância afastou vocês.' : 'Foram se afastando.', 'distancia', 1); } });
      } else if (depois === 'afastado' && antes === 'amigo') {
        // REWORK 4: o afastamento conta COMO foi (de onde vinha a amizade, há quanto tempo, a distância, o que sobrou
        // na rede) — não uma de cinco frases iguais em toda vida.
        linhas.push({ prioridade: 1, fazer: () => escrever(v, { texto: textoDoEsfriar(v, p, vin, outraCidade), relevancia: 'cotidiano', tema: 'amizade', pessoas: [p.id] }) });
      }
    }
  }
  // No máximo duas linhas sociais por ano — o resto acontece sem narração.
  linhas.sort((a, b) => b.prioridade - a.prioridade).slice(0, i < 6 ? 1 : 2).forEach(l => l.fazer());
}

/**
 * A vida própria de quem não é da família: estudante cresce e arruma
 * trabalho, trabalho às vezes acaba. Vale para amigos e parceiros.
 */
export function envelhecerConhecidos(v: Vida, r: Rng): void {
  const cota = { bio: 0 };
  for (const { p, vin } of vinculosVivos(v)) {
    if (p.especie || vin.parentesco) continue;
    const i = idadePessoa(v, p);
    // Quem importa (a parceria, o amigo próximo) tem carreira de verdade — a mesma dos filhos adultos (`filhos.carreiraDeAdulto`):
    // cargo, renda e texto mudam juntos (nunca "advogada júnior" desempregada com salário congelado).
    if (i >= 18 && i < 75 && importaParaCarreira(vin)) {
      const romance = !!vin.romance && ['namoro', 'morando_junto', 'casamento'].includes(vin.romance.estagio);
      const res = carreiraDeAdulto(v, rngDe(v.id, 'carreira', p.id, v.t), p, vin, cota, romance);
      if (res === 'perdeu' && romance) v.mente.estresse = clamp(v.mente.estresse + 6);
    } else if (i >= 18 && (p.ocupacao === 'estudante' || (!p.ocupacao && p.renda === 0))) {
      if (r.chance(i >= 23 ? 0.6 : 0.3) && !empregarAdulto(v, p, i)) {
        const nivel = hash(p.id) ; // cada pessoa tem sua sorte, estável
        p.renda = Math.round((1500 + nivel * 6500 + (i >= 30 ? 1500 : 0)) / 10) * 10;
        p.ocupacao = undefined; p.ocupacaoId = undefined;
      }
    } else if (p.renda > 0 && i < 65 && r.chance(0.05)) {
      p.renda = 0;
      p.aperto = { tipo: 'desemprego', t: v.t };
      // O cargo acompanha a renda: quem perdeu o trabalho não segue "empregado" no cabeçalho.
      if (p.ocupacaoId || (p.ocupacao && p.ocupacao !== 'estudante')) { p.ocupacao = flex(p.genero, 'desempregado', 'desempregada', 'desempregade'); p.ocupacaoId = undefined; }
    } else if (p.renda === 0 && i >= 18 && i < 65 && r.chance(0.5)) {
      if (!empregarAdulto(v, p, i)) {
        p.renda = Math.round((1500 + hash(p.id) * 6500) / 10) * 10;
        if (p.ocupacao?.startsWith('desempregad')) p.ocupacao = undefined;
        p.ocupacaoId = undefined;
      }
    } else if (i >= 65 && p.renda > 0 && r.chance(0.3)) {
      p.renda = Math.max(1620, Math.round(p.renda * 0.7));
      p.ocupacao = p.genero === 'feminino' ? 'aposentada' : 'aposentado';
    }
    // Resolvido não é esquecido: a relação ainda lembra, um ano depois, quem esteve por perto.
    if (p.aperto?.tipo === 'desemprego' && p.renda > 0) { if (v.t - p.aperto!.t < 24) p.aperto!.resolvido ??= v.t; else p.aperto = undefined; }
    // A vida de um amigo próximo também acontece — e fica na história de vocês.
    if (vin.estagio === 'amigo_proximo' && !vin.romance) {
      if (!p.parceiroId && i >= 22 && i <= 50 && r.chance(0.07) && livreParaRomance(v, p)) {
        p.parceiroId = 'fora';
        lembrarCom(v, p.id, `Casou${r.chance(0.5) ? ', e você estava lá' : ''}.`, 'romance', 1);
      }
      const anos = Math.floor((v.t - vin.tInicio) / 12);
      if ((anos === 25 || anos === 50) && !vin.historia.some(h => h.texto.startsWith(anos === 25 ? 'Vinte e cinco anos' : 'Cinquenta anos'))) {
        lembrarCom(v, p.id, anos === 25 ? 'Vinte e cinco anos de amizade.' : 'Cinquenta anos de amizade.', 'amizade', 2);
      }
    }
    // Amigos também mudam de cidade — e a amizade passa a ser à distância.
    const amigo = vin.estagio === 'amigo' || vin.estagio === 'amigo_proximo';
    if (amigo && i >= 20 && i <= 60 && !vin.romance && p.municipioId === v.moradia.municipioId && r.chance(0.02)) {
      const outras = cidadesDoPais(paisDaCidade(p.municipioId)).filter(m => m.id !== p.municipioId && cidadeJaExiste55(m.id, v.t));
      // VIDA 68: num país de uma cidade grande só (o Catar), muda-se para qualquer outra.
      const grandes = outras.filter(m => m.perfil === 'metropole' || m.perfil === 'capital');
      const destino = r.pick(grandes.length ? grandes : outras);
      p.municipioId = destino.id;
      escrever(v, { texto: variante(v, 'amigo_mudou', [
        `${p.nome} se mudou para ${destino.nome}. A amizade passou a caber no celular.`,
        `${p.nome} arrumou as malas para ${destino.nome}. Fizeram uma despedida no bar de sempre.`,
        `${p.nome} foi morar em ${destino.nome}. Prometeram se visitar.`
      ]), relevancia: vin.estagio === 'amigo_proximo' ? 'biografia' : 'cotidiano', tema: 'amizade', pessoas: [p.id] });
      lembrarCom(v, p.id, `Mudou-se para ${destino.nome}.`, 'distancia', 1);
    }
  }
}

/* --------------------------------------------- REWORK 11 · NPC-11.1: a origem que o motor conhece, em palavras certas */

const OCUPACOES_DE_ATLETA = new Set(['jogador_futebol', 'atleta', 'jogador_basquete', 'tenista']);
const ESPORTE_DA_ROTINA: Record<string, string> = { futebol: 'futebol', time_escola: 'futebol', volei: 'volei', basquete: 'basquete', tenis: 'tenis', natacao: 'natacao', atletismo: 'atletismo', lutas: 'lutas' };

/** O emprego de um ambiente `trabalho:<empregador>:<tInicio>` (o de agora, o paralelo ou um do histórico). */
function empregoDoAmbiente(v: Vida, a: string) {
  const resto = a.slice('trabalho:'.length);
  const k = resto.lastIndexOf(':');
  const emp = k >= 0 ? resto.slice(0, k) : resto;
  const t = k >= 0 ? Number(resto.slice(k + 1)) : NaN;
  return [v.trabalho.atual, v.trabalho.paralela, ...v.trabalho.historico].find(e => e && e.empregador === emp && (Number.isNaN(t) || e.tInicio === t));
}

/**
 * O companheiro de time de quem foi atleta profissional: 'atual' (o clube de agora) ou 'ex'. Não é "do trabalho": o
 * vestiário tem nome próprio.
 */
export function colegaDeEquipe(v: Vida, vin: Vinculo): 'atual' | 'ex' | undefined {
  const a = vin.ambiente ?? '';
  if (!a.startsWith('trabalho:')) return undefined;
  const e = empregoDoAmbiente(v, a);
  if (!e || !OCUPACOES_DE_ATLETA.has(e.ocupacaoId)) return undefined;
  return e === v.trabalho.atual ? 'atual' : 'ex';
}

/** Em que fase de um esporte você estava num instante: na base, no profissional — ou fora de qualquer carreira dele. */
function faseNoEsporte(v: Vida, d: string, t: number): 'base' | 'profissional' | undefined {
  const cs = [...(v.caminhos.carreirasEsportivas ?? []), ...(v.caminhos.esporte ? [v.caminhos.esporte] : [])].filter(c => c.modalidade === d && c.tInicio <= t && (c.tFim === undefined || c.tFim >= t));
  const c = cs[cs.length - 1];
  if (!c) return undefined;
  return c.fase === 'base' || (c.fase === 'encerrada' && !(c.temporadas?.length)) || t < c.tFase ? 'base' : 'profissional';
}

export function descricaoOrigem(v: Vida, vin: Vinculo): string {
  const a = vin.ambiente ?? '';
  if (a.startsWith('escola:')) return a.includes(':medio') ? 'no ensino médio' : a.includes(':infantil') ? 'na escolinha' : 'na escola';
  if (a.startsWith('faculdade:')) return 'na faculdade';
  if (a.startsWith('trabalho:')) {
    // REWORK 11 · NPC-11.1: o companheiro do clube não é "do trabalho".
    const e = colegaDeEquipe(v, vin) ? empregoDoAmbiente(v, a) : undefined;
    if (e) return e.ocupacaoId === 'tenista' ? 'no circuito' : e.ocupacaoId === 'atleta' ? 'na equipe' : 'no time';
    return 'no trabalho';
  }
  if (a.startsWith('rotina:')) {
    // REWORK 11 · NPC-11.1: "no futebol" diz o lugar, não a origem real: a base do clube, a pelada de quem já era
    // profissional, o time do bairro.
    const id = a.split(':')[1];
    const d = ESPORTE_DA_ROTINA[id];
    if (d && id !== 'time_escola') {
      const fase = faseNoEsporte(v, d, vin.tInicio);
      if (fase === 'base') return 'na base';
      if (fase === 'profissional') return d === 'futebol' ? 'na pelada, fora do clube' : 'nos treinos por fora';
      if ((v.rotinas.find(r => r.id === id)?.nivel ?? 0) === 1) return d === 'futebol' ? 'no time do bairro' : 'na equipe do bairro';
    }
    return ondeDaRotina(v, id) ?? 'por aí';
  }
  if (a.startsWith('vizinhanca:')) return 'na rua de casa';
  // A origem romântica (o app, a noite, a viagem) é contexto — dita como foi, não como "amigos em comum".
  const via = vin.contexto?.via;
  if (via === 'app') return 'pelo aplicativo';
  if (via === 'noite') return 'numa noite fora';
  if (via === 'viagem') return 'numa viagem';
  if (via === 'evento') return 'num evento';
  if (vin.origem === 'apresentado') return 'por amigos em comum';
  // Sem o lugar gravado: onde convivem hoje (ou a origem) diz o bastante — "por aí" só quando nada diz.
  const lugar = vin.convivio.find(x => x !== 'casa') ?? vin.origem;
  if (lugar === 'escola') return 'na escola';
  if (lugar === 'faculdade') return 'na faculdade';
  if (lugar === 'trabalho') return 'no trabalho';
  if (lugar === 'vizinhanca') return 'na rua de casa';
  if (lugar === 'casa' && !vin.parentesco && !vin.romance) return 'na casa que dividiram';
  return 'por aí';
}

const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

/** O costume que faz uma amizade de convivência (sorteio derivado: não mexe no gerador do ano). */
function costumeDaAmizade(v: Vida, vin: Vinculo, id: string): string {
  const a = vin.ambiente ?? '';
  const xs = a.startsWith('escola:') ? ['O caminho de volta da escola, juntos.', 'O recreio dividido.', 'O trabalho em dupla que virou costume.']
    : a.startsWith('faculdade:') ? ['O grupo de estudos antes das provas.', 'O almoço no bandejão.', 'As caronas depois da aula.']
      : a.startsWith('trabalho:') ? (colegaDeEquipe(v, vin) ? ['A conversa no fim dos treinos.', 'As viagens para os jogos fora de casa.'] : ['O café do meio da tarde.', 'O almoço de sexta.', 'A carona na volta do trabalho.'])
        : a.startsWith('rotina:') ? ['A conversa depois do treino.', 'A carona na volta.', 'O lanche depois, sempre no mesmo lugar.']
          : ['As conversas na calçada.', 'Os fins de tarde, sem combinar.'];
  return rngDe(v.id, 'costume_amizade', id).pick(xs);
}

function textoNovaAmizade(v: Vida, p: Pessoa, onde: string): string {
  const i = idade(v);
  const amigo = flex(p.genero, 'amigo', 'amiga', 'amigue');
  const o = flex(p.genero, 'o', 'a', 'e');
  if (i <= 10) return variante(v, 'amizade_crianca', [
    `${p.nome} virou ${o} ${amigo} de todo dia ${onde}.`,
    `${cap(onde)}, ${p.nome} passou a guardar lugar para você — e você, para ${flex(p.genero, 'ele', 'ela', 'elu')}.`,
    `Com ${p.nome}, ${onde}, as brincadeiras ganharam regra própria e nome secreto.`,
    // VIDA 74: eram cinco frases, e uma infância tem umas oito amizades.
    `${p.nome} emprestou a você uma coisa e nunca pediu de volta. Era o convite.`,
    `Você e ${p.nome} discutiram qual é o maior bicho do mundo, ${onde}. Ninguém ganhou, e continuaram no dia seguinte.`,
    `${p.nome} riu da sua piada antes do fim. Desde então você conta todas para ${flex(p.genero, 'ele', 'ela', 'elu')}.`,
    `Ninguém queria ficar com o último pedaço. ${p.nome} partiu ao meio, com cuidado, e deu a você a metade maior.`,
    `Você e ${p.nome} têm um aperto de mão com sete partes. A quinta muda toda semana.`,
    `${p.nome} defendeu você numa discussão em que você nem tinha razão.`,
    `Chamaram ${p.nome} para o outro time. ${flex(p.genero, 'Ele', 'Ela', 'Elu')} disse que só ia se você fosse.`,
    ...(onde === 'na escola' || onde === 'na escolinha' ? [`${p.nome} e você viraram a dupla que a professora separa na sala.`, `${cap(onde)}, ${p.nome} dividiu o lanche uma vez — e depois todo dia.`] : [`${cap(onde)}, ${p.nome} passou a ser a primeira pessoa que você procurava ao chegar.`])
  ]);
  if (i <= 17) return variante(v, 'amizade_adolescente', [
    `${cap(onde)}, ${p.nome} deixou de ser só ${flex(p.genero, 'colega', 'colega')} e virou ${amigo}.`,
    `${p.nome} virou a pessoa das mensagens até de madrugada — ${onde}, e depois fora dali também.`,
    `Foi ${onde} que ${p.nome} virou ${amigo}: um fone dividido, uma piada que só vocês entendem.`,
    `${p.nome} e você passaram a ir e voltar juntos ${onde === 'na escola' ? 'da escola' : 'de lá'}; a amizade veio no caminho.`
  ]);
  return variante(v, 'amizade_adulta', [
    `${p.nome}, que você conheceu ${onde}, virou ${amigo} de verdade.`,
    `Com ${p.nome}, ${onde}, a conversa passou do assunto de sempre — e ficou.`,
    `${p.nome} virou ${amigo}: daquelas amizades que começam tarde e parecem antigas.`,
    `Um café depois do outro, ${p.nome} deixou de ser alguém ${onde} e virou ${amigo}.`
  ]);
}

function textoAfastamento(v: Vida, p: Pessoa, outraCidade: boolean): string {
  if (outraCidade) return variante(v, 'distancia', [
    `A distância fez o que a distância faz: você e ${p.nome} deixaram de ser próximos.`,
    `Cidades diferentes, rotinas diferentes: a amizade com ${p.nome} foi ficando no passado.`,
    `${p.nome} longe, você aqui. As ligações rarearam até sumirem.`
  ]);
  return variante(v, 'afastou', [
    `Sem que ninguém decidisse nada, você e ${p.nome} deixaram de se ver.`,
    `A vida puxou você e ${p.nome} para lados diferentes.`,
    `Você e ${p.nome} continuaram na mesma cidade e, de algum jeito, pararam de se encontrar.`
  ]);
}

/** A n-ésima vez de uma mesma transição na vida usa a n-ésima frase (sem repetir cedo). */
function variante(v: Vida, chave: string, frases: string[]): string {
  const k = `frase_${chave}`;
  const n = (v.fatos[k] ?? 0) as number;
  v.fatos[k] = n + 1;
  // Cada vida começa num ponto diferente da lista (antes, a primeira amizade de TODA vida tinha a mesma frase);
  // dentro da vida, as frases seguem girando, sem repetir em seguida.
  const inicio = Math.floor(rngDe(v.id, 'variante', chave).next() * frases.length);
  return frases[(inicio + n) % frases.length];
}

/** Pessoa conhecida "por aí" — usada por conteúdo que apresenta alguém. */
export function apresentarAlguem(v: Vida, r: Rng, opts: { idade: [number, number]; genero?: Pessoa['genero']; origem?: Vinculo['origem'] }): Pessoa {
  const p = criarPessoa(v, r, { idade: r.int(opts.idade[0], opts.idade[1]), genero: opts.genero, municipioId: v.moradia.municipioId });
  vincular(v, p, { origem: opts.origem ?? 'apresentado', proximidade: r.int(15, 28), estagio: 'conhecido' });
  return p;
}

export const cidadeDe = (id: string) => municipio(id).nome;

/** O esfriar de uma amizade, contado pelo que ela era (REWORK 4). */
function textoDoEsfriar(v: Vida, p: Pessoa, vin: Vinculo, outraCidade: boolean): string {
  const anos = Math.max(1, Math.round((v.t - vin.tInicio) / 12));
  const onde = descricaoOrigem(v, vin);
  const r = rngDe(v.id, 'esfriar', p.id, v.t);
  const opcoes = [
    `Você e ${p.nome} foram se perdendo de vista.`,
    `${p.nome} virou alguém de quem você lembra no aniversário, e só.`,
    ...(/^(na|no|nas|nos) /.test(onde) ? [`A amizade ${onde} com ${p.nome} não sobreviveu ao fim do convívio.`, `Sem ${onde.replace(/^na /, 'a ').replace(/^no /, 'o ').replace(/^nas /, 'as ').replace(/^nos /, 'os ').replace(/^em /, '')} em comum, você e ${p.nome} deixaram de ter assunto.`] : []),
    ...(outraCidade ? [`Com ${p.nome} em ${municipio(p.municipioId).nome}, as visitas viraram promessa e as promessas viraram silêncio.`] : []),
    ...(vin.digital?.reacao !== undefined && v.t - vin.digital.reacao < 24 ? [`Com ${p.nome}, sobrou a curtida de vez em quando no Mural. Conversa, nenhuma.`] : []),
    ...(anos >= 8 ? [`Depois de ${anos} anos, a amizade com ${p.nome} foi ficando no passado, sem briga nenhuma.`] : [`Era uma amizade nova; sem tempo junto, ${p.nome} foi saindo da sua vida.`])
  ];
  return opcoes[Math.floor(r.next() * opcoes.length)];
}
