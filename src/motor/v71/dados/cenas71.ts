/**
 * VIDA 71 · as cenas do desastre. Cada uma só existe na vida em que cabe (`quando`), e quem sorteia é o `sortear71`: a
 * mais particular pesa mais, e nada volta antes do prazo. Sem cena que caiba, a travessia segue sem cena.
 * Ninguém morre em nenhuma delas.
 */
import type { Pessoa } from '../../tipos';
import { flex } from '../../texto';
import { RELIQUIAS69 } from '../../v69/reliquias69';
import { idadePessoa } from '../../nucleo';
import type { Efeito70 } from '../../v70/efeitos70';
import type { Caso71 } from '../retrato71';
import { eu71, quem71, Quem71, type Ctx71 } from '../desastre/ctx71';
import type { Forma71 } from '../desastre/tipos71';

/** O que muda nas reservas dos dias. */
export type Med71 = { [reserva: string]: number | undefined };
export interface OpCena71 {
  rotulo: string; sobre: string; conto: string; e?: Efeito70;
  /** Quanto do relógio leva (minutos; horas na véspera do vento), e o que muda nas reservas dos dias. */
  min?: number; med?: Med71;
  /** A outra ponta: aproxima o vizinho, põe alguém em segurança, salva ou perde um item. */
  viz?: number; pronto?: string; salva?: string; dano?: number;
  nao?: string;
}
export interface Cena71 extends Caso71<Ctx71> {
  em: readonly Forma71[]; fase: 'inicio' | 'hora' | 'dias' | 'fora';
  /** Serve para a versão curta (uma decisão só). */
  curta?: true;
  titulo: (c: Ctx71) => string; texto: (c: Ctx71) => string; a?: (c: Ctx71) => Pessoa | undefined; b?: (c: Ctx71) => Pessoa | undefined;
  ops: (c: Ctx71) => OpCena71[];
}
const f = (p: Pessoa, m: string, fem: string) => flex(p.genero, m, fem);
const N = (c: Ctx71, p: Pessoa) => Quem71(c.v, p), n = (c: Ctx71, p: Pessoa) => quem71(c.v, p);
const anos = (c: Ctx71, p: Pessoa) => idadePessoa(c.v, p);
/** Aconteceu com a casa deitada? Sem hora conhecida, não se diz. */
const naCama = (c: Ctx71) => c.cama;
const SAIU: readonly Forma71[] = ['agua', 'tremor', 'vento', 'fogo'];
const gelado = (c: Ctx71): Pessoa | 'eu' | undefined => (c.v.corpo.condicoes.some(k => k.id === 'diabetes' && k.tratando) ? 'eu' : c.R.mora.find(m => m.p.condicoes?.some(k => k.id === 'diabetes' && k.tratando))?.p);
const doGelado = (c: Ctx71): Pessoa | undefined => { const g = gelado(c); return g === 'eu' ? undefined : g; };
const deFora = (c: Ctx71) => !!c.acolhe && c.x?.onde === c.acolhe.id;
const noAbrigo = (c: Ctx71) => c.x?.onde === 'abrigo';

export const CENAS71: readonly Cena71[] = [
  /* ---------------------------------------------------------------- o terremoto: os primeiros segundos */
  { id: 's_bebe', em: ['tremor'], fase: 'inicio', peso: 6, quando: c => !!c.bebe && !c.crianca, a: c => c.bebe,
    titulo: () => 'Os primeiros segundos', texto: c => `A louça cai toda de uma vez. ${c.bebe!.nome} está no berço, no outro quarto, e o corredor balança como convés de navio.`,
    ops: c => [
      { rotulo: 'Atravessar o corredor já', sobre: 'Chega antes do armário cair', conto: `Você foi de parede em parede. Quando o armário veio abaixo, ${c.bebe!.nome} já estava no seu colo, embaixo do batente.`, e: { a: 5, saude: -4, estresse: 5 }, pronto: 'bebe' },
      { rotulo: 'Esperar o balanço diminuir debaixo da mesa', sobre: 'Vinte segundos ouvindo o choro', conto: `Foram vinte segundos embaixo da mesa ouvindo ${c.bebe!.nome} chorar. O berço andou até a porta, e nada caiu dentro dele.`, e: { estresse: 11 } },
      ...(c.par ? [{ rotulo: `Gritar para ${c.par.nome}, que está mais perto`, sobre: 'Quem está no quarto ao lado chega primeiro', conto: `${c.par.nome} se debruçou sobre o berço e ficou ali até o chão parar. Vocês se olharam pelo corredor cheio de vidro.`, e: { b: 5, estresse: 7 } as Efeito70, pronto: 'bebe' }] : [])
    ], b: c => c.par },
  { id: 's_velho', em: ['tremor'], fase: 'inicio', peso: 6, quando: c => !!c.velho && !c.crianca, a: c => c.velho,
    titulo: () => 'Os primeiros segundos', texto: c => `O lustre bate no teto. ${N(c, c.velho!)}, ${anos(c, c.velho!)} anos, não corre, e está na cama embaixo da janela.`,
    ops: c => [
      { rotulo: 'Puxar a cama para longe da janela', sobre: 'Custa um jeito nas costas', conto: `A cama saiu do lugar com ${n(c, c.velho!)} em cima. O vidro caiu onde o travesseiro estava.`, e: { a: 6, saude: -5, estresse: 4 } },
      { rotulo: `Deitar por cima de ${f(c.velho!, 'ele', 'ela')}`, sobre: 'Os cacos ficam nas suas costas', conto: `Você fez de telhado até passar. "Sai de cima, que eu ainda respiro", disse ${n(c, c.velho!)}.`, e: { a: 8, saude: -7 } },
      { rotulo: 'Travesseiro na cabeça e esperar no batente', sobre: 'O melhor que se faz em cinco segundos', conto: `${N(c, c.velho!)} segurou o travesseiro no rosto com as duas mãos. Sobraram poeira, susto e um corte na testa.`, e: { a: 2, estresse: 8 } }
    ] },
  { id: 's_escola', em: ['tremor'], fase: 'inicio', peso: 4, quando: c => !c.crianca && c.aula && c.criancas.some(p => anos(c, p) >= 6), a: c => c.criancas.find(p => anos(c, p) >= 6),
    titulo: () => 'Os primeiros segundos', texto: c => { const p = c.criancas.find(k => anos(c, k) >= 6)!; return `O chão treme ${c.hora === 'manha' ? 'no meio da manhã' : 'no começo da tarde'}. ${p.nome} está na escola, do outro lado do bairro, e a rua já é uma buzina só.`; },
    ops: c => { const p = c.criancas.find(k => anos(c, k) >= 6)!; return [
      { rotulo: 'Correr até a escola', sobre: 'Quarenta minutos a pé, com fio caído no caminho', conto: `A turma inteira estava sentada no pátio, em fila. ${p.nome} ficou ${f(p, 'bravo', 'brava')} porque você chegou chorando.`, e: { a: 7, estresse: 6 }, min: 40, pronto: p.id },
      { rotulo: 'Confiar no plano da escola', sobre: 'As crianças ficam no pátio até alguém buscar', conto: `A professora fez a chamada três vezes. ${p.nome} chegou no fim do dia no carro de outra família, contando tudo ao mesmo tempo.`, e: { estresse: 11 }, pronto: p.id }
    ]; } },
  { id: 's_plantao', em: ['tremor'], fase: 'inicio', peso: 5, quando: c => c.oficio === 'saude' && !c.crianca,
    titulo: () => 'Os primeiros segundos, no trabalho', texto: c => `Você está no plantão. O soro balança nos suportes, e a ala inteira olha para ${eu71(c, 'o único', 'a única')} de uniforme no corredor.`,
    ops: () => [
      { rotulo: 'Descer com quem anda', sobre: 'Doze pessoas pela escada, uma por uma', conto: 'Doze pessoas de avental desceram a escada segurando no ombro da frente. Na calçada, alguém pediu um cobertor e virou uma pilha deles.', e: { feliz: 5, saude: -4, estresse: 6 }, min: 25 },
      { rotulo: 'Ficar com quem não pode sair da cama', sobre: 'Travar as rodas, afastar da janela, segurar a mão', conto: 'Você travou as rodas de oito camas. A senhora do leito 4 contou que era o terceiro terremoto dela, e que o segundo foi pior.', e: { feliz: 4, estresse: 10 }, min: 35 },
      { rotulo: 'Ir para casa ver os seus', sobre: 'A chefia vai lembrar', conto: 'Você saiu pela porta lateral com o crachá no bolso. Em casa estava todo mundo na calçada. No trabalho, ninguém comentou nada, e isso foi o comentário.', e: { estresse: 5, feliz: -4 }, min: 20 }
    ] },
  { id: 's_alto', em: ['tremor'], fase: 'inicio', peso: 3, quando: c => !c.casa && c.andar >= 4 && !c.crianca,
    titulo: () => 'Os primeiros segundos', texto: c => `No ${c.andar}º andar o tremor é diferente: o prédio vai e volta, como árvore. A porta do apartamento bate sozinha.`,
    ops: c => [
      { rotulo: 'Ficar embaixo da mesa até parar', sobre: 'O certo para quem mora no alto', conto: 'Você contou até noventa agarrando o pé da mesa. A estante caiu, e o prédio ficou.', e: { estresse: 6 } },
      { rotulo: `Descer os ${c.andar} andares correndo`, sobre: 'Na escada, todo mundo teve a mesma ideia', conto: `${naCama(c) ? 'A escada era um rio de pijama.' : 'A escada era um rio de gente.'} Você chegou embaixo com um pé de sapato e o joelho ralado.`, e: { saude: -7, estresse: 4 }, min: 10 }
    ] },
  { id: 's_so', em: ['tremor'], fase: 'inicio', peso: 3, quando: c => c.R.so && !c.crianca,
    titulo: () => 'Os primeiros segundos', texto: c => `${naCama(c) ? `${c.hora === 'noite' ? 'Você mal tinha deitado' : c.hora === 'manha' ? 'O dia mal clareou' : 'É madrugada'}. A cama anda.` : 'O copo anda sozinho em cima da mesa, e a mesa vai atrás.'} ${c.R.bichos[0] ? `${c.R.bichos[0].nome} sumiu embaixo do guarda-roupa, e não` : 'Não'} há ninguém para você chamar pelo nome.`,
    ops: c => (naCama(c) ? [
      { rotulo: 'Rolar para o lado da cama e proteger a cabeça', sobre: 'Entre a cama e a parede', conto: 'O guarda-roupa caiu sobre a cama vazia. Você ouviu tudo do chão, com o travesseiro na cabeça.', e: { estresse: 7 } },
      { rotulo: 'Procurar o interruptor e o chinelo', sobre: 'A luz já foi; o vidro está no chão', conto: 'A luz não acendeu, e você achou o vidro com o pé. Foi mancando que chegou à calçada.', e: { saude: -6, estresse: 6 } }
    ] : [
      { rotulo: 'Entrar embaixo da mesa e segurar o pé dela', sobre: 'Se ela andar, você vai junto', conto: 'A mesa andou um metro, com você embaixo. O armário da cozinha caiu bem no lugar da cadeira.', e: { estresse: 7 } },
      { rotulo: 'Correr para desligar o fogão', sobre: 'Cinco passos por baixo do armário', conto: 'Você desligou o fogo e ganhou uma frigideira no ombro. A casa não queimou, e só você sabe por quê.', e: { saude: -6, estresse: 5 } }
    ]) },
  { id: 's_crianca', em: ['tremor'], fase: 'inicio', peso: 8, quando: c => c.crianca && !!c.responsavel, a: c => c.responsavel,
    titulo: () => 'O chão se mexeu', texto: c => `O chão faz um barulho de caminhão e os quadros dançam. ${N(c, c.responsavel!)} grita o seu nome da cozinha.`,
    ops: c => [
      { rotulo: 'Entrar embaixo da mesa, como na escola', sobre: 'A cabeça entre os joelhos', conto: `Você ficou embaixo da mesa contando em voz alta. ${N(c, c.responsavel!)} chegou no quarenta e dois e contou o resto com você.`, e: { a: 5, estresse: 4 } },
      { rotulo: `Correr para ${n(c, c.responsavel!)}`, sobre: 'O corredor tem vidro no chão', conto: `Você correu descalço por cima do que era a cristaleira. ${N(c, c.responsavel!)} tirou o caquinho do seu pé na calçada, com a pinça da vizinha.`.replace('descalço', eu71(c, 'descalço', 'descalça')), e: { a: 6, saude: -4 } },
      ...(c.R.bichos[0] ? [{ rotulo: `Pegar ${c.R.bichos[0].nome}`, sobre: 'Primeiro quem não entende o que é isso', conto: `Você saiu de casa com ${c.R.bichos[0].nome} apertado contra o peito, e só soltou no dia seguinte.`, e: { feliz: 4, estresse: 5 } as Efeito70, pronto: c.R.bichos[0].id }] : [])
    ] },
  { id: 's_pequeno', em: ['tremor'], fase: 'inicio', peso: 5, quando: c => !c.crianca && c.criancas.some(p => anos(c, p) < 6), a: c => c.criancas.find(p => anos(c, p) < 6),
    titulo: () => 'Os primeiros segundos', texto: c => { const p = c.criancas.find(k => anos(c, k) < 6)!; return naCama(c) ? `${p.nome} acordou com a cama andando e ri: acha que é a casa brincando. Do lado, a estante começa a andar também.` : `${p.nome} está no tapete, com os blocos, e ri: acha que é a casa brincando. Atrás ${f(p, 'dele', 'dela')}, a estante começa a andar.`; },
    ops: c => { const p = c.criancas.find(k => anos(c, k) < 6)!; return [
      { rotulo: 'Segurar a estante com as costas', sobre: 'Ela pesa mais do que você', conto: `Os livros caíram nos seus ombros, um por um. ${p.nome} continuou sentad${f(p, 'o', 'a')} ${naCama(c) ? 'na cama' : 'no tapete'}, contando.`, e: { a: 5, saude: -6 } },
      { rotulo: `Arrancar ${p.nome} ${naCama(c) ? 'da cama' : 'do tapete'} e rolar para baixo da mesa`, sobre: 'A estante cai, a mesa aguenta', conto: `A estante cobriu ${naCama(c) ? 'a cama inteira' : 'o tapete inteiro'}. Embaixo da mesa, ${p.nome} perguntou pelos brinquedos.`, e: { a: 4, estresse: 7 } },
      { rotulo: 'Chamar como se fosse brincadeira', sobre: 'Quem não se assusta corre mais depressa', conto: `"Quem chega primeiro na mesa?" ${p.nome} ganhou. A estante chegou em segundo.`, e: { a: 6, estresse: 4 } }
    ]; } },
  { id: 's_par', em: ['tremor'], fase: 'inicio', peso: 2, quando: c => !!c.par && !c.crianca, a: c => c.par,
    titulo: () => 'Os primeiros segundos', texto: c => `A janela estala e ${c.par!.nome} já está de pé, com a mão na maçaneta da rua. Do lado de fora caem telhas.`,
    ops: c => [
      { rotulo: `Puxar ${c.par!.nome} para dentro`, sobre: 'Lá fora chove telha', conto: `Uma telha se partiu no degrau onde ${c.par!.nome} ia pisar. Vocês se abraçaram embaixo do batente até o chão desistir.`, e: { a: 6, estresse: 5 } },
      { rotulo: 'Correr de mãos dadas para o meio da rua', sobre: 'Dez passos embaixo do beiral', conto: `Vocês só pararam no meio da rua, sem soltar as mãos. ${c.par!.nome} levou um arranhão no ombro e o conta até hoje como se fosse medalha.`, e: { a: 3, saude: -5 } }
    ] },

  /* ---------------------------------------------------------------- na hora: a água, o vento, o fogo, o tremor */
  { id: 'h_liga_trabalho', em: ['agua', 'fogo', 'tremor', 'vento'], fase: 'hora', peso: 16, curta: true, quando: c => c.oficio === 'resgate' && !c.crianca && !!c.par, a: c => c.par,
    titulo: () => 'Chamaram você para o serviço', texto: c => `O quartel e o batalhão chamam todo mundo. Você é ${c.trabalho}, e a sua casa também está no caminho. ${c.par!.nome} ouviu a chamada inteira.`,
    ops: c => [
      { rotulo: 'Pedir uma hora para tirar os seus', sobre: 'O chefe entende, a escala não', conto: `Você chegou com uma hora de atraso e trabalhou até o dia seguinte. ${c.par!.nome} guardou um prato coberto com outro.`, e: { a: 5, estresse: 5 } },
      { rotulo: 'Ir agora', sobre: `${c.par!.nome} dá conta da casa`, conto: `Você tirou gente de onze casas naquele plantão. Da sua, quem tirou tudo foi ${c.par!.nome}.`, e: { a: -5, feliz: 5, estresse: 6 }, min: 8 }
    ] },
  { id: 'h_liga_sem_par', em: ['agua', 'fogo', 'tremor', 'vento'], fase: 'hora', peso: 6, curta: true, quando: c => c.oficio === 'resgate' && !c.crianca && !c.par,
    titulo: () => 'Chamaram você para o serviço', texto: c => `O quartel e o batalhão chamam todo mundo. Você é ${c.trabalho}, e a sua casa também está no caminho. ${c.R.bichos[0] ? `${c.R.bichos[0].nome} já entendeu que você vai sair.` : c.R.so ? 'Se você for, a casa fica sem ninguém.' : 'Quem mora com você parou para ouvir.'}`,
    ops: c => [
      { rotulo: 'Pedir uma hora para arrumar a casa', sobre: 'O chefe entende, a escala não', conto: 'Você subiu o que deu para cima dos armários e chegou com uma hora de atraso. Trabalhou até a tarde seguinte com a chave de casa no bolso.', e: { estresse: 6 }, min: 5 },
      { rotulo: 'Ir agora', sobre: c.R.so ? 'A casa que espere' : 'Em casa vão ter de se virar', conto: 'Você tirou gente de onze casas naquela noite. Na sua, só pensou quando alguém perguntou onde você morava.', e: { feliz: 5, estresse: 7 }, min: 8 }
    ] },
  { id: 'h_liga_hospital', em: ['agua', 'fogo', 'vento'], fase: 'hora', peso: 16, curta: true, quando: c => c.oficio === 'saude' && !c.crianca,
    titulo: () => 'O plantão está sem ninguém', texto: c => `Quem devia render o plantão não consegue atravessar a cidade. Pedem que você, ${c.trabalho}, vá antes que a rua feche.`,
    ops: c => [
      { rotulo: 'Ir e ficar o tempo que for', sobre: 'Trinta horas de pé', conto: 'Foram trinta horas. Você almoçou às quatro da manhã, um pão com ovo cortado em três.', e: { feliz: 5, estresse: 9, saude: -4 }, min: 8 },
      { rotulo: 'Dizer que desta vez não dá', sobre: c.R.so ? 'A casa também só tem você' : 'Em casa também precisam de você', conto: 'Do outro lado houve um silêncio e um "entendo". Você ficou pensando em quem ia ficar no seu lugar.', e: { estresse: 5 } }
    ] },
  { id: 'h_gravida', em: ['agua', 'fogo', 'vento', 'tremor'], fase: 'hora', peso: 6, curta: true, quando: c => !!c.gravida && !c.crianca, a: c => (c.gravida && c.gravida !== 'eu' ? c.gravida : c.par),
    titulo: () => 'A barriga endureceu', texto: c => (c.gravida === 'eu' ? 'No meio da correria, a barriga endurece e dói. Pode ser só o susto. Pode não ser.' : `${(c.gravida as Pessoa).nome} para no meio da sala com a mão na barriga. "Só um minuto", diz, e o minuto não passa.`),
    ops: c => [
      { rotulo: 'Parar tudo e ir ao posto', sobre: 'O resto da casa fica como está', conto: 'O coraçãozinho batia rápido e certo. A médica mandou beber água, sentar e parar de carregar geladeira.', e: { estresse: -3, feliz: 5, a: 4 }, min: 25 },
      { rotulo: 'Deitar quinze minutos de lado', sobre: 'Alguém conta o tempo entre uma dor e outra', conto: `Passou no décimo minuto. ${c.gravida === 'eu' ? 'Você levantou devagar e passou a dar só ordens.' : 'Dali em diante, quem carregou peso foi você.'}`, e: { estresse: 5, a: 2 }, min: 15 }
    ] },
  { id: 'h_velho_nao', em: ['agua', 'fogo', 'vento'], fase: 'hora', peso: 6, curta: true, quando: c => !!c.velho && !c.crianca && !c.x?.prontos.includes('velho'), a: c => c.velho,
    titulo: c => `${N(c, c.velho!)} não quer sair`, texto: c => `"Passei coisa pior nesta vida." ${N(c, c.velho!)}, ${anos(c, c.velho!)} anos, sentou na poltrona e cruzou os braços.`,
    ops: c => [
      { rotulo: 'Perguntar o que quer levar', sobre: 'Quem escolhe a mala decide ir', conto: `Quis levar um casaco, um retrato e a panela de pressão. ${N(c, c.velho!)} saiu de casa com a panela no colo.`, e: { a: 7 }, min: 10, pronto: 'velho' },
      { rotulo: 'Carregar na cadeira, com reclamação e tudo', sobre: 'Rápido, e vão falar disso por meses', conto: `${N(c, c.velho!)} foi na cadeira, dando ordens de cima como quem anda de liteira.`, e: { a: -4, saude: -3 }, min: 5, pronto: 'velho' },
      ...(c.criancas[0] ? [{ rotulo: `Mandar ${c.criancas[0].nome} pedir`, sobre: 'Ninguém ali resiste a essa voz', conto: `${c.criancas[0].nome} disse que tinha medo de ir sem ${f(c.velho!, 'ele', 'ela')}. A poltrona ficou vazia em um minuto.`, e: { a: 5, b: 4 } as Efeito70, min: 4, pronto: 'velho' }] : [])
    ], b: c => c.criancas[0] },
  { id: 'h_cao_grande', em: ['agua', 'fogo', 'vento'], fase: 'hora', peso: 4, curta: true, quando: c => c.caoGrande && !c.crianca && !c.x?.prontos.includes(c.cao!.id),
    titulo: c => `${c.cao!.nome} travou na porta`, texto: c => `${c.cao!.nome} é grande, está com medo e não passa da soleira. Puxar não adianta: ${f(c.cao!, 'ele', 'ela')} pesa quase o que você pesa.`,
    ops: c => [
      { rotulo: 'Cobrir os olhos com uma toalha e ir na frente', sobre: 'Devagar, falando baixo', conto: `Com a toalha na cabeça, ${c.cao!.nome} foi atrás da sua voz até o fim da rua.`, e: { feliz: 3 }, min: 8, pronto: c.cao!.id },
      { rotulo: 'Levar no colo', sobre: 'As costas pagam', conto: `Você atravessou a rua com ${c.cao!.nome} nos braços. Alguém filmou. As costas doeram por um mês.`.replace('Alguém filmou. ', c.internet ? 'Alguém filmou. ' : ''), e: { saude: -5, feliz: 4 }, min: 3, pronto: c.cao!.id },
      { rotulo: 'Soltar a coleira e deixar a porta aberta', sobre: `${f(c.cao!, 'Ele', 'Ela')} se vira, talvez`, conto: `Você soltou a coleira e disse "vai". ${c.cao!.nome} ficou olhando você ir.`, e: { feliz: -7, estresse: 5 } }
    ] },
  { id: 'h_gato', em: ['agua', 'fogo', 'vento', 'tremor'], fase: 'hora', peso: 3, curta: true, quando: c => !!c.gato && !c.x?.prontos.includes(c.gato.id),
    titulo: c => `Ninguém acha ${c.gato!.nome}`, texto: c => `${c.gato!.nome} sumiu dentro de casa no primeiro barulho. Um par de olhos brilha em algum lugar entre o guarda-roupa e a parede.`,
    ops: c => [
      { rotulo: 'Afastar o guarda-roupa', sobre: 'Leva tempo e uns arranhões', conto: `${c.gato!.nome} saiu do vão em forma de vassoura e entrou na fronha como se fosse ideia ${f(c.gato!, 'dele', 'dela')}.`, e: { feliz: 4 }, min: 10, pronto: c.gato!.id },
      { rotulo: 'Sacudir o pote de ração', sobre: 'Funciona todo dia às seis', conto: `Funcionou também no fim do mundo. ${c.gato!.nome} veio reclamar do horário.`, e: { feliz: 3 }, min: 4, pronto: c.gato!.id }
    ] },
  { id: 'h_filho_mochila', em: ['agua', 'fogo', 'vento'], fase: 'hora', peso: 4, curta: true, quando: c => !!c.criancas[0] && !c.crianca, a: c => c.criancas[0],
    titulo: c => `A mochila de ${c.criancas[0].nome}`, texto: c => { const p = c.criancas[0]; return `${p.nome}, ${anos(c, p)} anos, arrumou a própria mochila: um dinossauro, três pedras, o pijama e nenhum sapato.`; },
    ops: c => { const p = c.criancas[0]; return [
      { rotulo: 'Trocar uma pedra pelo sapato, com negociação', sobre: 'Duas pedras ficam', conto: `Ficou decidido que duas pedras eram essenciais. O sapato foi no pé.`, e: { a: 4 }, min: 4 },
      { rotulo: 'Deixar do jeito que está e pôr o sapato na sua', sobre: 'Cada um leva o que precisa', conto: `No abrigo, o dinossauro dormiu no meio do colchão. ${p.nome} deu uma das pedras para uma criança que não tinha trazido nada.`, e: { a: 6 }, min: 1 },
      { rotulo: 'Esvaziar tudo e pôr roupa', sobre: 'Prático. Vai ter choro', conto: `A mochila foi cheia de roupa seca, e ${p.nome} foi calad${f(p, 'o', 'a')}.`, e: { a: -4 }, min: 3 }
    ]; } },
  { id: 'h_dono_casa', em: ['agua', 'fogo', 'vento'], fase: 'hora', peso: 3, curta: true, quando: c => c.inquilino && !c.crianca && c.R.idade >= 18,
    titulo: () => 'A dona da casa quer notícias', texto: c => `A dona do imóvel${c.celular ? ' liga' : ' manda um recado'}: quer que você salve os armários dela antes das suas coisas. "Estão no contrato."`,
    ops: () => [
      { rotulo: 'Salvar primeiro o que é seu', sobre: 'Os armários são dela, a pressa é sua', conto: 'Você respondeu que faria o possível, e o possível começou pelas suas coisas.', e: { estresse: 2 } },
      { rotulo: 'Tirar as gavetas dela também', sobre: 'Dez minutos que valem no acerto', conto: 'As gavetas subiram. No mês seguinte, ela descontou metade do aluguel sem você pedir.', e: { custo: -700 }, min: 10 }
    ] },
  { id: 'h_rel', em: ['agua', 'fogo'], fase: 'hora', peso: 5, curta: true, quando: c => (c.v.reliquias69 ?? []).some(r => !r.com && r.vendida === undefined && r.donos[0]?.nome !== c.v.eu.nome) && ![...(c.x?.levou ?? []), ...(c.x?.alto ?? [])].some(k => k.startsWith('r:')) && !c.crianca,
    titulo: () => 'Faltou uma coisa', texto: c => { const r = c.v.reliquias69!.find(k => !k.com && k.vendida === undefined && k.donos[0]?.nome !== c.v.eu.nome)!; return `Já na porta, você lembra: ${RELIQUIAS69[r.tipo].artigo} ${r.nome} está na gaveta. Passou por ${r.donos.length} ${r.donos.length > 1 ? 'pessoas' : 'pessoa'} antes de chegar a você.`; },
    ops: c => { const r = c.v.reliquias69!.find(k => !k.com && k.vendida === undefined && k.donos[0]?.nome !== c.v.eu.nome)!; return [
      { rotulo: 'Voltar para buscar', sobre: 'Cabe no bolso', conto: `Você voltou contando os passos. ${r.nome.charAt(0).toUpperCase()}${r.nome.slice(1)}: no bolso.`, e: { feliz: 6 }, min: 6, salva: `r:${r.id}` },
      { rotulo: 'Pôr na prateleira mais alta e sair', sobre: 'Vai ter de confiar na prateleira', conto: 'Você deixou no alto do armário, embrulhado numa meia, e desceu sem olhar para trás.', e: { estresse: 4 }, min: 2, salva: `+r:${r.id}` }
    ]; } },
  { id: 'h_viz_so', em: ['agua', 'fogo', 'vento', 'tremor'], fase: 'hora', peso: 3, curta: true, quando: c => !!c.viz && c.x?.vizTipo === 0 && !c.x.vizAjuda, 
    titulo: c => `A janela de ${c.viz!.nome}`, texto: c => `${c.viz!.nome}, ${anos(c, c.viz!)} anos, mora só na casa ao lado e, da janela, faz sinal de que está tudo bem. Não está.`,
    ops: c => [
      { rotulo: 'Ir buscar', sobre: 'Uma pessoa a mais no seu passo', conto: `${c.viz!.nome} trancou a porta duas vezes, por hábito, e segurou no seu braço até o fim da rua.`, e: { feliz: 5 }, min: 12, viz: 2 },
      { rotulo: 'Avisar quem passa ajudando', sobre: 'Leva um minuto; alguém leva o resto', conto: `Você parou o primeiro que passou e só soltou a manga dele quando ${c.viz!.nome} já estava dentro.`, e: {}, min: 3, viz: 1 },
      { rotulo: 'Fazer sinal de volta e cuidar do seu', sobre: 'Há muito para fazer aqui', conto: `Você fez sinal de volta. Mais tarde, soube que levaram ${c.viz!.nome} pela janela, com a roupa do corpo.`, e: { feliz: -5 } }
    ] },
  { id: 'h_viz_mae', em: ['agua', 'fogo', 'vento'], fase: 'hora', peso: 3, curta: true, quando: c => !!c.viz && c.x?.vizTipo === 1 && !c.x.vizAjuda,
    titulo: c => `${c.viz!.nome} e três crianças`, texto: c => `${c.viz!.nome} bate na sua porta com um filho no colo e dois pela mão. ${c.carro ? `Olha para ${c.carro} e não pede.` : 'Não tem carro, e você também não.'}`,
    ops: c => [
      ...(c.carro ? [{ rotulo: 'Levar os quatro no carro', sobre: 'Duas viagens, ou todo mundo apertado', conto: `Couberam oito onde cabem cinco. O menor vomitou no banco, e ninguém reclamou.`, e: { feliz: 6 }, min: 15, viz: 3 }] : [{ rotulo: 'Ir junto, cada um com uma criança', sobre: 'O passo é o da menor', conto: `Você levou o do meio nos ombros. Ele dirigiu você pelos cabelos até o alto da ladeira.`, e: { feliz: 6, saude: -2 }, min: 10, viz: 3 }]),
      { rotulo: 'Dar o seu agasalho e indicar o caminho', sobre: 'O que dá para fazer da porta', conto: `${c.viz!.nome} agradeceu com a cabeça. O casaco voltou lavado e passado, meses depois.`, e: { feliz: 1 }, min: 2, viz: 1 }
    ] },
  { id: 'h_viz_novo', em: ['agua', 'fogo', 'vento'], fase: 'hora', peso: 2, curta: true, quando: c => !!c.viz && c.x?.vizTipo === 2 && !c.x.vizAjuda,
    titulo: c => `${c.viz!.nome} chegou há uma semana`, texto: c => `${c.viz!.nome} ainda tem as caixas da mudança fechadas e pergunta, da calçada, se aqui é sempre assim.`,
    ops: c => [
      { rotulo: 'Ajudar a subir as caixas', sobre: 'Quinze minutos por quem você nem conhece', conto: `Uma caixa dizia "importante", e era de enfeite de Natal. Vocês riram pela primeira vez naquele dia.`, e: { feliz: 5 }, min: 15, viz: 3 },
      { rotulo: c.antes ? 'Contar até onde veio da outra vez' : 'Dizer o que você sabe da rua', sobre: 'O aviso também ajuda', conto: `${c.viz!.nome} ouviu, olhou para as caixas e começou pela cozinha.`, e: {}, min: 3, viz: 1 }
    ] },
  { id: 'h_gado', em: ['agua', 'fogo'], fase: 'hora', peso: 6, curta: true, quando: c => c.sitio && c.gado > 0 && !c.crianca && !c.x?.prontos.includes('gado'),
    titulo: () => 'Os bichos do sítio', texto: c => `${c.gado === 1 ? 'O bicho está' : `As ${c.gado} cabeças estão`} no pasto de baixo, e ${c.x?.forma === 'fogo' ? 'a fumaça já passa por cima da cerca' : 'a água já encobriu o primeiro fio da cerca'}.`,
    ops: () => [
      { rotulo: 'Tocar tudo para o alto do morro', sobre: 'Vinte minutos de grito e lama', conto: 'A mais velha foi na frente, e o resto foi atrás dela. Você fechou a porteira do alto com um cinto.', e: { feliz: 4, saude: -2 }, min: 20, pronto: 'gado' },
      { rotulo: 'Cortar a cerca e deixar que achem o caminho', sobre: 'Três minutos; depois é procurar', conto: 'Você cortou a cerca em quatro lugares. Levou uma semana para achar todo mundo, um deles dentro da capela.', e: { estresse: 4 }, min: 4, pronto: 'gado' }
    ] },
  { id: 'h_praia', em: ['vento', 'agua'], fase: 'hora', peso: 4, curta: true, quando: c => c.praia && !c.crianca,
    titulo: () => 'O mar chegou no quintal', texto: () => 'A onda passou do muro e voltou com a cadeira de praia, o varal e metade da areia do quintal.',
    ops: () => [
      { rotulo: 'Empilhar os sacos de areia na porta', sobre: 'Areia é o que não falta', conto: 'Você encheu fronha, mala e a mochila do colégio com areia. A porta segurou até quase o fim.', e: { saude: -2 }, min: 15, dano: -12 },
      { rotulo: 'Abrir as duas portas e deixar passar', sobre: 'A casa molha, a parede fica', conto: 'O mar entrou pela frente e saiu por trás, educado. A parede ficou de pé porque você não brigou com ele.', e: { estresse: 5 }, min: 3, dano: -6 }
    ] },
  { id: 'h_crianca_irmao', em: ['agua', 'fogo', 'vento'], fase: 'hora', peso: 6, curta: true, quando: c => c.crianca && c.R.mora.some(m => m.idade < c.R.idade && m.idade >= 1 && !m.p.especie), a: c => c.R.mora.find(m => m.idade < c.R.idade && m.idade >= 1 && !m.p.especie)?.p,
    titulo: c => `${c.R.mora.find(m => m.idade < c.R.idade && m.idade >= 1 && !m.p.especie)!.p.nome} está com medo`, texto: c => { const p = c.R.mora.find(m => m.idade < c.R.idade && m.idade >= 1 && !m.p.especie)!.p; return `Os adultos correm pela casa. ${p.nome} se escondeu embaixo da cama e tapou os ouvidos.`; },
    ops: c => { const p = c.R.mora.find(m => m.idade < c.R.idade && m.idade >= 1 && !m.p.especie)!.p; return [
      { rotulo: 'Entrar embaixo da cama também', sobre: 'A lanterna vai junto', conto: `Você fez sombra de coelho na madeira do estrado. ${p.nome} pediu um cachorro, e saiu uma coisa que servia.`, e: { a: 8 }, min: 8 },
      { rotulo: 'Dizer que é uma missão secreta', sobre: 'Quem é da missão precisa de sapato', conto: `${p.nome} calçou o sapato no pé errado e bateu continência. Funcionou até a porta.`, e: { a: 5, feliz: 2 }, min: 4 }
    ]; } },
  { id: 'h_crianca_bicho', em: ['agua', 'fogo', 'vento'], fase: 'hora', peso: 6, curta: true, quando: c => c.crianca && !!c.R.bichos[0] && !!c.responsavel, a: c => c.responsavel,
    titulo: c => `"${c.R.bichos[0].nome} não pode ir"`, texto: c => `${N(c, c.responsavel!)} diz que no abrigo talvez não aceitem bicho, e que ${c.R.bichos[0].nome} sabe se virar. Você sabe que não sabe.`,
    ops: c => { const b = c.R.bichos[0], cabe = b.pet?.porte !== 'grande' && b.especie !== 'peixe'; return [
      ...(cabe ? [{ rotulo: `Esconder ${b.nome} dentro do casaco`, sobre: 'Vai dar para ver', conto: `Todo mundo viu. ${N(c, c.responsavel!)} olhou para o casaco que respirava e não disse nada.`, e: { feliz: 7, a: 1 } as Efeito70, pronto: b.id }] : []),
      { rotulo: `Dizer que sem ${b.nome} você não sai`, sobre: 'Sentar no chão também conta', conto: `Você sentou no chão da sala. Foram os dois minutos mais longos da casa. ${b.nome} foi.`, e: { feliz: 6, a: -3 }, min: 3, pronto: b.id },
      { rotulo: 'Deixar comida e a porta do quarto aberta', sobre: 'O lugar mais alto da casa', conto: `Você pôs a cama ${b.genero === 'feminino' ? 'dela' : 'dele'} em cima da sua e o pote ao lado. Rezou uma reza inventada.`, e: { feliz: -5, a: 3 } }
    ]; } },
  { id: 'h_adolescente', em: ['agua', 'fogo', 'vento', 'tremor'], fase: 'hora', peso: 3, curta: true, quando: c => !!c.jovens[0] && !c.crianca && c.R.idade >= 30, a: c => c.jovens[0],
    titulo: c => `${c.jovens[0].nome} foi ajudar na rua`, texto: c => `${c.jovens[0].nome}, ${anos(c, c.jovens[0])} anos, sumiu da sala. Está na esquina, carregando sofá de quem mal conhece.`,
    ops: c => { const p = c.jovens[0]; return [
      { rotulo: 'Mandar voltar já', sobre: 'Os seus primeiro', conto: `${p.nome} voltou batendo a porta e carregou o dobro, em silêncio.`, e: { a: -4 }, min: 3 },
      { rotulo: 'Dar uma corda e uma hora marcada', sobre: 'Quinze minutos, e volta', conto: `${p.nome} voltou no décimo quarto minuto, com lama até a testa e cinco anos a mais.`, e: { a: 6, estresse: 5 }, min: 1 }
    ]; } },

  /* ---------------------------------------------------------------- os dias: ilhado, sem luz */
  { id: 'd_viz_terreo', em: ['ilhado'], fase: 'dias', peso: 5, curta: true, quando: c => !!c.viz && !c.crianca,
    titulo: c => `${c.viz!.nome}, do térreo`, texto: c => `${c.viz!.nome} subiu com uma sacola e o olhar de quem viu a própria sala boiar. ${c.R.quartos <= 1 ? 'O seu apartamento tem um quarto só.' : 'Os corredores estão cheios de colchão.'}`,
    ops: c => [
      { rotulo: 'Abrir a porta', sobre: `São ${1 + 1 + c.R.mora.length} no apartamento, e a água é a mesma`, conto: `${c.viz!.nome} dormiu na sala e, de manhã, tinha lavado a louça com meio copo de água. Você nunca soube como.`, e: { feliz: 5, estresse: 3 }, med: { agua: -14, comida: -10 }, viz: 3 },
      { rotulo: 'Dar comida e uma coberta', sobre: 'O corredor fica, o frio não', conto: `${c.viz!.nome} comeu em pé, na sua porta, e devolveu o prato limpo.`, e: { feliz: 1 }, med: { comida: -8 }, viz: 1 },
      { rotulo: 'Indicar o salão do prédio', sobre: 'Há mais gente lá', conto: `${c.viz!.nome} disse "claro, claro" e desceu dois lances no escuro.`, e: { feliz: -4 } }
    ] },
  { id: 'd_remedio_gelado', em: ['ilhado', 'vento'], fase: 'dias', peso: 6, curta: true, quando: c => !!gelado(c) && c.geladeira && !c.crianca, a: doGelado,
    titulo: () => 'O remédio que não pode esquentar', texto: c => `Sem luz, a geladeira está morna. A insulina ${doGelado(c) ? `de ${n(c, doGelado(c)!)}` : 'que você toma todo dia'} precisa de frio.`,
    ops: c => [
      { rotulo: 'Trocar por gelo com quem tem gerador', sobre: 'Custa comida e uma escada', conto: 'No terceiro andar havia um gerador e um homem disposto a negociar: gelo por duas latas de sardinha.', e: { a: 3 }, med: { comida: -10 } },
      { rotulo: 'Pôr na água, dentro de um pote de barro molhado', sobre: 'O jeito antigo', conto: c.velho ? `Quem ensinou foi ${n(c, c.velho)}: pote de barro, pano molhado, sombra. Aguentou até a luz voltar.` : 'Pote de barro, pano molhado, sombra. A dica veio de um livro velho, e aguentou.', e: { feliz: 2 }, med: { agua: -8 } },
      ...(c.oficio === 'saude' ? [{ rotulo: 'Levar para a geladeira do hospital', sobre: 'Você tem a chave', conto: 'O remédio foi no barco com você e ficou ao lado das vacinas, com o nome escrito em esparadrapo.', e: { estresse: 3, a: 4 } as Efeito70 }] : [])
    ] },
  { id: 'd_freezer', em: ['ilhado', 'vento'], fase: 'dias', peso: 4, curta: true, quando: c => (c.freezer || c.geladeira) && !c.R.so && !c.crianca && c.gas && c.luz,
    titulo: () => 'Tudo descongelou junto', texto: c => `${c.freezer ? 'O freezer começou a pingar: a carne do mês inteiro' : 'A geladeira começou a pingar: a carne da semana'} tem de ser comida hoje.`,
    ops: c => [
      { rotulo: c.casa ? 'Cozinhar tudo e chamar a rua' : 'Cozinhar tudo e chamar a escada', sobre: 'O gás é seu, a mesa é de todos', conto: 'Foi o melhor almoço do ano. Comeu gente que se cumprimentava havia dez anos só com a cabeça.', e: { feliz: 7 }, med: { comida: 18, luz: -4 }, viz: 1 },
      { rotulo: 'Salgar e secar o que der', sobre: 'Rende mais três dias', conto: 'O varal da área virou açougue. O cheiro ficou uma semana, e a comida também.', e: { estresse: 2 }, med: { comida: 26 } }
    ] },
  { id: 'd_bebe_leite', em: ['ilhado', 'vento'], fase: 'dias', peso: 6, curta: true, quando: c => !!c.bebe && !c.crianca, a: c => c.bebe,
    titulo: c => `A mamadeira de ${c.bebe!.nome}`, texto: c => `Falta água limpa para a mamadeira. ${c.bebe!.nome} não sabe o que é racionamento e está avisando o prédio inteiro.`,
    ops: c => [
      { rotulo: 'Ferver a última garrafa boa', sobre: `Hoje os adultos bebem menos`, conto: `${c.bebe!.nome} dormiu cinco horas seguidas. Você ficou com a boca seca e ouviu o silêncio.`, e: { a: 4, saude: -2 }, med: { agua: -12 } },
      { rotulo: 'Bater de porta em porta', sobre: 'Alguém tem leite pronto', conto: 'Na quarta porta, uma moça com um bebê do mesmo tamanho abriu o armário e dividiu a lata ao meio, sem perguntar o nome.', e: { feliz: 4 }, viz: 1 }
    ] },
  { id: 'd_cao_escada', em: ['ilhado'], fase: 'dias', peso: 5, curta: true, quando: c => !!c.cao && c.andar >= 2,
    titulo: c => `${c.cao!.nome} precisa descer`, texto: c => `Sem elevador, são ${c.andar} andares de escada escura. Lá embaixo, água. ${c.cao!.nome} olha para a coleira e para você, com educação.`,
    ops: c => [
      { rotulo: 'Subir ao terraço', sobre: `${c.andar >= 8 ? 'Poucos lances' : 'Uns bons lances'} para cima, e um canto com jornal`, conto: `O terraço virou o parque de todos os cachorros do prédio. ${c.cao!.nome} fez um amigo do 302.`, e: { feliz: 5, saude: -1 } },
      { rotulo: 'Forrar a área de serviço', sobre: 'Rápido. A casa vai notar', conto: `${c.cao!.nome} usou o jornal com vergonha. A janela ficou aberta quatro dias.`, e: { estresse: 3 } }
    ] },
  { id: 'd_elevador', em: ['ilhado'], fase: 'dias', peso: 5, curta: true, quando: c => !!c.velho && c.andar >= 3 && !c.crianca, a: c => c.velho,
    titulo: () => 'Descer ou esperar', texto: c => `O barco leva quem precisa de médico. ${N(c, c.velho!)} tem consulta que não pode falhar, e há ${c.andar} andares de escada no meio.`,
    ops: c => [
      { rotulo: 'Descer na cadeira, com quatro vizinhos', sobre: 'Um lance por vez, parando', conto: `Quatro vizinhos, ${c.andar} andares, onze paradas. ${N(c, c.velho!)} disse que não era carregad${f(c.velho!, 'o', 'a')} assim desde o casamento.`, e: { a: 6, saude: -3, feliz: 3 }, viz: 1 },
      { rotulo: 'Pedir que o médico suba', sobre: 'Pode demorar um dia', conto: 'O médico do barco subiu com a lanterna na boca. Ficou para o café, que era só água quente com açúcar.', e: { estresse: 6, a: 2 } },
      { rotulo: 'Esperar a água baixar', sobre: 'A pressão medida três vezes ao dia', conto: `Você anotou a pressão de ${n(c, c.velho!)} num caderno, de oito em oito horas, e dormiu entre uma e outra.`, e: { estresse: 9, a: 3 } }
    ] },
  { id: 'd_so_noite', em: ['ilhado', 'vento'], fase: 'dias', peso: 4, curta: true, quando: c => c.R.so && !c.crianca,
    titulo: () => 'No escuro', texto: c => `Escuro completo. Você mora só, e faz ${c.R.bichos[0] ? `horas que só conversa com ${c.R.bichos[0].nome}` : 'um dia inteiro que não ouve a própria voz'}. No corredor, alguém ri.`,
    ops: c => [
      { rotulo: 'Levar a cadeira para o corredor', sobre: 'Há mais gente com a porta aberta', conto: 'Havia seis cadeiras, duas velas e uma história de fantasma pela metade. A sua foi a sétima.', e: { feliz: 7, estresse: -4 }, viz: 2 },
      { rotulo: 'Escrever para quem está longe', sobre: c.longe ? `Uma carta para ${c.longe.nome}` : 'Um caderno também escuta', conto: c.longe ? `Você escreveu quatro páginas para ${c.longe.nome} à luz de vela. Mandou só a última, que dizia tudo.` : 'Você escreveu quatro páginas para ninguém. Leu de manhã, e eram boas.', e: { feliz: 4, a: 4 } }
    ], a: c => c.longe },
  { id: 'd_oficio_barco', em: ['ilhado', 'vento'], fase: 'dias', peso: 5, curta: true, quando: c => (c.oficio === 'saude' || c.oficio === 'resgate') && !c.crianca, a: c => c.par,
    titulo: () => 'O barco passa às seis', texto: c => `Precisam de você, ${c.trabalho}. O barco dos voluntários para na sua portaria às seis da manhã e volta quando der.`,
    ops: c => [
      { rotulo: 'Ir todo dia', sobre: c.R.so ? 'O apartamento espera' : 'Quem fica em casa segura a falta', conto: 'Você saiu pela janela do primeiro andar quatro manhãs seguidas, com a bota pendurada no pescoço.', e: { feliz: 7, estresse: 7, saude: -3, ...(c.par ? { a: -2 } : {}) } },
      { rotulo: 'Ir dia sim, dia não', sobre: 'Dividir a falta', conto: 'No dia de ficar, você dormiu. No dia de ir, salvou o que deu. Nenhum dos dois pareceu bastante.', e: { feliz: 4, estresse: 3 } }
    ] },
  { id: 'd_filho_escuro', em: ['ilhado', 'vento'], fase: 'dias', peso: 5, curta: true, quando: c => !!c.criancas[0] && !c.crianca, a: c => c.criancas[0],
    titulo: c => `${c.criancas[0].nome} e o escuro`, texto: c => `${c.criancas[0].nome} quer saber se a luz volta amanhã. É a nona vez que pergunta, e você também quer saber.`,
    ops: c => { const p = c.criancas[0]; return [
      { rotulo: 'Montar uma cabana na sala', sobre: 'Dois lençóis e a lanterna', conto: `Dormiu todo mundo na cabana. Quando a luz voltou, ${p.nome} foi apagar.`, e: { a: 8, feliz: 4 }, med: { luz: -10 } },
      { rotulo: 'Dizer a verdade: ninguém sabe', sobre: 'E perguntar o que dá mais medo', conto: `${p.nome} pensou e disse que era o barulho da geladeira, que não havia mais. Vocês fizeram o barulho com a boca.`, e: { a: 6 } }
    ]; } },
  { id: 'd_crianca_janela', em: ['ilhado', 'vento'], fase: 'dias', peso: 7, curta: true, quando: c => c.crianca,
    titulo: () => 'Da janela se vê tudo', texto: () => 'Da janela dá para ver um fogão passando, um pneu, uma bola. Do outro lado da rua, na janela em frente, há uma criança também.',
    ops: () => [
      { rotulo: 'Escrever um cartaz bem grande', sobre: 'OI, com lápis de cor', conto: 'O OI voltou, escrito num lençol. Em três dias vocês trocaram nome, idade e o desenho de um tubarão.', e: { feliz: 8 } },
      { rotulo: 'Contar as coisas que passam', sobre: 'Alguém precisa anotar', conto: 'Quarenta e um pneus, seis bolas, um piano. Ninguém acredita no piano até hoje.', e: { feliz: 5 } }
    ] },
  { id: 'd_comida_jovem', em: ['ilhado', 'vento'], fase: 'dias', peso: 3, quando: c => !!c.jovens[0] && !c.crianca && c.R.idade >= 28, a: c => c.jovens[0],
    titulo: c => `${c.jovens[0].nome} comeu o que era de amanhã`, texto: c => `O pacote de biscoito está vazio e ${c.jovens[0].nome}, ${anos(c, c.jovens[0])} anos, olha para o teto.`,
    ops: c => [
      { rotulo: 'Entregar a chave da despensa', sobre: 'Quem controla é quem comeu', conto: `${c.jovens[0].nome} virou o fiscal mais duro que a casa já teve. Contava até as azeitonas.`.replace('o fiscal mais duro', f(c.jovens[0], 'o fiscal mais duro', 'a fiscal mais dura')), e: { a: 6 }, med: { comida: 6 } },
      { rotulo: 'Fazer as contas em voz alta', sobre: 'Quantos somos, quantos dias', conto: `Vocês dividiram o que restava em montinhos. ${c.jovens[0].nome} empurrou metade do ${f(c.jovens[0], 'dele', 'dela')} de volta.`, e: { a: 3, estresse: 2 }, med: { comida: 4 } }
    ] },

  /* ---------------------------------------------------------------- o calor */
  { id: 'c_bebe', em: ['calor', 'fumaca'], fase: 'dias', peso: 7, curta: true, quando: c => !!c.bebe && !c.crianca, a: c => c.bebe,
    titulo: c => `${c.bebe!.nome} parou de chorar`, texto: c => `Às três da tarde, ${c.bebe!.nome} está ${f(c.bebe!, 'quieto', 'quieta')} demais, com a fralda seca desde cedo.`,
    ops: c => [
      { rotulo: 'Ir ao posto agora', sobre: 'Pelo sol das três', conto: `Era começo de desidratação. Soro de colherinha, uma por minuto, e às seis ${c.bebe!.nome} já gritava de novo. Foi o melhor grito do ano.`, e: { a: 4, estresse: 7 }, med: { folego: 12 } },
      { rotulo: 'Banho morno, peito ou mamadeira de dez em dez minutos', sobre: 'E o posto, se em uma hora não mudar', conto: `Na sexta mamadeira a fralda molhou. Você avisou a casa inteira como quem anuncia gol.`, e: { a: 5, estresse: 4 }, med: { agua: -10, folego: 8 } }
    ] },
  { id: 'c_velho', em: ['calor', 'fumaca'], fase: 'dias', peso: 7, curta: true, quando: c => !!c.velho && !c.crianca, a: c => c.velho,
    titulo: c => `${N(c, c.velho!)} diz que não tem sede`, texto: c => `${N(c, c.velho!)}, ${anos(c, c.velho!)} anos, está de casaquinho no pior calor do ano e recusou o terceiro copo.`,
    ops: c => [
      { rotulo: 'Trocar a água por melancia, sopa fria e picolé', sobre: 'Água disfarçada', conto: `${N(c, c.velho!)} comeu meia melancia e disse que continuava sem sede. Sem sede e melhor.`, e: { a: 5 }, med: { folego: 12, agua: 4 } },
      { rotulo: 'Marcar os copos num papel na geladeira', sobre: 'Com assinatura', conto: `Eram oito quadradinhos por dia. ${N(c, c.velho!)} falsificou dois, e você fingiu não ver um.`, e: { a: 2, feliz: 2 }, med: { folego: 9 } }
    ] },
  { id: 'c_parente_so', em: ['calor'], fase: 'dias', peso: 5, curta: true, quando: c => !c.crianca && c.R.idade >= 18 && !!c.acolhe && anos(c, c.acolhe) >= 68, a: c => c.acolhe,
    titulo: c => `${N(c, c.acolhe!)} não atende`, texto: c => `${N(c, c.acolhe!)}, ${anos(c, c.acolhe!)} anos, mora do outro lado da cidade, no último andar, e não ${c.celular ? 'atende desde ontem' : 'dá notícia desde ontem'}.`,
    ops: c => [
      { rotulo: 'Atravessar a cidade ao meio-dia', sobre: 'Você chega derretendo', conto: `${N(c, c.acolhe!)} estava bem: tinha posto o telefone dentro do armário para não esquentar. Você ficou para o jantar.`.replace('tinha posto o telefone dentro do armário para não esquentar', c.celular ? 'tinha posto o telefone na geladeira para não esquentar' : 'tinha mudado a cama para o corredor'), e: { a: 7, saude: -3 }, med: { folego: -6 } },
      { rotulo: 'Trazer para a sua casa até passar', sobre: 'Mais uma cama, menos um medo', conto: `Veio com uma mala de fim de semana e ficou dezenove dias. ${N(c, c.acolhe!)} reorganizou os seus armários.`, e: { a: 8, estresse: 4 }, med: { agua: -8 } }
    ] },
  { id: 'c_obra', em: ['calor'], fase: 'dias', peso: 6, curta: true, quando: c => c.oficio === 'rua' && !c.crianca && !!c.trabalho,
    titulo: () => 'O serviço não para', texto: c => `Você é ${c.trabalho}, e o serviço é no sol. O encarregado olhou para o termômetro, guardou no bolso e disse que falta pouco.`,
    ops: () => [
      { rotulo: 'Propor começar às cinco da manhã', sobre: 'Parar ao meio-dia', conto: 'Você falou pelos outros nove. O encarregado resistiu até ver que o cimento também rendia mais às cinco.', e: { feliz: 5, estresse: 2 }, med: { folego: 10 } },
      { rotulo: 'Trabalhar e aguentar', sobre: 'Lenço molhado na nuca', conto: 'Na quinta-feira a parede entortou aos seus olhos. Você sentou na sombra antes de cair, e ninguém riu.', e: { saude: -7 }, med: { folego: -12 } }
    ] },
  { id: 'c_bicho', em: ['calor'], fase: 'dias', peso: 4, curta: true, quando: c => !!c.cao || !!c.gato || !!c.outros[0],
    titulo: c => `${(c.cao ?? c.gato ?? c.outros[0]).nome} deitou no ladrilho`, texto: c => { const b = c.cao ?? c.gato ?? c.outros[0]; return `${b.nome} achou o único ladrilho frio da casa, no banheiro, e não sai de lá há dois dias.`; },
    ops: c => { const b = c.cao ?? c.gato ?? c.outros[0]; return [
      { rotulo: 'Ceder o banheiro e molhar as patas', sobre: 'A casa toma banho em volta', conto: `Por uma semana, quem quis banho pediu licença a ${b.nome}.`, e: { feliz: 5 }, med: { agua: -4, folego: 4 } },
      ...(c.cao ? [{ rotulo: 'Passear só às cinco e às onze da noite', sobre: 'O asfalto de meio-dia queima a pata', conto: `Às cinco da manhã, a cidade inteira passeava cachorro. ${c.cao.nome} fez mais amigos em dez dias do que em um ano.`, e: { feliz: 4, saude: 1 } as Efeito70 }] : [{ rotulo: 'Pôr uma garrafa congelada perto', sobre: 'Enrolada num pano', conto: `${b.nome} dormiu abraçad${f(b, 'o', 'a')} à garrafa.`, e: { feliz: 4 } as Efeito70, med: { agua: -2, folego: 3 } }])
    ]; } },
  { id: 'c_ar', em: ['calor'], fase: 'dias', peso: 4, curta: true, quando: c => c.ar && !c.crianca && !!c.viz,
    titulo: () => 'A casa fresca da rua', texto: c => `Você tem ar-condicionado, e a rua sabe. ${c.viz!.nome} pergunta se pode deixar a mãe na sua sala, só da uma às cinco.`,
    ops: c => [
      { rotulo: 'Abrir a sala para a rua', sobre: 'A conta de luz é sua', conto: `No terceiro dia eram sete senhoras, um dominó e um bolo que ninguém confessou ter trazido.`, e: { custo: 260, feliz: 7 }, med: { folego: 5 }, viz: 3 },
      { rotulo: 'Só para a mãe', sobre: 'Quatro horas por dia', conto: `A mãe de ${c.viz!.nome} trouxe o tricô e saiu com um cachecol pronto, para quando esfriar.`, e: { custo: 90, feliz: 4 }, viz: 2 }
    ] },
  { id: 'c_noite', em: ['calor'], fase: 'dias', peso: 3, curta: true, quando: c => !c.ar && !c.crianca,
    titulo: () => 'Ninguém dorme', texto: c => `São duas da manhã e faz trinta e um graus ${c.casa ? 'no quarto' : `no ${c.andar ? `${c.andar}º andar` : 'térreo'}`}. ${c.par ? `${c.par.nome} virou para o outro lado pela décima vez.` : 'O travesseiro não tem mais lado frio.'}`,
    ops: c => [
      { rotulo: c.casa ? 'Levar os colchões para o quintal' : 'Levar os colchões para o terraço', sobre: 'Mosquito incluído', conto: c.casa ? 'Dormiu a casa toda no quintal, embaixo de um lençol. De manhã, o galo do vizinho estava em cima do seu pé.' : 'O terraço tinha mais nove colchões. Alguém roncava em outra língua.', e: { feliz: 6, a: 4 }, med: { folego: 10 } },
      { rotulo: 'Lençol molhado e janela aberta', sobre: 'Dura uma hora', conto: 'O lençol secou às três. Você molhou de novo, e de novo às quatro.', e: { a: 1 }, med: { agua: -6, folego: 5 } }
    ], a: c => c.par },
  { id: 'c_crianca', em: ['calor'], fase: 'dias', peso: 8, curta: true, quando: c => c.crianca && !!c.responsavel, a: c => c.responsavel,
    titulo: () => 'Não teve aula', texto: () => 'A escola fechou por causa do calor. A mangueira do quintal vizinho pinga, e metade da rua olha para ela.',
    ops: c => [
      { rotulo: 'Encher uma bacia na calçada', sobre: 'Cabem seis pés', conto: 'Eram onze pés de sete donos. A bacia virou piscina, navio e, no fim, lama.', e: { feliz: 9 }, med: { agua: -8, folego: 6 } },
      { rotulo: `Abanar ${n(c, c.responsavel!)} com a tampa da caixa`, sobre: 'Alguém precisa', conto: `${N(c, c.responsavel!)} dormiu dez minutos enquanto você abanava. Você contou depois, e eram dez mesmo.`, e: { a: 7 }, med: { folego: 6 } }
    ] },

  /* ---------------------------------------------------------------- a fumaça */
  { id: 'f_janela', em: ['fumaca'], fase: 'dias', peso: 4, curta: true, quando: c => !c.crianca && (!!c.velho || !!c.bebe),
    titulo: () => 'O peito que chia', texto: c => (c.velho ? `${N(c, c.velho)}, ${anos(c, c.velho)} anos, dorme sentado e tosse deitado. Dá para ouvir da sala.`.replace('sentado e tosse deitado', f(c.velho, 'sentado e tosse deitado', 'sentada e tosse deitada')) : `${c.bebe!.nome} respira com um assobio fino. Dá para ouvir da sala.`),
    ops: c => [
      { rotulo: c.longe ? `Passar a semana com ${c.longe.nome}, longe daqui` : 'Passar a semana longe da fumaça', sobre: 'Estrada, e o trabalho reclama', conto: 'Cem quilômetros depois, o céu voltou a ter cor. O peito levou mais dois dias para acreditar.', e: { custo: 500, saude: 4, a: 4 }, med: { folego: 16 } },
      { rotulo: 'Vedar um quarto com pano molhado', sobre: 'Uma sala limpa dentro da casa', conto: 'O quarto dos fundos virou aquário. Todo mundo entrava depressa e fechava a porta.', e: { estresse: 3 }, med: { ar: 14, agua: -4 } }
    ], a: c => c.longe },
  { id: 'f_cinza', em: ['fumaca'], fase: 'dias', peso: 3, curta: true, quando: () => true,
    titulo: () => 'Neva cinza', texto: c => `De manhã, ${c.casa ? 'o quintal' : 'o parapeito'} amanheceu branco de cinza. Um pedaço de folha queimada ainda tem o desenho inteiro das nervuras.`,
    ops: c => [
      { rotulo: 'Levar água e fruta para quem está no fogo', sobre: 'A brigada come o que aparece', conto: 'A brigada comeu quarenta laranjas em cinco minutos. Um deles pediu para ficar com o saco, para sentar em cima.', e: { custo: 120, feliz: 7 } },
      { rotulo: c.crianca ? 'Guardar a folha dentro de um livro' : 'Lavar tudo e fechar a casa', sobre: c.crianca ? 'Ninguém vai acreditar depois' : 'Amanhã tem mais', conto: c.crianca ? 'A folha está até hoje na página 64.' : 'Você lavou de manhã e lavou à tarde. À noite, a cinza voltou para buscar o balde.', e: c.crianca ? { feliz: 5 } : { estresse: 3 }, med: { ar: 6 } }
    ] },
  { id: 'f_brigada', em: ['fumaca', 'fogo'], fase: 'dias', peso: 5, curta: true, quando: c => c.oficio === 'resgate' && !c.crianca, a: c => c.par,
    titulo: () => 'Três semanas na linha', texto: c => `Você é ${c.trabalho}, e a turma vai render outra na linha do fogo. São turnos de doze horas.`,
    ops: () => [
      { rotulo: 'Ir com a primeira turma', sobre: 'Onde é pior', conto: 'Você voltou com a sobrancelha pela metade e cheiro de fogueira na alma. O bairro da linha ficou de pé.', e: { feliz: 7, saude: -6, a: -2 } },
      { rotulo: 'Cuidar da retaguarda', sobre: 'Água, comida, rádio', conto: 'Sem você, a água não teria chegado três vezes. Ninguém tirou foto, e a turma sabe.', e: { feliz: 4, estresse: 3 } }
    ] },

  /* ---------------------------------------------------------------- a seca */
  { id: 'e_banho', em: ['seca'], fase: 'dias', peso: 5, curta: true, quando: c => !!c.jovens[0] && !c.crianca, a: c => c.jovens[0],
    titulo: () => 'Vinte minutos de chuveiro', texto: c => `${c.jovens[0].nome}, ${anos(c, c.jovens[0])} anos, ficou vinte minutos no banho. A água de dois dias foi pelo ralo.`,
    ops: c => [
      { rotulo: 'Pôr uma ampulheta no banheiro', sobre: 'Três minutos para cada um', conto: `${c.jovens[0].nome} bateu o recorde da casa: um minuto e cinquenta, com xampu.`, e: { a: 3, feliz: 3 }, med: { agua: 14 } },
      { rotulo: 'Fazer carregar o balde da semana', sobre: 'Quem gasta sabe quanto pesa', conto: `No terceiro balde, ${c.jovens[0].nome} entendeu sozinh${f(c.jovens[0], 'o', 'a')} quanto pesa um banho.`, e: { a: -3 }, med: { agua: 20 } }
    ] },
  { id: 'e_fila', em: ['seca'], fase: 'dias', peso: 4, curta: true, quando: c => !!c.viz && !c.crianca,
    titulo: () => 'A fila do caminhão', texto: c => `O caminhão-pipa enche dois baldes por casa. ${c.viz!.nome} está atrás de você com três baldes vazios e um atestado dobrado na mão.`,
    ops: c => [
      { rotulo: 'Trocar de lugar na fila', sobre: 'Talvez não sobre para você', conto: `Sobrou meio balde. No dia seguinte, ${c.viz!.nome} guardou o seu lugar desde as quatro da manhã.`, e: { feliz: 5 }, med: { agua: -8 }, viz: 3 },
      { rotulo: 'Dividir o segundo balde', sobre: 'Um e meio para cada', conto: 'Vocês mediram com uma caneca, rindo, e ninguém trapaceou.', e: { feliz: 3 }, med: { agua: -3 }, viz: 2 },
      { rotulo: 'Encher os seus e ir', sobre: 'Regra é regra', conto: 'Você foi embora com os dois baldes cheios e os ombros também.', e: { feliz: -3 }, med: { agua: 10 } }
    ] },
  { id: 'e_horta', em: ['seca'], fase: 'dias', peso: 6, curta: true, quando: c => c.sitio && !c.crianca,
    titulo: () => 'O que se rega', texto: c => `O açude virou um prato de barro rachado. Dá para molhar uma coisa só: ${c.gado ? 'a horta, o pomar ou o cocho dos bichos' : 'a horta ou o pomar'}.`,
    ops: c => [
      ...(c.gado ? [{ rotulo: 'O cocho dos bichos', sobre: 'A horta se planta de novo', conto: 'A horta virou palha em duas semanas. O rebanho emagreceu e ficou.', e: { estresse: 4 } as Efeito70, med: { folego: 8 } }] : []),
      { rotulo: 'A horta', sobre: 'É o que se come', conto: 'Couve, abóbora e teimosia. Comeu-se verde o tempo todo, e o pomar perdeu as folhas.', e: { feliz: 3 }, med: { folego: 12 } },
      { rotulo: 'O pomar', sobre: 'Leva dez anos para crescer outro', conto: 'Você deu água de lavar louça para as mangueiras, uma caneca por pé. Todas brotaram no ano seguinte.', e: { feliz: 4 }, med: { folego: 4 } }
    ] },
  { id: 'e_retirar', em: ['seca'], fase: 'dias', peso: 8, quando: c => c.ano < 1960 && !!c.x?.real?.startsWith('br') && !c.crianca, a: c => c.par ?? c.adultos[0],
    titulo: () => 'Ir para a capital', texto: c => `Metade da rua já foi embora a pé, com a panela na cabeça. ${c.par ? `${c.par.nome} olha para a estrada toda tarde.` : 'Toda tarde passa mais gente na estrada.'}`,
    ops: c => [
      { rotulo: 'Ficar e cavar mais fundo', sobre: 'A cacimba velha tem mais dois metros', conto: 'A dois metros e meio a terra escureceu. Você provou o barro e chorou, porque estava frio.', e: { saude: -4, a: 3, feliz: 4 }, med: { agua: 24 } },
      { rotulo: c.acolhe || c.longe ? `Mandar os mais fracos para a casa de ${(c.acolhe ?? c.longe)!.nome}` : 'Pedir trabalho na frente de obras do governo', sobre: c.acolhe || c.longe ? 'Menos bocas, mais saudade' : 'Paga em farinha', conto: c.acolhe || c.longe ? `Foram no caminhão das quatro. ${(c.acolhe ?? c.longe)!.nome} escreveu que estavam engordando.` : 'Você quebrou pedra por três meses, por farinha, rapadura e o direito de ficar.', e: { estresse: 5 }, med: { agua: 14, folego: 8 } }
    ] },
  { id: 'e_crianca', em: ['seca'], fase: 'dias', peso: 8, curta: true, quando: c => c.crianca,
    titulo: () => 'O balde da escola', texto: () => 'A escola pediu que cada aluno levasse uma garrafa de água de casa. A sua veio pela metade.',
    ops: () => [
      { rotulo: 'Levar assim mesmo', sobre: 'Metade é metade', conto: 'A professora juntou as metades num balde só. Deu para a sopa e para a planta da sala.', e: { feliz: 5 }, med: { agua: -2 } },
      { rotulo: 'Guardar a água do banho para as plantas', sobre: 'Vira a sua tarefa', conto: 'Você virou o fiscal da bacia. A roseira da entrada ficou com cheiro de sabonete e não morreu.', e: { feliz: 5 }, med: { agua: 10 } }
    ] },
  { id: 'e_piscina', em: ['seca'], fase: 'dias', peso: 5, curta: true, quando: c => c.v.moradia.padrao >= 5 && c.casa && !c.crianca,
    titulo: () => 'A sua piscina', texto: () => 'A rua inteira faz fila com balde, e do portão se vê o azul da sua piscina.',
    ops: c => [
      { rotulo: 'Abrir o portão', sobre: 'Serve para o chão, a roupa e a descarga', conto: 'Em dois dias a piscina desceu um metro. As crianças da rua mediram com um cabo de vassoura.', e: { feliz: 7 }, viz: 3, med: { folego: 6 } },
      { rotulo: 'Cobrir e usar em casa', sobre: 'São meses de descarga', conto: 'A lona azul cobriu a água azul. No mercado, a conversa parava quando você entrava.', e: { feliz: -4 }, med: { agua: 26 } },
      ...(c.oficio === 'ensino' ? [{ rotulo: 'Mandar encher a caixa da escola', sobre: 'Onde você trabalha', conto: 'O caminhão tirou da piscina e pôs na escola. As aulas voltaram na segunda.', e: { feliz: 8 } as Efeito70 }] : [])
    ] },
  { id: 'e_roupa', em: ['seca'], fase: 'dias', peso: 3, curta: true, quando: c => !!c.par && !c.crianca, a: c => c.par,
    titulo: () => 'A pilha de roupa', texto: c => `A pilha de roupa suja tem a altura da mesa. ${c.par!.nome} acha que dá para usar a calça mais uma semana. A calça já fica em pé sozinha.`,
    ops: c => [
      { rotulo: 'Lavar tudo num dia só, com a água de três', sobre: 'A última leva sai cinza', conto: 'A primeira leva saiu branca, a segunda bege. A terceira definiu uma cor nova.', e: { a: 3 }, med: { agua: -10, folego: 12 } },
      { rotulo: `Dar razão a ${c.par!.nome}`, sobre: 'Todo mundo está igual', conto: 'Foi o mês em que ninguém no trabalho comentou a roupa de ninguém.', e: { a: 4 }, med: { agua: 6 } }
    ] },

  /* ---------------------------------------------------------------- fora de casa: quem abriu a porta */
  { id: 'a_favor', em: SAIU, fase: 'fora', peso: 5, quando: c => deFora(c) && !c.crianca, a: c => c.acolhe,
    titulo: c => `A casa de ${c.acolhe!.nome}`, texto: c => `${N(c, c.acolhe!)} deu a própria cama e jura que gosta do sofá. ${c.R.so ? 'É o terceiro dia, e só há um banheiro.' : `São ${1 + c.R.mora.filter(m => !m.p.especie).length} de vocês, um banheiro e o terceiro dia.`}`,
    ops: c => [
      { rotulo: 'Cozinhar para a casa toda', sobre: 'O mercado é por sua conta', conto: `Você descobriu onde ${n(c, c.acolhe!)} guarda o coador e fez almoço para todos. A cama continuou sendo sua.`, e: { custo: 180, a: 6 } },
      { rotulo: 'Trocar de cama na marra', sobre: 'Quem abriu a porta dorme bem', conto: `${N(c, c.acolhe!)} acordou na própria cama sem saber como. Você, no sofá, com o pé para fora.`, e: { a: 4, saude: -1 } },
      { rotulo: 'Deixar que cuidem de você', sobre: 'Só desta vez', conto: `${N(c, c.acolhe!)} pôs a sopa na sua frente e não perguntou nada. Você tomou tudo.`, e: { a: 3, estresse: -6 } }
    ] },
  { id: 'a_velho_abrigo', em: SAIU, fase: 'fora', peso: 6, quando: c => noAbrigo(c) && !!c.velho, a: c => c.velho,
    titulo: () => 'O colchão no chão', texto: c => `${N(c, c.velho!)} não consegue levantar do colchão no chão sem ajuda, e o banheiro fica do outro lado da quadra.`,
    ops: c => [
      { rotulo: 'Montar uma cama com os bancos do vestiário', sobre: 'Quatro bancos e muita corda', conto: `Ficou da altura certa. ${N(c, c.velho!)} disse que já dormiu em hotel pior, e citou o nome do hotel.`, e: { a: 6 } },
      { rotulo: 'Dormir ao lado, de sapato', sobre: 'Quatro idas ao banheiro por noite', conto: `Vocês atravessaram a quadra de braço dado quatro vezes, passando entre os que dormiam como quem anda em igreja.`, e: { a: 8, saude: -3 } }
    ] },
  { id: 'a_filho_abrigo', em: SAIU, fase: 'fora', peso: 5, quando: c => noAbrigo(c) && !!c.criancas[0] && !c.crianca, a: c => c.criancas[0],
    titulo: c => `${c.criancas[0].nome} fundou um time`, texto: c => `Em dois dias, ${c.criancas[0].nome} conhece as vinte crianças do ginásio e pergunta se dá para morar aqui.`,
    ops: c => [
      { rotulo: 'Entrar no time', sobre: 'Falta alguém no gol', conto: `Você tomou nove gols. ${c.criancas[0].nome} contou para o ginásio inteiro que você deixou.`, e: { a: 7, feliz: 5 } },
      { rotulo: 'Explicar que vocês vão voltar para casa', sobre: 'E que vai demorar um pouco', conto: `${c.criancas[0].nome} perguntou se o quarto ainda estava lá. Você disse que as paredes, sim.`, e: { a: 4, estresse: 3 } }
    ] },
  { id: 'a_cao_abrigo', em: SAIU, fase: 'fora', peso: 5, quando: c => noAbrigo(c) && !!c.cao && !!c.x?.prontos.includes(c.cao.id),
    titulo: () => 'Bicho não entra', texto: c => `Na porta do abrigo, um cartaz: bicho, não. ${c.cao!.nome} leu e sentou em cima do seu pé.`,
    ops: c => [
      { rotulo: 'Dormir do lado de fora com ele'.replace('ele', f(c.cao!, 'ele', 'ela')), sobre: 'Embaixo da marquise', conto: `Na segunda noite eram seis pessoas e nove bichos na marquise. Na terceira, abriram a sala dos fundos.`, e: { feliz: 5, saude: -3 } },
      { rotulo: 'Oferecer-se para organizar um canto dos bichos', sobre: 'Limpar todo dia é com você', conto: `Você varreu, pôs jornal, escreveu os nomes. ${c.cao!.nome} foi o primeiro hóspede e o mais comportado.`.replace('o primeiro hóspede e o mais comportado', f(c.cao!, 'o primeiro hóspede e o mais comportado', 'a primeira hóspede e a mais comportada')), e: { feliz: 6, estresse: 2 } }
    ] },
  { id: 'a_cozinha', em: SAIU, fase: 'fora', peso: 2, quando: c => noAbrigo(c) && !c.crianca,
    titulo: () => 'Duzentos almoços', texto: () => 'A cozinha do abrigo tem duas panelas grandes, uma faca boa e fila até a porta.',
    ops: c => [
      { rotulo: 'Assumir a faca', sobre: 'Quarenta quilos de cebola', conto: 'Você cortou cebola por três dias e teve, enfim, um motivo público para chorar.', e: { feliz: 6, saude: -1 }, viz: 1 },
      { rotulo: 'Fazer a lista de quem chegou e de quem falta', sobre: 'Papel, caneta e paciência', conto: `Sua letra achou onze pessoas. ${c.viz ? `Uma delas era a irmã de ${c.viz.nome}.` : 'Duas estavam no mesmo ginásio, em lados opostos.'}`, e: { feliz: 7, estresse: 3 }, viz: 1 },
      ...(c.oficio === 'ensino' ? [{ rotulo: 'Dar aula na arquibancada', sobre: 'Você tem prática com sala cheia', conto: 'A tabuada do sete ecoou no ginásio. Dois avós fizeram a prova escondidos.', e: { feliz: 8 } as Efeito70 }] : []),
      ...(c.oficio === 'saude' ? [{ rotulo: 'Abrir uma mesa de curativo', sobre: 'Todo mundo tem um corte', conto: 'Você fez trinta e dois curativos e descobriu uma pressão alta que ninguém sabia.', e: { feliz: 8, estresse: 2 } as Efeito70 }] : [])
    ] },
  { id: 'a_crianca_abrigo', em: SAIU, fase: 'fora', peso: 8, quando: c => c.crianca, a: c => c.responsavel,
    titulo: () => 'Dormir longe do quarto', texto: c => `${deFora(c) ? `Na casa de ${c.acolhe!.nome}` : 'No ginásio'}, a luz do corredor fica acesa a noite toda. ${c.responsavel ? `${N(c, c.responsavel)} finge que dorme.` : ''}`,
    ops: c => [
      { rotulo: c.responsavel ? `Fingir também, e segurar a mão ${f(c.responsavel, 'dele', 'dela')}` : 'Contar as luzes do teto', sobre: 'Ninguém precisa falar', conto: 'Fingiu-se tão bem naquele quarto que todo mundo dormiu.', e: { a: 7, estresse: -4 } },
      { rotulo: 'Perguntar se a casa vai continuar sua', sobre: 'A pergunta que está em todo mundo', conto: c.responsavel ? `${N(c, c.responsavel)} demorou para responder. "A casa é onde a gente estiver", disse, e você achou que era conversa de adulto. Depois, não.` : 'A moça do abrigo disse que ia descobrir. Voltou com um chocolate, que não era resposta e ajudou.', e: { a: 5 } }
    ] },
  { id: 'a_trab', em: SAIU, fase: 'fora', peso: 3, quando: c => !c.crianca && !!c.v.trabalho.atual && c.oficio !== 'resgate' && c.oficio !== 'saude',
    titulo: () => 'O chefe quer saber quando você volta', texto: c => `Você é ${c.trabalho}, e a roupa de trabalho está debaixo da lama ou do entulho. No trabalho, perguntam se dá para ir amanhã.`,
    ops: () => [
      { rotulo: 'Ir amanhã, com roupa emprestada', sobre: 'Oito horas pensando em outra coisa', conto: 'A calça era dois números maior. Ninguém riu, e alguém deixou um cinto na sua mesa.', e: { estresse: 5 } },
      { rotulo: 'Pedir a semana', sobre: 'Sem receber por ela', conto: 'O chefe disse que sim, com um "mas" no fim. Você não ouviu o fim.', e: { custo: 350, estresse: -4, feliz: 2 } }
    ] },
  { id: 'a_rua_tremor', em: ['tremor'], fase: 'fora', peso: 5, quando: c => c.x?.onde === 'rua',
    titulo: () => 'A noite no parque', texto: c => `Ninguém quer dormir embaixo de teto. O parque virou um quarto só, com ${c.R.idade < 30 ? 'violão' : 'rádio'} num canto e reza no outro.`,
    ops: c => [
      { rotulo: 'Repartir as cobertas da casa', sobre: 'Sempre falta uma', conto: `Faltou uma, e foi a sua. ${c.viz ? `${c.viz.nome} abriu a manta e chegou para o lado.` : 'Alguém que você nunca viu abriu a manta e chegou para o lado.'}`, e: { feliz: 6, saude: -1 }, viz: 2 },
      { rotulo: 'Ficar de vigia da rua', sobre: 'As casas estão abertas', conto: 'Você e mais três deram a volta no quarteirão até clarear. Só pegaram um gato em flagrante.', e: { estresse: 4, feliz: 3 }, viz: 1 }
    ] },
  { id: 'a_hotel', em: SAIU, fase: 'fora', peso: 4, quando: c => c.x?.onde === 'hotel' && !c.crianca,
    titulo: () => 'O café da manhã do hotel', texto: () => 'No hotel há toalha seca e pão quente. Na mesa ao lado, uma família come olhando para o seu sapato cheio de lama e reconhece.',
    ops: () => [
      { rotulo: 'Puxar a cadeira', sobre: 'Vocês vêm da mesma rua', conto: 'Eram do outro quarteirão. Vocês passaram a manhã desenhando no guardanapo onde cada um morava.', e: { feliz: 5 }, viz: 1 },
      { rotulo: 'Levar pão para quem ficou no abrigo', sobre: 'Uma sacola, duas', conto: 'A moça do café encheu a sacola e olhou para o outro lado.', e: { feliz: 6 } }
    ] }
];
