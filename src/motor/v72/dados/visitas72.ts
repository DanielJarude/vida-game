/**
 * VIDA 72 · eles vêm até você: o convite, a cobrança, a surpresa, o pedido. Cada pessoa procura do jeito dela (as
 * condições leem o temperamento). O formato: `v72/roteiro72`.
 */
export const VISITAS72 = `
## bolo | {n} apareceu com um bolo | p+14 e+5 !traco:reservado | Sem data, sem motivo e sem avisar.
- Sobrou. Não sobrou, eu fiz para cá. Mas diz que sobrou.
1 agradecer | Pôr água para o café
= Forte. O bolo é doce.
* [Ele|Ela] fez um bolo e disse que tinha sobrado. | Você fez um bolo e disse que tinha sobrado.
1 brincar | Provar com cara de jurado
= E então? Fala. Não faz essa pausa.
1 desviar | Dizer que está de saída
= Fica com o bolo, então. O prato, eu quero de volta.

## cobranca | {n} veio cobrar | p+16 e+16 prox+35 | A frase estava pronta desde a esquina.
- Você só aparece quando precisa. Pronto. Falei com educação.
1 perdoar | Reconhecer
= Ah. Eu tinha preparado o resto, e agora não vou usar.
* Você reconheceu que andava sumid<o|a>. | Sumiu um tempo e veio se cobrar sozinh[o|a].
1 cobrar | Dizer que a estrada tem dois sentidos
=s Tem. Eu vim. Conta quantas vezes.
= É verdade. Eu vim hoje. Da próxima vez, vem você.
1 abrir | Contar o que anda acontecendo
= Por que não disse? Eu teria vindo ajudar, e não reclamar.
* Você contou por que tinha sumido. | Antes de cobrar, pergunta o que está acontecendo.

## madrugada | {n}, tarde da noite | p+15 e+17 | A casa estava escura. Bateram duas vezes, baixo.
- Está tarde, eu sei. Só preciso ficar num lugar onde alguém saiba o meu nome.
1 apoiar | Abrir e arrumar o sofá
~ Ninguém falou até de manhã. De manhã, falaram de tudo.
* Você abriu a porta de madrugada, sem perguntas. | Deixou uma chave com você. "Para quando for a sua vez."
1 ouvir | Perguntar o que houve
= Nada. Tudo. Um dia comum, e aí não deu mais.
1 limite | Dizer que hoje não dá
=s Tudo bem.
= Está certo. Desculpa a hora.
~ Você ficou <acordado|acordada> depois que a rua esvaziou.

## convite | {n} tem um convite | p+13 e+13 | Falou depressa, para não dar tempo de você recusar.
- Sábado. É longe, é cedo e vai chover. Você vem?
1 apoiar | Ir
~ Foi longe, foi cedo e choveu. Foi ótimo.
* Você foi, mesmo longe, cedo e com chuva. | Convida você primeiro para tudo que é longe, cedo e com chuva.
1 brincar | Perguntar o lado ruim
= Eu esqueci do lado bom, não é? Tem comida.
1 desviar | Inventar uma desculpa
= Essa desculpa você já deu. Era só dizer que não quer.

## pedidopequeno | {n} pediu uma coisa pequena | p+16 e+16 | Rodeou o assunto por vinte minutos.
- Você ainda tem aquela escada?
1 apoiar | Levar a escada e ajudar
= A escada era desculpa. Eu precisava de alguém segurando embaixo.
* Você levou a escada e segurou embaixo. | Segurou a escada para você. Não contou uma piada até você descer.
1 brincar | Cobrar aluguel
= Pago em café. Adiantado.
1 limite | Dizer que não empresta mais nada
=s A última eu devolvi.
= Justo. Eu ainda não devolvi o seu alicate.

## boanoticia | {n} tem uma boa notícia | p+16 e+12 | Ainda estava na porta e já tinha contado metade.
- Você é a primeira pessoa a saber. Segunda. O porteiro viu a minha cara.
1 agradecer | Abraçar antes de perguntar
~ Só depois do abraço você soube o que era. Era boa mesmo.
* Você abraçou antes de saber qual era a notícia. | Traz as notícias boas em pessoa, por causa do abraço.
1 ouvir | Fazer contar desde o começo
= Do começo? Então senta, que começa em março.
1 brincar | Exigir saber o que o porteiro disse
= Ele disse "aí sim".

## presenteestranho | {n} trouxe um presente estranho | p+14 e+10 | O embrulho era grande e torto.
- Eu vi e pensei em você. Não sei o que isso diz de nenhum dos dois.
1 agradecer | Pôr em lugar de destaque
= Na sala? Na sala mesmo?
* O presente estranho [dele|dela] fica na sua sala. | Visita o presente estranho antes de visitar você.
1 brincar | Perguntar para que serve
= Eu esperava que você soubesse.
~ Virou peso de porta. Um excelente peso de porta.
1 franco | Dizer que não combina com você
= Combina, sim. Você ainda não sabe.

## conselhopedido | {n} quer um conselho | p+15 e+17 | Trouxe duas opções e já tinha escolhido.
- Eu faço o que é certo ou o que eu quero?
1 ouvir | Perguntar qual é qual
= Ih. Eu pus na ordem errada, não pus?
* Você perguntou qual era qual. | Ligou só para dizer que, desta vez, eram a mesma coisa.
1 franco | O que você quer. O certo muda.
= Era o que eu queria ouvir. Vou pensar se é o que eu precisava.
1 desviar | Dizer que não é bo<m|a> nisso
= Ninguém é. Eu só queria companhia na dúvida.

## saudade | {n} estava com saudade | longe p+12 e+10 | Uma carta, um telefonema: a distância encurtou por uma tarde.
- Não aconteceu nada. Liguei por isso. Quando acontece, todo mundo liga.
1 abrir | Contar um dia comum, inteiro
= E o que você almoçou? Não pula o almoço.
* Você contou um dia comum inteiro, com almoço. | Liga quando não acontece nada. São as melhores ligações.
1 apoiar | Marcar uma visita
= Com data? Espera, vou buscar caneta.
1 brincar | Perguntar quem morreu
= Ninguém! Que família a nossa. Ninguém!

## ajudasurpresa | {n} fez uma coisa por você | p+16 e+16 | Você chegou, e já estava feito.
- Consertei o portão. Eu tinha tempo. Não tinha, mas consertei.
1 agradecer | Agradecer direito
= Não precisa. Repete só a parte do "salvou o meu dia".
* [Ele|Ela] consertou o seu portão sem você pedir. | O portão rangeu de novo. {n} ouviu de longe, garante.
1 brincar | Perguntar quanto é
= Está na conta. A conta está enorme.
1 limite | Pedir que avise antes
=s Da próxima, eu deixo quebrado.
= Está certo. A casa é sua. O portão, mais ou menos.

## ciumesamigo | {n} soube por outra pessoa | p+14 e+14 prox+40 | Uma coisa sua, contada por alguém que não devia saber primeiro.
- Fiquei sabendo da sua vida na fila do pão.
1 perdoar | Pedir desculpas e contar tudo
= Tudo? Desde o começo? Então estou menos brav[o|a].
* [Ele|Ela] soube da sua vida na fila do pão. | Pergunta se é notícia de fila do pão ou se é notícia de amigo.
1 brincar | Perguntar o que mais a fila sabe
= Que você vai mudar o cabelo. A fila aprova.
1 franco | Dizer que estava esperando a hora certa
= A hora certa era antes de todo mundo saber.

## briganoite | {n} brigou em casa | p+14 p-60 e+15 | Tinha uma bolsa e nenhum plano.
- Posso ficar aqui até alguém sentir a minha falta?
1 apoiar | Pode. Já comeu?
= Não. Eu saí no meio do jantar. Era lasanha. Que burrice.
~ Sentiram falta às nove. Foram buscar às dez, com lasanha.
* Você abriu a casa numa noite de briga. | A sua casa virou o lugar combinado para quando a cabeça esquenta.
1 ouvir | Ouvir os dois lados
= Só tem o meu aqui. Está bem: o outro lado também tinha um pouco de razão.
1 franco | Dizer para voltar e conversar
=s Você também?
= Eu sei. Só me deixa ficar com raiva mais meia hora.

## desculpavisita | {n} veio pedir desculpas | tenso p+14 e+12 | Ficou na calçada um tempo antes de tocar.
- Eu decorei uma coisa bonita. Esqueci. Desculpa. Era isso, só que mais comprido.
1 perdoar | Aceitar
= Assim? Eu tinha argumentos.
* [Ele|Ela] veio pedir desculpas e você aceitou. | Lembrou enfim da coisa bonita que tinha decorado. Mandou por escrito.
1 limite | Dizer que precisa de mais tempo
= Está certo. Eu moro perto. Quando passar, bate.
1 cobrar | Pedir a versão comprida
= Então senta. Vai ter parte em que eu não fico bem.
* Você ouviu a versão comprida do pedido de desculpas. | Na dúvida, dá a versão comprida. Diz que com você funciona.

## crianca | {n} quer mostrar uma coisa | p+3 p-10 e+13 | Puxou a sua mão com pressa e com cola.
- Fecha o olho. Não. Fecha de verdade. Agora abre. Agora adivinha.
1 brincar | É um navio
= É VOCÊ!
~ Era você, com quatro pernas e um chapéu de navio.
* [Ele|Ela] desenhou você com quatro pernas. | Fez outro desenho seu. Duas pernas. Você sentiu falta das outras.
1 ouvir | Pedir que explique
= Aqui é você, aqui é a chuva, e aqui é a parte que eu errei.
1 desviar | Dizer que olha depois
= Depois quando?

## criancaadote | {n} fez uma pergunta séria | p+4 p-11 e+14 | Largou o brinquedo para perguntar.
- Se eu ficar grande, você vai ficar <pequeno|pequena>?
1 brincar | Vou. Aí você me carrega
= Então come pouco.
* [Ele|Ela] prometeu carregar você no colo um dia. | Já grande, tentou carregar você no colo. Três segundos.
1 franco | Não. Mas eu vou ficar velh<o|a>
= Velho é pequeno?
~ "Um pouco." {n} abraçou você com força, para garantir o tamanho.
1 ouvir | Perguntar por que quer saber
= Porque eu gosto deste tamanho.

## telefonemafig | {n} não desliga | p+45 e+14 traco:extrovertido | Você atendeu às três. São quatro e quinze.
- Aí eu disse para a moça, e a moça, que é irmã daquele, você lembra daquele...
1 ouvir | Lembrar daquele
= Esse! Então, foi ele que começou tudo.
~ Você adorou um pouco.
* Você ouviu a história da moça até o fim. | A moça da história apareceu numa festa. Você já sabia tudo sobre ela.
1 brincar | Pedir o resumo
= O resumo é: não confie em moça de chapéu.
1 desviar | Dizer que a panela está no fogo
= Que panela? São quatro da tarde.

## festaconvite | A festa de {n} | p+18 e+16 | O convite veio com uma condição.
- Vem. Mas não vem para ficar no canto. Eu conheço o seu canto.
1 brincar | Prometer duas músicas fora do canto
~ Foram cinco. Há testemunhas.
* Você saiu do canto por cinco músicas. | O seu canto ganhou uma plaquinha na festa seguinte.
1 abrir | Dizer que festa cansa você
= Então vem às seis, antes de todo mundo. A festa é nossa até as sete.
* {n} fez uma festa de uma hora só para vocês. | As festas [dele|dela] começam às sete. A sua, às seis.
1 desviar | Dizer que vai ver
= Quando você diz "vou ver", nunca vem.

## dinheiropedido | {n} pediu dinheiro | pobre p+20 e+20 !orgulhoso | Olhou para o chão, depois para você.
- É pouco. Para você. Para mim é muito. Por isso eu demorei.
1 apoiar | Dar, sem prazo
$ 1500
= Eu vou anotar assim mesmo.
* Você deu o dinheiro sem prazo. | Pagou em partes tão pequenas que você nem reparou. Reparou na última.
1 ouvir | Perguntar o que aconteceu
= Uma coisa atrás da outra. Nenhuma grande. Juntas, foram.
1 limite | Dizer que desta vez não
=s Está bem.
= Obrigad[o|a] por dizer olhando para mim.

## coisaantiga | {n} achou uma coisa sua | p+14 e+16 anos | Estava numa caixa, embaixo de outras.
- Olha o que eu achei. Você tinha uma letra horrível.
1 abrir | Ler em voz alta
~ Era uma lista de coisas para fazer antes dos trinta. Faltavam onze. Discutiram quais ainda valiam.
* {n} achou uma lista antiga sua, com onze coisas por fazer. | Riscou uma das onze coisas da sua lista. Fez por você, disse.
1 brincar | Negar a letra
= Está assinado.
1 limite | Pedir de volta, sem ler
= Eu li. Desculpa. Só a primeira linha. Duas.

## silenciovisita | {n} ficou quiet[o|a] | p+16 e+16 traco:reservado | Veio, sentou e não disse o motivo.
- Pode continuar o que estava fazendo.
1 ouvir | Continuar, perto
~ Você descascou batatas. {n} pegou a segunda faca. Quando acabaram, estava melhor.
* Vocês descascaram batatas sem falar. | Trouxe batatas. Você entendeu.
1 abrir | Dizer que também não está num bom dia
= Então é um bom lugar para não estar.
1 cobrar | Exigir saber o que houve
=s Nada.
= Ainda não sei explicar. Só queria companhia.

## torcida | {n} apostou em você | p+15 e+16 | Uma aposta boba, com testemunhas.
- Eu disse a todos que você consegue. Agora você tem que conseguir, senão eu pago um almoço.
1 apoiar | Tentar
~ Você conseguiu por pouco. {n} contou como se fosse por muito.
* [Ele|Ela] apostou em você na frente de todos. | Aposta em você sem consultar. Ainda não pagou almoço nenhum.
1 brincar | Perguntar se o almoço é bom
= Você faria isso comigo?
~ Fez. O almoço era ótimo.
1 limite | Pedir que não aposte em seu nome
= Está certo. Eu acredito em silêncio.

## flor | {n} deixou uma coisa na porta | p+14 e+12 traco:timido | Não tocou a campainha. Você viu pela janela.
- (Um bilhete) "É do meu quintal. Não precisa responder."
1 agradecer | Responder com outro bilhete
~ Os bilhetes duraram semanas. Nenhum dos dois falou deles.
* Vocês trocaram bilhetes na porta por semanas. | Apareceu um bilhete na porta. A letra piorou. O quintal continua bom.
1 brincar | Abrir a janela e gritar "obrigad<o|a>!"
= SHHH!
1 ouvir | Pôr na água e deixar à vista
~ {n} passou no dia seguinte. Olhou a janela e andou mais devagar.

## opiniaodura | {n} tem uma coisa a dizer | p+18 e+18 traco:leal | Pediu para você sentar. Você sentou.
- Eu vou falar uma vez. Depois a gente come.
1 ouvir | Ouvir até o fim
~ Era sobre como você tem tratado as pessoas quando está cansad<o|a>. Era verdade.
* [Ele|Ela] disse como você trata as pessoas quando está cansad<o|a>. | Reparou que você parou de responder daquele jeito. Disse uma vez, e foram comer.
1 limite | Dizer que hoje não aguenta
= Então a gente come primeiro. A coisa espera.
1 cobrar | Perguntar quem [ele|ela] pensa que é
=s Alguém que ficou.
= Alguém que gosta de você e está com medo dessa resposta.

## jogo | {n} quer revanche | p+9 e+8 traco:ambicioso | O tabuleiro veio debaixo do braço.
- Eu estudei. Eu sei que você rouba, mas não sei como.
1 brincar | Jogar e roubar às claras
= Peguei você! Mas não foi assim da última vez.
* Vocês jogam há anos, e você rouba. | Descobriu como você roubava. Não conta. Começou a roubar igual.
1 apoiar | Jogar limpo
~ {n} ganhou. Ficou desconfiad[o|a] a noite inteira.
* Você jogou limpo uma vez e perdeu. | A sua derrota tem data, moldura e é comentada em festas.
1 desviar | Dizer que se aposentou
= Está com medo de perder, isso sim.

## planta | {n} precisa que você cuide de uma coisa | p+18 e+15 | Uma planta. Com instruções em duas páginas.
- Ela gosta de música e não gosta de terça-feira. São quinze dias.
1 apoiar | Aceitar com seriedade
~ A planta voltou maior. {n} ficou com ciúme.
* Você cuidou da planta [dele|dela], e ela cresceu. | Trouxe uma muda da planta. "Ela perguntou por você."
1 brincar | Perguntar o que acontece às terças
= Não queira saber.
1 franco | Avisar que você mata plantas
= Então cuida mal. Já é mais do que o vizinho.

## sonhovisita | {n} teve um sonho com você | p+40 e+12 | Precisava conferir se você estava inteir<o|a>.
- Sonhei que você estava num barco sem remo, no meio do mar. Acordei preocupad[o|a]. Está tudo bem?
1 abrir | Contar que anda mesmo sem rumo
= Eu sabia. Não foi o sonho. Foi a sua voz na semana passada.
* [Ele|Ela] percebeu pela sua voz que você andava sem rumo. | Deu a você um remo pequeno, de madeira. Não disse nada.
1 brincar | Dizer que é canoísta
= Então rema de volta e me dá notícia mais vezes.
1 apoiar | Dar um abraço
~ {n} conferiu os seus dois braços. Foi embora mais tranquil[o|a].

## ultimafatia | {n} guardou um pedaço | p+50 e+7 | Embrulhado três vezes, com o seu nome.
- Todo mundo quis. Eu disse que tinha dono.
1 agradecer | Comer na frente [dele|dela]
= Devagar! Tem mais, mas não conta.
* [Ele|Ela] guardou um pedaço com o seu nome. | Guarda sempre um pedaço. Mesmo quando você não vai, ele tem o seu nome.
1 apoiar | Dividir ao meio
= Eu já comi. Está bem. Metade pequena.
1 brincar | Perguntar quem tentou roubar
= Quase todo mundo. Precisei esconder no fundo do armário.

## despedida | {n} vai viajar | p+20 e+16 | Só uns dias. Mas veio se despedir direito.
- Se acontecer alguma coisa, a chave está com você. Não vai acontecer. Mas está com você.
1 apoiar | Guardar a chave com cuidado
~ Você foi lá duas vezes, sem precisar. As plantas estavam ótimas.
* [Ele|Ela] deixou a chave da casa com você. | Nunca pediu a chave de volta.
1 brincar | Prometer uma festa na casa [dele|dela]
= Nem pense nisso. Os vizinhos me contam tudo.
1 ouvir | Perguntar se está com medo
= Um pouco. É a primeira vez que eu vou sem ninguém.
* Você percebeu que [ele|ela] estava com medo de viajar sem ninguém. | Viaja sem companhia, agora com gosto. Manda notícia da primeira noite.

## rivalvisita | {n} veio em paz | tenso p+18 e+18 | Com as mãos à vista e um pacote de biscoito.
- Não é bandeira branca. É biscoito. Não tinha bandeira.
1 perdoar | Aceitar o biscoito
= Está meio velho. Era para ter vindo antes.
* Vocês fizeram as pazes com biscoito velho. | Traz biscoito quando pressente uma briga. Novo.
1 brincar | Cheirar o biscoito, com desconfiança
= Justo.
~ {n} comeu o primeiro, para provar. Fez careta. Era mesmo velho.
1 limite | Agradecer e fechar a porta
~ O pacote ficou no portão. De manhã, faltava a metade.

## historiafalta | {n} quer saber o final | p+13 e+13 | Você tinha começado a contar uma coisa meses atrás.
- Você parou na parte em que a pessoa abriu a porta. Eu estou parad[o|a] nessa porta desde então.
1 abrir | Terminar a história
= É SÓ ISSO? Eu tinha feito três finais melhores.
* Você deixou [ele|ela] meses esperando o final de uma história. | Conta a sua história com o final [dele|dela]. Todo mundo prefere.
1 brincar | Dizer que era um cachorro
= Um cachorro? Meses esperando por um cachorro?
1 ouvir | Pedir os três finais
~ O segundo final era muito melhor do que a verdade.
* Você adotou o segundo final [dele|dela]. | Jura que o segundo final foi o que aconteceu. Você já não tem certeza.
`;
