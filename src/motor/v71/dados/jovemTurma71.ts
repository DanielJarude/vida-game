/**
 * VIDA 71 · a turma da adolescência: o jeito de cada um, a tarde com cada jeito, como cada um recebe um gesto de quem gosta
 * dele, o conjunto de cada época e os três atos do festival.
 */
import type { Pessoa, Vida } from '../../tipos';
import { rngDe } from '../../rng';
import { cap71, chama71, type CtxJ71, type EfeitoJ71, type PessoaDita71 } from './jovemBase71';

type T4 = Pessoa['temperamento'];
export type Gesto71 = 'bilhete' | 'musica' | 'sorvete';
export interface Jeito71 { id: string; f: (p: PessoaDita71) => string; nota: (t: T4) => number; tarde: (p: PessoaDita71) => string[]; amor: Record<Gesto71, [0 | 1 | 2, (p: PessoaDita71) => string]>; musica: number }
export const JEITOS_J71: Jeito71[] = [
  { id: 'fala', musica: 8, f: () => 'Fala por todos e não guarda segredo quando está com raiva', nota: t => t.extroversao, tarde: p => [`${p.n} falou da rua até a esquina, e da esquina até a rua. No fim, perguntou de você, e esperou a resposta.`, `Vocês subiram num muro e deram nota para as nuvens. ${p.n} reprovou quase todas.`],
    amor: { sorvete: [2, p => `Vocês dividiram um de flocos. ${p.n} falou por uma hora e, no fim, ficou quiet${p.o} olhando para você.`], musica: [1, p => `${p.n} cantou junto, alto, e só no refrão entendeu que era um recado.`], bilhete: [0, p => `${p.n} leu em voz alta antes de entender de quem era. Todo mundo em volta entendeu junto.`] } },
  { id: 'cala', musica: 22, f: () => 'Fala pouco, repara em tudo e detesta plateia', nota: t => -t.extroversao, tarde: p => [`${p.n} mostrou como se conserta uma corrente de bicicleta. Falou onze palavras. Foi um recorde.`, `Vocês pescaram, sem peixe e sem conversa. Na volta, ${p.n} disse que tinha sido bom.`],
    amor: { bilhete: [2, p => `${p.n} não disse nada. No dia seguinte, havia outro bilhete no meio do seu caderno.`], musica: [1, p => `${p.n} aprendeu a terceira música inteira e assobiou perto de você, olhando para o chão.`], sorvete: [0, p => `Metade do bairro estava lá. ${p.n} ficou da cor do morango e foi embora com a casquinha na mão.`] } },
  { id: 'anota', musica: 10, f: () => 'Anota tudo num caderno e corrige o cardápio', nota: t => t.responsabilidade, tarde: p => [`${p.n} mostrou a página do caderno que é sobre você. Era elogio. Quase todo.`, `Vocês fizeram um mapa do bairro com os cachorros, por temperamento. ${p.n} passou a limpo.`],
    amor: { musica: [2, p => `${p.n} anotou a ordem das músicas e descobriu um recado nas primeiras letras. Você nem sabia que tinha feito isso direito.`], bilhete: [1, p => `${p.n} corrigiu uma vírgula e guardou o bilhete no caderno.`], sorvete: [0, p => `${p.n} não toma sorvete. Tinha avisado isso no primeiro dia.`] } },
  { id: 'graca', musica: 12, f: () => 'Faz graça até em velório', nota: t => t.extroversao * 0.5 + t.afabilidade * 0.6, tarde: p => [`${p.n} imitou todo mundo da rua no ponto de ônibus. O motorista bateu palma.`, `${p.n} apostou que entrava na padaria andando de costas. Entrou, comprou pão e saiu de costas.`],
    amor: { sorvete: [2, p => `${p.n} derrubou a casquinha, riu e perguntou se aquilo valia como encontro. Valia.`], musica: [1, p => `${p.n} gostou de todas, até da que você pôs por engano.`], bilhete: [0, p => `${p.n} achou que era piada e respondeu com outra. Você riu. Mais ou menos.`] } },
  { id: 'manda', musica: 14, f: () => 'Decide por todos e cobra quem se atrasa', nota: t => t.extroversao * 0.4 - t.afabilidade, tarde: p => [`${p.n} organizou a tarde em quatro partes. A melhor foi a que deu errado.`, `${p.n} ensinou você a ganhar no jogo de sempre. Depois não gostou de perder para você.`],
    amor: { bilhete: [1, p => `${p.n} devolveu com um "sim" circulado e a hora marcada embaixo.`], sorvete: [2, p => `${p.n} escolheu a mesa, o sabor e o assunto. Na hora de ir embora, não soube escolher o que dizer.`], musica: [0, p => `${p.n} disse que a segunda estava no lugar errado. Explicou por quê durante vinte minutos.`] } },
  { id: 'lua', musica: 24, f: () => 'Vive no mundo da lua e chega com ideias', nota: t => t.abertura - t.responsabilidade * 0.5, tarde: p => [`${p.n} tinha um plano para construir um barco. Vocês juntaram três tábuas e duas teorias.`, `${p.n} esqueceu que tinha combinado e apareceu na hora certa mesmo assim.`],
    amor: { musica: [2, p => `${p.n} escutou de olhos fechados, no chão da sala. Quando abriu, você ainda estava lá.`], bilhete: [1, p => `${p.n} respondeu com um desenho. Pode ser vocês dois, pode ser uma árvore.`], sorvete: [0, p => `${p.n} esqueceu do combinado. Apareceu no dia seguinte, no mesmo horário, esperando você.`] } },
  { id: 'leva', musica: 6, f: () => 'Divide o que tem e aparece quando precisa', nota: t => t.afabilidade, tarde: p => [`${p.n} levou lanche para dois sem avisar. Sempre leva.`, `Vocês ajudaram uma senhora com as compras. ${p.n} conhecia a senhora, a neta e o gato.`],
    amor: { sorvete: [1, p => `${p.n} deu a casquinha para uma criança que chorava e ficou com o guardanapo. Você dividiu a sua.`], bilhete: [2, p => `${p.n} guardou na carteira. Você viu, meses depois, sem querer, dobrado em oito.`], musica: [0, p => `${p.n} agradeceu e emprestou para a irmã, que perdeu.`] } },
  { id: 'treme', musica: 16, f: () => 'Tem medo de tudo e vai mesmo assim', nota: t => -t.estabilidade, tarde: p => [`${p.n} listou o que podia dar errado na tarde. Nada deu. ${p.Ele} pareceu quase desapontad${p.o}.`, `Vocês atravessaram a ponte velha. ${p.n} foi de olhos fechados e mandando você falar sem parar.`],
    amor: { bilhete: [1, p => `${p.n} leu quatro vezes e perguntou se era para ${p.ele} mesmo.`], musica: [2, p => `${p.n} disse que ouve antes de dormir, porque ajuda. Ficou vermelh${p.o} até a testa.`], sorvete: [0, p => `${p.n} ficou nervos${p.o}, tomou rápido e passou a tarde com dor na testa.`] } }
];
export const jeitoJ71 = (id: string): Jeito71 => JEITOS_J71.find(j => j.id === id) ?? JEITOS_J71[0];
export const GESTOS71: Record<Gesto71, { r: (c: CtxJ71) => string; sobre: string }> = {
  bilhete: { r: () => 'Escrever um bilhete', sobre: 'Três rascunhos, no mínimo' },
  musica: { r: c => c.ep([1965, 'Pedir uma música no alto-falante da praça'], [1998, 'Gravar uma fita'], [2009, 'Gravar um disco'], [9999, 'Montar uma lista de músicas']), sobre: 'Cada uma quer dizer alguma coisa' },
  sorvete: { r: () => 'Chamar para um sorvete', sobre: 'Na frente de todo mundo' }
};

/* ------------------------------------------------------------------ a tarde em casa: o que esta casa precisa */
export function ajudaEmCasa71(c: CtxJ71): { r: string; t: string; ef: EfeitoJ71 } | undefined {
  const ef: EfeitoJ71 = { conf: 5, laco: 3 };
  if (c.lar === 'so') return { r: 'Pôr a casa em ordem', ef: { estr: -4, feliz: 1 }, t: 'Você lavou, pendurou e fez um arroz que dava para seis. Comeu arroz a semana toda.' };
  if (c.lar === 'acolhimento') return { r: 'Ajudar no jantar da casa', ef, t: 'Você cortou cebola para vinte. Um menino novo perguntou se toda noite era assim, e você disse que melhora.' };
  const v0 = c.velhos.find(x => x.p.id !== c.cuida[0]?.id) ?? c.velhos[0];
  if (v0) return { r: `Levar ${v0.p.nome} ao médico`, ef, t: `${v0.p.nome} apresentou você a todo mundo na sala de espera, com cargo e tudo.` };
  if (c.menores[0]) return { r: `Buscar ${c.menores[0].p.nome} e fazer a lição junto`, ef, t: `${c.menores[0].p.nome} perguntou por que o céu é azul, por que você tem espinha e se as duas coisas têm relação.` };
  if (c.lar === 'duas' && c.outro) return { r: `Passar a tarde com ${chama71(c.v, c.outro)}`, ef: { a: 7, feliz: 2 }, t: `${cap71(chama71(c.v, c.outro))} tinha comprado o seu biscoito preferido de quando você tinha seis anos. Você comeu tudo.` };
  if (c.folga <= 1) return { r: `Fazer o serviço da casa antes que ${c.q} chegue`, ef, t: `${c.Q} abriu a porta, viu a louça lavada e perguntou o que você tinha quebrado.` };
  return { r: `Cozinhar com ${c.q}`, ef, t: `${c.Q} ensinou a receita sem medida nenhuma: "até dar o ponto". Você ainda não sabe que ponto é esse.` };
}
export function saida71(c: CtxJ71): { r: string; t: string } {
  if (c.agua && c.casa.pais !== 'NO') return { r: 'Ir para a beira da água com a turma', t: 'Vocês ficaram até a areia esfriar. Alguém enterrou um pé de chinelo, e ele nunca mais foi visto.' };
  if (c.pequena) return { r: 'Ficar no banco da praça com a turma', t: 'A praça tem um banco bom e três ruins. Hoje o bom era de vocês.' };
  return { r: c.ep([1950, 'Ir à matinê com a turma'], [1985, 'Ficar na esquina com a turma'], [9999, 'Andar pelo centro com a turma']), t: c.ep([1950, 'O filme quebrou no meio. A plateia terminou a história aos gritos, com três finais.'], [1985, 'Vocês consertaram o mundo todo, menos a parte da rua que alaga.'], [9999, 'Vocês entraram em onze lojas e compraram um chaveiro.']) };
}

/* ------------------------------------------------------------------ o conjunto */
export interface Instrumento71 { id: string; nome: string; canta?: true }
export const CONJUNTOS71: { ate: number; nome: string; rotulo: string; i: Instrumento71[] }[] = [
  { ate: 1961, nome: 'o conjunto', rotulo: 'conjunto', i: [{ id: 'voz', nome: 'Voz', canta: true }, { id: 'violao', nome: 'Violão' }, { id: 'sanfona', nome: 'Acordeão' }, { id: 'ritmo', nome: 'Percussão' }] },
  { ate: 2008, nome: 'a banda', rotulo: 'banda', i: [{ id: 'voz', nome: 'Voz', canta: true }, { id: 'guitarra', nome: 'Guitarra' }, { id: 'baixo', nome: 'Baixo' }, { id: 'bateria', nome: 'Bateria' }] },
  { ate: 9999, nome: 'a banda', rotulo: 'banda', i: [{ id: 'voz', nome: 'Voz', canta: true }, { id: 'violao', nome: 'Violão' }, { id: 'teclado', nome: 'Teclado' }, { id: 'batida', nome: 'Batida' }] }
];
export const conjunto71 = (ano: number) => CONJUNTOS71.find(x => ano < x.ate)!;
/** O quanto cada um sabe de cada instrumento (sempre o mesmo para a mesma pessoa). */
export function sabe71(v: Vida, quem: string, inst: string, jeito?: string): number {
  const base = rngDe(v.id, 'jovem71', 'sabe', quem, inst).int(18, 72);
  if (quem === 'eu') return Math.min(95, Math.round(base * 0.6 + (v.caminhos.frentes.musica?.habilidade ?? 0) * 0.8));
  return Math.min(95, base + (jeito ? jeitoJ71(jeito).musica : 0));
}
export const nivel71 = (x: number, canta?: boolean): string => (canta ? (x >= 75 ? 'canta de verdade' : x >= 55 ? 'canta bem' : x >= 40 ? 'se vira' : 'desafina') : x >= 75 ? 'toca de verdade' : x >= 55 ? 'toca bem' : x >= 40 ? 'se vira' : 'nunca pegou');
export const MUSICAS71 = { cover: { t: () => 'A que todo mundo sabe', s: 'Fácil: dois ou três ensaios. O público canta junto.', pede: 44 }, nossa: { t: (c: CtxJ71) => `"${c.ep([1950, 'Rua de baixo'], [1980, 'Ônibus das seis'], [2010, 'Segunda sem luz'], [9999, 'Visto por último'])}", de vocês`, s: 'Difícil: uns quatro ensaios bons. Se sair, ninguém esquece.', pede: 62 } };
export const ondeEnsaia71 = (c: CtxJ71): string => {
  if (c.lar === 'acolhimento') return 'no refeitório da casa, depois do jantar';
  if (c.casa.casa && !c.velhos.length && !c.casa.mora.some(x => x.bebe)) return c.pequena ? 'no seu quintal' : 'na sua garagem';
  if (c.pequena) return 'num galpão atrás da feira';
  const d = c.turma.find(p => p.id !== '');
  return d ? `na garagem da casa de ${d.nome}` : 'numa sala vazia da escola';
};
export const ondeToca71 = (c: CtxJ71): string => (c.pequena ? 'no coreto da praça' : c.ano < 1950 ? 'no auditório da escola' : 'na quadra da escola');

export interface CtxPalco71 extends CtxJ71 { naBanda: string[]; pronta: number; falta?: PessoaDita71; hora?: number; toco: boolean }
export interface Ato71 { id: string; ato: 0 | 1 | 2; quando?: (c: CtxPalco71) => boolean; peso?: number; t: string | ((c: CtxPalco71) => string); p: (c: CtxPalco71) => string; ops: (c: CtxPalco71) => { id: string; r: string; pts: number; t: string; ef?: EfeitoJ71; sobre?: string }[] }
export const ATOS71: Ato71[] = [
  { id: 'faltou', ato: 0, peso: 9, quando: c => !!c.falta, t: c => `${c.falta!.n} não chegou`, p: c => `Faltam dez minutos. ${c.falta!.n} andava longe de vocês, e todo mundo sabia que podia acontecer.`, ops: c => [
    { id: 'buscar', r: 'Ir buscar em casa, correndo', pts: 8, t: `${c.falta!.n} estava na porta, pront${c.falta!.o}, sem coragem de sair. Vocês voltaram correndo e chegaram sem ar nenhum.` },
    { id: 'tres', r: 'Tocar com três', pts: 2, t: 'Vocês cortaram a parte mais bonita. Era justamente a parte de quem faltou.' }] },
  { id: 'brigados', ato: 0, peso: 9, quando: c => c.briga, t: 'Duas pessoas, um palco', p: () => 'Quem brigou está em cantos opostos, afinando a mesma nota. A apresentação antes da sua está acabando.', ops: () => [
    { id: 'palavra', r: 'Pedir uma trégua de quatro minutos', pts: 7, t: 'Quatro minutos dá para aguentar qualquer pessoa. No terceiro, alguém riu.', ef: { paz: true, marca: 'junta' } },
    { id: 'longe', r: 'Pôr um de cada lado do palco', pts: 3, t: 'Funcionou para os olhos. Os ouvidos perceberam.' }] },
  { id: 'hora', ato: 0, peso: 5, quando: c => c.hora !== undefined && c.hora <= 20 && (c.cuida.length > 0 || c.lar === 'acolhimento'), t: 'A sua hora é antes da sua vez', p: c => `Vocês são os penúltimos. ${c.lar === 'acolhimento' ? 'A regra da casa' : c.Q} disse ${c.hora === 0 ? 'que você só podia vir à tarde' : `${c.hora} horas`}, e o atraso já é de quarenta minutos.`, ops: c => [
    { id: 'trocar', r: 'Pedir para trocar a ordem com o coral', pts: 6, t: 'O coral aceitou por dois pacotes de bala. Vocês tocaram com sol ainda batendo no palco.' },
    { id: 'chamar', r: c.lar === 'acolhimento' ? 'Ligar para a casa e pedir que venham ver' : `Mandar chamar ${c.q}`, pts: 7, t: c.lar === 'acolhimento' ? 'Veio a perua inteira. Onze pessoas gritaram o seu nome com crachá e tudo.' : `${c.Q} veio brava e chegou de cara fechada. Sentou na primeira fila e não olhou mais o relógio.`.replace('brava', c.qo === 'a' ? 'brava' : 'bravo'), ef: { conf: 3 } },
    { id: 'ficar', r: 'Ficar e resolver depois', pts: 4, t: 'Você subiu ao palco com um olho na porta.', ef: { conf: -7 } }] },
  { id: 'plateia', ato: 0, t: 'Quem está na plateia', p: c => `Você olhou pela fresta da cortina. ${c.lar === 'duas' ? 'As suas duas casas vieram, e sentaram o mais longe possível uma da outra.' : c.cuida.length > 1 ? `${c.Q} e ${c.q2} estão na segunda fila, com a mesma roupa de casamento.` : c.cuida.length ? `${c.Q} saiu do serviço mais cedo e guardou o lugar com a bolsa.` : 'Ninguém veio por você. A turma inteira veio com alguém.'}`, ops: c => [
    { id: 'acenar', r: 'Acenar, mesmo sem poder', pts: 4, t: c.cuida.length ? `${c.Q} acenou de volta com as duas mãos. O diretor também, sem saber por quê.` : 'A mãe de alguém acenou de volta, como se fosse com ela. Foi o bastante.', ef: { feliz: 2 } },
    { id: 'fechar', r: 'Fechar a cortina e respirar', pts: 5, t: 'Você contou até dez. Atrás de você, a turma estava contando também.' }] },
  { id: 'som', ato: 0, quando: c => c.ano >= 1950, t: 'O som chiou', p: c => `O microfone ${c.pequena ? 'pegou a rádio da cidade vizinha: no meio da passagem, entrou a cotação do milho' : 'dá choque em quem encosta'}. O técnico é o professor de geografia.`, ops: () => [
    { id: 'sem', r: 'Tocar sem microfone, mais perto da plateia', pts: 6, t: 'Vocês desceram do palco. As duas primeiras filas viraram coro.' },
    { id: 'meia', r: 'Enrolar o microfone numa meia', pts: 4, t: 'A meia era do professor. Ele se apresentou com um pé descalço o resto da noite.' }] },
  { id: 'branco', ato: 1, peso: 3, quando: c => c.pronta < 45, t: 'Deu branco', p: () => 'No meio da segunda estrofe, ninguém sabe o que vem depois. São quatro segundos. Parecem um semestre.', ops: () => [
    { id: 'repetir', r: 'Repetir o começo, com cara de que era assim', pts: 5, t: 'O público achou bonito. O professor de música cobriu os olhos.' },
    { id: 'parar', r: 'Parar, rir e contar até quatro de novo', pts: 7, t: 'Um segundo de silêncio, e a plateia bateu palma para o erro.', ef: { marca: 'assume' } }] },
  { id: 'corda', ato: 1, t: 'Quebrou uma corda', p: c => `O barulho foi pequeno. ${c.a.n} olhou para a mão e depois para você.`, ops: c => [
    { id: 'palmas', r: 'Puxar as palmas até trocar', pts: 6, t: `A plateia segurou o ritmo por quase dois minutos. ${c.a.n} trocou a corda com a boca, com os dentes e com fé.` },
    { id: 'seguir', r: 'Seguir com o que tem', pts: 4, t: 'Faltava uma nota em cada volta. Um menino na frente cantou a nota que faltava.' }] },
  { id: 'rapido', ato: 1, quando: c => c.pronta >= 45, t: 'Está rápido demais', p: () => 'É o nervoso. A música, que tem quatro minutos, vai acabar em dois e meio.', ops: () => [
    { id: 'pe', r: 'Bater o pé e segurar', pts: 7, t: 'Um por um, foram caindo no seu pé. No refrão, estavam juntos.' },
    { id: 'correr', r: 'Correr junto', pts: 4, t: 'Virou outra música. Teve gente que dançou.' }] },
  { id: 'fundo', ato: 1, t: 'Riram no fundo', p: () => 'Uma risada, bem na parte calma. Não dá para saber de quê. Dá para achar que é de vocês.', ops: () => [
    { id: 'olhar', r: 'Tocar olhando para lá', pts: 6, t: 'A risada parou. Depois o fundo inteiro cantou o refrão, meio sem graça.', ef: { marca: 'coragem' } },
    { id: 'turma', r: 'Tocar olhando só para a turma', pts: 5, t: 'Por um tempo, parecia o ensaio. Foi a melhor parte.' }] },
  { id: 'final', ato: 2, t: 'O último refrão', p: () => 'Já deu para ver que vai acabar bem ou quase. Falta decidir o final, que vocês nunca combinaram.', ops: c => [
    { id: 'silencio', r: 'Parar tudo de repente', pts: c.pronta >= 60 ? 9 : 2, t: c.pronta >= 60 ? 'Os quatro pararam no mesmo instante. O silêncio durou um segundo antes do barulho.' : 'Três pararam. O quarto fez um solo involuntário, muito comentado.', sobre: 'Só dá certo com muito ensaio' },
    { id: 'coro', r: 'Virar o microfone para a plateia', pts: 6, t: 'Eles sabiam. Ou inventaram com muita convicção.' },
    { id: 'sumir', r: 'Ir baixando até sumir', pts: 5, t: 'Ninguém soube quando acabou. As palmas começaram tímidas e cresceram.' }] },
  { id: 'nome', ato: 2, t: 'O apresentador errou o nome', p: () => 'Na despedida, ele leu o nome da banda errado. O errado é melhor que o de vocês.', ops: () => [
    { id: 'adotar', r: 'Adotar o nome errado ali mesmo', pts: 7, t: 'Vocês agradeceram com o nome novo. Ele ficou.' },
    { id: 'corrigir', r: 'Corrigir no microfone', pts: 4, t: 'A plateia gritou o errado de volta. Ele ficou do mesmo jeito.' }] }
];
export const SHOW71: Record<'otimo' | 'bom' | 'ruim', (c: CtxJ71) => string> = {
  otimo: c => `Ficaram em segundo. ${c.pequena ? 'O primeiro foi o neto do prefeito.' : 'O primeiro foi um mágico.'} Na segunda-feira, gente que nunca falou com você cantarolou a música no corredor.`,
  bom: () => 'Não ganharam nada. Uma menina de sete anos pediu autógrafo, em ordem alfabética, para os quatro.',
  ruim: () => 'Foi um desastre com final feliz: ninguém se machucou. Vocês vão contar essa história por quarenta anos, e ela vai piorar a cada vez.'
};
