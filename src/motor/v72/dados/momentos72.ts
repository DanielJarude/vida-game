/**
 * VIDA 72 · entrar na vida da pessoa: o que ela está vivendo e o que você faz com isso. O formato: `v72/roteiro72`.
 * `$` custo de base, `#` o que muda de verdade na vida dela, `>` o que aconteceu um ano depois.
 */
export const MOMENTOS72 = `
## divida | A dívida [dele|dela] | divida e+18 p+18 | {n} paga uma conta com a outra e não dorme direito.
1 apoiar | Pagar uma parte grande | Sai do seu dinheiro. A dívida acaba.
$ 6000
# paga
= Eu vou devolver. Não sei quando, mas vou.
* Você pagou a dívida [dele|dela] quando apertou. | Apareceu com um envelope. Faltava muito, mas era o começo da devolução.
> Um ano sem dever a ninguém. {n} voltou a dormir a noite inteira.
1 ouvir | Sentar e fazer as contas juntos | Leva um domingo.
= Escrito assim, dá para olhar.
~ Cortaram duas coisas e renegociaram uma.
* Você passou um domingo nas contas [dele|dela]. | Agora faz as contas todo mês, no mesmo caderno. Mostra a você, com orgulho do caderno.
> A dívida ainda existe, menor e com data para acabar.
1 limite | Dizer que não pode ajudar com dinheiro | Pode esfriar as coisas, ou limpar.
=s Eu nem ia pedir.
= Obrigad[o|a] por dizer logo.
> {n} se virou sozinh[o|a]. Demorou mais. Vocês não falaram do assunto.

## irmaoaperto | O aperto que [ele|ela] não conta | pobre rica e+20 p+21 | {n} vive contando moeda, e você, não. Os dois sabem.
1 apoiar | Pagar um curso para [ele|ela] mudar de trabalho | Sai do seu bolso. O estudo é [dele|dela].
$ 9000
# curso
= Dinheiro eu não aceitava. Curso, sim, porque o esforço vai ser meu.
* Você pagou o curso, e [ele|ela] fez o resto. | Pendurou o certificado. No canto, escreveu o seu nome a lápis.
> {n} terminou o curso e trocou de trabalho. O salário é outro. A cara também.
1 abrir | Falar com um conhecido que contrata | Não custa nada. O teste é [dele|dela].
# emprego
= Só a apresentação. Se eu não servir, ele me dispensa. Promete.
* Você apresentou [ele|ela] a quem contratava. | Passou o nome de outra pessoa para a mesma vaga, anos depois. "Alguém fez isso por mim."
> {n} passou no período de experiência. Continua no trabalho novo.
1 ouvir | Perguntar como [ele|ela] está, sem oferecer nada | Às vezes é a porta certa.
= Apertad[o|a]. Você é a primeira pessoa que pergunta em vez de já dar conselho.
* Você perguntou antes de oferecer. | Contou de um problema de dinheiro no começo, e não no fim.
> {n} segue contando moeda, mas agora conta a você também.

## desempregado | Sem trabalho | desempregado e+16 p+18 | {n} sai cedo para procurar emprego e volta antes do almoço.
1 apoiar | Refazer o currículo [dele|dela] | Uma noite de trabalho.
= Isso tudo sou eu? Lido assim, eu me contratava.
* Você escreveu o currículo [dele|dela]. | Achou o currículo antigo e riu. Guardou por causa da letra.
> {n} foi chamad[o|a] para mais entrevistas do que no ano anterior.
1 abrir | Falar bem [dele|dela] a quem contrata | O seu nome vai junto.
# emprego
= Agora eu não posso fazer feio.
* O seu nome abriu a porta do emprego [dele|dela]. | Chegou cedo todos os dias do primeiro ano, por causa do seu nome. Contou só agora.
> {n} ficou no emprego. Diz que ainda acorda antes do relógio.
1 apoiar | Ajudar nas despesas por uns meses | Sai do seu dinheiro.
$ 3000
# mesada
= Vou anotar cada centavo.
* Você segurou as despesas [dele|dela] por uns meses. | O caderno dos centavos existe. {n} mostrou a última linha: "quitado com um jantar".
> Passou o pior. {n} anotou tudo num caderno.

## abrirnegocio | A ideia [dele|dela] | meta:negocio p+20 e+18 !negocio | {n} tem um plano, um nome e nenhum cliente.
1 apoiar | Entrar com um dinheiro para começar | Sem virar <sócio|sócia>. Pode não voltar.
$ 12000
# negocio
= Vou pôr uma foto sua na parede. Pequena, para você não ficar metid<o|a>.
* Você pôs o primeiro dinheiro no negócio [dele|dela]. | Tem uma foto sua na parede do negócio. Pequena, como prometido.
> O negócio passou do primeiro ano. É pequeno, abre cedo e tem freguês de nome.
1 franco | Fazer as perguntas difíceis | Aluguel, preço, inverno.
= Está bem. Eu odeio essas perguntas. Repete a do inverno.
* Você fez as perguntas difíceis antes de [ele|ela] abrir. | Adiou, refez a conta e agradeceu a pergunta do inverno.
> {n} refez o plano. Ainda não abriu. Dormiu melhor.
1 brincar | Ser cliente número um | Um pouco de dinheiro e muita paciência.
$ 200
= Você é obrigad<o|a> a gostar.
~ Não estava bom. Você disse. Melhorou.
* Você foi cliente número um, e reclamou com carinho. | Dá desconto a quem reclama direito. Diz que a regra tem o seu nome.
> {n} melhorou o que você reclamou. Vende para os vizinhos.

## negocioaperto | O negócio e o cansaço | negocio p+22 e+18 | {n} abre, fecha, limpa e atende. O cliente acha que são três pessoas.
1 apoiar | Ficar no balcão num sábado | Um sábado seu.
= Você sorri demais. Vão pedir desconto.
~ Pediram. Você deu. {n} fingiu que não viu.
* Você ficou no balcão num sábado. | Os clientes ainda perguntam por aquela pessoa do sábado que dava desconto.
> {n} contratou uma ajuda para os sábados.
1 franco | Dizer que [ele|ela] está sumindo | Pode não gostar de ouvir.
=s Estou trabalhando.
= Eu sei. Hoje eu esqueci o nome do meu vizinho.
* Você disse que [ele|ela] estava sumindo atrás do balcão. | Fechou às segundas. Na placa: "segunda é da vida".
> O negócio fecha às segundas. A primeira segunda foi com você.
1 ouvir | Levar comida e não falar de trabalho | Uma marmita e meia hora.
= Só meia hora, hein? Está bem. Uma hora.
> {n} ainda trabalha demais. Mas almoça.

## carreira | A vaga [dele|dela] | meta:carreira trabalha p+20 e+16 | {n} quer subir no trabalho de {oficio}. Falta alguém dizer que dá.
1 apoiar | Treinar a conversa com o chefe | Você faz o chefe.
= Você é um chefe horrível. Perfeito.
* Você fez o papel do chefe num ensaio. | Na conversa de verdade, chamou o chefe pelo seu nome. Deu certo assim mesmo.
> {n} pediu a vaga com todas as letras. Está sendo levad[o|a] a sério.
1 franco | Dizer o que [ele|ela] faz melhor do que os outros | Uma lista curta e verdadeira.
= Fala de novo a segunda.
* Você disse o que [ele|ela] faz melhor que os outros. | Repetiu a sua segunda frase numa reunião, como se fosse conhecida.
> {n} parou de pedir desculpas antes de falar.
1 cobrar | Perguntar o que vai custar em casa | Pode azedar o entusiasmo.
=s Todo mundo pergunta isso para mim. Ninguém pergunta para os outros.
= Vai custar tempo com a família. Eu penso nisso toda noite.
> {n} pôs hora para voltar para casa. Cumpre quase sempre.

## estudar | Voltar a estudar | meta:estudar p+16 e+16 | {n} abre o livro na mesa da cozinha quando a casa dorme.
1 apoiar | Pagar o material | Não resolve tudo. Resolve a mesa.
$ 700
= Livro novo! Eu só estudei em livro usado a vida toda.
* Você pagou os livros [dele|dela]. | Passou os livros adiante, com uma dedicatória para quem viesse depois. O seu nome está lá.
> {n} passou de ano. Os livros têm marca de café em todas as páginas.
1 abrir | Tomar a lição | Você pergunta, [ele|ela] responde.
= Pergunta de trás para a frente, que de frente eu já decorei.
~ No fim, você também sabia a matéria.
* Você tomou a lição [dele|dela]. | Tomou a lição de outra pessoa do mesmo jeito: de trás para a frente.
> {n} tirou a melhor nota da turma em uma matéria. Só uma. Mas falou dela por meses.
1 franco | Perguntar se é isso mesmo que [ele|ela] quer | Pergunta séria.
= Ninguém tinha perguntado. É. Eu acho que é.
> {n} continua. Agora sem dizer que é "só para ver".

## mudar | [Ele|Ela] quer ir embora | meta:mudar p+18 e+16 | {n} olha o mapa como quem olha o relógio.
1 apoiar | Dizer que vá, e que vai visitar | Você perde um pouco. [Ele|Ela] ganha.
= Você disse isso sem fazer cara. Obrigad[o|a].
* Você disse que fosse. | Conta que, na dúvida, lembrou que você não tinha feito cara.
> {n} fez uma viagem para conhecer o lugar antes de decidir. Mandou uma pedrinha para você.
1 abrir | Dizer que preferia que ficasse | É verdade, e pesa.
= Eu queria que alguém dissesse. Não sei o que faço com isso agora.
* Você pediu que [ele|ela] ficasse. | Ainda pensa no pedido que você fez. Diz que é a melhor coisa que já pesou.
> {n} ficou mais um ano. Diz que não foi só por você.
1 ouvir | Perguntar do que [ele|ela] quer fugir | A pergunta que ninguém fez.
=s De perguntas.
= Dos domingos. Aqui eu passo o domingo inteiro sem falar com ninguém.
* Você perguntou do que [ele|ela] queria fugir. | Mudou o domingo antes de mudar de cidade. Funcionou por enquanto.
> {n} arrumou um lugar para ir aos domingos.

## familia | [Ele|Ela] quer uma família | meta:familia solteiro p+22 e+18 | {n} segura o bebê dos outros um pouco mais do que precisa.
1 apoiar | Dizer que [ele|ela] seria [bom|boa] nisso | Com todas as letras.
= Você acha mesmo? Diz por quê. Devagar.
* Você disse que [ele|ela] seria [bom|boa] em ter uma família. | Repete a sua frase quando perde a coragem.
> {n} parou de dizer que era "coisa que passa".
1 brincar | Apresentar uma pessoa que você conhece | Pode dar em nada. Pode dar em jantar.
= Se for igual à última que me apresentaram, eu vou embora.
~ Não era. Era alguém de riso muito alto.
* Você apresentou [ele|ela] a alguém de riso alto. | O riso alto virou só amizade. Continua alto.
> Foram três jantares e uma amizade. {n} culpa e agradece você.
1 ouvir | Ouvir sem dar solução | Difícil. Vale.
= Você não disse "a hora chega". Obrigad[o|a].
> {n} fala do assunto com você, e com mais ninguém.

## separacao | A casa pela metade | separado p+18 e+16 | {n} ainda põe dois pratos e tira um.
1 apoiar | Passar uns dias com [ele|ela] | Você leva a escova de dentes.
# visita
= Não precisa falar. Mas pode fazer barulho.
* Você passou uns dias na casa vazia [dele|dela]. | Lembra dos barulhos que você fez naquela semana. Diz que foi o que segurou.
> A casa [dele|dela] tem um prato só na mesa, e isso já não dói.
1 ouvir | Ouvir a história inteira, pela quarta vez | Cada vez muda uma coisa.
= Hoje eu contei também a minha parte da culpa, reparou?
* Você ouviu a mesma história quatro vezes. | Conta a separação em duas frases. "A versão longa só {eu} conhece."
> {n} parou de contar a história. Ela acabou.
1 franco | Dizer que [ele|ela] também errou | Arriscado.
=s Hoje, não.
= Eu sei. Eu estava esperando alguém de quem eu gosto dizer.
> {n} mandou um pedido de desculpas curto para quem saiu. Recebeu outro.

## luto | O que falta na casa | viuvo p+50 e+16 | {n} fala no plural e se corrige no meio.
1 apoiar | Ajudar a mexer no armário | Quando [ele|ela] quiser. Hoje quis.
= Esta blusa, não. Esta pode. Esta, não.
~ Foram três blusas em quatro horas.
* Você ajudou com o armário, três blusas em quatro horas. | Terminou o armário sem ninguém. Guardou aquela blusa.
> O armário tem espaço. {n} pôs ali uma planta, que não gosta do escuro. Insistiu até a planta pegar.
1 abrir | Falar de quem morreu pelo nome | Todo mundo evita.
= Faz tempo que eu não ouvia o nome em voz alta.
* Você falou, pelo nome, de quem todo mundo evitava. | Diz o nome em voz alta, na mesa, sem ninguém parar de comer.
> O nome voltou para as conversas da casa.
1 ouvir | Ficar para o jantar | Sem data nenhuma.
= Fiz demais. Eu ainda faço demais.
> {n} aprendeu a fazer comida para um. E, às vezes, para dois, quando você vai.

## doente | O corpo [dele|dela] | doente p+16 e+14 | {n} sorri para as visitas e cansa quando elas saem.
1 apoiar | Ir junto às consultas | Sala de espera, revista velha, você.
# saude
= Ouve por mim, que eu só escuto a primeira palavra.
* Você foi às consultas e ouviu por [ele|ela]. | Levou outra pessoa ao médico e ouviu por ela. Tomou nota, como você fazia.
> O tratamento está sendo seguido direito. As consultas têm dia, hora e companhia.
1 apoiar | Pagar um tratamento melhor | Sai do seu dinheiro.
$ 8000
# saude
= É dinheiro demais. Eu não sei como agradecer.
* Você pagou um tratamento melhor para [ele|ela]. | Subiu a escada até a sua porta, sem parar. Fez questão de subir.
> {n} está mais forte do que no ano passado.
1 brincar | Levar uma coisa boba para rir | Uma tarde sem falar de doença.
= Ai. Rir dói. Faz de novo.
* Você fez [ele|ela] rir quando doía. | Ainda pede a mesma bobagem quando vai ao médico.
> {n} diz que aquela tarde contou como tratamento.

## aposentar | Parar de trabalhar | aposentado p+55 e+20 | {n} acorda sem despertador e fica com raiva do despertador assim mesmo.
1 apoiar | Pedir que [ele|ela] ensine o que sabe | A você, para começar.
= Isso não se aprende numa tarde. Traz um caderno.
* Você pediu que [ele|ela] ensinasse o que sabia. | Tem três alunos. Trata você como o primeiro.
> {n} ensina o ofício a mais gente, duas vezes por semana.
1 brincar | Dar um horário falso | "Segunda, nove horas, reunião comigo."
= Vou levar pauta.
~ A pauta era café.
* Vocês têm reunião às segundas, e a pauta é café. | Remarcou a reunião de segunda por excesso de compromissos.
> A reunião de segunda continua. Entrou mais gente.
1 ouvir | Perguntar o que [ele|ela] queria fazer e não fez | A lista era longa.
= Pescar. Eu nunca pesquei. Só dizia que ia.
> {n} pescou. Nada. Voltou muito contente.

## solidao | A mesa de um | solteiro p+45 e+20 | {n} deixa a televisão ligada para ter alguém falando.
1 apoiar | Convidar para jantar toda semana | Um dia fixo.
# visita
= Toda semana cansa vocês. De quinze em quinze?
* Você marcou um dia fixo de jantar com [ele|ela]. | O dia fixo tem dono, cadeira e piada própria.
> {n} não falta ao jantar. Chega meia hora antes e diz que é o ônibus.
1 brincar | Dar uma tarefa que só [ele|ela] sabe fazer | Ser necessário ajuda.
= Vocês não sabem fazer isso? Meu Deus. Me dá aqui.
* Você pediu uma coisa que só [ele|ela] sabia fazer. | É a pessoa que a vizinhança procura para aquilo que só [ele|ela] sabe.
> {n} anda ocupad[o|a] e reclama disso com muito gosto.
1 ouvir | Aparecer sem avisar | Com pão.
= Eu estava de pijama. Entra. Não repara. Repara no pão.
> {n} passou a comprar pão para dois, por garantia.

## trabalhoruim | Um trabalho que machuca | trabalha p+20 e+18 !negocio | {n} volta do trabalho de {oficio} e fica uma hora sem conseguir falar com ninguém.
1 franco | Dizer que dá para sair | Dizer é fácil. [Ele|Ela] sabe.
= Dá? Fala de novo, que eu quero ver se acredito.
* Você disse que dava para sair daquele trabalho. | Sabe o dia exato em que você disse que dava para sair.
> {n} ainda está lá, com um plano escrito e uma data.
1 apoiar | Ajudar a procurar outra coisa | Umas noites de busca.
# emprego
= Escreve aí: não aceito grito.
* Vocês procuraram juntos um lugar sem grito. | Quando alguém grita no trabalho novo, diz que sabe procurar outro.
> {n} mudou de trabalho. O chefe novo fala baixo.
1 brincar | Inventar apelidos para o chefe [dele|dela] | Não resolve nada. Ajuda muito.
= "Sua Santidade do Grampeador." Vou usar.
~ Quase escapou numa reunião.
* Vocês deram ao chefe [dele|dela] o nome de Sua Santidade do Grampeador. | O chefe se aposentou. {n} mandou um grampeador para você, com fita.
> O chefe continua. O apelido também.

## segredoruim | Uma escolha que preocupa você | p+18 e+18 !doente prox+35 | {n} vai fazer uma coisa que você acha um erro. Já decidiu.
1 franco | Dizer uma vez, com clareza, e parar | Uma vez só.
= Ouvi. Obrigad[o|a] por ser só uma vez.
* Você avisou uma vez e parou. | Deu errado, em parte. {n} disse: "você avisou uma vez". Era agradecimento.
> Não foi o desastre que você temia, nem o sucesso que [ele|ela] queria.
1 limite | Dizer que não conte com você nisso | Protege você. Afasta um pouco.
=s Não estava contando.
= Está certo. Prefiro assim a um sim torto.
# rompe
> {n} fez sem você. Demorou a voltar ao assunto.
1 apoiar | Ficar por perto, mesmo discordando | Sem o "eu disse" no bolso.
= Você não vai dizer "eu disse"?
~ Você prometeu que não.
* Você ficou por perto, mesmo discordando. | Fez a mesma coisa por você: discordou, e ficou.
> {n} errou algumas coisas. Contou a você todas.

## avoteimosa | Morar sozinh[o|a] | p+74 e+16 !casa | {n} esqueceu a panela no fogo. Contou como se fosse piada.
1 apoiar | Pagar alguém para ajudar em casa | Umas horas por dia.
$ 5000
# mesada
= Vou aceitar. Mas eu que mando na cozinha.
* Você pagou uma companhia para a casa [dele|dela]. | A ajudante virou amiga. As duas falam mal de você, com carinho.
> A casa está em ordem. {n} e a ajudante brigam pelo sal.
1 abrir | Ligar todo dia na mesma hora | Cinco minutos.
= Não liga na hora da novela.
* Você passou a ligar todo dia na mesma hora. | Um dia você atrasou. {n} ligou: "morreu?"
> O telefone toca todo dia. {n} atende dizendo "estou viv[o|a]".
1 cobrar | Insistir para [ele|ela] mudar de casa | A família pensa igual. [Ele|Ela], não.
=s Daqui ninguém me tira.
= Vocês têm razão. E eu não vou.
> {n} não mudou. Pôs um relógio na cozinha, para a panela.

## avohistoria | O que vai se perder | p+70 e+12 | {n} sabe quem é quem nas fotos. É a última pessoa que sabe.
1 ouvir | Escrever os nomes atrás das fotos | Uma tarde e uma caneta boa.
= Este é o Antônio. Escreve também que ele era chato.
* Você escreveu os nomes atrás das fotos com [ele|ela]. | Pediu para corrigir uma foto: "não era chato, era triste".
> Todas as fotos têm nome. Uma tem duas versões.
1 abrir | Pedir uma história por semana | [Ele|Ela] escolhe qual.
= E se eu repetir?
~ "Aí a gente vê o que mudou."
* {n} contou a você uma história por semana. | Contou de novo a primeira história. Mudou o final. Ficou melhor.
> São dezenas de histórias. Algumas até verdadeiras.
1 desviar | Deixar para outro dia | Sempre tem outro dia. Até não ter.
= Claro. Outro dia.
> {n} esqueceu o nome de duas pessoas da caixa.

## criancamedo | O que assusta [ele|ela] | p+4 p-10 e+14 | {n} não quer entrar na sala nova. Não diz por quê.
1 ouvir | Abaixar e perguntar no ouvido | Na altura [dele|dela].
= Aquele relógio faz barulho de bicho.
~ Vocês foram conhecer o relógio. Chama-se Horácio.
* Você se abaixou, e soube do relógio. | Abaixou para falar com uma criança assustada. Sabia como, porque alguém fez isso antes.
> {n} dá bom-dia para o relógio.
1 brincar | Entrar primeiro e tropeçar | Vergonha para você, coragem para [ele|ela].
= De novo!
* Você tropeçou para [ele|ela] entrar rindo. | Quando você está com medo, [ele|ela] tropeça.
> {n} entra correndo, e às vezes tropeça de propósito.
1 cobrar | Levar pela mão, sem conversa | Resolve rápido.
=s Não!
= Está apertando.
> {n} entra. Olha para trás na porta, todos os dias.

## criancaamigo | Ninguém escolheu [ele|ela] | p+6 p-12 e+14 | Na hora de montar o time, {n} ficou por último. Outra vez.
1 apoiar | Treinar com [ele|ela] no fim da tarde | Uns minutos por dia.
= Você também é ruim! Que bom!
* Vocês treinaram, os dois ruins. | Escolheu primeiro a pessoa que sempre ficava por último.
> {n} foi escolhid[o|a] no meio. Voltou para casa pulando.
1 abrir | Contar da vez em que foi com você | História verdadeira.
= E doeu?
~ "Doeu. Depois virou história."
* Você contou da vez em que ficou por último. | Contou a uma criança a sua história de ficar por último.
> {n} ainda fica por último às vezes. Diz que está juntando histórias.
1 brincar | Inventar um jogo sem time | Regras feitas na hora.
= Quem perde escolhe a próxima regra.
* Vocês inventaram um jogo sem time. | O jogo sem time é conhecido na rua inteira. Ninguém sabe quem inventou.
> Seis crianças jogam o jogo inventado. {n} é quem explica.

## adolrumo | O que fazer da vida | p+15 p-20 e+18 | {n} ouve a pergunta em todo almoço, e responde uma coisa diferente a cada pessoa.
1 ouvir | Perguntar o que faz [ele|ela] esquecer da hora | Outra pergunta.
= Consertar coisa. Eu nem vejo o tempo passar.
* Você perguntou o que fazia [ele|ela] esquecer da hora. | Trabalha com uma coisa em que o tempo passa sem ver. Diz que começou com uma pergunta.
> {n} passa a tarde desmontando tudo que acha. Sobra peça.
1 apoiar | Levar para ver gente trabalhando | Um dia em cada lugar.
= Ninguém parece igual ao que a gente pensa.
* Você levou [ele|ela] para ver gente trabalhar. | Recebe jovens para um dia no trabalho. Aprendeu com você.
> {n} riscou quatro ideias e circulou uma.
1 franco | Dizer que dá para errar e trocar | Ninguém disse isso ainda.
= Dá? Então por que todo mundo fala como se fosse para sempre?
* Você disse que dava para errar e trocar de caminho. | Trocou de caminho sem drama. Ligou só para avisar: "troquei".
> {n} escolheu uma coisa para começar. A lápis.

## adolamor | O primeiro coração partido | p+13 p-19 e+16 | {n} não quer jantar e ouve a mesma música há três dias.
1 ouvir | Sentar no chão do quarto | Sem perguntar.
~ Vinte minutos de música triste.
= Era para durar para sempre. Durou até a prova de Geografia.
* Você sentou no chão do quarto [dele|dela]. | Sentou no chão do seu lado, num dia ruim seu. Pôs a mesma música.
> {n} janta. A música ficou para trás, e ninguém sente falta dela.
1 abrir | Contar do seu primeiro | Com os detalhes ridículos.
= Você escreveu um POEMA?
* Você contou do seu primeiro coração partido, com poema e tudo. | Pediu o poema para ler num jantar. Você negou. [Ele|Ela] sabia de cor.
> {n} ri do assunto. Do seu também.
1 desviar | Deixar a comida na porta | Comida não faz pergunta.
> O prato voltou vazio. No terceiro dia, com um bilhete: "obrigad[o|a]".

## amigosumiu | [Ele|Ela] sumiu | prox-50 p+18 e+18 !casa | {n} parou de responder. Não foi briga. Foi vida.
1 apoiar | Bater na porta | Sem avisar.
# visita
= Eu ia responder. Estou para responder há quatro meses.
* Você bateu na porta quando [ele|ela] sumiu. | Você sumiu um tempo. Bateram na sua porta.
> Vocês voltaram a se falar. Não como antes. Quase.
1 ouvir | Mandar notícia sem cobrar resposta | Uma linha.
= Recebi. Não precisava dizer mais nada. Obrigad[o|a].
* Você mandou notícia sem cobrar resposta. | Responde sempre com uma linha. Nunca mais deixou de responder.
> A resposta demorou meses e veio inteira.
1 limite | Deixar ir | Às vezes é isso.
> Nenhum dos dois procurou o outro. Também não há raiva.

## magoa | O que ficou entre vocês | tenso p+14 e+14 | A última conversa acabou mal, e as duas pessoas lembram da mesma frase.
1 perdoar | Pedir desculpas primeiro | Pela sua parte.
# paz
=s Está bem.
= Eu ia pedir. Você é sempre mais rápid<o|a>.
* Você pediu desculpas primeiro. | Pediu desculpas por outra coisa antes que você soubesse. "Desta vez eu ganhei."
> A frase ruim perdeu a força. Vocês já fazem piada com ela.
1 franco | Dizer o que doeu, sem acusar | Difícil de acertar.
# paz
= Foi isso que você ouviu? Não foi isso que eu disse. Mas foi isso que você ouviu.
* Vocês descobriram que tinham ouvido frases diferentes. | Pergunta, no meio das discussões: "o que você ouviu agora?"
> Vocês discordam sem sair da sala.
1 desviar | Esperar passar | Passa. Ou fica guardado.
> A conversa voltou ao tempo e à comida. A frase continua lá embaixo.

## sucesso | Um dia bom para [ele|ela] | folgado p+22 e+18 | Deu certo. {n} contou rindo e olhou para ver a sua cara.
1 agradecer | Comemorar de verdade | Um jantar, por sua conta.
$ 300
= Eu estava com medo de contar. Tem gente que muda de assunto.
* Você comemorou o dia bom [dele|dela]. | Organizou a comemoração de uma coisa sua que você nem ia contar.
> {n} conta as boas notícias a você antes de todos.
1 brincar | Pedir autógrafo | No guardanapo.
= Quanto você quer por ele?
* Você tem um guardanapo com o autógrafo [dele|dela]. | Pediu o guardanapo de volta para emoldurar. Você cobrou.
> O autógrafo foi muito comentado. O sucesso, também.
1 abrir | Confessar uma ponta de inveja | Verdade pequena.
= Obrigad[o|a]. Eu tenho de você desde sempre.
* Vocês confessaram a inveja um do outro. | Perguntou como andava a sua inveja. A [dele|dela] ia muito bem.
> Contar da inveja fez bem aos dois. Ela diminuiu.

## filhopequeno | Criança em casa | pai p+18 p-48 e+18 | {n} responde no meio das frases, porque alguém sempre grita.
1 apoiar | Ficar uma tarde com as crianças | Você contra elas.
= Tem fruta na geladeira. Elas vão dizer que não comeram. Comeram.
* Você ficou uma tarde com as crianças [dele|dela]. | As crianças fizeram um desenho seu. Você tem seis braços.
> {n} dormiu naquela tarde. Ainda fala dela.
1 ouvir | Perguntar por [ele|ela], não pelas crianças | Ninguém mais pergunta.
= Por mim? Faz tempo que ninguém pergunta. Estou cansad[o|a].
* Você perguntou por [ele|ela], e não pelas crianças. | Pergunta por você primeiro. O resto, depois.
> {n} separou uma noite por mês para si.
1 brincar | Dar um presente barulhento às crianças | Guerra.
$ 120
= Isto é um tambor. Você deu um tambor.
~ O troco virá.
* Você deu um tambor às crianças [dele|dela]. | Deu um apito a uma criança perto de você. Olhou nos seus olhos.
> O tambor "se perdeu". {n} não sabe de nada.

## crencaem | Ninguém acredita [nele|nela] | p+17 p-35 e+18 trabalha | {n} teve uma ideia, contou em casa e ouviu três risadas.
1 apoiar | Pedir para ver | Só isso.
= Ver mesmo? Espera, está uma bagunça. Espera.
* Você pediu para ver a ideia [dele|dela], sem rir. | Mostra a você antes de mostrar a qualquer pessoa.
> A ideia virou uma coisa pequena, de verdade, em cima de uma mesa.
1 franco | Dizer o que funciona e o que não funciona | Nessa ordem.
= A parte que não funciona eu já sabia. A que funciona, não.
* Você disse o que funcionava primeiro. | Quando critica alguém, começa pelo que funciona.
> {n} jogou fora metade e melhorou a outra.
1 brincar | Rir junto | A quarta risada.
=s É. Todo mundo achou engraçado.
= Pode rir. Eu também ri. Depois chorei, mas ri.
> {n} não falou mais da ideia.

## casamento | [Ele|Ela] e {parD} | p+22 e+18 | {n} e {parD} andam educados demais um com o outro.
1 ouvir | Perguntar como vai a casa | E esperar.
= Em ordem. Ninguém briga, ninguém ri. A gente quase não se fala.
* Você perguntou pela casa, e [ele|ela] entendeu. | Perguntou a você como ia a casa. Do mesmo jeito.
> {n} e {parD} brigaram, finalmente, e depois riram.
1 apoiar | Ficar com o que for preciso para [ele|ela] e {parD} saírem | Uma noite dos dois.
$ 250
= A gente não sabe mais sair. Vai jantar às seis.
* Você deu a [ele|ela] e {parD} uma noite livre. | A noite livre virou mensal. Ainda jantam às seis.
> {n} e {parD} têm uma noite só deles por mês.
1 limite | Não se meter | A casa é deles.
> Você soube por alto que melhorou. Ou que ninguém mais fala disso.

## bichano | Um bicho para [ele|ela] | p+60 e+18 solteiro | {n} conversa com um gato da rua e nega.
1 brincar | Dar um nome ao gato | O batismo muda tudo.
= Não dá nome! Se der nome, fica.
~ Chama-se Doutor. Ficou.
* Você batizou o gato de Doutor. | O Doutor dorme na cama [dele|dela]. "Foi culpa sua", diz, com o gato no colo.
> O Doutor engordou. {n} também sorri mais.
1 apoiar | Levar ração | Para a rua, claro.
$ 60
= É para os gatos da rua. Só passa um.
> A ração continua acabando. O gato "da rua" tem almofada.
1 franco | Dizer que um bicho faria bem | Conselho simples.
= E quem cuida dele se eu faltar?
~ Você disse que cuidava.
* Você prometeu cuidar do bicho se [ele|ela] faltar. | Escreveu num papel que o gato é seu, se um dia for preciso.
> {n} aceitou o gato. Fez você assinar um papel.

## doacao | As coisas [dele|dela] | p+66 e+20 | {n} anda dando as coisas que tem. Uma por uma.
1 ouvir | Perguntar por que agora | Com calma.
= Porque agora eu vejo a cara de quem recebe.
* Você soube por que [ele|ela] dava as coisas em vida. | Deu a você uma coisa e ficou olhando a sua cara.
> A casa [dele|dela] está mais vazia e mais visitada.
1 agradecer | Escolher uma coisa sem valor | A colher torta.
= A colher torta? Você tem péssimo gosto. É a minha preferida.
* Você escolheu a colher torta. | Pergunta pela colher torta como quem pergunta por gente.
> A colher torta está na sua cozinha.
1 limite | Pedir que não fale em despedida | Você não está <pronto|pronta>.
= Não é despedida. É arrumação. Mas está bem.
> {n} continua dando as coisas, e para de contar a você.

## vizinhobriga | A guerra do muro | p+30 e+18 !casa | {n} e o vizinho não se falam por causa de uma árvore.
1 brincar | Tomar o partido da árvore | Ela não tem culpa.
= Você é advogad<o|a> de árvore agora?
* Você defendeu a árvore. | A árvore deu fruta dos dois lados do muro. {n} mandou metade para você.
> A árvore ficou. O muro ganhou um banco, de cada lado.
1 apoiar | Ir falar com o vizinho | Com bolo.
$ 40
= Leva o bolo, mas não elogia a casa dele.
* Você foi falar com o vizinho por [ele|ela]. | Joga cartas com aquele vizinho. Os dois roubam.
> Os dois se cumprimentam. Com a cabeça. É um começo.
1 cobrar | Dizer que é bobagem | Pode ser. Mas é a bobagem [dele|dela].
=s É a minha árvore.
= É bobagem. Vou manter a bobagem mais um pouco.
> A guerra continua. A árvore cresceu.

## talento | O que [ele|ela] esconde | p+14 e+14 | {n} faz uma coisa muito bem e só faz com a porta fechada.
1 apoiar | Pedir para assistir | De costas, se [ele|ela] quiser.
= De costas. E sem respirar alto.
~ Era bonito. Você respirou alto.
* Você assistiu, de costas, ao que [ele|ela] escondia. | Fez aquilo na frente de gente. Você estava de frente desta vez.
> {n} deixou a porta encostada, em vez de fechada.
1 brincar | Bater palmas do corredor | Entregar que ouviu.
= QUEM ESTÁ AÍ?
* Você bateu palmas do corredor. | Agradece, de brincadeira, para o corredor vazio.
> {n} finge que não sabe que você ouve. Caprichou mais.
1 ouvir | Não dizer nada | Respeitar a porta.
> A porta continua fechada. O som passa por baixo.
`;
