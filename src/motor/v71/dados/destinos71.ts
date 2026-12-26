/**
 * VIDA 71 · os destinos do intercâmbio: oito casas, cada uma com a sua gente, a sua frase na porta, quatro cenas que só
 * acontecem ali (a vida sorteia três) e a sua despedida. A frase é escrita uma vez, em português, e cada palavra leva o
 * quanto de língua pede (`palavra~40`): a tela cobre as que passam do que você já entende.
 *
 * Nos textos: {m} e {p} são os adultos da casa, {f} é quem tem a sua idade (ou perto), {x} é a amizade de fora da casa,
 * {o} é a sua concordância, {eu} o seu nome, {cria} quem cria você, {terra} a sua cidade.
 */
import type { Genero } from '../../tipos';

/** O que muda: língua, a casa de lá, a amizade de lá, a saudade. */
export type EfFora71 = { l?: number; casa?: number; ami?: number; sau?: number };
export interface OpFora71 { id: string; r: string; /** O que se sabe quando se entendeu a frase, e quando não. */ bem: string; mal: string; eb: EfFora71; em: EfFora71; tb: string; tm: string; /** Pede um objeto da mala. */ se?: string }
export interface Cena71 { id: string; q: 0 | 1 | 2 | 3; s: string; p: string; ops: OpFora71[]; /** Só nestas etapas do ano (0 é a chegada). */ em?: number[]; desde?: number }
export interface Destino71 {
  id: string; pais: string; cidade: string; lingua: string; preco: number; frio?: true; sul?: true;
  casa: [{ g: Genero; idade: number; faz: string }, { g: Genero; idade: number; faz: string }, { g: Genero; idade: number; faz: string }];
  x: Genero; porque: string; janela: 'neve' | 'chuva' | 'sol' | 'monte';
  porta: Cena71; cenas: Cena71[]; adeus: Cena71;
  /** A porta de antes de um costume existir: vale até o ano. */
  antes?: { ate: number; porta: Cena71 };
}
const op = (id: string, r: string, bem: string, mal: string, eb: EfFora71, em: EfFora71, tb: string, tm = tb, se?: string): OpFora71 => ({ id, r, bem, mal, eb, em, tb, tm, ...(se ? { se } : {}) });

export const DESTINOS71: Destino71[] = [
  { id: 'montana', pais: 'US', cidade: 'Bozeman', lingua: 'inglês', preco: 52000, frio: true, janela: 'monte', x: 'feminino',
    casa: [{ g: 'masculino', idade: 47, faz: 'Cria os dois filhos sozinho e cuida de cavalos' }, { g: 'feminino', idade: 71, faz: 'A mãe dele, da casa ao lado' }, { g: 'masculino', idade: 16, faz: 'Dirige desde os quatorze' }],
    porque: 'Montanha, cavalo e uma casa sem mãe, com avó do lado',
    porta: { id: 'us_porta', q: 0, s: 'Aqui ninguém bate~52 na porta . Se tiver fome~34 , abra~28 . Se tiver medo~48 do vento~56 , também .', p: '{m} tirou o chapéu, pôs o chapéu de volta e falou apontando para a geladeira.', ops: [
      op('abrir', 'Abrir a geladeira ali mesmo', 'Foi o que ele disse', 'Ele apontou para ela', { casa: 9 }, { casa: 6 }, '{m} bateu palma uma vez. {f} disse que o anterior levou três semanas para abrir.', 'Era isso mesmo, e você não sabia. {f} disse que o anterior levou três semanas.'),
      op('bater', 'Bater na porta do quarto, por educação', 'É o costume da sua casa', 'Na dúvida, educação', { casa: 3 }, { casa: 2 }, 'Você bateu em porta aberta o mês inteiro. Eles passaram a responder "pode entrar, prefeito".')] },
    cenas: [
      { id: 'us_como_vai', q: 3, s: 'Oi , como vai~18 ? Não precisa~46 parar , todo mundo só responde~42 "bem" e segue~50 .', p: 'No corredor da escola, a décima pessoa do dia perguntou como você ia. Você contou, com detalhes. {x} puxou você pela manga.', ops: [
        op('rir', 'Passar a responder só "bem"', 'Não era uma pergunta', 'Ela imitou a sua cara', { ami: 9, l: 3 }, { ami: 6, l: 2 }, 'Você treinou no espelho: "bem", andando. {x} aprovou o ritmo.'),
        op('contar', 'Continuar contando a verdade', 'De propósito, agora', 'Se perguntam, você responde', { ami: 13 }, { ami: 7, sau: 3 }, 'Virou costume. Em novembro, três pessoas paravam no corredor só para saber como você estava de verdade.')] },
      { id: 'us_gracas', q: 1, em: [1, 2], s: 'Cada um diz~18 uma coisa~22 que quer agradecer~44 . Pode ser pequena~36 . Ano passado~40 , ele agradeceu~46 o caminhão~38 .', p: 'Quinta-feira, peru do tamanho de uma criança, onze pessoas de mãos dadas. {p} começou, e a roda vem vindo na sua direção.', ops: [
        op('verdade', 'Agradecer a cadeira na mesa', 'A vez é sua', 'Todos olharam para você, então é a sua vez', { casa: 14, sau: -4 }, { casa: 9 }, 'Ninguém falou por um segundo. {p} apertou a sua mão até doer e passou a vez.', 'Saiu "obrigado cadeira". {p} entendeu melhor do que se a frase estivesse certa.'),
        op('peru', 'Agradecer o peru', 'Pequena, como ela disse', 'É o que está na frente', { casa: 8 }, { casa: 8 }, '{m} levantou o copo para o peru. O caminhão perdeu o posto.'),
        op('casa', 'Falar de {cria}', 'Vai dar um nó', 'É a única frase que você sabe inteira', { casa: 11, sau: 8 }, { casa: 9, sau: 9 }, 'A sua voz falhou no meio. Alguém empurrou o purê para perto, que é o jeito deles.')] },
      { id: 'us_neve', q: 0, em: [2, 3], s: 'Hoje não tem escola~18 . A neve~26 fechou~40 a estrada~36 . Os cavalos~30 não sabem~42 disso .', p: 'Seis da manhã, tudo branco. {m} já estava de botas e pôs outro par na sua frente.', ops: [
        op('cavalos', 'Calçar as botas', 'Os cavalos comem do mesmo jeito', 'Botas são botas', { casa: 13, l: 3 }, { casa: 10, l: 3 }, 'Você quebrou o gelo do bebedouro com um machado menor que o dele. Um cavalo encostou o focinho no seu ombro e ficou.'),
        op('dormir', 'Voltar para a cama', 'Dia sem aula é dia sem aula', 'Não teve ônibus, isso você viu', { casa: -4 }, { casa: -3 }, '{f} fez a sua parte e a dele. Não reclamou. Contou os baldes em voz alta.'),
        op('neve', 'Ir à neve com {f} depois do trato', 'Primeiro os cavalos', 'Ele apontou para fora duas vezes', { casa: 7, ami: 5, sau: -5 }, { casa: 6, ami: 5 }, 'Vocês desceram o morro numa tampa de tonel. A volta era a pé, e valeu as onze vezes.')] },
      { id: 'us_carro', q: 2, em: [1, 3], s: 'Eu dirijo~28 , você olha~20 os veados~54 . Se um aparecer~46 , grita~50 . Sempre vem outro~44 atrás~48 .', p: 'Já escurecia. {f} pegou a chave da caminhonete e falou sério pela primeira vez no ano.', ops: [
        op('gritar', 'Vigiar o mato e gritar', 'E esperar o segundo', 'Você vigia, seja lá o quê', { casa: 7, ami: 9 }, { casa: 5, ami: 6 }, 'Veio um. Você gritou, ele freou. Veio o segundo. {f} pagou o seu lanche.', 'Você gritou para uma caixa de correio, um cachorro e um veado. {f} disse que uma em três já servia.'),
        op('conversar', 'Contar de {terra} para passar o tempo', 'Ele precisa de olhos, não de rádio', 'Ele falou "você" e "olha": deve querer conversa', { ami: 3 }, { ami: 4, casa: -2 }, 'Ele freou por conta própria, bem em cima. Vocês ficaram parados vendo cinco veados atravessar, um por um, sem pressa.')] }],
    adeus: { id: 'us_adeus', q: 0, s: 'O cavalo~26 cinza~50 vai procurar~44 você amanhã~22 . Eu também~40 , mas ele não disfarça~66 .', p: 'No aeroporto pequeno, {m} segurou a sua mala por mais tempo que o necessário.', ops: [
      op('chapeu', 'Pedir o chapéu dele', 'Ele estava esperando você pedir', 'É a palavra que você sabe', { casa: 9 }, { casa: 8 }, 'Ele já tinha outro no carro, do seu número.'),
      op('abraco', 'Abraçar', 'Não há o que traduzir', 'Não precisa de palavra', { casa: 7 }, { casa: 7 }, '{m} deu três tapas nas suas costas. O terceiro demorou.')] } },

  { id: 'quebec', pais: 'CA', cidade: 'Rimouski', lingua: 'francês', preco: 41000, frio: true, janela: 'neve', x: 'masculino',
    casa: [{ g: 'feminino', idade: 45, faz: 'Professora de primário' }, { g: 'masculino', idade: 49, faz: 'Conserta barcos' }, { g: 'feminino', idade: 17, faz: 'Divide o banheiro com você, com cronômetro' }],
    porque: 'O rio parece mar, e o frio chega a 25 negativos',
    porta: { id: 'qc_porta', q: 0, s: 'A casa é sua~55 . Quando a saudade~72 doer~66 , me acorde~60 . Não importa~58 a hora~30 .', p: '{m} segurou as suas duas mãos na porta e disse uma coisa comprida, devagar, olhando no olho.', ops: [
      op('sorrir', 'Sorrir e agradecer', 'É o que dá para dizer com um nó na garganta', 'Serve para quase tudo', { casa: 8, sau: -4 }, { casa: 4 }, '{m} viu que você tinha entendido e apertou as suas mãos mais uma vez.', '{m} pareceu satisfeita. Você guardou o som da frase para entender depois.'),
      op('oito', 'Responder "às oito, obrigad{o}"', 'Uma piada, com a hora dela', 'Você ouviu alguma coisa sobre hora', { casa: 7 }, { casa: 6 }, '{m} riu e bateu na sua porta às oito em ponto. Pelo resto do ano.')] },
    cenas: [
      { id: 'qc_fantasia', q: 2, em: [1], s: 'Amanhã~18 todo mundo vai fantasiado~50 para a escola . Menos~38 o último~34 ano . Nós~22 somos do último~34 ano .', p: 'Fim de outubro. {f} falou da porta do ônibus da escola, já indo embora, com uma abóbora no braço.', ops: [
        op('onca', 'Ir com fantasia de onça', 'De propósito, para fazer graça', 'Você ouviu "todo mundo"', { ami: 14 }, { ami: 7, sau: 7 }, 'Só você foi, e sabia. {x} pediu para ir de onça no ano seguinte.', 'Era a única onça do último ano. {f} tirou o lápis da bolsa e fez bigodes nela mesma, para serem duas.'),
        op('normal', 'Ir com a roupa de sempre', 'É o que o último ano faz', 'Na dúvida, melhor', { ami: 6 }, { ami: 3, l: 2 }, 'Você e o último ano inteiro entregaram balas para os pequenos. Você acertou o nome de quase todas.', 'Era para ir assim mesmo. Você passou o dia procurando a explicação no dicionário.')] },
      { id: 'qc_tomada', q: 1, em: [2], desde: 1955, s: 'Hoje~14 à noite , ligue~36 o carro na tomada~48 . Se esquecer~44 , ele só acorda~40 em abril~26 .', p: 'Véspera de Natal, 27 graus negativos. {p} saiu com {m} para buscar os avós e deixou um fio na sua mão.', ops: [
        op('carro', 'Ligar o fio no carro da garagem', 'O motor precisa dormir quente', 'É um fio. Tem uma tomada no carro', { casa: 13 }, { casa: 9 }, 'De manhã, foi o único carro da rua que pegou. {p} buzinou duas vezes, só para os vizinhos saberem.', 'Você ligou por eliminação. {p} conferiu, tirou a luva e apertou a sua mão.'),
        op('arvore', 'Usar o fio nas luzes da árvore', 'O carro fica sem', 'É Natal. Faz sentido', { casa: -5, sau: 3 }, { casa: -4, sau: 3 }, 'A árvore ficou linda. O carro não pegou por três dias, e a família foi à ceia a pé, em fila, seguindo {p}.'),
        op('mesa', 'Deixar o fio na mesa e subir', 'Está frio até para pensar', 'Amanhã alguém explica', { casa: -8, sau: 10 }, { casa: -7, sau: 11 }, 'A janela do quarto estava branca por dentro. Você escreveu o seu nome no gelo com o dedo.')] },
      { id: 'qc_cabana', q: 0, em: [3], s: 'Domingo~20 vamos à cabana~46 de açúcar~36 . Coma~30 pouco~34 antes~38 : lá se come até~42 doer~52 .', p: '{m} fechou a geladeira na sua frente, rindo, e contou nos dedos: ovo, presunto, feijão, panqueca.', ops: [
        op('jejum', 'Sair de casa em jejum', 'Ela avisou', 'A geladeira fechada foi clara', { casa: 12, sau: -6 }, { casa: 10, sau: -5 }, 'Tudo vinha com calda de bordo, até o feijão. Depois jogaram calda na neve e enrolaram num palito. Você contou do feijão para {cria} três vezes.'),
        op('cafe', 'Tomar café reforçado antes', 'Vai sobrar comida no prato', 'Domingo é dia de passeio longo', { casa: 3 }, { casa: 4 }, 'Você já tinha comido quatro torradas. Lá eram sete pratos. {p} terminou os seus, um por um, sem reclamar.'),
        op('som', 'Levar o seu instrumento', 'Lá alguém sempre toca colher', 'Domingo é dia de música em qualquer língua', { casa: 14, ami: 6 }, { casa: 14, ami: 6 }, 'Um senhor tocava duas colheres no joelho. Você entrou no terceiro compasso, e as mesas foram para o canto.', undefined, 'som')] },
      { id: 'qc_rio', q: 1, em: [1, 3], s: 'O barco~24 sai com a maré~58 , não com o relógio~44 . Hoje a maré~58 é às cinco~30 .', p: '{p} vai testar um motor no rio e chamou você. Apontou para a água, depois para a cama, depois para a água.', ops: [
        op('cedo', 'Pôr o despertador às quatro e meia', 'A maré não espera', 'Você resolveu que era cedo', { casa: 13, l: 3 }, { casa: 11, l: 3 }, 'O rio ficou cor-de-rosa. {p} desligou o motor para vocês ouvirem uma baleia respirar, longe.'),
        op('sete', 'Descer às sete, com o café', 'É a hora de gente', 'Ninguém sai antes disso', { casa: -4 }, { casa: 1 }, 'O barco já voltava. {p} mostrou a maré baixa com a mão, sem brabeza, e dividiu o café.')] }],
    adeus: { id: 'qc_adeus', q: 1, s: 'Ninguém~48 vai~20 mexer~62 no seu quarto . Volte~50 antes~42 que eu fique velho~56 .', p: 'No aeroporto, {p} carregou a mala sozinho e falou olhando para o painel dos voos.', ops: [
      op('abraco', 'Abraçar', 'Você entendeu cada palavra', 'Não precisa de palavra', { casa: 8 }, { casa: 6 }, '{p} não é de abraço. Demorou um pouco para soltar.'),
      op('lingua', 'Responder na língua dele', 'Você tem as palavras', 'Faltam palavras', { casa: 11 }, { casa: 9 }, 'Você disse que a casa tinha cheiro de casa. Ele procurou os óculos no bolso, e os óculos estavam no rosto.', 'Saiu "eu volto casa". Ele corrigiu o verbo e concordou com a cabeça.')] } },

  { id: 'verona', pais: 'IT', cidade: 'Verona', lingua: 'italiano', preco: 44000, janela: 'chuva', x: 'feminino',
    casa: [{ g: 'feminino', idade: 46, faz: 'Vende tecidos por metro' }, { g: 'feminino', idade: 78, faz: 'A avó, que manda na cozinha' }, { g: 'feminino', idade: 16, faz: 'Vive com medo de prova oral' }],
    porque: 'Três mulheres, um apartamento e uma cozinha que não fecha',
    porta: { id: 'it_porta', q: 1, s: 'Está magr{o}~40 . Sente~24 . Primeiro~28 a gente come~18 , depois~32 pergunta~38 o nome .', p: '{p} abriu a porta, olhou você de cima a baixo e foi direto para o fogão.', ops: [
      op('sentar', 'Sentar', 'O nome fica para depois', 'Tem uma cadeira puxada', { casa: 9 }, { casa: 7 }, 'Vieram três pratos antes do seu nome. Quando você disse, {p} repetiu errado, e ficou assim para sempre.'),
      op('nome', 'Dizer o nome, em pé, como você ensaiou', 'Você treinou no avião', 'É a única frase pronta', { casa: 4 }, { casa: 4, l: 1 }, '{p} concordou, pôs a mão no seu ombro e empurrou você para a cadeira.')] },
    cenas: [
      { id: 'it_sorteio', q: 2, em: [1, 3], s: 'Amanhã~22 a professora chama~34 um nome por sorteio~58 . É prova~30 falada~46 , na frente~40 da turma .', p: 'No corredor do colégio, {f} juntou as mãos, olhou para o teto e falou como quem reza.', ops: [
        op('estudar', 'Passar a noite estudando com ela', 'Um dos nomes é o seu', 'Ela abriu o livro; você abriu também', { l: 8, ami: 6, casa: 3 }, { l: 7, ami: 5, casa: 3 }, 'Saiu o seu nome. Você falou de Garibaldi por quatro minutos, em pé, com um verbo só. A turma bateu na mesa.'),
        op('legal', 'Dizer "que legal!" e ir dormir', 'E contar com a sorte', 'Parecia um convite', { l: 2, sau: 4 }, { l: 3, sau: 7 }, 'Saiu o nome de {f}. Ela falou bem. Você devia essa a ela.', 'Saiu o seu nome. Você achou que fosse um prêmio e foi até a frente sorrindo. {f} tapou os olhos.')] },
      { id: 'it_prato', q: 0, em: [2], s: 'A avó~18 vai pôr~38 mais no seu prato~24 . Se você limpar~52 o prato , ela põe~42 de novo~34 .', p: 'Almoço de Natal, doze pessoas, terceiro prato. {m} falou no seu ouvido enquanto {p} vinha com a travessa.', ops: [
        op('limpar', 'Limpar o prato', 'Você sabe o que acontece', 'Em casa sempre deu certo', { casa: 13, sau: -4 }, { casa: 12, sau: -2 }, 'Você sabia, e limpou mesmo assim. Foram cinco pratos. {p} passou a chamar você de net{o}.', 'A travessa voltou. Você limpou de novo. A travessa voltou de novo. Foram cinco pratos, e {p} passou a chamar você de net{o}.'),
        op('canto', 'Deixar um pouco no canto', 'É o sinal de que você parou', 'Você já não aguenta mais', { casa: 9 }, { casa: 5 }, '{p} olhou o cantinho do prato, olhou {m} e riu. Alguém tinha contado o segredo.', 'Funcionou, e você não soube por quê. {p} perguntou três vezes se você estava doente.'),
        op('som', 'Buscar o instrumento antes do doce', 'Ninguém serve comida a quem está tocando', 'É melhor que o quarto prato', { casa: 15, sau: -9 }, { casa: 15, sau: -9 }, 'Um tio que ninguém ouvia falar há anos cantou junto, em outra língua, na mesma melodia.', undefined, 'som')] },
      { id: 'it_greve', q: 0, em: [1, 3], s: 'Na sexta~26 tem greve~56 de trem . O último~40 volta às três~28 . Depois~32 , só a pé~50 .', p: 'Você ia a Veneza na sexta com {x}. {m} viu a sua mochila e levantou três dedos.', ops: [
        op('duas', 'Ir e voltar no trem das duas', 'Dá tempo, se for cedo', 'Três dedos: às três?', { ami: 12, l: 4 }, { ami: 6, casa: -3 }, 'Vocês viram a cidade correndo, com um sanduíche na mão, e pegaram o último trem em pé.', 'Vocês chegaram à estação às três e dez. {m} foi buscar as duas pessoas mais arrependidas do norte da Itália.'),
        op('noite', 'Voltar à noite, como combinado', 'Sem trem, vocês dormem lá', 'Ela deve estar desejando boa viagem', { ami: 13, casa: -10 }, { ami: 13, casa: -9 }, 'Não havia trem. Vocês dormiram na casa de uma tia de {x}, e {m} não dormiu em lugar nenhum.'),
        op('ficar', 'Ficar e ajudar {m} na loja', 'Dia sem trem é dia de freguês', 'Um dia de palavras novas', { casa: 10, l: 6 }, { casa: 9, l: 6 }, 'Você aprendeu onze nomes de tecido e um palavrão. {m} pediu para esquecer o palavrão.')] },
      { id: 'it_lobo', q: 3, em: [2, 3], s: 'Na boca~26 do lobo~48 ! E não diga~36 "obrigado" , que dá azar~62 . Diga~36 "que morra~54" .', p: 'Era a manhã da sua prova mais difícil. {x} gritou do outro lado da rua, com as mãos em volta da boca.', ops: [
        op('morra', 'Gritar de volta "que morra!"', 'É o jeito certo', 'Você repetiu a última palavra', { ami: 11, l: 5 }, { ami: 9, l: 4 }, 'Um senhor de bicicleta gritou junto, por solidariedade. Você passou com seis e meio.'),
        op('obrigado', 'Agradecer', 'Você não acredita em azar', 'Educação nunca fez mal', { ami: 3 }, { ami: 4, l: 1 }, '{x} levou as duas mãos à cabeça. A caneta estourou na terceira questão.')] }],
    adeus: { id: 'it_adeus', q: 1, s: 'Leve~34 o vidro~50 na mão , não na mala . E escreva~44 com letra~40 grande~22 , que eu leio~38 sozinha~46 .', p: 'Na porta, {p} pôs um vidro de molho embrulhado em jornal nos seus braços.', ops: [
      op('mao', 'Levar o vidro no colo a viagem inteira', 'Dezesseis horas de cuidado', 'Pelo jeito, não era para apoiar', { casa: 10 }, { casa: 9 }, 'O vidro chegou inteiro. {cria} cheirou, fechou e guardou para um dia especial.'),
      op('mala', 'Pôr na mala, entre as roupas', 'Ela avisou', 'É onde cabe', { casa: 2 }, { casa: 4 }, 'Todas as suas roupas cheiram a manjericão. Você demorou a lavar.')] } },

  { id: 'freiburg', pais: 'DE', cidade: 'Freiburg im Breisgau', lingua: 'alemão', preco: 47000, frio: true, janela: 'chuva', x: 'masculino',
    casa: [{ g: 'feminino', idade: 63, faz: 'Viúva, afina pianos' }, { g: 'masculino', idade: 66, faz: 'O vizinho de cima, que janta aqui às quartas' }, { g: 'masculino', idade: 19, faz: 'O neto, que está aprendendo padaria' }],
    porque: 'Uma casa pequena, silenciosa e cheia de regras com motivo',
    antes: { ate: 1990, porta: { id: 'de_porta_antes', q: 0, s: 'Sapato~18 aqui . Casaco~34 ali , guarda-chuva~46 lá , e este gancho~58 é só~34 para a chave~40 do porão~66 .', p: '{m} mostrou quatro ganchos na parede antes de mostrar o seu quarto.', ops: [
      op('anotar', 'Desenhar os ganchos no caderno', 'Um para cada coisa', 'Os ganchos você entendeu', { casa: 8, l: 2 }, { casa: 7, l: 2 }, '{m} corrigiu o desenho. O do porão ficava mais alto. Você soube ali que vocês iam se dar bem.'),
      op('sorrir', 'Concordar e resolver depois', 'Você decora com o tempo', 'Serve para quase tudo', { casa: 3 }, { casa: 1 }, 'No primeiro sábado, o seu casaco apareceu dobrado em cima da cama, com um bilhete educado.')] } },
    porta: { id: 'de_porta', q: 0, s: 'Sapato~18 aqui . Vidro~36 ali , papel~24 lá , e este balde~58 é só~34 para o que apodrece~70 .', p: '{m} mostrou quatro lixeiras de cores diferentes antes de mostrar o seu quarto.', ops: [
      op('anotar', 'Desenhar as lixeiras no caderno', 'Uma cor para cada coisa', 'As cores você entendeu', { casa: 8, l: 2 }, { casa: 7, l: 2 }, '{m} corrigiu o desenho. O balde era mais verde. Você soube ali que vocês iam se dar bem.'),
      op('sorrir', 'Concordar e resolver depois', 'Você decora com o tempo', 'Serve para quase tudo', { casa: 3 }, { casa: 1 }, 'No primeiro sábado, {m} devolveu uma casca de banana à sua mesa, com um bilhete educado.')] },
    cenas: [
      { id: 'de_meia', q: 2, em: [1, 3], s: 'Meia~34 três quer dizer~28 duas~24 e trinta~38 . Não três e trinta~38 . Todo mundo erra~46 uma vez~32 .', p: 'Combinaram de se ver na praça às "meia três". {f} disse isso com farinha até o cotovelo, e saiu.', ops: [
        op('duas', 'Chegar às duas e meia', 'Meia hora para as três', 'Chegar cedo não ofende ninguém', { ami: 7, casa: 7, l: 4 }, { ami: 6, casa: 6, l: 4 }, '{f} chegou no mesmo segundo que você. Vocês apertaram a mão, como dois relógios.'),
        op('tres', 'Chegar às três e meia', 'Você confundiu na última hora', 'Meia, três: três e meia', { casa: -2, l: 3 }, { casa: 1, l: 4 }, '{f} tinha esperado uma hora, sentado, com dois pães. O seu estava frio, e era o melhor pão da sua vida.')] },
      { id: 'de_domingo', q: 1, em: [1, 2, 3], desde: 1980, s: 'Domingo~20 é silêncio~36 . Nem martelo~60 , nem vidro~36 no lixo~44 , nem samba~10 .', p: 'Domingo, dez da manhã. {p} desceu do andar de cima de gravata e falou da porta, baixinho.', ops: [
        op('andar', 'Convidar {p} para andar na floresta', 'É o que se faz no domingo', 'Ele estava de gravata: parecia convite', { casa: 11, l: 5 }, { casa: 10, l: 5 }, 'Foram onze quilômetros. {p} sabia o nome de cada árvore e esperou você repetir todos.'),
        op('fone', 'Pôr os fones e dançar sem barulho', 'Samba silencioso', 'Ele fez um gesto de volume', { casa: 5, sau: -4 }, { casa: 4, sau: -4 }, 'O chão rangeu no ritmo. {p} contou depois que acompanhou com o pé, em segredo.'),
        op('vidro', 'Levar as garrafas para a rua, já que é cedo', 'Você esqueceu do vidro', 'Alguma coisa sobre vidro', { casa: -6 }, { casa: -4, l: 3 }, 'Cada garrafa ecoou no quarteirão inteiro. Seis janelas se abriram. Você aprendeu a palavra "domingo".')] },
      { id: 'de_piano', q: 0, em: [2, 3], s: 'Esta tecla~52 está meio~34 tom~56 abaixo~48 . Feche~38 os olhos~26 e me diga~36 quando subir~46 .', p: '{m} levou você para afinar o piano de uma escola. Sentou, bateu a mesma nota seis vezes e olhou para você.', ops: [
        op('ouvir', 'Fechar os olhos e escutar', 'É só dizer quando', 'Ela fechou os dela primeiro', { casa: 14, l: 3 }, { casa: 11, l: 3 }, 'Você disse "agora". Ela conferiu no diapasão e não falou nada, o que nela é um elogio enorme.'),
        op('som', 'Mostrar a nota no seu instrumento', 'Você conhece essa nota', 'Dá para falar sem falar', { casa: 16, sau: -6 }, { casa: 16, sau: -6 }, 'Vocês ficaram meia hora perguntando e respondendo com uma nota só. A diretora fechou a porta para não atrapalhar.', undefined, 'som'),
        op('janela', 'Esperar no corredor', 'Trabalho dela', 'Parecia uma coisa séria', { casa: -2 }, { casa: 0 }, 'Pelo vidro da porta, dava para ver as costas dela, muito retas, batendo a mesma nota.')] },
      { id: 'de_pao', q: 2, em: [2], s: 'Às quatro~30 da manhã~22 a rua é nossa~38 . Quem ajuda~34 a fazer~26 o pão~16 escolhe~50 o primeiro~28 .', p: 'Dezembro. {f} acendeu a luz do corredor e jogou um avental em cima da sua cama.', ops: [
        op('ir', 'Ir', 'E escolher o primeiro pão', 'O avental tem o seu nome', { casa: 11, ami: 5, sau: -5 }, { casa: 10, ami: 5, sau: -4 }, 'O forno era a única luz da rua. Você escolheu o mais torto, que tinha sido o seu.'),
        op('dormir', 'Cobrir a cabeça', 'Quatro da manhã não existe', 'Alguém errou de quarto', { casa: -2 }, { casa: -1 }, 'O pão chegou à mesa às sete, com uma etiqueta: "feito sem {eu}".')] }],
    adeus: { id: 'de_adeus', q: 0, s: 'Eu não sei~20 falar~18 essas coisas~22 . Afinei~56 o piano~24 do seu quarto . Está pronto~36 para quando você voltar~32 .', p: 'Na plataforma, {m} conferiu o horário do trem, o do relógio e o seu casaco.', ops: [
      op('volto', 'Prometer uma data', 'Ela vai anotar', 'Data ela entende', { casa: 10 }, { casa: 8 }, 'Ela anotou na agenda, a tinta, na folha de daqui a três anos.'),
      op('aperto', 'Apertar a mão dela com as duas', 'É o tamanho certo', 'É o costume da casa', { casa: 8 }, { casa: 7 }, 'O trem saiu no minuto. Ela andou um pouco ao lado, coisa que nunca tinha visto ninguém fazer.')] } },

  { id: 'iwata', pais: 'JP', cidade: 'Iwata', lingua: 'japonês', preco: 56000, janela: 'sol', x: 'feminino',
    casa: [{ g: 'feminino', idade: 44, faz: 'Enfermeira do turno da noite' }, { g: 'masculino', idade: 74, faz: 'O avô, que cuida de um pé de caqui' }, { g: 'masculino', idade: 16, faz: 'Remador, dorme sentado' }],
    porque: 'Três gerações, uma mesa baixa e uma ordem para o banho',
    porta: { id: 'jp_porta', q: 1, s: 'O chinelo~40 da casa fica~28 aqui . O do banheiro~46 , lá . Eles nunca~50 se encontram~64 .', p: '{p} esperava de joelhos na entrada, com dois pares de chinelos à frente, muito sério.', ops: [
      op('trocar', 'Trocar os sapatos e olhar os pares', 'Cada um no seu lugar', 'Tirar o sapato, isso você sabia', { casa: 8 }, { casa: 6 }, 'Você acertou o primeiro. {p} inclinou a cabeça dois centímetros. {f} disse depois que aquilo era muito.'),
      op('banheiro', 'Aparecer na sala com o chinelo errado', 'Você se distraiu', 'Um chinelo é um chinelo', { casa: 2 }, { casa: 5 }, 'A sala inteira olhou para os seus pés. {p} riu até ter que se sentar.')] },
    cenas: [
      { id: 'jp_chotto', q: 0, em: [1, 2], s: 'Domingo~26 é um pouco~38 … difícil~58 .', p: 'Você perguntou se podia trazer sete colegas no domingo. {m} puxou o ar entre os dentes, sorriu e parou no meio da frase.', ops: [
        op('nao', 'Dizer que fica para outro dia', '"Um pouco difícil" é um não inteiro', 'Ela não terminou, e isso disse alguma coisa', { casa: 12, l: 3 }, { casa: 9, l: 3 }, '{m} soltou o ar. Na quarta, sem você pedir, havia sete tigelas na mesa.'),
        op('sim', 'Agradecer e chamar os sete', 'Você ouviu o que quis', 'Ela disse "um pouco": deve ser um pouco sim', { casa: -9, ami: 6 }, { casa: -5, ami: 7, l: 3 }, 'Vieram. {m} tinha saído do plantão às sete e serviu chá para todos, de pé, sem parar de sorrir.')] },
      { id: 'jp_limpeza', q: 3, em: [1, 3], s: 'Aqui não tem~18 faxineiro~54 . Cada grupo~34 limpa~36 uma parte~32 . A nossa~28 é a escada~44 .', p: 'Tocou o sinal, e ninguém saiu. {x} amarrou um pano na cabeça e pôs outro na sua mão.', ops: [
        op('limpar', 'Limpar a escada', 'Todos limpam, até quem manda', 'Um pano explica bastante', { ami: 12, l: 4 }, { ami: 10, l: 4 }, 'Vocês apostaram corrida de pano até o segundo andar. O diretor passou varrendo e desejou boa sorte.'),
        op('sair', 'Ir para casa, porque tocou', 'Você tinha treino', 'Tocou, acabou', { ami: -5 }, { ami: -3, l: 2 }, 'No dia seguinte, havia um pano dobrado na sua mesa, com o seu nome em caligrafia caprichada.')] },
      { id: 'jp_banho', q: 1, em: [2], s: 'A visita~38 entra primeiro~36 . Lave-se~42 fora~32 , e deixe~40 a água quente~30 para os outros~34 .', p: 'Noite fria. {p} abriu a porta do banho com um gesto de quem abre um teatro. A água fumegava.', ops: [
        op('fora', 'Lavar-se no banquinho antes de entrar', 'A água é de todos', 'Tem um banquinho, deve servir para isso', { casa: 11, sau: -4 }, { casa: 9, sau: -3 }, 'Você ficou até o pescoço, olhando o vapor. Do lado de fora, {p} perguntou se estava bom, e estava.'),
        op('sabao', 'Entrar com sabonete e tudo', 'Hoje a banheira é sua', 'Banho é banho', { casa: -7 }, { casa: -3, l: 3 }, 'A espuma chegou ao corredor. {p} esvaziou, encheu de novo e esperou uma hora. Ninguém falou disso, nunca, com muita força.')] },
      { id: 'jp_festival', q: 3, em: [1], s: 'A nossa sala~22 vai vender~36 macarrão~34 na festa~28 da escola . Você grita~48 , porque não tem vergonha~60 .', p: 'A escola está virada do avesso, com lanternas até no telhado. {x} pôs uma faixa na sua testa.', ops: [
        op('gritar', 'Gritar o cardápio na porta', 'É para isso que chamaram você', 'Ela apontou para a sua boca', { ami: 13, l: 6 }, { ami: 12, l: 6 }, 'Você errou a palavra, e o erro vendeu mais que a palavra. A fila deu a volta no pátio.'),
        op('cozinhar', 'Pedir para ficar na chapa', 'Atrás da fumaça ninguém vê', 'A chapa não fala', { ami: 7 }, { ami: 7 }, 'Você queimou os primeiros nove. O décimo, {x} fotografou.'),
        op('receita', 'Vender também a receita de casa', 'Dois pratos, uma fila só', 'Isso você sabe dizer com as mãos', { ami: 14, sau: -7 }, { ami: 14, sau: -7 }, 'Acabou antes do macarrão. Uma avó pediu o papel, copiou e guardou na manga.', undefined, 'receita')] }],
    adeus: { id: 'jp_adeus', q: 1, s: 'O caqui~50 demora~48 oito anos~20 para dar~38 fruta~34 . Plantei~46 um para você . Não tenha pressa~58 .', p: '{p} levou você ao quintal na última manhã. Ao lado da árvore velha, havia um galho fino, com uma fita.', ops: [
      op('regar', 'Regar o galho', 'Oito anos', 'Tem um regador', { casa: 12 }, { casa: 10 }, 'Vocês regaram sem falar. No portão, a família ficou acenando até o carro virar a esquina, e um pouco depois.'),
      op('curvar', 'Curvar-se até embaixo', 'É o obrigado mais comprido', 'Você viu fazerem', { casa: 10 }, { casa: 9 }, '{p} se curvou mais. Você se curvou mais ainda. {f} teve que separar os dois.')] } },

  { id: 'patzcuaro', pais: 'MX', cidade: 'Pátzcuaro', lingua: 'espanhol', preco: 33000, janela: 'sol', x: 'masculino',
    casa: [{ g: 'feminino', idade: 52, faz: 'Tem uma venda na frente de casa' }, { g: 'masculino', idade: 55, faz: 'Pesca no lago e toca trompete' }, { g: 'feminino', idade: 15, faz: 'A quarta de sete, com festa marcada' }],
    porque: 'Sete filhos, um lago e nenhuma porta fechada',
    porta: { id: 'mx_porta', q: 0, s: 'Você é o oitavo~46 . Não sei~20 onde vai dormir~28 , mas com fome~26 não vai .', p: '{m} abraçou você antes da mala tocar o chão. Atrás dela havia muita gente, e não parava de chegar.', ops: [
      op('contar', 'Perguntar o nome de cada um', 'Você tem sete para decorar', 'Nome se pergunta apontando', { casa: 9, l: 2 }, { casa: 8, l: 2 }, 'Você acertou quatro. Os outros três trocaram de lugar de propósito.'),
      op('dormir', 'Perguntar onde fica a cama', 'Ela acabou de dizer que não sabe', 'Você está de pé há vinte horas', { casa: 4 }, { casa: 4 }, 'Ficava num quarto com mais três, perto da janela. A de {f} era a de cima, e ela ronca.')] },
    cenas: [
      { id: 'mx_ahorita', q: 1, em: [1, 3], s: 'Agorinha~24 mesmo~26 eu volto~30 . Se ficar tarde~40 , jante~36 sem mim~44 . Se ficar cedo~42 , também .', p: '{p} disse que levava você ao lago "agorinha" e saiu com uma rede no ombro. São nove da manhã.', ops: [
        op('viver', 'Ir viver o seu dia', '"Agorinha" pode ser quinta-feira', 'Ele levou a rede, então vai demorar', { casa: 7, ami: 8 }, { casa: 6, ami: 7 }, 'Ele voltou às sete da noite e disse "viu? agorinha". Vocês saíram de barco com a lua.'),
        op('esperar', 'Esperar na porta', 'Você tem o dia todo', '"Agorinha" é logo', { casa: 3, sau: 3 }, { casa: 5, sau: 5 }, 'A rua inteira passou e puxou conversa. Às sete, quando ele chegou, você já conhecia vinte pessoas e uma cabra.')] },
      { id: 'mx_pimenta', q: 2, em: [1, 2, 3], s: 'Não arde~38 . Quer dizer~28 : não arde~38 para nós~30 . Tenha leite~24 perto~32 .', p: '{f} serviu o seu prato, pôs um molho verde por cima e esperou. A mesa inteira esperou.', ops: [
        op('pouco', 'Provar uma gota', 'Com o leite do lado', 'Doze pessoas olhando é um aviso', { casa: 7 }, { casa: 7 }, 'Uma gota bastou para você ver o seu passado. {m} empurrou o leite sem comentar.'),
        op('tudo', 'Comer como eles comem', 'É questão de honra', 'Ela disse "não"', { casa: 12, sau: -3 }, { casa: 9 }, 'Você chorou, suou e pediu mais. {p} foi buscar o trompete.', 'Você chorou, suou e correu para o tanque. Voltou aplaudid{o}.'),
        op('receita', 'Oferecer um prato seu amanhã', 'E esconder o molho', 'Mudar de assunto com comida', { casa: 13, sau: -8 }, { casa: 13, sau: -8 }, 'Comeram tudo e puseram o molho verde em cima. {p} disse que agora, sim, estava pronto.', undefined, 'receita')] },
      { id: 'mx_mortos', q: 0, em: [1], s: 'Hoje eles vêm~26 jantar~32 . Ponha~34 a foto~20 de quem você sente falta~42 . Tem lugar~28 .', p: 'Começo de novembro. A sala está cheia de flores laranja, velas e retratos. {m} pôs uma cadeira vazia na sua frente.', ops: [
        op('foto', 'Pôr o nome de alguém seu num papel', 'Quem já se foi, ou quem está longe', 'Tem retratos e uma vela sobrando', { casa: 14, sau: -9 }, { casa: 12, sau: -6 }, 'Perguntaram do que essa pessoa gostava de comer. Você disse, e às dez da noite o prato estava lá.'),
        op('ajudar', 'Ajudar com as flores até o cemitério', 'O caminho é para eles acharem a casa', 'Todo mundo está levando flor', { casa: 10, l: 3 }, { casa: 9, l: 3 }, 'O cemitério estava aceso e cheio de gente comendo. Alguém contava piada para um tio que já se foi.'),
        op('quarto', 'Ficar no quarto', 'Hoje, não', 'Você não sabe se pode entrar', { sau: 8 }, { sau: 9, casa: -2 }, '{f} deixou um pão doce na porta, em forma de osso, com o seu nome em açúcar.')] },
      { id: 'mx_quinze', q: 2, em: [2, 3], s: 'Você vai ser um dos quatorze~40 . Tem que valsar~54 , subir~32 a escada~34 e não rir~28 .', p: '{f} faz quinze anos no sábado. Ela segurava uma lista, uma fita métrica e a sua cintura.', ops: [
        op('valsa', 'Ensaiar todas as noites no quintal', 'Dançar, subir e ficar séri{o}', 'Pela fita métrica, tem roupa', { casa: 12, ami: 6 }, { casa: 11, ami: 6 }, 'Você pisou no vestido uma vez. {f} pisou em você duas, de propósito, no compasso.'),
        op('som', 'Tocar uma música com {p}', 'Ele no trompete, você no que trouxe', 'Festa sem música não existe', { casa: 15, sau: -6 }, { casa: 15, sau: -6 }, 'Vocês ensaiaram uma e tocaram onze. O padrinho pagou a décima segunda com um chapéu.', undefined, 'som'),
        op('rir', 'Aceitar e deixar para ver na hora', 'Sábado está longe', 'Ela falou rápido, você disse sim', { casa: 3, ami: 4 }, { casa: 5, ami: 5 }, 'Você subiu a escada errada, com o par errado. Alguém fotografou, e pedem para ver todo ano.')] }],
    adeus: { id: 'mx_adeus', q: 0, s: 'Aqui não se diz~22 adeus~18 . Diz-se~22 "até logo~30" , mesmo~36 que o logo~30 demore~44 anos .', p: 'A família inteira foi à rodoviária, com almoço para seis num pano amarrado.', ops: [
      op('logo', 'Dizer "até logo" para cada um, pelo nome', 'Os sete, sem trocar nenhum', 'Os nomes você sabe', { casa: 11 }, { casa: 9 }, 'Você acertou os sete. {m} disse que agora você podia ir.'),
      op('pano', 'Pedir para ficar com o pano', 'Assim tem que voltar para devolver', 'O pano é bonito', { casa: 9 }, { casa: 7 }, '{m} fez que não entendeu e deu mais um nó.')] } },

  { id: 'dunedin', pais: 'NZ', cidade: 'Dunedin', lingua: 'inglês', preco: 58000, sul: true, frio: true, janela: 'chuva', x: 'masculino',
    casa: [{ g: 'feminino', idade: 58, faz: 'Tosquia ovelhas e dirige o ônibus da escola' }, { g: 'masculino', idade: 61, faz: 'Marido dela, quase surdo, joga xadrez por carta' }, { g: 'feminino', idade: 18, faz: 'Vizinha, passa mais tempo aqui do que lá' }],
    porque: 'Um casal sem filhos, oitocentas ovelhas e vento de verdade',
    porta: { id: 'nz_porta', q: 0, s: 'O quarto é quente~32 , o resto~44 da casa não . Meia~30 é para dormir~28 . Descalço~50 pode ir a qualquer lugar~36 .', p: '{m} dirigiu uma hora sem falar, parou para uma ovelha passar e disse tudo de uma vez na porta.', ops: [
      op('descalco', 'Tirar o sapato e a meia', 'Pode, até no mercado', 'Ela estava descalça', { casa: 8 }, { casa: 7 }, 'O chão era gelado. {m} olhou os seus pés e pôs a chaleira no fogo.'),
      op('casaco', 'Perguntar pelo aquecedor', 'Ela acabou de explicar', 'Está oito graus aqui dentro', { casa: 2 }, { casa: 3 }, '{p} entregou um cobertor, uma bolsa de água quente e um gato, nessa ordem.')] },
    cenas: [
      { id: 'nz_prato', q: 2, em: [1, 2, 3], s: 'Sábado~20 tem festa~18 no salão~38 . Traga~34 um prato~26 . Cheio~44 , viu ?', p: '{f} avisou da cerca, já montando na bicicleta. O vento levou metade da frase.', ops: [
        op('cheio', 'Levar um prato de comida', '"Traga um prato" é isso', 'Ninguém leva louça vazia a uma festa', { ami: 9, casa: 6 }, { ami: 8, casa: 6 }, 'Você levou bolinhos. Um senhor comeu sete e perguntou de que ovelha eram.'),
        op('vazio', 'Levar um prato', 'Vazio, de piada', 'Devem ter pouca louça', { ami: 10 }, { ami: 6, casa: 3 }, 'Você entrou no salão com um prato limpo na mão. {f} riu tanto que passou o prato pela festa, e ele voltou cheio.'),
        op('receita', 'Levar a receita de casa', 'Cheio, e com nome para explicar', 'Comida sempre serve', { ami: 13, sau: -7, casa: 5 }, { ami: 13, sau: -7, casa: 5 }, 'Pediram o nome três vezes. Virou o prato oficial do salão, com sotaque.', undefined, 'receita')] },
      { id: 'nz_cordeiro', q: 0, em: [3], s: 'Este a mãe~18 não quis~42 . Mamadeira~54 de três~24 em três horas~26 . Ele agora~22 é seu .', p: 'Setembro, chuva de lado. {m} entrou com uma coisa molhada dentro do casaco e pôs no seu colo.', ops: [
        op('noite', 'Dormir na cozinha com o cordeiro', 'De três em três horas', 'Ele está tremendo', { casa: 14, sau: -7 }, { casa: 12, sau: -6 }, 'No quarto dia, ele levantou e caiu. No quinto, levantou e comeu a sua lição de inglês.'),
        op('turnos', 'Dividir os turnos com {p}', 'Ele não ouve o relógio, mas não dorme', 'Você pediu ajuda por gestos', { casa: 11, l: 4 }, { casa: 9, l: 3 }, '{p} jogou xadrez com você às três da manhã. Perdeu uma vez, e você acha que foi pelo cordeiro.')] },
      { id: 'nz_surdo', q: 1, em: [1, 2], s: 'Fale~18 do lado~28 esquerdo~46 . Do direito~42 , eu só~22 finjo~58 .', p: 'Há um mês você conta a {p} o seu dia no jantar, e ele concorda com tudo. Hoje {p} puxou a sua cadeira para o outro lado.', ops: [
        op('contar', 'Contar o mês inteiro de novo', 'Agora ele ouve', 'Se mudou de lado, é por algum motivo', { casa: 13, l: 6 }, { casa: 10, l: 6 }, 'Ele fez onze perguntas. Discordou de você em quatro coisas que tinha aprovado antes.'),
        op('xadrez', 'Pedir para ele ensinar o xadrez', 'Não precisa de ouvido', 'O tabuleiro estava do lado esquerdo', { casa: 10 }, { casa: 9 }, 'Uma partida por carta, contra um homem da Islândia, está no nono ano. Ele deixou você fazer um lance.')] },
      { id: 'nz_vento', q: 3, em: [2, 3], s: 'Se a porta do carro~22 voar~46 , você paga~34 a cerveja~28 . Pode ser refrigerante~40 .', p: 'No alto do morro, o vento inclinava as árvores e você. {x} gritou, com a mão na maçaneta.', ops: [
        op('segurar', 'Segurar a porta com as duas mãos', 'Porta de carro voa mesmo', 'Ele segurava a dele assim', { ami: 9 }, { ami: 7 }, 'A porta ficou. O seu boné atravessou a baía.'),
        op('abrir', 'Abrir logo, que está frio', 'O que pode acontecer?', 'Ele falou de refrigerante', { ami: 6 }, { ami: 8, l: 3 }, 'A porta bateu na frente do carro com um barulho que o vale inteiro ouviu. Você pagou refrigerante para seis.')] }],
    adeus: { id: 'nz_adeus', q: 0, s: 'O cordeiro~50 vai virar~38 ovelha~42 e esquecer~44 você . Nós~20 não .', p: '{m} parou o ônibus da escola na frente do aeroporto, com nove crianças dentro, e desceu.', ops: [
      op('buzina', 'Pedir para ela buzinar', 'As crianças estão esperando isso', 'É a palavra que você sabe', { casa: 9 }, { casa: 8 }, 'Ela buzinou durante um minuto inteiro. {p} ouviu, do lado direito.'),
      op('abraco', 'Abraçar', 'Ela não esperava', 'Não precisa de palavra', { casa: 9 }, { casa: 8 }, 'Cheirava a lã e a óleo de motor. Você ia sentir esse cheiro de novo, anos depois, numa rua qualquer.')] } },

  { id: 'belfast', pais: 'GB', cidade: 'Belfast', lingua: 'inglês', preco: 56000, frio: true, janela: 'chuva', x: 'masculino',
    casa: [{ g: 'feminino', idade: 49, faz: 'Enfermeira da noite, dona do repolho' }, { g: 'masculino', idade: 58, faz: 'Marido dela, motorista de ônibus, canta alto' }, { g: 'feminino', idade: 14, faz: 'A filha, toca violão com três cordas' }],
    porque: 'Chuva todo dia, repolho quase todo dia e alguém cantando na cozinha',
    porta: { id: 'ie_porta', q: 0, s: 'Você está~18 pingando~52 . Entre~24 , sente~30 , coma~26 . Depois~30 você diz~22 o seu nome~16 .', p: '{m} abriu a porta de uniforme e com uma colher na mão. O cheiro era de repolho.', ops: [
      op('sentar', 'Sentar e comer molhad{o} mesmo', 'Foi a ordem que ela deu', 'A cadeira já estava puxada', { casa: 9 }, { casa: 7 }, 'Você comeu tudo. {m} entendeu que você amava repolho, e essa conta você paga até junho.'),
      op('nome', 'Dizer o nome primeiro', 'É o que se faz em casa', 'Uma palavra você reconheceu', { casa: 4, l: 2 }, { casa: 5, l: 2 }, '{p} repetiu o seu nome cantando. Ficou outro nome, e pegou.')] },
    cenas: [
      { id: 'ie_repolho', q: 0, em: [1, 2, 3], s: 'Mais~20 um pouco~26 ? Você come~26 tão~38 bem~18 . Fiz~36 o dobro~58 por sua causa~48 .', p: 'É a quarta noite seguida. {m} está de pé ao lado do seu prato, com a panela no quadril.', ops: [
        op('verdade', 'Dizer que não gosta de repolho', 'Ela dobrou a receita', 'Já dura quatro dias', { casa: 11, l: 5 }, { casa: 8, l: 6 }, '{m} ficou séria e chamou {p}. Os dois também não gostavam: cada um fazia pelo outro, há vinte anos.'),
        op('comer', 'Estender o prato', 'Ela está tão contente', 'Ela sorriu, você sorriu', { casa: 8 }, { casa: 7 }, 'Você recebeu a panela inteira. {f} chorou de rir dentro do guardanapo.'),
        op('receita', 'Cozinhar arroz e feijão amanhã', 'Em troca, por um dia', 'Mostrar é mais fácil que explicar', { casa: 13, sau: -8 }, { casa: 13, sau: -8 }, '{p} repetiu três vezes. {f} anotou "feijao" no caderno, sem acento e com um desenho.', undefined, 'receita')] },
      { id: 'ie_tempo', q: 3, em: [1, 3], s: 'Lindo~28 dia , não ? Parou~40 há quase~42 dez minutos~26 . Vista~50 o calção~62 .', p: 'O céu está cinza e o vento empurra as gaivotas para trás. {x} bateu no vidro com uma toalha no pescoço.', ops: [
        op('mar', 'Ir ao mar com ele', 'Para eles, isso é verão', 'Ele tem uma toalha sobrando', { ami: 12, sau: -4 }, { ami: 10, sau: -3 }, 'A água estava a onze graus. Você aprendeu uma palavra nova em cada passo, nenhuma para dizer na mesa.'),
        op('areia', 'Ficar na areia segurando as toalhas', 'Alguém precisa', 'Você preferiu não descobrir', { ami: 6 }, { ami: 6 }, 'Uma senhora de oitenta anos passou por você correndo, de maiô, e desejou coragem.')] },
      { id: 'ie_violao', q: 2, em: [2, 3], s: 'Falta~34 corda~54 , não falta~34 música~22 . Bata~46 o pé~30 , que o resto~44 vem .', p: '{f} está na escada com um violão velho no colo. Sobraram três cordas, e ela espera por você.', ops: [
        op('bater', 'Bater o pé e cantar junto', 'É só isso que ela pediu', 'Ela já está batendo o dela', { casa: 11, sau: -4 }, { casa: 10, sau: -4 }, 'Na terceira música, {p} apareceu cantando a letra errada com muita certeza.'),
        op('som', 'Buscar o que você trouxe', 'Agora são dois instrumentos', 'Ela apontou para o seu quarto', { casa: 15, sau: -7 }, { casa: 14, sau: -7 }, 'Vocês inventaram uma música de duas línguas. O refrão é "chuva", que todo mundo entendia.', undefined, 'som'),
        op('cordas', 'Comprar as cordas que faltam', 'Falta mesmo', 'Três buracos vazios se entendem', { casa: 12 }, { casa: 11 }, 'Ela trocou as cordas sem falar. Depois tocou baixinho, e {m} desceu a escada para ouvir.')] },
      { id: 'ie_onibus', q: 1, em: [1, 2, 3], s: 'Neste ônibus~20 todo mundo canta~26 . Quem não sabe~20 a letra~42 , paga~34 a passagem~40 .', p: 'Você entrou no ônibus de {p} sem querer. Ele fechou a porta, olhou pelo espelho e esperou.', ops: [
        op('brasil', 'Cantar uma da sua terra', 'Essa letra você sabe', 'O ônibus inteiro está olhando', { casa: 12, sau: -6, l: 2 }, { casa: 12, sau: -6, l: 3 }, 'No segundo refrão, dois bancos do fundo já cantavam os sons, sem as palavras. {p} perdeu uma parada.'),
        op('pagar', 'Pagar a passagem', 'É o que ele disse', 'Ele falou em pagar', { casa: 5 }, { casa: 5 }, '{p} devolveu a moeda no jantar, embrulhada na letra da música, para você estudar.')] }],
    adeus: { id: 'ie_adeus', q: 2, s: 'Vou~22 afinar~58 errado~38 . Aí~30 você tem que voltar~26 para arrumar~40 .', p: 'A mala não fecha, e {f} não sai do quarto. Quando sai, traz o violão e não olha para você.', ops: [
      op('promessa', 'Prometer que volta para afinar', 'Ela vai cobrar', 'Você entendeu "voltar"', { casa: 12 }, { casa: 10 }, 'Ela desafinou uma corda na sua frente, devagar, e trancou a porta para mais ninguém arrumar.'),
      op('piada', 'Fazer uma piada e abraçar rápido', 'Assim ninguém chora', 'Abraço todo mundo entende', { casa: 8 }, { casa: 8 }, 'Funcionou até a escada do avião.')] } },

  { id: 'brasil', pais: 'BR', cidade: 'Ilhéus', lingua: 'português', preco: 30000, sul: true, janela: 'sol', x: 'feminino',
    casa: [{ g: 'feminino', idade: 41, faz: 'Costura, vende bolo e sabe de tudo' }, { g: 'masculino', idade: 68, faz: 'O pai dela, barqueiro' }, { g: 'masculino', idade: 16, faz: 'Joga bola, toca pandeiro e chega atrasado' }],
    porque: 'Uma casa que recebe sem perguntar até quando',
    porta: { id: 'br_porta', q: 0, s: 'Pode entrar~20 , a casa é sua~36 . Não repare~52 na bagunça~58 . Já almoçou~28 ?', p: '{m} deu dois beijos, ou três, você perdeu a conta. A casa estava impecável.', ops: [
      op('nao', 'Dizer que ainda não almoçou', 'Era a resposta certa', 'Você entendeu a palavra "almoço"', { casa: 8 }, { casa: 7 }, 'Em quatro minutos havia comida para nove. {m} pediu desculpa por ser só aquilo.'),
      op('sim', 'Dizer que já almoçou', 'Por educação', 'Para não dar trabalho', { casa: 5 }, { casa: 5 }, 'Você almoçou de novo. Aqui, a pergunta não era uma pergunta.')] },
    cenas: [
      { id: 'br_pois', q: 3, em: [1, 2, 3], s: 'Pois não~40 quer dizer~28 sim . Pois sim~40 quer dizer~28 não . Já já~34 não quer dizer~28 nada .', p: 'Você perguntou se podia pagar no balcão. A moça disse "pois não". Você foi embora. {x} veio correndo atrás.', ops: [
        op('voltar', 'Voltar e pagar', '"Pois não" era um sim', 'Ela puxou você de volta', { ami: 9, l: 6 }, { ami: 8, l: 5 }, 'A moça do balcão riu e guardou o seu pão. {x} escreveu as três regras na sua mão, com caneta.'),
        op('usar', 'Responder "já já" e ver o que acontece', 'Você aprendeu depressa', 'Você repetiu o que ouviu', { ami: 12, l: 5 }, { ami: 9, l: 5 }, 'Ninguém cobrou nada pelo resto do dia. {x} disse que você já podia votar.')] },
      { id: 'br_passa', q: 2, em: [1, 3], s: 'Passa~26 lá em casa~14 qualquer~40 dia . Não , eu não disse~32 qual~38 dia .', p: 'Um colega de {f} se despediu com "passa lá em casa". Você está de banho tomado, com um presente na mão.', ops: [
        op('ir', 'Ir mesmo assim', 'Se convidou, convidou', 'Você tem o endereço', { ami: 11 }, { ami: 10, l: 2 }, 'A família levou um susto, pôs um prato a mais e não deixou você sair antes das onze. O colega ainda fala disso.'),
        op('perguntar', 'Perguntar a {f} o que era aquilo', 'Era carinho, não convite', 'Ele está rindo do seu cabelo', { casa: 6, l: 4 }, { casa: 6, l: 5 }, '{f} explicou que era um jeito de dizer tchau. Depois pensou, e levou você lá.')] },
      { id: 'br_junho', q: 0, em: [2], s: 'Você é o noivo~38 ou a noiva~38 . Chapéu~34 , remendo~58 e bigode~48 . É casamento~36 de mentira~42 .', p: 'Junho, bandeirinhas na rua inteira. {m} está com a boca cheia de alfinetes e a sua calça na mão.', ops: [
        op('casar', 'Aceitar o casamento', 'É de mentira', 'Tem bolo de milho', { casa: 12, ami: 8 }, { casa: 11, ami: 8, l: 3 }, 'Fugiram com o par antes do sim, e isso estava no roteiro. Só você não sabia do roteiro.'),
        op('fogueira', 'Pedir para cuidar da fogueira', 'Longe do altar', 'Fogo é igual em qualquer língua', { casa: 7, sau: -3 }, { casa: 7, sau: -3 }, 'Quarenta pessoas vieram conversar com quem cuidava do fogo. Você assou uma batata para cada uma.'),
        op('som', 'Tocar com {f} na quadrilha', 'Ele no pandeiro', 'Ele já entregou o pandeiro a alguém', { casa: 13, ami: 9 }, { casa: 13, ami: 9 }, 'Eram três músicas. Tocaram as três durante quatro horas, e ninguém reclamou.', undefined, 'som')] },
      { id: 'br_barco', q: 1, em: [1, 3], s: 'O mar~18 hoje está de mal~50 . Amanhã~22 ele pede~38 desculpa~44 . Vamos remendar~60 rede~34 .', p: 'O céu era azul, sem vento, e {p} amarrou o barco e sentou na sombra. Você tinha posto o calção.', ops: [
        op('rede', 'Sentar e aprender o nó', 'Ele sabe do mar', 'Ele não entrou no barco', { casa: 13, l: 5 }, { casa: 11, l: 5 }, 'Às três, o céu fechou de uma vez. {p} nem levantou os olhos da rede.'),
        op('nadar', 'Nadar sem sair do raso', 'Só até a cintura', 'O barco ficou, o mar está aí', { sau: -5, casa: 3 }, { sau: -5, casa: 2 }, '{p} ficou de pé na areia o tempo todo, fazendo de conta que olhava os barcos.')] }],
    adeus: { id: 'br_adeus', q: 0, s: 'Leva~26 mais um pedaço~34 . Leva~26 o bolo~20 . Leva~26 a forma~48 , depois~30 você devolve~50 .', p: '{m} começou a se despedir às nove. São onze e quinze, e vocês ainda estão no portão.', ops: [
      op('forma', 'Levar a forma', 'É o jeito dela de marcar a volta', 'Bolo você entendeu', { casa: 11 }, { casa: 9 }, 'A forma nunca foi devolvida, por acordo das duas partes.'),
      op('portao', 'Ficar mais dez minutos no portão', 'Aqui, a despedida é a melhor parte', 'Ninguém se mexe, então você também não', { casa: 9 }, { casa: 9 }, 'Foram mais quarenta. {p} contou uma história inteira com a chave do carro na mão.')] } }
];
export const destino71 = (id: string): Destino71 | undefined => DESTINOS71.find(d => d.id === id);

/* ------------------------------------------------------------------ a língua */
const ROMANCE = ['português', 'espanhol', 'italiano', 'francês'], GERMANICA = ['inglês', 'alemão', 'holandês', 'sueco', 'norueguês'];
const PERTO: Record<string, number> = { 'português>espanhol': 36, 'espanhol>português': 34, 'português>italiano': 22, 'espanhol>italiano': 27, 'italiano>espanhol': 30, 'italiano>português': 24, 'francês>italiano': 22, 'francês>espanhol': 22, 'francês>português': 16 };
/** Onde a língua começa para quem fala `falo`: quem já fala chega com quase tudo, e tropeça no sotaque e na gíria. */
export function comecoDaLingua71(falo: readonly string[], natal: string, lingua: string, ano: number, estudou: number): number {
  if (natal === lingua) return 70;
  if (falo.includes(lingua)) return 62;
  let base = PERTO[`${natal}>${lingua}`] ?? (ROMANCE.includes(natal) && ROMANCE.includes(lingua) ? 15 : GERMANICA.includes(natal) && GERMANICA.includes(lingua) ? 20 : lingua === 'japonês' ? (natal === 'mandarim' ? 12 : 4) : 6);
  if (lingua === 'inglês') base = Math.max(base, ano >= 1985 ? 20 : ano >= 1960 ? 14 : 8) + Math.round(estudou * 0.35);
  return Math.min(58, base);
}
export const pegaDaLingua71 = (natal: string, lingua: string): number => (natal === lingua ? 0.8 : PERTO[`${natal}>${lingua}`] ? 1.25 : lingua === 'japonês' ? 0.95 : 1.1);

export interface Palavra71 { t: string; d: number; sabe: boolean }
export const palavras71 = (s: string, L: number): Palavra71[] => s.split(' ').map(w => { const m = /^(.*?)~(\d+)(.*)$/.exec(w), d = m ? Number(m[2]) : 0; return { t: m ? m[1] + m[3] : w, d, sabe: d <= L }; });
/** Entendeu o bastante para decidir sabendo? */
export const entende71 = (s: string, L: number): boolean => { const p = palavras71(s, L).filter(x => x.d > 0); return !p.length || p.filter(x => x.sabe).length / p.length >= 0.7; };
