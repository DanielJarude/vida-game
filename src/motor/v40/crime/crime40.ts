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
import { economiaLocal, paisDaCidade } from '../../dados/lugares';
import { regiaoRural } from '../../v18/rural/fazenda18';
import { entrar as entrarNoIlicito } from '../../sistemas/ilicito';
import { abrirProcesso, prender, soltar } from '../../sistemas/justica';
import { machucarNaBriga } from '../../sistemas/lesoes';
import { movimentoPorFora, pagarPorFora } from '../../sistemas/porFora';
import { NOME_ANTIGO40, nomeDeOrg40, type EstiloOrg40 } from '../../dados/crimeNomes40';
import { sortearSobrenome } from '../../dados/nomes';
import { temEquip40 } from '../equipamentos40';
import { temArmaLegal40 } from '../armas40';
import { CARREIRAS40, ORGANIZACOES_DA_LUTA40, SEQUESTRO_DO_EMBAIXADOR40, carreira40, type Carreira40, type CarreiraId40 } from './dados40';

export type Plano40 = 'cuidadoso' | 'rapido';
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
  equipe: string[];
  ficha: { t: number; texto: string; carreira?: CarreiraId40; grave?: boolean }[];
  /** O desfecho que a vida deu a um acontecimento real (para o histórico: o que mudou em relação à História). */
  historia?: { t: number; titulo: string; desfecho: string; real: string }[];
}

export type OpCrime40 =
  | { o: 'crime40'; acao: 'procurar' }
  | { o: 'crime40'; acao: 'entrar'; carreira: CarreiraId40; org?: string }
  | { o: 'crime40'; acao: 'trabalho'; proposta: string; plano: Plano40; confronto: boolean; equipe: boolean }
  | { o: 'crime40'; acao: 'recusar' | 'investigar'; proposta: string }
  | { o: 'crime40'; acao: 'parar'; carreira: CarreiraId40 }
  | { o: 'crime40'; acao: 'codigo'; regra: Codigo40; ativo: boolean }
  | { o: 'crime40'; acao: 'pagar'; divida: number };

const LIMIAR_REP = [0, 22, 48, 74];
const LIMIAR_TRAB = [0, 3, 7, 12];
const anoV = (v: Vida) => anoDe(v.t);
const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
const r10 = (x: number) => Math.round(x / 10) * 10;
export const crime40 = (v: Vida) => v.crime40;
const garantir = (v: Vida): Crime40 => (v.crime40 ??= { carreiras: {}, calor: 0, medo: 0, codigo: [], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [] });
const anotar = (c: Crime40, t: number, texto: string, carreira?: CarreiraId40, grave?: boolean) => { c.ficha.push({ t, texto, ...(carreira ? { carreira } : {}), ...(grave ? { grave } : {}) }); if (c.ficha.length > 80) c.ficha.splice(0, c.ficha.length - 80); };
export const palavraDoCalor40 = (n: number) => (n >= 75 ? 'caçado' : n >= 50 ? 'quente' : n >= 25 ? 'morno' : 'frio');
export const palavraDoMedo40 = (n: number) => (n >= 70 ? 'paranoia' : n >= 45 ? 'medo constante' : n >= 20 ? 'alerta' : 'tranquilo');
export const palavraDaRep40 = (n: number) => (n >= 75 ? 'nome respeitado' : n >= 50 ? 'conhecido no meio' : n >= 25 ? 'começando a ter nome' : 'ninguém');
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
    if (!c.epoca) return a >= 1980;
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
      if (i < (k.violenta ? 18 : 16)) return bloqueio('requisito', `A partir dos ${k.violenta ? 18 : 16} anos.`);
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
    case 'codigo': return PERMITIDO;
    case 'pagar': {
      const d = c?.dividas[op.divida];
      if (!d) return bloqueio('impossivel', 'Essa dívida não existe.');
      return v.financas.conta >= d.valor ? PERMITIDO : bloqueio('requisito', `Faltam ${fmt(d.valor - Math.max(0, v.financas.conta))}.`);
    }
  }
}

/* ------------------------------------------------------------------ os alvos */

function alvoDe(v: Vida, k: Carreira40, tipo: string, r: Rng): Proposta40['alvo'] {
  if (tipo === 'conhecido') {
    const quem = Object.values(v.vinculos).filter(x => !x.parentesco && v.pessoas[x.pessoaId]?.vivo !== false && !v.pessoas[x.pessoaId]?.especie && (v.pessoas[x.pessoaId] ? anoV(v) - anoDe(v.pessoas[x.pessoaId].tNasc) >= 18 : false));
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
    const n = c.calor >= 75 ? 1 : 2;
    for (let j = 0; j < n; j++) {
      const deg = Math.max(0, ca.degrau - (j === 1 ? 1 : 0));
      // Dois trabalhos do ano nunca são o mesmo (no primeiro degrau, os dois saem da mesma lista).
      const usados = new Set(c.propostas.filter(x => x.carreira === ca.id).map(x => x.nome));
      const lista = k.trabalhos[deg].filter(x => !usados.has(x.nome));
      const t = r.pick(lista.length ? lista : k.trabalhos[deg]);
      const alvo = alvoDe(v, k, t.alvo, r);
      const paga = r10(t.paga * custo(v) * (0.8 + r.next() * 0.4) * (alvo?.famoso ? 1.6 : alvo?.conhecido ? 1.2 : 1));
      c.propostas.push({ id: `${ca.id}-${a}-${j}`, carreira: ca.id, nome: t.nome, paga, risco: t.risco * (alvo?.famoso ? 1.25 : 1), violencia: t.violencia, ...(t.grande ? { grande: true } : {}), ...(alvo ? { alvo } : {}), ano: a });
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
      p.detalhe = p.alvo?.famoso ? 'Segurança particular e câmera em tudo; a rotina muda toda semana.' : p.alvo?.conhecido ? 'Você conhece a rotina — e a pessoa conhece o seu rosto.' : r.pick(['A rotina é sempre a mesma: os horários batem.', 'Há um vigia que dorme no turno da madrugada.', 'Alguém de dentro passa informação por uma parte do dinheiro.', 'A polícia passa por ali duas vezes por noite.']);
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
    case 'trabalho': return trabalho(v, c, op.proposta, op.plano, op.confronto, op.equipe);
  }
}

function parar(v: Vida, c: Crime40, id: CarreiraId40): string {
  const ca = c.carreiras[id]!;
  const k = carreira40(id)!;
  delete c.carreiras[id];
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

function trabalho(v: Vida, c: Crime40, id: string, plano: Plano40, confronto: boolean, comEquipe: boolean): string {
  const p = c.propostas.find(x => x.id === id)!;
  const ca = c.carreiras[p.carreira]!;
  const k = carreira40(p.carreira)!;
  c.propostas = c.propostas.filter(x => x.id !== id);
  const r = rngDe(v.id, 'crime40:trabalho', id, v.t);
  const env = v.caminhos.envolvimento;
  // A equipe: gente com nome (cresce com o degrau; até três).
  if (comEquipe && c.equipe.length < Math.min(3, ca.degrau + 1)) {
    const pe = criarPessoa(v, r, { idade: clamp(idade(v) + r.int(-5, 10), 18, 60), municipioId: v.moradia.municipioId, ocupacao: 'parceiro do crime' });
    vincular(v, pe, { origem: 'apresentado', proximidade: 35, estagio: 'colega' });
    c.equipe.push(pe.id);
  }
  const equipe = comEquipe ? c.equipe.filter(x => v.pessoas[x]?.vivo !== false) : [];
  // VIDA 40 · equipamentos: a arma dá um pouco mais de chance no trabalho violento (e mais gravidade quando dá errado).
  const armado = k.violenta && (temEquip40(v, 'arma_ilegal') || temArmaLegal40(v));
  const chance = clamp((armado ? 0.04 : 0) + 0.7 + ca.degrau * 0.05 + ca.rep / 500 + (plano === 'cuidadoso' ? 0.1 : 0) + (equipe.length ? 0.06 : 0) + (p.investigada ? 0.06 : 0) - p.risco * 0.55 - c.calor / 400 - (p.grande ? 0.05 : 0), 0.12, 0.93);
  const quebra = quebraOCodigo(c, p, k);
  const calorDoTrabalho = Math.round(p.risco * 34 * (plano === 'cuidadoso' ? 0.65 : 1) * (p.alvo?.famoso ? 1.8 : 1) * (temEquip40(v, 'radio') ? 0.85 : 1) * (temEquip40(v, 'descartavel') ? 0.8 : 1));
  c.calor = clamp(c.calor + calorDoTrabalho);
  if (env) env.exposicao = clamp(env.exposicao + Math.round(calorDoTrabalho * 0.6));
  ca.trabalhos++;
  if (quebra) { v.mente.estresse = clamp(v.mente.estresse + 10); v.mente.felicidade = clamp(v.mente.felicidade - 5); }
  const ok = r.chance(chance);
  const alvoTxt = p.alvo ? ` (${p.alvo.nome}${p.alvo.quem ? `, ${p.alvo.quem}` : ''})` : '';
  if (ok) {
    const ganho = Math.round(p.paga * (plano === 'rapido' ? 1 : 0.92) / Math.max(1, equipe.length ? 1 + equipe.length * 0.25 : 1));
    if (ganho > 0) { movimentoPorFora(v, 'ocasional', ganho); if (env) env.ganhos += ganho; }
    ca.rep = clamp(ca.rep + (p.grande ? 10 : 5) + (quebra ? -3 : 0));
    c.medo = clamp(c.medo + p.violencia * 3);
    const partes: string[] = [`${p.nome}${alvoTxt}: deu certo.${ganho ? ` ${fmt(ganho)} na sua parte.` : ''}`];
    if (p.violencia >= 3 && (k.id === 'matador' || k.id === 'sequestrador')) partes.push(...consequenciaDoAlvo(v, c, p, k, r));
    if (p.violencia >= 2 && k.id !== 'matador') v.mente.estresse = clamp(v.mente.estresse + 3);
    if (quebra) partes.push('Você quebrou a própria regra. Ninguém viu; você viu.');
    if (p.real) partes.push(desfechoReal(v, c, true));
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
    if (equipe.length && rr.chance(0.25)) { c.calor = clamp(c.calor + 15); anotar(c, v.t, `${v.pessoas[equipe[0]]?.nome ?? 'O parceiro'} falou na delegacia.`, p.carreira, true); }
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
      pe.vivo = false; pe.tMorte = v.t; pe.causaMorte = 'assassinado';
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
  if (prox > 3 || ca.rep < LIMIAR_REP[prox] || ca.trabalhos < LIMIAR_TRAB[prox]) return;
  ca.degrau = prox;
  const texto = `No meio, passou a ser ${k.degraus[prox]}${ca.org ? ` na ${ca.org}` : ''}.`;
  anotar(c, v.t, texto, ca.id, prox >= 2);
  escrever(v, { texto, relevancia: prox >= 2 ? 'biografia' : 'cotidiano', tema: 'escolha' });
}

/* ------------------------------------------------------------------ o ano */

export function anoDoCrime40(v: Vida): void {
  renomearOrganizacoes40(v);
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
