/**
 * Autoescola: a primeira avaliação interativa do VIDA.
 *
 *   matrícula → aulas (e a preparação que se escolhe fazer) → prova teórica
 *   (poucas perguntas, respondidas pelo jogador; as outras, pela preparação
 *   do personagem) → prova prática (a mão e os nervos: aulas extras ajudam)
 *   → carteira — ou a reprovação, dita com o porquê, e a próxima data.
 *
 * As perguntas são de direção segura e convivência no trânsito (conteúdo
 * original, sem artigo de lei nem número de norma). O jogador responder bem
 * ajuda; a preparação do personagem continua importando (quem estudou a
 * apostila acerta as que o jogador não viu).
 */

import type { Rng } from '../rng';
import { clamp, rngDe } from '../rng';
import type { Processo, Vida } from '../tipos';
import { escrever } from '../nucleo';
import { fraseDaReprovacaoTeorica } from './composicao';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { economiaLocal } from '../dados/lugares';
import { vereditoDePagar, pagar } from './dinheiro';
import { perfilDaVida } from '../mundo/vida';
import { regrasDaVida, idadeParaComecar, idadeParaDirigir, fraseDaDirecao } from '../mundo/regras';
import { idade } from '../nucleo';

/**
 * A CARTEIRA DE MOTORISTA DESTE LUGAR — a fonte única para a ação, a
 * elegibilidade, o processo, a prova, a tela e a biografia (`mundo/regras`).
 * O nome do documento (a CNH no Brasil), as etapas (aprendiz, provisória,
 * plena) e as idades vêm da regra do lugar onde a pessoa mora: universal →
 * país → estado/província.
 */
export function habilitacaoDaVida(v: Vida) {
  const r = regrasDaVida(v).direcao;
  const obrig = r.autoescolaObrigatoria;
  return {
    regra: r,
    /** "a CNH", "a carteira de motorista", "a carta de condução" (os nomes do jogo são femininos). */
    a: `a ${r.nome}`,
    /** Onde se aprende: a autoescola (obrigatória) ou as aulas de direção (opcionais, a prova é no órgão de trânsito). */
    escola: obrig ? 'autoescola' : 'aulas de direção',
    naEscola: obrig ? 'na autoescola' : 'nas aulas de direção',
    comeca: idadeParaComecar(r),
    sozinho: idadeParaDirigir(r),
    frase: fraseDaDirecao(r)
  };
}

/** Pode começar o processo da carteira? A idade é a do lugar (a permissão de aprendiz, se houver). */
export function podeComecarCnh(v: Vida): Veredito {
  const h = habilitacaoDaVida(v);
  if (idade(v) < h.comeca) return bloqueio('ilegal', h.frase);
  // VIDA 12.5 (M2): quem desistiu espera um ano para tentar de novo (antes, uma vida reprovava 45 vezes em sequência).
  const desistiu = v.fatos['cnh_desistiu'];
  if (desistiu !== undefined && v.t - desistiu < 12) return bloqueio('incompativel', 'Desistiu há pouco: a carteira fica para o ano que vem.');
  return PERMITIDO;
}

/** Quem aplica a prova (no Brasil, "o Detran" → "do Detran"); sem nome no perfil, a prova é só "de direção". */
/** VIDA 71: os Detrans são do Código Nacional de Trânsito de 1966; antes, a prova fica sem o nome do órgão. */
const orgaoDeTransito = (v: Vida) => (v.era && v.t < 1967 * 12 ? undefined : perfilDaVida(v).cotidiano?.transito);
const doTransito = (v: Vida) => { const t = orgaoDeTransito(v); return t ? t.replace(/^o /, 'do ').replace(/^a /, 'da ') : 'de direção'; };
const no = (t: string) => t.replace(/^o /, 'no ').replace(/^a /, 'na ');

export type ProcessoCnh = Extract<Processo, { tipo: 'cnh' }>;

export interface PerguntaCnh { id: string; enunciado: string; opcoes: [string, string, string]; /** Índice da resposta segura. */ certa: 0 | 1 | 2 }

export const PERGUNTAS_CNH: readonly PerguntaCnh[] = [
  { id: 'faixa', enunciado: 'Uma faixa de pedestres sem semáforo, e alguém parado na calçada, esperando para atravessar. Você:', opcoes: ['Reduz e para: a vez é de quem está a pé.', 'Buzina para avisar que vai passar.', 'Acelera para passar antes que a pessoa desça.'], certa: 0 },
  { id: 'chuva', enunciado: 'Começa a chover forte na avenida. O mais seguro é:', opcoes: ['Manter a velocidade de sempre, com atenção.', 'Aumentar a distância do carro da frente e reduzir a velocidade.', 'Frear forte nas curvas para não escorregar.'], certa: 1 },
  { id: 'ciclista', enunciado: 'Um ciclista vai à sua frente, na mesma faixa. Para ultrapassar:', opcoes: ['Buzinar até ele ir para o canto.', 'Passar rápido e colado, para não atrapalhar o trânsito.', 'Esperar espaço e passar com distância lateral folgada.'], certa: 2 },
  { id: 'sono', enunciado: 'Na estrada, à noite, o sono começa a pesar. Você:', opcoes: ['Para num lugar seguro e descansa.', 'Abre a janela, liga o som e segue.', 'Acelera para chegar logo.'], certa: 0 },
  { id: 'amarelo', enunciado: 'O semáforo fica amarelo quando você está chegando perto da faixa. Você:', opcoes: ['Acelera para cruzar antes do vermelho.', 'Para, se der para parar com segurança.', 'Freia de uma vez, em qualquer situação.'], certa: 1 },
  { id: 'sirene', enunciado: 'Uma ambulância com a sirene ligada se aproxima por trás. Você:', opcoes: ['Mantém a faixa: ela que desvie.', 'Freia no meio da pista.', 'Abre caminho, com sinal e cuidado.'], certa: 2 },
  { id: 'faixa_troca', enunciado: 'Antes de mudar de faixa, o certo é:', opcoes: ['Sinalizar, olhar os retrovisores e o ponto cego.', 'Mudar e sinalizar depois.', 'Confiar no retrovisor de dentro.'], certa: 0 },
  { id: 'bebida', enunciado: 'Numa festa, você bebeu duas latas de cerveja. Para voltar para casa:', opcoes: ['Toma um café forte e dirige devagar.', 'Não dirige: pede carona, táxi ou aplicativo.', 'Dirige, porque é perto.'], certa: 1 },
  { id: 'escola', enunciado: 'Perto de uma escola, na hora da saída, com crianças na calçada:', opcoes: ['Mantém a velocidade da via.', 'Buzina para as crianças saírem.', 'Reduz bastante e fica pronto para parar.'], certa: 2 },
  // VIDA 77: o dobro do banco e mais um pouco (com nove, quem reprovava via as mesmas três de sempre).
  { id: 'cinto', enunciado: "Quem vai no banco de trás, num trajeto curto:", opcoes: ["Só usa o cinto na estrada.", "Usa o cinto sempre, como quem vai na frente.", "Não precisa: o banco da frente protege."], certa: 1 },
  { id: 'celular', enunciado: "O celular toca com o carro andando. Você:", opcoes: ["Deixa tocar e vê depois de parar num lugar permitido.", "Atende rápido, no viva-voz da mão.", "Lê só o nome de quem ligou."], certa: 0 },
  { id: 'neblina', enunciado: "A neblina fecha a estrada de repente:", opcoes: ["Liga o farol alto, para enxergar mais longe.", "Para na pista e espera passar.", "Reduz, usa o farol baixo e aumenta a distância."], certa: 2 },
  { id: 'aquaplanagem', enunciado: "O carro começa a deslizar sobre a água, e o volante fica leve. Você:", opcoes: ["Solta o acelerador e mantém o volante firme, sem frear de uma vez.", "Pisa fundo no freio.", "Vira o volante para os dois lados até ele pegar."], certa: 0 },
  { id: 'rotatoria', enunciado: "Você chega a uma rotatória com carros já circulando nela:", opcoes: ["Entra: quem chega empurra.", "Dá a vez a quem já está circulando.", "Buzina e entra devagar."], certa: 1 },
  { id: 'crianca', enunciado: "Uma criança pequena vai com você no carro:", opcoes: ["No colo de um adulto, no banco da frente.", "No banco de trás, com o cinto de adulto.", "Na cadeirinha do tamanho dela, presa no banco de trás."], certa: 2 },
  { id: 'bola', enunciado: "Uma bola rola para a rua, entre dois carros estacionados:", opcoes: ["Freia e espera: atrás da bola costuma vir uma criança.", "Desvia da bola e segue.", "Buzina para avisar."], certa: 0 },
  { id: 'farol_alto', enunciado: "Um carro vem no sentido contrário, à noite, e você está com o farol alto:", opcoes: ["Deixa: assim os dois enxergam.", "Troca pelo baixo antes de cruzar com ele.", "Apaga o farol até ele passar."], certa: 1 },
  { id: 'pneu', enunciado: "O pneu está quase liso, mas o carro ainda anda bem. O que muda?", opcoes: ["Nada, enquanto não furar.", "Só o consumo.", "O carro demora mais para parar, ainda mais no molhado."], certa: 2 },
  { id: 'distancia', enunciado: "A distância segura do carro da frente serve para:", opcoes: ["Dar tempo de ver, decidir e parar.", "Ninguém entrar na sua frente.", "Economizar combustível."], certa: 0 },
  { id: 'ultrapassar', enunciado: "Numa curva sem visão, o caminhão da frente vai devagar:", opcoes: ["Ultrapassa depressa.", "Espera um trecho reto, com visão e onde a ultrapassagem é permitida.", "Cola nele, para ele perceber."], certa: 1 },
  { id: 'pane', enunciado: "O carro para no meio da estrada. Depois de sair da pista, você:", opcoes: ["Fica dentro dele, com o pisca ligado.", "Abre o capô e espera na frente do carro.", "Sinaliza a uma boa distância e espera longe do tráfego."], certa: 2 },
  { id: 'acidente', enunciado: "Você chega primeiro a um acidente, e há um ferido no chão:", opcoes: ["Sinaliza o lugar e chama o socorro, sem mexer na pessoa.", "Coloca a pessoa no carro e vai para o hospital.", "Dá água e levanta a pessoa."], certa: 0 },
  { id: 'trem', enunciado: "A cancela da linha do trem começa a baixar:", opcoes: ["Passa: ainda dá tempo.", "Para antes da linha e espera abrir.", "Desvia da cancela se não vier trem."], certa: 1 },
  { id: 'remedio', enunciado: "O remédio que você tomou tem um aviso de sonolência:", opcoes: ["Dirige com a janela aberta.", "Dirige só perto de casa.", "Não dirige enquanto durar o efeito."], certa: 2 },
  { id: 'pressa', enunciado: "Você está dez minutos atrasado. Correr acima do limite, na cidade:", opcoes: ["Ganha pouco tempo e aumenta muito o risco.", "Compensa, se a rua estiver vazia.", "É aceitável se você conhece o caminho."], certa: 0 },
  { id: 'moto', enunciado: "Na hora de abrir a porta do carro estacionado:", opcoes: ["Abre logo, para não atrapalhar.", "Olha o retrovisor e para trás: pode vir uma moto ou uma bicicleta.", "Abre só um pouco e empurra."], certa: 1 },
  { id: 'descida', enunciado: "Numa descida longa de serra:", opcoes: ["Desce em ponto morto, para economizar.", "Segura só no freio, o tempo todo.", "Usa uma marcha mais baixa, para o motor ajudar a segurar."], certa: 2 }
];

/** Quantas perguntas o jogador responde (as outras, a preparação do personagem). */
export const PERGUNTAS_DO_JOGADOR = 3;
const TOTAL_DA_PROVA = 5;
const MINIMO = 4;

export const processoCnh = (v: Vida): ProcessoCnh | undefined => v.processos.find((p): p is ProcessoCnh => p.tipo === 'cnh');

/** A prova teórica está marcada e esperando o jogador. */
export const cnhEmProva = (v: Vida): ProcessoCnh | undefined => { const p = processoCnh(v); return p?.fase === 'prova' && p.prova ? p : undefined; };

/** O dia da prova chegou: sorteia as perguntas (a teórica) — ou resolve a prática, se a teórica já passou. */
export function diaDaProvaCnh(v: Vida, r: Rng, p: ProcessoCnh): void {
  if (p.teoricaOk) { if (!esperarIdade(v, p)) provaPratica(v, r, p); return; }
  const rr = rngDe(v.id, 'cnh', p.id, p.tentativas);
  // VIDA 77: as que esta pessoa viu menos vezes vêm primeiro.
  const vistas = (id: string) => v.fatos[`cnhq:${id}`] ?? 0, menos = [...new Set(PERGUNTAS_CNH.map(x => vistas(x.id)))].sort((a, b) => a - b);
  const escolhidas: string[] = [];
  for (const n of menos) { const ids = PERGUNTAS_CNH.map(x => x.id).filter(id => vistas(id) === n); while (ids.length && escolhidas.length < PERGUNTAS_DO_JOGADOR) escolhidas.push(ids.splice(rr.int(0, ids.length - 1), 1)[0]); }
  for (const id of escolhidas) v.fatos[`cnhq:${id}`] = vistas(id) + 1;
  p.fase = 'prova';
  p.prova = { perguntas: escolhidas, atual: 0, acertos: 0 };
}

/** A pergunta da vez. */
export function perguntaAtual(p: ProcessoCnh): PerguntaCnh | undefined {
  const id = p.prova?.perguntas[p.prova.atual];
  return PERGUNTAS_CNH.find(x => x.id === id);
}

/** Chance de o personagem acertar uma pergunta que o jogador não respondeu: a apostila estudada, a cabeça. */
export const chanceDaPreparacao = (v: Vida, p: ProcessoCnh) => clamp(0.5 + (p.preparo ?? 0) * 0.13 + (v.mente.cognicao - 50) / 250 - (v.mente.estresse > 65 ? 0.08 : 0), 0.3, 0.93);

/**
 * Responde a pergunta da vez. Devolve `continua` enquanto há pergunta; no
 * fim, o resultado da teórica (e, se passou, da prática — no mesmo dia).
 */
export function responderPerguntaCnh(v: Vida, r: Rng, k: number): { continua: true } | { continua: false; texto: string; tom: 'bom' | 'ruim' | 'neutro' } {
  const p = cnhEmProva(v)!;
  const q = perguntaAtual(p)!;
  const prova = p.prova!;
  if (k === q.certa) prova.acertos += 1;
  prova.atual += 1;
  if (prova.atual < prova.perguntas.length) return { continua: true };
  // As outras perguntas da prova: quem estudou a apostila acerta mais.
  let doPreparo = 0;
  for (let j = 0; j < TOTAL_DA_PROVA - PERGUNTAS_DO_JOGADOR; j++) if (r.chance(chanceDaPreparacao(v, p))) doPreparo += 1;
  const total = prova.acertos + doPreparo;
  p.prova = undefined;
  if (total < MINIMO) {
    p.tentativas += 1;
    p.fase = 'aulas';
    p.tFim = v.t + 3;
    pagar(v, 250);
    // VIDA 58: a conta dita por inteiro (antes, quem acertava as três que respondeu lia "3 acertos de 5" sem saber de onde vinham as outras duas).
    const outras = TOTAL_DA_PROVA - PERGUNTAS_DO_JOGADOR;
    const texto = `Prova teórica de ${TOTAL_DA_PROVA} questões: você acertou ${prova.acertos} das ${PERGUNTAS_DO_JOGADOR} que respondeu; das outras ${outras}, que saem do estudo da apostila, ${doPreparo === 0 ? "nenhuma" : doPreparo}. Total: ${total}. Precisava de ${MINIMO}. Nova prova em alguns meses — estudar a apostila e fazer simulados é o que mais ajuda.`;
    // FIX pós-REWORK 4: a reprovação é desta vida (quão perto, a tentativa, o nervoso, quem esperava).
    escrever(v, { texto: fraseDaReprovacaoTeorica(v, { total, minimo: MINIMO, deTotal: TOTAL_DA_PROVA, tentativa: p.tentativas, preparo: p.preparo ?? 0, nomeDaProva: doTransito(v), chave: p.id }), relevancia: relevanciaDaReprovacao(v), tema: 'lugar', tom: 'ruim' });
    if (p.tentativas >= 3) desistir(v, p);
    return { continua: false, texto, tom: 'ruim' };
  }
  p.teoricaOk = true;
  // VIDA 66: a aprovação também diz a conta inteira (antes, "5 acertos de 5" para quem tinha visto três perguntas).
  const teorica = `Prova teórica de ${TOTAL_DA_PROVA} questões: você acertou ${prova.acertos} das ${PERGUNTAS_DO_JOGADOR} que respondeu; das outras ${TOTAL_DA_PROVA - PERGUNTAS_DO_JOGADOR}, que saem do estudo da apostila, ${doPreparo}. Total: ${total} — aprovad${v.eu.genero === 'feminino' ? 'a' : 'o'}.`;
  if (esperarIdade(v, p)) {
    const h = habilitacaoDaVida(v);
    const aprendiz = h.regra.aprendiz;
    return { continua: false, texto: `${teorica} ${aprendiz ? `Com ${artigoDe(aprendiz.nome)} ${aprendiz.nome}, já dá para dirigir acompanhad${v.eu.genero === 'feminino' ? 'a' : 'o'} de um adulto habilitado. ` : ''}A prova prática fica para os ${h.sozinho}.`, tom: 'bom' };
  }
  const pratica = provaPratica(v, r, p);
  return { continua: false, texto: `${teorica} ${pratica.texto}`, tom: pratica.passou ? 'bom' : 'neutro' };
}

const artigoDe = (nome: string) => (/^(licença|permissão|carteira|carta|conduite)/i.test(nome) ? 'a' : 'o');

/**
 * Antes da idade de dirigir sozinho, a prática espera (o aprendiz dirige
 * acompanhado). Marca a prova para quando a idade chegar.
 */
function esperarIdade(v: Vida, p: ProcessoCnh): boolean {
  const falta = habilitacaoDaVida(v).sozinho - idade(v);
  if (falta <= 0) return false;
  p.fase = 'aulas';
  p.tFim = v.t + falta * 12;
  return true;
}

/** "Tirou a carteira de motorista." / "Tirou a Permissão para Dirigir; a CNH sem restrições vem aos 19." */
function tirou(v: Vida): string {
  const h = habilitacaoDaVida(v);
  const prov = h.regra.provisoria;
  return prov && h.regra.plena > idade(v) ? `tirou ${artigoDe(prov.nome)} ${prov.nome} (${h.a} sem restrições vem aos ${h.regra.plena})` : `tirou ${h.a}`;
}

/** A prova prática: a mão (as aulas, as extras) e os nervos. */
function provaPratica(v: Vida, r: Rng, p: ProcessoCnh): { passou: boolean; texto: string } {
  const chance = clamp(0.58 + (p.pratica ?? 0) * 0.12 + (p.tentativasPratica ?? 0) * 0.06 - (v.mente.estresse > 60 ? 0.12 : 0) + (v.mente.cognicao - 50) / 400, 0.25, 0.92);
  if (r.chance(chance)) {
    v.processos = v.processos.filter(x => x.id !== p.id);
    v.trabalho.licencas.push('cnh');
    v.fatos['cnh57_t'] = v.t; // VIDA 57 · fase 6: as categorias C, D e E pedem tempo de carteira.
    const primeira = p.tentativas === 0 && !p.tentativasPratica;
    const t = tirou(v);
    const texto = primeira ? `Na prática, o examinador anotou pouco: passou de primeira e ${t}.` : `Na prática, desta vez a baliza entrou. ${t.charAt(0).toUpperCase()}${t.slice(1)}.`;
    escrever(v, { texto: primeira ? `Passou na prova ${doTransito(v)} de primeira e ${t}.` : `${t.charAt(0).toUpperCase()}${t.slice(1)}, depois de reprovar antes.`, relevancia: 'biografia', tema: 'lugar', tom: 'bom' });
    return { passou: true, texto };
  }
  p.tentativasPratica = (p.tentativasPratica ?? 0) + 1;
  p.fase = 'aulas';
  p.tFim = v.t + 3;
  pagar(v, 450);
  const erro = rngDe(v.id, 'cnh_erro', p.id, p.tentativasPratica).pick(['a baliza não entrou', 'o carro morreu na subida', 'faltou olhar o retrovisor na conversão', 'o nervosismo apertou no cruzamento']);
  const texto = `Na prática, ${erro}: reprovad${v.eu.genero === 'feminino' ? 'a' : 'o'}. As respostas da teórica estavam certas e continuam valendo; no volante é outra prova, e o que pesa são as aulas e os nervos. A nova prática é em alguns meses.`;
  escrever(v, { texto: `Reprovou na prova prática ${doTransito(v)}: ${erro}.`, relevancia: relevanciaDaReprovacao(v), tema: 'lugar', tom: 'ruim' });
  if (p.tentativasPratica >= 3) desistir(v, p);
  return { passou: false, texto };
}

/** Depois da segunda desistência, as reprovações já não contam a vida (ficam no registro técnico). */
const relevanciaDaReprovacao = (v: Vida) => ((v.fatos['cnh_desistencias'] ?? 0) >= 2 ? 'tecnico' as const : 'cotidiano' as const);

function desistir(v: Vida, p: ProcessoCnh): void {
  v.processos = v.processos.filter(x => x.id !== p.id);
  v.fatos['cnh_desistiu'] = v.t;
  v.fatos['cnh_desistencias'] = (v.fatos['cnh_desistencias'] ?? 0) + 1;
  const t = orgaoDeTransito(v);
  // FIX pós-REWORK 4: desistir também é desta vida (onde emperrou, o que fica no lugar, quanto custou).
  const r = rngDe(v.id, 'cnh_desistiu', p.id);
  const onde = p.teoricaOk ? r.pick(['na prova prática', 'na baliza', 'no exame de rua']) : r.pick(['na teórica', 'nas perguntas da teórica']);
  const depois = r.pick(['O ônibus continuou sendo o jeito de ir', 'A bicicleta ganhou importância', 'Carona virou um assunto delicado', 'A carteira virou um "um dia eu tiro"', 'O dinheiro das taxas doeu mais do que a reprovação']);
  const carteira = habilitacaoDaVida(v).a.replace(/^a /, 'da ');
  escrever(v, { texto: t ? `Três reprovações ${no(t)}, ${onde}: desistiu da carteira por um tempo. ${depois}.` : `Três reprovações ${onde}: desistiu ${carteira} por um tempo. ${depois}.`, relevancia: relevanciaDaReprovacao(v), tema: 'lugar', tom: 'ruim' });
}

/* ------------------------------------------------------------- Preparação */

export type ComoPreparar = 'teoria' | 'pratica';
const custoAulas = (v: Vida) => Math.round(480 * economiaLocal(v.moradia.municipioId).custo / 10) * 10;

export function disponibilidadePrepararCnh(v: Vida, como: ComoPreparar): Veredito {
  const p = processoCnh(v);
  if (!p) return bloqueio('incompativel', `Primeiro, a matrícula ${habilitacaoDaVida(v).naEscola}.`);
  if (p.fase === 'prova') return bloqueio('incompativel', 'A prova é agora.');
  const chave = `cnh_prep_${como}`;
  if (v.fatos[chave] !== undefined && v.t - v.fatos[chave] < 12) return bloqueio('incompativel', como === 'teoria' ? 'A apostila deste ano já foi estudada.' : 'As aulas extras deste ano já foram feitas.');
  if (como === 'teoria' && (p.teoricaOk || (p.preparo ?? 0) >= 3)) return bloqueio('incompativel', p.teoricaOk ? 'A teórica já passou.' : 'A apostila está na ponta da língua.');
  if (como === 'pratica' && (p.pratica ?? 0) >= 3) return bloqueio('incompativel', 'Mais aula extra não muda muito agora.');
  return como === 'pratica' ? vereditoDePagar(v, custoAulas(v), 'Aulas extras custam uns') : PERMITIDO;
}

export function prepararCnh(v: Vida, como: ComoPreparar): string {
  const p = processoCnh(v)!;
  v.fatos[`cnh_prep_${como}`] = v.t;
  if (como === 'teoria') { p.preparo = (p.preparo ?? 0) + 1; return 'Estudou a apostila e fez simulados até as placas virarem conversa de mesa.'; }
  pagar(v, custoAulas(v));
  p.pratica = (p.pratica ?? 0) + 1;
  return 'Aulas extras: baliza, subida com freio de mão, o cruzamento que dava medo.';
}

/** Em palavras (Compras · Transporte). */
export function leituraDaAutoescola(v: Vida): string | undefined {
  const p = processoCnh(v);
  if (!p) return undefined;
  const prep = ['a apostila ainda fechada', 'a apostila começada', 'a apostila estudada', 'a apostila na ponta da língua'][Math.min(3, p.preparo ?? 0)];
  const mao = ['só as aulas obrigatórias', 'algumas aulas extras', 'bastante aula extra', 'mão firme'][Math.min(3, p.pratica ?? 0)];
  const h = habilitacaoDaVida(v);
  const Escola = h.escola.charAt(0).toUpperCase() + h.escola.slice(1);
  if (p.fase === 'prova') return `${Escola}: a prova teórica é agora.`;
  const espera = p.teoricaOk && idade(v) < h.sozinho ? `teórica aprovada; a prática fica para os ${h.sozinho}` : p.teoricaOk ? 'teórica aprovada; falta a prática' : 'aulas em andamento';
  return `${Escola}: ${espera} — ${p.teoricaOk ? mao : `${prep}, ${mao}`}.`;
}

/**
 * VIDA 25 · QUANDO LEMBRAR DA CARTEIRA — o jogador esquecia que podia tirá-la (a porta morava só em Compras · Veículos).
 * A lembrança aparece no painel "Agora" só quando a pessoa PODE começar (a idade do lugar, sem carteira, sem processo em
 * andamento, fora da prisão) e há um MOTIVO de agora, em ordem de força:
 *   'veiculo'  tem carro ou moto e não pode dirigir;
 *   'idade'    acabou de chegar à idade (o ano em que pode começar e o seguinte);
 *   'trabalho' trabalha e o trajeto de todo dia é de transporte público (ou procura emprego), até os 35.
 * O motivo é a chave da dispensa: dispensar "agora não" cala aquele motivo; um motivo novo (comprou um carro) volta a
 * aparecer uma vez. Nenhum motivo: nada aparece (sem lembrete perpétuo).
 */
export type MotivoCnh = 'veiculo' | 'idade' | 'trabalho';
export function lembrarDaCnh(v: Vida): { motivo: MotivoCnh; texto: string } | undefined {
  const h = habilitacaoDaVida(v);
  const i = idade(v);
  if (v.morte || v.justica?.prisao || v.trabalho.licencas.includes('cnh') || v.processos.some(p => p.tipo === 'cnh')) return undefined;
  if (podeComecarCnh(v).grau !== 'permitido' || i > 70) return undefined;
  const motor = v.financas.bens.some(b => b.tipo === 'veiculo' && ['carro', 'moto'].includes(categoriaSimples(b.modeloId)));
  if (motor) return { motivo: 'veiculo', texto: `Você tem um veículo e não pode dirigi-lo: falta ${h.a}.` };
  if (i <= h.comeca + 1) return { motivo: 'idade', texto: `Você já tem idade para tirar ${h.a}. ${h.frase}` };
  if (i <= 35 && i >= 18 && !v.financas.bens.some(b => b.tipo === 'veiculo')) return { motivo: 'trabalho', texto: `Sem ${h.a}, o carro e a moto ficam fora das opções — no trajeto, nas vagas que pedem, nas viagens.` };
  return undefined;
}
const categoriaSimples = (modeloId: string) => (/moto|scooter|bike|bicicleta/.test(modeloId) ? (/bicicleta|bike/.test(modeloId) ? 'bicicleta' : 'moto') : /barco|lancha|veleiro|jet|aviao|aeronave|helicoptero|iate/.test(modeloId) ? 'outro' : 'carro');
