/**
 * VIDA 53 · Fase 7.1 — O ASTRONAUTA. Modelo: Escada + Projeto (a missão).
 *
 * A porta é a seleção (`conteudo/acontecimentos53Espaco`): o piloto militar da Aeronáutica ou o cientista e o engenheiro,
 * no país e na época em que há programa (docs/VIDA53-FONTES.md). Depois:
 *
 *   A ESCADA   em treinamento → astronauta qualificado → especialista de missão (ou comandante, para o piloto) →
 *              chefe dos astronautas.
 *   A MISSÃO   a preparação → o lançamento → o tempo em órbita → a caminhada espacial → o retorno. O risco de cada
 *              etapa é dito antes (por mil); o jogo não mata numa missão — o acidente é a saúde, a missão abortada.
 *   O ANO      a missão cancelada, o acidente que leva colegas, a família durante o voo, a fama depois (o herói
 *              nacional: as entrevistas, as escolas, o alcance da Fase 1).
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { somarAoNome } from '../../sistemas/notoriedade';
import { anoDe } from '../../tempo';
import type { Astro53 } from './tiposEspaco53';

const ano = (v: Vida) => anoDe(v.t);
const g = (v: Vida, m: string, f: string) => (v.eu.genero === 'feminino' ? f : m);

export function astro53De(v: Vida): Astro53 | undefined {
  if (v.trabalho.atual?.ocupacaoId !== 'astronauta' || v.morte) return undefined;
  return v.astro53;
}

export const ESCADA_ASTRO53 = (v: Vida, x: Astro53) => [
  'Em treinamento', g(v, 'Astronauta qualificado', 'Astronauta qualificada'),
  x.piloto ? g(v, 'Comandante de missão', 'Comandante de missão') : 'Especialista de missão',
  g(v, 'Chefe dos astronautas', 'Chefe dos astronautas')
];
export function faltaParaSubir53(v: Vida, x: Astro53): string | undefined {
  if (x.degrau === 0) return `O treinamento básico leva dois anos (termina em ${x.desde + 2}).`;
  if (x.degrau === 1) return 'Voar a primeira missão.';
  if (x.degrau === 2) return `Três missões e quarenta e cinco anos (${x.missoes.filter(m => !m.abortada).length} missão(ões), ${idade(v)} anos).`;
  return undefined;
}

/* ------------------------------------------------------------------ a missão */

interface EscolhaMissao53 { id: string; rotulo: string; sobre: string; risco: number; feito?: string; fama?: number; saude?: number; estresse?: number; cabe?: (v: Vida, x: Astro53) => boolean; texto: string }
interface EtapaMissao53 { titulo: string; texto: (v: Vida, x: Astro53) => string; escolhas: EscolhaMissao53[] }

export const ETAPAS_MISSAO53: EtapaMissao53[] = [
  { titulo: 'A preparação', texto: (_v, x) => `A missão ${x.missao!.nome} tem data. Seis meses de simulador, procedimentos, quarentena.`, escolhas: [
    { id: 'simulador', rotulo: 'Horas extras no simulador', sobre: 'Cada pane já treinada é um risco a menos lá em cima.', risco: -3, estresse: 6, texto: 'Você treinou cada pane três vezes. No fim, o instrutor desistiu de te surpreender.' },
    { id: 'familia', rotulo: 'Passar as últimas semanas com a família', sobre: 'A família agradece. O preparo fica no mínimo exigido.', risco: 1, estresse: -6, texto: 'As últimas semanas em casa: o café da manhã sem pressa, a explicação para as crianças.' },
    { id: 'imprensa', rotulo: 'Dar as entrevistas que a agência pede', sobre: 'O país conhece o seu nome antes do voo.', risco: 0, fama: 2, texto: 'Coletivas, escolas por vídeo, a reportagem de domingo.' }
  ] },
  { titulo: 'O lançamento', texto: () => 'A contagem regressiva. Na torre, um sensor marca uma leitura estranha a quarenta minutos do lançamento.', escolhas: [
    { id: 'seguir', rotulo: 'Concordar em seguir', sobre: 'Os engenheiros dizem que está dentro da margem. Risco por mil: o maior da missão.', risco: 8, texto: 'Ignição. Oito minutos e meio sacudindo, e depois o silêncio da órbita.' },
    { id: 'adiar', rotulo: 'Pedir para adiar e checar', sobre: 'Um dia a mais na Terra; o risco cai. A agência não gosta de atraso.', risco: 3, estresse: 4, texto: 'Adiado um dia. Era um sensor com defeito. No dia seguinte, a ignição foi perfeita.' }
  ] },
  { titulo: 'O tempo em órbita', texto: () => 'Em órbita. A Terra passa pela janela dezesseis vezes por dia.', escolhas: [
    { id: 'experimentos', rotulo: 'Focar nos experimentos', sobre: 'A ciência da missão: o que se leva de volta.', risco: 1, feito: 'os experimentos completos', texto: 'Todos os experimentos concluídos. Um deles vai virar artigo com o seu nome.' },
    { id: 'escolas', rotulo: 'Falar com escolas do seu país por rádio', sobre: 'Milhares de crianças fazem perguntas ao vivo.', risco: 0, fama: 3, feito: 'a conversa com as escolas', texto: 'Uma menina perguntou se dá para ver a casa dela. Você disse que sim — e procurou.' },
    { id: 'descanso', rotulo: 'Respeitar o sono e o exercício', sobre: 'O corpo volta melhor.', risco: -1, saude: 3, texto: 'Duas horas de esteira por dia, presa por elásticos. O corpo agradeceu na volta.' }
  ] },
  { titulo: 'A caminhada espacial', texto: () => 'A caminhada espacial está no plano: seis horas do lado de fora, presa por um cabo.', escolhas: [
    { id: 'caminhar', rotulo: 'Sair', sobre: 'O momento da vida. Risco por mil: alto.', risco: 6, fama: 4, feito: 'a caminhada espacial', cabe: (_v, x) => x.degrau >= 1, texto: 'Seis horas e doze minutos do lado de fora. A Terra embaixo dos pés, sem nada no meio.' },
    { id: 'ceder', rotulo: 'Ceder a vez a um colega', sobre: 'Você fica no comando de dentro.', risco: 0, texto: 'Você coordenou de dentro. O colega voltou chorando de emoção.' }
  ] },
  { titulo: 'O retorno', texto: () => 'A reentrada: o fogo do lado de fora da janela, a desaceleração, o paraquedas.', escolhas: [
    { id: 'manual', rotulo: 'Assumir o controle manual se for preciso', sobre: 'Para quem é piloto: mais controle; mais responsabilidade.', risco: -2, cabe: (_v, x) => x.piloto, texto: 'O sistema automático hesitou. Você corrigiu a atitude na mão.' },
    { id: 'protocolo', rotulo: 'Seguir o protocolo', sobre: 'O procedimento salvou todos os que voltaram.', risco: 2, texto: 'Pouso dentro da área prevista. A equipe de resgate chegou em vinte minutos.' }
  ] }
];

export const escolhasDaMissao53 = (v: Vida, x: Astro53) => (x.missao ? (ETAPAS_MISSAO53[x.missao.etapa]?.escolhas ?? []).filter(e => !e.cabe || e.cabe(v, x)) : []);

/* ------------------------------------------------------------------ as operações */

export type OpAstro53 = { o: 'astro53'; acao: 'etapa'; escolha: string };

export function dispAstro53(v: Vida, op: OpAstro53): Veredito {
  const x = astro53De(v);
  if (!x?.missao) return bloqueio('requisito', 'Não há missão em curso.');
  return escolhasDaMissao53(v, x).some(e => e.id === op.escolha) ? PERMITIDO : bloqueio('requisito', 'Isso não cabe agora.');
}

export function fazerAstro53(v: Vida, op: OpAstro53): string {
  const x = astro53De(v)!;
  const m = x.missao!;
  const e = escolhasDaMissao53(v, x).find(y => y.id === op.escolha)!;
  const r = rngDe(v.id, 'astro53', v.t, m.etapa, e.id);
  m.risco = Math.max(1, m.risco + e.risco);
  if (e.feito) m.feitos.push(e.feito);
  if (e.fama) somarAoNome(v, 'esporte', e.fama);
  if (e.saude) v.corpo.saude = Math.round(clamp(v.corpo.saude + e.saude));
  if (e.estresse) v.mente.estresse = Math.round(clamp(v.mente.estresse + e.estresse));
  let texto = e.texto;
  // O acidente: o risco por mil da etapa (o lançamento e a caminhada pesam mais). Não mata: aborta e cobra do corpo.
  if ((m.etapa === 1 || m.etapa === 3 || m.etapa === 4) && r.chance((m.risco * (m.etapa === 1 ? 0.5 : 0.3)) / 1000)) {
    m.abortada = true;
    v.corpo.saude = Math.round(clamp(v.corpo.saude - 25));
    v.mente.estresse = Math.round(clamp(v.mente.estresse + 25));
    texto += m.etapa === 1 ? ' Mas, aos dois minutos, um motor falhou: o sistema de escape tirou a cápsula do foguete. Você sobreviveu — com as costas e a cabeça marcadas.' : ' Mas algo deu errado: uma falha obrigou a missão a voltar antes. Você chegou ferido, e vivo.';
    return texto + ' ' + encerrar(v, x, r);
  }
  m.etapa++;
  if (m.etapa >= ETAPAS_MISSAO53.length) texto += ' ' + encerrar(v, x, r);
  return texto;
}

function encerrar(v: Vida, x: Astro53, _r: Rng): string {
  const m = x.missao!;
  x.missao = undefined;
  const a = ano(v);
  const caminhada = m.feitos.includes('a caminhada espacial');
  const primeira = !x.missoes.some(y => !y.abortada);
  const texto = m.abortada ? `A missão ${m.nome} terminou antes da hora. A investigação vai levar meses.`
    : `A missão ${m.nome} voltou para casa${m.feitos.length ? `: ${m.feitos.join(', ')}` : ''}.${primeira ? ' A primeira vez é a que muda a vida.' : ''}`;
  x.missoes.push({ nome: m.nome, ano: a, texto, ...(caminhada ? { caminhada } : {}), ...(m.abortada ? { abortada: true } : {}) });
  x.livro.push({ ano: a, texto });
  if (!m.abortada) {
    // A fama depois do voo: o herói nacional (a primeira missão é a maior; o país de cooperação faz festa maior).
    somarAoNome(v, 'esporte', (primeira ? 12 : 4) + (x.cooperacao ? 6 : 0) + (caminhada ? 3 : 0));
    if (x.degrau === 1) { x.degrau = 2; x.livro.push({ ano: a, texto: `Virou ${ESCADA_ASTRO53(v, x)[2].toLowerCase()}.` }); }
    const e = v.trabalho.atual;
    if (e) e.salario = Math.round(e.salario * 1.08);
  }
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: m.abortada ? 'ruim' : 'bom' });
  return texto;
}

registrarExtra38(['astro53'], dispAstro53 as never, fazerAstro53 as never);

/* ------------------------------------------------------------------ o ano */

const NOMES_MISSAO = ['Aurora', 'Horizonte', 'Travessia', 'Cruzeiro', 'Vigia', 'Órbita Azul', 'Centenário', 'Alvorada', 'Odisseia', 'Farol'];

export function anoDoAstro53(v: Vida, r: Rng): void {
  const x = astro53De(v);
  if (!x) return;
  const a = ano(v);
  // O treinamento: dois anos.
  if (x.degrau === 0 && a >= x.desde + 2) { x.degrau = 1; x.livro.push({ ano: a, texto: `Terminou o treinamento: ${g(v, 'astronauta qualificado', 'astronauta qualificada')}, à espera de uma missão.` }); escrever(v, { texto: 'O treinamento acabou. Agora você é astronauta de verdade — e espera a sua vez.', relevancia: 'marco', tema: 'trabalho', tom: 'bom' }); }
  // O chefe dos astronautas.
  if (x.degrau === 2 && x.missoes.filter(m => !m.abortada).length >= 3 && idade(v) >= 45) { x.degrau = 3; x.livro.push({ ano: a, texto: 'Virou chefe dos astronautas: agora escala quem voa.' }); escrever(v, { texto: 'Você virou chefe dos astronautas. Agora é você quem escolhe quem voa.', relevancia: 'marco', tema: 'trabalho', tom: 'bom' }); }
  // A missão cancelada (o orçamento, o foguete que atrasou).
  if (x.missao && x.missao.etapa === 0 && r.chance(0.12)) {
    x.livro.push({ ano: a, texto: `A missão ${x.missao.nome} foi cancelada (o orçamento).` });
    escrever(v, { texto: `A missão ${x.missao.nome} foi cancelada: o orçamento não fechou. Você volta para a fila.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
    x.missao = undefined;
    return;
  }
  // O acidente com colegas (raro; uma vez a cada muitos anos).
  if ((x.vistos.acidente ?? -99) < a - 10 && r.chance(0.04)) {
    x.vistos.acidente = a;
    v.mente.estresse = Math.round(clamp(v.mente.estresse + 15));
    const t = 'Uma missão de colegas terminou em tragédia. Você foi ao enterro de farda, e voltou ao simulador na semana seguinte — porque é o que eles fariam.';
    x.livro.push({ ano: a, texto: t });
    escrever(v, { texto: t, relevancia: 'marco', tema: 'perda', tom: 'ruim' });
  }
  // A escala para uma missão (quem é qualificado; a cooperação dá uma vaga só).
  const voou = x.missoes.length;
  if (!x.missao && x.degrau >= 1 && x.degrau < 3 && !(x.cooperacao && voou >= 1) && r.chance(x.degrau === 1 ? 0.45 : 0.35)) {
    const nome = NOMES_MISSAO[(voou + a) % NOMES_MISSAO.length];
    x.missao = { nome, etapa: 0, risco: 10, feitos: [], inicio: a };
    escrever(v, { texto: `Você foi ${g(v, 'escalado', 'escalada')} para a missão ${nome}${x.cooperacao ? `, com ${x.cooperacao}` : ''}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
  }
}

registrarGanchoDoAno39(v => { if (astro53De(v)) anoDoAstro53(v, rngDe(v.id, 'astro53_ano', v.t)); });
