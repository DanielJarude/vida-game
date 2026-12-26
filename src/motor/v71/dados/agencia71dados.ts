/**
 * VIDA 71 · A AGÊNCIA DE DETETIVES: os casos do ano, os casos grandes (quatro capítulos, de quatro a oito anos), as manias
 * da equipe. O que cada pessoa sabe fazer conta em três medidas: rua, papel e conversa.
 *
 * Marcas (`v70/dados/molde70`): {x} é quem contratou, {f} é a testemunha do caso grande, {m} é quem da equipe foi, {q} é a
 * pessoa da sua vida; {x:o|a} concorda.
 */
import type { Pessoa, Vida } from '../../tipos';
import type { Retrato71 } from '../retrato71';

export type Hab71 = [rua: number, papel: number, conversa: number];
export interface CtxAg71 {
  v: Vida; r: Retrato71; ano: number;
  amigo?: Pessoa; vizinho: boolean; escola?: Pessoa; bicho?: Pessoa; amor?: Pessoa; idoso?: Pessoa; campo: boolean; negocio: boolean;
}
export interface CasoAno71 {
  id: string; t: string; s: string; pede: Hab71; noite?: true; bom: string; ruim: string; desde?: number; ate?: number;
  /** Nasce da sua vida: de quem é, e quando cabe. Paga menos, e o laço responde. */
  quem?: (c: CtxAg71) => Pessoa | undefined; quando?: (c: CtxAg71) => boolean; peso?: number;
}
const k = (id: string, t: string, s: string, pede: Hab71, bom: string, ruim: string, x: Partial<CasoAno71> = {}): CasoAno71 => ({ id, t, s, pede, bom, ruim, ...x });

export const CASOS_DO_ANO71: readonly CasoAno71[] = [
  k('caminhao', 'O caminhão que some na serra', 'Toda quinta ele perde duas horas entre dois postos.', [3, 0, 1], 'O motorista parava para ver a mãe. A transportadora mudou a rota dele.', 'Ninguém aguentou a tocaia. O caminhão some até hoje.', { desde: 1950 }),
  k('escrituras', 'Duas escrituras, um terreno', 'Dois donos com papel, carimbo e razão.', [0, 3, 0], 'Um dos carimbos era de um cartório que ainda não existia.', 'Os dois donos começaram a construir no mesmo dia.'),
  k('joias', 'A feira de joias', 'Quatro noites de olho em um só anel.', [3, 0, 1], 'O anel foi parar no bolso do perito, por distração. Dele.', 'O anel sumiu na terceira noite, na hora do lanche.', { noite: true }),
  k('gerente', 'O gerente bom demais', 'Currículo perfeito. A empresa desconfiou.', [0, 1, 2], 'Tudo verdade, menos a idade: ele tinha vergonha de ser mais velho.', 'Contrataram sem resposta. Ele é ótimo, e ninguém sabe por que mentiu.'),
  k('piano', 'A herança sem dono', 'Uma professora deixou a casa para "o menino do piano".', [0, 3, 2], 'O menino tem 63 anos e afina pianos. Chorou no corredor.', 'O prazo venceu, e a casa foi para o município.'),
  k('gato804', 'O gato do 804', 'Ele come em três apartamentos. De quem é?', [1, 0, 2], 'Guarda compartilhada, com a assinatura das três donas.', 'O gato mudou para o 312 durante a investigação.', { desde: 1960 }),
  k('estoque', 'O estoque que encolhe', 'Some uma caixa por noite, com o portão fechado.', [2, 2, 0], 'A caixa nunca tinha chegado: o fornecedor cobrava por ela.', 'Sumiu a caixa em que {m} estava sentado, fingindo ler.', { noite: true }),
  k('receita', 'A receita copiada', 'O bolo da confeitaria apareceu na concorrente.', [0, 0, 3], 'As duas aprenderam com a mesma tia. Hoje dividem a barraca da feira.', 'Acusaram a ajudante. Ela saiu e levou a receita na cabeça.'),
  k('turma', 'A turma de vinte anos atrás', 'Trinta colegas, onze endereços.', [0, 2, 2], 'Acharam vinte e nove. O trigésimo era o porteiro do salão da festa.', 'A festa teve doze pessoas e muito salgadinho.'),
  k('galpao', 'O galpão que pegou fogo', 'A seguradora quer saber antes de pagar.', [2, 2, 0], 'Era a fiação mesmo. O dono recebeu e mandou uma geladeira de presente.', 'A seguradora devolveu o relatório e chamou outra agência.', { desde: 1945 }),
  k('bilhetes', 'Bilhetes na portaria', 'Uma síndica recebe um por semana, em letra de forma.', [2, 0, 3], 'Era o vizinho do som alto. Pediu desculpa, por bilhete.', 'Os bilhetes pararam sozinhos. A síndica trocou de prédio.', { desde: 1960 }),
  k('contador', 'O contador em férias', 'Vinte anos sem folga. De repente, um mês de praia.', [0, 3, 0], 'As contas estavam certas. Ele tinha ganhado uma rifa.', 'Ninguém entendeu as planilhas. Ele voltou bronzeado.'),
  k('testemunha', 'A testemunha que se mudou', 'O advogado tem doze dias para encontrá-la.', [3, 0, 2], 'Estava numa cidade de praia, vendendo milho. Aceitou depor.', '{m} chegou um dia depois da mudança.'),
  k('fiscal', 'O fiscal de mentira', 'Ele multa padaria e aceita pão como pagamento.', [1, 0, 3], '{m} ficou no balcão, de avental. O homem levou seis sonhos e a polícia.', 'Ele multou o carro da agência.'),
  k('telhado', 'A obra parada', 'O condomínio pagou o telhado e recebeu uma lona.', [1, 3, 0], 'Três condomínios, a mesma lona, o mesmo recibo. O dinheiro voltou.', 'Choveu antes do relatório.', { desde: 1955 }),
  k('violinos', 'A viagem dos violinos', 'Onze caixas saem do porto. Chegam dez.', [3, 1, 0], 'O décimo primeiro estava com o vigia, que aprendia a tocar.', 'Chegaram nove.', { noite: true }),
  k('medalha', 'A medalha no penhor', 'Um veterano quer de volta a medalha que vendeu em 1950.', [2, 2, 1], 'Estava na lapela de um ator, no teatro da cidade. Ele devolveu no palco.', 'A trilha acabou numa loja que virou estacionamento.', { desde: 1965, ate: 2005 }),
  k('coral', 'A voz do coral', 'Alguém desafina de propósito toda quarta.', [0, 0, 3], 'Era o tenor. Queria sair e não tinha coragem de avisar.', 'O coral trocou o maestro. Continua desafinado.'),
  k('relogio', 'O relógio da praça', 'Atrasa onze minutos toda segunda.', [2, 1, 1], 'O relojoeiro dava onze minutos a mais ao ônibus da filha.', 'A prefeitura trocou o relógio. Agora adianta.'),
  k('cartas', 'Cinquenta cartas sem selo', 'Achadas atrás de um armário de correio, com trinta anos de atraso.', [1, 2, 2], 'Quarenta e uma foram entregues. Houve dois casamentos e uma mudança.', 'As cartas voltaram para trás do armário.', { ate: 2010 }),
  k('perfil', 'O namorado sem rosto', 'Uma cliente manda mensagem há um ano para alguém que nunca aparece.', [0, 1, 3], 'Era tímido mesmo, e gago. A cliente foi até lá. Estão bem.', 'O perfil sumiu na véspera do encontro.', { desde: 2005 }),
  k('entregas', 'O prato que chega frio', 'As entregas de um bairro inteiro dão uma volta de quarenta minutos.', [3, 0, 1], 'O caminho passava pela casa da avó do entregador. A dona do restaurante contratou a avó.', 'O relatório chegou frio.', { desde: 2012 }),
  k('leilao', 'O leilão de gado', 'O mesmo boi foi vendido três vezes.', [1, 3, 0], 'Eram trigêmeos. O dono não tinha contado a ninguém, por orgulho.', 'O boi foi vendido pela quarta vez.', { quando: c => c.campo || !c.vizinho, peso: 1.4 }),
  k('luto', 'O velório errado', 'Trezentas pessoas choraram por alguém que ninguém ali conhecia.', [1, 1, 3], 'O jornal trocou uma letra do sobrenome. Os dois velórios se juntaram no café.', 'Ficou por isso mesmo. A coroa continua sem endereço.', { ate: 2015 }),
  k('fantasma', 'Passos no sótão', 'A família ouve alguém andar às três da manhã.', [3, 0, 1], 'Era um gambá com um sapato na boca. O sapato era do bisavô.', '{m} ouviu os passos e desceu mais depressa do que subiu.', { noite: true }),
  k('patente', 'A ideia do porão', 'Uma inventora diz que copiaram o aparelho dela.', [0, 3, 1], 'O desenho tinha data, e o ladrão tinha primo no escritório.', 'Os dois desenhos eram iguais, e o dela não tinha data.', { desde: 1930 }),
  k('banda', 'O tambor da banda', 'A banda da cidade desfila domingo, e o bumbo sumiu.', [2, 0, 2], 'Estava no quintal do maestro rival, servindo de mesa de dominó.', 'A banda desfilou com uma panela. Ninguém notou, e isso doeu mais.'),
  k('muro', 'O muro que andou', 'Dois vizinhos, um palmo de terra e trinta anos de silêncio.', [1, 3, 0], 'A escritura dava razão aos dois. O muro virou um banco.', 'O muro andou mais um palmo durante a investigação.'),
  k('livro_bib', 'O livro devolvido', 'Voltou à biblioteca com quarenta anos de atraso e uma carta de amor dentro.', [0, 2, 2], '{m} achou os dois. Moravam a três ruas um do outro, viúvos.', 'A biblioteca cobrou a multa da pessoa errada.'),
  k('padrinho', 'O padrinho desaparecido', 'O casamento é sábado, e ele está com as alianças.', [3, 0, 2], 'Dormia num ônibus, três cidades depois. Chegou de pijama, com as alianças.', 'Casaram com anel de cortina. O padrinho apareceu na lua de mel.'),
  k('perfume', 'A essência número nove', 'Uma perfumaria perdeu o caderno de fórmulas.', [1, 2, 1], 'O caderno calçava uma estante. A estante caiu, mas a fórmula voltou.', 'O perfume mudou. Dizem que melhorou, e a dona não perdoa.'),
  k('carteiro', 'O endereço que não existe', 'Toda semana chega encomenda para o número 0.', [2, 2, 0], 'Era uma casa nos fundos de outra, com uma senhora muito organizada.', 'As encomendas pararam. {m} ficou com um par de galochas.'),
  k('coroinha', 'O sino das quatro', 'Alguém toca o sino da igreja de madrugada.', [3, 0, 1], 'Era uma coruja com o ninho na corda. O padre comprou outra corda e deixou a coruja.', 'Tocou de novo, com {m} dormindo embaixo.', { noite: true }),
  k('seguro_vida', 'O morto que joga bocha', 'A família recebeu o seguro. Ele foi visto na praça.', [2, 2, 1], 'Era o gêmeo, que ninguém tinha mencionado porque estavam brigados.', 'A seguradora processou o gêmeo, que não sabia de nada.'),
  k('retrato', 'Quem é ela?', 'Um senhor achou, na própria carteira, a foto de uma desconhecida.', [0, 1, 3], 'A foto veio com a carteira, que era de segunda mão. Ela ainda mora na cidade e riu muito.', 'O senhor pôs a foto num porta-retrato e inventou um nome.'),
  k('farmacia', 'A balança da feira', 'Um quilo, naquela feira, tem oitocentos gramas.', [2, 1, 1], 'Só uma balança mentia: a do fiscal. Trocaram a balança e o fiscal.', 'Os feirantes descobriram {m} pelo jeito de comprar uma cebola só.'),
  k('discos', 'O disco que ninguém gravou', 'Um cantor recebe parabéns por uma música que não é dele.', [1, 1, 3], 'Um cantor de outra cidade tinha o mesmo nome e mais voz. Fizeram uma dupla.', 'O cantor aprendeu a música e parou de atender o telefone.', { desde: 1950 }),
  k('camera', 'A câmera da garagem', 'Ela apaga sozinha das duas às três.', [2, 2, 0], 'O vigia a desligava para o carregador de um patinete. O patinete era do síndico.', 'As câmeras passaram a apagar também das três às quatro.', { desde: 1995 }),
  k('senha', 'A herança com senha', 'O avô guardou as fotos da família num computador trancado.', [0, 2, 3], 'A senha era o nome do cachorro de 1950, com a data de uma pescaria.', 'Sobrou uma tentativa. A família prefere não gastar.', { desde: 1998 }),
  k('orquidea', 'A orquídea premiada', 'Sumiu do vaso na véspera do concurso.', [2, 0, 2], 'A rival a tinha salvado do sol, por amor à flor. Dividiram o prêmio.', 'A flor reapareceu no concurso do ano seguinte, com outro nome.'),
  // Os que nascem da sua vida.
  k('amigo_loja', '{q} acha que o sócio some com o troco', '{q} pediu segredo e pediu desconto.', [1, 2, 1], 'O sócio errava a conta desde a escola. {q} comprou uma calculadora para ele.', '{q} acusou o sócio num almoço. Agora almoça em silêncio.', { quem: c => c.amigo, peso: 2 }),
  k('predio', 'Quem esvazia o extintor?', 'É no prédio onde você mora. A síndica sabe a sua profissão.', [2, 0, 2], 'Era o zelador, que limpava a churrasqueira com ele. A síndica deixou de cobrar uma multa sua.', 'Viram você no corredor de lanterna. Agora desconfiam de você.', { quando: c => c.vizinho, desde: 1960, peso: 2 }),
  k('escola', 'O troféu da escola de {q}', 'Sumiu na véspera da gincana. {q} jurou que não foi.', [1, 0, 3], 'A diretora tinha levado para polir. {q} contou a história do seu jeito, com perseguição.', 'O troféu apareceu no ano seguinte. {q} ainda ouve piada.', { quem: c => c.escola, peso: 2 }),
  k('pet', 'O sumiço na rua de {q}', 'Três cães do quarteirão sumiram no mesmo mês. {q} anda agitado.', [3, 0, 2], 'Uma senhora os levava para passear e perdia a hora. {q} foi com você e achou os três.', 'Os cães voltaram sozinhos, gordos. Ninguém sabe onde estavam.', { quem: c => c.bicho, peso: 2 }),
  k('trabalho_amor', 'A carta anônima no trabalho de {q}', '{q} trouxe o envelope para casa e pôs embaixo do seu prato.', [0, 2, 2], 'A letra era de uma colega que queria férias em janeiro. {q} riu até a sobremesa.', '{q} mudou de mesa no trabalho. O envelope ainda está na gaveta de vocês.', { quem: c => (c.amor?.ocupacao ? c.amor : undefined), peso: 2 }),
  k('golpe_idoso', 'O vendedor que visitou {q}', '{q} assinou três colchões na porta. Os amigos do bairro também.', [1, 2, 2], 'O contrato não valia. O dinheiro de nove pessoas voltou, e {q} virou celebridade na praça.', 'O vendedor mudou de cidade. Ficaram os colchões.', { quem: c => c.idoso, peso: 2 }),
  k('negocio', 'O seu próprio balcão', 'O caixa do seu negócio não fecha há dois meses.', [1, 2, 0], 'Era a máquina, que somava duas vezes o troco. Você se mandou a conta e se deu desconto.', 'Você desconfiou de todo mundo por nada. Foram semanas compridas no balcão.', { quando: c => c.negocio, peso: 2 })
];
export const casoAno71 = (id: string): CasoAno71 | undefined => CASOS_DO_ANO71.find(c => c.id === id);

/* ------------------------------------------------------------------ as manias da equipe */

export interface Mania71 { id: string; txt: string; efeito?: 'noite' | 'fala' | 'briga' | 'firme' | 'junta' }
export const MANIAS71: readonly Mania71[] = [
  { id: 'noite', txt: 'Não trabalha de noite: tem criança pequena em casa.', efeito: 'noite' },
  { id: 'cedo', txt: 'Dorme às oito. Não conte com ninguém ali depois do jantar.', efeito: 'noite' },
  { id: 'fala', txt: 'Conta tudo nos jantares, "sem nomes".', efeito: 'fala' },
  { id: 'radio', txt: 'Discute por causa do rádio do carro.', efeito: 'briga' },
  { id: 'razao', txt: 'Precisa ter razão, mesmo quando tem.', efeito: 'briga' },
  { id: 'firme', txt: 'Aguenta três dias de tocaia com uma garrafa de café.', efeito: 'firme' },
  { id: 'marmita', txt: 'Leva marmita para todo mundo.', efeito: 'junta' },
  { id: 'apelido', txt: 'Põe apelido nos suspeitos e nos clientes. Às vezes troca.', efeito: 'junta' },
  { id: 'mapa', txt: 'Desenha o mapa de todo lugar em que entra.' },
  { id: 'casaco', txt: 'Usa o mesmo casaco em qualquer estação.' }
];

/* ------------------------------------------------------------------ os casos grandes */

export type Carta71 = [titulo: string, texto: string, tipo?: 'fraco' | 'mau'];
export interface OpCap71 { r: string; custo?: number; prova?: true; rep?: number; conf?: number; t: string; c: Carta71 }
export interface Cap71 { t: string; s: string; pede: Hab71; fecha: string; ops: OpCap71[] }
export interface Fim71 { r: string; bom: [texto: string, rep: number, paga: number]; mau?: [texto: string, rep: number, paga: number]; diz: string; dizMau?: string; vendido?: true }
export interface Grande71 { id: string; nome: string; desde: number; ate?: number; abre: string; idade: number; testemunha: number; caps: Cap71[]; abertura: Carta71[]; fim: Fim71[] }

export const GRANDES71: readonly Grande71[] = [
  {
    id: 'ponte', nome: 'A ponte do Rio Manso', desde: 1955, idade: 66, testemunha: 58,
    abre: 'Há quinze anos, a ponte caiu numa terça, às cinco da manhã, sem ninguém em cima. Culparam {x}, mestre de obras. {x} quer o nome de volta e bateu na sua porta com uma caixa de notas.',
    abertura: [['A ponte do Rio Manso', 'Caiu sem ninguém em cima. Quem dormia embaixo saiu com vida.'], ['{x}, de capacete na foto', 'Perdeu a firma e o sono, e nunca deixou de dizer que o cimento era bom.']],
    caps: [
      { t: 'O cimento', s: 'A perícia disse que economizaram no cimento. A caixa tem quinhentas notas.', pede: [0, 5, 1], fecha: 'As notas provam que o cimento comprado era o certo. Um vizinho guardou um pedaço da ponte na garagem.', ops: [
        { r: 'Pagar um laudo, sem contar a ninguém', custo: 9000, prova: true, t: 'O concreto tem metade do cimento das notas. Alguém trocou os sacos no canteiro.', c: ['Laudo do concreto', 'Metade do cimento das notas. A troca foi no canteiro.'] },
        { r: 'Levar as notas ao jornal', rep: 8, t: 'Meia página de domingo. Na segunda, um advogado ligou só para perguntar o endereço da agência.', c: ['Matéria no jornal', 'A cidade voltou a falar da ponte. A construtora também.', 'fraco'] }] },
      { t: 'A folha que falta', s: 'O processo vai da folha 211 para a 213.', pede: [0, 4, 3], fecha: 'A folha 212 era a vistoria da obra, uma semana antes da queda. {f} trabalhava naquele cartório e calou esse tempo todo.', ops: [
        { r: 'Ouvir {f} sem pressa, de porta fechada', conf: 4, prova: true, t: '{f} viu a folha e lembra da assinatura. Calou por medo de perder o emprego. Hoje, assina embaixo.', c: ['O que {f} viu', 'A assinatura do fiscal na folha 212. No outro dia, a folha não estava lá.'] },
        { r: 'Procurar no arquivo público, sem envolver {f}', t: 'Saiu uma cópia apagada. Dá para ler metade do nome do fiscal.', c: ['Cópia apagada', 'Metade de um nome, com boa vontade.', 'fraco'] }] },
      { t: 'O fiscal da obra', s: 'Quem assinou a vistoria sumiu do mapa. Dizem que vende barcos.', pede: [5, 0, 3], fecha: 'Ele abriu a porta tremendo. "Eu assinei sem ver. Ligaram no mesmo dia." Tem dois netos na escola e quer falar.', ops: [
        { r: 'Levar um advogado e proteger a família dele', custo: 14000, prova: true, t: 'Foram quatro horas de depoimento. No fim, ele mandou um recado a {x}.', c: ['Depoimento assinado', 'A ordem de trocar o cimento veio do escritório da construtora.'] },
        { r: 'Anotar tudo de memória, na volta', t: 'No carro, cada um lembrava de uma frase. O fiscal mudou de endereço na semana seguinte.', c: ['Anotações do carro', 'Quatro versões da mesma conversa.', 'fraco'] }] },
      { t: 'A porta certa', s: 'Você sabe quem mandou trocar o cimento. Falta decidir quem vai ouvir.', pede: [1, 3, 4], fecha: '{x} veio de camisa passada. Disse que aceita o que você decidir.', ops: [] }],
    fim: [
      { r: 'Entregar tudo à Justiça', diz: 'demora, e as provas aguentam', dizMau: 'as provas são poucas; pode ser arquivado', bom: ['A condenação de {x} foi anulada. {x} pediu cópia da decisão e plastificou. Na agência, a cortiça ficou como estava: ninguém teve coragem de tirar os alfinetes.', 25, 60], mau: ['Arquivado por falta de provas, em uma folha e meia. {x} agradeceu e perguntou quanto devia. Você disse que nada.', -4, 0] },
      { r: 'Dar tudo ao jornal', diz: '{x} limpa o nome na rua; na Justiça, não', dizMau: 'a construtora vai processar a agência', bom: ['Primeira página. O dono da padaria pediu desculpa a {x} na frente da fila. No papel, tudo continua igual.', 18, 25], mau: ['A construtora processou a agência e ganhou. Vai ser pago em trinta e seis vezes.', -14, -45] },
      { r: 'Aceitar o dinheiro da construtora', vendido: true, diz: 'o caixa resolve o ano; a pasta fecha para sempre', bom: ['O dinheiro caiu numa sexta. {x} soube por outra pessoa. Na segunda, a sala estava muito quieta.', -10, 110] }]
  },
  {
    id: 'quadro', nome: 'O quadro do salão nobre', desde: 1920, idade: 70, testemunha: 44,
    abre: '{x}, que limpa o salão da prefeitura há quarenta anos, jura que o quadro grande não é o mesmo. "O cachorro olhava para a porta", disse. "Agora ele olha para mim."',
    abertura: [['O quadro do salão', 'Três metros, uma batalha, um cachorro no canto.'], ['O que {x} lembra', 'O cachorro olhava para a porta.']],
    caps: [
      { t: 'O cachorro', s: 'Falta uma foto antiga em que o cachorro apareça.', pede: [1, 4, 1], fecha: 'Num casamento de vinte anos atrás, atrás da noiva, o cachorro olha para a porta.', ops: [
        { r: 'Chamar uma restauradora, de noite', custo: 11000, prova: true, t: 'A tinta azul da cópia não existia na época do original. A restauradora ficou de pé diante do quadro, com pena.', c: ['O azul errado', 'Uma tinta mais nova que o pintor.'] },
        { r: 'Mostrar a foto ao prefeito', rep: 6, t: 'Ele olhou a foto, olhou o quadro e mandou apagar a luz do salão.', c: ['O prefeito sabe', 'A sala agora vive trancada.', 'fraco'] }] },
      { t: 'A oficina de molduras', s: 'O quadro saiu uma vez do prédio, para trocar a moldura.', pede: [4, 2, 2], fecha: 'O moldureiro morreu. {f}, que era aprendiz, lembra de duas telas iguais secando lado a lado.', ops: [
        { r: 'Pedir a {f} que desenhe o que viu', prova: true, conf: 3, t: '{f} desenhou a oficina inteira, com a janela, as duas telas e o homem de chapéu que veio buscar.', c: ['O desenho de {f}', 'Duas telas, um homem de chapéu e uma data no calendário da parede.'] },
        { r: 'Comprar as fichas velhas da oficina', custo: 4000, t: 'As fichas têm goteira e um nome pela metade.', c: ['Fichas molhadas', 'Termina em "eira". Meia cidade termina em "eira".', 'fraco'] }] },
      { t: 'O colecionador', s: 'Uma casa com muro alto, visitas às quintas e uma sala que ninguém vê.', pede: [4, 0, 4], fecha: '{m} entrou como ajudante de garçom. Na sala fechada, o cachorro olha para a porta.', ops: [
        { r: 'Achar o recibo da compra', custo: 8000, prova: true, t: 'O recibo estava no seguro da casa: comprado de um vereador, no mês da moldura.', c: ['O recibo', 'Vendido por quem devia guardar.'] },
        { r: 'Convencer a cozinheira a contar', t: 'Ela contou tudo e, no dia seguinte, descontou tudo. Tem medo de perder o quarto.', c: ['A cozinheira', 'Falou e desfalou.', 'fraco'] }] },
      { t: 'A inauguração', s: 'A prefeitura vai reabrir o salão com festa e discurso.', pede: [2, 2, 4], fecha: '{x} separou a roupa boa. Quer estar lá quando olharem para o cachorro.', ops: [] }],
    fim: [
      { r: 'Entregar as provas e pedir o quadro de volta', diz: 'o original volta para a parede', dizMau: 'com o que há, o colecionador nega', bom: ['O original voltou num caminhão de mudança. {x} foi a primeira pessoa a entrar no salão. O cachorro olhava para a porta.', 24, 55], mau: ['O colecionador mostrou um laudo dele. A prefeitura preferiu não ter um quadro falso a ter um escândalo.', -5, 0] },
      { r: 'Mostrar a foto no meio do discurso', diz: 'a cidade inteira fica sabendo de uma vez', dizMau: 'pode virar só um vexame', bom: ['O discurso parou na segunda frase. No dia seguinte, uma caixa grande apareceu na porta da prefeitura, sem remetente.', 20, 25], mau: ['Acharam que era brincadeira. A banda tocou por cima.', -9, 0] },
      { r: 'Deixar o colecionador comprar o silêncio', vendido: true, diz: 'entra dinheiro; a cópia fica na parede', bom: ['A cópia ganhou uma luz nova. {x} passou a limpar o salão de costas para ela.', -10, 95] }]
  },
  {
    id: 'rua', nome: 'A rua que tinha dono', desde: 1940, idade: 61, testemunha: 52,
    abre: 'Quarenta famílias receberam a mesma carta: a rua em que moram foi vendida, com as casas em cima. {x} juntou o que tinha numa lata de biscoito e veio como porta-voz.',
    abertura: [['A carta', 'Quarenta cópias, o mesmo erro de português.'], ['A lata de {x}', 'Recibos, uma foto da rua de terra e um carnê sem fim.']],
    caps: [
      { t: 'Os recibos', s: 'Cada família pagou o terreno a alguém. A quem?', pede: [1, 4, 3], fecha: 'Os quarenta pagaram ao mesmo escritório, e o escritório nunca registrou nenhuma compra.', ops: [
        { r: 'Reunir as quarenta famílias e copiar tudo', conf: 3, prova: true, t: 'A reunião foi na rua, com mesa, café e uma copiadora emprestada. Faltou papel, sobrou bolo.', c: ['Quarenta carnês', 'Pagos até o fim. Todos.'] },
        { r: 'Ir direto ao escritório cobrar', rep: 3, t: 'Eles pediram desculpa e, naquela noite, trocaram a fechadura do arquivo.', c: ['Fechadura nova', 'Agora eles sabem que alguém sabe.', 'mau'] }] },
      { t: 'O mapa', s: 'Existem dois mapas do bairro. Só um tem a rua.', pede: [2, 5, 0], fecha: 'O mapa sem a rua foi desenhado depois do outro, com uma data anterior.', ops: [
        { r: 'Pagar um agrimensor', custo: 10000, prova: true, t: 'O marco de pedra estava embaixo da jabuticabeira de {x}. A medida bate com o mapa que tem a rua.', c: ['O marco de pedra', 'Embaixo da jabuticabeira, no lugar certo.'] },
        { r: 'Publicar os dois mapas', rep: 7, t: 'Uma semana de conversa no rádio. O escritório disse que mapa todo mundo tem.', c: ['Dois mapas no jornal', 'Lado a lado. A cidade escolheu o que tem a rua.', 'fraco'] }] },
      { t: 'Quem assinou', s: 'A venda tem a assinatura de {f}, que nunca vendeu nada na vida.', pede: [4, 1, 3], fecha: '{f} assinou um papel em branco há anos, para conseguir uma vaga de zelador.', ops: [
        { r: 'Levar {f} a depor, com advogado', custo: 12000, prova: true, t: '{f} contou a história inteira e perguntou se as quarenta famílias iam querer conversar. Quiseram.', c: ['O depoimento de {f}', 'Uma folha em branco, um emprego e um arrependimento.'] },
        { r: 'Guardar só a folha com a assinatura', t: 'A folha está com você. {f} pediu para não aparecer.', c: ['A folha', 'Sem quem a explique, é só uma folha.', 'fraco'] }] },
      { t: 'O dia do despejo', s: 'A data foi marcada. As quarenta famílias estão na calçada, de cadeira.', pede: [3, 3, 3], fecha: '{x} trouxe a lata de biscoito, agora vazia. "Está tudo com vocês."', ops: [] }],
    fim: [
      { r: 'Apresentar tudo ao juiz, de manhã cedo', diz: 'a venda pode ser anulada', dizMau: 'as provas não chegam; o prazo só estica', bom: ['A venda foi anulada às onze e vinte. A rua fechou para uma festa que ninguém organizou. Ela agora tem placa, e a placa tem o nome certo.', 26, 45], mau: ['O juiz deu mais um ano às famílias. {x} disse que um ano é um ano.', 2, 10] },
      { r: 'Negociar: as famílias ficam, o escritório não é processado', diz: 'todo mundo fica; ninguém responde', dizMau: 'sem provas, eles cobram para as famílias ficarem', bom: ['Quarenta escrituras, assinadas numa tarde. O escritório mudou de nome e de cidade. Metade da rua achou pouco.', 14, 40], mau: ['As famílias ficaram, com um carnê novo. {x} não comentou.', -3, 15] },
      { r: 'Aceitar trabalhar para o escritório', vendido: true, diz: 'o contrato é gordo; você deixa a rua', bom: ['Pagaram adiantado. {x} ouviu na porta, de pé, e pediu a lata de volta.', -14, 100] }]
  },
  {
    id: 'cometas', nome: 'O último jogo dos Cometas', desde: 1950, idade: 59, testemunha: 63,
    abre: 'Há trinta anos, um time pequeno ia ser campeão e perdeu por um pênalti para fora. Muito para fora. {x} bateu o pênalti e nunca mais entrou num estádio. Quer saber quem espalhou que foi comprado.',
    abertura: [['A foto do pênalti', 'A bola já está no telhado da arquibancada.'], ['{x}, camisa 10', 'Mudou de rua para não passar na frente do campo.']],
    caps: [
      { t: 'O boato', s: 'Todo mundo ouviu de alguém. Alguém falou primeiro.', pede: [1, 1, 5], fecha: 'Todos os caminhos dão no bar do Ponto Final, na véspera do jogo.', ops: [
        { r: 'Escrever quem contou a quem, nome por nome', prova: true, t: 'Sessenta e quatro nomes, uma seta em cada um. A primeira seta sai do tesoureiro do próprio clube.', c: ['A árvore do boato', 'Sessenta e quatro nomes. Começa no tesoureiro.'] },
        { r: 'Perguntar no rádio, ao vivo', rep: 7, t: 'Ligaram cento e dez pessoas. Todas tinham certeza, e nenhuma concordava.', c: ['Cento e dez certezas', 'Nenhuma igual à outra.', 'fraco'] }] },
      { t: 'O livro do clube', s: 'A sede pegou goteira, e o livro-caixa foi parar num sítio.', pede: [2, 5, 0], fecha: 'No mês do jogo, entrou um depósito sem nome, e a sede ganhou telhado novo.', ops: [
        { r: 'Seguir o depósito até o banco', custo: 9000, prova: true, t: 'O dinheiro veio de um apostador. Foi pago ao clube, e não a {x}.', c: ['O depósito', 'De um apostador para o tesoureiro.'] },
        { r: 'Fotografar o livro e devolver', t: 'A foto ficou escura. O livro voltou para a goteira.', c: ['Página escura', 'Dá para ler "telhado".', 'fraco'] }] },
      { t: 'O goleiro', s: '{f}, do outro time, sabia para que lado {x} batia. Alguém contou.', pede: [4, 0, 4], fecha: '{f} mora longe, cria abelhas e guardou o bilhete por trinta anos.', ops: [
        { r: 'Ir até lá com {x}', custo: 5000, conf: 3, prova: true, t: 'Os dois ficaram quietos na varanda por meia hora. {f} entregou o bilhete e um pote de mel.', c: ['O bilhete', '"Direita, no alto." A letra é do tesoureiro.'] },
        { r: 'Pedir o bilhete pelo correio', t: 'Chegou um envelope grudento. A letra borrou.', c: ['Bilhete com mel', 'Não dá para jurar de quem é a letra.', 'fraco'] }] },
      { t: 'O campo', s: 'O estádio vai virar mercado. Há um último jogo marcado.', pede: [2, 1, 5], fecha: '{x} comprou chuteiras. Disse que são para o neto.', ops: [] }],
    fim: [
      { r: 'Ler as provas no intervalo do último jogo', diz: '{x} volta ao campo pela porta da frente', dizMau: 'a arquibancada pode não acreditar', bom: ['O estádio inteiro ficou de pé. Puseram a bola na marca do pênalti. {x} bateu no meio do gol, e {f} pulou para o lado errado, de propósito.', 24, 40], mau: ['Leram, e metade vaiou. {x} saiu pela lateral, com as chuteiras na sacola.', -5, 0] },
      { r: 'Contar só a {x}, em particular', diz: '{x} sabe a verdade; a cidade, não', dizMau: 'com pouca prova, é só mais uma versão', bom: ['{x} leu tudo duas vezes, dobrou e pôs no bolso da camisa. No domingo, passou na frente do campo.', 10, 35], mau: ['{x} agradeceu a versão. Disse que já tem várias.', -2, 10] },
      { r: 'Vender a história ao tesoureiro, que hoje é deputado', vendido: true, diz: 'o caixa enche; o boato fica', bom: ['Ele pagou sem piscar. No comício seguinte, contou a história do pênalti, e todo mundo riu.', -14, 105] }]
  }
];
export const grande71 = (id: string): Grande71 | undefined => GRANDES71.find(g => g.id === id);

/** A pressão no meio do caso grande: a mesma ligação sem nome, e cada casa responde de um jeito. */
export interface Pressao71 { r: string; t: string; quando: (c: CtxAg71) => Pessoa | boolean | undefined; e: number; laco?: number; custo?: number }
export const PRESSOES71: readonly Pressao71[] = [
  { r: 'Mudar o caminho da escola de {q}', t: '{q} adorou o caminho novo: passa por uma loja de doces.', quando: c => c.escola, e: 2, laco: 2 },
  { r: 'Levar {q} para passar o mês com um parente', t: '{q} foi reclamando e voltou com três quilos a mais e uma receita.', quando: c => c.idoso, e: 0, laco: 1, custo: 1500 },
  { r: 'Contar tudo a {q}, na mesa da cozinha', t: '{q} ouviu até o fim, tirou o telefone da tomada e perguntou o que tinha para o jantar.', quando: c => c.amor, e: -3, laco: 4 },
  { r: 'Avisar a portaria e trocar a fechadura', t: 'O porteiro levou tão a sério que barrou a pizza.', quando: c => c.vizinho, e: 0, custo: 600 },
  { r: 'Pôr {q} para dormir na sala', t: '{q} assumiu o cargo e rosnou para a geladeira a noite toda.', quando: c => (c.bicho?.especie === 'cachorro' ? c.bicho : undefined), e: -2, laco: 3 },
  { r: 'Passar umas noites na casa de {q}', t: '{q} abriu o sofá e não fez pergunta. No terceiro dia, fez.', quando: c => (c.r.so ? c.amigo : undefined), e: -2, laco: 3 },
  { r: 'Trocar o número do telefone e seguir', t: 'Durante um mês, ligaram só para o dono antigo do número.', quando: () => true, e: 4 }
];
