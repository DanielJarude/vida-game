/**
 * VIDA 36 · AS FALAS POR TOM DE CADA PESSOA (dados puros, sem imports): cada tabela tem, por tom (tímido, desconfiado,
 * afetuoso, expansivo, brincalhão, sério, neutro), as falas que a situação monta. Ficam aqui para o pacote de textos do
 * motor não estourar o limite de 800 kB (vão para `motor-casa`, como os outros catálogos).
 */
import type { Pessoa } from '../tipos';

export type TomDaPessoa = 'timido' | 'desconfiado' | 'afetuoso' | 'expansivo' | 'brincalhao' | 'serio' | 'neutro';
export type Pedacos = { abre: string[]; corpo: string[]; fecha: string[] };

export const JEITO_ELOGIO: Record<TomDaPessoa, Pedacos> = {
  timido: { abre: ['{n} ficou vermelh{o}.', '{n} desviou o olhar, sem jeito.', '{n} sorriu para o chão.'], corpo: ['murmurou um obrigado', 'mudou de assunto em seguida', 'não sabia onde pôr as mãos'], fecha: ['Mas guardou.', 'Gostou, mesmo sem dizer.'] },
  desconfiado: { abre: ['{n} franziu a testa.', '"Sei", respondeu {n}, sem baixar a guarda.', '{n} olhou de lado.'], corpo: ['perguntou por que estava dizendo isso agora', 'ficou esperando o outro lado da frase', 'agradeceu seco, procurando a pegadinha'], fecha: ['A confiança ainda vai ter que ser conquistada.', 'Nada além disso.'] },
  afetuoso: { abre: ['{n} segurou sua mão.', '{n} te abraçou.', '{n} sorriu de um jeito que você já conhecia.'], corpo: ['e disse que aquilo significava muito', 'e ficou mais tempo do que o normal', 'e falou que você sempre sabe o que dizer'], fecha: ['Vocês ficaram perto um tempo.', 'Foi um dos melhores momentos da semana.'] },
  expansivo: { abre: ['{n} soltou uma risada alta.', '"Sério? Repete!", pediu {n}.', '{n} animou-se na hora.'], corpo: ['e contou a todo mundo o que você tinha dito', 'e respondeu com um elogio bem maior que o seu', 'e pediu mais detalhes, empolgad{o}'], fecha: ['A mesa inteira riu junto.', 'Ninguém mais falou de outra coisa por um tempo.'] },
  brincalhao: { abre: ['"Ué, só agora você percebeu?", brincou {n}.', '{n} fez uma careta engraçada.', '{n} fingiu que anotava num guardanapo.'], corpo: ['e disse que ia cobrar depois', 'e transformou o elogio numa piada interna', 'e pediu que repetisse na frente dos outros'], fecha: ['Riram os dois.', 'O elogio virou piada de casa.'] },
  serio: { abre: ['{n} fez que sim com a cabeça, pensativ{o}.', '{n} não respondeu de imediato.', '"Fico feliz que tenha reparado", disse {n}.'], corpo: ['e disse que levaria aquilo a sério', 'e comentou que era um bom critério para julgar as coisas', 'e voltou ao assunto com mais atenção'], fecha: ['Sem sorriso, mas com interesse.', 'Foi uma conversa curta e boa.'] },
  neutro: { abre: ['{n} ficou sem graça.', '{n} respondeu, tropeçando nas palavras.', '"Sério?", perguntou {n}.'], corpo: ['e depois ficou muito contente', 'e devolveu um elogio de volta', 'e a conversa seguiu mais leve'], fecha: ['Um dia comum, bom.', 'Ficou registrado.'] }
};

export const JEITO_CONVERSA: Record<TomDaPessoa, Pedacos> = {
  timido: { abre: ['{n} falou pouco.', 'A conversa demorou a engrenar.', '{n} ficou calad{o} um bom tempo.'], corpo: ['respondia em frases curtas, mas ouvia tudo', 'só se soltou quando o assunto mudou', 'contou uma coisa que não contava a ninguém'], fecha: ['Vocês se entenderam melhor no fim.', 'Foi um começo de confiança.'] },
  desconfiado: { abre: ['{n} ouviu medindo cada palavra.', 'Falaram de tudo sem chegar a lugar nenhum.', '"E o que você ganha com isso?", perguntou {n}.'], corpo: ['e você sentiu que precisava provar alguma coisa', 'e guardou as respostas para depois', 'meio brincando, meio não'], fecha: ['A desconfiança ficou de pé.', 'Nada resolvido.'] },
  afetuoso: { abre: ['A conversa virou um fim de tarde inteiro.', '{n} não largava o assunto.', '{n} lembrou de um detalhe seu.'], corpo: ['e fazia perguntas com carinho', 'e você esqueceu do tempo', 'e disse que sentia falta disso'], fecha: ['Ficaram mais perto.', 'Um encontro que fez bem aos dois.'] },
  expansivo: { abre: ['{n} falou sem parar.', 'Uma hora virou debate, outra virou piada.', '{n} interrompeu você três vezes.'], corpo: ['com histórias, gestos e opiniões sobre tudo', 'e parecia não ter pressa nenhuma', 'para completar a história, rindo de cada uma'], fecha: ['Você saiu com a cabeça cheia.', 'Ficou gostoso de ouvir.'] },
  brincalhao: { abre: ['A conversa começou séria.', '{n} transformou tudo em piada.', '"Vamos fazer um trato", disse {n}.'], corpo: ['e terminou imitando alguém da família', 'mas no meio soltou uma verdade bem pensada', 'e a conversa virou uma lista de bobagens combinadas'], fecha: ['Ninguém lembrava como tinha começado.', 'Riram até doer.'] },
  serio: { abre: ['{n} foi direto ao ponto.', 'Falaram de coisas práticas, sem rodeio.', '{n} pareceu satisfeit{o} com a clareza.'], corpo: ['e só depois de um tempo voltou ao assunto leve', 'e a conversa foi longa e objetiva', 'anotando mentalmente duas ou três coisas'], fecha: ['Saíram com um plano.', 'Sem enfeite, mas útil.'] },
  neutro: { abre: ['Vocês conversaram sobre a semana.', '{n} contou uma novidade pequena.', 'Papo de sempre.'], corpo: ['e a conversa foi se alongando sem pressa', 'e você contou outra; ficaram nisso um tempo', 'sem grande coisa, mas gostoso'], fecha: ['Foi bom.', 'Ninguém quis ir embora.'] }
};

export const JEITO_TEMPO: Record<TomDaPessoa, Pedacos> = {
  timido: { abre: ['{n} falou pouco no começo.', 'O tempo passou devagar, com pouca fala.', '{n} aceitou o convite sem pressa.'], corpo: ['e foi se soltando aos poucos', 'mas gostou de ficar por perto', 'e deixou você escolher o que fazer'], fecha: ['No fim, pareceu mais à vontade.', 'Sem grande história, mas bom.'] },
  desconfiado: { abre: ['{n} aceitou, mas olhou o relógio.', 'O programa foi correto, sem entusiasmo.', '{n} quis saber o que você queria com aquilo.'], corpo: ['e ficou de lado por um tempo', 'e só relaxou quando o assunto saiu de você', 'e observou tudo com atenção'], fecha: ['A confiança ainda está em construção.', 'Ficou no ar uma pergunta.'] },
  afetuoso: { abre: ['O tempo passou sem ninguém perceber.', '{n} fez questão de estar ali.', '{n} trouxe um lanche sem avisar.'], corpo: ['e cada um contou um pouco da semana', 'e riram das bobagens de sempre', 'e prometeram repetir logo'], fecha: ['Foi um daqueles dias que fazem falta.', 'Saíram com vontade de voltar.'] },
  expansivo: { abre: ['{n} chegou animad{o} e já tinha um plano.', 'Foi um programa cheio de ideias.', '{n} não parou de falar.'], corpo: ['e arrastou você para dois lugares diferentes', 'e chamou mais gente no caminho', 'e fez da tarde uma aventura'], fecha: ['Cansaço gostoso no fim.', 'A cidade inteira parecia pequena.'] },
  brincalhao: { abre: ['{n} inventou um jogo no meio do programa.', 'A tarde virou uma sequência de piadas.', '{n} trouxe uma brincadeira pronta.'], corpo: ['e perdeu de propósito só para ouvir reclamar', 'e ninguém lembrava quem começou', 'e o plano mudou três vezes'], fecha: ['Riram até cansar.', 'Foi a melhor bobagem da semana.'] },
  serio: { abre: ['{n} propôs algo útil para fazer juntos.', 'O tempo foi organizado, sem perda.', '{n} foi direto ao que queria fazer.'], corpo: ['e cumpriram o combinado sem pressa', 'e conversaram sobre o que importava', 'e voltaram para casa com uma tarefa cumprida'], fecha: ['Um bom dia, sem exagero.', 'Satisfeit{o}, {n} foi embora cedo.'] },
  neutro: { abre: ['Vocês passaram a tarde juntos.', 'O programa foi simples.', '{n} sugeriu o lugar.'], corpo: ['e a conversa foi se alongando', 'e a tarde passou rápido', 'e ninguém quis encerrar cedo'], fecha: ['Foi bom.', 'Um dia comum, bem aproveitado.'] }
};

export const AGRADECER_TOM: Record<TomDaPessoa, { abre: string[]; corpo: string[] }> = {
  timido: { abre: ['{n} ficou vermelh{o}.', '{n} baixou os olhos.', '{n} sorriu para o chão.'], corpo: ['e murmurou que não era nada', 'e mudou de assunto', 'e guardou o agradecimento para si'] },
  desconfiado: { abre: ['{n} olhou de lado.', '"Por quê?", perguntou {n}.'], corpo: ['e esperou para ver o motivo', 'e disse que ainda ia cobrar o favor', 'e agradeceu seco'] },
  afetuoso: { abre: ['{n} te abraçou.', '{n} segurou sua mão.'], corpo: ['e disse que você nem precisava agradecer', 'e ficou com os olhos cheios', 'e prometeu estar lá do mesmo jeito'] },
  expansivo: { abre: ['{n} riu alto.', '{n} contou para a roda o que você fez.'], corpo: ['e fez questão que todo mundo ouvisse', 'e devolveu com um elogio ainda maior', 'e puxou outra história para continuar'] },
  brincalhao: { abre: ['"Ué, agora sou seu credor?", brincou {n}.', '{n} fez uma careta.'], corpo: ['e disse que a conta chega depois', 'e fingiu que estava anotando a dívida', 'e devolveu o agradecimento com uma piada'] },
  serio: { abre: ['{n} fez que sim com a cabeça.', '{n} respondeu com calma.'], corpo: ['e disse que ficou feliz de ter ajudado', 'e disse que ia retribuir quando fosse preciso', 'e voltou ao assunto com atenção'] },
  neutro: { abre: ['{n} respondeu com um sorriso.', '{n} ficou sem graça.'], corpo: ['e disse que faria de novo', 'e depois ficou contente', 'e lembrou de uma vez em que foi você'] }
};

export const TOM_CONFLITO: Record<TomDaPessoa, { abre: string[]; corpo: string[] }> = {
  timido: { abre: ['{n} ficou em silêncio, com o rosto vermelho.', '{n} baixou os olhos e engoliu a resposta.'], corpo: ['e só disse que precisava pensar', 'e deixou o assunto morrer sem concordar'] },
  desconfiado: { abre: ['{n} cruzou os braços.', '{n} rebateu com ironia.'], corpo: ['e perguntou quem tinha dito isso a você', 'e lembrou de outra vez em que você tinha faltado'] },
  afetuoso: { abre: ['{n} segurou sua mão antes de responder.', '{n} sentiu de verdade.'], corpo: ['e disse que não queria perder a relação por causa disso', 'e pediu para conversarem sem pressa'] },
  expansivo: { abre: ['{n} levantou a voz, animad{o} com a discussão.', '{n} respondeu na hora, sem pensar duas vezes.'], corpo: ['e chamou a atenção de todo mundo', 'e foi direto ao ponto, sem rodeios'] },
  brincalhao: { abre: ['{n} tentou fazer piada para aliviar.', '{n} riu e devolveu a provocação.'], corpo: ['e disse que a briga não valia o tempo', 'e prometeu cobrar a conta depois'] },
  serio: { abre: ['{n} ouviu sem interromper.', '{n} ficou séri{o}, medindo as palavras.'], corpo: ['e respondeu com argumentos, um por um', 'e disse que ia pensar no que você falou'] },
  neutro: { abre: ['{n} respondeu com calma.', '{n} não gostou, mas ouviu.'], corpo: ['e explicou o próprio lado', 'e pediu um tempo para conversar depois'] }
};

export const PROVOCA: Record<TomDaPessoa, { devolve: string[]; ignora: string[] }> = {
  timido: { devolve: ['{n} respondeu baixinho, mas respondeu, e todo mundo ouviu.', '{n} devolveu com um riso sem graça.'], ignora: ['{n} fingiu não ouvir e foi embora da sala.', '{n} ficou vermelho e não olhou mais para você.'] },
  desconfiado: { devolve: ['{n} devolveu com ironia afiada, medindo a sua reação.', '"Vai ficar nisso mesmo?", respondeu {n}, seco.'], ignora: ['{n} não deu o gosto de responder, e anotou mentalmente.', '{n} ignorou, mas nunca mais esqueceu.'] },
  afetuoso: { devolve: ['{n} riu e devolveu leve, sem querer briga de verdade.', '{n} respondeu com uma provocação carinhosa.'], ignora: ['{n} não entrou na brincadeira e perguntou se estava tudo bem.', '{n} deixou passar, com um olhar que pedia trégua.'] },
  expansivo: { devolve: ['{n} devolveu na hora, em voz alta, e a sala inteira riu.', '{n} aumentou a provocação e pediu plateia.'], ignora: ['{n} fingiu desinteresse, mas não parou de olhar para você.', '{n} saiu do assunto e tentou animar outra roda.'] },
  brincalhao: { devolve: ['{n} devolveu com uma piada melhor que a sua.', '{n} respondeu rindo e desafiou você para a revanche.'], ignora: ['{n} sorriu e disse que aquela você não ganhava.', '{n} fingiu que não tinha ouvido, de propósito.'] },
  serio: { devolve: ['{n} respondeu com um argumento, sem nenhum sorriso.', '"Não vou entrar nessa", disse {n}, e voltou ao assunto.'], ignora: ['{n} não respondeu, e a provocação morreu sozinha.', '{n} ficou em silêncio e foi cuidar do que importava.'] },
  neutro: { devolve: ['{n} devolveu, sem muito entusiasmo.', '{n} respondeu, e a conversa seguiu.'], ignora: ['{n} não respondeu.', '{n} mudou de assunto.'] }
};

export const ENCERRA: Record<TomDaPessoa, { magoou: string[]; aceitou: string[] }> = {
  timido: { magoou: ['{n} não disse nada e foi embora sem olhar para trás.', '{n} ficou calad{o} por um bom tempo, e depois pediu desculpas por algo que não fez.'], aceitou: ['{n} disse "tudo bem" baixinho, sem discutir.', '{n} concordou em silêncio e se despediu.'] },
  desconfiado: { magoou: ['{n} perguntou o que você ganhava com aquilo.', '"Eu já esperava", disse {n}, com um sorriso amargo.'], aceitou: ['"Se é assim, tá bom", disse {n}, sem surpresa.', '{n} disse que já tinha percebido.'] },
  afetuoso: { magoou: ['{n} chorou e pediu para pensarem juntos antes de decidir.', '{n} disse que não entendia, e perguntou o que tinha feito de errado.'], aceitou: ['{n} disse que ia sentir falta, e te deixou ir.', '{n} aceitou com tristeza e um abraço longo.'] },
  expansivo: { magoou: ['{n} gritou que você estava sendo injusto e saiu batendo a porta.', '{n} contou para todo mundo, aos berros, o que tinha acontecido.'], aceitou: ['{n} deu de ombros e disse que outro amigo aparece.', '"Tudo bem, então", disse {n}, já procurando outra roda.'] },
  brincalhao: { magoou: ['{n} tentou rir, mas a piada não saiu.', '{n} disse que não acreditava, e esperou você desmentir.'], aceitou: ['{n} brincou que ia cobrar a amizade depois.', '"Ok, mas não me esquece", riu {n}.'] },
  serio: { magoou: ['{n} disse que lamentava, e que a decisão era sua.', '{n} ouviu tudo e anotou, em tom calmo, as razões que você deu.'], aceitou: ['{n} disse que respeitava a decisão, sem mais.', '"Entendo", disse {n}, e se despediu com educação.'] },
  neutro: { magoou: ['{n} não gostou e não quis mais conversar naquele dia.', '{n} disse que não esperava aquilo.'], aceitou: ['{n} disse "tudo bem", e seguiu.', '{n} aceitou sem muita reação.'] }
};

export const DESCULPAS: Record<TomDaPessoa, { aceitas: string[]; em_parte: string[]; nao: string[] }> = {
  timido: { aceitas: ['{n} disse "tá bom" baixinho e não falou mais no assunto.', '{n} assentiu, sem olhar para você.'], em_parte: ['{n} agradeceu quase sem voz, e disse que precisava de um tempo.', '{n} ficou pensativ{o} e disse que ainda não sabia.'], nao: ['{n} não respondeu, e se afastou.', '{n} disse que não era hora de falar disso.'] },
  desconfiado: { aceitas: ['"Vamos ver", disse {n}, e ficou esperando a próxima atitude.', '{n} aceitou, mas anotou mentalmente a data.'], em_parte: ['{n} aceitou em parte e quer ver se vai se repetir.', '"Desculpa aceita, por enquanto", disse {n}.'], nao: ['"Desculpa não apaga nada", respondeu {n}, seco.', '{n} disse que não ia esquecer tão cedo.'] },
  afetuoso: { aceitas: ['{n} te abraçou e disse que estava tudo bem.', '{n} sorriu, aliviad{o}, e pediu que não repetisse.'], em_parte: ['{n} agradeceu, com a voz embargada, e disse que precisava de um tempo.', '{n} disse que queria, mas que doeu.'], nao: ['{n} chorou e disse que não sabia se conseguiria perdoar.', '{n} pediu que você se afastasse um pouco.'] },
  expansivo: { aceitas: ['{n} gritou "tá perdoado!" e puxou você para a roda.', '{n} aceitou na hora, com um tapinha nas costas.'], em_parte: ['{n} disse "tá, mas você me deve uma", rindo.', '{n} aceitou pela metade e mudou de assunto em voz alta.'], nao: ['{n} disse, alto, que desculpa não resolvia.', '{n} saiu da sala batendo a porta.'] },
  brincalhao: { aceitas: ['"Tá perdoado, mas você paga o almoço", brincou {n}.', '{n} fez um gesto de quem aceita e disse "agora você me deve uma".'], em_parte: ['"Meio perdoado. A outra metade você paga em piada", riu {n}.', '{n} disse que vai pensar, e ainda fez uma careta.'], nao: ['{n} tentou rir, mas a piada não saiu.', '"Essa eu não engulo", disse {n}, sem graça.'] },
  serio: { aceitas: ['{n} disse que aceitava, e que a conversa estava encerrada.', '"Entendi. Obrigad{o} por reconhecer", disse {n}.'], em_parte: ['{n} disse que aceitava a parte que cabia a você.', '"Vou considerar, mas não é imediato", disse {n}.'], nao: ['{n} disse que pedir desculpas não resolvia o que aconteceu.', '"Não agora", respondeu {n}, sem alterar o tom.'] },
  neutro: { aceitas: ['{n} disse "tudo bem", e seguiu.', '{n} aceitou sem muita reação.'], em_parte: ['{n} agradeceu e disse que levaria um tempo.', '{n} disse que ia pensar.'], nao: ['{n} disse que não era bem assim.', '{n} não aceitou por enquanto.'] }
};

export const REACAO_FAMILIA: Record<TomDaPessoa, { abre: string[]; corpo: string[]; bem: string[]; mal: string[] }> = {
  timido: { abre: ['{r} quase não falou.', '{r} ficou perto da cozinha, observando.', '{r} sorriu sem jeito para você.'], corpo: ['e só perguntou se você queria mais suco', 'e deixou o assunto com {p}', 'e pediu desculpas pela bagunça da mesa'], bem: ['Depois, mandou um "volte logo" pelo {p}.', 'No fim, ficou pensativ{o}, mas gostou.'], mal: ['Ficou na dele o resto da tarde.', 'Não disse nada, e isso pesou.'] },
  desconfiado: { abre: ['{r} observou cada gesto seu.', '{r} fez perguntas com cara de quem já sabia as respostas.', '{r} quis saber de onde você era.'], corpo: ['e pareceu avaliar cada resposta', 'e lembrou de uma história que não favorecia ninguém', 'e checou duas vezes o que você disse'], bem: ['No fim, admitiu que você não era tão ruim assim.', 'Deixou a porta aberta, com reservas.'], mal: ['Desconfiança que não saiu da mesa.', 'Você sentiu que ia precisar provar muito.'] },
  afetuoso: { abre: ['{r} te recebeu como se você já fizesse parte.', '{r} abraçou você antes de sentar.', '{r} já tinha guardado um prato para você.'], corpo: ['e contou histórias da infância de {p}', 'e não parou de oferecer comida', 'e perguntou o que você gostava de fazer'], bem: ['Mandou comida para levar, com um bilhete.', 'Na despedida, disse para voltar no próximo domingo.'], mal: ['Tentou ser gentil, mas era evidente que não tinha sido fácil.', 'Ainda assim, a despedida foi carinhosa.'] },
  expansivo: { abre: ['{r} falou alto desde a porta.', '{r} já te apresentou para os vizinhos.', '{r} puxou assunto com você antes de todo mundo.'], corpo: ['e contou o que {p} aprontou na infância', 'e fez piada com o jeito de {p}', 'e riu de cada resposta sua'], bem: ['Virou a melhor parte da tarde.', 'Saiu dizendo que ia te ligar.'], mal: ['Falou muito, mas o clima da mesa azedou.', 'Tentou animar a conversa e não teve jeito.'] },
  brincalhao: { abre: ['{r} zoou você na primeira frase.', '{r} fez uma brincadeira com {p} na frente de todo mundo.', '{r} te deu um apelido antes da sobremesa.'], corpo: ['e riu até de si mesm{o}', 'e provocou {p} sem parar', 'e propôs um jogo de cartas'], bem: ['Ficou combinado que você volta para a revanche.', 'O apelido pegou.'], mal: ['A piada ficou sem graça e ninguém riu.', 'A brincadeira passou do ponto.'] },
  serio: { abre: ['{r} cumprimentou com formalidade.', '{r} foi direto ao assunto: o que você faz da vida.', '{r} ouviu tudo sem interromper.'], corpo: ['e fez uma pergunta sobre planos', 'e comentou o assunto do dia', 'e perguntou sobre compromisso com {p}'], bem: ['No fim, reconheceu que você falou com firmeza.', 'Disse que a conversa tinha sido útil.'], mal: ['Não houve reprovação, só distância.', 'Saiu sem comentário, e ficou a sensação de avaliação.'] },
  neutro: { abre: ['{r} recebeu você com educação.', '{r} te deu boa-noite.', '{r} não deixou ninguém sem prato.'], corpo: ['e falou sobre a casa e o bairro', 'e perguntou o que {p} estava fazendo', 'e voltou ao assunto da família'], bem: ['Um almoço comum, que acabou bem.', 'Saiu com um convite para voltar.'], mal: ['Almoço de domingo, sem grande história.', 'Ficou um clima morno.'] }
};

/** O tom de quem está na cena (a primeira regra que cabe, nesta ordem). Função pura: nasce aqui para o motor-vida não depender do motor-textos. */
export function tomDaPessoa(p: Pessoa): TomDaPessoa {
  const t = p.temperamento;
  if (t.extroversao < -0.3) return 'timido';
  if (t.afabilidade < -0.25) return 'desconfiado';
  if (t.afabilidade > 0.35) return 'afetuoso';
  if (t.extroversao > 0.4) return 'expansivo';
  if (t.extroversao > 0.1 && t.abertura > 0.3) return 'brincalhao';
  if (t.abertura < -0.3) return 'serio';
  return 'neutro';
}
