/** VIDA 71 · o que acontece com o humorista fora do palco. `{q}` é gente da vida; `{r}`, o rival; `{m}`, quem ensina; `{k}`, a piada. */
import type { Pessoa } from '../../tipos';
import type { Caderno71, Humor71 } from '../humor71';
import { idadeDe71, type Fatos71 } from './contexto71';
import { piada71 } from './piadas71';

export interface Muda71 { d?: number; rep?: number; lap?: number; laco?: number; feliz?: number; estresse?: number; /** A pessoa deixa você falar dela. */ lic?: true; /** A piada sai do caderno. */ corta?: true; livre?: number }
export interface Saida71 { r: string; m: Muda71; t: string; chance?: number; m2?: Muda71; t2?: string; /** Só aparece se couber. */ se?: (c: C71) => boolean }
export interface C71 { f: Fatos71; h: Humor71; p?: Pessoa; k?: Caderno71 }
export interface CasoH71 {
  id: string; peso?: number; espera?: number; unica?: true;
  /** De quem fala (o primeiro que serve) e de que piada. Sem um deles, quando pedido, o caso não existe. */
  p?: (c: C71) => (Pessoa | undefined)[]; k?: (c: C71) => (Caderno71 | undefined)[]; quando?: (c: C71) => boolean;
  t: string; sobre: string; x: (c: C71) => string; ops: Saida71[];
}
const usada = (c: C71, min = 1) => c.h.caderno.filter(k => k.v >= min);
const citada = (c: C71, q: string[]) => usada(c).filter(k => { const p = piada71(k.k); return !!p?.cita && !!p.quem && q.includes(p.quem) && !c.h.lic.includes(k.k.split('@')[1]); });
const dono = (c: C71, k?: Caderno71) => (k ? c.f.v.pessoas[k.k.split('@')[1]] : undefined);
const era = (c: C71, ...x: [number, string][]) => [...x].reverse().find(([a]) => c.f.ano >= a)?.[1] ?? x[0][1];
const E = (p?: Pessoa) => (p?.genero === 'feminino' ? 'Ela' : 'Ele');

export const CASOS_H71: readonly CasoH71[] = [
  { id: 'roubo', espera: 9, k: c => usada(c, 2).filter(k => piada71(k.k)?.s !== 'volta'), t: '{r} contou a sua piada', sobre: '"{k}", palavra por palavra', x: c => `Foi ${era(c, [0, 'no teatro da cidade vizinha'], [1932, 'no rádio, num domingo'], [1965, 'na televisão, num programa da tarde'], [2010, 'num vídeo com quarenta mil visitas'])}. {r} mudou só o nome da pessoa.`, ops: [
    { r: 'Cobrar em particular', m: { d: 700, lap: -10 }, t: '{r} jurou que tinha ouvido de um primo. Desligou e mandou o dinheiro, sem recado.' },
    { r: 'Contar o roubo no palco', m: { lap: 10, rep: 3, estresse: 3 }, t: 'A piada ganhou um final novo. {r} ganhou um apelido.' },
    { r: 'Deixar para lá', m: { lap: -4, estresse: -2 }, t: '{m} disse: "Quem rouba piada não sabe o que fazer com a próxima".' }] },
  { id: 'processo', espera: 8, peso: 2, k: c => usada(c).filter(k => ['senhorio', 'chefe', 'predio', 'demitido', 'amigodeve'].includes(k.k.split('@')[0])), t: 'Alguém se reconheceu na piada', sobre: 'Chegou uma carta de advogado', x: () => 'A pessoa de "{k}" diz que todo mundo na rua sabe que é ela. Não sabiam. Agora sabem.', ops: [
    { r: 'Aposentar a piada', m: { corta: true }, t: 'Você riscou a página. Dava para ler por baixo.' },
    { r: 'Pagar um acordo', m: { d: -2500 }, t: 'A pessoa assinou, apertou a sua mão e pediu dois ingressos.' },
    { r: 'Ir ao juiz', chance: 0.5, m: { lap: 12, rep: 4 }, t: 'O juiz pediu que a piada fosse lida em voz alta. O escrivão riu. Processo encerrado.', m2: { d: -6000, estresse: 6 }, t2: 'O juiz pediu que a piada fosse lida em voz alta. Ninguém lê piada bem em voz alta.' }] },
  { id: 'comercial', espera: 7, quando: c => c.h.rep >= 35 && c.f.ano >= 1935, t: 'Um anúncio de iogurte', sobre: 'Querem você com uma colher na mão', x: c => `É ${era(c, [0, 'um cartaz de bonde e quinze segundos de rádio'], [1960, 'um comercial de televisão'], [2012, 'um vídeo curto, para a internet'])}. O roteiro tem uma palavra: "cremoso".`, ops: [
    { r: 'Fazer', m: { d: 4000, rep: -1 }, t: 'Cremoso. Na rua, uma criança apontou para você e disse a palavra.' },
    { r: 'Só com texto seu', m: { d: 1500, rep: 3 }, t: 'Cortaram tudo, menos uma frase. A frase foi a que ficou.' },
    { r: 'Recusar', m: { feliz: 2 }, t: 'Chamaram {r}. Agora você ouve "cremoso" com a voz de {r}.' }] },
  { id: 'soube', espera: 6, peso: 3, k: c => citada(c, ['mae', 'pai', 'irmao', 'sogro', 'amigo', 'avo']), p: c => [dono(c, c.k)], t: '{q} soube da piada pelos outros', sobre: '"{k}" chegou em casa antes de você', x: c => `Uma vizinha contou, e contou mal. ${E(c.p)} disse "que engraçado", do jeito que se diz "que pena".`, ops: [
    { r: 'Ir até lá e contar direito', m: { laco: 5, lic: true, livre: -1 }, t: '{q} ouviu até o fim. Corrigiu um detalhe e pediu para você manter o resto.' },
    { r: 'Riscar a piada', m: { corta: true, laco: 3 }, t: 'Você contou que riscou. {q} respondeu: "Não precisava". Precisava.' },
    { r: 'Dizer que é outra pessoa', chance: 0.35, m: { laco: 1 }, t: '{q} fingiu que acreditou.', m2: { laco: -7 }, t2: '"Outra pessoa com o meu nome?" Você não tinha pensado nisso.' }] },
  { id: 'maequer', espera: 9, p: c => [c.f.mae, c.f.pai], quando: c => c.h.noites.length >= 2, t: '{q} quer ver você', sobre: 'E quer levar gente', x: c => `${E(c.p)} nunca viu você no palco. Já separou a roupa e avisou metade da rua.`, ops: [
    { r: 'Guardar a primeira fila', m: { laco: 6, estresse: 3, feliz: 3 }, t: 'Sete pessoas arrumadas, sentadas uma hora antes. {q} riu das partes erradas, com muito orgulho.' },
    { r: 'Avisar antes o que você vai contar', m: { laco: 3, lic: true }, t: '{q} ouviu com a cara séria. "Não foi assim. Foi pior." E contou o resto.' },
    { r: 'Pedir que não vá ainda', m: { laco: -4, estresse: -2 }, t: '{q} guardou a roupa. Disse que o joelho andava ruim mesmo.' }] },
  { id: 'repete', espera: 8, p: c => c.f.filhos.filter(p => { const i = idadeDe71(c.f, p); return i >= 5 && i <= 11; }), t: '{q} contou uma piada sua na escola', sobre: 'Para a diretora', x: c => `A diretora chamou. ${E(c.p)} fez o número inteiro em cima da cadeira, com pausa e tudo. Teve bis.`, ops: [
    { r: 'Combinar o que fica em casa', m: { laco: 3, estresse: 1 }, t: '{q} concordou. Pediu uma lista. Você está escrevendo a lista.' },
    { r: 'Perguntar em que parte riram', m: { laco: 5, lap: 0, feliz: 4 }, t: 'Riram no meio, não no final. {q} tinha razão: o final era ali.' }] },
  { id: 'vergonha', espera: 8, p: c => c.f.filhos.filter(p => { const i = idadeDe71(c.f, p); return i >= 12 && i <= 17; }), t: '{q} não quer que você busque na escola', sobre: 'Os colegas viram você no palco', x: () => 'Agora chamam {q} pelo nome da piada. Com voz e tudo.', ops: [
    { r: 'Tirar {q} do repertório', m: { laco: 7, rep: -1 }, t: 'Você tirou. {q} disse "tanto faz" e lavou a louça sem ninguém pedir.' },
    { r: 'Oferecer uma parte do cachê', m: { laco: 2, d: -200, lic: true }, t: '{q} pediu contrato. Você assinou no verso da prova de matemática.' },
    { r: 'Esperar na esquina', m: { laco: 1, estresse: 2 }, t: 'Você espera a duas ruas dali, de óculos escuros. Chama muito mais atenção.' }] },
  { id: 'trato', espera: 8, p: c => [c.f.par], quando: c => c.h.caderno.filter(k => c.f.par && k.k.endsWith(c.f.par.id)).length >= 2, t: '{q} pediu uma semana sem virar assunto', sobre: 'Falou sério, no escuro', x: c => `"Eu abro a porta e você pega o lápis." ${E(c.p)} não estava brincando. Você quase anotou.`, ops: [
    { r: 'Prometer e cumprir', m: { laco: 6, livre: -1 }, t: 'Foi uma semana ótima. Você tem onze ideias e não contou nenhuma.' },
    { r: 'Mostrar tudo antes de contar', m: { laco: 4, lic: true, estresse: 1 }, t: '{q} cortou duas frases. As duas estavam sobrando.' },
    { r: 'Dizer que é trabalho', m: { laco: -7, rep: 1 }, t: '"Então me paga", disse {q}. Não era piada. Ou era, e das boas.' }] },
  { id: 'exliga', espera: 9, k: c => citada(c, ['ex']), p: c => [dono(c, c.k)], t: '{q} ouviu a piada', sobre: 'Vocês não se falavam havia tempo', x: c => `${E(c.p)} mandou ${c.f.ano >= 2012 ? 'uma mensagem' : 'um bilhete'} de uma linha: "O sofá era meu".`, ops: [
    { r: 'Pedir desculpas', m: { laco: 5, corta: true }, t: '{q} respondeu que nem tinha ficado assim. E que o sofá está ótimo.' },
    { r: 'Pedir licença para continuar', chance: 0.5, m: { laco: 3, lic: true }, t: '{q} deixou, desde que você diga que foi {q} quem terminou.', m2: { laco: -4 }, t2: '{q} disse não. Com ponto final. Você nunca tinha visto {q} usar ponto final.' },
    { r: 'Não responder', m: { laco: -4 }, t: 'Você não respondeu. A resposta ficou ótima, no caderno.' }] },
  { id: 'patrao', espera: 10, quando: c => !!c.f.agora?.empregado, t: 'Descobriram no trabalho', sobre: 'Alguém viu você no palco', x: c => `Você trabalha como ${c.f.agora!.nome} de dia. Hoje, quando entrou, a sala ficou quieta, e uma pessoa pediu: "Conta uma".`, ops: [
    { r: 'Convidar todo mundo', m: { rep: 3, estresse: 2 }, t: 'Foram onze. Riram alto. No dia seguinte, ninguém mais contou nada perto de você.' },
    { r: 'Contar uma e voltar ao serviço', m: { feliz: 3 }, t: 'Você contou a mais curta. O chefe riu com atraso, da sala dele.' },
    { r: 'Dizer que era outra pessoa', m: { estresse: 3 }, t: 'Acharam muito engraçado. Agora pedem que você imite a outra pessoa.' }] },
  { id: 'aniversarioavo', espera: 9, p: c => c.f.avos, t: 'O aniversário de {q}', sobre: 'A família quer cinco minutos seus', x: c => `Vai ter bolo, primo e um tio que filma. ${E(c.p)} pediu só uma coisa: nada de falar de reza.`.replace('um tio que filma', c.f.ano >= 1985 ? 'um tio que filma' : 'um tio que canta'), ops: [
    { r: 'Fazer os cinco minutos', m: { laco: 6, feliz: 4 }, t: '{q} dormiu no terceiro. Acordou no aplauso e agradeceu a todos pela missa.' },
    { r: 'Dar a palavra a {q}', m: { laco: 8 }, t: '{q} falou por quarenta minutos. Você anotou tudo. Foi a melhor noite do ano, e não era sua.' }] },
  { id: 'casaamigo', espera: 9, p: c => c.f.amigos.filter(p => idadeDe71(c.f, p) >= 20 && idadeDe71(c.f, p) <= 60), t: '{q} quer você de mestre de cerimônias', sobre: 'Uma festa para noventa pessoas, sem pagar', x: () => '"É só falar umas coisinhas." A lista de coisinhas tem duas páginas e os nomes das tias.', ops: [
    { r: 'Aceitar de presente', m: { laco: 6, estresse: 3 }, t: 'Você acertou o nome de todas as tias. Uma chorou. Ela nem era tia.' },
    { r: 'Aceitar com cachê de amigo', m: { d: 600, laco: -1 }, t: '{q} pagou em três envelopes. Num deles tinha um vale-jantar.' },
    { r: 'Indicar {r}', m: { laco: -3, feliz: 1 }, t: '{r} foi. Disseram que foi ótimo. Disseram isso várias vezes.' }] },
  { id: 'critica', espera: 7, quando: c => c.h.rep >= 30, t: 'Saiu uma crítica', sobre: 'Três parágrafos e um adjetivo', x: c => `${era(c, [0, 'O jornal da cidade'], [2008, 'Um site de cultura'])} escreveu que você é "correto". Leu duas vezes para ver se havia mais alguma coisa.`.replace('"correto"', c.f.fem ? '"correta"' : '"correto"').replace('Leu', 'Você leu'), ops: [
    { r: 'Ler a crítica no palco', m: { rep: 3 }, t: 'Você leu com calma e sem raiva. O crítico estava na sala. Riu no segundo parágrafo, que era dele.' },
    { r: 'Reescrever o que ela aponta', m: { lap: 6, livre: -1 }, t: 'Doeu, e era verdade. A piada ficou com metade do tamanho.' },
    { r: 'Guardar na gaveta', m: { estresse: 1 }, t: 'A gaveta não fecha direito desde aquele dia.' }] },
  { id: 'convite', espera: 7, quando: c => c.h.rep >= 25 && c.f.ano >= 1930, t: 'Um convite para falar', sobre: 'Uma hora de conversa', x: c => `É ${era(c, [0, 'um programa de rádio da manhã'], [1970, 'um programa de entrevistas na televisão'], [2012, 'um podcast gravado numa garagem'])}. O apresentador quer saber "como nasce uma piada".`, ops: [
    { r: 'Contar histórias de casa', m: { rep: 4, laco: 0 }, t: 'Você falou da sua família por uma hora. O apresentador pediu o telefone da sua família.' },
    { r: 'Testar material novo', chance: 0.55, m: { rep: 6, lap: 6 }, t: 'Funcionou melhor do que no palco. Você roubou a ideia de você.', m2: { rep: -3 }, t2: 'O silêncio, gravado, dura mais.' }] },
  { id: 'dupla', espera: 12, quando: c => c.h.noites.length >= 5, t: '{r} propõe uma noite a dois', sobre: 'Os dois nomes no cartaz, o de {r} em cima', x: () => '"Metade do dinheiro, metade das risadas." {r} já decidiu qual metade.', ops: [
    { r: 'Aceitar', chance: 0.6, m: { d: 1800, rep: 4 }, t: 'Vocês brigaram no palco a noite toda. A plateia achou que era ensaiado. Vocês também, no fim.', m2: { d: 900, rep: -3 }, t2: '{r} falou por setenta minutos. Você disse "boa noite".' },
    { r: 'Aceitar com o seu nome em cima', chance: 0.4, m: { d: 2200, rep: 5 }, t: '{r} topou. O cartaz saiu com o seu nome em cima e um erro de grafia.', m2: { estresse: 2 }, t2: '{r} riu. Foi a única risada que você arrancou de {r} até hoje.' },
    { r: 'Recusar', m: { feliz: 1 }, t: '{r} chamou outra pessoa e contou a todos que você teve medo.' }] },
  { id: 'mestre', espera: 10, quando: c => c.h.noites.length >= 4, t: '{m} deixou um caderno para você', sobre: 'Vinte anos de piadas, sem um recado', x: () => 'Na capa está escrito "não prestam". Você abriu no meio da rua e riu parado, atrapalhando a passagem.'.replace('riu parado', 'ficou rindo'), ops: [
    { r: 'Estudar o jeito de cortar', m: { lap: 9, livre: -1 }, t: 'Toda página tem mais risco do que texto. Você entendeu o recado.' },
    { r: 'Devolver com um agradecimento', m: { feliz: 4, rep: 1 }, t: '{m} abriu a porta de roupão. "Já leu? Então agora joga fora."' },
    { r: 'Usar uma e dizer de quem é', chance: 0.7, m: { rep: 4 }, t: 'A sala aplaudiu {m}, que estava no balcão e fingiu procurar o casaco.', m2: { rep: -2 }, t2: 'A piada era de 1900 e bolinha. A referência também.' }] },
  { id: 'cachorrocaderno', unica: true, p: c => c.f.bichos.filter(b => b.especie === 'cachorro'), k: c => [...c.h.caderno].sort((a, b) => b.lap - a.lap), t: '{q} comeu o caderno', sobre: 'Sobrou a capa', x: () => 'A página de "{k}" está em algum lugar dentro de {q}. {q} não demonstra arrependimento.', ops: [
    { r: 'Reescrever de memória', m: { lap: 5, livre: -1 }, t: 'De memória, a piada voltou menor. {q} é bom de corte.' },
    { r: 'Colar os pedaços', m: { lap: -5, feliz: 2 }, t: 'Faltou uma palavra. Você contou assim mesmo, com um buraco no meio.' }] },
  { id: 'vizinho', espera: 9, quando: c => !c.f.r.casa, t: 'O vizinho de baixo bateu na porta', sobre: 'Você ensaia alto', x: () => '"Eu ouço todo dia. A do meio está sem graça." Ele trouxe anotações.', ops: [
    { r: 'Convidar para entrar', m: { lap: 7 }, t: 'Ele cortou três palavras e pediu café. Sobe toda quinta.' },
    { r: 'Passar a ensaiar baixo', m: { estresse: 2 }, t: 'Agora ele bate para reclamar que não está ouvindo.' }] },
  { id: 'bebeensaio', unica: true, p: c => c.f.r.mora.filter(m => m.bebe).map(m => m.p), t: 'Ensaiar com {q} no colo', sobre: 'Só dá para escrever entre uma mamada e outra', x: () => '{q} dorme com a sua voz. Quando você para, acorda. Quando você faz a pausa antes do final, também.', ops: [
    { r: 'Trocar as pausas por mais texto', m: { lap: -3, laco: 4 }, t: '{q} dormiu quatro horas. As piadas ficaram sem respiro. Você também.' },
    { r: 'Escrever de madrugada', m: { lap: 6, estresse: 5 }, t: 'Às quatro da manhã tudo é engraçado. Às nove, metade.' }] },
  { id: 'natalconvite', espera: 10, quando: c => c.f.mudou && c.h.rep >= 25, t: 'Um convite da sua cidade', sobre: 'Querem uma noite sua', x: c => `${c.f.natal} vai reabrir o salão antigo. No convite escreveram o seu nome de criança.`, ops: [
    { r: 'Ir pelo preço da passagem', m: { d: -300, rep: 4, feliz: 5 }, t: 'A professora do primário sentou na frente e levantou a mão para falar.' },
    { r: 'Ir com cachê', m: { d: 1500, feliz: 1 }, t: 'Pagaram certinho. Alguém comentou que você mudou.' },
    { r: 'Mandar uma gravação', se: c => c.f.ano >= 1960, m: { rep: 1 }, t: 'Passaram a gravação duas vezes. Na segunda, responderam.' }] },
  { id: 'novato', espera: 9, quando: c => c.h.noites.length >= 12, t: 'Alguém quer aprender com você', sobre: 'Tem dezenove anos e um caderno novo', x: () => 'Leu a lista de tudo o que você já contou. Pergunta qual é o segredo. Está com o lápis na mão.', ops: [
    { r: 'Dar uma tarde inteira', m: { livre: -1, feliz: 5, rep: 1 }, t: 'Você falou por três horas. No fim, quem tinha enchido uma página era você.' },
    { r: 'Dizer: "Sobe hoje"', m: { rep: 2 }, t: 'Subiu. Foi péssimo. Desceu rindo. Vai dar certo.' }] },
  { id: 'cadeira', unica: true, quando: c => c.f.i >= 68, t: 'Puseram uma cadeira no palco', sobre: 'Ninguém disse nada. Só puseram', x: c => `Você tem ${c.f.i} anos. A cadeira é boa, de braço. A plateia finge que ela sempre esteve ali.`, ops: [
    { r: 'Sentar', m: { rep: 2, estresse: -5 }, t: 'Você sentou e suspirou. Foi a maior risada da noite. Agora faz parte.' },
    { r: 'Contar tudo de pé, olhando para ela', m: { rep: 4, estresse: 3 }, t: 'Você tratou a cadeira como um rival. No fim, ofereceu a cadeira a um rapaz da primeira fila.' }] },
  { id: 'lingua', unica: true, quando: c => c.f.estrangeiro, t: 'Contar na língua daqui', sobre: 'Seu público ainda é de quem veio de fora', x: () => 'Metade das suas piadas depende de uma palavra que aqui não existe. {m} sugeriu trocar a palavra ou trocar o país.', ops: [
    { r: 'Traduzir com ajuda dos vizinhos', m: { rep: 5, livre: -1 }, t: 'Uma piada morreu na tradução. Outra, que era fraca, ficou ótima. Ninguém sabe explicar.' },
    { r: 'Fazer do sotaque o assunto', m: { rep: 4, estresse: 2 }, t: 'Você errou de propósito três vezes e sem querer cinco. Só riram das cinco.' }] },
  { id: 'branco', espera: 9, quando: c => c.f.v.mente.estresse >= 50, t: 'Nada tem graça', sobre: 'O caderno está aberto na mesma página há um mês', x: () => 'Você contou uma piada para o espelho. O espelho esperou o final.', ops: [
    { r: 'Parar por um tempo', m: { livre: -1, estresse: -8, feliz: 3 }, t: 'Você passou duas semanas sem escrever. Na terceira, uma frase apareceu no banho.' },
    { r: 'Escrever sobre não ter graça', m: { lap: 5, estresse: 2 }, t: 'Oito páginas tristes e uma frase boa. É a média.' }] }
];
