/**
 * VIDA 70 · INFÂNCIA: as situações da rua, as brincadeiras, as figurinhas e o amigo imaginário (só dados).
 *
 * Nas frases: {a} e {b} são crianças da turma ({oa}/{ob}: a terminação; {elea}/{eleb}: o pronome), {casa} é quem cuida de
 * você, {viz} é a vizinha da rua e {o} concorda com quem joga.
 */
import type { TipoMarco, Traco } from '../tipos';

export type Marca70 = 'assume' | 'escapa' | 'culpa' | 'junta' | 'segredo' | 'cuida' | 'inventa' | 'divide' | 'teima' | 'curioso' | 'leal' | 'palco' | 'colecao' | 'coragem'
  | 'medo_cachorro' | 'medo_escuro' | 'medo_agua' | 'medo_altura' | 'venceu_medo' | 'amigo_invisivel';

export interface Efeito70 {
  marca?: Marca70; tira?: Marca70;
  /** Ânimo, estresse, proximidade com {a} e {b}, atrito em casa. */
  h?: number; s?: number; a?: number; b?: number; casa?: number;
  jeito?: Partial<Record<Traco, number>>;
  /** O que {a} guarda disso. */
  l?: [string, TipoMarco];
}
export type Opcao70 = [rotulo: string, efeito: string, texto: string, e: Efeito70];
export interface Situacao70 {
  id: string; de: number; ate: number; t: string; sobre: string; ops: Opcao70[];
  desde?: number; fim?: number; lugar?: 'agua' | 'pequena' | 'grande';
  /** Só para quem ficou com esta marca. */
  pede?: Marca70;
  /** Quantas crianças da turma a cena usa. */
  n: 0 | 1 | 2;
}

export const SITUACOES70: Situacao70[] = [
  /* ---------------------------------------------------------------- dos 3 aos 5 */
  { id: 'parede', de: 3, ate: 5, n: 0, t: 'A parede da sala está branca demais', sobre: 'Você tem um giz de cera vermelho', ops: [
    ['Desenhar a família inteira', 'Alegria agora, bronca depois', 'Ficou todo mundo de mãos dadas, do rodapé até a altura do seu braço. {casa} brigou. O desenho ficou lá dois anos.', { h: 4, casa: 3, marca: 'inventa', jeito: { impulsividade: 1 } }],
    ['Pedir papel', 'Um elogio de {casa}', '{casa} deu um caderno velho. Você encheu as folhas dos dois lados.', { h: 2, casa: -2, jeito: { disciplina: 1 } }]] },
  { id: 'escuro3', de: 3, ate: 5, n: 0, t: 'Tem alguma coisa atrás da porta', sobre: 'De noite, com a luz apagada', ops: [
    ['Chamar {casa}', 'Colo garantido; o escuro continua escuro', '{casa} veio, olhou atrás da porta com cara séria e ficou até você dormir.', { h: 2, casa: -2, marca: 'medo_escuro', jeito: { familia: 1 } }],
    ['Levantar e olhar', 'Dá medo; pode passar', 'Era o casaco pendurado. Você deu boa noite para ele.', { h: 3, marca: 'coragem', jeito: { coragem: 1 } }],
    ['Cobrir a cabeça', 'A noite fica comprida', 'O sono só veio com a claridade.', { s: 4, marca: 'medo_escuro' }]] },
  { id: 'balde', de: 3, ate: 5, n: 1, t: '{a} quer o seu balde', sobre: 'E você quer a pá', ops: [
    ['Trocar', '{a} gosta de você', 'Vocês cavaram um buraco enorme e não disseram para quê.', { h: 3, a: 6, marca: 'divide', jeito: { generosidade: 1 }, l: ['Dividiram um balde e uma pá.', 'amizade'] }],
    ['Segurar com força', 'O balde fica; {a} chora', '{a} chorou, você chorou, e o balde ficou sozinho na areia.', { h: -2, a: -4, marca: 'teima', jeito: { generosidade: -1 } }],
    ['Brincar com os dois juntos', 'Um castelo a quatro mãos', 'Um enchia, o outro virava. Saíram onze torres.', { h: 4, a: 8, jeito: { sociabilidade: 1 }, l: ['Fizeram onze torres de areia.', 'amizade'] }]] },
  { id: 'cabelo', de: 3, ate: 5, n: 0, t: 'A tesoura ficou em cima da mesa', sobre: 'A sua franja está nos olhos', ops: [
    ['Cortar a própria franja', 'Resolve; ninguém vai gostar', 'Você resolveu. {casa} olhou, saiu da sala e voltou sem dizer nada. As fotos desse ano são as mais engraçadas.', { h: 3, casa: 3, jeito: { independencia: 1, impulsividade: 1 } }],
    ['Levar a tesoura para {casa}', 'Um abraço e a franja certa', '{casa} guardou a tesoura no alto e cortou a sua franja contando uma história.', { h: 2, casa: -3, jeito: { disciplina: 1 } }]] },
  { id: 'escolinha', de: 3, ate: 5, n: 1, t: 'O portão fechou e {casa} foi embora', sobre: 'Primeiro dia longe de casa', ops: [
    ['Chorar até alguém vir', 'Alguém vem', 'Quem veio foi {a}, com metade de um biscoito.', { h: 1, a: 8, l: ['Dividiu um biscoito com você no primeiro dia.', 'inicio'] }],
    ['Procurar outra criança parada no canto', 'Dois sozinhos', '{a} também não sabia onde pôr as mãos. Vocês ficaram de mãos dadas.', { h: 3, a: 9, marca: 'cuida', jeito: { empatia: 1 }, l: ['Ficaram de mãos dadas no primeiro dia.', 'inicio'] }],
    ['Fingir que já conhece tudo', 'Ninguém percebe o aperto', 'Você explicou o pátio inteiro a quem nunca tinha visto. Metade era inventada.', { s: 2, h: 2, marca: 'inventa', jeito: { independencia: 1 } }]] },
  { id: 'cachorro3', de: 3, ate: 6, n: 0, t: 'O cachorro da vizinha veio correndo', sobre: 'Ele é maior que você', ops: [
    ['Ficar parad{o}', 'Coração na boca', 'Ele cheirou você inteir{o}, espirrou e foi embora.', { h: 2, marca: 'coragem', jeito: { coragem: 1 } }],
    ['Sair correndo', 'Ele corre mais', 'Ele achou que era brincadeira. Você não achou.', { s: 4, marca: 'medo_cachorro' }],
    ['Estender a mão devagar', 'Pode dar certo', 'Ele lambeu a sua mão. {viz} disse que ele não fazia isso com ninguém.', { h: 4, marca: 'cuida', jeito: { empatia: 1 } }]] },
  { id: 'sopa', de: 3, ate: 5, n: 0, t: 'O prato tem uma coisa verde', sobre: '{casa} está olhando', ops: [
    ['Comer de olho fechado', 'Acaba rápido', 'Não era tão ruim. Você não contou isso a ninguém.', { h: 1, casa: -2, jeito: { coragem: 1 } }],
    ['Negociar três colheradas', '{casa} quer cinco', 'Ficaram em quatro. Foi o seu primeiro acordo.', { h: 2, marca: 'teima', jeito: { independencia: 1 } }],
    ['Esconder no bolso', 'Funciona até a hora do banho', 'O bolso contou tudo na hora do banho.', { h: 2, casa: 2, marca: 'escapa' }]] },
  { id: 'porque', de: 3, ate: 5, n: 0, t: 'Por que a lua vem atrás da gente?', sobre: 'Você já perguntou onze coisas hoje', ops: [
    ['Perguntar mais uma vez', 'Alguém vai ter de inventar', '{casa} disse que ela tem medo de ficar sozinha. Você passou a acenar.', { h: 3, casa: -1, marca: 'curioso' }],
    ['Descobrir sozinh{o}', 'Um teste no quintal', 'Você andou para a frente e para trás. Ela veio e voltou. Estava provado.', { h: 3, marca: 'curioso', jeito: { independencia: 1 } }]] },
  { id: 'brinquedo_loja', de: 3, ate: 6, n: 0, t: 'O brinquedo está na vitrine', sobre: 'E {casa} disse que hoje não', ops: [
    ['Deitar no chão da loja', 'Todo mundo vai olhar', 'Todo mundo olhou. Você saiu no colo, sem o brinquedo e sem a razão.', { h: -2, casa: 4, marca: 'teima', jeito: { impulsividade: 1 } }],
    ['Dar tchau para ele', 'Dói um pouco', 'Você deu tchau pelo vidro. {casa} apertou a sua mão.', { h: 1, casa: -3, jeito: { disciplina: 1 } }],
    ['Perguntar quando é o seu aniversário', 'Fica combinado sem combinar', '{casa} riu. Você contou os dias nos dedos e faltaram dedos.', { h: 2, casa: -1 }]] },
  { id: 'fantasia', de: 3, ate: 5, n: 1, t: 'Hoje você saiu de casa de capa', sobre: 'A capa é uma toalha', ops: [
    ['Salvar a rua inteira', '{a} pede uma capa também', 'Vocês salvaram dois gatos, um vaso e {viz}, que não estava em perigo.', { h: 5, a: 6, marca: 'inventa', l: ['Salvaram a rua de capa.', 'amizade'] }],
    ['Emprestar a capa', '{a} vai voar; você olha', '{a} deu três voltas no quintal. Depois devolveu, ainda voando.', { h: 2, a: 9, marca: 'divide', jeito: { generosidade: 1 }, l: ['Emprestou a capa.', 'apoio'] }]] },
  { id: 'poca', de: 3, ate: 5, n: 1, t: 'Choveu e a poça é funda', sobre: 'Você está de sapato novo', ops: [
    ['Pular com os dois pés', 'O sapato não volta igual', 'O barulho foi maior do que você esperava. O sapato secou duro.', { h: 5, a: 4, casa: 2, jeito: { impulsividade: 1 } }],
    ['Tirar o sapato antes', 'Pé gelado, sapato salvo', '{a} achou genial e tirou também. {casa} não entendeu os pés.', { h: 4, a: 4 }]] },
  { id: 'irmao_choro', de: 3, ate: 5, n: 1, t: '{a} caiu e o joelho está sangrando', sobre: 'Não tem adulto por perto', ops: [
    ['Soprar', 'É o que se sabe fazer', 'Você soprou até ficar tont{o}. {a} parou de chorar por educação.', { h: 2, a: 9, marca: 'cuida', jeito: { empatia: 1 }, l: ['Soprou o joelho machucado.', 'apoio'] }],
    ['Correr para chamar {viz}', 'Ela tem remédio que arde', '{viz} veio com um vidrinho. {a} preferia o sopro.', { h: 1, a: 5, jeito: { disciplina: 1 } }]] },
  { id: 'casinha', de: 3, ate: 6, n: 2, t: 'Quem vai ser o bebê?', sobre: 'Ninguém quer ser o bebê', ops: [
    ['Ser o bebê', 'A brincadeira começa', 'Você chorou tão bem que {viz} abriu a janela.', { h: 4, a: 5, b: 5, marca: 'palco' }],
    ['Dizer que o bebê é uma almofada', 'Todos concordam', 'A almofada foi a melhor aluna da família.', { h: 3, a: 4, b: 4, marca: 'inventa' }]] },

  /* ---------------------------------------------------------------- dos 6 aos 12 */
  { id: 'janela', de: 6, ate: 12, n: 1, t: 'A bola quebrou a janela de {viz}', sobre: 'Ninguém viu. Quase ninguém', ops: [
    ['Contar a verdade', 'Castigo curto', '{viz} fez você varrer os cacos. Depois deu bolo.', { h: 1, casa: 2, marca: 'assume', jeito: { coragem: 1 } }],
    ['Correr', 'Escapa hoje', 'Você passou um mês dando a volta no quarteirão.', { s: 3, marca: 'escapa' }],
    ['Dizer que foi {a}', '{a} vai saber', '{a} ficou de castigo e não contou que foi você. Isso foi pior.', { s: 4, a: -12, marca: 'culpa', l: ['Levou a culpa da janela no seu lugar.', 'traicao'] }]] },
  { id: 'nota', de: 7, ate: 12, n: 0, t: 'A prova voltou com uma nota feia', sobre: 'Precisa da assinatura de {casa}', ops: [
    ['Mostrar no jantar', 'Conversa séria', '{casa} assinou devagar e perguntou o que você não tinha entendido.', { s: 1, casa: 2, marca: 'assume', jeito: { disciplina: 1 } }],
    ['Assinar você', 'Se ninguém reparar', 'A letra ficou bonita demais. A professora guardou a prova e não disse nada. Você soube que ela soube.', { s: 5, marca: 'escapa' }],
    ['Esperar um dia de bom humor', 'Talvez nunca chegue', 'O dia bom chegou no domingo. A bronca também, mas menor.', { s: 2, casa: 1 }]] },
  { id: 'excluido', de: 6, ate: 12, n: 2, t: 'Ninguém escolheu {a} para o time', sobre: 'Os capitães são você e {b}', ops: [
    ['Escolher {a} primeiro', 'O time perde força', 'Vocês perderam de cinco. {a} fez o único gol, e contou por um ano.', { h: 3, a: 12, marca: 'junta', jeito: { empatia: 1 }, l: ['Você escolheu {a} primeiro.', 'apoio'] }],
    ['Escolher os melhores', 'Time forte', 'Vocês ganharam. {a} ficou sentad{oa} na calçada, olhando.', { h: 2, a: -7, b: 2 }],
    ['Propor times sorteados', '{b} vai reclamar', '{b} reclamou até o primeiro gol. Depois esqueceu.', { h: 2, a: 6, b: -2, marca: 'junta', jeito: { coragem: 1 } }]] },
  { id: 'segredo_a', de: 7, ate: 12, n: 2, t: '{a} contou um segredo', sobre: '{b} quer saber qual é', ops: [
    ['Não contar', '{b} fica de cara feia', '{b} parou de falar com você por dois dias. {a} soube, e nunca mais escondeu nada de você.', { a: 10, b: -4, marca: 'segredo', jeito: { independencia: 1 }, l: ['Você guardou o segredo.', 'apoio'] }],
    ['Contar baixinho', 'Só para {b}', 'Na segunda-feira, a escola toda sabia.', { s: 3, a: -12, b: 4, marca: 'culpa', l: ['Você contou o segredo.', 'traicao'] }],
    ['Inventar outro segredo', 'Resolve por hoje', '{b} saiu contando que {a} tem medo de borboleta. {a} achou graça.', { h: 3, a: 5, marca: 'inventa' }]] },
  { id: 'troco', de: 7, ate: 12, n: 0, t: 'O troco veio a mais', sobre: 'O homem da venda não percebeu', ops: [
    ['Devolver', 'Ele vai lembrar de você', 'Ele deu uma bala e o respeito. A bala acabou na esquina.', { h: 2, marca: 'assume', jeito: { generosidade: 1 } }],
    ['Comprar doce para todos', 'Alegria rápida', 'Todo mundo comeu. Você achou que o doce tinha gosto de troco.', { h: 2, s: 3, marca: 'culpa' }]] },
  { id: 'arvore', de: 6, ate: 12, n: 1, t: '{a} subiu na árvore e não sabe descer', sobre: 'São quatro galhos', ops: [
    ['Subir para ajudar', 'Alto para os dois', 'Agora eram dois lá em cima. Desceram juntos, um galho por vez.', { h: 3, a: 10, marca: 'coragem', jeito: { coragem: 1 }, l: ['Subiu na árvore para buscar.', 'apoio'] }],
    ['Ficar embaixo dizendo onde pôr o pé', 'Precisa de calma', 'Direita, esquerda, a outra direita. Chegou inteir{oa}.', { h: 2, a: 8, marca: 'cuida' }],
    ['Subir mais alto', 'Para mostrar que dá', 'Dava. Descer foi outra história, e desde então você olha para o chão antes de subir.', { s: 3, a: 1, marca: 'medo_altura', jeito: { impulsividade: 1 } }]] },
  { id: 'rio', de: 7, ate: 12, n: 2, lugar: 'agua', t: 'Todo mundo pulou na água', sobre: 'Menos você', ops: [
    ['Pular de olho fechado', 'Um segundo no ar', 'Você engoliu metade da água do mundo e quis ir de novo.', { h: 5, a: 4, b: 4, marca: 'coragem', jeito: { coragem: 1 } }],
    ['Dizer que está com frio', 'Ninguém insiste', '{a} saiu da água e ficou enrolad{oa} na toalha com você.', { a: 6, marca: 'medo_agua', l: ['Saiu da água para fazer companhia.', 'apoio'] }],
    ['Pedir a {a} que ensine', '{a} se sente importante', 'Primeiro o pé, depois o joelho. Em uma hora, você boiava.', { h: 3, a: 8, jeito: { sociabilidade: 1 } }]] },
  { id: 'novo', de: 6, ate: 12, n: 1, t: 'Chegou uma criança nova na rua', sobre: 'Fala diferente e ninguém chamou', ops: [
    ['Chamar para brincar', '{a} acha estranho', 'Ela sabia uma brincadeira que ninguém conhecia. Virou a brincadeira do mês.', { h: 4, a: 2, marca: 'junta', jeito: { sociabilidade: 1, empatia: 1 } }],
    ['Observar mais um pouco', 'Nada muda hoje', 'Você ficou olhando da janela. Ela também.', {}],
    ['Imitar o jeito de falar', 'A turma ri', 'A turma riu. Ela não. No caminho de casa, você também não achou mais graça.', { h: -1, a: 2, marca: 'culpa', jeito: { empatia: -1 } }]] },
  { id: 'briga_b', de: 6, ate: 12, n: 2, t: '{a} e {b} não se falam', sobre: 'Os dois querem você do seu lado', ops: [
    ['Ficar com {a}', '{b} vai sentir', '{b} mudou de calçada. Durou três semanas.', { a: 7, b: -9 }],
    ['Marcar brincadeira com os dois', 'Sem avisar nenhum', 'Eles se olharam feio por dez minutos. No décimo primeiro, a bola veio.', { h: 3, a: 6, b: 6, marca: 'junta', l: ['Você juntou os dois de novo.', 'reconciliacao'] }],
    ['Ficar em casa', 'Uma tarde sozinh{o}', 'Você leu um livro inteiro. Eles fizeram as pazes sem você.', { h: -1, jeito: { independencia: 1 } }]] },
  { id: 'dente', de: 6, ate: 8, n: 1, t: 'O dente está por um fio', sobre: '{a} tem uma ideia com a porta', ops: [
    ['Aceitar a ideia', 'Rápido, em teoria', 'A porta bateu, o dente voou e ninguém achou. {a} procura até hoje.', { h: 4, a: 7, marca: 'coragem', l: ['Arrancou o seu dente com a porta.', 'amizade'] }],
    ['Esperar cair', 'Mais uma semana de sopa', 'Caiu no meio de um pão. Você quase comeu.', { h: 1 }]] },
  { id: 'apelido', de: 7, ate: 12, n: 2, t: '{b} deu um apelido a você', sobre: 'Já pegou', ops: [
    ['Rir junto', 'O apelido perde a força', 'Você começou a assinar com ele. Em um mês, só {casa} usava o seu nome.', { h: 3, b: 5, jeito: { sociabilidade: 1 } }],
    ['Pedir para parar', '{b} pode ouvir', 'Você disse sem gritar. {b} ficou vermelh{ob} e parou.', { h: 1, b: 2, marca: 'coragem', jeito: { coragem: 1 } }],
    ['Dar um pior', 'Guerra de apelidos', 'O seu era melhor. {b} não achou.', { h: 1, b: -7, l: ['Você deu um apelido pior.', 'conflito'] }]] },
  { id: 'noite_fora', de: 7, ate: 12, n: 1, t: 'Dormir na casa de {a}', sobre: 'A primeira noite longe', ops: [
    ['Ficar até o fim', 'Uma noite inteira de conversa', 'Vocês combinaram de não dormir e dormiram às nove e meia.', { h: 5, a: 9, marca: 'coragem', jeito: { independencia: 1 }, l: ['A primeira noite fora foi na casa de {a}.', 'amizade'] }],
    ['Pedir para voltar às dez', '{casa} vai buscar', '{casa} chegou de casaco por cima do pijama. {a} disse que tudo bem.', { h: 1, a: 3, casa: -1, marca: 'medo_escuro', jeito: { familia: 1 } }]] },
  { id: 'bicho', de: 6, ate: 12, n: 1, t: 'Vocês acharam um passarinho no chão', sobre: 'Ele está vivo', ops: [
    ['Levar para casa numa caixa', '{casa} vai ter de concordar', 'Ele comeu na sua mão por nove dias. No décimo, voou sem olhar para trás.', { h: 4, a: 6, marca: 'cuida', jeito: { empatia: 1 }, l: ['Cuidaram de um passarinho.', 'amizade'] }],
    ['Pôr de volta no galho', 'A mãe dele pode vir', 'Vocês esperaram atrás do muro, sem respirar. Ela veio.', { h: 3, a: 5, marca: 'curioso' }]] },
  { id: 'peca', de: 6, ate: 12, n: 2, t: 'Vai ter teatro no quintal', sobre: 'Falta quem faça o papel principal', ops: [
    ['Fazer', 'Plateia de sete pessoas', 'Você esqueceu a fala e inventou outra. Foi a parte que mais aplaudiram.', { h: 5, a: 4, b: 4, marca: 'palco', jeito: { sociabilidade: 1 } }],
    ['Escrever a história', 'Todos obedecem à história', 'Tinha um dragão, um casamento e um erro de português em cada página.', { h: 4, a: 4, b: 4, marca: 'inventa' }],
    ['Cobrar os ingressos', 'Uma moeda cada', 'Sete moedas, divididas por cinco. Sobrou briga e sobraram duas.', { h: 2, a: 2, b: 2, jeito: { disciplina: 1 } }]] },
  { id: 'corrente', de: 8, ate: 12, n: 1, desde: 1920, t: 'Chegou uma carta de corrente', sobre: 'Copie sete vezes ou terá azar', ops: [
    ['Copiar as sete', 'Uma tarde inteira', 'Na quinta cópia, o azar já tinha chegado: a sua mão doía.', { s: 1 }],
    ['Rasgar na frente de {a}', '{a} arregala o olho', 'No dia seguinte você tropeçou. {a} disse "eu avisei" até o fim do ano.', { h: 3, a: 5, marca: 'coragem', jeito: { coragem: 1 } }]] },
  { id: 'fliperama', de: 9, ate: 12, n: 1, desde: 1982, fim: 2003, t: 'Uma ficha só no fliperama', sobre: 'E {a} também quer jogar', ops: [
    ['Dividir: uma vida cada', 'Joga metade', '{a} passou da fase que você nunca tinha passado. Vocês gritaram juntos.', { h: 4, a: 8, marca: 'divide', l: ['Dividiram a última ficha.', 'amizade'] }],
    ['Jogar e deixar {a} olhar', 'Joga inteira', 'Durou quatro minutos. {a} contou no relógio.', { h: 2, a: -3 }]] },
  { id: 'videogame', de: 7, ate: 12, n: 1, desde: 1988, t: '{a} ganhou um videogame', sobre: 'Tem um controle bom e um ruim', ops: [
    ['Ficar com o ruim', '{a} percebe', 'O botão de pular só funcionava com raiva. Você aprendeu a jogar com raiva.', { h: 3, a: 6, marca: 'divide' }],
    ['Revezar a cada partida', 'Regra é regra', 'Teve ata, juiz e recurso. Quase não teve jogo.', { h: 3, a: 4, jeito: { disciplina: 1 } }]] },
  { id: 'foto_grupo', de: 9, ate: 12, n: 2, desde: 2012, t: 'Uma foto sua foi para o grupo', sobre: 'Quem mandou foi {b}', ops: [
    ['Falar com {b} pessoalmente', 'Sem plateia', '{b} apagou e pediu desculpas olhando para o tênis.', { h: 1, b: 4, marca: 'coragem', jeito: { coragem: 1 } }],
    ['Mandar uma foto de {b}', 'Agora são dois', 'Os pais entraram no grupo. Ninguém ganhou.', { s: 4, b: -8, casa: 3, l: ['Trocaram fotos que não deviam.', 'conflito'] }],
    ['Contar a {casa}', 'Adulto resolve do jeito dele', '{casa} ligou para a casa de {b}. No dia seguinte o silêncio era educado.', { s: 2, b: -3, casa: -3, jeito: { familia: 1 } }]] },
  { id: 'dinheiro_achado', de: 6, ate: 12, n: 2, t: 'Vocês acharam uma carteira', sobre: 'Tem dinheiro e tem uma foto', ops: [
    ['Procurar o dono pela foto', 'Uma tarde de detetive', 'Bateram em nove portas. Na décima, o homem da foto abriu e chorou um pouco.', { h: 5, a: 5, b: 5, marca: 'assume', jeito: { generosidade: 1 }, l: ['Acharam o dono da carteira.', 'amizade'] }],
    ['Dividir por três', 'Ninguém conta nada', 'Vocês devolveram a carteira vazia embaixo da porta. A foto ficou com você na cabeça.', { h: 1, s: 4, a: 2, b: 2, marca: 'culpa' }]] },
  { id: 'mudanca_a', de: 7, ate: 12, n: 1, t: '{a} acha que vai se mudar', sobre: 'Ouviu os pais falando na cozinha', ops: [
    ['Combinar cartas', 'Uma promessa', 'Vocês escreveram as três primeiras adiantado. No fim, ninguém se mudou, e as cartas ficaram.', { h: 2, a: 10, marca: 'leal', l: ['Combinaram cartas para nunca perder contato.', 'promessa'] }],
    ['Fazer de conta que não ouviu', 'Dói menos', '{a} queria falar. Você chutou a bola.', { h: -1, a: -2 }],
    ['Esconder {a} no seu quarto', 'Plano com biscoitos', 'Durou até a hora do jantar. {casa} pôs mais um prato e ligou para os pais.', { h: 4, a: 9, marca: 'leal', l: ['Tentou esconder {a} no quarto.', 'amizade'] }]] },
  { id: 'pipa_presa', de: 7, ate: 12, n: 1, t: 'A pipa enroscou no fio de luz', sobre: '{a} quer subir no poste', ops: [
    ['Segurar {a} pela camisa', 'A pipa fica', '{a} ficou com raiva por uma hora. A pipa ficou lá até o Natal, desbotando.', { h: 1, a: 3, marca: 'cuida', jeito: { disciplina: 1 } }],
    ['Fazer outra', 'Papel, vareta e cola', 'A segunda voou melhor. Vocês puseram o nome da primeira.', { h: 4, a: 6, l: ['Fizeram uma pipa juntos.', 'amizade'] }]] },
  { id: 'cola', de: 8, ate: 12, n: 1, t: '{a} está sem saber nada da prova', sobre: 'E olhou para você', ops: [
    ['Empurrar a folha', 'Risco para os dois', 'A professora viu a folha andar. Duas notas zero, lado a lado.', { s: 4, a: 8, casa: 3, marca: 'leal', l: ['Tiraram zero no mesmo dia.', 'amizade'] }],
    ['Fingir que não viu', '{a} vai entender. Ou não', '{a} entregou a prova em branco e não esperou você na saída.', { a: -5, s: 1 }],
    ['Estudar com {a} para a próxima', 'Duas tardes', 'Na próxima, {a} tirou uma nota maior que a sua. Você fingiu que não ligou.', { h: 2, a: 9, marca: 'cuida', jeito: { disciplina: 1 }, l: ['Estudaram juntos.', 'apoio'] }]] },
  { id: 'casa_velha', de: 8, ate: 12, n: 2, t: 'Dizem que a casa da esquina é assombrada', sobre: 'O portão está aberto', ops: [
    ['Entrar até a sala', 'Dez passos', 'Tinha um piano, um sapato e um gato que levou a culpa por tudo.', { h: 4, a: 6, b: 6, marca: 'coragem', jeito: { coragem: 1 }, l: ['Entraram na casa da esquina.', 'amizade'] }],
    ['Ficar no portão contando o tempo', 'Alguém precisa', 'Você contou até trezentos. Eles saíram no quarenta, correndo.', { h: 2, a: 2, b: 2 }],
    ['Inventar quem morava lá', 'Assusta mais que entrar', 'A sua história foi tão boa que nem você quis passar por ali de noite.', { h: 3, a: 4, b: 4, marca: 'inventa' }]] },
  { id: 'avo_ajuda', de: 6, ate: 12, n: 0, t: '{viz} não consegue carregar as compras', sobre: 'Está na hora do jogo', ops: [
    ['Carregar', 'Perde o primeiro tempo', 'Ela contou que o marido também jogava. Tinha uma foto. Era o mesmo campo.', { h: 3, marca: 'cuida', jeito: { empatia: 1 } }],
    ['Prometer para depois', 'O jogo não espera', 'Quando você voltou, as sacolas já estavam lá dentro.', { s: 2 }]] },
  { id: 'presente', de: 6, ate: 12, n: 1, t: 'Hoje é aniversário de {a}', sobre: 'Você esqueceu', ops: [
    ['Dar uma coisa sua', 'Uma que faça falta', 'Você deu a sua bolinha azul, a melhor. {a} sabia que era a melhor.', { h: 2, a: 11, marca: 'divide', jeito: { generosidade: 1 }, l: ['Deu a bolinha azul.', 'presente'] }],
    ['Desenhar um cartão na hora', 'Cinco minutos', 'Saiu torto, com um bolo que parecia um chapéu. {a} pregou na parede.', { h: 2, a: 7, marca: 'inventa' }],
    ['Dizer que o presente está em casa', 'Dá tempo até segunda', 'Na segunda você levou. {a} já sabia, e agradeceu do mesmo jeito.', { s: 2, a: 1, marca: 'escapa' }]] },
  { id: 'pequena_fruta', de: 6, ate: 12, n: 2, lugar: 'pequena', t: 'As frutas do vizinho passaram do muro', sobre: 'Tecnicamente, estão na rua', ops: [
    ['Pegar só as da rua', 'Uma lei nova', 'O vizinho ouviu a explicação inteira e deu uma sacola.', { h: 3, a: 3, b: 3, jeito: { disciplina: 1 } }],
    ['Pular o muro', 'As de lá são melhores', 'Eram. O cachorro também achava.', { h: 4, a: 5, b: 5, marca: 'medo_cachorro', jeito: { impulsividade: 1 }, l: ['Correram do cachorro do vizinho.', 'amizade'] }]] },
  { id: 'grande_onibus', de: 9, ate: 12, n: 1, lugar: 'grande', desde: 1930, t: 'Vocês desceram no ponto errado', sobre: 'Ninguém conhece essa rua', ops: [
    ['Perguntar a uma senhora', '{casa} disse para não falar com estranhos', 'Ela andou com vocês até o ponto certo e esperou o ônibus chegar.', { h: 2, a: 5, jeito: { sociabilidade: 1 } }],
    ['Voltar a pé pelo caminho do ônibus', 'Longe', 'Duas horas. Vocês contaram para todo mundo como se fosse uma expedição.', { h: 4, a: 8, casa: 3, marca: 'coragem', jeito: { independencia: 1 }, l: ['Voltaram a pé de um lugar que ninguém conhecia.', 'amizade'] }]] },
  { id: 'mentira_viagem', de: 7, ate: 12, n: 2, t: 'Você disse que já viu a neve', sobre: '{b} pediu para contar', ops: [
    ['Contar com detalhes', 'Precisa lembrar de tudo depois', 'Teve urso. O urso foi demais.', { h: 3, s: 2, b: -2, marca: 'inventa' }],
    ['Admitir', 'Riem um pouco', 'Riram um pouco. {a} disse que também nunca tinha andado de avião, e que tinha mentido antes.', { h: 2, a: 7, marca: 'assume' }]] },
  { id: 'noite_estrela', de: 6, ate: 12, n: 1, t: 'Faltou luz no bairro inteiro', sobre: 'O céu apareceu', desde: 1910, ops: [
    ['Deitar no chão da rua com {a}', 'Até a luz voltar', 'Vocês deram nome a doze estrelas. Uma tinha o nome de {viz}.', { h: 5, a: 7, marca: 'curioso', l: ['Deram nome às estrelas.', 'ritual'] }],
    ['Contar histórias de medo', 'Depois ninguém dorme', 'A sua foi a pior. {a} dormiu de luz acesa, quando ela voltou.', { h: 3, a: 3, marca: 'palco' }]] },

  /* ---------------------------------------------------------------- o medo que ficou */
  { id: 'enfrenta_cachorro', de: 6, ate: 12, n: 1, pede: 'medo_cachorro', t: '{a} ganhou um filhote', sobre: 'E você ainda atravessa a rua por um latido', ops: [
    ['Sentar no chão e deixar vir', 'Pode acabar o medo', 'Ele dormiu no seu pé. Você ficou uma hora sem se mexer, para não acordar.', { h: 6, a: 6, tira: 'medo_cachorro', marca: 'venceu_medo', jeito: { coragem: 1 } }],
    ['Ver de longe', 'O medo fica', '{a} mostrou da janela, levantando a patinha dele.', { a: 2 }]] },
  { id: 'enfrenta_agua', de: 7, ate: 12, n: 1, pede: 'medo_agua', t: 'A turma vai nadar no sábado', sobre: '{a} prometeu não soltar a sua mão', ops: [
    ['Ir', 'Pode acabar o medo', '{a} soltou uma vez, sem avisar. Você só percebeu depois que já estava nadando.', { h: 6, a: 9, tira: 'medo_agua', marca: 'venceu_medo', l: ['Segurou a sua mão até você nadar.', 'apoio'] }],
    ['Levar o lanche e ficar na sombra', 'O medo fica', 'O lanche estava ótimo. Todo mundo disse isso, molhado.', { a: 1 }]] },
  { id: 'enfrenta_escuro', de: 6, ate: 12, n: 0, pede: 'medo_escuro', t: 'A lâmpada do seu quarto queimou', sobre: 'Só trocam amanhã', ops: [
    ['Contar até cem no escuro', 'Pode acabar o medo', 'No sessenta e dois, você já não lembrava do que era para ter medo.', { h: 5, tira: 'medo_escuro', marca: 'venceu_medo', jeito: { coragem: 1 } }],
    ['Dormir com {casa}', 'O medo fica', 'O colchão era pequeno. Ninguém reclamou.', { h: 2, casa: -1 }]] },
  { id: 'enfrenta_altura', de: 7, ate: 12, n: 1, pede: 'medo_altura', t: 'O escorregador grande do parque', sobre: '{a} está lá em cima, chamando', ops: [
    ['Subir sem olhar para baixo', 'Pode acabar o medo', 'Lá de cima dava para ver a sua casa. Você desceu e subiu mais nove vezes.', { h: 6, a: 5, tira: 'medo_altura', marca: 'venceu_medo', jeito: { coragem: 1 } }],
    ['Esperar embaixo', 'O medo fica', 'Você segurou os sapatos de todo mundo.', { a: 1 }]] }
];

/* ------------------------------------------------------------------ as brincadeiras */

export interface Brincadeira70 { id: string; nome: string; sobre: string; de: number; ate: number; desde?: number; fim?: number; lugar?: 'agua' | 'pequena' | 'grande' | 'neve'; pais?: string; forma?: number; cenas: [string, string] }
export const BRINCADEIRAS70: Brincadeira70[] = [
  { id: 'esconde', nome: 'Esconde-esconde', sobre: 'Quem conta não vale espiar', de: 4, ate: 12, forma: 1, cenas: ['Você se escondeu tão bem que foram jantar sem você.', '{a} contou até trinta pulando o quinze. Ninguém reclamou.'] },
  { id: 'pega', nome: 'Pega-pega', sobre: 'O poste é o lugar salvo', de: 3, ate: 11, forma: 2, cenas: ['Discutiram mais tempo sobre o poste do que correram.', '{a} pegou todo mundo. Duas vezes.'] },
  { id: 'casinha', nome: 'Casinha', sobre: 'Com panela de verdade, se deixarem', de: 3, ate: 8, cenas: ['A sopa era de terra e folha. Todos repetiram.', '{a} fez de conta que chegava cansad{oa} do trabalho, igualzinho a um adulto.'] },
  { id: 'blocos', nome: 'Empilhar e derrubar', sobre: 'Derrubar é a melhor parte', de: 3, ate: 6, cenas: ['A torre passou da sua cabeça. {a} derrubou com cuidado, a seu pedido.', 'Você construiu uma ponte. Um chinelo passou por baixo.'] },
  { id: 'musica', nome: 'Banda de panelas', sobre: 'Tampa é prato, colher é baqueta', de: 3, ate: 7, cenas: ['{viz} bateu palma no fim. Achou que tinha acabado.', 'O show durou o tempo da paciência dos vizinhos.'] },
  { id: 'roda', nome: 'Cantiga de roda', sobre: 'Uma puxa, as outras seguem', de: 3, ate: 9, fim: 2000, cenas: ['Ninguém sabia a segunda parte. Repetiram a primeira onze vezes.', '{a} rodou até cair sentad{oa}.'] },
  { id: 'amarelinha', nome: 'Amarelinha', sobre: 'Um risco de giz e uma pedra', de: 5, ate: 11, forma: 1, cenas: ['Você chegou ao céu sem pisar na linha. Teve testemunha.', 'Choveu no meio. O céu escorreu pela calçada.'] },
  { id: 'corda', nome: 'Pular corda', sobre: 'Entrar com ela batendo', de: 6, ate: 12, forma: 2, cenas: ['Vocês chegaram a oitenta e quatro. {a} conta que foram cem.', 'Entraram três de uma vez. Saíram em nó.'] },
  { id: 'gude', nome: 'Bolinha de gude', sobre: 'Vale perder a preferida', de: 6, ate: 12, fim: 2010, cenas: ['Você ganhou a olho-de-gato de {a} e devolveu no dia seguinte.', 'A poeira entrou até no bolso.'] },
  { id: 'piao', nome: 'Pião', sobre: 'O segredo está no barbante', de: 6, ate: 12, fim: 1995, cenas: ['Girou na palma da mão por quatro segundos inteiros.', '{a} ensinou o jeito de enrolar. Era o contrário do que você fazia.'] },
  { id: 'pipa', nome: 'Pipa', sobre: 'Longe dos fios', de: 6, ate: 12, forma: 1, cenas: ['Ela subiu até virar um ponto. Você deixou {a} segurar a linha.', 'A linha arrebentou. Vocês correram três ruas atrás.'] },
  { id: 'rolima', nome: 'Carrinho de rolimã', sobre: 'A ladeira e um freio de chinelo', de: 8, ate: 12, desde: 1930, fim: 2005, forma: 1, cenas: ['O freio era o seu pé. O chinelo não voltou.', '{a} desceu de costas para mostrar que dava. Dava, até a curva.'] },
  { id: 'taco', nome: 'Taco na rua', sobre: 'Dois tacos, duas latas', de: 7, ate: 12, pais: 'BR', forma: 2, cenas: ['A bola foi parar no telhado de {viz}. Lá tem outras seis.', 'Você correu quatro vezes de uma lata à outra. {a} ainda procurava a bola.'] },
  { id: 'futebol', nome: 'Bola na rua', sobre: 'Dois chinelos fazem o gol', de: 5, ate: 12, forma: 2, cenas: ['Dez vira, vinte acaba. Ninguém sabia quanto estava.', 'O gol valeu porque o chinelo não reclamou.'] },
  { id: 'queimada', nome: 'Queimada', sobre: 'Sobra um de cada lado', de: 7, ate: 12, forma: 2, cenas: ['Sobraram você e {a}, um de cada lado. A bola demorou a sair da mão.', 'Você pegou a bola no peito. Doeu e valeu.'] },
  { id: 'bicicleta', nome: 'Bicicleta', sobre: 'Sem as rodinhas', de: 6, ate: 12, desde: 1920, forma: 2, cenas: ['{a} correu atrás segurando o banco e soltou sem avisar. Você foi.', 'Um joelho para cada curva errada. Foram duas.'] },
  { id: 'detetive', nome: 'Caça ao tesouro', sobre: 'O mapa é mais bonito que o tesouro', de: 6, ate: 11, cenas: ['O tesouro era uma colher. Enterraram de novo para o próximo.', '{a} desenhou o mapa ao contrário. Acharam outra coisa.'] },
  { id: 'teatro', nome: 'Show no quintal', sobre: 'Lençol serve de cortina', de: 5, ate: 11, cenas: ['A cortina caiu no melhor momento. Viraram fantasmas.', '{a} agradeceu os aplausos antes de começar.'] },
  { id: 'elastico', nome: 'Elástico', sobre: 'No tornozelo, no joelho, na cintura', de: 7, ate: 12, desde: 1960, fim: 2010, forma: 1, cenas: ['Vocês passaram da cintura. {a} ficou de poste a tarde inteira.', 'A cadeira faz o papel de quem falta.'] },
  { id: 'mar', nome: 'Castelo de areia', sobre: 'Antes de a água subir', de: 3, ate: 11, lugar: 'agua', cenas: ['A onda levou a torre. Vocês defenderam o resto com os pés.', '{a} enterrou as próprias pernas e pediu ajuda para achar.'] },
  { id: 'pesca', nome: 'Pescar com vareta', sobre: 'Silêncio, que os peixes ouvem', de: 7, ate: 12, lugar: 'agua', cenas: ['Um peixe do tamanho do dedo. Voltou para a água com nome.', 'Ninguém pescou nada. {a} falou o tempo todo.'] },
  { id: 'mato', nome: 'Explorar o mato', sobre: 'Voltar antes do sol sumir', de: 7, ate: 12, lugar: 'pequena', forma: 2, cenas: ['Acharam uma trilha de formigas e seguiram até o fim do mundo delas.', '{a} achou um osso. Era um graveto. Continuou sendo um osso.'] },
  { id: 'neve', nome: 'Guerra de neve', sobre: 'Forte de um lado, forte do outro', de: 4, ate: 12, lugar: 'neve', forma: 2, cenas: ['O forte durou menos que a paz. A paz foi chocolate quente.', '{a} guardou uma bola de neve para o verão.'] },
  { id: 'fliper', nome: 'Fliperama', sobre: 'Uma ficha para dois', de: 9, ate: 12, desde: 1982, fim: 2003, lugar: 'grande', cenas: ['O recorde da máquina tinha três letras. Agora são as suas.', '{a} jogou com a mão, o ombro e a língua de fora.'] },
  { id: 'console', nome: 'Videogame', sobre: 'Soprar a fita também é jogar', de: 6, ate: 12, desde: 1986, fim: 2002, cenas: ['Vocês passaram da fase às seis. A luz caiu às seis e um.', '{a} disse que o controle estava com defeito. Era o seu também.'] },
  { id: 'online', nome: 'Construir um mundo no jogo', sobre: 'Cada um faz uma casa', de: 7, ate: 12, desde: 2011, cenas: ['A casa de {a} não tinha porta. Entrava-se pelo telhado.', 'Vocês cavaram até o fundo e acharam o fundo.'] },
  { id: 'cartas', nome: 'Jogo de tabuleiro', sobre: 'A regra da casa é diferente', de: 6, ate: 12, desde: 1940, cenas: ['{a} foi à falência com muita dignidade.', 'Ninguém terminou. O tabuleiro dormiu montado na sala.'] }
];

/* ------------------------------------------------------------------ as figurinhas */

export interface Tema70 { id: string; nome: string; desde?: number; fim?: number; pais?: string; f: string[]; premio: string }
export const TEMAS70: Tema70[] = [
  { id: 'bichos', nome: 'Bichos do mundo', f: ['Onça', 'Elefante', 'Pinguim', 'Lobo', 'Arara', 'Jacaré', 'Girafa', 'Coruja', 'Baleia', 'Tamanduá', 'Garça', 'Preguiça'], premio: 'um apito que imita pássaro' },
  { id: 'brasil', nome: 'Bichos daqui', pais: 'BR', f: ['Onça', 'Tucano', 'Boto', 'Lobo-guará', 'Arara', 'Jacaré', 'Tatu', 'Capivara', 'Sagui', 'Tamanduá', 'Garça', 'Preguiça'], premio: 'um pôster da mata' },
  { id: 'aviadores', nome: 'Máquinas de voar', desde: 1910, fim: 1965, f: ['Balão', 'Dirigível', 'Planador', 'Biplano', 'Hidroavião', 'Triplano', 'Autogiro', 'Correio aéreo', 'Bimotor', 'Cargueiro', 'Helicóptero', 'Jato'], premio: 'um planador de madeira para montar' },
  { id: 'navios', nome: 'Navios e portos', fim: 1960, f: ['Caravela', 'Vapor', 'Rebocador', 'Farol', 'Galeão', 'Jangada', 'Veleiro', 'Baleeiro', 'Balsa', 'Submarino', 'Estaleiro', 'Âncora'], premio: 'uma bússola pequena' },
  { id: 'bandeiras', nome: 'Trajes e países', desde: 1930, f: ['Quimono', 'Poncho', 'Kilt', 'Sári', 'Turbante', 'Gaúcho', 'Flamenco', 'Tamancos', 'Kaftan', 'Sombreiro', 'Xale', 'Boina'], premio: 'um mapa-múndi de parede' },
  { id: 'dinos', nome: 'Dinossauros', desde: 1955, f: ['Tiranossauro', 'Tricerátops', 'Estegossauro', 'Pteranodonte', 'Braquiossauro', 'Velociraptor', 'Anquilossauro', 'Espinossauro', 'Diplodoco', 'Alossauro', 'Iguanodonte', 'Plesiossauro'], premio: 'um ovo de gesso com um bicho dentro' },
  { id: 'espaco', nome: 'Viagem ao espaço', desde: 1958, f: ['Foguete', 'Lua', 'Satélite', 'Marte', 'Cometa', 'Saturno', 'Astronauta', 'Cratera', 'Eclipse', 'Telescópio', 'Meteoro', 'Via Láctea'], premio: 'uma luneta de papelão que funciona' },
  { id: 'lendas', nome: 'Lendas e monstros', f: ['Sereia', 'Dragão', 'Lobisomem', 'Gigante', 'Fantasma', 'Bruxa', 'Duende', 'Fênix', 'Ogro', 'Unicórnio', 'Ciclope', 'Vampiro'], premio: 'uma lanterna que projeta sombras' },
  { id: 'folclore', nome: 'Gente encantada', pais: 'BR', desde: 1940, f: ['Saci', 'Curupira', 'Iara', 'Boitatá', 'Cuca', 'Boto', 'Mula sem cabeça', 'Lobisomem', 'Caipora', 'Negrinho', 'Vitória-régia', 'Mapinguari'], premio: 'um livro de histórias' },
  { id: 'robos', nome: 'Robôs', desde: 1980, f: ['Latão', 'Parafuso', 'Zum', 'Antena', 'Ferrugem', 'Pistão', 'Bipe', 'Turbina', 'Faísca', 'Engrenagem', 'Radar', 'Pilha'], premio: 'um robozinho de corda' }
];

/* ------------------------------------------------------------------ o clubinho */

export const LUGARES_CLUBE70: [id: string, nome: string][] = [['escada', 'Embaixo da escada'], ['arvore', 'Na árvore do terreno'], ['garagem', 'Atrás da garagem'], ['lencol', 'Numa cabana de lençol']];
export const REGRAS_CLUBE70: { id: 'todos' | 'senha' | 'prova'; nome: string; ef: string; texto: string }[] = [
  { id: 'todos', nome: 'Entra quem quiser', ef: 'Pode chegar mais gente', texto: 'Vieram doze. Só cabem cinco.' },
  { id: 'senha', nome: 'Só com senha', ef: 'A turma fica mais unida', texto: 'A senha mudou três vezes na primeira semana.' },
  { id: 'prova', nome: 'Tem prova de coragem', ef: 'Mais coragem, e alguém pode não gostar', texto: 'A prova é encostar a mão no portão da casa da esquina. De noite.' }];
export const SEGREDOS_CLUBE70: { id: string; nome: string; volta: string }[] = [
  { id: 'caixa', nome: 'Uma caixa enterrada', volta: 'a caixa enterrada' }, { id: 'jura', nome: 'Uma jura de amizade', volta: 'a jura que vocês fizeram' },
  { id: 'mapa', nome: 'Um mapa que ninguém entende', volta: 'o mapa que ninguém entendia' }, { id: 'lingua', nome: 'Uma língua só de vocês', volta: 'a língua inventada' }];
export const REUNIOES70: string[] = [
  'A reunião tinha um assunto e quinze biscoitos. Acabaram os biscoitos.', '{a} propôs uma bandeira. Votaram a cor até escurecer.', 'Fizeram a ata. A ata tem o desenho de um cavalo.',
  '{a} chegou sem a senha. Ficou do lado de fora discutindo com o próprio clube.', 'Contaram o caixa: três moedas e um botão.', 'Choveu dentro. Ninguém foi embora.', 'Vocês combinaram de se encontrar ali para sempre.'];

/* ------------------------------------------------------------------ o amigo imaginário */

export const FORMAS_AMIGO70 = ['lencol', 'bicho', 'nuvem'] as const;
export const MORADAS_AMIGO70 = ['mora atrás da cortina', 'mora embaixo da cama', 'mora na gaveta das meias', 'mora no galho mais alto', 'mora dentro do guarda-roupa', 'mora no eco do corredor'];
export const MANIAS_AMIGO70 = ['só tem medo de trovão', 'não gosta de segunda-feira', 'come só a casca do pão', 'sabe assobiar para dentro', 'nunca viu o mar', 'conta até sete e recomeça'];

export interface CasoAmigo70 { id: string; t: string; ops: Opcao70[] }
/** {n}: o nome dele. */
export const CASOS_AMIGO70: CasoAmigo70[] = [
  { id: 'prato', t: 'Pôr um prato para {n} na mesa?', ops: [['Pôr', '{casa} entra na brincadeira', '{casa} serviu comida para dois e pediu licença para sentar.', { h: 4, casa: -2, jeito: { familia: 1 } }], ['Deixar em segredo', '{n} fica só seu', 'Ninguém mais soube da visita. Um dia, já adult{o}, você vai contar a alguém.', { h: 2, marca: 'segredo' }]] },
  { id: 'culpa', t: 'Quem quebrou o vaso foi {n}?', ops: [['Dizer que foi', '{casa} vai perguntar por ele', '{casa} pediu para falar com {n}. {n} não quis comentar.', { h: 2, casa: 1, marca: 'inventa' }], ['Dizer que foi você', '{n} agradece', 'Você varreu. Disse que {n} ajudou, e que isso era verdade.', { h: 2, casa: -2, marca: 'assume' }]] },
  { id: 'turma', t: 'Apresentar {n} à turma?', ops: [['Apresentar', 'Podem rir', 'Teve quem risse. E teve quem apertasse a mão de {n}, olhando no lugar certo.', { h: 3, marca: 'coragem' }], ['Dizer que {n} está doente', 'Fica para outro dia', 'Mandaram melhoras. {n} achou educado.', { h: 1 }]] },
  { id: 'viagem', t: 'Cabe {n} no banco de trás?', ops: [['Pedir para irem para o lado', 'O cinto também', 'Foram apertados a viagem inteira. {n} dormiu no seu ombro.', { h: 3, casa: 1 }], ['Deixar {n} cuidando da casa', 'Uma missão', 'Na volta, estava tudo no lugar. {n} fez um bom trabalho.', { h: 2 }]] },
  { id: 'escuro', t: '{n} ouviu um barulho de noite', ops: [['Ir ver com {n}', 'Dois são mais que um', 'Era a geladeira. {n} fingiu que já sabia.', { h: 3, tira: 'medo_escuro', jeito: { coragem: 1 } }], ['Mandar {n} ir na frente', 'É para isso que serve', '{n} voltou dizendo que não era nada. Você acreditou, com um olho aberto.', { h: 1 }]] },
  { id: 'briga', t: 'Você e {n} brigaram', ops: [['Pedir desculpas', 'Em voz baixa', '{n} demorou a aparecer. Quando apareceu, trouxe o silêncio de sempre, o bom.', { h: 3, jeito: { empatia: 1 } }], ['Esperar {n} pedir', 'Pode demorar', 'Os dois são teimosos. Afinal, são a mesma pessoa.', { h: 1, marca: 'teima' }]] },
  { id: 'escola', t: '{n} quer ir à escola', ops: [['Levar na mochila', 'Uma cadeira a menos', 'Na chamada, você respondeu duas vezes.', { h: 3, marca: 'inventa' }], ['Explicar que é só para gente', '{n} pergunta o que é gente', 'Você não soube responder, e pensou nisso na aula inteira.', { h: 1, marca: 'curioso' }]] },
  { id: 'aniversario', t: 'Hoje é aniversário de {n}', ops: [['Fazer uma festa', 'Um bolinho e uma vela', '{n} fez a mesma idade que você. De novo.', { h: 4 }], ['Dar um desenho', 'Os dois juntos', 'No desenho, {n} é maior. Você desenhou assim de propósito.', { h: 3, marca: 'divide' }]] }
];
export const DESPEDIDAS_AMIGO70 = [
  'Um dia você percebeu que fazia semanas que não falava com {n}. O lugar atrás da cortina era só um lugar atrás da cortina.',
  '{n} disse que ia ali e já voltava. Você ficou esperando um pouco, depois foi brincar na rua.',
  'Você pôs um prato para {n} e ninguém veio. Você comeu a sobremesa dos dois.'];

/* ------------------------------------------------------------------ o que fica */

export const MARCAS70: Record<Marca70, { nome: string; volta?: string[]; h?: number; s?: number; jeito?: Partial<Record<Traco, number>> }> = {
  assume: { nome: 'Assume o que faz', h: 2, jeito: { coragem: 1 }, volta: ['Um erro seu podia passar em silêncio. Você lembrou dos cacos de vidro da infância e contou.', 'Perguntaram quem tinha sido. A sua mão levantou antes de você pensar, como na infância.'] },
  escapa: { nome: 'Sabe escapar', s: 2, volta: ['Você saiu de uma conversa difícil com a mesma rapidez com que virava a esquina na infância.'] },
  culpa: { nome: 'Carrega uma culpa', s: 3, volta: ['Uma culpa de criança voltou no meio da noite. Você ainda sabe o nome de quem pagou por ela.', 'Um cheiro de escola trouxe de volta uma coisa que você fez aos dez anos e nunca contou.'] },
  junta: { nome: 'Junta gente', h: 3, jeito: { sociabilidade: 1 }, volta: ['Alguém ficou de fora da roda e você abriu espaço. É o que você fazia na rua.'] },
  segredo: { nome: 'Guarda segredo', h: 2, volta: ['Contaram a você uma coisa séria, sem pedir segredo. Quem conhece você desde criança sabe que não precisa.'] },
  cuida: { nome: 'Cuida dos outros', h: 2, jeito: { empatia: 1 }, volta: ['Uma criança caiu na calçada e você soprou o joelho dela. Ninguém ensina isso.'] },
  inventa: { nome: 'Inventa histórias', h: 3, volta: ['Você contou uma história de criança e exagerou o urso. Ele continua crescendo.'] },
  divide: { nome: 'Divide o que tem', h: 2, jeito: { generosidade: 1 }, volta: ['Você deu a parte maior sem perceber. Alguém percebeu.'] },
  teima: { nome: 'Não larga o osso', s: 1, volta: ['Você ganhou uma discussão pelo cansaço dos outros. {casa} teria reconhecido o estilo.'] },
  curioso: { nome: 'Quer saber por quê', h: 2, volta: ['Você parou no meio da rua para olhar a lua. Ela ainda vem atrás.'] },
  leal: { nome: 'Não larga os amigos', h: 2, volta: ['Você achou, numa gaveta, cartas escritas adiantado. Nenhuma foi mandada. Releu todas.'] },
  palco: { nome: 'Gosta de plateia', h: 2, jeito: { sociabilidade: 1 }, volta: ['Pediram que você dissesse umas palavras. Foram muitas palavras, e aplaudiram.'] },
  colecao: { nome: 'Completou o álbum', h: 3, volta: ['Você achou o álbum completo. A figurinha mais difícil ainda está torta.'] },
  coragem: { nome: 'Vai na frente', h: 2, jeito: { coragem: 1 }, volta: ['Todo mundo esperava alguém começar. Você começou, como na casa da esquina.'] },
  medo_cachorro: { nome: 'Medo de cachorro', s: 2, volta: ['Um cachorro latiu e você atravessou a rua. Disse que era por causa da sombra.'] },
  medo_escuro: { nome: 'Medo do escuro', s: 2, volta: ['Você ainda deixa a luz do corredor acesa. Diz que é para os outros.'] },
  medo_agua: { nome: 'Medo de água', s: 2, volta: ['Todos entraram na água. Você cuidou das toalhas, como na infância.'] },
  medo_altura: { nome: 'Medo de altura', s: 2, volta: ['Você não chegou perto da janela do décimo andar. A vista, contaram, era linda.'] },
  venceu_medo: { nome: 'Perdeu um medo', h: 3, jeito: { coragem: 1 }, volta: ['Uma criança com medo segurou a sua mão. Você soube exatamente o que dizer.'] },
  amigo_invisivel: { nome: 'Teve um amigo que só você via' }
};

/** O que cada criança da turma tem de próprio: pela força do temperamento. */
export const JEITOS70: { id: string; f: string; nota: (t: { extroversao: number; afabilidade: number; responsabilidade: number; abertura: number; estabilidade: number }) => number }[] = [
  { id: 'manda', f: 'Manda na rua', nota: t => t.extroversao - t.afabilidade * 0.5 }, { id: 'corre', f: 'Corre mais que todos', nota: t => t.extroversao * 0.7 + 0.1 },
  { id: 'medo', f: 'Tem medo de cachorro', nota: t => -t.estabilidade }, { id: 'ri', f: 'Ri antes de terminar a piada', nota: t => t.extroversao * 0.5 + t.afabilidade * 0.5 },
  { id: 'regra', f: 'Sabe todas as regras', nota: t => t.responsabilidade }, { id: 'perde', f: 'Perde tudo o que emprestam', nota: t => -t.responsabilidade },
  { id: 'quieto', f: 'Fala pouco e repara em tudo', nota: t => -t.extroversao }, { id: 'inventa', f: 'Inventa as brincadeiras', nota: t => t.abertura },
  { id: 'chora', f: 'Chora fácil e passa rápido', nota: t => -t.estabilidade * 0.6 + t.afabilidade * 0.4 }, { id: 'divide', f: 'Divide o lanche', nota: t => t.afabilidade },
  { id: 'trapaca', f: 'Trapaceia e nega', nota: t => -t.afabilidade * 0.6 - t.responsabilidade * 0.5 }, { id: 'calma', f: 'Nunca tem pressa', nota: t => t.estabilidade },
  { id: 'mesma', f: 'Quer sempre a mesma brincadeira', nota: t => -t.abertura }
];
