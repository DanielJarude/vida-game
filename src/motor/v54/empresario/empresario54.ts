/**
 * VIDA 54 · O EMPRESÁRIO DE ATLETAS. Modelo principal: Campo (a carteira, que se cuida); apoio: Mesa (as negociações).
 *
 *   a entrada     o ex-atleta, quem se formou em direito, administração ou educação física, ou quem trabalhou no esporte
 *                 abre a agência. A licença segue a época: antes de 1991, ninguém pedia; de 1991 a março de 2015, a
 *                 licença da FIFA por prova; de abril de 2015 a setembro de 2023, o intermediário registrado na
 *                 federação, sem prova; a partir de outubro de 2023, a prova de novo (quem tinha a licença antiga segue);
 *   o passe       no Brasil, até março de 2001 (Lei Pelé) o jogador pertencia ao clube: no fim do contrato ele não sai
 *                 de graça, e a parte do empresário na venda é pequena;
 *   a carteira    de 3 a 15 atletas com nome, idade, posição, força, potencial, clube, salário, contrato e confiança.
 *                 Cada ano eles crescem (ou não), envelhecem, mudam de clube — e podem trocar de empresário;
 *   a mesa        as negociações (a renovação, a venda, a proposta de fora), com a comissão no teto da época (desde
 *                 outubro de 2023: 3% do salário anual acima de 200 mil dólares, 5% abaixo; 10% da venda), e os casos
 *                 do ano (o pai do garoto, o clube que atrasa, o rival que oferece mais...).
 * [A] valores, chances e o câmbio do teto (200 mil dólares ≈ 1 milhão por ano, em valores de base) são abstração.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro as fmt } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { economiaLocal } from '../../dados/lugares';
import { ocupacao } from '../../dados/ocupacoes';
import { clubesDoNivel, clubesDoPais, divisaoDoNivel, doClube, noClube } from '../../dados/clubes';
import { paisDaVida } from '../../mundo/vida';
import { habilidade } from '../../sistemas/frentes';
import { pagar, vereditoDePagar } from '../../sistemas/dinheiro';
import { abalar } from '../../sistemas/abalo';
import { contratar } from '../../sistemas/trabalho';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { nome42 } from '../../v42/comum42';
import type { OpEmpresario54 } from '../ops54';

export type Posicao54 = 'goleiro' | 'zagueiro' | 'lateral' | 'volante' | 'meia' | 'atacante';
export const POSICOES54: Posicao54[] = ['goleiro', 'zagueiro', 'lateral', 'volante', 'meia', 'atacante'];
export type Licenca54 = 'nenhuma' | 'fifa' | 'intermediario' | 'fifa23';

export interface Atleta54 {
  id: string; nome: string; nasc: number; pos: Posicao54;
  forca: number; pot: number;
  /** O clube (nome) e o nível (1 estadual … 4 elite; 5 = fora do país). */
  clube?: string; nivel: number; pais?: string;
  /** Salário mensal (valores de base) e o fim do contrato (ano). */
  salario: number; ate: number;
  confianca: number;
  /** A comissão combinada sobre o salário (fração). */
  comissao: number;
  desde: number;
  /** O ano em que recebeu a sua atenção (a visita, a conversa). */
  cuidado?: number;
  saiu?: { ano: number; porque: string };
}
export type TipoNeg54 = 'renovacao' | 'venda' | 'fora';
export interface Neg54 { id: string; atleta: string; tipo: TipoNeg54; clube: string; nivel: number; pais?: string; taxa: number; salario: number; anos: number; ano: number; pediu?: boolean }
export interface Emp54 {
  desde: number;
  agencia: string;
  licenca: Licenca54;
  /** O ano da última prova (uma por ano). */
  prova?: number;
  carteira: Atleta54[];
  negs: Neg54[];
  /** O nome no mercado (0–100). */
  rep: number;
  ano: number;
  casos: string[];
  vistos: Record<string, number>;
  captou?: number;
  renda: { ano: number; valor: number }[];
  livro: { ano: number; texto: string }[];
  seq: number;
}

/* ------------------------------------------------------------------ a época */

const mesAbs = (ano: number, mes: number) => ano * 12 + mes - 1;
/** O regime de licença do momento. */
export function regime54(t: number): { tipo: 'livre' | 'fifa' | 'intermediario' | 'fifa23'; texto: string } {
  if (t < mesAbs(1991, 1)) return { tipo: 'livre', texto: 'Ninguém pede licença para ser empresário: basta o atleta confiar em você.' };
  if (t < mesAbs(2015, 4)) return { tipo: 'fifa', texto: 'Para negociar, a licença de agente da FIFA, com prova na federação.' };
  if (t < mesAbs(2023, 10)) return { tipo: 'intermediario', texto: 'Desde abril de 2015, sem prova: o intermediário se registra na federação a cada negociação.' };
  return { tipo: 'fifa23', texto: 'Desde outubro de 2023, a licença da FIFA com prova voltou — e a comissão tem teto (contestado na Justiça em vários países).' };
}
/** Pode negociar sem atalho? (sem licença, a negociação passa por um advogado e a comissão cai pela metade) */
export function licenciado54(v: Vida, x: Emp54): boolean {
  const r = regime54(v.t).tipo;
  if (r === 'livre') return true;
  if (r === 'fifa') return x.licenca === 'fifa';
  if (r === 'intermediario') return x.licenca !== 'nenhuma';
  return x.licenca === 'fifa23' || x.licenca === 'fifa';
}
/** O passe (Brasil, até março de 2001): o jogador é do clube mesmo depois do contrato. */
export const passe54 = (v: Vida) => paisDaVida(v) === 'BR' && v.t < mesAbs(2001, 3);
/** A comissão máxima pelo lado do atleta, sobre o salário anual (desde outubro de 2023). */
export function tetoComissao54(v: Vida, salarioAnual: number): number {
  if (regime54(v.t).tipo !== 'fifa23') return 0.1;
  return salarioAnual > base(v, 1_000_000) ? 0.03 : 0.05;
}
/** A parte do empresário numa venda (o lado do clube vendedor). */
export function comissaoVenda54(v: Vida): number {
  if (passe54(v)) return 0.03;
  return 0.1;
}

const base = (v: Vida, n: number) => Math.round(n * economiaLocal(v.moradia.municipioId).custo / 10) * 10;
const ano = (v: Vida) => anoDe(v.t);
export const idadeAtleta54 = (v: Vida, a: Atleta54) => ano(v) - a.nasc;
const nota = (x: Emp54, a: number, texto: string) => { x.livro.unshift({ ano: a, texto }); if (x.livro.length > 40) x.livro.length = 40; };
export const ativos54 = (x: Emp54) => x.carteira.filter(a => !a.saiu);

/* ------------------------------------------------------------------ quem pode */

export function perfil54(v: Vida): string | undefined {
  if (idade(v) < 21) return 'A partir dos 21 anos.';
  const exp = v.trabalho.experiencia;
  const exAtleta = (exp.atleta ?? 0) >= 24 || !!v.caminhos.esporte;
  const formado = v.educacao.concluidos.some(c => ['direito', 'administracao', 'educacao_fisica'].includes(c.area));
  const doEsporte = ['treino', 'atleta', 'gestao_esportiva'].some(t => (exp[t] ?? 0) >= 24);
  // O advogado e o administrador precisam de um pé no futebol: jogar bem, a torcida, o clube.
  const peNoFutebol = habilidade(v, 'futebol') >= 25 || !!v.torcida40 || !!v.socio41;
  if (!exAtleta && !doEsporte && !(formado && peNoFutebol)) return 'Sem contatos no futebol: o empresário costuma ser ex-atleta, alguém que já trabalhou no esporte, ou advogado e administrador com um pé no futebol (jogar bem, a torcida, o clube).';
  return undefined;
}
export const empresario54De = (v: Vida): Emp54 | undefined => (v.trabalho.atual?.ocupacaoId === 'empresario_atletas' ? v.emp54 : undefined);

/* ------------------------------------------------------------------ os atletas */

function clubeDe(v: Vida, nivel: number, h: number, excluir?: string): string {
  const l = clubesDoNivel(Math.max(1, Math.min(4, nivel)), excluir, paisDaVida(v));
  return l.length ? l[Math.floor(h * l.length) % l.length].nome : 'um clube do interior';
}
const FORA54: { pais: string; nome: string; de: string; desde: number; ate?: number; rico?: boolean }[] = [
  { pais: 'PT', nome: 'Portugal', de: 'de Portugal', desde: 1970 }, { pais: 'ES', nome: 'Espanha', de: 'da Espanha', desde: 1970 }, { pais: 'IT', nome: 'Itália', de: 'da Itália', desde: 1980 },
  { pais: 'DE', nome: 'Alemanha', de: 'da Alemanha', desde: 1990 }, { pais: 'FR', nome: 'França', de: 'da França', desde: 1990 }, { pais: 'JP', nome: 'Japão', de: 'do Japão', desde: 1993 },
  { pais: 'MX', nome: 'México', de: 'do México', desde: 1980 }, { pais: 'UA', nome: 'Ucrânia', de: 'da Ucrânia', desde: 2000, ate: 2021 }, { pais: 'CN', nome: 'China', de: 'da China', desde: 2011, ate: 2020, rico: true },
  { pais: 'SA', nome: 'Arábia Saudita', de: 'da Arábia Saudita', desde: 2023, rico: true }, { pais: 'US', nome: 'Estados Unidos', de: 'dos Estados Unidos', desde: 1996 }
];
function clubeFora(v: Vida, h: number): { clube: string; pais: string; rico: boolean } {
  const a = ano(v);
  const l = FORA54.filter(f => a >= f.desde && (f.ate === undefined || a <= f.ate) && f.pais !== paisDaVida(v));
  const f = l[Math.floor(h * l.length) % l.length];
  const clubes = clubesDoPais(f.pais);
  return { clube: clubes.length ? clubes[Math.floor(h * 97) % clubes.length].nome : `um clube ${f.de}`, pais: f.nome, rico: !!f.rico };
}
/** O salário de mercado de um atleta (mensal, base). */
export function salarioDeMercado54(v: Vida, a: Pick<Atleta54, 'forca' | 'nivel'>): number {
  const porNivel = [0, 3000, 12000, 40000, 150000, 400000][Math.max(1, Math.min(5, a.nivel))];
  return base(v, porNivel * (0.5 + a.forca / 100));
}
/** O valor de venda (base). */
export function valor54(v: Vida, a: Atleta54): number {
  const i = idadeAtleta54(v, a);
  const juventude = i <= 21 ? 2.2 : i <= 25 ? 1.6 : i <= 29 ? 1 : 0.4;
  return Math.round(salarioDeMercado54(v, a) * 12 * juventude * (0.6 + Math.max(0, a.pot - a.forca) / 50) / 1000) * 1000;
}
/** O nível de clube que a força pede. */
const nivelDaForca = (f: number) => (f >= 82 ? 4 : f >= 68 ? 3 : f >= 52 ? 2 : 1);

function novoAtleta(v: Vida, x: Emp54, r: Rng, opts: { idade: [number, number]; forca: [number, number]; pot?: [number, number] }): Atleta54 {
  const i = r.int(opts.idade[0], opts.idade[1]);
  const forca = r.int(opts.forca[0], opts.forca[1]);
  const pot = clamp(Math.max(forca, opts.pot ? r.int(opts.pot[0], opts.pot[1]) : forca + r.int(0, 18)));
  const nivel = nivelDaForca(forca);
  const id = `a${x.seq++}`;
  const a: Atleta54 = { id, nome: nome42(v, `emp54_${id}_${x.desde}`, i, 'masculino'), nasc: ano(v) - i, pos: r.pick(POSICOES54), forca, pot, nivel, clube: clubeDe(v, nivel, r.next()), salario: 0, ate: ano(v) + r.int(1, 3), confianca: 60 + r.int(0, 20), comissao: 0.1, desde: ano(v) };
  a.salario = salarioDeMercado54(v, a);
  a.comissao = Math.min(0.1, tetoComissao54(v, a.salario * 12));
  return a;
}

/* ------------------------------------------------------------------ a mesa (os casos) */

export interface CtxEmp54 { v: Vida; x: Emp54; a: Atleta54; r: Rng; ano: number; nome: string }
export interface OpcaoEmp54 { id: string; nome: string; sobre: string; fazer: (c: CtxEmp54) => string }
export interface CasoEmp54 { id: string; desde?: number; ate?: number; quando?: (c: CtxEmp54) => boolean; titulo: string; texto: (c: CtxEmp54) => string; opcoes: OpcaoEmp54[] }
const op = (id: string, nome: string, sobre: string, fazer: (c: CtxEmp54) => string): OpcaoEmp54 => ({ id, nome, sobre, fazer });
const conf = (c: CtxEmp54, n: number) => { c.a.confianca = clamp(c.a.confianca + n); };
const rep = (c: CtxEmp54, n: number) => { c.x.rep = clamp(c.x.rep + n); };
const din = (c: CtxEmp54, n: number) => { if (n >= 0) { c.v.financas.conta += n; renda(c.x, c.ano, n); } else pagar(c.v, -n); };
const renda = (x: Emp54, a: number, n: number) => { const r = x.renda.find(y => y.ano === a); if (r) r.valor += n; else { x.renda.push({ ano: a, valor: n }); if (x.renda.length > 40) x.renda.shift(); } };
const forca = (c: CtxEmp54, n: number) => { c.a.forca = clamp(c.a.forca + n); c.a.pot = Math.max(c.a.pot, c.a.forca); };
const jovem = (c: CtxEmp54) => idadeAtleta54(c.v, c.a) <= 21;
const veterano = (c: CtxEmp54) => idadeAtleta54(c.v, c.a) >= 31;

export const CASOS_EMP54: CasoEmp54[] = [
  { id: 'e_pai', quando: jovem, titulo: 'O pai do garoto',
    texto: c => `O pai de ${c.a.nome} quer 30% de tudo o que o filho ganhar "por ter criado o menino" — e ameaça levar o garoto para outro empresário.`,
    opcoes: [
      op('ceder', 'Dar ao pai uma parte da sua comissão', 'Paz na família; menos para você.', c => { conf(c, 10); c.a.comissao = Math.max(0.02, c.a.comissao - 0.03); return 'O pai sossegou. O garoto nem soube da conversa.'; }),
      op('garoto', 'Conversar com o garoto, sem o pai', 'Quem assina é ele.', c => { if (c.r.chance(0.55)) { conf(c, 12); return 'Ele ouviu, pensou e ficou com você. O pai ficou sem falar com os dois por um mês.'; } conf(c, -25); return 'Ele não teve coragem de contrariar o pai. A relação esfriou.'; }),
      op('nao', 'Recusar', 'Contrato é contrato.', c => { conf(c, -15); return 'O pai saiu batendo a porta. O garoto mandou mensagem pedindo desculpas.'; })
    ] },
  { id: 'e_atraso', quando: c => !!c.a.clube && c.a.nivel <= 3, titulo: 'O clube que não paga',
    texto: c => `${c.a.clube} está há quatro meses sem pagar ${c.a.nome}. O presidente pede paciência.`,
    opcoes: [
      op('rescisao', 'Entrar na Justiça pela rescisão indireta', 'Ele sai livre — e o clube vira inimigo.', c => { conf(c, 10); rep(c, -2); c.a.clube = undefined; c.a.ate = c.ano; return 'A Justiça do Trabalho liberou o atleta em dois meses. Ele está sem clube — e livre.'; }),
      op('esperar', 'Negociar um parcelamento', 'O clube agradece.', c => { rep(c, 2); if (c.r.chance(0.5)) return 'O clube pagou em seis parcelas. Atrasou duas.'; conf(c, -8); return 'O clube não pagou a primeira parcela. O atleta acha que você ficou do lado do presidente.'; })
    ] },
  { id: 'e_promessa', quando: c => jovem(c) && c.a.pot >= 80, titulo: 'A promessa de quinze anos',
    texto: c => `Um clube europeu quer levar ${c.a.nome} para a base deles, com a família junto, antes mesmo do primeiro contrato profissional aqui.`,
    opcoes: [
      op('ir', 'Levar', 'A vitrine maior do mundo — longe de casa.', c => { if (c.r.chance(0.5)) { forca(c, 6); conf(c, 6); return 'Ele se adaptou rápido. Já treina com o time principal de lá.'; } forca(c, -4); conf(c, -6); return 'A saudade pesou. Seis meses depois, ele quis voltar.'; }),
      op('ficar', 'Segurar aqui até o profissional', 'Crescer em casa, vender mais caro depois.', c => { rep(c, 2); return 'Ele ficou e estreou no profissional aos 17. O preço dele triplicou.'; })
    ] },
  { id: 'e_voltar', quando: c => veterano(c) && (c.a.nivel === 5), titulo: 'O atleta que quer voltar',
    texto: c => `${c.a.nome}, há anos fora do país, quer voltar para o clube onde começou. Ganharia um quarto do que ganha.`,
    opcoes: [
      op('voltar', 'Fazer a volta acontecer', 'O coração dele; a sua comissão encolhe.', c => { conf(c, 15); c.a.nivel = 4; c.a.pais = undefined; c.a.clube = clubeDe(c.v, 4, c.r.next()); c.a.salario = salarioDeMercado54(c.v, c.a); rep(c, 3); return `A volta foi anunciada com vídeo e estádio cheio ${noClube(c.a.clube!)}.`; }),
      op('ficar', 'Convencer a ficar mais dois anos', 'O último contrato grande.', c => { conf(c, -10); return 'Ele ficou, contrariado. Contou os dias.'; })
    ] },
  { id: 'e_rival', titulo: 'O rival que oferece mais',
    texto: c => `Um empresário concorrente ofereceu a ${c.a.nome} um carro e uma comissão menor para trocar de agência.`,
    opcoes: [
      op('igualar', 'Igualar: baixar a sua comissão', 'Fica, ganhando menos.', c => { c.a.comissao = Math.max(0.02, c.a.comissao - 0.02); conf(c, 8); return 'Ele ficou. Você ganha menos dele, e ele sabe que você brigou por ele.'; }),
      op('historia', 'Lembrar o que vocês já passaram juntos', 'A confiança decide.', c => { if (c.a.confianca >= 60) { conf(c, 6); return 'Ele riu: "carro eu compro". Ficou.'; } c.a.saiu = { ano: c.ano, porque: 'foi para um empresário rival' }; return 'Ele foi. Mandou uma mensagem educada, de despedida.'; }),
      op('soltar', 'Deixar ir', 'Quem quer sair, sai.', c => { c.a.saiu = { ano: c.ano, porque: 'foi para um empresário rival' }; return 'Ele foi. Você ficou com o tempo que ele tomava.'; })
    ] },
  { id: 'e_lesao', titulo: 'O joelho',
    texto: c => `${c.a.nome} rompeu o ligamento do joelho. Seis a nove meses parado; o contrato acaba no fim do ano.`,
    opcoes: [
      op('cuidar', 'Pagar a melhor clínica e ficar perto', 'Caro; ele não esquece.', c => { din(c, -base(c.v, 25000)); conf(c, 18); forca(c, -3); return 'Você ia às sessões de fisioterapia toda semana. Ele voltou em sete meses.'; }),
      op('clube', 'Deixar com o departamento médico do clube', 'O normal.', c => { forca(c, -8); return 'O clube cuidou do jeito dele. A volta demorou dez meses.'; })
    ] },
  { id: 'e_noite', quando: c => idadeAtleta54(c.v, c.a) <= 27, titulo: 'As noites',
    texto: c => `Fotos de ${c.a.nome} numa festa às 4h da manhã, véspera de jogo, circulam pelos grupos da torcida.`,
    opcoes: [
      op('dura', 'Conversa dura, cara a cara', 'Pode ouvir; pode se afastar.', c => { if (c.r.chance(0.6)) { forca(c, 3); conf(c, 4); return 'Ele baixou a cabeça. As festas acabaram — ou ficaram mais discretas.'; } conf(c, -12); return '"Você não é meu pai." A conversa acabou aí.'; }),
      op('imprensa', 'Abafar com a imprensa', 'Some do noticiário.', c => { din(c, -base(c.v, 8000)); rep(c, -1); return 'A notícia sumiu em dois dias. O hábito, não.'; })
    ] },
  { id: 'e_selecao', quando: c => c.a.forca >= 80, titulo: 'A convocação',
    texto: c => `${c.a.nome} foi convocado para a seleção. Os telefones não param.`,
    opcoes: [
      op('vitrine', 'Aproveitar a vitrine: abrir conversas com clubes de fora', 'O preço nunca vai estar tão alto.', c => { rep(c, 6); conf(c, 2); return 'Três clubes europeus pediram vídeos. A próxima janela promete.'; }),
      op('calma', 'Proteger o atleta do barulho', 'Deixe jogar.', c => { conf(c, 8); forca(c, 2); return 'Você desligou o telefone dele por uma semana. Ele jogou bem.'; })
    ] },
  { id: 'e_fundo', desde: 1998, ate: 2015, titulo: 'O fundo de investimento',
    texto: c => `Um fundo quer comprar 40% dos direitos econômicos de ${c.a.nome}, pagando agora e lucrando na venda futura.`,
    opcoes: [
      op('vender', 'Fechar com o fundo', 'Dinheiro agora; um sócio na carreira dele.', c => { din(c, base(c.v, 40000)); conf(c, -4); return 'O dinheiro entrou. Em toda negociação, agora, o fundo tem voz.'; }),
      op('nao', 'Recusar', 'O atleta não é ação de bolsa.', c => { conf(c, 4); return 'Você recusou. Em 2015, a FIFA proibiu esse tipo de negócio.'; })
    ] },
  { id: 'e_doping', titulo: 'O exame',
    texto: c => `O exame antidoping de ${c.a.nome} deu positivo. Ele jura que foi um suplemento comprado na farmácia.`,
    opcoes: [
      op('defesa', 'Contratar a melhor defesa e provar a contaminação', 'Caro e lento.', c => { din(c, -base(c.v, 30000)); if (c.r.chance(0.5)) { conf(c, 15); return 'A perícia achou a substância no lote do suplemento. Pena mínima: advertência.'; } forca(c, -6); return 'Não deu para provar. Ficou um ano suspenso.'; }),
      op('acordo', 'Aceitar a pena reduzida', 'Acaba logo.', c => { forca(c, -4); conf(c, -4); return 'Seis meses parado. Voltou mais magro e mais calado.'; })
    ] },
  { id: 'e_redes', desde: 2012, titulo: 'O post',
    texto: c => `${c.a.nome} postou um ataque à própria torcida depois de uma vaia. Apagou em dez minutos — tarde demais.`,
    opcoes: [
      op('desculpa', 'Gravar um pedido de desculpas', 'Rápido e sincero.', c => { conf(c, 2); return 'O vídeo de desculpas foi bem aceito. Em uma semana, a torcida já cantava o nome dele.'; }),
      op('silencio', 'Silêncio e trabalho', 'O campo responde.', c => { if (c.r.chance(0.5)) return 'Ele fez um gol no jogo seguinte e não comemorou. Pronto.'; conf(c, -4); rep(c, -2); return 'A vaia virou perseguição. O clube pediu que você achasse outro time para ele.'; })
    ] },
  { id: 'e_dono_clube', quando: c => !!c.a.clube, titulo: 'O presidente quer exclusividade',
    texto: c => `O presidente ${doClube(c.a.clube!)} propõe: você indica todos os reforços do clube, e ele "cuida" dos seus atletas lá.`,
    opcoes: [
      op('aceitar', 'Aceitar', 'Muito dinheiro; uma linha que não se apaga.', c => { din(c, base(c.v, 60000)); rep(c, -6); if (c.r.chance(0.25)) { rep(c, -10); return 'Um repórter juntou as peças: "o empresário que manda no clube". A federação abriu uma investigação.'; } return 'Seis reforços seus em um ano. O dinheiro veio; os outros clubes passaram a desconfiar.'; }),
      op('nao', 'Recusar', 'Você não é diretor de futebol.', c => { rep(c, 4); return 'Você recusou. O presidente não te recebe mais — e o mercado ficou sabendo.'; })
    ] },
  { id: 'e_irmao', titulo: 'O irmão',
    texto: c => `O irmão de ${c.a.nome} quer ser "assessor" dele, com salário — pago pela sua agência.`,
    opcoes: [
      op('aceitar', 'Contratar', 'Paz em casa.', c => { din(c, -base(c.v, 24000)); conf(c, 10); return 'O irmão virou motorista, segurança e fotógrafo. Às vezes, aparece.'; }),
      op('nao', 'Recusar com jeito', 'Um ressentimento em casa.', c => { conf(c, -6); return 'O irmão passou a falar mal de você nos almoços de domingo.'; })
    ] },
  { id: 'e_ultimo', quando: veterano, titulo: 'O último contrato',
    texto: c => `${c.a.nome}, ${idadeAtleta54(c.v, c.a)} anos, quer um último contrato longo. Ninguém dá mais de um ano.`,
    opcoes: [
      op('honesto', 'Dizer a verdade', 'Doído; respeitoso.', c => { conf(c, 8); return 'Ele ficou quieto, depois agradeceu. Aceitou um ano num clube do interior.'; }),
      op('insistir', 'Rodar o país atrás do contrato', 'Pode achar; pode humilhar.', c => { if (c.r.chance(0.4)) { conf(c, 10); c.a.ate = c.ano + 2; return 'Um clube da Série B deu dois anos. Ele chorou na assinatura.'; } conf(c, -4); return 'Nada. Ele percebeu antes de você dizer.'; })
    ] },
  { id: 'e_aposentar', quando: c => idadeAtleta54(c.v, c.a) >= 33, titulo: 'Depois do futebol',
    texto: c => `${c.a.nome} vai parar no fim do ano e não sabe o que fazer depois. Pergunta se você ajuda.`,
    opcoes: [
      op('ajudar', 'Ajudar a planejar (curso, negócio, comentarista)', 'Sem comissão nenhuma.', c => { conf(c, 15); rep(c, 4); return 'Vocês montaram um plano: curso de treinador e uma escolinha no bairro dele.'; }),
      op('seguir', 'Desejar boa sorte', 'O seu trabalho termina no último contrato.', c => { conf(c, -5); return 'Ele parou. Vocês se falam no aniversário.'; })
    ] },
  { id: 'e_mulher', quando: c => idadeAtleta54(c.v, c.a) >= 22, titulo: 'A família quer outra cidade',
    texto: c => `A esposa de ${c.a.nome} não se adaptou à cidade do clube. Ele pede uma transferência — qualquer uma.`,
    opcoes: [
      op('buscar', 'Achar um clube na cidade dela', 'Mesmo que pague menos.', c => { c.a.clube = clubeDe(c.v, Math.max(1, c.a.nivel - 1), c.r.next(), c.a.clube); c.a.nivel = Math.max(1, Math.min(4, c.a.nivel - 1)); c.a.pais = undefined; c.a.salario = salarioDeMercado54(c.v, c.a); conf(c, 12); return `Achou: ${c.a.clube}, uma divisão abaixo. A família agradeceu.`; }),
      op('segurar', 'Pedir que espere a janela certa', 'O contrato bom não está pronto.', c => { conf(c, -6); return 'Ele esperou, mas o rendimento caiu.'; })
    ] },
  { id: 'e_racismo', titulo: 'A injúria no estádio',
    texto: c => `${c.a.nome} foi alvo de injúria racial da arquibancada adversária. Ele quer sair de campo no próximo jogo se acontecer de novo.`,
    opcoes: [
      op('apoiar', 'Apoiar publicamente e acionar a Justiça', 'Do lado dele, sem meio-termo.', c => { conf(c, 15); rep(c, 4); return 'Você foi com ele à delegacia e ao tribunal desportivo. O clube adversário perdeu mando de campo.'; }),
      op('discreto', 'Cuidar do caso com discrição', 'Menos barulho.', c => { conf(c, -6); return 'O caso andou devagar. Ele esperava mais de você.'; })
    ] },
  { id: 'e_empresta', quando: c => jovem(c), titulo: 'O empréstimo',
    texto: c => `${c.a.nome} não joga no clube grande. Um clube menor quer o empréstimo por um ano, com jogo garantido.`,
    opcoes: [
      op('emprestar', 'Emprestar', 'Jogar é crescer.', c => { forca(c, 5); conf(c, 4); return 'Trinta e oito jogos em um ano. Voltou outro jogador.'; }),
      op('ficar', 'Brigar por espaço no grande', 'Treinar com os melhores também ensina.', c => { if (c.r.chance(0.35)) { forca(c, 6); return 'Ele ganhou a posição no segundo semestre.'; } forca(c, -2); conf(c, -4); return 'Mais um ano no banco.'; })
    ] },
  { id: 'e_bet', desde: 2018, titulo: 'O patrocínio da casa de apostas',
    texto: c => `Uma casa de apostas quer ${c.a.nome} como garoto-propaganda.`,
    opcoes: [
      op('fechar', 'Fechar', 'Dinheiro fácil; imagem arranhada.', c => { din(c, base(c.v, 20000)); rep(c, -2); return 'O comercial passou em todos os intervalos. A comissão veio.'; }),
      op('nao', 'Recusar', 'Não com o nome dele.', c => { rep(c, 2); conf(c, 2); return 'Você recusou. Em 2023, o país foi atrás dessas casas.'; })
    ] },
  { id: 'e_manipulacao', desde: 2015, titulo: 'A mensagem estranha',
    texto: c => `Alguém mandou mensagem a ${c.a.nome} oferecendo dinheiro por um cartão amarelo no primeiro tempo.`,
    opcoes: [
      op('denunciar', 'Denunciar ao clube e à polícia', 'O certo, sem dúvida.', c => { conf(c, 6); rep(c, 6); return 'A denúncia virou parte de uma investigação grande. O nome dele saiu como quem denunciou.'; }),
      op('ignorar', 'Bloquear o número e esquecer', 'Ninguém precisa saber.', c => { if (c.r.chance(0.3)) { rep(c, -8); return 'Meses depois, a polícia achou a mensagem no celular de um aliciador — sem a denúncia dele.'; } return 'Bloqueou. Ninguém soube.'; })
    ] },
  { id: 'e_base', quando: c => c.x.rep >= 50, titulo: 'O menino da várzea',
    texto: () => 'Um ex-colega te liga: tem um menino de 14 anos jogando na várzea "que você precisa ver".',
    opcoes: [
      op('ver', 'Ir ver no domingo', 'Pode ser nada. Pode ser tudo.', c => { if (ativos54(c.x).length < 15 && c.r.chance(0.5)) { const n = novoAtleta(c.v, c.x, c.r, { idade: [15, 16], forca: [30, 42], pot: [70, 92] }); n.clube = undefined; n.nivel = 1; n.salario = 0; c.x.carteira.push(n); return `Era tudo: ${n.nome}. A família assinou com você.`; } return 'Era um bom menino. Só isso.'; }),
      op('nao', 'Não dá tempo', 'A carteira já ocupa.', () => 'Você não foi. Nunca soube.')
    ] },
  { id: 'e_salario_fora', quando: c => c.a.nivel === 5, titulo: 'O salário em outra moeda',
    texto: c => `O clube de ${c.a.nome} no exterior atrasou três meses. A federação de lá é lenta.`,
    opcoes: [
      op('fifa', 'Reclamar na FIFA', 'A câmara de resolução de disputas.', c => { conf(c, 6); if (c.r.chance(0.6)) return 'A FIFA mandou pagar com multa. O clube pagou para não ser punido.'; return 'O processo demorou um ano. O clube faliu antes.'; }),
      op('volta', 'Trazer de volta', 'Pelo menos aqui recebe.', c => { c.a.nivel = 4; c.a.pais = undefined; c.a.clube = clubeDe(c.v, 4, c.r.next()); c.a.salario = salarioDeMercado54(c.v, c.a); conf(c, 4); return `Voltou para ${c.a.clube}. Recebe em dia.`; })
    ] },
  { id: 'e_tecnico', quando: c => !!c.a.clube, titulo: 'O treinador que não escala',
    texto: c => `O treinador ${doClube(c.a.clube!)} deixou ${c.a.nome} fora dos relacionados três jogos seguidos, sem explicar.`,
    opcoes: [
      op('conversar', 'Pedir uma conversa com o treinador', 'Ouvir antes de brigar.', c => { if (c.r.chance(0.6)) { forca(c, 2); return 'Era tática, não pessoal. Ele voltou a jogar em duas semanas.'; } conf(c, -2); return 'O treinador disse que "não deve explicação a empresário".'; }),
      op('mercado', 'Botar o atleta no mercado', 'Quem não joga, sai.', c => { rep(c, -1); conf(c, 4); return 'Na janela seguinte, chegaram duas propostas.'; })
    ] },
  { id: 'e_pandemia', desde: 2020, ate: 2020, titulo: 'O futebol parado',
    texto: () => 'Pandemia: os campeonatos pararam, os clubes cortaram salários pela metade, e os seus atletas ligam todo dia.',
    opcoes: [
      op('negociar', 'Negociar o corte em troca de mais contrato', 'Menos agora, mais depois.', c => { for (const a of ativos54(c.x)) { a.ate += 1; a.confianca = clamp(a.confianca + 4); } return 'Quase todos ganharam um ano a mais de contrato. Ninguém ficou sem salário.'; }),
      op('aceitar', 'Aceitar os cortes', 'Todo mundo está perdendo.', c => { for (const a of ativos54(c.x)) a.confianca = clamp(a.confianca - 3); return 'Os cortes vieram. Alguns atletas acharam que você podia ter brigado.'; })
    ] }
];

/* ------------------------------------------------------------------ as ações */

const atletaDe = (x: Emp54, id?: string) => x.carteira.find(a => a.id === id && !a.saiu);
const precoAbrir = (v: Vida) => base(v, 15000);
const precoCaptar = (v: Vida) => base(v, 6000);
const precoCuidar = (v: Vida) => base(v, 1500);
const precoRegistro = (v: Vida) => base(v, 2500);

export function casoEmp54(v: Vida, id: string): { caso: CasoEmp54; atleta: Atleta54; titulo: string; texto: string } | undefined {
  const x = v.emp54; const [cid, aid] = id.split('@'); const c = CASOS_EMP54.find(y => y.id === cid); const a = x && atletaDe(x, aid);
  if (!x || !c || !a) return undefined;
  return { caso: c, atleta: a, titulo: c.titulo, texto: c.texto(ctxEmp(v, x, a, cid)) };
}
const ctxEmp = (v: Vida, x: Emp54, a: Atleta54, id: string): CtxEmp54 => ({ v, x, a, r: rngDe(v.id, 'emp54', id, a.id, ano(v)), ano: ano(v), nome: a.nome });

export function dispEmpresario54(v: Vida, op: OpEmpresario54): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  if (op.acao === 'abrir') {
    if (empresario54De(v)) return bloqueio('incompativel', 'A agência já está aberta.');
    const p = perfil54(v);
    if (p) return bloqueio('requisito', p);
    return vereditoDePagar(v, precoAbrir(v), 'Abrir custa');
  }
  const x = empresario54De(v);
  if (!x) return bloqueio('incompativel', 'Você não tem uma agência de atletas.');
  const a = ano(v);
  switch (op.acao) {
    case 'prova': {
      const r = regime54(v.t).tipo;
      if (r !== 'fifa' && r !== 'fifa23') return bloqueio('incompativel', r === 'livre' ? 'Nesta época, ninguém pede licença.' : 'Desde 2015 não há prova: basta o registro na federação.');
      if (licenciado54(v, x)) return bloqueio('incompativel', 'Você já tem a licença.');
      if (x.prova === a) return bloqueio('incompativel', 'A prova é uma vez por ano.');
      return vereditoDePagar(v, precoRegistro(v), 'A inscrição custa');
    }
    case 'registrar':
      if (regime54(v.t).tipo !== 'intermediario') return bloqueio('incompativel', 'O registro de intermediário vale de abril de 2015 a setembro de 2023.');
      if (x.licenca !== 'nenhuma') return bloqueio('incompativel', 'Você já está registrado.');
      return vereditoDePagar(v, precoRegistro(v), 'O registro custa');
    case 'captar':
      if (x.captou === a) return bloqueio('incompativel', 'Uma rodada de observação por ano.');
      if (ativos54(x).length >= 15) return bloqueio('incompativel', 'A carteira está cheia (15 atletas).');
      return vereditoDePagar(v, precoCaptar(v), 'Viagens e jogos custam');
    case 'cuidar': {
      const at = atletaDe(x, op.id);
      if (!at) return bloqueio('impossivel', 'Este atleta não está na sua carteira.');
      if (at.cuidado === a) return bloqueio('incompativel', 'Você já esteve com ele este ano.');
      return vereditoDePagar(v, precoCuidar(v), 'A viagem custa');
    }
    case 'liberar':
      return atletaDe(x, op.id) ? PERMITIDO : bloqueio('impossivel', 'Este atleta não está na sua carteira.');
    case 'neg': {
      const n = x.negs.find(y => y.id === op.id);
      if (!n) return bloqueio('incompativel', 'Esta negociação não está mais na mesa.');
      if (!['aceitar', 'pedir', 'recusar', 'mercado'].includes(op.escolha ?? '')) return bloqueio('impossivel', 'Essa saída não existe.');
      if (op.escolha === 'pedir' && n.pediu) return bloqueio('incompativel', 'Você já pediu mais uma vez.');
      if (op.escolha === 'mercado' && (n.tipo !== 'renovacao' || passe54(v))) return bloqueio('incompativel', passe54(v) ? 'Antes da Lei Pelé (março de 2001), o passe é do clube: no fim do contrato, ele não sai de graça.' : 'Só na renovação.');
      return PERMITIDO;
    }
    case 'caso': {
      if (!op.id || !x.casos.includes(op.id)) return bloqueio('incompativel', 'Este caso não está na sua mesa.');
      const c = casoEmp54(v, op.id);
      if (!c) return bloqueio('incompativel', 'O atleta já não está com você.');
      return c.caso.opcoes.some(o => o.id === op.escolha) ? PERMITIDO : bloqueio('impossivel', 'Essa saída não existe.');
    }
  }
  return bloqueio('impossivel', 'Isso não existe.');
}

export function fazerEmpresario54(v: Vida, op: OpEmpresario54): string {
  const a = ano(v);
  if (op.acao === 'abrir') {
    pagar(v, precoAbrir(v));
    const r = rngDe(v.id, 'emp54_abrir', a);
    contratar(v, r, ocupacao('empresario_atletas'), 'oportunidade');
    const x: Emp54 = { desde: a, agencia: `${v.eu.sobrenome} Sports`, licenca: 'nenhuma', carteira: [], negs: [], rep: 30, ano: 0, casos: [], vistos: {}, renda: [], livro: [], seq: 1 };
    v.emp54 = x;
    // A primeira carteira: dois conhecidos do futebol e um garoto.
    x.carteira.push(novoAtleta(v, x, r, { idade: [24, 29], forca: [48, 66] }), novoAtleta(v, x, r, { idade: [22, 27], forca: [44, 62] }), novoAtleta(v, x, r, { idade: [17, 19], forca: [36, 50], pot: [60, 82] }));
    const t = `Abriu a ${x.agencia}: uma sala, um telefone e três atletas que confiam em você. ${regime54(v.t).texto}`;
    nota(x, a, t);
    escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
    return t;
  }
  const x = empresario54De(v)!;
  switch (op.acao) {
    case 'prova': {
      pagar(v, precoRegistro(v));
      x.prova = a;
      const chance = clamp(0.3 + (habilidade(v, 'linguagens') + habilidade(v, 'humanas')) / 400 + (v.educacao.concluidos.some(c => c.area === 'direito') ? 0.15 : 0), 0, 0.9);
      const passou = rngDe(v.id, 'emp54_prova', a).chance(chance);
      if (passou) x.licenca = regime54(v.t).tipo === 'fifa23' ? 'fifa23' : 'fifa';
      const t = passou ? 'Passou na prova da FIFA: a licença de agente saiu.' : 'Não passou na prova da FIFA (regulamentos, direito desportivo, inglês). Tenta de novo no ano que vem.';
      nota(x, a, t);
      escrever(v, { texto: t, relevancia: passou ? 'biografia' : 'cotidiano', tema: 'trabalho', tom: passou ? 'bom' : 'ruim' });
      return t;
    }
    case 'registrar': {
      pagar(v, precoRegistro(v));
      x.licenca = 'intermediario';
      const t = 'Registrado como intermediário na federação. Cada negociação é declarada.';
      nota(x, a, t);
      return t;
    }
    case 'captar': {
      pagar(v, precoCaptar(v));
      x.captou = a;
      const r = rngDe(v.id, 'emp54_captar', a);
      const bom = x.rep / 100;
      const n = novoAtleta(v, x, r, { idade: [16, 20], forca: [34, 50 + Math.round(bom * 12)], pot: [55, 72 + Math.round(bom * 22)] });
      x.carteira.push(n);
      const t = `Um ano de jogos da base e de várzea: ${n.nome}, ${idadeAtleta54(v, n)} anos, ${n.pos}, assinou com a agência.`;
      nota(x, a, t);
      return t;
    }
    case 'cuidar': {
      const at = atletaDe(x, op.id)!;
      pagar(v, precoCuidar(v));
      at.cuidado = a;
      at.confianca = clamp(at.confianca + 12);
      return `Você foi ver ${at.nome}: um jogo, um jantar, a família. A confiança subiu.`;
    }
    case 'liberar': {
      const at = atletaDe(x, op.id)!;
      at.saiu = { ano: a, porque: 'você liberou' };
      nota(x, a, `Liberou ${at.nome} da agência.`);
      return `${at.nome} está livre para procurar outro empresário.`;
    }
    case 'neg': return decidirNeg54(v, x, op.id!, op.escolha!);
    case 'caso': {
      const c = casoEmp54(v, op.id!)!;
      const o = c.caso.opcoes.find(y => y.id === op.escolha)!;
      const t = o.fazer(ctxEmp(v, x, c.atleta, c.caso.id));
      x.casos = x.casos.filter(id => id !== op.id);
      x.vistos[c.caso.id] = a;
      nota(x, a, `${c.titulo} (${c.atleta.nome}): ${t}`);
      escrever(v, { texto: `${c.titulo}. ${t}`, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
      return t;
    }
  }
  return '';
}

/** A comissão sobre um contrato novo (o teto da época) e a da venda. */
function receber(v: Vida, x: Emp54, taxa: number): number {
  const lic = licenciado54(v, x) ? 1 : 0.5;
  const valor = Math.round((taxa * comissaoVenda54(v)) * lic);
  if (valor > 0) { v.financas.conta += valor; renda(x, ano(v), valor); }
  return valor;
}

function decidirNeg54(v: Vida, x: Emp54, id: string, escolha: string): string {
  const n = x.negs.find(y => y.id === id)!;
  const a = x.carteira.find(y => y.id === n.atleta)!;
  const an = ano(v);
  const r = rngDe(v.id, 'emp54_neg', id, escolha, an);
  const fechar = (taxa: number, salario: number): string => {
    const antes = a.clube;
    if (n.tipo !== 'renovacao') { a.clube = n.clube; a.nivel = n.nivel; a.pais = n.pais; }
    a.confianca = clamp(a.confianca + (salario > a.salario ? 6 : 3));
    a.salario = salario; a.ate = an + n.anos;
    x.negs = x.negs.filter(y => y.id !== id);
    x.rep = clamp(x.rep + (n.tipo === 'renovacao' ? 1 : 4));
    const ganho = taxa > 0 ? receber(v, x, taxa) : 0;
    a.comissao = Math.min(0.1, tetoComissao54(v, a.salario * 12));
    const t = n.tipo === 'renovacao'
      ? `${a.nome} renovou com ${n.clube} por ${n.anos} ${n.anos === 1 ? 'ano' : 'anos'}, ganhando ${fmt(salario)} por mês.`
      : `${a.nome} trocou ${antes ?? 'o clube'} por ${n.clube}${n.pais && !n.clube.startsWith('um clube') ? ` (${n.pais})` : ''}: venda de ${fmt(taxa)}, salário de ${fmt(salario)}. A sua parte: ${fmt(ganho)}${licenciado54(v, x) ? '' : ' (metade, sem a licença: assinou um advogado no seu lugar)'}.`;
    nota(x, an, t);
    escrever(v, { texto: t, relevancia: n.tipo === 'renovacao' ? 'cotidiano' : 'biografia', tema: 'trabalho', tom: 'bom' });
    return t;
  };
  if (escolha === 'aceitar') return fechar(n.taxa, n.salario);
  if (escolha === 'recusar') {
    x.negs = x.negs.filter(y => y.id !== id);
    if (n.tipo === 'fora') a.confianca = clamp(a.confianca - 10);
    const t = n.tipo === 'renovacao' ? `Sem renovação: ${a.nome} vai até o fim do contrato.` : `Recusou a proposta de ${n.clube} por ${a.nome}.${n.tipo === 'fora' ? ' Ele queria ir.' : ''}`;
    nota(x, an, t);
    return t;
  }
  if (escolha === 'mercado') {
    x.negs = x.negs.filter(y => y.id !== id);
    a.clube = undefined; a.ate = an;
    const t = `${a.nome} não renovou: está livre no mercado (desde a Lei Pelé, sem passe preso ao clube).`;
    nota(x, an, t);
    return t;
  }
  // pedir mais: a força do atleta e o seu nome decidem se o outro lado sobe ou vai embora.
  n.pediu = true;
  const chance = clamp(0.35 + (a.forca - 60) / 100 + (x.rep - 50) / 200, 0.1, 0.85);
  if (r.chance(chance)) {
    n.taxa = Math.round(n.taxa * 1.25 / 1000) * 1000;
    n.salario = Math.round(n.salario * 1.2 / 10) * 10;
    return `${n.clube} subiu a oferta: ${n.taxa ? `${fmt(n.taxa)} pela venda, ` : ''}${fmt(n.salario)} de salário. A proposta segue na mesa.`;
  }
  x.negs = x.negs.filter(y => y.id !== id);
  a.confianca = clamp(a.confianca - (n.tipo === 'renovacao' ? 4 : 8));
  const t = `${n.clube} não gostou do pedido e saiu da mesa.`;
  nota(x, an, t);
  return t;
}

/* ------------------------------------------------------------------ o ano */

export function anoDoEmpresario54(v: Vida): void {
  const x = empresario54De(v);
  if (!x) return;
  const an = ano(v);
  if (x.ano === an) return;
  const r = rngDe(v.id, 'emp54_ano', an);
  // As negociações não decididas caducam (a renovação sem resposta sai com os termos do clube).
  for (const n of x.negs) {
    const a = x.carteira.find(y => y.id === n.atleta);
    if (a && !a.saiu && n.tipo === 'renovacao') { a.ate = an + n.anos; a.salario = n.salario; }
  }
  x.negs = [];
  if (x.casos.length) x.rep = clamp(x.rep - x.casos.length);
  x.ano = an;
  x.casos = [];
  let comissoes = 0;
  for (const a of ativos54(x)) {
    const i = idadeAtleta54(v, a);
    // Crescer, estacionar, cair.
    const d = i <= 23 ? (a.pot - a.forca) * (0.12 + r.next() * 0.2) : i <= 29 ? r.int(-2, 3) : -r.int(2, 7);
    a.forca = clamp(Math.round(a.forca + d));
    a.pot = Math.max(a.pot, a.forca);
    if (i >= 35 + r.int(0, 3) || (i >= 32 && a.forca < 40)) { a.saiu = { ano: an, porque: 'pendurou as chuteiras' }; nota(x, an, `${a.nome} se aposentou, aos ${i} anos.`); continue; }
    // A confiança esfria sem atenção; abaixo de 25, outro empresário leva.
    if (a.cuidado === undefined || an - a.cuidado >= 2) a.confianca = clamp(a.confianca - r.int(4, 10));
    if (a.confianca < 25 && r.chance(0.6)) { a.saiu = { ano: an, porque: 'foi para outro empresário' }; nota(x, an, `${a.nome} trocou de empresário: faltou presença.`); escrever(v, { texto: `${a.nome} deixou a ${x.agencia} por outro empresário.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim' }); continue; }
    // A comissão do ano sobre o salário (sem clube, nada).
    if (a.clube) comissoes += Math.round(a.salario * 12 * Math.min(a.comissao, tetoComissao54(v, a.salario * 12)) * (licenciado54(v, x) ? 1 : 0.5));
    // O fim do contrato: a renovação (ou, sem clube, um clube novo).
    if (!a.clube || a.ate <= an) {
      const nivel = Math.max(1, Math.min(4, nivelDaForca(a.forca)));
      const clube = a.clube && r.chance(0.65) ? a.clube : clubeDe(v, nivel, r.next(), a.clube);
      const salario = salarioDeMercado54(v, { forca: a.forca, nivel: a.clube === clube ? a.nivel : nivel });
      x.negs.push({ id: `n${x.seq++}`, atleta: a.id, tipo: 'renovacao', clube, nivel: a.clube === clube ? a.nivel : nivel, taxa: 0, salario, anos: r.int(1, i >= 30 ? 1 : 3), ano: an });
      continue;
    }
    // A proposta de venda: o atleta que joga acima do clube atrai os de cima (e os de fora).
    const acima = nivelDaForca(a.forca) > a.nivel || (a.forca >= 78 && r.chance(0.35));
    if (acima && r.chance(0.55)) {
      const vaiFora = a.forca >= 74 && r.chance(0.4);
      const f = vaiFora ? clubeFora(v, r.next()) : undefined;
      const nivel = vaiFora ? 5 : Math.min(4, a.nivel + 1);
      const sal = salarioDeMercado54(v, { forca: a.forca, nivel }) * (f?.rico ? 2.5 : 1);
      x.negs.push({ id: `n${x.seq++}`, atleta: a.id, tipo: vaiFora ? 'fora' : 'venda', clube: f ? f.clube : clubeDe(v, nivel, r.next(), a.clube), nivel, pais: f?.pais, taxa: Math.round(valor54(v, { ...a, nivel }) * (f?.rico ? 1.5 : 1) * (passe54(v) ? 1.2 : 1) / 1000) * 1000, salario: Math.round(sal / 10) * 10, anos: r.int(2, 4), ano: an });
    }
  }
  if (comissoes > 0) { v.financas.conta += comissoes; renda(x, an, comissoes); }
  // A mesa: dois casos por ano, cada um com um atleta da carteira; nada volta antes de seis anos.
  const atl = ativos54(x);
  if (atl.length) {
    const pool = CASOS_EMP54.filter(c => (c.desde === undefined || an >= c.desde) && (c.ate === undefined || an <= c.ate) && (x.vistos[c.id] === undefined || an - x.vistos[c.id] >= 6));
    const usados = new Set<string>();
    for (let k = 0; k < 2 + (atl.length >= 8 ? 1 : 0) && pool.length; k++) {
      const pares = pool.flatMap(c => atl.filter(a => !usados.has(a.id) && (!c.quando || c.quando(ctxEmp(v, x, a, c.id)))).map(a => ({ c, a })));
      const p = pares.length ? pares[r.int(0, pares.length - 1)] : undefined;
      if (!p) break;
      pool.splice(pool.indexOf(p.c), 1);
      usados.add(p.a.id);
      x.casos.push(`${p.c.id}@${p.a.id}`);
    }
  }
  if (x.rep >= 70 && atl.length < 15 && r.chance(0.3)) {
    const n = novoAtleta(v, x, r, { idade: [20, 27], forca: [55, 75] });
    x.carteira.push(n);
    nota(x, an, `${n.nome}, ${n.pos} ${doClube(n.clube!)}, procurou a agência: o seu nome corre no mercado.`);
  }
  if (atl.length === 0) abalar(v, 'a agência vazia', -4, 4);
}

/** O que o empresário ganhou em cada ano (para o quadro). */
export const rendaDoAno54 = (x: Emp54, a: number) => x.renda.find(y => y.ano === a)?.valor ?? 0;
export const NOME_DIVISAO54 = (v: Vida, nivel: number, pais?: string) => (nivel === 5 ? `no exterior${pais ? ` (${pais})` : ''}` : divisaoDoNivel(nivel, paisDaVida(v)));

registrarExtra38(['empresario54'], dispEmpresario54 as never, fazerEmpresario54 as never);
registrarGanchoDoAno39(v => { anoDoEmpresario54(v); });
