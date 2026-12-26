/**
 * VIDA 71 · QUEM ATUA AINDA CRIANÇA: a escola, a assinatura de quem cuida, o relógio do set, a turma, a voz que muda. Leve,
 * e com saída: dá para parar sem que ninguém fique triste. {q} quem cuida ou um irmão · {n} a personagem · {o} a obra
 */
import type { Pessoa } from '../../tipos';
import type { CasoA71, CA71 } from './casosAtor71';

const cuida = (c: CA71): Pessoa | undefined => c.f.mae ?? c.f.pai ?? c.f.avos[0];
export const CASOS_M71: readonly CasoA71[] = [
  { id: 'm_prova', quando: c => !!c.emCena, t: 'Prova de matemática na terça', x: () => 'Na terça também tem cena. A professora disse que fração não espera.', ops: [
    { r: 'Estudar no intervalo, com quem segura o microfone', chance: 0.65, m: { escola: 3, feliz: 2 }, t: 'Quem segura o microfone sabia fração. Tirou oito, vocês dois.', m2: { escola: -4 }, t2: 'Quem segura o microfone também não sabia fração.' },
    { r: 'Pedir para mudar o dia da cena', m: { crit: -0.02, escola: 4 }, t: 'Mudaram. A cena ficou com um céu diferente, e a prova, com um nove.' }, { r: 'Fazer a cena e a segunda chamada', m: { crit: 0.02, escola: -2, estresse: 2 }, t: 'A segunda chamada era mais difícil. Sempre é.' }] },
  { id: 'm_relogio', quando: c => !!c.emCena, t: 'Cinco horas em ponto', x: c => (c.f.ano >= 1990 ? 'É a hora em que criança vai embora, por lei. Falta uma tomada, e todos olham para o relógio.' : 'É a hora combinada com a sua casa. Falta uma tomada, e todos olham para o relógio.'), ops: [
    { r: 'Ir embora', m: { feliz: 2 }, t: '{q} já estava com o seu casaco na mão. A última tomada ficou para amanhã, e saiu melhor.' }, { r: 'Olhar para {q}', m: { laco: 3, crit: 0.01 }, t: '{q} disse "não" com a cabeça antes de alguém perguntar. Você fez cara de pena, e por dentro já estava em casa.' }], q: cuida },
  { id: 'm_dente', quando: c => !!c.emCena && c.f.i <= 9, unica: true, t: 'O dente caiu', x: () => 'Era o da frente. Na cena de ontem ele estava lá, e a de hoje é cinco minutos depois.', ops: [
    { r: 'Contar que engoliu com a maçã', m: { pub: 0.03, feliz: 3 }, t: 'Escreveram a maçã na história. Agora {n} perde um dente por amor à fruta.' }, { r: 'Usar um dente de cera', m: { crit: 0.02, feliz: 2 }, t: 'Tem gosto de vela. Você falou três cenas sem fechar a boca.' }] },
  { id: 'm_cresceu', quando: c => !!c.emCena && c.f.i >= 10, unica: true, t: 'Quatro centímetros', x: () => 'Você cresceu no meio do trabalho. A calça de {n} virou outra calça.', ops: [
    { r: 'Atuar de joelhos dobrados', m: { crit: -0.01, feliz: 2 }, t: 'Funcionou até a cena de correr.' }, { r: 'Avisar', m: { crit: 0.02 }, t: 'Soltaram a barra e puseram uma fala: "Você cresceu". Foi a única sem ensaio.' }] },
  { id: 'm_turma', quando: c => !!c.ultima, t: 'A turma viu', x: () => 'Na segunda-feira, repetiram a sua fala no recreio. Todos. O dia inteiro.', ops: [
    { r: 'Repetir junto, mais alto', m: { feliz: 4 }, t: 'Na quarta, já era uma brincadeira. Na sexta, tinham esquecido, e você quase sentiu falta.' }, { r: 'Ensinar a fazer cara de choro', m: { feliz: 5 }, t: 'Doze crianças chorando no pátio. Chamaram a diretora. Ela riu também.' }, { r: 'Fingir que não é com você', m: { estresse: 2 }, t: 'Um colega novo sentou do seu lado e não disse nada sobre isso. Ficaram amigos.' }] },
  { id: 'm_cofre', quando: c => c.obras >= 1, unica: true, q: cuida, t: 'O dinheiro do trabalho', x: () => '{q} mostrou uma caderneta com o seu nome. Só pode mexer aos dezoito.', ops: [
    { r: 'Perguntar quanto falta para os dezoito', m: { laco: 3 }, t: '"Uns quatrocentos sorvetes", disse {q}. Você achou razoável.' }, { r: 'Pedir uma parte para um presente', m: { laco: 6, feliz: 3, d: -90 }, t: 'Você comprou um guarda-chuva para {q}. Abriram dentro de casa.' }] },
  { id: 'm_irmao', q: c => c.f.irmaos.find(p => !p.especie), quando: c => c.obras >= 1 || !!c.emCena, t: '{q} também quer', x: () => 'Ou não quer que você queira. Ainda não decidiu.', ops: [
    { r: 'Ensaiar juntos', m: { laco: 7, crit: 0.01 }, t: '{q} fez todos os outros papéis, inclusive a chuva.' }, { r: 'Ceder a televisão por um mês', m: { laco: 4, feliz: -1 }, t: 'Durou nove dias. Foi um gesto bonito, por nove dias.' }] },
  { id: 'm_chorar', quando: c => !!c.emCena, t: 'Hoje {n} chora', x: () => 'Um adulto sugeriu que você pensasse em alguma coisa triste. Você não tem muita.', ops: [
    { r: 'Pensar num sorvete que caiu', m: { crit: 0.04, feliz: 1 }, t: 'Era de limão, em janeiro. Caíram duas lágrimas, do tamanho certo.' }, { r: 'Rir até sair água', m: { crit: 0.03, feliz: 3 }, t: 'De longe é igual. Quem dirige jurou que nunca vai contar.' }, { r: 'Pedir para chorar de costas', m: { crit: 0.02 }, t: 'Só os ombros. Uma senhora do figurino precisou sair.' }] },
  { id: 'm_aniversario', quando: c => !!c.emCena, unica: true, t: 'Aniversário no trabalho', x: () => 'O bolo é cenográfico. Avisaram depois da primeira mordida.', ops: [
    { r: 'Elogiar o isopor', m: { feliz: 5 }, t: 'Riram tanto que mandaram buscar um de verdade, e adiantaram a festa da cena.' }, { r: 'Guardar a vela', m: { feliz: 3 }, t: 'Está na gaveta. Foi acesa para oitenta pessoas.' }] },
  { id: 'm_amigo_set', quando: c => !!c.emCena?.longe || c.emCena?.onde === 'set', t: 'Outra criança no set', x: () => 'Faz a sua melhor amizade no filme. Fora dele, não se conhecem, e ninguém começa.', ops: [
    { r: 'Oferecer metade do lanche', m: { feliz: 5, crit: 0.02 }, t: 'Era de queijo dos dois lados. A amizade da tela ficou muito mais fácil de fazer.' }, { r: 'Esperar', m: { crit: -0.01 }, t: 'No último dia, começaram a conversar. Foram os quarenta melhores minutos.' }] },
  { id: 'm_bola', quando: c => !!c.emCena || c.obras >= 1, t: 'Sábado tem jogo', x: () => 'E sábado tem ensaio. O time da rua diz que sem você são dez.', ops: [
    { r: 'Ir ao jogo', m: { feliz: 5, crit: -0.02 }, t: 'Três a três. O joelho ralado entrou no figurino.' }, { r: 'Ir ao ensaio', m: { crit: 0.02, feliz: -2 }, t: 'Perderam. Disseram que foi por sua causa, e isso foi quase um elogio.' }] },
  { id: 'm_voz', quando: c => c.f.i >= 12 && !c.f.fem && (c.obras >= 1 || !!c.emCena), peso: 6, unica: true, t: 'A voz saiu diferente', x: () => 'No meio da frase, ela desceu uma escada. Todos fingiram que não ouviram. Você ouviu.', ops: [
    { r: 'Usar as duas vozes', chance: 0.55, m: { crit: 0.05, feliz: 3 }, t: 'Quem dirige trocou a cena: agora é a de alguém que está deixando de ser criança. Era mesmo.', m2: { feliz: -1 }, t2: 'Refizeram com outra pessoa dublando. Você assistiu a si, com a voz de alguém.' },
    { r: 'Dar um tempo do palco', m: { feliz: 3, parar: true }, t: 'Você devolveu o figurino dobrado. Disseram que a porta fica encostada, e fica mesmo.' }] },
  { id: 'm_papeis', quando: c => c.f.i >= 12 && c.f.fem && (c.obras >= 1 || !!c.emCena), peso: 6, unica: true, t: 'Alta demais para filha, cedo demais para o resto', x: () => 'Os testes de criança pedem um palmo a menos. Os outros pedem cinco anos a mais.', ops: [
    { r: 'Esperar estudando teatro', m: { crit: 0.04, estresse: 1 }, t: 'Você fez três velhas e um rei no grupo da escola. Foi o melhor ano.' }, { r: 'Dar um tempo do palco', m: { feliz: 3, parar: true }, t: 'Você devolveu o figurino dobrado. Disseram que a porta fica encostada, e fica mesmo.' }] },
  { id: 'm_parar', q: cuida, quando: c => c.obras >= 2, unica: true, t: '{q} pergunta se ainda é divertido', x: () => 'Perguntou no carro, olhando para a rua, que é como se perguntam as coisas sérias.', ops: [
    { r: '"É, quando tem lanche"', m: { laco: 5, feliz: 2 }, t: '{q} passou a perguntar sempre. E a levar lanche.' }, { r: '"Queria um ano sem"', m: { laco: 6, feliz: 4, parar: true }, t: '"Então é um ano sem", disse {q}, e ligou o rádio. Você dormiu no banco de trás.' }] }
];
/** Aos 16: quem atuou criança decide se continua. A voz é outra, a altura também, e quem escolhe elenco lembra do nome. */
export const CASOS_PASSAGEM71: readonly CasoA71[] = [
  { id: 'p_volta', quando: c => c.obras >= 1, t: 'Reconheceram o seu nome, não o seu rosto', x: c => `Quem escolhe elenco procurava aquela criança de "${c.ultima?.titulo ?? 'antes'}". Abriu a porta e olhou para cima.`, ops: [
    { r: 'Ler a cena com a voz de agora', m: { convite: true, feliz: 3 }, t: 'Você leu. Houve um silêncio, e depois: "Pode vir na segunda?". Não era papel de criança.' },
    { r: 'Dizer que aquela criança se aposentou', m: { feliz: 3 }, t: 'Riram, e pediram um autógrafo da criança. Você assinou com a letra daquele tempo.' }] },
  { id: 'p_fita', quando: c => c.obras >= 1 && c.f.i >= 17, t: 'Você se viu aos dez', x: c => `Alguém guardou um cartaz de "${c.ultima?.titulo ?? 'antes'}". Você não lembrava do dia, só do lanche.`, ops: [
    { r: 'Procurar quem dirigiu', m: { convite: true }, t: 'Atendeu no segundo toque. "Eu ia esperar mais um ano para ligar."' },
    { r: 'Pendurar no quarto', m: { feliz: 4 }, t: 'Ficou ao lado da janela. As visitas perguntam quem é.' }] }
];
/** Quem cuida assina, ou não: o que você diz decide. */
export const ASSINAR71: readonly { r: string; ef: string; base: number; escola?: true }[] = [
  { r: 'Prometer que a escola vem antes', ef: 'Convence quem vê as suas notas', base: 0.5, escola: true }, { r: 'Fazer a cena na sala, para a família', ef: 'Convence quem gosta de ver você', base: 0.62 }, { r: 'Deixar para lá', ef: 'O papel vai para outra criança', base: 0 }
];
