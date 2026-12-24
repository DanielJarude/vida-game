/**
 * VIDA 41 · FUNDAR E COMANDAR UM PARTIDO, e subir na direção de um partido. Antes: filiar-se a um partido que já existe e
 * trocar de legenda. Agora:
 *
 *   A ÉPOCA      quem pode fundar e como: no Brasil, os partidos dissolvidos no Estado Novo (1937–1945); o registro com
 *                eleitores em vários estados (1945–1965); só ARENA e MDB do AI-2 (1965) à reforma de 1979 — fundar, só
 *                na clandestinidade, com a polícia política atrás; de 1979 a 1985, os não comunistas; da EC 25/1985, todos;
 *                da Lei 9.096/1995, as assinaturas (0,5% dos votos da Câmara, em 9 estados, em dois anos). Fora do
 *                Brasil, as ditaduras de Portugal, Espanha, Chile e Argentina também.
 *   A CLANDESTINIDADE  as células, o jornal, a cautela, a frente legal; a repressão (fichado, preso, o exílio) com o risco
 *                dito em números; a anistia (1979) e a legalização
 *   O PARTIDO    filiados, diretórios, bancada nas eleições, o fundo partidário (1995), a cláusula de barreira (2017),
 *                a federação (2022), a unidade e o racha, a expulsão, a fusão
 *   A DIREÇÃO    em qualquer partido: militante → secretário municipal → presidente municipal → executiva estadual →
 *                presidente estadual → executiva nacional → presidente nacional
 *
 * Fontes e aproximações [A]: docs/VIDA41-PESQUISA.md. Sorteios derivados (`rngDe`).
 */
import type { Prioridade, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro as fmt } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { economiaLocal } from '../../dados/lugares';
import { paisDaVida } from '../../mundo/vida';
import { pagar, vereditoDePagar } from '../../sistemas/dinheiro';
import { sortearNome, sortearSobrenome } from '../../dados/nomes';
import { PARTIDOS_FUNDADOS41, PARTIDOS_REAIS, partidoDe } from '../../dados/partidos';
import { GANCHOS_POLITICA41, NOME_PRIORIDADE, basePartidaria, naPolitica, partidosDoPais, regraDaTroca, tiposDeEleicao, trocarDePartido } from '../../sistemas/politica';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import type { FasePartido41, Partido41, Politica41 } from './tipos41';

/* ------------------------------------------------------------------ o estado */

export function pol41De(v: Vida): Politica41 {
  v.pol41 ??= { marcas: [] };
  const p = v.pol41.partido;
  if (p && !PARTIDOS_FUNDADOS41.has(p.sigla)) PARTIDOS_FUNDADOS41.set(p.sigla, { sigla: p.sigla, nome: p.nome, chamado: p.sigla, artigo: 'o' });
  return v.pol41;
}
const ano = (v: Vida) => anoDe(v.t);
const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
const arred = (x: number) => Math.round(x / 100) * 100;
export const marca41 = (v: Vida, texto: string, tom: 'bom' | 'ruim' | 'neutro' = 'neutro') => { const x = pol41De(v); x.marcas.push({ ano: ano(v), texto, tom }); if (x.marcas.length > 50) x.marcas.splice(0, x.marcas.length - 50); };
export const nomeNpc41 = (v: Vida, seed: string, idadeAprox = 55) => { const r = rngDe(v.id, 'pol41_nome', seed); const pais = paisDaVida(v); const gen = r.chance(0.75) ? 'masculino' as const : 'feminino' as const; return `${sortearNome(r, gen, ano(v) - idadeAprox - r.int(-8, 8), pais)} ${sortearSobrenome(r, pais, undefined, gen)}`; };

/* ------------------------------------------------------------------ o regime de cada época */

export type IdRegime41 = 'livre' | 'registro1945' | 'clandestino' | 'reforma1979' | 'ec25' | 'lei9096';
export interface RegimePartidario41 { id: IdRegime41; nome: string; texto: string; risco?: string; legalizaEm?: number; assinaturas?: number; estados?: number; prazo?: number }

/** Os votos válidos para a Câmara na última eleição (Brasil, aproximação [A]): para a meta de 0,5%. */
const VALIDOS_CAMARA: [number, number][] = [[1994, 45e6], [1998, 66e6], [2002, 79e6], [2006, 89e6], [2010, 96e6], [2014, 97e6], [2018, 98e6], [2022, 109e6]];
function validosCamara(a: number): number { let x = VALIDOS_CAMARA[0][1]; for (const [k, n] of VALIDOS_CAMARA) if (a >= k + 1) x = n; return x; }

/** Os anos de ditadura em que partido só existe na clandestinidade (fora do Brasil, aproximação [A] das datas). */
const DITADURAS: Record<string, [number, number, string][]> = {
  PT: [[1933, 1974, 'Em Portugal, o Estado Novo só admite a União Nacional: os outros partidos vivem na clandestinidade, com a PIDE atrás, até o 25 de Abril de 1974.']],
  ES: [[1939, 1976, 'Na Espanha de Franco, os partidos são proibidos: só o Movimiento Nacional. A legalização vem com a transição (1977).']],
  CL: [[1973, 1987, 'No Chile da ditadura, a atividade partidária é proibida a partir de 1973; a lei dos partidos volta em 1987.']],
  AR: [[1976, 1982, 'Na Argentina de 1976, a junta militar suspende a atividade dos partidos; ela volta em 1983.']]
};

export function regimePartidario41(a: number, pais: string, comunista = false): RegimePartidario41 {
  if (pais !== 'BR') {
    const d = (DITADURAS[pais] ?? []).find(([i, f]) => a >= i && a <= f);
    if (d) return { id: 'clandestino', nome: 'Partido proibido', texto: d[2], risco: 'A polícia política vigia, prende e tortura opositores; o exílio é saída para muitos.', legalizaEm: d[1] + 1 };
    return { id: 'livre', nome: 'Registro de partido', texto: 'Nesta época e país, fundar partido pede um estatuto, um número mínimo de apoios e o registro na autoridade eleitoral.', assinaturas: 20000, estados: 3 };
  }
  if (a >= 1937 && a < 1945) return { id: 'clandestino', nome: 'Estado Novo (1937–1945)', texto: 'O Decreto-Lei 37, de dezembro de 1937, dissolveu todos os partidos. Organizar um é crime contra o regime.', risco: 'A polícia política (o DOPS) prende; o Tribunal de Segurança Nacional julga.', legalizaEm: 1945 };
  if (comunista && a >= 1947 && a < 1985) return { id: 'clandestino', nome: 'O comunismo na ilegalidade', texto: 'O registro do partido comunista foi cassado em 1947; a partir daí, partido comunista só na clandestinidade — até a Emenda Constitucional 25, de 1985.', risco: a >= 1964 ? 'Na ditadura, a Lei de Segurança Nacional pune a organização clandestina com prisão; o DOPS e os órgãos de repressão prendem e torturam militantes.' : 'A polícia prende militantes e fecha jornais do partido.', legalizaEm: 1985 };
  if (a < 1937) return { id: 'livre', nome: 'República (antes de 1937)', texto: 'Os partidos são estaduais, quase todos: fundar um pede reunir os chefes políticos do estado.', assinaturas: 5000, estados: 1 };
  if (a < 1965) return { id: 'registro1945', nome: 'Registro de 1945', texto: 'Desde 1945, o partido nacional precisa de eleitores apoiando em vários estados para ter registro (a partir de 1950, 50 mil em cinco estados).', assinaturas: a < 1950 ? 10000 : 50000, estados: 5 };
  if (a < 1980) return { id: 'clandestino', nome: 'Bipartidarismo (AI-2, 1965)', texto: 'O Ato Institucional nº 2, de outubro de 1965, extinguiu os partidos: só existem a ARENA (do governo) e o MDB (da oposição consentida) até a reforma de novembro de 1979. Qualquer outro partido é clandestino.', risco: 'A Lei de Segurança Nacional (1967, 1969) pune quem organiza partido proibido. O DOPS e os órgãos de repressão prendem, torturam e matam militantes, sobretudo de 1969 a 1974. Muitos saem para o exílio — e só voltam com a anistia de 1979.', legalizaEm: 1980 };
  if (a < 1985) return { id: 'reforma1979', nome: 'Reforma partidária (1979)', texto: 'A reforma de 1979 acabou com o bipartidarismo: novos partidos podem se registrar — menos os comunistas, que só voltam em 1985.', assinaturas: 100000, estados: 9 };
  if (a < 1995) return { id: 'ec25', nome: 'Emenda Constitucional 25 (1985)', texto: 'Desde 1985, todos os partidos podem se organizar, inclusive os que tiveram o registro negado ou cassado.', assinaturas: 100000, estados: 9 };
  const meta = Math.round(validosCamara(a) * 0.005 / 1000) * 1000;
  return { id: 'lei9096', nome: 'Lei dos Partidos (Lei 9.096/1995)', texto: `O partido em formação precisa do apoio de eleitores não filiados: 0,5% dos votos da última eleição para a Câmara (${meta.toLocaleString('pt-BR')}), em pelo menos 9 estados, em até dois anos. Depois, o registro no TSE.`, assinaturas: meta, estados: 9, prazo: 2 };
}

/* ------------------------------------------------------------------ a cláusula de barreira e o fundo */

/** EC 97/2017: o mínimo de votos para a Câmara que dá fundo partidário e tempo de TV (de 2018). */
export const barreira41 = (a: number) => (a < 2018 ? 0 : a < 2022 ? 1.5 : a < 2026 ? 2 : a < 2030 ? 2.5 : 3);
/** O fundo partidário do ano, no total (aproximação [A], em reais de hoje). */
const fundoTotal = (a: number) => (a < 1995 ? 0 : a < 2006 ? 150e6 : a < 2015 ? 300e6 : a < 2020 ? 800e6 : 1.1e9);
// VIDA 55: o mesmo calendário das candidaturas (no Brasil, sem a municipal de 1980 e com a de 1982).
export const anoDeEleicaoGeral41 = (a: number, pais = 'BR') => a >= 1945 && tiposDeEleicao(a, pais).includes('geral');
export const anoDeEleicaoMunicipal41 = (a: number, pais = 'BR') => a >= 1945 && tiposDeEleicao(a, pais).includes('municipal');

/* ------------------------------------------------------------------ a direção partidária */

export const NIVEIS_INTERNOS41 = ['militante', 'secretário do diretório municipal', 'presidente do diretório municipal', 'membro da executiva estadual', 'presidente estadual do partido', 'membro da executiva nacional', 'presidente nacional do partido'] as const;
/** VIDA 53 · Fase 4: o peso das alas na convenção (`v53/politica/partido53`). */
export const GANCHOS_PARTIDO53: { convencao?: (v: Vida) => number } = {};
export const nivelInterno41 = (v: Vida) => { const x = v.pol41?.interno; const sig = v.caminhos.politica?.partido; return x && sig && x.sigla === sig ? x.nivel : 0; };

/* ------------------------------------------------------------------ as ações */

export type AcaoPartido41 =
  | 'celula' | 'jornal' | 'cautela' | 'frente' | 'ficar' | 'exilio' | 'legalizar'
  | 'coletar_rua' | 'coletar_redes' | 'coletar_aliados' | 'coletar_pagos' | 'registrar'
  | 'diretorio' | 'filiar' | 'formar_quadros' | 'expulsar' | 'federar' | 'fundir' | 'passar_presidencia' | 'reunificar'
  | 'disputar_interno';
export type OpPartido41 =
  | { o: 'partido41'; acao: 'fundar'; sigla: string; nome: string; bandeira: Prioridade; comunista?: boolean }
  | { o: 'partido41'; acao: Exclude<AcaoPartido41, 'federar' | 'fundir'> }
  | { o: 'partido41'; acao: 'federar' | 'fundir'; com: string };

export const NOMES_ACOES_PARTIDO41: Record<AcaoPartido41, string> = {
  celula: 'Organizar uma célula nova', jornal: 'Rodar o jornal clandestino', cautela: 'Recolher-se: encontros menores, nomes de guerra', frente: 'Trabalhar pela frente legal (candidatos no partido permitido)',
  ficar: 'Ficar e continuar', exilio: 'Sair do país (o exílio)', legalizar: 'Sair da clandestinidade e pedir o registro',
  coletar_rua: 'Coletar assinaturas na rua', coletar_redes: 'Campanha de apoio nas redes', coletar_aliados: 'Pedir aos aliados (sindicatos, igrejas, associações)', coletar_pagos: 'Contratar coletores', registrar: 'Pedir o registro',
  diretorio: 'Abrir um diretório estadual', filiar: 'Campanha de filiação', formar_quadros: 'Formar candidatos para a próxima eleição', expulsar: 'Expulsar quem vota contra o partido', federar: 'Federar com outro partido', fundir: 'Fundir com outro partido', passar_presidencia: 'Passar a presidência do partido', reunificar: 'Chamar a dissidência de volta',
  disputar_interno: 'Disputar o próximo cargo na direção do partido'
};

const feita = (v: Vida, a: string) => v.fatos[`partido41:${a}`] === ano(v);
const marcarFeita = (v: Vida, a: string) => { v.fatos[`partido41:${a}`] = ano(v); };
export const precoColetores41 = (v: Vida) => arred(60000 * custo(v));
export const precoFundacao41 = (v: Vida) => arred(15000 * custo(v));

export function disponibilidadePartido41(v: Vida, op: OpPartido41): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const x = pol41De(v);
  const a = ano(v);
  const pais = paisDaVida(v);
  if (x.stf && x.stf.aposentado === undefined) return bloqueio('incompativel', 'Ministro do STF não pode ter atividade partidária (CF, art. 95).');
  if (x.presoAte !== undefined && v.t < x.presoAte) return bloqueio('incompativel', 'Você está na prisão, pela polícia política.');
  if (x.exilio && x.exilio.volta === undefined && op.acao !== 'exilio') return bloqueio('incompativel', 'No exílio, a política é de longe: cartas, jornais, reuniões no estrangeiro.');
  if (op.acao === 'fundar') {
    if (!naPolitica(v)) return bloqueio('requisito', 'Primeiro, entre na vida política (pela comunidade, pela faculdade, pelo sindicato, por uma causa).');
    if (idade(v) < 18) return bloqueio('requisito', 'Fundador de partido, a partir dos 18 anos.');
    if (x.partido && !['extinto', 'fundido'].includes(x.partido.fase)) return bloqueio('incompativel', `Você já tem ${x.partido.nome}.`);
    if (!/^[A-ZÀ-Ú0-9]{2,12}$/.test(op.sigla)) return bloqueio('impossivel', 'A sigla: de 2 a 12 letras maiúsculas.');
    if (PARTIDOS_REAIS.some(p => p.sigla === op.sigla) || partidosDoPais(pais).includes(op.sigla)) return bloqueio('impossivel', 'Essa sigla já é de outro partido.');
    if (op.nome.trim().length < 4) return bloqueio('impossivel', 'Dê um nome ao partido.');
    const reg = regimePartidario41(a, pais, op.comunista);
    if (reg.id === 'clandestino') return PERMITIDO;
    return vereditoDePagar(v, precoFundacao41(v), 'O estatuto, o cartório e a primeira reunião nacional custam');
  }
  if (op.acao === 'disputar_interno') {
    const pp = v.caminhos.politica;
    if (!pp?.partido) return bloqueio('requisito', 'Primeiro, filie-se a um partido.');
    if (x.partido?.sigla === pp.partido && x.partido.presidente === undefined) return bloqueio('incompativel', 'Você já preside o partido que fundou.');
    if (nivelInterno41(v) >= 6) return bloqueio('incompativel', 'Você já preside o partido.');
    if (x.interno?.tentou === a) return bloqueio('incompativel', 'A convenção do partido é uma vez por ano.');
    return PERMITIDO;
  }
  const p = x.partido;
  if (!p || ['extinto', 'fundido'].includes(p.fase)) return bloqueio('requisito', 'Você não tem partido fundado.');
  const reg = regimePartidario41(a, pais, p.comunista);
  const so = (fases: FasePartido41[], msg: string) => (fases.includes(p.fase) ? undefined : bloqueio('incompativel', msg));
  const umaVez = feita(v, op.acao) ? bloqueio('incompativel', 'Já foi feito este ano.') : undefined;
  switch (op.acao) {
    case 'celula': case 'jornal': case 'cautela': case 'frente':
      return so(['clandestino'], 'Isso é da vida clandestina.') ?? umaVez ?? (op.acao === 'frente' && !(pais === 'BR' && a >= 1966 && a < 1980) ? bloqueio('impossivel', 'A frente legal é a do MDB, no bipartidarismo (1966–1979).') : PERMITIDO);
    case 'ficar': case 'exilio':
      if (op.acao === 'exilio' && x.exilio && x.exilio.volta === undefined) return bloqueio('incompativel', 'Você já está no exílio.');
      return x.ameaca?.ano === a ? PERMITIDO : bloqueio('incompativel', 'Não há ameaça para decidir agora.');
    case 'legalizar':
      return so(['clandestino'], 'O partido já é legal.') ?? (reg.id === 'clandestino' ? bloqueio('impossivel', `A lei ainda não deixa: ${reg.legalizaEm ? `só a partir de ${reg.legalizaEm}` : 'não nesta época'}.`) : PERMITIDO);
    case 'coletar_rua': case 'coletar_redes': case 'coletar_aliados': case 'coletar_pagos':
      if (op.acao === 'coletar_redes' && a < 2008) return bloqueio('impossivel', 'Campanha de apoio pela internet, só com as redes sociais (de 2008 em diante).');
      if (op.acao === 'coletar_aliados' && !(v.caminhos.politica?.aliancas ?? []).some(y => y.rompida === undefined)) return bloqueio('requisito', 'Sem aliados, ninguém para pedir.');
      return so(['formacao'], 'A coleta é da fase de formação.') ?? umaVez ?? (op.acao === 'coletar_pagos' ? vereditoDePagar(v, precoColetores41(v), 'Os coletores custam') : PERMITIDO);
    case 'registrar':
      if (p.fase !== 'formacao') return bloqueio('incompativel', 'Só na formação.');
      if (p.assinaturas < (reg.assinaturas ?? 0)) return bloqueio('requisito', `Faltam ${((reg.assinaturas ?? 0) - p.assinaturas).toLocaleString('pt-BR')} assinaturas.`);
      if (p.estados < (reg.estados ?? 0)) return bloqueio('requisito', `As assinaturas precisam vir de ${reg.estados} estados (há ${p.estados}).`);
      return umaVez ?? PERMITIDO;
    case 'diretorio':
      return so(['registrado'], 'O partido ainda não tem registro.') ?? umaVez ?? (p.diretorios >= (pais === 'BR' ? 27 : 12) ? bloqueio('incompativel', 'Há diretório em todos os estados.') : PERMITIDO);
    case 'filiar': case 'formar_quadros':
      return so(['registrado'], 'O partido ainda não tem registro.') ?? umaVez ?? PERMITIDO;
    case 'expulsar':
      return so(['registrado'], 'O partido ainda não tem registro.') ?? umaVez ?? (p.bancada.federal + p.bancada.estadual + p.bancada.vereadores < 2 ? bloqueio('incompativel', 'A bancada é pequena demais para expulsar alguém.') : PERMITIDO);
    case 'federar':
      if (pais !== 'BR' || a < 2022) return bloqueio('impossivel', 'A federação partidária existe desde 2022 (Lei 14.208/2021).');
      if (p.federacao && p.federacao.ate >= a) return bloqueio('incompativel', `Federado com ${partidoDe(p.federacao.com)?.chamado ?? p.federacao.com} até ${p.federacao.ate}.`);
      return so(['registrado'], 'O partido ainda não tem registro.') ?? (partidosDoPais(pais).includes(op.com) ? PERMITIDO : bloqueio('impossivel', 'Esse partido não existe.'));
    case 'fundir':
      return so(['registrado'], 'O partido ainda não tem registro.') ?? (partidosDoPais(pais).includes(op.com) ? PERMITIDO : bloqueio('impossivel', 'Esse partido não existe.'));
    case 'passar_presidencia':
      return p.presidente !== undefined ? bloqueio('incompativel', 'Você já passou a presidência.') : PERMITIDO;
    case 'reunificar':
      return p.unidade >= 60 ? bloqueio('incompativel', 'O partido está unido.') : umaVez ?? PERMITIDO;
  }
  return PERMITIDO;
}

/* ------------------------------------------------------------------ fazer */

/** Filiar-se ao partido novo: antes de 2015, criar partido era justa causa para trocar (o mandato fica); depois, a regra da janela. */
function filiarAoNovo(v: Vida, p: Partido41): string {
  const pp = v.caminhos.politica!;
  if (pp.partido === p.sigla) return '';
  const r = rngDe(v.id, 'partido41_filiar', p.sigla);
  if (ano(v) < 2016 || regraDaTroca(v).como !== 'fora_da_janela') {
    pp.partidos ??= pp.partido ? [{ sigla: pp.partido, tInicio: pp.tFiliacao ?? pp.tInicio }] : [];
    const aberto = pp.partidos.find(y => y.sigla === pp.partido && y.tFim === undefined);
    if (aberto) { aberto.tFim = v.t; aberto.como = 'justa_causa'; }
    pp.partido = p.sigla; pp.tFiliacao = v.t; pp.partidos.push({ sigla: p.sigla, tInicio: v.t });
    v.fatos['pol_partido_porte'] = 2;
    if (pp.fase === 'envolvido') pp.fase = 'filiado';
    return ' Você se filiou a ele (criar partido é justa causa: o mandato fica).';
  }
  return ` ${trocarDePartido(v, r, p.sigla, 2)}`;
}

export function fazerPartido41(v: Vida, op: OpPartido41): string {
  const x = pol41De(v);
  const a = ano(v);
  const pais = paisDaVida(v);
  const r = rngDe(v.id, 'partido41', op.acao, a, v.t);
  if (op.acao === 'fundar') {
    const reg = regimePartidario41(a, pais, op.comunista);
    const clandestino = reg.id === 'clandestino';
    if (!clandestino) pagar(v, precoFundacao41(v));
    const p: Partido41 = { sigla: op.sigla, nome: op.nome.trim(), bandeira: op.bandeira, comunista: op.comunista || undefined, tFundacao: v.t, fase: clandestino ? 'clandestino' : 'formacao', assinaturas: 0, estados: 1, prazoAte: reg.prazo ? a + reg.prazo : undefined, filiados: clandestino ? 12 : 60, diretorios: 0, bancada: { federal: 0, senado: 0, estadual: 0, vereadores: 0, prefeitos: 0 }, unidade: 80, exposicao: clandestino ? 10 : 0 };
    x.partido = p;
    PARTIDOS_FUNDADOS41.set(p.sigla, { sigla: p.sigla, nome: p.nome, chamado: p.sigla, artigo: 'o' });
    const texto = clandestino
      ? `Numa sala dos fundos, com doze pessoas de confiança, nasceu ${p.nome} (${p.sigla}). Sem registro, sem sede, sem nome verdadeiro nas atas: ${reg.texto}`
      : `Você fundou ${p.nome} (${p.sigla}), com a bandeira de ${NOME_PRIORIDADE[p.bandeira].toLowerCase()}. Agora, ${reg.assinaturas ? `as assinaturas: ${reg.assinaturas.toLocaleString('pt-BR')} em ${reg.estados} estados${reg.prazo ? `, até ${a + reg.prazo}` : ''}` : 'o registro'}.`;
    escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', escolha: true });
    marca41(v, `Fundou ${p.nome} (${p.sigla})${clandestino ? ', na clandestinidade' : ''}.`, 'bom');
    return texto;
  }
  if (op.acao === 'disputar_interno') {
    const pp = v.caminhos.politica!;
    const atual = nivelInterno41(v);
    x.interno = { nivel: atual, sigla: pp.partido!, desde: x.interno && x.interno.sigla === pp.partido ? x.interno.desde : v.t, tentou: a };
    // VIDA 53: as alas que fecham com você pesam (a campanha da convenção, o fundo dividido, o núcleo organizado).
    const forca = basePartidaria(v) * 0.6 + pp.reputacao * 0.3 + (pp.mandato ? 15 : 0) - atual * 9 + (GANCHOS_PARTIDO53.convencao?.(v) ?? 0) * 1.5;
    const ganhou = r.chance(clamp(0.25 + forca / 100, 0.08, 0.9));
    if (ganhou) {
      x.interno.nivel = atual + 1; x.interno.desde = v.t;
      const t = `Na convenção ${partidoDe(pp.partido)?.chamado ? `do ${partidoDe(pp.partido)!.chamado}` : 'do partido'}, você virou ${NIVEIS_INTERNOS41[atual + 1]}.`;
      escrever(v, { texto: t, relevancia: atual + 1 >= 4 ? 'marco' : 'biografia', tema: 'trabalho', tom: 'bom' });
      marca41(v, t, 'bom');
      return t;
    }
    pp.desgaste = clamp(pp.desgaste + 2);
    return `A chapa adversária levou a convenção. Você continua ${NIVEIS_INTERNOS41[atual]} — e agora sabe quem votou contra.`;
  }
  const p = x.partido!;
  marcarFeita(v, op.acao);
  const pp = v.caminhos.politica;
  const reg = regimePartidario41(a, pais, p.comunista);
  switch (op.acao) {
    case 'celula': { const n = 8 + r.int(0, 20); p.filiados += n; p.exposicao = clamp(p.exposicao + 8); if (pp) pp.reputacao = clamp(pp.reputacao + 2); return `Uma célula nova, de ${n} pessoas, num bairro operário: reuniões em casas diferentes a cada semana. Cada gente nova é mais força — e mais um que pode falar se for preso.`; }
    case 'jornal': { p.filiados += r.int(5, 15); p.exposicao = clamp(p.exposicao + 12); if (pp) pp.reputacao = clamp(pp.reputacao + 4); return 'O jornal saiu: mimeógrafo de madrugada, distribuição de mão em mão nas fábricas e faculdades. Muita gente leu. A polícia também.'; }
    case 'cautela': { p.exposicao = clamp(p.exposicao - 15); p.unidade = clamp(p.unidade - 3); return 'Encontros menores, nomes de guerra, ninguém conhece mais que três. A exposição caiu — e a pressa dos mais jovens cresceu.'; }
    case 'frente': { if (pp) { pp.apoio = clamp(pp.apoio + 5); pp.reputacao = clamp(pp.reputacao + 3); } p.exposicao = clamp(p.exposicao + 3); return 'Militantes do partido saíram candidatos pelo MDB, a oposição permitida: a frente legal. Votos para a oposição, sem o nome do partido em lugar nenhum.'; }
    case 'ficar': { delete x.ameaca; p.unidade = clamp(p.unidade + 5); if (pp) pp.reputacao = clamp(pp.reputacao + 4); return 'Você ficou. A militância respeitou — e você passou a dormir cada noite num lugar.'; }
    case 'exilio': {
      delete x.ameaca;
      x.exilio = { desde: v.t };
      p.unidade = clamp(p.unidade - 10); p.exposicao = clamp(p.exposicao - 20);
      v.mente.felicidade = clamp(v.mente.felicidade - 10); v.mente.estresse = clamp(v.mente.estresse - 5);
      const t = `Você saiu do país${pais === 'BR' ? ', com documentos emprestados, para o exílio' : ''}. De longe, o partido continua — por cartas.${pais === 'BR' ? ' A volta só com a anistia (Lei 6.683, de agosto de 1979).' : ''}`;
      escrever(v, { texto: t, relevancia: 'marco', tema: 'escolha', tom: 'ruim', escolha: true });
      marca41(v, 'Partiu para o exílio.', 'ruim');
      return t;
    }
    case 'legalizar': {
      p.fase = 'formacao';
      p.assinaturas = Math.min(reg.assinaturas ?? 0, p.filiados * 40);
      p.estados = Math.max(p.estados, Math.min(reg.estados ?? 1, 1 + Math.floor(p.filiados / 40)));
      p.prazoAte = reg.prazo ? a + reg.prazo : undefined;
      p.exposicao = 0;
      const t = `${p.nome} saiu da clandestinidade. Os militantes de anos viraram os primeiros a assinar o pedido de registro.`;
      escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
      marca41(v, `${p.sigla} saiu da clandestinidade.`, 'bom');
      return t;
    }
    case 'coletar_rua': case 'coletar_redes': case 'coletar_aliados': case 'coletar_pagos': {
      const meta = reg.assinaturas ?? 10000;
      const rep = pp?.reputacao ?? 20;
      const k = op.acao === 'coletar_rua' ? 0.12 : op.acao === 'coletar_redes' ? 0.1 + (v.notoriedade?.valor ?? 0) / 400 : op.acao === 'coletar_aliados' ? 0.18 : 0.3;
      const n = Math.round(meta * k * (0.6 + rep / 100) * (0.8 + r.next() * 0.4));
      if (op.acao === 'coletar_pagos') pagar(v, precoColetores41(v));
      // As assinaturas compradas: parte não passa no cartório (a conferência anula).
      const anuladas = op.acao === 'coletar_pagos' ? Math.round(n * (0.15 + r.next() * 0.2)) : Math.round(n * 0.05);
      p.assinaturas += n - anuladas;
      p.estados = Math.min(27, p.estados + (op.acao === 'coletar_aliados' ? 3 : op.acao === 'coletar_pagos' ? 4 : 2));
      return `${(n - anuladas).toLocaleString('pt-BR')} assinaturas válidas${anuladas ? ` (${anuladas.toLocaleString('pt-BR')} anuladas na conferência do cartório)` : ''}. Agora são ${p.assinaturas.toLocaleString('pt-BR')} de ${meta.toLocaleString('pt-BR')}, em ${p.estados} estados.`;
    }
    case 'registrar': {
      const ok = r.chance(0.8);
      if (!ok) { p.assinaturas = Math.round(p.assinaturas * 0.9); return 'O tribunal pediu diligências: parte das assinaturas foi impugnada. Corrija e peça de novo no ano que vem.'; }
      p.fase = 'registrado'; p.diretorios = Math.max(1, p.estados >= 9 ? 9 : p.estados); p.filiados = Math.max(p.filiados, 500 + Math.round(p.assinaturas / 200)); delete p.prazoAte;
      const filiou = filiarAoNovo(v, p);
      const t = `${p.nome} (${p.sigla}) tem registro. Pode lançar candidatos na próxima eleição.${filiou}`;
      escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
      marca41(v, `${p.sigla} registrado.`, 'bom');
      return t;
    }
    case 'diretorio': { p.diretorios++; p.filiados += 200 + r.int(0, 600); p.unidade = clamp(p.unidade - 2); return `Diretório novo no ${p.diretorios}º estado: um presidente estadual que você escolheu (e que agora tem vontade própria).`; }
    case 'filiar': { const n = Math.round((300 + (pp?.reputacao ?? 20) * 40) * (0.7 + r.next() * 0.6)); p.filiados += n; return `${n.toLocaleString('pt-BR')} filiados novos: ficha, foto, carteirinha.`; }
    case 'formar_quadros': { v.fatos['partido41:quadros'] = a; p.unidade = clamp(p.unidade + 3); return 'Um curso de formação para os candidatos do partido: discurso, contas de campanha, a lei eleitoral. Na próxima eleição, mais gente competitiva.'; }
    case 'expulsar': {
      const quem = nomeNpc41(v, `expulso_${a}`);
      if (p.bancada.vereadores > 0) p.bancada.vereadores--; else if (p.bancada.estadual > 0) p.bancada.estadual--; else p.bancada.federal--;
      p.unidade = clamp(p.unidade + 10);
      marca41(v, `Expulsou ${quem} por infidelidade.`, 'neutro');
      return `${quem} votou contra o partido pela terceira vez: o conselho de ética expulsou. A bancada ficou menor — e mais fiel.`;
    }
    case 'federar': { p.federacao = { com: op.com, ate: a + 4 }; p.unidade = clamp(p.unidade - 5); const t = `${p.sigla} e ${partidoDe(op.com)?.chamado ?? op.com} formaram uma federação por quatro anos: atuam como um só partido, somam votos para a cláusula de barreira.`; marca41(v, t, 'neutro'); return t; }
    case 'fundir': {
      p.fase = 'fundido'; p.fim = { ano: a, como: `fundido com ${partidoDe(op.com)?.chamado ?? op.com}` };
      if (pp) { const antes = pp.partido; pp.partidos ??= []; const ab = pp.partidos.find(y => y.sigla === antes && y.tFim === undefined); if (ab) { ab.tFim = v.t; ab.como = 'justa_causa'; } pp.partido = op.com; pp.tFiliacao = v.t; pp.partidos.push({ sigla: op.com, tInicio: v.t }); }
      x.interno = { nivel: 5, sigla: op.com, desde: v.t };
      const t = `${p.nome} se fundiu com ${partidoDe(op.com)?.chamado ?? op.com}. Você virou membro da executiva nacional do partido resultante; a sigla que você criou, história.`;
      escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho' });
      marca41(v, t, 'neutro');
      return t;
    }
    case 'passar_presidencia': { p.presidente = nomeNpc41(v, `presidente_${a}`); x.interno = { nivel: 5, sigla: p.sigla, desde: v.t }; return `${p.presidente} assumiu a presidência ${p.sigla ? `do ${p.sigla}` : ''}. Você ficou na executiva nacional, como fundador.`; }
    case 'reunificar': { const deu = r.chance(0.5 + (pp?.reputacao ?? 20) / 200); p.unidade = clamp(p.unidade + (deu ? 18 : 4)); return deu ? 'A dissidência voltou à mesa: cargos divididos, um documento comum. O partido respira.' : 'Ouviram, mas não voltaram. Pelo menos pararam de falar mal em público.'; }
  }
  return '';
}

/* ------------------------------------------------------------------ o ano */

export function anoDoPartido41(v: Vida): void {
  const x = v.pol41;
  if (!x) return;
  pol41De(v);
  const a = ano(v);
  const pais = paisDaVida(v);
  const r = rngDe(v.id, 'partido41_ano', a);
  const pp = v.caminhos.politica;
  // A volta do exílio: com a anistia (Brasil, 1979) ou com o fim da ditadura.
  if (x.exilio && x.exilio.volta === undefined) {
    const reg = regimePartidario41(a, pais, x.partido?.comunista);
    if ((pais === 'BR' && a >= 1979) || reg.id !== 'clandestino') {
      x.exilio.volta = v.t;
      const t = pais === 'BR' ? 'Com a anistia de 1979, você voltou do exílio. No aeroporto, gente que você não via havia anos.' : 'A ditadura acabou: você voltou do exílio.';
      escrever(v, { texto: t, relevancia: 'marco', tema: 'escolha', tom: 'bom' });
      marca41(v, 'Voltou do exílio.', 'bom');
      v.mente.felicidade = clamp(v.mente.felicidade + 12);
      if (pp) pp.reputacao = clamp(pp.reputacao + 10);
    }
  }
  const p = x.partido;
  if (!p || ['extinto', 'fundido'].includes(p.fase)) return;
  const reg = regimePartidario41(a, pais, p.comunista);
  if (p.fase === 'clandestino') {
    // A repressão: o risco é o que a polícia sabe (a exposição), mais alto nos anos de chumbo.
    if (!x.exilio || x.exilio.volta !== undefined) {
      const chumbo = pais === 'BR' && a >= 1969 && a <= 1974 ? 1.6 : 1;
      const risco = clamp((0.04 + p.exposicao / 180) * chumbo, 0, 0.7);
      if (r.chance(risco)) {
        const grave = r.chance(0.35 + p.exposicao / 300);
        p.exposicao = clamp(p.exposicao - 10);
        p.filiados = Math.max(5, Math.round(p.filiados * (grave ? 0.7 : 0.9)));
        if (grave) {
          x.presoAte = v.t + r.int(2, 8);
          v.mente.estresse = clamp(v.mente.estresse + 25); v.mente.felicidade = clamp(v.mente.felicidade - 15);
          v.corpo.saude = clamp(v.corpo.saude - 10);
          const t = `A polícia política prendeu você numa reunião do partido. Meses de interrogatório — o que se passou lá dentro ficou com você. Saiu fichado, com o nome nas listas.`;
          escrever(v, { texto: t, relevancia: 'marco', tema: 'escolha', tom: 'ruim' });
          marca41(v, 'Preso pela polícia política.', 'ruim');
        } else {
          const t = 'Um companheiro foi preso e o seu nome apareceu numa lista. A polícia passou na sua casa duas vezes.';
          escrever(v, { texto: t, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
          marca41(v, 'Fichado pela polícia política.', 'ruim');
        }
        x.ameaca = { ano: a, grave };
      }
    }
    // A legalização chegou: avisar (a ação fica liberada).
    if (reg.id !== 'clandestino' && !v.fatos['partido41:pode_legalizar']) { v.fatos['partido41:pode_legalizar'] = a; escrever(v, { texto: `A lei mudou: ${p.nome} pode sair da clandestinidade e pedir o registro.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' }); }
    // VIDA 55: a legalização tem desfecho mesmo se ninguém decidir: dois anos depois, o partido pede o registro com quem tem, ou se
    // dissolve nos partidos que já existem (antes, a lei mudava e o partido ficava parado para sempre).
    else if (reg.id !== 'clandestino' && a - v.fatos['partido41:pode_legalizar']! >= 2) {
      if (p.filiados >= 60) {
        p.fase = 'formacao'; p.exposicao = 0;
        p.assinaturas = Math.min(reg.assinaturas ?? 0, p.filiados * 40);
        p.estados = Math.max(p.estados, Math.min(reg.estados ?? 1, 1 + Math.floor(p.filiados / 40)));
        p.prazoAte = reg.prazo ? a + reg.prazo : undefined;
        escrever(v, { texto: `A militância não esperou mais: ${p.nome} saiu da clandestinidade, em assembleia aberta, e começou a juntar as assinaturas do registro.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
        marca41(v, `${p.sigla} saiu da clandestinidade por decisão da assembleia.`, 'bom');
      } else {
        p.fase = 'extinto';
        escrever(v, { texto: `${p.nome} não chegou a pedir o registro. Na última reunião, já sem medo de vizinho, os que restaram decidiram que cada um entraria no partido que quisesse. Guardaram o mimeógrafo.`, relevancia: 'marco', tema: 'trabalho' });
        marca41(v, `${p.sigla} se dissolveu depois da legalização.`, 'neutro');
      }
    }
    return;
  }
  if (p.fase === 'formacao') {
    if (p.prazoAte !== undefined && a > p.prazoAte) {
      p.assinaturas = 0; p.estados = 1; p.prazoAte = a + (reg.prazo ?? 2);
      const t = `O prazo de dois anos acabou antes das assinaturas: ${p.nome} perdeu o que tinha e recomeça a coleta.`;
      escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
      marca41(v, 'O prazo das assinaturas venceu.', 'ruim');
    }
    return;
  }
  // Registrado: o tamanho, as eleições, o fundo, a barreira, a unidade.
  const rep = pp?.reputacao ?? 20;
  const forca = clamp(Math.log10(Math.max(10, p.filiados)) * 9 + p.diretorios * 0.8 + rep * 0.25 + (p.unidade - 50) * 0.15 + (pp?.mandato ? 5 : 0));
  p.filiados = Math.round(p.filiados * (1 + (forca - 30) / 400 + (p.unidade < 30 ? -0.08 : 0)));
  const quadros = v.fatos['partido41:quadros'] !== undefined && a - v.fatos['partido41:quadros'] <= 2 ? 1.2 : 1;
  if (anoDeEleicaoGeral41(a, pais)) {
    const fed = p.federacao && p.federacao.ate >= a ? 2.5 : 0;
    const votos = Math.round(Math.max(0.05, (forca / 100) * 6 * quadros * (0.7 + r.next() * 0.6)) * 100) / 100;
    p.votos = votos;
    p.bancada.federal = Math.round(513 * votos / 100 * (pais === 'BR' ? 1 : 0.8));
    p.bancada.estadual = Math.round(1059 * votos / 100);
    p.bancada.senado = votos >= 3 && r.chance(votos / 10) ? p.bancada.senado + 1 : p.bancada.senado;
    const exig = barreira41(a);
    if (pais === 'BR' && exig > 0) {
      const passou = votos + fed >= exig;
      p.barreira = { ano: a, passou, exigido: exig };
      if (!passou) { p.unidade = clamp(p.unidade - 12); const sai = Math.round(p.bancada.federal * 0.4); p.bancada.federal -= sai; escrever(v, { texto: `${p.sigla} teve ${votos}% dos votos para a Câmara e não passou a cláusula de barreira (${exig}%): sem fundo partidário, sem tempo de TV.${sai ? ` ${sai} deputado${sai > 1 ? 's' : ''} saíram para outros partidos, como a emenda permite.` : ''}`, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' }); }
    }
    marca41(v, `Eleição de ${a}: ${votos}% para a Câmara, ${p.bancada.federal} deputados federais.`, p.bancada.federal > 0 ? 'bom' : 'neutro');
  }
  if (anoDeEleicaoMunicipal41(a, pais)) {
    p.bancada.vereadores = Math.round(p.filiados / 900 * quadros * (0.7 + r.next() * 0.6));
    p.bancada.prefeitos = Math.round(p.bancada.vereadores / 9);
  }
  // O fundo partidário (desde 1995), menos para quem não passou a barreira.
  p.fundo = pais === 'BR' && a >= 1995 && (!p.barreira || p.barreira.passou) ? arred(fundoTotal(a) * ((p.votos ?? 0) / 100 * 0.95 + 0.05 / 30)) : 0;
  // A unidade: o tamanho traz brigas; a bandeira cumprida, coesão.
  p.unidade = clamp(p.unidade - (p.diretorios > 10 ? 3 : 1) + (p.presidente ? -2 : 0));
  if (p.unidade < 25 && r.chance(0.5)) {
    const sai = Math.round(p.filiados * 0.25);
    p.filiados -= sai; p.bancada.federal = Math.round(p.bancada.federal * 0.7); p.unidade = 45;
    const quem = nomeNpc41(v, `racha_${a}`);
    escrever(v, { texto: `Racha em ${p.nome}: ${quem} saiu com ${sai.toLocaleString('pt-BR')} filiados e parte da bancada para fundar outro partido.`, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
    marca41(v, `Racha: ${quem} saiu com parte do partido.`, 'ruim');
  }
}

/* ------------------------------------------------------------------ registro */

GANCHOS_POLITICA41.base = v => nivelInterno41(v) * 5 + (v.pol41?.partido?.fase === 'registrado' && v.pol41.partido.sigla === v.caminhos.politica?.partido ? 25 : 0);
registrarExtra38(['partido41'], disponibilidadePartido41 as never, fazerPartido41 as never);
registrarGanchoDoAno39(v => anoDoPartido41(v));
export { fmt as dinheiro41 };
