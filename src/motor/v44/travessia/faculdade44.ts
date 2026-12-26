/**
 * VIDA 46 · A FACULDADE como TRAVESSIA (modelo 9) com o GRUPO de apoio (a turma): a entrada (o trote, a calourada), o
 * meio (um momento marcante por ano — a primeira prova que deu errado, a festa, a greve, o centro acadêmico, a
 * iniciação científica, a dúvida, o intercâmbio, o trabalho em grupo, o estágio, o TCC), a saída (a formatura — ou ter
 * saído antes) e o que se leva: quem você virou ali, os amigos da turma, as memórias.
 *
 * O curso de verdade (o ingresso, as notas, as reprovações, o diploma) continua em `estudos129` e `escola`: aqui é a
 * vida de dentro. As escolhas mexem no desempenho do curso (que conta no diploma e na seleção da pós), no dinheiro e
 * na turma.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { flex } from '../../texto';
import { cursoOuNulo } from '../../dados/cursos';
import { cabeConvite71, convidar71, recusar71 } from '../../sistemas/fora71';
import { anoTemporada42 } from '../../v42/comum42';
import { sm44 } from '../criacao/criacao44';
import type { Travessia44 } from '../tipos44';
import { emCurso44, membro44, montarAno44, novaTravessia44, registrarTipoTrav44, sair44, type EscolhaTrav44, type ModeloTrav44 } from './travessia44';

const desempenho = (v: Vida, d: number) => { const m = v.educacao.matricula; if (m) m.desempenho = Math.round(clamp(m.desempenho + d, 0, 100)); };
const nomeCurso = (t: Travessia44) => String(t.sobre?.nome ?? 'o curso');
const presencial = (v: Vida) => v.educacao.matricula?.modalidade !== 'ead';
const publica = (v: Vida) => v.educacao.matricula?.rede === 'publica';
const anos = (t: Travessia44) => Number(t.sobre?.anos ?? 4);
const membro = (t: Travessia44, papel: string) => t.grupo.find(g => g.papel === papel);
const nomeDo = (t: Travessia44, papel: string) => membro(t, papel)?.nome.split(' ')[0] ?? 'alguém da turma';
const eu = (v: Vida, m: string, f: string) => flex(v.eu.genero, m, f, m);

export const MODELOS_FAC44: ModeloTrav44[] = [
  /* ------------------------------------------------ a entrada */
  { tipo: 'trote', ritual: 'entrada', quando: v => presencial(v),
    titulo: v => (anoTemporada42(v) >= 1999 ? 'O trote (e a calourada)' : 'O trote'),
    intro: v => (anoTemporada42(v) >= 1999
      ? 'Primeira semana: tinta na cara, pedágio no semáforo — e, este ano, a opção do trote solidário. À noite, a calourada.'
      : 'Primeira semana: tinta, cabelo raspado, pedágio no semáforo. Os veteranos mandam; quem foge vira assunto.'),
    escolhas: v => [
      { id: 'entrar', rotulo: 'Entrar na brincadeira', sobre: 'Tinta, risada, a turma inteira no mesmo barco.', ef: { turma: 12, mundo: 3 }, grupo: { d: 6 }, padrao: true },
      ...(anoTemporada42(v) >= 1999 ? [{ id: 'solidario', rotulo: 'O trote solidário', sobre: 'Doar sangue, arrecadar alimento: uma entrada que você conta com orgulho.', ef: { turma: 6, mundo: 6, rumo: 2 }, grupo: { d: 3 } }] : []),
      { id: 'fugir', rotulo: 'Fugir do trote', sobre: 'Ninguém raspa o seu cabelo. Ninguém sabe o seu nome também.', ef: { turma: -10 }, grupo: { d: -4 } },
      { id: 'enfrentar', rotulo: 'Enfrentar o veterano que passou do ponto', sobre: 'Vira história — para os dois lados.', ef: { turma: 4, mundo: 4, rumo: 3 }, grupo: { papel: 'veterano', d: -12 } }
    ] },
  /* ------------------------------------------------ o meio */
  { tipo: 'prova', de: 1, ate: 2, unico: true,
    titulo: () => 'A primeira prova que deu errado', intro: () => 'Cálculo, anatomia, teoria geral — tanto faz: a primeira nota vermelha da faculdade. Na escola nunca tinha sido assim.',
    escolhas: (_v, t) => [
      { id: 'turma', rotulo: `Estudar com ${nomeDo(t, 'cdf')} e a turma`, sobre: 'Madrugadas na biblioteca. Funciona — e aproxima.', ef: { estudo: 8, turma: 6 }, grupo: { papel: 'cdf', d: 10 }, efeito: v => { desempenho(v, 4); } },
      { id: 'monitoria', rotulo: 'Ir à monitoria', sobre: 'Humildade de perguntar o básico.', ef: { estudo: 10 }, efeito: v => { desempenho(v, 5); } },
      { id: 'deixar', rotulo: 'Deixar para a próxima', sobre: 'A próxima chega.', ef: { estudo: -8 }, efeito: v => { desempenho(v, -4); }, padrao: true }
    ] },
  { tipo: 'festa', de: 1, ate: 3, quando: v => presencial(v),
    titulo: () => 'A festa da atlética', intro: (_v, t) => `${nomeDo(t, 'festa')} vendeu os ingressos da festa do semestre para metade da turma. Na sexta, véspera de prova.`,
    escolhas: (_v, t) => [
      { id: 'ir', rotulo: 'Ir', sobre: 'Volta tarde, chega à prova com sono.', ef: { turma: 8, estudo: -3 }, grupo: { papel: 'festa', d: 8 }, efeito: v => { desempenho(v, -1); } },
      { id: 'exagerar', rotulo: 'Ir e não voltar cedo', sobre: `Uma das melhores noites — e ${nomeDo(t, 'festa')} conta essa história até hoje.`, ef: { turma: 10, estudo: -7, mundo: 2 }, grupo: { d: 5 }, efeito: v => { desempenho(v, -3); } },
      { id: 'estudar', rotulo: 'Ficar estudando', sobre: 'Nota boa na segunda. As fotos no grupo, no fim de semana.', ef: { estudo: 6, turma: -4 }, efeito: v => { desempenho(v, 2); }, padrao: true }
    ] },
  { tipo: 'greve', de: 1, ate: 6, unico: true, quando: v => publica(v) && anoTemporada42(v) >= 1980 && anoTemporada42(v) <= 2016,
    titulo: () => 'A greve', intro: () => 'Os professores pararam. A universidade fica meses fechada; o semestre vai se arrastar até o ano que vem.',
    escolhas: () => [
      { id: 'aderir', rotulo: 'Ir às assembleias e aos atos', sobre: 'Você aprende política de um jeito que nenhuma aula ensina.', ef: { mundo: 10, turma: 6 }, grupo: { d: 4 } },
      { id: 'sozinho', rotulo: 'Estudar sozinho, por conta', sobre: 'Quando a aula volta, você está na frente.', ef: { estudo: 8 }, efeito: v => { desempenho(v, 3); } },
      { id: 'trabalhar', rotulo: 'Arrumar um bico enquanto isso', sobre: 'Dinheiro no bolso e a primeira experiência.', ef: { rumo: 8 }, efeito: v => { v.financas.conta += sm44(v, 2); } , padrao: true }
    ] },
  { tipo: 'movimento', de: 2, ate: 4, unico: true, quando: v => presencial(v) && anoTemporada42(v) >= 1946,
    titulo: () => 'A chapa do centro acadêmico',
    intro: v => (anoTemporada42(v) >= 1964 && anoTemporada42(v) <= 1984 ? 'Em plena ditadura, montam uma chapa para o centro acadêmico. Querem você. Há quem diga que estão sendo vigiados.' : 'Estão montando uma chapa para o centro acadêmico, e querem você nela.'),
    escolhas: v => [
      { id: 'entrar', rotulo: 'Entrar na chapa', sobre: anoTemporada42(v) >= 1964 && anoTemporada42(v) <= 1984 ? 'Reuniões a portas fechadas. Coragem e medo juntos.' : 'Reuniões, campanha de sala em sala, uma eleição para ganhar.', ef: { mundo: 10, turma: 8, rumo: 4, estudo: -3 }, grupo: { d: 5 } },
      { id: 'votar', rotulo: 'Só votar', sobre: 'Acompanha de longe.', ef: { mundo: 2 }, padrao: true },
      { id: 'nao', rotulo: 'Ficar fora disso', sobre: '"Vim aqui para estudar."', ef: { estudo: 3, mundo: -4 } }
    ] },
  { tipo: 'ic', de: 2, ate: 4, unico: true,
    titulo: () => 'O convite para a pesquisa', intro: () => 'Um professor reparou no seu trabalho e convida para a iniciação científica: bolsa pequena, muito laboratório, o primeiro artigo.',
    escolhas: () => [
      { id: 'aceitar', rotulo: 'Aceitar', sobre: 'Um pé na vida acadêmica — e uma carta de recomendação no futuro.', ef: { estudo: 12, rumo: 8 }, efeito: v => { desempenho(v, 4); v.fatos.ic44 = v.t; v.financas.conta += sm44(v, 1); } },
      { id: 'recusar', rotulo: 'Recusar: prefere estagiar', sobre: 'Mercado em vez de laboratório.', ef: { rumo: 6 }, padrao: true },
      { id: 'adiar', rotulo: 'Pedir para entrar no ano que vem', sobre: 'O professor diz que vai ver. Não chama de novo.', ef: { estudo: -2 } }
    ] },
  { tipo: 'duvida', de: 2, ate: 3, unico: true,
    titulo: () => 'É isso mesmo?', intro: (_v, t) => `No meio do curso, a pergunta que todo mundo faz em silêncio: é isso mesmo que eu quero? ${nomeCurso(t)} já não parece o mesmo do primeiro dia.`,
    escolhas: (_v, t) => [
      { id: 'seguir', rotulo: 'Seguir: a dúvida faz parte', sobre: 'Termina o que começou.', ef: { rumo: 6, estudo: 2 }, padrao: true },
      { id: 'conversar', rotulo: 'Conversar com quem está no último ano', sobre: `${nomeDo(t, 'veterano')} conta o que vem depois. Ajuda a decidir.`, ef: { rumo: 10 }, grupo: { papel: 'veterano', d: 10 } },
      { id: 'trocar', rotulo: 'Pensar seriamente em trocar de curso', sobre: 'A troca, se vier, se faz em Estudos — e custa tempo.', ef: { rumo: -8, mundo: 4 }, efeito: v => { v.fatos.duvida44 = v.t; } }
    ] },
  { tipo: 'grupo', de: 1, ate: 5,
    titulo: () => 'O trabalho em grupo', intro: (_v, t) => `Trabalho em grupo valendo metade da nota. ${nomeDo(t, 'festa')} não fez nada até agora, e a entrega é amanhã.`,
    escolhas: (_v, t): EscolhaTrav44[] => [
      { id: 'cobrar', rotulo: 'Cobrar na frente de todo mundo', sobre: 'O trabalho sai. O clima, nem tanto.', ef: { estudo: 4, turma: -4 }, grupo: { papel: 'festa', d: -12 }, efeito: v => { desempenho(v, 2); } },
      { id: 'fazer', rotulo: `Fazer a parte ${membro(t, 'festa')?.genero === 'feminino' ? 'dela' : 'dele'} e calar`, sobre: 'Nota boa, madrugada perdida.', ef: { estudo: 6, turma: 2 }, efeito: v => { desempenho(v, 2); }, padrao: true },
      { id: 'tirar', rotulo: 'Tirar o nome do trabalho', sobre: `${nomeDo(t, 'festa')} não esquece.`, ef: { estudo: 2, turma: -8 }, grupo: { papel: 'festa', d: -20 } }
    ] },
  // VIDA 71: aceitar abre o intercâmbio (país, quem paga, mala); o dinheiro sai lá.
  { tipo: 'intercambio', de: 2, ate: 4, unico: true, quando: v => cabeConvite71(v),
    titulo: () => 'Um ano fora', intro: () => 'Abriram vagas para um ano numa universidade de fora, morando com uma família. A bolsa cobre a mensalidade; a vida lá, não.',
    escolhas: v => [
      { id: 'ir', rotulo: 'Pegar o formulário', sobre: `Outra língua, outra cidade, você ${eu(v, 'sozinho', 'sozinha')} dando conta. O resto se decide em Formação.`, ef: { mundo: 8, rumo: 3 }, efeito: (v2, _t, simulado) => { if (!simulado) convidar71(v2, 'faculdade'); } },
      { id: 'ficar', rotulo: 'Ficar', sobre: 'A turma, a cidade, o caminho de sempre.', ef: { turma: 3 }, efeito: (v2, _t, simulado) => { if (!simulado) recusar71(v2); }, padrao: true }
    ] },
  { tipo: 'estagio', de: 3, ate: 6, unico: true,
    titulo: () => 'O estágio', intro: () => 'Duas propostas de estágio: uma paga bem e não tem nada a ver com o curso; a outra é na área e paga quase nada.',
    escolhas: () => [
      { id: 'area', rotulo: 'O da área', sobre: 'Pouco dinheiro, o currículo começa.', ef: { rumo: 12, estudo: 3 }, efeito: v2 => { v2.fatos.estagio44 = v2.t; v2.financas.conta += sm44(v2, 2); } },
      { id: 'pago', rotulo: 'O que paga bem', sobre: 'Dá para respirar no fim do mês.', ef: { rumo: -2 }, efeito: v2 => { v2.financas.conta += sm44(v2, 6); desempenho(v2, -2); } },
      { id: 'nenhum', rotulo: 'Nenhum: terminar o curso primeiro', sobre: 'Foco nas notas.', ef: { estudo: 6, rumo: -4 }, efeito: v2 => { desempenho(v2, 3); }, padrao: true }
    ] },
  { tipo: 'tcc', quando: (_v, t, n) => n >= anos(t), unico: true, primeiro: true,
    titulo: () => 'O TCC', intro: () => 'O último ano tem o trabalho de conclusão. O tema é seu; o prazo, também.',
    escolhas: v => [
      { id: 'gosta', rotulo: 'Um tema de que você gosta de verdade', sobre: 'Mais trabalho — e um texto que você vai mostrar por anos.', ef: { estudo: 10, rumo: 8 }, efeito: v2 => { desempenho(v2, 4); } },
      { id: 'seguro', rotulo: 'Um tema seguro', sobre: 'Sem susto. Sem brilho.', ef: { estudo: 2 }, padrao: true },
      { id: 'comprar', rotulo: 'Pagar alguém para escrever', sobre: 'Rápido. E se descobrirem?', custo: sm44(v, 2), ef: { estudo: -12, rumo: -4 }, efeito: (v2, t) => {
        if (rngDe(v2.id, 'tcc44', t.id).chance(0.3)) { desempenho(v2, -25); const m = v2.educacao.matricula; if (m) m.mesesRestantes += 6; return 'A banca percebeu. Reprovação no TCC: mais um semestre, e uma vergonha que não sai fácil.'; }
        return 'Ninguém percebeu. Você sabe.';
      } }
    ] }
];

/** A formatura: o ritual de saída (quando o curso terminou com diploma). */
const FORMATURA44: ModeloTrav44 = {
  tipo: 'formatura', ritual: 'saida',
  titulo: () => 'A formatura', intro: (_v, t) => `O diploma de ${nomeCurso(t)} saiu. Falta a despedida: a colação, o baile, a foto de beca.`,
  escolhas: v => [
    { id: 'baile', rotulo: 'A colação e o baile', sobre: 'Beca, família na plateia, a turma toda na pista até de manhã.', custo: sm44(v, 3), ef: { turma: 10, mundo: 3 }, grupo: { d: 8 }, efeito: (v2, t) => { sairFormado(v2, t, 'baile'); } },
    { id: 'colacao', rotulo: 'Só a colação', sobre: 'O nome chamado, o canudo, uma foto com quem importa.', ef: { turma: 2 }, padrao: true, efeito: (v2, t) => { sairFormado(v2, t, 'colacao'); } },
    { id: 'nao', rotulo: 'Nem ir', sobre: 'O diploma chega pelo correio.', ef: { turma: -6 }, efeito: (v2, t) => { sairFormado(v2, t, 'nao'); } }
  ]
};

registrarTipoTrav44('faculdade', {
  modelos: [...MODELOS_FAC44, FORMATURA44],
  porAno: 1,
  eixos: {
    turma: ['a turma virou a sua gente', 'passou pela turma sem se misturar', 'fez alguns amigos ali'],
    estudo: ['virou alguém que estuda de verdade', 'passou empurrando com a barriga', 'estudou o necessário'],
    mundo: ['o mundo ficou maior', 'saiu no mesmo mundo de antes', 'abriu um pouco os horizontes'],
    rumo: ['sabe o que quer fazer', 'sai sem saber o que fazer', 'tem uma ideia do caminho']
  }
});

function sairFormado(v: Vida, t: Travessia44, como: string) {
  const festa = como === 'baile' ? 'Colou grau e dançou até de manhã com a turma.' : como === 'colacao' ? 'Colou grau.' : 'Não foi à formatura.';
  sair44(v, t, 'formatura', `Formou-se em ${nomeCurso(t)}. ${festa}`);
}

/* ------------------------------------------------------------------ o ano */

const idDaMatricula = (v: Vida) => { const m = v.educacao.matricula; return m ? `fac_${m.cursoId}_${m.tInicio}` : undefined; };

/** A faculdade como travessia, no ano de agora: começa quando a matrícula de graduação começa; termina quando ela acaba. */
export function fac44De(v: Vida): Travessia44 | undefined {
  const ano = anoTemporada42(v);
  const m = v.educacao.matricula;
  const c = m ? cursoOuNulo(m.cursoId) : undefined;
  const id = c?.nivel === 'superior' ? idDaMatricula(v) : undefined;
  const ativa = emCurso44(v, 'faculdade');
  // A matrícula de antes acabou: com diploma, a formatura; sem, saiu antes.
  if (ativa && ativa.id !== id) {
    const formou = v.educacao.concluidos.some(x => x.cursoId === ativa.sobre?.curso && x.tFim >= Number(ativa.sobre?.t0 ?? 0));
    if (formou) {
      if (!ativa.momentos.some(x => x.ritual === 'saida')) { ativa.ano = ano; ativa.momentos = [{ id: `${ativa.id}_formatura_${ano}`, tipo: 'formatura', n: anos(ativa) + 1, mes: 12, titulo: 'A formatura', ritual: 'saida' }]; ativa.vistos.formatura = ano; }
      return ativa;
    }
    sair44(v, ativa, 'saiu', `Saiu de ${nomeCurso(ativa)} antes do fim.`);
  }
  if (!id || !m || !c) return ativa && !ativa.saida ? ativa : travessias44Faculdade(v).slice(-1)[0];
  const novo = !v.vp44?.trav?.[id];
  const t = novaTravessia44(v, id, 'faculdade', ['turma', 'estudo', 'mundo', 'rumo'], { curso: c.id, nome: c.nome, anos: Math.max(1, Math.ceil(c.meses / 12)), t0: m.tInicio });
  if (novo) {
    const idade = Math.round((v.t - v.eu.tNasc) / 12);
    t.grupo = [membro44(v, t, 'amigo', idade, 0), membro44(v, t, 'cdf', idade, 1), membro44(v, t, 'festa', idade, 2), membro44(v, t, 'veterano', idade + 3, 3)];
  }
  if (t.ano !== ano && !t.saida) {
    const n = Math.floor((v.t + 6 - m.tInicio) / 12) + 1;
    if (m.trancado) { t.ano = ano; t.momentos = []; }
    else montarAno44(v, t, n, n === 1 && novo ? ['entrada'] : []);
  }
  return t;
}

const travessias44Faculdade = (v: Vida) => Object.values(v.vp44?.trav ?? {}).filter(t => t.tipo === 'faculdade').sort((a, b) => a.ano0 - b.ano0);

export const PAPEL_FAC44: Record<string, (g: 'masculino' | 'feminino') => string> = {
  amigo: g => (g === 'feminino' ? 'a amiga do primeiro dia' : 'o amigo do primeiro dia'),
  cdf: g => (g === 'feminino' ? 'a que estuda tudo' : 'o que estuda tudo'),
  festa: g => (g === 'feminino' ? 'a da festa' : 'o da festa'),
  veterano: g => (g === 'feminino' ? 'a veterana' : 'o veterano')
};
