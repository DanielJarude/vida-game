/**
 * Vida política: uma trajetória, não uma vaga.
 *
 *   PORTAS — ninguém nasce candidato. A política chega pela vida: a
 *   associação do bairro, o grêmio, o sindicato, uma causa que a vida
 *   impôs, a notoriedade no trabalho, o negócio conhecido na cidade, anos de
 *   serviço público — ou pela decisão deliberada de procurar esse meio.
 *
 *   FASES — são estados de VIDA diferentes: envolvido (reuniões, causa,
 *   gente pedindo ajuda), filiado, candidato (a campanha é um processo em
 *   etapas, com custo em dinheiro, tempo, cabeça e casa), eleito à espera
 *   da posse, com mandato (subsídio, prazo, crises, aprovação), entre
 *   mandatos (derrotado ou fora do cargo, mas ainda no meio) e encerrada.
 *   Derrota não é fim de jogo: vira história, conhecimento, às vezes volta.
 *
 *   REGRAS — as institucionais, simplificadas mas não inventadas (fontes
 *   públicas; ver o relatório): idade mínima por cargo (CF, art. 14, §3º;
 *   vereador no registro, os demais na posse — Lei 15.230/2025); filiação e
 *   domicílio eleitoral de seis meses (Lei 9.504/97, art. 9º); uma só
 *   reeleição seguida para prefeito e governador (CF, art. 14, §5º); quem
 *   governa e quer outro cargo renuncia seis meses antes (art. 14, §6º);
 *   conscrito não se candidata (art. 14, §2º); militar com menos de dez anos
 *   deixa a ativa, com mais é agregado e, eleito, vai para a inatividade
 *   (art. 14, §8º); servidor se afasta três meses antes; Ficha Limpa (LC
 *   64/90 com a LC 135/2010): condenação deixa inelegível até oito anos
 *   depois de cumprida a pena. Eleições municipais em 2028, 2032…; gerais em
 *   2030, 2034… (a de 2026 já passou quando o jogo começa).
 *
 *   NEUTRALIDADE — partidos reais registrados no TSE (`dados/partidos`),
 *   só pelo nome: sem programa, sem lado, sem bônus (o tamanho do diretório
 *   que convida é local e sorteado por cidade). Prioridades são metas de
 *   gestão (saúde, escola, transporte...), nunca ideologia. Nenhuma pessoa,
 *   campanha ou slogan real; eleições, crises e escândalos são simulação.
 */

import { fatorDasAliancas, liderancaRompida } from './aliancas';
import { partidosNoMes } from '../eras/base/partidos';
import { epocaNaPolitica, partidosDoMesNoPais, partidosDaEpocaDoPais } from '../eras/base/sociedade4';
const ehPaisComPartidosDaEpoca = (pais: string) => partidosDaEpocaDoPais(pais).length > 0;
import { regraEleitoralDaEpoca } from '../eras/base/leis';
import { mesHistoricoCorrente } from '../eras/base/moedas';
import { aliviar, causasDoDesgaste, desgastar, esfriarNoAno } from './desgastePolitico';
import type { Rng } from '../rng';
import { clamp } from '../rng';
import type { Acao } from '../acoes';
import type { CargoEletivo, Emprego, Genero, Pessoa, Prioridade, Vida, VidaPolitica } from '../tipos';
import { escrever, filhos, idade, idadePessoa, lembrarCom, parceiro, temFato, vinculosVivos } from '../nucleo';
import { capitalDoPais, cidadesDoPais, municipio, siglaDaDivisao } from '../dados/lugares';
import { PAIS_PADRAO, gentilico, noPais, perfilDoPais, temPerfil } from '../mundo/registro';
import { paisCorrente } from '../mundo/moeda';
import { paisDaVida, temNacionalidade } from '../mundo/vida';
import { regrasDaVida } from '../mundo/regras';
import { rendaNoPais } from '../mundo/economia';
import { aoPartido, nomeCompletoPartido, oPartido, partidoDe, PARTIDOS_GENERICOS, PARTIDOS_REAIS, peloPartido } from '../dados/partidos';
import { ocupacao } from '../dados/ocupacoes';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { anosDeServicoMilitar, eDasForcas, encerrarEmprego, nomeOcupacao } from './trabalho';
import { disponivel, pagar } from './dinheiro';
import { irParaReserva, sairDasForcas } from './militar';
import { mudarAgora } from './processos';
import { marcar } from './marcas';
import { abalar } from './abalo';
import { habilidade } from './frentes';
import { anoDe, idadeEm, MESES } from '../tempo';
import { dinheiro, flex, ge, listaNatural } from '../texto';
import { criarPessoa, vincular } from '../pessoas';
import { aplicarPersonalidade } from '../personalidade';
import type { AcaoProfissional } from './profissao';
import { registrarQuemApareceu } from './rede';
import { leituraDoNome, porOrigem } from './notoriedade';
import { ACOES_DO_CARGO, disponibilidadeDoCargo, executarDoCargo, rotuloDoCargo } from './mandato';
import { caiNoCiclo, cargoPresidencial, ciclosDoCargo129, crisesDoCargo129, ehCrise129, eleicaoAvulsa129 } from '../dados/presidencia129';
import { sortear53 } from '../v53/vistos53';
import { crisesDoMandato53 } from '../v53/politica/crises53';

/**
 * VIDA 12.9 · A PRESIDÊNCIA mora num pacote acima (`presidencia129`): a corrida (adversários, debate, segundo turno), o
 * governo do país e o fim do mandato. Ela registra estes ganchos ao carregar; aqui, só a chamada no lugar certo.
 */
export interface GanchosPresidencia {
  elegivel?: (v: Vida, tEleicao: number) => Veredito | undefined;
  forca?: (v: Vida, tEleicao: number) => Veredito;
  registrar?: (v: Vida) => void;
  apurar?: (v: Vida, conta: { fatores: FatorEleitoral[]; chance: number }) => { ganhou: boolean; chance: number } | 'adiar';
  posse?: (v: Vida, reeleicao: boolean) => void;
  fim?: (v: Vida, como: 'concluiu' | 'renunciou') => void;
  ano?: (v: Vida) => void;
  horizonte?: (v: Vida) => string | undefined;
  acoes?: (v: Vida) => AcaoProfissional[];
  disp?: (v: Vida, valor?: string) => Veredito;
  exec?: (v: Vida, r: Rng, valor?: string) => SaidaPolitica;
  /** VIDA 14 (`v14/politica`): a troca de partido — o veto da permanência mínima e a justa causa na hora da troca. */
  troca?: (v: Vida) => Veredito | undefined;
  trocou?: (v: Vida, antes: string | undefined, nova: string | undefined) => { justa?: boolean; texto?: string } | undefined;
}
export const PRESIDENCIA: GanchosPresidencia = {};

/**
 * ERAS v4 · AS REFORMAS DA ÉPOCA moram acima (`eras/v4/politica4`, no pacote do motor da época): ao carregar, elas
 * registram aqui o que o mandato pode propor (só numa vida histórica), a disponibilidade e a execução.
 */
export const REFORMAS_DA_EPOCA: {
  acoes?: (v: Vida) => AcaoProfissional[];
  disp?: (v: Vida, valor?: string) => Veredito;
  exec?: (v: Vida, r: Rng, valor?: string) => SaidaPolitica;
} = {};

/* ================================================================ Catálogo */

/** Os partidos (siglas) que podem convidar alguém: os registrados no TSE. */
export const PARTIDOS = PARTIDOS_REAIS.map(p => p.sigla);
/** Os partidos do país onde a pessoa mora: os reais no Brasil; fora, os do espectro, sem nome próprio (`dados/partidos`). */
export const partidosDoPais = (pais: string): string[] => {
  // ERAS v4: numa vida histórica fora do Brasil, os partidos reais daquele país no mês (`eras/paises/<id>/sociedade`).
  const mh0 = mesHistoricoCorrente();
  if (pais !== 'BR' && mh0 !== null && mh0 < 2026 * 12) { const daEpoca = partidosDoMesNoPais(pais, mh0); if (daEpoca.length || ehPaisComPartidosDaEpoca(pais)) return daEpoca; }
  if (!politicaDo(pais).partidosReais) return PARTIDOS_GENERICOS.map(p => p.sigla);
  // ERAS HISTÓRICAS: numa vida histórica no Brasil, só os partidos que existiam no mês (`eras/base/partidos`).
  const mh = pais === 'BR' ? mesHistoricoCorrente() : null;
  return mh !== null && mh < 2026 * 12 ? partidosNoMes(mh) : PARTIDOS;
};

export const NOME_PRIORIDADE: Record<Prioridade, string> = {
  saude: 'saúde: posto, fila, remédio', educacao: 'escola e creche', mobilidade: 'transporte e ruas', emprego: 'trabalho e renda',
  seguranca: 'segurança no bairro', ambiente: 'saneamento e meio ambiente', contas: 'as contas em dia', cultura: 'cultura e esporte'
};
export const PRIORIDADES = Object.keys(NOME_PRIORIDADE) as Prioridade[];

/** A causa em palavras (nunca `undefined`: sem causa, diz que não há). */
export const nomeDaBandeira = (p: Prioridade | undefined) => (p && NOME_PRIORIDADE[p]) ?? 'nenhuma, por enquanto';

/**
 * Escolher (ou trocar) a bandeira — ou, no mandato, a prioridade. Trocar tem
 * preço: quem acompanhava estranha; no mandato, o que estava andando para.
 */
export function definirBandeira(v: Vida, prio: Prioridade): string {
  const p = v.caminhos.politica!;
  const antes = p.prioridade;
  if (antes === prio) return `A ${p.mandato ? 'prioridade' : 'bandeira'} continua: ${NOME_PRIORIDADE[prio]}.`;
  p.prioridade = prio;
  v.anoAtual.acoes.push('pol_bandeira');
  const nome = NOME_PRIORIDADE[prio];
  if (antes) {
    p.apoio = clamp(p.apoio - 3);
    if (p.mandato) p.mandato.feito = Math.max(0, p.mandato.feito - 1);
    escrever(v, { texto: p.mandato ? `Mudou a prioridade do mandato: saiu ${NOME_PRIORIDADE[antes]}, entrou ${nome}.` : `Trocou de bandeira: deixou ${NOME_PRIORIDADE[antes]} e passou a defender ${nome}.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
    return `Agora, ${nome}. Quem acompanhava a causa antiga estranhou — um pouco de base se foi.`;
  }
  escrever(v, { texto: p.mandato ? `Escolheu a prioridade do mandato: ${nome}.` : `Passou a defender uma bandeira: ${nome}.`, relevancia: 'biografia', tema: 'trabalho', escolha: true });
  return p.mandato ? `A prioridade do mandato: ${nome}. Agora é fazer sair do papel.` : `A sua bandeira: ${nome}. Na campanha, quem fala de proposta concreta ganha força.`;
}

/** O que um mandato consegue entregar, em coisa concreta (nunca em ideologia). */
const ENTREGAS: Record<Prioridade, string[]> = {
  saude: ['o posto de saúde do bairro reaberto, com médico', 'a fila de exames mais curta', 'remédio de volta na farmácia do posto', 'uma ambulância nova para a zona rural'],
  educacao: ['uma creche nova no bairro', 'a reforma da escola que chovia dentro', 'o transporte escolar passando de novo', 'vagas de creche para a fila de espera'],
  mobilidade: ['a linha de ônibus que faltava', 'o asfalto da rua de terra', 'a ciclovia até o centro', 'semáforos na avenida das batidas'],
  emprego: ['um curso de qualificação com vaga garantida', 'a feira do bairro regularizada', 'um galpão para pequenas empresas', 'crédito para quem trabalha por conta'],
  seguranca: ['iluminação nas ruas escuras', 'a praça reformada e ocupada', 'o posto policial do bairro', 'câmeras no terminal de ônibus'],
  ambiente: ['a rede de esgoto do bairro', 'a coleta de lixo que não passava', 'a limpeza do córrego', 'árvores na avenida'],
  contas: ['as contas do órgão aprovadas sem ressalva', 'um corte de gastos que ninguém notou', 'a folha paga em dia o ano todo', 'uma dívida antiga renegociada'],
  cultura: ['a quadra do bairro coberta', 'o festival de música da cidade', 'a biblioteca reaberta', 'aulas de esporte para crianças no contraturno']
};

interface ModeloCargo { tipo: 'municipal' | 'geral'; anos: 4 | 8; executivo: boolean; idade: number; escopo: 'municipio' | 'estado' | 'pais' }
export const CARGOS: Record<CargoEletivo, ModeloCargo> = {
  vereador: { tipo: 'municipal', anos: 4, executivo: false, idade: 18, escopo: 'municipio' },
  prefeito: { tipo: 'municipal', anos: 4, executivo: true, idade: 21, escopo: 'municipio' },
  deputado_estadual: { tipo: 'geral', anos: 4, executivo: false, idade: 21, escopo: 'estado' },
  deputado_federal: { tipo: 'geral', anos: 4, executivo: false, idade: 21, escopo: 'estado' },
  senador: { tipo: 'geral', anos: 8, executivo: false, idade: 35, escopo: 'estado' },
  governador: { tipo: 'geral', anos: 4, executivo: true, idade: 30, escopo: 'estado' },
  presidente: { tipo: 'geral', anos: 4, executivo: true, idade: 35, escopo: 'pais' }
};
export const ORDEM_CARGOS: CargoEletivo[] = ['vereador', 'prefeito', 'deputado_estadual', 'deputado_federal', 'senador', 'governador', 'presidente'];

/*
 * MUNDO: a escada acima é a do jogo (local → regional → nacional); cada país
 * diz quais degraus existem, como se chamam, quanto dura cada mandato, a
 * idade mínima e o calendário (`mundo/paises`, campo `politica`). O Brasil é
 * o perfil de sempre. Um degrau que o país não tem (o senado não eleito, o
 * governador que não é eleito, o estado que não existe) não aparece: não há
 * como disputá-lo. As funções que não recebem a vida leem o país corrente
 * (`mundo/moeda.paisCorrente`, posto por quem entra no motor).
 */
const COM_PRESIDENCIA = new WeakMap<object, ReturnType<typeof perfilDoPais>['politica']>();
/** O perfil político do país — com a Presidência onde ela é eleita pelo voto direto (`dados/presidencia129`). */
const politicaDo = (pais: string) => {
  const id = temPerfil(pais) ? pais : PAIS_PADRAO;
  const base = perfilDoPais(id).politica;
  let x = COM_PRESIDENCIA.get(base);
  if (!x) { const pres = cargoPresidencial(id); x = pres ? { ...base, cargos: { ...base.cargos, presidente: pres } } : base; COM_PRESIDENCIA.set(base, x); }
  return x;
};

/**
 * VIDA 12.9 · o calendário do CARGO no lugar, quando ele não segue o do país: a Presidência no ciclo dela (EUA: de
 * quatro em quatro anos, nunca no meio do mandato), o Senado dos EUA pela classe das cadeiras do estado, o Distrito de
 * Colúmbia sem senador nem governador. Um cargo sem regra própria cai em toda eleição do tipo dele.
 */
export function cargoNoCiclo(cargo: CargoEletivo, ano: number, pais = paisCorrente(), uf = ''): boolean {
  const c = ciclosDoCargo129(pais, cargo, uf);
  return !c || caiNoCiclo(ano, c);
}
const ufDaVida = (v: Vida) => municipio(v.moradia.municipioId).uf;

/** O modelo do cargo no país (o brasileiro, com os números do país). */
export function cargoNoPais(c: CargoEletivo, pais = paisCorrente()): ModeloCargo {
  const base = CARGOS[c];
  const x = politicaDo(pais).cargos[c];
  return x ? { ...base, anos: x.anos as 4 | 8, idade: x.idade } : base;
}
/** Os cargos que existem (e se elegem) no país. */
export const cargosDoPais = (pais = paisCorrente()): CargoEletivo[] => ORDEM_CARGOS.filter(c => !!politicaDo(pais).cargos[c]);
export const existeCargo = (c: CargoEletivo, pais = paisCorrente()) => !!politicaDo(pais).cargos[c];

export const nomeCargo = (v: Vida, c: CargoEletivo) => {
  const x = politicaDo(paisDaVida(v)).cargos[c];
  return x ? flex(ge(v), x.titulo[0], x.titulo[1]) : nomeOcupacao(v, ocupacao(c));
};

/* =============================================================== Calendário */

/** Os tipos de eleição que caem num ano (num país em que coincidem, os dois). */
export function tiposDeEleicao(ano: number, pais = paisCorrente()): ('municipal' | 'geral')[] {
  const { local, geral } = politicaDo(pais).eleicoes;
  // VIDA 25 · BUG-04: o ciclo vale para TRÁS do ano de referência também (as eleições de 1988, 1990... das vidas
  // históricas). Antes, `ano >= base`: no Brasil, nenhuma eleição existia antes de 2028 — e a candidatura de quem vivia
  // nas Eras históricas nunca tinha eleição a disputar. Fora do Brasil (só vidas de hoje), o ciclo de trás é abstração.
  const cai = ([base, cada]: [number, number]) => (((ano - base) % cada) + cada) % cada === 0;
  // VIDA 55: no Brasil, os anos em que o ciclo de quatro em quatro não valeu (docs/VIDA55-FONTES.md): de 1937 a 1944 não houve
  // eleição; a municipal de 1980 foi cancelada (os eleitos em 1976 ficaram até o fim de 1982) e a de 1982 valeu até 1988.
  if (pais === 'BR' && ano >= 1936 && ano <= 1944) return [];
  const municipal = pais === 'BR' && ano >= 1977 && ano <= 1987 ? ano === 1982 : cai(local);
  return [...(municipal ? ['municipal' as const] : []), ...(cai(geral) ? ['geral' as const] : [])];
}
/** VIDA 55: quanto dura o mandato que começa depois da eleição de `ano` (o municipal brasileiro vai até a eleição seguinte). */
function anosDoMandato55(cargo: CargoEletivo, anoEleicao: number, pais: string, anos: number): number {
  if (pais !== 'BR' || cargoNoPais(cargo).tipo !== 'municipal' || anoEleicao < 1976 || anoEleicao > 1987) return anos;
  for (let a = anoEleicao + 1; a < anoEleicao + 12; a++) if (tiposDeEleicao(a, pais).includes('municipal')) return a - anoEleicao;
  return anos;
}
export const tipoDeEleicao = (ano: number, pais = paisCorrente()): 'municipal' | 'geral' | undefined => {
  const t = tiposDeEleicao(ano, pais);
  return t.length > 1 ? 'geral' : t[0];
};

/** O mês da eleição do país (no Brasil, o primeiro domingo de outubro: mês 9). */
export const tDaEleicao = (ano: number, pais = paisCorrente()) => ano * 12 + politicaDo(pais).mes;
/** A posse: janeiro do ano seguinte quando a eleição é no fim do ano; dois meses depois, quando não. */
export const tDaPosse = (ano: number, pais = paisCorrente()) => { const m = politicaDo(pais).mes; return m >= 9 ? (ano + 1) * 12 : ano * 12 + m + 2; };
/** VIDA 14 · a eleição de DATA PRÓPRIA do cargo (Portugal: o PR em janeiro, posse em março), fora dos ciclos local e geral. */
export const eleicaoAvulsa = (c: CargoEletivo, pais = paisCorrente()) => eleicaoAvulsa129(pais, c);
export const tDaEleicaoDe = (c: CargoEletivo, ano: number, pais = paisCorrente()) => { const a = eleicaoAvulsa(c, pais); return a ? ano * 12 + a.mes : tDaEleicao(ano, pais); };
export const tDaPosseDe = (c: CargoEletivo, ano: number, pais = paisCorrente()) => { const a = eleicaoAvulsa(c, pais); return a ? ano * 12 + a.posse : tDaPosse(ano, pais); };

/** A próxima eleição (de um tipo, ou qualquer uma) a partir de um instante. */
export function proximaEleicao(t: number, tipo?: 'municipal' | 'geral', pais = paisCorrente()): { ano: number; tipo: 'municipal' | 'geral'; t: number } {
  let ano = anoDe(t);
  for (let k = 0; k < 40; k++, ano++) {
    const xs = tiposDeEleicao(ano, pais);
    const x = tipo ? xs.find(y => y === tipo) : (xs.length > 1 ? 'geral' : xs[0]);
    if (x && tDaEleicao(ano, pais) > t) return { ano, tipo: x, t: tDaEleicao(ano, pais) };
  }
  return { ano, tipo: tipo ?? 'geral', t: tDaEleicao(ano, pais) };
}

/** Há eleição nos próximos doze meses? (a janela de registrar candidatura dentro do ano vivido). */
export function eleicaoNaJanela(v: Vida): { ano: number; tipo: 'municipal' | 'geral'; t: number } | undefined {
  const e = proximaEleicao(v.t);
  return e.t <= v.t + 12 ? e : undefined;
}

/** Esta eleição encerra o mandato? (a posse que ela produz é o fim dele: a eleição de outubro do último ano). */
export const mandatoAcabaNaEleicao = (m: { tFim: number; cargo?: CargoEletivo }, anoEleicao: number) => m.tFim <= (m.cargo ? tDaPosseDe(m.cargo, anoEleicao) : tDaPosse(anoEleicao));

/**
 * O CALENDÁRIO DO MANDATO — a fonte única (pós-playtest): início, fim,
 * duração, o ano do mandato em curso, o último ano, a eleição que decide a
 * sucessão e a eleição na janela. O motor (a janela da candidatura, a
 * janela partidária, a reeleição), os textos (`pol_eleicao`, `pol_deixar`)
 * e a interface (`leituraPolitica`) leem daqui — nenhum deles conta anos
 * por conta própria.
 *
 * A posse é 1º de janeiro, então o mandato anda em ANOS CIVIS: o ano 1 é o
 * ano da posse; o último é o ano anterior a `tFim`. O tique do jogo é o
 * aniversário (pode cair em qualquer mês): o ano do mandato vem do ano
 * civil de `v.t`, nunca da idade nem de meses corridos desde o tique.
 * (O bug do playtest: a pergunta da eleição dizia "entra no último ano"
 * sempre que havia mandato — inclusive na eleição GERAL do meio do mandato
 * de prefeito, e no primeiro ano de quem faz aniversário depois de outubro.)
 */
export interface CalendarioDoMandato {
  cargo: CargoEletivo;
  tInicio: number;
  tFim: number;
  /** Duração em anos (4; senador, 8). */
  anos: number;
  /** O ano do mandato em curso, 1..anos (ano civil). */
  ano: number;
  /** Ano civil da posse e do último ano de exercício. */
  anoPosse: number;
  anoFinal: number;
  /** O ano civil de agora é o último do mandato. */
  ultimoAno: boolean;
  /** Meses até o fim (0 quando já passou). */
  mesesRestantes: number;
  /** A eleição que decide quem fica com o cargo depois (outubro do último ano). */
  eleicaoDoFim: { ano: number; t: number };
  /** A eleição dos próximos doze meses, se houver — e se é ela que encerra este mandato. */
  naJanela?: { ano: number; tipo: 'municipal' | 'geral'; t: number; encerra: boolean };
}

export function calendarioDoMandato(v: Vida, m = v.caminhos.politica?.mandato): CalendarioDoMandato | undefined {
  if (!m) return undefined;
  const anos = Math.max(1, Math.round((m.tFim - m.tInicio) / 12));
  const anoPosse = anoDe(m.tInicio);
  const anoFinal = anoDe(m.tFim) - 1;
  const ano = Math.min(anos, Math.max(1, anoDe(v.t) - anoPosse + 1));
  const e = eleicaoNaJanela(v);
  return {
    cargo: m.cargo, tInicio: m.tInicio, tFim: m.tFim, anos, ano, anoPosse, anoFinal,
    ultimoAno: anoDe(v.t) >= anoFinal,
    mesesRestantes: Math.max(0, m.tFim - v.t),
    eleicaoDoFim: eleicaoAvulsa(m.cargo, paisDaVida(v)) ? { ano: anoDe(m.tFim), t: tDaEleicaoDe(m.cargo, anoDe(m.tFim), paisDaVida(v)) } : { ano: anoFinal, t: tDaEleicao(anoFinal) },
    naJanela: e ? { ...e, encerra: mandatoAcabaNaEleicao(m, e.ano) } : undefined
  };
}

/** O nome público visto pelo eleitor (a notoriedade, pela metade): reconhecer o nome não é apoiar. */
export const nomePublico = (v: Vida) => (v.notoriedade?.valor ?? 0) * 0.5;

/* ========================================================= Fase e leitura */

export type FasePolitica = VidaPolitica['fase'] | 'fora';
export const fasePolitica = (v: Vida): FasePolitica => v.caminhos.politica?.fase ?? 'fora';
export const naPolitica = (v: Vida) => { const f = fasePolitica(v); return f !== 'fora' && f !== 'encerrada'; };
export const emMandato = (v: Vida) => fasePolitica(v) === 'mandato' && !!v.caminhos.politica?.mandato;

const palavraApoio = (x: number) => (x < 15 ? 'quase ninguém' : x < 35 ? 'um grupo pequeno' : x < 55 ? 'uma base de bairro' : x < 75 ? 'uma base sólida' : 'muita gente');
/**
 * A PRESENÇA POLÍTICA (`p.reputacao`, o capital político): quanto a pessoa é
 * conhecida COMO ATOR POLÍTICO — não quanto o público a conhece (isso é a
 * notoriedade, `notoriedade.leituraDoNome`). Um ex-jogador famoso pode ser
 * estreante aqui; as duas coisas aparecem juntas, sem se contradizer.
 */
const palavraReputacao = (x: number, g: Genero) => (x < 15 ? `${flex(g, 'estreante', 'estreante', 'estreante')} na política` : x < 35 ? 'presença no bairro' : x < 60 ? 'presença na cidade' : x < 80 ? 'nome político no estado' : 'figura pública da política');
/**
 * A base partidária: o lugar DENTRO do partido (anos de filiação, campanhas,
 * mandatos, trocas de legenda). Não é a base de eleitores (`apoio`) nem o
 * nome. Pesa quando o partido escolhe a cabeça de chapa (`podeConcorrer`).
 */
export function basePartidaria(v: Vida): number {
  const p = v.caminhos.politica;
  if (!p?.partido || p.tFiliacao === undefined) return 0;
  const anos = Math.max(0, (v.t - p.tFiliacao) / 12);
  const campanhas = p.historico.filter(h => h.partido === p.partido || !h.partido).length;
  const mandatos = p.historico.filter(h => h.resultado === 'eleito' || h.resultado === 'concluiu').length + (p.mandato ? 1 : 0);
  const trocas = (p.partidos ?? []).filter(x => x.tFim !== undefined).length;
  return Math.round(clamp(anos * 5 + campanhas * 8 + mandatos * 14 - trocas * 6 + (GANCHOS_POLITICA41.base?.(v) ?? 0)));
}
/** VIDA 41: o cargo na direção do partido soma na base partidária (preenchido por v41/politica). */
export const GANCHOS_POLITICA41: { base?: (v: Vida) => number } = {};
const palavraPartidaria = (x: number) => (x < 12 ? 'recém-chegado, sem lugar na direção' : x < 30 ? 'militância conhecida no diretório' : x < 55 ? 'voz na direção local' : 'peso na direção do partido');
const palavraAprovacao = (x: number) => (x < 25 ? 'reprovado nas ruas' : x < 42 ? 'desgastado' : x < 58 ? 'dividido' : x < 72 ? 'bem avaliado' : 'muito bem avaliado');

export interface LeituraPolitica {
  fase: FasePolitica;
  titulo: string;
  etapa?: string;
  reputacao: string;
  apoio: string;
  aprovacao?: string;
  prioridade?: string;
  partido?: string;
  horizonte?: string;
  historico: string[];
  /** O desgaste, em palavras (pesa na eleição). */
  desgaste?: string;
  /** A estrutura do partido nesta cidade (o diretório local). */
  estrutura?: string;
  /** Por que ganhou ou perdeu a última eleição (os fatores da apuração). */
  ultimaEleicao?: string;
  /** Como a próxima eleição estaria hoje, para o cargo mais provável. */
  perspectiva?: string;
  /** Os partidos por onde passou. */
  partidos?: string;
  /** O nome para o PÚBLICO (a notoriedade, a mesma leitura da tela Você) — separado da presença política. */
  publico?: string;
  /** O lugar dentro do partido (`basePartidaria`). */
  noPartido?: string;
  /** O escândalo que veio a público (quando há). */
  escandalo?: string;
}

export function leituraPolitica(v: Vida): LeituraPolitica | undefined {
  const base = leituraPoliticaBase(v);
  const p = v.caminhos.politica;
  if (!base || !p) return base;
  const ultima = [...p.historico].reverse().find(h => h.resultado === 'eleito' || h.resultado === 'derrotado');
  const e = eleicaoNaJanela(v) ?? proximaEleicao(v.t);
  const cargo = p.mandato && mandatoAcabaNaEleicao(p.mandato, e.ano) && cargoNoPais(p.mandato.cargo).tipo === e.tipo ? p.mandato.cargo : ORDEM_CARGOS.find(c => cargoNoPais(c).tipo === e.tipo && podeTentar(podeConcorrer(v, c, e.t)));
  const passados = (p.partidos ?? []).filter(x => x.tFim !== undefined);
  return {
    ...base,
    desgaste: `${p.desgaste < 15 ? 'pouco' : p.desgaste < 35 ? 'algum' : p.desgaste < 60 ? 'bastante' : 'muito'}${causasDoDesgaste(p).length ? ` — vem de ${causasDoDesgaste(p).map(x => x.texto).join('; ')}. Ajuda: ${causasDoDesgaste(p).map(x => x.ajuda).join('; ')}` : ''}`,
    estrutura: p.partido ? ['diretório grande na cidade', 'diretório médio na cidade', 'diretório pequeno na cidade'][v.fatos['pol_partido_porte'] ?? 1] : undefined,
    publico: leituraDoNome(v)?.frase ?? `${flex(ge(v), 'anônimo', 'anônima', 'anônime')} fora da política`,
    noPartido: p.partido && !p.indicacaoMilitar ? palavraPartidaria(basePartidaria(v)) : undefined,
    ultimaEleicao: ultima?.fatores ? `${anoDe(ultima.t)}, ${nomeCargo(v, ultima.cargo)}: ${explicarEleicao(v, ultima)}` : undefined,
    // VIDA 12.9: no meio de um mandato que não acaba nesta eleição, a perspectiva não oferece outro cargo (a presidenta não é
    // "vereadora em 2032").
    perspectiva: cargo && p.partido && !p.campanha && !p.posse && base.fase !== 'encerrada' && (!p.mandato || cargo === p.mandato.cargo) ? `${cap(nomeCargo(v, cargo))} em ${e.ano}: ${perspectiva(v, cargo, e.t)}` : undefined,
    partidos: passados.length ? `Antes: ${passados.map(x => `${partidoDe(x.sigla)?.chamado ?? x.sigla} (${anoDe(x.tInicio)}–${anoDe(x.tFim!)})`).join(', ')}.` : undefined,
    escandalo: p.escandalo && v.t - p.escandalo.t <= 72 ? `${p.escandalo.tipo === 'caso' ? 'O caso' : p.escandalo.tipo === 'prisao' ? 'A prisão' : 'O processo'} que veio a público em ${anoDe(p.escandalo.t)} ainda pesa${p.escandalo.resposta === 'desculpas' ? ', menos depois do pedido de desculpas' : p.escandalo.resposta === 'negou' ? ', e a negativa não ajudou' : ''}.` : undefined
  };
}

function leituraPoliticaBase(v: Vida): LeituraPolitica | undefined {
  const p = v.caminhos.politica;
  if (!p) return undefined;
  const g = ge(v);
  const hist = p.historico.slice(-4).reverse().map(h => `${anoDe(h.t)}: ${nomeCargo(v, h.cargo)} — ${h.resultado === 'eleito' ? flex(g, 'eleito', 'eleita', 'eleite') : h.resultado === 'derrotado' ? 'não se elegeu' : h.resultado === 'renunciou' ? 'renunciou' : h.resultado === 'cassado' ? 'mandato cassado' : 'mandato cumprido'}`);
  const rep = palavraReputacao(p.reputacao, g);
  const apoio = palavraApoio(p.apoio);
  const prio = p.prioridade ? NOME_PRIORIDADE[p.prioridade] : undefined;
  const e = eleicaoNaJanela(v);
  const prox = proximaEleicao(v.t);
  if (p.fase === 'mandato' && p.mandato) {
    const m = p.mandato;
    const cal = calendarioDoMandato(v, m)!;
    return { fase: p.fase, titulo: `${cap(nomeCargo(v, m.cargo))}${p.consecutivos >= 2 && cargoNoPais(m.cargo).executivo ? ', segundo mandato' : ''}`, etapa: `${cal.ultimoAno ? `Último ano do mandato (${cal.anos} de ${cal.anos})` : `Ano ${cal.ano} de ${cal.anos} do mandato`} · ${cal.anoPosse}–${cal.anoFinal}`, reputacao: rep, apoio, aprovacao: palavraAprovacao(m.aprovacao), prioridade: prio, partido: nomeCompletoPartido(p.partido), horizonte: horizonteDoMandato(v), historico: hist };
  }
  if (p.fase === 'eleito' && p.posse) return { fase: p.fase, titulo: `${cap(flex(g, 'Eleito', 'Eleita', 'Eleite'))} ${nomeCargo(v, p.posse.cargo)}`, etapa: `Posse em ${anoDe(p.posse.t)}`, reputacao: rep, apoio, prioridade: prio, partido: nomeCompletoPartido(p.partido), historico: hist };
  if (p.fase === 'candidato' && p.campanha) return { fase: p.fase, titulo: `${flex(g, 'Candidato', 'Candidata', 'Candidate')} a ${nomeCargo(v, p.campanha.cargo)}`, etapa: `Eleição em ${MESES[politicaDo(paisDaVida(v)).mes]} de ${anoDe(p.campanha.tEleicao)}`, reputacao: rep, apoio, prioridade: prio, partido: nomeCompletoPartido(p.partido), horizonte: 'A campanha está na rua. Agora, é a apuração.', historico: hist };
  if (p.fase === 'encerrada') return { fase: p.fase, titulo: 'Fora da vida pública', etapa: p.tFim ? `Desde ${anoDe(p.tFim)}` : undefined, reputacao: rep, apoio, historico: hist };
  const derrotado = p.historico[p.historico.length - 1]?.resultado === 'derrotado';
  const titulo = p.indicacaoMilitar && p.partido && p.fase === 'filiado' ? `Com a indicação ${doPartido(p.partido)}` : p.fase === 'entre_mandatos' ? (derrotado ? 'Depois da derrota' : 'Entre mandatos') : p.fase === 'filiado' ? `${flex(g, 'Filiado', 'Filiada', 'Filiade')} ${aoPartido(p.partido)}` : 'Envolvido na vida da cidade'.replace('Envolvido', flex(g, 'Envolvido', 'Envolvida', 'Envolvide'));
  const horizonte = !p.partido && militarDaAtiva(v) ? `Militar da ativa não se filia a partido${politicaDo(paisDaVida(v)).partidosReais ? ' (CF, art. 142, §3º, V)' : ''}, mas pode ser candidato: um partido precisa escolher você em convenção. Com menos de dez anos de serviço, candidatar-se é deixar a ativa; com mais, você fica agregado e, se eleito, passa à inatividade (CF, art. 14, §8º).`
    : !p.partido ? 'Sem partido, não há candidatura: a filiação precisa de seis meses antes da eleição. Filiar-se está entre as ações acima.'
      : p.indicacaoMilitar && !militarDaAtiva(v) ? 'Fora da ativa, a indicação de militar não vale mais: para a próxima eleição, é preciso filiar-se.' : e ? `Eleição ${e.tipo === 'municipal' ? 'municipal' : 'geral'} em ${MESES[politicaDo(paisDaVida(v)).mes]} de ${e.ano}: é agora ou na próxima.` : `A próxima eleição ${prox.tipo === 'municipal' ? 'municipal' : 'geral'} é em ${prox.ano}.`;
  return { fase: p.fase, titulo, reputacao: rep, apoio, prioridade: prio, partido: nomeCompletoPartido(p.partido), horizonte, historico: hist };
}

function horizonteDoMandato(v: Vida): string {
  const p = v.caminhos.politica!;
  const m = p.mandato!;
  const c = cargoNoPais(m.cargo);
  const cal = calendarioDoMandato(v, m)!;
  // O fim à vista: o último ano, ou a eleição que encerra o mandato já na janela (o aniversário pode cair antes de janeiro).
  const fim = cal.ultimoAno ? 'Último ano' : cal.naJanela?.encerra ? `O mandato vai até o fim de ${cal.anoFinal}` : undefined;
  const pres = m.cargo === 'presidente' ? PRESIDENCIA.horizonte?.(v) : undefined;
  if (pres) return pres;
  if (c.executivo && p.consecutivos >= 2) return fim ? `${fim}: reeleição, só depois de um mandato de intervalo. Outro cargo, ou a vida fora.` : 'Segundo mandato: não há terceiro seguido.';
  if (fim) return `${fim}: reeleição, outro cargo ou voltar para a vida de antes.`;
  if (cal.naJanela) return `O mandato vai até ${cal.anoFinal}; a eleição ${cal.naJanela.tipo === 'municipal' ? 'municipal' : 'geral'} de ${cal.naJanela.ano} é para outros cargos${c.executivo ? ' (disputar é renunciar seis meses antes)' : ' (dá para disputar sem largar a cadeira)'}.`;
  return m.aprovacao < 42 ? 'A aprovação caiu: sem recuperar, a reeleição fica difícil.' : 'O mandato segue; a próxima eleição vai medir o que foi feito.';
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ========================================================== Elegibilidade */

/** Fim da pena mais recente (Ficha Limpa conta a inelegibilidade até oito anos depois). */
function inelegivelAte(v: Vida): number | undefined {
  const j = v.justica;
  let fim: number | undefined;
  for (const a of j?.antecedentes ?? []) {
    if (a.desfecho !== 'prisao' && a.desfecho !== 'alternativa') continue;
    const f = a.t + Math.round((a.anos ?? 1) * 12);
    fim = Math.max(fim ?? 0, f + 96);
  }
  const pol = v.caminhos.politica?.inelegivelAte;
  if (pol) fim = Math.max(fim ?? 0, pol);
  return fim;
}

/** Pode registrar candidatura a este cargo na eleição de `tEleicao`? Nada institucionalmente impossível passa. */
export function podeConcorrer(v: Vida, cargo: CargoEletivo, tEleicao: number): Veredito {
  const c = cargoNoPais(cargo);
  const ano = Math.floor(tEleicao / 12);
  const p = v.caminhos.politica;
  if (!existeCargo(cargo, paisDaVida(v))) return bloqueio('impossivel', `${cap(noPais(paisDaVida(v)))} não há esse cargo eletivo.`);
  // VIDA 14: o cargo de eleição avulsa (o PR português) só se disputa na data própria dele, nunca na eleição geral.
  const avulsa = eleicaoAvulsa(cargo, paisDaVida(v));
  if (avulsa ? tEleicao !== tDaEleicaoDe(cargo, ano, paisDaVida(v)) : !tiposDeEleicao(ano).includes(c.tipo)) return bloqueio('impossivel', avulsa ? `A eleição para ${nomeCargo(v, cargo)} tem data própria (em ${MESES[avulsa.mes]}), fora das outras eleições.` : c.tipo === 'municipal' ? 'Esse cargo é da eleição municipal.' : 'Esse cargo é da eleição geral.');
  if (!cargoNoCiclo(cargo, ano, paisDaVida(v), ufDaVida(v))) return bloqueio('impossivel', cargo === 'presidente' ? 'A eleição presidencial não cai neste ano.' : 'Nesta eleição, esse cargo não está em disputa aqui.');
  const quando = cargo === 'vereador' ? ano * 12 + 7 : tDaPosseDe(cargo, ano, paisDaVida(v));
  if (idadeEm(v.eu.tNasc, quando) < c.idade) return bloqueio('ilegal', `A Constituição exige ${c.idade} anos para ${nomeCargo(v, cargo)} (${cargo === 'vereador' ? 'no registro' : 'na posse'}).`);
  if (v.justica?.prisao) return bloqueio('ilegal', 'Preso não se candidata.');
  // Disputar eleição é direito de quem tem a NACIONALIDADE do país (a residência não basta): `mundo/vida`.
  if (!temNacionalidade(v, paisDaVida(v))) return bloqueio('ilegal', `Para disputar uma eleição ${noPais(paisDaVida(v))}, é preciso ter a nacionalidade ${gentilico(paisDaVida(v), true)}.`);
  // ERAS v4: quem a época não deixava concorrer (a lei, a instituição) — com o motivo.
  const epoca = epocaNaPolitica(v, cargo).bloqueio?.barreira;
  if (epoca) return bloqueio(epoca.natureza === 'lei' ? 'ilegal' : 'requisito', epoca.texto);
  const inel = inelegivelAte(v);
  if (inel && inel > tEleicao) return bloqueio('ilegal', `Inelegível até ${anoDe(inel)}${politicaDo(paisDaVida(v)).partidosReais && !(v.era && anoDe(v.t) < 2010) ? ' (Lei da Ficha Limpa)' : ', pela condenação'}.`);
  const m = v.caminhos.militar;
  if (m && v.trabalho.atual?.contrato === 'militar' && m.quadro === 'temporario' && v.t - m.tIngresso < 12) return bloqueio('ilegal', 'Durante o serviço militar obrigatório, conscrito não se candidata.');
  if (cargo === 'presidente') { const x = PRESIDENCIA.elegivel?.(v, tEleicao); if (x) return x; }
  // Militar da ativa: elegível sem filiação — a escolha em convenção supre (TSE, Res. 21.608/2004, art. 14, §1º).
  const naAtiva = militarDaAtiva(v);
  if (p?.partido && p.indicacaoMilitar && !naAtiva) return bloqueio('requisito', 'Fora da ativa, a indicação de militar não vale mais: para disputar, é preciso filiar-se, seis meses antes da eleição.');
  if (!p?.partido || (p.tFiliacao === undefined && !p.indicacaoMilitar)) return bloqueio('requisito', naAtiva ? 'Militar da ativa não se filia, mas pode ser candidato: é preciso que um partido escolha você em convenção.' : `Sem filiação a um partido, não há candidatura ${noPais(paisDaVida(v))}.`);
  if (!p.indicacaoMilitar && tEleicao - (p.tFiliacao ?? tEleicao) < 6) return bloqueio('requisito', 'A filiação precisa ter pelo menos seis meses antes da eleição.');
  const chegou = v.fatos['chegou_cidade'];
  if (chegou !== undefined && tEleicao - chegou < 6 && c.escopo !== 'pais' && (c.escopo === 'municipio' || v.fatos['chegou_uf'] === chegou)) return bloqueio('requisito', 'O domicílio eleitoral precisa ter pelo menos seis meses na circunscrição.');
  const mand = p.mandato;
  // ERAS v2: as regras eleitorais da época (reeleição antes da EC 16/1997; a volta da eleição direta para presidente).
  { const x = regraEleitoralDaEpoca(v, cargo, ano, !!mand && p.fase === 'mandato' && mand.cargo === cargo); if (x) return bloqueio('ilegal', x); }
  if (mand && p.fase === 'mandato') {
    if (mand.cargo === cargo && c.executivo && p.consecutivos >= 2) return bloqueio('ilegal', 'Para prefeito e governador, só uma reeleição seguida.');
    if (!mandatoAcabaNaEleicao(mand, ano) && mand.cargo === cargo) return bloqueio('impossivel', 'O mandato atual ainda não termina nessa eleição.');
    if (cargoNoPais(mand.cargo).executivo && mand.cargo !== cargo) return { grau: 'irregular', motivo: `Para disputar outro cargo, é preciso renunciar ao mandato de ${nomeCargo(v, mand.cargo)} seis meses antes.` };
  }
  if (cargo === 'presidente') return PRESIDENCIA.forca?.(v, tEleicao) ?? PERMITIDO;
  if (cargo === 'prefeito' && p.apoio < (v.fatos['pol_partido_porte'] === 2 ? 10 : 18)) return { grau: 'improvavel', chance: 0.1, motivo: 'Para prefeito, sem base nenhuma, o partido nem lança o nome.' };
  if ((cargo === 'governador' || cargo === 'senador') && Math.max(p.reputacao, nomePublico(v)) < 40) return { grau: 'improvavel', chance: 0.05, motivo: 'Para um cargo do estado inteiro, é preciso ser conhecido no estado inteiro.' };
  // A cabeça de chapa é escolha do partido: quem chegou ontem raramente é escolhido — por mais famoso que seja.
  if ((cargo === 'governador' || cargo === 'senador' || cargo === 'prefeito') && !p.indicacaoMilitar && basePartidaria(v) < (cargo === 'prefeito' ? 8 : 20)) return { grau: 'improvavel', chance: 0.08, motivo: 'O partido não entrega a cabeça de chapa a quem acabou de chegar: falta lugar dentro dele (anos de filiação, campanhas, mandato).' };
  return PERMITIDO;
}

/** Os cargos da próxima eleição na janela, com o veredito de cada um. */
export function cargosDaEleicao(v: Vida): { cargo: CargoEletivo; veredito: Veredito }[] {
  const e = eleicaoNaJanela(v);
  if (!e) return [];
  const tipos = tiposDeEleicao(e.ano);
  return cargosDoPais(paisDaVida(v)).filter(c => tipos.includes(cargoNoPais(c).tipo) && !eleicaoAvulsa(c, paisDaVida(v)) && cargoNoCiclo(c, e.ano, paisDaVida(v), ufDaVida(v))).map(cargo => ({ cargo, veredito: podeConcorrer(v, cargo, e.t) }));
}

/* ==================================================================== Portas */

export const ORIGENS: VidaPolitica['origem'][] = ['comunidade', 'estudantil', 'sindicato', 'causa', 'notoriedade', 'empresario', 'servidor', 'convite', 'decisao'];

/** De onde a política poderia chegar nesta vida (peso de cada porta). */
export function portasDaPolitica(v: Vida): { origem: VidaPolitica['origem']; peso: number }[] {
  const i = idade(v);
  const out: { origem: VidaPolitica['origem']; peso: number }[] = [];
  const rot = (id: string) => v.rotinas.some(r => r.id === id);
  // (FIX pós-REWORK 2: ir à igreja não é trabalho comunitário. A porta do bairro pede envolvimento de verdade —
  // voluntariado, liderança, gente que já resolve coisas — e pesa mais quando há as duas coisas.)
  const comunidade = habilidade(v, 'comunidade');
  const lideranca = habilidade(v, 'lideranca');
  const voluntario = v.rotinas.find(r => r.id === 'voluntariado');
  // A extensão universitária é trabalho comunitário de verdade (anos de vivência contam como voluntariado).
  const extensao = (v.educacao.vivencias ?? []).filter(x => x.tipo === 'extensao').reduce((s, x) => s + x.anos, 0);
  const anosVoluntario = (voluntario ? (v.t - voluntario.tInicio) / 12 : 0) + extensao;
  if (i >= 18 && (anosVoluntario >= 2 || comunidade >= 45 || (lideranca >= 45 && rot('igreja')))) out.push({ origem: 'comunidade', peso: (anosVoluntario >= 2 ? 2 : 0.5) + (comunidade >= 45 ? 1 : 0) + (lideranca >= 45 ? 0.5 : 0) });
  // Representação estudantil (grêmio, centro acadêmico): uma semente — não um destino (REWORK 3: a vivência fica, e conta até os 30).
  const representou = rot('gremio') || rot('centro_academico') || temFato(v, 'gremio_eleito') || (v.educacao.vivencias ?? []).some(x => (x.tipo === 'gremio' || x.tipo === 'centro_academico') && x.anos >= 2);
  if (i >= 16 && i <= 30 && representou && lideranca >= 35) out.push({ origem: 'estudantil', peso: i <= 26 ? 2 : 1 });
  const e = v.trabalho.atual;
  if (e && (e.contrato === 'clt' || e.contrato === 'servidor') && (v.trabalho.experiencia[ocupacao(e.ocupacaoId).trilha] ?? 0) >= 96 && v.personalidade.tracos.sociabilidade > 15 && lideranca >= 25) out.push({ origem: 'sindicato', peso: 1 });
  if (i >= 20 && v.luto.some(l => l.peso >= 60 && v.t - l.t <= 36) && v.personalidade.tracos.coragem > 10) out.push({ origem: 'causa', peso: 1 });
  // Nome conhecido de verdade (a notoriedade do motor), não "anos de profissão".
  if (i >= 25 && (v.notoriedade?.valor ?? 0) >= 30) out.push({ origem: 'notoriedade', peso: 1 + (v.notoriedade!.valor - 30) / 25 });
  const n = v.caminhos.negocio;
  if (n && n.estado === 'firme' && (n.reputacao ?? 0) >= 65 && (n.porte ?? 1) >= 2) out.push({ origem: 'empresario', peso: 1.2 });
  if (e && (e.contrato === 'servidor' || e.contrato === 'militar') && (v.t - e.tInicio) / 12 >= 10 && (lideranca >= 30 || v.personalidade.tracos.sociabilidade > 20)) out.push({ origem: 'servidor', peso: 0.5 });
  return out;
}

/** Reputação e apoio com que cada porta começa. */
const COMECO: Record<VidaPolitica['origem'], { reputacao: number; apoio: number }> = {
  comunidade: { reputacao: 12, apoio: 16 }, estudantil: { reputacao: 8, apoio: 10 }, sindicato: { reputacao: 14, apoio: 18 }, causa: { reputacao: 14, apoio: 10 },
  notoriedade: { reputacao: 14, apoio: 8 }, empresario: { reputacao: 24, apoio: 10 }, servidor: { reputacao: 14, apoio: 12 }, convite: { reputacao: 10, apoio: 8 }, decisao: { reputacao: 5, apoio: 4 }
};

export function entrarNaPolitica(v: Vida, origem: VidaPolitica['origem'], forca = 1): VidaPolitica {
  const c = COMECO[origem];
  const antiga = v.caminhos.politica;
  // Quem já passou pela política volta com o nome que tinha.
  const p: VidaPolitica = {
    fase: antiga?.partido ? 'filiado' : 'envolvido', tInicio: v.t, origem,
    partido: antiga?.partido, tFiliacao: antiga?.tFiliacao, indicacaoMilitar: antiga?.indicacaoMilitar,
    reputacao: Math.round(Math.max(antiga?.reputacao ?? 0, c.reputacao * forca)), apoio: Math.round(Math.max((antiga?.apoio ?? 0) * 0.6, c.apoio * forca)),
    desgaste: Math.round((antiga?.desgaste ?? 0) * 0.5), consecutivos: 0, historico: antiga?.historico ?? [],
    // O que é registro não se apaga com a volta: os partidos por onde passou, o escândalo, a inelegibilidade.
    partidos: antiga?.partidos, escandalo: antiga?.escandalo, inelegivelAte: antiga?.inelegivelAte
  };
  v.caminhos.politica = p;
  marcar(v, 'politica', antiga ? `Voltou à vida política, aos ${idade(v)}.` : `Entrou na vida política, aos ${idade(v)}.`, 2);
  return p;
}

/**
 * Preso não exerce mandato. A condenação criminal suspende os direitos
 * políticos (CF, art. 15, III) e leva à perda do mandato; a prisão
 * preventiva afasta do cargo. No jogo, simplificado: o mandato acaba, e o
 * nome fica marcado.
 */
export function perderMandatoPorPrisao(v: Vida, motivo: 'preventiva' | 'pena'): void {
  const p = v.caminhos.politica;
  if (!p) return;
  p.campanha = undefined;
  p.posse = undefined;
  desgastar(p, 30, 'escandalo');
  p.apoio = clamp(p.apoio - 20);
  const m = p.mandato;
  if (!m) return;
  p.historico.push({ t: v.t, cargo: m.cargo, resultado: 'cassado', partido: p.partido });
  p.mandato = undefined;
  p.consecutivos = 0;
  p.fase = 'entre_mandatos';
  if (v.trabalho.atual?.contrato === 'eletivo') encerrarEmprego(v, 'perda do mandato');
  const texto = motivo === 'pena' ? `Com a condenação, perdeu o mandato de ${nomeCargo(v, m.cargo)}.` : `${flex(ge(v), 'Preso', 'Presa', 'Prese')} preventivamente, ${flex(ge(v), 'foi afastado', 'foi afastada', 'foi afastade')} do mandato de ${nomeCargo(v, m.cargo)} — e não voltou.`;
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
  marcar(v, 'fim_politica', texto, 3);
}

/* ======================================================= Troca de partido */

/**
 * O que a lei diz sobre sair do partido AGORA (Lei 9.096/95, art. 22-A;
 * CF, art. 17, §6º; Súmula TSE 67 / STF, ADI 5.081):
 *  - sem mandato: livre (a filiação nova precisa de seis meses antes da
 *    eleição para valer a candidatura — Lei 9.504/97, art. 9º);
 *  - mandato majoritário (prefeito, governador, senador): o mandato é de
 *    quem foi eleito, não se perde por trocar;
 *  - mandato proporcional (vereador, deputados): o mandato é do partido.
 *    Trocar só é seguro na janela partidária — os 30 dias que terminam seis
 *    meses antes da eleição, no fim do mandato. Fora dela, o partido pode
 *    pedir o mandato na Justiça Eleitoral. (No jogo, a janela é o último
 *    ano antes da eleição que encerra o mandato.)
 */
export function regraDaTroca(v: Vida): { como: 'janela' | 'fora_da_janela' | 'majoritario' | 'sem_mandato'; texto: string } {
  const p = v.caminhos.politica;
  const m = p?.fase === 'mandato' ? p.mandato : undefined;
  // Eleito e ainda sem posse: o mandato que vai começar já é do partido pelo qual se elegeu.
  const posse = p?.posse;
  if (!m && !posse) return { como: 'sem_mandato', texto: 'Sem mandato, a troca é livre.' };
  const majoritario = (c: CargoEletivo) => c === 'prefeito' || c === 'governador' || c === 'senador';
  if (posse && !majoritario(posse.cargo)) return { como: 'fora_da_janela', texto: `Eleito para ${nomeCargo(v, posse.cargo)}, o mandato que vai começar pertence ao partido pelo qual se elegeu: trocando agora, ele pode pedir o cargo na Justiça Eleitoral.` };
  if (!m) return { como: 'majoritario', texto: `Mandato de ${nomeCargo(v, posse!.cargo)} é de quem foi eleito: trocar de partido não tira o cargo.` };
  if (majoritario(m.cargo)) return { como: 'majoritario', texto: `Mandato de ${nomeCargo(v, m.cargo)} é de quem foi eleito: trocar de partido não tira o cargo.` };
  if (calendarioDoMandato(v, m)?.naJanela?.encerra) return { como: 'janela', texto: 'É a janela partidária do fim do mandato: dá para trocar sem perder o cargo.' };
  return { como: 'fora_da_janela', texto: `Fora da janela partidária, o mandato de ${nomeCargo(v, m.cargo)} pertence ao partido: ele pode pedir o cargo na Justiça Eleitoral.` };
}

/** Chance de o partido de antes levar o mandato na Justiça (fora da janela, sem justa causa). */
export const RISCO_FORA_DA_JANELA = 0.6;

/**
 * Trocar de partido (ou só sair, com `nova` ausente). Tem consequência: quem
 * votava pela legenda estranha, a relação com o partido de antes esfria, e a
 * filiação nova conta do zero para os seis meses da candidatura.
 */
export function trocarDePartido(v: Vida, r: Rng, nova: string | undefined, porte: number): string {
  const p = v.caminhos.politica!;
  const antes = p.partido;
  const regra = regraDaTroca(v);
  // VIDA 14: a justa causa (expulsão, fusão, perseguição interna) protege o mandato; a troca em série custa mais.
  const j = PRESIDENCIA.trocou?.(v, antes, nova);
  p.partidos ??= antes ? [{ sigla: antes, tInicio: p.tFiliacao ?? p.tInicio }] : [];
  const aberto = p.partidos.find(x => x.sigla === antes && x.tFim === undefined);
  if (aberto) { aberto.tFim = v.t; aberto.como = j?.justa ? 'justa_causa' : regra.como; }
  p.partido = nova;
  p.tFiliacao = nova ? v.t : undefined;
  if (nova) { p.partidos.push({ sigla: nova, tInicio: v.t }); v.fatos['pol_partido_porte'] = porte; }
  else delete v.fatos['pol_partido_porte'];
  p.apoio = Math.round(clamp(p.apoio - (3 + p.apoio * 0.1)));
  desgastar(p, 4, 'partido');
  v.anoAtual.acoes.push('pol_troca');
  const al = aliado(v);
  if (al && v.vinculos[al.id]) { v.vinculos[al.id].proximidade = clamp(v.vinculos[al.id].proximidade - 12); lembrarCom(v, al.id, `Você saiu ${doPartido(antes)}.`, 'distancia', 2); }
  if (p.fase === 'filiado' && !nova) p.fase = 'envolvido';
  const texto = `Desfiliou-se ${doPartido(antes)}.`;
  escrever(v, { texto: nova ? `Deixou ${oPartido(antes)} e filiou-se ${aoPartido(nova)}.` : texto, relevancia: p.mandato ? 'marco' : 'biografia', tema: 'trabalho', escolha: true });
  marcar(v, 'politica', nova ? `Trocou de partido: ${partidoDe(antes)?.chamado ?? antes} → ${partidoDe(nova)?.chamado ?? nova}.` : `Saiu ${doPartido(antes)}.`, 2);
  // Fora da janela, o partido de antes pode ir à Justiça pelo mandato proporcional.
  if (regra.como === 'fora_da_janela' && !j?.justa && (p.mandato || p.posse) && r.chance(RISCO_FORA_DA_JANELA)) {
    // Perde a cadeira que exerce e a que ia assumir (a do partido de antes).
    const m = p.mandato ?? p.posse!;
    p.historico.push({ t: v.t, cargo: m.cargo, resultado: 'cassado', partido: antes });
    p.mandato = undefined;
    p.posse = undefined;
    p.consecutivos = 0;
    if (v.trabalho.atual?.contrato === 'eletivo') encerrarEmprego(v, 'perda do mandato por infidelidade partidária');
    p.fase = 'entre_mandatos';
    const t2 = `${cap(oPartido(antes))} pediu o mandato na Justiça Eleitoral, e levou: fora da janela partidária, a cadeira de ${nomeCargo(v, m.cargo)} era do partido.`;
    escrever(v, { texto: t2, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
    marcar(v, 'derrota', t2, 3);
    abalar(v, 'a perda do mandato', -10, 10);
    voltarAoTrabalho(v, 'depois de perder o mandato');
    return t2;
  }
  const e = eleicaoNaJanela(v);
  const seis = e && nova && e.t - v.t < 6 ? ` A filiação nova tem menos de seis meses até a eleição de ${e.ano}: esta, não dá para disputar ${peloPartido(nova)}.` : '';
  const mais = j?.texto ? ` ${j.texto}` : '';
  return nova ? `Agora ${peloPartido(nova).replace(/^pel[oa] /, x => (x === 'pela ' ? 'na ' : 'no '))}. Quem votava pela legenda estranhou; parte da base ficou para trás.${seis}${mais}` : `Sem partido, por enquanto: sem partido, não há candidatura.${mais}`;
}

/* ============================================================== Campanha */

/** Quanto custa uma campanha que se paga do bolso, por cargo (reais de hoje). */
export function custoDeCampanha(v: Vida, cargo: CargoEletivo): number {
  const base = { vereador: 8000, prefeito: 45000, deputado_estadual: 60000, deputado_federal: 110000, senador: 180000, governador: 220000, presidente: 900000 }[cargo];
  const porte = municipio(v.moradia.municipioId).perfil;
  const f = cargo === 'vereador' || cargo === 'prefeito' ? (porte === 'metropole' ? 2.2 : porte === 'capital' ? 1.6 : porte === 'metropolitana' ? 1.2 : 0.7) : 1;
  return Math.round(base * f / 1000) * 1000;
}

/** Registrar a candidatura: a vida entra em campanha (e o trabalho sente). */
export function registrarCandidatura(v: Vida, cargo: CargoEletivo, tEleicao: number): void {
  const p = v.caminhos.politica!;
  const e = v.trabalho.atual;
  // Quem governa e disputa outro cargo renuncia seis meses antes.
  if (p.fase === 'mandato' && p.mandato && cargoNoPais(p.mandato.cargo).executivo && p.mandato.cargo !== cargo) renunciar(v, 'para disputar outro cargo');
  // Farda: menos de dez anos, deixa a ativa; mais, fica agregado.
  // Farda (Forças, PM, bombeiros — CF, art. 14, §8º; art. 42, §1º): menos de dez anos de serviço, deixa a ativa; mais, fica agregado.
  const dasForcas = !!e && !!v.caminhos.militar && eDasForcas(ocupacao(e.ocupacaoId));
  const anosFarda = dasForcas ? (v.t - v.caminhos.militar!.tIngresso) / 12 : anosDeServicoMilitar(v);
  if (e?.contrato === 'militar' && anosFarda < 10) {
    if (dasForcas) { const ind = sairDasForcas(v); if (ind) pagar(v, Math.min(ind, disponivel(v))); }
    else encerrarEmprego(v, 'afastamento para disputar eleição');
    escrever(v, { texto: 'Para se candidatar, deixou a farda: com menos de dez anos de serviço, a lei manda sair da ativa.', relevancia: 'marco', tema: 'trabalho' });
  } else if (e?.contrato === 'militar') v.fatos['pol_agregado'] = v.t;
  else if (e?.contrato === 'servidor') escrever(v, { texto: 'Afastou-se do cargo público três meses antes da eleição, como a lei pede.', relevancia: 'cotidiano', tema: 'trabalho' });
  else if (e && e.clientela !== undefined && e.contrato !== 'eletivo') e.clientela = clamp(e.clientela - 8);
  p.fase = p.fase === 'mandato' ? 'mandato' : 'candidato';
  p.campanha = { cargo, tEleicao, gasto: 0, nota: 0, etapa: 1 };
  escrever(v, { texto: `Registrou candidatura a ${nomeCargo(v, cargo)} ${peloPartido(p.partido)}, para a eleição de ${anoDe(tEleicao)}.`, relevancia: p.historico.length ? 'biografia' : 'marco', tema: 'trabalho', escolha: true });
  marcar(v, 'candidatura', `${cap(flex(ge(v), 'candidato', 'candidata', 'candidate'))} a ${nomeCargo(v, cargo)}, aos ${idade(v)}.`, 2);
  if (cargo === 'presidente') PRESIDENCIA.registrar?.(v);
}

/**
 * O que decide uma eleição, fator por fator — a MESMA lista que a conta usa
 * e que a explicação lê. Nada é narrado depois do resultado que não esteja
 * aqui: se o texto diz "a disputa numa metrópole pesou", é porque este
 * número pesou.
 */
export interface FatorEleitoral { id: IdFator; valor: number }
export type IdFator = 'base' | 'nome' | 'campanha' | 'desgaste' | 'mandato' | 'segundo_mandato' | 'experiencia' | 'partido' | 'crise' | 'mare' | 'disputa' | 'escandalo' | 'troca' | 'aliancas' | 'promessas' | 'rompimento' | 'epoca';

export function fatoresDaEleicao(v: Vida, cargo: CargoEletivo, tEleicao: number, notaSuposta?: number): { fatores: FatorEleitoral[]; x: number; chance: number } {
  const p = v.caminhos.politica!;
  const c = p.campanha;
  const f: FatorEleitoral[] = [];
  const add = (id: IdFator, valor: number) => { if (Math.abs(valor) >= 0.05) f.push({ id, valor: Math.round(valor * 10) / 10 }); };
  // A trajetória pesa mais que a campanha: base, nome (no alcance do cargo) e o que o mandato mostrou.
  // O nome que o eleitor reconhece: a presença política OU o nome público (a notoriedade, pela metade — reconhecer
  // não é apoiar: a base é outra conta). O ex-jogador famoso tem nome; base, não necessariamente.
  const nome = Math.max(cargoNoPais(cargo).escopo === 'municipio' ? Math.min(p.reputacao, 60) : p.reputacao, nomePublico(v));
  add('base', p.apoio * 0.45);
  add('nome', nome * 0.22);
  add('campanha', (c?.nota ?? notaSuposta ?? 0) * 0.5);
  add('desgaste', -p.desgaste * 0.2);
  if (p.mandato?.cargo === cargo) {
    add('mandato', (p.mandato.aprovacao - 50) * 0.4);
    add('segundo_mandato', -Math.max(0, p.consecutivos - 1) * 3);
  }
  if (p.historico.some(h => h.resultado === 'derrotado')) add('experiencia', 3);
  // A estrutura do partido NESTA cidade (o diretório local): o grande tem gente e tempo de TV; o pequeno, pouco.
  add('partido', [3, 1, -2][v.fatos['pol_partido_porte'] ?? 1] ?? 0);
  if (cargoNoPais(cargo).executivo && p.mandato?.cargo === cargo && v.economia?.fase === 'crise') add('crise', -8);
  // Um escândalo que veio a público: pesa menos com o tempo — e menos para quem pediu desculpas.
  const esc = p.escandalo;
  if (esc && tEleicao - esc.t <= 72) {
    const base = esc.tipo === 'prisao' ? 16 : esc.tipo === 'processo' || esc.tipo === 'ilicito' ? 12 : 8;
    const resposta = esc.resposta === 'desculpas' ? 0.55 : esc.resposta === 'negou' ? 1.15 : 1;
    add('escandalo', -base * resposta * (1 - (tEleicao - esc.t) / 96));
  }
  // Partido novo: parte do eleitor votava na legenda, e desconfia de quem troca.
  const ultimaTroca = (p.partidos ?? []).filter(x => x.tFim !== undefined).sort((a, b) => b.tFim! - a.tFim!)[0];
  // VIDA 14: a troca em série (sem justa causa) pesa mais — duas legendas trocadas em oito anos já viram "vira-casaca".
  const serie = (p.partidos ?? []).filter(x => x.tFim !== undefined && x.como !== 'justa_causa' && tEleicao - x.tFim <= 96).length;
  if (ultimaTroca && ultimaTroca.como !== 'justa_causa' && tEleicao - ultimaTroca.tFim! <= 30) add('troca', -3 - 2 * Math.max(0, serie - 1));
  else if (serie >= 2) add('troca', -2 * (serie - 1));
  // REWORK 11.5 · POL-05: as alianças de confiança, as promessas cobradas e o rompimento recente (`aliancas`).
  const al = fatorDasAliancas(p, tEleicao);
  add('aliancas', al.aliancas);
  add('promessas', al.promessas);
  add('rompimento', al.rompimento);
  // O mundo, não o jogador: a maré do partido naquela eleição, naquela cidade.
  add('mare', sorteDoPartido(v, Math.floor(tEleicao / 12)));
  add('disputa', -dificuldade(v, cargo));
  // ERAS v4: o que a época fazia com esta candidatura (o eleitorado que não podia votar, o costume) — `sociedade4`.
  const epoca = epocaNaPolitica(v, cargo).fator;
  if (epoca < 1) add('epoca', -20 * (1 - epoca));
  const x = f.reduce((s, k) => s + k.valor, 0);
  // A escala da incerteza: nem base enorme garante, nem base pequena condena de antemão.
  return { fatores: f, x, chance: 1 / (1 + Math.exp(-x / 7)) };
}

/** A força de uma candidatura (o que a vida construiu + o que a campanha fez), sem a disputa e a maré. */
export function forcaDaCandidatura(v: Vida, cargo: CargoEletivo): number {
  const t = v.caminhos.politica?.campanha?.tEleicao ?? proximaEleicao(v.t).t;
  return fatoresDaEleicao(v, cargo, t).fatores.filter(k => k.id !== 'disputa' && k.id !== 'mare').reduce((s, k) => s + k.valor, 0);
}

/** O quanto um cargo é disputado, na cidade e no estado de quem concorre. */
export function dificuldade(v: Vida, cargo: CargoEletivo): number {
  const porte = municipio(v.moradia.municipioId).perfil;
  const tam = porte === 'metropole' ? 2 : porte === 'capital' ? 1.4 : porte === 'metropolitana' ? 1 : 0;
  // Muito mais candidatos do que vagas: a maioria perde (vereador em cidade pequena é o degrau mais alcançável).
  // REWORK 11 · POL-04: os cargos de cima são disputados por quem já tem nome e máquina (incumbentes, ex-prefeitos de
  // capital, a coligação do governo): o político de carreira ganhava 89% das vezes para deputado federal e 82% para
  // governador. Agora derrota é comum — e a força da trajetória ainda decide quem tem chance.
  return { vereador: 38 + tam * 6, prefeito: 50 + tam * 8, deputado_estadual: 53, deputado_federal: 70, senador: 77, governador: 76, presidente: 79 }[cargo];
}

/** Um número do ano e do partido (a força do partido naquela eleição): o mundo, não o jogador. */
function sorteDoPartido(v: Vida, ano: number): number {
  let h = ano * 131;
  for (const ch of (v.caminhos.politica?.partido ?? '') + v.moradia.municipioId) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  return (h % 1000) / 1000 * 8 - 4;
}

export function chanceDeVitoria(v: Vida, cargo: CargoEletivo, tEleicao: number): number {
  return fatoresDaEleicao(v, cargo, tEleicao).chance;
}

/**
 * Antes de registrar: como a candidatura estaria hoje, com uma campanha
 * média (a campanha ainda vai acontecer). Os mesmos fatores da apuração.
 */
export function perspectiva(v: Vida, cargo: CargoEletivo, tEleicao: number): string {
  const conta = fatoresDaEleicao(v, cargo, tEleicao, 12);
  const txt = explicarEleicao(v, { cargo, resultado: 'perspectiva', fatores: conta.fatores.filter(k => k.id !== 'mare'), chance: conta.chance }).replace(/ Chegou .*$| Uma disputa .*$/, '');
  return `Hoje, ${palavraDaChance(conta.chance, ge(v))} (com uma campanha média). ${txt}`.trim();
}

/** A chance em palavras (antes de registrar, e na explicação). */
export const palavraDaChance = (x: number, g: Genero = 'masculino') => (x >= 0.75 ? flex(g, 'favorito', 'favorita', 'favorite') : x >= 0.5 ? 'com boa chance' : x >= 0.3 ? 'numa disputa aberta' : x >= 0.12 ? 'azarão' : 'quase sem chance');

/** Cada fator em palavras, pelo lado em que pesou. */
function palavraDoFator(v: Vida, id: IdFator, valor: number, cargo: CargoEletivo): string {
  const porte = municipio(v.moradia.municipioId).perfil;
  const lugar = cargoNoPais(cargo).escopo === 'pais' ? 'no país' : cargoNoPais(cargo).escopo === 'estado' ? 'no estado' : porte === 'metropole' ? 'numa metrópole' : porte === 'capital' ? 'numa capital' : porte === 'pequena' ? 'numa cidade pequena' : 'na cidade';
  const p = v.caminhos.politica!;
  switch (id) {
    case 'base': return valor < 0 ? `uma base pequena para ${cargo === 'vereador' ? 'a disputa' : `disputar ${nomeCargo(v, cargo)}`} ${lugar}` : valor >= 36 ? 'uma base grande' : 'a base que você construiu';
    case 'nome': return valor < 0 ? `ainda ser pouco ${flex(ge(v), 'conhecido', 'conhecida', 'conhecide')} ${lugar}` : nomePublico(v) > p.reputacao && nomePublico(v) * 0.22 >= 4 ? `o nome que o público já conhece ${porOrigem(v)}` : valor >= 12 ? 'o nome conhecido' : 'o nome que começa a circular';
    case 'campanha': return valor >= 7 ? 'a campanha forte' : valor >= 3 ? 'a campanha' : 'uma campanha fraca';
    case 'desgaste': return p.escandalo ? 'o desgaste acumulado' : 'o desgaste de anos na política';
    case 'mandato': return valor >= 0 ? 'um mandato aprovado nas ruas' : 'a avaliação ruim do mandato';
    case 'segundo_mandato': return 'o cansaço de quem já está no segundo mandato';
    case 'experiencia': return 'a experiência de quem já disputou';
    case 'partido': return valor > 0 ? `a estrutura ${doPartido(p.partido)} na cidade` : `o diretório pequeno ${doPartido(p.partido)} na cidade`;
    case 'crise': return 'a crise econômica, que cai no colo de quem governa';
    case 'escandalo': return p.escandalo?.tipo === 'caso' ? 'o caso que veio a público' : p.escandalo?.tipo === 'prisao' ? 'a prisão, que todo mundo soube' : 'o processo que veio a público';
    case 'troca': return 'a troca recente de partido';
    case 'aliancas': return 'as alianças que você construiu';
    case 'promessas': return valor >= 0 ? 'as promessas que você cumpriu' : 'as promessas que ficaram pelo caminho';
    case 'rompimento': return 'a aliança que você rompeu há pouco';
    case 'mare': return valor >= 0 ? `uma eleição boa para ${oPartidoDe(p.partido)}` : `uma eleição ruim para ${oPartidoDe(p.partido)}`;
    case 'disputa': return cargo === 'vereador' ? `muitos candidatos por vaga ${lugar}` : `a disputa por ${nomeCargo(v, cargo)} ${lugar}`;
    case 'epoca': return 'o eleitorado que a época tirava de você';
  }
}

const doPartido = (sigla?: string) => { const x = partidoDe(sigla); return x ? `${x.artigo === 'a' ? 'da' : 'do'} ${x.chamado}` : 'do partido'; };
const oPartidoDe = (sigla?: string) => oPartido(sigla);

/**
 * A explicação de um resultado, a partir dos fatores guardados na apuração:
 * o que mais ajudou, o que mais pesou contra, e se foi resultado esperado ou
 * surpresa (a eleição tem incerteza — sem fórmula na tela).
 */
export function explicarEleicao(v: Vida, h: { cargo: CargoEletivo; resultado: string; fatores?: { id: string; valor: number }[]; chance?: number }): string {
  if (!h.fatores?.length) return '';
  const fs = h.fatores.map(k => ({ id: k.id as IdFator, valor: k.valor, fraco: false }));
  // Base e nome sempre somam; mas somar pouco diante do tamanho da disputa é o que faz perder — então isso vai para "contra".
  const disputa = -(fs.find(k => k.id === 'disputa')?.valor ?? 45);
  for (const k of fs) {
    if (k.id === 'base' && k.valor < disputa * 0.55 * 0.7) k.fraco = true;
    if (k.id === 'nome' && k.valor < disputa * 0.22 * 0.6) k.fraco = true;
  }
  const favor = fs.filter(k => k.valor > 1 && !k.fraco && k.id !== 'disputa').sort((a, b) => b.valor - a.valor).slice(0, 2);
  // O que pesou de verdade contra (um desgaste de 2 pontos não é razão de ninguém perder).
  const contra = fs.filter(k => k.valor <= -2.5 || k.fraco).sort((a, b) => (a.fraco ? -disputa * 0.3 : a.valor) - (b.fraco ? -disputa * 0.3 : b.valor)).slice(0, 2);
  const nomes = (l: typeof fs) => listaNatural(l.map(k => palavraDoFator(v, k.id, k.fraco ? -1 : k.valor, h.cargo)));
  const partes: string[] = [];
  if (favor.length) partes.push(`A favor: ${nomes(favor)}.`);
  if (contra.length) partes.push(`Contra: ${nomes(contra)}.`);
  const ch = h.chance ?? 0.5;
  const ganhou = h.resultado === 'eleito';
  const chegou = ch >= 0.75 ? `como ${flex(ge(v), 'favorito', 'favorita', 'favorite')}` : ch >= 0.5 ? 'com boa chance' : ch >= 0.3 ? 'numa disputa aberta' : ch >= 0.12 ? 'como azarão' : 'quase sem chance';
  partes.push(ganhou ? (ch < 0.35 ? `Chegou ${chegou} — e virou na apuração.` : ch >= 0.7 ? `Chegou como ${flex(ge(v), 'favorito', 'favorita', 'favorite')}, e confirmou.` : 'Uma disputa apertada, que terminou do seu lado.')
    : (ch >= 0.6 ? `Chegou ${chegou} — e a apuração não confirmou: eleição tem incerteza.` : ch < 0.3 ? `Chegou ${chegou}: era uma disputa difícil.` : 'Uma disputa apertada, que terminou do outro lado.'));
  return partes.join(' ');
}

/** A apuração (VIDA 12.9: a da Presidência conta os votos de cada adversário e pode esperar o segundo turno). */
export function apurar(v: Vida, r: Rng): void {
  const p = v.caminhos.politica!;
  const c = p.campanha!;
  const cargo = c.cargo;
  const conta = fatoresDaEleicao(v, cargo, c.tEleicao);
  const pres = cargo === 'presidente' ? PRESIDENCIA.apurar?.(v, conta) : undefined;
  if (pres === 'adiar') return;
  const ganhou = pres ? pres.ganhou : r.chance(conta.chance);
  const nome = nomeCargo(v, cargo);
  const par = parceiro(v);
  const h = { t: c.tEleicao, cargo, resultado: (ganhou ? 'eleito' : 'derrotado') as 'eleito' | 'derrotado', fatores: conta.fatores, chance: Math.round((pres?.chance ?? conta.chance) * 100) / 100, partido: p.partido };
  p.historico.push(h);
  const porque = explicarEleicao(v, h);
  p.campanha = undefined;
  // A campanha deixa gente conhecida — e conhecida de você.
  p.reputacao = clamp(p.reputacao + (ganhou ? 3 : 1));
  if (ganhou) {
    const mesmo = p.mandato?.cargo === cargo;
    p.posse = { cargo, t: tDaPosseDe(cargo, Math.floor(c.tEleicao / 12), paisDaVida(v)) };
    if (!mesmo) p.fase = 'eleito';
    const texto = mesmo ? `${cap(flex(ge(v), 'Reeleito', 'Reeleita', 'Reeleite'))} ${nome}, em ${anoDe(c.tEleicao)}.` : `${cap(flex(ge(v), 'Eleito', 'Eleita', 'Eleite'))} ${nome} em ${anoDe(c.tEleicao)}, ${p.partido ? peloPartido(p.partido) : 'sem partido'}.`;
    escrever(v, { texto: `${texto} ${porque}`.trim(), relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
    marcar(v, 'eleicao', texto, 3);
    abalar(v, 'a vitória na eleição', 12, 2);
    if (par) lembrarCom(v, par.p.id, `A noite da apuração: ${nome}.`, 'apoio', 3);
  } else {
    // Perder a reeleição encerra o mandato; perder disputando outro cargo, não.
    const acaba = !!p.mandato && (p.mandato.cargo === cargo || mandatoAcabaNaEleicao(p.mandato, anoDe(c.tEleicao)));
    // O tique é o aniversário: a apuração pode ser lida já depois de janeiro, com o mandato terminado.
    const texto = `Não se elegeu ${nome} em ${anoDe(c.tEleicao)}.${acaba ? (v.t >= p.mandato!.tFim ? ` O mandato terminou em janeiro de ${anoDe(p.mandato!.tFim)}.` : ' O mandato acaba no fim do ano.') : p.mandato ? ` Segue no mandato de ${nomeCargo(v, p.mandato.cargo)}.` : ''}`;
    escrever(v, { texto: `${texto} ${porque}`.trim(), relevancia: p.historico.filter(x => x.resultado === 'derrotado').length <= 1 ? 'marco' : 'biografia', tema: 'trabalho', tom: 'ruim' });
    marcar(v, 'derrota', texto, 3);
    abalar(v, 'a derrota na eleição', -10, 5);
    if (!p.mandato) { p.fase = 'entre_mandatos'; voltarAoTrabalho(v, 'depois da derrota'); }
    if (par) par.vin.tensao = clamp(par.vin.tensao + 4);
  }
}

/* ================================================================ Mandato */

/** A casa ou o órgão do cargo, com o lugar: "a Câmara Municipal de Recife", "a Assembleia Legislativa (PE)", "o Senado Federal, em Brasília". */
function orgaoDe(v: Vida, cargo: CargoEletivo): string {
  const pais = paisDaVida(v);
  const casa = politicaDo(pais).cargos[cargo]?.casa ?? 'o órgão';
  const m = municipio(v.moradia.municipioId);
  if (cargo === 'vereador' || cargo === 'prefeito') return `${casa} de ${m.nome}`;
  if (cargo === 'deputado_estadual' || cargo === 'governador') return `${casa} (${siglaDaDivisao(m)})`;
  const capital = capitalDoPais(pais);
  return capital ? `${casa}, em ${capital.nome}` : casa;
}

function subsidio(v: Vida, cargo: CargoEletivo): number {
  const porte = municipio(v.moradia.municipioId).perfil;
  const t = porte === 'metropole' ? 3 : porte === 'capital' ? 2 : porte === 'metropolitana' ? 1 : 0;
  // Os números são os brasileiros, levados à renda do país.
  const pais = paisDaVida(v);
  if (cargo === 'vereador') return rendaNoPais(pais, [6000, 11000, 15000, 20000][t]);
  if (cargo === 'prefeito') return rendaNoPais(pais, [16000, 22000, 28000, 35000][t]);
  return rendaNoPais(pais, ocupacao(cargo).salario);
}

function tomarPosse(v: Vida, r: Rng): void {
  const p = v.caminhos.politica!;
  const { cargo, t: tPosse } = p.posse!;
  p.posse = undefined;
  const reeleicao = p.mandato?.cargo === cargo;
  const e = v.trabalho.atual;
  // O trabalho de antes fica guardado (o servidor tem o cargo garantido; o resto, não).
  if (e && e.contrato !== 'eletivo') {
    const n = v.caminhos.negocio;
    const dono = !!n && n.estado !== 'fechado' && n.ocupacaoId === e.ocupacaoId;
    p.anterior = { emprego: { ...e }, garantido: e.contrato === 'servidor', negocio: dono || undefined };
    if (dono) { n!.passivo = true; escrever(v, { texto: `${n!.nome} ficou nas mãos ${(n!.equipe?.length ?? 0) > 0 || n!.socioId ? 'da equipe' : 'de um gerente contratado'}: mandato e balcão não cabem no mesmo dia.`, relevancia: 'biografia', tema: 'trabalho' }); }
    if (e.contrato === 'militar' && v.caminhos.militar) { irParaReserva(v, 'pedido'); p.anterior = undefined; }
    else encerrarEmprego(v, 'posse no mandato');
  } else if (e?.contrato === 'eletivo') {
    encerrarEmprego(v, 'fim do mandato');
  }
  // Eleito para outro cargo: o mandato de antes fica para trás — e o histórico o fecha, qualquer que seja o emprego
  // registrado agora (FIX final da generalização: o fechamento dependia do emprego atual ser o do mandato, e o
  // histórico guardava um mandato que nunca acabou, sobreposto ao novo).
  if (p.mandato && p.mandato.cargo !== cargo) { p.historico.push({ t: v.t, cargo: p.mandato.cargo, resultado: 'concluiu', ...resumoDoMandato(p) }); escrever(v, { texto: `Deixou o mandato de ${nomeCargo(v, p.mandato.cargo)} para assumir o novo cargo.`, relevancia: 'biografia', tema: 'trabalho' }); }
  const c = cargoNoPais(cargo);
  // Governar o estado é morar na capital.
  if (cargo === 'governador') { const aqui = municipio(v.moradia.municipioId); const cap = cidadesDoPais(aqui.pais).find(m => m.uf === aqui.uf && m.capital); if (cap && cap.id !== v.moradia.municipioId) mudarAgora(v, cap.id, 'para governar o estado'); }
  // Governar o país é morar na capital do país.
  if (cargo === 'presidente') { const cap = capitalDoPais(paisDaVida(v)); if (cap && cap.id !== v.moradia.municipioId) mudarAgora(v, cap.id, eleicaoAvulsa(cargo, paisDaVida(v)) ? 'para exercer a Presidência' : 'para governar o país'); }
  const inicio = tPosse;
  const emprego: Emprego = { ocupacaoId: cargo, empregador: orgaoDe(v, cargo), contrato: 'eletivo', salario: subsidio(v, cargo), tInicio: inicio, tPosto: inicio, desempenho: 60, municipioId: v.moradia.municipioId, carga: 'integral', via: 'eleicao' };
  v.trabalho.atual = emprego;
  v.trabalho.desempregadoDesde = undefined;
  const fim = tPosse + anosDoMandato55(cargo, anoDe(tPosse) - 1, paisDaVida(v), c.anos) * 12;
  // A reeleição fecha o registro do mandato que acabou (o que ele entregou fica na história).
  if (reeleicao && p.mandato) p.historico.push({ t: tPosse, cargo, resultado: 'concluiu', ...resumoDoMandato(p) });
  p.consecutivos = reeleicao ? p.consecutivos + 1 : 1;
  p.mandato = { cargo, tInicio: inicio, tFim: fim, aprovacao: reeleicao ? Math.round((p.mandato!.aprovacao + 50) / 2) : 55, feito: 0 };
  p.fase = 'mandato';
  if (!reeleicao) {
    // O gabinete: gente de confiança (nunca parente: nepotismo é proibido — Súmula Vinculante 13 do STF).
    const assessor = criarPessoa(v, r, { idade: r.int(26, 50), municipioId: v.moradia.municipioId });
    assessor.ocupacao = assessor.genero === 'feminino' ? 'chefe de gabinete' : 'chefe de gabinete';
    assessor.renda = Math.round(emprego.salario * 0.45);
    const vin = vincular(v, assessor, { origem: 'trabalho', proximidade: 25, convivio: ['trabalho'], estagio: 'colega' });
    vin.ambiente = `trabalho:${emprego.empregador}:${emprego.tInicio}`;
    const plateia = registrarQuemApareceu(v, 'posse');
    escrever(v, { texto: `Tomou posse como ${nomeCargo(v, cargo)}. ${assessor.nome} assumiu a chefia de gabinete.${plateia ? ` ${plateia}` : ''}`, relevancia: 'marco', tema: 'trabalho', tom: 'bom', pessoas: [assessor.id] });
    marcar(v, 'politica', `Posse: ${nomeCargo(v, cargo)}.`, 3, { ocupacaoId: cargo });
  } else escrever(v, { texto: `Começou o segundo mandato como ${nomeCargo(v, cargo)}.`, relevancia: 'biografia', tema: 'trabalho' });
  if (cargo === 'presidente') PRESIDENCIA.posse?.(v, reeleicao);
}

/** O mandato acaba (sem reeleição): de volta para a vida de antes — ou para outra. */
function concluirMandato(v: Vida): void {
  const p = v.caminhos.politica!;
  const m = p.mandato!;
  if (m.cargo === 'presidente') PRESIDENCIA.fim?.(v, 'concluiu');
  p.historico.push({ t: v.t, cargo: m.cargo, resultado: 'concluiu', ...resumoDoMandato(p) });
  p.mandato = undefined;
  p.consecutivos = cargoNoPais(m.cargo).executivo ? 0 : p.consecutivos;
  if (v.trabalho.atual?.contrato === 'eletivo') encerrarEmprego(v, 'fim do mandato');
  const encerra = v.fatos['pol_nao_concorre'] !== undefined;
  p.fase = encerra ? 'encerrada' : 'entre_mandatos';
  if (encerra) { p.tFim = v.t; marcar(v, 'fim_politica', `Encerrou a vida pública depois do mandato de ${nomeCargo(v, m.cargo)}.`, 3); delete v.fatos['pol_nao_concorre']; }
  escrever(v, { texto: `Terminou o mandato de ${nomeCargo(v, m.cargo)}.${encerra ? ' E, com ele, a vida pública.' : ''}`, relevancia: 'marco', tema: 'trabalho' });
  voltarAoTrabalho(v, 'depois do mandato');
}

export function renunciar(v: Vida, motivo: string): void {
  const p = v.caminhos.politica!;
  const m = p.mandato;
  if (!m) return;
  if (m.cargo === 'presidente') PRESIDENCIA.fim?.(v, 'renunciou');
  p.historico.push({ t: v.t, cargo: m.cargo, resultado: 'renunciou', ...resumoDoMandato(p) });
  p.mandato = undefined;
  p.consecutivos = 0;
  desgastar(p, 10, 'mandato');
  if (v.trabalho.atual?.contrato === 'eletivo') encerrarEmprego(v, 'renúncia ao mandato');
  const texto = `Renunciou ao mandato de ${nomeCargo(v, m.cargo)} ${motivo}.`;
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', escolha: true });
  marcar(v, 'politica', texto, 3);
  p.fase = 'entre_mandatos';
}

/**
 * O que aconteceu durante o exercício (generalização de carreiras): a crise e
 * como saiu, o que foi entregue, os momentos do mandato. Fica no mandato
 * enquanto ele dura e vai para o histórico quando ele acaba.
 */
export function registrarNoMandato(v: Vida, texto: string): void {
  const m = v.caminhos.politica?.mandato;
  if (!m) return;
  (m.marcos ??= []).push(texto);
  if (m.marcos.length > 12) m.marcos.splice(0, m.marcos.length - 12);
}

/** O mandato que acaba, em poucos dados: a aprovação no fim, o que foi entregue, a prioridade, os marcos. */
export function resumoDoMandato(p: VidaPolitica): { aprovacao?: number; feitos?: number; prioridade?: Prioridade; marcos?: string[] } {
  const m = p.mandato;
  if (!m) return {};
  const entregas = (m.marcos ?? []).filter(x => /saiu do papel/.test(x)).length;
  return { aprovacao: Math.round(m.aprovacao), feitos: entregas, ...(p.prioridade ? { prioridade: p.prioridade } : {}), ...(m.marcos?.length ? { marcos: [...m.marcos] } : {}) };
}

/** Os mandatos da vida (o histórico político em leitura): cargo, período, como acabou, o que ficou. */
export function mandatosDaVida(v: Vida): { cargo: string; de: number; ate?: number; como: string; aprovacao?: number; marcos: string[] }[] {
  const p = v.caminhos.politica;
  if (!p) return [];
  const out: ReturnType<typeof mandatosDaVida> = [];
  const eleicoes = p.historico.filter(h => h.resultado === 'eleito').sort((a, b) => a.t - b.t);
  const fins = p.historico.filter(h => h.resultado !== 'eleito' && h.resultado !== 'derrotado').sort((a, b) => a.t - b.t);
  // Cada registro de fim fecha um mandato só (FIX final da generalização: o pareamento pelo ano deixava um fim
  // fechar dois mandatos — e o histórico mostrava vereador e deputado ao mesmo tempo).
  const usados = new Set<number>();
  for (const el of eleicoes) {
    // O fim é o primeiro registro de fim do mesmo cargo depois da eleição que ainda não fechou outro mandato.
    const k = fins.findIndex((f, j) => !usados.has(j) && f.cargo === el.cargo && f.t > el.t);
    const fim = k >= 0 ? fins[k] : undefined;
    if (k >= 0) usados.add(k);
    const ativo = !fim && p.mandato?.cargo === el.cargo && p.mandato.tInicio >= el.t;
    // Eleito, e a posse ainda não chegou (a eleição de outubro, a posse de janeiro).
    const aEsperaDaPosse = !fim && !ativo && p.posse?.cargo === el.cargo && el === eleicoes[eleicoes.length - 1];
    out.push({
      cargo: nomeCargo(v, el.cargo), de: anoDe(el.t) + 1, ate: fim ? anoDe(fim.t) : undefined,
      como: ativo ? 'em exercício' : aEsperaDaPosse ? 'à espera da posse' : !fim ? '' : fim.resultado === 'concluiu' ? 'concluído' : fim.resultado === 'renunciou' ? 'renunciou' : 'cassado',
      aprovacao: fim?.aprovacao ?? (ativo ? Math.round(p.mandato!.aprovacao) : undefined),
      marcos: fim?.marcos ?? (ativo ? p.mandato!.marcos ?? [] : [])
    });
  }
  return out;
}

/** Voltar ao trabalho de antes: o servidor retoma o cargo; o dono, o negócio; os outros, o que der. */
export function voltarAoTrabalho(v: Vida, quando: string): void {
  const p = v.caminhos.politica!;
  const a = p.anterior;
  p.anterior = undefined;
  if (!a || v.trabalho.atual) return;
  const oc = ocupacao(a.emprego.ocupacaoId);
  const nome = nomeOcupacao(v, oc);
  const n = v.caminhos.negocio;
  if (a.negocio && n && n.estado !== 'fechado' && n.passivo) {
    n.passivo = undefined;
    v.trabalho.atual = { ...a.emprego, clientela: n.clientela, tInicio: n.tInicio, municipioId: v.moradia.municipioId };
    escrever(v, { texto: `Voltou para trás do balcão de ${n.nome}, ${quando}.`, relevancia: 'biografia', tema: 'trabalho' });
    return;
  }
  if (a.garantido) {
    v.trabalho.atual = { ...a.emprego, municipioId: v.moradia.municipioId };
    escrever(v, { texto: `Voltou ao cargo público de ${nome}, ${quando}: o posto estava guardado.`, relevancia: 'biografia', tema: 'trabalho' });
    return;
  }
  if (a.emprego.clientela !== undefined || a.emprego.contrato === 'informal' || a.emprego.contrato === 'autonomo') {
    v.trabalho.atual = { ...a.emprego, clientela: a.emprego.clientela !== undefined ? Math.round(a.emprego.clientela * 0.6) : undefined, tInicio: v.t, tPosto: v.t, municipioId: v.moradia.municipioId };
    escrever(v, { texto: `Voltou a trabalhar como ${nome}, ${quando}. Parte da freguesia tinha ido embora.`, relevancia: 'biografia', tema: 'trabalho' });
    return;
  }
  // Com carteira: a empresa às vezes aceita de volta; o nome ajuda e atrapalha.
  if (hashChance(v, 'volta') < 0.45) {
    v.trabalho.atual = { ...a.emprego, tInicio: v.t, tPosto: v.t, municipioId: v.moradia.municipioId, desempenho: 55 };
    escrever(v, { texto: `A empresa aceitou você de volta como ${nome}, ${quando}.`, relevancia: 'biografia', tema: 'trabalho' });
  } else {
    v.trabalho.desempregadoDesde = v.t;
    escrever(v, { texto: `Procurou o antigo emprego de ${nome}, ${quando}; a vaga já era de outra pessoa.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
  }
}

function hashChance(v: Vida, s: string): number {
  let h = anoDe(v.t) * 7;
  for (const ch of v.id + s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return (h % 1000) / 1000;
}

/* ================================================================== O ano */

export function processarPolitica(v: Vida, r: Rng): void {
  const i = idade(v);
  const p = v.caminhos.politica;
  if (!p || p.fase === 'encerrada') {
    // A porta: rara, e vinda da vida.
    const portas = portasDaPolitica(v);
    const ultima = v.caminhos.ultimas['politica'];
    // (FIX pós-REWORK 2: o mesmo convite do bairro chegava a uma vida em cada três. Agora a porta pede contexto
    // construído (`portasDaPolitica`), vem no máximo a cada dez anos, e quem já recusou duas vezes não é mais
    // procurado. Sem contexto nenhum, um convite inesperado ainda pode vir — raro.)
    const recusas = v.fatos['pol_recusas'] ?? 0;
    const livre = i >= 18 && i <= 75 && !v.justica?.prisao && (ultima === undefined || v.t - ultima >= 120) && !v.momento && recusas < 2;
    if (livre) {
      const soma = portas.reduce((s, x) => s + x.peso, 0);
      const chance = portas.length ? Math.min(0.08, soma * 0.022) : 0.0015;
      if (r.chance(chance)) {
        const o = portas.length ? r.weighted(portas, x => x.peso)! : { origem: 'convite' as const };
        v.caminhos.ultimas['politica'] = v.t;
        v.fatos['pol_porta'] = v.t;
        v.fatos['pol_origem'] = ORIGENS.indexOf(o.origem);
      }
    }
    if (p?.fase === 'encerrada') p.reputacao = clamp(p.reputacao - 2);
    return;
  }
  // Apuração, posse, fim de mandato — nessa ordem (o aniversário pode atravessar outubro e janeiro).
  if (p.campanha && v.t >= p.campanha.tEleicao) apurar(v, r);
  if (p.posse && v.t >= p.posse.t) tomarPosse(v, r);
  if (p.mandato && !p.posse && v.t >= p.mandato.tFim) concluirMandato(v);
  if ((p.fase as string) === 'encerrada') return;
  processarRiscoPolitico(v, r);
  if ((p.fase as string) === 'encerrada') return;

  const socia = v.personalidade.tracos.sociabilidade / 40 + habilidade(v, 'lideranca') / 40 + habilidade(v, 'comunidade') / 50;
  if (p.fase === 'mandato' && p.mandato) {
    const m = p.mandato;
    const c = cargoNoPais(m.cargo);
    // A aprovação: o que se fez, a economia, o desgaste de quem governa.
    // Aprovação: o que se fez ajuda, mas a rua esquece depressa e cobra de quem está há muito tempo.
    const delta = (m.feito > 0 ? 1.5 : -2) + (c.executivo && v.economia?.fase === 'crise' ? -6 : 0) + (c.executivo ? -2 : -0.5) - p.desgaste / 30 + r.normal() * 5 + (50 - m.aprovacao) * 0.2;
    m.aprovacao = Math.round(clamp(m.aprovacao + delta));
    m.feito = Math.max(0, m.feito - 1);
    // A base acompanha a avaliação do mandato — mas quem já tinha base não a perde inteira em um ano (a de antes pesa metade).
    p.apoio = Math.round(clamp(p.apoio + ((p.apoio + m.aprovacao) / 2 - p.apoio) * 0.25));
    p.reputacao = clamp(p.reputacao + (c.escopo === 'pais' ? 3 : c.escopo === 'estado' ? 1.5 : 0.5));
    // O cargo desgasta; entregar algo concreto desgasta menos.
    desgastar(p, (c.executivo ? 3 : 2.5) - (m.feito > 0 ? 1.5 : 0), 'mandato');
    // O mandato cobra do bolso: contribuição ao partido, a base que se mantém, as viagens, os pedidos de ajuda que chegam à porta.
    const subsidio = v.trabalho.atual?.contrato === 'eletivo' ? v.trabalho.atual.salario : ocupacao(m.cargo).salario;
    const custo = Math.round(subsidio * 12 * (0.18 + (c.escopo === 'municipio' ? 0 : 0.1)) / 100) * 100;
    v.financas.conta -= custo;
    if (!temFato(v, 'pol_custo_mandato')) {
      v.fatos['pol_custo_mandato'] = v.t;
      escrever(v, { texto: `O mandato também tem conta: contribuição ao partido, a base, as viagens, gente pedindo ajuda na porta. Foram ${dinheiro(custo)} no ano.`, relevancia: 'cotidiano', tema: 'trabalho' });
    }
    // Crises: acontecem (o jogador responde).
    if (!m.crise && r.chance(c.executivo ? 0.32 : 0.2)) {
      // VIDA 53: a crise do mandato com memória (`v53/vistos53`); os tipos do cargo vêm de `crisesDoMandato53`.
      const tipo = sortear53(v, 'crise_mandato', crisesDoMandato53(m.cargo, c.executivo, crisesDoCargo129(m.cargo)), x => x, r, anoDe(v.t));
      if (tipo) m.crise = { t: v.t, tipo };
    }
    // Brasília durante a semana: a casa sente.
    if (ocupacao(m.cargo).jornada === 'fora') {
      const par = parceiro(v);
      if (par && par.vin.convivio.includes('casa')) par.vin.tensao = clamp(par.vin.tensao + 3);
      for (const f of filhos(v)) if (v.vinculos[f.id]?.convivio.includes('casa') && idadePessoa(v, f) < 14) v.vinculos[f.id].presenca = clamp((v.vinculos[f.id].presenca ?? 50) - 3);
    }
  } else if (p.fase !== 'eleito' && p.fase !== 'candidato') {
    // Fora do cargo: o nome cresce com a presença (ou esfria sem ela).
    const ativo = v.anoAtual.acoes.includes('pol_comunidade') || v.rotinas.some(x => x.id === 'voluntariado');
    p.apoio = Math.round(clamp(p.apoio + (ativo ? 1 + socia * 0.5 : -1.5) + (v.fatos['pol_quer'] !== undefined && v.t - v.fatos['pol_quer'] <= 24 ? 1 : 0)));
    p.reputacao = Math.round(clamp(p.reputacao + (ativo ? 0.5 + socia / 4 : -0.5)));
  }
  // REWORK 10.5 · POL-04: o desgaste esfria pela causa (a exposição passa logo; o mandato, devagar; a campanha, depois
  // da eleição) — também para quem está no cargo ou em campanha (antes, nesses casos, nunca descia).
  esfriarNoAno(p, { emMandato: !!p.mandato, entregou: (p.mandato?.feito ?? 0) > 0, emCampanha: !!p.campanha || p.fase === 'candidato', nasBases: v.anoAtual.acoes.includes('pol_comunidade') || v.anoAtual.acoes.includes('pol_bases') });
  // VIDA 55: a pré-candidatura tem desfecho. Passou a eleição sem o nome na urna, fica dito (antes, sumia sem aviso).
  const alvo55 = v.fatos['pol_quer_ano'];
  if (alvo55 !== undefined && v.fatos['pol_quer'] !== undefined && !p.campanha && v.t > alvo55 * 12 + 9 && !(eleicaoNaJanela(v)?.ano === alvo55)) {
    if (!p.historico.some(h => anoDe(h.t) === alvo55)) escrever(v, { texto: p.partido ? `A eleição de ${alvo55} passou, e a pré-candidatura não virou candidatura.` : `A eleição de ${alvo55} passou. Sem partido, a pré-candidatura não saiu do papel.`, relevancia: 'biografia', tema: 'trabalho', chave: `pre55_${alvo55}` });
    delete v.fatos['pol_quer']; delete v.fatos['pol_quer_ano'];
  }
  // A janela de uma eleição: a vida pergunta (conteúdo `pol_eleicao`).
  const e = eleicaoNaJanela(v);
  if (e && !p.campanha && !p.posse && p.partido && (p.fase !== 'mandato' || (p.mandato && (mandatoAcabaNaEleicao(p.mandato, e.ano) || cargoNoPais(p.mandato.cargo).tipo !== e.tipo)))) {
    // VIDA 55: quem anunciou que não disputa mais não é perguntado a cada dois anos (volta se pedir a candidatura).
    const quer = v.fatos['pol_nao_concorre'] === undefined && v.fatos['pol_fora_ano'] !== e.ano && (v.fatos['pol_quer'] !== undefined || p.fase === 'mandato' || p.apoio >= 25 || p.historico.length > 0);
    if (quer) v.fatos['pol_eleicao'] = v.t;
  }
  // Conflito de interesses: dono de negócio com mandato (abstrato).
  if (p.fase === 'mandato' && v.caminhos.negocio?.passivo && !temFato(v, `pol_conflito_${p.mandato?.tInicio}`) && r.chance(0.25)) { v.fatos[`pol_conflito_${p.mandato?.tInicio}`] = v.t; v.fatos['pol_conflito'] = v.t; }
  PRESIDENCIA.ano?.(v);
}

/** Sair da vida pública (a reputação fica; a vida segue). */
export function encerrarVidaPolitica(v: Vida, motivo: string): void {
  const p = v.caminhos.politica;
  if (!p) return;
  if (p.mandato) renunciar(v, motivo);
  p.fase = 'encerrada';
  p.tFim = v.t;
  p.campanha = undefined;
  delete v.fatos['pol_quer'];
  const texto = `Deixou a vida política, aos ${idade(v)}.`;
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', escolha: true });
  marcar(v, 'fim_politica', texto, 3);
  voltarAoTrabalho(v, 'ao deixar a política');
}

/** O que foi feito "por fora da regra" às vezes chega: investigação, cassação, Ficha Limpa. */
function processarRiscoPolitico(v: Vida, r: Rng): void {
  const p = v.caminhos.politica!;
  const t0 = v.fatos['pol_risco'];
  if (t0 === undefined) return;
  if (v.t - t0 > 60) { delete v.fatos['pol_risco']; return; }
  if (!r.chance(0.22)) return;
  delete v.fatos['pol_risco'];
  desgastar(p, 30, 'escandalo');
  p.apoio = clamp(p.apoio - 20);
  p.inelegivelAte = v.t + 96;
  const m = p.mandato;
  if (m) {
    p.historico.push({ t: v.t, cargo: m.cargo, resultado: 'cassado' });
    p.mandato = undefined;
    p.consecutivos = 0;
    if (v.trabalho.atual?.contrato === 'eletivo') encerrarEmprego(v, 'mandato cassado');
    p.fase = 'entre_mandatos';
    voltarAoTrabalho(v, 'depois da cassação');
  }
  const texto = m ? `O favor de campanha virou processo: mandato de ${nomeCargo(v, m.cargo)} cassado e oito anos de inelegibilidade.` : 'O favor de campanha virou processo: oito anos de inelegibilidade.';
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
  marcar(v, 'derrota', texto, 3);
  abalar(v, 'a cassação', -14, 14);
  const par = parceiro(v);
  if (par) par.vin.tensao = clamp(par.vin.tensao + 10);
}

/* =========================================================== Na cabeça */

/** A política pesa (e às vezes alimenta): campanha, cargo executivo, rua vaiando, rua aplaudindo. */
export function pesoDaPolitica(v: Vida): { cabeca?: { texto: string; efeito: number }; humor?: { texto: string; efeito: number } } {
  const p = v.caminhos.politica;
  if (!p) return {};
  if (p.fase === 'candidato' || p.campanha) return { cabeca: { texto: 'a campanha', efeito: 10 } };
  if (p.fase === 'mandato' && p.mandato) {
    const m = p.mandato;
    const peso = cargoNoPais(m.cargo).executivo ? 12 : 6;
    const humor = m.aprovacao >= 65 ? { texto: 'um mandato que a rua aprova', efeito: 4 } : m.aprovacao < 32 ? { texto: 'a rua reclamando do mandato', efeito: -4 } : undefined;
    return { cabeca: { texto: m.crise ? 'uma crise no mandato' : 'o peso do cargo', efeito: peso + (m.crise ? 5 : 0) }, humor };
  }
  if (p.fase === 'entre_mandatos' && p.historico[p.historico.length - 1]?.resultado === 'derrotado' && v.t - p.historico[p.historico.length - 1].t <= 18) return { humor: { texto: 'a derrota ainda recente', efeito: -3 } };
  if (p.fase === 'envolvido' || p.fase === 'filiado') return { humor: { texto: 'fazer alguma coisa pela cidade', efeito: 2 } };
  return {};
}

/** Tempo que a política toma da semana (a campanha é quase um emprego). */
export function semanaDaPolitica(v: Vida): { rotulo: string; peso: number } | undefined {
  const p = v.caminhos.politica;
  if (!p) return undefined;
  if (p.campanha) return { rotulo: 'A campanha', peso: 1.25 };
  if ((p.fase === 'envolvido' || p.fase === 'filiado' || p.fase === 'entre_mandatos') && (v.anoAtual.acoes.includes('pol_comunidade') || v.fatos['pol_quer'] !== undefined)) return { rotulo: 'Reuniões e causas', peso: 0.5 };
  return undefined;
}

/* ================================================================== Ações */

/**
 * `bandeira`: escolher (ou trocar) a causa que se defende — fora do cargo, é
 * a bandeira; no mandato, a prioridade. Sempre uma decisão com as opções à
 * vista; nunca um valor vazio. `prioridade`: trabalhar a prioridade do
 * mandato no ano (só quando ela existe).
 */
export type OquePolitica = 'aproximar' | 'filiar' | 'indicacao' | 'comunidade' | 'bandeira' | 'prioridade' | 'negociar' | 'candidatura' | 'crise' | 'deixar' | 'trocar_partido'
  // REWORK 10.5 · POL-04: as respostas ao desgaste.
  | 'bases' | 'recolher' | 'propostas' | 'paz_partido' | 'afastar' | 'responder'
  // REWORK 11 · POL-02: as ações do cargo (`mandato`), com o id no `valor`.
  | 'cargo'
  // VIDA 12.9: as do governo do estado e do país (`presidencia129`), com o id no `valor`.
  | 'governo129'
  // ERAS v4: propor uma reforma da época (`eras/v4/politica4`), com o id da reforma no `valor`.
  | 'reforma4';
export type AcaoPoliticaCmd = { tipo: 'politica'; oque: OquePolitica; valor?: string };

export function disponibilidadePolitica(v: Vida, a: AcaoPoliticaCmd): Veredito {
  const i = idade(v);
  const p = v.caminhos.politica;
  const fase = fasePolitica(v);
  if (v.justica?.prisao) return bloqueio('impossivel', 'Não enquanto cumpre pena.');
  switch (a.oque) {
    case 'aproximar':
      if (i < 16) return bloqueio('impossivel', 'Ainda é cedo.');
      if (naPolitica(v)) return bloqueio('impossivel', 'Você já está no meio.');
      if (v.anoAtual.acoes.includes('pol_aproximar')) return bloqueio('incompativel', 'Já tentou neste ano.');
      return PERMITIDO;
    case 'filiar':
      if (!p || !naPolitica(v)) return bloqueio('impossivel', 'Primeiro, é preciso estar no meio.');
      if (i < regrasDaVida(v).filiacao) return bloqueio('ilegal', `Filiação partidária, só a partir dos ${regrasDaVida(v).filiacao} anos${politicaDo(paisDaVida(v)).partidosReais ? ' (com título de eleitor)' : ''}.`);
      if (militarDaAtiva(v)) return bloqueio('ilegal', `Militar da ativa não se filia a partido${politicaDo(paisDaVida(v)).partidosReais ? ' (CF, art. 142, §3º, V)' : ''} — mas pode ser escolhido em convenção e disputar.`);
      if (p.partido && !p.indicacaoMilitar) return bloqueio('impossivel', `Já é filiado ${aoPartido(p.partido)}.`);
      return PERMITIDO;
    case 'indicacao':
      if (!p || !naPolitica(v)) return bloqueio('impossivel', 'Primeiro, é preciso estar no meio.');
      if (!militarDaAtiva(v)) return bloqueio('impossivel', 'A indicação sem filiação é só para militar da ativa; os outros se filiam.');
      if (p.partido) return bloqueio('impossivel', `Já tem a indicação ${doPartido(p.partido)}.`);
      if (v.anoAtual.acoes.includes('pol_indicacao')) return bloqueio('incompativel', 'As conversas com os partidos já aconteceram neste ano.');
      return PERMITIDO;
    case 'trocar_partido':
      if (!p?.partido || !naPolitica(v)) return bloqueio('impossivel', 'Sem partido, não há de onde sair.');
      if (p.indicacaoMilitar) return bloqueio('impossivel', 'Com indicação de militar não há filiação para trocar: outra indicação só na próxima convenção.');
      if (p.campanha) return bloqueio('incompativel', 'Com a candidatura registrada, a legenda já está na urna.');
      if (v.anoAtual.acoes.includes('pol_troca')) return bloqueio('incompativel', 'Já mudou de partido neste ano.');
      { const x = PRESIDENCIA.troca?.(v); if (x) return x; }
      if (p.tFiliacao !== undefined && v.t - p.tFiliacao < 12) return bloqueio('incompativel', 'A filiação é recente: trocar agora apagaria o pouco que se construiu.');
      return regraDaTroca(v).como === 'fora_da_janela' ? { grau: 'irregular', motivo: regraDaTroca(v).texto } : PERMITIDO;
    case 'comunidade':
      if (!naPolitica(v) || fase === 'eleito') return bloqueio('impossivel', 'Não se aplica.');
      return v.anoAtual.acoes.includes('pol_comunidade') ? bloqueio('incompativel', 'Já rodou os bairros neste ano.') : PERMITIDO;
    case 'bandeira':
      if (!naPolitica(v)) return bloqueio('impossivel', 'Não se aplica.');
      if (a.valor && !PRIORIDADES.includes(a.valor as Prioridade)) return bloqueio('impossivel', 'Essa causa não existe no jogo.');
      if (v.anoAtual.acoes.includes('pol_bandeira')) return bloqueio('incompativel', 'A bandeira já mudou neste ano: mudar de novo agora confunde quem acompanha.');
      return PERMITIDO;
    case 'prioridade':
      if (!emMandato(v)) return bloqueio('impossivel', 'Trabalhar uma prioridade é coisa de quem tem mandato.');
      if (!p?.prioridade) return bloqueio('requisito', 'Primeiro, escolher qual é a prioridade do mandato.');
      if (v.anoAtual.acoes.includes('pol_prioridade')) return bloqueio('incompativel', 'O trabalho do ano já tem prioridade.');
      return PERMITIDO;
    case 'negociar':
      if (!p?.partido || !naPolitica(v)) return bloqueio('requisito', 'Negociar apoio pede partido e alguma base.');
      return v.anoAtual.acoes.includes('pol_negociar') ? bloqueio('incompativel', 'As conversas deste ano já aconteceram.') : PERMITIDO;
    case 'candidatura': {
      if (!p?.partido) return bloqueio('requisito', 'Sem partido, não há candidatura.');
      if (v.fatos['pol_afastado'] !== undefined && v.t - v.fatos['pol_afastado'] < 12) return bloqueio('incompativel', 'Você se afastou da política há pouco: a volta precisa de um tempo.');
      if (p.campanha || p.posse) return bloqueio('impossivel', 'A candidatura já está registrada.');
      const e = eleicaoNaJanela(v);
      if (e) return cargosDaEleicao(v).some(x => podeTentar(x.veredito)) ? PERMITIDO : bloqueio('requisito', cargosDaEleicao(v)[0]?.veredito.motivo ?? 'Nenhum cargo desta eleição cabe agora.');
      return v.fatos['pol_quer'] !== undefined && v.t - v.fatos['pol_quer'] < 12 ? bloqueio('incompativel', 'A pré-candidatura já está na rua.') : PERMITIDO;
    }
    case 'crise': return p?.mandato?.crise ? PERMITIDO : bloqueio('impossivel', 'Não há crise aberta.');
    case 'cargo': return disponibilidadeDoCargo(v, a.valor);
    case 'governo129': return PRESIDENCIA.disp?.(v, a.valor) ?? bloqueio('impossivel', 'Não se aplica.');
    case 'reforma4': return REFORMAS_DA_EPOCA.disp?.(v, a.valor) ?? bloqueio('impossivel', 'Não se aplica.');
    case 'deixar': return naPolitica(v) && fase !== 'candidato' ? PERMITIDO : bloqueio('impossivel', fase === 'candidato' ? 'A campanha está na rua: é esperar a apuração.' : 'Não se aplica.');
    case 'bases': case 'recolher': case 'propostas': case 'paz_partido': case 'afastar': case 'responder': {
      if (!p || !naPolitica(v)) return bloqueio('impossivel', 'Não se aplica.');
      if (p.desgaste < 10) return bloqueio('incompativel', 'O desgaste está baixo: não há o que recuperar agora.');
      if (v.anoAtual.acoes.includes('pol_desgaste')) return bloqueio('incompativel', 'Uma frente de recuperação por ano: a outra fica para o ano que vem.');
      if (a.oque === 'paz_partido' && !p.partido) return bloqueio('impossivel', 'Sem partido, não há briga partidária para resolver.');
      if (a.oque === 'responder' && !(p.causasDesgaste?.escandalo || p.causasDesgaste?.exposicao || p.escandalo)) return bloqueio('incompativel', 'Não há crítica pública para responder agora.');
      if (a.oque === 'afastar' && (p.campanha || fase === 'candidato')) return bloqueio('incompativel', 'Com a campanha na rua, não dá para sumir.');
      return a.oque === 'responder' || a.oque === 'afastar' ? { grau: 'improvavel', motivo: a.oque === 'afastar' ? 'O desgaste cai — e o nome e a base também.' : 'Pode limpar a imagem; pode reacender o assunto.' } : PERMITIDO;
    }
  }
  return bloqueio('impossivel', 'Não se aplica.');
}

export interface SaidaPolitica { texto?: string; tom?: 'bom' | 'ruim' | 'neutro'; decisao?: string; papeis?: Record<string, string> }

export function executarPolitica(v: Vida, r: Rng, a: AcaoPoliticaCmd): SaidaPolitica {
  const p = v.caminhos.politica;
  switch (a.oque) {
    case 'aproximar': v.anoAtual.acoes.push('pol_aproximar'); return { decisao: 'pol_aproximar' };
    case 'filiar': return { decisao: 'pol_filiacao' };
    case 'indicacao': v.anoAtual.acoes.push('pol_indicacao'); return { decisao: 'pol_indicacao' };
    case 'comunidade': {
      // Os anos de trabalho de base ficam (é a história política de quem nunca teve mandato): um por ano.
      if (!v.anoAtual.acoes.includes('pol_comunidade')) v.fatos['pol_base_anos'] = (v.fatos['pol_base_anos'] ?? 0) + 1;
      v.anoAtual.acoes.push('pol_comunidade');
      const soc = v.personalidade.tracos.sociabilidade;
      p!.apoio = clamp(p!.apoio + 2 + Math.max(0, soc) / 40);
      p!.reputacao = clamp(p!.reputacao + 1);
      if (p!.mandato) p!.mandato.aprovacao = clamp(p!.mandato.aprovacao + 2);
      aplicarPersonalidade(v, 'acao:pol_comunidade', { sociabilidade: 1 });
      const par = parceiro(v);
      if (par && par.vin.convivio.includes('casa')) par.vin.tensao = clamp(par.vin.tensao + 1);
      escrever(v, { texto: r.pick(['Passou os sábados do ano rodando bairros: reclamação de buraco, pedido de vaga em creche, café em toda casa.', 'Ouviu gente numa escola de bairro até as dez da noite.', 'Uma feira, uma igreja, um campo de várzea por fim de semana.']), relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
      return { texto: 'Mais gente sabe quem você é — e o que pedem.', tom: 'bom' };
    }
    case 'bandeira': {
      if (!a.valor) return { decisao: 'pol_bandeira' };
      return { texto: definirBandeira(v, a.valor as Prioridade) };
    }
    case 'prioridade': {
      const m = p!.mandato!;
      const prio = p!.prioridade!;
      v.anoAtual.acoes.push('pol_prioridade');
      m.feito += 2;
      const deu = r.chance(0.5 + (m.cargo === 'vereador' || m.cargo.startsWith('deputado') || m.cargo === 'senador' ? 0.05 : 0.15));
      m.aprovacao = clamp(m.aprovacao + (deu ? 3 : 0));
      const feito = r.pick(ENTREGAS[prio]);
      const primeira = !temFato(v, `pol_entrega_${m.tInicio}`);
      if (deu) { v.fatos[`pol_entrega_${m.tInicio}`] = v.t; registrarNoMandato(v, `${anoDe(v.t)} · saiu do papel: ${feito}`); }
      escrever(v, { texto: deu ? `Saiu do papel: ${feito}. Foi o mandato que empurrou.` : `Um ano inteiro de reunião, ofício e visita a secretaria atrás disto: ${feito}. Ainda não saiu.`, relevancia: deu && primeira ? 'biografia' : 'cotidiano', tema: 'trabalho', escolha: true, tom: deu ? 'bom' : undefined });
      aplicarPersonalidade(v, 'acao:pol_prioridade', { disciplina: 1 });
      return { texto: deu ? `Algo concreto para mostrar: ${feito}.` : 'O trabalho andou; o resultado, não ainda.', tom: deu ? 'bom' : 'neutro' };
    }
    case 'negociar': v.anoAtual.acoes.push('pol_negociar'); return { decisao: 'pol_negociar', papeis: aliado(v) ? { aliado: aliado(v)!.id } : {} };
    case 'candidatura': {
      // VIDA 55: quem pede a candidatura mudou de ideia (o "desta vez não" e o "último mandato" deixam de valer).
      // Voltar atrás depois do "não" custa: a chapa já estava montada sem você.
      if (eleicaoNaJanela(v) && v.fatos['pol_fora_ano'] === eleicaoNaJanela(v)!.ano && p) {
        p.apoio = clamp(p.apoio - 5);
        escrever(v, { texto: 'Depois de dizer que não disputava, você pediu a vaga de volta. Alguém já tinha sido avisado que seria a sua: parte do apoio ficou com essa pessoa.', relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
      }
      delete v.fatos['pol_fora_ano'];
      delete v.fatos['pol_nao_concorre'];
      if (eleicaoNaJanela(v)) { v.fatos['pol_eleicao'] = v.t; return { decisao: 'pol_eleicao' }; }
      v.fatos['pol_quer'] = v.t;
      // Uma vez por eleição na Linha da Vida (antes, a mesma frase entrava todo ano — até dez vezes numa vida).
      const alvo = proximaEleicao(v.t).ano;
      if (v.fatos['pol_quer_ano'] !== alvo) { v.fatos['pol_quer_ano'] = alvo; escrever(v, { texto: `Avisou no partido que vai querer disputar a eleição de ${alvo}.`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true }); }
      return { texto: `Pré-candidatura na rua. A eleição de ${proximaEleicao(v.t).ano} é o horizonte.` };
    }
    case 'crise': { const m = p?.mandato; return { decisao: ehCrise129(m?.crise?.tipo) ? (m!.cargo === 'presidente' ? 'presg_crise' : 'govg_crise') : 'pol_crise' }; }
    case 'cargo': return executarDoCargo(v, r, a.valor ?? '');
    case 'governo129': return PRESIDENCIA.exec?.(v, r, a.valor) ?? {};
    case 'reforma4': return REFORMAS_DA_EPOCA.exec?.(v, r, a.valor) ?? {};
    case 'deixar': return { decisao: 'pol_deixar' };
    case 'trocar_partido': return { decisao: 'pol_troca_partido' };
    case 'bases': case 'recolher': case 'propostas': case 'paz_partido': case 'afastar': case 'responder': return recuperar(v, r, p!, a.oque);
  }
  return {};
}

/**
 * REWORK 10.5 · POL-04 — as respostas ao desgaste, cada uma para uma causa, com custo e risco (uma por ano):
 * voltar às bases (o mandato, as promessas, a derrota; custa a semana), reduzir a exposição (a fadiga; o nome esfria
 * junto), renovar as propostas (as promessas; pode não colar), resolver o conflito no partido (pode virar racha),
 * afastar-se por um tempo (alivia muito; a base e o nome caem, e a pré-candidatura espera), responder às críticas (o
 * escândalo e a exposição; pode limpar ou reacender).
 */
function recuperar(v: Vida, r: Rng, p: VidaPolitica, oque: 'bases' | 'recolher' | 'propostas' | 'paz_partido' | 'afastar' | 'responder'): SaidaPolitica {
  v.anoAtual.acoes.push('pol_desgaste');
  const soc = v.personalidade.tracos.sociabilidade;
  const antes = Math.round(p.desgaste);
  let texto: string;
  let tom: 'bom' | 'ruim' | 'neutro' = 'bom';
  switch (oque) {
    case 'bases': {
      v.anoAtual.acoes.push('pol_bases');
      const x = aliviar(p, 8 + Math.max(0, soc) / 20, ['mandato', 'promessas', 'derrota', 'campanha']);
      p.apoio = clamp(p.apoio + 2);
      v.mente.estresse = clamp(v.mente.estresse + 3);
      texto = x >= 4 ? 'Meses de bairro em bairro, sem câmera: a cobrança virou conversa, e a base voltou a confiar.' : 'Voltou às bases; o que pesa, porém, não era a distância delas.';
      break;
    }
    case 'recolher': {
      const x = aliviar(p, 12, ['exposicao']);
      p.reputacao = clamp(p.reputacao - 2);
      texto = x >= 4 ? 'Menos post, menos entrevista, menos briga: em alguns meses, ninguém mais falava do seu nome com cansaço.' : 'Sumiu dos holofotes — mas o que pesava não era a exposição.';
      if (x < 4) tom = 'neutro';
      break;
    }
    case 'propostas': {
      if (r.chance(0.55 + (p.mandato?.feito ?? 0) * 0.03)) { aliviar(p, 10, ['promessas', 'campanha']); p.reputacao = clamp(p.reputacao + 1); texto = 'As propostas novas, com prazo e número, convenceram: a cobrança mudou de tom.'; }
      else { desgastar(p, 2, 'promessas'); tom = 'ruim'; texto = 'As propostas novas soaram como mais promessas. A cobrança continuou.'; }
      break;
    }
    case 'paz_partido': {
      if (r.chance(0.5 + Math.max(0, soc) / 200)) { aliviar(p, 10, ['partido']); texto = 'Uma série de reuniões longas, e o diretório voltou a falar a mesma língua.'; }
      else { desgastar(p, 3, 'partido'); tom = 'ruim'; texto = 'A conversa virou racha: metade do diretório saiu falando mal de você.'; }
      break;
    }
    case 'afastar': {
      aliviar(p, Math.round(p.desgaste * 0.35));
      p.reputacao = clamp(p.reputacao - 8);
      p.apoio = clamp(p.apoio - 6);
      v.fatos['pol_afastado'] = v.t;
      delete v.fatos['pol_quer'];
      texto = 'Um tempo longe da política: o desgaste baixou — e com ele, o nome e a base. A volta vai ser outra conversa.';
      tom = 'neutro';
      break;
    }
    case 'responder': {
      const coragem = v.personalidade.tracos.coragem;
      if (r.chance(0.45 + Math.max(0, soc + coragem) / 300)) { aliviar(p, 9, ['escandalo', 'exposicao']); if (p.mandato) p.mandato.aprovacao = clamp(p.mandato.aprovacao + 2); texto = 'Respondeu ponto por ponto, sem fugir: parte da crítica perdeu força.'; }
      else { desgastar(p, 5, 'exposicao'); tom = 'ruim'; texto = 'A resposta reacendeu o assunto: o que estava esfriando voltou à capa.'; }
      break;
    }
  }
  const depois = Math.round(p.desgaste);
  escrever(v, { texto, relevancia: 'cotidiano', tema: 'trabalho', escolha: true, tom: tom === 'neutro' ? undefined : tom });
  return { texto: `${texto} (Desgaste: ${antes === depois ? 'o mesmo' : depois < antes ? 'menor' : 'maior'}.)`, tom };
}

/** Militar em serviço ativo (Forças, PM, bombeiros): não se filia, e se candidata por indicação. */
export function militarDaAtiva(v: Vida): boolean {
  return v.trabalho.atual?.contrato === 'militar';
}

/** Uma liderança do meio político (gente que já existe na vida, ou alguém novo). */
export function aliado(v: Vida): Pessoa | undefined {
  // REWORK 11.5 · POL-05: a liderança de uma aliança rompida não é mais "o aliado".
  return vinculosVivos(v).find(x => !x.p.especie && x.p.ocupacao === 'liderança política' && !liderancaRompida(v, x.p.id))?.p;
}

export function criarAliado(v: Vida, r: Rng): Pessoa {
  const a = aliado(v);
  if (a) return a;
  const p = criarPessoa(v, r, { idade: r.int(40, 68), municipioId: v.moradia.municipioId });
  p.ocupacao = 'liderança política';
  p.renda = 9000;
  vincular(v, p, { origem: 'apresentado', proximidade: 18, estagio: 'conhecido' });
  return p;
}

/** As ações políticas que fazem sentido agora (para a tela de Trabalho). */
export function acoesPoliticas(v: Vida, disp: (v: Vida, a: Acao) => Veredito): AcaoProfissional[] {
  const out: AcaoProfissional[] = [];
  const p = v.caminhos.politica;
  const A = (oque: OquePolitica, valor?: string) => ({ tipo: 'politica', oque, valor } as unknown as Acao);
  const DO_PAINEL53 = ['projeto_lei', 'fiscalizar', 'emenda'];
  const LEGISLATIVOS53 = ['vereador', 'deputado_estadual', 'deputado_federal', 'senador'];
  const add = (x: AcaoProfissional) => { if (x.acao && !podeTentar(disp(v, x.acao))) return; out.push(x); };
  // Fora da política, a porta mora no Rumo (é mudança de caminho, não ação de trabalho).
  if (!p || p.fase === 'encerrada') return out;
  const m = p.mandato;
  const e = eleicaoNaJanela(v);
  if (m?.crise) add({ id: 'pol_crise', rotulo: 'Responder à crise', porque: 'Todo mundo espera uma palavra sua.', acao: A('crise'), peso: 10 });
  // VIDA 12.9: o presidente governa o país com os verbos dele (`presidencia129`) — não o posto do bairro nem a rua do vereador.
  const pres = m?.cargo === 'presidente';
  for (const x of PRESIDENCIA.acoes?.(v) ?? []) add(x);
  if (m && p.prioridade && !pres) add({ id: 'pol_prioridade', rotulo: `Trabalhar a prioridade: ${NOME_PRIORIDADE[p.prioridade]}`, porque: m.feito === 0 ? 'Sem nada para mostrar, a aprovação cai.' : undefined, acao: A('prioridade'), peso: m.feito === 0 ? 8 : 5 });
  if (m && !p.prioridade && !pres) add({ id: 'pol_bandeira', rotulo: 'Escolher a prioridade do mandato', porque: 'Sem prioridade, o mandato não tem o que mostrar.', acao: A('bandeira'), peso: 9 });
  // REWORK 11 · POL-02: o que este cargo faz (o vereador legisla e fiscaliza; o prefeito monta o governo e executa).
  // ERAS v4: o que este cargo pode mudar na época (a lei, a escola, a saúde) — só numa vida histórica.
  if (m) for (const x of REFORMAS_DA_EPOCA.acoes?.(v) ?? []) add(x);
  // VIDA 53: para quem legisla, o projeto, a CPI e a emenda moram no painel do mandato (`Politica41`, aba O mandato) —
  // a lista não repete o mesmo verbo com outro nome.
  if (m) for (const id of (ACOES_DO_CARGO[m.cargo] ?? []).filter(id => !(DO_PAINEL53.includes(id) && LEGISLATIVOS53.includes(m.cargo)))) { const t = rotuloDoCargo(v, id); add({ id: `pol_cargo_${id}`, rotulo: t.rotulo, porque: t.porque, acao: A('cargo', id), peso: id === 'projeto_lei' || id === 'orcamento' ? 5 : 3 }); }
  if (!pres) add({ id: 'pol_comunidade', rotulo: 'Conversar com a comunidade', porque: m && m.aprovacao < 45 ? 'A rua anda reclamando.' : p.apoio < 30 ? 'A base ainda é pequena.' : undefined, acao: A('comunidade'), peso: m ? (m.aprovacao < 45 ? 7 : 4) : 6 });
  if (!p.partido || p.indicacaoMilitar) add({ id: 'pol_filiar', rotulo: 'Filiar-se a um partido', porque: 'Sem partido, não há candidatura.', acao: A('filiar'), peso: p.apoio >= 20 ? 7 : 4 });
  // Farda: não se filia, mas um partido pode escolher em convenção (TSE) — o requisito vem com a ação que o cumpre.
  if (!p.partido) add({ id: 'pol_indicacao', rotulo: 'Conversar com partidos sobre uma indicação', porque: 'Militar da ativa não se filia; um partido pode escolher você em convenção.', acao: A('indicacao'), peso: p.apoio >= 20 ? 7 : 4 });
  if (!m && !p.prioridade) add({ id: 'pol_bandeira', rotulo: 'Escolher uma bandeira', porque: 'Gente conhece melhor quem defende uma coisa só.', acao: A('bandeira'), peso: 3 });
  if (p.prioridade && !pres) add({ id: 'pol_trocar_bandeira', rotulo: m ? 'Mudar a prioridade do mandato' : 'Trocar de bandeira', acao: A('bandeira'), peso: 0 });
  if (p.partido) add({ id: 'pol_negociar', rotulo: 'Negociar apoio', porque: e ? 'A eleição está perto.' : undefined, acao: A('negociar'), peso: e ? 6 : 2 });
  if (p.partido && !p.campanha && !p.posse) add({ id: 'pol_candidatura', rotulo: e ? (m ? 'Decidir sobre a eleição' : 'Registrar candidatura') : 'Lançar a pré-candidatura', porque: e ? `Eleição em outubro de ${e.ano}.` : undefined, acao: A('candidatura'), peso: e ? 9 : 2 });
  // Trocar de partido: possibilidade real, com o que a lei diz dito antes. Mais visível quando o partido anda atrapalhando.
  if (p.partido) {
    const ultima = p.historico[p.historico.length - 1];
    const partidoPesou = ultima?.fatores?.some(k => (k.id === 'partido' || k.id === 'mare') && k.valor <= -2);
    const regra = regraDaTroca(v);
    add({ id: 'pol_trocar_partido', rotulo: 'Trocar de partido', porque: regra.como === 'janela' ? 'É a janela partidária.' : partidoPesou ? 'Na última eleição, o partido pesou contra.' : undefined, acao: A('trocar_partido'), peso: regra.como === 'janela' || partidoPesou ? 4 : 1 });
  }
  // REWORK 10.5 · POL-04: com desgaste, as respostas a ele — a de cada causa em destaque (de onde ele vem está no painel).
  if (p.desgaste >= 15) {
    const causa = causasDoDesgaste(p)[0]?.causa;
    const peso = (alvo: string[]) => (causa && alvo.includes(causa) ? 7 : 2);
    add({ id: 'pol_bases', rotulo: 'Voltar às bases', porque: 'Alivia o peso do cargo, das promessas e da derrota. Custa a semana.', acao: A('bases'), peso: peso(['mandato', 'promessas', 'derrota', 'campanha']) });
    add({ id: 'pol_recolher', rotulo: 'Reduzir a exposição por um tempo', porque: 'Passa a fadiga de exposição; o nome esfria junto.', acao: A('recolher'), peso: peso(['exposicao']) });
    add({ id: 'pol_propostas', rotulo: 'Renovar as propostas', porque: 'Para quem cobra o que não veio. Pode não colar.', acao: A('propostas'), peso: peso(['promessas']) });
    if (p.partido) add({ id: 'pol_paz', rotulo: 'Resolver o conflito no partido', porque: 'Pode virar racha.', acao: A('paz_partido'), peso: peso(['partido']) });
    add({ id: 'pol_responder', rotulo: 'Responder às críticas', porque: 'Pode limpar a imagem — ou reacender o assunto.', acao: A('responder'), peso: peso(['escandalo']) });
    add({ id: 'pol_afastar', rotulo: 'Afastar-se da política por um tempo', porque: 'O desgaste cai muito; o nome e a base também.', acao: A('afastar'), peso: p.desgaste >= 60 ? 4 : 1 });
  }
  add({ id: 'pol_deixar', rotulo: m ? 'Renunciar ou encerrar a vida pública' : 'Deixar a vida política', acao: A('deixar'), peso: 0, saida: true });
  return out;
}

void flex;
