/**
 * VIDA 44 · A CRIAÇÃO (manual, seção 9, modelo 8: cuidar de alguém que cresce).
 *
 *   as idades     bebê (0–2), pequena (3–5), escola (6–11), adolescência (12–17): cada uma com as suas questões;
 *   o jeito       o temperamento da criança vai aparecendo (aos 2, 4, 7, 10 e 13 anos) — e muda o efeito das escolhas:
 *                 a firmeza que organiza o desligado machuca o sensível; o acolhimento que acalma o sensível amolece o limite;
 *   os marcos     dois por ano (um quando não moram juntos), com escolha; o que fica sem decisão se resolve pelo jeito da
 *                 casa (a presença de antes decide se é conversa ou ausência) e fica anotado "sem você decidir";
 *   o soltar      a partir dos 15, parte dos marcos é decisão DELE: a sua escolha é como reagir (e proibir aos 16 sai caro);
 *   o resultado   não há nota no caminho, só a leitura do rumo em palavras. Aos 18, "quem virou": os traços de adulto,
 *                 que mexem de verdade no temperamento, na confiança com você e na trajetória dele (a faculdade, o ofício).
 */
import type { Pessoa, Temperamento, Vida, Vinculo } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { fracao71 } from '../../sistemas/pensao71';
import { escrever, filhos, idadePessoa, lembrarCom } from '../../nucleo';
import { flex } from '../../texto';
import { moraJunto } from '../../sistemas/vinculos';
import { garantirVida } from '../../sistemas/filhos';
import { paisDaVida } from '../../mundo/vida';
import { salarioMinimoDoPais } from '../../mundo/economia';
import { anoTemporada42, mudar } from '../../v42/comum42';
import type { Cria44, Estilo44, Fase44, Livro44, Marco44, Rumo44 } from '../tipos44';

/* ------------------------------------------------------------------ o estado */

export function vp44De(v: Vida) {
  return (v.vp44 ??= { cria: {} });
}

export const fase44 = (idade: number): Fase44 | undefined => (idade < 0 ? undefined : idade <= 2 ? 'bebe' : idade <= 5 ? 'pequena' : idade <= 11 ? 'escola' : idade <= 17 ? 'adolescencia' : undefined);
export const NOME_FASE44: Record<Fase44, string> = { bebe: 'Bebê', pequena: 'Pequena infância', escola: 'Os anos de escola', adolescencia: 'Adolescência' };
export const IDADES_FASE44: Record<Fase44, string> = { bebe: '0 a 2 anos', pequena: '3 a 5', escola: '6 a 11', adolescencia: '12 a 17' };

/** Os filhos (e enteados) que você está criando: vivos, até 17 anos — e os que já passaram pela criação (para o "quem virou"). */
export function criados44(v: Vida): Pessoa[] {
  return filhos(v).filter(p => !p.especie && p.nome && (idadePessoa(v, p) <= 17 || v.vp44?.cria[p.id]));
}
export const emCriacao44 = (v: Vida, p: Pessoa) => !p.especie && !!p.nome && p.vivo && idadePessoa(v, p) <= 17 && !!v.vinculos[p.id] && (v.vinculos[p.id].parentesco === 'filho' || (v.vinculos[p.id].parentesco === 'enteado' && v.vinculos[p.id].convivio.includes('casa')));

/* ------------------------------------------------------------------ o jeito */

/**
 * VIDA 54: cada eixo tem CINCO graus (antes eram três: o alto, o baixo e o "nem um, nem outro"). O muito (|x| ≥ 0,6) tem
 * nome e jeito próprios — o agitado e o elétrico não dão o mesmo trabalho —, e o meio tem nome (não é "nem isso, nem aquilo").
 */
interface Jeito44 {
  id: string; eixo: keyof Temperamento; idade: number;
  alto: string; baixo: string; sobreAlto: string; sobreBaixo: string;
  muitoAlto: string; muitoBaixo: string; sobreMuitoAlto: string; sobreMuitoBaixo: string; meio: string; sobreMeio: string;
}
export const JEITOS44: Jeito44[] = [
  { id: 'extroversao', eixo: 'extroversao', idade: 2, alto: 'agitado', baixo: 'quieto', sobreAlto: 'Fala com todo mundo, não para quieto, quer plateia.', sobreBaixo: 'Observa antes de chegar perto; brinca sozinho bem.',
    muitoAlto: 'elétrico', sobreMuitoAlto: 'Não senta nem para comer. Sobe em tudo, fala com estranhos, acorda a casa.', muitoBaixo: 'tímido', sobreMuitoBaixo: 'Esconde atrás da sua perna; numa festa, fica no canto até ir embora.', meio: 'na medida', sobreMeio: 'Brinca em turma e sozinho; depende do dia e de quem está.' },
  { id: 'afabilidade', eixo: 'afabilidade', idade: 4, alto: 'carinhoso', baixo: 'genioso', sobreAlto: 'Divide, abraça, se preocupa com quem chora.', sobreBaixo: 'Sabe o que quer e briga por isso.',
    muitoAlto: 'grudado', sobreMuitoAlto: 'Abraça todo mundo, dá o lanche para o colega, sofre quando alguém briga perto.', muitoBaixo: 'brigão', sobreMuitoBaixo: 'Não leva desaforo: empurra, grita, quer tudo do jeito dele.', meio: 'de lua', sobreMeio: 'Num dia divide tudo; no outro, não empresta nem o lápis.' },
  { id: 'responsabilidade', eixo: 'responsabilidade', idade: 7, alto: 'caprichoso', baixo: 'desligado', sobreAlto: 'Faz a lição sem ninguém mandar; guarda as coisas.', sobreBaixo: 'Esquece o caderno, perde o casaco, vive no mundo da lua.',
    muitoAlto: 'perfeccionista', sobreMuitoAlto: 'Apaga a lição inteira por uma letra torta. Chora com um oito.', muitoBaixo: 'avoado', sobreMuitoBaixo: 'Perde o tênis na escola, esquece a prova, sai de casa com a roupa do avesso.', meio: 'faz quando lembra', sobreMeio: 'Cumpre o combinado — quando alguém lembra.' },
  { id: 'abertura', eixo: 'abertura', idade: 10, alto: 'curioso', baixo: 'de rotina', sobreAlto: 'Pergunta tudo, quer experimentar tudo.', sobreBaixo: 'Gosta do que já conhece; mudança incomoda.',
    muitoAlto: 'inventor', sobreMuitoAlto: 'Desmonta o rádio, quer saber de onde vem tudo, começa dez coisas por semana.', muitoBaixo: 'apegado ao de sempre', sobreMuitoBaixo: 'Come a mesma coisa, quer a mesma rua, a viagem nova é um sofrimento.', meio: 'experimenta aos poucos', sobreMeio: 'Topa o novo, desde que venha devagar.' },
  { id: 'estabilidade', eixo: 'estabilidade', idade: 13, alto: 'tranquilo', baixo: 'sensível', sobreAlto: 'Leva as coisas com calma; a bronca passa rápido.', sobreBaixo: 'Sente tudo muito; uma palavra dura fica dias.',
    muitoAlto: 'inabalável', sobreMuitoAlto: 'Nada tira do sério — nem o que deveria.', muitoBaixo: 'à flor da pele', sobreMuitoBaixo: 'Chora fácil, explode fácil; uma frase errada estraga a semana.', meio: 'oscila', sobreMeio: 'Tem semanas de calma e semanas de tempestade.' }
];
/** O grau de um eixo: −2 (muito baixo) a 2 (muito alto). */
export function grauDoJeito44(x: number): -2 | -1 | 0 | 1 | 2 {
  return x >= 0.6 ? 2 : x >= 0.25 ? 1 : x <= -0.6 ? -2 : x <= -0.25 ? -1 : 0;
}

/** O traço de um eixo, quando ele já apareceu e é marcado (no meio-termo, ele aparece como "meio-termo"). */
/** O traço no gênero da pessoa ("quieta", "carinhosa"; "sensível" e "de rotina" não mudam). */
// VIDA 54: só a primeira palavra flexiona ("apegada ao de sempre"), e "brigão" vira "brigona", "inventor", "inventora".
const noGenero = (p: Pessoa, x: string) => (p.genero === 'feminino' ? x.replace(/^\S+/, w => (w.endsWith('ão') ? `${w.slice(0, -2)}ona` : w.endsWith('or') ? `${w}a` : w.replace(/o$/, 'a'))) : x);
export function tracoDoJeito44(p: Pessoa, j: Jeito44): { nome: string; sobre: string; grau: -2 | -1 | 0 | 1 | 2 } {
  const grau = grauDoJeito44(p.temperamento?.[j.eixo] ?? 0);
  if (grau === 2) return { nome: noGenero(p, j.muitoAlto), sobre: j.sobreMuitoAlto, grau };
  if (grau === 1) return { nome: noGenero(p, j.alto), sobre: j.sobreAlto, grau };
  if (grau === -2) return { nome: noGenero(p, j.muitoBaixo), sobre: j.sobreMuitoBaixo, grau };
  if (grau === -1) return { nome: noGenero(p, j.baixo), sobre: j.sobreBaixo, grau };
  return { nome: j.meio, sobre: j.sobreMeio, grau };
}

function revelarJeito(c: Cria44, idade: number): Jeito44[] {
  const novos: Jeito44[] = [];
  for (const j of JEITOS44) if (idade >= j.idade && !c.jeito.some(x => x.id === j.id)) { c.jeito.push({ id: j.id, idade: j.idade }); novos.push(j); }
  return novos;
}

const eixo = (p: Pessoa, k: keyof Temperamento) => p.temperamento?.[k] ?? 0;

/* ------------------------------------------------------------------ os marcos */

export interface Escolha44 {
  id: string;
  rotulo: string;
  sobre: string;
  estilo: Estilo44;
  ef: Partial<Rumo44>;
  /** Mexe na hora com a relação: o atrito (tensão) e a presença. */
  tensao?: number;
  presenca?: number;
  /** Custa dinheiro (moeda local, por mês de efeito já somado). */
  custo?: number;
  /** Abre a faculdade na cabeça dele (o fato que a trajetória do filho lê). */
  conversa?: boolean;
  /** No soltar: proibir o que é dele (aos 16, 17) costuma sair pela culatra. */
  proibe?: boolean;
  /** VIDA 54: o que a escolha deixa além do rumo (o talento cultivado, o medo enfrentado); devolve um fecho para o texto. */
  depois?: (v: Vida, p: Pessoa) => string | void;
}

export interface Modelo44 {
  tipo: string;
  de: number;
  ate: number;
  /** Só uma vez na vida da criança. */
  unico?: boolean;
  dele?: boolean;
  /** VIDA 54: o marco que existe por causa do jeito desta criança (o elétrico, o tímido, o talento, o medo): vem antes. */
  doJeito?: boolean;
  quando?: (v: Vida, p: Pessoa, ano: number) => boolean;
  titulo: (p: Pessoa, ano: number, v: Vida) => string;
  intro: (v: Vida, p: Pessoa, ano: number) => string;
  escolhas: (v: Vida, p: Pessoa, ano: number) => Escolha44[];
}

const o = (p: Pessoa, m: string, f: string) => flex(p.genero, m, f, m);
const ele = (p: Pessoa) => o(p, 'ele', 'ela');
const dele = (p: Pessoa) => o(p, 'dele', 'dela');
const irmaoMaisNovo = (v: Vida, p: Pessoa) => filhos(v).some(x => x.id !== p.id && x.tNasc > p.tNasc && v.t - x.tNasc < 36);
const brasil = (v: Vida) => paisDaVida(v) === 'BR';
/** Um valor em salários mínimos do país da vida (o dinheiro do jogo é o do país). */
export const sm44 = (v: Vida, n: number) => Math.round(salarioMinimoDoPais(paisDaVida(v)) * n);

export const MODELOS44: Modelo44[] = [
  /* ---------------- bebê */
  { tipo: 'noites', de: 0, ate: 1, unico: true, titulo: () => 'As noites sem dormir',
    intro: (_v, p) => `${p.nome} acorda de duas em duas horas. A casa inteira anda com olheira.`,
    escolhas: () => [
      { id: 'revezar', rotulo: 'Revezar as noites', sobre: 'Ninguém dorme direito, mas ninguém desaba sozinho.', estilo: 'acolher', ef: { confianca: 4, autoestima: 3 }, presenca: 4 },
      { id: 'chorar', rotulo: 'Deixar chorar um pouco antes de ir', sobre: 'O método do livro: aprende a dormir sozinho — ou não.', estilo: 'firme', ef: { autonomia: 4, limite: 3, confianca: -2 } },
      { id: 'cama', rotulo: 'Levar para a cama de vocês', sobre: 'Todo mundo dorme; vai ser difícil tirar de lá.', estilo: 'acolher', ef: { confianca: 5, autonomia: -4 }, presenca: 3 },
      { id: 'ajuda', rotulo: 'Pedir ajuda à família', sobre: 'A avó vem dormir uns dias. Fôlego para vocês.', estilo: 'deixar', ef: { autonomia: 1 } }
    ] },
  { tipo: 'cuidar', de: 1, ate: 2, unico: true, titulo: () => 'Quem cuida durante o dia',
    intro: (_v, p) => `A licença acabou. Alguém precisa ficar com ${p.nome} enquanto vocês trabalham.`,
    escolhas: (v, p, ano) => [
      { id: 'creche', rotulo: ano < 1980 ? 'O berçário do bairro' : 'A creche', sobre: 'Outras crianças, rotina, um resfriado por mês.', estilo: 'deixar', ef: { autonomia: 5, limite: 2 } },
      { id: 'familia', rotulo: 'A avó (ou alguém da família)', sobre: 'Colo garantido; as regras da avó são as da avó.', estilo: 'acolher', ef: { confianca: 2, limite: -2, autoestima: 3 } },
      { id: 'casa', rotulo: 'Ficar em casa mais um tempo', sobre: 'Você perto nos primeiros anos; o trabalho espera (ou não).', estilo: 'acolher', ef: { confianca: 5, autoestima: 3 }, presenca: 8 },
      ...(v.financas.conta > sm44(v, 12) ? [{ id: 'baba', rotulo: 'Uma babá', sobre: 'Em casa, com alguém só para ' + ele(p) + '. Custa.', estilo: 'deixar' as Estilo44, ef: { autoestima: 2 }, custo: sm44(v, 7) }] : [])
    ] },
  { tipo: 'febre', de: 0, ate: 2, titulo: () => 'A primeira febre alta',
    intro: (_v, p) => `Trinta e nove e meio, de madrugada. ${p.nome} quente e mole no colo.`,
    escolhas: () => [
      { id: 'pronto', rotulo: 'Pronto-socorro na hora', sobre: 'Melhor sobrar cuidado. A madrugada inteira na sala de espera.', estilo: 'acolher', ef: { confianca: 3 }, presenca: 2 },
      { id: 'pediatra', rotulo: 'Ligar para o pediatra e seguir a orientação', sobre: 'Remédio, banho morno, olho no relógio.', estilo: 'conversar', ef: { confianca: 2, limite: 1 } },
      { id: 'observar', rotulo: 'Dar o antitérmico e esperar o dia', sobre: 'Quase sempre passa. Quase.', estilo: 'firme', ef: { autonomia: 1 } }
    ] },

  /* ---------------- pequena infância */
  { tipo: 'birra', de: 3, ate: 5, titulo: () => 'A birra no mercado',
    intro: (_v, p) => `${p.nome} se jogou no chão do corredor dos doces. As pessoas olham.`,
    escolhas: () => [
      { id: 'firme', rotulo: 'Não ceder, nem que demore', sobre: 'Aprende que não é não. Hoje vai ser longo.', estilo: 'firme', ef: { limite: 6, autoestima: -1 }, tensao: 3 },
      { id: 'abraco', rotulo: 'Abaixar e abraçar até passar', sobre: 'A raiva passa no colo; o doce não vem.', estilo: 'acolher', ef: { confianca: 4, autoestima: 3, limite: 1 } },
      { id: 'combinar', rotulo: 'Combinar antes da próxima ida ao mercado', sobre: 'Hoje passa; na próxima, cada um sabe o combinado.', estilo: 'conversar', ef: { confianca: 3, limite: 3 } },
      { id: 'ceder', rotulo: 'Dar o doce para acabar logo', sobre: 'Acaba agora. Volta na semana que vem.', estilo: 'deixar', ef: { limite: -6, autoestima: 1 } }
    ] },
  { tipo: 'escuro', de: 3, ate: 5, unico: true, titulo: () => 'O medo do escuro',
    intro: (_v, p) => `Tem um monstro no armário, ${p.nome} jura. Toda noite.`,
    escolhas: () => [
      { id: 'ficar', rotulo: 'Ficar até dormir', sobre: 'Meia hora por noite, por meses. Sai mais tranquilo.', estilo: 'acolher', ef: { confianca: 5, autoestima: 3, autonomia: -1 }, presenca: 4 },
      { id: 'luz', rotulo: 'Uma luzinha acesa e um boneco de guarda', sobre: 'O monstro tem adversário. Dorme sozinho.', estilo: 'conversar', ef: { autonomia: 3, autoestima: 3 } },
      { id: 'acostumar', rotulo: 'Explicar que não existe e apagar a luz', sobre: 'Acostuma — chorando ou não.', estilo: 'firme', ef: { autonomia: 4, confianca: -2 } }
    ] },
  { tipo: 'ciume', de: 2, ate: 7, unico: true, quando: (v, p) => irmaoMaisNovo(v, p), titulo: () => 'O ciúme do irmão novo',
    intro: (_v, p) => `Desde que o bebê chegou, ${p.nome} voltou a fazer xixi na cama e pede colo o tempo todo.`,
    escolhas: () => [
      { id: 'tempo', rotulo: 'Um tempo só de vocês dois, toda semana', sobre: 'O bebê fica com outra pessoa; esse tempo é só de vocês dois.', estilo: 'acolher', ef: { confianca: 5, autoestima: 5 }, presenca: 5 },
      { id: 'ajudante', rotulo: 'Fazer de ajudante com o bebê', sobre: 'Ganha um papel; às vezes a ajuda é um aperto forte demais.', estilo: 'conversar', ef: { autonomia: 3, autoestima: 3 } },
      { id: 'passa', rotulo: 'Não dar corda: vai passar', sobre: 'Passa. O que ficou, fica guardado.', estilo: 'firme', ef: { autoestima: -3, limite: 2 } }
    ] },
  { tipo: 'tela', de: 3, ate: 8, unico: true, titulo: (_p, ano) => (ano < 1985 ? 'A televisão o dia inteiro' : ano < 2010 ? 'O desenho e o videogame' : 'O tablet'),
    intro: (_v, p, ano) => `${p.nome} passaria o dia inteiro ${ano < 1985 ? 'na frente da TV' : ano < 2010 ? 'no desenho e no videogame' : 'no tablet'}, se deixassem.`,
    escolhas: (_v, _p, ano) => [
      { id: 'limite', rotulo: 'Uma hora por dia, e acabou', sobre: 'A regra vale também nos dias de chuva.', estilo: 'firme', ef: { limite: 5 }, tensao: 2 },
      { id: 'junto', rotulo: 'Assistir junto e conversar sobre o que viu', sobre: 'O que ' + (ano < 2010 ? 'passa' : 'aparece') + ' na tela vira assunto da casa.', estilo: 'conversar', ef: { confianca: 4, limite: 2 }, presenca: 3 },
      { id: 'rua', rotulo: ano < 1995 ? 'Mandar brincar na rua' : 'Trocar por praça, bicicleta, brincadeira', sobre: 'Joelho ralado, amigo novo.', estilo: 'deixar', ef: { autonomia: 5, autoestima: 2 } },
      { id: 'livre', rotulo: 'Deixar: é o sossego da casa', sobre: 'A casa fica quieta. A criança também.', estilo: 'ausente', ef: { limite: -4, confianca: -1 } }
    ] },

  /* ---------------- escola */
  { tipo: 'nota', de: 6, ate: 11, titulo: () => 'O boletim com nota vermelha',
    intro: (_v, p) => `O boletim de ${p.nome} veio com duas notas vermelhas — matemática e ciências.`,
    escolhas: v => [
      { id: 'castigo', rotulo: 'Castigo até recuperar', sobre: 'Sem brincar até a nota subir.', estilo: 'firme', ef: { limite: 5, autoestima: -3 }, tensao: 4 },
      { id: 'estudar', rotulo: 'Estudar junto à noite', sobre: 'Uma hora por dia, a mesa da cozinha vira sala.', estilo: 'acolher', ef: { confianca: 4, limite: 3, autoestima: 2 }, presenca: 5 },
      { id: 'entender', rotulo: 'Entender o que está acontecendo', sobre: 'Às vezes é a matéria; às vezes é outra coisa.', estilo: 'conversar', ef: { confianca: 5, autoestima: 2 } },
      ...(v.financas.conta > sm44(v, 3) ? [{ id: 'reforco', rotulo: 'Pagar uma aula de reforço', sobre: 'Alguém de fora explica do jeito dela.', estilo: 'deixar' as Estilo44, ef: { limite: 2, autonomia: 2 }, custo: sm44(v, 1.5) }] : [])
    ] },
  { tipo: 'briga', de: 6, ate: 11, titulo: (p) => (eixo(p, 'extroversao') + eixo(p, 'afabilidade') * -1 > 0.2 ? 'Bateu num colega' : 'Apanhou na escola'),
    intro: (_v, p) => (eixo(p, 'extroversao') - eixo(p, 'afabilidade') > 0.2 ? `A escola ligou: ${p.nome} empurrou um colega no recreio, e o colega caiu.` : `${p.nome} chegou com o joelho ralado e não quis contar. Foi um menino mais velho.`),
    escolhas: (_v, p) => (eixo(p, 'extroversao') - eixo(p, 'afabilidade') > 0.2 ? [
      { id: 'desculpa', rotulo: 'Ir junto pedir desculpa à família do colega', sobre: 'Vergonha hoje, lição pra vida.', estilo: 'firme', ef: { limite: 5, confianca: 1 } },
      { id: 'ouvir', rotulo: 'Ouvir a versão ' + dele(p) + ' primeiro', sobre: 'Sempre tem uma história antes do empurrão.', estilo: 'conversar', ef: { confianca: 5, limite: 1 } },
      { id: 'castigo', rotulo: 'Castigo e sem conversa', sobre: 'Não se bate em ninguém. Ponto.', estilo: 'firme', ef: { limite: 4, confianca: -3 }, tensao: 4 },
      { id: 'defender', rotulo: `Tomar o partido ${dele(p)} na escola`, sobre: '"Se empurrou, teve motivo."', estilo: 'deixar', ef: { autoestima: 3, limite: -5 } }
    ] : [
      { id: 'escola', rotulo: 'Ir à escola resolver', sobre: 'A direção chama os pais do outro.', estilo: 'acolher', ef: { confianca: 4, autoestima: 2, autonomia: -2 } },
      { id: 'ensinar', rotulo: 'Ensinar a se defender', sobre: 'Como sair, a quem chamar, quando não abaixar a cabeça.', estilo: 'conversar', ef: { autonomia: 5, autoestima: 4 } },
      { id: 'revidar', rotulo: '"Da próxima vez, revida"', sobre: 'O conselho de sempre. Às vezes vira outra briga.', estilo: 'firme', ef: { autonomia: 3, limite: -2 } },
      { id: 'passa', rotulo: 'Coisa de criança: deixar passar', sobre: 'Aprende a se virar — ou a ficar quieto.', estilo: 'ausente', ef: { confianca: -4, autoestima: -3 } }
    ]) },
  { tipo: 'atividade', de: 6, ate: 10, unico: true, titulo: () => 'Uma atividade fora da escola',
    intro: (_v, p) => `Na escola de ${p.nome}, abriram turmas à tarde: futebol, natação, judô, música, dança.`,
    escolhas: () => [
      { id: 'escolhe', rotulo: 'Você escolhe o que faz bem', sobre: 'A sua escolha, com a sua experiência.', estilo: 'firme', ef: { limite: 4, autonomia: -2 } },
      { id: 'experimenta', rotulo: 'Experimentar um pouco de cada e decidir junto', sobre: 'Três meses de cada; fica o que der brilho no olho.', estilo: 'conversar', ef: { autonomia: 4, autoestima: 4, confianca: 2 } },
      { id: 'quiser', rotulo: 'O que quiser, se quiser', sobre: 'Se não quiser nada, também está bom.', estilo: 'deixar', ef: { autonomia: 3, limite: -2 } }
    ] },
  { tipo: 'mentira', de: 7, ate: 11, titulo: () => 'A mentira descoberta',
    intro: (_v, p) => `${p.nome} disse que não tinha lição. Tinha — e a professora mandou bilhete.`,
    escolhas: () => [
      { id: 'consequencia', rotulo: 'Consequência: sem passeio no fim de semana', sobre: 'Mentir tem preço.', estilo: 'firme', ef: { limite: 5, confianca: -2 }, tensao: 3 },
      { id: 'porque', rotulo: 'Perguntar por que precisou mentir', sobre: 'Às vezes a mentira é medo da reação.', estilo: 'conversar', ef: { confianca: 6 } },
      { id: 'deixa', rotulo: 'Deixar passar desta vez', sobre: 'É criança. Da próxima, conversa.', estilo: 'deixar', ef: { limite: -3, confianca: 1 } }
    ] },
  { tipo: 'mesada', de: 8, ate: 11, unico: true, titulo: () => 'A mesada',
    intro: (_v, p) => `${p.nome} quer ter o próprio dinheiro, "igual aos amigos".`,
    escolhas: (_v, p) => [
      { id: 'mesada', rotulo: `Uma mesada fixa, e ${ele(p)} administra`, sobre: 'Se gastar tudo na primeira semana, espera a outra.', estilo: 'deixar', ef: { autonomia: 6, limite: 3 } },
      { id: 'tarefa', rotulo: 'Dinheiro em troca de tarefas da casa', sobre: 'Lavar o carro, arrumar a garagem.', estilo: 'firme', ef: { limite: 5, autonomia: 3 } },
      { id: 'pedir', rotulo: 'Não: quando precisar, pede', sobre: 'O dinheiro da casa continua da casa.', estilo: 'firme', ef: { autonomia: -3, confianca: 1 } }
    ] },
  { tipo: 'apelido', de: 8, ate: 12, quando: (_v, p) => eixo(p, 'estabilidade') < 0.1, titulo: () => 'O apelido na escola',
    intro: (_v, p) => `Os colegas puseram um apelido em ${p.nome}. ${o(p, 'Ele', 'Ela')} chora antes de ir para a aula.`,
    escolhas: (v, p) => [
      { id: 'escola', rotulo: 'Levar à direção', sobre: 'A escola chama a turma; o apelido pode sumir ou piorar.', estilo: 'acolher', ef: { confianca: 4, autoestima: 2 } },
      { id: 'forca', rotulo: `Fortalecer em casa: o que ${ele(p)} faz bem`, sobre: 'O apelido não some, mas pesa menos.', estilo: 'conversar', ef: { autoestima: 6, confianca: 3 }, presenca: 3 },
      { id: 'trocar', rotulo: 'Trocar de escola', sobre: 'Começo novo, amigos novos, saudade dos velhos.', estilo: 'acolher', ef: { autoestima: 2, autonomia: -1 }, custo: sm44(v, 1) },
      { id: 'endurecer', rotulo: '"Engole o choro, a vida é assim"', sobre: 'Endurece. Ou aprende a não contar mais.', estilo: 'firme', ef: { autoestima: -5, confianca: -4 } }
    ] },

  /* ---------------- adolescência */
  { tipo: 'celular', de: 11, ate: 14, unico: true, quando: (_v, _p, ano) => ano >= 2007, titulo: () => 'O primeiro celular',
    intro: (_v, p) => `Todo mundo da sala tem, diz ${p.nome}. Todo mundo.`,
    escolhas: () => [
      { id: 'regras', rotulo: 'Dar, com regras: fora do quarto à noite', sobre: 'O celular dorme na sala. Por enquanto.', estilo: 'conversar', ef: { limite: 4, confianca: 3 } },
      { id: 'livre', rotulo: 'Dar e confiar', sobre: 'Liberdade e as redes, do jeito que vierem.', estilo: 'deixar', ef: { autonomia: 5, limite: -3 } },
      { id: 'espera', rotulo: 'Só aos 15', sobre: 'Fica de fora do grupo da turma por dois anos.', estilo: 'firme', ef: { limite: 4, autoestima: -2 }, tensao: 5 }
    ] },
  { tipo: 'porta', de: 13, ate: 16, titulo: () => 'A porta batida',
    intro: (_v, p) => `Mais uma discussão por nada, e ${p.nome} bateu a porta do quarto com força.`,
    escolhas: () => [
      { id: 'bater', rotulo: 'Bater na porta e esperar abrir', sobre: 'Sem entrar à força. Pode levar horas.', estilo: 'conversar', ef: { confianca: 5, autoestima: 2 } },
      { id: 'tirar', rotulo: 'Tirar a porta do quarto', sobre: 'Quem bate porta, fica sem porta.', estilo: 'firme', ef: { limite: 3, confianca: -6, autoestima: -3 }, tensao: 10 },
      { id: 'espaco', rotulo: 'Dar espaço: no jantar, conversa', sobre: 'Adolescente também precisa de silêncio.', estilo: 'deixar', ef: { autonomia: 4, confianca: 2 } },
      { id: 'grito', rotulo: 'Gritar de volta', sobre: 'Dois na mesma altura.', estilo: 'firme', ef: { confianca: -5, limite: -1 }, tensao: 8 }
    ] },
  { tipo: 'festa', de: 13, ate: 17, titulo: (_p) => 'A festa de sábado',
    intro: (_v, p) => `${p.nome} quer ir a uma festa na casa de alguém que vocês não conhecem.`,
    escolhas: (_v, _p, ano) => [
      { id: 'hora', rotulo: 'Pode ir, com hora para voltar', sobre: 'Meia-noite. ' + (ano >= 2005 ? 'Com o celular ligado.' : 'Com o telefone da casa anotado.'), estilo: 'conversar', ef: { autonomia: 4, confianca: 4, limite: 2 } },
      { id: 'buscar', rotulo: 'Pode, mas você leva e busca', sobre: 'Na porta da festa, buzinando à meia-noite em ponto.', estilo: 'acolher', ef: { confianca: 2, autonomia: -2, limite: 3 } },
      { id: 'nao', rotulo: 'Não vai', sobre: 'Sábado em casa, cara fechada.', estilo: 'firme', ef: { limite: 3, confianca: -3, autoestima: -1 }, tensao: 6 },
      { id: 'tanto', rotulo: 'Tanto faz: só não arruma problema', sobre: 'Ninguém pergunta a hora que voltou.', estilo: 'ausente', ef: { autonomia: 4, limite: -5, confianca: -2 } }
    ] },
  { tipo: 'namoro', de: 14, ate: 17, unico: true, titulo: () => 'O primeiro namoro',
    intro: (_v, p) => `${p.nome} está namorando. Você soube pelos outros.`,
    escolhas: () => [
      { id: 'jantar', rotulo: 'Chamar para jantar em casa', sobre: 'Conhecer quem é, sem interrogatório.', estilo: 'acolher', ef: { confianca: 5, autoestima: 3 }, presenca: 3 },
      { id: 'conversa', rotulo: 'A conversa difícil: cuidado, respeito, proteção', sobre: 'Vergonha dos dois lados — e necessária.', estilo: 'conversar', ef: { confianca: 4, limite: 3, autonomia: 2 } },
      { id: 'proibir', rotulo: 'Proibir: é cedo', sobre: 'Namorar escondido é mais fácil do que parece.', estilo: 'firme', ef: { confianca: -6, limite: 2 }, tensao: 8 },
      { id: 'nada', rotulo: 'Não tocar no assunto', sobre: 'Se quiser contar, conta.', estilo: 'deixar', ef: { autonomia: 3, confianca: -2 } }
    ] },
  { tipo: 'bebida', de: 15, ate: 17, unico: true, titulo: () => 'Chegou cheirando a bebida',
    intro: (_v, p) => `Duas da manhã. ${p.nome} entra em silêncio — e o cheiro chega antes.`,
    escolhas: () => [
      { id: 'manha', rotulo: 'Conversar de manhã, sóbrios', sobre: 'Sem cena agora. Amanhã, a conversa séria.', estilo: 'conversar', ef: { confianca: 5, limite: 3 } },
      { id: 'castigo', rotulo: 'Castigo de um mês', sobre: 'Sem saída, sem festa.', estilo: 'firme', ef: { limite: 5, confianca: -3 }, tensao: 7 },
      { id: 'cuidar', rotulo: 'Cuidar agora: água, cama, balde', sobre: 'Primeiro o corpo. Depois se vê.', estilo: 'acolher', ef: { confianca: 4, limite: -1 } },
      { id: 'fingir', rotulo: 'Fingir que não viu', sobre: 'Todo mundo já fez. Né?', estilo: 'ausente', ef: { limite: -5, confianca: -1 } }
    ] },
  { tipo: 'profissao', de: 15, ate: 17, unico: true, dele: true, titulo: (p) => `O que ${p.nome} quer ser`,
    intro: (_v, p) => `${p.nome} decidiu o que quer fazer da vida — e não é o que você imaginava.`,
    escolhas: (_v, p) => [
      { id: 'apoiar', rotulo: 'Apoiar e ajudar a pesquisar o caminho', sobre: 'Cursos, faculdades, quem já faz isso.', estilo: 'conversar', ef: { confianca: 6, autoestima: 5, autonomia: 3 }, conversa: true },
      { id: 'opinar', rotulo: `Dar a sua opinião, e deixar a decisão com ${ele(p)}`, sobre: `Você diz o que acha. A vida é ${dele(p)}.`, estilo: 'deixar', ef: { autonomia: 5, confianca: 2 }, conversa: true },
      { id: 'proibir', rotulo: '"Disso você não vive"', sobre: 'Aos 16, proibir raramente funciona.', estilo: 'firme', ef: { confianca: -7, autoestima: -4 }, tensao: 10, proibe: true }
    ] },
  { tipo: 'trabalhar', de: 16, ate: 17, unico: true, dele: true, titulo: () => 'O primeiro trabalho',
    intro: (_v, p, ano) => `${p.nome} arrumou um trabalho ${ano >= 2000 && brasil(_v) ? 'de jovem aprendiz' : 'de meio período'} — e quer aceitar.`,
    escolhas: (_v, p) => [
      { id: 'apoiar', rotulo: 'Apoiar, desde que não largue a escola', sobre: 'Dinheiro próprio e responsabilidade, sem perder o estudo.', estilo: 'conversar', ef: { autonomia: 6, limite: 4, autoestima: 3 } },
      { id: 'estudo', rotulo: 'Pedir para esperar terminar o médio', sobre: `Agora é hora de estudar. ${o(p, 'Ele', 'Ela')} pode ouvir — ou não.`, estilo: 'firme', ef: { limite: 2, autonomia: -2 }, tensao: 4, proibe: true },
      { id: 'decide', rotulo: `A decisão é ${dele(p)}`, sobre: 'Você fica de fora.', estilo: 'deixar', ef: { autonomia: 5 } }
    ] },
  { tipo: 'vestibular', de: 17, ate: 17, unico: true, titulo: (_p, ano, v) => (!brasil(v) ? 'O exame para a faculdade' : ano >= 2009 ? 'O ENEM' : 'O vestibular'),
    intro: (v, p, ano) => `${p.nome} está no último ano. ${!brasil(v) ? 'O exame para a faculdade é no fim do ano.' : ano >= 2009 ? 'O ENEM é em novembro.' : 'O vestibular é no fim do ano.'}`,
    escolhas: (v, p) => [
      ...(v.financas.conta > sm44(v, 5) ? [{ id: 'cursinho', rotulo: 'Pagar o cursinho', sobre: 'Um ano puxado; a chance aumenta.', estilo: 'acolher' as Estilo44, ef: { limite: 3, autoestima: 2 }, custo: sm44(v, 4), conversa: true }] : []),
      { id: 'junto', rotulo: 'Montar a rotina de estudo junto', sobre: 'Você não sabe a matéria; sabe a disciplina.', estilo: 'conversar', ef: { limite: 4, confianca: 3 }, presenca: 3, conversa: true },
      { id: 'cobrar', rotulo: 'Cobrar resultado', sobre: 'Pressão: há quem renda, há quem trave.', estilo: 'firme', ef: { limite: 4, autoestima: -4 }, tensao: 6 },
      { id: 'sozinho', rotulo: `Deixar estudar do jeito ${dele(p)}`, sobre: `${o(p, 'Ele', 'Ela')} sabe o que precisa. Será?`, estilo: 'deixar', ef: { autonomia: 5 } }
    ] }
];

/** O efeito real de uma escolha: o mesmo estilo cai diferente em cada jeito de criança. */
export function efeitoNoJeito44(p: Pessoa, e: Escolha44): Partial<Rumo44> {
  const ef = { ...e.ef };
  const sens = eixo(p, 'estabilidade') <= -0.25, desligado = eixo(p, 'responsabilidade') <= -0.25, curioso = eixo(p, 'abertura') >= 0.25, quieto = eixo(p, 'extroversao') <= -0.25, genioso = eixo(p, 'afabilidade') <= -0.25;
  const add = (k: keyof Rumo44, d: number) => { ef[k] = (ef[k] ?? 0) + d; };
  if (e.estilo === 'firme') { if (sens) { add('autoestima', -4); add('confianca', -3); } if (desligado) add('limite', 3); if (genioso) add('confianca', -2); }
  if (e.estilo === 'acolher') { if (sens) add('autoestima', 3); if (desligado) add('limite', -2); }
  if (e.estilo === 'conversar') { if (curioso) add('confianca', 3); if (quieto) add('confianca', -2); if (genioso) add('limite', 2); }
  if (e.estilo === 'deixar') { if (!desligado && eixo(p, 'responsabilidade') >= 0.25) add('autonomia', 3); if (desligado) add('limite', -3); }
  if (e.estilo === 'ausente') { if (sens) add('autoestima', -3); }
  return ef;
}

const ESTILO_SIMULADO = (presenca: number): Estilo44[] => (presenca >= 62 ? ['conversar', 'acolher'] : presenca >= 38 ? ['firme', 'conversar', 'deixar'] : ['deixar', 'ausente']);

export function escolhasDoMarco44(v: Vida, p: Pessoa, m: Marco44): Escolha44[] {
  const mod = MODELOS44.find(x => x.tipo === m.tipo);
  return mod ? mod.escolhas(v, p, anoDoMarco(v, m)) : [];
}
const anoDoMarco = (v: Vida, m: Marco44) => Number(m.id.split('_').pop()) || anoTemporada42(v);
/** VIDA 55 · item 106: a cena de um momento já decidido é a que foi vista antes ("Ir junto" fazia o medo passar, e a tela procurava o medo). */
export const introDoMarco44 = (v: Vida, p: Pessoa, m: Marco44) => m.intro55 ?? MODELOS44.find(x => x.tipo === m.tipo)?.intro(v, p, anoDoMarco(v, m)) ?? '';

/* ------------------------------------------------------------------ o ano de cada criança */

function marcosDoAno44(v: Vida, p: Pessoa, c: Cria44, ano: number, idade: number, junto: boolean): Marco44[] {
  const r = rngDe(v.id, 'cria44', p.id, ano);
  const cabe = MODELOS44.filter(m => idade >= m.de && idade <= m.ate && (!m.quando || m.quando(v, p, ano)) && (m.unico ? c.vistos[m.tipo] === undefined : (c.vistos[m.tipo] ?? -99) <= ano - 3));
  const n = Math.min(cabe.length, junto ? 2 : 1);
  const escolhidos: Modelo44[] = [];
  const pool = [...cabe];
  // O marco que só existe nesta idade vem primeiro (o vestibular aos 17, as noites no primeiro ano).
  // VIDA 54: o marco do jeito desta criança vem antes do marco de qualquer criança.
  const chave = new Map(pool.map(m => [m, (m.ate - m.de) - (m.doJeito ? 4 : 0) + r.next() * 3]));
  pool.sort((a, b) => chave.get(a)! - chave.get(b)!);
  while (escolhidos.length < n && pool.length) escolhidos.push(pool.shift()!);
  const meses = n === 1 ? [r.int(3, 10)] : [r.int(2, 5), r.int(7, 11)];
  return escolhidos.map((m, k) => ({ id: `${p.id}_${m.tipo}_${ano}`, tipo: m.tipo, idade, mes: meses[k], titulo: m.titulo(p, ano, v), ...(m.dele ? { dele: true } : {}) })).sort((a, b) => a.mes - b.mes);
}

/** VIDA 54: o que mais aparece no ano da criança antes dos marcos (o gosto, o medo, o talento) — registrado por fora. */
export const AO_ANO_CRIA44: ((v: Vida, p: Pessoa, c: Cria44, idade: number, ano: number) => void)[] = [];

/** A ficha de criação da criança, no ano de agora (cria, revela o jeito da idade e monta os marcos). */
export function cria44De(v: Vida, p: Pessoa): Cria44 | undefined {
  if (!emCriacao44(v, p)) return v.vp44?.cria[p.id];
  const vp = vp44De(v);
  const ano = anoTemporada42(v);
  const idade = idadePessoa(v, p);
  let c = vp.cria[p.id];
  if (!c) c = vp.cria[p.id] = { pessoaId: p.id, ano: -1, marcos: [], jeito: [], rumo: { confianca: 0, autonomia: 0, limite: 0, autoestima: 0 }, estilos: {}, vistos: {}, livro: [] };
  if (c.ano !== ano) {
    c.ano = ano;
    revelarJeito(c, idade);
    for (const f of AO_ANO_CRIA44) f(v, p, c, idade, ano);
    c.marcos = marcosDoAno44(v, p, c, ano, idade, moraJunto(v.vinculos[p.id]) || fracao71(v, p.id) >= 0.4);
    for (const m of c.marcos) c.vistos[m.tipo] = ano;
  }
  return c;
}

/* ------------------------------------------------------------------ decidir */

export function decidirMarco44(v: Vida, pessoaId: string, id: string, escolha: string, simulado = false): string {
  const p = v.pessoas[pessoaId];
  const vin = v.vinculos[pessoaId];
  // A ficha como está (sem refazer o ano): no fechamento, o ano novo já começou, e os marcos ainda são os do ano que fecha.
  const c = p ? v.vp44?.cria[p.id] : undefined;
  const m = c?.marcos.find(x => x.id === id);
  if (!p || !vin || !c || !m || m.feito) return 'Esse momento já passou.';
  const ops = escolhasDoMarco44(v, p, m);
  let e = ops.find(x => x.id === escolha);
  if (!e) {
    // Sem decisão: o jeito da casa (a presença de antes decide se é conversa, firmeza ou ausência).
    const est = ESTILO_SIMULADO(vin.presenca ?? 40);
    e = ops.find(x => est.includes(x.estilo) && !x.custo && !x.proibe) ?? ops.find(x => !x.custo && !x.proibe) ?? ops[0];
  }
  const r = rngDe(v.id, 'cria44_dec', id, e.id);
  m.intro55 = introDoMarco44(v, p, m);
  const antes55 = { ...c.rumo };
  const ef = efeitoNoJeito44(p, e);
  // O soltar: proibir o que já é decisão dele (aos 16, 17) — ele faz mesmo assim, e o atrito fica.
  const contra = !!e.proibe && m.idade >= 16 && r.chance(0.6);
  for (const k of ['confianca', 'autonomia', 'limite', 'autoestima'] as (keyof Rumo44)[]) {
    let d = ((ef[k] ?? 0) + (ef[k] ? r.normal() * 1.2 : 0)) * (simulado ? 0.7 : 1);
    // Retorno decrescente: quanto mais longe o rumo já foi, menos uma escolha a mais empurra na mesma direção.
    if (d * c.rumo[k] > 0) d *= 1 - Math.abs(c.rumo[k]) / 110;
    c.rumo[k] = Math.round(clamp(c.rumo[k] + d, -100, 100));
  }
  if (contra) { c.rumo.confianca = Math.round(clamp(c.rumo.confianca - 4, -100, 100)); c.rumo.autonomia = Math.round(clamp(c.rumo.autonomia + 4, -100, 100)); }
  c.estilos[e.estilo] = (c.estilos[e.estilo] ?? 0) + 1;
  if (e.tensao) vin.tensao = mudar(vin.tensao, e.tensao + (contra ? 6 : 0));
  if (e.presenca) vin.presenca = mudar(vin.presenca ?? 40, e.presenca);
  if (!simulado && (e.estilo === 'acolher' || e.estilo === 'conversar')) vin.proximidade = mudar(vin.proximidade, 2);
  if (e.custo && !simulado) v.financas.conta -= e.custo;
  if (e.conversa) v.fatos[`fil_conversou_${p.id}`] = v.t;
  const efeito = efeitoEmPalavras55(p, e, antes55, c.rumo);
  const soma55 = (Object.keys(antes55) as (keyof Rumo44)[]).reduce((s, k) => s + Math.abs(c.rumo[k] - antes55[k]), 0);
  if (soma55 > (c.pesou55?.soma ?? 4)) c.pesou55 = { titulo: m.titulo, idade: m.idade, rotulo: e.rotulo, soma: soma55 };
  const fecho = !contra && e.depois ? e.depois(v, p) : undefined;
  const texto = `${textoDoFeito44(p, e, contra)}${fecho ? ` ${fecho}` : ''}`;
  m.feito = { escolha: e.id, estilo: e.estilo, texto, ...(efeito ? { efeito } : {}), ...(simulado ? { simulado: true } : {}) };
  if (!simulado && (m.dele || ['namoro', 'vestibular', 'noites', 'profissao', 'bebida'].includes(m.tipo))) lembrarCom(v, p.id, `${m.titulo}: ${texto}`, m.tipo === 'vestibular' ? 'escola' : 'antigo', 2);
  return texto;
}

/** VIDA 55 · sugestão 18: para onde a escolha puxou, e o que o jeito da criança fez com ela. Sem número e sem nota. */
function efeitoEmPalavras55(p: Pessoa, e: Escolha44, antes: Rumo44, depois: Rumo44): string | undefined {
  const NOME: Record<keyof Rumo44, [string, string]> = { confianca: ['mais confiança em você', 'menos confiança em você'], autonomia: ['mais autonomia', 'mais dependência de casa'], limite: ['mais noção de limite', 'menos noção de limite'], autoestima: ['mais segurança em si', 'menos segurança em si'] };
  const xs = (Object.keys(NOME) as (keyof Rumo44)[]).map(k => ({ k, d: depois[k] - antes[k] })).filter(x => Math.abs(x.d) >= 1).sort((a, b) => Math.abs(b.d) - Math.abs(a.d)).slice(0, 2);
  if (!xs.length) return undefined;
  const sens = eixo(p, 'estabilidade') <= -0.25, desligado = eixo(p, 'responsabilidade') <= -0.25, curioso = eixo(p, 'abertura') >= 0.25;
  const jeito = e.estilo === 'firme' && sens ? ` Por ser sensível, ${p.nome} sentiu mais a bronca do que a regra.`
    : e.estilo === 'acolher' && sens ? ` Por ser sensível, ${p.nome} guardou o colo.`
      : e.estilo === 'firme' && desligado ? ' Para quem vive no mundo da lua, a regra ajudou.'
        : e.estilo === 'deixar' && desligado ? ` ${p.nome} ainda se perde sem alguém por perto.`
          : e.estilo === 'conversar' && curioso ? ` ${p.nome} gosta de entender o porquê.` : '';
  return `Ficou ${xs.map(x => NOME[x.k][x.d > 0 ? 0 : 1]).join(' e ')}.${jeito}`;
}

function textoDoFeito44(p: Pessoa, e: Escolha44, contra: boolean): string {
  if (contra) return `Você ${e.id === 'proibir' ? 'proibiu' : 'pediu que esperasse'}. ${p.nome} fez do jeito ${dele(p)} mesmo assim — e passou semanas sem conversar direito.`;
  const ok = e.estilo === 'conversar' || e.estilo === 'acolher';
  const f: Record<Estilo44, string> = {
    conversar: `Conversaram. ${p.nome} ${ok ? 'saiu da conversa mais leve' : 'ouviu'}.`,
    acolher: `Você ficou perto. ${p.nome} sentiu.`,
    firme: `Você foi firme. ${p.nome} reclamou, e entendeu o limite${eixo(p, 'estabilidade') <= -0.25 ? ' — mas ficou magoad' + o(p, 'o', 'a') : ''}.`,
    deixar: `Você deixou com ${ele(p)}. ${p.nome} se virou${eixo(p, 'responsabilidade') <= -0.25 ? ', do jeito que deu' : ''}.`,
    ausente: `Ninguém tocou no assunto. ${p.nome} tirou as próprias conclusões.`
  };
  return `${e.rotulo}. ${f[e.estilo]}`;
}

/* ------------------------------------------------------------------ o ano que fecha e o "quem virou" */

/** Antes do ano contar: o que ficou sem decisão se resolve pelo jeito da casa, e o ano vira página do livro. */
export function fecharAnoCria44(v: Vida, ano: number): void {
  for (const c of Object.values(v.vp44?.cria ?? {})) {
    if (c.ano !== ano) continue;
    const p = v.pessoas[c.pessoaId];
    if (!p || !p.vivo || !v.vinculos[p.id]) continue;
    for (const m of c.marcos) if (!m.feito) decidirMarco44(v, p.id, m.id, '', true);
    if (c.marcos.length && !c.livro.some(l => l.ano === ano)) {
      const idade = c.marcos[0].idade;
      c.livro.push({ ano, idade, linhas: c.marcos.map(m => ({ titulo: m.titulo, resultado: `${m.feito!.texto}${m.feito!.simulado ? ' (sem você decidir)' : ''}` })), resumo: `${p.nome}, ${idade} ${idade === 1 ? 'ano' : 'anos'}: ${leituraDoRumo44(c.rumo, p)[0]?.texto ?? 'um ano comum'}.` });
      if (c.livro.length > 20) c.livro.splice(0, c.livro.length - 20);
    }
  }
}

/** A leitura do rumo, em palavras (o que a tela mostra no lugar de números). */
export function leituraDoRumo44(r: Rumo44, p?: Pessoa): { eixo: keyof Rumo44; texto: string; tom: 'bom' | 'ruim' | 'neutro' }[] {
  const L: Record<keyof Rumo44, [string, string, string]> = {
    confianca: ['conta as coisas para você', 'guarda a vida para si', 'conta algumas coisas'],
    autonomia: [`se vira ${p ? o(p, 'sozinho', 'sozinha') : 'sozinho'}`, 'ainda depende muito de casa', 'pede ajuda quando precisa'],
    limite: ['cumpre o combinado', 'vive no improviso', 'cumpre quando quer'],
    autoestima: ['acredita que dá conta', 'duvida de si', 'tem dias bons e ruins']
  };
  return (Object.keys(L) as (keyof Rumo44)[])
    .map(k => ({ eixo: k, x: r[k], texto: r[k] >= 20 ? L[k][0] : r[k] <= -20 ? L[k][1] : L[k][2], tom: (r[k] >= 20 ? 'bom' : r[k] <= -20 ? 'ruim' : 'neutro') as 'bom' | 'ruim' | 'neutro' }))
    .sort((a, b) => Math.abs(b.x) - Math.abs(a.x))
    .map(({ eixo, texto, tom }) => ({ eixo, texto, tom }));
}

export const NOME_ESTILO44: Record<Estilo44, string> = { firme: 'firmeza', acolher: 'colo', conversar: 'conversa', deixar: 'liberdade', ausente: 'ausência' };
export function estiloDaCasa44(c: Cria44): Estilo44 | undefined {
  const xs = Object.entries(c.estilos) as [Estilo44, number][];
  if (!xs.length) return undefined;
  return xs.sort((a, b) => b[1] - a[1])[0][0];
}

/** Aos 18: quem virou. Mexe de verdade no temperamento, na relação e na trajetória (a faculdade, o ofício). */
export function quemVirou44(v: Vida, p: Pessoa, c: Cria44, vin: Vinculo): void {
  if (c.quem) return;
  const r = c.rumo;
  const t = p.temperamento;
  if (t) {
    t.responsabilidade = clamp(t.responsabilidade + r.limite / 500, -1, 1);
    t.estabilidade = clamp(t.estabilidade + r.autoestima / 500, -1, 1);
    t.afabilidade = clamp(t.afabilidade + r.confianca / 800, -1, 1);
    t.abertura = clamp(t.abertura + r.autonomia / 900, -1, 1);
  }
  vin.confianca = mudar(vin.confianca, r.confianca / 5);
  vin.proximidade = mudar(vin.proximidade, r.confianca / 8);
  const vida = garantirVida(p);
  vida.aptidao = Math.round(clamp(vida.aptidao + (r.limite + r.autoestima) / 1200, -1, 1) * 100) / 100 + 0;
  const tracos = leituraDoRumo44(r, p).filter(x => x.tom !== 'neutro').slice(0, 3).map(x => x.texto);
  const estilo = estiloDaCasa44(c) ?? 'conversar';
  const jeitos = c.jeito.map(j => tracoDoJeito44(p, JEITOS44.find(x => x.id === j.id)!)).filter(x => x.grau !== 0).map(x => x.nome);
  const texto = `Aos 18, ${p.nome} é ${jeitos.length ? jeitos.slice(0, 2).join(' e ') : 'do jeito ' + dele(p)}${tracos.length ? `: ${tracos.join(', ')}` : ''}. A casa foi, quase sempre, de ${NOME_ESTILO44[estilo]}.${c.pesou55 ? ` O que mais pesou foi aos ${c.pesou55.idade}: ${c.pesou55.titulo.charAt(0).toLowerCase() + c.pesou55.titulo.slice(1)} (“${c.pesou55.rotulo}”).` : ''}`;
  c.quem = { ano: anoTemporada42(v), tracos, texto, estilo };
  c.marcos = [];
  lembrarCom(v, p.id, texto, 'antigo', 3);
  escrever(v, { texto, relevancia: 'biografia', tema: 'filhos', pessoas: [p.id] });
}

/** O gancho do ano: fecha o ano de cada criança; quem fez 18 recebe o "quem virou". */
export function anoDaCriacao44(v: Vida, anoQueFecha: number): void {
  fecharAnoCria44(v, anoQueFecha);
  for (const c of Object.values(v.vp44?.cria ?? {})) {
    const p = v.pessoas[c.pessoaId];
    const vin = v.vinculos[c.pessoaId];
    if (!p || !vin || !p.vivo || c.quem) continue;
    if (idadePessoa(v, p) >= 18) quemVirou44(v, p, c, vin);
  }
}

/** O que a tela mostra do caminho: as quatro idades, a de agora e as que passaram. */
export function idades44(idade: number): { fase: Fase44; nome: string; faixa: string; feito: boolean; agora: boolean }[] {
  const f = fase44(idade);
  const ordem: Fase44[] = ['bebe', 'pequena', 'escola', 'adolescencia'];
  const k = f ? ordem.indexOf(f) : 4;
  return ordem.map((x, i) => ({ fase: x, nome: NOME_FASE44[x], faixa: IDADES_FASE44[x], feito: i < k, agora: i === k }));
}

export const livroDaCria44 = (c: Cria44): Livro44[] => c.livro;
