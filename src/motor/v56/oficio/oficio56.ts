/**
 * VIDA 56 · AS PROFISSÕES RASAS GANHAM FUNDO. A VIDA 53 deu mesa a seis famílias de ofício com 4 a 6 casos cada: em dez
 * anos de carreira, tudo se repetia. Aqui cada uma passa de catorze, com três coisas novas:
 *
 *   o caso da profissão   dentro do consultório, a nutricionista, o fisioterapeuta, a farmacêutica, o técnico de
 *                         radiologia, a agente de saúde, o veterinário e a dentista têm cada um o seu caso próprio;
 *   a história que volta  uma resposta pode deixar uma MARCA no emprego (`Oficio48.marcas`), e outro caso só aparece
 *                         para quem tem a marca: a estrutura afinada vira a rachadura três anos depois; a bolsa para o
 *                         aluno sem dinheiro vira o convite; a notificação vira a visita de quem foi protegido;
 *   o lugar desenhado     as marcas, os feitos, o clima com a chefia e o cansaço aparecem no desenho do lugar de
 *                         trabalho (`ui/v56/Lugar56`), enquanto durarem.
 *
 * As datas dos casos estão em `docs/VIDA56-FONTES.md`. Os efeitos são regra de jogo.
 */
import { CASOS48, VERBOS_OFICIO48, conta48, type ModeloCaso48 } from '../../v44/oficio/oficio48';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { paisDaVida } from '../../mundo/vida';
import type { Vida } from '../../tipos';
import type { Oficio48 } from '../../v44/tipos44';

const { ano, nomeCol } = VERBOS_OFICIO48;
const trilha = (v: Vida) => (v.trabalho.atual ? ocupacaoOuNula(v.trabalho.atual.ocupacaoId)?.trilha : undefined);
const ocId = (v: Vida) => v.trabalho.atual?.ocupacaoId ?? '';
const br = (v: Vida) => paisDaVida(v) === 'BR';
const tem = (o: Oficio48, id: string, a: number) => (o.marcas?.[id] ?? -1) >= a;
/** A marca venceu o prazo de espera (foi deixada há pelo menos `anos`) e ainda está viva. */
const madura = (v: Vida, o: Oficio48, id: string, anos: number) => { const m = o.marcasDesde?.[id]; return m !== undefined && ano(v) - m >= anos && tem(o, id, ano(v)); };
const so = (...t: string[]) => (v: Vida) => t.includes(trilha(v) ?? '');
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** Quem é atendido, em cada ofício do consultório. */
const quem = (v: Vida) => (trilha(v) === 'veterinaria' ? 'o dono do cachorro' : trilha(v) === 'saude_publica' ? 'a moradora da rua de cima' : trilha(v) === 'farmacia' ? 'o cliente do balcão' : 'o paciente');

/** O que cada marca põe no desenho do lugar de trabalho (e a frase da legenda). */
export const MARCAS56: Record<string, { fam: string; desenho: string; legenda: string }> = {
  notificou: { fam: 'consultorio', desenho: 'cartao', legenda: 'um cartão de agradecimento preso no mural' },
  aparelho_novo: { fam: 'consultorio', desenho: 'aparelho', legenda: 'o aparelho novo no canto da sala' },
  domicilio: { fam: 'consultorio', desenho: 'maleta', legenda: 'a maleta das visitas em casa, ao lado da porta' },
  estrutura_fina: { fam: 'prancheta', desenho: 'planta_riscada', legenda: 'a planta com a estrutura riscada a caneta vermelha' },
  premio: { fam: 'prancheta', desenho: 'premio', legenda: 'o prêmio do concurso na prateleira' },
  tombado: { fam: 'prancheta', desenho: 'casarao', legenda: 'a foto do casarão que ficou de pé' },
  gaveta: { fam: 'reparticao', desenho: 'pilha', legenda: 'a pilha de processos parados em cima da mesa' },
  denunciou: { fam: 'reparticao', desenho: 'oficio', legenda: 'a cópia do ofício guardada na gaveta de cima' },
  elogio: { fam: 'reparticao', desenho: 'elogio', legenda: 'o elogio na ficha funcional, emoldurado' },
  bolsa: { fam: 'aula', desenho: 'cadeira', legenda: 'uma cadeira a mais na sala, a do aluno que não paga' },
  recital: { fam: 'aula', desenho: 'cartaz', legenda: 'o cartaz da apresentação na parede' },
  lesao_oficio: { fam: 'aula', desenho: 'tala', legenda: 'a tala no pulso de quem ensina' },
  polemica: { fam: 'apito', desenho: 'jornal', legenda: 'o jornal com o lance na capa, no vestiário' },
  geladeira: { fam: 'apito', desenho: 'geladeira', legenda: 'o seu nome fora da escala' },
  final: { fam: 'apito', desenho: 'medalha', legenda: 'a medalha da final pendurada no armário' },
  garoto: { fam: 'comissao', desenho: 'garoto', legenda: 'o garoto da base treinando com os adultos' },
  titulo: { fam: 'comissao', desenho: 'trofeu', legenda: 'o troféu na sala da comissão' },
  racha: { fam: 'comissao', desenho: 'racha', legenda: 'o vestiário dividido em dois grupos' }
};

export const CASOS56B: ModeloCaso48[] = [
  /* ================================================================ o consultório */
  { tipo: 'v56_cons_convenio', fam: ['consultorio'], quando: v => ano(v) >= 1999 && trilha(v) !== 'saude_publica' && trilha(v) !== 'farmacia', titulo: () => 'O convênio paga pouco',
    intro: v => `O plano de saúde ${trilha(v) === 'veterinaria' ? 'dos bichos' : ''} paga por atendimento um terço do que você cobra de quem vem particular, e demora noventa dias. Metade da agenda é dele.`,
    respostas: () => [
      { id: 'ficar', rotulo: 'Continuar atendendo pelo convênio', sobre: 'A agenda fica cheia. O mês fica curto.', estresse: 4, padrao: true },
      { id: 'reduzir', rotulo: 'Reservar só as manhãs para o convênio', sobre: 'Menos gente; mais tempo com cada um.', din: 0.4, rep: 2, clima: -2 },
      { id: 'sair', rotulo: 'Descredenciar', sobre: 'A agenda esvazia primeiro, e pode encher de novo depois.', din: -1, risco: { chance: 0.5, texto: 'Em seis meses, quem gostava do seu trabalho voltou pagando particular.', din: 2.5 } }
    ] },
  { tipo: 'v56_cons_internet', fam: ['consultorio'], quando: v => ano(v) >= 2012, titulo: () => 'O que viu na internet',
    intro: v => (trilha(v) === 'nutricao' ? 'A paciente chega com a dieta de uma influenciadora: jejum de vinte horas e suco verde. Perdeu seis quilos e o cabelo está caindo.' : trilha(v) === 'fisioterapia' ? 'O paciente trocou os exercícios que você passou pelos de um vídeo. A hérnia piorou.' : trilha(v) === 'odontologia' ? 'A moça clareou os dentes com uma receita caseira de bicarbonato e limão. O esmalte foi junto.' : trilha(v) === 'veterinaria' ? 'O dono trocou a ração por uma dieta caseira que viu num vídeo. O gato está com os rins comprometidos.' : trilha(v) === 'farmacia' ? 'A cliente quer a caneta de emagrecer que viu num vídeo, sem receita, "porque todo mundo usa".' : `${cap(quem(v))} chega com um diagnóstico pronto, tirado de um vídeo, e quer só que você confirme.`),
    respostas: () => [
      { id: 'explicar', rotulo: 'Explicar com calma, mostrando o exame', sobre: 'Leva o dobro do tempo. Costuma funcionar.', estresse: 2, rep: 2, feito: true, padrao: true },
      { id: 'duro', rotulo: 'Dizer com todas as letras que aquilo faz mal', sobre: 'Verdade dita de uma vez. Pode não voltar.', rep: 1, risco: { chance: 0.4, texto: 'Saiu ofendida e deixou uma avaliação de uma estrela.', desemp: -3 } },
      { id: 'postar', rotulo: 'Gravar você um vídeo explicando o erro', sobre: 'Fala com muita gente de uma vez. E se expõe.', rep: 3, risco: { chance: 0.3, texto: 'Os seguidores da influenciadora acharam o seu perfil. Foram três dias de ofensa.', estresse: 10 } }
    ] },
  { tipo: 'v56_cons_colega', fam: ['consultorio'], chefia: true, titulo: () => 'O erro que não é seu',
    intro: (v, o) => (trilha(v) === 'radiologia' ? `O laudo saiu com o lado trocado: a fratura é na perna esquerda, e o papel diz direita. Quem assinou foi ${nomeCol(o, 'parceiro', 'o colega')}.` : trilha(v) === 'farmacia' ? `${nomeCol(o, 'parceiro', 'O colega')} entregou a dose de adulto para uma criança. A mãe já saiu.` : `Você percebeu, olhando a ficha, que ${nomeCol(o, 'parceiro', 'o colega')} errou a conduta com ${quem(v)}. Ninguém mais viu.`),
    respostas: () => [
      { id: 'corrigir', rotulo: 'Corrigir já e avisar o colega', sobre: 'O erro para ali. A conversa é desconfortável.', colega: { papel: 'parceiro', d: -4 }, rep: 2, feito: true, padrao: true },
      { id: 'chefia', rotulo: 'Levar à chefia', sobre: 'Fica registrado. O colega vai saber quem foi.', colega: { papel: 'parceiro', d: -14 }, clima: 4 },
      { id: 'calar', rotulo: 'Não se meter', sobre: 'Não é com você. Até ser.', risco: { chance: 0.35, texto: 'O erro chegou ao paciente. Na apuração, alguém lembrou que você tinha visto a ficha.', desemp: -8, estresse: 10, clima: -6 } }
    ] },
  { tipo: 'v56_cons_violencia', fam: ['consultorio'], titulo: () => 'O que a ficha não diz',
    intro: v => (trilha(v) === 'veterinaria' ? 'É a terceira vez que o mesmo cachorro chega com costela quebrada. O dono diz que ele "cai da escada".' : trilha(v) === 'odontologia' ? 'A menina de oito anos tem dois dentes quebrados e marcas no braço. A mãe responde por ela a todas as perguntas.' : trilha(v) === 'saude_publica' ? 'Na visita, a senhora de oitenta anos está trancada num quarto sem janela. O filho diz que é "para ela não fugir".' : 'As marcas não combinam com a história que a pessoa conta. Quem veio junto não sai da sala.'),
    respostas: v => [
      { id: 'notificar', rotulo: trilha(v) === 'veterinaria' ? 'Denunciar os maus-tratos' : 'Notificar o conselho tutelar ou a rede de proteção', sobre: 'É o que a profissão manda fazer. A família pode descobrir quem foi.', estresse: 6, rep: 2, feito: true, marca: { id: 'notificou', anos: 6 } },
      { id: 'conversar', rotulo: 'Dar um jeito de conversar a sós', sobre: 'Pode abrir uma porta. Pode fechar todas.', estresse: 3, padrao: true, risco: { chance: 0.4, texto: 'Não voltaram mais. Você nunca soube o que aconteceu.', estresse: 8 } },
      { id: 'nada', rotulo: 'Atender e não perguntar', sobre: 'Você pode estar errado.', estresse: 5 }
    ] },
  { tipo: 'v56_cons_violencia_volta', fam: ['consultorio'], quando: (v, o) => madura(v, o, 'notificou', 2), titulo: () => 'A visita',
    intro: v => (trilha(v) === 'veterinaria' ? 'A moça que adotou o cachorro das costelas quebradas veio mostrar: ele está gordo, e não tem mais medo de mão levantada.' : 'A pessoa que você notificou anos atrás apareceu na porta, sem hora marcada. Veio dizer que estava viva, e por quê.'),
    respostas: () => [
      { id: 'ouvir', rotulo: 'Parar tudo e ouvir', sobre: 'A agenda atrasa uma hora.', estresse: -10, feito: true, padrao: true },
      { id: 'breve', rotulo: 'Agradecer e voltar ao atendimento', sobre: 'Tem gente esperando.', estresse: -4 }
    ] },
  { tipo: 'v56_cons_representante', fam: ['consultorio'], quando: v => trilha(v) !== 'saude_publica' && trilha(v) !== 'radiologia', titulo: () => 'O representante',
    intro: v => `Um representante de ${trilha(v) === 'veterinaria' ? 'ração' : trilha(v) === 'nutricao' ? 'suplementos' : trilha(v) === 'odontologia' ? 'implantes' : trilha(v) === 'farmacia' ? 'um laboratório' : 'palmilhas e aparelhos'} oferece uma comissão por cada indicação. "Todo mundo da cidade já trabalha assim."`,
    respostas: () => [
      { id: 'nao', rotulo: 'Recusar', sobre: 'Você indica o que acha melhor, e mais nada.', rep: 2, padrao: true },
      { id: 'amostra', rotulo: 'Aceitar só as amostras, para quem não pode pagar', sobre: 'Ajuda alguém. Deixa a porta entreaberta.', rep: 1 },
      { id: 'sim', rotulo: 'Aceitar a comissão', sobre: 'Dinheiro todo mês. O conselho profissional proíbe.', din: 1.2, risco: { chance: 0.2, texto: 'Um paciente descobriu a comissão e reclamou no conselho. Processo ético aberto.', desemp: -10, estresse: 14 } }
    ] },
  { tipo: 'v56_cons_domicilio', fam: ['consultorio'], quando: v => trilha(v) !== 'radiologia' && trilha(v) !== 'farmacia', titulo: () => 'Quem não consegue vir',
    intro: v => (trilha(v) === 'veterinaria' ? 'Uma senhora de noventa anos liga: o gato dela, de dezessete, não levanta. Ela não tem como trazer, nem como pagar a visita.' : trilha(v) === 'saude_publica' ? 'A casa fica depois do fim da rua, num barranco. Ninguém da equipe sobe lá desde a chuva.' : 'A filha de um paciente acamado pergunta se você atenderia em casa. Não podem pagar o deslocamento.'),
    respostas: () => [
      { id: 'ir', rotulo: 'Ir, no fim do expediente', sobre: 'De graça, no seu tempo.', estresse: 4, rep: 3, feito: true, marca: { id: 'domicilio', anos: 3 } },
      { id: 'encaminhar', rotulo: 'Encaminhar ao serviço público que faz visita', sobre: 'Existe. A fila é de meses.', padrao: true },
      { id: 'nao', rotulo: 'Explicar que não dá', sobre: 'A agenda não tem espaço.', estresse: 2 }
    ] },
  { tipo: 'v56_cons_aparelho', fam: ['consultorio'], chefia: true, quando: (v, o) => !tem(o, 'aparelho_novo', ano(v)), titulo: () => 'A verba do ano',
    intro: (v, o) => `${nomeCol(o, 'chefe', 'A coordenação')} tem verba para uma coisa só: ${trilha(v) === 'radiologia' ? 'o aparelho digital, que dá metade da radiação' : trilha(v) === 'fisioterapia' ? 'os aparelhos novos da sala de reabilitação' : trilha(v) === 'odontologia' ? 'a cadeira e o raio-x novos' : 'o equipamento que você pede há dois anos'}, ou a reforma da recepção.`,
    respostas: () => [
      { id: 'brigar', rotulo: 'Brigar pelo equipamento, com números', sobre: 'Dá trabalho montar o pedido. Pode convencer.', estresse: 3, risco: { chance: 0.6, texto: 'O equipamento chegou em quatro meses. O atendimento mudou de nível.', desemp: 6, marca: { id: 'aparelho_novo', anos: 8 } } },
      { id: 'aceitar', rotulo: 'Deixar a chefia decidir', sobre: 'A recepção fica bonita.', clima: 3, padrao: true }
    ] },
  { tipo: 'v56_cons_pandemia', fam: ['consultorio'], quando: v => ano(v) >= 2020 && ano(v) <= 2021, titulo: () => 'A pandemia no consultório',
    intro: v => (trilha(v) === 'saude_publica' ? 'Você é quem bate de porta em porta para saber quem tem febre. A máscara que deram é de pano. Dois colegas já estão internados.' : trilha(v) === 'farmacia' ? 'A fila dobra a esquina: álcool, máscara e um remédio que não funciona para isso e que todo mundo quer.' : trilha(v) === 'odontologia' ? 'Seu trabalho é a um palmo da boca aberta de alguém. O conselho recomenda só urgência; o aluguel não parou.' : 'Atender de perto, como o trabalho exige, virou risco. Atender de longe, por vídeo, é meio atendimento.'),
    respostas: () => [
      { id: 'seguir', rotulo: 'Continuar atendendo, com todo o cuidado possível', sobre: 'Quem precisa não fica sem. Você se expõe.', rep: 3, estresse: 8, feito: true, risco: { chance: 0.3, texto: 'Você pegou a doença. Foram três semanas de cama e um mês sem fôlego.', saude: -8, estresse: 6 } },
      { id: 'urgencia', rotulo: 'Só o que não pode esperar', sobre: 'Menos risco e menos renda.', din: -1.5, estresse: 4, padrao: true },
      { id: 'video', rotulo: 'Passar para o atendimento por vídeo', sobre: 'Dá para algumas coisas. Para outras, não.', din: -0.6, estresse: 2 }
    ] },
  { tipo: 'v56_cons_morte', fam: ['consultorio'], titulo: () => 'O que não deu',
    intro: v => (trilha(v) === 'veterinaria' ? 'O cachorro de catorze anos não resistiu à cirurgia. O menino da casa, de sete, está na sala de espera com a coleira na mão.' : trilha(v) === 'saude_publica' ? 'O senhor que você visitava toda semana morreu no domingo. A viúva quer saber se podia ter sido diferente.' : `${cap(quem(v))} que você acompanhou por três anos morreu. A família veio buscar os papéis e ficou na porta, sem saber o que dizer.`),
    respostas: () => [
      { id: 'sentar', rotulo: 'Sentar com eles e contar como foi', sobre: 'Não há o que consertar. Há o que dizer.', estresse: 6, rep: 2, feito: true, padrao: true },
      { id: 'papeis', rotulo: 'Entregar os papéis e dar os pêsames', sobre: 'O que o protocolo pede.', estresse: 3 }
    ] },
  { tipo: 'v56_cons_fila', fam: ['consultorio'], titulo: () => 'Dois ao mesmo tempo',
    intro: v => (trilha(v) === 'farmacia' ? 'No balcão, ao mesmo tempo: uma mãe com a receita do antitérmico para um bebê com febre alta, e um senhor que espera há quarenta minutos para medir a pressão e está pálido.' : trilha(v) === 'veterinaria' ? 'Chegam juntos um cachorro atropelado e a consulta marcada há um mês de uma gata idosa, cuja dona pegou dois ônibus.' : 'A agenda estourou: há uma pessoa com hora marcada esperando há uma hora, e chegou outra, sem hora, que claramente está pior.'),
    respostas: () => [
      { id: 'gravidade', rotulo: 'Atender primeiro quem está pior, e explicar aos outros', sobre: 'Quem esperava vai reclamar. Com alguma razão.', estresse: 4, rep: 2, feito: true, padrao: true },
      { id: 'ordem', rotulo: 'Seguir a ordem de chegada', sobre: 'Ninguém pode dizer que você escolheu.', risco: { chance: 0.3, texto: 'Quem estava pior piorou na sala de espera.', estresse: 10, desemp: -5 } },
      { id: 'ajuda', rotulo: 'Chamar um colega para dividir', sobre: 'Se houver colega.', colega: { papel: 'parceiro', d: 4 }, estresse: 2 }
    ] },
  { tipo: 'v56_cons_estudante', fam: ['consultorio'], titulo: () => 'Quem está aprendendo',
    intro: (_v, o) => `${nomeCol(o, 'novato', 'A estagiária')} acompanha o seu trabalho há três meses. Hoje pediu para fazer sozinha, com você olhando. Quem está sendo atendido olhou para você, sem saber se pode recusar.`,
    respostas: () => [
      { id: 'perguntar', rotulo: 'Perguntar a quem está sendo atendido se aceita', sobre: 'A escolha é dele. Pode dizer não.', colega: { papel: 'novato', d: 6 }, rep: 2, padrao: true },
      { id: 'deixar', rotulo: 'Deixar fazer, guiando cada passo', sobre: 'É assim que se aprende. Demora o dobro.', colega: { papel: 'novato', d: 12 }, estresse: 3, feito: true },
      { id: 'nao', rotulo: 'Ainda não', sobre: 'Ela espera mais um mês.', colega: { papel: 'novato', d: -6 } }
    ] },
  { tipo: 'v56_cons_falta', fam: ['consultorio'], titulo: () => 'O que acabou',
    intro: v => (trilha(v) === 'farmacia' ? 'O remédio de uso contínuo de metade dos idosos do bairro está em falta em todos os distribuidores. Há um similar, mais caro, e um manipulado, que demora dez dias.' : trilha(v) === 'saude_publica' ? 'O posto está sem a insulina e sem a fita de medir glicose há três semanas. São dezenove diabéticos na sua área.' : trilha(v) === 'radiologia' ? 'O contraste acabou, e a compra está parada no setor de licitação. Há doze exames marcados que não valem nada sem ele.' : 'O material básico acabou, e a reposição "está a caminho" há um mês.'),
    respostas: () => [
      { id: 'buscar', rotulo: 'Ligar você para quem tem: outro serviço, outra cidade, um fornecedor', sobre: 'Uma tarde no telefone.', estresse: 4, risco: { chance: 0.6, texto: 'Conseguiu o suficiente para um mês. Foi buscar com o próprio carro.', desemp: 5 }, rep: 2, feito: true, padrao: true },
      { id: 'priorizar', rotulo: 'Dividir o pouco que resta entre os casos mais graves', sobre: 'Alguém fica sem.', estresse: 6 },
      { id: 'avisar', rotulo: 'Avisar que acabou e remarcar', sobre: 'Não é culpa sua.', estresse: 2 }
    ] },
  /* --- o caso de cada profissão --- */
  { tipo: 'v56_nutri_transtorno', fam: ['consultorio'], quando: so('nutricao'), titulo: () => 'A menina que não come',
    intro: () => 'Quinze anos, trinta e nove quilos. A mãe trouxe "para ganhar apetite". A menina pede, a sós, uma dieta para perder mais dois.',
    respostas: () => [
      { id: 'equipe', rotulo: 'Dizer à mãe o nome do que é e encaminhar a psiquiatra e psicóloga', sobre: 'Não se resolve com cardápio. A mãe pode não querer ouvir.', rep: 3, estresse: 5, feito: true, padrao: true },
      { id: 'cardapio', rotulo: 'Montar um cardápio e acompanhar de perto', sobre: 'Você fica por perto. Sozinha no caso.', estresse: 6, risco: { chance: 0.5, texto: 'Ela foi internada dois meses depois, com trinta e cinco quilos.', estresse: 12, desemp: -4 } }
    ] },
  { tipo: 'v56_fisio_atleta', fam: ['consultorio'], quando: so('fisioterapia'), titulo: () => 'A volta antes da hora',
    intro: () => 'O zagueiro do time da cidade quer jogar a final no domingo, com seis semanas de cirurgia no joelho. O técnico liga para você três vezes por dia.',
    respostas: () => [
      { id: 'nao', rotulo: 'Não liberar', sobre: 'O joelho agradece daqui a dez anos. O time, não.', rep: 2, clima: -3, padrao: true },
      { id: 'tempo', rotulo: 'Liberar para vinte minutos, com proteção', sobre: 'Meio-termo. Risco inteiro.', risco: { chance: 0.35, texto: 'O joelho cedeu aos doze minutos do segundo tempo, na frente da cidade inteira.', desemp: -10, estresse: 12 } },
      { id: 'sim', rotulo: 'Liberar', sobre: 'É a final. Ele é maior de idade.', clima: 4, risco: { chance: 0.6, texto: 'Ele saiu de maca. Nunca mais jogou no mesmo nível.', desemp: -14, estresse: 15 } }
    ] },
  { tipo: 'v56_farm_controlado', fam: ['consultorio'], quando: so('farmacia'), titulo: () => 'A receita azul',
    intro: (_v, o) => `A receita do calmante é a quinta do mês para o mesmo senhor, de cinco médicos diferentes. ${nomeCol(o, 'chefe', 'O gerente')} lembra que "receita é receita, e a meta do mês está longe".`,
    respostas: () => [
      { id: 'recusar', rotulo: 'Não vender e ligar para um dos médicos', sobre: 'É o que a farmácia tem de farmacêutico.', clima: -4, rep: 3, feito: true, padrao: true },
      { id: 'vender', rotulo: 'Vender: a receita é válida', sobre: 'No papel, está certo.', clima: 3, risco: { chance: 0.25, texto: 'A vigilância sanitária cruzou as receitas. A farmácia foi autuada, e o nome no carimbo era o seu.', desemp: -10, estresse: 12 } }
    ] },
  { tipo: 'v56_radio_dose', fam: ['consultorio'], quando: so('radiologia'), titulo: () => 'O dosímetro',
    intro: (_v, o) => `O seu dosímetro voltou do laboratório acima do limite do mês. A porta de chumbo da sala não fecha direito há um ano. ${nomeCol(o, 'chefe', 'A chefia')} sugere que você "tenha esquecido o crachá perto do aparelho".`,
    respostas: () => [
      { id: 'parar', rotulo: 'Parar a sala até consertarem a porta', sobre: 'Os exames atrasam. A radiação não é opinião.', clima: -8, rep: 3, saude: 2, feito: true },
      { id: 'registrar', rotulo: 'Registrar por escrito e seguir trabalhando', sobre: 'Fica documentado. Você segue exposto.', clima: -3, saude: -3, padrao: true },
      { id: 'aceitar', rotulo: 'Aceitar a história do crachá', sobre: 'Ninguém se indispõe.', clima: 4, saude: -6 }
    ] },
  { tipo: 'v56_acs_area', fam: ['consultorio'], quando: so('saude_publica'), titulo: () => 'A rua que não se sobe',
    intro: () => 'Um rapaz na esquina avisa, educado, que a equipe de saúde não entra mais na rua de cima "por enquanto". Há uma gestante e dois acamados lá.',
    respostas: () => [
      { id: 'conversar', rotulo: 'Pedir para falar com quem manda na rua', sobre: 'Agente de saúde é de casa. Às vezes, passa.', estresse: 6, risco: { chance: 0.6, texto: 'Deixaram subir, só você, só de manhã. A gestante fez o pré-natal inteiro.', desemp: 6 }, rep: 2 },
      { id: 'descer', rotulo: 'Combinar que os moradores desçam até o posto', sobre: 'Quem pode andar, desce.', padrao: true },
      { id: 'relatar', rotulo: 'Relatar à coordenação e esperar', sobre: 'A área fica descoberta no mapa.', estresse: 2 }
    ] },
  { tipo: 'v56_vet_eutanasia', fam: ['consultorio'], quando: so('veterinaria'), titulo: () => 'O pedido',
    intro: () => 'O casal quer sacrificar o cachorro de quatro anos, saudável, porque vão se mudar para um apartamento que não aceita bicho.',
    respostas: () => [
      { id: 'recusar', rotulo: 'Recusar e ajudar a achar quem adote', sobre: 'Dá trabalho, e eles podem procurar outro.', rep: 3, estresse: 3, feito: true, padrao: true },
      { id: 'ficar', rotulo: 'Ficar com o cachorro você', sobre: 'Mais uma boca em casa.', din: -0.3, estresse: -3, rep: 2 },
      { id: 'fazer', rotulo: 'Fazer', sobre: 'O bicho é deles. A lei permite pouco; a consciência, menos.', din: 0.3, estresse: 10 }
    ] },
  { tipo: 'v56_odonto_medo', fam: ['consultorio'], quando: so('odontologia'), titulo: () => 'A cadeira',
    intro: () => 'Um homem de cinquenta anos, com a boca destruída, senta na cadeira suando frio. Não vai ao dentista desde os nove, quando um o segurou à força.',
    respostas: () => [
      { id: 'devagar', rotulo: 'Hoje, só conversar e mostrar os instrumentos', sobre: 'Uma consulta sem procedimento. Ele pode voltar.', rep: 3, din: -0.2, feito: true, padrao: true },
      { id: 'sedar', rotulo: 'Propor fazer tudo de uma vez, sedado', sobre: 'Resolve a boca. O medo continua.', din: 0.8, estresse: 2 },
      { id: 'agora', rotulo: 'Aproveitar que ele veio e começar', sobre: 'Ele pode nunca mais voltar.', risco: { chance: 0.5, texto: 'Ele levantou no meio do procedimento e foi embora com a anestesia na boca.', desemp: -4 } }
    ] },

  /* ================================================================ a prancheta */
  { tipo: 'v56_arq_estrutura', fam: ['prancheta'], quando: (v, o) => !tem(o, 'estrutura_fina', ano(v)), titulo: () => 'Mais fino, mais barato',
    intro: () => 'A construtora quer trocar a estrutura do seu projeto por uma mais barata: menos ferro, laje mais fina. O engenheiro deles assina. Pedem só que você "não crie caso".',
    respostas: () => [
      { id: 'recusar', rotulo: 'Recusar e pôr por escrito', sobre: 'A construtora pode tirar o seu nome da obra.', clima: -6, rep: 3, feito: true, padrao: true },
      { id: 'calar', rotulo: 'Não criar caso', sobre: 'A obra anda. O seu nome fica na placa.', clima: 4, din: 0.5, marca: { id: 'estrutura_fina', anos: 9 } }
    ] },
  { tipo: 'v56_arq_rachadura', fam: ['prancheta'], quando: (v, o) => madura(v, o, 'estrutura_fina', 3), titulo: () => 'A rachadura',
    intro: () => 'O prédio da estrutura mais fina tem uma rachadura que sobe do segundo ao quinto andar. Os moradores foram tirados de madrugada. O seu nome está na placa.',
    respostas: () => [
      { id: 'contar', rotulo: 'Contar aos peritos o que mudaram no projeto, e que você se calou', sobre: 'A verdade inteira, com a sua parte.', rep: -2, estresse: 10, desemp: -6 },
      { id: 'projeto', rotulo: 'Mostrar o projeto original e mais nada', sobre: 'O seu desenho estava certo. O silêncio não aparece em planta.', estresse: 8, padrao: true, risco: { chance: 0.4, texto: 'Um e-mail seu, de três anos atrás, apareceu no processo: "não vou criar caso".', desemp: -12, estresse: 12 } }
    ] },
  { tipo: 'v56_arq_tombado', fam: ['prancheta'], titulo: () => 'O casarão',
    intro: () => 'O cliente comprou um casarão de 1890 no centro e quer um prédio de doze andares no lugar. O tombamento sai em três meses. "Se cair antes, caiu."',
    respostas: () => [
      { id: 'integrar', rotulo: 'Propor o prédio atrás, com o casarão restaurado na frente', sobre: 'Menos andares, mais projeto. Ele pode não topar.', rep: 3, risco: { chance: 0.5, texto: 'Ele topou. O conjunto saiu numa revista de arquitetura.', desemp: 8, marca: { id: 'tombado', anos: 10 } }, feito: true },
      { id: 'sair', rotulo: 'Sair do projeto', sobre: 'Outro arquiteto assina.', din: -1.5, rep: 1, padrao: true },
      { id: 'fazer', rotulo: 'Projetar o prédio e não perguntar do casarão', sobre: 'O maior contrato do ano.', din: 3, rep: -3, estresse: 4 }
    ] },
  { tipo: 'v56_arq_cad', fam: ['prancheta'], quando: v => ano(v) >= 1990 && ano(v) <= 2002, titulo: () => 'O computador na prancheta',
    intro: () => 'O escritório comprou os primeiros computadores de desenho. Quem desenha à mão há vinte anos olha para a tela como quem olha para um inimigo. Os clientes já pedem "o arquivo".',
    respostas: () => [
      { id: 'aprender', rotulo: 'Fazer o curso à noite', sobre: 'Seis meses desenhando pior do que à mão. Depois, não.', estresse: 6, din: -0.6, desemp: 6, feito: true },
      { id: 'dividir', rotulo: 'Desenhar à mão e deixar um estagiário passar a limpo', sobre: 'Funciona por uns anos.', padrao: true },
      { id: 'resistir', rotulo: 'Continuar na prancheta', sobre: 'O traço é seu. O mercado está indo para o outro lado.', desemp: -4 }
    ] },
  { tipo: 'v56_arq_imagem', fam: ['prancheta'], quando: v => ano(v) >= 2012, titulo: () => 'A imagem que vende',
    intro: v => `A incorporadora quer a imagem de divulgação ${ano(v) >= 2023 ? 'feita por inteligência artificial em uma tarde' : 'com árvores adultas, céu de fim de tarde e ninguém na rua'}: um prédio que não é exatamente o que vai ser construído.`,
    respostas: () => [
      { id: 'fiel', rotulo: 'Entregar a imagem fiel ao projeto', sobre: 'Vende menos. Ninguém é enganado.', clima: -3, rep: 2, padrao: true },
      { id: 'enfeitar', rotulo: 'Enfeitar', sobre: 'Vende mais. O comprador vai morar no prédio de verdade.', clima: 4, din: 0.5, risco: { chance: 0.25, texto: 'Os compradores foram ao Procon com a imagem numa mão e a foto do prédio na outra.', desemp: -6, estresse: 8 } }
    ] },
  { tipo: 'v56_arq_rampa', fam: ['prancheta'], titulo: () => 'A rampa',
    intro: v => `O cliente quer tirar a rampa de acesso do projeto da loja: "estraga a fachada, e cadeirante quase não vem". ${br(v) && ano(v) >= 2004 ? 'A norma exige desde 2004.' : 'Nenhuma lei obriga ainda.'}`,
    respostas: () => [
      { id: 'desenhar', rotulo: 'Redesenhar a entrada para a rampa virar a fachada', sobre: 'Trabalho a mais, por sua conta.', estresse: 3, rep: 3, feito: true, padrao: true },
      { id: 'manter', rotulo: 'Manter a rampa e ponto', sobre: 'Ele pode procurar outro arquiteto.', clima: -4, rep: 1 },
      { id: 'tirar', rotulo: 'Tirar', sobre: 'O cliente manda.', clima: 3, rep: -2 }
    ] },
  { tipo: 'v56_arq_estagiario', fam: ['prancheta'], titulo: () => 'Quem desenhou',
    intro: (v, o) => `O projeto que ganhou o cliente grande saiu da cabeça de ${nomeCol(o, 'novato', 'o estagiário')}, numa madrugada. ${conta48(v) ? 'O cliente agradeceu olhando para você' : `${nomeCol(o, 'chefe', 'O sócio')} apresentou como da equipe, olhando para você`}.`,
    respostas: () => [
      { id: 'dizer', rotulo: 'Dizer, na reunião, de quem foi a ideia', sobre: 'O crédito vai para quem fez.', colega: { papel: 'novato', d: 14 }, rep: 2, padrao: true },
      { id: 'depois', rotulo: 'Corrigir depois, por escrito, com o nome dele no projeto', sobre: 'Sem constranger ninguém na hora.', colega: { papel: 'novato', d: 5 } },
      { id: 'aceitar', rotulo: 'Aceitar o olhar', sobre: 'O cliente acha que foi você.', desemp: 5, colega: { papel: 'novato', d: -14 } }
    ] },
  { tipo: 'v56_arq_operario', fam: ['prancheta'], titulo: () => 'Na visita à obra',
    intro: () => 'No sexto andar, três homens trabalham na beirada da laje sem cinto. O mestre diz que "cinto atrasa". A obra está duas semanas atrás do cronograma.',
    respostas: () => [
      { id: 'parar', rotulo: 'Mandar parar até o equipamento chegar', sobre: 'Você não é o engenheiro da obra. É quem viu.', clima: -5, rep: 2, feito: true },
      { id: 'registrar', rotulo: 'Registrar no diário de obra e avisar a construtora', sobre: 'Fica escrito.', padrao: true },
      { id: 'nada', rotulo: 'Olhar a fachada, que é o que você veio ver', sobre: 'Não é a sua parte.', risco: { chance: 0.2, texto: 'Um deles caiu na semana seguinte. O diário de obra não tinha uma linha sua.', estresse: 16 } }
    ] },
  { tipo: 'v56_arq_social', fam: ['prancheta'], titulo: () => 'O projeto de graça',
    intro: v => `A associação de moradores de uma ocupação pede um projeto para a creche que vão construir em mutirão. ${br(v) && ano(v) >= 2009 ? 'Há uma lei de 2008 que garante assistência técnica gratuita; a prefeitura nunca regulamentou.' : 'Não há dinheiro nenhum.'}`,
    respostas: () => [
      { id: 'fazer', rotulo: 'Fazer, aos sábados', sobre: 'Seis meses de fim de semana.', estresse: 4, rep: 3, feito: true },
      { id: 'alunos', rotulo: 'Levar para a faculdade: um ateliê de alunos orientado por você', sobre: 'Sai mais devagar, e forma gente.', rep: 2, padrao: true },
      { id: 'nao', rotulo: 'Explicar que não dá', sobre: 'O escritório mal fecha o mês.' }
    ] },
  { tipo: 'v56_arq_premio', fam: ['prancheta'], quando: (v, o) => (v.trabalho.atual?.feitos ?? 0) >= 2 && !tem(o, 'premio', ano(v)), titulo: () => 'A inscrição',
    intro: () => 'O instituto de arquitetos abriu a premiação anual. O seu melhor projeto dos últimos anos caberia. A inscrição pede fotos profissionais, memorial e uma semana de trabalho.',
    respostas: () => [
      { id: 'inscrever', rotulo: 'Inscrever', sobre: 'Custa a semana e as fotos. Pode não dar em nada.', din: -0.8, estresse: 3, risco: { chance: 0.4, texto: 'Menção honrosa. O telefone do escritório tocou mais naquele mês do que no ano inteiro.', desemp: 8, din: 2, marca: { id: 'premio', anos: 12 } } },
      { id: 'nao', rotulo: 'Deixar para o ano que vem', sobre: 'Tem prazo de cliente vencendo.', padrao: true }
    ] },
  { tipo: 'v56_arq_calote', fam: ['prancheta'], titulo: () => 'A última parcela',
    intro: () => 'O projeto foi entregue, aprovado e a obra começou. O cliente não pagou a última parcela e não atende mais. O contrato é um e-mail de três linhas.',
    respostas: () => [
      { id: 'justica', rotulo: 'Cobrar na Justiça', sobre: 'Dois anos, com sorte.', estresse: 5, risco: { chance: 0.5, texto: 'O juiz reconheceu o e-mail como contrato. Recebeu com juros.', din: 2 } },
      { id: 'obra', rotulo: 'Ir à obra e conversar na frente dos pedreiros', sobre: 'Constrangimento costuma funcionar.', risco: { chance: 0.5, texto: 'Ele pagou no dia seguinte, e nunca mais indicou ninguém.', din: 1.5 }, padrao: true },
      { id: 'licao', rotulo: 'Dar por perdido e nunca mais trabalhar sem contrato', sobre: 'A lição mais cara do ano.', din: -1 }
    ] },

  /* ================================================================ a repartição */
  { tipo: 'v56_pub_quinta_vez', fam: ['reparticao'], titulo: () => 'A quinta vez',
    intro: () => 'O senhor volta ao guichê pela quinta vez. Cada vez, faltou um papel diferente, e ninguém nunca lhe deu a lista inteira. Ele veio de ônibus, de outra cidade.',
    respostas: () => [
      { id: 'resolver', rotulo: 'Resolver hoje: ligar você para os outros setores', sobre: 'A fila atrás de você cresce.', estresse: 4, rep: 3, feito: true, padrao: true },
      { id: 'lista', rotulo: 'Escrever a lista completa, de uma vez por todas', sobre: 'Ele volta uma sexta vez. A última.', rep: 1 },
      { id: 'norma', rotulo: 'Explicar que a norma é essa', sobre: 'É a norma.', estresse: 2 }
    ] },
  { tipo: 'v56_pub_gaveta', fam: ['reparticao'], chefia: true, quando: (v, o) => !tem(o, 'gaveta', ano(v)) && !tem(o, 'denunciou', ano(v)), titulo: () => 'A gaveta',
    intro: (_v, o) => `Há quarenta processos de multa de uma mesma empresa parados na mesa de ${nomeCol(o, 'chefe', 'a chefia')} há dois anos. Faltam meses para prescreverem. Todo mundo no setor sabe e ninguém toca no assunto.`,
    respostas: () => [
      { id: 'oficio', rotulo: 'Fazer um ofício à corregedoria', sobre: 'Com o seu nome. O setor vai saber.', clima: -12, estresse: 8, rep: 3, feito: true, marca: { id: 'denunciou', anos: 8 } },
      { id: 'perguntar', rotulo: 'Perguntar à chefia, em reunião, pelo andamento', sobre: 'Uma pergunta pública já é um recado.', clima: -5, padrao: true },
      { id: 'nada', rotulo: 'Não tocar no assunto', sobre: 'Como todo mundo.', clima: 2, marca: { id: 'gaveta', anos: 8 } }
    ] },
  { tipo: 'v56_pub_auditoria', fam: ['reparticao'], quando: (v, o) => madura(v, o, 'gaveta', 2) || madura(v, o, 'denunciou', 2), titulo: () => 'A auditoria',
    intro: (v, o) => (tem(o, 'denunciou', ano(v)) ? 'O tribunal de contas chegou ao setor por causa do seu ofício. Os processos prescritos somam o orçamento de um ano do órgão. Querem ouvir você.' : 'O tribunal de contas chegou ao setor. Os quarenta processos prescreveram. Vão ouvir todos os que trabalhavam ali, um por um.'),
    respostas: (v, o) => (tem(o, 'denunciou', ano(v)) ? [
      { id: 'depor', rotulo: 'Depor com os documentos que guardou', sobre: 'A cópia do ofício estava na sua gaveta.', rep: 4, desemp: 6, feito: true, padrao: true, marca: { id: 'elogio', anos: 12 } }
    ] : [
      { id: 'contar', rotulo: 'Contar o que todos sabiam', sobre: 'Inclusive que você sabia.', clima: -8, estresse: 8, rep: 1, padrao: true },
      { id: 'nao_vi', rotulo: 'Dizer que os processos não passavam pela sua mesa', sobre: 'Tecnicamente, é verdade.', estresse: 6, risco: { chance: 0.35, texto: 'Um colega disse aos auditores que você sabia. Abriram sindicância contra o setor inteiro.', desemp: -8, estresse: 10 } }
    ]) },
  { tipo: 'v56_pub_vereador', fam: ['reparticao'], titulo: () => 'O cartão do vereador',
    intro: () => 'Uma senhora entrega, junto com o requerimento, o cartão de um vereador com um "atender com atenção" escrito à mão. Há sessenta pedidos iguais na frente do dela.',
    respostas: () => [
      { id: 'fila', rotulo: 'Pôr na fila, como os outros', sobre: 'O vereador pode ligar para a chefia.', rep: 2, risco: { chance: 0.3, texto: 'Ele ligou. A chefia mandou chamar você.', clima: -6 }, padrao: true },
      { id: 'passar', rotulo: 'Passar na frente', sobre: 'Ninguém reclama. Só os sessenta, que não sabem.', clima: 3, rep: -2 },
      { id: 'devolver', rotulo: 'Devolver o cartão e explicar à senhora como a fila funciona', sobre: 'Ela não tem culpa de terem lhe ensinado assim.', rep: 3, estresse: 2, feito: true }
    ] },
  { tipo: 'v56_pub_ocioso', fam: ['reparticao'], chefia: true, titulo: () => 'A cadeira vazia',
    intro: (_v, o) => `${nomeCol(o, 'rival', 'O colega da mesa ao lado')} chega às dez, sai às três e tem um comércio em outro bairro. O trabalho dele cai na sua mesa há um ano. É estável, como você.`,
    respostas: () => [
      { id: 'devolver', rotulo: 'Parar de fazer o trabalho dele', sobre: 'O serviço atrasa, e aparece de quem é.', clima: -4, estresse: -4, colega: { papel: 'rival', d: -10 }, padrao: true },
      { id: 'chefia', rotulo: 'Levar à chefia, com os números', sobre: 'A chefia sabe. Pode ser que prefira não saber.', clima: -3, colega: { papel: 'rival', d: -16 }, risco: { chance: 0.4, texto: 'Abriram processo administrativo. Ele passou a cumprir o horário, sem olhar para você.', desemp: 4 } },
      { id: 'seguir', rotulo: 'Continuar cobrindo', sobre: 'Alguém tem que atender o público.', estresse: 6, desemp: 3 }
    ] },
  { tipo: 'v56_pub_funcao', fam: ['reparticao'], chefia: true, titulo: () => 'A função gratificada',
    intro: (_v, o) => `Abriu a chefia de seção. Você é o mais antigo e o que conhece o serviço. O nome que circula é o de ${nomeCol(o, 'rival', 'um colega')}, que chegou no ano passado e é do mesmo partido do diretor.`,
    respostas: () => [
      { id: 'pedir', rotulo: 'Pedir uma conversa e apresentar o seu trabalho', sobre: 'Ao menos fica dito.', promo: true, risco: { chance: 0.3, texto: 'O diretor disse que "vai considerar". Considerou o outro.', estresse: 6 }, padrao: true },
      { id: 'padrinho', rotulo: 'Procurar alguém que fale por você', sobre: 'É assim que a função se decide. E fica devendo.', clima: 5, promo: true, rep: -2 },
      { id: 'nada', rotulo: 'Deixar', sobre: 'Concurso foi para não precisar disso.', estresse: 3 }
    ] },
  { tipo: 'v56_pub_edital', fam: ['reparticao'], titulo: () => 'O edital com endereço',
    intro: () => 'O edital da compra de computadores que você tem de publicar exige uma especificação que só uma marca atende, e um prazo de entrega que só uma loja da cidade cumpre.',
    respostas: () => [
      { id: 'apontar', rotulo: 'Apontar por escrito, antes de publicar', sobre: 'O parecer fica no processo, com a sua assinatura.', clima: -7, rep: 3, feito: true, padrao: true },
      { id: 'publicar', rotulo: 'Publicar: quem assina a especificação é outro setor', sobre: 'A sua parte é publicar.', clima: 3, risco: { chance: 0.25, texto: 'O Ministério Público pediu o processo. O seu carimbo estava na publicação.', estresse: 12, desemp: -6 } }
    ] },
  { tipo: 'v56_pub_ficha', fam: ['reparticao'], quando: v => br(v) && ano(v) >= 1964 && ano(v) <= 1984, titulo: () => 'A ficha do colega',
    intro: (_v, o) => `Um homem de terno, da assessoria de segurança do órgão, pede a pasta funcional de ${nomeCol(o, 'parceiro', 'um colega seu')}. Quer saber também com quem ele almoça e o que lê.`,
    respostas: () => [
      { id: 'pasta', rotulo: 'Entregar a pasta, que é obrigação, e dizer que não repara no resto', sobre: 'O mínimo que o cargo exige. Nem uma palavra a mais.', estresse: 6, padrao: true },
      { id: 'avisar', rotulo: 'Entregar a pasta e avisar o colega', sobre: 'Se descobrirem que você avisou, a próxima pasta é a sua.', estresse: 10, colega: { papel: 'parceiro', d: 16 }, rep: 2, risco: { chance: 0.2, texto: 'Souberam. Você foi transferido para um arquivo no subsolo.', clima: -14, desemp: -6 } },
      { id: 'contar', rotulo: 'Contar o que sabe', sobre: 'O homem de terno anota o seu nome com simpatia.', clima: 6, estresse: 8, colega: { papel: 'parceiro', d: -30 } }
    ] },
  { tipo: 'v56_pub_acesso', fam: ['reparticao'], quando: v => br(v) && ano(v) >= 2012, titulo: () => 'O pedido de informação',
    intro: (_v, o) => `Um jornalista pediu, pela lei de acesso à informação (em vigor desde maio de 2012), as diárias de viagem da diretoria. O prazo é de vinte dias. ${nomeCol(o, 'chefe', 'A chefia')} sugere responder que "a informação exige trabalho adicional de consolidação".`,
    respostas: () => [
      { id: 'responder', rotulo: 'Responder com a planilha', sobre: 'É o que a lei manda. A diretoria vai ler no jornal.', clima: -8, rep: 3, feito: true },
      { id: 'prazo', rotulo: 'Usar a prorrogação e responder no último dia', sobre: 'Dentro da lei, sem pressa.', clima: -2, padrao: true },
      { id: 'negar', rotulo: 'Negar, como sugerido', sobre: 'Ele vai recorrer, e a controladoria costuma mandar entregar.', clima: 4, risco: { chance: 0.5, texto: 'A controladoria mandou entregar e anotou quem negou.', desemp: -5 } }
    ] },
  { tipo: 'v56_pub_aplicativo', fam: ['reparticao'], quando: v => ano(v) >= 2018, titulo: () => 'Só pelo aplicativo',
    intro: () => 'O atendimento presencial acabou: agora é tudo pelo aplicativo. Uma senhora de oitenta e dois anos está no balcão com um celular de teclas, pedindo a segunda via de um documento.',
    respostas: () => [
      { id: 'fazer', rotulo: 'Fazer o pedido para ela, no seu computador', sobre: 'Não é mais a sua função. É o seu serviço.', rep: 3, estresse: 2, feito: true, padrao: true },
      { id: 'ensinar', rotulo: 'Indicar o posto de atendimento que ajuda com o aplicativo', sobre: 'Fica do outro lado da cidade.' },
      { id: 'propor', rotulo: 'Propor à chefia um guichê para quem não tem celular', sobre: 'Vai contra a meta de digitalização.', clima: -3, risco: { chance: 0.5, texto: 'Aprovaram um guichê, duas manhãs por semana. A fila dele dá a volta no saguão.', desemp: 6 } }
    ] },
  { tipo: 'v56_pub_previdencia', fam: ['reparticao'], quando: v => br(v) && [1998, 2003, 2019].includes(ano(v)), titulo: () => 'A reforma da previdência',
    intro: v => `A reforma de ${ano(v)} muda a regra de aposentadoria de quem é servidor. No corredor, só se fala de quem já pode pedir e de quem vai trabalhar mais dez anos.`,
    respostas: () => [
      { id: 'contas', rotulo: 'Sentar com o setor de pessoal e fazer as suas contas', sobre: 'Saber a regra é melhor do que o boato.', estresse: -3, padrao: true },
      { id: 'ajudar', rotulo: 'Fazer as contas com os colegas mais velhos, um por um', sobre: 'Você entendeu a regra. Eles, não.', estresse: 3, rep: 3, colega: { papel: 'parceiro', d: 8 }, feito: true },
      { id: 'ato', rotulo: 'Ir ao ato da categoria', sobre: 'Um dia descontado.', din: -0.1, clima: -3, rep: 1 }
    ] },

  /* ================================================================ a aula */
  { tipo: 'v56_aula_talento', fam: ['aula'], quando: (v, o) => !tem(o, 'bolsa', ano(v)), titulo: () => 'O talento sem mensalidade',
    intro: v => (trilha(v) === 'ensino_musica' ? 'A menina de onze anos tira de ouvido o que os outros levam meses para ler. A mãe, diarista, avisa que este é o último mês que consegue pagar.' : trilha(v) === 'ensino_danca' ? 'O menino de doze anos aprende a coreografia olhando uma vez. O pai acha que dança "não é coisa de menino" e parou de pagar.' : trilha(v) === 'idiomas' ? 'A aluna de dezesseis anos, de escola pública, já lê melhor do que as turmas avançadas. A família não pode pagar o próximo semestre.' : 'O aluno mais capaz da turma avisou que vai largar o curso: arrumou um bico à noite, e a família precisa do dinheiro.'),
    respostas: () => [
      { id: 'bolsa', rotulo: 'Dar a bolsa do próprio bolso', sobre: 'Uma vaga a menos que paga. Um aluno a mais que vale.', din: -0.5, rep: 3, feito: true, marca: { id: 'bolsa', anos: 10 } },
      { id: 'buscar', rotulo: 'Procurar quem banque: uma empresa, a prefeitura, um edital', sobre: 'Pode demorar mais do que o mês.', estresse: 3, risco: { chance: 0.5, texto: 'Uma loja do bairro topou pagar o ano. O aluno ficou.', desemp: 5 }, padrao: true },
      { id: 'deixar', rotulo: 'Deixar ir', sobre: 'Não dá para carregar todo mundo.' }
    ] },
  { tipo: 'v56_aula_talento_volta', fam: ['aula'], quando: (v, o) => madura(v, o, 'bolsa', 4), titulo: () => 'O convite',
    intro: v => (trilha(v) === 'ensino_musica' ? 'Chegou um convite pelo correio: a menina da bolsa vai tocar como solista com a orquestra do estado. Reservou a primeira fila para você.' : trilha(v) === 'ensino_danca' ? 'O menino da bolsa entrou para uma companhia de dança de fora. Mandou a passagem para você ver a estreia.' : trilha(v) === 'idiomas' ? 'A aluna da bolsa ganhou uma vaga numa universidade no exterior. Escreveu a carta de agradecimento na língua que você ensinou.' : 'O aluno da bolsa abriu a própria oficina. A primeira contratação foi um colega de turma, e o convite da inauguração veio no seu nome.'),
    respostas: () => [
      { id: 'ir', rotulo: 'Ir', sobre: 'Um dia sem aula.', estresse: -12, din: -0.2, rep: 3, feito: true, padrao: true },
      { id: 'carta', rotulo: 'Mandar uma carta', sobre: 'A agenda não deixa.', estresse: -5 }
    ] },
  { tipo: 'v56_aula_pais', fam: ['aula'], titulo: () => 'Resultado em três meses',
    intro: v => (trilha(v) === 'idiomas' ? 'O pai quer a filha "falando fluente" em três meses, para um intercâmbio. Ela começou do zero.' : trilha(v) === 'ensino_musica' ? 'A mãe quer que o filho de seis anos toque na festa da família, daqui a um mês. Ele ainda não acha o dó.' : trilha(v) === 'ensino_danca' ? 'A mãe quer a filha de nove anos na ponta dos pés para a foto. O corpo dela ainda não aguenta.' : 'O aluno quer o certificado em metade do tempo: já tem uma vaga prometida.'),
    respostas: () => [
      { id: 'verdade', rotulo: 'Dizer o que dá e o que não dá para fazer', sobre: 'Pode perder o aluno hoje.', rep: 2, padrao: true },
      { id: 'intensivo', rotulo: 'Montar um intensivo honesto, com meta menor', sobre: 'Mais horas suas. Um resultado de verdade.', din: 0.4, estresse: 4, feito: true },
      { id: 'prometer', rotulo: 'Prometer', sobre: 'Fecha a matrícula.', din: 0.6, risco: { chance: 0.6, texto: 'Não deu, é claro. O pai contou para a rua inteira que você não ensina.', desemp: -6 } }
    ] },
  { tipo: 'v56_aula_franquia', fam: ['aula'], quando: v => ano(v) >= 1975, titulo: () => 'O método da franquia',
    intro: v => `Uma rede grande de ${trilha(v) === 'idiomas' ? 'escolas de idiomas' : trilha(v) === 'ensino_musica' ? 'escolas de música' : trilha(v) === 'ensino_danca' ? 'academias' : 'cursos profissionalizantes'} abriu na cidade e quer você: carteira assinada, turma cheia, e um método que diz o que falar a cada minuto da aula.`,
    respostas: () => [
      { id: 'ficar', rotulo: 'Ficar por conta', sobre: 'O jeito de ensinar continua seu. A renda continua incerta.', rep: 1, padrao: true },
      { id: 'meio', rotulo: 'Dar aula lá de manhã e manter os seus alunos à tarde', sobre: 'Dois jeitos de ensinar no mesmo dia.', din: 0.8, estresse: 5 },
      { id: 'ir', rotulo: 'Aceitar', sobre: 'Salário certo. Aula de apostila.', din: 1.2, estresse: -2, desemp: -2 }
    ] },
  { tipo: 'v56_aula_tela', fam: ['aula'], quando: v => ano(v) >= 2020 && ano(v) <= 2021, titulo: () => 'A aula pela tela',
    intro: v => (trilha(v) === 'ensino_danca' ? 'A sala fechou. Você dá aula de dança para vinte quadradinhos, cada um numa sala de casa, com meio segundo de atraso na música.' : trilha(v) === 'ensino_musica' ? 'A sala fechou. O som do instrumento chega pela tela picotado, e você não consegue corrigir a mão de ninguém.' : 'A sala fechou. Metade dos alunos sumiu; a outra metade aparece com a câmera desligada.'),
    respostas: () => [
      { id: 'adaptar', rotulo: 'Reinventar a aula para a tela', sobre: 'Semanas de trabalho sem saber se funciona.', estresse: 7, desemp: 4, feito: true, padrao: true },
      { id: 'desconto', rotulo: 'Manter como dá, com desconto', sobre: 'Segura alguns alunos.', din: -0.8, estresse: 3 },
      { id: 'parar', rotulo: 'Suspender tudo até reabrir', sobre: 'Sem aula, sem mensalidade.', din: -2, estresse: 5 }
    ] },
  { tipo: 'v56_aula_idoso', fam: ['aula'], titulo: () => 'O aluno de setenta anos',
    intro: v => (trilha(v) === 'ensino_musica' ? 'Um senhor de setenta e três anos quer aprender violão. A mulher dele morreu no ano passado; era ela quem tocava.' : trilha(v) === 'idiomas' ? 'Uma senhora de setenta anos quer aprender a língua para falar com os netos, que nasceram fora.' : trilha(v) === 'ensino_danca' ? 'Um casal de setenta anos quer aprender a dançar para as bodas de ouro. Ele tem uma prótese no quadril.' : 'Um senhor de sessenta e oito anos, recém-aposentado, quer aprender o ofício "que sempre quis e nunca pôde".'),
    respostas: () => [
      { id: 'ritmo', rotulo: 'Montar a aula no ritmo dele', sobre: 'Mais devagar do que qualquer turma. Vale a pena.', estresse: -4, rep: 2, feito: true, padrao: true },
      { id: 'turma', rotulo: 'Pôr na turma dos iniciantes', sobre: 'Com gente cinquenta anos mais nova.', risco: { chance: 0.4, texto: 'Ele se sentiu um estorvo e não voltou.', estresse: 4 } }
    ] },
  { tipo: 'v56_aula_limite', fam: ['aula'], titulo: () => 'A aula particular',
    intro: () => 'Um aluno adulto de aula particular passou a trazer presentes, a esticar a conversa, a mandar mensagem à noite. Hoje, perguntou se vocês podem "continuar a aula num jantar".',
    respostas: () => [
      { id: 'claro', rotulo: 'Dizer com clareza que não, e seguir com as aulas', sobre: 'Pode ficar esquisito. Fica dito.', estresse: 3, padrao: true },
      { id: 'encerrar', rotulo: 'Encerrar as aulas com ele', sobre: 'Um aluno a menos.', din: -0.4, estresse: -2 },
      { id: 'desviar', rotulo: 'Desconversar e ver se passa', sobre: 'Não costuma passar.', estresse: 6, risco: { chance: 0.5, texto: 'Ele apareceu na porta da sua casa.', estresse: 12 } }
    ] },
  { tipo: 'v56_aula_certificado', fam: ['aula'], quando: v => trilha(v) === 'ensino_tecnico' || trilha(v) === 'idiomas', titulo: () => 'O certificado',
    intro: v => (trilha(v) === 'idiomas' ? 'Um aluno que faltou a metade do semestre precisa do certificado de nível avançado para uma vaga. "Ninguém vai conferir."' : 'Um aluno que não fez as horas de prática precisa do certificado para assumir uma vaga em que vai operar a máquina sozinho.'),
    respostas: () => [
      { id: 'nao', rotulo: 'Não assinar, e oferecer as aulas que faltam', sobre: 'Ele perde a vaga desta vez.', rep: 2, feito: true, padrao: true },
      { id: 'prova', rotulo: 'Aplicar uma prova: se passar, assina', sobre: 'Justo. Ele pode não passar.', estresse: 2 },
      { id: 'assinar', rotulo: 'Assinar', sobre: 'O nome no papel é o seu.', din: 0.3, risco: { chance: 0.3, texto: 'Ele se acidentou na primeira semana. A empresa quis saber quem o certificou.', desemp: -12, estresse: 14 } }
    ] },
  { tipo: 'v56_aula_corpo', fam: ['aula'], quando: (v, o) => (trilha(v) === 'ensino_musica' || trilha(v) === 'ensino_danca') && !tem(o, 'lesao_oficio', ano(v)), titulo: () => 'O corpo de quem ensina',
    intro: v => (trilha(v) === 'ensino_danca' ? 'O joelho estala a cada demonstração. O médico disse que é desgaste, e que demonstrar oito horas por dia vai terminar em cirurgia.' : 'O pulso dói ao tocar. O médico disse tendinite, e seis semanas sem o instrumento.'),
    respostas: () => [
      { id: 'parar', rotulo: 'Parar as seis semanas e ensinar só falando', sobre: 'As aulas ficam mais pobres por um tempo.', din: -0.5, saude: 4, marca: { id: 'lesao_oficio', anos: 0 }, padrao: true },
      { id: 'meio', rotulo: 'Reduzir as horas e usar tala', sobre: 'Demora mais para sarar.', saude: 1, estresse: 3, marca: { id: 'lesao_oficio', anos: 1 } },
      { id: 'seguir', rotulo: 'Seguir com anti-inflamatório', sobre: 'A agenda não espera.', saude: -6, risco: { chance: 0.5, texto: 'Virou crônico. Há coisas que você não consegue mais demonstrar.', saude: -6, desemp: -5 }, marca: { id: 'lesao_oficio', anos: 3 } }
    ] },
  { tipo: 'v56_aula_concorrente', fam: ['aula'], titulo: () => 'Metade do preço',
    intro: () => 'Abriu a duas quadras alguém que cobra metade do que você cobra, sem formação nenhuma. Três alunos seus já foram.',
    respostas: () => [
      { id: 'manter', rotulo: 'Manter o preço e mostrar o trabalho: uma aula aberta por mês', sobre: 'Quem entende a diferença, fica.', estresse: 3, rep: 2, feito: true, padrao: true },
      { id: 'baixar', rotulo: 'Baixar o preço', sobre: 'Segura os alunos. O mês aperta.', din: -0.8 },
      { id: 'grupo', rotulo: 'Criar turmas em grupo, mais baratas', sobre: 'Mais gente por hora; menos atenção a cada um.', din: 0.3, estresse: 4 }
    ] },
  { tipo: 'v56_aula_exame', fam: ['aula'], quando: v => trilha(v) !== 'ensino_tecnico', titulo: v => (trilha(v) === 'idiomas' ? 'A prova de proficiência' : 'A banca'),
    intro: v => (trilha(v) === 'idiomas' ? 'A sua melhor aluna faz a prova internacional de proficiência no sábado. Está travada de nervoso e pede uma aula extra na véspera.' : trilha(v) === 'ensino_musica' ? 'O seu aluno faz a prova de ingresso do conservatório na segunda. A peça ainda desanda no mesmo compasso.' : 'A sua aluna faz a audição para a escola de dança da capital. Quinhentas meninas para doze vagas.'),
    respostas: () => [
      { id: 'extra', rotulo: 'Dar a aula extra, sem cobrar', sobre: 'Sábado de manhã, o seu.', estresse: 2, rep: 2, risco: { chance: 0.6, texto: 'Passou. O nome da sua sala saiu junto com o dela.', desemp: 6 }, feito: true, padrao: true },
      { id: 'descanso', rotulo: 'Mandar descansar: o que sabe, sabe', sobre: 'Às vezes é o melhor conselho.', risco: { chance: 0.45, texto: 'Passou, e contou a todo mundo que o segredo foi dormir.', desemp: 4 } }
    ] },

  /* ================================================================ o apito */
  { tipo: 'v56_apito_video', fam: ['apito'], quando: v => ano(v) >= 2018, titulo: () => 'A cabine chama',
    intro: () => 'Quarenta mil pessoas esperam. A cabine do vídeo manda você rever o pênalti que marcou. Na tela, o toque existe, e é leve. Pela regra, só se muda o erro claro.',
    respostas: () => [
      { id: 'manter', rotulo: 'Manter a marcação de campo', sobre: 'Não é erro claro. Metade do país vai discordar.', rep: 1, estresse: 6, padrao: true },
      { id: 'voltar', rotulo: 'Voltar atrás', sobre: 'A tela convence. Você desautoriza o que viu ao vivo.', estresse: 5, risco: { chance: 0.4, texto: 'A comissão de arbitragem considerou que não era lance para revisão. Anotaram.', desemp: -5 } }
    ] },
  { tipo: 'v56_apito_classico', fam: ['apito'], quando: (v, o) => !tem(o, 'geladeira', ano(v)), titulo: () => 'O clássico',
    intro: () => 'Sorteio da escala: o clássico é seu. É o jogo que todo árbitro quer e que nenhum esquece. Aos dezoito minutos, o craque da casa dá uma cotovelada que só você e o assistente viram.',
    respostas: () => [
      { id: 'vermelho', rotulo: 'Vermelho', sobre: 'A regra. O estádio vem abaixo.', estresse: 10, rep: 3, feito: true, risco: { chance: 0.35, texto: 'O clube da casa pediu o seu afastamento. A foto da cotovelada saiu no dia seguinte, e ninguém mais falou nisso.', estresse: 6 }, marca: { id: 'polemica', anos: 2 } },
      { id: 'amarelo', rotulo: 'Amarelo e uma conversa', sobre: 'O jogo continua com vinte e dois.', estresse: 4, padrao: true, risco: { chance: 0.4, texto: 'A televisão mostrou o lance em câmera lenta dezoito vezes. A comissão te tirou da escala por um mês.', desemp: -8 }, marca: { id: 'polemica', anos: 2 } },
      { id: 'nada', rotulo: 'Mandar seguir', sobre: 'Ninguém mais viu.', rep: -3, risco: { chance: 0.6, texto: 'Uma câmera atrás do gol tinha visto. Você ficou seis rodadas sem apitar.', desemp: -12, estresse: 10 }, marca: { id: 'geladeira', anos: 1 } }
    ] },
  { tipo: 'v56_apito_geladeira', fam: ['apito'], quando: (v, o) => tem(o, 'geladeira', ano(v)) || tem(o, 'polemica', ano(v)), titulo: () => 'Fora da escala',
    intro: (v, o) => (tem(o, 'geladeira', ano(v)) ? 'Seis rodadas sem o seu nome na escala. A comissão oferece a volta num jogo da terceira divisão, no interior, num campo sem alambrado.' : 'Depois da polêmica, a comissão sugere "um jogo mais tranquilo" para a volta: terceira divisão, no interior.'),
    respostas: () => [
      { id: 'ir', rotulo: 'Ir, e apitar como se fosse a final', sobre: 'É por ali que se volta.', estresse: 3, desemp: 5, feito: true, padrao: true },
      { id: 'reclamar', rotulo: 'Pedir explicação por escrito à comissão', sobre: 'Árbitro que questiona a comissão demora mais a voltar.', clima: -6, estresse: 4 }
    ] },
  { tipo: 'v56_apito_presente', fam: ['apito'], titulo: () => 'A caixa no hotel',
    intro: () => 'Na véspera do jogo, chega ao seu quarto de hotel uma caixa com uma camisa oficial, um relógio e um cartão do presidente do clube mandante: "boa partida".',
    respostas: () => [
      { id: 'devolver', rotulo: 'Devolver e relatar na súmula', sobre: 'Fica registrado. O presidente fica sabendo.', rep: 3, feito: true, padrao: true },
      { id: 'camisa', rotulo: 'Ficar com a camisa, devolver o relógio', sobre: 'Lembrança todo mundo leva.', risco: { chance: 0.2, texto: 'A foto da camisa foi parar num grupo de torcedores do time adversário.', desemp: -6, estresse: 8 } },
      { id: 'ficar', rotulo: 'Ficar com tudo', sobre: 'Ninguém viu a caixa chegar.', din: 0.8, rep: -3, risco: { chance: 0.3, texto: 'O mensageiro do hotel contou a um repórter.', desemp: -14, estresse: 14 } }
    ] },
  { tipo: 'v56_apito_aposta', fam: ['apito'], quando: v => ano(v) >= 2005, titulo: () => 'A proposta',
    intro: v => `Um homem que você nunca viu te espera no estacionamento: ${ano(v) >= 2018 ? 'quer um pênalti no primeiro tempo, para um grupo que aposta pela internet' : 'quer um resultado, para um grupo que aposta'}. Paga o que você ganha em um ano.`,
    respostas: () => [
      { id: 'denunciar', rotulo: 'Recusar e denunciar à federação e à polícia', sobre: 'Eles sabem onde você estaciona.', estresse: 10, rep: 4, feito: true },
      { id: 'recusar', rotulo: 'Recusar e ir embora', sobre: 'Sem barulho.', estresse: 6, padrao: true, risco: { chance: 0.25, texto: 'Meses depois, a polícia prendeu o grupo. O seu nome estava na lista dos "procurados e não denunciou".', desemp: -6, estresse: 8 } },
      { id: 'aceitar', rotulo: 'Aceitar', sobre: 'Uma vez só. É o que todos dizem.', din: 12, rep: -6, estresse: 12, risco: { chance: 0.5, texto: 'O grupo foi preso. As mensagens com o seu nome estavam no celular de um deles. Banido do futebol.', desemp: -40, estresse: 25 } }
    ] },
  { tipo: 'v56_apito_assistente', fam: ['apito'], titulo: () => 'A bandeira',
    intro: () => 'O assistente levantou a bandeira num gol que, do seu ângulo, foi legal. Ele estava na linha; você, não. O estádio já comemora.',
    respostas: () => [
      { id: 'confiar', rotulo: 'Anular: ele estava na linha', sobre: 'A equipe de arbitragem decide junto.', padrao: true, risco: { chance: 0.4, texto: 'O replay mostrou que o gol era legal. O erro saiu no seu nome.', desemp: -5 } },
      { id: 'validar', rotulo: 'Validar o gol', sobre: 'Você viu o que viu. O assistente fica desautorizado.', risco: { chance: 0.5, texto: 'O replay mostrou o impedimento, por um ombro.', desemp: -7 } },
      { id: 'conversar', rotulo: 'Ir até ele e perguntar o que viu', sobre: 'Quinze segundos de vaia. Uma decisão melhor.', estresse: 3, desemp: 3, feito: true }
    ] },
  { tipo: 'v56_apito_varzea', fam: ['apito'], quando: v => ocId(v) === 'arbitro', titulo: () => 'O jogo do bairro',
    intro: () => 'Final do campeonato amador do bairro. Não há policiamento, o alambrado tem um buraco, e o time que está perdendo é o do dono do bar onde todo mundo bebe desde as nove.',
    respostas: () => [
      { id: 'regra', rotulo: 'Apitar o que vir', sobre: 'Há quem saia de jogo assim pelo fundo do campo.', estresse: 8, rep: 3, feito: true, risco: { chance: 0.3, texto: 'Você saiu escoltado pelos próprios jogadores do time vencedor.', estresse: 8, saude: -3 } },
      { id: 'jeito', rotulo: 'Deixar o jogo correr solto', sobre: 'Menos apito, menos confusão.', padrao: true },
      { id: 'encerrar', rotulo: 'Encerrar a partida ao primeiro invasor', sobre: 'A regra permite. O campeonato fica sem campeão.', estresse: 4, rep: 1 }
    ] },
  { tipo: 'v56_apito_ela', fam: ['apito'], quando: v => v.eu.genero === 'feminino', titulo: () => 'O primeiro jogo dos homens',
    intro: () => 'É a sua primeira escala num jogo da divisão principal masculina. No aquecimento, um dirigente pergunta alto, para o túnel inteiro ouvir, se "não tinha homem disponível".',
    respostas: () => [
      { id: 'apitar', rotulo: 'Não responder, e apitar', sobre: 'A resposta é o jogo.', estresse: 6, risco: { chance: 0.7, texto: 'Noventa minutos sem um lance contestado. O dirigente saiu sem olhar para o lado.', desemp: 8 }, feito: true, padrao: true },
      { id: 'sumula', rotulo: 'Relatar na súmula', sobre: 'A ofensa vira processo. Você vira assunto.', estresse: 5, rep: 3 }
    ] },
  { tipo: 'v56_apito_final', fam: ['apito'], quando: (v, o) => ocId(v) !== 'arbitro' && (v.trabalho.atual?.desempenho ?? 0) >= 62 && !tem(o, 'final', ano(v)), titulo: () => 'A final',
    intro: () => 'A comissão te escalou para a final do campeonato. É o reconhecimento de uma temporada. E são noventa minutos em que um erro seu passa a fazer parte da história de dois clubes.',
    respostas: () => [
      { id: 'preparar', rotulo: 'Passar a semana estudando os dois times', sobre: 'Quem conhece os jogadores apita um passo à frente.', estresse: 6, risco: { chance: 0.7, texto: 'Uma final limpa. O jornal não escreveu uma linha sobre a arbitragem, que é o maior elogio.', desemp: 10 }, feito: true, marca: { id: 'final', anos: 15 }, padrao: true },
      { id: 'normal', rotulo: 'Tratar como mais um jogo', sobre: 'Sem inventar nervoso.', risco: { chance: 0.5, texto: 'Uma final limpa.', desemp: 6 }, marca: { id: 'final', anos: 15 } }
    ] },
  { tipo: 'v56_apito_idade', fam: ['apito'], quando: v => (v.t - v.eu.tNasc) / 12 >= 41, titulo: () => 'Os quarenta e cinco',
    intro: () => 'O quadro tem limite de idade, e o seu está chegando. A comissão oferece duas saídas: ir para a cabine do vídeo, ou virar instrutor dos mais novos.',
    respostas: () => [
      { id: 'instrutor', rotulo: 'Aceitar ser instrutor', sobre: 'O que você sabe passa adiante.', estresse: -4, rep: 2, feito: true, padrao: true },
      { id: 'video', rotulo: 'Ir para a cabine do vídeo', sobre: 'Continua no jogo, sem correr.', estresse: -2, din: 0.3 },
      { id: 'campo', rotulo: 'Ficar no campo até o último teste físico', sobre: 'Cada temporada pode ser a última.', estresse: 5, saude: -2 }
    ] },

  /* ================================================================ a comissão técnica (os outros esportes) */
  { tipo: 'v56_com_subir', fam: ['comissao'], quando: (v, o) => !tem(o, 'garoto', ano(v)), titulo: () => 'Quinze anos, entre os adultos',
    intro: v => `${ocId(v).includes('natacao') || ocId(v).includes('atletismo') ? 'A menina de quinze anos já faz tempo de adulto' : 'O menino de quinze anos da base já joga melhor que metade do time adulto'}. A diretoria quer subir agora. O corpo é de quinze anos.`,
    respostas: () => [
      { id: 'aos_poucos', rotulo: 'Subir aos poucos: treina com os adultos, compete com a idade', sobre: 'Mais lento. Ninguém se quebra.', rep: 2, feito: true, marca: { id: 'garoto', anos: 4 }, padrao: true },
      { id: 'subir', rotulo: 'Subir de vez', sobre: 'Resultado já. O risco fica com o corpo.', desemp: 5, marca: { id: 'garoto', anos: 4 }, risco: { chance: 0.4, texto: 'Fratura por estresse no meio da temporada. Seis meses de fora, aos quinze anos.', desemp: -8, estresse: 10 } },
      { id: 'segurar', rotulo: 'Segurar na base mais um ano', sobre: 'A diretoria acha que você tem medo.', clima: -4 }
    ] },
  { tipo: 'v56_com_garoto_volta', fam: ['comissao'], quando: (v, o) => madura(v, o, 'garoto', 3), titulo: () => 'A convocação',
    intro: () => 'Saiu a lista da seleção. O nome que você subiu da base, três anos atrás, está nela. Na entrevista, perguntaram quem tinha acreditado primeiro.',
    respostas: () => [
      { id: 'ir', rotulo: 'Ir ver a estreia', sobre: 'Um fim de semana fora.', estresse: -10, rep: 3, feito: true, padrao: true },
      { id: 'trabalho', rotulo: 'Ver pela televisão, do ginásio', sobre: 'Tem treino no sábado.', estresse: -5 }
    ] },
  { tipo: 'v56_com_verba', fam: ['comissao'], titulo: () => 'A verba que não veio',
    intro: v => `A ${br(v) && ano(v) >= 2007 ? 'lei de incentivo ao esporte (de 2006) financiava a equipe, e o patrocinador não renovou' : 'prefeitura cortou a verba do esporte'}. Há dinheiro para metade da temporada: ou a viagem para o campeonato nacional, ou os salários da comissão.`,
    respostas: () => [
      { id: 'viagem', rotulo: 'A viagem: a comissão fica dois meses sem receber', sobre: 'Os atletas competem. Vocês atrasam o aluguel.', din: -2, rep: 3, colega: { papel: 'parceiro', d: -4 }, feito: true },
      { id: 'vaquinha', rotulo: 'Fazer rifa, jantar e vaquinha com as famílias', sobre: 'Semanas vendendo número em vez de treinar.', estresse: 6, risco: { chance: 0.6, texto: 'Deu para o ônibus e para o alojamento. Faltou para o lanche; as mães levaram.', desemp: 4 }, padrao: true },
      { id: 'salario', rotulo: 'Os salários: a equipe não viaja', sobre: 'Um ano de treino sem a competição que dava sentido a ele.', desemp: -5, colega: { papel: 'novato', d: -8 } }
    ] },
  { tipo: 'v56_com_pai', fam: ['comissao'], titulo: () => 'O pai na arquibancada',
    intro: () => 'O pai de um atleta de doze anos grita instruções contrárias às suas durante todo o jogo. No intervalo, desceu ao vestiário para "dar uma palavra" ao filho, que chorava.',
    respostas: () => [
      { id: 'conversa', rotulo: 'Chamar o pai para uma conversa, longe do menino', sobre: 'Ele pode tirar o filho da equipe.', estresse: 3, rep: 2, risco: { chance: 0.6, texto: 'Ele ouviu. Passou a assistir da última fila, de boca fechada.', desemp: 3 }, feito: true, padrao: true },
      { id: 'regra', rotulo: 'Fazer uma regra para todos: pai não entra no vestiário', sobre: 'Vale para o pai dele e para os outros.', clima: -2, rep: 2 },
      { id: 'deixar', rotulo: 'Deixar: é o pai', sobre: 'O menino olha para a arquibancada antes de cada lance.', desemp: -3 }
    ] },
  { tipo: 'v56_com_peso', fam: ['comissao'], titulo: () => 'A balança',
    intro: v => `${ocId(v).includes('ginastica') || ocId(v).includes('natacao') ? 'Uma atleta de catorze anos parou de almoçar. Outra treinadora dizia que ela "estava pesada"' : 'Um atleta precisa perder quatro quilos em cinco dias para bater o peso da categoria, e fala em parar de beber água'}.`,
    respostas: () => [
      { id: 'saude', rotulo: 'Chamar nutricionista e médico, e tirar da competição se preciso', sobre: 'Pode custar a medalha deste ano.', desemp: -3, rep: 3, feito: true, padrao: true },
      { id: 'categoria', rotulo: 'Mudar de categoria, ou de prova', sobre: 'Compete contra gente maior. Compete inteiro.', rep: 2 },
      { id: 'deixar', rotulo: 'Deixar fazer o que for preciso', sobre: 'É como sempre se fez.', desemp: 4, risco: { chance: 0.35, texto: 'Desmaiou no aquecimento. Foi de ambulância.', desemp: -10, estresse: 14 } }
    ] },
  { tipo: 'v56_com_auxiliar', fam: ['comissao'], titulo: () => 'O auxiliar',
    intro: (_v, o) => `${nomeCol(o, 'parceiro', 'O seu auxiliar')}, que está com você há anos, recebeu convite para ser técnico principal de uma equipe rival. Pediu a sua opinião antes de responder.`,
    respostas: () => [
      { id: 'vai', rotulo: 'Dizer que vá, e ensinar o que falta', sobre: 'Você perde o braço direito e ganha um adversário que te conhece.', colega: { papel: 'parceiro', d: 16 }, rep: 3, feito: true, padrao: true },
      { id: 'ficar', rotulo: 'Pedir que fique mais uma temporada', sobre: 'Ele fica. Com o convite na cabeça.', colega: { papel: 'parceiro', d: -6 }, desemp: 2 },
      { id: 'aumento', rotulo: 'Brigar com a diretoria por um aumento para ele', sobre: 'Pode não haver dinheiro.', clima: -3, colega: { papel: 'parceiro', d: 8 } }
    ] },
  { tipo: 'v56_com_racha', fam: ['comissao'], quando: (v, o) => !tem(o, 'racha', ano(v)), titulo: () => 'Dois vestiários',
    intro: () => 'A equipe se dividiu: os veteranos de um lado, os que chegaram este ano do outro. Não se falam fora do treino, e dentro dele se falam pouco.',
    respostas: () => [
      { id: 'juntar', rotulo: 'Parar o treino e fazer os dois lados falarem, na sua frente', sobre: 'Vai sair coisa feia. Depois, pode melhorar.', estresse: 6, risco: { chance: 0.6, texto: 'Saiu coisa feia. Na semana seguinte, treinaram como uma equipe.', desemp: 6 }, feito: true, padrao: true },
      { id: 'capitao', rotulo: 'Trocar o capitão por alguém que os dois lados respeitem', sobre: 'O capitão antigo não vai gostar.', colega: { papel: 'rival', d: -8 }, desemp: 3 },
      { id: 'resultado', rotulo: 'Deixar: se ganharem, passa', sobre: 'E se não ganharem?', marca: { id: 'racha', anos: 2 }, risco: { chance: 0.5, texto: 'Não ganharam. Um grupo culpou o outro, e os dois culparam você.', desemp: -8, clima: -6 } }
    ] },
  { tipo: 'v56_com_abuso', fam: ['comissao'], titulo: () => 'O que a atleta contou',
    intro: () => 'Uma atleta de dezesseis anos conta, com dificuldade, que um membro antigo da comissão manda mensagens à noite e a chama para "treinos" sozinha. Ele está no clube há vinte anos e tem o respeito de todo mundo.',
    respostas: () => [
      { id: 'afastar', rotulo: 'Afastá-lo hoje e levar à direção e à polícia', sobre: 'O clube vai rachar. Ela vai ser protegida.', estresse: 10, clima: -6, rep: 4, feito: true, padrao: true },
      { id: 'direcao', rotulo: 'Levar à direção e deixar que decidam', sobre: 'A direção gosta dele.', estresse: 6, risco: { chance: 0.5, texto: 'A direção "conversou com ele". A atleta saiu do clube.', estresse: 12 } },
      { id: 'vigiar', rotulo: 'Não dizer nada e ficar de olho', sobre: 'Você pode estar errado. Ela pode não estar.', estresse: 10, rep: -3 }
    ] },
  { tipo: 'v56_com_pandemia', fam: ['comissao'], quando: v => ano(v) >= 2020 && ano(v) <= 2021, titulo: () => 'O ginásio fechado',
    intro: () => 'O ginásio fechou. A equipe treina cada um na sua casa: uns têm quintal e equipamento, outros dividem um cômodo com cinco pessoas. A competição do ano foi adiada, depois cancelada.',
    respostas: () => [
      { id: 'cada', rotulo: 'Montar um treino para cada um, com o que cada um tem', sobre: 'Vinte planos em vez de um.', estresse: 7, rep: 3, feito: true, padrao: true },
      { id: 'video', rotulo: 'Treino em grupo por vídeo, igual para todos', sobre: 'Mantém a equipe junta. Uns conseguem fazer, outros não.', estresse: 3 },
      { id: 'esperar', rotulo: 'Dar férias até reabrir', sobre: 'Ninguém sabe quando.', desemp: -5 }
    ] },
  { tipo: 'v56_com_titulo', fam: ['comissao'], quando: (v, o) => (v.trabalho.atual?.desempenho ?? 0) >= 64 && !tem(o, 'titulo', ano(v)), titulo: () => 'A final do campeonato',
    intro: () => 'A equipe chegou à final. O adversário é favorito e tem o dobro do orçamento. Na preleção, todos olham para você esperando o que dizer.',
    respostas: () => [
      { id: 'plano', rotulo: 'Falar do plano: o que cada um faz em cada momento', sobre: 'Cabeça fria. Menos arrepio.', risco: { chance: 0.5, texto: 'Ganharam nos detalhes que tinham ensaiado. O troféu foi para a sala da comissão.', desemp: 10, marca: { id: 'titulo', anos: 8 } }, feito: true, padrao: true },
      { id: 'coracao', rotulo: 'Falar de onde cada um veio até ali', sobre: 'Arrepia. Pode pesar nas pernas.', risco: { chance: 0.4, texto: 'Jogaram o jogo da vida. O troféu foi para a sala da comissão.', desemp: 12, marca: { id: 'titulo', anos: 8 } }, estresse: 3 }
    ] }  ,
  /* --- mais da prancheta --- */
  { tipo: 'v56_arq_vizinho', fam: ['prancheta'], titulo: () => 'A sombra no quintal',
    intro: () => 'A vizinha da obra, de oitenta anos, veio ao escritório com uma foto: o prédio que você projetou vai tirar o sol da horta dela a partir das duas da tarde. O projeto cumpre a lei, com folga.',
    respostas: () => [
      { id: 'recuar', rotulo: 'Estudar um escalonamento dos últimos andares', sobre: 'Trabalho a mais, e o cliente perde área.', estresse: 4, clima: -3, rep: 3, feito: true },
      { id: 'explicar', rotulo: 'Ir até a casa dela e mostrar o estudo de sombra', sobre: 'Não muda o prédio. Ela é ouvida.', rep: 1, padrao: true },
      { id: 'lei', rotulo: 'Responder que o projeto está dentro da lei', sobre: 'Está dentro da lei. A horta fica sem sol.' }
    ] },
  { tipo: 'v56_arq_orcamento', fam: ['prancheta'], titulo: () => 'O dobro do orçado',
    intro: () => 'A obra da casa está na metade e já gastou o orçamento inteiro. O casal mudou a cozinha três vezes e escolheu o piso mais caro; agora diz que o seu projeto "era para caber no dinheiro".',
    respostas: () => [
      { id: 'refazer', rotulo: 'Refazer o que falta com material mais simples, sem cobrar', sobre: 'Um mês de trabalho de graça. A casa fica pronta.', estresse: 5, din: -0.6, rep: 2, feito: true },
      { id: 'planilha', rotulo: 'Mostrar a planilha com cada mudança e o que custou', sobre: 'Você tem razão. Ter razão não paga a obra.', padrao: true, risco: { chance: 0.4, texto: 'Pararam a obra, e passaram a dizer aos amigos que o arquiteto estourou o orçamento.', desemp: -4 } }
    ] },
  { tipo: 'v56_arq_arvore', fam: ['prancheta'], titulo: () => 'A árvore no meio do terreno',
    intro: () => 'No meio do terreno há uma figueira de cem anos. Sem ela, cabem duas casas a mais no condomínio. O cliente já tem a autorização para cortar.',
    respostas: () => [
      { id: 'praca', rotulo: 'Redesenhar: as casas em volta da árvore, com uma praça', sobre: 'Duas casas a menos. Todas as outras valem mais.', estresse: 3, rep: 3, risco: { chance: 0.5, texto: 'O cliente topou, e pôs a figueira na capa do folheto de vendas.', desemp: 6 }, feito: true, padrao: true },
      { id: 'cortar', rotulo: 'Projetar com as duas casas', sobre: 'É o que o cliente pediu.', din: 0.5, rep: -2 }
    ] },
  /* --- mais do apito --- */
  { tipo: 'v56_apito_chuva', fam: ['apito'], titulo: () => 'O campo alagado',
    intro: () => 'Choveu a tarde inteira. A bola para nas poças. O time da casa, que joga pelo alto, quer o jogo; o visitante quer adiar. A televisão tem horário, e a federação ligou "só para saber".',
    respostas: () => [
      { id: 'adiar', rotulo: 'Adiar', sobre: 'A decisão é sua, e só sua. A federação não gosta.', clima: -4, rep: 2, feito: true },
      { id: 'esperar', rotulo: 'Esperar meia hora e testar de novo', sobre: 'Empurra a decisão. Às vezes a chuva decide.', padrao: true },
      { id: 'jogar', rotulo: 'Mandar jogar', sobre: 'Todo mundo fica satisfeito, até alguém se machucar.', clima: 3, risco: { chance: 0.35, texto: 'Um jogador rompeu o ligamento numa poça. O técnico citou o seu nome na entrevista.', desemp: -6, estresse: 8 } }
    ] },
  { tipo: 'v56_apito_objeto', fam: ['apito'], titulo: () => 'O que veio da arquibancada',
    intro: () => 'Um objeto vindo da torcida da casa acertou o assistente no rosto. Ele sangra, e diz que pode continuar. Faltam vinte minutos, e o time da casa perde por um gol.',
    respostas: () => [
      { id: 'encerrar', rotulo: 'Encerrar a partida', sobre: 'O regulamento apoia. Sair do estádio vai ser difícil.', estresse: 10, rep: 3, feito: true },
      { id: 'parar', rotulo: 'Parar, atender o assistente e só voltar com garantia do policiamento', sobre: 'O meio do caminho que o protocolo prevê.', estresse: 6, rep: 2, padrao: true },
      { id: 'seguir', rotulo: 'Seguir: ele disse que pode', sobre: 'O próximo objeto pode ser maior.', rep: -2, risco: { chance: 0.3, texto: 'Veio o segundo objeto, e acertou um jogador.', desemp: -8, estresse: 10 } }
    ] },
  { tipo: 'v56_apito_injuria', fam: ['apito'], titulo: () => 'O que se ouve da arquibancada',
    intro: v => `Um jogador vem até você: parte da arquibancada imita macaco cada vez que ele pega na bola. ${ano(v) >= 2019 ? 'O protocolo de três passos existe: parar, suspender, encerrar.' : 'Não há protocolo nenhum: há a sua autoridade, e a súmula.'}`,
    respostas: v => [
      { id: 'parar', rotulo: 'Parar o jogo e mandar o sistema de som avisar', sobre: ano(v) >= 2019 ? 'O primeiro passo do protocolo.' : 'Ninguém fazia isso. Alguém tinha de começar.', estresse: 6, rep: 4, feito: true, padrao: ano(v) >= 2019 },
      { id: 'sumula', rotulo: 'Seguir o jogo e relatar tudo na súmula', sobre: 'O clube é punido semanas depois. O jogador ouve por mais uma hora.', estresse: 4, padrao: ano(v) < 2019 },
      { id: 'nada', rotulo: 'Dizer a ele que se concentre no jogo', sobre: 'O que quase todos diziam.', rep: -4, estresse: 6 }
    ] },
  { tipo: 'v56_apito_queda', fam: ['apito'], titulo: () => 'O jogador no chão',
    intro: () => 'Um jogador caiu sozinho, longe da bola, e não se mexe. O time adversário está no ataque, com três contra um. O estádio grita para você deixar seguir.',
    respostas: () => [
      { id: 'parar', rotulo: 'Parar o jogo na hora e chamar o atendimento', sobre: 'Acaba o ataque. Pode acabar com um susto. Pode salvar alguém.', rep: 3, feito: true, padrao: true, risco: { chance: 0.3, texto: 'Era o coração. O médico disse que os trinta segundos fizeram a diferença.', desemp: 10 } },
      { id: 'vantagem', rotulo: 'Deixar concluir o lance e parar depois', sobre: 'Dez segundos. Quase sempre é câimbra.', risco: { chance: 0.3, texto: 'Não era câimbra. As imagens mostram você olhando e mandando seguir.', desemp: -12, estresse: 14 } }
    ] },
  { tipo: 'v56_apito_taxa', fam: ['apito'], titulo: () => 'A taxa atrasada',
    intro: () => 'A federação deve a você quatro meses de taxas de arbitragem e de reembolso de viagem. Os colegas falam em não entrar em campo no fim de semana. Quem puxa movimento costuma sumir da escala.',
    respostas: () => [
      { id: 'junto', rotulo: 'Assinar a carta com os colegas', sobre: 'Todos juntos, ninguém é o primeiro.', clima: -5, rep: 2, colega: { papel: 'parceiro', d: 8 }, risco: { chance: 0.6, texto: 'A federação pagou dois meses na sexta-feira.', din: 1 }, padrao: true },
      { id: 'apitar', rotulo: 'Apitar e cobrar por escrito', sobre: 'Fica bem com a comissão. Fica mal no vestiário.', clima: 4, colega: { papel: 'parceiro', d: -8 } },
      { id: 'puxar', rotulo: 'Organizar a paralisação', sobre: 'Alguém tem de puxar.', clima: -10, rep: 3, colega: { papel: 'parceiro', d: 12 }, feito: true, risco: { chance: 0.5, texto: 'A federação pagou tudo. O seu nome sumiu da escala por dois meses.', din: 2 }, marca: { id: 'geladeira', anos: 0 } }
    ] },
  /* --- mais da aula --- */
  { tipo: 'v56_aula_desigual', fam: ['aula'], titulo: () => 'A turma desigual',
    intro: () => 'Na mesma turma, um aluno que já sabe tudo e boceja, e outro que não acompanhou nem a primeira semana e tem vergonha de perguntar. Os outros dez estão no meio.',
    respostas: () => [
      { id: 'dupla', rotulo: 'Pôr o que sabe para ensinar o que não acompanha', sobre: 'Um aprende ensinando, o outro perde a vergonha. Às vezes.', rep: 2, risco: { chance: 0.6, texto: 'Viraram dupla. O que bocejava descobriu que gosta de ensinar.', desemp: 5 }, feito: true, padrao: true },
      { id: 'extra', rotulo: 'Dar meia hora a mais, antes da aula, para quem ficou para trás', sobre: 'Meia hora sua, todo dia, de graça.', estresse: 4, rep: 2 },
      { id: 'meio', rotulo: 'Dar a aula para os dez do meio', sobre: 'A maioria é atendida.', desemp: 1 }
    ] },
  { tipo: 'v56_aula_quebrou', fam: ['aula'], titulo: () => 'O que quebrou',
    intro: v => (trilha(v) === 'ensino_musica' ? 'Um aluno derrubou o violão que você empresta a quem não tem instrumento. O braço rachou. Ele tem dez anos e está branco de medo.' : trilha(v) === 'ensino_tecnico' ? 'Um aluno forçou a máquina da oficina-escola e queimou o motor. Era a única. Ele trabalha de dia para pagar o curso.' : trilha(v) === 'ensino_danca' ? 'Uma aluna esbarrou no espelho da sala, e ele trincou de alto a baixo. Ninguém se machucou. Ela não tem como pagar.' : 'Um aluno derrubou café no computador da sala, o único. Ele não tem como pagar.'),
    respostas: () => [
      { id: 'acidente', rotulo: 'Dizer que acidente acontece, e arcar', sobre: 'O prejuízo é seu. Ele volta na semana que vem.', din: -0.6, rep: 2, feito: true, padrao: true },
      { id: 'dividir', rotulo: 'Combinar um pagamento pequeno, em muitas vezes', sobre: 'Ele aprende que as coisas custam, sem ser esmagado.', din: -0.3 },
      { id: 'cobrar', rotulo: 'Cobrar o conserto', sobre: 'É justo. Ele pode largar o curso.', risco: { chance: 0.5, texto: 'Ele pagou a primeira parcela e não voltou mais.', desemp: -3 } }
    ] },
  /* --- mais da repartição --- */
  { tipo: 'v56_pub_sumiu', fam: ['reparticao'], titulo: () => 'O documento que sumiu',
    intro: () => 'A certidão original que uma senhora entregou há seis meses não está no processo. O carimbo de recebimento é do seu setor. Sem ela, o pedido de pensão volta ao começo.',
    respostas: () => [
      { id: 'procurar', rotulo: 'Procurar, pasta por pasta, depois do expediente', sobre: 'Três noites no arquivo.', estresse: 5, risco: { chance: 0.6, texto: 'Estava grampeada no processo de outra pessoa com o mesmo sobrenome.', desemp: 5 }, rep: 2, feito: true, padrao: true },
      { id: 'assumir', rotulo: 'Certificar no processo que o órgão perdeu, para ela não ter de provar de novo', sobre: 'O erro fica escrito, com o nome do setor.', clima: -5, rep: 3 },
      { id: 'pedir', rotulo: 'Pedir que ela traga outra via', sobre: 'O cartório fica em outro estado.', estresse: 2 }
    ] },
  { tipo: 'v56_pub_governo', fam: ['reparticao'], chefia: true, titulo: () => 'O governo mudou',
    intro: () => 'Eleição, governo novo, chefia nova. A primeira ordem é desfazer o programa em que o setor trabalhou quatro anos: "era do outro". Funcionava, e há gente atendida por ele.',
    respostas: () => [
      { id: 'nota', rotulo: 'Escrever uma nota técnica com os resultados e pedir que mantenham', sobre: 'Servidor é do Estado, não do governo. A chefia nova pode não achar isso.', clima: -6, rep: 3, risco: { chance: 0.4, texto: 'Mantiveram o programa, com outro nome e outra cor.', desemp: 6 }, feito: true },
      { id: 'cumprir', rotulo: 'Cumprir a ordem e guardar os arquivos', sobre: 'Governos passam. Os arquivos ficam.', padrao: true },
      { id: 'aderir', rotulo: 'Ajudar a desmontar, com gosto', sobre: 'A chefia nova repara em quem ajuda.', clima: 8, rep: -3 }
    ] },
  { tipo: 'v56_pub_cesta', fam: ['reparticao'], titulo: () => 'A cesta de dezembro',
    intro: () => 'Chegou ao setor, em dezembro, uma cesta de Natal para cada servidor, mandada pela empresa que tem contrato com o órgão e cuja renovação passa pela sua mesa em janeiro.',
    respostas: () => [
      { id: 'devolver', rotulo: 'Devolver a sua e registrar', sobre: 'Os colegas que ficaram com as deles vão olhar torto.', clima: -3, rep: 3, feito: true, padrao: true },
      { id: 'doar', rotulo: 'Propor que o setor doe todas a um asilo', sobre: 'Ninguém fica com nada. Ninguém fica mal.', rep: 2, colega: { papel: 'parceiro', d: 4 } },
      { id: 'ficar', rotulo: 'Levar para casa', sobre: 'É só uma cesta.', risco: { chance: 0.15, texto: 'Na auditoria do contrato, a lista de quem recebeu cesta estava anexada.', desemp: -5, estresse: 6 } }
    ] },
  { tipo: 'v56_pub_colega_doente', fam: ['reparticao'], chefia: true, titulo: () => 'A licença',
    intro: (_v, o) => `${nomeCol(o, 'parceiro', 'A colega da mesa em frente')} entrou em licença médica por depressão, e não há quem a substitua. No corredor, dizem que é "frescura de quem é estável". O serviço dela veio para a sua mesa.`,
    respostas: () => [
      { id: 'cobrir', rotulo: 'Cobrir, e calar o corredor', sobre: 'Meses de serviço dobrado.', estresse: 7, colega: { papel: 'parceiro', d: 14 }, rep: 2, feito: true, padrao: true },
      { id: 'pedir', rotulo: 'Cobrir, e exigir da chefia um substituto', sobre: 'A chefia vai dizer que não há.', estresse: 5, clima: -3, colega: { papel: 'parceiro', d: 8 } },
      { id: 'recusar', rotulo: 'Dizer que não é sua atribuição', sobre: 'O público dela fica sem atendimento.', estresse: 2, colega: { papel: 'parceiro', d: -10 } }
    ] },
  /* --- o apito, ainda --- */
  { tipo: 'v56_apito_segunda', fam: ['apito'], titulo: () => 'Segunda-feira',
    intro: () => 'Apitar não paga as contas: você tem um emprego de segunda a sexta. A escala de quarta à noite é a seiscentos quilômetros, e o chefe do outro emprego já avisou que não libera mais.',
    respostas: () => [
      { id: 'ir', rotulo: 'Ir, e resolver com o chefe depois', sobre: 'A arbitragem não espera. O outro emprego pode não esperar também.', din: -0.4, estresse: 6, desemp: 3 },
      { id: 'recusar', rotulo: 'Pedir dispensa da escala', sobre: 'A comissão anota quem recusa jogo.', clima: -4, padrao: true },
      { id: 'folga', rotulo: 'Trocar por dias de férias', sobre: 'As férias do ano viram viagens de ônibus para apitar.', estresse: 4, feito: true }
    ] },
  { tipo: 'v56_apito_regra', fam: ['apito'], titulo: () => 'A regra mudou',
    intro: v => `A regra mudou de novo: ${ano(v) >= 2019 ? 'a mão na bola tem um parágrafo novo, que três instrutores explicam de três jeitos' : ano(v) >= 1992 ? 'o goleiro não pode mais pegar com a mão o recuo do companheiro' : 'a orientação sobre o impedimento chegou por circular, numa folha só'}. O curso de atualização é no mesmo fim de semana de um jogo bom da sua escala.`,
    respostas: () => [
      { id: 'curso', rotulo: 'Fazer o curso', sobre: 'Perde o jogo e a taxa. Não apita com a regra velha na cabeça.', din: -0.3, desemp: 4, feito: true, padrao: true },
      { id: 'jogo', rotulo: 'Apitar o jogo e ler a circular no ônibus', sobre: 'A regra é uma folha.', din: 0.3, risco: { chance: 0.4, texto: 'O lance novo aconteceu aos trinta do segundo tempo. Você aplicou a regra do ano passado.', desemp: -8, estresse: 8 } }
    ] },
  { tipo: 'v56_apito_microfone', fam: ['apito'], quando: v => ano(v) >= 1970, titulo: () => 'O microfone na saída',
    intro: () => 'Na saída do vestiário, um repórter estende o microfone: quer saber do pênalti. O regulamento proíbe o árbitro de comentar lances. O técnico do time derrotado acabou de chamar você de ladrão, ao vivo.',
    respostas: () => [
      { id: 'silencio', rotulo: 'Passar sem falar', sobre: 'O regulamento manda. A acusação fica sem resposta.', estresse: 6, padrao: true },
      { id: 'sumula', rotulo: 'Passar sem falar e relatar a ofensa na súmula', sobre: 'A resposta vem pelo tribunal, semanas depois.', estresse: 4, rep: 2, feito: true },
      { id: 'falar', rotulo: 'Responder', sobre: 'Dá alívio. E dá suspensão.', estresse: -4, risco: { chance: 0.8, texto: 'A comissão te suspendeu por três rodadas por falar com a imprensa.', desemp: -6 }, marca: { id: 'geladeira', anos: 0 } }
    ] },
  { tipo: 'v56_apito_desculpa', fam: ['apito'], titulo: () => 'A batida na porta',
    intro: () => 'Meia hora depois do jogo, o capitão do time que você prejudicou num lance bate na porta do vestiário. Viu o vídeo. Veio dizer que entende, e perguntar o que você viu na hora.',
    respostas: () => [
      { id: 'franco', rotulo: 'Dizer que errou, e por quê', sobre: 'Árbitro quase nunca diz. Jogador quase nunca esquece.', rep: 3, estresse: -3, feito: true, padrao: true },
      { id: 'tecnico', rotulo: 'Explicar a regra, sem admitir nada', sobre: 'O protocolo.', estresse: 2 }
    ] },
  { tipo: 'v56_apito_colega', fam: ['apito'], titulo: () => 'O erro do outro',
    intro: () => 'Um colega de quadro cometeu um erro grave num jogo decisivo, e o país inteiro pede a cabeça dele. Um programa de televisão convida você, "como especialista", para analisar o lance.',
    respostas: () => [
      { id: 'nao', rotulo: 'Recusar o convite e ligar para ele', sobre: 'Ninguém vê. Ele vê.', colega: { papel: 'parceiro', d: 10 }, rep: 1, feito: true, padrao: true },
      { id: 'defender', rotulo: 'Ir e explicar por que o lance é difícil', sobre: 'Vai apanhar junto.', estresse: 5, rep: 2 },
      { id: 'criticar', rotulo: 'Ir e dizer que foi erro', sobre: 'A televisão gosta. O quadro, não.', din: 0.6, clima: -6, colega: { papel: 'parceiro', d: -14 } }
    ] },
  /* --- de quem trabalha por conta (em qualquer ofício) --- */
  { tipo: 'v56_conta_doente', quando: v => conta48(v) && trilha(v) !== 'arbitragem', titulo: () => 'Doente, sem patrão',
    intro: () => 'Uma gripe forte virou pneumonia: o médico mandou dez dias de cama. Quem trabalha por conta não tem atestado para entregar a ninguém. Dez dias parados são dez dias sem receber.',
    respostas: () => [
      { id: 'parar', rotulo: 'Parar os dez dias', sobre: 'O mês fecha no vermelho. O corpo agradece.', din: -1.2, saude: 5, padrao: true },
      { id: 'metade', rotulo: 'Parar cinco e voltar devagar', sobre: 'Meio descanso, meio dinheiro.', din: -0.6, saude: 1, estresse: 3 },
      { id: 'seguir', rotulo: 'Trabalhar doente', sobre: 'O dinheiro entra. A pneumonia fica.', saude: -8, estresse: 6, risco: { chance: 0.4, texto: 'Foi parar no hospital, e ficou um mês sem trabalhar em vez de dez dias.', din: -3, saude: -6 } }
    ] },
  { tipo: 'v56_conta_nota', quando: v => conta48(v) && trilha(v) !== 'arbitragem', titulo: () => 'Sem nota é mais barato',
    intro: () => 'O cliente pergunta quanto fica "sem nota". Com o imposto, o seu preço fica um décimo acima do concorrente, que não dá nota para ninguém.',
    respostas: () => [
      { id: 'nota', rotulo: 'Só com nota', sobre: 'Pode perder este cliente.', rep: 2, risco: { chance: 0.4, texto: 'Ele fechou com o concorrente.', din: -0.8 }, padrao: true },
      { id: 'sem', rotulo: 'Fazer sem nota, desta vez', sobre: 'Dinheiro na mão. E um flanco aberto.', din: 0.5, risco: { chance: 0.15, texto: 'A fiscalização cruzou os dados da maquininha de cartão. Veio a multa.', din: -3, estresse: 10 } }
    ] },
  { tipo: 'v56_conta_formalizar', quando: v => conta48(v) && trilha(v) !== 'arbitragem' && br(v) && ano(v) >= 2009, titulo: () => 'O registro de microempreendedor',
    intro: () => 'Desde 2009, quem trabalha por conta pode se registrar como microempreendedor: uma taxa pequena por mês, com direito a aposentadoria e a auxílio se adoecer. Um contador do bairro oferece fazer o registro.',
    respostas: () => [
      { id: 'registrar', rotulo: 'Registrar', sobre: 'Uma conta a mais todo mês. Uma rede embaixo.', din: -0.2, estresse: -4, feito: true, padrao: true },
      { id: 'depois', rotulo: 'Deixar para depois', sobre: 'O mês está apertado.', estresse: 2 }
    ] },
  { tipo: 'v56_conta_preco', quando: v => conta48(v) && trilha(v) !== 'arbitragem', titulo: () => 'O preço de três anos atrás',
    intro: () => 'Faz três anos que você cobra o mesmo. O aluguel subiu, o material subiu, o mercado subiu. Os clientes antigos se acostumaram com o preço, e alguns são amigos.',
    respostas: () => [
      { id: 'todos', rotulo: 'Reajustar para todos, avisando com um mês', sobre: 'Alguns vão embora. Os que ficam pagam o justo.', din: 0.8, risco: { chance: 0.35, texto: 'Dois clientes antigos foram embora, magoados.', din: -0.5 }, padrao: true },
      { id: 'novos', rotulo: 'Só para os clientes novos', sobre: 'Os antigos ficam com o preço antigo. Para sempre?', din: 0.3 },
      { id: 'nada', rotulo: 'Segurar mais um ano', sobre: 'Ninguém reclama. Só a sua conta.', din: -0.4, estresse: 4 }
    ] },
  { tipo: 'v56_conta_amigo', quando: v => conta48(v) && trilha(v) !== 'arbitragem', titulo: () => 'Preço de amigo',
    intro: () => 'Um amigo de infância quer o seu trabalho "a preço de amigo": metade. É um serviço grande, que ocupa um mês da agenda.',
    respostas: () => [
      { id: 'cheio', rotulo: 'Explicar que é o seu sustento, e dar um desconto pequeno', sobre: 'Amizade que aguenta isso é amizade.', din: 0.5, risco: { chance: 0.3, texto: 'Ele ficou sentido. Passou um tempo sem ligar.', estresse: 4 }, padrao: true },
      { id: 'metade', rotulo: 'Fazer pela metade', sobre: 'Um mês trabalhando no prejuízo, com um sorriso.', din: -0.8, estresse: 4 },
      { id: 'troca', rotulo: 'Propor uma troca pelo trabalho dele', sobre: 'Se ele tiver o que trocar.', estresse: -2 }
    ] },
  { tipo: 'v56_conta_ferias', quando: v => conta48(v) && trilha(v) !== 'arbitragem', titulo: () => 'As férias que não existem',
    intro: () => 'A família quer viajar dez dias em janeiro. Em seis anos por conta, você nunca parou mais de três: quem para não recebe, e o cliente que liga e não acha procura outro.',
    respostas: () => [
      { id: 'ir', rotulo: 'Ir, e avisar os clientes com antecedência', sobre: 'Dez dias sem renda, e sem telefone.', din: -1, estresse: -12, saude: 3, padrao: true },
      { id: 'telefone', rotulo: 'Ir, atendendo o telefone da praia', sobre: 'Meio lá, meio cá.', din: -0.5, estresse: -4 },
      { id: 'ficar', rotulo: 'Mandar a família e ficar trabalhando', sobre: 'Janeiro é mês bom de serviço.', din: 0.5, estresse: 6 }
    ] },
  { tipo: 'v56_conta_carne', quando: v => conta48(v) && trilha(v) !== 'arbitragem' && (v.t - v.eu.tNasc) / 12 >= 35, titulo: () => 'O carnê',
    intro: () => 'Um colega de ofício, de sessenta e oito anos, ainda trabalha todo dia: nunca pagou a previdência. Você fez as contas, e também está anos atrasado.',
    respostas: () => [
      { id: 'pagar', rotulo: 'Começar a pagar todo mês', sobre: 'Pesa agora. Daqui a trinta anos, é o que vai haver.', din: -0.4, estresse: -3, feito: true, padrao: true },
      { id: 'guardar', rotulo: 'Guardar por conta própria', sobre: 'Depende de você não mexer no dinheiro.', din: -0.2 },
      { id: 'depois', rotulo: 'Pensar nisso depois', sobre: 'Como o colega pensou.', estresse: 3 }
    ] },
  { tipo: 'v56_conta_plataforma', quando: v => conta48(v) && trilha(v) !== 'arbitragem' && ano(v) >= 2014, titulo: () => 'O aplicativo dos serviços',
    intro: () => 'Um aplicativo passou a oferecer o seu tipo de serviço na cidade: o cliente escolhe pelo preço e pela nota de estrelas. A plataforma fica com um quinto. Os clientes novos vêm quase todos de lá.',
    respostas: () => [
      { id: 'entrar', rotulo: 'Entrar no aplicativo', sobre: 'Mais clientes, um quinto a menos em cada um, e a nota mandando em você.', din: 0.5, estresse: 5 },
      { id: 'boca', rotulo: 'Ficar na indicação de boca em boca', sobre: 'Menos clientes novos. Todos seus.', rep: 2, padrao: true },
      { id: 'dois', rotulo: 'Usar o aplicativo para ser conhecido e trazer o cliente para fora dele', sobre: 'A plataforma proíbe. Todo mundo faz.', din: 0.7, risco: { chance: 0.25, texto: 'A plataforma bloqueou a sua conta, com as avaliações de dois anos.', din: -1 } }
    ] },
  { tipo: 'v56_conta_grande', quando: v => conta48(v) && trilha(v) !== 'arbitragem', titulo: () => 'O cliente que é metade do mês',
    intro: () => 'Um cliente só passou a responder por metade do que você ganha. Paga bem, paga em dia, e começou a pedir que você recuse os outros "para estar disponível".',
    respostas: () => [
      { id: 'limite', rotulo: 'Manter os outros clientes', sobre: 'Ele pode se aborrecer. Você não fica na mão de um só.', rep: 1, padrao: true },
      { id: 'contrato', rotulo: 'Aceitar, com contrato de um ano', sobre: 'Segurança por escrito, por um ano.', din: 0.8, estresse: -2 },
      { id: 'aceitar', rotulo: 'Aceitar na palavra', sobre: 'Enquanto ele quiser.', din: 0.8, risco: { chance: 0.35, texto: 'Ele trocou de fornecedor de um mês para o outro. Você ficou sem nenhum cliente.', din: -3, estresse: 12 } }
    ] }
];

CASOS48.push(...CASOS56B);

/** As marcas vivas deste emprego que cabem na família (para o desenho). */
export function marcasVivas56(v: Vida, o: Oficio48): string[] {
  const a = ano(v);
  return Object.entries(o.marcas ?? {}).filter(([id, ate]) => ate >= a && MARCAS56[id]?.fam === o.familia).map(([id]) => id);
}
export const FAMILIAS56 = ['consultorio', 'prancheta', 'reparticao', 'aula', 'apito', 'comissao'];
