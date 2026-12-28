/**
 * VIDA 74 · A INFÂNCIA QUE NÃO SE REPETE. As mesmas férias, a mesma festa e a mesma feira voltavam em quase toda vida (6 de
 * 12, medido). São situações pequenas, dos 3 aos 12, uma vez por vida cada uma; o que se escolhe muda alguém ou alguma
 * coisa de verdade. Nenhuma depende de aparelho de época: valem em 1930 e hoje.
 */
import type { Conteudo, Ctx, Resultado } from './base';
import { cognicao, dinheiro, estresse, feliz, forma, local, prox, saude, tensao } from './efeitos';
import * as P from './papeis';
import { idadePessoa } from '../nucleo';
import { anoDe } from '../tempo';
import { flex } from '../texto';
import type { Pessoa } from '../tipos';

const naEscola = (c: Ctx) => !!c.v.educacao.basica && c.v.moradia.tipo === 'pais';
const emCasa = (c: Ctx) => c.v.moradia.tipo === 'pais';
/** A geladeira na cozinha é de meados do século para cá. */
const comGeladeira = (c: Ctx) => emCasa(c) && anoDe(c.v.t) >= 1960;
const ela = (p: Pessoa) => flex(p.genero, 'ele', 'ela', 'elu');
const amigos = P.qualquer(P.amigo, P.genteDe('escola'), P.genteDe('vizinhanca'));
type Op = [id: string, texto: string, depois: string, resultado: string, efeito?: () => void, memoria?: string];
type Papeis = NonNullable<Conteudo['papeis']>;
/** Uma decisão da infância: o texto e as opções saem de quem está na cena. */
function S(id: string, idade: [number, number], titulo: string, papeis: Papeis, texto: (c: Ctx) => string, ops: (c: Ctx) => Op[], quando: (c: Ctx) => boolean = emCasa, n = 3): Conteudo {
  return {
    id: `inf74_${id}`, tipo: 'decisao', idade, tema: 'infancia', peso: 3, papeis, quando, titulo, texto,
    opcoes: Array.from({ length: n }, (_, k) => ({
      id: `o${k}`, texto: (c: Ctx) => ops(c)[k][1], consequencia: (c: Ctx) => ops(c)[k][2],
      resolver: (c: Ctx): Resultado => { const o = ops(c)[k]; return { texto: o[3], memoria: o[5] ?? null, relevancia: 'biografia', ...(o[4] ? { efeito: o[4] } : {}) }; }
    }))
  } as Conteudo;
}
const A = { a: amigos }, G = { g: P.genitorEmCasa }, V = { v: P.avoPerto }, I = { i: P.irmaoEmCasa }, AG = { ...A, ...G };

export const ACONTECIMENTOS_74_INFANCIA: Conteudo[] = [
  /* ------------------------------------------------------------ 3 a 5 */
  S('sapato', [3, 5], 'O sapato', G, () => 'Você calçou os sapatos sem ajuda. Estão nos pés trocados, e você está com muito orgulho.', c => [
    ['a', 'Sair assim', 'O orgulho fica; o pé reclama', 'Você andou o dia inteiro virando para fora, como um pato. Um pato muito satisfeito.', () => feliz(c, 4), 'Calçou os sapatos sem ajuda pela primeira vez, trocados, e não deixou ninguém corrigir.'],
    ['b', `Mostrar a ${c.p.g.nome}`, 'Vocês riem juntos', `${c.p.g.nome} trocou os próprios sapatos de pé também. Foram os dois até a esquina.`, () => { feliz(c, 3); prox(c, 'g', 5); }],
    ['c', 'Tirar e ir de meia', 'Mais fácil', 'A meia durou meio quarteirão. A outra meia nunca apareceu.', () => feliz(c, 1)]]),
  S('lua', [3, 6], 'A lua', G, c => `A lua está seguindo você. ${c.p.g.nome} diz que não, mas vocês já dobraram duas esquinas e ela continua ali.`, c => [
    ['a', 'Correr para despistar', 'Cansa; diverte', 'Você correu um quarteirão inteiro. Ela chegou junto e nem estava ofegante.', () => { feliz(c, 4); forma(c, 1); }],
    ['b', 'Perguntar o que ela quer', `${c.p.g.nome} entra na conversa`, `A lua não respondeu. ${c.p.g.nome} respondeu por ela, com uma voz fina, e foi assim todas as noites daquela semana.`, () => prox(c, 'g', 6), 'Conversava com a lua na volta para casa, e a lua tinha a voz de alguém da família.'],
    ['c', 'Dar tchau e entrar', 'Você dorme bem', 'Da janela, dava para ver que ela tinha ficado esperando do lado de fora.', () => feliz(c, 2)]]),
  S('dentista', [4, 7], 'A cadeira que sobe', G, () => 'A cadeira do dentista sobe e desce. O resto do dentista não tem graça nenhuma.', c => [
    ['a', 'Abrir a boca', 'Passa depressa', 'Doeu menos que a espera. Você saiu com a boca torta e foi rindo torto até em casa.', () => estresse(c, -2)],
    ['b', 'Fechar a boca e não abrir', 'Todo mundo vai ter de negociar', 'Foram quarenta minutos. No fim, abriram uma exceção: você segurou o espelhinho.', () => { estresse(c, 3); tensao(c, 'g', 4); }, 'Passou quarenta minutos de boca fechada na cadeira do dentista, por princípio.'],
    ['c', 'Pedir para a cadeira subir mais três vezes', 'Você enrola, e funciona', 'Na terceira, a cadeira travou lá em cima. O dentista trabalhou em pé num banquinho.', () => feliz(c, 4)]]),
  S('botao', [3, 5], 'O botão', G, c => `Você pôs um botão no nariz. Era para ver se cabia. Cabia. ${c.p.g.nome} está na cozinha.`, c => [
    ['a', 'Contar já', 'Susto agora, alívio logo', `${c.p.g.nome} pediu que você soprasse com força. O botão voou e nunca mais foi visto. A camisa ficou sem ele para sempre.`, () => prox(c, 'g', 3), 'Pôs um botão no nariz para ver se cabia.'],
    ['b', 'Tentar tirar com outro botão', 'Uma ideia ruim', 'Agora eram dois. No posto de saúde, a enfermeira guardou os dois num potinho e deu a você.', () => estresse(c, 5), 'Foi ao posto de saúde com dois botões no nariz.'],
    ['c', 'Esperar um espirro', 'Pode demorar', 'O espirro veio no meio do jantar. Ninguém entendeu de onde tinha saído aquele botão.', () => feliz(c, 2)]]),
  S('nome_do_bicho', [3, 6], 'Quem mora no quintal', G, () => 'Um sapo mora no ralo do quintal. Ele não fez nada a ninguém. Só fica ali, olhando.', c => [
    ['a', 'Dar um nome a ele', 'Ele ganha uma casa', 'Ele se chama Doutor. Ninguém mais jogou água quente naquele ralo.', () => feliz(c, 4), 'Deu o nome de Doutor ao sapo do ralo. Todo mundo em casa passou a cumprimentar.'],
    ['b', 'Levar uma formiga de presente', 'Uma amizade começa', 'Ele comeu a formiga sem agradecer. No dia seguinte, estava mais perto da porta.', () => feliz(c, 3)],
    ['c', `Chamar ${c.p.g.nome}`, 'Alguém vai gritar', `${c.p.g.nome} subiu na cadeira. Você ficou no chão, ao lado do sapo, e os dois acharam aquilo exagerado.`, () => { feliz(c, 2); prox(c, 'g', 2); }]]),
  S('mentira_doce', [4, 7], 'O último doce', { ...G, ...I }, c => `Sumiu o último doce da geladeira. ${c.p.g.nome} pergunta quem foi. ${c.p.i.nome} olha para você. Você olha para o seu queixo, sujo.`, c => [
    ['a', 'Assumir', 'Bronca pequena', `${c.p.g.nome} disse que preferia ouvir de você. O queixo já tinha contado.`, () => prox(c, 'g', 4)],
    ['b', `Culpar ${c.p.i.nome}`, `${c.p.i.nome} não vai esquecer`, `${c.p.i.nome} foi até o espelho, trouxe o espelho e pôs na sua frente.`, () => { tensao(c, 'i', 10); prox(c, 'i', -3); }, `Culpou ${c.p.i.nome} pelo doce, com o doce no queixo.`],
    ['c', 'Oferecer o papel do doce, dobradinho', 'Quem sabe ajuda', `${c.p.g.nome} guardou o papel na carteira. Continua lá.`, () => { feliz(c, 3); prox(c, 'g', 3); }]], c => comGeladeira(c) && idadePessoa(c.v, c.p.i) >= 3),

  S('sombra', [3, 5], 'A sombra', G, () => 'Hoje você reparou nela: uma sombra. Ela está grudada no seu pé e faz tudo o que você faz.', c => [
    ['a', 'Pular para se soltar', 'Ela pula também', 'Você pulou o quintal inteiro. No fim da tarde ela estava enorme, e você achou que tinha perdido.', () => { feliz(c, 4); forma(c, 1); }],
    ['b', `Pisar na de ${c.p.g.nome}`, 'Vira uma perseguição', `${c.p.g.nome} correu até o portão, de chinelo, protegendo a própria sombra.`, () => { feliz(c, 3); prox(c, 'g', 5); }],
    ['c', 'Oferecer um biscoito a ela', 'O biscoito some', 'As formigas levaram. Você contou a todo mundo que ela gostava de biscoito.', () => feliz(c, 3)]]),
  S('visita', [3, 6], 'A visita', G, c => `Chegou uma visita com um chapéu enorme. ${c.p.g.nome} pediu para você dizer boa-tarde. Você está debaixo da mesa.`, c => [
    ['a', 'Dizer daqui de baixo', 'Vale', 'A visita se abaixou, tirou o chapéu e respondeu dali mesmo. Ficou meia hora no chão.', () => { feliz(c, 3); prox(c, 'g', 2); }],
    ['b', 'Sair e pedir o chapéu', 'Precisa de coragem', 'Cabiam três de você lá dentro. A visita foi embora sem ele e voltou na semana seguinte para buscar.', () => feliz(c, 5), 'Ficou uma semana com o chapéu de uma visita.'],
    ['c', 'Latir', 'Ninguém espera por isso', `${c.p.g.nome} explicou que vocês não tinham cachorro. A visita já estava procurando um osso na bolsa.`, () => { feliz(c, 4); estresse(c, -1); }]]),
  S('sopa', [3, 6], 'A colher', G, c => `A sopa tem uma coisa verde. ${c.p.g.nome} diz que é só uma. Você já contou quatro.`, c => [
    ['a', 'Comer as quatro primeiro', 'O pior vai embora logo', `Você comeu de olho fechado. ${c.p.g.nome} achou que você tinha gostado e pôs mais.`, () => { prox(c, 'g', 3); saude(c, 1); }],
    ['b', 'Esconder embaixo do prato', 'Até alguém tirar a mesa', 'Quando levantaram o prato, havia um círculo perfeito de coisas verdes. Parecia de propósito.', () => { feliz(c, 2); tensao(c, 'g', 3); }],
    ['c', 'Negociar: duas', 'Pode sair um acordo', 'Fecharam em três. Vocês apertaram as mãos, e a sua estava cheia de sopa.', () => { feliz(c, 2); prox(c, 'g', 4); }, 'Negociou a primeira sopa. Começou em duas, fechou em três.']]),
  S('cabelo', [3, 6], 'A tesoura', G, () => 'Você achou a tesoura e o espelho no mesmo dia. A franja estava na frente dos olhos.', c => [
    ['a', 'Cortar só um pouquinho', 'Nunca é só um pouquinho', 'Ficou torta. Para acertar, cortou do outro lado. Para acertar o outro lado, chegou alguém.', () => { feliz(c, 3); tensao(c, 'g', 4); }, 'Cortou a própria franja. Há fotografias.'],
    ['b', 'Cortar a da boneca primeiro', 'Um teste', 'A boneca ficou com cara de quem entende de motor. Você decidiu manter a sua franja.', () => { feliz(c, 3); cognicao(c, 1); }],
    ['c', `Levar a tesoura para ${c.p.g.nome}`, 'Pelo lado certo', `${c.p.g.nome} cortou a sua franja na varanda, com uma toalha no ombro e o rádio ligado.`, () => prox(c, 'g', 6)]]),

  /* ------------------------------------------------------------ 6 a 9 */
  S('dente', [6, 8], 'O dente mole', G, () => 'O dente da frente está por um fio. Você empurra com a língua o dia inteiro, e ele balança como uma porta.', c => [
    ['a', 'Amarrar numa linha e na maçaneta', 'Rápido; precisa de coragem', 'Alguém abriu a porta antes da contagem. O dente saiu voando e bateu no espelho da sala.', () => { feliz(c, 5); }, 'Arrancou o primeiro dente com uma linha e uma maçaneta.'],
    ['b', 'Comer uma maçã', 'Sem pressa', 'Você engoliu o dente. Escreveu um bilhete explicando o ocorrido e pôs debaixo do travesseiro.', () => feliz(c, 4), 'Engoliu o primeiro dente e deixou um bilhete de explicação debaixo do travesseiro.'],
    ['c', 'Deixar cair quando quiser', 'Dura mais uma semana', 'Caiu na aula de música. Por três semanas, todo "s" que você dizia tinha vento.', () => feliz(c, 2)]]),
  S('barraca', [7, 11], 'A barraca de suco', AG, c => `Você e ${c.p.a.nome} montaram uma mesa na calçada. A placa diz "SUCO". Falta decidir de quê.`, c => [
    ['a', 'Vender limonada, sem açúcar, porque acabou', 'Pouco dinheiro, muita careta', 'Venderam quatro. Um homem bebeu inteiro, com lágrimas nos olhos, e pediu outro.', () => { dinheiro(c, local(c, 12)); prox(c, 'a', 6); feliz(c, 3); }, `Vendeu limonada sem açúcar na calçada, com ${c.p.a.nome}. Um homem repetiu.`],
    ['b', `Convencer ${c.p.g.nome} a fazer o suco bom`, 'Mais dinheiro; alguém trabalha por vocês', `Venderam tudo. ${c.p.g.nome} cobrou as laranjas. Sobrou o bastante para dois sorvetes, e eram três pessoas.`, () => { dinheiro(c, local(c, 20)); prox(c, 'g', 3); }],
    ['c', 'Beber o estoque', 'Nenhum dinheiro', 'Às três da tarde, a placa dizia "SUCO", e embaixo, menor, "ACABOU".', () => { feliz(c, 5); prox(c, 'a', 7); }]]),
  S('piolho', [6, 10], 'O bilhete da escola', G, () => 'Um bilhete no caderno, para a turma inteira: há piolho na sala. Sua cabeça começou a coçar no meio da leitura.', c => [
    ['a', 'Passar o pente fino', 'Uma hora no quintal', `${c.p.g.nome} contou onze. Você quis ver todos e deu nome ao maior.`, () => { prox(c, 'g', 4); estresse(c, 2); }],
    ['b', 'Cortar o cabelo bem curto', 'Resolve depressa; muda a cara', 'No dia seguinte, metade da turma tinha tido a mesma ideia. A foto daquele ano parece um quartel.', () => feliz(c, 2), 'Cortou o cabelo curtinho na epidemia de piolho. A turma inteira também.'],
    ['c', 'Esconder o bilhete', 'Vai coçar mais gente', 'Uma semana depois, a casa inteira se coçava. Encontraram o bilhete dentro do sapato.', () => { estresse(c, 4); tensao(c, 'g', 8); }]], naEscola),
  S('enterro', [6, 10], 'O enterro do passarinho', A, c => `${c.p.a.nome} achou um passarinho morto no muro. Diz que ele merece um enterro.`, c => [
    ['a', 'Fazer o discurso', 'Todos vão olhar para você', 'Você disse que ele voava bem e tinha sido pontual. Ninguém sabia se era verdade, e todo mundo concordou.', () => { prox(c, 'a', 7); feliz(c, 2); }, `Fez um discurso no enterro de um passarinho, a pedido de ${c.p.a.nome}.`],
    ['b', 'Cavar', 'Mais quieto', 'O buraco saiu enorme. Cabia uma galinha. Encheram de flor até ficar do tamanho certo.', () => prox(c, 'a', 6)],
    ['c', 'Perguntar para onde ele foi', 'Ninguém sabe', `${c.p.a.nome} apontou para cima. Depois para baixo. Depois disse que ia perguntar em casa.`, () => { cognicao(c, 1); prox(c, 'a', 4); }]], c => emCasa(c)),
  S('apelido', [7, 11], 'O apelido', A, c => `Inventaram um apelido para você na hora do recreio. ${c.p.a.nome} riu antes de perceber que era seu.`, c => [
    ['a', 'Rir e adotar', 'Perde a graça para quem inventou', 'Você assinou a prova com ele. A professora corrigiu a prova e não corrigiu o nome.', () => { feliz(c, 2); prox(c, 'a', 3); }, 'Adotou o apelido que inventaram para ofender. Em duas semanas, pararam.'],
    ['b', `Pedir a ${c.p.a.nome} que não use`, 'É um teste para a amizade', `${c.p.a.nome} nunca mais disse, e corrigia quem dizia. Com o cotovelo.`, () => prox(c, 'a', 9)],
    ['c', 'Inventar um pior para quem começou', 'A guerra dura até as férias', 'O seu era melhor, e pegou. Você se sentiu bem até quarta-feira.', () => { estresse(c, 4); feliz(c, 1); }]], naEscola),
  S('cabana', [6, 9], 'A cabana da sala', { ...G, ...I }, c => `Chove há três dias. ${c.p.i.nome} juntou todos os lençóis da casa e quer construir uma cabana que vá da sala até a cozinha.`, c => [
    ['a', 'Construir a maior possível', 'Vão ficar sem lençol', `${c.p.g.nome} chegou, olhou, abaixou-se e entrou. O jantar foi servido lá dentro, de joelhos.`, () => { feliz(c, 6); prox(c, 'i', 7); prox(c, 'g', 3); }, `Jantou com a família dentro de uma cabana de lençol, num dia de chuva, com ${c.p.i.nome} de porteiro.`],
    ['b', 'Fazer uma só para você', 'Sossego; alguém fica de fora', `${c.p.i.nome} construiu outra ao lado, melhor, e pôs uma placa: "visitas, só com biscoito".`, () => { feliz(c, 2); tensao(c, 'i', 5); }],
    ['c', 'Ser o teto, de braços abertos', 'Cansa muito', 'Você aguentou onze minutos. A cabana caiu junto com você, rindo.', () => { feliz(c, 4); forma(c, 1); prox(c, 'i', 4); }]]),
  S('receita', [6, 10], 'A panela da avó', V, c => `${c.p.v.nome} deixa você mexer a panela. "Até soltar do fundo", e saiu para atender a porta. Já faz dez minutos.`, c => [
    ['a', 'Mexer sem parar', 'O braço vai doer', `${c.p.v.nome} voltou, passou o dedo e não disse nada. Pôs mais um pouco no seu prato do que no dos outros.`, () => { prox(c, 'v', 8); feliz(c, 3); }, `Aprendeu com ${c.p.v.nome} a mexer a panela até soltar do fundo.`],
    ['b', 'Provar para conferir', 'Repetidas vezes', 'Quando ela voltou, havia metade. Você estava com muita sede e disse que tinha evaporado.', () => { feliz(c, 5); prox(c, 'v', 3); }],
    ['c', 'Ir ver quem está na porta', 'A panela fica sozinha', 'Grudou. Ela raspou o queimado e disse que essa parte também tinha nome. Você nunca soube se era verdade.', () => prox(c, 'v', 4)]]),
  S('maquete', [7, 10], 'O planeta que falta', G, () => 'Na maquete do sistema solar, você esqueceu um planeta. A apresentação é daqui a dez minutos.', c => [
    ['a', 'Pôr uma azeitona', 'Alguém pode notar', 'A azeitona ganhou o prêmio de textura. Alguém a comeu antes da entrega.', () => { feliz(c, 5); cognicao(c, 1); }, 'Apresentou um sistema solar em que Netuno era uma azeitona.'],
    ['b', 'Dizer que ele está atrás do Sol', 'Precisa de cara séria', 'A professora disse que era possível. Perguntou por quanto tempo. Você disse "até terça".', () => { feliz(c, 4); cognicao(c, 1); }],
    ['c', 'Contar que esqueceu', 'A nota cai um pouco', 'Ela deu a nota pelos sete e um ponto pela conta certa.', () => { if (c.v.educacao.basica) c.v.educacao.basica.desempenho = Math.max(5, c.v.educacao.basica.desempenho - 1); estresse(c, -2); }]], naEscola),
  S('perdeu_jogo', [7, 12], 'O jogo da rua', A, c => `Falta um para completar o time. ${c.p.a.nome} aponta para você. Você nunca jogou no gol.`, c => [
    ['a', 'Ir para o gol', 'Vão chutar em você', 'Tomou nove. Defendeu uma, com a cara, e é dessa que falam até hoje.', () => { forma(c, 2); prox(c, 'a', 6); feliz(c, 2); }, 'Defendeu um gol com a cara, na rua. Dos outros nove ninguém lembra.'],
    ['b', 'Ser juiz', 'Ninguém agradece', 'Você apitou com os dedos. Na dúvida, dava falta para os dois lados. Pediram que voltasse.', () => prox(c, 'a', 4)],
    ['c', 'Narrar o jogo do muro', 'Todos passam a jogar melhor', 'Quando você dizia que o lance era bonito, eles tentavam de novo para ouvir outra vez.', () => { feliz(c, 5); prox(c, 'a', 5); }, 'Narrou um jogo inteiro da rua, em cima do muro, até escurecer.']]),
  S('luto_peixe', [5, 9], 'O peixe', G, c => `O peixe do aquário está de barriga para cima. ${c.p.g.nome} diz que ele está descansando, e olha para a porta da rua.`, c => [
    ['a', 'Dizer que você sabe', 'A conversa vai ser de verdade', `${c.p.g.nome} sentou no chão com você. Falaram do peixe e, depois, de uma pessoa de quem você só conhecia a fotografia.`, () => { prox(c, 'g', 8); feliz(c, -2); }, `Teve com ${c.p.g.nome} a primeira conversa sobre a morte, por causa de um peixe.`],
    ['b', 'Fingir que acreditou', 'Um peixe novo vai aparecer', 'No dia seguinte, ele estava ótimo e tinha mudado de cor. Você elogiou a recuperação.', () => { prox(c, 'g', 4); feliz(c, 2); }],
    ['c', 'Pôr um cobertor no aquário', 'Ele descansa melhor', 'O guardanapo ficou boiando. Por uma semana, ninguém fez barulho perto da estante.', () => feliz(c, 1)]]),
  S('ganhou_rifa', [6, 11], 'O número sorteado', G, () => 'Você comprou um número na rifa da escola e ganhou. O prêmio é uma galinha viva.', c => [
    ['a', 'Levar para casa no colo', 'Alguém vai abrir a porta', `${c.p.g.nome} abriu, fechou e abriu de novo. Ela se chama Rifa e bota dia sim, dia não.`, () => { feliz(c, 6); tensao(c, 'g', 3); }, 'Ganhou uma galinha na rifa da escola. Ela se chamou Rifa.'],
    ['b', 'Vender à merendeira', 'Entra um dinheirinho', 'Você vendeu com uma condição, por escrito: não pode virar almoço. Ela assinou.', () => { dinheiro(c, local(c, 25)); feliz(c, 3); }],
    ['c', 'Pedir o segundo prêmio', 'Ninguém tinha pensado nisso', 'O segundo prêmio era um jogo de copos. O menino dos copos saiu com a galinha, mais feliz do que você.', () => feliz(c, 1)]], naEscola),

  /* ------------------------------------------------------------ 9 a 12 */
  S('segredo_adulto', [9, 12], 'A conversa atrás da porta', G, c => `${c.p.g.nome} está falando baixo na cozinha. Você ouviu o seu nome e a palavra "ainda".`, c => [
    ['a', 'Entrar e perguntar', 'Você fica sabendo', `Era sobre o presente do seu aniversário, que ainda não tinha chegado. ${c.p.g.nome} ficou com pena do segredo. Você também.`, () => { prox(c, 'g', 4); estresse(c, -2); }],
    ['b', 'Continuar ouvindo', 'Você ouve pela metade', 'Você ouviu "ainda", "caro" e "deixa". Passou a semana montando uma frase com isso, e nenhuma era boa.', () => { estresse(c, 6); cognicao(c, 1); }],
    ['c', 'Fazer barulho no corredor', 'Eles mudam de assunto', 'O assunto virou o tempo. Os dois falaram do tempo por dez minutos, com muito interesse.', () => feliz(c, 2)]]),
  S('livro_proibido', [9, 12], 'A última prateleira', G, () => 'Na última prateleira há um livro virado ao contrário, com a lombada para dentro. Alguém não quer que ele seja visto.', c => [
    ['a', 'Subir na cadeira e ler', 'Você vai entender metade', 'Tinha um capítulo inteiro sem diálogo. Você leu duas vezes e pôs de volta, ao contrário, um dedo mais para a esquerda.', () => { cognicao(c, 2); estresse(c, 2); }, 'Leu escondido o livro da última prateleira. Entendeu metade, e a outra metade aos vinte e cinco.'],
    ['b', `Perguntar a ${c.p.g.nome} o que é`, 'Vem uma resposta de adulto', `"Quando você for maior." ${c.p.g.nome} mudou o livro de prateleira. A outra era mais baixa.`, () => prox(c, 'g', 3)],
    ['c', 'Virar o livro para a frente', 'Uma mensagem', 'No dia seguinte, estava ao contrário de novo. Você virou outra vez. Durou um mês, e ninguém disse uma palavra.', () => feliz(c, 4)]]),
  S('dinheiro_lanche', [9, 12], 'O lanche de alguém', A, c => `${c.p.a.nome} diz que não está com fome no recreio. É a terceira vez nesta semana.`, c => [
    ['a', 'Trazer dois lanches amanhã', 'Sem comentar nada', `Você disse que tinham feito a mais. ${c.p.a.nome} disse que ia comer para ajudar. Ficou assim até o fim do ano.`, () => { prox(c, 'a', 12); feliz(c, 3); }, `Levou lanche em dobro para ${c.p.a.nome} por meses. Os dois diziam que era engano.`],
    ['b', 'Contar à professora', 'Alguém grande cuida', 'Na semana seguinte, a escola passou a servir café para todo mundo, antes da aula. Ninguém disse por quê.', () => prox(c, 'a', 5)],
    ['c', 'Dividir o seu ao meio', 'Você também fica com fome', `Metade para cada um. ${c.p.a.nome} media com o dedo, para ficar justo.`, () => prox(c, 'a', 9)]], naEscola),
  S('carta_errada', [9, 12], 'A carta', A, c => `Alguém pôs uma carta de amor na sua mochila. Está assinada "você sabe quem". Você não sabe. ${c.p.a.nome} jura que também não.`, c => [
    ['a', 'Comparar a letra com a de todo mundo', 'Um trabalho de detetive', 'A letra era da professora de artes, e a carta, da mochila ao lado. Você devolveu e pediu desculpas às duas.', () => { cognicao(c, 1); feliz(c, 3); }],
    ['b', 'Responder no quadro, antes da aula: "quem?"', 'A sala inteira vai ler', 'Apareceram quatro respostas, com quatro letras. Uma delas era a do zelador.', () => { feliz(c, 5); prox(c, 'a', 3); }, 'Escreveu "quem?" no quadro, por causa de uma carta de amor. Teve quatro respostas.'],
    ['c', 'Guardar sem contar', 'Fica o mistério', 'Você ainda tem a carta. A tinta desbotou, e o "você sabe quem" ficou por último.', () => feliz(c, 3)]], naEscola),
  S('banho_rio', [8, 12], 'O pulo', A, c => `Todo mundo já pulou da pedra na água. Falta você. ${c.p.a.nome} grita lá de baixo que nem é tão alto.`, c => [
    ['a', 'Pular', 'Um segundo de medo', 'Você gritou o nome errado no meio do caminho. Subiu e pulou mais seis vezes.', () => { feliz(c, 6); forma(c, 1); prox(c, 'a', 4); }, 'Pulou da pedra mais alta. Na primeira vez, de olho fechado.'],
    ['b', 'Descer pelo caminho', 'Alguém vai rir', `Riram. ${c.p.a.nome} subiu e desceu pelo caminho com você. Tinha pulado chorando.`, () => { prox(c, 'a', 9); estresse(c, 2); }],
    ['c', 'Mergulhar da pedra de baixo', 'Metade da altura, metade do medo', 'Da pedra de baixo, a água também molha. Você descobriu isso antes de todo mundo.', () => feliz(c, 3)]]),
  S('heranca_roupa', [8, 12], 'O casaco', { ...I, ...G }, c => `O casaco que era de ${c.p.i.nome} agora é seu. No bolso há um bilhete que não é para você.`, c => [
    ['a', `Devolver a ${c.p.i.nome} sem ler`, 'Vale mais do que parece', `${c.p.i.nome} ficou da cor do casaco. Desde então, bate na porta antes de entrar no seu quarto.`, () => prox(c, 'i', 9)],
    ['b', 'Ler e pôr de volta', 'Você passa a saber', 'Eram três linhas e um coração riscado. Você nunca contou, e às vezes tem vontade de perguntar como acabou.', () => { prox(c, 'i', 2); estresse(c, 2); }, `Achou um bilhete no casaco que era de ${c.p.i.nome} e nunca contou.`],
    ['c', 'Ler em voz alta no jantar', 'A noite vai ser longa', `${c.p.i.nome} não falou com você por oito dias. O bilhete era de alguém que ${ela(c.p.g)} conhecia.`, () => { tensao(c, 'i', 22); prox(c, 'i', -8); }]], c => emCasa(c) && idadePessoa(c.v, c.p.i) > c.idade + 1),
  S('trabalho_pais', [8, 12], 'Um dia no trabalho', G, c => `Não havia com quem deixar você. ${c.p.g.nome} levou você ao trabalho e pediu uma coisa só: não mexer em nada.`, c => [
    ['a', 'Sentar e observar', 'Você vê uma pessoa diferente', `Ali, ${c.p.g.nome} ria de outro jeito e tinha um apelido. Você guardou o apelido.`, () => { prox(c, 'g', 8); cognicao(c, 1); }, `Passou um dia no trabalho de ${c.p.g.nome} e descobriu que lá ${ela(c.p.g)} tinha um apelido.`],
    ['b', 'Ajudar no que der', 'Uma hora de trabalho de verdade', 'Deram a você uma pilha de papel para carimbar. Você carimbou a pilha, a mesa e a mão.', () => { feliz(c, 4); prox(c, 'g', 4); }],
    ['c', 'Mexer numa coisa só', 'Era a coisa errada', 'Tocou um alarme. Quarenta pessoas saíram para a calçada, e você saiu na frente, com cara de quem não sabe.', () => { estresse(c, 5); tensao(c, 'g', 8); feliz(c, 2); }, `Tocou o alarme no trabalho de ${c.p.g.nome} e pôs quarenta pessoas na calçada.`]]),
  S('mapa', [8, 11], 'O mapa', A, c => `${c.p.a.nome} desenhou um mapa do tesouro. O X fica no quintal do vizinho bravo.`, c => [
    ['a', 'Ir de noite, com lanterna', 'Perigo de cachorro', 'O vizinho abriu a janela, viu duas crianças cavando e disse: "Mais para a esquerda". Havia uma colher de prata.', () => { feliz(c, 6); prox(c, 'a', 8); }, `Cavou o quintal do vizinho bravo com ${c.p.a.nome}, de noite. Ele indicou o lugar.`],
    ['b', 'Bater na porta e pedir licença', 'Ninguém nunca tentou', 'Ele deu a pá. Contou que tinha enterrado ali um cachorro, em outro tempo, e que preferia que cavassem do outro lado.', () => { prox(c, 'a', 4); cognicao(c, 1); }],
    ['c', 'Mudar o X de lugar', 'O tesouro vai para o seu quintal', `${c.p.a.nome} achou justo. Enterraram um tesouro lá: três moedas e uma carta para quem achasse. Continua lá.`, () => prox(c, 'a', 6)]]),
  S('pergunta_dificil', [6, 10], 'A pergunta', G, c => `No ônibus cheio, em voz alta, você perguntou a ${c.p.g.nome} por que o homem da frente não tem cabelo.`, c => [
    ['a', 'Esperar a resposta', 'O ônibus também espera', 'O homem se virou e disse que tinha emprestado. Você quis saber para quem, e ele apontou para um senhor barbudo.', () => { feliz(c, 4); prox(c, 'g', 2); }],
    ['b', 'Dizer que ficou bonito', 'Alguém vai sorrir', 'Ele abaixou a cabeça para você ver de perto. Era quente e lisa. Você contou isso na escola.', () => feliz(c, 5), 'Passou a mão na careca de um desconhecido no ônibus, com autorização.'],
    ['c', 'Cochichar um pedido de desculpas', 'Tarde demais, mas vale', `${c.p.g.nome} apertou a sua mão e desceu um ponto antes. Vocês foram andando, rindo baixo.`, () => prox(c, 'g', 5)]]),
  S('noite_fora', [7, 10], 'Dormir na casa dos outros', AG, c => `É a primeira noite na casa de ${c.p.a.nome}. Às onze, o teto de lá ficou muito diferente do seu.`, c => [
    ['a', 'Pedir para voltar', 'Alguém vem buscar', `${c.p.g.nome} chegou de pijama por baixo do casaco. No caminho, disse que também tinha voltado, da primeira vez.`, () => { prox(c, 'g', 7); estresse(c, -2); }],
    ['b', `Acordar ${c.p.a.nome}`, 'A noite fica mais curta', `${c.p.a.nome} acendeu a luz do corredor e contou o nome de cada barulho da casa. Eram sete.`, () => { prox(c, 'a', 10); feliz(c, 3); }, `Dormiu fora pela primeira vez, na casa de ${c.p.a.nome}, que explicou cada barulho.`],
    ['c', 'Ficar de olho aberto até clarear', 'Você consegue', 'De manhã disseram que você tinha dormido como uma pedra. Você não desmentiu.', () => { estresse(c, 3); feliz(c, 2); }]]),
  S('quem_paga', [9, 12], 'A vidraça', A, c => `A bola que você chutou atravessou a vidraça da farmácia. ${c.p.a.nome} já está na esquina. Você ainda não saiu do lugar.`, c => [
    ['a', 'Entrar e dizer que foi você', 'Vai custar algumas tardes', 'O farmacêutico deu a você uma vassoura e quatro sábados. No último, deu também um pacote de bala de hortelã.', () => { estresse(c, 2); feliz(c, 2); }, 'Quebrou a vidraça da farmácia e pagou com quatro sábados de vassoura.'],
    ['b', 'Correr', 'O coração vai junto', `Vocês só pararam no rio. ${c.p.a.nome} disse que ninguém tinha visto. A bola, com o seu nome, tinha ficado lá dentro.`, () => { prox(c, 'a', 5); estresse(c, 7); }],
    ['c', 'Pedir a bola de volta', 'É preciso coragem, ou outra coisa', 'O farmacêutico ficou tão surpreso que devolveu. Mandou a conta depois, com o seu nome certo, copiado da bola.', () => { feliz(c, 3); tensao(c, 'a', 2); }]]),
  S('album_familia', [6, 11], 'A fotografia', V, c => `${c.p.v.nome} mostrou uma fotografia velha: uma criança igualzinha a você, de roupa engraçada.`, c => [
    ['a', 'Perguntar quem é', 'A história é comprida', `Era ${c.p.v.nome}. Naquele dia, tinha fugido da escola para ver um avião. Você nunca mais viu ${flex(c.p.v.genero, 'o avô', 'a avó', 'avô')} do mesmo jeito.`, () => { prox(c, 'v', 10); feliz(c, 3); }, `Descobriu numa fotografia que ${c.p.v.nome} tinha sido criança, e igual a você.`],
    ['b', 'Fazer a mesma pose', 'Alguém vai rir', `${c.p.v.nome} ajeitou o seu braço, depois o queixo, depois foi buscar um lenço.`, () => prox(c, 'v', 8)],
    ['c', 'Pedir a foto para você', 'Fica na sua gaveta', 'Está lá até hoje, entre um canhoto de cinema e um botão.', () => prox(c, 'v', 5)]]),
  S('mudo', [8, 12], 'O dia sem falar', { ...G }, () => 'Você apostou com a turma que passa um dia inteiro sem falar. São sete e dez da manhã, e já perguntaram as horas.', c => [
    ['a', 'Aguentar até a noite', 'Vai ser um dia estranho', `Você ouviu mais naquele dia do que no mês inteiro. No jantar, ${c.p.g.nome} contou uma coisa que nunca contava, porque ninguém interrompeu.`, () => { prox(c, 'g', 6); cognicao(c, 1); }, 'Passou um dia inteiro sem falar por causa de uma aposta, e ouviu o que não esperava.'],
    ['b', 'Escrever tudo em papel', 'Vale, segundo você', 'Foram quarenta e um bilhetes. O melhor dizia apenas: "não precisa gritar".', () => feliz(c, 5)],
    ['c', 'Perder às oito e quinze', 'Foi por uma boa causa', 'Uma vespa pousou na sua mão. A palavra que saiu custou a aposta e o recreio.', () => { estresse(c, 2); feliz(c, 3); }]], naEscola),
  S('caixa_mudanca', [5, 9], 'A caixa grande', { ...A }, c => `Chegou uma geladeira na casa ao lado. A geladeira é deles. A caixa, ${c.p.a.nome} conseguiu para vocês.`, c => [
    ['a', 'Fazer um navio', 'Precisa de tripulação', `Navegaram a calçada inteira. ${c.p.a.nome} avistou terra e era o carteiro.`, () => { feliz(c, 5); prox(c, 'a', 6); }, `Navegou a calçada num navio de caixa de geladeira, com ${c.p.a.nome}.`],
    ['b', 'Fazer uma casa com porta', 'Todo mundo vai querer entrar', 'Cobraram entrada: uma pedra bonita. No fim do dia, tinham trinta e duas pedras e nenhuma parede.', () => { feliz(c, 4); prox(c, 'a', 5); }],
    ['c', 'Descer a ladeira dentro dela', 'Uma vez só', 'Foi a melhor meia hora da infância, e durou nove segundos. O joelho tem a marca.', () => { feliz(c, 7); forma(c, -1); }, 'Desceu a ladeira dentro de uma caixa de geladeira. O joelho tem a marca.']], comGeladeira)
];
