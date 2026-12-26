/**
 * VIDA 71 · OS EMPREGOS DE PASSAGEM NA MESA DO OFÍCIO: a loja, o telemarketing, o posto, o galpão, a fábrica, a rua e o material que se
 * recolhe. Não há sistema novo: são casos próprios de cada um, na mesa que já existe (`v44/oficio/oficio48`).
 */
import { CASOS48, VERBOS_OFICIO48, type ModeloCaso48, type Resposta48 } from '../v44/oficio/oficio48';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { paisDaVida } from '../mundo/vida';
import type { Vida } from '../tipos';

const { ano, nomeCol } = VERBOS_OFICIO48;
type Emp = 'loja' | 'tele' | 'posto' | 'galpao' | 'fabrica' | 'ambulante' | 'catador';
const de = (v: Vida) => v.trabalho.atual?.ocupacaoId ?? '';
const tri = (v: Vida) => ocupacaoOuNula(de(v))?.trilha;
const EH: Record<Emp, [fam: string, cabe: (v: Vida) => boolean]> = {
  loja: ['balcao', v => ['atendente', 'caixa', 'vendedor', 'supervisor_loja', 'gerente_loja'].includes(de(v))],
  tele: ['balcao', v => tri(v) === 'atendimento'],
  posto: ['balcao', v => tri(v) === 'posto'],
  galpao: ['estrada', v => tri(v) === 'logistica'],
  fabrica: ['fabrica', v => tri(v) === 'industria'],
  ambulante: ['rua', v => de(v) === 'ambulante'],
  catador: ['rua', v => tri(v) === 'reciclagem']
};
type R = [rotulo: string, sobre: string, ef: Omit<Resposta48, 'id' | 'rotulo' | 'sobre'>];
/** A primeira resposta é a que vale para quem não decide. `{p}` é o colega de todo dia. */
const caso = (e: Emp, id: string, titulo: string, intro: string, rs: R[], x: { desde?: number; ate?: number; br?: boolean } = {}): ModeloCaso48 => ({
  tipo: `v71_${e}_${id}`, fam: [EH[e][0]],
  quando: v => EH[e][1](v) && (!x.desde || ano(v) >= x.desde) && (!x.ate || ano(v) <= x.ate) && (!x.br || paisDaVida(v) === 'BR'),
  titulo: () => titulo, intro: (_v, o) => intro.replace('{p}', nomeCol(o, 'parceiro', 'Alguém da equipe')),
  respostas: () => rs.map(([rotulo, sobre, ef], k) => ({ id: `r${k}`, rotulo, sobre, ...(k === 0 ? { padrao: true } : {}), ...ef }))
});

export const CASOS_PASSAGEM71: ModeloCaso48[] = [
  caso('loja', 'provador', 'O provador três', 'A cortina do provador três está fechada há quarenta minutos. Lá dentro, alguém chora baixo com um vestido de festa pela metade.', [
    ['Passar outro número por baixo da cortina', 'Sem dizer nada. Às vezes é só isso.', { desemp: 2, estresse: -2, rep: 1 }],
    ['Sentar do lado de fora e conversar', 'A fila cresce. A conversa também.', { clima: -3, estresse: -4, rep: 2 }]]),
  caso('loja', 'aliancas', 'A troca impossível', 'Um rapaz quer devolver as alianças gravadas. A regra é clara: gravou, não troca. Ele pôs a caixinha no balcão e ficou olhando.', [
    ['Explicar a regra e guardar a caixa por um mês', 'Muita gente muda de ideia em um mês.', { desemp: 2, rep: 1 }],
    ['Aceitar de volta e convencer a chefia', 'O ouro derrete. A chefia, nem sempre.', { clima: -4, rep: 2, estresse: 2 }],
    ['Oferecer a troca por outra joia', 'É venda, e ele percebe.', { desemp: 5, estresse: 3 }]]),
  caso('loja', 'vitrine', 'A vitrine é sua', 'Quem montava a vitrine saiu. Deram a você uma chave, quatro manequins e uma tarde. Um dos manequins não tem braço.', [
    ['Montar como sempre foi', 'Ninguém repara. Ninguém reclama.', { desemp: 1 }],
    ['Contar uma história com os quatro', 'O sem braço espera um ônibus.', { desemp: 6, estresse: 3, risco: { chance: 0.25, texto: 'A diretoria passou de carro e pediu para "voltar ao normal".', clima: -5 } }]]),
  caso('loja', 'velhinha', 'A freguesa das dez', 'Toda manhã, às dez, uma senhora experimenta o mesmo casaco e o devolve ao cabide. Hoje ele entrou em liquidação e só resta um.', [
    ['Guardar o casaco atrás do balcão até as dez', 'Ela pode nem ter o dinheiro.', { estresse: -4, rep: 2 }],
    ['Vender a quem pedir primeiro', 'É uma loja.', { desemp: 3, estresse: 3 }]]),
  caso('loja', 'dezembro', 'A véspera', 'É 24 de dezembro, faltam dez minutos para fechar, e entra um homem com uma lista de onze presentes. Os onze são de crianças.', [
    ['Baixar meia porta e atender', 'Você chega em casa às nove.', { desemp: 5, estresse: 5, rep: 2 }],
    ['Dizer que a loja fechou', 'Fechou mesmo. Em dez minutos.', { clima: -2, estresse: -2 }],
    ['Dividir a lista com a equipe', 'Onze presentes, quatro pessoas, um laço torto em cada um.', { desemp: 3, estresse: 1, colega: { papel: 'parceiro', d: 6 } }]]),
  caso('loja', 'copia', 'O preço no celular', 'Ela provou seis sapatos com você e, no fim, mostrou o celular: o mesmo par, mais barato, para chegar na quinta.', [
    ['Cobrir uma parte e lembrar que ela leva hoje', 'A comissão emagrece.', { desemp: 4, estresse: 1 }],
    ['Anotar o número do pé e desejar boa compra', 'Quinta é um dia comprido.', { rep: 2, estresse: -1 }],
    ['Perguntar por que veio, então', 'Você tem razão. Só isso.', { clima: -6, estresse: -3, rep: -1 }]], { desde: 2012 }),
  caso('loja', 'bolso', 'O chocolate no bolso', 'Um menino pôs um chocolate no bolso. A mãe não viu. O segurança viu, você viu, e o menino viu que você viu.', [
    ['Contar à mãe em voz baixa', 'Ela paga, e o resto acontece em casa.', { rep: 1, desemp: 1 }],
    ['Abaixar e pedir que ele mesmo devolva', 'Leva tempo. Fica para a vida.', { rep: 2, estresse: -2 }],
    ['Pagar do seu bolso e piscar', 'Ele vai lembrar. Não se sabe do quê.', { din: -0.01, estresse: -3 }]]),

  caso('tele', 'solidao', 'A ligação de quarenta minutos', 'Ele ligou para cancelar um serviço que não tem. Em três minutos, ficou claro: queria falar com alguém. O tempo médio da sua ligação é de quatro.', [
    ['Ouvir até o fim', 'O relógio da tela fica vermelho.', { desemp: -3, estresse: -3, rep: 2 }],
    ['Encerrar com cuidado', 'E ouvir o silêncio antes do sinal.', { desemp: 3, estresse: 5 }],
    ['Anotar o número e ligar no intervalo', 'Ele atendeu no primeiro toque.', { estresse: 1, rep: 3 }]]),
  caso('tele', 'roteiro', 'O roteiro', 'O roteiro manda sorrir "com a voz" e dizer o nome do cliente cinco vezes. Você está no meio de uma ligação de quem acabou de perder o marido.', [
    ['Largar o roteiro', 'A chamada está sendo gravada.', { desemp: -2, rep: 3, estresse: -2, risco: { chance: 0.3, texto: 'Ouviram a gravação. Perguntaram do roteiro; depois, ninguém perguntou mais nada.', clima: -3 } }],
    ['Seguir o roteiro, devagar', 'Cinco vezes o nome dela.', { desemp: 3, estresse: 7 }]]),
  caso('tele', 'cancelar', 'Quero cancelar', 'Ela pediu para cancelar. O sistema manda oferecer três planos antes. Ela já disse "não" ao primeiro com muita clareza.', [
    ['Cancelar agora', 'A sua taxa de retenção cai.', { desemp: -4, rep: 3, estresse: -4 }],
    ['Oferecer os três e cancelar', 'É o que a tela manda.', { desemp: 2, estresse: 4 }],
    ['Deixar a linha "cair"', 'Há quem faça.', { desemp: 4, risco: { chance: 0.45, texto: 'Ela ligou de volta e tinha anotado o seu nome, a hora e o protocolo.', clima: -8, desemp: -6 } }]]),
  caso('tele', 'pausa', 'A pausa do banheiro', 'O painel conta a pausa de cada um em segundos. A supervisão pôs os nomes num quadro. {p} parou de beber água.', [
    ['Pedir por escrito que tirem o quadro', 'Assinado por quem quiser.', { clima: -5, estresse: 2, colega: { papel: 'parceiro', d: 10 }, rep: 2 }],
    ['Levar uma garrafa para a mesa ao lado', 'E beber junto, na frente do quadro.', { colega: { papel: 'parceiro', d: 8 }, estresse: -1, clima: -1 }],
    ['Cumprir os segundos', 'O seu nome fica verde.', { desemp: 4, saude: -3, estresse: 5 }]], { desde: 1995 }),
  caso('tele', 'voz', 'A voz sumiu', 'Você acordou sem voz. É dia de bater a meta, e a empresa perguntou, por mensagem, se dá para "falar baixinho".', [
    ['Ir ao médico e descansar dois dias', 'O atestado diz tudo o que você não consegue.', { saude: 4, desemp: -2, estresse: -3 }],
    ['Passar para o atendimento por escrito', 'Você digita como quem sussurra.', { desemp: 3, saude: 1 }],
    ['Falar baixinho', 'O cliente aumenta o volume. Você, não.', { desemp: 4, saude: -6 }]], { desde: 2000 }),
  caso('tele', 'conhecido', 'Do outro lado da linha', 'A próxima dívida para cobrar é de uma professora que ensinou você a ler. Ela não reconheceu a sua voz.', [
    ['Passar a ligação para outra pessoa', 'E não dizer por quê.', { estresse: 3, desemp: -1 }],
    ['Achar a melhor condição do sistema', 'Existe uma tela que quase ninguém abre.', { rep: 2, estresse: 1, desemp: 2 }],
    ['Dizer quem você é', 'Houve um silêncio. Depois, ela corrigiu uma concordância sua.', { estresse: -5, risco: { chance: 0.25, texto: 'A conversa estava sendo monitorada. Conhecido, a regra diz, não se atende.', clima: -5 } }]]),
  caso('tele', 'robo', 'O colega que não respira', 'Chegou um atendente automático. Ele responde bem, não vai ao banheiro e aprendeu com as gravações da sua voz.', [
    ['Pedir a parte que ele não sabe fazer', 'Gente nervosa, luto, erro raro.', { desemp: 5, estresse: 3, promo: true }],
    ['Atender como sempre', 'Os casos que sobram são os mais difíceis.', { estresse: 4 }],
    ['Perguntar quem autorizou usar a sua voz', 'Ninguém tinha pensado nisso.', { clima: -4, rep: 2, din: 0.4 }]], { desde: 2019 }),

  caso('posto', 'sem_dinheiro', 'O tanque cheio', 'Tanque cheio, e a carteira do homem ficou em casa. Há duas crianças dormindo no banco de trás. A regra é descontar de quem abasteceu.', [
    ['Anotar a placa, o telefone e confiar', 'Se não voltar, sai do seu salário.', { rep: 2, risco: { chance: 0.25, texto: 'Não voltou. Descontaram em duas vezes.', din: -0.2, estresse: 4 } }],
    ['Ficar com o relógio dele de garantia', 'Voltou em uma hora. Ninguém se olhou direito.', { desemp: 2, estresse: 2 }],
    ['Chamar a gerência', 'Resolvem por você. Do jeito deles.', { clima: 1 }]]),
  caso('posto', 'errado', 'Gasolina no motor a diesel', 'O bico errado, no carro errado, por oito litros. Você percebeu com o motor ainda desligado, e o motorista está no banheiro.', [
    ['Contar antes que ele dê a partida', 'Esvaziar o tanque leva a tarde e não estraga nada.', { clima: -2, rep: 2, estresse: 4 }],
    ['Completar com diesel e rezar', 'Oito litros, num tanque de sessenta.', { risco: { chance: 0.6, texto: 'O carro parou a dois quilômetros. Ele voltou a pé, com a nota na mão.', clima: -12, din: -0.8, desemp: -8 } }]]),
  caso('posto', 'cigarro', 'O cigarro aceso', 'Um cliente fuma ao lado da bomba e diz que faz isso há trinta anos.', [
    ['Desligar a bomba até ele apagar', 'A fila buzina, a favor de quem não sabe.', { desemp: 3, estresse: 2, rep: 1 }],
    ['Buscar o extintor e ficar ao lado, em silêncio', 'Ele olhou para o extintor, para você e para o cigarro.', { rep: 2, estresse: -1 }]]),
  caso('posto', 'madrugada', 'O carro que não vai embora', 'São duas da manhã. Um carro parou na loja, com o motor ligado, há vinte minutos. No banco, uma moça sozinha olha o espelho.', [
    ['Acender a cobertura inteira e bater no vidro', 'Alguém a seguia. Foi embora com a luz.', { estresse: 3, rep: 3 }],
    ['Levar um café e perguntar se precisa de telefone', 'Precisava.', { rep: 2, din: -0.01, estresse: -2 }],
    ['Fechar a loja por dentro', 'Foram quarenta minutos compridos.', { estresse: 6 }]], { desde: 1970 }),
  caso('posto', 'aditivo', 'O aditivo', 'A ordem é oferecer aditivo a todos, dizendo que "o motor está pedindo". Você nunca ouviu um motor pedir.', [
    ['Oferecer sem inventar', 'Vende menos.', { desemp: -1, rep: 2 }],
    ['Repetir a frase', 'Vende. O senhor do fusca comprou três.', { desemp: 5, din: 0.1, estresse: 3 }]], { desde: 1965 }),
  caso('posto', 'litro', 'O litro curto', 'Um cliente trouxe um balde de vinte litros e pediu para conferir a bomba. Deram dezenove. Ninguém da gerência pareceu surpreso.', [
    ['Lacrar a bomba e pedir a aferição', 'É o que está escrito na parede, em letra pequena.', { clima: -6, rep: 3, estresse: 4 }],
    ['Devolver a diferença e avisar a gerência', 'Avisada, ela já estava.', { estresse: 3, rep: 1 }],
    ['Dizer que a gasolina evapora', 'Ele também sabe fazer conta.', { risco: { chance: 0.5, texto: 'O fiscal veio na segunda, com o próprio balde. Perguntou de quem era a frase.', clima: -6, estresse: 7 } }]]),
  caso('posto', 'bicicleta', 'Ar é de graça', 'As crianças da rua usam a calibragem para encher bola, boia e bicicleta. O gerente quer pôr uma placa: "Só clientes".', [
    ['Perder a placa', 'Procuraram muito.', { estresse: -3, rep: 1, clima: -1 }],
    ['Ensinar a calibrar sem estourar', 'Um deles pediu emprego, aos nove anos.', { rep: 2, estresse: -2 }],
    ['Pregar a placa', 'Bem reta.', { clima: 3 }]]),

  caso('galpao', 'prateleira', 'A prateleira que geme', 'A estante do corredor sete faz um barulho novo quando a empilhadeira encosta. Em cima dela há quatro toneladas de tinta.', [
    ['Interditar o corredor', 'Os pedidos do dia param.', { clima: -4, rep: 2, desemp: 1, estresse: 3 }],
    ['Aliviar o peso de cima primeiro', 'Dois paletes, com muito cuidado.', { desemp: 4, estresse: 5, risco: { chance: 0.12, texto: 'Caiu uma lata, no pé. Azul-celeste.', saude: -8 } }],
    ['Anotar para o turno da noite', 'Eles também sabem ler.', { risco: { chance: 0.3, texto: 'A estante cedeu às três da manhã. Ninguém estava embaixo. O bilhete tinha a sua letra e a hora.', clima: -8, estresse: 8 } }]]),
  caso('galpao', 'gato', 'O inquilino do corredor doze', 'Há uma gata e cinco filhotes numa caixa de liquidificadores que embarca hoje.', [
    ['Trocar a caixa e dizer que veio avariada', 'Uma unidade, seis moradores.', { estresse: -5, rep: 1 }],
    ['Montar um canto para eles', 'Nunca mais se viu um rato no corredor doze.', { clima: 3, estresse: -4 }],
    ['Remanejar todos para fora', 'A gata voltou antes de você.', { desemp: 1 }]]),
  caso('galpao', 'endereco', 'O endereço que não existe', 'Um pacote voltou três vezes: "número inexistente". O remetente é uma avó, e a etiqueta diz "Para o Tomás, no dia 9". Hoje é dia 8.', [
    ['Telefonar para a avó', 'Era 71, e não 17.', { rep: 2, estresse: -2, desemp: 1 }],
    ['Levar no caminho de casa', 'O Tomás abriu a porta de capa e espada.', { estresse: -4, rep: 2 }],
    ['Seguir o procedimento', 'Chega ao remetente em doze dias.', { desemp: 2, estresse: 2 }]]),
  caso('galpao', 'esteira', 'O ritmo da esteira', 'Aumentaram a velocidade da esteira "só para testar". Faz três semanas. {p} já não fecha a mão direita.', [
    ['Contar caixas e lesões na mesma folha', 'Entregar na reunião, com cópia.', { rep: 2, clima: -3, colega: { papel: 'parceiro', d: 10 }, estresse: 2 }],
    ['Trocar de posto a cada hora', 'Combinado entre vocês, sem perguntar.', { colega: { papel: 'parceiro', d: 7 }, saude: 1, estresse: 1 }],
    ['Acompanhar o ritmo', 'Dá. Por enquanto.', { desemp: 5, saude: -6 }]]),
  caso('galpao', 'palete', 'O palete a mais', 'O caminhão de um fornecedor deixou um palete a mais, sem registro. São duzentas furadeiras. Alguém já perguntou quantas cabem num carro.', [
    ['Registrar a sobra', 'A conversa no fundo do galpão acabou.', { clima: 3, desemp: 2, colega: { papel: 'parceiro', d: -5 } }],
    ['Ligar para o fornecedor', 'O motorista ia pagar por elas.', { rep: 3 }],
    ['Não ver', 'Você entende de corredores. Este ficou vazio de repente.', { din: 0.6, risco: { chance: 0.5, texto: 'As câmeras do pátio são novas. Você também aparece, não vendo.', clima: -14, estresse: 9 } }]]),
  caso('galpao', 're', 'A marcha a ré', 'O alarme de ré da empilhadeira quebrou, e a peça chega em uma semana. O barulho faz falta: hoje quase pegaram uma estagiária.', [
    ['Parar a máquina', 'Uma semana de carrinho de mão.', { desemp: -1, rep: 2, estresse: 3 }],
    ['Amarrar um sino', 'O galpão inteiro ficou com ar de fazenda.', { estresse: -2, desemp: 2 }],
    ['Gritar "ré!"', 'Você sonhou com isso.', { saude: -1, estresse: 3 }]], { desde: 1965 }),

  caso('fabrica', 'dedo', 'A proteção da prensa', 'Tiraram a grade da prensa para ganhar dois segundos por peça. No quadro, a produção bate recorde.', [
    ['Pôr a grade de volta', 'Dois segundos por peça são dez dedos por turno.', { clima: -5, rep: 3, desemp: -1 }],
    ['Chamar a comissão de segurança', 'Vieram no mesmo dia, de prancheta.', { clima: -3, rep: 2, estresse: 2 }],
    ['Trabalhar assim', 'Com muita atenção. O dia inteiro.', { desemp: 5, estresse: 7, risco: { chance: 0.15, texto: 'Foi a luva. Só a luva. Você ficou olhando para ela muito tempo.', saude: -5, estresse: 8 } }]]),
  caso('fabrica', 'sirene', 'A última sirene', '{p} se aposenta na sexta, depois de quarenta anos na mesma máquina. Quer que você fique com ela, e a máquina só pega se bater no lado esquerdo.', [
    ['Aprender o lugar da batida', 'É dois dedos acima do parafuso.', { desemp: 5, colega: { papel: 'parceiro', d: 10 } }],
    ['Pedir que grave tudo num caderno', 'Doze páginas. Uma é sobre a sogra.', { desemp: 3, estresse: -2 }],
    ['Tocar a sirene fora de hora, em homenagem', 'Todo mundo parou. Era essa a ideia.', { clima: -3, estresse: -6, rep: 1 }]]),
  caso('fabrica', 'lote', 'O lote quase bom', 'O lote saiu dois milímetros fora da medida. "Ninguém mede", dizem. São cadeirinhas de criança para carro.', [
    ['Segurar o lote', 'O caminhão já está no pátio, com o motor ligado.', { clima: -5, rep: 3, estresse: 5 }],
    ['Separar e medir um por um', 'Três noites. Sobraram duzentas boas.', { desemp: 4, estresse: 7, din: 0.3 }],
    ['Liberar', 'Dois milímetros.', { desemp: 3, risco: { chance: 0.5, texto: 'Recolheram tudo em outubro. No relatório, a última assinatura é a sua.', clima: -12, estresse: 12 } }]], { desde: 1980 }),
  caso('fabrica', 'almoco', 'A fila do refeitório', 'O refeitório tem duas filas: a do pessoal de crachá azul e a do pessoal terceirizado, que recebe a comida depois. Hoje acabou o feijão na segunda fila.', [
    ['Entrar na segunda fila', 'Na sexta, eram trinta crachás azuis nela.', { rep: 3, clima: -2, estresse: -1 }],
    ['Reclamar com o refeitório', 'Fizeram mais feijão. As filas ficaram.', { rep: 1 }],
    ['Dividir o prato', 'Metade de um feijão é feijão.', { colega: { papel: 'parceiro', d: 6 }, estresse: -2 }]], { desde: 1990 }),
  caso('fabrica', 'robo', 'O braço novo', 'Instalaram um braço mecânico ao lado do seu posto. Ele repete o seu movimento, só que nunca coça o nariz.', [
    ['Pedir o curso de programação', 'O braço espera ordens. Podem ser suas.', { desemp: 5, estresse: 3, promo: true }],
    ['Dar um nome a ele', 'O nome pegou. O técnico pôs na placa.', { estresse: -4, clima: 1 }],
    ['Competir com ele por um dia', 'Você ganhou até as onze e quarenta.', { desemp: 3, saude: -4, rep: 2 }]], { desde: 1982 }),
  caso('fabrica', 'chamine', 'A janela branca', 'As roupas do bairro voltam do varal com um pó branco. É da sua fábrica. A sua vizinha perguntou se você sabe o que é.', [
    ['Dizer a verdade', 'Ela perguntou ao bairro inteiro.', { rep: 3, clima: -5, estresse: 3 }],
    ['Levar a pergunta à chefia', 'Trocaram um filtro. Era um filtro.', { clima: -2, rep: 2, desemp: 1 }],
    ['Dizer que é da obra', 'Não há obra.', { estresse: 6, rep: -2 }]]),
  caso('fabrica', 'radio', 'O rádio da linha', 'A linha trabalha ouvindo rádio. Metade quer notícia, metade quer samba, e o volume já virou assunto de reunião.', [
    ['Fazer uma escala de estações', 'Às quartas, novela.', { clima: 3, estresse: -2 }],
    ['Desligar e cantar', 'Descobriu-se um tenor na embalagem.', { estresse: -4, colega: { papel: 'parceiro', d: 6 } }],
    ['Votar', 'Ganhou o silêncio, por um voto. Ninguém confessou.', { estresse: 1 }]], { desde: 1935 }),

  caso('ambulante', 'onibus', 'O discurso do ônibus', 'Você tem quarenta segundos entre dois pontos para vender bala a gente que finge dormir.', [
    ['Contar uma piada antes do preço', 'O motorista riu e errou a parada.', { din: 0.12, estresse: -1 }],
    ['Oferecer uma e esperar', 'Quem aceita uma compra três. Ou devolve o papel.', { din: 0.08, rep: 1 }],
    ['Falar a verdade: "Hoje ainda não vendi"', 'O ônibus inteiro parou de dormir.', { din: 0.2, estresse: 4 }]]),
  caso('ambulante', 'guardachuva', 'As nuvens das três', 'O céu fechou. Você tem dinheiro para vinte guarda-chuvas ou para o gelo da bebida de amanhã.', [
    ['Comprar metade de cada', 'É o que faz quem já se molhou.', { din: 0.05 }],
    ['Comprar vinte guarda-chuvas', 'A chuva é a melhor propaganda, quando vem.', { din: 0.45, estresse: 2, risco: { chance: 0.4, texto: 'O vento levou as nuvens, e um dos guarda-chuvas.', din: -0.6 } }],
    ['Apostar no sol', 'Você olha para cima mais do que os passarinhos.', { din: 0.3, risco: { chance: 0.45, texto: 'Choveu às três e cinco. O gelo derreteu mesmo assim.', din: -0.4 } }]]),
  caso('ambulante', 'novato', 'A caixa ao lado', 'Uma moça montou uma caixa ao lado da sua, com os mesmos produtos e um bebê no colo. É o seu ponto há seis anos.', [
    ['Combinar: ela vende doce; você, salgado', 'A calçada ficou parecendo uma padaria.', { rep: 2, din: 0.05, estresse: -2 }],
    ['Mostrar a hora em que a fiscalização passa', 'O resto ela aprende.', { rep: 3, estresse: 1 }],
    ['Pedir que saia', 'Ela foi para a esquina. O bebê deu tchau.', { din: 0.1, estresse: 5 }]]),
  caso('ambulante', 'fiado', 'A caderneta', 'O pessoal do prédio em frente compra fiado e paga no dia cinco. Hoje é dia nove, e a caderneta tem trinta nomes.', [
    ['Subir de andar em andar, com café', 'Ninguém nega diante de um café.', { din: 0.25, estresse: 3 }],
    ['Pendurar a lista só com as iniciais', 'O M. R. pagou em dez minutos. O outro M. R. também.', { din: 0.3, rep: -1 }],
    ['Esperar mais uns dias', 'Alguns se lembram sozinhos.', { din: 0.1, risco: { chance: 0.35, texto: 'Três mudaram de emprego e levaram a dívida.', din: -0.2 } }]]),
  caso('ambulante', 'licenca', 'O papel da licença', 'Abriram cinquenta licenças para a rua. Há trezentas pessoas na fila, e um homem de pasta diz que "resolve por fora".', [
    ['Ficar na fila', 'Nove horas. A senhora de trás trouxe bolo.', { estresse: 5, risco: { chance: 0.45, texto: 'Você saiu de lá com o papel. Tem carimbo, foto e a sua cara de nove horas de fila.', estresse: -8 } }],
    ['Organizar uma associação', 'Trezentas pessoas são uma fila ou uma reunião.', { rep: 3, estresse: 4 }],
    ['Pagar ao homem da pasta', 'A pasta era de couro.', { din: -0.5, risco: { chance: 0.75, texto: 'O papel era bonito e não existia.', din: -0.2, estresse: 7 } }]]),
  caso('ambulante', 'show', 'A porta do estádio', 'Hoje tem final. São quarenta mil pessoas com sede e uma rua fechada. A melhor esquina se ganha às cinco da manhã.', [
    ['Chegar às cinco', 'Você vendeu tudo e ouviu o gol pela multidão.', { din: 0.6, estresse: 4, saude: -1 }],
    ['Ir depois do almoço, com a família', 'Cada um numa calçada.', { din: 0.35, estresse: 1 }],
    ['Vender bandeira dos dois times', 'Uma em cada mão. Convém lembrar qual é qual.', { din: 0.5, risco: { chance: 0.2, texto: 'Você ergueu a mão errada na hora errada. Correram atrás, sem muita vontade.', estresse: 7, din: -0.2 } }]]),
  caso('ambulante', 'troco', 'A nota grande', 'Um turista pagou uma água com uma nota altíssima, disse "fica com o troco" e já vai longe. Ele se confundiu de nota.', [
    ['Correr atrás', 'Ele abraçou você em outra língua.', { rep: 3, estresse: -3, din: 0.05 }],
    ['Guardar um dia, caso volte', 'Não voltou. A nota dormiu num livro.', { din: 0.25, rep: 1 }],
    ['Ficar com ela', 'Pagou a semana.', { din: 0.3, estresse: 3 }]]),

  caso('catador', 'geladeira', 'A geladeira do quinto andar', 'Uma mulher oferece uma geladeira velha, se você descer com ela pela escada. O ferro vale dois dias de trabalho. As costas são suas.', [
    ['Chamar mais um e dividir', 'Meia geladeira cada um. A melhor metade é a companhia.', { din: 0.08, estresse: -1 }],
    ['Desmontar lá em cima', 'Desceu em onze viagens leves.', { din: 0.12, estresse: 3 }],
    ['Descer sem ajuda', 'Cinco andares, um degrau de cada vez.', { din: 0.18, saude: -5 }]]),
  caso('catador', 'carta', 'A caixa de cartas', 'No meio do papelão há uma caixa de sapatos com cartas de amor de quarenta anos atrás, amarradas por data. No quilo, valem centavos.', [
    ['Procurar o remetente', 'O endereço ainda existia. Quem abriu a porta reconheceu a fita.', { rep: 3, estresse: -5 }],
    ['Ficar com elas', 'Você lê uma por noite. Já está no terceiro ano.', { estresse: -4 }],
    ['Pesar com o resto', 'O resto pesou igual.', { din: 0.01, estresse: 4 }]], { desde: 2001 }),
  caso('catador', 'balanca', 'O preço do ferro-velho', 'O dono do depósito baixou o preço da latinha pela terceira vez no mês. Diz que é "o mercado". O mercado comprou um carro novo.', [
    ['Juntar material com outros e vender direto', 'Um mês de quintal cheio e vizinho bravo.', { din: 0.4, estresse: 4, rep: 2 }],
    ['Levar a outro depósito, mais longe', 'Oito quilômetros de carroça.', { din: 0.2, saude: -2 }],
    ['Vender assim mesmo', 'Hoje tem que ter jantar hoje.', { estresse: 3 }]], { desde: 1975 }),
  caso('catador', 'escola', 'Convidaram você para falar', 'A professora quer que você explique a coleta às crianças. Uma delas disse, no portão, que você "mexe no lixo".', [
    ['Ir com a carroça e pesar o lixo da escola', 'Eram quarenta e um quilos. Só dois eram lixo.', { rep: 4, estresse: -4 }],
    ['Ir e responder às perguntas', '"Qual foi a coisa mais bonita que você achou?" Você pensou bastante.', { rep: 3, estresse: -3 }],
    ['Agradecer e não ir', 'A professora deixou o convite em aberto.', { estresse: 1 }]], { desde: 1988 }),
  caso('catador', 'carroca', 'A buzina atrás', 'A carroça vai na mão da rua, a quatro por hora. Atrás há onze carros. O primeiro buzina sem parar.', [
    ['Encostar e deixar passar', 'O nono carro baixou o vidro e entregou uma sacola de latas.', { din: 0.02, estresse: 1 }],
    ['Pôr um retrovisor e uma placa: "Motor a feijão"', 'Passaram a buzinar com carinho.', { estresse: -5, rep: 1, din: -0.02 }],
    ['Seguir no mesmo passo', 'A rua também é sua.', { estresse: 3, rep: 1 }]]),
  caso('catador', 'seringa', 'O saco errado', 'Num saco de recicláveis de um consultório havia agulhas. Você se furou.', [
    ['Ir ao posto de saúde agora', 'Tomaram nota do consultório também. O exame deu negativo.', { saude: 1, estresse: 3 }],
    ['Levar o saco de volta ao consultório e depois ir ao posto', 'A recepcionista ficou da cor da parede. Mudaram a lixeira.', { rep: 2, estresse: 4 }],
    ['Lavar e seguir', 'Você não contou a ninguém e não dormiu.', { estresse: 9, risco: { chance: 0.25, texto: 'A mão inchou. Foram dez dias parado, e o susto.', saude: -7, din: -0.2 } }]], { desde: 1985 }),
  caso('catador', 'cooperativa', 'O galpão da prefeitura', 'A prefeitura ofereceu um galpão, desde que haja uma cooperativa no papel. Vocês são dezoito, e dois não se falam desde uma geladeira.', [
    ['Sentar os dois lados da geladeira', 'Era uma geladeira muito boa. Dividiram o motor.', { rep: 4, estresse: 4, din: 0.2 }],
    ['Cuidar da papelada', 'Dezoito identidades, dezoito assinaturas, três com o dedo.', { rep: 3, estresse: 3 }],
    ['Continuar por conta', 'O horário é seu; a chuva, também.', { estresse: -1 }]], { desde: 1990 })
];
for (const c of CASOS_PASSAGEM71) if (!CASOS48.some(x => x.tipo === c.tipo)) CASOS48.push(c);
