/**
 * Carreira militar nas Forças Armadas — não é um emprego com outro nome.
 *
 *   TEMPORÁRIO — o serviço inicial (no Brasil, 12 meses a partir dos 18;
 *   em cada país, a duração do perfil: `mesesDoInicial`), prorrogável ano a ano até 8
 *   anos no máximo. Não dá estabilidade: acaba em baixa, com o certificado
 *   de reservista e o que se aprendeu.
 *
 *   CARREIRA — por concurso: escola de sargentos (praças) ou academia
 *   (oficiais); para graduados, os quadros técnico e de saúde. A formação é
 *   longe de casa, em regime de internato. Depois dela, uma ESPECIALIDADE
 *   (o que se leva para a vida civil) e a primeira guarnição.
 *
 *   ANTIGUIDADE E CURSOS — sobe-se com o tempo no posto, o conceito e os
 *   cursos de carreira (aperfeiçoamento para chegar a subtenente ou major;
 *   altos estudos para os postos mais altos, que são disputados). O teste
 *   físico anual conta: quem não passa, espera.
 *
 *   TRANSFERÊNCIAS — de tempos em tempos sai a movimentação para outra
 *   cidade, às vezes do outro lado do país. A família decide junto: ir
 *   todos (a parceria recomeça a carreira, os filhos trocam de escola; às
 *   vezes há imóvel funcional), ir sozinho, pedir para adiar, sair.
 *
 *   RESERVA — a pedido com 35 anos de serviço, ou compulsória pela idade do
 *   posto, com a remuneração do posto. E depois dela, quase sempre, uma
 *   segunda carreira.
 *
 * Idades-limite e interstícios são abstrações plausíveis (a regra real
 * varia por Força e quadro); ver `dados/forcas.ts`.
 */

import { acertarAluguelAtrasado } from './moradia';
import { emAnos } from '../texto';
import type { Rng } from '../rng';
import { clamp, hashMisturado } from '../rng';
import type { CarreiraMilitar, Emprego, Especialidade, Forca, Vida } from '../tipos';
import { escrever, idade, marcarFato, parceiro, temFato, somarExperiencia } from '../nucleo';
import { ocupacao, type Ocupacao } from '../dados/ocupacoes';
import { ESCOLA, ESPECIALIDADES, forcaExisteAgora, GUARNICOES, NOME_FORCA, SIGLA_DA, guarnicoesDoPais, temEscolasProprias } from '../dados/forcas';
import { PAIS_PADRAO, perfilDoPais, temPerfil } from '../mundo/registro';
import { codigoDoMunicipio, municipio, municipioDoCodigo, paisDaCidade, pertoDaAgua } from '../dados/lugares';
import { marcar } from './marcas';
import { contratar, encerrarEmprego, nomeOcupacao, registrarPosto, salarioLiquidoAtual, type ProximoPasso, type Requisito } from './trabalho';
import { salarioLocal } from './renda';
import { praticar } from './frentes';
import { anoDe, MESES } from '../tempo';
import { paisDaVida, perfilDaVida } from '../mundo/vida';
import { flex, ge } from '../texto';
import { capitalDoEstado } from './escola';
import { abalar } from './abalo';
import { mudarAgora } from './processos';
import { aluguelDe } from './mercado';
import { modeloMoradia } from '../dados/bens';

/**
 * A formação e a primeira guarnição são longe: a mudança acontece logo
 * depois da nomeação (o emprego vai junto; a casa vira o alojamento).
 */
export function efetivarMudancaMilitar(v: Vida): void {
  const n = v.fatos['mil_mudar_para'];
  if (n === undefined) return;
  delete v.fatos['mil_mudar_para'];
  const destino = MUNIC_POR_INDICE(n);
  const e = v.trabalho.atual;
  if (!destino || !e || destino === v.moradia.municipioId) return;
  e.municipioId = destino;
  const formacao = !!e.formacaoAte;
  mudarAgora(v, destino, formacao ? 'para o curso de formação, em regime de internato' : 'para a primeira guarnição');
  if (formacao) v.moradia = { tipo: 'cedida', funcional: true, municipioId: destino, aluguel: 0, padrao: 2, tInicio: v.t, bairro: 'no alojamento da escola', aceitaPet: false };
  else if (v.moradia.funcional || v.moradia.tipo === 'cedida') {
    if (hash(`${v.id}:${v.t}:pnr`) < 0.55) morarEmImovelFuncional(v);
    else { const k = modeloMoradia('kitnet'); v.moradia = { tipo: 'aluguel', municipioId: destino, modeloId: k.id, aluguel: aluguelDe(v, k, destino), padrao: k.padrao, tInicio: v.t, aceitaPet: true }; }
  }
}

const QUADRO: Record<string, CarreiraMilitar['quadro']> = {
  soldado_ep: 'temporario', cabo_ep: 'temporario', aluno_sargento: 'praca', sargento: 'praca', subtenente: 'praca',
  cadete: 'oficial', aluno_oficial_tecnico: 'oficial', tenente: 'oficial', capitao: 'oficial', major: 'oficial', tenente_coronel: 'oficial', coronel: 'oficial'
};

/** A escada de cada quadro: ocupação, anos mínimos no posto, curso exigido, disputa (chance por ano quando elegível). */
const ESCADA: Record<string, { proximo: string; anos: number; curso?: string; disputa: number }> = {
  cabo_ep: { proximo: '', anos: 99, disputa: 0 },
  soldado_ep: { proximo: 'cabo_ep', anos: 2, disputa: 0.45 },
  sargento: { proximo: 'subtenente', anos: 14, curso: 'aperfeicoamento', disputa: 0.55 },
  tenente: { proximo: 'capitao', anos: 6, disputa: 0.8 },
  capitao: { proximo: 'major', anos: 7, curso: 'aperfeicoamento', disputa: 0.7 },
  major: { proximo: 'tenente_coronel', anos: 5, curso: 'altos_estudos', disputa: 0.45 },
  tenente_coronel: { proximo: 'coronel', anos: 5, disputa: 0.3 }
};

/** Idade-limite para permanecer na ativa (compulsória), por posto — abstraída. */
const COMPULSORIA: Record<string, number> = { sargento: 52, subtenente: 56, tenente: 50, capitao: 52, major: 56, tenente_coronel: 59, coronel: 62 };

export const militar = (v: Vida) => v.caminhos.militar;
export const anosDeForcas = (v: Vida) => { const m = v.caminhos.militar; return m ? Math.floor((v.t - m.tIngresso) / 12) : 0; };

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) / 4294967295;
}

/**
 * Qual Força: a de quem já serviu; senão, a que tem unidade (ou edital) por
 * perto — o litoral puxa para a Marinha, as bases aéreas para a Aeronáutica.
 */
export function forcaProvavel(v: Vida): Forca {
  if (v.caminhos.militar) return v.caminhos.militar.forca;
  const f = forcaPorPerto(v);
  return forcaExisteAgora(f) ? f : 'exercito'; // VIDA 71: antes de a Aeronáutica existir, a aviação era do Exército
}
function forcaPorPerto(v: Vida): Forca {
  // VIDA 40.3: a Força que a pessoa escolheu (Vida → Trabalho → "Se for servir").
  const pref = v.fatos['forca_pref403'];
  if (pref !== undefined) return (['exercito', 'marinha', 'aeronautica'] as Forca[])[pref] ?? 'exercito';
  const aqui = v.moradia.municipioId;
  const x = hashMisturado(`${v.id}:forca:${anoDe(v.t)}`);
  const mar = GUARNICOES.marinha.includes(aqui) || (pertoDaAgua(aqui) && municipio(aqui).capital);
  const ar = GUARNICOES.aeronautica.includes(aqui);
  if (mar && x < 0.35) return 'marinha';
  if (ar && x > 0.72) return 'aeronautica';
  if (!mar && !ar) return x < 0.1 ? 'aeronautica' : x < 0.16 ? 'marinha' : 'exercito';
  return x > 0.9 ? 'aeronautica' : 'exercito';
}

function guarnicaoInicial(v: Vida, f: Forca): string {
  const aqui = v.moradia.municipioId;
  if (GUARNICOES[f].includes(aqui)) return aqui;
  const cap = capitalDoEstado(aqui);
  return GUARNICOES[f].includes(cap) ? cap : GUARNICOES[f][Math.floor(hash(`${v.id}:g0`) * GUARNICOES[f].length)];
}

/** Chamado ao contratar numa ocupação das Forças (serviço inicial, formação, promoção de carreira). */
export function aoEntrarNasForcas(v: Vida, r: Rng, oc: Ocupacao): void {
  const quadro = QUADRO[oc.id] ?? 'temporario';
  const atual = v.caminhos.militar;
  if (atual && atual.quadro === quadro) return;
  // Concurso de carreira é nacional (e a formação é longe de qualquer jeito): a Força é a do edital que se prestou.
  // VIDA 40.3: a Força escolhida vale no concurso (antes, o edital era sorteado); sem escolha, como antes.
  const pref0 = v.fatos['forca_pref403'] !== undefined ? (['exercito', 'marinha', 'aeronautica'] as Forca[])[v.fatos['forca_pref403']] : undefined;
  const pref = pref0 && forcaExisteAgora(pref0) ? pref0 : undefined;
  const deCarreira = (['exercito', 'exercito', 'exercito', 'aeronautica', 'aeronautica', 'marinha', 'marinha'] as Forca[]).filter(f => forcaExisteAgora(f));
  const forca = pref && quadro !== 'temporario' ? pref : atual?.forca && (quadro === 'temporario' || r.chance(0.6)) ? atual.forca : quadro === 'temporario' ? forcaProvavel(v) : deCarreira[r.int(0, deCarreira.length - 1)];
  const escola = quadro === 'praca' ? ESCOLA[forca].pracas : quadro === 'oficial' ? ESCOLA[forca].oficiais : undefined;
  const guarnicao = escola && oc.formacaoInicial && oc.id !== 'aluno_oficial_tecnico' ? escola[1] : guarnicaoInicial(v, forca);
  v.caminhos.militar = {
    forca, quadro, tIngresso: atual && quadro !== 'temporario' ? atual.tIngresso : v.t, guarnicao, tGuarnicao: v.t,
    cursos: atual?.cursos ?? [], transferencias: atual?.transferencias ?? 0, especialidade: atual?.especialidade
  };
  // Tempo de serviço de temporário conta para a carreira (a data de ingresso é a primeira).
  if (atual && quadro !== 'temporario') v.caminhos.militar.tIngresso = atual.tIngresso;
  v.caminhos.militar.guarnicoes = [...(atual?.guarnicoes ?? [])];
  registrarGuarnicao(v.caminhos.militar, guarnicao, v.t);
  if (quadro === 'temporario') v.caminhos.militar.inicialMeses = duracaoDoServico(v, { forca });
  marcarFato(v, `serviu_${forca}`);
  // A formação é longe: internato na escola.
  if (oc.formacaoInicial && guarnicao !== v.moradia.municipioId && idade(v) < 30) v.fatos['mil_mudar_para'] = MUNIC_INDICE(guarnicao);
}

/**
 * O índice de uma cidade de guarnição (os fatos guardam números). No Brasil,
 * a posição na lista de sempre (saves antigos); fora, o código estável da
 * cidade (`codigoDoMunicipio`, a partir de 10000).
 */
const LISTA_BR = () => { const g = guarnicoesDoPais(PAIS_PADRAO); return [...g.exercito, ...g.marinha, ...g.aeronautica, 'juiz-de-fora-mg', 'volta-redonda-rj', 'sao-jose-dos-campos-sp', 'rio-de-janeiro-rj', 'sao-paulo-sp']; };
function MUNIC_INDICE(id: string): number {
  return paisDaCidade(id) === PAIS_PADRAO ? LISTA_BR().indexOf(id) : codigoDoMunicipio(id);
}
/** A guarnição da Força mais perto de uma cidade (a própria, uma do mesmo estado ou nenhuma). */
export function guarnicaoPerto(forca: Forca, municipioId: string): string | undefined {
  const g = GUARNICOES[forca];
  if (g.includes(municipioId)) return municipioId;
  const uf = municipio(municipioId).uf;
  return g.find(x => municipio(x).uf === uf);
}
export const indiceDaGuarnicao = (id: string) => MUNIC_INDICE(id);
export function MUNIC_POR_INDICE(n: number): string | undefined {
  return n < 10000 ? LISTA_BR()[n] : municipioDoCodigo(n);
}

/** A guarnição entra na história da carreira (a mesma cidade seguida não se repete). */
export function registrarGuarnicao(m: CarreiraMilitar, municipioId: string, t: number): void {
  const lista = (m.guarnicoes ??= []);
  if (lista[lista.length - 1]?.municipioId === municipioId) return;
  lista.push({ municipioId, t });
  if (lista.length > 16) lista.splice(0, lista.length - 16);
}

/** Fim da formação: a especialidade (decisão) e a primeira guarnição. */
export function aoFormarNasForcas(v: Vida, r: Rng, destino: Ocupacao): void {
  const m = v.caminhos.militar;
  if (!m) return;
  m.quadro = QUADRO[destino.id] ?? m.quadro;
  if (m.quadro === 'praca' && !m.especialidade) v.fatos['mil_especialidade'] = v.t;
  if (m.quadro === 'oficial' && !m.especialidade) m.especialidade = v.educacao.concluidos.some(c => c.area === 'medicina' || c.area === 'enfermagem') ? 'saude' : v.educacao.concluidos.some(c => ['engenharia', 'engenharia_civil', 'computacao'].includes(c.area)) ? 'comunicacoes' : 'combatente';
  const lista = GUARNICOES[m.forca];
  const primeira = lista[Math.floor(r.next() * lista.length)];
  m.guarnicao = primeira;
  m.tGuarnicao = v.t;
  registrarGuarnicao(m, primeira, v.t);
  if (primeira !== v.moradia.municipioId) v.fatos['mil_mudar_para'] = MUNIC_INDICE(primeira);
}

export function escolherEspecialidade(v: Vida, esp: Especialidade): void {
  const m = v.caminhos.militar;
  if (!m) return;
  m.especialidade = esp;
  delete v.fatos['mil_especialidade'];
  marcar(v, 'ingresso', `Especialidade na formação: ${ESPECIALIDADES[esp].nome}.`, 2);
}

/* ---------------------------------------------------------------- O ano */

export function processarMilitar(v: Vida, r: Rng, e: Emprego, oc: Ocupacao): void {
  const m = v.caminhos.militar ?? (aoEntrarNasForcas(v, r, oc), v.caminhos.militar!);
  const i = idade(v);
  const anosServico = (v.t - m.tIngresso) / 12;
  const anosNoPosto = (v.t - (e.tPosto ?? e.tInicio)) / 12;

  // Teste físico anual (TAF): a exigência cai um pouco com a idade; quem não passa, espera a promoção.
  const exigido = (m.quadro === 'oficial' ? 50 : 45) - Math.max(0, i - 35) * 0.8;
  const passouTaf = v.corpo.forma >= exigido && v.corpo.saude >= 45;
  if (!passouTaf) {
    if (m.tafFalhou === undefined || v.t - m.tafFalhou > 24) escrever(v, { texto: 'Não passou no teste físico anual. A promoção vai ter de esperar o próximo.', relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim' });
    m.tafFalhou = v.t;
  }

  // A especialidade é ofício: pratica-se e conta, pela metade, na vida civil.
  const esp = m.especialidade ? ESPECIALIDADES[m.especialidade] : undefined;
  if (esp?.trilhaCivil) somarExperiencia(v, esp.trilhaCivil, 5);
  if (esp?.pratica) praticar(v, r, esp.pratica as never, 0.5, 1.1);

  // Temporário: 12 meses, prorrogáveis até 8 anos (Lei 13.954/2019). Não há estabilidade.
  if (m.quadro === 'temporario') {
    if (anosServico >= 8 || i > 30) {
      encerrarEmprego(v, 'baixa do serviço militar');
      escrever(v, { texto: `Completou o tempo máximo de temporário: deu baixa ${SIGLA_DA[m.forca]} depois de ${emAnos(Math.round(anosServico))}, sem estabilidade e com o certificado de reservista.`, relevancia: 'marco', tema: 'trabalho' });
      marcar(v, 'fim_carreira', `Baixa ${SIGLA_DA[m.forca]} (tempo máximo de temporário).`, 2, { trilha: oc.trilha });
      v.fatos['mil_baixa'] = v.t;
      return;
    }
    const x = ESCADA[oc.id];
    if (x?.proximo && anosNoPosto >= x.anos && e.desempenho >= 55 && passouTaf && r.chance(x.disputa)) promoverMilitar(v, e, oc, ocupacao(x.proximo), 'fez o curso de cabos');
    return;
  }

  // Compulsória: a idade do posto.
  const limite = COMPULSORIA[oc.id];
  if (limite && i >= limite) { irParaReserva(v, 'compulsoria'); return; }

  // Graus dentro do posto (terceiro → segundo → primeiro-sargento; segundo → primeiro-tenente): tempo e conceito.
  if (oc.id === 'sargento' && anosNoPosto >= 5 && (v.fatos['grau_sargento'] ?? 0) < 2 && anosNoPosto >= 5 * ((v.fatos['grau_sargento'] ?? 0) + 1) && passouTaf) {
    v.fatos['grau_sargento'] = (v.fatos['grau_sargento'] ?? 0) + 1;
    e.salario = Math.round(e.salario * 1.09 / 10) * 10;
    const grau = v.fatos['grau_sargento'] === 1 ? 'segundo' : 'primeiro';
    escrever(v, { texto: `Promovid${flex(ge(v), 'o', 'a', 'e')} a ${grau}-sargento, pela antiguidade.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    marcar(v, 'promocao', `${grau === 'segundo' ? 'Segundo' : 'Primeiro'}-sargento.`, 2, { trilha: oc.trilha });
  }

  // Curso de carreira: oferecido quando chega a hora; sem ele, a escada para.
  const x = ESCADA[oc.id];
  if (x?.curso && !m.cursos.includes(x.curso) && anosNoPosto >= x.anos - 2 && v.fatos['mil_curso_oferta'] === undefined) v.fatos['mil_curso_oferta'] = v.t;
  if (x?.proximo && anosNoPosto >= x.anos && passouTaf && e.desempenho >= 45 && (!x.curso || m.cursos.includes(x.curso))) {
    const proximo = ocupacao(x.proximo);
    if (r.chance(x.disputa * (e.desempenho >= 70 ? 1.2 : 1))) promoverMilitar(v, e, oc, proximo, 'pela antiguidade e pelo conceito');
    else if (x.disputa < 0.5 && anosNoPosto >= x.anos + 4 && !temFato(v, `preterido_${oc.id}`)) {
      marcarFato(v, `preterido_${oc.id}`);
      escrever(v, { texto: `A lista de promoção a ${nomeOcupacao(v, proximo)} saiu sem o seu nome. As vagas são poucas; outros passaram na frente.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
      abalar(v, 'a promoção que não veio', -4, 4);
    }
  }

  // Movimentação: de tempos em tempos, outra cidade. (Um aviso que não virou decisão expira.)
  // O pedido atendido num ano em que a vida já estava ocupada (um luto, outra decisão) não se perde: volta a ser pedido.
  if (v.fatos['mil_transferencia'] !== undefined && v.t - v.fatos['mil_transferencia'] >= 12 && v.fatos['mil_foi_pedido'] === v.fatos['mil_transferencia'] && v.fatos['mil_destino'] !== undefined) {
    v.fatos['mil_pedido_destino'] = v.fatos['mil_destino'];
    delete v.fatos['mil_destino'];
  }
  for (const k of ['mil_transferencia', 'mil_curso_oferta']) if (v.fatos[k] !== undefined && v.t - v.fatos[k] >= 12) delete v.fatos[k];
  // Um pedido de movimentação (para perto da família) às vezes é atendido — e a vida pergunta de novo.
  const pedido = v.fatos['mil_pedido_destino'];
  if (pedido !== undefined && v.fatos['mil_transferencia'] === undefined && MUNIC_POR_INDICE(pedido) !== m.guarnicao && r.chance(0.45)) {
    v.fatos['mil_transferencia'] = v.t;
    v.fatos['mil_destino'] = pedido;
    v.fatos['mil_foi_pedido'] = v.t;
    delete v.fatos['mil_pedido_destino'];
  }
  if (v.t - m.tGuarnicao >= 30 && r.chance(0.32) && v.fatos['mil_transferencia'] === undefined) {
    const opcoes = GUARNICOES[m.forca].filter(g => g !== m.guarnicao && g !== v.moradia.municipioId);
    v.fatos['mil_transferencia'] = v.t;
    // Havendo pedido de movimentação, a Força o considera primeiro.
    const pedida = v.fatos['mil_pedido_destino'];
    v.fatos['mil_destino'] = pedida !== undefined ? pedida : MUNIC_INDICE(opcoes[Math.floor(r.next() * opcoes.length)]);
    if (pedida !== undefined) { v.fatos['mil_foi_pedido'] = v.t; delete v.fatos['mil_pedido_destino']; }
  }
  // Rotina que só a farda tem: missão, embarque, exercício longe de casa.
  if (r.chance(m.forca === 'marinha' ? 0.3 : 0.18)) v.fatos['mil_missao'] = v.t;
}

function promoverMilitar(v: Vida, e: Emprego, oc: Ocupacao, proximo: Ocupacao, como: string): void {
  const antes = nomeOcupacao(v, oc);
  registrarPosto(v, e);
  e.ocupacaoId = proximo.id;
  e.tPosto = v.t;
  e.salario = Math.max(Math.round(e.salario * 1.1 / 10) * 10, salarioLocal(proximo, e.municipioId));
  if (proximo.id === 'subtenente') delete v.fatos['grau_sargento'];
  const texto = `Promovid${flex(ge(v), 'o', 'a', 'e')} de ${antes} a ${nomeOcupacao(v, proximo)}, ${como}.`;
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
  marcar(v, proximo.nivel >= 5 ? 'lideranca' : 'promocao', texto, proximo.nivel >= 4 ? 3 : 2, { trilha: proximo.trilha, ocupacaoId: proximo.id });
  v.fatos['promocoes'] = (v.fatos['promocoes'] ?? 0) + 1;
  abalar(v, 'a promoção', 5, 0);
}

export function fazerCurso(v: Vida): void {
  const m = v.caminhos.militar;
  const e = v.trabalho.atual;
  if (!m || !e) return;
  const x = ESCADA[e.ocupacaoId];
  if (x?.curso && !m.cursos.includes(x.curso)) m.cursos.push(x.curso);
  delete v.fatos['mil_curso_oferta'];
  marcar(v, 'formacao', x?.curso === 'altos_estudos' ? 'Curso de altos estudos militares.' : 'Curso de aperfeiçoamento militar.', 2);
}

/* ---------------------------------------------------------- Movimentação */

export function transferir(v: Vida, destino: string, comFamilia: boolean, funcional: boolean): void {
  const m = v.caminhos.militar;
  const e = v.trabalho.atual;
  if (!m || !e) return;
  const par = parceiro(v);
  if (!comFamilia) {
    // A família fica: parceria e filhos continuam onde estão; o convívio vira distância.
    for (const x of Object.values(v.vinculos)) if (x.convivio.includes('casa') && v.pessoas[x.pessoaId] && !v.pessoas[x.pessoaId].especie) { x.convivio = x.convivio.filter(c => c !== 'casa'); }
    if (par) par.p.municipioId = v.moradia.municipioId;
  }
  e.municipioId = destino;
  mudarAgora(v, destino, `transferid${flex(ge(v), 'o', 'a', 'e')} ${SIGLA_DA[m.forca]}`);
  m.guarnicao = destino;
  m.tGuarnicao = v.t;
  m.transferencias += 1;
  registrarGuarnicao(m, destino, v.t);
  if (comFamilia && par && par.p.renda > 0) {
    // A carreira de quem acompanha recomeça do zero na cidade nova.
    par.p.renda = Math.round(par.p.renda * 0.5);
    v.fatos[`recomecando_${par.p.id}`] = v.t;
    par.vin.tensao = clamp(par.vin.tensao + 12);
  }
  if (funcional) morarEmImovelFuncional(v);
  marcar(v, 'transferencia', `Transferid${flex(ge(v), 'o', 'a', 'e')} para ${municipio(destino).nome}${comFamilia ? ', com a família' : ', sozinh' + flex(ge(v), 'o', 'a', 'e')}.`, 2);
}

/** Imóvel funcional na guarnição nova (vila militar): cedido enquanto durar o vínculo. */
export function morarEmImovelFuncional(v: Vida): void {
  acertarAluguelAtrasado(v); // VIDA 66: a mudança para a vila não apaga o aluguel que se devia
  v.moradia = { tipo: 'cedida', funcional: true, municipioId: v.moradia.municipioId, aluguel: 280, padrao: 3, tInicio: v.t, bairro: 'na vila militar', aceitaPet: true };
  delete v.fatos['mil_funcional'];
}

/* --------------------------------------------------------------- Reserva */

export function irParaReserva(v: Vida, como: 'pedido' | 'compulsoria'): void {
  const e = v.trabalho.atual;
  const m = v.caminhos.militar;
  if (!e || !m) return;
  const oc = ocupacao(e.ocupacaoId);
  const anos = anosDeForcas(v);
  const beneficio = Math.round(e.salario * (anos >= 35 ? 1 : 0.85 + anos * 0.004) / 10) * 10;
  const nome = nomeOcupacao(v, oc);
  encerrarEmprego(v, 'reserva');
  v.trabalho.desempregadoDesde = undefined;
  v.trabalho.aposentadoria = { t: v.t, beneficio };
  const texto = como === 'compulsoria'
    ? `Foi para a reserva pela idade do posto, como ${nome}, depois de ${anos} anos ${SIGLA_DA[m.forca]}.`
    : `Pediu a reserva depois de ${anos} anos ${SIGLA_DA[m.forca]}, como ${nome}, com a remuneração do posto.`;
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: como === 'pedido' });
  marcar(v, 'reserva', texto, 3, { trilha: oc.trilha, ocupacaoId: oc.id });
  v.fatos['mil_reserva'] = v.t;
  if (v.moradia.funcional) v.fatos['sair_funcional'] = v.t;
}

/* ------------------------------------------------------ Serviço inicial */

const COM_MEDIO = new Set(['medio', 'tecnico', 'superior_incompleto', 'superior', 'pos', 'mestrado', 'doutorado']);
const COM_SUPERIOR = new Set(['superior', 'pos', 'mestrado', 'doutorado']);

/**
 * VIDA 70: quantos meses dura o serviço inicial de quem entra em `t`, pela lei do país (`militar.duracao`): a regra em vigor na
 * data e, onde a lei distingue, o gênero, a escolaridade, a Força e quem se ofereceu. Quem ainda está no último ciclo da escola
 * conta como quem a conclui.
 */
export function duracaoDoServico(v: Vida, o: { forca?: Forca; voluntario?: boolean; t?: number; pais?: string } = {}): number {
  const pais = o.pais ?? paisDaVida(v);
  const t = o.t ?? v.t;
  const regra = (temPerfil(pais) ? perfilDoPais(pais).militar.duracao ?? [] : []).filter(x => !x.desde || x.desde[0] * 12 + x.desde[1] - 1 <= t).pop();
  if (!regra) return 12;
  const esc = v.educacao.escolaridade;
  const semMedio = !COM_MEDIO.has(esc) && v.educacao.basica?.etapa !== 'medio';
  const base = o.voluntario && regra.voluntario ? regra.voluntario : regra;
  if (v.eu.genero === 'feminino' && regra.feminino !== undefined) return regra.feminino;
  if (semMedio && base.semMedio !== undefined) return base.semMedio;
  if (COM_SUPERIOR.has(esc) && base.superior !== undefined) return base.superior;
  if (base === regra && regra.porForca) return regra.porForca[o.forca ?? forcaProvavel(v)] ?? regra.meses;
  return base.meses;
}

/** A duração do serviço inicial desta pessoa. Saves antigos não a guardavam: vale a lei da data em que ela entrou. */
export function mesesDoInicial(v: Vida): number {
  const m = v.caminhos.militar;
  if (!m) return 12;
  return m.inicialMeses ?? duracaoDoServico(v, { forca: m.forca, t: m.tIngresso, pais: paisDaCidade(m.guarnicao) });
}

/** Cumpre agora o tempo obrigatório do serviço inicial? */
export function cumprindoInicial(v: Vida): boolean {
  const m = v.caminhos.militar;
  return !!m && m.quadro === 'temporario' && v.t - m.tIngresso < mesesDoInicial(v);
}

/** A data da baixa, se o tempo obrigatório acabou dentro deste último ano (o jogo anda de doze em doze meses); senão, hoje. */
export function dataDaBaixa(v: Vida): number {
  const m = v.caminhos.militar;
  const fim = m ? m.tIngresso + mesesDoInicial(v) : v.t;
  return fim <= v.t && v.t - fim < 12 ? fim : v.t;
}

const ATE_19 = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const DEZENAS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta'];
const numero = (n: number): string => (n < 20 ? ATE_19[n] : n < 60 ? DEZENAS[Math.floor(n / 10)] + (n % 10 ? ` e ${ATE_19[n % 10]}` : '') : String(n));
/** "doze meses", "trinta e dois meses". */
export const mesesEmPalavras = (n: number): string => `${numero(n)} ${n === 1 ? 'mês' : 'meses'}`;
/** "um ano", "dois anos", "dezoito meses". */
export const duracaoEmPalavras = (n: number): string => (n % 12 ? mesesEmPalavras(n) : `${numero(n / 12)} ${n === 12 ? 'ano' : 'anos'}`);
/** "março de 2031". */
export const mesEAno = (t: number): string => `${MESES[((t % 12) + 12) % 12]} de ${anoDe(t)}`;

/**
 * Incorporação ao serviço militar inicial (a duração é a do país; no Brasil,
 * doze meses: Lei 4.375/1964, art. 6º). O emprego civil não acaba: fica guardado, e a lei garante a volta em
 * até trinta dias depois da baixa (art. 60) — a não ser que a pessoa engaje.
 */
export function incorporarAoServico(v: Vida, r: Rng, voluntario = false): void {
  const e = v.trabalho.atual;
  const guardado = e && e.contrato !== 'eletivo' && e.contrato !== 'militar' ? { ...e } : undefined;
  const nomeGuardado = guardado ? nomeOcupacao(v, ocupacao(guardado.ocupacaoId)) : undefined;
  if (guardado) v.trabalho.atual = undefined;
  const oc = ocupacao('soldado_ep');
  contratar(v, r, oc, 'convocacao');
  const m = v.caminhos.militar;
  if (m && guardado) m.empregoGuardado = guardado;
  if (m) m.inicialMeses = duracaoDoServico(v, { forca: m.forca, voluntario });
  marcar(v, 'ingresso', `Serviço militar: ${nomeOcupacao(v, oc)}.`, 2, { trilha: oc.trilha });
  // VIDA 12.5 (B6): a convocação entra na Linha da Vida (antes, só nas marcas da carreira).
  escrever(v, { texto: `Incorporou ao serviço militar como ${nomeOcupacao(v, oc)}, por ${duracaoEmPalavras(mesesDoInicial(v))}.`, relevancia: 'marco', tema: 'trabalho' });
  if (guardado) escrever(v, { texto: `O trabalho de ${nomeGuardado} ficou guardado durante o serviço: a lei garante a volta depois da baixa.`, relevancia: 'cotidiano', tema: 'trabalho' });
}

/** A baixa do serviço inicial devolve o emprego guardado (se ainda houver). */
export function restaurarEmpregoGuardado(v: Vida): void {
  const m = v.caminhos.militar;
  const g = m?.empregoGuardado;
  if (!m || !g) return;
  m.empregoGuardado = undefined;
  if (v.trabalho.atual) return;
  v.trabalho.atual = { ...g, municipioId: v.moradia.municipioId };
  v.trabalho.desempregadoDesde = undefined;
  escrever(v, { texto: `Depois da baixa, voltou ao trabalho de ${nomeOcupacao(v, ocupacao(g.ocupacaoId))}: a vaga estava guardada.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
}

/** Engajar é escolha: o emprego guardado deixa de esperar (Lei 4.375/1964, art. 60, §2º). */
export function perderEmpregoGuardado(v: Vida): void {
  const m = v.caminhos.militar;
  const g = m?.empregoGuardado;
  if (!m || !g) return;
  m.empregoGuardado = undefined;
  // VIDA 12.5 (B5): o emprego terminou de fato na incorporação (antes, ficava no histórico até o engajamento).
  v.trabalho.historico.push({ ...g, tFim: Math.max(g.tInicio, Math.min(v.t, m.tIngresso ?? v.t)), motivo: 'engajou no serviço militar' });
  escrever(v, { texto: `Ao engajar, deixou para trás o trabalho de ${nomeOcupacao(v, ocupacao(g.ocupacaoId))}, que estava guardado.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
}

/**
 * O que pode acontecer daqui, na farda — e do que depende. Nada é promessa:
 * promoção depende de vaga, curso e conceito; engajar depende da Força.
 */
export function perspectivasMilitares(v: Vida): { oque: string; depende: string }[] {
  const m = v.caminhos.militar;
  const e = v.trabalho.atual;
  if (!m || !e) return [];
  const meses = v.t - m.tIngresso;
  const anos = Math.floor(meses / 12);
  const medio = ['medio', 'tecnico', 'superior_incompleto', 'superior', 'pos', 'mestrado', 'doutorado'].includes(v.educacao.escolaridade);
  const i = idade(v);
  const out: { oque: string; depende: string }[] = [];
  if (m.quadro === 'temporario') {
    if (cumprindoInicial(v)) out.push({ oque: 'Cumprir o serviço inicial até o fim', depende: `É obrigatório e vai até ${mesEAno(m.tIngresso + mesesDoInicial(v))}: sair antes só por desincorporação (doença, arrimo de família) — largar é deserção.` });
    out.push({ oque: 'Engajar por mais um ano', depende: `Depende de vaga e do conceito com o comando. O temporário vai no máximo até oito anos (${anos < 1 ? 'você está no primeiro' : `você tem ${anos}`}).${m.empregoGuardado ? ' Engajar faz perder o emprego guardado.' : ''}` });
    if (e.ocupacaoId === 'soldado_ep') out.push({ oque: 'Chegar a cabo', depende: 'Pelo curso de formação de cabos, com classificação e vaga — não é automático.' });
    out.push({ oque: `Seguir carreira: a escola de sargentos${temEscolasProprias() ? ' (EsSA)' : ''}`, depende: medio && i <= 24 ? 'Concurso: ensino médio e até 24 anos. Estudar no alojamento conta.' : !medio ? 'Pede o ensino médio completo.' : 'O limite de idade (24 anos) já passou.' });
    out.push({ oque: cumprindoInicial(v) ? 'Dar baixa no fim do serviço' : 'Dar baixa no fim do ano', depende: `Sai com o certificado de reservista${m.empregoGuardado ? ' e volta ao emprego guardado' : ''}.` });
    return out;
  }
  const x = ESCADA[e.ocupacaoId];
  if (x?.proximo) out.push({ oque: `Promoção a ${nomeOcupacao(v, ocupacao(x.proximo))}`, depende: `Tempo no posto (${x.anos} anos), teste físico em dia${x.curso ? `, curso de ${x.curso === 'altos_estudos' ? 'altos estudos' : 'aperfeiçoamento'}` : ''} e vaga${x.disputa < 0.5 ? ' — e as vagas são poucas' : ''}.` });
  out.push({ oque: 'Transferência para outra guarnição', depende: 'Vem de tempos em tempos; dá para pedir movimentação para perto da família.' });
  out.push({ oque: 'A reserva', depende: `Com 35 anos de serviço, a pedido (você tem ${anos}); antes disso, pela idade-limite do posto.` });
  return out;
}

/** Sair antes: temporário dá baixa; de carreira, pede demissão (quem se formou há pouco indeniza a formação). */
export function sairDasForcas(v: Vida): number {
  const m = v.caminhos.militar;
  const e = v.trabalho.atual;
  if (!m || !e) return 0;
  const anos = (v.t - (e.tPosto ?? e.tInicio)) / 12;
  const indenizacao = m.quadro === 'oficial' && anosDeForcas(v) < 8 ? 45000 : m.quadro === 'praca' && anosDeForcas(v) < 5 ? 12000 : 0;
  encerrarEmprego(v, m.quadro === 'temporario' ? 'baixa do serviço militar' : 'demissão a pedido');
  escrever(v, { texto: m.quadro === 'temporario' ? `Deu baixa ${SIGLA_DA[m.forca]}.` : `Pediu demissão ${SIGLA_DA[m.forca]} depois de ${anosDeForcas(v)} anos.${indenizacao ? ' A formação que a Força pagou teve de ser indenizada.' : ''}`, relevancia: 'marco', tema: 'trabalho', escolha: true });
  marcar(v, 'fim_carreira', `Saiu ${SIGLA_DA[m.forca]}.`, 2);
  if (v.moradia.funcional) v.fatos['sair_funcional'] = v.t;
  void anos;
  return indenizacao;
}

/* ---------------------------------------------------------------- Tela */

export function horizonteMilitar(v: Vida): string {
  const m = v.caminhos.militar;
  const e = v.trabalho.atual;
  if (!m || !e) return '';
  const oc = ocupacao(e.ocupacaoId);
  const anosServ = anosDeForcas(v);
  const onde = `Serve em ${municipio(m.guarnicao).nome}${m.transferencias ? ` (${m.transferencias} ${m.transferencias === 1 ? 'transferência' : 'transferências'} na carreira)` : ''}.`;
  if (m.quadro === 'temporario') return cumprindoInicial(v) ? `Serviço militar inicial: ${mesesEmPalavras(mesesDoInicial(v))} obrigatórios, até ${mesEAno(m.tIngresso + mesesDoInicial(v))}. No fim, engajar ou dar baixa. ${onde}` : `Temporário: sem estabilidade, dá para prorrogar ano a ano até oito anos de serviço (${anosServ < 1 ? 'você está no primeiro' : `você tem ${anosServ}`}). ${onde}`;
  const x = ESCADA[oc.id];
  const anosNoPosto = (v.t - (e.tPosto ?? e.tInicio)) / 12;
  const reserva = `A reserva a pedido vem com 35 anos de serviço (você tem ${anosServ}).`;
  if (!x?.proximo) return `${onde} ${reserva}`;
  const proximo = nomeOcupacao(v, ocupacao(x.proximo));
  const falta = Math.max(0, Math.ceil(x.anos - anosNoPosto));
  const curso = x.curso && !m.cursos.includes(x.curso) ? ` Antes, é preciso o curso de ${x.curso === 'altos_estudos' ? 'altos estudos' : 'aperfeiçoamento'}.` : '';
  const taf = m.tafFalhou !== undefined && v.t - m.tafFalhou < 12 ? ' O teste físico deste ano não passou.' : '';
  return `${falta > 0 ? `A promoção a ${proximo} pode vir por volta de ${anoDe(v.t) + falta}` : `A promoção a ${proximo} depende de vaga${x.disputa < 0.5 ? ' — e são poucas' : ''}`}.${curso}${taf} ${onde} ${reserva}`;
}

export { NOME_FORCA, salarioLiquidoAtual };

/** O próximo posto nas Forças, requisito por requisito: tempo no posto, curso, teste físico, conceito, vaga. */
export function proximoPassoMilitar(v: Vida): ProximoPasso | undefined {
  const m = v.caminhos.militar;
  const e = v.trabalho.atual;
  if (!m || !e || m.quadro === 'temporario') return undefined;
  const oc = ocupacao(e.ocupacaoId);
  const x = ESCADA[oc.id];
  if (!x?.proximo) return undefined;
  const ano = anoDe(v.t);
  const destino = nomeOcupacao(v, ocupacao(x.proximo));
  const noPosto = (v.t - (e.tPosto ?? e.tInicio)) / 12;
  const falta = Math.max(0, Math.ceil(x.anos - noPosto));
  const agora = nomeOcupacao(v, oc);
  const reqs: Requisito[] = [
    { tipo: 'posto', ok: falta === 0, ano: falta ? ano + falta : undefined, texto: falta === 0 ? `${emAnos(x.anos)} como ${agora}: cumprido.` : `${emAnos(x.anos)} como ${agora} — você tem ${Math.floor(noPosto)}; completa em ${ano + falta}.` }
  ];
  if (x.curso) {
    const nomeCurso = x.curso === 'altos_estudos' ? 'altos estudos' : 'aperfeiçoamento';
    const feito = m.cursos.includes(x.curso);
    reqs.push({ tipo: 'curso', ok: feito, texto: feito ? `Curso de ${nomeCurso}: feito.` : `Curso de ${nomeCurso} — é oferecido perto do tempo de promoção; aceitar a vaga do curso é decisão sua.` });
  }
  const taf = m.tafFalhou === undefined || v.t - m.tafFalhou >= 12;
  reqs.push({ tipo: 'fisico', ok: taf, texto: taf ? 'Teste físico anual: em dia.' : 'O teste físico deste ano não passou: treino (corrida, academia) antes do próximo.' });
  reqs.push({ tipo: 'desempenho', ok: e.desempenho >= 45, texto: e.desempenho >= 45 ? 'Conceito com o comando: bom o bastante.' : 'Conceito baixo com o comando: pesa na promoção.' });
  reqs.push({ tipo: 'vaga', ok: false, texto: x.disputa < 0.5 ? 'Depois, a vaga — e são poucas: há quem seja preterido.' : 'Depois, a vaga do quadro.' });
  const pend = reqs.filter(r => !r.ok && r.tipo !== 'vaga');
  const previsao = pend.every(r => r.ano !== undefined) ? Math.max(ano, ...pend.map(r => r.ano!)) : undefined;
  const resumo = pend.length === 0 ? `A promoção a ${destino} depende de vaga${x.disputa < 0.5 ? ' — e são poucas' : ''}.`
    : previsao ? `Pela antiguidade, a promoção a ${destino} pode vir por volta de ${previsao}.`
      : `Para a promoção a ${destino}, falta ${pend.filter(r => r.ano === undefined).map(r => r.tipo === 'curso' ? 'o curso' : r.tipo === 'fisico' ? 'passar no teste físico' : 'melhorar o conceito').join(' e ')}.`;
  return { destino, ocupacaoId: x.proximo, como: 'antiguidade', requisitos: reqs, previsao, resumo };
}

/** A escada do quadro em que a pessoa está (para a tela): postos, onde está, o próximo. */
export function escadaMilitar(v: Vida): { nome: string; estado: 'foi' | 'agora' | 'acima' }[] {
  const m = v.caminhos.militar;
  const e = v.trabalho.atual;
  if (!m || !e || m.quadro === 'temporario') return [];
  const ids = m.quadro === 'praca' ? ['sargento', 'subtenente'] : ['tenente', 'capitao', 'major', 'tenente_coronel', 'coronel'];
  const k = ids.indexOf(e.ocupacaoId);
  return ids.map((id, i) => ({ nome: nomeOcupacao(v, ocupacao(id)), estado: k < 0 ? 'acima' : i < k ? 'foi' : i === k ? 'agora' : 'acima' }));
}

/** VIDA 68: a lei CONVOCA esta pessoa (os homens; as mulheres, só onde a convocação também é delas)? */
export function convocadoPorLei(v: Vida): boolean {
  if (v.eu.genero === 'masculino') return true;
  const desde = perfilDaVida(v).militar.femininoObrigatorioDesde;
  return v.eu.genero === 'feminino' && desde !== undefined && anoDe(v.t) >= desde;
}

/** VIDA 25 · BUG-01: a lei do lugar e do ANO chama esta pessoa ao alistamento? */
export function chamadoAoAlistamento(v: Vida): boolean {
  if (v.eu.genero === 'masculino') return true;
  const m = perfilDaVida(v).militar;
  const desde = Math.min(m.femininoDesde ?? Infinity, m.femininoObrigatorioDesde ?? Infinity);
  return anoDe(v.t) >= desde;
}

