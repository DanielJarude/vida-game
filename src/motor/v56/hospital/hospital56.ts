/**
 * VIDA 56 · A DIREÇÃO DO HOSPITAL: o médico e a enfermagem do hospital que passam a responder por ele.
 *
 *   a escada      chefe de serviço; diretor clínico (eleito pelo corpo clínico, voto direto e secreto); diretor técnico
 *                 (nomeado por quem mantém o hospital, sempre médico, responde pelo hospital perante o conselho);
 *                 diretor-geral (o médico, ou quem veio da chefia de enfermagem). O emprego continua: o cargo soma uma
 *                 gratificação ao salário enquanto dura;
 *   o hospital    público, filantrópico ou particular. Leitos, ocupação, fila do pronto-socorro, caixa, qualidade, moral
 *                 da equipe, e dois grupos que decidem a escada: o corpo clínico e quem mantém o hospital;
 *   as obras      abrir leitos, a UTI, o tomógrafo, reformar o pronto-socorro, a acreditação (ficam no prédio para
 *                 sempre); os plantonistas e o mutirão de cirurgias (valem pelo ano). Cada uma custa do caixa;
 *   a mesa        casos com data: a última vaga da UTI, o surto de infecção, a tabela do sistema público, a glosa do
 *                 plano, a organização social, a epidemia nova, a pandemia, o ataque ao sistema, o piso da enfermagem;
 *   a época       no Brasil, antes de 1990 o hospital público atende pelo instituto da previdência (quem tem carteira);
 *                 depois, pelo sistema único. A UTI, o tomógrafo e a acreditação só existem a partir da sua data.
 *
 * As chances e os números são regra de jogo. Fontes em `docs/VIDA56-FONTES.md`.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { flex, ge } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { paisDaVida } from '../../mundo/vida';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { abalar } from '../../sistemas/abalo';
import { marcar } from '../../sistemas/marcas';
import { receberGanho } from '../../sistemas/fortuna129';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { nome42 } from '../../v42/comum42';
import type { OpHospital56 } from '../ops56';

/* ------------------------------------------------------------------ o estado */

export type CargoHosp56 = 'chefe' | 'clinico' | 'tecnico' | 'geral';
export const ORDEM_HOSP56: CargoHosp56[] = ['chefe', 'clinico', 'tecnico', 'geral'];
export type TipoHosp56 = 'publico' | 'filantropico' | 'particular';
export const NOME_TIPO_HOSP56: Record<TipoHosp56, string> = { publico: 'hospital público', filantropico: 'hospital filantrópico', particular: 'hospital particular' };

export interface Hosp56 {
  chave: number;
  tipo: TipoHosp56;
  nome: string;
  /** O ramo de quem dirige: só o médico pode ser diretor clínico e diretor técnico. */
  ramo: 'medicina' | 'enfermagem';
  cargo: CargoHosp56;
  cargoDesde: number;
  desde: number;
  grat?: number;
  leitos: number;
  /** A ocupação dos leitos (%; acima de 100 há maca no corredor). */
  ocupacao: number;
  /** A espera no pronto-socorro, em horas. */
  fila: number;
  /** O caixa do hospital, em meses de despesa. */
  caixa: number;
  qualidade: number;
  moral: number;
  /** O apoio do corpo clínico e a confiança de quem mantém o hospital (0–100). */
  corpo: number;
  mantenedora: number;
  quemMantem: string;
  /** O hospital é de uma universidade (responde ao reitor). */
  universitario?: boolean;
  /** O que foi feito no prédio, e em que ano (fica). */
  obras: Record<string, number>;
  /** O que vale só pelo ano (os plantonistas, o mutirão). */
  doAno: Record<string, number>;
  /** Uma crise que aparece na fachada enquanto dura (o surto, a greve, a epidemia): até que ano. */
  crise?: { tipo: 'surto' | 'greve' | 'epidemia' | 'interdicao'; ate: number };
  ano: number;
  casos: string[];
  vistos: Record<string, number>;
  seguir?: { id: string; ano: number }[];
  livro: { ano: number; texto: string }[];
}

const GRAT: Record<CargoHosp56, number> = { chefe: 0.12, clinico: 0.2, tecnico: 0.35, geral: 0.6 };
const NOMES: Record<CargoHosp56, [string, string]> = { chefe: ['chefe de serviço', 'chefe de serviço'], clinico: ['diretor clínico', 'diretora clínica'], tecnico: ['diretor técnico', 'diretora técnica'], geral: ['diretor-geral', 'diretora-geral'] };
export const nomeCargoHosp56 = (v: Vida, c: CargoHosp56, ramo: Hosp56['ramo'] = 'medicina') => (c === 'chefe' && ramo === 'enfermagem' ? 'chefe de enfermagem' : NOMES[c][ge(v) === 'feminino' ? 1 : 0]);

/** As ocupações que trabalham dentro de um hospital (o consultório por conta e o posto de saúde ficam de fora). */
const NO_HOSPITAL = new Set(['medico', 'medico_hospital', 'cirurgiao', 'enfermeiro', 'enfermeiro_chefe']);
export function noHospital56(v: Vida): 'medicina' | 'enfermagem' | undefined {
  const e = v.trabalho.atual;
  if (!e || e.formacaoAte || !NO_HOSPITAL.has(e.ocupacaoId)) return undefined;
  return ocupacaoOuNula(e.ocupacaoId)?.trilha === 'enfermagem' ? 'enfermagem' : 'medicina';
}
/** A direção do hospital, se a pessoa tem cargo nela no emprego de agora. */
export function hosp56De(v: Vida): Hosp56 | undefined {
  const x = v.hosp56; const e = v.trabalho.atual;
  return x && e && x.chave === e.tInicio ? x : undefined;
}

/** Quem o hospital público atende, pela época (Brasil). */
export function quemOHospitalAtende56(tipo: TipoHosp56, pais: string, ano: number): string {
  if (tipo === 'particular') return ano >= 1999 && pais === 'BR' ? 'Atende quem paga e quem tem plano de saúde (os planos têm lei própria desde 1998).' : 'Atende quem paga.';
  if (pais !== 'BR') return tipo === 'publico' ? 'Atende pelo sistema de saúde do país.' : 'Atende pelo sistema de saúde e por doações.';
  if (ano >= 1990) return 'Atende todo mundo, pelo sistema único de saúde: o hospital recebe por procedimento, por uma tabela que quase nunca cobre o custo.';
  if (ano >= 1977) return 'Atende pelo instituto da previdência: tem direito quem tem carteira assinada. Quem não tem entra como indigente, por caridade.';
  return tipo === 'publico' ? 'Atende os segurados dos institutos de previdência. Quem não é segurado depende da caridade.' : 'Vive de doações, de subvenção e do que os institutos pagam pelos segurados.';
}

export const palavraFila56 = (h: number) => (h <= 1 ? 'quase sem espera' : h <= 3 ? `espera de ${Math.round(h)} horas` : h <= 6 ? `espera de ${Math.round(h)} horas, com gente em pé` : `espera de ${Math.round(h)} horas, com a fila na calçada`);
export const palavraOcupacao56 = (n: number) => (n > 100 ? 'macas no corredor' : n >= 90 ? 'no limite' : n >= 70 ? 'cheio, com folga' : 'leitos sobrando');
export const palavraCaixaHosp56 = (n: number) => (n >= 5 ? 'com folga' : n >= 2.5 ? 'em ordem' : n >= 1 ? 'curto' : 'atrasando fornecedor');

const mais = (x: Hosp56, k: 'qualidade' | 'moral' | 'corpo' | 'mantenedora', n: number) => { x[k] = Math.round(clamp(x[k] + n)); };
const cxH = (x: Hosp56, n: number) => { x.caixa = Math.max(0, Math.round((x.caixa + n) * 10) / 10); };
const filaH = (x: Hosp56, n: number) => { x.fila = Math.max(0.5, Math.round((x.fila + n) * 2) / 2); };
const ocupH = (x: Hosp56, n: number) => { x.ocupacao = Math.round(clamp(x.ocupacao + n, 30, 130)); };

/* ------------------------------------------------------------------ as obras e as medidas */

export interface Obra56H {
  id: string; nome: string; sobre: string; de: CargoHosp56; custo: number; desde?: number; dura: 'fica' | 'ano';
  /** O que aparece no desenho do hospital. */
  desenho: string;
  falta?: (x: Hosp56) => string | undefined;
  fazer: (x: Hosp56, r: Rng) => string;
}
export const OBRAS_HOSP56: Obra56H[] = [
  { id: 'plantonistas', nome: 'Contratar plantonistas para o pronto-socorro', sobre: 'A fila cai pela metade neste ano. Custa do caixa todo ano em que for renovado.', de: 'chefe', custo: 0.6, dura: 'ano', desenho: 'mais uma luz acesa no pronto-socorro e a fila menor, neste ano',
    fazer: x => { filaH(x, -x.fila * 0.45); mais(x, 'moral', 4); return 'Dois plantonistas a mais por turno: a fila do pronto-socorro andou.'; } },
  { id: 'mutirao', nome: 'Fazer um mutirão de cirurgias', sobre: 'Zera a espera de quem aguarda há mais de um ano. A equipe opera aos sábados: a moral cai.', de: 'chefe', custo: 0.5, dura: 'ano', desenho: 'a faixa do mutirão na fachada, neste ano',
    fazer: (x, r) => { const n = 120 + r.int(0, 260); mais(x, 'qualidade', 3); mais(x, 'moral', -5); mais(x, 'mantenedora', 4); return `${n} cirurgias em seis sábados. Teve paciente que esperava desde o ano retrasado.`; } },
  { id: 'leitos', nome: 'Abrir uma ala de leitos', sobre: 'Trinta leitos a mais: as macas saem do corredor. O prédio ganha um andar.', de: 'tecnico', custo: 2, dura: 'fica', desenho: 'um andar a mais no prédio',
    falta: x => ((x.obras.leitos ?? 0) && (x.obras.leitos2 ?? 0) ? 'o terreno acabou: o prédio não cresce mais' : undefined),
    fazer: x => { x.leitos += 30; ocupH(x, -14); if (x.obras.leitos) x.obras.leitos2 = x.ano; return 'A ala nova abriu com trinta leitos. Na primeira semana, os trinta estavam ocupados.'; } },
  { id: 'uti', nome: 'Abrir a UTI', sobre: 'Os casos graves deixam de ser transferidos. A qualidade sobe; o custo de todo mês também.', de: 'tecnico', custo: 2.5, desde: 1971, dura: 'fica', desenho: 'a ala da UTI, com a luz acesa a noite toda',
    fazer: x => { mais(x, 'qualidade', 10); mais(x, 'corpo', 6); return 'Dez leitos de UTI, com médico dentro vinte e quatro horas. O primeiro paciente chegou antes da inauguração.'; } },
  { id: 'tomografo', nome: 'Comprar o tomógrafo', sobre: 'O diagnóstico que levava dias sai em horas. Custa caro e precisa de quem saiba operar.', de: 'tecnico', custo: 2, desde: 1977, dura: 'fica', desenho: 'a placa da tomografia na fachada',
    fazer: x => { mais(x, 'qualidade', 7); mais(x, 'corpo', 5); filaH(x, -0.5); return 'O tomógrafo chegou num caminhão e precisou de uma parede derrubada para entrar. A neurologia fez fila na porta da sala.'; } },
  { id: 'ps', nome: 'Reformar o pronto-socorro', sobre: 'Triagem na entrada e sala de espera de verdade: a fila encurta para sempre. Um ano de obra.', de: 'tecnico', custo: 1.5, dura: 'fica', desenho: 'a entrada nova do pronto-socorro, com cobertura para a ambulância',
    fazer: x => { filaH(x, -1.5); mais(x, 'qualidade', 4); mais(x, 'moral', 4); return 'O pronto-socorro novo tem triagem na porta: quem está grave não espera atrás de quem não está.'; } },
  { id: 'acreditacao', nome: 'Buscar a acreditação', sobre: 'Dois anos de protocolo, auditoria e papel. No fim, o selo: qualidade, confiança de quem mantém e contratos melhores.', de: 'tecnico', custo: 1, desde: 1999, dura: 'fica', desenho: 'o selo de acreditação ao lado da porta',
    falta: x => (x.qualidade < 60 ? 'a qualidade do hospital precisa estar melhor antes da visita dos avaliadores' : undefined),
    fazer: x => { mais(x, 'qualidade', 8); mais(x, 'mantenedora', 10); mais(x, 'moral', -4); return 'Os avaliadores passaram três dias abrindo gaveta e prontuário. O selo foi para a parede da recepção.'; } }
];

/* ------------------------------------------------------------------ a mesa */

export interface CtxH56 { v: Vida; x: Hosp56; ano: number; pais: string; nome: string; nome2: string; r: Rng }
type DitoH = string | ((c: CtxH56) => string);
export interface CasoH56 {
  id: string; de?: CargoHosp56; desde?: number; fim?: number; br?: boolean; peso?: number; tipo?: TipoHosp56[]; ela?: boolean;
  quando?: (c: CtxH56) => boolean;
  titulo: string; texto: (c: CtxH56) => string; opcoes: { id: string; nome: DitoH; sobre: DitoH; fazer: (c: CtxH56) => string }[];
}
const op = (id: string, nome: DitoH, sobre: DitoH, fazer: (c: CtxH56) => string) => ({ id, nome, sobre, fazer });
const q = (c: CtxH56, n: number) => mais(c.x, 'qualidade', n);
const mo = (c: CtxH56, n: number) => mais(c.x, 'moral', n);
const co = (c: CtxH56, n: number) => mais(c.x, 'corpo', n);
const ma = (c: CtxH56, n: number) => mais(c.x, 'mantenedora', n);
const cx = (c: CtxH56, n: number) => cxH(c.x, n);
const fi = (c: CtxH56, n: number) => filaH(c.x, n);
const alma = (c: CtxH56, n: number) => abalar(c.v, 'a consciência', n, n < 0 ? -n : 0);
const peso = (c: CtxH56, n: number) => abalar(c.v, 'a direção do hospital', -Math.round(n / 2), n);
const seguir = (c: CtxH56, id: string, anos = 1) => { (c.x.seguir ??= []).push({ id, ano: c.ano + anos }); };
const crise = (c: CtxH56, tipo: NonNullable<Hosp56['crise']>['tipo'], anos = 0) => { c.x.crise = { tipo, ate: c.ano + anos }; };

export const CASOS_HOSP56: CasoH56[] = [
  { id: 'h_ultima_vaga', quando: c => !!c.x.obras.uti, titulo: 'A última vaga da UTI',
    texto: c => `Uma vaga na UTI, dois pedidos na mesma hora: um homem de ${c.r.int(72, 88)} anos com pneumonia grave, que está no hospital há três dias, e uma moça de ${c.r.int(19, 30)} anos, de acidente de moto, chegando de ambulância de outra cidade.`,
    opcoes: [
      op('criterio', 'Seguir o critério médico: quem tem mais chance de sair vivo', 'A regra existe para não ser você a escolher.', c => { q(c, 3); co(c, 3); alma(c, -2); return 'A moça ficou com a vaga. O senhor foi mantido na enfermaria, com o que havia, e morreu na quinta-feira. A família dele quis saber o seu nome.'; }),
      op('ordem', 'Quem chegou primeiro', 'Simples de explicar. Nem sempre o certo.', c => { co(c, -4); alma(c, -3); if (c.r.chance(0.5)) return 'O senhor ficou com a vaga e saiu andando em duas semanas. A moça foi transferida a oitenta quilômetros, e chegou viva.'; q(c, -3); return 'O senhor ficou com a vaga. A moça foi transferida a oitenta quilômetros e não resistiu ao caminho.'; }),
      op('improvisar', 'Montar um leito a mais na sala de recuperação', 'Os dois têm chance. A equipe se divide em mais um.', c => { mo(c, -5); peso(c, 5); if (c.r.chance(0.6)) { q(c, 2); co(c, 4); return 'Um respirador emprestado do centro cirúrgico, uma enfermeira dobrando o turno. Os dois saíram.'; } q(c, -4); return 'O leito improvisado ficou sem monitor por uma madrugada. Um dos dois não amanheceu.'; })
    ] },
  { id: 'h_surto', desde: 1960, titulo: 'O surto no berçário',
    texto: c => `Quatro recém-nascidos com a mesma infecção em seis dias. ${c.ano >= 1998 && c.pais === 'BR' ? 'A comissão de controle de infecção (obrigatória por lei desde 1997) quer fechar o berçário.' : 'A enfermeira mais antiga pede para fechar o berçário.'} A maternidade é o que mais traz paciente e renda ao hospital.`,
    opcoes: [
      op('fechar', 'Fechar o berçário e avisar as famílias', 'Perde-se um mês de partos. O surto para.', c => { cx(c, -0.8); q(c, 6); ma(c, -5); crise(c, 'surto'); alma(c, 4); return 'O berçário fechou por três semanas. Acharam a bactéria na pia e no sabão. Nenhum bebê morreu.'; }),
      op('reforcar', 'Reforçar a higiene e manter aberto', 'Pode bastar. Se não bastar, o caso é seu.', c => { if (c.r.chance(0.45)) { q(c, 2); return 'Lavagem de mãos fiscalizada na porta. Não apareceu outro caso.'; } q(c, -10); ma(c, -8); crise(c, 'surto', 1); seguir(c, 'h_processo', 1); alma(c, -8); return 'Mais cinco casos em dez dias. Dois bebês morreram. O jornal chegou antes da vigilância sanitária.'; })
    ] },
  { id: 'h_processo', peso: 0, titulo: 'O conselho quer explicações',
    texto: c => `O conselho de medicina abriu sindicância sobre as mortes do ano passado. ${c.x.cargo === 'tecnico' || c.x.cargo === 'geral' ? 'Quem responde pelas condições do hospital é o diretor técnico: você.' : 'Vão ouvir toda a direção, e você estava nela.'}`,
    opcoes: [
      op('assumir', 'Assumir o erro e mostrar o que mudou', 'Pode vir uma censura. O hospital sai melhor.', c => { q(c, 5); co(c, 4); alma(c, 4); if (c.r.chance(0.4)) { ma(c, -6); return 'Censura pública, publicada no jornal do conselho. As famílias leram que alguém respondeu.'; } return 'O conselho arquivou, com recomendações. As recomendações já estavam na parede do berçário.'; }),
      op('defender', 'Dizer que os protocolos foram seguidos', 'O advogado recomenda. As famílias vão à Justiça.', c => { cx(c, -1); alma(c, -5); ma(c, 2); return 'A sindicância arquivou por falta de prova. O processo das famílias contra o hospital segue, e vai seguir por dez anos.'; })
    ] },
  { id: 'h_plantonista', titulo: 'O plantão descoberto',
    texto: c => `Sábado, 19h. O plantonista da noite, ${c.nome}, avisou que não vem, pela terceira vez em dois meses. Não há ninguém na lista de sobreaviso que atenda o telefone.`,
    opcoes: [
      op('voce', 'Vestir o jaleco e fazer o plantão', 'O pronto-socorro não fecha. Você não dorme.', c => { co(c, 5); mo(c, 4); abalar(c.v, 'o plantão de 24 horas', -3, 8); return 'Trinta e uma fichas até as sete da manhã. A enfermagem comentou a semana inteira que a direção desceu.'; }),
      op('dobrar', 'Mandar o plantonista do dia dobrar', 'A lei do conselho permite numa emergência. Ele não vai esquecer.', c => { co(c, -5); mo(c, -3); if (c.r.chance(0.25)) { q(c, -5); return 'Na trigésima hora acordado, ele trocou a dose de um remédio. A farmácia pegou antes de chegar ao paciente, por pouco.'; } return 'Ele dobrou. Na segunda-feira, pediu para sair da escala de fins de semana.'; }),
      op('fechar', 'Fechar o pronto-socorro por uma noite e avisar a regulação', 'Ninguém atende sem médico. A cidade fica sem porta.', c => { ma(c, -6); q(c, -2); return 'A placa "sem médico" ficou na porta até as sete. O prefeito ligou às oito.'; })
    ] },
  { id: 'h_demitir_medico', de: 'clinico', titulo: 'O cirurgião que treme',
    texto: c => `${c.nome}, ${c.r.int(61, 72)} anos, opera no hospital há trinta. Formou metade do corpo clínico. Nos últimos meses, duas complicações que não deviam ter acontecido, e a instrumentadora conta que a mão dele treme.`,
    opcoes: [
      op('conversa', 'Chamar para uma conversa e propor que deixe o bisturi e fique no ensino', 'Ele pode aceitar. Pode nunca mais falar com você.', c => { if (c.r.chance(0.6)) { q(c, 5); co(c, 2); alma(c, 3); return 'Ele ficou quieto um tempo e disse: "eu estava esperando alguém ter coragem". Passou a ensinar os residentes.'; } co(c, -8); q(c, 4); return 'Ele saiu batendo a porta e levou três colegas para o hospital concorrente. Não houve mais complicações.'; }),
      op('comissao', 'Levar à comissão de ética', 'O caminho da regra. Público e lento.', c => { co(c, -5); q(c, 3); return 'A comissão levou cinco meses. Ele operou durante quatro deles.'; }),
      op('esperar', 'Esperar: são trinta anos de casa', 'Ninguém se indispõe. O próximo paciente não sabe de nada.', c => { co(c, 3); if (c.r.chance(0.5)) { q(c, -8); alma(c, -8); seguir(c, 'h_processo', 1); return 'A terceira complicação foi uma artéria. O paciente tinha quarenta e quatro anos.'; } return 'Ele se aposentou sozinho no fim do ano, com festa.'; })
    ] },
  { id: 'h_politico', tipo: ['publico', 'filantropico'], titulo: 'O telefonema',
    texto: () => `O gabinete de um deputado liga: a mãe de um cabo eleitoral precisa de uma cirurgia de quadril. A fila é de catorze meses. "O deputado é quem destrava a verba do hospital todo ano, o senhor sabe."`,
    opcoes: [
      op('fila', 'Dizer que a fila é uma só', 'A verba do ano que vem fica mais difícil.', c => { ma(c, -6); cx(c, -0.4); co(c, 4); alma(c, 5); return 'Ela foi operada catorze meses depois, na vez dela. A emenda do deputado, naquele ano, foi para outro hospital.'; }),
      op('encaixar', 'Encaixar na semana que vem', 'A verba vem. Alguém da fila espera mais.', c => { ma(c, 5); cx(c, 0.6); co(c, -4); alma(c, -5); if (c.r.chance(0.25)) { q(c, -3); return 'A cirurgia foi feita. Um residente contou a história a um repórter.'; } return 'A cirurgia foi feita numa sexta. A emenda saiu em dezembro.'; })
    ] },
  { id: 'h_greve_enfermagem', titulo: 'A enfermagem cruza os braços',
    texto: c => `A enfermagem parou: ${c.ano >= 2022 && c.pais === 'BR' ? 'o piso nacional virou lei em 2022 e o hospital ainda não paga' : 'salário atrasado e escala de doze por doze sem folga'}. Mantêm um terço da equipe na UTI e no pronto-socorro. O resto do hospital está sem banho, sem medicação no horário.`,
    opcoes: [
      op('pagar', 'Pagar, tirando de outro lugar', 'A greve acaba. O caixa sente o ano todo.', c => { cx(c, -1.2); mo(c, 12); ma(c, -4); return 'O acordo saiu em quatro dias. A obra do estacionamento parou onde estava.'; }),
      op('negociar', 'Negociar: metade agora, metade em seis meses', 'Pode acabar em dias, ou não.', c => { crise(c, 'greve'); if (c.r.chance(0.55)) { cx(c, -0.6); mo(c, 5); return 'A assembleia aceitou por onze votos. Você prometeu a segunda metade olhando para elas.'; } mo(c, -8); q(c, -5); cx(c, -0.4); return 'A assembleia recusou. Foram dezenove dias. Duas cirurgias de câncer foram adiadas.'; }),
      op('justica', 'Pedir à Justiça que declare a greve abusiva', 'Serviço essencial: o juiz costuma mandar voltar. Elas voltam, e lembram.', c => { crise(c, 'greve'); mo(c, -14); ma(c, 4); return 'A liminar mandou voltar 80% da equipe. Voltaram. No mês seguinte, onze pediram demissão.'; })
    ] },
  { id: 'h_tabela', desde: 1990, br: true, tipo: ['publico', 'filantropico'], titulo: 'A tabela',
    texto: () => 'O sistema público paga por um parto menos do que o hospital gasta com ele. A conta se repete em quase todo procedimento. A dívida com os fornecedores cresce todo mês, e o de oxigênio avisou que só entrega à vista.',
    opcoes: [
      op('reduzir', 'Reduzir os atendimentos pelo sistema público ao mínimo do contrato', 'O caixa respira. A fila da cidade cresce.', c => { cx(c, 1); fi(c, 1.5); ma(c, -3); alma(c, -4); return 'Sessenta por cento dos leitos, como diz o contrato, e nem um a mais. A fila da ortopedia passou de dois anos.'; }),
      op('prefeitura', 'Ir à prefeitura e ao estado pedir complemento', 'Meses de reunião. Pode vir, pode não vir.', c => { peso(c, 5); if (c.r.chance(0.5)) { cx(c, 1.2); ma(c, 4); return 'O estado assinou um incentivo mensal. Não cobre tudo; cobre o oxigênio.'; } cx(c, -0.4); return 'Seis reuniões e uma promessa "para o próximo orçamento".'; }),
      op('particular', 'Abrir uma ala para particulares e planos', 'A ala paga o resto do hospital. O hospital passa a ter duas portas.', c => { cx(c, 1.5); q(c, 2); mo(c, -3); alma(c, -2); c.x.obras.ala_particular = c.ano; return 'A ala nova tem quarto com televisão e outra recepção. O dinheiro dela paga o pronto-socorro.'; })
    ] },
  { id: 'h_previdencia', desde: 1967, fim: 1989, br: true, tipo: ['publico', 'filantropico'], titulo: 'Sem carteira',
    texto: c => `${c.nome}, lavrador, chega com o apêndice supurado. Não tem carteira assinada: para o instituto da previdência, não existe. O setor de contas avisa que ninguém vai pagar a cirurgia.`,
    opcoes: [
      op('operar', 'Operar como indigente', 'O hospital paga. Sempre pagou.', c => { cx(c, -0.3); alma(c, 6); co(c, 3); return 'Ele saiu em oito dias e voltou no mês seguinte com dois frangos e um saco de milho para a enfermagem.'; }),
      op('transferir', 'Mandar para a Santa Casa da capital', 'A regra do convênio. São três horas de estrada.', c => { alma(c, -7); if (c.r.chance(0.4)) { q(c, -3); return 'Ele não chegou à capital.'; } return 'Ele chegou à capital e foi operado de madrugada. Você soube por acaso.'; })
    ] },
  { id: 'h_fraude_guias', desde: 1975, fim: 1993, br: true, tipo: ['filantropico', 'particular'], titulo: 'As guias',
    texto: () => 'O diretor financeiro mostra como os outros hospitais fecham a conta com o instituto da previdência: guias de internação de pacientes que nunca internaram. "Todo mundo faz. A fiscalização é um homem para o estado inteiro."',
    opcoes: [
      op('nao', 'Proibir', 'O caixa continua no vermelho. O seu nome, limpo.', c => { cx(c, -0.5); alma(c, 5); ma(c, -4); return 'O hospital fechou o ano devendo. O concorrente comprou um aparelho novo.'; }),
      op('sim', 'Não perguntar', 'O dinheiro entra. Enquanto ninguém conferir.', c => { cx(c, 2); alma(c, -6); if (c.r.chance(0.35)) seguir(c, 'h_auditoria', 2); return 'O caixa fechou no azul pela primeira vez em anos.'; })
    ] },
  { id: 'h_auditoria', peso: 0, titulo: 'A auditoria',
    texto: () => 'A auditoria da previdência cruzou as guias de internação com os atestados de óbito: o hospital cobrou cirurgias de gente que já tinha morrido. A assinatura da direção está em todas as faturas.',
    opcoes: [
      op('devolver', 'Devolver o dinheiro e entregar quem montou o esquema', 'O hospital sobrevive. Você pode não ficar no cargo.', c => { cx(c, -2.5); ma(c, -10); alma(c, 3); return 'O hospital devolveu em sessenta parcelas. O diretor financeiro foi demitido e processado. Você ficou, sob olhares.'; }),
      op('negar', 'Dizer que são erros de preenchimento', 'Ganha-se tempo.', c => { cx(c, -1); q(c, -4); ma(c, -14); crise(c, 'interdicao', 1); return 'O hospital foi descredenciado por um ano. Metade dos leitos ficou vazia.'; })
    ] },
  { id: 'h_glosa', desde: 1999, br: true, tipo: ['particular', 'filantropico'], titulo: 'A glosa',
    texto: c => `O maior plano de saúde da cidade recusou pagar ${c.r.int(18, 34)}% das contas do trimestre: "material não autorizado", "diária acima do previsto". E quer renegociar a tabela para baixo, ou descredencia o hospital.`,
    opcoes: [
      op('ceder', 'Aceitar a tabela nova', 'O plano fica. A margem some.', c => { cx(c, -0.6); ma(c, -2); co(c, -4); return 'A tabela caiu 12%. Os cirurgiões souberam pelos próprios honorários.'; }),
      op('romper', 'Deixar o plano ir embora', 'Metade dos pacientes é dele.', c => { if (c.r.chance(0.4 + c.x.qualidade / 250)) { cx(c, 0.8); co(c, 5); return 'Os pacientes reclamaram com o plano, e não com o hospital. Em três meses o plano voltou, com a tabela antiga.'; } cx(c, -1.8); ocupH(c.x, -15); return 'O plano credenciou o hospital do outro lado da avenida. Um andar inteiro ficou de luz apagada.'; }),
      op('auditar', 'Contratar auditoria e contestar conta por conta', 'Trabalho de um ano. Recupera parte.', c => { cx(c, 0.5); peso(c, 4); return 'Recuperaram dois terços do valor recusado. O hospital passou a ter um setor só para discutir com plano.'; })
    ] },
  { id: 'h_os', desde: 1998, br: true, tipo: ['publico'], de: 'tecnico', titulo: 'A organização social',
    texto: () => 'O governo quer entregar a gestão do hospital a uma organização social: contrato de metas, contratação sem concurso, compra sem licitação. Os servidores estão na porta com faixas.',
    opcoes: [
      op('apoiar', 'Apoiar a mudança', 'Mais agilidade. Menos estabilidade para a equipe.', c => { ma(c, 10); mo(c, -12); co(c, -4); cx(c, 1.2); fi(c, -1); return 'A organização assumiu em março. Os remédios pararam de faltar. Metade dos servidores pediu remoção.'; }),
      op('contra', 'Ficar ao lado dos servidores', 'A equipe fecha com você. O governo procura outro diretor.', c => { ma(c, -14); mo(c, 10); co(c, 5); return 'Você assinou a carta contra o contrato. O secretário parou de atender o telefone.'; })
    ] },
  { id: 'h_ebserh', desde: 2012, br: true, tipo: ['publico'], de: 'tecnico', quando: c => !!c.x.universitario, titulo: 'A empresa dos hospitais universitários',
    texto: () => 'O hospital é da universidade, e a universidade discute aderir à empresa pública criada em 2011 para administrar os hospitais universitários. Com a adesão vêm concurso e verba; a gestão sai das mãos do reitor.',
    opcoes: [
      op('aderir', 'Defender a adesão no conselho', 'Gente e dinheiro, em troca da chave.', c => { cx(c, 1.5); mo(c, 3); co(c, -5); ma(c, 4); return 'O conselho aprovou por três votos. Em dois anos, o hospital tinha quatrocentos contratados novos e um superintendente de fora.'; }),
      op('nao', 'Defender que o hospital fique com a universidade', 'A autonomia fica. A falta de gente também.', c => { co(c, 6); cx(c, -0.5); mo(c, -3); return 'O conselho recusou. Os contratos precários continuaram a ser renovados de seis em seis meses.'; })
    ] },
  { id: 'h_aids', desde: 1983, fim: 1996, titulo: 'A doença nova',
    texto: c => `Chegou o ${c.ano <= 1985 ? 'primeiro' : 'décimo'} paciente com a doença nova. Dois médicos se recusam a examinar. A copa não quer recolher a bandeja. A família de outro paciente exige que ele saia da enfermaria.`,
    opcoes: [
      op('atender', 'Atender como qualquer doente, e ir você à beira do leito', 'A equipe vê o que a direção faz.', c => { q(c, 4); mo(c, 3); co(c, -3); alma(c, 7); return 'Você examinou sem luvas o que não precisava de luvas, com a porta aberta. No dia seguinte, a copa recolheu a bandeja.'; }),
      op('isolar', 'Abrir um quarto de isolamento no fim do corredor', 'Acalma todo mundo. Ele fica sozinho.', c => { mo(c, 2); alma(c, -4); return 'Ele passou as últimas cinco semanas num quarto onde só entrava uma auxiliar, a mesma, que pediu para ser ela.'; }),
      op('transferir', 'Transferir para o hospital de referência da capital', 'Lá sabem tratar. Aqui, ninguém aprende.', c => { q(c, -3); alma(c, -3); return 'A ambulância saiu de noite. Os que vieram depois também foram mandados embora.'; })
    ] },
  { id: 'h_pandemia', desde: 2020, fim: 2021, titulo: 'Os respiradores',
    texto: c => `${c.x.leitos} leitos, todos ocupados. A UTI ${c.x.obras.uti ? 'tem dez respiradores e dezesseis pacientes que precisam de um' : 'não existe: os graves esperam transferência no corredor'}. O oxigênio dura quatro dias. A equipe trabalha há setenta dias sem folga.`,
    opcoes: [
      op('campanha', 'Montar leitos no refeitório e no estacionamento', 'Mais gente atendida. Com a mesma equipe.', c => { q(c, 4); mo(c, -12); cx(c, -1.2); peso(c, 12); crise(c, 'epidemia', 1); return 'Quarenta leitos de lona. Três técnicas de enfermagem adoeceram; uma não voltou. Você decorou o nome dela.'; }),
      op('fechar_porta', 'Fechar a porta para novos pacientes até abrir vaga', 'Quem está dentro é bem cuidado. Quem está fora, não entra.', c => { q(c, 2); mo(c, -4); ma(c, -8); alma(c, -8); peso(c, 8); crise(c, 'epidemia', 1); return 'A ambulância rodou a cidade com um homem dentro por cinco horas. Filmaram. Passou no jornal da noite.'; }),
      op('protocolo', 'Adotar o protocolo de escolha: o respirador vai para quem tem mais chance', 'Está escrito, assinado e é terrível.', c => { q(c, 3); co(c, 4); peso(c, 14); crise(c, 'epidemia', 1); return 'A comissão de três médicos decidia às seis da manhã e às seis da tarde. Você assinou todas as atas.'; })
    ] },
  { id: 'h_kit', desde: 2020, fim: 2021, br: true, titulo: 'O remédio que não funciona',
    texto: () => 'Quem mantém o hospital quer que todo paciente com a doença nova receba o "tratamento precoce" de que o governo fala. Os estudos dizem que não funciona. Metade dos pacientes chega pedindo pelo nome.',
    opcoes: [
      op('recusar', 'Recusar: o hospital não adota o que não tem prova', 'A mantenedora e parte da cidade ficam contra você.', c => { ma(c, -10); q(c, 5); co(c, 4); alma(c, 5); return 'Você assinou a nota técnica. Recebeu ameaça por telefone e um abaixo-assinado dos residentes agradecendo.'; }),
      op('liberar', 'Deixar a critério de cada médico', 'Ninguém briga. Ninguém responde.', c => { q(c, -3); return 'Cada plantão receitava uma coisa. O paciente da noite perguntava por que o da manhã tinha ganhado remédio.'; }),
      op('adotar', 'Adotar', 'Quem manda fica satisfeito.', c => { ma(c, 8); q(c, -7); co(c, -6); alma(c, -6); return 'O protocolo foi para a parede. Dois anos depois, foi para um inquérito.'; })
    ] },
  { id: 'h_prontuario', desde: 2004, fim: 2018, titulo: 'O prontuário no computador',
    texto: () => 'O prontuário eletrônico custa o equivalente a dois meses do hospital. Os médicos mais velhos avisam que não vão digitar. O arquivo de papel ocupa um andar e perde uma pasta por dia.',
    opcoes: [
      op('implantar', 'Implantar de uma vez, com treinamento', 'Seis meses de caos. Depois, ninguém volta atrás.', c => { cx(c, -1.5); mo(c, -5); co(c, -4); q(c, 7); fi(c, 0.5); c.x.obras.prontuario = c.ano; return 'Nos primeiros meses, a fila dobrou e um cirurgião jogou o teclado no chão. No ano seguinte, a farmácia parou de errar letra de médico.'; }),
      op('aos_poucos', 'Começar pelo laboratório e pela farmácia', 'Menos briga. Dois sistemas por anos.', c => { cx(c, -0.7); q(c, 3); return 'Os exames passaram a sair na tela. As prescrições continuaram no papel carbono.'; }),
      op('adiar', 'Adiar', 'Há contas mais urgentes.', c => { q(c, -2); return 'O arquivo ganhou mais uma sala.'; })
    ] },
  { id: 'h_sequestro', desde: 2017, quando: c => !!c.x.obras.prontuario || c.ano >= 2019, titulo: 'As telas pretas',
    texto: () => 'Segunda-feira, 6h. Todas as telas mostram a mesma mensagem: os arquivos do hospital foram trancados e só voltam mediante pagamento em moeda digital. Não há prontuário, exame nem prescrição. O centro cirúrgico tem nove operações marcadas.',
    opcoes: [
      op('nao_pagar', 'Não pagar: papel e caneta até restaurar a cópia', 'Semanas de operação no escuro.', c => { q(c, -4); mo(c, -4); cx(c, -0.8); fi(c, 1.5); if (c.r.chance(0.6)) return 'A cópia de segurança era de dezoito dias atrás. Dezoito dias foram refeitos à mão, ficha por ficha.'; q(c, -4); return 'A cópia de segurança também estava trancada. O hospital perdeu três anos de exames.'; }),
      op('pagar', 'Pagar', 'Pode voltar em um dia. Pode não voltar. E é crime de quem recebe.', c => { cx(c, -1.5); alma(c, -3); if (c.r.chance(0.6)) return 'A chave chegou em nove horas. As telas voltaram. Ninguém garante que não voltam a apagar.'; q(c, -6); return 'Pagaram. A chave não veio.'; })
    ] },
  { id: 'h_erro', titulo: 'O erro',
    texto: c => `Uma técnica de enfermagem com vinte anos de casa aplicou em ${c.nome} o remédio do leito ao lado. Ele teve uma parada, foi reanimado e está na ${c.x.obras.uti ? 'UTI' : 'sala de recuperação'}. Ela mesma avisou, chorando. A família ainda não sabe o motivo.`,
    opcoes: [
      op('contar', 'Contar à família, hoje, com você na sala', 'Pode virar processo. É o certo.', c => { q(c, 4); mo(c, 5); alma(c, 6); if (c.r.chance(0.35)) { cx(c, -0.8); return 'A filha ouviu tudo e disse que ia procurar um advogado. Procurou. O hospital fez acordo.'; } return 'A filha ouviu tudo, chorou, e perguntou se a técnica estava bem.'; }),
      op('demitir', 'Demitir a técnica por justa causa', 'Alguém responde. A equipe aprende a esconder.', c => { mo(c, -10); q(c, -5); ma(c, 3); return 'Ela saiu pela porta dos fundos com uma caixa. Naquele ano, o número de erros relatados caiu a zero. O de erros, não.'; }),
      op('calar', 'Registrar como "intercorrência"', 'Ninguém fica sabendo. Você fica.', c => { alma(c, -9); mo(c, -4); if (c.r.chance(0.3)) { ma(c, -8); q(c, -6); seguir(c, 'h_processo', 1); return 'Uma residente contou à família no corredor.'; } return 'O prontuário diz "intercorrência". Ele teve alta em doze dias.'; })
    ] },
  { id: 'h_doacao', tipo: ['filantropico', 'particular'], titulo: 'O nome na parede',
    texto: c => `${c.nome2}, dono de metade da cidade, oferece pagar uma ala inteira. Quer o nome do pai na fachada, e que os funcionários das empresas dele "tenham preferência".`,
    opcoes: [
      op('nome', 'Aceitar o nome, recusar a preferência', 'Ele pode desistir.', c => { if (c.r.chance(0.6)) { cx(c, 2.5); ma(c, 6); alma(c, 3); return 'Ele resmungou e assinou. A ala tem o nome do pai dele em letras de bronze.'; } ma(c, -3); return 'Ele doou para a igreja.'; }),
      op('tudo', 'Aceitar tudo', 'A ala sai. A fila ganha uma porta lateral.', c => { cx(c, 3); ma(c, 8); co(c, -4); alma(c, -5); return 'A ala foi inaugurada com banda. O setor de marcação ganhou uma planilha que ninguém mostra.'; })
    ] },
  { id: 'h_residentes', de: 'clinico', titulo: 'Os residentes',
    texto: c => `Um residente do segundo ano, ${c.nome}, dormiu ao volante saindo de um plantão de trinta e seis horas e bateu o carro. Está vivo. Os residentes entregaram uma carta: fazem ${c.ano >= 1981 && c.pais === 'BR' ? 'muito mais que as sessenta horas da lei' : 'cem horas por semana'}, e são eles que tocam o pronto-socorro.`,
    opcoes: [
      op('cumprir', 'Cumprir o limite de horas e contratar quem cubra', 'Custa. O hospital deixa de rodar em cima deles.', c => { cx(c, -0.8); q(c, 5); co(c, 3); mo(c, 4); return 'A escala nova saiu com descanso depois do plantão. Os chefes de serviço reclamaram que "no tempo deles" era diferente.'; }),
      op('tradicao', 'Dizer que residência sempre foi assim', 'Não custa nada este ano.', c => { q(c, -4); mo(c, -4); alma(c, -4); return 'A carta foi arquivada. Dois residentes pediram transferência; a turma seguinte veio menor.'; })
    ] },
  { id: 'h_transplante', desde: 1998, quando: c => !!c.x.obras.uti && c.x.qualidade >= 55, titulo: 'A família no corredor',
    texto: c => `Um rapaz de ${c.r.int(17, 26)} anos teve a morte encefálica confirmada. Os órgãos dele podem servir a cinco pessoas da lista. A família está no corredor, ainda esperando que ele acorde.`,
    opcoes: [
      op('equipe', 'Deixar a conversa com a equipe treinada para isso, sem pressa', 'Pode ser não. É uma decisão deles.', c => { q(c, 3); if (c.r.chance(0.55)) { alma(c, 6); co(c, 3); return 'A mãe disse sim às quatro da manhã. O helicóptero pousou no estacionamento ao amanhecer.'; } return 'A família disse não, e foi respeitada.'; }),
      op('pressionar', 'Ir você, e insistir: são cinco vidas', 'Mais chance de um sim. De um sim arrancado.', c => { alma(c, -5); if (c.r.chance(0.7)) return 'O pai assinou sem olhar para você. Cinco pessoas receberam os órgãos.'; ma(c, -4); return 'A família saiu do hospital dizendo que tentaram tirar o filho deles antes da hora.'; })
    ] },
  { id: 'h_violencia', desde: 1985, titulo: 'A porta do pronto-socorro',
    texto: c => `Um homem esperou ${Math.max(4, Math.round(c.x.fila + 2))} horas com o filho no colo, quebrou o vidro da recepção e agrediu a enfermeira da triagem. Ela está com o braço engessado. A equipe quer segurança armada na porta.`,
    opcoes: [
      op('seguranca', 'Pôr segurança na porta', 'A equipe se sente protegida. A porta do hospital muda de cara.', c => { cx(c, -0.4); mo(c, 6); return 'Dois vigilantes e uma grade. As agressões caíram. As pessoas passaram a falar mais baixo, de medo.'; }),
      op('triagem', 'Refazer a triagem: criança e caso grave não esperam', 'Ataca a causa. Demora a aparecer.', c => { fi(c, -1); q(c, 3); mo(c, 2); cx(c, -0.3); return 'A classificação por cores foi para a parede. O homem voltou um mês depois, para pedir desculpas à enfermeira.'; })
    ] },
  { id: 'h_industria', desde: 1970, de: 'clinico', titulo: 'O congresso pago',
    texto: () => 'Um fabricante de próteses paga congresso no exterior, com acompanhante, a todo ortopedista do hospital que usar o material dele. O material é bom e custa o triplo do concorrente.',
    opcoes: [
      op('proibir', 'Proibir e padronizar a compra por comissão', 'Os ortopedistas vão odiar.', c => { co(c, -8); cx(c, 0.8); q(c, 2); alma(c, 3); return 'A comissão de padronização passou a escolher. Um ortopedista levou as cirurgias dele para outro hospital.'; }),
      op('declarar', 'Exigir que declarem o que recebem', 'Meio caminho.', c => { co(c, -3); return 'A lista foi afixada na sala dos médicos. Ninguém parou de viajar; alguns passaram a escolher outro material.'; }),
      op('deixar', 'Não se meter na conduta de cada um', 'Paz no corpo clínico.', c => { co(c, 4); cx(c, -0.5); return 'A conta de próteses subiu um quinto em um ano.'; })
    ] },
  { id: 'h_parto', desde: 1985, titulo: 'A sala de parto',
    texto: c => `${c.ano >= 2005 && c.pais === 'BR' ? 'A lei de 2005 garante um acompanhante no parto.' : 'As mulheres pedem um acompanhante no parto.'} Os obstetras antigos dizem que "atrapalha". No hospital, ${c.r.int(62, 88)}% dos partos são cesáreas, quase todas marcadas para dia útil.`,
    ela: true,
    opcoes: [
      op('abrir', 'Abrir a porta para o acompanhante e pôr enfermeiras obstétricas no pré-parto', 'O corpo clínico reclama. As mães escolhem o hospital.', c => { co(c, -5); q(c, 6); ma(c, 3); return 'A taxa de cesárea caiu um terço em dois anos. A maternidade virou o motivo de as pessoas conhecerem o hospital.'; }),
      op('como_esta', 'Deixar como está', 'Ninguém se indispõe.', c => { co(c, 3); q(c, -2); return 'As cesáreas continuaram marcadas para quinta-feira à tarde.'; })
    ] },
  { id: 'h_lixo', desde: 1988, fim: 2010, titulo: 'O lixo do hospital',
    texto: () => 'O jornal fotografou seringas e bolsas de sangue do hospital no lixão da cidade, com crianças catando ao lado. A empresa de coleta é a da prefeitura; o lixo é o seu.',
    opcoes: [
      op('tratar', 'Contratar a incineração e separar o lixo na origem', 'Custa todo mês, para sempre.', c => { cx(c, -0.5); q(c, 4); ma(c, 2); return 'Sacos brancos, caixas amarelas, um caminhão só para isso. A foto seguinte do jornal foi do hospital vizinho.'; }),
      op('prefeitura', 'Dizer que a coleta é da prefeitura', 'É verdade.', c => { ma(c, -5); q(c, -3); return 'A prefeitura disse que a separação era do hospital. O promotor chamou os dois.'; })
    ] },
  { id: 'h_cansaco', quando: c => c.v.mente.estresse >= 62, titulo: 'O telefone ao lado da cama',
    texto: () => 'Faz dois anos que o telefone toca de madrugada: o gerador, a falta de sangue, o plantonista que não veio. Você atende no primeiro toque, dormindo ou não.',
    opcoes: [
      op('sobreaviso', 'Montar um rodízio de sobreaviso com os outros diretores', 'Algumas decisões vão ser tomadas sem você.', c => { abalar(c.v, 'as noites de volta', 6, -14); co(c, 2); return 'Três noites por semana, o telefone toca na casa de outra pessoa.'; }),
      op('seguir', 'Continuar atendendo', 'O hospital é seu.', c => { peso(c, 10); return 'Você atendeu no primeiro toque.'; })
    ] },
  { id: 'h_fechar_maternidade', tipo: ['filantropico', 'particular'], de: 'tecnico', quando: c => c.x.caixa < 2.5, titulo: 'A maternidade dá prejuízo',
    texto: () => 'A consultoria mostrou a planilha: a maternidade perde dinheiro em cada parto. Sem ela, o hospital fecha no azul. A outra maternidade da região fica a setenta quilômetros.',
    opcoes: [
      op('manter', 'Manter aberta', 'O prejuízo continua. A cidade continua nascendo aqui.', c => { cx(c, -0.8); ma(c, -5); alma(c, 5); mo(c, 4); return 'A maternidade ficou. Você levou a planilha à câmara de vereadores e voltou com uma subvenção pequena e muitos discursos.'; }),
      op('fechar', 'Fechar', 'As contas fecham.', c => { cx(c, 1.5); ma(c, 5); mo(c, -8); alma(c, -7); c.x.leitos = Math.max(40, c.x.leitos - 20); return 'A última criança nasceu num domingo. No ano seguinte, duas nasceram na estrada.'; })
    ] },
  { id: 'h_ambulancias', desde: 2004, br: true, titulo: 'As macas presas',
    texto: () => 'O serviço de ambulâncias da cidade traz os pacientes e não consegue ir embora: não há leito, e as macas deles ficam presas no corredor com o paciente em cima. Seis ambulâncias paradas no pátio.',
    opcoes: [
      op('regular', 'Combinar com a central: o hospital avisa, hora a hora, quantos pode receber', 'A cidade passa a saber quando a porta está cheia.', c => { fi(c, -1); q(c, 3); ma(c, 2); return 'Um painel na central mostra o hospital em verde, amarelo ou vermelho. As ambulâncias pararam de descobrir na porta.'; }),
      op('macas', 'Comprar macas para liberar as ambulâncias', 'Elas voltam a rodar. O corredor enche de vez.', c => { cx(c, -0.3); ocupH(c.x, 8); return 'As ambulâncias foram liberadas. O corredor ganhou numeração, como se fosse enfermaria.'; })
    ] }  ,
  /* --- os de sempre --- */
  { id: 'h_sangue', titulo: 'O banco de sangue vazio',
    texto: c => `Feriado prolongado, três acidentes na estrada, e o estoque de sangue O negativo acabou. Há duas cirurgias marcadas para amanhã que podem precisar: a de ${c.nome}, que espera há um ano, e uma cesárea de risco.`,
    opcoes: [
      op('adiar', 'Adiar a cirurgia que pode esperar e chamar doadores pelo rádio', 'Um paciente volta para a fila. O sangue aparece.', c => { q(c, 2); ma(c, 2); return 'Sessenta pessoas vieram doar no sábado. A cirurgia adiada foi feita doze dias depois.'; }),
      op('manter', 'Manter as duas e contar com o hospital vizinho', 'Se o vizinho também estiver sem, não há plano.', c => { if (c.r.chance(0.6)) { co(c, 2); return 'As duas correram bem. Ninguém precisou de sangue.'; } q(c, -6); alma(c, -6); return 'A cesárea sangrou. A bolsa do hospital vizinho chegou de táxi, vinte minutos depois do que devia.'; })
    ] },
  { id: 'h_gerador', titulo: 'A luz acabou',
    texto: () => 'Temporal, a cidade inteira sem luz. O gerador do hospital pegou, tossiu e parou. O centro cirúrgico tem uma operação no meio, e o berçário tem três incubadoras.',
    opcoes: [
      op('descer', 'Descer para a casa de máquinas com o eletricista e ficar lá', 'Você não é eletricista. É quem pode mandar buscar o que faltar.', c => { peso(c, 6); mo(c, 5); if (c.r.chance(0.7)) { q(c, 2); return 'Era o filtro de combustível. Dezessete minutos no escuro, com a enfermagem ventilando os bebês na mão. Ninguém morreu.'; } q(c, -5); return 'O gerador não voltou. Os pacientes graves foram levados de ambulância, na chuva, para o outro lado da cidade.'; }),
      op('transferir', 'Mandar transferir os graves, já', 'Seguro, se houver ambulância e estrada.', c => { q(c, -2); ma(c, -2); cx(c, -0.3); return 'Quatro transferências na chuva. Todos chegaram. No dia seguinte, a compra de um gerador novo entrou na pauta.'; })
    ] },
  { id: 'h_transfusao', titulo: 'A recusa',
    texto: c => `Uma paciente de ${c.r.int(28, 50)} anos, consciente, recusa por escrito a transfusão de sangue, pela religião. Sem ela, o cirurgião dá poucas horas. O marido pede que respeitem; o irmão pede que salvem.`,
    ela: true,
    opcoes: [
      op('respeitar', 'Respeitar a recusa e fazer tudo o que não seja sangue', 'A decisão é dela.', c => { co(c, -3); alma(c, 2); if (c.r.chance(0.35)) return 'Ela resistiu, contra todas as contas. Saiu em três semanas.'; alma(c, -4); return 'Ela morreu de madrugada, com o marido segurando a mão. O irmão disse que ia processar o hospital.'; }),
      op('juiz', 'Pedir uma decisão ao juiz de plantão', 'A responsabilidade sai das suas mãos. O tempo corre.', c => { if (c.r.chance(0.5)) { alma(c, -2); return 'O juiz autorizou às quatro da manhã. Ela viveu, e não quis falar com ninguém do hospital na alta.'; } q(c, -2); return 'A decisão chegou tarde.'; }),
      op('transfundir', 'Mandar transfundir', 'Ela vive. Contra a vontade dela.', c => { alma(c, -6); co(c, 3); cx(c, -0.4); return 'Ela viveu. Processou o hospital e ganhou.'; })
    ] },
  { id: 'h_fornecedor', titulo: 'O envelope',
    texto: c => `${c.nome2}, representante de material hospitalar, deixa claro na sua sala: quem fecha a compra do ano com ele "tem dez por cento de volta, por fora, como sempre foi nesta casa".`,
    opcoes: [
      op('porta', 'Mostrar a porta e abrir cotação com três fornecedores', 'Alguém aqui dentro recebia.', c => { cx(c, 0.6); alma(c, 4); ma(c, -3); co(c, -2); return 'A cotação nova saiu vinte por cento mais barata. O chefe do almoxarifado pediu demissão sem que ninguém perguntasse nada.'; }),
      op('aceitar', 'Deixar como sempre foi', 'Dinheiro seu. Enquanto ninguém olhar.', c => { receberGanho(c.v, (c.v.trabalho.atual?.salario ?? 5000) * 3, 'o envelope do fornecedor'); alma(c, -8); cx(c, -0.5); if (c.r.chance(0.3)) seguir(c, 'h_auditoria', 2); return 'O envelope veio no Natal.'; })
    ] },
  { id: 'h_alta_social', titulo: 'O leito do seu Antônio',
    texto: c => `${c.nome}, ${c.r.int(74, 91)} anos, teve alta há quarenta dias e continua no leito: ninguém veio buscar. O endereço da ficha é de uma casa que foi vendida. O leito faz falta toda noite.`,
    opcoes: [
      op('ficar', 'Deixar ficar enquanto a assistente social procura a família', 'O leito segue ocupado. Ele segue com teto.', c => { ocupH(c.x, 2); alma(c, 5); mo(c, 3); if (c.r.chance(0.5)) return 'Acharam uma sobrinha em outro estado. Ela veio de ônibus e chorou de vergonha.'; return 'Ninguém apareceu. Ele ficou sete meses, até vagar um lugar no asilo. A enfermagem fez o aniversário dele no corredor.'; }),
      op('abrigo', 'Mandar para o abrigo da prefeitura', 'O leito libera. O abrigo é o que é.', c => { ocupH(c.x, -2); alma(c, -5); return 'A ambulância levou. A auxiliar que cuidava dele foi junto, de folga, para ver onde era.'; })
    ] },
  { id: 'h_famoso', titulo: 'O paciente do quarto 12',
    texto: c => `Um ${c.ano >= 1960 ? 'cantor conhecido no país inteiro' : 'político conhecido no país inteiro'} deu entrada de madrugada. Às sete, havia repórteres na porta. Às nove, alguém do hospital já tinha contado o diagnóstico.`,
    opcoes: [
      op('sigilo', 'Fechar o andar, proibir qualquer informação e apurar quem falou', 'A imprensa fica irritada. O paciente, não.', c => { q(c, 3); ma(c, 2); mo(c, -2); return 'O boletim passou a ter três linhas, lidas por você, na calçada. Quem vazou era um maqueiro; foi advertido.'; }),
      op('boletim', 'Dar boletins detalhados: o hospital aparece no país inteiro', 'Propaganda de graça. À custa dele.', c => { ma(c, 4); alma(c, -4); co(c, -3); return 'O nome do hospital saiu em todos os jornais, ao lado de um diagnóstico que o paciente não tinha contado nem à mãe.'; })
    ] },
  { id: 'h_sobrinho', de: 'tecnico', titulo: 'O sobrinho',
    texto: c => `${cap1(c.x.quemMantem)} quer ${c.nome} na chefia do laboratório. É sobrinho de alguém. Formou-se há dois anos. A chefe de hoje está lá há dezoito e nunca perdeu um exame.`,
    opcoes: [
      op('recusar', 'Recusar a troca', 'Quem manda no hospital não gosta de ouvir não.', c => { ma(c, -9); mo(c, 6); co(c, 4); alma(c, 4); return 'A chefe do laboratório ficou. Você passou a ser lembrado do episódio em toda reunião de orçamento.'; }),
      op('adjunto', 'Criar um cargo de adjunto para ele', 'Todo mundo salva a cara. A folha paga.', c => { ma(c, 3); cx(c, -0.3); mo(c, -3); return 'Ele ganhou sala e crachá. A chefe continuou a assinar os exames.'; }),
      op('aceitar', 'Fazer a troca', 'A confiança de cima sobe. A de baixo, não.', c => { ma(c, 8); mo(c, -9); q(c, -4); alma(c, -5); return 'Ela limpou a mesa numa sexta-feira. Em três meses, o laboratório trocou dois resultados.'; })
    ] },
  { id: 'h_morte_materna', titulo: 'A reunião que ninguém quer',
    texto: c => `Uma mulher de ${c.r.int(19, 36)} anos morreu no parto, de hemorragia. Demoraram quarenta minutos para chamar o segundo médico. O obstetra de plantão diz que "foi fatalidade".`,
    ela: true,
    opcoes: [
      op('revisar', 'Reunir a equipe e refazer a noite, minuto a minuto, sem caça a culpado', 'Dói em todos. Muda o próximo plantão.', c => { q(c, 6); co(c, -2); mo(c, 2); alma(c, 4); return 'Descobriram que a chave do armário de sangue ficava com uma pessoa só. Agora há três.'; }),
      op('fatalidade', 'Aceitar a palavra do plantonista', 'O corpo clínico agradece.', c => { co(c, 4); q(c, -5); alma(c, -6); return 'O atestado diz "complicação do parto". No ano seguinte, aconteceu de novo, na mesma escala.'; })
    ] },
  { id: 'h_lavanderia', titulo: 'Os lençóis',
    texto: () => 'A lavanderia do hospital tem máquinas de trinta anos e doze funcionárias. Uma empresa de fora faz o serviço por menos. As doze são as mais antigas da casa, e três delas criaram os filhos com esse salário.',
    opcoes: [
      op('manter', 'Manter a lavanderia e trocar as máquinas', 'Custa agora. As doze ficam.', c => { cx(c, -0.7); mo(c, 6); alma(c, 3); return 'As máquinas novas chegaram. As doze fizeram bolo.'; }),
      op('terceirizar', 'Contratar a empresa de fora', 'O caixa agradece todo mês.', c => { cx(c, 0.7); mo(c, -7); alma(c, -4); if (c.r.chance(0.4)) { q(c, -3); return 'Os lençóis passaram a vir de outra cidade, e a faltar às segundas-feiras.'; } return 'Os lençóis passaram a vir de caminhão. Das doze, a empresa aproveitou quatro.'; })
    ] }
];
const cap1 = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const casoH = (id: string) => CASOS_HOSP56.find(c => c.id === id);
const dito = (s: DitoH, c: CtxH56) => (typeof s === 'function' ? s(c) : s);
const ctxDe = (v: Vida, x: Hosp56, id: string): CtxH56 => {
  const ano = anoDe(v.t);
  return { v, x, ano, pais: paisDaVida(v), nome: nome42(v, `hosp56_${id}_${ano}`, 45, casoH(id)?.ela ? 'feminino' : 'masculino'), nome2: nome42(v, `hosp56_${id}_${ano}_b`, 62), r: rngDe(v.id, 'hosp56', id, ano) };
};
export interface CasoVisivelH56 { titulo: string; texto: string; opcoes: { id: string; nome: string; sobre: string }[] }
export function casoVisivelHosp56(v: Vida, id: string): CasoVisivelH56 | undefined {
  const x = v.hosp56; const c = casoH(id);
  if (!x || !c) return undefined;
  const ctx = ctxDe(v, x, id);
  return { titulo: c.titulo, texto: c.texto(ctx), opcoes: c.opcoes.map(o => ({ id: o.id, nome: dito(o.nome, ctx), sobre: dito(o.sobre, ctx) })) };
}

/** Os casos do ano: um para a chefia de serviço, dois da direção clínica em diante; nada volta antes de oito anos. */
export function montarAnoHosp56(v: Vida, x: Hosp56): void {
  const ano = anoDe(v.t);
  if (x.ano === ano) return;
  // O que ficou sem resposta pesa: o hospital não espera.
  if (x.casos.length) { mais(x, 'qualidade', -2 * x.casos.length); mais(x, 'corpo', -2 * x.casos.length); }
  x.ano = ano; x.casos = [];
  const pais = paisDaVida(v);
  const r = rngDe(v.id, 'hosp56_ano', ano);
  const voltam = (x.seguir ?? []).filter(s => s.ano <= ano).map(s => s.id);
  x.seguir = (x.seguir ?? []).filter(s => s.ano > ano);
  for (const id of voltam) if (x.casos.length < 2 && casoH(id)) x.casos.push(id);
  const i = ORDEM_HOSP56.indexOf(x.cargo);
  const elegiveis = CASOS_HOSP56.filter(c => (c.peso ?? 1) > 0 && (!c.de || i >= ORDEM_HOSP56.indexOf(c.de)) && (c.desde === undefined || ano >= c.desde) && (c.fim === undefined || ano <= c.fim) && (!c.br || pais === 'BR')
    && (!c.tipo || c.tipo.includes(x.tipo)) && (x.vistos[c.id] === undefined || ano - x.vistos[c.id] >= 8) && !x.casos.includes(c.id) && (!c.quando || c.quando(ctxDe(v, x, c.id))));
  const n = i >= 1 ? 2 : 1;
  while (x.casos.length < n && elegiveis.length) {
    const c = r.weighted(elegiveis, y => (y.peso ?? 1) * (y.fim !== undefined ? 2 : 1));
    if (!c) break;
    elegiveis.splice(elegiveis.indexOf(c), 1);
    x.casos.push(c.id);
  }
}

/* ------------------------------------------------------------------ a escada */

/** O que falta para o cargo (vazio: pode). `entrar` é a chefia de serviço, de quem ainda não tem cargo. */
export function faltaParaHosp56(v: Vida, a: CargoHosp56): string[] {
  const falta: string[] = [];
  const e = v.trabalho.atual;
  const ramo = noHospital56(v);
  if (!e || !ramo) return ['trabalhar dentro de um hospital, como médico ou na enfermagem'];
  const x = hosp56De(v);
  const anos = Math.floor((v.t - e.tInicio) / 12);
  const ano = anoDe(v.t);
  if (a === 'chefe') {
    if (ramo === 'enfermagem' && e.ocupacaoId !== 'enfermeiro_chefe' && e.ocupacaoId !== 'enfermeiro') falta.push('ser enfermeiro formado');
    if (anos < 4) falta.push(`${4 - anos} ${4 - anos === 1 ? 'ano' : 'anos'} a mais de casa (pedem quatro)`);
    if ((e.desempenho ?? 50) < 55) falta.push('um trabalho mais bem visto pela direção');
    return falta;
  }
  if (!x) return ['a chefia de um serviço'];
  const noCargo = ano - x.cargoDesde;
  if (a === 'clinico') {
    if (ramo !== 'medicina') falta.push('ser médico (o diretor clínico é eleito pelos médicos, entre os médicos)');
    if (noCargo < 2 && x.cargo === 'chefe') falta.push('dois anos na chefia do serviço');
    if (x.corpo < 55) falta.push('o apoio do corpo clínico');
  }
  if (a === 'tecnico') {
    if (ramo !== 'medicina') falta.push('ser médico (a lei exige um médico como diretor técnico)');
    if (x.cargo === 'chefe') falta.push('ter passado pela direção clínica');
    else if (noCargo < 2) falta.push('dois anos na direção clínica');
    if (x.mantenedora < 55) falta.push(`a confiança de quem mantém o hospital (${x.quemMantem})`);
  }
  if (a === 'geral') {
    if (ramo === 'medicina') { if (x.cargo !== 'tecnico') falta.push('ter sido diretor técnico'); else if (noCargo < 3) falta.push('três anos na direção técnica'); }
    else if (noCargo < 6) falta.push(`${6 - noCargo} ${6 - noCargo === 1 ? 'ano' : 'anos'} a mais na chefia de enfermagem (pedem seis)`);
    if (x.mantenedora < 62) falta.push(`a confiança de quem mantém o hospital (${x.quemMantem})`);
    if (x.qualidade < 55) falta.push('um hospital com a qualidade em ordem');
  }
  return falta;
}
/** A chance de ganhar a eleição do corpo clínico (dita antes, na tela). */
export const chanceNaEleicaoClinica56 = (x: Hosp56) => Math.round(clamp((x.corpo - 30) / 55, 0.1, 0.92) * 100);

function assumir(v: Vida, x: Hosp56, c: CargoHosp56): void {
  const e = v.trabalho.atual!;
  if (x.grat) e.salario -= x.grat;
  x.grat = Math.round(e.salario * GRAT[c] / 10) * 10;
  e.salario += x.grat;
  x.cargo = c; x.cargoDesde = anoDe(v.t);
}
function deixar(v: Vida, x: Hosp56, texto: string): void {
  const e = v.trabalho.atual;
  if (e && x.grat && e.tInicio === x.chave) e.salario -= x.grat;
  if (v.hosp56 === x) {
    (v.passado56 ??= {}).hospital = { nome: x.nome, cargo: nomeCargoHosp56(v, x.cargo, x.ramo), de: x.desde, ate: anoDe(v.t), leitos: x.leitos, obras: Object.keys(x.obras).length };
    v.hosp56 = undefined;
  }
  escrever(v, { texto, relevancia: 'biografia', tema: 'trabalho' });
}

/* ------------------------------------------------------------------ as ações */

export function dispHospital56(v: Vida, o: OpHospital56): Veredito {
  const ano = anoDe(v.t);
  const x = hosp56De(v);
  if (o.acao === 'entrar') {
    if (x) return bloqueio('incompativel', 'Você já tem cargo na direção.');
    const falta = faltaParaHosp56(v, 'chefe');
    return falta.length ? bloqueio('requisito', `Falta: ${falta.join('; ')}.`) : PERMITIDO;
  }
  if (!x) return bloqueio('incompativel', 'Você não tem cargo na direção do hospital.');
  if (o.acao === 'renunciar') return PERMITIDO;
  if (o.acao === 'caso') {
    if (!o.id || !x.casos.includes(o.id)) return bloqueio('incompativel', 'Este caso não está com você.');
    return casoH(o.id)?.opcoes.some(y => y.id === o.escolha) ? PERMITIDO : bloqueio('impossivel', 'Essa saída não existe.');
  }
  if (o.acao === 'subir') {
    const a = o.id as CargoHosp56;
    if (!ORDEM_HOSP56.includes(a) || ORDEM_HOSP56.indexOf(a) <= ORDEM_HOSP56.indexOf(x.cargo)) return bloqueio('incompativel', 'Você já passou desse cargo.');
    if (a === 'clinico' && x.doAno.eleicao === ano) return bloqueio('incompativel', 'A eleição do corpo clínico deste ano já aconteceu.');
    const falta = faltaParaHosp56(v, a);
    return falta.length ? bloqueio('requisito', `Falta: ${falta.join('; ')}.`) : PERMITIDO;
  }
  if (o.acao === 'obra') {
    const ob = OBRAS_HOSP56.find(y => y.id === o.id);
    if (!ob) return bloqueio('impossivel', 'Isso não existe.');
    if (ob.desde !== undefined && ano < ob.desde) return bloqueio('impossivel', `Isso só existe a partir de ${ob.desde}.`);
    if (ORDEM_HOSP56.indexOf(x.cargo) < ORDEM_HOSP56.indexOf(ob.de)) return bloqueio('requisito', `Isso é decisão do ${NOMES[ob.de][0]} em diante.`);
    if (ob.dura === 'ano' ? x.doAno[ob.id] === ano : ob.id === 'leitos' ? !!x.obras.leitos2 : !!x.obras[ob.id]) return bloqueio('incompativel', ob.dura === 'ano' ? 'Isso já foi feito este ano.' : 'Isso já foi feito.');
    const f = ob.falta?.(x);
    if (f) return bloqueio('requisito', `Falta: ${f}.`);
    return x.caixa < ob.custo ? bloqueio('requisito', `O caixa do hospital não cobre: pede ${String(ob.custo).replace('.', ',')} ${ob.custo === 1 ? 'mês' : 'meses'} de despesa, e há ${String(x.caixa).replace('.', ',')}.`) : PERMITIDO;
  }
  return bloqueio('impossivel', 'Isso não existe.');
}

export function fazerHospital56(v: Vida, o: OpHospital56): string {
  const ano = anoDe(v.t);
  const pais = paisDaVida(v);
  if (o.acao === 'entrar') {
    const e = v.trabalho.atual!;
    const ramo = noHospital56(v)!;
    const r = rngDe(v.id, 'hosp56_novo', e.tInicio);
    const tipo: TipoHosp56 = e.contrato === 'servidor' ? 'publico' : r.weighted<TipoHosp56>(['publico', 'filantropico', 'particular'], t => (t === 'filantropico' ? (ano < 1970 ? 5 : 3) : t === 'publico' ? 3 : ano < 1960 ? 1 : 3))!;
    const x: Hosp56 = {
      chave: e.tInicio, tipo, nome: e.empregador, ramo, cargo: 'chefe', cargoDesde: ano, desde: ano,
      leitos: 80 + r.int(0, 12) * 10, ocupacao: 82 + r.int(0, 22), fila: 3 + r.int(0, 6) / 2, caixa: (tipo === 'particular' ? 3.5 : 2) + r.int(0, 20) / 10,
      qualidade: 44 + r.int(0, 18), moral: 46 + r.int(0, 16), corpo: 48 + r.int(0, 12), mantenedora: 48 + r.int(0, 12),
      quemMantem: tipo === 'publico' ? 'a secretaria de saúde' : tipo === 'filantropico' ? 'a irmandade' : 'os donos',
      obras: {}, doAno: {}, ano: 0, casos: [], vistos: {}, livro: []
    };
    // O hospital já vem com o que era comum ter na época.
    if (ano >= 1995 && r.chance(0.5)) x.obras.uti = ano - r.int(3, 15);
    if (tipo === 'publico' && (e.empregador.toLowerCase().includes('universit') || r.chance(0.25))) { x.universitario = true; x.quemMantem = 'a reitoria'; }
    v.hosp56 = x;
    assumir(v, x, 'chefe');
    const t = `Você assumiu a ${nomeCargoHosp56(v, 'chefe', ramo) === 'chefe de enfermagem' ? 'chefia de enfermagem' : 'chefia do serviço'} (${x.nome}, ${NOME_TIPO_HOSP56[tipo]}). ${quemOHospitalAtende56(tipo, pais, ano)}`;
    x.livro.unshift({ ano, texto: t });
    escrever(v, { texto: `Assumiu a ${ramo === 'enfermagem' ? 'chefia de enfermagem' : 'chefia de um serviço'} no hospital (${x.nome}).`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    montarAnoHosp56(v, x);
    return t;
  }
  const x = hosp56De(v)!;
  const nota = (t: string) => { x.livro.unshift({ ano, texto: t }); if (x.livro.length > 30) x.livro.length = 30; return t; };
  if (o.acao === 'renunciar') { const t = `Você deixou o cargo de ${nomeCargoHosp56(v, x.cargo, x.ramo)} e voltou só ao ${x.ramo === 'medicina' ? 'consultório e ao centro cirúrgico' : 'posto de enfermagem'}.`; deixar(v, x, t); return t; }
  if (o.acao === 'caso') {
    const c = casoH(o.id!)!;
    const texto = c.opcoes.find(y => y.id === o.escolha)!.fazer(ctxDe(v, x, c.id));
    x.casos = x.casos.filter(id => id !== c.id);
    x.vistos[c.id] = ano;
    escrever(v, { texto: `${c.titulo}. ${texto}`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
    return nota(`${c.titulo}: ${texto}`);
  }
  if (o.acao === 'obra') {
    const ob = OBRAS_HOSP56.find(y => y.id === o.id)!;
    cxH(x, -ob.custo);
    if (ob.dura === 'ano') x.doAno[ob.id] = ano; else if (!x.obras[ob.id]) x.obras[ob.id] = ano;
    const t = ob.fazer(x, rngDe(v.id, 'hosp56_obra', ob.id, ano));
    if (ob.dura === 'fica') escrever(v, { texto: `Na direção do hospital: ${t}`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    return nota(t);
  }
  // subir
  const a = o.id as CargoHosp56;
  if (a === 'clinico') {
    x.doAno.eleicao = ano;
    const chance = chanceNaEleicaoClinica56(x) / 100;
    if (!rngDe(v.id, 'hosp56_eleicao', ano).chance(chance)) { mais(x, 'corpo', -3); abalar(v, 'a eleição perdida', -4, 3); return nota(`O corpo clínico votou, em urna, e escolheu outro nome. Você segue na chefia do serviço; há nova eleição no ano que vem.`); }
    assumir(v, x, 'clinico');
    escrever(v, { texto: `${flex(ge(v), 'Eleito', 'Eleita')} ${nomeCargoHosp56(v, 'clinico')} pelos médicos do hospital (${x.nome}).`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
    return nota('O corpo clínico votou, em urna, e escolheu você: é quem fala pelos médicos diante da direção, e quem responde pela conduta deles.');
  }
  assumir(v, x, a);
  if (a === 'geral') marcar(v, 'lideranca', `Dirigiu um hospital (${x.nome}).`, 3, {});
  escrever(v, { texto: `${flex(ge(v), 'Nomeado', 'Nomeada')} ${nomeCargoHosp56(v, a)} (${x.nome}).`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
  return nota(a === 'tecnico' ? `${x.quemMantem.charAt(0).toUpperCase()}${x.quemMantem.slice(1)} nomeou você: perante o conselho de medicina, quem responde pelas condições do hospital agora é você.` : 'O hospital inteiro passa a ser seu: os leitos, as contas, a equipe e a porta do pronto-socorro.');
}

/* ------------------------------------------------------------------ o ano */

function anoDoHospital56(v: Vida): void {
  const x = v.hosp56;
  if (!x) return;
  const ano = anoDe(v.t);
  if (!hosp56De(v) || !noHospital56(v)) { deixar(v, x, `Com a saída do hospital, acabou o cargo de ${nomeCargoHosp56(v, x.cargo, x.ramo)}.`); return; }
  const r = rngDe(v.id, 'hosp56_fecho', ano);
  const i = ORDEM_HOSP56.indexOf(x.cargo);
  // O hospital anda sozinho: a cidade cresce, a fila volta, o caixa depende do tipo e da época.
  filaH(x, 0.6 + r.next() * 0.6 + (x.doAno.plantonistas === ano - 1 ? 0.8 : 0));
  ocupH(x, 2 + r.int(0, 4));
  const pais = paisDaVida(v);
  const renda = x.tipo === 'particular' ? 0.5 : pais === 'BR' && ano >= 1990 ? -0.3 : 0;
  cxH(x, renda + (x.obras.ala_particular ? 0.4 : 0) + (x.obras.acreditacao ? 0.3 : 0) - (x.obras.uti ? 0.25 : 0) + (x.mantenedora - 50) / 60 + (r.next() - 0.4) * 0.8);
  mais(x, 'moral', (50 - x.moral) * 0.08 - (x.ocupacao > 100 ? 3 : 0));
  mais(x, 'qualidade', (x.moral - 50) / 12 - (x.ocupacao > 105 ? 2 : 0) - (x.caixa < 1 ? 3 : 0));
  if (x.crise && ano > x.crise.ate) x.crise = undefined;
  // Quem mantém o hospital troca a direção que perdeu a confiança (o diretor clínico só o corpo clínico tira).
  if (i >= 2 && x.mantenedora < 22) { const t = `${x.quemMantem.charAt(0).toUpperCase()}${x.quemMantem.slice(1)} trocou a direção do hospital: você deixou o cargo de ${nomeCargoHosp56(v, x.cargo, x.ramo)}.`; abalar(v, 'a destituição', -8, 6); deixar(v, x, t); return; }
  if (x.cargo === 'clinico' && x.corpo < 22) { const t = 'O corpo clínico convocou assembleia e destituiu você da direção clínica.'; abalar(v, 'a destituição', -8, 6); deixar(v, x, t); return; }
  if (i >= 2 && x.qualidade >= 70 && x.caixa >= 3) v.fatos.hospital_referencia56 = v.t;
}

registrarExtra38(['hospital56'], dispHospital56 as never, fazerHospital56 as never);
registrarGanchoDoAno39(v => { anoDoHospital56(v); const x = hosp56De(v); if (x) montarAnoHosp56(v, x); });
