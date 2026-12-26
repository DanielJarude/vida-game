/**
 * VIDA 71 · o programa de cozinha em dados: as noites, os jurados, quem disputa e os imprevistos (folha).
 * Cada temporada sorteia quatro noites, dois jurados, quatro adversários e um ingrediente; a segunda evita os da primeira.
 */
import type { Caso71 } from '../retrato71';
import type { Papel71 } from './pratos71';

export type Tres71 = [preparo: number, fogo: number, montagem: number];
export interface Prato71 { n: string; d: string; pede: Tres71; v: Tres71; ousa?: true; mem?: true; /** Tem creme, molho ou massa que pode talhar. */ creme?: true; cor: string }
export interface CtxNoite71 {
  /** O prato de um papel no país do programa, no país de nascimento e no país estrangeiro sorteado. */ aqui: (p: Papel71) => string; berco: (p: Papel71) => string; longe: (p: Papel71) => string;
  caixa: string; paisLonge: string; /** Quem cozinhava na sua infância: "a sua mãe, Helena". */ quem: string; primeiro: string; oficio?: string;
}
export interface Noite71 { id: string; vez: 0 | 1 | 2 | 3; t: string; s: (c: CtxNoite71) => string; mins?: number; /** O que pesa mais na nota desta noite (sabor, técnica, beleza), somado aos jurados. */ peso?: Tres71; pesa?: string; pratos: (c: CtxNoite71) => [Prato71, Prato71, Prato71] }

const simples = (n: string, d: string, cor: string, m: Partial<Prato71> = {}): Prato71 => ({ n, d, pede: [10, 20, 15], v: [7.6, 6, 6], cor, ...m });
const medio = (n: string, d: string, cor: string, m: Partial<Prato71> = {}): Prato71 => ({ n, d, pede: [20, 20, 15], v: [8.2, 7.6, 7.1], cor, ...m });
const ousado = (n: string, d: string, cor: string, m: Partial<Prato71> = {}): Prato71 => ({ n, d, pede: [30, 20, 20], v: [8.6, 9.5, 9.4], ousa: true, cor, ...m });
const longo = (n: string, d: string, cor: string, m: Partial<Prato71> = {}): Prato71 => ({ n, d, pede: [15, 45, 10], v: [9.8, 9, 7.5], ousa: true, cor, ...m });
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const baixo = (x: string) => x.charAt(0).toLowerCase() + x.slice(1);

export const NOITES71: Noite71[] = [
  { id: 'caixa', vez: 0, t: 'A caixa fechada', s: c => `Dentro da caixa, só isto: ${c.caixa}.`, pratos: c => [
    simples(`${cap(c.caixa)} com ovo mole`, 'Simples. Sobra tempo para errar.', '#b9cf7a'), medio(`Bolinho de ${c.caixa} com queijo`, 'Todo mundo gosta. O óleo não perdoa.', '#d9a552'), ousado(`${cap(c.caixa)} em três texturas`, 'Se der certo, ninguém esquece.', '#8fb56a', { creme: true })] },
  { id: 'feira', vez: 0, t: 'Uma sacola de feira', s: () => 'Dez minutos na feira, uma sacola e o que couber nela.', pratos: c => [
    simples(c.aqui('dia'), 'O que todo mundo sabe fazer e pouca gente faz bem.', '#caa15a'), medio(`Torta aberta de ${c.caixa}`, 'Cabe na sacola e enche a mesa.', '#d58b3f'), ousado(c.aqui('mao'), 'Feito à mão, com o relógio olhando.', '#e8c98f', { creme: true })] },
  { id: 'sobras', vez: 0, t: 'O que sobrou de ontem', s: c => `A geladeira tem arroz frio, um frango pela metade e ${c.caixa} demais.`, pratos: c => [
    simples('Arroz mexido com o frango', 'Quinze minutos e uma panela só.', '#d8b75e'), medio(`Frango refogado com ${c.caixa}`, 'Ninguém vai dizer que é resto.', '#c98a4a'), ousado(`Rolinho de frango e ${c.caixa}`, 'Da geladeira para a vitrine.', '#c4a86a')] },
  { id: 'ovo', vez: 0, t: 'Seis ovos', s: () => 'Seis ovos, sal e uma frase do diretor: "Surpreenda."', pratos: c => [
    simples('Omelete dobrada', 'Um minuto a mais e acabou.', '#f0cf5a'), medio(`Ovos assados com ${c.caixa}`, 'O forno trabalha, você vigia.', '#e2a53a'), ousado('Suflê alto', 'Sobe, se ninguém bater a porta.', '#f3dc8a', { creme: true })] },
  { id: 'memoria', vez: 1, t: 'O prato que criou você', s: c => `Os jurados querem saber de onde você veio. Você pensou n${c.quem}.`, pratos: c => [
    simples(c.berco('dia'), 'O jantar de quase toda noite da sua infância.', '#8a5a3a', { mem: true, v: [8.5, 6, 5.4] }), medio(c.berco('festa'), 'A panela grande, a que só saía com visita.', '#e0a93a', { mem: true }), ousado(c.berco('mao'), 'Feito do zero, para quem confia na mão.', '#e8c98f')] },
  { id: 'criancas', vez: 1, t: 'Vinte crianças com fome', s: () => 'Hoje a plateia tem oito anos e fala o que pensa. O prato bonito vale mais.', peso: [0, -0.15, 0.15], pesa: 'A beleza pesa mais hoje', pratos: c => [
    simples('Panqueca com cara de bicho', 'O sucesso depende das orelhas.', '#e9b765', { v: [7.4, 6, 7.6] }), medio(`Bolinhas de ${c.caixa} disfarçado`, 'Ninguém pode saber o que tem dentro.', '#c8893f'), ousado('Casa de massa com telhado de queijo', 'Se cair antes da mesa, você conserta com molho.', '#d86f3a', { pede: [25, 15, 30] })] },
  { id: 'brasa', vez: 1, t: 'Só fogo de lenha', s: () => 'Desligaram o gás. Há lenha, grelha e fumaça.', pratos: c => [
    simples(`${cap(c.caixa)} na brasa`, 'Pouca coisa na frente do fogo.', '#8a6a3a', { pede: [10, 30, 10], v: [7.8, 6.6, 6] }), medio('Peixe na folha', 'A folha avisa quando está pronto. Baixinho.', '#7fa06a', { pede: [15, 30, 10] }), longo('Carne no fogo baixo', 'A paciência é o tempero.', '#7a3d22')] },
  { id: 'longe', vez: 1, t: 'Outro país na panela', s: c => `O envelope diz: ${c.paisLonge}. A receita não veio junto.`, pratos: c => [
    simples(c.longe('dia'), 'O básico de lá, com o que você acha que é.', '#cf9d57'), medio(c.longe('salao'), 'Um clássico. Alguém em casa vai conferir.', '#d9743f'), ousado(c.longe('mao'), 'Você nunca viu ninguém fazer. Vai fazer.', '#e5cda0')] },
  { id: 'sem_sal', vez: 1, t: 'Nem sal, nem açúcar', s: () => 'Tiraram os dois da despensa. Sobrou o resto do mundo.', peso: [0.15, -0.1, -0.05], pesa: 'O sabor pesa mais hoje', pratos: c => [
    simples(`Sopa de ${c.caixa} com ervas`, 'As ervas fazem o serviço.', '#7d9c5a'), medio('Peixe com limão e gengibre', 'O azedo engana a língua.', '#e6d38a'), ousado('Frango com crosta de especiarias', 'Dezesseis potes abertos na bancada.', '#b5602c')] },
  { id: 'salao', vez: 2, t: 'Trinta pratos, em dupla', s: () => 'Um salão cheio e uma pessoa ao seu lado. Quem?', pratos: c => [
    medio(c.aqui('salao2'), 'Rende, aguenta esperar e não assusta.', '#c98a4a', { pede: [20, 25, 10] }), medio(c.aqui('salao'), 'O cheiro chega antes do garçom.', '#e2733a', { pede: [20, 35, 15], v: [9, 8.2, 8.1] }), ousado('Peixe em crosta de sal', 'Quebrado na mesa, na frente de todo mundo.', '#e9e2d0', { pede: [25, 35, 20], v: [9, 9.5, 9.5] })] },
  { id: 'casamento', vez: 2, t: 'Um casamento de verdade', s: () => 'Oitenta convidados, dois noivos nervosos e uma pessoa para dividir a cozinha.', peso: [0, -0.1, 0.1], pesa: 'A beleza pesa um pouco mais', pratos: c => [
    medio(c.aqui('festa'), 'Ninguém reclama do que conhece.', '#d6a24a', { pede: [20, 25, 10] }), medio(c.aqui('salao'), 'O pai da noiva pediu este.', '#df7d3e', { pede: [20, 35, 15], v: [9, 8.2, 8.1] }), ousado('Folhado de carne com o nome dos noivos', 'O nome em massa. Confira a grafia.', '#d8b071', { pede: [35, 25, 25], v: [8.8, 9.5, 9.7], creme: true })] },
  { id: 'escola', vez: 2, t: 'O almoço da escola', s: () => 'Cem bandejas, orçamento de merenda e alguém para ajudar.', peso: [0.1, 0, -0.1], pesa: 'O sabor pesa mais, e enfeite não conta', pratos: c => [
    medio(c.aqui('dia'), 'Feito para cem, tem de sair igual em cada bandeja.', '#c79a55', { pede: [20, 25, 10] }), medio(`Escondidinho de ${c.caixa}`, 'Escondido é a palavra certa.', '#e0b25c', { pede: [25, 30, 10], v: [8.9, 8.2, 7.4], creme: true }), ousado(c.aqui('longo'), 'Para cem pessoas. Ninguém pediu, e você ofereceu.', '#8c4a2a', { pede: [20, 45, 15], v: [9.6, 9.3, 8.4] })] },
  { id: 'trem', vez: 2, t: 'A cozinha do trem', s: () => 'Um vagão, duas bocas de fogo e curvas. Alguém precisa segurar as panelas.', pratos: c => [
    medio(c.aqui('salao2'), 'Feito para andar.', '#c78f4c', { pede: [20, 25, 10] }), medio('Risoto que não para de balançar', 'Quem mexe é o trem.', '#ecd9a0', { pede: [15, 35, 15], v: [8.9, 8.4, 7.9], creme: true }), ousado('Camarão flambado em movimento', 'O maquinista foi avisado.', '#ef8a5a', { pede: [25, 30, 25], v: [9, 9.5, 9.5] })] },
  { id: 'final_doce', vez: 3, t: 'A final', s: () => 'Um prato só, e ninguém para dividir a culpa.', pratos: c => [
    medio(c.berco('doce'), 'O doce da casa onde você cresceu. Você sabe quando está certo.', '#f0dc6a', { mem: true, creme: true, pede: [20, 20, 20], v: [9, 8, 8] }), ousado(`${cap(c.caixa)}, de novo`, 'O ingrediente da primeira noite, agora do seu jeito.', '#9cc070', { pede: [25, 20, 20], v: [8.5, 9.1, 9.1] }), longo(c.aqui('longo'), 'Um dia de panela em uma hora de pressão.', '#7a3d22')] },
  { id: 'final_primeiro', vez: 3, t: 'A final: o primeiro prato', s: c => `Os jurados pediram o prato da sua estreia, "${c.primeiro}", com tudo o que você aprendeu.`, pratos: c => [
    medio(`${c.primeiro}, igual`, 'Igual, só que agora certo.', '#cfa65a', { pede: [20, 20, 15], v: [8.8, 8.3, 7.9] }), ousado(`${c.primeiro}, virado do avesso`, 'O mesmo gosto, com outra forma.', '#b77fb0', { pede: [25, 20, 25], v: [8.7, 9.2, 9.5], creme: true }), longo(`${c.primeiro} e ${baixo(c.aqui('longo'))}`, 'Os dois na mesma mesa. Ninguém fez isso até hoje.', '#8a4a30', { pede: [20, 45, 15], v: [9.6, 9.5, 8.4] })] },
  { id: 'final_mesa', vez: 3, t: 'A final: a mesa inteira', s: () => 'Doze lugares. Quem já saiu do programa volta para comer.', pratos: c => [
    medio(c.berco('festa'), 'Feito para mesa cheia, por quem cresceu numa.', '#dba545', { mem: true, pede: [15, 30, 15], v: [9, 8, 7.8] }), ousado('Três pratos pequenos', 'Um para cada noite que você sobreviveu.', '#c7a0c0', { pede: [30, 15, 25], v: [8.7, 9.2, 9.6] }), longo(c.aqui('longo'), 'Chega à mesa inteiro, e a mesa faz silêncio.', '#7d3f26')] }
];

/** Quem julga: um do lado do sabor, outro do lado da técnica. `w`: quanto pesa sabor, técnica e beleza. */
export interface Jurado71 { lado: 0 | 1; s: string; w: Tres71; mem?: number; ousa?: number; honesta?: number; disfarce?: number; folga?: number; simples?: number; falas: Record<'nada' | 'cru' | 'passou' | 'corte' | 'monta' | 'x', string> }
export const JURADOS71: Record<string, Jurado71> = {
  sabor: { lado: 0, s: 'Quer sabor e história. Perdoa prato torto.', w: [0.75, 0.15, 0.1], mem: 0.7, honesta: 1, falas: { nada: 'Limpei o prato. Olhe.', cru: 'Está cru no meio. E você sabia.', passou: 'O fogo falou mais alto que você.', corte: 'O gosto está lá. Os pedaços, cada um de um tamanho.', monta: 'Gostoso. Parece que caiu no prato, mas gostoso.', x: 'Eu conheço essa mesa. Já sentei nela.' } },
  rustico: { lado: 0, s: 'Quer comida de verdade. Desconfia de enfeite.', w: [0.72, 0.28, 0], ousa: -0.3, simples: 0.7, honesta: 0.6, falas: { nada: 'Isto é jantar. Não mude nada.', cru: 'Volte para o fogo. Os dois, você e o prato.', passou: 'Passou, mas eu raspo o fundo. Gosto do fundo.', corte: 'Quem picou isto estava com raiva de quem?', monta: 'Não ligo para a cara. O garfo também não liga.', x: 'Tem gosto de casa com gente dentro.' } },
  novidade: { lado: 0, s: 'Quer surpresa. Boceja com receita conhecida.', w: [0.45, 0.35, 0.2], ousa: 0.9, simples: -0.5, falas: { nada: 'Não sei o que comi. Quero de novo.', cru: 'Surpresa, sim. Desse tipo, não.', passou: 'A ideia é ótima. Pena que virou carvão.', corte: 'A cabeça foi longe e a faca ficou.', monta: 'O futuro chegou desarrumado.', x: 'Eu já comi isto. Umas mil vezes.' } },
  tecnica: { lado: 1, s: 'Quer técnica e beleza. Não perdoa disfarce.', w: [0.15, 0.5, 0.35], ousa: 0.3, disfarce: -2, falas: { nada: 'Correto. Não me peça para repetir a palavra.', cru: 'Isto precisava de fogo, e não de aplauso.', passou: 'Passou. Um minuto é um minuto.', corte: 'A faca. Treine a faca.', monta: 'O prato também se come com os olhos. Hoje eu jejuei.', x: 'O que é que este molho está escondendo?' } },
  olho: { lado: 1, s: 'Come com os olhos. Desculpa quase tudo, se for lindo.', w: [0.25, 0.25, 0.5], disfarce: -0.4, falas: { nada: 'Eu penduraria na sala.', cru: 'Bonito por fora. Dentro ainda está pensando.', passou: 'O preto emagrece, mas não no peixe.', corte: 'Cada pedaço veio de uma cidade diferente.', monta: 'Fecho os olhos e melhora. Isso não é elogio.', x: 'Bonito truque. Vi a costura.' } },
  relogio: { lado: 1, s: 'Quer o ponto exato e o prato na hora. Valoriza sobra de tempo.', w: [0.4, 0.5, 0.1], folga: 0.09, disfarce: -1.2, falas: { nada: 'No minuto. Eu marquei.', cru: 'Faltaram minutos. Você os gastou onde?', passou: 'Eu tenho cronômetro. Você tem forno. Um de nós estava olhando.', corte: 'Tamanhos diferentes cozinham em tempos diferentes. É conta.', monta: 'Correu no fim. Dá para ver a corrida no prato.', x: 'Você refez. Eu contei as panelas.' } }
};

/** Quem cozinha com você. `aj`: os minutos que tira de cada etapa quando vocês trabalham em dupla. */
export const RIVAIS71: Record<string, { s: string; b: number; v: number; aj: Tres71; diz: string }> = {
  merenda: { s: 'Cozinhou trinta anos numa escola', b: 6.9, v: 0.7, aj: [0, 15, 0], diz: 'Cuida do fogo: tira 15 minutos' },
  tudo_nada: { s: 'Ou acerta tudo, ou queima tudo', b: 6.5, v: 1.9, aj: [15, 0, 0], diz: 'Corta rápido: tira 15 minutos do preparo' },
  certinho: { s: 'Nunca sai do ponto, nunca surpreende', b: 6.4, v: 0.5, aj: [5, 5, 5], diz: 'Ajuda em tudo: tira 5 minutos de cada etapa' },
  vitrine: { s: 'Os pratos dão pena de comer', b: 6.7, v: 1.1, aj: [0, 0, 15], diz: 'Monta por você: tira 15 minutos' },
  bar: { s: 'Faz petisco num bar há vinte anos', b: 6.7, v: 0.9, aj: [10, 5, 0], diz: 'Adianta o corte e o óleo: tira 10 e 5 minutos' },
  caderno: { s: 'Mede tudo com uma balança de bolso', b: 6.6, v: 0.6, aj: [10, 0, 5], diz: 'Separa tudo medido: tira 10 e 5 minutos' },
  churrasco: { s: 'Só confia em fogo que dá para ver', b: 6.4, v: 1.4, aj: [0, 15, 0], diz: 'Toma conta da carne: tira 15 minutos do fogo' },
  estudante: { s: 'Largou a faculdade e ainda não contou em casa', b: 6.3, v: 1.6, aj: [5, 0, 10], diz: 'Tem mão leve: tira 5 e 10 minutos' },
  horta: { s: 'Trouxe as próprias ervas num pote de geleia', b: 6.8, v: 0.8, aj: [5, 10, 0], diz: 'Tempera e vigia: tira 5 e 10 minutos' }
};

export interface CtxCaso71 { noite: string; r: number; prato: Prato71; hab: number; trilha?: string; setor?: string; ano: number; confK: number; dupla: boolean }
export interface Sai71 { soma?: Tres71; txt: string }
export interface OpCaso71 { r: string; ef: string; gasta?: number; soma?: Tres71; conf?: number; pub?: number; disfarce?: true; honesta?: true; txt?: string; /** Meio a meio, ou a chance dita no botão. */ sorte?: { p: number; bem: Sai71; mal: Sai71 }; se?: (c: CtxCaso71) => string | undefined }
export interface CasoCoz71 extends Caso71<CtxCaso71> { t: string; ops: OpCaso71[] }
const k = (id: string, t: string, ops: OpCaso71[], mais: Partial<CasoCoz71> = {}): CasoCoz71 => ({ id, t, ops, ...mais });
const cinco = (r: string, txt: string, m: Partial<OpCaso71> = {}): OpCaso71 => ({ r, ef: 'Gasta 5 minutos', gasta: 5, txt, ...m });
const naoFinal = (c: CtxCaso71) => c.r < 3;

export const IMPREVISTOS71: CasoCoz71[] = [
  k('oleo', 'O óleo espirrou na sua mão esquerda.', [
    cinco('Lavar e enfaixar', 'Água fria, gaze, de volta à bancada.'),
    { r: 'Seguir com a mão doendo', ef: 'O corte fica pior', soma: [0, -1.2, -0.5], txt: 'Você terminou com uma mão e meia.' },
    { r: 'Pedir a {k} que segure a panela', ef: '{k} perde tempo e fica mais perto de você', conf: 10, soma: [0, -0.3, 0], txt: '{k} segurou o cabo sem perguntar nada.', se: c => (c.confK < 32 ? '{k} finge que não ouve' : undefined) }]),
  k('frigideira', '{k} levou a sua frigideira sem pedir.', [
    cinco('Ir lá pegar de volta', '{k} devolveu com o próprio ovo ainda dentro.', { conf: -3 }),
    { r: 'Emprestar em troca da faca boa', ef: 'O fogo piora; o corte melhora', soma: [-0.7, 0.8, 0], conf: 4, txt: 'Você cortou como nunca e fritou numa panela de sopa.' },
    { r: 'Improvisar numa assadeira', ef: 'Meio a meio: doura melhor ou gruda', sorte: { p: 0.5, bem: { soma: [0.8, 0, 0], txt: 'A assadeira dourou tudo por igual. {k} veio olhar.' }, mal: { soma: [-1, 0, -0.8], txt: 'Grudou. Você serviu a parte que saiu.' } } }]),
  k('passados', 'Metade da sua caixa está passada.', [
    cinco('Aproveitar só o miolo bom', 'Você limpou tudo até sobrar só o que prestava.'),
    { r: 'Servir porções menores', ef: 'O prato fica vazio', soma: [0, 0, -1.3], txt: 'Um prato enorme com pouca coisa no meio. {j} procurou o resto.' },
    { r: 'Usar tudo e caprichar no tempero', ef: 'O sabor cai; {j} costuma perceber', soma: [-0.4, 0, 0], disfarce: true, txt: 'Cominho, limão e fé.' }], { quando: c => ['caixa', 'sobras', 'feira'].includes(c.noite), peso: 3 }),
  k('sem_sal_k', '{k} ficou sem sal e olha para o seu pote.', [
    cinco('Levar o pote', 'Você atravessou a cozinha com o pote na mão. A plateia aplaudiu o sal.', { conf: 16, pub: 4, ef: 'Gasta 5 minutos; {k} não esquece' }),
    { r: 'Fingir que não ouviu', ef: 'Nada muda no seu prato; {k} percebe', conf: -16, pub: -4, txt: '{k} serviu sem sal. E olhou para você ao servir.' }], { quando: c => c.noite !== 'sem_sal' && !c.dupla }),
  k('pergunta', 'A câmera chegou perto. "Quem fazia esse prato para você?"', [
    cinco('Contar enquanto cozinha', 'Você contou da janela embaçada e da panela amassada. {i} parou de escrever.', { ef: 'Gasta 5 minutos; {i} escuta', honesta: true, pub: 5 }),
    { r: 'Falar sem tirar o olho da panela', ef: 'A mão se distrai um pouco', soma: [0, -0.6, 0], pub: 1, txt: 'Você disse um nome. E mais nada. Saiu no comercial.' },
    { r: 'Pedir para falar depois', ef: 'Você não perde tempo; o prato perde a história', soma: [-0.4, 0, 0], txt: 'A câmera foi até {k}, que nunca nega conversa.' }], { quando: c => !!c.prato.mem, peso: 3 }),
  k('chama', 'A chama do seu fogão baixou sozinha.', [
    cinco('Mudar tudo para a outra boca', 'Panela quente, pano molhado, boca nova.'),
    { r: 'Tampar e confiar', ef: 'Meio a meio: cozinha no vapor ou fica cru', sorte: { p: 0.5, bem: { soma: [0.6, 0, 0], txt: 'O vapor fez o serviço. Você destampou como quem abre um presente.' }, mal: { soma: [-1.4, 0, 0], txt: 'Você destampou, olhou e tampou de novo.' } } },
    { r: 'Terminar no fogão de {k}', ef: 'Resolve; o seu prato chega desarrumado', soma: [0, 0, -0.9], conf: 5, txt: '{k} abriu espaço. Na volta, metade do molho ficou no caminho.', se: c => (c.confK < 40 ? '{k} está usando as seis bocas. Diz que está' : undefined) }], { quando: c => c.noite !== 'brasa' }),
  k('atras', '{j} parou atrás de você e não disse nada.', [
    cinco('Oferecer uma colher para provar', '"Menos fogo, mais paciência." Foi a frase mais longa da noite.', { ef: 'Gasta 5 minutos; pode vir uma dica', soma: [0, 0.8, 0] }),
    { r: 'Continuar como se não houvesse ninguém', ef: 'Meio a meio: firmeza ou tremor', sorte: { p: 0.5, bem: { soma: [0, 0.6, 0], txt: 'Você nem respirou diferente. {j} anotou.' }, mal: { soma: [0, -1, -0.5], txt: 'A faca escorregou justo aí.' } } }]),
  k('leva', 'A primeira leva passou do ponto. Doze pratos.', [
    { r: 'Jogar fora e refazer', ef: 'Gasta 10 minutos', gasta: 10, txt: 'Doze pratos no lixo. Doze pratos novos.' },
    { r: 'Cortar as bordas e cobrir com molho', ef: 'Fica bonito; {j} costuma perceber', disfarce: true, txt: 'De longe, ninguém diria. {j} pediu para ver de perto.' },
    { r: 'Servir e avisar os jurados', ef: 'O sabor cai um pouco; {i} respeita', soma: [-1, 0, 0], honesta: true, pub: 3, txt: '"Passou. Fui eu." {i} anotou alguma coisa e sublinhou.' }], { quando: c => c.dupla, peso: 3 }),
  k('tempero_dupla', '{k} quer mudar o tempero no meio do serviço.', [
    cinco('Provar juntos e decidir', 'Duas colheres, uma careta, um acordo.', { conf: 6 }),
    { r: 'Deixar mudar', ef: 'Meio a meio: acerta ou estraga', conf: 8, sorte: { p: 0.5, bem: { soma: [0.9, 0, 0], txt: 'Era o que faltava. Você fingiu que já sabia.' }, mal: { soma: [-1.2, 0, 0], txt: 'Cravo. Muito cravo.' } } },
    { r: 'Dizer não', ef: 'O sabor fica; {k} trabalha de cara fechada', soma: [0, -0.5, -0.6], conf: -10, txt: 'O resto do serviço foi em silêncio, e os pratos saíram tortos.' }], { quando: c => c.dupla, peso: 3 }),
  k('alergia', 'O salão devolveu seis pratos: alergia a pimenta.', [
    { r: 'Fazer seis novos', ef: 'Gasta 10 minutos', gasta: 10, txt: 'Seis pratos novos, seis nomes escritos na fita.' },
    { r: 'Tirar a pimenta de tudo', ef: 'Ninguém passa mal; o sabor cai', soma: [-1, 0, 0], txt: 'Ficou seguro. Ficou um pouco triste também.' },
    { r: 'Servir uma salada no lugar e explicar', ef: 'O conjunto perde beleza; {i} respeita', soma: [0, 0, -1.4], honesta: true, pub: 3, txt: 'Você foi às seis mesas pedir desculpa em pessoa.' }], { quando: c => ['salao', 'casamento'].includes(c.noite), peso: 3 }),
  k('noivo', 'O noivo entrou na cozinha para desistir.', [
    cinco('Dar um prato e uma cadeira a ele', 'Ele comeu, respirou e voltou para a festa. O casamento é seu também.', { pub: 6 }),
    { r: 'Pedir a {k} que converse', ef: '{k} some por um tempo; a montagem sofre', soma: [0, 0, -0.9], conf: 5, txt: '{k} falou de três casamentos próprios. Funcionou por contraste.' },
    { r: 'Apontar a porta e a panela', ef: 'Meio a meio: ele ri ou chora no molho', sorte: { p: 0.5, bem: { soma: [0, 0.4, 0], txt: 'Ele riu, foi embora e contou no discurso.' }, mal: { soma: [-0.9, 0, 0], txt: 'O molho ficou salgado demais.' } } }], { quando: c => c.noite === 'casamento', peso: 5 }),
  k('bandejas', 'Cem crianças chegaram quinze minutos antes.', [
    { r: 'Servir em duas levas', ef: 'Gasta 5 minutos', gasta: 5, txt: 'A primeira leva fez propaganda para a segunda.' },
    { r: 'Pôr as crianças para montar o prato', ef: 'Meio a meio: vira festa ou vira guerra', pub: 5, sorte: { p: 0.5, bem: { soma: [0, 0, 1], txt: 'Cem pratos diferentes, cem autores orgulhosos.' }, mal: { soma: [0, 0, -1.4], txt: 'Havia purê no ventilador.' } } },
    { r: 'Abaixar o fogo e deixar esperar', ef: 'O ponto passa um pouco; ninguém se queima', soma: [-0.8, 0, 0], txt: 'Batucaram nas mesas o tempo todo. No ritmo certo, aliás.' }], { quando: c => c.noite === 'escola', peso: 5 }),
  k('curva', 'Uma curva fechada, e a panela maior andou.', [
    { r: 'Segurar com o corpo', ef: 'A roupa perde; o prato, não', soma: [0, -0.4, 0], pub: 3, txt: 'Você terminou a noite com molho até o cotovelo.' },
    cinco('Pedir ao maquinista que diminua', 'Ele diminuiu e pediu um prato.'),
    { r: 'Servir em tigelas fundas', ef: 'A beleza cai; nada derrama', soma: [0.2, 0, -1], txt: 'As tigelas eram de cachorro. Lavadas.' }], { quando: c => c.noite === 'trem', peso: 5 }),
  k('creme', 'Faltam oito minutos e o creme talhou.', [
    { r: 'Fazer outro', ef: 'Gasta 10 minutos', gasta: 10, txt: 'Você nem piscou. Outra tigela, outro creme.' },
    { r: 'Transformar em farofa', ef: 'Meio a meio: vira ideia ou vira erro', sorte: { p: 0.5, bem: { soma: [1, 1, 0.5], txt: 'Ficou melhor que o creme. Você nunca vai contar isso a ninguém.' }, mal: { soma: [-1.5, -1.5, 0], txt: 'Ficou com cara de creme talhado com farinha.' } } },
    { r: 'Olhar para {k}', ef: '{k} pode saber o que fazer', conf: 4, txt: '"Gelo! Bate com gelo!" O creme voltou. A produção fingiu que não viu.', se: c => (c.confK < 52 ? '{k} está de braços cruzados' : undefined) }], { quando: c => !!c.prato.creme, peso: 3 }),
  k('luz', 'A luz caiu. Dois minutos no escuro.', [
    cinco('Esperar com a mão na tampa', 'Você contou até cento e vinte, em voz baixa.'),
    { r: 'Montar no escuro', ef: 'O prato sai torto', soma: [0, 0, -1.4], txt: 'A luz voltou e o molho estava na toalha.' },
    { r: 'Acender o maçarico', ef: 'Meio a meio: salva o ponto ou queima', sorte: { p: 0.5, bem: { soma: [0.8, 0.4, 0], txt: 'Um fogo azul no estúdio escuro. A plateia ficou em pé.' }, mal: { soma: [-1.3, 0, -0.3], txt: 'Você acertou o prato e um pedaço do pano.' } } }]),
  k('cabeca_nao', 'Na primeira fileira, a sua gente fez que não com a cabeça.', [
    cinco('Provar tudo de novo', 'Faltava sal. Viram de longe, pela sua cara.', { ef: 'Gasta 5 minutos; o sabor pode subir', soma: [0.5, 0, 0] }),
    { r: 'Confiar em você', ef: 'Meio a meio: orgulho ou teimosia', sorte: { p: 0.5, bem: { soma: [0.4, 0.6, 0], txt: 'Era com a pessoa da cadeira ao lado.' }, mal: { soma: [-1.2, 0, 0], txt: 'Faltava sal. A sua gente sempre sabe.' } } }], { quando: c => c.r === 3, peso: 3 }),
  k('rachou', 'O prato grande, o da apresentação, rachou.', [
    cinco('Servir na tábua de madeira', 'Ficou com cara de que sempre foi essa a ideia.'),
    { r: 'Virar o rachado para trás', ef: '{j} costuma dar a volta na mesa', disfarce: true, txt: '{j} deu a volta na mesa.' },
    { r: 'Usar um prato comum', ef: 'A beleza cai', soma: [0, 0, -1.2], txt: 'Um prato branco de refeitório. {i} sorriu; {j}, não.' }]),
  k('receita_igual', '{k} está fazendo o mesmo prato que você.', [
    cinco('Mudar o acompanhamento', 'O seu ficou parecido só até a metade.'),
    { r: 'Fazer melhor', ef: 'Meio a meio: comparam a seu favor ou contra', sorte: { p: 0.5, bem: { soma: [0.4, 0.6, 0.3], txt: 'Provaram os dois. Voltaram ao seu.' }, mal: { soma: [-0.4, -0.6, -0.4], txt: 'Provaram os dois. Terminaram o de {k}.' } } },
    { r: 'Combinar com {k} quem muda', ef: '{k} fica mais perto; você ajusta o tempero', soma: [-0.4, 0, 0], conf: 9, txt: 'Cara ou coroa com uma tampa de garrafa. Você perdeu e ganhou um aliado.' }], { quando: naoFinal }),
  k('crianca_prova', 'Um menino da plateia cuspiu a sua amostra.', [
    { r: 'Perguntar o que faltou', ef: 'Gasta 5 minutos; o sabor sobe', gasta: 5, soma: [0.7, 0, 0], pub: 4, txt: '"Está com gosto de adulto." Você entendeu na hora.' },
    { r: 'Pôr mais queijo', ef: 'O sabor sobe um pouco; a técnica cai', soma: [0.4, -0.7, 0], txt: 'O queijo resolve muita coisa e encerra várias conversas.' },
    { r: 'Cuidar da aparência', ef: 'A beleza sobe; o gosto fica como está', soma: [-0.3, 0, 0.8], txt: 'Você fez um chapéu de cenoura. Ele comeu o chapéu.' }], { quando: c => c.noite === 'criancas', peso: 5 }),
  k('vento_brasa', 'O vento virou, e a fumaça veio toda para você.', [
    cinco('Mudar a grelha de lugar', 'Quatro pessoas, uma grelha quente e muita coordenação.'),
    { r: 'Aguentar de olho fechado', ef: 'A montagem sofre', soma: [0.2, 0, -1], txt: 'Você chorou o tempo todo. A produção pôs música.' },
    { r: 'Abafar com folha verde', ef: 'Meio a meio: defuma bem ou apaga', sorte: { p: 0.5, bem: { soma: [0.9, 0, 0], txt: 'O defumado saiu de propósito, para todos os efeitos.' }, mal: { soma: [-1.1, 0, 0], txt: 'O fogo apagou educadamente.' } } }], { quando: c => c.noite === 'brasa', peso: 5 }),
  k('traducao', 'O pote importado tem um rótulo que ninguém lê.', [
    { r: 'Provar na ponta da colher', ef: 'Gasta 5 minutos; sem susto', gasta: 5, txt: 'Era doce. Você ia pôr no peixe.' },
    { r: 'Usar assim mesmo', ef: 'Meio a meio: acerta sem saber', sorte: { p: 0.5, bem: { soma: [1, 0.3, 0], txt: '{i} perguntou que tempero era. Você disse que era segredo. Era mesmo.' }, mal: { soma: [-1.3, 0, 0], txt: 'Era doce.' } } },
    { r: 'Trocar pelo tempero daqui', ef: 'Seguro; perde a graça de lá', soma: [0, -0.8, 0], txt: 'O prato ganhou dupla nacionalidade.' }], { quando: c => c.noite === 'longe', peso: 5 }),
  k('contrabando', 'Você achou um saquinho de sal no bolso do avental.', [
    { r: 'Entregar aos jurados', ef: '{i} respeita; o público também', honesta: true, pub: 5, txt: 'Ninguém sabia de quem era. Agora sabem de quem não é.' },
    { r: 'Usar só uma pitada', ef: 'O sabor sobe; {j} costuma perceber', soma: [0.9, 0, 0], disfarce: true, txt: 'Uma pitada é uma pitada. {j} passou o dedo no prato.' },
    { r: 'Guardar de volta', ef: 'Nada muda', txt: 'Você cozinhou a noite inteira com a mão longe do bolso.' }], { quando: c => c.noite === 'sem_sal', peso: 5 }),
  k('gema', 'O quinto ovo tinha duas gemas. O sexto caiu no chão.', [
    { r: 'Refazer a conta com o que sobrou', ef: 'Gasta 5 minutos', gasta: 5, txt: 'Duas gemas valem por dois. Você decidiu isso sem consultar ninguém.' },
    { r: 'Pedir um ovo a {k}', ef: '{k} cobra depois', conf: 6, soma: [0, -0.2, 0], txt: '{k} deu o ovo e fez você repetir "obrigado" para a câmera.', se: c => (c.confK < 35 ? '{k} contou os próprios ovos em voz alta' : undefined) },
    { r: 'Servir menor', ef: 'A beleza cai', soma: [0, 0, -1.1], txt: 'Pequeno, disse {j}. Discreto, você respondeu.' }], { quando: c => c.noite === 'ovo', peso: 5 }),
  k('mao_velha', 'Pediram que você repetisse o gesto, para a câmera.', [
    { r: 'Repetir devagar e explicar', ef: 'Gasta 5 minutos; o público aprende e gosta', gasta: 5, pub: 6, txt: 'Trinta mil pessoas cortaram cebola daquele jeito na mesma semana.' },
    { r: 'Fazer no seu ritmo', ef: 'A técnica aparece', soma: [0, 0.4, 0], txt: 'A câmera não conseguiu acompanhar. Pôs em câmera lenta.' }], { quando: c => c.hab >= 55, peso: 2 }),
  k('corte_k_medico', '{k} cortou o dedo, e você sabe fazer curativo.', [
    { r: 'Largar tudo e atender', ef: 'Gasta 5 minutos; {k} não esquece, nem o público', gasta: 5, conf: 18, pub: 6, txt: 'Três pontos falsos e uma piada. {k} voltou à bancada com um dedal de gaze.' },
    { r: 'Explicar de longe', ef: 'Você não perde tempo', conf: 5, soma: [0, -0.3, 0], txt: '"Aperta. Mais. Agora conta até sessenta." {k} contou em voz alta.' }], { quando: c => c.setor === 'saude', peso: 5 }),
  k('fogao_quebra', 'O forno de {k} parou, e você entende disso.', [
    { r: 'Olhar o forno', ef: 'Gasta 5 minutos; {k} não esquece', gasta: 5, conf: 16, pub: 5, txt: 'Era um fio. Você consertou com a ponta da faca de pão.' },
    { r: 'Dizer onde é o defeito', ef: 'Você não perde tempo', conf: 6, soma: [0, -0.2, 0], txt: '{k} levou um choque pequeno e agradeceu grande.' },
    { r: 'Seguir no seu prato', ef: 'Nada muda; {k} sabe que você sabia', conf: -12, pub: -3, txt: '{k} assou na bancada do lado, olhando.' }], { quando: c => ['manutencao', 'construcao'].includes(c.setor ?? ''), peso: 5 }),
  k('ajudante', 'Mandaram um ajudante de dezessete anos para a sua bancada.', [
    { r: 'Ensinar de verdade', ef: 'Gasta 5 minutos; o corte melhora', gasta: 5, soma: [0, 0.7, 0], pub: 4, txt: 'Ele cortou tudo igual. Escreveu o seu nome no avental dele.' },
    { r: 'Deixar com a louça', ef: 'Nada muda no prato; o público repara', pub: -4, txt: 'A louça brilhou. O menino, menos.' },
    { r: 'Deixar temperar', ef: 'Meio a meio: talento ou excesso', sorte: { p: 0.5, bem: { soma: [0.9, 0, 0], txt: 'O menino tem mão. Você disse isso no ar.' }, mal: { soma: [-1, 0, 0], txt: 'Ele achou que colher era a de sopa.' } } }], { quando: c => c.r >= 1 && !c.dupla }),
  k('silencio_j', '{i} provou da panela e fez uma careta.', [
    cinco('Provar também e corrigir', 'Era amargo no fim. Uma colher de mel resolveu.', { soma: [0.5, 0, 0], ef: 'Gasta 5 minutos; o sabor sobe' }),
    { r: 'Perguntar se era cara boa', ef: 'O público gosta; o prato fica como está', pub: 5, txt: '"Era." E foi embora sem explicar.' },
    { r: 'Trocar o molho todo', ef: 'Gasta 10 minutos; a técnica sobe', gasta: 10, soma: [0.3, 0.8, 0], txt: 'Você nunca vai saber se precisava.' }]),
  k('cabelo', 'Há um fio de cabelo no prato pronto. Não é seu.', [
    { r: 'Refazer aquele prato', ef: 'Gasta 5 minutos', gasta: 5, txt: 'Você refez olhando para {k}, que ajeitou a touca.' },
    { r: 'Tirar com a pinça e seguir', ef: 'Ninguém vê; {j} costuma perceber', disfarce: true, txt: '{j} tem olhos de coruja.' },
    { r: 'Mostrar e avisar', ef: 'A beleza cai; {i} respeita', soma: [0, 0, -0.9], honesta: true, txt: '"Obrigado por não me deixar comer isso." Saiu uma nota e uma gargalhada.' }]),
  k('ultimo_minuto', '{k} terminou antes e está olhando para a sua bancada.', [
    { r: 'Pedir ajuda para montar', ef: 'A beleza sobe; {k} vai lembrar que ajudou', soma: [0, 0, 0.8], conf: 5, txt: 'Quatro mãos, um prato. {k} deu o último toque e uma opinião.', se: c => (c.confK < 45 ? '{k} abriu um pacote de biscoito e sentou' : undefined) },
    { r: 'Cobrir o prato com o corpo', ef: 'Nada muda; {k} acha graça', conf: -4, txt: 'Você montou curvado, como quem esconde uma prova.' },
    { r: 'Terminar conversando', ef: 'Meio a meio: relaxa ou esquece um item', conf: 6, sorte: { p: 0.5, bem: { soma: [0.3, 0.3, 0.3], txt: 'A conversa tirou o peso da mão.' }, mal: { soma: [-0.6, 0, -0.4], txt: 'O molho ficou na panela, ao lado, intacto.' } } }], { quando: naoFinal })
];
