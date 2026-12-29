/**
 * Trabalho e carreira.
 *
 * ENTRAR — a elegibilidade é graduada (ilegal, requisito, improvável,
 * permitido) e depende de COMO aquela ocupação se entra: por currículo (com
 * entrevista), por diploma, por qualificação curta, por um ofício aprendido,
 * por concurso (edital, prova, preparação), por oportunidade (peneira,
 * convite, contrato) ou abrindo o próprio negócio. Experiência conta por
 * trilha, e trilhas afins contam pela metade.
 *
 * SUBIR — por mérito (desempenho, tempo no posto, vaga acima existindo na
 * cidade), por antiguidade (militares, servidores: tempo no posto) ou por
 * clientela (autônomos: a renda cresce com a freguesia, não com o cargo).
 * Nem toda carreira tem escada, e ficar parado tem explicação (`horizonte`).
 *
 * GANHAR — o salário anda dentro de uma faixa do cargo; crescer além dela é
 * mudar de cargo. Não existe escada infinita.
 */

import { emAnos } from '../texto';
import { modeloVeiculo } from '../dados/bens';
import { categoriaDaVaga58 } from './ganchos58';
import { CORPO57, FICHA57 } from './ganchos57';
import { nomeDaFarda403 } from '../dados/fardaNomes403';
import { anoBrasileiroAgora, universidadeNoAno } from '../eras/base/ensino71';
import { formacaoMediaBasta, ocupacaoAindaNaoExiste } from '../eras/base/profissoes';
import { epocaNaVaga, epocaNoSalario } from '../eras/base/sociedade4';
import { vocacaoDaVaga14 } from '../dados14/cidades/municipios14';
import { EFEITO_DO_CHEFE, perfilDoChefe } from './jeito';
import { nomeDoRegistro } from '../mundo/locais';
import { regrasDaVida } from '../mundo/regras';
import { leiDaDemissao71 } from './leiDaDemissao71';
import { paisDaVida, penaDeChegada, perfilDaVida } from '../mundo/vida';
import { parametrosFiscais, salarioMinimoDoPais } from '../mundo/economia';
import { perfilDoPais } from '../mundo/registro';
import { dinheiro as moeda } from '../texto';
import { lancar } from './extrato';
import { areaMedica, faltaTituloPara, fatorRendaMedica } from './medicina';
import { vivenciaQuePesa } from './formacao';
import type { Rng } from '../rng';
import { pesoDaSaudeNoTrabalho } from './saude';
import { pesoNoDesempenho } from './sobrecarga';
import { trabalhoDePalco } from './palco';
import { contasAtivas, publicoReal } from './redesBase';
import { pesoDoCurriculo } from './cena';
import { clamp, rngDe } from '../rng';
import { areaParaTrilha, viveuAArea } from './areasDoOficio';
import { areaProfissional } from '../dados/areasProfissionais';
import { OFICIOS } from './oficios';
import { comArtigo, guardarOrganizacao, naOrganizacao, vagaDaOrganizacao } from './organizacoes';
import type { Dominio, Emprego, Vida } from '../tipos';
import { emRecessao, escrever, idade, marcarFato, temFato, somarExperiencia } from '../nucleo';
import { ajusteClientela, ajusteContratacao, fatorDemissao, reajusteReal } from './economia';
import { categoriaDoVeiculo, veiculoUtil } from './veiculos';
import { OCUPACOES, AFINS, comissaoDe, daTrilha, existeNoPais, ocupacao, ocupacaoOuNula, ROTULO_TRILHA, type Ocupacao } from '../dados/ocupacoes';
import { economiaLocal, municipio, nivelDeOferta, nomeLugar, paisDaCidade } from '../dados/lugares';
import { ORDEM_NIVEL, ROTULO_AREA, cursoOuNulo } from '../dados/cursos';
import { forcaDoSetor, sobraNaEpoca } from '../dados/mercado';
import { bloqueio, type Veredito } from '../plausibilidade';
import { contribui, liquido, remuneracaoDe, salarioLocal } from './renda';
import { rendaPropriaMensal } from './dinheiro';
import { em, nivelEsc, rotuloEscolaridade, temEscolaridade } from './escola';
import { habilidade, praticar } from './frentes';
import { modeloFrente } from '../dados/frentes';
import { marcar } from './marcas';
import { atividadeJuridicaDe, chanceNoConcurso, defensoriaDesde, editalAberto } from './concurso';
import { clubeDaComissao } from './comissao';
import { artigoDoClube, clubePorNome } from '../dados/clubes';
import { PARTE_DA_COMISSAO, salarioDoTecnicoDeClube } from '../dados/mercadosDoFutebol';
import { comPreposicao, flex, ge } from '../texto';
import { anoDe } from '../tempo';
import { mesHistoricoCorrente } from '../eras/base/moedas';
import { abalar } from './abalo';
import { NOME_FORCA, OCUPACOES_DAS_FORCAS, nomeDoPosto } from '../dados/forcas';
import { pertoDaAgua } from '../dados/lugares';
import { antecedenteAdulto, penaDeAntecedentes } from './justica';
import { fatorDaEpoca, riscoDaEpoca } from './carreira';
import { familiaDaTrilha } from '../dados/carreiras';
import { aoEntrarNasForcas, aoFormarNasForcas, horizonteMilitar, processarMilitar, proximoPassoMilitar } from './militar';
import { climaDe, deltaDeFreguesia, fatorDeFreguesia, fatorJornada, ritmoDe } from './ritmo';
import { mesesProcurando, procurandoTrabalho } from './intencao';
import { contratarComAnalise } from './compromissos';

export const nomeOcupacao = (v: Vida, oc: Ocupacao) => nomeDoPosto(oc.id, v.caminhos?.militar?.forca, ge(v) === 'feminino') ?? nomeDaFarda403(oc.id, ge(v) === 'feminino') ?? (ge(v) === 'feminino' ? oc.nome[1] : oc.nome[0]);
export const nomeOcupacaoId = (v: Vida, id: string) => nomeOcupacao(v, ocupacao(id));

/** Experiência que conta numa trilha: a própria, mais metade das afins. */
export function experienciaNaTrilha(v: Vida, trilha: string): number {
  const x = v.trabalho.experiencia;
  // A estrada afim conta pela metade — e só até certo ponto: vinte anos de rua não fazem ninguém gerente de loja.
  const afins = (AFINS[trilha] ?? []).reduce((s, t) => s + (x[t] ?? 0), 0);
  // VIDA 58 · item 42: quem vive de frete por conta própria conhece a estrada (antes, a caminhoneira autônoma abria a
  // transportadora "sem conhecer o ramo": só o emprego contava). Cada frete feito vale dois meses, até doze por ano.
  const autonomo = trilha === 'estrada' && v.estrada57 ? v.estrada57.livro.reduce((s, a) => s + Math.min(12, a.fretes * 2), 0) + Math.min(12, v.estrada57.parcial.fretes * 2) : 0;
  return (x[trilha] ?? 0) + autonomo + Math.min(48, Math.round(afins * 0.5));
}

const MILITARES = new Set(['exercito_praca', 'exercito_sargento', 'exercito_oficial', 'pm', 'pm_oficial', 'bombeiro']);
export const eMilitar = (oc: Ocupacao) => MILITARES.has(oc.trilha);
/** Forças Armadas (não PM nem bombeiros): a carreira tem sistema próprio (`militar.ts`). */
export const eDasForcas = (oc: Ocupacao) => OCUPACOES_DAS_FORCAS.has(oc.id);
export const anosDeServicoMilitar = (v: Vida) => Math.floor([...MILITARES].reduce((s, t) => s + (v.trabalho.experiencia[t] ?? 0), 0) / 12);

const EMPREGADORES: Record<string, string[]> = {
  // VIDA 71: eram "uma empresa"
  limpeza: ['uma empresa de limpeza', 'um condomínio comercial'], midia_esportiva: ['uma emissora', 'uma emissora esportiva'], analise_esportiva: ['um clube', 'uma equipe profissional'], gestao_esportiva: ['um clube'], comissao_esports: ['uma equipe de e-sports'],
  informal: ['por conta própria'], cuidado: ['uma família do bairro', 'uma casa de repouso'], transporte: ['os aplicativos'], estrada: ['uma transportadora', 'uma empresa de ônibus'],
  beleza: ['um salão do bairro', 'uma rede de salões'], comercio: ['um supermercado', 'uma loja de roupas', 'uma loja de departamento', 'uma farmácia de rede', 'uma loja de materiais de construção'],
  vendas: ['uma distribuidora', 'uma imobiliária'], alimentacao: ['um restaurante', 'uma lanchonete', 'uma padaria', 'um bar do centro'], confeitaria: ['por encomenda', 'uma padaria', 'uma confeitaria do bairro'],
  administrativo: ['um escritório de contabilidade', 'uma distribuidora', 'uma clínica', 'uma empresa de logística', 'uma concessionária'], contabil: ['um escritório de contabilidade'],
  logistica: ['um centro de distribuição', 'uma transportadora', 'um atacadista'], ti: ['uma empresa de software', 'uma startup', 'um banco digital', 'uma consultoria de tecnologia'],
  dados: ['um banco', 'uma varejista grande', 'uma consultoria'], enfermagem: ['o hospital municipal', 'um hospital particular', 'um pronto-atendimento'], radiologia: ['uma clínica de imagem', 'o hospital regional'],
  saude_publica: ['o posto de saúde'], medicina: ['o hospital municipal', 'uma rede de clínicas', 'um hospital particular'], psicologia: ['uma clínica', 'o serviço de saúde mental da cidade'],
  nutricao: ['uma clínica', 'uma rede de academias'], fisioterapia: ['uma clínica de reabilitação', 'o hospital regional'], odontologia: ['um consultório'], farmacia: ['uma farmácia', 'um laboratório'],
  veterinaria: ['uma clínica veterinária', 'uma cooperativa agrícola'], educacao_fisica: ['uma academia'], direito: ['um escritório de advocacia'], engenharia: ['uma construtora', 'uma incorporadora'],
  arquitetura: ['por conta própria'], eng_industrial: ['uma fábrica', 'uma montadora'], educacao: ['uma escola particular', 'uma creche', 'a rede municipal de ensino'], idiomas: ['um curso de idiomas'],
  ensino_tecnico: ['uma escola técnica'], academia: ['a universidade'], docencia_superior: ['uma faculdade particular', 'um centro universitário'], domestico: ['uma família', 'uma casa de família'], construcao: ['uma empreiteira', 'obras do bairro'], manutencao: ['uma empresa de manutenção'], eletrica: ['uma empresa de instalações', 'uma empresa de manutenção predial'],
  mecanica: ['uma oficina', 'uma concessionária'], industria: ['uma fábrica', 'uma metalúrgica'], tecnico_industrial: ['uma fábrica', 'uma indústria da região'], seguranca_trabalho: ['uma construtora', 'uma fábrica'],
  agro: ['uma fazenda da região', 'uma cooperativa agrícola'], campo: ['a própria terra'], design: ['uma agência', 'uma editora'], ilustracao: ['por encomenda'], artesanato: ['feiras e encomendas'],
  imagem: ['por encomenda', 'um estúdio de fotografia'], comunicacao: ['um portal de notícias', 'uma agência', 'um jornal da região'], conteudo: ['a internet'], literatura: ['uma editora'], musica: ['bares, festas e casamentos'],
  orquestra: ['a orquestra sinfônica'], cena: ['uma companhia de teatro'], danca: ['uma companhia de dança'], atleta: ['o clube'], treino: ['uma escolinha do bairro', 'um clube'], arbitragem: ['a federação'],
  vigilancia: ['uma empresa de segurança'], exercito_praca: ['o Exército'], exercito_sargento: ['o Exército'], exercito_oficial: ['o Exército'], pm: ['a Polícia Militar'], policia: ['a polícia'], bombeiro: ['o Corpo de Bombeiros'],
  guarda: ['a prefeitura'], policia_civil: ['a Polícia Civil'], financas: ['um banco', 'uma corretora'], publico: ['a prefeitura', 'uma secretaria do estado'], judiciario: ['o Tribunal Regional'], fiscal: ['a Receita'],
  // VIDA 66: as carreiras novas.
  aviacao_cabine: ['uma companhia aérea', 'uma empresa aérea regional'], aviacao_voo: ['o aeroclube', 'uma companhia aérea', 'uma empresa aérea regional'], trilhos: ['a companhia do metrô', 'a companhia de trens'],
  turismo: ['por conta própria'], eventos: ['uma produtora de eventos', 'um centro de convenções', 'uma casa de festas'], bar: ['um bar do centro', 'um bar de hotel', 'uma casa noturna'],
  bombeiro_civil: ['um shopping', 'uma fábrica', 'uma empresa de brigadas'], dublagem: ['por conta própria'], servico_social: ['um hospital', 'uma organização social', 'uma empresa'], biologia: ['uma consultoria ambiental', 'um jardim botânico', 'uma concessionária de energia'],
  comedia: ['a própria agenda'], circo: ['um circo de passagem'],
  investigacao: ['uma agência de detetives', 'uma agência de investigação particular'],
  arqueologia: ['um museu de arqueologia', 'um instituto de arqueologia', 'uma empresa de escavações'],
  // VIDA 54: a Justiça e a agência de atletas.
  magistratura: ['o Tribunal de Justiça'], ministerio_publico: ['o Ministério Público'], defensoria: ['a Defensoria Pública'], agente_esportivo: ['a própria agência']
};

/** Quem entra sem concurso não trabalha para a rede pública direta (e não seria "cortado" dela): só os empregadores que contratam assim. */
const SO_POR_CONCURSO = new Set(['a rede municipal de ensino', 'a prefeitura', 'a Unidade Básica de Saúde']);
/** Quem trabalha por conta não trabalha "numa empresa": o lugar dele é a própria freguesia. */
const DE_QUEM_E_POR_CONTA = /^(por |a própria|a internet|feiras|bares|os aplicativos)/;
/** VIDA 71: o empregador que só passou a existir depois não contrata antes (anos aproximados, para vidas históricas). */
const EMPREGADOR_DESDE: Record<string, number> = {
  'uma startup': 1999, 'um banco digital': 2014, 'uma empresa de software': 1975, 'uma consultoria de tecnologia': 1970, 'os aplicativos': 2014, 'um portal de notícias': 1996, 'a internet': 1996,
  'um shopping': 1966, 'um supermercado': 1953, 'uma rede de academias': 1985, 'uma academia': 1960, 'uma rede de clínicas': 1970, 'uma rede de salões': 1980, 'uma farmácia de rede': 1970, 'um pronto-atendimento': 1970,
  'um centro de distribuição': 1980, 'uma empresa de logística': 1985, 'uma consultoria ambiental': 1986, 'uma organização social': 1990, 'um centro universitário': 1997, 'uma incorporadora': 1964
};
const existeNaEpoca = (x: string): boolean => { const m = mesHistoricoCorrente(); return m === null || anoDe(m) >= (EMPREGADOR_DESDE[x] ?? -Infinity); };
export function empregadoresPrivados(trilha: string, porConta = false): string[] {
  const todos = (EMPREGADORES[trilha] ?? ['uma empresa']).filter(existeNaEpoca);
  if (porConta) { const proprios = todos.filter(x => DE_QUEM_E_POR_CONTA.test(x)); return proprios.length ? proprios : ['por conta própria']; }
  const livres = todos.filter(x => !SO_POR_CONCURSO.has(x) && !DE_QUEM_E_POR_CONTA.test(x));
  return livres.length ? livres : ['uma empresa'];
}

/* ---------------------------------------------------------- Elegibilidade */

/** `proposta`: um concorrente chamou para a mesma função (ou a de cima) — troca de emprego, não candidatura ao próprio cargo. */
export type ViaDeEntrada = 'curriculo' | 'oportunidade' | 'negocio' | 'promocao' | 'eleicao' | 'proposta';

const MOTIVO_ENTRADA: Record<string, string> = {
  atleta: 'Ninguém vira atleta profissional mandando currículo: é preciso passar por uma peneira e ser chamado.',
  cena: 'Papel se conquista em teste, depois de anos de grupo e de palco.',
  musica: 'Viver de música depende de um convite, de um contrato, de público.',
  danca: 'Companhia de dança seleciona por audição, entre quem já dança há anos.',
  exercito_praca: 'Esse posto vem pelo serviço militar ou pela carreira, não por currículo.',
  exercito_sargento: 'Esse posto vem pela carreira militar, depois da escola de formação.',
  exercito_oficial: 'Esse posto vem pela carreira militar, depois da academia.',
  pm: 'Esse posto vem pela carreira, depois do concurso e do curso de formação.',
  policia: 'Esse posto vem pela carreira, depois da seleção e da academia de polícia.',
  bombeiro: 'Esse posto vem pela carreira, depois do concurso e do curso de formação.',
  academia: 'Bolsa de pesquisa vem pela seleção de um programa, depois do doutorado.',
  campo: 'Para produzir é preciso terra — da família, arrendada ou comprada.',
  conteudo: 'Vive disso quem já tem público.',
  literatura: 'Livro publicado vem de editora ou de edital, depois de muito texto na gaveta.',
  treino: 'Vaga em comissão técnica vem por convite de quem conhece o seu trabalho.'
};

function temFormacaoPara(v: Vida, oc: Ocupacao): boolean {
  if (!oc.area) return true;
  const nivel = formacaoMediaBasta(v, oc.id, oc.area) ? ORDEM_NIVEL.tecnico : oc.nivelCurso ? ORDEM_NIVEL[oc.nivelCurso] : 0;
  return v.educacao.concluidos.some(c =>
    (oc.area!.includes('qualquer') || oc.area!.includes(c.area as never)) && ORDEM_NIVEL[c.nivel] >= nivel);
}

function cursandoNaArea(v: Vida, oc: Ocupacao): boolean {
  const m = v.educacao.matricula;
  const c = m ? cursoOuNulo(m.cursoId) : undefined;
  const integrado = v.educacao.basica?.integrado ? cursoOuNulo(v.educacao.basica.integrado) : undefined;
  return !!oc.area && [c, integrado].some(x => x && (oc.area!.includes('qualquer') || oc.area!.includes(x.area as never)));
}

export function elegibilidade(v: Vida, oc: Ocupacao, via: ViaDeEntrada = 'curriculo', bonus = 0): Veredito {
  const i = idade(v);
  const t = v.trabalho;
  const ano = anoDe(v.t);

  // VIDA 56: o cargo é de outro país, ou de outra família jurídica.
  if (!existeNoPais(oc, paisDaVida(v))) return bloqueio('impossivel', 'Este cargo não existe no país onde você mora.');
  if (oc.surge && ano < oc.surge) return bloqueio('impossivel', 'Ainda não existe.');
  // VIDA 57 · fase 11: a sequela que fecha a vaga (a coluna e o serviço pesado, a articulação e a farda, a voz e o palco).
  const sequela57 = via !== 'promocao' ? CORPO57.naVaga?.(v, oc) : undefined;
  if (sequela57) return bloqueio('requisito', sequela57);
  // ERAS HISTÓRICAS: a profissão que só surgiu depois (motorista de aplicativo antes de 2014, cientista de dados antes de 2012...).
  const desde = ocupacaoAindaNaoExiste(v, oc.id);
  if (desde !== undefined) return bloqueio('impossivel', `Essa profissão ainda não existe (surge por volta de ${desde}).`);
  // ERAS v4: a porta que a época fechava (a lei, a instituição) — com o motivo e a saída que existia. Contemporânea: nada.
  const epoca = epocaNaVaga(v, oc).bloqueio;
  if (epoca) return bloqueio(epoca.barreira.natureza === 'lei' ? 'ilegal' : 'requisito', `${epoca.barreira.texto}${epoca.barreira.alternativa ? ` ${epoca.barreira.alternativa}` : ''}`);
  // A idade de trabalhar é a do lugar (`mundo/regras`): no Brasil, 16 — e o jovem aprendiz a partir dos 14.
  const lei = regrasDaVida(v).trabalho;
  const antes = lei.aprendiz?.idade ?? lei.minima;
  if (i < antes) return bloqueio('ilegal', v.era && !lei.aprendiz ? `Você ainda não tem idade: aqui, contratam a partir dos ${antes} anos.` : `Aqui, trabalho é proibido antes dos ${antes} anos.`);
  if (oc.contrato === 'aprendiz' && !lei.aprendiz) return bloqueio('impossivel', 'Aqui não há programa de aprendiz para quem ainda estuda.');
  if (i < lei.minima && oc.contrato !== 'aprendiz') return bloqueio('ilegal', `Entre ${antes} e ${lei.minima - 1} anos, só como ${lei.aprendiz?.nome ?? 'aprendiz'}.`);
  if (i < oc.idadeMin) return bloqueio(oc.idadeMin <= 18 ? 'ilegal' : 'requisito', `Exige ${oc.idadeMin} anos.`);
  if (oc.idadeMax && i > oc.idadeMax) return bloqueio('requisito', `É para quem tem até ${oc.idadeMax} anos.`);
  if (via !== 'promocao' && oc.idadeMaxIngresso && i > oc.idadeMaxIngresso) return bloqueio('requisito', `A seleção tem limite de idade (até ${oc.idadeMaxIngresso} anos).`);
  if (t.atual?.ocupacaoId === oc.id && via !== 'proposta') return bloqueio('incompativel', 'Você já trabalha nisso.');
  if (t.candidaturas.some(c => c.ocupacaoId === oc.id)) return bloqueio('incompativel', 'Já está no processo seletivo desta vaga.');
  if (t.aposentadoria && oc.concurso && i >= 60) return bloqueio('incompativel', 'Depois de aposentado e dos 60, os editais que valem a pena já não cabem na vida.');
  if (t.aposentadoria && eMilitar(oc)) return bloqueio('incompativel', 'Carreira militar não recebe quem já se aposentou.');
  if (v.justica?.prisao && v.justica.prisao.regime === 'fechado') return bloqueio('impossivel', 'Cumprindo pena em regime fechado, o trabalho possível é o da unidade.');
  // VIDA 57 · fase 17: a reabilitação reabre a porta (antes, um antecedente fechava para sempre), e o motivo diz a data.
  if (oc.idoneidade && via !== 'promocao' && (FICHA57.ativa ? FICHA57.ativa(v) : antecedenteAdulto(v))) { const ano = FICHA57.reabre?.(v); return bloqueio('requisito', `A investigação social pede ficha limpa: os antecedentes fecham esta porta${ano ? ` até a reabilitação, que pode ser pedida a partir de ${ano}` : ''}.`); }
  // VIDA 56: o cargo é de outro país (ou de outra família jurídica); a nomeação do juiz anglo-saxão pede anos de prática.
  if (oc.praticaJuridica && via !== 'promocao' && atividadeJuridicaDe(v) < oc.praticaJuridica) return bloqueio('requisito', `A nomeação pede ${anosTxt(oc.praticaJuridica)} de prática jurídica depois de formado; ${voceTem71(atividadeJuridicaDe(v))}.`);
  // VIDA 54: a Defensoria só existe no estado depois de criada; o juiz e o promotor pedem três anos de atividade jurídica (EC 45/2004).
  if (oc.trilha === 'defensoria' && !oc.foraDe && via !== 'promocao' && anoDe(v.t) < defensoriaDesde(municipio(v.moradia.municipioId).uf)) return bloqueio('impossivel', `Aqui a Defensoria Pública ainda não existe: o estado só a criou em ${defensoriaDesde(municipio(v.moradia.municipioId).uf)}.`);
  if (oc.atividadeJuridica && via !== 'promocao' && anoDe(v.t) >= 2005 && atividadeJuridicaDe(v) < oc.atividadeJuridica) return bloqueio('requisito', `Desde a EC 45/2004, o concurso pede ${anosTxt(oc.atividadeJuridica)} de atividade jurídica depois de formado (advocacia, cargo em tribunal, delegacia); ${voceTem71(atividadeJuridicaDe(v))}.`);
  if (oc.lugar === 'agua' && !pertoDaAgua(v.moradia.municipioId)) return bloqueio('requisito', `Não há mar nem rio de pesca por perto de ${municipio(v.moradia.municipioId).nome}.`);

  // VIDA 30 · §8: a proposta formal de quem contrata É a oportunidade concreta (antes, era lida como currículo e o "Aceitar" travava).
  if (oc.entrada === 'oportunidade' && via !== 'oportunidade' && via !== 'promocao' && via !== 'proposta') {
    return bloqueio('requisito', MOTIVO_ENTRADA[oc.trilha] ?? 'Não se entra por currículo: depende de uma oportunidade concreta.');
  }
  if (oc.entrada === 'negocio' && via !== 'negocio') return bloqueio('requisito', 'É preciso abrir o próprio negócio.');
  if (oc.entrada === 'eleicao' && via !== 'eleicao') return bloqueio('impossivel', 'Mandato não é vaga: é eleição.');

  if (oc.matriculado === 'basica' && !v.educacao.basica && !temEscolaridade(v, 'medio')) {
    return bloqueio('requisito', 'Aprendiz precisa estar na escola (ou ter concluído o médio).');
  }
  // Estágio de graduação é para quem está NA graduação (não trancada): formado, ou só na pós, não é estagiário.
  if (oc.matriculado === 'superior') {
    const m = v.educacao.matricula;
    const naGraduacao = !!m && !m.trancado && cursoOuNulo(m.cursoId)?.nivel === 'superior';
    if (!naGraduacao) return bloqueio('requisito', temEscolaridade(v, 'superior') && !m ? 'Estágio é para quem está na graduação — formado, a porta é a de quem já exerce.' : 'Estágio exige estar matriculado numa faculdade (e com o curso em andamento).');
  }
  if (oc.matriculado === 'qualquer' && !v.educacao.matricula && !(v.educacao.basica && i >= 16)) {
    return bloqueio('requisito', 'Estágio exige estar estudando.');
  }
  if (oc.escolaridade && !temEscolaridade(v, oc.escolaridade)) {
    return bloqueio('requisito', `Exige ${rotuloEscolaridade(v, oc.escolaridade)}.`);
  }
  if (oc.area) {
    const formado = temFormacaoPara(v, oc);
    const alternativa = oc.habilidade?.ouFormacao && habilidade(v, oc.habilidade.dominio) >= oc.habilidade.minimo;
    if (!formado && !alternativa && !(oc.matriculado && cursandoNaArea(v, oc))) {
      const areas = oc.area.map(a => ROTULO_AREA[a]).join(' ou ');
      const media = formacaoMediaBasta(v, oc.id, oc.area); // VIDA 71: a escola normal, o curso comercial
      const n = media ? 'tecnico' : oc.nivelCurso;
      const nivelTxt = n === 'livre' ? 'curso de qualificação' : n === 'tecnico' ? 'curso técnico ou superior' : n === 'superior' ? 'graduação' : n === 'residencia' ? 'residência' : n === 'doutorado' ? 'doutorado' : 'formação';
      const ou = oc.habilidade?.ouFormacao ? ' (ou saber fazer muito bem, com trabalho para mostrar)' : '';
      return bloqueio('requisito', `Exige ${nivelTxt} em ${areas}${ou}.${oc.fundamento && !media ? ' ' + oc.fundamento : ''}`);
    }
  }
  if (oc.habilidade && !oc.habilidade.ouFormacao && habilidade(v, oc.habilidade.dominio) < oc.habilidade.minimo) {
    return bloqueio('requisito', MOTIVO_HABILIDADE[oc.habilidade.dominio] ?? 'Ainda não sabe fazer isso bem o bastante.');
  }
  { const titulo = faltaTituloPara(v, oc); if (titulo) return bloqueio('requisito', titulo); }
  // VIDA 66: a vaga de voo pede a licença do aeroclube (não é registro de conselho), e o portão diz onde ela se tira.
  if ((oc.licenca === 'piloto' || oc.licenca === 'multimotor') && !t.licencas.includes(oc.licenca)) {
    return bloqueio('requisito', oc.licenca === 'multimotor' && t.licencas.includes('piloto') ? 'Falta a habilitação de multimotor: tira-se no aeroclube, em Compras.' : `Exige licença de piloto${oc.licenca === 'multimotor' ? ' e habilitação de multimotor' : ''}: tira-se no aeroclube, em Compras.`);
  }
  if (oc.licenca && oc.licenca !== 'cnh' && !t.licencas.includes(oc.licenca)) {
    return bloqueio('requisito', `Exige registro profissional (${nomeDoRegistro(v, oc.licenca)}).`);
  }
  if (oc.licenca === 'cnh' && !t.licencas.includes('cnh')) return bloqueio('requisito', 'Exige carteira de motorista.');
  // VIDA 58 · item 35: a vaga de motorista de ônibus pede a categoria D, e o portão diz isso.
  { const cat = categoriaDaVaga58(v, oc.id); if (cat && !cat.tem) return bloqueio('requisito', `Exige a ${cat.nome} da habilitação: tira-se em Compras › Caminhões e ônibus.`); }
  if (oc.veiculo) {
    const bens = v.financas.bens.filter(b => b.tipo === 'veiculo' && veiculoUtil(b) && !modeloVeiculo(b.modeloId).foraDaRua);
    const temCarro = bens.some(b => categoriaDoVeiculo(b) === 'carro');
    const temMoto = bens.some(b => categoriaDoVeiculo(b) === 'moto');
    const temBike = bens.some(b => categoriaDoVeiculo(b) === 'bicicleta');
    const ok = oc.veiculo === 'carro' ? temCarro : oc.veiculo === 'moto_ou_bike' ? temMoto || temBike : temCarro || temMoto;
    if (!ok) return bloqueio('requisito', oc.veiculo === 'carro' ? 'Exige carro próprio.' : 'Exige moto ou bicicleta.');
  }
  if (oc.forma && via !== 'promocao' && v.corpo.forma < oc.forma) return bloqueio('requisito', 'O teste físico pede um preparo que você ainda não tem.');
  if (oc.forma && via !== 'promocao' && (v.corpo.saude < 55 || v.corpo.condicoes.some(c => c.cronica && c.gravidade >= 2))) return bloqueio('requisito', 'A inspeção de saúde não aprovaria.');
  // VIDA 14: a cidade pequena não fecha a porta (antes: requisito duro, "seria preciso morar numa cidade maior"). Vagas
  // assim são raras aqui — a disputa é maior e a chance cai —, mas há a cidade vizinha, a estrada e o trabalho à distância.
  // VIDA 14: a vocação da cidade (o porto, a indústria, o turismo) faz a vaga comum e a disputa menor — nunca o contrário.
  const vocacao = vocacaoDaVaga14(v.moradia.municipioId, oc.id);
  const rara = !vocacao && nivelDeOferta(v.moradia.municipioId) < oc.oferta && via !== 'oportunidade';
  // Onde o serviço público não entra por concurso (o perfil do país), o cargo é uma vaga como as outras: candidatura e seleção.
  if (oc.concurso && via === 'curriculo' && porConcursoAqui(v, oc)) {
    if (!editalAberto(v, oc)) return bloqueio('incompativel', 'Não há edital aberto para este cargo agora. Os concursos abrem em anos diferentes.');
    const chance = chanceNoConcurso(v, oc);
    return { grau: chance < 0.2 ? 'improvavel' : 'permitido', chance };
  }

  // Experiência: requisito duro abaixo da metade; improvável entre metade e o total.
  // Para liderar, só conta a estrada na própria área: afins ajudam a entrar, não a chefiar.
  // A formação avançada NA ÁREA (especialização, mestrado, doutorado) conta como estrada — até o nível de especialista, não o de chefia.
  const tit = oc.nivel <= 4 ? titulacaoNaTrilha(v, oc) : { meses: 0 };
  const exp = (oc.nivel >= 4 ? (v.trabalho.experiencia[oc.trilha] ?? 0) : experienciaNaTrilha(v, oc.trilha)) + tit.meses;
  const contando = tit.meses && tit.nome ? ` (contando ${tit.nome.startsWith('Especialização') ? 'a' : 'o'} ${tit.nome.charAt(0).toLowerCase() + tit.nome.slice(1)} como estrada)` : '';
  let chance = Math.min(0.95, chanceBase(v, oc, bonus) * (rara ? 0.45 : 1) * (vocacao ? 1.2 : 1));
  if (oc.experiencia && via !== 'promocao') {
    if (exp < oc.experiencia / 2) return bloqueio('requisito', `Pedem ${anosTxt(oc.experiencia)} de experiência na área; ${voceTem71(exp)}${contando}.`);
    if (exp < oc.experiencia) {
      chance *= 0.35;
      return { grau: 'improvavel', chance, motivo: `Pedem ${anosTxt(oc.experiencia)} de experiência; ${voceTem71(exp)}${contando}.` };
    }
  }
  if (via === 'promocao' && oc.experiencia && exp < oc.experiencia) return bloqueio('requisito', `Pede ${anosTxt(oc.experiencia)} de estrada na área.`);
  // A vaga que procura uma área de aprofundamento reconhece quem a escolheu e viveu; para quem não, é aposta.
  if (oc.areaProfissional && oc.nivel >= 4 && via !== 'promocao' && !viveuAArea(v, oc.areaProfissional)) {
    chance *= 0.4;
    return { grau: 'improvavel', chance, motivo: `Procuram quem já trabalha com ${oc.areaProfissional}.` };
  }
  if (v.financas.negativado && oc.trilha === 'financas') chance *= 0.3;
  if (rara) return { grau: 'improvavel', chance, motivo: `Vagas assim são raras em ${municipio(v.moradia.municipioId).nome}: a disputa é maior (há quem vá e volte de uma cidade maior, ou trabalhe à distância).` };
  return { grau: chance < 0.25 ? 'improvavel' : 'permitido', chance };
}

/**
 * REWORK 9.6 · UX-08: os requisitos de uma vaga, UM POR LINHA, cada um com o que a vida tem diante dele — o anúncio
 * que a tela desenha. As mesmas contas de `elegibilidade` (que para no primeiro que falta); nada que a ocupação não
 * peça aparece aqui.
 */
export function requisitosDaVaga(v: Vida, oc: Ocupacao): { texto: string; ok: boolean }[] {
  const out: { texto: string; ok: boolean }[] = [];
  const i = idade(v);
  if (oc.idadeMin > 16) out.push({ texto: `A partir de ${oc.idadeMin} anos`, ok: i >= oc.idadeMin });
  if (oc.idadeMaxIngresso) out.push({ texto: `Até ${oc.idadeMaxIngresso} anos para entrar`, ok: i <= oc.idadeMaxIngresso });
  if (oc.matriculado === 'basica') out.push({ texto: 'Estar na escola (ou com o médio concluído)', ok: !!v.educacao.basica || temEscolaridade(v, 'medio') });
  if (oc.matriculado === 'superior') { const m = v.educacao.matricula; out.push({ texto: 'Estar cursando uma graduação', ok: !!m && !m.trancado && cursoOuNulo(m.cursoId)?.nivel === 'superior' }); }
  if (oc.matriculado === 'qualquer') out.push({ texto: 'Estar estudando', ok: !!v.educacao.matricula || (!!v.educacao.basica && i >= 16) });
  if (oc.escolaridade) out.push({ texto: cap(rotuloEscolaridade(v, oc.escolaridade)), ok: temEscolaridade(v, oc.escolaridade) });
  if (oc.area) {
    const n = formacaoMediaBasta(v, oc.id, oc.area) ? 'tecnico' : oc.nivelCurso;
    const nivelTxt = n === 'livre' ? 'Curso de qualificação' : n === 'tecnico' ? 'Técnico ou superior' : n === 'superior' ? 'Graduação' : n === 'residencia' ? 'Residência' : n === 'doutorado' ? 'Doutorado' : 'Formação';
    const alternativa = !!oc.habilidade?.ouFormacao && habilidade(v, oc.habilidade.dominio) >= oc.habilidade.minimo;
    out.push({ texto: `${nivelTxt} em ${oc.area.map(a => ROTULO_AREA[a]).join(' ou ')}${oc.habilidade?.ouFormacao ? ' (ou portfólio que mostre o ofício)' : ''}`, ok: temFormacaoPara(v, oc) || alternativa || (!!oc.matriculado && cursandoNaArea(v, oc)) });
  }
  if (oc.habilidade && !oc.habilidade.ouFormacao) out.push({ texto: `Saber ${modeloFrente(oc.habilidade.dominio)?.nome ?? oc.habilidade.dominio} o bastante para viver disso`, ok: habilidade(v, oc.habilidade.dominio) >= oc.habilidade.minimo });
  { const titulo = faltaTituloPara(v, oc); if (titulo) out.push({ texto: titulo.replace(/\.$/, ''), ok: false }); }
  if (oc.licenca && oc.licenca !== 'cnh') out.push({ texto: `Registro profissional (${nomeDoRegistro(v, oc.licenca)})`, ok: v.trabalho.licencas.includes(oc.licenca) });
  if (oc.licenca === 'cnh') out.push({ texto: 'Carteira de motorista', ok: v.trabalho.licencas.includes('cnh') });
  { const cat = categoriaDaVaga58(v, oc.id); if (cat) out.push({ texto: `Habilitação: ${cat.nome}`, ok: cat.tem }); }
  if (oc.veiculo) {
    const bens = v.financas.bens.filter(b => b.tipo === 'veiculo' && veiculoUtil(b));
    const tem = (c: string) => bens.some(b => categoriaDoVeiculo(b) === c);
    out.push({ texto: oc.veiculo === 'carro' ? 'Carro próprio' : oc.veiculo === 'moto_ou_bike' ? 'Moto ou bicicleta própria' : 'Carro ou moto própria', ok: oc.veiculo === 'carro' ? tem('carro') : oc.veiculo === 'moto_ou_bike' ? tem('moto') || tem('bicicleta') : tem('carro') || tem('moto') });
  }
  if (oc.experiencia) {
    const tit = oc.nivel <= 4 ? titulacaoNaTrilha(v, oc) : { meses: 0 };
    const exp = (oc.nivel >= 4 ? (v.trabalho.experiencia[oc.trilha] ?? 0) : experienciaNaTrilha(v, oc.trilha)) + tit.meses;
    out.push({ texto: `${cap(anosTxt(oc.experiencia))} de experiência na área (${voceTem71(exp)})`, ok: exp >= oc.experiencia });
  }
  if (oc.forma) out.push({ texto: 'Teste físico e inspeção de saúde', ok: v.corpo.forma >= oc.forma && v.corpo.saude >= 55 && !v.corpo.condicoes.some(c => c.cronica && c.gravidade >= 2) });
  if (oc.idoneidade) out.push({ texto: 'Ficha limpa (investigação social)', ok: !(FICHA57.ativa ? FICHA57.ativa(v) : antecedenteAdulto(v)) });
  return out;
}


const MOTIVO_HABILIDADE: Partial<Record<Dominio, string>> = {
  musica: 'Ainda não toca bem o bastante para alguém pagar por isso.',
  desenho: 'Ainda não desenha o bastante para viver disso.',
  fotografia: 'Ainda não fotografa o bastante para cobrar.',
  escrita: 'Ainda não escreve o bastante para viver disso.',
  teatro: 'Ainda não atua o bastante para um teste.',
  danca: 'Ainda não dança o bastante para dar aula ou para uma audição.',
  idiomas: 'O inglês ainda não é de professor.',
  futebol: 'Precisa conhecer a bola de verdade para treinar crianças.',
  vendas: 'Ainda não tem traquejo de vendas para viver de comissão.',
  manual: 'Ainda não tem mão para cobrar por isso.',
  campo: 'Precisa conhecer o trabalho da terra.'
};

const TRILHAS_ACADEMICAS = new Set(['academia', 'pesquisa', 'docencia_superior']);

/**
 * A formação avançada que conta como estrada nesta vaga: uma especialização
 * vale um ano; mestrado, dois; doutorado, três — se for NA ÁREA da vaga
 * (na universidade e na docência superior, qualquer pós stricto sensu conta).
 * É o que faz a vida acumulada mudar as portas: um doutorado em Nutrição
 * pesa numa vaga de nutricionista especialista; não pesa numa de caixa.
 */
export function titulacaoNaTrilha(v: Vida, oc: Ocupacao): { meses: number; nome?: string } {
  const areas = (oc.area ?? []).filter(a => a !== 'qualquer') as string[];
  const acad = TRILHAS_ACADEMICAS.has(oc.trilha);
  let melhor = { meses: 0 as number, nome: undefined as string | undefined };
  for (const c of v.educacao.concluidos) {
    const meses = c.nivel === 'doutorado' ? 36 : c.nivel === 'mestrado' ? 24 : c.nivel === 'residencia' ? 24 : c.nivel === 'pos' ? 12 : 0;
    if (!meses) continue;
    const vale = acad ? c.nivel !== 'pos' && c.nivel !== 'residencia' : areas.includes(c.area);
    if (vale && meses > melhor.meses) melhor = { meses, nome: c.nome };
  }
  return melhor;
}

/** VIDA 71: "você tem nenhuma" de atividade jurídica ou de experiência não se diz. */
export const voceTem71 = (meses: number): string => (meses > 0 ? `você tem ${anosTxt(meses)}` : 'você ainda não tem nada');
export function anosTxt(meses: number): string {
  const a = Math.floor(meses / 12);
  if (a === 0) return meses === 0 ? 'nenhuma' : 'menos de um ano';
  return a === 1 ? '1 ano' : `${a} anos`;
}

const SETORES_DE_RACIOCINIO = new Set(['tecnologia', 'saude', 'juridico', 'engenharia', 'financas', 'educacao', 'administrativo', 'comunicacao']);
const SETORES_DE_PRESENCA = new Set(['comercio', 'beleza', 'comunicacao', 'criativo']);
const SETORES_DE_CORPO = new Set(['construcao', 'agro', 'logistica', 'seguranca', 'esporte', 'manutencao']);

function chanceBase(v: Vida, oc: Ocupacao, bonus: number): number {
  const i = idade(v);
  let c = 0.52;
  // REWORK 9.6 · ATR-01: cada atributo pesa só onde a vaga pede (antes, inteligência e aparência pesavam em todas):
  // raciocínio nos setores de raciocínio, presença no atendimento e no palco, corpo no trabalho de corpo.
  c += (v.mente.cognicao - 50) * (SETORES_DE_RACIOCINIO.has(oc.setor) ? 1 / 300 : 1 / 900);
  if (SETORES_DE_PRESENCA.has(oc.setor)) c += (v.corpo.aparencia - 50) / 500;
  if (SETORES_DE_CORPO.has(oc.setor)) c += (v.corpo.forma - 50) / 500;
  c += v.personalidade.tracos.sociabilidade / 600;
  c -= oc.nivel * 0.035;
  // Mais estrada do que pedem e um ofício bem aprendido contam.
  const exp = experienciaNaTrilha(v, oc.trilha) + titulacaoNaTrilha(v, oc).meses;
  if (exp > (oc.experiencia ?? 0)) c += Math.min(0.12, (exp - (oc.experiencia ?? 0)) / 300);
  if (oc.habilidade) c += Math.max(-0.1, Math.min(0.12, (habilidade(v, oc.habilidade.dominio) - oc.habilidade.minimo) / 150));
  if (!oc.area && v.educacao.concluidos.some(x => x.nivel !== 'livre' && x.tFim > v.t - 60)) c += 0.04;
  // Muito mais formação do que a vaga pede (e de outra área): quem contrata teme que a pessoa saia logo.
  if (oc.nivel <= 2 && !oc.area && !oc.habilidade && !porContaPropria(oc) && v.educacao.concluidos.some(x => ['superior', 'pos', 'mestrado', 'doutorado', 'residencia'].includes(x.nivel))) c -= 0.04;
  const setor = forcaDoSetor(v.moradia.municipioId, oc.setor, anoDe(v.t));
  c *= 0.7 + setor * 0.3;
  c *= sobraNaEpoca(oc.declinio, anoDe(v.t)) * fatorDaEpoca(oc, anoDe(v.t)) * mundoNoSetor(v, oc.setor);
  if (v.trabalho.desempregadoDesde !== undefined && v.t - v.trabalho.desempregadoDesde > 24) c -= 0.1;
  c += ajusteContratacao(v) + (v.mundo14?.efeitos?.contratacao ?? 0);
  // O lugar: onde quase todo trabalho é informal, a vaga com contrato é rara (o Brasil, ~38%, é a referência); e quem
  // acabou de chegar de outro país, sem a língua e sem rede, é menos chamado (`mundo/vida`).
  if (oc.contrato === 'clt') c *= 1 + (0.38 - perfilDaVida(v).economia.informalidade) * 0.5;
  c -= penaDeChegada(v);
  if (i > 50 && oc.nivel < 4) c -= (i - 50) / 60; // etarismo real no mercado
  // VIDA 12.6: a reputação profissional (o que o mercado sabe de você) pesa em quem contrata.
  c *= 0.85 + (v.trabalho.reputacao ?? 50) / 333;
  // Antecedentes pesam em quem contrata com carteira (o autônomo não passa por isso).
  if (oc.contrato === 'clt' || oc.contrato === 'estagio' || oc.contrato === 'aprendiz') c -= penaDeAntecedentes(v);
  // O que se viveu na formação (o projeto técnico, a iniciação, a empresa júnior) pesa — a mesma conta que a tela diz (`formacao`).
  c += vivenciaQuePesa(v, oc).bonus;
  c += bonus;
  // ERAS v4: o costume e a prática da época (quem raramente era chamado) e o privilégio da origem (o sobrenome, os contatos).
  const epoca = epocaNaVaga(v, oc).fator;
  return epoca === 1 ? clamp(c, 0.05, 0.92) : clamp(clamp(c, 0.05, 0.92) * epoca, 0.02, 0.92);
}

/** Todas as ocupações com o veredito (para testes e para quem precisa da lista crua). */
export function vagasDisponiveis(v: Vida): { oc: Ocupacao; veredito: Veredito }[] {
  return OCUPACOES.map(oc => ({ oc, veredito: elegibilidade(v, oc) }));
}

/** A vaga é de uma organização com nome (empregado comum — não concurso, farda, clube, palco, conta própria). */
export const temOrganizacao = (oc: Ocupacao) => !['domestico', 'cuidado', 'limpeza'].includes(oc.trilha) && !oc.concurso && !eDasForcas(oc) && !oc.entrada && !oc.modalidade && ['clt', 'temporario', 'estagio', 'aprendiz'].includes(oc.contrato);

/** Autônomos e informais não passam por entrevista: começam a pegar trabalho. */
export const porContaPropria = (oc: Ocupacao) => (oc.contrato === 'autonomo' || oc.contrato === 'informal') && !oc.entrada;

/* ------------------------------------------------------------ Contratar */

/** Trocar de emprego é ir para OUTRO lugar (a proposta do concorrente nunca é o próprio empregador). */
const outroLugar = (lista: string[], anterior?: string) => { const x = lista.filter(e => e !== anterior); return x.length ? x : lista; };

/** VIDA 55: o salário do anúncio — o do lugar e da época, o mesmo do contrato (que varia até 10% para cada lado). Antes, a tela mostrava o número bruto da tabela. */
export const salarioAnunciado55 = (v: Vida, oc: Ocupacao): number => oc.promocao === 'clientela' ? rendaDeClientela(v, oc, clientelaInicial(v, oc)) : conformeOClube66(oc) ? Math.round(salarioDaVaga66(v, oc) * 0.6 / 10) * 10 : salarioDaVaga66(v, oc);
/** VIDA 66: na comissão técnica do futebol, quem paga é o clube que contratar: o anúncio diz só o piso. */
export const conformeOClube66 = (oc: Ocupacao): boolean => !!PARTE_DA_COMISSAO[oc.id] && (oc.modalidade ?? 'futebol') === 'futebol';
/**
 * VIDA 66 — O SALÁRIO DO ANÚNCIO É O DO CONTRATO: a mesma vaga, no mesmo ano, tem um valor só (até 10% acima ou abaixo da
 * referência, com a área da pessoa). Antes, o anúncio dava a referência e a contratação sorteava outro número.
 */
const salarioDaVaga66 = (v: Vida, oc: Ocupacao): number => {
  const variacao = 0.9 + rngDe(v.id, 'vaga66', oc.id, anoDe(v.t)).next() * 0.2;
  const base = Math.round(salarioLocal(oc, v.moradia.municipioId, variacao) * fatorRendaMedica(v, oc) * epocaNoSalario(v, oc).fator / 10) * 10;
  const area = areaParaTrilha(v, oc.trilha);
  return area ? Math.round(base * (areaProfissional(area)?.salario ?? 1) / 10) * 10 : base;
};
/** O que o ofício paga com a agenda cheia (por conta) ou a faixa do cargo (empregado). */
export const salarioCheio55 = (v: Vida, oc: Ocupacao): number => Math.round(salarioLocal(oc, v.moradia.municipioId) * fatorRendaMedica(v, oc) * epocaNoSalario(v, oc).fator / 10) * 10;

export function contratar(v: Vida, r: Rng, oc: Ocupacao, via = 'curriculo'): Emprego {
  const t = v.trabalho;
  const anterior = t.atual?.empregador;
  const primeiro = !temFato(v, 'primeiro_emprego');
  if (t.atual) encerrarEmprego(v, 'trocou de emprego');
  // Quem estava fora do mercado cuidando de alguém, voltou: a pausa acaba com o primeiro emprego.
  if (t.pausa) {
    const anos = Math.max(1, Math.round((v.t - t.pausa.tInicio) / 12));
    t.pausa = undefined;
    delete v.fatos['pausa_voltar'];
    marcarFato(v, 'voltou_ao_mercado');
    marcar(v, 'retorno', `Voltou ao trabalho pago depois de ${anos} ${anos === 1 ? 'ano' : 'anos'} cuidando.`, 3, { ocupacaoId: oc.id });
  }
  const clientela = oc.promocao === 'clientela' ? clientelaInicial(v, oc) : undefined;
  const daVaga = salarioDaVaga66(v, oc);
  if (eDasForcas(oc)) aoEntrarNasForcas(v, r, oc);
  const e: Emprego = {
    ocupacaoId: oc.id,
    empregador: eDasForcas(oc) && v.caminhos.militar ? NOME_FORCA[v.caminhos.militar.forca] : oc.concurso || oc.trilha === 'espaco' || oc.trilha === 'inteligencia' ? orgaoDoConcurso(oc) : r.pick(oc.id === 'produtor_musical' ? ['um estúdio alugado por hora'] : outroLugar(oc.modalidade && oc.trilha === 'treino' && oc.nivel >= 4 ? ['um clube', 'uma equipe profissional'] : empregadoresPrivados(oc.trilha, oc.contrato === 'autonomo' || oc.contrato === 'informal'), anterior)),
    contrato: oc.contrato,
    // ERAS v4: a diferença de salário que a lei da época permitia (a "taxa feminina", antes das leis de salário igual).
    salario: clientela !== undefined ? rendaDeClientela(v, oc, clientela) : (r.next(), daVaga), // o sorteio antigo é gasto, para o resto do acaso não mudar
    tInicio: v.t,
    tPosto: v.t,
    desempenho: 60,
    municipioId: v.moradia.municipioId,
    carga: oc.carga,
    via,
    clientela,
    formacaoAte: oc.formacaoInicial ? v.t + oc.formacaoInicial.meses : undefined,
    posAposentadoria: t.aposentadoria ? true : undefined
  };
  // REWORK 4: quem contrata tem nome — uma organização do lugar e do setor (`organizacoes`), a mesma que oferecia a
  // vaga. O sorteio genérico acima continua acontecendo (o acaso da vida é o mesmo); o nome é que passa a ser de alguém.
  if (temOrganizacao(oc)) {
    const org = vagaDaOrganizacao(v.moradia.municipioId, oc.setor, oc.id, anoDe(v.t));
    if (org) {
      const antes = t.historico.filter(h => h.orgId === org.id).pop();
      guardarOrganizacao(v, org);
      e.orgId = org.id;
      e.empregador = comArtigo(org.nome);
      if (antes) escrever(v, { texto: `Voltou a trabalhar ${naOrganizacao(org.nome)}, ${emAnos(Math.max(1, Math.round((v.t - antes.tFim) / 12)))} depois de sair.`, relevancia: 'biografia', tema: 'trabalho' });
    }
  }
  // REWORK 11 · ESP-11.7: a comissão técnica de clube é de um clube concreto (nome, cidade, divisão) — não "um clube".
  if (oc.trilha === 'treino' && oc.setor === 'esporte' && oc.contrato === 'clt' && (oc.modalidade || oc.nivel >= 3)) {
    const c = clubeDaComissao(v, oc.modalidade);
    if (c.nome !== 'um clube') { e.clube = c.nome; e.empregador = /^equipe/.test(c.nome) ? `a ${c.nome}` : `${artigoDoClube(c.nome)} ${c.nome}`; e.municipioId = c.cidade; e.orgId = undefined; }
    // VIDA 53: no futebol, a comissão recebe uma parte do que o clube paga ao técnico principal (a divisão, o porte, o
    // país) — o auxiliar de elite ganha perto de 27% do técnico; na quarta divisão, o piso do cargo segura.
    const parte = PARTE_DA_COMISSAO[oc.id];
    if (parte && (oc.modalidade ?? 'futebol') === 'futebol' && c.nivel) {
      const pais = paisDaCidade(c.cidade);
      const doTecnico = salarioDoTecnicoDeClube(c.nivel, clubePorNome(c.nome, pais)?.porte === 'grande', 50, pais) * parte;
      e.salario = Math.round(Math.max(e.salario * 0.6, doTecnico) / 10) * 10;
    }
  }
  t.atual = e;
  // A área escolhida é da PESSOA (`areasDoOficio`): vai para todo trabalho do mesmo ofício — outra trilha dele (dev → dados),
  // uma carreira retomada, um emprego depois de anos parado. O mercado paga pela área que se domina.
  const area = areaParaTrilha(v, oc.trilha);
  if (area) {
    e.especialidade = area;
  }
  // Médico: a área é a do título (a residência), não uma escolha do emprego; a faixa de renda vem junto.
  const areaMed = areaMedica(v, oc);
  if (areaMed) e.especialidade = areaMed;
  if (fatorRendaMedica(v, oc) !== 1) e.faixa = fatorRendaMedica(v, oc);
  t.desempregadoDesde = undefined;
  // A intenção declarada valia para o tempo sem trabalho que acabou aqui.
  t.intencao = undefined;
  if (primeiro) {
    marcarFato(v, 'primeiro_emprego');
    marcar(v, 'primeiro_emprego', `Primeiro trabalho: ${nomeOcupacao(v, oc)}, aos ${idade(v)}.`, 2, { trilha: oc.trilha, ocupacaoId: oc.id });
  } else {
    const ultima = t.historico[t.historico.length - 1];
    const antes = ultima ? ocupacaoOuNula(ultima.ocupacaoId) : undefined;
    const mesmaFamilia = antes && (antes.trilha === oc.trilha || (AFINS[antes.trilha] ?? []).includes(oc.trilha) || ROTULO_TRILHA[antes.trilha] === ROTULO_TRILHA[oc.trilha]);
    if (antes && !mesmaFamilia && antes.setor !== oc.setor && antes.contrato !== 'estagio' && antes.contrato !== 'aprendiz' && (t.experiencia[antes.trilha] ?? 0) >= 36) {
      marcar(v, 'mudanca_carreira', `Deixou ${ROTULO_TRILHA[antes.trilha] ?? antes.trilha} para ${ROTULO_TRILHA[oc.trilha] ?? oc.trilha}, aos ${idade(v)}.`, 3, { trilha: oc.trilha, ocupacaoId: oc.id });
      marcarFato(v, 'mudou_de_carreira');
      v.fatos['mudancas_de_carreira'] = (v.fatos['mudancas_de_carreira'] ?? 0) + 1;
    }
  }
  // REWORK 10.6 · CAR-15: o degrau novo de uma carreira que já corria em paralelo (ator → ator conhecido) é a mesma carreira.
  unificarCarreiraArtistica(v);
  if (oc.concurso && !oc.duracao) marcar(v, 'aprovacao', porConcursoAqui(v, oc) ? `${flex(ge(v), 'Aprovado', 'Aprovada', 'Aprovade')} no concurso: ${nomeOcupacao(v, oc)}.` : `${flex(ge(v), 'Selecionado', 'Selecionada', 'Selecionade')} para o serviço público: ${nomeOcupacao(v, oc)}.`, 3, { trilha: oc.trilha, ocupacaoId: oc.id });
  return e;
}

/** Trilhas artísticas (a obra, o público, a agenda por projeto). */
export const TRILHAS_ARTISTICAS = new Set(['cena', 'musica', 'danca', 'literatura', 'conteudo', 'ilustracao', 'imagem', 'orquestra']);
/** Quanto do trabalho uma trajetória paralela rende (ela recebe parte da semana, não a semana inteira). */
export const FATOR_PARALELA = 0.45;

/**
 * REWORK 10.6 · CAR-15 — UMA carreira artística, não duas. O playtest mostrou "Ator" como trabalho principal e "Ator
 * conhecido" como trajetória paralela, cada um com a sua renda — o mesmo ofício pago duas vezes, com o currículo partido
 * em dois. Nascia de portas que olhavam só o trabalho principal (o convite da arte, a vaga, a proposta) enquanto o outro
 * degrau da mesma carreira estava na paralela. Aqui as duas fichas viram uma: fica o degrau mais alto (o reconhecimento é
 * da carreira), a contagem começa no início mais antigo, e a outra ficha vai para o histórico — nada do que se fez some.
 */
export function unificarCarreiraArtistica(v: Vida): boolean {
  const t = v.trabalho;
  const a = t.atual, p = t.paralela;
  if (!a || !p) return false;
  const oa = ocupacaoOuNula(a.ocupacaoId), op = ocupacaoOuNula(p.ocupacaoId);
  if (!oa || !op || oa.trilha !== op.trilha || !TRILHAS_ARTISTICAS.has(oa.trilha)) return false;
  const inicio = Math.min(a.tInicio, p.tInicio);
  const sobe = op.nivel > oa.nivel;
  const fica = sobe ? { ...p, carga: op.carga, salario: Math.round(p.salario / FATOR_PARALELA / 10) * 10 } : { ...a };
  const sai = sobe ? a : p;
  t.historico.push({ ...sai, tFim: v.t, motivo: 'a mesma carreira, unificada' });
  t.atual = { ...fica, tInicio: inicio };
  t.paralela = undefined;
  const nome = nomeOcupacao(v, sobe ? op : oa);
  escrever(v, { texto: `A carreira artística virou uma só: ${nome}, desde ${anoDe(inicio)} — o que corria em paralelo era o mesmo ofício.`, relevancia: 'cotidiano', tema: 'trabalho' });
  return true;
}

/** Este cargo entra por concurso no país onde a pessoa mora? (No Brasil, sim; onde o perfil diz que não, é seleção.) */
export const porConcursoAqui = (v: Vida, oc: Ocupacao) => perfilDaVida(v).trabalho.concurso || !existeNoPais(oc, paisDaVida(v));

function orgaoDoConcurso(oc: Ocupacao): string {
  if (oc.id === 'professor_univ') { const ano = anoBrasileiroAgora(); if (ano !== undefined) return universidadeNoAno(ano); }
  return ({
    tecnico_publico: 'a prefeitura', analista_judiciario: 'o Tribunal Regional', auditor_fiscal: 'a Receita', professor_concursado: 'a rede pública de ensino',
    escriturario_banco: 'um banco público', professor_univ: 'a universidade federal', agente_saude: 'a Unidade Básica de Saúde', guarda_municipal: 'a prefeitura',
    policial_civil: 'a Polícia Civil', delegado: 'a Polícia Civil', aluno_pm: 'a Polícia Militar', aluno_policia: 'a polícia', aluno_bombeiro: 'o Corpo de Bombeiros',
    aluno_sargento: 'o Exército', cadete: 'o Exército', musico_orquestra: 'a orquestra sinfônica', professor_substituto: 'a rede pública de ensino',
    pesquisador_instituto: 'um instituto público de pesquisa', policial_penal: 'a Polícia Penal', perito_criminal: 'a Polícia Científica', policial_rodoviario: 'a Polícia Rodoviária Federal',
    juiz_formacao: 'o Tribunal de Justiça', juiz_substituto: 'o Tribunal de Justiça', promotor_formacao: 'o Ministério Público', promotor_substituto: 'o Ministério Público', defensor_formacao: 'a Defensoria Pública', defensor: 'a Defensoria Pública',
    assistente_social_publico: 'a prefeitura', oficial_inteligencia: 'o serviço de inteligência', agente_campo: 'o serviço de inteligência', chefe_estacao: 'o serviço de inteligência', astronauta: 'a agência espacial',
    aluno_oficial_pm: 'a Polícia Militar', aluno_oficial_tecnico: 'o Exército'
  } as Record<string, string>)[oc.id] ?? 'o serviço público';
}

/** `tFim`: quando acabou de fato, se não foi hoje (a baixa que saiu no meio do ano). */
export function encerrarEmprego(v: Vida, motivo: string, tFim = v.t): void {
  const t = v.trabalho;
  if (!t.atual) return;
  const n = v.caminhos.negocio;
  // O dia de dono acabou (esgotamento, um mandato, a aposentadoria) sem o negócio fechar: ele segue, nas horas vagas — e fica dito.
  if (n && n.estado !== 'fechado' && (n.dedicacao ?? 'integral') === 'integral' && !n.passivo && t.atual.ocupacaoId === n.ocupacaoId && motivo !== 'falta de clientela') {
    n.dedicacao = 'paralela';
    escrever(v, { texto: `${n.nome} seguiu ${/^(Lanchonete|Loja|Marcenaria|Clínica|Auto)/.test(n.nome) || / (Tecnologia|Contabilidade|Construções)$/.test(n.nome) ? 'aberta' : 'aberto'}, agora nas horas vagas.`, relevancia: 'cotidiano', tema: 'trabalho' });
  }
  const guardado = v.caminhos.militar?.empregoGuardado;
  const fardaAcabou = guardado && eDasForcas(ocupacao(t.atual.ocupacaoId)) && motivo !== 'baixa do serviço militar';
  t.historico.push({ ...t.atual, tFim, motivo });
  t.atual = undefined;
  // A farda acabou fora da baixa (prisão, desincorporação): o emprego que esperava deixa de esperar — e a vida diz.
  if (fardaAcabou) {
    delete v.caminhos.militar!.empregoGuardado;
    escrever(v, { texto: 'O emprego que estava guardado durante o serviço deixou de esperar.', relevancia: 'cotidiano', tema: 'trabalho' });
  }
  t.horasExtras = false;
  // Sem emprego, a jornada reduzida para cuidar vira cuidado em tempo integral.
  if (t.pausa?.intensidade === 'parcial') { t.pausa.intensidade = 'total'; t.desempregadoDesde = undefined; return; }
  // Dono de um negócio que segue aberto não está desempregado: tem o que fazer (e o que render).
  t.desempregadoDesde = t.pausa || temNegocioAberto(v) ? undefined : tFim;
}

/** Há um negócio aberto (qualquer dedicação)? — sem importar `negocio`, que depende deste módulo. */
export const temNegocioAberto = (v: Vida) => !!v.caminhos.negocio && v.caminhos.negocio.estado !== 'fechado';

/** Sem trabalho e sem negócio: é quem está, de fato, procurando. */
export const semOcupacao = (v: Vida) => !v.trabalho.atual && !temNegocioAberto(v);

export function textoDeContratacao(v: Vida, oc: Ocupacao, e: Emprego): string {
  const nome = nomeOcupacao(v, oc);
  const primeira = v.trabalho.historico.length === 0;
  if (oc.formacaoInicial) return `${flex(ge(v), 'Aprovado', 'Aprovada')} no concurso: começou o curso de formação ${em(e.empregador)}.`;
  if (oc.concurso && oc.duracao) return `${flex(ge(v), 'Aprovado', 'Aprovada')} no processo seletivo: ${nome}, com contrato de ${Math.round(oc.duracao / 12)} anos.`;
  if (oc.concurso) return porConcursoAqui(v, oc) ? `${flex(ge(v), 'Aprovado', 'Aprovada')} no concurso: ${nome} ${em(e.empregador)}, com estabilidade.` : `${flex(ge(v), 'Selecionado', 'Selecionada')} para ${nome} ${em(e.empregador)}.`;
  if (e.contrato === 'autonomo' || e.contrato === 'informal') return `${primeira ? 'Começou a ganhar a vida' : 'Passou a trabalhar'} como ${nome}${e.via === 'indicacao' ? ', por indicação' : ''}.`;
  return `${primeira ? 'Primeiro emprego' : 'Novo emprego'}: ${nome} ${em(e.empregador)}${e.via === 'indicacao' ? ', por indicação' : ''}.`;
}

/* ----------------------------------------------------------- Clientela */

function clientelaInicial(v: Vida, oc: Ocupacao): number {
  const exp = experienciaNaTrilha(v, oc.trilha);
  const hab = oc.habilidade ? habilidade(v, oc.habilidade.dominio) : 50;
  return Math.round(clamp(12 + exp / 8 + (hab - 50) / 3, 8, 55));
}

/**
 * Renda de quem trabalha por conta: da freguesia, não do cargo. Com o
 * emprego em mãos, entram o ritmo, o preço e o que foi investido no trabalho.
 */
/** VIDA 71: o que a obra (`v53/arte/obra53`) diz ao trabalho: a frase do próximo passo e o preço de quem já tem nome. */
export const GANCHO_DA_OBRA71: { horizonte?: (v: Vida) => string | undefined; preco?: (v: Vida, oc: string) => number } = {};

export function rendaDeClientela(v: Vida, oc: Ocupacao, clientela: number, e?: Emprego): number {
  // VIDA 71: o dono da agência com caixa próprio vive da retirada que escolheu (`v71/agencia71`).
  if (oc.id === 'detetive_agencia' && v.agencia71) return v.agencia71.ret;
  const ref = salarioLocal(oc, v.moradia.municipioId);
  return Math.round(ref * (0.4 + clientela / 100 * 1.05) * fatorDeFreguesia(e) * (GANCHO_DA_OBRA71.preco?.(v, oc.id) ?? 1) / 10) * 10;
}

/** REWORK 11 · ATR-01: o teto do que os trabalhos miúdos de quem atua rendem por mês (a tabela do lugar, com o ritmo). */
export function tetoDosTrabalhosMiudos(v: Vida, oc: Ocupacao): number {
  return Math.round(salarioLocal(oc, v.moradia.municipioId) / 10) * 10;
}

/* ---------------------------------------------------------- Trabalho → ofício */

const PRATICA_DO_TRABALHO: Record<string, Partial<Record<Dominio, number>>> = {
  comercio: { vendas: 0.5 }, vendas: { vendas: 0.8 }, informal: { vendas: 0.4 }, alimentacao: { cozinha: 0.8 }, confeitaria: { cozinha: 0.8 },
  beleza: { beleza: 0.8 }, manutencao: { manual: 0.7 }, mecanica: { manual: 0.9 }, eletrica: { manual: 0.8 }, construcao: { manual: 0.7 },
  industria: { manual: 0.5 }, tecnico_industrial: { manual: 0.5, exatas: 0.2 }, artesanato: { manual: 0.8 }, agro: { campo: 0.8 }, campo: { campo: 1 },
  ti: { programacao: 0.8 }, dados: { programacao: 0.5, exatas: 0.4 }, design: { desenho: 0.8 }, ilustracao: { desenho: 0.9 }, imagem: { fotografia: 0.9 },
  comunicacao: { escrita: 0.8 }, literatura: { escrita: 0.9 }, conteudo: { fotografia: 0.5, escrita: 0.3 }, musica: { musica: 0.9 }, orquestra: { musica: 1 },
  cena: { teatro: 1 }, danca: { danca: 1 }, idiomas: { idiomas: 0.5 }, direito: { linguagens: 0.3 }, contabil: { exatas: 0.3 }, financas: { exatas: 0.3 },
  treino: { futebol: 0.3 }, educacao: { lideranca: 0.2 },
  aviacao_cabine: { idiomas: 0.5 }, aviacao_voo: { idiomas: 0.3, exatas: 0.2 }, turismo: { idiomas: 0.6, humanas: 0.3 }, eventos: { lideranca: 0.4 }, bar: { vendas: 0.3 }, dublagem: { teatro: 0.9 }, servico_social: { humanas: 0.4 }, biologia: { ciencias: 0.6 }
};

/* ---------------------------------------------------------- Ano de trabalho */

export function processarTrabalho(v: Vida, r: Rng): void {
  const t = v.trabalho;
  const i = idade(v);
  const e = t.atual;

  if (!e) {
    // O ano inteiro sem trabalho pesa em quem PROCURA (não em quem escolheu não trabalhar): `intencao`.
    if (procurandoTrabalho(v) && !v.educacao.matricula) {
      const anos = Math.floor(mesesProcurando(v) / 12);
      if (anos === 1) abalar(v, 'um ano inteiro procurando trabalho', -6, 8);
    }
    aposentadoriaAutomatica(v);
    return;
  }

  repararComissaoAntiga(v, e);
  const oc = ocupacao(e.ocupacaoId);
  const tPosto = e.tPosto ?? e.tInicio;

  // Experiência, ofício e contribuição
  somarExperiencia(v, oc.trilha, e.carga === 'parcial' ? 8 : 12);
  const pratica = PRATICA_DO_TRABALHO[oc.trilha];
  if (pratica) for (const [d, w] of Object.entries(pratica) as [Dominio, number][]) praticar(v, r, d, w, 1);
  // A área de aprofundamento exercita a sua competência (sorteio derivado: não mexe no acaso do resto da vida).
  const daArea = areaProfissional(e.especialidade)?.pratica;
  if (daArea && OFICIOS[oc.trilha]) { const ra = rngDe(v.id, 'area', v.t); for (const [d, w] of Object.entries(daArea) as [Dominio, number][]) praticar(v, ra, d, w, 1); }
  if (oc.nivel >= 4 && oc.promocao !== 'clientela') praticar(v, r, 'lideranca', 0.4, 1);
  if (contribui(e.contrato)) t.contribuicao += 12;
  if (eMilitar(oc)) v.corpo.forma = clamp(v.corpo.forma + 4);
  // O técnico no comando: contrato, salário, pressão e demissão são do clube (`sistemas/tecnico`), não da escada genérica.
  if (e.ocupacaoId === 'tecnico_futebol' && v.caminhos.tecnico?.passagens.some(p => p.ate === undefined)) return;
  // VIDA 20: o piloto de F1 renova ou perde a vaga pelos resultados da temporada (`v20/automobilismo`).
  if (e.ocupacaoId === 'piloto_corrida' && v.automobilismo20?.fase === 'f1') return;

  // Desempenho: disciplina, estresse, saúde, esforço, os anos no ofício — e o ofício, quando o trabalho é um.
  const oficio = oc.habilidade ? (habilidade(v, oc.habilidade.dominio) - oc.habilidade.minimo) * 0.25 : 0;
  const estrada = Math.min(8, (v.trabalho.experiencia[oc.trilha] ?? 0) / 18);
  // O ritmo e o clima também contam: quem puxa entrega mais; quem briga com a chefia, menos.
  const alvo = 54 + estrada + (v.mente.cognicao - 50) * 0.2 + v.personalidade.tracos.disciplina * 0.25 + oficio
    + (t.horasExtras ? 10 : 0) - Math.max(0, v.mente.estresse - 65) * 0.4 - Math.max(0, 50 - v.corpo.saude) * 0.3
    + (ritmoDe(e) === 'puxado' ? 6 : ritmoDe(e) === 'leve' ? -3 : 0) + (climaDe(e) - 50) * 0.08
    // Bem-estar pesa pouco (ninguém fracassa em tudo por estar para baixo); uma condição séria sem tratamento, um pouco mais.
    + clamp((v.mente.felicidade - 50) * 0.06, -3, 2) - pesoDaSaudeNoTrabalho(v)
    // A semana maior do que a vida: cansaço erra (`sistemas/sobrecarga`).
    + pesoNoDesempenho(v)
    // O que a carreira construiu aqui (casos, turmas, projetos que deram certo) e a área que se domina.
    + Math.min(6, (e.feitos ?? 0) * 1.5) + (e.especialidade ? 2 : 0)
    // A vaga que procura uma área: quem a domina rende mais nela; quem entrou de aposta, menos no começo.
    + (oc.areaProfissional ? (viveuAArea(v, oc.areaProfissional) ? 3 : -4) : 0);
  e.desempenho = clamp(Math.round(e.desempenho * 0.5 + alvo * 0.5 + r.normal() * 8));

  // Estresse do cargo
  // (As horas extras do ano só saem da semana no FIM do ano, em `ano.viverAno`: antes, zeravam aqui e nunca
  // chegavam à cabeça nem à sobrecarga — a semana mostrava um peso que o motor não contava.)

  // Curso de formação (escola de sargentos, academia de polícia): termina e vira o posto.
  if (e.formacaoAte !== undefined) {
    if (v.t >= e.formacaoAte && oc.formacaoInicial) {
      const destino = ocupacao(oc.formacaoInicial.destino);
      registrarPosto(v, e);
      e.ocupacaoId = destino.id;
      e.formacaoAte = undefined;
      e.tPosto = v.t;
      e.salario = salarioLocal(destino, e.municipioId);
      escrever(v, { texto: `Concluiu o curso de formação: agora é ${nomeOcupacao(v, destino)}.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
      marcar(v, 'ingresso', `Formado no curso de formação: ${nomeOcupacao(v, destino)}.`, 3, { trilha: destino.trilha, ocupacaoId: destino.id });
      if (eDasForcas(destino)) aoFormarNasForcas(v, r, destino);
    }
    return;
  }

  // Forças Armadas: antiguidade, cursos, teste físico, transferências e reserva (`militar.ts`).
  if (eDasForcas(oc)) { ajustarSalario(v, r, e, oc); processarMilitar(v, r, e, oc); return; }

  // Mandato: subsídio fixo, prazo marcado, sem chefe nem promoção — quem avalia é o eleitor (`politica.ts`).
  if (e.contrato === 'eletivo') return;

  // Contrato com prazo (professor substituto, pós-doutorado): acaba — e aí é procurar o próximo.
  if (oc.duracao && v.t - e.tInicio >= oc.duracao) {
    const nome = nomeOcupacao(v, oc);
    encerrarEmprego(v, 'fim do contrato');
    escrever(v, { texto: oc.id === 'pesquisador' ? 'A bolsa de pós-doutorado acabou. O projeto terminou; o próximo edital, ninguém sabe quando sai.' : `O contrato de ${nome} chegou ao fim, como estava escrito desde o começo.`, relevancia: 'biografia', tema: 'trabalho' });
    marcar(v, 'fim_carreira', `Fim do contrato: ${nome}.`, 1, { trilha: oc.trilha, ocupacaoId: oc.id });
    return;
  }

  // Salário: anda dentro da faixa do cargo.
  ajustarSalario(v, r, e, oc);

  // Aprendiz: contrato de no máximo dois anos.
  if (e.contrato === 'aprendiz' && v.t - e.tInicio >= 24) {
    const efetiva = e.desempenho >= 60 && i >= 18 && ['permitido', 'improvavel'].includes(elegibilidade(v, ocupacao('aux_adm')).grau) && r.chance(0.45);
    encerrarEmprego(v, 'fim do contrato de aprendiz');
    if (efetiva) {
      // REWORK 11 · Fase B: a efetivação passa pela mesma conta de uma vaga (o curso integral, a base, a agenda): cabendo,
      // entra; não cabendo, a vida pergunta — nunca um contrato em cima da faculdade do dia inteiro.
      const res = contratarComAnalise(v, r, ocupacao('aux_adm'), 'efetivacao', { texto: `O contrato de aprendiz acabou e a empresa quer efetivar você como auxiliar administrativ${flex(ge(v), 'o', 'a')}.` });
      if (res.resultado === 'feito') escrever(v, { texto: `O contrato de aprendiz acabou e a empresa ${flex(ge(v), 'o', 'a')} efetivou como auxiliar administrativ${flex(ge(v), 'o', 'a')}.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
    } else {
      escrever(v, { texto: `O contrato de ${regrasDaVida(v).trabalho.aprendiz?.nome ?? 'aprendiz'} chegou ao fim.`, relevancia: 'biografia', tema: 'trabalho' });
    }
    return;
  }

  // Estágio acaba quando o curso acaba.
  if (e.contrato === 'estagio' && !v.educacao.matricula && !v.educacao.basica) {
    const proximo = OCUPACOES.find(x => x.trilha === oc.trilha && x.nivel >= 1 && x.nivel <= 3 && !x.concurso && !x.entrada && elegibilidade(v, x).grau === 'permitido');
    encerrarEmprego(v, 'fim do estágio');
    if (proximo && e.desempenho >= 55 && r.chance(0.5)) {
      const res = contratarComAnalise(v, r, proximo, 'estagio', { texto: `O estágio acabou em convite: ${nomeOcupacao(v, proximo)}.` });
      if (res.emprego) escrever(v, { texto: `O estágio acabou em contratação: ${nomeOcupacao(v, proximo)} ${comPreposicao('em', res.emprego.empregador)}.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
    } else {
      escrever(v, { texto: 'O estágio terminou junto com o curso, sem efetivação.', relevancia: 'biografia', tema: 'trabalho' });
    }
    return;
  }

  // Serviço público: progressão por tempo e por titulação (não por conversa).
  if (e.contrato === 'servidor') progressaoDoServidor(v, e, oc);

  // Autônomos: a freguesia cresce ou míngua. Quem trabalha por conta não é "promovido";
  // com a clientela madura, às vezes dá um passo (abrir o próprio escritório).
  if (e.clientela !== undefined) {
    if (processarClientela(v, r, e, oc)) return;
    if (!e.posAposentadoria) passoDeClientela(v, r, e, oc);
    marcoDeEstrada(v, oc);
    return;
  } else if (demissao(v, r, e, oc)) return;
  marcoDeEstrada(v, oc);

  // Aposentado que voltou a trabalhar não entra na escada.
  if (e.posAposentadoria) return;
  promover(v, r, e, oc, tPosto);
}

/** O quanto um cargo costuma pagar no máximo, nesta cidade (negociar acima disso não cola). */
export function tetoSalarial(e: Emprego): number {
  const oc = ocupacao(e.ocupacaoId);
  return salarioLocal(oc, e.municipioId) * (e.faixa ?? 1) * (oc.promocao === 'antiguidade' ? 1.5 : 1.45);
}

function ajustarSalario(v: Vida, r: Rng, e: Emprego, oc: Ocupacao): void {
  if (e.clientela !== undefined) return;
  // A faixa do cargo vale para a jornada cheia: turmas a mais ou jornada reduzida multiplicam depois.
  const jornada = fatorJornada(e);
  if (jornada !== 1) {
    e.salario = Math.round(e.salario / jornada);
    ajustarSalarioCheio(v, r, e, oc);
    e.salario = Math.round(e.salario * jornada / 10) * 10;
    return;
  }
  ajustarSalarioCheio(v, r, e, oc);
  // VIDA 76: quem já tem trabalho feito não volta ao piso da tabela por passar a dirigir: os comerciais e as séries entre um filme
  // e outro pagam pelo currículo (o ator de dez anos de estrada caía para R$ 1.900 por mês ao aceitar o convite).
  if (oc.id === 'diretor_cinema') e.salario = Math.max(e.salario, Math.round(salarioLocal(oc, e.municipioId) * (1 + pesoDoCurriculo(v) * 0.9) / 10) * 10);
  // VIDA 71: quem está fazendo o próprio filme pega poucos comerciais (o ano seguinte volta ao piso da tabela).
  if (oc.id === 'diretor_cinema' && v.dir71?.filme) e.salario = Math.round(Math.min(e.salario, salarioLocal(oc, e.municipioId)) * 0.65 / 10) * 10;
}

function ajustarSalarioCheio(v: Vida, r: Rng, e: Emprego, oc: Ocupacao): void {
  const ref = salarioLocal(oc, e.municipioId) * (e.faixa ?? 1);
  const teto = tetoSalarial(e);
  const piso = ref * 0.85;
  if (e.contrato === 'informal') {
    e.salario = Math.round(clamp(e.salario * (0.88 + r.next() * 0.24), ref * 0.6, ref * 1.3) / 10) * 10;
    return;
  }
  // Quem vende vive de comissão: fixo baixo, variável que acompanha a mão para vender e o ano do comércio.
  if (oc.trilha === 'comercio' && oc.nivel === 2 || oc.trilha === 'vendas') {
    const mao = (habilidade(v, 'vendas') - 50) / 250;
    e.salario = Math.round(clamp(ref * (0.95 + mao + reajusteReal(v) * 2 + (r.next() - 0.5) * 0.25), ref * 0.7, teto) / 10) * 10;
    return;
  }
  // Reajuste real: acima da inflação na expansão, abaixo na crise (o servidor, por lei, só repõe).
  const real = reajusteReal(v) + (v.mundo14?.efeitos?.reajuste ?? 0); // VIDA 14: o choque de fora (inflação) também pesa
  let fator = 1.01 + (e.contrato === 'servidor' || e.contrato === 'militar' ? Math.min(0, real) * 0.5 : real);
  if (oc.promocao === 'antiguidade') fator += 0.005;
  else if (e.desempenho >= 70 && r.chance(0.5)) fator += 0.025;
  e.salario = Math.round(clamp(e.salario * fator, piso, Math.max(teto, e.salario)) / 10) * 10;
  if (e.salario > teto) e.salario = Math.round(Math.max(teto, e.salario * 0.995) / 10) * 10;
}

/** VIDA 71: os meses do último ano com contrato de cena em curso. */
function mesesEmCena71(v: Vida): number {
  return (v.caminhos.audiovisual?.contratos ?? []).reduce((n, c) => n + (c.tInicio === undefined || c.status === 'proposta' ? 0 : Math.max(0, Math.min(v.t, c.tFim ?? v.t) - Math.max(v.t - 12, c.tInicio))), 0);
}

function processarClientela(v: Vida, r: Rng, e: Emprego, oc: Ocupacao): boolean {
  // VIDA 71: nos ofícios da terra e do mar, que pedem pouco para começar, saber o básico já segura os compradores.
  const daTerra = oc.setor === 'agro';
  const hab = oc.habilidade ? habilidade(v, oc.habilidade.dominio) + (daTerra ? Math.max(0, 55 - oc.habilidade.minimo) : 0) : 55;
  const exp = experienciaNaTrilha(v, oc.trilha) / 12;
  // VIDA 71: quem planta, pesca ou assessora fazenda vende para a região: a força do agro DENTRO da cidade acabava com o ofício em dois
  // anos (de cada cinco pescadores, um chegava ao sexto). E a crise tira freguês de quem tem: quem começa com dez não perde oito.
  const setor = daTerra ? Math.max(1, forcaDoSetor(e.municipioId, oc.setor, anoDe(v.t))) : forcaDoSetor(e.municipioId, oc.setor, anoDe(v.t));
  const porte = daTerra ? 1.5 : nivelDeOferta(e.municipioId);
  const fase = ajusteClientela(v), daFase = fase < 0 ? fase * Math.min(1, (e.clientela ?? 20) / 40) : fase;
  const delta = (hab - 50) / 12 + Math.min(4, exp / 3) + v.personalidade.tracos.sociabilidade / 40 + (setor - 1) * 8 + (porte - 1.5) * 1.5
    + daFase - Math.max(0, (e.clientela ?? 0) - 70) / 6 + r.normal() * 6 + 1 + deltaDeFreguesia(e, hab)
    + (v.mundo14?.efeitos?.clientela ?? 0) + (mundoNoSetor(v, oc.setor) - 1) * 20; // VIDA 14: a pandemia, o setor em alta
  // VIDA 71: o trabalho do criador de conteúdo segue o público dele: sem conta nenhuma, a agenda lotava com os anos; com um milhão, podia sumir.
  const doPublico = oc.id === 'criador_conteudo' ? clamp((Math.log10(Math.max(1, ...contasAtivas(v).map(publicoReal))) - 2.5) * 20, 5, 95) : undefined;
  e.clientela = Math.round(clamp(doPublico !== undefined ? (e.clientela ?? 20) * 0.6 + doPublico * 0.4 + delta * 0.3 : (e.clientela ?? 20) + delta, 0, 100));
  // Quem vive do palco não ganha pela tabela de freguesia: a renda sai da agenda do ano (`palco`).
  if (!trabalhoDePalco(v)) e.salario = rendaDeClientela(v, oc, e.clientela, e);
  // REWORK 11 · ATR-01: o "salário" de quem atua são os trabalhos miúdos (aula, leitura, dublagem, locução), com teto na
  // tabela; a renda de verdade é o cachê de cada produção (`audiovisual`).
  // VIDA 71: e quem passou meses em cartaz ou em set não deu aula nem fez locução nesses meses.
  if (oc.trilha === 'cena') e.salario = Math.round(Math.min(e.salario, tetoDosTrabalhosMiudos(v, oc)) * 0.75 * (1 - 0.6 * Math.min(1, mesesEmCena71(v) / 12)) / 10) * 10;
  if (e.clientela <= (daTerra ? 3 : 6) && v.t - e.tInicio >= 24 && !emAtividadeNaTela71(v, oc) && !trabalhoAndando71(v, e, oc) && !(oc.id === 'produtor_rural' && v.caminhos.rural)) {
    escrever(v, { texto: `O trabalho como ${nomeOcupacao(v, oc)} foi minguando até não pagar mais as contas.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
    marcar(v, 'demissao', `Parou de trabalhar como ${nomeOcupacao(v, oc)}: faltou freguesia.`, 2, { trilha: oc.trilha, ocupacaoId: oc.id });
    encerrarEmprego(v, 'falta de clientela');
    v.mente.estresse = clamp(v.mente.estresse + 8);
    return true;
  }
  if (e.clientela >= 70 && !temFato(v, `clientela_firme_${oc.id}`)) {
    marcarFato(v, `clientela_firme_${oc.id}`);
    // Quem vive de palco, de obra ou de projeto não tem "freguesia": tem convites (a frase é a do ofício).
    const deConvite = ['criativo', 'comunicacao'].includes(oc.setor) || ['cena', 'musica', 'danca', 'literatura', 'conteudo', 'orquestra'].includes(oc.trilha);
    escrever(v, { texto: deConvite ? `Os convites passaram a vir sozinhos: já não falta trabalho como ${nomeOcupacao(v, oc)}.` : `A freguesia firmou: já não falta trabalho como ${nomeOcupacao(v, oc)}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
  }
  return false;
}

/**
 * Guarda o posto de agora antes de uma promoção no MESMO vínculo (a troca de
 * `ocupacaoId` no lugar apagava o cargo anterior): a carreira de 35 anos numa
 * empresa tem os degraus que subiu. Chamar ANTES de mudar o cargo.
 */
export function registrarPosto(v: Vida, e: Emprego): void {
  const lista = (e.postos ??= []);
  const t = e.tPosto ?? e.tInicio;
  if (!lista.some(x => x.ocupacaoId === e.ocupacaoId && x.t === t)) lista.push({ ocupacaoId: e.ocupacaoId, t });
  if (lista.length > 12) lista.splice(0, lista.length - 12);
  void v;
}

/** Autônomo com clientela madura sobe um degrau que exista na trilha (advogado → sócio). */
function passoDeClientela(v: Vida, r: Rng, e: Emprego, oc: Ocupacao): void {
  if ((e.clientela ?? 0) < 75 || v.t - (e.tPosto ?? e.tInicio) < 60) return;
  const x = degrausAcima(oc).find(d => d.promocao !== 'clientela' || d.contrato === 'autonomo');
  if (!x || elegibilidade(v, x, 'promocao').grau !== 'permitido' || !r.chance(0.2)) return;
  const antes = nomeOcupacao(v, oc);
  registrarPosto(v, e);
  e.ocupacaoId = x.id;
  e.tPosto = v.t;
  e.clientela = Math.round((e.clientela ?? 50) * 0.8);
  e.salario = rendaDeClientela(v, x, e.clientela, e);
  const texto = `Com a clientela que construiu como ${antes}, passou a ${nomeOcupacao(v, x)}.`;
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
  marcar(v, 'promocao', texto, 3, { trilha: x.trilha, ocupacaoId: x.id });
  v.fatos['promocoes'] = (v.fatos['promocoes'] ?? 0) + 1;
}

/** Anos de estrada que viram marco: dez, vinte, trinta anos na mesma área. */
function marcoDeEstrada(v: Vida, oc: Ocupacao): void {
  const anos = (v.trabalho.experiencia[oc.trilha] ?? 0) / 12;
  const area = ROTULO_TRILHA[oc.trilha] ?? oc.trilha;
  for (const alvo of [10, 20, 30]) {
    if (anos >= alvo && anos < alvo + 1 && !temFato(v, `estrada_${oc.trilha}_${alvo}`)) {
      marcarFato(v, `estrada_${oc.trilha}_${alvo}`);
      const texto = alvo === 10 ? `Dez anos de ${area}. Já não é ${flex(ge(v), 'o novato', 'a novata', 'e novate')} de ninguém.`
        : alvo === 20 ? `Vinte anos de ${area}. Muita gente aprendeu o ofício com você.`
          : `Trinta anos de ${area}. Não há canto desse trabalho que você não conheça.`;
      escrever(v, { texto, relevancia: 'biografia', tema: 'trabalho' });
      marcar(v, 'lideranca', texto, alvo === 10 ? 1 : 2, { trilha: oc.trilha });
    }
  }
}

/** VIDA 14 (`v14/mundo`): o que os acontecimentos mundiais ativos fazem com um setor (1 = nada; lido de um campo da vida). */
function mundoNoSetor(v: Vida, setor: string): number { return v.mundo14?.efeitos?.setores?.[setor] ?? 1; }

/** VIDA 56: o emprego protegido pelo mandato sindical (lido do estado do sindicato; o módulo mora em `v56/sindicato`). */
export function protegidoPeloSindicato56(v: Vida, e: Emprego): boolean {
  const x = v.sind56;
  return !!x && e.contrato === 'clt' && x.chave === e.tInicio && x.estavelAte !== undefined && anoDe(v.t) <= x.estavelAte;
}

/** VIDA 71: o papel assinado, a obra dos últimos dois anos (quem atua) ou dos últimos cinco (quem dirige) seguram o ofício. */
function emAtividadeNaTela71(v: Vida, oc: Ocupacao): boolean {
  if (oc.id === 'diretor_cinema') return !!v.dir71?.filme || !!v.obra53?.projeto || !!v.obra53?.feitos.some(f => anoDe(v.t) - f.ano <= 5) || (v.trabalho.atual ? v.t - v.trabalho.atual.tInicio < 60 : false);
  if (oc.trilha !== 'cena') return false;
  return !!v.caminhos.audiovisual?.contratos.some(c => c.status === 'em_producao') || !!v.caminhos.curriculo?.some(c => c.tipo !== 'publicidade' && c.tipo !== 'edital' && v.t - c.t < 24);
}

/**
 * VIDA 71: o trabalho andando segura o ofício, como em `emAtividadeNaTela71`: o livro, a temporada ou a encomenda em curso (até
 * três anos parada), e, para quem não tem patrão, a obra dos últimos quatro anos. A bolsa com prazo acaba no prazo; o time e a
 * equipe de corrida têm contrato próprio.
 */
function trabalhoAndando71(v: Vida, e: Emprego, oc: Ocupacao): boolean {
  if (oc.duracao || oc.trilha === 'esports' || oc.trilha === 'automobilismo') return true;
  if (oc.id === 'empresario_atletas') return !!v.emp54?.carteira.some(a => !a.saiu);
  // Quem trabalha por conta e está no meio da história de um aluno ou de um freguês (já decidiu algo, e há pouco) não fica sem ofício.
  if (e.contrato === 'autonomo' && [v.turma71, v.forno71].some(h => h?.fios.some(f => f.k > 0 && v.t - f.tp <= 12))) return true;
  // Uma encomenda na mesa, ou uma entregue nos últimos três anos: quem tem cliente com nome não fica sem ofício.
  const at = v.atelie71;
  if (at?.oc === oc.id && (at.obra || at.feitos.some(f => v.t - f.t <= 36))) return true;
  if (e.contrato === 'autonomo' && v.t - (v.escritorio71?.trab?.td ?? -99) <= 12) return true;
  const x = v.obra53;
  if (!x || x.oc !== oc.id || oc.trilha === 'cena') return false;
  const a = anoDe(v.t);
  return !!x.projeto && a - x.projeto.inicio <= 3 || e.contrato === 'autonomo' && x.feitos.some(f => f.resultado !== 'fracasso' && a - f.ano <= 4);
}

function demissao(v: Vida, r: Rng, e: Emprego, oc: Ocupacao): boolean {
  // Atleta não sai em "corte de pessoal": o contrato tem prazo e acaba na renovação (`esporte`).
  if (oc.trilha === 'atleta') return false;
  // VIDA 71: o circo não faz corte de pessoal: ou a lona segue, ou fecha para todos (`v71/circo71`).
  if (oc.trilha === 'circo') return false;
  // VIDA 71: quem está em cena, ou com um filme andando, não "mingua" no meio dele (`emAtividadeNaTela71`).
  if (emAtividadeNaTela71(v, oc) || trabalhoAndando71(v, e, oc)) return false;
  // VIDA 56: o dirigente sindical não pode ser demitido, do registro da candidatura até um ano depois do mandato (CLT, art. 543, § 3º).
  if (protegidoPeloSindicato56(v, e)) return false;
  const i = idade(v);
  const epoca = 1 - sobraNaEpoca(oc.declinio, anoDe(v.t));
  const base = e.contrato === 'servidor' ? 0.002 : e.contrato === 'militar' ? 0.003 : e.desempenho < 35 ? 0.3 : e.contrato === 'clt' ? 0.045 : 0.03;
  const clima = climaDe(e) < 30 ? 1.7 : climaDe(e) > 70 ? 0.8 : 1;
  const risco = (base + (e.contrato === 'clt' ? epoca * 0.12 + riscoDaEpoca(oc, anoDe(v.t)) : 0)) * (e.contrato !== 'servidor' && e.contrato !== 'militar' ? fatorDemissao(v) * clima * (v.mundo14?.efeitos?.demissao ?? 1) * (2 - Math.min(1, mundoNoSetor(v, oc.setor))) : 1) * (i >= 55 && e.contrato === 'clt' ? 1.3 : 1);
  // VIDA 12.6: o bom nome protege um pouco; a má fama expõe.
  if (!r.chance(risco * (1.25 - (v.trabalho.reputacao ?? 50) / 200))) return false;
  const anos = Math.max(1, Math.floor((v.t - e.tInicio) / 12));
  const noPosto = Math.max(1, Math.floor((v.t - (e.tPosto ?? e.tInicio)) / 12));
  const nome = nomeOcupacao(v, oc);
  const tempo = noPosto < anos ? `${anos} anos ali, ${noPosto} ${noPosto === 1 ? 'deles' : 'deles'} como ${nome}` : `${anos} ${anos === 1 ? 'ano' : 'anos'} como ${nome}`;
  if (e.contrato === 'clt') {
    // Rescisão pela lei do país onde se trabalha: no Brasil, o saldo do FGTS + multa de 40% (aprox.) e o seguro-desemprego;
    // onde o contrato é "à vontade" (boa parte dos EUA), nada além do último salário.
    const lei = perfilDoPais(paisDaCidade(e.municipioId)).trabalho;
    const minimo = salarioMinimoDoPais(paisDaCidade(e.municipioId));
    // VIDA 71: a lei da época (quem era demitido em 1946 recebia o FGTS e o seguro-desemprego de hoje).
    const rescisao = leiDaDemissao71(paisDaCidade(e.municipioId), lei, anoDe(v.t), anos);
    const fgts = Math.round(e.salario * rescisao.meses);
    const sd = rescisao.seguro;
    // REWORK 9.7 · ECO-01: as parcelas acompanham o tempo de casa (antes, um ano de emprego em Portugal dava 11 meses de
    // seguro de uma vez, mesmo para quem era contratado no mês seguinte), e o piso é o da parcela, não um mínimo inteiro.
    const parcelas = sd ? Math.min(sd.meses, Math.max(1, Math.round(anos * 1.5))) : 0;
    const parcela = sd ? Math.round(Math.min(minimo * 1.48, Math.max(minimo * 0.6, e.salario * sd.reposicao))) : 0;
    v.financas.conta += fgts;
    if (fgts > 0) lancar(v, `Rescisão: ${rescisao.nome}`, 'renda', fgts);
    // REWORK 10 · ECO-03: o seguro vem em parcelas mensais, a partir do mês seguinte à demissão (que cai, em média, no
    // meio do ano — o mesmo meio ano do salário abaixo); quem paga as parcelas é `seguroDesemprego`, a cada ano.
    if (parcela > 0 && parcelas > 0) v.trabalho.seguroDesemprego = { parcela, restantes: parcelas, total: parcelas, tProxima: v.t - Math.min(6, Math.max(0, v.t - e.tInicio)) + 1 };
    const motivo = e.desempenho < 35 ? 'O desempenho vinha caindo.' : epoca > 0.2 && r.chance(0.6) ? 'A função vinha sendo automatizada.' : '';
    escrever(v, { texto: e.desempenho < 35 ? `Foi ${flex(ge(v), 'demitido', 'demitida')} ${comPreposicao('de', e.empregador)}, onde era ${nome}. ${motivo}` : `Foi ${flex(ge(v), 'demitido', 'demitida')} num corte de pessoal ${em(e.empregador)}, depois de ${tempo}.${motivo ? ' ' + motivo : ''}`, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
    // VIDA 55 · item 72: a comissão técnica não sai em "corte de pessoal": sai com o técnico.
    if (oc.trilha === 'treino' && e.clube && e.desempenho >= 35) { const u = v.biografia[v.biografia.length - 1]; if (u && /num corte de pessoal/.test(u.texto)) u.texto = `O técnico caiu ${em(e.empregador)}, e a comissão inteira saiu com ele: você também, depois de ${tempo}.`; }
    marcar(v, 'demissao', `${flex(ge(v), 'Demitido', 'Demitida', 'Demitide')} ${comPreposicao('de', e.empregador)} depois de ${anos} ${anos === 1 ? 'ano' : 'anos'}.`, anos >= 5 ? 3 : 2, { trilha: oc.trilha, ocupacaoId: oc.id });
  } else {
    escrever(v, { texto: oc.id === 'diretor_cinema' ? `Cinco anos sem filme: as produtoras pararam de ligar, e o trabalho como ${nome} acabou sem ninguém dizer.` : oc.trilha === 'cena' ? `Dois anos sem papel: o trabalho como ${nome} minguou até acabar. O currículo continua valendo.` : `O trabalho como ${nome} minguou até acabar.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
  }
  // REWORK 9.7 · ECO-01: a demissão acontece no fechamento do trabalho, antes das contas do ano — o salário dos meses
  // trabalhados nesse ano não entrava (o texto dizia "depois de 1 ano", e a conta, nada). Em média, meio ano.
  const meses = Math.min(6, Math.max(0, v.t - e.tInicio));
  if (meses > 0) { const pago = Math.round(remuneracaoDe(e).liquido * meses); v.financas.conta += pago; lancar(v, 'Salário até a demissão', 'renda', pago); }
  encerrarEmprego(v, 'demissão');
  abalar(v, 'a demissão', -10, 12);
  return true;
}

/** VIDA 71: a trilha que não tem o nível do meio, ou que muda de vínculo no passo de cima; antes, a tela dizia que não havia cargo acima. */
const PASSO_SEM_MEIO71: Record<string, string> = { cozinheiro: 'chef', aux_creche: 'professor_infantil' };

/**
 * O próximo degrau da trilha (quando existe). Promoção nunca leva para uma
 * ocupação que só se alcança por oportunidade (viver de música, jogar
 * profissionalmente) a partir de um trabalho comum — só dentro de uma
 * carreira que já é assim (soldado → cabo, tenente → capitão).
 */
export function degrausAcima(oc: Ocupacao): Ocupacao[] {
  const salto = PASSO_SEM_MEIO71[oc.id];
  if (salto) return daTrilha(oc.trilha).filter(x => x.id === salto);
  return daTrilha(oc.trilha).filter(x => x.nivel === oc.nivel + 1 && !x.concurso
    // A vaga de uma área (segurança, produto) se alcança por candidatura, não pela escada — salvo dentro da mesma área (analista → cientista de dados).
    && (!x.areaProfissional || x.areaProfissional === oc.areaProfissional) && x.contrato !== 'estagio' && x.entrada !== 'negocio' && x.entrada !== 'eleicao' && !x.formacaoInicial
    && (x.entrada !== 'oportunidade' || oc.entrada === 'oportunidade' || !!oc.formacaoInicial || eMilitar(oc))
    // O modelo de trabalho não muda sozinho: quem é empregado não é "promovido" a trabalhar por conta (nem o contrário) — isso é escolha, com a vaga dizendo o que é.
    && porContaPropria(x) === porContaPropria(oc)
    // A modalidade é da carreira: a escada não troca de esporte (o auxiliar de vôlei não vira técnico de futebol).
    && x.modalidade === oc.modalidade);
}

/**
 * Saves de antes da comissão por modalidade: o auxiliar técnico era um só
 * (`auxiliar_tecnico`, que é o do futebol). Quem chegou a ele saindo de uma
 * carreira de OUTRO esporte (o convite do fim de carreira levava a modalidade,
 * o emprego a perdia) volta para a comissão do próprio esporte — a única
 * porta para esse cargo era o fim da carreira de atleta, e é dela a modalidade.
 */
function repararComissaoAntiga(v: Vida, e: Emprego): void {
  if (e.ocupacaoId !== 'auxiliar_tecnico' || v.caminhos.tecnico) return;
  const es = [v.caminhos.esporte, ...(v.caminhos.carreirasEsportivas ?? [])].filter(x => x && x.fase === 'encerrada' && (x.tFim ?? 0) <= e.tInicio);
  if (!es.length || es.some(x => x!.modalidade === 'futebol')) return;
  const ultima = es.sort((a, b) => (b!.tFim ?? 0) - (a!.tFim ?? 0))[0]!;
  const aux = comissaoDe(ultima.modalidade).auxiliar;
  if (aux && aux !== e.ocupacaoId) e.ocupacaoId = aux;
}

/**
 * Invariante (para testes e simulações): dentro de um mesmo vínculo — os
 * postos da escada mais o cargo de agora — a modalidade esportiva nunca
 * muda. Devolve as trocas encontradas ("auxiliar_tecnico_volei → tecnico_futebol").
 */
export function saltosDeModalidade(v: Vida): string[] {
  const out: string[] = [];
  for (const e of [...v.trabalho.historico, ...(v.trabalho.atual ? [v.trabalho.atual] : [])]) {
    const ids = [...(e.postos ?? []).map(p => p.ocupacaoId), e.ocupacaoId];
    for (let k = 1; k < ids.length; k++) {
      const a = ocupacaoOuNula(ids[k - 1])?.modalidade, b = ocupacaoOuNula(ids[k])?.modalidade;
      if ((a || b) && a !== b) out.push(`${ids[k - 1]} → ${ids[k]}`);
    }
  }
  return out;
}

/**
 * O modelo de trabalho de uma ocupação, dito ANTES da escolha: vaga de
 * emprego (alguém contrata e paga salário), por conta própria (você atende
 * clientes, define preço, a renda é a freguesia), o próprio negócio (caixa,
 * ponto, equipe), concurso, uma oportunidade (peneira, convite, contrato)
 * ou mandato.
 */
export type ModeloDeTrabalho = 'emprego' | 'por_conta' | 'negocio' | 'concurso' | 'oportunidade' | 'mandato';

export function modeloDeTrabalho(oc: Ocupacao): ModeloDeTrabalho {
  if (oc.entrada === 'eleicao') return 'mandato';
  if (oc.entrada === 'negocio') return 'negocio';
  if (oc.concurso) return 'concurso';
  if (oc.entrada === 'oportunidade') return 'oportunidade';
  return porContaPropria(oc) ? 'por_conta' : 'emprego';
}

export const ROTULO_MODELO: Record<ModeloDeTrabalho, { curto: string; explica: string }> = {
  emprego: { curto: 'vaga de emprego', explica: 'Alguém contrata: salário todo mês, chefia, e (quase sempre) contrato formal. Tem entrevista.' },
  por_conta: { curto: 'por conta própria', explica: 'Você atende os próprios clientes: define o preço, monta a agenda, pode virar MEI. A renda é a freguesia — começa pequena. Sem entrevista.' },
  negocio: { curto: 'o próprio negócio', explica: 'Você é dono: ponto, caixa, fornecedores, talvez equipe. Abrir custa, e o risco é seu.' },
  concurso: { curto: 'concurso público', explica: 'Edital, prova, estabilidade depois do estágio probatório.' },
  oportunidade: { curto: 'por oportunidade', explica: 'Não há vaga aberta: chega por teste, convite ou contrato.' },
  mandato: { curto: 'mandato', explica: 'Só por eleição.' }
};

/** O próximo degrau que esta pessoa pode subir agora no emprego de agora (ou nenhum). REWORK 10: também a decisão da promoção. */
export function proximoDegrau(v: Vida, e: Emprego, oc: Ocupacao): Ocupacao | undefined {
  const acima = degrausAcima(oc).filter(x => x.id !== oc.id);
  // Servidor não vira empregado de empresa por "promoção": a carreira dele é o plano de carreira.
  return acima.find(x => (e.contrato !== 'servidor' || x.contrato === 'servidor') && (elegibilidade(v, x, 'promocao').grau === 'permitido' || elegibilidade(v, x, 'promocao').grau === 'improvavel'));
}

function promover(v: Vida, r: Rng, e: Emprego, oc: Ocupacao, tPosto: number): void {
  const anosNoPosto = (v.t - tPosto) / 12;
  const proximo = proximoDegrau(v, e, oc);
  if (!proximo) return;
  let chance: number;
  if (oc.promocao === 'antiguidade') {
    if (anosNoPosto < (oc.anosNoPosto ?? 5) || e.desempenho < 40) return;
    chance = 0.75;
  } else {
    if (anosNoPosto < (oc.anosNoPosto ?? 2) || e.desempenho < 62) return;
    chance = (0.22 + (e.desempenho - 62) / 100) * (0.6 + forcaDoSetor(e.municipioId, proximo.setor, anoDe(v.t)) * 0.4) * (0.7 + climaDe(e) / 100 * 0.6);
    // Quem conversou sobre a promoção (e ouviu que dava) entra na frente na próxima vaga.
    if (v.fatos['promocao_pedida'] !== undefined && v.t - v.fatos['promocao_pedida'] <= 24) chance *= 1.5;
    if (proximo.nivel >= 4 && nivelDeOferta(e.municipioId) === 0) chance *= 0.6;
    if (emRecessao(v)) chance *= 0.4;
    // VIDA 12.6: o bom nome e o chefe que aposta em você ajudam; o chefe injusto atrapalha.
    chance *= (0.8 + (v.trabalho.reputacao ?? 50) / 250) * multiplicadorDoChefe(v);
  }
  if (!r.chance(chance)) return;
  subirDeCargo(v, e, oc, proximo, anosNoPosto);
}

/** Sobe um degrau (o salário, o posto, o marco) — a promoção do ano e a aceita numa decisão (REWORK 10). */
export function subirDeCargo(v: Vida, e: Emprego, oc: Ocupacao, proximo: Ocupacao, anosNoPosto = (v.t - (e.tPosto ?? e.tInicio)) / 12): void {
  const anterior = nomeOcupacao(v, oc);
  const salarioAntigo = e.salario;
  registrarPosto(v, e);
  e.ocupacaoId = proximo.id;
  e.contrato = proximo.contrato === 'autonomo' && e.contrato !== 'autonomo' ? e.contrato : proximo.contrato;
  e.carga = proximo.carga;
  const faixa = fatorRendaMedica(v, proximo);
  e.faixa = faixa !== 1 ? faixa : undefined;
  e.salario = Math.max(Math.round(salarioAntigo * 1.1 / 10) * 10, Math.round(salarioLocal(proximo, e.municipioId) * faixa / 10) * 10);
  e.tPosto = v.t;
  const texto = oc.promocao === 'antiguidade'
    ? `${flex(ge(v), 'Promovido', 'Promovida')} a ${nomeOcupacao(v, proximo)}, depois de ${emAnos(Math.round(anosNoPosto))} como ${anterior}.`
    : `${flex(ge(v), 'Promovido', 'Promovida')} de ${anterior} a ${nomeOcupacao(v, proximo)}${/^por /.test(e.empregador) ? '' : ` ${em(e.empregador)}`}.`;
  // Promoção é conquista: entra como marco da vida, com o degrau nomeado (nunca uma troca silenciosa de título).
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'bom', fato: { tipo: 'm_promocao', dados: { para: nomeOcupacao(v, proximo), nivel: proximo.nivel } } });
  marcar(v, proximo.nivel >= 5 ? 'lideranca' : 'promocao', texto, proximo.nivel >= 4 ? 3 : 2, { trilha: proximo.trilha, ocupacaoId: proximo.id });
  v.fatos['promocoes'] = (v.fatos['promocoes'] ?? 0) + 1;
  abalar(v, 'a promoção', 6, 0);
}

/**
 * Servidor: a cada três anos, a progressão da carreira (um passo na tabela);
 * ao concluir pós, mestrado ou doutorado, o adicional de titulação (o
 * professor da rede pública sobe assim — não virando "gerente").
 */
function progressaoDoServidor(v: Vida, e: Emprego, oc: Ocupacao): void {
  const anos = Math.floor((v.t - e.tInicio) / 12);
  const teto = tetoSalarial(e);
  if (anos > 0 && anos % 3 === 0 && e.salario < teto) {
    e.salario = Math.round(Math.min(teto, e.salario * 1.035) / 10) * 10;
    if (anos === 3) escrever(v, { texto: `Passou do ${perfilDaVida(v).trabalho.concurso ? 'estágio probatório' : 'período de experiência'}: servidor${flex(ge(v), '', 'a', 'e')} estável, com a primeira progressão na carreira.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
  }
  const titulo = v.educacao.concluidos.filter(c => ['pos', 'mestrado', 'doutorado'].includes(c.nivel) && c.tFim >= v.t - 12 && c.tFim >= e.tInicio && !temFato(v, `titulacao_${c.cursoId}`)).pop();
  if (titulo) {
    marcarFato(v, `titulacao_${titulo.cursoId}`);
    const ganho = titulo.nivel === 'doutorado' ? 0.2 : titulo.nivel === 'mestrado' ? 0.12 : 0.06;
    e.salario = Math.round(e.salario * (1 + ganho) / 10) * 10;
    escrever(v, { texto: `Com ${titulo.nivel === 'pos' ? 'a especialização' : `o ${titulo.nivel}`}, o salário de ${nomeOcupacao(v, oc)} subiu um degrau na tabela da carreira.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
  }
}

/* ------------------------------------------------------------ Horizonte */

/**
 * Para onde a carreira pode ir agora — em palavras. É o que explica uma
 * estagnação: não subiu porque o próximo passo pede diploma, porque a cidade
 * é pequena, porque é cedo, ou porque ali é o topo.
 */
export function horizonte(v: Vida): string | undefined {
  const e = v.trabalho.atual;
  if (!e) return undefined;
  const oc = ocupacao(e.ocupacaoId);
  if (e.formacaoAte && oc.formacaoInicial) return `Em formação até ${anoDe(e.formacaoAte)}. Depois, ${nomeOcupacaoId(v, oc.formacaoInicial.destino)}.`;
  if (e.posAposentadoria) return 'Trabalho depois da aposentadoria: sem escada, pelo gosto ou pela conta.';
  if (oc.duracao && !eDasForcas(oc)) return `Contrato com prazo: termina por volta de ${anoDe(e.tInicio + oc.duracao)}. Depois, é outro edital, outra seleção.`;
  if (eDasForcas(oc)) return horizonteMilitar(v);
  const daObra71 = GANCHO_DA_OBRA71.horizonte?.(v);
  if (daObra71) return daObra71;
  if (e.contrato === 'servidor' && !degrausAcima(oc).some(d => d.contrato === 'servidor')) return 'A carreira anda pela tabela: progressão a cada três anos e adicional quando conclui pós, mestrado ou doutorado. ' + (perfilDaVida(v).trabalho.concurso ? 'Mudar de cargo é outro concurso.' : 'Mudar de cargo é outra seleção.');
  if (e.clientela !== undefined) {
    const c = e.clientela;
    const fam = familiaDaTrilha(oc.trilha);
    if (fam.id === 'rural') return c < 20 ? 'A produção ainda mal paga os custos.' : c < 45 ? 'A produção vem rendendo mais a cada safra.' : c < 70 ? 'Já tem compradores certos para o que produz.' : 'A produção paga bem: comprador disputa o que sai da terra.';
    if (fam.progressao === 'arte' || fam.id === 'comedia') return c < 20 ? 'Os trabalhos ainda são poucos: cada convite conta.' : c < 45 ? 'Os trabalhos vêm aparecendo, devagar.' : c < 70 ? 'Já tem quem chame você de novo.' : 'Não falta trabalho: a agenda está cheia.';
    return c < 20 ? 'A freguesia ainda é pouca: cada cliente conta.' : c < 45 ? 'A freguesia vem crescendo, devagar.' : c < 70 ? 'Já tem clientela fiel.' : 'Não falta trabalho: a agenda está cheia.';
  }
  const acima = degrausAcima(oc);
  // VIDA 70: na investigação, o passo seguinte é da pessoa (abrir o escritório), não uma promoção.
  if (oc.id === 'detetive_particular') return 'O próximo passo é abrir o seu próprio escritório, na parte dos casos, quando tiver experiência e dinheiro.';
  if (!acima.length && oc.trilha === 'arqueologia' && oc.nivel < 5) return 'O próximo degrau depende das expedições que derem certo. Veja a parte Carreira, ao lado de A expedição.'; // VIDA 71
  if (oc.trilha === 'circo' && oc.nivel < 4) return 'O próximo passo sai da estrada: as praças e a trupe estão logo acima.';
  // VIDA 71: o degrau de cima às vezes é outra vaga (o fotógrafo do estúdio que passa a trabalhar por conta): a tela dizia que não havia nenhum.
  const outra71 = acima.length ? undefined : daTrilha(oc.trilha).filter(x => x.nivel > oc.nivel && !x.concurso && !x.entrada && x.contrato !== 'estagio' && (!x.paises || !oc.paises) && x.modalidade === oc.modalidade).sort((a, b) => a.nivel - b.nivel)[0];
  if (outra71) return `Aqui dentro não há promoção: o passo seguinte, ${nomeOcupacao(v, outra71)}, é outra vaga, e dá para se candidatar.`;
  if (!acima.length && porContaPropria(oc)) return 'Por conta, o passo seguinte é seu: juntar mais trabalho, abrir um negócio ou mudar de área.';
  if (!acima.length) return oc.nivel >= 4 ? 'É o topo do que essa carreira costuma oferecer.' : 'Não há cargo acima deste nesse tipo de trabalho. Crescer é mudar de área, estudar ou trabalhar por conta.';
  return proximoPasso(v)?.resumo;
}

/* ------------------------------------------------------------ Próximo passo */

/**
 * Um requisito do próximo passo, com o TIPO certo (idade não é formação;
 * tempo de serviço não é tempo no posto) e, quando é questão de tempo, o
 * ano em que se cumpre. É o que a tela mostra como lista de "o que falta" —
 * e o que o `horizonte` resume numa frase.
 */
export interface Requisito {
  tipo: 'idade' | 'servico' | 'posto' | 'experiencia' | 'formacao' | 'registro' | 'curso' | 'fisico' | 'desempenho' | 'cidade' | 'vaga';
  texto: string;
  ok: boolean;
  /** Ano em que se cumpre sozinho (tempo, idade). */
  ano?: number;
}

export interface ProximoPasso {
  destino: string;
  ocupacaoId: string;
  /** Como a promoção vem: pelo tempo (antiguidade) ou pela avaliação (mérito). */
  como: 'antiguidade' | 'merito' | 'clientela';
  requisitos: Requisito[];
  /** Ano estimado (antiguidade: quando o último requisito de tempo se cumpre). */
  previsao?: number;
  /** A frase de horizonte. */
  resumo: string;
}

const eFarda = (oc: Ocupacao) => ['pm', 'pm_oficial', 'policia', 'bombeiro'].includes(oc.trilha);

/** O próximo passo da carreira de hoje, requisito por requisito (ou nada, se não há degrau acima). */
export function proximoPasso(v: Vida): ProximoPasso | undefined {
  const e = v.trabalho.atual;
  if (!e || e.formacaoAte || e.posAposentadoria || e.contrato === 'eletivo') return undefined;
  const oc = ocupacao(e.ocupacaoId);
  if (eDasForcas(oc)) return proximoPassoMilitar(v);
  // O mesmo degrau que `promover` escolheria: o primeiro ao alcance (senão, o primeiro da escada).
  const candidatos = e.clientela !== undefined ? degrausAcima(oc).filter(d => d.promocao !== 'clientela' || d.contrato === 'autonomo') : degrausAcima(oc).filter(d => e.contrato !== 'servidor' || d.contrato === 'servidor');
  const x = candidatos.find(d => ['permitido', 'improvavel'].includes(elegibilidade(v, d, 'promocao').grau)) ?? candidatos[0];
  if (!x) return undefined;
  const ano = anoDe(v.t);
  const i = idade(v);
  const nome = nomeOcupacao(v, x);
  const reqs: Requisito[] = [];
  const antiguidade = oc.promocao === 'antiguidade';
  const como: ProximoPasso['como'] = e.clientela !== undefined ? 'clientela' : antiguidade ? 'antiguidade' : 'merito';
  const farda = eFarda(oc);
  // Idade mínima do posto (nunca chamada de formação).
  if (x.idadeMin > 18) reqs.push({ tipo: 'idade', ok: i >= x.idadeMin, ano: i >= x.idadeMin ? undefined : ano + (x.idadeMin - i), texto: i >= x.idadeMin ? `Mínima de ${x.idadeMin} anos: cumprida.` : `Mínima de ${x.idadeMin} anos — você chega lá em ${ano + (x.idadeMin - i)}.` });
  // Tempo de serviço / estrada na área.
  if (x.experiencia) {
    const exp = (x.nivel >= 4 ? (v.trabalho.experiencia[x.trilha] ?? 0) : experienciaNaTrilha(v, x.trilha)) + (x.nivel <= 4 ? titulacaoNaTrilha(v, x).meses : 0);
    const falta = Math.max(0, Math.ceil((x.experiencia - exp) / 12));
    const oque = farda ? `${anosTxt(x.experiencia)} de corporação` : `${anosTxt(x.experiencia)} de estrada na área`;
    reqs.push({ tipo: farda ? 'servico' : 'experiencia', ok: falta === 0, ano: falta ? ano + falta : undefined, texto: falta === 0 ? `${cap(oque)}: cumprido (${voceTem71(exp)}).` : `${cap(oque)} — ${voceTem71(exp)}; completa em ${ano + falta}.` });
  }
  // Tempo no posto atual.
  const noPosto = (v.t - (e.tPosto ?? e.tInicio)) / 12;
  const minimo = oc.anosNoPosto ?? (antiguidade ? 5 : 2);
  if (como !== 'clientela') {
    const falta = Math.max(0, Math.ceil(minimo - noPosto));
    const agora = nomeOcupacao(v, oc);
    reqs.push({ tipo: 'posto', ok: falta === 0, ano: falta ? ano + falta : undefined, texto: falta === 0 ? `${emAnos(minimo)} como ${agora}: cumprido.` : `${emAnos(minimo)} como ${agora} — você tem ${Math.floor(noPosto)}; completa em ${ano + falta}.` });
  }
  // Formação, escolaridade, registro.
  if (x.escolaridade && !temEscolaridade(v, x.escolaridade)) reqs.push({ tipo: 'formacao', ok: false, texto: `Pede ${rotuloEscolaridade(v, x.escolaridade)}.` });
  const peloOficio = !!x.habilidade?.ouFormacao && habilidade(v, x.habilidade.dominio) >= x.habilidade.minimo;
  if (x.area && !temFormacaoPara(v, x) && !peloOficio && !(x.matriculado && cursandoNaArea(v, x))) {
    const areas = x.area.map(a => ROTULO_AREA[a]).join(' ou ');
    reqs.push({ tipo: 'formacao', ok: false, texto: `Pede formação em ${areas}${x.nivelCurso && x.nivelCurso !== 'superior' ? ` (${x.nivelCurso === 'tecnico' ? 'técnico ou mais' : x.nivelCurso === 'livre' ? 'curso de qualificação' : x.nivelCurso})` : ''}.` });
  }
  if (x.licenca && x.licenca !== 'cnh' && !v.trabalho.licencas.includes(x.licenca)) reqs.push({ tipo: 'registro', ok: false, texto: `Pede registro profissional (${nomeDoRegistro(v, x.licenca)}).` });
  // Desempenho (mérito) e cidade.
  if (como === 'merito') reqs.push({ tipo: 'desempenho', ok: e.desempenho >= 62, texto: e.desempenho >= 62 ? 'O trabalho vem indo bem: isso conta.' : 'O trabalho precisa estar indo melhor — promoção por mérito olha o desempenho.' });
  if (como === 'antiguidade' && e.desempenho < 40) reqs.push({ tipo: 'desempenho', ok: false, texto: 'Conceito baixo: com o trabalho indo mal, a antiguidade não basta.' });
  if (como === 'clientela') reqs.push({ tipo: 'desempenho', ok: (e.clientela ?? 0) >= 75, texto: (e.clientela ?? 0) >= 75 ? 'A freguesia já é grande.' : 'Freguesia grande (agenda cheia por anos).' });
  if (x.nivel >= 4 && nivelDeOferta(e.municipioId) === 0) reqs.push({ tipo: 'cidade', ok: false, texto: `Cargos de ${nome} são raros numa cidade do tamanho de ${municipio(e.municipioId).nome}.` });
  reqs.push({ tipo: 'vaga', ok: false, texto: como === 'antiguidade' ? 'Cumprido o tempo, a promoção vem com a vaga do quadro.' : como === 'clientela' ? 'Depois, é um passo seu: a oportunidade aparece.' : 'Depois, depende de abrir uma vaga — e de você ser lembrado.' });

  const pendentes = reqs.filter(r => !r.ok && r.tipo !== 'vaga');
  const deTempo = pendentes.filter(r => r.ano !== undefined);
  const previsao = pendentes.length && deTempo.length === pendentes.length ? Math.max(...deTempo.map(r => r.ano!)) : !pendentes.length ? ano : undefined;
  let resumo: string;
  const semTempo = pendentes.filter(r => r.ano === undefined);
  if (semTempo.length) {
    const r0 = semTempo[0];
    resumo = r0.tipo === 'formacao' || r0.tipo === 'registro' ? `O próximo passo (${nome}) ${r0.texto.replace(/^Pede /, 'pede ').replace(/\.$/, '')}.`
      : r0.tipo === 'cidade' ? r0.texto
        : r0.tipo === 'desempenho' ? (como === 'clientela' ? `Para chegar a ${nome}, a freguesia precisa crescer bem mais.` : `Para chegar a ${nome}, o trabalho precisaria estar indo melhor.`)
          : `O próximo passo (${nome}) ainda não está ao alcance.`;
  } else if (previsao && previsao > ano) {
    resumo = como === 'antiguidade' ? `Pela antiguidade, a promoção a ${nome} deve vir por volta de ${previsao}.` : `O próximo passo (${nome}) fica ao alcance por volta de ${previsao}: ${deTempo.map(r => r.tipo === 'idade' ? 'a idade mínima' : r.tipo === 'posto' ? 'o tempo no cargo' : r.tipo === 'servico' ? 'o tempo de corporação' : 'o tempo de estrada').filter((t, k, l) => l.indexOf(t) === k).join(' e ')}.`;
  } else {
    resumo = como === 'antiguidade' ? `A promoção a ${nome} está perto: é questão de vaga.` : como === 'clientela' ? `O próximo passo (${nome}) está ao alcance.` : `O próximo passo (${nome}) está ao alcance; depende de uma vaga abrir.`;
  }
  return { destino: nome, ocupacaoId: x.id, como, requisitos: reqs, previsao, resumo };
}

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Tempo de estrada na área, em palavras. */
export function estradaNaArea(v: Vida): string | undefined {
  const e = v.trabalho.atual;
  if (!e) return undefined;
  const oc = ocupacao(e.ocupacaoId);
  const anos = Math.floor((v.trabalho.experiencia[oc.trilha] ?? 0) / 12);
  const area = ROTULO_TRILHA[oc.trilha] ?? oc.trilha;
  if (anos < 1) return `Começando em ${area}.`;
  if (anos < 3) return `${anos === 1 ? 'Um ano' : `${anos} anos`} em ${area}: ainda aprendendo o ofício.`;
  if (anos < 8) return `${anos} anos em ${area}: já confiam trabalho maior a você.`;
  if (anos < 20) return `${anos} anos em ${area}: gente da área conhece o seu nome.`;
  return `${anos} anos em ${area}: virou referência para quem está chegando.`;
}

/* ------------------------------------------------------------ Aposentadoria */

export function podeAposentar(v: Vida): Veredito {
  const i = idade(v);
  const t = v.trabalho;
  if (t.aposentadoria) return bloqueio('incompativel', 'Já está aposentado.');
  if (t.atual?.contrato === 'eletivo') return bloqueio('incompativel', 'Primeiro, terminar (ou renunciar a) o mandato.');
  const atual = t.atual ? ocupacao(t.atual.ocupacaoId) : undefined;
  if (atual && eMilitar(atual)) {
    const anos = anosDeServicoMilitar(v);
    if (anos >= 35 || i >= 62) return { grau: 'permitido' };
    return bloqueio('requisito', `A reserva vem com 35 anos de serviço; você tem ${anos}.`);
  }
  // A regra é a do país onde a pessoa mora (o tempo de contribuição de fora conta: abstração dos acordos de previdência).
  const prev = perfilDaVida(v).trabalho.previdencia;
  const fem = v.eu.genero === 'feminino';
  const idadeMin = prev.idade[fem ? 1 : 0];
  const contribMin = prev.anos[fem ? 1 : 0] * 12;
  if (i < idadeMin) return bloqueio('requisito', `A aposentadoria por idade é aos ${idadeMin}.`);
  if (t.contribuicao < contribMin) return bloqueio('requisito', `Faltam ${Math.ceil((contribMin - t.contribuicao) / 12)} anos de contribuição ${prev.nome === 'INSS' ? 'ao INSS' : `à previdência (${prev.nome})`}.`);
  return { grau: 'permitido' };
}

/**
 * VIDA 55 · sugestão 10: o que falta para se aposentar, com as duas contas (a idade e a contribuição) e, para quem paga
 * hoje, a idade em que as duas se encontram. Antes a tela dizia só quantos anos já foram pagos.
 */
export function faltaParaAposentar55(v: Vida): string | undefined {
  const t = v.trabalho, i = idade(v);
  if (t.aposentadoria || i < 25) return undefined;
  const atual = t.atual ? ocupacao(t.atual.ocupacaoId) : undefined;
  if (atual && eMilitar(atual)) { const a = anosDeServicoMilitar(v); return a >= 35 || i >= 62 ? 'A reserva já pode ser pedida.' : `Para a reserva: ${35 - a} ${35 - a === 1 ? 'ano' : 'anos'} de serviço, ou os 62 de idade.`; }
  const prev = perfilDaVida(v).trabalho.previdencia, k = v.eu.genero === 'feminino' ? 1 : 0;
  const deIdade = Math.max(0, prev.idade[k] - i), deConta = Math.max(0, Math.ceil(prev.anos[k] - t.contribuicao / 12));
  if (!deIdade && !deConta) return 'Você já pode se aposentar.';
  const anos = (n: number) => `${n} ${n === 1 ? 'ano' : 'anos'}`;
  // VIDA 64: "20 anos de idade (é aos 62)" lia como se a pessoa tivesse 20 anos; agora diz o que falta para cada mínimo.
  const partes = [deIdade ? `faltam ${anos(deIdade)} para a idade mínima (${prev.idade[k]} anos)` : 'a idade mínima já chegou', deConta ? `faltam ${anos(deConta)} de contribuição (são ${prev.anos[k]})` : 'a contribuição já basta'];
  return `Para se aposentar: ${partes.join('; ')}. ${deConta ? `Contribuindo sem parar a partir de agora, aos ${i + Math.max(deIdade, deConta)}.` : `Aos ${i + deIdade}.`}`;
}

export function valorAposentadoria(v: Vida): number {
  const t = v.trabalho;
  const atual = t.atual ? ocupacao(t.atual.ocupacaoId) : undefined;
  // Militares vão para a reserva com a remuneração do posto.
  if (atual && eMilitar(atual) && t.atual) return Math.round(t.atual.salario * 0.95 / 10) * 10;
  const salarios = [...t.historico.filter(h => contribui(h.contrato)).map(h => h.salario), ...(t.atual && contribui(t.atual.contrato) ? [t.atual.salario] : [])];
  const pais = paisDaVida(v);
  const prev = perfilDaVida(v).trabalho.previdencia;
  const piso = salarioMinimoDoPais(pais);
  const media = salarios.length ? salarios.reduce((s, x) => s + x, 0) / salarios.length : piso;
  const anos = Math.floor(t.contribuicao / 12);
  const minimo = prev.anos[v.eu.genero === 'feminino' ? 1 : 0];
  // REWORK 9.7 · ECO-01: o acréscimo de 2% por ano além do mínimo é a regra do INSS. Aplicado em todo país — com
  // mínimos de 1 a 5 anos (França, Alemanha) —, a reposição batia 100% e a aposentadoria passava do salário líquido da
  // ativa (1,8× na Alemanha). Fora do Brasil, o tempo a mais pesa pouco (a reposição do país já é a da carreira).
  const pct = Math.min(1, prev.reposicao + Math.max(0, anos - minimo) * (pais === 'BR' ? 0.02 : 0.005));
  const teto = parametrosFiscais(pais).teto;
  return Math.round(clamp(media * pct, piso, Number.isFinite(teto) ? Math.max(piso, teto) : Math.max(piso, media)));
}

export function aposentar(v: Vida): void {
  const beneficio = valorAposentadoria(v);
  const e = v.trabalho.atual;
  const oc = e ? ocupacao(e.ocupacaoId) : undefined;
  const militar = oc && eMilitar(oc);
  const trilha = maiorTrilha(v);
  if (v.caminhos.negocio && v.caminhos.negocio.estado !== 'fechado' && e?.ocupacaoId === v.caminhos.negocio.ocupacaoId) fecharNegocioAposentando(v);
  if (e) encerrarEmprego(v, 'aposentadoria');
  v.trabalho.desempregadoDesde = undefined;
  v.trabalho.aposentadoria = { t: v.t, beneficio };
  const anosNaTrilha = trilha ? Math.floor((v.trabalho.experiencia[trilha] ?? 0) / 12) : 0;
  const vida = trilha && anosNaTrilha >= 10 ? ` — ${anosNaTrilha} deles em ${ROTULO_TRILHA[trilha] ?? trilha}` : '';
  const texto = militar
    ? `Foi para a reserva depois de ${anosDeServicoMilitar(v)} anos de serviço, como ${nomeOcupacao(v, oc)}.`
    : `Aposentou-se depois de ${Math.floor(v.trabalho.contribuicao / 12)} anos de contribuição${vida}, com um benefício de ${moeda(beneficio)} por mês.`;
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: true, fato: { tipo: 'm_aposentadoria', dados: {} } });
  marcar(v, militar ? 'reserva' : 'aposentadoria', texto, 3, { trilha });
  if (militar && oc && eDasForcas(oc)) v.fatos['mil_reserva'] = v.t;
  if (v.moradia.funcional) v.fatos['sair_funcional'] = v.t;
}

function fecharNegocioAposentando(v: Vida): void {
  const n = v.caminhos.negocio!;
  n.estado = 'fechado';
  n.tFim = v.t;
  const anos = Math.max(1, Math.round((v.t - n.tInicio) / 12));
  const texto = `Passou ${n.nome} adiante ao se aposentar, depois de ${anos} ${anos === 1 ? 'ano' : 'anos'}.`;
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho' });
  marcar(v, 'negocio_fechado', texto, 2, { ocupacaoId: n.ocupacaoId });
}

/** A trilha em que a pessoa passou mais tempo. */
export function maiorTrilha(v: Vida): string | undefined {
  return Object.entries(v.trabalho.experiencia).sort((a, b) => b[1] - a[1])[0]?.[0];
}

/** Quem nunca contribuiu o bastante recebe o BPC aos 65 se a renda for baixa. */
function aposentadoriaAutomatica(v: Vida): void {
  const i = idade(v);
  if (v.trabalho.aposentadoria || i < 65) return;
  if (podeAposentar(v).grau === 'permitido') return; // essa é escolha do jogador
  if (!temFato(v, 'bpc')) {
    // REWORK 9.7 · ECO-01: a assistência é para quem não tem como se manter (antes, sem teste: BPC com R$ 1 milhão na
    // conta). Renda própria baixa e pouco patrimônio guardado.
    const minimo = salarioMinimoDoPais(paisDaVida(v));
    const guardado = Math.max(0, v.financas.conta) + v.financas.investimentos.reduce((s, a) => s + a.valor, 0);
    if (rendaPropriaMensal(v) > minimo * 0.5 || guardado > minimo * 60) return;
    marcarFato(v, 'bpc');
    // A assistência para o idoso sem contribuição: no Brasil, o BPC (um salário mínimo); fora, a do perfil do país, ou
    // uma pensão assistencial genérica (abstração declarada: 70% do mínimo).
    const as = perfilDaVida(v).trabalho.assistencia ?? { nome: 'a pensão assistencial do Estado para idosos', curto: 'a pensão assistencial', fracao: 0.7 };
    v.trabalho.aposentadoria = { t: v.t, beneficio: Math.round(salarioMinimoDoPais(paisDaVida(v)) * as.fracao) };
    escrever(v, { texto: `Sem tempo de contribuição para se aposentar, passou a receber ${as.nome}.`, relevancia: 'biografia', tema: 'dinheiro' });
    marcar(v, 'aposentadoria', `Passou a receber ${as.curto}.`, 2);
  }
}

export function descricaoEmprego(v: Vida): string {
  const e = v.trabalho.atual;
  if (!e) return v.trabalho.aposentadoria ? flex(ge(v), 'aposentado', 'aposentada') : 'sem trabalho';
  return `${nomeOcupacaoId(v, e.ocupacaoId)} · ${e.empregador}`;
}

export const salarioLiquidoAtual = (v: Vida) => (v.trabalho.atual ? liquido(v.trabalho.atual.salario, v.trabalho.atual.contrato, paisDaCidade(v.trabalho.atual.municipioId)) : 0);

export { nomeLugar, economiaLocal, nivelEsc };

/** VIDA 12.6: o jeito do chefe na promoção (o incentivador indica; o injusto segura). */
function multiplicadorDoChefe(v: Vida): number {
  const id = v.trabalho.atual?.equipe?.chefeId;
  const p = id ? v.pessoas[id] : undefined;
  return p?.vivo ? EFEITO_DO_CHEFE[perfilDoChefe(p)].promocao : 1;
}
