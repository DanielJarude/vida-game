/**
 * VIDA 72 · entre eles: duas pessoas da sua vida, uma com a outra. {a} e {b} são os nomes; [masculino|feminino] concorda
 * com {a}. Condições: os papéis das duas (`par:amigo`), e o que se lê delas. O efeito: `a+`, `b-` no laço com cada uma.
 *   ## id | Título | papelA:papelB condições | o que aconteceu
 *   1 rótulo | detalhe | a+4 b-3 | o que houve na hora | um ano depois
 *   0 o que acontece se você não responde
 */
export const ENTRE72 = `
## parxamigo | {b} não engole {a} | par:amigo | No jantar, {b} contou uma história antiga sua. {a} não riu, e {b} reparou.
1 Ficar do lado de {a} | {b} vai saber | a+5 b-6 | {a} apertou a sua mão embaixo da mesa. {b} pediu a conta. | {b} aparece menos. Quando aparece, pergunta antes se {a} está.
1 Ficar do lado de {b} | {a} vai saber | a-6 b+5 | {b} riu mais alto. {a} lavou a louça sem falar. | {a} ainda lembra daquele jantar pelo dia da semana.
1 Pôr {a} e {b} para fazer uma coisa juntos | Pode piorar antes | a+3 b+3 | Montaram um armário. Discordaram de todos os parafusos. | O armário está torto. {a} e {b} têm uma piada só deles sobre isso.
0 {a} e {b} se evitam com muita educação. Você almoça duas vezes.

## amigosbrigam | {a} e {b} não se falam | amigo:amigo | Foi por causa de uma carona, um atraso e uma frase. Cada um conta a frase de um jeito.
1 Dizer que {a} tem razão | Pela sua versão | a+5 b-6 | {a} ficou satisfeit[o|a] e um pouco triste. | {b} voltou a falar com {a} antes de voltar a falar com você.
1 Dizer que {b} tem razão | Pela sua versão | a-6 b+5 | {b} agradeceu. {a} mudou de assunto. | {a} perdoou {b} rápido. Você, demorou mais.
1 Marcar uma carona com os dois | Sem avisar nenhum | a+3 b+3 | Quarenta minutos de silêncio e um pneu furado. O pneu resolveu. | {a} e {b} contam a história do pneu como se fosse deles. É.
0 Passou um ano. {a} e {b} fazem aniversário em festas separadas.

## maexpar | {a} e o tempero de {b} | mae:par | {a} provou a comida de {b} e disse "interessante".
1 Defender {b} | {a} vai fazer cara | a-4 b+6 | "Eu disse interessante!", repetiu {a}. {b} segurou o riso. | {a} pediu a receita. Disse que era para uma amiga.
1 Explicar {a} a {b} | "É o jeito [dele|dela]" | a+2 b-5 | "Eu conheço o jeito", disse {b}. O jantar esfriou. | {b} usa "interessante" para tudo o que você faz.
1 Pôr {a} e {b} na mesma cozinha | Coragem | a+4 b+4 | Uma guerra de colher de pau, com trégua para o café. | A receita agora tem os dois nomes. E dois tipos de pimenta.
0 {a} leva a própria comida quando visita. {b} põe a mesa com um prato a menos, por acidente.

## irmaos | {a} e {b} brigaram por dinheiro | irmao:irmao | Um emprestou, o outro esqueceu. Ou diz que esqueceu.
1 Pagar a diferença em segredo | Sai do seu bolso | a+4 b+4 $800 | {a} recebeu e estranhou o envelope. | Descobriram. Riram de você juntos. Era quase o objetivo.
1 Dizer quem está certo | Alguém vai se ofender | a+5 b-6 | {a} disse "viu?". {b} não viu. | {b} pagou. Com um bilhete de uma linha, sem abraço.
1 Contar a cada um o que o outro sente | Tradução simultânea | a+3 b+3 | "{b} está com vergonha", você disse. {a} largou os braços. | {b} paga um pouco por mês. {a} finge que confere.
0 A dívida ficou. Nas festas, {a} e {b} sentam nas duas pontas.

## paixmae | {a} e {b} discutem pelas férias | genitor:genitor | Um quer praia, o outro quer silêncio. O silêncio está perdendo.
1 Votar em {a} | Com argumentos | a+4 b-3 | {a} já estava com a mala. | Foram. {b} gostou, e não vai admitir.
1 Votar em {b} | Com argumentos | a-3 b+4 | {b} abriu um livro, em triunfo. | Ficaram em casa. {a} pôs areia numa bacia.
1 Mandar {a} e {b} resolverem | É assunto deles | a+1 b+1 | Resolveram. Demorou o verão inteiro. | Passaram as férias discutindo as próximas. Pareciam felizes.
0 Não foram a lugar nenhum. Cada um diz que foi o outro.

## avofilho | {a} dá doce escondido a {b} | avo:filho | Você achou onze papéis de bala embaixo do sofá.
1 Pôr regra | Com carinho | a-3 b-3 | "Que balas?", disse {a}, com bala na boca. | Agora são frutas. Com açúcar em cima, você descobriu depois.
1 Fingir que não viu | Doze papéis | a+4 b+4 | {b} piscou para {a}. Achou que você não viu a piscada. | O sofá tem um segredo, e três pessoas que sabem dele.
1 Pedir uma bala | Entrar para o crime | a+5 b+5 | {a} e {b} se olharam. Você foi aceit<o|a>. | O grupo da bala tem reuniões às quintas.
0 {b} teve dor de barriga. {a} disse que era a verdura.

## filhos | {a} e {b} dividem o quarto e a guerra | filho:filho p-17 | Tem uma fita no chão, bem no meio. A porta ficou do lado de {a}.
1 Tirar a fita | Autoridade | a-3 b+3 | {b} atravessou o quarto devagar, como quem volta do exílio. | A fita voltou. Desta vez, com desenho.
1 Medir com eles | Tratado de paz | a+3 b+3 | A porta virou território internacional. | O tratado está na parede. Tem catorze artigos.
1 Mandar resolverem sozinhos | Sem árbitro | a+1 b+1 | Gritos, silêncio, risada. Nessa ordem. | {a} cobra pedágio da porta. {b} paga em figurinha.
0 A fita ficou. {b} entra pela janela.

## sogroxpai | {a} e {b} disputam o Natal | sogro:genitor | As duas casas já compraram comida.
1 Este ano, {a} | {b} vai entender. Talvez | a+5 b-4 | {a} pôs um lugar para {b}. {b} não foi. | {b} fez um segundo Natal em janeiro.
1 Este ano, {b} | {a} vai entender. Talvez | a-4 b+5 | {a} mandou sobremesa, com recado. | {a} ficou com o Ano-Novo. Reservou o dos próximos dez anos.
1 Juntar as duas casas | O risco é seu | a+3 b+3 | {a} e {b} discutiram o ponto do assado por duas horas. Acabaram amigos do assado. | Virou costume. Ninguém sabe mais de quem foi a ideia. {a} e {b} dizem que foi deles.
0 Você comeu dois jantares no mesmo dia e passou mal.

## exxpar | {a} encontrou {b} | ex:par | {a} foi gentil. {b} achou gentil demais.
1 Tranquilizar {b} | Primeiro {b} | a-1 b+5 | "Eu sei", disse {b}. "Só queria ouvir." | {b} cumprimenta {a} pelo nome, sem apertar os dentes.
1 Dizer que é bobagem | Pode soar mal | a+1 b-6 | "Bobagem minha", repetiu {b}, muito devagar. | {b} usa a palavra "bobagem" como faca.
1 Apresentar direito | Os três, cinco minutos | a+3 b+3 | Cinco minutos longuíssimos. Ninguém morreu. | {a} e {b} descobriram que reclamam da mesma mania sua.
0 {b} viu {a} de novo na rua e atravessou. Contou a você três semanas depois.

## amigoirmao | {a} e {b} andam rindo demais | amigo:irmao livres | {a} perguntou por {b} duas vezes na mesma conversa.
1 Dar força | E sair da sala | a+4 b+4 @namoro | Você lembrou de uma coisa que tinha que fazer. Longe. | {a} e {b} assumiram. Você ganhou um motivo para brigar com dois de uma vez.
1 Avisar que, se der errado, sobra para você | Verdade | a-2 b-2 | "Já pensamos nisso", disseram, juntos. Juntos era o problema. | Esfriou. Quando {a} e {b} se veem, você sai da frente.
1 Não dizer nada | Observar | a+0 b+0 | Você viu, eles viram que você viu, e ninguém disse nada. | Ficou na risada. {a} e {b} ainda perguntam um do outro.
0 {a} e {b} esperaram você dizer alguma coisa. Ninguém disse. Passou.

## avoxmae | {a} acha que {b} faz tudo errado | avo:genitor | "Eu não ia falar nada", disse {a}, falando.
1 Defender {b} | {a} vai suspirar | a-3 b+5 | {a} suspirou por quinze segundos. {b} pôs mais comida no seu prato. | {b} ainda conta que você defendeu a casa toda por um arroz.
1 Escutar {a} | {b} está ouvindo | a+4 b-4 | "Pelo menos alguém me ouve", disse {a}, para a parede. Para {b}. | {b} mudou o jeito de fazer. Mudou de propósito para o lado contrário.
1 Perguntar a {a} como a sogra [dele|dela] era | Desvio de mestre | a+3 b+3 | Uma hora depois, {a} e {b} estavam do mesmo lado contra uma pessoa que já morreu. | {a} elogiou {b}. Uma vez. {b} anotou o dia.
0 {a} parou de falar e começou a refazer. {b} viu.

## amigoxpai | {a} ajudou {b} sem contar a você | amigo:genitor | {b} estava com um problema, e {a} resolveu. Só contaram depois.
1 Agradecer a {a} | Mesmo com ciúme | a+5 b+2 | "Foi {b} que pediu segredo", disse {a}. "Eu guardo bem." | {a} almoça com {b} de vez em quando. Você é convidad<o|a>, às vezes.
1 Perguntar a {b} por que não pediu a você | Doeu um pouco | a+0 b+3 | "Porque você ia se preocupar", disse {b}. "{a} só ia resolver." | {b} pediu a sua ajuda numa coisa pequena. Bem pequena. Era de propósito.
1 Reclamar com os dois | Direito seu | a-3 b-3 | {a} pediu desculpas. {b}, não. | Da vez seguinte, contaram a você. Depois de resolver.
0 Você soube por alto, e nunca disse que soube.

## colegaxamigo | {a} e {b} se conheceram na sua festa | colega:amigo | Descobriram que têm uma coisa em comum: histórias suas.
1 Entrar na conversa | Controle de danos | a+3 b+3 | Tarde demais. A história da fonte já tinha sido contada. | {a} sabe tudo. O trabalho nunca mais foi igual.
1 Tirar {b} dali | Antes do pior | a-1 b-3 | "Só mais uma!", gritou {b}, já na porta. | {b} terminou a história em outra festa. Com gestos.
1 Contar a pior você mesm<o|a> | Ataque preventivo | a+4 b+4 | Ninguém tinha nada pior. Você ganhou. | A sua pior história é conhecida no trabalho. Virou uma espécie de cargo.
0 {a} e {b} viraram conhecidos. Trocam informações. Sobre você.

## netoxfilho | {a} contou a {b} o que não devia | avo:filho p-17 | {b} chegou perguntando sobre a vez em que você fugiu de casa.
1 Contar a verdade | A versão inteira | a+3 b+5 | "E aonde você foi?", perguntou {b}. "Até a esquina. Com uma mala de brinquedos." | {b} ameaçou fugir. Pediu a mala emprestada.
1 Negar | Contra testemunha | a-3 b-2 | {a} levantou a sobrancelha. {b} aprendeu o que é uma sobrancelha. | {b} pergunta tudo a {a}. Você perdeu o posto de fonte.
1 Contar uma de {a} | Guerra | a+4 b+4 | "Essa não!", gritou {a}. Essa, sim. | {b} coleciona histórias dos dois. Está com vantagem.
0 {b} guardou a informação para usar na hora certa. A hora chegou.

## genroxpar | {a} e {b} discutem política da pia | genro:par | Copo de boca para baixo ou de boca para cima. Chegou a esse ponto.
1 Copo para baixo | Com {a} | a+4 b-3 | {a} virou os copos, em triunfo. | {b} vira um copo por dia, de protesto.
1 Copo para cima | Com {b} | a-3 b+4 | {b} beijou a sua testa na frente de todos. | {a} traz o próprio copo. Lava e leva embora.
1 Copo deitado | Loucura | a+3 b+3 | {a} e {b} se uniram na hora, contra você. | Os copos continuam uma questão. Vocês três se divertem com ela.
0 A pia tem dois lados. Ninguém fala sobre isso.

## irmaoxpar | {a} acha que {b} mudou você | irmao:par | "Antes você ria mais alto", disse {a}. {b} ouviu.
1 Rir bem alto | Prova na hora | a+4 b+4 | {b} riu junto. {a} disse que não valia, e riu também. | {a} mede a sua risada em toda visita. Está dentro do esperado.
1 Dizer que {a} tem ciúme | Era verdade | a-5 b+3 | {a} pegou o casaco. "Tenho mesmo", disse na porta. | {a} e você voltaram a sair sozinhos, uma vez por mês. {b} é quem lembra você.
1 Perguntar a {a} do que sente falta | Por baixo da frase | a+5 b+1 | "Das terças", disse {a}. "A gente tinha as terças." | As terças voltaram. {b} fica com a casa só para si e acha ótimo.
0 {a} parou de comentar. {b} passou a rir mais alto perto de {a}, por via das dúvidas.

## tioxavo | {a} e {b} contam a mesma história | parente:avo | Na de {a}, foi heroísmo. Na de {b}, foi um tombo.
1 Acreditar em {a} | A versão heroica | a+3 b-2 | {b} disse "está bem", como quem diz "coitado". | A história cresceu. Agora tem um cavalo.
1 Acreditar em {b} | A versão do tombo | a-2 b+3 | {a} mostrou uma cicatriz. {b} explicou a cicatriz. | {a} parou de contar perto de {b}. Longe, cavalga.
1 Pedir as duas versões por escrito | Para a família | a+3 b+3 | Escreveram na mesma mesa, tapando o papel, como na prova. | As duas versões estão no mesmo caderno. Foram corrigidas uma pela outra.
0 A história continua com dois finais, conforme quem serve o café.

## rivalamigo | {b} fez amizade com {a} | rival:amigo | Você viu {a} e {b} rindo numa mesa. A sua mesa.
1 Sentar com eles | Queixo erguido | a+4 b+4 | {a} puxou a cadeira com o pé. Foi quase gentil. | {a} e você se cumprimentam. {b} jura que foi o plano.
1 Cobrar {b} | Lealdade | a+0 b-5 | "Eu não assinei contrato", disse {b}. | {b} vê {a} sem contar a você. Você sabe. {b} sabe que você sabe.
1 Dizer a {b} que tudo bem | E ser verdade | a+2 b+4 | {b} respirou. "Eu estava ensaiando essa conversa há semanas." | {b} fala bem de você para {a}. Está funcionando, o que é irritante.
0 {b} escolheu mesas diferentes para cada um. Vive trocando de mesa.
`;
