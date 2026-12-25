/** VIDA 70 · os lugares, os extras e o que acontece na festa (só dados). */
import type { Pessoa, Vida } from '../tipos';
import type { Efeito70 } from './efeitos70';

export type Lugar70 = 'casa' | 'praca' | 'restaurante' | 'salao' | 'sitio';
export type ExtraDaFesta70 = 'banda' | 'foto' | 'bolo' | 'telao' | 'comida';
export const LUGARES70: Record<Lugar70, { nome: string; onde: string; preco: number; cabem: number; sobre: string; aberto?: boolean }> = {
  casa: { nome: 'Em casa', onde: 'em casa', preco: 300, cabem: 10, sobre: 'Cadeira emprestada e a sua música' },
  praca: { nome: 'No parque', onde: 'no parque', preco: 150, cabem: 14, sobre: 'Toalha no chão; se chover, choveu', aberto: true },
  restaurante: { nome: 'Num restaurante', onde: 'num restaurante', preco: 1200, cabem: 12, sobre: 'Ninguém lava louça' },
  salao: { nome: 'No salão do clube', onde: 'no salão do clube', preco: 3200, cabem: 24, sobre: 'Pista, cozinha e hora para acabar' },
  sitio: { nome: 'Num sítio com piscina', onde: 'num sítio', preco: 5200, cabem: 20, sobre: 'O dia inteiro, longe de tudo', aberto: true }
};
export const EXTRAS70: Record<ExtraDaFesta70, { nome: string; preco: number; sobre: string }> = {
  banda: { nome: 'Banda ao vivo', preco: 2400, sobre: 'A pista enche; quem senta perto não conversa' },
  foto: { nome: 'Fotógrafo', preco: 1500, sobre: 'Todo mundo guarda uma lembrança' },
  bolo: { nome: 'Bolo de três andares', preco: 700, sobre: 'O ânimo sobe mais' },
  telao: { nome: 'Mural com fotos antigas', preco: 250, sobre: 'Quem é da família se aproxima mais' },
  comida: { nome: 'Comida de sobra', preco: 900, sobre: 'Nada falta na mesa' }
};
/** Por convidado, em valor de base. */
export const POR_PESSOA70 = 70;

export interface CtxFesta70 {
  v: Vida; a?: Pessoa; b?: Pessoa; A: string; B: string;
  vieram: Pessoa[]; mesas: Pessoa[][]; lugar: Lugar70; extras: ExtraDaFesta70[]; motivo: string;
  /** O que há entre duas pessoas (ou entre você e uma). */
  brigados: (a: Pessoa, b: Pessoa) => boolean; exs: (a: Pessoa, b: Pessoa) => boolean; comigo: (p: Pessoa) => 'briga' | 'ex' | undefined;
  anos: (p: Pessoa) => number; familia: (p: Pessoa) => boolean; par?: Pessoa; livre: (p: Pessoa) => boolean;
}
/** `pazes`: você e A tentam voltar a se falar; `paz_ab`: A e B; `briga`: rompe com A; `briga_ab`: A e B pioram. */
export type ExtraDaCena70 = 'pazes' | 'paz_ab' | 'briga' | 'briga_ab' | 'par_ab';
export interface OpcaoFesta70 { id: string; rotulo: string; e: Efeito70; x?: ExtraDaCena70; diz: string; /** Quando as pazes não vêm. */ senao?: string }
export interface CenaFesta70 { id: string; titulo: string; /** Quem está na cena (depende das mesas); nada: a cena não cabe. */ quem: (c: CtxFesta70) => { a?: string; b?: string } | undefined; texto: (c: CtxFesta70) => string; opcoes: (c: CtxFesta70) => OpcaoFesta70[]; /** Nasce das mesas: vem antes das outras. */ mesa?: boolean }

const O = (id: string, rotulo: string, e: Efeito70, diz: string, x?: ExtraDaCena70, senao?: string): OpcaoFesta70 => ({ id, rotulo, e, diz, x, senao });
const dupla = (g: Pessoa[], f: (a: Pessoa, b: Pessoa) => boolean) => { for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) { if (f(g[i], g[j])) return { a: g[i].id, b: g[j].id }; } return undefined; };
const naMesma = (c: CtxFesta70, f: (a: Pessoa, b: Pessoa) => boolean) => { for (const m of c.mesas) { const d = dupla(m, f); if (d) return d; } return undefined; };
const um = (g: Pessoa[], f: (p: Pessoa) => boolean) => { const p = g.find(f); return p ? { a: p.id } : undefined; };
const adulto = (c: CtxFesta70, p: Pessoa) => c.anos(p) >= 18;

export const CENAS70: CenaFesta70[] = [
  /* ---- nascem de quem ficou perto de quem */
  { id: 'briga_mesa', mesa: true, titulo: 'Dois que não se falam, a mesma mesa', quem: c => naMesma(c, c.brigados), texto: c => `${c.A} e ${c.B} não se falam e ficaram na mesma mesa. O copo de ${c.B} bateu forte. A mesa inteira parou.`, opcoes: c => [
    O('fora', 'Chamar os dois para fora', { estresse: 3 }, `Levou vinte minutos e um guardanapo. ${c.A} e ${c.B} voltaram para a mesa falando do mesmo assunto.`, 'paz_ab', `${c.A} ouviu. ${c.B} foi embora antes do bolo. Pelo menos foi dito.`),
    O('troca', 'Trocar um deles de mesa, na hora', { a: 3, b: 3 }, `Você levou ${c.B} para "ver uma coisa" do outro lado. Ninguém acreditou, todo mundo agradeceu.`),
    O('deixa', 'Deixar que se resolvam', { a: -5, b: -5, feliz: -2 }, 'Resolveram aos gritos. A música subiu, mas todos já tinham ouvido.', 'briga_ab')] },
  { id: 'eu_mesa', mesa: true, titulo: 'Na sua mesa, a pessoa com quem você brigou', quem: c => um(c.mesas[0] ?? [], p => c.comigo(p) === 'briga'), texto: c => `${c.A} veio, sentou na sua mesa e ainda não olhou para você.`, opcoes: c => [
    O('fala', 'Puxar a cadeira e falar primeiro', { estresse: 2 }, `Você disse o que estava guardado. ${c.A} também. No fim, dividiram o último pedaço de bolo.`, 'pazes', `${c.A} escutou até o fim e disse que ainda não dava. Foi sem gritar.`),
    O('brinde', 'Agradecer a presença no brinde', { a: 6 }, `${c.A} levantou o copo. Foi pouco, e foi o primeiro gesto em muito tempo.`),
    O('cobra', 'Cobrar o que ficou para trás', { feliz: -3, estresse: 4 }, `A mesa esvaziou em volta de vocês. ${c.A} pegou o casaco e foi.`, 'briga')] },
  { id: 'ex_par', mesa: true, titulo: 'O passado sentou do lado', quem: c => c.par && naMesma(c, (a, b) => (a.id === c.par!.id && c.comigo(b) === 'ex') || (b.id === c.par!.id && c.comigo(a) === 'ex')), texto: c => `${c.A} e ${c.B} estão na mesma mesa e acabaram de perceber de onde se conhecem: de você.`, opcoes: () => [
    O('senta', 'Sentar entre os dois', { a: 3, b: 3, estresse: 3 }, 'Vinte minutos de conversa sobre o tempo, a comida e a estrada. Ninguém se machucou.'),
    O('conta', 'Contar logo a história engraçada', { a: 5, b: 2, feliz: 2 }, 'Os dois já sabiam a história, em versões diferentes. A comparação rendeu a melhor risada da noite.'),
    O('some', 'Fingir que não viu', { a: -6, b: -2 }, 'Todo mundo viu que você viu.')] },
  { id: 'separados', mesa: true, titulo: 'A mesma mesa, depois da separação', quem: c => naMesma(c, c.exs), texto: c => `${c.A} e ${c.B} já foram um casal. Hoje dividem a mesa, o sal e um silêncio.`, opcoes: c => [
    O('foto', 'Chamar os dois para uma foto', { a: 3, b: 3 }, `Cada um de um lado, você no meio. ${c.A} disse uma coisa baixa e ${c.B} riu.`, 'paz_ab', 'A foto saiu com os três olhando para lados diferentes. Você vai guardar assim mesmo.'),
    O('troca', 'Pedir ajuda na cozinha a um deles', { a: 4 }, `${c.A} cortou o bolo inteiro sem pressa nenhuma de voltar.`),
    O('nada', 'Deixar como está', { b: -3, estresse: 2 }, `${c.B} foi embora cedo, com um pedaço de bolo num prato de papel.`)] },
  { id: 'som', mesa: true, titulo: 'Perto demais do som', quem: c => (c.extras.includes('banda') ? um(c.mesas[2] ?? [], p => c.anos(p) >= 70) : undefined), texto: c => `${c.A} está na mesa ao lado da banda, com a mão no ouvido, dizendo que está tudo ótimo.`, opcoes: c => [
    O('muda', 'Levar para a sua mesa', { a: 7 }, `${c.A} contou duas histórias que ninguém conhecia. A banda ficou mais bonita de longe.`),
    O('baixa', 'Pedir para a banda baixar', { a: 4, feliz: -1 }, `A pista reclamou por uma música. ${c.A} mandou um beijo de longe.`),
    O('danca', 'Tirar para dançar', { a: 8, estresse: -1 }, `Uma música inteira, devagar. ${c.A} pediu outra.`)] },
  { id: 'flerte', mesa: true, titulo: 'Uma conversa que não acaba', quem: c => naMesma(c, (a, b) => c.livre(a) && c.livre(b) && Math.abs(c.anos(a) - c.anos(b)) <= 10 && !(c.familia(a) && c.familia(b)) && !c.brigados(a, b)), texto: c => `${c.A} e ${c.B} acabaram de se conhecer direito, e já faz uma hora que não olham para mais ninguém.`, opcoes: c => [
    O('ajuda', 'Pedir uma música lenta', { a: 5, b: 5, feliz: 2 }, `${c.A} e ${c.B} foram os últimos a sair. Saíram juntos.`, 'par_ab'),
    O('deixa', 'Não atrapalhar', { a: 2, b: 2 }, 'Trocaram telefone no portão, de um jeito que todo mundo fingiu não ver.'),
    O('brinca', 'Fazer uma piada no microfone', { a: -5, b: -4, feliz: 1 }, 'O salão riu. Os dois mudaram de mesa, cada um para um lado.')] },
  { id: 'sozinho', mesa: true, titulo: 'Alguém sem conversa', quem: c => { for (const m of c.mesas.slice(1)) { const p = m.find(x => adulto(c, x) && !c.familia(x)); if (p && m.length >= 2 && m.every(x => x === p || c.familia(x))) return { a: p.id }; } return undefined; }, texto: c => `${c.A} não conhece ninguém na mesa em que você pôs. Já leu o rótulo da garrafa duas vezes.`, opcoes: c => [
    O('apresenta', 'Apresentar para a mesa', { a: 7 }, `Em dez minutos ${c.A} estava segurando um bebê e ouvindo a história da família.`),
    O('fica', 'Sentar junto um pouco', { a: 9, estresse: 1 }, `Vocês puseram a conversa em dia no meio do barulho. ${c.A} ficou até o fim.`),
    O('nada', 'Torcer para dar certo', { a: -5 }, `${c.A} inventou um compromisso e saiu antes do bolo.`)] },
  { id: 'criancas', mesa: true, titulo: 'A mesa das crianças', quem: c => naMesma(c, (a, b) => c.anos(a) < 13 && c.anos(b) < 13), texto: c => `${c.A} e ${c.B} estão em silêncio demais debaixo da mesa. O bolo tem um buraco do tamanho de uma mão.`, opcoes: () => [
    O('ri', 'Cortar o bolo logo', { a: 5, b: 5, feliz: 3 }, 'O parabéns saiu com uma hora de antecedência e um buraco no glacê.'),
    O('ajuda', 'Pôr os dois para servir', { a: 4, b: 4 }, 'Serviram a festa inteira. Metade dos pratos chegou com menos do que saiu.'),
    O('bronca', 'Dar uma bronca', { a: -4, b: -4, estresse: 1 }, 'Choro, bico, e meia hora depois os dois correndo de novo.')] },
  /* ---- de qualquer festa */
  { id: 'eu_longe', titulo: 'Do outro lado do salão', quem: c => um(c.mesas.slice(1).flat(), p => c.comigo(p) === 'briga'), texto: c => `${c.A} veio, apesar da briga entre vocês, e está de pé perto da porta.`, opcoes: c => [
    O('vai', 'Atravessar o salão', { estresse: 2 }, `Ninguém ouviu o que vocês disseram. Todo mundo viu o abraço.`, 'pazes', `${c.A} agradeceu o convite e disse que veio pela data, por enquanto só por ela.`),
    O('bolo', 'Levar um prato de bolo', { a: 5 }, `${c.A} aceitou o prato. Ficou mais meia hora.`),
    O('nada', 'Acenar de longe', { a: -2 }, `${c.A} acenou de volta e foi embora sem se despedir.`)] },
  { id: 'buffet', titulo: 'Encontro na fila da comida', quem: c => dupla(c.vieram, c.brigados), texto: c => `${c.A} e ${c.B}, que não se falam, chegaram juntos na fila da comida. Os dois com o mesmo prato na mão.`, opcoes: c => [
    O('serve', 'Servir os dois e puxar assunto', { estresse: 2 }, `Começou pelo tempero e terminou num pedido de desculpa. ${c.A} segurou o prato de ${c.B}.`, 'paz_ab', 'Pegaram a comida e foram para lados opostos. Mas ninguém largou o prato.'),
    O('musica', 'Puxar uma música que todos conhecem', { feliz: 2, todos: 1 }, 'O salão cantou, e a fila andou.'),
    O('olha', 'Só olhar', { a: -3, b: -3 }, `${c.A} disse uma frase curta. ${c.B} respondeu com outra. A comida esfriou.`, 'briga_ab')] },
  { id: 'chuva', titulo: 'Caiu o céu', quem: c => (c.lugar === 'praca' || c.lugar === 'sitio' ? {} : undefined), texto: () => 'A chuva chegou junto com o bolo. As toalhas já estão voando.', opcoes: () => [
    O('danca', 'Dançar na chuva', { todos: 4, feliz: 4, saude: -1 }, 'Um começou, depois todos. As fotos saíram borradas e são as melhores.'),
    O('lona', 'Arranjar uma lona', { custo: 200, todos: 3 }, 'Trinta minutos de martelo e risada. A festa continuou em metade do espaço.'),
    O('fim', 'Encerrar mais cedo', { todos: -2, feliz: -2 }, 'Cada um levou um pedaço de bolo debaixo do casaco.')] },
  { id: 'comida', titulo: 'A comida está acabando', quem: c => (!c.extras.includes('comida') && c.vieram.length >= 7 ? {} : undefined), texto: () => 'Tem mais prato do que comida, e ainda falta gente se servir.', opcoes: () => [
    O('pede', 'Mandar buscar mais', { custo: 350, todos: 2 }, 'Chegou em caixas, quente, e ninguém percebeu a diferença.'),
    O('ajuda', 'Chamar gente para a cozinha', { todos: 4, estresse: 2 }, 'Cinco pessoas, uma panela grande e arroz para um batalhão.'),
    O('bolo', 'Adiantar o bolo', { todos: -1 }, 'O parabéns salvou a noite. Quase todo mundo jantou em casa.')] },
  { id: 'luz', titulo: 'Acabou a luz', quem: c => (c.lugar === 'praca' ? undefined : {}), texto: () => 'A música parou no meio e o salão ficou preto. Alguém riu, alguém gritou.', opcoes: c => [
    O('vela', 'Acender as velas do bolo', { todos: 4, feliz: 3 }, 'Cantaram parabéns no escuro. Quando a luz voltou, pediram para apagar.'),
    O('conta', 'Pedir uma história para cada um', { todos: 5 }, `Contaram coisas sobre ${c.motivo} que você nunca tinha ouvido.`),
    O('gerador', 'Pagar um gerador', { custo: 600, todos: 2 }, 'Em quarenta minutos a pista estava cheia outra vez.')] },
  { id: 'discurso', titulo: 'Alguém bate na taça', quem: c => um(c.vieram, p => c.familia(p) && c.anos(p) >= 45), texto: c => `${c.A} pediu a palavra. Tem três folhas na mão e a voz já falhando.`, opcoes: c => [
    O('ouve', 'Ouvir até o fim', { a: 8, feliz: 2 }, `Levou onze minutos. ${c.A} contou de quando você era criança, e metade da mesa chorou.`),
    O('ajuda', 'Segurar as folhas e ler junto', { a: 9 }, 'A última frase vocês disseram ao mesmo tempo.'),
    O('corta', 'Puxar palmas na primeira pausa', { a: -5, todos: 1 }, `${c.A} dobrou as folhas e guardou no bolso.`)] },
  { id: 'copo', titulo: 'Um copo a mais', quem: c => um(c.vieram, p => c.anos(p) >= 20 && c.anos(p) < 70), texto: c => `${c.A} bebeu demais, subiu numa cadeira e vai começar a contar "aquela história".`, opcoes: c => [
    O('desce', 'Levar para tomar um ar', { a: 5, estresse: 1 }, `Água, banco, silêncio. ${c.A} agradeceu no dia seguinte.`),
    O('deixa', 'Deixar contar', { a: 2, feliz: 2, todos: -1 }, 'Era sobre você. Era verdade. O salão adorou.'),
    O('carro', 'Pagar o transporte e mandar para casa', { custo: 60, a: 1 }, `${c.A} acenou pela janela como quem parte de navio.`)] },
  { id: 'dinheiro', titulo: 'Um pedido no corredor', quem: c => um(c.vieram, p => c.anos(p) >= 22 && c.livre(p) && p.renda < 2500), texto: c => `${c.A} puxou você para o corredor. A festa está linda, e ${c.A} precisa de dinheiro emprestado.`, opcoes: c => [
    O('da', 'Ajudar, sem prazo', { custo: 500, a: 10 }, `${c.A} chorou um pouco e voltou para a pista antes de você.`),
    O('depois', 'Marcar uma conversa para outro dia', { a: 2 }, 'O outro dia chegou, com café e as contas na mesa. Deu para ajudar de outro jeito.'),
    O('nao', 'Dizer que hoje não', { a: -6 }, `${c.A} disse que entendia. Foi embora sem se despedir.`)] },
  { id: 'vizinho', titulo: 'O vizinho no portão', quem: c => (c.lugar === 'casa' ? {} : undefined), texto: () => 'O vizinho apareceu no portão por causa do barulho, de chinelo e com cara de sono.', opcoes: () => [
    O('convida', 'Convidar para entrar', { feliz: 2, todos: 2 }, 'Entrou de chinelo mesmo. Saiu às duas, cantando.'),
    O('baixa', 'Baixar o som', { todos: -1, estresse: -1 }, 'A festa virou conversa, e a conversa foi longe.'),
    O('segue', 'Pedir só mais uma hora', { feliz: 2, estresse: 3 }, 'Foram três horas. No dia seguinte você levou bolo.')] },
  { id: 'danca', titulo: 'A pista está vazia', quem: () => ({}), texto: () => 'A música é boa e ninguém levanta. Estão todos esperando alguém começar.', opcoes: () => [
    O('vai', 'Começar', { todos: 3, feliz: 3 }, 'Você dançou sem parceria por uma música inteira. Na segunda, faltou espaço.'),
    O('chama', 'Chamar a pessoa mais velha da festa', { todos: 4 }, 'Os dois no meio do salão. O resto veio atrás.'),
    O('troca', 'Trocar a música por conversa', { todos: 1, estresse: -2 }, 'As mesas se juntaram. Foi outra festa, e foi boa.')] },
  { id: 'penetra', titulo: 'Quem é aquele?', quem: () => ({}), texto: () => 'Tem uma pessoa que ninguém conhece no terceiro prato, elogiando o tempero.', opcoes: () => [
    O('fica', 'Deixar ficar', { feliz: 2 }, 'Errou de festa, percebeu no bolo e ficou para o parabéns. Está em todas as fotos.'),
    O('conversa', 'Ir conversar', { feliz: 1, todos: 1 }, 'Era do aniversário ao lado. Vocês trocaram bolo por salgado.'),
    O('fora', 'Pedir para sair', { estresse: 2 }, 'Saiu com educação e com um prato coberto.')] },
  { id: 'foto', titulo: 'Todo mundo na foto', quem: c => (c.vieram.length >= 4 ? {} : undefined), texto: () => 'Falta a foto com todos, e metade já está de casaco.', opcoes: () => [
    O('grita', 'Juntar todo mundo aos gritos', { todos: 3, estresse: 1 }, 'Alguém saiu de olho fechado, alguém saiu pela metade. É a foto que vai ficar.'),
    O('aos', 'Fazer de mesa em mesa', { todos: 2, feliz: 1 }, 'Três fotos, três festas diferentes.'),
    O('deixa', 'Deixar para lá', { feliz: 1, estresse: -2 }, 'Você sentou e olhou. Ficou na cabeça, melhor que em papel.')] },
  { id: 'piscina', titulo: 'De roupa e tudo', quem: c => (c.lugar === 'sitio' ? um(c.vieram, p => c.anos(p) >= 8 && c.anos(p) < 60) : undefined), texto: c => `${c.A} caiu na piscina de roupa. Ou se jogou, as versões não batem.`, opcoes: () => [
    O('pula', 'Pular também', { a: 7, feliz: 4 }, 'Em cinco minutos havia mais gente dentro do que fora.'),
    O('toalha', 'Buscar uma toalha', { a: 5 }, 'Terminou a festa com uma roupa sua, três números errada.'),
    O('ri', 'Rir e tirar foto', { a: -2, feliz: 3 }, 'A foto é ótima. Pediram para você apagar. Você não apagou.')] },
  { id: 'neto', titulo: 'O bilhete', quem: c => um(c.vieram, p => c.anos(p) >= 5 && c.anos(p) < 14), texto: c => `${c.A} entregou um papel dobrado em oito e saiu correndo.`, opcoes: c => [
    O('le', 'Ler em voz alta', { a: 3, feliz: 3, todos: 1 }, `"Você é legal", com dois erros. Aplausos. ${c.A} se escondeu atrás da cortina.`),
    O('guarda', 'Guardar para ler depois', { a: 5, feliz: 2 }, 'Você leu na cama, com a festa ainda no ouvido.'),
    O('responde', 'Responder no mesmo papel', { a: 9 }, `${c.A} leu, dobrou em oito de novo e pôs no bolso.`)] }
];
