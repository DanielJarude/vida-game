/**
 * O que mostrar primeiro: divulgação progressiva.
 *
 * O catálogo continua inteiro — atividades, vagas, cursos —, mas a tela não
 * despeja tudo de uma vez. Estas funções ordenam o que está AO ALCANCE pelo
 * que faz sentido para ESTA vida (o que a pessoa já fez, gosta, sabe, a
 * estrada, a formação, o momento da cabeça e do corpo) e dizem por quê.
 * O resto fica em "explorar", agrupado.
 *
 * Regra das primárias: só entra quem tem motivo (relevância acima de um
 * mínimo), até um teto pequeno. Uma vida sem motivo nenhum recebe poucas
 * ideias variadas, não a lista toda.
 */

import type { Dominio, Vida } from '../tipos';
import type { Veredito } from '../plausibilidade';
import { familiaDaTrilha } from '../dados/carreiras';
import { podeTentar } from '../plausibilidade';
import { emRecessao, idade, filhos, parceiro } from '../nucleo';
import { rngDe } from '../rng';
import { nivelDeOferta } from '../dados/lugares';
import { DE_FORMACAO } from './formacao';
import { DE_ESTUDOS, ROTINAS, descricaoDaRotina, atividadeExiste, podeComecarRotina, type ModeloRotina } from './rotinas';
import { BEM_ESTAR, fatoresHumor } from './estado';
import { habilidade } from './frentes';
import { OCUPACOES, ocupacao, type Ocupacao } from '../dados/ocupacoes';
import { degrausAcima, elegibilidade, experienciaNaTrilha, porContaPropria } from './trabalho';
import { cursoOuNulo, type Curso } from '../dados/cursos';
import { areaDaPos, nomeDaFormacao, notaParaCurso, opcoesDeCurso, temCota, type OpcaoCurso } from './escola';
import { animaisDoAbrigo, ofertasDeImoveis, ofertasDeVeiculos, type AnimalDoAbrigo, type OfertaImovel, type OfertaVeiculo } from './mercado';
import { disponivel, patrimonio, rendaPropriaMensal, seguranca, semCaixa } from './dinheiro';
import { quartosNecessarios } from './imoveis';
import { podeTerPet, seusPets } from './pets';
import { modeloMoradia, modeloVeiculo, versaoVeiculo } from '../dados/bens';
import { produto, type ProdutoInvestimento } from '../dados/investimentos';
import { condicoesImovel, condicoesVeiculo } from '../acoes';
import { semana } from './semana';
import { perfilParaVaga, type PerfilVaga } from './empregabilidade';

export interface Relevante<T> { item: T; motivo: string; pontos: number }

/** Teto das opções primárias por tela: poucas, e cada uma com motivo. */
export const MAX_PRIMARIAS = { atividades: 4, vagas: 5, cursos: 4 } as const;
const MINIMO = 1.5;

function primarias<T>(lista: Relevante<T>[], max: number): { para: Relevante<T>[]; resto: T[] } {
  const ordenada = [...lista].sort((a, b) => b.pontos - a.pontos);
  // Variedade: no máximo duas primárias pelo mesmo motivo.
  const porMotivo: Record<string, number> = {};
  const para = ordenada.filter(x => x.pontos >= MINIMO).filter(x => (porMotivo[x.motivo] = (porMotivo[x.motivo] ?? 0) + 1) <= 2).slice(0, max);
  const usados = new Set(para.map(x => x.item));
  return { para, resto: ordenada.filter(x => !usados.has(x.item)).map(x => x.item) };
}

/* ------------------------------------------------------------- Atividades */

const CATEGORIA_MOVIMENTO = new Set(['esporte', 'corpo']);
const MATERIAS_ESCOLA = new Set<Dominio>(['exatas', 'linguagens', 'ciencias', 'humanas']);

/**
 * Atividades que cabem e existem aqui, ordenadas pelo que faz sentido: o que
 * a pessoa já fez e parou, o que ela gosta, o que a cabeça ou o corpo estão
 * pedindo, a fase da vida, a família, o dinheiro.
 */
export function atividadesParaVoce(v: Vida): { para: Relevante<ModeloRotina>[]; resto: ModeloRotina[] } {
  const i = idade(v);
  const possiveis = ROTINAS.filter(m => !DE_ESTUDOS.has(m.id) && !DE_FORMACAO.has(m.id) && !v.rotinas.some(r => r.id === m.id) && atividadeExiste(v, m) && podeTentar(podeComecarRotina(v, m.id, 1)));
  const cabeca = v.mente.estresse;
  const humor = v.mente.felicidade;
  const solidao = fatoresHumor(v).some(f => f.id === 'solidao');
  const aperto = v.financas.negativado || semCaixa(v);
  const lista = possiveis.map(m => {
    let pontos = 0;
    let motivo = '';
    let maior = 0;
    const add = (p: number, porque: string) => { if (porque && p > maior) { motivo = porque; maior = p; } pontos += p; };
    const dominios = Object.keys(m.pratica ?? {}) as Dominio[];
    for (const d of dominios) {
      const f = v.caminhos.frentes[d];
      // Matérias da escola não são hobby: "já fez isso" vale para o que se escolheu fazer.
      if (!f || MATERIAS_ESCOLA.has(d)) continue;
      if (f.auge >= 30 && v.t - f.tUltimo >= 12) add(4.5, 'Você já fez isso, e fazia bem.');
      else if (f.interesse >= 60) add(f.interesse / 30, 'Você gosta disso.');
    }
    const bem = BEM_ESTAR[m.id];
    const alivio = typeof bem?.cabeca === 'number' ? bem.cabeca : 0;
    if (cabeca >= 45 && alivio < 0) add(-alivio / 3, 'Ajuda a desanuviar a cabeça.');
    if (cabeca >= 45 && alivio > 0) pontos -= alivio / 3;
    if (humor < 50 && (bem?.humor ?? 0) > 0) add((bem!.humor ?? 0) / 2, 'Anima.');
    if (v.corpo.forma < 40 && CATEGORIA_MOVIMENTO.has(m.categoria) && i >= 12) add(i >= 30 ? 2.5 : 1.5, 'O corpo anda pedindo movimento.');
    if (solidao && m.social && m.social.fluxo >= 0.8) add(2.5, 'Um lugar com gente toda semana.');
    if (aperto && m.renda && m.renda(v, 1) > 0) add(2.5, 'Um dinheiro por fora ajudaria agora.');
    if (m.id === 'tempo_familia' && (filhos(v).some(f => v.vinculos[f.id]?.convivio.includes('casa')) || parceiro(v))) add(2, 'Tempo com quem mora com você.');
    // A fase da vida: criança brinca e se mexe; adolescente procura turma.
    if (i < 12 && (m.categoria === 'esporte' || m.categoria === 'arte')) add(1, 'Coisa boa de começar criança.');
    if (i >= 12 && i < 18 && m.social && m.social.fluxo >= 1) add(0.8, 'Onde a turma está.');
    return { item: m, motivo: motivo || descricaoDaRotina(v, m), pontos };
  });
  const r = primarias(lista, MAX_PRIMARIAS.atividades);
  // Sem motivo nenhum: algumas ideias variadas (uma por categoria), não o catálogo.
  if (r.para.length === 0) {
    const vistas = new Set<string>();
    const ideias = lista.filter(x => (vistas.has(x.item.categoria) ? false : (vistas.add(x.item.categoria), true))).slice(0, 3).map(x => ({ ...x, motivo: descricaoDaRotina(v, x.item) }));
    const usados = new Set(ideias.map(x => x.item));
    return { para: ideias, resto: r.resto.filter(m => !usados.has(m)) };
  }
  return r;
}

/* ------------------------------------------------------------------ Vagas */

export interface Vaga { oc: Ocupacao; d: Veredito; perfil?: PerfilVaga }

export interface VagasEmCamadas {
  /** A sua trajetória: a estrada, a formação, o próximo degrau. */
  trajetoria: Relevante<Vaga>[];
  /** Relacionadas: vizinhas, a estrada que se transfere, o ofício que se sabe. */
  relacionadas: Relevante<Vaga>[];
  /** Esporte, arte e fé: tudo o mais que está ao alcance. */
  outras: Relevante<Vaga>[];
}

/**
 * As vagas ao alcance, em camadas pela vida acumulada: quem construiu uma
 * trajetória clara vê primeiro o que continua essa trajetória (um doutorado
 * em Nutrição → nutricionista especialista, docência superior), depois o que
 * se relaciona, e só então os outros caminhos — que continuam possíveis.
 * Um passo atrás (bem abaixo da formação ou do cargo) nunca é a primeira
 * camada.
 */
export function vagasEmCamadas(v: Vida): VagasEmCamadas {
  const atual = v.trabalho.atual ? ocupacao(v.trabalho.atual.ocupacaoId) : undefined;
  const alcance = OCUPACOES.filter(oc => !oc.concurso && oc.id !== atual?.id && oc.entrada !== 'eleicao' && oc.entrada !== 'negocio' && oc.entrada !== 'oportunidade')
    .map(oc => ({ oc, d: elegibilidade(v, oc) })).filter(x => podeTentar(x.d));
  const out: VagasEmCamadas = { trajetoria: [], relacionadas: [], outras: [] };
  // A formação superior (e a pós) aponta o rumo — mais ainda se é recente; a estrada antiga, noutra área, pesa menos com os anos.
  const superiores = v.educacao.concluidos.filter(c => ['superior', 'pos', 'mestrado', 'doutorado', 'residencia'].includes(c.nivel));
  const ultimaNaTrilha = (tr: string) => Math.max(-Infinity, ...v.trabalho.historico.filter(h => ocupacao(h.ocupacaoId).trilha === tr).map(h => h.tFim));
  for (const x of alcance) {
    const perfil = perfilParaVaga(v, x.oc);
    let pontos = perfil.compatibilidade * 1.5 + (x.d.chance ?? 0.4) * 1.5 + x.oc.nivel * 0.25;
    // A formação pesa inteira na área PRINCIPAL da vaga; numa área só aceita (computação para o drone agrícola), pouco.
    const daFormacao = !!x.oc.area && !x.oc.area.includes('qualquer') && superiores.filter(c => x.oc.area![0] === c.area || (x.oc.area!.length === 1 && x.oc.area!.includes(c.area as never)));
    if (daFormacao && daFormacao.length) pontos += 1.5 + (daFormacao.some(c => v.t - c.tFim <= 60) ? 1 : 0);
    // Experiência antiga numa área em que não se trabalha há anos (o varejo de quando estudava): continua possível, não domina.
    { const ult = ultimaNaTrilha(x.oc.trilha); if (superiores.length && atual?.trilha !== x.oc.trilha && ult > -Infinity && v.t - ult > 48 && !(daFormacao && daFormacao.length)) pontos -= 1.2; }
    if (atual && x.oc.salario < atual.salario * 0.95 && perfil.camada !== 'trajetoria') pontos -= 2;
    if (!atual && !v.trabalho.historico.length && x.oc.nivel <= 1) pontos += 1;
    if (atual && degrausAcima(atual).some(d => d.id === x.oc.id)) pontos += 3;
    const item: Relevante<Vaga> = { item: { ...x, perfil }, motivo: perfil.porque, pontos };
    (perfil.camada === 'trajetoria' ? out.trajetoria : perfil.camada === 'relacionada' ? out.relacionadas : out.outras).push(item);
  }
  for (const l of [out.trajetoria, out.relacionadas, out.outras]) l.sort((a, b) => b.pontos - a.pontos);
  // REWORK 4: o mercado existe sem o jogador — fora da sua trajetória, nem toda vaga está aberta todo ano (a cidade, o
  // setor, o momento da economia). As da trajetória e as vizinhas seguem visíveis (a sua procura não some).
  const ano = Math.floor(v.t / 12);
  const oferta = nivelDeOferta(v.moradia.municipioId);
  out.outras = out.outras.filter(x => rngDe('mercado', v.moradia.municipioId, x.item.oc.id, ano).chance(0.5 + oferta * 0.12 - (emRecessao(v) ? 0.12 : 0)));
  return out;
}

/**
 * REWORK 4: as vagas ACIMA do nível — o que a estrada de agora ainda não alcança (pedem mais experiência), para a
 * ambição ter rosto. Só da sua trilha (ou da área da sua formação), no máximo duas, com o que falta.
 */
export function vagasAcima(v: Vida): { oc: Ocupacao; falta: string }[] {
  const atual = v.trabalho.atual ? ocupacao(v.trabalho.atual.ocupacaoId) : undefined;
  const areas = new Set(v.educacao.concluidos.filter(c => c.nivel !== 'livre').map(c => c.area));
  const out: { oc: Ocupacao; falta: string }[] = [];
  for (const oc of OCUPACOES) {
    if (oc.concurso || oc.entrada || oc.id === atual?.id) continue;
    const daTrilha = atual ? oc.trilha === atual.trilha && oc.nivel >= atual.nivel + 1 : !!oc.area?.some(a => areas.has(a)) && oc.nivel >= 4;
    if (!daTrilha) continue;
    const d = elegibilidade(v, oc);
    if (d.grau === 'requisito' && /experiência|estrada/.test(d.motivo ?? '')) out.push({ oc, falta: d.motivo! });
  }
  return out.sort((a, b) => a.oc.nivel - b.oc.nivel || b.oc.salario - a.oc.salario).slice(0, 2);
}

/**
 * As primárias (poucas, com motivo) e o resto. As primárias vêm da sua
 * trajetória; sem trajetória ainda, das relacionadas; sem nada, algumas
 * para começar.
 */
export function vagasParaVoce(v: Vida): { para: Relevante<Vaga>[]; resto: Vaga[] } {
  const c = vagasEmCamadas(v);
  const semTrajetoria = !c.trajetoria.length && !c.relacionadas.length;
  const base = c.trajetoria.length ? c.trajetoria : c.relacionadas.length ? c.relacionadas : c.outras.map(x => ({ ...x, motivo: x.item.oc.nivel <= 1 ? 'Para começar.' : x.motivo }));
  // Sem trajetória ainda (o primeiro emprego), as primárias mostram caminhos DIFERENTES — uma por família de
  // carreira —, e não as cinco de maior pontuação (quase sempre o mesmo tipo de trabalho de entrada). Antes,
  // o primeiro emprego sugerido era quase sempre de cuidado ou doméstico, e ele virava a "trajetória" da vida.
  const para = semTrajetoria ? umaPorFamilia(base, MAX_PRIMARIAS.vagas) : base.slice(0, MAX_PRIMARIAS.vagas);
  const usados = new Set(para.map(x => x.item.oc.id));
  const resto = [...c.trajetoria, ...c.relacionadas, ...c.outras].filter(x => !usados.has(x.item.oc.id)).map(x => x.item);
  return { para, resto };
}

function umaPorFamilia(lista: Relevante<Vaga>[], max: number): Relevante<Vaga>[] {
  const vistas = new Set<string>();
  const out: Relevante<Vaga>[] = [];
  for (const x of lista) {
    const f = familiaDaTrilha(x.item.oc.trilha).id;
    if (vistas.has(f)) continue;
    vistas.add(f); out.push(x);
    if (out.length >= max) break;
  }
  return out.length ? out : lista.slice(0, max);
}

void habilidade; void experienciaNaTrilha; void porContaPropria;

/* ----------------------------------------------------------------- Cursos */

export interface CursoOpcoes { curso: Curso; opcoes: { o: OpcaoCurso; indice: number }[]; possivel: boolean }

/** Cursos agrupados, com as vias de entrada (a mesma lista que a matrícula usa). */
export function cursosAgrupados(v: Vida): CursoOpcoes[] {
  const por = new Map<string, { o: OpcaoCurso; indice: number }[]>();
  opcoesDeCurso(v).forEach((o, indice) => { const l = por.get(o.curso.id) ?? []; l.push({ o, indice }); por.set(o.curso.id, l); });
  // (A residência médica tem um item por especialidade: o curso vem da própria opção.)
  return [...por.entries()].map(([id, opcoes]) => ({ curso: cursoOuNulo(id) ?? opcoes[0].o.curso, opcoes, possivel: opcoes.some(x => podeTentar(x.o.veredito)) }))
    .filter(c => c.curso && !c.opcoes.every(x => x.o.veredito.grau === 'incompativel' && /concluiu/.test(x.o.veredito.motivo ?? '')));
}

/**
 * O próximo passo nos estudos: o nível seguinte da escolaridade, cursos que
 * abrem o próximo degrau da sua área, cursos que exercitam o que você faz
 * bem ou gosta.
 */
export function cursosParaVoce(v: Vida): { para: Relevante<CursoOpcoes>[]; resto: CursoOpcoes[] } {
  const lista = pontuarCursos(v, cursosAgrupados(v).filter(c => c.possivel));
  // As residências são uma escolha só (a especialidade): entre as sugestões, as duas mais alcançáveis — as outras seguem no catálogo.
  const residencias = lista.filter(x => x.item.curso.nivel === 'residencia').sort((a, b) => b.pontos - a.pontos);
  for (const x of residencias.slice(2)) x.pontos -= 4;
  const r = primarias(lista, MAX_PRIMARIAS.cursos);
  const usados = new Set(r.para.map(x => x.item.curso.id));
  return { para: r.para, resto: cursosAgrupados(v).filter(c => !usados.has(c.curso.id)) };
}

/** A relevância de cada curso para esta vida (a mesma conta das sugestões): a Formação ordena o catálogo por ela. */
export function pontuarCursos(v: Vida, cursos: CursoOpcoes[]): Relevante<CursoOpcoes>[] {
  const esc = v.educacao.escolaridade;
  const trilhas = Object.entries(v.trabalho.experiencia).filter(([, m]) => m >= 12).map(([t]) => t);
  const areasDaEstrada = new Set(OCUPACOES.filter(oc => trilhas.includes(oc.trilha)).flatMap(oc => oc.area ?? []));
  const areasFormadas = new Set(v.educacao.concluidos.filter(c => c.nivel === 'superior').map(c => c.area));
  return cursos.map(c => {
    let pontos = 0;
    let motivo = '';
    let maior = 0;
    const add = (p: number, porque: string) => { if (porque && p > maior) { motivo = porque; maior = p; } pontos += p; };
    const n = c.curso.nivel;
    if (n === 'superior' && ['medio', 'tecnico'].includes(esc)) add(1.5, 'O próximo nível da sua formação.');
    if (n === 'tecnico' && ['medio', 'medio_incompleto'].includes(esc)) add(1.2, 'Formação mais curta, com ofício.');
    if ((n === 'pos' || n === 'mestrado') && esc === 'superior') add(1, 'Depois da graduação.');
    // A pós que continua a formação que você tem (e carrega a área dela): o caminho da universidade e da especialização.
    const area = areaDaPos(v, c.curso);
    if (n === 'mestrado' && area) add(2.2, `O caminho da universidade: um ${nomeDaFormacao(c.curso, area).replace(/^Mestrado/, 'mestrado')} abre a docência em faculdade e o doutorado.`);
    if (n === 'doutorado' && area) add(3.2, `Depois do mestrado: o ${nomeDaFormacao(c.curso, area).replace(/^Doutorado/, 'doutorado')} abre a pesquisa e a universidade.`);
    if (c.curso.id === 'especializacao' && area) add(1.6, `Aprofunda o que você faz: a ${nomeDaFormacao(c.curso, area).replace(/^Especialização/, 'especialização')} conta como estrada nas vagas da área.`);
    if (areasDaEstrada.has(c.curso.area)) add(3, 'Abre portas na área em que você já trabalha.');
    for (const [d, w] of Object.entries(c.curso.pratica ?? {}) as [Dominio, number][]) {
      const f = v.caminhos.frentes[d];
      if (f && (f.habilidade >= 40 || f.interesse >= 60) && w >= 0.5) add(2.5, 'Combina com o que você faz.');
    }
    for (const [m, w] of Object.entries(c.curso.pesos ?? {}) as [Dominio, number][]) {
      const f = v.caminhos.frentes[m];
      if (f && f.habilidade >= 60 && w >= 2) add(1.5, 'Pesa as matérias em que você vai bem.');
    }
    // A pós/especialização de área definida na área em que se formou: contexto, não curso aleatório.
    if (['pos', 'residencia'].includes(n) && c.curso.area !== 'qualquer' && areasFormadas.has(c.curso.area)) add(1.8, 'Na área em que você se formou.');
    // (FIX 3.1) Formado em Medicina: a residência é o degrau seguinte — é ela que decide que médico você vai ser.
    if (n === 'residencia' && areasFormadas.has('medicina')) add(3.4, 'O próximo passo de quem se formou em Medicina: a especialidade decide as vagas, a renda e o dia a dia.');
    // Um curso técnico abaixo da graduação que você já tem não é o "próximo passo" (continua no catálogo, para quem quiser).
    if (n === 'tecnico' && ['superior', 'pos', 'mestrado', 'doutorado'].includes(esc)) pontos -= 2;
    const melhorChance = Math.max(0, ...c.opcoes.filter(x => podeTentar(x.o.veredito)).map(x => x.o.veredito.chance ?? 0.5));
    pontos += melhorChance;
    return { item: c, motivo: motivo || c.curso.descricao, pontos };
  });
}

/* ------------------------------------------------------------ Vestibular */

export interface AlvoDoEnem { curso: Curso; nota: number; corte: number; situacao: 'acima' | 'perto' | 'longe' | 'sem_nota' }

/**
 * A nota do ENEM diante dos cursos que fazem sentido para esta vida: acima
 * do corte, perto (lista de espera), longe — com o corte dito. É o "estou
 * melhorando?" de quem se prepara para o vestibular.
 */
export function alvosDoEnem(v: Vida, max = 4): AlvoDoEnem[] {
  const cota = temCota(v);
  const sup = cursosParaVoce(v);
  const lista = [...sup.para.map(x => x.item), ...sup.resto].filter(c => c.curso.nivel === 'superior' && c.curso.publica !== null && c.curso.corte > 0);
  return lista.slice(0, max).map(c => {
    const nota = notaParaCurso(v, c.curso);
    const corte = c.curso.corte - (cota ? 45 : 0);
    const situacao: AlvoDoEnem['situacao'] = nota === 0 ? 'sem_nota' : nota >= corte ? 'acima' : nota >= corte - 30 ? 'perto' : 'longe';
    return { curso: c.curso, nota, corte, situacao };
  });
}

/* ------------------------------------------------------------ Vida material */

export const MAX_PRIMARIAS_MATERIAL = { imoveis: 4, veiculos: 4, investimentos: 3, animais: 3 } as const;

/** Renda que conta para a moradia: a sua e a da parceria que mora (ou vai morar) junto. */
function rendaDaMoradia(v: Vida): number {
  const par = parceiro(v);
  return rendaPropriaMensal(v) + (par && (v.vinculos[par.p.id].convivio.includes('casa') || par.vin.romance?.estagio === 'casamento') ? par.p.renda : 0);
}

/**
 * Imóveis para alugar ou comprar, na ordem do que faz sentido: cabe no
 * orçamento, cabe a família, aceita o bicho, tem a ver com o momento.
 */
export function imoveisParaVoce(v: Vida, modo: 'aluguel' | 'venda'): { para: Relevante<OfertaImovel>[]; resto: OfertaImovel[] } {
  const ofertas = ofertasDeImoveis(v, modo);
  const renda = rendaDaMoradia(v);
  const i = idade(v);
  const junto = parceiro(v);
  const precisa = Math.max(quartosNecessarios(v), junto ? 1 : 1);
  const pets = seusPets(v).length > 0;
  const estilo = v.financas.estilo;
  const tem = disponivel(v);
  const cabem = ofertas.map(o => {
    const custo = modo === 'aluguel' ? o.aluguel : condicoesImovel(v, o.preco, true).parcela;
    const acessivel = modo === 'aluguel' ? renda > 0 ? o.aluguel <= renda * 0.35 : tem >= o.aluguel * 8 : podeTentar(condicoesImovel(v, o.preco, true).veredito) || podeTentar(condicoesImovel(v, o.preco, false).veredito);
    return { o, custo, acessivel };
  });
  // O alvo não é o mais barato: é o que cabe no jeito de viver (quanto da renda vai para a casa).
  const fracao = { apertado: 0.16, modesto: 0.23, confortavel: 0.28, folgado: 0.33 }[estilo];
  const alvo = modo === 'aluguel' ? Math.max(500, renda * fracao) : Math.max(60000, renda * fracao * 180 + tem * 0.8);
  const candidatas = cabem.filter(x => x.acessivel && x.o.quartos >= precisa && (!pets || x.o.aceitaPet) && !(x.o.modeloId === 'republica' && (i >= 30 || junto)));
  const perto = [...candidatas].sort((a, b) => Math.abs(Math.log((modo === 'aluguel' ? a.o.aluguel : a.o.preco) / alvo)) - Math.abs(Math.log((modo === 'aluguel' ? b.o.aluguel : b.o.preco) / alvo)));
  const melhor = perto[0]?.o;
  const segunda = perto[1]?.o;
  const lista: Relevante<OfertaImovel>[] = cabem.map(({ o, acessivel }) => {
    let pontos = 0;
    let motivo = '';
    const dar = (p: number, m: string) => { pontos += p; if (!motivo && p > 0) motivo = m; };
    const m = modeloMoradia(o.modeloId);
    if (!acessivel) pontos -= 6;
    if (pets && !o.aceitaPet) pontos -= 6;
    if (o === melhor) dar(2.4, modo === 'aluguel' ? 'Cabe bem no orçamento, do jeito que você vive.' : 'Uma compra do tamanho da sua renda.');
    else if (o === segunda) dar(1.6, modo === 'aluguel' ? 'Também cabe no orçamento.' : 'Outra que cabe na renda.');
    if (o.quartos >= precisa && precisa >= 2) dar(1.4, precisa >= 3 ? 'Um quarto para cada filho.' : 'Cabe a família.');
    if (o.quartos > precisa + 1) pontos -= modo === 'aluguel' ? 1.2 : 0.4;
    if (o.quartos < precisa) pontos -= 3;
    if (pets && o.aceitaPet) dar(0.6, 'Aceita animais.');
    if (modo === 'aluguel' && o.modeloId === 'republica') pontos += i < 26 && !junto ? 1.2 : i >= 30 ? -4 : -0.5;
    if (modo === 'aluguel' && o.modeloId === 'republica' && i < 26 && !junto) dar(0.1, 'Para começar, dividindo a casa.');
    if (modo === 'aluguel' && o.modeloId === 'kitnet' && i < 28 && !junto) dar(0.8, 'Um primeiro lugar só seu.');
    if ((estilo === 'confortavel' || estilo === 'folgado') && m.padrao >= 4) dar(0.8, 'Do jeito que você gosta de viver.');
    if (estilo === 'apertado' && m.padrao <= 2) dar(0.6, 'Simples e barato.');
    if (modo === 'venda' && o.estado === 'reforma') dar(0.3, 'Mais barato — mas vem com obra.');
    if (junto && o.modeloId === 'republica') pontos -= 5;
    if (!motivo) motivo = modo === 'aluguel' ? 'Disponível na cidade.' : 'À venda na cidade.';
    return { item: o, motivo, pontos };
  });
  return primarias(lista, MAX_PRIMARIAS_MATERIAL.imoveis);
}

/** Veículos de um lugar (concessionária, usados, motos), pelo que faz sentido para esta vida. */
export function veiculosParaVoce(v: Vida, lugar: OfertaVeiculo['lugar']): { para: Relevante<OfertaVeiculo>[]; resto: OfertaVeiculo[] } {
  const ofertas = ofertasDeVeiculos(v, lugar);
  const renda = rendaPropriaMensal(v);
  const familia = filhos(v).filter(f => v.vinculos[f.id]?.convivio.includes('casa')).length;
  const primeiro = !v.financas.bens.some(b => b.tipo === 'veiculo');
  const cnh = v.trabalho.licencas.includes('cnh');
  const lista: Relevante<OfertaVeiculo>[] = ofertas.map(o => {
    const m = modeloVeiculo(o.modeloId);
    const lugares = versaoVeiculo(o.versaoId)?.lugares ?? m.lugares;
    let pontos = 0;
    let motivo = '';
    const dar = (p: number, t: string) => { pontos += p; if (!motivo && p > 0) motivo = t; };
    const aVista = podeTentar(condicoesVeiculo(v, o.preco, false).veredito);
    const financiado = podeTentar(condicoesVeiculo(v, o.preco, true).veredito);
    if (!aVista && !financiado) pontos -= 6;
    if (m.cnh && !cnh) pontos -= 6;
    // O jato: quem vende pede patrimônio para manter (a venda não sai abaixo disso).
    if (m.patrimonioMin && patrimonio(v) < m.patrimonioMin) pontos -= 6;
    // O que cabe (e se pode dirigir) é o ponto de partida de uma vitrine útil: antes, um zero quilômetro que cabia no bolso nunca aparecia "para você".
    const dirige = !m.cnh || cnh;
    if (aVista && dirige) dar(1.6, 'Dá para pagar à vista.');
    else if (financiado && dirige) dar(1.2, 'Cabe financiado.');
    if (primeiro && o.usado && m.categoria === 'carro' && o.preco <= Math.max(30000, renda * 10)) dar(1.6, 'Um bom primeiro carro.');
    if (familia >= 2 && lugares >= 5 && m.conforto >= 3) dar(1.2, 'Cabe a família com folga.');
    if (familia >= 3 && lugares >= 7) dar(1.4, 'Sete lugares.');
    if (o.usado && o.estado >= 80) dar(0.8, 'Usado bem conservado.');
    if (o.usado && o.estado < 50) pontos -= 0.8;
    if (m.categoria !== 'carro' && renda > 0 && renda < 3500) dar(1.2, 'Barata de manter.');
    if (m.conforto >= 5 && renda < 25000) pontos -= 2;
    if (!motivo) motivo = o.usado ? 'Usado à venda.' : 'Zero quilômetro.';
    return { item: o, motivo, pontos };
  });
  // O resto, do mais barato ao mais caro: é assim que se olha uma vitrine.
  const { para, resto } = primarias(lista, MAX_PRIMARIAS_MATERIAL.veiculos);
  return { para, resto: [...resto].sort((a, b) => a.preco - b.preco || a.id.localeCompare(b.id)) };
}

/**
 * Onde guardar, pelo momento: sem reserva, primeiro a reserva; com reserva e
 * tempo pela frente, algo de longo prazo; perto de parar de trabalhar, renda
 * e proteção. Nunca "sempre ações".
 */
export function investimentosParaVoce(v: Vida): Relevante<ProdutoInvestimento>[] {
  const i = idade(v);
  const seg = seguranca(v);
  const out: Relevante<ProdutoInvestimento>[] = [];
  const add = (id: ProdutoInvestimento['id'], motivo: string, pontos: number) => out.push({ item: produto(id), motivo, pontos });
  if (seg.meses < 6) add('reserva', seg.meses < 1 ? 'Primeiro, uma reserva para emergência: seis meses de despesa.' : 'A reserva ainda não chega a seis meses de despesa.', 5);
  else {
    add('pos_fixado', 'Para o que você vai usar em poucos anos.', 2.5);
    if (i < 55) add('acoes', 'Para dinheiro que pode esperar dez anos ou mais — e aguentar anos ruins.', 2.2);
    if (i < 60) add('inflacao', 'Para um objetivo longo: aposentadoria, o estudo dos filhos.', 2);
    if (i >= 50) add('imobiliario', 'Para quem quer uma renda caindo todo mês.', 2.4);
  }
  return out.sort((a, b) => b.pontos - a.pontos).slice(0, MAX_PRIMARIAS_MATERIAL.investimentos);
}

/** Animais do abrigo, pelo que cabe na casa e na rotina. */
export function animaisParaVoce(v: Vida): { para: Relevante<AnimalDoAbrigo>[]; resto: AnimalDoAbrigo[] } {
  const semana_ = semanaLivre(v);
  const lista: Relevante<AnimalDoAbrigo>[] = animaisDoAbrigo(v).map(a => {
    const d = podeTerPet(v, a.especie, a.porte);
    let pontos = d.grau === 'permitido' ? 2 : d.grau === 'improvavel' ? 0.5 : -5;
    let motivo = d.grau === 'permitido' ? '' : d.motivo ?? '';
    if (a.especie === 'gato' && semana_ < 0.5) { pontos += 1; motivo ||= 'Um gato pede menos tempo que um cachorro.'; }
    if (a.idade >= 6) { pontos += 0.3; motivo ||= 'Os mais velhos são os que menos são adotados.'; }
    if (a.idade === 0) { pontos += 0.4; motivo ||= 'Filhote: dá trabalho, cresce com a casa.'; }
    return { item: a, motivo: motivo || 'Esperando uma casa.', pontos };
  });
  return primarias(lista, MAX_PRIMARIAS_MATERIAL.animais);
}

function semanaLivre(v: Vida): number {
  return semana(v).livre;
}
