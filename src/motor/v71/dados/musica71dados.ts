/**
 * VIDA 71 · o programa de música em dados: as canções (inventadas), os gêneros de cada país, quem senta nas cadeiras, quem
 * disputa e o que muda na semifinal e na final (folha). Nenhuma canção, artista ou programa de verdade.
 */
import type { CtxVida71 } from './vidaNoReality71';
import type { Pessoa } from '../../tipos';

export type Nivel71 = 1 | 2 | 3; export type Curva71 = [Nivel71, Nivel71, Nivel71, Nivel71];
export type Pub71 = 'jov' | 'fam' | 'ent';
export type Classe71 = 'lenta' | 'danca' | 'cancao' | 'forte' | 'raiz';
const CLASSES: Classe71[] = ['lenta', 'danca', 'cancao', 'forte', 'raiz'];
export const CLASSE71: Record<Classe71, { pub: Partial<Record<Pub71, number>>; curvas: [Curva71, string][] }> = {
  lenta: { pub: { fam: 14, ent: 8 }, curvas: [[[1, 2, 1, 3], 'Começa quase falada, abre no refrão, recolhe na ponte e termina com tudo.'], [[1, 2, 3, 1], 'Sobe degrau por degrau até a ponte e acaba num fio de voz.'], [[2, 2, 1, 3], 'Firme até o refrão, um suspiro na ponte e o final lá em cima.']] },
  danca: { pub: { jov: 20 }, curvas: [[[2, 3, 2, 3], 'Entra animada. O refrão é um grito, e volta igual no fim.'], [[2, 3, 1, 3], 'Tudo para na ponte. Depois explode de novo.'], [[1, 3, 2, 3], 'Finge que é calma por oito segundos.']] },
  cancao: { pub: { ent: 18, fam: 6 }, curvas: [[[1, 1, 2, 2], 'Um fio de voz até a metade. Depois cresce, sem nunca gritar.'], [[1, 2, 2, 1], 'Uma onda só: vem, enche e volta.'], [[2, 1, 2, 1], 'Pergunta alto e responde baixo, duas vezes.']] },
  forte: { pub: { jov: 12, ent: 10 }, curvas: [[[2, 2, 3, 3], 'Firme do começo ao refrão. Da ponte em diante, rasga.'], [[3, 2, 2, 3], 'Começa no alto, desce para respirar e volta para o alto.'], [[2, 3, 3, 2], 'O miolo é todo no alto. O fim cai em pé.']] },
  raiz: { pub: { fam: 20 }, curvas: [[[1, 2, 2, 1], 'Chega mansa, conta a história no meio e vai embora mansa.'], [[2, 2, 1, 2], 'Voz de roda: cheia, com uma pausa para os outros.'], [[1, 2, 1, 2], 'Verso baixo, refrão cheio, e de novo.']] }
};
/** Como cada lugar chama esses cinco jeitos de cantar: lenta | dançante | canção | forte | raiz. */
const GENEROS: Record<string, string> = {
  BR: 'balada romântica|axé|samba-canção|rock|moda de viola', PT: 'balada|pop de verão|fado|rock|cantiga popular', AR: 'balada|cumbia|tango|rock|zamba', UY: 'balada|cumbia|milonga|rock|candombe', PY: 'guarânia|cumbia|canção antiga|rock|polca paraguaia', CL: 'balada|cumbia|nova canção|rock|cueca', BO: 'balada|cumbia|canção andina|rock|huayño', PE: 'balada|cumbia|vals criollo|rock|huayno', EC: 'balada|tecnocumbia|pasillo|rock|sanjuanito', CO: 'balada|champeta|bolero|rock|vallenato', CR: 'balada|salsa|bolero|rock|canção guanacasteca', DO: 'bachata|merengue|bolero|rock|palo', JM: 'lovers rock|dancehall|ska antigo|reggae|mento', MX: 'balada|cumbia|bolero|rock|ranchera',
  US: 'balada|pop dançante|jazz|rock|country', CA: 'balada|pop dançante|chanson|rock|folk', ES: 'balada|rumba|copla|rock|jota', FR: 'balada|música eletrônica|chanson|rock|canção bretã', IT: 'balada|dance|canção de autor|rock|canção napolitana', DE: 'balada|música eletrônica|lied|rock|schlager', GB: 'balada|pop dançante|soul|rock|canção folclórica', NL: 'balada|música eletrônica|cabaré|rock|levenslied', BE: 'balada|música eletrônica|chanson|rock|canção popular', CH: 'balada|pop dançante|canção de autor|rock|yodel', SE: 'balada|pop dançante|visa|metal|canção folclórica', NO: 'balada|música eletrônica|canção de autor|metal|canção folclórica', PL: 'balada|disco polo|canção de poeta|rock|canção das montanhas', UA: 'balada|pop dançante|romança|rock|canção popular', RU: 'balada|pop dançante|romança|rock|canção popular', HR: 'balada|pop dançante|šansona|rock|klapa', GR: 'balada|pop dançante|canção de poeta|rock|rebético', TR: 'balada|pop dançante|música clássica turca|rock|türkü', IL: 'balada|mizrahi|canção de poeta|rock|canção de roda',
  IQ: 'balada|dabke|maqam|pop moderno|canção do campo', AE: 'balada|khaliji|canção clássica|pop moderno|canção do mar', QA: 'balada|khaliji|canção clássica|pop moderno|canção do mar', EG: 'balada|shaabi|tarab|rock|canção do Nilo', MA: 'balada|raï|malhun|rock|chaabi', SN: 'balada|mbalax|canção de griô|rap cantado|canto de pescador', CI: 'balada|coupé-décalé|zouglou|reggae|canto de aldeia', GH: 'balada|hiplife|highlife|reggae|canto de aldeia', NG: 'balada|afrobeats|juju|afrobeat|canto de aldeia', CM: 'balada|makossa|assiko|rap cantado|bikutsi', AO: 'kizomba|kuduro|semba|rock|canto do litoral', KE: 'balada|genge|benga|reggae|taarab', ZA: 'balada|kwaito|jazz|rock|mbube',
  IN: 'canção de filme|bhangra|ghazal|rock|canção folclórica', PK: 'canção de filme|bhangra|ghazal|rock|qawwali', CN: 'balada|pop dançante|canção antiga|rock|canção folclórica', JP: 'balada|pop dançante|enka|rock|min’yō', KR: 'balada|pop dançante|trot|rock|pansori', TH: 'balada|pop dançante|canção antiga|rock|luk thung', ID: 'balada|dangdut|kroncong|rock|canção folclórica', PH: 'balada|budots|kundiman|rock|canção folclórica', SG: 'balada|pop dançante|canção antiga|rock|canção folclórica', AU: 'balada|pop dançante|jazz|rock|country',
  DK: 'balada|música eletrônica|jazz|rock|dansktop', IE: 'balada|pop dançante|canção de pub|rock|música tradicional irlandesa', AT: 'balada|música eletrônica|valsa vienense|austropop|schlager', CZ: 'balada|música eletrônica|canção de autor|rock|polca', RS: 'balada|turbo folk|starogradska|rock|kolo',
  MZ: 'passada|pandza|marrabenta|rap cantado|canto de timbila', CV: 'morna|funaná|coladeira|rap cantado|batuque', DZ: 'balada|raï|chaabi argelino|rock|canção cabila', ET: 'balada|pop amárico|tizita|ethio-jazz|canção de festa', VN: 'balada|vinahouse|bolero vietnamita|rock|quan ho', MY: 'balada|dangdut|keroncong|rock|dikir barat', PA: 'balada|reggae en español|bolero|rock|típico',
  NZ: 'balada|pop dançante|soul|rock|waiata'
};
export const generoDe71 = (pais: string, c: Classe71): string => (GENEROS[pais] ?? 'balada|pop dançante|canção antiga|rock|canção folclórica').split('|')[CLASSES.indexOf(c)];
export const TITULOS71: Record<Classe71, string[]> = {
  lenta: ['Carta de Janeiro', 'O Lado Frio da Cama', 'Quase Avisei', 'Vidro Embaçado', 'Onze Mensagens', 'A Chave de Baixo', 'Metade do Armário', 'Chuva de Alguém', 'Depois do Portão', 'Se Tocar, Atende'],
  danca: ['Elevador', 'Sexta em Dobro', 'Ninguém Senta', 'Sapato na Mão', 'Dois Passos Errados', 'Luz de Geladeira', 'Gira de Novo', 'Vizinho Acordado', 'Calor de Março', 'Até o Ônibus'],
  cancao: ['Rio sem Ponte', 'Café de Ontem', 'A Última Mesa', 'Retrato de Costas', 'Rua Estreita', 'O Afinador', 'Sombra de Chapéu', 'Meia-Luz', 'Um Nome no Vidro', 'Lenço Branco'],
  forte: ['Três da Manhã', 'Porta Batida', 'Fio Desencapado', 'Corre Atrás', 'Ferrugem', 'Alto Demais', 'Garagem Vazia', 'Não Abaixa', 'Estrada Cortada', 'Dente Quebrado'],
  raiz: ['Moda da Estrada', 'Poço Fundo', 'O Boi do Meu Avô', 'Cerca Velha', 'Lua de Colheita', 'Barco de Minha Mãe', 'Reza de Chuva', 'Lampião', 'O Moinho', 'Terra Emprestada']
};

/** As cadeiras: o que faz cada uma virar e o que dá a quem escolhe o seu time. */
export type Vira71 = 'final' | 'exato' | 'risco' | 'raiz' | 'baixo' | 'historia';
export type Da71 = 'tec' | 'voz' | 'pub' | 'duelo' | 'folego' | 'ent';
export const TECNICOS71: Record<string, { s: string; vira: Vira71; gosta: string; da: Da71; diz: string }> = {
  cuida: { s: 'Cuida da voz dos outros como se fosse a própria', vira: 'final', gosta: 'Vira para um final aberto e limpo', da: 'voz', diz: 'Nos ensaios, a sua voz volta mais rápido' },
  ouvido: { s: 'Ouve a nota errada do outro lado do prédio', vira: 'exato', gosta: 'Vira para quem respeita a música', da: 'tec', diz: 'Ensaiar rende o dobro' },
  empresa: { s: 'Vende o artista antes do disco', vira: 'risco', gosta: 'Vira para quem arrisca o agudo', da: 'pub', diz: 'O público já começa mais perto de você' },
  estrada: { s: 'Cantou trinta anos em festa de interior', vira: 'raiz', gosta: 'Vira para canção de raiz ou das antigas, bem contada', da: 'folego', diz: 'Ensina a respirar: um fôlego a mais em toda música' },
  sussurro: { s: 'Nunca levantou a voz, nem para pedir táxi', vira: 'baixo', gosta: 'Vira para quem sabe cantar baixo', da: 'ent', diz: 'Quem entende de música começa mais perto de você' },
  palco: { s: 'Já caiu do palco cantando e não perdeu o verso', vira: 'historia', gosta: 'Vira para quem já conquistou a plateia', da: 'duelo', diz: 'Na batalha, você entra com vantagem' }
};
export const RIVAIS71M: Record<string, { s: string; forca: number }> = {
  igreja: { s: 'Aprendeu a cantar no coral, na última fila', forca: 88 }, bar: { s: 'Canta em bar desde os quinze', forca: 86 }, gemido: { s: 'Fecha os olhos e o público também', forca: 84 }, atriz: { s: 'Conta a história melhor do que canta', forca: 80 }, tecnico: { s: 'Afina o próprio copo', forca: 82 }, onibus: { s: 'Cantava no ônibus para pagar a passagem', forca: 87 },
  timido: { s: 'Só olha para o pé, e a voz enche a rua', forca: 83 }, danca: { s: 'Dança tão bem que esquecem de ouvir', forca: 78 }, imita: { s: 'Imita todo mundo, menos a si', forca: 74 }, avo: { s: 'Dedica tudo à avó, e a avó vota muito', forca: 85 }
};
export interface Volta71 { id: string; t: string; s: string; folego?: number; limpo?: number; pub?: Partial<Record<Pub71, number>>; nota?: number; /** A técnica conta em dobro. */ tec?: true }
export const SEMIS71: Volta71[] = [
  { id: 'sem_banda', t: 'A semifinal sem banda', s: 'Só você e um violão. A técnica conta em dobro, e o silêncio também.', tec: true }, { id: 'plateia', t: 'A semifinal na rua', s: 'O palco é uma praça. As famílias desceram com cadeira.', pub: { fam: 10 }, limpo: -5 },
  { id: 'chuva', t: 'A semifinal na chuva', s: 'O teto abriu, o microfone chia. Os agudos saem limpos menos vezes, e o fôlego rende mais.', limpo: -9, folego: 1 }, { id: 'orquestra', t: 'A semifinal com orquestra', s: 'Quarenta músicos atrás de você. Quem entende veio ouvir.', pub: { ent: 10 }, folego: -1 },
  { id: 'escola', t: 'A semifinal na escola', s: 'Quinhentos adolescentes. Eles sabem quando é falso.', pub: { jov: 10 }, folego: -1 }
];
export const FINAIS71: Volta71[] = [
  { id: 'estudio', t: 'A final, ao vivo', s: 'O estúdio de sempre, com o triplo de gente.' }, { id: 'estadio', t: 'A final no estádio', s: 'Vinte mil pessoas. O som volta meio segundo depois.', limpo: -6, pub: { jov: 6, fam: 6 } }, { id: 'teatro', t: 'A final no teatro antigo', s: 'Poltronas de veludo e nenhum eco. Aqui se ouve tudo.', tec: true, pub: { ent: 6 } }
];

export interface Ensaio71 { id: string; r: string; ef: string; voz?: number; tec?: number; pub?: Partial<Record<Pub71, number>>; txt: string }
export const ENSAIOS71: Ensaio71[] = [
  { id: 'tecnico', r: 'Ensaiar com o time', ef: 'A técnica sobe; a voz gasta', tec: 9, voz: -10, txt: 'Quarenta vezes o mesmo verso. Na quadragésima primeira, saiu.' }, { id: 'silencio', r: 'Ficar em silêncio um dia', ef: 'A voz volta', voz: 20, txt: 'Chá, cachecol e bilhetes. Ninguém entende a sua letra.' }
];
/** O que pode aparecer para fazer na semana; cada semana mostra dois ou três destes. */
export const RUA71: Ensaio71[] = [
  { id: 'video', r: 'Gravar um vídeo de bastidor', ef: 'Os jovens votam mais; a voz gasta pouco', voz: -3, pub: { jov: 13 }, txt: 'Você cantou dentro do elevador do prédio. A porta abriu no refrão.' }, { id: 'feira', r: 'Cantar na feira de sábado', ef: 'As famílias votam mais; a voz gasta', voz: -8, pub: { fam: 14 }, txt: 'Duas músicas entre a banca de peixe e a de flores. Pediram a terceira.' },
  { id: 'historia', r: 'Estudar a história da música', ef: 'Quem entende repara; a técnica sobe um pouco', tec: 3, pub: { ent: 12 }, txt: 'Você descobriu quem escreveu, para quem, e por que a ponte é triste.' }, { id: 'radio', r: 'Dar uma entrevista no rádio', ef: 'Famílias e quem entende gostam; a voz gasta', voz: -5, pub: { fam: 7, ent: 7 }, txt: 'Você cantou baixinho no ar. Um caminhoneiro ligou e não disse nada, só buzinou.' },
  { id: 'esquina', r: 'Cantar na saída da escola', ef: 'Jovens e famílias gostam; a voz gasta', voz: -7, pub: { jov: 8, fam: 7 }, txt: 'Trinta mochilas pararam. Um cachorro também.' }, { id: 'banda', r: 'Beber água com a banda', ef: 'A técnica e a voz sobem um pouco', tec: 4, voz: 5, txt: 'O baterista explicou a música com duas colheres. Você entendeu tudo.' }
];
/** Um ensaio que só existe por causa de quem você é. `p`: alguém da sua vida. */
export const MEUS71: (Ensaio71 & { cabe: (c: CtxVida71) => boolean; p?: (c: CtxVida71) => Pessoa | undefined })[] = [
  { id: 'ninar', cabe: c => !!(c.bebe ?? c.crianca), p: c => c.bebe ?? c.crianca, r: 'Cantar para {p} dormir, por telefone', ef: 'A voz descansa cantando baixo; as famílias gostam', voz: 9, pub: { fam: 6 }, txt: '{p} dormiu no segundo verso. É a crítica mais sincera que existe.' },
  { id: 'turma', cabe: c => c.oc?.setor === 'educacao', r: 'Ensaiar com os seus alunos', ef: 'Os jovens votam mais; a técnica sobe um pouco', tec: 3, pub: { jov: 10 }, txt: 'Eles fizeram o coro. Um deles desafina com tanta convicção que ficou.' },
  { id: 'hospital', cabe: c => c.oc?.setor === 'saude', r: 'Cantar no corredor onde você trabalha', ef: 'As famílias votam mais; a voz quase não gasta', voz: -2, pub: { fam: 13 }, txt: 'As portas foram abrindo uma por uma. Ninguém apertou a campainha por três minutos.' },
  { id: 'canteiro', cabe: c => ['construcao', 'manutencao', 'industria', 'engenharia'].includes(c.oc?.setor ?? ''), r: 'Cantar no intervalo, para os colegas', ef: 'As famílias votam mais; a voz gasta um pouco', voz: -5, pub: { fam: 10, jov: 5 }, txt: 'Marcaram o ritmo com martelo. Ficou melhor que o arranjo do programa.' },
  { id: 'estrada', cabe: c => c.oc?.setor === 'transporte', r: 'Ensaiar dirigindo, de janela fechada', ef: 'A técnica sobe; a voz gasta pouco', tec: 7, voz: -4, txt: 'Você cantou de um posto ao outro. O pedágio aplaudiu.' },
  { id: 'terra', cabe: c => c.oc?.setor === 'agro', r: 'Cantar para o gado', ef: 'A voz volta no ar bom; quem entende acha bonito', voz: 10, pub: { ent: 6 }, txt: 'Nenhum animal foi embora. Isso é mais do que você pode dizer da audição.' },
  { id: 'balcao', cabe: c => ['comercio', 'alimentacao', 'beleza'].includes(c.oc?.setor ?? ''), r: 'Atender cantando por uma manhã', ef: 'Famílias e jovens votam mais; a voz gasta', voz: -7, pub: { fam: 9, jov: 7 }, txt: 'A fila deu a volta. Metade não queria comprar nada.' },
  { id: 'vo', cabe: c => !!c.idoso || (!!c.genitor && c.r.idade < 60), p: c => c.idoso ?? c.genitor, r: 'Aprender uma música antiga com {p}', ef: 'Quem entende repara; as famílias também', pub: { ent: 8, fam: 6 }, txt: '{p} lembrou de um verso que não está em disco nenhum.' },
  { id: 'dupla_casa', cabe: c => !!c.par, p: c => c.par, r: 'Passar a música com {p}', ef: 'A técnica sobe um pouco e a voz descansa', tec: 4, voz: 6, txt: '{p} ouviu dezesseis vezes e disse que a nona era a boa.' },
  { id: 'janela', cabe: c => c.r.so, r: 'Cantar na sua janela, à noite', ef: 'Quem entende gosta; a voz gasta pouco', voz: -3, pub: { ent: 9, fam: 4 }, txt: 'Três luzes acenderam no prédio da frente. Uma piscou no ritmo.' }
];
