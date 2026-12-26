/**
 * VIDA 71 · OS ALUNOS de quem treina gente (personal e professor de academia). Cada história é de uma pessoa: o que ela
 * quer, o que atrapalha, e no que deu. {a} é quem treina; {b}, quem está em volta.
 */
import type { Ctx71, FioD71, Op71, Passo71, Rumo71 } from '../fio71';
import type { Ef71 } from '../fio71';

export const O = (r: string, m: Ef71, t: string, ch?: number, t2?: string, m2?: Ef71): Op71 => ({ r, m, t, ...(ch === undefined ? {} : { ch, t2, m2 }) });
export const P = (m: number, x: string, ...ops: Op71[]): Passo71 => ({ m, x, ops });

/** Festas de igreja só entram onde quase todo mundo as conhece. */
export const TEM_IGREJA71 = (c: Ctx71): boolean => !['JP', 'CN', 'KR', 'IN', 'TH', 'TR', 'EG', 'MA', 'SA', 'AE', 'ID', 'VN', 'IL'].includes(c.pais);

export const RUMOS_TREINO: readonly Rumo71[] = [
  { id: 'salao', t: 'O salão da academia', x: 'Gente de todo tipo, das seis da manhã às dez da noite. Aparece quem chega em janeiro.' },
  { id: 'rua', t: 'A rua e o parque', x: 'Corrida, ladeira, chuva. Aparece quem quer ir longe.' },
  { id: 'corpo', t: 'Quem voltou do médico', x: 'Joelho operado, costas travadas, pernas de oitenta anos. Aparece quem precisa.' },
  { id: 'prova', t: 'Quem tem data marcada', x: 'Concurso, campeonato, balança. Aparece quem vai ser medido.' }
];

export const FIOS_TREINO: readonly FioD71[] = [
  { id: 'corre60', t: 'Cinco quilômetros aos sessenta', de: 'Correr 5 km sem parar', quem: [60, 60], p0: 8, passos: [
    P(0, '{a} fez sessenta anos em casa, com bolo, e decidiu ali que ia correr cinco quilômetros. Hoje aguenta quatro minutos. O tênis é de passear no shopping.',
      O('Começar andando, com um minuto de corrida a cada quatro', { p: 14, q: -3 }, '{a} achou pouco e reclamou. No fim do mês, já corria três para andar dois.'),
      O('Deixar correr até cansar, para ver até onde vai', { p: 18, q: 8 }, 'Foram onze minutos. {a} contou para a rua inteira.', 0.45, 'Foram onze minutos e nove dias de canela inchada.', { p: -4, q: -8 }),
      O('Mandar comprar um tênis de verdade antes de tudo', { p: 8, q: 4 }, 'O tênis novo ficou na mesa da sala uma semana, em exposição. Depois, foi para a rua.')),
    P(5, '{a} já corre dois quilômetros. Os filhos ligaram para você: acham perigoso, "nessa idade", e pediram para convencer {a:o pai|a mãe} a fazer hidroginástica.',
      O('Pedir um exame do coração e mostrar o resultado aos filhos', { p: 9, q: 6 }, 'O médico leu o papel e perguntou qual era o segredo. Um dos filhos apareceu no treino seguinte, de bermuda.'),
      O('Contar a {a} o que os filhos disseram', { p: 14, q: 10 }, '{a} desligou o celular, amarrou o tênis e correu três.', 0.6, '{a} brigou com os filhos e ficou dez dias sem aparecer.', { p: -5, q: -10 }),
      O('Trocar um dos treinos por hidroginástica', { p: 3, q: -8 }, '{a} foi, voltou com o cabelo molhado e avisou que não ia de novo.')),
    P(6, 'A corrida do aniversário da cidade é no domingo: cinco quilômetros, com subida no terceiro. {a} dormiu mal a semana inteira.',
      O('Correr ao lado, falando de outra coisa', { p: 16, q: 6 }, 'Você falou de novela até o quarto quilômetro. No quinto, {a} pediu silêncio para ouvir a própria chegada.'),
      O('Mandar segurar o começo e deixar a prova com {a}', { p: 20, q: 8 }, '{a} passou de gente de trinta anos na subida e acenou.', 0.6, '{a} saiu com os rapazes de camiseta igual, e a subida cobrou.', { p: 4, q: -4 }),
      O('Adiar para a próxima prova, sem subida', { p: 10, q: -6 }, 'Quatro meses depois, no plano, {a} terminou inteir{a:o|a}. E perguntou onde ficava a prova com a subida.'))],
    fins: ['{a} correu os cinco quilômetros sem andar um passo. A medalha está na sala, no lugar do retrato do casamento.', '{a} terminou os cinco andando os últimos quinhentos metros. Diz a todo mundo que correu, e você confirma.', '{a} trocou a corrida pela caminhada com as vizinhas. Anda mais que muita gente corre.'],
    larga: '{a} pendurou o tênis e não atendeu mais.', depois: 'Já fez onze corridas. Chega antes de você e reclama do horário.' },
  { id: 'marco', t: 'Quem some em março', de: 'Passar de março', quem: [28, 45], p0: 12, q0: 48, passos: [
    P(0, '{a} pagou o ano inteiro no dia dois de janeiro. É a quarta vez. Nas outras três, a última visita foi em março.',
      O('Marcar só dois dias por semana, e nenhum a mais', { p: 12, q: 10 }, '{a} queria seis. No fim do primeiro mês, foi a única pessoa da turma de janeiro com presença completa.'),
      O('Deixar escolher: seis dias, e seja o que for', { p: 16, q: 4 }, 'Seis dias por semana, e em fevereiro ainda eram cinco.', 0.35, 'Na segunda semana, {a} desceu a escada de costas, segurando no corrimão.', { p: 2, q: -16 }),
      O('Perguntar o que aconteceu nos outros três marços', { p: 7, q: 16 }, '"Ninguém percebeu que eu parei", disse {a}. Você anotou o telefone.')),
    P(3, 'Primeira terça de março. O armário de {a} está fechado há nove dias.',
      O('Ligar e perguntar que horas chega amanhã', { p: 14, q: 14 }, '{a} riu, disse sete e meia e chegou às sete e vinte.', 0.7, 'Tocou até cair. Duas semanas depois, {a} voltou como se nada fosse.', { p: 3, q: -4 }),
      O('Pôr {a} numa dupla com alguém que mora perto', { p: 12, q: 10 }, 'Agora, quando um quer faltar, precisa convencer o outro. Ninguém convence ninguém.'),
      O('Esperar: quem quer, volta', { p: 0, q: -14 }, '{a} voltou em abril, sem olhar para o balcão.')),
    P(6, 'É novembro e {a} ainda vem. Só que agora quer cancelar, porque "já provou que consegue".',
      O('Propor que {a} receba a turma de janeiro com você', { p: 20, q: 14 }, 'Em janeiro, {a} estava na porta, dizendo a cada pessoa nova o dia em que elas iam querer sumir.'),
      O('Aceitar, e combinar um treino para fazer em casa', { p: 12, q: 2, rep: -1 }, 'A folha está na geladeira. O elástico, na maçaneta. Por enquanto, os dois são usados.'),
      O('Devolver os meses que faltam para {a} ficar por vontade', { p: 14, q: 18, d: -0.12 }, '{a} contou o dinheiro, devolveu metade e ficou.'))],
    fins: ['{a} fechou doze meses seguidos. No quadro da academia, alguém escreveu "março" e riscou.', '{a} fechou o ano com buracos, mas fechou. É mais do que os outros três.', '{a} parou de novo. O cadeado ficou no armário até você cortar.'],
    larga: '{a} sumiu antes do fim de março, com o cadeado no armário e tudo.', depois: 'Está no quinto ano seguido e nunca mais pagou adiantado.' },
  { id: 'milagre', t: 'A foto do ator', de: 'Força de verdade, sem milagre', quem: [24, 38, 'm'], p0: 10, q0: 55, passos: [
    P(0, '{a} trouxe a foto de um ator sem camisa e um prazo: noventa dias. Nunca levantou um peso. Hoje almoçou um salgado.',
      O('Explicar quanto tempo e quanta gente há por trás da foto', { p: 8, q: -8 }, '{a} ouviu sobre a luz, a equipe e os três dias sem beber água. Guardou a foto na carteira, dobrada.'),
      O('Aceitar os noventa dias e tirar a foto de {a} no primeiro', { p: 16, q: 10 }, 'Em noventa dias, a foto do ator continuava longe. A primeira foto de {a} também.', 0.55, 'Em noventa dias, {a} comparou as fotos e achou que era o mesmo dia.', { p: 5, q: -14 }),
      O('Trocar a foto por um número: levantar o próprio peso', { p: 14, q: -2 }, '{a} não gostou da troca. Depois começou a anotar o número na mão.')),
    P(5, '{a} descobriu um pó importado, um chá e um cinto que "derrete". Gastou no pacote o que não gasta em comida.',
      O('Fazer a conta de quantos ovos dava para comprar', { p: 14, q: -4 }, 'Davam oitocentos e quarenta. {a} vendeu o cinto para um primo.'),
      O('Montar com {a} o prato da semana', { p: 16, q: 6 }, '{a} aprendeu a fazer frango sem ficar com gosto de porta.', 0.65, '{a} comeu frango com batata por quatro dias e abandonou os dois.', { p: 3, q: -8 }),
      O('Deixar usar e tirar depois', { p: 4, q: 4 }, 'O pó acabou, o chá mofou, e a conta do cartão ficou.')),
    P(6, 'Hoje {a} se olhou no espelho e disse que está igual. No caderno, a carga dobrou. Na cabeça, continua a foto.',
      O('Pôr no chão o peso do primeiro dia e mandar levantar', { p: 18, q: 14 }, 'Subiu com uma mão. {a} olhou para o ferro como quem encontra alguém da escola.'),
      O('Tirar o espelho do treino por um mês', { p: 12, q: 4 }, 'De costas para o espelho, {a} fez as três melhores semanas do ano.'),
      O('Tirar outra foto', { p: 14, q: 16 }, 'Lado a lado, eram dois homens. O segundo sorria.', 0.6, 'A luz estava ruim, e {a} foi embora mais cedo.', { p: 2, q: -12 }))],
    fins: ['{a} levantou o próprio peso e jogou a foto do ator fora. A carteira ficou mais fina, disse.', '{a} ficou mais forte do que admite e menos parecido com o ator do que queria.', '{a} achou outro professor, que promete em sessenta dias.'],
    larga: '{a} foi procurar alguém que prometesse noventa dias.', depois: 'Mandou uma foto sem camisa, na praia. O enquadramento cortou a cabeça, de propósito.' },
  { id: 'escada', rumo: 'corpo', fragil: true, t: 'Quarenta e dois degraus', de: 'Subir até o apartamento da filha', quem: [74, 82, 'f'], par: [44, 52, 'f'], p0: 8, q0: 62, passos: [
    P(0, '{b}, a filha, mora no terceiro andar de um prédio sem elevador. {a} não sobe lá há dois anos. Levanta da cadeira no terceiro impulso.',
      O('Treinar a cadeira: sentar e levantar, todo dia', { p: 14, q: 4 }, 'Dez vezes de manhã e dez na hora da novela. Na quarta semana, foi no primeiro impulso.'),
      O('Ir direto para uma escada de verdade, devagar', { p: 18, q: 6 }, 'Seis degraus no primeiro dia, com a sua mão no cotovelo. {a} disse que faltavam trinta e seis.', 0.5, 'No quinto degrau, o joelho falhou. Você segurou, mas o susto ficou.', { p: 0, q: -16 }),
      O('Pedir a {b} que venha a um treino', { p: 10, q: 12 }, '{b} viu {a} levantar sem apoio e precisou beber água.')),
    P(5, '{a} já sobe um andar. No segundo, para, com a mão no peito, e diz que é "só o fôlego". A receita do médico é de três anos atrás.',
      O('Não treinar mais até o médico ver', { p: 8, q: -6 }, 'Trocaram um remédio. Três semanas depois, o fôlego chegava ao segundo andar.'),
      O('Baixar o ritmo e contar os batimentos', { p: 12, q: 0 }, 'Você mediu, anotou e levou o papel ao posto. O médico pediu uma cópia.', 0.6, '{a} passou uma semana de cama com cansaço e bronca de {b}.', { p: -6, q: -8 }),
      O('Trocar a escada pela caminhada até a praça', { p: 6, q: 6 }, 'Na praça tinha banco, sombra e a fofoca do quarteirão. A escada ficou para depois.')),
    P(6, 'Domingo é aniversário da neta, no terceiro andar. {b} propôs fazer a festa no térreo, "para facilitar".',
      O('Subir junto, com uma cadeira esperando em cada andar', { p: 22, q: 8 }, '{a} sentou na primeira cadeira. A segunda, chutou para o lado.'),
      O('Combinar com {a} de não avisar ninguém', { p: 24, q: 16 }, 'A campainha tocou no terceiro andar. A neta abriu e gritou.', 0.65, '{a} parou no segundo e a festa desceu até lá, com bolo e tudo.', { p: 8, q: 4 }),
      O('Aceitar a festa no térreo', { p: 0, q: -14 }, '{a} passou a festa olhando para a janela do terceiro andar.'))],
    fins: ['{a} subiu os quarenta e dois degraus e reclamou da poeira no corrimão.', '{a} sobe até o segundo andar, descansa e grita para {b} pôr o café no fogo.', 'A escada venceu. {b} se mudou para um prédio com elevador, e {a} disse que já não era sem tempo.'],
    larga: '{a} disse que estava velha para isso e não abriu mais a porta.', depois: 'Continua subindo, aos domingos, com o pudim numa das mãos.' },
  { id: 'concurso', rumo: 'prova', t: 'O teste físico', de: 'Passar no teste do concurso', quem: [21, 27], p0: 14, passos: [
    P(0, '{a} passou na prova escrita dos bombeiros. O teste físico é daqui a dez meses, e {a} não consegue fazer uma barra sequer.',
      O('Treinar só a descida da barra, devagar', { p: 16, q: -2 }, 'Durante um mês, {a} só desceu. Numa quinta, sem avisar, subiu.'),
      O('Treinar tudo o que cai no teste, todo dia', { p: 20, q: 4 }, 'Corrida, natação, corda e barra. {a} dormia no ônibus, em pé.', 0.45, 'O ombro travou na terceira semana.', { p: -6, q: -8 }),
      O('Começar pela corrida, que {a} já faz bem', { p: 10, q: 8 }, 'A corrida ficou ótima. A barra continuou olhando de cima.')),
    P(5, 'Quatro barras. O edital pede cinco. {a} estuda à noite, trabalha de dia e treinou hoje com o olho fechando.',
      O('Cortar dois treinos por semana e mandar dormir', { p: 16, q: 6 }, 'Dormir contou como treino. Na semana seguinte, foram cinco e meia.'),
      O('Simular o teste inteiro, com cronômetro e apito', { p: 18, q: 4 }, '{a} sabe agora como é tremer antes de começar. É bom saber antes.', 0.6, '{a} errou a ordem, esqueceu a água e quis desistir ali.', { p: 4, q: -14 }),
      O('Aumentar a carga: falta pouco', { p: 14, q: -10 }, 'Cinco barras na sexta-feira. No sábado, {a} não levantou o braço para pentear o cabelo.')),
    P(4, 'Véspera do teste. {a} mandou nove mensagens antes do almoço.',
      O('Responder só uma: comer, dormir, chegar cedo', { p: 14, q: 8 }, '{a} leu a sua mensagem em voz alta na fila.'),
      O('Ir junto e ficar do lado de fora do portão', { p: 16, q: 14 }, 'De fora, você ouviu o apito e contou as barras pelo silêncio entre elas.'),
      O('Um último treino leve, para soltar', { p: 18, q: 2 }, '{a} acordou solt{a:o|a} e disse que o corpo já sabia o caminho.', 0.5, '{a} acordou com o antebraço duro.', { p: 0, q: -4 }))],
    fins: ['Cinco barras e meia. {a} passou e ligou do portão, gritando o número.', '{a} passou na corrida e na água e ficou por uma barra. Recorreu e já marcou o próximo ano.', '{a} não passou. Ficou com a prova escrita na gaveta e uma raiva boa para gastar.'],
    larga: '{a} desistiu do concurso e avisou por recado.', depois: 'Está no quartel. Passa de caminhão em frente à academia e toca a sirene.' },
  { id: 'colo', t: 'Pegar a filha no colo', de: 'Levantar peso sem dor nas costas', quem: [29, 38, 'f'], p0: 14, q0: 54, fragil: true, passos: [
    P(0, '{a} tem uma filha de um ano e meio e uma dor nas costas da mesma idade. Pediu um treino de trinta minutos, porque é o que dura a soneca.',
      O('Montar o treino com o que tem em casa: a cadeira, a mochila', { p: 14, q: 10 }, 'A mochila de fraldas virou peso. A menina bate palmas nas repetições.'),
      O('Convencer {a} a deixar a menina com alguém e vir treinar', { p: 18, q: 4 }, 'Uma hora por dia sem ninguém chamando. {a} disse que o silêncio também fortalece.', 0.5, 'A menina adoeceu, depois {a}, depois a avó.', { p: 0, q: -12 }),
      O('Ensinar primeiro a pegar a menina do chão', { p: 12, q: 6 }, 'Joelho, quadril, barriga firme. {a} fez quarenta vezes naquele dia, com a menina rindo em todas.')),
    P(6, 'As costas melhoraram e {a} já treina enquanto a filha está na creche. Mas chega sempre com sono e pede desculpa por tudo.',
      O('Trocar um treino por alongar e conversar', { p: 9, q: 16 }, '{a} dormiu no colchonete. Você deixou.'),
      O('Aumentar o peso: é disso que ela sente falta', { p: 18, q: 10 }, '{a} levantou cinquenta quilos e perguntou, espantada, quem tinha feito aquilo.', 0.6, 'As costas avisaram, e {a} voltou duas casas.', { p: -4, q: -8 }),
      O('Manter o plano, que está funcionando', { p: 13, q: -2 }, 'Funciona. {a} já não geme quando amarra o sapato.')),
    P(6, 'A filha agora pesa quinze quilos, corre e pede colo no meio da rua. {a} quer saber se já pode voltar a jogar vôlei com as amigas.',
      O('Liberar o vôlei e trocar o treino por saltos', { p: 18, q: 14 }, 'No primeiro jogo, {a} bloqueou uma moça de vinte anos e gritou alto demais.'),
      O('Só depois de mais três meses', { p: 14, q: -6 }, '{a} contou as semanas na folhinha da cozinha.'))],
    fins: ['{a} subiu a ladeira de casa com a filha nos ombros e as compras na mão.', '{a} vive sem dor, contanto que não esqueça a mochila de lado.', 'A dor voltou com o inverno, e {a} voltou ao analgésico.'],
    larga: 'A soneca acabou, e com ela os trinta minutos de {a}.', depois: 'A menina entrou no vôlei. {a} é a mãe que grita na arquibancada.' },
  { id: 'boleia', rumo: 'corpo', fragil: true, t: 'Doze horas sentado', de: 'Dirigir sem travar as costas', quem: [44, 56, 'm'], p0: 10, passos: [
    P(0, '{a} dirige doze horas por dia. Só aparece quando está na cidade, a cada nove dias, e sempre torto para o mesmo lado.',
      O('Um treino que cabe no posto de gasolina', { p: 15, q: 8 }, '{a} faz as séries segurando na porta do caminhão. Os outros motoristas riem. Dois já copiaram.'),
      O('Treino pesado no dia em que ele está na cidade', { p: 16, q: 2 }, 'De nove em nove dias, {a} levanta tudo o que não levantou.', 0.4, '{a} pegou a estrada no dia seguinte e precisou de ajuda para descer.', { p: -8, q: -8 }),
      O('Mexer primeiro no banco do caminhão', { p: 12, q: 6 }, 'Uma toalha enrolada, o banco dois dedos mais alto. A dor mudou de endereço e depois foi embora.')),
    P(7, '{a} jantou com você e pediu a conta: refrigerante, salgado, mais um salgado. Disse que na estrada só tem isso.',
      O('Montar com ele uma marmita para três dias', { p: 14, q: 4 }, 'A mulher de {a} ligou para agradecer e pedir a receita do feijão.'),
      O('Marcar no mapa os postos com comida de panela', { p: 16, q: 10 }, '{a} mudou uma parada de lugar por causa de uma sopa.', 0.65, 'Os dois melhores fecharam no mesmo mês.', { p: 4, q: -4 }),
      O('Deixar a comida para outra hora e cuidar das costas', { p: 9, q: 2 }, 'As costas melhoram. O cinto, não.')),
    P(6, 'Uma transportadora ofereceu a {a} uma rota curta, ganhando menos. Ele quer a sua opinião, e você só entende de joelho.',
      O('Dizer o que as costas dele diriam', { p: 18, q: 8 }, '{a} pegou a rota curta. Janta em casa cinco vezes por semana.'),
      O('Dizer que a conta quem faz é ele', { p: 10, q: 2 }, '{a} ficou com a estrada longa e o treino do posto.'))],
    fins: ['{a} dirige, desce e anda reto. Pendurou no retrovisor o elástico que você deu.', '{a} trava uma vez por ano, e antes era uma por mês.', '{a} foi para a cirurgia. Mandou lembranças do hospital e perguntou se ainda há vaga.'],
    larga: '{a} pegou uma rota para longe e não voltou.', depois: 'Ensina os alongamentos aos novatos da transportadora e diz que inventou.' },
  { id: 'braco16', rumo: 'salao', t: 'O braço aos dezesseis', de: 'Ficar forte sem se machucar', quem: [15, 16, 'm'], par: [41, 50, 'm'], p0: 14, q0: 72, passos: [
    P(0, '{a} tem dezesseis anos e só quer treinar braço. O pai, {b}, paga e pede para "não deixar o menino virar um pastel".',
      O('Uma série de braço para cada série de perna', { p: 16, q: -4 }, '{a} negociou como adulto. Perdeu.'),
      O('Deixar só braço por um mês', { p: 6, q: 10 }, 'O braço cresceu um dedo. A camiseta foi trocada por uma menor.'),
      O('Mostrar quem na academia agacha mais que ele', { p: 18, q: 4 }, 'Era uma senhora de cinquenta e oito anos. {a} foi para o agachamento sem dizer nada.', 0.6, '{a} se sentiu humilhado e treinou de capuz por duas semanas.', { p: 6, q: -12 })),
    P(5, 'Você achou {a} no vestiário com três rapazes mais velhos e uma sacola sem rótulo.',
      O('Falar com {a}, sozinho, e perguntar o que ele quer provar', { p: 16, q: 8 }, '"Que eu não sou o magrelo da sala", ele disse. A sacola foi para o lixo da rua.', 0.7, 'Ele disse que não era dele. Podia ser verdade.', { p: 2, q: -6 }),
      O('Contar a {b} hoje mesmo', { p: 12, q: -14 }, '{b} chegou em quinze minutos. {a} voltou aos treinos depois de um mês, sem olhar para você.'),
      O('Falar com o dono da academia sobre os três', { p: 10, q: 2, rep: 1 }, 'Os três foram treinar em outro lugar. A sacola também.')),
    P(6, '{a} levou zero em física e {b} cortou a academia "até passar de ano".',
      O('Pedir a {b} que troque o castigo: nota boa, treino garantido', { p: 18, q: 14 }, 'Oito e meio. {a} colou a prova no armário, no lugar do pôster.', 0.7, '{b} disse que quem educa é ele. Está no direito.', { p: 0, q: -8 }),
      O('Mandar um treino de casa com a mochila da escola', { p: 14, q: 6 }, 'Seis livros de um lado, seis do outro. Pela primeira vez, {a} abriu os de física.'))],
    fins: ['{a} terminou o ano forte, inteiro e aprovado. O magrelo da sala agora é outro, e {a} já falou com ele.', '{a} ficou forte da cintura para cima. Um dia as pernas chegam.', '{a} trocou a academia por um videogame. {b} pediu os meses de volta.'],
    larga: '{a} foi treinar com os três rapazes.', depois: 'Fez dezoito, estuda física e ainda agacha às terças.' },
  { id: 'agenda', rumo: 'salao', t: 'Paga e não vem', de: 'Treinar mais do que faltar', quem: [42, 55, 'm'], par: [28, 36], p0: 6, q0: 52, passos: [
    P(0, '{a} paga por três horários e aparece em um. Quem liga para desmarcar é {b}, da secretaria, sempre com uma reunião diferente.',
      O('Marcar às cinco e meia, antes de existir reunião', { p: 16, q: 4 }, 'Às cinco e meia, nem {b} estava acordad{b:o|a}. {a} veio.'),
      O('Treinar no prédio dele, na hora do almoço', { p: 18, q: 8, d: 0.1 }, 'Dez andares de escada, de gravata. No oitavo, {a} tirou a gravata.', 0.6, 'Marcaram um almoço de trabalho em cima.', { p: 0, q: -8, d: 0.1 }),
      O('Cobrar as faltas e liberar a vaga', { p: 2, q: -12, d: 0.15 }, '{a} pagou sem ler e disse "justo".')),
    P(6, '{b} ligou: "encaixa hoje às nove da noite?". Você já tirou o tênis. {a} saiu do médico agora, e a pressão está alta.',
      O('Calçar o tênis de novo', { p: 18, q: 14, e: 3 }, 'Andaram quarenta minutos em volta do quarteirão, sem telefone. {a} falou do pai, que morreu aos cinquenta e um.'),
      O('Marcar para as cinco e meia de amanhã, sem falta', { p: 14, q: 6 }, 'Às cinco e vinte e cinco, {a} estava sentad{a:o|a} no meio-fio.', 0.7, 'Às cinco e meia, quem estava lá era só você.', { p: 0, q: -8 })),
    P(6, '{a} veio trinta vezes em seis meses, um recorde. Agora quer comprar uma academia inteira para casa e dispensar você.',
      O('Ajudar a escolher só o que vai ser usado', { p: 16, q: 8, d: 0.2 }, 'Um banco, dois halteres e uma corda. O resto do dinheiro {a} não gastou.'),
      O('Apostar um jantar que a esteira vira cabide', { p: 18, q: 12 }, '{a} riu e comprou só a corda. Continuou vindo.', 0.6, 'Em dois meses, havia quatro camisas na esteira. O jantar foi bom.', { p: 2, q: 0 }))],
    fins: ['A pressão de {a} baixou. {b} ganhou ordem de não marcar nada antes das sete.', '{a} vem uma vez por semana, toda semana. Com três telefones, mas vem.', '{a} continua pagando. A vaga das sete é a mais tranquila do seu dia.'],
    larga: '{b} ligou e cancelou, dessa vez para sempre.', depois: 'Vendeu a parte na empresa. Treina de manhã e almoça sem gravata.' },
  { id: 'guia', rumo: 'rua', t: 'Correr de cordinha', de: 'Dez quilômetros com guia', quem: [30, 42], p0: 14, q0: 70, passos: [
    P(0, '{a} é ceg{a:o|a} desde os dezenove anos e quer correr na rua, com um guia ao lado e uma cordinha entre as mãos dos dois. Você nunca guiou ninguém.',
      O('Correr você de olhos vendados antes, com {a} guiando', { p: 18, q: 14 }, 'Você andou doze metros e gritou por causa de um arbusto. {a} riu até sentar no chão.'),
      O('Começar na pista, onde não há buraco', { p: 14, q: 4 }, 'Na pista, vocês acharam o passo em duas semanas. Os braços demoraram mais.'),
      O('Ir para a rua e avisar tudo: guia, poça, gente', { p: 20, q: 8 }, 'Você falou por quarenta minutos sem parar. {a} disse que bastava dizer "degrau".', 0.5, 'Você avisou do degrau um passo depois do degrau.', { p: 2, q: -10 })),
    P(5, '{a} corre mais do que você. Nos últimos dois quilômetros, quem segura o ritmo é quem guia.',
      O('Treinar a sério para acompanhar', { p: 16, q: 10, e: 3 }, 'Você voltou a acordar às cinco. {a} percebeu pela sua respiração.'),
      O('Procurar um guia mais rápido para os treinos longos', { p: 18, q: 2 }, 'Veio uma moça da equipe de corrida. {a} perguntou se ela sabia calar a boca.'),
      O('Pedir a {a} que corra no seu ritmo', { p: 4, q: -10 }, '{a} correu no seu ritmo, assobiando.')),
    P(6, 'Dez quilômetros, cinco mil pessoas e uma largada apertada. {a} ouve tudo ao mesmo tempo.',
      O('Largar no fim, com a rua vazia', { p: 18, q: 6 }, 'Vocês largaram por último e chegaram no meio. {a} contou pelo som quantas pessoas ultrapassou.'),
      O('Largar na frente, com a cordinha curta', { p: 24, q: 12 }, 'Abriram espaço como se abre para ambulância.', 0.55, 'Alguém passou entre os dois e levou a cordinha. Recomeçaram a pé.', { p: 6, q: -6 }))],
    fins: ['Dez quilômetros. {a} soltou a cordinha dois metros antes da chegada e cruzou com os braços abertos.', '{a} terminou os dez, com o tempo que não queria, e já sabe onde perdeu cada minuto.', 'A prova ficou para outra vez. A cordinha está no gancho da porta.'],
    larga: '{a} arranjou outro par para a cordinha.', depois: 'Corre meia maratona e guia, pela voz, quem está começando a perder a vista.' },
  { id: 'maratona', rumo: 'rua', t: 'A maratona em dez meses', de: 'Terminar 42 quilômetros', quem: [36, 48], par: [36, 48], p0: 16, q0: 74, passos: [
    P(0, '{a} se inscreveu na maratona numa festa, de madrugada. Corre oito quilômetros por semana. {b}, em casa, apostou que não chega nem à largada.',
      O('Subir dez por cento por semana e não discutir', { p: 16, q: -2 }, 'A planilha foi para a geladeira. {b} risca os dias junto.'),
      O('Sugerir a meia maratona, que já é longe', { p: 12, q: -10 }, '{a} disse que não apostou meia aposta.'),
      O('Longão todo domingo, desde já', { p: 20, q: 4 }, 'Vinte quilômetros no segundo mês. {a} almoçou duas vezes.', 0.4, 'A canela de {a} pediu quatro semanas.', { p: -8, q: -8 })),
    P(5, 'Faltam quatro meses. {a} corre bem, dorme mal e perdeu dois aniversários por causa dos treinos de domingo. {b} parou de achar graça.',
      O('Passar o longão para as quintas, antes do trabalho', { p: 14, q: 10 }, '{a} vê o sol nascer e chega em casa com pão. {b} voltou a riscar os dias.'),
      O('Chamar {b} para acompanhar de bicicleta', { p: 18, q: 14 }, '{b} leva água, banana e opinião.', 0.6, '{b} pedalou vinte minutos e foi tomar café.', { p: 6, q: -2 }),
      O('Manter: depois da prova, a vida volta', { p: 16, q: -12 }, 'A planilha está perfeita. O jantar, silencioso.')),
    P(4, 'Quilômetro trinta e dois. Você combinou de esperar ali. {a} vem andando, com sal no rosto, e pergunta se pode parar.',
      O('Andar cem metros junto e perguntar de novo', { p: 20, q: 10 }, 'Nos cem metros, {a} não parou de falar mal de você. Depois correu.'),
      O('Dizer que {b} está na chegada', { p: 24, q: 14 }, '{a} olhou o relógio e foi.', 0.65, '{a} correu mais dois e andou os outros oito.', { p: 6, q: 0 }),
      O('Dizer que pode, sim', { p: 0, q: 6 }, '{a} sentou na calçada, chorou, comeu uma laranja e riu.'))],
    fins: ['{a} terminou os quarenta e dois. {b} pagou a aposta e pendurou o número de peito na sala.', '{a} terminou andando, com a rua já aberta aos carros. Um ônibus buzinou, a favor.', '{a} parou antes. A aposta foi paga em louça lavada, por um mês.'],
    larga: '{a} vendeu a inscrição.', depois: 'Correu mais duas. {b} agora aposta que são as últimas.' },
  { id: 'peso52', rumo: 'prova', t: 'A barra aos cinquenta e dois', de: 'Levantar cem quilos no campeonato', quem: [50, 55, 'f'], p0: 18, q0: 72, passos: [
    P(0, '{a}, bibliotecária, veio pedir um exercício "para os ossos". Levantou sessenta quilos do chão no primeiro mês e perguntou se havia campeonato disso.',
      O('Dizer que há, e mostrar a tabela da idade dela', { p: 16, q: 14 }, '{a} copiou a tabela à mão, com letra de ficha de livro.'),
      O('Primeiro um ano de técnica, sem número', { p: 14, q: -4 }, 'A barra sobe reta. {a} filma os próprios pés.'),
      O('Testar o máximo hoje', { p: 20, q: 12 }, 'Setenta e cinco. O salão inteiro parou.', 0.5, 'As costas arredondaram e {a} ficou três semanas sem pegar a barra.', { p: -4, q: -8 })),
    P(6, 'Noventa quilos. As colegas do trabalho dizem que ela vai "ficar masculina". {a} contou isso rindo, e olhou para o lado.',
      O('Pôr mais dois quilos na barra', { p: 18, q: 12 }, 'Noventa e dois. {a} mandou o vídeo para as colegas, sem legenda.'),
      O('Perguntar o que ela acha', { p: 12, q: 16 }, '"Acho que eu levanto as três", disse {a}.')),
    P(5, 'Campeonato num ginásio de escola. Na categoria dela há quatro mulheres, e uma já levantou cento e cinco.',
      O('Pedir noventa e cinco, noventa e oito e cem', { p: 20, q: 6 }, 'Três tentativas, três luzes brancas.'),
      O('Pedir cento e seis logo na segunda', { p: 28, q: 10 }, 'Subiu tremendo e ficou. O ginásio de escola fez barulho de estádio.', 0.35, 'A barra saiu do chão e voltou. {a} aplaudiu a que ganhou.', { p: 4, q: -2 }))],
    fins: ['Cem quilos. {a} pediu a barra emprestada para uma foto e carregou sozinha até a porta.', '{a} parou em noventa e oito e já marcou a data dos outros dois.', '{a} voltou ao exercício para os ossos. Os ossos agradecem.'],
    larga: '{a} achou uma equipe só de levantamento, do outro lado da cidade.', depois: 'Tem três medalhas na estante, entre a poesia e a história geral.' },
  { id: 'casal', rumo: 'salao', t: 'O casal das sete', de: 'Treinar os dois, e juntos', quem: [33, 47, 'f'], par: [33, 47, 'm'], p0: 14, q0: 56, passos: [
    P(0, '{a} e {b} compraram a aula em dupla para "fazer alguma coisa juntos". Um conta as repetições do outro, sempre errado e sempre para menos.',
      O('Pôr os dois no mesmo exercício, um de cada vez', { p: 14, q: 4 }, 'Quem descansa conta. Quem conta mente. Mas riram.'),
      O('Separar: um em cada ponta do salão', { p: 14, q: -4 }, 'Trabalharam em paz. Na saída, cada um elogiou o outro para você, sem o outro saber.'),
      O('Uma disputa por semana, valendo a louça', { p: 20, q: 14 }, '{a} lavou louça em abril. {b}, em maio.', 0.55, 'Discutiram sobre a regra por mais tempo do que treinaram.', { p: 2, q: -14 })),
    P(6, '{b} evoluiu depressa. {a}, não, e começou a chegar atrasad{a:o|a}, com um bico deste tamanho.',
      O('Dar a {a} o exercício em que {b} é ruim', { p: 18, q: 14 }, 'Equilíbrio. {b} caiu quatro vezes. {a} esticou a mão nas quatro.'),
      O('Falar com {a} sobre comparar corpo com corpo', { p: 12, q: 8 }, '{a} ouviu e passou a treinar olhando o próprio caderno.', 0.7, '{a} entendeu que você estava do lado de {b}.', { p: 0, q: -12 })),
    P(5, 'Hoje os dois entraram calados, de carros diferentes. {a} pediu, baixo, para mudar de horário.',
      O('Mudar o horário e não perguntar', { p: 12, q: 10 }, '{a} às sete, {b} às oito. Cruzam no bebedouro. No terceiro mês, o de sete ficou até as oito.'),
      O('Dar o treino dos dois como sempre', { p: 16, q: 6 }, 'Na última série, um contou para o outro. Contou certo.', 0.5, 'Terminaram antes da hora. Você ouviu os dois carros saindo.', { p: 0, q: -16 }))],
    fins: ['{a} e {b} renovaram a aula em dupla e continuam roubando na conta.', '{a} e {b} treinam em horários diferentes e jantam na mesma mesa.', 'Ficou só {b}. A vaga ao lado continua marcada na ficha.'],
    larga: 'Os dois cancelaram no mesmo dia, em mensagens separadas.', depois: 'Mandaram foto do topo de um morro. Estão contando os degraus, e os números não batem.' },
  { id: 'joelho', rumo: 'corpo', fragil: true, t: 'O joelho da pelada', de: 'Voltar a jogar no domingo', quem: [33, 42, 'm'], p0: 10, q0: 72, passos: [
    P(0, '{a} operou o joelho em janeiro e já perguntou três vezes quando pode voltar à pelada. A cicatriz ainda está rosa.',
      O('Falar com quem opera e com quem trata antes de montar nada', { p: 14, q: -4 }, 'Os três na mesma página. {a} achou gente demais para um joelho só.'),
      O('Começar pela perna boa', { p: 12, q: 6 }, 'A perna boa trabalhou por duas. O joelho operado foi ficando com vergonha.'),
      O('Bicicleta desde o primeiro dia', { p: 18, q: 8 }, 'Sem dor e sem inchar. {a} pedalou como quem foge.', 0.5, 'O joelho amanheceu do tamanho de um mamão.', { p: -8, q: -6 })),
    P(5, 'Sexto mês. {a} apareceu mancando e jura que escorregou no banheiro. No tênis dele tem grama.',
      O('Olhar para a grama até ele falar', { p: 14, q: 4 }, '"Foram só dez minutos", disse {a}. Tinham sido quarenta.'),
      O('Tirar a bola do assunto e pôr no treino', { p: 20, q: 14 }, 'Dentro da sala, com você olhando, ele tocou a bola pela primeira vez sem medo.', 0.65, 'A bola quebrou o relógio da parede.', { p: 8, q: 4, d: -0.05 }),
      O('Avisar que na próxima ele procura outro professor', { p: 12, q: -14 }, 'Ele ficou bravo e parou de escorregar no banheiro.')),
    P(5, 'Nove meses. Domingo tem jogo contra o time da rua de cima, e {a} levou o uniforme "por acaso".',
      O('Liberar um tempo, no gol', { p: 18, q: 6 }, '{a} tomou quatro gols, feliz da vida.'),
      O('Testar tudo na quadra e decidir na hora', { p: 22, q: 10 }, 'Correu, freou, girou, pulou. Você disse "vai", e ele já tinha ido.', 0.6, 'No giro, o joelho avisou. Ele ouviu, dessa vez.', { p: 6, q: -6 }),
      O('Mais três meses', { p: 16, q: -12 }, '{a} apitou o jogo, muito mal.'))],
    fins: ['{a} voltou à pelada e fez um gol de canela. O joelho não teve nada com isso.', '{a} joga meia hora, sai e dá palpite.', 'O joelho não deixou. {a} virou técnico da rua de baixo e grita de uma cadeira.'],
    larga: '{a} voltou a jogar sem avisar e sem aparecer.', depois: 'Leva para você todo mundo da pelada que se machuca. Já são cinco.' },
  { id: 'cincohoras', rumo: 'salao', t: 'Antes de abrir', de: 'Um curso, um corpo forte e um horário', quem: [34, 46, 'f'], p0: 16, q0: 66, passos: [
    P(0, '{a} limpa o salão antes de abrir. Você chegou cedo e a encontrou no agachamento, com o balde ao lado e a postura melhor que a de muito aluno.',
      O('Corrigir um detalhe do pé e não contar a ninguém', { p: 16, q: 14 }, 'Virou combinado: das cinco às cinco e meia, você chega com café, ela com a chave.'),
      O('Pedir à dona da academia uma matrícula para ela', { p: 20, q: 10 }, 'A dona disse sim e perguntou por que nunca tinha pensado nisso.', 0.6, 'A dona disse que funcionário não treina em horário de cliente. Às cinco não é horário de cliente.', { p: 6, q: -6, rep: -1 }),
      O('Fingir que não viu', { p: 4, q: -8 }, '{a} passou a treinar com a luz apagada.')),
    P(6, '{a} sabe corrigir a postura de quem está errando, de vassoura na mão. Três alunos já preferem perguntar a ela.',
      O('Falar do curso e ajudar com a inscrição', { p: 20, q: 14 }, '{a} levou a ficha para casa e trouxe no dia seguinte, preenchida a caneta e sem rasura.'),
      O('Emprestar os seus livros', { p: 16, q: 10 }, 'Voltaram com marcadores de papel de bala e perguntas difíceis.'),
      O('Avisar que isso pode dar problema para ela', { p: 4, q: -12 }, 'Ela calou a boca e varreu mais forte.')),
    P(8, 'As aulas dela são à noite e a faxina é de madrugada. {a} dormiu sentada no banco do supino.',
      O('Trocar o seu horário com ela, um dia por semana', { p: 20, q: 12, e: 2 }, 'Você aprendeu onde fica o rodo.'),
      O('Convencer a academia a pagar metade do curso', { p: 24, q: 14 }, 'Assinaram: metade agora, e ela fica por dois anos.', 0.5, 'Disseram que iam pensar. Ainda estão pensando.', { p: 8, q: -6 }))],
    fins: ['{a} se formou. No primeiro dia, chegou às cinco por hábito, e a porta já estava aberta para ela.', '{a} parou no meio do curso, com a promessa de voltar. Os alunos continuam perguntando a ela.', 'O curso ficou caro e longe. {a} foi limpar outro prédio.'],
    larga: '{a} pediu as contas numa segunda-feira.', depois: 'Dá aula das seis às dez. Limpa os aparelhos melhor que qualquer um.' },
  { id: 'aprendiz', passa: true, t: 'Quem segue os seus passos', de: 'Ter os próprios alunos', quem: [20, 23], p0: 20, q0: 70, quando: c => c.anos >= 3, passos: [
    P(0, '{a} estuda o que você estudou e pediu para acompanhar as suas aulas. Anota tudo, até as suas piadas.',
      O('Deixar assistir e pagar o café', { p: 14, q: 8 }, 'No caderno de {a} havia uma página só com os nomes dos seus alunos e o que dói em cada um.'),
      O('Entregar um aluno logo na primeira semana', { p: 20, q: 12 }, 'Era o mais chato. {a} achou a pessoa interessante.', 0.6, 'O aluno pediu "alguém que saiba". {a} ouviu.', { p: 4, q: -12, rep: -1 })),
    P(6, 'Dois alunos seus perguntaram se podiam ficar no horário de {a}. {a} contou isso a você antes de responder a eles.',
      O('Deixar ir, com a ficha completa', { p: 20, q: 16, rep: -1 }, '{a} leu a ficha inteira na sua frente e fez duas perguntas que você nunca tinha feito.'),
      O('Dividir: uma aula com cada um', { p: 14, q: 4 }, 'Os alunos ganharam dois professores e o dobro de opinião.'),
      O('Lembrar de quem são os alunos', { p: 4, q: -18 }, '{a} pediu desculpa por uma coisa que não tinha feito.')),
    P(8, '{a} se forma em dezembro. Achou uma sala pequena para alugar, a quatro quadras de você, e tem vergonha de contar.',
      O('Dizer que já sabe e perguntar a cor da parede', { p: 20, q: 14 }, 'Verde. Você ajudou a carregar o espelho.'),
      O('Propor uma sala para os dois', { p: 22, q: 10, d: -0.4 }, 'Dois nomes na porta, um aluguel.', 0.55, '{a} agradeceu e disse que queria errar por conta própria.', { p: 14, q: 4 }),
      O('Avisar que a rua é pequena para dois', { p: 2, q: -20, f: -3 }, '{a} alugou a sala assim mesmo.'))],
    fins: ['{a} abriu a sala e manda para você todo aluno com dor nas costas: "disso, quem entende é lá".', '{a} trabalha bem e ainda liga antes de mudar um treino difícil.', '{a} largou a área no segundo ano e foi vender equipamento.'],
    larga: '{a} foi aprender com outra pessoa.', depois: 'Deu uma palestra e citou o seu nome três vezes. Uma delas, errado.' },
  { id: 'maeforte', t: 'As pernas de quem criou você', de: 'Levantar do chão sem ajuda', quem: [60, 80], p0: 14, q0: 50, fragil: true, vida: c => [c.f.mae, c.f.pai].filter(p => !!p && c.f.v.t - p.tNasc >= 62 * 12) as never, passos: [
    P(0, '{a} caiu na cozinha. Nada quebrou. Ficou vinte minutos no chão até conseguir se levantar e contou para você três dias depois, rindo.',
      O('Treinar em casa, duas vezes por semana, sem discussão', { p: 16, q: -8 }, '{a} obedece como você obedecia aos quinze anos.'),
      O('Fingir que precisa de alguém para praticar uma aula nova', { p: 16, q: 14 }, '{a} percebeu na primeira semana e não contou que percebeu.'),
      O('Pagar outra pessoa: com família não funciona', { p: 14, q: 2, d: -0.15 }, 'Com a outra pessoa, {a} faz tudo e agradece. Com você, reclama do preço.')),
    P(6, '{a} já levanta do chão, segurando na cadeira. Contou aos vizinhos, e agora são quatro na sala, todos de meia.',
      O('Dar aula para os quatro', { p: 18, q: 16, e: 1 }, 'Afastaram o sofá. {a} corrige os outros com a sua voz.'),
      O('Só {a}: os outros têm filhos', { p: 14, q: -10 }, 'Os vizinhos foram embora levando o bolo.')),
    P(6, 'Faz um ano. {a} pediu para tirar a cadeira.',
      O('Tirar a cadeira e ficar perto', { p: 22, q: 10 }, '{a} levou onze segundos, em pé, sem mão nenhuma. Depois arrumou o cabelo.'),
      O('Deixar a cadeira mais um pouco', { p: 12, q: -4 }, 'Na semana seguinte, {a} fez sem a cadeira, sozinh{a:o|a}, e telefonou para contar.'))],
    fins: ['{a} se levanta do chão sem ajuda e faz isso nas festas, a pedido.', '{a} se levanta com uma das mãos na parede. O telefone agora fica no bolso.', '{a} prefere não mexer com isso. Você colou um tapete no chão da cozinha.'],
    larga: '{a} disse que quem manda na casa é {a:ele|ela}, e encerrou as aulas.', depois: 'Continua fazendo os exercícios. Diz que é por sua causa, para você não ficar triste.' },
  { id: 'amigotreino', t: 'Desconto de amizade', de: 'Um treino que vire costume', quem: [20, 60], p0: 12, q0: 60, vida: c => c.f.amigos.filter(p => { const i = (c.f.v.t - p.tNasc) / 12; return i >= 20 && i <= 66; }), passos: [
    P(0, '{a} pediu para treinar com você. Perguntou o preço, riu do preço e perguntou o preço de amigo.',
      O('Cobrar o preço normal', { p: 18, q: -6, d: 0.12 }, '{a} pagou resmungando e nunca faltou. Quem paga vem.'),
      O('Não cobrar nada', { p: 8, q: 14 }, '{a} vem quando dá. Dá pouco.'),
      O('Trocar por outra coisa que {a} sabe fazer', { p: 14, q: 12 }, 'O seu varal foi consertado. Ficou torto, igual ao agachamento de {a}.')),
    P(6, '{a} conversa tanto que o treino de uma hora tem vinte minutos de treino. O aluno seguinte já espera na porta.',
      O('Começar pela conversa e pôr um relógio', { p: 16, q: 4 }, 'Dez minutos de assunto, no relógio. {a} aprendeu a resumir a vida.'),
      O('Correr com {a}: quem corre fala menos', { p: 20, q: 6 }, 'Falou até o segundo quilômetro.', 0.6, 'Falou a corrida inteira. Quem perdeu o fôlego foi você.', { p: 8, q: 8 })),
    P(6, '{a} mudou de emprego e o horário ficou impossível. Ou às cinco e meia, ou nada.',
      O('Abrir às cinco e meia, só para {a}', { p: 20, q: 14, e: 2 }, 'Às cinco e meia ninguém conversa. É a melhor hora de vocês.'),
      O('Passar um treino por escrito e ver {a} no sábado', { p: 12, q: 2 }, 'No sábado, {a} trouxe a folha assinada como se fosse boletim.'))],
    fins: ['{a} treina há mais de um ano e diz que foi ideia própria.', '{a} treina quando quer e aparece quando você precisa.', 'O treino acabou, a amizade ficou. O preço de amigo era esse.'],
    larga: '{a} cansou da academia. De você, não.', depois: 'Ainda liga para perguntar se pão conta como proteína.' }
];

/** O que o ano de quem treina gente traz, uma vez: três escolhas para todo mundo. */
export interface Caso71t { id: string; t: string; x: string; ops: Op71[]; quando?: (c: import('../fio71').Ctx71) => boolean; rumo?: string }
export const CASOS_TREINO: readonly Caso71t[] = [
  { id: 'janeiro', t: 'Janeiro', x: 'Trinta e uma pessoas novas em duas semanas. Cabem doze. Todas compraram roupa.', ops: [
    O('Ficar com quem já desistiu antes', { rep: 3, f: 2 }, 'Você perguntou "por que parou da outra vez?" e escolheu pelas respostas compridas.'), O('Abrir um horário a mais até março', { d: 0.35, e: 5, rep: 1 }, 'Dois meses de pé. Em abril, o horário ficou vazio e o seu joelho, inchado.'), O('Pegar os primeiros doze da fila', { rep: 1 }, 'Em março eram cinco. Dois deles, você nem lembrava de ter aceitado.')] },
  { id: 'aparelho', t: 'O aparelho parado', rumo: 'salao', x: 'A máquina de costas quebrou de novo. O conserto demora três semanas, e é a preferida de metade do salão.', ops: [
    O('Inventar um treino sem ela', { rep: 3 }, 'Toalha na barra, elástico na porta. Quando a máquina voltou, a fila tinha acabado.', 0.65, 'O elástico soltou da porta e acertou a orelha de um cliente antigo.', { rep: -2 }), O('Pagar o técnico do próprio bolso', { d: -0.2, rep: 4 }, 'Em dois dias estava pronta. A dona descobriu e descontou da sua taxa do mês seguinte.'), O('Colar um aviso de desculpas', {}, 'Alguém escreveu embaixo: "de novo?".')] },
  { id: 'chuva', t: 'Onze dias de chuva', rumo: 'rua', x: 'Choveu onze dias seguidos. O grupo da manhã olha para você e para o céu.', ops: [
    O('Correr na chuva', { f: 4, rep: 2 }, 'Voltaram encharcados e querendo repetir.', 0.6, 'Dois gripados e uma meia perdida no bueiro.', { rep: -2 }), O('Subir e descer a escada do estacionamento', { rep: 2, e: 1 }, 'O vigia contou as voltas pela câmera e gritou o número no alto-falante.'), O('Folga até o sol voltar', { rep: -2, e: -3 }, 'O sol voltou. Metade do grupo, na outra semana.')] },
  { id: 'cadeira', t: 'A fila do posto', rumo: 'corpo', x: 'O posto de saúde do bairro mandou nove pessoas de uma vez, com o mesmo encaminhamento: "exercício". Ninguém pode pagar o preço cheio.', ops: [
    O('Uma turma só, na quadra, por um terço do preço', { d: 0.2, rep: 4, e: 2 }, 'Nove cadeiras em roda. Quem falta é cobrado pelos outros oito.'), O('Atender três e dividir o resto com colegas', { rep: 2 }, 'Você passou uma tarde ao telefone. Todos foram atendidos.'), O('Explicar que o preço é o preço', { rep: -2, d: 0.1 }, 'Vieram duas.')] },
  { id: 'balanca', t: 'A balança', x: 'Uma aluna sobe na balança todos os dias, às vezes duas vezes. Hoje desceu chorando por trezentos gramas.', ops: [
    O('Guardar a balança no depósito', { rep: 2 }, 'Reclamaram por uma semana. Depois começaram a falar de quanto levantavam.'), O('Beber um litro de água e subir na frente dela', { rep: 3, f: 3 }, 'Você "engordou" um quilo em dois minutos. Ela riu, ainda chorando.'), O('Indicar uma psicóloga de confiança', { rep: 1 }, 'Ela foi. Contou meses depois, como quem conta de uma viagem.')] },
  { id: 'telefone', t: 'O treino filmado', quando: c => c.ano >= 2012, x: 'Um rapaz arma o tripé no meio do corredor e refaz a mesma série seis vezes, até a luz ficar boa. Atrás dele, a fila.', ops: [
    O('Aparecer no vídeo, corrigindo o rapaz', { rep: 4 }, 'O vídeo com a correção teve mais gente vendo que os outros vinte.', 0.55, 'Ele cortou você e deixou a sua mão.', { rep: 0 }), O('Combinar um canto e um horário para filmar', { rep: 2 }, 'O canto dos vídeos tem a melhor luz e a pior ventilação.'), O('Desmontar o tripé', { rep: -1, e: -2 }, 'A fila bateu palmas. O rapaz filmou isso também.')] },
  { id: 'doente', t: 'Você de cama', quando: c => c.i >= 38, x: 'A sua coluna travou. Quem dá aula de corpo não conseguiu calçar a meia.', ops: [
    O('Dar aula da cadeira, só com a voz', { rep: 2, e: 4 }, 'Os alunos nunca fizeram os movimentos tão devagar e tão certos.'), O('Parar duas semanas e se tratar', { d: -0.2, e: -5 }, 'Você fez direitinho os exercícios que manda os outros fazerem. São chatos.'), O('Tomar um remédio e ir', { d: 0.1, e: 5, rep: -1 }, 'Na terceira aula, um aluno de setenta anos ajudou você a levantar.')] },
  { id: 'premio', t: 'O desafio dos trinta dias', x: 'A academia quer um concurso: quem perder mais peso em trinta dias ganha uma viagem. O seu nome está no cartaz.', ops: [
    O('Trocar peso por presença: ganha quem vier mais', { rep: 4 }, 'Ganhou uma senhora que veio trinta dias e não perdeu um grama.', 0.65, 'A dona aceitou e pôs no cartaz, em letra pequena, o nome de outro professor.', { rep: 1 }), O('Deixar o cartaz e vigiar de perto', { rep: 1, e: 4 }, 'Você passou o mês mandando gente adulta almoçar.'), O('Pedir para tirar o seu nome', { rep: -1, f: 2 }, 'Tiraram. Ficou um retângulo mais claro no papel.')] },
  { id: 'rival', t: 'A academia da esquina', x: 'Abriu outra, na esquina, com neon e metade do preço. Seis alunos seus foram "só conhecer".', ops: [
    O('Ir conhecer também', { rep: 2, f: 1 }, 'Um professor para sessenta pessoas. Você contou isso aos seis. Quatro voltaram.', 0.6, 'O neon era bonito mesmo.', { rep: -2 }), O('Decorar o nome de cada pessoa que entra', { rep: 3, e: 2 }, 'O da esquina tem catraca. Você tem memória.'), O('Baixar o preço', { d: -0.25, rep: 3 }, 'Os seis voltaram, e os outros pediram o desconto também.')] },
  { id: 'filhocola', t: 'Quem apareceu no treino', quando: c => c.f.r.mora.some(m => m.idade >= 3 && m.idade <= 11), x: 'A escola fechou por causa de um cano, e você levou a criança para o trabalho. Ela se sentou na bola grande e não saiu mais.', ops: [
    O('Pôr a criança para contar as repetições', { rep: 3, f: 4 }, 'Ela conta rápido quando gosta da pessoa e devagar quando não gosta.'), O('Deixar com quem fica na recepção', { rep: 0 }, 'No fim do dia, a criança sabia o nome e o plano de todo mundo.'), O('Desmarcar a tarde', { d: -0.1, f: 3 }, 'Foram à praça. Você corrigiu a postura de um pombo.')] },
  { id: 'musica', t: 'A guerra do rádio', rumo: 'salao', x: 'O turno das sete quer sossego. O das sete e meia quer tambor. Entre os dois, há trinta minutos de ódio.', ops: [
    O('Uma música de cada, sorteada', { rep: 3 }, 'Descobriram uma de que todos gostavam. Tocou até enjoar.', 0.6, 'Sortearam sete vezes seguidas o mesmo lado.', { rep: -1 }), O('Silêncio total', { rep: 1, e: -2 }, 'Ouviam-se os joelhos.'), O('Cantar você', { f: 4, rep: 1 }, 'Fizeram um abaixo-assinado pelo rádio, qualquer rádio.')] },
  { id: 'casal', t: 'O casal que treinava junto', x: 'Os dois se separaram no sábado. Na segunda, chegaram os dois às oito, e você só tem um horário às oito.', ops: [
    O('Um de cada lado do salão', { rep: 2, e: 3 }, 'Você andou quatro quilômetros por aula. Nenhum dos dois baixou a carga na frente do outro.'), O('Pedir que um mude para as nove', { rep: 1 }, 'Os dois mudaram para as nove.'), O('Pôr os dois para segurar a barra um do outro', { rep: 4, f: 2 }, 'Seguraram. Conversar, só no mês seguinte.', 0.45, 'A barra ficou no chão. Eles também foram embora, por portas diferentes.', { rep: -3 })] },
  { id: 'cachorro', t: 'O corredor de quatro patas', rumo: 'rua', x: 'Um cachorro sem dono corre com o seu grupo há uma semana. Chega na hora, fica na frente e não cansa.', ops: [
    O('Dar um nome e um número de peito', { rep: 3, f: 4 }, 'Chegou em nono na prova do bairro. A organização não soube em que categoria.'), O('Procurar de quem é', { rep: 1, f: 2 }, 'Era do padeiro, que não entendia por que ele andava tão magro.'), O('Levar para casa um aluno que o queira', { rep: 2, f: 3 }, 'O aluno que mais faltava ficou com ele. Nunca mais faltou.')] },
  { id: 'chefe', t: 'O aluno que paga dez vezes mais', x: 'O dono de uma empresa quer você só para ele, das seis às oito, todo dia. São as horas de outros sete.', ops: [
    O('Aceitar', { d: 0.6, rep: -5 }, 'Ele desmarca às cinco e cinquenta. Paga assim mesmo. Os sete não esperaram.'), O('Oferecer as cinco da manhã', { d: 0.35, e: 4 }, 'Ele achou que você não falava sério. Às cinco, estavam lá, você e ele, no escuro.'), O('Convidar para a turma dos sete', { rep: 3 }, 'Ele veio e, pela primeira vez em anos, alguém mandou nele e riu.', 0.5, 'Ele perguntou se você sabia com quem estava falando. Sabia.', { rep: 0 })] },
  { id: 'medalha', t: 'A prova que mudou de data', rumo: 'prova', x: 'Adiaram a prova para daqui a três meses. Os seus alunos chegaram ao auge na terça-feira.', ops: [
    O('Uma semana de folga e recomeçar', { rep: 3 }, 'Reclamaram da folga na segunda e agradeceram na sexta.'), O('Fazer a prova entre vocês, neste domingo', { rep: 3, f: 3 }, 'Teve faixa, água e um troféu de lata. Três recordes, que ninguém vai homologar.'), O('Segurar o ritmo por três meses', { rep: 3, e: 3 }, 'Aguentaram. No dia, estavam no ponto.', 0.35, 'No segundo mês, metade estava com dor e a outra metade, com sono.', { rep: -3 })] },
  { id: 'espelho', t: 'O espelho quebrado', x: 'Um peso escapou e rachou o espelho de ponta a ponta. A pessoa que largou o peso está branca.', ops: [
    O('Dizer que o espelho já estava velho', { rep: 3 }, 'A pessoa voltou no dia seguinte, coisa que não ia fazer.'), O('Dividir o conserto em três', { d: -0.12, rep: 2 }, 'Ela pagou a parte dela em dia. A academia esqueceu a parte da casa.'), O('Tapar com um pano e dar aula assim', { rep: 1 }, 'Sem espelho, prestaram atenção no que sentiam. Um deles era você.')] },
  { id: 'velho', t: 'O treinador de antes', quando: c => c.anos >= 4, x: 'Quem ensinou o ofício a você apareceu na porta, com a mesma pochete, e pediu para fazer uma aula. Como aluno.', ops: [
    O('Dar a aula mais difícil que você sabe', { f: 3, rep: 2 }, 'A aula acabou, e veio o elogio: "está falando menos. Bom".'), O('Pedir que dê a aula', { f: 5, rep: 3 }, 'Ouviram-se três frases em uma hora. A turma anotou as três.'), O('Tratar como qualquer aluno novo', { rep: 1, f: 1 }, 'Preencheu a ficha. Em "objetivo", pôs: "ver você trabalhar".')] },
  { id: 'crianca', t: 'O filho do cliente', x: 'Um aluno quer que o filho de nove anos "pegue firme". O menino olha para os halteres e para a janela.', ops: [
    O('Uma hora de pega-pega, com nome de treino', { rep: 3 }, 'O pai perguntou que método era aquele. Você inventou um nome em inglês.'), O('Explicar ao pai o que cabe a um corpo de nove anos', { rep: 1 }, 'O pai ouviu com os braços cruzados e, no fim, descruzou.'), O('Mandar os dois brincarem na praça', { rep: 2, d: -0.05 }, 'Voltaram sujos de terra. O pai, mais que o filho.')] },
  { id: 'pilha', t: 'A luz caiu', x: 'Sete da noite, salão cheio, e a rua inteira no escuro. Ouve-se uma esteira parando devagar.', ops: [
    O('Terminar a aula com a lanterna', { rep: 3, f: 2 }, 'Fizeram agachamento contando em voz alta. Vieram pessoas da calçada.', 0.7, 'Alguém tropeçou num banco e disse um palavrão muito claro.', { rep: -2 }), O('Todo mundo sentado, contando por que começou', { rep: 3 }, 'Um falou da mãe, outro do espelho, outro de uma escada. Quando a luz voltou, ninguém se mexeu.'), O('Mandar embora e trancar', { rep: -1, e: -1 }, 'A luz voltou quando você virou a chave.')] }
];
