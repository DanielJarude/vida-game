/** VIDA 71.1 · os textos dos presentes grandes: o que a pessoa diz ao receber, o que vem anos depois e o que oferecem a você. */
import type { Bem, Imovel, Pessoa, Vida, Vinculo } from '../../tipos';
import type { Dado711, Destino711 } from '../presentes711';

export interface Ctx711 {
  v: Vida; p: Pessoa; vin: Vinculo; d: Dado711; b?: Bem; i: number; n: string;
  /** Concordância com quem ganhou, e com a coisa. */
  g: (m: string, f: string, x?: string) => string; c: (m: string, f: string) => string;
  /** "a casa de dois quartos", "o Fiat Uno". */
  o: string; anos: number; perto: boolean; par?: Pessoa; filhos: number; cidade: string;
  laco: 'pais' | 'avo' | 'filho' | 'irmao' | 'par' | 'amigo' | 'parente';
}
const casa = (c: Ctx711) => c.b as Imovel;
/** Bicicleta e patinete; moto; carro: cada um tem os seus textos. */
const leve = (c: Ctx711) => /^bike/.test(c.b?.modeloId ?? ''), moto = (c: Ctx711) => /^moto/.test(c.b?.modeloId ?? ''), carro = (c: Ctx711) => !leve(c) && !moto(c);

/** Na hora. O primeiro que servir, entre os mais específicos; empate, a semente escolhe. */
export const REACOES711: { tipo: Dado711['tipo']; quando: (c: Ctx711) => boolean; t: (c: Ctx711) => string }[] = [
  { tipo: 'veiculo', quando: c => leve(c) && c.i < 16, t: c => `${c.n} não quis descer mais. Deu a volta no quarteirão até escurecer, e no dia seguinte antes do café.` },
  { tipo: 'veiculo', quando: c => leve(c) && c.i >= 60, t: c => `${c.n} perguntou se você queria ver um osso quebrado. Dez minutos depois estava na esquina, devagar, cumprimentando todo mundo.` },
  { tipo: 'veiculo', quando: c => leve(c) && c.filhos > 0, t: c => `${c.n} mal encostou n${c.o}: as crianças chegaram antes. Ficou combinado um rodízio, que ninguém respeitou.` },
  { tipo: 'veiculo', quando: leve, t: c => `${c.n} saiu para testar "só até a padaria" e voltou uma hora depois, sem pão e de bochecha vermelha.` },
  { tipo: 'veiculo', quando: c => moto(c) && c.d.dirige !== 'aprende' && c.laco === 'filho', t: c => `${c.n} abraçou você antes de olhar direito. O capacete foi condição, e veio junto: ${c.g('ele', 'ela', 'elu')} usou até dentro de casa.` },
  { tipo: 'veiculo', quando: c => moto(c) && c.d.dirige !== 'aprende', t: c => `${c.n} ligou o motor só para ouvir. Desligou, ligou de novo. "Sobe aí", disse, e não era pergunta.` },
  { tipo: 'veiculo', quando: c => c.d.dirige === 'aprende', t: c => `${c.n} andou em volta d${c.o}, sentou no banco e confessou: "eu não sei dirigir". A matrícula na autoescola saiu na mesma semana.` },
  { tipo: 'veiculo', quando: c => c.i < 16 && !carro(c), t: c => `${c.n} não quis descer mais. Deu a volta no quarteirão até escurecer, e no dia seguinte antes do café.` },
  { tipo: 'veiculo', quando: c => c.laco === 'pais' && c.i >= 60, t: c => `${c.n} disse que era exagero, que o ônibus passava na porta. Depois regulou o banco, os espelhos, o banco de novo, e pediu para dar uma volta.` },
  { tipo: 'veiculo', quando: c => c.laco === 'pais', t: c => `${c.n} segurou a chave e ficou um tempo sem falar. A vizinha soube antes do jantar.` },
  { tipo: 'veiculo', quando: c => c.laco === 'filho' && c.i <= 25, t: c => `${c.n} já queria sair. Vocês combinaram três coisas: cinto, nada de bebida e avisar quando chegar. ${c.g('Ele', 'Ela', 'Elu')} disse sim às três sem ouvir nenhuma.` },
  { tipo: 'veiculo', quando: c => c.filhos > 0 && c.i >= 25, t: c => `${c.n} abriu a porta de trás primeiro. Mediu com a mão, pensou nas cadeirinhas, e só então olhou o motor.` },
  { tipo: 'veiculo', quando: c => !c.perto, t: c => `${c.n} mora em ${c.cidade}, e ${c.o} chegou lá na cegonha. ${c.g('Ele', 'Ela', 'Elu')} mandou uma foto com a chave na mão e fez a promessa de vir dirigindo.` },
  { tipo: 'veiculo', quando: c => c.laco === 'par', t: c => `${c.n} quis que a primeira volta fosse com você. Pararam na estrada para tomar um café ruim, que ninguém reclamou.` },
  { tipo: 'veiculo', quando: c => !!c.d.meu, t: c => `${c.n} conhecia ${c.o} de tanto ver você ${c.c('nele', 'nela')}. Prometeu cuidar, e perguntou daquele barulho que você fingia não ouvir.` },
  { tipo: 'veiculo', quando: () => true, t: c => `${c.n} olhou para a chave, para você, para a chave. "Você está falando sério?" Estava.` },

  { tipo: 'imovel', quando: c => c.d.destino === 'sai_da_sua', t: c => `${c.n} visitou ${c.o} três vezes antes de levar as caixas. Na última noite aí, jantou devagar. O quarto ficou com a marca do pôster na parede.` },
  { tipo: 'imovel', quando: c => c.d.destino === 'menor', t: c => `${c.i < 7 ? `${c.n} ainda não entende o que é uma escritura e perguntou se tinha quintal` : `${c.n} contou na escola que tinha uma casa. Ninguém acreditou`}. A escritura fica guardada até os 18 anos.` },
  { tipo: 'imovel', quando: c => c.d.destino === 'inquilino', t: c => `${c.n} leu a escritura duas vezes. O inquilino fica até o fim do contrato, e o aluguel passa a cair na conta ${c.g('dele', 'dela', 'delu')}.` },
  { tipo: 'imovel', quando: c => c.laco === 'pais' && c.d.destino === 'muda', t: c => `${c.n} entrou devagar, abriu cada torneira e parou na cozinha. "Aqui bate sol de manhã." Foi o jeito de dizer que aceitava.` },
  { tipo: 'imovel', quando: c => c.laco === 'pais', t: c => `${c.n} não quis largar a casa onde tem as plantas e os vizinhos. Aceitou ${c.o} de outro jeito: o aluguel vai pagar os remédios, sem pedir nada a ninguém.` },
  { tipo: 'imovel', quando: c => c.d.destino === 'muda' && c.filhos > 0, t: c => `As crianças de ${c.n} escolheram os quartos antes de os adultos verem a sala. ${c.n} ficou na porta com a chave na mão, sem conseguir falar.` },
  { tipo: 'imovel', quando: c => c.d.destino === 'muda' && !!c.par && c.laco !== 'par', t: c => `${c.n} e ${c.par!.nome} mediram a sala com passos e brigaram, rindo, pelo lado da cama. O aluguel que pagavam acabou ali.` },
  { tipo: 'imovel', quando: c => c.d.destino === 'muda', t: c => `${c.n} dormiu na primeira noite num colchão no chão, por vontade própria. "Queria ver como é acordar no que é meu."` },
  { tipo: 'imovel', quando: c => c.laco === 'par', t: c => `${c.n} leu o próprio nome na escritura e riu de nervoso. Vocês seguem morando juntos, e o aluguel de lá é ${c.g('dele', 'dela', 'delu')}.` },
  { tipo: 'imovel', quando: c => c.d.destino === 'longe', t: c => `${c.o.charAt(0).toUpperCase()}${c.o.slice(1)} fica longe de onde ${c.n} vive. Vai para aluguel, com uma ideia guardada: um dia, quem sabe, morar lá.` },
  { tipo: 'imovel', quando: () => true, t: c => `${c.n} já tinha onde morar, e fez a conta em silêncio: o aluguel ${c.c('dele', 'dela')} dá para respirar todo mês.` },

  { tipo: 'peca', quando: c => c.d.doAcervo === 'familia', t: c => `${c.n} reconheceu antes de abrir. ${c.g('Ele', 'Ela', 'Elu')} sabia de quem tinha sido, e perguntou se você tinha certeza. Você tinha.` },
  { tipo: 'peca', quando: c => c.laco === 'par', t: c => `${c.n} pediu que você colocasse. Suas mãos tremeram no fecho, e ${c.g('ele', 'ela', 'elu')} fingiu não ver.` },
  { tipo: 'peca', quando: c => c.laco === 'pais' || c.laco === 'avo', t: c => `${c.n} disse que era bonito demais para usar. Usou no domingo, na padaria, com casaco de sair.` },
  { tipo: 'peca', quando: c => c.i < 25, t: c => `${c.n} perguntou se era de verdade. Era. Guardou na caixa, tirou da caixa, guardou de novo.` },
  { tipo: 'peca', quando: c => c.p.temperamento.extroversao < -0.2, t: c => `${c.n} agradeceu baixo e fechou a caixinha. À noite escreveu para você um texto comprido, desses que ${c.g('ele', 'ela', 'elu')} nunca escreve.` },
  { tipo: 'peca', quando: () => true, t: c => `${c.n} pôs na hora e passou o resto da conversa olhando para o próprio reflexo na janela.` },

  { tipo: 'dinheiro', quando: c => !!c.d.alivio, t: c => `${c.n} leu o valor e sentou. As contas atrasadas saíram da gaveta uma por uma e foram pagas na mesma tarde.` },
  { tipo: 'dinheiro', quando: c => c.laco === 'pais', t: c => `${c.n} devolveu. Você mandou de novo. ${c.g('Ele', 'Ela', 'Elu')} devolveu outra vez. Na terceira, ficou, "mas é emprestado". Não era.` },
  { tipo: 'dinheiro', quando: c => c.i < 18, t: c => `${c.n} fez uma lista de quarenta coisas. A conta ficou no nome ${c.g('dele', 'dela', 'delu')}, com a senha guardada por um adulto.` },
  { tipo: 'dinheiro', quando: c => c.p.temperamento.responsabilidade > 0.25, t: c => `${c.n} agradeceu e, meia hora depois, mostrou a conta num papel: quanto guarda, quanto usa e para quê.` },
  { tipo: 'dinheiro', quando: () => true, t: c => `${c.n} perguntou o que tinha que fazer em troca. Nada. Demorou um pouco para acreditar.` }
];

/** O que o presente virou, anos depois: no máximo um por ano na vida toda, e cada um só uma vez. */
export interface Depois711 { id: string; tipo: Dado711['tipo']; apos: number; quando: (c: Ctx711) => boolean; t: (c: Ctx711) => string; prox?: number; tensao?: number; feliz?: number; vende?: true; estado?: number }
export const DEPOIS711: Depois711[] = [
  { id: 'pedal', tipo: 'veiculo', apos: 1, quando: c => leve(c) && c.i >= 16, prox: 3, feliz: 1, t: c => `${c.n} agora vai para todo lado n${c.o}. Conhece os buracos da rua pelo nome.` },
  { id: 'joelho', tipo: 'veiculo', apos: 1, quando: c => leve(c) && c.i < 16, prox: 2, t: c => `${c.n} ralou o joelho caindo d${c.o} e mostrou o machucado como quem mostra medalha.` },
  { id: 'chuva_moto', tipo: 'veiculo', apos: 1, quando: c => moto(c), prox: 2, t: c => `${c.n} pegou chuva n${c.o}, chegou pingando e disse que faria tudo de novo.` },
  { id: 'visita', tipo: 'veiculo', apos: 1, quando: c => !leve(c) && !c.perto && c.i >= 18 && c.i < 80, prox: 5, feliz: 2, t: c => `${c.n} apareceu sem avisar, vindo de ${c.cidade} n${c.o}. Trouxe pão de estrada e ficou até domingo.` },
  { id: 'consulta', tipo: 'veiculo', apos: 1, quando: c => carro(c) && c.perto && c.i >= 18 && c.i < 80 && (c.v.corpo.saude < 60 || c.v.t - c.v.eu.tNasc >= 720), prox: 4, t: c => `Era dia de exame, e chovia. ${c.n} veio buscar você n${c.o} e esperou na recepção até o fim.` },
  { id: 'poste', tipo: 'veiculo', apos: 1, quando: c => carro(c) && c.i >= 18 && c.i <= 24, estado: -25, tensao: 3, t: c => `${c.n} encostou ${c.o} num poste, parad${c.g('o', 'a', 'e')}, procurando vaga. Ninguém se machucou. Contou para você antes de contar para o seguro.` },
  { id: 'primeirotrabalho', tipo: 'veiculo', apos: 1, quando: c => c.i >= 18 && c.i <= 30 && !!c.p.ocupacao && c.p.renda > 0, prox: 3, feliz: 1, t: c => `O trabalho de ${c.n} fica do outro lado da cidade. ${c.g('Ele', 'Ela', 'Elu')} fez a conta: ${c.o} devolve uma hora e meia de vida por dia.` },
  { id: 'cadeirinha', tipo: 'veiculo', apos: 1, quando: c => carro(c) && c.filhos > 0 && c.i >= 20 && c.i <= 50, prox: 3, feliz: 2, t: c => `Há migalha de biscoito em todos os cantos d${c.o}. ${c.n} pediu desculpa pela bagunça. Você achou a melhor notícia do ano.` },
  { id: 'parou', tipo: 'veiculo', apos: 2, quando: c => carro(c) && c.i >= 79, vende: true, prox: 3, t: c => `${c.n} resolveu parar de dirigir. Vendeu ${c.o}, guardou o dinheiro e ficou com o chaveiro.` },
  { id: 'capricho', tipo: 'veiculo', apos: 4, quando: c => c.p.temperamento.responsabilidade > 0.25, estado: 10, prox: 2, t: c => `${c.n} lava ${c.o} todo sábado e anota as revisões num caderno. Está mais ${c.c('novo', 'nova')} que o seu.` },
  { id: 'trocou', tipo: 'veiculo', apos: 6, quando: c => carro(c) && c.p.renda > 6000 && c.i < 70, vende: true, t: c => `${c.n} trocou ${c.o} por um mais novo. Ligou antes, sem jeito, para saber se você ficava triste. Você perguntou só se ainda tinha o banco de trás cheio de areia.` },
  { id: 'apertou', tipo: 'veiculo', apos: 2, quando: c => c.p.aperto?.tipo === 'dinheiro' && !c.p.aperto.resolvido, vende: true, tensao: 4, t: c => `O mês fechou mal e ${c.n} vendeu ${c.o}. Você soube pela vaga vazia, e ${c.g('ele', 'ela', 'elu')} demorou a tocar no assunto.` },
  { id: 'parede', tipo: 'imovel', apos: 1, quando: c => mora(c) && c.p.temperamento.abertura > 0.2, prox: 3, feliz: 1, t: c => `${c.n} derrubou uma parede d${c.o} e pintou a outra de verde. Mandou foto. Você disse que ficou bom, e uma semana depois achou bom mesmo.` },
  { id: 'chave', tipo: 'imovel', apos: 1, quando: c => mora(c) && c.perto, prox: 5, feliz: 2, t: c => `${c.n} fez uma cópia da chave para você. Está no seu chaveiro, sem combinação nenhuma sobre quando usar.` },
  { id: 'domingo', tipo: 'imovel', apos: 2, quando: c => mora(c) && c.perto && (c.laco === 'filho' || c.laco === 'irmao'), prox: 4, feliz: 2, t: c => `O almoço de domingo mudou de endereço: agora é na casa de ${c.n}. ${c.g('Ele', 'Ela', 'Elu')} errou o sal, e todos repetiram.` },
  { id: 'altura', tipo: 'imovel', apos: 2, quando: c => mora(c) && c.filhos > 0, prox: 3, feliz: 2, t: c => `No batente da cozinha de ${c.n} há riscos de lápis com datas: a altura das crianças, desde a mudança.` },
  { id: 'horta', tipo: 'imovel', apos: 1, quando: c => mora(c) && c.i >= 60 && /^casa/.test(casa(c).modeloId), prox: 4, feliz: 2, t: c => `${c.n} plantou couve, manjericão e um pé de limão no quintal. Toda visita sai com uma sacola, querendo ou não.` },
  { id: 'reserva', tipo: 'imovel', apos: 3, quando: c => !mora(c) && c.d.destino !== 'menor', prox: 2, t: c => `Com o aluguel d${c.o}, ${c.n} juntou a primeira reserva da vida. Contou o número no seu ouvido, como segredo.` },
  { id: 'telhado', tipo: 'imovel', apos: 4, quando: c => mora(c) && c.p.renda < 3000 && /^casa/.test(casa(c).modeloId), tensao: 2, t: c => `O telhado de ${c.n} começou a pingar, e ${c.g('ele', 'ela', 'elu')} pôs balde em vez de telha. Casa dada também tem conta. Se quiser ajudar, é na ficha ${c.g('dele', 'dela', 'delu')}.` },
  { id: 'foiembora', tipo: 'imovel', apos: 3, quando: c => c.d.destino !== 'menor' && c.d.destino !== 'par' && casa(c).municipioId !== c.p.municipioId && c.i < 65, vende: true, t: c => `${c.n} vive em ${c.cidade} agora e vendeu ${c.o}. Perguntou antes o que você achava, e ouviu a resposta inteira.` },
  { id: 'usa', tipo: 'peca', apos: 2, quando: c => c.vin.proximidade >= 55, prox: 2, feliz: 1, t: c => `Num aniversário, você reparou: ${c.n} usava ${c.o}. Não disse nada, só levantou o copo na sua direção.` },
  { id: 'cofre', tipo: 'peca', apos: 3, quando: c => c.vin.proximidade < 55, t: c => `Você perguntou d${c.o}. ${c.n} disse que está em lugar seguro, e mudou de assunto.` },
  { id: 'penhor', tipo: 'peca', apos: 1, quando: c => c.p.aperto?.tipo === 'dinheiro' && !c.p.aperto.resolvido, vende: true, tensao: 3, t: c => `${c.n} vendeu ${c.o} para fechar as contas. Contou chorando, e você respondeu que era para isso também.` },
  { id: 'curso', tipo: 'dinheiro', apos: 1, quando: c => c.i >= 18 && c.i <= 35 && c.d.valor >= 8000 && c.p.temperamento.responsabilidade > 0, prox: 3, feliz: 1, t: c => `Parte do dinheiro que você deu a ${c.n} virou um curso à noite. ${c.g('Ele', 'Ela', 'Elu')} pôs o diploma na parede e mostrou primeiro a você.` },
  { id: 'sumiu', tipo: 'dinheiro', apos: 1, quando: c => c.p.temperamento.responsabilidade < -0.25, tensao: 2, t: c => `Do dinheiro que você deu, ${c.n} não sabe dizer para onde foi. Fez as contas na sua frente duas vezes, e nas duas sobrou espanto.` },
  { id: 'devolve', tipo: 'dinheiro', apos: 3, quando: c => c.p.temperamento.responsabilidade > 0.2 && c.p.renda > 3000 && c.laco !== 'pais', prox: 4, feliz: 2, t: c => `${c.n} pagou o jantar do seu aniversário, a mesa inteira, sem avisar. No envelope: "agora estamos quites". Não estavam, nem precisavam.` }
];
const mora = (c: Ctx711) => c.d.destino === 'muda' || c.d.destino === 'sai_da_sua';
const Cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** O que se lê antes de dar: o destino da casa. */
export const DESTINO711: Record<Destino711, (c: Ctx711) => string> = {
  sai_da_sua: c => `${c.n} mora com você: com casa própria, sai daqui e vai para lá.`,
  menor: c => `${c.n} tem ${c.i} anos. ${Cap(c.o)} fica no nome ${c.g('dele', 'dela', 'delu')}, sem poder ser vendid${c.c('o', 'a')} até os 18.`,
  inquilino: () => 'Há inquilino: ele fica, e o aluguel muda de dono.',
  par: c => `Vocês continuam morando onde estão. ${Cap(c.o)} fica só no nome de ${c.n}, e o aluguel de lá também.`,
  longe: c => `${c.n} vive em outro lugar (${c.cidade}): vai pôr para alugar.`,
  tem: c => `${c.n} já tem onde morar: deve alugar e ficar com a renda.`,
  muda: c => `${c.n} deve se mudar para lá e parar de gastar com moradia.`
};

export interface CtxOferta711 { n: string; o: string; um: string; f: boolean; ele: (m: string, f: string, x?: string) => string; idade: number; bairro?: string; anos?: number; /** A história da peça de família. */ conta?: string }
/** O que oferecem a você: o motivo decide o texto, e quem dá também. */
/** As peças que ficam na família: nada de vitrine. `peca` é o tipo de peça na coleção; `conta`, a história de cada uma. */
export const DE_FAMILIA711: { nome: string; peca: string; valor: number; conta: (c: CtxOferta711) => string }[] = [
  { nome: 'a aliança de um casamento antigo', peca: 'joia_corrente_ouro', valor: 1600, conta: () => 'Por dentro há duas iniciais e uma data quase apagada. Ninguém vivo foi àquela festa.' },
  { nome: 'o relógio de pulso que só atrasa', peca: 'rel_tissot', valor: 1200, conta: c => `Atrasa quatro minutos por dia. ${c.n} nunca mandou consertar: dizia que era a folga da família.` },
  { nome: 'a correntinha de criança', peca: 'joia_corrente_ouro', valor: 900, conta: () => 'Passou por cinco pescoços pequenos. O fecho foi trocado duas vezes, o ouro é o mesmo.' },
  { nome: 'o camafeu de concha', peca: 'joia_colar_perolas', valor: 2200, conta: c => `O perfil no camafeu não é de ninguém da família. ${c.n} inventava um nome diferente para ele a cada ano.` },
  { nome: 'o anel de formatura', peca: 'joia_colar_perolas', valor: 2600, conta: () => 'Foi o primeiro diploma da casa. A pedra está riscada de tanto bater na mesa em discussão.' },
  { nome: 'os brincos de argola dos domingos', peca: 'joia_brinco_brilhante', valor: 1400, conta: () => 'Só saíam da caixa aos domingos. Um deles já caiu na pia, no quintal e num bolo.' },
  { nome: 'o broche em forma de folha', peca: 'joia_colar_perolas', valor: 1900, conta: c => `Segurou um casaco sem botão durante um inverno inteiro. ${c.n} ainda tem o casaco.` },
  { nome: 'a pulseira de pingentes', peca: 'joia_pulseira_ouro', valor: 2400, conta: () => 'Um pingente para cada pessoa que nasceu. Tem um vazio, e agora você sabe para quem era.' },
  { nome: 'o relógio de bolso sem corda', peca: 'rel_tissot', valor: 3200, conta: c => `Parou às dez e vinte e ficou assim. ${c.n} disse que não vale nada e que não venderia por nada.` },
  { nome: 'o cordão escondido na mudança', peca: 'joia_colar_perolas', valor: 3600, conta: () => 'Viajou costurado na barra de um vestido, quando a família trocou de cidade com quase nada.' }
];

export const OFERTAS711: Record<string, { titulo: (c: CtxOferta711) => string; t: (c: CtxOferta711) => string; aceitou: (c: CtxOferta711) => string; recusou: (c: CtxOferta711) => string }> = {
  carteira: {
    titulo: c => `${c.n} quer dar um carro a você`,
    t: c => `A sua carteira saiu, e ${c.n} chamou você até a calçada. ${Cap(c.um)}, com um laço que não parava no lugar. "Não é para se exibir. É para voltar cedo."`,
    aceitou: c => `Você deu a primeira volta com ${c.n} no banco do carona, freando com o pé num pedal que não existe.`,
    recusou: c => `Você disse que preferia comprar o seu. ${c.n} tirou o laço devagar. "Teimosia é de família", disse, sem parecer brav${c.ele('o', 'a', 'e')} de verdade.`
  },
  bebe: {
    titulo: c => `${c.n} não quer a criança no ônibus`,
    t: c => `${c.n} viu você descer do ônibus com a criança, a bolsa e o carrinho. Não falou nada. Na semana seguinte apareceu com ${c.um} e a cadeirinha já presa atrás.`,
    aceitou: c => `A criança dormiu antes da primeira esquina. ${c.n} acenou até vocês virarem.`,
    recusou: c => `Você agradeceu e explicou que dão conta. ${c.n} deixou a cadeirinha mesmo assim, "para quando mudar de ideia".`
  },
  seu_velho: {
    titulo: c => `${c.n} quer passar o carro para você`,
    t: c => `${c.n} não quer mais ficar com ${c.o}. Na loja ofereceram pouco. "Prefiro que fique com você. Só não corre."`,
    aceitou: c => `No porta-luvas ainda havia um mapa de papel e duas balas. ${c.n} disse que vinham junto.`,
    recusou: c => `Você disse que não precisava. ${c.n} vendeu na loja por quase nada e nunca mais tocou no assunto.`
  },
  filho_retribui: {
    titulo: c => `${c.n} tem uma chave para você`,
    t: c => `${c.n} pôs uma chave ao lado do seu prato. "Lembra quem me levava para a escola?" Lá fora, ${c.um}.`,
    aceitou: c => `Você dirigiu até a escola antiga, só para ver. ${c.n} foi atrás, no banco em que sentava aos sete anos.`,
    recusou: c => `Você mandou ${c.n} guardar o dinheiro para a vida ${c.ele('dele', 'dela', 'delu')}. ${c.ele('Ele', 'Ela', 'Elu')} guardou, magoad${c.ele('o', 'a', 'e')}, e pagou a sua revisão escondido.`
  },
  casamento: {
    titulo: c => `${c.n} quer ajudar vocês a começar`,
    t: c => `Depois do casamento, ${c.n} pediu para vocês passarem em ${c.bairro ? `um endereço ${c.bairro}` : 'um endereço'}. Era ${c.um}. "Aluguel é dinheiro que não volta. Aceitem, que eu durmo melhor."`,
    aceitou: c => `Vocês comeram pizza no chão da sala vazia. ${c.n} foi embora cedo, para deixar vocês a sós com o eco.`,
    recusou: c => `Vocês quiseram construir do zero. ${c.n} demorou a entender, e contou a história com orgulho anos depois.`
  },
  netos: {
    titulo: c => `${c.n} pensou no quarto das crianças`,
    t: c => `${c.n} contou os cômodos da sua casa alugada, contou as crianças, e não gostou da conta. Quer passar ${c.um} para o seu nome.`,
    aceitou: () => 'As crianças correram pelos quartos vazios até cansar. Ninguém mais divide a cama com um cesto de roupa.',
    recusou: c => `Você disse que a casa de vocês é pequena, mas é de vocês. ${c.n} respondeu que era só um quarto a mais, e o assunto ficou no ar.`
  },
  em_vida: {
    titulo: c => `${c.n} quer resolver ${c.f ? 'uma casa' : 'um imóvel'} em vida`,
    t: c => `${c.n}, aos ${c.idade}, pôs a pasta de documentos na mesa. Quer passar ${c.o} para você agora, "enquanto eu posso ver você abrir a porta".`,
    aceitou: c => `No cartório, ${c.n} assinou devagar, com a letra inteira. Depois quis um sorvete.`,
    recusou: c => `Você pediu para deixar isso para muito depois. ${c.n} fechou a pasta e disse que você sempre foi ruim com despedida.`
  },
  filho_casa: {
    titulo: c => `${c.n} não quer mais ver você pagar aluguel`,
    t: c => `${c.n} pediu a sua opinião sobre ${c.um}${c.bairro ? ` ${c.bairro}` : ''}, "para um conhecido". Você gostou da janela da cozinha. O conhecido era você.`,
    aceitou: c => `${c.n} carregou a primeira caixa. Tinha escrito nela, com letra de criança grande: "cozinha nova".`,
    recusou: c => `Você disse que filho não tem que pagar casa de ninguém. ${c.n} disse que não era pagamento.`
  },
  avo_peca: {
    titulo: c => `${c.n} tirou uma caixinha da gaveta`,
    t: c => `${c.n} esperou a sala esvaziar. Dentro da caixinha ${/^(os|as) /.test(c.o) ? 'estavam' : 'estava'} ${c.o}, no meio de um lenço. "Não quero que briguem por isso. Quero que seja seu."`,
    aceitou: c => `${c.conta ?? ''} ${c.n} fechou a sua mão em volta da peça e não soltou logo.`.trim(),
    recusou: c => `Você disse para ${c.n} guardar mais um pouco. ${c.ele('Ele', 'Ela', 'Elu')} guardou, e escreveu o seu nome num papel dentro da caixa.`
  },
  bodas: {
    titulo: c => `${c.n} lembrou da data`,
    t: c => `${c.anos ?? 10} anos de casados. ${c.n} fingiu ter esquecido até a sobremesa. Então pôs na mesa ${c.um}.`,
    aceitou: c => `Você riu, chorou um pouco, e ${c.n} confessou que escondeu a caixa dentro do saco de arroz por três semanas.`,
    recusou: c => `Você achou caro demais para o momento de vocês. ${c.n} devolveu na loja sem reclamar, e lavou a louça em silêncio.`
  }
};
