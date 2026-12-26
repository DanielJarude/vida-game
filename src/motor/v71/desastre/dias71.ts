/**
 * VIDA 71 · os dias do desastre: quem ficou ilhado no oitavo andar, sem luz depois do vento, no calor, na fumaça ou com a
 * torneira seca. Duas ou três reservas, duas coisas por dia, e a lista sai de quem mora na casa.
 */
import { listaNatural } from '../../texto';
import { idadePessoa } from '../../nucleo';
import { bocas71, eu71, quem71, Quem71, type Ctx71 } from './ctx71';
import type { Efeito70 } from '../../v70/efeitos70';
import type { Forma71 } from './tipos71';

export interface AcaoDia71 { id: string; rotulo: string; sobre: string; med: Record<string, number>; e?: Efeito70; conto: string; nao?: string; urge?: number }
type Jogo = 'casa' | 'calor' | 'fumaca' | 'seca';
export const jogoDosDias71 = (f: Forma71): Jogo => (f === 'calor' || f === 'fumaca' || f === 'seca' ? f : 'casa');
export const RESERVAS71: Record<Jogo, readonly { id: string; nome: string; cor: string }[]> = {
  casa: [{ id: 'agua', nome: 'Água limpa', cor: 'agua' }, { id: 'comida', nome: 'Comida', cor: 'comida' }, { id: 'luz', nome: 'Luz e pilha', cor: 'luz' }],
  calor: [{ id: 'agua', nome: 'Água', cor: 'agua' }, { id: 'folego', nome: 'O fôlego da casa', cor: 'folego' }],
  fumaca: [{ id: 'ar', nome: 'O ar de dentro', cor: 'ar' }, { id: 'folego', nome: 'O fôlego da casa', cor: 'folego' }],
  seca: [{ id: 'agua', nome: 'A caixa-d’água', cor: 'agua' }, { id: 'folego', nome: 'A paciência da casa', cor: 'folego' }]
};
export const TURNOS71 = (c: Ctx71): number => ({ agua: 2, ilhado: 4, tremor: 0, vento: 3, fogo: 0, fumaca: 3, calor: 4, seca: 5 })[c.x!.forma];
export const NOME_DO_TURNO71 = (f: Forma71): string => (f === 'seca' ? 'Mês' : 'Dia');

export function reservasIniciais71(c: Ctx71): Record<string, number> {
  const j = jogoDosDias71(c.x!.forma), kit = c.preparo.kit ? 18 : 0, fez = (id: string) => c.x!.feito.includes(id);
  if (j === 'casa') return { agua: 46 + kit + (fez('agua') ? 26 : 0), comida: 50 + kit + (fez('mercado') ? 24 : 0), luz: 52 + kit };
  if (j === 'calor') return { agua: 70, folego: 62 + (c.ar ? 14 : 0) + (c.preparo.sombra ? 12 : 0) };
  if (j === 'fumaca') return { ar: 60, folego: 68 };
  return { agua: 58 + (c.preparo.cisterna ? 30 : 0), folego: 70 };
}
/** O que o dia leva sozinho. Casa cheia bebe mais. */
export function gastoDoDia71(c: Ctx71): Record<string, number> {
  const n = Math.min(7, bocas71(c)), fraco = (c.bebe ? 1 : 0) + (c.velho ? 1 : 0) + (c.gravida ? 1 : 0);
  const j = jogoDosDias71(c.x!.forma);
  if (j === 'casa') return { agua: -(10 + 3 * n), comida: -(9 + 3 * n), luz: -(12 + (c.criancas.length ? 4 : 0)) };
  if (j === 'calor') return { agua: -(8 + 2 * n), folego: -(16 + 5 * fraco + (!c.casa && c.andar >= 4 ? 4 : 0) - (c.ar ? 6 : 0)) };
  if (j === 'fumaca') return { ar: -20, folego: -(12 + 5 * fraco) };
  return { agua: -(14 + 3 * n + (c.gado ? 6 : 0)), folego: -(9 + 2 * n) };
}

/** O que cabe a quem é criança: ajudar do seu tamanho, inventar o dia, cuidar de quem é menor. */
function deCrianca(c: Ctx71): AcaoDia71[] {
  const j = jogoDosDias71(c.x!.forma), out: AcaoDia71[] = [], r = c.responsavel, menor = c.R.mora.find(m => m.idade < c.R.idade && !m.p.especie)?.p, b = c.R.bichos[0];
  const por = (id: string, rotulo: string, sobre: string, med: Record<string, number>, conto: string, e?: Efeito70) => out.push({ id: `k_${id}`, rotulo, sobre, med, conto, e });
  if (j === 'casa') {
    por('panelas', 'Pôr as panelas na janela quando chove', 'Cada uma faz um som', { agua: 18 }, 'A leiteira fazia plim, a de feijão fazia plom. Encheram as duas.');
    por('vela', 'Ser o fiscal da vela', 'Uma por noite, e quem apaga é você', { luz: 18 }, 'Você apagou no horário, com duas testemunhas e um dedo molhado.');
    if (!c.casa) por('recado', 'Levar recado pela escada', 'De andar em andar, com a lanterna', { comida: 16, luz: -4 }, 'Você levou onze recados e voltou com bolacha. Todo mundo sabia o seu nome.', { feliz: 4 });
    else por('latas', 'Fazer a loja das latas', 'Contar, arrumar, cobrar em botões', { comida: 14 }, 'O almoço custou três botões. O troco, um.', { feliz: 3 });
    por('jogo', 'Inventar um jogo no escuro', 'As sombras valem ponto', { luz: -5 }, 'Ganhou quem fez o jacaré. Foi você, com o cotovelo.', { feliz: 6, a: 3 });
  } else if (j === 'calor') {
    por('leque', 'Fazer leques de papel para a casa', 'Um para cada um, com nome', { folego: 14 }, 'O seu tinha um dragão que soprava frio.', { feliz: 3 });
    por('gelo', 'Fazer picolé de suco', 'Com palito de verdade', { agua: -5, folego: 12 }, 'Os palitos eram colheres. Funcionou, e ninguém reclamou.', { feliz: 5 });
    por('garrafa', 'Encher as garrafas toda manhã', 'A sua tarefa, sem ninguém pedir', { agua: 20 }, 'Você encheu nove garrafas e pôs em fila, da maior para a menor.');
    por('chao', 'Dormir no chão da sala', 'O ladrilho é gelado', { folego: 13 }, 'O ladrilho deixou um quadriculado na sua bochecha até o almoço.');
  } else if (j === 'fumaca') {
    por('pano', 'Molhar os panos da janela', 'De manhã e de noite', { ar: 20 }, 'Os panos saíam brancos e voltavam cinza. Você guardou um para mostrar.');
    por('dentro', 'Montar um acampamento no quarto', 'Sem abrir a janela', { folego: 14 }, 'A barraca era o lençol, e a fogueira ninguém quis fazer.', { feliz: 5 });
    por('desenho', 'Desenhar o sol cor de laranja', 'Dá para olhar de frente', { folego: 8, ar: 4 }, 'A professora achou que você tinha errado a cor. Depois olhou pela janela.', { feliz: 4 });
  } else {
    por('banho', 'Bater o recorde do banho', 'Com alguém contando do lado de fora', { agua: 20 }, 'Um minuto e doze, com a orelha incluída.', { feliz: 4 });
    por('regar', 'Regar as plantas com a água da louça', 'Uma caneca para cada vaso', { agua: 12, folego: 6 }, 'A samambaia ficou com cheiro de prato e sobreviveu a todo mundo.');
    por('fila', 'Guardar lugar na fila da água', 'Com um livro ou uma pedra', { agua: 16 }, 'Você deixou uma pedra no seu lugar. A fila inteira respeitou a pedra.');
    por('cartaz', 'Fazer cartazes para as torneiras', 'Um em cada uma, com desenho', { agua: 12, folego: 4 }, 'O da pia dizia: "Olha lá, hein". Ficou anos.', { feliz: 4 });
    por('jogo', 'Inventar um domingo inteiro sem água', 'Teatro na sala, ingresso de papel', { folego: 18 }, 'A plateia tinha três pessoas e pediu bis.', { feliz: 6, a: 3 });
  }
  if (r) por('abraco', `Ficar no colo de ${quem71(c.v, r)}`, 'Sem falar nada', { [j === 'casa' ? 'luz' : 'folego']: 4 }, `${Quem71(c.v, r)} respirou fundo pela primeira vez no dia. Você contou.`, { a: 6, estresse: -5 });
  if (menor) por('menor', `Distrair ${menor.nome}`, 'Com a voz do urso', { [j === 'casa' ? 'luz' : 'folego']: 6 }, `O urso explicou tudo a ${menor.nome}, melhor do que os adultos tinham explicado a você.`, { feliz: 4 });
  if (b) por('bicho', `Dividir o lanche com ${b.nome}`, 'Escondido', { [j === 'casa' ? 'comida' : 'agua']: -5 }, `${b.nome} guardou segredo. O farelo, não.`, { feliz: 6, estresse: -2 });
  return out;
}

export function acoesDoDia71(c: Ctx71): AcaoDia71[] {
  const x = c.x!, j = jogoDosDias71(x.forma), out: AcaoDia71[] = [], n = bocas71(c), dia = x.turno;
  const fez = (id: string) => x.feito.includes(`d:${id}`), hoje = (id: string) => x.feito.includes(`d:${id}@${dia}`);
  /** `sempre`: pode de novo noutro dia. */
  const por = (a: AcaoDia71, sempre = false) => { if (sempre ? !hoje(a.id) : !fez(a.id)) out.push(a); };
  const baixo = (k: string) => (x.med[k] ?? 0) < 30 ? 3 : 0;
  if (c.crianca) return deCrianca(c).filter(a => !hoje(a.id)).slice(0, 6);
  if (j === 'casa') {
    const emCima = x.forma === 'agua';
    if (dia === 0 && x.forma === 'ilhado') {
      por({ id: 'encher', rotulo: 'Encher tudo antes de a bomba parar', sobre: 'Banheira, balde, panela', med: { agua: 34 }, conto: 'A água acabou no meio do último balde. Valeu cada panela.', urge: 5 });
      if (c.carro) por({ id: 'garagem', rotulo: `Tirar ${c.carro} da garagem`, sobre: 'O subsolo enche primeiro', med: {}, conto: `${c.carro.charAt(0).toUpperCase()}${c.carro.slice(1)} ficou em cima da calçada da praça. No subsolo, doze carros boiaram.`, urge: 5 });
    }
    por({ id: 'chuva', rotulo: 'Juntar água da chuva', sobre: c.casa ? 'Uma lona na janela e um balde' : 'Um lençol na varanda, um balde embaixo', med: { agua: 20 }, conto: 'O primeiro balde veio com gosto de telhado. Fervido, passou.', urge: baixo('agua') }, true);
    if (c.gas) por({ id: 'ferver', rotulo: 'Ferver a água turva', sobre: 'Gasta gás e paciência', med: { agua: 14, luz: -3 }, conto: 'Dez minutos de fervura, meia hora esperando esfriar. A sede ensina a esperar.', urge: baixo('agua') + (c.bebe ? 2 : 0) }, true);
    if (x.forma === 'ilhado') por({ id: 'escada', rotulo: 'Trocar na escada', sobre: 'Cada andar tem uma coisa sobrando', med: { comida: 18, luz: 8 }, e: { feliz: 3 }, conto: 'Arroz por pilha, pilha por fralda, fralda por notícia. A escada virou feira.', urge: baixo('comida') }, true);
    else por({ id: 'despensa', rotulo: emCima ? 'Descer com água na cintura até a despensa' : 'Inventar almoço com o que ficou', sobre: emCima ? 'As latas de cima estão secas' : 'O que estraga, primeiro', med: { comida: 22 }, e: emCima ? { saude: -2 } : { feliz: 2 }, conto: emCima ? 'Voltou com quatro latas sem rótulo. O jantar foi surpresa.' : 'Macarrão com ervilha de aniversário, à luz de vela de aniversário.', urge: baixo('comida') }, true);
    por({ id: 'pilha', rotulo: c.celular ? 'Desligar os celulares e ligar um só por dia' : 'Uma vela por noite, num cômodo só', sobre: n > 1 ? 'Todo mundo junto' : 'A luz tem de durar', med: { luz: 20 }, e: { a: 1 }, conto: c.celular ? 'Dez minutos de celular por dia, em pé, no canto da janela onde pega.' : 'A casa inteira coube num quarto, e as sombras também.', urge: baixo('luz') }, true);
    if (c.x!.forma === 'ilhado' && c.carro) por({ id: 'bateria', rotulo: 'Carregar o celular na bateria do carro', sobre: fez('garagem') ? 'Uma volta pela água até a praça' : 'O carro ficou na garagem alagada', med: { luz: 24 }, conto: 'Quinze vizinhos fizeram fila com o carregador na mão.', nao: fez('garagem') ? undefined : 'O carro não foi salvo a tempo' });
    if (c.bebe) por({ id: 'fralda', rotulo: `Lavar as fraldas de ${c.bebe.nome}`, sobre: 'Gasta água; sem isso, assadura', med: { agua: -9 }, e: { a: 3, estresse: -2 }, conto: `As fraldas secaram na corda da sala. ${c.bebe.nome} bateu palma para elas.`, urge: 2 }, true);
    if (c.velho) por({ id: 'velho', rotulo: `Fazer companhia a ${quem71(c.v, c.velho)}`, sobre: 'O escuro confunde quem já é velho', med: { luz: -4 }, e: { a: 5, feliz: 2 }, conto: `${Quem71(c.v, c.velho)} contou de uma enchente que ninguém na família conhecia, com nome, ano e o que a água levou.`, urge: 1 });
    if (c.criancas[0]) por({ id: 'brincar', rotulo: `Inventar uma brincadeira com ${listaNatural(c.criancas.slice(0, 2).map(p => p.nome))}`, sobre: 'O tédio também sobe', med: { luz: -5 }, e: { a: 4, feliz: 4 }, conto: 'Pescaria pela janela, com barbante e ímã. Pegaram uma tampinha e uma chave que não era de ninguém.' });
    if (c.R.so) por({ id: 'corredor', rotulo: c.casa ? 'Conversar com a janela do vizinho' : 'Sentar no corredor', sobre: 'Dois dias sem falar com ninguém pesam', med: { luz: 3 }, e: { feliz: 5, estresse: -4 }, conto: 'Você ficou para uma palavra e ficou três horas.', urge: 2 });
    if (c.cao) por({ id: 'cao', rotulo: `Descer com ${c.cao.nome} no colo`, sobre: c.andar >= 3 ? `${c.andar} andares, ida e volta` : 'Até o degrau seco', med: { luz: -3 }, e: { feliz: 3, saude: -2 }, conto: `No degrau seco, ${c.cao.nome} olhou a rua inteira debaixo d’água e desistiu de entender.` });
    if (c.gato) por({ id: 'gato', rotulo: `Rasgar jornal para a caixa de ${c.gato.nome}`, sobre: 'A areia acabou, e gato não espera', med: {}, e: { a: 2, estresse: -3 }, conto: `${c.gato.nome} cheirou, cavou a página de esportes e aprovou.`, urge: 1 });
    if (x.forma === 'ilhado' && c.andar >= 6) por({ id: 'corda', rotulo: 'Descer uma cesta pela janela', sobre: `${c.andar} andares de corda de varal`, med: { comida: 14 }, e: { feliz: 3 }, conto: 'O barco pôs pão na cesta. Na subida, o quarto andar tirou um e deixou uma laranja.', urge: 1 });
    if (x.forma === 'ilhado' && c.andar <= 3) por({ id: 'marca', rotulo: 'Riscar o nível da água no degrau', sobre: 'Para saber se sobe ou desce', med: { luz: -2 }, e: { estresse: -5 }, conto: 'O risco da manhã ficou seco à tarde. Você chamou o andar inteiro para ver um degrau.', urge: 2 });
    if (c.oficio === 'saude') por({ id: 'of_saude', rotulo: 'Passar de porta em porta medindo pressão', sobre: 'Souberam da sua profissão', med: { luz: -5, comida: 8 }, e: { feliz: 5, estresse: 3 }, conto: 'Onze braços, um aparelho e uma lista de quem toma o quê. Pagaram em café e bolacha.', urge: 3 });
    if (c.oficio === 'resgate') por({ id: 'of_resgate', rotulo: 'Ensinar os vizinhos a dar o nó certo', sobre: 'A corda segura quem desce', med: { comida: 10 }, e: { feliz: 5 }, conto: 'No fim da tarde, oito pessoas sabiam o nó, e uma ficou amarrada ao corrimão.', urge: 3 });
    if (c.oficio === 'ensino') por({ id: 'of_ensino', rotulo: c.casa ? 'Dar aula na varanda' : 'Dar aula no patamar da escada', sobre: 'As crianças estão soltas há dois dias', med: { luz: -3, comida: 8 }, e: { feliz: 6 }, conto: 'O tema era o rio. Ninguém faltou, porque não havia para onde ir.', urge: 3 });
    if (c.oficio === 'rua') por({ id: 'of_rua', rotulo: 'Consertar a bomba com o que houver', sobre: 'Você já fez pior com menos', med: { agua: 20 }, e: { saude: -1, feliz: 3 }, conto: 'Arame, câmara de pneu e uma palavra feia. A bomba tossiu e puxou água por uma hora.', urge: 3 });
  } else if (j === 'calor') {
    if (c.oficio === 'saude') por({ id: 'of_saude', rotulo: 'Visitar os idosos da rua com um termômetro', sobre: 'Você sabe reconhecer quem está mal', med: { folego: -4, agua: -4 }, e: { feliz: 6, estresse: 2 }, conto: 'Na quarta porta, você mandou deitar, molhar a nuca e chamar o filho. Era cedo ainda, e bastou.', urge: 2 });
    if (c.oficio === 'rua' || c.oficio === 'resgate') por({ id: 'of_rua', rotulo: 'Pedir para trocar o turno para a madrugada', sobre: 'O trabalho é debaixo do sol', med: { folego: 15 }, e: { estresse: -2 }, conto: 'Às quatro da manhã, a rua era fresca e era sua.', urge: 3 });
    if (c.gato) por({ id: 'gato', rotulo: `Deitar onde ${c.gato.nome} deitou`, sobre: 'Gato acha o lugar mais fresco da casa', med: { folego: 9 }, e: { feliz: 3 }, conto: `Era atrás da porta do banheiro. ${c.gato.nome} não gostou de dividir a descoberta.` });
    por({ id: 'gelo', rotulo: 'Congelar garrafas para a noite', sobre: 'Uma ao pé de cada cama', med: { agua: -5, folego: 12 }, conto: 'Cada um dormiu abraçado a uma garrafa. De manhã, bebeu-se a garrafa.', nao: c.geladeira ? undefined : 'Não há geladeira em casa', urge: baixo('folego') }, true);
    por({ id: 'sombra', rotulo: 'Fechar tudo ao meio-dia e abrir à noite', sobre: 'Lençol molhado na janela', med: { folego: 14 }, conto: 'De dia, a casa virou caverna. À noite, abriu os olhos.', urge: baixo('folego') });
    por({ id: 'agua', rotulo: 'Buscar água na bica', sobre: 'Cedo, antes da fila', med: { agua: 24 }, conto: 'Às cinco da manhã, a fila já tinha apelidos.', urge: baixo('agua') }, true);
    if (c.ar) por({ id: 'ar', rotulo: 'Ligar o ar num quarto só, com todos dentro', sobre: `${n} ${n > 1 ? 'colchões' : 'colchão'} e uma porta fechada`, med: { folego: 20 }, e: { custo: 120, a: 1 }, conto: n > 1 ? 'Dormiram todos como sardinhas frias. Alguém falou dormindo, e ninguém confessou.' : 'Você dormiu doze horas. A conta chegou depois.', nao: dia === 2 ? 'A luz caiu no bairro inteiro' : undefined }, true);
    if (c.velho) por({ id: 'velho', rotulo: `Molhar os pés de ${quem71(c.v, c.velho)}`, sobre: 'Bacia, de hora em hora', med: { agua: -4, folego: 11 }, e: { a: 4 }, conto: `${Quem71(c.v, c.velho)} disse que era frescura e pediu mais água.`, urge: 2 }, true);
    if (c.bebe) por({ id: 'bebe', rotulo: `Dormir com ${c.bebe.nome} no chão da cozinha`, sobre: 'O ladrilho é o lugar mais fresco', med: { folego: 12 }, e: { a: 4, saude: -1 }, conto: `${c.bebe.nome} dormiu a noite toda. Você tem o desenho do ladrilho nas costas.`, urge: 2 }, true);
    if (c.gravida) por({ id: 'gravida', rotulo: c.gravida === 'eu' ? 'Parar de trabalhar ao meio-dia' : `Convencer ${c.gravida.nome} a parar ao meio-dia`, sobre: 'O calor pesa por dois', med: { folego: 12 }, e: { estresse: -2 }, conto: 'Pés para cima, ventilador na cara, novela sem som.', urge: 2 });
    por({ id: 'piscina', rotulo: c.v.moradia.padrao >= 5 && c.casa ? 'Passar a tarde na piscina' : 'Passar a tarde num lugar fresco', sobre: c.v.moradia.padrao >= 5 && c.casa ? 'A água também esquentou, e ainda serve' : c.ano >= 1970 ? 'A biblioteca, o mercado, a igreja' : 'A igreja, de pedra', med: { folego: 13 }, e: { feliz: 3 }, conto: c.v.moradia.padrao >= 5 && c.casa ? 'Ninguém saiu da água até escurecer.' : `Você leu a mesma página onze vezes, ${eu71(c, 'grato', 'grata')} pela parede grossa.` });
    if (c.criancas[0]) por({ id: 'mangueira', rotulo: `Banho de mangueira com ${c.criancas[0].nome}`, sobre: 'Dez minutos', med: { agua: -12, folego: 10 }, e: { a: 5, feliz: 4 }, conto: `${c.criancas[0].nome} molhou você, o portão e o carteiro, que agradeceu.` });
  } else if (j === 'fumaca') {
    por({ id: 'vedar', rotulo: 'Vedar as frestas com pano molhado', sobre: 'Porta, janela, ralo', med: { ar: 24 }, conto: 'A casa ficou com cheiro de pano, que é melhor que cheiro de fogo.', urge: baixo('ar') });
    por({ id: 'bacia', rotulo: 'Pôr bacias de água nos quartos', sobre: 'O ar seco arranha', med: { ar: 10, folego: 6 }, conto: 'De manhã, cada bacia tinha uma nata cinza. Era o que não foi para o peito.' }, true);
    por({ id: 'mascara', rotulo: c.ano >= 2020 ? 'Achar as máscaras no fundo da gaveta' : 'Fazer máscara de pano úmido', sobre: 'Para ir e voltar', med: { folego: 13 }, conto: c.ano >= 2020 ? 'Estavam onde você jurou que nunca mais ia procurar.' : 'Todo mundo parecia assaltante de trem.', urge: baixo('folego') });
    por({ id: 'dentro', rotulo: 'Não sair de casa hoje', sobre: c.v.trabalho.atual ? 'O dia de trabalho se perde' : 'O dia inteiro de janela fechada', med: { folego: 12, ar: 4 }, e: c.v.trabalho.atual ? { custo: 90 } : { feliz: -1 }, conto: 'Do lado de dentro, o sol era uma moeda laranja que dava para olhar de frente.' }, true);
    if (c.velho) por({ id: 'velho', rotulo: `Sentar ${quem71(c.v, c.velho)} para dormir`, sobre: 'Três travesseiros nas costas', med: { folego: 12 }, e: { a: 4 }, conto: `${Quem71(c.v, c.velho)} dormiu como rei em trono e roncou como súdito.`, urge: 2 });
    if (c.bebe) por({ id: 'bebe', rotulo: `Levar ${c.bebe.nome} para o cômodo mais limpo`, sobre: 'Longe da rua, com a porta fechada', med: { folego: 13 }, e: { a: 3 }, conto: `${c.bebe.nome} ganhou o melhor quarto da casa. Não devolveu.`, urge: 2 });
    if (c.casa) por({ id: 'telhado', rotulo: 'Varrer a cinza do telhado e da calha', sobre: 'Se chover, vira cimento', med: { ar: 12 }, e: { saude: -2 }, conto: 'Você desceu com a cara de um limpador de chaminé.' });
    if (c.cao) por({ id: 'cao', rotulo: `Passear com ${c.cao.nome} só na esquina`, sobre: 'Duas voltas curtas em vez de uma longa', med: { folego: 6 }, e: { feliz: 3 }, conto: `${c.cao.nome} espirrou onze vezes e quis ir mais longe.` });
  } else {
    if (c.oficio === 'ensino') por({ id: 'of_ensino', rotulo: 'Levar a conta da água para a sala de aula', sobre: 'Cada turma mede a própria casa', med: { folego: 9 }, e: { feliz: 5 }, conto: 'Um aluno descobriu uma torneira pingando na sala da direção.', urge: 1 });
    if (c.oficio === 'rua') por({ id: 'of_rua', rotulo: 'Caçar vazamento na rua, com a sua ferramenta', sobre: 'O cano pinga antes do relógio', med: { agua: 15 }, e: { saude: -1, feliz: 3 }, conto: 'Era embaixo da calçada do número 40. A rua ganhou meia hora de água por dia.', urge: 1 });
    if (c.gato) por({ id: 'gato', rotulo: `Pôr a tigela de ${c.gato.nome} embaixo da torneira que pinga`, sobre: 'Nada se perde', med: { agua: 4 }, e: { feliz: 2 }, conto: `${c.gato.nome} preferiu beber direto do pingo, com a cabeça torta.` });
    por({ id: 'reuso', rotulo: 'A água do banho vira descarga', sobre: 'Bacia embaixo do chuveiro', med: { agua: 22 }, conto: 'A bacia tem dono e lugar. Ninguém mais chuta por acidente.', urge: 2 });
    por({ id: 'pipa', rotulo: 'Comprar um caminhão-pipa', sobre: 'O preço sobe toda semana', med: { agua: 38 }, e: { custo: 320 + 60 * dia }, conto: 'O caminhão encheu a caixa em nove minutos. A rua inteira ficou ouvindo.', nao: c.R.idade < 18 ? 'Isso é com os adultos da casa' : undefined, urge: baixo('agua') }, true);
    por({ id: 'fila', rotulo: 'Buscar água na fila', sobre: c.carro ? 'Doze garrafas no carro' : 'Dois baldes por viagem', med: { agua: c.carro ? 26 : 16 }, e: { saude: c.carro ? 0 : -2 }, conto: 'Você conhece agora o joelho, o neto e a receita de cada um da fila.', urge: baixo('agua') }, true);
    por({ id: 'escala', rotulo: n > 1 ? 'Fazer a escala do banho' : 'Banho de caneca', sobre: n > 1 ? 'Cada um com o seu dia' : 'Três canecas, nesta ordem', med: { agua: 16, folego: n > 1 ? -4 : 2 }, conto: n > 1 ? 'Houve um protesto por escrito, preso na porta do banheiro.' : 'A terceira caneca é a melhor. É preciso merecer.' });
    por({ id: 'festa', rotulo: n > 1 ? 'Um domingo sem falar de água' : 'Um dia longe da torneira', sobre: 'Baralho, bolo sem calda', med: { folego: 20 }, e: { feliz: 4, a: 2 }, conto: 'O bolo ficou seco. Ninguém disse a palavra.', urge: baixo('folego') }, true);
    if (c.velho) por({ id: 'velho', rotulo: `Perguntar a ${quem71(c.v, c.velho)} como era antes`, sobre: 'Antes da torneira', med: { agua: 10, folego: 8 }, e: { a: 5 }, conto: `${Quem71(c.v, c.velho)} lavou a louça de seis pessoas com duas canecas, só para mostrar.` });
    if (c.gado) por({ id: 'gado', rotulo: 'Levar os bichos ao açude do vizinho', sobre: 'Uma légua, dia sim, dia não', med: { agua: 14 }, e: { saude: -3 }, conto: 'Os bichos aprenderam o caminho no terceiro dia e passaram a ir na sua frente.', urge: 2 }, true);
    if (c.dono && c.casa && !c.preparo.cisterna) por({ id: 'calha', rotulo: 'Pôr calha e tambor para quando chover', sobre: 'Se chover', med: { agua: 6, folego: 8 }, e: { custo: 280 }, conto: 'Passou três semanas vazio. Choveu numa quinta, às quatro da manhã, e a casa toda foi ouvir o tambor encher.', nao: c.R.idade < 18 ? 'Isso é com os adultos da casa' : undefined });
    if (c.criancas[0]) por({ id: 'jogo', rotulo: `Dar a ${c.criancas[0].nome} o cargo de fiscal`, sobre: 'Com apito', med: { agua: 12, folego: 5 }, e: { a: 5 }, conto: `${c.criancas[0].nome} multou a casa inteira, inclusive o cachorro.`.replace(', inclusive o cachorro', c.cao ? `, inclusive ${c.cao.nome}` : ' e uma visita') });
    if (c.bebe) por({ id: 'bebe', rotulo: `Guardar um galão só para ${c.bebe.nome}`, sobre: 'Ninguém mexe, nem com sede', med: { agua: -6, folego: 14 }, e: { a: 3, estresse: -3 }, conto: 'O galão ficou em cima do armário com um laço vermelho. Ninguém mexeu.', urge: 1 });
  }
  return out.map((a, k) => ({ a, k })).sort((p, q) => Number(!!p.a.nao) - Number(!!q.a.nao) || (q.a.urge ?? 0) - (p.a.urge ?? 0) || p.k - q.k).slice(0, 7).map(o => o.a);
}

/** Quando uma reserva acaba: o que acontece, sem perda que não volte. */
export function faltou71(c: Ctx71, k: string): { texto: string; e: Efeito70; repoe: number } {
  const p = c.velho ?? c.bebe ?? c.criancas[0], nome = p ? quem71(c.v, p) : 'você';
  if (k === 'agua') return c.x!.forma === 'seca' ? { texto: 'A caixa secou. Um vizinho passou a mangueira por cima do muro, de noite, sem dizer nada.', e: { estresse: 7, feliz: -2 }, repoe: 26 } : { texto: `A água acabou. ${p && idadePessoa(c.v, p) < 90 ? `${nome.charAt(0).toUpperCase()}${nome.slice(1)}` : 'Alguém'} ficou com o último copo, e ${c.x!.forma === 'vento' ? 'a vizinha de trás' : 'o barco'} trouxe dois galões à noite.`, e: { saude: -4, estresse: 7 }, repoe: 28 };
  if (k === 'comida') return { texto: 'Não havia mais nada na despensa. Uma cesta subiu por corda pela janela, com pão e um bilhete sem nome.', e: { estresse: 6, feliz: -1 }, repoe: 28 };
  if (k === 'luz') return { texto: 'A última pilha acabou às oito da noite. Contaram histórias até o sono, porque era o que havia.', e: { estresse: 4, feliz: 1 }, repoe: 18 };
  if (k === 'ar') return { texto: 'A fumaça venceu as frestas. Vocês passaram a noite com a cara no pano molhado.', e: { saude: -5, estresse: 5 }, repoe: 28 };
  if (c.x!.forma === 'seca') return { texto: 'A casa explodiu por causa de um copo na pia. Gritou-se o que era da seca e o que não era.', e: { estresse: 6, feliz: -4, a: -4 }, repoe: 30 };
  return { texto: p ? `${nome.charAt(0).toUpperCase()}${nome.slice(1)} passou mal. Foram uma noite no soro e dois dias de repouso, e ficou bem.` : `Você passou mal na cozinha. Foram uma noite no soro e dois dias de repouso, e ficou ${eu71(c, 'inteiro', 'inteira')}.`, e: { saude: p ? -1 : -6, estresse: 9, custo: 260 }, repoe: 32 };
}
export const pessoaDosDias71 = (c: Ctx71) => c.velho ?? c.bebe ?? c.criancas[0] ?? c.par ?? c.responsavel;
