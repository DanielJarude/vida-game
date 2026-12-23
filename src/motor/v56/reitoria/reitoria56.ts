/**
 * VIDA 56 · A REITORIA: o professor da universidade pública que sobe pelos cargos de direção.
 *
 *   a escada      chefe de departamento (os colegas votam), diretor da unidade (a consulta à unidade), pró-reitor (o
 *                 reitor convida), reitor (a consulta à comunidade, a lista do conselho e a nomeação). O emprego de base
 *                 continua: o cargo é um mandato, com gratificação, e no fim dele volta-se à sala de aula;
 *   a época       no Brasil, lista sêxtupla e mandato sem recondução de 1977 a 1995 (Lei 6.420/1977, Decreto
 *                 80.536/1977); lista tríplice, 70% do peso para os docentes e uma recondução de 1996 em diante (Lei
 *                 9.192/1995, Decreto 1.916/1996). Quem nomeia pode escolher outro nome da lista. [A] as chances;
 *   o grupo       os três segmentos (docentes, técnicos, estudantes), cada um com o seu apoio a você;
 *   a mesa        dois ou três casos por ano, do cargo e da época; nada volta antes de oito anos;
 *   o campus      as obras entregues ficam no desenho; a greve e a ocupação também, enquanto durarem.
 *
 * Fora do Brasil, por abstração: a eleição pela comunidade (tradição continental) ou a escolha por um conselho (Estados
 * Unidos, Reino Unido, Japão). Fontes em `docs/VIDA56-FONTES.md`.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { flex, ge } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { paisDaVida } from '../../mundo/vida';
import { abalar } from '../../sistemas/abalo';
import { marcar } from '../../sistemas/marcas';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { nome42 } from '../../v42/comum42';
import type { OpReitoria56 } from '../ops56';

export type Cargo56 = 'docente' | 'chefe' | 'diretor' | 'pro_reitor' | 'reitor';
export const ORDEM_CARGO56: Cargo56[] = ['docente', 'chefe', 'diretor', 'pro_reitor', 'reitor'];
export type Segmento56 = 'doc' | 'tec' | 'est';

export interface Eleicao56 { ano: number; cargo: Cargo56; voto: number; lugar: number; lista: number; nomeado: boolean; rival: string; texto: string }
export interface Reit56 {
  /** O emprego a que este estado pertence (a entrada na universidade). */
  chave: number;
  desde: number;
  cargo: Cargo56;
  /** O ano em que o mandato de agora termina. */
  ate?: number;
  /** Mandatos seguidos de reitor. */
  mandatos: number;
  foi: Cargo56[];
  /** O apoio dos docentes, dos técnicos e dos estudantes (0–100). */
  doc: number; tec: number; est: number;
  /** O nome no conselho universitário e fora dele (0–100). */
  nome: number;
  /** O caixa da universidade, em meses de custeio. */
  caixa: number;
  obras: string[];
  obraEm?: number;
  verbaEm?: number;
  cand?: { a: Cargo56; ano: number; campanha: string[] };
  /** Quem ocupa a reitoria quando não é você. */
  reitor: { nome: string; genero: 'masculino' | 'feminino'; relacao: number; ate: number };
  rival: { nome: string; genero: 'masculino' | 'feminino' };
  /** O ano da greve e o da ocupação (o desenho mostra enquanto for o ano de agora). */
  greve?: number;
  ocupada?: number;
  /** A gratificação somada ao salário enquanto o mandato dura. */
  grat?: number;
  eleicao?: Eleicao56;
  ano: number;
  casos: string[];
  vistos: Record<string, number>;
  seguir?: { id: string; ano: number }[];
  livro: { ano: number; texto: string }[];
}

/* ------------------------------------------------------------------ o lugar e a época */

/** Onde a escolha é de um conselho, e não da comunidade. [A] */
const POR_CONSELHO = new Set(['US', 'GB', 'JP', 'CA', 'AU', 'NZ', 'IE', 'IN', 'SG', 'KR', 'CN']);
export const formaDaEscolha56 = (pais: string): 'eleicao' | 'conselho' => (POR_CONSELHO.has(pais) ? 'conselho' : 'eleicao');
export function tituloReitor56(pais: string, g: string): string {
  if (pais === 'GB' || pais === 'AU' || pais === 'NZ' || pais === 'IN') return g === 'feminino' ? 'vice-chanceler' : 'vice-chanceler';
  if (pais === 'US' || pais === 'CA' || pais === 'JP' || pais === 'FR' || pais === 'KR' || pais === 'CN') return 'presidente da universidade';
  return g === 'feminino' ? 'reitora' : 'reitor';
}

export interface Regra56 {
  /** Quantos nomes vão na lista (0: quem vence a consulta assume). */
  lista: 0 | 3 | 6;
  /** Há consulta à comunidade antes da lista? */
  consulta: boolean;
  /** O peso de cada segmento na consulta. */
  peso: Record<Segmento56, number>;
  /** Quantos mandatos seguidos de reitor. */
  mandatos: 1 | 2;
  /** A chance de quem nomeia não escolher o primeiro da lista. */
  desvio: number;
  texto: string;
}
/** A regra da escolha do reitor, no país e no ano. */
export function regraDoReitor56(pais: string, ano: number): Regra56 {
  if (pais !== 'BR') {
    return formaDaEscolha56(pais) === 'conselho'
      ? { lista: 0, consulta: false, peso: { doc: 1, tec: 0, est: 0 }, mandatos: 2, desvio: 0, texto: 'Aqui, um conselho de fora da sala de aula escolhe quem dirige a universidade: pesam o seu nome e o que os professores dizem de você.' }
      : { lista: 0, consulta: true, peso: { doc: 0.6, tec: 0.15, est: 0.25 }, mandatos: 2, desvio: 0, texto: 'Aqui, a comunidade acadêmica elege quem dirige a universidade, e o eleito assume.' };
  }
  if (ano >= 1996) return { lista: 3, consulta: true, peso: { doc: 0.7, tec: 0.15, est: 0.15 }, mandatos: 2, desvio: ano >= 2019 && ano <= 2022 ? 0.3 : 0.1, texto: 'A comunidade é consultada (o voto dos docentes vale 70%), o conselho monta a lista tríplice e o governo nomeia um dos três. Mandato de quatro anos, com uma recondução.' };
  if (ano >= 1977) return { lista: 6, consulta: false, peso: { doc: 1, tec: 0, est: 0 }, mandatos: 1, desvio: ano <= 1984 ? 0.45 : 0.2, texto: 'Um colégio eleitoral monta a lista sêxtupla e o governo nomeia um dos seis. Mandato de quatro anos, sem recondução.' };
  return { lista: 3, consulta: false, peso: { doc: 1, tec: 0, est: 0 }, mandatos: 2, desvio: ano >= 1964 ? 0.45 : 0.15, texto: 'O conselho universitário monta a lista e o governo nomeia. Não há consulta a estudantes nem a funcionários.' };
}

export const NOME_CARGO56: Record<Cargo56, [string, string]> = {
  docente: ['professor', 'professora'], chefe: ['chefe de departamento', 'chefe de departamento'], diretor: ['diretor da unidade', 'diretora da unidade'],
  pro_reitor: ['pró-reitor', 'pró-reitora'], reitor: ['reitor', 'reitora']
};
export function nomeCargo56(v: Vida, c: Cargo56): string {
  if (c === 'reitor') return tituloReitor56(paisDaVida(v), ge(v));
  return NOME_CARGO56[c][ge(v) === 'feminino' ? 1 : 0];
}
const MANDATO: Record<Cargo56, number> = { docente: 0, chefe: 2, diretor: 4, pro_reitor: 4, reitor: 4 };
const GRAT: Record<Cargo56, number> = { docente: 0, chefe: 0.08, diretor: 0.22, pro_reitor: 0.35, reitor: 0.6 };

/* ------------------------------------------------------------------ o estado */

export const naUniversidade56 = (v: Vida): boolean => v.trabalho.atual?.ocupacaoId === 'professor_univ' && !v.trabalho.atual.formacaoAte;

function novoReitor(v: Vida, ano: number, semente: string): Reit56['reitor'] {
  const r = rngDe(v.id, 'reit56_reitor', semente);
  const genero = r.chance(ano >= 1990 ? 0.35 : 0.08) ? 'feminino' : 'masculino';
  return { nome: nome42(v, `reit56_r_${semente}`, 58, genero), genero, relacao: 45 + r.int(0, 15), ate: ano + r.int(1, 4) };
}

/** O estado da reitoria para o emprego de agora (cria na primeira vez; só para o professor da universidade pública). */
export function reit56De(v: Vida): Reit56 | undefined {
  if (!naUniversidade56(v)) return undefined;
  const e = v.trabalho.atual!;
  const x = v.reit56;
  if (x && x.chave === e.tInicio) return x;
  const ano = anoDe(v.t);
  const r = rngDe(v.id, 'reit56', e.tInicio);
  const g = r.chance(0.4) ? 'feminino' : 'masculino';
  const nova: Reit56 = {
    chave: e.tInicio, desde: anoDe(e.tInicio), cargo: 'docente', mandatos: 0, foi: [],
    doc: 45 + r.int(0, 12), tec: 42 + r.int(0, 12), est: 45 + r.int(0, 12), nome: 35 + r.int(0, 10), caixa: 4 + r.int(0, 4), obras: [],
    reitor: novoReitor(v, ano, String(e.tInicio)), rival: { nome: nome42(v, `reit56_rival_${e.tInicio}`, 50, g), genero: g },
    ano: 0, casos: [], vistos: {}, livro: []
  };
  // A tela final conta a universidade de antes: os cargos que se teve nela ficam guardados quando o emprego muda.
  if (x && (x.foi.length || x.cargo !== 'docente')) ((v.passado56 ??= {}).reitoria ??= []).push({ cargos: [...x.foi, x.cargo], de: x.desde, ate: ano, mandatos: x.mandatos, obras: x.obras.length, livro: x.livro.slice(0, 8).map(l => `${l.ano} · ${l.texto}`) });
  v.reit56 = nova;
  return nova;
}

const anosDeCasa = (v: Vida) => Math.floor((v.t - v.trabalho.atual!.tInicio) / 12);
export const palavraApoio56 = (n: number) => (n >= 75 ? 'do seu lado' : n >= 58 ? 'simpático a você' : n >= 42 ? 'dividido' : n >= 28 ? 'desconfiado' : 'contra você');
export const palavraCaixa56 = (n: number) => (n >= 8 ? 'folgado' : n >= 5 ? 'no azul' : n >= 3 ? 'apertado' : n >= 1 ? 'no limite' : 'sem dinheiro para a conta de luz');
export const NOME_SEGMENTO56: Record<Segmento56, string> = { doc: 'os docentes', tec: 'os técnicos', est: 'os estudantes' };

/* ------------------------------------------------------------------ as obras */

export interface Obra56 { id: string; nome: string; sobre: string; minimo: Cargo56; custo: number; fazer: (x: Reit56) => void }
const mexe = (x: Reit56, s: Segmento56 | 'nome', n: number) => { x[s] = clamp(x[s] + n); };
export const OBRAS56: Obra56[] = [
  { id: 'laboratorios', nome: 'Os laboratórios novos', sobre: 'Os docentes param de dividir bancada.', minimo: 'diretor', custo: 2, fazer: x => { mexe(x, 'doc', 10); mexe(x, 'nome', 4); } },
  { id: 'biblioteca', nome: 'A biblioteca central', sobre: 'Aberta até a meia-noite. Todo mundo usa.', minimo: 'diretor', custo: 2, fazer: x => { mexe(x, 'est', 6); mexe(x, 'doc', 5); mexe(x, 'nome', 3); } },
  { id: 'restaurante', nome: 'O restaurante universitário', sobre: 'Almoço barato para quem não tem como.', minimo: 'pro_reitor', custo: 3, fazer: x => { mexe(x, 'est', 14); mexe(x, 'tec', 5); } },
  { id: 'moradia', nome: 'A moradia estudantil', sobre: 'Quem vem de longe consegue ficar.', minimo: 'pro_reitor', custo: 3, fazer: x => { mexe(x, 'est', 12); mexe(x, 'nome', 3); } },
  { id: 'creche', nome: 'A creche dos servidores', sobre: 'Os técnicos pediam há vinte anos.', minimo: 'pro_reitor', custo: 2, fazer: x => { mexe(x, 'tec', 14); mexe(x, 'doc', 3); } },
  { id: 'hospital', nome: 'A ala nova do hospital universitário', sobre: 'A cidade inteira passa a dever algo à universidade.', minimo: 'reitor', custo: 4, fazer: x => { mexe(x, 'nome', 10); mexe(x, 'doc', 4); mexe(x, 'tec', 4); } },
  { id: 'campus', nome: 'O campus do interior', sobre: 'A universidade chega a quem nunca teve uma por perto.', minimo: 'reitor', custo: 5, fazer: x => { mexe(x, 'nome', 12); mexe(x, 'est', 5); mexe(x, 'doc', -3); } }
];

/* ------------------------------------------------------------------ a mesa */

export interface Ctx56 { v: Vida; x: Reit56; ano: number; pais: string; nome: string; nome2: string; r: Rng }
type Dito56 = string | ((c: Ctx56) => string);
export interface Opcao56 { id: string; nome: Dito56; sobre: Dito56; fazer: (c: Ctx56) => string }
export interface Caso56 {
  id: string;
  /** O cargo mínimo para o caso chegar à mesa (e o máximo, quando é coisa de quem ainda não manda). */
  de: Cargo56; ate?: Cargo56;
  desde?: number; fim?: number; br?: boolean; peso?: number; ela?: boolean;
  quando?: (c: Ctx56) => boolean;
  titulo: string;
  texto: (c: Ctx56) => string;
  opcoes: Opcao56[];
}
const doc = (c: Ctx56, n: number) => mexe(c.x, 'doc', n);
const tec = (c: Ctx56, n: number) => mexe(c.x, 'tec', n);
const est = (c: Ctx56, n: number) => mexe(c.x, 'est', n);
const nom = (c: Ctx56, n: number) => mexe(c.x, 'nome', n);
const cx = (c: Ctx56, n: number) => { c.x.caixa = Math.max(0, Math.round((c.x.caixa + n) * 10) / 10); };
const cabeca = (c: Ctx56, n: number) => abalar(c.v, 'o cargo na universidade', -Math.round(n / 2), n);
const alma = (c: Ctx56, n: number) => abalar(c.v, 'a consciência', n, n < 0 ? -n : 0);
const seguir = (c: Ctx56, id: string, anos = 1) => { (c.x.seguir ??= []).push({ id, ano: c.ano + anos }); };
const op = (id: string, nome: Dito56, sobre: Dito56, fazer: (c: Ctx56) => string): Opcao56 => ({ id, nome, sobre, fazer });
const chefia = (c: Ctx56) => (c.x.cargo === 'reitor' ? 'a reitoria' : c.x.cargo === 'pro_reitor' ? 'a pró-reitoria' : c.x.cargo === 'diretor' ? 'a diretoria' : 'a chefia do departamento');

export const CASOS56: Caso56[] = [
  /* --- de quem chefia o departamento em diante --- */
  { id: 'r_disciplinas', de: 'chefe', ate: 'diretor', titulo: 'A disciplina que ninguém quer',
    texto: c => `Cálculo para a turma da noite, sexta-feira, 22h. Ninguém do departamento quer. ${c.nome}, o titular mais antigo, diz que "já deu a parte dele".`,
    opcoes: [
      op('rodizio', 'Fazer um rodízio que inclui os titulares', 'Justo. Os antigos não vão gostar.', c => { doc(c, -4); est(c, 5); nom(c, 2); return `O rodízio passou na reunião por um voto. ${c.nome.split(' ')[0]} deu a aula de sexta bufando, e deu bem.`; }),
      op('substituto', 'Deixar com o professor substituto', 'Ninguém reclama. Quase ninguém.', c => { doc(c, 3); est(c, -4); return 'O substituto pegou as três turmas da noite. A evasão delas subiu.'; }),
      op('eu', 'Dar a aula você', 'Chefe que dá exemplo: a sexta-feira vai embora.', c => { doc(c, 5); est(c, 4); cabeca(c, 6); return 'Você deu Cálculo às sextas, 22h, o ano inteiro. Ninguém mais discutiu a distribuição.'; })
    ] },
  { id: 'r_concurso', de: 'chefe', ate: 'pro_reitor', titulo: 'O concurso com candidato certo',
    texto: c => `Abriu a vaga de professor do departamento. ${c.nome}, da banca, avisa em voz baixa que a vaga "é do orientando dele". O rapaz é bom. Os outros inscritos também.`,
    opcoes: [
      op('trocar', 'Trocar a banca por gente de fora', 'O concurso fica limpo; o colega, ofendido.', c => { doc(c, -5); nom(c, 5); alma(c, 4); return 'Três professores de outras universidades na banca. Ganhou uma candidata que ninguém conhecia. O colega passou um ano sem te cumprimentar.'; }),
      op('deixar', 'Deixar a banca como está', 'Sempre foi assim.', c => { doc(c, 4); alma(c, -5); if (c.r.chance(0.3)) { nom(c, -8); seguir(c, 'r_concurso_volta', 1); return 'O orientando ganhou. Uma candidata recorreu com as planilhas de nota na mão, e o caso foi para o Ministério Público.'; } return 'O orientando ganhou. Ninguém recorreu.'; })
    ] },
  { id: 'r_concurso_volta', de: 'chefe', peso: 0, titulo: 'O concurso anulado',
    texto: () => 'A Justiça anulou o concurso do departamento e pediu os nomes de quem montou a banca. O seu está na ata.',
    opcoes: [
      op('assumir', 'Assumir o erro e refazer com banca externa', 'Dói agora; passa.', c => { nom(c, 3); doc(c, -3); return 'Você assinou a nota assumindo a falha. O concurso novo saiu limpo.'; }),
      op('defender', 'Defender a banca até o fim', 'O departamento fecha com você. O jornal, não.', c => { doc(c, 5); nom(c, -6); return 'O departamento assinou uma moção de apoio. O jornal da cidade publicou a moção e as planilhas, lado a lado.'; })
    ] },
  { id: 'r_plagio', de: 'chefe', titulo: 'O artigo copiado',
    texto: c => `Uma doutoranda mostra duas páginas: o artigo novo de ${c.nome}, o pesquisador mais citado da casa, e a dissertação dela, de três anos atrás. São iguais.`,
    opcoes: [
      op('comissao', 'Abrir a comissão de ética', 'O nome dele é o nome da universidade.', c => { doc(c, -6); est(c, 6); nom(c, 4); alma(c, 5); return 'A comissão confirmou o plágio. O artigo foi retirado; ele pediu aposentadoria. Três grupos de pesquisa pararam de falar com você.'; }),
      op('conversa', 'Chamar os dois para uma conversa', 'Talvez ela aceite a coautoria.', c => { if (c.r.chance(0.5)) { est(c, -3); return 'Ela aceitou o nome no artigo e uma bolsa. Saiu da sala sem olhar para ninguém.'; } est(c, -8); nom(c, -5); return 'Ela não aceitou e publicou a comparação nas redes. A pergunta passou a ser por que a universidade tentou abafar.'; }),
      op('nada', 'Dizer que isso se resolve entre orientador e aluna', 'Não é com você.', c => { alma(c, -6); est(c, -5); return 'Ela trancou o doutorado no semestre seguinte.'; })
    ] },
  { id: 'r_assedio', de: 'chefe', ela: true, titulo: 'A porta fechada',
    texto: c => `${c.nome}, aluna do mestrado, pede para falar a sós. O orientador condiciona a bolsa a "jantares". Ela tem as mensagens.`,
    opcoes: [
      op('processo', 'Abrir o processo e trocar o orientador hoje', 'Ela não perde a bolsa. O departamento racha.', c => { est(c, 8); doc(c, -4); alma(c, 6); nom(c, 3); return 'Ele foi afastado da pós em uma semana. Mais duas alunas apareceram para depor.'; }),
      op('ouvidoria', 'Encaminhar à ouvidoria', 'O caminho formal. Leva meses.', c => { est(c, -2); return 'A ouvidoria levou sete meses. Ela terminou o mestrado em outra universidade.'; })
    ] },
  { id: 'r_trote', de: 'chefe', titulo: 'O trote',
    texto: () => 'Um calouro foi parar no pronto-socorro depois do trote do curso: obrigaram a beber até cair. Os veteranos dizem que é tradição.',
    opcoes: [
      op('punir', 'Suspender os veteranos envolvidos', 'A tradição acaba este ano.', c => { est(c, -5); nom(c, 5); doc(c, 2); return 'Seis suspensões. No ano seguinte, o trote foi plantar árvores no campus. Meio sem graça, e ninguém foi para o hospital.'; }),
      op('pacto', 'Chamar o centro acadêmico e fazer um pacto', 'Sem punição agora; com regra daqui em diante.', c => { est(c, 4); if (c.r.chance(0.35)) { nom(c, -6); return 'O pacto durou um ano. No seguinte, outro calouro no hospital, e o seu nome na matéria: "a direção sabia".'; } return 'O pacto pegou: a semana de recepção virou gincana com os professores.'; })
    ] },
  { id: 'r_verba_lab', de: 'chefe', ate: 'diretor', titulo: 'A verba que sobrou',
    texto: c => `Sobrou verba no fim do ano e ela volta para o governo se não for gasta. ${c.nome} quer um microscópio; ${c.nome2} quer consertar o telhado da sala de aula.`,
    opcoes: [
      op('telhado', 'O telhado', 'Chove na sala desde março.', c => { est(c, 7); tec(c, 3); doc(c, -2); return 'O telhado ficou pronto antes das chuvas. O microscópio ficou para o edital do ano seguinte.'; }),
      op('microscopio', 'O microscópio', 'Sai artigo. A goteira continua.', c => { doc(c, 5); nom(c, 4); est(c, -5); return 'O microscópio rendeu dois artigos. Os alunos fizeram um vídeo do balde na sala, e ele rendeu mais.'; })
    ] },
  /* --- de qualquer época --- */
  { id: 'r_faltoso', de: 'chefe', titulo: 'O titular que não aparece',
    texto: c => `${c.nome}, professor titular, não dá uma aula inteira há dois anos: manda o monitor. Os alunos fizeram um abaixo-assinado. Ele é amigo de metade do conselho.`,
    opcoes: [
      op('processo', 'Abrir o processo administrativo', 'A regra é para todos. Ele tem amigos.', c => { est(c, 7); doc(c, -5); nom(c, 3); return 'O processo andou oito meses e terminou em advertência. Ele voltou a dar aula, de cara fechada.'; }),
      op('conversa', 'Almoçar com ele e pedir que volte', 'Sem papel. Depende dele.', c => { if (c.r.chance(0.5)) { est(c, 4); return 'Ele voltou no semestre seguinte. Disse que ninguém nunca tinha pedido.'; } est(c, -5); return 'Ele prometeu no almoço e mandou o monitor na segunda-feira.'; })
    ] },
  { id: 'r_vestibular', de: 'diretor', fim: 2009, titulo: 'A prova que vazou',
    texto: () => 'Na véspera do vestibular, um cursinho da cidade distribuiu um "simulado" com doze questões idênticas às da prova. Trinta mil candidatos fazem o exame amanhã.',
    opcoes: [
      op('anular', 'Adiar o exame e refazer a prova', 'Caro, e trinta mil famílias furiosas.', c => { cx(c, -1.5); nom(c, 5); est(c, -3); return 'O exame foi adiado por três semanas. A polícia achou o funcionário da gráfica. Ninguém pôde dizer que a prova foi comprada.'; }),
      op('manter', 'Manter a prova e anular só as doze questões', 'Sai mais barato. A dúvida fica.', c => { nom(c, -6); if (c.r.chance(0.4)) { cx(c, -1); return 'A Justiça anulou o vestibular inteiro um mês depois, com os aprovados já matriculados.'; } return 'A prova valeu. Em toda turma daquele ano, alguém era "o da prova vazada".'; })
    ] },
  { id: 'r_jubilamento', de: 'chefe', titulo: 'Doze anos de matrícula',
    texto: c => `${c.nome} está no curso há doze anos. Trabalha de dia, cuida da mãe, faz duas disciplinas por semestre. A regra manda desligar quem passa do prazo máximo.`,
    opcoes: [
      op('prazo', 'Dar mais dois anos, com um plano assinado', 'A regra permite exceção fundamentada.', c => { est(c, 5); alma(c, 4); if (c.r.chance(0.6)) return 'Formou-se em um ano e meio. Na colação, a mãe estava na primeira fila.'; return 'Os dois anos passaram. Faltaram três disciplinas.'; }),
      op('desligar', 'Cumprir a regra', 'A vaga custa dinheiro público.', c => { est(c, -4); alma(c, -4); nom(c, 1); return 'O desligamento saiu no boletim. A vaga foi para o edital de transferência.'; })
    ] },
  { id: 'r_terreno', de: 'reitor', titulo: 'A avenida',
    texto: () => 'A prefeitura quer uma faixa do campus para abrir uma avenida. Oferece em troca asfaltar tudo por dentro e uma linha de ônibus. A faixa passa por cima da reserva de mata que a biologia estuda há quarenta anos.',
    opcoes: [
      op('ceder', 'Ceder a faixa', 'A cidade agradece. A biologia, não.', c => { nom(c, 4); doc(c, -7); est(c, 3); return 'A avenida ficou pronta em dois anos, com o nome de um vereador. O ônibus passa de vinte em vinte minutos.'; }),
      op('outro', 'Oferecer outro traçado, por fora da mata', 'Mais longo e mais caro para a prefeitura.', c => { if (c.r.chance(0.5)) { doc(c, 6); nom(c, 3); return 'A prefeitura aceitou o desvio. A mata ficou inteira, e o ônibus veio do mesmo jeito.'; } nom(c, -4); doc(c, 3); return 'O prefeito desistiu da obra e foi ao rádio dizer que a universidade "é contra o progresso".'; })
    ] },
  { id: 'r_orcamento', de: 'pro_reitor', titulo: 'A divisão do orçamento',
    texto: () => 'A matriz que divide o orçamento entre as unidades é de vinte anos atrás. A medicina fica com um quarto de tudo. As licenciaturas, que têm o triplo de alunos, com um décimo.',
    opcoes: [
      op('refazer', 'Refazer a matriz por número de alunos', 'Justo. As unidades fortes vão para a guerra.', c => { est(c, 6); doc(c, -6); nom(c, 2); cabeca(c, 5); return 'A matriz nova passou por três votos. A medicina não mandou representante à sua mesa por um ano.'; }),
      op('gradual', 'Mudar aos poucos, cinco por cento ao ano', 'Ninguém perde de uma vez.', c => { doc(c, 2); est(c, 2); return 'Em dez anos, a conta fecha. Você não vai estar no cargo para ver.'; }),
      op('deixar', 'Deixar como está', 'Briga a menos.', c => { doc(c, 3); est(c, -5); return 'A matriz ficou. As licenciaturas fizeram a formatura no pátio: o auditório estava em reforma havia seis anos.'; })
    ] },
  { id: 'r_jornal', de: 'diretor', titulo: 'O jornal dos estudantes',
    texto: c => `O jornal do diretório publicou uma charge do governador de cueca. ${c.ano < 1985 && c.pais === 'BR' ? 'A censura recolheu a edição e quer os nomes da redação.' : 'O palácio ligou: quer uma retratação da universidade.'}`,
    opcoes: [
      op('defender', c => (c.ano < 1985 && c.pais === 'BR' ? 'Dizer que não sabe quem escreve o jornal' : 'Dizer que a universidade não edita o jornal dos alunos'), 'O jornal é deles.', c => { est(c, 9); nom(c, -3); alma(c, 3); return c.ano < 1985 && c.pais === 'BR' ? 'Você disse que o jornal aparecia pronto, de madrugada. O oficial não acreditou, e foi embora assim mesmo.' : 'O palácio não ligou de novo. A verba daquele convênio atrasou quatro meses.'; }),
      op('retratar', c => (c.ano < 1985 && c.pais === 'BR' ? 'Entregar os nomes' : 'Publicar uma nota lamentando a charge'), 'O palácio fica satisfeito.', c => { est(c, -12); nom(c, 3); alma(c, -6); return c.ano < 1985 && c.pais === 'BR' ? 'Quatro estudantes foram chamados a depor. Um deles não voltou às aulas.' : 'A nota saiu. A edição seguinte do jornal trouxe você de cueca.'; })
    ] },
  { id: 'r_festa', de: 'diretor', titulo: 'A festa no campus',
    texto: () => 'A festa dos estudantes no estacionamento juntou oito mil pessoas. Houve uma briga, um esfaqueado, e a vizinhança ficou sem dormir até as seis. A associação de moradores quer o fim das festas.',
    opcoes: [
      op('proibir', 'Proibir festa com público de fora', 'O campus fica quieto. Os estudantes, não.', c => { est(c, -10); nom(c, 3); return 'As festas foram para um galpão fora do campus, sem segurança nenhuma.'; }),
      op('regra', 'Fazer regra: limite de público, hora para acabar, segurança paga', 'Dá trabalho. Pode funcionar.', c => { est(c, 2); nom(c, 2); cabeca(c, 3); return 'A festa seguinte acabou à uma da manhã, com pulseira na entrada. A associação mandou um bilhete de agradecimento, e uma reclamação do lixo.'; })
    ] },
  { id: 'r_palestrante', de: 'diretor', titulo: 'O convidado',
    texto: c => `Um grupo de alunos convidou ${c.nome}, político conhecido por defender o que metade do campus abomina, para falar no auditório. A outra metade promete impedir a entrada.`,
    opcoes: [
      op('garantir', 'Garantir a palestra, com debate depois', 'Universidade é lugar de ouvir o que se detesta.', c => { est(c, -5); doc(c, 2); nom(c, 4); if (c.r.chance(0.3)) { nom(c, -6); return 'A palestra durou quatro minutos. O vídeo da confusão no auditório rodou o país.'; } return 'Ele falou quarenta minutos e ouviu uma hora e meia de perguntas. Saiu menor do que entrou.'; }),
      op('cancelar', 'Cancelar "por questão de segurança"', 'Ninguém se machuca. Ele ganha o discurso.', c => { est(c, 3); nom(c, -5); return 'Ele deu a palestra na calçada, em cima de um caixote, dizendo que foi censurado.'; })
    ] },
  { id: 'r_catedra', de: 'diretor', fim: 1968, titulo: 'A cátedra',
    texto: c => `O catedrático ${c.nome} manda na cadeira há trinta anos: escolhe os assistentes, veta teses, não aceita mulher no laboratório. Os assistentes pedem, em segredo, que a congregação faça alguma coisa.`,
    opcoes: [
      op('enfrentar', 'Levar o caso à congregação', 'Cátedra é vitalícia. Você, não.', c => { doc(c, -8); est(c, 6); nom(c, 3); alma(c, 4); return 'A congregação ouviu em silêncio e não votou nada. Uma assistente foi aceita no laboratório no ano seguinte, sem que ninguém dissesse por quê.'; }),
      op('esperar', 'Esperar a aposentadoria dele', 'Faltam seis anos.', c => { doc(c, 3); alma(c, -3); return 'Dois dos melhores assistentes foram embora para o exterior.'; })
    ] },
  { id: 'r_cientista', de: 'pro_reitor', titulo: 'O convite de fora',
    texto: c => `${c.nome}, que monta há quinze anos o melhor grupo de pesquisa da casa, recebeu convite de uma universidade estrangeira, com o triplo do salário e laboratório pronto. Pede uma contraproposta.`,
    opcoes: [
      op('segurar', 'Dar o que der: espaço, técnicos, verba de custeio', 'Os outros grupos vão perguntar por que ele.', c => { cx(c, -1); doc(c, -3); nom(c, 5); if (c.r.chance(0.6)) return 'Ficou. O grupo publicou, três anos depois, o trabalho mais citado da história da universidade.'; return 'Agradeceu o esforço e foi assim mesmo.'; }),
      op('deixar', 'Desejar boa sorte', 'Regra igual para todos.', c => { doc(c, 2); nom(c, -4); return 'Foi, e levou quatro doutorandos. O laboratório virou depósito.'; })
    ] },
  /* --- de quem dirige a unidade em diante --- */
  { id: 'r_greve', de: 'diretor', desde: 1980, titulo: 'A greve',
    texto: c => `Assembleia lotada: os docentes aprovaram greve por tempo indeterminado. O semestre está na metade. ${c.x.cargo === 'reitor' ? 'O governo pede que você corte o ponto.' : 'A reitoria pede a lista de quem parou.'}`,
    opcoes: [
      op('apoiar', 'Dizer em público que a pauta é justa', 'Os docentes lembram. O governo também.', c => { c.x.greve = c.ano; doc(c, 10); est(c, -3); cx(c, -1); seguir(c, 'r_greve_fim', 1); return 'Você leu a nota no carro de som. A greve durou 84 dias; o calendário foi para o espaço.'; }),
      op('neutro', 'Manter os serviços essenciais e não se meter', 'Nem herói, nem vilão.', c => { c.x.greve = c.ano; doc(c, -2); tec(c, -2); seguir(c, 'r_greve_fim', 1); return 'O restaurante e a biblioteca funcionaram. A greve seguiu sem você.'; }),
      op('ponto', 'Mandar a lista e cortar o ponto', 'A greve acaba mais cedo. A conta vem depois.', c => { c.x.greve = c.ano; doc(c, -14); tec(c, -6); nom(c, c.ano < 1989 ? 3 : -3); cx(c, 1); return 'O ponto foi cortado. A greve acabou em três semanas. Na eleição seguinte, o comando de greve tinha chapa.'; })
    ] },
  { id: 'r_greve_fim', de: 'diretor', peso: 0, titulo: 'O calendário depois da greve',
    texto: () => 'A greve acabou. Faltam sete semanas de aula e o ano civil tem cinco. Os estudantes querem férias; os professores, o conteúdo inteiro.',
    opcoes: [
      op('repor', 'Repor tudo, entrando em janeiro', 'Ninguém fica sem aula. Ninguém fica com férias.', c => { est(c, -6); doc(c, 2); nom(c, 3); return 'As aulas foram até 20 de janeiro. As formaturas atrasaram um mês.'; }),
      op('condensar', 'Condensar: sábados e trabalhos no lugar de aulas', 'Fecha em dezembro. O conteúdo encolhe.', c => { est(c, 5); doc(c, -3); return 'Fechou em dezembro. Dois professores registraram em ata que não deram o programa.'; })
    ] },
  { id: 'r_corte', de: 'diretor', titulo: 'O corte',
    texto: c => `O governo bloqueou ${c.r.int(18, 30)}% do orçamento de custeio. As contas de luz, limpeza e segurança vencem todo mês.`,
    opcoes: [
      op('terceirizados', 'Cortar contratos de limpeza e segurança', 'As demissões são de quem ganha menos.', c => { cx(c, 2); tec(c, -8); est(c, -4); alma(c, -4); return 'Cento e vinte terceirizados demitidos. Os banheiros passaram a ser limpos dia sim, dia não.'; }),
      op('bolsas', 'Segurar as bolsas e atrasar os fornecedores', 'Os alunos seguem. A conta de luz, não.', c => { est(c, 6); cx(c, -1.5); if (c.r.chance(0.3)) { nom(c, -5); return 'A companhia de energia cortou a luz de dois prédios numa terça-feira. Saiu no jornal nacional.'; } return 'Os fornecedores esperaram três meses. As bolsas saíram todo dia 5.'; }),
      op('publico', 'Abrir as contas e ir para a rua com a comunidade', 'Pressão política. Pode funcionar.', c => { doc(c, 5); est(c, 5); tec(c, 4); if (c.r.chance(0.45)) { cx(c, 2); nom(c, 5); return 'Vinte mil pessoas no ato. O governo liberou metade do que tinha bloqueado.'; } nom(c, -2); cx(c, -1); return 'O ato foi grande. O bloqueio ficou.'; })
    ] },
  { id: 'r_ocupacao', de: 'diretor', desde: 1960, titulo: 'O prédio ocupado',
    texto: c => `Duzentos estudantes ocuparam ${c.x.cargo === 'reitor' ? 'a reitoria' : 'o prédio da direção'}. Colchões no saguão, faixa na fachada. Querem ${c.x.obras.includes('moradia') ? 'o fim da taxa do restaurante' : 'moradia estudantil'}.`,
    opcoes: [
      op('negociar', 'Sentar no chão do saguão e negociar', 'Dias de conversa. Sem polícia.', c => { c.x.ocupada = c.ano; est(c, 9); doc(c, -2); cabeca(c, 6); cx(c, -1); return 'Nove dias. Saíram com um cronograma assinado e levaram os colchões. Você cumpriu metade no primeiro ano.'; }),
      op('reintegracao', 'Pedir a reintegração de posse', c => (c.ano >= 1988 || c.pais !== 'BR' ? 'A polícia entra com ordem do juiz.' : 'A polícia entra. Nestes anos, ela não precisa de convite.'), c => { c.x.ocupada = c.ano; est(c, -16); doc(c, -6); nom(c, c.ano < 1985 ? 2 : -6); alma(c, -5); return 'A tropa entrou às cinco da manhã. Doze detidos, um braço quebrado. O prédio estava limpo ao meio-dia.'; }),
      op('esperar', 'Trabalhar de outro prédio e esperar', 'Ocupação cansa. Às vezes.', c => { c.x.ocupada = c.ano; if (c.r.chance(0.5)) { est(c, -2); return 'Saíram na véspera das provas, sem acordo.'; } est(c, 3); nom(c, -4); cx(c, -0.5); return 'Ficaram 47 dias. Você despachou de uma sala emprestada na biblioteca.'; })
    ] },
  { id: 'r_fundacao', de: 'diretor', desde: 1995, br: true, titulo: 'A fundação de apoio',
    texto: c => `A auditoria achou notas estranhas na fundação de apoio: consultorias pagas a uma empresa do genro de ${c.nome}, diretor da fundação e seu aliado.`,
    opcoes: [
      op('afastar', 'Afastar o diretor e mandar tudo ao tribunal de contas', 'Um aliado a menos.', c => { doc(c, -4); nom(c, 6); alma(c, 4); return 'Ele saiu atirando. O tribunal mandou devolver o dinheiro. O seu nome ficou fora do acórdão.'; }),
      op('interno', 'Resolver dentro de casa: devolve o dinheiro e sai sem barulho', 'Ninguém fica sabendo.', c => { if (c.r.chance(0.4)) { nom(c, -10); doc(c, -4); return 'Ficaram sabendo. A manchete foi "reitoria abafou desvio".'; } doc(c, 3); alma(c, -4); return 'Ele devolveu e se aposentou. O relatório foi para a gaveta.'; })
    ] },
  { id: 'r_decreto', de: 'diretor', desde: 1969, fim: 1979, br: true, titulo: 'A lista do decreto',
    texto: c => `Um oficial entrega uma lista com onze nomes de estudantes e dois de professores, entre eles ${c.nome}. Pelo decreto, a universidade deve desligar todos. Ele espera a sua assinatura.`,
    opcoes: [
      op('assinar', 'Assinar', 'O cargo continua seu.', c => { est(c, -18); doc(c, -10); alma(c, -14); nom(c, 4); return 'Você assinou. Treze pessoas saíram da universidade naquela semana. Duas você nunca mais soube onde foram parar.'; }),
      op('adiar', 'Pedir prazo: "o conselho precisa se reunir"', 'Ganhar tempo é o que dá para fazer.', c => { alma(c, 3); if (c.r.chance(0.5)) { est(c, 6); doc(c, 5); return 'O prazo virou meses. Quando cobraram de novo, sete da lista já tinham se formado.'; } nom(c, -8); return 'Não aceitaram o prazo. A lista foi cumprida por cima de você, e o seu nome foi anotado.'; }),
      op('recusar', 'Recusar', 'Eles não costumam ouvir "não".', c => { est(c, 14); doc(c, 10); alma(c, 10); if (c.r.chance(0.6)) { perderCargo(c.v, c.x, 'Você foi destituído do cargo por ato do governo.'); return 'Você devolveu a lista sem assinar. Em duas semanas, saiu o ato da sua destituição.'; } return 'Você devolveu a lista sem assinar. Por alguma razão, ninguém voltou para buscar.'; })
    ] },
  { id: 'r_policia', de: 'diretor', titulo: 'A polícia no portão',
    texto: c => (c.ano >= 1988 || c.pais !== 'BR' ? 'A polícia quer entrar no campus atrás de um ponto de venda de drogas na moradia estudantil. O comandante pede autorização por telefone.' : 'Dois caminhões da polícia parados no portão. O comandante diz que tem ordem para entrar no diretório acadêmico.'),
    opcoes: [
      op('acompanhar', 'Autorizar, e ir junto', 'Você vê o que acontece.', c => { est(c, -6); nom(c, 2); cabeca(c, 5); return 'Você andou ao lado do comandante o tempo todo. Dois presos, nenhum ferido. Os estudantes te chamaram de porteiro da polícia por um semestre.'; }),
      op('negar', 'Negar a entrada', c => (c.ano >= 1988 || c.pais !== 'BR' ? 'A autonomia da universidade está na Constituição.' : 'Eles podem entrar do mesmo jeito.'), c => { est(c, 10); doc(c, 4); if (c.ano < 1985 && c.pais === 'BR' && c.r.chance(0.6)) { nom(c, -6); alma(c, 5); return 'Entraram do mesmo jeito. Você ficou no portão, de terno, vendo passarem.'; } nom(c, 3); return 'Eles não entraram. O problema da moradia continuou sendo seu.'; })
    ] },
  { id: 'r_doacao', de: 'diretor', titulo: 'A doação com nome',
    texto: c => `${c.nome}, ex-aluno que ficou rico, oferece pagar o prédio novo inteiro. Em troca, o prédio leva o nome do pai dele, um empresário com processos por trabalho escravo.`,
    opcoes: [
      op('aceitar', 'Aceitar', 'Um prédio é um prédio.', c => { cx(c, 3); est(c, -8); doc(c, -3); nom(c, -2); if (!c.x.obras.includes('doado')) c.x.obras.push('doado'); return 'O prédio subiu em dois anos. A placa com o nome foi pichada na primeira semana, e em todas as seguintes.'; }),
      op('outro_nome', 'Aceitar o dinheiro, mas não o nome', 'Ele pode desistir.', c => { if (c.r.chance(0.4)) { cx(c, 3); nom(c, 5); if (!c.x.obras.includes('doado')) c.x.obras.push('doado'); return 'Ele pensou um mês e aceitou: o prédio tem o nome da primeira professora negra da casa.'; } return 'Ele desistiu e doou para uma universidade particular.'; }),
      op('recusar', 'Recusar', 'A universidade não vende fachada.', c => { est(c, 5); doc(c, 2); return 'Você agradeceu e recusou. O terreno continua sendo estacionamento.'; })
    ] },
  { id: 'r_tecnicos', de: 'diretor', desde: 1975, titulo: 'A jornada dos técnicos',
    texto: () => 'Os técnicos querem a jornada de seis horas com revezamento, para a secretaria ficar aberta doze horas. O ministério diz que a regra é oito.',
    opcoes: [
      op('testar', 'Testar nos setores que atendem o público', 'Dentro da regra, por pouco.', c => { tec(c, 10); est(c, 4); return 'A secretaria passou a abrir das 8h às 20h. O aluno da noite conseguiu, pela primeira vez, pegar um histórico.'; }),
      op('negar', 'Manter as oito horas', 'Sem risco com o ministério.', c => { tec(c, -9); return 'Os técnicos fizeram dois dias de paralisação. A regra ficou.'; })
    ] },
  { id: 'r_cotas', de: 'diretor', desde: 2003, fim: 2016, br: true, titulo: 'As cotas',
    texto: c => (c.ano >= 2013 ? 'A lei manda reservar metade das vagas para a escola pública. Agora é montar a comissão que confere as autodeclarações, e já há a primeira denúncia de fraude.' : 'O conselho vai votar a reserva de vagas para a escola pública e para negros. A lei ainda não obriga. O auditório está dividido ao meio.'),
    opcoes: [
      op('defender', c => (c.ano >= 2013 ? 'Montar a comissão e apurar a fraude' : 'Defender e votar a favor'), 'A universidade muda de cara em dez anos.', c => { est(c, 8); doc(c, -3); nom(c, 5); alma(c, 5); return c.ano >= 2013 ? 'A comissão cancelou três matrículas e confirmou as outras. A calourada daquele ano tinha gente que nunca tinha entrado no campus.' : 'Passou por 31 a 27. Dez anos depois, a turma de medicina tinha a cara da cidade.'; }),
      op('adiar', c => (c.ano >= 2013 ? 'Cumprir o mínimo e não mexer em denúncia' : 'Propor "mais estudos" e adiar'), 'Menos briga agora.', c => { est(c, -8); doc(c, 2); return c.ano >= 2013 ? 'As denúncias se acumularam até o Ministério Público cobrar por escrito.' : 'A comissão de estudos durou quatro anos. A lei chegou antes do relatório.'; })
    ] },
  { id: 'r_expansao', de: 'pro_reitor', desde: 2007, fim: 2014, br: true, titulo: 'O programa de expansão',
    texto: () => 'O governo oferece dinheiro para dobrar as vagas e abrir cursos noturnos. Em troca, mais alunos por professor. Os docentes dizem que é fábrica de diploma.',
    opcoes: [
      op('aderir', 'Aderir', 'Prédios, concursos, e salas cheias.', c => { cx(c, 3); est(c, 6); doc(c, -8); nom(c, 4); return 'A universidade ganhou quatro prédios e quarenta cursos. Os professores passaram a dar aula para oitenta.'; }),
      op('negociar', 'Aderir só com os concursos garantidos por escrito', 'Demora. Pode sair melhor.', c => { if (c.r.chance(0.55)) { cx(c, 2); doc(c, 4); est(c, 4); return 'O ministério cedeu: as vagas de professor vieram antes dos alunos.'; } doc(c, 2); nom(c, -3); return 'O prazo fechou enquanto vocês discutiam. A universidade vizinha levou o dinheiro.'; })
    ] },
  { id: 'r_selecao', de: 'pro_reitor', desde: 2010, fim: 2015, br: true, titulo: 'O vestibular próprio',
    texto: () => 'O ministério quer que a universidade troque o vestibular próprio pela seleção nacional com a nota do exame do ensino médio. O vestibular rende uma boa taxa de inscrição.',
    opcoes: [
      op('aderir', 'Aderir à seleção nacional', 'Chega aluno do país inteiro. A taxa some.', c => { cx(c, -1); est(c, 5); nom(c, 4); return 'No primeiro ano, um terço dos calouros veio de outros estados. A moradia estudantil lotou.'; }),
      op('manter', 'Manter o vestibular próprio', 'A casa escolhe quem entra.', c => { cx(c, 1); doc(c, 3); nom(c, -2); return 'O vestibular ficou. Os cursinhos da cidade agradeceram.'; })
    ] },
  { id: 'r_hospital', de: 'reitor', desde: 2012, fim: 2020, br: true, titulo: 'O hospital universitário',
    texto: () => 'O hospital universitário deve seis meses a fornecedores. O governo oferece entregar a gestão a uma empresa pública: ela paga as dívidas e contrata por carteira. O sindicato chama de privatização.',
    opcoes: [
      op('assinar', 'Assinar o contrato', 'O hospital respira. O conselho pega fogo.', c => { cx(c, 3); tec(c, -10); doc(c, -3); nom(c, 3); return 'O conselho aprovou com a sessão interrompida duas vezes. Em um ano, o hospital reabriu 60 leitos.'; }),
      op('recusar', 'Recusar e manter a gestão própria', 'Autonomia custa caro.', c => { tec(c, 8); cx(c, -2); if (c.r.chance(0.4)) { nom(c, -6); return 'O hospital fechou a maternidade por falta de plantonista. A cidade cobrou de você.'; } return 'O hospital seguiu no limite, com gente da casa.'; })
    ] },
  { id: 'r_remoto', de: 'chefe', desde: 2020, fim: 2021, titulo: 'As aulas na tela',
    texto: () => 'Pandemia: o campus fechou. Um terço dos alunos não tem computador nem internet em casa. Os professores nunca deram uma aula a distância.',
    opcoes: [
      op('remoto', 'Aula remota já, com empréstimo de equipamento', 'O semestre anda. Nem todo mundo acompanha.', c => { est(c, 3); doc(c, -4); cx(c, -1); cabeca(c, 6); return 'Dois mil notebooks emprestados e chips de internet pelo correio. Mesmo assim, um em cada seis trancou o curso.'; }),
      op('suspender', 'Suspender o calendário até dar para voltar', 'Ninguém fica para trás. Todos atrasam.', c => { est(c, -5); doc(c, 4); nom(c, -3); return 'O calendário ficou suspenso sete meses. As formaturas atrasaram um ano.'; })
    ] },
  { id: 'r_ia', de: 'chefe', desde: 2023, titulo: 'O trabalho escrito pela máquina',
    texto: c => `${c.nome} entregou uma monografia impecável e não sabe explicar o segundo capítulo na banca. Não há regra na universidade sobre programa que escreve texto.`,
    opcoes: [
      op('regra', 'Levar ao colegiado e escrever a regra', 'Demora. Vale para todos.', c => { doc(c, 5); nom(c, 4); est(c, -2); return 'A regra saiu em três meses: pode usar, tem que declarar, e toda banca passa a ter arguição oral.'; }),
      op('reprovar', 'Reprovar e encerrar o assunto', 'Sem regra, vira a sua palavra contra a dele.', c => { est(c, -5); if (c.r.chance(0.4)) { nom(c, -4); return 'Ele recorreu e ganhou: não havia regra proibindo.'; } return 'Ele refez a monografia em seis meses, à mão, por via das dúvidas.'; })
    ] },
  { id: 'r_ranking', de: 'pro_reitor', desde: 2004, titulo: 'O ranking',
    texto: () => 'A universidade caiu quarenta posições no ranking internacional. A assessoria sugere contratar pesquisadores famosos de fora, em tempo parcial, só para somar as citações deles.',
    opcoes: [
      op('contratar', 'Contratar os nomes', 'Sobe no ranking. Ninguém os verá no campus.', c => { nom(c, 6); doc(c, -6); cx(c, -1); alma(c, -3); return 'A universidade subiu sessenta posições. Os docentes da casa fizeram as contas do que cada "visitante" custou.'; }),
      op('ignorar', 'Dizer que ranking não mede o que importa', 'Verdade. O governador lê ranking.', c => { doc(c, 5); nom(c, -3); return 'Você escreveu um artigo sobre o que os rankings não medem. Foi bastante citado.'; })
    ] },
  { id: 'r_nome_predio', de: 'reitor', desde: 1986, titulo: 'O nome no prédio',
    texto: c => (c.pais === 'BR' ? 'O auditório central tem o nome de um general-presidente. Um abaixo-assinado com seis mil nomes pede a troca. A família dele mandou uma carta ao conselho.' : 'O prédio mais antigo homenageia um benfeitor que enriqueceu com o tráfico de gente. Um abaixo-assinado pede a troca do nome.'),
    opcoes: [
      op('trocar', 'Levar a troca ao conselho e votar a favor', 'A placa muda. A história, não: fica num painel ao lado.', c => { est(c, 8); doc(c, 3); nom(c, 2); return 'O auditório passou a ter o nome de um estudante desaparecido. Um painel na entrada conta as duas histórias.'; }),
      op('manter', 'Manter: "nome de prédio não se julga a cada geração"', 'Menos uma briga com gente poderosa.', c => { est(c, -8); nom(c, 2); return 'O nome ficou. A placa amanhece coberta por um lençol toda segunda-feira.'; })
    ] },
  { id: 'r_lista', de: 'reitor', br: true, desde: 1996, quando: c => c.x.cargo === 'reitor' && c.x.mandatos >= 1, titulo: 'O telefonema de Brasília',
    texto: () => 'Um assessor do ministério liga: a recondução sai "com tranquilidade" se a universidade desistir da nota contra o corte de verbas que o conselho aprovou ontem.',
    opcoes: [
      op('publicar', 'Publicar a nota', 'O conselho votou. A recondução fica em risco.', c => { doc(c, 8); est(c, 6); tec(c, 4); nom(c, -5); alma(c, 5); return 'A nota saiu no site às 9h. O assessor nunca mais ligou.'; }),
      op('segurar', 'Segurar a nota "para ajustes de redação"', 'O conselho não vai gostar de saber por quê.', c => { nom(c, 6); doc(c, -8); alma(c, -6); return 'A nota nunca saiu. Dois conselheiros perguntaram por ela em todas as sessões até o fim do ano.'; })
    ] },
  { id: 'r_convite_politico', de: 'reitor', quando: c => c.x.nome >= 65, titulo: 'O convite do partido',
    texto: () => 'Um partido quer o seu nome para a prefeitura: "o reitor que a cidade respeita". A lei pede que você deixe o cargo meses antes da eleição.',
    opcoes: [
      op('recusar', 'Recusar', 'A universidade não é trampolim.', c => { doc(c, 5); est(c, 3); return 'Você agradeceu e disse não. A notícia do convite saiu assim mesmo, e não fez mal.'; }),
      op('pensar', 'Dizer que vai pensar', 'A porta da política fica aberta: o seu nome ganha a cidade.', c => { doc(c, -4); nom(c, 4); c.v.fatos.reitor_cotado56 = c.v.t; return 'Você não disse sim. Os jornais passaram o ano te chamando de "possível candidato", e a cidade aprendeu o seu nome.'; })
    ] },
  { id: 'r_museu', de: 'reitor', titulo: 'O laudo dos bombeiros',
    texto: () => 'O laudo dos bombeiros sobre o museu da universidade, com acervo de duzentos anos, tem 14 páginas de problemas: fiação velha, sem sprinkler. Consertar custa meio ano de custeio.',
    opcoes: [
      op('consertar', 'Fechar o museu e consertar agora', 'Outras coisas vão esperar.', c => { cx(c, -3); nom(c, 4); est(c, -2); return 'O museu ficou fechado um ano e meio e reabriu com a fiação nova. Ninguém nunca vai saber o que não aconteceu.'; }),
      op('adiar', 'Pedir a verba ao ministério e esperar', 'O pedido leva anos.', c => { if (c.r.chance(0.2)) { nom(c, -14); alma(c, -12); abalar(c.v, 'o incêndio no museu', -10, 12); return 'O fogo começou num domingo à noite, no ar-condicionado. Noventa por cento do acervo virou cinza. O laudo estava na sua gaveta.'; } return 'O pedido está no ministério. O museu segue aberto, com dois extintores novos.'; })
    ] },
  { id: 'r_promessas', de: 'chefe', peso: 0, titulo: 'As promessas da campanha',
    texto: c => `Na campanha, você prometeu cargos a mais gente do que há cargos. ${c.nome} e ${c.nome2} vieram cobrar no mesmo dia.`,
    opcoes: [
      op('cumprir', 'Criar duas assessorias para acomodar', 'Promessa cumprida, com o dinheiro da casa.', c => { cx(c, -1); doc(c, 3); nom(c, -3); return 'Os dois ganharam sala e cartão de visita. O jornal dos estudantes fez a conta das assessorias novas.'; }),
      op('dizer_nao', 'Dizer que a campanha acabou', 'Dois inimigos de uma vez.', c => { doc(c, -7); alma(c, 2); return 'Os dois saíram da sala juntos. Na eleição seguinte, estavam na outra chapa.'; })
    ] },
  { id: 'r_patente', de: 'diretor', desde: 1997, titulo: 'A patente',
    texto: c => `O laboratório de ${c.nome} criou um teste rápido que uma multinacional quer comprar. Vender a patente rende muito agora. Licenciar rende pouco por muito tempo e mantém o preço baixo para a rede pública.`,
    opcoes: [
      op('vender', 'Vender', 'O caixa respira este ano.', c => { cx(c, 3); doc(c, -3); nom(c, 2); return 'O dinheiro pagou dois anos de manutenção. O teste chegou ao mercado custando oito vezes mais.'; }),
      op('licenciar', 'Licenciar com cláusula de preço para a rede pública', 'Menos dinheiro. Mais gente testada.', c => { cx(c, 1); doc(c, 5); nom(c, 6); alma(c, 4); return 'A multinacional torceu o nariz e assinou. O teste está nos postos de saúde.'; })
    ] },
  { id: 'r_bandejao', de: 'pro_reitor', titulo: 'O preço do bandejão',
    texto: () => 'O almoço do restaurante universitário custa o mesmo há oito anos e o subsídio já come um décimo do custeio. A proposta na mesa: triplicar o preço, com gratuidade para quem prova que precisa.',
    opcoes: [
      op('subir', 'Subir o preço, com a gratuidade', 'A conta fecha. A fila do cadastro vira humilhação.', c => { cx(c, 1.5); est(c, -10); return 'O preço subiu. A fila para provar que se é pobre deu três voltas no prédio, e virou foto de jornal.'; }),
      op('manter', 'Manter o preço', 'Falta em outro lugar.', c => { est(c, 7); cx(c, -1); return 'O preço ficou. A reforma do telhado do ginásio, não.'; })
    ] },
  { id: 'r_descanso', de: 'diretor', quando: c => c.v.mente.estresse >= 60, titulo: 'O corpo cobra',
    texto: c => `Faz dois anos que você não entra num laboratório nem lê um artigo inteiro. ${chefia(c).replace(/^a /, 'A ')} engoliu tudo. O médico falou em pressão alta.`,
    opcoes: [
      op('delegar', 'Delegar de verdade e tirar as férias', 'Alguma coisa vai sair errada sem você.', c => { abalar(c.v, 'as férias', 10, -16); doc(c, -2); return 'Você passou vinte dias sem abrir o e-mail. Voltou, e a universidade estava no mesmo lugar.'; }),
      op('seguir', 'Seguir', 'Só mais este ano.', c => { cabeca(c, 10); return 'Você seguiu. A pressão também.'; })
    ] }
];
const caso56 = (id: string) => CASOS56.find(c => c.id === id);
const textoDe = (s: Dito56, c: Ctx56) => (typeof s === 'function' ? s(c) : s);

const ctxDe = (v: Vida, x: Reit56, id: string): Ctx56 => {
  const ano = anoDe(v.t);
  const ela = caso56(id)?.ela;
  return { v, x, ano, pais: paisDaVida(v), nome: nome42(v, `reit56_${id}_${ano}`, 45, ela ? 'feminino' : 'masculino'), nome2: nome42(v, `reit56_${id}_${ano}_b`, 45, ela ? 'masculino' : 'feminino'), r: rngDe(v.id, 'reit56', id, ano) };
};
const cabe = (c: Caso56, x: Reit56, ano: number, pais: string) => {
  const i = ORDEM_CARGO56.indexOf(x.cargo);
  return i >= ORDEM_CARGO56.indexOf(c.de) && (!c.ate || i <= ORDEM_CARGO56.indexOf(c.ate)) && (c.desde === undefined || ano >= c.desde) && (c.fim === undefined || ano <= c.fim) && (!c.br || pais === 'BR');
};
export interface CasoVisivel56 { caso: Caso56; titulo: string; texto: string; opcoes: { id: string; nome: string; sobre: string }[] }
export function casoVisivel56(v: Vida, id: string): CasoVisivel56 | undefined {
  const x = v.reit56; const c = caso56(id);
  if (!x || !c) return undefined;
  const ctx = ctxDe(v, x, id);
  return { caso: c, titulo: c.titulo, texto: c.texto(ctx), opcoes: c.opcoes.map(o => ({ id: o.id, nome: textoDe(o.nome, ctx), sobre: textoDe(o.sobre, ctx) })) };
}

/** Sorteia os casos do ano (os que voltam primeiro; nada antes de oito anos). Quem não tem cargo não tem mesa. */
export function montarAnoReit56(v: Vida, x: Reit56): void {
  const ano = anoDe(v.t);
  if (x.ano === ano) return;
  if (x.casos.length) { x.nome = clamp(x.nome - 2 * x.casos.length); x.doc = clamp(x.doc - x.casos.length); }
  x.ano = ano;
  x.casos = [];
  if (x.cargo === 'docente') return;
  const pais = paisDaVida(v);
  const r = rngDe(v.id, 'reit56_ano', ano);
  const voltam = (x.seguir ?? []).filter(s => s.ano <= ano).map(s => s.id);
  x.seguir = (x.seguir ?? []).filter(s => s.ano > ano);
  for (const id of voltam) if (x.casos.length < 2 && caso56(id)) x.casos.push(id);
  const elegiveis = CASOS56.filter(c => (c.peso ?? 1) > 0 && cabe(c, x, ano, pais) && (x.vistos[c.id] === undefined || ano - x.vistos[c.id] >= 8) && !x.casos.includes(c.id) && (!c.quando || c.quando(ctxDe(v, x, c.id))));
  // Com a mesa curta (uma época com poucos casos), dois por ano; com folga, às vezes três.
  const n = 2 + (elegiveis.length >= 9 && r.chance(x.cargo === 'reitor' ? 0.6 : 0.3) ? 1 : 0);
  while (x.casos.length < n && elegiveis.length) {
    const c = r.weighted(elegiveis, y => (y.peso ?? 1) * (y.fim !== undefined ? 1.8 : 1));
    if (!c) break;
    elegiveis.splice(elegiveis.indexOf(c), 1);
    x.casos.push(c.id);
  }
}

/* ------------------------------------------------------------------ o cargo */

function assumir(v: Vida, x: Reit56, cargo: Cargo56, ate: number): void {
  const e = v.trabalho.atual!;
  if (x.grat) e.salario -= x.grat;
  x.grat = Math.round(e.salario * GRAT[cargo] / 10) * 10;
  e.salario += x.grat;
  x.cargo = cargo;
  x.ate = ate;
  if (!x.foi.includes(cargo)) x.foi.push(cargo);
  if (cargo === 'reitor') x.mandatos += 1;
}
function perderCargo(v: Vida, x: Reit56, texto: string): void {
  const e = v.trabalho.atual;
  if (e && x.grat) e.salario -= x.grat;
  const era = x.cargo;
  x.grat = undefined; x.cargo = 'docente'; x.ate = undefined; x.cand = undefined; x.casos = [];
  if (era === 'reitor') { x.mandatos = 0; x.reitor = novoReitor(v, anoDe(v.t), `apos_${anoDe(v.t)}`); x.reitor.relacao = 40; }
  x.livro.unshift({ ano: anoDe(v.t), texto });
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho' });
}

/** O que falta para se candidatar ao cargo (vazio: pode). */
export function faltaPara56(v: Vida, x: Reit56, a: Cargo56): string[] {
  const falta: string[] = [];
  const ano = anoDe(v.t);
  const pais = paisDaVida(v);
  if (a === 'chefe') { if (anosDeCasa(v) < 3) falta.push(`mais ${3 - anosDeCasa(v)} ${3 - anosDeCasa(v) === 1 ? 'ano' : 'anos'} de casa`); }
  if (a === 'diretor' && !x.foi.includes('chefe')) falta.push('ter chefiado o departamento');
  if (a === 'pro_reitor') {
    if (!x.foi.includes('chefe') && !x.foi.includes('diretor')) falta.push('ter chefiado o departamento ou dirigido a unidade');
    if (x.nome < 55) falta.push('um nome mais conhecido no conselho');
    if (x.reitor.relacao < 50) falta.push(`uma relação melhor com ${x.reitor.nome}, que está na reitoria`);
  }
  if (a === 'reitor') {
    if (!x.foi.includes('diretor') && !x.foi.includes('pro_reitor')) falta.push('ter dirigido a unidade ou sido da pró-reitoria');
    const regra = regraDoReitor56(pais, ano);
    if (x.cargo === 'reitor' && x.mandatos >= regra.mandatos) falta.push(regra.mandatos === 1 ? 'a regra de agora não permite recondução' : 'você já teve os dois mandatos seguidos que a regra permite');
    const abre = x.cargo === 'reitor' ? (x.ate ?? ano) : x.reitor.ate;
    if (ano < abre) falta.push(`a sucessão abrir, em ${abre}`);
  }
  return falta;
}

export const CAMPANHA56: { id: string; nome: string; sobre: string; fazer: (v: Vida, x: Reit56, r: Rng) => string }[] = [
  { id: 'docentes', nome: 'Visitar os departamentos, um por um', sobre: 'Os docentes gostam de ser ouvidos na própria sala.', fazer: (v, x) => { mexe(x, 'doc', 9); abalar(v, 'a campanha', 0, 4); return 'Quarenta cafés em quarenta departamentos. Você sabe o nome de cada chefe e a queixa de cada um.'; } },
  { id: 'tecnicos', nome: 'Reunir os técnicos no auditório', sobre: 'Pouco candidato lembra deles.', fazer: (v, x) => { mexe(x, 'tec', 11); abalar(v, 'a campanha', 0, 3); return 'O auditório lotou. Você ouviu duas horas sobre plano de carreira e ar-condicionado quebrado.'; } },
  { id: 'estudantes', nome: 'Ir ao debate do diretório dos estudantes', sobre: 'Eles perguntam o que os outros não perguntam.', fazer: (_v, x, r) => { if (r.chance(0.7)) { mexe(x, 'est', 11); return 'Três horas de perguntas duras. Você respondeu todas, e foi aplaudido por metade da sala.'; } mexe(x, 'est', -4); return 'Uma resposta sua sobre moradia virou vídeo, cortada no pior ponto.'; } },
  { id: 'programa', nome: 'Escrever e publicar o programa', sobre: 'Trabalho de fim de semana. Dá nome.', fazer: (v, x) => { mexe(x, 'nome', 7); mexe(x, 'doc', 3); abalar(v, 'a campanha', 0, 5); return 'Trinta páginas, com números. Até a outra chapa citou.'; } },
  { id: 'promessas', nome: 'Prometer cargos a quem trouxer votos', sobre: 'Funciona. A cobrança vem depois da posse.', fazer: (v, x) => { mexe(x, 'doc', 8); mexe(x, 'tec', 5); abalar(v, 'a consciência', -3, 2); (x.seguir ??= []).push({ id: 'r_promessas', ano: anoDe(v.t) + 2 }); return 'Você distribuiu mais cadeiras do que a reitoria tem.'; } }
];

/** A nota de quem disputa (0–100): o apoio dos segmentos, com o peso da regra, e o nome. */
export function forcaNaDisputa56(v: Vida, x: Reit56, a: Cargo56): number {
  if (a === 'chefe') return x.doc * 0.8 + x.nome * 0.2;
  if (a === 'diretor') return x.doc * 0.55 + x.tec * 0.15 + x.est * 0.2 + x.nome * 0.1;
  const regra = regraDoReitor56(paisDaVida(v), anoDe(v.t));
  const consulta = x.doc * regra.peso.doc + x.tec * regra.peso.tec + x.est * regra.peso.est;
  return regra.consulta ? consulta * 0.85 + x.nome * 0.15 : x.doc * 0.45 + x.nome * 0.55;
}

function apurar(v: Vida, x: Reit56): void {
  const c = x.cand!;
  const ano = anoDe(v.t);
  const pais = paisDaVida(v);
  const r = rngDe(v.id, 'reit56_urna', c.a, ano);
  const voto = Math.round(clamp(50 + (forcaNaDisputa56(v, x, c.a) - 55) * 0.9 + (r.next() - 0.5) * 16, 5, 95));
  const titulo = nomeCargo56(v, c.a);
  x.cand = undefined;
  if (c.a !== 'reitor') {
    const venceu = voto >= 50;
    x.eleicao = { ano, cargo: c.a, voto, lugar: venceu ? 1 : 2, lista: 0, nomeado: venceu, rival: x.rival.nome, texto: '' };
    if (venceu) {
      assumir(v, x, c.a, ano + MANDATO[c.a]);
      x.eleicao.texto = `${voto}% dos votos: você é ${titulo} até ${x.ate}.`;
      escrever(v, { texto: `${flex(ge(v), 'Eleito', 'Eleita')} ${titulo}, com ${voto}% dos votos.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
      marcar(v, 'lideranca', `${flex(ge(v), 'Eleito', 'Eleita')} ${titulo} na universidade.`, 2, { trilha: 'academia' });
    } else {
      x.eleicao.texto = `${voto}% dos votos: ${x.rival.nome} ficou com o cargo de ${titulo}.`;
      escrever(v, { texto: `Perdeu a eleição para ${titulo}: ${voto}% dos votos.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
      abalar(v, 'a eleição perdida', -5, 4);
    }
    x.livro.unshift({ ano, texto: x.eleicao.texto });
    return;
  }
  // O reitor: a consulta (ou o colégio), a lista e a nomeação.
  const regra = regraDoReitor56(pais, ano);
  const lugar = voto >= 50 ? 1 : voto >= 36 ? 2 : voto >= 24 ? 3 : 4 + (voto < 15 ? 3 : 0);
  const naLista = regra.lista === 0 ? lugar === 1 : lugar <= regra.lista;
  let nomeado = false;
  let texto: string;
  if (!naLista) texto = regra.lista ? `${voto}% dos votos: o seu nome ficou fora da lista ${regra.lista === 6 ? 'sêxtupla' : 'tríplice'}.` : `${voto}% dos votos: ${x.rival.nome} venceu.`;
  else if (regra.lista === 0) { nomeado = true; texto = `${voto}% dos votos: você venceu e assume.`; }
  else {
    const desviou = r.chance(regra.desvio);
    nomeado = lugar === 1 ? !desviou : desviou && r.chance(lugar === 2 ? 0.7 : 0.3);
    texto = lugar === 1
      ? nomeado ? `${voto}% dos votos, primeiro lugar da lista ${regra.lista === 6 ? 'sêxtupla' : 'tríplice'}, e o governo nomeou você.` : `${voto}% dos votos e o primeiro lugar da lista. O governo nomeou ${x.rival.nome}, que vinha depois de você.`
      : nomeado ? `${voto}% dos votos e o ${lugar}º lugar da lista. O governo passou por cima do mais votado e nomeou você.` : `${voto}% dos votos e o ${lugar}º lugar da lista. O governo nomeou o mais votado.`;
  }
  x.eleicao = { ano, cargo: 'reitor', voto, lugar, lista: regra.lista, nomeado, rival: x.rival.nome, texto };
  x.livro.unshift({ ano, texto });
  if (nomeado) {
    assumir(v, x, 'reitor', ano + 4);
    if (lugar > 1) { x.doc = clamp(x.doc - 15); x.est = clamp(x.est - 15); x.tec = clamp(x.tec - 10); }
    const t = lugar > 1 ? `${flex(ge(v), 'Nomeado', 'Nomeada')} ${titulo} sem ter vencido a consulta: a posse foi com protesto na porta.` : `${flex(ge(v), 'Nomeado', 'Nomeada')} ${titulo}, com ${voto}% dos votos da comunidade.`;
    escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: lugar > 1 ? undefined : 'bom' });
    marcar(v, 'lideranca', `Chegou a ${titulo}.`, 3, { trilha: 'academia' });
  } else {
    if (x.cargo === 'reitor') perderCargo(v, x, 'O mandato acabou e a recondução não veio: de volta à sala de aula.');
    else { x.reitor = { nome: x.rival.nome, genero: x.rival.genero, relacao: 30, ate: ano + 4 }; x.rival = { nome: nome42(v, `reit56_rival_${ano}`, 50), genero: 'masculino' }; }
    escrever(v, { texto: `Disputou a reitoria: ${texto}`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
    abalar(v, 'a reitoria que não veio', -8, 6);
  }
}

/* ------------------------------------------------------------------ as ações */

export function dispReitoria56(v: Vida, o: OpReitoria56): Veredito {
  const x = reit56De(v);
  if (!x) return bloqueio('incompativel', 'Os cargos de direção são de quem é professor concursado da universidade.');
  const ano = anoDe(v.t);
  if (o.acao === 'caso') {
    if (!o.id || !x.casos.includes(o.id)) return bloqueio('incompativel', 'Este caso não está na sua mesa.');
    return caso56(o.id)?.opcoes.some(y => y.id === o.escolha) ? PERMITIDO : bloqueio('impossivel', 'Essa saída não existe.');
  }
  if (o.acao === 'candidatar') {
    const a = o.id as Cargo56;
    if (!ORDEM_CARGO56.includes(a) || a === 'docente') return bloqueio('impossivel', 'Esse cargo não existe.');
    if (x.cand) return bloqueio('incompativel', `Você já é ${flex(ge(v), 'candidato', 'candidata')} a ${nomeCargo56(v, x.cand.a)} este ano.`);
    if (a !== 'reitor' && ORDEM_CARGO56.indexOf(a) <= ORDEM_CARGO56.indexOf(x.cargo)) return bloqueio('incompativel', 'Você já passou desse degrau.');
    const falta = faltaPara56(v, x, a);
    return falta.length ? bloqueio('requisito', `Falta: ${falta.join('; ')}.`) : PERMITIDO;
  }
  if (o.acao === 'campanha') {
    if (!x.cand) return bloqueio('incompativel', 'Não há campanha: você não se candidatou a nada.');
    if (!CAMPANHA56.some(c => c.id === o.id)) return bloqueio('impossivel', 'Isso não existe.');
    if (x.cand.campanha.includes(o.id!)) return bloqueio('incompativel', 'Isso já foi feito nesta campanha.');
    return x.cand.campanha.length >= 3 ? bloqueio('incompativel', 'A campanha não tem mais dias livres: foram três frentes.') : PERMITIDO;
  }
  if (o.acao === 'obra') {
    const ob = OBRAS56.find(y => y.id === o.id);
    if (!ob) return bloqueio('impossivel', 'Essa obra não existe.');
    if (ORDEM_CARGO56.indexOf(x.cargo) < ORDEM_CARGO56.indexOf(ob.minimo)) return bloqueio('requisito', `Essa obra é decisão de ${nomeCargo56(v, ob.minimo)} para cima.`);
    if (x.obras.includes(ob.id)) return bloqueio('incompativel', 'Essa obra já foi entregue.');
    if (x.obraEm !== undefined && ano - x.obraEm < 2) return bloqueio('incompativel', `A última obra é de ${x.obraEm}: a universidade aguenta uma a cada dois anos.`);
    return x.caixa < ob.custo + 1 ? bloqueio('requisito', `O caixa não cobre: a obra pede ${ob.custo} meses de custeio e ainda é preciso sobrar um.`) : PERMITIDO;
  }
  if (o.acao === 'verba') {
    if (ORDEM_CARGO56.indexOf(x.cargo) < 2) return bloqueio('requisito', 'Buscar verba fora é coisa de diretor para cima.');
    return x.verbaEm === ano ? bloqueio('incompativel', 'Você já bateu nessa porta este ano.') : PERMITIDO;
  }
  if (o.acao === 'renunciar') return x.cargo === 'docente' ? bloqueio('incompativel', 'Você não tem cargo para deixar.') : PERMITIDO;
  return bloqueio('impossivel', 'Isso não existe.');
}

export function fazerReitoria56(v: Vida, o: OpReitoria56): string {
  const x = reit56De(v)!;
  const ano = anoDe(v.t);
  const nota = (t: string) => { x.livro.unshift({ ano, texto: t }); if (x.livro.length > 30) x.livro.length = 30; return t; };
  if (o.acao === 'caso') {
    const c = caso56(o.id!)!;
    const ctx = ctxDe(v, x, c.id);
    const texto = c.opcoes.find(y => y.id === o.escolha)!.fazer(ctx);
    x.casos = x.casos.filter(id => id !== c.id);
    x.vistos[c.id] = ano;
    nota(`${c.titulo}: ${texto}`);
    escrever(v, { texto: `${c.titulo}. ${texto}`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
    return texto;
  }
  if (o.acao === 'candidatar') {
    const a = o.id as Cargo56;
    if (a === 'pro_reitor') {
      assumir(v, x, 'pro_reitor', Math.max(ano + 1, x.reitor.ate));
      const t = `${x.reitor.nome} chamou você para a pró-reitoria, até o fim do mandato, em ${x.ate}.`;
      escrever(v, { texto: `${flex(ge(v), 'Nomeado', 'Nomeada')} ${nomeCargo56(v, 'pro_reitor')} da universidade.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
      return nota(t);
    }
    x.cand = { a, ano, campanha: [] };
    return nota(a === 'reitor' ? `Você lançou o seu nome para a reitoria. ${regraDoReitor56(paisDaVida(v), ano).texto}` : `Você lançou o seu nome para ${nomeCargo56(v, a)}. A votação é no fim do ano; ${x.rival.nome} também quer o cargo.`);
  }
  if (o.acao === 'campanha') {
    const c = CAMPANHA56.find(y => y.id === o.id)!;
    x.cand!.campanha.push(c.id);
    return nota(c.fazer(v, x, rngDe(v.id, 'reit56_camp', c.id, ano)));
  }
  if (o.acao === 'obra') {
    const ob = OBRAS56.find(y => y.id === o.id)!;
    x.caixa = Math.round((x.caixa - ob.custo) * 10) / 10;
    x.obras.push(ob.id);
    x.obraEm = ano;
    ob.fazer(x);
    const t = `Obra entregue: ${ob.nome.charAt(0).toLowerCase()}${ob.nome.slice(1)}. ${ob.sobre}`;
    escrever(v, { texto: `Como ${nomeCargo56(v, x.cargo)}, entregou uma obra à universidade: ${ob.nome.charAt(0).toLowerCase()}${ob.nome.slice(1)}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    return nota(t);
  }
  if (o.acao === 'verba') {
    x.verbaEm = ano;
    const r = rngDe(v.id, 'reit56_verba', ano);
    abalar(v, 'os corredores do ministério', -2, 5);
    if (r.chance(0.35 + x.nome / 250)) { x.caixa = Math.round((x.caixa + 2) * 10) / 10; return nota('Três dias de antessala e uma emenda no orçamento: dois meses de custeio a mais no caixa.'); }
    return nota('Três dias de antessala, muito café, e a promessa de "ver com carinho no ano que vem".');
  }
  const era = nomeCargo56(v, x.cargo);
  perderCargo(v, x, `Você deixou o cargo de ${era} e voltou à sala de aula.`);
  return x.livro[0].texto;
}

/* ------------------------------------------------------------------ o ano */

function anoDaReitoria56(v: Vida): void {
  const x = reit56De(v);
  if (!x) return;
  const ano = anoDe(v.t);
  const r = rngDe(v.id, 'reit56_fecho', ano);
  // A eleição do ano que fechou.
  if (x.cand) apurar(v, x);
  // O fim do mandato (quem não se reelegeu volta à sala de aula).
  if (x.cargo !== 'docente' && x.ate !== undefined && ano >= x.ate && !x.cand) {
    const era = x.cargo;
    perderCargo(v, x, `O mandato de ${nomeCargo56(v, era)} terminou: de volta à sala de aula, com o nome que o cargo deixou.`);
  }
  // A reitoria dos outros troca de mãos.
  if (x.cargo !== 'reitor' && ano >= x.reitor.ate) {
    const antigo = x.reitor.nome;
    x.reitor = novoReitor(v, ano, `suc_${ano}`);
    x.reitor.ate = ano + 4;
    if (x.cargo === 'pro_reitor') perderCargo(v, x, `O mandato de ${antigo} acabou e a pró-reitoria foi junto: ${x.reitor.nome} trouxe a própria equipe.`);
  }
  // O apoio volta devagar para o meio; o caixa oscila com o orçamento.
  for (const s of ['doc', 'tec', 'est'] as Segmento56[]) x[s] = Math.round(clamp(x[s] + (50 - x[s]) * 0.08));
  x.caixa = Math.max(0, Math.round((x.caixa + (r.next() - 0.55) * 1.6) * 10) / 10);
  if (x.cargo !== 'docente' && x.caixa < 1) { x.nome = clamp(x.nome - 3); abalar(v, 'a universidade sem caixa', -3, 5); }
  // O nome de quem só dá aula cresce com o trabalho.
  if (x.cargo === 'docente') x.nome = Math.round(clamp(x.nome + (v.trabalho.atual!.desempenho - 50) / 25));
}

/** "Reitora da universidade federal", "Chefe de departamento na universidade". */
export function onde56(v: Vida, x: Reit56): string {
  const n = nomeCargo56(v, x.cargo);
  const emp = v.trabalho.atual?.empregador ?? 'a universidade';
  return x.cargo === 'docente' ? `${n.charAt(0).toUpperCase()}${n.slice(1)} d${emp}` : `${n.charAt(0).toUpperCase()}${n.slice(1)}, n${emp}, até ${x.ate}`;
}

registrarExtra38(['reitoria56'], dispReitoria56 as never, fazerReitoria56 as never);
registrarGanchoDoAno39(v => { anoDaReitoria56(v); const x = reit56De(v); if (x) montarAnoReit56(v, x); });
