/**
 * VIDA 71 · O DIRETOR FORA DO SET: o que acontece entre um filme e outro, o que dizem do último, e as frases de quem viu.
 * {q} gente da vida · {a} quem fez o papel principal · {p} quem produz · {o} o último filme (ou o de agora)
 */
import type { Pessoa } from '../../tipos';
import { idadeDe71, type Fatos71 } from './contexto71';

export interface CD71 { f: Fatos71; filme: boolean; ultimo?: { titulo: string; crit: number; pub: number; anos: number; curto: boolean; premio: boolean }; longas: number; nome: number; divida: boolean; ator: boolean }
export interface MudaD71 { d?: number; nome?: number; feliz?: number; estresse?: number; laco?: number; /** O laço com quem fez o papel principal. */ la?: number; /** O próximo roteiro começa melhor. */ arte?: number; /** O próximo pedido de dinheiro tem mais chance. */ porta?: number }
export interface OpD71 { r: string; m: MudaD71; t: string; chance?: number; m2?: MudaD71; t2?: string }
export interface CasoD71 { id: string; quando?: (c: CD71) => boolean; q?: (c: CD71) => Pessoa | undefined; peso?: number; unica?: true; t: string; x: (c: CD71) => string; ops: readonly OpD71[] }
const adulto = (c: CD71, l: Pessoa[]) => l.find(p => idadeDe71(c.f, p) >= 16);
const recente = (c: CD71) => !!c.ultimo && c.ultimo.anos <= 2;
export const CASOS_D71: readonly CasoD71[] = [
  { id: 'locadora', quando: c => !!c.ultimo && c.f.ano >= 1984 && c.f.ano <= 2010, t: 'O filme na prateleira errada', x: c => `Na locadora do bairro, "${c.ultimo!.titulo}" está em "Terror".`, ops: [
    { r: 'Trocar de lugar, sem ninguém ver', m: { feliz: 3 }, t: 'Você pôs em "Drama", de frente. Na semana seguinte, estava de novo em "Terror", de frente.' },
    { r: 'Alugar', m: { feliz: 2, d: -8 }, t: 'Pediram a sua ficha. Leram o nome. Leram a capa. Cobraram do mesmo jeito.' }] },
  { id: 'debate', quando: recente, t: 'Debate depois da sessão', x: c => `Sete pessoas ficaram para falar de "${c.ultimo!.titulo}". Uma levanta a mão: "não é uma pergunta, é um comentário".`, ops: [
    { r: 'Ouvir até o fim', m: { arte: 2, estresse: 1 }, t: 'Durou onze minutos e tinha, no nono, a melhor explicação do seu filme.' },
    { r: 'Perguntar o que cada um cortaria', m: { arte: 4 }, t: 'Todos cortariam a mesma cena. Você levou a informação para casa como quem leva um cachorro.' }] },
  { id: 'escola_filme', quando: c => c.longas >= 1 || (c.ultimo?.crit ?? 0) >= 2, t: 'Querem uma aula', x: () => 'Uma escola oferece doze sábados. São vinte alunos, uma câmera e muita certeza.', ops: [
    { r: 'Dar as aulas', m: { d: 5200, arte: 3, estresse: 3 }, t: 'Uma aluna perguntou por que a câmera se mexe quando ninguém se mexeu. Você não filma mais igual.' },
    { r: 'Dar uma só', m: { d: 500, feliz: 2 }, t: 'Você levou o seu pior plano e explicou cada erro. Foi a aula mais cheia do ano.' },
    { r: 'Recusar', m: {}, t: 'Chamaram quem fez o som do seu filme. Dizem que foi ótimo.' }] },
  { id: 'propaganda', quando: c => c.f.ano >= 1950, t: 'Trinta segundos, um iogurte', x: () => 'Pagam por um dia o que o cinema paga por um inverno. A colher tem de brilhar.', ops: [
    { r: 'Dirigir o iogurte', m: { d: 14000, feliz: -1 }, t: 'Quarenta e uma tomadas da colher. Na última, ela brilhou, e todos se abraçaram de verdade.' },
    { r: 'Dirigir do seu jeito', chance: 0.4, m: { d: 14000, nome: 1.5, feliz: 3 }, t: 'A colher aparece pouco. Uma menina olha a janela e come. Venderam o dobro.', m2: { d: 5000, estresse: 3 }, t2: 'Refizeram sem você. A colher, agora, brilha o tempo todo.' },
    { r: 'Dizer não', m: { feliz: 1 }, t: 'Você contou em casa que disse não. Perguntaram o valor. Você disse menos.' }] },
  { id: 'roteiro_alheio', quando: c => c.longas >= 1, t: 'Um roteiro embaixo da porta', x: () => 'Duzentas páginas, à mão, de quem mora três andares abaixo. Título: "Obra".', ops: [
    { r: 'Ler inteiro', m: { arte: 4 }, t: 'Cento e noventa e nove páginas ruins e uma cena de cozinha que você queria ter escrito. Você foi lá dizer.' },
    { r: 'Devolver com um bilhete', m: { estresse: -1 }, t: 'Você escreveu "continue". Continuaram: agora são trezentas.' }] },
  { id: 'ator_cobra', quando: c => recente(c), t: '{a} não gostou do que viu', x: () => 'Diz que a melhor cena ficou de fora e que você sabe qual é.', ops: [
    { r: 'Mostrar por que cortou', m: { la: 7 }, t: 'Vocês viram a cena juntos, três vezes. "É boa", disse {a}. "Mas é de outro filme."' },
    { r: 'Dar uma cópia da cena', m: { la: 5, d: -120 }, t: '{a} guarda até hoje. Mostra para as visitas antes do jantar.' },
    { r: 'Dizer que filme é de quem dirige', m: { la: -12, arte: 1 }, t: '{a} concordou e foi trabalhar com outra pessoa.' }] },
  { id: 'casa_filme', quando: c => c.filme, q: c => c.f.par, t: 'O filme mora na sua casa', x: (_c) => 'Há um figurino no box do banheiro e um cronograma colado na geladeira. {q} pediu para achar a manteiga.', ops: [
    { r: 'Levar tudo para outro lugar', m: { d: -600, laco: 6 }, t: 'Voltou a haver mesa. Vocês jantaram nela sem assunto, e foi bom.' },
    { r: 'Pôr {q} no cronograma', chance: 0.6, m: { laco: 7, feliz: 2 }, t: 'Quintas, oito da noite: "{q}, sem atraso". Cumprido em todas.', m2: { laco: -5 }, t2: '{q} viu o próprio nome entre "gerador" e "banheiro químico".' },
    { r: 'Prometer que acaba logo', m: { laco: -4, estresse: 2 }, t: '{q} perguntou qual. Você achou que era do filme atual.' }] },
  { id: 'filho_cinema', q: c => adulto(c, c.f.filhos), quando: c => !!c.ultimo, unica: true, t: '{q} viu o seu filme sem avisar', x: () => 'Comprou entrada, sentou na última fila e só contou uma semana depois.', ops: [
    { r: 'Perguntar o que achou', m: { laco: 7, arte: 2 }, t: '"Você fica o filme todo na porta", disse {q}. "A câmera, digo."' },
    { r: 'Não perguntar', m: { laco: 2, estresse: 1 }, t: '{q} esperou. Depois disse que o som estava bom.' }] },
  { id: 'reconhece', quando: c => c.ultimo !== undefined && c.ultimo.pub >= 2 && recente(c), t: 'O garçom sabe quem você é', x: c => `Ele viu "${c.ultimo!.titulo}" duas vezes. Quer contar o final que faria.`, ops: [
    { r: 'Escutar o final', m: { arte: 3, feliz: 2 }, t: 'É melhor que o seu em um ponto: o cachorro volta.' },
    { r: 'Pedir a conta', m: {}, t: 'Veio com dez por cento e um final alternativo, escrito atrás.' }] },
  { id: 'devendo', quando: c => c.divida, t: 'O filme acabou, a dívida não', x: () => 'O dono do caminhão de luz ligou. Educado, pela quarta vez.', ops: [
    { r: 'Pagar uma parte e filmar o casamento da filha', m: { d: -900, feliz: 2 }, t: 'É o casamento mais bem iluminado da cidade. Ele perdoou o resto na valsa.' },
    { r: 'Pedir mais seis meses', chance: 0.55, m: { estresse: 3 }, t: 'Ele deu. "Mas no próximo, a luz é de outro."', m2: { nome: -1.5, estresse: 5 }, t2: 'Ele contou para os outros caminhões.' }] },
  { id: 'gaveta', quando: c => !c.filme, t: 'Três começos e nenhum filme', x: () => 'Você tem três cadernos. No primeiro, uma mulher espera. No segundo, também.', ops: [
    { r: 'Juntar os três', m: { arte: 5, estresse: 2 }, t: 'É a mesma mulher. Você levou anos para se apresentar.' },
    { r: 'Queimar os três', m: { feliz: 3 }, t: 'O segundo demorou a pegar fogo. Você entendeu o recado e salvou.' },
    { r: 'Contar em voz alta numa mesa', chance: 0.5, m: { porta: 0.12 }, t: 'Uma pessoa da mesa conhecia uma pessoa. A história saiu do bar com telefone.', m2: { feliz: -1 }, t2: 'No meio da melhor parte, trouxeram a pizza.' }] },
  { id: 'produtor_jantar', quando: c => c.longas >= 1 && !c.filme, t: '{p} convida para jantar', x: () => 'Não fala de cinema até a sobremesa. Aí pergunta: "E uma comédia?".', ops: [
    { r: 'Inventar uma comédia ali mesmo', chance: 0.55, m: { porta: 0.18, feliz: 2 }, t: 'Você inventou entre duas colheradas. {p} riu com a boca cheia.', m2: { porta: 0.02 }, t2: 'Você contou uma tragédia, mais depressa.' },
    { r: 'Falar do filme que quer fazer', m: { porta: 0.07, arte: 2 }, t: '{p} não entendeu e pediu para ouvir de novo. É assim que começa.' }] },
  { id: 'copia', quando: c => (c.ultimo?.anos ?? 0) >= 8, unica: true, t: 'Acharam uma cópia', x: c => `"${c.ultimo!.titulo}" estava num depósito, atrás de cadeiras. Uma sessão única, sábado à tarde.`, ops: [
    { r: 'Ir ver', m: { feliz: 4, arte: 3 }, t: 'Você tinha esquecido uma cena inteira. Era boa. Quem era aquela pessoa que filmava assim?' },
    { r: 'Convidar a equipe de então', m: { feliz: 7, la: 8 }, t: 'Vieram nove. Ninguém olhou para a tela: ficaram se procurando no escuro dela.' }] },
  { id: 'ator_dirige', quando: c => c.ator, unica: true, t: 'Do outro lado', x: () => 'O elenco para de rir quando você chega. Até ontem, você ria junto.', ops: [
    { r: 'Contar um erro seu de cena', m: { la: 6, arte: 2 }, t: 'Riram. Depois, um a um, trouxeram os deles. O ensaio andou como nunca.' },
    { r: 'Aceitar o silêncio', m: { arte: 3, estresse: 2 }, t: 'Você descobriu para que serve a cadeira com o nome: para ninguém sentar perto.' }] },
  { id: 'jornal_velho', quando: c => (c.ultimo?.crit ?? 3) === 0 && recente(c), t: 'Quem falou mal quer conversar', x: () => 'A pessoa que acabou com o seu filme no jornal está na mesma fila de banco, logo atrás.', ops: [
    { r: 'Perguntar o que faltou', m: { arte: 5, estresse: 2 }, t: '"Faltou você", respondeu, sem maldade. A fila andou.' },
    { r: 'Elogiar o texto', m: { feliz: 4 }, t: 'Ficou sem saber onde pôr as mãos. Deixou você passar na frente do caixa.' }] },
  { id: 'reality_dir', quando: c => !!c.f.v.reality70 || !!c.f.v.humor71, unica: true, t: 'Conhecem você de outro lugar', x: c => (c.f.v.humor71 ? 'Na reunião, esperam a piada. Você veio falar de um filme sobre silêncio.' : 'Na reunião, querem saber do programa. Você veio falar de um filme.'), ops: [
    { r: 'Usar isso a seu favor', m: { porta: 0.1, feliz: 1 }, t: 'Você deu dez minutos do que queriam e, no riso, passou o roteiro pela mesa.' },
    { r: 'Só falar do filme', chance: 0.45, m: { porta: 0.14, arte: 1 }, t: 'No quinto minuto, pararam de esperar outra coisa.', m2: { feliz: -2 }, t2: 'Agradeceram. Alguém pediu uma foto.' }] }
];

/* ------------------------------------------------------------------ a estreia */
export interface VozF71 { id: string; n: number; x: string; quando?: (c: { curto: boolean; ano: number; corteDeles: boolean; vida: boolean; voce: boolean; brt: boolean }) => boolean; peso?: number; regra?: { espera: number } }
const V = (id: string, n: number, x: string, quando?: VozF71['quando']): VozF71 => ({ id, n, x, peso: quando ? 2.5 : 1, regra: { espera: 8 }, ...(quando ? { quando } : {}) });
export const CRITICA_F71: readonly VozF71[] = [
  V('fc0a', 0, 'Escreveram que há uma ideia em algum lugar do filme. Não disseram qual.'), V('fc0b', 0, 'Uma estrela, e pediram desculpas às outras quatro.'), V('fc0c', 0, 'O texto elogia a sala, a poltrona e o fim.'), V('fc0d', 0, '"Parece remontado por um comitê", disseram. Foi.', c => c.corteDeles), V('fc0e', 0, 'Dizem que você devia ter ficado de um lado só da câmera.', c => c.voce), V('fc0f', 0, 'O júri mandou uma carta: "agradecemos a duração".', c => c.curto),
  V('fc1a', 1, '"Irregular", disseram, que é como se chama o filme com uma cena boa.'), V('fc1b', 1, 'Gostaram da primeira meia hora e de {a}.'), V('fc1c', 1, '"Promete", escreveram. Já tinham escrito isso do anterior, de outra pessoa.'), V('fc1d', 1, 'Compararam com três filmes que você não viu.'), V('fc1e', 1, 'Um colega de festival anotou o seu nome num guardanapo.', c => c.curto), V('fc1f', 1, '"Sincero até demais", disseram. Era a sua casa.', c => c.vida),
  V('fc2a', 2, 'Escreveram que "{o}" não explica nada e que, por uma vez, isso faz bem.'), V('fc2b', 2, 'Dois jornais que nunca concordam concordaram.'), V('fc2c', 2, 'Falam do plano da porta. Você quase cortou o plano da porta.'), V('fc2d', 2, '"{a} nunca esteve assim", escreveram. {a} mandou emoldurar.'), V('fc2e', 2, 'Em dez minutos, disseram, cabe mais do que em muita coisa de duas horas.', c => c.curto), V('fc2f', 2, '"Dá para sentir que alguém viveu isso", escreveram. Em casa, ninguém comentou.', c => c.vida),
  V('fc3a', 3, 'Uma crítica termina assim: "Não sei escrever sobre este filme. Vou ver de novo".'), V('fc3b', 3, 'Põem "{o}" em listas ao lado de gente morta e famosa.'), V('fc3c', 3, 'Uma professora escreveu para dizer que mudou a última aula do curso.'), V('fc3d', 3, 'Aplaudiram sentados, um tempo comprido, e só depois se lembraram de levantar.'), V('fc3e', 3, 'Um filme de dez minutos na capa do caderno. O jornal explicou por quê em meia página.', c => c.curto),
  V('fc0g', 0, 'A crítica saiu no pé da página, embaixo da previsão do tempo. A previsão também errou.'), V('fc0h', 0, 'Disseram que "{o}" tem um excelente título.'), V('fc0i', 0, 'Quem escreveu saiu antes do fim e teve a honestidade de contar.'), V('fc0j', 0, 'Elogiaram muito a fotografia. Só a fotografia. Três vezes.'),
  V('fc1g', 1, 'Um jornal deu duas estrelas; outro, quatro. Você guardou o outro.'), V('fc1h', 1, 'Escreveram o nome do filme certo e o seu errado.'), V('fc1i', 1, '"Falta coragem no final", disseram. Você tinha filmado dois.'), V('fc1j', 1, 'Perguntaram se o cachorro da segunda cena era um símbolo. Era um cachorro.'),
  V('fc2g', 2, 'Pela primeira vez, citaram um filme seu para falar de outro.'), V('fc2h', 2, 'Descobriram na montagem uma intenção que você passou a ter.'), V('fc2i', 2, 'Quem detestou o anterior escreveu "retiro uma parte do que disse".'), V('fc2j', 2, 'O texto inteiro é sobre um silêncio de onze segundos.'),
  V('fc3f', 3, 'Três críticos escreveram a mesma frase, sem combinar: "é preciso ver".'), V('fc3g', 3, 'Compararam você com você, e saiu ganhando.'), V('fc3h', 3, 'Uma cinemateca pediu a cópia para guardar no frio.')
];
export const PUBLICO_F71: readonly VozF71[] = [
  V('fp0a', 0, 'Na sessão das quatro, uma pessoa. Tinha errado de sala, e ficou por educação.', c => !c.curto), V('fp0b', 0, 'Saiu de cartaz na quinta. Tinha entrado na sexta.', c => !c.curto), V('fp0c', 0, 'Quem viu foi a equipe, e metade já conhecia o final.'), V('fp0d', 0, 'Passou entre um curta sobre peixes e o intervalo.', c => c.curto), V('fp0e', 0, 'A sala vazia tinha uma acústica linda.'),
  V('fp1a', 1, 'Deu para três semanas, na sala de baixo.', c => !c.curto), V('fp1b', 1, 'Quem foi mandou um amigo. O amigo não foi.'), V('fp1c', 1, 'Encheu numa cidade só, e ninguém sabe por que justo nessa.', c => !c.curto), V('fp1d', 1, 'Passou numa escola, num clube e num lençol de praça.', c => c.curto), V('fp1e', 1, 'Um cinema de bairro pediu para ficar com o cartaz.'),
  V('fp2a', 2, 'Abriram uma sessão às dez da manhã. Encheu de aposentados e de gente matando aula.', c => !c.curto), V('fp2b', 2, 'Discutem o final no ônibus. Você ouviu duas versões, e gostou das duas.'), V('fp2c', 2, 'Riram onde era para rir e, melhor, onde não era.'), V('fp2d', 2, 'Cópias da cópia passam de mão em mão.', c => c.curto && c.ano >= 1980), V('fp2e', 2, 'A bilheteira decorou o horário e o nome da personagem.', c => !c.curto),
  V('fp3a', 3, 'Trinta e uma semanas. Desmontaram o cartaz e tiveram de pôr de volta.', c => !c.curto), V('fp3b', 3, 'Batizaram um bar com o nome do filme. O bar vai bem.'), V('fp3c', 3, 'Ninguém mais consegue dizer a frase da porta sem rir ou sem chorar.'), V('fp3d', 3, 'Pediram continuação. Todos morrem no final, ou quase, e mesmo assim pediram.', c => !c.curto), V('fp3e', 3, 'Um curta com fila. O dono do cinema tirou foto da fila.', c => c.curto),
  V('fp0f', 0, 'Venderam mais pipoca do que ingresso.', c => !c.curto), V('fp0g', 0, 'Alguém dormiu na terceira fila e agradeceu na saída.'), V('fp0h', 0, 'Choveu na semana inteira. Foi o que você disse a todo mundo.'),
  V('fp1f', 1, 'Quem gostou gostou muito. Eram onze.'), V('fp1g', 1, 'Um casal brigou por causa do final. Vieram ver de novo, para decidir.'), V('fp1h', 1, 'Metade da sala era da família de {a}. Bateram palmas por todos.', c => !c.voce),
  V('fp2f', 2, 'No terceiro domingo, puseram cadeiras no corredor.'), V('fp2g', 2, 'Um homem na padaria contou o filme inteiro para você, sem saber.'), V('fp2h', 2, 'As pessoas saem andando devagar, e param na calçada.'),
  V('fp3f', 3, 'Nasceram duas crianças com o nome da personagem. Você soube de duas.'), V('fp3g', 3, 'Há quem tenha visto nove vezes. Escreveu contando, com os horários.'), V('fp3h', 3, 'O cinema da sua infância passou o filme e guardou um lugar com o seu nome.')
];
/** O dia de quem é assistente de direção: o que se aprende segurando a prancheta. */
export const ASSIST71: readonly { id: string; x: string }[] = [
  { id: 'as1', x: 'Você passou seis semanas pedindo silêncio. No último dia, pediu sem querer, em casa.' }, { id: 'as2', x: 'O seu trabalho era saber onde estava todo mundo. Uma tarde, só você sabia, e filmaram a cena por sua causa.' },
  { id: 'as3', x: 'Quem dirigia perguntou o que você faria. Você disse. Não fizeram, mas perguntaram de novo no dia seguinte.' }, { id: 'as4', x: 'Você dirigiu a cena do fundo: quarenta figurantes atravessando uma rua. Um deles acenou para a câmera em todas.' },
  { id: 'as5', x: 'Você errou a ordem do dia e trinta pessoas foram parar numa praia, sem praia no roteiro. Aproveitaram.' }, { id: 'as6', x: 'Você aprendeu que o filme se faz às cinco da manhã, no telefone, antes de qualquer câmera.' }
];
