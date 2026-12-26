/**
 * VIDA 71 · os carros que chegam à oficina. Cada um tem quatro suspeitos e dois defeitos possíveis (o da vez sai do
 * sorteio); as provas gastam horas e dizem coisas diferentes conforme o defeito. {c} é o cliente, {m} quem manda na
 * oficina, {p} o aprendiz. Fatos e fontes: `docs/notas/FONTES-71-posses.md`.
 */
import type { Pessoa } from '../../tipos';
import type { FormaVeiculo } from '../../dados/bens';
import type { Caso71x, Ctx71, Op71 } from '../oficinaBase71';

export type RumoCarro71 = 'geral' | 'eletronica' | 'cambio' | 'pesados' | 'antigos';
/** nome, horas, o que mostra com o defeito 0, o que mostra com o defeito 1 */
export type Prova71 = [string, number, string, string];
/** o que fazer, o efeito (d: quanto aguenta), o que o cliente vê */
export interface Carro71 {
  id: string; desde?: number; ate?: number; rumo?: RumoCarro71; /** Só chega para quem escolheu o rumo. */ so?: true;
  t: string; quem: [number, number, ('feminino' | 'masculino')?]; oficio: string; forma: FormaVeiculo; cor: string; chega: string; fala: string;
  sus: [string, string, string, string]; provas: [Prova71, Prova71, Prova71, Prova71];
  pecas: [Op71[], Op71[]];
  entrega: { t: string; q?: (c: Ctx71) => Pessoa | undefined; ops: Op71[] };
  volta: { t: string; ops: Op71[] };
  /** O que aconteceu quando o conserto não aguentou. */
  quebrou: string;
}
const caso = (c: Ctx71) => c.dono;
const longe = (c: Ctx71, i: number) => c.anos >= i;

export const RUMOS_CARRO71: Record<RumoCarro71, { nome: string; oque: string; desde?: number }> = {
  geral: { nome: 'Clínica geral', oque: 'Chega de tudo um pouco. Uma hora a mais em qualquer carro comum.' },
  eletronica: { nome: 'Eletrônica e injeção', oque: 'Chegam módulos, sensores e chaves. Uma hora a mais neles.', desde: 1992 },
  cambio: { nome: 'Câmbio e embreagem', oque: 'Chegam os trancos e os arranhões que as outras oficinas devolvem. Uma hora a mais neles.', desde: 1930 },
  pesados: { nome: 'Motor a diesel', oque: 'Chegam caminhão, van e trator, com o dono parado e com pressa. Uma hora a mais neles.', desde: 1950 },
  antigos: { nome: 'Carros antigos', oque: 'Chegam relíquias e os seus donos, que ficam olhando. Uma hora a mais neles.', desde: 1965 }
};

export const CARROS71: Carro71[] = [
  { id: 'ferve', desde: 1929, t: 'O carro que ferve na subida', quem: [38, 60], oficio: 'vende queijo de porta em porta', forma: 'seda', cor: '#7d9aa8',
    chega: '{c} sobe a serra três vezes por semana. Agora para no meio dela, abre o capô e espera, com o porta-malas cheio de queijo.', fala: 'No plano ele é um santo. Na subida, vira chaleira.',
    sus: ['Bomba d’água', 'Válvula termostática travada', 'Junta do cabeçote', 'Radiador entupido'],
    provas: [
      ['Deixar esquentar e sentir as mangueiras', 1, 'A de cima queima a mão. A de baixo continua fria: a água não passa.', 'As duas esquentam juntas. A água passa.'],
      ['Olhar o óleo na vareta', 1, 'Óleo limpo, cor de mel.', 'O óleo está claro e grosso, cor de café com leite.'],
      ['Medir a compressão dos cilindros', 2, 'Os quatro iguais. O motor está inteiro.', 'Dois cilindros vizinhos estão bem abaixo dos outros.'],
      ['Tirar o radiador e passar água', 3, 'A água atravessa sem esforço, e a bomba gira sem folga.', 'A água atravessa sem esforço, mas o reservatório solta bolhas com o motor ligado.']],
    pecas: [[
      ['Válvula nova, com a tampa e a junta', { k: 0.12, d: 94 }, 'Você testou a peça numa panela de água quente antes de montar. Ela abriu na hora certa.'],
      ['Válvula nova na carcaça velha', { k: 0.18, d: 62 }, 'Coube. A carcaça tem um arranhão que você lixou e benzeu.'],
      ['Tirar a válvula e rodar sem', { k: 0.05, n: -1, d: 28 }, 'Não ferve mais. Também não esquenta: no frio, vai beber o dobro.']], [
      ['Retificar o cabeçote e trocar a junta', { k: 0.4, d: 92, e: 3 }, 'Foram dois dias com o motor aberto. Fechou no torque, na ordem do manual.'],
      ['Trocar só a junta', { k: 0.28, d: 52 }, 'A régua mostrou um fio de luz entre as peças. Você apertou bem.'],
      ['Pôr um líquido que veda', { k: 0.08, n: -2, d: 12 }, 'Parou de borbulhar. O frasco promete dez anos, em letra bem pequena.']]],
    entrega: { t: '{c} não tem o dinheiro todo. Oferece metade agora e a outra metade em queijo, um por semana.', ops: [
      ['Aceitar os queijos', { k: -0.06, n: 3, f: 4 }, 'Toda quinta chega um queijo. A oficina passou a ter pão também.'],
      ['Dividir em três vezes', { n: 1 }, '{c} pagou as três no dia. Na última, trouxe um queijo mesmo assim.'],
      ['Segurar o carro até pagar', { k: 0.05, n: -2 }, 'Pagou em quatro dias. Os queijos foram para outra freguesia.']] },
    volta: { t: '{c} subiu a serra inteira sem parar e agora quer mais: pergunta se o carro aguenta puxar uma carretinha com o dobro de queijo.', ops: [
      ['Instalar o engate e um radiador maior', { k: 0.3, n: 2 }, 'Subiu com a carretinha, devagar e sem ferver.'],
      ['Dizer que esse carro não foi feito para isso', { n: 2, f: 1 }, '{c} comprou uma caminhonete usada. Trouxe para você ver antes de pagar.'],
      ['Pôr o engate e não comentar o resto', { k: 0.22, n: -3 }, 'Na segunda viagem, a embreagem foi embora no pé da serra.']] },
    quebrou: 'Ferveu de novo, na mesma curva. {c} já conhece o dono do bar de lá pelo nome.' },

  { id: 'pedal', desde: 1946, t: 'O pedal que vai até o chão', quem: [62, 78], oficio: 'busca os netos na escola', forma: 'compacto', cor: '#b9c4a4',
    chega: '{c} pisa no freio duas vezes: na primeira o pedal some, na segunda ele volta. Descobriu isso no portão da escola.', fala: 'Eu bombeio, dá certo. Mas não quero bombear com as crianças dentro.',
    sus: ['Cilindro-mestre gasto por dentro', 'Vazamento numa roda', 'Ar no sistema', 'Lona e pastilha no fim'],
    provas: [
      ['Segurar o pedal pisado por um minuto', 1, 'Desce devagar, sozinho, sem parar.', 'Desce devagar, sozinho, sem parar.'],
      ['Olhar o reservatório do fluido', 1, 'Cheio, até a marca. O fluido não está saindo do sistema.', 'Abaixo do mínimo. O fluido foi para algum lugar.'],
      ['Tirar as quatro rodas', 3, 'Tudo seco, com bastante lona.', 'Atrás da roda direita, um filete brilhante escorre pelo prato.'],
      ['Sangrar o freio e testar de novo', 2, 'Saiu fluido limpo, sem bolha. O pedal continua descendo.', 'Saiu fluido sem bolha. O pedal continua descendo, e agora há um pingo no chão.']],
    pecas: [[
      ['Cilindro-mestre novo e fluido novo', { k: 0.15, d: 95 }, 'O pedal parou lá no alto e ficou.'],
      ['Trocar só as borrachas de dentro', { k: 0.22, d: 55 }, 'Ficou bom. A parede do cilindro tem um risco que a sua unha sente.'],
      ['Completar o fluido e ensinar a bombear', { k: 0.04, n: -3, d: 8 }, '{c} agradeceu. Você não dormiu bem.']], [
      ['Cilindros novos nas duas rodas de trás', { k: 0.2, d: 94 }, 'Trocou os dois: quando um cansa, o outro está chegando lá.'],
      ['Trocar só o que vaza', { k: 0.22, d: 60 }, 'O da direita está novo. O da esquerda olhou para você.'],
      ['Isolar a roda e deixar três freando', { k: 0.05, n: -4, d: 6 }, 'O carro freia puxando para um lado. {c} acha que é a rua.']]],
    entrega: { t: 'Com o carro no alto, você viu os pneus: lisos. {c} só trouxe dinheiro para o freio.', ops: [
      ['Mostrar o pneu e pôr dois usados bons, a preço de custo', { k: -0.05, n: 3 }, '{c} passou o dedo no pneu velho e ficou em silêncio. Depois, pediu uma nota para mostrar em casa.'],
      ['Avisar e anotar na nota', { n: 1 }, 'A nota foi para a geladeira. Um mês depois, o filho veio trocar os quatro.'],
      ['Não falar nada', { n: -2, e: 3 }, 'Choveu na semana seguinte. Você ficou olhando a rua.']] },
    volta: { t: 'A escola descobriu quem arrumou o freio de {c}. A diretora quer que você olhe a van dos alunos, de graça, "pelas crianças".', ops: [
      ['Fazer de graça, num sábado', { n: 4, e: 3, f: 3 }, 'Vinte e duas crianças fizeram desenhos do seu macacão. Num deles, você tem capa.'],
      ['Fazer a preço de custo', { n: 2 }, 'A diretora regateou até o parafuso, mas pagou.'],
      ['Olhar de graça e cobrar o conserto', { k: 0.18, n: 1 }, 'Achou dois rolamentos ruins. Ninguém discutiu o preço de um rolamento de van escolar.']] },
    quebrou: 'O pedal foi ao chão outra vez, por sorte dentro da garagem. A parede ganhou um para-choque.' },

  { id: 'segunda', desde: 1965, t: 'Só não pega na segunda-feira', quem: [29, 45], oficio: 'dá aula na sexta à noite', forma: 'hatch', cor: '#c46a5a',
    chega: 'De terça a sexta, o carro de {c} liga na primeira. Toda segunda, nem um clique. {c} já pensou em mudar de emprego por causa disso.', fala: 'Ele tem alguma coisa contra segunda-feira. Eu entendo, mas preciso trabalhar.',
    sus: ['Bateria velha', 'Alternador que não carrega', 'Uma luz que fica acesa', 'Motor de partida'],
    provas: [
      ['Carregar a bateria e pôr carga nela', 2, 'Segurou bem. A bateria está boa.', 'Segurou bem. A bateria está boa.'],
      ['Medir a carga com o motor ligado', 1, 'O ponteiro nem mexe: a bateria trabalha sozinha.', 'O ponteiro sobe. Está carregando.'],
      ['Medir a corrente com tudo desligado', 1, 'Zero. Com o carro parado, nada consome.', 'Alguma coisa bebe corrente com o carro trancado.'],
      ['Deixar anoitecer e andar em volta', 2, 'Tudo apagado. Só você e o cachorro da oficina.', 'Há um fio de luz saindo pela fresta do porta-malas.']],
    pecas: [[
      ['Alternador recondicionado, com garantia', { k: 0.25, d: 88 }, 'Com seis meses de garantia no papel. {c} sorriu para o papel.'],
      ['Trocar só as escovas', { k: 0.2, d: 58 }, 'Voltou a carregar. O rolamento canta baixinho, quase afinado.'],
      ['Vender uma bateria nova', { k: 0.25, n: -3, d: 10 }, 'Pegou na segunda, na outra segunda e parou na terceira.']], [
      ['Trocar o interruptor da tampa', { k: 0.06, n: 2, d: 95 }, 'Uma peça do tamanho de uma moeda. {c} riu por um minuto inteiro.'],
      ['Entortar a chapinha até apagar', { k: 0.05, d: 50 }, 'Apagou. Funciona enquanto ninguém puser uma mala grande.'],
      ['Tirar a lâmpada', { k: 0.03, d: 72 }, 'Resolvido no escuro. {c} agora procura as coisas pelo tato.']]],
    entrega: { t: '{c} pergunta, meio sem jeito, se o carro ficava parado só no fim de semana ou se "alguém" andava usando.', ops: [
      ['Mostrar o defeito e explicar', { n: 2 }, 'Você acendeu, apagou, mediu na frente. {c} foi embora mais leve do que chegou.'],
      ['Dizer que oficina não responde essa pergunta', { f: 2 }, '{c} riu, pagou e ligou para alguém ainda na calçada.'],
      ['Fazer mistério', { f: 3, n: -2 }, 'Virou assunto da família por três domingos. O cunhado não achou graça.']] },
    volta: { t: '{c} contou a história da segunda-feira para a turma. Dezoito alunos querem ver, ao vivo, como se descobre um defeito.', ops: [
      ['Dar a aula na oficina, com o carro no alto', { n: 3, e: 2, f: 4 }, 'Dois saíram com graxa no nariz, e um perguntou como se faz para trabalhar com isso.'],
      ['Ir até a escola com uma caixa de peças', { n: 2, f: 3 }, 'Ninguém dormiu, o que {c} chamou de recorde.'],
      ['Mandar um cartaz explicando', { n: 1 }, 'O cartaz está no corredor, entre o extintor e a tabela periódica.']] },
    quebrou: 'Na segunda-feira, silêncio. {c} mandou uma foto do volante, sem legenda.' },

  { id: 'patina', desde: 1910, t: 'O motor grita e o carro não anda', quem: [24, 40], oficio: 'faz mudanças com o próprio carro', forma: 'picape', cor: '#5f7d8c',
    chega: '{c} acelera, o motor berra, e a picape sobe a rua no ritmo de uma procissão. Atrás dela, uma geladeira amarrada.', fala: 'Antes eu passava os ônibus. Hoje as bicicletas me dão tchau.',
    sus: ['Disco da embreagem no fim', 'Óleo caindo no disco', 'Cabo sem folga', 'Motor sem força'],
    provas: [
      ['Puxar o freio e soltar a embreagem em terceira', 1, 'O motor devia morrer. Continuou girando: a força se perde no meio do caminho.', 'O motor devia morrer. Continuou girando: a força se perde no meio do caminho.'],
      ['Medir a folga do pedal', 1, 'Dois dedos, como manda o livro.', 'Dois dedos, como manda o livro.'],
      ['Olhar por baixo, com lanterna', 1, 'Tudo seco. Há um pó cinza em volta do respiro.', 'Há uma gota escura pendurada bem entre o motor e o câmbio.'],
      ['Baixar o câmbio e ver o disco', 4, 'O disco está nos rebites, fino como biscoito.', 'O disco está grosso, novo e brilhando de óleo.']],
    pecas: [[
      ['Conjunto novo: disco, platô e rolamento', { k: 0.2, d: 95 }, 'Baixar o câmbio dá o mesmo trabalho para trocar um ou três. Você trocou os três.'],
      ['Só o disco', { k: 0.25, d: 55 }, 'Voltou a andar. O rolamento velho faz um chiado que só você ouve.'],
      ['Forrar o disco velho', { k: 0.28, d: 35 }, 'O forro ficou caprichado. A rua de {c} continua sendo uma ladeira.']], [
      ['Trocar o retentor e o disco', { k: 0.22, d: 94 }, 'Uma argola de borracha, barata e escondida, fazia tudo isso.'],
      ['Trocar o retentor e lavar o disco', { k: 0.24, d: 50 }, 'Lavou três vezes. O cheiro de queimado saiu quase todo.'],
      ['Pôr um disco novo e não falar do óleo', { k: 0.32, n: -3, d: 14 }, 'Andou lindamente por quarenta dias.']]],
    entrega: { t: '{c} tem uma mudança às cinco da tarde. É a casa inteira de um casal, já toda na calçada.', ops: [
      ['Ficar no almoço e entregar às quatro', { k: 0.08, e: 5, n: 3 }, 'O sofá chegou antes da chuva. Você almoçou às seis.'],
      ['Emprestar a caminhonete da oficina', { n: 3, e: 2 }, 'Voltou lavada e com um abajur esquecido no banco.', caso],
      ['Prometer para amanhã, com teste na ladeira', { n: -1, d: 4 }, 'A mudança dormiu na calçada, com o casal sentado no sofá. Tiraram uma foto.']] },
    volta: { t: '{c} cresceu: comprou a segunda picape e quer que você cuide das duas, com preço fechado por mês.', ops: [
      ['Fechar por mês, com revisão marcada', { k: 0.35, n: 1 }, 'As duas entram na primeira terça do mês. Uma delas se chama Geladeira.'],
      ['Cobrar por serviço, com prioridade', { k: 0.15, n: 2 }, '{c} achou justo e pendurou o seu telefone nos dois painéis.'],
      ['Recusar: contrato vira obrigação', { e: -3 }, '{c} fechou com outra oficina. De vez em quando, passa só para reclamar dela.']] },
    quebrou: 'Patinou outra vez, no meio da ladeira, com um piano em cima. O piano não caiu, mas tocou.' },

  { id: 'geme', desde: 1919, t: 'O gemido que muda com a velocidade', quem: [30, 52], oficio: 'canta em casamento', forma: 'seda', cor: '#8a6d9b',
    chega: '{c} tem ouvido absoluto e um carro que geme em lá menor. A oitenta, sobe para si. {c} trouxe as notas anotadas.', fala: 'Eu não durmo. Ele desafina na curva.',
    sus: ['Rolamento da roda', 'Pneu gasto em ondas', 'Pastilha encostando', 'Escapamento solto'],
    provas: [
      ['Dar uma volta com {c} cantando a nota', 1, 'O som cresce quando o carro joga o peso para a direita, na curva.', 'O som é igual nas curvas. No asfalto liso, muda.'],
      ['Levantar e girar as rodas com a mão', 2, 'A dianteira esquerda gira áspera, como moedor de pimenta.', 'As quatro giram macias, em silêncio.'],
      ['Passar a mão na banda dos pneus', 1, 'Lisa nos dois sentidos.', 'De um lado para o outro, a borracha sobe e desce em degraus.'],
      ['Balançar o escapamento frio', 1, 'Firme.', 'Firme.']],
    pecas: [[
      ['Rolamento novo, colocado na prensa', { k: 0.2, d: 95 }, 'Silêncio. {c} cantou mesmo assim, de alegria.'],
      ['Rolamento sem marca, na metade do preço', { k: 0.3, d: 45 }, 'Calou. Você anotou a quilometragem, por precaução.'],
      ['Encher de graxa e apertar', { k: 0.06, n: -2, d: 15 }, 'Agora geme em sol, que {c} disse preferir por enquanto.']], [
      ['Alinhar e trocar os dois pneus', { k: 0.18, d: 94 }, 'O carro andou reto e calado. {c} estranhou e ligou o rádio.'],
      ['Alinhar e passar os pneus para trás', { k: 0.12, d: 62 }, 'O gemido foi para o banco de trás, onde ninguém canta.'],
      ['Trocar o rolamento, por garantia', { k: 0.28, n: -3, d: 10 }, 'O rolamento era bom. O gemido também continuou.']]],
    entrega: { t: '{c} quer pagar cantando no seu próximo aniversário. É um cachê bem maior que o conserto.', ops: [
      ['Aceitar a troca', { k: -0.12, f: 7 }, 'No dia, a rua inteira apareceu na janela. Até quem devia dinheiro à oficina.'],
      ['Preferir em dinheiro', { k: 0.04 }, '{c} pagou e assobiou a música do rádio, no tom certo.'],
      ['Pedir um anúncio cantado', { n: 3, f: 2 }, 'São onze segundos. A cidade não consegue parar de cantar.']] },
    volta: { t: '{c} trouxe a banda. São cinco músicos, uma van velha e um barulho que cada um ouve numa nota.', ops: [
      ['Ouvir todos e achar o barulho', { k: 0.24, n: 2, e: 2 }, 'Era um pandeiro solto debaixo do banco. Cobrou a hora, com desconto de vergonha.'],
      ['Mandar um só dirigir e quatro calarem', { k: 0.2, n: 1, f: 3 }, 'O baterista foi o que mais sofreu.'],
      ['Trocar o que for mais provável', { k: 0.3, n: -2 }, 'O barulho segue em turnê.']] },
    quebrou: 'O gemido voltou, uma oitava acima. {c} gravou para você ouvir. Duas vezes.' },

  { id: 'toque', desde: 1938, t: 'Alguma coisa bate lá embaixo', quem: [33, 58], oficio: 'entrega pão às cinco da manhã', forma: 'hatch', cor: '#d3a24c',
    chega: 'Em cada buraco, um "toc". {c} entrega em noventa casas e contou: são duzentos e doze buracos até a última.', fala: 'Três oficinas já trocaram três peças. O toc ficou.',
    sus: ['Bucha da suspensão', 'Amortecedor estourado', 'Coxim do motor', 'Uma coisa solta no carro'],
    provas: [
      ['Balançar o carro pelo canto', 1, 'Ele desce e para. Os amortecedores seguram.', 'Ele desce e para. Os amortecedores seguram.'],
      ['Fazer alavanca nas buchas, por baixo', 2, 'Uma delas abre a boca: a borracha está rasgada até o meio.', 'Todas firmes. Uma ainda está com a etiqueta da última oficina.'],
      ['Acelerar parado e ver o motor mexer', 1, 'O motor mal se mexe.', 'O motor mal se mexe.'],
      ['Esvaziar o carro e passar no mesmo buraco', 2, 'Toc. Vazio, bate igual.', 'Nada. Vazio, o carro não faz um pio.']],
    pecas: [[
      ['Trocar as buchas dos dois lados', { k: 0.2, d: 94 }, 'Duzentos e doze buracos depois, {c} ligou só para dizer que não ouviu nada.'],
      ['Trocar a rasgada', { k: 0.18, d: 58 }, 'O toc sumiu do lado direito. O esquerdo ainda está pensando.'],
      ['Encher a bucha de cola de borracha', { k: 0.06, n: -1, d: 20 }, 'Ficou preto e bonito, com cheiro de sapataria.']], [
      ['Achar a coisa e não cobrar a peça que não existe', { k: 0.05, n: 4, d: 96 }, 'Era uma chave de roda da segunda oficina, presa atrás do estepe. Você devolveu lá, pessoalmente.'],
      ['Cobrar as horas do diagnóstico', { k: 0.14, n: 1, d: 96 }, '{c} pagou sem piscar: três peças trocadas saíram bem mais caro.'],
      ['Trocar as buchas mesmo assim', { k: 0.24, n: -4, d: 90 }, '{c} achou a chave de roda dois dias depois e veio mostrar. Não disse nada.']]],
    entrega: { t: '{c} sai às quatro da manhã e pede para pegar o carro nessa hora. A oficina abre às oito.', ops: [
      ['Vir às quatro', { n: 3, e: 4 }, 'Ganhou um saco de pão quente. Às oito, já tinha comido metade.'],
      ['Deixar a chave com o vigia', { n: 1 }, 'O vigia ganhou o pão.'],
      ['Só às oito', { n: -2 }, 'Noventa casas tomaram café com bolacha.']] },
    volta: { t: '{c} abriu uma padaria com porta para a rua e quer pendurar uma placa: "este carro é cuidado por" e o seu nome.', ops: [
      ['Aceitar e pagar metade da placa', { k: -0.08, n: 4 }, 'Já veio cliente pedindo revisão e meia dúzia de sonhos.'],
      ['Aceitar em troca de pão', { n: 2, f: 3 }, 'O acordo não tem prazo. A balança da farmácia notou.'],
      ['Agradecer e recusar', { e: -2 }, '{c} pôs a placa mesmo assim, sem o sobrenome.']] },
    quebrou: 'O toc voltou no buraco número um, em frente à oficina. {c} deu ré e passou de novo, para você ouvir.' },

  { id: 'morre', desde: 1918, ate: 1992, t: 'Anda meia hora e morre', quem: [40, 66], oficio: 'visita doente no interior', forma: 'seda', cor: '#4d5a63',
    chega: '{c} atende em casa, por estrada de terra. O carro anda meia hora, morre, descansa vinte minutos e volta como se nada fosse.', fala: 'Já almocei em três fazendas por causa dele. Na última, repeti.',
    sus: ['Condensador da ignição', 'Gasolina fervendo na linha', 'Bomba de gasolina fraca', 'Carburador sujo'],
    provas: [
      ['Rodar até morrer e olhar a faísca', 2, 'Nenhuma faísca. Esfriou, e ela voltou azul.', 'Faísca forte e azul, com o motor morto.'],
      ['Seguir o cano da gasolina com a mão', 1, 'Passa longe do que esquenta.', 'Passa encostado no escapamento. Alguém trocou o cano e achou esse caminho mais curto.'],
      ['Medir a vazão da bomba', 1, 'Encheu o copo no tempo certo.', 'Encheu o copo no tempo certo.'],
      ['Desmontar o carburador', 3, 'Limpo. Dava para tomar café nele.', 'Limpo, mas seco: com o motor quente, não chegou gasolina.']],
    pecas: [[
      ['Condensador e platinado novos', { k: 0.12, d: 92 }, 'Uma hora de estrada, e nada. {c} almoçou em casa.'],
      ['Só o condensador', { k: 0.1, d: 70 }, 'Funcionou. O platinado está escuro nas pontas.'],
      ['Um condensador tirado de outro carro', { k: 0.12, d: 32 }, 'Era a mesma marca e quase a mesma idade.']], [
      ['Refazer o cano longe do calor', { k: 0.18, d: 95 }, 'O cano novo dá uma volta educada e chega frio.'],
      ['Enrolar o cano com pano grosso e arame', { k: 0.08, d: 45 }, 'Ficou com cara de múmia. Funciona, por enquanto.'],
      ['Prender o cano dois dedos para o lado', { k: 0.06, d: 52 }, 'Dois dedos, um arame e fé.']]],
    entrega: { t: 'Na hora de pagar, {c} recebe um chamado: uma criança com febre, a quarenta quilômetros.', ops: [
      ['Deixar ir e acertar depois', { n: 3 }, 'Voltou no sábado, pagou e contou que a febre baixou.'],
      ['Ir junto, para testar o carro', { n: 3, f: 4, e: 2 }, 'O carro não morreu. Você segurou a lanterna na consulta.'],
      ['Fazer a conta primeiro', { k: 0.04, n: -2 }, 'Foram oito minutos de conta. {c} contou os oito.']] },
    volta: { t: '{c} vai se aposentar e quer deixar o carro para quem assumir a região: uma pessoa de vinte e cinco anos que nunca viu uma estrada de terra.', ops: [
      ['Ensinar a pessoa a trocar o básico', { n: 2, f: 4 }, 'Aprendeu a trocar correia, vela e pneu. A parte da lama ficou por conta da lama.'],
      ['Fazer uma revisão completa', { k: 0.3, n: 1 }, 'O carro saiu melhor que a estrada.'],
      ['Aconselhar a vender', { n: 1 }, '{c} vendeu e ficou uma tarde olhando a garagem vazia.']] },
    quebrou: 'Meia hora de estrada, silêncio, poeira. {c} já leva marmita.' },

  { id: 'bebe', desde: 1915, ate: 1998, t: 'Bebe mais que o dono', quem: [45, 68, 'masculino'], oficio: 'tem um bar', forma: 'seda', cor: '#a9574b',
    chega: '{c} enche o tanque no domingo e, na quarta, está vazio. Acusa o posto, o filho e a ladeira, nessa ordem.', fala: 'Eu bebo socialmente. Ele não.',
    sus: ['Boia do carburador furada', 'Freio arrastando', 'Ignição fora do ponto', 'Furo no tanque'],
    provas: [
      ['Olhar as velas', 1, 'Pretas e molhadas: entra gasolina demais.', 'Cor de tijolo claro. A queima está ótima.'],
      ['Conferir o ponto com a lâmpada', 1, 'No ponto certo.', 'No ponto certo.'],
      ['Dar uma volta e pôr a mão nas rodas', 1, 'As quatro mornas, iguais.', 'Uma delas está quente a ponto de assobiar.'],
      ['Encher o tanque e esperar com um papel embaixo', 3, 'Papel seco.', 'Papel seco.']],
    pecas: [[
      ['Boia nova e carburador regulado', { k: 0.18, d: 93 }, 'O carro ficou sóbrio. {c} contou isso no balcão como se fosse mérito dele.'],
      ['Soldar a boia velha', { k: 0.2, d: 55 }, 'Boiou no copo. Você assistiu por dez minutos.'],
      ['Fechar a mistura e pronto', { k: 0.07, n: -1, d: 25 }, 'Bebe menos e engasga mais. {c} achou parecido com um cunhado.']], [
      ['Trocar a mangueira e soltar o freio', { k: 0.16, d: 93 }, 'A mangueira tinha inchado por dentro e não deixava o freio voltar. Agora volta.'],
      ['Lixar e engraxar a pinça', { k: 0.18, d: 52 }, 'Soltou. A graxa também fez bonito.'],
      ['Afrouxar o freio dessa roda', { k: 0.05, n: -4, d: 18 }, 'Anda leve e para comprido.']]],
    entrega: { t: '{c} quer pôr a conta "na caderneta", como ele faz com metade do bairro.', ops: [
      ['Abrir uma caderneta para ele', { n: 2, k: -0.05 }, 'Ele paga aos sábados, quase todos.'],
      ['Trocar: a sua conta no bar pela dele aqui', { f: 5, n: 1 }, 'Os dois lados acham que estão ganhando. É a definição de bom negócio.'],
      ['À vista', { n: -1, k: 0.04 }, 'Ele pagou em moedas. Contadas. Por você.']] },
    volta: { t: '{c} parou de beber em janeiro. O carro também. Ele quer comemorar o ano com um motor revisado de ponta a ponta.', ops: [
      ['Abrir o motor inteiro', { k: 0.42, e: 4 }, 'Ficou como novo. {c} serviu guaraná para todo mundo.'],
      ['Fazer só o que precisa', { k: 0.15, n: 3 }, 'Você mostrou o que ainda estava bom. Ele guardou a diferença numa lata.'],
      ['Sugerir gastar com outra coisa', { n: 2, f: 3 }, 'Ele levou a família à praia, no carro. Mandou um postal com areia.']] },
    quebrou: 'Voltou a secar o tanque até quarta. {c} propôs instalar o posto no quintal.' },

  { id: 'manivela', desde: 1910, ate: 1938, t: 'O automóvel que não quer acordar', quem: [35, 60], oficio: 'leva noivas à igreja', forma: 'seda', cor: '#3c3f46',
    chega: '{c} gira a manivela até perder o chapéu. O automóvel tosse, pensa e desiste. Sábado há casamento.', fala: 'A última noiva foi a pé. Chegou antes de mim.',
    sus: ['Magneto fraco', 'Afogador emperrado', 'Gasolina com água', 'Válvula sem vedar'],
    provas: [
      ['Segurar o cabo da vela e girar', 1, 'Sai uma faísca magra, amarela, quase com pena de você.', 'A faísca é forte. O seu cotovelo confirma.'],
      ['Olhar a gasolina num vidro', 1, 'Clara, de uma cor só.', 'Clara, de uma cor só.'],
      ['Cheirar o cano depois de girar', 1, 'Nada de mais.', 'Cheira a gasolina crua: está afogado.'],
      ['Tampar o cilindro com o polegar', 2, 'Empurra o dedo com força. A compressão é boa.', 'Empurra o dedo com força. A compressão é boa.']],
    pecas: [[
      ['Mandar magnetizar de novo na cidade', { k: 0.18, d: 92 }, 'Voltou no trem de quinta. Na sexta, uma volta de manivela bastou.'],
      ['Trocar por um magneto usado', { k: 0.24, d: 52 }, 'Veio de um caminhão que caiu no rio. Seco, funciona.'],
      ['Ensinar a empurrar ladeira abaixo', { k: 0.04, n: -1, d: 22 }, 'A igreja, por sorte, fica embaixo.']], [
      ['Fazer uma borboleta nova no torno', { k: 0.2, d: 94 }, 'Abre e fecha com um dedo. O ferreiro veio ver.'],
      ['Desentortar e limpar', { k: 0.15, d: 62 }, 'Fecha quase toda. Quase.'],
      ['Tirar o afogador', { k: 0.05, d: 30 }, 'No verão pega. O inverno fica para o inverno.']]],
    entrega: { t: 'Sábado, dez da manhã. {c} pede que você vá junto ao casamento, no banco da frente, "só por garantia".', ops: [
      ['Ir de terno e com a chave inglesa', { f: 5, n: 3 }, 'O automóvel pegou. Você saiu em todas as fotografias.'],
      ['Mandar o aprendiz', { n: 1 }, '{p} dançou com três primas da noiva e perdeu a chave.', c => c.aprendiz],
      ['Confiar no serviço e ficar', { e: 2 }, 'O sino tocou na hora. Você ouviu da oficina e respirou.']] },
    volta: { t: 'O sucesso foi tanto que {c} quer uma buzina que toque a marcha nupcial.', ops: [
      ['Montar com três cornetas', { k: 0.2, n: 2, f: 3 }, 'Toca quase a marcha inteira. A última nota lembra uma vaca.'],
      ['Pôr uma sineta de bonde', { k: 0.1, n: 1 }, 'As crianças correm atrás, esperando o bonde.'],
      ['Convencer a deixar como está', { n: 1 }, '{c} ficou com pena, e os cavalos do bairro agradeceram.']] },
    quebrou: 'Sábado, a manivela, o chapéu no chão. A noiva foi de carroça e disse que preferiu.' },

  { id: 'leite', desde: 1918, t: 'A caminhonete do leite sem força', quem: [36, 62], oficio: 'recolhe leite em doze sítios', forma: 'picape', cor: '#c9c2a8', rumo: 'pesados',
    chega: 'Vazia, a caminhonete de {c} já anda cansada. Cheia, precisa de embalo desde o sítio anterior. O leite não espera.', fala: 'Se ela parar, eu tenho três horas até virar queijo.',
    sus: ['Válvulas queimadas', 'Escapamento entupido', 'Filtro de ar sujo', 'Embreagem patinando'],
    provas: [
      ['Tirar o filtro de ar e andar', 1, 'Igual. Fraca do mesmo jeito.', 'Igual. Fraca do mesmo jeito.'],
      ['Pôr a mão na saída do escapamento', 1, 'Sopra em soluços: um falha de vez em quando.', 'Sopra fraquinho, como quem pede licença.'],
      ['Medir a compressão', 2, 'Um dos cilindros não chega à metade dos outros.', 'Todos iguais e bons.'],
      ['Soltar o cano logo depois do motor', 2, 'Só ficou mais barulhenta.', 'Virou outra: quase subiu na bancada.']],
    pecas: [[
      ['Abrir o cabeçote e assentar válvulas novas', { k: 0.38, d: 93, e: 3 }, 'Subiu cheia, em segunda, sem reclamar.'],
      ['Esmerilhar as velhas', { k: 0.28, d: 58 }, 'Ganhou fôlego. Uma delas está bem fininha.'],
      ['Aumentar a marcha lenta', { k: 0.05, n: -2, d: 12 }, 'Faz mais barulho. Força, nenhuma.']], [
      ['Trocar o abafador', { k: 0.18, d: 94 }, 'De dentro do velho saiu meio quilo de ferrugem e um ninho.'],
      ['Abrir, limpar e soldar', { k: 0.22, d: 60 }, 'Ficou com uma cicatriz e respira bem.'],
      ['Deixar sem abafador', { k: 0.08, n: -2, d: 70 }, 'Doze sítios acordam às quatro. As vacas também.']]],
    entrega: { t: 'São onze da manhã, o conserto não acabou, e o leite de {c} está ao sol.', ops: [
      ['Buscar gelo e um toldo antes de continuar', { k: -0.04, n: 4, e: 2 }, 'O leite chegou frio à cooperativa. Você também.'],
      ['Chamar um vizinho com outra caminhonete', { n: 2 }, 'O vizinho cobrou dois litros.'],
      ['Continuar o conserto', { n: -1, k: 0.03 }, 'Acabou às duas. Todo mundo ganhou coalhada.']] },
    volta: { t: '{c} e os doze sítios se juntaram: querem um caminhão com tanque e pedem que você escolha qual comprar.', ops: [
      ['Ir ver três com eles, num domingo', { n: 4, e: 2, f: 2 }, 'Você reprovou dois pelo cheiro do óleo. Compraram o terceiro.'],
      ['Indicar um que está à venda na oficina', { k: 0.4, n: -1 }, 'Compraram. Era bom, e mesmo assim ficaram com a pulga atrás da orelha.'],
      ['Escrever numa folha o que olhar', { n: 2 }, 'A folha tem marca de dedo de doze pessoas.']] },
    quebrou: 'Parou na porteira do sétimo sítio, com oitocentos litros. A região comeu queijo por um mês.' },

  { id: 'luz', desde: 2001, t: 'A luz que acende e apaga', quem: [26, 44], oficio: 'trabalha com seguros', forma: 'suv', cor: '#55707a', rumo: 'eletronica',
    chega: 'A luz do motor acende na terça, apaga na quinta. {c} tem uma planilha com as datas, a temperatura e a música que tocava.', fala: 'Pus uma fita preta em cima. Fiquei mais tranquilo e bem mais culpado.',
    sus: ['Bobina de um cilindro', 'Tampa do tanque sem vedar', 'Sonda do escapamento', 'Catalisador no fim'],
    provas: [
      ['Ler os códigos guardados', 1, 'Falha de queima no cilindro três. Só nele.', 'Pequeno vazamento de vapor de combustível.'],
      ['Trocar duas bobinas de lugar e ler de novo', 2, 'A falha mudou de cilindro junto com a bobina.', 'Nada mudou.'],
      ['Encher de fumaça o sistema de vapor', 3, 'Nada escapa.', 'Um fiapo de fumaça sai pela boca do tanque.'],
      ['Ver o gráfico da sonda ao vivo', 1, 'Sobe e desce como deve.', 'Sobe e desce como deve.']],
    pecas: [[
      ['Bobina original e vela nova', { k: 0.14, d: 95 }, 'A luz apagou. {c} encerrou a planilha com uma linha verde.'],
      ['Bobina paralela', { k: 0.24, d: 48 }, 'Funcionou. Veio numa caixa sem nome, o que já é um recado.'],
      ['Apagar o código e devolver', { k: 0.08, n: -3, d: 5 }, 'Apagou! Até terça.']], [
      ['Tampa nova, do modelo certo', { k: 0.05, n: 3, d: 96 }, 'Uma tampa. {c} olhou para a planilha de quatro abas e para a tampa.'],
      ['Trocar só o anel de borracha', { k: 0.05, d: 62 }, 'Fecha com um clique bonito.'],
      ['Trocar a sonda, por via das dúvidas', { k: 0.3, n: -4, d: 6 }, 'A sonda velha era melhor que a nova. A luz concorda.']]],
    entrega: { t: '{c} quer um laudo por escrito: vai vender o carro e pretende grampear o papel no anúncio.', ops: [
      ['Escrever tudo, inclusive o para-choque repintado', { n: 3 }, 'Vendeu em dois dias, para alguém que disse nunca ter lido um anúncio tão honesto.'],
      ['Escrever só o que consertou', { n: 1 }, 'O comprador ligou para perguntar o resto. Você respondeu.'],
      ['Escrever que está perfeito', { k: 0.08, n: -3 }, 'O comprador também tem uma planilha.']] },
    volta: { t: '{c} fez um aplicativo com a tal planilha e quer testar com os clientes da oficina.', ops: [
      ['Testar com dez carros', { n: 3, e: 2 }, 'O aplicativo avisa a hora da revisão. Um cliente veio por causa dele. O outro veio para reclamar dele.'],
      ['Pedir para avisar só a troca de óleo', { k: 0.12, n: 2 }, 'Simples assim, funcionou. A agenda encheu nas quartas.'],
      ['Continuar com o caderno', { f: 2 }, 'O caderno não trava. {c} fotografou a capa.']] },
    quebrou: 'Terça-feira. Luz acesa. {c} mandou a planilha, versão 7.' },

  { id: 'chave', desde: 2003, t: 'O carro não reconhece o dono', quem: [48, 70], oficio: 'faz plantão num hospital', forma: 'seda', cor: '#a3a9ad', rumo: 'eletronica',
    chega: 'O motor de {c} gira e não pega. No painel, pisca uma chavinha. Às vezes, ele reconsidera.', fala: 'Dezoito anos de casados e ele ainda pede documento.',
    sus: ['Antena da chave quebrada', 'Uma das chaves copiada sem chip', 'Módulo do motor', 'Bomba de combustível'],
    provas: [
      ['Tentar com a chave reserva', 1, 'Igual: às vezes pega, às vezes não.', 'Com a reserva, pega dez vezes em dez.'],
      ['Encostar a chave bem no cilindro', 1, 'Encostada, ele aceita quase sempre.', 'Encostada ou longe, não muda nada.'],
      ['Ler o módulo da chave', 2, 'Sinal da antena: vai e volta.', 'Antena boa. Uma das chaves não responde: é muda.'],
      ['Medir a pressão do combustível', 2, 'Normal.', 'Normal.']],
    pecas: [[
      ['Antena nova na coluna', { k: 0.18, d: 95 }, 'O carro disse sim na primeira. {c} disse "até que enfim" aos dois.'],
      ['Ressoldar o fio da antena', { k: 0.16, d: 58 }, 'Pegou. A solda ficou do tamanho de uma lentilha.'],
      ['Colar o chip junto do cilindro', { k: 0.08, n: -2, d: 65 }, 'Pega sempre. Com qualquer chave. De qualquer pessoa.']], [
      ['Fazer uma chave com chip e gravar', { k: 0.12, n: 1, d: 96 }, 'Eram duas chaves iguais por fora. {c} jogou a muda no lago, com cerimônia.'],
      ['Marcar a chave boa com esmalte', { k: 0.03, n: 2, d: 74 }, 'Esmalte vermelho, custo zero. A solução é da filha de {c}.'],
      ['Trocar o módulo do motor', { k: 0.45, n: -5, d: 8 }, 'O módulo novo também não ouviu a chave muda.']]],
    entrega: { t: 'Dez da noite. {c} tem plantão às onze, e o carro só fica pronto amanhã.', ops: [
      ['Levar {c} ao hospital no seu carro', { n: 4, e: 2, f: 2 }, 'No caminho, {c} explicou por que as suas costas doem. De graça.', c => !!c.r.carro],
      ['Ficar até acabar', { n: 3, e: 5, k: 0.05 }, 'Dez para as onze, o motor pegou. Você ouviu o carro chegar ao fim da rua.'],
      ['Pagar um táxi para {c}', { k: -0.03, n: 2 }, 'O motorista tinha o mesmo modelo e o mesmo problema. Ficou com o seu telefone.']] },
    volta: { t: '{c} contou no hospital. Sete carros da equipe vieram com a mesma queixa: chave.', ops: [
      ['Fazer um dia só de chaves, no estacionamento', { k: 0.35, n: 2, e: 3 }, 'Foram sete chaves, dois cafés e um diagnóstico de pressão alta.'],
      ['Atender um por dia', { k: 0.25, n: 1 }, 'A semana cheirou a álcool em gel.'],
      ['Passar para um chaveiro de confiança', { n: 1, e: -2 }, 'O chaveiro mandou uma cesta no Natal.']] },
    quebrou: 'A chavinha voltou a piscar, às cinco da manhã, depois do plantão. {c} dormiu no banco de trás.' },

  { id: 'hibrido', desde: 2013, t: 'O híbrido que virou forno', quem: [31, 55], oficio: 'cuida de bicho numa clínica', forma: 'hatch', cor: '#7fae9b', rumo: 'eletronica',
    chega: 'O carro de {c} avisa que a bateria grande está quente e corta a força. {c} chegou com o carro, três cachorros e um atraso.', fala: 'A concessionária quer trocar a bateria inteira. É o preço de outro carro.',
    sus: ['Entrada de ar da bateria tapada', 'Bateria pequena fraca', 'Bateria grande no fim', 'Inversor'],
    provas: [
      ['Ler a temperatura de cada módulo', 1, 'Todos quentes por igual. Nenhum está doente, todos estão com calor.', 'Temperatura normal. O aviso aparece quando a tensão geral cai.'],
      ['Pôr a mão na grade ao lado do banco de trás', 1, 'Não puxa ar nenhum.', 'Puxa ar com força.'],
      ['Testar a bateria pequena', 1, 'Boa.', 'No fim. Qualquer esforço, ela desaba e confunde o carro.'],
      ['Medir a capacidade da bateria grande', 3, 'Oitenta e tantos por cento. Tem anos pela frente.', 'Oitenta e tantos por cento. Tem anos pela frente.']],
    pecas: [[
      ['Limpar o duto e pôr uma tela na entrada', { k: 0.12, n: 4, d: 95 }, 'Saiu de lá um quarto cachorro, feito só de pelo.'],
      ['Só limpar', { k: 0.08, n: 1, d: 50 }, 'Ficou ótimo. Os três cachorros voltaram para o banco de trás.'],
      ['Trocar a bateria grande', { k: 0.6, n: -6, d: 40 }, 'A nova também esquenta. O pelo continua lá.']], [
      ['Bateria pequena, do tipo certo para híbrido', { k: 0.1, n: 2, d: 95 }, 'Fica escondida atrás. {c} nem sabia que havia duas.'],
      ['Bateria comum adaptada', { k: 0.16, d: 40 }, 'Coube com um calço. O carro aceitou, desconfiado.'],
      ['Trocar o inversor', { k: 0.5, n: -5, d: 12 }, 'O inversor velho, na bancada, funcionou perfeitamente.']]],
    entrega: { t: 'A conta deu um vigésimo do orçamento da concessionária. {c} quer pagar mais do que você pediu.', q: c => c.bicho, ops: [
      ['Cobrar o que foi combinado', { n: 4, f: 3 }, '{c} pagou e, no dia seguinte, mandou uma foto do carro com os três cachorros e a grade nova.'],
      ['Aceitar um extra', { k: 0.15 }, 'Os dois lados saíram felizes, e o extra virou uma ferramenta.'],
      ['Trocar o extra por uma consulta', { n: 2, f: 4 }, '{q} ganhou vacina, corte de unha e um biscoito.', c => !!c.bicho]] },
    volta: { t: 'O caso correu: a associação de donos de híbridos quer que você dê um curso. Lidar com alta tensão pede treinamento próprio e luva certa.', ops: [
      ['Fazer o treinamento e dar o curso', { k: -0.15, n: 6, e: 3 }, 'Você voltou com certificado e um respeito novo por fio laranja.'],
      ['Falar só da parte da limpeza', { n: 2 }, 'Quarenta pessoas foram embora procurando a grade do banco de trás.'],
      ['Recusar', { e: -2 }, 'Convidaram o rapaz da concessionária. Ele falou da bateria inteira.']] },
    quebrou: 'Luz de bateria quente, 38 graus na rua, três cachorros no banco. {c} veio com as janelas abertas.' },

  { id: 'abs', desde: 1998, t: 'O painel que virou árvore de Natal', quem: [22, 36], oficio: 'entrega remédio', forma: 'compacto', cor: '#c98b3f', rumo: 'eletronica',
    chega: 'Três luzes amarelas no painel de {c}: freio, tração e uma que ninguém sabe o que é.', fala: 'Eu procurei na internet. Agora estou com medo do carro e da internet.',
    sus: ['Sensor de uma roda sujo', 'Fio partido na suspensão', 'Módulo do freio', 'Fluido baixo'],
    provas: [
      ['Olhar o fluido', 1, 'No nível.', 'No nível.'],
      ['Ler qual roda some', 1, 'Traseira esquerda: some em qualquer situação, até na reta.', 'Dianteira direita: some só quando o volante vira.'],
      ['Tirar a roda e olhar o sensor', 2, 'Coberto de limalha, parecendo um ouriço.', 'Limpo.'],
      ['Mexer o chicote com o carro ligado', 2, 'Nada pisca.', 'Num certo ponto, as três luzes piscam juntas.']],
    pecas: [[
      ['Limpar o sensor e o anel', { k: 0.08, n: 2, d: 86 }, 'As três luzes apagaram. Uma era só solidária.'],
      ['Sensor novo', { k: 0.2, d: 94 }, 'O velho ainda servia, mas agora tem reserva.'],
      ['Tirar a lâmpada do painel', { k: 0.04, n: -4, d: 5 }, 'Painel escuro, {c} feliz, você nem tanto.']], [
      ['Refazer o chicote com folga', { k: 0.15, d: 95 }, 'O fio novo tem uma barriga: pode virar à vontade.'],
      ['Emendar e passar fita', { k: 0.12, d: 45 }, 'Emendou. A roda vira mil vezes por dia.'],
      ['Trocar o módulo do freio', { k: 0.5, n: -5, d: 10 }, 'O painel aplaudiu com três luzes amarelas.']]],
    entrega: { t: '{c} vive das entregas e pergunta se pode ir trabalhar enquanto a peça não chega.', ops: [
      ['Explicar: freia, mas pode travar a roda no molhado', { n: 3 }, '{c} foi, devagar, e voltou para casa quando choveu.'],
      ['Segurar o carro', { n: -1, e: 2 }, '{c} fez as entregas de bicicleta e perdeu dois quilos.'],
      ['Emprestar uma moto da oficina', { n: 3, k: -0.03 }, 'Voltou com o tanque cheio e um remédio de presente. Para tosse.', caso]] },
    volta: { t: '{c} agora coordena vinte entregadores e quer uma revisão rápida: quinze minutos por carro, todo domingo.', ops: [
      ['Topar, com lista do que olhar', { k: 0.32, e: 4, n: 1 }, 'Pneu, freio, luz, fluido. No terceiro domingo, a fila já se organizava sozinha.'],
      ['Ensinar os vinte a olhar', { n: 4, f: 3 }, 'Um deles achou um pneu careca no próprio carro, durante a aula.'],
      ['Recusar os domingos', { f: 3 }, 'Você dormiu até as nove.']] },
    quebrou: 'As três luzes voltaram, agora com uma quarta. {c} deu nome a elas.' },

  { id: 'ar', desde: 1988, t: 'O ar que não gela', quem: [35, 63], oficio: 'vende bolo gelado', forma: 'hatch', cor: '#e0b7a2',
    chega: 'Quarenta graus dentro do carro, doze bolos no banco de trás. {c} liga o ar, e sai um vento morno com cheiro de porão.', fala: 'Ontem o glacê desceu antes de mim.',
    sus: ['Gás vazando no condensador', 'Filtro da cabine entupido', 'Compressor quebrado', 'Ventoinha parada'],
    provas: [
      ['Medir a pressão do gás', 1, 'Baixa dos dois lados: falta gás.', 'Certinha. O gás está todo lá.'],
      ['Pôr a mão no cano frio', 1, 'Morno.', 'Gelado, pingando. O frio existe, só não chega.'],
      ['Ouvir o compressor engatar', 1, 'Engata e solta, sem insistir.', 'Engata firme.'],
      ['Passar luz ultravioleta procurando o corante', 2, 'Uma mancha brilha na frente, onde bateu uma pedra.', 'Nada brilha.']],
    pecas: [[
      ['Trocar o condensador e recarregar', { k: 0.25, d: 94 }, 'Dezoito graus. Os bolos bateram palma, do jeito deles.'],
      ['Soldar o furo e recarregar', { k: 0.26, d: 52 }, 'Gelou. A solda fica bem na linha das próximas pedras.'],
      ['Só pôr mais gás', { k: 0.15, n: -2, d: 10 }, 'Gelou lindamente. O gás já está saindo.']], [
      ['Filtro novo e limpeza do duto', { k: 0.1, n: 2, d: 93 }, 'Do duto saiu um ninho inteiro, com projeto e tudo. Vazio, por sorte.'],
      ['Bater o filtro velho e devolver', { k: 0.04, d: 42 }, 'Melhorou. O pó da oficina, nem tanto.'],
      ['Trocar o compressor', { k: 0.45, n: -5, d: 8 }, 'O compressor novo gela muito bem um lugar aonde o vento não chega.']]],
    entrega: { t: '{c} tem uma festa às três e doze bolos derretendo na sua sala de espera.', ops: [
      ['Pôr os bolos na sala do escritório, com o ar no máximo', { n: 3, f: 2 }, 'Dois clientes esperaram junto com os bolos e saíram com a encomenda feita.'],
      ['Levar os bolos no seu carro', { n: 3, e: 2 }, 'Você fez uma curva a doze por hora. O morango do alto não se mexeu.', c => !!c.r.carro],
      ['Comprar um dos bolos e seguir', { k: -0.03, f: 4 }, 'Chocolate. A oficina parou por onze minutos.']] },
    volta: { t: '{c} agora tem uma van refrigerada e uma dúvida: comprou usada, sem ver o motor de frio.', ops: [
      ['Desmontar e dizer a verdade', { k: 0.15, n: 3 }, 'Metade do motor era fita. {c} conseguiu devolver.'],
      ['Consertar o que der', { k: 0.3, n: 1 }, 'Gela o fundo da van. Os bolos baixos vão atrás.'],
      ['Indicar quem só faz refrigeração', { n: 1, e: -2 }, 'O especialista também adora bolo.']] },
    quebrou: 'Quarenta e um graus. {c} trouxe o que sobrou do bolo, num copo.' },

  { id: 'arranha', desde: 1932, t: 'A segunda marcha não entra calada', quem: [19, 27], oficio: 'acabou de tirar a carteira', forma: 'compacto', cor: '#6f8f5b', rumo: 'cambio',
    chega: '{c} herdou o carro da avó e um arranhado que faz a rua inteira olhar. Acha que a culpa é do próprio pé.', fala: 'Minha avó dizia que a segunda era tímida.',
    sus: ['Anel que casa as marchas gasto', 'Varão da alavanca fora do lugar', 'Embreagem que não solta', 'Óleo errado no câmbio'],
    provas: [
      ['Dirigir com {c} no banco do lado', 1, 'Com você também arranha. O pé está absolvido.', 'Com você também arranha. O pé está absolvido.'],
      ['Engatar a ré parado', 1, 'Entra lisa: a embreagem solta bem.', 'Entra lisa: a embreagem solta bem.'],
      ['Escorrer um copo do óleo do câmbio', 1, 'O óleo certo, com um brilho dourado de metal moído.', 'O óleo certo, limpo.'],
      ['Mover o varão por baixo, sem a alavanca', 2, 'Encaixa todas, e a segunda ainda reclama.', 'Direto no câmbio, a segunda entra como manteiga.']],
    pecas: [[
      ['Abrir o câmbio e trocar o anel', { k: 0.3, d: 94, e: 2 }, 'A segunda perdeu a timidez.'],
      ['Um câmbio usado inteiro', { k: 0.34, d: 52 }, 'A segunda entra. A quarta faz um comentário.'],
      ['Ensinar a pular a segunda', { k: 0.04, n: -2, d: 18 }, 'Da primeira para a terceira, o carro dá um suspiro.']], [
      ['Trocar as buchas do varão e regular', { k: 0.12, n: 2, d: 95 }, 'Duas buchas do tamanho de um botão. {c} trocou uma com as próprias mãos.'],
      ['Só regular', { k: 0.08, d: 48 }, 'Ficou ótimo. As buchas velhas continuam lá, meio ovais.'],
      ['Abrir o câmbio para olhar', { k: 0.3, n: -3, d: 40 }, 'Estava tudo bem lá dentro. Agora também está, com outra junta.']]],
    entrega: { t: '{c} pede um favor: quinze minutos de aula de ladeira. A prova foi no plano.', ops: [
      ['Dar a aula', { n: 3, e: 2, f: 2 }, 'Na quarta tentativa, saiu sem descer. Alguém aplaudiu da janela.'],
      ['Pedir para {p} dar', { n: 1, f: 2 }, 'Os dois voltaram uma hora depois, com sorvete.', c => c.aprendiz],
      ['Indicar uma autoescola', {}, '{c} anotou o número e desceu a ladeira de ré, sem querer.']] },
    volta: { t: '{c} voltou com amigos: quatro carros de avó, todos com uma mania.', ops: [
      ['Fazer um sábado de carro de avó', { k: 0.28, n: 3, f: 3 }, 'Teve carro com terço, com capa de crochê e com uma multa de 1987 no porta-luvas.', c => c.ano >= 1990],
      ['Atender um a um', { k: 0.22, n: 1 }, 'Três tinham conserto. O quarto tinha história.'],
      ['Ensinar os quatro a olhar o óleo', { n: 3 }, 'Um deles achou a vareta. Os outros acharam o limpador de para-brisa.']] },
    quebrou: 'Arranhou de novo, na frente da faculdade. {c} acenou, como quem fez de propósito.' },

  { id: 'tranco', desde: 1968, t: 'O automático dá um coice', quem: [44, 67], oficio: 'dirige para um juiz', forma: 'seda', cor: '#2f3b48', rumo: 'cambio', so: true,
    chega: 'Toda vez que {c} passa de P para D, o carro dá um tranco. O juiz bateu a testa no jornal.', fala: 'Ele não disse nada. Juiz, quando não diz nada, é pior.',
    sus: ['Óleo do câmbio velho e baixo', 'Coxim do câmbio partido', 'Válvula de comando presa', 'Marcha lenta alta demais'],
    provas: [
      ['Ver o óleo do câmbio no papel branco', 1, 'Marrom, com cheiro de torrada, e um dedo abaixo.', 'Vermelho, no nível.'],
      ['Engatar de capô aberto', 1, 'O motor fica quieto. O tranco é por dentro.', 'O conjunto inteiro pula quatro dedos.'],
      ['Medir a rotação parado', 1, 'Normal.', 'Normal.'],
      ['Medir a pressão do câmbio', 3, 'Baixa no começo, sobe de repente.', 'Certa do começo ao fim.']],
    pecas: [[
      ['Trocar óleo e filtro em duas etapas', { k: 0.25, d: 92 }, 'Duas trocas, com uma semana entre elas. O câmbio agradece aos poucos.'],
      ['Completar o nível', { k: 0.07, d: 38 }, 'O coice virou um empurrãozinho.'],
      ['Aditivo milagroso', { k: 0.18, n: -2, d: 18 }, 'O rótulo tem um raio. O câmbio não sabe ler.']], [
      ['Coxim novo', { k: 0.15, n: 2, d: 95 }, 'Um pedaço de borracha do tamanho de um pão. O juiz leu o jornal até a página de esportes.'],
      ['Coxim e os do motor também', { k: 0.28, d: 97 }, 'O carro ficou parado como um processo.'],
      ['Abrir o câmbio', { k: 0.6, n: -5, d: 15 }, 'O câmbio estava bom. O tranco também está, obrigado.']]],
    entrega: { t: '{c} pede que a nota diga "revisão de rotina". O juiz não gosta de saber que havia defeito.', ops: [
      ['Escrever o que foi feito', { n: 2 }, 'O juiz leu a nota inteira. Mandou o próprio carro na semana seguinte.'],
      ['Explicar a {c} por que a nota importa', { n: 2, f: 1 }, '{c} guardou uma cópia. "Vai que um dia ele me pergunta."'],
      ['Escrever "revisão"', { n: -2 }, 'Seis meses depois, perguntaram sobre a garantia. De quê?']] },
    volta: { t: 'O juiz veio em pessoa. Tem um automático de 1970 que três oficinas desistiram de entender.', ops: [
      ['Aceitar, sem prometer prazo', { k: 0.4, n: 3, e: 3 }, 'Levou cinco meses e um manual em alemão. Ele não reclamou uma vez.'],
      ['Aceitar com prazo', { k: 0.45, e: 6 }, 'Você cumpriu, com duas noites em claro e uma peça feita à mão.'],
      ['Indicar um colega mais velho', { n: 3, f: 2 }, 'O colega chorou ao ver o câmbio. Vocês trabalham nele aos sábados.']] },
    quebrou: 'O juiz bateu a testa outra vez. Agora é a página policial.' },

  { id: 'preta', desde: 1955, t: 'A van que solta fumaça preta', quem: [37, 59], oficio: 'leva um time de futebol amador', forma: 'motorhome', cor: '#d9d4c4', rumo: 'pesados', so: true,
    chega: 'A van a diesel de {c} chega aos jogos anunciada por uma nuvem. O time adversário já começa tossindo.', fala: 'Dizem que é tática.',
    sus: ['Bico injetor gotejando', 'Entrada de ar rasgada', 'Bomba injetora', 'Junta do cabeçote'],
    provas: [
      ['Tirar um bico e testar na bancada', 2, 'Em vez de borrifar, pinga.', 'Borrifa uma névoa perfeita.'],
      ['Apertar a mangueira de ar com o motor cheio', 1, 'Firme, sem chiado.', 'Chia. Há um rasgo do lado de baixo, bem escondido.'],
      ['Olhar água e óleo', 1, 'Cada um no seu lugar.', 'Cada um no seu lugar.'],
      ['Conferir o ponto da bomba', 3, 'No ponto.', 'No ponto.']],
    pecas: [[
      ['Recondicionar os quatro bicos', { k: 0.3, d: 93 }, 'A van ficou invisível. O time reclamou que perdeu a tática.'],
      ['Trocar só o que pinga', { k: 0.2, d: 56 }, 'Fumaça só na subida. Os outros três têm a mesma idade.'],
      ['Fechar um pouco a bomba', { k: 0.1, n: -1, d: 30 }, 'Não solta fumaça nem anda.']], [
      ['Mangueira nova com abraçadeira boa', { k: 0.12, n: 2, d: 95 }, 'O ar entrou, a fumaça saiu de cena.'],
      ['Remendo de câmara de ar', { k: 0.07, d: 40 }, 'Um remendo de bicicleta segurando um time inteiro.'],
      ['Trocar a bomba injetora', { k: 0.5, n: -4, d: 12 }, 'Bomba nova, rasgo velho.']]],
    entrega: { t: 'O time inteiro veio buscar a van. São dezesseis, com fome, e a oficina tem um churrasqueiro aposentado.', ops: [
      ['Fazer um churrasco ali mesmo', { k: -0.06, n: 3, f: 6 }, 'O goleiro lavou a louça. Foi o melhor jogo dele.'],
      ['Jogar uma partida com eles', { f: 5, sd: 1, e: -3 }, 'Você jogou onze minutos, muito bem jogados.'],
      ['Entregar e abrir a janela', { n: 1 }, 'A oficina cheirou a chuteira até terça.']] },
    volta: { t: 'O time subiu de divisão. Agora as viagens são de seis horas, e {c} quer trocar a van por um ônibus velho.', ops: [
      ['Ajudar a escolher o ônibus', { n: 3, e: 2 }, 'Você deitou debaixo de cinco. O sexto tinha chão.'],
      ['Preparar a van para a estrada', { k: 0.35, n: 1 }, 'Dezesseis jogadores, seis horas, nenhuma fumaça.'],
      ['Propor patrocinar o uniforme', { k: -0.2, n: 6, f: 3 }, 'O nome da oficina vai às costas do zagueiro, que são largas.', caso]] },
    quebrou: 'A nuvem voltou, e o juiz parou o jogo. A súmula cita a van.' },

  { id: 'trator', desde: 1952, t: 'O trator que para no meio da roça', quem: [50, 72], oficio: 'planta batata', forma: 'picape', cor: '#7b6a45', rumo: 'pesados', so: true,
    chega: 'O trator de {c} não sai do lugar: você é que foi até ele, com a caixa de ferramentas e uma bota emprestada.', fala: 'Ele escolheu a parte mais funda. Tem gosto.',
    sus: ['Ar no diesel', 'Filtro cheio de borra', 'Bomba injetora', 'Pistão preso'],
    provas: [
      ['Abrir o parafuso do filtro e bombear', 1, 'Sai diesel com espuma, parecendo chope.', 'Sai um pingo, com muito esforço.'],
      ['Girar o motor com a mão', 1, 'Gira.', 'Gira.'],
      ['Seguir o cano desde o tanque', 2, 'Numa emenda, o cano está molhado e melado de terra.', 'Seco de ponta a ponta.'],
      ['Cortar o filtro velho ao meio', 1, 'Limpo o bastante.', 'Uma geleia preta. Dava para passar no pão.']],
    pecas: [[
      ['Trocar o cano e sangrar o sistema', { k: 0.18, d: 94 }, 'Pegou na segunda tentativa. A primeira foi emoção.'],
      ['Apertar a emenda e sangrar', { k: 0.12, d: 50 }, 'Pegou. A emenda ficou com um laço de arame.'],
      ['Empurrar com outro trator', { k: 0.05, n: -1, d: 15 }, 'Pegou no tranco e morreu na porteira.']], [
      ['Filtros novos e lavar o tanque', { k: 0.2, d: 95 }, 'Do fundo do tanque saiu uma colher. Ninguém soube explicar.'],
      ['Só os filtros', { k: 0.16, d: 48 }, 'Anda bem. A borra do tanque já está a caminho.'],
      ['Rodar sem filtro', { k: 0.06, n: -3, d: 12 }, 'Anda até a bomba descobrir.']]],
    entrega: { t: 'Escureceu. {c} oferece janta, cama e mais um serviço: a debulhadora do vizinho.', q: c => c.amor ?? c.filho, ops: [
      ['Jantar, dormir e ver a debulhadora', { k: 0.18, n: 3, e: 2 }, 'Quatro da manhã, café na mesa. A debulhadora tinha um ninho de rato e um bom coração.'],
      ['Jantar e voltar', { n: 2, f: 3 }, 'Batata de cinco jeitos. O quinto foi o melhor.'],
      ['Voltar logo: esperam por você em casa', { f: 3, l: 4 }, 'Você chegou com cheiro de diesel e um saco de batatas. {q} aceitou as batatas.', c => !!c.amor || !!c.filho]] },
    volta: { t: 'A colheita foi grande. {c} e os vizinhos querem que você passe um dia por mês por lá, rodando de sítio em sítio.', ops: [
      ['Aceitar, com roteiro marcado', { k: 0.35, n: 2, e: 2 }, 'Oito sítios, um dia, nove cafés.'],
      ['Ensinar um dos filhos', { n: 3, f: 2 }, 'Ele aprende rápido e já sabe a parte da bota.'],
      ['Só quando chamarem', { k: 0.1 }, 'Chamam sempre em dia de chuva.']] },
    quebrou: 'Parou de novo, dez metros à frente, na segunda parte mais funda.' },

  { id: 'noiva', desde: 1972, t: 'O carro do casamento dos pais', quem: [28, 41], oficio: 'vai se casar em maio', forma: 'seda', cor: '#dfe3e0', rumo: 'antigos', so: true,
    chega: 'O carro em que os pais de {c} saíram da igreja está há vinte anos debaixo de um lençol. {c} quer sair da igreja nele.', fala: 'Minha mãe já chorou só de tirar o lençol.',
    sus: ['Carburador ressecado', 'Tanque enferrujado', 'Bobina morta', 'Motor travado'],
    provas: [
      ['Girar o motor devagar, com a chave', 1, 'Gira, com um rangido de porta antiga.', 'Gira, com um rangido de porta antiga.'],
      ['Ver a faísca', 1, 'Azul, como em 1970 e pouco.', 'Azul, como em 1970 e pouco.'],
      ['Pôr gasolina limpa direto no carburador', 1, 'Escorre por todas as juntas, e nada de pegar.', 'Pegou! Por oito segundos, até acabar o que você pôs.'],
      ['Olhar dentro do tanque com uma luz', 2, 'Limpo. Alguém secou antes de guardar.', 'Um tapete cor de laranja, com farelo.']],
    pecas: [[
      ['Refazer o carburador com o jogo de juntas certo', { k: 0.28, d: 94 }, 'As juntas vieram de um colecionador, com um bilhete desejando felicidades.'],
      ['Cortar juntas novas em papelão', { k: 0.2, d: 55 }, 'Ficaram perfeitas. O papelão era da caixa do bolo.'],
      ['Adaptar um carburador moderno', { k: 0.26, n: -2, d: 80 }, 'Funciona melhor que o original. O pai de {c} olhou, viu e não disse nada.']], [
      ['Lavar, tratar e selar o tanque', { k: 0.3, d: 94 }, 'Três dias, uma corrente chacoalhando lá dentro e muito cuidado.'],
      ['Pôr um galão escondido no porta-malas', { k: 0.12, d: 45 }, 'Dá para a igreja, a festa e um susto.'],
      ['Só trocar o filtro', { k: 0.06, n: -2, d: 10 }, 'O filtro novo ficou laranja em dois quarteirões.']]],
    entrega: { t: 'Na véspera, chove forte, e a pintura velha tem quarenta anos. {c} liga às onze da noite.', ops: [
      ['Levar você mesmo o carro, coberto, de madrugada', { n: 4, e: 4, f: 5 }, 'Você viu o casamento da calçada, de macacão. Puxaram você para a foto.'],
      ['Mandar {p} com um guarda-chuva gigante', { n: 2, f: 2 }, '{p} andou ao lado do carro por dois quilômetros, com o guarda-chuva aberto.', c => c.aprendiz],
      ['Dizer que carro também toma chuva', { n: -1 }, 'Tomou. Saiu lindo nas fotos, molhado e tudo.']] },
    volta: { t: '{c} voltou com um bebê no colo e uma pergunta: dá para pôr cadeirinha num carro sem cinto atrás?', ops: [
      ['Instalar pontos de fixação de verdade', { k: 0.22, n: 3 }, 'Você furou o assoalho com a mão tremendo e reforçou por baixo. Ficou firme.'],
      ['Dizer que não: esse é carro de passeio curto', { n: 3 }, 'O bebê vai no outro carro. Este espera ele crescer.'],
      ['Amarrar com uma cinta', { k: 0.05, n: -5, e: 3 }, 'A mãe de {c} viu a cinta e levou o bebê a pé.']] },
    quebrou: 'Parou na saída da igreja, e os padrinhos empurraram. Dizem que foi a melhor foto.' },

  { id: 'chove', desde: 2006, t: 'O carro que se liga sozinho', quem: [30, 50], oficio: 'escreve histórias de terror', forma: 'suv_medio', cor: '#5b5366', rumo: 'eletronica', so: true,
    chega: 'De madrugada, o carro de {c} acende os faróis, abre os vidros e buzina uma vez. {c} não sabe se chama um mecânico ou um padre.', fala: 'Eu escrevo isso. Eu não quero viver isso.',
    sus: ['Módulo molhado pelo dreno do teto', 'Aterramento enferrujado', 'Alarme mal instalado', 'Alternador com excesso de carga'],
    provas: [
      ['Procurar um alarme escondido', 1, 'Nenhum fio estranho.', 'Nenhum fio estranho.'],
      ['Levantar o carpete do lado do passageiro', 1, 'Encharcado. Há um peixe a menos do que o necessário.', 'Seco.'],
      ['Despejar um copo d’água no teto solar', 2, 'A água não sai por baixo do carro. Sai dentro dele.', 'A água sai embaixo, como deve.'],
      ['Medir a massa dos módulos', 2, 'Boa.', 'Ruim: um parafuso virou uma bola de ferrugem, e cada luz procura outro caminho para casa.']],
    pecas: [[
      ['Desentupir o dreno, secar e testar o módulo', { k: 0.25, n: 3, d: 93 }, 'Saiu uma folha do dreno. Uma só. O fantasma tinha caule.'],
      ['Trocar o módulo', { k: 0.4, n: -1, d: 40 }, 'Módulo novo, seco, embaixo da mesma goteira.'],
      ['Secar com secador de cabelo', { k: 0.08, d: 22 }, 'Ficou quieto. A previsão é de chuva.']], [
      ['Lixar, trocar o parafuso e proteger', { k: 0.1, n: 3, d: 95 }, 'Um parafuso. {c} pediu para ficar com o velho.'],
      ['Puxar um fio terra novo', { k: 0.12, d: 76 }, 'Os faróis dormiram a noite toda.'],
      ['Trocar o painel', { k: 0.45, n: -4, d: 10 }, 'Às três da manhã, o painel novo também acordou.']]],
    entrega: { t: '{c} quer pôr o caso no próximo livro e pergunta se pode usar o seu nome.', ops: [
      ['Pode, e o da oficina também', { n: 4, f: 3 }, 'No livro, você sobrevive. Pouca gente sobrevive nesse livro.'],
      ['Pode, com outro nome', { f: 3 }, 'A personagem tem o seu macacão e um final aberto.'],
      ['Não pode', {}, '{c} respeitou. O mecânico do livro é careca e não sabe de nada.']] },
    volta: { t: 'O livro saiu. Leitores aparecem na oficina querendo ver "o carro". São dez por semana.', ops: [
      ['Fazer uma visita às sextas', { n: 3, k: 0.1, e: 2 }, 'Você apaga a luz no fim. Sempre alguém grita.'],
      ['Pôr um cartaz: o carro foi embora', { e: -2 }, 'Eles tiram foto com o cartaz.'],
      ['Vender o parafuso autografado', { k: 0.15, f: 2, n: -1 }, 'Já foram vendidos onze parafusos originais.']] },
    quebrou: 'Três e quinze da manhã: faróis, vidros, buzina. {c} já escreveu dois capítulos.' },

  { id: 'motinha', desde: 1996, t: 'A moto morre em todo sinal', quem: [20, 33], oficio: 'entrega comida', forma: 'street', cor: '#b5483d',
    chega: 'A moto de {c} apaga em cada sinal vermelho. {c} perdeu quatro pedidos ontem, e um deles era sopa.', fala: 'Eu ganho por entrega. Ela cobra por parada.',
    sus: ['Filtro de ar encharcado', 'Cachimbo da vela trincado', 'Marcha lenta desregulada', 'Corrente apertada'],
    provas: [
      ['Perguntar quando começou', 1, 'Depois que {c} lavou a moto com jato forte.', 'Depois de um tombo leve, parado, na porta de um restaurante.'],
      ['Mexer no parafuso da marcha lenta', 1, 'Sobe, mas engasga e cai de novo.', 'Sobe, estala e cai de novo.'],
      ['Olhar o filtro de ar', 1, 'Dá para torcer.', 'Seco e limpo.'],
      ['Ver a moto funcionando no escuro', 1, 'Nada de anormal.', 'Faisquinhas azuis dançam em volta da vela.']],
    pecas: [[
      ['Filtro novo e secar a caixa', { k: 0.05, n: 2, d: 94 }, 'Parou em sete sinais e continuou acesa em todos.'],
      ['Secar o velho no sol', { k: 0.02, n: 1, d: 60 }, 'Secou em quarenta minutos. {c} almoçou olhando.'],
      ['Tirar o filtro', { k: 0.03, n: -2, d: 25 }, 'Respira melhor, engole poeira e pedrinha.']], [
      ['Cachimbo e vela novos', { k: 0.07, n: 1, d: 95 }, 'Custou menos que a sopa.'],
      ['Passar fita isolante boa', { k: 0.02, d: 45 }, 'Segura até a próxima chuva.'],
      ['Trocar a bobina e tudo em volta', { k: 0.18, n: -2, d: 93 }, 'Resolveu, junto com três coisas que estavam boas.']]],
    entrega: { t: '{c} não pode ficar sem a moto na hora do jantar, que é quando paga melhor. São cinco e meia.', ops: [
      ['Passar na frente dos outros', { n: 2, e: 3 }, 'Às seis e dez estava na rua. Um cliente de terno perguntou por que esperou.'],
      ['Entregar às oito', { k: 0.02 }, 'Pegou só a sobremesa da cidade.'],
      ['Emprestar a sua', { n: 4, e: 3 }, 'Voltou à meia-noite, com uma pizza para você.', c => c.r.veiculos.length > 0]] },
    volta: { t: '{c} juntou onze entregadores e quer um preço para o grupo. O dinheiro deles é curto, e o pneu também.', ops: [
      ['Fazer um preço de grupo', { k: 0.15, n: 4 }, 'As onze motos entram às segundas de manhã, quando ninguém pede comida.'],
      ['Ensinar o básico numa segunda', { n: 3, f: 3 }, 'Aprenderam a esticar corrente e a desconfiar de vela preta.'],
      ['Preço normal', { k: 0.2, n: -1 }, 'Vieram quatro.']] },
    quebrou: 'Apagou no sinal da avenida, com a sopa. {c} tomou a sopa ali mesmo.' }
];

/** O que acontece na oficina além do carro da vez. {q} é alguém da sua vida; {m} manda na oficina (se ela não é sua); {p} é o aprendiz. */
export const CASOS_CARRO71: Caso71x[] = [
  { id: 'vareta', quando: c => !c.dono && c.anos < 6, t: '{m} encosta uma chave de fenda no motor e a orelha no cabo', s: 'Diz que assim se escuta a doença. Você só escutou motor.', ops: [
    ['Pedir para aprender, depois do expediente', { n: 3, e: 2, f: 2 }, 'Foram três semanas até ouvir a diferença. Agora você não consegue mais não ouvir.'],
    ['Comprar um estetoscópio', { k: -0.05, n: 2 }, '{m} usou, gostou e nunca mais devolveu.'],
    ['Fingir que ouviu', { n: -1, f: 1 }, '{m} perguntou qual cilindro. Você disse três. O motor tinha dois.']] },
  { id: 'usada', quando: c => !c.dono, t: '{m} manda montar uma peça usada e lançar como nova', s: 'O cliente está na sala, lendo uma revista de dois anos atrás.', ops: [
    ['Dizer que só monta se o cliente souber', { n: -1, f: 3 }, 'O cliente aceitou a usada, com desconto. {m} passou dois dias calado e depois passou a avisar.'],
    ['Montar a nova e brigar depois', { n: 1, e: 4 }, 'A briga foi curta. A peça está rodando até hoje.'],
    ['Montar a usada e calar', { k: 0.08, n: -3, e: 3 }, 'A revista ganhou mais um leitor em quarenta dias: o mesmo cliente.']] },
  { id: 'ferramentas', peso: 3, quando: c => !c.dono && longe(c, 5), t: '{m} vai parar e quer passar as ferramentas adiante', s: 'São quarenta anos de chaves, cada uma com o desenho dela na parede.', ops: [
    ['Comprar o painel inteiro', { k: -1.2, fe: 1, f: 4 }, 'Você copiou os contornos na sua parede. Falta uma chave de treze: sempre falta.'],
    ['Ficar com as cinco que usa mais', { k: -0.25, n: 1 }, '{m} escolheu junto e pôs uma sexta no bolso do seu macacão.'],
    ['Deixar para outra pessoa', { f: -2 }, 'Foram para um rapaz de outra cidade. A parede ficou com os desenhos.']] },
  { id: 'hora_extra', quando: c => !c.dono && !!c.filho, q: c => c.filho, t: 'É sábado, a oficina lotou, e {q} tem um compromisso com você às três', s: '{m} pediu "só mais um". O mais um está sem câmbio.', ops: [
    ['Ir embora às duas e meia', { n: -1, l: 7, f: 3 }, 'Você chegou com graxa na testa. {q} achou que fazia parte.'],
    ['Ficar e receber dobrado', { k: 0.12, l: -5, e: 2 }, 'O câmbio ficou pronto às sete. {q} já dormia.'],
    ['Levar {q} para a oficina', { l: 4, n: 1 }, '{q} separou parafusos por tamanho e cobrou um sorvete.']] },
  { id: 'aprendiz', peso: 4, quando: c => !c.aprendiz && c.anos >= 1, t: '{p} aparece na porta e pergunta se tem serviço', s: 'Nunca trocou um pneu, mas desmontou o liquidificador de casa. Montou também, com três parafusos de sobra.', ops: [
    ['Ensinar do começo', { n: 1, e: 3, ap: 1 }, '{p} começou varrendo e perguntando. Pergunta mais do que varre.'],
    ['Pedir para trazer o liquidificador', { f: 2, ap: 1 }, 'Vocês acharam o lugar dos três parafusos. O serviço começou ali.'],
    ['Dizer que não há vaga', { e: -1 }, '{p} agradeceu e atravessou a rua, para a oficina da frente.']] },
  { id: 'ap_oleo', quando: c => c.aprendiz, t: '{p} trocou o óleo e esqueceu de pôr o novo', s: 'Percebeu na saída, correndo atrás do carro com o galão na mão.', ops: [
    ['Conferir junto tudo o que {p} fez na semana', { n: 1, e: 2 }, 'Só faltava aquilo. {p} escreveu "ÓLEO" na mão, com caneta, por um mês.'],
    ['Criar a regra: quem tira, põe a etiqueta', { n: 3 }, 'A etiqueta fica no volante. Já salvou você também, mas ninguém precisa saber.'],
    ['Dar uma bronca na frente de todos', { n: -1, e: 3 }, '{p} não errou mais o óleo. Também parou de perguntar.']] },
  { id: 'ap_ouve', quando: c => c.aprendiz && longe(c, 3), t: '{p} diz que o defeito é outro. E acha que você errou', s: 'Falou baixo, longe do cliente, com a peça na mão.', ops: [
    ['Testar a ideia de {p}', { n: 3, f: 3 }, '{p} tinha razão. Você contou isso ao cliente com o nome de {p} na frase.'],
    ['Pedir que explique primeiro', { n: 2 }, 'Na metade da explicação, os dois viram que era uma terceira coisa.'],
    ['Seguir com a sua', { n: -2, e: 2 }, 'Você montou, testou, desmontou. {p} não disse nada, muito alto.']] },
  { id: 'ap_convite', quando: c => c.aprendiz && longe(c, 4), t: 'Uma concessionária chamou {p}', s: 'Paga mais, tem ar-condicionado e uniforme sem mancha.', ops: [
    ['Dizer para ir e deixar a porta aberta', { f: 2, n: 1, ap: -1 }, '{p} foi. Às sextas, passa aqui para contar o que aprendeu e sujar a roupa.'],
    ['Cobrir uma parte do salário', { k: -0.4, n: 3 }, '{p} ficou. No dia seguinte, chegou antes de você.'],
    ['Oferecer o banco de trás de um projeto', { n: 2, e: 2 }, 'Vocês compraram um motor quebrado para abrir aos sábados. {p} ficou pelo motor.']] },
  { id: 'cunhado', quando: c => !!c.amor, q: c => c.amor, t: 'A família de {q} descobriu que você conserta carro', s: 'Domingo, no almoço, havia quatro capôs abertos na calçada.', ops: [
    ['Olhar os quatro depois da sobremesa', { l: 5, e: 4 }, 'Um era a bateria, dois eram nada, e o quarto era o tio que queria conversar.'],
    ['Atender na oficina, com preço de família', { k: 0.1, l: 1 }, 'Vieram dois. Os outros dois sararam sozinhos.'],
    ['Pedir a {q} que explique que domingo é domingo', { l: -2, f: 3 }, '{q} explicou. A tia respondeu com um suspiro de oito segundos.']] },
  { id: 'meu_carro', quando: c => !!c.r.carro && longe(c, 2), t: 'O seu próprio carro faz um barulho há sete meses', s: 'Todo mundo na rua sabe onde você trabalha.', ops: [
    ['Consertar no sábado, com capricho', { k: -0.08, n: 2, f: 3 }, 'Levou vinte minutos. Sete meses de vergonha, vinte minutos.'],
    ['Aumentar o rádio', { f: 1, n: -1 }, 'A música é boa. O barulho acompanha no contratempo.'],
    ['Dar para {p} praticar', { n: 1, e: 1 }, '{p} achou o barulho e mais três. O carro agora assusta pelo silêncio.', c => c.aprendiz]] },
  { id: 'cao', quando: c => c.dono || c.anos >= 2, t: 'Um cachorro de rua escolheu a oficina', s: 'Dorme no pneu do canto e só late para carro com defeito. Ou late para todos, o que dá no mesmo.', ops: [
    ['Pagar vacina e banho', { k: -0.07, n: 2, f: 5 }, 'Ganhou coleira, crachá e o cargo de porteiro.'],
    ['Achar uma casa para ele', { n: 1, f: 2 }, 'Foi com a dona de um sedã. Late quando passam aqui na frente.'],
    ['Deixar que ele decida', { f: 2 }, 'Ele decide todo dia, às sete, em cima do mesmo pneu.']] },
  { id: 'elevador', peso: 3, quando: c => c.dono, t: 'Um elevador usado, quase novo, por metade do preço', s: 'Com ele, cabem dois carros no alto. A oficina que está vendendo faliu na semana passada.', ops: [
    ['Comprar, com a revisão do fabricante', { k: -1.3, fe: 1, n: 2 }, 'O segundo carro subiu numa terça. Você olhou os dois de baixo, como quem olha estrelas.'],
    ['Alugar um por mês', { k: -0.3, n: 2 }, 'O aluguel dói menos e dói sempre.'],
    ['Continuar com um só', { e: 1 }, 'A fila continua na calçada, tomando sol.']] },
  { id: 'fiado', quando: c => c.dono, t: 'A gaveta tem catorze contas de gente que ia pagar "sexta"', s: 'Uma delas é de uma sexta de três anos atrás.', ops: [
    ['Ligar para um por um, sem brigar', { k: 0.3, e: 4 }, 'Nove pagaram, quatro pediram outra sexta, e um atendeu fingindo ser o irmão.'],
    ['Trocar dívida por serviço', { k: 0.1, n: 2 }, 'O pintor pintou, a costureira fez capas, e o poeta declamou.'],
    ['Rasgar as antigas e só fazer com sinal', { n: 1, f: 3, e: -3 }, 'A gaveta agora guarda parafusos, que são mais confiáveis.']] },
  { id: 'rival', quando: c => c.dono, t: 'Abriram uma rede de oficinas a duas quadras, com café e promoção de óleo', s: 'O café é bom. Você foi conferir, de boné.', ops: [
    ['Mostrar a peça trocada a cada cliente', { n: 4, e: 2 }, 'As peças velhas numa sacolinha, com o nome do carro. Virou a sua marca.'],
    ['Baixar o preço do óleo', { k: -0.2, n: 2 }, 'O óleo empata, e o resto vem junto.'],
    ['Pegar os carros que eles não pegam', { n: 3, k: 0.1 }, 'Eles mandam para cá tudo o que tem mais de dez anos. Com o café.']] },
  { id: 'imposto', quando: c => c.dono, q: c => c.amor ?? c.idoso, t: '{q} perguntou quanto a oficina dá por mês. Você não soube responder', s: 'A contabilidade é uma caixa de sapato. Número quarenta e um.', ops: [
    ['Passar um domingo com {q} e a caixa', { l: 5, e: 2, k: 0.15 }, 'Vocês acharam duas contas pagas em dobro e um ingresso de cinema.'],
    ['Contratar quem saiba', { k: -0.2, n: 1, e: -4 }, 'A contadora olhou a caixa e pediu um copo d’água.'],
    ['Comprar uma caixa maior', { f: 1, l: -2 }, 'Quarenta e quatro. {q} não riu.']] }
];
