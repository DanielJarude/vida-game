/**
 * VIDA 55 · item 41 e sugestão 13 — A SEGUNDA GUERRA, VIVIDA NO BRASIL. Antes, ela era manchete: a convocação saía num
 * sorteio de seis em mil e o jogador só lia. Agora há o que decidir: em casa, o racionamento; de farda, a FEB — pedir
 * para ir, esperar a carta ou sumir do mapa —, a patrulha na Itália e a volta.
 *
 * Os fatos (docs/VIDA55-FONTES.md): a gasolina cortada desde abril de 1942 e o gasogênio; a FEB criada em 9/8/1943; o
 * primeiro escalão saindo do Rio em 2/7/1944; Monte Castello tomado em 21/2/1945 e Montese em 14/4/1945; a guerra na
 * Europa terminando em maio. O caminho de cada pracinha (o exame, a patrulha, o que se sente) é ficção do jogo; a
 * chance de morrer segue a letalidade histórica, um pouco maior para quem se arrisca.
 */
import type { Conteudo, Ctx } from './base';
import { estresse, fato, feliz, saude } from './efeitos';
import { idade } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro } from '../texto';
import { economiaLocal } from '../dados/lugares';
import { paisDaVida } from '../mundo/vida';

const T = (a: number, m: number) => a * 12 + m - 1;
const noBrasil = (c: Ctx) => !!c.v.era && paisDaVida(c.v) === 'BR' && !c.v.justica?.prisao;
const homem = (c: Ctx) => c.v.eu.genero === 'masculino';
const gasto = (c: Ctx, n: number) => Math.round(n * economiaLocal(c.v.moradia.municipioId).custo / 10) * 10;
const embarcar = (c: Ctx, como: 'voluntario' | 'convocado' | 'enfermeira') => {
  (c.v.era!.guerras ??= []).includes('br_feb') || c.v.era!.guerras!.push('br_feb');
  c.v.feb55 = { desde: c.v.t, como };
};
const morreLa = (c: Ctx, chance: number, onde: string) => { if (c.r.chance(chance)) c.v.era!.morte = { t: c.v.t, causa: `em combate, ${onde}` }; };
/** Onde a guerra está quando a cena chega (o ano do jogador vira no aniversário dele). */
const noInverno = (c: Ctx) => c.v.t < T(1945, 2);

export const ACONTECIMENTOS_55_GUERRA: Conteudo[] = [
  { id: 'g55_racionamento', tipo: 'decisao', idade: [16, 75], tema: 'dinheiro', garantido: true,
    quando: c => noBrasil(c) && c.v.t >= T(1942, 9) && c.v.t <= T(1945, 5),
    titulo: 'O que falta',
    texto: () => 'A guerra chegou pela cozinha e pela rua. A gasolina foi cortada, os carros andam com um tambor de gasogênio atrás, o ônibus passa quando passa, e o que vinha de navio sumiu da prateleira.',
    opcoes: [
      { id: 'fila', texto: 'Entrar na fila de madrugada, como todo mundo', consequencia: () => 'Não custa nada além do sono.', resolver: c => ({ texto: 'Às quatro da manhã, a fila já dobrava a esquina. Ali se sabia de tudo: de quem foi chamado, de quem escreveu, de quem parou de escrever.', memoria: 'Passou os anos da guerra em filas de madrugada.', relevancia: 'biografia', efeito: () => { estresse(c, 3); } }) },
      { id: 'cambio', texto: 'Comprar no câmbio negro', consequencia: c => `Custa perto de ${dinheiro(gasto(c, 1800))}, e é ilegal.`, disponivel: c => (c.v.financas.conta >= gasto(c, 1800) ? true : 'Não há esse dinheiro.'), resolver: c => ({ texto: 'O homem abria a mala só depois de fechar a porta. Em casa não faltou nada, e ninguém perguntou de onde veio.', memoria: 'Durante a guerra, comprou no câmbio negro o que faltava.', relevancia: 'biografia', efeito: () => { c.v.financas.conta -= gasto(c, 1800); estresse(c, 2); } }) },
      { id: 'dividir', texto: 'Juntar os vizinhos: um vai à fila, outro planta, outro cozinha', consequencia: () => 'Dá trabalho. A rua fica mais perto.', resolver: c => ({ texto: 'Teve horta em terreno baldio e panela que ia de casa em casa. Faltou muita coisa; companhia, não.', memoria: 'Na guerra, a rua inteira dividiu horta, fila e panela.', relevancia: 'biografia', tom: 'bom', efeito: () => { feliz(c, 4); fato(c, 'guerra_rua_unida'); } }) }
    ] },

  { id: 'g55_chamado', tipo: 'decisao', idade: [18, 36], tema: 'escolha', garantido: true, prioritario: true, prioridade: 3,
    quando: c => noBrasil(c) && !c.v.feb55 && c.v.t >= T(1943, 8) && c.v.t <= T(1944, 11) && (homem(c) ? idade(c.v) <= 30 : idade(c.v) >= 20),
    titulo: c => (homem(c) ? 'A Força Expedicionária' : 'Enfermeiras para a guerra'),
    texto: c => (homem(c)
      ? 'O Brasil vai mandar soldados para a Europa. No quartel há lista, exame médico e uma pergunta. Na rua dizem que é mais fácil uma cobra fumar. A sua idade está na lista.'
      : 'O Exército abriu um curso para enfermeiras que aceitem ir com a tropa. São poucas vagas, e quase nenhuma família concorda.'),
    opcoes: [
      { id: 'ir', texto: c => (homem(c) ? 'Apresentar-se como voluntário' : 'Inscrever-se no curso'), comportamento: { impulsividade: 1 }, consequencia: () => 'Se passar no exame, vai. A maioria volta; nem todos.',
        resolver: c => {
          const passou = c.r.chance(Math.max(0.25, Math.min(0.9, 0.35 + (c.v.corpo.saude - 50) / 120 + (c.v.corpo.forma - 40) / 160)));
          if (!passou) return { texto: 'O médico olhou os dentes, o peito, os pés, e carimbou: incapaz. Na saída havia outros com o mesmo papel, metade chorando, metade rindo.', memoria: `Apresentou-se para a FEB e foi recusad${c.g('o', 'a', 'e')} no exame médico.`, relevancia: 'biografia' as const };
          return { texto: homem(c) ? 'Apto. Deram a farda, um número e meses de treino num quartel do Rio. Ninguém dizia quando, nem para onde.' : 'Você passou. Curso intensivo, uniforme emprestado de um modelo masculino, e a ordem de não contar a ninguém a data do embarque.', memoria: homem(c) ? `Entrou para a Força Expedicionária Brasileira, como voluntári${c.g('o', 'a', 'e')}.` : 'Entrou para o grupo de enfermeiras da Força Expedicionária Brasileira.', relevancia: 'marco' as const, efeito: () => { embarcar(c, homem(c) ? 'voluntario' : 'enfermeira'); estresse(c, 6); } };
        } },
      { id: 'esperar', texto: c => (homem(c) ? 'Esperar: se a carta vier, vem' : 'Ficar'), consequencia: c => (homem(c) ? 'A maior parte nunca é chamada.' : 'A vida segue aqui.'),
        resolver: c => {
          if (homem(c) && c.r.chance(0.12)) return { texto: 'A carta veio numa terça-feira. A sua mãe leu duas vezes, dobrou e guardou junto com as receitas.', memoria: 'Foi convocado para a Força Expedicionária Brasileira.', relevancia: 'marco' as const, tom: 'ruim' as const, efeito: () => { embarcar(c, 'convocado'); estresse(c, 10); } };
          return { texto: homem(c) ? 'A carta não veio. Durante meses, toda batida na porta era ela.' : 'Você ficou. As que foram mandavam cartas com linhas cobertas de tinta preta pela censura.', memoria: homem(c) ? 'Na guerra, esperou uma convocação que não chegou.' : null, relevancia: 'cotidiano' as const, efeito: () => { estresse(c, 3); } };
        } },
      { id: 'sumir', texto: 'Ir para a casa de um parente, longe, até passar', disponivel: c => homem(c), consequencia: () => 'Se chamarem e você não estiver, é deserção.',
        resolver: c => (c.r.chance(0.12)
          ? { texto: 'Chamaram, e você não estava. Meses depois, uma patrulha parou na porteira. Foram semanas preso num quartel e um registro que ficou no papel.', memoria: 'Não se apresentou à convocação da FEB e ficou preso num quartel por isso.', relevancia: 'biografia' as const, tom: 'ruim' as const, efeito: () => { estresse(c, 12); fato(c, 'insubmisso_feb'); } }
          : { texto: 'Ninguém chamou. Você passou meses capinando o terreno de um tio por causa de uma carta que nunca existiu.', memoria: 'Passou parte da guerra escondido na roça de um parente, com medo da convocação.', relevancia: 'cotidiano' as const, efeito: () => { estresse(c, 5); } }) }
    ] },

  { id: 'g55_italia', tipo: 'decisao', idade: [18, 40], tema: 'escolha', garantido: true, prioritario: true, prioridade: 4,
    quando: c => !!c.v.feb55 && c.v.feb55.frente === undefined && c.v.t >= T(1944, 8),
    titulo: c => (c.v.feb55?.como === 'enfermeira' ? 'O hospital de campanha' : noInverno(c) ? 'A patrulha na neve' : 'Monte Castello'),
    texto: c => (c.v.feb55?.como === 'enfermeira'
      ? 'Na Itália, o hospital é de lona. Chegam três feridos ao mesmo tempo, e há uma mesa.'
      : noInverno(c)
        ? 'Duas semanas de navio e a Itália em pedaços. Agora é a montanha, e a neve que quase ninguém do pelotão tinha visto. Na volta da patrulha, um tiro: um companheiro ficou caído no descampado.'
        : 'Foram meses na montanha, com ataques que voltavam do meio do caminho. Em 21 de fevereiro de 1945, Monte Castello. Na subida, um companheiro caiu no descampado, e a ordem era seguir.'),
    opcoes: [
      { id: 'buscar', texto: c => (c.v.feb55?.como === 'enfermeira' ? 'Começar pelo mais grave' : 'Voltar para buscá-lo'), comportamento: { empatia: 2 }, consequencia: c => (c.v.feb55?.como === 'enfermeira' ? 'Pode não dar tempo para os outros.' : 'É o mais perigoso.'),
        resolver: c => {
          if (c.v.feb55?.como === 'enfermeira') { const ok = c.r.chance(0.55); return { texto: ok ? 'Foram sete horas. Os três saíram dali. O mais novo perguntou o seu nome e errou a pronúncia a vida inteira, em todas as cartas de Natal.' : 'Os outros dois esperaram. O mais grave, não. Você lavou as mãos e chamou o próximo.', memoria: ok ? 'Na Itália, num hospital de lona, ajudou a salvar três homens na mesma noite.' : 'Na Itália, num hospital de lona, perdeu um homem que tinha a sua idade.', relevancia: 'marco', tom: ok ? 'bom' : 'ruim', efeito: () => { c.v.feb55!.frente = c.v.t; c.v.feb55!.ato = ok ? 'salvou três homens numa noite' : 'atendeu na linha da frente'; estresse(c, ok ? 8 : 15); } }; }
          const ok = c.r.chance(0.6), ferido = c.r.chance(0.35);
          return { texto: ok ? `Você foi. Arrastou o companheiro pelo cinto até a pedra mais próxima, e depois até a seguinte.${ferido ? ' Um estilhaço entrou na sua perna, e você só soube no dia seguinte.' : ''} Ele viveu.` : `Você foi, e já não havia o que trazer. Trouxe os documentos e uma carta começada.${ferido ? ' No caminho de volta, um estilhaço entrou na sua perna.' : ''}`,
            memoria: ok ? 'Na Itália, voltou debaixo de fogo para buscar um companheiro ferido. Recebeu uma medalha.' : 'Na Itália, voltou para buscar um companheiro que já tinha morrido.', relevancia: 'marco', tom: ok ? 'bom' : 'ruim',
            efeito: () => { const f = c.v.feb55!; f.frente = c.v.t; f.ato = ok ? 'voltou debaixo de fogo para buscar um companheiro' : 'voltou para buscar um companheiro que não resistiu'; if (ok) f.medalha = true; if (ferido) { f.ferido = true; saude(c, -10); } estresse(c, 14); morreLa(c, 0.04, 'na Itália, em 1945'); } };
        } },
      { id: 'seguir', texto: c => (c.v.feb55?.como === 'enfermeira' ? 'Começar por quem tem mais chance' : 'Seguir a ordem'), comportamento: { disciplina: 2 }, consequencia: () => 'É a regra. A regra também pesa.',
        resolver: c => ({ texto: c.v.feb55?.como === 'enfermeira' ? 'Dois saíram dali andando, semanas depois. O terceiro, você cobriu. Era a decisão certa, e você a repetiu em voz alta por anos.' : 'O pelotão tomou a posição. À noite, alguém disse o nome dele, e ninguém respondeu nada.', memoria: c.v.feb55?.como === 'enfermeira' ? 'Na Itália, num hospital de lona, escolheu quem atender primeiro.' : 'Lutou na Itália com a Força Expedicionária Brasileira.', relevancia: 'marco', tom: 'neutro',
          efeito: () => { c.v.feb55!.frente = c.v.t; c.v.feb55!.ato = 'cumpriu a ordem e seguiu com o pelotão'; if (c.v.feb55!.como === 'enfermeira') c.v.feb55!.ato = 'escolheu quem atender primeiro'; else morreLa(c, 0.018, 'na Itália, em 1945'); estresse(c, 12); } }) },
      { id: 'travar', texto: 'Ficar onde está', disponivel: c => c.v.feb55?.como !== 'enfermeira', consequencia: () => 'O corpo não vai. Acontece com muitos.',
        resolver: c => ({ texto: 'As pernas não foram. Quando o barulho parou, o sargento sentou ao seu lado, acendeu um cigarro e não disse nada. Foi o maior favor da sua vida.', memoria: 'Na Itália, um dia, as pernas não foram. Nunca contou isso direito a ninguém.', relevancia: 'marco', tom: 'ruim', efeito: () => { c.v.feb55!.frente = c.v.t; c.v.feb55!.ato = 'esteve na linha da frente'; estresse(c, 18); morreLa(c, 0.01, 'na Itália, em 1945'); } }) }
    ] },

  { id: 'g55_volta', tipo: 'decisao', idade: [18, 45], tema: 'escolha', garantido: true, prioritario: true, prioridade: 4,
    quando: c => c.v.feb55?.frente !== undefined && c.v.feb55.volta === undefined && c.v.t >= T(1945, 8) && !c.v.era?.morte,
    titulo: 'A volta',
    texto: c => `Houve desfile no Rio, flores e gente chorando. Na semana seguinte, a tropa foi desfeita. Você está em casa, com ${c.v.feb55?.medalha ? 'uma medalha na gaveta e ' : ''}um emblema de cobra fumando na manga, e todo mundo pergunta a mesma coisa: como foi?`,
    opcoes: [
      { id: 'contar', texto: 'Contar', comportamento: { sociabilidade: 1 }, consequencia: () => 'Alivia. Nem todos querem ouvir até o fim.', resolver: c => ({ texto: 'Você contou. No começo da frase todo mundo chegava perto; no meio, alguém sempre lembrava de um compromisso. Uma pessoa ouviu até o fim, e bastou.', memoria: 'Voltou da guerra e contou o que viu.', relevancia: 'biografia', efeito: () => { c.v.feb55!.volta = c.v.t; estresse(c, -10); fato(c, 'feb_contou'); } }) },
      { id: 'calar', texto: 'Dizer que foi frio, e mudar de assunto', consequencia: () => 'Ninguém insiste. A noite insiste.', resolver: c => ({ texto: 'Frio, você disse. Anos depois, um rojão de festa junina ainda jogava você no chão.', memoria: 'Voltou da guerra e nunca quis falar dela.', relevancia: 'biografia', tom: 'ruim', efeito: () => { c.v.feb55!.volta = c.v.t; estresse(c, 8); feliz(c, -5); fato(c, 'feb_calou'); } }) },
      { id: 'lutar', texto: 'Juntar os outros e cobrar o que foi prometido', comportamento: { independencia: 1 }, consequencia: () => 'Pensão, emprego, hospital: nada disso vem sozinho.', resolver: c => ({ texto: 'Começou numa sala emprestada, com doze cadeiras. Virou associação. O que os pracinhas receberam chegou tarde, e foi porque gente como você não parou de escrever.', memoria: 'Fundou, com outros ex-combatentes, uma associação para cobrar o que foi prometido aos pracinhas.', relevancia: 'marco', tom: 'bom', efeito: () => { c.v.feb55!.volta = c.v.t; c.v.feb55!.associacao = true; feliz(c, 5); } }) }
    ] },

  { id: 'g55_reencontro', tipo: 'acontecimento', idade: [40, 90], tema: 'amizade', garantido: true,
    quando: c => c.v.feb55?.volta !== undefined && anoDe(c.v.t) >= 1965,
    narrar: c => ({ texto: c.v.feb55!.medalha ? 'O companheiro que você buscou na Itália apareceu com a família inteira: mulher, quatro filhos, um neto no colo. Disse só: "Trouxe para você ver."' : 'Vinte anos depois, o pelotão se juntou num almoço. Havia mais cadeiras do que gente, e ninguém mexeu nas vazias.', relevancia: 'biografia', tom: 'bom', efeito: () => feliz(c, 6) }) }
];
