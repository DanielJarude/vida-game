/** VIDA 72 · o laço com todo mundo: em que pé está (por tipo de relação) e o costume que os dois podem ter. */
import type { Pessoa, Vida, Vinculo } from '../../tipos';

export type Tipo72 = 'avo' | 'pais' | 'irmao' | 'neto' | 'parente' | 'sogro' | 'infancia' | 'amigo' | 'colega' | 'rival' | 'ex' | 'par' | 'filho';
export type Pe72 = 'raiz' | 'perto' | 'morno' | 'longe' | 'tenso' | 'rompido';

type Pes = Record<Pe72, [titulo: string, texto: string]>;
export const PES72: Record<Exclude<Tipo72, 'par'>, Pes> = {
  avo: {
    raiz: ['Colo que não acaba', '{n} conhece você pelo passo no corredor.'], perto: ['A casa está sempre aberta', 'Você tem um lugar na mesa e um pedaço guardado.'],
    morno: ['Visita de domingo', 'Vocês se gostam e se veem pouco. A conversa começa pelo tempo.'], longe: ['Um retrato na estante', '{n} pergunta de você aos outros.'],
    tenso: ['Uma frase atravessada', '{n} finge que esqueceu. Não esqueceu.'], rompido: ['Sem se falar', 'A cadeira de um dos dois fica vazia nas festas.']
  },
  pais: {
    raiz: ['Gente que se escolheria', '{n} é da sua família, e seria seu amigo mesmo sem isso.'], perto: ['Perto de verdade', '{n} sabe quando você está mentindo. Você também.'],
    morno: ['Notícias em dia', 'Vocês contam o que aconteceu, e nem sempre o que sentiram.'], longe: ['Perguntas sem resposta', '{n} não sabe o que perguntar. Então pergunta se você comeu.'],
    tenso: ['Portas que batem', 'Qualquer assunto vira o mesmo assunto.'], rompido: ['Uma ausência com nome', 'Vocês não se falam. Alguém sempre dá notícia.']
  },
  irmao: {
    raiz: ['Do mesmo lado', 'Uma palavra basta, e os outros não entendem de que vocês riem.'], perto: ['Cúmplices', 'Brigam por bobagem e se defendem por tudo.'],
    morno: ['Irmãos de data marcada', 'Aniversário, festa, enterro. Fora disso, cada um na sua vida.'], longe: ['Sangue e pouca conversa', 'Você sabe onde {n} mora. Quase nada além disso.'],
    tenso: ['A conta aberta', 'Existe uma lista de mágoas. Os dois sabem de cor.'], rompido: ['Filhos únicos', 'Cada um diz que tem um irmão como quem fala de um lugar onde morou.']
  },
  neto: {
    raiz: ['Seu maior fã', '{n} conta aos outros histórias suas que nem aconteceram.'], perto: ['A sua casa é a segunda', '{n} sabe onde ficam os doces e as chaves.'],
    morno: ['Beijo na chegada', 'Um beijo na chegada, outro na saída, e um intervalo de silêncio.'], longe: ['Uma foto por ano', '{n} cresce entre uma visita e outra.'],
    tenso: ['Bico comprido', '{n} está com uma coisa entalada.'], rompido: ['Sem visita', '{n} não vem mais. Ninguém explica direito.']
  },
  parente: {
    raiz: ['Família por escolha', 'Podia ser só parente. Virou gente sua.'], perto: ['Parente que liga', '{n} aparece sem ser dia de festa.'],
    morno: ['Parente de festa', 'Vocês se gostam muito, três vezes por ano.'], longe: ['Um nome na árvore', 'Vocês dividem um sobrenome e quase nenhuma lembrança.'],
    tenso: ['Assunto de família', 'Existe uma história mal contada entre vocês.'], rompido: ['Fora da foto', 'Um dos dois não vai se o outro for.']
  },
  sogro: {
    raiz: ['Já é sua família', '{n} liga para você, e não para quem devia.'], perto: ['Prato repetido', '{n} já sabe do que você gosta.'],
    morno: ['Visita educada', 'Todo mundo de postura reta e guardanapo no colo.'], longe: ['Cumprimentos', '{n} pergunta de você por educação.'],
    tenso: ['Guerra fria', 'Os elogios têm espinho, e o café vem frio.'], rompido: ['Portão fechado', 'Você não entra naquela casa.']
  },
  infancia: {
    raiz: ['Desde sempre', '{n} lembra de você antes de você lembrar.'], perto: ['Unha e carne', 'Vocês já se viram em todos os tamanhos.'],
    morno: ['Amigos de antigamente', 'Quando se encontram, vocês voltam a ter dez anos por uma hora.'], longe: ['Uma lembrança boa', 'Você sabe mais de quem {n} era do que de quem {n} é.'],
    tenso: ['Birra antiga', 'Alguém precisa pedir desculpas primeiro.'], rompido: ['Cada um para um lado', 'Restaram as histórias. Contadas separado.']
  },
  amigo: {
    raiz: ['Gente para a vida', 'Se você ligar às três da manhã, {n} só pergunta onde.'], perto: ['Amizade de verdade', 'Vocês já se viram num dia ruim e continuaram.'],
    morno: ['Boa companhia', 'É fácil estar com {n}. Falta uma conversa mais funda.'], longe: ['Vamos marcar', 'A frase que vocês mais dizem é "vamos marcar".'],
    tenso: ['Um mal-entendido', 'Ninguém gritou. É pior.'], rompido: ['Acabou', 'Vocês sabem um do outro por terceiros.']
  },
  colega: {
    raiz: ['Mais que trabalho', 'O emprego pode acabar. Vocês, não.'], perto: ['Dupla', 'Um olhar na reunião e os dois já sabem.'],
    morno: ['Bons colegas', 'Café, piada curta e volta para a mesa.'], longe: ['Bom dia, boa tarde', 'Você sabe o nome de {n} e o horário do almoço.'],
    tenso: ['Clima no corredor', 'As frases ficaram curtas e muito corretas.'], rompido: ['Só o necessário', 'Vocês se falam por recado.']
  },
  rival: {
    raiz: ['Quase amizade', 'Ninguém conhece tão bem os seus defeitos.'], perto: ['Respeito com espinho', 'Vocês se vigiam com uma ponta de admiração.'],
    morno: ['Trégua', 'Ninguém ataca. Ninguém relaxa.'], longe: ['Cada um no seu canto', 'A rixa está guardada, e não esquecida.'],
    tenso: ['Rixa aberta', 'Se um diz dia, o outro diz noite.'], rompido: ['Inimizade', 'Vocês mudam de calçada.']
  },
  ex: {
    raiz: ['Virou carinho', 'O amor acabou e deixou uma amizade boa.'], perto: ['Em paz', 'Dá para falar do passado sem baixar a voz.'],
    morno: ['Cordiais', 'Um aceno, duas perguntas, e cada um para o seu lado.'], longe: ['Uma história que passou', 'Você sabe pouco da vida nova de {n}.'],
    tenso: ['Ferida aberta', 'Qualquer recado parece indireta.'], rompido: ['Sem contato', 'O assunto está fechado, dos dois lados.']
  },
  filho: {
    raiz: ['Um lugar para voltar', '{n} conta a você antes de contar aos outros.'], perto: ['Colo e bronca', '{n} reclama de você e procura você. Nessa ordem.'],
    morno: ['Respostas curtas', '"Foi bom." "Normal." "Nada." Você junta as peças.'], longe: ['Porta fechada', '{n} está perto e você não alcança.'],
    tenso: ['Tudo vira discussão', 'O assunto muda, e a briga é a mesma.'], rompido: ['Sem notícias', '{n} não atende. Você tenta mesmo assim.']
  }
};

export interface Costume72 { id: string; nome: string; de: Tipo72[]; quando?: (c: { v: Vida; p: Pessoa; vin: Vinculo; e: number; ip: number; perto: boolean; ano: number }) => boolean; anos: string[] }
/** O costume: uma coisa que os dois fazem sempre. Uma por pessoa. Todo ano ele segura o laço e deixa uma lembrança. */
export const COSTUMES72: Costume72[] = [
  { id: 'cafe', nome: 'Um café no mesmo dia da semana', de: ['pais', 'irmao', 'parente', 'sogro', 'infancia', 'amigo', 'colega', 'filho', 'ex'], quando: c => c.perto && c.e >= 16 && c.ip >= 16, anos: ['O café mudou de lugar duas vezes. O dia, não.', 'Quem atende já traz o de vocês sem perguntar.', 'Faltaram a três cafés no ano. {n} contou.', 'Um dia o café esfriou. A conversa estava boa.', 'O açucareiro sumiu, e vocês culparam a mesa do lado.'] },
  { id: 'cozinhar', nome: 'Cozinhar juntos uma vez por mês', de: ['avo', 'pais', 'irmao', 'neto', 'sogro', 'filho', 'amigo'], quando: c => c.perto && c.e >= 7 && c.ip >= 7, anos: ['Queimaram um, salaram outro, e um ficou perfeito.', 'A receita nova deu errado de um jeito que ninguém entendeu.', '{n} deixou você mexer a panela. Olhando.', 'Fizeram o dobro sem querer. Metade foi para os vizinhos.', 'Já têm um prato que é só de vocês.'] },
  { id: 'carta', nome: 'Escrever uma carta por ano', de: ['avo', 'pais', 'irmao', 'neto', 'parente', 'infancia', 'amigo', 'filho', 'ex'], quando: c => !c.perto && c.e >= 9 && c.ip >= 9, anos: ['A carta chegou com um mês de atraso e uma folha seca dentro.', '{n} respondeu na mesma folha, no verso.', 'A sua foi curta. A resposta, seis páginas.', 'Guardaram as cartas na ordem. Dá para ver as letras envelhecendo.', 'Este ano a carta veio com um desenho.'] },
  { id: 'telefone', nome: 'Um telefonema com hora marcada', de: ['avo', 'pais', 'irmao', 'neto', 'parente', 'infancia', 'amigo', 'filho', 'sogro'], quando: c => !c.perto && c.e >= 9 && c.ip >= 7 && c.ano >= 1970, anos: ['O telefone tocou na hora quase sempre.', 'Um domingo a linha caiu, e {n} continuou falando sem saber.', '{n} já atende dizendo o seu nome.', 'Falaram do tempo em quarenta e tantas ligações. E de outras coisas, em cinco.', 'Descobriram que assistiam à mesma chuva, em duas cidades.'] },
  { id: 'caminhada', nome: 'Uma caminhada sem destino', de: ['avo', 'pais', 'irmao', 'parente', 'infancia', 'amigo', 'filho', 'neto'], quando: c => c.perto && c.e >= 10 && c.ip >= 10 && c.ip <= 84, anos: ['Andaram por ruas que nenhum dos dois conhecia.', 'Um cachorro acompanhou vocês por seis quarteirões.', 'Choveu no meio. Continuaram.', '{n} anda mais devagar quando a conversa é séria.', 'Acharam um atalho que não encurta nada.'] },
  { id: 'jogo', nome: 'Um jogo que nunca termina', de: ['avo', 'irmao', 'neto', 'parente', 'infancia', 'amigo', 'filho', 'rival', 'colega'], quando: c => c.perto && c.e >= 7 && c.ip >= 7, anos: ['O placar está apertado. Cada um tem o seu.', '{n} inventou uma regra no meio. Foi aceita sob protesto.', 'Perderam uma peça. Um botão ficou no lugar.', 'A partida mais longa durou até o jantar esfriar.', 'Você ganhou três seguidas. {n} culpa a cadeira.'] },
  { id: 'aniversario', nome: 'Um presente bobo em cada aniversário', de: ['irmao', 'parente', 'infancia', 'amigo', 'colega', 'filho', 'neto', 'sogro', 'pais'], quando: c => c.e >= 8 && c.ip >= 6, anos: ['Este ano foi uma colher sem cabo.', 'O presente veio embrulhado em sete papéis. Era um clipe.', '{n} devolveu o presente do ano passado, embrulhado de novo.', 'Deram, sem combinar, a mesma coisa um ao outro.', 'O presente deste ano faz barulho. Ninguém sabe desligar.'] },
  { id: 'historia', nome: 'Uma história antes de dormir', de: ['avo', 'pais', 'filho', 'neto', 'irmao'], quando: c => c.perto && (c.e <= 11 && c.ip >= 16 || c.ip <= 11 && c.e >= 16), anos: ['A história do ano teve um dragão com medo de altura.', 'Dormiram antes do fim quase toda noite. Quem contava, também.', 'O vilão mudou de lado porque alguém pediu.', 'Contaram a mesma história trinta vezes. O final mudou em quatro.', 'Apareceu um personagem com o nome do vizinho.'] },
  { id: 'jardim', nome: 'Uma planta que é dos dois', de: ['avo', 'pais', 'sogro', 'neto', 'parente'], quando: c => c.perto && c.e >= 6, anos: ['Deu uma flor. Uma. Foi comemorada.', 'As formigas venceram a primeira batalha.', 'Mudaram o vaso de lugar, e ela gostou.', '{n} conversa com a planta quando acha que não tem ninguém.', 'Perdeu todas as folhas no frio. Voltou.'] },
  { id: 'sincero', nome: 'Um dia por ano para dizer a verdade', de: ['irmao', 'infancia', 'amigo', 'rival', 'ex', 'pais', 'filho'], quando: c => c.e >= 16 && c.ip >= 16, anos: ['A verdade deste ano foi curta e doeu pouco.', '{n} disse uma coisa boa. Ninguém estava preparado.', 'Ficou uma verdade guardada. Os dois sabem qual.', 'Riram mais do que falaram. Também era verdade.', 'Você disse primeiro. Foi melhor assim.'] },
  { id: 'recreio', nome: 'O lanche dividido', de: ['infancia', 'amigo', 'irmao', 'colega'], quando: c => c.perto && c.e >= 6 && c.e <= 17 && c.ip >= 5 && c.ip <= 18, anos: ['O seu veio com banana todo dia. {n} odeia banana. Dividiu assim mesmo.', 'Trocaram metade por metade, com fiscal.', 'Teve um dia sem lanche nenhum, e dividiram um copo de água.', 'Inventaram um sanduíche que nenhum adulto aprovaria.', 'Alguém quis entrar na divisão. Ficaram três metades.'] },
  { id: 'bilhete', nome: 'Um bilhete deixado na mesa', de: ['colega', 'rival', 'filho', 'pais'], quando: c => c.perto && c.e >= 12 && c.ip >= 8, anos: ['Os bilhetes do ano: vinte e poucos, um deles em verso.', '{n} respondeu com um desenho que ninguém entendeu.', 'Um bilhete foi parar na mesa errada. Rendeu assunto.', 'Teve uma semana só de bilhetes, sem palavra dita. Foi divertida.', 'O último do ano dizia só "até".'] }
];
