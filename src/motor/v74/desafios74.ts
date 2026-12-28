/**
 * VIDA 74 · AS CONVERSAS DAS OITO PRIMEIRAS VIDAS DESAFIO (as de `v71/desafios71` só existiam nas oito mais novas; estas
 * tinham um objetivo e nada no caminho). Mesmo formato: aparecem no Hoje, o botão diz o que muda, e o que muda é aquilo
 * de que o objetivo depende: a nota, o nome, a dívida, a casa, o laço com a filha, a vaga no time.
 */
import type { Vida } from '../tipos';
import type { DesafioId70 } from '../dados/desafios70';
import type { Estado71d, Passo71d } from '../v71/desafios71';
import { filhos, idade, idadePessoa, irmaos, mae } from '../nucleo';
import { clamp } from '../rng';
import { garantirFrente } from '../sistemas/frentes';
import { somarAoNome } from '../sistemas/notoriedade';
import { laco70 } from '../v70/efeitos70';

type E = Estado71d;
const passou = (v: Vida, e: E) => Math.floor((v.t - e.desde) / 12);
const deu = (e: E, id: string, op?: string) => (op ? e.passos?.[id]?.op === op : !!e.passos?.[id]);
const faz = (e: E, id: string, meses: number, v: Vida) => !!e.passos?.[id] && v.t - e.passos[id].t >= meses;
const naVez = (e: E, id: string, l: string[]) => l[Object.keys(e.passos ?? {}).filter(k => k.startsWith(`${id}:`)).length % l.length];
/** A nota de onde se estuda agora. */
const nota = (v: Vida, n: number) => { const x = v.educacao.basica ?? v.educacao.matricula; if (x) x.desempenho = clamp(x.desempenho + n); };
const toca = (v: Vida, n: number, nome = 0) => { const f = garantirFrente(v, 'musica'); f.habilidade = clamp(f.habilidade + n); f.auge = Math.max(f.auge, f.habilidade); if (nome) somarAoNome(v, 'arte', nome); };
const abate = (v: Vida, n: number, qual?: RegExp) => { const d = v.financas.dividas.filter(x => x.saldo > 0 && (!qual || qual.test(x.descricao))).sort((a, b) => b.jurosMes - a.jurosMes)[0]; if (d) d.saldo = Math.max(0, Math.round(d.saldo + n)); };
const casa = (v: Vida, e: E) => v.financas.bens.find(b => b.id === e.alvo);
const estado = (v: Vida, e: E, n: number) => { const b = casa(v, e); if (b?.estado !== undefined) b.estado = clamp(b.estado + n); };
const gado = (v: Vida, e: E) => { const b = casa(v, e); return b && 'rural' in b ? b.rural?.rebanhos.find(r => r.especie.startsWith('gado')) ?? b.rural?.rebanhos[0] : undefined; };
const campo = (v: Vida) => { const s = v.caminhos.esporte; return s && s.fase === 'profissional' ? s : undefined; };
const motorhome = (v: Vida) => v.financas.bens.find(b => b.tipo === 'veiculo' && b.modeloId === 'motorhome');
const seus = (v: Vida) => filhos(v).filter(f => f.vivo);

export const PASSOS74: Partial<Record<DesafioId70, Passo71d[]>> = {
  primeira: [
    { id: 'livros', quando: v => idade(v) <= 14 && !!v.educacao.basica, t: () => 'A professora Rute deixou três livros na sua carteira. Não disse que eram para você, nem que não eram.', ops: v => [
      { id: 'noite', r: 'Ler à noite, na luz do corredor', ef: 'A nota sobe bem; o sono paga', e: { estresse: 6 }, faz: () => nota(v, 9), t: 'O segundo livro tinha uma página dobrada. Alguém já tinha parado ali antes de você.' },
      { id: 'casa', r: 'Ler em voz alta, para a casa ouvir', ef: 'A nota sobe um pouco; a casa entra nisso com você', e: { a: 8, feliz: 3 }, a: mae(v)?.id, faz: () => nota(v, 5), t: `${mae(v)?.nome ?? 'A casa'} pediu para parar no meio do capítulo, porque o feijão estava queimando. E para continuar depois.` },
      { id: 'devolver', r: 'Devolver, por via das dúvidas', ef: 'Nada muda, e você fica com a dúvida', t: 'Ela pôs os livros de volta na sua carteira no dia seguinte. Agora com o seu nome.' }] },
    { id: 'sabado', quando: v => idade(v) >= 14 && idade(v) <= 16 && !!v.educacao.basica, t: () => 'O dono da feira ofereceu uma vaga aos sábados: descarregar caixa, das quatro ao meio-dia.', ops: v => [
      { id: 'aceitar', r: 'Aceitar', ef: 'Entra dinheiro em casa; a nota cai', e: { estresse: 7, a: 5 }, a: mae(v)?.id, faz: () => { v.financas.conta += 600; nota(v, -6); }, t: 'Você aprendeu a somar de cabeça mais depressa do que na escola. Na segunda, dormiu na aula de matemática.' },
      { id: 'contas', r: 'Oferecer-se para fazer as contas da barraca', ef: 'Entra menos dinheiro, e a nota não cai', e: { estresse: 3 }, faz: () => { v.financas.conta += 300; nota(v, 2); }, t: 'Achou um erro de quatro anos no caderno dele. Contra ele. Ganhou um caixote de manga.' },
      { id: 'nao', r: 'Dizer que sábado é dia de estudar', ef: 'A nota sobe; em casa, ninguém comenta', e: { estresse: 2, a: -3 }, a: mae(v)?.id, faz: () => nota(v, 6), t: 'Ninguém reclamou. Só deixaram a conta de luz em cima da mesa, virada para você.' }] },
    { id: 'taxa', quando: v => idade(v) >= 16 && idade(v) <= 19 && !v.educacao.matricula, t: () => 'A inscrição do vestibular custa o mesmo que o gás do mês.', ops: v => [
      { id: 'isencao', r: 'Pedir a isenção: seis papéis e duas filas', ef: 'Sai de graça; custa duas manhãs de estudo', e: { estresse: 5 }, faz: () => nota(v, -2), t: 'Faltava um papel. O moço do guichê olhou para a fila, olhou para você e carimbou.' },
      { id: 'rua', r: 'Deixar a rua fazer uma vaquinha', ef: 'A rua inteira passa a perguntar da prova', e: { feliz: 7, estresse: 6 }, t: 'Dona Zefa deu a maior parte, em moedas, e disse que era investimento.' },
      { id: 'pagar', r: 'Pagar e cozinhar na vizinha', ef: 'Resolve hoje', e: { custo: 110 }, t: 'Foram onze dias de panela atravessando a rua. A vizinha provava antes de devolver.' }] },
    { id: 'onibus', quando: v => !!v.educacao.matricula, t: () => 'Primeira semana de faculdade. São dois ônibus na ida, e a turma toda já se conhece de um colégio de que você nunca ouviu falar.', ops: v => [
      { id: 'biblioteca', r: 'Ficar na biblioteca até fechar', ef: 'A nota sobe bem; o cansaço também', e: { estresse: 7 }, faz: () => nota(v, 10), t: 'A bibliotecária passou a guardar a mesa da janela. Um dia guardou também um pão.' },
      { id: 'grupo', r: 'Entrar no grupo de estudo sem ser chamada', ef: 'A nota sobe, e você deixa de almoçar sozinha', e: { estresse: 2, feliz: 6 }, faz: () => nota(v, 6), t: 'Na segunda reunião, esperaram você chegar para começar.' },
      { id: 'auxilio', r: 'Procurar o auxílio que ninguém divulga', ef: 'Entra um dinheiro que ajuda com a passagem', faz: () => { v.financas.conta += 2400; }, t: 'O cartaz estava atrás da porta. Você tirou uma foto e colou outro na frente.' }] },
    { id: 'convites', quando: v => (v.educacao.matricula?.mesesRestantes ?? 99) <= 14 && idade(v) >= 19, t: () => 'São quatro convites para a formatura. Em casa, na rua e na feira, já são vinte e três pessoas de roupa escolhida.', ops: (v, e) => [
      { id: 'telao', r: 'Pedir um telão no pátio', ef: 'Cabe todo mundo; é mais uma briga no último ano', e: { estresse: 6, a: 8 }, a: mae(v)?.id, t: 'A reitoria negou duas vezes. Na terceira, foi a professora Rute quem ligou.' },
      { id: 'trocar', r: 'Trocar convites com a turma', ef: 'Você consegue mais seis', e: { feliz: 4 }, t: deu(e, 'onibus', 'grupo') ? 'O grupo de estudo deu todos os que tinha. "Os meus já viram isso", disse um.' : 'Você trocou dois por um resumo de trinta páginas, e achou justo.' },
      { id: 'quatro', r: 'Escolher quatro', ef: 'Você se concentra na prova final', faz: () => nota(v, 5), e: { a: 4 }, a: mae(v)?.id, t: 'Os outros dezenove ficaram do lado de fora, no portão, e fizeram mais barulho que o auditório.' }] }
  ],
  garagem: [
    { id: 'guitarra', quando: v => idade(v) <= 19, t: () => 'Seu Ênio veio buscar a guitarra. O filho dele ligou, depois de dois anos, e perguntou por ela.', ops: v => [
      { id: 'comprar', r: 'Juntar tudo e comprar uma', ef: 'Fica sua, e você toca melhor nela', e: { custo: 550 }, faz: () => toca(v, 4), t: 'Veio com um adesivo de banda que ninguém consegue identificar. Não sai.' },
      { id: 'limpar', r: 'Devolver com corda nova, limpa e afinada', ef: 'Você fica sem guitarra por uns meses, e ele fica do seu lado', e: { custo: 60, feliz: 3 }, faz: () => toca(v, 1, 1), t: 'O filho veio num domingo. Tocou mal, foi embora sem ela e pediu que você continuasse cuidando.' },
      { id: 'enrolar', r: 'Pedir mais um mês', ef: 'Você ensaia mais; ele esperava outra resposta', e: { estresse: 5 }, faz: () => toca(v, 3), t: 'Ele disse "claro". Passou a fechar a janela no ensaio.' }] },
    { id: 'bar', quando: v => idade(v) >= 18, t: () => 'Um bar chamou vocês para tocar na sexta. O pagamento é em batata frita.', ops: v => [
      { id: 'tocar', r: 'Tocar pela batata', ef: 'O nome anda um pouco', e: { feliz: 6 }, faz: () => toca(v, 2, 3), t: 'Eram nove pessoas. Uma delas cantou junto, e não era parente.' },
      { id: 'cobrar', r: 'Pedir cachê', ef: 'Entra dinheiro; vai menos gente', e: { custo: -300 }, faz: () => toca(v, 1, 1), t: 'O dono pagou em notas de cinco, contando devagar, para doer nos dois.' },
      { id: 'gravar', r: 'Não ir e gravar a música na garagem', ef: 'Você toca bem melhor; o nome quase não anda', e: { estresse: 4 }, faz: () => toca(v, 5, 1), t: 'No fundo da gravação dá para ouvir o cachorro do seu Ênio, no tempo certo.' }] },
    { id: 'baterista', quando: (v, e) => faz(e, 'bar', 12, v), t: () => 'O baterista passou num concurso em outra cidade. Ele quer que vocês esperem um ano.', ops: v => [
      { id: 'esperar', r: 'Esperar', ef: 'O nome esfria um pouco; a banda continua inteira', e: { feliz: 4 }, faz: () => toca(v, 2, -1), t: 'Ele mandava a bateria gravada numa mesa de repartição, com carimbo e tudo. Ficou bom.' },
      { id: 'sozinho', r: 'Seguir com o seu nome', ef: 'O nome anda bem; você perde os dois amigos do palco', e: { feliz: -6, estresse: 5 }, faz: () => toca(v, 2, 5), t: 'No primeiro cartaz, o seu nome saiu com um erro. Ninguém para rir junto.' },
      { id: 'outra', r: 'Chamar a menina que tocava na igreja', ef: 'Você toca melhor, e o nome anda', e: { estresse: 3 }, faz: () => toca(v, 4, 2), t: 'Ela ouviu as músicas uma vez e perguntou qual delas era a boa. Tinha razão.' }] },
    { id: 'contrato', quando: v => idade(v) >= 22 && (v.notoriedade?.valor ?? 0) >= 8, t: () => 'Uma gravadora quer as suas músicas. Todas, inclusive as que você ainda não fez.', ops: (v, e) => [
      { id: 'assinar', r: 'Assinar', ef: 'O nome dá um salto; entra dinheiro uma vez só', e: { custo: -15000, estresse: 6 }, faz: () => { toca(v, 0, 9); e.tom = 1; }, t: 'A caneta era deles também. Pediram de volta.' },
      { id: 'advogada', r: 'Levar para uma advogada ler', ef: 'O nome anda bem, e as músicas continuam suas', e: { custo: 1800 }, faz: () => toca(v, 0, 6), t: 'Ela riscou onze páginas das catorze. Eles aceitaram, e isso assustou mais.' },
      { id: 'nao', r: 'Rasgar e postar o vídeo rasgando', ef: 'O nome anda, do jeito difícil', e: { feliz: 5 }, faz: () => toca(v, 1, 4), t: 'O vídeo passou na frente da música. A música agradeceu a carona.' }] },
    { id: 'convite', volta: true, quando: (v, e) => idade(v) >= 20 && deu(e, 'bar') && v.t % 24 < 12, t: (_v, e) => naVez(e, 'convite', ['Um supermercado quer um jingle. A letra já vem pronta: rima "alface" com "desenlace".', 'Pediram que você abrisse o show de alguém. São vinte minutos, antes de o público chegar.', 'Uma escola quer que você conte a sua história aos alunos. A sua história ainda está no meio.', 'Um programa de auditório chamou. É para tocar e para cair numa piscina de bolinhas.']), ops: (v, e) => [
      { id: 'ir', r: 'Aceitar do jeito que veio', ef: 'O nome anda; dá um pouco de vergonha', e: { custo: -900, estresse: 4 }, faz: () => toca(v, 0, 3), t: naVez(e, 'convite', ['A cidade inteira canta. Você também, no chuveiro, sem querer.', 'Havia trinta pessoas e um técnico de som emocionado. Doze procuraram a música depois.', 'Um menino perguntou se dava dinheiro. A professora quis ouvir a resposta.', 'Você tocou molhado de bolinha. No dia seguinte, reconheceram você na farmácia.']) },
      { id: 'jeito', r: 'Aceitar, mudando uma coisa', ef: 'O nome anda menos, e você toca melhor', e: { feliz: 3 }, faz: () => toca(v, 2, 2), t: naVez(e, 'convite', ['Você trocou "desenlace" por "disfarce". O gerente disse que agora tinha história.', 'Você entrou na plateia e tocou dali. Quem chegava achava que era o show.', 'Em vez de falar, você levou cinco violões. A palestra durou a tarde.', 'Você pediu a piscina antes e a música depois. A música entrou no intervalo, e ficou.']) },
      { id: 'nao', r: 'Ficar em casa e compor', ef: 'Você toca bem melhor', e: { estresse: -3 }, faz: () => toca(v, 4), t: naVez(e, 'convite', ['Saiu uma música sobre alface. É das melhores.', 'Saiu meia música. A outra metade veio no banho, uma semana depois.', 'Você compôs até o seu Ênio bater na parede, no ritmo.', 'Saíram três. Duas eram a mesma.']) }] }
  ],
  zero: [
    { id: 'odete', quando: (v, e) => passou(v, e) <= 1 && v.moradia.tipo !== 'propria', t: () => 'Dona Odete, a dona do quarto, bateu à porta com um prato coberto. Quer saber se você entende de chuveiro.', ops: () => [
      { id: 'consertar', r: 'Consertar o chuveiro dela', ef: 'Um mês de aluguel fica por conta disso', e: { custo: -550, estresse: 3 }, t: 'O chuveiro voltou a esquentar, e a luz da cozinha passou a acender junto. Ela disse que era prático.' },
      { id: 'jantar', r: 'Dizer que não entende e aceitar o prato', ef: 'O ânimo melhora', e: { feliz: 8 }, t: 'Era arroz, ovo e quiabo. Ela ficou na porta até você dizer que estava bom. Estava.' },
      { id: 'fechar', r: 'Agradecer e fechar a porta', ef: 'Você não deve nada a ninguém', e: { estresse: -2, feliz: -4 }, t: 'O prato ficou do lado de fora, com um garfo. De manhã, você devolveu lavado.' }] },
    { id: 'caixa', quando: (v, e) => passou(v, e) >= 1, t: () => 'Uma vizinha antiga achou você: guardou uma caixa da sua casa. Dentro há panelas, fotos e um relógio de parede.', ops: () => [
      { id: 'ficar', r: 'Ficar com tudo', ef: 'Dói e consola', e: { feliz: 7, estresse: 3 }, t: 'O relógio atrasa onze minutos. Na sua casa sempre atrasou, e por isso vocês chegavam na hora.' },
      { id: 'vender', r: 'Ficar com as fotos e vender o resto', ef: 'Entra um dinheiro para a casa', e: { custo: -700 }, t: 'O comprador quis saber se o relógio funcionava. Você disse que sim, à maneira dele.' },
      { id: 'deixar', r: 'Pedir que ela guarde mais um pouco', ef: 'Fica para quando houver parede', e: { estresse: -3 }, t: '"Guardo", ela disse. "Mas a panela de pressão eu estou usando."' }] },
    { id: 'fiador', quando: (v, e) => passou(v, e) >= 2 && v.moradia.tipo !== 'propria', t: () => 'O banco pede dois anos de extrato e uma referência familiar. O formulário não tem a opção "nenhuma".', ops: v => [
      { id: 'odete', r: 'Escrever o nome de dona Odete', ef: 'O gerente aceita, e a entrada sai mais barata', e: { feliz: 5 }, faz: () => { v.financas.conta += 1500; }, t: 'No campo "parentesco", ela mesma escreveu "do quarto dos fundos". Passou.' },
      { id: 'extra', r: 'Pegar turno extra e juntar mais entrada', ef: 'Entra dinheiro; o corpo sente', e: { custo: -4000, estresse: 9, saude: -2 }, t: 'Foram quatro meses vendo o sol só de um lado. A poupança mudou de número.' },
      { id: 'cooperativa', r: 'Procurar uma cooperativa de moradia', ef: 'Custa a cota, e ela abate boa parte lá na frente', e: { custo: 1200 }, t: 'A reunião é toda quinta, numa sala com onze cadeiras e trinta pessoas. Você ficou de pé e votou.' }] },
    { id: 'cota', quando: (v, e) => deu(e, 'fiador', 'cooperativa') && faz(e, 'fiador', 24, v) && v.moradia.tipo !== 'propria', t: () => 'A cooperativa comprou o terreno. Quem entrou no começo pode usar a cota como entrada da casa.', ops: () => [
      { id: 'usar', r: 'Resgatar a cota corrigida', ef: 'O dinheiro da entrada cresce bastante', e: { custo: -14000 }, t: 'A assembleia aprovou por trinta a zero. Você já tinha cadeira.' },
      { id: 'doar', r: 'Passar metade para a família do fim da lista', ef: 'Cresce menos, e eles entram também', e: { custo: -7000, feliz: 12 }, t: 'Eles têm um menino que perguntou se podia escolher a cor. Escolheu laranja.' }] },
    { id: 'lote', quando: (v, e) => passou(v, e) >= 4 && v.moradia.tipo !== 'propria', t: () => 'Um colega vende um lote por um terço do preço. A escritura "está saindo".', ops: () => [
      { id: 'cartorio', r: 'Ir ao cartório antes', ef: 'Custa uma manhã e uma certidão', e: { custo: 90 }, t: 'O lote existe. Pertence à prefeitura, a uma viúva e a um time de várzea. A viúva joga no time.' },
      { id: 'sinal', r: 'Dar um sinal para não perder', ef: 'Pode ser a chance; pode ser o sinal', e: { custo: 5000, estresse: 8 }, t: 'O colega mudou de setor, depois de telefone, depois de estado.' },
      { id: 'nao', r: 'Dizer que prefere pagar o preço inteiro', ef: 'Nada muda', e: { estresse: -2 }, t: 'Ele riu. Três meses depois, veio perguntar se você conhecia um advogado.' }] }
  ],
  herdeira: [
    { id: 'goteira', quando: (v, e) => !!casa(v, e) && passou(v, e) <= 1, t: () => 'Choveu na sala de música. A goteira cai exatamente no piano, em dó.', ops: (v, e) => [
      { id: 'telhado', r: 'Consertar o telhado de verdade', ef: 'A casa melhora bem', e: { custo: 14000 }, faz: () => estado(v, e, 9), t: 'O telhadista achou lá em cima três baldes de três épocas. O mais antigo era de prata.' },
      { id: 'piano', r: 'Vender o piano e pagar o conserto com ele', ef: 'A casa melhora, e não sai dinheiro', e: { feliz: -5 }, faz: () => estado(v, e, 7), t: 'Seis homens desceram o piano pela escada. No último degrau, ele tocou uma nota.' },
      { id: 'balde', r: 'Pôr um balde, como sempre se fez', ef: 'De graça; a casa piora', faz: () => estado(v, e, -8), t: 'O balde encheu às três da manhã. Você levantou sem acender a luz, já sabendo o caminho.' }] },
    { id: 'quartos', quando: (v, e) => !!casa(v, e) && passou(v, e) >= 1, t: () => 'São sete quartos, e você dorme em um. Uma professora de canto quer alugar dois.', ops: v => [
      { id: 'alugar', r: 'Alugar para ela', ef: 'Uma das dívidas cai; o silêncio acaba', e: { estresse: 5, feliz: 4 }, faz: () => abate(v, -9000), t: 'Às sete da manhã, a casa inteira faz escala. Os retratos parecem gostar.' },
      { id: 'pensao', r: 'Abrir quatro quartos a estudantes', ef: 'As dívidas caem bem; a casa gasta', e: { estresse: 11 }, faz: () => { abate(v, -17000); const i = v.desafio70; if (i) estado(v, i, -7); }, t: 'Alguém pendurou uma toalha no seu bisavô. Ele ficou melhor de turbante.' },
      { id: 'so', r: 'Ficar só', ef: 'Nada entra, e nada quebra', e: { estresse: -4, feliz: -3 }, t: 'Você passou a jantar cada dia num cômodo. Leva um mês e pouco para dar a volta.' }] },
    { id: 'novela', quando: (v, e) => !!casa(v, e) && passou(v, e) >= 2, t: () => 'Uma produtora quer gravar uma novela na sua sala por três meses. A história é a de uma família rica que perde tudo.', ops: (v, e) => [
      { id: 'sim', r: 'Alugar e sair de perto', ef: 'Entra um bom dinheiro; a casa gasta', e: { custo: -32000 }, faz: () => estado(v, e, -6), t: 'Pintaram a biblioteca de verde. Na novela, quem morava ali também não sabia das contas.' },
      { id: 'consultora', r: 'Alugar e cobrar para ensinar a atriz', ef: 'Entra mais dinheiro; mexe com você', e: { custo: -41000, estresse: 8 }, faz: () => estado(v, e, -4), t: 'A atriz perguntou como você segurava a xícara quando os credores ligavam. Você mostrou. Usaram.' },
      { id: 'nao', r: 'Recusar', ef: 'A casa fica quieta', e: { feliz: 2 }, t: 'Gravaram na casa ao lado. Toda noite, às nove, a família de lá perde tudo, e dá para ouvir.' }] },
    { id: 'retrato', quando: (v, e) => !!casa(v, e) && passou(v, e) >= 4, t: () => 'Um museu quer comprar o retrato do seu bisavô. Atrás da moldura havia uma carta: ele também devia a casa.', ops: v => [
      { id: 'vender', r: 'Vender o retrato e ficar com a carta', ef: 'As dívidas caem muito', faz: () => abate(v, -30000), t: 'Na parede ficou um retângulo mais claro. É a parte mais conservada da sala.' },
      { id: 'emprestar', r: 'Emprestar o retrato, com o nome da casa na placa', ef: 'Entra pouco, e a casa vira notícia', e: { custo: -4000, feliz: 6 }, t: 'Na placa está escrito "acervo da família". A família foi ver, e era você.' },
      { id: 'ler', r: 'Pendurar a carta ao lado do retrato', ef: 'Nada entra. Pesa menos', e: { estresse: -10 }, t: 'A letra dele tremia no mesmo número em que a sua treme.' }] },
    { id: 'construtora', quando: (v, e) => !!casa(v, e) && passou(v, e) >= 6, t: () => 'Uma construtora oferece o dobro do valor pelo terreno. No desenho, onde é a biblioteca fica uma lixeira com sensor.', ops: v => [
      { id: 'nao', r: 'Recusar por escrito, à mão', ef: 'Eles param de ligar', e: { feliz: 6 }, t: 'O papel tinha o timbre da família. Sobravam três folhas, e uma valeu.' },
      { id: 'tombar', r: 'Pedir o tombamento da casa', ef: 'O imposto cai, e as dívidas também; é um ano de papel', e: { custo: 3000, estresse: 7 }, faz: () => abate(v, -12000), t: 'O fiscal do patrimônio tirou os sapatos para entrar. Ninguém tinha pedido.' },
      { id: 'jardim', r: 'Vender só o fundo do jardim', ef: 'As dívidas caem muito; o jardim acaba no muro', e: { feliz: -7 }, faz: () => abate(v, -45000), t: 'A jabuticabeira ficou do lado de lá. As jabuticabas continuam caindo do lado de cá.' }] }
  ],
  recomeco: [
    { id: 'portao', quando: (v, e) => passou(v, e) <= 1 && !!v.pessoas[e.alvo ?? '']?.vivo, t: (v, e) => `A mãe de ${v.pessoas[e.alvo!].nome} deixou você ver a menina no sábado, das duas às quatro, no portão.`, ops: (_v, e) => [
      { id: 'caderno', r: 'Levar o caderno que você fez na prisão', ef: 'Aproxima bastante', e: { a: 11 }, a: e.alvo, t: 'Ela contou as folhas uma por uma. Oitenta e quatro. Perguntou se dava para fazer mais.' },
      { id: 'boneca', r: 'Levar uma boneca grande', ef: 'Aproxima um pouco', e: { custo: 180, a: 5 }, a: e.alvo, t: 'Ela agradeceu olhando para a mãe. A boneca era para alguém de quatro anos, e ela tem sete.' },
      { id: 'cedo', r: 'Chegar uma hora antes e esperar', ef: 'Aproxima; o coração dispara', e: { a: 8, estresse: 6 }, a: e.alvo, t: 'Ela já estava na janela. Os dois fingiram que não tinham visto.' }] },
    { id: 'antigo', quando: (v, e) => passou(v, e) >= 1, t: () => 'Um conhecido de lá de dentro achou o seu número. Tem um serviço: dirigir uma noite, sem perguntar.', ops: (_v, e) => [
      { id: 'desligar', r: 'Desligar e trocar de número', ef: 'O dinheiro continua curto; o caminho, limpo', e: { custo: 40, estresse: 4 }, t: 'O número novo termina em 07. Você decorou por causa da idade dela.' },
      { id: 'ouvir', r: 'Dizer não, de frente, na praça', ef: 'Ele entende e não volta', e: { estresse: 9, feliz: 4 }, t: 'Ele ficou calado um tempo e perguntou se na sua obra tinham vaga. Tinham.' },
      { id: 'filha', r: 'Dizer que sábado você tem compromisso', ef: 'Aproxima, porque é verdade', e: { a: 5, estresse: 3 }, a: e.alvo, t: 'Ele riu. No sábado, das duas às quatro, você estava no portão.' }] },
    { id: 'reuniao', quando: (v, e) => passou(v, e) >= 2 && !!v.pessoas[e.alvo ?? '']?.vivo, t: (v, e) => `A escola de ${v.pessoas[e.alvo!].nome} mandou um bilhete: reunião de pais. Pela primeira vez, veio com o seu nome.`, ops: (_v, e) => [
      { id: 'ir', r: 'Ir, de camisa passada', ef: 'Aproxima bastante; você perde meio dia', e: { custo: 120, a: 12 }, a: e.alvo, t: 'A cadeira era de criança. Você ouviu a reunião inteira com os joelhos na altura das orelhas.' },
      { id: 'consertar', r: 'Ir e consertar o portão da escola', ef: 'Aproxima, e a escola inteira fica sabendo quem você é', e: { a: 9, feliz: 6, estresse: 3 }, a: e.alvo, t: 'O portão parou de ranger. Ela explicou às colegas que era de família.' },
      { id: 'telefonar', r: 'Ligar depois para saber como foi', ef: 'Você se poupa dos olhares; ela procurou você na sala', e: { a: -6, estresse: -3 }, a: e.alvo, t: 'Ela disse que foi bom. Disse também que a sua cadeira era azul.' }] },
    { id: 'porque', quando: (v, e) => passou(v, e) >= 3 && !!v.pessoas[e.alvo ?? '']?.vivo, t: (v, e) => `${v.pessoas[e.alvo!].nome}, com ${idadePessoa(v, v.pessoas[e.alvo!])} anos, perguntou o que você fez para ir preso.`, ops: (_v, e) => [
      { id: 'verdade', r: 'Contar tudo, com palavras que ela entenda', ef: 'Ela se afasta um pouco agora; depois, confia', e: { a: 6, estresse: 10 }, a: e.alvo, t: 'Ela perguntou do homem da bengala, e não de você. Você também pensa nele.' },
      { id: 'maior', r: 'Prometer contar quando ela fizer quinze', ef: 'Fica uma promessa', e: { a: 2 }, a: e.alvo, t: 'Ela pegou uma caneta e escreveu a data no caderno.' },
      { id: 'mentir', r: 'Dizer que foi um engano', ef: 'Resolve hoje; ela vai descobrir', e: { a: -4, estresse: -4 }, a: e.alvo, t: 'Ela balançou a cabeça. O primo dela já tinha contado.' }] },
    { id: 'bengala', quando: (v, e) => passou(v, e) >= 5, t: () => 'Na fila do posto de saúde, três pessoas à frente, está o homem da bengala.', ops: () => [
      { id: 'falar', r: 'Ir até ele', ef: 'Não dá para saber o que ele vai dizer', e: { estresse: 8, feliz: 7 }, t: 'Ele não apertou a sua mão. Guardou o seu lugar na fila enquanto você procurava o que dizer.' },
      { id: 'sair', r: 'Sair da fila sem ser visto', ef: 'Você perde a consulta e a chance', e: { feliz: -5 }, t: 'Você ouviu a bengala parar. Ele tinha visto.' },
      { id: 'carta', r: 'Escrever, mais tarde, uma carta', ef: 'Demora, e sai inteira', e: { estresse: 3, feliz: 5 }, t: 'Foram seis versões. A resposta veio em quatro linhas, e a última era "melhoras para a sua menina".' }] },
    { id: 'quinze', quando: (v, e) => { const f = v.pessoas[e.alvo ?? '']; return !!f?.vivo && idadePessoa(v, f) >= 15; }, t: (v, e) => `${v.pessoas[e.alvo!].nome} faz quinze anos. ${deu(e, 'porque', 'maior') ? 'Abriu o caderno na página da data e pôs na sua frente.' : 'Não quer festa. Quer passar o dia com você.'}`, ops: (_v, e) => [
      { id: 'obra', r: 'Mostrar a ela uma casa que você construiu', ef: 'Aproxima muito', e: { a: 14, feliz: 8 }, a: e.alvo, t: 'Ela passou a mão no azulejo e achou o que está torto. Você deixou aquele de propósito, ou diz que deixou.' },
      { id: 'encadernar', r: 'Ensinar a encadernar', ef: 'Aproxima muito, e leva a tarde', e: { a: 12, estresse: -4 }, a: e.alvo, t: 'O dela ficou melhor que o seu. Oitenta e quatro folhas, por escolha dela.' },
      { id: 'dinheiro', r: 'Dar um dinheiro para ela escolher', ef: 'Aproxima pouco', e: { custo: 500, a: 3 }, a: e.alvo, t: 'Ela guardou na carteira, atrás de uma foto de vocês no portão.' }] }
  ],
  ultima: [
    { id: 'agulha', quando: v => !!campo(v), t: () => 'O médico do clube oferece uma injeção no joelho antes de cada jogo. "Você não vai sentir nada." Ele diz isso como vantagem.', ops: v => { const s = campo(v)!; return [
      { id: 'aceitar', r: 'Aceitar', ef: 'Você volta ao time titular; o joelho paga', e: { saude: -7 }, faz: () => { s.espaco = 'titular'; s.lesoes += 1; }, t: 'Você não sentiu nada. Nem quando o joelho estalou, no treino de quinta.' },
      { id: 'piscina', r: 'Trocar o treino pesado por piscina', ef: 'O corpo melhora; a vaga continua no banco', e: { saude: 5, estresse: -3 }, faz: () => { s.foco = 'preservar'; }, t: 'Às seis da manhã, a piscina é sua e de quatro senhoras. Elas nadam mais que você.' },
      { id: 'ler', r: 'Estudar os vídeos dos adversários', ef: 'O técnico passa a escutar você; o seu nome sobe', e: { estresse: 3 }, faz: () => { s.reputacao = clamp((s.reputacao ?? 30) + 9); }, t: 'Você mostrou ao técnico que o goleiro deles sai sempre com a perna esquerda. Ele anotou na mão.' }]; } },
    { id: 'garoto', quando: (v, e) => !!campo(v) && deu(e, 'agulha'), t: () => 'O garoto que joga na sua posição tem dezenove anos e chama você de "senhor". Hoje pediu ajuda.', ops: v => { const s = campo(v)!; return [
      { id: 'ensinar', r: 'Ensinar tudo', ef: 'O grupo fica com você, e o nome sobe', e: { feliz: 7 }, faz: () => { s.reputacao = clamp((s.reputacao ?? 30) + 8); }, t: 'No jogo seguinte, ele fez a jogada que era sua. Olhou para o banco antes de comemorar.' },
      { id: 'metade', r: 'Ensinar quase tudo', ef: 'Você briga pela vaga e a ganha', e: { estresse: 6 }, faz: () => { s.espaco = 'titular'; }, t: 'O que faltava ele descobriu sozinho, em três semanas. Você levou seis anos.' },
      { id: 'nao', r: 'Dizer que ninguém ensinou você', ef: 'Nada muda na vaga; o vestiário repara', e: { feliz: -4 }, faz: () => { s.reputacao = clamp((s.reputacao ?? 30) - 5); }, t: 'Era mentira. Um lateral de trinta e quatro anos ensinou, em 2012. Você lembra do nome dele.' }]; } },
    { id: 'renovar', quando: (v, e) => !!campo(v) && passou(v, e) >= 1, t: () => 'O presidente do clube quer falar de contrato: mais uma temporada, com o salário pela metade e um bônus se houver título.', ops: v => { const s = campo(v)!; return [
      { id: 'aceitar', r: 'Aceitar', ef: 'Você ganha mais um ano para tentar', faz: () => { s.contratoAte = Math.max(s.contratoAte ?? 0, v.t + 24); if (s.salarioContrato) s.salarioContrato = Math.round(s.salarioContrato * 0.5); }, t: 'Ele apertou a sua mão com as duas dele. Pediu que você não corresse na escada.' },
      { id: 'titular', r: 'Aceitar, se começar jogando', ef: 'Mais um ano, no time titular; a cobrança dobra', e: { estresse: 10 }, faz: () => { s.contratoAte = Math.max(s.contratoAte ?? 0, v.t + 12); s.espaco = 'titular'; }, t: 'O técnico soube pelo rádio. Escalou você com uma caneta que falhava, passando duas vezes por cima.' },
      { id: 'pensar', r: 'Pedir para decidir no fim do campeonato', ef: 'Pode não haver proposta depois', e: { estresse: 4 }, t: 'Ele disse que entendia. Na sala ao lado, o garoto estava assinando.' }]; } },
    { id: 'menino', quando: (v, e) => !!campo(v) && passou(v, e) >= 2, t: () => 'Na saída do treino, um homem mostra uma camisa velha: é a que você deu a ele quando ele era menino.', ops: v => { const s = campo(v)!; return [
      { id: 'assinar', r: 'Assinar por cima da assinatura antiga', ef: 'O ânimo sobe', e: { feliz: 9 }, t: 'As duas não se parecem. Ele disse que preferia a nova.' },
      { id: 'jogo', r: 'Pôr a camisa por baixo da outra no próximo jogo', ef: 'O nome sobe, e o ânimo também', e: { feliz: 6, estresse: 3 }, faz: () => { s.reputacao = clamp((s.reputacao ?? 30) + 5); }, t: 'Não coube. Você jogou com ela amarrada no joelho.' },
      { id: 'devolver', r: 'Pedir a camisa de volta, brincando', ef: 'Vocês riem', e: { estresse: -5 }, t: 'Ele quase entregou. Vocês trocaram pela que você estava usando, suada. Ele saiu feliz e cheirando mal.' }]; } }
  ],
  fazenda: [
    { id: 'gerente', quando: (v, e) => !!casa(v, e) && passou(v, e) <= 1, t: () => 'O gerente do banco veio até a fazenda, de sapato claro. Trouxe três papéis e não quis café.', ops: v => { const d = v.financas.dividas.find(x => /no banco$/.test(x.descricao)); return [
      { id: 'juros', r: 'Pedir juro menor e mostrar as contas do leite', ef: 'O juro cai', e: { estresse: 6 }, faz: () => { if (d) d.jurosMes = Math.round(d.jurosMes * 0.75 * 10000) / 10000; }, t: 'Ele leu o caderno inteiro, com as manchas. No fim, aceitou o café.' },
      { id: 'vacas', r: 'Entregar vinte vacas como parte do pagamento', ef: 'A dívida cai bem; o leite também', faz: () => { const g = gado(v, v.desafio70!); if (g) g.cabecas = Math.max(0, g.cabecas - 20); abate(v, -70000, /no banco$/); }, t: 'Foram embora em dois caminhões. A que se chamava Prefeita não quis subir, e ficou.' },
      { id: 'nada', r: 'Dizer que vai pagar como está no papel', ef: 'Nada muda', e: { feliz: 3 }, t: 'Ele guardou os papéis e pisou onde não devia. O sapato não era mais claro.' }]; } },
    { id: 'escola', quando: (v, e) => passou(v, e) >= 1 && seus(v).length > 0, t: v => `${[...seus(v)].sort((a, b) => a.tNasc - b.tNasc)[0].nome} quer largar os estudos para ajudar na ordenha.`, ops: v => { const f = [...seus(v)].sort((a, b) => a.tNasc - b.tNasc)[0]; return [
      { id: 'nao', r: 'Dizer que não, de jeito nenhum', ef: 'O laço sente agora', e: { a: -4, estresse: 5 }, a: f.id, t: `${f.nome} bateu a porta. Às quatro da manhã, a porta do curral abriu mesmo assim. E às sete, a da escola.` },
      { id: 'tarde', r: 'Combinar: escola de manhã, curral à tarde', ef: 'Aproxima, e o gado fica mais bem cuidado', e: { a: 8 }, a: f.id, faz: () => { const g = gado(v, v.desafio70!); if (g) g.sanidade = clamp(g.sanidade + 8); }, t: 'O trabalho de ciências foi sobre mastite. Tirou dez. A professora não quis ver as fotos.' },
      { id: 'contas', r: 'Pôr o caderno de contas nas mãos de quem quer ajudar', ef: 'Aproxima muito; a dívida cai um pouco', e: { a: 10 }, a: f.id, faz: () => abate(v, -9000, /no banco$/), t: 'Na primeira noite, apareceu uma taxa que ninguém devia. O banco pediu desculpas por carta.' }]; } },
    { id: 'queijo', quando: (v, e) => !!casa(v, e) && passou(v, e) >= 1, t: () => 'O laticínio baixou o preço do leite. Uma cunhada diz que o seu queijo vale mais do que o leite inteiro.', ops: v => [
      { id: 'feira', r: 'Vender queijo na feira aos domingos', ef: 'Entra dinheiro; acabam os domingos', e: { custo: -16000, estresse: 8 }, t: 'Na terceira semana, um homem comprou seis e perguntou se havia segredo. Era a panela torta.' },
      { id: 'cooperativa', r: 'Juntar seis vizinhos e negociar o leite juntos', ef: 'Entra menos, e todo ano fica mais fácil', e: { custo: -9000, feliz: 6 }, faz: () => { const d = v.financas.dividas.find(x => /no banco$/.test(x.descricao)); if (d) d.saldo = Math.max(0, d.saldo - 15000); }, t: 'O comprador chegou para falar com você e encontrou sete cadeiras.' },
      { id: 'aceitar', r: 'Aceitar o preço novo', ef: 'Nada muda agora; o mês fica mais curto', e: { custo: 5000, estresse: -2 }, t: 'O caminhão levou o mesmo leite e deixou um recibo menor.' }] },
    { id: 'pasto', quando: (v, e) => !!casa(v, e) && passou(v, e) >= 2, t: () => 'O vizinho quer arrendar o pasto de baixo. É o que tem água, e é onde está a cruz.', ops: v => [
      { id: 'arrendar', r: 'Arrendar por três anos', ef: 'A dívida cai bem; o gado fica com menos pasto', faz: () => { abate(v, -60000, /no banco$/); const g = gado(v, v.desafio70!); if (g) g.sanidade = clamp(g.sanidade - 10); }, t: 'No contrato, uma linha a mais: ninguém mexe na cruz. Ele capina em volta todo mês.' },
      { id: 'agua', r: 'Vender só a água, por hora', ef: 'A dívida cai um pouco, e o pasto fica', faz: () => abate(v, -24000, /no banco$/), e: { estresse: 3 }, t: 'Vocês puseram um relógio na bomba. Ele atrasa, a favor do vizinho, e ninguém comenta.' },
      { id: 'nao', r: 'Dizer que aquele não', ef: 'Nada muda', e: { feliz: 4 }, t: 'Ele tirou o chapéu. "Eu perguntei por perguntar", disse, e era mentira dos dois.' }] },
    { id: 'seca', quando: (v, e) => !!casa(v, e) && passou(v, e) >= 3, t: () => 'Quarenta dias sem chuva. O capim está da cor da estrada.', ops: v => { const g = gado(v, v.desafio70!); return [
      { id: 'racao', r: 'Comprar ração para todas', ef: 'O gado passa bem', e: { custo: 26000 }, faz: () => { if (g) g.sanidade = clamp(g.sanidade + 6); }, t: 'O caminhão atolou na poeira. Ninguém sabia que dava.' },
      { id: 'vender', r: 'Vender trinta antes que emagreçam', ef: 'A dívida cai bem; o rebanho diminui', faz: () => { if (g) g.cabecas = Math.max(0, g.cabecas - 30); abate(v, -95000, /no banco$/); }, t: 'Choveu na quinta-feira. Você ficou na varanda, contando as que tinham ficado.' },
      { id: 'cana', r: 'Cortar a cana do fundo, com os filhos, toda madrugada', ef: 'Sai barato; o cansaço é grande, e o laço melhora', e: { estresse: 12, saude: -2, todos: 6 }, faz: () => { for (const f of seus(v)) laco70(v, f.id, 6); }, t: 'No décimo dia, cantavam. No vigésimo, só respiravam no mesmo ritmo.' }]; } }
  ],
  estrada: [
    { id: 'filhos', quando: (v, e) => passou(v, e) <= 1 && seus(v).length > 0, t: v => `Seus ${seus(v).length} filhos marcaram um almoço para falar da viagem. Trouxeram uma planilha.`, ops: v => { const f = seus(v)[0], todos = (n: number) => () => { for (const x of seus(v)) laco70(v, x.id, n); }; return [
      { id: 'ouvir', r: 'Ouvir a planilha inteira', ef: 'Aproxima os três; a partida atrasa um pouco', e: { estresse: 4 }, faz: todos(6), t: 'Na coluna "riscos" havia dezoito linhas. Na décima primeira estava escrito "saudade".' },
      { id: 'chave', r: 'Pôr a chave na mesa e perguntar quem vem', ef: 'Aproxima muito de um deles', e: { a: 12, feliz: 5 }, a: f.id, t: `${f.nome} foi até a primeira cidade. Voltou de ônibus, criticando o motorista.` },
      { id: 'sair', r: 'Sair antes da sobremesa, já com o motor ligado', ef: 'O ânimo sobe; eles ficam sentidos', e: { feliz: 9 }, faz: todos(-4), t: 'Pelo retrovisor, dava para ver os três na calçada. O mais novo ria escondido.' }]; } },
    { id: 'motor', quando: (v, e) => !!motorhome(v) && passou(v, e) >= 1, t: () => 'O motorhome morreu numa subida, com fumaça branca. A oficina mais perto fecha às cinco. São quatro e meia.', ops: v => { const b = motorhome(v)!, muda = (n: number) => () => { if (b.estado !== undefined) b.estado = clamp(b.estado + n); }; return [
      { id: 'oficina', r: 'Chamar o guincho e trocar a peça', ef: 'O motorhome melhora bem', e: { custo: 4800 }, faz: muda(16), t: 'O mecânico perguntou quem tinha cuidado daquele motor. Você abriu a mão, com graxa até o pulso.' },
      { id: 'voce', r: 'Consertar você, com arame e trinta e quatro anos de estrada', ef: 'Sai barato, e melhora um pouco', e: { custo: 80, estresse: 3, feliz: 7 }, faz: muda(7), t: 'Pegou às seis e dez. Um caminhoneiro que tinha parado para ajudar aplaudiu, sozinho.' },
      { id: 'dormir', r: 'Dormir ali mesmo e ver amanhã', ef: 'De graça; o motor continua ruim', e: { estresse: -6 }, faz: muda(-5), t: 'Dava para ver um vale inteiro. De manhã pegou de primeira, sem explicar nada.' }]; } },
    { id: 'carona', quando: (v, e) => passou(v, e) >= 2, t: () => 'Uma mulher de setenta e oito anos pede carona num posto, com uma gaiola vazia.', ops: () => [
      { id: 'levar', r: 'Levar', ef: 'O ânimo sobe', e: { feliz: 9 }, t: 'A gaiola era para o papagaio que ela ia buscar. Ele falava três línguas e xingava em duas.' },
      { id: 'almoco', r: 'Pagar um almoço e ouvir a história', ef: 'Custa um almoço e uma tarde', e: { custo: 90, feliz: 6, estresse: -5 }, t: 'Ela já deu a volta ao mundo duas vezes. A segunda foi porque esqueceu os óculos.' },
      { id: 'seguir', r: 'Seguir viagem', ef: 'Nada muda', e: { estresse: 2 }, t: 'Duas cidades depois, ela passou por você no banco de um conversível, acenando com a gaiola.' }] },
    { id: 'postal', quando: (v, e) => passou(v, e) >= 3 && seus(v).length > 0, t: () => 'Você achou um postal em branco no porta-luvas. É de uma cidade onde ainda não esteve.', ops: v => { const f = [...seus(v)].sort((a, b) => b.tNasc - a.tNasc)[0]; return [
      { id: 'mandar', r: `Escrever a ${f.nome}`, ef: 'Aproxima', e: { a: 10 }, a: f.id, t: 'Você escreveu "estou chegando lá". O carimbo saiu de outro país, e ninguém entendeu nada.' },
      { id: 'painel', r: 'Colar no painel, ao lado dos outros', ef: 'O ânimo sobe', e: { feliz: 7 }, t: 'É o primeiro que é seu. Ficou no meio, por cima do de Paris.' },
      { id: 'ir', r: 'Mudar o rumo e ir para lá', ef: 'Custa combustível; vale a história', e: { custo: 1600, feliz: 11 }, t: 'A cidade do postal tinha mudado de cor. O homem da banca disse que quem mudou foi a foto.' }]; } },
    { id: 'fila', quando: (v, e) => passou(v, e) >= 5, t: v => `${irmaos(v).some(x => x.vivo) ? 'No grupo da família' : 'No rádio da estrada'}, já conhecem você pelo nome do motorhome. Só que ele não tem nome.`, ops: () => [
      { id: 'milhao', r: 'Pintar "Segundo Milhão" na traseira', ef: 'O ânimo sobe', e: { custo: 250, feliz: 8 }, t: 'O pintor errou e escreveu "Segunda". Você deixou. Foi numa segunda mesmo.' },
      { id: 'numero', r: 'Pintar o número da sua antiga linha', ef: 'O ânimo sobe, e bate uma saudade', e: { custo: 250, feliz: 6, estresse: 2 }, t: 'Em três cidades, alguém fez sinal para você parar. Em duas, você parou.' },
      { id: 'sem', r: 'Deixar sem nome', ef: 'Nada muda', t: 'Passaram a chamar você de "a do motorhome sem nome". Pegou.' }] }
  ]
};
