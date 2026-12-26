/**
 * VIDA 71 · o que acontece com quem tem duas casas. Cada situação só existe na vida em que cabe: `quando` lê a semana
 * que foi combinada, a distância, a idade, o emprego de cada um, quem ajuda, o bicho, a época.
 */
import type { Pessoa } from '../../tipos';
import { flex } from '../../texto';
import { cap70 } from '../../v70/efeitos70';
import type { C71, E71, Opcao71, Situacao71 } from '../casasTipos71';

const g = (p: Pessoa, m: string, f: string) => flex(p.genero, m, f);
const ele = (p: Pessoa) => g(p, 'ele', 'ela'), Ele = (p: Pessoa) => g(p, 'Ele', 'Ela'), o = (p: Pessoa) => g(p, 'o', 'a');
const op = (id: string, rotulo: Opcao71<C71>['rotulo'], e: Opcao71<C71>['e'], depois: Opcao71<C71>['depois'], quando?: Opcao71<C71>['quando']): Opcao71<C71> => ({ id, rotulo, e, depois, ...(quando ? { quando } : {}) });
const ope = (id: string, rotulo: Opcao71<E71>['rotulo'], e: Opcao71<E71>['e'], depois: Opcao71<E71>['depois'], quando?: Opcao71<E71>['quando']): Opcao71<E71> => ({ id, rotulo, e, depois, ...(quando ? { quando } : {}) });
const sem = (c: C71) => c.modo === 'semana';
const video = (c: C71) => c.cel && c.ano >= 2010;
const geladeira = (ano: number) => ano >= 1965;
const anosDe = (c: { v: C71['v'] }, p: Pessoa) => Math.floor((c.v.t - p.tNasc) / 12);
const separados = (c: C71) => c.irmaos.find(x => c.a.semana[x.id] && [...c.a.semana[x.id]].filter((d, k) => d !== c.s[k]).length >= 2);

export const SITUACOES71: Situacao71<C71>[] = [
  /* ------------------------------------------------ a semana que foi combinada */
  { id: 'irmaos', quando: c => sem(c) && c.i >= 2 && c.i <= 11 && !!separados(c), peso: 3,
    titulo: c => `${c.F} dormiu na porta do quarto vazio`, texto: c => { const x = separados(c)!; return `${x.nome} estava na outra casa. ${c.F} levou o travesseiro e deitou no corredor, em frente ao quarto ${g(x, 'dele', 'dela')}. É assim nas noites em que um está cá e o outro lá.`; },
    opcoes: [
      op('juntar', 'Pôr os irmãos nas mesmas noites', { f: 14, todos: 4, tom: 2, x: 'juntar' }, c => `${c.X} disse que já tinha pensado nisso. ${c.F} voltou a dormir na cama.`),
      op('ligar', 'Uma ligação de boa noite entre os dois', { f: 6 }, c => `Toda noite, às oito, um conta para o outro o que jantou. ${c.F} desliga primeiro.`, c => c.tel && c.i >= 4 && anosDe(c, separados(c)!) >= 4),
      op('ficar', 'Deixar a semana como está', { f: -6 }, c => `${c.F} parou de ir para o corredor. Agora dorme com a luz acesa.`)
    ] },
  { id: 'esqueceu', quando: c => sem(c) && c.trocas >= 3 && c.i >= 2 && c.i <= 7, peso: 2,
    titulo: c => `O paninho de ${c.F} ficou do outro lado`, texto: c => `Dez da noite, ${c.F} chorando, e o paninho na casa de ${c.X}. São ${c.trocas} trocas de casa por semana, e em cada uma alguma coisa fica.`,
    opcoes: [
      op('buscar', 'Ir buscar agora', { f: 8, estresse: 2 }, c => (c.perto === 'rua' ? `Você atravessou a rua de chinelo. ${c.X} já esperava no portão, com o paninho na mão.` : `Você foi e voltou. Quando chegou, ${c.F} dormia no sofá, de tênis.`)),
      op('pedir', c => `Pedir a ${c.X} que traga`, { f: 8, tom: -4 }, c => `${c.X} trouxe. Não quis entrar. ${c.F} dormiu em dois minutos.`),
      op('dois', 'Cortar o paninho em dois', { f: 4, tom: 3 }, c => `Uma metade para cada casa. ${c.F} achou estranho por uma semana e depois disse que eram irmãos.`)
    ] },
  { id: 'caderno', quando: c => sem(c) && c.trocas >= 3 && c.i >= 7 && c.i <= 14, peso: 2,
    titulo: c => `O caderno de ${c.F} estava na outra casa`, texto: c => `Terceiro bilhete da escola: ${c.F} não entregou o trabalho. O caderno ficou com ${c.X}, o livro com você.`,
    opcoes: [
      op('dobro', 'Comprar um jogo de material para cada casa', { f: 7, custo: 260 }, c => `Dois estojos, dois pares de tênis. ${c.F} agora só carrega o caderno de português.`),
      op('trocas', 'Propor menos trocas na semana', { f: 10, tom: 2, x: 'juntar' }, c => `Vocês juntaram as noites. ${c.X} perdeu uma quarta e ganhou um domingo.`, c => c.trocas >= 4),
      op('responsavel', c => `Dizer que a mochila é com ${c.F}`, { f: -4, laco: -2 }, c => `${c.F} arrumou a mochila sozinh${o(c.f)}. O caderno foi. O lanche, não.`)
    ] },
  { id: 'visita_curta', quando: c => sem(c) && c.n >= 6 && c.i >= 5 && c.tom >= 30 && !c.mama, peso: 2,
    titulo: c => (c.ano >= 1970 ? `${c.F} não quis descer do carro` : `${c.F} não quis entrar em casa`), texto: c => `Na volta da casa de ${c.X}, ${c.F} ficou dez minutos ${c.ano >= 1970 ? 'no banco de trás' : `sentad${o(c.f)} no degrau do portão`}. "É rápido demais", disse. É ${c.n === 7 ? 'só uma tarde' : 'uma noite'} por semana.`,
    opcoes: [
      op('mais', c => `Oferecer mais uma noite a ${c.X}`, { f: 12, tom: 12, x: 'mais_la' }, c => `${c.X} apareceu na primeira semana uma hora antes do combinado.`),
      op('jantar', 'Esticar a visita até depois do jantar', { f: 5, tom: 4 }, c => `${c.F} volta de pijama e já de dente escovado.`),
      op('assim', 'Explicar que é assim', { f: -7 }, c => `${c.F} entendeu. Entender não ajudou muito.`)
    ] },
  { id: 'teen_quarto', quando: c => sem(c) && c.i >= 13 && c.trocas >= 2, peso: 2.5,
    titulo: c => `${c.F} não quer mais trocar de quarto`, texto: c => `"Eu tenho duas gavetas aqui e uma lá. Não tenho um quarto." ${c.F} tem ${c.i} anos e pediu para parar num lugar só.`,
    opcoes: [
      op('la', c => `Deixar morar com ${c.X}, com fim de semana aqui`, { f: 14, laco: -3, tom: 6, x: 'mora_la' }, c => `${c.F} levou o pôster e deixou o violão. "É para ter o que fazer aqui."`, c => c.n < 7),
      op('ca', 'Dizer que pode morar aqui direto', { f: 12, tom: -8, x: 'mora_ca' }, c => `${c.X} demorou dois dias para responder. Depois mandou as roupas de inverno.`),
      op('quinzena', 'Trocar só uma vez por semana', { f: 7, tom: 1, x: 'juntar' }, () => `Domingo à noite virou o dia da mala. Uma mala só.`, c => c.trocas >= 3),
      op('nao', 'Manter a semana', { f: -9, laco: -4 }, c => `${c.F} cumpre o combinado com fone no ouvido.`)
    ] },
  { id: 'teen_fica', quando: c => c.i >= 14 && c.n >= 4 && c.modo !== 'semana', peso: 2,
    titulo: c => `${c.F} não quer viajar no feriado`, texto: c => `Era a vez de ${c.X}. ${c.F} tem uma festa, um ensaio e alguém que ${ele(c.f)} não quis dizer quem é.`,
    opcoes: [
      op('ir', 'Fazer cumprir a ida', { f: -8, tom: 6 }, c => `${c.F} foi. ${c.X} contou depois que no segundo dia já estava rindo.`),
      op('vem', c => `Convidar ${c.X} a vir para cá`, { f: 7, tom: 5, custo: 200 }, c => `${c.X} ficou numa pensão perto. ${c.F} apresentou a pessoa da festa aos dois, de uma vez.`),
      op('deixa', 'Deixar ficar', { f: 6, tom: -9 }, c => `${c.X} ouviu a notícia no telefone e desligou dizendo que tudo bem. Não estava.`)
    ] },
  { id: 'bebe_mama', quando: c => c.mama === 'c' && c.n < 7, peso: 4, regra: { unica: true },
    titulo: c => `${c.F} ainda mama de madrugada`, texto: c => `Nas noites na casa de ${c.X}, ${c.F} acorda às duas procurando você. ${c.X} passeia pela sala até as quatro.`,
    opcoes: [
      op('dia', 'Trocar as noites por tardes, até desmamar', { f: 12, tom: -2, x: 'menos_la' }, c => `${c.X} chega às duas e devolve às sete, de banho tomado. As noites ficaram para depois.`),
      op('leite', 'Mandar o leite na bolsa térmica', { f: 5, tom: 6, estresse: 3 }, c => `${c.X} aprendeu a esquentar sem ferver. Você aprendeu a dormir uma noite.`),
      op('igual', 'Manter como está', { f: -9 }, c => `${c.F} chora menos. Também mama menos, e a consulta de peso deu isso.`)
    ] },
  { id: 'bebe_la', quando: c => c.mama === 'l' && c.modo !== 'ferias', peso: 3, regra: { unica: true },
    titulo: c => `Você vê ${c.F} três horas por vez`, texto: c => `${c.F} mama, e ${c.X} não solta à noite. Na última visita, ${c.F} estranhou o seu colo.`,
    opcoes: [
      op('todo_dia', 'Ir todo fim de tarde, para o banho', { f: 10, tom: 6, laco: 6, estresse: 3 }, c => `O banho é seu. ${c.F} já ri quando ouve a campainha.`, c => c.modo === 'semana'),
      op('dorme', 'Pedir para dormir no sofá no fim de semana', { f: 6, tom: 4, laco: 4 }, c => `Você acordou às três com ${c.F} e foi ${c.X} quem não levantou, pela primeira vez.`),
      op('esperar', 'Esperar crescer', { laco: -6, estresse: 2 }, c => `${c.F} começou a andar numa terça. Você soube na sexta.`)
    ] },

  /* ------------------------------------------------ trabalho, ajuda, dinheiro */
  { id: 'plantao_la', quando: c => sem(c) && c.i >= 4 && c.i <= 14 && !c.avoEx && !c.parExMora && c.plantaoEx.some(d => c.s[d] === 'l'), peso: 3,
    titulo: c => `${c.F} jantou na casa da vizinha`, texto: c => `Era noite de plantão de ${c.X}, e a noite era ${g(c.ex, 'dele', 'dela')}. ${c.F} contou que comeu bem. Contou também que é toda semana.`,
    opcoes: [
      op('fico', 'Oferecer ficar nas noites de plantão', { f: 8, tom: 7, x: 'menos_la' }, c => `${c.X} não gostou da pergunta e gostou da resposta. No plantão, ${c.F} dorme aqui.`),
      op('cobrar', 'Perguntar por que não avisou', { tom: -9, f: 2 }, () => `"Porque você ia falar exatamente assim." Agora avisa, por bilhete.`),
      op('vizinha', 'Agradecer à vizinha', { f: -2, tom: 2 }, () => 'Você levou um bolo. Ela disse que não dá trabalho nenhum, e que não é a única noite.')
    ] },
  { id: 'plantao_ca', quando: c => sem(c) && c.i <= 13 && !c.avo && !c.par && c.plantao.some(d => c.s[d] === 'c'), peso: 3,
    titulo: c => `Você trabalha de noite, e ${c.F} está cá`, texto: c => `Três semanas pedindo favor para alguém dormir com ${c.F}. Ontem ninguém pôde, e você atendeu o trabalho com ${ele(c.f)} dormindo em duas cadeiras.`,
    opcoes: [
      op('trocar', c => `Dar essa noite a ${c.X}`, { f: 7, tom: 8, x: 'mais_la' }, c => `${c.X} perguntou se você tinha certeza. Você tinha sono.`),
      op('pagar', 'Pagar alguém para dormir em casa', { f: 5, custo: 900 }, c => `A moça conta história de assombração. ${c.F} pede plantão.`),
      op('chefe', 'Pedir para trocar de turno', { f: 5, estresse: 4 }, () => 'A escala mudou por dois meses. Depois voltou, e você já sabia a quem pedir.')
    ] },
  { id: 'avo_ajuda', quando: c => !!c.avo && !!c.v.trabalho.atual && c.i >= 4 && c.i <= 12 && c.n >= 1 && c.modo === 'semana', regra: { unica: true },
    titulo: c => `${c.avo!.nome} quer buscar ${c.F} na escola`, texto: c => `Você chega tarde, e ${c.avo!.nome} se ofereceu: escola, lanche e lição. ${c.X} soube por ${c.F} e perguntou desde quando ${g(c.avo!, 'o avô', 'a avó')} decide.`,
    opcoes: [
      op('explicar', c => `Contar tudo a ${c.X} antes de começar`, { f: 6, tom: 7 }, c => `${c.X} pediu só uma coisa: que ${c.avo!.nome} não falasse da separação. ${c.avo!.nome} prometeu, contrariad${o(c.avo!)}.`),
      op('comecar', 'Começar na segunda', { f: 7, tom: -6 }, c => `${c.F} faz a lição com bolo. ${c.X} passou a buscar na sexta uma hora antes.`),
      op('recusar', 'Agradecer e dar outro jeito', { f: -2, estresse: 3 }, c => `${c.avo!.nome} disse que entendia. Fez o bolo do mesmo jeito.`)
    ] },
  { id: 'atraso_ex', quando: c => (c.a.atraso ?? 0) >= 2, peso: 6, regra: { espera: 6 },
    titulo: c => `${c.X} deve ${c.a.atraso} meses`, texto: c => `O dinheiro ${c.menores.length > 1 ? 'das crianças' : `de ${c.F}`} não caiu. ${c.ex.renda < 2500 ? `Você soube que ${c.X} anda fazendo conta no mercado.` : `Na semana passada, ${c.F} ${c.i >= 12 ? 'chegou de tênis novo, comprado lá' : 'chegou com um brinquedo novo de lá'}.`}`,
    opcoes: [
      op('conversar', 'Perguntar o que houve', { tom: 6, x: 'quita' }, c => `${c.X} pagou em três vezes. Na última, mandou junto um pedido de desculpas curto.`),
      op('folha', 'Pedir o desconto direto no salário', { tom: -12, x: 'folha' }, () => `Agora cai todo mês, no mesmo dia, sem recado nenhum.`, c => podeFolha(c)),
      op('segurar', 'Cobrir o que falta e não falar nada', { tom: 2, estresse: 4, custo: 600 }, () => 'O mês fechou. A conta de quem deve ficou na sua cabeça.')
    ] },
  { id: 'atraso_meu', quando: c => c.deve && c.i >= 5 && c.i <= 15 && c.v.financas.conta < 200, peso: 5,
    titulo: () => 'A pensão deste mês não vai sair inteira', texto: c => `A conta está no fim, e ${c.X} espera o depósito. ${c.F} tem passeio da escola na sexta.`,
    opcoes: [
      op('avisar', 'Avisar antes de atrasar', { tom: 3, estresse: 2 }, c => `${c.X} respondeu "obrigad${o(c.ex)} por avisar". Fazia tempo que não respondia.`),
      op('vender', 'Vender alguma coisa e pagar', { tom: 6, feliz: -3 }, c => `Foi o relógio. ${c.F} foi ao passeio e trouxe uma pedra para você.`),
      op('sumir', 'Não atender o telefone', { tom: -14, f: -5, laco: -4 }, c => `${c.X} parou de ligar. Quem perguntou foi ${c.F}.`)
    ] },
  { id: 'gasto_extra', quando: c => c.a.dinheiro === 'dividido' && c.i >= 6, peso: 2,
    titulo: c => (c.i >= 12 ? `O aparelho nos dentes de ${c.F}` : `Os óculos novos de ${c.F}`), texto: c => `Isso não estava em nenhum dos lados da lista. ${c.X} acha que é saúde, e saúde ficou com você.`,
    opcoes: [
      op('meio', 'Meio a meio, com recibo', { f: 4, tom: 5, custo: 450 }, c => `${c.X} mandou a metade no mesmo dia, com os centavos.`),
      op('inteiro', 'Pagar inteiro para não discutir', { f: 4, tom: 1, custo: 900 }, () => 'Você pagou. Anotou também.'),
      op('lista', 'Abrir a lista e refazer tudo', { tom: -5, estresse: 3 }, c => `Duas horas, café frio e uma lista nova. Agora ${c.i >= 12 ? 'dente' : 'óculos'} tem nome e dono.`)
    ] },
  { id: 'presente_caro', quando: c => c.i >= 6 && c.i <= 12 && c.ex.renda > 0 && c.v.financas.conta < c.ex.renda * 3, peso: 1.5,
    titulo: c => `${c.X} deu um presente que você não pode dar`, texto: c => `${c.ano >= 2005 ? 'Um videogame novo' : c.ano >= 1960 ? 'Uma bicicleta zero' : 'Um trem de lata que anda sozinho'}. ${c.F} contou três vezes no mesmo jantar e depois pediu desculpa por contar.`,
    opcoes: [
      op('alegrar', 'Pedir para ver e brincar junto', { f: 8, laco: 4, tom: 4 }, c => `${c.F} ganhou de você quatro vezes. Na quinta, deixou.`),
      op('combinar', c => `Combinar um limite com ${c.X}`, { tom: 4, f: 1 }, c => `"Eu exagerei", disse ${c.X}. "É que eu vejo pouco."`, c => c.tom >= 45),
      op('empatar', 'Comprar um à altura', { f: 3, tom: -5, custo: 1500 }, c => `${c.F} agora sabe quanto vale pedir.`)
    ] },

  /* ------------------------------------------------ saúde, bicho, quarto */
  { id: 'febre_la', quando: c => c.i <= 9 && c.modo === 'semana' && c.n <= 6 && c.tel, peso: 1.5,
    titulo: c => `Febre na casa de ${c.X}`, texto: c => `Meia-noite. ${c.cel ? 'Mensagem' : 'Telefone'} de ${c.X}: "${c.F} com 39. Já dei o remédio. Estou de olho."`,
    opcoes: [
      op('ir', 'Ir até lá', { f: 6, tom: -3, estresse: 2 }, c => `${c.X} abriu a porta sem falar nada e pôs água para o café. Vocês se revezaram até as cinco.`),
      op('confiar', 'Confiar e pedir notícia de hora em hora', { f: 3, tom: 9, estresse: 3 }, () => `A notícia veio de hora em hora. Às quatro: "Baixou. Vai dormir."`),
      op('trazer', 'Mandar trazer para cá', { f: -4, tom: -10 }, c => `${c.F} fez a viagem enrolad${o(c.f)} num cobertor. ${c.X} foi embora sem entrar.`)
    ] },
  { id: 'remedio', quando: c => !!c.doenca && c.trocas >= 2 && c.modo === 'semana', peso: 5,
    titulo: c => `O remédio de ${c.F} ficou na outra casa`, texto: c => `${c.F} tem ${c.doenca} e toma remédio todo dia. Na troca de ontem, a caixa ficou lá, e uma dose passou.`,
    opcoes: [
      op('duas', 'Uma caixa em cada casa e uma tabela na cozinha', { f: 12, tom: 4, custo: 220 }, c => `A mesma tabela nas duas cozinhas. ${c.X} faz o X de vermelho, você de azul.`),
      op('uma', 'Deixar o remédio, e mais uma noite, nesta casa', { f: 9, tom: -5, x: 'menos_la' }, c => `Menos trocas, menos doses perdidas. ${c.X} pediu para ir junto às consultas.`),
      op('culpa', c => `Dizer a ${c.X} que a culpa foi de lá`, { tom: -11 }, c => `${c.X} mostrou o bilhete que você não tinha lido. A caixa estava na primeira linha.`)
    ] },
  { id: 'bicho', quando: c => !!c.pet && !c.a.bicho && c.i >= 4 && c.i <= 15 && c.n <= 5 && c.modo === 'semana' && ['rua', 'bairro'].includes(c.perto), peso: 2, regra: { unica: true },
    titulo: c => `${c.F} quer levar ${c.pet!.nome} junto`, texto: c => `"${c.pet!.nome} fica esperando na porta quando eu vou." ${c.F} já separou a tigela.`,
    opcoes: [
      op('vai', c => `${c.pet!.nome} vai e volta com as crianças`, { f: 11, tom: 3, x: 'bicho_vai' }, c => `${c.X} jurou que não queria bicho em casa. Na segunda semana, comprou uma caminha.`),
      op('foto', 'Mandar uma foto toda noite', { f: 5 }, c => `${c.pet!.nome} aparece todo dia às oito, quase sempre de costas.`, c => c.cel),
      op('fica', c => `${c.pet!.nome} é desta casa`, { f: -5 }, c => `${c.F} se despede d${g(c.pet!, 'ele', 'ela')} por mais tempo do que de você.`)
    ] },
  { id: 'sem_quarto', quando: c => c.apertado && c.quartosEx >= 2 && !c.apertadoLa && c.i >= 6 && c.n >= 2, peso: 2.5,
    titulo: c => `${c.F} dorme na sala`, texto: c => `Na casa de ${c.X} há um quarto com porta. Aqui, ${c.F} espera todo mundo ir dormir para abrir a cama.${c.i >= 12 ? ` Aos ${c.i}, isso virou assunto.` : ''}`,
    opcoes: [
      op('quarto', 'Dar o seu quarto e ficar com a sala', { f: 11, laco: 5, estresse: 3 }, c => `${c.F} pôs o nome na porta com fita. Você descobriu que o sofá tem um lado bom.`),
      op('divisoria', 'Fazer uma divisória', { f: 7, custo: 700 }, c => `Uma estante virada, uma cortina, um abajur. ${c.F} chama de apartamento.`),
      op('esperar', 'Pedir paciência', { f: -5 }, c => `${c.F} disse que tudo bem. Passou a pedir para ir mais cedo à casa de ${c.X}.`)
    ] },
  { id: 'sem_quarto_la', quando: c => c.apertadoLa && !c.apertado && c.i >= 7 && c.i <= 12 && c.n <= 5 && c.modo === 'semana', peso: 2,
    titulo: c => `Colchão no chão na casa de ${c.X}`, texto: c => `${c.X} alugou o que deu: ${c.quartosEx === 1 ? 'um quarto só' : 'dois quartos para muita gente'}. ${c.F} disse que é acampamento. Disse também que as costas doem.`,
    opcoes: [
      op('cama', 'Emprestar a cama que sobrou', { f: 9, tom: 10 }, c => `${c.X} montou errado e ligou para perguntar do parafuso. Foi uma conversa inteira sem briga.`),
      op('calar', 'Não se meter', { f: -2, tom: 1 }, c => `No aniversário, ${c.X} comprou uma cama. Usada, com adesivo de foguete.`),
      op('usar', 'Dizer que assim não dá para dormir lá', { f: -5, tom: -13 }, c => `${c.X} ficou quiet${o(c.ex)}. "É o que eu tenho", falou, e ${c.F} ouviu.`)
    ] },

  /* ------------------------------------------------ gente nova */
  { id: 'par_novo_meu', quando: c => !!c.par && c.anos <= 8 && c.i >= 4 && !c.v.vinculos[c.par.id]?.convivio.includes('casa'), peso: 3,
    titulo: c => `${c.par!.nome} quer conhecer ${c.F}`, texto: c => `${c.par!.nome} perguntou do que ${c.F} gosta e guardou a resposta. ${c.X} ainda não sabe que existe ${c.par!.nome}.`,
    opcoes: [
      op('sorvete', 'Uma hora, lugar neutro, sorvete', { f: 6, par: 4 }, c => `${c.par!.nome} não tentou ser engraçad${o(c.par!)}. Na volta, ${c.F} disse: "${Ele(c.par!)} é normal". É elogio.`),
      op('avisar', c => `Contar primeiro a ${c.X}`, { tom: 9, f: 3 }, c => `${c.X} ficou quiet${o(c.ex)} um tempo. "Gosta de criança?" Você disse que sim. "Então tá."`),
      op('ja_dorme', 'Deixar acontecer no café da manhã', { f: -9, tom: -7, par: 2 }, c => `${c.F} encontrou ${c.par!.nome} na cozinha, de meia. Contou no portão, na primeira troca.`)
    ] },
  { id: 'chamou_mae', quando: c => !!c.parEx && c.parExMora && c.i >= 2 && c.i <= 6 && c.parEx.genero === c.v.eu.genero && c.n <= 6, peso: 3, regra: { unica: true },
    titulo: c => `${c.F} chamou ${c.parEx!.nome} de ${c.euSou}`, texto: c => `Quem contou foi ${c.parEx!.nome}, sem graça: "Saiu sem querer, na hora do banho. Achei melhor você saber por mim."`,
    opcoes: [
      op('agradecer', 'Agradecer por ter contado', { f: 6, tom: 11, feliz: -2 }, c => `Vocês trocaram telefone. Foi ${c.parEx!.nome} quem avisou do piolho.`),
      op('conversar', c => `Conversar com ${c.F}, sem bronca`, { f: 8, tom: 2 }, c => `${c.F} fez a conta nos dedos e chegou a um número maior do que o seu. Pareceu satisfeit${o(c.f)}.`),
      op('proibir', 'Pedir que não se repita', { f: -11, tom: -10 }, c => `Não se repetiu. ${c.F} também parou de contar o que faz na outra casa.`)
    ] },
  { id: 'regras', quando: c => c.parExMora && !!c.parEx && c.i >= 7 && c.i <= 15 && c.n <= 6 && c.modo === 'semana', peso: 1.5,
    titulo: () => '"Lá eu posso"', texto: c => `Na casa de ${c.X} e ${c.parEx!.nome}, ${c.F} dorme às onze${c.ano >= 1960 ? ' e janta vendo televisão' : ''}. Aqui, às nove, à mesa. ${c.F} já sabe usar isso.`,
    opcoes: [
      op('tres', 'Combinar três regras iguais nas duas casas', { f: 7, tom: 6 }, c => `Hora de dormir, lição, resposta malcriada. O resto é de cada casa. ${c.F} perdeu o melhor argumento.`, c => c.tom >= 40),
      op('casa', '"Aqui é aqui"', { f: 1, laco: -2 }, c => `${c.F} respondeu "eu sei" sessenta vezes em um mês.`),
      op('afrouxar', 'Afrouxar um pouco também', { f: 3, laco: 2, tom: 1 }, () => 'Dez da noite nas sextas. A casa não caiu.')
    ] },
  { id: 'bebe_ex', quando: c => !!c.bebeEx && c.v.t - c.bebeEx.tNasc < 24 && c.i >= 3 && c.i <= 10, peso: 4, regra: { unica: true },
    titulo: c => `Nasceu ${c.bebeEx!.nome || 'um bebê'} na casa de ${c.X}`, texto: c => `${c.F} ganhou ${g(c.bebeEx!, 'um meio-irmão', 'uma meia-irmã')}. Voltou dizendo que o quarto agora tem berço e que ninguém pode correr no corredor.`,
    opcoes: [
      op('presente', c => `Mandar um presente por ${c.F}`, { f: 7, tom: 9, custo: 120 }, c => `${c.F} entregou como se fosse ideia ${g(c.f, 'dele', 'dela')}. ${c.X} mandou uma foto dos dois.`),
      op('tempo', c => `Um sábado só com ${c.F}`, { f: 9, laco: 5 }, c => `Vocês foram de ônibus até o ponto final, só para ver onde era. Na volta, ${c.F} perguntou se bebê chora para sempre.`),
      op('perguntar', 'Perguntar se está faltando atenção lá', { f: -3, tom: -5 }, c => `${c.F} disse que não. ${c.X} soube da pergunta.`)
    ] },
  { id: 'casamento_ex', quando: c => !!c.parEx && c.ex.npc19?.uniao?.tipo === 'casados' && c.v.t - c.ex.npc19.uniao.t < 18 && c.i >= 5 && c.i <= 12 && c.modo !== 'ferias', peso: 4, regra: { unica: true },
    titulo: c => `${c.F} vai levar as alianças de ${c.X}`, texto: c => `${c.X} e ${c.parEx!.nome} casaram no papel, e a festa ficou para agora, bem no seu fim de semana. ${c.F} ensaiou o passo na sala, e parou quando viu você olhando.`,
    opcoes: [
      op('ensaiar', 'Ensaiar junto', { f: 11, tom: 8, laco: 4 }, c => `Você fez a parte do corredor. ${c.F} não tropeçou no dia.`),
      op('troca', 'Pedir outro fim de semana em troca', { tom: 0, f: 2 }, () => 'Trocaram. Está anotado nos dois calendários.'),
      op('dificil', 'Dizer que não se sente bem com isso', { f: -7, laco: -3 }, c => `${c.F} foi e contou só que o bolo era de coco.`)
    ] },
  { id: 'pequeno_meu', quando: c => !!c.bebeMeu && c.v.t - c.bebeMeu.tNasc < 24 && c.i >= 5 && c.i <= 12 && c.n <= 6, peso: 3, regra: { unica: true },
    titulo: c => `"${c.bebeMeu!.nome} mora aqui todo dia"`, texto: c => `${c.F} fez a conta: ${c.bebeMeu!.nome} não precisa de mala. Falou isso arrumando a ${g(c.f, 'dele', 'dela')}.`,
    opcoes: [
      op('gaveta', 'Tirar a mala: tudo em dobro, nas duas casas', { f: 10, custo: 380 }, c => `${c.F} agora vai de mãos vazias. Balança os braços no portão.`),
      op('noite', 'Pedir mais uma noite aqui', { f: 7, tom: -4, x: 'menos_la' }, c => `${c.X} deu a noite de domingo. Pediu para você não acostumar.`, c => c.n < 7 && c.modo === 'semana'),
      op('explicar', 'Explicar que as famílias são assim', { f: -2 }, c => `${c.F} ouviu tudo e perguntou quem inventou.`)
    ] },

  /* ------------------------------------------------ o que ficou da separação */
  { id: 'voltam', quando: c => c.anos <= 3 && c.i >= 4 && c.i <= 10 && !c.parExMora && !c.par, peso: 3, regra: { unica: true },
    titulo: () => '"Vocês voltam?"', texto: c => `${c.F} perguntou no escuro, quando você já tinha apagado a luz. ${c.tom >= 60 ? `Tinha visto você e ${c.X} rindo no portão.` : 'Guardou a pergunta desde o domingo.'}`,
    opcoes: [
      op('nao', 'Dizer que não, e que não foi por causa de criança', { f: 7, laco: 4 }, c => `${c.F} ficou calad${o(c.f)}. Depois perguntou se podia pôr o nome nas duas caixas de correio.`),
      op('talvez', 'Dizer que não sabe', { f: -6 }, c => `${c.F} passou a contar os dias em que vocês dois sorriam.`),
      op('juntos', c => `Responder com ${c.X} junto`, { f: 10, tom: 6 }, c => `Os três no banco da praça. ${c.X} falou a parte difícil.`, c => c.tom >= 45)
    ] },
  { id: 'culpa', quando: c => c.culpa === 'eu' && c.i >= 9 && c.anos <= 6, peso: 4, regra: { unica: true },
    titulo: c => `${c.F} soube por que vocês se separaram`, texto: c => `Ouviu na casa de ${c.X}, atrás da porta. Não gritou. Perguntou se era verdade que teve outra pessoa.`,
    opcoes: [
      op('verdade', 'Dizer que é verdade', { f: 3, laco: -4, tom: 5 }, c => `${c.F} ficou duas semanas sem falar direito. Na terceira, pediu ajuda com a lição.`),
      op('adulto', 'Dizer que é assunto de adulto', { f: -6, laco: -5 }, c => `"Então é verdade." ${c.F} fechou a porta sem bater.`),
      op('ex', c => `Brigar com ${c.X} por ter deixado ouvir`, { f: -8, tom: -14 }, c => `${c.X} disse que não contou. ${c.F} ouviu essa briga também.`)
    ] },
  { id: 'traido', quando: c => c.culpa === 'ex' && c.i >= 8 && c.anos <= 6, peso: 4, regra: { unica: true },
    titulo: c => `${c.F} pergunta por que vocês se separaram`, texto: c => `Você sabe a resposta. ${c.F} só sabe que ${c.tel ? 'alguém ligava e desligava' : 'chegava carta sem remetente'}.`,
    opcoes: [
      op('poupar', 'Dizer que não deu certo entre vocês dois', { f: 6, tom: 8, estresse: 3 }, c => `${c.X} ficou sabendo da resposta e não achou o que dizer. Mandou "obrigad${o(c.ex)}".`),
      op('contar', 'Contar tudo', { f: -9, tom: -12, feliz: 2 }, c => (c.n >= 4 ? `${c.F} não quis ir na sexta. Nem na outra.` : `${c.F} voltou para a casa de ${c.X} e passou a semana de porta fechada.`)),
      op('perguntar', c => `Mandar perguntar a ${c.X}`, { f: -3, tom: -4 }, c => `${c.F} perguntou. ${c.X} respondeu a metade.`)
    ] },
  { id: 'recado', quando: c => c.tom < 42 && c.i >= 6 && c.modo === 'semana', peso: 3,
    titulo: c => `${c.F} virou correio`, texto: c => `"${cap70(c.La)} mandou dizer que o tênis é com você." ${c.F} decora os recados no caminho e troca uma palavra ou outra.`,
    opcoes: [
      op('direto', 'Falar direto, só o necessário', { f: 11, tom: 7 }, c => `Vocês combinaram um caderno na mochila. ${c.F} leva e não lê. Quase nunca.`),
      op('responder', 'Mandar a resposta', { f: -9, tom: -4 }, c => `"Diz que o tênis pode vir da casa ${g(c.ex, 'dele', 'dela')}." ${c.F} disse outra coisa, para não dar briga.`),
      op('ignorar', 'Fingir que não ouviu', { f: -3 }, () => `O tênis continua furado.`)
    ] },
  { id: 'porta_familia', quando: c => sem(c) && !!c.avoEx && c.i <= 14 && c.anos >= 1 && c.n >= 1, peso: 1.5, regra: { espera: 12 },
    titulo: c => `${c.avoEx!.nome} sente falta de ${c.F}`, texto: c => `${g(c.avoEx!, 'O pai', 'A mãe')} de ${c.X} ${c.tel ? 'ligou para você' : 'bateu na sua porta'}, sem avisar ${c.X}: queria ver ${g(c.f, 'o neto', 'a neta')} também na sua semana.`,
    opcoes: [
      op('almoco', 'Convidar para um almoço', { f: 7, tom: 6, custo: 90 }, c => `${c.avoEx!.nome} trouxe a sobremesa e não falou da separação. Lavou a louça.`),
      op('leva', 'Levar uma tarde por mês', { f: 6, tom: 4 }, c => (c.i >= 4 ? `${c.F} volta de lá sabendo de cor histórias de ${c.X} criança.` : `${c.F} volta de lá com roupa trocada e cheiro de talco.`)),
      op('nao', c => `Dizer que isso é com ${c.X}`, { f: -4, tom: -5 }, c => `${c.avoEx!.nome} entendeu. Mandou um casaco, dentro de uma sacola, na troca seguinte.`)
    ] },

  /* ------------------------------------------------ longe */
  { id: 'chegada', quando: c => c.modo === 'fds' && c.i >= 10 && c.i <= 14, peso: 2.5,
    titulo: c => `${c.F} quer viajar sozinh${o(c.f)}`, texto: c => `Entre a sua cidade e a de ${c.X}, sempre foi um de vocês na estrada. Desta vez ninguém pode, e ${c.F} disse que dá conta.`,
    opcoes: [
      op('meio', 'Encontrar no meio do caminho', { f: 7, tom: 7, custo: 160 }, c => `Um posto, ${c.carro ? 'dois carros' : 'dois ônibus'}, um pão na chapa. Virou o lugar da troca.`),
      op('sozinho', 'Deixar ir, com telefone no bolso', { f: 5, estresse: 4 }, c => `${c.F} ligou da rodoviária, com voz de quem tem trinta anos.`, c => c.cel),
      op('adiar', 'Pular esse fim de semana', { f: -5, tom: -8 }, c => `${c.X} tinha comprado ingresso.`)
    ] },
  { id: 'longe_voz', quando: c => c.modo === 'ferias' && c.n >= 4 && c.i >= (video(c) || c.tel ? 4 : 7), peso: 2.5,
    titulo: c => (video(c) ? `${c.F} conta o dia para uma tela` : c.tel ? `${c.F} e a ligação de domingo` : `A carta de ${c.F} para ${c.X}`), texto: c => (video(c) ? `Toda noite, quinze minutos com ${c.X}. Ultimamente ${c.F} responde "nada" e olha para o lado.` : c.tel ? `Todo domingo ${c.X} liga. Ultimamente ${c.F} responde "tudo bem" três vezes e passa o telefone.` : `${c.F} escreve uma por mês. Desta vez pediu que você lesse antes, para ver se estava triste demais.`),
    opcoes: [
      op('fazer', 'Dar aos dois uma coisa para fazerem juntos', { f: 9, tom: 7 }, c => (!video(c) ? `Jogam damas ${c.tel ? 'por telefone, um tabuleiro em cada casa' : 'por carta. Está no nono lance'}.` : c.i <= 11 ? `Leem o mesmo livro, um capítulo por noite. ${c.X} faz as vozes.` : 'Veem a mesma série, cada um no seu sofá, e reclamam dela ao vivo.')),
      op('viagem', 'Adiantar a passagem do próximo encontro', { f: 11, tom: 8, custo: 1800 }, c => `${c.F} colou o bilhete na parede e risca os dias.`),
      op('menos', 'Combinar menos vezes', { f: -3, tom: -6 }, () => `Sobrou assunto. Sobrou também silêncio entre uma vez e outra.`)
    ] },
  { id: 'fala_diferente', quando: c => c.perto === 'pais' && c.n >= 4 && c.i >= 3 && c.i <= 12 && !!c.a.visita?.[c.f.id] && c.a.visita[c.f.id] !== 'nada', peso: 2, regra: { unica: true },
    titulo: c => `${c.F} voltou falando diferente`, texto: c => `Depois das férias com ${c.X}, ${c.F} pede água com a palavra de lá e ri quando você não entende.`,
    opcoes: [
      op('aprender', 'Aprender dez palavras por semana', { f: 9, laco: 5 }, c => `${c.F} corrige a sua pronúncia com muita seriedade.`),
      op('aqui', 'Pedir que aqui se fale como aqui', { f: -5 }, c => `${c.F} obedece. Fala sozinh${o(c.f)} no banho.`)
    ] },

  /* ------------------------------------------------ época, viuvez, dois combinados */
  { id: 'desquite', quando: c => c.v.era !== undefined && c.ano < 1977 && c.i >= 6 && c.i <= 13 && c.r.pais === 'BR' && c.v.vinculos[c.ex.id]?.romance?.fim === 'divorcio', peso: 4, regra: { unica: true },
    titulo: c => `Na escola, ${c.F} é "filh${o(c.f)} de desquitados"`, texto: c => `Uma mãe pediu que a filha não fosse mais brincar na sua casa. ${c.F} quer saber o que é desquite e se pega.`,
    opcoes: [
      op('explicar', 'Explicar a palavra', { f: 7, laco: 4 }, c => `"Então é só isso?" ${c.F} explicou para a turma no dia seguinte, melhor do que você.`),
      op('ir', 'Ir à escola falar com a diretora', { f: 5, estresse: 3 }, c => `A diretora ouviu, ajeitou os óculos e mudou ${c.F} de carteira. Para a frente.`),
      op('esconder', c => `Pedir que diga que ${c.X} viaja a trabalho`, { f: -8 }, c => `${c.F} inventou uma cidade, um navio e um chefe. Esqueceu o nome do chefe na semana seguinte.`)
    ] },
  { id: 'dois_ex', quando: c => sem(c) && c.n >= 1 && c.n <= 6 && c.outroEx?.municipioId === c.ex.municipioId, peso: 3,
    titulo: c => (c.ano >= 1960 ? 'Sexta-feira, duas buzinas' : 'Sexta-feira, duas pessoas no portão'), texto: c => `${c.X} e ${c.outroEx!.nome} chegaram na mesma hora, cada um para buscar os seus. Os irmãos se despediram na calçada, um para cada ${c.ano >= 1960 ? 'carro' : 'lado'}.`,
    opcoes: [
      op('alinhar', 'Pôr as duas sextas no mesmo fim de semana', { todos: 7, estresse: -2, tom: 3 }, () => 'Num fim de semana, casa cheia. No outro, silêncio. Os irmãos agora se perdem de vista por dois dias, e não por quatro.'),
      op('horas', 'Separar os horários', { todos: 1, tom: 2 }, c => `${c.X} às seis, ${c.outroEx!.nome} às sete. Ninguém mais precisou fingir que olhava o relógio.`)
    ] },
  { id: 'doente_eu', quando: c => c.r.fragil && c.n >= 3 && c.i >= 5, peso: 4, regra: { espera: 10 },
    titulo: () => 'O tratamento ocupa a sua semana', texto: c => `Nos dias ruins, ${c.F} ${c.i >= 11 ? 'faz o próprio jantar e leva o seu na cama' : 'leva um copo de água até a sua cama, com as duas mãos'}. ${c.X} soube pela escola.`,
    opcoes: [
      op('dividir', c => `Pedir a ${c.X} mais noites, por uns meses`, { f: 6, tom: 12, estresse: -4, x: 'mais_la' }, c => `${c.X} veio buscar e deixou sopa. "Quando melhorar, desfaz."`),
      op('manter', 'Manter a semana e pedir ajuda em casa', { f: 2, custo: 700 }, c => `${c.F} ficou. Ficou também a moça que cozinha às terças.`),
      op('esconder', 'Dizer que não é nada', { f: -8, tom: -4 }, c => `${c.F} passou a dormir com a porta aberta para ouvir você.`)
    ] },
  { id: 'desenho', quando: c => c.i >= 5 && c.i <= 8 && c.anos >= 1, regra: { unica: true },
    titulo: c => `O desenho de ${c.F}`, texto: c => `A professora mandou para as duas casas. O tema era "minha família". ${c.tom >= 66 ? 'São duas casas e um caminho, com gente no caminho inteiro.' : c.tom >= 38 ? `São duas casas, uma em cada ponta, e ${c.F} de mochila no meio.` : 'É um carro numa estrada, com criança dentro. Não tem casa nenhuma.'}`,
    opcoes: [
      op('geladeira', c => (geladeira(c.ano) ? 'Pôr na geladeira' : 'Pôr na parede da cozinha'), { f: 5, laco: 2 }, c => `${c.F} conferiu se estava reto.`),
      op('mostrar', c => `Ver o desenho com ${c.X}`, { f: 4, tom: 8 }, c => `Vocês olharam por um tempo, sem falar. ${c.X} ${c.ano >= 1975 ? 'tirou uma cópia para pôr no trabalho' : `pediu a ${c.F} um igual`}.`),
      op('perguntar', 'Perguntar quem é quem', { f: 3, laco: 4 }, c => `${c.F} explicou tudo, inclusive um risco azul: "Isso sou eu com frio".`)
    ] }
];
const podeFolha = (c: C71): boolean => c.a.dinheiro !== 'folha' && !!c.ex.ocupacaoId && c.ano >= 1969;

export const SITUACOES_DO_ENTEADO71: Situacao71<E71>[] = [
  { id: 'e_chegou', quando: c => c.anos < 2 && c.i >= 4 && !c.parMorreu, peso: 5, regra: { unica: true },
    titulo: c => `${c.E} não sabe onde pôr a mochila`, texto: c => `${c.E}, ${c.i} anos, ${flex(c.e.genero, 'filho', 'filha')} de ${c.P}, ficou em pé no meio da sala. "Eu posso dormir em qualquer lugar. Não precisa mexer em nada."${c.r.quartos >= 3 ? ' Há um quarto que hoje guarda caixas.' : ''}`,
    opcoes: [
      ope('canto', 'Dar um canto com chave: quarto, gaveta, o que houver', { f: 10, laco: 8, custo: 600, x: 'quarto' }, c => `${c.E} fechou a porta, ficou lá dentro vinte minutos e abriu de novo. "Pode ficar aberta."`),
      ope('dividir', c => `Pedir a ${c.seu!.nome} que divida o quarto`, { laco: 5, seu: -4, par: 3 }, c => `${c.seu!.nome} cedeu a prateleira de baixo. ${c.E} pôs três livros e uma pedra. No mês seguinte, eram nove livros.`, c => !!c.seu && (c.seu.genero === c.e.genero || (c.i < 10 && anosDe(c, c.seu) < 10))),
      ope('sofa', 'O sofá, por enquanto', { laco: -5, par: -3 }, c => `${c.E} dobra o lençol toda manhã antes de alguém acordar.`)
    ] },
  { id: 'e_chama', quando: c => c.anos >= 1 && c.i >= 5 && c.i <= 14 && c.laco >= 30, peso: 2, regra: { unica: true },
    titulo: c => `Como ${c.E} chama você`, texto: c => `Na escola perguntaram quem vinha buscar. ${c.E} pensou e disse: "${flex(c.v.eu.genero, 'O moço', 'A moça')} que mora com ${flex(c.par.genero, 'o meu pai', 'a minha mãe')}".`,
    opcoes: [
      ope('nome', 'Dizer que o seu nome serve', { laco: 7 }, c => `${c.E} testou o nome a tarde inteira, até para pedir sal.`),
      ope('apelido', c => `Deixar ${c.E} escolher`, { laco: 9 }, () => `Veio um apelido que você não vai repetir no trabalho.`),
      ope('pai_mae', 'Dizer que pode chamar de pai ou mãe', { laco: -5, par: -2 }, c => (c.outro === 'vivo' ? `"Eu já tenho", disse ${c.E}, sem raiva.` : `${c.E} saiu da sala. ${c.P} pediu para você esperar.`))
    ] },
  { id: 'e_ciume', quando: c => !!c.seu && c.i >= 5 && c.i <= 16, peso: 3,
    titulo: c => `${c.seu!.nome} e ${c.E} não se falam`, texto: c => `Uma régua sumiu, uma porta bateu. ${c.seu!.nome} disse que a casa era ${flex(c.seu!.genero, 'dele', 'dela')} primeiro. ${c.E} disse que nem queria ter vindo.`,
    opcoes: [
      ope('tarefa', 'Dar aos dois uma tarefa que precisa de dois', { laco: 5, seu: 4 }, c => `Pintaram ${c.r.casa ? 'a cerca' : 'a estante'}. Só de um lado, porque discutiram a cor do outro.`),
      ope('seu_lado', c => `Defender ${c.seu!.nome}`, { seu: 5, laco: -9, par: -6 }, c => `${c.P} não disse nada na hora. Disse às onze da noite.`),
      ope('enteado', c => `Defender ${c.E}`, { seu: -8, laco: 8, par: 4 }, c => `${c.seu!.nome} contou para meia família que tinha sido trocad${flex(c.seu!.genero, 'o', 'a')}.`)
    ] },
  { id: 'e_bronca', quando: c => c.i >= 7 && c.i <= 17 && c.anos >= 1, peso: 2,
    titulo: c => `${c.E} respondeu mal, e ${c.P} não estava`, texto: () => `"Você não manda em mim." A frase estava pronta fazia tempo. A panela no fogo, a lição por fazer.`,
    opcoes: [
      ope('regra', 'Dizer que a regra é da casa, para todo mundo', { laco: 3, par: 3 }, c => `${c.E} fez a lição com raiva e com letra bonita.`),
      ope('esperar', c => `Esperar ${c.P} chegar`, { laco: 1, par: 2, estresse: 2 }, c => `${c.P} conversou no quarto, porta fechada. ${c.E} pediu desculpa olhando para o chão.`),
      ope('gritar', 'Responder no mesmo tom', { laco: -10, par: -7 }, c => `${c.E} arrumou a mochila. Voltou da esquina, porque estava chovendo.`)
    ] },
  { id: 'e_outro', quando: c => c.outro === 'vivo' && c.noites <= 5 && c.i >= 5, peso: 2,
    titulo: c => `${c.E} falou de você na outra casa`, texto: c => `${flex(c.par.genero, 'A mãe', 'O pai')} de ${c.E} quer saber quem é você. Disse isso a ${c.P} no portão, com ${c.E} no meio.`,
    opcoes: [
      ope('apresentar', 'Ir se apresentar', { laco: 6, par: 4 }, c => `Dois minutos de conversa e um aperto de mão. ${c.E} assistiu da janela.`),
      ope('par', c => `Deixar com ${c.P}`, { par: 1 }, c => `${c.P} disse que resolveu. Resolveu mais ou menos.`),
      ope('nada', 'Dizer que não deve satisfação', { laco: -4, par: -5 }, c => `Na outra semana, ${c.E} chegou com uma lista do que não pode comer aqui.`)
    ] },
  { id: 'e_viuvo', quando: c => c.outro === 'morto' && c.i >= 5 && c.anos <= 4 && !c.parMorreu, peso: 4, regra: { unica: true },
    titulo: c => `A foto no quarto de ${c.E}`, texto: c => `${flex(c.par.genero, 'A mãe', 'O pai')} de ${c.E} morreu antes de você chegar. A foto fica virada para a cama. Hoje ela estava virada para a porta.`,
    opcoes: [
      ope('perguntar', 'Perguntar como era', { laco: 10, par: 5 }, c => `${c.E} falou por uma hora. No fim, disse que vocês dois iam ter gostado um do outro, talvez.`),
      ope('moldura', 'Dar uma moldura nova', { laco: 7, custo: 80 }, c => `${c.E} trocou a foto de moldura e guardou a velha. A foto foi para a sala.`),
      ope('calar', 'Não comentar', { laco: -1 }, c => `${c.E} virou a foto de volta.`)
    ] },
  { id: 'e_fica', quando: c => c.parMorreu, peso: 20, regra: { unica: true },
    titulo: c => `Sem ${c.P}, onde ${c.E} vai morar`, texto: c => (c.outro === 'vivo' ? `${flex(c.par.genero, 'A mãe', 'O pai')} de ${c.E} veio buscar. ${c.E} olhou para você antes de olhar para a porta.` : `${c.E} não tem mais pai nem mãe. ${c.ano >= 1950 ? 'A assistente social' : 'O padrinho'} perguntou se você conhece algum parente. ${c.i >= 4 ? `${c.E} respondeu antes: "Eu moro aqui".` : `${c.E} segurou o seu dedo e não soltou.`}`),
    opcoes: [
      ope('fica', 'Pedir que fique com você', { laco: 14, estresse: 4 }, c => `${c.E} continua no mesmo quarto. Agora são vocês dois sentindo falta da mesma pessoa.`),
      ope('vai', 'Deixar ir com a família', { laco: -6, feliz: -4, x: 'vai_embora' }, c => `Você ajudou a dobrar as roupas. ${c.i >= 4 ? `${c.E} deixou a escova de dentes, para quando vier.` : `O cobertor de ${c.E} ficou no seu sofá por muito tempo.`}`)
    ] },
  { id: 'e_formatura', quando: c => c.i >= 14 && c.i <= 17 && c.anos >= 3 && c.laco >= 45, peso: 3, regra: { unica: true },
    titulo: c => `${c.E} tem dois convites`, texto: c => `A festa da escola dá dois lugares na frente. ${c.E} apareceu com um na sua mão. "O outro é ${c.par.genero === 'feminino' ? 'da minha mãe' : 'do meu pai'}, claro."`,
    opcoes: [
      ope('ir', 'Ir e sentar na frente', { laco: 9, feliz: 5 }, c => `${c.E} errou o passo no palco e procurou você na primeira fila. Você estava.`),
      ope('ceder', 'Oferecer o seu lugar a quem criou antes', { laco: 5, par: 2 }, c => (c.outro === 'vivo' ? 'Você ficou atrás da coluna e decorou tudo.' : `O lugar ficou para a avó. ${c.E} viu o que você fez.`)),
      ope('faltar', 'Dizer que tem trabalho', { laco: -10, par: -4 }, c => `${c.E} disse que não tinha importância e deu o convite a um colega.`)
    ] }
];
