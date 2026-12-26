/**
 * VIDA 71 · o filho que foi: as notícias que chegam. Cada uma mostra o que aparece na carta, no telefone ou na tela; o que
 * está errado, quem repara é você. Só vem o que cabe neste filho, neste destino e nesta casa.
 */
import type { Pessoa, Vida } from '../../tipos';
import type { Destino71 } from './destinos71';
import type { PessoaDita71 } from './jovemBase71';
import type { Caso71 } from '../retrato71';

export interface CtxFilho71 {
  v: Vida; f: PessoaDita71; d: Destino71; onde: string; meio: 'carta' | 'telefone' | 'video'; n: number;
  /** Quem recebe lá (os nomes da casa) e quem está aqui. */
  la: [string, string, string]; irmaos: PessoaDita71[]; velho?: PessoaDita71; bicho?: Pessoa; outro?: PessoaDita71; parceiro?: PessoaDita71;
  t: Pessoa['temperamento']; paga: string;
}
export interface OpFilho71 { id: string; r: string; sobre: string; /** O laço, o quanto isso ajuda o ano dele, e o que custa (base). */ laco: number; soma: number; custo?: number; t: string; volta?: true }
export interface Contato71 extends Caso71<CtxFilho71> { t: (c: CtxFilho71) => string; p: (c: CtxFilho71) => string; /** O que dá para reparar. */ sinais: (c: CtxFilho71) => string[]; ops: (c: CtxFilho71) => OpFilho71[] }
const o = (id: string, r: string, sobre: string, laco: number, soma: number, t: string, x: Partial<OpFilho71> = {}): OpFilho71 => ({ id, r, sobre, laco, soma, t, ...x });
const m3 = (c: CtxFilho71, carta: string, telefone: string, video: string) => ({ carta, telefone, video }[c.meio]);

export const CONTATOS71: Contato71[] = [
  { id: 'casaco', peso: 2, quando: c => !!c.d.frio, t: () => 'O casaco é de outra pessoa', p: c => m3(c, `Veio uma foto na carta: ${c.f.n} na neve, rindo, de casaco cinza. ${c.f.Ele} saiu daqui com um azul.`, `${c.f.n} disse que está tudo ótimo e tossiu quatro vezes.`, `${c.f.n} atendeu de casaco cinza, dentro de casa. Saiu daqui com um azul.`), sinais: c => [m3(c, 'As mangas passam dos dedos', 'A tosse é funda', 'As mangas passam dos dedos'), 'Diz que não precisa de nada, duas vezes'], ops: c => [
    o('perguntar', 'Perguntar pelo casaco azul', 'Pode ser vergonha', 6, 2, `O azul encolheu na lavagem. O cinza é de ${c.la[0]}. ${c.f.n} não contou para você não gastar.`),
    o('mandar', 'Mandar outro pelo correio', 'Chega em três semanas', 5, 2, 'Você pôs meias dentro dos bolsos, e um bilhete dentro das meias.', { custo: 320 }),
    o('deixar', 'Não comentar', `${c.f.Ele} se vira`, -1, 1, `${c.f.n} passou o inverno no casaco cinza. Na volta, trouxe o casaco.`)] },
  { id: 'bicho', peso: 3, quando: c => !!c.bicho, t: c => `${c.f.n} quer ver ${c.bicho!.nome}`, p: c => `Antes de perguntar de você, perguntou de ${c.bicho!.nome}. ${c.bicho!.nome} dorme há semanas na porta do quarto vazio.`, sinais: () => ['Perguntou duas vezes se está comendo', 'Falou o apelido, e não o nome'], ops: c => [
    o('mostrar', m3(c, 'Mandar um tufo de pelo no envelope', `Pôr ${c.bicho!.nome} no telefone`, `Levar a tela até ${c.bicho!.nome}`), 'Uma notícia direta', 7, 3, m3(c, 'A resposta chegou com o tufo colado num caderno, e a data.', `${c.bicho!.nome} ouviu a voz, olhou atrás do aparelho e foi buscar um chinelo.`, `${c.bicho!.nome} ouviu a voz, olhou atrás da tela e foi buscar um chinelo.`)),
    o('verdade', 'Contar da porta do quarto', 'Vai doer um pouco', 5, 0, c.meio === 'carta' ? 'A resposta só tinha uma linha sobre isso: "deixa a porta aberta".' : `${c.f.n} ficou quiet${c.f.o}. Depois pediu para deixar a porta aberta.`),
    o('bem', 'Dizer que nem percebeu', 'Para não dar saudade', -3, 1, c.meio === 'carta' ? `Na carta seguinte, ${c.f.n} não perguntou mais.` : `${c.f.n} disse "ah, que bom", com uma voz de quem queria o contrário.`)] },
  { id: 'avo', peso: 4, quando: c => !!c.velho, t: c => `Contar de ${c.velho!.n}?`, p: c => `${c.velho!.n} passou dois dias no hospital. Já voltou para casa. ${c.f.n} perguntou, no fim ${c.meio === 'carta' ? 'da carta' : 'da conversa'}, se estava todo mundo bem.`, sinais: c => ['Perguntou depois de já ter se despedido', c.meio === 'carta' ? 'Sublinhou a pergunta' : 'Esperou a resposta'], ops: c => [
    o('contar', 'Contar tudo, com o que o médico disse', `${c.f.Ele} pode querer voltar`, 8, 1, c.meio === 'carta' ? `A resposta veio endereçada a ${c.velho!.n}: três páginas sobre feijão, e uma mancha no meio.` : `${c.f.n} chorou e pediu para falar com ${c.velho!.n}. Falaram de feijão durante vinte minutos.`),
    o('esperar', 'Dizer que está tudo bem e contar na volta', 'Poupa agora, custa depois', -6, 2, `Um primo contou primeiro. ${c.f.n} ficou três semanas respondendo com uma palavra só.`),
    o('velho', `Deixar ${c.velho!.n} contar`, 'Do jeito de quem viveu', 6, 3, `${c.velho!.n} contou como aventura, com enfermeira bonita e gelatina roubada.`)] },
  { id: 'irmao', peso: 3, quando: c => c.irmaos.length > 0, t: c => `${c.f.n} ${c.meio === 'carta' ? 'escreveu para' : 'quer falar com'} ${c.irmaos[0].n}`, p: c => c.meio === 'carta' ? `Para você, meia página. Para ${c.irmaos[0].n}, um envelope separado, grosso, fechado com cera de vela. ${c.irmaos[0].n} levou para o quarto e trancou a porta.` : `Com você, foram duas frases. Com ${c.irmaos[0].n}, faz quarenta minutos, de porta fechada.`, sinais: c => [`${c.irmaos[0].n} saiu do quarto olhando para o chão`, c.meio === 'carta' ? 'Riu no começo. No fim, não' : 'Riram no começo. No fim, não'], ops: c => [
    o('deixar', `Não perguntar nada a ${c.irmaos[0].n}`, 'Entre os dois', 5, 3, `À noite, ${c.irmaos[0].n} disse sozinh${c.irmaos[0].o}: "está com saudade, mas não é para eu contar".`),
    o('apertar', `Perguntar a ${c.irmaos[0].n} o que foi`, 'Você vai saber hoje', -4, 0, `${c.irmaos[0].n} contou. ${c.f.n} soube que ${c.irmaos[0].ele} contou antes do jantar.`),
    o('bilhete', `Escrever a ${c.f.n}: "não precisa me contar"`, 'Abre uma porta sem empurrar', 7, 2, `A resposta veio dois dias depois, comprida, começando com "então".`)] },
  { id: 'quieto', peso: 2, quando: c => c.t.extroversao < -0.1, t: c => m3(c, 'A carta tem quatro linhas', `${c.f.n} respondeu "tudo bem"`, `${c.f.n} respondeu "tudo bem"`), p: c => `Escola: normal. Casa: boa. Comida: boa. ${c.f.n} sempre falou pouco, mas nunca foi tão pouco assim.`, sinais: c => [m3(c, 'A última palavra foi riscada, e dá para ler "volto"', 'Depois de cada resposta, uma respiração', 'Olha para um canto antes de responder'), `Não falou o nome de nenhum colega em ${c.onde}`], ops: c => [
    o('esperar', m3(c, 'Escrever contando uma bobagem da casa', 'Ficar na linha sem dizer nada', 'Ficar na tela sem dizer nada'), `${c.f.Ele} fala quando ninguém pergunta`, 8, 3, `Demorou. Aí ${c.f.n} contou que almoça na biblioteca. Vocês combinaram de ${c.f.ele} sentar uma vez, uma só, em outra mesa.`),
    o('escola', 'Escrever para a escola de lá', 'Rápido, e ele vai saber'.replace('ele', c.f.ele), -5, 2, `A escola arrumou um "colega de boas-vindas". ${c.f.n} achou o fim do mundo. O colega era ótimo.`),
    o('normal', 'Dizer que bom', 'Foi o que ele disse'.replace('ele', c.f.ele), -4, -2, `${c.f.n} disse "é". Demorou até a próxima notícia.`)] },
  { id: 'sumiu', peso: 2, quando: c => c.t.extroversao > 0.1, t: c => `Três semanas sem notícia de ${c.f.n}`, p: () => `A última foi animada: teatro, um time, um lago, onze nomes novos. Depois, nada.`, sinais: c => [`Dos onze nomes, ${c.f.n} explicou três`, 'O silêncio começou num fim de semana'], ops: c => [
    o('familia', `Falar com ${c.la[0]}`, 'Quem mora junto sabe', 2, 2, `${c.la[0]} riu: ${c.f.n} está ótim${c.f.o}, só não para em casa. ${c.meio === 'carta' ? 'No correio seguinte vieram duas cartas no mesmo envelope.' : 'Ligaram os dois juntos no dia seguinte.'}`),
    o('cobrar', 'Cobrar: domingo é dia de dar notícia', 'Regra é regra', -3, 1, `${c.f.n} passou a dar notícia todo domingo, pontual, com a animação de quem paga uma conta.`),
    o('esperar', 'Esperar', 'Sumir pode ser bom sinal', 4, 3, `Veio na quarta semana, sem fôlego, começando pelo meio. Você não falou do silêncio. ${c.f.Ele} falou.`)] },
  { id: 'lingua', quando: c => c.d.lingua !== undefined && c.n >= 1, t: c => `${c.f.n} esqueceu uma palavra`, p: c => c.meio === 'carta' ? `No meio de uma frase, há uma palavra em ${c.d.lingua}, com um ponto de interrogação ao lado. Era "colher".` : `No meio de uma frase, ${c.f.ele} parou, procurou e disse em ${c.d.lingua}. Era a palavra "colher".`, sinais: c => c.meio === 'carta' ? ['Tentou apagar e desistiu', 'A letra mudou: está mais redonda'] : ['Ficou com vergonha', 'O sotaque mudou nas perguntas'], ops: c => [
    o('aprender', 'Pedir para ensinar essa', 'Agora são dois que sabem', 7, 3, c.meio === 'carta' ? `Você usou a palavra na carta seguinte, no lugar errado. ${c.f.n} devolveu a frase corrigida em vermelho, com um desenho.` : `Você pronunciou tão mal que ${c.f.n} chorou de rir e pediu bis.`),
    o('corrigir', 'Dizer a palavra certa', 'Para não perder a língua', 1, 1, c.meio === 'carta' ? `Na carta seguinte, "colher" apareceu três vezes, sublinhada, sem nenhuma necessidade.` : `${c.f.n} repetiu "colher" três vezes, devagar, como quem pega uma coisa emprestada.`),
    o('brincar', 'Fazer drama: "perdi a minha criança"', 'Você está meio falando sério', 3, 0, `${c.f.n} respondeu tudo em ${c.d.lingua} até o fim, por vingança.`)] },
  { id: 'quer_voltar', peso: 3, quando: c => c.t.estabilidade < 0.1 && c.n <= 1, t: c => `${c.f.n} quer voltar`, p: c => m3(c, 'A carta foi escrita em dois dias: a letra da primeira página é uma, a da segunda é outra. As duas pedem para voltar.', 'Eram onze da noite lá. Pediu para voltar baixinho, para não acordar a casa.', 'Eram onze da noite lá. Pediu para voltar baixinho, com a luz apagada e só o rosto aceso.'), sinais: c => [`Não reclamou de ${c.la[0]} nem da escola`, 'Falou do travesseiro daqui'], ops: c => [
    o('data', 'Combinar: mais trinta dias, e aí ele decide'.replace('ele', c.f.ele), 'A porta fica aberta', 8, 4, `No vigésimo dia, ${c.f.n} pediu desculpa: tinha um jogo no trigésimo primeiro, e precisava ficar.`),
    o('trazer', 'Trazer para casa agora', 'O ano acaba aqui', 5, -4, `Você esperou no desembarque com o travesseiro na mão. ${c.f.n} dormiu dezesseis horas.`, { volta: true }),
    o('aguenta', 'Dizer que passa', 'Costuma passar', -7, 1, `Passou. ${c.f.n} aprendeu a não contar da próxima vez.`)] },
  { id: 'nome', quando: c => c.n >= 1, t: () => 'O mesmo nome, seis vezes', p: c => `${c.d.x === 'feminino' ? 'Uma amiga' : 'Um amigo'} ajudou com a lição, ${c.d.x === 'feminino' ? 'a mesma amiga' : 'o mesmo amigo'} estava no ônibus, no jogo e na chuva. ${c.f.n} disse o nome seis vezes e não disse mais nada.`, sinais: c => ['Mudou de assunto depressa demais', m3(c, 'Rasurou o nome uma vez', 'Riu antes de dizer o nome', 'Penteou o cabelo antes de falar com você')], ops: c => [
    o('sorrir', 'Contar que você reparou', 'Com jeito', 4, 1, c.meio === 'video' ? `${c.f.n} ficou vermelh${c.f.o}, negou e contou tudo, nessa ordem.` : `${c.f.n} negou, disse que não era nada disso e contou tudo, nessa ordem.`),
    o('calar', 'Só perguntar como é a chuva lá', `Deixar ${c.f.ele} chegar`, 7, 3, `Na semana seguinte, ${c.f.n} começou: "sabe a pessoa da chuva?"`),
    o('conselho', 'Dar um conselho de vinte minutos', 'Você tem experiência', -3, 0, `${c.f.n} ouviu tudo. No minuto dezoito, a ligação caiu, por acaso.`.replace('a ligação caiu', c.meio === 'carta' ? 'a sua letra já não cabia no papel' : 'a ligação caiu'))] },
  { id: 'receita', quando: () => true, t: c => `${c.f.n} vai cozinhar para eles`, p: c => `Domingo é a vez ${c.f.dele}. Quer fazer o prato que você faz quando chove e não sabe nem por onde começa.`, sinais: c => [`Contou a ${c.la[1]} que você cozinha bem`, 'Nunca tinha perguntado como se faz'], ops: c => [
    o('ditar', c.meio === 'carta' ? 'Escrever a receita passo a passo' : 'Ditar a receita passo a passo', c.meio === 'carta' ? 'Com o desenho da panela' : 'Com o fogo aceso dos dois lados', 9, 3, `Queimou embaixo, como o seu. ${c.la[1]} repetiu e quis saber o segredo. O segredo é queimar embaixo.`),
    o('facil', 'Sugerir uma mais fácil', 'Chance menor de incêndio', 0, 1, `${c.f.n} fez ovo mexido. Comeram com educação.`),
    o('ingredientes', 'Mandar os ingredientes', 'O que não existe lá', 6, 3, 'Um pacote abriu no caminho. O carteiro perguntou o que era aquele cheiro, e por que não vendiam ali.', { custo: 180 })] },
  { id: 'separados', peso: 4, quando: c => !!c.outro, t: c => `${c.outro!.n} já sabia`, p: c => `${c.f.n} caiu da bicicleta na semana passada e levou três pontos. Contou primeiro para ${c.outro!.n}, e pediu para ${c.outro!.ele} contar a você.`, sinais: c => ['Disse que não queria preocupar você', `Tinha combinado a frase com ${c.outro!.n}`], ops: c => [
    o('juntos', `Falar com ${c.f.n} junto com ${c.outro!.n}`, c.meio === 'carta' ? 'Uma carta só, com duas letras' : 'Os dois na mesma conversa', 9, 3, c.meio === 'carta' ? `Fazia tempo que as duas letras não apareciam na mesma folha. ${c.f.n} respondeu aos dois, com um desenho dos pontos.` : `Fazia tempo que vocês três não ficavam na mesma conversa. ${c.f.n} mostrou os pontos com orgulho.`),
    o('sentido', 'Dizer que você queria ter sabido primeiro', 'É verdade', -3, 0, `${c.f.n} pediu desculpa por ter caído na ordem errada.`),
    o('ponto', 'Perguntar só dos pontos', 'O resto é de vocês, adultos', 6, 2, `Três, no cotovelo. ${c.f.n} respirou. Contou da próxima queda para os dois, ao mesmo tempo.`)] },
  { id: 'trabalho', peso: 2, quando: c => c.paga === 'metade' && c.n >= 1, t: c => `${c.f.n} arrumou um serviço`, p: c => `Aos sábados, ajuda uma vizinha de ${c.la[0]} com o jardim. Quer devolver a parte que você pagou. Já juntou o preço de uma ida ao cinema.`, sinais: () => ['Fez a conta numa folha: dá doze anos', 'As mãos têm terra'], ops: c => [
    o('aceitar', 'Aceitar a primeira parcela', 'Com recibo', 7, 3, `Você assinou o recibo. ${c.f.n} pendurou na parede de lá.`),
    o('gastar', 'Mandar gastar tudo com os amigos', 'É ano de lembrar, não de pagar', 6, 3, `Foram onze pessoas ao cinema. O filme era ruim. ${c.f.n} descreveu a noite em quatro páginas.`),
    o('parar', 'Pedir que pare e estude', 'Você mandou para estudar', -5, 1, `${c.f.n} parou. As notas ficaram iguais.`)] },
  { id: 'ficar', peso: 2, quando: c => c.n >= 2 && c.f.idade <= 17, t: c => `${c.f.n} perguntou se dá para ficar`, p: c => `Falta pouco. ${c.f.n} disse que ${c.la[0]} não se importa, que a escola aceita e que é "só uma pergunta".`, sinais: c => ['Ensaiou antes: usou "considerando"', c.meio === 'video' ? 'Não olhou para você na hora da palavra "casa"' : 'Trocou a palavra "casa" por "aí"'], ops: c => [
    o('entender', 'Perguntar do que vai sentir falta', 'Em vez de responder', 8, 3, `A lista tinha pessoas, um cachorro e um cheiro de manhã. No fim, ${c.f.n} disse: "é, eu volto. Mas dói." Você disse que era assim mesmo.`),
    o('nao', 'Dizer que a volta está marcada', 'Curto', -2, 1, `${c.f.n} disse que já sabia. Só queria que você soubesse que perguntou.`),
    o('ferias', 'Prometer uma visita nas férias, um dia', 'Sem data', 4, 2, `${c.f.n} pôs a promessa por escrito e fez você assinar.`)] }
];
const anoDaVolta = (c: CtxFilho71) => Math.floor(c.v.t / 12);
/** Como o ano ficou, para o filho e para vocês. */
export const VOLTA_FILHO71 = {
  bom: (c: CtxFilho71) => `${c.f.n} voltou de ${c.onde} mais alt${c.f.o}, com uma mala de presentes errados e uma palavra que não existe na sua língua para o que sentiu lá. Falou até as três da manhã.`,
  meio: (c: CtxFilho71) => `${c.f.n} voltou de ${c.onde}. Nos primeiros dias, tirava o sapato na porta e pedia licença para abrir ${anoDaVolta(c) < 1965 ? 'o armário' : 'a geladeira'}. Passou.`,
  ruim: (c: CtxFilho71) => `${c.f.n} voltou de ${c.onde} e disse que foi bom, no tom de quem entrega um boletim. O resto da história vai aparecer aos poucos, ou não.`
};
