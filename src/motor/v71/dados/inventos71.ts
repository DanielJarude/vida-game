/**
 * VIDA 71 · OS INCÔMODOS que viram invenção. Cada um nasce de alguma coisa que existe nesta vida (o bebê e a escada, a avó
 * e a poltrona, o cachorro e a porta, a sala de aula). Sem o incômodo, a invenção não aparece.
 *
 * Marcas do texto (`v70/dados/molde70`): {q} é quem passa pelo problema, {q:o|a} concorda com a pessoa ou o
 * bicho, {eu:o|a} concorda com quem joga.
 */
import type { Pessoa, Vida } from '../../tipos';
import type { Retrato71 } from '../retrato71';

export interface CtxInv71 { v: Vida; r: Retrato71; /** Há luz elétrica em casa. */ luz: boolean; /** A tecnologia existe para esta vida. */ tem: (id: string) => boolean; trilha?: string; ocupacaoId?: string; ocupacao?: string; frio: boolean; quente: boolean }
/** Uma peça: o que faz, o que dá errado na prova e o conserto. `perigo`: vendida com esse defeito, machuca de leve. */
export interface Peca71 {
  id: string; n: string; s: string; custo: number; falha: string; cons: string; g: string;
  perigo?: true; luz?: true; desde?: number; ate?: number;
  /** Por que esta casa não aceita a peça. */
  nao?: (c: CtxInv71) => string | undefined;
}
export interface Invento71 {
  id: string; nome: string; desde: number; ate?: number; peso?: number;
  prob: string; cena: (c: CtxInv71, q?: Pessoa) => string;
  /** De quem é o incômodo. Se a função existe e não acha ninguém, o problema não existe nesta vida. */
  quem?: (c: CtxInv71) => Pessoa | undefined;
  quando?: (c: CtxInv71) => boolean;
  vagas: [string, Peca71[]][];
  briga: [string, string, string];
  carta: [string, string, string];
}
type X = Partial<Pick<Peca71, 'perigo' | 'luz' | 'desde' | 'ate' | 'nao'>>;
const p = (id: string, g: string, n: string, s: string, custo: number, falha: string, cons: string, x: X = {}): Peca71 => ({ id, g, n, s, custo, falha, cons, ...x });

const furar = (c: CtxInv71) => (c.r.posse === 'aluguel' ? 'A casa é alugada: não dá para furar' : c.r.posse === 'republica' || c.r.posse === 'favor' ? 'A casa não é sua: não dá para furar' : undefined);
const andarDe = (c: CtxInv71) => (c.r.andar <= 0 ? 'no térreo' : `no ${c.r.andar}º andar`);
const outros = (c: CtxInv71, q?: Pessoa) => c.r.mora.filter(m => m.p.id !== q?.id);
const adultoEmCasa = (c: CtxInv71) => c.r.mora.find(m => m.idade >= 18);
const parceiro = (c: CtxInv71) => c.r.mora.find(m => ['casamento', 'morando_junto'].includes(c.v.vinculos[m.p.id]?.romance?.estagio ?? ''))?.p;
const bicho = (c: CtxInv71, ...e: string[]) => c.r.bichos.find(b => e.includes(b.especie ?? ''));

export const INVENTOS_71: readonly Invento71[] = [
  {
    id: 'roupa', nome: 'Secador doméstico', desde: 1900, ate: 1975, prob: 'A roupa não seca na semana de chuva',
    quando: c => c.r.mora.length >= 3 || c.r.mora.some(m => m.bebe),
    cena: c => { const b = c.r.mora.find(m => m.bebe); return b ? `São nove dias de chuva. Há fralda de ${b.p.nome} pendurada até no quadro da sala.` : `São nove dias de chuva e roupa de ${c.r.mora.length + 1} pessoas. Tem camisa secando em cima do fogão.`; },
    vagas: [
      ['Onde a roupa fica', [
        p('armario', '', 'Armário de madeira', 'Cabe a roupa de uma casa', 14, 'A porta inchou com o vapor. Ficaram presas nove peças e uma camisa de domingo.', 'Furos no alto da porta'),
        p('tambor', '', 'Tambor de lata', 'Gira e seca mais depressa', 18, 'O tambor pegou embalo e atravessou a cozinha com as meias dentro.', 'Pés aparafusados no chão', { perigo: true, nao: furar }),
        p('varal', '', 'Varal de roldana no teto', 'Barato; usa o ar quente do teto', 7, 'A corda escorregou e os lençóis desceram em cima da mesa do almoço.', 'Trava de madeira na corda', { nao: furar })]],
      ['De onde vem a força', [
        p('manivela', '', 'Manivela', 'De graça, e cansa', 5, 'Quarenta minutos girando. Secou a roupa e molhou a camisa de quem girava.', 'Uma engrenagem maior'),
        p('cano', '', 'Cano do fogão a lenha', 'O calor já está ali', 9, 'As camisas saíram secas e com cheiro de linguiça.', 'Cano duplo, sem fumaça', { ate: 1960 }),
        p('motor', '', 'Motor elétrico', 'Moderno; gasta luz', 26, 'Deu um choque em quem foi buscar a toalha. Foi só o susto, e um pulo.', 'Fio encapado com pano e breu', { perigo: true, luz: true })]],
      ['O capricho', [
        p('ventoinha', '', 'Ventoinha', 'Espalha o calor', 8, 'Um botão entrou na ventoinha e saiu pela janela.', 'Tela de galinheiro na frente'),
        p('carvao', '', 'Gaveta de carvão', 'O carvão puxa a umidade', 4, 'Secou bem. A roupa branca agora é cinza.', 'Saco de pano em volta do carvão'),
        p('sino', '', 'Sino que avisa', 'Toca quando a roupa fica leve', 5, 'Tocou às três da manhã. Todo mundo levantou para ver o incêndio.', 'Um sino menor')]]],
    briga: ['tambor', 'motor', 'Tambor e motor juntos apagaram a luz da rua. O vizinho trouxe a conta e uma vela.'],
    carta: ['Uma pastelaria usa o seu secador para secar macarrão', 'Fazer um modelo para macarrão', 'O macarrão deu mais dinheiro que a fralda.']
  },
  {
    id: 'leite', nome: 'Vigia do leite', desde: 1935, prob: 'O leite derrama toda manhã',
    quando: c => c.r.mora.some(m => m.crianca),
    cena: c => { const k = c.r.mora.filter(m => m.crianca); return `Enquanto você procura o sapato de ${k[0].p.nome}, o leite sobe. ${k.length > 1 ? `Com ${k.length} crianças e uma panela, o fogão foi limpo sete vezes nesta semana.` : 'O fogão foi limpo quatro vezes nesta semana.'}`; },
    vagas: [
      ['O corpo', [
        p('tampa', '', 'Tampa com chaminé', 'O leite sobe e volta', 8, 'O leite subiu pela chaminé e saiu em chafariz. Bonito, até cair.', 'Chaminé com aba larga'),
        p('braco', '', 'Braço que fecha o fogo', 'Resolve a raiz do problema', 16, 'O braço fechou o fogo e arrancou o botão do fogão.', 'Garra forrada de borracha', { perigo: true, desde: 1950 }),
        p('balanca', '', 'Prato que balança', 'Sente a fervura por baixo', 10, 'A panela dançou até a beirada, com o leite fazendo ondas.', 'Três pezinhos de apoio', { perigo: true })]],
      ['Quem percebe a fervura', [
        p('mola', '', 'Mola', 'Simples e barata', 4, 'A mola disparou com o leite frio e acertou o calendário.', 'Mola mais curta'),
        p('ima', '', 'Ímã que solta no calor', 'Preciso, difícil de achar', 9, 'O ímã agarrou todas as colheres da gaveta.', 'Capa de latão no ímã'),
        p('pilha', '', 'Pilha e um fio', 'Rápido; a pilha acaba', 11, 'A pilha acabou no terceiro litro. Quem avisou foi o cheiro.', 'Chave de ligar e desligar')]],
      ['Como avisa', [
        p('campainha', '', 'Campainha', 'Ouve-se da sala', 6, 'O som é igual ao da porta. Foram atender o leite.', 'Trocar por um dim-dom'),
        p('luz', '', 'Luz vermelha', 'Silenciosa', 4, 'A luz acendeu lindamente numa cozinha vazia.', 'Um fio comprido até a sala', { luz: true }),
        p('apito', '', 'Apito a vapor', 'Não gasta nada', 3, 'O apito acordou a casa inteira às seis. Era para avisar uma pessoa.', 'Um furo a menos no apito')]]],
    briga: ['balanca', 'mola', 'O prato e a mola se empolgaram. A panela pulou três vezes antes de cair em pé.'],
    carta: ['Uma avó escreveu: usa o aparelho para chamar os netos para o almoço', 'Vender também como chamador', 'Veio na caixa: "para leite e para neto". Vendeu mais.']
  },
  {
    id: 'escada', nome: 'Carrinho que sobe escada', desde: 1955, peso: 3, prob: 'O carrinho de {q} e a escada do prédio',
    quem: c => (!c.r.casa && c.r.andar > 0 ? c.r.mora.find(m => m.bebe)?.p : undefined),
    cena: (c, q) => { const k = c.r.mora.find(m => m.crianca && !m.bebe); return `Você mora ${andarDe(c)}, e o elevador vive parado. É ${q!.nome} no colo, ${k ? `${k.p.nome} pela mão` : 'a sacola no dente'} e o carrinho no ombro.`; },
    vagas: [
      ['O que toca o degrau', [
        p('trevo', '', 'Rodas em trevo', 'Três rodas que tombam no degrau', 14, 'Subiu bem. Na calçada, andou como quem sobe escada.', 'Pino que trava no plano'),
        p('esteira', '', 'Esteira de borracha', 'Firme e pesada', 24, 'A esteira comeu um cadarço, o tapete da vizinha e um folheto de pizza.', 'Proteção nas laterais', { perigo: true }),
        p('esqui', '', 'Esquis dobráveis', 'Leves; deslizam na quina', 8, 'Para descer foi ótimo. Ótimo demais.', 'Tiras de borracha nos esquis', { perigo: true })]],
      ['De onde vem a força', [
        p('alca', '', 'Alça comprida', 'É o seu braço, com alavanca', 5, 'A alça bateu na porta do vizinho. Ele abriu e achou que era entrega.', 'Alça que encurta'),
        p('bateria', '', 'Motor e bateria', 'Sobe sozinho', 32, 'Subiu sozinho mesmo. Você ficou no primeiro andar olhando.', 'Só anda com a mão na alça', { perigo: true, desde: 1992 }),
        p('molas', '', 'Molas que guardam força', 'A descida paga a subida', 12, 'Soltou tudo de uma vez. O saco de batatas do teste chegou ao segundo andar antes de você.', 'Soltar a mola aos poucos')]],
      ['A segurança', [
        p('freio', '', 'Freio de mão', 'Para quando você aperta', 6, 'O freio fica onde a sua mão descansa. O carrinho parou onze vezes sem ninguém pedir.', 'Freio do outro lado'),
        p('trava', '', 'Trava automática', 'Para se você soltar', 13, 'Travou no meio da escada e só destravou no domingo.', 'Botão para soltar'),
        p('fita', '', 'Fita na cintura', 'O carrinho vai preso em você', 3, 'Funcionou até você precisar ir à cozinha.', 'Fecho de um clique')]]],
    briga: ['esteira', 'molas', 'A esteira prendeu a mola, e a mola soltou a esteira. O saco de batatas pediu para sair do projeto.'],
    carta: ['Alguém usa o carrinho para subir as compras da mãe, de 80 anos', 'Fazer a versão de compras', 'A versão de compras vendeu o dobro e veio com cesto.']
  },
  {
    id: 'poltrona', nome: 'Poltrona que levanta junto', desde: 1920, peso: 3, prob: '{q} não consegue levantar da poltrona',
    quem: c => c.r.mora.find(m => m.idade >= 72 || (m.fragil && m.idade >= 40))?.p,
    cena: (c, q) => { const n = outros(c, q); return `${q!.nome} senta para ver a rua e fica até alguém passar. ${n.length ? `Quem passa é você ou ${n[0].p.nome}, com as mãos ocupadas.` : 'Quem passa é você, e você trabalha.'}`; },
    vagas: [
      ['O que empurra o assento', [
        p('mola', 'mola', 'Molas de colchão', 'Fortes e baratas', 9, 'Empurrou {q} e o crochê. O crochê foi mais longe.', 'Uma mola a menos de cada lado', { perigo: true }),
        p('fole', 'fole', 'Fole de sanfona', 'Sobe devagar, com ar', 13, 'Levanta muito bem e toca um fá comprido no caminho.', 'Um abafador de feltro'),
        p('peso', 'peso', 'Contrapeso com roldana', 'Não gasta força nenhuma', 11, 'O gato sentou no contrapeso. {q} subiu sem ter pedido.', 'Uma caixa em volta do peso', { nao: furar })]],
      ['Quem manda', [
        p('alavanca', 'alavanca', 'Alavanca no braço', 'Está na mão', 5, 'A alavanca fica no lado da xícara. Foi chá até o tapete.', 'Passar para o outro braço'),
        p('pedal', 'pedal', 'Pedal', 'Deixa a mão livre', 6, 'O chinelo de {q} não alcança o pedal. O chinelo voou, o pedal ficou.', 'Pedal mais alto e largo'),
        p('botao', 'chave', 'Botão com motor', 'Um dedo resolve', 24, '{q} descobriu o botão e passou a tarde subindo e descendo.', 'Uma chave que desliga à noite', { luz: true, desde: 1955 })]],
      ['O que segura', [
        p('almofada', 'almofada', 'Almofada nas costas', 'Dá apoio até o fim', 4, 'A almofada subiu e {q} não. Levantou só a almofada.', 'Costurar na capa'),
        p('barra', 'haste', 'Barra na frente', 'Tem onde agarrar', 7, 'A barra ficou entre {q} e a janela. A rua inteira passou atrás dela.', 'Barra que dobra para o lado'),
        p('cinto', 'pano', 'Cinto de lona', 'Ninguém escorrega', 3, '{q} olhou para o cinto e perguntou se ia decolar.', 'Trocar por um apoio de braço alto')]]],
    briga: ['mola', 'botao', 'A mola e o motor empurraram ao mesmo tempo. A poltrona andou até a porta e pareceu decidida.'],
    carta: ['Uma grávida de nove meses usa a poltrona todos os dias', 'Fazer um modelo de sala', 'O modelo de sala não diz para que serve. Todo mundo que senta entende.']
  },
  {
    id: 'remedio', nome: 'Caixa das horas', desde: 1950, peso: 3, prob: '{q} esquece a hora do remédio',
    quem: c => c.r.mora.find(m => m.idade >= 65 || m.fragil)?.p,
    cena: (_c, q) => `${q!.nome} jura que tomou. O vidro diz que não. São três remédios, três horários e um armário só.`,
    vagas: [
      ['Onde ficam', [
        p('gavetas', 'gaveta', 'Sete gavetinhas', 'Uma para cada dia', 8, 'O domingo e a segunda ficaram trocados. A segunda começou no domingo.', 'Uma cor para cada dia'),
        p('disco', 'roda', 'Disco que gira', 'Só mostra o de agora', 14, 'O disco girou com o vento da janela e mostrou quinta-feira.', 'Um clique em cada parada'),
        p('tubos', 'tubo', 'Tubos de vidro', 'Dá para ver o que falta', 6, 'Bonitos. {q} pôs flor num deles.', 'Tampa que só abre apertando')]],
      ['Como avisa', [
        p('relogio', 'relogio', 'Despertador de corda', 'Toca na hora', 7, 'Tocou na hora do cochilo. {q} desligou sem acordar.', 'Só para quando a gaveta abre'),
        p('luz', 'luz', 'Luz que acende', 'Não assusta ninguém', 6, 'De dia, com sol na mesa, ninguém viu a luz.', 'Uma aba que faz sombra', { luz: true }),
        p('recado', 'tela', 'Aviso no celular', 'Você sabe de longe', 12, 'O aviso chegou no seu trabalho, no meio da reunião. O remédio continuou na mesa.', 'Avisar primeiro quem está em casa', { desde: 2012 })]],
      ['Quem confere', [
        p('chave', 'chave', 'Chave guardada', 'Só abre na hora', 5, 'A chave está guardada. Ninguém sabe mais onde.', 'Chave presa por uma corrente'),
        p('conta', 'peso', 'Pratinho que pesa', 'Percebe se ficou comprimido', 11, 'Pesou uma migalha de bolo e deu o dia por tomado.', 'Pratinho com tampa'),
        p('marca', 'pano', 'Fita para marcar', 'Simples: tomou, puxa a fita', 2, '{q} puxou a semana inteira na terça, para adiantar.', 'A fita só solta um pedaço por dia')]]],
    briga: ['disco', 'chave', 'O disco girou com a chave dentro. A caixa trancou a si mesma e ficou muito segura.'],
    carta: ['Uma escola usa a caixa para a merenda de quem tem alergia', 'Fazer o modelo da escola', 'Quarenta crianças decoraram a caixa. Ficou melhor que a sua.']
  },
  {
    id: 'tigela', nome: 'Jantar na hora certa', desde: 1930, peso: 2, prob: '{q} acorda a casa às cinco para comer',
    quem: c => bicho(c, 'gato', 'cachorro'),
    cena: (c, q) => { const o = c.r.mora[0]; return `Às cinco em ponto, ${q!.nome} ${q!.especie === 'gato' ? 'põe a pata no seu olho' : 'traz a tigela na boca e solta no chão'}. ${o ? `${o.p.nome} finge que está dormindo.` : 'Não há mais ninguém para levantar.'}`; },
    vagas: [
      ['Onde a comida espera', [
        p('funil', 'tubo', 'Funil', 'A comida desce sozinha', 5, 'Desceu tudo de uma vez. {q} jantou até sábado.', 'Um gargalo mais estreito'),
        p('tampa', 'tampa', 'Tigela com tampa', 'Abre na hora marcada', 9, '{q} aprendeu a abrir a tampa antes de você terminar de aparafusar.', 'Tampa que abre para cima'),
        p('esteirinha', 'roda', 'Prato giratório', 'Uma porção por vez', 13, '{q} subiu no prato e jantou andando de lado.', 'Uma casinha em volta do prato')]],
      ['Quem conta o tempo', [
        p('relogio', 'relogio', 'Relógio de corda', 'Não precisa de luz', 7, 'Você esqueceu de dar corda. {q} lembrou você às quatro.', 'Corda para oito dias'),
        p('areia', 'peso', 'Areia que escorre', 'Silencioso', 3, '{q} achou que a areia era outra coisa. Usou como tal.', 'Areia fechada num pote'),
        p('motor', 'motor', 'Motorzinho com hora', 'Acerta o minuto', 19, 'Faltou luz, e o relógio recomeçou da meia-noite. {q} jantou ao meio-dia.', 'Uma pilha de reserva', { luz: true, desde: 1965 })]],
      ['Como chama', [
        p('sino', 'sino', 'Sininho', 'Ensina a hora', 4, 'Agora {q} pede comida a qualquer sino. Inclusive o da porta.', 'Um som só dele'),
        p('nada', 'pano', 'Pano que abafa', 'Ninguém acorda', 2, 'A casa dormiu. {q} também, e o jantar secou.', 'Um furo para o cheiro sair'),
        p('voz', 'fone', 'A sua voz gravada', 'Chama pelo nome', 14, '{q} procurou você atrás do aparelho e depois dentro dele.', 'Gravar só o assobio', { luz: true, desde: 1970 })]]],
    briga: ['funil', 'sino', 'O funil entendeu o sino como ordem. Cada toque, uma tigela.'],
    carta: ['Um sítio usa o aparelho para as galinhas', 'Fazer o modelo de galinheiro', 'Sessenta galinhas aprenderam o horário em dois dias. {q} levou três semanas.']
  },
  {
    id: 'portinha', nome: 'Porta que conhece o dono', desde: 1900, peso: 2, prob: '{q} quer entrar. Depois quer sair',
    quem: c => (c.r.casa && c.r.posse === 'propria' ? bicho(c, 'cachorro', 'gato') : undefined),
    cena: (_c, q) => `${q!.nome} arranha a porta para sair. Você abre. ${q!.nome} olha a chuva, pensa e volta. São onze vezes por dia.`,
    vagas: [
      ['A portinha', [
        p('pano', 'pano', 'Cortina de lona', 'Leve e barata', 4, 'Entrou {q}, entrou o vento e entrou uma folha do tamanho de um prato.', 'Três tiras em vez de uma'),
        p('madeira', 'tampa', 'Tábua com dobradiça', 'Fecha direito', 8, 'Fechou tão bem que {q} ficou metade em cada lado, sem pressa de decidir.', 'Dobradiça mais mole'),
        p('gira', 'roda', 'Portinha giratória', 'Uma entrada, uma saída', 15, '{q} deu quatro voltas e saiu pelo mesmo lado.', 'Só gira para a frente')]],
      ['Como sabe quem é', [
        p('guizo', 'sino', 'Guizo na coleira', 'Você ouve e confere', 2, 'O gato do vizinho tem um guizo igual. Jantou aqui a semana toda.', 'Um guizo de som grave'),
        p('ima', 'ima', 'Ímã na coleira', 'Só abre para quem tem', 9, '{q} voltou para casa com duas colheres e um prego grudados no pescoço.', 'Ímã pequeno, com capa', { desde: 1945 }),
        p('chip', 'tela', 'Leitor de chip', 'Lê o registro do animal', 26, 'Leu tudo certo, em voz alta, às três da manhã.', 'Tirar o som', { desde: 2008, luz: true })]],
      ['Como fecha', [
        p('peso', 'peso', 'Contrapeso', 'Nunca falha', 5, 'O contrapeso é uma lata de tinta. Agora a varanda também é verde.', 'Um peso sem tampa'),
        p('mola', 'mola', 'Mola', 'Fecha depressa', 4, 'Fechou depressa demais. {q} perdeu uns pelos e a paciência.', 'Um calço de feltro', { perigo: true }),
        p('trinco', 'trava', 'Trinco noturno', 'À noite, ninguém passa', 6, 'Trancou com {q} do lado de fora. O bairro foi avisado, por uivos.', 'Trinco que só tranca com ele dentro')]]],
    briga: ['gira', 'mola', 'A mola deu corda na porta giratória. Durante um minuto, ninguém entrou nem saiu.'],
    carta: ['Uma creche quer a portinha para a saída do quintal', 'Fazer no tamanho de criança', 'As crianças inventaram uma fila para passar. Sem ninguém pedir.']
  },
  {
    id: 'chuva', nome: 'Teto de duas rodas', desde: 1915, prob: 'Chove, e você chega molhad{eu:o|a} em todo lugar',
    quando: c => c.r.veiculos.some(b => /^(bike|moto)/.test(b.modeloId) && !b.parado) && !c.r.veiculos.some(b => !/^(bike|moto|quadri|patinete)/.test(b.modeloId)),
    cena: c => { const m = c.r.veiculos.some(b => /^moto/.test(b.modeloId)); return `Você anda de ${m ? 'moto' : 'bicicleta'}. ${c.ocupacao ? `Chega ao trabalho (${c.ocupacao}) com a meia fazendo barulho.` : 'A meia faz barulho quando você anda.'} A capa protege o banco.`; },
    vagas: [
      ['O que cobre', [
        p('lona', 'pano', 'Lona encerada', 'Dobra e cabe na bolsa', 6, 'Na primeira rajada virou vela. Você fez a curva sem querer.', 'Dois rasgos para o vento passar', { perigo: true }),
        p('capota', 'tampa', 'Capota dura', 'Não balança', 17, 'Cobriu você e o poste. Raspou nos dois.', 'Capota mais estreita'),
        p('guarda', 'haste', 'Guarda-chuva preso no guidão', 'Você já tem um', 3, 'Virou do avesso na avenida. Um ônibus inteiro aplaudiu.', 'Duas varetas a mais')]],
      ['Como prende', [
        p('canos', 'haste', 'Canos parafusados', 'Firme', 9, 'Fez um assobio em mi bemol acima de vinte por hora.', 'Tampar a ponta dos canos'),
        p('correia', 'corda', 'Correias de couro', 'Tira e põe', 4, 'As correias esticaram na chuva. Era para usar na chuva.', 'Trocar por lona trançada'),
        p('ima', 'ima', 'Ímãs', 'Prende num segundo', 8, 'Prendeu num segundo e soltou no outro, em cima de um pedestre educado.', 'Um pino junto do ímã', { desde: 1950, perigo: true })]],
      ['O caprichoso', [
        p('calha', 'tubo', 'Calha', 'Leva a água para trás', 5, 'Levou a água para trás, onde vinha outra pessoa.', 'Uma saída para baixo'),
        p('visor', 'tela', 'Visor transparente', 'Dá para ver', 7, 'Embaçou no terceiro minuto. Você desceu e perguntou onde estava.', 'Dois furinhos para o ar'),
        p('luva', 'almofada', 'Luva presa no guidão', 'Mão seca', 4, 'A luva é tão boa que você quase não soltou a mão para descer.', 'Luva aberta atrás')]]],
    briga: ['capota', 'canos', 'Capota dura com cano firme: o conjunto andou reto, e a rua fez curva.'],
    carta: ['Quem vende na feira usa o teto em cima do carrinho', 'Fazer o modelo de feira', 'Numa manhã de chuva, só as bancas com o seu teto venderam.']
  },
  {
    id: 'giz', nome: 'Lousa sem pó', desde: 1900, ate: 2012, peso: 3, prob: 'O pó de giz da sala de aula',
    quando: c => ['educacao', 'idiomas', 'docencia_superior', 'ensino_tecnico'].includes(c.trilha ?? ''),
    cena: c => `Como ${c.ocupacao}, você fala, escreve, apaga e tosse. ${adultoEmCasa(c) ? `Em casa, ${adultoEmCasa(c)!.p.nome} já sabe quantas aulas você deu pela cor do cabelo.` : 'No fim do dia, o seu cabelo está dez anos mais velho.'}`,
    vagas: [
      ['O que apaga', [
        p('feltro', 'almofada', 'Feltro com bolso', 'O pó cai dentro', 4, 'O bolso encheu na segunda aula e abriu na terceira, em cima da chamada.', 'Bolso com botão'),
        p('esponja', 'esponja', 'Esponja num trilho', 'Apaga a lousa de uma vez', 11, 'Apagou a lousa e a conta que a turma ainda copiava.', 'Trilho em duas metades'),
        p('rolo', 'roda', 'Rolo de pano', 'Roda sem levantar pó', 8, 'O rolo escapou, atravessou a sala e foi devolvido pela última fila.', 'Uma alça no rolo')]],
      ['Para onde vai o pó', [
        p('calha', 'gaveta', 'Calha com gaveta', 'Fica na lousa', 5, 'A gaveta abriu quando passaram correndo no corredor. Nevou.', 'Fecho de pressão'),
        p('agua', 'tubo', 'Fio de água', 'O pó nem sobe', 7, 'A lousa ficou limpa, e o chão, um rinque.', 'Uma canaleta embaixo', { perigo: true }),
        p('vento', 'motor', 'Aspirador na borda', 'Some tudo', 22, 'Aspirou o pó, o giz e um bilhete que não era para você.', 'Uma tela na boca', { luz: true, desde: 1950 })]],
      ['O giz', [
        p('capa', 'tubo', 'Porta-giz', 'Mão limpa', 3, 'O giz entrou e não quis mais sair.', 'Um empurrador na ponta'),
        p('cera', 'haste', 'Giz com cera', 'Solta menos pó', 5, 'Não solta pó nem sai da lousa. A equação está lá até hoje.', 'Metade da cera'),
        p('cor', 'pano', 'Giz colorido em bastão', 'Aparece do fundo da sala', 4, 'O verde não aparece na lousa verde. A turma avisou com alegria.', 'Tirar o verde da caixa')]]],
    briga: ['esponja', 'agua', 'A esponja molhada fez lama de giz. A turma pediu para repetir a aula.'],
    carta: ['Uma costureira usa o porta-giz para marcar tecido', 'Fazer o modelo de costura', 'O giz de costura vendeu nas férias, quando a escola não compra.']
  },
  {
    id: 'bandeja', nome: 'Bandeja que não vira', desde: 1900, peso: 3, prob: 'A bandeja cheia e a porta da cozinha',
    quando: c => ['garcom', 'aux_cozinha', 'dono_lanchonete'].includes(c.ocupacaoId ?? ''),
    cena: c => `Como ${c.ocupacao}, você passa quarenta vezes por dia por uma porta que abre para o lado errado. Ontem foram nove copos.`,
    vagas: [
      ['O fundo', [
        p('borracha', 'almofada', 'Fundo de borracha', 'Nada escorrega', 6, 'Nada escorrega mesmo. O cliente puxou o copo e veio a bandeja.', 'Borracha só no meio'),
        p('furos', 'tampa', 'Buracos para os copos', 'Cada um no seu lugar', 8, 'O copo grande não entrou. O pequeno entrou até o chão.', 'Um anel em cada buraco'),
        p('ima', 'ima', 'Ímã no fundo', 'Segura os talheres', 11, 'A bandeja passou perto da pia e voltou com seis facas.', 'Ímã só de um lado', { desde: 1940 })]],
      ['O equilíbrio', [
        p('gancho', 'haste', 'Alça alta', 'Balança e volta', 7, 'Balança e volta. A sopa foi e não voltou.', 'Alça mais curta'),
        p('bolha', 'tubo', 'Bolha de nível', 'Você vê a inclinação', 4, 'Você olhou a bolha e não viu o degrau.', 'A bolha do lado de cá da bandeja', { perigo: true }),
        p('peso', 'peso', 'Peso por baixo', 'Fica em pé sozinha', 6, 'Ficou em pé sozinha. O seu braço, não.', 'Metade do peso')]],
      ['A mão', [
        p('luva', 'pano', 'Tira de couro', 'Prende na mão', 3, 'Prendeu na mão. Você cumprimentou a mesa seis com a bandeja.', 'Fecho que solta com o polegar'),
        p('campainha', 'sino', 'Guizo na borda', 'A cozinha ouve e abre a porta', 3, 'A cozinha ouviu e abriu a porta. Em cima de você.', 'Combinar: um toque, espera'),
        p('roda', 'roda', 'Rodinhas para a volta', 'Para levar a louça', 9, 'A bandeja foi embora pela rampa, com educação.', 'Freio nas rodinhas')]]],
    briga: ['gancho', 'peso', 'A alça e o peso viraram pêndulo. Serviu três mesas na ida e nenhuma na volta.'],
    carta: ['Um hospital usa a bandeja para levar remédio', 'Fazer o modelo de hospital', 'O hospital comprou trezentas e pediu sem o guizo.']
  },
  {
    id: 'banheiro', nome: 'Relógio do banheiro', desde: 1945, peso: 2, prob: 'A fila do banheiro de manhã',
    quem: c => { const l = c.r.mora.filter(m => m.idade >= 12); return c.r.mora.length >= 3 && c.r.quartos <= 3 ? (l.find(m => m.idade < 20) ?? l[0])?.p : undefined; },
    cena: (c, q) => `São ${c.r.mora.length + 1} pessoas e uma porta. ${q!.nome} entra às sete e canta até as sete e quarenta. ${outros(c, q).length ? `${outros(c, q)[0].p.nome} bate com o cotovelo, porque as mãos já estão com sabão.` : ''}`,
    vagas: [
      ['O que mede', [
        p('ampulheta', 'tubo', 'Ampulheta grande', 'Todo mundo vê', 5, '{q} aprendeu a virar a ampulheta com o pé.', 'Prender na parede', { nao: furar }),
        p('relogio', 'relogio', 'Relógio de cozinha', 'Toca no fim', 7, 'O vapor parou o relógio às sete e dez. {q} achou ótimo.', 'Capa contra o vapor'),
        p('agua', 'peso', 'Conta-água', 'Mede os litros, e não os minutos', 14, '{q} tomou o banho em três partes para zerar a conta.', 'Só zera à meia-noite')]],
      ['O que acontece no fim', [
        p('luz', 'luz', 'A luz pisca', 'Discreto', 6, '{q} gostou. Disse que parecia um baile.', 'Uma piscada só, comprida', { luz: true }),
        p('registro', 'trava', 'A água esfria', 'Convence qualquer um', 18, 'Esfriou na vez da pessoa errada. Foi a sua.', 'Avisar um minuto antes'),
        p('musica', 'fone', 'Toca uma marcha', 'A casa inteira sabe', 9, '{q} decorou a marcha e canta junto. Agora são cinquenta minutos.', 'Trocar por uma valsa triste', { luz: true })]],
      ['A fila do lado de fora', [
        p('fichas', 'chave', 'Fichas numeradas', 'Cada um na sua vez', 2, 'Abriram um comércio de fichas. A de número um vale uma sobremesa.', 'Ficha com nome'),
        p('quadro', 'tela', 'Quadro de horários', 'Combina na véspera', 3, 'Alguém apagou o quadro com a manga. Ninguém viu, todos sabem quem foi.', 'Escrever com tinta'),
        p('banco', 'almofada', 'Um banco no corredor', 'Esperar sentado', 5, 'O banco é tão bom que agora tem fila para o banco.', 'Um banco mais duro')]]],
    briga: ['relogio', 'musica', 'O relógio tocou, a marcha começou e o despertador da casa respondeu. Foi a manhã mais acordada do ano.'],
    carta: ['Um hotel pequeno pediu quatro aparelhos', 'Fazer o modelo de hotel', 'No hotel, ninguém reclama. Deixam bilhetes elogiando a valsa.']
  },
  {
    id: 'ronco', nome: 'Travesseiro que vira', desde: 1900, peso: 2, prob: '{q} ronca',
    quem: parceiro,
    cena: (c, q) => `${q!.nome} diz que não ronca. ${c.r.casa ? 'O cachorro da rua responde.' : `O vizinho de baixo mora ${c.r.andar > 1 ? `no ${c.r.andar - 1}º` : 'no andar de baixo'} e já deu bom-dia com olheiras.`} Você está acordad{eu:o|a} desde as duas.`,
    vagas: [
      ['O que vira a cabeça', [
        p('ar', 'fole', 'Travesseiro de ar', 'Enche de um lado', 12, 'Encheu até {q} ficar sentad{q:o|a}. Roncou sentad{q:o|a}.', 'Uma válvula menor'),
        p('rampa', 'haste', 'Tábua que inclina', 'Simples', 6, '{q} escorregou devagar, com o lençol, e continuou dormindo no tapete.', 'Uma borda na tábua', { perigo: true }),
        p('bola', 'peso', 'Bola costurada no pijama', 'Dormir de costas incomoda', 2, 'A bola incomodou você.', 'Mudar a bola de lado')]],
      ['Quem escuta o ronco', [
        p('corda', 'corda', 'Uma cordinha na sua mão', 'Você ouve e puxa', 1, 'Você sonhou que pescava. {q} girou a noite toda.', 'Um nó que cansa de ser puxado'),
        p('membrana', 'fone', 'Uma pele de tambor', 'Vibra com o som', 8, 'Passou um caminhão. {q} virou três vezes.', 'Uma pele mais frouxa'),
        p('micro', 'tela', 'Microfone', 'Sabe o que é ronco', 21, 'O aparelho aprendeu direitinho: quem ronca às quatro da manhã é você.', 'Não avisar isso em voz alta', { luz: true, desde: 1985 })]],
      ['O carinho', [
        p('lento', 'mola', 'Vira bem devagar', 'Ninguém acorda', 5, 'Virou tão devagar que amanheceu antes.', 'O dobro da pressa'),
        p('cheiro', 'pano', 'Saquinho de ervas', 'Ajuda a respirar', 2, 'O quarto agora cheira a sopa. Vocês acordaram com fome.', 'Trocar as ervas'),
        p('muro', 'almofada', 'Rolinho no meio da cama', 'Cada um no seu lado', 3, 'O rolinho ficou com o melhor lugar da cama.', 'Um rolinho mais fino')]]],
    briga: ['ar', 'micro', 'O microfone ouviu o ar enchendo e achou que era ronco. Encheu mais.'],
    carta: ['Quem quebrou a perna usa o travesseiro para virar de lado sem pedir ajuda', 'Conversar com uma enfermeira e fazer um modelo para isso', 'A enfermeira mudou duas medidas. O hospital da cidade ficou com seis.']
  },
  {
    id: 'pote', nome: 'Terceira mão', desde: 1900, peso: 3, prob: 'Você mora sozinh{eu:o|a}, e o pote não abre',
    quando: c => c.r.so,
    cena: c => `${c.r.bichos[0] ? `${c.r.bichos[0].nome} assiste, sem ajudar.` : 'Não há quem segure do outro lado.'} O pote de conserva venceu você e um pano de prato. Falta uma mão nesta casa.`,
    vagas: [
      ['O que segura', [
        p('garra', 'braco', 'Garra de madeira', 'Prende qualquer tampa', 7, 'Prendeu a tampa, a toalha e a ponta da sua manga.', 'Forrar a garra de couro'),
        p('cinta', 'corda', 'Cinta que aperta', 'Serve em vidro e em lata', 4, 'Apertou tanto que o rótulo saiu inteiro. O pote continuou fechado.', 'Uma cinta de borracha'),
        p('cone', 'tampa', 'Cone na parede', 'Encaixa e gira', 9, 'A tampa abriu. O cone também, com um pedaço da parede.', 'Três parafusos em vez de um', { nao: furar })]],
      ['De onde vem a força', [
        p('alavanca', 'alavanca', 'Alavanca comprida', 'Você, multiplicad{eu:o|a}', 5, 'Abriu num estalo. O pepino foi parar no lustre.', 'Um batente na alavanca'),
        p('pedal', 'pedal', 'Pedal', 'A perna é mais forte', 8, 'O pedal fechou o pote ainda mais. Foi um trabalho excelente ao contrário.', 'Inverter a corrente'),
        p('motor', 'motor', 'Motorzinho', 'Aperta um botão', 20, 'Abriu o pote e seguiu abrindo. A tampa ainda roda embaixo do armário.', 'Parar quando solta', { luz: true, desde: 1950 })]],
      ['O que mais ela faz', [
        p('ziper', 'corda', 'Gancho para fechar a roupa nas costas', 'Você sai sem pedir ajuda', 3, 'O gancho fechou a roupa na cortina. Você saiu com a cortina.', 'Um gancho mais curto'),
        p('creme', 'esponja', 'Esponja de cabo longo', 'Alcança o meio das costas', 3, 'Alcança tudo menos o ponto que coça.', 'Cabo com curva'),
        p('lampada', 'haste', 'Vareta para trocar lâmpada', 'Sem subir na cadeira', 6, 'Tirou a lâmpada queimada e, na volta, a boa.', 'Um copinho na ponta', { luz: true })]]],
    briga: ['cinta', 'motor', 'O motor enrolou a cinta, a cinta enrolou o motor. O pote assistiu.'],
    carta: ['Quem perdeu o movimento de uma mão usa a sua todos os dias', 'Fazer uma versão melhor para uma mão só', 'Você passou uma tarde olhando a pessoa cozinhar. Mudou onze coisas.']
  },
  {
    id: 'cama', nome: 'Pé quente', desde: 1900, prob: 'A cama gelada do inverno',
    quando: c => c.frio,
    cena: c => { const q = parceiro(c), b = c.r.mora.find(m => m.crianca); return q ? `${q.nome} encosta o pé gelado em você e diz que é carinho.` : b ? `${b.p.nome} pede para dormir na sua cama. Diz que é saudade. É frio.` : 'Você deita de meia, de gorro e de casaco. A cama continua ganhando.'; },
    vagas: [
      ['O que guarda o calor', [
        p('tijolo', 'gaveta', 'Tijolo aquecido', 'Fica quente a noite inteira', 2, 'Quente a noite inteira. A unha do dedão também sabe disso.', 'Uma capa de lã grossa', { perigo: true }),
        p('garrafa', 'tubo', 'Garrafa de água', 'Macia', 6, 'A rolha saiu às duas. Você sonhou com o mar.', 'Tampa de rosca'),
        p('fio', 'corda', 'Fio elétrico no cobertor', 'Esquenta sozinho', 21, 'Esquentou só o lado esquerdo. O direito fez greve.', 'Um fio em zigue-zague', { luz: true, desde: 1930, perigo: true })]],
      ['Como espalha', [
        p('trilho', 'roda', 'Rodinhas nos pés da cama', 'Passeia por baixo da coberta', 9, 'Passeou até o chão e continuou pelo corredor.', 'Um cordão para puxar de volta'),
        p('tubo', 'fole', 'Túnel de pano', 'O ar quente sobe até o ombro', 5, 'O ar quente saiu pelo pescoço. O pé seguiu esperando.', 'Fechar em cima'),
        p('areia', 'almofada', 'Saquinhos de areia', 'Um em cada canto', 3, 'Um saquinho furou. Agora é praia, e continua frio.', 'Costura dupla')]],
      ['O cuidado', [
        p('termo', 'relogio', 'Desliga na hora', 'Você dorme em paz', 8, 'Desligou na hora em que você deitou.', 'Contar a partir do travesseiro'),
        p('la', 'pano', 'Forro de lã', 'Não queima', 4, 'Coça. A noite inteira, coça.', 'Lã por fora, algodão por dentro'),
        p('aviso', 'luz', 'Luzinha de ligado', 'Ninguém esquece', 4, 'A luzinha ilumina o quarto inteiro. Ninguém esquece e ninguém dorme.', 'Um pingo de tinta na luz', { luz: true })]]],
    briga: ['garrafa', 'trilho', 'A garrafa em cima das rodinhas passou a noite indo e vindo. Fazia ondas.'],
    carta: ['Uma granja usa o seu aparelho para os pintinhos', 'Fazer o modelo da granja', 'Os pintinhos aprovaram. São duzentos por aparelho, e nenhum rouba a coberta.']
  }
];
export const invento71 = (id: string): Invento71 | undefined => INVENTOS_71.find(x => x.id === id);
