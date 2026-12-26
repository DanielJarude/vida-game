/**
 * VIDA 40 · item 3 — A TORCIDA ORGANIZADA DE VERDADE. Antes (VIDA 38), três botões: entrar (+2 de felicidade), ir ao jogo
 * (20% de "confusão", só texto) e sair. Agora:
 *
 *   O TIME       quem entra escolhe o clube: a organizada é a do time (o nome real do grupo quando ele já existe no ano;
 *                antes, a uniformizada sem nome próprio — `dados40/torcidas40`)
 *   A PROGRESSÃO integrante → ritmista da bateria → organizador de caravana → diretor → vice-presidente → presidente. Sobe-se
 *                com a reputação lá dentro (jogos, caravanas, a sede, o tempo); a presidência se disputa numa eleição
 *   A GENTE      amigos da torcida viram gente da vida (vínculos de verdade)
 *   O JOGO       o resultado do clube no campeonato (a tabela do país no ano) muda o humor de quem é da torcida
 *   O RISCO      confusão na saída: machucado (a lesão de sempre), detido e afastado do estádio; brigas dão nome lá dentro
 *                e problema fora
 *   A GESTÃO     o presidente decide, uma vez por ano, a prioridade (festa e mosaicos, ação social, pressão na diretoria,
 *                acordo de paz, provocar o rival, caixa) — e o ano faz o resto: caixa, sócios, humor, relação com a
 *                diretoria, punições, a disputa interna
 *   INTEGRAÇÃO   o atleta do clube sente a torcida; o dono do clube e o presidente da organizada mexem na mesma arquibancada
 *
 * Sorteios derivados (`rngDe`): nada aqui consome o acaso principal.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { economiaLocal, paisDaCidade } from '../dados/lugares';
import { artigoDoClube, clubesDaCidade, clubesDoPais, divisaoDoNivel, doClube, oClube } from '../dados/clubes';
import { anoDe } from '../tempo';
import { vereditoDePagar, pagar } from './dinheiro';
import { criarPessoa, vincular } from '../pessoas';
import { machucarNaBriga } from './lesoes';
import { divisaoDoClube, fecharTemporadasAte, tabelaDaUltimaTemporada, temporadaCorrente } from './ligas';
import { PRIMEIRA_ORGANIZADA40, TORCIDAS_REAIS40, nomeGenerico40, type TorcidaReal40 } from '../dados40/torcidas40';
import { contarBriga60, linhaDaBriga60 } from './briga60';

import { CARGOS40 } from '../dados40/cargosTorcida40';
import { naEstrada70 } from './estrada70';
export { CARGOS40 };
/** A reputação lá dentro para cada cargo (o presidente é eleito: a reputação só abre a candidatura). */
const LIMIAR = [0, 15, 32, 52, 70, 80];
export type Prioridade40 = 'festa' | 'social' | 'pressao' | 'paz' | 'rivalidade' | 'caixa';
export const PRIORIDADES40: Record<Prioridade40, { nome: string; sobre: string }> = {
  festa: { nome: 'Festa na arquibancada', sobre: 'Mosaicos, bandeirões e bateria nova: custa caixa, levanta o humor e o nome da torcida.' },
  social: { nome: 'Ação social', sobre: 'Campanha de doação e futebol no bairro: melhora a imagem e a conversa com a diretoria.' },
  pressao: { nome: 'Pressionar a diretoria', sobre: 'Faixas e protesto no CT: a torcida se sente ouvida; a diretoria, acuada.' },
  paz: { nome: 'Acordo de paz com o rival', sobre: 'Menos confusão e menos punição; parte da torcida acha fraqueza.' },
  rivalidade: { nome: 'Provocar o rival', sobre: 'O humor sobe e o nome cresce — e a chance de briga, punição e polícia também.' },
  caixa: { nome: 'Arrumar o caixa', sobre: 'Loja, camisas e mensalidade em dia: o caixa sobe, o humor esfria um pouco.' }
};

export interface Gestao40 {
  caixa: number;
  socios: number;
  /** 0..100: o humor da arquibancada. */
  humor: number;
  /** −100..100: a relação com a diretoria do clube. */
  diretoria: number;
  prioridade?: Prioridade40;
  /** O ano em que a prioridade foi escolhida (uma vez por ano). */
  anoDecidido?: number;
  desde: number;
}

export interface Torcida40 {
  clube: string;
  pais: string;
  /** O nome do grupo no ano em que se entrou (relido a cada ano: a uniformizada vira o grupo quando ele nasce). */
  nome: string;
  generica?: boolean;
  desde: number;
  cargo: number;
  tCargo: number;
  /** 0..100: o nome que se tem lá dentro. */
  reputacao: number;
  jogos: number;
  caravanas: number;
  brigas: number;
  amigos: string[];
  /** Afastado do estádio (decisão judicial ou do clube) até este mês. */
  banidoAte?: number;
  ano?: { ano: number; jogos: number; caravanas: number; sede: boolean; candidatou?: boolean };
  gestao?: Gestao40;
  saiu?: number;
  /** VIDA 40.3: quando trocou de organizada (dentro do mesmo clube). */
  trocouEm?: number;
  historico: { t: number; texto: string }[];
  /** VIDA 41: as alas, os rivais, os jogos, as marcas, a caravana em etapas, a campanha (v41/torcida). */
  t41?: import('../v41/torcida/torcida41').T41;
  /** VIDA 54: o que as ações deixaram no desenho (o mosaico, a faixa, o bandeirão, a bateria, a camisa, a quadra cheia...). */
  marcas54?: MarcaTorcida54[];
  /** VIDA 54: a sede (o que se fez em cada sala no ano), o samba e o peso na política do clube (v54/torcida). */
  t54?: import('../v54/torcida/torcida54').T54;
}

/**
 * VIDA 54 · as ações aparecem no mundo (manual, seção 9): cada ação que muda a torcida deixa uma marca no desenho, por um
 * tempo — o mosaico do clássico (o certo e o torto), a faixa nova no alambrado, o bandeirão, a bateria na frente, a camisa
 * nova colorindo a arquibancada, a quadra cheia, o mural da fachada, o carro do carnaval, a bancada no conselho do clube.
 */
export type TipoMarca54 = 'mosaico' | 'mosaico_torto' | 'faixa' | 'faixa_rival' | 'bandeirao' | 'festa' | 'bateria' | 'camisa' | 'quadra_cheia' | 'mural' | 'carro' | 'bancada' | 'protesto' | 'folhas';
export interface MarcaTorcida54 { tipo: TipoMarca54; t: number; texto?: string }
/** Quantos meses cada marca fica no desenho. */
export const DURACAO_MARCA54: Record<TipoMarca54, number> = { mosaico: 12, mosaico_torto: 8, faixa: 24, faixa_rival: 12, bandeirao: 36, festa: 6, bateria: 12, camisa: 24, quadra_cheia: 12, mural: 72, carro: 12, bancada: 36, protesto: 6, folhas: 12 };
export function marcarTorcida54(t: Torcida40, tipo: TipoMarca54, quando: number, texto?: string): void {
  const xs = (t.marcas54 ??= []);
  for (let i = xs.length - 1; i >= 0; i--) if (xs[i].tipo === tipo || (tipo.startsWith('mosaico') && xs[i].tipo.startsWith('mosaico'))) xs.splice(i, 1);
  xs.push({ tipo, t: quando, ...(texto ? { texto } : {}) });
  if (xs.length > 16) xs.splice(0, xs.length - 16);
}
/** As marcas que ainda estão no desenho agora. */
export const marcasVisiveis54 = (t: Torcida40, agora: number): MarcaTorcida54[] => (t.marcas54 ?? []).filter(m => agora - m.t < DURACAO_MARCA54[m.tipo]);
/** VIDA 41: o peso da campanha e das alas na eleição (preenchido por v41/torcida). */
export const GANCHOS_TORCIDA41: { eleicao?: (v: Vida, t: Torcida40) => number; candidatura?: (v: Vida) => Veredito | undefined } = {};

export type OpTorcida40 =
  | { o: 'torcida40'; acao: 'entrar'; clube: string; /** VIDA 40.3: qual das organizadas do clube (sem isto, a mais antiga). */ grupo?: string }
  | { o: 'torcida40'; acao: 'trocar'; grupo: string }
  | { o: 'torcida40'; acao: 'jogo' | 'caravana' | 'sede' | 'candidatar' | 'sair' }
  | { o: 'torcida40'; acao: 'gerir'; prioridade: Prioridade40 };

const anoCal = (v: Vida) => anoDe(v.t);
const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
const arred = (x: number) => Math.round(x / 10) * 10;
export const torcidaAtiva40 = (v: Vida): Torcida40 | undefined => (v.torcida40 && v.torcida40.saiu === undefined ? v.torcida40 : undefined);
export const nomeDoCargo40 = (t: Torcida40) => CARGOS40[t.cargo];
const nota = (t: Torcida40, texto: string, quando: number) => { t.historico.push({ t: quando, texto }); if (t.historico.length > 40) t.historico.splice(0, t.historico.length - 40); };

/** VIDA 40.3: as organizadas reais do clube que existem no ano (a mais antiga primeiro). */
export function gruposDoClube40(clube: string, pais: string, ano: number): TorcidaReal40[] {
  if (ano < PRIMEIRA_ORGANIZADA40) return [];
  return TORCIDAS_REAIS40.filter(x => x.clube === clube && x.pais === pais && ano >= x.desde && (x.ate === undefined || ano <= x.ate)).sort((a, b) => a.desde - b.desde);
}
export const dadosDoGrupo40 = (clube: string, nome: string) => TORCIDAS_REAIS40.find(x => x.clube === clube && x.nome === nome);

/** O grupo do clube neste ano: o real mais antigo (se já existe) ou a uniformizada sem nome. Antes de 1940, nenhum. */
export function grupoDoClube40(clube: string, pais: string, ano: number): { nome: string; generica: boolean } | undefined {
  if (ano < PRIMEIRA_ORGANIZADA40) return undefined;
  const real = gruposDoClube40(clube, pais, ano)[0];
  return real ? { nome: real.nome, generica: false } : { nome: nomeGenerico40(clube, pais, artigoDoClube(clube)), generica: true };
}

export interface OpcaoDeTorcida40 { clube: string; pais: string; nome: string; generica: boolean; desde?: number; porte?: TorcidaReal40['porte']; nota?: string; incerto?: boolean }

/**
 * Os clubes de que se pode entrar na organizada: os da cidade, os do país com grupo real e o clube em que se joga.
 * VIDA 40.3: uma opção por GRUPO (o Palmeiras tem a TUP, a Mancha Verde, a Savóia...); o clube sem grupo real no ano
 * tem a uniformizada sem nome.
 */
export function opcoesDeTorcida40(v: Vida): OpcaoDeTorcida40[] {
  const ano = anoCal(v);
  const pais = paisDaCidade(v.moradia.municipioId);
  const nomes = new Set<string>();
  for (const c of clubesDaCidade(v.moradia.municipioId)) nomes.add(c.nome);
  for (const x of TORCIDAS_REAIS40) if (x.pais === pais && ano >= x.desde && clubesDoPais(pais).some(c => c.nome === x.clube)) nomes.add(x.clube);
  const esp = v.caminhos.esporte;
  if (esp?.modalidade === 'futebol' && esp.clube && paisDaCidade(esp.municipioId) === pais) nomes.add(esp.clube);
  const out: OpcaoDeTorcida40[] = [];
  for (const clube of nomes) {
    if (ano < PRIMEIRA_ORGANIZADA40) continue;
    const gs = gruposDoClube40(clube, pais, ano);
    if (gs.length) for (const x of gs) out.push({ clube, pais, nome: x.nome, generica: false, desde: x.incerto ? undefined : x.desde, porte: x.porte, nota: x.nota, incerto: x.incerto });
    else out.push({ clube, pais, nome: nomeGenerico40(clube, pais, artigoDoClube(clube)), generica: true });
  }
  return out.sort((a, b) => Number(a.generica) - Number(b.generica) || a.clube.localeCompare(b.clube) || (a.desde ?? 3000) - (b.desde ?? 3000));
}

function anoDaTorcida(v: Vida, t: Torcida40) {
  const a = anoCal(v);
  if (!t.ano || t.ano.ano !== a) t.ano = { ano: a, jogos: 0, caravanas: 0, sede: false };
  return t.ano;
}

const precoJogo = (v: Vida) => arred(150 * custo(v));
const precoCaravana = (v: Vida) => arred(600 * custo(v));
const MENSALIDADE = 60;

export function disponibilidadeTorcida40(v: Vida, op: OpTorcida40): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const t = torcidaAtiva40(v);
  if (op.acao === 'entrar') {
    if (idade(v) < 14) return bloqueio('impossivel', 'A partir dos 14 anos.');
    if (t) return bloqueio('incompativel', `Você já é da ${t.nome}.`);
    if (anoCal(v) < PRIMEIRA_ORGANIZADA40) return bloqueio('impossivel', 'Ainda não existem torcidas organizadas.');
    if (!opcoesDeTorcida40(v).some(x => x.clube === op.clube && (!op.grupo || x.nome === op.grupo))) return bloqueio('impossivel', 'Essa torcida não tem gente aqui.');
    return vereditoDePagar(v, arred(MENSALIDADE * custo(v)), 'A carteirinha e a primeira mensalidade custam');
  }
  if (!t) return bloqueio('incompativel', 'Você não é de nenhuma torcida organizada.');
  const a = t.ano?.ano === anoCal(v) ? t.ano : undefined;
  switch (op.acao) {
    case 'sair': return PERMITIDO;
    case 'trocar': {
      if (op.grupo === t.nome) return bloqueio('incompativel', 'Você já é dela.');
      if (!gruposDoClube40(t.clube, t.pais, anoCal(v)).some(x => x.nome === op.grupo)) return bloqueio('impossivel', 'Esse grupo não existe neste ano.');
      if (t.cargo === 5) return bloqueio('incompativel', 'O presidente não troca de torcida: primeiro, deixe a presidência (saia).');
      if (t.trocouEm !== undefined && v.t - t.trocouEm < 24) return bloqueio('incompativel', 'Trocou há pouco: a arquibancada não esquece tão rápido.');
      return PERMITIDO;
    }
    case 'jogo':
      if (t.banidoAte !== undefined && v.t < t.banidoAte) return bloqueio('incompativel', 'Você está fora do estádio por decisão da Justiça.');
      if ((a?.jogos ?? 0) >= 12) return bloqueio('incompativel', 'Já foram muitos jogos este ano.');
      return vereditoDePagar(v, precoJogo(v), 'O ingresso custa');
    case 'caravana':
      // VIDA 40.4: do organizador de caravana em diante, a caravana se organiza (no que é do cargo), não se vai de passageiro.
      if (t.cargo >= 2) return bloqueio('incompativel', 'Quem organiza a caravana não vai de passageiro: organize a sua.');
      if (idade(v) < 16) return bloqueio('requisito', 'A caravana leva gente a partir dos 16.');
      if (t.banidoAte !== undefined && v.t < t.banidoAte) return bloqueio('incompativel', 'Você está fora do estádio por decisão da Justiça.');
      if ((a?.caravanas ?? 0) >= 4) return bloqueio('incompativel', 'Quatro caravanas por ano já é muita estrada.');
      return vereditoDePagar(v, precoCaravana(v), 'Ônibus, ingresso e comida custam');
    case 'sede':
      if (t.cargo >= 3) return bloqueio('incompativel', 'Na diretoria, o trabalho da sede é outro: está no que é do seu cargo.');
      return a?.sede ? bloqueio('incompativel', 'Você já ajudou na sede este ano.') : PERMITIDO;
    case 'candidatar':
      if (t.cargo === 5) return bloqueio('incompativel', 'Você já é o presidente.');
      if (t.cargo < 4) return bloqueio('requisito', 'A eleição é para quem já está na vice-presidência.');
      if (a?.candidatou) return bloqueio('incompativel', 'A eleição deste ano já passou.');
      { const g41 = GANCHOS_TORCIDA41.candidatura?.(v); if (g41) return g41; }
      return PERMITIDO;
    case 'gerir':
      if (t.cargo !== 5 || !t.gestao) return bloqueio('requisito', 'Só a presidência decide os rumos da torcida.');
      if (t.gestao.anoDecidido === anoCal(v)) return bloqueio('incompativel', 'A prioridade do ano já foi decidida.');
      return PERMITIDO;
  }
}

/** VIDA 55: o que falta para o próximo cargo (a conta é a do fim do ano), dito na tela. Null: já é o presidente. */
export function faltaNaTorcida55(v: Vida, t: Torcida40): { nome: string; falta: string } | null {
  const prox = t.cargo + 1;
  if (prox > 5) return null;
  if (prox === 5) return { nome: CARGOS40[5], falta: t.reputacao >= LIMIAR[5] ? 'disputar a eleição' : `falta ${Math.ceil(LIMIAR[5] - t.reputacao)} de nome lá dentro para disputar a eleição` };
  const porte = t.generica ? undefined : dadosDoGrupo40(t.clube, t.nome)?.porte;
  const pede = LIMIAR[prox] + (prox >= 2 ? (porte === 'pequena' ? -8 : porte === 'grande' ? 4 : 0) : 0);
  const rep = Math.ceil(pede - t.reputacao), meses = 12 - (v.t - t.tCargo);
  const partes = [rep > 0 ? `${rep} de nome lá dentro (${Math.round(t.reputacao)} de ${pede})` : '', meses > 0 ? 'um ano no cargo de agora' : ''].filter(Boolean);
  return { nome: CARGOS40[prox], falta: partes.length ? `falta ${partes.join(' e ')}` : 'pronto: a promoção sai na virada do ano' };
}

function novoAmigo(v: Vida, t: Torcida40, chave: string): string | undefined {
  const r = rngDe(v.id, 'torcida40:amigo', chave, v.t);
  const p = criarPessoa(v, r, { idade: clamp(idade(v) + r.int(-6, 10), 15, 70), municipioId: v.moradia.municipioId, ocupacao: 'da torcida' });
  vincular(v, p, { origem: 'apresentado', proximidade: 35 + r.int(0, 15), estagio: 'conhecido' });
  t.amigos.push(p.id);
  return p.nome;
}

/**
 * A confusão na saída: machuca, prende, afasta — e dá nome lá dentro. VIDA 60: contada como cena (`briga60`): como começou,
 * quantos eram, quem saiu por cima e por quê (sem rival conhecido, o outro lado é "um grupo de torcedores").
 */
export function confusaoNaTorcida40(v: Vida, t: Torcida40, intensa: boolean): string {
  const r = rngDe(v.id, 'torcida40:confusao', v.t, t.jogos + t.caravanas);
  t.brigas++;
  v.mente.estresse = clamp(v.mente.estresse + 5);
  const { briga, cena } = contarBriga60({
    tipo: intensa ? 'posto' : 'saida', socios: t.gestao?.socios ?? 800, porteDeles: 1, radicais: 40, odio: 40,
    preparo: clamp(0.4 + (v.fatos['torcida404:reuniao_pm'] === anoCal(v) ? 0.08 : 0), 0, 1), escolta: false,
    policia: intensa ? 0.15 : 0.75, ano: anoCal(v), presente: true, r
  });
  t.reputacao = clamp(t.reputacao + (briga.vencedor === 'nos' ? 4 : briga.vencedor === 'ninguem' ? 2 : 1));
  const lesao = machucarNaBriga(v, r, intensa ? 2 : 1);
  const detido = r.chance(intensa ? 0.18 : 0.08);
  const partes = [...cena];
  if (lesao) partes.push('Você voltou com as marcas da briga no corpo.');
  if (detido) {
    t.banidoAte = v.t + 12;
    partes.push('A polícia levou você para a delegacia; o juizado afastou você dos estádios por um ano.');
    escrever(v, { texto: `Detido numa briga de torcida, ${t.nome}. Um ano longe dos estádios.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
    nota(t, 'Detido numa briga; afastado do estádio por um ano.', v.t);
  }
  nota(t, linhaDaBriga60({ ...briga, ano: anoCal(v), texto: '' }), v.t);
  return partes.join(' ');
}

export function fazerTorcida40(v: Vida, op: OpTorcida40): string {
  const c = custo(v);
  if (op.acao === 'entrar') {
    const g = opcoesDeTorcida40(v).find(x => x.clube === op.clube && (!op.grupo || x.nome === op.grupo))!;
    pagar(v, arred(MENSALIDADE * c));
    const veterano = v.fatos['torcida:ativa'] !== undefined;
    const t: Torcida40 = { clube: g.clube, pais: g.pais, nome: g.nome, generica: g.generica || undefined, desde: v.t, cargo: 0, tCargo: v.t, reputacao: veterano ? 12 : 4, jogos: 0, caravanas: 0, brigas: 0, amigos: [], historico: [] };
    v.torcida40 = t;
    delete v.fatos['torcida:ativa'];
    const amigo = novoAmigo(v, t, 'entrada');
    v.mente.felicidade = clamp(v.mente.felicidade + 3);
    const outras = g.generica ? 0 : gruposDoClube40(g.clube, g.pais, anoCal(v)).length - 1;
    const texto = `Você entrou na ${g.nome}${g.generica ? '' : `, ${outras ? `uma das organizadas ${doClube(g.clube)}` : `a organizada ${doClube(g.clube)}`}`}: a carteirinha, a camisa da torcida e ${amigo ?? 'gente nova'} apresentando todo mundo na sede.${g.nota ? ` ${g.nota}` : ''}`;
    escrever(v, { texto, relevancia: 'biografia', tema: 'lazer', escolha: true });
    nota(t, `Entrou na ${g.nome}.`, v.t);
    return texto;
  }
  const t = torcidaAtiva40(v)!;
  const a = anoDaTorcida(v, t);
  switch (op.acao) {
    case 'trocar': {
      const antes = t.nome;
      const x = dadosDoGrupo40(t.clube, op.grupo)!;
      t.nome = x.nome; t.generica = undefined; t.trocouEm = v.t;
      // Quem troca de torcida recomeça perto do chão: o nome lá dentro é da casa velha.
      t.cargo = Math.min(t.cargo, 1); t.tCargo = v.t;
      t.reputacao = clamp(Math.round(t.reputacao * 0.45));
      v.mente.estresse = clamp(v.mente.estresse + 3);
      // Parte dos amigos fica na outra.
      const ficam = t.amigos.filter((_, i) => i % 2 === 0);
      const perdidos = t.amigos.length - ficam.length;
      t.amigos = ficam;
      nota(t, `Deixou a ${antes} pela ${x.nome}.`, v.t);
      const texto = `Você trocou a ${antes} pela ${x.nome}. Mesmo time, outra bandeira: na nova, começa de baixo${perdidos ? `; na velha, ${perdidos === 1 ? 'um amigo parou' : `${perdidos} amigos pararam`} de responder` : ''}.${x.nota ? ` ${x.nota}` : ''}`;
      escrever(v, { texto, relevancia: 'biografia', tema: 'escolha', escolha: true });
      return texto;
    }
    case 'sair': {
      t.saiu = v.t;
      if (t.cargo === 5) delete t.gestao;
      const texto = t.cargo >= 3 ? `Você deixou a ${t.nome} depois de chegar a ${nomeDoCargo40(t)}. Os amigos ficaram; o telefone tocou menos.` : `Você saiu da ${t.nome}. A camisa ficou no armário.`;
      escrever(v, { texto, relevancia: 'biografia', tema: 'escolha', escolha: true });
      return texto;
    }
    case 'jogo': {
      pagar(v, precoJogo(v));
      a.jogos++; t.jogos++;
      t.reputacao = clamp(t.reputacao + 2);
      v.mente.felicidade = clamp(v.mente.felicidade + 3);
      v.mente.estresse = clamp(v.mente.estresse - 2);
      const r = rngDe(v.id, 'torcida40:jogo', v.t, t.jogos);
      // VIDA 40.4: a reunião com a PM (do diretor) no ano diminui a confusão.
      const risco = 0.08 + (t.gestao?.prioridade === 'rivalidade' ? 0.08 : 0) - (t.gestao?.prioridade === 'paz' ? 0.04 : 0) - (v.fatos['torcida404:reuniao_pm'] === anoCal(v) ? 0.04 : 0);
      if (r.chance(risco)) return confusaoNaTorcida40(v, t, false);
      if (t.amigos.length < 6 && r.chance(0.15)) { const n = novoAmigo(v, t, `jogo${t.jogos}`); return `Noventa minutos de pé, cantando com a ${t.nome}. ${n} ficou do seu lado o jogo inteiro — e virou amigo.`; }
      return r.pick([`Noventa minutos de pé, cantando com a ${t.nome}.`, `A bateria não parou um minuto. Você saiu rouco e feliz.`, `O bandeirão subiu no gol e a arquibancada inteira tremeu.`]);
    }
    case 'caravana': {
      pagar(v, precoCaravana(v));
      a.caravanas++; t.caravanas++;
      t.reputacao = clamp(t.reputacao + 5);
      v.mente.felicidade = clamp(v.mente.felicidade + 4);
      v.mente.estresse = clamp(v.mente.estresse + 1);
      const r = rngDe(v.id, 'torcida40:caravana', v.t, t.caravanas);
      if (r.chance(0.14 + (t.gestao?.prioridade === 'rivalidade' ? 0.1 : 0) - (t.gestao?.prioridade === 'paz' ? 0.06 : 0) - (v.fatos['torcida404:reuniao_pm'] === anoCal(v) ? 0.05 : 0))) return confusaoNaTorcida40(v, t, true);
      const n = t.amigos.length < 8 && r.chance(0.4) ? novoAmigo(v, t, `caravana${t.caravanas}`) : undefined;
      nota(t, `Caravana para ver ${oClube(t.clube)} fora de casa.`, v.t);
      return `Doze horas de ônibus para ver ${oClube(t.clube)} fora de casa: o setor visitante pequeno, a voz enorme.${n ? ` Na estrada, ${n} dividiu o lanche e a história da vida.` : ''}`;
    }
    case 'sede': {
      a.sede = true;
      t.reputacao = clamp(t.reputacao + 4);
      v.mente.estresse = clamp(v.mente.estresse + 2);
      v.mente.felicidade = clamp(v.mente.felicidade + 1);
      return `Um fim de semana inteiro na sede pintando o bandeirão do próximo clássico. Quem manda reparou.`;
    }
    case 'candidatar': {
      a.candidatou = true;
      const r = rngDe(v.id, 'torcida40:eleicao', anoCal(v));
      // VIDA 40.4: a chapa montada no ano (do vice) ajuda na eleição.
      const chance = clamp(0.25 + (t.reputacao - 70) / 60 + t.amigos.length * 0.04 + (v.fatos['torcida404:chapa'] === anoCal(v) ? 0.15 : 0) + (GANCHOS_TORCIDA41.eleicao?.(v, t) ?? 0), 0.05, 0.92);
      if (r.chance(chance)) {
        t.cargo = 5; t.tCargo = v.t;
        const porte = dadosDoGrupo40(t.clube, t.nome)?.porte;
        const k = porte === 'grande' ? 4 : porte === 'pequena' ? 0.35 : 1;
        t.gestao = { caixa: arred(20000 * c * k), socios: Math.round((800 + r.int(0, 1200)) * k), humor: 55, diretoria: 0, desde: v.t };
        const texto = `Eleito presidente da ${t.nome}. A sede lotou na posse; a partir de agora, o que a torcida faz tem o seu nome.`;
        escrever(v, { texto, relevancia: 'biografia', tema: 'escolha', tom: 'bom', escolha: true });
        nota(t, 'Eleito presidente.', v.t);
        return texto;
      }
      t.reputacao = clamp(t.reputacao - 8);
      v.mente.estresse = clamp(v.mente.estresse + 4);
      nota(t, 'Perdeu a eleição para a presidência.', v.t);
      return `A chapa adversária ganhou a eleição da ${t.nome}. Na sede, metade passou a olhar você diferente.`;
    }
    case 'gerir': {
      const g = t.gestao!;
      g.prioridade = op.prioridade; g.anoDecidido = anoCal(v);
      const p = PRIORIDADES40[op.prioridade];
      return `Prioridade do ano: ${p.nome.toLowerCase()}. ${p.sobre}`;
    }
  }
  return '';
}

/** O ano da torcida: o campeonato do clube, a promoção, a gestão do presidente, as punições. */
export function anoDaTorcida40(v: Vida): void {
  const t = torcidaAtiva40(v);
  if (!t) return;
  const ano = anoCal(v);
  // O grupo pode nascer no meio da vida: a uniformizada vira o grupo real.
  // O grupo que se dissolveu (os Irriducibili, em 2020): quem era dele fica na torcida sem nome próprio.
  // VIDA 40.3: o grupo que acabou (ou trocou de nome) passa quem era dele para a sucessora, para outra do clube ou para a uniformizada.
  if (!t.generica) {
    const atual = dadosDoGrupo40(t.clube, t.nome);
    if (atual && atual.ate !== undefined && ano > atual.ate) {
      const vivos = gruposDoClube40(t.clube, t.pais, ano);
      const suc = vivos.find(x => x.nome === atual.sucessora);
      if (suc) { nota(t, `${t.nome} passou a se chamar ${suc.nome}.`, v.t); escrever(v, { texto: `A ${t.nome} virou ${suc.nome}: nome novo, a mesma gente na arquibancada.`, relevancia: 'biografia', tema: 'lazer' }); t.nome = suc.nome; }
      else {
        nota(t, `${t.nome} se dissolveu.`, v.t);
        escrever(v, { texto: `${t.nome} anunciou o fim do grupo. A arquibancada continua; o nome, não.`, relevancia: 'biografia', tema: 'lazer' });
        if (vivos[0]) t.nome = vivos[0].nome;
        else { t.nome = nomeGenerico40(t.clube, t.pais, artigoDoClube(t.clube)); t.generica = true; }
      }
    }
  }
  if (t.generica) { const g = grupoDoClube40(t.clube, t.pais, ano); if (g && !g.generica) { nota(t, `A torcida passou a se chamar ${g.nome}.`, v.t); escrever(v, { texto: `A organizada ${doClube(t.clube)} virou a ${g.nome}: nome novo, a mesma arquibancada.`, relevancia: 'cotidiano', tema: 'lazer' }); t.nome = g.nome; t.generica = undefined; } }
  const r = rngDe(v.id, 'torcida40:ano', ano);
  // A temporada do clube (a tabela do país no ano).
  let humorDoAno = 0;
  try {
    const temporada = temporadaCorrente(v);
    fecharTemporadasAte(v, t.pais, temporada);
    const nivel = divisaoDoClube(v, t.clube, t.pais);
    const tab = nivel >= 2 ? tabelaDaUltimaTemporada(v, t.pais, nivel) : undefined;
    const pos = tab ? tab.linhas.findIndex(l => l[0] === t.clube) + 1 : 0;
    if (tab && pos > 0) {
      const n = tab.linhas.length;
      const div = divisaoDoNivel(nivel, t.pais);
      if (pos === 1) { humorDoAno = 15; v.mente.felicidade = clamp(v.mente.felicidade + 6); escrever(v, { texto: `${oClube(t.clube).replace(/^./, x => x.toUpperCase())} campeão da ${div} de ${tab.ano}: a ${t.nome} fez a festa da sua vida na arquibancada.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom' }); nota(t, `Campeão da ${div} de ${tab.ano}.`, v.t); }
      else if (pos > n - 4) { humorDoAno = -15; v.mente.felicidade = clamp(v.mente.felicidade - 4); v.mente.estresse = clamp(v.mente.estresse + 3); escrever(v, { texto: `${oClube(t.clube).replace(/^./, x => x.toUpperCase())} terminou em ${pos}º na ${div} de ${tab.ano}. Na ${t.nome}, faixas de protesto e silêncio no ônibus.`, relevancia: 'cotidiano', tema: 'lazer', tom: 'ruim' }); }
      else humorDoAno = pos <= 4 ? 6 : 0;
    }
  } catch { /* clube fora do catálogo do país: sem tabela neste ano */ }
  // A promoção (até a vice-presidência; a presidência é eleita).
  const anos = (v.t - t.tCargo) / 12;
  // VIDA 40.3: na torcida pequena, todo mundo se conhece — sobe-se mais rápido; na grande, o caminho é mais longo.
  const porteDoGrupo = t.generica ? undefined : dadosDoGrupo40(t.clube, t.nome)?.porte;
  const folga = porteDoGrupo === 'pequena' ? -8 : porteDoGrupo === 'grande' ? 4 : 0;
  const longe = naEstrada70(v); // VIDA 71: de longe não se sobe de cargo nem se está na conversa
  if (!longe && t.cargo < 4 && t.reputacao >= LIMIAR[t.cargo + 1] + (t.cargo + 1 >= 2 ? folga : 0) && anos >= 1) {
    t.cargo++; t.tCargo = v.t;
    const texto = `Na ${t.nome}, você passou a ${nomeDoCargo40(t)}.`;
    escrever(v, { texto, relevancia: t.cargo >= 3 ? 'biografia' : 'cotidiano', tema: 'lazer', tom: 'bom' });
    nota(t, `Passou a ${nomeDoCargo40(t)}.`, v.t);
  }
  // VIDA 40.3: as outras organizadas do mesmo clube — a disputa pelo espaço atrás do gol, a aliança no clássico.
  const irmas = longe || t.generica ? [] : gruposDoClube40(t.clube, t.pais, ano).filter(x => x.nome !== t.nome);
  if (irmas.length && t.cargo >= 2) {
    const outra = irmas[r.int(0, irmas.length - 1)];
    const x = r.next();
    if (x < 0.12) {
      t.reputacao = clamp(t.reputacao + 3); v.mente.estresse = clamp(v.mente.estresse + 4);
      escrever(v, { texto: `A ${t.nome} e a ${outra.nome} disputaram o mesmo pedaço da arquibancada atrás do gol. Você esteve na conversa — e no empurra-empurra.`, relevancia: 'cotidiano', tema: 'lazer', tom: 'ruim' });
      nota(t, `Disputa de espaço com a ${outra.nome}.`, v.t);
    } else if (x < 0.22) {
      t.reputacao = clamp(t.reputacao + 2); v.mente.felicidade = clamp(v.mente.felicidade + 2);
      escrever(v, { texto: `No clássico, a ${t.nome} e a ${outra.nome} subiram um mosaico juntas. Por noventa minutos, ninguém lembrou das diferenças.`, relevancia: 'cotidiano', tema: 'lazer', tom: 'bom' });
      nota(t, `Mosaico em conjunto com a ${outra.nome}.`, v.t);
    }
  }
  // Quem só tem a carteirinha esfria.
  const a = t.ano?.ano === ano ? t.ano : undefined;
  const fezDoCargo = Object.keys(v.fatos).some(k => k.startsWith('torcida404:') && v.fatos[k] === ano && !k.endsWith('_desde'));
  if ((!a || (a.jogos === 0 && a.caravanas === 0 && !a.sede)) && !fezDoCargo) t.reputacao = Math.min(t.reputacao, Math.max(LIMIAR[t.cargo], t.reputacao - 3));
  // VIDA 55: a casa conta — um ano a mais de torcida, um ponto (antes, um ano parado tirava quatro, sem piso: ninguém passava de organizador).
  else t.reputacao = clamp(t.reputacao + 1);
  // O atleta do clube sente a torcida.
  const esp = v.caminhos.esporte;
  if (esp?.clube === t.clube && esp.modalidade === 'futebol') esp.reputacao = Math.round(clamp((esp.reputacao ?? 30) + 1));
  // A gestão do presidente.
  const g = t.gestao;
  if (t.cargo === 5 && g) {
    const p = g.prioridade;
    const c = custo(v);
    const entrada = Math.round(g.socios * MENSALIDADE * c * 12 * 0.6 / 10) * 10;
    const gasto = Math.round((p === 'festa' ? 90000 : 35000) * c / 10) * 10;
    g.caixa = Math.round(g.caixa + entrada * (p === 'caixa' ? 1.25 : 1) - gasto);
    g.humor = clamp(g.humor + humorDoAno * 0.6 + (p === 'festa' ? 10 : p === 'rivalidade' ? 8 : p === 'pressao' ? 5 : p === 'caixa' ? -6 : p === 'paz' ? -3 : 2));
    g.diretoria = clamp(g.diretoria + (p === 'social' ? 12 : p === 'pressao' ? -18 : p === 'paz' ? 6 : p === 'rivalidade' ? -8 : 0), -100, 100);
    g.socios = Math.max(150, Math.round(g.socios * (1 + (g.humor - 50) / 250 + (p === 'festa' ? 0.05 : 0))));
    t.reputacao = clamp(t.reputacao + (g.humor >= 60 ? 2 : g.humor < 35 ? -4 : 0));
    // O dono do mesmo clube sente a arquibancada.
    const dono = v.clube20;
    if (dono && dono.nome === t.clube) dono.torcida = clamp(dono.torcida + (p === 'pressao' ? -3 : p === 'festa' || p === 'social' ? 2 : 0));
    // Punição: briga generalizada com a prioridade de provocar o rival.
    // VIDA 40.4: o cadastro dos integrantes e o termo com o Ministério Público diminuem a punição.
    const menos = (v.fatos['torcida404:cadastro'] === ano ? 0.5 : 1) * (v.fatos['torcida404:ministerio'] === ano ? 0.7 : 1);
    if (r.chance((p === 'rivalidade' ? 0.3 : p === 'paz' ? 0.03 : 0.08) * menos)) {
      g.humor = clamp(g.humor - 8); g.caixa -= Math.round(15000 * c);
      v.mente.estresse = clamp(v.mente.estresse + 8);
      const texto = `Depois de uma briga entre torcidas, o Ministério Público pediu, e a Justiça proibiu a ${t.nome} de entrar com faixas e bateria por seis meses. A presidência responde pelo grupo.`;
      escrever(v, { texto, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
      nota(t, 'Torcida punida: seis meses sem faixas nem bateria.', v.t);
    }
    if (g.caixa < 0) { g.humor = clamp(g.humor - 6); escrever(v, { texto: `O caixa da ${t.nome} fechou no vermelho: ônibus sem pagar, bandeirão parado.`, relevancia: 'cotidiano', tema: 'lazer', tom: 'ruim' }); }
    // A disputa interna: humor baixo abre a oposição.
    if (g.humor < 30 && r.chance(0.5)) {
      t.cargo = 3; t.tCargo = v.t; delete t.gestao;
      t.reputacao = clamp(t.reputacao - 15);
      v.mente.estresse = clamp(v.mente.estresse + 10);
      const texto = `A oposição tomou a presidência da ${t.nome} numa assembleia tensa. Você voltou para a diretoria — e passou a ser vigiado.`;
      escrever(v, { texto, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
      nota(t, 'Perdeu a presidência para a oposição.', v.t);
      return;
    }
    g.prioridade = undefined;
  }
}

/** O ano de fundação conferido de um grupo (ou nada, para a uniformizada e os de ano incerto). */
export function anoDeFundacao40(t: Torcida40): number | undefined {
  const x = TORCIDAS_REAIS40.find(y => y.nome === t.nome && y.clube === t.clube);
  return x && !x.incerto ? x.desde : undefined;
}

import { registrarExtra38 } from './extras38';
import { registrarGanchoDoAno39 } from './ganchosDoAno39';
registrarExtra38(['torcida40'], disponibilidadeTorcida40 as never, fazerTorcida40 as never);
registrarGanchoDoAno39(v => anoDaTorcida40(v));
