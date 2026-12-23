/**
 * VIDA 40 · item 8 — O CRIME COMO CARREIRA DE VERDADE. Por cima do Submundo de sempre (o envolvimento, a exposição, a
 * investigação, o processo, a prisão, o confisco, as organizações vivas — que continuam valendo), as carreiras com nome:
 * assaltante, matador de aluguel, traficante, estelionatário, ladrão de veículos, contrabandista, agiota, hacker, lavador
 * de dinheiro, sequestrador, miliciano, bicheiro — e as de época: cangaceiro, contrabandista da Lei Seca, militante da luta
 * armada contra a ditadura.
 *
 *   A PORTA      um contato: quem já está no Submundo tem; quem não está, procura (e o contato pode ser da polícia)
 *   O DEGRAU     quatro por carreira, com a gíria de dentro; sobe-se com trabalhos bem-feitos e nome no meio
 *   O TRABALHO   o quê e quem (o alvo tem nome; pode ser alguém que você conhece ou uma pessoa famosa — quanto mais
 *                importante, mais paga e mais pesa); o plano (com cuidado ou rápido; evitar ou aceitar o confronto); levar a
 *                equipe ou não; investigar antes. Nunca o como: o jogo conta o depois
 *   O PESO       o calor (a polícia e os rivais de olho), o medo (a cabeça), os inimigos com nome (a família de quem morreu,
 *                o parceiro traído), as dívidas que se cobram, a ficha que não some, o código pessoal (quebrá-lo pesa)
 *   A MORTE      possível nas carreiras violentas, mas rara: o crime não é totalmente punitivo, e dá para viver dele por anos
 *   A SAÍDA      sempre possível; nos degraus de cima, custa (quem sai sabe demais)
 *   A ÉPOCA      o cangaço (até 1940), a Lei Seca (1920–1933), a luta armada (1966–1979), com acontecimentos reais — e o
 *                desfecho da sua vida pode ser outro (o histórico mostra o que aconteceu de verdade)
 *
 * Integração: cada trabalho aumenta a exposição do envolvimento (`ilicito`), que é o que a investigação e o processo de
 * sempre leem; o flagrante prende (`justica.prender` + `abrirProcesso`); a morte usa `morteNoCrime` (lida por
 * `corpo.morreEsteAno`); o dinheiro entra "por fora" (`porFora`). Sorteios derivados (`rngDe`).
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { escrever, idade, moraCom } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro as fmt } from '../../texto';
import { criarPessoa, vincular } from '../../pessoas';
import { economiaLocal, municipio, paisDaCidade } from '../../dados/lugares';
import { regioesDe } from '../../sistemas/faccoes';
import { regiaoRural } from '../../v18/rural/fazenda18';
import { entrar as entrarNoIlicito } from '../../sistemas/ilicito';
import { abrirProcesso, prender, soltar } from '../../sistemas/justica';
import { machucarNaBriga } from '../../sistemas/lesoes';
import { encerrarLacosDoMorto } from '../../sistemas/luto';
import { movimentoPorFora, pagarPorFora } from '../../sistemas/porFora';
import { NOME_ANTIGO40, nomeDeOrg40, type EstiloOrg40 } from '../../dados/crimeNomes40';
import { sortearSobrenome } from '../../dados/nomes';
import { temEquip40 } from '../equipamentos40';
import { temArmaLegal40 } from '../armas40';
import { DETALHES_DO_ALVO55, detalheDoTrabalho55 } from '../../v55/crime/crime55';
import { ANOS_NO_CRIME40, CARREIRAS40, LIMIAR_REP40, LIMIAR_TRAB40, ORGANIZACOES_DA_LUTA40, SEQUESTRO_DO_EMBAIXADOR40, carreira40, type Carreira40, type CarreiraId40, type Trabalho40 } from './dados40';
import type { Ramo } from '../../tipos';

export type Plano40 = 'cuidadoso' | 'rapido';
/** VIDA 40.4 · o grande trabalho em etapas: o dia escolhido e a partilha. */
export type Dia40 = 'madrugada' | 'feriado' | 'comercial';
export type Partilha40 = 'igual' | 'maior';
export const DIAS40: Record<Dia40, { nome: string; sobre: string }> = {
  madrugada: { nome: 'De madrugada', sobre: 'Menos gente na rua e menos testemunha; paga um pouco menos.' },
  feriado: { nome: 'Num feriado', sobre: 'Lugar fechado e polícia de plantão reduzida; mais tempo, mais rastro se der errado.' },
  comercial: { nome: 'Em horário de movimento', sobre: 'O dinheiro está lá; a gente também. Paga mais, arrisca mais.' }
};
export const PARTILHAS40: Record<Partilha40, { nome: string; sobre: string }> = {
  igual: { nome: 'Partes iguais', sobre: 'Todo mundo leva o mesmo: a equipe fica do seu lado.' },
  maior: { nome: 'A maior parte é sua', sobre: 'Mais dinheiro para você; quem se sente passado para trás lembra.' }
};
/** VIDA 40.4 · o parceiro de crime com nome: o que faz, o quanto é bom, o quanto é fiel, o que já viveu com você. */
export type EstadoParceiro40 = 'ativo' | 'preso' | 'morto' | 'traiu' | 'afastado';
export interface Parceiro40 { id: string; oficio: string; competencia: number; lealdade: number; desde: number; trabalhos: number; estado: EstadoParceiro40; quando?: number; /** VIDA 55: desde quando fala com a polícia (o jogador não vê; vê os sinais). */ fala?: number }
const OFICIOS40: Partial<Record<CarreiraId40, string[]>> = {
  ladrao: ['olheiro', 'receptador', 'parceiro de rua'], assaltante: ['motorista', 'olheiro', 'segurança do bando', 'receptador'], matador: ['motorista', 'informante', 'quem arruma o carro'],
  traficante: ['vapor', 'olheiro', 'gerente', 'segurança da boca'], estelionatario: ['laranja', 'falsário', 'quem faz a voz no telefone'], ladrao_veiculos: ['motorista', 'mecânico do desmanche', 'despachante'],
  contrabandista: ['batedor da estrada', 'motorista', 'contato na fronteira'], agiota: ['cobrador', 'contador'], hacker: ['programador', 'quem saca o dinheiro', 'engenheiro de golpes'],
  lavador: ['contador', 'laranja', 'doleiro'], sequestrador: ['vigia do cativeiro', 'negociador', 'motorista'], miliciano: ['cobrador', 'segurança', 'ex-policial'],
  bicheiro: ['apontador', 'gerente de banca', 'contador'], cangaceiro: ['coiteiro', 'cabra do bando', 'rastejador'], contrabando_bebida: ['motorista', 'barqueiro', 'leão de chácara'],
  militante: ['companheiro de célula', 'motorista', 'quem cuida do aparelho']
};
/** O que cada frente antiga do Submundo vira (saves antigos: a prática e o nome passam para a carreira). */
const CARREIRA_DO_RAMO40: Record<Ramo, CarreiraId40> = { furtos: 'ladrao', contrabando: 'contrabandista', organizado: 'traficante', digital: 'hacker', fraudes: 'estelionatario' };
export type Codigo40 = 'nao_mata_inocente' | 'nao_rouba_trabalhador' | 'nao_vende_menor' | 'nao_toca_familia';
export const CODIGOS40: Record<Codigo40, string> = {
  nao_mata_inocente: 'Não tiro a vida de quem não deve nada',
  nao_rouba_trabalhador: 'Não roubo trabalhador',
  nao_vende_menor: 'Não vendo para criança nem uso criança',
  nao_toca_familia: 'Família de ninguém entra na conta'
};

export interface CarreiraAtiva40 { id: CarreiraId40; degrau: number; rep: number; trabalhos: number; desde: number; org?: string }
export interface Proposta40 {
  id: string; carreira: CarreiraId40; nome: string; paga: number; risco: number; violencia: number; grande?: boolean;
  alvo?: { nome: string; id?: string; figura?: string; quem?: string; famoso?: boolean; conhecido?: boolean };
  investigada?: boolean; detalhe?: string; real?: boolean; ano: number;
  /** VIDA 40.4: onde (o bairro e a cidade) e, no contrato, quem encomenda e por quê. */
  onde?: string; contratante?: { nome: string; motivo: string };
}
export interface Inimigo40 { pessoaId: string; motivo: string; desde: number; raiva: number }
export interface Divida40 { credor: string; valor: number; prazo: number; motivo: string; cobrada?: number }
export interface Crime40 {
  carreiras: Partial<Record<CarreiraId40, CarreiraAtiva40>>;
  parou?: Partial<Record<CarreiraId40, number>>;
  contato?: string;
  calor: number;
  medo: number;
  codigo: Codigo40[];
  propostas: Proposta40[];
  inimigos: Inimigo40[];
  dividas: Divida40[];
  /** VIDA 55 · item 33: alguém da equipe está falando — os sinais que você viu, desde quando, e de quem já se desconfiou. */
  ganhos55?: { t: number; valor: number }[];
  vazamento55?: { desde: number; sinais: number; acusados: string[] };
  equipe: string[];
  /** VIDA 40.4: os parceiros com nome (a equipe de antes vira parceiros na primeira leitura). */
  parceiros?: Record<string, Parceiro40>;
  /** VIDA 40.4: quando as frentes antigas do Submundo viraram carreiras. */
  migrou?: number;
  ficha: { t: number; texto: string; carreira?: CarreiraId40; grave?: boolean }[];
  /** O desfecho que a vida deu a um acontecimento real (para o histórico: o que mudou em relação à História). */
  historia?: { t: number; titulo: string; desfecho: string; real: string }[];
}

export type OpCrime40 =
  | { o: 'crime40'; acao: 'montar'; carreira: CarreiraId40; nome: string }
  | { o: 'crime40'; acao: 'x9'; parceiro: string }
  | { o: 'crime40'; acao: 'procurar' }
  | { o: 'crime40'; acao: 'entrar'; carreira: CarreiraId40; org?: string }
  | { o: 'crime40'; acao: 'trabalho'; proposta: string; plano: Plano40; confronto: boolean; equipe: boolean; /** VIDA 40.4 */ equipeIds?: string[]; dia?: Dia40; partilha?: Partilha40 }
  | { o: 'crime40'; acao: 'recrutar'; carreira: CarreiraId40 }
  | { o: 'crime40'; acao: 'afastar' | 'agradar' | 'visitar'; parceiro: string }
  | { o: 'crime40'; acao: 'migrar' }
  | { o: 'crime40'; acao: 'recusar' | 'investigar'; proposta: string }
  | { o: 'crime40'; acao: 'parar'; carreira: CarreiraId40 }
  | { o: 'crime40'; acao: 'codigo'; regra: Codigo40; ativo: boolean }
  | { o: 'crime40'; acao: 'pagar'; divida: number };

const anoV = (v: Vida) => anoDe(v.t);
const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
const r10 = (x: number) => Math.round(x / 10) * 10;
export const crime40 = (v: Vida) => v.crime40;
const garantir = (v: Vida): Crime40 => (v.crime40 ??= { carreiras: {}, calor: 0, medo: 0, codigo: [], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [] });
const anotar = (c: Crime40, t: number, texto: string, carreira?: CarreiraId40, grave?: boolean) => { c.ficha.push({ t, texto, ...(carreira ? { carreira } : {}), ...(grave ? { grave } : {}) }); if (c.ficha.length > 80) c.ficha.splice(0, c.ficha.length - 80); };
export const palavraDoCalor40 = (n: number) => (n >= 75 ? 'caçado' : n >= 50 ? 'quente' : n >= 25 ? 'morno' : 'frio');
export const palavraDoMedo40 = (n: number) => (n >= 70 ? 'paranoia' : n >= 45 ? 'medo constante' : n >= 20 ? 'alerta' : 'tranquilo');
export const palavraDaRep40 = (n: number) => (n >= 75 ? 'nome respeitado' : n >= 50 ? 'conhecido no meio' : n >= 25 ? 'começando a ter nome' : n >= 10 ? 'já ouviram falar' : 'ninguém');
export const degrauDe40 = (c: CarreiraAtiva40) => carreira40(c.id)!.degraus[c.degrau];

/** A porta: um contato do crime (o de agora, ou o do Submundo de antes). */
export function temPorta40(v: Vida): boolean {
  const env = v.caminhos.envolvimento;
  return !!v.crime40?.contato || !!(env && env.parou === undefined) || Object.keys(v.crime40?.carreiras ?? {}).length > 0;
}

/** As carreiras que existem no ano e no lugar (as de época só na época; a vaquejada não, isso é do campo). */
export function carreirasDoLugar40(v: Vida): Carreira40[] {
  const a = anoV(v), pais = paisDaCidade(v.moradia.municipioId).toUpperCase();
  return CARREIRAS40.filter(c => {
    if (!c.epoca) return a >= (c.desde ?? 1980);
    if (a < c.epoca.de || a > c.epoca.ate || !c.epoca.paises.includes(pais)) return false;
    return !c.epoca.regioes || c.epoca.regioes.includes(regiaoRural(v.moradia.municipioId));
  });
}

export function disponibilidadeCrime40(v: Vida, op: OpCrime40): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, o crime é outro.');
  const i = idade(v);
  const c = v.crime40;
  switch (op.acao) {
    case 'procurar':
      if (i < 14) return bloqueio('impossivel', 'Coisa de gente mais velha.');
      return temPorta40(v) ? bloqueio('incompativel', 'Você já conhece quem precisa conhecer.') : PERMITIDO;
    case 'entrar': {
      const k = carreira40(op.carreira);
      if (!k || !carreirasDoLugar40(v).some(x => x.id === op.carreira)) return bloqueio('impossivel', 'Isso não existe aqui, nesta época.');
      if (!temPorta40(v)) return bloqueio('requisito', 'Precisa conhecer alguém do meio (procure um contato).');
      const minima = k.idade ?? (k.violenta ? 18 : 16);
      if (i < minima) return bloqueio('requisito', `A partir dos ${minima} anos.`);
      if (c?.carreiras[op.carreira]) return bloqueio('incompativel', 'Você já está nessa.');
      if (Object.keys(c?.carreiras ?? {}).length >= 3) return bloqueio('incompativel', 'Três caminhos ao mesmo tempo é demais: pare um antes.');
      return PERMITIDO;
    }
    case 'trabalho': case 'recusar': case 'investigar': {
      const p = c?.propostas.find(x => x.id === op.proposta);
      if (!p || !c?.carreiras[p.carreira]) return bloqueio('impossivel', 'Essa proposta já não está de pé.');
      if (op.acao === 'investigar') return p.investigada ? bloqueio('incompativel', 'Já levantou o que dava.') : v.financas.conta >= r10(800 * custo(v)) ? PERMITIDO : bloqueio('requisito', 'Levantar informação custa dinheiro.');
      return PERMITIDO;
    }
    case 'parar': return c?.carreiras[op.carreira] ? PERMITIDO : bloqueio('impossivel', 'Você não está nessa.');
    case 'recrutar': {
      if (!c?.carreiras[op.carreira]) return bloqueio('impossivel', 'Você não está nessa.');
      const ativos = parceirosAtivos40(v).length;
      if (ativos >= limiteDaEquipe40(v)) return bloqueio('incompativel', `No seu degrau, dá para confiar em ${limiteDaEquipe40(v)} ${limiteDaEquipe40(v) === 1 ? 'pessoa' : 'pessoas'}, não mais.`);
      return v.financas.conta >= precoDeRecrutar40(v) ? PERMITIDO : bloqueio('requisito', `Achar alguém de confiança custa ${fmt(precoDeRecrutar40(v))}.`);
    }
    case 'afastar': case 'agradar': case 'visitar': {
      const pa = c?.parceiros?.[op.parceiro];
      if (!pa || !v.pessoas[op.parceiro]) return bloqueio('impossivel', 'Essa pessoa não é da sua equipe.');
      if (op.acao === 'visitar') return pa.estado === 'preso' ? (v.fatos[`crime40:visita:${op.parceiro}`] === anoV(v) ? bloqueio('incompativel', 'Já foi visitar este ano.') : PERMITIDO) : bloqueio('impossivel', 'Só se visita quem está preso.');
      if (pa.estado !== 'ativo') return bloqueio('impossivel', 'Não está mais na equipe.');
      if (op.acao === 'agradar') return v.fatos[`crime40:agrado:${op.parceiro}`] === anoV(v) ? bloqueio('incompativel', 'Já deu um agrado este ano.') : v.financas.conta >= precoDoAgrado40(v) ? PERMITIDO : bloqueio('requisito', `Um agrado decente custa ${fmt(precoDoAgrado40(v))}.`);
      return PERMITIDO;
    }
    case 'montar': {
      const x = montagem55(v);
      if (!x || x.carreira !== op.carreira || !x.nomes.includes(op.nome)) return bloqueio('requisito', 'Montar um trabalho grande é para quem chegou ao último degrau da carreira.');
      if (v.fatos['crime55:montou'] === anoV(v)) return bloqueio('incompativel', 'Um por ano já é muito: o meio inteiro fica sabendo.');
      if (c!.calor >= 75) return bloqueio('requisito', 'Com a polícia tão perto, ninguém entra num trabalho grande seu. Espere esfriar.');
      return v.financas.conta >= x.custo ? PERMITIDO : bloqueio('requisito', `Montar custa ${fmt(x.custo)} antes de render qualquer coisa.`);
    }
    case 'x9': return !c?.vazamento55 ? bloqueio('impossivel', 'Nada indica que alguém esteja falando.') : c.parceiros?.[op.parceiro]?.estado !== 'ativo' ? bloqueio('impossivel', 'Essa pessoa não está na equipe.') : v.fatos['crime55:x9'] === anoV(v) ? bloqueio('incompativel', 'Uma desconfiança por ano: mais do que isso acaba com a equipe.') : c.vazamento55.acusados.includes(op.parceiro) ? bloqueio('incompativel', 'Você já pôs essa pessoa contra a parede, e não era ela.') : PERMITIDO;
    case 'migrar': return frentesAntigas40(v).length && !Object.keys(c?.carreiras ?? {}).length ? PERMITIDO : bloqueio('impossivel', 'Não há frentes antigas para assumir.');
    case 'codigo': return PERMITIDO;
    case 'pagar': {
      const d = c?.dividas[op.divida];
      if (!d) return bloqueio('impossivel', 'Essa dívida não existe.');
      return v.financas.conta >= d.valor ? PERMITIDO : bloqueio('requisito', `Faltam ${fmt(d.valor - Math.max(0, v.financas.conta))}.`);
    }
  }
}


/* ------------------------------------------------------------------ VIDA 40.4 · a época, o lugar, o contratante */

/** Os trabalhos de um degrau que existem no ano (o celular, o shopping, a cripto têm época); sem nenhum, o degrau de baixo. */
export function trabalhosDoAno40(k: Carreira40, deg: number, ano: number): Trabalho40[] {
  for (let d = deg; d >= 0; d--) {
    const xs = k.trabalhos[d].filter(t => !t.desde || ano >= t.desde);
    if (xs.length) return xs;
  }
  return k.trabalhos[deg];
}

/** Onde (o bairro e a cidade): o trabalho tem lugar — nunca o como. */
function ondeDoTrabalho(v: Vida, t: Trabalho40, r: Rng): string | undefined {
  if (t.alvo === 'famoso' || t.alvo === 'conhecido') return undefined;
  const m = municipio(v.moradia.municipioId);
  const regs = regioesDe(m.id);
  if (t.alvo === 'carga') return r.chance(0.5) ? `na estrada que sai de ${m.nome}` : `${regs.length ? r.pick(regs).nome : 'na cidade'}, em ${m.nome}`;
  return `${regs.length ? r.pick(regs).nome : 'na cidade'}, em ${m.nome}`;
}

const MOTIVOS40 = ['uma dívida que não vai ser paga', 'uma sociedade que acabou mal', 'uma herança disputada', 'um testemunho que não pode acontecer', 'uma traição que não se perdoa', 'um território que mudou de dono', 'uma eleição na cidade'];
/** Quem encomenda o contrato (um nome do mundo do jogo) e o motivo que ele dá. */
function contratanteDe(v: Vida, r: Rng, alvo: Proposta40['alvo']): Proposta40['contratante'] {
  const pais = paisDaCidade(v.moradia.municipioId);
  const nome = `${r.pick(['Seu', 'Dona', 'Doutor', ''])} ${r.pick(['Válter', 'Nélson', 'Amaral', 'Celso', 'Rosângela', 'Lurdes', 'Odair', 'Teodoro'])} ${sortearSobrenome(r, pais)}`.trim().replace(/^Seu (Rosângela|Lurdes)/, 'Dona $1').replace(/^Dona (Válter|Nélson|Amaral|Celso|Odair|Teodoro)/, 'Seu $1');
  const motivo = alvo?.famoso ? 'alguém que aparece demais e atrapalha negócios grandes' : alvo?.conhecido ? 'uma conta antiga com essa pessoa' : r.pick(MOTIVOS40);
  return { nome, motivo };
}

/* ------------------------------------------------------------------ VIDA 40.4 · a equipe */

export const limiteDaEquipe40 = (v: Vida) => Math.min(4, 1 + Math.max(0, ...Object.values(v.crime40?.carreiras ?? {}).map(x => x?.degrau ?? 0)));
export const precoDeRecrutar40 = (v: Vida) => r10(1500 * custo(v));
export const precoDoAgrado40 = (v: Vida) => r10(2500 * custo(v) * (1 + Math.max(0, ...Object.values(v.crime40?.carreiras ?? {}).map(x => x?.degrau ?? 0))));
/** A equipe com nome (a de antes, só com ids, vira parceiros na primeira leitura). */
export function parceiros40(v: Vida): Parceiro40[] {
  const c = v.crime40;
  if (!c) return [];
  const out = Object.values(c.parceiros ?? {}).filter(p => v.pessoas[p.id]);
  for (const id of c.equipe) if (!c.parceiros?.[id] && v.pessoas[id]) out.push({ id, oficio: 'parceiro', competencia: 45, lealdade: 55, desde: v.t, trabalhos: 0, estado: v.pessoas[id].vivo === false ? 'morto' : 'ativo' });
  return out;
}
export const parceirosAtivos40 = (v: Vida) => parceiros40(v).filter(p => p.estado === 'ativo' && v.pessoas[p.id]?.vivo !== false);
function garantirParceiros(v: Vida, c: Crime40): Record<string, Parceiro40> {
  const ps = (c.parceiros ??= {});
  for (const p of parceiros40(v)) ps[p.id] ??= p;
  return ps;
}
export const palavraDaLealdade40 = (n: number) => (n >= 75 ? 'fiel' : n >= 50 ? 'de confiança' : n >= 30 ? 'desconfiado' : 'pode trair');
export const palavraDaCompetencia40 = (n: number) => (n >= 75 ? 'dos melhores' : n >= 50 ? 'bom no que faz' : n >= 30 ? 'mediano' : 'verde');

function novoParceiro(v: Vida, c: Crime40, carreira: CarreiraId40, r: Rng): Parceiro40 {
  const pe = criarPessoa(v, r, { idade: clamp(idade(v) + r.int(-5, 12), carreira === 'ladrao' ? 15 : 18, 65), municipioId: v.moradia.municipioId, ocupacao: 'parceiro do crime' });
  vincular(v, pe, { origem: 'apresentado', proximidade: 35, estagio: 'colega' });
  const pa: Parceiro40 = { id: pe.id, oficio: r.pick(OFICIOS40[carreira] ?? ['parceiro']), competencia: 25 + r.int(0, 45), lealdade: 40 + r.int(0, 35), desde: v.t, trabalhos: 0, estado: 'ativo' };
  garantirParceiros(v, c)[pe.id] = pa;
  if (!c.equipe.includes(pe.id)) c.equipe.push(pe.id);
  return pa;
}

/* ------------------------------------------------------------------ VIDA 40.4 · as frentes antigas viram carreiras */

/** As frentes (ramos) do Submundo de antes, ainda ativas, com a carreira em que cada uma vira. */
export function frentesAntigas40(v: Vida): { ramo: Ramo; carreira: CarreiraId40; degrau: number; rep: number }[] {
  const e = v.caminhos.envolvimento;
  if (!e || e.parou !== undefined) return [];
  return (Object.entries(e.especializacoes ?? {}) as [Ramo, NonNullable<NonNullable<typeof e.especializacoes>[Ramo]>][])
    .filter(([, x]) => x && x.largou === undefined)
    .map(([ramo, x]) => ({ ramo, carreira: CARREIRA_DO_RAMO40[ramo], degrau: Math.min(3, Math.floor((x.experiencia ?? 0) / 26)), rep: clamp(Math.round(x.nome ?? 0)) }));
}

function migrar(v: Vida, c: Crime40): string {
  const fs = frentesAntigas40(v);
  const nomes: string[] = [];
  const i = idade(v);
  for (const f of fs) {
    let id = f.carreira;
    const k0 = carreira40(id)!;
    // Quem ainda não tem idade para a carreira violenta fica na vizinha que cabe (os furtos).
    if (i < (k0.idade ?? (k0.violenta ? 18 : 16))) id = 'ladrao';
    if (c.carreiras[id] || Object.keys(c.carreiras).length >= 3) continue;
    const k = carreira40(id)!;
    c.carreiras[id] = { id, degrau: f.degrau, rep: Math.max(5, f.rep), trabalhos: f.degrau * 4, desde: v.t };
    nomes.push(`${k.nome.toLowerCase()} (${k.degraus[f.degrau]})`);
  }
  c.migrou = v.t;
  c.propostas = c.propostas.filter(p => p.ano !== anoV(v));
  gerarPropostas(v, c);
  const texto = nomes.length ? `O que você fazia no meio ganhou nome: ${nomes.join(', ')}.` : 'Nenhuma frente antiga para assumir.';
  anotar(c, v.t, texto);
  return texto;
}

/* ------------------------------------------------------------------ os alvos */

function alvoDe(v: Vida, k: Carreira40, tipo: string, r: Rng): Proposta40['alvo'] {
  if (tipo === 'conhecido') {
    const quem = Object.values(v.vinculos).filter(x => !x.parentesco && (!x.romance || x.romance.estagio === 'ex') && v.pessoas[x.pessoaId]?.vivo !== false && !v.pessoas[x.pessoaId]?.especie && (v.pessoas[x.pessoaId] ? anoV(v) - anoDe(v.pessoas[x.pessoaId].tNasc) >= 18 : false));
    if (quem.length) { const x = r.pick(quem); const p = v.pessoas[x.pessoaId]; return { nome: p.nome, id: p.id, quem: x.romance ? 'alguém com quem você já teve uma história' : 'alguém que você conhece', conhecido: true }; }
  }
  if (tipo === 'famoso') {
    const fig = (v.fama30?.figuras ?? []).filter(f => f.fora === undefined);
    if (fig.length) { const f = r.pick(fig); return { nome: `${f.nome} ${f.sobrenome}`, id: f.pessoaId, figura: f.id, quem: f.oficio, famoso: true }; }
    const pais = paisDaCidade(v.moradia.municipioId);
    return { nome: `${r.pick(['Marcelo', 'Renata', 'Paulo', 'Cláudia', 'Eduardo', 'Fernanda'])} ${sortearSobrenome(r, pais)}`, quem: r.pick(['apresentador de televisão', 'cantora conhecida no país', 'empresário que aparece na TV', 'jogador da seleção']), famoso: true };
  }
  if (tipo === 'pessoa' && (k.id === 'matador' || k.id === 'sequestrador')) {
    const pais = paisDaCidade(v.moradia.municipioId);
    return { nome: `${r.pick(['Antônio', 'José', 'Carlos', 'Luiz', 'Sandra', 'Márcia', 'Roberto', 'Ana'])} ${sortearSobrenome(r, pais)}`, quem: r.pick(['dono de transportadora', 'sócio de uma construtora', 'comerciante do centro', 'pai de três filhos', 'vereador da cidade vizinha']) };
  }
  return undefined;
}

function gerarPropostas(v: Vida, c: Crime40): void {
  const a = anoV(v);
  c.propostas = c.propostas.filter(p => p.ano === a);
  if (c.propostas.length) return;
  for (const ca of Object.values(c.carreiras)) {
    if (!ca) continue;
    const k = carreira40(ca.id)!;
    const r = rngDe(v.id, 'crime40:propostas', ca.id, a);
    // Calor alto: o meio esfria você (menos gente chama).
    // VIDA 40.4: do terceiro degrau em diante, chega um trabalho a mais (o do degrau de baixo, o do seu e o grande).
    const n = c.calor >= 75 ? 1 : ca.degrau >= 2 ? 3 : 2;
    for (let j = 0; j < n; j++) {
      const deg = Math.max(0, ca.degrau - (j === 1 ? 1 : 0) + (j === 2 && ca.degrau < 3 ? 1 : 0));
      // Dois trabalhos do ano nunca são o mesmo (no primeiro degrau, os dois saem da mesma lista).
      const usados = new Set(c.propostas.filter(x => x.carreira === ca.id).map(x => x.nome));
      const lista = k.trabalhos[deg].filter(x => !usados.has(x.nome));
      const doAno = trabalhosDoAno40(k, deg, a);
      const t = r.pick(lista.filter(x => doAno.includes(x)).length ? lista.filter(x => doAno.includes(x)) : doAno);
      const alvo = alvoDe(v, k, t.alvo, r);
      const onde = ondeDoTrabalho(v, t, r);
      const contratante = k.id === 'matador' && t.violencia >= 2 ? contratanteDe(v, r, alvo) : undefined;
      const paga = r10(t.paga * custo(v) * (0.8 + r.next() * 0.4) * (alvo?.famoso ? 1.6 : alvo?.conhecido ? 1.2 : 1));
      c.propostas.push({ id: `${ca.id}-${a}-${j}`, carreira: ca.id, nome: t.nome, paga, risco: t.risco * (alvo?.famoso ? 1.25 : 1), violencia: t.violencia, ...(t.grande ? { grande: true } : {}), ...(alvo ? { alvo } : {}), ...(onde ? { onde } : {}), ...(contratante ? { contratante } : {}), ano: a });
    }
    // O acontecimento real: setembro de 1969 (quem está na luta armada, com quadro, é chamado).
    if (ca.id === 'militante' && a === SEQUESTRO_DO_EMBAIXADOR40.ano && ca.degrau >= 1 && !c.historia?.some(h => h.titulo === SEQUESTRO_DO_EMBAIXADOR40.titulo)) {
      c.propostas.push({ id: `real-elbrick-${a}`, carreira: 'militante', nome: `${SEQUESTRO_DO_EMBAIXADOR40.titulo}, no Rio (setembro de 1969)`, paga: 0, risco: 0.55, violencia: 2, grande: true, real: true, alvo: { nome: 'Charles Burke Elbrick', quem: 'embaixador dos Estados Unidos' }, ano: a });
    }
  }
}

/* ------------------------------------------------------------------ fazer */

export function fazerCrime40(v: Vida, op: OpCrime40): string {
  const c = garantir(v);
  const k$ = custo(v);
  switch (op.acao) {
    case 'procurar': {
      const r = rngDe(v.id, 'crime40:procurar', v.t);
      if (r.chance(0.12)) {
        c.calor = clamp(c.calor + 20);
        anotar(c, v.t, 'Procurou um contato do crime — e era informante da polícia.');
        return 'O contato que apareceu fazia perguntas demais. Dias depois, uma viatura passou devagar na sua rua: ele era da polícia.';
      }
      const p = criarPessoa(v, r, { idade: clamp(idade(v) + r.int(2, 15), 18, 60), municipioId: v.moradia.municipioId, ocupacao: 'gente do meio' });
      vincular(v, p, { origem: 'apresentado', proximidade: 25, estagio: 'conhecido' });
      c.contato = p.id;
      anotar(c, v.t, `Conheceu ${p.nome}, gente do meio.`);
      return `Uma conversa no bar, outra no estacionamento: ${p.nome} sabe quem faz o quê na cidade. A porta está aberta.`;
    }
    case 'entrar': {
      const k = carreira40(op.carreira)!;
      const r = rngDe(v.id, 'crime40:entrar', op.carreira, v.t);
      if (!v.caminhos.envolvimento || v.caminhos.envolvimento.parou !== undefined) entrarNoIlicito(v, k.categoria, c.contato, r);
      const org = op.carreira === 'militante' ? op.org ?? r.pick(ORGANIZACOES_DA_LUTA40) : undefined;
      c.carreiras[op.carreira] = { id: op.carreira, degrau: 0, rep: 5, trabalhos: 0, desde: v.t, ...(org ? { org } : {}) };
      c.propostas = c.propostas.filter(p => p.ano !== anoV(v));
      gerarPropostas(v, c);
      anotar(c, v.t, `Começou como ${k.degraus[0]} (${k.nome.toLowerCase()})${org ? `, na ${org}` : ''}.`, op.carreira);
      escrever(v, { texto: op.carreira === 'militante' ? `Entrou para a luta armada contra a ditadura: ${org}. A partir daqui, nome falso e encontro marcado.` : `Entrou para o crime como ${k.degraus[0]}: ${k.nome.toLowerCase()}.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim', escolha: true });
      return `${k.nome}: você começa como ${k.degraus[0]}. ${k.perigo}`;
    }
    case 'investigar': {
      const p = c.propostas.find(x => x.id === op.proposta)!;
      pagarPorFora(v, 'custos', r10(800 * k$));
      p.investigada = true; p.risco = Math.max(0.05, p.risco - 0.08);
      const r = rngDe(v.id, 'crime40:investigar', p.id);
      const alvo55 = carreira40(p.carreira)!.trabalhos.flat().find(t => t.nome === p.nome)?.alvo ?? 'lugar';
      p.detalhe = p.alvo?.famoso ? DETALHES_DO_ALVO55.famoso[0] : p.alvo?.conhecido ? DETALHES_DO_ALVO55.conhecido[0] : detalheDoTrabalho55(p.carreira, p.nome, xs => r.pick(xs)) ?? r.pick(DETALHES_DO_ALVO55[alvo55]);
      return `Informação levantada: ${p.detalhe}`;
    }
    case 'recusar': {
      const p = c.propostas.find(x => x.id === op.proposta)!;
      c.propostas = c.propostas.filter(x => x.id !== op.proposta);
      const ca = c.carreiras[p.carreira];
      if (ca && p.grande) ca.rep = clamp(ca.rep - 4);
      return p.grande ? 'Recusou. No meio, recusar trabalho grande é lembrado.' : 'Recusou. Outro aceita.';
    }
    case 'codigo': {
      c.codigo = op.ativo ? [...new Set([...c.codigo, op.regra])] : c.codigo.filter(x => x !== op.regra);
      return op.ativo ? `Regra sua: ${CODIGOS40[op.regra].toLowerCase()}. Quebrar a própria regra pesa.` : 'Regra deixada de lado.';
    }
    case 'pagar': {
      const d = c.dividas[op.divida];
      pagarPorFora(v, 'custos', d.valor);
      c.dividas.splice(op.divida, 1);
      c.medo = clamp(c.medo - 8);
      return `Dívida com ${d.credor} quitada: ${fmt(d.valor)}. Dá para dormir de novo.`;
    }
    case 'parar': return parar(v, c, op.carreira);
    case 'trabalho': return trabalho(v, c, op.proposta, op.plano, op.confronto, op.equipe, op.equipeIds, op.dia, op.partilha);
    case 'migrar': return migrar(v, c);
    case 'montar': return montar55(v, c, op.carreira, op.nome);
    case 'x9': return acusar55(v, c, op.parceiro);
    case 'recrutar': {
      pagarPorFora(v, 'custos', precoDeRecrutar40(v));
      const pa = novoParceiro(v, c, op.carreira, rngDe(v.id, 'crime40:recrutar', v.t, c.equipe.length));
      const nome = v.pessoas[pa.id].nome;
      anotar(c, v.t, `${nome} entrou para a equipe (${pa.oficio}).`, op.carreira);
      return `${nome}, ${pa.oficio}: ${palavraDaCompetencia40(pa.competencia)}, ${palavraDaLealdade40(pa.lealdade)}. Quem indicou garante — até onde dá para garantir.`;
    }
    case 'afastar': {
      const pa = garantirParceiros(v, c)[op.parceiro];
      pa.estado = 'afastado'; pa.quando = v.t;
      c.equipe = c.equipe.filter(x => x !== op.parceiro);
      const nome = v.pessoas[op.parceiro].nome;
      // Quem sai da equipe sabendo muito e magoado pode virar problema.
      if (pa.lealdade < 35 && pa.trabalhos >= 2) {
        c.inimigos.push({ pessoaId: op.parceiro, motivo: 'ter sido posto para fora da equipe', desde: v.t, raiva: 40 });
        anotar(c, v.t, `${nome} saiu da equipe ressentido.`);
        return `${nome} saiu da equipe — e não saiu em paz. Sabe o que sabe.`;
      }
      anotar(c, v.t, `${nome} saiu da equipe.`);
      return `${nome} saiu da equipe. Cada um para o seu lado.`;
    }
    case 'agradar': {
      const pa = garantirParceiros(v, c)[op.parceiro];
      pagarPorFora(v, 'custos', precoDoAgrado40(v));
      v.fatos[`crime40:agrado:${op.parceiro}`] = anoV(v);
      pa.lealdade = clamp(pa.lealdade + 15);
      return `${v.pessoas[op.parceiro].nome} recebeu um agrado (${fmt(precoDoAgrado40(v))}). No crime, lealdade também se compra — e precisa ser renovada.`;
    }
    case 'visitar': {
      const pa = garantirParceiros(v, c)[op.parceiro];
      v.fatos[`crime40:visita:${op.parceiro}`] = anoV(v);
      pa.lealdade = clamp(pa.lealdade + 20);
      c.calor = clamp(c.calor + 3);
      return `Visitou ${v.pessoas[op.parceiro].nome} na cadeia: cigarro, notícia de casa e a promessa de cuidar da família. Quem está preso sem visita começa a pensar em falar.`;
    }
  }
}

function parar(v: Vida, c: Crime40, id: CarreiraId40): string {
  const ca = c.carreiras[id]!;
  const k = carreira40(id)!;
  delete c.carreiras[id];
  ((v.passado55 ??= {}).crime ??= []).push({ id, degrau: ca.degrau, trabalhos: ca.trabalhos, desde: anoDe(ca.desde), ate: anoDe(v.t) });
  (c.parou ??= {})[id] = v.t;
  c.propostas = c.propostas.filter(p => p.carreira !== id);
  let texto = `Parou de ser ${k.degraus[ca.degrau]}.`;
  if (ca.degrau >= 2) {
    // Quem sai de cima sabe demais: o preço é dinheiro (para garantir o silêncio) ou um inimigo.
    const preco = r10((ca.degrau === 3 ? 200000 : 50000) * custo(v));
    if (v.financas.conta >= preco) { pagarPorFora(v, 'custos', preco); texto += ` A saída custou ${fmt(preco)}: o silêncio tem preço.`; }
    else {
      const r = rngDe(v.id, 'crime40:saida', id, v.t);
      const p = criarPessoa(v, r, { idade: clamp(idade(v) + 5, 25, 70), municipioId: v.moradia.municipioId, ocupacao: 'gente do meio' });
      vincular(v, p, { origem: 'apresentado', proximidade: 5, estagio: 'rival' });
      c.inimigos.push({ pessoaId: p.id, motivo: 'você saiu sabendo demais', desde: v.t, raiva: 45 });
      texto += ` Sem dinheiro para comprar o silêncio: ${p.nome} não engoliu a saída.`;
    }
  }
  if (id === 'militante') texto += ' Muitos saíram pelo exílio; outros, para a vida comum com outro nome.';
  anotar(c, v.t, texto, id);
  escrever(v, { texto, relevancia: 'biografia', tema: 'escolha', escolha: true });
  if (!Object.keys(c.carreiras).length) { const env = v.caminhos.envolvimento; if (env && env.parou === undefined) env.parou = v.t; }
  return texto;
}

function quebraOCodigo(c: Crime40, p: Proposta40, k: Carreira40): boolean {
  if (c.codigo.includes('nao_mata_inocente') && k.id === 'matador' && p.violencia >= 3 && !p.alvo?.famoso) return true;
  if (c.codigo.includes('nao_rouba_trabalhador') && (p.nome.includes('pedestre') || p.nome.includes('aposentado') || p.nome.includes('vizinho'))) return true;
  if (c.codigo.includes('nao_toca_familia') && (k.id === 'sequestrador' || p.nome.includes('filho'))) return true;
  return false;
}

/** O que cada dia muda: o dinheiro, o risco, a atenção da polícia. */
function diaMult55(dia?: Dia40): { paga: number; risco: number; calor: number } {
  return dia === 'madrugada' ? { paga: 0.95, risco: 0.85, calor: 0.85 } : dia === 'feriado' ? { paga: 1, risco: 0.92, calor: 1.1 } : dia === 'comercial' ? { paga: 1.12, risco: 1.12, calor: 1.2 } : { paga: 1, risco: 1, calor: 1 };
}
/** VIDA 55: o que fica com você se der certo (o dia, o cuidado, a divisão) — a mesma conta na tela e no pagamento. */
export function suaParte55(p: Proposta40, plano: Plano40, equipe: number, dia?: Dia40, partilha?: Partilha40): number {
  const fatia = equipe ? (partilha === 'maior' ? 1 + equipe * 0.12 : 1 + equipe * 0.25) : 1;
  return Math.round(p.paga * diaMult55(dia).paga * (plano === 'rapido' ? 1 : 0.92) / fatia);
}

function trabalho(v: Vida, c: Crime40, id: string, plano: Plano40, confronto: boolean, comEquipe: boolean, equipeIds?: string[], dia?: Dia40, partilha?: Partilha40): string {
  const p = c.propostas.find(x => x.id === id)!;
  const ca = c.carreiras[p.carreira]!;
  const k = carreira40(p.carreira)!;
  c.propostas = c.propostas.filter(x => x.id !== id);
  const r = rngDe(v.id, 'crime40:trabalho', id, v.t);
  const env = v.caminhos.envolvimento;
  // A equipe: gente com nome. VIDA 40.4: escolhida a dedo no grande trabalho; sem escolha, quem está ativo (e, sem ninguém, alguém que se arruma).
  const ps = garantirParceiros(v, c);
  if (comEquipe && !equipeIds?.length && !parceirosAtivos40(v).length) novoParceiro(v, c, p.carreira, r);
  const equipe = comEquipe ? (equipeIds?.length ? equipeIds : parceirosAtivos40(v).map(x => x.id)).filter(x => ps[x]?.estado === 'ativo' && v.pessoas[x]?.vivo !== false).slice(0, limiteDaEquipe40(v)) : [];
  const competencia = equipe.length ? equipe.reduce((s, x) => s + ps[x].competencia, 0) / equipe.length : 0;
  const diaMult = diaMult55(dia);
  // VIDA 40 · equipamentos: a arma dá um pouco mais de chance no trabalho violento (e mais gravidade quando dá errado).
  const armado = k.violenta && (temEquip40(v, 'arma_ilegal') || temArmaLegal40(v));
  const chance = clamp((armado ? 0.04 : 0) + 0.7 + ca.degrau * 0.05 + ca.rep / 500 + (plano === 'cuidadoso' ? 0.1 : 0) + (equipe.length ? 0.04 + (competencia - 45) / 600 : 0) + (p.investigada ? 0.06 : 0) - p.risco * diaMult.risco * 0.55 - c.calor / 400 - (p.grande ? 0.05 : 0), 0.12, 0.93);
  const quebra = quebraOCodigo(c, p, k);
  const calorDoTrabalho = Math.round(p.risco * 34 * diaMult.calor * (plano === 'cuidadoso' ? 0.65 : 1) * (p.alvo?.famoso ? 1.8 : 1) * (temEquip40(v, 'radio') ? 0.85 : 1) * (temEquip40(v, 'descartavel') ? 0.8 : 1));
  c.calor = clamp(c.calor + calorDoTrabalho);
  if (env) env.exposicao = clamp(env.exposicao + Math.round(calorDoTrabalho * 0.6));
  ca.trabalhos++;
  if (quebra) { v.mente.estresse = clamp(v.mente.estresse + 10); v.mente.felicidade = clamp(v.mente.felicidade - 5); }
  const ok = r.chance(chance);
  const alvoTxt = p.alvo ? ` (${p.alvo.nome}${p.alvo.quem ? `, ${p.alvo.quem}` : ''})` : '';
  if (ok) {
    // A partilha: com a equipe, cada um leva a sua parte (a maior para você custa lealdade).
    let ganho = suaParte55(p, plano, equipe.length, dia, partilha);
    const extras: string[] = [];
    for (const x of equipe) {
      const pa = ps[x];
      pa.trabalhos++; pa.competencia = clamp(pa.competencia + 2);
      pa.lealdade = clamp(pa.lealdade + (partilha === 'maior' ? -10 : 3));
    }
    // Quem se sentiu passado para trás pode passar você para trás na hora de dividir.
    const traidor = partilha === 'maior' ? equipe.find(x => ps[x].lealdade < 35 && r.chance(0.3)) : undefined;
    if (traidor) {
      ganho = Math.round(ganho * 0.55);
      ps[traidor].estado = 'traiu'; ps[traidor].quando = v.t;
      c.equipe = c.equipe.filter(x => x !== traidor);
      c.inimigos.push({ pessoaId: traidor, motivo: 'a partilha do trabalho', desde: v.t, raiva: 55 });
      extras.push(`${v.pessoas[traidor]?.nome ?? 'Um parceiro'} sumiu com parte do dinheiro antes da divisão.`);
    }
    if (ganho > 0) { movimentoPorFora(v, 'ocasional', ganho); if (env) env.ganhos += ganho; (c.ganhos55 ??= []).push({ t: v.t, valor: ganho }); if (c.ganhos55.length > 12) c.ganhos55.shift(); }
    ca.rep = clamp(ca.rep + (p.grande ? 10 : 5) + (quebra ? -3 : 0));
    c.medo = clamp(c.medo + p.violencia * 3);
    const partes: string[] = [`${p.nome}${alvoTxt}: deu certo.${ganho ? ` ${fmt(ganho)} na sua parte.` : ''}`];
    if (p.violencia >= 3 && (k.id === 'matador' || k.id === 'sequestrador')) partes.push(...consequenciaDoAlvo(v, c, p, k, r));
    if (p.violencia >= 2 && k.id !== 'matador') v.mente.estresse = clamp(v.mente.estresse + 3);
    if (quebra) partes.push('Você quebrou a própria regra. Ninguém viu; você viu.');
    if (p.real) partes.push(desfechoReal(v, c, true));
    partes.push(...extras);
    anotar(c, v.t, partes.join(' '), p.carreira, p.violencia >= 3 || p.grande);
    if (p.grande || p.violencia >= 3) escrever(v, { texto: partes[0], relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
    subir(v, c, ca, k);
    return partes.join(' ');
  }
  // Deu errado: a fuga, o ferimento, o flagrante — e, rara, a morte.
  ca.rep = clamp(ca.rep - 3);
  const violento = k.violenta && (confronto || p.violencia >= 2);
  const roll = r.next();
  const colete = temEquip40(v, 'colete') || temEquip40(v, 'colete_ilegal');
  const morte = violento && p.violencia >= 2 && roll < (confronto ? 0.035 : 0.015) * (plano === 'rapido' ? 1.4 : 1) * (p.grande ? 1.5 : 1) * (colete ? 0.5 : 1) * (armado ? 1.2 : 1);
  if (morte && env) {
    env.morteNoCrime = { t: v.t, causa: `morto em ${p.nome}` };
    anotar(c, v.t, `${p.nome}: não voltou.`, p.carreira, true);
    return `${p.nome}${alvoTxt}: deu tudo errado. Houve confronto — e você não saiu dele.`;
  }
  // O flagrante é a exceção: quem planeja com cuidado quase sempre escapa na hora (a investigação vem depois, pela exposição).
  const flagrante = roll < 0.07 * (plano === 'rapido' ? 1.6 : 0.8) + p.risco * 0.08;
  if (flagrante) {
    const rr = rngDe(v.id, 'crime40:flagrante', id);
    if (idade(v) >= 18) prender(v, v.t + rr.int(4, 10), 'fechado', 'preventiva');
    abrirProcesso(v, rr, k.categoria);
    // O parceiro preso pode falar.
    if (equipe.length) {
      const preso = equipe[0];
      ps[preso].estado = 'preso'; ps[preso].quando = v.t;
      // Quem é fiel segura; quem não é, fala.
      if (rr.chance(ps[preso].lealdade < 40 ? 0.5 : 0.15)) { c.calor = clamp(c.calor + 15); ps[preso].estado = 'traiu'; c.inimigos.push({ pessoaId: preso, motivo: 'ter sido entregue por você (é o que ele conta)', desde: v.t, raiva: 30 }); anotar(c, v.t, `${v.pessoas[preso]?.nome ?? 'O parceiro'} falou na delegacia.`, p.carreira, true); }
      else anotar(c, v.t, `${v.pessoas[preso]?.nome ?? 'O parceiro'} foi preso junto — e não abriu a boca.`, p.carreira, true);
    }
    const texto = k.id === 'militante'
      ? `${p.nome}: a repressão chegou antes. Preso pelo regime. Os dias nos porões, com interrogatório e tortura, ficam com você para sempre.`
      : `${p.nome}${alvoTxt}: flagrante. A viatura chegou antes da fuga. Preso, processo aberto.${temEquip40(v, 'arma_ilegal') ? ' A arma sem registro virou mais uma acusação.' : ''}`;
    if (temEquip40(v, 'arma_ilegal')) { delete v.equip40!.arma_ilegal; c.calor = clamp(c.calor + 10); }
    if (k.id === 'militante') { v.mente.estresse = clamp(v.mente.estresse + 25); v.mente.felicidade = clamp(v.mente.felicidade - 15); }
    if (p.real) desfechoReal(v, c, false);
    anotar(c, v.t, texto, p.carreira, true);
    escrever(v, { texto, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
    return texto;
  }
  if (violento && roll < 0.6) {
    const lesao = machucarNaBriga(v, r, p.violencia >= 3 ? 3 : 2);
    c.medo = clamp(c.medo + 8);
    if (p.real) desfechoReal(v, c, false);
    const texto = `${p.nome}${alvoTxt}: deu errado.${lesao ? ' Você saiu ferido — e um hospital faz perguntas.' : ' Fugiu com o coração na boca.'}`;
    anotar(c, v.t, texto, p.carreira);
    return texto;
  }
  // A dívida: o prejuízo de quem adiantou (a carga perdida, a encomenda não entregue).
  if (k.id === 'traficante' || k.id === 'contrabandista' || k.id === 'contrabando_bebida') {
    const valor = r10(p.paga * 0.4);
    c.dividas.push({ credor: k.id === 'traficante' ? 'o fornecedor' : 'quem adiantou a carga', valor, prazo: v.t + 6, motivo: `a carga perdida em ${p.nome}` });
    const texto = `${p.nome}: a carga se perdeu. Agora você deve ${fmt(valor)} — e no crime dívida se paga.`;
    anotar(c, v.t, texto, p.carreira);
    return texto;
  }
  if (p.real) desfechoReal(v, c, false);
  const texto = `${p.nome}${alvoTxt}: não deu. Você voltou sem nada — e mais conhecido do que gostaria.`;
  anotar(c, v.t, texto, p.carreira);
  return texto;
}

/** O que acontece com o alvo (matador, sequestro): a pessoa existe no mundo, e quem ficou lembra. */
function consequenciaDoAlvo(v: Vida, c: Crime40, p: Proposta40, k: Carreira40, r: Rng): string[] {
  const out: string[] = [];
  if (k.id === 'matador') {
    v.mente.estresse = clamp(v.mente.estresse + 8);
    v.mente.felicidade = clamp(v.mente.felicidade - 4);
    v.fatos['crime40:pesadelos'] = v.t;
    if (p.alvo?.id && v.pessoas[p.alvo.id]) {
      const pe = v.pessoas[p.alvo.id];
      pe.vivo = false; pe.tMorte = v.t; pe.causaMorte = 'assassinado'; encerrarLacosDoMorto(v, pe);
      out.push(`${pe.nome} não vai mais aparecer na sua vida. Você vai lembrar disso.`);
    } else out.push('O depois é o que fica: o noticiário, o silêncio, o sono que não vem.');
    if (p.alvo?.famoso) {
      c.calor = clamp(c.calor + 20);
      const f = v.fama30?.figuras.find(x => x.id === p.alvo!.figura);
      if (f) { f.fora = anoV(v); f.fatos.push({ ano: anoV(v), texto: 'Foi assassinado; o país parou para o enterro.', tom: 'ruim' }); }
      out.push('O caso virou manchete no país inteiro; a polícia montou uma força-tarefa.');
    }
  } else out.push('A família pagou o resgate. O refém voltou para casa — e para a delegacia, para contar tudo o que viu.');
  // Quem ficou: um filho, um irmão — lembra e um dia procura.
  if (r.chance(0.5)) {
    const parente = criarPessoa(v, r, { idade: r.int(16, 40), municipioId: v.moradia.municipioId, ocupacao: 'família de quem você atingiu' });
    vincular(v, parente, { origem: 'apresentado', proximidade: 0, estagio: 'rival' });
    c.inimigos.push({ pessoaId: parente.id, motivo: `o que aconteceu com ${p.alvo?.nome ?? 'alguém da família'}`, desde: v.t, raiva: 60 + r.int(0, 30) });
  }
  return out;
}

/** O acontecimento real e o desfecho desta vida (o histórico mostra a diferença). */
function desfechoReal(v: Vida, c: Crime40, ok: boolean): string {
  const desfecho = ok ? 'Na sua vida, a ação deu certo e os presos foram trocados — você estava lá.' : 'Na sua vida, a ação fracassou: o grupo caiu e os presos não foram trocados.';
  (c.historia ??= []).push({ t: v.t, titulo: SEQUESTRO_DO_EMBAIXADOR40.titulo, desfecho, real: SEQUESTRO_DO_EMBAIXADOR40.real });
  return `${desfecho} ${SEQUESTRO_DO_EMBAIXADOR40.real}`;
}

function subir(v: Vida, c: Crime40, ca: CarreiraAtiva40, k: Carreira40): void {
  const prox = ca.degrau + 1;
  if (prox > 3 || ca.rep < LIMIAR_REP40[prox] || ca.trabalhos < LIMIAR_TRAB40[prox] || (v.t - ca.desde) / 12 < ANOS_NO_CRIME40[prox]) return;
  ca.degrau = prox;
  const texto = `No meio, passou a ser ${k.degraus[prox]}${ca.org ? ` na ${ca.org}` : ''}.`;
  anotar(c, v.t, texto, ca.id, prox >= 2);
  escrever(v, { texto, relevancia: prox >= 2 ? 'biografia' : 'cotidiano', tema: 'escolha' });
}

/** VIDA 55: o que falta para o próximo degrau (a conta é a de `subir`), dito na tela. */
export function faltaNoCrime55(v: Vida, ca: CarreiraAtiva40): { nome: string; falta: string } | undefined {
  const prox = ca.degrau + 1;
  if (prox > 3) return undefined;
  const anos = Math.ceil(ANOS_NO_CRIME40[prox] - (v.t - ca.desde) / 12), trab = LIMIAR_TRAB40[prox] - ca.trabalhos, rep = Math.ceil(LIMIAR_REP40[prox] - ca.rep);
  const partes = [rep > 0 ? `${rep} de nome no meio` : '', trab > 0 ? `${trab} ${trab === 1 ? 'trabalho que dê' : 'trabalhos que deem'} certo` : '', anos > 0 ? `${anos} ${anos === 1 ? 'ano' : 'anos'} de casa` : ''].filter(Boolean);
  return { nome: carreira40(ca.id)!.degraus[prox], falta: partes.length ? `falta ${partes.join(', ')}` : 'pronto: o próximo trabalho que der certo leva você lá' };
}

/* ------------------------------------------------------------------ VIDA 55 · o trabalho grande que você monta, e o X9 */

/** Item 122: no último degrau, quem chama é você. Os trabalhos grandes do ofício voltam, um por ano, e custam para montar. */
export function montagem55(v: Vida): { carreira: CarreiraId40; nomes: string[]; custo: number } | undefined {
  const ca = Object.values(v.crime40?.carreiras ?? {}).find(x => x && x.degrau >= 3);
  if (!ca) return undefined;
  const k = carreira40(ca.id)!;
  const a = anoV(v), grandes = trabalhosDoAno40(k, 3, a).filter(t => t.grande && t.alvo !== 'famoso' && t.alvo !== 'conhecido');
  if (!grandes.length) return undefined;
  return { carreira: ca.id, nomes: grandes.map(t => t.nome), custo: r10(Math.max(2000, ...grandes.map(t => t.paga * 0.04)) * custo(v)) };
}
/** Quantas vezes você já fez este trabalho nos últimos dez anos: a polícia também lembra. */
const vezesFeito55 = (c: Crime40, v: Vida, nome: string) => c.ficha.filter(f => v.t - f.t <= 120 && f.texto.startsWith(nome)).length;
function montar55(v: Vida, c: Crime40, id: CarreiraId40, nome: string): string {
  const x = montagem55(v)!, k = carreira40(id)!, a = anoV(v);
  const t = trabalhosDoAno40(k, 3, a).find(y => y.nome === nome)!;
  const r = rngDe(v.id, 'crime55:montar', id, nome, a);
  const vezes = vezesFeito55(c, v, nome);
  pagarPorFora(v, 'custos', x.custo);
  v.fatos['crime55:montou'] = a;
  const onde = ondeDoTrabalho(v, t, r), alvo = alvoDe(v, k, t.alvo, r);
  c.propostas.push({ id: `montado-${id}-${a}`, carreira: id, nome, paga: r10(t.paga * custo(v) * (0.9 + r.next() * 0.35)), risco: Math.min(0.85, t.risco + vezes * 0.07), violencia: t.violencia, grande: true, ...(onde ? { onde } : {}), ...(alvo ? { alvo } : {}), ano: a });
  c.calor = clamp(c.calor + 4);
  return `Você chamou as pessoas e pagou o que precisava ser pago antes (${fmt(x.custo)}). O trabalho está de pé, para planejar em etapas.${vezes ? ' A polícia já viu você fazer isso: o risco é maior.' : ''}`;
}

/** Item 33: quem está descontente, com a polícia em cima, pode passar a falar. Você não sabe quem; vê o que acontece. */
function vazamentoDoAno55(v: Vida, c: Crime40): void {
  const a = anoV(v), r = rngDe(v.id, 'crime55:x9', a);
  const ativos = parceirosAtivos40(v).map(p => c.parceiros![p.id]).filter(Boolean);
  const falando = ativos.find(p => p.fala !== undefined);
  if (!falando) {
    if (c.vazamento55) delete c.vazamento55;
    if (!Object.keys(c.carreiras).length) return;
    const cand = ativos.filter(p => p.lealdade < 45 && v.t - p.desde >= 12).sort((x, y) => x.lealdade - y.lealdade)[0];
    if (!cand || !r.chance(0.12 + c.calor / 250 + (45 - cand.lealdade) / 200)) return;
    cand.fala = v.t;
    c.vazamento55 = { desde: v.t, sinais: 1, acusados: [] };
    c.calor = clamp(c.calor + 10);
    const texto = r.pick(['A polícia chegou antes num lugar que só a sua equipe conhecia.', 'O carro da polícia estava na esquina certa, na hora certa. Alguém contou.', 'Perguntaram por você num bar, com um detalhe que só gente sua sabia.']);
    anotar(c, v.t, texto, undefined, true);
    escrever(v, { texto: `${texto} Tem um X9 perto de você.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
    return;
  }
  const z = (c.vazamento55 ??= { desde: falando.fala!, sinais: 1, acusados: [] });
  z.sinais++;
  c.calor = clamp(c.calor + 12);
  const env = v.caminhos.envolvimento;
  if (env) env.exposicao = clamp(env.exposicao + 12);
  const nome = v.pessoas[falando.id]?.nome ?? 'Alguém';
  if (z.sinais >= 3) {
    falando.estado = 'traiu'; falando.quando = v.t;
    c.equipe = c.equipe.filter(x => x !== falando.id);
    if (env && !v.justica?.processo) abrirProcesso(v, r, carreira40(Object.keys(c.carreiras)[0] ?? 'ladrao')!.categoria);
    delete c.vazamento55;
    anotar(c, v.t, `O X9 era ${nome}: anos de conversa estão nos autos.`, undefined, true);
    escrever(v, { texto: `O X9 era ${nome}. Você leu o nome no processo, no fim de uma folha, embaixo de tudo o que vocês fizeram juntos.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
  } else escrever(v, { texto: r.pick(['Mais uma vez, a polícia sabia antes. O X9 continua na sua equipe.', 'Outro serviço queimado na véspera. Alguém da equipe segue falando.']), relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
}
/** Pôr alguém contra a parede: se era, sai e vira inimigo; se não era, a confiança da equipe inteira cai. */
function acusar55(v: Vida, c: Crime40, id: string): string {
  const pa = garantirParceiros(v, c)[id], nome = v.pessoas[id].nome;
  v.fatos['crime55:x9'] = anoV(v);
  if (pa.fala !== undefined) {
    pa.estado = 'traiu'; pa.quando = v.t;
    c.equipe = c.equipe.filter(x => x !== id);
    c.inimigos.push({ pessoaId: id, motivo: 'ter sido descoberto', desde: v.t, raiva: 50 });
    c.calor = clamp(c.calor - 10);
    delete c.vazamento55;
    anotar(c, v.t, `Descobriu o X9: era ${nome}.`, undefined, true);
    escrever(v, { texto: `Você descobriu o X9: era ${nome}. Foi embora da cidade na mesma semana, e o que já contou não volta.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
    return `${nome} demorou para responder, e a demora respondeu. Saiu da equipe e da cidade. A polícia perdeu o ouvido que tinha, e você ganhou um inimigo.`;
  }
  c.vazamento55!.acusados.push(id);
  for (const p of parceirosAtivos40(v)) { const x = c.parceiros![p.id]; x.lealdade = clamp(x.lealdade - (p.id === id ? 25 : 6)); }
  anotar(c, v.t, `Acusou ${nome} de ser X9. Não era.`);
  return `${nome} não era. Ouviu a acusação até o fim e saiu sem bater a porta. A equipe ficou sabendo — e quem fala de verdade continua ali.`;
}

/* ------------------------------------------------------------------ o ano */

export function anoDoCrime40(v: Vida): void {
  renomearOrganizacoes40(v);
  // VIDA 40.4: quem tinha as frentes antigas do Submundo (e ainda nenhuma carreira) passa a ter as carreiras com nome.
  if (!v.crime40?.migrou && !Object.keys(v.crime40?.carreiras ?? {}).length && frentesAntigas40(v).length) migrar(v, garantir(v));
  const c = v.crime40;
  if (!c) return;
  const a = anoV(v);
  const ativo = Object.keys(c.carreiras).length > 0;
  c.calor = clamp(c.calor - (ativo ? 12 : 25));
  c.medo = clamp(c.medo - (ativo ? 5 : 12) + c.inimigos.length * 2);
  // O medo vai para a cabeça e para casa.
  if (c.medo >= 45) {
    v.mente.estresse = clamp(v.mente.estresse + Math.round(c.medo / 12));
    for (const p of moraCom(v)) { const vin = v.vinculos[p.id]; if (vin) vin.tensao = clamp(vin.tensao + 4); }
    if (c.medo >= 70 && rngDe(v.id, 'crime40:paranoia', a).chance(0.5)) escrever(v, { texto: 'Dormir com a luz acesa, trocar de caminho todo dia, desconfiar de quem sempre foi amigo: o medo virou rotina.', relevancia: 'cotidiano', tema: 'saude', tom: 'ruim' });
  }
  // Os inimigos: a raiva não passa sozinha; às vezes vira ação.
  for (const ini of [...c.inimigos]) {
    const pe = v.pessoas[ini.pessoaId];
    if (!pe || pe.vivo === false) { c.inimigos = c.inimigos.filter(x => x !== ini); continue; }
    const r = rngDe(v.id, 'crime40:vinganca', ini.pessoaId, a);
    if (!r.chance(ini.raiva / 500)) { ini.raiva = clamp(ini.raiva - 3); continue; }
    const fam = moraCom(v).filter(x => !x.especie);
    // Câmeras e alarme afastam o recado na porta; o carro blindado, o ataque na rua.
    if (temEquip40(v, 'cameras') && r.chance(0.5)) { ini.raiva = clamp(ini.raiva - 5); continue; }
    if (fam.length && r.chance(0.4)) {
      for (const f of fam) { const vin = v.vinculos[f.id]; if (vin) vin.tensao = clamp(vin.tensao + 10); }
      escrever(v, { texto: `${pe.nome} deixou um recado na porta de casa, por ${ini.motivo}. A família ficou sabendo de coisas que não sabia.`, relevancia: 'biografia', tema: 'familia', tom: 'ruim' });
      c.medo = clamp(c.medo + 12);
    } else {
      if (temEquip40(v, 'blindado') && r.chance(0.4)) { escrever(v, { texto: `${pe.nome} esperou na saída de casa. A blindagem do carro segurou.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' }); c.medo = clamp(c.medo + 10); continue; }
      machucarNaBriga(v, r, 2);
      escrever(v, { texto: `${pe.nome} veio cobrar ${ini.motivo}. Você saiu machucado — e vivo.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
      c.medo = clamp(c.medo + 15);
      ini.raiva = clamp(ini.raiva - 20);
    }
  }
  // VIDA 40.4 · a equipe envelhece com você: a lealdade esfria sem agrado; o calor prende; o preso fiel volta, o outro fala.
  for (const pa of Object.values(garantirParceiros(v, c))) {
    const pe = v.pessoas[pa.id];
    if (!pe) continue;
    if (pe.vivo === false && pa.estado !== 'morto') { pa.estado = 'morto'; pa.quando = v.t; continue; }
    const r = rngDe(v.id, 'crime40:parceiro', pa.id, a);
    if (pa.estado === 'preso') {
      if (pa.quando !== undefined && v.t - pa.quando >= 24 && r.chance(0.5)) { pa.estado = 'ativo'; pa.lealdade = clamp(pa.lealdade + (v.fatos[`crime40:visita:${pa.id}`] ? 10 : -15)); escrever(v, { texto: `${pe.nome} saiu da cadeia e voltou a procurar você.`, relevancia: 'cotidiano', tema: 'escolha' }); }
      else if (pa.lealdade < 30 && r.chance(0.35)) { pa.estado = 'traiu'; c.calor = clamp(c.calor + 18); anotar(c, v.t, `${pe.nome}, preso e esquecido, fez acordo com a polícia e contou o que sabia.`, undefined, true); escrever(v, { texto: `${pe.nome}, preso e sem visita, fez acordo com a polícia. O seu nome estava no depoimento.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' }); }
      else pa.lealdade = clamp(pa.lealdade - 8);
      continue;
    }
    if (pa.estado !== 'ativo') continue;
    pa.lealdade = clamp(pa.lealdade - (v.fatos[`crime40:agrado:${pa.id}`] === a ? 0 : 4));
    if (!ativo) continue;
    const violenta = Object.values(c.carreiras).some(x => x && carreira40(x.id)?.violenta);
    if (r.chance(c.calor / 450)) { pa.estado = 'preso'; pa.quando = v.t; c.equipe = c.equipe.filter(x => x !== pa.id); escrever(v, { texto: `${pe.nome}, da sua equipe, foi preso numa operação. Agora é esperar para saber se fala.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' }); anotar(c, v.t, `${pe.nome} foi preso numa operação.`, undefined, true); }
    else if (violenta && r.chance(0.012)) { pe.vivo = false; pe.tMorte = v.t; pe.causaMorte = 'morto no crime'; encerrarLacosDoMorto(v, pe); pa.estado = 'morto'; pa.quando = v.t; c.equipe = c.equipe.filter(x => x !== pa.id); c.medo = clamp(c.medo + 12); escrever(v, { texto: `${pe.nome}, da sua equipe, morreu numa troca de tiros com rivais. O enterro foi de manhã cedo, com pouca gente.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' }); anotar(c, v.t, `${pe.nome} morreu.`, undefined, true); }
  }
  vazamentoDoAno55(v, c);
  // As dívidas: o prazo passa, a cobrança vem.
  for (const d of c.dividas) {
    if (v.t < d.prazo) continue;
    d.cobrada = (d.cobrada ?? 0) + 1;
    d.valor = r10(d.valor * 1.3);
    d.prazo = v.t + 6;
    c.medo = clamp(c.medo + 10);
    if (d.cobrada >= 2) { machucarNaBriga(v, rngDe(v.id, 'crime40:cobranca', a, d.motivo), 2); escrever(v, { texto: `A cobrança de ${d.credor} veio do jeito que vem no crime.`, relevancia: 'biografia', tema: 'dinheiro', tom: 'ruim' }); }
    else escrever(v, { texto: `${d.credor.charAt(0).toUpperCase() + d.credor.slice(1)} mandou dizer: a dívida subiu para ${fmt(d.valor)}.`, relevancia: 'cotidiano', tema: 'dinheiro', tom: 'ruim' });
  }
  // A Lei da Anistia (28/8/1979): quem estava preso pela luta armada sai.
  if (a === 1979 && v.justica?.prisao && (c.carreiras.militante || c.parou?.militante)) { soltar(v, 'a Lei da Anistia'); escrever(v, { texto: 'A Lei da Anistia, em agosto de 1979: a porta da cela abriu. O país ia mudar devagar.', relevancia: 'marco', tema: 'escolha' }); }
  // A época que acabou: a carreira de época termina com ela.
  for (const ca of Object.values(c.carreiras)) {
    const k = ca && carreira40(ca.id);
    if (k?.epoca && a > k.epoca.ate) { parar(v, c, ca!.id); escrever(v, { texto: `O tempo de ${k.nome.toLowerCase()} acabou junto com a época.`, relevancia: 'biografia', tema: 'escolha' }); }
  }
  gerarPropostas(v, c);
}

/** VIDA 40: as organizações com os nomes antigos (que soavam de brincadeira) ganham nome crível, uma vez. */
export function renomearOrganizacoes40(v: Vida): void {
  const mundo = v.mundoCriminal?.orgs ?? {};
  const rels = v.caminhos.envolvimento?.organizacoes ?? [];
  for (const o of Object.values(mundo)) {
    if (!NOME_ANTIGO40.test(o.nome)) continue;
    const r = rngDe('org40', o.id);
    const pais = paisDaCidade(o.municipioId);
    const novo = nomeDeOrg40(o.estilo as EstiloOrg40, pais, xs => r.pick(xs), sortearSobrenome(r, pais));
    const antigo = o.nome;
    o.nome = novo;
    for (const rel of rels) if (rel.id === o.id) rel.nome = novo;
    if (rels.some(x => x.id === o.id)) escrever(v, { texto: `${antigo.charAt(0).toUpperCase() + antigo.slice(1)} passou a se chamar ${novo}.`, relevancia: 'cotidiano', tema: 'escolha' });
  }
  for (const rel of rels) {
    if (!NOME_ANTIGO40.test(rel.nome) || mundo[rel.id]) continue;
    const r = rngDe('org40', rel.id);
    const pais = paisDaCidade(v.moradia.municipioId);
    rel.nome = nomeDeOrg40(rel.especialidade === 'organizado' ? 'faccao' : rel.especialidade === 'contrabando' ? 'rede' : rel.especialidade === 'fraudes' ? 'circulo' : rel.especialidade === 'digital' ? 'coletivo' : 'turma', pais, xs => r.pick(xs), sortearSobrenome(r, pais));
  }
}

import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
registrarExtra38(['crime40'], disponibilidadeCrime40 as never, fazerCrime40 as never);
registrarGanchoDoAno39(v => anoDoCrime40(v));
