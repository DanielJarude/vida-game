/**
 * Situações de carreira (pacote pós-playtest): o trabalho não é só "passou
 * um ano, os números foram calculados". De vez em quando — nunca todo ano —
 * a carreira produz um MOMENTO:
 *
 *   contexto profissional → situação significativa → o jogador escolhe a
 *   INTENÇÃO → o motor consulta o estado real → desfecho → consequência →
 *   memória (quando marca)
 *
 * ESCOLHA NÃO É RESULTADO. Cada intenção tem um RISCO (o quanto espalha os
 * desfechos para os extremos) e FATORES vindos do estado (técnica contra a
 * divisão, leitura de jogo, fôlego, cabeça, competência, clima, coragem…).
 * A soma vira a chance de dar certo; o risco decide se o certo é brilhante
 * e o errado é desastre:
 *
 *   s = logística(fatores)      ótimo = s·risco   bom = s·(1−risco)
 *                               ruim = (1−s)·(1−risco)   péssimo = (1−s)·risco
 *
 * "Tentar o passe arriscado" não é "dar a assistência": pode dar, pode a
 * jogada morrer no atacante, pode virar contra-ataque.
 *
 * A arquitetura é de MODELOS com dados (contexto sorteado e guardado,
 * intenções, desfechos com efeitos sobre o estado) — servindo ao futebol,
 * à medicina, à academia, à atuação, ao negócio e ao emprego comum. A
 * profundidade varia por carreira; o trabalho comum também é biografia.
 *
 * O contexto sorteado (o minuto, o placar, o caso) fica em
 * `caminhos.situacao` e a decisão `car_situacao` o mostra; o que aconteceu
 * fica em `caminhos.situacoes` (a tela de Trabalho lê) e, quando marca, na
 * Linha da Vida.
 */

import { desgastar } from './desgastePolitico';
import { dinheiroCurto as moedaCurta, comPreposicao } from '../texto';
import type { Rng } from '../rng';
import { clamp, rngDe } from '../rng';
import type { Posicao, RegistroDeSituacao, Vida } from '../tipos';
import { escrever, idade } from '../nucleo';
import { flex, ge } from '../texto';
import { haTV } from './midias71';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { doClube, noClube, oClube, peloClube } from '../dados/clubes';
import { cursoOuNulo } from '../dados/cursos';
import { OCUPACOES } from '../dados/ocupacoes';
import { estatura, funcaoBasquete, vantagemDeEstatura } from './modalidades';
import { categoriaDeLuta, funcaoVolei, provaDe } from './provas';
import { NOME_MOD } from './esporte';
import { registrarNoMandato, NOME_PRIORIDADE } from './politica';
import { novaOportunidade } from './oportunidades';
import { lesionar } from './lesoes';
import { especialidadeMedica } from './medicina';
import { criarPessoa, vincular } from '../pessoas';
import { lembrarCom } from '../nucleo';
import { habilidade } from './frentes';
import { barraDaDivisao, carreirasEsportivas, nomePosicao, OCUPACOES_DE_ATLETA, posicaoDe } from './esporte';
import { climaDe, mexerNoClima } from './profissao';
import { negocioAtivo } from './negocio';
import { empregoAcademico, publicarArtigo, registrarProducao, vidaAcademica } from './academia';
import { mercadoDoTrabalho } from './mercados';
import { marcar } from './marcas';
import { daCompeticao, registrarConquista } from './palmares';
import { anoDe } from '../tempo';
import { classificadoParaFinalNacional, faseTenisPlausivel, naFaseTenis, registrarFaseTenis, registrarFinalNacional } from './esportes129';
import { OCUPACAO_TECNICO, decidirFinal, deixarOClube, demitirDoComando, passagemAtual, trabalhoDoTecnico } from './tecnico';
import { economiaLocal } from '../dados/lugares';
import { MODELOS_ARTE_11 } from './situacoesArte';
import { safrasAVenda18, venderSafras18 } from '../v18/rural/fazenda18';
import { modelosComMemoria } from './situacoesMemoria';
import { MODELOS_125 } from './situacoes125';
import { MODELOS_126, TRILHAS_SEM_ESCRITORIO } from './situacoes126';
import { noTrabalho } from './ambiente';
import { MODELOS_71 } from './situacoes71';
import { MODELOS_ESPORTS28 } from './situacoesEsports28';

export type Trajetoria = 'futebol' | 'basquete' | 'tenis' | 'atleta' | 'esports' | 'tecnico' | 'medicina' | 'academia' | 'cena' | 'negocio' | 'autonomo' | 'emprego' | 'militar' | 'politica' | 'rural' | 'universidade';
export type Desfecho = RegistroDeSituacao['desfecho'];
type Dados = Record<string, string | number>;
export interface Fator { id: string; valor: number }

/** O que um desfecho muda no estado (primitivas comuns, aplicadas pela trajetória). */
export interface Efeitos {
  /** O nome dentro da área: reputação no mercado (futebol), desempenho (emprego, medicina, academia), freguesia/público (cena, autônomo), reputação (negócio). */
  nome?: number;
  /** O clima com a chefia / o treinador / a direção. */
  clima?: number;
  estresse?: number;
  humor?: number;
  /** A notoriedade pública (pequena, e só para quem já tem nome). */
  noto?: number;
  /** A imagem pública (`imagemPublica`): o que se disse e fez ficou bem ou pegou mal. */
  imagem?: 'boa' | 'polemica';
  /** Futebol: a confiança do treinador (pesa em quem começa jogando) e o que entra na estatística da temporada. */
  confianca?: number;
  gols?: number;
  assistencias?: number;
  defesa?: number;
  /** Dinheiro: no caixa do negócio, ou na conta. */
  dinheiro?: number;
  /** Política: a base de apoio e o desgaste (no mandato, o `nome` é a aprovação; fora dele, o nome político). */
  apoio?: number;
  desgaste?: number;
  /** Um feito no emprego (o caso, o projeto): pesa no desempenho dos anos seguintes — e na promoção (`trabalho`). */
  feito?: number;
  /** Futebol: o treinador tirou do time (a vaga só volta pela técnica, na temporada seguinte). */
  banco?: boolean;
  /** Técnico: a pressão da diretoria, o vestiário e o ajuste de força para a próxima temporada (reforços, preparação). */
  pressao?: number;
  vestiario?: number;
  ajuste?: number;
  /** Algo próprio do momento (a posição nova, a braçadeira, o orientando). */
  extra?: (v: Vida, d: Dados) => void;
}

export interface DesfechoModelo { texto: string | ((v: Vida, d: Dados) => string); efeitos?: Efeitos; memoria?: string | ((v: Vida, d: Dados) => string) }
export interface Intencao {
  id: string;
  texto: string | ((v: Vida, d: Dados) => string);
  /** O que a escolha arrisca — dito antes, em palavras (nunca números). */
  dica?: string;
  /** Quanto espalha os desfechos para os extremos (0 = conservador, 1 = tudo ou nada). */
  risco: number;
  fatores: (v: Vida, d: Dados) => Fator[];
  desfechos: Record<Desfecho, DesfechoModelo>;
}
export interface ModeloSituacao {
  id: string;
  trajetoria: Trajetoria;
  /** O estado permite (a posição, a idade, a fase, a última temporada). */
  cabe: (v: Vida) => boolean;
  peso?: (v: Vida) => number;
  /** O contexto sorteado (fica guardado). */
  contexto?: (v: Vida, r: Rng) => Dados;
  titulo: string | ((v: Vida, d: Dados) => string);
  texto: (v: Vida, d: Dados) => string;
  intencoes: Intencao[] | ((v: Vida, d: Dados) => Intencao[]);
  /** O tema (modelos irmãos — o lance do meia e o do atacante — não se repetem perto um do outro). */
  tema?: string;
  /** Anos até o MESMO modelo poder voltar (padrão 5): nada reaparece mecanicamente logo depois. */
  recarga?: number;
  /** Quando o tema volta anos depois: a cena lembra do que aconteceu da outra vez. */
  retorno?: (v: Vida, d: Dados, antes: RegistroDeSituacao) => string;
  /**
   * REWORK 11 · CAR-11.9: a cena que só existe por causa do que a carreira já viveu (o ex-clube, o título, o atrito que
   * volta — `situacoesMemoria`). A tela separa estas ("consequências") dos momentos de decisão comuns e dos marcos.
   */
  natureza?: 'consequencia';
}

/* ------------------------------------------------------------ O motor */

const logistica = (x: number) => 1 / (1 + Math.exp(-x * 2.5));
const txt = (x: string | ((v: Vida, d: Dados) => string), v: Vida, d: Dados) => (typeof x === 'string' ? x : x(v, d));

/** A distribuição dos desfechos de uma intenção, para esta vida, agora (a mesma conta que o sorteio usa). */
export function distribuicao(v: Vida, it: Intencao, d: Dados): Record<Desfecho, number> & { fatores: Fator[]; sucesso: number } {
  const fatores = it.fatores(v, d);
  // A memória pesa: quem já passou por isso e saiu bem chega mais preparado; quem saiu mal chega marcado.
  const antes = d._antes !== undefined ? String(d._antesDesfecho) : undefined;
  if (antes) fatores.push(F('da outra vez', antes === 'otimo' || antes === 'bom' ? 0.12 : antes === 'pessimo' ? -0.1 : 0.04));
  const s = logistica(fatores.reduce((a, f) => a + f.valor, 0));
  const k = clamp(it.risco, 0, 1);
  return { otimo: s * k, bom: s * (1 - k), ruim: (1 - s) * (1 - k), pessimo: (1 - s) * k, fatores, sucesso: s };
}

export function sortearDesfecho(v: Vida, r: Rng, it: Intencao, d: Dados): Desfecho {
  const p = distribuicao(v, it, d);
  let x = r.next();
  for (const k of ['otimo', 'bom', 'ruim', 'pessimo'] as Desfecho[]) { x -= p[k]; if (x <= 0) return k; }
  return 'pessimo';
}

export const intencoesDe = (m: ModeloSituacao, v: Vida, d: Dados) => (typeof m.intencoes === 'function' ? m.intencoes(v, d) : m.intencoes);
export const modeloDaSituacao = (id: string) => MODELOS.find(m => m.id === id);

/**
 * VIDA 25 · o clube de agora da trajetória da cena (o do atleta; o do banco, para o técnico). A cena guarda, ao nascer, o
 * clube em que acontece (`dados.clube`): depois de uma transferência, de um empréstimo ou da volta dele, ela é do clube
 * ANTERIOR — e não pode mais ser apresentada como se fosse da carreira de agora.
 */
function clubeDaCena(v: Vida, tr: Trajetoria): string | undefined {
  if (tr === 'tecnico') return passagemAtual(v)?.clube;
  if (tr === 'futebol' || tr === 'basquete' || tr === 'tenis' || tr === 'atleta') return v.caminhos.esporte?.clube;
  return undefined;
}
/** A cena é de um clube que já não é o seu? (a que não guarda clube nunca é). */
export const cenaDeOutroClube = (v: Vida, m: ModeloSituacao, d: Dados): boolean => d.clube !== undefined && String(d.clube) !== clubeDaCena(v, m.trajetoria);

/** A situação aberta deste ano (se ainda cabe). */
export function situacaoAberta(v: Vida): { m: ModeloSituacao; d: Dados } | undefined {
  const s = v.caminhos.situacao;
  // REWORK 11 · CAR-11.9: a cena sorteada num ano já ocupado (a renovação, a proposta) espera o ano seguinte.
  if (!s || s.t !== v.t || s.dados._ocupado !== undefined) return undefined;
  const m = modeloDaSituacao(s.id);
  // VIDA 25 · BUG-02: a cena do clube anterior (a transferência veio depois que ela nasceu) não abre.
  return m && m.cabe(v) && !cenaDeOutroClube(v, m, s.dados) ? { m, d: s.dados } : undefined;
}

/** O texto da cena — e, quando o tema volta anos depois, a lembrança do que aconteceu da outra vez. */
export function textoDaSituacao(v: Vida, m: ModeloSituacao, d: Dados): string {
  const corpo = m.texto(v, d);
  if (d._antes === undefined) return corpo;
  const antes = [...(v.caminhos.situacoes ?? [])].reverse().find(x => x.id === m.id);
  // REWORK 10.5 · EVT-07: a cena que volta diz que volta (antes, só as que tinham um texto de retorno próprio).
  if (!m.retorno) return antes ? `De novo, como em ${d._antes} (da outra vez: ${minuscula71(v, antes.texto).replace(/\.$/, '')}). ${corpo}` : corpo;
  return antes ? `${m.retorno(v, d, antes)} ${corpo}` : corpo;
}

/** A trajetória que produz situações agora (a principal; a especial primeiro). */
export function trajetoriaDeSituacao(v: Vida): Trajetoria | undefined {
  const e = v.trabalho.atual;
  const es = v.caminhos.esporte;
  // Toda carreira esportiva produz momentos — cada modalidade os seus (o futebol não é exceção de arquitetura).
  if (es?.fase === 'profissional' && e && OCUPACOES_DE_ATLETA.includes(e.ocupacaoId)) return es.modalidade === 'futebol' ? 'futebol' : es.modalidade === 'basquete' ? 'basquete' : es.modalidade === 'tenis' ? 'tenis' : 'atleta';
  // VIDA 28: o e-sports tem os momentos de quem compete (a final, o companheiro, a transmissão) — com equipe, ou
  // competindo sem outro trabalho principal. Nunca as cenas do trabalho por conta.
  const x25 = v.esports25;
  if (x25 && x25.fase !== 'encerrada' && (e?.ocupacaoId === 'jogador_esports' || (!!x25.equipe && (!e || v.trabalho.paralela?.ocupacaoId === 'jogador_esports')))) return 'esports';
  // O banco tem a sua gramática (Carreira de técnico 2.0): não é o "emprego" com outro nome.
  if (e?.ocupacaoId === OCUPACAO_TECNICO && passagemAtual(v)) return 'tecnico';
  // A universidade como experiência: quem estuda (e, no máximo, estagia) vive situações do curso.
  const mat = v.educacao.matricula;
  if (mat && !mat.trancado && ['superior', 'tecnico'].includes(cursoOuNulo(mat.cursoId)?.nivel ?? '') && idade(v) <= 32 && (!e || e.contrato === 'estagio' || e.carga === 'parcial') && !negocioAtivo(v)) return 'universidade';
  if (e?.contrato === 'eletivo' && v.caminhos.politica?.mandato) return 'politica';
  if (!e) return negocioAtivo(v) ? 'negocio' : politicaAtiva(v) ? 'politica' : undefined;
  if (e.contrato === 'militar' && v.caminhos.militar && !e.formacaoAte) return 'militar';
  if (e.ocupacaoId === 'produtor_rural' && v.caminhos.rural) return 'rural';
  const oc = ocupacaoOuNula(e.ocupacaoId);
  if (!oc) return undefined;
  if (oc.trilha === 'medicina') return 'medicina';
  if (empregoAcademico(v) === e) return 'academia';
  const m = mercadoDoTrabalho(v, e);
  if (m === 'arte') return 'cena';
  if (m === 'negocio') return 'negocio';
  // A vida política antes (ou entre) os mandatos é a trajetória especial de quem tem um emprego comum ao lado:
  // a reunião do bairro, a disputa no partido — não só o expediente.
  if (politicaAtiva(v)) return 'politica';
  if (m === 'autonomo') return 'autonomo';
  if (m === 'emprego' || m === 'servico_publico') return 'emprego';
  // VIDA 71: a PM e os bombeiros tinham cenas escritas (a ocorrência, a corregedoria) que nunca chegavam: o contrato militar deles não é o do Exército.
  if (['pm', 'pm_oficial', 'bombeiro'].includes(oc.trilha) && !e.formacaoAte) return 'emprego';
  return undefined;
}

/**
 * REWORK 10.5 · CAR-13: as cenas de set, teste de elenco e campanha são de quem ATUA. O mercado 'arte' inteiro (músico,
 * bailarina, escritor) caía na trajetória 'cena' e recebia "Conflito no set" e "a décima tomada".
 */
export const atua = (v: Vida) => { const e = v.trabalho.atual; return !!e && (ocupacaoOuNula(e.ocupacaoId)?.trilha === 'cena'); };

/** A vida política ativa fora do mandato: filiado, com base, candidato, ou entre um mandato e outro. */
const politicaAtiva = (v: Vida) => { const p = v.caminhos.politica; return !!p && p.fase !== 'encerrada' && !p.mandato && (!!p.partido || p.apoio >= 25 || p.historico.length > 0); };

/* ------------------------------------------------------------ Moments 2.0: quando um momento acontece */

/*
 * O ritmo NÃO é um relógio (nada de "a cada dois anos"). Cada ano, a chance
 * de um momento da trajetória especial depende de:
 *
 *   - a base da trajetória (`RITMO`): o futebol e o mandato produzem mais
 *     cenas que o expediente;
 *   - o SILÊNCIO: quanto tempo desde o último momento vivido nesta trajetória
 *     (ou desde que ela começou). Logo depois de um momento, quase nunca; dois
 *     anos depois, a chance cheia; quatro anos de silêncio pesam muito. É a
 *     memória que impede tanto o popup anual quanto a carreira muda;
 *   - a INTENSIDADE do ano: a temporada que brigou pelo título ou contra a
 *     queda, o técnico pressionado, a final pendente, o último ano do
 *     mandato, o clube novo — o contexto puxa a cena;
 *   - quem já tem outra decisão de peso no ano (a crise do mandato, a
 *     proposta de clube) não recebe um momento a mais: aquela É a cena do ano.
 *
 * Um momento sorteado que não chegou a ser mostrado (outra decisão ocupou o
 * ano) não se perde: volta no ano seguinte, uma vez, se ainda couber. E o
 * silêncio não zera, porque só o momento VIVIDO conta.
 *
 * Escolher QUAL momento: cada modelo tem recarga (não volta antes de N anos),
 * o tema não se repete perto (o lance do meia e o do atacante são o mesmo
 * tema), o nunca vivido pesa mais, e o que volta anos depois lembra do que
 * aconteceu (a cena e um fator da distribuição).
 */

/** As trajetórias comuns (não especiais): cadência mansa, sem a cena adiada voltando no ano seguinte. */
const COMUNS = new Set<Trajetoria>(['emprego', 'autonomo', 'universidade']);

/** A chance-base de um ano com a carreira em velocidade de cruzeiro (o silêncio e o contexto multiplicam). */
export const RITMO: Record<Trajetoria, number> = { futebol: 0.62, basquete: 0.55, tenis: 0.55, atleta: 0.5, esports: 0.5, tecnico: 0.55, medicina: 0.42, academia: 0.4, cena: 0.42, negocio: 0.4, autonomo: 0.22, emprego: 0.22, militar: 0.4, politica: 0.6, rural: 0.38, universidade: 0.22 };

/** Desde quando esta trajetória corre (o silêncio de quem acabou de chegar conta a partir daqui). */
function inicioDaTrajetoria(v: Vida, tr: Trajetoria): number {
  const e = v.trabalho.atual;
  if (tr === 'futebol' || tr === 'basquete' || tr === 'tenis' || tr === 'atleta') return v.caminhos.esporte?.tFase ?? v.t;
  if (tr === 'tecnico') return v.caminhos.tecnico?.tInicio ?? v.t;
  if (tr === 'esports') return v.esports25?.equipe?.desde ?? v.esports25?.inicio ?? v.t;
  if (tr === 'politica') return v.caminhos.politica?.tInicio ?? v.t;
  if (tr === 'negocio') return negocioAtivo(v)?.tInicio ?? v.t;
  if (tr === 'universidade') return v.educacao.matricula?.tInicio ?? v.t;
  return e?.tInicio ?? v.t;
}

/**
 * REWORK 11 · CAR-11.9: as decisões de contrato (renovar, aceitar a proposta, o doping, a proposta ao técnico) são
 * acontecimentos da carreira e entram na lista de momentos dela — mas não são "cenas": não contam no silêncio nem na
 * recarga dos modelos (o ano da renovação continua sem tirar a vez do momento seguinte).
 */
export const DECISOES_DE_CONTRATO = new Set(['esp_renovacao', 'esp_proposta', 'esp_doping', 'esp_mercado', 'tec_proposta']);
const ehCena = (x: RegistroDeSituacao) => !DECISOES_DE_CONTRATO.has(x.id);

/** Guarda a decisão de contrato como momento da carreira (chamado por `conteudo/motor` ao resolver a decisão). */
export function registrarDecisaoDeCarreira(v: Vida, tr: Trajetoria | undefined, id: string, intencao: string, texto: string, tom?: 'bom' | 'ruim' | 'neutro'): void {
  if (!tr || !DECISOES_DE_CONTRATO.has(id) || !texto) return;
  registrarMomento(v, { id, t: v.t, trajetoria: tr, intencao, desfecho: tom === 'ruim' ? 'ruim' : 'bom', texto });
}

/** Anos desde o último momento VIVIDO nesta trajetória (ou desde que ela começou). */
export function silencioDe(v: Vida, tr: Trajetoria): number {
  const ultimo = [...(v.caminhos.situacoes ?? [])].reverse().find(x => x.trajetoria === tr && ehCena(x));
  const desde = Math.max(ultimo?.t ?? -Infinity, inicioDaTrajetoria(v, tr));
  return Math.max(0, (v.t - desde) / 12);
}

/** O quanto o ano puxa uma cena (a temporada decisiva, o cargo por um fio, o último ano do mandato). */
function intensidade(v: Vida, tr: Trajetoria): number {
  const es = v.caminhos.esporte;
  const t = es?.temporadas?.slice(-1)[0];
  if (tr === 'futebol' || tr === 'basquete' || tr === 'atleta') return t && (t.colocacao <= 2 || t.colocacao >= 16) ? 1.3 : 1;
  if (tr === 'tecnico') { const p = passagemAtual(v); return p?.decisao ? 1.6 : p && (p.pressao >= 60 || p.vestiario <= 40) ? 1.35 : 1; }
  if (tr === 'politica') { const m = v.caminhos.politica?.mandato; return m && m.tFim - v.t <= 12 ? 1.25 : 1; }
  // VIDA 12.6: o tênis (pendência da 12.5): o jovem profissional, na estrada dos torneios pequenos, vive mais coisa.
  if (tr === 'tenis') return es?.fase === 'profissional' && (es.nivel ?? 1) <= 2 ? 1.3 : 1.1;
  return 1;
}

/** A chance de um momento NESTE ano (a mesma conta que o sorteio usa — e que o teste lê). */
export function chanceDeMomento(v: Vida, tr: Trajetoria): number {
  const s = silencioDe(v, tr);
  // Quem ainda não viveu nenhum momento nesta trajetória não está "logo depois de um": a carreira nova
  // já pode produzir a sua primeira cena (a política demorava anos para ter uma situação jogável).
  const nunca = !(v.caminhos.situacoes ?? []).some(x => x.trajetoria === tr && ehCena(x));
  // O expediente comum tem cadência mansa (a vida em volta — a família, a casa — também pede o ano): o silêncio pesa pouco.
  // REWORK 5: quem tem um ofício com cenas próprias (a advogada, o professor, a enfermeira) vive o expediente um pouco mais.
  const oficio = (tr === 'emprego' || tr === 'autonomo') && TRILHAS_COM_OFICIO.has(trilhaAtual(v) ?? '') ? 1.45 : 1;
  // VIDA 12.5 · CAR-11.9 (C11): o ofício de dez anos de casa não fica metade dos anos em silêncio (antes, 50–60% dos anos
  // do policial, do analista e do eletricista veteranos passavam sem nenhuma cena): o silêncio longo pesa mais.
  const veterano = oficio > 1 && !!v.trabalho.atual && v.t - v.trabalho.atual.tInicio >= 120;
  if (COMUNS.has(tr)) return clamp(RITMO[tr] * oficio * (s < 1.5 && !nunca ? 0.6 : s < 3.5 ? (veterano ? 1.25 : 1) : veterano ? 1.9 : 1.4), 0, 0.95);
  // REWORK 11 · CAR-11.9: a carreira de atleta é feita de temporadas cheias de jogo — o ano seguinte a um momento não é
  // quase mudo (0,35 → 0,6; ainda menos da metade do ano cheio). Com os anos de renovação e proposta (que agora adiam a
  // cena em vez de apagá-la), a temporada passa a ter um acontecimento profissional quase todo ano, entre a decisão
  // vivida e o marco automático, sem virar o popup anual.
  const logoDepois = tr === 'futebol' || tr === 'basquete' || tr === 'tenis' || tr === 'atleta' ? 0.6 : 0.35;
  const curva = nunca ? (s < 1 ? 0.7 : s < 2 ? 1.2 : 2) : s < 1.5 ? logoDepois : s < 2.5 ? 1 : s < 3.5 ? 1.6 : 2.4;
  return clamp(RITMO[tr] * curva * intensidade(v, tr), 0, 0.95);
}

/** Outra decisão de peso já é a cena do ano (a crise do mandato, a proposta de clube). */
function anoJaTemCena(v: Vida, tr: Trajetoria): boolean {
  if (tr === 'politica') return v.caminhos.politica?.mandato?.crise?.t === v.t || v.fatos['pol_eleicao'] === v.t;
  // REWORK 11.5 · EVT-05: a renovação e a proposta (do atleta e do técnico) já não ocupam o ano — a fila do ano
  // (`conteudo/motor.montarFila`) mostra as duas, uma depois da outra, e a cena é conferida de novo antes de abrir.
  // Só a crise e a eleição do mandato continuam sendo "a cena do ano".
  return false;
}

/** Os modelos que cabem agora, com o peso de cada um (recarga, tema, novidade). */
export function candidatosDoAno(v: Vida, tr: Trajetoria): { m: ModeloSituacao; peso: number }[] {
  const vividos = v.caminhos.situacoes ?? [];
  const ultima = (f: (x: RegistroDeSituacao) => boolean) => { for (let k = vividos.length - 1; k >= 0; k--) if (f(vividos[k])) return vividos[k]; return undefined; };
  const temaDe = (id: string) => modeloDaSituacao(id)?.tema ?? id;
  const out: { m: ModeloSituacao; peso: number }[] = [];
  for (const m of MODELOS) {
    if (m.trajetoria !== tr || !m.cabe(v)) continue;
    const mesmo = ultima(x => x.id === m.id);
    if (mesmo && v.t - mesmo.t < (m.recarga ?? 5) * 12) continue;
    const tema = m.tema ?? m.id;
    const irmao = ultima(x => x.id !== m.id && temaDe(x.id) === tema);
    if (irmao && v.t - irmao.t < 24) continue;
    // O nunca vivido pesa mais; o que voltou há muito tempo, quase como novo.
    // REWORK 10.5 · EVT-05: na mesma vida, a cena que já aconteceu quase não volta enquanto houver outra possível (a que
    // tem contexto próprio — o lance, o caso — volta mais, porque cada vez é outra; a cena fixa, quase nunca). E a que
    // apareceu nas duas vidas anteriores pesa menos (`memoriaDeVidas`).
    const novidade = mesmo ? (m.contexto && tr !== 'cena' ? 0.5 : 0.12) * (1 + Math.min(1, (v.t - mesmo.t) / 120) * 0.4) : 1.5;
    const deOutraVida = v.memoriaDeVidas?.includes(m.id) ? 0.45 : 1;
    out.push({ m, peso: (m.peso?.(v) ?? 1) * novidade * deOutraVida });
  }
  return out;
}

/** O ano: às vezes, uma situação. Fica aberta para a decisão `car_situacao`. */
export function processarSituacoes(v: Vida, r: Rng): void {
  const anterior = v.caminhos.situacao;
  // `delete`, não `= undefined`: a chave some como some no save (a vida recarregada anda igual, até na ordem do JSON).
  delete v.caminhos.situacao;
  const tr = trajetoriaDeSituacao(v);
  if (!tr || idade(v) < 17 || v.justica?.prisao) return;
  // REWORK 11 · CAR-11.9: o ano em que outra decisão de peso já é a cena (a renovação, a proposta de clube, a crise do
  // mandato) não perde o momento — ele é sorteado (com um sorteio derivado: a sequência do ano não muda) e ESPERA o ano
  // seguinte, como a cena adiada. Antes, esses anos (61% das temporadas de futebol) simplesmente não tinham momento.
  const ocupado = !COMUNS.has(tr) && anoJaTemCena(v, tr);
  // A cena do ano passado que outra decisão tirou da frente volta, uma vez — se ainda couber. A que esperou um ano
  // ocupado pode esperar mais um, se este também estiver (no máximo dois).
  const pm = anterior && anterior.t === v.t - 12 && anterior.dados._adiada === undefined ? modeloDaSituacao(anterior.id) : undefined;
  // VIDA 25 · BUG-02: a cena adiada de um clube que você deixou (a proposta aceita era justamente a decisão que a
  // empurrou) não volta no clube novo: o minuto, o placar e a torcida eram de lá. Fica no passado, sem decisão.
  if (anterior && pm && pm.trajetoria === tr && !COMUNS.has(tr) && pm.cabe(v) && !cenaDeOutroClube(v, pm, anterior.dados)) {
    const { _ocupado, ...dados } = anterior.dados;
    if (!ocupado) { v.caminhos.situacao = { id: anterior.id, t: v.t, dados: { ...dados, _adiada: 1 } }; return; }
    if (Number(_ocupado ?? 0) < 2) { v.caminhos.situacao = { id: anterior.id, t: v.t, dados: { ...dados, _ocupado: Number(_ocupado ?? 0) + 1 } }; return; }
  }
  if (ocupado && tr !== 'futebol' && tr !== 'basquete' && tr !== 'tenis' && tr !== 'atleta' && tr !== 'tecnico') return;
  const rr = ocupado ? rngDe(v.id, 'situacao_ocupada', v.t) : r;
  if (!rr.chance(chanceDeMomento(v, tr))) return;
  const x = rr.weighted(candidatosDoAno(v, tr), c => c.peso);
  if (!x) return;
  const m = x.m;
  const dados: Dados = m.contexto?.(v, rr) ?? {};
  if (ocupado) dados._ocupado = 1;
  // Quando o tema volta: o que aconteceu da outra vez vai junto (a cena e a distribuição o leem).
  const antes = [...(v.caminhos.situacoes ?? [])].reverse().find(y => y.id === m.id);
  if (antes) { dados._antes = anoDe(antes.t); dados._antesDesfecho = antes.desfecho; }
  v.caminhos.situacao = { id: m.id, t: v.t, dados };
}

/** Registra um momento vivido (também os que nascem fora deste motor: a crise do mandato) — a memória da carreira. */
export function registrarMomento(v: Vida, x: RegistroDeSituacao): void {
  const lista = (v.caminhos.situacoes ??= []);
  lista.push(x);
  // REWORK 11 · CAR-11.9: o teto é POR CARREIRA (40 de cada; 160 no todo). Antes, 60 no todo: numa vida com várias
  // trajetórias, a carreira mais antiga (o futebol de um ex-jogador técnico) era a que sumia.
  const daqui = lista.filter(y => y.trajetoria === x.trajetoria);
  if (daqui.length > 40) lista.splice(lista.indexOf(daqui[0]), 1);
  if (lista.length > 160) lista.splice(0, lista.length - 160);
}

/** Resolve a intenção escolhida: sorteia o desfecho pela distribuição, aplica, guarda. */
export function resolverSituacao(v: Vida, r: Rng, intencaoId: string): { texto: string; desfecho: Desfecho; memoria?: string } | undefined {
  const a = situacaoAberta(v);
  if (!a) return undefined;
  const it = intencoesDe(a.m, v, a.d).find(x => x.id === intencaoId);
  if (!it) return undefined;
  const desfecho = sortearDesfecho(v, r, it, a.d);
  const dm = it.desfechos[desfecho];
  aplicar(v, a.m.trajetoria, dm.efeitos ?? {}, a.d, desfecho, r);
  // VIDA 12.9: a fase que a cena de tênis jogou entra no ano do tenista (vencer leva à seguinte; não jogar, não).
  if (a.d.faseTenis !== undefined) registrarFaseTenis(v, String(a.d.faseTenis), it.id !== a.d.semJogo && String(a.d.vence ?? '').split(',').includes(desfecho));
  const texto = txt(dm.texto, v, a.d);
  const memoria = dm.memoria ? txt(dm.memoria, v, a.d) : undefined;
  registrarMomento(v, { id: a.m.id, t: v.t, trajetoria: a.m.trajetoria, intencao: typeof it.texto === 'string' ? it.texto : it.texto(v, a.d), desfecho, texto: memoria ?? texto });
  delete v.caminhos.situacao;
  return { texto, desfecho, memoria };
}

function aplicar(v: Vida, tr: Trajetoria, ef: Efeitos, d: Dados, desfecho: Desfecho, r: Rng): void {
  const e = v.trabalho.atual;
  if (ef.nome) {
    if (tr === 'futebol' || tr === 'basquete' || tr === 'tenis' || tr === 'atleta') { const es = v.caminhos.esporte; if (es) es.reputacao = clamp((es.reputacao ?? 30) + ef.nome); }
    else if (tr === 'tecnico') { const c = v.caminhos.tecnico; if (c) c.reputacao = clamp(c.reputacao + ef.nome); }
    else if (tr === 'esports') { const x = v.esports25; if (x) x.reputacao = clamp(x.reputacao + ef.nome); }
    else if (tr === 'politica') { const p = v.caminhos.politica; const m = p?.mandato; if (m) m.aprovacao = clamp(m.aprovacao + ef.nome * 1.5); else if (p) p.reputacao = clamp(p.reputacao + ef.nome); }
    else if (tr === 'universidade') { const m = v.educacao.matricula; if (m) m.desempenho = clamp(m.desempenho + ef.nome * 2); }
    else if (tr === 'rural' && e?.clientela !== undefined) e.clientela = clamp(e.clientela + ef.nome * 1.5);
    else if (tr === 'negocio') { const n = negocioAtivo(v); if (n) n.reputacao = clamp((n.reputacao ?? 30) + ef.nome * 1.5); }
    else if ((tr === 'cena' || tr === 'autonomo') && e?.clientela !== undefined) e.clientela = clamp(e.clientela + ef.nome * 1.5);
    else if (tr === 'cena' && v.caminhos.arte?.ativo) v.caminhos.arte.publico = clamp(v.caminhos.arte.publico + ef.nome);
    else if (e) e.desempenho = clamp(e.desempenho + ef.nome * 2);
  }
  if (ef.clima) mexerNoClima(v, ef.clima);
  if (ef.estresse) v.mente.estresse = clamp(v.mente.estresse + ef.estresse);
  if (ef.humor) v.mente.felicidade = clamp(v.mente.felicidade + ef.humor);
  if (ef.noto && v.notoriedade && v.notoriedade.valor >= 10) { v.notoriedade.valor = clamp(v.notoriedade.valor + ef.noto); v.notoriedade.pico = Math.max(v.notoriedade.pico, v.notoriedade.valor); }
  if (ef.imagem) v.fatos[ef.imagem === 'boa' ? 'vis_boa' : 'vis_polemica'] = v.t;
  if (ef.confianca) v.fatos['esp_treinador_ok'] = ef.confianca > 0 ? v.t : v.t - 24;
  const t = v.caminhos.esporte?.temporadas?.slice(-1)[0];
  if (ef.apoio && v.caminhos.politica) v.caminhos.politica.apoio = clamp(v.caminhos.politica.apoio + ef.apoio);
  if (ef.desgaste && v.caminhos.politica) desgastar(v.caminhos.politica, ef.desgaste, v.caminhos.politica.mandato ? 'mandato' : 'exposicao');
  // REWORK 11 · ESP-11.6: o lance do momento (o gol, a assistência, o jogo sem sofrer gol) é da temporada EM CURSO — entra
  // nela quando fecha, antes do palmarés, dos prêmios e dos totais (antes, mudava a temporada já fechada e premiada).
  const es0 = v.caminhos.esporte;
  if (es0?.fase === 'profissional' && tr === 'futebol' && (ef.gols || ef.assistencias || ef.defesa)) {
    const l = (es0.lances ??= {});
    if (ef.gols) l.gols = (l.gols ?? 0) + ef.gols;
    if (ef.assistencias) l.assistencias = (l.assistencias ?? 0) + ef.assistencias;
    if (ef.defesa && es0.posicao === 'goleiro') l.semSofrerGol = (l.semSofrerGol ?? 0) + ef.defesa;
  }
  void t;
  // REWORK 10.6 · P8: os valores das situações estão no custo de vida de referência; aqui viram o custo de onde se vive
  // (antes, entravam crus: a mesma oficina custava o mesmo em São Paulo, no sertão e em Lisboa).
  if (ef.dinheiro) { const x = noCustoDaqui(v, ef.dinheiro); const n = tr === 'negocio' ? negocioAtivo(v) : undefined; if (n) n.caixa = (n.caixa ?? 0) + x; else v.financas.conta += x; }
  // O feito no emprego (o caso que virou aula, o projeto que virou referência) entra no desempenho dos próximos anos.
  if (ef.feito && e) e.feitos = Math.max(0, (e.feitos ?? 0) + ef.feito);
  // "Então fica no banco": a vaga só volta pela técnica, quando a temporada recalcular o espaço.
  if (ef.banco && v.caminhos.esporte?.fase === 'profissional') v.caminhos.esporte.espaco = 'reserva';
  const pt = tr === 'tecnico' ? passagemAtual(v) : undefined;
  if (pt) {
    if (ef.pressao) pt.pressao = clamp(pt.pressao + ef.pressao);
    if (ef.vestiario) pt.vestiario = clamp(pt.vestiario + ef.vestiario);
    if (ef.ajuste) pt.ajuste = clamp((pt.ajuste ?? 0) + ef.ajuste, -4, 4);
    // REWORK 11 · ESP-11.8: a final jogada devolve o placar — e o texto do desfecho é montado com ele.
    if (pt.decisao && d.final !== undefined) { const f = decidirFinal(v, r, desfecho); if (f) d._placar = f.placar; }
  }
  ef.extra?.(v, d);
}

/* ------------------------------------------------------------ Fatores */

const F = (id: string, valor: number): Fator => ({ id, valor: Math.round(valor * 100) / 100 });
const tecnicaFut = (v: Vida) => { const es = v.caminhos.esporte!; return F('técnica', (habilidade(v, 'futebol') - barraDaDivisao('futebol', es.nivel)) / 12); };
const leitura = (v: Vida) => F('leitura', (v.mente.cognicao - 50) / 90);
const folego = (v: Vida, d: Dados) => F('fôlego', (v.corpo.forma - 70) / 60 - (Number(d.minuto ?? 0) >= 80 ? 0.08 : 0));
const cabeca = (v: Vida, d: Dados = {}) => F('cabeça', -(v.mente.estresse - 45) / 110 - (d.jogo === 'decisão' ? 0.1 : 0));
const coragem = (v: Vida) => F('coragem', v.personalidade.tracos.coragem / 300);
const social = (v: Vida) => F('jeito com gente', v.personalidade.tracos.sociabilidade / 250);
const disciplina = (v: Vida) => F('disciplina', v.personalidade.tracos.disciplina / 300);
const lideranca = (v: Vida) => F('liderança', (habilidade(v, 'lideranca') - 30) / 120);
const competencia = (v: Vida) => { const e = v.trabalho.atual; const anos = e ? Math.min(20, (v.t - e.tInicio) / 12) : 0; return F('competência', ((e?.desempenho ?? 50) - 55) / 90 + anos / 60); };
const clima = (v: Vida) => { const e = v.trabalho.atual; return F('clima', e ? (climaDe(e) - 50) / 140 : 0); };
const nomeFut = (v: Vida) => F('nome no elenco', ((v.caminhos.esporte?.reputacao ?? 30) - 50) / 120);

/* ------------------------------------------------------------ Futebol */

const fut = (v: Vida) => trajetoriaDeSituacao(v) === 'futebol';
// REWORK 10.6 · FUT-05: a mesma posição que a temporada usa (antes, o padrão daqui era 'meia', e o da temporada, outro).
const posDe = (v: Vida): Posicao => (v.caminhos.esporte ? posicaoDe(v, v.caminhos.esporte) : 'meia');
const CONSTRUCAO: Posicao[] = ['volante', 'meia', 'lateral', 'zagueiro'];
const ATAQUE: Posicao[] = ['atacante', 'ponta'];
const contextoDeJogo = (v: Vida, r: Rng): Dados => {
  const es = v.caminhos.esporte!;
  const t = es.temporadas?.slice(-1)[0];
  const jogo = t && t.colocacao <= 2 ? 'decisão' : r.chance(0.35) ? 'clássico' : 'jogo de meio de tabela';
  return { minuto: r.int(72, 88), placar: r.pick(['perde por 1 a 0', 'perde por 1 a 0', 'está empatado', 'vence por 1 a 0']), jogo, clube: es.clube };
};
const abertura = (_v: Vida, d: Dados) => `${d.minuto} minutos de ${d.jogo === 'decisão' ? 'um jogo decisivo' : d.jogo === 'clássico' ? 'um clássico' : 'um jogo de meio de tabela'}. ${cap(oClube(String(d.clube)))} ${d.placar}.`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const memoravel = (d: Dados) => d.jogo === 'decisão' || d.jogo === 'clássico';
const placarDepois = (d: Dados, gol: boolean) => (!gol ? '' : d.placar === 'perde por 1 a 0' ? ' 1 a 1.' : d.placar === 'está empatado' ? ' A virada no placar.' : ' 2 a 0, jogo resolvido.');

const MODELOS_FUTEBOL: ModeloSituacao[] = [
  {
    id: 'fut_lance_construcao', trajetoria: 'futebol', tema: 'lance', recarga: 3, peso: () => 2,
    cabe: v => fut(v) && CONSTRUCAO.includes(posDe(v)),
    contexto: contextoDeJogo,
    titulo: 'Um lance',
    texto: (v, d) => `${abertura(v, d)} A bola chega no seu pé, de frente para o jogo. Lá na frente, um passe difícil — entre dois zagueiros — está aberto por um segundo.`,
    intencoes: [
      { id: 'arriscar', texto: 'Tentar o passe arriscado', dica: 'Pode decidir o jogo — ou virar contra-ataque.', risco: 0.6, fatores: (v, d) => [tecnicaFut(v), leitura(v), cabeca(v, d)],
        desfechos: {
          otimo: { texto: (_v, d) => `O passe atravessou a defesa e o atacante só empurrou.${placarDepois(d, true)}`, efeitos: { nome: 3, confianca: 1, assistencias: 1, noto: 1, humor: 4 }, memoria: (_v, d) => (memoravel(d) ? `Deu a assistência decisiva aos ${d.minuto} minutos de ${d.jogo === 'decisão' ? 'um jogo decisivo' : 'um clássico'}, ${peloClube(String(d.clube))}.` : `Deu uma assistência que mudou um jogo aos ${d.minuto} minutos.`) },
          bom: { texto: 'O passe chegou — e o atacante mandou por cima. Mas a jogada ficou: o treinador bateu palmas na beira do campo.', efeitos: { nome: 1, confianca: 1 } },
          ruim: { texto: 'A bola bateu no zagueiro. Ninguém aproveitou, mas a jogada morreu ali.', efeitos: { nome: -1 } },
          pessimo: { texto: (_v, d) => `Interceptado — e o contra-ataque terminou no gol deles${d.placar === 'vence por 1 a 0' ? ': empate' : ''}. Na saída, ninguém falou com você.`, efeitos: { nome: -2, confianca: -1, estresse: 5, humor: -3 } }
        } },
      { id: 'simples', texto: 'Jogar simples e manter a posse', dica: 'Quase nunca dá errado. Quase nunca decide.', risco: 0.12, fatores: (v, d) => [leitura(v), disciplina(v), cabeca(v, d)],
        desfechos: {
          otimo: { texto: 'Tocou de lado, o time girou a bola, e três passes depois saiu o gol. Ninguém lembrou do seu toque; o treinador lembrou.', efeitos: { nome: 1, confianca: 1 } },
          bom: { texto: 'Segurou a bola, o time respirou. O jogo seguiu como estava.', efeitos: {} },
          ruim: { texto: 'A posse se perdeu no meio-campo logo depois. A chance passou.', efeitos: { nome: -1 } },
          pessimo: { texto: 'O recuo saiu fraco e quase deu o gol deles. O goleiro salvou — e olhou para você.', efeitos: { nome: -1, estresse: 3 } }
        } },
      { id: 'carregar', texto: 'Carregar a bola até a área', dica: 'Pede perna e técnica — e o fim de jogo cobra o fôlego.', risco: 0.45, fatores: (v, d) => [tecnicaFut(v), folego(v, d), coragem(v)],
        desfechos: {
          otimo: { texto: (_v, d) => `Passou por um, por dois — e bateu cruzado.${placarDepois(d, true)} O estádio veio abaixo.`, efeitos: { nome: 3, confianca: 1, gols: 1, noto: 1, humor: 5 }, memoria: (_v, d) => `Fez um gol de arrancada aos ${d.minuto} minutos${memoravel(d) ? ` de ${d.jogo === 'decisão' ? 'um jogo decisivo' : 'um clássico'}` : ''}.` },
          bom: { texto: 'Arrancou e sofreu a falta na entrada da área. A cobrança passou perto.', efeitos: { nome: 1 } },
          ruim: { texto: 'As pernas não acompanharam: perdeu a bola na intermediária.', efeitos: { nome: -1, estresse: 2 } },
          pessimo: { texto: 'Perdeu a bola sozinho, o contra-ataque pegou o time aberto. Gol deles.', efeitos: { nome: -2, confianca: -1, estresse: 4 } }
        } },
      { id: 'procurar', texto: 'Procurar outro companheiro', dica: 'Depende de ler o jogo antes da bola chegar.', risco: 0.3, fatores: v => [leitura(v), tecnicaFut(v)],
        desfechos: {
          otimo: { texto: (_v, d) => `Viu o lateral livre do outro lado. O cruzamento veio na medida — gol.${placarDepois(d, true)}`, efeitos: { nome: 2, assistencias: 1, confianca: 1 } },
          bom: { texto: 'Abriu o jogo do outro lado; a jogada rendeu um escanteio.', efeitos: {} },
          ruim: { texto: 'Quando levantou a cabeça, a marcação já tinha fechado. Tocou para trás.', efeitos: {} },
          pessimo: { texto: 'O passe para o lado saiu nas costas do companheiro. Lateral para eles.', efeitos: { nome: -1 } }
        } }
    ]
  },
  {
    id: 'fut_lance_ataque', trajetoria: 'futebol', tema: 'lance', recarga: 3, peso: () => 2,
    cabe: v => fut(v) && ATAQUE.includes(posDe(v)),
    contexto: contextoDeJogo,
    titulo: 'Um lance',
    texto: (v, d) => `${abertura(v, d)} A bola sobra na entrada da área. Um zagueiro vem fechando; um companheiro entra livre pela esquerda.`,
    intencoes: [
      { id: 'chutar', texto: 'Chutar de primeira', dica: 'Se entrar, é gol de placa. Se não entrar, é bola perdida.', risco: 0.6, fatores: (v, d) => [tecnicaFut(v), cabeca(v, d), coragem(v)],
        desfechos: {
          otimo: { texto: (_v, d) => `Pegou de primeira, no ângulo.${placarDepois(d, true)}`, efeitos: { nome: 3, gols: 1, noto: 1, confianca: 1, humor: 5 }, memoria: (_v, d) => `Fez um gol de primeira, no ângulo, aos ${d.minuto} minutos${memoravel(d) ? ` de ${d.jogo === 'decisão' ? 'um jogo decisivo' : 'um clássico'}` : ''}.` },
          bom: { texto: 'Pegou bem. O goleiro buscou no canto — escanteio.', efeitos: { nome: 1 } },
          ruim: { texto: 'A bola subiu demais. Arquibancada.', efeitos: {} },
          pessimo: { texto: 'Furou. A bola sobrou para eles, e o contra-ataque quase custou caro. O apelido do dia não foi bom.', efeitos: { nome: -2, estresse: 4, imagem: 'polemica' } }
        } },
      { id: 'driblar', texto: 'Driblar o zagueiro', dica: 'Pede perna no fim do jogo.', risco: 0.45, fatores: (v, d) => [tecnicaFut(v), folego(v, d)],
        desfechos: {
          otimo: { texto: (_v, d) => `Cortou para dentro, deixou o zagueiro no chão e bateu na saída do goleiro.${placarDepois(d, true)}`, efeitos: { nome: 3, gols: 1, confianca: 1 } },
          bom: { texto: 'Passou do zagueiro e sofreu o pênalti. Outro bateu — e fez.', efeitos: { nome: 2, confianca: 1 } },
          ruim: { texto: 'O zagueiro chegou antes.', efeitos: {} },
          pessimo: { texto: 'Perdeu a bola tentando o drible a mais, e o treinador gesticulou para o banco.', efeitos: { nome: -2, confianca: -1 } }
        } },
      { id: 'tocar', texto: 'Tocar para o companheiro livre', dica: 'O gol pode ser dele — o jogo, do time.', risco: 0.25, fatores: v => [leitura(v), tecnicaFut(v)],
        desfechos: {
          otimo: { texto: (_v, d) => `Rolou na medida, e o companheiro só empurrou.${placarDepois(d, true)}`, efeitos: { nome: 2, assistencias: 1, confianca: 1 } },
          bom: { texto: 'O passe chegou; o goleiro defendeu o chute dele.', efeitos: { nome: 1 } },
          ruim: { texto: 'O passe saiu um pouco atrás. A chance esfriou.', efeitos: {} },
          pessimo: { texto: 'Interceptado. Da arquibancada, gritaram que era para chutar.', efeitos: { nome: -1, estresse: 2 } }
        } }
    ]
  },
  {
    id: 'fut_lance_goleiro', trajetoria: 'futebol', tema: 'lance', recarga: 3, peso: () => 2,
    cabe: v => fut(v) && posDe(v) === 'goleiro',
    contexto: contextoDeJogo,
    titulo: 'Um lance',
    texto: (v, d) => `${abertura(v, d)} Um cruzamento alto vem fechando na sua área; o centroavante deles sobe junto.`,
    intencoes: [
      { id: 'sair', texto: 'Sair do gol e socar a bola', dica: 'Se chegar antes, resolve. Se não chegar, o gol fica vazio.', risco: 0.55, fatores: (v, d) => [tecnicaFut(v), coragem(v), cabeca(v, d)],
        desfechos: {
          otimo: { texto: 'Chegou antes de todo mundo e mandou a bola para o meio-campo. O estádio aplaudiu.', efeitos: { nome: 2, confianca: 1, defesa: 0 } },
          bom: { texto: 'Socou para a lateral. Respiro.', efeitos: { nome: 1 } },
          ruim: { texto: 'Tocou de leve; a defesa afastou o rebote.', efeitos: {} },
          pessimo: { texto: 'Não alcançou. Gol de cabeça, gol vazio, e a imprensa repetiu o lance a semana inteira.', efeitos: { nome: -3, confianca: -1, estresse: 6, imagem: 'polemica' } }
        } },
      { id: 'linha', texto: 'Ficar na linha e esperar a cabeçada', dica: 'Mais seguro — depende do reflexo.', risco: 0.25, fatores: (v, d) => [tecnicaFut(v), cabeca(v, d)],
        desfechos: {
          otimo: { texto: 'Cabeçada no canto — e a sua mão estava lá. Defesa de jogo inteiro.', efeitos: { nome: 3, confianca: 1, noto: 1 }, memoria: 'Fez uma defesa que segurou um resultado no fim do jogo.' },
          bom: { texto: 'A cabeçada saiu fraca, encaixou fácil.', efeitos: {} },
          ruim: { texto: 'Espalmou para o lado; escanteio, sufoco.', efeitos: {} },
          pessimo: { texto: 'A bola passou entre as mãos. Gol.', efeitos: { nome: -2, estresse: 4 } }
        } }
    ]
  },
  {
    id: 'fut_posicao', trajetoria: 'futebol', peso: () => 0.6,
    cabe: v => fut(v) && ['meia', 'volante', 'lateral', 'ponta', 'atacante', 'zagueiro'].includes(posDe(v)) && idade(v) >= 21,
    contexto: (v, r) => { const p = posDe(v); const viz: Partial<Record<Posicao, Posicao[]>> = { meia: ['volante', 'ponta'], volante: ['zagueiro', 'meia'], lateral: ['ponta', 'zagueiro'], ponta: ['lateral', 'atacante'], atacante: ['ponta'], zagueiro: ['volante', 'lateral'] }; return { nova: r.pick(viz[p] ?? ['meia']) }; },
    titulo: 'Outra posição',
    texto: (v, d) => `O treinador chamou você no canto do treino: quer testar você como ${nomePosicao(v, d.nova as Posicao)}. "O time precisa disso."`,
    intencoes: [
      { id: 'aceitar', texto: _v => `Aceitar e se dedicar à posição nova`, dica: 'A posição muda: o que a temporada mede e o corpo pede também.', risco: 0.35, fatores: v => [leitura(v), tecnicaFut(v), disciplina(v)],
        desfechos: {
          otimo: { texto: (v, d) => `Em um mês, parecia que você sempre tinha jogado ali. ${cap(nomePosicao(v, d.nova as Posicao))}, agora.`, efeitos: { nome: 2, confianca: 1, extra: (v, d) => { v.caminhos.esporte!.posicao = d.nova as Posicao; } }, memoria: (v, d) => `Virou ${nomePosicao(v, d.nova as Posicao)} a pedido do treinador — e deu certo.` },
          bom: { texto: 'Levou um tempo, mas encaixou.', efeitos: { confianca: 1, extra: (v, d) => { v.caminhos.esporte!.posicao = d.nova as Posicao; } } },
          ruim: { texto: 'Não encaixou. Depois de umas semanas, voltou para a sua posição — sem ressentimento, mas sem ganhar nada.', efeitos: {} },
          pessimo: { texto: 'Foi mal na posição nova e perdeu a vaga para quem já jogava ali.', efeitos: { nome: -2, confianca: -1, estresse: 4, banco: true } }
        } },
      { id: 'recusar', texto: 'Dizer que rende mais onde está', dica: 'O treinador pode respeitar — ou não.', risco: 0.4, fatores: v => [nomeFut(v), social(v), tecnicaFut(v)],
        desfechos: {
          otimo: { texto: 'Ele ouviu, e no domingo você jogou onde queria — e jogou bem.', efeitos: { nome: 1, confianca: 1 } },
          bom: { texto: 'Ele aceitou. Pediu outro para testar.', efeitos: {} },
          ruim: { texto: 'Ele aceitou, mas a conversa esfriou.', efeitos: { confianca: -1 } },
          pessimo: { texto: '"Então fica no banco." E ficou.', efeitos: { confianca: -1, nome: -1, estresse: 4, banco: true } }
        } }
    ]
  },
  {
    id: 'fut_jornalista', trajetoria: 'futebol', peso: v => ((v.notoriedade?.valor ?? 0) >= 20 ? 1 : 0.4),
    cabe: v => fut(v) && (v.caminhos.esporte?.nivel ?? 1) >= 3,
    titulo: 'A pergunta difícil',
    texto: v => `Depois de uma derrota feia, na zona mista, um repórter pergunta se ${v.caminhos.esporte?.espaco === 'reserva' ? 'você acha justo ficar no banco' : 'o elenco ainda acredita no treinador'}. As câmeras estão ligadas.`,
    intencoes: [
      { id: 'franqueza', texto: 'Responder com franqueza', dica: 'Pode ganhar o público — e perder o vestiário.', risco: 0.55, fatores: v => [social(v), leitura(v), cabeca(v)],
        desfechos: {
          otimo: { texto: 'A resposta foi honesta e serena; o vídeo circulou como exemplo de maturidade.', efeitos: { imagem: 'boa', noto: 1, nome: 1 } },
          bom: { texto: 'Disse o que pensava, com cuidado. Passou.', efeitos: {} },
          ruim: { texto: 'A frase saiu mais dura do que você queria. O treinador não gostou.', efeitos: { confianca: -1 } },
          pessimo: { texto: 'A manchete do dia seguinte foi a sua frase. O clube mandou nota; o vestiário ficou estranho.', efeitos: { imagem: 'polemica', confianca: -1, estresse: 6, nome: -1 } }
        } },
      { id: 'diplomacia', texto: 'Responder com diplomacia', dica: 'Não rende manchete. Nem para o bem.', risco: 0.1, fatores: v => [social(v), leitura(v)],
        desfechos: {
          otimo: { texto: '"Vamos trabalhar." Ninguém lembrou, que era a ideia.', efeitos: {} },
          bom: { texto: 'Resposta pronta, sem notícia.', efeitos: {} },
          ruim: { texto: 'Chamaram de resposta ensaiada — sem maldade.', efeitos: {} },
          pessimo: { texto: 'A torcida achou que você estava se escondendo.', efeitos: { estresse: 2 } }
        } },
      { id: 'criticar', texto: 'Criticar o clube', dica: 'Tudo ou nada.', risco: 0.8, fatores: v => [nomeFut(v), coragem(v)],
        desfechos: {
          otimo: { texto: 'A torcida concordou com você, e o clube mexeu no que você apontou.', efeitos: { imagem: 'boa', noto: 2, nome: 1 } },
          bom: { texto: 'A crítica foi ouvida — em silêncio.', efeitos: {} },
          ruim: { texto: 'Multa interna e um sermão da diretoria.', efeitos: { confianca: -1, dinheiro: -3000 } },
          pessimo: { texto: 'Afastado por uma semana. O empresário teve de pedir desculpas por você.', efeitos: { confianca: -1, nome: -3, imagem: 'polemica', estresse: 8 } }
        } }
    ]
  },
  {
    id: 'fut_torcida', trajetoria: 'futebol', peso: () => 0.8,
    cabe: v => { const t = v.caminhos.esporte?.temporadas?.slice(-1)[0]; return fut(v) && !!t && t.nota < 6; },
    titulo: 'A torcida',
    texto: () => 'A temporada não vai bem, e o seu nome virou alvo: vaia na entrada, xingamento nas redes, uma faixa no portão do treino.',
    intencoes: [
      { id: 'responder', texto: 'Responder nas redes', dica: 'O público decide se foi coragem ou provocação.', risco: 0.65, fatores: v => [social(v), cabeca(v)],
        desfechos: {
          otimo: { texto: 'A resposta, com humor, virou o jogo: a torcida riu junto.', efeitos: { imagem: 'boa', estresse: -2 } },
          bom: { texto: 'Parte entendeu, parte não. Esfriou.', efeitos: {} },
          ruim: { texto: 'Virou briga de comentários. Cansativo.', efeitos: { estresse: 4 } },
          pessimo: { texto: 'A resposta foi lida como deboche. A vaia dobrou.', efeitos: { imagem: 'polemica', estresse: 8, confianca: -1 } }
        } },
      { id: 'silencio', texto: 'Ficar em silêncio e treinar', dica: 'A resposta é o jogo — se o jogo vier.', risco: 0.2, fatores: v => [disciplina(v), tecnicaFut(v), cabeca(v)],
        desfechos: {
          otimo: { texto: 'Duas boas partidas depois, a vaia virou aplauso.', efeitos: { nome: 2, estresse: -3 } },
          bom: { texto: 'Aos poucos, o assunto passou.', efeitos: {} },
          ruim: { texto: 'A cobrança continuou por semanas.', efeitos: { estresse: 4 } },
          pessimo: { texto: 'O silêncio não segurou nada: o treinador tirou você do time "para preservar".', efeitos: { confianca: -1, estresse: 5, banco: true } }
        } },
      { id: 'conversar', texto: 'Ir conversar com a organizada', dica: 'Pode acalmar — ou ficar feio.', risco: 0.5, fatores: v => [social(v), coragem(v), lideranca(v)],
        desfechos: {
          otimo: { texto: 'Uma conversa franca no portão. Na rodada seguinte, cantaram o seu nome.', efeitos: { imagem: 'boa', estresse: -3, nome: 1 } },
          bom: { texto: 'Ouviram, sem prometer nada.', efeitos: {} },
          ruim: { texto: 'A conversa não andou.', efeitos: { estresse: 2 } },
          pessimo: { texto: 'A conversa virou empurra-empurra, e o vídeo correu.', efeitos: { imagem: 'polemica', estresse: 8 } }
        } }
    ]
  },
  {
    id: 'fut_jovem', trajetoria: 'futebol', peso: () => 0.8,
    cabe: v => fut(v) && idade(v) >= 29 && v.caminhos.esporte?.espaco === 'titular',
    titulo: 'Um garoto na sua vaga',
    texto: v => `Subiu da base um garoto de dezoito anos que joga na sua posição — e o treinador gosta dele. ${idade(v) >= 32 ? 'A imprensa já pergunta quando ele vai assumir.' : ''}`.trim(),
    intencoes: [
      { id: 'mentor', texto: 'Ajudar o garoto', dica: 'O vestiário repara em quem ensina — o banco também pode vir.', risco: 0.25, fatores: v => [social(v), lideranca(v)],
        desfechos: {
          otimo: { texto: 'Virou referência para ele e para o elenco. O treinador passou a ouvir você nas preleções.', efeitos: { nome: 2, confianca: 1, humor: 3 }, memoria: 'Ajudou a formar um garoto que chegou para disputar a sua vaga.' },
          bom: { texto: 'Uma amizade de vestiário. O garoto agradece em entrevista.', efeitos: { humor: 2 } },
          ruim: { texto: 'Ele aprendeu rápido — e ficou com a vaga.', efeitos: { confianca: -1, banco: true } },
          pessimo: { texto: 'Ele assumiu a posição, e você ficou sem lugar e sem papel claro.', efeitos: { confianca: -1, nome: -2, estresse: 5, banco: true } }
        } },
      { id: 'competir', texto: 'Competir pela vaga a cada treino', dica: 'Pede técnica e fôlego que a idade cobra.', risco: 0.45, fatores: (v, d) => [tecnicaFut(v), folego(v, d), F('idade', -(idade(v) - 28) / 25)],
        desfechos: {
          otimo: { texto: 'Treinou como aos vinte e mostrou por que é titular.', efeitos: { nome: 2, confianca: 1 } },
          bom: { texto: 'Segurou a vaga, por enquanto.', efeitos: { confianca: 1 } },
          ruim: { texto: 'O revezamento começou: um jogo cada.', efeitos: { estresse: 3 } },
          pessimo: { texto: 'Forçou demais e o corpo reclamou. O garoto entrou e não saiu mais.', efeitos: { confianca: -1, estresse: 6, banco: true } }
        } }
    ]
  },
  {
    id: 'fut_capitania', trajetoria: 'futebol', peso: () => 1,
    cabe: v => { const es = v.caminhos.esporte; const anos = (es?.temporadas ?? []).filter(t => t.clube === es?.clube).length; return fut(v) && !!es && es.espaco === 'titular' && idade(v) >= 25 && (es.reputacao ?? 0) >= 55 && anos >= 2 && !(v.caminhos.palmares ?? []).some(x => x.tipo === 'marco' && x.clube === es.clube && /braçadeira/.test(x.texto)); },
    titulo: 'A braçadeira',
    texto: v => `O capitão ${doClube(v.caminhos.esporte!.clube)} saiu, e o treinador quer saber se você topa usar a braçadeira.`,
    intencoes: [
      { id: 'aceitar', texto: 'Aceitar a braçadeira', dica: 'Liderar é também responder pelo time quando ele vai mal.', risco: 0.3, fatores: v => [lideranca(v), social(v), nomeFut(v)],
        desfechos: {
          otimo: { texto: 'O vestiário abraçou a escolha. Você virou a voz do time.', efeitos: { nome: 3, confianca: 1, humor: 4, extra: v => capitania(v) }, memoria: v => `Virou ${flex(ge(v), 'o capitão', 'a capitã', 'o capitão')} ${doClube(v.caminhos.esporte!.clube)}.` },
          bom: { texto: 'Assumiu a braçadeira. O peso veio junto.', efeitos: { nome: 1, estresse: 3, extra: v => capitania(v) } },
          ruim: { texto: 'Usou a braçadeira, mas uma parte do elenco não engoliu.', efeitos: { estresse: 5, extra: v => capitania(v) } },
          pessimo: { texto: 'A escolha rachou o vestiário; um mês depois, a braçadeira voltou para o antigo vice.', efeitos: { nome: -1, estresse: 7 } }
        } },
      { id: 'recusar', texto: 'Recusar: prefere liderar sem braçadeira', dica: 'Nada muda — nem o peso.', risco: 0.1, fatores: v => [social(v)],
        desfechos: {
          otimo: { texto: 'Ninguém entendeu como desfeita.', efeitos: {} },
          bom: { texto: 'Outro assumiu. Você seguiu sendo quem era.', efeitos: {} },
          ruim: { texto: 'O treinador achou estranho.', efeitos: {} },
          pessimo: { texto: 'Leram como falta de compromisso.', efeitos: { confianca: -1 } }
        } }
    ]
  },
  {
    id: 'fut_rebaixamento', trajetoria: 'futebol', peso: () => 1.2,
    cabe: v => { const es = v.caminhos.esporte; const t = es?.temporadas?.slice(-1)[0]; return fut(v) && !!t && t.colocacao >= 14 && t.colocacao <= 16 && (es?.nivel ?? 1) >= 2; },
    titulo: 'A reta final',
    texto: () => 'Faltam quatro rodadas, e o time está a um ponto da zona de rebaixamento. No vestiário, ninguém fala alto.',
    intencoes: [
      { id: 'assumir', texto: 'Chamar a responsabilidade', dica: 'Se der certo, é lembrado por anos. Se der errado, também.', risco: 0.6, fatores: v => [lideranca(v), tecnicaFut(v), cabeca(v)],
        desfechos: {
          // VIDA 12.9: a cena é no meio da briga — quem escapa (ou cai) é a tabela, no fim da temporada. O texto não promete.
          otimo: { texto: 'Duas vitórias seguidas com você no centro de tudo. O time respirou, e a torcida cantou o seu nome.', efeitos: { nome: 3, noto: 1, humor: 6 }, memoria: 'Chamou a responsabilidade na reta final da briga contra o rebaixamento.' },
          bom: { texto: 'Jogou o que sabia e o time respirou.', efeitos: { nome: 1 } },
          ruim: { texto: 'Lutou, mas o time seguiu tropeçando.', efeitos: { estresse: 4 } },
          pessimo: { texto: 'Errou o lance que decidiu a rodada, e a culpa caiu em você.', efeitos: { nome: -2, estresse: 8, imagem: 'polemica' } }
        } },
      { id: 'seu_jogo', texto: 'Fazer o seu jogo, sem inventar', dica: 'Menos holofote, menos risco.', risco: 0.15, fatores: v => [disciplina(v), tecnicaFut(v)],
        desfechos: {
          otimo: { texto: 'Partidas sóbrias, sem erro. O time somou os pontos que precisava naquelas rodadas.', efeitos: { nome: 1 } },
          bom: { texto: 'Cumpriu o papel.', efeitos: {} },
          ruim: { texto: 'O time afundou um pouco mais.', efeitos: { estresse: 3 } },
          pessimo: { texto: 'Cobrado por "não aparecer" na hora difícil.', efeitos: { nome: -1, estresse: 3 } }
        } }
    ]
  }
];

function capitania(v: Vida): void {
  const es = v.caminhos.esporte!;
  registrarConquista(v, { tipo: 'marco', modalidade: 'futebol', ano: anoDe(v.t - 6), competicao: 'clube', clube: es.clube, texto: `Recebeu a braçadeira de ${flex(ge(v), 'capitão', 'capitã', 'capitão')} ${doClube(es.clube)}` });
  marcar(v, 'lideranca', `${flex(ge(v), 'Capitão', 'Capitã', 'Capitão')} ${doClube(es.clube)}.`, 2, { dominio: 'futebol' });
}

/* ------------------------------------------------------------ Medicina, academia, cena, negócio, emprego */

/** Desfechos padronizados quando o texto muda e a consequência segue o mesmo desenho. */
const D = (otimo: string, bom: string, ruim: string, pessimo: string, ef: Partial<Record<Desfecho, Efeitos>> = {}, mem: Partial<Record<Desfecho, string>> = {}): Record<Desfecho, DesfechoModelo> => ({
  otimo: { texto: otimo, efeitos: { nome: 2, humor: 3, ...ef.otimo }, memoria: mem.otimo },
  bom: { texto: bom, efeitos: { nome: 1, ...ef.bom }, memoria: mem.bom },
  ruim: { texto: ruim, efeitos: { estresse: 3, ...ef.ruim }, memoria: mem.ruim },
  pessimo: { texto: pessimo, efeitos: { nome: -2, estresse: 6, ...ef.pessimo }, memoria: mem.pessimo }
});

const MODELOS_PROFISSOES: ModeloSituacao[] = [
  /* Medicina: decisões dentro da competência do personagem — nenhuma conduta clínica real é ensinada. */
  { id: 'med_caso', trajetoria: 'medicina', cabe: () => true,
    titulo: 'Um caso difícil', texto: () => 'Um paciente chega com um quadro que não fecha: os exames dizem uma coisa, o corpo dele outra. A fila do plantão não para.',
    intencoes: [
      { id: 'protocolo', texto: 'Seguir o protocolo à risca', dica: 'Protege você. Às vezes não basta.', risco: 0.15, fatores: v => [competencia(v), disciplina(v)], desfechos: D('O protocolo pegou o que precisava ser pego. O paciente saiu bem.', 'Conduta correta; o caso seguiu para a especialidade.', 'O quadro piorou antes de melhorar; você ficou com a dúvida.', 'O protocolo não cobriu o caso. Ninguém errou — e mesmo assim deu errado.') },
      { id: 'ajuda', texto: 'Chamar um colega mais experiente', dica: 'Aprende-se; e ninguém decide sozinho.', risco: 0.2, fatores: v => [social(v), competencia(v), clima(v)], desfechos: D('A conversa com o colega abriu o caso. Vocês acertaram juntos.', 'O colega confirmou o que você pensava.', 'O colega estava ocupado demais para ajudar.', 'O colega disse que era bobagem — e não era.', {}, { otimo: 'Resolveu um caso difícil no plantão junto com um colega mais experiente.' }) },
      { id: 'investigar', texto: 'Investigar além do óbvio', dica: 'Pode ser o diagnóstico da carreira — ou horas perdidas.', risco: 0.5, fatores: v => [competencia(v), leitura(v), cabeca(v)], desfechos: D('Você pegou o que ninguém tinha visto. O caso virou discussão na reunião clínica.', 'A investigação confirmou o diagnóstico mais simples.', 'Horas a mais no plantão para chegar ao mesmo lugar.', 'Enquanto você investigava, outro paciente esperou demais. A chefia cobrou.', { otimo: { nome: 3, feito: 1 }, pessimo: { clima: -6 } }, { otimo: 'Fechou um diagnóstico que ninguém tinha visto — e o caso virou aula na reunião clínica.' }) }
    ] },
  { id: 'med_familia', trajetoria: 'medicina', cabe: () => true,
    titulo: 'A família do paciente', texto: () => 'A família de um paciente grave quer outra conduta, aos gritos, no corredor. Um deles grava com o celular.',
    intencoes: [
      { id: 'explicar', texto: 'Parar e explicar com calma', dica: 'Leva tempo. Pode acalmar.', risco: 0.3, fatores: v => [social(v), cabeca(v)], desfechos: D('A família entendeu, e depois voltou para agradecer.', 'O tom baixou.', 'Explicou, mas ninguém ouviu.', 'O vídeo do corredor circulou — editado.', { pessimo: { imagem: 'polemica' } }) },
      { id: 'encaminhar', texto: 'Encaminhar para a ouvidoria e a assistente social', dica: 'Correto e frio.', risco: 0.1, fatores: v => [disciplina(v)], desfechos: D('O hospital mediou, e a conduta seguiu.', 'Encaminhado. Seguiu o plantão.', 'A família saiu com a sensação de ter sido despachada.', 'Fizeram uma reclamação formal.', { pessimo: { clima: -5 } }) },
      { id: 'ceder', texto: 'Ceder em parte ao pedido', dica: 'Pode não ser o certo.', risco: 0.55, fatores: v => [competencia(v), leitura(v)], desfechos: D('Encontrou uma conduta que atendia a família e o paciente.', 'Uma concessão sem prejuízo.', 'A conduta ficou pior do que você queria.', 'A concessão virou problema na auditoria.', { pessimo: { clima: -8 } }) }
    ] },
  { id: 'med_plantao', trajetoria: 'medicina', cabe: v => v.mente.estresse >= 40,
    titulo: 'O plantão que não acaba', texto: () => 'Trinta horas acordado. O colega que ia render você ligou dizendo que não vem.',
    intencoes: [
      { id: 'ficar', texto: 'Ficar e segurar o plantão', dica: 'O cansaço erra.', risco: 0.5, fatores: v => [F('corpo', (v.corpo.saude - 60) / 80), cabeca(v)], desfechos: D('Segurou. No dia seguinte, a chefia sabia o nome de quem ficou.', 'Segurou, no limite.', 'Saiu sem lembrar do caminho para casa.', 'Um erro de prescrição pego a tempo pela enfermagem — o susto não passa.', { otimo: { clima: 5, estresse: 6 }, bom: { estresse: 8 }, ruim: { estresse: 10 }, pessimo: { estresse: 12, clima: -4 } }) },
      { id: 'passar', texto: 'Avisar a coordenação e passar o plantão', dica: 'Seguro para os pacientes; a chefia pode não gostar.', risco: 0.15, fatores: v => [social(v), clima(v)], desfechos: D('A coordenação achou alguém e agradeceu o aviso.', 'Arrumaram um substituto.', 'Ficou mais duas horas esperando.', 'A coordenação anotou como "abandono". Não era.', { pessimo: { clima: -8 } }) }
    ] },
  { id: 'aca_revisao', trajetoria: 'academia', cabe: () => true,
    titulo: 'Os revisores', texto: () => 'O artigo voltou da revista com três pareceres. Um gostou. Dois pedem um experimento que levaria um ano.',
    intencoes: [
      { id: 'refazer', texto: 'Refazer o que pedem', dica: 'Um ano a mais — e o artigo mais forte.', risco: 0.2, fatores: v => [disciplina(v), competencia(v)], desfechos: D('O artigo saiu, melhor, numa revista de peso.', 'Saiu, um ano depois.', 'O experimento novo não confirmou tudo.', 'Um ano depois, outro grupo publicou primeiro.', { otimo: { extra: v => { vidaAcademica(v).publicacoes += 1; publicarArtigo(v, 'depois da revisão'); } }, bom: { extra: v => { vidaAcademica(v).publicacoes += 1; publicarArtigo(v, 'depois da revisão'); } } }, { otimo: 'Publicou numa revista de peso depois de refazer o que os revisores pediram.' }) },
      { id: 'contestar', texto: 'Contestar os pareceres', dica: 'Às vezes o editor concorda.', risco: 0.55, fatores: v => [leitura(v), coragem(v), competencia(v)], desfechos: D('O editor concordou com você. Aceito.', 'Uma rodada a mais, e aceito.', 'Recusado.', 'Recusado — e o editor ficou com o seu nome.', { otimo: { extra: v => { vidaAcademica(v).publicacoes += 1; publicarArtigo(v, 'depois da revisão'); } }, bom: { extra: v => { vidaAcademica(v).publicacoes += 1; publicarArtigo(v, 'depois da revisão'); } } }) },
      { id: 'outra', texto: 'Mandar para outra revista', dica: 'Mais rápido; com menos alcance.', risco: 0.3, fatores: v => [competencia(v)], desfechos: D('Aceito de primeira na outra revista.', 'Aceito, numa revista menor.', 'Recusado de novo.', 'Recusado duas vezes. O artigo foi para a gaveta.', { otimo: { extra: v => { vidaAcademica(v).publicacoes += 1; publicarArtigo(v, 'depois da revisão'); } }, bom: { extra: v => { vidaAcademica(v).publicacoes += 1; publicarArtigo(v, 'depois da revisão'); } } }) }
    ] },
  { id: 'aca_orientando', trajetoria: 'academia', cabe: v => vidaAcademica(v).orientandos.length > 0 || vidaAcademica(v).orientacoes > 0,
    titulo: 'Um orientando em crise', texto: () => 'Um orientando aparece na sua sala dizendo que vai desistir: a bolsa atrasou, o experimento não sai, a cabeça não aguenta.',
    intencoes: [
      { id: 'acolher', texto: 'Acolher e reorganizar o plano com ele', dica: 'Tempo seu. Pode salvar a pesquisa — e a pessoa.', risco: 0.25, fatores: v => [social(v), competencia(v)], desfechos: D('Ele terminou — e agradeceu você na dedicatória.', 'Ele seguiu, mais devagar.', 'Ele trancou por um semestre.', 'Ele desistiu mesmo assim.', { otimo: { humor: 5 } }, { otimo: 'Ajudou um orientando que ia desistir a chegar ao fim.' }) },
      { id: 'cobrar', texto: 'Cobrar prazo e resultado', dica: 'Alguns respondem bem à pressão.', risco: 0.5, fatores: v => [disciplina(v), clima(v)], desfechos: D('A cobrança deu norte; ele terminou antes do prazo.', 'Ele voltou a produzir.', 'Ele sumiu por semanas.', 'Ele foi à coordenação reclamar da orientação.', { pessimo: { clima: -6 } }) }
    ] },
  { id: 'aca_edital', trajetoria: 'academia', cabe: () => true,
    titulo: 'O edital', texto: () => 'Abriu um edital de pesquisa: dá para mandar um projeto ambicioso, que mudaria o laboratório, ou um seguro, que mantém o grupo andando.',
    intencoes: [
      { id: 'ambicioso', texto: 'Mandar o ambicioso', dica: 'Muito dinheiro — e muita concorrência.', risco: 0.65, fatores: v => [competencia(v), F('produção', (vidaAcademica(v).publicacoes - 6) / 20)], desfechos: D('Aprovado. O laboratório ganhou equipamento e bolsas.', 'Aprovado com corte no orçamento.', 'Não aprovado — "mérito, mas sem recurso".', 'Não aprovado, e o seguro também não foi mandado. Um ano no aperto.', { otimo: { extra: v => { vidaAcademica(v).financiamentos += 1; registrarProducao(v, { tipo: 'financiamento', titulo: 'Um edital de pesquisa', detalhe: 'verba para o laboratório' }); } }, bom: { extra: v => { vidaAcademica(v).financiamentos += 1; registrarProducao(v, { tipo: 'financiamento', titulo: 'Um edital de pesquisa', detalhe: 'verba para o laboratório' }); } } }, { otimo: 'Ganhou um edital grande de pesquisa e montou o laboratório que queria.' }) },
      { id: 'seguro', texto: 'Mandar o seguro', dica: 'Mais chance, menos mudança.', risco: 0.15, fatores: v => [competencia(v)], desfechos: D('Aprovado e elogiado.', 'Aprovado.', 'Ficou na lista de espera.', 'Não aprovado.', { otimo: { extra: v => { vidaAcademica(v).financiamentos += 1; registrarProducao(v, { tipo: 'financiamento', titulo: 'Um edital de pesquisa', detalhe: 'verba para o laboratório' }); } }, bom: { extra: v => { vidaAcademica(v).financiamentos += 1; registrarProducao(v, { tipo: 'financiamento', titulo: 'Um edital de pesquisa', detalhe: 'verba para o laboratório' }); } } }) }
    ] },
  { id: 'cena_dificil', trajetoria: 'cena', cabe: atua,
    titulo: 'A cena difícil', texto: () => 'A cena mais difícil do trabalho: a décima tomada não saiu, e a equipe olha o relógio.',
    intencoes: [
      { id: 'repetir', texto: 'Pedir mais uma e repetir até sair', dica: 'Desgasta todo mundo; às vezes sai a melhor.', risco: 0.4, fatores: v => [disciplina(v), F('técnica', (habilidade(v, 'teatro') - 60) / 40)], desfechos: D('A décima primeira foi a que entrou no corte — e a que todo mundo comentou.', 'Saiu, na décima segunda.', 'Saiu, mas ninguém ficou contente.', 'A diretora encerrou o dia; a cena foi cortada do roteiro.') },
      { id: 'improvisar', texto: 'Improvisar', dica: 'Pode virar a melhor cena. Pode virar bronca.', risco: 0.65, fatores: v => [coragem(v), F('técnica', (habilidade(v, 'teatro') - 60) / 40), leitura(v)], desfechos: D('O improviso virou a cena que o público lembra.', 'A diretora gostou de uma parte.', 'Não usaram.', '"Não é o seu filme." O clima no set pesou.', { otimo: { noto: 1 }, pessimo: { clima: -6 } }, { otimo: 'Um improviso seu virou a cena mais lembrada de um trabalho.' }) },
      { id: 'direcao', texto: 'Pedir uma conversa com a direção', dica: 'Ajuda quem sabe ouvir.', risco: 0.2, fatores: v => [social(v), leitura(v)], desfechos: D('Cinco minutos de conversa destravaram tudo.', 'Uma indicação simples resolveu.', 'A conversa não ajudou.', 'A diretora achou que você estava discutindo o roteiro.') }
    ] },
  { id: 'neg_cliente', trajetoria: 'negocio', cabe: () => true,
    titulo: 'Um cliente grande', texto: () => 'Um cliente grande quer fechar um pedido que dobraria o mês — com desconto de trinta por cento e prazo de noventa dias.',
    intencoes: [
      { id: 'aceitar', texto: 'Aceitar as condições', dica: 'Volume agora, caixa apertado depois.', risco: 0.4, fatores: () => [F('caixa', 0)], desfechos: D('O cliente pagou em dia e voltou com outro pedido.', 'Pagou, com atraso.', 'O caixa apertou nos meses seguintes.', 'O cliente atrasou seis meses. O caixa sangrou.', { otimo: { dinheiro: 15000 }, bom: { dinheiro: 6000 }, ruim: { dinheiro: -4000 }, pessimo: { dinheiro: -14000 } }) },
      { id: 'negociar', texto: 'Negociar desconto e prazo', dica: 'Pode perder o pedido.', risco: 0.45, fatores: v => [social(v), coragem(v)], desfechos: D('Fechou com metade do desconto e prazo de trinta dias.', 'Fechou no meio do caminho.', 'O cliente foi para outro fornecedor.', 'O cliente foi embora falando mal de você para os outros.', { otimo: { dinheiro: 18000 }, bom: { dinheiro: 9000 } }) },
      { id: 'recusar', texto: 'Recusar', dica: 'Nada entra; nada sai.', risco: 0.1, fatores: () => [], desfechos: D('Recusou — e o cliente voltou em condições melhores.', 'Recusou, sem drama.', 'Sentiu falta do pedido no fim do mês.', 'A concorrência pegou e cresceu.', { otimo: { dinheiro: 8000 } }) }
    ] },
  { id: 'neg_crise', trajetoria: 'negocio', cabe: () => true,
    titulo: 'O fornecedor falhou', texto: () => 'O principal fornecedor não entregou, e há encomenda para sexta.',
    intencoes: [
      { id: 'improvisar', texto: 'Improvisar com outro fornecedor, mais caro', dica: 'A margem some; o cliente fica.', risco: 0.35, fatores: v => [leitura(v), coragem(v)], desfechos: D('Entregou na sexta, e ganhou um fornecedor melhor de quebra.', 'Entregou, sem lucro.', 'Entregou atrasado.', 'Não entregou, e perdeu o cliente.', { otimo: { dinheiro: 2000 }, bom: { dinheiro: -1500 }, ruim: { dinheiro: -3000 }, pessimo: { dinheiro: -6000 } }) },
      { id: 'avisar', texto: 'Avisar o cliente e remarcar', dica: 'Honesto; nem todo cliente espera.', risco: 0.25, fatores: v => [social(v)], desfechos: D('O cliente agradeceu a franqueza e esperou.', 'Remarcado.', 'O cliente aceitou de cara feia.', 'O cliente cancelou.', { pessimo: { dinheiro: -4000 } }) }
    ] },
  { id: 'aut_cliente', trajetoria: 'autonomo', cabe: v => encomenda71(v) || v.trabalho.atual?.ocupacaoId === 'produtor_musical',
    titulo: 'Um cliente difícil', texto: () => 'Um cliente não aprova o serviço, pede para refazer pela terceira vez e ameaça não pagar.',
    intencoes: [
      { id: 'refazer', texto: 'Refazer mais uma vez', dica: 'Tempo seu, sem garantia.', risco: 0.25, fatores: v => [disciplina(v), competencia(v)], desfechos: D('Desta vez ele aprovou — e indicou você para dois amigos.', 'Aprovado. Pagou.', 'Pagou metade.', 'Não pagou nada e ainda falou mal de você no bairro.', { otimo: { dinheiro: 1500 }, pessimo: { dinheiro: -800 } }) },
      { id: 'cobrar', texto: 'Cobrar o combinado e encerrar', dica: 'Firmeza; ele pode sumir.', risco: 0.5, fatores: v => [coragem(v), social(v)], desfechos: D('Ele pagou, pediu desculpas e voltou meses depois.', 'Pagou, a contragosto.', 'Sumiu sem pagar.', 'Foi para as redes reclamar de você.', { pessimo: { imagem: 'polemica' } }) }
    ] },
  { id: 'aut_orcamento', trajetoria: 'autonomo', cabe: v => servicoDeObra71(v),
    titulo: 'O serviço grande', texto: () => 'Um condomínio pede orçamento para um serviço grande: três semanas de trabalho, mais do que você costuma pegar sem ajuda.',
    intencoes: [
      { id: 'caro', texto: 'Cobrar o que vale, com folga', dica: 'Se fecharem, o mês vira o trimestre. Podem achar caro.', risco: 0.5, fatores: v => [competencia(v), coragem(v)], desfechos: D('Fecharam sem pechinchar — e o síndico indicou você para outros dois prédios.', 'Fecharam, depois de uma rodada de conversa.', 'Acharam caro e pegaram outro.', 'Acharam caro, pegaram outro — e o outro fez mal feito no seu nome, porque o síndico confundiu.', { otimo: { dinheiro: 9000 }, bom: { dinheiro: 5000 }, ruim: { nome: 0 }, pessimo: { nome: -1 } }, { otimo: 'Pegou o maior serviço da carreira por conta própria — e ele trouxe outros.' }) },
      { id: 'justo', texto: 'Cobrar o preço de sempre', dica: 'Mais chance de fechar. Menos margem.', risco: 0.2, fatores: v => [competencia(v), disciplina(v)], desfechos: D('Fechou, entregou no prazo, e o síndico virou freguês.', 'Fechou e entregou.', 'Fechou, mas o serviço deu mais trabalho que o previsto.', 'Fechou barato demais: três semanas para quase nada.', { otimo: { dinheiro: 5000 }, bom: { dinheiro: 3000 }, ruim: { dinheiro: 1000, estresse: 4 }, pessimo: { dinheiro: 300, estresse: 6 } }) },
      { id: 'parceiro', texto: 'Chamar um colega e dividir', dica: 'Dá conta do tamanho. Divide o lucro — e a responsabilidade.', risco: 0.35, fatores: v => [social(v), competencia(v)], desfechos: D('A dupla funcionou tão bem que virou parceria para outros serviços.', 'Dividiram o serviço e o dinheiro.', 'O colega atrasou a parte dele.', 'O colega fez mal feito, e o nome que o cliente lembra é o seu.', { otimo: { dinheiro: 4000 }, bom: { dinheiro: 2500 }, ruim: { dinheiro: 1500 }, pessimo: { dinheiro: 500 } }) }
    ] },
  { id: 'aut_ferramenta', trajetoria: 'autonomo', peso: () => 0.8, cabe: v => comEquipamento71(v) && (v.trabalho.atual?.estrutura ?? 0) < 2,
    titulo: 'O equipamento', texto: () => 'O equipamento principal quebrou no meio de um serviço. Dá para consertar o velho, comprar um novo à vista ou parcelar um melhor.',
    intencoes: [
      { id: 'consertar', texto: 'Consertar o velho', dica: 'Barato. Pode quebrar de novo.', risco: 0.4, fatores: v => [F('sorte', 0), competencia(v)], desfechos: D('O conserto durou anos.', 'Voltou a funcionar.', 'Quebrou de novo no mês seguinte.', 'Quebrou de novo no meio de outro serviço, e o cliente foi embora.', { otimo: { dinheiro: -300 }, bom: { dinheiro: -400 }, ruim: { dinheiro: -900 }, pessimo: { dinheiro: -900, nome: -2 } }) },
      { id: 'novo', texto: 'Comprar um novo, melhor, parcelado', dica: 'Trabalho mais rápido. Parcela todo mês.', risco: 0.3, fatores: v => [F('caixa', v.financas.conta >= 3000 ? 0.15 : -0.2), competencia(v)], desfechos: D('O equipamento novo dobrou o que você dá conta: a freguesia percebeu.', 'Trabalho mais rápido.', 'A parcela apertou nos meses fracos.', 'A parcela atrasou.', { otimo: { dinheiro: -3500, extra: v => { const e = v.trabalho.atual; if (e) e.estrutura = Math.max(1, e.estrutura ?? 0); } }, bom: { dinheiro: -3500, extra: v => { const e = v.trabalho.atual; if (e) e.estrutura = Math.max(1, e.estrutura ?? 0); } }, ruim: { dinheiro: -3500, extra: v => { const e = v.trabalho.atual; if (e) e.estrutura = Math.max(1, e.estrutura ?? 0); } }, pessimo: { dinheiro: -4200, extra: v => { const e = v.trabalho.atual; if (e) e.estrutura = Math.max(1, e.estrutura ?? 0); } } }) }
    ] },
  { id: 'aca_banca', trajetoria: 'academia', peso: () => 0.9, cabe: v => idade(v) >= 32,
    titulo: 'A banca', texto: () => 'Você está na banca de defesa de um doutorando de outro grupo. A tese tem um problema sério no método, e o orientador dele é alguém que vai julgar o seu próximo projeto.',
    intencoes: [
      { id: 'apontar', texto: 'Apontar o problema com clareza', dica: 'O certo — e o orientador dele vai lembrar.', risco: 0.45, fatores: v => [coragem(v), competencia(v), social(v)], desfechos: D('A crítica foi tão precisa que o próprio orientador agradeceu: a tese saiu melhor.', 'Aprovado com correções que você pediu.', 'O orientador saiu da sala sem falar com você.', 'Meses depois, o seu projeto voltou com um parecer duro — e você sabe de quem.', { otimo: { nome: 2 }, pessimo: { estresse: 6, nome: -1 } }, { otimo: 'Numa banca de doutorado, apontou um problema sério com tanta precisão que a tese saiu melhor.' }) },
      { id: 'suave', texto: 'Aprovar e sugerir ajustes por escrito', dica: 'Paz na sala. A tese fica como está.', risco: 0.15, fatores: v => [social(v)], desfechos: D('Os ajustes por escrito foram feitos com cuidado.', 'Aprovado.', 'Um colega de banca disse em voz alta o que você não disse.', 'O problema apareceu depois, num artigo — com o seu nome na ata da banca.', { otimo: { nome: 0 }, bom: { nome: 0 }, pessimo: { nome: -2 } }) }
    ] },
  { id: 'cena_teste', trajetoria: 'cena', peso: () => 1, cabe: v => atua(v) && idade(v) <= 60,
    titulo: 'O teste', texto: () => 'Um teste para um papel grande numa produção de peso. A cena do teste chegou na véspera, e o papel pede algo que você nunca fez.',
    intencoes: [
      { id: 'preparar', texto: 'Virar a noite preparando', dica: 'Chega pronto — e cansado.', risco: 0.35, fatores: v => [disciplina(v), F('técnica', (habilidade(v, 'teatro') - 60) / 40)], desfechos: D('A diretora de elenco pediu para repetir — e repetiu sorrindo. O seu nome ficou na lista curta.', 'Fez um teste sólido.', 'O cansaço apareceu na segunda leitura.', 'A cabeça travou no meio do texto.', { otimo: { nome: 3 }, ruim: { estresse: 5 }, pessimo: { estresse: 7 } }) },
      { id: 'arriscar', texto: 'Levar uma leitura própria, diferente de tudo', dica: 'Ou marca, ou estranham.', risco: 0.65, fatores: v => [coragem(v), F('técnica', (habilidade(v, 'teatro') - 60) / 40), leitura(v)], desfechos: D('A leitura diferente foi o assunto da sala. Ligaram no dia seguinte.', 'Notaram a ousadia.', 'Não era o que procuravam.', 'Estranharam — e comentaram com outros produtores.', { otimo: { nome: 4, noto: 1 }, pessimo: { nome: -2 } }, { otimo: 'Ganhou a atenção de uma produção grande com uma leitura que ninguém esperava.' }) }
    ] },
  // Auditoria de unicidade (ATT Mundo): a academia e a cena tinham três modelos cada — a mesma cena voltava na mesma vida.
  { id: 'aca_congresso', trajetoria: 'academia', peso: () => 0.9, cabe: v => vidaAcademica(v).publicacoes >= 2,
    titulo: 'O convite de fora', texto: () => 'Um congresso internacional convida você para uma fala plenária. A passagem é por sua conta, e a semana é a do fechamento do semestre.',
    intencoes: [
      { id: 'ir', texto: 'Ir e falar', dica: 'Conhece gente que pesa na carreira. Custa dinheiro e uma semana.', risco: 0.35, fatores: v => [competencia(v), social(v), F('produção', (vidaAcademica(v).publicacoes - 6) / 20)], desfechos: D('A fala abriu uma colaboração com um grupo de fora — e um convite para voltar.', 'Uma boa fala; alguns cartões trocados.', 'A sala estava meio vazia.', 'O voo atrasou, a fala foi cortada pela metade e o semestre fechou atrasado.', { otimo: { nome: 4, dinheiro: -3000, feito: 1 }, bom: { nome: 2, dinheiro: -3000 }, ruim: { dinheiro: -3000, estresse: 3 }, pessimo: { dinheiro: -3000, estresse: 6, clima: -3 } }, { otimo: 'Uma fala num congresso internacional abriu uma colaboração com um grupo de fora.' }) },
      { id: 'aluno', texto: 'Mandar um orientando no seu lugar', dica: 'Bom para ele. O seu nome não aparece.', risco: 0.25, fatores: v => [competencia(v), social(v)], desfechos: D('O orientando brilhou — e citou o laboratório inteiro.', 'O orientando se saiu bem.', 'O orientando travou nas perguntas.', 'O orientando não foi aceito para falar no seu lugar: a vaga se perdeu.', { otimo: { nome: 1, humor: 3 } }) },
      { id: 'recusar', texto: 'Recusar', dica: 'O semestre agradece.', risco: 0.1, fatores: () => [], desfechos: D('Fechou o semestre com calma — e o convite voltou no ano seguinte.', 'Recusado.', 'Viu depois quem foi no seu lugar.', 'Não chamaram mais.', { pessimo: { nome: -1 } }) }
    ] },
  { id: 'aca_copia', trajetoria: 'academia', peso: () => 0.7, cabe: v => vidaAcademica(v).publicacoes >= 3,
    titulo: 'O parágrafo conhecido', texto: () => 'Lendo um artigo recém-publicado, você reconhece um parágrafo inteiro: é seu, de um texto de anos atrás, sem citação.',
    intencoes: [
      { id: 'revista', texto: 'Escrever para a revista, com as provas', dica: 'O caminho certo. Demora e expõe.', risco: 0.4, fatores: v => [disciplina(v), coragem(v)], desfechos: D('A revista publicou uma correção e citou o seu trabalho.', 'Saiu uma nota de correção.', 'A revista respondeu que "vai analisar". Nunca analisou.', 'O autor, alguém influente, passou a falar mal de você em bancas.', { otimo: { nome: 2 }, pessimo: { nome: -1, estresse: 5 } }) },
      { id: 'conversar', texto: 'Escrever para o autor primeiro', dica: 'Elegante. Pode virar desculpa — ou silêncio.', risco: 0.3, fatores: v => [social(v), leitura(v)], desfechos: D('O autor pediu desculpas e propôs um trabalho conjunto.', 'O autor corrigiu discretamente.', 'Nenhuma resposta.', 'A resposta foi atravessada, com cópia para o seu chefe.', { otimo: { nome: 1, feito: 1 }, pessimo: { clima: -4 } }) },
      { id: 'deixar', texto: 'Deixar para lá', dica: 'Paz. E o parágrafo continua sendo dele.', risco: 0.1, fatores: () => [], desfechos: D('Ninguém leu o artigo mesmo.', 'Ficou por isso.', 'Viu o parágrafo citado como dele numa tese.', 'O parágrafo virou referência — com o nome dele.', { ruim: { estresse: 3 }, pessimo: { estresse: 5 } }) }
    ] },
  { id: 'cena_campanha', trajetoria: 'cena', peso: () => 0.9, cabe: v => atua(v) && idade(v) >= 20,
    titulo: 'A campanha e a peça', texto: () => 'No mesmo mês: uma campanha publicitária que paga o ano, e uma peça pequena, autoral, que não paga quase nada — e que você queria fazer há tempo.',
    intencoes: [
      { id: 'campanha', texto: 'Fazer a campanha', dica: 'O dinheiro do ano. O rosto fica associado a um produto.', risco: 0.2, fatores: v => [F('nome', 0.1), disciplina(v)], desfechos: D('A campanha pagou o ano e ainda rendeu outra.', 'Pagou o ano.', 'Pagou — e o rosto virou "o da propaganda".', 'A marca se meteu numa polêmica, e o seu rosto estava nela.', { otimo: { dinheiro: 30000 }, bom: { dinheiro: 22000 }, ruim: { dinheiro: 18000 }, pessimo: { dinheiro: 15000, imagem: 'polemica' } }) },
      { id: 'peca', texto: 'Fazer a peça', dica: 'Pouco dinheiro. É o trabalho que você queria.', risco: 0.45, fatores: v => [F('técnica', (habilidade(v, 'teatro') - 60) / 40), coragem(v)], desfechos: D('A peça pequena virou o assunto da cena — e uma crítica que você guardou.', 'Uma temporada bonita, de casa cheia no fim.', 'Pouco público, muito aprendizado.', 'A peça fechou na segunda semana.', { otimo: { nome: 4, noto: 1, humor: 6 }, bom: { nome: 2, humor: 4 }, ruim: { humor: 2 }, pessimo: { estresse: 4 } }, { otimo: 'Trocou uma campanha que pagava o ano por uma peça pequena — e a peça virou assunto.' }) }
    ] },
  { id: 'cena_critica', trajetoria: 'cena', peso: () => 0.8, cabe: v => atua(v) && idade(v) >= 22,
    titulo: 'A crítica', texto: () => 'Saiu uma crítica dura do seu último trabalho. Uma frase sobre você está sendo compartilhada.',
    intencoes: [
      { id: 'responder', texto: 'Responder em público', dica: 'Pode virar debate. Pode virar briga.', risco: 0.6, fatores: v => [social(v), cabeca(v), coragem(v)], desfechos: D('A resposta, bem-humorada, rendeu mais que a crítica.', 'Ficou empatado.', 'Pareceu ressentimento.', 'Virou briga — e a briga ficou mais famosa que o trabalho.', { otimo: { noto: 1, nome: 1 }, pessimo: { imagem: 'polemica', estresse: 5 } }) },
      { id: 'estudar', texto: 'Ler com calma e trabalhar no que ela aponta', dica: 'Dói. Às vezes ensina.', risco: 0.25, fatores: v => [disciplina(v), F('técnica', (habilidade(v, 'teatro') - 60) / 40)], desfechos: D('No trabalho seguinte, o mesmo crítico escreveu que você tinha crescido.', 'Algo mudou no próximo trabalho.', 'Não encontrou o que mudar.', 'A crítica entrou na cabeça e ficou.', { otimo: { nome: 3 }, pessimo: { estresse: 6 } }, { otimo: 'Ouviu uma crítica dura — e, no trabalho seguinte, o mesmo crítico escreveu que você tinha crescido.' }) },
      { id: 'ignorar', texto: 'Não ler mais nada', dica: 'Protege a cabeça. A frase circula do mesmo jeito.', risco: 0.15, fatores: v => [cabeca(v)], desfechos: D('Uma semana depois, ninguém lembrava.', 'Passou.', 'Os amigos insistiam em mandar.', 'A frase virou apelido nos bastidores.', { ruim: { estresse: 2 }, pessimo: { estresse: 4 } }) }
    ] },
  { id: 'emp_problema', trajetoria: 'emprego', cabe: v => deEscritorio126(v),
    titulo: 'Um problema no trabalho', texto: v => `Um problema urgente estourou ${v.trabalho.atual?.empregador ? `no trabalho` : ''} — e a chefia está fora. Alguém precisa decidir.`.replace('  ', ' '),
    intencoes: [
      { id: 'assumir', texto: 'Assumir e resolver', dica: 'Se der certo, todo mundo vê. Se der errado, também.', risco: 0.5, fatores: v => [competencia(v), coragem(v), cabeca(v)], desfechos: D('Resolveu antes de a chefia voltar. Seu nome apareceu na reunião seguinte.', 'Resolveu; o problema não voltou.', 'Resolveu pela metade.', 'A solução piorou o problema, e foi seu nome que ficou nele.', { otimo: { clima: 6, feito: 1 }, pessimo: { clima: -8 } }, { otimo: 'Resolveu sozinho um problema grande no trabalho — e isso pesou na próxima promoção.' }) },
      { id: 'escalar', texto: 'Ligar para a chefia e esperar orientação', dica: 'Seguro. Demora.', risco: 0.15, fatores: v => [clima(v), disciplina(v)], desfechos: D('A chefia agradeceu o aviso e confiou a solução a você.', 'A chefia resolveu por telefone.', 'Demorou, e o problema cresceu.', 'Quando a orientação veio, já era tarde.', { otimo: { clima: 4 } }) },
      { id: 'esperar', texto: 'Esperar alguém resolver', dica: 'Não é com você — até ser.', risco: 0.35, fatores: v => [F('sorte', 0), clima(v)], desfechos: D('Outro resolveu, e ninguém cobrou nada de ninguém.', 'Resolveram.', 'Perguntaram por que ninguém fez nada.', 'Sobrou para você explicar por que não fez nada.', { otimo: { nome: 0 }, bom: { nome: 0 }, pessimo: { clima: -6 } }) }
    ] },
  { id: 'emp_credito', trajetoria: 'emprego', cabe: v => idade(v) >= 18 && deEscritorio126(v),
    titulo: 'O crédito', texto: v => `Na apresentação para a ${servidor71(v) ? 'direção do órgão' : 'diretoria'}, um colega mostrou como dele o trabalho que você fez.`,
    intencoes: [
      { id: 'confrontar', texto: 'Confrontar ali mesmo', dica: 'A verdade em público tem preço.', risco: 0.6, fatores: v => [coragem(v), social(v), competencia(v)], desfechos: D('Com dois detalhes que só quem fez sabia, a sala entendeu.', 'O constrangimento resolveu.', 'Pareceu ciúme.', 'A diretoria achou a cena feia — e lembrou de você por ela.', { otimo: { clima: 4 }, pessimo: { clima: -8 } }) },
      { id: 'chefia', texto: 'Falar com a chefia depois, com provas', dica: 'Mais lento; mais seguro.', risco: 0.3, fatores: v => [clima(v), disciplina(v)], desfechos: D('A chefia corrigiu na reunião seguinte, publicamente.', 'A chefia ouviu e passou a prestar atenção.', 'A chefia disse que "isso acontece".', 'A chefia ficou do lado do colega.', { otimo: { clima: 6 }, pessimo: { clima: -6 } }) },
      { id: 'deixar', texto: 'Deixar passar', dica: 'Paz agora; e depois?', risco: 0.15, fatores: () => [], desfechos: D('O colega, sem graça, passou a citar você.', 'Ficou por isso mesmo.', 'Aconteceu de novo.', 'Na reunião seguinte, o projeto já tinha o nome dele — e o mérito também.', { otimo: { nome: 1 }, bom: { nome: 0, estresse: 3 }, ruim: { estresse: 4 }, pessimo: { nome: -2, estresse: 6 } }) }
    ] },
  { id: 'emp_erro', trajetoria: 'emprego', cabe: v => deEscritorio126(v),
    titulo: 'Um erro seu', texto: v => `Você percebe um erro seu ${servidor71(v) ? 'num processo que já seguiu para outro setor' : 'num relatório que já foi para o cliente'}. Ninguém notou — ainda.`,
    intencoes: [
      { id: 'admitir', texto: 'Avisar a chefia e corrigir', dica: 'Honesto. Pode custar um pouco.', risco: 0.2, fatores: v => [clima(v), competencia(v)], desfechos: D('A chefia elogiou a honestidade; o cliente nem se importou.', 'Corrigido, sem drama.', 'Uma bronca, e a correção.', 'O cliente cobrou caro, e a culpa ficou registrada.', { otimo: { clima: 5 }, pessimo: { clima: -5 } }) },
      { id: 'quieto', texto: 'Corrigir em silêncio', dica: 'Se ninguém notar, ótimo. Se notarem...', risco: 0.55, fatores: v => [leitura(v), F('sorte', 0)], desfechos: D('Corrigido sem ninguém saber.', 'Ninguém notou.', 'O cliente notou primeiro; deu trabalho explicar.', 'Descobriram — e o problema virou a omissão, não o erro.', { otimo: { nome: 0 }, bom: { nome: 0 }, pessimo: { clima: -10 } }) }
    ] },
  { id: 'emp_projeto', trajetoria: 'emprego', cabe: v => (v.trabalho.atual?.desempenho ?? 0) >= 55 && deEscritorio126(v),
    titulo: 'Um projeto novo', texto: () => 'A chefia oferece um projeto novo e arriscado: mais visibilidade, mais horas, nenhuma garantia.',
    intencoes: [
      { id: 'pegar', texto: 'Pegar o projeto', dica: 'Mais horas na semana. Se der certo, abre portas.', risco: 0.5, fatores: v => [competencia(v), disciplina(v), cabeca(v)], desfechos: D('O projeto deu certo e virou referência. A promoção ficou mais perto.', 'Entregue, no prazo.', 'Entregue, com atraso e cansaço.', 'O projeto foi cancelado no meio — e as horas não voltam.', { otimo: { clima: 6, estresse: 4, feito: 1 }, bom: { estresse: 4 }, ruim: { estresse: 7 }, pessimo: { estresse: 8 } }, { otimo: 'Tocou um projeto arriscado no trabalho que virou referência.' }) },
      { id: 'recusar', texto: 'Recusar com educação', dica: 'Nada muda.', risco: 0.1, fatores: v => [clima(v)], desfechos: D('A chefia entendeu e lembrou de você no próximo.', 'Outro pegou.', 'A chefia anotou.', 'Leram como falta de ambição.', { otimo: { nome: 0 }, bom: { nome: 0 }, pessimo: { clima: -4 } }) }
    ] }
];

/* ============================================================ Outras trajetórias (generalização de carreiras) */

/*
 * Não é o mesmo popup com substantivos trocados: cada modelo consulta o que
 * é daquela trajetória (a função e a estatura no basquete; o saque, o fôlego e
 * o ranking no tênis; o conceito e o comando na farda; o capital político, a
 * base e o desgaste no mandato; a safra, a cooperativa e o caixa no campo; o
 * desempenho no curso na universidade). A escolha é a intenção; o motor
 * decide o resultado.
 */

const tecnicaEsp = (v: Vida) => { const es = v.caminhos.esporte!; return F('técnica', (habilidade(v, es.modalidade) - barraDaDivisao(es.modalidade, es.nivel)) / 12); };
const estaturaF = (v: Vida) => F('estatura', vantagemDeEstatura(v) * 2);
const nomeEsp = (v: Vida) => F('nome no esporte', ((v.caminhos.esporte?.reputacao ?? 30) - 50) / 120);
const esporteDe = (v: Vida, tr: Trajetoria) => trajetoriaDeSituacao(v) === tr;
const individualEsp = (v: Vida) => ['natacao', 'atletismo', 'lutas'].includes(v.caminhos.esporte?.modalidade ?? '');

const MODELOS_ESPORTES: ModeloSituacao[] = [
  {
    id: 'bas_ultimo_ataque', trajetoria: 'basquete', peso: () => 2,
    cabe: v => esporteDe(v, 'basquete'),
    contexto: (v, r) => { const t = v.caminhos.esporte?.temporadas?.slice(-1)[0]; return { segundos: r.int(5, 14), placar: r.pick(['perde por um', 'perde por dois', 'empate']), jogo: t && t.colocacao <= 2 ? 'playoff' : r.chance(0.4) ? 'playoff' : 'jogo de temporada', funcao: funcaoBasquete(v) }; },
    titulo: 'O último ataque',
    texto: (_v, d) => `${d.segundos} segundos no relógio, ${d.jogo === 'final' || d.jogo === 'playoff' ? 'um jogo de playoff' : 'um jogo da temporada'}, o time ${d.placar}. O técnico pediu tempo e desenhou a jogada — ${d.funcao === 'pivo' ? 'a bola vai para você no garrafão' : d.funcao === 'armador' ? 'a bola está na sua mão' : 'você é a opção de arremesso'}.`,
    intencoes: (_v, d) => {
      // VIDA 12.9: nenhuma final sem a simulação levar até ela — o ano anterior entre os dois primeiros dá playoff, não final
      // (a cena antiga, salva com 'final', também vira playoff); a cesta decide o jogo, não o título.
      const decisivo = (v: Vida) => d.jogo === 'final' || d.jogo === 'playoff' ? `Fez a cesta da vitória nos últimos segundos de um jogo de playoff, ${peloClube(v.caminhos.esporte!.clube)}.` : 'Decidiu um jogo no último ataque.';
      const ok = { nome: 3, confianca: 1, humor: 5, noto: 1 };
      if (d.funcao === 'pivo') return [
        { id: 'poste', texto: 'Jogar de costas, no poste', dica: 'O corpo decide — se o marcador deixar.', risco: 0.45, fatores: v => [tecnicaEsp(v), estaturaF(v), cabeca(v)],
          desfechos: { otimo: { texto: 'Girou em cima do marcador e cravou. Cesta e falta.', efeitos: ok, memoria: decisivo }, bom: { texto: 'Pontuou de gancho; o jogo seguiu para a prorrogação.', efeitos: { nome: 1 } }, ruim: { texto: 'A dobra chegou e a bola espirrou.', efeitos: {} }, pessimo: { texto: 'Andou com a bola. Posse deles, jogo perdido.', efeitos: { nome: -2, estresse: 5, confianca: -1 } } } },
        { id: 'devolver', texto: 'Atrair a marcação e devolver para fora', dica: 'O arremesso livre pode ser de outro.', risco: 0.25, fatores: v => [leitura(v), tecnicaEsp(v)],
          desfechos: { otimo: { texto: 'Duas marcações em você — e o ala livre fez de três.', efeitos: { nome: 2, confianca: 1 } }, bom: { texto: 'Passe certo, arremesso bom, aro.', efeitos: {} }, ruim: { texto: 'O passe saiu lento; a defesa fechou.', efeitos: {} }, pessimo: { texto: 'Interceptado no meio do caminho.', efeitos: { nome: -1, estresse: 3 } } } },
        { id: 'rebote', texto: 'Posicionar-se para o rebote ofensivo', dica: 'Se o arremesso errar, a segunda chance é sua.', risco: 0.5, fatores: v => [estaturaF(v), coragem(v), F('fôlego', (v.corpo.forma - 70) / 60)],
          desfechos: { otimo: { texto: 'O arremesso bateu no aro, e a sua mão chegou antes de todas. Tapinha, cesta, fim.', efeitos: ok, memoria: decisivo }, bom: { texto: 'Pegou o rebote e sofreu a falta: dois lances livres.', efeitos: { nome: 1 } }, ruim: { texto: 'O rebote foi deles.', efeitos: {} }, pessimo: { texto: 'Falta no garrafão disputando o rebote — a sexta. Fora do jogo.', efeitos: { nome: -2, confianca: -1, estresse: 4 } } } }
      ];
      if (d.funcao === 'armador') return [
        { id: 'infiltrar', texto: 'Chamar a jogada e infiltrar', dica: 'Pede perna e coragem no garrafão.', risco: 0.55, fatores: v => [tecnicaEsp(v), coragem(v), F('fôlego', (v.corpo.forma - 70) / 60)],
          desfechos: { otimo: { texto: 'Passou pelo marcador, bandeja de canhota no último segundo.', efeitos: ok, memoria: decisivo }, bom: { texto: 'Infiltrou e sofreu a falta: dois lances livres convertidos.', efeitos: { nome: 1 } }, ruim: { texto: 'O toco veio de trás.', efeitos: {} }, pessimo: { texto: 'Perdeu a bola no drible; o contra-ataque matou o jogo.', efeitos: { nome: -2, estresse: 5, confianca: -1 } } } },
        { id: 'pivo', texto: 'Achar o pivô no garrafão', dica: 'O passe certo exige ler a defesa antes dela.', risco: 0.3, fatores: v => [leitura(v), tecnicaEsp(v)],
          desfechos: { otimo: { texto: 'Passe por cima da defesa, e o pivô só empurrou. Assistência da vitória.', efeitos: { nome: 2, confianca: 1, humor: 3 } }, bom: { texto: 'O passe chegou; o pivô errou o gancho.', efeitos: {} }, ruim: { texto: 'A linha de passe fechou; você forçou um arremesso ruim.', efeitos: {} }, pessimo: { texto: 'O passe foi direto na mão do adversário.', efeitos: { nome: -2, estresse: 3 } } } },
        { id: 'tempo', texto: 'Segurar a bola e esperar a jogada desenhar', dica: 'Quase nunca dá errado. O relógio, às vezes, dá.', risco: 0.12, fatores: v => [leitura(v), cabeca(v)],
          desfechos: { otimo: { texto: 'Esperou o bloqueio, e a jogada saiu como o técnico desenhou.', efeitos: { nome: 1, confianca: 1 } }, bom: { texto: 'A jogada saiu, o arremesso não caiu.', efeitos: {} }, ruim: { texto: 'O relógio de posse quase estourou.', efeitos: {} }, pessimo: { texto: 'Estourou o tempo de posse.', efeitos: { nome: -1, estresse: 3 } } } }
      ];
      return [
        { id: 'tres', texto: 'Arremessar de três', dica: 'Se cair, decide. Se não cair, acabou.', risco: 0.7, fatores: v => [tecnicaEsp(v), cabeca(v)],
          desfechos: { otimo: { texto: 'Do canto, com a mão do marcador na cara. Caiu.', efeitos: ok, memoria: decisivo }, bom: { texto: 'Caiu de dois, com o pé na linha: prorrogação.', efeitos: { nome: 1 } }, ruim: { texto: 'Aro e fora.', efeitos: {} }, pessimo: { texto: 'Airball. O ginásio inteiro cantou.', efeitos: { nome: -2, estresse: 6, imagem: 'polemica' } } } },
        { id: 'atacar', texto: 'Atacar a cesta', dica: 'Pede perna depois de quarenta minutos.', risco: 0.45, fatores: v => [tecnicaEsp(v), F('fôlego', (v.corpo.forma - 70) / 60)],
          desfechos: { otimo: { texto: 'Bandeja com a falta. Cesta e um.', efeitos: ok, memoria: decisivo }, bom: { texto: 'Sofreu a falta; acertou um dos dois.', efeitos: { nome: 1 } }, ruim: { texto: 'A ajuda chegou; arremesso forçado.', efeitos: {} }, pessimo: { texto: 'Falta de ataque. Bola deles.', efeitos: { nome: -2, confianca: -1 } } } },
        { id: 'passar', texto: 'Passar para o companheiro livre', dica: 'O arremesso pode ser de outro; o jogo é do time.', risco: 0.25, fatores: v => [leitura(v), social(v)],
          desfechos: { otimo: { texto: 'O companheiro livre no canto — e caiu. O abraço foi seu.', efeitos: { nome: 2, confianca: 1 } }, bom: { texto: 'O passe chegou; o arremesso não.', efeitos: {} }, ruim: { texto: 'O passe saiu atrasado.', efeitos: {} }, pessimo: { texto: 'Passe interceptado.', efeitos: { nome: -1, estresse: 3 } } } }
      ];
    }
  },
  {
    id: 'bas_minutos', trajetoria: 'basquete', peso: () => 1,
    cabe: v => esporteDe(v, 'basquete') && v.caminhos.esporte?.espaco === 'reserva',
    titulo: 'Poucos minutos',
    texto: v => `Oito minutos por jogo, quase sempre no fim. ${estatura(v) >= 189 ? 'O técnico diz que falta força no garrafão.' : 'O técnico diz que falta defesa.'}`,
    intencoes: [
      { id: 'cobrar', texto: 'Cobrar o técnico por mais minutos', dica: 'Pode render minutos — ou banco.', risco: 0.6, fatores: v => [nomeEsp(v), social(v)], desfechos: D('Ele ouviu e deu dez jogos de chance. Você aproveitou.', 'Ganhou uns minutos a mais.', 'A conversa esfriou o clima.', '"Então treina melhor." E mais banco.', { otimo: { confianca: 1 }, pessimo: { confianca: -1 } }) },
      { id: 'treinar', texto: 'Ficar depois do treino arremessando', dica: 'Devagar, sem garantia.', risco: 0.2, fatores: v => [disciplina(v), tecnicaEsp(v)], desfechos: D('Trezentos arremessos por dia. Na rotação dos playoffs, você entrou.', 'O arremesso melhorou um pouco.', 'Nada mudou na rotação.', 'O ombro reclamou do excesso.', { otimo: { confianca: 1, extra: (v, _d) => { const f = v.caminhos.frentes.basquete; if (f) f.habilidade = clamp(f.habilidade + 1); } }, pessimo: { extra: v => { v.corpo.saude = clamp(v.corpo.saude - 2); } } }) },
      { id: 'papel', texto: 'Aceitar o papel de especialista em defesa', dica: 'Menos ponto, mais lugar na rotação.', risco: 0.25, fatores: v => [leitura(v), disciplina(v)], desfechos: D('Virou o defensor que o técnico chama nos fins de jogo.', 'Entrou na rotação como defensor.', 'O papel não pegou.', 'Fez faltas demais em pouco tempo.', { otimo: { confianca: 1 }, bom: { confianca: 1 } }, { otimo: 'Virou o especialista em defesa que o técnico chamava nos fins de jogo.' }) }
    ]
  },
  {
    id: 'bas_vestiario', trajetoria: 'basquete', peso: () => 0.7,
    cabe: v => esporteDe(v, 'basquete') && idade(v) >= 26 && v.caminhos.esporte?.espaco === 'titular',
    titulo: 'Briga no vestiário',
    texto: () => 'Dois jovens do elenco saíram no braço depois da derrota. O técnico olhou para você antes de dizer qualquer coisa.',
    intencoes: [
      { id: 'separar', texto: 'Separar e conversar com os dois', dica: 'Quem lidera, aparece.', risco: 0.3, fatores: v => [lideranca(v), social(v)], desfechos: D('No treino seguinte, os dois jogaram juntos como nunca. O técnico agradeceu em particular.', 'Os ânimos baixaram.', 'Um deles achou que você tomou partido.', 'A briga vazou para a imprensa com o seu nome no meio.', { otimo: { confianca: 1 }, pessimo: { imagem: 'polemica' } }, { otimo: 'Segurou um vestiário rachado no meio da temporada.' }) },
      { id: 'comissao', texto: 'Deixar a comissão técnica resolver', dica: 'Não é com você — até ser.', risco: 0.1, fatores: v => [clima(v)], desfechos: D('A comissão resolveu rápido.', 'Resolvido.', 'O clima ruim durou semanas.', 'O time desandou na reta final.', { otimo: { nome: 0 }, bom: { nome: 0 } }) }
    ]
  },
  {
    id: 'ten_tiebreak', trajetoria: 'tenis', peso: () => 2,
    cabe: v => esporteDe(v, 'tenis'),
    // VIDA 12.9: a fase cabe no que o tenista alcança (no máximo um passo além do melhor do ano anterior) e entra no ano:
    // vencer o tie-break leva à fase seguinte (`resolverSituacao` → `esportes129.registrarFaseTenis`).
    contexto: (v, r) => { const fase = faseTenisPlausivel(v, r.pick(['quartas de final', 'semifinal', 'semifinal'])); return { fase, faseTenis: fase, vence: 'otimo,bom', placar: r.pick(['5 a 5', '6 a 6']), quadra: r.pick(['saibro', 'quadra dura']) }; },
    titulo: 'O tie-break',
    texto: (_v, d) => `${String(d.fase).charAt(0).toUpperCase()}${String(d.fase).slice(1)}, terceiro set, ${d.placar} no tie-break, ${d.quadra}. O saque é seu. O braço pesa.`,
    intencoes: [
      { id: 'forte', texto: 'Sacar forte e subir à rede', dica: 'Se entrar, acaba. Se não, a dupla falta mora ao lado.', risco: 0.6, fatores: (v, d) => [tecnicaEsp(v), coragem(v), cabeca(v, d)],
        desfechos: { otimo: { texto: 'Ace no T, voleio no ponto seguinte. A vitória veio com o punho fechado.', efeitos: { nome: 3, humor: 5 }, memoria: (_v, d) => `Fechou um tie-break de terceiro set ${naFaseTenis(String(d.fase))} com dois saques que ninguém devolveu.` }, bom: { texto: 'Primeiro saque dentro, voleio difícil, ponto seu. Passou.', efeitos: { nome: 1 } }, ruim: { texto: 'O voleio ficou na rede.', efeitos: { estresse: 3 } }, pessimo: { texto: 'Dupla falta no match point. O silêncio da quadra.', efeitos: { nome: -2, estresse: 6, humor: -3 } } } },
      { id: 'fundo', texto: 'Jogar do fundo e esperar o erro', dica: 'Pede fôlego e paciência.', risco: 0.25, fatores: v => [F('fôlego', (v.corpo.forma - 70) / 60), disciplina(v), cabeca(v)],
        desfechos: { otimo: { texto: 'Trinta e duas trocas de bola. Ele errou primeiro.', efeitos: { nome: 2, humor: 3 } }, bom: { texto: 'Ganhou nos erros dele.', efeitos: { nome: 1 } }, ruim: { texto: 'A paciência dele foi maior.', efeitos: {} }, pessimo: { texto: 'As pernas acabaram antes do ponto.', efeitos: { nome: -1, estresse: 4 } } } },
      { id: 'variar', texto: 'Variar: slice e deixada', dica: 'Desmonta quem joga no ritmo — se a mão estiver boa.', risco: 0.45, fatores: v => [leitura(v), tecnicaEsp(v)],
        desfechos: { otimo: { texto: 'A deixada morreu na rede dele. A torcida veio abaixo.', efeitos: { nome: 3, humor: 4, noto: 1 } }, bom: { texto: 'O slice desmontou o ritmo dele.', efeitos: { nome: 1 } }, ruim: { texto: 'A deixada ficou curta demais — na rede.', efeitos: {} }, pessimo: { texto: 'Ele leu a deixada e matou na paralela.', efeitos: { nome: -1, estresse: 4 } } } }
    ]
  },
  {
    id: 'ten_preparador', trajetoria: 'tenis', peso: () => 0.8,
    cabe: v => esporteDe(v, 'tenis') && (v.caminhos.esporte?.nivel ?? 1) >= 2,
    titulo: 'A equipe',
    texto: () => `O treinador diz que, para o próximo nível, falta um preparador físico de verdade — e isso custa uns ${moedaCurta(18000)} por ano, do seu bolso.`,
    intencoes: [
      { id: 'pagar', texto: 'Contratar o preparador', dica: 'Dinheiro agora; corpo melhor depois — talvez.', risco: 0.35, fatores: v => [disciplina(v), F('caixa', v.financas.conta >= 18000 ? 0.1 : -0.3)], desfechos: D('O corpo respondeu: a temporada seguinte foi a melhor fisicamente.', 'Mais fôlego no terceiro set.', 'Pouca diferença por enquanto.', 'O preparador e o treinador não se entenderam.', { otimo: { dinheiro: -18000, extra: v => { v.corpo.forma = clamp(v.corpo.forma + 6); } }, bom: { dinheiro: -18000, extra: v => { v.corpo.forma = clamp(v.corpo.forma + 3); } }, ruim: { dinheiro: -18000 }, pessimo: { dinheiro: -18000 } }) },
      { id: 'seguir', texto: 'Seguir como está', dica: 'A conta fecha; o salto, talvez não.', risco: 0.1, fatores: () => [], desfechos: D('Seguiu bem assim mesmo.', 'Nada mudou.', 'O cansaço apareceu nos torneios longos.', 'Perdeu jogos no terceiro set por falta de perna.', { otimo: { nome: 0 }, bom: { nome: 0 } }) },
      { id: 'trocar', texto: 'Trocar de treinador', dica: 'Um olhar novo — ou um ano perdido.', risco: 0.55, fatores: v => [leitura(v), social(v)], desfechos: D('O treinador novo mudou o seu saque. O ranking agradeceu.', 'A troca deu um gás.', 'A adaptação levou a temporada inteira.', 'Brigou com o novo em três meses.', { otimo: { extra: v => { const f = v.caminhos.frentes.tenis; if (f) f.habilidade = clamp(f.habilidade + 1.5); } } }, { otimo: 'Trocou de treinador no meio da carreira — e o jogo mudou de patamar.' }) }
    ]
  },
  {
    id: 'ten_dor', trajetoria: 'tenis', peso: () => 0.8,
    cabe: v => esporteDe(v, 'tenis') && idade(v) >= 22,
    // VIDA 12.9: a véspera é de uma fase que o tenista alcança; a fase entra no ano (só a vitória leva à seguinte).
    contexto: v => { const fase = faseTenisPlausivel(v, 'semifinal'); return { fase, faseTenis: fase, vence: 'otimo', semJogo: 'abandonar' }; },
    titulo: 'A dor no ombro',
    texto: (_v, d) => `Na véspera de um jogo ${d.fase === 'semifinal' || d.fase === undefined ? 'de semifinal' : d.fase === 'final' ? 'de final' : String(d.fase).startsWith('quartas') ? 'de quartas de final' : `de ${d.fase}`}, o ombro do saque dói ao levantar o braço. O fisioterapeuta faz uma cara que você conhece.`,
    intencoes: [
      { id: 'jogar', texto: 'Jogar assim mesmo', dica: 'Os pontos do ranking estão ali. O ombro também.', risco: 0.6, fatores: v => [F('corpo', (v.corpo.saude - 60) / 70), coragem(v)], desfechos: { otimo: { texto: 'Jogou no sacrifício e ganhou. O ombro aguentou.', efeitos: { nome: 2, estresse: 4 } }, bom: { texto: 'Perdeu, mas competiu. O ombro aguentou.', efeitos: { estresse: 3 } }, ruim: { texto: 'Abandonou no segundo set.', efeitos: { nome: -1, estresse: 4 } }, pessimo: { texto: 'O ombro não aguentou: lesão de verdade, meses fora.', efeitos: { nome: -2, estresse: 8, extra: v => { lesionar(v, rngParaLesao(v), 2, 'profissional'); } }, memoria: (_v, d) => `Jogou machucado ${naFaseTenis(String(d.fase ?? 'semifinal'))} de um torneio e saiu com uma lesão que custou meses.` } } },
      { id: 'abandonar', texto: 'Não jogar e tratar', dica: 'Perde os pontos; ganha o ombro.', risco: 0.1, fatores: () => [], desfechos: D('O tratamento resolveu em duas semanas.', 'Voltou no torneio seguinte.', 'Os pontos do jogo ficaram pelo caminho.', 'Os pontos do jogo ficaram pelo caminho — e o ombro ainda demorou a responder.', { otimo: { nome: 0, estresse: -2 }, bom: { nome: 0 }, ruim: { nome: -1 }, pessimo: { nome: -2 } }) },
      { id: 'adaptar', texto: 'Jogar mudando o saque', dica: 'Menos força, mais colocação.', risco: 0.4, fatores: v => [leitura(v), tecnicaEsp(v)], desfechos: D('O saque colocado funcionou: ganhou sem forçar o ombro.', 'Perdeu em três sets apertados, sem piorar o ombro.', 'O saque fraco virou alvo.', 'Forçou mesmo assim no fim e piorou a dor.') }
    ]
  },
  {
    id: 'atl_final', trajetoria: 'atleta', peso: () => 2,
    // VIDA 12.9: só quem se classificou para a final (a força do ano decide; `esportes129`) — e o lugar que a final der é
    // a colocação da temporada em curso: o ouro é título no palmarés; fora do pódio, nunca.
    cabe: v => esporteDe(v, 'atleta') && individualEsp(v) && classificadoParaFinalNacional(v),
    titulo: 'A final',
    // A final da SUA prova (ou da sua categoria): a natação tem raia, o salto tem tentativas, a luta tem chave.
    texto: v => {
      const d = v.caminhos.esporte!.modalidade;
      if (d === 'lutas') return `Final do campeonato nacional, categoria ${categoriaDeLuta(v)}. Do outro lado, alguém que já venceu você uma vez.`;
      const p = provaDe(v, d);
      const da = !p ? '' : /^\d/.test(p.nome) ? ` dos ${p.nome}` : p.nome === 'maratona' ? ' da maratona' : ` do ${p.nome}`;
      if (d === 'natacao') return `Final${da} do campeonato nacional, raia quatro. O adversário da raia cinco é o favorito.`;
      if (p?.unidade === 'm') return `Final${da} do campeonato nacional. Três tentativas para ficar entre os oito, mais três para a medalha — e a comissão da seleção na arquibancada.`;
      return `Final${da} do campeonato nacional. Oito atletas, uma pista, o estádio quase vazio — e a comissão da seleção na arquibancada.`;
    },
    intencoes: v => {
      const d = v.caminhos.esporte!.modalidade;
      const forte = d === 'lutas' ? 'Partir para cima desde o primeiro segundo' : 'Sair forte desde o começo';
      const guardar = d === 'lutas' ? 'Esperar o erro e contra-atacar' : 'Guardar para o fim';
      return [
        { id: 'forte', texto: forte, dica: 'Se o corpo aguentar, ninguém alcança.', risco: 0.6, fatores: v2 => [tecnicaEsp(v2), F('fôlego', (v2.corpo.forma - 70) / 50), coragem(v2)], desfechos: { otimo: { texto: 'Ninguém acompanhou. O ouro veio com folga.', efeitos: { nome: 3, humor: 5, noto: 1, extra: v3 => registrarFinalNacional(v3, 1) }, memoria: `Venceu uma final nacional de ${NOME_MOD[d] ?? d} saindo na frente desde o começo.` }, bom: { texto: 'Liderou quase tudo; terminou com a prata.', efeitos: { nome: 1, extra: v3 => registrarFinalNacional(v3, 2) } }, ruim: { texto: 'O corpo cobrou no fim: fora do pódio.', efeitos: { estresse: 3, extra: v3 => registrarFinalNacional(v3, 5) } }, pessimo: { texto: 'Quebrou no meio. Último lugar.', efeitos: { nome: -2, estresse: 6, extra: v3 => registrarFinalNacional(v3, 8) } } } },
        { id: 'guardar', texto: guardar, dica: 'Pede leitura da prova — e sangue frio.', risco: 0.4, fatores: v2 => [leitura(v2), cabeca(v2), tecnicaEsp(v2)], desfechos: { otimo: { texto: 'A arrancada do fim foi a mais bonita da prova. Ouro.', efeitos: { nome: 3, humor: 5, extra: v3 => registrarFinalNacional(v3, 1) } }, bom: { texto: 'Recuperou posições no fim: bronze.', efeitos: { nome: 1, extra: v3 => registrarFinalNacional(v3, 3) } }, ruim: { texto: 'Esperou demais: fora do pódio.', efeitos: { estresse: 3, extra: v3 => registrarFinalNacional(v3, 5) } }, pessimo: { texto: 'Quando foi, já não dava: o último lugar da final.', efeitos: { nome: -1, estresse: 5, extra: v3 => registrarFinalNacional(v3, 8) } } } },
        { id: 'plano', texto: 'Seguir o plano do técnico à risca', dica: 'O plano é bom — se a prova for a que ele imaginou.', risco: 0.15, fatores: v2 => [disciplina(v2), tecnicaEsp(v2)], desfechos: D('O plano encaixou: medalha de prata.', 'Fez o que treinou: bronze.', 'A prova não foi a que o plano imaginava: fora do pódio.', 'Errou a tática no meio e não se recuperou: fora do pódio.', { otimo: { extra: v3 => registrarFinalNacional(v3, 2) }, bom: { extra: v3 => registrarFinalNacional(v3, 3) }, ruim: { extra: v3 => registrarFinalNacional(v3, 5) }, pessimo: { extra: v3 => registrarFinalNacional(v3, 7) } }) }
      ];
    }
  },
  {
    id: 'atl_indice', trajetoria: 'atleta', peso: () => 1,
    cabe: v => esporteDe(v, 'atleta') && individualEsp(v) && (v.caminhos.esporte?.nivel ?? 1) >= 3,
    titulo: 'O índice',
    texto: () => 'Uma competição extra no fim da temporada pode dar o índice para o campeonato mundial. O corpo pede descanso; o técnico diz que a decisão é sua.',
    intencoes: [
      { id: 'ir', texto: 'Ir atrás do índice', dica: 'O índice é o ano. O corpo também.', risco: 0.55, fatores: v => [tecnicaEsp(v), F('corpo', (v.corpo.saude - 60) / 70), cabeca(v)], desfechos: { otimo: { texto: 'Fez o índice na última tentativa. Agora, é esperar a convocação.', efeitos: { nome: 4, humor: 5 }, memoria: 'Conseguiu o índice para o mundial na última competição do ano.' }, bom: { texto: 'Ficou a centésimos do índice — e com a melhor marca da carreira.', efeitos: { nome: 2 } }, ruim: { texto: 'Longe do índice; o cansaço pesou.', efeitos: { estresse: 4 } }, pessimo: { texto: 'Machucou na prova extra.', efeitos: { nome: -1, estresse: 6, extra: v => { lesionar(v, rngParaLesao(v), 1, 'profissional'); } } } } },
      { id: 'descansar', texto: 'Descansar e preparar o ano que vem', dica: 'Sem índice agora; com corpo depois.', risco: 0.1, fatores: () => [], desfechos: D('Voltou na temporada seguinte inteiro e mais rápido.', 'Descansou.', 'Viu o índice ficar com outro.', 'O ano que vem não começou melhor.', { otimo: { nome: 1, extra: v => { v.corpo.forma = clamp(v.corpo.forma + 3); } }, bom: { nome: 0 } }) }
    ]
  },
  {
    id: 'vol_saque', trajetoria: 'atleta', peso: () => 2,
    // O líbero não saca (é a regra): o tie-break dele é outro.
    cabe: v => esporteDe(v, 'atleta') && v.caminhos.esporte?.modalidade === 'volei' && funcaoVolei(v) !== 'libero',
    contexto: (_v, r) => ({ placar: r.pick(['13 a 14', '14 a 14', '12 a 14']) }),
    titulo: 'O saque do tie-break',
    texto: (_v, d) => `Quinto set, ${d.placar}. O técnico olha para o banco e para você. A bola é sua no saque.`,
    intencoes: [
      { id: 'viagem', texto: 'Saque viagem, forçado', dica: 'Ace — ou bola na rede.', risco: 0.65, fatores: (v, d) => [tecnicaEsp(v), cabeca(v, d), coragem(v)], desfechos: { otimo: { texto: 'Ace. E outro. O ginásio desabou.', efeitos: { nome: 3, humor: 5, confianca: 1 }, memoria: 'Virou um quinto set com dois aces seguidos.' }, bom: { texto: 'O passe deles saiu ruim; o bloqueio fez o ponto.', efeitos: { nome: 1 } }, ruim: { texto: 'Bola na rede.', efeitos: { estresse: 3 } }, pessimo: { texto: 'Na rede, no match point. Fim de jogo.', efeitos: { nome: -2, estresse: 6, confianca: -1 } } } },
      { id: 'tatico', texto: 'Saque flutuante no líbero deles', dica: 'Menos força, mais pontaria.', risco: 0.3, fatores: v => [leitura(v), tecnicaEsp(v)], desfechos: D('O líbero errou o passe; o contra-ataque foi seu.', 'O passe deles saiu fora da rede.', 'Passe perfeito deles.', 'Saque fácil, ponto deles.') },
      { id: 'seguro', texto: 'Só colocar a bola em jogo', dica: 'Não erra. Não pressiona.', risco: 0.1, fatores: v => [disciplina(v)], desfechos: D('Rali longo, e o seu bloqueio fechou o jogo.', 'O rali seguiu.', 'Eles atacaram de primeira.', 'Ponto deles no contra-ataque.', { otimo: { nome: 1 }, bom: { nome: 0 } }) }
    ]
  },
  {
    id: 'vol_passe', trajetoria: 'atleta', peso: () => 2,
    cabe: v => esporteDe(v, 'atleta') && v.caminhos.esporte?.modalidade === 'volei' && funcaoVolei(v) === 'libero',
    titulo: 'O passe',
    texto: () => 'O sacador deles mira você desde o primeiro set: saque viagem, o mais forte da liga. O técnico pede para você pegar a zona do ponteiro também.',
    intencoes: [
      { id: 'tudo', texto: 'Cobrir a quadra inteira', dica: 'Se der certo, o ataque de vocês joga solto.', risco: 0.55, fatores: v => [tecnicaEsp(v), F('fôlego', (v.corpo.forma - 70) / 50)], desfechos: D('Passe na mão do levantador a noite inteira. O sacador deles desistiu de você.', 'Segurou a recepção; dois aces passaram.', 'O saque achou o buraco entre você e o ponteiro.', 'Três aces seguidos em cima de você. O técnico pediu tempo.', { otimo: { nome: 2, humor: 3, confianca: 1 }, ruim: { nome: -1 }, pessimo: { nome: -2, estresse: 3 } }) },
      { id: 'zona', texto: 'Ficar na sua zona e falar com o ponteiro', dica: 'Menos heroísmo, mais combinação.', risco: 0.3, fatores: v => [leitura(v), social(v)], desfechos: D('A recepção combinada fechou a quadra: nenhum ace no jogo.', 'Funcionou quase sempre.', 'O ponteiro errou o que era dele.', 'Os dois ficaram parados na mesma bola.') },
      { id: 'defesa', texto: 'Ceder um pouco no passe e caprichar na defesa', dica: 'O passe fica meia-boca; o contra-ataque ganha.', risco: 0.35, fatores: v => [tecnicaEsp(v), coragem(v)], desfechos: D('Defendeu o impossível no ponto do set. A torcida levantou.', 'Duas defesas boas; o passe sofreu.', 'O passe ruim virou ponto deles.', 'Nem passe, nem defesa: noite ruim.') }
    ]
  },
  {
    id: 'vol_levantamento', trajetoria: 'atleta', peso: () => 2,
    cabe: v => esporteDe(v, 'atleta') && v.caminhos.esporte?.modalidade === 'volei' && funcaoVolei(v) === 'levantador',
    contexto: (_v, r) => ({ placar: r.pick(['23 a 24', '24 a 24', '13 a 14']) }),
    titulo: 'A bola da decisão',
    texto: (_v, d) => `${d.placar}, passe perfeito na sua mão. O oposto pede a bola; o central está sozinho no meio; o bloqueio deles já sabe para onde ela costuma ir.`,
    intencoes: [
      { id: 'oposto', texto: 'Dar para o oposto, que pediu', dica: 'A bola de segurança — que o bloqueio também espera.', risco: 0.4, fatores: v => [tecnicaEsp(v), cabeca(v)], desfechos: D('O oposto passou pelo triplo. Ponto.', 'Explorou o bloqueio; ponto.', 'Bloqueado.', 'Bloqueio simples, bola no chão do seu lado.') },
      { id: 'central', texto: 'Surpreender com a china pelo meio', dica: 'Se o bloqueio cair no oposto, o central entra sozinho.', risco: 0.55, fatores: v => [leitura(v), tecnicaEsp(v), coragem(v)], desfechos: D('O bloqueio foi no oposto; a china caiu no meio. Ninguém tocou.', 'Ponto pelo meio.', 'O central chegou atrasado.', 'Bola longe do central: erro seu.', { otimo: { nome: 3, humor: 4, confianca: 1 } }) },
      { id: 'segunda', texto: 'Largar de segunda', dica: 'Ninguém espera o levantador atacar — às vezes.', risco: 0.65, fatores: v => [leitura(v), coragem(v)], desfechos: D('A largada de segunda caiu no meio da quadra deles. O ginásio não acreditou.', 'Deu certo, por pouco.', 'O líbero deles leu.', 'Bloqueada na cara.', { otimo: { nome: 3, humor: 5 }, pessimo: { nome: -1, estresse: 2 } }) }
    ]
  }
];

/* A final nacional decidida no momento entra na temporada pelo lugar: `esportes129.registrarFinalNacional` (VIDA 12.9). */

/** Um sorteio estável para a lesão que um desfecho causa (o desfecho já foi sorteado; a gravidade é dele). */
const rngParaLesao = (v: Vida): Rng => rngDe(v.id, 'lesao_situacao', v.t);

/* ------------------------------------------------------------ Farda */

const conceito = (v: Vida) => F('conceito', ((v.trabalho.atual?.desempenho ?? 50) - 55) / 80);
const naFarda = (v: Vida) => trajetoriaDeSituacao(v) === 'militar';

/** Seis meses fora de casa: quem vive a dois sente, qualquer que seja o resultado do curso. */
function longeDeCasa(v: Vida): void {
  const k = Object.keys(v.vinculos).find(x => v.vinculos[x].romance && ['namoro', 'morando_junto', 'casamento'].includes(v.vinculos[x].romance!.estagio));
  if (k) v.vinculos[k].tensao = clamp(v.vinculos[k].tensao + 5);
}

const MODELOS_MILITAR: ModeloSituacao[] = [
  { id: 'mil_apoio', trajetoria: 'militar', peso: () => 1.2, cabe: v => naFarda(v),
    contexto: (_v, r) => ({ ocorrencia: r.pick(['uma enchente', 'um deslizamento de encosta', 'uma seca que deixou cidades sem água']) }),
    titulo: 'A operação de apoio', texto: (_v, d) => `Uma operação de apoio a uma região atingida por ${d.ocorrencia}: você responde por uma equipe pequena, numa área que ninguém mapeou direito.`,
    intencoes: [
      { id: 'plano', texto: 'Seguir à risca o plano da operação', dica: 'Seguro e previsível — se o plano couber no terreno.', risco: 0.15, fatores: v => [disciplina(v), competencia(v), conceito(v)], desfechos: D('O plano coube no terreno. A equipe trabalhou sem um acidente.', 'Cumpriu a missão no prazo.', 'O plano não previa a ponte caída: um dia perdido.', 'A equipe ficou parada esperando ordem enquanto a água subia.', { otimo: { clima: 4 }, pessimo: { clima: -4 } }) },
      { id: 'adaptar', texto: 'Adaptar o plano ao que está vendo', dica: 'Pode salvar o dia — e você responde pela decisão.', risco: 0.5, fatores: v => [leitura(v), coragem(v), lideranca(v)], desfechos: D('A rota que você escolheu chegou antes a uma comunidade isolada. Saiu um elogio em boletim.', 'A adaptação funcionou.', 'Deu mais trabalho que o plano.', 'A decisão foi contestada pelo comando: o relatório ficou com o seu nome.', { otimo: { clima: 6, extra: v => { v.fatos['mil_elogios'] = (v.fatos['mil_elogios'] ?? 0) + 1; marcar(v, 'conquista', 'Elogio em boletim por uma operação de apoio a uma região atingida.', 2, { trilha: 'militar' }); } }, pessimo: { clima: -8 } }, { otimo: 'Recebeu um elogio em boletim pela atuação numa operação de apoio a uma região atingida.' }) },
      { id: 'reforco', texto: 'Pedir reforço e esperar', dica: 'Ninguém se arrisca. O tempo, sim.', risco: 0.2, fatores: v => [clima(v), disciplina(v)], desfechos: D('O reforço chegou rápido e a operação andou.', 'O reforço veio.', 'O reforço demorou.', 'Esperar custou caro para quem esperava ajuda.', { otimo: { nome: 0 }, bom: { nome: 0 } }) }
    ] },
  { id: 'mil_subordinado', trajetoria: 'militar', peso: () => 1, cabe: v => naFarda(v) && v.caminhos.militar?.quadro !== 'temporario' && idade(v) >= 24,
    titulo: 'Um soldado da equipe', texto: () => 'Um soldado da sua equipe chegou atrasado pela terceira vez no mês. Em particular, conta que a mãe está doente e sozinha.',
    intencoes: [
      { id: 'regulamento', texto: 'Aplicar o regulamento', dica: 'Correto. Frio.', risco: 0.2, fatores: v => [disciplina(v), conceito(v)], desfechos: D('Ele cumpriu a punição e passou a chegar na hora. Depois agradeceu a clareza.', 'O caso seguiu o regulamento.', 'Ele cumpriu, ressentido.', 'Ele pediu baixa; o resto da equipe ficou mais calado.') },
      { id: 'encaminhar', texto: 'Conversar e encaminhar à assistência social da unidade', dica: 'Leva tempo. Pode resolver de verdade.', risco: 0.3, fatores: v => [social(v), lideranca(v)], desfechos: D('A assistência ajustou a escala dele e ajudou com a mãe. Ele virou o mais leal da equipe.', 'A escala dele mudou.', 'A papelada demorou.', 'O comando achou que você estava passando a mão.', { otimo: { clima: 4 }, pessimo: { clima: -5 } }, { otimo: 'Ajudou um soldado em crise familiar sem largar o regulamento — e ganhou a equipe.' }) },
      { id: 'acobertar', texto: 'Acobertar a falta', dica: 'Resolve hoje. Pode aparecer na inspeção.', risco: 0.6, fatores: v => [coragem(v), F('sorte', 0)], desfechos: D('Ninguém soube; ele resolveu a vida em casa.', 'Passou.', 'O sargento desconfiou.', 'A falta apareceu na inspeção — e o seu nome junto.', { pessimo: { clima: -10 } }) }
    ] },
  { id: 'mil_curso', trajetoria: 'militar', peso: () => 0.8, cabe: v => naFarda(v) && idade(v) <= 46,
    titulo: 'Um curso longe', texto: v => `Abriu uma vaga num curso de especialização ${v.caminhos.militar?.forca === 'marinha' ? 'numa base no litoral' : 'noutra cidade'}: seis meses fora de casa. Conta para a carreira.`,
    intencoes: [
      { id: 'ir', texto: 'Ir', dica: 'Seis meses longe; o currículo agradece.', risco: 0.35, fatores: v => [disciplina(v), F('cabeça', -(v.mente.estresse - 45) / 110)], desfechos: D('Terminou entre os primeiros da turma. O conceito subiu.', 'Concluiu o curso.', 'Concluiu, cansado e com saudade.', 'Não acompanhou a turma e saiu no meio.', { otimo: { clima: 4, extra: longeDeCasa }, bom: { extra: longeDeCasa }, ruim: { extra: longeDeCasa }, pessimo: { extra: longeDeCasa } }, { otimo: 'Terminou um curso de especialização militar entre os primeiros da turma.' }) },
      { id: 'recusar', texto: 'Recusar por causa da família', dica: 'A família fica perto; a vaga vai para outro.', risco: 0.1, fatores: () => [], desfechos: D('Ficou, e ninguém cobrou nada.', 'Outro foi.', 'O comando anotou.', 'O comando anotou a recusa — e lembrou dela na avaliação do ano.', { otimo: { nome: 0, humor: 3 }, bom: { nome: 0, humor: 2 }, ruim: { clima: -2 }, pessimo: { clima: -5 } }) }
    ] }
];

/* ------------------------------------------------------------ Mandato */

const pol = (v: Vida) => v.caminhos.politica!;
const experienciaPolitica = (v: Vida) => { const anos = (pol(v).historico.filter(h => h.resultado === 'concluiu').length * 4) + ((v.t - (pol(v).mandato?.tInicio ?? v.t)) / 12); return F('experiência política', Math.min(12, anos) / 12 - 0.35); };
const capital = (v: Vida) => F('capital político', (pol(v).reputacao - 40) / 120);
const base = (v: Vida) => F('base de apoio', (pol(v).apoio - 40) / 120);
const desgasteF = (v: Vida) => F('desgaste', -pol(v).desgaste / 150);
const noMandato = (v: Vida) => trajetoriaDeSituacao(v) === 'politica' && !!v.caminhos.politica?.mandato;
/** O projeto recolhido na hora certa: os votos que faltavam foram contados (vale por dois anos). */
const votosContados = (v: Vida) => F('votos contados', v.fatos['pol_votos'] !== undefined && v.t - v.fatos['pol_votos'] <= 24 ? 0.3 : 0);

const MODELOS_POLITICA: ModeloSituacao[] = [
  { id: 'pol_audiencia', trajetoria: 'politica', peso: () => 1.2, cabe: v => noMandato(v),
    titulo: 'A audiência pública', texto: v => `Audiência pública sobre ${pol(v).prioridade ? NOME_PRIORIDADE[pol(v).prioridade!].toLowerCase() : 'o orçamento do ano'}: auditório cheio, e um grupo organizado chegou para vaiar.`,
    intencoes: [
      { id: 'ouvir', texto: 'Ouvir tudo e responder ponto a ponto', dica: 'Longo. Quem fica até o fim lembra.', risco: 0.3, fatores: v => [social(v), cabeca(v), experienciaPolitica(v)], desfechos: D('Ficou até a última pergunta. Na saída, até quem vaiou apertou a sua mão.', 'A audiência terminou sem incidente.', 'A vaia abafou as respostas.', 'Uma frase sua, fora de contexto, virou vídeo.', { otimo: { apoio: 4 }, pessimo: { imagem: 'polemica', desgaste: 4 } }, { otimo: 'Numa audiência pública tensa, ouviu até a última pergunta — e saiu maior do que entrou.' }) },
      { id: 'numeros', texto: 'Apresentar os números da gestão', dica: 'Convence quem quer ser convencido.', risco: 0.2, fatores: v => [disciplina(v), leitura(v), capital(v)], desfechos: D('Os números falaram: a imprensa reproduziu os gráficos.', 'Apresentação correta, plateia fria.', 'Ninguém quis saber de gráfico.', 'Um número errado na apresentação virou manchete.', { pessimo: { desgaste: 5 } }) },
      { id: 'ceder', texto: 'Ceder a uma reivindicação no microfone', dica: 'Aplauso hoje; conta depois.', risco: 0.6, fatores: v => [base(v), leitura(v), desgasteF(v)], desfechos: D('A promessa era possível — e foi cumprida no mesmo ano.', 'Aplausos; a conta ficou para depois.', 'A promessa não cabia no orçamento.', 'A promessa não cumprida voltou na campanha seguinte.', { otimo: { apoio: 6, extra: v => { const m = pol(v).mandato; if (m) m.feito += 1; } }, bom: { apoio: 2, desgaste: 2 }, ruim: { desgaste: 4 }, pessimo: { desgaste: 8 } }) }
    ] },
  { id: 'pol_projeto', trajetoria: 'politica', peso: () => 1, cabe: v => noMandato(v) && !!pol(v).prioridade,
    titulo: 'O projeto travado', texto: v => `O seu projeto de ${NOME_PRIORIDADE[pol(v).prioridade!].toLowerCase()} está parado na comissão há meses. Dá para negociar, levar a voto como está ou recolher e esperar.`,
    intencoes: [
      { id: 'negociar', texto: 'Negociar uma emenda com a oposição', dica: 'O projeto muda; a chance de passar sobe.', risco: 0.35, fatores: v => [social(v), base(v), experienciaPolitica(v), votosContados(v)], desfechos: D('Aprovado com votos da oposição. O projeto saiu menor — e saiu.', 'Andou na comissão.', 'A oposição pediu demais.', 'O seu próprio grupo achou que você cedeu demais.', { otimo: { apoio: 2, extra: v => { const m = pol(v).mandato; if (m) m.feito += 2; registrarNoMandato(v, `${anoDe(v.t)} · aprovou o projeto de ${NOME_PRIORIDADE[pol(v).prioridade!].toLowerCase()} negociando com a oposição`); } }, pessimo: { apoio: -5 } }, { otimo: 'Aprovou o seu projeto prioritário negociando com a oposição.' }) },
      { id: 'votar', texto: 'Levar a voto como está', dica: 'Ou passa inteiro, ou cai.', risco: 0.65, fatores: v => [base(v), capital(v), desgasteF(v), votosContados(v)], desfechos: D('Passou inteiro, por dois votos.', 'Passou com mudanças de última hora.', 'Derrotado no plenário.', 'Derrotado — e a oposição comemorou na tribuna.', { otimo: { extra: v => { const m = pol(v).mandato; if (m) m.feito += 3; registrarNoMandato(v, `${anoDe(v.t)} · aprovou o projeto de ${NOME_PRIORIDADE[pol(v).prioridade!].toLowerCase()} como queria`); } }, ruim: { desgaste: 3 }, pessimo: { desgaste: 6 } }) },
      { id: 'recolher', texto: 'Recolher e reapresentar depois', dica: 'Nada se perde. Nada se ganha.', risco: 0.1, fatores: () => [], desfechos: D('O tempo jogou a favor: os votos que faltavam foram contados, e a próxima vez será outra.', 'O projeto voltou para a gaveta.', 'A imprensa chamou de recuo.', 'O tema saiu da pauta de vez.', { otimo: { nome: 1, extra: v => { v.fatos['pol_votos'] = v.t; } }, bom: { nome: 0 } }) }
    ] },
  { id: 'pol_entrevista', trajetoria: 'politica', peso: () => 1, cabe: v => noMandato(v),
    titulo: 'Ao vivo', texto: () => 'Numa entrevista ao vivo, a jornalista pergunta um número que você não sabe de cabeça.',
    intencoes: v => {
      // A fama não é vitória: amplia. Quem é muito conhecido tem mais gente assistindo — para o bem e para o mal.
      const amplia = clamp((v.notoriedade?.valor ?? 0) / 250, 0, 0.3);
      return [
        { id: 'admitir', texto: 'Admitir que não sabe e prometer o dado', dica: 'Honesto. Pode parecer despreparo.', risco: 0.15 + amplia / 2, fatores: v2 => [social(v2), capital(v2)], desfechos: D('A resposta honesta virou elogio nos comentários.', 'Passou.', 'Chamaram de despreparo.', 'O corte do "não sei" rodou o dia inteiro.', { pessimo: { desgaste: 4 } }) },
        { id: 'arriscar', texto: 'Arriscar um número', dica: 'Se acertar, ninguém lembra. Se errar...', risco: 0.55 + amplia, fatores: v2 => [leitura(v2), F('cabeça', (v2.mente.cognicao - 55) / 90)], desfechos: D('O número estava certo — e você ainda explicou o contexto.', 'Chegou perto.', 'O número estava errado; a correção saiu no dia seguinte.', 'O número errado virou checagem de fatos e meme.', { pessimo: { imagem: 'polemica', desgaste: 6 } }) },
        { id: 'mudar', texto: 'Mudar de assunto', dica: 'Funciona com quem não presta atenção.', risco: 0.4 + amplia / 2, fatores: v2 => [social(v2), experienciaPolitica(v2)], desfechos: D('A transição foi natural; a entrevista seguiu nas suas propostas.', 'Ninguém reparou.', 'A jornalista repetiu a pergunta.', '"O político que fugiu da pergunta."', { pessimo: { desgaste: 4 } }) }
      ];
    } }
];

/* ------------------------------------------------------------ Campo */

const ru = (v: Vida) => v.caminhos.rural!;
const noCampo = (v: Vida) => trajetoriaDeSituacao(v) === 'rural';
const anosNoCampo = (v: Vida) => F('anos de lida', Math.min(15, (v.t - ru(v).tInicio) / 12) / 20 - 0.2);
const caixa = (v: Vida, quanto: number) => F('caixa', v.financas.conta >= noCustoDaqui(v, quanto) ? 0.15 : -0.3);
/** REWORK 10.6 · P8: um valor de referência no custo de vida de onde se vive. */
/** VIDA 27 · §4: quanto vale a safra que está para vender: a lavoura das propriedades do Campo (a conta do fechamento)
 *  ou, sem propriedade, a produção do ano de quem vive dela (a renda do ofício). */
function valorDaSafra(v: Vida): { modo: '18' | 'renda'; valor: number } {
  const v18 = safrasAVenda18(v).reduce((x, s) => x + s.valor, 0);
  if (v18 > 0) return { modo: '18', valor: v18 };
  return { modo: 'renda', valor: Math.round((v.trabalho.atual?.salario ?? 0) * 12) };
}
const temPropriedade18 = (v: Vida) => v.financas.bens.some(b => b.tipo === 'imovel' && !!b.rural) || !!v.rural18?.arrendadas?.length;
const noCustoDaqui = (v: Vida, x: number) => Math.round(x * economiaLocal(v.moradia.municipioId).custo / 10) * 10;

const MODELOS_RURAL: ModeloSituacao[] = [
  // VIDA 27 · §4: a venda é de verdade — o valor sai da lavoura (a mesma conta do fechamento do ano, nas propriedades
  // do Campo) ou, sem propriedade, da renda do ano de quem produz; todo desfecho diz por quanto vendeu. Antes, valores
  // fixos (R$ 1.500 a 9.000) e "vender ao atravessador" com desfecho ruim não pagava nada: a safra sumia sem venda.
  { id: 'rur_venda', trajetoria: 'rural', peso: () => 1.2, cabe: v => noCampo(v) && (safrasAVenda18(v).length > 0 || ru(v).cultura === 'leite' || !temPropriedade18(v)),
    titulo: 'A hora de vender', texto: v => `A ${ru(v).cultura === 'leite' ? 'produção do mês' : 'safra'} está pronta${valorDaSafra(v).modo === '18' ? ` — vale uns ${moedaCurta(valorDaSafra(v).valor)} ao preço do dia` : ''}. O atravessador oferece pagamento à vista, abaixo do preço. Esperar pode render mais — ou o preço cair.`,
    intencoes: v => {
      const venda = (fator: number, comprador: string, frase: string): Efeitos & { texto: string } => {
        const { modo, valor } = valorDaSafra(v);
        const recebe = Math.round(valor * fator / 100) * 100;
        const dif = recebe - valor;
        const quanto = modo === '18'
          ? `Vendeu ${comprador} por ${moedaCurta(recebe)} — entrou na conta.`
          : `Vendeu ${comprador}: ${moedaCurta(recebe)} pela produção do ano (a renda que cai mês a mês), ${dif >= 0 ? `${moedaCurta(dif)} acima` : `${moedaCurta(-dif)} abaixo`} do preço do dia.`;
        return { texto: `${frase} ${quanto}`, extra: (w: Vida) => { if (valorDaSafra(w).modo === '18') venderSafras18(w, fator, comprador); else w.financas.conta += Math.round(valorDaSafra(w).valor * (fator - 1) / 100) * 100; } };
      };
      const Dv = (op: Record<Desfecho, ReturnType<typeof venda>>, mem: Partial<Record<Desfecho, string>> = {}) => {
        const d = D(op.otimo.texto, op.bom.texto, op.ruim.texto, op.pessimo.texto, { otimo: { extra: op.otimo.extra }, bom: { extra: op.bom.extra }, ruim: { extra: op.ruim.extra }, pessimo: { extra: op.pessimo.extra } }, mem);
        return d;
      };
      return [
        { id: 'vista', texto: 'Vender agora ao atravessador', dica: 'Dinheiro certo, menor (uns 8% abaixo do preço).', risco: 0.1, fatores: () => [],
          desfechos: Dv({ otimo: venda(0.96, 'ao atravessador', 'O preço caiu na semana seguinte: vender cedo foi o certo.'), bom: venda(0.92, 'ao atravessador', 'Vendeu, sem surpresa.'), ruim: venda(0.9, 'ao atravessador', 'O preço subiu depois.'), pessimo: venda(0.86, 'ao atravessador', 'O preço subiu muito depois; o atravessador ganhou a sua margem.') }) },
        { id: 'esperar', texto: 'Guardar e esperar o preço', dica: 'Pede caixa para aguentar e um pouco de sorte.', risco: 0.6, fatores: v2 => [leitura(v2), caixa(v2, 8000), anosNoCampo(v2)],
          desfechos: Dv({ otimo: venda(1.15, 'no pico do preço', 'O preço subiu bem: o ano fechou no azul.'), bom: venda(1.05, 'um pouco melhor', 'Valeu a espera, por pouco.'), ruim: venda(0.94, 'depois de esperar', 'O preço não se mexeu, e o produto perdeu qualidade.'), pessimo: venda(0.82, 'com o preço no chão', 'O preço desabou: vendeu abaixo do que o atravessador ofereceu.') }, { otimo: 'Segurou a safra esperando o preço — e o ano pagou os anteriores.' }) },
        ...(ru(v).cooperativa ? [{ id: 'coop', texto: 'Vender pela cooperativa', dica: 'Preço médio, sem susto.', risco: 0.2, fatores: (v2: Vida) => [anosNoCampo(v2)],
          desfechos: Dv({ otimo: venda(1.05, 'pela cooperativa', 'A cooperativa fechou contrato com um comprador grande: preço bom.'), bom: venda(1, 'pela cooperativa', 'Preço justo, pago em dia.'), ruim: venda(0.98, 'pela cooperativa', 'O pagamento atrasou um mês.'), pessimo: venda(0.95, 'pela cooperativa', 'A cooperativa passou por uma crise e pagou parcelado.') }) }] : [])
      ];
    } },
  { id: 'rur_maquina', trajetoria: 'rural', peso: () => 0.8, cabe: v => noCampo(v) && v.t - ru(v).tInicio >= 24,
    titulo: 'A máquina', texto: () => 'Um vendedor oferece financiar uma máquina nova: dobra o que se planta e tira um peso das costas — parcela por cinco anos.',
    intencoes: [
      { id: 'financiar', texto: 'Financiar a máquina nova', dica: 'Produz mais. A parcela não espera a chuva.', risco: 0.55, fatores: v => [anosNoCampo(v), F('safras', ru(v).anosRuins ? -0.2 : 0.1), leitura(v)], desfechos: D('A máquina pagou a si mesma em três safras.', 'Rendeu; a parcela pesa, mas fecha.', 'Um ano ruim, e a parcela apertou tudo.', 'Duas safras ruins e a parcela atrasada: o banco ligou.', { otimo: { nome: 4, dinheiro: -8000 }, bom: { nome: 2, dinheiro: -8000 }, ruim: { dinheiro: -12000 }, pessimo: { dinheiro: -20000, estresse: 8 } }, { otimo: 'Comprou a primeira máquina nova do sítio — e ela se pagou.' }) },
      { id: 'usado', texto: 'Comprar uma usada, à vista', dica: 'Menos dívida, mais oficina.', risco: 0.3, fatores: v => [caixa(v, 12000), leitura(v)], desfechos: D('A usada era boa: anos de serviço.', 'Funciona, com remendo.', 'Quebrou na colheita.', 'Comprou um problema.', { otimo: { nome: 2, dinheiro: -12000 }, bom: { nome: 1, dinheiro: -12000 }, ruim: { dinheiro: -15000 }, pessimo: { dinheiro: -16000 } }) },
      { id: 'seguir', texto: 'Seguir com o que tem', dica: 'Sem dívida, sem salto.', risco: 0.1, fatores: () => [], desfechos: D('O vizinho que financiou quebrou; você não.', 'Seguiu.', 'O vizinho com máquina nova colheu o dobro.', 'A máquina velha parou de vez.', { otimo: { nome: 0 }, bom: { nome: 0 } }) }
    ] },
  { id: 'rur_estiagem', trajetoria: 'rural', peso: () => 1.5, cabe: v => noCampo(v) && ru(v).ultimaSafra === 'ruim',
    titulo: 'A estiagem', texto: v => (ru(v).cultura === 'leite' ? 'A estiagem continua. O pasto secou, o gado emagrece, o poço baixou.' : 'A estiagem continua. A lavoura murcha, e a previsão não traz chuva para as próximas semanas.'),
    intencoes: [
      { id: 'vender', texto: 'Vender parte agora, antes de perder', dica: 'Perde menos. Recomeça menor.', risco: 0.2, fatores: v => [leitura(v), anosNoCampo(v)], desfechos: D('Vendeu na hora certa: o preço desabou na semana seguinte.', 'Perdeu menos do que os vizinhos.', 'Vendeu barato.', 'Vendeu barato — e a chuva veio no mês seguinte.', { otimo: { dinheiro: 3000 }, ruim: { dinheiro: -2000 }, pessimo: { dinheiro: -5000 } }) },
      { id: 'poco', texto: 'Furar um poço mais fundo', dica: 'Caro. Se achar água, salva este ano e os próximos.', risco: 0.5, fatores: v => [caixa(v, 15000), F('sorte', 0)], desfechos: D('Água boa a sessenta metros. O sítio nunca mais secou igual.', 'Achou água, pouca.', 'O poço deu pouca água pelo preço.', 'Poço seco. O dinheiro foi junto.', { otimo: { dinheiro: -15000, nome: 4 }, bom: { dinheiro: -15000, nome: 2 }, ruim: { dinheiro: -15000 }, pessimo: { dinheiro: -15000, estresse: 8 } }, { otimo: 'Furou o poço que acabou com as estiagens no sítio.' }) },
      { id: 'esperar', texto: 'Esperar a chuva', dica: 'Às vezes ela vem.', risco: 0.6, fatores: () => [F('sorte', 0)], desfechos: D('Choveu na semana seguinte. Salvou a maior parte.', 'Choveu tarde, mas choveu.', 'A chuva não veio a tempo.', 'Perdeu quase tudo.', { otimo: { nome: 1 }, ruim: { dinheiro: -4000 }, pessimo: { dinheiro: -9000, estresse: 8 } }) }
    ] }
];

/* ------------------------------------------------------------ Universidade */

const naUni = (v: Vida) => trajetoriaDeSituacao(v) === 'universidade';
const desempenhoCurso = (v: Vida) => F('desempenho no curso', ((v.educacao.matricula?.desempenho ?? 55) - 55) / 70);
const colegaDaFaculdade = (v: Vida) => Object.values(v.vinculos).find(x => x.convivio.includes('faculdade') && v.pessoas[x.pessoaId]?.vivo && !x.romance);

const MODELOS_UNIVERSIDADE: ModeloSituacao[] = [
  { id: 'uni_grupo', trajetoria: 'universidade', peso: () => 1, cabe: v => naUni(v),
    titulo: 'O trabalho em grupo', texto: () => 'O trabalho em grupo vale metade da nota do semestre, e dois colegas não fizeram nada até a véspera.',
    intencoes: [
      { id: 'sozinho', texto: 'Fazer a parte deles', dica: 'A nota sai. A noite, não.', risco: 0.2, fatores: v => [disciplina(v), desempenhoCurso(v)], desfechos: D('Nota máxima — e o professor percebeu de quem era o trabalho.', 'Entregue, nota boa.', 'Entregue, nota mediana e uma madrugada perdida.', 'Entregou mal feito e ficou com a nota que todos tiveram.', { ruim: { estresse: 5 }, pessimo: { estresse: 7 } }) },
      { id: 'conversar', texto: 'Chamar o grupo para conversar', dica: 'Pode reorganizar tudo — ou virar briga.', risco: 0.35, fatores: v => [social(v), lideranca(v)], desfechos: D('A conversa reorganizou o grupo; um deles virou amigo.', 'Cada um fez um pedaço.', 'Ninguém mudou nada.', 'Virou briga no grupo da turma.', { otimo: { extra: v => { const c = colegaDaFaculdade(v); if (c) c.proximidade = clamp(c.proximidade + 8); } }, pessimo: { extra: v => { const c = colegaDaFaculdade(v); if (c) c.proximidade = clamp(c.proximidade - 8); } } }) },
      { id: 'professor', texto: 'Falar com o professor', dica: 'Justo. Nem todo mundo vê assim.', risco: 0.45, fatores: v => [coragem(v), desempenhoCurso(v)], desfechos: D('O professor dividiu as notas pelo que cada um fez.', 'O professor deu mais um prazo.', 'O professor disse que grupo é grupo.', 'A turma soube, e o clima azedou.') }
    ] },
  { id: 'uni_semana', trajetoria: 'universidade', peso: () => 1, cabe: v => naUni(v) && idade(v) >= 19,
    titulo: 'A mesma semana', texto: () => 'Na mesma semana: a prova mais difícil do curso e o processo seletivo de um estágio disputado.',
    intencoes: [
      { id: 'prova', texto: 'Priorizar a prova', dica: 'O curso primeiro.', risco: 0.2, fatores: v => [disciplina(v), desempenhoCurso(v)], desfechos: D('A melhor nota da turma.', 'Passou bem.', 'Passou, raspando — e o estágio foi para outro.', 'Mesmo estudando, não passou.') },
      { id: 'estagio', texto: 'Priorizar o estágio', dica: 'Uma porta real — se abrir.', risco: 0.5, fatores: v => [social(v), F('cabeça', -(v.mente.estresse - 45) / 110), desempenhoCurso(v)], desfechos: D('A empresa chamou: a vaga é sua, se quiser.', 'Foi bem na entrevista; ficou na lista.', 'Não passou no estágio, e a prova foi mal.', 'Ficou sem os dois.', { otimo: { extra: v => abrirEstagio(v) }, ruim: { nome: -1 }, pessimo: { nome: -2 } }, { otimo: 'Escolheu o processo seletivo em vez da prova — e ganhou a vaga de estágio.' }) },
      { id: 'ambos', texto: 'Tentar dar conta dos dois', dica: 'Pede cabeça fria e noites curtas.', risco: 0.6, fatores: v => [F('cabeça', -(v.mente.estresse - 45) / 110), disciplina(v), F('fôlego', (v.corpo.forma - 60) / 80)], desfechos: D('Deu conta dos dois. Ninguém entendeu como.', 'Foi razoável nos dois.', 'Foi mal nos dois.', 'Adoeceu na quarta-feira.', { otimo: { extra: v => abrirEstagio(v) }, ruim: { estresse: 6 }, pessimo: { estresse: 9 } }) }
    ] },
  { id: 'uni_professora', trajetoria: 'universidade', peso: () => 0.8, cabe: v => naUni(v) && (v.educacao.matricula?.desempenho ?? 0) >= 58 && !v.rotinas.some(r => r.id === 'iniciacao'),
    titulo: 'O convite da professora', texto: () => 'Depois da aula, uma professora pergunta se você toparia ajudar num projeto dela — sem bolsa por enquanto, no semestre mais cheio.',
    intencoes: [
      { id: 'aceitar', texto: 'Aceitar', dica: 'Mais horas. Uma porta para a pesquisa.', risco: 0.3, fatores: v => [desempenhoCurso(v), F('cabeça', (v.mente.cognicao - 55) / 90)], desfechos: D('O projeto rendeu: ela ofereceu uma vaga de iniciação científica, com bolsa.', 'Aprendeu muito; o semestre apertou.', 'O projeto não andou.', 'O semestre desandou junto.', { otimo: { extra: v => abrirIniciacao(v) }, ruim: { estresse: 4 }, pessimo: { nome: -2, estresse: 6 } }) },
      { id: 'recusar', texto: 'Agradecer e recusar por agora', dica: 'O semestre fica inteiro.', risco: 0.1, fatores: () => [], desfechos: D('Ela entendeu e disse para procurar depois.', 'Seguiu o semestre.', 'Outro aluno ficou com a vaga.', 'O projeto virou o artigo de outro aluno.', { otimo: { nome: 0 }, bom: { nome: 0 } }) }
    ] }
];

/** O estágio que o desfecho abriu: uma porta real, na área do curso (aceitar continua sendo escolha). */
function abrirEstagio(v: Vida): void {
  const area = v.educacao.matricula?.area;
  const oc = OCUPACOES.find(o => o.contrato === 'estagio' && area && (o.area as readonly string[] | undefined ?? []).includes(area)) ?? OCUPACOES.find(o => o.id === 'estagio_adm');
  if (!oc) return;
  novaOportunidade(v, { tipo: 'estagio', ocupacaoId: oc.id, meses: 6, chave: 'uni_estagio', titulo: 'O estágio da semana difícil', texto: `A empresa do processo seletivo chamou: a vaga de ${oc.nome[0]} é sua, se quiser.`, bonus: 0.4, municipioId: v.moradia.municipioId });
}
/** A iniciação científica que o projeto da professora abriu. */
function abrirIniciacao(v: Vida): void {
  novaOportunidade(v, { tipo: 'iniciacao', atividade: 'iniciacao', meses: 12, chave: 'uni_iniciacao', titulo: 'Uma iniciação científica', texto: 'A professora do projeto conseguiu uma bolsa de iniciação científica e pensou em você.' });
}

/* ------------------------------------------------------------ Medicina (preceptoria) */

const MODELOS_MEDICINA_MAIS: ModeloSituacao[] = [
  { id: 'med_preceptoria', trajetoria: 'medicina', cabe: v => !!especialidadeMedica(v) && idade(v) >= 34,
    titulo: 'O residente', texto: () => 'Um residente sob a sua supervisão errou uma conduta simples no plantão. Ninguém mais viu; o paciente está bem.',
    intencoes: [
      { id: 'ensinar', texto: 'Corrigir em particular e ensinar', dica: 'Forma alguém. Toma tempo.', risco: 0.2, fatores: v => [social(v), competencia(v)], desfechos: D('Anos depois, ele contou numa homenagem que aprendeu ali a ser médico.', 'Ele entendeu e não repetiu.', 'Ele ficou na defensiva.', 'Ele repetiu o erro no mês seguinte.', { otimo: { humor: 4 } }, { otimo: 'Formou residentes — um deles lembrou disso numa homenagem anos depois.' }) },
      { id: 'registrar', texto: 'Registrar formalmente', dica: 'Correto. Ele vai lembrar.', risco: 0.3, fatores: v => [disciplina(v), clima(v)], desfechos: D('O registro virou caso de ensino no programa, sem expor ninguém.', 'Registrado.', 'Ele passou a evitar você.', 'O programa abriu sindicância; o clima azedou.', { pessimo: { clima: -5 } }) },
      { id: 'deixar', texto: 'Deixar passar', dica: 'Paz agora.', risco: 0.5, fatores: () => [F('sorte', 0)], desfechos: D('Ele mesmo percebeu e veio contar.', 'Ninguém soube.', 'O erro se repetiu.', 'O erro se repetiu, e alguém perguntou quem supervisionava.', { otimo: { nome: 0 }, bom: { nome: 0 }, pessimo: { clima: -6 } }) }
    ] }
];

/* ============================================================ Técnico (Carreira de técnico 2.0) */

/*
 * O banco não é o campo: o técnico não chuta, escala; não dribla, convence.
 * Os momentos consultam o que é do técnico — o trabalho no banco (leitura,
 * liderança, estrada), o vestiário, a pressão da diretoria, o nome no
 * mercado — e mudam o que a temporada seguinte joga: a pressão (o cargo), o
 * vestiário (a força do time), o ajuste do elenco (reforços, titulares
 * poupados), o jeito de jogar (o desenho dos jogos), o contrato, a final.
 */

const pt = (v: Vida) => passagemAtual(v)!;
const noBanco = (v: Vida) => trajetoriaDeSituacao(v) === 'tecnico';
const trabalhoF = (v: Vida) => F('trabalho no banco', trabalhoDoTecnico(v) / 6);
const vestiarioF = (v: Vida) => F('vestiário', (pt(v).vestiario - 50) / 70);
const nomeTec = (v: Vida) => F('nome de técnico', ((v.caminhos.tecnico?.reputacao ?? 30) - 50) / 120);
const clubeT = (v: Vida) => oClube(pt(v).clube);
/** O desfecho da final com o placar que o motor jogou (`tecnico.decidirFinal`). */
const fimDaFinal = (frase: string) => (_v: Vida, d: Dados) => `${frase}${d._placar ? ` ${String(d._placar)}` : ''}`;
/** "o estadual", "a Coppa Italia" — o torneio da final. */
const aFinalDe = (d: Dados) => { const n = String(d.competicao ?? 'campeonato estadual'); return n === 'campeonato estadual' ? 'o estadual' : /^(copa nacional)$/.test(n) ? 'a copa nacional' : /^(campeonato|torneio|mundial)/i.test(n) ? `o ${n}` : `a ${n}`; };
const capT = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const DT = (otimo: string | ((v: Vida, d: Dados) => string), bom: string | ((v: Vida, d: Dados) => string), ruim: string | ((v: Vida, d: Dados) => string), pessimo: string | ((v: Vida, d: Dados) => string), ef: Partial<Record<Desfecho, Efeitos>>, mem: Partial<Record<Desfecho, string | ((v: Vida, d: Dados) => string)>> = {}): Record<Desfecho, DesfechoModelo> => ({
  otimo: { texto: otimo, efeitos: { humor: 3, ...ef.otimo }, memoria: mem.otimo },
  bom: { texto: bom, efeitos: { ...ef.bom }, memoria: mem.bom },
  ruim: { texto: ruim, efeitos: { estresse: 3, ...ef.ruim }, memoria: mem.ruim },
  pessimo: { texto: pessimo, efeitos: { estresse: 6, ...ef.pessimo }, memoria: mem.pessimo }
});
const lembrar = (_v: Vida, antes: RegistroDeSituacao, sobre: string) => `De novo ${sobre}. Em ${anoDe(antes.t)}, você escolheu "${antes.intencao.toLowerCase()}" — ${antes.desfecho === 'otimo' || antes.desfecho === 'bom' ? 'e deu certo' : 'e não deu certo'}.`;

const MODELOS_TECNICO: ModeloSituacao[] = [
  { id: 'tec_diretoria', trajetoria: 'tecnico', tema: 'cobranca', peso: v => 0.6 + pt(v).pressao / 60, cabe: v => noBanco(v) && pt(v).pressao >= 50,
    titulo: 'A diretoria cobra',
    texto: v => `O presidente ${doClube(pt(v).clube)} chamou você para uma conversa no CT. ${pt(v).selecao ? 'A confederação' : 'O conselho'} cobra, a torcida protesta, e ele quer saber o que muda.`,
    retorno: (v, _d, antes) => lembrar(v, antes, 'a conversa com o presidente'),
    intencoes: [
      { id: 'plano', texto: 'Mostrar o plano e pedir tempo', dica: 'Convence quem quer ser convencido.', risco: 0.3, fatores: v => [social(v), leitura(v), nomeTec(v)],
        desfechos: DT('Ele saiu da sala convencido — e disse à imprensa que o trabalho segue.', 'Ganhou algumas semanas.', '"Tempo é o que a gente não tem." A conversa não aliviou nada.', 'A conversa vazou, editada. O conselho marcou reunião sobre o seu cargo.', { otimo: { pressao: -18, nome: 1 }, bom: { pressao: -8 }, ruim: { pressao: 4 }, pessimo: { pressao: 12 } }) },
      { id: 'mexer', texto: 'Prometer mudanças imediatas no time', dica: 'Mostra reação. O vestiário pode não gostar.', risco: 0.5, fatores: v => [trabalhoF(v), leitura(v), vestiarioF(v)],
        desfechos: DT('Três mudanças, três acertos: o time respondeu já no domingo.', 'As mudanças aliviaram a cobrança.', 'Os barrados não engoliram.', 'As mudanças racharam o elenco — e o resultado não veio.', { otimo: { pressao: -12, ajuste: 1 }, bom: { pressao: -5 }, ruim: { vestiario: -6, pressao: 3 }, pessimo: { vestiario: -10, pressao: 8 } }) },
      { id: 'enfrentar', texto: 'Bater de frente: o problema é o elenco que montaram', dica: 'Tudo ou nada com quem assina o seu contrato.', risco: 0.75, fatores: v => [coragem(v), nomeTec(v), cabeca(v)],
        desfechos: DT('A diretoria ouviu: vieram dois reforços em uma semana.', 'Prometeram um reforço. Veio um.', 'O presidente saiu da sala sem responder. A pressão dobrou.', 'O presidente disse à imprensa que "ninguém é maior que o clube".', { otimo: { pressao: -10, ajuste: 2, nome: 2 }, bom: { ajuste: 1 }, ruim: { pressao: 12 }, pessimo: { pressao: 25, imagem: 'polemica' } }, { otimo: v => `Bateu de frente com a diretoria ${doClube(pt(v).clube)} — e ganhou os reforços que pedia.` }) }
    ] },
  { id: 'tec_crise', trajetoria: 'tecnico', tema: 'resultado', peso: () => 1.2, cabe: v => noBanco(v) && !pt(v).selecao && (pt(v).pressao >= 42 || pt(v).vestiario <= 48),
    titulo: 'Cinco jogos sem vencer',
    texto: v => `Cinco jogos sem vencer. ${capT(clubeT(v))} afundou na tabela, e a semana começa com treino aberto e protesto no portão.`,
    retorno: (v, _d, antes) => lembrar(v, antes, 'a sequência sem vitória'),
    intencoes: [
      { id: 'fechar', texto: 'Fechar os treinos e concentrar o grupo', dica: 'Protege o elenco. Não muda nada sozinho.', risco: 0.25, fatores: v => [disciplina(v), trabalhoF(v)],
        desfechos: DT('Uma semana fechada, e o time voltou outro: três vitórias seguidas.', 'O grupo se fechou; o time empatou dois e venceu um.', 'Fechar não resolveu: o time seguiu tropeçando.', 'O isolamento virou motim: dois jogadores falaram em off contra você.', { otimo: { vestiario: 8, ajuste: 1, pressao: -8 }, bom: { vestiario: 3, pressao: -3 }, ruim: { vestiario: -4, pressao: 4 }, pessimo: { vestiario: -9, pressao: 8 } }) },
      { id: 'cobrar', texto: 'Cobrar o elenco publicamente', dica: 'Mexe com o brio — ou com o vestiário.', risco: 0.6, fatores: v => [lideranca(v), nomeTec(v), coragem(v)],
        desfechos: DT('O recado chegou: o time correu como nunca no domingo, e venceu.', 'A cobrança soou firme; a torcida gostou.', 'Os líderes do elenco não gostaram de ouvir pela imprensa.', 'O vestiário fechou com os jogadores — contra você.', { otimo: { pressao: -10, vestiario: 4 }, bom: { pressao: -4 }, ruim: { vestiario: -8 }, pessimo: { vestiario: -14, pressao: 6, imagem: 'polemica' } }) },
      { id: 'jovens', texto: 'Dar chance aos garotos da base', dica: 'Pode virar a história do ano. Pode virar desculpa para a demissão.', risco: 0.5, fatores: v => [leitura(v), trabalhoF(v)],
        desfechos: DT('Os garotos entraram sem medo e viraram titulares. A torcida adotou.', 'Um dos garotos se firmou.', 'Os garotos sentiram o peso.', 'Perderam o clássico com quatro garotos em campo — e a culpa foi sua.', { otimo: { ajuste: 2, nome: 2, vestiario: 3, pressao: -10 }, bom: { ajuste: 1 }, ruim: { pressao: 5 }, pessimo: { pressao: 12, vestiario: -4 } }, { otimo: v => `Lançou garotos da base no meio de uma crise ${doClube(pt(v).clube)} — e o time reagiu.` }) }
    ] },
  { id: 'tec_estrela', trajetoria: 'tecnico', tema: 'elenco', peso: () => 1, cabe: v => noBanco(v) && (pt(v).nivel >= 2 || !!pt(v).selecao),
    titulo: 'O craque insatisfeito',
    texto: v => `O jogador mais caro ${doClube(pt(v).clube)} perdeu a vaga no seu time e reclamou no vestiário. O empresário dele já fala em saída — e meio elenco espera para ver o que você faz.`,
    intencoes: [
      { id: 'barrar', texto: 'Manter no banco: quem manda é o treino', dica: 'O elenco aprende a regra. O craque pode não aprender.', risco: 0.55, fatores: v => [lideranca(v), vestiarioF(v), nomeTec(v)],
        desfechos: DT('Ele treinou dobrado e voltou ao time pelo treino. O grupo inteiro entendeu o recado.', 'Ele aceitou, contrariado.', 'O clima com ele azedou, e o time sentiu.', 'Ele foi à imprensa; a diretoria ficou do lado dele.', { otimo: { vestiario: 8, nome: 2 }, bom: { vestiario: 3 }, ruim: { vestiario: -6, ajuste: -1 }, pessimo: { vestiario: -12, pressao: 10, imagem: 'polemica' } }) },
      { id: 'conversar', texto: 'Conversar e devolver a vaga', dica: 'Resolve com ele. Os outros veem.', risco: 0.25, fatores: v => [social(v), leitura(v)],
        desfechos: DT('A conversa resolveu: ele voltou e decidiu o jogo seguinte.', 'Ele voltou ao time, mais tranquilo.', 'Quem perdeu a vaga para ele achou injusto.', 'O elenco leu como privilégio.', { otimo: { vestiario: 5, ajuste: 1 }, bom: { vestiario: 2 }, ruim: { vestiario: -3 }, pessimo: { vestiario: -7 } }) },
      { id: 'vender', texto: 'Pedir à diretoria que negocie o jogador', dica: 'Um problema a menos — e um jogador a menos.', risco: 0.45, fatores: v => [nomeTec(v), leitura(v)],
        desfechos: DT('Vendido bem; o dinheiro virou dois reforços que você escolheu.', 'Saiu; o grupo ficou mais leve.', 'Saiu, e ninguém à altura chegou.', 'Ele saiu e brilhou no rival; a torcida não perdoou a ideia.', { otimo: { ajuste: 1, pressao: -5, vestiario: 4 }, bom: { vestiario: 2 }, ruim: { ajuste: -1 }, pessimo: { ajuste: -2, pressao: 10 } }) }
    ] },
  { id: 'tec_poupar', trajetoria: 'tecnico', tema: 'calendario', peso: () => 0.9, cabe: v => noBanco(v) && !pt(v).selecao && pt(v).nivel >= 3,
    titulo: 'Poupar os titulares?',
    texto: () => 'Quarta tem jogo que vale vaga; domingo, o clássico. O departamento médico avisa que três titulares estão no limite.',
    intencoes: [
      { id: 'poupar', texto: 'Poupar na quarta e ir com tudo no clássico', dica: 'Protege o elenco para o resto do ano. A quarta fica em risco.', risco: 0.4, fatores: v => [leitura(v), trabalhoF(v)],
        desfechos: DT('Os reservas seguraram a quarta, e os titulares venceram o clássico inteiros.', 'Perdeu a quarta, ganhou o clássico.', 'Os reservas perderam a vaga na quarta. A torcida não esqueceu.', 'Perdeu os dois jogos.', { otimo: { ajuste: 1.5, pressao: -6 }, bom: { ajuste: 1 }, ruim: { pressao: 6 }, pessimo: { pressao: 12 } }) },
      { id: 'forca', texto: 'Força máxima nos dois', dica: 'Ganha agora. O corpo cobra depois.', risco: 0.5, fatores: v => [vestiarioF(v), trabalhoF(v)],
        desfechos: DT('Duas vitórias. O elenco aguentou.', 'Venceu os dois; um titular saiu mancando.', 'Venceu a quarta e perdeu dois titulares por lesão.', 'Perdeu o clássico e três titulares para o departamento médico.', { otimo: { pressao: -8 }, bom: { pressao: -3, ajuste: -0.5 }, ruim: { ajuste: -1.5 }, pessimo: { ajuste: -2.5, pressao: 6 } }) },
      { id: 'rodizio', texto: 'Rodízio: metade do time em cada jogo', dica: 'O grupo inteiro se sente parte. O time perde entrosamento.', risco: 0.3, fatores: v => [trabalhoF(v), social(v)],
        desfechos: DT('O rodízio funcionou, e o grupo inteiro ganhou moral.', 'Um empate e uma vitória.', 'Faltou entrosamento nos dois jogos.', 'Dois tropeços, e o rodízio virou piada.', { otimo: { pressao: -5, vestiario: 5 }, bom: { vestiario: 2 }, ruim: { pressao: 4 }, pessimo: { pressao: 8, vestiario: -3 } }) }
    ] },
  { id: 'tec_tatica', trajetoria: 'tecnico', tema: 'tatica', recarga: 4, peso: () => 0.9, cabe: v => noBanco(v) && pt(v).temporadas.length >= 1,
    titulo: 'O desenho do time',
    texto: v => `${capT(clubeT(v))} joga ${({ ofensivo: 'adiantado, com três atacantes', defensivo: 'fechado, no contra-ataque', equilibrado: 'equilibrado, sem riscos' } as Record<string, string>)[v.caminhos.tecnico?.estilo ?? 'equilibrado']}. A comissão acha que é hora de mudar o desenho.`,
    intencoes: v => {
      const atual = v.caminhos.tecnico?.estilo ?? 'equilibrado';
      const mudar = (estilo: 'ofensivo' | 'equilibrado' | 'defensivo') => (w: Vida) => { if (w.caminhos.tecnico) w.caminhos.tecnico.estilo = estilo; };
      const op = (estilo: 'ofensivo' | 'equilibrado' | 'defensivo', texto: string, dica: string, risco: number): Intencao => ({ id: estilo, texto, dica, risco, fatores: w => [trabalhoF(w), vestiarioF(w), leitura(w)],
        desfechos: DT('O time comprou a ideia em duas semanas: parecia treinado assim desde sempre.', 'O desenho novo encaixou aos poucos.', 'Os jogadores demoraram a entender o que você queria.', 'O time ficou perdido em campo; três jogos para lembrar.', { otimo: { vestiario: 5, nome: 1, extra: mudar(estilo) }, bom: { extra: mudar(estilo) }, ruim: { vestiario: -3, extra: mudar(estilo) }, pessimo: { vestiario: -6, pressao: 6, extra: mudar(estilo) } }) });
      return [
        op('ofensivo', 'Adiantar o time: pressão alta e três atacantes', 'Mais vitórias e mais derrotas. Empate vira raridade.', 0.5),
        op('defensivo', 'Fechar a casa: linha de cinco e contra-ataque', 'Menos gols sofridos, mais empates.', 0.25),
        op('equilibrado', 'Voltar ao equilíbrio de sempre', 'Sem extremos.', 0.1)
      ].filter(x => x.id !== atual);
    } },
  { id: 'tec_vestiario', trajetoria: 'tecnico', tema: 'elenco', peso: v => (pt(v).vestiario <= 50 ? 1.4 : 0.5), cabe: v => noBanco(v),
    titulo: 'Veteranos e garotos',
    texto: () => 'O vestiário se dividiu: os veteranos reclamam de regalia dos garotos; os garotos dizem que os veteranos não correm. A briga do treino de ontem saiu nos jornais.',
    retorno: (v, _d, antes) => lembrar(v, antes, 'o vestiário dividido'),
    intencoes: [
      { id: 'veteranos', texto: 'Dar razão aos veteranos', dica: 'A hierarquia se mantém. Os garotos podem se fechar.', risco: 0.35, fatores: v => [lideranca(v), vestiarioF(v)],
        desfechos: DT('Os veteranos assumiram os garotos como afilhados.', 'A hierarquia segurou o grupo.', 'Os garotos se fecharam num canto do vestiário.', 'Os garotos foram à diretoria. O grupo rachou de vez.', { otimo: { vestiario: 9 }, bom: { vestiario: 4 }, ruim: { vestiario: -4 }, pessimo: { vestiario: -10, pressao: 6 } }) },
      { id: 'reuniao', texto: 'Reunir todo mundo e mediar', dica: 'Pede liderança. Pode virar a virada do ano.', risco: 0.45, fatores: v => [social(v), lideranca(v), trabalhoF(v)],
        desfechos: DT('A reunião foi longa e franca. O grupo saiu de lá outro.', 'As coisas se acalmaram.', 'A reunião terminou em gritaria.', 'A gritaria vazou em áudio.', { otimo: { vestiario: 12, ajuste: 1 }, bom: { vestiario: 5 }, ruim: { vestiario: -5 }, pessimo: { vestiario: -10, imagem: 'polemica' } }, { otimo: v => `Uniu um vestiário rachado ${doClube(pt(v).clube)} numa reunião que o elenco lembraria.` }) },
      { id: 'capitao', texto: 'Trocar o capitão', dica: 'Uma mensagem clara. Um inimigo novo.', risco: 0.6, fatores: v => [coragem(v), leitura(v)],
        desfechos: DT('A braçadeira nova pegou: o grupo seguiu o novo capitão.', 'A troca acalmou os ânimos.', 'O ex-capitão virou oposição dentro do grupo.', 'O ex-capitão pediu para sair, e metade do elenco foi com ele no discurso.', { otimo: { vestiario: 8 }, bom: { vestiario: 3 }, ruim: { vestiario: -6 }, pessimo: { vestiario: -12, pressao: 8 } }) }
    ] },
  { id: 'tec_renovacao', trajetoria: 'tecnico', tema: 'contrato', recarga: 1, peso: () => 3, cabe: v => noBanco(v) && pt(v).tRenovacao === v.t,
    titulo: 'A renovação',
    texto: v => `A diretoria ${doClube(pt(v).clube)} quer renovar por mais dois anos. Antes de assinar, dá para pedir.`,
    intencoes: [
      { id: 'reforcos', texto: 'Pedir reforços como condição', dica: 'Elenco melhor. A cobrança sobe junto.', risco: 0.45, fatores: v => [nomeTec(v), social(v)],
        desfechos: DT('Três reforços com o seu aval. A próxima temporada começa com elenco para brigar em cima.', 'Um reforço chegou.', 'A diretoria assinou — e anotou o pedido como ultimato.', 'O presidente disse que pedido de técnico não monta elenco. Assinou-se, de cara feia.', { otimo: { ajuste: 2.5, pressao: 5 }, bom: { ajuste: 1 }, ruim: { pressao: 6 }, pessimo: { pressao: 12 } }) },
      { id: 'assinar', texto: 'Assinar como está', dica: 'Paz com quem paga.', risco: 0.1, fatores: v => [social(v)],
        desfechos: DT('Assinatura rápida, foto, e a diretoria do seu lado.', 'Assinado.', 'Assinado; a imprensa chamou de renovação morna.', 'Assinado — e a torcida queria outro nome.', { otimo: { pressao: -6 }, bom: { pressao: -3 }, ruim: {}, pessimo: { pressao: 4 } }) },
      { id: 'aumento', texto: 'Pedir aumento', dica: 'O mercado sabe o seu valor. A diretoria também.', risco: 0.4, fatores: v => [nomeTec(v), coragem(v)],
        desfechos: DT('Aceitaram sem discutir: vinte por cento a mais.', 'Dez por cento a mais.', 'Nada de aumento, e a conversa esfriou.', 'O pedido vazou: "técnico mercenário" virou faixa.', { otimo: { extra: v => { const p = pt(v); p.salario = Math.round(p.salario * 1.2 / 100) * 100; if (v.trabalho.atual) v.trabalho.atual.salario = p.salario; } }, bom: { extra: v => { const p = pt(v); p.salario = Math.round(p.salario * 1.1 / 100) * 100; if (v.trabalho.atual) v.trabalho.atual.salario = p.salario; } }, ruim: { pressao: 4 }, pessimo: { pressao: 10, imagem: 'polemica' } }) },
      { id: 'sair', texto: 'Agradecer e sair por cima', dica: 'Fecha a passagem. O telefone fica.', risco: 0.05, fatores: () => [],
        desfechos: DT(v => `Você agradeceu e saiu ${doClube(pt(v).clube)} aplaudido.`, 'Saiu em paz.', 'Saiu; houve quem achasse ingratidão.', 'Saiu, e a diretoria disse que foi dispensa.', { otimo: { nome: 1, extra: v => deixarOClube(v, 'fim_de_contrato') }, bom: { extra: v => deixarOClube(v, 'fim_de_contrato') }, ruim: { extra: v => deixarOClube(v, 'fim_de_contrato') }, pessimo: { nome: -1, extra: v => deixarOClube(v, 'fim_de_contrato') } }) }
    ] },
  { id: 'tec_risco', trajetoria: 'tecnico', tema: 'cobranca', recarga: 4, peso: () => 2.5, cabe: v => noBanco(v) && pt(v).pressao >= 72,
    titulo: 'O cargo por um fio',
    texto: v => `Nos corredores ${doClube(pt(v).clube)}, já circulam nomes para o seu lugar. O próximo jogo é, todo mundo sabe, o seu último se der errado.`,
    intencoes: [
      { id: 'tudo', texto: 'Jogar tudo no próximo jogo', dica: 'Se vencer, respira. Se perder, cai.', risco: 0.65, fatores: v => [trabalhoF(v), vestiarioF(v), cabeca(v)],
        desfechos: DT('Vitória de virada, e o elenco correu para abraçar você na beira do campo.', 'Venceu, sem brilho. Mais uma semana.', 'Empate. A pressão segue.', 'Perdeu. A demissão saiu antes do jantar.', { otimo: { pressao: -25, nome: 2, vestiario: 6 }, bom: { pressao: -12 }, ruim: { pressao: 5 }, pessimo: { extra: v => demitirDoComando(v) } }, { otimo: v => `Salvou o próprio cargo ${noClube(pt(v).clube)} num jogo de virada que o elenco ganhou por você.` }) },
      { id: 'grupo', texto: 'Pedir o apoio do elenco', dica: 'Quem tem o vestiário tem tempo.', risco: 0.35, fatores: v => [lideranca(v), vestiarioF(v)],
        desfechos: DT('Os líderes do elenco foram à diretoria pedir a sua permanência.', 'O grupo fechou com você em campo.', 'O elenco ficou em silêncio.', 'O silêncio do elenco foi a resposta que a diretoria precisava.', { otimo: { pressao: -18, vestiario: 8 }, bom: { pressao: -6, vestiario: 3 }, ruim: { pressao: 4 }, pessimo: { pressao: 12, vestiario: -6 } }) },
      { id: 'entregar', texto: 'Entregar o cargo antes da demissão', dica: 'Sai com a palavra. Sai.', risco: 0.05, fatores: () => [],
        desfechos: DT('Saiu com dignidade: a entrevista de despedida foi elogiada.', 'Entregou o cargo.', 'Entregou o cargo; a multa ficou para os advogados.', 'Entregou o cargo, e o clube disse que já ia demitir.', { otimo: { nome: 1, extra: v => deixarOClube(v, 'saiu') }, bom: { extra: v => deixarOClube(v, 'saiu') }, ruim: { extra: v => deixarOClube(v, 'saiu') }, pessimo: { nome: -1, extra: v => deixarOClube(v, 'saiu') } }, { otimo: v => `Entregou o cargo ${doClube(pt(v).clube)} antes da demissão — e saiu com a palavra.` }) }
    ] },
  { id: 'tec_final', trajetoria: 'tecnico', tema: 'decisao', recarga: 1, peso: () => 6, cabe: v => noBanco(v) && !!pt(v).decisao,
    contexto: v => ({ final: 1, adversario: pt(v).decisao!.adversario, forca: pt(v).decisao!.forca, competicao: pt(v).decisao!.competicao, unica: pt(v).decisao!.unica ? 1 : 0 }),
    titulo: 'A final',
    // REWORK 11 · ESP-11.8: o nome do torneio é o do país (o estadual só no Brasil), e o desfecho conta o placar jogado.
    texto: (v, d) => `Final ${daCompeticao(String(d.competicao ?? 'campeonato estadual'))}: ${clubeT(v)} contra ${oClube(String(d.adversario)).replace(/^o um /, 'um ')}, ${Number(d.unica) ? 'jogo único' : 'ida e volta'}. ${Number(d.forca) >= 1.5 ? 'O favorito é você.' : Number(d.forca) <= -1.5 ? 'O favorito é o outro lado.' : 'Ninguém é favorito.'}`,
    retorno: (_v, _d, antes) => `Outra final. A de ${anoDe(antes.t)} ${antes.desfecho === 'otimo' || antes.desfecho === 'bom' ? 'terminou em título' : 'terminou com o vice'}.`,
    intencoes: [
      { id: 'atacar', texto: 'Ir para cima desde o jogo de ida', dica: 'Resolver cedo — ou se expor.', risco: 0.6, fatores: (v, d) => [F('força do time', Number(d.forca) / 5), trabalhoF(v), coragem(v)],
        desfechos: DT(fimDaFinal('O time foi para cima desde o primeiro minuto — e a taça veio.'), fimDaFinal('Campeão.'), fimDaFinal('O time se expôs e pagou: vice.'), fimDaFinal('A torcida viu a volta olímpica do rival.'), { otimo: { nome: 2, vestiario: 6 }, bom: { nome: 1, vestiario: 3 }, ruim: { vestiario: -3 }, pessimo: { vestiario: -6 } }, { otimo: (v, d) => `Ganhou ${aFinalDe(d)} com ${clubeT(v)} ${Number(d.unica) ? 'vencendo a final' : 'vencendo os dois jogos da final'}.` }) },
      { id: 'estudar', texto: 'Estudar o adversário e jogar no erro dele', dica: 'Pede leitura. Pode virar uma final de empates.', risco: 0.3, fatores: (v, d) => [F('força do time', Number(d.forca) / 5), leitura(v), trabalhoF(v)],
        desfechos: DT(fimDaFinal('O plano anulou o adversário: campeão.'), fimDaFinal('O plano funcionou o bastante: campeão.'), fimDaFinal('O plano segurou um tempo e não resistiu: vice.'), fimDaFinal('O plano ruiu: vice.'), { otimo: { nome: 2, vestiario: 4 }, bom: { nome: 1 }, ruim: {}, pessimo: { vestiario: -4 } }) },
      { id: 'grupo', texto: 'Apostar no vestiário: grupo fechado e preleção', dica: 'Final se ganha também na cabeça.', risco: 0.45, fatores: (v, d) => [F('força do time', Number(d.forca) / 5), vestiarioF(v), lideranca(v)],
        desfechos: DT(fimDaFinal('O time jogou como quem não aceitava perder. Campeão.'), fimDaFinal('Na raça, campeão.'), fimDaFinal('O grupo deu tudo e não deu: vice.'), fimDaFinal('O grupo travou no jogo grande: vice.'), { otimo: { nome: 2, vestiario: 8 }, bom: { vestiario: 4 }, ruim: {}, pessimo: { vestiario: -5 } }) }
    ] }
];

/* ============================================================ Política antes (e entre) os mandatos */

const foraDoMandato = (v: Vida) => trajetoriaDeSituacao(v) === 'politica' && !v.caminhos.politica?.mandato;

const MODELOS_POLITICA_BASE: ModeloSituacao[] = [
  { id: 'pol_bairro', trajetoria: 'politica', tema: 'base', peso: () => 1.2, cabe: v => foraDoMandato(v),
    contexto: (_v, r) => ({ pauta: r.pick(['a rua que alaga toda chuva', 'o posto de saúde que fechou à tarde', 'a linha de ônibus que deixou de passar', 'a creche sem vaga']) }),
    titulo: 'A associação lotou',
    texto: (_v, d) => `A reunião da associação do bairro lotou por causa ${comPreposicao('de', String(d.pauta))}. Todo mundo olha para você: querem saber o que vai ser feito.`,
    retorno: (_v, _d, antes) => `Outra reunião cheia. Em ${anoDe(antes.t)}, ${antes.desfecho === 'otimo' || antes.desfecho === 'bom' ? 'o bairro saiu de lá com você' : 'o bairro saiu de lá desconfiado'}.`,
    intencoes: [
      { id: 'levar', texto: 'Levar a pauta à prefeitura, com abaixo-assinado', dica: 'O caminho formal. Demora — e fica registrado.', risco: 0.3, fatores: v => [social(v), base(v), capital(v)],
        desfechos: D('O abaixo-assinado andou: a prefeitura resolveu, e o bairro sabe quem levou.', 'A prefeitura prometeu e marcou visita.', 'O papel ficou na gaveta de alguém.', 'A prefeitura respondeu com uma nota seca — e o bairro achou que você não tem força.', { otimo: { apoio: 6, nome: 2 }, bom: { apoio: 3, nome: 0 }, ruim: { apoio: -1, nome: 0 }, pessimo: { apoio: -3, desgaste: 2, nome: 0 } }, { otimo: 'Levou uma pauta do bairro até a prefeitura — e ela foi resolvida.' }) },
      { id: 'mutirao', texto: 'Organizar um mutirão com os moradores', dica: 'Trabalho seu, sábado seu. O bairro vê.', risco: 0.4, fatores: v => [lideranca(v), social(v)],
        desfechos: D('O mutirão juntou cem pessoas e resolveu o que dava. Saiu no jornal da cidade.', 'Um sábado de trabalho que o bairro lembrou.', 'Pouca gente apareceu.', 'O mutirão virou briga entre vizinhos.', { otimo: { apoio: 8, nome: 2, estresse: 3 }, bom: { apoio: 4, estresse: 3, nome: 0 }, ruim: { estresse: 4, nome: 0 }, pessimo: { apoio: -2, nome: -1 } }, { otimo: 'Organizou um mutirão no bairro que juntou cem pessoas.' }) },
      { id: 'prometer', texto: 'Prometer resolver quando for eleito', dica: 'Aplauso hoje. A promessa fica anotada.', risco: 0.6, fatores: v => [base(v), coragem(v)],
        desfechos: D('A promessa empolgou: a base cresceu naquela noite.', 'Aplausos.', 'Alguém perguntou "e se não for eleito?".', 'A promessa virou vídeo de "mais um político".', { otimo: { apoio: 5, desgaste: 2, nome: 0 }, bom: { apoio: 3, desgaste: 2, nome: 0 }, ruim: { desgaste: 4, nome: 0 }, pessimo: { desgaste: 6, apoio: -3, nome: 0 } }) }
    ] },
  { id: 'pol_partido', trajetoria: 'politica', tema: 'partido', peso: () => 1, cabe: v => foraDoMandato(v) && !!v.caminhos.politica?.partido,
    titulo: 'A disputa no partido',
    texto: v => `No diretório do ${v.caminhos.politica!.partido}, a próxima chapa está em disputa. O grupo que manda no partido tem outro nome — e quer o seu apoio, não a sua candidatura.`,
    retorno: (_v, _d, antes) => `De novo o diretório. Em ${anoDe(antes.t)}, você escolheu "${antes.intencao.toLowerCase()}".`,
    intencoes: [
      { id: 'disputar', texto: 'Disputar a vaga no voto do diretório', dica: 'Se ganhar, a vaga é sua. Se perder, o grupo lembra.', risco: 0.55, fatores: v => [base(v), capital(v), social(v)],
        desfechos: D('Venceu a disputa interna. O partido passou a contar com você.', 'Perdeu por pouco — e mostrou que tem gente.', 'Perdeu, e o grupo dominante fechou portas.', 'Humilhado no voto, e isolado no partido.', { otimo: { nome: 3, apoio: 4 }, bom: { nome: 1, apoio: 1 }, ruim: { apoio: -3, nome: 0 }, pessimo: { apoio: -6, desgaste: 3, nome: -1 } }, { otimo: 'Ganhou uma disputa interna no partido contra o grupo que mandava.' }) },
      { id: 'compor', texto: 'Compor com o grupo dominante', dica: 'Entra no jogo — e passa a dever.', risco: 0.2, fatores: v => [social(v), leitura(v)],
        desfechos: D('A composição rendeu espaço: você ganhou a coordenação de uma área.', 'Composição feita; a sua vez fica para a próxima.', 'O grupo aceitou o apoio sem dar nada em troca.', 'A base achou que você se vendeu.', { otimo: { apoio: 5, desgaste: 2, nome: 1 }, bom: { apoio: 2, desgaste: 1, nome: 0 }, ruim: { desgaste: 2, nome: 0 }, pessimo: { apoio: -4, desgaste: 4, nome: 0 } }) },
      { id: 'ameacar', texto: 'Ameaçar sair do partido', dica: 'Pressiona. Pode virar porta da rua.', risco: 0.7, fatores: v => [capital(v), coragem(v)],
        desfechos: D('O partido recuou e abriu espaço para você.', 'Abriram uma conversa.', 'Ninguém segurou a porta.', 'O partido disse publicamente que a porta estava aberta.', { otimo: { nome: 2, apoio: 5 }, bom: { apoio: 2, nome: 0 }, ruim: { apoio: -4, nome: 0 }, pessimo: { apoio: -6, desgaste: 4, nome: -1 } }) }
    ] },
  { id: 'pol_sucessor', trajetoria: 'politica', tema: 'legado', peso: () => 1.3, cabe: v => foraDoMandato(v) && !!v.caminhos.politica?.historico.some(h => h.resultado === 'concluiu' || h.resultado === 'renunciou'),
    titulo: 'O sucessor',
    texto: () => 'Quem ocupa hoje o cargo que foi seu cancelou um programa que você criou. Os jornalistas ligam para saber o que você acha.',
    intencoes: [
      { id: 'criticar', texto: 'Criticar em público', dica: 'Mantém o nome vivo. Pode soar ressentimento.', risco: 0.55, fatores: v => [capital(v), coragem(v), cabeca(v)],
        desfechos: D('A crítica pegou: o programa voltou à pauta, e o seu nome também.', 'A crítica saiu nos jornais.', 'Leram como dor de cotovelo.', 'A resposta do sucessor, com números, foi pior para você.', { otimo: { nome: 3, apoio: 4 }, bom: { nome: 1, apoio: 1 }, ruim: { desgaste: 3, nome: 0 }, pessimo: { desgaste: 6, imagem: 'polemica', nome: -1 } }) },
      { id: 'dados', texto: 'Defender o programa com dados', dica: 'Menos barulho, mais argumento.', risco: 0.3, fatores: v => [leitura(v), base(v)],
        desfechos: D('Os dados convenceram: o programa voltou com outro nome.', 'Quem acompanhou entendeu.', 'Ninguém leu os números.', 'Um número errado desmontou o argumento.', { otimo: { apoio: 5, nome: 1 }, bom: { apoio: 2, nome: 0 }, ruim: { nome: 0 }, pessimo: { desgaste: 3, nome: -1 } }) },
      { id: 'silencio', texto: 'Não comentar', dica: 'Nada se perde. O assunto morre.', risco: 0.1, fatores: () => [],
        desfechos: D('A elegância foi notada.', 'O assunto passou.', 'A base cobrou uma palavra sua.', 'Leram o silêncio como concordância.', { otimo: { nome: 1 }, bom: { nome: 0 }, ruim: { apoio: -2, nome: 0 }, pessimo: { apoio: -4, nome: 0 } }) }
    ] }
];

/* ============================================================ Futebol (mais cenas para carreiras longas) */

const MODELOS_FUTEBOL_MAIS: ModeloSituacao[] = [
  { id: 'fut_penalti', trajetoria: 'futebol', tema: 'lance', recarga: 4, peso: () => 1, cabe: v => fut(v) && posDe(v) !== 'goleiro' && v.caminhos.esporte?.espaco === 'titular',
    contexto: contextoDeJogo,
    titulo: 'O pênalti',
    texto: (v, d) => `${abertura(v, d)} Pênalti a favor. O cobrador oficial saiu machucado, e o time inteiro olha para você.`,
    retorno: (_v, _d, antes) => `Outro pênalti. O de ${anoDe(antes.t)} ${antes.desfecho === 'otimo' || antes.desfecho === 'bom' ? 'entrou' : 'não entrou'} — e todo mundo lembra.`,
    intencoes: [
      { id: 'forte', texto: 'Bater forte, no alto', dica: 'Indefensável — se for no gol.', risco: 0.55, fatores: (v, d) => [tecnicaFut(v), cabeca(v, d), coragem(v)],
        desfechos: { otimo: { texto: (_v, d) => `No ângulo. O goleiro nem pulou.${placarDepois(d, true)}`, efeitos: { nome: 3, gols: 1, noto: 1, humor: 5, confianca: 1 }, memoria: (_v, d) => `Bateu o pênalti que ninguém queria bater aos ${d.minuto} minutos${memoravel(d) ? ` de ${d.jogo === 'decisão' ? 'um jogo decisivo' : 'um clássico'}` : ''} — e fez.` }, bom: { texto: (_v, d) => `Gol, no meio, com o goleiro caído.${placarDepois(d, true)}`, efeitos: { nome: 1, gols: 1 } }, ruim: { texto: 'O goleiro foi buscar.', efeitos: { nome: -1, estresse: 4 } }, pessimo: { texto: 'Por cima do travessão. O estádio inteiro pôs a mão na cabeça.', efeitos: { nome: -3, estresse: 8, imagem: 'polemica', confianca: -1 } } } },
      { id: 'colocado', texto: 'Deslocar o goleiro e colocar', dica: 'Pede sangue frio.', risco: 0.35, fatores: (v, d) => [tecnicaFut(v), cabeca(v, d)],
        desfechos: { otimo: { texto: (_v, d) => `Esperou o goleiro cair e rolou no outro canto.${placarDepois(d, true)}`, efeitos: { nome: 2, gols: 1, confianca: 1 } }, bom: { texto: 'Gol, no canto.', efeitos: { nome: 1, gols: 1 } }, ruim: { texto: 'O goleiro esperou e defendeu.', efeitos: { nome: -1, estresse: 3 } }, pessimo: { texto: 'A cavadinha saiu fraca, no colo dele. Virou meme.', efeitos: { nome: -3, estresse: 7, imagem: 'polemica' } } } },
      { id: 'outro', texto: 'Deixar para um companheiro', dica: 'Ninguém culpa quem não bateu. Ninguém lembra também.', risco: 0.15, fatores: v => [social(v), leitura(v)],
        desfechos: D('O companheiro bateu e fez; o abraço foi coletivo.', 'Ele fez.', 'Ele perdeu, e alguém perguntou por que não você.', 'Ele perdeu, e a imprensa disse que você se escondeu.', { otimo: { nome: 0 }, bom: { nome: 0 }, ruim: { nome: 0 }, pessimo: { nome: -2 } }) }
    ] },
  { id: 'fut_sacrificio', trajetoria: 'futebol', tema: 'corpo', peso: () => 0.8, cabe: v => fut(v) && idade(v) >= 22 && v.caminhos.esporte?.espaco === 'titular',
    titulo: 'A dor na véspera',
    texto: () => 'A coxa fisgou no último treino antes de um jogo grande. O médico diz que pode ser nada — ou o começo de uma lesão.',
    intencoes: [
      { id: 'jogar', texto: 'Jogar no sacrifício', dica: 'O jogo é agora. A coxa também.', risco: 0.6, fatores: v => [F('corpo', (v.corpo.saude - 60) / 70), F('idade', -(idade(v) - 27) / 30), coragem(v)],
        desfechos: { otimo: { texto: 'Jogou os noventa minutos e foi o melhor em campo. A coxa aguentou.', efeitos: { nome: 2, confianca: 1, estresse: 3 } }, bom: { texto: 'Jogou o primeiro tempo e saiu sem piorar.', efeitos: {} }, ruim: { texto: 'Saiu aos vinte minutos, mancando.', efeitos: { nome: -1, estresse: 4 } }, pessimo: { texto: 'A fisgada virou estiramento: meses fora.', efeitos: { nome: -2, estresse: 8, extra: v => { lesionar(v, rngParaLesao(v), 2, 'profissional'); } }, memoria: 'Jogou machucado um jogo grande e saiu com uma lesão que custou meses.' } } },
      { id: 'avisar', texto: 'Avisar o treinador e ficar fora', dica: 'O corpo agradece. A vaga, talvez não.', risco: 0.2, fatores: v => [F('nome no elenco', ((v.caminhos.esporte?.reputacao ?? 30) - 50) / 120), social(v)],
        desfechos: D('Voltou na semana seguinte, inteiro — e o treinador agradeceu a honestidade.', 'Ficou fora um jogo só.', 'O reserva jogou bem.', 'O reserva jogou muito bem, e ficou com a vaga.', { otimo: { nome: 0, confianca: 1 }, bom: { nome: 0 }, ruim: { nome: 0, confianca: -1 }, pessimo: { nome: -1, banco: true } }) }
    ] },
  { id: 'fut_vestiario', trajetoria: 'futebol', tema: 'grupo', peso: () => 0.7, cabe: v => fut(v) && idade(v) >= 24,
    titulo: 'O grupo rachado',
    texto: v => `Depois de uma derrota, dois líderes do elenco ${doClube(v.caminhos.esporte!.clube)} brigaram feio no vestiário. Cada lado quer saber de que lado você está.`,
    intencoes: [
      { id: 'separar', texto: 'Separar e chamar os dois para conversar', dica: 'Quem lidera aparece — e se expõe.', risco: 0.4, fatores: v => [lideranca(v), social(v), nomeFut(v)],
        desfechos: D('A conversa juntou os dois de novo. O treinador passou a ouvir você.', 'Os ânimos baixaram.', 'Um deles achou que você tomou partido.', 'A briga vazou com o seu nome no meio.', { otimo: { confianca: 1 }, pessimo: { imagem: 'polemica' } }, { otimo: 'Segurou um vestiário rachado no meio da temporada.' }) },
      { id: 'lado', texto: 'Ficar do lado de quem tem razão', dica: 'Claro e honesto. Um lado não perdoa.', risco: 0.55, fatores: v => [coragem(v), leitura(v)],
        desfechos: D('O elenco seguiu o seu lado, e o grupo se reorganizou.', 'A sua posição pesou.', 'O outro lado parou de passar a bola para você no treino.', 'Virou guerra de grupos, e o treinador tirou você do time "para acalmar".', { otimo: { confianca: 1 }, pessimo: { banco: true } }) },
      { id: 'fora', texto: 'Ficar fora', dica: 'Não é briga sua — até ser.', risco: 0.1, fatores: () => [],
        desfechos: D('O grupo se resolveu sozinho.', 'A briga esfriou.', 'O clima ruim durou semanas.', 'O time desandou na reta final.', { otimo: { nome: 0 }, bom: { nome: 0 } }) }
    ] }
];


/* ============================================================ REWORK 5 — o OFÍCIO de cada profissão */

/*
 * O emprego comum tinha quatro cenas para todo mundo (o problema urgente, o crédito roubado, o erro, o projeto): a
 * advogada, o professor e a engenheira viviam o mesmo expediente com nomes trocados. Agora cada FAMÍLIA de profissão
 * tem as situações dela — a audiência, a turma, o prazo impossível, o plantão, a ocorrência, o cliente furioso, o atalho
 * na obra, a editora — na mesma arquitetura (contexto → intenção → fatores do estado → desfecho → efeito → memória),
 * pesando mais que as genéricas quando a profissão tem as suas. Casos e clientes são fictícios; nada aqui ensina
 * procedimento real de coisa alguma.
 */
const trilhaAtual = (v: Vida) => { const e = v.trabalho.atual; return e ? ocupacaoOuNula(e.ocupacaoId)?.trilha : undefined; };
const naTrilha = (...ts: string[]) => (v: Vida) => { const t = trilhaAtual(v); return !!t && ts.includes(t); };
const DIREITO = ['direito', 'judiciario'];
const DOCENCIA = ['educacao', 'docencia_superior', 'ensino_tecnico'];
const TECNOLOGIA = ['ti', 'dados', 'engenharia', 'eng_industrial', 'arquitetura', 'design', 'tecnico_industrial'];
const SAUDE = ['enfermagem', 'fisioterapia', 'odontologia', 'psicologia', 'nutricao', 'farmacia', 'radiologia', 'saude_publica']; // VIDA 12.5: sem 'cuidado' (a diarista vivia plantão de hospital)
const SEGURANCA = ['pm', 'pm_oficial', 'policia', 'policia_civil', 'bombeiro', 'guarda', 'penal', 'federal', 'pericia', 'vigilancia'];
const BALCAO = ['comercio', 'atendimento', 'administrativo', 'logistica', 'vendas', 'financas', 'contabil', 'alimentacao', 'beleza'];
const OBRA = ['construcao', 'eletrica', 'hidraulica', 'mecanica', 'marcenaria', 'manutencao', 'industria'];
const ESCRITA = ['literatura', 'comunicacao'];
/** VIDA 12.6: as cenas genéricas de escritório (o relatório, a diretoria) só para quem trabalha num. */
// VIDA 71: e só a quem de fato trabalha num (antes, o escritor e o operário também "apresentavam à diretoria"); a Justiça e a inteligência têm a própria mesa.
const deEscritorio126 = (v: Vida) => noTrabalho(v, 'organizacao', 'escritorio') && !naTrilha(...TRILHAS_SEM_ESCRITORIO, 'magistratura', 'ministerio_publico', 'defensoria', 'inteligencia', 'espaco')(v);
/** O serviço combinado, com material e orçamento (o condomínio não pede orçamento ao psicólogo nem ao árbitro). */
const servicoDeObra71 = naTrilhaTardia(['construcao', 'eletrica', 'hidraulica', 'reparos', 'marcenaria', 'mecanica']);
const encomenda71 = naTrilhaTardia(['construcao', 'eletrica', 'hidraulica', 'reparos', 'marcenaria', 'mecanica', 'arquitetura', 'ilustracao', 'imagem', 'costura', 'design']);
const comEquipamento71 = naTrilhaTardia(['construcao', 'eletrica', 'hidraulica', 'reparos', 'marcenaria', 'mecanica', 'costura', 'imagem', 'confeitaria', 'artesanato']);
function naTrilhaTardia(ts: string[]) { return (v: Vida) => { const e = v.trabalho.atual; const t = e ? ocupacaoOuNula(e.ocupacaoId)?.trilha : undefined; return !!t && ts.includes(t) && e!.ocupacaoId !== 'musico_noite'; }; }
/** O nome de gente não perde a maiúscula ("da outra vez: Amanda agradeceu"). */
function minuscula71(v: Vida, t: string) { const p = t.split(/[\s,.]/)[0]; return Object.values(v.pessoas).some(x => x.nome === p) ? t : t.charAt(0).toLowerCase() + t.slice(1); }
const servidor71 = (v: Vida) => v.trabalho.atual?.contrato === 'servidor';
/** As famílias que têm cenas próprias (a cadência do emprego sobe um pouco para elas: o ofício produz história). */
export const TRILHAS_COM_OFICIO = new Set([...DIREITO, ...DOCENCIA, ...TECNOLOGIA, ...SAUDE, ...SEGURANCA, ...BALCAO, ...OBRA, ...ESCRITA, 'limpeza', 'domestico', 'cuidado', 'transporte', 'estrada', 'posto', 'costura', 'confeitaria', 'reciclagem', 'publico', 'fiscal', 'veterinaria', 'educacao_fisica', 'pesquisa', 'seguranca_trabalho',
  // VIDA 71: as que ganharam cena própria (`situacoes71`)
  'predial', 'reparos', 'informal', 'agro', 'pesca', 'trilhos', 'aviacao_cabine', 'aviacao_voo', 'bar', 'eventos', 'turismo', 'dublagem', 'bombeiro_civil', 'treino', 'pilotagem', 'arbitragem', 'midia_esports', 'artesanato', 'ilustracao', 'orquestra', 'analise_esportiva', 'gestao_esportiva', 'comissao_esports', 'agente_esportivo', 'conteudo', 'ensino_musica', 'ensino_danca', 'servico_social', 'biologia', 'imagem']);
const anosNoEmprego = (v: Vida) => { const e = v.trabalho.atual; return e ? (v.t - e.tInicio) / 12 : 0; };
const area = (v: Vida) => v.trabalho.atual?.especialidade;
const PESO_OFICIO = () => 1.8;

/** VIDA 71: a causa e o cliente saíam de sorteios separados ("Causa direito criminal: uma costureira demitida sem acerto"). */
export const CAUSAS71: [RegExp, string, string[]][] = [
  [/trabalh/i, 'trabalhista', ['uma costureira demitida sem acerto', 'um garçom que nunca viu as horas extras']],
  [/fam[ií]lia/i, 'de família', ['um casal brigando pela guarda', 'dois irmãos que não se falam desde o inventário']],
  [/consum/i, 'do consumidor', ['uma cliente cobrada três vezes pela mesma geladeira', 'um pequeno comerciante cobrado em dobro']],
  [/previd|p[uú]blic|tribut/i, 'contra o governo', ['uma aposentada com o benefício cortado', 'um feirante multado por um alvará que tinha']],
  [/crim|penal/i, 'criminal', ['um rapaz acusado de um furto que diz não ter cometido', 'um motorista que bateu e ficou para socorrer']],
  [/empres|contrat|civil|imobili|digital/i, 'de contrato', ['um dono de oficina que pagou por uma máquina que não veio', 'dois sócios que abriram a empresa num aperto de mão']]
];
const causaDeHoje71 = (v: Vida, r: Rng) => { const c = CAUSAS71.find(([re]) => re.test(String(area(v) ?? ''))) ?? r.pick(CAUSAS71.filter(x => x[1] !== 'criminal')); return { causa: c[1], cliente: r.pick(c[2]) }; };

const MODELOS_OFICIO: ModeloSituacao[] = [
  /* --------------------------------------------------------------- Direito */
  { id: 'dir_audiencia', trajetoria: 'emprego', tema: 'dir_caso', peso: PESO_OFICIO, cabe: naTrilha(...DIREITO),
    contexto: (v, r) => causaDeHoje71(v, r),
    titulo: 'A audiência', texto: (_v, d) => `Causa ${d.causa}: ${d.cliente}. Na porta da sala, o advogado do outro lado oferece um acordo menor do que vocês pediram — e pequeno demais para ser recusado sem pensar.`,
    intencoes: [
      { id: 'acordo', texto: 'Levar o acordo ao cliente e recomendar', dica: 'Certo e rápido. Menor do que o direito.', risco: 0.15, fatores: v => [competencia(v), social(v)], desfechos: D('O cliente saiu aliviado — e indicou você para dois conhecidos.', 'Acordo fechado. Ninguém saiu feliz, ninguém saiu sem nada.', 'O cliente aceitou e reclamou depois.', 'O cliente achou que você vendeu a causa e trocou de advogado.', { otimo: { feito: 1, clima: 3 }, pessimo: { clima: -4 } }) },
      { id: 'sustentar', texto: 'Recusar e sustentar a tese na audiência', dica: 'Pode ganhar tudo. Pode perder tudo.', risco: 0.6, fatores: v => [competencia(v), leitura(v), cabeca(v), coragem(v)], desfechos: D('A sentença veio inteira a favor. O caso virou referência no escritório.', 'Ganhou boa parte do pedido.', 'O juiz deu pouco — menos que o acordo.', 'Perdeu a causa. O cliente ficou sem nada, e você com a conta.', { otimo: { feito: 1, clima: 5, nome: 3 }, pessimo: { clima: -6, estresse: 8 } }, { otimo: 'Recusou um acordo pequeno e ganhou a causa inteira na audiência.', pessimo: 'Sustentou uma tese até o fim — e perdeu a causa.' }) },
      { id: 'adiar', texto: 'Pedir tempo para reunir mais provas', dica: 'O cliente espera. A paciência dele, nem sempre.', risco: 0.3, fatores: v => [disciplina(v), leitura(v)], desfechos: D('A prova nova mudou o jogo: o outro lado subiu a proposta.', 'Ganhou tempo e uma testemunha.', 'O adiamento irritou o juiz.', 'O prazo correu — e a prova não veio.', { otimo: { feito: 1 }, pessimo: { clima: -3, estresse: 4 } }) }
    ] },
  { id: 'dir_cliente', trajetoria: 'emprego', tema: 'dir_etica', peso: PESO_OFICIO, cabe: v => naTrilha(...DIREITO)(v) && idade(v) >= 24,
    titulo: 'O cliente que mentiu', texto: () => 'Na véspera do prazo, um documento novo mostra que o seu cliente mentiu para você desde o começo. O caso inteiro estava apoiado na versão dele.',
    intencoes: [
      { id: 'confrontar', texto: 'Chamar o cliente e confrontar', dica: 'A verdade primeiro. Ele pode sumir.', risco: 0.4, fatores: v => [social(v), coragem(v)], desfechos: D('Ele contou o resto. Com a verdade, a defesa ficou melhor do que era.', 'Ele admitiu; vocês refizeram a estratégia.', 'Ele negou e foi embora irritado.', 'Ele trocou de advogado e falou mal de você para quem quisesse ouvir.', { pessimo: { clima: -3, estresse: 5 } }) },
      { id: 'seguir', texto: 'Seguir com o que tem, sem perguntar', dica: 'Mais fácil agora. Pode estourar na sua mão.', risco: 0.55, fatores: v => [F('sorte', 0), leitura(v)], desfechos: D('O outro lado nunca chegou ao documento.', 'Passou.', 'O documento apareceu na audiência — e a sua cara também.', 'O juiz oficiou a ordem dos advogados para apurar sua conduta.', { pessimo: { clima: -8, estresse: 10, nome: -4 } }) },
      { id: 'renunciar', texto: 'Renunciar ao caso', dica: 'Limpo. Perde o honorário.', risco: 0.1, fatores: v => [disciplina(v)], desfechos: D('O sócio mais velho elogiou: "é assim que se faz carreira longa".', 'Saiu do caso sem barulho.', 'O escritório perdeu o cliente — e reclamou.', 'O cliente processou o escritório por abandono. Não ganhou, mas incomodou.', { otimo: { clima: 5 }, ruim: { clima: -2 }, pessimo: { estresse: 6 } }) }
    ] },
  /* ---------------------------------------------------------------- Docência */
  { id: 'doc_turma', trajetoria: 'emprego', tema: 'doc_sala', peso: PESO_OFICIO, cabe: naTrilha(...DOCENCIA),
    contexto: (_v, r) => ({ turma: r.pick(['o oitavo ano da tarde', 'a turma do noturno', 'o primeiro ano que ninguém quer', 'uma turma de trinta e oito']) }),
    titulo: 'A turma difícil', texto: (_v, d) => `Ninguém quer pegar ${d.turma}. Coube a você. Na terceira semana, a aula ainda não começou de verdade nenhuma vez.`,
    intencoes: [
      { id: 'projeto', texto: 'Inventar um projeto que fale com eles', dica: 'Dá trabalho fora do horário. Pode virar a turma.', risco: 0.5, fatores: v => [competencia(v), social(v), F('ideias', (v.mente.cognicao - 55) / 120)], desfechos: D('O projeto virou exposição na escola — e a turma, a mais falada do ano.', 'A turma topou. Nem todos, mas a maioria.', 'Metade aderiu; a outra metade sabotou.', 'O projeto morreu na segunda semana, junto com as suas noites.', { otimo: { feito: 1, clima: 5, humor: 6 }, bom: { estresse: 2 }, pessimo: { estresse: 8 } }, { otimo: 'Pegou a turma que ninguém queria e a transformou com um projeto.' }) },
      { id: 'firme', texto: 'Pulso firme: regras claras e cobrança', dica: 'Funciona com uns, fecha a porta com outros.', risco: 0.35, fatores: v => [disciplina(v), cabeca(v)], desfechos: D('Em um mês, a turma entendeu os limites — e passou a respeitar.', 'A sala ficou em ordem.', 'Ordem, com raiva.', 'Um aluno levou a briga para os pais, e os pais para a direção.', { pessimo: { clima: -5, estresse: 6 } }) },
      { id: 'apoio', texto: 'Pedir apoio à coordenação', dica: 'Divide o peso. Pode parecer fraqueza.', risco: 0.2, fatores: v => [clima(v)], desfechos: D('A coordenação entrou junto e a turma mudou de rumo.', 'Ajudou um pouco.', 'A coordenação prometeu e não veio.', 'Ouviu que "turma difícil faz parte" — e ficou só.', { otimo: { clima: 4 }, pessimo: { estresse: 5 } }) }
    ] },
  { id: 'doc_aluno', trajetoria: 'emprego', tema: 'doc_sala', peso: PESO_OFICIO, cabe: naTrilha(...DOCENCIA),
    contexto: (_v, r) => ({ aluno: r.pick(['um aluno que era o melhor da sala', 'uma aluna quieta da última fileira', 'um aluno que chega sempre com fome']) }),
    titulo: 'O aluno que sumiu', texto: (_v, d) => `Faz duas semanas que ${d.aluno} não aparece. Na lista de chamada, é só mais um nome com falta.`,
    intencoes: [
      { id: 'familia', texto: 'Procurar a família', dica: 'Fora do seu papel — e às vezes é o que salva.', risco: 0.4, fatores: v => [social(v), coragem(v)], desfechos: D('Você descobriu o que estava acontecendo em casa. O aluno voltou — e terminou o ano.', 'O aluno voltou, ainda irregular.', 'A família agradeceu e nada mudou.', 'A família não gostou da visita e reclamou na escola.', { otimo: { feito: 1, humor: 8 }, pessimo: { clima: -3 } }, { otimo: 'Foi atrás de um aluno que tinha sumido — e ele terminou o ano.' }) },
      { id: 'escola', texto: 'Levar o caso à escola e ao conselho', dica: 'O caminho oficial. Mais lento.', risco: 0.2, fatores: v => [clima(v), disciplina(v)], desfechos: D('O caso chegou a quem podia ajudar. O aluno voltou.', 'A escola acompanhou.', 'O caso entrou numa pasta.', 'Quando a resposta veio, o aluno já tinha largado.', { pessimo: { humor: -4 } }) },
      { id: 'programa', texto: 'Seguir o programa: é falta, não é com você', dica: 'Nada muda na sua semana.', risco: 0.25, fatores: () => [F('sorte', 0)], desfechos: D('Ele voltou por conta própria.', 'Voltou, um mês depois.', 'Não voltou.', 'Você soube, no fim do ano, por que ele tinha sumido. E ficou com isso.', { ruim: { humor: -2 }, pessimo: { humor: -5, estresse: 3 } }) }
    ] },
  { id: 'doc_coordenacao', trajetoria: 'emprego', tema: 'doc_carreira', peso: PESO_OFICIO, recarga: 8, cabe: v => naTrilha(...DOCENCIA)(v) && anosNoEmprego(v) >= 4 && (v.trabalho.atual?.desempenho ?? 0) >= 58,
    titulo: 'O convite para coordenar', texto: () => 'A direção quer você na coordenação: menos sala, mais reunião, um pouco mais de salário — e os colegas passando a responder a você.',
    intencoes: [
      { id: 'aceitar', texto: 'Aceitar a coordenação', dica: 'Outra profissão dentro da mesma escola.', risco: 0.4, fatores: v => [competencia(v), lideranca(v), social(v)], desfechos: D('A escola mudou de ritmo com você. Os colegas pediram para continuar.', 'Deu conta, com muito café.', 'As reuniões comeram a sua vida.', 'Os colegas fecharam a cara; no fim do ano, você pediu para voltar à sala.', { otimo: { feito: 1, clima: 6, extra: v => { const e = v.trabalho.atual; if (e) e.salario = Math.round(e.salario * 1.12); } }, bom: { estresse: 4, extra: v => { const e = v.trabalho.atual; if (e) e.salario = Math.round(e.salario * 1.1); } }, ruim: { estresse: 8, extra: v => { const e = v.trabalho.atual; if (e) e.salario = Math.round(e.salario * 1.1); } }, pessimo: { estresse: 8, clima: -4 } }, { otimo: 'Assumiu a coordenação da escola — e a escola mudou de ritmo.' }) },
      { id: 'sala', texto: 'Continuar em sala', dica: 'O que você escolheu fazer da vida.', risco: 0.1, fatores: v => [clima(v)], desfechos: D('A direção respeitou — e passou a ouvir mais você.', 'Seguiu na sala.', 'A direção ficou com pé atrás.', 'O cargo foi para alguém de quem você discorda em tudo.', { otimo: { clima: 3 }, pessimo: { estresse: 4 } }) }
    ] },
  /* ------------------------------------------------- Tecnologia e engenharia */
  { id: 'tec_prazo', trajetoria: 'emprego', tema: 'tec_entrega', peso: PESO_OFICIO, cabe: naTrilha(...TECNOLOGIA),
    contexto: (v, r) => ({ coisa: ['ti', 'dados'].includes(trilhaAtual(v) ?? '') ? r.pick(['o sistema novo do cliente', 'a migração dos dados', 'o aplicativo da campanha']) : r.pick(['o projeto executivo', 'a revisão da estrutura', 'o protótipo da linha nova']) }),
    titulo: 'O prazo impossível', texto: (_v, d) => `Venderam ${d.coisa} para daqui a três semanas. Na conta da equipe, seriam dois meses.`,
    intencoes: [
      { id: 'minimo', texto: 'Entregar o mínimo que funciona e avisar o resto', dica: 'Honesto. O cliente pode não gostar.', risco: 0.3, fatores: v => [competencia(v), social(v)], desfechos: D('O cliente gostou da franqueza; o resto veio na segunda entrega, com prazo de verdade.', 'Entregou o essencial no prazo.', 'O cliente reclamou do que faltou.', 'O cliente escalou a reclamação e a culpa desceu para você.', { otimo: { feito: 1, clima: 4 }, pessimo: { clima: -5 } }) },
      { id: 'noites', texto: 'Virar noites e entregar tudo', dica: 'Pode dar certo. O corpo cobra de qualquer jeito.', risco: 0.55, fatores: v => [competencia(v), F('fôlego', (v.corpo.saude - 60) / 80), cabeca(v)], desfechos: D('Entregou tudo — e virou a pessoa que a empresa chama quando aperta.', 'Entregou, exausto.', 'Entregou com defeitos que voltaram no mês seguinte.', 'Não entregou, e a saúde também não aguentou o mês.', { otimo: { feito: 1, clima: 6, estresse: 6 }, bom: { estresse: 7 }, ruim: { estresse: 9 }, pessimo: { estresse: 12, extra: v => { v.corpo.saude = clamp(v.corpo.saude - 4); } } }, { otimo: 'Virou noites para entregar um projeto impossível — e entregou.' }) },
      { id: 'escopo', texto: 'Brigar pelo escopo com a gerência', dica: 'Se ganhar, a equipe agradece. Se perder, fica marcado.', risco: 0.45, fatores: v => [coragem(v), leitura(v), clima(v)], desfechos: D('A gerência renegociou com o cliente. A equipe passou a confiar em você.', 'Ganhou uma semana.', 'Não ganhou nada e ficou com fama de difícil.', 'A gerência entendeu como insubordinação.', { otimo: { clima: 4, extra: v => { v.mente.estresse = clamp(v.mente.estresse - 3); } }, pessimo: { clima: -8 } }) }
    ] },
  { id: 'tec_falha', trajetoria: 'emprego', tema: 'tec_entrega', peso: PESO_OFICIO, cabe: v => naTrilha(...TECNOLOGIA)(v) && anosNoEmprego(v) >= 1,
    titulo: 'A falha', texto: v => ['ti', 'dados'].includes(trilhaAtual(v) ?? '') ? 'Duas da manhã: o sistema caiu, e o erro está numa parte que você escreveu.' : 'Na vistoria, apareceu uma falha num cálculo que tem a sua assinatura.',
    intencoes: [
      { id: 'assumir', texto: 'Assumir e corrigir na hora', dica: 'A noite é sua. O nome também.', risco: 0.35, fatores: v => [competencia(v), cabeca(v)], desfechos: D('Corrigiu antes do amanhecer e escreveu como evitar de novo. Virou o padrão da equipe.', 'Corrigido.', 'Corrigido — e o relatório lembrou de quem errou.', 'A correção quebrou outra coisa.', { otimo: { feito: 1, clima: 5 }, pessimo: { clima: -6, estresse: 6 } }) },
      { id: 'causa', texto: 'Investigar a causa antes de mexer', dica: 'Mais demorado agora; menos surpresa depois.', risco: 0.25, fatores: v => [leitura(v), disciplina(v)], desfechos: D('A causa era maior que o seu erro — e a sua investigação salvou o resto do projeto.', 'Achou e corrigiu com calma.', 'Demorou, e cobraram a demora.', 'Enquanto investigava, o problema cresceu.', { otimo: { feito: 1, clima: 4 } }) },
      { id: 'outro', texto: 'Apontar a parte de outra equipe', dica: 'Tem um pouco de verdade. Tem muito de risco.', risco: 0.5, fatores: v => [social(v), F('sorte', 0)], desfechos: D('A outra equipe tinha mesmo culpa — e assumiu.', 'Dividiram a culpa.', 'Descobriram que o erro era seu.', 'Descobriram que o erro era seu — e que você tentou empurrar.', { ruim: { clima: -4 }, pessimo: { clima: -10, nome: -3 } }) }
    ] },
  { id: 'tec_novidade', trajetoria: 'emprego', tema: 'tec_carreira', peso: PESO_OFICIO, recarga: 6, cabe: naTrilha(...TECNOLOGIA),
    titulo: 'A ferramenta nova', texto: () => 'Uma ferramenta nova está mudando a área: metade da equipe já usa, a outra metade acha moda. Quem dominar primeiro vai liderar os próximos projetos.',
    intencoes: [
      { id: 'estudar', texto: 'Estudar por conta, à noite', dica: 'Horas suas. Pode virar a sua vantagem.', risco: 0.35, fatores: v => [F('cabeça boa', (v.mente.cognicao - 55) / 80), disciplina(v)], desfechos: D('Em seis meses, você era a referência na empresa — e o mercado notou.', 'Aprendeu o bastante para liderar uma parte.', 'Aprendeu pela metade.', 'A ferramenta mudou de novo antes de você terminar.', { otimo: { feito: 1, estresse: 3, extra: v => { const f = v.caminhos.frentes.programacao; if (f) f.habilidade = clamp(f.habilidade + 4); } }, bom: { estresse: 2 } }, { otimo: 'Estudou sozinho uma tecnologia nova e virou referência na empresa.' }) },
      { id: 'curso', texto: 'Pedir um curso pago pela empresa', dica: 'Depende da chefia.', risco: 0.2, fatores: v => [clima(v)], desfechos: D('A empresa pagou o curso e mandou você ensinar a equipe depois.', 'Curso aprovado.', 'Ficou para o ano que vem.', 'Negado — e o curso foi para outro.', { otimo: { feito: 1, clima: 3 } }) },
      { id: 'esperar', texto: 'Esperar a moda passar', dica: 'Às vezes passa.', risco: 0.4, fatores: () => [F('sorte', 0)], desfechos: D('Passou mesmo. Quem correu, correu à toa.', 'Ninguém cobrou.', 'Você ficou para trás nos projetos novos.', 'O próximo projeto grande foi para quem estudou.', { ruim: { nome: -1 }, pessimo: { nome: -3 } }) }
    ] },
  /* ---------------------------------------------------- Saúde (não médica) */
  { id: 'sau_plantao', trajetoria: 'emprego', tema: 'sau_turno', peso: PESO_OFICIO, cabe: naTrilha('enfermagem', 'radiologia', 'fisioterapia', 'farmacia'),
    titulo: 'O turno que não acaba', texto: () => 'Fim do seu turno. A pessoa que viria render você avisou que não vem, e há pacientes que não podem esperar.',
    intencoes: [
      { id: 'ficar', texto: 'Ficar mais um turno', dica: 'Os pacientes agradecem. O corpo, não.', risco: 0.45, fatores: v => [F('fôlego', (v.corpo.saude - 60) / 80), cabeca(v)], desfechos: D('Uma paciente que você acompanhou naquela madrugada voltou meses depois só para agradecer.', 'A noite passou sem drama.', 'Saiu sem saber o próprio nome.', 'No cansaço, um erro pequeno — que a chefia anotou.', { otimo: { feito: 1, humor: 6, estresse: 4 }, bom: { estresse: 5 }, ruim: { estresse: 8 }, pessimo: { estresse: 9, clima: -5 } }, { otimo: 'Ficou um turno a mais num plantão sem substituto — e uma paciente voltou para agradecer.' }) },
      { id: 'reforco', texto: 'Chamar a chefia e exigir reforço', dica: 'O certo. Às vezes não tem.', risco: 0.25, fatores: v => [coragem(v), clima(v)], desfechos: D('O reforço veio, e a escala foi refeita para não acontecer de novo.', 'Veio alguém de outro setor.', 'Ninguém veio; você ficou de qualquer jeito.', 'Ouviu que "todo mundo dá um jeito".', { otimo: { clima: 3 }, ruim: { estresse: 5 }, pessimo: { estresse: 6 } }) },
      { id: 'ir', texto: 'Passar o plantão e ir para casa', dica: 'O seu limite também é segurança.', risco: 0.2, fatores: v => [disciplina(v)], desfechos: D('Dormiu, voltou inteiro — e trabalhou melhor que todo mundo no dia seguinte.', 'Foi para casa.', 'Cobraram no dia seguinte.', 'Uma reclamação formal por "abandono" — arquivada, mas pesou.', { otimo: { estresse: -4 }, ruim: { clima: -3 }, pessimo: { clima: -6 } }) }
    ] },
  { id: 'sau_paciente', trajetoria: 'emprego', tema: 'sau_cuidado', peso: PESO_OFICIO, cabe: naTrilha(...SAUDE),
    titulo: 'Quem não volta', texto: () => 'Um paciente que precisava continuar o tratamento parou de vir. O telefone dele está na ficha.',
    intencoes: [
      { id: 'ligar', texto: 'Ligar, mesmo fora do horário', dica: 'Pequeno gesto. Às vezes muda tudo.', risco: 0.3, fatores: v => [social(v)], desfechos: D('Ele voltou — e trouxe o irmão, que também precisava.', 'Remarcou.', 'Não atendeu.', 'Atendeu irritado e pediu para não ligarem mais.', { otimo: { feito: 1, humor: 5 } }) },
      { id: 'protocolo', texto: 'Seguir o protocolo: carta e registro', dica: 'Correto e frio.', risco: 0.15, fatores: v => [disciplina(v)], desfechos: D('A carta funcionou.', 'Registrado.', 'Sem resposta.', 'Meses depois, ele voltou pior.', { pessimo: { humor: -4 } }) }
    ] },
  /* ---------------------------------------------------- Segurança pública */
  { id: 'seg_ocorrencia', trajetoria: 'emprego', tema: 'seg_rua', peso: PESO_OFICIO, cabe: v => naTrilha(...SEGURANCA)(v) && !naTrilha('bombeiro', 'pericia', 'penal', 'vigilancia')(v),
    contexto: (_v, r) => ({ onde: r.pick(['uma briga de família que a vizinhança ouviu', 'uma discussão de trânsito que começou a juntar gente', 'um homem transtornado na porta de um posto de saúde']) }),
    titulo: 'A ocorrência', texto: (_v, d) => `O chamado é ${d.onde}. Quando você chega, a situação ainda pode ir para qualquer lado.`,
    intencoes: [
      { id: 'mediar', texto: 'Conversar e baixar a temperatura', dica: 'Pede calma e tempo. Pode não bastar.', risco: 0.45, fatores: v => [social(v), cabeca(v)], desfechos: D('Ninguém se machucou, e a conversa terminou com um aperto de mão. O comando citou o atendimento.', 'Resolveu na conversa.', 'Demorou, e a gente em volta filmou tudo.', 'A situação saiu do controle antes de a conversa dar certo.', { otimo: { feito: 1, clima: 5 }, pessimo: { estresse: 10, clima: -4 } }, { otimo: 'Resolveu uma ocorrência tensa na conversa, sem ninguém se machucar.' }) },
      { id: 'protocolo', texto: 'Seguir o protocolo à risca', dica: 'O previsto. Nem sempre o melhor.', risco: 0.25, fatores: v => [disciplina(v), competencia(v)], desfechos: D('Protocolo cumprido, ocorrência encerrada, relatório elogiado.', 'Encerrada.', 'Cumpriu o protocolo e criou um ressentimento na vizinhança.', 'O protocolo não previa aquilo — e alguém se machucou.', { pessimo: { estresse: 10 } }) },
      { id: 'apoio', texto: 'Pedir apoio e esperar', dica: 'Mais gente, mais segurança. Mais tempo.', risco: 0.2, fatores: v => [clima(v)], desfechos: D('O apoio chegou a tempo e tudo terminou bem.', 'Tudo bem.', 'O apoio demorou; o chamado virou reclamação.', 'Enquanto esperava, a situação piorou.', { pessimo: { estresse: 8 } }) }
    ] },
  { id: 'seg_colega', trajetoria: 'emprego', tema: 'seg_etica', peso: PESO_OFICIO, recarga: 8, cabe: v => naTrilha(...SEGURANCA)(v) && !naTrilha('bombeiro', 'pericia')(v) && anosNoEmprego(v) >= 2,
    titulo: 'O colega que passou do limite', texto: () => 'Você viu um colega de turno passar do limite com alguém detido. Ninguém mais viu — ou todo mundo fingiu não ver.',
    intencoes: [
      { id: 'corregedoria', texto: 'Levar à corregedoria', dica: 'O certo, com preço alto dentro da corporação.', risco: 0.5, fatores: v => [coragem(v), disciplina(v)], desfechos: D('A apuração andou, e outros colegas, aliviados, confirmaram o que você viu.', 'Abriram apuração.', 'A apuração não deu em nada — e o turno passou a evitar você.', 'Transferiram você para longe de casa, "por necessidade do serviço".', { otimo: { humor: 4 }, ruim: { clima: -6, estresse: 6 }, pessimo: { clima: -10, estresse: 10 } }, { otimo: 'Denunciou um colega que passou do limite — e a apuração andou.' }) },
      { id: 'conversar', texto: 'Conversar com ele, cara a cara', dica: 'Pode mudar alguém. Pode virar inimigo.', risco: 0.35, fatores: v => [social(v), coragem(v)], desfechos: D('Ele ouviu — e não fez de novo.', 'Ficou um silêncio pesado entre vocês.', 'Ele riu.', 'Ele avisou o turno inteiro que você "não é de confiança".', { pessimo: { clima: -6, estresse: 6 } }) },
      { id: 'calar', texto: 'Ficar calado', dica: 'A paz do turno. E a sua cabeça?', risco: 0.25, fatores: () => [], desfechos: D('Nada aconteceu.', 'Nada aconteceu — por fora.', 'Você pensa nisso mais do que gostaria.', 'Aconteceu de novo, pior, e você sabia.', { otimo: { nome: 0 }, bom: { estresse: 3 }, ruim: { estresse: 6 }, pessimo: { estresse: 10, humor: -6 } }) }
    ] },
  /* --------------------------------------------- Balcão, escritório, comércio */
  { id: 'bal_cliente', trajetoria: 'emprego', tema: 'bal_publico', peso: PESO_OFICIO, cabe: v => naTrilha(...BALCAO.filter(t => !['financas', 'contabil', 'administrativo', 'logistica', 'vendas'].includes(t)))(v) && !['aux_cozinha', 'cozinheiro', 'padeiro', 'chef'].includes(v.trabalho.atual!.ocupacaoId),
    titulo: 'O cliente furioso', texto: () => 'Um cliente começa a gritar no meio de todo mundo: o problema é real, mas não foi você quem causou.',
    intencoes: [
      { id: 'resolver', texto: 'Resolver no seu limite, ali mesmo', dica: 'Você pode passar da sua alçada.', risco: 0.4, fatores: v => [social(v), cabeca(v), competencia(v)], desfechos: D('O cliente saiu agradecendo — e escreveu um elogio com o seu nome.', 'Resolvido.', 'Resolveu, mas a gerência não gostou do desconto.', 'Prometeu o que não podia, e a conta voltou para você.', { otimo: { feito: 1, clima: 4 }, ruim: { clima: -3 }, pessimo: { clima: -6 } }) },
      { id: 'gerente', texto: 'Chamar a gerência', dica: 'Tira de você. Às vezes, tira a sua autoridade também.', risco: 0.15, fatores: v => [clima(v)], desfechos: D('A gerência resolveu e elogiou como você segurou até ela chegar.', 'A gerência assumiu.', 'O cliente gritou mais com a gerência — e com você.', 'A gerência deu razão ao cliente na sua frente.', { otimo: { clima: 3 }, pessimo: { estresse: 5 } }) },
      { id: 'regra', texto: 'Seguir a regra e não ceder', dica: 'Correto. O cliente não vai achar.', risco: 0.3, fatores: v => [disciplina(v), cabeca(v)], desfechos: D('O cliente se acalmou e acabou entendendo.', 'Ele foi embora reclamando.', 'Uma avaliação péssima com o seu nome.', 'O vídeo da discussão circulou no grupo da cidade.', { ruim: { estresse: 3 }, pessimo: { estresse: 6, clima: -3 } }) }
    ] },
  { id: 'bal_processo', trajetoria: 'emprego', tema: 'bal_melhoria', peso: PESO_OFICIO, recarga: 6, cabe: v => naTrilha(...BALCAO)(v) && anosNoEmprego(v) >= 1,
    titulo: 'O jeito errado de sempre', texto: () => 'Há um processo que todo mundo faz do jeito errado desde antes de você chegar. Você sabe como fazer melhor — mas mexer é mexer no jeito dos outros.',
    intencoes: [
      { id: 'propor', texto: 'Propor a mudança, com números', dica: 'Se a chefia comprar, o mérito é seu.', risco: 0.4, fatores: v => [competencia(v), social(v), clima(v)], desfechos: D('A mudança pegou — e virou padrão em outras unidades. O seu nome foi junto.', 'Aprovaram em parte.', 'Disseram que "agora não é o momento".', 'Os colegas acharam que você queria aparecer.', { otimo: { feito: 1, clima: 5 }, pessimo: { clima: -4 } }, { otimo: 'Mudou um processo errado de anos — e a mudança virou padrão.' }) },
      { id: 'quieto', texto: 'Fazer melhor só a sua parte', dica: 'Sem barulho.', risco: 0.15, fatores: v => [disciplina(v)], desfechos: D('A chefia notou que a sua parte nunca dá problema.', 'A sua parte melhorou.', 'Ninguém notou.', 'Cobraram por fazer "diferente do padrão".', { otimo: { clima: 3 } }) }
    ] },
  /* --------------------------------------------------------- Obra e ofício */
  { id: 'obr_atalho', trajetoria: 'emprego', tema: 'obr_seguranca', peso: PESO_OFICIO, cabe: naTrilha(...OBRA),
    titulo: 'O atalho', texto: () => 'O serviço está atrasado e o encarregado manda pular uma etapa de segurança "só desta vez". Todo mundo está olhando para ver se você topa.',
    intencoes: [
      { id: 'recusar', texto: 'Recusar e fazer do jeito certo', dica: 'Mais lento. Pode irritar quem manda.', risco: 0.35, fatores: v => [coragem(v), competencia(v)], desfechos: D('No dia seguinte, a fiscalização apareceu — e só o seu trabalho passou.', 'Fez certo; atrasou um dia.', 'O encarregado passou a dar o pior serviço para você.', 'Quase foi mandado embora por "atrasar a obra".', { otimo: { feito: 1, clima: 4 }, ruim: { clima: -4 }, pessimo: { clima: -8, estresse: 6 } }, { otimo: 'Recusou um atalho perigoso na obra — e, no dia seguinte, a fiscalização apareceu.' }) },
      { id: 'topar', texto: 'Topar, desta vez', dica: 'O serviço anda. O risco é seu.', risco: 0.55, fatores: v => [F('sorte', 0), F('fôlego', (v.corpo.forma - 55) / 90)], desfechos: D('Deu tudo certo, e o encarregado passou a confiar em você.', 'Ninguém viu nada.', 'Um susto: escapou por pouco.', 'O acidente aconteceu. Meses parado, e a lembrança de que você sabia.', { otimo: { clima: 3 }, ruim: { estresse: 6 }, pessimo: { estresse: 10, extra: (v) => { v.corpo.saude = clamp(v.corpo.saude - 10); v.corpo.forma = clamp(v.corpo.forma - 6); } } }, { pessimo: 'Pulou uma etapa de segurança na obra, a pedido do encarregado — e se acidentou.' }) },
      { id: 'tecnico', texto: 'Chamar o técnico de segurança', dica: 'Ninguém gosta de quem chama. Ninguém se machuca.', risco: 0.25, fatores: v => [disciplina(v), clima(v)], desfechos: D('O técnico parou a frente de serviço e refez o planejamento. O dono da obra agradeceu.', 'O técnico resolveu.', 'Viraram a cara para você no almoço.', 'O técnico não veio, e o encarregado soube quem chamou.', { otimo: { clima: 3 }, ruim: { estresse: 3 }, pessimo: { clima: -6 } }) }
    ] },
  /* ------------------------------------------------------------- Escrita */
  { id: 'esc_editora', trajetoria: 'emprego', tema: 'esc_texto', peso: PESO_OFICIO, cabe: naTrilha(...ESCRITA),
    titulo: 'O texto que querem mudar', texto: v => trilhaAtual(v) === 'literatura' ? 'A editora quer cortar o capítulo de que você mais gosta: "ninguém vai entender".' : 'A chefia quer suavizar o seu texto antes de publicar: "o anunciante não vai gostar".',
    intencoes: [
      { id: 'aceitar', texto: 'Aceitar as mudanças', dica: 'O texto sai. Do jeito deles.', risco: 0.15, fatores: v => [social(v)], desfechos: D('O texto, mais enxuto, teve mais leitores do que tudo o que você já fez.', 'Saiu.', 'Saiu sem gosto.', 'Saiu irreconhecível — com o seu nome.', { pessimo: { humor: -5 } }) },
      { id: 'brigar', texto: 'Brigar pelo texto', dica: 'Pode ganhar. Pode perder o espaço.', risco: 0.55, fatores: v => [coragem(v), F('o texto', (habilidade(v, 'escrita') - 55) / 60)], desfechos: D('Você ganhou — e o trecho que queriam cortar foi o mais citado.', 'Um meio-termo que ainda era seu.', 'Perdeu, e ficou com fama de difícil.', 'Perdeu o espaço: o próximo texto foi para outra pessoa.', { otimo: { feito: 1, nome: 3, humor: 6 }, ruim: { clima: -3 }, pessimo: { clima: -6, estresse: 5 } }, { otimo: 'Brigou pelo próprio texto — e o trecho que queriam cortar foi o mais citado.' }) }
    ] }
];

/** Quem exerce por conta (a advogada do próprio escritório, o eletricista, a revisora freelancer) vive o mesmo ofício. */
const SO_COM_VINCULO = new Set(['seg_ocorrencia', 'seg_colega', 'doc_coordenacao', 'bal_processo', 'sau_plantao', 'obr_atalho']);
const MODELOS_OFICIO_AUTONOMO: ModeloSituacao[] = MODELOS_OFICIO.filter(m => !SO_COM_VINCULO.has(m.id)).map(m => ({ ...m, id: `${m.id}_conta`, trajetoria: 'autonomo' as const }));

/* ------------------------------------------------------------ REWORK 10.5 · EVT-05 / EVT-07 — a arte com nome e memória */

/*
 * Antes, a atuação tinha cinco cenas (e a música, a dança e a escrita pegavam as do set): numa carreira de 30 anos, o
 * "Conflito no set" voltava três vezes, igual, sem colega, sem produção, sem lembrar da outra vez. Agora cada arte tem
 * as suas cenas; o conflito tem a produção (a de agora ou a última), o colega (que fica na sua vida, com a história) e
 * o motivo — e, quando é a mesma pessoa de novo, a cena sabe.
 */
const musico = (v: Vida) => { const e = v.trabalho.atual; const tr = e ? ocupacaoOuNula(e.ocupacaoId)?.trilha : undefined; return tr === 'musica' || tr === 'orquestra'; };
const dancarino = (v: Vida) => { const e = v.trabalho.atual; return !!e && ocupacaoOuNula(e.ocupacaoId)?.trilha === 'danca'; };
const anosDeOficio = (v: Vida) => { const e = v.trabalho.atual; return e ? (v.t - e.tInicio) / 12 : 0; };
const tecnicaDe = (v: Vida, d: 'teatro' | 'musica' | 'danca') => F('técnica', (habilidade(v, d) - 60) / 40);
const nomeArte = (v: Vida) => F('o nome', ((v.notoriedade?.valor ?? 0) - 30) / 150);

/** A produção de agora (ou a última do currículo) e um colega dela, com nome — criado na hora, se preciso (gerador próprio). */
function contextoDeSet(v: Vida, motivos: string[]): Dados {
  const producao = (v.caminhos.audiovisual?.contratos ?? []).filter(c => c.status === 'em_producao').slice(-1)[0];
  const ultimo = (v.caminhos.curriculo ?? []).filter(x => ['teatro', 'serie', 'novela', 'filme', 'curta'].includes(x.tipo)).slice(-1)[0];
  const titulo = producao?.titulo ?? ultimo?.titulo ?? 'a montagem nova';
  const tipo = producao?.tipo ?? ultimo?.tipo ?? 'teatro';
  const r = rngDe(v.id, 'set', v.t, titulo);
  const doElenco = Object.values(v.vinculos).filter(x => v.pessoas[x.pessoaId]?.vivo && !x.parentesco && !x.romance && /^at(or|riz)$/.test(v.pessoas[x.pessoaId].ocupacao ?? '') && v.t - x.tInicio <= 120);
  let p = producao?.pessoaId && v.pessoas[producao.pessoaId]?.vivo && /^at(or|riz)$/.test(v.pessoas[producao.pessoaId].ocupacao ?? '') ? v.pessoas[producao.pessoaId] : doElenco.length ? v.pessoas[r.pick(doElenco).pessoaId] : undefined;
  if (!p) {
    p = criarPessoa(v, r, { genero: r.chance(0.5) ? 'masculino' : 'feminino', idade: Math.max(20, idade(v) + r.int(-8, 8)), municipioId: v.moradia.municipioId });
    p.ocupacao = p.genero === 'feminino' ? 'atriz' : 'ator';
    p.ocupacaoId = 'ator';
    vincular(v, p, { origem: 'trabalho', estagio: 'colega', proximidade: 25, convivio: [] });
  }
  return { titulo, tipo, colega: p.id, nome: p.nome, motivo: r.pick(motivos), lugar: tipo === 'teatro' ? 'o ensaio' : 'o set' };
}
const doColega = (v: Vida, d: Dados, f: (vin: NonNullable<Vida['vinculos'][string]>) => void) => { const vin = v.vinculos[String(d.colega)]; if (vin) f(vin); };

const MODELOS_ARTE: ModeloSituacao[] = [
  { id: 'cena_conflito', trajetoria: 'cena', tema: 'cena_gente', recarga: 8, cabe: atua,
    contexto: v => contextoDeSet(v, ['atrasos e falas mudadas na hora', 'a disputa pelo destaque nas cenas que vocês dividem', 'provocações na frente da equipe', 'críticas à sua interpretação na frente da direção']),
    titulo: (_v, d) => `Conflito ${d.lugar === 'o ensaio' ? 'no ensaio' : 'no set'} de "${d.titulo}"`,
    texto: (_v, d) => `${d.nome}, do elenco de "${d.titulo}", e você vêm se estranhando: ${d.motivo}. Hoje, a provocação foi com você, e ${d.lugar} inteiro viu.`,
    retorno: (v, d) => (v.vinculos[String(d.colega)]?.historia.some(h => /Brigaram (no set|no ensaio)/.test(h.texto)) ? `Não é a primeira vez com ${d.nome}.` : `Não é a primeira vez que um colega de elenco passa do ponto (a outra foi em ${d._antes}).`),
    intencoes: [
      { id: 'enfrentar', texto: 'Enfrentar ali mesmo', dica: 'Resolve rápido — ou vira história de bastidor.', risco: 0.6, fatores: v => [coragem(v), cabeca(v)],
        desfechos: D('O colega recuou, e o set agradeceu em silêncio.', 'A conversa foi dura, e funcionou.', 'Virou uma tarde inteira de clima ruim.', 'A briga vazou para a imprensa.', {
          otimo: { extra: (v, d) => doColega(v, d, vin => { vin.tensao = clamp(vin.tensao + 10); lembrarCom(v, String(d.colega), `Brigaram no set de "${d.titulo}" — e ${d.nome} recuou.`, 'conflito', 1); }) },
          ruim: { extra: (v, d) => doColega(v, d, vin => { vin.tensao = clamp(vin.tensao + 25); vin.conflito = { t: v.t, assunto: `o set de "${d.titulo}"`, gravidade: 2, quem: 'eu' }; lembrarCom(v, String(d.colega), `Brigaram no set de "${d.titulo}".`, 'conflito', 2); }) },
          pessimo: { imagem: 'polemica', extra: (v, d) => doColega(v, d, vin => { vin.tensao = clamp(vin.tensao + 35); vin.conflito = { t: v.t, assunto: `a briga no set de "${d.titulo}"`, gravidade: 3, quem: 'eu' }; lembrarCom(v, String(d.colega), `Brigaram no set de "${d.titulo}" — e a briga saiu nos jornais.`, 'conflito', 3); }) }
        }) },
      { id: 'produtora', texto: 'Levar à produção', dica: 'O caminho formal.', risco: 0.2, fatores: v => [social(v), clima(v)],
        desfechos: D('A produção conversou com o colega. Mudou.', 'Foi registrado.', 'Nada mudou.', 'A produção achou que o problema era você.', {
          bom: { extra: (v, d) => doColega(v, d, vin => { vin.tensao = clamp(vin.tensao + 8); }) },
          pessimo: { clima: -6, extra: (v, d) => doColega(v, d, vin => { vin.tensao = clamp(vin.tensao + 15); lembrarCom(v, String(d.colega), `Levou à produção o que acontecia no set de "${d.titulo}".`, 'conflito', 1); }) }
        }) },
      { id: 'conversar', texto: (_v, d) => `Chamar ${d.nome} para conversar a sós`, dica: 'Pode virar parceria de cena. Pode não dar em nada.', risco: 0.35, fatores: v => [social(v), F('paciência', v.personalidade.tracos.empatia / 300)],
        desfechos: D('A conversa virou parceria: as cenas de vocês ficaram as melhores do trabalho.', 'Fizeram as pazes de trabalho.', 'Educado na frente, igual por trás.', 'A conversa piorou tudo.', {
          otimo: { extra: (v, d) => doColega(v, d, vin => { vin.tensao = 0; vin.proximidade = clamp(vin.proximidade + 15); vin.conflito = undefined; lembrarCom(v, String(d.colega), `Viraram parceiros de cena em "${d.titulo}".`, 'amizade', 2); }) },
          bom: { extra: (v, d) => doColega(v, d, vin => { vin.tensao = clamp(vin.tensao - 10); vin.proximidade = clamp(vin.proximidade + 5); }) },
          pessimo: { extra: (v, d) => doColega(v, d, vin => { vin.tensao = clamp(vin.tensao + 25); vin.conflito = { t: v.t, assunto: `"${d.titulo}"`, gravidade: 2, quem: 'outro' }; }) }
        }, { otimo: 'Uma briga de bastidor virou a melhor parceria de cena de um trabalho.' }) }
    ] },
  { id: 'cena_roteiro', trajetoria: 'cena', tema: 'cena_texto', peso: () => 0.9, cabe: atua,
    contexto: v => contextoDeSet(v, ['corte de orçamento', 'uma pesquisa de audiência', 'a direção nova']),
    titulo: (_v, d) => `O texto de "${d.titulo}" mudou`,
    texto: (_v, d) => `Por causa de ${d.motivo}, o texto de "${d.titulo}" foi reescrito — e a sua personagem perdeu as melhores cenas.`,
    intencoes: [
      { id: 'aceitar', texto: 'Aceitar e fazer o melhor do que sobrou', dica: 'Profissional. E pequeno.', risco: 0.25, fatores: v => [disciplina(v), tecnicaDe(v, 'teatro')], desfechos: D('Do pouco que sobrou, você fez a cena que todo mundo comentou.', 'Fez o trabalho, sem brilho e sem queixa.', 'Passou despercebido.', 'A personagem sumiu no meio da história.', { otimo: { noto: 1 } }, { otimo: 'Com a personagem cortada, fez a cena mais comentada do trabalho.' }) },
      { id: 'negociar', texto: 'Pedir uma conversa com quem escreve', dica: 'Às vezes devolvem uma cena.', risco: 0.4, fatores: v => [social(v), nomeArte(v)], desfechos: D('A autora ouviu e escreveu uma cena nova para você.', 'Voltou uma cena das cortadas.', 'Ouviram, e nada mudou.', 'Ficou com fama de quem reclama do texto.', { pessimo: { clima: -5 } }) },
      { id: 'sair', texto: 'Pedir para sair do trabalho', dica: 'O nome agradece ou paga.', risco: 0.6, fatores: v => [coragem(v), nomeArte(v)], desfechos: D('Saiu — e a produção maior que viu tudo chamou você no mês seguinte.', 'Saiu sem barulho.', 'Saiu, e o mercado comentou.', 'Saiu, e duas produções deixaram de chamar.', { otimo: { nome: 3 }, pessimo: { nome: -3 } }) }
    ] },
  { id: 'cena_intima', trajetoria: 'cena', tema: 'cena_limite', peso: () => 0.6, recarga: 10, cabe: v => atua(v) && idade(v) >= 18,
    titulo: 'A cena que não estava combinada', texto: () => 'No dia da gravação, a direção quer uma cena mais exposta do que o combinado no contrato. Ninguém mencionou preparação.',
    intencoes: [
      { id: 'coordenacao', texto: 'Pedir preparação e o que foi combinado por escrito', dica: 'O certo. Atrasa o dia.', risco: 0.2, fatores: v => [coragem(v), social(v)], desfechos: D('A produção chamou uma coordenação de cena: o dia atrasou, e a cena saiu bem — do jeito combinado.', 'Gravaram o combinado.', 'Gravaram o combinado, com cara feia.', 'Disseram que você "complica" — e a direção ficou com isso.', { otimo: { humor: 4 }, pessimo: { clima: -6 } }, { otimo: 'Exigiu preparação e o que estava no contrato numa cena difícil — e a produção respeitou.' }) },
      { id: 'recusar', texto: 'Recusar a mudança', dica: 'O limite é seu.', risco: 0.3, fatores: v => [coragem(v), nomeArte(v)], desfechos: D('A cena foi refeita do jeito combinado — e outras atrizes e atores agradeceram depois.', 'Fizeram do jeito combinado.', 'O clima pesou até o fim do trabalho.', 'Cortaram a sua participação no restante.', { pessimo: { nome: -2 } }) },
      { id: 'fazer', texto: 'Fazer como pedem', dica: 'Resolve o dia. Pode pesar depois.', risco: 0.45, fatores: v => [tecnicaDe(v, 'teatro')], desfechos: D('A cena ficou forte, e você não se arrependeu.', 'A cena entrou.', 'A cena entrou — e você saiu mal do set.', 'A cena entrou, e você passou meses pensando nela.', { ruim: { estresse: 6, humor: -3 }, pessimo: { estresse: 10, humor: -6 } }) }
    ] },
  { id: 'cena_tipo', trajetoria: 'cena', tema: 'cena_rumo', peso: () => 0.8, cabe: v => atua(v) && (v.caminhos.curriculo ?? []).length >= 5,
    titulo: 'Sempre o mesmo papel', texto: v => `Mais uma proposta para ${v.eu.genero === 'feminino' ? 'a mesma mulher' : 'o mesmo homem'} de sempre: o papel que o mercado decidiu que é seu.`,
    intencoes: [
      { id: 'aceitar', texto: 'Aceitar: paga as contas', dica: 'Seguro. O rótulo fica.', risco: 0.15, fatores: v => [disciplina(v)], desfechos: D('Fez de novo — e fez melhor do que nunca.', 'Mais um trabalho.', 'O rótulo ficou mais grudado.', 'Uma crítica chamou de "previsível".', { otimo: { dinheiro: 6000 }, bom: { dinheiro: 4000 } }) },
      { id: 'esperar', texto: 'Recusar e esperar algo diferente', dica: 'Pode não vir.', risco: 0.55, fatores: v => [nomeArte(v), coragem(v)], desfechos: D('Veio um papel que ninguém imaginava para você — e funcionou.', 'Veio, mais tarde, um papel diferente.', 'Um ano mais magro.', 'Nada veio, e o dinheiro apertou.', { otimo: { nome: 3, noto: 1 }, ruim: { dinheiro: -3000 }, pessimo: { dinheiro: -6000, estresse: 5 } }, { otimo: 'Recusou o papel de sempre — e o diferente que veio depois mudou a carreira.' }) },
      { id: 'teste', texto: 'Pedir para fazer teste para outro papel na mesma produção', dica: 'Mostrar o que ninguém pediu.', risco: 0.45, fatores: v => [tecnicaDe(v, 'teatro'), social(v)], desfechos: D('Ganhou o outro papel — e a produção.', 'Ficou com o papel de sempre, mas com mais cenas.', 'Não deram o teste.', 'Ficou com fama de difícil.', { otimo: { nome: 3 } }) }
    ] },
  { id: 'cena_entrevista', trajetoria: 'cena', tema: 'cena_publico', peso: () => 0.8, cabe: v => atua(v) && (v.notoriedade?.valor ?? 0) >= 25,
    titulo: 'A pergunta da entrevista', texto: () => 'No meio de uma entrevista de divulgação, a apresentadora muda de assunto e pergunta sobre a sua vida pessoal — ao vivo.',
    intencoes: [
      { id: 'responder', texto: 'Responder com franqueza', dica: 'Aproxima o público. Expõe.', risco: 0.5, fatores: v => [social(v), cabeca(v)], desfechos: D('A resposta virou o trecho mais compartilhado da semana — com carinho.', 'O público gostou da franqueza.', 'Virou assunto mais do que você queria.', 'A frase foi tirada de contexto e virou polêmica.', { otimo: { noto: 2, imagem: 'boa' }, pessimo: { imagem: 'polemica', estresse: 6 } }) },
      { id: 'desviar', texto: 'Desviar com humor', dica: 'Elegante, se sair bem.', risco: 0.35, fatores: v => [social(v), F('presença', (habilidade(v, 'teatro') - 60) / 80)], desfechos: D('A resposta engraçada virou meme do bom.', 'Desviou bem.', 'Ficou um silêncio esquisito.', 'O desvio pareceu arrogância.', { otimo: { noto: 1, imagem: 'boa' }, pessimo: { imagem: 'polemica' } }) },
      { id: 'encerrar', texto: 'Dizer que não fala disso', dica: 'Limite claro. Pode parecer frio.', risco: 0.2, fatores: v => [coragem(v)], desfechos: D('O limite foi respeitado — e elogiado.', 'Seguiram para o trabalho.', 'Comentaram que você é "fechado".', 'Disseram que você foi grosseiro ao vivo.', { pessimo: { imagem: 'polemica' } }) }
    ] },
  { id: 'cena_estreia', trajetoria: 'cena', tema: 'cena_palco', peso: () => 0.9, cabe: atua,
    contexto: v => contextoDeSet(v, ['a casa cheia', 'a crítica na plateia', 'a família na primeira fila']),
    titulo: (_v, d) => `A estreia de "${d.titulo}"`, texto: (_v, d) => `Noite de estreia de "${d.titulo}", com ${d.motivo}. Dez minutos antes de entrar, a garganta fecha.`,
    intencoes: [
      { id: 'ritual', texto: 'Fazer o ritual de sempre e entrar', dica: 'O corpo sabe o caminho.', risco: 0.25, fatores: v => [disciplina(v), cabeca(v)], desfechos: D('A melhor apresentação da sua vida, segundo quem viu.', 'Uma estreia firme.', 'Tropeçou num texto; ninguém percebeu, você sim.', 'Um branco no meio da cena principal.', { otimo: { noto: 1 } }, { otimo: 'Fez a melhor estreia da carreira — segundo quem viu.' }) },
      { id: 'arriscar', texto: 'Mudar a marcação no impulso', dica: 'Ou vira a noite, ou vira bronca.', risco: 0.65, fatores: v => [coragem(v), tecnicaDe(v, 'teatro')], desfechos: D('O impulso virou a cena da noite — e ficou na temporada.', 'Funcionou.', 'O elenco ficou perdido por um minuto.', 'Atrapalhou a cena de um colega, que não perdoou.', { otimo: { noto: 1, nome: 3 } }) }
    ] },
  { id: 'cena_mentoria', trajetoria: 'cena', tema: 'cena_gente', peso: () => 0.8, cabe: v => atua(v) && anosDeOficio(v) >= 12,
    contexto: (_v, r) => ({ f: r.chance(0.5) ? 1 : 0 }),
    titulo: 'Quem está começando', texto: (_v, d) => (d.f ? 'Uma atriz jovem do elenco, talentosa e perdida, pede para você ver o trabalho dela antes do teste mais importante da vida.' : 'Um ator jovem do elenco, talentoso e perdido, pede para você ver o trabalho dele antes do teste mais importante da vida.'),
    intencoes: (_v, d) => { const ele = d.f ? 'ela' : 'ele', Ele = d.f ? 'Ela' : 'Ele', dele = d.f ? 'dela' : 'dele', o = d.f ? 'a' : 'o'; return [
      { id: 'ajudar', texto: `Passar as tardes ensaiando com ${ele}`, dica: 'Tempo seu. Um nome a mais no mundo.', risco: 0.2, fatores: v => [social(v), tecnicaDe(v, 'teatro')], desfechos: D(`${Ele} passou e, no discurso de um prêmio anos depois, disse o seu nome.`, `${Ele} passou no teste.`, `${Ele} não passou, mas agradeceu.`, `${Ele} não passou e sumiu.`, { otimo: { humor: 6, nome: 2 } }, { otimo: `Ajudou ${d.f ? 'uma atriz' : 'um ator'} que começava e ouviu o próprio nome no discurso ${dele}, anos depois.` }) },
      { id: 'indicar', texto: 'Indicar para um agente conhecido', dica: `Rápido. A porta abre; o resto é ${dele}.`, risco: 0.3, fatores: v => [nomeArte(v)], desfechos: D('O agente adorou e agradeceu a indicação.', 'Indicado.', 'O agente nem respondeu.', 'O agente achou que você indicou mal.', {}) },
      { id: 'nao', texto: 'Dizer que não tem tempo', dica: 'Verdade, às vezes.', risco: 0.1, fatores: () => [], desfechos: D(`${Ele} entendeu.`, 'Seguiu a vida.', `${Ele} ficou chatead${o}.`, `${Ele} contou para o elenco.`, {}) }
    ]; } },
  { id: 'cena_dirigir', trajetoria: 'cena', tema: 'cena_rumo', peso: () => 0.7, recarga: 12, cabe: v => atua(v) && anosDeOficio(v) >= 15,
    titulo: 'Um convite para dirigir', texto: () => 'Uma companhia convida você para dirigir a próxima montagem: menos dinheiro que atuar, outra cadeira, outro medo.',
    intencoes: [
      { id: 'aceitar', texto: 'Aceitar e dirigir', dica: 'Um ano inteiro de outra coisa.', risco: 0.5, fatores: v => [lideranca(v), tecnicaDe(v, 'teatro')], desfechos: D('A montagem foi a mais elogiada da temporada — e a crítica descobriu quem não esperava na cadeira da direção.', 'Uma montagem honesta.', 'O elenco não comprou a sua ideia.', 'A montagem fechou antes do previsto.', { otimo: { nome: 4, noto: 1 }, pessimo: { dinheiro: -4000 } }, { otimo: 'Dirigiu pela primeira vez — e a montagem foi a mais elogiada da temporada.' }) },
      { id: 'codirigir', texto: 'Dividir a direção com alguém de confiança', dica: 'Menos risco, menos seu.', risco: 0.3, fatores: v => [social(v), lideranca(v)], desfechos: D('Funcionou tanto que viraram dupla.', 'Uma boa experiência.', 'As duas visões brigaram.', 'Terminaram sem se falar.', {}) },
      { id: 'recusar', texto: 'Recusar: o seu lugar é em cena', dica: 'Sem risco.', risco: 0.1, fatores: () => [], desfechos: D('Ficou em cena e fez um ano bonito.', 'Recusado.', 'Viu outra pessoa dirigir e pensou "eu faria".', 'A companhia não chamou mais.', {}) }
    ] },
  { id: 'cena_exclusividade', trajetoria: 'cena', tema: 'cena_rumo', peso: () => 0.6, recarga: 12, cabe: v => atua(v) && haTV(v) && v.c42?.art?.contrato?.tipo !== 'emissora' && (v.notoriedade?.valor ?? 0) >= 35,
    titulo: 'O contrato de exclusividade', texto: () => 'Uma emissora oferece um contrato de exclusividade por três anos: salário fixo, e só trabalhar com ela.',
    intencoes: [
      { id: 'assinar', texto: 'Assinar', dica: 'Estabilidade. A emissora escolhe os papéis.', risco: 0.2, fatores: v => [nomeArte(v)], desfechos: D('Três anos de bons papéis e conta em dia.', 'Estabilidade.', 'Papéis menores do que esperava, presos ao contrato.', 'A emissora encostou você na geladeira.', { otimo: { dinheiro: 30000 }, bom: { dinheiro: 20000 }, ruim: { dinheiro: 15000, humor: -3 }, pessimo: { dinheiro: 15000, nome: -3 } }) },
      { id: 'recusar', texto: 'Recusar e seguir livre', dica: 'Liberdade e incerteza.', risco: 0.45, fatores: v => [nomeArte(v), coragem(v)], desfechos: D('Livre, fez o filme que mudou tudo.', 'Seguiu livre.', 'Um ano de pouco trabalho.', 'A emissora não chamou mais.', { otimo: { nome: 3 }, ruim: { dinheiro: -3000 } }) }
    ] },
  /* A música */
  { id: 'mus_casa_vazia', trajetoria: 'cena', tema: 'mus_palco', cabe: musico,
    titulo: 'A casa vazia', texto: () => 'O show estava marcado havia meses. Na hora de subir, vinte pessoas numa casa para trezentas.',
    intencoes: [
      { id: 'tocar', texto: 'Tocar como se estivesse lotado', dica: 'Quem veio vai lembrar.', risco: 0.3, fatores: v => [tecnicaDe(v, 'musica'), disciplina(v)], desfechos: D('Os vinte filmaram tudo — e o vídeo correu.', 'Um show bonito para quem veio.', 'O cachê não pagou a banda.', 'A casa não chamou de novo.', { otimo: { noto: 1 }, ruim: { dinheiro: -1500 }, pessimo: { dinheiro: -1500 } }) },
      { id: 'roda', texto: 'Descer do palco e tocar no meio do público', dica: 'Íntimo. Ou estranho.', risco: 0.5, fatores: v => [coragem(v), social(v)], desfechos: D('Virou a noite mais lembrada da turnê.', 'Foi bonito.', 'Ficou esquisito.', 'O som não funcionou longe do palco.', {}) },
      { id: 'cancelar', texto: 'Cancelar e remarcar', dica: 'Poupa a banda. Queima a data.', risco: 0.2, fatores: v => [social(v)], desfechos: D('A data nova lotou.', 'Remarcado.', 'A casa reclamou.', 'A casa cobrou multa.', { pessimo: { dinheiro: -2000 } }) }
    ] },
  { id: 'mus_parceria', trajetoria: 'cena', tema: 'mus_gente', cabe: musico,
    titulo: 'A parceria', texto: () => 'Um artista mais conhecido chama você para uma música juntos — com a condição de ficar com a maior parte dos direitos.',
    intencoes: [
      { id: 'aceitar', texto: 'Aceitar as condições', dica: 'Visibilidade agora, pouco dinheiro depois.', risco: 0.35, fatores: v => [tecnicaDe(v, 'musica')], desfechos: D('A música estourou — e o seu nome foi junto.', 'A parceria trouxe público novo.', 'A música passou em branco.', 'Ele levou o crédito inteiro na imprensa.', { otimo: { noto: 2, nome: 3 } }, { otimo: 'Uma parceria com um nome conhecido estourou — e levou o seu junto.' }) },
      { id: 'negociar', texto: 'Negociar os direitos', dica: 'Pode perder a parceria.', risco: 0.5, fatores: v => [coragem(v), social(v)], desfechos: D('Ele topou dividir meio a meio.', 'Um acordo melhor.', 'Ele desistiu da parceria.', 'Ele desistiu e falou mal de você no meio.', {}) },
      { id: 'recusar', texto: 'Recusar', dica: 'A música continua sua.', risco: 0.1, fatores: () => [], desfechos: D('Você gravou sozinho — e foi bem.', 'Seguiu o seu caminho.', 'Viu a vaga ir para outro.', 'O outro estourou com a vaga que era sua.', {}) }
    ] },
  { id: 'mus_gravadora', trajetoria: 'cena', tema: 'mus_rumo', peso: () => 0.8, recarga: 10, cabe: v => musico(v) && (v.caminhos.obras ?? []).length >= 1,
    titulo: 'A gravadora', texto: () => 'Uma gravadora oferece contrato: lançamento grande, adiantamento — e a palavra final sobre o repertório.',
    intencoes: [
      { id: 'assinar', texto: 'Assinar', dica: 'Estrutura e controle deles.', risco: 0.4, fatores: v => [nomeArte(v), tecnicaDe(v, 'musica')], desfechos: D('O disco chegou a lugares que você nunca alcançaria sozinho.', 'Um lançamento bem cuidado.', 'Mudaram o repertório inteiro.', 'O disco ficou na gaveta da gravadora.', { otimo: { noto: 2, dinheiro: 15000 }, bom: { dinheiro: 10000 }, pessimo: { humor: -6 } }) },
      { id: 'independente', texto: 'Seguir independente', dica: 'Tudo seu: o controle e a conta.', risco: 0.3, fatores: v => [disciplina(v), tecnicaDe(v, 'musica')], desfechos: D('Independente, o disco achou o público dele — e o dinheiro ficou com você.', 'Seguiu do seu jeito.', 'Faltou estrutura para o lançamento.', 'O dinheiro acabou antes do disco.', { ruim: { dinheiro: -3000 }, pessimo: { dinheiro: -6000 } }) }
    ] },
  /* A dança */
  { id: 'dan_coreografo', trajetoria: 'cena', tema: 'dan_gente', cabe: dancarino,
    titulo: 'O coreógrafo novo', texto: () => 'A companhia trocou de coreógrafo, e o novo não gosta do seu jeito de dançar. Os ensaios viraram correção pública.',
    intencoes: [
      { id: 'adaptar', texto: 'Se adaptar ao estilo dele', dica: 'Aprender dói.', risco: 0.3, fatores: v => [disciplina(v), tecnicaDe(v, 'danca')], desfechos: D('No fim da temporada, ele escolheu você para o solo.', 'Encontrou um meio-termo.', 'O corpo reclamou do estilo novo.', 'Ele tirou você do elenco principal.', { otimo: { nome: 3 }, ruim: { estresse: 5 } }) },
      { id: 'conversar', texto: 'Pedir uma conversa', dica: 'Ou ele ouve, ou anota.', risco: 0.4, fatores: v => [social(v), coragem(v)], desfechos: D('Ele ouviu, e passou a usar o seu jeito na coreografia.', 'Ficou mais leve.', 'Nada mudou.', 'Ele achou que era desafio.', {}) }
    ] },
  { id: 'dan_lesao', trajetoria: 'cena', tema: 'dan_corpo', peso: () => 0.8, cabe: v => dancarino(v) && idade(v) >= 22,
    titulo: 'A dor antes da estreia', texto: () => 'Uma dor no tornozelo há uma semana. A estreia é sábado, e não há substituto ensaiado.',
    intencoes: [
      { id: 'dancar', texto: 'Dançar assim mesmo', dica: 'A noite é sua. O corpo cobra.', risco: 0.6, fatores: v => [F('corpo', (v.corpo.forma - 65) / 70), cabeca(v)], desfechos: D('Dançou a noite inteira e só sentiu no dia seguinte.', 'Segurou.', 'Errou uma sequência por causa da dor.', 'O tornozelo não aguentou no meio do espetáculo.', { pessimo: { extra: v => { v.corpo.saude = clamp(v.corpo.saude - 8); v.corpo.forma = clamp(v.corpo.forma - 8); } } }) },
      { id: 'parar', texto: 'Avisar e não dançar', dica: 'O corpo agradece; a companhia, nem sempre.', risco: 0.2, fatores: v => [social(v)], desfechos: D('A companhia ajustou o espetáculo e esperou você voltar.', 'Uma noite fora.', 'Outra pessoa ficou com o papel por um tempo.', 'Outra pessoa ficou com o papel de vez.', { pessimo: { nome: -3 } }) }
    ] }
];

/** REWORK 11 · CAR-11.9: as cenas que lembram (o ex-clube, o título, o atrito, a dispensa superada, o banco que volta). */
const MODELOS_COM_MEMORIA = modelosComMemoria({ F, D, DT, trajetoria: trajetoriaDeSituacao, coragem, social, disciplina, leitura, cabeca, tecnica: v => (v.caminhos.esporte?.modalidade === 'futebol' ? tecnicaFut(v) : F('técnica', (habilidade(v, v.caminhos.esporte?.modalidade ?? 'futebol') - barraDaDivisao(v.caminhos.esporte?.modalidade ?? 'futebol', v.caminhos.esporte?.nivel ?? 1)) / 12)), nomeNoElenco: nomeFut, nomeTec, vestiario: v => (passagemAtual(v) ? vestiarioF(v) : F('vestiário', 0)) });

export const MODELOS: ModeloSituacao[] = [...MODELOS_FUTEBOL, ...MODELOS_FUTEBOL_MAIS, ...MODELOS_COM_MEMORIA, ...MODELOS_PROFISSOES, ...MODELOS_ESPORTES, ...MODELOS_MILITAR, ...MODELOS_POLITICA, ...MODELOS_POLITICA_BASE, ...MODELOS_RURAL, ...MODELOS_UNIVERSIDADE, ...MODELOS_MEDICINA_MAIS, ...MODELOS_TECNICO, ...MODELOS_OFICIO, ...MODELOS_OFICIO_AUTONOMO, ...MODELOS_ARTE, ...MODELOS_ARTE_11, ...MODELOS_125, ...MODELOS_126, ...MODELOS_71, ...MODELOS_ESPORTS28];

/** As situações vividas, para a tela (as mais recentes primeiro). */
export function momentosDaCarreira(v: Vida, n = 8): { ano: number; texto: string; desfecho: Desfecho; intencao: string }[] {
  return (v.caminhos.situacoes ?? []).slice(-n).reverse().map(x => ({ ano: anoDe(x.t), texto: x.texto, desfecho: x.desfecho, intencao: x.intencao }));
}

/* ------------------------------------------------------------ REWORK 11 · CAR-11.9: os momentos POR CARREIRA */

/** O que entra na lista de uma carreira: a decisão vivida, a consequência de algo anterior, o marco automático. */
export type TipoDeMomento = 'decisao' | 'consequencia' | 'marco';
export interface ItemDeMomento { t: number; ano: number; tipo: TipoDeMomento; texto: string; desfecho?: Desfecho; intencao?: string }
export interface MomentosDeUmaCarreira { trajetoria: string; titulo: string; atual: boolean; itens: ItemDeMomento[] }

const NOME_DA_TRAJETORIA: Record<string, string> = { futebol: 'Futebol', basquete: 'Basquete', tenis: 'Tênis', atleta: 'Esporte', tecnico: 'No banco (técnico)', medicina: 'Medicina', academia: 'Vida acadêmica', cena: 'Arte', negocio: 'Negócio próprio', autonomo: 'Por conta própria', emprego: 'Emprego', militar: 'Carreira militar', politica: 'Política', rural: 'Campo', universidade: 'Universidade' };
const trajetoriaDoEsporte = (d: string) => (d === 'futebol' || d === 'basquete' || d === 'tenis' ? d : 'atleta');

/** Os marcos automáticos de uma carreira esportiva (estreia, transferências, palmarés) — o que o motor já simulou. */
function marcosDoEsporte(v: Vida): { tr: string; item: ItemDeMomento }[] {
  const out: { tr: string; item: ItemDeMomento }[] = [];
  const pal = v.caminhos.palmares ?? [];
  for (const c of carreirasEsportivas(v)) {
    const ts = c.temporadas ?? [];
    if (!ts.length) continue;
    const tr = trajetoriaDoEsporte(c.modalidade);
    const de = ts[0].ano, ate = c.fase === 'encerrada' ? ts[ts.length - 1].ano : Infinity;
    const t0 = (de - anoDe(0)) * 12;
    out.push({ tr, item: { t: t0, ano: de, tipo: 'marco', texto: c.modalidade === 'tenis' ? 'Primeira temporada no circuito profissional.' : `Primeira temporada no profissional, ${peloClube(ts[0].clube)}.` } });
    for (const x of c.transferencias ?? []) if (anoDe(x.t) >= de - 1 && anoDe(x.t) <= ate) out.push({ tr, item: { t: x.t, ano: anoDe(x.t), tipo: 'marco', texto: `Transferência ${doClube(x.de)} para ${oClube(x.para)}${x.taxa > 0 ? ', com taxa de compra' : ''}.` } });
    for (const p of pal) if (p.modalidade === c.modalidade && p.ano >= de - 1 && p.ano <= ate + 1 && p.tipo !== 'marco') out.push({ tr, item: { t: p.t, ano: p.ano, tipo: 'marco', texto: `${p.texto.replace(/\.$/, '')}.` } });
  }
  const tec = v.caminhos.tecnico;
  for (const p of tec?.passagens ?? []) {
    out.push({ tr: 'tecnico', item: { t: p.desde, ano: anoDe(p.desde), tipo: 'marco', texto: p.selecao ? `Assumiu ${aSelecaoDe(p.clube)}.` : `Assumiu o comando ${doClube(p.clube)}.` } });
    for (const t of p.temporadas) {
      const tt = (t.ano - anoDe(0)) * 12 + 11;
      for (const titulo of t.titulos ?? []) out.push({ tr: 'tecnico', item: { t: tt, ano: t.ano, tipo: 'marco', texto: `Título como técnico: ${titulo}.` } });
      if (t.acesso) out.push({ tr: 'tecnico', item: { t: tt, ano: t.ano, tipo: 'marco', texto: `Acesso com ${oClube(p.clube)}.` } });
      if (t.rebaixamento) out.push({ tr: 'tecnico', item: { t: tt, ano: t.ano, tipo: 'marco', texto: `Rebaixamento com ${oClube(p.clube)}.` } });
    }
  }
  return out;
}
const aSelecaoDe = (nome: string) => (/^sele/i.test(nome) ? `a ${nome.charAt(0).toLowerCase()}${nome.slice(1)}` : `a seleção (${nome})`);

/**
 * REWORK 11 · CAR-11.9 — os momentos agrupados por carreira (a de agora primeiro; as anteriores depois, da mais recente):
 * as decisões vividas, as consequências (as cenas que lembram) e os marcos automáticos. Antes, a tela mostrava as 8
 * últimas situações de TODAS as trajetórias misturadas — e a carreira anterior sumia.
 */
export function momentosPorCarreira(v: Vida): MomentosDeUmaCarreira[] {
  const grupos = new Map<string, ItemDeMomento[]>();
  const pôr = (tr: string, x: ItemDeMomento) => { const l = grupos.get(tr); if (l) l.push(x); else grupos.set(tr, [x]); };
  for (const x of v.caminhos.situacoes ?? []) pôr(x.trajetoria, { t: x.t, ano: anoDe(x.t), tipo: modeloDaSituacao(x.id)?.natureza === 'consequencia' ? 'consequencia' : 'decisao', texto: x.texto, desfecho: x.desfecho, intencao: x.intencao });
  for (const { tr, item } of marcosDoEsporte(v)) pôr(tr, item);
  const atual = trajetoriaDeSituacao(v);
  const ordem: Record<TipoDeMomento, number> = { marco: 0, consequencia: 1, decisao: 2 };
  return [...grupos.entries()]
    .map(([tr, itens]) => ({ trajetoria: tr, titulo: NOME_DA_TRAJETORIA[tr] ?? tr, atual: tr === atual, itens: itens.sort((a, b) => b.t - a.t || ordem[a.tipo] - ordem[b.tipo]) }))
    .sort((a, b) => Number(b.atual) - Number(a.atual) || b.itens[0].t - a.itens[0].t);
}

/** Escreve a memória de um desfecho marcante na Linha da Vida (o resto fica só no registro da carreira). */
export function memoriaDaSituacao(v: Vida, memoria: string | undefined, desfecho: Desfecho): void {
  if (!memoria) return;
  escrever(v, { texto: memoria, relevancia: desfecho === 'otimo' ? 'biografia' : 'cotidiano', tema: 'trabalho', tom: desfecho === 'otimo' || desfecho === 'bom' ? 'bom' : 'ruim', escolha: true });
}
