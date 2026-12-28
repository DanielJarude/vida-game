/**
 * VIDA 73 — O MESMO BOTÃO, OUTRA FRASE. Cada bloco é um desfecho (o `/trecho/` que o jogo já escrevia) com as outras
 * formas de contar a mesma coisa: o que aconteceu não muda, muda a cena. `@` é o botão de relação (ou `*`, as outras
 * ações). `{n}` é a pessoa; `[ele|ela]` concorda com ela; `<masc|fem>`, com quem joga; `$1` é o que o trecho capturou.
 */
export const RESPOSTAS73 = `
@dinheiro
/^Você mandou (R\\$ .+?)\\. .* agradeceu com a voz embargada\\./
Foram $1. {n} contou duas vezes e perguntou se não ia fazer falta para você.
Você entregou $1. {n} quis combinar um prazo para devolver; você disse que depois viam isso.
$1, sem recibo e sem sermão. {n} abraçou você na porta.
{n} recebeu os $1 e ficou [quieto|quieta] um momento. "Você não sabe o tamanho disso."
Você ajudou com $1. Na mesma semana, {n} pagou o que estava atrasado e veio contar.
$1 para {n}. [Ele|Ela] só aceitou depois que você insistiu.
Você passou $1 para {n}. O agradecimento foi curto; o alívio, visível.
{n} anotou os $1 num papel, com a data. "Um dia eu devolvo."
$1 mudaram o mês de {n}. [Ele|Ela] disse isso com essas palavras.
Você deu $1. {n} tentou recusar uma vez, não duas.
@pedir_ajuda_criancas
/^Um fim de semana inteiro de silêncio em casa\\..*$/
{n} ficou com as crianças até domingo. Você dormiu nove horas seguidas e estranhou.
As crianças voltaram da casa de {n} com roupa trocada e uma brincadeira nova que ninguém explicou direito.
{n} buscou as crianças cedo. Você arrumou a casa, sentou e percebeu que não sabia o que fazer com a tarde.
Dois dias com {n}, e as crianças já pediam para voltar no outro sábado.
{n} deu conta das crianças e ainda mandou comida para a semana.
Na casa de {n}, a hora de dormir virou sugestão. Mas todo mundo voltou inteiro.
As crianças aprenderam com {n} um jogo de baralho e agora ganham de você.
{n} disse que foi fácil. A cara de cansaço dizia outra coisa.
/^\\{n\\} quis muito, mas já não dá conta.*$/
{n} disse que por uma tarde, sim; um fim de semana inteiro, as costas não deixam mais.
{n} ficou triste de ter que recusar. Já não consegue correr atrás de criança.
"Se eles ficassem sentados, eu ficava com eles o mês todo", disse {n}. Não ficam.
{n} ofereceu fazer o almoço de domingo para todos. Cuidar [sozinho|sozinha], já não dá.
@acompanhar_consulta
/^Uma manhã de sala de espera\\..*$/
Você foi com {n} à consulta. O médico falou rápido, e você anotou tudo para reler em casa.
{n} pediu que você entrasse junto. Lá dentro, foi você quem fez as perguntas.
A consulta durou dez minutos; a espera, duas horas. {n} contou histórias de antigamente para o tempo passar.
{n} repetiu que não precisava de companhia. Na hora de entrar, olhou para ver se você vinha.
Na saída, {n} quis um café antes de voltar. Ficaram um tempo ali, sem falar de doença.
Você levou {n}, esperou e trouxe. No caminho, [ele|ela] disse que [sozinho|sozinha] teria desistido na porta.
Exame, papel, outra fila. {n} reclamou de tudo, menos de você.
O médico explicou o próximo passo. {n} segurou a receita com as duas mãos o caminho inteiro.
@apoiar
/^Você revisou o currículo de .*?perguntava\\./
Você e {n} procuraram vaga juntos a tarde inteira. Saíram dali com quatro endereços.
{n} treinou a entrevista com você. Na terceira vez, parou de pedir desculpas antes de responder.
Você falou de {n} para gente que contrata. Ninguém prometeu nada, mas dois pediram o contato.
{n} disse que o pior de ficar sem trabalho é a segunda-feira. Você passou a ligar às segundas.
Você ajudou {n} a pôr no papel tudo o que [ele|ela] sabe fazer. A lista ficou maior do que [ele|ela] pensava.
{n} não queria falar de emprego. Vocês almoçaram, e no fim [ele mesmo|ela mesma] puxou o assunto.
Você foi com {n} entregar currículo. Em três lugares, esperou na calçada.
{n} recebeu outro "não" e contou primeiro para você. Vocês escolheram juntos a próxima tentativa.
/^Sentaram com as contas na mesa\\. Não fechou, mas ficou mais claro\\./
Vocês fizeram uma lista do que não pode atrasar. O resto, {n} vai negociar.
{n} abriu a gaveta das contas pela primeira vez em meses. Vocês separaram tudo por data.
Você e {n} cortaram três gastos no papel. Faltou coragem para o quarto.
{n} estava com vergonha dos números. Depois de somar, disse que imaginava pior.
Conta por conta, vocês acharam uma que estava sendo cobrada em dobro. {n} riu pela primeira vez no dia.
Vocês ligaram para o banco juntos. O prazo ficou maior, e {n}, mais [calmo|calma].
/^Você ouviu .*? falar da separação a noite inteira\\. Não precisou dizer nada\\./
{n} contou a separação do fim para o começo. Você só fez perguntas.
{n} quis saber se tinha errado em insistir tanto. Você disse que não.
Você ficou com {n} até tarde. A cada hora, a história da separação tinha menos raiva.
{n} chorou, lavou o rosto e perguntou o que tinha para jantar. Você ficou.
/^Você ficou com .*?\\. Às vezes em silêncio, às vezes falando de quem se foi\\./
{n} mostrou fotografias de quem se foi e contou a história de cada uma.
Você apareceu com comida. {n} comeu pouco e pediu que você não fosse embora ainda.
{n} quis arrumar o armário de quem morreu. Vocês pararam na segunda gaveta.
Você e {n} deram uma volta no quarteirão, devagar. Foi a primeira saída desde o enterro.
@flertar_comprometido
/^\\{n\\} sorriu e mudou de assunto\\./
{n} entendeu, e fez de conta que não. O assunto virou outro.
{n} respondeu à brincadeira falando de quem está em casa. Você entendeu também.
{n} riu, olhou a hora e disse que estava tarde.
A frase ficou no ar. {n} deixou que ela ficasse lá.
{n} levou como piada, com cuidado para que fosse só isso.
/^\\{n\\} correspondeu — .*?Ainda\\./
{n} não tirou a mão quando a sua encostou. Nenhum dos dois comentou.
{n} respondeu no mesmo tom. A despedida demorou mais do que precisava.
{n} perguntou quando vocês iam se ver de novo, e olhou para os lados antes.
Vocês riram de uma coisa sem graça. Os dois sabiam por quê.
@terminar
/^Você decidiu pedir o divórcio de .*?cada um\\./
Você disse a {n} que quer se separar. Falta decidir a casa, as contas e o resto.
"Eu quero o divórcio." {n} sentou. Agora vem a parte dos papéis.
Você e {n} vão se separar. Antes da assinatura, é preciso dividir o que construíram.
A palavra foi dita, e {n} não pediu para repetir. Falta acertar o que fica com quem.
@dinheiro_casal
/^Virou briga: cada um lembrou o gasto do outro\\. A conta continuou sem fechar\\./
Começou na conta de luz e terminou em coisas de cinco anos atrás. O dinheiro continuou curto.
{n} defendeu um gasto; você defendeu outro. No fim, os dois estavam no papel e a conta, no vermelho.
Vocês somaram três vezes, com três resultados. Na quarta, já ninguém estava somando.
{n} disse que faz a parte [dele|dela]. Você disse o mesmo. O mês não concordou com nenhum dos dois.
A conversa sobre dinheiro virou conversa sobre quem se esforça mais. Ninguém ganhou.
{n} largou a caneta e saiu da cozinha. As contas ficaram na mesa.
Os dois tinham razão em alguma coisa, e nenhum quis ouvir qual.
@propor_poliamor
/^\\{n\\} disse que não — não é o que quer para vocês\\./
{n} ouviu até o fim e disse que não. Quer uma relação de dois.
"Isso não é para mim", disse {n}, sem gritar e sem deixar dúvida.
{n} pediu um dia para pensar. No outro, respondeu que não.
{n} quis saber se já existia alguém. Depois disse que não aceita.
{n} disse que não, e que preferia que você não perguntasse de novo tão cedo.
@propor_acordo_aberto
/^\\{n\\} disse não — e passou uns dias perguntando o que faltava\\./
{n} disse que não. Na mesma noite, quis saber se você estava infeliz.
"Não quero dividir você", disse {n}. O assunto ficou por ali.
{n} achou que era brincadeira. Quando viu que não era, a resposta foi não.
/^\\{n\\} pensou, perguntou muito — e topou, com regras ditas em voz alta\\./
{n} topou. As regras foram para o papel, e o papel ficou na gaveta dos dois.
{n} aceitou tentar, com uma condição: contar sempre antes, nunca depois.
Vocês conversaram três noites. Na terceira, {n} disse que sim, com limites claros.
@falar_futuro
/^Uma conversa comprida sobre o que cada um quer da vida\\./
Você perguntou a {n} onde [ele|ela] se vê daqui a dez anos.
A conversa foi parar nos planos que cada um ainda não contou a ninguém.
Vocês falaram do que ainda querem fazer, sem a parte do "mas".
{n} fez a lista do que quer da vida. Você fez a sua. Duas coisas batiam.
Falaram do que mudariam se desse para começar agora.
{n} disse que anda pensando no que vem depois.
@futuro
/^\\{n\\} falou mais do que você esperava: tem planos, medo e uma lista de cursos no celular\\./
{n} disse que ainda não sabe o que quer, mas já sabe três coisas que não quer.
{n} perguntou o que você queria ser nessa idade. Ouviu a resposta com atenção.
{n} mudou de ideia duas vezes durante a conversa e pediu para você não contar a ninguém.
{n} quer sair de casa um dia, "mas não já". Os dois ficaram aliviados com a segunda parte.
{n} tem medo de escolher errado. Você contou de uma escolha errada sua que deu certo depois.
{n} disse que quer trabalhar com alguma coisa que não canse de fazer.
{n} respondeu "sei lá" quatro vezes. Na quinta pergunta, falou meia hora.
{n} quis saber quanto custa morar [sozinho|sozinha]. O número encerrou o assunto por um tempo.
@aprofundar
/^Você falou de uma coisa que não costuma falar\\. .*?entraram\\./
{n} contou um medo antigo. Você contou o seu. Nenhum dos dois riu.
A conversa passou do trabalho e chegou na infância. {n} disse que fazia tempo que não falava assim.
Você perguntou "e você, como está de verdade?". {n} respondeu de verdade.
{n} falou de um arrependimento. Você não deu conselho, e foi isso que [ele|ela] agradeceu.
Ficaram conversando depois que todo mundo foi embora. Agora você conhece {n} um pouco mais.
Você admitiu uma coisa que vinha escondendo. {n} disse que já desconfiava e que estava tudo bem.
{n} contou a versão inteira de uma história que você só conhecia pela metade.
Falaram de quem já perderam. No fim, {n} apertou seu ombro.
/^\\{n\\} ouviu, mas a conversa não passou da superfície\\. Talvez ainda não seja a hora\\./
{n} respondeu com educação e voltou para o assunto de antes.
Você tentou ir mais fundo; {n} fez uma piada. Fica para outro dia.
{n} disse "é complicado" e olhou a hora. Você não insistiu.
{n} ouviu a sua parte, mas não contou a [dele|dela].
@escola
/^A professora disse que \\{n\\} vai bem, sem sustos\\./
Notas boas, nenhuma reclamação. {n} esperou no corredor tentando ler a sua cara.
A professora mostrou os cadernos de {n}: em dia e quase sem rasura.
"Pode ficar <tranquilo|tranquila>", disse a professora. {n} está acompanhando a turma.
{n} vai bem. A professora só pediu que [ele|ela] levante mais a mão.
/^A professora elogiou \\{n\\}: presta atenção, ajuda os colegas\\./
A professora contou que {n} explicou a matéria a um colega, e o colega entendeu.
A professora leu em voz alta um trabalho de {n}. Você pediu uma cópia.
{n} foi [citado|citada] como exemplo na reunião. Em casa, fingiu que não ligava.
A professora disse que dá gosto ter {n} na sala.
/^Nada de novo na reunião: \\{n\\} vai indo\\./
{n} passa raspando em uma matéria e bem nas outras. Igual ao mês passado.
A reunião foi sobre a festa da escola. De {n}, falaram um minuto: tudo normal.
A professora disse que {n} pode mais. Disse o mesmo de quase todos.
Você saiu da reunião com um bilhete e nenhuma surpresa sobre {n}.
@aniversario
/^Bolo, brigadeiro, a turma da escola e um parabéns desafinado\\..*$/
A casa encheu de criança. {n} abriu os presentes no chão e não deixou ninguém ajudar.
{n} soprou a vela antes de acabar a música. Cantaram de novo.
Sobrou bolo para três dias. {n} comeu no café da manhã de todos.
{n} pediu a mesma festa para o ano que vem, com as mesmas pessoas.
Teve choro por causa de um balão e risada logo depois. {n} disse que foi a melhor festa.
/^A festa foi no quintal, com pula-pula alugado\\..*$/
Choveu na hora do parabéns. A festa inteira coube na sala, com {n} no meio.
{n} correu a tarde toda e dormiu de sapato.
Os adultos conversaram na cozinha; as crianças de {n} tomaram conta do resto.
{n} escolheu o sabor do bolo, a cor da toalha e quem apagava a luz.
/^\\S+ assoprou as velas devagar, olhando cada um\\. Ninguém esqueceu daquele almoço\\./
{n} disse que não queria festa. Sentou na cabeceira e ficou até o último convidado sair.
Um almoço simples pelo aniversário de {n}. [Ele|Ela] repetiu a sobremesa e o discurso.
{n} ganhou uma camisa e um porta-retratos. Vestiu uma e já pendurou o outro.
Cantaram parabéns para {n} com uma vela só, para não assustar.
@feriado_juntos
/^O feriado inteiro com \\{n\\}: a mesa cheia, a conversa de sempre, a sesta depois do almoço\\./
{n} chegou cedo e foi direto para a cozinha. Almoçaram às três da tarde.
O feriado com {n} teve baralho, café e uma discussão sobre quem roubou no jogo.
Choveu o feriado todo. Você e {n} viram fotografias antigas e erraram metade dos nomes.
Era para {n} ficar só no almoço. Ficou para o jantar.
{n} levou a sobremesa, e não sobrou nem para o café.
Vocês passaram o feriado sem plano nenhum. {n} disse que era isso que queria.
Sobrou comida para a semana. {n} foi embora com três potes.
{n} contou uma história que a família já conhece. Riram na hora certa assim mesmo.
O feriado foi na varanda, com {n} e as cadeiras puxadas para a sombra.
Você e {n} lavaram a louça juntos e conversaram mais ali do que na mesa.
Faltou luz no meio do feriado. {n} achou as velas, e a conversa melhorou.
{n} dormiu no sofá com a televisão ligada e acordou quando desligaram.
@desmarcar
/^"De novo\\?" \\{n\\} não disse mais nada\\. .*?imprevisto\\./
{n} respondeu "tá". Só isso.
{n} já nem perguntou o motivo.
"Eu nem tinha me arrumado", disse {n}. Dava para ver que tinha.
{n} disse que da próxima vez espera você confirmar no dia.
Você desmarcou outra vez. {n} foi [sozinho|sozinha].
{n} lembrou, uma por uma, as vezes em que você faltou.
{n} não reclamou. Parou de sugerir datas.
/^Você desmarcou em cima da hora\\. \\{n\\} disse que tudo bem — do jeito que se diz quando não está\\./
{n} já estava a caminho quando você avisou. Deu meia-volta.
Você avisou tarde. {n} disse que entendia e desligou logo.
{n} perguntou se tinha acontecido alguma coisa. Não tinha.
{n} tinha separado o dia para vocês. Você soube disso depois.
@organizar_encontro
/^Você, .*?: uma noite longa, as histórias de sempre, uma nova para a coleção\\./
Você juntou a turma. {n} foi das últimas pessoas a ir embora.
Deu trabalho achar uma data, mas todo mundo veio. Já marcaram a próxima.
A turma falou ao mesmo tempo a noite inteira. {n} perdeu a voz.
Alguém levou uma fotografia antiga. Passou de mão em mão até {n} esconder.
Era para ser um jantar rápido. De madrugada, ainda tinha gente na cozinha.
Metade trouxe comida, metade trouxe assunto. {n} trouxe os dois.
A turma reunida contou de novo a história da viagem. Cada um lembra de um jeito.
/^Juntou o que deu: você e \\{n\\}, e a promessa de chamar mais gente da próxima vez\\./
Você chamou cinco. Veio {n}. A noite foi boa assim mesmo.
Ninguém mais podia. Você e {n} dividiram a comida que era para seis.
Um a um, foram avisando que não vinham. {n} apareceu na hora marcada.
@intimidar
/^\\{n\\} passou a evitar o seu corredor\\..*$/
{n} entregou o lugar na fila sem você pedir. Quem viu olhou para o chão.
{n} parou de responder na sala quando você está perto.
Riram com você. {n} saiu mais cedo naquele dia.
Você viu medo na cara de {n}. Fez de conta que não viu.
{n} mudou de lugar na sala. Todo mundo sabe por quê.
/^Alguém contou\\. A coordenação chamou a sua família.*$/
{n} contou em casa. No dia seguinte, a sua família estava na sala da direção.
Um professor viu tudo. Você ficou sem recreio e com uma conversa marcada em casa.
Veio advertência por escrito. Em casa, perguntaram o que {n} tinha feito a você. Nada.
@medico
/^O médico trocou um remédio\\..*$/
A pressão de {n} estava boa. [Ele|Ela] repetiu isso para todo mundo na saída.
O médico pediu exames. {n} guardou o papel no bolso e disse que depois via; você marcou na hora.
{n} disse ao médico que não sentia nada. Você contou o resto.
O médico mandou {n} andar todo dia. Vocês voltaram a pé.
/^Sala de espera, senha, uma hora de atraso\\..*$/
{n} levou um bolo para a recepcionista. Foram atendidos no horário.
Chamaram o nome de {n} errado. [Ele|Ela] só levantou na terceira vez, de propósito.
A espera foi longa. {n} dormiu no seu ombro.
Você preencheu a ficha; {n} corrigiu a idade para menos.
@dividir_financas
/^Uma conta só para a casa\\..*$/
Você e {n} juntaram o dinheiro. O que entra é dos dois, e o que falta também.
Agora é tudo num lugar só. {n} fez uma tabela; você prometeu olhar.
Vocês decidiram juntar as contas. A primeira discussão foi sobre o que é supérfluo.
{n} pôs o salário na conta da casa, e você também. Ficou mais simples de pagar e mais difícil de esconder.
/^Cada um com a sua conta de novo\\..*$/
Vocês separaram o dinheiro. As despesas da casa ficam meio a meio.
{n} concordou em separar as contas. Demorou um pouco para responder.
Cada um voltou a cuidar do seu. {n} brincou que agora vai cobrar o café.
@intimidade
/^A casa quieta, a porta trancada, e ninguém com pressa\\./
Fecharam a porta mais cedo. O resto do mundo ficou para amanhã.
Começou com um beijo na cozinha. O jantar esfriou.
A noite foi de vocês dois. De manhã, ninguém queria levantar.
Uma noite devagar, como fazia tempo que não era.
{n} apagou a luz e puxou você pela mão.
/^Uma noite que lembrou o começo\\./
Uma noite boa, com riso no meio.
Vocês se procuraram no mesmo instante.
Depois, ficaram conversando no escuro até tarde.
Dormiram abraçados, o que já não era costume.
@intimidade_sem_protecao
/^A casa quieta, a porta trancada, e ninguém com pressa\\./
Fecharam a porta mais cedo. O resto do mundo ficou para amanhã.
Começou com um beijo na cozinha. O jantar esfriou.
A noite foi de vocês dois. De manhã, ninguém queria levantar.
{n} apagou a luz e puxou você pela mão.
/^Uma noite que lembrou o começo\\./
Uma noite boa, com riso no meio.
Vocês se procuraram no mesmo instante.
Depois, ficaram conversando no escuro até tarde.
Dormiram abraçados, o que já não era costume.
@passear
/^\\{n\\} caçou o barbante.*$/
{n} atacou o seu cadarço e se deu por satisfeito.
{n} trouxe um brinquedo e largou no seu pé. Depois foi embora.
{n} deixou você fazer carinho por cinco minutos. O sexto custou um arranhão.
{n} ficou na janela ao seu lado, olhando a rua.
/^\\{n\\} fingiu desinteresse.*$/
{n} seguiu você pela casa o dia inteiro, sempre a dois metros.
{n} se escondeu atrás da cortina, com o rabo de fora.
{n} deitou em cima do que você estava lendo.
{n} pediu colo miando e saiu assim que conseguiu.
@pedir_conselho
/^\\{n\\} ouviu tudo antes de falar\\. O conselho não resolveu nada sozinho — mas a decisão ficou mais clara\\./
{n} respondeu com outra pergunta. Era a pergunta certa.
{n} contou o que fez quando passou por coisa parecida. Você tirou dali o que servia.
"O que você diria se fosse comigo?", perguntou {n}. Você já sabia a resposta.
{n} pediu um dia para pensar e voltou com uma opinião honesta.
{n} listou os prós e os contras. Você reparou em qual lista falou mais alto.
{n} disse para você dormir antes de decidir. Funcionou.
{n} não escolheu por você, mas mostrou o que você estava evitando olhar.
/^\\{n\\} deu um conselho que você não vai seguir\\. Mas falar ajudou\\./
{n} disse o que faria. Você faria o contrário, e agora sabe disso.
{n} respondeu rápido demais. Você agradeceu e continuou pensando.
O conselho de {n} servia para {n}. Para você, não muito.
{n} achou tudo simples. Não é, mas foi bom ouvir alguém achar.
@brincar
/^Uma tarde de massinha, tinta e bagunça na mesa da cozinha\\./
{n} fez um retrato seu com três braços. Está na geladeira.
Vocês montaram uma cabana com lençóis. {n} pediu para jantar lá dentro.
{n} inventou um jogo e mudou as regras quando ia perder.
/^Bola no quintal com \\{n\\}.*$/
{n} fez um gol entre dois chinelos e comemorou como final.
Vocês jogaram até a bola cair no vizinho.
{n} quis ficar no gol. Depois quis apitar.
/^Esconde-esconde até escurecer\\..*$/
{n} se escondeu tão bem que ficou com medo de ninguém achar.
Você contou até cem. {n} gritou "já" de dentro do armário.
Brincaram de estátua. {n} riu primeiro todas as vezes.
@ler
/^A mesma história de novo.*$/
{n} já sabe a história de cor e conta o final antes da hora.
{n} quis saber o que acontece com os personagens depois do fim. Vocês inventaram.
/^\\{n\\} começou a ler uma página e você a outra\\./
{n} leu uma placa inteira na rua, sem ajuda, e olhou para ver se você tinha visto.
Você leu fazendo as vozes. {n} pediu que o lobo falasse mais grosso.
/^\\{n\\} escolheu o livro\\..*$/
Um capítulo por noite. {n} negociou mais dois.
{n} dormiu na página dez. Você leu até a vinte, só para saber.
@estudos
/^\\{n\\} entendeu frações com uma pizza desenhada no caderno\\./
{n} explicou a matéria de volta para você. Acertou quase tudo.
Você ensinou de um jeito, a escola ensina de outro. {n} escolheu o da escola.
/^Uma hora de dever na mesa da cozinha\\./
{n} terminou o dever e guardou o caderno sem você mandar.
{n} apagou a mesma conta quatro vezes. Na quinta, ficou certa.
/^Tabuada, redação e uma briga.*$/
{n} jurou que nunca vai usar aquilo na vida. Fez assim mesmo.
Foi difícil, com um lanche no meio. {n} terminou antes das nove.
@incentivar
/^\\{n\\} mostrou o que aprendeu\\..*$/
{n} repetiu três vezes, até sair como queria. Você aplaudiu as três.
{n} pediu a sua opinião sincera. Você deu, com cuidado.
/^Você foi ver \\{n\\} e sentou na primeira fila\\./
{n} procurou você na plateia antes de começar. Achou.
{n} errou uma vez, olhou para você e continuou.
@aproximar
/^\\{n\\} agradeceu e disse que não ia dar\\..*$/
{n} disse que anda sem tempo. Não sugeriu outro dia.
{n} respondeu com simpatia e um "vamos ver".
Você chamou. {n} já tinha compromisso, e não disse qual.
/^\\{n\\} veio — e ficou mais do que o combinado\\./
{n} disse que ficaria uma hora. Ficou três.
{n} chegou sem jeito e saiu contando piada.
/^Deu certo: \\{n\\} parecia estar esperando alguém chamar\\./
"Achei que você nunca ia chamar", disse {n}.
{n} aceitou e já quis saber quando seria a próxima.
/^\\{n\\} topou na hora\\. A conversa foi longe do assunto de sempre\\./
{n} aceitou, e vocês descobriram um gosto em comum.
Pela primeira vez, você e {n} conversaram de verdade.
/^\\{n\\} foi simpátic[oa], mas estava com a cabeça em outro lugar\\..*$/
{n} respondeu tudo com um sorriso e nenhuma pergunta.
A conversa com {n} durou o tempo do café.
@ligar
/^Uma troca de mensagens que foi da piada antiga à notícia nova\\./
Era para perguntar uma coisa só. Quando viram, tinha passado uma hora.
{n} deu três notícias, duas boas.
Vocês combinaram de se ver. Dessa vez, com dia e hora.
/^\\{n\\} mandou áudio de volta\\. Longo\\./
{n} contou a semana inteira, com pausa para suspirar.
{n} demorou a responder e pediu desculpa com uma história.
{n} disse que estava justamente pensando em você.
/^\\{n\\} atendeu no segundo toque\\. Falaram quarenta minutos\\./
{n} atendeu cozinhando. Você ouviu a panela e a história ao mesmo tempo.
A ligação caiu duas vezes, e as duas vezes {n} ligou de volta.
{n} reconheceu a sua voz antes do nome.
@carinho
/^No dia seguinte, \\{n\\} respondeu com outro carinho.*$/
Você deixou pronto o que {n} gosta de comer. [Ele|Ela] percebeu antes de abrir a porta.
Você segurou a mão de {n} no meio da rua, como antigamente.
/^Um bilhete no espelho do banheiro\\. \\{n\\} guardou\\./
Você pôs um bilhete no bolso de {n}. [Ele|Ela] achou no trabalho.
/^Um abraço demorado na cozinha, sem motivo\\./
{n} encostou a cabeça no seu ombro e ficou.
@visitar
/^Rodoviária, estrada, e \\{n\\} esperando no portão\\. Valeu cada hora\\./
{n} viu você de longe e veio pelo meio da rua.
Você chegou <cansado|cansada>; {n} já tinha feito café.
/^Um fim de semana na casa de \\{n\\}, dormindo no sofá e conversando até tarde\\./
{n} cedeu a cama e não aceitou discussão.
Você foi por dois dias e quase perdeu a hora de voltar.
/^\\{n\\} mostrou a cidade como se fosse del[ea]\\./
{n} levou você aos três lugares de que mais gosta. O melhor era uma padaria.
{n} apresentou você a meia rua.
@compartilhar_segredo
/^\\{n\\} ouviu sem interromper e prometeu guardar\\..*$/
Você contou baixo, mesmo sem ninguém por perto. {n} só fez que sim com a cabeça.
{n} ouviu, ficou em silêncio e contou um segredo de volta.
"Isso morre comigo", disse {n}. Você acreditou.
{n} perguntou desde quando você carregava aquilo <sozinho|sozinha>.
@afastar
/^Você deixou de procurar \\{n\\}\\. Não houve briga; houve silêncio\\./
Você parou de responder a {n}. Um dia, [ele|ela] parou de escrever.
{n} convidou mais uma vez. Você não foi, e não houve outra.
Os encontros com {n} foram ficando para depois, até não ficarem mais.
@reaproximar
/^\\{n\\} respondeu com educação\\. Vai levar tempo\\./
{n} aceitou conversar, mas de pé.
{n} disse que está bem e não perguntou de você. É um começo.
/^\\{n\\} respondeu na hora\\. Parecia estar esperando isso\\./
"Eu ia te procurar esta semana", disse {n}. Talvez fosse verdade.
{n} abriu a porta e deu passagem antes de você falar.
@prometer
/^\\{n\\} sorriu, meio sem acreditar\\./
{n} mandou você repetir, olhando nos olhos.
{n} disse que vai cobrar.
@criticar
/^Você disse o que achava, sem rodeio\\./
Você falou tudo de uma vez.
Você começou com calma e terminou sem ela.
Fazia tempo que você queria dizer aquilo. Disse.
Você escolheu as palavras, mas o recado era duro.
Você apontou o que incomoda, com exemplo e data.
@comemorar
/Um bolo pequeno, uma foto torta, e a sensação de que foi ontem\\./
Vocês voltaram ao lugar do começo. Fechou; virou outra coisa. Riram.
{n} lembrou a data primeiro e fez questão de dizer.
Jantaram em casa, com a toalha boa.
Cada um contou a sua versão de como tudo começou.
@futuro_casal
/^Falaram de onde querem estar daqui a dez anos\\./
Vocês imaginaram a casa onde querem envelhecer. Discordaram da varanda.
{n} quer viajar; você quer um quintal. Combinaram de tentar os dois.
Fizeram uma lista de planos e puseram data em um.
@acao
/^Processo de adoção iniciado\\.$/
Os papéis da adoção foram entregues. Agora vêm as visitas e a espera.
O processo de adoção começou: entrevista, documentos, paciência.
/^A caneta falhou na primeira tentativa\\. Na segunda, foi\\.$/
Você leu a última página duas vezes e assinou. O dirigente apertou a sua mão antes de a tinta secar.
Seu nome, por extenso, na linha de baixo. Você assinou devagar para não tremer.
Quem foi com você tirou uma fotografia na hora da assinatura. Você saiu de olho fechado.
Você ensaiou uma frase bonita para a hora de assinar. Só saiu "obrigado".
Leram o contrato em voz alta. Você só ouviu o salário e a data do primeiro treino.
A sala era pequena, com troféus empoeirados na estante. Foi ali que você virou profissional.
Você assinou três vias. Na terceira, a assinatura já parecia de outra pessoa.
Alguém da sua família chorou antes de você acabar de assinar.
Deram uma camisa nova para a fotografia. Era dois números maior.
Você assinou e perguntou a que horas era o treino. Riram; era cedo.
/^Mudança feita\\.$/
As caixas entraram. Falta descobrir em qual delas estão os pratos.
Chave na mão, móveis no lugar errado. A casa é essa agora.
A mudança coube em uma viagem e meia.
Primeira noite na casa nova: colchão no chão e lâmpada sem lustre.
/^De volta à casa da família\\.$/
Você voltou para a casa da família. O quarto encolheu, ou você cresceu.
Puseram mais um prato na mesa, sem perguntar por quanto tempo.
Você voltou com menos caixas do que levou. Ajudaram a carregar.
/^Quitado\\.$/
Última parcela paga. Você guardou o recibo.
Dívida encerrada. O mês que vem já começa mais leve.
Pago até o fim. O nome saiu da lista de quem deve.
/^Curso abandonado\\.$/
Você deixou o curso. O material ficou na estante.
Você não voltou às aulas. A vaga ficou para outra pessoa.
/^De volta ao curso\\.$/
Matrícula reaberta. A turma é outra, a cadeira é a mesma.
Você voltou às aulas e sentou perto da porta.
/^Matrícula trancada\\. Dá para voltar depois\\.$/
Curso trancado. A vaga espera um tempo por você.
/^Vaga recusada\\.$/
Você disse que não à vaga. Chamaram o próximo da lista.
/^Você está sem emprego agora\\.$/
Você entregou o crachá. Amanhã não tem despertador.
Você saiu do emprego. A mesa foi esvaziada em dez minutos.
Pediu as contas. Agora a semana é toda sua, e o fim do mês também.
Você se despediu de dois ou três colegas e foi embora pela porta da frente.
/^Você voltou a procurar trabalho\\.$/
Currículo atualizado. A procura recomeça.
Você avisou os conhecidos de que está à procura.
/^Hora de voltar\\.$/
A pausa acabou. É hora de procurar trabalho de novo.
/^Aposentadoria concedida\\.$/
Saiu a aposentadoria. Você releu a carta duas vezes.
<Aposentado|Aposentada>. Na segunda-feira, você acordou no horário de sempre.
/^Horas extras combinadas para este ano: mais dinheiro, mais cansaço\\.$/
Você vai ficar até mais tarde este ano. O salário sobe; o sono desce.
Hora extra acertada com a chefia. O jantar vai ficar para mais tarde.
/^Sem horas extras este ano: menos dinheiro, mais noite livre\\.$/
Este ano você sai no horário. Entra menos dinheiro e sobra a noite.
/^Você deixou essa passar\\.$/
Você disse que não. A oportunidade foi para outra pessoa.
Desta vez, não. Pode ser que apareça outra.
Você agradeceu e recusou.
/^Acordo fechado: parcelas fixas, juros menores, nome limpo\\.$/
Dívida renegociada: a parcela agora cabe no mês, e o nome sai da lista.
/^Plano de saúde contratado\\.$/
Plano de saúde ativo. A carteirinha já vale.
Você contratou o plano. Leu as letras pequenas, quase todas.
/^Plano de saúde cancelado\\.$/
Você cancelou o plano de saúde. A mensalidade para de vir.
/^Padrão de vida ajustado\\.$/
Os gastos da casa mudaram a partir de agora.
O dia a dia vai ter outro preço.
/^(.+) entrou na sua semana \\((.+)\\)\\.$/
$1 agora tem lugar na sua semana ($2).
Você abriu espaço na semana: $1 ($2).
$1 começou ($2). A primeira vez foi só para conhecer.
A semana ganhou um compromisso novo: $1 ($2).
/^(.+) saiu da sua semana\\.$/
Você parou com esta atividade: $1. O horário ficou livre.
$1 ficou para trás. A semana respira.
Não tem mais $1 na agenda.
/^Casa nova: (.+)\\.$/
A chave girou na primeira tentativa. Casa nova: $1.
Endereço novo: $1.
Mudança feita. Agora você mora aqui: $1.
/^Mudança para (.+) feita\\.$/
Você já está em $1. As ruas ainda não têm nome para você.
Chegou a $1 com as caixas e um mapa.
$1 é a sua cidade agora.
/^Agora é (.+)\\.$/
Primeiro dia: $1. Mostraram onde fica o café.
Está feito: $1 é a sua profissão agora.
`;
