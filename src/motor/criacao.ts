/**
 * Nascer.
 *
 * O jogador escolhe nome, gênero, cidade e (opcionalmente) a classe social.
 * O resto é a vida que aconteceu com a pessoa antes de ela ter voz: quem são
 * os pais, se estão juntos, do que vivem, se há irmãos, avós vivos, um
 * cachorro no quintal. Tudo isso é coerente com a classe e o lugar.
 */

import type { Nascer77 } from './dados77/premios77';
import { CURSO_NORMAL, cursoExisteAgora, daEscolaNormal, nomeDoCursoAgora } from './eras/base/profissoes';
import { CURSOS, curso } from './dados/cursos';
import { oficioNoLugar59 } from './sistemas/oficioNoLugar59';
import { derivarPredisposicoes } from './sistemas/pessoa';
import { predisposicoesDosAtributos, type Atributo } from './sistemas/predisposicao';
import { bairroDeOrigem, FORTUNA_INICIAL56, reservaInicial } from './sistemas/origem';
import { caminhosVazios } from './sistemas/marcas';
import { criarRng, rngDe, type Rng } from './rng';
import { geneticaDe, ancestralidadeDe, ancestralidadesDosPais, familiaInicial, misturar, perfilInicial, visualDaAncestralidade, visualDeQuemGerou, visualDosPais } from './sistemas/identidade';
import type { Classe, Genero, Origem, Pessoa, Vida, Visual } from './tipos';
import { tDe, MESES, mesDe, anoDe } from './tempo';
import { criarPessoa, vincular, visualAleatorio, visualHerdado } from './pessoas';
import { escrever, idadePessoa } from './nucleo';
import { ocupacoesDaClasse, ocupacao } from './dados/ocupacoes';
import { liquido, salarioLocal } from './sistemas/renda';
import { economiaInicial } from './sistemas/economia';
import { nomeDePet } from './sistemas/mercado';
import { municipio, nomeLugar, grandesCentros, paisDaCidade, sortearMunicipio } from './dados/lugares';
import { paisesVivenciaveis, perfilDoPais } from './mundo/registro';
import { entrarNaVida } from './mundo/vida';
import { definirMesHistorico } from './eras/base/moedas';
import { PAISES_COM_ERA, anoImperial } from './eras/base/contexto';
import { sortearNome, sortearSobrenome } from './dados/nomes';
import { estiloPara } from './sistemas/identidade';
import { nacionalidadesAoNascer } from './mundo/cidadania';
import { rendaNoPais } from './mundo/economia';
import { NOMES_PET_CACHORRO, NOMES_PET_GATO } from './dados/nomes';
import { emAnos, flex, listaNatural, artigo, capitalizar } from './texto';
import { chanceDeGemeos70, minutos70 } from './sistemas/gemeos70base';
import { corpo23Valido, sortearCorpo23 } from './v23/corpo/corpo23';
import { estaturaAdulta } from './sistemas/modalidades';
import type { ModoDoCorpo24 } from './v24/corpo/corpo24';
import { limparNome73, type NomesDaFamilia73, type Parente73 } from './dados73/nomes73';

export interface OpcoesCriacao {
  /** VIDA 73: os nomes da família escritos pelo jogador (quem ficou de fora tem o nome sorteado). Não muda nenhum sorteio. */
  nomes73?: NomesDaFamilia73;
  nome: string;
  sobrenome: string;
  genero: Genero;
  municipioId: string;
  classe?: Classe;
  /** VIDA 56: nascer numa família com fortuna (a classe vira 'alta'; a reserva da casa é a fortuna). */
  fortuna?: 'milionaria' | 'bilionaria';
  /** VIDA 57 · fase 18: a vida nasce do desafio da semana (fica marcada: a semana e o objetivo). */
  desafio57?: { semana: string; objetivo: string };
  /** Só relevante para pessoas não binárias; nos demais casos deriva do gênero. */
  podeGestar?: boolean;
  visual?: Visual;
  /** Concordância usada no texto (pessoas não binárias escolhem). */
  tratamento?: Genero;
  /** Pele, olhos e cor do cabelo vêm dos pais (o estilo de cabelo continua o escolhido). */
  herdarCores?: boolean;
  semente: number;
  ano?: number;
  /**
   * REWORK 9.6 · ATR-01: os cinco atributos escolhidos na tela Nascer (0..100). Ausente = ao acaso (da semente). Com
   * eles, a vida nasce EXATAMENTE com esses valores, e a predisposição de cada um sai deles; o resto do nascimento (a
   * família, a cidade, a aparência) é o mesmo da mesma semente ao acaso.
   */
  atributos?: Record<Atributo, number>;
  /**
   * VIDA 24: a constituição de nascença (as predisposições do corpo) — dos pais com variação (`heranca`, o padrão),
   * escolhida eixo a eixo (`escolher`, com `c` = os 12 dígitos) ou ao acaso sem olhar os pais (`acaso`); e a tendência
   * dos pelos do corpo (0 a 3). Ausente: o nascimento de antes (a constituição dos pais, sem marcar a vida).
   */
  corpo24?: { modo: ModoDoCorpo24; c?: string; pelos?: number };
  /** REWORK 10.5 · EVT-05: o que as duas vidas anteriores viveram (ids de acontecimentos e cenas) — pesa menos nesta. */
  memoria?: string[];
  /** VIDA 72: as conversas já vistas em outras vidas (ids): nesta, só depois das inéditas. */
  conversas72?: string[];
  /** VIDA 76: as frases e situações já lidas em outras vidas (chaves): nesta, só depois das inéditas. */
  lidos76?: string[];
  /**
   * ERAS HISTÓRICAS (protótipo): nascer numa época escolhida (com `ano` entre 1980 e 2025, no Brasil). A vida fica
   * marcada (`Vida.era`) e o calendário segue normalmente. Ausente: a vida contemporânea de sempre.
   */
  era?: boolean;
  /** ERAS v3: o mês (0..11) e o dia (1..31) de nascimento escolhidos (vida histórica). Ausentes: o mês sai da semente. */
  mes?: number;
  dia?: number;
  /** VIDA 70: nascer com um irmão gêmeo e chegar por adoção. Ausentes: ao acaso (raro: ~1,2% e 0,6%). */
  gemeo70?: 'nao' | 'identico' | 'diferente';
  adotado70?: boolean;
  /** VIDA 77: o jeito de nascer que uma conquista liberou. */
  nascer77?: Nascer77;
}

/**
 * ERAS HISTÓRICAS: os anos de nascimento oferecidos (ERAS v3: de 1900 a 2025; cada país tem o seu primeiro ano em
 * `eras/base/contexto.PAISES_COM_ERA` — a Argentina, 1945).
 */
export const ANOS_HISTORICOS: readonly [number, number] = [1900, 2025];

/** Quantos dias tem o mês (o calendário gregoriano, em vigor em todos os países com época desde antes de 1900). */
export const diasNoMes = (ano: number, mes: number) => new Date(Date.UTC(ano, mes + 1, 0)).getUTCDate();

/**
 * "Tudo ao acaso" (FIX pós-playtest humano): o nascimento sorteado no MUNDO, não no Brasil.
 * A ordem é a da vida: país → (divisão e) cidade do país, pelo tamanho → o sobrenome da família, pelos grupos de nomes
 * daquele lugar (que incluem as famílias de outras origens que vivem lá) → o nome, pela tradição do sobrenome. A
 * origem e a aparência NÃO saem daqui: saem dos pais (`familiaInicial` lê a tradição do sobrenome; o bebê herda).
 * O país é sorteado entre os que podem ser vividos agora (os pacotes carregados), com um peso que cresce devagar com
 * a população — a Índia aparece mais do que a Nova Zelândia, mas a Nova Zelândia aparece.
 */
export interface NascimentoSorteado { genero: Genero; nome: string; sobrenome: string; municipioId: string; semente: number }
export function pesoDoPaisAoAcaso(populacao: number | undefined): number { return Math.pow(Math.max(1, populacao ?? 5), 0.3); }
export function sortearNascimento(r: Rng, ano = 2026): NascimentoSorteado {
  const paises = paisesVivenciaveis();
  const pais = r.weighted(paises, p => pesoDoPaisAoAcaso(p.populacao))?.id ?? paises[0].id;
  const m = sortearMunicipio(() => r.next(), pais);
  const genero: Genero = r.chance(0.5) ? 'feminino' : 'masculino';
  const sobrenome = sortearSobrenome(r, m.pais, m.uf, genero);
  const nome = sortearNome(r, genero, ano, m.pais, m.uf, sobrenome);
  return { genero, nome, sobrenome, municipioId: m.id, semente: r.int(1, 2 ** 31 - 2) };
}

/** A prévia de quem nasce: o MESMO nascimento que `criarVida` fará com estas opções (o bebê e os pais), para a tela
 *  mostrar de onde os traços vêm. Não guarda nada. */
export function previaDoNascimento(o: OpcoesCriacao): { eu: Visual; mae?: Visual; pai?: Visual; atributos: Record<Atributo, number>; estatura: number; familia73: { quem: Parente73; nome: string; genero: Genero }[] } {
  const v = criarVida(o);
  const de = (k: string) => Object.entries(v.vinculos).find(([, x]) => x.parentesco === k)?.[0];
  const mae = de('mae'), pai = de('pai');
  // REWORK 9.6: os atributos com que esta vida nasce (o que a tela Nascer mostra é o que será gravado).
  const atributos = { saude: v.corpo.saude, fisico: v.corpo.forma, felicidade: v.mente.felicidade, beleza: v.corpo.aparencia, inteligencia: v.mente.cognicao };
  // VIDA 24: a altura adulta prevista (a tendência de nascença; a vida não a muda).
  return { eu: v.eu.visual, mae: mae ? v.pessoas[mae].visual : undefined, pai: pai ? v.pessoas[pai].visual : undefined, atributos, estatura: estaturaAdulta(v), familia73: familiaDaVida73(v) };
}
/** VIDA 73: a posição de cada parente de partida (a mãe, o pai, os avós de cada lado, os irmãos na ordem e o gêmeo). */
function familiaDaVida73(v: Vida): { quem: Parente73; nome: string; genero: Genero }[] {
  const de = (k: string) => Object.values(v.vinculos).filter(x => x.parentesco === k).map(x => v.pessoas[x.pessoaId]);
  const [mae] = de('mae'), [pai] = de('pai');
  const linha = (quem: Parente73, p: Pessoa) => ({ quem, nome: p.nome, genero: p.genero });
  let n = 0;
  return [
    ...(mae ? [linha('mae', mae)] : []), ...(pai ? [linha('pai', pai)] : []),
    ...de('irmao').map(p => linha(p.gemeoDe ? 'gemeo' : `irmao${++n}`, p)),
    ...de('avo').flatMap(p => {
      const lado = mae?.genitores?.includes(p.id) ? 'matern' : pai?.genitores?.includes(p.id) ? 'patern' : undefined;
      return lado ? [linha(`avo_${lado}${p.genero === 'feminino' ? 'a' : 'o'}` as Parente73, p)] : [];
    })
  ];
}
/** O corte que combina com a textura que veio dos pais (o acaso não põe "black" em cabelo liso). */
export function corteCoerente(r: Rng, genero: Genero, textura: string | undefined, atual: string): string {
  return textura ? estiloPara(r, genero, textura) : atual;
}

function hashUnit(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}

const CLASSES: Classe[] = ['vulneravel', 'trabalhadora', 'media_baixa', 'media', 'alta'];

export const ROTULO_CLASSE: Record<Classe, string> = {
  vulneravel: 'família pobre',
  trabalhadora: 'família trabalhadora',
  media_baixa: 'família de classe média baixa',
  media: 'família de classe média',
  alta: 'família de classe alta'
};

function sortearClasse(r: Rng, municipioId: string): Classe {
  const m = municipio(municipioId);
  // A distribuição é do país (a desigualdade de cada lugar); a região brasileira é uma desigualdade real do Brasil.
  const pesos: Record<Classe, number> = { ...perfilDoPais(m.pais).economia.classes };
  if (m.regiao === 'Nordeste' || m.regiao === 'Norte') { pesos.vulneravel += 10; pesos.media -= 4; pesos.alta -= 3; }
  if (m.perfil === 'metropole') { pesos.alta += 3; pesos.media += 3; }
  if (m.perfil === 'pequena') { pesos.alta -= 4; pesos.vulneravel += 6; }
  return r.weighted(CLASSES, c => Math.max(0.5, pesos[c]))!;
}

function sortearArranjo(r: Rng, classe: Classe): Origem['arranjo'] {
  const juntos = { vulneravel: 0.44, trabalhadora: 0.58, media_baixa: 0.66, media: 0.74, alta: 0.82 }[classe];
  const x = r.next();
  if (x < juntos) return 'pais_juntos';
  if (x < juntos + (1 - juntos) * 0.78) return 'mae_solo';
  if (x < juntos + (1 - juntos) * 0.88) return 'pai_solo';
  return 'avos';
}

function idadeMaterna(r: Rng, classe: Classe): number {
  const media = { vulneravel: 22, trabalhadora: 25, media_baixa: 27, media: 30, alta: 32 }[classe];
  return Math.max(16, Math.min(43, Math.round(media + r.normal() * 4.5)));
}

function empregarPai(v: Vida, r: Rng, p: Pessoa, classe: Classe, municipioId: string, podeSerDoLar: boolean): void {
  if (podeSerDoLar && r.chance(classe === 'alta' ? 0.08 : 0.16)) {
    p.ocupacao = flex(p.genero, 'do lar', 'do lar');
    p.renda = 0;
    return;
  }
  // Mistura um pouco com a classe vizinha: família não é carimbo.
  const idx = CLASSES.indexOf(classe);
  const vizinha = CLASSES[Math.max(0, Math.min(4, idx + (r.chance(0.25) ? (r.chance(0.5) ? -1 : 1) : 0)))];
  const idadeP = Math.floor((v.t - p.tNasc) / 12);
  const possiveis = ocupacoesDaClasse(vizinha, paisDaCidade(municipioId)).map(ocupacao).filter(x => x.idadeMin <= idadeP);
  if (possiveis.length === 0) {
    p.ocupacao = 'estudante';
    p.renda = 0;
    return;
  }
  const oc = oficioNoLugar59(r.pick(possiveis), municipioId);
  const bruto = salarioLocal(oc, municipioId, 0.85 + r.next() * 0.3);
  p.ocupacao = p.genero === 'feminino' ? oc.nome[1] : oc.nome[0];
  p.ocupacaoId = oc.id;
  p.renda = liquido(bruto, oc.contrato, paisDaCidade(municipioId));
  // REWORK 9.7 · NPC-02: quem já chega no jogo exercendo um ofício de formação (a médica, o dentista, o analista
  // judiciário) tem a formação dele — antes, sem `formacao`, a ficha e a carreira dos NPCs não concordavam com o cargo.
  if (!p.formacao && (oc.area || oc.escolaridade === 'superior')) {
    const nivel = oc.nivelCurso ?? (oc.escolaridade === 'superior' ? 'superior' : undefined);
    // VIDA 71: só um curso que existia; o professor do primário vem da escola normal.
    const cursos = CURSOS.filter(x => cursoExisteAgora(x.id));
    const c = daEscolaNormal(oc.id) ? curso(CURSO_NORMAL) : cursos.find(x => (!oc.area || oc.area.includes(x.area)) && (!nivel || x.nivel === nivel)) ?? (oc.area ? cursos.find(x => oc.area!.includes(x.area)) : undefined);
    // REWORK 10.6: o NOME do curso (como o tipo pede e como os filhos guardam) — antes, o id ('eng_civil'), que nenhuma
    // leitura reconhecia (a ficha, a herança da área, a coerência entre formação e cargo).
    if (c) p.formacao = nomeDoCursoAgora(c.id, c.nome);
  }
}

/** O plano de saúde da casa ao nascer: depende do sistema do país (onde o público atende todos, quase ninguém paga; onde a saúde é de seguro, quase todos têm um). */
function planoAoNascer(sistema: 'universal' | 'misto' | 'seguro', classe: Classe): boolean {
  if (sistema === 'universal') return classe === 'alta';
  if (sistema === 'seguro') return classe !== 'vulneravel';
  return classe === 'media' || classe === 'alta';
}

function avoVivo(r: Rng, idadeAvo: number): boolean {
  const p = idadeAvo < 60 ? 0.95 : idadeAvo < 70 ? 0.85 : idadeAvo < 80 ? 0.6 : idadeAvo < 90 ? 0.3 : 0.05;
  return r.chance(p);
}

export function criarVida(o: OpcoesCriacao): Vida {
  const r = criarRng(o.semente);
  const ano = o.ano ?? 2026;
  // ERAS v3: o mês escolhido substitui o sorteado (o sorteio acontece do mesmo jeito: o resto do nascimento não muda).
  const mesSorteado = r.int(0, 11);
  const t = tDe(ano, o.mes !== undefined && Number.isInteger(o.mes) && o.mes >= 0 && o.mes <= 11 ? o.mes : mesSorteado);
  const classe = o.fortuna ? 'alta' : o.classe ?? sortearClasse(r, o.municipioId);
  const arranjo = sortearArranjo(r, classe);
  const podeGestar = o.genero === 'feminino' ? true : o.genero === 'masculino' ? false : !!o.podeGestar;

  const id = `vida-${o.semente.toString(36)}`;
  const paisNatal = municipio(o.municipioId).pais;
  const perfil = perfilDoPais(paisNatal);
  // Predisposições: da semente, sem gastar o gerador (a vida criada é a mesma de antes, com elas guardadas).
  // Escolhidas na tela Nascer, as que os atributos implicam (a artística continua da semente).
  const pred = { ...derivarPredisposicoes(id), ...(o.atributos ? predisposicoesDosAtributos(o.atributos) : {}) };
  // Os sorteios do corpo saem do gerador SEMPRE, na mesma ordem de antes (o visual, a saúde, a aparência, a cabeça):
  // escolher os atributos não muda a família sorteada.
  const visual0 = o.visual ?? visualAleatorio(r, o.genero);
  const ruidoSaude = r.normal(), ruidoAparencia = r.normal(), ruidoCognicao = r.normal();
  // REWORK 9.6 · NASC/ATR: ao acaso, cada pessoa nasce diferente — a constituição, o corpo e o temperamento abrem o
  // leque (antes, todo bebê tinha felicidade 75 e físico entre 44 e 56). Um nascimento frágil (prematuro, uma
  // complicação) é raro: ~2%, da semente.
  const fragil = hashUnit(`${id}:fragil`) < 0.02;
  const acaso = {
    saude: Math.round(Math.max(30, Math.min(100, 86 + (pred.saude ?? 0) * 8 + ruidoSaude * 4 - (classe === 'vulneravel' ? 4 : 0) - (fragil ? 26 : 0)))),
    fisico: Math.round(50 + pred.fisica * 30),
    felicidade: Math.round(72 + (pred.animo ?? 0) * 14),
    beleza: Math.round(55 + ruidoAparencia * 12),
    inteligencia: Math.max(15, Math.min(95, Math.round(55 + pred.cognitiva * 10 + ruidoCognicao * 9)))
  };
  const at = o.atributos ? Object.fromEntries(Object.entries(o.atributos).map(([k, x]) => [k, Math.round(Math.max(0, Math.min(100, x)))])) as Record<Atributo, number> : acaso;
  const v: Vida = {
    versao: 20,
    id,
    rng: 0,
    seq: 0,
    t,
    eu: {
      nome: o.nome.trim(),
      sobrenome: o.sobrenome.trim(),
      genero: o.genero,
      tNasc: t,
      municipioNatal: o.municipioId,
      // Nasce da terra e dos pais, que são daqui (a família de origem é do lugar onde a vida começa).
      nacionalidades: nacionalidadesAoNascer(paisNatal, [paisNatal]),
      visual: visual0,
      tratamento: o.genero === 'nao_binario' ? o.tratamento ?? 'nao_binario' : undefined
    },
    corpo: {
      saude: at.saude,
      forma: at.fisico,
      aparencia: at.beleza,
      aparenciaBase: 0,
      condicoes: [],
      habitos: { fuma: false, bebe: 'nao', sedentario: false },
      podeGestar
    },
    mente: {
      felicidade: at.felicidade,
      estresse: 8,
      // A facilidade de aprender nasce perto da predisposição cognitiva (e o resto é acaso).
      cognicao: at.inteligencia,
      abalos: [],
      historico: []
    },
    predisposicoes: pred,
    personalidade: {
      tracos: { empatia: 0, generosidade: 0, disciplina: 0, impulsividade: 0, coragem: 0, sociabilidade: 0, independencia: 0, familia: 0 },
      evidencias: []
    },
    pessoas: {},
    vinculos: {},
    origem: { classe, arranjo, reserva: reservaInicial(id, classe), bairro: bairroDeOrigem(id, classe, o.municipioId) },
    moradia: {
      tipo: 'pais',
      municipioId: o.municipioId,
      aluguel: 0,
      padrao: { vulneravel: 1, trabalhadora: 2, media_baixa: 3, media: 3, alta: 5 }[classe] + (classe === 'media' && r.chance(0.4) ? 1 : 0),
      tInicio: t
    },
    educacao: { escolaridade: 'nenhuma', evadiu: false, concluidos: [], enem: [], postura: 'normal', cursinho: false },
    trabalho: { historico: [], experiencia: {}, candidaturas: [], contribuicao: 0, licencas: [], horasExtras: false },
    financas: {
      conta: 0, investimentos: [], dividas: [], bens: [],
      estilo: 'modesto', planoDeSaude: planoAoNascer(perfil.saude.sistema, classe), negativado: false, razao: [], historico: []
    },
    // A economia tem semente própria, derivada — criar a vida não consome o gerador dela.
    economia: economiaInicial(((o.semente ^ 0x6a09e667) >>> 0) % 2 ** 30 + 1, t),
    processos: [],
    rotinas: [],
    fatos: {},
    biografia: [],
    momento: null,
    ocorrencias: [],
    ...(o.conversas72?.length ? { pessoas72: { antes: o.conversas72 } } : {}),
    ...(o.lidos76?.length ? { lidos76: { antes: o.lidos76, aqui: [] } } : {}),
    ...(o.memoria?.length ? { memoriaDeVidas: [...new Set(o.memoria)].slice(0, 700), memoriaContagem52: contarMemoria52(o.memoria) } : {}),
    anoAtual: { acoes: [] },
    luto: [],
    caminhos: caminhosVazios(),
    ...(o.era && PAISES_COM_ERA[paisNatal] !== undefined && ano >= PAISES_COM_ERA[paisNatal] && ano <= ANOS_HISTORICOS[1] ? { era: {
      pais: paisNatal, ano, decada: Math.floor(ano / 10) * 10, vistos: [],
      ...(o.dia !== undefined && Number.isInteger(o.dia) && o.dia >= 1 && o.dia <= diasNoMes(ano, mesDe(t)) ? { dia: o.dia } : {}),
      // A cidade partilhada (Berlim): de que lado a família mora, da semente (não gasta o acaso do nascimento).
      ...(paisNatal === 'DE' ? { partilha: rngDe(`${o.semente}`, 'era-partilha').next() } : {})
    } } : {})
  };
  if (v.era) v.educacao.escolas = {}; // VIDA 71: os nomes das escolas da época (`formacao`)
  // A moeda e o salário mínimo do texto de nascimento são os do mês em que se nasce (a vida contemporânea, a de sempre).
  if (v.era) entrarNaVida(v); else definirMesHistorico(null);
  v.eu.visual = o.visual ?? v.eu.visual;
  v.corpo.aparenciaBase = v.corpo.aparencia;

  const cidade = o.municipioId;
  const sob = v.eu.sobrenome;

  // -------------------------------------------------------------- Pais
  const idadeMae = idadeMaterna(r, classe);
  const idadePai = Math.max(17, idadeMae + r.int(-2, 8));
  // REWORK 4: a família da primeira geração — o pai pela tradição do sobrenome escolhido (ou pelo lugar), a mãe quase
  // sempre de origem próxima, às vezes de outra. Depois disso, os PAIS são a fonte de quem nasce (`identidade`).
  const fam = familiaInicial(id, paisNatal, sob);
  const mae = criarPessoa(v, r, { genero: 'feminino', idade: idadeMae, municipioId: cidade, sobrenome: r.chance(0.5) ? sob : undefined, familia: fam.mae });
  // VIDA 73: o nome escolhido entra DEPOIS de a pessoa existir: o sorteio dela (e o de quem vem a seguir) é o mesmo.
  const batizar73 = (p: Pessoa | undefined, quem: Parente73) => { const n = p && limparNome73(o.nomes73?.[quem]); if (p && n) p.nome = n; };
  batizar73(mae, 'mae');
  const temPai = arranjo !== 'mae_solo' || r.chance(0.7);
  const pai = temPai ? criarPessoa(v, r, { genero: 'masculino', idade: idadePai, municipioId: cidade, sobrenome: sob, familia: fam.pai }) : undefined;
  batizar73(pai, 'pai');
  const ancFilhos = misturar(mae.ancestralidade, pai?.ancestralidade ?? fam.pai.ancestralidade)!;
  v.eu.ancestralidade = ancFilhos;
  v.eu.tradicao = (pai ?? mae).tradicao ?? mae.tradicao;

  // Traços herdados: o bebê puxa os pais em tudo o que é genético (o penteado escolhido pelo jogador fica).
  if (!o.visual || o.herdarCores) {
    const herd = visualHerdado(r, o.genero, geneticaDe(mae), geneticaDe(pai), ancFilhos);
    // Tudo o que é genético vem dos pais (os traços de sempre e os universais da Aparência 2.0); o corte e a barba
    // escolhidos ficam.
    const { cabelo: _corte, barba: _barba, bigode: _bigode, ...geneticos } = herd;
    void _corte; void _barba; void _bigode;
    v.eu.visual = { ...v.eu.visual, ...geneticos, ...(o.visual ? {} : { cabelo: herd.cabelo }) };
  }

  // VIDA 24: a constituição de nascença (as predisposições) — herdada, escolhida ou ao acaso. Um gerador próprio (da
  // semente): escolher o corpo não muda a família nem o resto do nascimento.
  if (o.corpo24) {
    const q = o.corpo24;
    const vis = v.eu.visual;
    if (q.modo === 'escolher' && corpo23Valido(q.c)) vis.corpo23 = q.c;
    else if (q.modo === 'acaso') vis.corpo23 = sortearCorpo23(`acaso24:${o.semente}`) ?? '222222222222';
    else if (!vis.corpo23) vis.corpo23 = sortearCorpo23(`heranca24:${o.semente}`, [mae.visual?.corpo23, pai?.visual?.corpo23]) ?? '222222222222';
    if (q.pelos !== undefined) { const n = Math.round(q.pelos); if (n >= 1 && n <= 3) vis.pelos23 = n; else delete vis.pelos23; }
    v.corpo.nasc24 = q.modo;
  }

  const comMae = arranjo === 'pais_juntos' || arranjo === 'mae_solo';
  const comPai = arranjo === 'pais_juntos' || arranjo === 'pai_solo';
  empregarPai(v, r, mae, classe, cidade, arranjo === 'pais_juntos');
  if (pai) empregarPai(v, r, pai, classe, cidade, false);
  if (pai && arranjo === 'pais_juntos') { mae.parceiroId = pai.id; pai.parceiroId = mae.id; }
  // VIDA 56: a família com fortuna. Quem sustenta a casa é dono do negócio; a reserva da casa é a fortuna.
  if (o.fortuna) {
    const rf = criarRng(o.semente + 5601);
    const pais56 = paisDaCidade(cidade);
    const [de, ate] = FORTUNA_INICIAL56[o.fortuna];
    v.origem.fortuna = o.fortuna;
    v.origem.reserva = Math.round(rendaNoPais(pais56, de + rf.next() * (ate - de)) / 1000) * 1000;
    const dono = (pai && arranjo !== 'mae_solo' ? pai : mae);
    for (const p of [mae, pai].filter((x): x is Pessoa => !!x)) {
      const eDono = p === dono;
      if (!eDono && p.renda === 0) continue;
      p.ocupacao = o.fortuna === 'bilionaria'
        ? (eDono ? flex(p.genero, 'dono de um grupo de empresas', 'dona de um grupo de empresas') : flex(p.genero, 'conselheiro das empresas da família', 'conselheira das empresas da família'))
        : (eDono ? flex(p.genero, 'empresário', 'empresária') : flex(p.genero, 'sócio da empresa da família', 'sócia da empresa da família'));
      p.ocupacaoId = undefined;
      p.renda = rendaNoPais(pais56, Math.round((o.fortuna === 'bilionaria' ? 1_500_000 + rf.next() * 3_500_000 : 90_000 + rf.next() * 160_000) * (eDono ? 1 : 0.4)));
    }
  }
  const [grandeCentro, outraCapital] = grandesCentros(paisNatal);
  if (pai && arranjo === 'mae_solo' && r.chance(0.3)) pai.municipioId = r.chance(0.5) ? cidade : grandeCentro;

  vincular(v, mae, { parentesco: 'mae', origem: 'familia', proximidade: comMae ? 90 : 45, convivio: comMae ? ['casa'] : [] });
  if (pai) vincular(v, pai, { parentesco: 'pai', origem: 'familia', proximidade: comPai ? 85 : 25, convivio: comPai ? ['casa'] : [] });

  // -------------------------------------------------------------- Avós
  const avosCriados: Pessoa[] = [];
  const avosDe: Record<string, Pessoa[]> = {};
  const ladoMae = mae.sobrenome;
  for (const [genero, base, sobrenome] of [
    ['feminino', idadeMae, ladoMae], ['masculino', idadeMae, ladoMae],
    ['feminino', idadePai, sob], ['masculino', idadePai, sob]
  ] as [Genero, number, string][]) {
    if (!pai && sobrenome === sob && base === idadePai) continue;
    const idadeAvo = base + r.int(20, 32);
    if (!avoVivo(r, idadeAvo)) continue;
    // Os avós: gente de quem o pai ou a mãe herdou (a ancestralidade se divide entre os dois; o rosto lembra o do filho).
    const filhoDoLado = sobrenome === ladoMae && base === idadeMae ? mae : pai!;
    const [ancA, ancB] = ancestralidadesDosPais(rngDe(id, 'avos', filhoDoLado.id), ancestralidadeDe(filhoDoLado));
    const avo = criarPessoa(v, r, { genero, idade: idadeAvo, municipioId: r.chance(0.7) ? cidade : v.moradia.municipioId, sobrenome, familia: { ancestralidade: genero === 'feminino' ? ancA : ancB, tradicao: filhoDoLado.tradicao } });
    avo.visual = visualDeQuemGerou(rngDe(avo.id, 'avo'), genero, avo.ancestralidade!, geneticaDe(filhoDoLado)!);
    batizar73(avo, `avo_${filhoDoLado === mae ? 'matern' : 'patern'}${genero === 'feminino' ? 'a' : 'o'}` as Parente73);
    (avosDe[filhoDoLado.id] ??= []).push(avo);
    if (idadeAvo >= 62) {
      avo.ocupacao = flex(genero, 'aposentado', 'aposentada');
      avo.renda = rendaNoPais(paisNatal, 1800);
    } else {
      empregarPai(v, r, avo, classe, avo.municipioId, true);
    }
    avosCriados.push(avo);
    const criadoPorAvos = arranjo === 'avos' && genero === 'feminino' && sobrenome === ladoMae;
    vincular(v, avo, { parentesco: 'avo', origem: 'familia', proximidade: criadoPorAvos ? 92 : r.int(45, 75), convivio: criadoPorAvos ? ['casa'] : [] });
  }
  if (arranjo === 'avos' && !avosCriados.some(a => v.vinculos[a.id].convivio.includes('casa'))) {
    const avo = criarPessoa(v, r, { genero: 'feminino', idade: idadeMae + r.int(20, 28), municipioId: cidade, sobrenome: ladoMae });
    batizar73(avo, 'avo_materna');
    avo.ocupacao = 'aposentada';
    avo.renda = rendaNoPais(paisNatal, 1800);
    vincular(v, avo, { parentesco: 'avo', origem: 'familia', proximidade: 92, convivio: ['casa'] });
    avosCriados.push(avo);
  }
  // Avós que criam o neto: a mãe mora em outro lugar.
  if (arranjo === 'avos') v.vinculos[mae.id].convivio = [];
  // REWORK 7.5: a árvore sabe de quem a mãe e o pai são filhos (antes os avós ficavam soltos: a ficha do avô dizia
  // "não tem filhos", e a morte dele não chegava ao filho). Os dois avós do mesmo lado formam o casal.
  if (arranjo === 'avos' && !avosDe[mae.id]?.length) { const a = avosCriados.find(x => v.vinculos[x.id].convivio.includes('casa')); if (a) avosDe[mae.id] = [a]; }
  for (const filho of [mae, pai]) {
    const avs = filho ? avosDe[filho.id] ?? [] : [];
    if (!filho || !avs.length) continue;
    filho.genitores = avs.map(a => a.id);
    if (avs.length === 2) { avs[0].parceiroId = avs[1].id; avs[1].parceiroId = avs[0].id; }
  }

  // ----------------------------------------------------------- Irmãos
  const maxIrmaos = { vulneravel: 3, trabalhadora: 2, media_baixa: 2, media: 1, alta: 1 }[classe];
  const nIrmaos = Math.min(maxIrmaos, Math.max(0, Math.round(r.next() * (maxIrmaos + 0.6) - 0.3)), Math.max(0, Math.floor((idadeMae - 17) / 2)));
  const irmaosCriados: Pessoa[] = [];
  for (let i = 0; i < nIrmaos; i++) {
    // VIDA 12.5: o irmão mais velho também respeita a idade do pai (antes, pai de 14 anos em ~1% das vidas).
    const idadeIrmao = r.int(1, Math.max(1, Math.min(14, idadeMae - 17, pai ? idadePai - 17 : 14)));
    const g: Genero = r.chance(0.5) ? 'masculino' : 'feminino';
    const irmao = criarPessoa(v, r, { genero: g, idade: idadeIrmao, municipioId: cidade, sobrenome: sob, visual: visualHerdado(r, g, geneticaDe(mae), geneticaDe(pai), ancFilhos), familia: { ancestralidade: ancFilhos, tradicao: v.eu.tradicao } });
    irmao.ocupacao = idadeIrmao >= 4 ? 'estudante' : undefined;
    // REWORK 9.7 · NPC-02: o irmão é filho dos mesmos pais (antes, só os irmãos nascidos depois sabiam: a herança real,
    // que procura os herdeiros por `genitores`, deixava os irmãos de partida de fora).
    irmao.genitores = pai ? [mae.id, pai.id] : [mae.id];
    irmaosCriados.push(irmao);
    batizar73(irmao, `irmao${irmaosCriados.length}`);
    vincular(v, irmao, { parentesco: 'irmao', origem: 'familia', proximidade: r.int(60, 80), convivio: ['casa'] });
  }

  // ------------------------------------------------------ Tios e primos
  const nTios = r.int(1, classe === 'vulneravel' || classe === 'trabalhadora' ? 3 : 2);
  for (let i = 0; i < nTios; i++) {
    const lado = r.chance(0.5) ? mae : pai ?? mae;
    const g: Genero = r.chance(0.5) ? 'masculino' : 'feminino';
    // VIDA 12.5 (B1): o tio nasce quando os avós já tinham 16 anos ou mais (antes: avô 20 anos mais velho que o pai e tio
    // até 8 anos mais velho ⇒ avó de 12 anos no nascimento do tio, em 6,5% das vidas).
    const tetoDoTio = Math.min(200, ...(avosDe[lado.id] ?? []).map(a => Math.floor((v.t - a.tNasc) / 12) - 16));
    const tio = criarPessoa(v, r, { genero: g, idade: Math.max(18, Math.min(tetoDoTio, (lado === mae ? idadeMae : idadePai) + r.int(-8, 8))), municipioId: r.chance(0.65) ? cidade : r.pick([grandeCentro, outraCapital, cidade]), sobrenome: lado.sobrenome, familia: { ancestralidade: ancestralidadeDe(lado), tradicao: lado.tradicao } });
    // O tio é irmão do pai ou da mãe: filho dos mesmos avós (quando eles existem no jogo), parecido sem ser igual.
    { const avs = avosDe[lado.id] ?? []; const ra = rngDe(tio.id, 'tio'); tio.visual = avs.length ? visualDosPais(ra, g, ancestralidadeDe(lado), geneticaDe(avs[0]), geneticaDe(avs[1]) ?? geneticaDe(lado)) : visualDosPais(ra, g, ancestralidadeDe(lado), geneticaDe(lado), visualDeQuemGerou(ra, g, ancestralidadeDe(lado), geneticaDe(lado)!)); }
    empregarPai(v, r, tio, classe, tio.municipioId, false);
    if (lado.genitores?.length) tio.genitores = [...lado.genitores];
    vincular(v, tio, { parentesco: 'tio', origem: 'familia', proximidade: r.int(30, 60) });
    if (r.chance(0.6)) {
      const nPrimos = r.int(1, 2);
      for (let k = 0; k < nPrimos; k++) {
        const gp: Genero = r.chance(0.5) ? 'masculino' : 'feminino';
        const primo = criarPessoa(v, r, { genero: gp, idade: Math.max(0, r.int(-3, 7)), municipioId: tio.municipioId, sobrenome: tio.sobrenome, familia: { ancestralidade: ancestralidadeDe(tio), tradicao: tio.tradicao } });
        // O primo: filho do tio e de alguém de fora da família (de origem do lugar).
        { const rp = rngDe(primo.id, 'primo'); const ancConj = perfilInicial(rp, paisNatal).mix; const conj = visualDaAncestralidade(rp, g === 'masculino' ? 'feminino' : 'masculino', ancConj); primo.ancestralidade = misturar(ancestralidadeDe(tio), ancConj); primo.visual = visualDosPais(rp, gp, primo.ancestralidade!, geneticaDe(tio), conj); }
        vincular(v, primo, { parentesco: 'primo', origem: 'familia', proximidade: r.int(25, 50) });
      }
    }
  }

  // --------------------------------------------------------------- Pet
  const chancePet = { vulneravel: 0.3, trabalhadora: 0.38, media_baixa: 0.42, media: 0.45, alta: 0.4 }[classe];
  if (arranjo !== 'avos' && r.chance(chancePet)) {
    const especie = r.chance(0.72) ? 'cachorro' : 'gato';
    const pet = criarPessoa(v, r, { especie, idade: r.int(1, 6), municipioId: cidade, nome: r.pick(especie === 'cachorro' ? NOMES_PET_CACHORRO : NOMES_PET_GATO), sobrenome: '' });
    const rp = criarRng((o.semente ^ 0x5bd1e995) >>> 0);
    pet.nome = nomeDePet(rp, especie, pet.genero, paisDaCidade(cidade));
    const porte = especie === 'gato' ? 'pequeno' : rp.pick(['pequeno', 'medio', 'grande'] as const);
    pet.pet = { porte, origem: 'familia', tChegada: t - (Math.floor((t - pet.tNasc) / 12) * 12), tutor: 'familia', jeito: especie === 'gato' ? 'dono da casa' : 'fiel, late para o carteiro', vidaMax: especie === 'gato' ? rp.int(13, 18) : porte === 'pequeno' ? rp.int(13, 16) : porte === 'medio' ? rp.int(11, 14) : rp.int(9, 12) };
    vincular(v, pet, { parentesco: 'pet', origem: 'familia', proximidade: 60, convivio: ['casa'] });
  }

  // O nascimento é o primeiro marco da história com os pais.
  for (const g of [mae, pai]) if (g) v.vinculos[g.id].historia.push({ t: v.t, texto: `Você nasceu, em ${MESES[mesDe(v.t)]} de ${anoDe(v.t)}.`, tipo: 'inicio', peso: 3 });

  // -------------------------------------------------------- Nascimento
  escreverNascimento(v, r, { mae, pai, arranjo, irmaos: irmaosCriados, avos: avosCriados, classe });

  // VIDA 70: a adoção e o irmão gêmeo entram por último, com sorteio próprio (sem eles, o nascimento é o de sempre).
  const ro = rngDe(id, 'origem70', 'nascer');
  if (o.adotado70 ?? ro.next() < 0.006) chegarPorAdocao70(v, ro, o, mae, arranjo === 'mae_solo' ? undefined : pai, arranjo);
  const xg = rngDe(id, 'gemeos70', 'nascer').next(), cg = chanceDeGemeos70(v, mae.id);
  const gemeo = o.gemeo70 ?? (xg < cg.identicos ? 'identico' : xg < cg.identicos + cg.diferentes ? 'diferente' : 'nao');
  if (gemeo !== 'nao') nascerComGemeo70(v, gemeo === 'identico', mae, pai, limparNome73(o.nomes73?.gemeo));

  if (o.nascer77) nascerComo77(v, o.nascer77, mae, arranjo === 'mae_solo' ? undefined : pai, { sobrenome: sob, idadeMae });

  if (o.desafio57) v.desafio57 = { semana: o.desafio57.semana, objetivo: o.desafio57.objetivo };
  v.rng = r.estado();
  return v;
}

/** VIDA 77: o começo escolhido na tela Nascer, com sorteio próprio (sem ele, o nascimento é o de sempre). */
function nascerComo77(v: Vida, qual: Nascer77, mae: Pessoa, pai: Pessoa | undefined, x: { sobrenome: string; idadeMae: number }): void {
  const r = rngDe(v.id, 'nascer77', qual), cidade = v.moradia.municipioId, g = () => (r.chance(0.5) ? 'masculino' : 'feminino') as Genero;
  if (qual === 'casa_cheia') {
    const ja = Object.values(v.vinculos).filter(y => y.parentesco === 'irmao').map(y => idadePessoa(v, v.pessoas[y.pessoaId]));
    const teto = Math.max(1, Math.min(14, x.idadeMae - 17, pai ? idadePessoa(v, pai) - 17 : 14));
    for (let i = 1; i <= teto && ja.length < 3; i++) {
      if (ja.some(y => Math.abs(y - i) < 1)) continue;
      const genero = g(), p = criarPessoa(v, r, { genero, idade: i, municipioId: cidade, sobrenome: x.sobrenome, visual: visualHerdado(r, genero, geneticaDe(mae), geneticaDe(pai), v.eu.ancestralidade), familia: { ancestralidade: v.eu.ancestralidade!, tradicao: v.eu.tradicao! } });
      p.ocupacao = i >= 4 ? 'estudante' : undefined; p.genitores = pai ? [mae.id, pai.id] : [mae.id];
      vincular(v, p, { parentesco: 'irmao', origem: 'familia', proximidade: r.int(60, 80), convivio: ['casa'] }); ja.push(i);
    }
  } else if (qual === 'bicho_de_casa') {
    const genero = g() as 'masculino' | 'feminino', p = criarPessoa(v, r, { especie: 'cachorro', idade: 1, municipioId: cidade, nome: genero === 'feminino' ? r.pick(['Pipoca', 'Mel', 'Estrela', 'Bolota']) : r.pick(['Bento', 'Tobias', 'Farofa', 'Biscoito']), sobrenome: '', genero });
    p.pet = { porte: 'medio', origem: 'familia', tChegada: v.t - 6, tutor: 'familia', jeito: genero === 'feminino' ? 'paciente, dorme na porta do quarto' : 'paciente, dorme na porta do quarto', vidaMax: 15 };
    vincular(v, p, { parentesco: 'pet', origem: 'familia', proximidade: 60, convivio: ['casa'] });
  } else if (qual === 'caderneta') v.fatos['caderneta77'] = v.t;
  else {
    const genero = g(), p = criarPessoa(v, r, { genero, idade: r.int(24, 45), municipioId: cidade });
    vincular(v, p, { origem: 'familia', proximidade: 70, convivio: [] });
    v.vinculos[p.id].estagio = 'amigo_proximo';
    v.vinculos[p.id].historia.push({ t: v.t, texto: `${genero === 'feminino' ? 'Virou a sua madrinha' : 'Virou o seu padrinho'} no dia em que você nasceu.`, tipo: 'inicio', peso: 3 });
    v.fatos[`padrinho77_${p.id}`] = v.t;
  }
}

/**
 * VIDA 70: chegar por adoção, com poucos dias de vida. O rosto e as origens são os de quem gerou (gente que a vida ainda
 * não conhece); a família, o sobrenome e a tradição são os de quem criou. Escolhida na tela Nascer, a história é contada
 * desde cedo; vinda do acaso, em quatro de cada dez casas ninguém conta (`v70/origem70`).
 */
function chegarPorAdocao70(v: Vida, r: Rng, o: OpcoesCriacao, mae: Pessoa, pai: Pessoa | undefined, arranjo: Origem['arranjo']): void {
  const escondida = o.adotado70 === undefined && r.chance(0.4);
  const pais = municipio(o.municipioId).pais;
  const a = perfilInicial(r, pais).mix, b = perfilInicial(r, pais).mix, anc = misturar(a, b)!;
  v.eu.adotado70 = true;
  v.eu.ancestralidade = anc;
  if (!o.visual || o.herdarCores) {
    const { cabelo, barba: _barba, bigode: _bigode, ...genes } = visualHerdado(r, o.genero, visualDaAncestralidade(r, 'feminino', a), visualDaAncestralidade(r, 'masculino', b), anc);
    void _barba; void _bigode;
    const corpo = o.corpo24 && o.corpo24.modo !== 'heranca' ? v.eu.visual.corpo23 : sortearCorpo23(`adocao70:${o.semente}`);
    v.eu.visual = { ...v.eu.visual, ...genes, ...(o.visual ? {} : { cabelo }), ...(corpo ? { corpo23: corpo } : {}) };
  }
  if (escondida) { v.fatos['adocao_escondida70'] = v.t; return; }
  const g = v.eu.tratamento ?? v.eu.genero;
  const quem = arranjo === 'pais_juntos' && pai ? `${mae.nome} e ${pai.nome}` : arranjo === 'pai_solo' && pai ? pai.nome : mae.nome;
  const e = v.biografia.find(x => x.tema === 'nascimento');
  if (e) e.texto = `Nasceu em ${MESES[mesDe(v.t)]} de ${anoDe(v.t)}${anoImperial(v)}, em ${nomeLugar(v.eu.municipioNatal)}. Com poucos dias de vida, foi ${flex(g, 'adotado', 'adotada', 'adotade')} por ${quem}.`;
  for (const p of [mae, pai]) { const h = p && v.vinculos[p.id]?.historia.find(x => x.tipo === 'inicio'); if (h) h.texto = `Você chegou em casa com poucos dias de vida, em ${MESES[mesDe(v.t)]} de ${anoDe(v.t)}.`; }
}

/** VIDA 70: o irmão gêmeo, nascido minutos antes ou depois. É um irmão como os outros (o mesmo vínculo), com `gemeoDe`. */
function nascerComGemeo70(v: Vida, identico: boolean, mae: Pessoa, pai: Pessoa | undefined, nome73 = ''): void {
  const r = rngDe(v.id, 'gemeos70', 'irmao');
  const genero: Genero = identico ? (v.eu.genero === 'nao_binario' ? (v.corpo.podeGestar ? 'feminino' : 'masculino') : v.eu.genero) : r.chance(0.5) ? 'masculino' : 'feminino';
  const anc = v.eu.ancestralidade;
  const visual = identico ? structuredClone(v.eu.visual) : v.eu.adotado70 ? visualHerdado(r, genero, v.eu.visual, v.eu.visual, anc) : visualHerdado(r, genero, geneticaDe(mae), geneticaDe(pai), anc);
  const irmao = criarPessoa(v, r, { genero, idade: 0, municipioId: v.moradia.municipioId, sobrenome: v.eu.sobrenome, visual, familia: { ancestralidade: anc, tradicao: v.eu.tradicao } });
  if (nome73) irmao.nome = nome73;
  irmao.tNasc = v.eu.tNasc;
  irmao.municipioNatal = v.eu.municipioNatal;
  irmao.nacionalidades = [...v.eu.nacionalidades];
  irmao.genitores = pai ? [mae.id, pai.id] : [mae.id];
  if (v.eu.adotado70) irmao.adotado70 = true;
  irmao.gemeoDe = 'eu'; v.eu.gemeoDe = irmao.id;
  if (identico) { irmao.identico70 = true; v.eu.identico70 = true; }
  const min = r.int(3, 28), depois = r.chance(0.5);
  if (depois) irmao.minutos70 = min; else v.eu.minutos70 = min;
  const vin = vincular(v, irmao, { parentesco: 'irmao', origem: 'familia', proximidade: 88, convivio: ['casa'] });
  vin.historia.push({ t: v.t, texto: `Vocês nasceram no mesmo dia, com ${minutos70(min)} de diferença.`, tipo: 'inicio', peso: 3 });
  escrever(v, { texto: `${depois ? `${capitalizar(minutos70(min))} depois` : `${capitalizar(minutos70(min))} antes`}, nasceu ${irmao.nome}, ${flex(genero, 'seu irmão gêmeo', 'sua irmã gêmea', 'sue irmane gêmee')}${identico ? flex(genero, ', idêntico a você', ', idêntica a você', ', idêntique a você') : ''}.`, relevancia: 'marco', tema: 'nascimento', tom: 'bom', pessoas: [irmao.id] });
}

function escreverNascimento(
  v: Vida,
  r: Rng,
  c: { mae: Pessoa; pai?: Pessoa; arranjo: Origem['arranjo']; irmaos: Pessoa[]; avos: Pessoa[]; classe: Classe }
): void {
  const g = v.eu.tratamento ?? v.eu.genero;
  const mes = MESES[mesDe(v.t)];
  const nascido = flex(g, 'Nasceu', 'Nasceu');
  const lugar = nomeLugar(v.eu.municipioNatal);
  const oc = (p: Pessoa) => (p.ocupacao ? `, ${p.ocupacao}` : '');
  let pais: string;
  if (c.arranjo === 'pais_juntos' && c.pai) {
    pais = `${flex(g, 'filho', 'filha', 'filhe')} de ${c.mae.nome}${oc(c.mae)}, e ${c.pai.nome}${oc(c.pai)}`;
  } else if (c.arranjo === 'mae_solo') {
    pais = `${flex(g, 'filho', 'filha', 'filhe')} de ${c.mae.nome}${oc(c.mae)}, que ${c.pai ? `criou ${flex(g, 'o bebê', 'a bebê', 'o bebê')} sem ${c.pai.nome} por perto` : 'assumiu tudo sozinha'}`;
  } else if (c.arranjo === 'pai_solo' && c.pai) {
    pais = `${flex(g, 'filho', 'filha', 'filhe')} de ${c.pai.nome}${oc(c.pai)}, que ficou com a criação quando ${c.mae.nome} foi embora`;
  } else {
    const avo = c.avos.find(a => v.vinculos[a.id]?.convivio.includes('casa'));
    pais = `${flex(g, 'filho', 'filha', 'filhe')} de ${c.mae.nome}, e desde cedo aos cuidados da avó ${avo?.nome ?? ''}`.trim();
  }

  escrever(v, {
    texto: `${nascido} em ${v.era?.dia ? `${v.era.dia === 1 ? '1º' : v.era.dia} de ` : ''}${mes} de ${anoDe(v.t)}${anoImperial(v)}, em ${lugar}, ${pais}.`,
    relevancia: 'marco',
    tema: 'nascimento',
    tom: 'bom',
    pessoas: [c.mae.id, ...(c.pai ? [c.pai.id] : [])]
  });

  const detalhes: string[] = [];
  if (c.irmaos.length === 1) {
    const i = c.irmaos[0];
    detalhes.push(`${flex(i.genero, 'O irmão', 'A irmã')} ${i.nome}, ${v.t - i.tNasc < 12 ? 'ainda bebê' : `de ${emAnos(Math.floor((v.t - i.tNasc) / 12))}`}, ganhou companhia`);
  } else if (c.irmaos.length > 1) {
    detalhes.push(`A casa já tinha ${listaNatural(c.irmaos.map(i => i.nome))}`);
  }
  const avosVivos = c.avos.length;
  if (avosVivos > 0 && c.arranjo !== 'avos') {
    if (avosVivos === 1) {
      const a = c.avos[0];
      detalhes.push(`${artigo(a.genero).toUpperCase()} ${flex(a.genero, 'avô', 'avó')} ${a.nome} foi ${flex(a.genero, 'o primeiro', 'a primeira')} a chegar no hospital`);
    } else {
      detalhes.push(`Os avós fizeram fila para conhecer ${flex(g, 'o neto', 'a neta', 'e nete')}`);
    }
  }
  const casa = {
    vulneravel: 'A casa era pequena e o dinheiro, contado',
    trabalhadora: 'Em casa, o dinheiro dava para o mês, sem sobra',
    media_baixa: 'A família vivia com o básico garantido e pouca folga',
    media: 'A família tinha uma vida confortável',
    alta: 'A família tinha dinheiro de sobra'
  }[c.classe];
  detalhes.push(casa);
  if (detalhes.length > 0) {
    escrever(v, { texto: detalhes.join('. ') + '.', relevancia: 'biografia', tema: 'familia', pessoas: [...c.irmaos.map(i => i.id)] });
  }
  void r;
}

/** VIDA 52: em quantas das vidas lembradas cada id apareceu (a memória chega como a lista das vidas, uma depois da outra). */
function contarMemoria52(xs: string[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const x of xs) out[x] = (out[x] ?? 0) + 1;
  return out;
}
