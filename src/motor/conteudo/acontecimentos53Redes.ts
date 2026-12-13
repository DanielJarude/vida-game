/**
 * VIDA 53 · Fase 1 — AS REDES VIVAS. Modelo: Projeto (o cancelamento em etapas) + Temporada (o ano público).
 *
 * "As redes sociais estão meio chatas e paradas." O que acontecia nas redes era só o número subir ou cair. Agora:
 *
 *   red53_fala          a frase que rodou (um post antigo, a piada da entrevista, o vídeo fora de contexto) — começa o
 *                       arco do cancelamento; a resposta decide o tamanho da repercussão
 *   red53_repercussao   no ano seguinte: as marcas, a hashtag, a entrevista — o arco anda conforme o que você fez
 *   red53_desfecho      o fim: esquecido, perdoado, ou um nome que ficou menor (o arco se fecha uma vez)
 *   red53_publi         a marca que quer uma publicação paga, no tamanho da conta (com a exigência dela)
 *   red53_dm            as mensagens de quem você não conhece: o fã, o pedido, o famoso que escreveu
 *
 * O efeito de cada resposta é dito antes (`consequencia`). Os textos vêm em várias versões (`rodizio53`) e o arco tem
 * memória: depois de fechado, só volta doze anos depois.
 */
import { variante52d, type Conteudo, type Ctx } from './base';
import { clamp } from '../rng';
import { contasAtivas, mudarPublico, publicoReal, seguidoresEmPalavras } from '../sistemas/redesBase';
import { rodizio53 } from '../v53/vistos53';
import { local } from './efeitos';
import { dinheiro } from '../texto';

const fama = (c: Ctx) => c.v.notoriedade?.valor ?? 0;
const publico = (c: Ctx) => contasAtivas(c.v).reduce((s, x) => s + publicoReal(x), 0);
/** Tira (ou dá) uma fração do público de todas as contas, com o motivo no balanço. */
function mexerNoPublico(c: Ctx, fracao: number, motivo: string): number {
  let total = 0;
  for (const x of contasAtivas(c.v)) { const d = Math.round(publicoReal(x) * fracao); if (d) { mudarPublico(x, d, d < 0 ? 'perdas' : 'exposicao', c.v.t, motivo); total += d; } }
  return total;
}
function nome(c: Ctx, delta: number): void {
  const n = c.v.notoriedade;
  if (n) n.valor = clamp(n.valor + delta);
}
const humor = (c: Ctx, d: number) => { c.v.mente.felicidade = clamp(c.v.mente.felicidade + d); };
const tensao = (c: Ctx, d: number) => { c.v.mente.estresse = clamp(c.v.mente.estresse + d); };

/** O estado do arco (nos fatos da vida: sobrevive ao save sem campo novo). 1 = a fala; 2 = a repercussão; 3 = fechado. */
const etapa = (c: Ctx) => c.v.fatos['red53_etapa'] ?? 0;
const resposta = (c: Ctx) => c.v.fatos['red53_resposta'] ?? 0; // 1 calar · 2 desculpas · 3 dobrar · 4 explicar
const desde = (c: Ctx, k: string) => c.v.t - (c.v.fatos[k] ?? -9999);

const FALAS53: ((c: Ctx) => string)[] = [
  () => 'Um post seu de anos atrás — uma piada que na época ninguém notou — voltou com print e data. Em uma tarde, virou assunto.',
  () => 'Um trecho de uma entrevista sua, cortado no meio da frase, começou a circular com uma legenda que diz o contrário do que você quis dizer.',
  () => 'Alguém encontrou uma curtida sua num post de ódio, de muito tempo atrás. "Diz muito", escreveram embaixo. Milhares concordaram.',
  () => 'Um vídeo seu numa festa, gravado por alguém que você nem lembra, mostra você rindo de uma coisa que não tem graça. Rodou o país.',
  () => 'Uma opinião sua sobre um assunto delicado, dada sem pensar num podcast, virou manchete. Os comentários se dividiram em dois exércitos.'
];

export const ACONTECIMENTOS_53_REDES: Conteudo[] = [
  {
    id: 'red53_fala', tipo: 'decisao', idade: [16, 90], tema: 'amizade', repetir: 12,
    peso: c => 0.5 + (c.v.fatos['vis_polemica'] !== undefined && desde(c, 'vis_polemica') <= 24 ? 1 : 0) + (contasAtivas(c.v).some(x => (x.toxicidade ?? 0) > 0) ? 0.8 : 0),
    quando: c => fama(c) >= 40 && publico(c) >= 20000 && (etapa(c) === 0 || (etapa(c) === 3 && desde(c, 'red53_fim') >= 144)),
    titulo: 'A frase que rodou',
    texto: c => `${variante52d(c, 'red53_fala', FALAS53)(c)} Com ${seguidoresEmPalavras(publico(c))} seguidores, cada hora de silêncio também é lida como resposta.`,
    opcoes: [
      { id: 'calar', texto: 'Apagar o que der e não dizer nada',
        consequencia: () => 'Pode passar em uma semana — ou parecer que você está fugindo. Perde menos agora; o risco fica para depois.',
        resolver: c => ({ texto: 'Você apagou o que dava para apagar e sumiu por uns dias. Os prints já existiam. O assunto esfriou um pouco; não morreu.', memoria: 'Uma frase antiga virou polêmica; preferiu não responder.', tom: 'neutro', efeito: () => { c.v.fatos['red53_etapa'] = 1; c.v.fatos['red53_resposta'] = 1; c.v.fatos['red53_t'] = c.v.t; mexerNoPublico(c, -0.02, 'a polêmica (o silêncio)'); tensao(c, 6); } }) },
      { id: 'desculpas', texto: 'Pedir desculpas, com as próprias palavras',
        consequencia: () => 'Costuma encurtar a história: perde-se público agora, mas a maioria aceita um pedido sincero.',
        resolver: c => ({ texto: 'Você gravou um vídeo curto, sem roteiro, sem advogado: errou, entende por que machucou, não vai repetir. Teve quem achasse pouco. A maioria achou honesto.', memoria: 'Pediu desculpas publicamente por uma frase que rodou.', tom: 'neutro', efeito: () => { c.v.fatos['red53_etapa'] = 1; c.v.fatos['red53_resposta'] = 2; c.v.fatos['red53_t'] = c.v.t; mexerNoPublico(c, -0.04, 'a polêmica (o pedido de desculpas)'); nome(c, -2); tensao(c, 8); } }) },
      { id: 'dobrar', texto: 'Dobrar a aposta: dizer que não se arrepende',
        consequencia: () => 'Quem concorda se aproxima, quem não concorda vai embora — e as marcas costumam ir junto. Arriscado.',
        resolver: c => ({ texto: 'Você disse que não ia pedir desculpas por pensar o que pensa. Um lado aplaudiu de pé; o outro jurou que nunca mais. O número de seguidores mexeu para os dois lados ao mesmo tempo.', memoria: 'Numa polêmica, dobrou a aposta em vez de recuar.', tom: 'ruim', efeito: () => { c.v.fatos['red53_etapa'] = 1; c.v.fatos['red53_resposta'] = 3; c.v.fatos['red53_t'] = c.v.t; mexerNoPublico(c, c.r.chance(0.45) ? 0.03 : -0.09, 'a polêmica (dobrar a aposta)'); tensao(c, 10); } }) },
      { id: 'explicar', texto: 'Explicar o contexto, com o vídeo inteiro',
        consequencia: () => 'Se o trecho foi mesmo cortado, a explicação desmonta a história. Se não foi, parece desculpa esfarrapada.',
        resolver: c => { const cortado = c.r.chance(0.55); return { texto: cortado ? 'Você postou a fala inteira. Quem assistiu até o fim entendeu; alguns perfis grandes que tinham compartilhado o corte apagaram.' : 'Você postou a fala inteira — e ela não era muito melhor do que o trecho. A explicação virou um segundo assunto.', memoria: 'Explicou o contexto de uma frase que rodou.', tom: cortado ? 'bom' : 'ruim', efeito: () => { c.v.fatos['red53_etapa'] = 1; c.v.fatos['red53_resposta'] = cortado ? 4 : 3; c.v.fatos['red53_t'] = c.v.t; mexerNoPublico(c, cortado ? -0.01 : -0.06, 'a polêmica (a explicação)'); tensao(c, 7); } }; } }
    ]
  },
  {
    id: 'red53_repercussao', tipo: 'decisao', idade: [16, 90], tema: 'amizade', prioritario: true, prioridade: 2, repetir: 12,
    quando: c => etapa(c) === 1 && desde(c, 'red53_t') >= 10,
    titulo: c => (resposta(c) === 3 ? 'As marcas foram embora' : resposta(c) === 1 ? 'O assunto voltou' : 'O que sobrou da polêmica'),
    texto: c => resposta(c) === 3
      ? 'Duas marcas que pagavam para ter o seu rosto mandaram a mesma nota, com palavras diferentes: "não compartilhamos desses valores". A hashtag com o seu nome ainda aparece toda semana.'
      : resposta(c) === 1
        ? 'O silêncio não enterrou nada: um perfil grande fez um "relembre" da história e a pergunta voltou — "e aí, não vai falar nada?". Agora com plateia maior.'
        : 'A poeira baixou. Um programa de entrevistas quer você no sofá deles para falar "sobre tudo aquilo". Também há quem ache que o melhor é deixar quieto.',
    opcoes: [
      { id: 'entrevista', texto: 'Dar uma entrevista longa, sem fugir de pergunta',
        consequencia: () => 'Uma conversa longa costuma fechar a história — para o bem, se você estiver bem preparado; para o mal, se não estiver.',
        resolver: c => { const ok = c.r.chance(0.35 + (c.v.personalidade.tracos.sociabilidade ?? 50) / 200 + (resposta(c) === 2 || resposta(c) === 4 ? 0.15 : 0)); return { texto: ok ? 'Uma hora e meia de conversa. Você não se defendeu demais nem se humilhou. No dia seguinte, os cortes que rodavam eram os seus melhores momentos.' : 'A entrevista começou bem e terminou mal: uma resposta atravessada, e o corte de vinte segundos dela virou a nova polêmica.', memoria: ok ? 'Uma entrevista longa ajudou a fechar uma polêmica.' : 'Uma entrevista para encerrar a polêmica abriu outra.', tom: ok ? 'bom' : 'ruim', efeito: () => { c.v.fatos['red53_etapa'] = 2; c.v.fatos['red53_ok'] = ok ? 1 : 0; c.v.fatos['red53_t'] = c.v.t; mexerNoPublico(c, ok ? 0.03 : -0.05, ok ? 'a entrevista que fechou a polêmica' : 'a entrevista que piorou a polêmica'); nome(c, ok ? 2 : -3); } }; } },
      { id: 'sumir', texto: 'Tirar um tempo das redes',
        consequencia: () => 'O público diminui um pouco, mas o assunto perde combustível. Bom para a cabeça.',
        resolver: c => ({ texto: 'Você avisou que ia dar um tempo e deu: seis meses sem postar nada. Foi o primeiro semestre em anos em que você dormiu direito.', memoria: 'Tirou meses longe das redes depois de uma polêmica.', tom: 'neutro', efeito: () => { c.v.fatos['red53_etapa'] = 2; c.v.fatos['red53_ok'] = resposta(c) === 3 ? 0 : 1; c.v.fatos['red53_t'] = c.v.t; mexerNoPublico(c, -0.05, 'meses longe das redes'); tensao(c, -10); humor(c, 4); } }) },
      { id: 'processar', texto: 'Processar quem espalhou o corte',
        consequencia: c => `Custa uns ${dinheiro(local(c, 30000))} de advogado. Se o corte foi mesmo desonesto, a justiça pode dar razão — e a internet odeia quem processa.`,
        disponivel: c => (c.v.financas.conta >= local(c, 30000) ? true : 'Falta dinheiro para o advogado.'),
        resolver: c => { const ganha = resposta(c) === 4 && c.r.chance(0.6); return { texto: ganha ? 'O processo demorou, mas a decisão saiu: o perfil teve de apagar o vídeo e publicar a fala inteira. Pouca gente viu a correção; você viu.' : 'O processo virou notícia antes de virar decisão: "famoso processa quem criticou". A história ganhou mais uma semana.', memoria: 'Processou quem espalhou um vídeo seu.', tom: ganha ? 'bom' : 'ruim', efeito: () => { c.v.financas.conta -= local(c, 30000); c.v.fatos['red53_etapa'] = 2; c.v.fatos['red53_ok'] = ganha ? 1 : 0; c.v.fatos['red53_t'] = c.v.t; if (!ganha) mexerNoPublico(c, -0.03, 'o processo contra os críticos'); tensao(c, 8); } }; } },
      { id: 'seguir', texto: 'Seguir a vida e postar como sempre',
        consequencia: () => 'A rede esquece rápido quem não alimenta a briga. Mas a história fica no Google.',
        resolver: c => ({ texto: 'Você voltou a postar o de sempre: o trabalho, a comida, o cachorro. Nas primeiras semanas os comentários eram sobre aquilo; depois, foram mudando de assunto.', memoria: null, tom: 'neutro', efeito: () => { c.v.fatos['red53_etapa'] = 2; c.v.fatos['red53_ok'] = resposta(c) === 3 ? 0 : 1; c.v.fatos['red53_t'] = c.v.t; } }) }
    ]
  },
  {
    id: 'red53_desfecho', tipo: 'acontecimento', idade: [16, 90], tema: 'amizade', prioritario: true, repetir: 12,
    quando: c => etapa(c) === 2 && desde(c, 'red53_t') >= 10,
    narrar: c => {
      const ok = (c.v.fatos['red53_ok'] ?? 0) === 1;
      const texto = ok
        ? rodizio53(c.v, 'red53_fim_bom', ['Um ano depois, a polêmica virou uma linha na sua página da enciclopédia e uma pergunta que ainda aparece em entrevista. Você responde em uma frase, sem drama.', 'A história passou. Quem ia embora já foi; quem ficou, ficou de verdade. As marcas voltaram a ligar — mais cautelosas.'])
        : rodizio53(c.v, 'red53_fim_mau', ['A polêmica não passou: virou parte do seu nome. Toda notícia sobre você agora tem um parágrafo sobre aquilo, e algumas portas que se fecharam não reabriram.', 'O nome ficou menor do que era. Não sumiu — mas ganhou um asterisco que o público não deixa você esquecer.']);
      return { texto, relevancia: 'biografia', tom: ok ? 'neutro' : 'ruim', efeito: () => { c.v.fatos['red53_etapa'] = 3; c.v.fatos['red53_fim'] = c.v.t; if (!ok) { nome(c, -6); mexerNoPublico(c, -0.05, 'o nome com um asterisco'); } } };
    }
  },
  {
    id: 'red53_publi', tipo: 'decisao', idade: [16, 90], tema: 'trabalho', repetir: 6,
    quando: c => publico(c) >= 50000 && etapa(c) !== 1 && etapa(c) !== 2,
    titulo: 'Uma marca quer a sua conta',
    texto: c => {
      const marca = variante52d(c, 'red53_marca', ['uma marca de cerveja', 'um aplicativo de apostas', 'uma rede de academias', 'uma marca de cosméticos', 'um banco digital', 'uma marca de roupa esportiva', 'uma rede de fast food']);
      return `O contato veio de uma agência: ${marca} quer uma publicação e três stories, com o roteiro deles e a aprovação deles antes de subir. Pagam ${dinheiro(valorDaPubli(c))}.`;
    },
    opcoes: [
      { id: 'aceitar', texto: 'Aceitar, com o roteiro deles',
        consequencia: c => `Entram ${dinheiro(valorDaPubli(c))}. Publi demais cansa quem segue: a conta engaja um pouco menos.`,
        resolver: c => ({ texto: 'A publi subiu no dia combinado, com a legenda que eles escreveram e o desconto para quem usar o seu código. O dinheiro caiu na conta no fim do mês.', memoria: null, tom: 'bom', efeito: () => { c.v.financas.conta += valorDaPubli(c); for (const x of contasAtivas(c.v)) x.engajamento = clamp((x.engajamento ?? 50) - 3); } }) },
      { id: 'do_meu_jeito', texto: 'Aceitar só se for do seu jeito',
        consequencia: () => 'Pode cair pela metade do valor — ou a marca desistir. Quando dá certo, quem segue nem percebe que é publi.',
        resolver: c => { const topa = c.r.chance(0.55); return { texto: topa ? 'A marca topou o seu roteiro por um valor menor. O post ficou com a sua cara e teve mais comentários do que os seus posts normais.' : 'A agência respondeu com um "vamos pensar" e não ligou mais.', memoria: null, tom: topa ? 'bom' : 'neutro', efeito: () => { if (topa) c.v.financas.conta += Math.round(valorDaPubli(c) * 0.6); } }; } },
      { id: 'recusar', texto: 'Recusar',
        consequencia: () => 'Nada entra. A conta continua sem publi — quem segue confia um pouco mais no que você indica.',
        resolver: c => ({ texto: 'Você agradeceu e recusou. Não era a sua cara.', memoria: null, tom: 'neutro', efeito: () => { for (const x of contasAtivas(c.v)) x.credibilidade = clamp(x.credibilidade + 2); } }) }
    ]
  },
  {
    id: 'red53_dm', tipo: 'acontecimento', idade: [14, 95], tema: 'amizade', repetir: 3,
    quando: c => fama(c) >= 30 && publico(c) >= 10000,
    narrar: c => ({
      texto: rodizio53(c.v, 'red53_dm', [
        'Uma mensagem no meio de centenas: uma mãe contando que o filho, internado, pediu para ver um vídeo seu todo dia. Você respondeu com um áudio. Ela mandou a foto do menino ouvindo.',
        'Entre as mensagens do mês, uma de alguém que você admirava desde sempre: "acompanho seu trabalho, parabéns". Você leu três vezes antes de responder.',
        'Um fã mandou um desenho seu, feito à mão, com a data do dia em que vocês se cruzaram na rua e você parou para a foto.',
        'Uma enxurrada de mensagens de ódio depois de um dia ruim. No meio, um desconhecido: "não liga, a gente que gosta de você não comenta, só assiste". Ajudou mais do que devia.',
        'Um estudante pediu uma entrevista para o trabalho de faculdade. Você respondeu as dez perguntas por escrito, no intervalo de um compromisso.',
        'Alguém escreveu contando que mudou de vida por causa de uma coisa que você disse numa entrevista e nem lembra de ter dito.'
      ]),
      relevancia: 'cotidiano', tom: 'bom', efeito: () => humor(c, 2)
    })
  }
];

/** A publi no tamanho da conta: uns centavos por seguidor real (mais para o nome grande), na moeda e no tempo da vida. */
function valorDaPubli(c: Ctx): number {
  const p = publico(c);
  return Math.max(local(c, 800), Math.round(local(c, p * 0.02 * (1 + fama(c) / 100)) / 100) * 100);
}
