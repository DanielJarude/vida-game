/**
 * VIDA 53 · Fase 5.1 — O LAÇO QUE VOCÊ MOVE. Modelo principal: Laço. Apoio: Mesa (o assunto do ano).
 *
 *   AÇÕES POR FASE   a fase deixava de ser só um rótulo: agora decide o que você pode começar. No começo, chamar
 *                    para sair e apresentar aos amigos; no namoro, viajar e conhecer a família; na rotina, quebrar a
 *                    rotina; na crise, a conversa séria, a terapia, o tempo; na reconciliação, renovar os votos. Com
 *                    os pais, os irmãos, o amigo e o filho adulto, o mesmo — na escala de cada laço. Duas por ano com
 *                    cada pessoa, cada uma uma vez no ano. O efeito (e o risco) aparece antes.
 *   ASSUNTOS         o ciúme, a sogra, a proposta em outra cidade, a dívida escondida, a doença do sogro (e os dos
 *                    pais, dos irmãos, do amigo, do filho). Uma vez por laço — mas o que fica para depois VOLTA, um
 *                    ou dois anos mais tarde, mais pesado.
 */
import type { Pessoa, Vida, Vinculo } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade, idadePessoa, lembrarCom, parceiro } from '../../nucleo';
import { flex } from '../../texto';
import { moraJunto } from '../../sistemas/vinculos';
import { anoTemporada42, mudar } from '../../v42/comum42';
import { sm44 } from '../../v44/criacao/criacao44';
import { comLaco44, faseDoLaco44, laco44De, menorNoLaco65, tipoDoLaco44 } from '../../v44/laco/laco44';
import type { Laco44, TipoLaco44 } from '../../v44/tipos44';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { anoQueFecha42 } from '../../v42/comum42';
import { GANCHO_FASE53 } from '../../sistemas/interacoes';
import { marcarVisto53, sortear53 } from '../vistos53';
import './vontades53';

const o = (p: Pessoa, m: string, f: string) => flex(p.genero, m, f, m);
const ele = (p: Pessoa) => o(p, 'ele', 'ela');
const dele = (p: Pessoa) => o(p, 'dele', 'dela');

interface Ef53 { prox?: number; conf?: number; tensao?: number }
function aplicar(vin: Vinculo, ef: Ef53, k = 1) {
  if (ef.prox) vin.proximidade = mudar(vin.proximidade, ef.prox * k);
  if (ef.conf) vin.confianca = mudar(vin.confianca, ef.conf * k);
  if (ef.tensao) vin.tensao = mudar(vin.tensao, ef.tensao * k);
}
const efEmPalavras = (ef: Ef53) => [ef.prox ? (ef.prox > 0 ? 'aproxima' : 'afasta') : '', ef.conf ? (ef.conf > 0 ? 'mais confiança' : 'menos confiança') : '', ef.tensao ? (ef.tensao < 0 ? 'alivia a tensão' : 'pesa o clima') : ''].filter(Boolean).join(', ');

/* ================================================================== as ações por fase */

export interface AcaoLaco53 {
  id: string;
  rotulo: (p: Pessoa, v: Vida, tipo: TipoLaco44) => string;
  sobre: string;
  custo?: (v: Vida) => number;
  /** A chance de dar certo (ausente: sempre). A confiança ajuda; a tensão atrapalha. */
  chance?: number;
  bom: Ef53;
  ruim?: Ef53;
  tBom: (p: Pessoa) => string;
  tRuim?: (p: Pessoa) => string;
  quando?: (v: Vida, p: Pessoa, vin: Vinculo, tipo: TipoLaco44) => boolean;
  efeito?: (v: Vida, p: Pessoa, vin: Vinculo, deuCerto: boolean) => void;
  /** Vai para o álbum quando dá certo. */
  marco?: boolean;
}

const casados = (vin: Vinculo) => vin.romance?.estagio === 'casamento';

const CONVERSAR_SERIO: AcaoLaco53 = {
  id: 'conversar_serio', rotulo: p => `Sentar e conversar sério com ${p.nome}`, sobre: 'Tudo na mesa, sem gritar. Pode resolver — ou abrir mais a ferida.', chance: 0.6,
  bom: { tensao: -15, conf: 6 }, ruim: { tensao: 6 }, tBom: p => `Vocês falaram até tarde. ${p.nome} chorou, você também. Saiu mais leve.`, tRuim: p => `A conversa virou briga. ${p.nome} saiu batendo a porta.`
};
const ESTENDER_MAO: AcaoLaco53 = {
  id: 'estender_mao', rotulo: p => `Mandar uma mensagem para ${p.nome}`, sobre: 'Depois de tanto tempo, o primeiro passo. Pode não ter resposta.', chance: 0.35,
  bom: { tensao: -15, conf: 5, prox: 6 }, ruim: { tensao: 2 }, tBom: p => `${p.nome} respondeu. Duas linhas. Já é um começo.`, tRuim: p => `Visualizada. ${p.nome} não respondeu.`
};

export const ACOES_LACO53: Record<string, AcaoLaco53[]> = {
  /* ------------------------------------------------------------ o par */
  'par:conhecer': [
    { id: 'chamar_sair', rotulo: p => `Chamar ${p.nome} para sair de novo`, sobre: 'Um programa novo, só os dois.', chance: 0.8, custo: v => sm44(v, 0.15), bom: { prox: 8 }, ruim: { prox: -2 }, tBom: p => `Era para ser um café. Virou a noite inteira com ${p.nome}.`, tRuim: p => `${p.nome} desmarcou em cima da hora. "Fica para a próxima."` },
    { id: 'apresentar_amigos', rotulo: p => `Apresentar ${p.nome} aos seus amigos`, sobre: 'Seus amigos vão opinar. Todos.', chance: 0.7, bom: { prox: 5, conf: 6 }, ruim: { tensao: 5 }, tBom: p => `${p.nome} riu das piadas da turma — e a turma aprovou.`, tRuim: p => `Um amigo fez uma piada sem graça. ${p.nome} ficou quiet${o(p, 'o', 'a')} a noite inteira.` }
  ],
  'par:namoro': [
    { id: 'viajar_junto', rotulo: () => 'Viajar juntos pela primeira vez', sobre: 'Dias inteiros lado a lado. Ou vira coisa séria, ou vira briga na estrada.', chance: 0.8, custo: v => sm44(v, 1.5), bom: { prox: 10, conf: 4 }, ruim: { tensao: 8 }, tBom: p => `Uma viagem com ${p.nome} que vocês vão contar para todo mundo.`, tRuim: () => 'Brigaram por causa do mapa, do horário, do quarto. Voltaram calados.', marco: true },
    { id: 'conhecer_familia', rotulo: p => `Levar ${p.nome} para conhecer sua família`, sobre: 'O almoço de domingo vira prova.', chance: 0.65, bom: { prox: 6, conf: 8 }, ruim: { tensao: 6 }, tBom: p => `Sua mãe gostou de ${p.nome}. Disse isso três vezes.`, tRuim: p => `Alguém da família fez uma pergunta indiscreta. ${p.nome} sorriu amarelo.`, marco: true },
    { id: 'apresentar_amigos', rotulo: p => `Juntar ${p.nome} e os seus amigos`, sobre: 'Os dois mundos na mesma mesa.', chance: 0.75, bom: { prox: 5, conf: 4 }, ruim: { tensao: 4 }, tBom: () => 'A noite acabou com todo mundo no mesmo grupo de mensagens.', tRuim: () => 'Os mundos não se misturaram. Nem um pouco.' }
  ],
  'par:noivado': [
    { id: 'planejar_casamento', rotulo: () => 'Planejar o casamento juntos', sobre: 'A lista de convidados é a primeira briga do casamento.', chance: 0.7, bom: { prox: 6, conf: 6 }, ruim: { tensao: 7 }, tBom: () => 'Fecharam a data, o lugar e (quase) a lista.', tRuim: () => 'A lista de convidados virou briga de família.' },
    { id: 'conhecer_familia', rotulo: p => `Juntar a sua família e a de ${p.nome}`, sobre: 'As duas famílias à mesma mesa pela primeira vez.', chance: 0.65, bom: { prox: 6, conf: 6 }, ruim: { tensao: 6 }, tBom: () => 'As mães trocaram receitas. Os pais, opiniões sobre futebol.', tRuim: () => 'Um comentário sobre política estragou a sobremesa.' }
  ],
  'par:morar': [
    { id: 'dividir_tarefas', rotulo: () => 'Sentar e dividir as tarefas da casa', sobre: 'Quem lava, quem cozinha, quem lembra do lixo.', bom: { tensao: -8, conf: 4 }, tBom: () => 'A tabela está na geladeira. Por enquanto, funciona.' },
    { id: 'planejar_a_dois', rotulo: () => 'Planejar alguma coisa a dois', sobre: 'Um objetivo comum: uma viagem, um curso, um sonho.', chance: 0.85, bom: { prox: 7, conf: 4 }, ruim: { prox: -2 }, tBom: () => 'Uma planilha de sonho na parede. Os dois anotam.', tRuim: () => 'Cada um queria uma coisa. Ficou para outra hora.' }
  ],
  'par:casamento': [
    { id: 'planejar_a_dois', rotulo: () => 'Planejar o próximo passo juntos', sobre: 'Casa, filhos, mudança de vida — falar do futuro.', chance: 0.8, bom: { prox: 7, conf: 5 }, ruim: { tensao: 5 }, tBom: () => 'Vocês saíram da conversa com um plano. E de mãos dadas.', tRuim: () => 'Descobriram que querem coisas diferentes. Por ora.' },
    { id: 'viajar_junto', rotulo: () => 'Uma viagem só dos dois', sobre: 'Longe da casa e das contas.', chance: 0.85, custo: v => sm44(v, 2), bom: { prox: 9, tensao: -6 }, ruim: { tensao: 4 }, tBom: () => 'Dias sem relógio.', tRuim: () => 'Choveu a viagem inteira. Pelo menos vocês riram.' }
  ],
  'par:rotina': [
    { id: 'quebrar_rotina', rotulo: () => 'Quebrar a rotina', sobre: 'Uma surpresa num dia comum: tirar o par de casa sem avisar para onde.', chance: 0.75, custo: v => sm44(v, 0.5), bom: { prox: 10, tensao: -6 }, ruim: { prox: 1 }, tBom: p => `${p.nome} perguntou, no fim da noite: "por que a gente parou de fazer isso?"`, tRuim: p => `${p.nome} estava cansad${o(p, 'o', 'a')}. Foi bonito mesmo assim — mas cansado.` },
    { id: 'primeiro_encontro', rotulo: () => 'Voltar ao lugar do primeiro encontro', sobre: 'O mesmo lugar, anos depois. Se ainda existir.', chance: 0.7, bom: { prox: 9, conf: 4 }, ruim: { prox: 2 }, tBom: () => 'Pediram a mesma coisa da primeira vez. Riram do quanto eram jovens.', tRuim: () => 'O lugar fechou. Virou farmácia. Vocês riram na calçada.', marco: true },
    { id: 'planejar_a_dois', rotulo: () => 'Planejar algo a dois', sobre: 'Um projeto que seja só de vocês.', chance: 0.8, bom: { prox: 6, conf: 5 }, ruim: { prox: -1 }, tBom: () => 'Uma horta na varanda, um curso de dança — uma coisa só dos dois.', tRuim: () => 'O projeto ficou na conversa.' }
  ],
  'par:crise': [
    CONVERSAR_SERIO,
    { id: 'terapia', rotulo: () => 'Propor terapia de casal', sobre: 'Doze sessões com alguém de fora. Algumas vão doer.', chance: 0.75, custo: v => sm44(v, 1.5), bom: { tensao: -20, conf: 6, prox: 4 }, ruim: { tensao: 4 }, tBom: () => 'A terapeuta disse o que nenhum dos dois conseguia dizer.', tRuim: p => `${p.nome} foi a duas sessões e desistiu. "Não sou de falar com estranho."`, quando: v => v.t / 12 >= 1975 },
    { id: 'dar_tempo', rotulo: () => 'Dar um tempo', sobre: 'Respirar longe um do outro. A tensão cai; a distância cresce.', bom: { tensao: -14, prox: -8 }, tBom: p => `Um tempo. ${p.nome} foi passar uns dias fora. A casa ficou silenciosa.` }
  ],
  'par:reconciliacao': [
    { id: 'renovar_votos', rotulo: () => 'Renovar os votos', sobre: 'Dizer de novo, na frente de quem importa, que vocês se escolhem.', custo: v => sm44(v, 2), bom: { prox: 12, conf: 10, tensao: -8 }, tBom: p => `Renovaram os votos. ${p.nome} escreveu o texto — você chorou na segunda linha.`, quando: (_v, _p, vin) => casados(vin), marco: true },
    { id: 'recomecar', rotulo: () => 'Recomeçar longe: uma temporada só de vocês', sobre: 'Algumas semanas noutra cidade, longe de tudo que lembra a briga.', chance: 0.8, custo: v => sm44(v, 2.5), bom: { prox: 10, tensao: -10 }, ruim: { tensao: 4 }, tBom: () => 'Longe da casa, vocês lembraram por que se escolheram.', tRuim: () => 'A briga foi junto na mala.', marco: true },
    CONVERSAR_SERIO
  ],
  'par:rompidos': [ESTENDER_MAO],

  /* ------------------------------------------------------------ os outros laços */
  'outro:casa': [
    { id: 'programa_casa', rotulo: (p, _v, t) => (t === 'mae' || t === 'pai' ? `Cozinhar a receita de família com ${p.nome}` : `Inventar um programa em casa com ${p.nome}`), sobre: 'Morar junto não é estar junto.', bom: { prox: 7 }, tBom: p => `Uma tarde com ${p.nome} que ninguém planejou e que ficou.` },
    { id: 'conversa_noite', rotulo: p => `Ficar acordado conversando com ${p.nome}`, sobre: 'As conversas que só saem tarde da noite.', chance: 0.85, bom: { conf: 8, prox: 4 }, ruim: { prox: 1 }, tBom: p => `${p.nome} contou uma coisa que você não sabia.`, tRuim: p => `${p.nome} dormiu no sofá no meio da conversa.` }
  ],
  'outro:cada': [
    { id: 'almoco_fixo', rotulo: p => `Combinar um almoço fixo com ${p.nome}`, sobre: 'Toda semana, o mesmo dia. Sem desmarcar.', bom: { prox: 8, conf: 3 }, tBom: p => `Quinta-feira virou o dia de ${p.nome}.` },
    { id: 'apresentar_par', rotulo: (p, v) => `Levar ${parceiro(v)?.p.nome ?? 'quem você ama'} para conhecer ${p.nome}`, sobre: 'Juntar o laço antigo e o novo.', chance: 0.7, bom: { prox: 5, conf: 5 }, ruim: { tensao: 5 }, tBom: p => `${p.nome} gostou. Disse baixinho, na despedida.`, tRuim: p => `${p.nome} foi educad${o(p, 'o', 'a')}. Só educad${o(p, 'o', 'a')}.`, quando: (v, p) => !!parceiro(v) && parceiro(v)!.p.id !== p.id },
    { id: 'passeio', rotulo: p => `Um passeio só seu e de ${p.nome}`, sobre: 'Como antigamente.', chance: 0.9, bom: { prox: 7 }, ruim: { prox: 1 }, tBom: () => 'Um dia sem pressa e sem celular.', tRuim: () => 'O passeio foi curto. Mas foi.' }
  ],
  'outro:longe': [
    { id: 'visita_surpresa', rotulo: p => `Aparecer de surpresa na cidade de ${p.nome}`, sobre: 'Uma passagem e uma porta tocando sem aviso.', custo: v => sm44(v, 0.8), bom: { prox: 10, conf: 4 }, tBom: p => `${p.nome} abriu a porta e ficou sem fala.` },
    { id: 'chamada_fixa', rotulo: p => `Marcar uma chamada fixa por semana com ${p.nome}`, sobre: 'Domingo à noite, sem falta.', chance: 0.85, bom: { prox: 5, conf: 4 }, ruim: { prox: 1 }, tBom: () => 'Domingo à noite virou sagrado.', tRuim: () => 'Durou três semanas. Depois, a vida.' },
    { id: 'trazer', rotulo: p => `Pagar a passagem para ${p.nome} vir passar uns dias`, sobre: 'A sua casa, a sua cidade, a sua vida — mostrada.', custo: v => sm44(v, 1), bom: { prox: 8, conf: 4 }, tBom: p => `${p.nome} conheceu a padaria, o trabalho, o caminho de casa. Agora sabe onde você está.` }
  ],
  'outro:cuidado': [
    { id: 'consultas', rotulo: p => `Acompanhar ${p.nome} nas consultas`, sobre: 'Você anota, pergunta, insiste.', bom: { prox: 6, conf: 8 }, tBom: p => `O médico explicou de novo, para você. ${p.nome} ficou mais tranquil${o(p, 'o', 'a')}.`, efeito: (_v, p) => { p.saude = Math.min(100, p.saude + 2); } },
    { id: 'adaptar_casa', rotulo: p => `Adaptar a casa de ${p.nome}`, sobre: 'Barra no banheiro, tapete antiderrapante, luz no corredor.', custo: v => sm44(v, 2), bom: { prox: 5, conf: 6 }, tBom: () => 'A casa ficou mais segura. Ninguém fala, mas todo mundo dorme melhor.', efeito: (_v, p) => { p.saude = Math.min(100, p.saude + 3); } },
    { id: 'gravar_historias', rotulo: p => `Gravar as histórias de ${p.nome}`, sobre: 'A infância, os avós, como tudo começou. Antes que se percam.', bom: { prox: 9, conf: 4 }, tBom: p => `Três tardes de gravação. A voz de ${p.nome} guardada para sempre.`, marco: true }
  ],
  'outro:brigados': [
    CONVERSAR_SERIO,
    { id: 'primeiro_passo', rotulo: p => `Dar o primeiro passo com ${p.nome}`, sobre: 'Pedir desculpas, mesmo achando que não foi só você.', chance: 0.6, bom: { tensao: -12, conf: 4, prox: 4 }, ruim: { tensao: 3 }, tBom: p => `${p.nome} aceitou as desculpas — e pediu as suas.`, tRuim: p => `${p.nome} ouviu e disse "tá". Só "tá".` },
    { id: 'mediador', rotulo: (_p, _v, t) => (t === 'amigo' ? 'Pedir a um amigo em comum que junte os dois' : 'Pedir a alguém da família que medie'), sobre: 'Alguém de fora ajuda — ou piora.', chance: 0.55, bom: { tensao: -14, conf: 3 }, ruim: { tensao: 5 }, tBom: () => 'Uma mesa, três pessoas, e a briga encolheu.', tRuim: () => 'O mediador tomou partido. A briga cresceu.' }
  ],
  'outro:reaproximacao': [
    { id: 'programa_antigo', rotulo: p => `Refazer um programa de antigamente com ${p.nome}`, sobre: 'O que vocês faziam antes da briga.', chance: 0.8, bom: { prox: 8, tensao: -5 }, ruim: { prox: 2 }, tBom: () => 'Pareceu antes. Quase.', tRuim: () => 'Ainda está estranho. Mas foram.' },
    CONVERSAR_SERIO
  ],
  'outro:dia': [
    { id: 'viagem_turma', rotulo: () => 'Uma viagem com a turma', sobre: 'Um fim de semana fora com os amigos de sempre.', chance: 0.85, custo: v => sm44(v, 1), bom: { prox: 9, conf: 3 }, ruim: { tensao: 4 }, tBom: () => 'Histórias para contar por dez anos.', tRuim: () => 'Alguém brigou com alguém. Sempre acontece.', marco: true },
    { id: 'projeto_junto', rotulo: p => `Começar um projeto com ${p.nome}`, sobre: 'Uma desculpa para se ver toda semana.', chance: 0.75, bom: { prox: 7, conf: 5 }, ruim: { prox: 1 }, tBom: () => 'Um projeto com nome, grupo e reunião às quintas.', tRuim: () => 'O projeto morreu na terceira reunião. A amizade, não.' }
  ],
  'outro:anos': [
    { id: 'reencontro', rotulo: () => 'Juntar a turma antiga', sobre: 'Achar quem sumiu. Fazer a mesa grande.', chance: 0.8, custo: v => sm44(v, 0.5), bom: { prox: 9, conf: 4 }, ruim: { prox: 2 }, tBom: () => 'Metade da turma veio. A outra metade mandou áudio.', tRuim: () => 'Vieram quatro. Foi bom do mesmo jeito.', marco: true },
    { id: 'viagem_turma', rotulo: p => `Uma viagem com ${p.nome}, como nos velhos tempos`, sobre: 'Os dois, a estrada e as mesmas piadas.', chance: 0.85, custo: v => sm44(v, 1), bom: { prox: 9 }, ruim: { prox: 2 }, tBom: () => 'Vocês riram como aos vinte anos.', tRuim: () => 'O corpo não é o mesmo. A amizade é.' }
  ],
  'outro:rompidos': [ESTENDER_MAO]
};

export function acoesDoLaco53(v: Vida, p: Pessoa): AcaoLaco53[] {
  const tipo = tipoDoLaco44(v, p);
  const vin = v.vinculos[p.id];
  if (!tipo || !vin) return [];
  const f = faseDoLaco44(v, p, vin, tipo).id;
  const xs = tipo === 'filho' && menorNoLaco65(v, p) ? ACOES_LACO53['filho:menor'] ?? [] : ACOES_LACO53[`${tipo === 'par' ? 'par' : 'outro'}:${f}`] ?? [];
  return xs.filter(a => !a.quando || a.quando(v, p, vin, tipo));
}
export const chanceDaAcaoLaco53 = (vin: Vinculo, a: AcaoLaco53) => (a.chance === undefined ? 1 : clamp(a.chance + (vin.confianca - 50) / 200 - vin.tensao / 300, 0.1, 0.95));
export const efeitoDaAcaoLaco53 = (a: AcaoLaco53) => efEmPalavras(a.bom) + (a.ruim ? `; se der errado, ${efEmPalavras(a.ruim) || 'nada muda'}` : '');

const MAX_ACOES53 = 2;
const feitasNoAno = (l: Laco44, ano: number) => Object.values(l.acoes53 ?? {}).filter(x => x === ano).length;

/* ================================================================== os assuntos (que voltam) */

export interface SaidaAssunto53 { id: string; rotulo: string; sobre: string; ef: Ef53; custo?: (v: Vida) => number; efeito?: (v: Vida, p: Pessoa) => void; /** Deixar para depois: o assunto volta. */ adiar?: boolean; fim: string }
export interface Assunto53 { id: string; para: TipoLaco44[]; titulo: string; texto: (v: Vida, p: Pessoa) => string; voltou: (p: Pessoa) => string; quando?: (v: Vida, p: Pessoa, vin: Vinculo) => boolean; saidas: (v: Vida, p: Pessoa) => SaidaAssunto53[] }

const ADIAR = (fim: string): SaidaAssunto53 => ({ id: 'adiar', rotulo: 'Deixar para depois', sobre: 'Hoje não. Mas o assunto não some: volta, e mais pesado.', ef: { tensao: 3 }, adiar: true, fim });

export const ASSUNTOS53: Assunto53[] = [
  /* --- o par --- */
  { id: 'ciume', para: ['par'], titulo: 'O ciúme', texto: (_v, p) => `${p.nome} viu as mensagens de um colega seu no celular. Não fez escândalo. Só perguntou, baixinho: "quem é?"`, voltou: p => `As mensagens voltaram ao assunto. ${p.nome} não pergunta mais baixinho.`,
    saidas: (_v, p) => [
      { id: 'mostrar', rotulo: 'Mostrar o celular inteiro', sobre: 'Transparência. Mas fica a sensação de ser vigiado.', ef: { conf: 8, prox: -1 }, fim: `${p.nome} leu, devolveu, pediu desculpas.` },
      { id: 'limite', rotulo: 'Dizer que ciúme não é amor', sobre: 'Uma linha traçada. Pode ser respeitada ou cruzada.', ef: { tensao: 6, conf: 2 }, fim: 'A conversa foi dura. Os dois disseram o que pensavam.' },
      { id: 'afastar', rotulo: 'Se afastar do colega', sobre: `Paz em casa. Você perde uma amizade no trabalho.`, ef: { tensao: -8, conf: 4 }, fim: 'Você passou a almoçar em outro horário.' },
      ADIAR(`Você mudou de assunto. ${p.nome} deixou — por enquanto.`)
    ] },
  { id: 'sogra', para: ['par'], quando: (_v, _p, vin) => casados(vin) || moraJunto(vin),
    titulo: 'A sogra', texto: (_v, p) => `A mãe de ${p.nome} passou a aparecer sem avisar, mexer na geladeira e dar opinião sobre tudo. ${p.nome} acha normal.`, voltou: p => `A mãe de ${p.nome} agora tem a chave. Ninguém lembra quem deu.`,
    saidas: (_v, p) => [
      { id: 'conversar_par', rotulo: `Conversar com ${p.nome} primeiro`, sobre: 'Quem fala com a mãe é o filho.', ef: { conf: 5, tensao: -3 }, fim: `${p.nome} falou com a mãe. As visitas passaram a ter hora.` },
      { id: 'direto', rotulo: 'Falar direto com a sogra', sobre: 'Resolve rápido. Pode virar guerra fria.', ef: { tensao: 7 }, fim: 'Sua sogra ouviu, sorriu e não aparece mais. Nem no aniversário.' },
      { id: 'aceitar', rotulo: 'Aceitar: família é assim', sobre: 'Paz no casamento, guerra por dentro.', ef: { prox: 3 }, efeito: v => { v.mente.estresse = Math.min(100, v.mente.estresse + 4); }, fim: 'Você aprendeu a esconder o chocolate.' },
      ADIAR('Você engoliu. Desta vez.')
    ] },
  { id: 'proposta', para: ['par'], quando: (v, p) => idadePessoa(v, p) >= 24 && idadePessoa(v, p) <= 58,
    titulo: 'A proposta em outra cidade', texto: (_v, p) => `${p.nome} recebeu uma proposta de trabalho em outra cidade. Melhor salário, o cargo que esperava. Precisa responder em um mês.`, voltou: p => `A empresa ligou de novo para ${p.nome}. Agora com uma oferta maior.`,
    saidas: (_v, p) => [
      { id: 'apoiar', rotulo: 'Apoiar: a gente dá um jeito', sobre: `${p.nome} aceita; vocês se veem nos fins de semana por um tempo.`, ef: { conf: 10, prox: 2, tensao: 4 }, efeito: (_v2, p2) => { p2.renda = Math.round(p2.renda * 1.3); }, fim: `${p.nome} aceitou. A ponte aérea começou.` },
      { id: 'pedir_ficar', rotulo: 'Pedir que fique', sobre: `${p.nome} pode ficar — e se perguntar para sempre.`, ef: { tensao: 8, conf: -4 }, fim: `${p.nome} recusou. Não falou mais disso. Nunca mais.` },
      { id: 'ir_junto', rotulo: 'Dizer que vocês vão juntos', sobre: 'Você recomeça lá. Um gesto enorme.', ef: { prox: 12, conf: 10 }, efeito: (v2, p2) => { p2.renda = Math.round(p2.renda * 1.3); v2.fatos['laco53_mudanca_pelo_par'] = v2.t; }, fim: 'Vocês começaram a procurar apartamento na outra cidade.' },
      ADIAR(`${p.nome} pediu mais prazo à empresa.`)
    ] },
  { id: 'divida', para: ['par'], quando: (_v, _p, vin) => moraJunto(vin),
    titulo: 'A dívida escondida', texto: (v, p) => `Chegou uma carta do banco no nome de ${p.nome}: uma dívida de ${Math.round(sm44(v, 6) / 1000)} mil que você não sabia que existia.`, voltou: p => `Outra carta do banco. A dívida de ${p.nome} cresceu com os juros.`,
    saidas: (_v, p) => [
      { id: 'pagar_junto', rotulo: 'Pagar juntos', sobre: 'O dinheiro sai da sua conta. A confiança, por um tempo, também.', custo: v => sm44(v, 4), ef: { prox: 4, conf: -4 }, fim: 'A dívida foi paga. A conversa sobre por que ela existia, ainda não.' },
      { id: 'separar', rotulo: 'Separar as contas', sobre: 'Cada um com o seu. Protege você — e esfria a casa.', ef: { conf: -8, tensao: 6 }, fim: 'Duas contas, duas planilhas, uma casa.' },
      { id: 'entender', rotulo: 'Perguntar por quê, antes de tudo', sobre: `${p.nome} pode ter um bom motivo. Ou não.`, ef: { conf: 4, tensao: 2 }, fim: `${p.nome} contou: era para ajudar a família. Escondeu de vergonha.` },
      ADIAR('A carta ficou em cima da geladeira.')
    ] },
  { id: 'doenca_sogro', para: ['par'], quando: (v, p) => idadePessoa(v, p) >= 30,
    titulo: 'A doença do sogro', texto: (_v, p) => `O pai de ${p.nome} foi internado. É sério. ${p.nome} quer passar as noites no hospital e não sabe como fica o resto.`, voltou: p => `O pai de ${p.nome} piorou. Agora precisa de alguém em casa.`,
    saidas: (_v, p) => [
      { id: 'segurar', rotulo: 'Segurar a casa para ' + ele(p) + ' poder ir', sobre: 'Você faz tudo sozinho por umas semanas.', ef: { prox: 8, conf: 8 }, efeito: v => { v.mente.estresse = Math.min(100, v.mente.estresse + 5); }, fim: `${p.nome} passou as noites no hospital. Você, as noites em casa. Os dois aguentaram.` },
      { id: 'pagar', rotulo: 'Ajudar com o hospital', sobre: 'Um quarto melhor, um acompanhante pago.', custo: v => sm44(v, 3), ef: { prox: 6, conf: 6 }, fim: 'O quarto ficou melhor. O resto, ninguém controla.' },
      { id: 'distancia', rotulo: 'Manter distância', sobre: 'É o pai ' + dele(p) + ', não o seu.', ef: { prox: -8, tensao: 8 }, fim: `${p.nome} notou que você não apareceu.` },
      ADIAR('Você disse "qualquer coisa me avisa".')
    ] },
  { id: 'ex', para: ['par'],
    titulo: 'O ex que reaparece', texto: (_v, p) => `O ex de ${p.nome} voltou para a cidade e mandou mensagem. "Só para tomar um café, para fechar as coisas."`, voltou: p => `O ex mandou mensagem de novo para ${p.nome}. E de novo.`,
    saidas: (_v, p) => [
      { id: 'confiar', rotulo: '"Vai. Eu confio em você."', sobre: 'Confiança é isso — e às vezes custa.', ef: { conf: 10 }, fim: `${p.nome} foi, voltou cedo e contou tudo.` },
      { id: 'pedir', rotulo: 'Pedir que não vá', sobre: `${p.nome} pode atender. E pode achar que você não confia.`, ef: { tensao: 5, conf: -3 }, fim: `${p.nome} não foi. Respondeu a mensagem com "melhor não".` },
      ADIAR('Ficou combinado de conversar depois.')
    ] },
  /* --- os pais --- */
  { id: 'vender_casa', para: ['mae', 'pai'], quando: (v, p) => idadePessoa(v, p) >= 65,
    titulo: 'A casa da infância', texto: (_v, p) => `${p.nome} quer vender a casa onde você cresceu. "Está grande demais. E eu preciso do dinheiro."`, voltou: p => `${p.nome} já chamou um corretor. Pergunta de novo o que você acha.`,
    saidas: (_v, p) => [
      { id: 'apoiar', rotulo: 'Apoiar a venda', sobre: 'Ajudar a esvaziar, a escolher o que fica.', ef: { prox: 6, conf: 6 }, fim: 'Você levou a última caixa. Ficou um tempo parado na porta.' },
      { id: 'comprar', rotulo: 'Comprar a sua parte para manter na família', sobre: 'A casa fica. O dinheiro sai.', custo: v => sm44(v, 15), ef: { prox: 8, conf: 6 }, fim: 'A casa continua da família. Você tem a chave agora.' },
      { id: 'contra', rotulo: 'Pedir que não venda', sobre: `A casa é ${dele(p)}.`, ef: { tensao: 8 }, fim: `${p.nome} adiou a venda. Ficou ressentid${o(p, 'o', 'a')}.` },
      ADIAR('Você disse que ia pensar.')
    ] },
  { id: 'segredo_familia', para: ['mae', 'pai'], quando: (v, p) => idadePessoa(v, p) >= 60 && idade(v) >= 25,
    titulo: 'O segredo da família', texto: (_v, p) => `${p.nome} quer contar uma coisa que a família escondeu por quarenta anos. Diz que você tem o direito de saber — se quiser saber.`, voltou: p => `${p.nome} tocou no assunto de novo. "Eu não vou estar aqui para sempre."`,
    saidas: (_v, p) => [
      { id: 'ouvir', rotulo: 'Ouvir', sobre: 'Algumas coisas mudam de lugar dentro de você.', ef: { conf: 12, prox: 6 }, fim: `${p.nome} contou. Vocês ficaram em silêncio um bom tempo. Depois, um abraço.` },
      { id: 'nao_saber', rotulo: 'Dizer que prefere não saber', sobre: 'É um direito também.', ef: { conf: -2 }, fim: `${p.nome} respeitou. O segredo vai com ${ele(p)}.` },
      ADIAR('"Outro dia, com calma."')
    ] },
  /* --- os irmãos --- */
  { id: 'par_do_irmao', para: ['irmao'],
    titulo: 'O par do seu irmão', texto: (_v, p) => `Você não suporta a pessoa com quem ${p.nome} está. E ${p.nome} percebeu.`, voltou: p => `${p.nome} vai casar com aquela pessoa. E quer saber, de uma vez, o que você acha.`,
    saidas: (_v, p) => [
      { id: 'engolir', rotulo: 'Engolir e tratar bem', sobre: 'Pelo seu irmão.', ef: { prox: 6, conf: 2 }, fim: 'Você sorri nos almoços. Funciona.' },
      { id: 'dizer', rotulo: 'Dizer o que pensa', sobre: 'Irmão fala a verdade. E paga por isso.', ef: { tensao: 10, conf: 4 }, fim: `${p.nome} ficou um mês sem falar com você.` },
      ADIAR('Você não disse nada no último almoço.')
    ] },
  { id: 'heranca', para: ['irmao'], quando: v => Object.values(v.vinculos).some(x => (x.parentesco === 'mae' || x.parentesco === 'pai') && v.pessoas[x.pessoaId] && !v.pessoas[x.pessoaId].vivo),
    titulo: 'O inventário', texto: (_v, p) => `O inventário dos pais está parado. ${p.nome} quer vender o imóvel; você quer alugar. O advogado espera.`, voltou: p => `O inventário continua parado. Agora ${p.nome} fala com você pelo advogado.`,
    saidas: (_v, p) => [
      { id: 'vender', rotulo: 'Concordar em vender', sobre: 'Acaba logo. Cada um com a sua parte.', ef: { tensao: -8, prox: 4 }, efeito: v => { v.financas.conta += sm44(v, 8); }, fim: 'Venderam. Dividiram. Acabou — o inventário.' },
      { id: 'comprar', rotulo: `Comprar a parte de ${p.nome}`, sobre: 'O imóvel fica com você.', custo: v => sm44(v, 10), ef: { tensao: -6, conf: 4 }, fim: `${p.nome} assinou. Ficou mais leve.` },
      { id: 'brigar', rotulo: 'Brigar na Justiça', sobre: 'Anos de processo. Família nenhuma sai inteira.', ef: { tensao: 18, prox: -10 }, fim: 'O processo começou. O almoço de Natal acabou.' },
      ADIAR('Ninguém mexe. O inventário também não.')
    ] },
  /* --- o melhor amigo --- */
  { id: 'amigo_some', para: ['amigo'],
    titulo: 'O amigo que sumiu', texto: (_v, p) => `${p.nome} parou de responder. Faz três meses. Não brigaram — pelo menos não que você saiba.`, voltou: p => `Seis meses sem notícia de ${p.nome}. Alguém da turma diz que ${ele(p)} não está bem.`,
    saidas: (_v, p) => [
      { id: 'ir_la', rotulo: 'Ir até a casa ' + dele(p), sobre: 'Tocar a campainha até abrir.', ef: { prox: 8, conf: 8 }, fim: `${p.nome} abriu. Estava mal — e não sabia como pedir ajuda.` },
      { id: 'mensagem', rotulo: 'Mandar uma mensagem longa', sobre: 'Dizer que você está lá, sem cobrar.', ef: { prox: 4, conf: 3 }, fim: `${p.nome} respondeu dias depois: "obrigad${o(p, 'o', 'a')}. Eu volto."` },
      { id: 'deixar', rotulo: 'Respeitar o silêncio', sobre: 'Às vezes é o que a pessoa quer.', ef: { prox: -6 }, fim: 'O silêncio continuou.' },
      ADIAR('"Daqui a pouco eu ligo."')
    ] },
  { id: 'divida_amigo', para: ['amigo'], quando: v => v.financas.conta >= sm44(v, 2),
    titulo: 'O dinheiro que não voltou', texto: (_v, p) => `${p.nome} pegou dinheiro emprestado há dois anos e nunca mais tocou no assunto. Agora postou foto de viagem.`, voltou: p => `Mais uma foto de viagem de ${p.nome}. A dívida, nada.`,
    saidas: (_v, p) => [
      { id: 'cobrar', rotulo: 'Cobrar, com jeito', sobre: 'Pode voltar o dinheiro e ir embora a amizade.', ef: { tensao: 6, conf: 2 }, efeito: (v, p2) => { if (rngDe(v.id, 'laco53_cobrar', p2.id, v.t).chance(0.6)) v.financas.conta += sm44(v, 1.5); }, fim: `${p.nome} pediu desculpas e pagou em três vezes.` },
      { id: 'perdoar', rotulo: 'Esquecer a dívida', sobre: 'Amizade vale mais. Será?', ef: { prox: 2, conf: -4 }, fim: 'Você deixou para lá. Por dentro, nem tanto.' },
      ADIAR('Você curtiu a foto.')
    ] },
  /* --- o filho adulto --- */
  { id: 'par_do_filho', para: ['filho'], quando: (v, p) => idadePessoa(v, p) >= 20,
    titulo: 'O par do seu filho', texto: (_v, p) => `A pessoa com quem ${p.nome} está trata ${ele(p)} mal na sua frente. ${p.nome} finge que não é nada.`, voltou: p => `${p.nome} apareceu com o olho vermelho de chorar. Disse que não era nada.`,
    saidas: (_v, p) => [
      { id: 'falar', rotulo: `Conversar com ${p.nome}, a sós`, sobre: 'Sem atacar o par. Só perguntar.', ef: { conf: 8, prox: 4 }, fim: `${p.nome} chorou. Disse que ia pensar.` },
      { id: 'enfrentar', rotulo: 'Enfrentar o par', sobre: 'Pode proteger. Pode afastar seu filho de você.', ef: { tensao: 10, conf: -2 }, fim: `${p.nome} ficou do lado do par. Por enquanto.` },
      ADIAR('Você decidiu esperar para ver.')
    ] },
  { id: 'filho_desempregado', para: ['filho'], quando: (v, p) => idadePessoa(v, p) >= 22,
    titulo: 'O emprego que não vem', texto: (_v, p) => `${p.nome} está há oito meses sem emprego e parou de procurar. Passa o dia no quarto.`, voltou: p => `Um ano. ${p.nome} nem sai mais do quarto para jantar.`,
    saidas: (_v, p) => [
      { id: 'ajudar', rotulo: 'Ajudar a procurar, junto', sobre: 'Currículo, contatos, ânimo.', ef: { prox: 6, conf: 6 }, fim: `${p.nome} conseguiu uma entrevista. Foi.` },
      { id: 'terapia', rotulo: 'Pagar um psicólogo', sobre: 'Às vezes não é preguiça.', custo: v => sm44(v, 1.5), ef: { conf: 8, prox: 4 }, fim: `${p.nome} aceitou. Na terceira sessão, voltou a jantar com todo mundo.` },
      { id: 'cobrar', rotulo: 'Dar um prazo', sobre: 'Funciona com uns. Machuca outros.', ef: { tensao: 8 }, fim: `${p.nome} saiu de casa batendo a porta. Voltou à noite.` },
      ADIAR('Você deixou a porta do quarto fechada.')
    ] }
];

export const assuntoPorId53 = (id: string) => ASSUNTOS53.find(a => a.id === id);

/** O assunto do ano com essa pessoa: primeiro o que ficou para depois (volta); senão, às vezes, um novo. */
export function escolherAssunto53(v: Vida, p: Pessoa, l: Laco44, ano: number) {
  const vin = v.vinculos[p.id];
  if (!vin || l.assunto53) return;
  const volta = (l.abertos53 ?? []).find(x => ano - x.ano >= 1);
  if (volta) { l.assunto53 = { id: volta.id, ano, voltou: true }; l.abertos53 = (l.abertos53 ?? []).filter(x => x !== volta); return; }
  // Um assunto por ano com cada pessoa: o que já foi respondido (ou adiado) neste ano não abre a porta para outro.
  if (Object.values(v.vistos53?.[`laco53_${l.tipo}`] ?? {}).some(x => x[0] === ano)) return;
  const r = rngDe(v.id, 'laco53_assunto', p.id, ano);
  if (!r.chance(l.tipo === 'par' ? 0.35 : 0.2)) return;
  const cands = ASSUNTOS53.filter(a => a.para.includes(l.tipo) && (l.tipo !== 'filho' || menorNoLaco65(v, p) === a.id.startsWith('k65_')) && (!a.quando || a.quando(v, p, vin)));
  const a = sortear53(v, `laco53_${l.tipo}`, cands, a => a.id, r, ano, { regra: { unica: true } });
  if (a) l.assunto53 = { id: a.id, ano };
}

/** As saídas do assunto de agora (com o peso maior quando voltou). */
export function saidasDoAssunto53(v: Vida, p: Pessoa, l: Laco44): SaidaAssunto53[] {
  const a = l.assunto53 && assuntoPorId53(l.assunto53.id);
  return a ? a.saidas(v, p) : [];
}
export const textoDoAssunto53 = (v: Vida, p: Pessoa, l: Laco44) => { const a = l.assunto53 && assuntoPorId53(l.assunto53.id); return a ? (l.assunto53!.voltou ? a.voltou(p) : a.texto(v, p)) : ''; };
export const efeitoDaSaida53 = (s: SaidaAssunto53) => efEmPalavras(s.ef);

/* ================================================================== as ops */

export type OpLaco53 =
  | { o: 'laco53'; acao: 'iniciar'; pessoa: string; id: string }
  | { o: 'laco53'; acao: 'assunto'; pessoa: string; saida: string };

export function dispLaco53(v: Vida, op: OpLaco53): Veredito {
  const p = v.pessoas[op.pessoa];
  if (!p || !p.vivo) return bloqueio('impossivel', 'Essa pessoa não está mais aqui.');
  const l = laco44De(v, p);
  if (!l || !tipoDoLaco44(v, p)) return bloqueio('requisito', 'Não há um laço assim com essa pessoa.');
  const ano = anoTemporada42(v);
  if (op.acao === 'iniciar') {
    const a = acoesDoLaco53(v, p).find(x => x.id === op.id);
    if (!a) return bloqueio('incompativel', 'Isso não cabe na fase de vocês agora.');
    if (l.acoes53?.[a.id] === ano) return bloqueio('incompativel', 'Vocês já fizeram isso este ano.');
    if (feitasNoAno(l, ano) >= MAX_ACOES53) return bloqueio('incompativel', `Duas coisas com ${p.nome} por ano já é bastante: o resto fica para o ano que vem.`);
    const c = a.custo?.(v) ?? 0;
    if (c && v.financas.conta < c) return bloqueio('requisito', 'Falta dinheiro para isso agora.');
    return PERMITIDO;
  }
  if (!l.assunto53) return bloqueio('incompativel', 'Não há nada pendente com essa pessoa.');
  const s = saidasDoAssunto53(v, p, l).find(x => x.id === op.saida);
  if (!s) return bloqueio('impossivel', 'Essa saída não cabe aqui.');
  const c = s.custo?.(v) ?? 0;
  if (c && v.financas.conta < c) return bloqueio('requisito', 'Falta dinheiro para isso agora.');
  return PERMITIDO;
}

export function fazerLaco53(v: Vida, op: OpLaco53): string {
  const p = v.pessoas[op.pessoa];
  const vin = v.vinculos[op.pessoa];
  const l = laco44De(v, p)!;
  const ano = anoTemporada42(v);
  if (op.acao === 'iniciar') {
    const a = acoesDoLaco53(v, p).find(x => x.id === op.id)!;
    (l.acoes53 ??= {})[a.id] = ano;
    const c = a.custo?.(v) ?? 0;
    if (c) v.financas.conta -= c;
    const ok = rngDe(v.id, 'laco53_acao', p.id, a.id, ano).next() < chanceDaAcaoLaco53(vin, a);
    aplicar(vin, ok ? a.bom : a.ruim ?? {});
    a.efeito?.(v, p, vin, ok);
    const texto = ok ? a.tBom(p) : (a.tRuim ?? a.tBom)(p);
    if (ok && a.marco) { l.album.push({ ano, texto }); lembrarCom(v, p.id, texto, 'antigo', 2); }
    if (ok && a.id === 'renovar_votos') escrever(v, { texto: `Renovou os votos com ${p.nome}.`, relevancia: 'biografia', tema: 'amor', tom: 'bom', pessoas: [p.id] });
    return texto;
  }
  const as = assuntoPorId53(l.assunto53!.id)!;
  const s = saidasDoAssunto53(v, p, l).find(x => x.id === op.saida)!;
  const k = l.assunto53!.voltou ? 1.5 : 1;
  const c = s.custo?.(v) ?? 0;
  if (c) v.financas.conta -= c;
  aplicar(vin, s.ef, k);
  s.efeito?.(v, p);
  marcarVisto53(v, `laco53_${l.tipo}`, as.id, ano);
  if (s.adiar) (l.abertos53 ??= []).push({ id: as.id, ano });
  else if (s.ef.tensao && s.ef.tensao >= 8) { l.album.push({ ano, texto: `${as.titulo}: ${s.fim}`, ferida: true }); lembrarCom(v, p.id, `${as.titulo}: ${s.fim}`, 'conflito', 2); }
  else lembrarCom(v, p.id, `${as.titulo}: ${s.fim}`, 'antigo', 1);
  l.assunto53 = undefined;
  return s.fim;
}

registrarExtra38(['laco53'], dispLaco53 as never, fazerLaco53 as never);

/** O ano que fecha: o assunto sem resposta fica para depois (volta). O ano novo: cada laço pode ter o seu assunto. */
registrarGanchoAntesDoAno43(v => {
  const ano = anoQueFecha42(v);
  for (const l of Object.values(v.vp44?.laco ?? {})) {
    if (l.assunto53 && l.assunto53.ano <= ano) {
      const vin = v.vinculos[l.pessoaId];
      if (vin) vin.tensao = mudar(vin.tensao, 3);
      (l.abertos53 ??= []).push({ id: l.assunto53.id, ano: l.assunto53.ano });
      l.assunto53 = undefined;
    }
  }
});
registrarGanchoDoAno39(v => {
  const ano = anoTemporada42(v);
  for (const x of comLaco44(v)) { const l = laco44De(v, x.p); if (l) escolherAssunto53(v, x.p, l, ano); }
});

/* ================================================================== a aba "Agora" lê a fase */

const AGORA_PAR53: Record<string, { ids: string[]; porque: string }> = {
  conhecer: { ids: ['jantar_romantico', 'sair_juntos', 'cinema', 'conversar'], porque: 'Ainda estão se conhecendo.' },
  namoro: { ids: ['fim_de_semana', 'jantar_romantico', 'show', 'carinho'], porque: 'O namoro pede programa.' },
  noivado: { ids: ['conversar', 'jantar_romantico', 'carinho'], porque: 'Falta pouco para o casamento.' },
  morar: { ids: ['cozinhar_junto', 'conversar', 'carinho'], porque: 'A casa nova pede acordos.' },
  casamento: { ids: ['jantar_romantico', 'carinho', 'fim_de_semana'], porque: undefined as unknown as string },
  rotina: { ids: ['fim_de_semana', 'comemorar', 'jantar_romantico', 'cozinhar_junto'], porque: 'A rotina pede surpresa.' },
  crise: { ids: ['reconciliar', 'desculpas', 'conversar', 'carinho'], porque: 'Vocês estão em crise.' },
  reconciliacao: { ids: ['carinho', 'jantar_romantico', 'conversar'], porque: 'Voltaram a se escolher. Ainda frágil.' }
};
const AGORA_OUTRO53: Record<string, { ids: string[]; porque: string }> = {
  cuidado: { ids: ['medico', 'visitar', 'cuidar', 'ligar'], porque: 'Agora é você quem cuida.' },
  longe: { ids: ['ligar', 'visitar', 'ligar_par', 'visitar_par'], porque: 'Mora longe.' },
  reaproximacao: { ids: ['reaproximar', 'conversar', 'caminhar_junto'], porque: 'Voltando a se falar, com cuidado.' }
};
GANCHO_FASE53.prioridades = (v, id) => {
  const p = v.pessoas[id];
  const vin = v.vinculos[id];
  const tipo = p && tipoDoLaco44(v, p);
  if (!p || !vin || !tipo) return undefined;
  const f = faseDoLaco44(v, p, vin, tipo).id;
  const x = tipo === 'par' ? AGORA_PAR53[f] : AGORA_OUTRO53[f];
  return x ? { ids: x.ids, porque: x.porque || undefined } : undefined;
};

/* ================================================================== para a tela e os testes */

export const contarAcoesLaco53 = () => Object.values(ACOES_LACO53).reduce((s, xs) => s + xs.length, 0);
