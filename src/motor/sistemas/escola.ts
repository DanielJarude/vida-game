/**
 * Escola e formação.
 *
 * Educação básica brasileira: creche (0-3, depende de vaga), pré-escola (4-5),
 * fundamental I (1º-5º ano), fundamental II (6º-9º), médio (1ª-3ª série).
 * Rede pública ou privada pela renda da casa — e ela muda quando a renda muda.
 *
 * Depois do médio: ENEM, SISU (com cotas), ProUni, FIES, faculdade privada,
 * EAD, técnico. Um curso existe onde existe: Medicina presencial não está
 * disponível em Tarauacá.
 */

import { epocaNaFaculdade } from '../eras/base/sociedade4';
import { COTAS_DESDE, CURSO_NORMAL, cursoExiste, nomeDoCursoNoAno, viaExiste } from '../eras/base/profissoes';
import { textoDaEpoca } from '../eras/base/anacronismos';
import { escolaMasculina } from '../eras/base/escolas71';
import { anoDaEpocaBR, deCidade71, falaDoExame, universidadeDaCidade } from '../eras/base/ensino71';
import { esperadoNaSerie, MATERIAS } from '../dados/frentes';
import { nomeDaMateria } from '../mundo/materias';
import { quemOferece } from './ensinoTecnico';
import { fraseDeConclusao } from './composicao';
import { disciplinasDoAno, gradeDoCurso, registrarAnoLetivo, registrosDoCurso } from './historicoAcademico';
import { falaALingua, perfilDaVida } from '../mundo/vida';
import { textoLocal } from '../mundo/locais';
import { paisCorrente } from '../mundo/moeda';
import { mesHistoricoCorrente } from '../eras/base/moedas';
import { perfilDoPais, temPerfil } from '../mundo/registro';
import { salarioMinimoDoPais } from '../mundo/economia';
import { doPrograma, educacaoDaVida, oPrograma, paisDaVida } from '../mundo/vida';
import { dinheiroCurto as moedaCurta } from '../texto';
import { LISTA_ESPECIALIDADES, modeloEspecialidade, type EspecialidadeMedica } from '../dados/especialidades';
import { avaliacaoDaResidencia, MOTIVO_RESIDENCIA, preparoDaResidencia } from './medicina';
import type { Rng } from '../rng';
import { clamp, rngDe } from '../rng';
import type { EscolaBasica, Escolaridade, Matricula, NivelCurso, Vida, NovoCompromisso, RegistroAcademico } from '../tipos';
import { escrever, idade, marcarFato, temFato } from '../nucleo';
import { CURSOS, curso, cursoOuNulo, type AreaFormacao, type Curso, type Materia, ROTULO_AREA } from '../dados/cursos';
import { estudarMaterias, habilidade, materiasExtremas, mediaEscolar, praticar } from './frentes';

/**
 * O nome das matérias. A de língua é a língua do lugar (REWORK 4: "recuperação em português" vazava para vidas no
 * Japão e nos EUA) — lida do país da vida que está sendo processada (`paisCorrente`, o mesmo contexto da moeda).
 */
export const NOME_MATERIA: Record<string, string> = {
  exatas: 'matemática', ciencias: 'ciências', humanas: 'história',
  // FIX pós-playtest humano: a fonte única das matérias é `mundo/materias` (a língua de onde se estuda).
  get linguagens() { return nomeDaMateria('linguagens'); }
};
import { marcar } from './marcas';
import type { Dominio } from '../tipos';
import { cidadesDoPais, economiaLocal, municipio, nivelDeOferta, nomeLugar } from '../dados/lugares';
import { bloqueio, type Veredito } from '../plausibilidade';
import { rendaPerCapita } from './domicilio';
import { flex } from '../texto';
import { anoDe } from '../tempo';
import { abalar } from './abalo';
import { bonusDoPreparo, devolutivaDoEnem } from './vestibular';
import { aoConcluir, bonusDeEstudo, instituicaoAtual, pesoNaPesquisa } from './formacao';
import { ajustarAoLugarDeFormacao } from './formacao';
import { registrarDevolutiva } from './devolutivas';
import { objetivoPorId, registrarTentativa } from './objetivos';

/** "Eletricista instalador (NR-10)" → "eletricista instalador (NR-10)": só a inicial, e só quando não é sigla. */
const minusculaInicial = (s: string) => (/^[A-ZÀ-Ú][a-zà-ú]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

const ORDEM_ESCOLARIDADE: Escolaridade[] = [
  'nenhuma', 'fundamental_incompleto', 'fundamental', 'medio_incompleto', 'medio',
  'tecnico', 'superior_incompleto', 'superior', 'pos', 'mestrado', 'doutorado'
];
export const nivelEsc = (e: Escolaridade) => ORDEM_ESCOLARIDADE.indexOf(e);
export const temEscolaridade = (v: Vida, e: Escolaridade) => nivelEsc(v.educacao.escolaridade) >= nivelEsc(e);

export const ROTULO_ESCOLARIDADE: Record<Escolaridade, string> = {
  nenhuma: 'sem escolaridade', fundamental_incompleto: 'fundamental incompleto', fundamental: 'fundamental completo',
  medio_incompleto: 'médio incompleto', medio: 'ensino médio completo', tecnico: 'técnico',
  superior_incompleto: 'superior incompleto', superior: 'superior completo', pos: 'pós-graduação',
  mestrado: 'mestrado', doutorado: 'doutorado'
};

/** A escolaridade com os nomes das etapas do país onde a pessoa mora ("fundamental completo" no Brasil, "primária completa" no Peru). */
export function rotuloEscolaridade(v: Vida, e: Escolaridade): string {
  const ed = educacaoDaVida(v);
  if (e === 'fundamental') return ed.fundamental.completo;
  if (e === 'fundamental_incompleto' && v.era && ed.pais === 'BR' && Math.floor(v.t / 12) < 1972) return 'primário';
  if (e === 'fundamental_incompleto') return `${ed.fundamental.nome} incomplet${ed.fundamental.o.startsWith('a ') ? 'a' : 'o'}`;
  if (e === 'medio') return ed.medio.completo;
  if (e === 'medio_incompleto') return `${ed.medio.nome} incomplet${ed.medio.o.startsWith('a ') ? 'a' : 'o'}`;
  return ROTULO_ESCOLARIDADE[e];
}

function subir(v: Vida, e: Escolaridade): void {
  if (nivelEsc(e) > nivelEsc(v.educacao.escolaridade)) v.educacao.escolaridade = e;
}

/** A casa consegue pagar escola particular? */
export function redeParaCasa(v: Vida): 'publica' | 'privada' {
  const pc = rendaPerCapita(v);
  return pc > 2600 ? 'privada' : 'publica';
}

/**
 * VIDA 71: o nome da série no Brasil de cada época (fontes em docs/notas/FONTES-71-jovem.md). O jogo conta nove anos de fundamental
 * e três de médio; aqui eles ganham o nome que tinham: primário e ginásio, depois 1º e 2º grau, depois a série que começava aos sete.
 */
function serieAntigaBR(b: Pick<EscolaBasica, 'etapa' | 'serie'>, ano: number): string | undefined {
  if (b.etapa === 'medio') return ano < 1931 ? `${b.serie}º ano do curso preparatório` : ano < 1942 ? `${b.serie}º ano do curso complementar` : ano < 1972 ? `${b.serie}ª série do colegial` : ano < 1997 ? `${b.serie}ª série do 2º grau` : undefined;
  if (ano < 1972) return b.serie <= 5 ? `${b.serie}º ano primário` : ano < 1942 ? `${b.serie - 5}º ano do ginásio` : `${b.serie - 5}ª série do ginásio`;
  if (ano < 2010) return b.serie === 1 ? 'classe de alfabetização' : `${b.serie - 1}ª série do ${ano < 1997 ? '1º grau' : 'fundamental'}`;
  return undefined;
}
/** "a 1ª série", "o 8º ano": o artigo do nome da série. */
export const artigoSerie = (rotulo: string): 'a' | 'o' => (/ª|^classe/.test(rotulo) ? 'a' : 'o');

export function rotuloSerie(b: EscolaBasica, pais = paisCorrente(), t = mesHistoricoCorrente()): string {
  // Os nomes das etapas são do país (o "fundamental" e o "ensino médio" do Brasil; a "primária" e a "secundária" alhures).
  const e = perfilDoPais(temPerfil(pais) ? pais : 'BR').educacao.etapas;
  if (b.etapa === 'creche') return 'creche';
  if (b.etapa === 'pre') return 'pré-escola';
  const antiga = t !== null && pais === 'BR' ? serieAntigaBR(b, Math.floor(t / 12)) : undefined;
  if (antiga) return antiga;
  if (b.etapa === 'medio') return e.serieMedio === 'série' ? `${b.serie}ª série do ${e.medio}` : `${b.serie}º ano do ${e.medio}`;
  return `${b.serie}º ano do ${e.fundamental}`;
}

function escola(v: Vida, rede: 'publica' | 'privada', etapa: EscolaBasica['etapa']): string {
  const m = municipio(v.moradia.municipioId);
  if (rede === 'privada') return etapa === 'medio' ? 'um colégio particular' : 'uma escola particular';
  const ed = educacaoDaVida(v);
  // VIDA 71: o nome da época (o grupo escolar, o ginásio) traz o próprio gênero.
  const nome = etapa === 'medio' ? ed.inst.escolaMedio : etapa === 'fundamental2' ? ed.inst.escolaGinasio ?? ed.inst.escolaFundamental : ed.inst.escolaFundamental;
  const a = escolaMasculina(nome) ? 'o' : 'a';
  if (etapa === 'medio') return `${a} ${nome} do bairro`;
  if (etapa === 'creche') return ed.etapas.publica.creche;
  return m.perfil === 'pequena' ? `${a} ${nome} da cidade` : `${a} ${nome} do bairro`;
}

/* ------------------------------------------------------------ Desempenho */

/**
 * Condições de estudo em casa: comida no prato, um canto quieto, alguém com
 * tempo para olhar o caderno. Vem da renda atual da casa, não de um carimbo
 * de origem — muda se a família sobe ou desce.
 */
export function condicoesDeEstudo(v: Vida): number {
  if (idade(v) >= 18) return 0;
  const pc = rendaPerCapita(v);
  return pc < 600 ? -7 : pc < 1200 ? -3 : pc < 2600 ? 0 : pc < 6000 ? 3 : 5;
}

/**
 * Desempenho: não há uma inteligência universal que faça alguém bom em tudo.
 * A nota vem principalmente das MATÉRIAS (cada uma com sua facilidade, seu
 * gosto e a prática de cada ano), e só um pouco da cabeça em geral; depois,
 * a postura, a casa, o trabalho e a escola.
 */
/** REWORK 9 · EDU-01: a curva do aluno típico (mora em `dados/frentes`, onde as palavras de cada matéria leem também). */
export { esperadoNaSerie };

/**
 * `estudo` (REWORK 9.5 · ROT-03): quanto do estudo em casa da dedicação aconteceu (a agenda: as vezes sem horário não
 * estudam). A dedicação só rende o que foi estudado de fato; o resto é intenção. `cansaco`: o que uma rotina que passa
 * do que se aguenta tira dos estudos (`semana.cansacoNosEstudos`, calculado pelo ano — a escola não lê a semana).
 */
export function calcularDesempenho(v: Vida, r: Rng, bonusRede: number, materias?: Materia[], presenca = 1, estudo = 1, cansaco = 0): number {
  const d = v.personalidade.tracos.disciplina;
  // REWORK 9 · EDU-01: a postura conta, mas não é destino (antes, ±10 aqui e ×1,3/×0,65 no aprendizado decidiam tudo).
  // REWORK 9.5: e a dedicação é tempo — rende na proporção das horas que acharam lugar na semana.
  const postura = (v.educacao.postura === 'dedicada' ? 7 * estudo : v.educacao.postura === 'relaxada' ? -7 : 0) + cansaco;
  // Bem-estar, cabeça e corpo: um ano doente ou para baixo rende menos na escola (sem virar fracasso).
  const casa = (v.mente.felicidade - 50) * 0.1 - Math.max(0, v.mente.estresse - 60) * 0.25 - Math.max(0, 55 - v.corpo.saude) * 0.2;
  const trabalhoPesa = v.trabalho.atual ? (v.trabalho.atual.carga === 'integral' ? -10 : -4) : 0;
  // REWORK 9: a agenda — a aula que outro compromisso atravessa é falta (`agenda.presencaNaEscola`/`presencaNoCurso`).
  const faltas = -(1 - presenca) * 20;
  // A nota compara o que a pessoa sabe com o que se espera na série (ou no curso).
  const media = materias?.length ? materias.reduce((s, m) => s + habilidade(v, m), 0) / materias.length : mediaEscolar(v);
  const esperado = materias?.length ? 52 : esperadoNaSerie(idade(v));
  // O reforço e o grupo de estudos (atividades da formação) contam aqui — a mesma rotina que ocupa a semana.
  const apoio = bonusDeEstudo(v, materias === undefined);
  // REWORK 9 · EDU-01: o que se sabe diante da série pesa mais (antes, 0,9: todo mundo ficava perto do meio), e a
  // cabeça um pouco mais — sem virar destino (o ano, a casa, a postura e o acaso continuam pesando).
  // Na escola básica (sem `materias`): a escala nova. No curso, a de sempre — adulto que volta a estudar tem as matérias
  // mais frias, e o curso tem as próprias régua e prova (a residência, o mestrado).
  const escola = !materias?.length;
  const base = (escola ? 50 : 52) + (media - esperado) * (escola ? 1.5 : 0.9) + (v.mente.cognicao - 50) * (escola ? 0.22 : 0.18) + d * 0.1 + postura + bonusRede + casa + trabalhoPesa + faltas + condicoesDeEstudo(v) + apoio;
  return clamp(Math.round(base + r.normal() * 6), 5, 100);
}

/* ------------------------------------------------- As notas do boletim */

/**
 * REWORK 9.7 · EDU-04 — a NOTA e o CONHECIMENTO são variáveis diferentes. O domínio de uma matéria (`frentes`, 0..100)
 * é o que se sabe e cresce com os anos; a nota do boletim é o desempenho daquele ano naquela matéria, numa escala
 * fechada (0..10 aqui; a tela converte para a do país). Antes, o boletim escrevia à mão o domínio na coluna da nota — e
 * a "nota" de quem tinha 7 anos era 6 e a de quem tinha 16, 45: parecia crescer sem fim, só por envelhecer.
 *
 * A nota parte do desempenho do ano (`calcularDesempenho`, que já compara o que se sabe com o que a SÉRIE pede — a
 * régua sobe com a série, então saber mais aos 16 não dá nota maior por si) e se desloca pela matéria: a forte acima, a
 * fraca abaixo, sem passar de ±2 pontos da média. O acaso de cada matéria vem de um gerador derivado (não mexe na
 * sequência da vida).
 */
export const ESCALA_PADRAO: NonNullable<ReturnType<typeof educacaoDaVida>['notas']> = { max: 10, aprovacao: 5, casas: 1 };
export const escalaDeNotas = (v: Vida) => educacaoDaVida(v).notas ?? ESCALA_PADRAO;

/** O desempenho do ano (0..100) na escala 0..10 do boletim: 40 → 5, 50 → 6, 70 → 8, 90 ou mais → 10. */
export const notaDoDesempenho = (d: number) => clamp(Math.round(d + 10) / 10, 0, 10);

/** Uma nota 0..10 na escala do país onde se estuda (o número, já arredondado nas casas da escala). */
export function notaNaEscala(v: Vida, nota10: number): number {
  const e = escalaDeNotas(v);
  const x = clamp(nota10, 0, 10) * e.max / 10;
  const f = e.casas ? 10 : 1;
  return Math.round(x * f) / f;
}

/** As notas de cada matéria no ano que fecha (0..10). */
export function notasDoAno(v: Vida, desempenho: number): NonNullable<EscolaBasica['notas']> {
  const r = rngDe(v.id, 'notas', v.t);
  const media = Math.max(1, mediaEscolar(v));
  const out: NonNullable<EscolaBasica['notas']> = {};
  for (const m of MATERIAS) {
    if (!v.caminhos.frentes[m]) continue;
    const desvio = clamp((habilidade(v, m) / media - 1) * 30, -20, 20);
    out[m as Materia] = notaDoDesempenho(desempenho + desvio + r.normal() * 3);
  }
  return out;
}

/* ------------------------------------------------------ Educação básica */

/** `presenca` (REWORK 9): quanto das aulas acontece de fato (a agenda: o turno que outro compromisso atravessa vira falta). */
export function processarEscola(v: Vida, r: Rng, presenca = 1, estudo = 1, cansaco = 0): void {
  const i = idade(v);
  const e = v.educacao;

  // Creche: depende de vaga (pública) ou de dinheiro (privada).
  if (i >= 1 && i <= 3 && !e.basica) {
    const rede = redeParaCasa(v);
    const vaga = rede === 'privada' ? r.chance(0.7) : r.chance(0.35);
    if (vaga && i === 2) {
      e.basica = { etapa: 'creche', serie: 0, rede, desempenho: 60, reprovacoes: 0 };
      escrever(v, { texto: `Começou a ir para ${escola(v, rede, 'creche')}.`, relevancia: 'cotidiano', tema: 'escola' });
    }
    return;
  }

  if (i === 4 && (!e.basica || e.basica.etapa === 'creche')) {
    const rede = redeParaCasa(v);
    e.basica = { etapa: 'pre', serie: 0, rede, desempenho: 60, reprovacoes: 0 };
    const onde = em(escola(v, rede, 'pre'));
    escrever(v, { texto: rngDe(v.id, 'pre_escola').pick([`Entrou na pré-escola, ${onde}.`, `Começou a pré-escola ${onde}: mochila de rodinha, nome bordado na camiseta.`, `Primeiro ano de pré-escola, ${onde}. Chorou três dias; no quarto, não quis voltar para casa.`, `A pré-escola começou ${onde}, com massinha, fila do lanche e uma música para cada coisa.`]), relevancia: 'cotidiano', tema: 'escola' });
    return;
  }

  const b = e.basica;
  if (!b || e.evadiu) return;

  if (b.etapa === 'pre') {
    if (i >= 6) {
      b.etapa = 'fundamental1';
      b.serie = 1;
      subir(v, 'fundamental_incompleto');
      // O primeiro dia de aula é marco do calendário (conteúdo), não daqui.
    }
    return;
  }

  // Mudança de rede quando a renda da casa muda de patamar.
  const redeIdeal = redeParaCasa(v);
  const fixa = b.integrado || (b.rede === 'privada' && temFato(v, 'bolsa_escola'));
  if (!fixa && redeIdeal !== b.rede && i < 17 && (b.serie === 1 || b.serie === 6 || b.etapa === 'medio' && b.serie === 1 || r.chance(0.3))) {
    const antes = b.rede;
    b.rede = redeIdeal;
    escrever(v, {
      texto: antes === 'privada'
        ? `O dinheiro em casa apertou e foi preciso trocar a escola particular ${escola(v, 'publica', b.etapa).replace(/^a /, 'pela ').replace(/^o /, 'pelo ').replace(/^uma /, 'por uma ')}.`
        : `Com a casa mais folgada, a família passou a pagar ${escola(v, 'privada', b.etapa)}.`,
      relevancia: 'biografia', tema: 'escola', tom: antes === 'privada' ? 'ruim' : 'neutro'
    });
    // Escola nova: o que era institucional da antiga (o time, o grêmio) acaba agora.
    ajustarAoLugarDeFormacao(v);
  }

  // As matérias do ano: a escola exercita todas; a particular, com mais estrutura.
  // REWORK 9: só aprende na aula quem está nela — o turno que o trabalho atravessa ensina menos.
  estudarMaterias(v, r, (b.rede === 'privada' ? 1.12 : 1) * (b.etapa === 'fundamental1' ? 0.85 : 1) * (0.4 + 0.6 * presenca), estudo);
  if (b.integrado) { const c = cursoOuNulo(b.integrado); if (c?.pratica) for (const [dd, w] of Object.entries(c.pratica) as [Dominio, number][]) praticar(v, r, dd, w * 0.8, 1.1); }
  b.desempenho = calcularDesempenho(v, r, b.rede === 'privada' ? 6 : 0, undefined, presenca, estudo, cansaco);
  b.notas = notasDoAno(v, b.desempenho);
  if (b.rede === 'privada' && b.etapa === 'medio') marcarFato(v, 'estudou_privada');
  // A matéria difícil às vezes vira recuperação — textura, não tragédia.
  if (b.etapa !== 'fundamental1' && b.desempenho >= 38) {
    const { fraca } = materiasExtremas(v);
    if (fraca && habilidade(v, fraca) < 30 && r.chance(0.25)) escrever(v, { texto: `Ficou de recuperação em ${NOME_MATERIA[fraca]}, e passou raspando.`, relevancia: 'cotidiano', tema: 'escola', tom: 'ruim' });
  }

  // Muito acima da idade da série: a escola regular encaminha para a EJA (15+ no fundamental, 18+ no médio), à noite,
  // onde se avança por etapas. Antes, uma adulta seguia "repetindo o 4º ano" ano após ano, com "colegas cada vez mais novos".
  if (!b.eja && b.reprovacoes >= 2 && ((b.etapa !== 'medio' && i >= 15) || (b.etapa === 'medio' && i >= 18))) {
    b.eja = true;
    escrever(v, { texto: `Com ${i} anos ${artigoSerie(rotuloSerie(b)) === 'a' ? 'na' : 'no'} ${rotuloSerie(b)}, foi para ${textoLocal(v, 'eja')}, à noite: turma de gente de todas as idades, avançando por etapas.`, relevancia: 'biografia', tema: 'escola' });
  }
  // Reprovação: nunca no 1º ano (progressão continuada), mais comum no fundamental II e médio. Na EJA, rara (as etapas são mais curtas).
  const reprova = b.serie > 1 && (b.eja ? b.desempenho < 26 && r.chance(0.3) : b.desempenho < 38 && r.chance(b.desempenho < 28 ? 0.7 : 0.35));
  // REWORK 10.5 · EDU-05: o ano letivo fechado vira registro permanente (antes, o último ano do médio nem chegava à
  // fotografia do ano: a escola acabava antes dela, e o boletim sumia com `basica`).
  registrarAnoLetivo(v, {
    nivel: 'escola', instituicao: instituicaoAtual(v)?.nome ?? (b.rede === 'privada' ? 'Escola particular' : 'Escola pública'),
    rotulo: `${rotuloSerie(b)}${b.eja ? ' (EJA)' : ''}`, pais: paisDaVida(v),
    disciplinas: (Object.entries(b.notas ?? {}) as [string, number][]).map(([m, n]) => ({ nome: NOME_MATERIA[m] ?? m, nota: n, situacao: n >= 5 ? 'aprovada' as const : 'reprovada' as const })),
    situacao: reprova ? 'reprovado' : b.etapa === 'medio' && b.serie >= 3 ? 'concluido' : 'aprovado'
  });
  if (reprova) {
    b.reprovacoes += 1;
    escrever(v, {
      texto: b.eja ? `Ficou mais um semestre na mesma etapa ${textoLocal(v, 'eja').replace(/^o /, 'do ').replace(/^a /, 'da ')}${b.reprovacoes >= 4 ? ' — o cansaço do dia pesava na aula da noite' : ''}.` : b.reprovacoes === 1 ? `Repetiu ${artigoSerie(rotuloSerie(b)) === 'a' ? 'a' : 'o'} ${rotuloSerie(b)}.`
        : b.reprovacoes === 2 ? `Repetiu de ano pela segunda vez, agora ${artigoSerie(rotuloSerie(b)) === 'a' ? 'na' : 'no'} ${rotuloSerie(b)}.`
          : `${b.reprovacoes}ª reprovação: ${artigoSerie(rotuloSerie(b)) === 'a' ? 'a' : 'o'} ${rotuloSerie(b)} de novo, com colegas cada vez mais novos.`,
      relevancia: b.eja ? 'cotidiano' : 'biografia', tema: 'escola', tom: 'ruim'
    });
    abalar(v, 'a repetência', -6, 3);
    return;
  }

  // Avança uma série
  if (b.etapa === 'fundamental1' || b.etapa === 'fundamental2') {
    if (b.serie >= 9) {
      subir(v, 'fundamental');
      b.etapa = 'medio';
      b.serie = 1;
      subir(v, 'medio_incompleto');
      escrever(v, { texto: `Terminou ${educacaoDaVida(v).fundamental.o} e começou ${educacaoDaVida(v).medio.o} ${em(escola(v, b.rede, 'medio'))}.`, relevancia: 'biografia', tema: 'escola' });
    } else {
      // Na EJA, cada ano vale por dois (as etapas juntam séries).
      b.serie = Math.min(9, b.serie + (b.eja ? 2 : 1));
      if (b.serie >= 6) b.etapa = 'fundamental2';
    }
    return;
  }

  if (b.etapa === 'medio') {
    if (b.serie >= 3) {
      // A turma se espalha: colegas levam a formação (o técnico do integrado) para a vida (`formacao`).
      const inst = instituicaoAtual(v);
      if (inst) aoConcluir(v, inst.ambiente, inst.chave, b.integrado ? cursoOuNulo(b.integrado)?.area : undefined);
      subir(v, 'medio');
      e.basica = undefined;
      marcarFato(v, 'concluiu_medio');
      // VIDA 28: o médio integrado é UMA formatura com dois diplomas — antes eram duas entradas na mesma idade ("terminou o
      // médio integrado: diploma de técnico" e "concluiu o ensino médio entre os melhores"), lidas como dois fatos.
      const integrado = b.integrado ? cursoOuNulo(b.integrado) : undefined;
      if (integrado) {
        e.concluidos.push({ cursoId: integrado.id, nome: integrado.nome, nivel: integrado.nivel, area: integrado.area, tFim: v.t, instituicao: educacaoDaVida(v).inst.tecnico, rede: 'publica', modalidade: 'presencial' });
        subir(v, 'tecnico');
        v.fatos['concluiu_integrado'] = v.t;
        marcar(v, 'formacao', `Técnico em ${integrado.nome.replace(/^Técnico em /, '')}, pelo médio integrado.`, 3);
      }
      // FIX pós-REWORK 4: a formatura do médio é desta vida (a escola, as notas, quem estava) — não a mesma frase em todas.
      const conclusao = fraseDeConclusao(v, { nucleo: `Concluiu ${educacaoDaVida(v).medio.o}${integrado ? ` integrado ao ${integrado.nome.replace(/^Técnico em /, 'técnico em ')}, com os dois diplomas` : ''}`, instituicao: inst?.nome, desempenho: b.desempenho, reprovacoes: b.reprovacoes, chave: 'medio' });
      escrever(v, {
        texto: conclusao,
        relevancia: 'marco', tema: 'escola', tom: 'bom', fio: 'escola', chave: `conclusao:medio:${v.t}`
      });
    } else {
      b.serie = Math.min(3, b.serie + (b.eja ? 2 : 1));
    }
  }
}

/**
 * TROCA DE SISTEMA EDUCACIONAL (uma mudança de país). O sistema atual passa
 * a ser o do país novo — a escola, os nomes das etapas, o exame —, e o que
 * se estudou antes vira HISTÓRICO (`historicoEscolar`), sem se perder. A
 * série é reconciliada pela idade e pela etapa (o jogo conta a escola em
 * 9 + 3 anos em todo país: a série de chegada é a equivalente, nunca um
 * recomeço do zero). O que só existe no sistema de lá fica para trás: o
 * técnico integrado de um instituto federal não continua noutro país.
 */
export function trocarDeSistemaEscolar(v: Vida, dePais: string, paraPais: string, desde: number): void {
  if (dePais === paraPais) return;
  const e = v.educacao;
  const b = e.basica;
  (e.historicoEscolar ??= []).push({ pais: dePais, desde, ate: v.t, etapa: b?.etapa, serie: b?.serie, escolaridade: e.escolaridade });
  // As notas de antes (de saves sem o país gravado) eram do sistema que fica para trás: ganham o país agora.
  for (const n of e.enem) n.pais ??= dePais;
  // O que só existe no sistema de lá (o cursinho para uma prova que aqui não há, o estudo para um concurso que aqui
  // não existe) acaba com a mudança.
  const antes = v.rotinas.length;
  // (A mesma regra de `rotinas.existeNoPais`, sem importar as rotinas — a escola é base delas.)
  v.rotinas = v.rotinas.filter(r => !(r.id === 'cursinho' && educacaoDaVida(v).aberto) && !(r.id === 'estudar_concurso' && !perfilDaVida(v).trabalho.concurso));
  if (v.rotinas.length < antes) escrever(v, { texto: 'A preparação que fazia sentido no país de antes (a prova, o concurso) ficou para trás.', relevancia: 'cotidiano', tema: 'estudo' });
  if (!b) return;
  // A rede da escola nova: a mesma conta da casa (a escola particular de lá é outra conta).
  b.rede = redeParaCasa(v);
  if (b.integrado) {
    const c = cursoOuNulo(b.integrado);
    b.integrado = undefined;
    if (c) escrever(v, { texto: `O técnico integrado (${c.nome.replace(/^Técnico em /, '')}) ficou para trás: o ensino de lá não tem esse curso junto.`, relevancia: 'cotidiano', tema: 'escola' });
  }
  const ed = educacaoDaVida(v);
  const lingua = !falaALingua(v);
  // Chegar no meio do caminho, numa língua nova, pesa nas notas do primeiro ano (a adaptação devolve).
  if (lingua) b.desempenho = clamp(b.desempenho - 14);
  else b.desempenho = clamp(b.desempenho - 4);
  const etapa = b.etapa === 'creche' || b.etapa === 'pre' ? 'a educação infantil' : `${artigoSerie(rotuloSerie(b, paraPais))} ${rotuloSerie(b, paraPais)}`;
  escrever(v, { texto: `Na escola nova, ${b.rede === 'publica' ? ed.etapas.publica[b.etapa === 'medio' ? 'medio' : b.etapa === 'creche' ? 'creche' : 'fundamental'] : 'uma escola particular'}, entrou ${etapa.replace(/^o /, 'no ').replace(/^a /, 'na ')}${lingua ? ', numa língua que ainda não era a sua' : ''}.`, relevancia: 'biografia', tema: 'escola', tom: lingua ? 'ruim' : 'neutro' });
}

/** Largar a escola — só por decisão do jogador. */
export function largarEscola(v: Vida): void {
  const b = v.educacao.basica;
  if (!b) return;
  if (b.etapa !== 'creche' && b.etapa !== 'pre') registrarAnoLetivo(v, { nivel: 'escola', instituicao: instituicaoAtual(v)?.nome ?? (b.rede === 'privada' ? 'Escola particular' : 'Escola pública'), rotulo: rotuloSerie(b), pais: paisDaVida(v), disciplinas: [], situacao: 'abandonado' });
  v.educacao.evadiu = true;
  v.educacao.basica = undefined;
  escrever(v, { texto: `Largou a escola ${artigoSerie(rotuloSerie(b)) === 'a' ? 'na' : 'no'} ${rotuloSerie(b)}.`, relevancia: 'marco', tema: 'escola', tom: 'ruim', escolha: true });
}

/** Voltar a estudar (EJA / supletivo) depois de ter largado. */
export function voltarAEstudar(v: Vida): void {
  v.educacao.evadiu = false;
  const esc = v.educacao.escolaridade;
  const etapa = nivelEsc(esc) >= nivelEsc('fundamental') ? 'medio' : 'fundamental2';
  v.educacao.basica = { etapa, serie: etapa === 'medio' ? 1 : 8, rede: 'publica', desempenho: 50, reprovacoes: 0 };
  escrever(v, { texto: `Voltou a estudar à noite, ${textoLocal(v, 'supletivo').replace(/^o /, 'no ').replace(/^a /, 'na ')}.`, relevancia: 'marco', tema: 'escola', tom: 'bom', escolha: true });
}

/* ------------------------------------------------------------------ ENEM */

export const AREAS_ENEM: Materia[] = ['exatas', 'linguagens', 'ciencias', 'humanas'];

/**
 * A nota que a preparação de hoje daria numa área, sem o acaso do dia. É a
 * MESMA conta da prova (`notasEnem` só soma o dia) — e a que Estudos mostra
 * como "onde você está" (`vestibular.estimativaParaCurso`).
 */
export function notaEsperadaArea(v: Vida, a: Materia): number {
  const hist = v.educacao.basica?.desempenho ?? 55;
  const privada = v.educacao.basica?.rede === 'privada' ? 30 : 0;
  const preparo = bonusDoPreparo(v);
  const idadeFora = v.educacao.basica ? 0 : Math.min(40, Math.max(0, idade(v) - 18) * 4);
  const postura = v.educacao.postura === 'dedicada' ? 15 : v.educacao.postura === 'relaxada' ? -15 : 0;
  // REWORK 9 · EDU-01: o que se sabe na área e o histórico pesam mais — a nota se espalha como a de verdade (antes, o
  // desvio era de uns 45 pontos: quase todo mundo entre 470 e 590).
  return 190 + habilidade(v, a) * 5 + hist * 1.8 + (v.mente.cognicao - 50) * 1.6 + privada + preparo + postura - idadeFora;
}

/** Nota do ENEM por área: cada matéria vai para um lado, e o dia pesa. */
export function notasEnem(v: Vida, r: Rng): Record<Materia, number> {
  const dia = r.normal() * 25;
  const out = {} as Record<Materia, number>;
  for (const a of AREAS_ENEM) {
    const nota = notaEsperadaArea(v, a) + dia + r.normal() * 30;
    out[a] = Math.round(clamp(nota, 320, 950));
  }
  return out;
}

export function notaEnem(v: Vida, r: Rng): number {
  const n = notasEnem(v, r);
  return Math.round(AREAS_ENEM.reduce((s, a) => s + n[a], 0) / AREAS_ENEM.length);
}

/** As notas que valem AQUI: as do exame do país onde a pessoa mora (a nota do ENEM não abre universidade nos EUA). */
export const notasDaqui = (v: Vida) => { const pais = paisDaVida(v); return v.educacao.enem.filter(x => !x.pais || x.pais === pais); };

/** Nota ponderada para um curso (o sistema de vagas usa os pesos do curso). */
export function notaParaCurso(v: Vida, c: Curso): number {
  const recentes = notasDaqui(v).filter(x => x.t > v.t - 36);
  if (!recentes.length) return 0;
  const pesos = c.pesos ?? {};
  let melhor = 0;
  for (const x of recentes) {
    if (!x.areas) { melhor = Math.max(melhor, x.nota); continue; }
    let soma = 0, total = 0;
    for (const a of AREAS_ENEM) { const w = 1 + (pesos[a] ?? 0); soma += (x.areas[a] ?? x.nota) * w; total += w; }
    melhor = Math.max(melhor, Math.round(soma / total));
  }
  return melhor;
}

export function podeFazerEnem(v: Vida): Veredito {
  const i = idade(v);
  const ed = educacaoDaVida(v);
  // Onde a universidade pública é de acesso aberto (a Argentina, o Uruguai), não há prova para entrar.
  if (ed.aberto) return bloqueio('impossivel', 'Aqui não há prova para entrar na universidade pública: a matrícula é aberta.');
  if (i < 15) return bloqueio('impossivel', `${ed.O} é para quem está terminando ${ed.medio.o}.`);
  const e = v.educacao;
  const noTerceiro = e.basica?.etapa === 'medio' && e.basica.serie >= 3;
  if (!noTerceiro && !temEscolaridade(v, 'medio') && !(e.basica?.etapa === 'medio')) {
    return bloqueio('requisito', `Precisa estar ${ed.medio.no} ou tê-lo concluído.`);
  }
  if (notasDaqui(v).some(x => anoDe(x.t) === anoDe(v.t) || x.t > v.t - 12)) {
    return bloqueio('incompativel', `${ed.O} deste ano já foi feito. A próxima prova é no ano que vem.`);
  }
  return { grau: 'permitido' };
}

export function fazerEnem(v: Vida, r: Rng): number {
  const areas = notasEnem(v, r);
  const nota = Math.round(AREAS_ENEM.reduce((s, a) => s + areas[a], 0) / AREAS_ENEM.length);
  const anterior = notasDaqui(v).reduce((m, x) => Math.max(m, x.nota), 0);
  const ed = educacaoDaVida(v);
  v.educacao.enem.push({ t: v.t, nota, areas, pais: ed.pais, exame: ed.nome });
  const faixa = nota >= 750 ? 'uma nota que abre quase qualquer porta' : nota >= 650 ? 'uma boa nota' : nota >= 520 ? 'uma nota mediana' : 'uma nota baixa';
  const fez = ed.prova ? `Fez ${ed.o}` : `Fechou ${ed.o}`;
  const texto = anterior === 0
    ? `${fez} pela primeira vez: ${nota} — ${faixa}.`
    : nota > anterior ? `${fez} de novo e subiu para ${nota}.` : `${fez} de novo: ${nota}, sem melhorar.`;
  escrever(v, { texto, relevancia: anterior === 0 || nota > anterior + 40 ? 'biografia' : 'cotidiano', tema: 'estudo', tom: nota >= 650 ? 'bom' : nota < 500 ? 'ruim' : 'neutro', escolha: true });
  devolutivaDoEnem(v, areas);
  return nota;
}

export const melhorNotaRecente = (v: Vida) =>
  notasDaqui(v).filter(x => x.t > v.t - 36).reduce((m, x) => Math.max(m, x.nota), 0);

/* ---------------------------------------------------------- Ingresso */

export type Via = 'sisu' | 'privada' | 'prouni' | 'fies' | 'ead' | 'selecao_publica';

export interface OpcaoCurso {
  curso: Curso;
  via: Via;
  modalidade: 'presencial' | 'ead';
  rede: 'publica' | 'privada';
  mensalidade: number;
  veredito: Veredito;
  /** Onde o curso é (outra cidade exige mudança). */
  municipioId: string;
  observacao?: string;
  /** Residência médica: a especialidade desta vaga (cada especialidade é uma seleção própria). */
  especialidade?: EspecialidadeMedica;
}

function temFormacaoNaArea(v: Vida, area: string, nivel?: NivelCurso): boolean {
  return v.educacao.concluidos.some(c => (area === 'qualquer' || c.area === area) && (!nivel || c.nivel === nivel));
}

/** Cotas (Lei 12.711): estudou em escola pública e tem renda per capita baixa. */
export function temCota(v: Vida): boolean {
  // Só onde a lei reserva vagas (no Brasil, a Lei 12.711); o teto é o salário mínimo do país.
  return educacaoDaVida(v).cotas && !temFato(v, 'estudou_privada') && rendaPerCapita(v) <= 1.5 * salarioMinimoDoPais(paisDaVida(v));
}

export function requisitoDoCurso(v: Vida, c: Curso): Veredito | null {
  const i = idade(v);
  const e = v.educacao;
  if (e.matricula) return bloqueio('incompativel', `Já está cursando ${nomeDaMatricula(v, e.matricula)}.`);
  if (e.concluidos.some(x => x.cursoId === c.id)) return bloqueio('incompativel', 'Já concluiu este curso.');
  if (c.idadeMin && i < c.idadeMin) return bloqueio('requisito', `A partir dos ${c.idadeMin} anos.`);
  if (c.teste && habilidade(v, c.teste.dominio) < c.teste.minimo) return bloqueio('requisito', `O curso tem prova de habilidade específica, e ainda falta preparo em ${c.teste.dominio === 'musica' ? 'música' : 'interpretação'}.`);
  if (c.nivel === 'livre') {
    if (i < 15) return bloqueio('impossivel', 'Os cursos de qualificação são a partir dos 15.');
    return null;
  }
  if (c.nivel === 'tecnico') {
    if (i < 15) return bloqueio('impossivel', `Curso técnico é a partir ${educacaoDaVida(v).medio.do}.`);
    if (!temEscolaridade(v, 'medio') && !(e.basica?.etapa === 'medio' && e.basica.serie >= 2)) {
      return bloqueio('requisito', `Técnico exige estar no 2º ano ${educacaoDaVida(v).medio.do} ou tê-lo concluído.`);
    }
    return null;
  }
  if (c.nivel === 'superior') {
    if (!temEscolaridade(v, 'medio')) return bloqueio('requisito', `Faculdade exige ${educacaoDaVida(v).medio.completo}.`);
    return null;
  }
  // pós, residência, mestrado, doutorado
  if (!temEscolaridade(v, 'superior')) return bloqueio('requisito', 'Exige graduação concluída.');
  if (c.requerArea && !temFormacaoNaArea(v, c.requerArea, 'superior')) {
    return bloqueio('requisito', `Exige graduação em ${ROTULO_AREA[c.requerArea]}.`);
  }
  if (c.nivel === 'doutorado' && !temFormacaoNaArea(v, 'qualquer', 'mestrado')) return bloqueio('requisito', 'Doutorado exige mestrado.');
  return null;
}

/** Todas as formas de fazer cada curso a partir de onde a pessoa mora. */
export function opcoesDeCurso(v: Vida): OpcaoCurso[] {
  const aqui = v.moradia.municipioId;
  const oferta = nivelDeOferta(aqui);
  const local = economiaLocal(aqui);
  // ERAS HISTÓRICAS: a cota federal só a partir da Lei 12.711/2012 (vida contemporânea: como sempre).
  const cota = temCota(v) && !(v.era && anoDe(v.t) < COTAS_DESDE);
  const pc = rendaPerCapita(v);
  const opcoes: OpcaoCurso[] = [];
  // A universidade do país onde se mora: como se entra (prova, acesso aberto, candidatura), quanto a pública
  // cobra, que bolsa e que crédito existem (`mundo/paises`, campo `educacao`).
  const ed = educacaoDaVida(v);
  const bolsa = ed.bolsa;
  const credito = ed.credito;
  const minimo = salarioMinimoDoPais(paisDaVida(v));

  for (const c0 of CURSOS) {
    // ERAS HISTÓRICAS: o curso que ainda não existe fica de fora; o de nome recente aparece com o nome de então.
    if (!cursoExiste(v, c0.id)) continue;
    const nomeNoAno = nomeDoCursoNoAno(v, c0.id, c0.nome);
    const c = nomeNoAno === c0.nome ? c0 : { ...c0, nome: nomeNoAno };
    const req = requisitoDoCurso(v, c);
    const mens = Math.round(c.mensalidade * local.custo / 10) * 10;
    const add = (o: Omit<OpcaoCurso, 'curso' | 'municipioId'> & { municipioId?: string }) => {
      if (v.era && !viaExiste(v, o.via)) return; // ProUni, FIES e EAD só depois das leis que os criaram
      // ERAS v4: a universidade da época — a porta que a lei ou a instituição fechava, e a chance que a classe e o costume
      // davam (`eras/base/sociedade4.epocaNaFaculdade`). Contemporânea: nada muda.
      if (v.era && c.nivel !== 'livre' && c.nivel !== 'tecnico') {
        const ep = epocaNaFaculdade(v);
        if (ep.bloqueio) o = { ...o, veredito: { grau: ep.bloqueio.barreira.natureza === 'lei' ? 'ilegal' : 'requisito', motivo: `${ep.bloqueio.barreira.texto}${ep.bloqueio.barreira.alternativa ? ` ${ep.bloqueio.barreira.alternativa}` : ''}` } };
        else if (ep.fator < 0.999 && o.veredito.chance !== undefined) {
          const chance = Math.max(0.02, o.veredito.chance * ep.fator);
          const motivo = ep.pesos[0] ? ep.pesos[0].barreira.texto : 'Na época, quase só os filhos de famílias com dinheiro chegavam à universidade.';
          o = { ...o, veredito: { ...o.veredito, chance, ...(chance < 0.3 ? { grau: 'improvavel' as const, motivo } : {}) } };
        }
      }
      opcoes.push({ curso: c, municipioId: o.municipioId ?? aqui, ...o, ...(v.era && o.observacao ? { observacao: falaDoExame(textoDaEpoca(v, o.observacao)) } : {}), veredito: req ?? (v.era && o.veredito.motivo ? { ...o.veredito, motivo: falaDoExame(textoDaEpoca(v, o.veredito.motivo)) } : o.veredito) });
    };

    // FIX pós-playtest humano: o curso técnico existe onde uma ESCOLA técnica o oferece (`ensinoTecnico` — o catálogo
    // de cada escola da cidade); não havendo aqui, na capital; não havendo nem lá, não há essa porta presencial.
    // VIDA 71: o curso normal tem escola própria (a escola normal), não a escola técnica.
    const tecnico = c.nivel === 'tecnico' && c.id !== CURSO_NORMAL;
    const ofereceTec = (cidade: string, publica: boolean) => !!quemOferece(cidade, c.id, publica);
    // Rede pública presencial
    if (c.publica !== null && (!tecnico || ofereceTec(aqui, true) || ofereceTec(capitalDoEstado(aqui), true))) {
      const existeAqui = tecnico ? ofereceTec(aqui, true) : oferta >= c.publica;
      const lugar = existeAqui ? aqui : capitalDoEstado(aqui);
      const observacao = existeAqui ? undefined : `Não existe aqui — só em ${nomeLugar(lugar)}. Exige mudar de cidade.`;
      if (c.nivel === 'superior' && ed.aberto) {
        // Acesso aberto (a universidade pública argentina, a Udelar): a matrícula é aberta; o filtro é o primeiro ano.
        const mensP = Math.round(mens * ed.publicaCobra / 10) * 10;
        add({ via: 'sisu', modalidade: 'presencial', rede: 'publica', mensalidade: mensP, veredito: { grau: 'permitido', chance: 0.95 }, municipioId: lugar, observacao: [observacao, 'Acesso aberto: a matrícula é livre; o primeiro ano é que filtra.'].filter(Boolean).join(' ') });
      } else if (c.nivel === 'superior') {
        const nota = notaParaCurso(v, c);
        const corte = c.corte - (cota ? 45 : 0);
        const veredito: Veredito = nota === 0
          ? bloqueio('requisito', `Precisa de uma nota ${ed.do} dos últimos três anos.`)
          : nota >= corte
            ? { grau: 'permitido', chance: 1 } // VIDA 77: a nota que alcança o corte entra; recusar quem passou contradizia o número na tela
            : nota >= corte - 30
              ? { grau: 'improvavel', chance: 0.15, motivo: `Nota ${nota} abaixo do corte (~${corte}). Pode entrar na lista de espera.` }
              : bloqueio('requisito', `Nota ${nota} muito abaixo do corte (~${corte}${cota ? ', já com cota' : ''}).`);
        // Onde a pública cobra (os EUA, o Reino Unido, o Japão), a mensalidade é uma fração da particular.
        add({ via: 'sisu', modalidade: 'presencial', rede: 'publica', mensalidade: Math.round(mens * ed.publicaCobra / 10) * 10, veredito, municipioId: lugar, observacao: [observacao, cota ? 'Concorre por cota.' : '', ed.publicaDiferida && ed.publicaCobra > 0 ? `A contribuição vai para ${ed.credito?.nome ?? 'o crédito público'}: paga depois de formado.` : ''].filter(Boolean).join(' ') || undefined });
      } else {
        // qualificação e técnico públicos, residência, mestrado, doutorado: processo seletivo próprio
        if (c.nivel === 'mestrado' || c.nivel === 'doutorado') {
          // A seleção da pós tem fatores próprios (histórico, pesquisa, projeto, tentativas): a MESMA conta dá a chance e o que a tela diz.
          const a = avaliacaoDaPos(v, c);
          add({ via: 'selecao_publica', modalidade: 'presencial', rede: 'publica', mensalidade: 0, veredito: { grau: a.chance < 0.3 ? 'improvavel' : 'permitido', chance: a.chance }, municipioId: lugar, observacao: [observacao, a.leitura].filter(Boolean).join(' ') });
        } else if (c.nivel === 'residencia') {
          // Cada especialidade é uma seleção própria: duração e concorrência dela (a mesma conta dá a chance e o que a tela diz).
          const desempenho = ultimoDesempenho(v);
          const feitas = new Set(v.educacao.concluidos.filter(x => x.nivel === 'residencia').map(x => especialidadeDaResidencia(x)));
          for (const esp of LISTA_ESPECIALIDADES) {
            if (feitas.has(esp.id)) continue;
            const { chance, leitura: disputa } = avaliacaoDaResidencia(v, esp, desempenho);
            // Cada especialidade é um item próprio do catálogo (`residencia:<especialidade>`); a matrícula volta ao curso `residencia`.
            opcoes.push({ curso: { ...c, id: `residencia:${esp.id}`, nome: esp.residencia, meses: esp.meses, descricao: esp.descricao }, especialidade: esp.id, via: 'selecao_publica', modalidade: 'presencial', rede: 'publica', mensalidade: 0,
              veredito: req ?? { grau: chance < 0.3 ? 'improvavel' : 'permitido', chance }, municipioId: lugar, observacao: [observacao, disputa].filter(Boolean).join(' ') });
          }
        } else {
          const base = c.nivel === 'livre' ? 0.6 : c.nivel === 'tecnico' ? 0.5 : 0.45;
          const desempenho = v.educacao.basica?.desempenho ?? ultimoDesempenho(v);
          const chance = clamp(base + (desempenho - 60) / 100, 0.08, 0.9);
          add({ via: 'selecao_publica', modalidade: 'presencial', rede: 'publica', mensalidade: 0, veredito: { grau: chance < 0.3 ? 'improvavel' : 'permitido', chance }, municipioId: lugar, observacao });
        }
      }
    }

    // Rede privada presencial
    if (c.privada !== null && (!tecnico || ofereceTec(aqui, false) || ofereceTec(capitalDoEstado(aqui), false))) {
      const existeAqui = tecnico ? ofereceTec(aqui, false) : oferta >= c.privada;
      const lugar = existeAqui ? aqui : capitalDoEstado(aqui);
      const observacao = existeAqui ? undefined : `Não existe aqui — só em ${nomeLugar(lugar)}.`;
      add({ via: 'privada', modalidade: 'presencial', rede: 'privada', mensalidade: mens, veredito: { grau: 'permitido', chance: c.id === 'medicina' ? 0.6 : 0.95 }, municipioId: lugar, observacao });
      if (c.nivel === 'superior' && bolsa) {
        // A bolsa pública (no Brasil, o ProUni: bolsa integral para renda per capita até 1,5 SM e ENEM razoável).
        const nota = notaParaCurso(v, c);
        const prouni: Veredito = pc > bolsa.teto * minimo
          ? bloqueio('requisito', `${bolsa!.nome} é para renda familiar de até ${bolsa!.teto.toLocaleString('pt-BR')} salário mínimo por pessoa.`)
          : nota < 450 && !ed.aberto ? bloqueio('requisito', `${bolsa!.nome} exige ${ed.nome} recente com pelo menos 450 pontos.`)
            : { grau: nota >= c.corte - 60 ? 'permitido' : 'improvavel', chance: clamp(0.25 + (nota - (c.corte - 90)) / 200, 0.05, 0.8) };
        add({ via: 'prouni', modalidade: 'presencial', rede: 'privada', mensalidade: 0, veredito: prouni, municipioId: lugar, observacao });
      }
      if (c.nivel === 'superior' && credito) {
        // O crédito estudantil público (no Brasil, o FIES: renda per capita até 3 SM).
        const nota = notaParaCurso(v, c);
        const fies: Veredito = pc > (credito.teto ?? Infinity) * minimo
          ? bloqueio('requisito', `${credito!.nome} é para renda de até ${credito!.teto ?? 0} salários mínimos por pessoa.`)
          : nota < 450 && !ed.aberto ? bloqueio('requisito', `${credito!.nome} exige ${ed.nome} com pelo menos 450 pontos.`)
            : { grau: 'permitido', chance: 0.7 };
        add({ via: 'fies', modalidade: 'presencial', rede: 'privada', mensalidade: 0, veredito: fies, municipioId: lugar, observacao: `A mensalidade vira dívida a pagar depois de formado. ${observacao ?? ''}`.trim() });
      }
    }

    // EAD
    if (c.ead) {
      add({ via: 'ead', modalidade: 'ead', rede: 'privada', mensalidade: Math.round(mens * 0.32 / 10) * 10, veredito: { grau: 'permitido', chance: 0.98 } });
    }
  }
  return opcoes;
}

/** "a universidade" → "na universidade"; "uma faculdade" → "numa faculdade". */
export function em(instituicao: string): string {
  if (instituicao.startsWith('a ')) return 'na ' + instituicao.slice(2);
  if (instituicao.startsWith('o ')) return 'no ' + instituicao.slice(2);
  if (instituicao.startsWith('uma ')) return 'numa ' + instituicao.slice(4);
  if (instituicao.startsWith('um ')) return 'num ' + instituicao.slice(3);
  // VIDA 12.9: o nome próprio de uma instituição real ("Universidade de São Paulo", "Instituto Tecnológico...").
  if (/^(Universidade|Faculdade|Pontifícia|Fundação|Escola)\b/.test(instituicao)) return 'na ' + instituicao;
  if (/^(Instituto|Centro)\b/.test(instituicao) || escolaMasculina(instituicao)) return 'no ' + instituicao;
  return 'em ' + instituicao;
}

export function capitalDoEstado(id: string): string {
  const m = municipio(id);
  if (m.pais === 'BR') return CAPITAIS[m.uf] ?? id;
  // Fora do Brasil: a sede da divisão (a capital da província, do estado, da região) — ou, sem ela no catálogo, a maior cidade do país.
  const doPais = cidadesDoPais(m.pais);
  const sede = doPais.find(x => x.uf === m.uf && x.capital) ?? doPais.find(x => x.uf === m.uf && x.perfil === 'metropole');
  return (sede ?? doPais.find(x => x.perfil === 'metropole') ?? doPais.find(x => x.capitalNacional) ?? m).id;
}

const CAPITAIS: Record<string, string> = {
  AC: 'rio-branco-ac', AP: 'macapa-ap', AM: 'manaus-am', PA: 'belem-pa', RO: 'porto-velho-ro', RR: 'boa-vista-rr', TO: 'palmas-to',
  AL: 'maceio-al', BA: 'salvador-ba', CE: 'fortaleza-ce', MA: 'sao-luis-ma', PB: 'joao-pessoa-pb', PE: 'recife-pe', PI: 'teresina-pi', RN: 'natal-rn', SE: 'aracaju-se',
  DF: 'brasilia-df', GO: 'goiania-go', MT: 'cuiaba-mt', MS: 'campo-grande-ms',
  ES: 'vitoria-es', MG: 'belo-horizonte-mg', RJ: 'rio-de-janeiro-rj', SP: 'sao-paulo-sp',
  PR: 'curitiba-pr', RS: 'porto-alegre-rs', SC: 'florianopolis-sc'
};

/** O desempenho no último curso concluído (a graduação guarda o seu; saves antigos sem ele ficam no meio). */
function ultimoDesempenho(v: Vida, niveis?: string[]): number {
  const c = [...v.educacao.concluidos].filter(x => !niveis || niveis.includes(x.nivel)).sort((a, b) => b.tFim - a.tFim)[0];
  return c?.desempenho ?? 58;
}

/* ------------------------------------------------------- A seleção da pós */

export type FatorPos = 'historico' | 'pesquisa' | 'projeto';

/** Anos de preparação do projeto (e da prova) para a pós — esfria se parar por três anos. */
export function preparoDaPos(v: Vida): number {
  const t = v.fatos['pos_preparo_t'];
  if (t === undefined || v.t - t > 36) return 0;
  return Math.min(3, v.fatos['pos_preparo'] ?? 0);
}

/**
 * A seleção de mestrado ou doutorado, com os fatores separados: o histórico
 * (a nota da graduação — ou do mestrado, para o doutorado), a experiência de
 * pesquisa (iniciação, um orientador que escreva a carta), o projeto (a
 * preparação que o jogador escolhe fazer) e as tentativas anteriores (quem
 * já passou pelo processo conhece a banca). A chance, a leitura da tela e a
 * causa de uma rejeição saem desta MESMA conta.
 */
export function avaliacaoDaPos(v: Vida, c: Curso): { chance: number; fatores: Record<FatorPos, number>; obstaculo: FatorPos | 'concorrencia'; leitura: string } {
  const hist = ultimoDesempenho(v, c.nivel === 'doutorado' ? ['mestrado'] : ['superior']);
  const pesquisa = pesoNaPesquisa(v);
  const projeto = preparoDaPos(v);
  const tentativas = objetivoPorId(v, `selecao:${c.id}`)?.tentativas ?? 0;
  const fatores: Record<FatorPos, number> = { historico: (hist - 60) / 90, pesquisa, projeto: projeto * 0.08 };
  const chance = clamp(0.28 + fatores.historico + fatores.pesquisa + fatores.projeto + Math.min(0.09, tentativas * 0.03), 0.06, 0.88);
  // O que mais falta, entre o que se pode trabalhar (o histórico não muda mais): quanto cada fator ainda poderia render.
  const faltas: [FatorPos, number][] = [['projeto', 0.24 - fatores.projeto], ['pesquisa', 0.2 - fatores.pesquisa], ['historico', hist < 58 ? 0.12 : 0]];
  faltas.sort((a, b) => b[1] - a[1]);
  const obstaculo: FatorPos | 'concorrencia' = faltas[0][1] > 0.06 ? faltas[0][0] : 'concorrencia';
  const leitura = obstaculo === 'projeto' ? `O que mais pode ajudar agora: preparar o projeto de pesquisa${projeto ? ' (já começou)' : ''}.`
    : obstaculo === 'pesquisa' ? 'O que mais pesa contra: pouca experiência de pesquisa (iniciação, orientador).'
      : obstaculo === 'historico' ? 'O histórico da graduação pesa contra; o projeto compensa parte.'
        : 'Bem preparado: a seleção agora é concorrência.';
  return { chance, fatores, obstaculo, leitura };
}

/** O motivo de uma rejeição na pós, em palavras (da mesma avaliação). */
function motivoDaPos(o: ReturnType<typeof avaliacaoDaPos>['obstaculo']): string {
  return o === 'projeto' ? 'a banca achou o projeto de pesquisa pouco amadurecido'
    : o === 'pesquisa' ? 'faltou experiência de pesquisa no currículo (iniciação científica, uma carta de orientador)'
      : o === 'historico' ? 'o histórico da graduação pesou na nota final'
        : 'o projeto foi bem avaliado, mas havia mais candidatos bons do que vagas';
}

/** A universidade pública de uma cidade: na vida de época, a que já existia lá com o nome do ano; senão, a do país. */
const universidadeEm = (v: Vida, lugar: string): string => {
  const ano = anoDaEpocaBR(v);
  return (ano !== undefined ? universidadeDaCidade(ano, lugar) : undefined) ?? `${educacaoDaVida(v).inst.universidade} em ${municipio(lugar).nome}`;
};
const INSTITUICOES: Record<Via, (c: Curso, v: Vida, lugar: string) => string> = {
  sisu: (c, v, lugar) => (c.nivel === 'superior' ? universidadeEm(v, lugar) : educacaoDaVida(v).inst.tecnico),
  selecao_publica: (c, v, lugar) => c.id === CURSO_NORMAL ? `a escola normal ${deCidade71(municipio(lugar).nome)}` : c.nivel === 'livre' ? `${educacaoDaVida(v).inst.livre} em ${municipio(lugar).nome}` : c.nivel === 'tecnico' ? (quemOferece(lugar, c.id, true)?.nome ?? `${educacaoDaVida(v).inst.tecnico} em ${municipio(lugar).nome}`) : c.nivel === 'residencia' ? `o hospital universitário em ${municipio(lugar).nome}` : universidadeEm(v, lugar),
  privada: (c, _v, lugar) => c.id === CURSO_NORMAL ? `uma escola normal particular em ${municipio(lugar).nome}` : c.nivel === 'livre' ? `uma escola de cursos livres em ${municipio(lugar).nome}` : c.nivel === 'tecnico' ? (quemOferece(lugar, c.id, false)?.nome ?? `uma escola técnica particular em ${municipio(lugar).nome}`) : `uma faculdade particular em ${municipio(lugar).nome}`,
  prouni: (_c, v, lugar) => `uma faculdade particular em ${municipio(lugar).nome}, com bolsa ${doPrograma(educacaoDaVida(v).bolsa?.nome ?? 'programa público')}`,
  fies: (_c, v, lugar) => `uma faculdade particular em ${municipio(lugar).nome}, com ${oPrograma(educacaoDaVida(v).credito?.nome ?? 'crédito estudantil')}`,
  ead: () => 'uma faculdade a distância'
};

/** Tenta entrar. Devolve o texto do resultado. A mudança de cidade, se houver, é do chamador. */
export function tentarIngresso(v: Vida, r: Rng, o: OpcaoCurso): { entrou: boolean; texto: string } {
  const chance = o.veredito.chance ?? 0.9;
  const nome = o.curso.nome;
  if (!r.chance(chance)) {
    const antes = v.biografia.filter(b => b.texto.includes(nome) && b.tom === 'ruim' && b.tema === 'estudo').length;
    const texto = antes > 0
      ? r.pick([`Tentou ${nome} de novo e ficou de fora outra vez.`, `Mais uma lista de aprovados em ${nome} sem o seu nome.`, `A ${antes + 1}ª tentativa em ${nome} também não deu.`])
      : o.via === 'sisu'
      ? `Não passou em ${nome} ${educacaoDaVida(v).vagas === 'o SISU' ? 'pelo SISU' : 'pela nota'}. A nota ficou perto, mas não o bastante.`
      : o.via === 'prouni' ? `Não conseguiu a bolsa ${doPrograma(educacaoDaVida(v).bolsa?.nome ?? 'programa público')} para ${nome}.`
        : o.via === 'selecao_publica' ? `Não passou na seleção para ${nome}.`
          : `A matrícula em ${nome} não deu certo neste semestre.`;
    marcarFato(v, `tentou_${o.curso.id}_${anoDe(v.t)}`);
    if (o.especialidade) {
      // A residência também diz a causa real (a mesma avaliação que deu a chance) e fica no objetivo.
      const esp = modeloEspecialidade(o.especialidade);
      const a = avaliacaoDaResidencia(v, esp, ultimoDesempenho(v));
      const motivo = MOTIVO_RESIDENCIA[a.obstaculo];
      registrarDevolutiva(v, { tipo: 'selecao', titulo: `Seleção para a residência em ${esp.area}`, texto: `Não passou: ${motivo}.`, passou: false, perto: chance >= 0.4, falta: a.obstaculo, nivel: preparoDaResidencia(v), cursoId: 'residencia' });
      const comMotivo = `Não passou na prova da ${esp.residencia.replace(/^R/, 'r')}: ${motivo}.`;
      escrever(v, { texto: comMotivo, relevancia: 'biografia', tema: 'estudo', tom: 'ruim', escolha: true });
      return { entrou: false, texto: comMotivo };
    }
    if (o.via === 'selecao_publica' && (o.curso.nivel === 'mestrado' || o.curso.nivel === 'doutorado')) {
      // A rejeição diz a causa real (a mesma avaliação que deu a chance) e fica no objetivo.
      const a = avaliacaoDaPos(v, o.curso);
      const motivo = motivoDaPos(a.obstaculo);
      registrarDevolutiva(v, { tipo: 'selecao', titulo: `Seleção para ${nomeDaFormacao(o.curso, areaDaPos(v, o.curso))}`, texto: `Não passou: ${motivo}.`, passou: false, perto: chance >= 0.4, falta: a.obstaculo, nivel: preparoDaPos(v), cursoId: o.curso.id });
      const comMotivo = `${texto.replace(/\.$/, '')}: ${motivo}.`;
      escrever(v, { texto: comMotivo, relevancia: 'biografia', tema: 'estudo', tom: 'ruim', escolha: true });
      return { entrou: false, texto: comMotivo };
    }
    escrever(v, { texto, relevancia: 'biografia', tema: 'estudo', tom: 'ruim', escolha: true });
    return { entrou: false, texto };
  }
  if (o.especialidade) registrarTentativa(v, { id: 'selecao:residencia', titulo: 'Entrar na residência médica', passou: true });
  if (o.via === 'selecao_publica' && (o.curso.nivel === 'mestrado' || o.curso.nivel === 'doutorado')) registrarTentativa(v, { id: `selecao:${o.curso.id}`, titulo: `Entrar no ${nomeDaFormacao(o.curso, areaDaPos(v, o.curso)).replace(/^./, x => x.toLowerCase())}`, passou: true });
  const texto = `${flex(v.eu.tratamento ?? v.eu.genero, 'Aprovado', 'Aprovada')} em ${nome}, ${em(INSTITUICOES[o.via](o.curso, v, o.municipioId))}.`;
  return { entrou: true, texto };
}

/** A matrícula que a aprovação deu, como dado (entra na vida pelo sistema de compromissos). */
export function novaMatricula(v: Vida, o: OpcaoCurso): Extract<NovoCompromisso, { tipo: 'curso' }> {
  return { tipo: 'curso', cursoId: o.especialidade ? 'residencia' : o.curso.id, via: o.via, modalidade: o.modalidade, rede: o.rede, mensalidade: o.mensalidade, municipioId: o.municipioId, instituicao: INSTITUICOES[o.via](o.curso, v, o.municipioId), ...(o.especialidade ? { especialidade: o.especialidade } : {}) };
}

/** A matrícula entra de fato (depois de a vida caber, ou do plano escolhido). */
export function efetivarMatricula(v: Vida, n: Extract<NovoCompromisso, { tipo: 'curso' }>): void {
  const c = curso(n.cursoId);
  if (n.destrancar) {
    const atual = v.educacao.matricula;
    if (atual && atual.cursoId === n.cursoId) { atual.trancado = false; atual.tTrancou = undefined; }
    escrever(v, { texto: `Destrancou a matrícula e voltou para ${c.nome}.`, relevancia: 'biografia', tema: 'estudo', escolha: true });
    return;
  }
  const m: Matricula = {
    cursoId: n.cursoId,
    instituicao: n.instituicao,
    rede: n.rede,
    modalidade: n.modalidade,
    tInicio: v.t,
    mesesRestantes: n.especialidade ? modeloEspecialidade(n.especialidade).meses : n.inst129?.meses ?? c.meses,
    mensalidade: n.mensalidade,
    // A pública de contribuição diferida (HECS-HELP, Student Finance) entra pelo crédito público: nada no mês, dívida depois.
    financiamento: n.via === 'fies' || (n.rede === 'publica' && n.mensalidade > 0 && educacaoDaVida(v).publicaDiferida) ? 'fies' : n.via === 'prouni' ? 'prouni' : undefined,
    desempenho: 60,
    trancado: false,
    municipioId: n.municipioId,
    area: areaDaPos(v, c),
    ...(n.especialidade ? { especialidade: n.especialidade } : {})
  };
  if (n.via === 'fies' && !n.inst129) m.mensalidade = Math.round(c.mensalidade * economiaLocal(n.municipioId).custo);
  if (n.inst129) { m.inst129 = n.inst129; if (n.inst129.turno && n.inst129.turno !== 'integral' && n.modalidade === 'presencial') ((v.agenda ??= {}).turnos ??= {}).curso = n.inst129.turno; }
  v.educacao.matricula = m;
  // O cursinho acaba com a aprovação (a rotina é a fonte única; a preparação fica para trás).
  v.rotinas = v.rotinas.filter(x => x.id !== 'cursinho');
  if (v.educacao.cursinho !== undefined) v.educacao.cursinho = false;
  ajustarAoLugarDeFormacao(v);
  if (c.nivel === 'superior') subir(v, 'superior_incompleto');
  const g = v.eu.tratamento ?? v.eu.genero;
  const objetivo = v.educacao.objetivo?.cursoId === c.id;
  const tentativas = objetivo ? notasDaqui(v).filter(x => x.t >= v.educacao.objetivo!.t).length : 0;
  escrever(v, { texto: `${flex(g, 'Aprovado', 'Aprovada')} em ${c.nome}, ${em(m.instituicao)}.${objetivo ? (tentativas > 1 ? ` Era o curso que queria — depois de ${tentativas} tentativas.` : ' Era o curso que queria.') : ''}`, relevancia: 'marco', tema: 'estudo', tom: 'bom', escolha: true });
  if (objetivo) v.educacao.objetivo = undefined;
}

/* --------------------------------------------------- Andamento do curso */

export function processarCurso(v: Vida, r: Rng, presenca = 1, estudo = 1, cansaco = 0): void {
  const m = v.educacao.matricula;
  if (!m) return;
  if (m.trancado) {
    if (v.t - (m.tTrancou ?? v.t) >= 48) {
      fecharNoHistorico(v, m, 'cancelado');
      v.educacao.matricula = undefined;
      escrever(v, { texto: `Depois de quatro anos trancada, a matrícula em ${curso(m.cursoId).nome} foi cancelada pela instituição.`, relevancia: 'biografia', tema: 'estudo', tom: 'ruim' });
    }
    return;
  }
  const c = curso(m.cursoId);
  // O curso exercita o que ensina: quem faz Design desenha; quem faz Computação programa.
  for (const [d, w] of Object.entries(c.pratica ?? {}) as [Dominio, number][]) praticar(v, r, d, w * (m.modalidade === 'ead' ? 0.6 : 1), 1.15);
  for (const [d, w] of Object.entries(c.pesos ?? {}) as [Materia, number][]) praticar(v, r, d, Math.min(1, w * 0.3), 1);
  const materias = Object.keys(c.pesos ?? {}) as Materia[];
  m.desempenho = calcularDesempenho(v, r, c.nivel === 'residencia' || c.nivel === 'mestrado' ? 8 : c.nivel === 'livre' ? 10 : 0, materias, presenca, estudo, cansaco);
  // VIDA 46: a vida de dentro do curso (a travessia): quem virou alguém que estuda rende mais; quem empurrou, menos.
  const trav46 = v.vp44?.trav?.[`fac_${m.cursoId}_${m.tInicio}`];
  if (trav46) m.desempenho = clamp(m.desempenho + Math.round((trav46.eixos.estudo ?? 0) / 7), 5, 100);
  let atraso = 0;
  if (m.desempenho < 35 && r.chance(0.6)) atraso = 6;
  // VIDA 28: o ano anda até 12 meses do que falta; a reprovação devolve meses ao fim. Antes, quem tinha 6 meses pela
  // frente e reprovava "perdia" 6 meses e mesmo assim concluía no ano ("o curso ficou mais comprido" e "concluiu" juntos).
  m.mesesRestantes = m.mesesRestantes - Math.min(12, m.mesesRestantes) + atraso;
  // REWORK 10.5 · EDU-05: o ano do curso vira histórico — as disciplinas (da grade da área), as notas, os créditos, a
  // situação. A nota acompanha o que o curso decidiu acima: quem atrasou reprovou disciplinas; quem não, passou em todas.
  const anoDoCurso = registrosDoCurso(v, m.cursoId, m.tInicio).filter(x => x.disciplinas.length).length + 1;
  const totalDeAnos = Math.max(1, Math.ceil(c.meses / 12));
  const disciplinas = disciplinasDoAno(v, gradeDoCurso(m.area ?? c.area, c.nivel), anoDoCurso, totalDeAnos, m.desempenho, atraso > 0);
  // VIDA 12.9: o exame final (recuperação, `estudos129`) — passando em todas, o ano não atrasa.
  if (atraso > 0 && ganchos129.recuperacao?.(v, m, disciplinas)) { m.mesesRestantes = Math.max(0, m.mesesRestantes - atraso); atraso = 0; }
  const reprovadas = disciplinas.filter(d => d.situacao === 'reprovada');
  if (reprovadas.length) m.reprovacoes = (m.reprovacoes ?? 0) + reprovadas.length;
  registrarAnoLetivo(v, {
    nivel: c.nivel, instituicao: m.instituicao, cursoId: c.id, tInicioCurso: m.tInicio, pais: paisDaVida(v),
    rotulo: c.meses <= 12 ? nomeDaMatricula(v, m) : `${anoDoCurso}º ano de ${nomeDaMatricula(v, m)}`,
    disciplinas, situacao: m.mesesRestantes <= 0 ? 'concluido' : reprovadas.length ? 'reprovado' : 'aprovado'
  });
  if (atraso > 0) {
    const quais = reprovadas.map(d => d.nome);
    escrever(v, { texto: `Reprovou em ${quais.length === 1 ? quais[0] : `${quais.slice(0, -1).join(', ')} e ${quais[quais.length - 1]}`} (${c.nome}) e o curso ficou mais comprido.`, relevancia: 'cotidiano', tema: 'estudo', tom: 'ruim' });
  }
  // REWORK 9.7 · ATR-02: a faculdade já exercita a inteligência pelo estímulo do ano (`pessoa.estimuloCognitivo`, com o
  // teto e os retornos decrescentes). Antes, somava também +2 fixos por ano (+1 no técnico), por fora do teto: cinco
  // anos de faculdade valiam +10, doze de escola +3 — e passar do teto zerava o que a leitura rendia depois.
  if (m.mesesRestantes <= 0) concluirCurso(v, r, m, c);
}

/**
 * A área de uma pós-graduação que o catálogo oferece a qualquer formado
 * (especialização, mestrado, doutorado): a da formação em que ela se apoia —
 * o doutorado, a do mestrado; o mestrado e a especialização, a da graduação
 * mais recente. O MBA é de gestão para qualquer um (não herda). Cursos com
 * área própria ficam com ela.
 */
export function areaDaPos(v: Vida, c: Curso): string | undefined {
  if (c.area !== 'qualquer') return c.area;
  if (c.id === 'mba' || !['pos', 'mestrado', 'doutorado'].includes(c.nivel)) return undefined;
  const base = (niveis: NivelCurso[]) => [...v.educacao.concluidos].filter(x => niveis.includes(x.nivel) && x.area !== 'qualquer').sort((a, b) => b.tFim - a.tFim)[0]?.area;
  return (c.nivel === 'doutorado' ? base(['mestrado']) : undefined) ?? base(['superior']) ?? undefined;
}

/** O nome de uma formação com a área que ela carrega: "Doutorado em Nutrição". */
export function nomeDaFormacao(c: Curso, area?: string): string {
  if (!area || area === 'qualquer' || c.area !== 'qualquer' || c.id === 'mba') return c.nome;
  const rotulo = ROTULO_AREA[area as AreaFormacao] ?? area;
  return `${c.nome} em ${rotulo}`;
}

/** O nome do curso em andamento, com a área (para a tela e a biografia). */
export function nomeDaMatricula(v: Vida, m: Matricula = v.educacao.matricula!): string {
  const c = curso(m.cursoId);
  if (m.especialidade) return modeloEspecialidade(m.especialidade).residencia;
  return nomeDaFormacao(c, m.area ?? areaDaPos(v, c));
}

/** A especialidade de uma residência concluída (saves anteriores à escolha: clínica médica, a residência de base). */
export function especialidadeDaResidencia(x: Vida['educacao']['concluidos'][number]): EspecialidadeMedica {
  return x.especialidade ?? 'clinica';
}

function concluirCurso(v: Vida, r: Rng, m: Matricula, c: Curso): void {
  const e = v.educacao;
  { const inst = instituicaoAtual(v); if (inst) aoConcluir(v, inst.ambiente, inst.chave, m.area ?? c.area); }
  e.matricula = undefined;
  const area = m.area ?? areaDaPos(v, c) ?? c.area;
  const esp = m.especialidade ? modeloEspecialidade(m.especialidade) : undefined;
  e.concluidos.push({ cursoId: c.id, nome: esp?.residencia ?? nomeDaFormacao(c, area), nivel: c.nivel, area, tFim: v.t, instituicao: m.instituicao, rede: m.rede, modalidade: m.modalidade, fies: m.financiamento === 'fies' || undefined, desempenho: Math.round(m.desempenho), ...(esp ? { especialidade: esp.id } : {}) });
  // REWORK 4: a formatura fecha a história desta formação (`vidaEstudantil`), com o desempenho de como terminou.
  e.trajetoria = [...(e.trajetoria ?? []), { t: v.t, idade: idade(v), instituicao: m.instituicao, tipo: 'formatura', texto: `Formatura em ${esp?.residencia ?? nomeDaFormacao(c, area)}${m.desempenho >= 80 ? ', entre os melhores da turma' : m.desempenho < 45 ? ', no limite' : ''}.` }].slice(-60);
  const nivelEsc: Partial<Record<NivelCurso, Escolaridade>> = { tecnico: 'tecnico', superior: 'superior', pos: 'pos', residencia: 'pos', mestrado: 'mestrado', doutorado: 'doutorado' };
  const esc = nivelEsc[c.nivel];
  if (esc) subir(v, esc);
  const g = v.eu.genero;
  const nomeF = nomeDaFormacao(c, area);
  const titulo = c.nivel === 'superior' ? `Formou-se em ${c.nome}` : c.nivel === 'livre' ? `Terminou o curso de qualificação: ${minusculaInicial(c.nome.replace(/^Curso de /, ''))}` : c.nivel === 'tecnico' ? `Concluiu o ${c.nome}` : c.nivel === 'residencia' ? `Terminou a residência médica${esp ? ` em ${esp.area}` : ''}` : (c.nivel === 'pos' ? `Concluiu a pós (${nomeF})` : `Concluiu o ${minusculaInicial(nomeF)}`);
  const voltou = idade(v) >= 30 && c.nivel !== 'pos' && c.nivel !== 'mestrado' && c.nivel !== 'doutorado' && c.nivel !== 'residencia';
  escrever(v, { texto: fraseDeConclusao(v, { nucleo: titulo, instituicao: m.instituicao, desempenho: m.desempenho, chave: c.id, voltou }), relevancia: c.nivel === 'livre' ? 'biografia' : 'marco', tema: 'estudo', tom: 'bom' });
  marcar(v, 'formacao', `${titulo}${voltou ? `, aos ${idade(v)}` : ''}.`, c.nivel === 'livre' ? 1 : c.nivel === 'superior' || c.nivel === 'tecnico' ? 3 : 2);

  // Registros profissionais que vêm com o diploma.
  const lic = v.trabalho.licencas;
  const reg: Record<string, string> = { contabilidade: 'crc', medicina: 'crm', enfermagem: 'coren', psicologia: 'crp', engenharia_civil: 'crea', engenharia: 'crea', agro: 'crea', odontologia: 'cro', fisioterapia: 'crefito', farmacia: 'crf', veterinaria: 'crmv', servico_social: 'cress', biologia: 'crbio' };
  if (c.nivel === 'superior' && reg[c.area] && !lic.includes(reg[c.area])) lic.push(reg[c.area]);
  if (c.area === 'imoveis' && !lic.includes('creci')) lic.push('creci');
  if (c.area === 'direito' && c.nivel === 'superior') marcarFato(v, 'pode_prestar_oab');

  // FIES vira dívida.
  if (m.financiamento === 'fies') {
    const total = Math.round(m.mensalidade * c.meses * 0.85) + (m.fiesAnterior129 ?? 0);
    v.financas.dividas.push({ id: `fies${v.seq++}`, tipo: 'fies', saldo: total, jurosMes: 0.001, parcela: Math.round(total / 120), descricao: textoDaEpoca(v, `${educacaoDaVida(v).credito?.nome ?? 'Crédito estudantil'} de ${c.nome}`) });
    escrever(v, { texto: `A conta ${doPrograma(educacaoDaVida(v).credito?.nome ?? 'crédito estudantil')} chegou: ${moedaCurta(total)} a pagar nos próximos dez anos.`, relevancia: 'cotidiano', tema: 'dinheiro' });
  }
  void g; void r;
}

/** "o X" → "no X"/"do X" (a contração com o artigo do nome). */
const de = (comArtigo: string, p: 'n' | 'd') => comArtigo.replace(/^(o|a) /, (_, a: string) => `${p}${a} `);

/** O exame da ordem (no Brasil, o da OAB; o bar exam nos EUA): tentado uma vez por ano depois de formado em Direito. */
export function processarOab(v: Vida, r: Rng): void {
  if (!temFato(v, 'pode_prestar_oab') || v.trabalho.licencas.includes('oab')) return;
  const des = v.fatos['tentativas_oab'] ?? 0;
  const chance = clamp(0.3 + (v.mente.cognicao - 50) / 120 + (v.educacao.postura === 'dedicada' ? 0.15 : 0), 0.1, 0.85);
  v.fatos['tentativas_oab'] = des + 1;
  if (r.chance(chance)) {
    v.trabalho.licencas.push('oab');
    escrever(v, { texto: des === 0 ? `Passou ${de(textoLocal(v, 'exameDaOrdem'), 'n')} de primeira.` : `Passou ${de(textoLocal(v, 'exameDaOrdem'), 'n')}, na ${des + 1}ª tentativa.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
  } else if (des === 0) {
    escrever(v, { texto: `Reprovou na primeira tentativa ${de(textoLocal(v, 'exameDaOrdem'), 'd')}.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim' });
  }
}

/** VIDA 12.9 · Estudos: o que o módulo de cima (`estudos129`) registra ao carregar — o exame final e a saída com crédito. */
export const ganchos129: { recuperacao?: (v: Vida, m: Matricula, disciplinas: RegistroAcademico['disciplinas']) => boolean; aoSair?: (v: Vida, m: Matricula) => void } = {};

/** REWORK 10.5 · EDU-05: a matrícula que fecha sem formatura (trancada, abandonada, cancelada) fica no histórico. */
export function fecharNoHistorico(v: Vida, m: Matricula, situacao: 'trancado' | 'abandonado' | 'cancelado' | 'transferido'): void {
  const c = cursoOuNulo(m.cursoId);
  if (!c) return;
  // VIDA 12.9: sair do curso sem formatura (abandono, cancelamento) leva o crédito estudantil do que foi cursado (`estudos129`).
  if (situacao === 'abandonado' || situacao === 'cancelado') ganchos129.aoSair?.(v, m);
  registrarAnoLetivo(v, { nivel: c.nivel, instituicao: m.instituicao, cursoId: c.id, tInicioCurso: m.tInicio, pais: paisDaVida(v), rotulo: nomeDaMatricula(v, m), disciplinas: [], situacao });
}
