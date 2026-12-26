/**
 * VIDA 65 · O LAÇO COM MAIS HISTÓRIA. O par e os filhos repetiam o mesmo punhado de pedidos em toda vida. Aqui entram
 * novas vontades para o par, para os pais, irmãos e amigos, e — o que faltava — a CRIAÇÃO: o filho (ou enteado) entra no
 * laço aos 6 anos, com pedidos da idade dele (os `k65_`), e os pedidos de adulto continuam a partir dos 18.
 *
 * A memória é a do jogo (`v53/vistos53`): o sorteio agora é por TIPO de laço (antes era por pessoa, e por isso nada
 * lembrava de uma vida para a outra), e o que as vidas anteriores viram pesa muito menos.
 */
import type { Pessoa, Vida, Vinculo } from '../tipos';
import { filhos, idade, idadePessoa, seusFilhos71 } from '../nucleo';
import { flex } from '../texto';
import { moraJunto } from '../sistemas/vinculos';
import { sm44 } from '../v44/criacao/criacao44';
import { VONTADES44, type ModeloVontade44, type Resposta44 } from '../v44/laco/laco44';
import { anoDe } from '../tempo';
import { cabeConviteDoFilho71, convidarFilho71, negarFilho71 } from '../sistemas/fora71';

const o = (p: Pessoa, m: string, f: string) => flex(p.genero, m, f, m);
const ele = (p: Pessoa) => o(p, 'ele', 'ela');
const ip = (v: Vida, p: Pessoa) => idadePessoa(v, p);
const rom = (vin: Vinculo) => vin.romance!;
const R = (id: string, rotulo: string, sobre: string, sim: boolean, ef: Resposta44['ef'], x: Partial<Resposta44> = {}): Resposta44 => ({ id, rotulo, sobre, sim, ef, ...x });
const era = (v: Vida) => anoDe(v.t);

const PAR: ModeloVontade44[] = [
  { tipo: 'p65_ferias_separadas', para: ['par'], volta: 7, quando: (_v, _p, vin) => !!rom(vin) && ['morando_junto', 'casamento'].includes(rom(vin).estagio),
    titulo: () => 'Férias separadas', intro: (_v, p) => `${p.nome} foi sincero: "este ano eu queria passar uma semana com meus amigos. Sem drama, só preciso respirar."`,
    respostas: (_v, p) => [
      R('ir', 'Dizer que vá, de coração', 'Confiar também é presente.', true, { conf: 8, prox: 1 }),
      R('juntos', 'Propor uma semana de cada lado, e uma juntos', 'Meio a meio: dá para todo mundo.', true, { prox: 4, conf: 4 }),
      R('ciume', 'Fazer cara feia e dizer "como quiser"', `${p.nome} vai, mas leva a cara feia na mala.`, false, { tensao: 9, conf: -4 })
    ] },
  { tipo: 'p65_conta_conjunta', para: ['par'], volta: 9, quando: (_v, _p, vin) => ['morando_junto', 'casamento'].includes(rom(vin).estagio),
    titulo: () => 'A conta conjunta', intro: (_v, p) => `${p.nome} perguntou, sem rodeio: "a gente junta as contas ou cada um cuida das suas?"`,
    respostas: (_vv, p) => [
      R('juntar', 'Juntar tudo numa conta só', 'Um orçamento, duas cabeças.', true, { conf: 9, prox: 4 }),
      R('mista', 'Uma conta da casa e cada um com a sua', 'As despesas dividem; o resto fica livre.', true, { conf: 5, tensao: -3 }),
      R('separar', 'Manter tudo separado', `${p.nome} acha frio, mas respeita.`, false, { tensao: 5, conf: -2 })
    ] },
  { tipo: 'p65_emigrar', para: ['par'], volta: 12, unica: true, quando: (v, p) => ip(v, p) >= 24 && ip(v, p) <= 50 && idade(v) >= 24,
    titulo: () => 'Morar em outro país', intro: (_v, p) => `${p.nome} guardou o papel por semanas: uma vaga fora do país, num lugar de que vocês só ouviram falar. "Eu não aceito sem você."`,
    respostas: (v, p) => [
      R('ir', 'Topar a aventura', 'Língua nova, vida nova, o mesmo abraço.', true, { prox: 11, conf: 9, tensao: 3 }, { custo: sm44(v, 4) }),
      R('adiar', 'Pedir dois anos para decidir', `${p.nome} aceita esperar, não sem um suspiro.`, false, { tensao: 6 }),
      R('nao', 'Dizer que a sua vida é aqui', 'Respeitável. E pode custar caro.', false, { tensao: 13, conf: -5 }, { ferida: true })
    ] },
  { tipo: 'p65_negocio_a_dois', para: ['par'], volta: 10, quando: (v, p) => ip(v, p) >= 25 && v.financas.conta >= sm44(v, 8),
    titulo: () => 'Um negócio a dois', intro: (_v, p) => `${p.nome} desenhou num guardanapo o que seria uma pequena empresa de vocês. "A gente trabalha bem junto. Pensa."`,
    respostas: (v, p) => [
      R('topar', 'Entrar na ideia com dinheiro e tempo', 'Sociedade e casamento no mesmo balcão.', true, { prox: 7, conf: 8, tensao: 4 }, { custo: sm44(v, 6) }),
      R('teste', 'Fazer um piso pequeno, nos fins de semana', 'Testar antes de apostar.', true, { prox: 4, conf: 4 }, { custo: sm44(v, 1) }),
      R('nao', 'Dizer que casa e trabalho não se misturam', `${p.nome} guarda o guardanapo na gaveta.`, false, { tensao: 4, conf: -3 })
    ] },
  { tipo: 'p65_vicio', para: ['par'], volta: 8, quando: (v, _pp, vin) => rom(vin).estagio !== 'namoro' || v.t - vin.tInicio >= 24,
    titulo: () => 'Um hábito que preocupa', intro: (_v, p) => `${p.nome} anda bebendo mais do que antes, e o celular virou a primeira e a última coisa do dia. Hoje você notou sozinho.`,
    respostas: (_v, p) => [
      R('conversar', 'Conversar com calma, sem acusar', `${p.nome} admite e pede ajuda para frear.`, true, { conf: 8, prox: 4, tensao: -4 }),
      R('juntos', 'Mudar o hábito junto: os dois', 'Fica mais fácil quando não é só um.', true, { prox: 8, conf: 5 }),
      R('calar', 'Deixar passar', 'Não é da sua conta — até ser.', false, { tensao: 7, conf: -4 })
    ] },
  { tipo: 'p65_amigo_ex', para: ['par'], volta: 9, unica: true,
    titulo: () => 'O ex que continua por perto', intro: (_v, p) => `O ex de ${p.nome} voltou ao círculo de amigos. Está tudo bem, dizem. Você não tem tanta certeza.`,
    respostas: (_v, p) => [
      R('confiar', 'Confiar, e dizer que confia', `${p.nome} agradece e mantém a distância certa.`, true, { conf: 9 }),
      R('conhecer', 'Convidar o ex para um jantar, de cara limpa', 'Estranho. Resolve.', true, { conf: 5, tensao: -3, prox: 2 }),
      R('afastar', 'Pedir que se afaste', `${p.nome} se afasta — e anota o pedido.`, false, { tensao: 9, conf: -5 })
    ] },
  { tipo: 'p65_religiao', para: ['par'], volta: 12, unica: true,
    titulo: () => 'Uma fé que mudou', intro: (_v, p) => `${p.nome} passou a frequentar um lugar de fé que antes não fazia parte da vida de vocês. Quer que você vá pelo menos uma vez.`,
    respostas: (_v, p) => [
      R('ir', 'Ir e ouvir, sem prometer nada', 'Respeito dos dois lados.', true, { prox: 6, conf: 5 }),
      R('respeitar', 'Dizer que respeita, mas não vai', `${p.nome} entende, com um fio de saudade.`, true, { conf: 3, prox: -1 }),
      R('ironizar', 'Fazer piada', `${p.nome} não ri.`, false, { tensao: 10, conf: -6 }, { ferida: true })
    ] },
  { tipo: 'p65_segundo_filho', para: ['par'], volta: 8, quando: (v, p, vin) => seusFilhos71(v).length === 1 && ip(v, p) <= 42 && rom(vin).planoFilhos !== 'tentando',
    titulo: () => 'Um irmão para o primeiro', intro: (_v, p) => `${p.nome} olhou o filho brincando sozinho no tapete e falou baixinho: "e se ele tivesse um irmão?"`,
    respostas: (_v, p) => [
      R('sim', 'Vamos tentar', 'A casa vai ficar mais cheia.', true, { prox: 6, conf: 4 }, { efeito: (_v2, _p, vin) => { rom(vin).planoFilhos = 'tentando'; } }),
      R('um_so', 'Um só está de bom tamanho', `${p.nome} guarda a vontade, devagar.`, false, { tensao: 7 }),
      R('depois', 'Mais para a frente', 'Uma resposta que adia — e que a conta ainda vai cobrar.', false, { tensao: 3 })
    ] },
  { tipo: 'p65_escola_dos_filhos', para: ['par'], volta: 7, quando: v => filhos(v).some(f => ip(v, f) >= 4 && ip(v, f) <= 15),
    titulo: () => 'Que escola para as crianças', intro: (_v, p) => `${p.nome} visitou duas escolas e voltou dividido: "a particular é boa, mas pesa no bolso. A pública perto de casa é decente."`,
    respostas: (v, p) => [
      R('particular', 'Pagar a particular, apertando o resto', 'Um investimento que se sente todo mês.', true, { conf: 5, prox: 3 }, { custo: sm44(v, 3) }),
      R('publica', 'A pública, e a gente reforça em casa', 'Mais tempo, menos mensalidade.', true, { conf: 5, prox: 4 }),
      R('brigar', 'Cada um defender a sua e não decidir', `${p.nome} fica com a matrícula na mão — e a irritação.`, false, { tensao: 8 })
    ] },
  { tipo: 'p65_cuidar_de_si', para: ['par'], volta: 7, quando: (v, p) => ip(v, p) >= 40 || idade(v) >= 40,
    titulo: () => 'Os exames atrasados', intro: (_v, p) => `${p.nome} marcou, desmarcou e marcou de novo os exames de rotina. "Vamos juntos? Eu só vou se você for."`,
    respostas: (v, p) => [
      R('juntos', 'Ir juntos, no mesmo dia', 'Um susto a menos para os dois.', true, { prox: 6, conf: 6 }, { custo: sm44(v, 0.6) }),
      R('depois', '"Semana que vem"', 'Semana que vem sempre chega devagar.', false, { tensao: 4 }),
      R('brincar', 'Fazer piada sobre envelhecer', `${p.nome} ri meio sem graça e não marca de novo.`, false, { tensao: 3, conf: -2 })
    ] },
  { tipo: 'p65_aniversario_surpresa', para: ['par'], volta: 6,
    titulo: () => 'Uma data que passou batida', intro: (_v, p) => `Em silêncio, ${p.nome} deixou escapar que ninguém lembrou do dia em que vocês se conheceram. "Não é nada. É só que eu lembrei."`,
    respostas: (v, p) => [
      R('refazer', 'Refazer o dia: o mesmo lugar, a mesma hora', 'Uma hora de atraso e um brinde.', true, { prox: 9, conf: 4 }, { custo: sm44(v, 0.3) }),
      R('carta', 'Escrever uma carta de verdade', 'Duas folhas, uma caneta e a letra tremida.', true, { prox: 7, conf: 6 }),
      R('minimizar', '"A gente tem coisa mais importante"', `${p.nome} concorda sem concordar.`, false, { tensao: 7, prox: -3 })
    ] },
  { tipo: 'p65_casa_dos_sogros', para: ['par'], volta: 8, quando: (v, p) => ip(v, p) >= 28 && (v.moradia.tipo === 'aluguel' || v.financas.conta < sm44(v, 20)),
    titulo: () => 'Morar um tempo com a família', intro: (_v, p) => `${p.nome} sugeriu, hesitante, passar um ano na casa dos pais ${ele(p) === 'ele' ? 'dele' : 'dela'} para juntar dinheiro.`,
    respostas: (_v, _pp) => [
      R('ir', 'Topar, com prazo e regras', 'Apertado, mas dá para economizar.', true, { prox: 5, conf: 5, tensao: 3 }),
      R('nao', 'Dizer que prefere o aluguel apertado', 'Privacidade vale mais.', false, { tensao: 5 }),
      R('alternativa', 'Propor um corte de gastos nosso, sem ninguém se mudar', 'Uma planilha, e a casa é de vocês.', true, { conf: 6, prox: 3 })
    ] }
];

const MAE_PAI: ModeloVontade44[] = [
  { tipo: 'p65_historia_da_familia', para: ['mae', 'pai'], volta: 9, unica: true, quando: (v, p) => ip(v, p) >= 58,
    titulo: () => 'A história que nunca contou', intro: (_v, p) => `${p.nome} abriu uma caixa de fotos e começou a contar o que nunca tinha contado: de onde vieram, o que perderam no caminho.`,
    respostas: (_v, p) => [
      R('ouvir', 'Ficar a tarde inteira ouvindo', 'Uma tarde que vai virar memória.', true, { prox: 9, conf: 7 }),
      R('gravar', 'Pedir para gravar em áudio', `${p.nome} fica sem graça. E aceita.`, true, { prox: 6, conf: 5 }),
      R('pressa', 'Dizer que está sem tempo', `${p.nome} guarda a caixa de volta.`, false, { prox: -4, conf: -3 })
    ] },
  { tipo: 'p65_nova_tecnologia', para: ['mae', 'pai'], volta: 8, quando: (v, p) => ip(v, p) >= 60 && era(v) >= 2008,
    titulo: () => 'O golpe no celular', intro: (_v, p) => `${p.nome} quase caiu num golpe de mensagem — transferiu uma parte, o banco bloqueou o resto. Ficou envergonhado${flexo(p)} e calado${flexo(p)}.`,
    respostas: (v, _pp) => [
      R('ensinar', 'Sentar e ensinar a se proteger', 'Paciência para a quinta pergunta igual.', true, { prox: 7, conf: 7 }),
      R('cobrir', 'Cobrir o prejuízo sem alarde', 'Uma ajuda que não precisa de plateia.', true, { prox: 5, conf: 4 }, { custo: sm44(v, 1) }),
      R('bronca', 'Dar uma bronca', 'Pode ter razão. Machuca assim mesmo.', false, { tensao: 8, prox: -3 })
    ] },
  { tipo: 'p65_ceia', para: ['mae', 'pai'], volta: 6, quando: (_v, _p, vin) => !moraJunto(vin),
    titulo: () => 'Quem faz a ceia este ano', intro: (_v, p) => `${p.nome} já não aguenta cozinhar para a família toda, mas não quer dizer. Deu para perceber nas mãos.`,
    respostas: (v, p) => [
      R('sua_casa', 'Levar a ceia para a sua casa', 'Muda a tradição, mantém a mesa.', true, { prox: 7, conf: 5 }, { custo: sm44(v, 0.8) }),
      R('dividir', 'Dividir: cada um leva um prato', 'Muita gente, pouca louça.', true, { prox: 5, conf: 4 }),
      R('deixar', 'Deixar como sempre foi', `${p.nome} cozinha de novo — e cansa mais do que mostra.`, false, { prox: -1, tensao: 3 })
    ] }
];

const IRMAO_AMIGO: ModeloVontade44[] = [
  { tipo: 'p65_ciumes_antigos', para: ['irmao'], volta: 8, unica: true,
    titulo: () => 'A mágoa de infância', intro: (_v, p) => `Depois de uns drinques, ${p.nome} soltou: "os pais sempre te trataram melhor". Falou rindo. Não era piada.`,
    respostas: (_v, p) => [
      R('ouvir', 'Perguntar o que doeu e ouvir até o fim', 'Anos de silêncio numa conversa.', true, { prox: 8, conf: 9, tensao: -6 }),
      R('negar', 'Negar: "isso é invenção sua"', 'A mágoa ganha mais um motivo.', false, { tensao: 10, conf: -5 }, { ferida: true }),
      R('depois', 'Dizer que conversam outro dia', `${p.nome} anota. Não esquece.`, false, { tensao: 3 })
    ] },
  { tipo: 'p65_sobrinho', para: ['irmao'], volta: 7, 
    titulo: () => 'Ficar com o sobrinho', intro: (_v, p) => `${p.nome} precisa viajar a trabalho no fim de semana e não tem com quem deixar as crianças. Olhou para você.`,
    respostas: (_v, p) => [
      R('sim', 'Ficar com as crianças o fim de semana todo', 'Bagunça, pizza e muita história.', true, { prox: 8, conf: 6 }),
      R('metade', 'Ficar só um dia', 'Ajuda pela metade — que já é ajuda.', true, { prox: 4 }),
      R('nao', 'Dizer que não dá', `${p.nome} se vira com a vizinha e não esquece.`, false, { prox: -3, tensao: 4 })
    ] },
  { tipo: 'p65_reencontro_turma', para: ['amigo'], volta: 7, quando: (v, p) => ip(v, p) >= 25,
    titulo: () => 'Os vinte anos da formatura', intro: (_v, p) => `${p.nome} organizou a festa da turma antiga e quer você por perto na organização: lista, local, brinde.`,
    respostas: (v, _pp) => [
      R('ajudar', 'Ajudar de verdade, com tempo e dinheiro', 'A noite vai ficar no álbum de muita gente.', true, { prox: 8, conf: 6 }, { custo: sm44(v, 0.6) }),
      R('ir', 'Só ir, sem organizar', 'Uma noite boa. A conta de quem organizou é dos outros.', true, { prox: 3 }),
      R('faltar', 'Dizer que não vai', 'Os antigos colegas notam a cadeira vazia.', false, { prox: -4 })
    ] },
  { tipo: 'p65_amigo_rico_pobre', para: ['amigo'], volta: 9, quando: (v, p) => ip(v, p) >= 22,
    titulo: () => 'Diferença de bolso', intro: (_v, p) => `Os programas de vocês começaram a ficar caros demais para ${p.nome}. Ele disfarça com "não estou a fim".`.replace('Ele', o(p, 'Ele', 'Ela')),
    respostas: (v, p) => [
      R('ajustar', 'Mudar o programa sem fazer disso um assunto', 'Cinema e feijoada também fazem amizade.', true, { prox: 7, conf: 6 }),
      R('pagar', 'Pagar a conta, discretamente', `${p.nome} percebe e agradece, constrangid${flexo(p)}.`, true, { prox: 3, conf: 2 }, { custo: sm44(v, 0.4) }),
      R('ignorar', 'Fingir que não percebeu', 'O convite deixa de chegar.', false, { prox: -5 })
    ] }
];

function flexo(p: Pessoa): string { return flex(p.genero, 'o', 'a', 'o'); }

/** A CRIAÇÃO: os pedidos e as situações do filho enquanto cresce. Prefixo `k65_`: só aparecem para menores de 18. */
const FILHO_CRIANCA: ModeloVontade44[] = [
  { tipo: 'k65_medo_do_escuro', para: ['filho'], volta: 6, unica: true, quando: (v, p) => ip(v, p) >= 6 && ip(v, p) <= 10,
    titulo: () => 'O medo do escuro', intro: (_vv, p) => `${p.nome} acordou de madrugada e entrou no seu quarto: "tem um barulho no armário." Não é a primeira vez nesta semana.`,
    respostas: (_v, _pp) => [
      R('ficar', 'Ficar com a criança até dormir', 'A noite passa mais devagar, o medo também.', true, { prox: 8, conf: 7 }),
      R('luz', 'Combinar uma luz de cabeceira e olhar o armário juntos', 'O monstro vira um casaco pendurado.', true, { conf: 8, prox: 4 }),
      R('voltar', 'Mandar voltar para a cama', 'A criança volta. E guarda para si o resto dos medos.', false, { conf: -5, prox: -2 })
    ] },
  { tipo: 'k65_pequena_mentira', para: ['filho'], volta: 7, quando: (v, p) => ip(v, p) >= 6 && ip(v, p) <= 12,
    titulo: () => 'A mentira do lanche', intro: (_v, p) => `A professora mandou um bilhete: ${p.nome} disse que você tinha prometido um passeio que nunca prometeu. Foi só para impressionar um colega.`,
    respostas: (_v, p) => [
      R('conversar', 'Conversar sobre por que a gente mente', `${p.nome} chora, pede desculpas e entende.`, true, { conf: 8, prox: 4 }),
      R('castigo', 'Dar um castigo exemplar', 'A lição entra pelo medo — e fica só o medo.', false, { tensao: 6, conf: -4 }),
      R('rir', 'Levar na brincadeira', 'Sem castigo, sem conversa. A criança aprende que passa.', false, { prox: 2, conf: -1 })
    ] },
  { tipo: 'k65_amigo_imaginario', para: ['filho'], volta: 8, unica: true, quando: (v, p) => ip(v, p) >= 6 && ip(v, p) <= 9,
    titulo: () => 'O amigo que ninguém vê', intro: (_v, p) => `Na mesa do jantar, ${p.nome} pediu um prato a mais "para o Tito". Não existe nenhum Tito. Existe, na cabeça ${o(p, 'dele', 'dela')}.`,
    respostas: (_v, p) => [
      R('entrar', 'Entrar na brincadeira e servir o prato', 'Uma fase linda, que passa mais rápido do que parece.', true, { prox: 8, conf: 5 }),
      R('perguntar', 'Perguntar quem é o Tito e o que ele gosta', `${p.nome} fala uma hora seguida. Você aprende muito.`, true, { prox: 7, conf: 7 }),
      R('cortar', 'Dizer que é bobagem', 'O Tito some. E a criança também se fecha um pouco.', false, { conf: -6, prox: -3 })
    ] },
  { tipo: 'k65_sozinho_no_recreio', para: ['filho'], volta: 7, quando: (v, p) => ip(v, p) >= 7 && ip(v, p) <= 14,
    titulo: () => 'Sozinho no recreio', intro: (_v, p) => `Uma mãe da escola contou, sem maldade: ${p.nome} tem passado o recreio sozinh${flexo(p)}, de caderno na mão.`,
    respostas: (_vv, _pp) => [
      R('conversar', 'Perguntar com calma e ouvir, sem prometer resolver', 'Contar já é metade do caminho.', true, { conf: 9, prox: 5 }),
      R('convidar', 'Convidar um colega para brincar em casa', 'Um sábado, um jogo de tabuleiro, uma amizade.', true, { prox: 5, conf: 5 }),
      R('forcar', 'Mandar "tomar vergonha" e se enturmar', 'A criança fica ainda mais sozinha.', false, { conf: -7, tensao: 6 })
    ] },
  { tipo: 'k65_pede_bicho', para: ['filho'], volta: 9, unica: true, quando: (v, p) => ip(v, p) >= 6 && ip(v, p) <= 13,
    titulo: () => 'Um bicho em casa', intro: (_v, p) => `${p.nome} fez uma apresentação de três páginas para você: "dez motivos para termos um cachorro". O décimo é "eu cuido de tudo".`,
    respostas: (v, p) => [
      R('sim', 'Adotar um animal, com tarefas combinadas', 'A casa vai ter pelo e responsabilidade.', true, { prox: 9, conf: 6 }, { custo: sm44(v, 1.2) }),
      R('teste', 'Propor um mês de teste: cuidar de uma planta', 'Se a planta sobreviver, a gente conversa.', true, { conf: 5, prox: 3 }),
      R('nao', 'Dizer que não, por ora', `${p.nome} aceita, ressentid${flexo(p)}.`, false, { tensao: 5, prox: -2 })
    ] },
  { tipo: 'k65_nota_vermelha', para: ['filho'], volta: 6, quando: (v, p) => ip(v, p) >= 8 && ip(v, p) <= 17,
    titulo: () => 'A nota que veio vermelha', intro: (_v, p) => `O boletim chegou com um vermelho em matemática. ${p.nome} deixou o papel em cima da sua cama e foi para o quarto.`,
    respostas: (v, _pp) => [
      R('ajudar', 'Sentar e estudar junto, uma hora por dia', 'Cansa. Funciona.', true, { prox: 7, conf: 6 }),
      R('professor', 'Pagar um professor particular', 'Dinheiro que vira alívio.', true, { conf: 4 }, { custo: sm44(v, 1) }),
      R('bronca', 'Brigar: "assim não vai a lugar nenhum"', 'A nota sobe, ou não. A confiança desce.', false, { tensao: 9, conf: -6 })
    ] },
  { tipo: 'k65_festa_de_aniversario', para: ['filho'], volta: 6, quando: (v, p) => ip(v, p) >= 6 && ip(v, p) <= 13,
    titulo: () => 'A festa de aniversário', intro: (_v, p) => `${p.nome} quer fazer uma festa com a turma toda — e já escolheu até o tema. Cabe? Depende de quanto você quer gastar.`,
    respostas: (v, p) => [
      R('festa', 'Fazer a festa grande', 'Bolo, bexiga e a casa vazia no dia seguinte.', true, { prox: 8, conf: 4 }, { custo: sm44(v, 2) }),
      R('simples', 'Uma festa simples, em casa, com poucos amigos', 'Mais conversa, menos confete.', true, { prox: 6, conf: 5 }, { custo: sm44(v, 0.4) }),
      R('passeio', 'Trocar a festa por um passeio só de vocês', `${p.nome} lembra desse dia por anos.`, true, { prox: 9, conf: 6 }, { custo: sm44(v, 0.5) })
    ] },
  { tipo: 'k65_tempo_de_tela', para: ['filho'], volta: 6, quando: (v, p) => ip(v, p) >= 7 && ip(v, p) <= 16 && era(v) >= 2008,
    titulo: () => 'O tempo de tela', intro: (_v, p) => `São onze da noite e ${p.nome} ainda está com a luz azul do telefone no rosto, na cama. Já é o terceiro dia assim.`,
    respostas: (_v, p) => [
      R('regra', 'Combinar horários, e valer para todo mundo da casa', 'Inclusive para você.', true, { conf: 7, prox: 3 }),
      R('proibir', 'Tomar o aparelho à noite', 'Funciona hoje, e gera guerra amanhã.', false, { tensao: 8, conf: -3 }),
      R('conversar', 'Perguntar o que tem de tão bom na tela', `${p.nome} mostra. Você descobre um mundo.`, true, { prox: 7, conf: 6 })
    ] },
  { tipo: 'k65_primeira_aula', para: ['filho'], volta: 8, unica: true, quando: (v, p) => ip(v, p) >= 6 && ip(v, p) <= 14,
    titulo: () => 'Um talento que apareceu', intro: (_v, p) => `${p.nome} descobriu algo em que é bom: pode ser bola, música ou desenho. Pede, com os olhos, uma aula de verdade.`,
    respostas: (v, p) => [
      R('aula', 'Pagar as aulas, mesmo apertando', 'Um investimento num sonho que talvez mude.', true, { prox: 8, conf: 8 }, { custo: sm44(v, 1.5) }),
      R('projeto', 'Procurar um projeto social ou gratuito', 'A mesma chance, sem mensalidade.', true, { prox: 5, conf: 6 }),
      R('depois', 'Ficar para o ano que vem', `${p.nome} guarda o sonho na gaveta.`, false, { tensao: 4, conf: -3 })
    ] },
  { tipo: 'k65_briga_na_escola', para: ['filho'], volta: 6, quando: (v, p) => ip(v, p) >= 7 && ip(v, p) <= 16,
    titulo: () => 'Chamaram você na escola', intro: (_v, p) => `A diretora ligou: ${p.nome} se envolveu numa briga com um colega. Não está claro quem começou — e a versão dos dois não bate.`,
    respostas: (_v, _pp) => [
      R('ouvir', 'Ouvir a criança primeiro, sem julgar', 'A verdade aparece quando ninguém tem medo de contar.', true, { conf: 9, prox: 4 }),
      R('escola', 'Aceitar a punição da escola, sem questionar', 'Resolve rápido. Deixa dúvida.', false, { conf: -3, tensao: 4 }),
      R('defender', 'Defender a criança em público e conversar em casa', 'Proteger e corrigir, na ordem certa.', true, { conf: 7, prox: 5 })
    ] },
  { tipo: 'k65_mesada', para: ['filho'], volta: 7, unica: true, quando: (v, p) => ip(v, p) >= 8 && ip(v, p) <= 14,
    titulo: () => 'A primeira mesada', intro: (_v, p) => `${p.nome} pediu uma mesada — "como todo mundo da sala". Você nunca tinha pensado no assunto.`,
    respostas: (v, p) => [
      R('mesada', 'Dar uma mesada e deixar errar', 'Dinheiro pequeno, lição grande.', true, { conf: 7, prox: 3 }, { custo: sm44(v, 0.1) }),
      R('tarefas', 'Ligar a mesada a tarefas combinadas', 'Aprender que dinheiro vem de esforço.', true, { conf: 4, prox: 2 }),
      R('nao', 'Dizer que a casa já dá tudo', `${p.nome} aceita. Mas não entende.`, false, { conf: -2, tensao: 3 })
    ] },
  { tipo: 'k65_rede_social', para: ['filho'], volta: 7, unica: true, quando: (v, p) => ip(v, p) >= 11 && ip(v, p) <= 15 && era(v) >= 2008,
    titulo: () => 'A conta numa rede', intro: (_v, p) => `${p.nome} quer entrar numa rede social, "só para falar com os amigos". Metade da turma já está lá.`,
    respostas: (_v, p) => [
      R('juntos', 'Abrir a conta junto, com regras e a senha combinada', 'Uma porta aberta, com você ao lado.', true, { conf: 7, prox: 4 }),
      R('esperar', 'Esperar a idade mínima', `${p.nome} fica de fora da conversa por um tempo.`, false, { tensao: 6, conf: 1 }),
      R('liberar', 'Liberar sem acompanhar', 'Confiança — e um risco que você não vê.', false, { conf: 2, tensao: 2 })
    ] },
  { tipo: 'k65_primeiro_namoro', para: ['filho'], volta: 8, unica: true, quando: (v, p) => ip(v, p) >= 13 && ip(v, p) <= 17,
    titulo: () => 'O primeiro namoro', intro: (_v, p) => `${p.nome} anda mais cuidados${flexo(p)} com o cabelo, esconde o celular e sorri sozinh${flexo(p)}. A resposta apareceu no domingo: "tem uma pessoa".`,
    respostas: (_v, p) => [
      R('acolher', 'Acolher e convidar a pessoa para um lanche', 'Conhecer evita muita imaginação.', true, { prox: 8, conf: 8 }),
      R('regras', 'Combinar horários e deixar claro o que pode', 'Limites com respeito.', true, { conf: 5, tensao: 2 }),
      R('proibir', 'Proibir: "é cedo demais"', `${p.nome} vai namorar assim mesmo. Às escondidas.`, false, { tensao: 11, conf: -7 })
    ] },
  { tipo: 'k65_volta_tarde', para: ['filho'], volta: 6, quando: (v, p) => ip(v, p) >= 14 && ip(v, p) <= 17,
    titulo: () => 'A festa e o horário', intro: (_v, p) => `${p.nome} quer ir a uma festa que termina às três da manhã, na casa de alguém que você nem conhece. "Todo mundo vai."`,
    respostas: (_vv, p) => [
      R('buscar', 'Deixar ir, mas buscar você mesmo no fim', 'Um combinado que protege e dá liberdade.', true, { conf: 6, prox: 4 }),
      R('horario', 'Deixar ir até meia-noite', 'Um meio-termo que ninguém ama.', true, { conf: 2, tensao: 3 }),
      R('nao', 'Não deixar', `${p.nome} bate a porta do quarto.`, false, { tensao: 8, conf: -3 })
    ] },
  { tipo: 'k65_vocacao', para: ['filho'], volta: 7, unica: true, quando: (v, p) => ip(v, p) >= 15 && ip(v, p) <= 17,
    titulo: () => 'O que fazer da vida', intro: (_v, p) => `${p.nome} chegou com o catálogo de uma faculdade e uma pergunta sem resposta: "e se eu escolher errado?" Faltam poucos anos para decidir.`,
    respostas: (v, p) => [
      R('visita', `Visitar cursos e conversar com quem faz o que ${p.nome} quer`, 'Ver de perto desfaz muito mito.', true, { prox: 7, conf: 7 }),
      R('orientador', 'Pagar uma orientação vocacional', 'Ajuda a ordenar a cabeça.', true, { conf: 5 }, { custo: sm44(v, 0.8) }),
      R('pressionar', 'Dizer o que você acha que é melhor', 'Sem querer, você escolhe pelos dois.', false, { tensao: 7, conf: -4 })
    ] },
  { tipo: 'k65_primeiro_emprego', para: ['filho'], volta: 8, unica: true, quando: (v, p) => ip(v, p) >= 15 && ip(v, p) <= 17,
    titulo: () => 'Trabalhar antes de tudo', intro: (_v, p) => `${p.nome} arrumou uma vaga de meio período numa loja do bairro. Quer o próprio dinheiro. Você teme pelas notas.`,
    respostas: (v, p) => [
      R('deixar', 'Deixar, com a condição de manter as notas', 'Responsabilidade e salário na mesma semana.', true, { conf: 7, prox: 3 }),
      R('estudar', 'Pedir para esperar a formatura', `${p.nome} entende, mas gostaria de ter tentado.`, false, { tensao: 4, conf: 1 }),
      R('ajudar', 'Oferecer uma mesada maior para ficar só estudando', 'Caro, mas simples.', true, { conf: 3 }, { custo: sm44(v, 0.5) })
    ] },
  { tipo: 'k65_quem_sou', para: ['filho'], volta: 9, unica: true, quando: (v, p) => ip(v, p) >= 13 && ip(v, p) <= 17,
    titulo: () => 'Uma conversa séria', intro: (_v, p) => `${p.nome} pediu para conversar sem ninguém por perto. Estava nervos${flexo(p)}. Queria contar quem é — e ter certeza de que nada mudaria entre vocês.`,
    respostas: (_v, p) => [
      R('acolher', 'Abraçar e dizer que o amor não muda', 'A frase que a criança esperava ouvir.', true, { conf: 12, prox: 10 }, { ferida: false }),
      R('tempo', 'Pedir um tempo para entender, mas ficar por perto', 'Honesto. Pode ser dolorido.', true, { conf: 3, prox: 2, tensao: 3 }),
      R('negar', 'Dizer que é uma fase', `${p.nome} recua. E decide não contar mais nada.`, false, { conf: -12, tensao: 10 }, { ferida: true })
    ] },
  { tipo: 'k65_intercambio', para: ['filho'], volta: 9, unica: true, quando: (v, p) => cabeConviteDoFilho71(v, p),
    titulo: () => 'Um ano em outro país', intro: (_v, p) => `${p.nome} passou numa seleção de intercâmbio: um ano fora, com família anfitriã. A vaga é de vocês dois: dinheiro e coragem.`,
    respostas: (_v, p) => [
      R('ir', 'Sentar para escolher o país', `Abre o intercâmbio na ficha de ${p.nome}. Nada é pago agora.`, true, { prox: 2, conf: 4 }, { efeito: (v2, p2) => { convidarFilho71(v2, p2); } }),
      R('nao', 'Dizer que é longe demais', `${p.nome} não esquece a vaga.`, false, { tensao: 6, conf: -3 }, { efeito: (v2, p2) => { negarFilho71(v2, p2); } })
    ] },
  { tipo: 'k65_carteira', para: ['filho'], volta: 7, unica: true, quando: (v, p) => ip(v, p) >= 17 && ip(v, p) <= 17 && v.moradia.tipo !== undefined,
    titulo: () => 'A vontade de dirigir', intro: (_v, p) => `${p.nome} está a meses de poder tirar a habilitação e já pergunta se pode treinar no estacionamento do mercado, num domingo.`,
    respostas: (v, _pp) => [
      R('ensinar', 'Ensinar você mesmo, devagar', 'Os dois, e o carro, e muita paciência.', true, { prox: 8, conf: 6 }),
      R('autoescola', v.era && v.t < 1998 * 12 ? 'Pagar um professor de direção' : 'Deixar com a autoescola', 'Mais seguro, mais impessoal.', true, { conf: 3 }),
      R('depois', 'Dizer que espera a idade', 'Uma regra clara, e um suspiro.', false, { tensao: 2 })
    ] }
];

const FILHO_ADULTO: ModeloVontade44[] = [
  { tipo: 'p65_filho_arte', para: ['filho'], volta: 9, unica: true, quando: (v, p) => ip(v, p) >= 19 && ip(v, p) <= 32,
    titulo: () => 'Viver de arte', intro: (_v, p) => `${p.nome} avisou que vai tentar viver de arte: música, escrita ou teatro. Falou com a voz de quem ensaiou na frente do espelho.`,
    respostas: (v, p) => [
      R('apoiar', 'Apoiar por um prazo combinado', 'Dois anos de pista. Depois a gente reavalia.', true, { prox: 9, conf: 9 }, { custo: sm44(v, 2) }),
      R('plano_b', 'Pedir um plano B: um curso ou emprego pela metade', 'Prático. E nem tanto romântico.', true, { conf: 3, tensao: 2 }),
      R('proibir', 'Dizer que arte não dá futuro', `${p.nome} não responde. Fica o silêncio.`, false, { conf: -9, tensao: 9 }, { ferida: true })
    ] },
  { tipo: 'p65_filho_sozinho', para: ['filho'], volta: 8, quando: (v, p, vin) => ip(v, p) >= 24 && !moraJunto(vin),
    titulo: () => 'A solidão do filho', intro: (_v, p) => `${p.nome} anda calad${flexo(p)} nas ligações. Uma amiga ${o(p, 'dele', 'dela')} contou que está trabalhando demais e vendo ninguém.`,
    respostas: (v, p) => [
      R('visitar', 'Pegar o carro e aparecer', 'Sem aviso e sem sermão.', true, { prox: 9, conf: 7 }, { custo: sm44(v, 0.3) }),
      R('ligar', 'Ligar toda semana, no mesmo horário', 'Pouco, mas constante.', true, { prox: 5, conf: 4 }),
      R('esperar', 'Esperar que conte', `${p.nome} espera que você pergunte.`, false, { prox: -3, conf: -3 })
    ] },
  { tipo: 'p65_filho_adotar', para: ['filho'], volta: 10, unica: true, quando: (v, p) => ip(v, p) >= 27 && ip(v, p) <= 45,
    titulo: () => 'Uma adoção', intro: (_v, p) => `${p.nome} contou, com os olhos molhados, que está na fila de adoção. Quer saber o que você acha de ser avô ou avó "do jeito certo".`,
    respostas: (_v, p) => [
      R('festa', 'Dizer que está radiante, e estar', 'Uma notícia que enche a casa.', true, { prox: 10, conf: 9 }),
      R('perguntas', 'Fazer as perguntas práticas, com carinho', 'Preparo é amor também.', true, { prox: 6, conf: 6 }),
      R('duvida', 'Duvidar em voz alta', `${p.nome} se cala, magoad${flexo(p)}.`, false, { conf: -9, tensao: 8 }, { ferida: true })
    ] },
  { tipo: 'p65_filho_depressao', para: ['filho'], volta: 9, quando: (v, p) => ip(v, p) >= 20,
    titulo: () => 'Um filho que não está bem', intro: (_v, p) => `${p.nome} confessou que há meses não dorme direito e que "nada tem graça". Não pediu ajuda; só deixou escapar.`,
    respostas: (v, p) => [
      R('terapia', 'Insistir em procurar acompanhamento e ajudar a pagar', 'Ajuda de verdade, sem cobrança.', true, { prox: 8, conf: 9 }, { custo: sm44(v, 1.5) }),
      R('presenca', 'Ficar por perto, sem exigir que melhore', 'Presença é o remédio de que se lembra.', true, { prox: 9, conf: 6 }),
      R('minimizar', '"Isso passa, é só cansaço"', `${p.nome} entende que não deve falar de novo.`, false, { conf: -9, prox: -4 }, { ferida: true })
    ] }
];

for (const m of [...PAR, ...MAE_PAI, ...IRMAO_AMIGO, ...FILHO_CRIANCA, ...FILHO_ADULTO]) if (!VONTADES44.some(x => x.tipo === m.tipo)) VONTADES44.push(m);

export const VONTADES65 = [...PAR, ...MAE_PAI, ...IRMAO_AMIGO, ...FILHO_CRIANCA, ...FILHO_ADULTO];
