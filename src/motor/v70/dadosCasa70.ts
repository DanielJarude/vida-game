/** VIDA 70 · as situações da casa dividida (só dados). `A` e `B` são os nomes de quem mora com você. */
import type { Pessoa, Vida } from '../tipos';
import type { Efeito70 } from './efeitos70';

export interface CtxCasa70 { v: Vida; a: Pessoa; b?: Pessoa; A: string; B: string }
/** O que a escolha faz além do clima e do dinheiro. */
export type Extra70 = 'sai_a' | 'sai_b' | 'par' | 'bicho' | 'louca_cada' | 'visita_nao';
export interface OpcaoCasa70 { id: string; rotulo: string; e: Efeito70; x?: Extra70; diz: string }
export interface SituacaoCasa70 { id: string; dois?: boolean; cabe?: (c: CtxCasa70) => boolean; titulo: string; texto: (c: CtxCasa70) => string; opcoes: (c: CtxCasa70) => OpcaoCasa70[] }

const O = (id: string, rotulo: string, e: Efeito70, diz: string, x?: Extra70): OpcaoCasa70 => ({ id, rotulo, e, diz, x });
const S = (id: string, titulo: string, texto: SituacaoCasa70['texto'], opcoes: SituacaoCasa70['opcoes'], cabe?: SituacaoCasa70['cabe'], dois = false): SituacaoCasa70 => ({ id, titulo, texto, opcoes, cabe, dois });
const trabalha = (p?: Pessoa) => !!p && p.renda > 0;

export const SITUACOES_CASA70: SituacaoCasa70[] = [
  S('aluguel', 'O aluguel vence amanhã', c => `${c.A} ainda não pagou a parte do aluguel deste mês. Diz que o dinheiro entra na semana que vem.`, c => [
    O('cobre', 'Cobrir a parte e receber depois', { custo: 250, a: 10 }, `Você pagou. ${c.A} devolveu quase tudo, em duas vezes, e não esqueceu o favor.`),
    O('conversa', `Conversar com ${c.A} e o dono do imóvel`, { a: 3, estresse: 2 }, 'O dono aceitou receber no dia dez. A conversa foi chata e resolveu.'),
    O('cobra', 'Cobrar na frente de todo mundo', { a: -14, todos: -2 }, `O dinheiro apareceu no mesmo dia. ${c.A} passou a semana sem falar com você.`)]),
  S('festa', 'Festa na véspera', c => `${c.A} chamou doze pessoas para hoje à noite. Você acorda cedo amanhã.`, c => [
    O('entra', 'Entrar na festa', { feliz: 4, estresse: 2, a: 7 }, 'Você dormiu três horas. Valeu a foto na cozinha com todo mundo.'),
    O('meia', 'Combinar silêncio à meia-noite', { a: 2 }, 'Meia-noite e quinze, a música parou. Foi quase o combinado.'),
    O('acaba', 'Pedir para cancelar', { a: -9, estresse: -1 }, `${c.A} avisou um por um que não ia mais ter. A casa ficou quieta demais.`)]),
  S('prova', 'Semana de prova', c => `${c.A} tem uma prova que decide o ano e pediu silêncio na casa até sexta.`, c => [
    O('ajuda', 'Fazer o jantar e tomar a lição', { a: 11, estresse: 1 }, `${c.A} passou. A primeira pessoa a saber foi você, por um grito no corredor.`),
    O('quieta', 'Baixar o som e fechar a porta', { a: 5 }, 'Cinco dias de fone de ouvido. Ninguém reclamou.'),
    O('normal', 'Viver a semana como sempre', { a: -7, feliz: 1 }, `${c.A} foi estudar na casa de outra pessoa e voltou com a cara fechada.`)], c => c.a.ocupacao === 'estudante' || !!c.a.estudo),
  S('bicho', 'Um gato na porta', c => `${c.A} achou um gato na chuva e trouxe para casa "só por hoje". Isso foi há três dias.`, c => [
    O('fica', 'O gato fica', { custo: 180, a: 8, feliz: 3 }, 'Ganhou nome, pote e o melhor lugar do sofá. A ração entrou na conta da casa.', 'bicho'),
    O('dono', 'Procurar um dono no bairro', { a: 3 }, `Uma vizinha ficou com ele. ${c.A} visita aos domingos.`),
    O('nao', 'Dizer que não dá', { a: -8 }, `${c.A} levou o gato para um abrigo e voltou sem conversar.`)], c => !c.v.casa70?.bicho),
  S('namoro', 'Já mora aqui, só não paga', c => `Quem namora com ${c.A} dormiu aqui todas as noites do mês. Tem escova, prateleira e chave.`, c => [
    O('entra', 'Convidar para morar e dividir as contas', { a: 9 }, `Virou morador de verdade, com nome na porta do quarto de ${c.A} e parte nas contas.`, 'par'),
    O('regra', 'Combinar: só no fim de semana', { a: -4 }, 'O combinado foi para a geladeira, num papel com ímã.', 'visita_nao'),
    O('deixa', 'Deixar como está', { a: 2, estresse: 3 }, 'O banho demora, a comida acaba, a conta de luz sobe. Você fez as contas de cabeça e não disse nada.')], c => !c.v.casa70?.moradores.some(m => m.com)),
  S('comida', 'A lasanha sumiu', c => `A sua comida some da geladeira, sempre a parte com o seu nome. Hoje foi a lasanha. ${c.A} estava em casa.`, c => [
    O('compra', 'Fazer uma compra só para a casa toda', { custo: 120, todos: 5 }, 'A lista ficou na porta da geladeira. Cada um risca o que acaba.'),
    O('ri', `Perguntar rindo para ${c.A}`, { a: 4 }, `${c.A} confessou antes de você terminar a frase e pagou uma pizza.`),
    O('bilhete', 'Deixar um bilhete irritado', { a: -7, todos: -2 }, 'O bilhete ganhou resposta. A resposta ganhou outra. Durou duas semanas.')]),
  S('emprego', `Sem trabalho`, c => `${c.A} perdeu o emprego. Tem dinheiro para um mês e pediu para ninguém contar para a família.`, c => [
    O('segura', 'Segurar a parte até arrumar outro', { custo: 900, a: 16 }, `Foram três meses. No primeiro salário novo, ${c.A} chegou com um envelope e um bolo.`),
    O('contatos', 'Ajudar a procurar vaga', { a: 9, estresse: 2 }, 'Vocês refizeram o currículo na mesa da cozinha. A quarta entrevista deu certo.'),
    O('prazo', 'Dar um mês de prazo', { a: -10 }, `${c.A} fez as malas antes do prazo e agradeceu o que deu para agradecer.`, 'sai_a')], c => !!c.a.aperto && c.a.aperto.tipo === 'desemprego' && !c.a.aperto.resolvido || (c.a.renda === 0 && c.a.ocupacao !== 'estudante')),
  S('briga', 'Dois que não se falam', c => `${c.A} e ${c.B} brigaram por causa do banheiro e agora só conversam por você.`, c => [
    O('mesa', 'Sentar os dois na mesma mesa', { a: 5, b: 5, estresse: 3 }, `Demorou uma hora. ${c.A} pediu desculpas primeiro, ${c.B} pediu melhor.`),
    O('ladoa', `Dar razão a ${c.A}`, { a: 9, b: -13 }, `${c.B} passou a jantar no quarto.`),
    O('ladob', `Dar razão a ${c.B}`, { b: 9, a: -13 }, `${c.A} passou a jantar no quarto.`),
    O('fora', 'Ficar fora disso', { a: -3, b: -3 }, 'Passou sozinho, em três semanas de portas batendo.')], undefined, true),
  S('banheiro', 'A fila do banheiro', c => `Sete da manhã, um banheiro só, e ${c.A} no banho há quarenta minutos.`, c => [
    O('escala', 'Fazer uma escala de horários', { todos: 4, estresse: -1 }, 'A escala ficou atrás da porta. Funcionou melhor do que qualquer um esperava.'),
    O('cedo', 'Acordar meia hora antes', { estresse: 2, a: 2 }, 'Você passou a tomar café com o rádio baixo e a casa dormindo. Tem seu charme.'),
    O('bate', 'Bater na porta até abrir', { a: -6 }, `${c.A} saiu com espuma no cabelo e uma opinião sobre você.`)]),
  S('madrugada', 'Duas da manhã', c => `${c.A} chega do trabalho de madrugada, liga a televisão e frita ovo.`, c => [
    O('fala', 'Falar no dia seguinte, com calma', { a: 3 }, `${c.A} não fazia ideia de que dava para ouvir. Comprou um fone.`),
    O('troca', 'Trocar de quarto com quem dorme pesado', { todos: 2, estresse: -2 }, 'Uma tarde carregando colchão. O silêncio pagou o esforço.'),
    O('grita', 'Gritar do quarto', { a: -8, estresse: 1 }, 'A televisão desligou. O clima também.')], c => trabalha(c.a)),
  S('parente', 'Só por uns dias', c => `Alguém da família de ${c.A} chegou com duas malas e vai dormir na sala "até resolver umas coisas".`, c => [
    O('acolhe', 'Receber bem e combinar um mês', { custo: 150, a: 10 }, 'Foram cinco semanas de café passado cedo e casa arrumada. Fez falta quando foi embora.'),
    O('semana', 'Uma semana, no máximo', { a: 1 }, 'No oitavo dia o sofá voltou a ser sofá.'),
    O('nega', 'Dizer que a casa não comporta', { a: -10 }, `${c.A} pagou uma pensão do próprio bolso.`)]),
  S('goteira', 'Goteira na sala', () => 'A chuva entrou pelo teto e molhou o sofá. O dono do imóvel diz que é da conta de quem mora.', () => [
    O('racha', 'Consertar e rachar entre todos', { custo: 220, todos: 4 }, 'O pedreiro levou uma tarde. A mancha no teto ficou parecendo um mapa.'),
    O('briga', 'Insistir com o dono até ele pagar', { estresse: 4, todos: 5 }, 'Seis ligações e uma foto do balde. Ele pagou.'),
    O('balde', 'Deixar um balde', { todos: -4 }, 'O balde virou móvel. O sofá não secou direito.')]),
  S('vizinho', 'O vizinho no portão', c => `O vizinho veio reclamar do barulho. Pelo horário, foi ${c.A}.`, c => [
    O('desculpa', 'Pedir desculpas em nome da casa', { a: 5, estresse: 1 }, 'O vizinho foi embora com um pedaço de bolo e uma promessa.'),
    O('entrega', `Chamar ${c.A} para resolver`, { a: -3 }, `${c.A} foi até o portão, ouviu tudo e baixou o som por um mês.`),
    O('discute', 'Dizer que a casa é de vocês', { a: 4, estresse: 5 }, 'O vizinho agora fecha a janela com força quando alguém passa.')]),
  S('luz', 'A conta de luz dobrou', c => `A conta veio com o dobro do valor. ${c.A} deixa o aquecedor ligado no quarto.`, c => [
    O('divide', 'Dividir igual e combinar limite', { custo: 90, a: 3 }, 'O limite foi escrito na conta, com caneta vermelha. No mês seguinte caiu.'),
    O('paga', `${c.A} paga a diferença`, { a: -6 }, `${c.A} pagou e comprou um cobertor.`),
    O('cacada', 'Caçar os aparelhos ligados, todo mundo junto', { todos: 4, feliz: 1 }, 'Acharam uma geladeira antiga ligada na área, vazia. Ninguém sabe desde quando.')]),
  S('aniversario', 'O bolo é por sua conta?', c => `É aniversário de ${c.A}, e ninguém da casa lembrou até as cinco da tarde.`, c => [
    O('bolo', 'Correr atrás de um bolo', { custo: 80, a: 12, feliz: 2 }, `${c.A} fingiu que não esperava. Chorou no segundo pedaço.`),
    O('jantar', 'Cozinhar com o que tem', { a: 8 }, 'Macarrão com uma vela em cima. Virou tradição da casa.'),
    O('nada', 'Dar parabéns no corredor', { a: -5 }, `${c.A} agradeceu e foi jantar fora sem chamar ninguém.`)]),
  S('gripe', 'Febre no quarto do lado', c => `${c.A} está de cama com febre há dois dias e diz que não é nada.`, () => [
    O('medico', 'Levar ao médico', { a: 13, estresse: 2 }, 'Era infecção na garganta. Remédio, repouso e a sua sopa, que melhorou com a prática.'),
    O('sopa', 'Fazer sopa e deixar na porta', { a: 8 }, 'A tigela voltou lavada, com um bilhete.'),
    O('longe', 'Manter distância', { a: -7 }, 'Você não pegou. A casa inteira reparou.')]),
  S('carona', 'Emprestou sem pedir', c => `${c.A} usou a sua melhor roupa numa entrevista e devolveu com uma mancha.`, c => [
    O('perdoa', 'Deixar para lá', { a: 7, custo: 60 }, `${c.A} conseguiu a vaga. A mancha saiu na segunda lavagem.`),
    O('troca', 'Pegar algo emprestado também', { a: 4, feliz: 2 }, 'O armário dos dois virou um só, com regras.'),
    O('chave', 'Passar a trancar o armário', { a: -8 }, 'O barulho da chave todo dia de manhã disse o resto.')]),
  S('chave', 'Trancou por fora', c => `${c.A} perdeu a chave pela terceira vez e tocou a campainha às quatro da manhã.`, c => [
    O('copia', 'Fazer cópias e deixar uma na vizinha', { custo: 50, a: 6 }, 'A vizinha virou guardiã da chave e das novidades da casa.'),
    O('abre', 'Abrir e voltar a dormir', { a: 4, estresse: 1 }, `${c.A} deixou pão quente na mesa.`),
    O('bronca', 'Dar uma bronca na porta mesmo', { a: -6 }, 'O prédio inteiro ouviu. A chave nunca mais sumiu.')]),
  S('ex', 'Alguém do passado', c => `Um antigo namoro de ${c.A} apareceu na porta pedindo para conversar. ${c.A} não quer descer.`, c => [
    O('desce', `Descer e dizer que ${c.A} não vai`, { a: 10, estresse: 2 }, `Foi embora sem escândalo. ${c.A} ficou na escada ouvindo tudo.`),
    O('junto', 'Descer junto', { a: 8 }, 'Cinco minutos de conversa e uma caixa com livros devolvidos.'),
    O('nada', 'Não se meter', { a: -4 }, 'Ficou uma hora no portão. Todo mundo fingiu que a casa estava vazia.')]),
  S('faxina', 'Visita com luva de borracha', c => `Alguém da família de ${c.A} veio passar o dia e está lavando a cozinha de vocês com uma cara péssima.`, c => [
    O('lava', 'Pegar um pano e ajudar', { a: 7, estresse: -1 }, 'Em duas horas a cozinha mudou de cor. Sobrou comida para a semana.'),
    O('elogia', 'Fazer um café e conversar', { a: 5 }, `Você ouviu três histórias de ${c.A} criança. Vai usar todas.`),
    O('some', 'Sair de casa até acabar', { a: -4 }, 'Quando você voltou, os seus potes tinham sido julgados e jogados fora.')]),
  S('quarto', 'O quarto da frente', c => `${c.A} quer trocar de quarto com ${c.B}: é maior, tem sol e o mesmo preço.`, c => [
    O('sorteio', 'Sortear', { a: 2, b: 2 }, `Papelzinho na panela. ${c.B} ganhou e fingiu surpresa.`),
    O('preco', 'Quem fica com o maior paga mais', { a: 5, b: 3 }, 'A conta foi feita na hora, no verso de um boleto. Todo mundo achou justo.'),
    O('fica', 'Deixar como está', { a: -7, b: 4 }, `${c.A} mediu o próprio quarto e contou a medida para todo mundo.`)], undefined, true),
  S('praga', 'Ela voa', c => `Uma barata na cozinha. ${c.A} está em cima da cadeira e não pretende descer.`, () => [
    O('mata', 'Resolver com o chinelo', { a: 6, feliz: 1 }, 'Um golpe só. O seu prestígio na casa nunca foi tão alto.'),
    O('dedetiza', 'Chamar a dedetização', { custo: 160, todos: 4 }, 'Um dia fora de casa, todos no mesmo banco da praça, e pronto.'),
    O('cadeira', 'Subir na cadeira também', { a: 7, estresse: 2 }, 'Ficaram ali vinte minutos. Ela foi embora por conta própria.')]),
  S('sofa', 'O sofá da calçada', c => `${c.A} achou um sofá quase novo na rua e precisa de ajuda para subir a escada.`, c => [
    O('sobe', 'Subir o sofá', { a: 7, feliz: 2 }, 'Entortou o corrimão e passou. É o melhor lugar da casa.'),
    O('lava', 'Só se lavar antes', { custo: 70, a: 5 }, 'Dois dias secando no sol. Cheira a sabão até hoje.'),
    O('nao', 'De jeito nenhum', { a: -6 }, `${c.A} vendeu o sofá para o vizinho e não contou por quanto.`)]),
  S('reajuste', 'O dono quer aumento', () => 'Carta do dono do imóvel: ele quer reajustar o aluguel acima do contrato, ou o imóvel de volta.', () => [
    O('contrato', 'Mostrar o contrato, todos juntos', { todos: 6, estresse: 3 }, 'Ele leu a cláusula duas vezes e disse que tinha se enganado.'),
    O('acordo', 'Pagar uma pintura e manter o valor', { custo: 260, todos: 3 }, 'Um fim de semana com rolo na mão. A sala ficou de uma cor que ninguém escolheu.'),
    O('sozinho', 'Resolver por conta própria', { estresse: 5, todos: -3 }, 'O valor ficou. A casa reclamou de não ter sido avisada.')]),
  S('choro', 'Luz acesa na cozinha', c => `Uma da manhã. ${c.A} está na cozinha, no escuro da geladeira aberta, e andou chorando.`, c => [
    O('senta', 'Sentar e ouvir', { a: 14, estresse: 1 }, 'Vocês viram o dia nascer. O assunto ficou entre vocês.'),
    O('cha', 'Fazer um chá e não perguntar', { a: 9 }, `Duas xícaras e quase nenhuma palavra. ${c.A} dormiu.`),
    O('volta', 'Voltar para o quarto sem fazer barulho', { a: -5 }, `${c.A} viu a sua sombra na parede.`)]),
  S('domingo', 'Domingo sem combinar', () => 'Pela primeira vez em meses, todo mundo está em casa no domingo e ninguém tem plano.', () => [
    O('almoco', 'Fazer um almoço grande', { custo: 110, todos: 8, feliz: 4 }, 'Cada um fez um prato. Dois deram certo. Sobrou louça e risada.'),
    O('jogo', 'Jogar cartas até escurecer', { todos: 6, feliz: 3 }, 'A discussão sobre as regras durou mais que o jogo.'),
    O('dorme', 'Dormir o dia inteiro', { estresse: -4 }, 'A casa ficou quieta, e ninguém achou ruim.')]),
  S('louca', 'A pia não tem mais fundo', c => `A louça está há quatro dias na pia. A última panela é de ${c.A}, a primeira é sua.`, c => [
    O('mutirao', 'Lavar tudo juntos, com música', { todos: 5 }, 'Quarenta minutos. O fundo da pia tinha uma cor que ninguém lembrava.'),
    O('cadaum', 'Cada um lava o que suja, a partir de hoje', { todos: 1 }, 'Cada um escolheu o seu prato e escreveu o nome embaixo.', 'louca_cada'),
    O('lava', 'Lavar por conta própria', { a: 3, estresse: 3 }, `${c.A} agradeceu. Na quinta-feira a pia encheu de novo.`)], c => c.v.casa70?.regras.louca === 'rodizio'),
];
