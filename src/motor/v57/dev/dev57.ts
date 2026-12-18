/**
 * VIDA 57 · fase 4: o modo dev (a vida que já começa adiantada, para gravar sem repetir vinte anos de jogo).
 *
 * A regra: pular o caminho, não inventar o resultado. A vida nasce como qualquer outra (`criarVida`), é vivida ano a
 * ano pelo próprio jogo até a idade da largada (toda decisão respondida pela primeira opção livre) e, na largada, entra
 * na carreira pelas funções que o jogo usa (a base e o contrato, a porta do crime, a posse, o emprego, a agência). O
 * que não tem função, porque no jogo se ganha com anos (a técnica, o degrau do crime, o diploma, o dinheiro), é posto
 * à mão, e cada coisa posta fica escrita em `dev57.postos`: a tela final e o cartão dizem que a vida foi montada.
 *
 * Só funções declaradas (nada roda ao carregar o arquivo).
 */
import type { Classe, Genero, Vida } from '../../tipos';
import { criarVida, type OpcoesCriacao } from '../../criacao';
import { avancarAno } from '../../ano';
import { executar, type Acao } from '../../acoes';
import { idade } from '../../nucleo';
import { rngDe } from '../../rng';
import { anoDe } from '../../tempo';
import { ocupacao } from '../../dados/ocupacoes';
import { municipio, paisDaCidade } from '../../dados/lugares';
import { contratar } from '../../sistemas/trabalho';
import { garantirFrente } from '../../sistemas/frentes';
import { conviteDaBase, entrarNaBase, profissionalizar } from '../../sistemas/esporte';
import { clubesNaDivisao } from '../../sistemas/ligas';
import { entrarNaPolitica, partidosDoPais, processarPolitica, tDaPosseDe, tiposDeEleicao } from '../../sistemas/politica';
import { carreira40 } from '../../v40/crime/dados40';

export type LargadaId57 = 'livre' | 'jogador' | 'esquema' | 'politico' | 'medico' | 'agente' | 'bilionario';

export interface Largada57 { id: LargadaId57; nome: string; idade: number; oque: string; pelaFrente: string }

export const LARGADAS57: Largada57[] = [
  { id: 'livre', nome: 'Só a idade', idade: 18, oque: 'A vida vivida pelo jogo até a idade escolhida, sem carreira posta.', pelaFrente: 'Tudo.' },
  { id: 'jogador', nome: 'Jogador profissional aos 20', idade: 20, oque: 'Técnica alta e o primeiro contrato assinado com um clube.', pelaFrente: 'A carreira, a seleção, o dinheiro; depois técnico, agente ou dono.' },
  { id: 'esquema', nome: 'Dono do esquema aos 26', idade: 26, oque: 'Estelionatário no último degrau, com nome no meio e dinheiro para montar.', pelaFrente: 'O primeiro trabalho grande, a polícia, a Justiça.' },
  { id: 'politico', nome: 'Vereador com mandato aos 30', idade: 30, oque: 'Filiado, com base no bairro e empossado na Câmara.', pelaFrente: 'O mandato, a reeleição e a primeira eleição majoritária.' },
  { id: 'medico', nome: 'Médico formado aos 29', idade: 29, oque: 'Medicina e residência concluídas, contratado por um hospital.', pelaFrente: 'A escada do hospital: chefe de serviço, diretor clínico, técnico, geral.' },
  { id: 'agente', nome: 'Agente de atletas aos 30', idade: 30, oque: 'Dois anos de trabalho no esporte, a agência aberta e três atletas na carteira.', pelaFrente: 'A licença, as negociações, a sede maior.' },
  { id: 'bilionario', nome: 'Berço bilionário aos 18', idade: 18, oque: 'Nascido na família bilionária e vivido até a maioridade.', pelaFrente: 'O fundo, o presente dos 18, a sucessão.' }
];

export interface Pedido57 {
  nome: string; sobrenome: string; genero: Genero; municipioId: string; semente: number;
  largada: LargadaId57;
  /** Ausente: a idade da largada. De 16 a 60. */
  idade?: number;
  /** O ano em que o jogo começa (o nascimento sai dele menos a idade). Ausente: o ano de nascimento padrão do jogo. */
  anoDaLargada?: number;
  classe?: Classe;
  fortuna?: 'milionaria' | 'bilionaria';
  /** Dinheiro na conta na largada (posto à mão). Ausente: o que a vida juntou. */
  dinheiro?: number;
  /** Um diploma de curso superior já concluído (o id do curso em `dados/cursos`). */
  curso?: { id: string; nome: string; area: string };
}

export interface Montagem57 { vida: Vida; postos: string[]; avisos: string[] }

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
export const IDADE_MIN57 = 16, IDADE_MAX57 = 60;

/** Vive até a idade, respondendo cada decisão com a primeira opção livre (o mesmo piloto dos testes de vida). */
function viverAte57(v: Vida, alvo: number): Vida {
  const responder = (x: Vida): Vida => {
    for (let k = 0; k < 12 && x.momento && !x.morte; k++) {
      const m = x.momento;
      const op = m.opcoes.find(o => !o.bloqueio) ?? m.opcoes[0];
      x = executar(x, { tipo: 'decidir', opcaoId: op.id }).vida;
    }
    return x;
  };
  v = responder(v);
  for (let k = 0; k < 90 && idade(v) < alvo && !v.morte; k++) v = responder(avancarAno(v).vida);
  return v;
}

function nascer57(p: Pedido57, alvo: number): { vida: Vida; semente: number } {
  const base: OpcoesCriacao = {
    nome: p.nome, sobrenome: p.sobrenome, genero: p.genero, municipioId: p.municipioId, semente: p.semente,
    ...(p.anoDaLargada ? { ano: p.anoDaLargada - alvo } : {}),
    ...(p.largada === 'bilionario' ? { fortuna: 'bilionaria' as const } : p.fortuna ? { fortuna: p.fortuna } : p.classe ? { classe: p.classe } : {})
  };
  // A vida que morre antes da largada não serve: a semente seguinte (até 30 tentativas), como nos cenários de teste.
  let s = p.semente;
  for (let k = 0; k < 30; k++, s++) {
    const v = viverAte57(criarVida({ ...base, semente: s }), alvo);
    if (!v.morte && !v.justica?.prisao) return { vida: v, semente: s };
  }
  throw new Error('dev57: nenhuma das trinta sementes chegou viva e solta à idade pedida.');
}

/* ------------------------------------------------------------------ as largadas */

function jogador57(v: Vida, postos: string[], avisos: string[]): void {
  const f = garantirFrente(v, 'futebol');
  if (f.habilidade < 82) { f.habilidade = 82; postos.push('a técnica de futebol (82, o nível de quem sobe da base para um time de primeira ou segunda divisão)'); }
  f.interesse = Math.max(f.interesse ?? 0, 80);
  const r = rngDe(v.id, 'dev57:jogador');
  if (v.caminhos.esporte?.fase === 'profissional') { avisos.push('A vida já tinha chegado ao profissional sozinha: nada foi posto além da técnica.'); return; }
  if (!v.caminhos.esporte || v.caminhos.esporte.modalidade !== 'futebol') {
    const convite = conviteDaBase(v);
    const pais = paisDaCidade(v.moradia.municipioId), uf = municipio(v.moradia.municipioId).uf;
    const lista = [2, 1, 3, 4].flatMap(n => clubesNaDivisao(v, n, undefined, pais));
    const alvo = lista.find(c => c.cidade === v.moradia.municipioId) ?? lista.find(c => municipio(c.cidade).uf === uf) ?? lista[0];
    const clube = convite?.dominio === 'futebol' ? { nome: convite.clube, cidade: convite.municipioId } : alvo;
    if (!clube) { avisos.push('Não há clube de futebol neste país e nesta época: a vida ficou sem contrato.'); return; }
    entrarNaBase(v, 'futebol', clube.cidade, clube.nome);
    postos.push(`a passagem pela base ${clube.nome} (entrou e subiu no mesmo ano)`);
  }
  if (v.trabalho.atual) { v.trabalho.atual = undefined; postos.push('o emprego de antes foi deixado'); }
  profissionalizar(v, r, 2);
}

function esquema57(v: Vida, postos: string[], avisos: string[]): Vida {
  for (let k = 0; k < 4 && !v.crime40?.contato; k++) {
    v = executar(v, P({ o: 'crime40', acao: 'procurar' })).vida;
    if (!v.crime40?.contato) v = viverAte57(v, idade(v) + 1);
  }
  const k = carreira40('estelionatario');
  v = executar(v, P({ o: 'crime40', acao: 'entrar', carreira: 'estelionatario' })).vida;
  const ca = v.crime40?.carreiras.estelionatario;
  if (!ca || !k) { avisos.push('O estelionato não abriu neste lugar e nesta época: a vida ficou fora do crime.'); return v; }
  ca.degrau = k.degraus.length - 1; ca.rep = 72; ca.trabalhos = 34; ca.desde = v.t - 96;
  postos.push(`oito anos de estelionato: o último degrau (${k.degraus[ca.degrau]}), o nome no meio (72) e 34 trabalhos feitos, sem ficha`);
  return v;
}

function politico57(v: Vida, postos: string[], avisos: string[]): Vida {
  const p = entrarNaPolitica(v, 'comunidade', 2);
  const pais = paisDaCidade(v.moradia.municipioId);
  if (!p.partido) {
    const lista = partidosDoPais(pais);
    if (lista.length) { p.partido = lista[Math.floor(rngDe(v.id, 'dev57:partido').next() * lista.length) % lista.length]; p.tFiliacao = v.t - 30; p.fase = 'filiado'; postos.push(`a filiação (${p.partido}, há dois anos e meio)`); }
  }
  p.apoio = Math.max(p.apoio, 46); p.reputacao = Math.max(p.reputacao, 38);
  postos.push('a base no bairro (apoio 46, nome 38: o tamanho de quem acabou de ganhar a primeira eleição de vereador)');
  // A posse cai onde o calendário do país põe: a última eleição municipal antes de hoje.
  const a = anoDe(v.t);
  let eleicao: number | undefined;
  for (let y = a - 1; y >= a - 6 && eleicao === undefined; y--) if (tiposDeEleicao(y, pais).includes('municipal')) eleicao = y;
  if (eleicao === undefined) { avisos.push('Não houve eleição municipal nos últimos anos neste país e nesta época: a vida ficou filiada, sem mandato.'); return v; }
  p.posse = { cargo: 'vereador', t: Math.min(v.t, tDaPosseDe('vereador', eleicao, pais)) };
  processarPolitica(v, rngDe(v.id, 'dev57:posse'));
  if (v.caminhos.politica?.mandato) postos.push(`a eleição de ${eleicao} para vereador (dada como ganha; o mandato corre desde a posse)`);
  else avisos.push('A posse não aconteceu: confira o calendário do país.');
  return v;
}

function medico57(v: Vida, postos: string[]): void {
  const tem = (id: string) => v.educacao.concluidos.some(c => c.cursoId === id);
  if (!tem('medicina')) v.educacao.concluidos.push({ cursoId: 'medicina', nome: 'Medicina', nivel: 'superior', area: 'medicina', tFim: v.t - 48, instituicao: 'universidade pública', rede: 'publica' });
  if (!tem('residencia')) v.educacao.concluidos.push({ cursoId: 'residencia', nome: 'Residência Médica', nivel: 'residencia', area: 'medicina', tFim: v.t - 12, instituicao: 'hospital universitário', rede: 'publica' });
  v.educacao.matricula = undefined;
  postos.push('os diplomas (Medicina e Residência Médica, nove anos de estudo)');
  if (v.trabalho.atual) v.trabalho.atual = undefined;
  const e = contratar(v, rngDe(v.id, 'dev57:medico'), ocupacao('medico_hospital'), 'oportunidade');
  e.tInicio = v.t - 12; e.tPosto = e.tInicio;
  postos.push('um ano de casa no hospital');
}

function agente57(v: Vida, postos: string[], avisos: string[]): Vida {
  v.trabalho.experiencia.gestao_esportiva = Math.max(v.trabalho.experiencia.gestao_esportiva ?? 0, 30);
  postos.push('dois anos e meio de trabalho no esporte (o que a agência pede de quem não foi atleta)');
  const antes = v.financas.conta;
  v.financas.conta = Math.max(antes, 400000);
  const r = executar(v, P({ o: 'empresario54', acao: 'abrir' }));
  v = r.vida;
  if (!v.emp54) { avisos.push('A agência não abriu (antes de 21 anos, ou sem futebol profissional no país e na época).'); v.financas.conta = antes; }
  else postos.push('o dinheiro de abrir a agência');
  return v;
}

/** Monta a vida. Lança erro só se nenhuma semente chegar viva à idade. */
export function montarVida57(p: Pedido57): Montagem57 {
  const l = LARGADAS57.find(x => x.id === p.largada) ?? LARGADAS57[0];
  const alvo = Math.max(IDADE_MIN57, Math.min(IDADE_MAX57, Math.round(p.idade ?? l.idade)));
  const postos: string[] = [], avisos: string[] = [];
  const n = nascer57(p, alvo);
  let v = n.vida;
  if (n.semente !== p.semente) avisos.push(`A semente ${p.semente} morria ou era presa antes dos ${alvo}: usada a ${n.semente}.`);
  if (p.curso && !v.educacao.concluidos.some(c => c.cursoId === p.curso!.id)) {
    v.educacao.concluidos.push({ cursoId: p.curso.id, nome: p.curso.nome, nivel: 'superior', area: p.curso.area, tFim: v.t - 12, instituicao: 'universidade', rede: 'publica' });
    postos.push(`o diploma de ${p.curso.nome}`);
  }
  switch (l.id) {
    case 'jogador': jogador57(v, postos, avisos); break;
    case 'esquema': v = esquema57(v, postos, avisos); break;
    case 'politico': v = politico57(v, postos, avisos); break;
    case 'medico': medico57(v, postos); break;
    case 'agente': v = agente57(v, postos, avisos); break;
    default: break;
  }
  if (p.dinheiro !== undefined && Number.isFinite(p.dinheiro)) {
    v.financas.conta = Math.max(0, Math.round(p.dinheiro));
    postos.push('o dinheiro da conta');
  }
  // As decisões que a montagem abriu (a filiação, a proposta) ficam para quem joga; o que sobrou do piloto, não.
  v.dev57 = { largada: l.id, idade: idade(v), t: v.t, postos };
  return { vida: v, postos, avisos };
}

export { marcaDev57 } from './marca57';
