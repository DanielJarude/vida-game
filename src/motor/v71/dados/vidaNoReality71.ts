/**
 * VIDA 71 · A VIDA LÁ FORA, enquanto o programa corre: o que você deixa arrumado antes de entrar (`antes`) e o que chega
 * da sua casa e do seu trabalho no meio da temporada (`recado`). Cada caso lê a vida: com quem se mora, quem precisa de
 * cuidado, o ofício, o vínculo, a dívida, o luto. Sem caso que caiba, não chega nada.
 *
 * O efeito tem dois lados: o do programa (`foco`, `tempo`, `grupo`, `pub`, que cada formato traduz) e o da vida (dinheiro,
 * laço, ânimo, trabalho). O botão diz os dois.
 */
import type { Pessoa, Vida } from '../../tipos';
import type { Ocupacao } from '../../dados/ocupacoes';
import type { Caso71, Retrato71 } from '../retrato71';

export type Programa71 = 'cozinha' | 'ilha' | 'musica';
export interface CtxVida71 {
  v: Vida; r: Retrato71; f: Programa71; /** O ofício de quando entrou no programa, e o que o emprego fez. */ oc?: Ocupacao; emprego: string;
  bebe?: Pessoa; crianca?: Pessoa; adolescente?: Pessoa; filhoAdulto?: Pessoa; neto?: Pessoa; par?: Pessoa; /** Mora com você. */ junto: boolean; idoso?: Pessoa; fragil?: Pessoa;
  /** Mãe ou pai que vive noutra casa. */ genitor?: Pessoa; irmao?: Pessoa; amigo?: Pessoa; ex?: Pessoa; bicho?: Pessoa; perda?: Pessoa; gravida: boolean;
  /** Quem pode ajudar em casa: outra pessoa adulta da família ou uma amizade próxima. */ ajuda?: Pessoa;
  reliquia?: string; empresa?: string; estuda?: string; deve: boolean; deFora: boolean; segredo: boolean;
}
export interface EfVida71 { foco?: number; tempo?: number; grupo?: number; pub?: number; /** Sai (ou entra, se negativo), em valor de base. */ d?: number; p?: number; q?: number; feliz?: number; e?: number; /** O clima no emprego, ou a clientela de quem trabalha por conta. */ job?: number; conta?: true }
export interface OpVida71 { r: string; e: EfVida71; txt: string; se?: (c: CtxVida71) => boolean }
export interface CasoVida71 extends Caso71<CtxVida71> { onde: 'antes' | 'recado'; f?: Programa71[]; p?: (c: CtxVida71) => Pessoa | undefined; q?: (c: CtxVida71) => Pessoa | undefined; t: string; x: string; ops: OpVida71[] }

const setor = (...xs: string[]) => (c: CtxVida71) => !!c.oc && xs.includes(c.oc.setor) && c.emprego !== 'demissao';
const trilha = (...xs: string[]) => (c: CtxVida71) => !!c.oc && xs.includes(c.oc.trilha) && c.emprego !== 'demissao';
const SAUDE = ['medicina', 'enfermagem', 'saude_publica', 'odontologia', 'fisioterapia', 'psicologia'];
const FARDA = ['policia', 'policia_civil', 'guarda', 'pm', 'pm_oficial', 'bombeiro', 'penal', 'pericia', 'vigilancia'];
const OBRA = ['construcao', 'eletrica', 'hidraulica', 'mecanica', 'manutencao', 'marcenaria', 'reparos', 'tecnico_industrial'];
const ENSINO = ['educacao', 'idiomas', 'ensino_tecnico', 'ensino_musica', 'ensino_danca', 'docencia_superior', 'academia'];
const conta = (c: CtxVida71) => c.emprego === 'conta';
const c = (id: string, onde: 'antes' | 'recado', t: string, x: string, ops: OpVida71[], mais: Partial<CasoVida71> = {}): CasoVida71 => ({ id, onde, t, x, ops, ...mais });

export const CASOS_VIDA71: CasoVida71[] = [
  /* ------------------------------------------------------------ antes de entrar */
  c('bebe_par', 'antes', '{p} vai dormir sem a sua voz', '{p} ainda não fez três anos. {q} fica com as noites, a febre e a fralda.', [
    { r: 'Gravar histórias para a hora de dormir', e: { tempo: -1, p: 5, feliz: 2 }, txt: 'Vinte e duas histórias. {p} pede sempre a do sapo.' },
    { r: 'Pagar ajuda para {q} dormir', e: { d: 1800, q: 5, foco: 1 }, txt: 'Uma moça passa as noites de semana aí. {q} dormiu oito horas e não soube o que fazer com tanta energia.' },
    { r: 'Dizer que {q} dá conta', e: { foco: 1, q: -5 }, txt: '{q} deu conta. Também anotou cada noite num caderno, para lembrar você depois.' }
  ], { p: c => c.bebe, q: c => (c.junto ? c.par : undefined), quando: c => !!c.bebe && c.junto, peso: 3 }),
  c('bebe_so', 'antes', 'Quem fica com {p}?', '{p} tem menos de três anos, e em casa a pessoa adulta é você.', [
    { r: 'Pedir a {q} que se mude por três meses', e: { q: 5, foco: 1 }, txt: '{q} chegou com duas malas e regras novas sobre açúcar.', se: c => !!c.ajuda },
    { r: 'Contratar alguém que durma aí', e: { d: 5200, foco: 1 }, txt: 'A moça veio com três cartas de recomendação. {p} aprovou puxando o cabelo dela.' },
    { r: 'Levar {p} para perto do estúdio', e: { d: 2400, p: 6, tempo: -1 }, txt: 'Um quarto alugado a duas ruas. Você vê {p} nos intervalos, com maquiagem de televisão.', se: c => c.f !== 'ilha' }
  ], { p: c => c.bebe, q: c => c.ajuda, quando: c => !!c.bebe && !c.junto, peso: 3 }),
  c('crianca_dias', 'antes', '"Quantos dias são?"', '{p} perguntou no café da manhã, com o dedo parado no calendário da geladeira.', [
    { r: 'Fazer juntos um calendário de riscar', e: { p: 5, tempo: -1 }, txt: 'Oitenta e quatro quadrados. {p} desenhou um troféu no último, sem você pedir.' },
    { r: 'Prometer que volta com o prêmio', e: { foco: 1, e: 4 }, txt: '{p} contou para a escola inteira. Agora são trezentas pessoas esperando.' },
    { r: 'Combinar uma viagem na volta', e: { d: 900, p: 4, foco: 1 }, txt: '{p} escolheu o lugar e já fez a mala. Faltam três meses.' }
  ], { p: c => c.crianca, quando: c => !!c.crianca, peso: 2 }),
  c('chave_casa', 'antes', '{p} vai ficar com a chave', 'Três meses, uma geladeira e uma adolescência inteira dentro da mesma casa.', [
    { r: 'Deixar a casa por conta de {p}', e: { p: 5, foco: -1 }, txt: '{p} disse que está tudo sob controle. Foi a frase que mais preocupou você.' },
    { r: 'Pedir que {q} passe lá todo dia', e: { p: -3, q: 3, foco: 1 }, txt: '{q} passa às sete em ponto. {p} passou a jantar às seis.', se: c => !!c.ajuda },
    { r: 'Fazer uma lista de regras', e: { p: -2, foco: 1 }, txt: 'Vinte regras na geladeira. {p} corrigiu a vírgula da sétima.' }
  ], { p: c => c.adolescente, q: c => c.ajuda, quando: c => !!c.adolescente && !c.junto, peso: 3 }),
  c('remedios', 'antes', 'Os remédios de {p}', '{p} mora com você e toma cinco comprimidos por dia. Quem separa é você.', [
    { r: 'Contratar uma pessoa para cuidar', e: { d: 5200, p: 3, foco: 1 }, txt: 'A cuidadora joga baralho. {p} diz que ela rouba, e está feliz.' },
    { r: 'Dividir as semanas com {q}', e: { q: 2, p: 2 }, txt: '{q} aceitou e fez uma tabela. A cor das suas semanas é cinza.', se: c => !!c.ajuda && c.ajuda !== c.idoso },
    { r: 'Deixar as caixinhas separadas por dia', e: { foco: -1, tempo: -1 }, txt: 'Doze semanas de caixinhas. Você pensa nelas toda manhã, às oito.' }
  ], { p: c => c.idoso, q: c => c.ajuda, quando: c => !!c.idoso, peso: 3 }),
  c('tratamento', 'antes', '{p} está em tratamento', 'A produção quer uma resposta hoje. {p} disse para você ir.', [
    { r: 'Marcar tudo com a equipe médica antes', e: { tempo: -1, p: 5, foco: 1 }, txt: 'As consultas dos três meses, num papel só. {p} pôs na carteira.' },
    { r: 'Exigir uma ligação por semana no contrato', e: { p: 6, foco: -1 }, txt: 'A produção cedeu. É a única cláusula do contrato que você leu duas vezes.', se: c => c.f !== 'ilha' },
    { r: 'Ir, como {p} pediu', e: { foco: 1, p: -2, e: 3 }, txt: '{p} acenou da porta por mais tempo do que o normal.' }
  ], { p: c => c.fragil, quando: c => !!c.fragil, peso: 4 }),
  c('bicho_fica', 'antes', '{p} não sabe o que é televisão', 'Sabe que a sua mala está aberta e que deitou em cima dela.', [
    { r: 'Deixar com {q}', e: { q: 3, foco: 1 }, txt: '{q} manda uma foto por dia para a produção. Ninguém entrega, mas é um gesto.', se: c => !!c.ajuda },
    { r: 'Pagar uma boa hospedagem', e: { d: 1100, foco: 1 }, txt: 'O lugar tem câmera. {p} também está num programa agora.' },
    { r: 'Levar a coberta dele na mala', e: { feliz: 3, foco: -1 }, txt: 'A roupa ficou toda com pelo. Você não reclamou uma vez.' }
  ], { p: c => c.bicho, q: c => c.ajuda, quando: c => !!c.bicho && !c.junto, peso: 2 }),
  c('casa_fechada', 'antes', 'Uma casa sem ninguém', 'Você mora só. Ficam uma planta, a geladeira e a correspondência.', [
    { r: 'Dar a chave a {q}', e: { q: 4, foco: 1 }, txt: '{q} rega a planta e usa a sua máquina de lavar. Troca justa.', se: c => !!c.ajuda },
    { r: 'Alugar por temporada', e: { d: -2600, foco: -1 }, txt: 'Um casal simpático. Você ainda não sabe quem quebrou a jarra.', se: c => c.r.posse === 'propria' },
    { r: 'Esvaziar a geladeira com calma', e: { tempo: -1, feliz: 2 }, txt: 'Você comeu tudo o que havia em dois dias. Foi estranho e completo.' },
    { r: 'Desligar tudo e doar a planta', e: { feliz: -1, foco: 1 }, txt: 'A vizinha adotou a planta. Ela já está maior.' }
  ], { q: c => c.ajuda, quando: c => c.r.so && !c.r.bichos.length }),
  c('jantar_mudo', 'antes', '{p} quase não falou no jantar', 'Você contou do programa na sopa. {p} disse "que bom" e lavou a louça duas vezes.', [
    { r: 'Perguntar o que {p} acha de verdade', e: { p: 6, tempo: -1 }, txt: 'Era medo de assistir sem poder responder. Vocês falaram até tarde.' },
    { r: 'Guardar um lugar para {p} na plateia', e: { p: 4, foco: -1 }, txt: 'Terceira fila, sempre. Você procura antes de começar, e se atrapalha.', se: c => c.f !== 'ilha' },
    { r: 'Dizer que passa rápido', e: { foco: 1, p: -4 }, txt: '{p} concordou com a cabeça. Não foi um bom sinal.' }
  ], { p: c => c.par, quando: c => !!c.par && c.junto }),
  c('clientela', 'antes', 'Quem atende a sua clientela?', 'Você trabalha por conta. Três meses fechado é muito tempo para quem tem pressa.', [
    { r: 'Indicar um colega de confiança', e: { job: -4, foco: 1 }, txt: 'O colega é bom. Você descobriu isso quando dois clientes não voltaram.' },
    { r: 'Pendurar um aviso com a data da estreia', e: { pub: 1, job: 3 }, txt: 'O aviso tem uma foto sua de braços cruzados. Já desenharam um bigode.' },
    { r: 'Virar noites para adiantar tudo', e: { d: -1500, e: 6, foco: -1 }, txt: 'Você entregou o último serviço às cinco da manhã e entrou no carro da produção às seis.' }
  ], { quando: conta, peso: 2 }),
  c('gerencia', 'antes', 'Quem manda na {empresa}?', 'Os funcionários já sabem do programa. Alguém pôs a sua foto no banheiro.', [
    { r: 'Contratar uma gerência por três meses', e: { d: 6500, foco: 1 }, txt: 'O gerente mudou duas prateleiras de lugar e o humor de todo mundo.' },
    { r: 'Deixar com quem trabalha lá há mais tempo', e: { foco: 1, feliz: 1 }, txt: 'A resposta foi sim, sem piscar. Já fazia o serviço mesmo.' },
    { r: 'Usar a sua fama para vender', e: { d: -3000, pub: -1 }, txt: 'O nome da {empresa} apareceu nove vezes na sua apresentação. A produção cortou sete.' }
  ], { quando: c => !!c.empresa, peso: 3 }),
  c('turma_fica', 'antes', 'A turma descobriu antes de você contar', 'Você entrou na sala, e no quadro já estava escrito: "VAI PERDER".', [
    { r: 'Dar uma aula sobre o programa', e: { tempo: -1, job: 4, pub: 1 }, txt: 'Calcularam a sua chance de ganhar. Deu 8%. Bateram palma mesmo assim.' },
    { r: 'Deixar as aulas prontas para quem fica', e: { job: 3, foco: -1 }, txt: 'Quarenta planos de aula, com os nomes de quem senta no fundo.' },
    { r: 'Apagar o quadro e escrever "VAI GANHAR"', e: { foco: 1, e: 2 }, txt: 'Alguém tirou foto. Está na porta da sua sala até hoje.' }
  ], { quando: trilha(...ENSINO), peso: 3 }),
  c('pacientes', 'antes', 'Os seus pacientes', 'Tem gente que conta com você toda semana. Uma senhora trouxe um bolo de despedida e um exame.', [
    { r: 'Passar caso por caso a quem fica', e: { tempo: -1, job: 5 }, txt: 'Duas noites de conversa. A senhora do bolo aprovou a substituta depois de uma prova oral.' },
    { r: 'Deixar tudo escrito', e: { foco: 1, job: -2 }, txt: 'A sua letra gerou três telefonemas para a produção.' },
    { r: 'Ver a senhora do bolo antes de ir', e: { feliz: 3, foco: -1 }, txt: 'O exame estava bom. O bolo, melhor.' }
  ], { quando: trilha(...SAUDE), peso: 3 }),
  c('lavoura', 'antes', 'A terra não tira licença', 'O programa grava bem na época do trabalho mais pesado.', [
    { r: 'Combinar troca de dias com o vizinho', e: { foco: 1, e: 2 }, txt: 'Na volta, você deve a ele trinta dias de serviço e uma novilha emprestada.' },
    { r: 'Pagar uma turma', e: { d: 3400, foco: 1 }, txt: 'Eram seis, fizeram por dez e comeram por vinte.' },
    { r: 'Entrar com o rádio ligado na previsão', e: { foco: -1, job: 2 }, txt: 'Você é a única pessoa do elenco que olha para o céu antes de dar bom-dia.' }
  ], { quando: setor('agro'), peso: 3 }),
  c('aposta_quartel', 'antes', 'O pessoal do plantão fez uma aposta', 'Há um papel na parede com o dia em que cada colega acha que você sai.', [
    { r: 'Apostar em você também', e: { d: 100, foco: 1 }, txt: 'Você escreveu "última semana". O sargento perguntou se podia mudar a dele.' },
    { r: 'Pedir que não falem do serviço', e: { job: -2, foco: 1 }, txt: 'Prometeram. Dois já tinham dado entrevista.' },
    { r: 'Levar o apito do plantão como amuleto', e: { grupo: 1, job: 3 }, txt: 'No primeiro dia, o apito acordou o elenco inteiro. Viraram seus amigos por isso, ou apesar disso.' }
  ], { quando: trilha(...FARDA), peso: 3 }),
  c('obra_meio', 'antes', 'Um serviço pela metade', 'Falta a parte que só você sabe terminar. O dono da casa já viu o seu nome no jornal.', [
    { r: 'Terminar antes de ir', e: { tempo: -1, job: 4, d: -900 }, txt: 'O dono pediu que você assinasse a parede. Você assinou atrás do armário.' },
    { r: 'Ensinar o ajudante', e: { foco: 1, job: 1 }, txt: 'Ele fez igual a você, com o mesmo erro no canto esquerdo.' },
    { r: 'Pedir três meses de paciência', e: { foco: 1, job: -4 }, txt: 'Uma lona azul ficou no lugar da janela. A lona também ficou famosa na rua.' }
  ], { quando: trilha(...OBRA), peso: 3 }),
  c('prazos', 'antes', 'Um prazo que vence na segunda semana', 'O processo tem mil páginas, e quem conhece as mil é você.', [
    { r: 'Entregar antes, sem dormir', e: { job: 5, foco: -1, e: 5 }, txt: 'Protocolado às 23h51. Você entrou no programa com a pasta debaixo do braço.' },
    { r: 'Passar para alguém do escritório', e: { foco: 1, job: -2 }, txt: 'Ele leu as mil páginas e achou um erro seu na 612.' },
    { r: 'Pedir adiamento, com o motivo verdadeiro', e: { pub: 1, job: -1, foco: 1 }, txt: 'O pedido citava o programa pelo nome. Foi negado e virou notícia.' }
  ], { quando: setor('juridico'), peso: 3 }),
  c('cobrador', 'antes', 'O cobrador também vê televisão', 'A dívida está lá, e o seu rosto vai aparecer no horário nobre.', [
    { r: 'Contar na apresentação que entrou para pagar', e: { pub: 2, e: 3 }, txt: 'O país soube o valor. O cobrador mandou boa sorte.' },
    { r: 'Pagar uma parcela com o adiantamento', e: { d: 800, foco: 1 }, txt: 'O telefone ficou quieto pela primeira vez em meses.' },
    { r: 'Trocar o número do telefone', e: { foco: -1, e: -2 }, txt: 'Deram o número novo ao cobrador. Foi alguém da família, por educação.' }
  ], { quando: c => c.deve, peso: 2 }),
  c('explicar', 'antes', '{p} não entendeu que programa é esse', '{p} mora noutra casa e soube pela vizinha. Quer saber se você vai comer direito.', [
    { r: 'Passar uma tarde explicando', e: { p: 5, tempo: -1 }, txt: '{p} entendeu tudo e continuou contra.' },
    { r: 'Deixar um papel com o canal e a hora', e: { p: 3, foco: 1 }, txt: 'O papel está preso no espelho do corredor, na altura dos olhos.' },
    { r: 'Dizer que é um curso', e: { p: -4, foco: 1 }, txt: '{p} ligou a televisão na estreia por acaso.' }
  ], { p: c => c.genitor, quando: c => !!c.genitor }),
  c('cadeira_vazia', 'antes', 'Alguém não vai assistir', 'Faz pouco tempo que {p} morreu. A produção perguntou se você quer falar disso no ar.', [
    { r: 'Dedicar a temporada a {p}', e: { pub: 2, feliz: 2, foco: -1 }, txt: 'Você disse uma frase só. Escolheram uma foto bonita.' },
    { r: 'Pedir que não toquem no assunto', e: { foco: 1 }, txt: 'Respeitaram. Alguém pôs uma caixa de lenços na sua mala sem dizer nada.' },
    { r: 'Levar uma coisa de {p} no bolso', e: { feliz: 3 }, txt: 'Um botão de casaco. Ninguém perguntou, e você também não explicou.' }
  ], { p: c => c.perda, quando: c => !!c.perda, peso: 4 }),
  c('provas_curso', 'antes', 'As provas são no mesmo mês', 'A faculdade não tem um código para "participação em programa de televisão".', [
    { r: 'Levar os livros na mala', e: { foco: -1, feliz: 1 }, txt: 'Você estuda nos intervalos. O cinegrafista já sabe a matéria.' },
    { r: 'Negociar uma segunda chamada', e: { tempo: -1, foco: 1 }, txt: 'O coordenador aceitou, desde que você acene para ele na estreia.' },
    { r: 'Deixar para ver na volta', e: { foco: 1, e: 5 }, txt: 'O problema ficou exatamente onde você deixou.' }
  ], { quando: c => !!c.estuda, peso: 2 }),
  c('caixa_mesa', 'antes', 'A caixa com as suas coisas', 'Não deram licença. A sua mesa coube numa caixa de papelão.', [
    { r: 'Passar para se despedir de todos', e: { feliz: 2, tempo: -1 }, txt: 'Quem não falava com você chorou. Quem falava pediu a sua cadeira.' },
    { r: 'Contar a história na apresentação', e: { pub: 2, e: 2 }, txt: '"Troquei o emprego por isto." O público fez as contas junto com você.' },
    { r: 'Deixar a caixa lá', e: { foco: 1, feliz: -1 }, txt: 'Dentro havia uma caneca. Você ainda pensa na caneca.' }
  ], { quando: c => c.emprego === 'demissao', peso: 3 }),
  c('mais_velho', 'antes', 'A idade no crachá', 'Você é a pessoa mais velha do elenco. A produção ofereceu uma cadeira.', [
    { r: 'Recusar a cadeira', e: { foco: 1, e: 2 }, txt: 'Você ficou de pé duas horas. O apresentador sentou.' },
    { r: 'Aceitar e dar conselhos dela', e: { grupo: 2 }, txt: 'Formou-se uma fila. Um deles perguntou sobre imposto de renda.' },
    { r: 'Contar quantos programas já viu estrear', e: { pub: 2, foco: -1 }, txt: 'Você citou um de 1974. O diretor foi procurar.' }
  ], { quando: c => c.r.idade >= 60, peso: 2 }),
  c('sotaque', 'antes', 'Querem pôr legenda em você', 'Você nasceu noutro país, e um diretor achou o seu sotaque "um risco".', [
    { r: 'Aceitar e rir da legenda', e: { pub: 2 }, txt: 'A legenda errou o seu nome na estreia. Virou o seu apelido.' },
    { r: 'Pedir que ponham em todo mundo', e: { grupo: 1, pub: 1, e: 2 }, txt: 'Descobriram que quem mais precisava era o apresentador.' },
    { r: 'Ensaiar as frases devagar', e: { tempo: -1, foco: 1 }, txt: 'Saiu tudo claro. A sua família achou que era dublagem.' }
  ], { quando: c => c.deFora, peso: 2 }),

  /* ------------------------------------------------------------ no meio da temporada */
  c('desenho', 'recado', 'Um desenho de {p}', 'Você está no centro, com três braços. {p} mandou dentro de um envelope de conta de luz.', [
    { r: 'Pendurar onde as câmeras vejam', e: { pub: 1, p: 4 }, txt: '{p} viu na televisão e cobrou direitos da avó.' },
    { r: 'Responder com outro desenho', e: { tempo: -1, p: 6 }, txt: 'O seu ficou pior. {p} corrigiu o número de dedos e devolveu.' },
    { r: 'Guardar no bolso e não olhar', e: { foco: 1 }, txt: 'Você olhou onze vezes.' }
  ], { p: c => c.crianca, quando: c => !!c.crianca, peso: 2 }),
  c('febre', 'recado', '{p} está com febre', 'Trinta e oito e meio. {q} escreveu que está tudo certo, com letra de quem não dormiu.', [
    { r: 'Ligar no meio do trabalho', e: { tempo: -1, p: 5, q: 4 }, txt: '{p} atendeu e contou que ganhou gelatina. A febre baixou de madrugada.' },
    { r: 'Pedir notícias de hora em hora', e: { foco: -1, q: 2 }, txt: 'Chegaram onze bilhetes. O último dizia só "dormiu".' },
    { r: 'Confiar em {q}', e: { foco: 1, q: -2, e: 3 }, txt: 'No dia seguinte {p} já corria. Você soube depois da gravação.' }
  ], { p: c => c.bebe ?? c.crianca, q: c => (c.junto ? c.par : c.ajuda), quando: c => !!(c.bebe ?? c.crianca) && !!(c.junto ? c.par : c.ajuda), peso: 2 }),
  c('comentarista', 'recado', '{p} comenta o programa na internet', 'Vinte mil pessoas assistem {p} analisar os seus erros. Com gráfico.', [
    { r: 'Mandar um abraço para o canal', e: { pub: 2, p: 3 }, txt: 'Subiu para quarenta mil. {p} cobrou figurino melhor.' },
    { r: 'Seguir as dicas', e: { foco: 1, p: 5 }, txt: 'Funcionou. {p} pôs isso no título do vídeo seguinte.' },
    { r: 'Pedir que pare', e: { p: -6, foco: 1 }, txt: 'O canal ficou mudo um dia. Depois veio um vídeo de uma hora sobre censura.' }
  ], { p: c => c.adolescente, quando: c => !!c.adolescente && c.r.ano >= 2009, peso: 3 }),
  c('carta_par', 'recado', 'Uma carta de {p}', 'Quatro páginas. A primeira é sobre a torneira. As outras três, não.', [
    { r: 'Ler tudo antes de continuar', e: { p: 3, feliz: 4, foco: -1 }, txt: 'A torneira parou de pingar sozinha. O resto você guardou para você.' },
    { r: 'Responder à noite, com calma', e: { p: 6, tempo: -1 }, txt: 'Você escreveu cinco páginas. A primeira também é sobre a torneira.' },
    { r: 'Deixar para depois do programa', e: { foco: 1, p: -5 }, txt: '{p} viu na televisão o envelope fechado na sua mesa.' }
  ], { p: c => c.par, quando: c => !!c.par }),
  c('boato', 'recado', 'Uma revista juntou você com {k}', 'A foto é de um abraço de despedida. {p} já viu, porque três pessoas mandaram.', [
    { r: 'Falar de {p} na próxima entrevista', e: { p: 6, pub: 1, foco: -1 }, txt: 'Você contou como se conheceram. {k} chorou mais que {p}.' },
    { r: 'Rir do assunto', e: { p: -2, pub: 2 }, txt: 'O público riu junto. {p} riu um pouco menos.' },
    { r: 'Não comentar', e: { p: -6, foco: 1 }, txt: 'O silêncio durou uma semana na revista e um mês em casa.' }
  ], { p: c => c.par, quando: c => !!c.par, peso: 1.5 }),
  c('ex_fala', 'recado', '{p} deu uma entrevista', 'Vocês não estão mais juntos. Na televisão da tarde, {p} contou como você dobra as toalhas.', [
    { r: 'Dobrar uma toalha no ar', e: { pub: 2, p: 3 }, txt: 'Foi o vídeo mais visto da semana. {p} mandou uma mensagem: "Errado como sempre."' },
    { r: 'Mandar um recado sério', e: { p: -5, foco: -1, pub: -1 }, txt: 'O recado rendeu mais um programa da tarde.' },
    { r: 'Deixar falar', e: { foco: 1, e: 2 }, txt: 'Na sexta, o assunto era outro.' }
  ], { p: c => c.ex, quando: c => !!c.ex, peso: 2 }),
  c('casaco', 'recado', '{p} mandou um casaco', 'O bilhete diz: "Eu vi você tremer." Você não lembra de ter tremido.', [
    { r: 'Usar na gravação', e: { p: 5, pub: 1, foco: -1 }, txt: 'Você suou como nunca. {p} contou para a rua que foi ideia sua.' },
    { r: 'Emprestar a {k}', e: { grupo: 2, p: -2 }, txt: '{k} não tirou mais. {p} reconheceu o casaco na hora.' },
    { r: 'Dormir com ele de travesseiro', e: { feliz: 4 }, txt: 'Tem cheiro de armário e de domingo.' }
  ], { p: c => c.genitor, quando: c => !!c.genitor }),
  c('telao', 'recado', '{p} montou um telão', 'Na rua de {p}, quarenta cadeiras de plástico e um grito combinado com o seu nome.', [
    { r: 'Repetir o grito no ar', e: { p: 5, pub: 1 }, txt: 'A rua ouviu com três segundos de atraso e respondeu.' },
    { r: 'Pedir que guardem a energia para o voto', e: { pub: 2, p: -1 }, txt: '{p} organizou um mutirão. A vizinha votou do telefone da farmácia.' },
    { r: 'Fingir que não é com você', e: { foco: 1, p: -2 }, txt: 'As suas orelhas ficaram vermelhas em rede nacional.' }
  ], { p: c => c.amigo, quando: c => !!c.amigo }),
  c('chefe_quer', 'recado', 'O seu chefe quer propaganda', 'A licença foi dada. Agora pedem que você cite o nome da firma "com naturalidade".', [
    { r: 'Citar uma vez', e: { job: 6, pub: -1 }, txt: 'Saiu com a naturalidade de um contrato.' },
    { r: 'Explicar que o regulamento proíbe', e: { job: 1, tempo: -1 }, txt: 'Você mandou a página do regulamento. Ele sublinhou outra.' },
    { r: 'Não responder', e: { job: -5, foco: 1 }, txt: 'Puseram um cartaz na recepção: "Trabalha aqui". Sem foto, por birra.' }
  ], { quando: c => c.emprego === 'licenca' && !!c.oc && !['publico', 'seguranca', 'saude', 'educacao', 'juridico'].includes(c.oc.setor), peso: 2 }),
  c('passou_mal', 'recado', '{k} passou mal nos bastidores', 'Todos olham para você, que faz isso da vida.', [
    { r: 'Atender na hora', e: { tempo: -1, grupo: 2, pub: 1 }, txt: 'Era pressão baixa. {k} acordou perguntando se tinha perdido o prato, a prova ou a música.' },
    { r: 'Orientar o médico do programa', e: { grupo: 1 }, txt: 'Ele fez como você disse e agradeceu longe da câmera.' },
    { r: 'Dizer que hoje você está de folga', e: { foco: 1, grupo: -2, pub: -2 }, txt: '{k} melhorou. A frase, não.' }
  ], { quando: trilha(...SAUDE), peso: 4 }),
  c('cartas_turma', 'recado', 'Trinta e uma cartas da sua turma', 'Uma delas é uma redação sobre você, com nota dada por eles mesmos: sete.', [
    { r: 'Corrigir a redação e devolver', e: { tempo: -1, job: 5, pub: 1 }, txt: 'Subiu para oito. A escola plastificou.' },
    { r: 'Ler uma em voz alta', e: { pub: 2, foco: -1 }, txt: 'Era a do aluno que nunca escreve. Você parou no meio.' },
    { r: 'Guardar para o último dia', e: { foco: 1 }, txt: 'O pacote ficou embaixo da cama, fazendo volume.' }
  ], { quando: trilha(...ENSINO), peso: 4 }),
  c('contrato_k', 'recado', '{k} quer que você leia o contrato', 'São quarenta páginas. Descobriram em que você trabalha.', [
    { r: 'Ler e avisar todo mundo da página 31', e: { grupo: 3, tempo: -1 }, txt: 'A produção mudou a página 31. Ninguém mais senta longe de você no almoço.' },
    { r: 'Ler só o de {k}', e: { grupo: 1 }, txt: '{k} agradeceu e contou para os outros. Agora são cinco contratos na sua cama.' },
    { r: 'Dizer que consulta tem preço', e: { foco: 1, grupo: -2 }, txt: 'Riram, esperando que fosse piada.' }
  ], { quando: setor('juridico'), peso: 4 }),
  c('sumico', 'recado', 'Sumiu o relógio de {k}', 'Pela sua profissão, esperam que você resolva até o jantar.', [
    { r: 'Fazer três perguntas a cada um', e: { tempo: -1, grupo: 1, pub: 2 }, txt: 'Estava no bolso de {k}. O interrogatório virou o melhor momento do episódio.' },
    { r: 'Procurar sem dizer nada', e: { grupo: 2, foco: -1 }, txt: 'Você achou dentro do pão, e deixou {k} achar.' },
    { r: 'Lembrar que está de licença', e: { foco: 1, grupo: -1 }, txt: 'O relógio apareceu na semana seguinte. A sua fama de preguiça, no mesmo dia.' }
  ], { quando: trilha(...FARDA, 'inteligencia', 'investigacao'), peso: 4 }),
  c('luz_queimada', 'recado', 'Quebrou, e chamaram você', 'A produção tem técnico. Ele chega na quinta. É segunda.', [
    { r: 'Consertar com o que houver', e: { tempo: -1, grupo: 3 }, txt: 'Um garfo, fita e dez minutos. Bateram palma para você e para o garfo.' },
    { r: 'Ensinar {k} a consertar', e: { grupo: 1, pub: 1, foco: -1 }, txt: '{k} apertou o parafuso errado com muita confiança.' },
    { r: 'Esperar a quinta', e: { foco: 1, grupo: -1 }, txt: 'O técnico consertou com um garfo.' }
  ], { quando: trilha(...OBRA), peso: 4 }),
  c('corte_k', 'recado', '{k} quer um corte de cabelo', 'Você trabalha com isso, e {k} já sentou com uma toalha nos ombros.', [
    { r: 'Cortar com capricho', e: { tempo: -1, grupo: 2, pub: 1 }, txt: 'Na manhã seguinte havia quatro toalhas na fila.' },
    { r: 'Cortar enquanto conversa sobre o jogo', e: { grupo: 1, foco: 1 }, txt: 'Com a tesoura perto da orelha, {k} contou em quem pensa em votar.' },
    { r: 'Dizer que sem material não dá', e: { grupo: -1 }, txt: '{k} pediu a outra pessoa. O boné foi a solução.' }
  ], { quando: setor('beleza'), peso: 4 }),
  c('profissional', 'recado', '{k} disse que você joga em casa', 'No depoimento, {k} reclamou: "Tem gente aqui que vive disso."', [
    { r: 'Responder com humor', e: { pub: 2, grupo: -1 }, txt: '"Vivo mal, mas vivo." Virou camiseta.' },
    { r: 'Ajudar {k} na bancada ou no ensaio', e: { grupo: 2, tempo: -1 }, txt: '{k} aceitou a ajuda e retirou metade do que disse.' },
    { r: 'Deixar o trabalho responder', e: { foco: 1, e: 3 }, txt: 'Agora qualquer erro seu vale por dois.' }
  ], { quando: c => !!c.oc && ((c.f === 'cozinha' && ['alimentacao', 'confeitaria'].includes(c.oc.trilha)) || (c.f === 'musica' && ['musica', 'orquestra', 'ensino_musica'].includes(c.oc.trilha)) || (c.f === 'ilha' && ['pesca', 'treino', 'atleta', 'educacao_fisica'].includes(c.oc.trilha))), peso: 4 }),
  c('chuva_terra', 'recado', 'Choveu na sua terra', 'O recado diz só isso, com três pontos de exclamação.', [
    { r: 'Comemorar no ar', e: { feliz: 4, pub: 1 }, txt: 'Metade do país não entendeu. A outra metade abraçou o vizinho.' },
    { r: 'Mandar instruções', e: { job: 5, tempo: -1 }, txt: 'Você ditou o que plantar em cada pedaço. A moça da produção anotou "milho" com LH.' },
    { r: 'Dormir ouvindo a chuva que não está aqui', e: { foco: 1 }, txt: 'Foi a melhor noite até agora.' }
  ], { quando: setor('agro'), peso: 4 }),
  c('site_caiu', 'recado', 'O site da votação caiu', 'Um rapaz da produção lembrou no que você trabalha e apareceu com um computador.', [
    { r: 'Dizer onde olhar, sem tocar', e: { grupo: 1, pub: 1 }, txt: 'Era o espaço em disco. É sempre o espaço em disco.' },
    { r: 'Recusar: você disputa os votos', e: { pub: 2, foco: 1 }, txt: 'O regulamento concordou com você. O rapaz também, chorando um pouco.' },
    { r: 'Arrumar escondido', e: { tempo: -1, pub: -2, d: -1500 }, txt: 'Pagaram em dinheiro. Na semana seguinte, um jornal perguntou por quê.' }
  ], { quando: c => trilha('ti', 'dados')(c) && c.f === 'musica', peso: 4 }),
  c('furo', 'recado', 'A sua redação quer um furo', 'Quem trabalha com notícia não para de receber mensagem de quem trabalha com notícia.', [
    { r: 'Contar uma bobagem saborosa', e: { job: 4, grupo: -1 }, txt: 'Saiu na capa: "Elenco briga por pregador de roupa". Era verdade.' },
    { r: 'Lembrar do sigilo', e: { job: -2, foco: 1, grupo: 1 }, txt: 'Entenderam. Também fariam a pergunta de novo.' },
    { r: 'Escrever um diário para a volta', e: { tempo: -1, d: -1200 }, txt: 'Compraram o diário antes do fim. Falta a última página.' }
  ], { quando: setor('comunicacao'), peso: 4 }),
  c('treino_k', 'recado', 'O elenco quer treinar com você', 'Às seis da manhã, {k} já está de tênis.', [
    { r: 'Puxar um treino leve', e: { grupo: 2, tempo: -1 }, txt: 'O leve deixou três pessoas deitadas. Agradeceram do chão.' },
    { r: 'Treinar só', e: { foco: 1, grupo: -1 }, txt: 'Você correu até sumir de vista. Alguém contou as voltas.' },
    { r: 'Passar exercícios por escrito', e: { grupo: 1 }, txt: 'O papel virou leque.' }
  ], { quando: setor('esporte'), peso: 4 }),
  c('motorista', 'recado', 'O motorista da produção sumiu', 'Há um ônibus, dezoito pessoas atrasadas e alguém que dirige para viver.', [
    { r: 'Pegar o volante', e: { grupo: 2, pub: 1, foco: -1 }, txt: 'Chegaram cedo. O microfone do ônibus foi um erro da produção e um acerto seu.' },
    { r: 'Guiar {k} do banco do lado', e: { grupo: 1, e: 3 }, txt: '{k} nunca tinha dirigido nada maior que um carrinho de feira.' },
    { r: 'Esperar com os outros', e: { foco: 1 }, txt: 'Você aproveitou para dormir. Foi a primeira vez que dormiu num ônibus.' }
  ], { quando: c => trilha('transporte', 'estrada', 'logistica')(c) && c.f !== 'ilha', peso: 4 }),
  c('vende', 'recado', 'O patrocinador ofereceu um colchão ruim', 'O elenco reclama das costas. Você passou a vida convencendo gente.', [
    { r: 'Negociar colchões novos', e: { grupo: 3, tempo: -1 }, txt: 'Vieram colchões, travesseiros e um frigobar que ninguém tinha pedido.' },
    { r: 'Negociar um só, o seu', e: { foco: 1, grupo: -2 }, txt: 'Você dorme muito bem. Os outros sabem.' },
    { r: 'Gravar um anúncio sincero', e: { pub: 2, d: -700 }, txt: '"É duro, mas é grátis." O patrocinador usou.' }
  ], { quando: c => trilha('comercio', 'vendas', 'atendimento')(c) && c.f !== 'ilha', peso: 4 }),
  c('conta_mesa', 'recado', 'Um zero a menos', 'O cachê de {k} saiu na lista com um zero a menos. Você viu primeiro, por ofício.', [
    { r: 'Avisar na frente de todos', e: { grupo: 2, pub: 1 }, txt: '{k} abraçou você e perguntou sobre poupança.' },
    { r: 'Avisar a produção em particular', e: { foco: 1 }, txt: 'Corrigiram sem dizer de quem partiu.' },
    { r: 'Montar uma planilha do programa', e: { tempo: -1, foco: 2 }, txt: 'Você descobriu quem recebe mais. Dormiu mal com a informação.' }
  ], { quando: setor('financas', 'administrativo', 'publico', 'engenharia', 'industria'), peso: 2 }),
  c('faxina', 'recado', 'Ninguém sabe limpar o alojamento', 'Usaram detergente no chão de madeira. Você, que faz isso bem feito, está olhando.', [
    { r: 'Ensinar, cobrando capricho', e: { grupo: 2, tempo: -1 }, txt: '{k} descobriu, aos trinta anos, para que serve o rodo.' },
    { r: 'Falar da profissão na entrevista', e: { pub: 2 }, txt: 'Você contou quanto custa um chão limpo. O telefone do programa não parou.' },
    { r: 'Limpar só o seu canto', e: { foco: 1, grupo: -1 }, txt: 'O seu canto parece de outra casa.' }
  ], { quando: c => trilha('domestico', 'limpeza', 'predial', 'cuidado', 'reciclagem')(c) && c.f !== 'ilha', peso: 4 }),
  c('retrato_k', 'recado', 'Um retrato por um favor', 'Descobriram que você vive de criar. {k} quer um desenho, uma foto ou uma frase para a mãe.', [
    { r: 'Fazer com calma', e: { tempo: -1, grupo: 2, feliz: 2 }, txt: '{k} ficou um minuto sem falar, um recorde.' },
    { r: 'Fazer um de cada pessoa do elenco', e: { tempo: -1, pub: 2 }, txt: 'A produção pôs a série na abertura do episódio.' },
    { r: 'Dizer que agora a sua arte é outra', e: { foco: 1 }, txt: '{k} foi pedir ao cinegrafista.' }
  ], { quando: c => setor('criativo')(c) && c.f !== 'musica', peso: 4 }),
  c('fila_porta', 'recado', 'Fila na sua porta fechada', 'Gente que nunca foi sua cliente quer marcar horário para a volta.', [
    { r: 'Pedir a alguém que anote os nomes', e: { job: 6, d: 300 }, txt: 'O caderno acabou em dois dias. Compraram outro.' },
    { r: 'Aumentar o preço', e: { d: -1200, job: -2, pub: -1 }, txt: 'A fila diminuiu, e quem ficou reclama com educação.' },
    { r: 'Deixar para a volta', e: { foco: 1 }, txt: 'A fila sentou. Alguém vende café nela.' }
  ], { quando: conta, peso: 2 }),
  c('gerente_ligou', 'recado', 'Ligaram da {empresa}', 'Querem pintar a fachada com a sua cara.', [
    { r: 'Aprovar', e: { d: 1500, pub: 1, feliz: 1 }, txt: 'O pintor nunca viu você. Dá para notar.' },
    { r: 'Pedir só o nome, em letra pequena', e: { foco: 1 }, txt: 'Fizeram em letra grande. Era a pequena deles.' },
    { r: 'Fazer uma promoção relâmpago', e: { d: -2400, foco: -1 }, txt: 'Venderam em três dias o que vendem em um mês. Falta estoque e sobra história.' }
  ], { quando: c => !!c.empresa, peso: 3 }),
  c('bicho_tv', 'recado', '{p} para na frente da televisão', 'Quando a sua voz aparece, {p} fica imóvel. Há um vídeo, e está todo mundo mandando.', [
    { r: 'Chamar {p} pelo nome no ar', e: { feliz: 4, pub: 1 }, txt: 'O vídeo novo passou o antigo. {p} tem mais gente que você.' },
    { r: 'Pedir para ver o vídeo', e: { feliz: 5, foco: -1 }, txt: 'A produção deixou. Você viu nove vezes e pediu para parar a gravação.' },
    { r: 'Sorrir e voltar ao trabalho', e: { foco: 1 }, txt: 'O sorriso durou o episódio inteiro.' }
  ], { p: c => c.bicho, quando: c => !!c.bicho, peso: 1.5 }),
  c('contato', 'antes', 'Contato de emergência', 'O formulário pede um nome e um telefone. Em casa, só há você.', [
    { r: 'Escrever o nome de {p}', e: { p: 4, foco: 1 }, txt: '{p} soube pelo formulário e ligou na hora. Disse que era uma honra e perguntou o que fazia.', se: c => !!(c.genitor ?? c.irmao ?? c.amigo) },
    { r: 'Deixar em branco', e: { foco: -1 }, txt: 'A moça da produção escreveu o próprio nome, sem comentar.' },
    { r: 'Pôr o telefone da padaria', e: { grupo: 1, pub: 1 }, txt: 'A padaria confirmou que conhece você, às sete, todo dia, com dois pães.' }
  ], { p: c => c.genitor ?? c.irmao ?? c.amigo, quando: c => c.r.so, peso: 2 }),
  c('mala_so', 'recado', 'Ninguém escreveu ainda', 'O malote chegou, e {k} recebeu seis cartas. No seu nome, uma conta de água.', [
    { r: 'Ler a conta em voz alta, com emoção', e: { pub: 2, grupo: 1 }, txt: 'Aplaudiram no valor do esgoto. {k} pediu bis.' },
    { r: 'Pedir para ler uma das cartas de {k}', e: { grupo: 2, feliz: 2 }, txt: '{k} escolheu a da avó. Agora a avó também manda beijo para você.' },
    { r: 'Ir treinar enquanto leem', e: { foco: 1, feliz: -2 }, txt: 'Rendeu. O silêncio também rende.' }
  ], { quando: c => c.r.so, peso: 2 }),
  c('porteiro', 'recado', 'Um recado de quem mora ao lado', 'A luz da sua cozinha está acesa há três semanas. Está todo mundo tentando adivinhar por quê.', [
    { r: 'Pedir que apaguem', e: { foco: 1 }, txt: 'Apagaram, e deram por falta dela.' },
    { r: 'Dizer que é para dar sorte', e: { pub: 2, e: 2 }, txt: 'No dia seguinte, seis cozinhas da rua estavam acesas.' }
  ], { quando: c => c.r.so }),
  c('aluguel_vence', 'antes', 'O aluguel vence três vezes', 'O dono da casa viu a chamada na televisão e perguntou, com jeito, como fica.', [
    { r: 'Deixar pago até a volta', e: { d: 3600, foco: 1 }, txt: 'O dono mandou parabéns e um recibo com carimbo.' },
    { r: 'Combinar de acertar na volta', e: { e: 5 }, txt: 'O dono aceitou e passou a torcer por você com um interesse sincero.' }
  ], { quando: c => c.r.posse === 'aluguel', peso: 2 }),
  c('vazamento', 'recado', 'Um vazamento no seu banheiro', 'O vizinho de baixo escreveu com muita educação e três fotos.', [
    { r: 'Autorizar o porteiro a entrar', e: { d: 600, foco: 1 }, txt: 'Era o registro. Aproveitaram para comentar os seus azulejos.' },
    { r: 'Pagar também o teto dele', e: { d: 1400, feliz: 1, foco: 1 }, txt: 'O vizinho agora vota em você. A família dele também.' },
    { r: 'Responder que está no ar', e: { foco: -1, e: 4 }, txt: 'Ele respondeu que a água também.' }
  ], { quando: c => !c.r.casa && c.r.andar > 0 && c.r.so }),
  c('decorou', 'recado', '{p} decorou o horário', '{p} põe a cadeira na frente da televisão quarenta minutos antes e manda todo mundo calar.', [
    { r: 'Mandar um recado para {p} no ar', e: { p: 6, pub: 1 }, txt: '{p} respondeu para a tela. A vizinha confirmou.' },
    { r: 'Pedir uma receita, um conselho ou uma reza', e: { p: 4, foco: 1, tempo: -1 }, txt: 'Veio num papel dobrado em oito, com a instrução de não contar a ninguém.' },
    { r: 'Pedir que desliguem a televisão nos dias ruins', e: { foco: 1, p: -1 }, txt: 'Não funcionou. {p} viu tudo e desligou só na hora da nota.' }
  ], { p: c => c.idoso ?? c.genitor, quando: c => !!c.idoso || (!!c.genitor && c.r.idade >= 45), peso: 2 }),
  c('exame', 'recado', 'Saiu o exame de {p}', 'O envelope chegou à produção. Perguntam se você quer saber agora ou depois de gravar.', [
    { r: 'Saber agora', e: { foco: -1, p: 5, e: -2 }, txt: 'Está igual ao anterior, e isso é bom. Você precisou sentar no chão.' },
    { r: 'Ligar para {p} e abrir junto', e: { tempo: -1, p: 7 }, txt: '{p} leu em voz alta, tropeçando nos nomes. Está igual ao anterior.' },
    { r: 'Só depois de gravar', e: { foco: 1, e: 5, p: -2 }, txt: 'Estava tudo igual. Você passou a noite inteira sem saber disso.' }
  ], { p: c => c.fragil, quando: c => !!c.fragil, peso: 3 }),
  c('reporter', 'recado', 'Um repórter fez perguntas demais', 'Ele falou com gente que sabe de uma coisa que você nunca contou.', [
    { r: 'Contar antes que contem', e: { pub: 2, e: 4, conta: true }, txt: 'Você falou olhando para a câmera, sem música de fundo. Agora todos sabem, e souberam por você.' },
    { r: 'Negar com calma', e: { foco: -1, e: 5 }, txt: 'A sua calma durou três perguntas.' },
    { r: 'Pedir à produção que afaste o repórter', e: { foco: 1, pub: -1 }, txt: 'Afastaram. Ele escreveu sobre isso também.' }
  ], { quando: c => c.segredo, peso: 3 }),
  c('objeto', 'recado', 'Perguntaram do seu amuleto', 'Você entrou com {reliquia}, e a câmera notou que não larga.', [
    { r: 'Contar de quem foi', e: { pub: 2, feliz: 2 }, txt: 'Contou de quem foi e de quem vai ser. {k} quis tocar.' },
    { r: 'Emprestar a {k} por uma noite', e: { grupo: 2, foco: -1 }, txt: '{k} devolveu embrulhado numa meia limpa, com medo de respirar em cima.' },
    { r: 'Guardar de novo', e: { foco: 1 }, txt: 'Há coisas que não são para a televisão.' }
  ], { quando: c => !!c.reliquia, peso: 3 }),
  c('autografo', 'recado', '{p} vendeu o seu autógrafo', '{p} imita a sua letra desde a escola. Já vendeu vinte.', [
    { r: 'Pedir metade', e: { d: -200, p: 3 }, txt: '{p} mandou o dinheiro num envelope, com o seu autógrafo no recibo.' },
    { r: 'Denunciar no ar, rindo', e: { pub: 2, p: 2 }, txt: 'O preço triplicou. {p} mandou agradecer.' },
    { r: 'Mandar parar', e: { foco: 1, p: -4 }, txt: '{p} parou de vender e começou a dar.' }
  ], { p: c => c.irmao, quando: c => !!c.irmao }),
  c('filho_grande', 'recado', '{p} faltou ao trabalho para ver você', '{p} mandou dizer que está na porta desde cedo, com um cartaz mal colado.', [
    { r: 'Pedir que deixem entrar', e: { p: 6, foco: -1 }, txt: 'O cartaz caiu durante o abraço. Dizia só o seu apelido de casa.', se: c => c.f !== 'ilha' },
    { r: 'Mandar um bilhete para a porta', e: { p: 4 }, txt: '"Vá trabalhar. Obrigado." {p} emoldurou a parte do obrigado.' },
    { r: 'Usar isso como força', e: { foco: 1, p: 1 }, txt: 'Você pensou no cartaz o tempo todo, e ajudou.' }
  ], { p: c => c.filhoAdulto, quando: c => !!c.filhoAdulto, peso: 2 }),
  c('neto_fala', 'recado', '{p} contou para a escola', '{p} levou uma foto sua para a aula e disse que você mora dentro da televisão.', [
    { r: 'Acenar para a turma no ar', e: { p: 5, pub: 1 }, txt: 'A professora parou a aula. Vinte crianças acenaram de volta para uma tela desligada.' },
    { r: 'Prometer uma visita', e: { p: 6, e: 1 }, txt: 'A escola já reservou o pátio.' },
    { r: 'Guardar para contar depois', e: { foco: 1 }, txt: 'Você contou a história para {k}, que contou para todos.' }
  ], { p: c => c.neto, quando: c => !!c.neto, peso: 2 }),
  c('chute', 'recado', 'O primeiro chute', '{p} mandou dizer que o bebê mexeu. Foi durante o seu programa, na hora da nota.', [
    { r: 'Pedir para ligar agora', e: { tempo: -1, p: 7, feliz: 4 }, txt: 'O bebê não chutou de novo no telefone. Vocês esperaram quarenta minutos, felizes.' },
    { r: 'Contar ao vivo', e: { pub: 3, p: -2 }, txt: 'O país vibrou. A família soube pela televisão.' },
    { r: 'Guardar a notícia', e: { foco: 1, feliz: 3 }, txt: '{k} perguntou de que você ria. Você disse que era do teto.' }
  ], { p: c => c.par, quando: c => c.gravida, peso: 6 }),
  c('vaga', 'recado', 'Uma proposta de trabalho', 'Você entrou sem emprego. Agora uma loja quer você no balcão, porque o rosto atrai.', [
    { r: 'Pedir um adiantamento por fotos', e: { d: -900, foco: -1 }, txt: 'Fotografaram você ao lado de um liquidificador. Os dois saíram bem.' },
    { r: 'Dizer que responde na volta', e: { foco: 1 }, txt: 'Guardaram a vaga e puseram a sua foto nela.' },
    { r: 'Contar no ar que está procurando', e: { pub: 2, e: 2 }, txt: 'Choveram convites. Um era para domar cavalos.' }
  ], { quando: c => !c.oc && c.r.idade < 60, peso: 2 }),
  c('cidade_natal', 'recado', 'A sua cidade natal parou', 'No lugar onde você nasceu, puseram o seu nome num ônibus. Está escrito errado.', [
    { r: 'Agradecer na língua de lá', e: { pub: 1, feliz: 4 }, txt: 'Aqui ninguém entendeu. Lá, repetiram no jornal três vezes.' },
    { r: 'Ensinar o elenco a dizer o seu nome', e: { grupo: 2 }, txt: '{k} acertou na oitava tentativa e quis medalha.' },
    { r: 'Pedir que consertem o ônibus', e: { foco: 1, pub: -1 }, txt: 'Consertaram. Ficou errado de outro jeito.' }
  ], { quando: c => c.deFora, peso: 2 }),
  c('aposentado', 'recado', 'O banco da praça sente a sua falta', 'Os amigos da aposentadoria assistem juntos e reclamam da vaga no dominó.', [
    { r: 'Jogar uma partida com {k}, para eles verem', e: { grupo: 2, pub: 1 }, txt: 'Você ganhou. Na praça, disseram que {k} deixou.' },
    { r: 'Mandar dizer quem fica no seu lugar', e: { foco: 1 }, txt: 'O substituto rouba. Já sabiam.' },
    { r: 'Convidar a praça para a final', e: { pub: 2, foco: -1 }, txt: 'Alugaram um ônibus sem saber se você chega lá.' }
  ], { quando: c => !!c.v.trabalho.aposentadoria, peso: 3 })
];
