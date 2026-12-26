/**
 * VIDA 71 · O RESTAURANTE: os tipos de noite, o que acontece no meio dela e o que acontece antes de abrir.
 * `{a}` é quem cozinha há mais tempo, `{b}` cuida do forno, `{c}` é quem começou agora, `{k}` escreve no jornal,
 * `{d}` manda na casa (só para quem é do emprego), `{q}` é gente da sua vida. `{b:o|a}` concorda com a pessoa.
 */
import type { Pessoa } from '../../tipos';
import { idadeDe71, type Fatos71 } from './contexto71';
import type { Posto71 } from './cozinhas71';

export interface CtxChef71 { f: Fatos71; dono: boolean; rep: number; pais: string; metropole: boolean; mes?: number; p?: Pessoa; coz: string; conf: { a: number; b: number; c: number }; sabeC: number; idA: number; noites: number; estrela: boolean; pontoAlugado: boolean }
/** vem: quantas mesas chegam a cada leva. */
export interface TipoNoite71 { id: string; n: string; t: string; vem: number[]; g?: [number, number]; quando?: (c: CtxChef71) => boolean; peso?: number; chuva?: true; abre: string }
export const TIPOS_NOITE71: readonly TipoNoite71[] = [
  { id: 'quinta', n: 'Quinta', t: 'Uma quinta comum', vem: [2, 2, 3, 2, 1], abre: 'As luzes baixaram. A porta abriu.' },
  { id: 'terca', n: 'Terça', t: 'Uma terça vazia', vem: [1, 2, 2, 2, 1], quando: c => c.rep < 55, abre: 'Um casal olhou o cardápio da calçada e entrou por pena.' },
  { id: 'sabado', n: 'Sábado', t: 'Sábado de casa cheia', vem: [4, 5, 6, 5, 2], quando: c => c.noites > 0, abre: 'Às oito em ponto já havia gente encostada no vidro.' },
  { id: 'chuva', n: 'Sexta', t: 'Sexta de chuva', vem: [4, 6, 6, 5, 3], quando: c => c.noites > 1, chuva: true, abre: 'Entraram todos juntos, com o mesmo guarda-chuva quebrado.' },
  { id: 'vespera', n: 'Véspera de feriado', t: 'Véspera de feriado', vem: [5, 5, 5, 4, 2], quando: c => c.noites > 1, abre: 'Ninguém trabalha amanhã. Só vocês.' },
  { id: 'casais', n: 'Noite dos casais', t: 'A noite dos casais', vem: [4, 5, 5, 4, 2], g: [2, 2], quando: c => c.noites > 0, abre: 'Todas as mesas são para dois. Uma pediu para juntar três.' },
  { id: 'familia', n: 'Domingo', t: 'Domingo de família', vem: [4, 5, 4, 2, 1], g: [3, 4], quando: c => c.noites > 0, abre: 'Chegaram três avós na mesma leva, cada uma com a sua opinião.' },
  { id: 'jogo', n: 'Noite de jogo', t: 'Noite de jogo na cidade', vem: [1, 2, 6, 6, 3], quando: c => c.f.ano >= 1930 && c.noites > 0, abre: 'Salão vazio e gritos na rua. Quando acabar, vêm todos de uma vez.' },
  { id: 'teatro', n: 'Noite de estreia', t: 'Tem estreia no teatro ao lado', vem: [6, 4, 1, 4, 4], quando: c => c.metropole && c.noites > 0, abre: 'Todo mundo precisa sair às nove. Todo mundo avisou.' },
  { id: 'feira', n: 'Dia de feira', t: 'A feira anual da cidade', vem: [4, 5, 6, 4, 2], quando: c => c.f.pequena && c.noites > 0, abre: 'Veio gente de fora com sacola de queijo e botina limpa.' },
  { id: 'excursao', n: 'Noite de excursão', t: 'Chegou um ônibus de turistas', vem: [7, 1, 3, 3, 2], quando: c => c.f.ano >= 1955 && c.noites > 1, abre: 'Desceram vinte e três pessoas e uma bandeirinha.' },
  { id: 'nevasca', n: 'Noite de neve', t: 'Noite de neve', vem: [2, 3, 3, 4, 3], quando: c => ['NO', 'SE', 'RU', 'UA', 'PL', 'CA', 'CH', 'DE'].includes(c.pais), abre: 'Cada mesa que entra traz um pouco de rua no sapato.' },
  { id: 'calor', n: 'Noite de calor', t: 'A noite mais quente do ano', vem: [2, 3, 5, 6, 4], quando: c => !['NO', 'SE'].includes(c.pais), abre: 'Ninguém sai de casa antes das nove. Depois, saem todos.' },
  { id: 'formatura', n: 'Noite de formatura', t: 'Uma turma se formou', vem: [3, 6, 5, 3, 1], g: [4, 4], quando: c => c.noites > 1, abre: 'Beca no encosto da cadeira e pai contando o que gastou.' }
];

export interface EfNoite71 { pac?: number; critPac?: number; custo?: number; foram?: number; menos?: number; sem?: 'a' | 'b' | 'c'; para?: Posto71; troca?: true; todos?: number; conf?: Partial<Record<'a' | 'b' | 'c', number>>; laco?: number; bajulou?: true; dono?: number }
export interface OpNoite71 { r: string; m: EfNoite71; t: string; chance?: number; m2?: EfNoite71; t2?: string }
export interface EvNoite71 { id: string; quando?: (c: CtxChef71, noite: string) => boolean; p?: (c: CtxChef71) => (Pessoa | undefined)[]; peso?: number; t: string; x: string; ops: OpNoite71[]; /** Só aparece quando o jogo chama (o crítico na sala). */ so?: true }
const mora = (c: CtxChef71, p?: Pessoa) => !!p && p.municipioId === c.f.v.moradia.municipioId;
export const EVENTOS_CHEF71: readonly EvNoite71[] = [
  { id: 'critico', so: true, t: '{c} jura que é {k:ele|ela}', x: 'Uma pessoa sozinha, caderno ao lado do talher. É {k+}, que escreve sobre comida no jornal da cidade.', ops: [
    { r: 'Tratar como qualquer mesa', m: {}, t: '{k} pediu, e ninguém fez cara de nada. {c} quase conseguiu.' },
    { r: 'Mandar uma entrada de cortesia', m: { custo: 40, critPac: 1, bajulou: true }, t: '{k} olhou a entrada, olhou para a cozinha e anotou uma palavra só.' }] },
  { id: 'sal', t: 'Uma mesa diz que está salgado', x: 'Você provou. Não está. O homem repete, mais alto, para a mesa do lado ouvir.', ops: [
    { r: 'Refazer sem discutir', m: { custo: 40, pac: 1 }, t: 'O segundo prato foi igual ao primeiro. "Agora sim", ele disse.' },
    { r: 'Provar na frente dele', chance: 0.5, m: { todos: 3 }, t: 'Você comeu do prato dele, de pé. A mulher dele começou a rir. Ele também.', m2: { foram: 1 }, t2: 'Ele largou o guardanapo e saiu. A mulher dele levou o pão.' }] },
  { id: 'acabou', t: 'Acabou: {prato}', x: 'Sobrou uma porção. A noite ainda não acabou, e é o primeiro prato do cardápio.', ops: [
    { r: 'Oferecer outro prato', m: { troca: true }, t: 'O garçom aprendeu a dizer "hoje a cozinha recomenda".' },
    { r: 'Mandar {c} buscar mais', m: { sem: 'c', custo: 180 }, t: '{c} foi de avental e voltou correndo, com o pacote no colo.' },
    { r: 'Dividir as porções', m: { menos: 9 }, t: 'O prato ficou bonito, com muito espaço em volta.' }] },
  { id: 'luz', quando: (c, n) => c.f.ano >= 1925 && (n === 'chuva' || n === 'calor' || n === 'nevasca'), peso: 3, t: 'A luz caiu', x: 'O quarteirão inteiro apagou. O fogão continua. O forno, não.', ops: [
    { r: 'Velas em todas as mesas', m: { para: 'forno', pac: 1 }, t: 'Alguém disse que era proposital. Você não desmentiu.' },
    { r: 'Puxar um fio do vizinho', m: { custo: 250 }, t: 'O fio veio da farmácia, por cima do muro. O farmacêutico jantou de graça.' }] },
  { id: 'dedo', t: '{c} cortou o dedo', x: 'Foi fundo, mas não foi sério. {c:Ele|Ela} quer continuar com um pano enrolado.', ops: [
    { r: 'Mandar costurar', m: { sem: 'c', conf: { c: 8 } }, t: '{c} voltou uma leva depois, com dois pontos e uma história.' },
    { r: 'Deixar ficar, longe da faca', m: { conf: { c: 2 }, menos: 4 }, t: '{c} mexeu panela com a outra mão, orgulhos{c:o|a} e devagar.' }] },
  { id: 'pedido', quando: (_c, n) => n === 'casais' || n === 'quinta' || n === 'sabado', t: 'Um rapaz quer esconder um anel na sobremesa', x: 'Ele está suando mais que o forno. Trouxe o anel num lenço.', ops: [
    { r: 'Esconder no pão', chance: 0.7, m: { pac: 1, todos: 4 }, t: 'Ela mordeu. Um dente resistiu. Disse sim. O salão aplaudiu.', m2: { pac: 1, custo: 60 }, t2: 'O pão foi para a mesa errada. Uma senhora disse sim também.' },
    { r: 'Pedir que ele fale', m: { pac: 1 }, t: 'Ele falou baixo. A mesa do lado traduziu para o salão.' }] },
  { id: 'crianca', quando: (_c, n) => n !== 'casais', t: 'Um menino entrou na cozinha', x: 'Tem seis anos e quer saber por que o fogo é azul. A mãe ainda não deu falta.', ops: [
    { r: 'Dar uma tarefa a ele', m: { pac: 1, menos: 2 }, t: 'Ele pôs uma folha em cada prato, com muita seriedade. A mãe tirou o guardanapo do colo para limpar o olho.' },
    { r: 'Devolver com um pão', m: {}, t: 'Ele saiu andando de costas, para ver mais um pouco.' }] },
  { id: 'gato', t: 'Um gato entrou pela porta dos fundos', x: 'Está sentado em frente ao forno, como quem fez reserva.', ops: [
    { r: '{a} resolve', m: { conf: { a: 3 } }, t: '{a} conversou com ele. O gato saiu. Ninguém sabe o que foi dito.' },
    { r: 'Dar as aparas do lado de fora', m: { todos: 3 }, t: 'Ele agora vem toda noite, às oito. É mais pontual que os garçons.' }] },
  { id: 'garcom', t: 'O garçom novo derrubou uma bandeja', x: 'Quatro pratos prontos. O salão ficou em silêncio, e depois alguém bateu palma.', ops: [
    { r: 'Refazer os quatro primeiro', m: { custo: 110, pac: -1, critPac: 1 }, t: 'As outras mesas esperaram. O garçom varreu com muita dignidade.' },
    { r: 'Servir pão e conversa às mesas', m: { custo: 30, pac: 1 }, t: 'Você foi de mesa em mesa com a cesta. Contaram a história da bandeja a você, que estava lá.' }] },
  { id: 'cochichar', quando: c => c.dono, t: 'Quem manda no restaurante da esquina veio jantar', x: 'Pediu o cardápio, contou as mesas e está medindo a janela com os olhos.', ops: [
    { r: 'Mandar o melhor prato', m: { custo: 50, todos: 4 }, t: 'Raspou o prato. Disse que estava "interessante". Voltou para casa a pé, pensando.' },
    { r: 'Sentar e perguntar como vai a casa', chance: 0.6, m: { pac: 1 }, t: 'Vocês reclamaram do preço do gás por dez minutos e se despediram quase amigos.', m2: { pac: -1 }, t2: 'Ninguém disse nada de verdade. A cozinha parou para olhar.' }] },
  { id: 'patrao', quando: c => !c.dono, t: '{d} trouxe amigos', x: 'Seis pessoas, sem reserva, na hora mais cheia. {d} fez um sinal que quer dizer "capricha".', ops: [
    { r: 'Passar na frente dos outros', m: { pac: -1, dono: 8 }, t: '{d} brindou à cozinha. Três mesas viram e anotaram o nome da casa, com outra intenção.' },
    { r: 'Pôr na fila, como todo mundo', m: { dono: -6, todos: 6 }, t: '{b} apertou a sua mão atrás da porta. {d} comeu calad{d:o|a} e comeu tudo.' }] },
  { id: 'foto', quando: c => c.f.ano >= 2012, t: 'Uma mesa pediu para trocar a lâmpada', x: 'Querem fotografar o prato. Ele está esfriando há sete minutos.', ops: [
    { r: 'Levar um abajur', m: { pac: 1, menos: 3 }, t: 'A foto ficou ótima. O prato também, para quem gosta de frio.' },
    { r: 'Oferecer um prato só para a foto', m: { custo: 45, todos: -2 }, t: 'Fotografaram os dois. Comeram os dois.' }] },
  { id: 'alergia', quando: c => c.f.ano >= 1990, t: 'A mesa avisou da alergia depois de pedir', x: 'Não pode manteiga, nem o que encostou na manteiga. Aqui tudo encostou na manteiga.', ops: [
    { r: 'Lavar a bancada e fazer à parte', m: { pac: -1, conf: { b: 3 } }, t: 'Cozinhou-se numa panela nova. A moça escreveu "obrigada" na toalha de papel.' },
    { r: 'Explicar que hoje não dá com segurança', m: { foram: 1 }, t: 'Agradeceram a sinceridade e foram embora com um pão que não encostou em nada.' }] },
  { id: 'fumo', quando: c => c.f.ano < 1995, t: 'O charuto da mesa grande', x: 'Metade do salão tosse. A outra metade conhece o dono do charuto.', ops: [
    { r: 'Oferecer o café na calçada', chance: 0.6, m: { pac: 1 }, t: 'Ele gostou da ideia. Levou a cadeira e metade da mesa.', m2: { foram: 1 }, t2: 'Ele entendeu muito bem e pediu o chapéu.' },
    { r: 'Abrir todas as janelas', m: { menos: 4 }, t: 'Saiu a fumaça, entrou a rua. Os pratos chegaram mornos.' }] },
  { id: 'musico', t: 'Um violinista pediu para tocar', x: 'Toca pelo jantar. Diz que sabe três músicas.', ops: [
    { r: 'Deixar', chance: 0.6, m: { pac: 1, custo: 25 }, t: 'Sabia três. Tocou as três, quatro vezes. Ninguém olhou o relógio.', m2: { pac: -1, custo: 25 }, t2: 'Sabia uma.' },
    { r: 'Dar o jantar e pedir silêncio', m: { custo: 25, todos: 3 }, t: 'Ele comeu na cozinha e afinou a geladeira de ouvido.' }] },
  { id: 'brigou', quando: c => c.conf.a < 62 || c.conf.b < 62, peso: 2, t: '{a} e {b} pararam de se falar', x: 'Estão a um metro um do outro. {c} leva os recados.', ops: [
    { r: 'Dar razão a {a}', m: { conf: { a: 8, b: -9 } }, t: '{a} sorriu para a panela. {b} fechou o forno com o pé.' },
    { r: 'Dar razão a {b}', m: { conf: { a: -9, b: 8 } }, t: '{b} não comemorou. {a} disse "trinta anos", e mais nada.' },
    { r: 'Mandar os dois lavarem a louça', m: { pac: -1, conf: { a: 3, b: 3 } }, t: 'Lavaram em silêncio. No terceiro prato, um passou o pano para o outro.' }] },
  { id: 'gente', peso: 2, p: c => [c.f.mae, c.f.pai, c.f.par, ...c.f.amigos.slice(0, 2), ...c.f.irmaos].filter(p => mora(c, p)), t: '{q} apareceu sem reservar', x: 'Está na porta, acenando por cima da fila. "Não precisa se incomodar comigo."', ops: [
    { r: 'Dar a melhor mesa', m: { laco: 5, pac: -1 }, t: '{q} contou a três mesas quem você é e quanto você pesava ao nascer.' },
    { r: 'Pôr um banquinho na cozinha', m: { laco: 4, todos: 3, menos: 3 }, t: '{q} comeu olhando vocês trabalharem. "É sempre assim, essa gritaria?"' },
    { r: 'Pedir que venha na terça', m: { laco: -4 }, t: '{q} disse que claro, imagina. Levou o aceno embora.' }] },
  { id: 'exmesa', p: c => c.f.ex.filter(p => mora(c, p)), t: '{q} está na mesa da janela', x: 'Vocês já dividiram um fogão. Hoje {q:ele|ela} veio acompanhad{q:o|a}.', ops: [
    { r: 'Cozinhar como para qualquer um', m: { laco: 3 }, t: '{q} mandou um bilhete: "Você aprendeu a pôr sal".' },
    { r: 'Pedir a {b} que faça aquela mesa', m: { laco: 0, conf: { b: 3 } }, t: '{b} não perguntou nada. Caprichou, e contou para todo mundo.' }] }
];

export interface EfAntes71 { d?: number; conf?: Partial<Record<'a' | 'b' | 'c', number>>; todos?: number; folego?: number; cansa?: 'a' | 'b' | 'c'; sabe?: ['a' | 'b' | 'c', Posto71]; semPrimeira?: 'a'; rep?: number; dono?: number; prometeu?: true; laco?: number; feliz?: number; estresse?: number; meu?: number; sai?: 'a' | 'b' | 'c' }
export interface OpAntes71 { r: string; m: EfAntes71; t: string; chance?: number; m2?: EfAntes71; t2?: string }
export interface CasoChef71 { id: string; peso?: number; espera?: number; unica?: true; quando?: (c: CtxChef71) => boolean; p?: (c: CtxChef71) => (Pessoa | undefined)[]; t: string; sobre: string; x: string; ops: OpAntes71[] }
export const CASOS_CHEF71: readonly CasoChef71[] = [
  { id: 'hotel', espera: 6, peso: 2, quando: c => c.conf.b < 80, t: '{b} recebeu proposta de um hotel', sobre: 'Paga mais e fecha às dez', x: 'A carta está dobrada no bolso do avental, com a ponta de fora, para você ver.', ops: [
    { r: 'Cobrir a proposta', m: { d: -900, conf: { b: 18 } }, t: '{b} guardou a carta na gaveta das facas. "Só para lembrar."' },
    { r: 'Prometer o nome {b:dele|dela} no cardápio', m: { conf: { b: 9 }, prometeu: true }, t: '"Então imprime", {b} disse, e acendeu o forno.' },
    { r: 'Dizer que {b:ele|ela} decide', m: { conf: { b: -16 } }, t: '{b} disse "está bem" do jeito que se diz quando não está.' }] },
  { id: 'aprende', espera: 5, peso: 2, quando: c => c.sabeC < 3, t: '{c} quer aprender outro posto', sobre: 'Já decorou os cortes', x: '{c} fica depois do horário olhando o forno esfriar.', ops: [
    { r: 'Pôr {c} ao lado de {b}', m: { sabe: ['c', 'forno'], conf: { c: 10 }, cansa: 'b' }, t: 'Na terceira fornada, {b} parou de olhar por cima do ombro.' },
    { r: 'Pôr {c} ao lado de {a}', m: { sabe: ['c', 'fogo'], conf: { c: 10 }, cansa: 'a' }, t: '{a} explicou tudo sem palavras: um dedo, uma tampa, um olhar.' },
    { r: 'Pedir que espere', m: { conf: { c: -12 } }, t: '{c} cortou os legumes em silêncio, todos do mesmo tamanho.' }] },
  { id: 'exaustor', espera: 8, quando: c => c.f.ano >= 1950, t: 'O exaustor está pingando', sobre: 'Vocês trabalham gritando', x: 'Pinga gordura fria no mesmo ponto do chão. {a} já desvia sem olhar.', ops: [
    { r: 'Consertar antes de abrir', m: { d: -420, folego: 10 }, t: 'Deu para ouvir a rua lá fora. {a} achou estranho trabalhar sem gritar.' },
    { r: 'Pôr um balde embaixo', m: { folego: -18 }, t: 'O balde ganhou nome. Chama-se Geraldo.' }] },
  { id: 'chamine', espera: 8, quando: c => c.f.ano < 1950, t: 'A chaminé está entupida', sobre: 'A fumaça desce em vez de subir', x: 'Vocês cozinham de olho vermelho. No salão, acham que é emoção.', ops: [
    { r: 'Chamar o limpador', m: { d: -260, folego: 10 }, t: 'Saiu um ninho inteiro. {c} quis guardar.' },
    { r: 'Abrir a porta dos fundos', m: { folego: -14 }, t: 'Entrou ar, um cachorro e o vizinho.' }] },
  { id: 'neta', espera: 7, quando: c => c.idA >= 48, t: 'A neta de {a} faz seis anos', sobre: 'Na mesma noite, às sete', x: '{a} falou disso três vezes hoje, sempre para a panela.', ops: [
    { r: 'Dar a folga até as oito', m: { semPrimeira: 'a', conf: { a: 20 } }, t: '{a} já tinha comprado o presente. Uma panelinha.' },
    { r: 'Fazer a festa no salão, à tarde', m: { d: -260, todos: 8 }, t: 'Doze crianças correram pela cozinha. {b} assou os bolinhos, por princípio.' },
    { r: 'Dizer que não dá', m: { conf: { a: -28 } }, t: '{a} cantou parabéns de longe, no corredor das bebidas.' }] },
  { id: 'aluguel', espera: 6, quando: c => c.dono && c.pontoAlugado, t: 'O dono do ponto veio almoçar', sobre: 'E contou as mesas', x: 'Elogiou a sopa, a janela e o movimento. Falou "movimento" quatro vezes.', ops: [
    { r: 'Adiantar três meses', m: { d: -2400, estresse: -4 }, t: 'Ele contou as notas na mesa 2 e pediu a sobremesa.' },
    { r: 'Convidar para jantar e conversar', chance: 0.55, m: { estresse: -3, rep: 1 }, t: 'Comeu, repetiu e deixou o assunto para o ano que vem. Agora vem toda terça.', m2: { d: -900, estresse: 5 }, t2: 'Comeu com calma. Pediu um reajuste com calma também.' }] },
  { id: 'corte', espera: 6, quando: c => !c.dono, t: '{d} quer gastar menos', sobre: 'Trouxe uma lista e um lápis vermelho', x: 'Riscou metade do pedido da feira. {a} leu a lista e saiu para tomar ar.', ops: [
    { r: 'Cortar na sobra, não na compra', m: { dono: 6, folego: -8 }, t: 'Você fez caldo do que ia para o lixo. {d} achou que a ideia tinha sido {d:dele|dela}.' },
    { r: 'Defender a lista, item por item', chance: 0.55, m: { dono: 4, todos: 10 }, t: '{d} devolveu o lápis. {a} voltou do ar.', m2: { dono: -10, todos: 6 }, t2: '{d} ouviu tudo e riscou mais um.' },
    { r: 'Aceitar os riscos', m: { dono: 8, todos: -9 }, t: 'O tomate novo é mais barato e tem gosto de barato.' }] },
  { id: 'receita', unica: true, p: c => [c.f.mae, ...c.f.avos], t: 'A receita de {q}', sobre: 'Escrita atrás de um envelope', x: '"Um pouco disso, até ficar assim." {q} fez um gesto com a mão que explica tudo e não se escreve.', ops: [
    { r: 'Pôr no cardápio com o nome de {q}', m: { rep: 3, laco: 8 }, t: '{q} veio ver o cardápio. Corrigiu a letra e levou um para mostrar à rua.' },
    { r: 'Guardar para a família', m: { laco: 5, feliz: 3 }, t: 'O envelope foi para a lata de botões, onde ficam as coisas de verdade.' }] },
  { id: 'filhocozinha', espera: 8, p: c => c.f.filhos.filter(p => { const i = idadeDe71(c.f, p); return i >= 15 && i <= 22; }), t: '{q} quer trabalhar com você nas férias', sobre: 'Diz que sabe picar cebola', x: 'Você já viu {q} picar cebola. Foi uma tarde longa.', ops: [
    { r: 'Pôr na pia, como todo mundo', m: { laco: 5, conf: { c: 5 } }, t: '{q} lavou quarenta panelas no primeiro dia. No segundo, voltou. Você não esperava o segundo.' },
    { r: 'Pôr ao seu lado', m: { laco: 7, conf: { c: -8 } }, t: '{q} aprendeu depressa. {c} aprendeu que tem gente que começa pelo meio.' },
    { r: 'Dizer que cozinha não é férias', m: { laco: -3 }, t: '{q} foi trabalhar na sorveteria da frente. Trouxe sorvete, para provocar.' }] },
  { id: 'sabados', espera: 6, p: c => (c.f.mora ? [c.f.par] : []), t: '{q} contou os sábados', sobre: 'Trinta e um, desde o começo do ano', x: 'Estavam marcados no calendário da cozinha de casa, com um xis pequeno.', ops: [
    { r: 'Dar um sábado por mês à casa', m: { laco: 8, rep: -1 }, t: 'No primeiro sábado livre, você cozinhou para os dois. Foi pedido expresso de {q}.' },
    { r: 'Levar {q} para jantar no balcão', m: { laco: 5, estresse: 1 }, t: '{q} agora tem um banco com o nome escrito a giz.' },
    { r: 'Pedir mais um ano', m: { laco: -7 }, t: '{q} marcou mais um xis, na sua frente.' }] },
  { id: 'bebe', unica: true, p: c => c.f.r.mora.filter(m => m.bebe).map(m => m.p), t: '{q} não dormiu', sobre: 'Nem você', x: 'São duas da tarde, e você pôs açúcar no caldo. {a} viu, jogou fora e não disse nada.', ops: [
    { r: 'Dormir uma hora no depósito', m: { meu: 15, conf: { a: 4 } }, t: '{a} cobriu você com uma toalha de mesa e pendurou "volto já" na porta.' },
    { r: 'Trabalhar assim mesmo', m: { meu: -25, estresse: 4 }, t: 'Você cumprimentou a geladeira. Ela foi educada.' }] },
  { id: 'app', espera: 10, quando: c => c.dono && c.f.ano >= 2016, t: 'Todo mundo está entregando em casa', sobre: 'Menos vocês', x: 'O motoqueiro parou na porta por engano e ficou com fome olhando.', ops: [
    { r: 'Entregar só o que viaja bem', m: { d: -700, rep: 3, folego: -5 }, t: '{b} testou dando voltas no quarteirão com a sopa no colo. A sopa passou.' },
    { r: 'Continuar só com o salão', m: { todos: 5 }, t: '{a} pôs um cartaz: "Aqui se come sentado".' }] },
  { id: 'radio', espera: 9, quando: c => c.f.ano >= 1950 && c.rep >= 50, t: 'Querem você ensinando a cozinhar', sobre: 'Um programa da tarde, quinze minutos', x: 'A produção pediu uma receita fácil, barata e que ninguém conheça.', ops: [
    { r: 'Ir e fazer ao vivo', chance: 0.6, m: { rep: 6 }, t: 'Queimou um pouco. Você disse "é assim mesmo". Mil pessoas queimaram igual.', m2: { rep: -2, estresse: 4 }, t2: 'Você esqueceu de acender o fogo. Mexeu a panela fria por nove minutos.' },
    { r: 'Mandar {a} no seu lugar', m: { rep: 3, conf: { a: 12 } }, t: '{a} falou três palavras em quinze minutos. Pediram que voltasse.' }] },
  { id: 'peixeiro', espera: 7, quando: c => ['frutos_do_mar', 'japonesa', 'ibera', 'nordica', 'brasileira', 'caribe'].includes(c.coz), t: 'O peixeiro mudou de humor', sobre: 'E o peixe, de cheiro', x: 'Ele jura que é de hoje. {b} levantou a guelra e a sobrancelha.', ops: [
    { r: 'Ir ao cais de madrugada', m: { folego: -8, meu: -10, rep: 2, conf: { b: 6 } }, t: 'Você e {b} voltaram com o sol e um peixe que ainda discordava.' },
    { r: 'Trocar de peixeiro', m: { d: -350 }, t: 'O novo é mais caro e mais calado. O antigo passou a comer aqui, de testa franzida.' }] },
  { id: 'acougue', espera: 7, quando: c => ['churrascaria', 'germanica', 'francesa', 'anglo', 'andina', 'coreana'].includes(c.coz), t: 'O açougueiro vai se aposentar', sobre: 'Só ele sabia o corte', x: 'Quarenta anos com a mesma faca. O filho dele vende seguros.', ops: [
    { r: 'Aprender o corte com ele', m: { meu: -10, rep: 2, conf: { a: 6 } }, t: 'Uma semana inteira. No fim, ele deu a faca a {a}. Você fingiu que não ficou com ciúme.' },
    { r: 'Comprar já cortado', m: { d: -300 }, t: 'Vem numa caixa, igualzinho todo dia. {a} chama de "carne de escritório".' }] },
  { id: 'horta', espera: 9, quando: c => ['vegetariana', 'contemporanea', 'italiana', 'indiana', 'sudeste', 'indonesia', 'chinesa', 'arabe', 'africana'].includes(c.coz), t: '{c} plantou uma horta nos fundos', sobre: 'Em latas de azeite', x: 'Tem três folhas. {c} deu nome a cada uma.', ops: [
    { r: 'Pôr as folhas no cardápio', m: { rep: 2, conf: { c: 10 } }, t: 'Renderam dois pratos. Uma cliente perguntou de onde vinham, e {c} apontou.' },
    { r: 'Dar o quintal inteiro a {c}', m: { d: -400, rep: 3, conf: { c: 14 }, folego: 4 }, t: 'Em seis meses, a horta tinha uma placa e um espantalho com o seu avental velho.' }] },
  { id: 'estrangeiro', unica: true, quando: c => c.f.estrangeiro, t: 'Um cliente reconheceu o seu sotaque', sobre: 'É de lá também', x: 'Pediu, baixinho, um prato que não está no cardápio. O da infância de vocês dois.', ops: [
    { r: 'Fazer só para ele', m: { feliz: 5, meu: -6 }, t: 'Ele comeu devagar e não falou nada. Deixou o prato limpo e um abraço na porta.' },
    { r: 'Pôr no cardápio às quintas', m: { rep: 4, todos: -3 }, t: '{a} provou, desconfiou e repetiu. Agora a quinta tem fila.' }] },
  { id: 'joelho', unica: true, quando: c => c.f.i >= 58, t: 'O seu joelho avisou', sobre: 'Doze horas de pé, há muitos anos', x: 'Trouxeram um banquinho sem comentar. Está ao lado do fogão, com uma almofada.', ops: [
    { r: 'Usar o banquinho', m: { meu: 12, conf: { a: 4 } }, t: 'Sentad{v:o|a}, você enxerga a cozinha inteira. {c} parou de roubar batata.' },
    { r: 'Dar o banquinho a {a}', m: { conf: { a: 10 }, meu: -6 }, t: '{a} olhou o banquinho como quem olha uma carta de demissão. Depois sentou.' }] },
  { id: 'lingua', espera: 9, quando: c => c.metropole && c.f.ano >= 1960, t: 'O cardápio em outra língua', sobre: 'Um turista chamou o garçom para entender', x: 'A tradução foi feita por um primo. Um dos pratos virou "tia assada com raiva".', ops: [
    { r: 'Contratar quem saiba', m: { d: -200, rep: 1 }, t: 'Perdeu a graça e ganhou clientes.' },
    { r: 'Deixar a tia assada', m: { rep: 2, todos: 4 }, t: 'É o prato mais pedido por quem vem de fora. Pedem para levar o cardápio.' }] },
  { id: 'casamentoab', unica: true, quando: c => c.conf.b >= 60 && c.conf.c >= 60 && c.noites >= 4, t: '{b} e {c} chegam juntos', sobre: 'E saem com dez minutos de diferença', x: 'A cozinha inteira sabe. Só eles acham que não.', ops: [
    { r: 'Dar a mesma folga aos dois', m: { conf: { b: 8, c: 8 } }, t: 'Ninguém disse nada. A cebola passou a ser cortada em corações por uma semana.' },
    { r: 'Trocar os turnos', m: { conf: { b: -8, c: -8 }, folego: 5 }, t: 'Agora se veem na troca, por quatro minutos. São quatro minutos muito barulhentos.' }] },
  { id: 'faca', unica: true, quando: c => c.idA >= 55 && c.conf.a >= 70, t: '{a} trouxe a faca do pai', sobre: 'Enrolada num pano de prato', x: '"Meus filhos usam para abrir carta." {a} pôs a faca na sua bancada e ficou olhando para o lado.', ops: [
    { r: 'Aceitar', m: { conf: { a: 12 }, feliz: 5 }, t: 'Cada cozinheiro da casa ganhou o direito de usar uma vez por ano. O seu dia é hoje.' },
    { r: 'Pedir que {a} ensine {c} a usar', m: { conf: { a: 8, c: 12 }, sabe: ['c', 'fogo'] }, t: '{c} segurou a faca como se segura um passarinho.' }] },
  { id: 'cachorroporta', espera: 9, p: c => c.f.bichos.filter(p => p.especie === 'cachorro' || p.especie === 'gato'), t: '{q} fareja você na porta', sobre: 'Já sabe o prato do dia', x: 'Você chega à uma da manhã com cheiro de assado. {q} não faz festa para você. Faz para a sua manga.', ops: [
    { r: 'Trazer um pouco de carne sem sal', m: { feliz: 4 }, t: '{q} comeu, agradeceu à manga e foi dormir em cima do avental.' },
    { r: 'Tomar banho no restaurante antes de sair', m: { estresse: -2, folego: -3 }, t: '{q} cheirou, estranhou e latiu para você como se latisse para uma visita.' }] },
  { id: 'jantacedo', espera: 7, p: c => c.f.r.mora.filter(m => m.idoso).map(m => m.p), t: '{q} janta às seis', sobre: 'E às seis você está abrindo a casa', x: 'Alguém precisa esquentar a sopa e ver se o fogo ficou apagado. {q} diz que se vira. O fogão diz outra coisa.', ops: [
    { r: 'Pagar alguém para o horário do jantar', m: { d: -500, estresse: -3 }, t: '{q} ensinou a moça a jogar baralho. Agora janta às sete, e ganhando.' },
    { r: 'Trazer {q} para jantar no balcão', m: { laco: 7, todos: 4 }, t: '{q} mandou devolver a sopa uma vez. {a} refez sem discutir. Nunca mais voltou.' },
    { r: 'Deixar pronto e telefonar às seis', m: { laco: -2, estresse: 4 }, t: 'Todo dia, às seis, você para a cozinha inteira para perguntar se o gás está fechado.' }] },
  { id: 'limao', espera: 9, quando: c => c.f.r.so, t: 'A sua geladeira tem um limão', sobre: 'E ele está sozinho também', x: 'Você cozinha para sessenta pessoas por noite. Em casa, come biscoito em pé, na frente da pia.', ops: [
    { r: 'Jantar com a equipe antes de abrir', m: { todos: 9, feliz: 4, folego: -4 }, t: 'Puseram um prato a mais sem perguntar. No dia seguinte, o prato já estava lá.' },
    { r: 'Cozinhar para você no domingo', m: { feliz: 5 }, t: 'Você pôs a mesa para uma pessoa, com guardanapo. Repetiu.' }] },
  { id: 'pratoguardado', espera: 8, p: c => c.f.r.mora.map(m => m.p).filter(p => p === c.f.mae || p === c.f.pai), t: '{q} guardou o seu prato', sobre: 'Coberto com outro prato, como sempre', x: 'Você comanda uma cozinha inteira. Em casa, há um bilhete: "Esquente direito".', ops: [
    { r: 'Comer tudo, mesmo sem fome', m: { laco: 5, feliz: 2 }, t: 'De manhã, {q} viu o prato limpo e não comentou. Assobiou.' },
    { r: 'Dizer que já jantou no trabalho', m: { laco: -4 }, t: '{q} disse que tudo bem e guardou de novo. O prato apareceu no almoço.' },
    { r: 'Pedir a receita para a casa', m: { rep: 2, laco: 6 }, t: '{q} ditou por telefone, para {a}, com a cozinha inteira em silêncio.' }] },
  { id: 'netocozinha', espera: 7, p: c => c.f.netos.filter(p => { const i = idadeDe71(c.f, p); return i >= 4 && i <= 12; }), t: '{q} quer ver onde você trabalha', sobre: 'Trouxe o próprio avental', x: 'O avental tem um urso. {q} já perguntou qual fogão é o {q:dele|dela}.', ops: [
    { r: 'Dar uma bola de massa a {q}', m: { laco: 7, todos: 5 }, t: '{q} fez uma cobra. {b} assou a cobra com toda a seriedade.' },
    { r: 'Mostrar tudo antes de acender o fogo', m: { laco: 5, folego: -4 }, t: '{q} contou as panelas e achou poucas.' }] },
  { id: 'lancheira', espera: 7, p: c => c.f.r.mora.filter(m => m.idade >= 6 && m.idade <= 12 && c.f.filhos.includes(m.p)).map(m => m.p), t: '{q} está vendendo o lanche na escola', sobre: 'O lanche que você faz', x: 'A professora chamou. Há uma fila no recreio e uma tabela de preços.', ops: [
    { r: 'Mandar só pão com manteiga', m: { laco: -2, estresse: -2 }, t: '{q} vendeu o pão com manteiga. Mais caro, por ser raro.' },
    { r: 'Chamar a turma para conhecer a cozinha', m: { d: -300, rep: 3, laco: 6 }, t: 'Vinte e seis crianças. {c} contou vinte e sete na saída e preferiu não perguntar.' }] },
  { id: 'colegaantigo', espera: 10, quando: c => c.f.antes.some(a => a.empregado && a.familia !== 'cozinha' && a.familia !== 'militar'), t: 'Reservaram uma mesa em nome do seu antigo trabalho', sobre: 'Seis lugares, às nove', x: 'Eles nunca souberam que você cozinhava. Um deles comia o seu almoço da geladeira e jurava que não.', ops: [
    { r: 'Servir aquele almoço, igualzinho', m: { feliz: 6, rep: 1 }, t: 'Um deles ficou vermelho na primeira garfada. Pagou a conta da mesa inteira.' },
    { r: 'Servir o melhor da casa', m: { meu: -6, rep: 3 }, t: 'Perguntaram há quanto tempo você fazia isso. Você disse "desde a geladeira".' }] },
  { id: 'arrumar', espera: 5, quando: c => c.conf.a < 40 || c.conf.b < 40 || c.conf.c < 40, peso: 3, t: 'Alguém deixou o jornal aberto nos classificados', sobre: 'Na sua bancada', x: 'Há um círculo a lápis em volta de um anúncio. O lápis é desta cozinha.', ops: [
    { r: 'Fechar a casa e comer com a equipe', m: { d: -500, todos: 12 }, t: 'Cozinharam uns para os outros. Descobriu-se que ninguém gostava da música do rádio.' },
    { r: 'Perguntar um por um', m: { todos: 7, estresse: 4 }, t: 'Você ouviu coisas que preferia não ouvir. Anotou todas.' },
    { r: 'Dobrar o jornal e não dizer nada', m: { todos: -5 }, t: 'No dia seguinte havia outro jornal.' }] }
];
