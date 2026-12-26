/**
 * VIDA 71 · O DIA EM CENA: o que acontece no set, no estúdio ou no palco, com quem dirige e quem contracena.
 *   {d} quem dirige   {c} quem contracena   {n} a personagem   {o} o título
 * `g`: os jeitos de quem dirige que gostam desta escolha (os que não gostam estão em `ng`).
 */
import type { Tipo71 } from './papeis71';
export type Jeito71 = 'exato' | 'calado' | 'explosivo' | 'solto' | 'afetuoso' | 'ausente';
export const JEITOS71: Record<Jeito71, { nome: string; x: string }> = {
  exato: { nome: 'mede tudo', x: 'Quer a mão naquela altura, naquela sílaba. Repete até dar.' },
  calado: { nome: 'quase não fala', x: 'Olha, balança a cabeça e pede outra. Nunca diz por quê.' },
  explosivo: { nome: 'grita', x: 'Grita com todo mundo e manda flores no dia seguinte.' },
  solto: { nome: 'joga fora o roteiro', x: 'Chega de manhã com três páginas novas e nenhuma certeza.' },
  afetuoso: { nome: 'cuida do elenco', x: 'Sabe o nome dos filhos de cada um e não esquece nada do que ouviu.' },
  ausente: { nome: 'está em outro lugar', x: 'Atende o telefone no meio da cena. Quem dirige mesmo é a assistente.' }
};
export type Onde71 = 'palco' | 'set' | 'estudio';
export interface OpCena71 { r: string; de?: number; g?: readonly Jeito71[]; ng?: readonly Jeito71[]; /** Quanto depende de técnica: 0 qualquer um faz; 1 só quem sabe. */ dif?: number; crit: number; pub: number; ld?: number; lc?: number; cansa?: number; custo?: number; t: string; /** Quando não sai. */ f?: string }
export interface Cena71 { id: string; onde: readonly Onde71[]; de?: number; ate?: number; serve?: readonly Tipo71[]; min?: number; max?: number; protagonista?: true; laco?: 'bem' | 'mal'; peso?: number; t: string; x: string; ops: readonly OpCena71[] }
const C: Cena71[] = [];
export const CENAS71: readonly Cena71[] = C;

/* ---------------------------------------------------------------- no palco */
C.push(
  { id: 'branco', onde: ['palco'], t: 'O branco', x: 'Segundo ato. {c} disse a deixa. A sua fala não veio. Já se passaram três segundos, que no palco são um inverno.', ops: [
    { r: 'Atravessar o palco em silêncio, como se fosse marcado', dif: 0.5, g: ['calado', 'solto'], crit: 0.12, pub: 0.06, t: 'A fala voltou no quinto passo. {d} pediu para manter a travessia até o fim da temporada.', f: 'Você atravessou. A fala não. {c} disse a fala de {n} também, trocando de voz.' },
    { r: 'Inventar uma fala parecida', dif: 0.35, g: ['solto'], ng: ['exato'], crit: 0.02, pub: 0.08, lc: 2, t: 'Saiu melhor que a original. O autor estava na plateia e fingiu que era dele.', f: 'A fala inventada pertencia ao terceiro ato. A peça acabou vinte minutos mais cedo.' },
    { r: 'Olhar para {c} e esperar socorro', crit: -0.02, pub: 0.02, lc: 6, t: '{c} perguntou: "você ia me dizer uma coisa?". Ia. Depois, no camarim, vocês riram até faltar ar.' }] },
  { id: 'tosse', onde: ['palco'], t: 'A tosse da terceira fila', x: 'Uma pessoa tosse em todas as suas pausas. Todas. Com pontaria.', ops: [
    { r: 'Tirar as pausas', crit: -0.05, pub: 0.04, ng: ['calado', 'exato'], t: 'A peça encolheu oito minutos. A tosse foi para {c}.' },
    { r: 'Pôr a tosse na cena', dif: 0.45, crit: 0.06, pub: 0.14, g: ['solto'], t: '"Ele está pior", disse {n}, olhando para a terceira fila. A casa veio abaixo.', f: 'Você comentou a tosse. A pessoa se levantou e saiu, com a família: nove lugares.' },
    { r: 'Seguir como se não existisse', dif: 0.2, crit: 0.08, pub: 0, t: 'No fim, a pessoa da tosse esperou na porta. Queria dizer que não tossia assim desde criança, e que não conseguiu ir embora.' }] },
  { id: 'casa_vazia', onde: ['palco'], t: 'Onze pessoas', x: 'Chove. São onze na plateia e quatorze no elenco. {d} deixou a decisão com vocês.', ops: [
    { r: 'Fazer inteira, para as onze', crit: 0.1, pub: 0.06, lc: 3, cansa: 2, g: ['afetuoso', 'exato'], t: 'Uma das onze escrevia num jornal. Outra voltou com a rua toda no sábado.' },
    { r: 'Descer e fazer no meio delas', dif: 0.4, crit: 0.12, pub: 0.1, g: ['solto'], ng: ['exato'], t: 'Sem luz, sem marca, a um palmo de cada um. Ninguém queria ir embora, nem vocês.', f: 'De perto dava para ver a cola da peruca. Uma criança pediu para tocar.' },
    { r: 'Devolver os ingressos', crit: -0.06, pub: -0.04, cansa: -3, t: 'As onze pessoas ficaram na marquise, esperando a chuva passar com vocês.' }] },
  { id: 'luz_caiu', onde: ['palco'], t: 'Faltou luz', x: 'O teatro inteiro no escuro, no meio da cena mais importante de {n}.', ops: [
    { r: 'Continuar no escuro, só com a voz', dif: 0.5, crit: 0.16, pub: 0.12, g: ['calado', 'solto'], t: 'Ninguém respirava. Quando a luz voltou, houve quem reclamasse.', f: 'No escuro, você deu três passos e encontrou a mesa. O gemido foi muito elogiado.' },
    { r: 'Pedir as lanternas da plateia', de: 2008, crit: 0.04, pub: 0.2, t: 'Duzentas luzinhas apontadas para vocês. Falaram disso por meses.' },
    { r: 'Parar e conversar com o público', crit: 0, pub: 0.1, lc: 2, t: 'Você contou como quase desistiu do teatro. A luz voltou antes do fim da história, e pediram o fim.' }] },
  { id: 'critico', onde: ['palco'], t: 'A cadeira doze da fila F', x: 'Correu nos camarins: é a crítica que acabou com a última montagem de {d}. Está com um caderninho.', ops: [
    { r: 'Fazer igual a todas as noites', dif: 0.3, crit: 0.12, pub: 0, g: ['exato', 'afetuoso'], t: 'Ela só anotou duas palavras. Uma era o seu nome.', f: 'Igual a todas as noites, inclusive o tropeço de terça.' },
    { r: 'Dar tudo, um tom acima', dif: 0.6, crit: 0.18, pub: 0.06, ng: ['exato'], t: 'A casa inteira percebeu que aquela noite era diferente. Ela também.', f: '"Um tom acima", escreveu ela. Foi a frase inteira.' },
    { r: 'Fazer a cena para {c}, esquecer a fila F', crit: 0.1, pub: 0.02, lc: 5, t: 'Vocês dois sumiram para dentro da cena. A caneta dela parou.' }] },
  { id: 'crianca_chora', onde: ['palco'], t: 'Um bebê na plateia', x: 'Começou baixinho. Agora disputa com a sua fala, e está ganhando.', ops: [
    { r: 'Embalar o tom da cena com o choro', dif: 0.5, crit: 0.14, pub: 0.12, t: 'A sua voz desceu, o bebê também. {n} acabou a cena ninando alguém que não estava no texto.', f: 'O bebê entendeu como desafio.' },
    { r: 'Falar mais alto', crit: -0.06, pub: 0, ng: ['calado'], g: ['explosivo'], t: 'Você venceu no volume. Não havia mais cena quando venceu.' },
    { r: 'Esperar a mãe sair, em silêncio, sem olhar', crit: 0.06, pub: 0.02, t: 'Ela saiu sem ninguém apontar. Depois mandou um bilhete, que você guardou no espelho do camarim.' }] },
  { id: 'cenario', onde: ['palco'], t: 'A parede veio junto', x: 'Você bateu a porta com a força da cena, e o cenário inteiro começou a se deitar.', ops: [
    { r: 'Segurar a parede e continuar', dif: 0.4, crit: 0.04, pub: 0.2, lc: 3, t: 'Doze minutos com uma parede nas costas. {c} pediu, em cena, que você sentasse.', f: 'Você segurou a parede. Ela segurou você no chão.' },
    { r: 'Deixar cair e atuar nos escombros', dif: 0.5, crit: 0.16, pub: 0.1, g: ['solto'], ng: ['exato'], t: 'O pó baixou e {n} continuava ali, na casa caída. Na noite seguinte tentaram derrubar de novo, de propósito.', f: 'Era uma comédia de sala. Sem a sala.' },
    { r: 'Rir', crit: -0.08, pub: 0.14, lc: 4, ng: ['exato', 'explosivo'], t: 'Você riu, {c} riu, o ponto riu. {d} não riu.' }] },
  { id: 'temporada200', onde: ['palco'], min: 2, t: 'A ducentésima vez', x: 'Você disse esta frase duzentas vezes. Hoje ouviu a própria voz dizendo, de longe.', ops: [
    { r: 'Mudar uma coisa pequena, sem avisar', dif: 0.4, crit: 0.1, pub: 0.02, lc: 3, g: ['solto'], ng: ['exato'], t: 'Você sentou na outra cadeira. {c} acordou. A peça toda acordou.', f: 'Você sentou na cadeira que era só pintada.' },
    { r: 'Fazer para uma pessoa só da plateia', crit: 0.08, pub: 0.04, t: 'Escolheu uma senhora de casaco verde. Ela nunca vai saber.' },
    { r: 'Deixar o corpo fazer', crit: -0.04, pub: 0, cansa: -4, t: 'O corpo sabia tudo. No aplauso, você tentou lembrar se tinha feito o segundo ato.' }] },
  { id: 'substituto', onde: ['palco'], t: '{c} não veio', x: 'Febre. O substituto é o rapaz da bilheteria, que sabe o texto de tanto ouvir.', ops: [
    { r: 'Levar ele pela mão a noite inteira', crit: 0.08, pub: 0.08, cansa: 3, lc: 2, g: ['afetuoso'], t: 'Você empurrou, girou e soprou. No fim, ele agradeceu sozinho na frente, e você deixou.' },
    { r: 'Fazer a cena com a cadeira vazia', dif: 0.6, crit: 0.18, pub: 0.02, g: ['calado', 'solto'], t: 'Você respondeu a quem não estava. Parecia escrito assim.', f: 'A plateia passou dois atos procurando quem faltava.' },
    { r: 'Pedir para cancelar', crit: -0.04, pub: -0.02, ld: -2, t: 'O rapaz da bilheteria disse que tudo bem. Tinha posto gravata.' }] },
  { id: 'interior', onde: ['palco'], t: 'Um ginásio, uma tabela de basquete', x: 'O "teatro municipal" desta cidade tem arquibancada, eco e um cachorro dormindo no centro.', ops: [
    { r: 'Pôr o cachorro na peça', dif: 0.3, crit: 0.02, pub: 0.18, g: ['solto', 'afetuoso'], t: 'Ele fez as duas sessões. Dizem que nunca mais dormiu em outro lugar.', f: 'O cachorro preferia {c}. Acompanhou {c} em todas as saídas, latindo.' },
    { r: 'Fazer a peça sem mudar nada', crit: 0.1, pub: 0.04, g: ['exato'], t: 'Metade daquela gente nunca tinha visto teatro. Ninguém bateu palma no fim: não sabiam que podia.' },
    { r: 'Contar a história antes, com as suas palavras', crit: 0.02, pub: 0.14, t: 'Um menino perguntou se {n} morria. Você disse para ele ver. Ele avisou {n} três vezes, da arquibancada.' }] },
  { id: 'ponto', onde: ['palco'], ate: 1965, t: 'O ponto adormeceu', x: 'Quem sopra o texto, da caixa no chão do palco, está roncando. {c} ouviu também.', ops: [
    { r: 'Bater o pé na caixa', crit: 0, pub: 0.06, t: 'Acordou gritando a fala do ato anterior. O público achou que era a personagem do porão.' },
    { r: 'Ir até o fim sem rede', dif: 0.55, crit: 0.12, pub: 0.04, lc: 4, t: 'Vocês dois se olharam e foram. Nenhuma palavra errada. O ponto acordou nos aplausos e agradeceu.', f: 'Vocês fizeram o final duas vezes, por garantia.' }] },
  { id: 'censor_palco', onde: ['palco'], de: 1937, ate: 1945, t: 'Duas cadeiras reservadas', x: 'Os homens das cadeiras têm o texto na mão, com um trecho riscado. O trecho é seu.', ops: [
    { r: 'Pular o trecho', crit: -0.04, pub: 0, ld: 2, t: 'Ninguém notou a falta, o que doeu mais.' },
    { r: 'Dizer o trecho só com os olhos', dif: 0.6, crit: 0.18, pub: 0.08, t: 'Você parou exatamente o tempo do trecho. A plateia ouviu cada palavra. Os homens também, e não tinham o que riscar.', f: 'Acharam que era um branco. Alguém soprou a próxima fala.' }] }
);
/* ---------------------------------------------------------------- no set de filmagem */
C.push(
  { id: 'primeira_ultima', onde: ['set'], t: 'O fim vem primeiro', x: 'Hoje se filma a última cena de {n}. Você ainda não fez nenhuma das outras.', ops: [
    { r: 'Combinar com {d} o que terá acontecido', crit: 0.12, pub: 0.02, ld: 3, g: ['exato', 'afetuoso'], ng: ['ausente'], t: 'Vocês escreveram, num guardanapo, tudo o que {n} ainda ia viver. O guardanapo virou lei.' },
    { r: 'Fazer sem saber, como quem chega no enterro errado', dif: 0.6, crit: 0.2, pub: 0.04, g: ['solto', 'calado'], t: 'A confusão era a coisa certa. O resto do filme foi feito para chegar naquele rosto.', f: 'Quando o filme foi montado, {n} terminava surpresa com a própria história.' },
    { r: 'Fazer neutro, que serve para tudo', crit: -0.02, pub: 0, t: 'Serviu para tudo. Não disse nada.' }] },
  { id: 'take40', onde: ['set'], t: 'Tomada quarenta e um', x: 'É só abrir uma carta. {d} balança a cabeça e pede outra. A carta já está mole.', ops: [
    { r: 'Perguntar o que está faltando', crit: 0.04, pub: 0, g: ['exato', 'afetuoso'], ng: ['calado', 'explosivo'], ld: -1, t: '"Você está lendo antes de abrir." Era isso. Quarenta e duas.' },
    { r: 'Continuar até o cansaço fazer a cena', dif: 0.3, crit: 0.16, pub: 0.02, cansa: 6, g: ['calado', 'exato'], t: 'Na sexagésima, você abriu a carta sem atuar. Era essa.', f: 'Na sexagésima, a carta rasgou. Usaram a terceira.' },
    { r: 'Rasgar a carta sem ler', dif: 0.5, crit: 0.14, pub: 0.08, g: ['solto'], ng: ['exato', 'explosivo'], t: 'Silêncio no set. {d} se levantou da cadeira pela primeira vez no dia.', f: 'Era a única cópia da carta. Pararam por quatro horas.' }] },
  { id: 'sol', onde: ['set'], t: 'Dez minutos de sol', x: 'A luz boa acaba em dez minutos. É uma tomada só, da cena que você mais ensaiou.', ops: [
    { r: 'Fazer como ensaiou', dif: 0.4, crit: 0.14, pub: 0.06, g: ['exato'], t: 'O sol se pôs na última palavra. Ninguém disse "corta": não precisava.', f: 'Um avião passou na melhor frase. A frase existe só para quem estava lá.' },
    { r: 'Jogar fora o ensaio e olhar para o sol', dif: 0.55, crit: 0.2, pub: 0.06, g: ['solto', 'calado'], t: 'Você se calou no lugar da fala. A luz fez o texto.', f: 'Você olhou para o sol e passou o resto da cena piscando.' },
    { r: 'Pedir para deixar para amanhã', crit: 0.02, pub: 0, ld: -3, t: 'Amanhã choveu. E depois.' }] },
  { id: 'frio', onde: ['set'], t: 'O rio em julho', x: 'A cena é de verão. A água, não. São quatro mergulhos.', ops: [
    { r: 'Entrar sem reclamar', crit: 0.08, pub: 0.06, cansa: 6, ld: 4, t: 'Entre um mergulho e outro, {c} segurava o cobertor. Na tela, é verão.' },
    { r: 'Pedir dublê', crit: -0.02, pub: 0, t: 'O dublê tinha outro andar. Cortaram para o céu, três vezes.' },
    { r: 'Entrar uma vez só, e fazer valer', dif: 0.6, crit: 0.12, pub: 0.06, g: ['calado'], ng: ['exato'], t: 'Uma vez. Saiu tremendo de um jeito que era a cena.', f: 'Uma vez, e a câmera estava sem filme.' }] },
  { id: 'nao_atriz', onde: ['set'], t: 'Quem contracena nunca atuou', x: '{d} trouxe alguém da feira para a sua cena. A pessoa olha para a câmera e pergunta se já começou.', ops: [
    { r: 'Conversar de verdade até ela esquecer', crit: 0.18, pub: 0.06, g: ['solto', 'afetuoso', 'calado'], t: 'Vocês falaram do preço do tomate. Em algum momento era o texto. Ninguém viu quando.' },
    { r: 'Ensinar as marcas, uma por uma', crit: 0.02, pub: 0, g: ['exato'], t: 'Ela aprendeu todas. Perdeu o que tinha trazido da feira.' },
    { r: 'Copiar o jeito dela', dif: 0.6, crit: 0.2, pub: 0.02, t: 'De repente era você quem parecia não ser ator. Foi o maior elogio que já lhe fizeram.', f: 'Ela perguntou se você estava caçoando.' }] },
  { id: 'dinheiro_filme', onde: ['set'], t: 'O dinheiro acabou', x: 'A produtora juntou todo mundo no refeitório. Faltam nove dias de filmagem e não há como pagar.', ops: [
    { r: 'Trabalhar os nove dias fiado', crit: 0.1, pub: 0.04, ld: 8, lc: 5, custo: 900, t: 'Ficaram todos. No filme pronto, a sua cena de despedida é do nono dia.' },
    { r: 'Pedir para juntar as suas cenas em dois', dif: 0.3, crit: 0.02, pub: 0.02, ld: 1, t: 'Vinte horas de cada vez. A sua cara de cansaço combinou com quase tudo.', f: 'Coube quase tudo em dois dias. O que não coube virou narração.' },
    { r: 'Ir embora', crit: -0.1, pub: 0, ld: -8, lc: -4, t: 'Reescreveram: {n} viaja no meio da história e manda um cartão.' }] },
  { id: 'cavalo', onde: ['set'], serve: ['autoridade', 'pobre', 'forasteiro', 'vilao', 'rico', 'oficio'], t: '"Você monta, não é?"', x: 'Você tinha escrito no currículo que montava. O cavalo leu outra coisa na sua cara.', ops: [
    { r: 'Montar', dif: 0.5, crit: 0.02, pub: 0.12, t: 'Dois metros de galope impecável. Os outros duzentos não estão no filme.', f: 'O cavalo foi. Você foi até onde deu. Usaram a queda.' },
    { r: 'Confessar', crit: 0, pub: 0, ld: 2, g: ['afetuoso'], ng: ['explosivo'], t: '"Ninguém monta", disse {d}. "Todo mundo escreve." {n} passou a andar puxando o cavalo, e ficou melhor.' },
    { r: 'Pagar aula escondido na véspera', dif: 0.2, crit: 0.04, pub: 0.12, custo: 250, t: 'De manhã você montou torto, mas montou. O treinador piscou de longe.', f: 'De manhã você não conseguia nem sentar numa cadeira.' }] },
  { id: 'cinema_mudo', onde: ['set'], ate: 1930, t: 'Sem som', x: '{d} grita as instruções no megafone, no meio do seu beijo. Ninguém vai ouvir.', ops: [
    { r: 'Atuar com o rosto inteiro', dif: 0.4, crit: 0.04, pub: 0.18, g: ['explosivo', 'exato'], t: 'Na última fila do cinema, deu para entender tudo.', f: 'Na última fila deu para entender. Na primeira, assustou.' },
    { r: 'Fazer pequeno', dif: 0.5, crit: 0.16, pub: -0.02, g: ['calado'], t: 'Quase nada. A câmera chegou mais perto, coisa que não se fazia.', f: 'Quase nada, literalmente.' }] },
  { id: 'fala_nova', onde: ['set'], de: 1929, t: 'Três páginas novas', x: 'Chegaram às seis da manhã, ainda quentes da máquina. A cena que você decorou não existe mais.', ops: [
    { r: 'Decorar no carro', dif: 0.5, crit: 0.08, pub: 0.02, ld: 3, g: ['solto', 'explosivo'], t: 'Saiu com o susto de quem ouve pela primeira vez. Serviu.', f: 'Colaram o texto na lapela de {c}. Você nunca olhou tanto para uma lapela.' },
    { r: 'Defender a cena antiga', dif: 0.45, crit: 0.12, pub: 0, ld: -4, ng: ['explosivo'], t: '{d} releu as duas em pé e jogou a nova fora. Não disse que você tinha razão.', f: 'Filmaram as duas. Usaram a nova.' },
    { r: 'Misturar as duas', dif: 0.5, crit: 0.12, pub: 0.06, g: ['solto'], t: 'Ninguém sabe mais de quem é a cena. Ficou no filme inteira.', f: 'Na montagem, {n} pergunta e responde à mesma pergunta.' }] },
  { id: 'nudez', onde: ['set'], de: 1965, min: 20, max: 55, t: 'A cena que não estava no contrato', x: '{d} quer {n} sem roupa. No papel que você assinou, a cena era na cozinha, de avental.', ops: [
    { r: 'Dizer não, e pronto', crit: 0, pub: 0, ld: -4, g: ['afetuoso'], ng: ['explosivo'], t: 'A cena ficou na cozinha. Anos depois, {d} contou que era a melhor do filme, e que tinha sido ideia de {d}.' },
    { r: 'Aceitar com a equipe mínima e o corte na sua mão', dif: 0.4, crit: 0.1, pub: 0.06, t: 'Cinco pessoas no estúdio, tudo assinado. Você viu o corte e aprovou.', f: 'Você aprovou o corte. O cartaz, ninguém mostrou.' },
    { r: 'Propor filmar só o rosto', dif: 0.45, crit: 0.18, pub: 0.02, g: ['calado', 'solto'], t: 'Um minuto e meio do seu rosto. Ninguém lembrou de sentir falta de nada.', f: '{d} filmou o rosto, por educação. Não usou.' }] }
);
/* ---------------------------------------------------------------- no estúdio de televisão */
C.push(
  { id: 'ao_vivo', onde: ['estudio'], ate: 1965, t: 'Ao vivo, sem volta', x: 'A televisão inteira do país passa por esta sala. A porta do cenário não abre, e a sua saída é por ela.', ops: [
    { r: 'Sair pela janela', dif: 0.4, crit: 0.04, pub: 0.2, g: ['solto'], t: 'Era o nono andar, na história. Ninguém escreveu para reclamar.', f: 'A janela era pintada. O país viu você descobrir.' },
    { r: 'Ficar e ouvir a conversa que era segredo', dif: 0.6, crit: 0.18, pub: 0.08, t: 'Agora {n} sabia de tudo, dois meses antes. O autor passou a noite reescrevendo, feliz.', f: '{c} teve de contar o segredo com você ali, assobiando.' }] },
  { id: 'capitulo30', onde: ['estudio'], de: 1965, t: 'Trinta cenas num dia', x: 'Duas da tarde. Você já chorou em quatro cenários. Faltam dezoito.', ops: [
    { r: 'Guardar a emoção para a cena que importa', dif: 0.45, crit: 0.14, pub: 0.06, g: ['exato', 'calado'], t: 'Dezessete cenas corretas e uma que parou o estúdio. Era a do capítulo de sábado.', f: 'A cena que importava foi cortada por tempo.' },
    { r: 'Fazer todas com a mesma força', dif: 0.6, crit: 0.1, pub: 0.14, cansa: 8, t: 'Às onze da noite, a equipe aplaudiu em pé. Eles também estavam em pé desde as sete.', f: 'Na décima terceira, você chamou {c} pelo nome do seu ex.' },
    { r: 'Combinar com {c} de brincar em uma', crit: -0.02, pub: 0.12, lc: 5, ng: ['exato', 'explosivo'], t: 'O riso preso era de verdade. O público escreveu pedindo mais cenas de vocês.' }] },
  { id: 'rua_odio', onde: ['estudio'], de: 1965, serve: ['vilao'], peso: 4, t: 'A senhora do mercado', x: 'Na fila do pão, uma senhora disse que você devia ter vergonha. Do que {n} fez ontem à noite.', ops: [
    { r: 'Pedir desculpas em nome de {n}', crit: 0, pub: 0.18, t: 'Ela aceitou, mas pediu para você conversar com ela. Com {n}.' },
    { r: 'Responder com a voz de {n}', dif: 0.3, crit: 0.04, pub: 0.16, t: 'Ela deu um passo para trás, encantada. Contou para o bairro todo.', f: 'Ela largou o pão e chamou o segurança.' },
    { r: 'Explicar que é um papel', crit: 0, pub: 0.02, t: '"Eu sei que é novela", disse ela. "Mas não se faz."' }] },
  { id: 'personagem_morre', onde: ['estudio'], de: 1965, t: 'O capítulo chegou sem o seu nome', x: 'Do cento e doze em diante, {n} não fala. Ninguém avisou nada.', ops: [
    { r: 'Perguntar ao autor', dif: 0.35, crit: 0.02, pub: 0.06, t: 'Ele tinha esquecido. Esquecido. Na semana seguinte, {n} ganhou um irmão gêmeo e uma fábrica.', f: '"Vai viajar", disse ele. Para onde, não sabia.' },
    { r: 'Fazer do silêncio uma personagem', dif: 0.6, crit: 0.2, pub: 0.06, g: ['calado', 'solto'], t: '{n} passou a olhar. As cartas chegavam perguntando o que {n} sabia.', f: 'A câmera não filma quem não fala. Você olhou para a parede certa, com muita verdade.' },
    { r: 'Aproveitar e descansar', crit: -0.06, pub: -0.04, cansa: -6, t: 'Você recebeu para tomar café em cena por trinta capítulos.' }] },
  { id: 'par_pega', onde: ['estudio'], de: 1960, serve: ['apaixonado', 'comico', 'pai', 'rico'], t: 'O público quer vocês dois', x: 'No roteiro, {n} e a personagem de {c} mal se conhecem. Nas cartas, já estão casados.', ops: [
    { r: 'Alimentar: um olhar por capítulo', dif: 0.3, crit: 0, pub: 0.24, lc: 3, t: 'Um olhar por capítulo. Na trigésima carta igual, o autor se rendeu.', f: 'O par oficial de {c} no elenco reparou primeiro que o público.' },
    { r: 'Seguir o roteiro à risca', crit: 0.06, pub: 0.02, ld: 3, g: ['exato'], t: 'Vocês não se olharam. Isso só piorou as cartas.' }] },
  { id: 'crianca_cena', onde: ['estudio', 'set'], serve: ['pai', 'luto', 'pobre', 'autoridade'], t: 'Quem faz o seu filho tem seis anos', x: 'Ele decorou tudo, inclusive as suas falas. Quando você erra, ele corrige, baixinho, com a boca.', ops: [
    { r: 'Errar de propósito para ele rir', crit: 0.1, pub: 0.12, ng: ['exato', 'explosivo'], t: 'O riso dele entrou na cena. É a imagem do cartaz.' },
    { r: 'Tratar como colega', crit: 0.12, pub: 0.06, g: ['exato', 'calado'], t: 'Vocês passaram o texto duas vezes, sérios, de braços cruzados. Ele pediu para mudar uma vírgula. Tinha razão.' },
    { r: 'Pedir uma pausa: ele está com sono', crit: 0.02, pub: 0, ld: -2, lc: 4, g: ['afetuoso'], t: 'Ele dormiu no seu colo, de figurino. {d} filmou sem avisar. Está na abertura.' }] },
  { id: 'plataforma', onde: ['estudio', 'set'], de: 2016, t: 'A reunião do algoritmo', x: 'Mostraram um gráfico: o público desiste da série quando {n} fica em silêncio. Por quatro segundos.', ops: [
    { r: 'Falar nos silêncios', crit: -0.08, pub: 0.12, t: '{n} agora diz "pois é" enquanto pensa. O gráfico melhorou.' },
    { r: 'Fazer silêncios de três segundos e nove', dif: 0.5, crit: 0.12, pub: 0.06, g: ['exato', 'calado', 'solto'], t: 'Ninguém do gráfico percebeu. {d} percebeu e pagou o almoço.', f: 'Aceleraram a cena na montagem.' },
    { r: 'Sair da reunião', crit: 0.06, pub: -0.04, ld: 1, t: 'Você saiu em silêncio. Durou mais de quatro segundos.' }] }
);
/* ---------------------------------------------------------------- com gente: em qualquer lugar */
C.push(
  { id: 'rivalidade', onde: ['palco', 'set', 'estudio'], laco: 'mal', peso: 2, t: '{c} fica na sua luz', x: 'Pela terceira vez, na melhor fala de {n}, um ombro entra na frente da luz. Sempre o mesmo ombro.', ops: [
    { r: 'Dar um passo e buscar outra luz', dif: 0.35, crit: 0.1, pub: 0.02, t: 'Você achou uma luz que ninguém tinha marcado. Ficou melhor que a sua.', f: 'Você andou para a luz, o ombro também. Acabaram os dois no canto, muito iluminados.' },
    { r: 'Conversar no camarim', dif: 0.3, crit: 0.02, pub: 0, lc: 7, t: '{c} não sabia. Ficou com vergonha. No dia seguinte, marcou o próprio chão com fita.', f: '"Que luz?", perguntou {c}, na sua luz.' },
    { r: 'Contar para {d}', crit: 0.04, pub: 0, lc: -7, g: ['exato', 'explosivo'], ng: ['ausente', 'calado'], t: '{d} resolveu na frente de todo mundo. Você preferia que não tivesse resolvido.' }] },
  { id: 'colega_afunda', onde: ['palco', 'set', 'estudio'], t: '{c} não está bem', x: 'O texto não entra, a mão treme, e já pediram para {d} trocar o nome no elenco. A cena de vocês é amanhã.', ops: [
    { r: 'Passar a noite batendo texto', crit: 0.08, pub: 0, lc: 12, cansa: 5, t: 'Às quatro da manhã, saiu inteiro. No dia seguinte, {c} foi melhor que você, e você deixou.' },
    { r: 'Fazer a cena de um jeito que ampare', dif: 0.6, crit: 0.12, pub: 0.02, lc: 7, g: ['afetuoso', 'calado'], t: 'Você deu cada deixa com o corpo. Ninguém de fora percebeu. {c} percebeu.', f: 'Você amparou tanto que a cena era sua.' },
    { r: 'Cuidar da sua parte', crit: 0.04, pub: 0, lc: -4, t: 'A sua parte ficou ótima. Trocaram o nome no elenco na sexta.' }] },
  { id: 'chora', onde: ['set', 'estudio', 'palco'], serve: ['luto', 'pai', 'apaixonado', 'pobre', 'doente', 'filho'], t: 'A lágrima', x: 'Está escrito: "{n} chora". Você não chora desde terça, e na terça era outra coisa.', ops: [
    { r: 'Não chorar', dif: 0.5, crit: 0.2, pub: 0.02, g: ['calado', 'solto'], ng: ['exato'], t: 'Você segurou. Quem chorou foi quem estava olhando.', f: 'Você segurou tão bem que pareceu tédio.' },
    { r: 'Usar o colírio', crit: -0.02, pub: 0.08, t: 'Uma lágrima perfeita, no olho certo, na sílaba certa. Você ficou com um pouco de vergonha dela.' },
    { r: 'Ir buscar a terça', dif: 0.3, crit: 0.16, pub: 0.12, cansa: 7, t: 'Veio a terça inteira. Depois do "corta", demorou para ir embora.', f: 'A terça veio na hora do almoço, com a boca cheia.' }] },
  { id: 'beijo', onde: ['set', 'estudio', 'palco'], serve: ['apaixonado', 'pai', 'rico', 'comico'], min: 18, t: 'O beijo de sexta-feira', x: 'Cena doze, vinte e duas pessoas olhando, {c} comeu cebola e pediu desculpas quatro vezes.', ops: [
    { r: 'Comer cebola também', crit: 0.02, pub: 0.1, lc: 8, t: 'Vocês dois choraram na cena. Ficou lindo. Ninguém soube por quê.' },
    { r: 'Marcar tudo, como uma dança', dif: 0.3, crit: 0.08, pub: 0.08, lc: 3, g: ['exato', 'afetuoso'], t: 'Mão aqui, três segundos, vira. Ficou parecendo que ninguém tinha marcado.', f: 'Alguém contava os segundos em voz alta. Era você.' },
    { r: 'Pedir para filmar de longe', crit: 0.1, pub: -0.02, g: ['calado', 'solto'], t: 'De longe, contra a janela, pareciam duas pessoas de verdade.' }] },
  { id: 'sotaque', onde: ['set', 'estudio', 'palco'], serve: ['forasteiro', 'pobre', 'autoridade', 'oficio'], t: 'O sotaque', x: '{d} quer um sotaque "do interior". De que interior, não soube dizer.', ops: [
    { r: 'Escolher uma cidade e estudar aquela', dif: 0.4, crit: 0.16, pub: 0.04, cansa: 2, g: ['exato', 'afetuoso'], t: 'Uma professora de lá escreveu para dizer que chorou de ouvir. Você guardou a carta.', f: 'Uma professora de lá escreveu. Eram três páginas de correções.' },
    { r: 'Fazer o sotaque de sempre', crit: -0.1, pub: 0.06, t: 'Aquele que não existe em lugar nenhum, e que todo mundo reconhece.' },
    { r: 'Fazer sem sotaque', crit: 0.04, pub: 0, ld: -2, ng: ['explosivo', 'exato'], t: 'Ninguém reclamou do sotaque que não havia. Foi a primeira vez no gênero.' }] },
  { id: 'riso', onde: ['set', 'estudio', 'palco'], serve: ['comico'], peso: 2, t: 'Ninguém riu', x: 'A piada de {n} morreu no ensaio. Morreu de novo. {c} deu os pêsames.', ops: [
    { r: 'Dizer como se não fosse piada', dif: 0.45, crit: 0.12, pub: 0.16, g: ['calado', 'exato'], t: 'Você disse como quem informa as horas. O operador de som teve de sair da sala.', f: 'Você disse como quem informa as horas. Anotaram as horas.' },
    { r: 'Cair', dif: 0.35, crit: 0, pub: 0.18, cansa: 2, t: 'Você caiu no meio da frase. A frase ficou engraçada depois, por causa do chão.', f: 'Você caiu. Perguntaram se estava tudo bem, com sinceridade.' },
    { r: 'Dar a piada para {c}', crit: 0.04, pub: 0.06, lc: 8, t: 'Na boca de {c}, funcionou. Na sua cara, ouvindo, funcionou mais.' }] },
  { id: 'medo_vilao', onde: ['set', 'estudio', 'palco'], serve: ['vilao'], peso: 2, t: 'Quanto mal', x: '{d} quer que {n} chute um cachorro. Para o público entender.', ops: [
    { r: 'Fazer carinho no cachorro', dif: 0.45, crit: 0.2, pub: 0.12, g: ['calado', 'solto', 'afetuoso'], t: 'Você fez carinho no cachorro, devagar, falando do vizinho. Ninguém dormiu direito.', f: 'Você fez carinho no cachorro. Escreveram perguntando por que todo mundo odiava {n}.' },
    { r: 'Chutar perto', crit: -0.04, pub: 0.08, g: ['explosivo'], t: 'O público entendeu. O cachorro, que era ótimo, também atuou.' }] },
  { id: 'agente_liga', onde: ['set', 'estudio', 'palco'], t: 'Um telefonema no intervalo', x: 'Outro trabalho, maior, começa na semana em que este acaba. Querem {n} de barba feita. Aqui, a barba é a personagem.', min: 20, max: 60, ops: [
    { r: 'Contar para {d} e pedir ajuda', dif: 0.3, crit: 0.04, pub: 0.02, ld: 4, g: ['afetuoso'], ng: ['explosivo'], t: '{d} trocou a ordem das cenas. "Me deve uma", disse. Você deve.', f: '{d} ouviu tudo e respondeu: "que bom para você".' },
    { r: 'Recusar o outro', crit: 0.08, pub: 0, ld: 5, t: 'Você desligou e voltou para a cena com a barba de {n}. Alguém ficou com o outro.' },
    { r: 'Não contar e resolver com barba postiça', dif: 0.6, crit: 0, pub: 0.06, ld: -2, t: 'Ninguém notou nos dois lugares. Você comprou o bigode de recordação.', f: 'A barba ficou numa colher, em cena aberta.' }] },
  { id: 'velho_mestre', onde: ['palco', 'set', 'estudio'], max: 40, t: 'O conselho de {c}', x: '{c} faz isto há quarenta anos e viu você ensaiar sem dizer nada. Agora disse: "Você está mostrando".', ops: [
    { r: 'Pedir para explicar', crit: 0.1, pub: 0, lc: 6, t: '"Mostrando que sente. Sente e pronto, que eu vejo." Levou três dias para entender e dois segundos para fazer.' },
    { r: 'Fazer metade', dif: 0.35, crit: 0.14, pub: 0, g: ['calado', 'exato'], t: 'Metade. {c} levantou um dedo: ainda menos. Aí virou gente.', f: 'Metade ficou pela metade.' },
    { r: 'Agradecer e fazer igual', crit: 0, pub: 0.06, lc: -2, g: ['explosivo'], t: 'O público gostou. {c} também sorriu, do jeito que se sorri para o tempo.' }] },
  { id: 'jovem_colega', onde: ['palco', 'set', 'estudio'], min: 45, t: '{c} tem vinte anos e decorou você', x: 'Sabe de cor uma cena sua antiga. Treme quando vocês contracenam.', ops: [
    { r: 'Errar a primeira tomada de propósito', crit: 0.04, pub: 0.04, lc: 10, t: 'Você tropeçou numa palavra fácil. {c} respirou. A segunda foi ótima.' },
    { r: 'Exigir como exigiam de você', crit: 0.1, pub: 0, lc: -5, g: ['exato', 'explosivo'], t: 'A cena ficou precisa. {c} vai contar esta história de um jeito que você não vai gostar.' },
    { r: 'Contar o segredo daquela cena antiga', crit: 0.06, pub: 0.02, lc: 8, g: ['afetuoso', 'solto'], t: 'Era sede. Você só estava com sede. {c} riu tanto que perdeu o medo.' }] },
  { id: 'idade_maquiagem', onde: ['palco', 'set', 'estudio'], min: 40, t: 'Três horas de maquiagem', x: 'Querem você vinte anos mais jovem no primeiro capítulo da história. O espelho está se esforçando.', ops: [
    { r: 'Fazer jovem com o corpo, não com o rosto', dif: 0.55, crit: 0.2, pub: 0.04, g: ['calado', 'exato'], t: 'Você sentou no chão como quem não pensa em levantar. Pronto: vinte anos.', f: 'Você sentou no chão. Levantar foi outra cena.' },
    { r: 'Indicar alguém jovem para esse pedaço', crit: 0.08, pub: 0.02, lc: 4, g: ['afetuoso'], t: 'A pessoa que você indicou tinha o seu jeito de olhar. Ficou esquisito e bonito.' },
    { r: 'Confiar na maquiagem', crit: -0.06, pub: 0.02, t: 'De longe funcionou. Não havia cenas de longe.' }] },
  { id: 'figurino', onde: ['palco', 'set', 'estudio'], serve: ['rico', 'pobre', 'autoridade', 'fe', 'forasteiro'], t: 'O sapato de {n}', x: 'O figurino escolheu um sapato lindo. {n} não andaria assim nem um quarteirão.', ops: [
    { r: 'Trazer um sapato velho de casa', crit: 0.12, pub: 0.02, g: ['afetuoso', 'solto', 'calado'], ng: ['exato'], t: 'Gasto do lado de fora, como de quem carrega peso num ombro só. {d} mandou filmar o sapato.' },
    { r: 'Usar o lindo e mancar um pouco', dif: 0.4, crit: 0.1, pub: 0.06, t: 'O sapato apertava {n} a história inteira. Muita gente entendeu sem ninguém explicar.', f: 'Perguntaram o que tinha acontecido com a perna. Duas revistas.' },
    { r: 'Deixar para lá', crit: 0, pub: 0, t: 'Ninguém reparou, só você, em todas as cenas.' }] },
  { id: 'fe_cena', onde: ['palco', 'set', 'estudio'], serve: ['fe', 'luto', 'doente'], t: 'A oração', x: '{n} reza em cena. O texto é bonito demais para alguém com medo.', ops: [
    { r: 'Rezar errado, esquecendo pedaços', dif: 0.45, crit: 0.2, pub: 0.06, g: ['solto', 'calado'], ng: ['exato'], t: 'Você perdeu uma frase, voltou, pediu desculpas para o teto. Ninguém mexeu.', f: 'Acharam que era branco e pararam a cena.' },
    { r: 'Dizer bonito, como está', crit: 0.02, pub: 0.12, g: ['exato'], t: 'Bonito. Uma igreja pediu para usar.' },
    { r: 'Só mexer os lábios', dif: 0.4, crit: 0.16, pub: 0, t: 'A plateia rezou por dentro o que cada um sabia.', f: 'O som voltou para perguntar onde estava o som.' }] }
);

/* -------------------------------------------------- quem ainda vai à escola */
C.push(
  { id: 'k_boneco', onde: ['palco', 'set', 'estudio'], max: 12, t: 'O brinquedo da cena', x: 'O brinquedo de {n} é o mais bonito que você já viu. Na cena, {n} precisa jogar no chão.', ops: [
    { r: 'Jogar de verdade', crit: 0.08, pub: 0.06, t: 'Quebrou uma roda. Você ficou olhando a roda, e {d} não mandou parar.' },
    { r: 'Pôr no chão devagar', dif: 0.35, crit: 0.14, pub: 0.08, g: ['calado', 'solto', 'afetuoso'], ng: ['exato'], t: 'Era o contrário do que estava escrito. Ficou.', f: 'Pareceu que {n} estava arrumando o quarto. Fizeram de novo, sem você escolher.' },
    { r: 'Perguntar se tem outro igual', crit: 0.02, pub: 0.04, lc: 2, t: 'Tinha quatro. {c} contou que toda cena assim tem quatro.' }] },
  { id: 'k_marca', onde: ['set', 'estudio'], max: 13, t: 'A cruz no chão', x: 'Você tem que parar em cima de uma fita colada no chão, sem olhar para ela.', ops: [
    { r: 'Contar os passos', dif: 0.3, crit: 0.08, pub: 0.02, g: ['exato'], t: 'Sete passos. Você contou em casa, no corredor, até a família reclamar.', f: 'Você contou em voz alta. O som gravou até o cinco.' },
    { r: 'Olhar, mas como se fosse uma formiga', dif: 0.4, crit: 0.12, pub: 0.12, g: ['solto', 'afetuoso'], t: 'Agora {n} gosta de formigas. Escreveram mais duas cenas com elas.', f: '{d} quis saber quem tinha posto uma formiga na história.' },
    { r: 'Pedir para {c} apertar a sua mão na hora', crit: 0.04, pub: 0.02, lc: 5, t: 'Um aperto, e você parava. Ninguém descobriu o truque.' }] },
  { id: 'k_adulto', onde: ['palco', 'set', 'estudio'], max: 14, t: '{c} errou a fala', x: 'Quem errou foi gente grande. Você sabe a fala de {c} inteira.', ops: [
    { r: 'Soprar baixinho', crit: 0.04, pub: 0.02, lc: 6, t: '{c} piscou para você. No dia seguinte havia um chocolate no seu lugar.' },
    { r: 'Fazer de conta que era assim', dif: 0.4, crit: 0.14, pub: 0.08, g: ['solto'], t: 'Você respondeu ao erro, e a cena continuou, melhor.', f: 'Você riu. Depois todo mundo riu, e foi preciso começar do zero.' },
    { r: 'Corrigir na frente de todos', crit: 0.02, pub: 0, lc: -5, g: ['exato'], t: 'Você tinha razão. O silêncio que veio depois ninguém tinha ensaiado.' }] },
  { id: 'k_sono', onde: ['set', 'estudio'], max: 13, t: 'A cena da cama', x: '{n} finge que dorme. A cama é macia, a luz é quente, e hoje você acordou às cinco.', ops: [
    { r: 'Fechar os olhos e pensar na escola', crit: 0.06, pub: 0.04, t: 'Você repassou a tabuada do sete. {d} elogiou a respiração.' },
    { r: 'Dormir um pouco, por que não', crit: 0.12, pub: 0.1, cansa: -3, ng: ['exato'], t: 'Filmaram você dormindo de verdade e saíram na ponta dos pés.' },
    { r: 'Pedir uma pausa antes', crit: 0.02, pub: 0, cansa: -4, g: ['afetuoso'], t: 'Quinze minutos, um copo de leite. Está no papel que assinaram por você.' }] },
  { id: 'k_gravador', onde: ['palco', 'set', 'estudio'], max: 14, t: 'A palavra difícil', x: 'Há uma palavra na sua fala que você nunca ouviu na vida, e ela não sai.', ops: [
    { r: 'Perguntar o que quer dizer', crit: 0.12, pub: 0.02, g: ['afetuoso', 'exato'], t: 'Três adultos deram três respostas. {d} foi procurar no dicionário.' },
    { r: 'Trocar por uma que você usa', dif: 0.3, crit: 0.1, pub: 0.12, g: ['solto'], ng: ['exato'], t: 'Quem escreveu o texto disse que a sua era melhor, um pouco contrariado.', f: 'A sua palavra não podia ser dita àquela hora.' },
    { r: 'Dizer errado com toda a certeza', dif: 0.35, crit: 0.02, pub: 0.18, t: 'Virou bordão. Na sua escola, ninguém mais fala do jeito certo.', f: 'Pediram para repetir onze vezes. Na última, nem a certeza sobrou.' }] }
);
