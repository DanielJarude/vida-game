/**
 * VIDA 71 · O QUE O OFÍCIO DE ATUAR FAZ COM A VIDA, fora de cena. {q} é gente da vida; {r}, quem disputa os mesmos papéis;
 * {o}, a obra; {n}, a personagem; {k}, quem ficou com o papel recusado.
 */
import type { Pessoa } from '../../tipos';
import { idadeDe71, type Fatos71 } from './contexto71';
import type { Tipo71 } from './papeis71';

export interface MudaA71 { d?: number; nome?: number; laco?: number; feliz?: number; estresse?: number; /** Muda a próxima estreia. */ crit?: number; pub?: number; /** Desgruda (ou gruda) o tipo. */ tipo?: number; /** Laço com o rival. */ rival?: number; /** As notas da escola (criança). */ escola?: number; /** Parar de atuar por uns anos (criança). */ parar?: true; /** Chega um papel de gente grande. */ convite?: true }
export interface OpA71 { r: string; m: MudaA71; t: string; chance?: number; m2?: MudaA71; t2?: string }
/** O que o caso lê: a vida, a obra em curso ou a última, o tipo que grudou e o papel recusado. */
export interface CA71 { f: Fatos71; tela: boolean; tipo?: Tipo71; tipoNome?: string; emCena?: { titulo: string; personagem: string; onde: string; longe: boolean; meses: number }; ultima?: { titulo: string; personagem: string; critica: number; publico: number; anos: number; tipo: string }; recusado?: { titulo: string; quem: string; deu: boolean }; obras: number; nome: number; agente: boolean; desde: number }
export interface CasoA71 { id: string; peso?: number; espera?: number; unica?: true; q?: (c: CA71) => Pessoa | undefined; quando?: (c: CA71) => boolean; t: string; x: (c: CA71, p?: Pessoa) => string; ops: readonly OpA71[] }
const E = (p?: Pessoa) => (p?.genero === 'feminino' ? 'ela' : 'ele'), M = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const crianca = (c: CA71, a: number, b: number) => c.f.filhos.find(p => { const i = idadeDe71(c.f, p); return i >= a && i <= b; });
export const CASOS_A71: readonly CasoA71[] = [
  { id: 'grudou', espera: 6, peso: 3, quando: c => !!c.tipo, t: 'Você virou "{tipo}"', x: c => `Três papéis parecidos seguidos. ${c.agente ? 'Quem cuida da sua agenda diz que não é azar, é mercado.' : 'Na rua, chamam você assim, sem maldade.'}`, ops: [
    { r: 'Aceitar o apelido e cobrar por ele', m: { d: 3500, nome: 1, tipo: 1 }, t: 'Você passou a ser a primeira pessoa em quem pensam. Para isso. Só para isso.' },
    { r: 'Passar um ano dizendo não a esse papel', m: { d: -1500, tipo: -2, feliz: 2 }, t: 'Foram quatro nãos. No quinto telefonema, ofereceram outra coisa, com um pouco de medo.' },
    { r: 'Fazer uma peça pequena com o contrário', m: { d: -800, tipo: -2, crit: 0.06 }, t: 'Sessenta lugares, e um deles era de quem escolhe elenco.' }] },
  { id: 'recusou_deu', espera: 5, peso: 4, quando: c => !!c.recusado?.deu, t: '"{rec}" é um sucesso', x: () => 'O papel que você recusou está nos cartazes, com a cara de {k}. Todo mundo que você conhece já viu.', ops: [
    { r: 'Ir ver', m: { feliz: 1, estresse: 1, crit: 0.04 }, t: '{k} fez uma coisa que você não faria. Era melhor. Você ficou até acenderem as luzes.' },
    { r: 'Ligar para {k} e dar os parabéns', m: { rival: 10, nome: 1 }, t: '{k} disse: "eu só peguei porque você não quis". Vocês dois sabiam, e ficou mais leve.' },
    { r: 'Contar em toda roda que era seu', m: { nome: -1, estresse: 2 }, t: 'Na terceira roda, alguém completou a história por você.' }] },
  { id: 'recusou_fracasso', espera: 6, peso: 3, quando: c => !!c.recusado && !c.recusado.deu, t: '"{rec}" saiu de cartaz em doze dias', x: () => '{k} fez o papel que você recusou. Dizem que está em casa, sem atender ninguém.', ops: [
    { r: 'Levar uma sopa', m: { rival: 14, feliz: 2 }, t: '{k} abriu a porta de pijama. "Você sabia", disse. Você não sabia. Só não tinha gostado do final.' },
    { r: 'Deixar para lá', m: {}, t: 'Você guardou o recorte do jornal, sem saber bem por quê.' }] },
  { id: 'filho_ve', espera: 8, q: c => crianca(c, 4, 9), quando: c => !!c.ultima, t: '{q} viu você na história', x: (c, p) => `${M(E(p))} não entendeu que era faz de conta. Quer saber se ${c.ultima!.personagem} vai voltar, e se vai gostar mais ${c.f.filhos.length > 1 ? 'dos outros filhos' : 'da outra casa'}.`, ops: [
    { r: 'Levar para ver por dentro', m: { laco: 6, feliz: 2 }, t: '{q} descobriu que a parede da casa era de pano e ficou {q:aliviado|aliviada} o resto do dia. Pediu para ficar com o pano.' },
    { r: 'Mandar um bilhete assinado pela personagem', m: { laco: 5 }, t: '{n} escreveu que estava bem, e que a sua casa era mais bonita. O bilhete está na geladeira.' },
    { r: 'Explicar com calma', m: { laco: 2 }, t: '{q} ouviu até o fim, com muita atenção, e perguntou de novo se {n} vai voltar.' }] },
  { id: 'filho_quer', espera: 12, q: c => crianca(c, 10, 17), quando: c => c.obras >= 4, t: '{q} quer fazer teste', x: () => 'Um comercial de biscoito precisa de alguém dessa idade. A produção perguntou, brincando. {q} não estava brincando.', ops: [
    { r: 'Deixar tentar', chance: 0.4, m: { laco: 5, d: 1500 }, t: '{q} passou. Comeu quarenta biscoitos, e biscoito não entra mais em casa.', m2: { laco: 3 }, t2: 'Não passou. Na volta, silêncio no carro. Você contou os seus nãos, um por um, até {q} rir no décimo sétimo.' },
    { r: 'Dizer que espere os dezoito', m: { laco: -4 }, t: '{q} anotou a data no calendário, com caneta vermelha.' },
    { r: 'Dar aula em casa, aos domingos', m: { laco: 7, feliz: 2 }, t: 'Domingo virou dia de cena na sala. {q} sabe escutar, que é o difícil.' }] },
  { id: 'par_ciume', espera: 9, q: c => (c.f.mora ? c.f.par : undefined), quando: c => !!c.ultima && c.ultima.anos <= 1, t: '{q} não gostou do beijo', x: () => 'Disse que não tem nada. Lavou a mesma panela três vezes.', ops: [
    { r: 'Contar como foi: vinte pessoas e um ventilador', m: { laco: 4 }, t: 'Você contou do ventilador, da marca no chão e do cheiro de cola. {q} riu no "corta, de novo, sem o nariz".' },
    { r: 'Dizer que é trabalho', m: { laco: -4 }, t: '"Eu sei que é trabalho", disse {q}. A panela brilhava.' },
    { r: 'Levar {q} à próxima gravação', chance: 0.65, m: { laco: 6 }, t: '{q} passou quatro horas numa cadeira de plástico e nunca mais teve ciúme. Teve pena.', m2: { laco: -5, estresse: 2 }, t2: 'Justo naquele dia, saiu bonito.' }] },
  { id: 'longe', espera: 5, peso: 3, q: c => (c.f.mora ? c.f.par : c.f.r.mora.find(m => m.p.nome && idadeDe71(c.f, m.p) >= 12)?.p), quando: c => !!c.emCena?.longe, t: 'Quatro meses longe', x: () => '"{o}" é feito em outra cidade. {q} mandou dizer que está tudo bem, o que quer dizer que a máquina de lavar quebrou.', ops: [
    { r: 'Voltar todo fim de semana', m: { d: -2200, laco: 6, estresse: 4 }, t: 'Dez horas de estrada para um almoço. {q} fingiu que não fazia questão, com a mesa posta desde cedo.' },
    { r: 'Ligar toda noite, na mesma hora', m: { laco: 3, d: -200 }, t: 'Às nove. Às vezes não havia assunto e ninguém desligava.' },
    { r: 'Entrar no papel e aparecer no fim', m: { laco: -7, crit: 0.1 }, t: '{n} nunca esteve tão bem. Em casa, mudaram o sofá de lugar e ninguém avisou.' }] },
  { id: 'nao_sai', espera: 6, quando: c => !!c.emCena, t: '{n} veio para casa', x: c => `A filmagem acabou às sete. À mesa do jantar, você respondeu com a voz de ${c.emCena!.personagem}. ${c.f.r.mora.length ? 'Pararam de mastigar.' : 'Morando só, demorou para notar.'}`, ops: [
    { r: 'Inventar um ritual para sair', m: { estresse: -4 }, t: 'Lavar o rosto, trocar o sapato, dizer o próprio nome no espelho. Parece bobagem. É o que separa os vinte anos de carreira dos três.' },
    { r: 'Ficar dentro até o fim', m: { crit: 0.1, estresse: 7 }, t: 'Você dormiu e acordou {n}. No último dia de trabalho, não sabia que café pedir.' }] },
  { id: 'parente_retrato', espera: 10, q: c => c.f.mae ?? c.f.pai, quando: c => !!c.ultima && c.ultima.critica >= 2, t: '{q} se reconheceu', x: (_c, p) => `"Essa mão na cintura é minha", disse ${E(p)}, no meio do almoço, apontando para você com o garfo.`, ops: [
    { r: 'Confessar', m: { laco: 5 }, t: '{q} passou uma semana reclamando com a vizinhança, com muito orgulho e a mão na cintura.' },
    { r: 'Negar', m: { laco: -1 }, t: '{q} foi até o espelho, pôs a mão na cintura e voltou sem dizer nada.' }] },
  { id: 'anos_sem', espera: 4, peso: 3, quando: c => !c.emCena && (!c.ultima || c.ultima.anos >= 2) && c.desde >= 2, t: 'O telefone não toca', x: c => (c.agente ? 'Quem cuida da sua agenda parou de dizer "essa semana" e passou a dizer "esse semestre".' : 'Você já conferiu se a linha está funcionando. Está.'), ops: [
    { r: 'Dar aula de teatro no bairro', m: { d: 2600, feliz: 3 }, t: 'Onze alunos, um aposentado e uma menina que não fala. Na mostra de fim de ano, ela falou.' },
    { r: 'Fazer dublagem e locução', m: { d: 3800, estresse: 1 }, t: 'Você foi um urso, um general e um liquidificador. Uma criança reconheceu o urso na padaria.' },
    { r: 'Ir a todas as estreias dos outros', chance: 0.5, m: { nome: 1, d: -500, crit: 0.03 }, t: 'Na sétima, alguém disse: "engraçado, ontem falamos de você". Era mentira. Uma semana depois, deixou de ser.', m2: { d: -500, estresse: 2 }, t2: 'Perguntaram sete vezes o que você anda fazendo. Você anda indo a estreias.' }] },
  { id: 'cobra_politica', espera: 12, quando: c => c.nome >= 35 && c.f.ano >= 1945, t: 'Querem a sua cara num cartaz', x: () => 'É ano de eleição. Os dois lados ligaram. Os dois dizem que é pela cultura.', ops: [
    { r: 'Apoiar quem você acredita', m: { nome: -1, feliz: 2, d: -1000 }, t: 'Metade da rua atravessou para apertar a sua mão. A outra metade atravessou também.' },
    { r: 'Não apoiar ninguém', m: { nome: 0 }, t: 'Os dois lados disseram que o seu silêncio era eloquente. Discordaram sobre o quê.' }] },
  { id: 'nariz', espera: 14, unica: true, quando: c => c.tela && c.f.i >= 18 && c.f.i <= 50 && c.f.ano >= 1950, t: 'Uma sugestão sobre o seu nariz', x: () => 'Um produtor disse que, com "um retoque", você faria outros papéis. Deixou o cartão de um médico.', ops: [
    { r: 'Rasgar o cartão', m: { feliz: 2, crit: 0.04 }, t: 'Anos depois, um retrato seu saiu numa revista de perfil. A legenda elogiava o nariz.' },
    { r: 'Guardar o cartão', m: { estresse: 3 }, t: 'Você passou um mês vendo o nariz em tudo, inclusive em colheres.' }] },
  { id: 'fa', espera: 9, quando: c => c.nome >= 30, t: 'Uma carta de quatorze páginas', x: c => `Alguém ${c.f.ano >= 2005 ? 'escreveu à mão, coisa que não se faz mais' : 'escreveu, com letra miúda'}. Diz que "${c.ultima?.titulo ?? 'aquela história'}" passou na noite em que ia desistir de tudo, e que ficou para ver o fim.`, ops: [
    { r: 'Responder à mão', m: { feliz: 5 }, t: 'Você escreveu e rasgou três respostas. A quarta dizia só: "ainda bem".' },
    { r: 'Guardar e não responder', m: { feliz: 2, estresse: 1 }, t: 'A carta está na gaveta de cima. Nos dias ruins, você abre a gaveta e não lê. Basta saber.' }] },
  { id: 'rival_teste', espera: 6, peso: 2, quando: c => c.obras >= 1, t: '{r} na mesma sala de espera', x: () => 'O mesmo papel, a mesma idade, a mesma camisa. {r} esqueceu o texto em casa.', ops: [
    { r: 'Emprestar o seu', m: { rival: 12, feliz: 1 }, t: 'Vocês leram juntos, encostados na parede. O papel ficou com uma terceira pessoa, que chegou atrasada.' },
    { r: 'Desejar boa sorte', m: { rival: -3 }, t: '"No teatro se deseja outra coisa", disse {r}. Você sabia.' },
    { r: 'Passar o texto em voz alta, para {r} ouvir', m: { rival: 6, crit: 0.03 }, t: 'Você ensaiou alto. {r} foi pescando. Entrou antes, usou a sua pausa e agradeceu com os olhos.' }] },
  { id: 'rival_doente', espera: 14, quando: c => c.obras >= 6, t: '{r} pediu para você ficar com o papel', x: () => 'Quebrou a perna a dez dias da estreia. Podia ter sugerido qualquer um.', ops: [
    { r: 'Aceitar e devolver na temporada seguinte', m: { d: 3000, rival: 15, nome: 1 }, t: 'Você fez trinta noites e devolveu a chave do camarim com um recado no espelho. {r} nunca apagou.' },
    { r: 'Aceitar e ficar', m: { d: 5000, rival: -20, nome: 2 }, t: 'A produção preferiu manter. {r} assistiu à última sessão, de pé, no fundo.' },
    { r: 'Recusar', m: { rival: 3 }, t: '{r} entendeu errado. Depois entendeu certo.' }] },
  { id: 'professor_antigo', espera: 20, unica: true, quando: c => c.obras >= 3, t: 'Quem ensinou você está na plateia', x: () => 'Terceira fila, bengala, o mesmo casaco do curso. Você soube no meio da cena.', ops: [
    { r: 'Fazer a cena do jeito que aprendeu', m: { feliz: 4, crit: 0.05 }, t: 'No camarim, ouviu: "o pé esquerdo, ainda". Foi o maior elogio da temporada.' },
    { r: 'Mostrar o que mudou', m: { feliz: 3, crit: 0.05 }, t: '"Não fui eu que ensinei isso", disse a pessoa, contente. E pediu carona.' }] },
  { id: 'dinheiro_irregular', espera: 7, quando: c => c.f.r.dinheiro < 2500 && c.obras >= 1, t: 'Conhecem você no mercado, e a dívida também', x: () => 'Pediram uma foto com você no caixa. Atrás da foto, a fila esperava o seu cartão passar.', ops: [
    { r: 'Fazer presença em festa de quinze anos', m: { d: 2200, estresse: 3 }, t: 'Você dançou a valsa com quatorze primas. A décima quinta era a aniversariante, e pediu para trocar por um refrigerante.' },
    { r: 'Pedir adiantamento do próximo trabalho', chance: 0.5, m: { d: 1800 }, t: 'Adiantaram metade. A outra metade já tinha dono.', m2: { estresse: 3 }, t2: '"Que próximo trabalho?", perguntaram.' },
    { r: 'Rir com a moça do caixa', m: { feliz: 1 }, t: 'Ela também fazia teatro, às quintas. Passou o cartão de novo, com jeito.' }] },
  { id: 'autografo_errado', espera: 11, quando: c => c.nome >= 15, t: '"Eu adoro o seu trabalho, {r}"', x: () => 'A pessoa está emocionada. Tem caneta, tem papel, tem o nome errado.', ops: [
    { r: 'Assinar {r}', m: { feliz: 2, rival: 5 }, t: 'Você assinou com capricho. {r} soube e começou a assinar o seu.' },
    { r: 'Corrigir com delicadeza', m: { nome: 0 }, t: '"Ah", disse a pessoa. Pediu o autógrafo assim mesmo, para um tio.' }] },
  { id: 'peca_escola', espera: 12, q: c => crianca(c, 5, 12), quando: c => c.obras >= 2, t: 'A festa da escola de {q}', x: () => 'A professora perguntou, com muito jeito, se você não daria "uma olhadinha" na peça das crianças. {q} faz uma árvore.', ops: [
    { r: 'Dirigir a árvore', m: { laco: 7, feliz: 3 }, t: 'Você trabalhou a árvore três tardes. {q} balançou só quando ventava no texto. Houve quem chorasse pela árvore.' },
    { r: 'Assistir como todo mundo', m: { laco: 5 }, t: 'Você filmou torto, bateu palma na hora errada e gritou o nome de {q}. Foi perfeito.' }] },
  { id: 'cidade_natal', espera: 15, unica: true, quando: c => c.nome >= 28 && c.f.mudou, t: 'Uma homenagem na sua cidade', x: c => `${c.f.natal} quer pôr o seu nome no cinema que fechou. Haverá banda, e o prefeito vai falar.`, ops: [
    { r: 'Ir e pedir que reabram o cinema', chance: 0.4, m: { nome: 2, feliz: 5 }, t: 'Você disse no microfone, na frente da banda. Um ano depois, reabriram às sextas. Você paga a pipoca da primeira fila.', m2: { feliz: 2 }, t2: 'O prefeito aplaudiu muito e não respondeu. A placa ficou bonita.' },
    { r: 'Ir e chorar', m: { feliz: 4 }, t: 'Quem era da sua escola estava lá. Ninguém tinha mudado, só todo mundo.' }] },
  { id: 'exame_corpo', espera: 8, quando: c => !!c.emCena && c.f.i >= 18, t: 'Doze quilos em dois meses', x: () => 'Para ficar parecido com {n}. A produção paga o médico, mas não o risco.', ops: [
    { r: 'Mudar o corpo', m: { crit: 0.12, estresse: 6, d: 1500 }, t: 'A primeira coisa que toda crítica mencionou foi o peso. A segunda foi a cena do espelho.' },
    { r: 'Mudar o andar', m: { crit: 0.06 }, t: 'Você mudou o ponto de apoio, do calcanhar para a ponta. Juraram que você tinha emagrecido.' }] },
  { id: 'recusa_velho', espera: 6, peso: 3, quando: c => c.f.i >= 45, t: 'Agora mandam os papéis de {n:avô|avó}', x: c => `Este ano, três roteiros. Em todos você ${c.f.i >= 60 ? 'aparece numa cadeira, dá um conselho e some' : `é ${c.f.fem ? 'a mãe' : 'o pai'} de alguém que tem dez anos a menos que você`}.`, ops: [
    { r: 'Aceitar o melhor dos três e aumentar por dentro', m: { d: 2500, crit: 0.1 }, t: 'Eram duas cenas. Você pôs um segredo nelas. Escreveram uma terceira.' },
    { r: 'Procurar um texto para a sua idade', m: { d: -900, crit: 0.1, feliz: 3 }, t: 'Você leu quarenta peças. A quadragésima primeira era de uma aluna sua.' },
    { r: 'Mentir a idade', chance: 0.35, m: { nome: 0, d: 3000 }, t: 'Colou. Uma sobrinha comentou a foto com a data certa, mas já tinham assinado.', m2: { nome: -1, estresse: 3 }, t2: 'Alguém achou o programa de uma peça de formatura. Com data.' }] },
  { id: 'dupla_humor', espera: 10, quando: c => !!c.f.v.humor71, t: 'O diretor viu o seu show', x: () => 'Riu muito. Agora não consegue escrever uma cena triste para você sem riscar.', ops: [
    { r: 'Pedir a cena triste assim mesmo', m: { crit: 0.1 }, t: 'A plateia começou rindo, por hábito. Parou no meio, assustada consigo.' },
    { r: 'Aceitar as engraçadas', m: { d: 3000, pub: 0.1, tipo: 1 }, t: 'Você virou o alívio da história. Quando {n} entra, todo mundo se ajeita na cadeira.' }] },
  { id: 'streaming_fama', espera: 12, quando: c => c.tela && c.nome >= 30 && c.f.ano >= 2016, t: 'Viram você em sessenta países', x: () => 'Dublaram a sua voz em nove línguas. A da Turquia é melhor que a sua.', ops: [
    { r: 'Aprender a falar uma delas', m: { d: -1200, crit: 0.05, feliz: 2 }, t: 'Em seis meses você pedia café e pedia perdão. Dava para um papel pequeno.' },
    { r: 'Mandar um recado para quem dubla', m: { feliz: 4 }, t: 'A pessoa respondeu que passou um ano tentando descobrir por que você respira antes do "não".' }] },
  { id: 'mala_teatro', espera: 9, quando: c => !!c.emCena?.longe && !c.tela, t: 'A mala que não chegou', x: () => 'Cinquenta figurinos e a cabeça do rei foram para outra cidade. A peça é às oito.', ops: [
    { r: 'Pedir roupa emprestada na rua', m: { pub: 0.12, feliz: 3 }, t: 'A cidade inteira foi ver o próprio casaco no palco. Aplaudiram o casaco do farmacêutico.' },
    { r: 'Fazer de preto, sem nada', m: { crit: 0.1 }, t: 'Sem coroa, sobrou só o texto. {n} nunca foi tão rei.' }] },
  { id: 'dirigir_vontade', espera: 8, peso: 2, quando: c => c.obras >= 4 && c.f.i >= 24, t: 'Você ficou olhando para o lado errado', x: () => 'No intervalo, em vez de descansar, você foi ver onde punham a câmera. Ou a luz. Alguém perguntou se você queria sentar na cadeira de quem dirige.', ops: [
    { r: 'Sentar', m: { feliz: 3 }, t: 'Dali se via tudo, inclusive você. Se quiser, "Dirigir" agora tem uma porta para um filme curto, por sua conta.' },
    { r: 'Voltar para a sua marca', m: { crit: 0.04 }, t: 'A sua marca estava lá, uma cruz de fita no chão. Você gostou de vê-la.' }] }
];
