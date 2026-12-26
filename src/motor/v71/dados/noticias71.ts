/** VIDA 71 · o que volta de quem recebeu notícia sua. Cada resposta cabe só em quem tem aquilo na vida; nada volta logo. */
import type { Pessoa, Vida, Vinculo } from '../../tipos';
import type { Via71 } from '../../sistemas/amigos71';
import type { Caso71 } from '../retrato71';

export interface CN71 { v: Vida; p: Pessoa; vin: Vinculo; ano: number; ip: number; eu: number; longe: boolean; via: Via71; anos: number; onde: string; cidade: string }
export interface Noticia71 extends Caso71<CN71> { t: (c: CN71) => string }
const N = (id: string, t: Noticia71['t'], quando?: Noticia71['quando'], peso?: number): Noticia71 => ({ id, t, quando, peso, regra: { espera: 8 } });
const aperto = (c: CN71, tipo: string) => c.p.aperto?.tipo === tipo && !c.p.aperto.resolvido && c.v.t - c.p.aperto.t <= 24;

export const NOTICIAS71: readonly Noticia71[] = [
  // O que a pessoa está vivendo.
  N('ap_emprego', c => `${c.p.nome} está sem trabalho e disse que ninguém mais tinha perguntado. Merece mais que uma mensagem.`, c => aperto(c, 'desemprego'), 90),
  N('ap_emprego2', c => `${c.p.nome} contou que está procurando emprego e perguntou se você sabe de alguma vaga. Falou isso no fim, meio de lado.`, c => aperto(c, 'desemprego') && c.ip >= 18, 90),
  N('ap_doenca', c => `${c.p.nome} respondeu entre um exame e outro. Não quis falar da doença, quis falar de você.`, c => aperto(c, 'doenca'), 90),
  N('ap_luto', c => `${c.p.nome} demorou a responder. Perdeu alguém, e ainda não sabe contar isso por alto.`, c => aperto(c, 'luto'), 90),
  N('ap_separa', c => `${c.p.nome} respondeu às duas da manhã. A separação tirou o sono e o apetite.`, c => aperto(c, 'separacao'), 90),
  N('ap_grana', c => `${c.p.nome} fez piada com o próprio aperto de dinheiro. A piada durou meia frase.`, c => aperto(c, 'dinheiro'), 90),
  N('bebe', c => `${c.p.nome} contou que vem criança por aí e já tem três nomes, nenhum aprovado em casa.`, c => !!c.p.gestacao && c.v.t < c.p.gestacao.tParto, 9),
  N('fama', c => `${c.p.nome} respondeu do próprio aparelho, não pela assessoria. Fez questão de avisar.`, c => !!c.p.celebridade15 && c.via === 'mensagem', 6),
  N('filhos', c => `${c.p.nome} respondeu com uma criança gritando ao fundo e pediu dez minutos. Foram dois dias.`, c => (c.p.nFilhos ?? 0) > 0 && c.ip >= 22 && c.ip <= 45, 3),
  N('filhos_grandes', c => `${c.p.nome} contou que a casa ficou silenciosa demais depois que os filhos cresceram.`, c => (c.p.nFilhos ?? 0) > 0 && c.ip >= 52, 3),
  // O tempo entre vocês.
  N('origem', c => `${c.p.nome} lembrou de quando vocês se conheceram ${c.onde}. As duas versões não batem.`, c => !!c.onde && c.v.t - c.vin.tInicio >= 96, 4),
  N('muito_tempo', c => `${c.p.nome} achou que tinha feito alguma coisa errada. Um silêncio de ${c.anos} anos dá tempo de pensar bobagem.`, c => c.anos >= 4, 6),
  N('decadas', c => `${c.p.nome} fez a conta: vocês se conhecem há ${Math.floor((c.v.t - c.vin.tInicio) / 12)} anos. Os dois pediram para refazer.`, c => c.v.t - c.vin.tInicio >= 300, 5),
  N('recente', c => `${c.p.nome} ficou feliz e um pouco sem jeito. A amizade ainda é nova para tanto assunto.`, c => c.v.t - c.vin.tInicio < 48, 4),
  N('desconfia', c => `${c.p.nome} perguntou o que você queria. Você não queria nada, e ${c.p.nome} demorou a acreditar.`, c => c.vin.confianca < 45, 5),
  N('costume', c => `${c.p.nome} continuou a conversa do ponto em que ela tinha parado, como se fosse ontem.`, c => c.vin.confianca >= 72, 3),
  N('apoio', c => `${c.p.nome} não esqueceu quando você apareceu na hora difícil. Disse isso e mudou de assunto depressa.`, c => c.vin.historia.some(h => h.tipo === 'apoio'), 4),
  N('briga', c => `Ninguém falou da briga antiga. ${c.p.nome} só perguntou se estava tudo bem, e estava.`, c => c.vin.historia.some(h => h.tipo === 'reconciliacao'), 4),
  // O jeito.
  N('expansivo', c => `${c.p.nome} emendou um assunto no outro e, no fim, tinha marcado três encontros. Um talvez aconteça.`, c => c.p.temperamento.extroversao > 0.35, 2),
  N('calado', c => `${c.p.nome} respondeu com quatro palavras. Vindo de lá, é quase um discurso.`, c => c.p.temperamento.extroversao < -0.3, 3),
  N('doce', c => `${c.p.nome} perguntou de cada pessoa da sua casa, pelo nome, sem errar nenhum.`, c => c.p.temperamento.afabilidade > 0.35, 2),
  N('seco', c => `"Lembrou que eu existo", respondeu ${c.p.nome}. Depois mandou um abraço.`, c => c.p.temperamento.afabilidade < -0.25, 3),
  // Onde e quando.
  N('longe_clima', c => `${c.p.nome} abriu com o tempo que faz em ${c.cidade} e só depois chegou ao que importava.`, c => c.longe && !!c.cidade, 3),
  N('longe_visita', c => `${c.p.nome} garantiu que tem um colchão sobrando em ${c.cidade}. É a quarta vez que oferece.`, c => c.longe && !!c.cidade && c.ip >= 20, 2),
  N('perto', c => `Você e ${c.p.nome} descobriram que passam pela mesma rua toda semana, em horários diferentes.`, c => !c.longe && c.eu >= 16, 2),
  N('escola', c => `${c.p.nome} quis saber se você também achou a prova impossível. Achou.`, c => c.eu <= 17 && c.ip <= 18, 4),
  N('provas', c => `${c.p.nome} respondeu no meio de uma semana de provas, só para reclamar das provas.`, c => c.ip >= 18 && c.ip <= 24, 2),
  N('trabalho', c => `${c.p.nome} pediu desculpa pela demora e pôs a culpa numa reunião. A reunião foi em março.`, c => c.ip >= 26 && c.ip <= 58 && c.ano >= 1975, 2),
  N('velhice', c => `${c.p.nome} passou a lista dos remédios antes de dizer bom-dia. Você passou a sua.`, c => c.ip >= 66 && c.eu >= 60, 4),
  N('velhice_turma', c => `${c.p.nome} contou nos dedos quem ainda está por aqui da turma de vocês. Sobraram dedos.`, c => c.ip >= 72 && c.eu >= 68, 4),
  // O meio.
  N('audio', c => `${c.p.nome} mandou um áudio de seis minutos. Os dois primeiros são de gente procurando a chave.`, c => c.via === 'mensagem' && c.ano >= 2014, 2),
  N('figurinha', c => `${c.p.nome} respondeu só com uma figurinha antiga de vocês dois. Bastou.`, c => c.via === 'mensagem' && c.ano >= 2019, 2),
  N('maiuscula', c => `${c.p.nome} respondeu tudo em letra maiúscula. Não era raiva, era o teclado.`, c => c.via === 'mensagem' && c.ip >= 62, 3),
  N('interurbano', c => `${c.p.nome} falou depressa, de olho no preço da ligação, e mesmo assim passou dos vinte minutos.`, c => c.via === 'telefone' && c.longe, 4),
  N('extensao', c => `Alguém pegou a extensão no meio da conversa. ${c.p.nome} mandou desligar, e vocês esperaram o clique.`, c => c.via === 'telefone' && c.ano >= 1960, 3),
  N('recado', c => `Quem atendeu foi a vizinha. ${c.p.nome} retornou no domingo, com o recado todo trocado.`, c => c.via === 'telefone' && c.ano < 1985, 3),
  N('carta_foto', c => `${c.p.nome} respondeu com duas folhas e um retrato. Atrás do retrato, a data e "não repare".`, c => c.via === 'carta', 3),
  N('carta_letra', c => `A resposta de ${c.p.nome} levou um mês. A letra continua impossível.`, c => c.via === 'carta' && c.longe, 3),
  N('carta_portador', c => `${c.p.nome} mandou a resposta por um conhecido, com um pão embrulhado junto.`, c => c.via === 'carta' && !c.longe, 3)
];
