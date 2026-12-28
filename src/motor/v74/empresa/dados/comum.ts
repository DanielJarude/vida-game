/** VIDA 74 · O que é de qualquer empresa: a vida de quem trabalha nela. ({n}: a pessoa; {m}: outra pessoa da equipe; {o}: o/a) */
import { registrarComum74 } from '../registro74';

const L = (t: string) => t.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
const L3 = (t: string) => L(t).map(x => ({ r: x[0], res: x[1], ef: x[2] ?? '' }));
/** o que houve | escolha | o que deu | efeito | outra escolha | o que deu | efeito */
const VIDA = `
{n} quer comprar uma casa e falta a entrada.|Emprestar a entrada|A primeira visita foi você. A segunda, a prestação.|cx-8 eu24|Ajudar a procurar outra mais barata|Tem goteira, vista e um vizinho que toca trompete.|eu13
{n} recebeu um convite para trabalhar em outra cidade.|Cobrir a proposta|{n} ficou. A carta está na gaveta, por garantia.|cx-7 eu18|Dizer que a porta fica aberta|{n} foi ver, voltou em uma semana e falou mal da água.|eu14
{n} ganhou na rifa uma viagem de balão, e tem medo de altura.|Ir junto|Você tem mais medo que {n}. Isso ajudou.|eu17|Comprar a rifa de {n}|Você subiu. {n} acenou do chão, com inveja.|cx-1 eu9
{n} vai a julgamento por uma multa de trânsito antiga.|Ser testemunha|Você confundiu a data. Absolveram pela confusão.|eu15|Pagar a multa|{n} pagou de volta em moedas, com muita dignidade.|cx-1 eu10
{n} vai correr uma maratona.|Esperar na chegada com comida|{n} chegou em penúltimo e comeu em primeiro.|eu16|Fechar a casa e torcer|A equipe inteira gritou o nome errado. {n} ouviu mesmo assim.|cx-3 eu18 t6
{n} escreveu um livro e tem vergonha.|Ler em uma noite|Há um personagem parecido com você. Morre no capítulo três.|eu16|Fazer o lançamento aqui|Vendeu dezenove. Um para a crítica do jornal.|eu18 fama4
{n} foi sortead{o} para mesário.|Mandar almoço para a seção toda|Foi a seção mais disputada do país.|cx-1 eu12 fama3|Votar lá|{n} pediu o seu documento como se nunca tivesse visto você.|eu10
{n} parou de cantar no trabalho.|Perguntar o que houve|Era um dente. Mas a pergunta valeu.|eu14|Cantar você|Funcionou: {n} implorou para voltar a cantar.|eu12 t4
{n} vai ser padrinho ou madrinha e não tem roupa.|Emprestar a sua|Ficou melhor em {n}. Você deixou.|eu15|Pagar um costureiro|O costureiro janta aqui desde então e mede todo mundo com os olhos.|cx-1 eu14
{n} está há um mês sem falar com {m}.|Pôr os dois na mesma mesa|Descobriram que a briga era de outras pessoas.|t8 eu8|Esperar passar|Passou num sábado cheio, com um "atrás!" e um "obrigado".|t4
{n} apareceu com o cabelo verde.|Elogiar|Era para ser azul. {n} agradeceu com os olhos.|eu12|Pintar uma mecha também|A sua saiu na quarta lavagem. A foto, não.|eu17 t6
{n} quer aprender a nadar.|Dar as manhãs de terça|Atravessou a piscina em maio, ao lado de crianças de seis anos.|eu15|Ir junto à primeira aula|O professor achou que quem não sabia era você.|eu17
{n} recebeu uma carta de um pai que não conhecia.|Ler junto|Eram duas páginas. Vocês levaram a noite.|eu20|Dar o dia|{n} respondeu. A resposta da resposta veio com foto.|eu14
{n} está cuidando do pai doente.|Mandar comida todo dia|O pai devolve os potes com um bilhete. Agora são amigos por escrito.|cx-2 eu21|Aliviar o horário|{n} dorme melhor, e o pai também.|eu17 s-1
{n} faz vinte anos de carteira assinada.|Fazer uma festa surpresa|{n} descobriu na segunda e fingiu até sábado.|eu18 cx-2 t5|Dar um relógio|Atrasa quatro minutos. {n} diz que é gentileza.|eu15 cx-1
{n} foi convidad{o} para dar uma entrevista e perdeu a voz.|Falar no lugar de {n}|Você disse o nome errado da casa. {n} riu tanto que a voz voltou.|eu14|Escrever as respostas em cartazes|Foi a entrevista mais curta e mais vista do ano.|eu15 fama3
{n} tem uma peça de teatro no sábado e faz o papel de árvore.|Ir na primeira fila|A melhor árvore da temporada. Caiu uma folha, de propósito.|eu17|Mandar flores ao camarim|O cartão dizia "para a árvore". {n} guardou.|eu12 cx-1
{n} descobriu um meio-irmão em outra cidade.|Dar os dias da viagem|Têm o mesmo riso e o mesmo medo de pombo.|eu18 s-1|Convidar o meio-irmão para conhecer a casa|Chegou com um bolo e ficou parado na porta por dez minutos.|eu19
{n} quer parar de fumar.|Parar algum mau hábito junto|Você parou de roer unha por nove dias. {n} parou de vez.|eu16|Dar um saco de balas por semana|O dentista mandou lembranças.|eu12 cx-1
{n} vai batizar o bebê de uma amiga e entrou em pânico.|Fazer um chá de fralda|Trouxeram trezentas fraldas e uma bateria de brinquedo.|eu16 t4|Guardar segredo|Durou uma hora e quarenta.|eu11 t2
{n} levou um golpe por telefone.|Repor metade do dinheiro|{n} atende agora dizendo "prove que você é você".|eu19 cx-3|Ajudar com a papelada|Recuperaram uma parte e aprenderam a palavra "ressarcimento".|eu14
{n} está aprendendo violão, e a vizinhança sabe.|Deixar ensaiar aqui depois de fechar|A quarta música já é uma música.|eu14|Dar um violão melhor|O problema não era o violão.|eu16 cx-2
{n} fez uma tatuagem com o nome da casa.|Fazer uma também|A sua ficou menor e doeu mais.|eu22|Conferir a grafia|Falta uma letra. Combinaram não contar a ninguém.|eu13
{n} parou no hospital com pedra no rim.|Passar a noite na cadeira ao lado|A cadeira era pior que a pedra.|eu20|Mandar a equipe em turnos|A enfermeira pediu que viessem menos e trouxessem mais.|eu17 t5
{n} ganhou um processo antigo e recebeu um bom dinheiro.|Ajudar a planejar|Pagou as dívidas e comprou um sofá ridículo.|eu12|Perguntar se quer investir na casa|{n} pôs uma parte aqui. Agora apaga as luzes.|eu14 cx9
{n} está sem falar com a filha.|Convidar as duas partes para o domingo|Chegaram separadas e saíram dividindo o guarda-chuva.|eu18|Contar uma história sua|{n} ouviu até o fim e fez uma ligação.|eu14
{n} se perdeu numa trilha no domingo.|Organizar a busca|Estava a cem metros do carro, dormindo.|eu16 t5|Dar um apito de presente|Usa no trabalho. Foi um erro.|eu11 t2
{n} quer mudar de nome.|Usar o nome novo desde já|Na segunda-feira, ninguém errou. Tinham ensaiado.|eu22 t3|Trocar o crachá e os papéis|{n} ficou olhando o crachá durante um bom tempo.|eu20
{n} vai cantar no casamento de um ex.|Ir junto, de escudo|Cantou bem demais. Os noivos ficaram pensativos.|eu16|Oferecer uma desculpa por escrito|{n} foi mesmo assim, com a desculpa no bolso.|eu12
{n} criou uma horta na varanda e ela saiu de controle.|Trocar mudas por folgas|A casa agora tem manjericão até no banheiro.|eu13 fama2|Ajudar a podar|Encontraram o cachorro do vizinho.|eu14
{n} passou num concurso público.|Fazer uma festa e perguntar|{n} pensou por um mês e ficou. A mãe não entendeu.|eu18 t3|Oferecer meio período|Carimba de manhã e vive à tarde.|eu14 s-1
{n} achou o primeiro amor numa rede social.|Emprestar a sua mesa para o encontro|Não era o primeiro amor. Era o irmão. Deu certo.|eu16|Ajudar com a mensagem|Escreveram onze versões e mandaram "oi".|eu13
{n} está de mudança e não tem onde deixar o gato.|Ficar com o gato por um mês|O gato voltou com {n} e com opiniões.|eu15 t2|Achar alguém na equipe|{m} ficou com o gato. O gato ficou com {m}.|eu12 t3
{n} foi escolhid{o} para carregar a bandeira do bairro.|Dar o dia a todos para verem|Ventou. {n} quase voou. Foi lindo.|eu17 t5 cx-1|Filmar|Você filmou o dedo. O som é emocionante.|eu12
`;
const GESTOS = `
Elogiar na frente de todos|{n} fingiu que não ouviu e contou para o prédio inteiro.|eu10
Deixar escolher o próprio horário|{n} escolheu o mesmo de sempre. Era só para poder.|eu9
Pedir desculpas por uma injustiça antiga|{n} nem lembrava. Agora lembra, e gosta de você.|eu13
Dar o dia do aniversário|{n} veio assim mesmo, para o bolo.|eu10
Escrever um bilhete de agradecimento|{n} plastificou.|eu10
Dar uma bicicleta|{n} chega mais cedo e com vento no cabelo.|eu12 cx-2
Ajudar na mudança de casa|O sofá não passou na porta. Janta-se nele, na calçada, até hoje.|eu13
Dar um par de sapatos bons|{n} disse que nunca tinha notado que tinha pés.|eu10 cx-1
Emprestar dinheiro sem perguntar|Voltou em quatro meses, com um queijo de juros.|eu14 cx-1
Ouvir uma reclamação até o fim|Durou quarenta minutos. No fim, {n} deu razão a você.|eu10
Trocar o turno para {n} ver um show|{n} ficou sem voz por três dias. Atendeu por gestos.|eu11
Pagar o dentista|{n} agora ri de boca aberta. É uma risada e tanto.|eu13 cx-2
Dar as chaves da casa|{n} dormiu com elas na mão.|eu14
Perguntar o que {n} faria no seu lugar|A resposta foi boa demais. Você anotou como se fosse sua.|eu9 fama2
Fazer a comida preferida de {n}|Faltou sal. {n} repetiu duas vezes, por educação.|eu11
Levar {n} ao médico|Era só cansaço. Vocês passaram na sorveteria, por precaução.|eu12
Pôr a foto de {n} na parede|{n} trocou a foto por outra, em que saiu melhor.|eu10 fama1
Ensinar {n} a dirigir|O portão é novo.|eu12 cx-2
Aprender o nome dos vizinhos de {n}|São onze. Dois não se falam, e agora os dois falam com você.|eu10
Dar um cobertor da casa|{n} mora num lugar frio. Agora, menos.|eu11 cx-1
Apresentar {n} a alguém importante|{n} falou de igual para igual. O importante gaguejou.|eu12 fama2
Fazer um crachá com o título que {n} quiser|"Rainha", "Capitão", "Ainda pensando". Troca toda semana.|eu12
Dar um dia de trabalho sentado|{n} descobriu a janela.|eu9
Mandar consertar o relógio de {n}|Era do avô. Voltou a atrasar igualzinho.|eu13 cx-1
Guardar o lugar de {n} na foto do ano|{n} chegou a tempo, correndo, e saiu borrado. É a melhor foto.|eu11
Perguntar como foi o domingo de {n}|{n} trouxe um pote com o que sobrou. Você faz parte do domingo agora, e do pote.|eu12
Pagar uma aula de qualquer coisa|{n} escolheu esgrima. Ninguém mais discute com {n}.|eu13 cx-1
Deixar {n} mudar os móveis de lugar|Ficou melhor. Você levou uma semana para admitir.|eu10 s2
`;
/** o que aconteceu entre as duas pessoas | efeito */
const DUPLAS = `
{n} e {m} abriram a casa juntos por um mês. Discutiram o jeito certo de ligar a luz.|t3 q2
{n} ensinou a {m} o que sabia. {m} ensinou de volta o que {n} achava que sabia.|t2 s3
{n} e {m} inventaram um código de assobios. Um deles quer dizer "socorro".|s4
{n} e {m} descobriram que são da mesma cidade. Já sabem de todos os escândalos.|t5
{n} e {m} trocaram de função por três dias. Devolveram correndo.|t4 s2
{n} e {m} montaram uma banda. Há só a dupla, e já houve um rompimento.|t4 fama2
{n} cobriu {m} numa noite ruim. Ninguém comentou, e todos viram.|t7
{n} e {m} resolveram a escala do Natal sem você. Havia um mapa.|t6
{n} e {m} estão ensinando o gato a não entrar. O gato está ensinando o contrário.|t4
{n} e {m} fecharam a casa cantando. O prédio em frente pediu bis.|fama3 t3
{n} e {m} escreveram um manual da casa. A primeira regra é não ler o manual.|s3
{n} e {m} têm o mesmo dentista e a mesma mágoa.|t4
{n} desafiou {m} a passar um dia sem assobiar. Os dois perderam às nove.|t4
{n} e {m} montaram um esquema para nunca haver fila. Há um diagrama.|s4
{n} salvou {m} de um engano caro. {m} devolveu o favor na mesma tarde.|cx3 t3
{n} e {m} inventaram um cliente imaginário para pôr a culpa. Chama-se Osvaldo.|t6
{n} e {m} passaram a almoçar em horários iguais. Dizem que é coincidência.|t4
{n} deu a {m} o melhor turno do mês. Ninguém entendeu, nem {m}.|t5
{n} e {m} pintaram uma parede, começando um de cada ponta. No meio, há dois tons.|t4 fama1
{n} e {m} ensaiaram uma bronca em você. Riram antes de começar.|t5
{n} e {m} trocaram os sapatos por engano. O dia foi longo para os dois.|t4
`;
const PAPO = `
Perguntou se você já pensou em desistir. Você respondeu com outra pergunta.
Disse que o melhor horário da casa é cinco minutos antes de abrir.
Coleciona saquinhos de açúcar de outros lugares. O nosso não entrou.
Contou o primeiro emprego: segurar uma placa. A placa era maior.
Tem uma teoria sobre quem pede água sem gelo. É convincente.
Guarda o primeiro salário numa lata. Não o dinheiro: o papel.
Sonhou que a casa tinha um andar a mais. Descreveu até a escada.
Está lendo um livro sobre o mar e nunca viu o mar. Falta pouco.
Disse que você fala sozinho quando faz conta. Você fala com os números.
Tem medo de elevador e mora no último andar. As pernas são excelentes.
Perguntou de quem é o casaco no gancho três. Ninguém sabe. Está ali desde sempre.
Aprendeu a assobiar aos quarenta segundos do seu primeiro dia de folga.
Achou uma moeda antiga no ralo. Vale menos do que a história.
Ganhou um campeonato de ioiô. Não é modéstia que falta, é ioiô.
Acha que as cadeiras conversam à noite. Pediu para não rir. Você não riu.
Trocou a etiqueta de duas gavetas há um mês. Está esperando alguém perceber.
Está juntando para um violão. Já escolheu o nome do violão.
Prefere as segundas-feiras. Pediu que isso não saísse daqui.
Lembrou o dia em que faltou luz e você acendeu o isqueiro para achar o isqueiro.
Quer saber por que a casa tem este nome. Você contou a versão curta.
Tem uma cicatriz com três histórias. Hoje foi a do jacaré.
Disse que nunca teve um lugar com gancho próprio. Tocou no gancho.
Está treinando dizer não. Treinou com você. Foi muito bem.
Faz listas de tudo, inclusive das listas.
Contou uma piada ruim. Contou de novo, mais devagar, e piorou.
Perguntou o que você faria com um ano livre. Ficaram os dois sem resposta.
Quer plantar uma árvore com o nome da avó. Já tem a árvore. Falta o chão.
Anda com um dado no bolso para decidir as coisas pequenas. O almoço foi seis.
Diz que reconhece você pelo passo, e o seu humor também.
Ganhou um concurso de redação aos nove anos. Sabe o texto de cor. Recitou.
Nunca aprendeu a andar de bicicleta e disfarça há décadas.
Tem saudade do cheiro de uma rua que virou avenida.
Quis saber quanto custa a casa. Não para comprar. "Para respeitar."
Está há quatro dias sem café. Pediu que não lhe falassem alto.
Mandou uma carta para si, para daqui a dez anos. Endereço: aqui.
Contou que o vizinho novo toca tuba. Falou sorrindo. Isso preocupa.
Lembra o que cada pessoa pediu no dia da inauguração. Testaram. Lembra.
Disse que gosta de trabalhar com barulho, porque em casa há silêncio demais.
Fez as contas: já lavou as mãos aqui umas noventa mil vezes.
Trouxe uma foto da família e apontou um por um. O cachorro teve direito a apelido.
Disse que as melhores ideias vêm no ônibus, no ponto antes de descer.
Comentou que ninguém nunca lhe tinha perguntado a opinião antes. Você perguntou de novo.
Perdeu o celular e passou o melhor fim de semana do ano.
Já foi figurante de novela. Era a multidão. Toda ela, diz.
Ensinou você a dobrar camisa em dois segundos. Você ainda leva quarenta.
Viu uma estrela cadente e pediu folga. Você deu, por respeito à estrela.
Tem um inimigo no prédio, por causa de um tapete. A guerra faz onze anos.
Perguntou se você acha que é boa pessoa. Era sobre outra coisa. Falaram da outra coisa.
Experimentou ficar um dia sem reclamar. Reclamou às nove de não poder.
Quer inventar uma palavra e fazê-la pegar. Já usou três vezes hoje.
Comprou um guarda-roupa pela internet. Chegou o de boneca. Ficou com ele.
Tem um diário só de comidas. Você aparece em quatro páginas.
Fez uma lista de quem já trabalhou aqui. Brindaram a cada nome, com café.
Está ensinando um papagaio a pedir a conta.
Acha que devia existir um dia do ano sem relógio. Propôs uma quinta-feira.
Descobriu um talento para abrir potes. Vêm da farmácia pedir ajuda.
Falou do medo de cair no esquecimento. Você apontou o risco na parede com o nome e a data.
Reencontrou o primeiro patrão. Agradeceu a ele por ser tão ruim.
Quer saber quem vai cuidar da casa depois de você. Não soube disfarçar a esperança.
Cortou o próprio cabelo. Usa boné até o fim do mês.
Tem uma pedra da sorte. Emprestou a você para a visita do banco.
Disse que, se a casa fosse uma pessoa, usaria chapéu.
Ficou depois da hora sem motivo. Tomaram um chá e não resolveram nada. Foi ótimo.
`;
const FOLGA = `
{n} sumiu por três semanas. Voltou com a pele de outra cor e trouxe queijo.
{n} foi pescar e voltou sem peixe e sem pressa.
{n} pintou a casa inteira. Descansou aqui.
{n} dormiu onze horas por dia. Perguntou o que tinha perdido.
{n} visitou uma tia e voltou com quatro receitas e um sobrinho a menos na conversa.
{n} viajou de ônibus até o fim da linha, só para ver. Era um posto.
{n} passou as três semanas no sofá e recomenda.
{n} foi acampar. O urso era um cachorro grande.
{n} aprendeu a fazer nada. Diz que é difícil no começo.
{n} voltou dois dias antes. Disse que estava "só passando".
{n} foi à praia e trouxe areia para todos, sem querer.
{n} montou um quebra-cabeça de mil peças. Faltou uma.
{n} foi conhecer o mar do outro lado. Era o mesmo, disse.
{n} ficou em casa ouvindo rádio e chegou sabendo de tudo.
{n} subiu um morro e desceu com uma opinião.
{n} reencontrou a turma da escola. Todos envelheceram, menos {n}.
`;
registrarComum74({
  vida: L(VIDA).map(x => ({ txt: x[0], ops: [{ r: x[1], res: x[2], ef: x[3] }, { r: x[4], res: x[5], ef: x[6] }] })),
  gestos: L3(GESTOS), duplas: L3(DUPLAS), papo: L(PAPO).map(x => x[0]), folga: L(FOLGA).map(x => x[0])
});
